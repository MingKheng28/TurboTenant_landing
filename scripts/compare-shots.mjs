// Capture reference + local site at matched scroll offsets for section-by-section comparison.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9227;
mkdirSync("artifacts", { recursive: true });
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, "--no-first-run", "--no-default-browser-check", "--disable-gpu", "--hide-scrollbars", "--window-size=1440,900", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pend = new Map();
const send = (m, p = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
const ev = async (x) => (await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true })).result.value;

async function shoot(name) {
  const r = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`artifacts/${name}.png`, Buffer.from(r.data, "base64"));
  console.log("shot:", name);
}
async function scrollThrough() {
  await ev("(async () => { const h = document.body.scrollHeight; for (let y = 0; y <= h; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } window.scrollTo(0, 0); })()");
  await sleep(800);
}
async function captureSet(base, tag, offsets) {
  await send("Page.navigate", { url: base });
  await sleep(3500);
  // dismiss cookie/promo overlays on reference if present
  await ev("(() => { const btns = Array.from(document.querySelectorAll('button, a')); const b = btns.find(x => /accept all|reject non-essential/i.test(x.textContent || '')); if (b) b.click(); const x = document.querySelector('[class*=close], [aria-label*=Close]'); })()");
  await sleep(600);
  await scrollThrough();
  const height = await ev("document.body.scrollHeight");
  console.log(tag, "height:", height);
  for (let i = 0; i < offsets.length; i++) {
    const y = Math.min(offsets[i], height - 900);
    await ev(`window.scrollTo(0, ${y})`);
    await sleep(700);
    await shoot(`${tag}-${String(i).padStart(2, "0")}-y${y}`);
  }
}

try {
  let url;
  for (let i = 0; i < 40 && !url; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); url = l.find((t) => t.type === "page")?.webSocketDebuggerUrl; } catch {} if (!url) await sleep(250); }
  ws = new WebSocket(url); await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } };
  await send("Page.enable"); await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  const homeOffsets = [0, 850, 1700, 2550, 3400, 4250, 5100, 5950, 6600];
  const priceOffsets = [0, 850, 1700, 2550, 3400, 4250, 5100, 5950, 6600];
  await captureSet("https://www.turbotenant.com/", "cmp-ref-home", homeOffsets);
  await captureSet("https://www.turbotenant.com/pricing/", "cmp-ref-price", priceOffsets);
  await captureSet("http://127.0.0.1:8642/index.html", "cmp-my-home", homeOffsets);
  await captureSet("http://127.0.0.1:8642/pricing.html", "cmp-my-price", priceOffsets);
} catch (e) {
  console.error("ERROR:", e.message);
  process.exitCode = 1;
} finally { try { ws?.close(); } catch {} chrome.kill(); }