# Bloq.X Shop View — context for Claude Code

Start here. This repo continues a prototype built in a Claude chat on 10–11 Dec 2026.
Owner: Gilad Avidor (VP Product, Bloq.it; co-leads Bloq.X with Paulo Ribeiro).

## What this is
A client-facing app. A shop owner takes a photo of their shop, marks the floor, and sees Bloq.X smart shelves placed in the photo. They change the layout by hand and get a result page with capacity, estimates and a parts list. Smart shelf (Shop) first. MegaPoint later.

## Where this stands (16 Dec 2026)
- The app is an installable web app (PWA): `app/manifest.webmanifest`, `app/sw.js`, icons. Libraries are vendored in `app/vendor/`, no CDN.
- Goal: a real app Gilad shares with a small team, on iPhone and Android, without app stores. MegaPoint mode is the next big build.
- GitHub set-up for Gilad: `docs/SETUP-GITHUB.md`. Phone install: `docs/INSTALL-ON-PHONE.md`. MegaPoint plan: `docs/MEGAPOINT.md`.
- Gilad is a product leader, not a developer. Explain steps plainly. Do the Git work for him.

## Where things are
- `app/index.html` — the page (HTML). Styles in `app/css/app.css`. Code in `app/js/1-core.js` … `9-flow.js` (classic scripts, shared names, load in number order) and `app/js/hero.js`. Map in README.md. Libraries in `app/vendor/` (three.js 0.147.0, GLTFLoader, RoomEnvironment, jsPDF 2.5.1).
- `app/models/` — the five .glb models go here. See its README. Missing models fall back to drawn shelves.
- `assets/bloqx-icon.png` — the Bloq.X icon Gilad supplied. Use it as is. Never redraw a Bloq.it or Bloq.X logo.
- `docs/PRODUCT.md` — vision, flow, what is real and what is demo.
- `docs/TECH.md` — how the code works, data format, rules.
- `docs/DESIGN.md` — look and tokens, and the design-system repo to pull.
- `docs/BACKLOG.md` — ordered next jobs, and decisions still open.
- `tests/flow.test.js` — end-to-end check on an emulated iPhone.
- `reference/megapoint-studio.html` — the earlier MegaPoint Studio tool. Reference only (cameras, coverage, journey, business case).

## Run and test
- `npm install`, then `npm start` and open http://localhost:8080 (bump `VERSION` in `app/sw.js` on every release)
- `npx playwright install chromium`, then `npm test`

## Working rules (from Gilad)
- Short plain sentences. Scannable. Few colours. No decorative copy.
- Never invent content. Unknown numbers, specs or prices are left out or clearly marked as estimate, demo value or illustrative.
- Link work items to their ticket (Jira or Monday).
- Names: Bloq.it, Bloq.X, Bloq.OS, MegaPoint, Shop.
- Design must be simple enough for anyone. Phone first.

## Facts you can rely on
- Shelf modules, sizes, shelf heights, dividers, covers, aisle and entrance rules come from André Lima's Shop configurator (https://claude.ai/artifact/QmsBRwixuw5pPSYPH1KTCc). André owns that tool. Details in docs/TECH.md.
- Brand orange is #EA580C (Bloq.it design system v3.1, secondary.600).
- Estimates on the result page use Gilad's store-pays model: 25 open days a month, EUR 0.15 income per parcel, 30 seconds saved per parcel. All unmeasured.
- Placeholders, not facts: 80% of slots in use, 2 days a parcel waits, camera positions and count, "50 parcels in 5 min".

## Not built yet
Real sign-in, saved and shared projects, prices, quote and order, live AR, video, room scan, MegaPoint mode, hiding shelves behind real objects.

## First jobs
See docs/BACKLOG.md. In short: 1) put the code in Git and protect main, 2) add the design system repo as a submodule and apply it, 3) host it behind a sign-in wall for the team, 4) get André's models, 5) MegaPoint mode.
