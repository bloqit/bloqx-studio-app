# Tech notes

## Shape
Page `app/index.html`, styles `app/css/app.css`, code in `app/js/` (see README.md for the file map). No build step. Globals from CDN: `THREE` (0.147.0), `THREE.GLTFLoader`.
State is one object `P`, saved to localStorage under `bloqx-shop-view-v1`.

## State
```
P = { name, logo, option, cams, aisle, W, D, walls:{b,l,r},
      photo, iw, ih, pts,            // the active view
      v, views:[{photo, iw, ih, pts}],
      items:[{id, type, x, z, rot, dv?}],
      biz:{fill, dwell, days, fee, secs} }
```
- Metres. Floor is the rectangle x 0..W, z 0..D. z = 0 is the far edge, z = D the near edge.
- `pts`: 4 image points in pixels, order far-left, far-right, near-right, near-left.
- `rot`: 0, 90, 180, 270. Rot 0 faces +z (toward the camera). Front direction = (sin rot, cos rot).
- `dv`: dividers per shelf for that module. Absent = default.

## Photo to camera (`calibrate`)
1. Solve the homography from floor (X, Z) to image pixels, centred on the image middle (8 × 8 linear system).
2. Focal length from the orthogonality of the two floor axes. Fallbacks: equal-norm formula, then 0.8 × the long side.
3. Build rotation and translation, flip to three.js axes, set `cam.matrix` and `cam.fov`.
4. Reject if the camera height is under 0.2 m or over 12 m, or if the dots are in mirrored order.
Assumes square pixels, no lens distortion, principal point at the centre. Wide-angle distortion is not corrected.

## Item types (`TYPES`)
| Type | Size m (w × d × h) | Notes |
|---|---|---|
| M600-1800 | 0.6 × 0.356 × 1.8 | 6 shelves, 5 dividers default |
| M300-1800 | 0.3 × 0.356 × 1.8 | 6 shelves, 3 dividers default |
| M600-900 | 0.6 × 0.356 × 0.9 | 3 shelves, 5 dividers default |
| M300-900 | 0.3 × 0.356 × 0.9 | 3 shelves, 3 dividers default |
| DROP | 0.6 × 0.6 × 1.1 | drop-off box. Size is a placeholder |
| ENTR | 1.2 × 1.5 | entrance clear zone, flat |
| COUNTER, DISPLAY, TABLE, PILLAR | configurator presets | "already in your shop", keep clear |

Configurator facts used: shelf heights 65, 335, 605, 875, 1235, 1505, 1775 mm; max dividers = floor((width mm − 36) ÷ 40); side cover 7 mm at row ends; front cover 68 mm at joints; aisle presets 900/1000/1200/1500, default 1200; entrance zone 1500.

## Rules (`conflict`)
A shelf is red when: its body leaves the floor; bodies overlap; its body sits in another shelf's standing zone or the reverse; its zone crosses a marked wall; it touches the entrance zone; it overlaps or is blocked by a keep-clear object.

## Auto layout (`autoLayout`, `fillLine`)
Greedy. Fill the back wall with 600 modules, then 300. Then left and right walls. Then back-to-back middle rows spaced by the aisle. A module is placed only if `conflict` is clear. Keep-clear objects are respected.

## Editing
Pointer events on the canvas. Ray to the floor plane. `snap`: 50 mm grid, snaps flush to a marked wall within 0.3 m and faces inward, snaps to a neighbour's end within 0.14 m, clamps to the floor.

## Drawing
- `shelf`: the .glb model if loaded (`setModel` normalises units, up-axis and centre, as the configurator does), else drawn panels. Dividers and LEDs are instanced. Random parcels, seeded by item id.
- `covers`: side covers and joint covers from `runs` (rows of touching modules).
- Shadow on a transparent floor plane. Real objects in the photo do not hide shelves.
- `snapshots`: renders each view at up to 1280 px and composes photo + render for the result page.

## KPIs (`kpi`)
slots = Σ shelves × (dividers + 1). parcels a day = slots × fill ÷ dwell. month = day × days. income = month × fee. hours saved = month × secs ÷ 3600.

## Known limits
- Only tested headless (desktop and emulated iPhone 14). Not on a real iPhone.
- The real .glb models were never seen rendered by the author. Check orientation first.
- Photos are stored as data URLs in localStorage. Large or many photos can exceed the quota; the save is then dropped silently.
- No undo.
- In the Claude artifact the models are served from `/_blob/<id>`; in this repo from `app/models/`.

## Added 11 Dec 2026 (after the first hand-over)
- **Upload:** `readImg` shows a status line and clear errors (HEIC, unreadable file). The app also runs without WebGL and says so.
- **Look:** environment reflections (`THREE.RoomEnvironment`), cardboard and bag textures drawn on canvas (`TX`), lights tinted by the photo's average colour (`photoAvg`).
- **Move around (3D view):** `buildRoom3` builds floor, walls and ceiling from the marked floor and the ceiling height `P.H`, and projects the photo onto them with a shader. `orbit` moves a second camera around the original viewpoint (yaw ±0.6 rad, kept inside the walls). Real objects in the photo are flat in this view.
- **Price:** `P.biz.price` (default 125) per bundle, `P.biz.per` (default 10) shelf modules per bundle, 1 camera per bundle. Total = ceil(modules / per) × price. Gilad's figure "about EUR 125 for a module = 10 shelf stands + 1 camera"; the reading as a bundle of 10 modules is an assumption to confirm.
- **PDF report:** `makePdf` with jsPDF 2.5.1: before and after side by side, four KPIs, parts list, indicative total. In the Claude artifact it saves through the `downloads` capability; elsewhere through `jsPDF.save`.
- Extra CDN scripts: jsPDF, RoomEnvironment.

## Added 13 Dec 2026
- **Before picture (illustration):** `parcelPlan` gives every parcel two places: its slot on a shelf and a spot in a pile on the floor. "Show before" and the report's Before picture draw the pile over the photo. It is an illustration, not what the camera saw.
- **Story:** `startStory` / `stepStory` in the 3D view. Parcels start on the floor, shelves rise in, each parcel flies to its slot, captions show capacity and throughput. About 13 seconds. Inspired by a 3D product video Gilad shared.
- **PDF:** two pages. Page 1: dark header with the Bloq.X icon, before and after, four cards (Capacity, Throughput, Income, Labour saved). Page 2: quote table, investment card, what you get, how we estimated.

## Added 16 Dec 2026: installable app
- `app/manifest.webmanifest`, `app/sw.js` (page: network first; other files: cache first), icons in `app/icons/` (scaled from a 128 px icon; replace with sharp ones from the design system).
- Libraries moved from the CDN to `app/vendor/`.
- `tools/serve.js` is the local server. `tests/flow.test.js` also checks story, PDF, service worker and manifest.
- In this repo the PDF saves with `jsPDF.save`. The `claude.use("downloads")` branch only matters inside a Claude artifact.
