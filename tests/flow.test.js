// End-to-end check on an emulated iPhone. Run: npm install && npx playwright install chromium && npm test
const { chromium, devices } = require("playwright"); const fs = require("fs"); const http = require("http"); const path = require("path");
const APP = path.join(__dirname, "..", "app");
const srv = http.createServer((q, r) => { const f = path.join(APP, decodeURIComponent(q.url.split("?")[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, f.endsWith(".js") ? { "Content-Type": "text/javascript" } : {}); r.end(d); } }); });
const need = (ok, what) => { if (!ok) throw new Error(what); };
(async () => {
  await new Promise(ok => srv.listen(8791, ok));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const p = await (await b.newContext({ ...devices["iPhone 14"], acceptDownloads: true })).newPage();
  const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto("http://localhost:8791/index.html"); await p.waitForTimeout(1500);
  await p.tap("#signIn");
  await p.setInputFiles("#fPhoto", path.join(__dirname, "room.jpg")); await p.waitForTimeout(1500);
  const tgt = [[.25, .69], [.75, .69], [1.0, 1.0], [0, 1.0]];
  for (let i = 0; i < 4; i++) {
    const g = await p.evaluate(i => { const c = document.querySelector('[data-h="' + i + '"] circle').getBoundingClientRect(), s = document.getElementById("shot").getBoundingClientRect(); return { cx: c.left + c.width / 2, cy: c.top + c.height / 2, l: s.left, t: s.top, w: s.width, h: s.height }; }, i);
    await p.mouse.move(g.cx, g.cy); await p.mouse.down(); await p.mouse.move(g.l + tgt[i][0] * g.w, g.t + tgt[i][1] * g.h, { steps: 5 }); await p.mouse.up();
  }
  await p.fill("#fW", "3.5"); await p.fill("#fD", "2.5"); await p.waitForTimeout(400);
  need(await p.evaluate(() => window.__sv.camOK()), "calibration failed");
  await p.tap("#fNext"); await p.waitForTimeout(800);
  const items = await p.evaluate(() => window.__sv.P().items.length); need(items > 0, "no shelves placed");
  need(!(await p.evaluate(() => Object.keys(window.__sv.flags()).length)), "auto layout has conflicts");
  await p.evaluate(() => document.getElementById("st").click()); await p.waitForTimeout(500);
  need(await p.evaluate(() => !!window.__sv.story()), "story did not start");
  await p.evaluate(() => window.__sv.setT(14)); await p.waitForTimeout(500);
  await p.evaluate(() => document.getElementById("m3").click()); await p.waitForTimeout(300);
  await p.evaluate(() => document.getElementById("dNext").click()); await p.waitForTimeout(3000);
  need(/parcels on the shelves/.test(await p.textContent(".rep .tiles")), "no result page");
  const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 15000 }).catch(() => null), p.evaluate(() => document.getElementById("rPdf").click())]);
  need(dl, "no PDF report");
  const sw = await p.evaluate(() => navigator.serviceWorker.getRegistration().then(r => !!r)); need(sw, "service worker not registered");
  const man = await p.evaluate(() => fetch("manifest.webmanifest").then(r => r.json()).then(j => j.display)); need(man === "standalone", "manifest missing");
  await b.close(); srv.close();
  if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
  console.log("OK: photo, floor, layout (" + items + " items), story, result, PDF, installable");
})().catch(e => { console.error("FAIL", e.message); process.exit(1); });
