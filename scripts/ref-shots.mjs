// Capture reference screenshots of the public site for design comparison.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9223;
mkdirSync("artifacts", { recursive: true });
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, "--no-first-run", "--disable-gpu", "--hide-scrollbars", "--window-size=1440,900", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWsUrl() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const p = list.find((t) => t.type === "page");
      if (p) return p.webSocketDebuggerUrl;
    } catch {}
    await sleep(300);
  }
  throw new Error("no devtools");
}
let id = 0; const pending = new Map(); let ws;
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result?.value;

try {
  ws = new WebSocket(await getWsUrl());
  await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); } };
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

  for (const [name, url] of [["ref-home", "https://www.turbotenant.com/"], ["ref-pricing", "https://www.turbotenant.com/pricing/"]]) {
    await send("Page.navigate", { url });
    await sleep(6000);
    // trigger lazy loading by scrolling through the page
    await ev("(async () => { const h = document.body.scrollHeight; for (let y = 0; y < h; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 250)); } window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 1200)); return h; })()");
    await sleep(2500);
    const r0 = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(`artifacts/${name}-hero.png`, Buffer.from(r0.data, "base64"));
    const m = await send("Page.getLayoutMetrics");
    const h = Math.min(Math.ceil(m.cssContentSize.height), 14000);
    await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: h, deviceScaleFactor: 1, mobile: false });
    await sleep(1500);
    const r1 = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(`artifacts/${name}-full.png`, Buffer.from(r1.data, "base64"));
    await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    console.log("captured", name, "height", h);
  }
} catch (e) { console.error("ERR", e.message); process.exitCode = 1; }
finally { try { ws?.close(); } catch {} chrome.kill(); }