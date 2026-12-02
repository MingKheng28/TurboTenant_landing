// Local-only: render a saved full-page PNG at natural width and capture 900px-tall slices.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9228;
mkdirSync("artifacts", { recursive: true });

const jobs = [
  { file: "artifacts/ref-home-full.png", tag: "slice-ref-home", offsets: [0, 800, 1600, 2400, 3200, 4000, 4800, 5600, 6200] },
  { file: "artifacts/ref-pricing-full.png", tag: "slice-ref-price", offsets: [0, 800, 1600, 2400, 3200, 4000, 4800, 5600, 6400] },
  { file: "artifacts/desktop-full.png", tag: "slice-my-home", offsets: [0, 800, 1600, 2400, 3200, 4000, 4800, 5600, 6200] },
  { file: "artifacts/desktop-pricing.png", tag: "slice-my-price", offsets: [0, 800, 1600, 2400, 3200, 4000, 4800, 5600, 6400] },
];

const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, "--no-first-run", "--disable-gpu", "--hide-scrollbars", "--window-size=1440,900", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pend = new Map();
const send = (m, p = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
const ev = async (x) => (await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result.value;

try {
  let url;
  for (let i = 0; i < 40 && !url; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); url = l.find((t) => t.type === "page")?.webSocketDebuggerUrl; } catch {} if (!url) await sleep(250); }
  ws = new WebSocket(url); await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } };
  await send("Page.enable"); await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const job of jobs) {
    if (!existsSync(job.file)) { console.log("missing", job.file); continue; }
    const abs = resolve(job.file).replace(/\\/g, "/");
    const wrapper = resolve("artifacts/_slice.html").replace(/\\/g, "/");
    writeFileSync("artifacts/_slice.html", `<!DOCTYPE html><html><body style="margin:0"><img id="i" style="display:block;width:1440px" src="${abs.split("/").pop()}"></body></html>`);
    await send("Page.navigate", { url: "file:///" + wrapper });
    await sleep(900);
    const h = await ev("document.images[0].naturalHeight * (1440 / document.images[0].naturalWidth)");
    console.log(job.tag, "rendered height:", Math.round(h));
    for (let i = 0; i < job.offsets.length; i++) {
      const y = Math.max(0, Math.min(job.offsets[i], Math.round(h) - 900));
      await ev(`window.scrollTo(0, ${y})`);
      await sleep(250);
      const r = await send("Page.captureScreenshot", { format: "png" });
      writeFileSync(`artifacts/${job.tag}-${String(i).padStart(2, "0")}.png`, Buffer.from(r.data, "base64"));
    }
    console.log("done", job.tag);
  }
} catch (e) {
  console.error("ERROR:", e.message);
  process.exitCode = 1;
} finally { try { ws?.close(); } catch {} chrome.kill(); }