// Runtime QA harness: drives headless Chrome over CDP (no deps).
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9222;
const BASE = "http://127.0.0.1:8642/";
mkdirSync("artifacts", { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${PORT}`, "--no-first-run", "--no-default-browser-check",
  "--disable-gpu", "--hide-scrollbars", "--window-size=1440,900", "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWsUrl() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error("Chrome DevTools not reachable");
}

let msgId = 0;
const pending = new Map();
let ws;
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error("Page exception: " + JSON.stringify(r.exceptionDetails.exception?.description || r.exceptionDetails));
  return r.result.value;
}
async function shot(name, fullPage = false) {
  if (fullPage) {
    const m = await send("Page.getLayoutMetrics");
    const h = Math.min(Math.ceil(m.cssContentSize.height), 12000);
    await send("Emulation.setDeviceMetricsOverride", { ...currentViewport, height: h });
    await sleep(400);
    const r = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(`artifacts/${name}.png`, Buffer.from(r.data, "base64"));
    await send("Emulation.setDeviceMetricsOverride", currentViewport);
  } else {
    const r = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(`artifacts/${name}.png`, Buffer.from(r.data, "base64"));
  }
  console.log("shot:", name);
}
let currentViewport = { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false };
async function setViewport(v) {
  currentViewport = { deviceScaleFactor: 1, mobile: false, ...v };
  await send("Emulation.setDeviceMetricsOverride", currentViewport);
  await sleep(350);
}
async function goto(path) {
  await send("Page.navigate", { url: BASE + path });
  await sleep(1400);
}
async function mouse(type, x, y) {
  await send("Input.dispatchMouseEvent", { type, x, y, button: type === "mouseMoved" ? "none" : "left", clickCount: 1 });
  await sleep(120);
}
async function clickAt(x, y) { await mouse("mousePressed", x, y); await mouse("mouseReleased", x, y); await sleep(350); }
async function clickSel(sel) { await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (el) el.scrollIntoView({ block: "center", behavior: "instant" }); })()`); await sleep(350); const c = await center(sel); if (!c) throw new Error("missing " + sel); await clickAt(c.x, c.y); return c; }
async function hoverAt(x, y) { await mouse("mouseMoved", x, y); await sleep(450); }
const center = async (sel) => evaluate(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height }; })()`);

const consoleErrors = [];
const results = [];
const check = (name, ok, extra = "") => { results.push({ name, ok, extra }); console.log((ok ? "PASS" : "FAIL") + " | " + name + (extra ? " | " + extra : "")); };

try {
  const wsUrl = await getWsUrl();
  ws = new WebSocket(wsUrl);
  await new Promise((r) => (ws.onopen = r));
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id).resolve(m.result); pending.delete(m.id); }
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") consoleErrors.push(m.params.args.map((a) => a.value || a.description).join(" "));
    if (m.method === "Runtime.exceptionThrown") consoleErrors.push(m.params.exceptionDetails.exception?.description || "exception");
  };
  await send("Page.enable");
  await send("Runtime.enable");

  /* ---------- Desktop 1440 ---------- */
  await setViewport({ width: 1440, height: 900 });
  await goto("index.html");
  check("desktop: title", (await evaluate("document.title")).includes("TurboTenant"));
  check("desktop: no horizontal overflow", await evaluate("document.documentElement.scrollWidth <= window.innerWidth"), await evaluate("document.documentElement.scrollWidth + ' vs ' + window.innerWidth"));
  check("desktop: nav visible", await evaluate("getComputedStyle(document.querySelector('.main-nav')).display !== 'none'"));
  check("desktop: header transparent over hero", await evaluate("!document.querySelector('.site-header').classList.contains('scrolled') && !document.querySelector('.site-header').classList.contains('solid')"));
  check("desktop: hero photo loaded", await evaluate("(() => { const i = document.querySelector('.hero-bg img'); return i.complete && i.naturalWidth > 0; })()"));
  await shot("desktop-hero");

  // Promo bar dismiss
  await clickSel(".promo-close");
  check("desktop: promo dismisses", await evaluate("document.body.classList.contains('no-promo') && document.getElementById('promo-bar').classList.contains('dismissed')"));
  await evaluate("document.body.classList.remove('no-promo'); document.getElementById('promo-bar').classList.remove('dismissed');");
  await sleep(450);

  // Mega menu hover
  const feat = await center(".nav-item.has-mega .nav-link");
  await hoverAt(feat.x, feat.y);
  check("desktop: mega opens on hover", await evaluate("document.querySelector('.nav-item.has-mega').classList.contains('open')"));
  const megaVisible = await evaluate("getComputedStyle(document.querySelector('.mega--features')).visibility === 'visible'");
  check("desktop: mega panel visible", megaVisible);
  await shot("desktop-megamenu");
  await hoverAt(1250, 780);
  check("desktop: mega closes on leave", await evaluate("!document.querySelector('.nav-item.has-mega').classList.contains('open')"));

  // Header scroll state
  await evaluate("window.scrollTo(0, 600)");
  await sleep(400);
  check("desktop: header solid after scroll", await evaluate("document.querySelector('.site-header').classList.contains('scrolled')"));
  await evaluate("window.scrollTo(0, 0)");
  await sleep(300);

  // State selector eligibility
  await evaluate("(() => { const s = document.getElementById('state-select'); s.value = 'Colorado'; s.dispatchEvent(new Event('change')); })()");
  check("desktop: eligible box shows for CO", await evaluate("document.getElementById('hero-eligible').classList.contains('show')"));
  await evaluate("(() => { const s = document.getElementById('state-select'); s.value = 'Ohio'; s.dispatchEvent(new Event('change')); })()");
  check("desktop: eligible box hides for OH", await evaluate("!document.getElementById('hero-eligible').classList.contains('show')"));
  await shot("desktop-hero-eligible");
  await evaluate("(() => { const s = document.getElementById('state-select'); s.value = 'Colorado'; s.dispatchEvent(new Event('change')); })()");

  // FAQ accordion (first item is open by default; toggle the second)
  await evaluate("document.querySelector('#faq').scrollIntoView()");
  await sleep(1100);
  await clickSel(".faq-item:nth-child(2) .faq-q");
  check("desktop: FAQ opens", await evaluate("document.querySelector('.faq-item:nth-child(2)').classList.contains('open')"));
  const openH = await evaluate("document.querySelector('.faq-item:nth-child(2) .faq-a').getBoundingClientRect().height");
  check("desktop: FAQ answer expanded", openH > 40, String(Math.round(openH)));
  await shot("desktop-faq");

  // Carousel
  await evaluate("document.querySelector('#testimonials').scrollIntoView()");
  await sleep(1100);
  await clickSel(".testi-next");
  const moved = await evaluate("document.querySelector('.testi-track').style.transform");
  check("desktop: carousel advances", moved !== "" && moved !== "translateX(0px)", moved);
  await shot("desktop-testimonials");

  // Full page desktop: reset interaction state, force reveals in
  await clickSel(".testi-prev");
  await evaluate("(() => { const s = document.getElementById('state-select'); s.value = ''; s.dispatchEvent(new Event('change')); document.querySelectorAll('.reveal').forEach(e => e.classList.add('in')); window.scrollTo(0, 0); })()");
  await sleep(800);
  await shot("desktop-full", true);

  /* ---------- Pricing ---------- */
  await goto("pricing.html");
  check("pricing: 4 plans", await evaluate("document.querySelectorAll('.plan').length === 4"));
  const before = await evaluate("document.querySelector('[data-price-monthly]').textContent");
  const monthlyBtn = await center("[data-billing='monthly']");
  await clickAt(monthlyBtn.x, monthlyBtn.y);
  const after = await evaluate("document.querySelector('[data-price-monthly]').textContent");
  check("pricing: toggle changes price", before !== after, before + " -> " + after);
  check("pricing: no overflow", await evaluate("document.documentElement.scrollWidth <= window.innerWidth"));
  await clickSel("[data-billing='annual']");
  await clickSel("[data-pause]");
  await evaluate("(() => { document.querySelectorAll('.reveal').forEach(e => e.classList.add('in')); window.scrollTo(0, 0); })()");
  await sleep(800);
  await shot("desktop-pricing", true);

  /* ---------- Software + estimator ---------- */
  await goto("property-management-software.html");
  const est0 = await evaluate("document.getElementById('est-output').textContent");
  await evaluate("(() => { const b = document.getElementById('est-beds'); b.value = '4'; b.dispatchEvent(new Event('input')); })()");
  const est1 = await evaluate("document.getElementById('est-output').textContent");
  check("software: estimator live", est0 !== est1, est0 + " -> " + est1);
  await shot("desktop-software", true);

  /* ---------- Autopilot + book call ---------- */
  await goto("autopilot.html");
  await evaluate("document.getElementById('book-call').scrollIntoView()");
  await sleep(1200);
  await clickSel("#book-call-form button[type=submit]");
  check("autopilot: empty form blocked", await evaluate("document.querySelectorAll('#book-call-form .field.show-err').length > 0"));
  await evaluate("(() => { document.getElementById('bc-name').value = 'Alex Rivera'; document.getElementById('bc-email').value = 'alex@example.com'; document.getElementById('bc-state').value = 'Texas'; })()");
  await clickSel("#book-call-form button[type=submit]");
  check("autopilot: valid form confirms", await evaluate("document.getElementById('book-call-done').classList.contains('show')"));
  await shot("desktop-autopilot-form");

  /* ---------- Feature pages render ---------- */
  for (const p of ["advertise-rental-property.html", "tenant-screening.html", "collect-rent-payments-online.html", "rental-lease-agreement.html"]) {
    await goto(p);
    // scroll through so lazy images load before the image check
    await evaluate("(async () => { const h = document.body.scrollHeight; for (let y = 0; y <= h; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); })()");
    await sleep(900);
    const diag = await evaluate("(() => { const bad = []; document.querySelectorAll('*').forEach(el => { const r = el.getBoundingClientRect(); if (r.right > window.innerWidth + 1 || r.left < -1) bad.push(el.tagName + '.' + (el.className.baseVal !== undefined ? '' : String(el.className).split(' ')[0]) + ':' + Math.round(r.left) + '..' + Math.round(r.right)); }); return { sw: document.documentElement.scrollWidth, iw: window.innerWidth, h1: !!document.querySelector('h1'), sections: document.querySelectorAll('section').length, imgsOk: Array.from(document.images).every(i => i.complete && i.naturalWidth > 0), bad: bad.slice(0, 6) }; })()");
    check("page renders: " + p, diag.h1 && diag.sections >= 3 && diag.sw <= diag.iw && diag.imgsOk, JSON.stringify(diag));
  }
  await shot("desktop-screening", true);

  /* ---------- Signup flow desktop ---------- */
  await goto("signup.html");
  await sleep(600);
  await clickSel("form[data-auth=signup] button[type=submit]");
  check("signup: validation blocks empty", await evaluate("document.querySelectorAll('form .field.show-err').length >= 3"));
  await evaluate("(() => { document.getElementById('first-name').value='Alex'; document.getElementById('last-name').value='Rivera'; document.getElementById('signup-email').value='alex@example.com'; document.getElementById('signup-password').value='Str0ng!Pass'; document.getElementById('signup-password').dispatchEvent(new Event('input')); document.getElementById('password-confirm').value='Str0ng!Pass'; })()");
  await clickSel("form[data-auth=signup] button[type=submit]");
  check("signup: success state", await evaluate("document.querySelector('.auth-success').classList.contains('show')"));
  check("signup: personalized name", await evaluate("document.querySelector('.auth-success [data-user-name]').textContent === 'Alex'"));
  await shot("desktop-signup-success");

  /* ---------- Login flow ---------- */
  await goto("login.html");
  await evaluate("(() => { document.getElementById('login-email').value='alex@example.com'; document.getElementById('login-password').value='Str0ng!Pass'; })()");
  await clickSel("form[data-auth=login] button[type=submit]");
  check("login: success state", await evaluate("document.querySelector('.auth-success').classList.contains('show')"));

  /* ---------- Tablet 820 ---------- */
  await setViewport({ width: 820, height: 1180 });
  await goto("index.html");
  check("tablet: no overflow", await evaluate("document.documentElement.scrollWidth <= window.innerWidth"));
  check("tablet: hamburger visible", await evaluate("getComputedStyle(document.querySelector('.menu-toggle')).display !== 'none'"));
  await shot("tablet-full", true);

  /* ---------- Mobile 390 ---------- */
  await setViewport({ width: 390, height: 844, mobile: true });
  await goto("index.html");
  check("mobile: no overflow", await evaluate("document.documentElement.scrollWidth <= window.innerWidth"), await evaluate("document.documentElement.scrollWidth + ' vs ' + window.innerWidth"));
  const tog = await center(".menu-toggle");
  await clickAt(tog.x, tog.y);
  check("mobile: menu opens", await evaluate("document.querySelector('.mobile-menu').classList.contains('open')"));
  await shot("mobile-menu");
  await clickSel(".mm-group .mm-head");
  check("mobile: submenu expands", await evaluate("document.querySelector('.mm-group').classList.contains('open')"));
  await shot("mobile-menu-sub");
  // navigate via mobile menu Pricing link
  await clickSel(".mm-group a.mm-head[href='pricing.html']");
  await sleep(900);
  check("mobile: menu link navigates", await evaluate("location.pathname.endsWith('pricing.html')"));
  check("mobile: menu closed after nav", await evaluate("!document.querySelector('.mobile-menu').classList.contains('open')"));
  check("mobile pricing: no overflow", await evaluate("document.documentElement.scrollWidth <= window.innerWidth"));
  await shot("mobile-pricing", true);
  await goto("index.html");
  await shot("mobile-full", true);
  await goto("signup.html");
  check("mobile signup: no overflow", await evaluate("document.documentElement.scrollWidth <= window.innerWidth"));
  await shot("mobile-signup");

  /* ---------- Console errors ---------- */
  check("no console errors across session", consoleErrors.length === 0, consoleErrors.slice(0, 5).join(" | "));

  const fails = results.filter((r) => !r.ok);
  console.log("\n==== SUMMARY: " + (results.length - fails.length) + "/" + results.length + " passed ====");
  if (fails.length) console.log("FAILURES:", JSON.stringify(fails, null, 2));
  writeFileSync("artifacts/qa-results.json", JSON.stringify({ results, consoleErrors }, null, 2));
} catch (e) {
  console.error("HARNESS ERROR:", e.message);
  process.exitCode = 1;
} finally {
  try { ws?.close(); } catch {}
  chrome.kill();
}