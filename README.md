# Bloq.X Shop View

See Bloq.X smart shelves in a photo of your own shop. Then see them in your real room in AR.

Status: working demo, not a product. Sign-in, prices and ordering are not real yet.

## See the app live (no install)
| Where | How |
|---|---|
| Any phone or computer | Open the Claude link: https://claude.ai/artifact/AVYjSfsYa7gW5DwAwzjGnM (only people it is shared with can open it). |
| Team test link (needed for AR) | GitHub → Actions → **Publish test link** → Run workflow. The link appears in the run. First time only: Settings → Pages → Source: **GitHub Actions**. |
| Your own computer | `npm install`, then `npm start`, then open http://localhost:8080 |

## What a user does
1. Add a photo or short video of the shop, or tap **Try the demo room**.
2. Touch the four floor corners and type the floor size.
3. Shelves appear. Drag or nudge them, tap **OK, place it**.
4. **See my result**: before/after, capacity, estimates, parts list, PDF, the story.
5. **View in your room**: iPhone opens Apple AR (Quick Look). Android Chrome uses the live AR page (`ar/`).

## Where the code is
No build step. The browser runs these files as they are.

| Path | What it is |
|---|---|
| `app/index.html` | The page: screens and buttons (HTML only). Loads the files below. |
| `app/css/app.css` | All styles. |
| `app/js/1-core.js` | Helpers, Shop module facts, app state, save and load. |
| `app/js/2-rules.js` | Layout rules: footprints, conflicts, walking space, auto layouts, numbers (KPIs). |
| `app/js/3-calibrate.js` | Works out the camera from the four floor dots. |
| `app/js/4-scene.js` | 3D: materials, shelves, parcels, story animation. |
| `app/js/5-interact.js` | Extra photos, floor dots, dragging and nudging shelves. |
| `app/js/6-panels.js` | Floor and Design side panels. |
| `app/js/7-report.js` | Result page and PDF. |
| `app/js/8-ar-export.js` | iPhone AR file (USDZ) and Quick Look. |
| `app/js/9-flow.js` | Steps, photo/video intake, start-up. |
| `app/js/hero.js` | Landing animation: parcel piles fly onto shelves. |
| `app/ar/` | Live AR page (Android WebXR, iPhone Quick Look). |
| `app/vendor/` | Libraries (three.js 0.147, jsPDF, USDZ export). |
| `app/sw.js`, `app/manifest.webmanifest` | Installable app and offline use. Bump `VERSION` in `sw.js` on every release. |
| `tests/` | Automatic checks. `npm test` runs the main six. QA and UX suites: `npm run test:qa`, `npm run test:ux`. |
| `tools/build-artifact.js` | Builds the one-file version for the Claude link (`dist/`). |
| `docs/` | Product, tech, design, AR, backlog, QA and UX reports. |

The `app/js` files are plain scripts that share names. Load them in number order (as `index.html` does).

## Test
```
npm install
npx playwright install chromium
npm test
```

## Change something
1. Make a branch, change the code, run `npm test`.
2. Open a pull request. Tests run on GitHub. Merge when green.

Read `CLAUDE.md` first, then `docs/`.
