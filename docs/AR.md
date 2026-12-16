# AR mode (v0, 16 Dec 2026)

Page: `app/ar/index.html` + `app/ar/ar.js`. Own page, not part of the one-file photo app.

## Flow
Scan the floor -> **Here** (place) -> turn, add or remove modules, **Move** -> **Move the parcels** (animation, floor to shelf) -> **Bloq.X it** (LED wave) -> **Get quote** (summary).

## Where it runs
| Device | What you get |
|---|---|
| Android, Chrome, https page | Real AR (WebXR): floor hit-test, shelf stays in place as you walk, anchors when the phone supports them. |
| iPhone, any browser | 3D preview only (drag to orbit, pinch to zoom). iPhone Safari has no WebXR. For the photo planner use `index.html`. |
| Desktop | 3D preview. |

WebXR needs a secure page: https, or `localhost`.

## What is real and what is illustration
- Shelf size, 6 levels, 5 dividers per module, shelf heights: from the Shop configurator (docs/TECH.md).
- Parcels, 80% fill, shelf colours, the header sign and LED colours: illustration or demo value.
- Logo: the supplied Bloq.X icon (`app/icons/icon-512.png`, scaled from 128 px, soft). The new logo V4.1-D is not approved yet.
- Price in the quote: EUR 125 per bundle of 10 modules + 1 camera is an open assumption.
- **"Bloq.X it" does not erase real parcels.** It lights the shelf. Real erasing needs a computer-vision model (see Next).

## Not tested on a device
Headless tests cover the preview flow (`npm run test:ar`). WebXR code paths (hit-test, anchors, dom-overlay) were written to the spec and have NOT been run on a phone. First job: test on an Android phone and report what happens.

## Next
1. Test on Android. Fix what breaks.
2. iPhone AR: either USDZ Quick Look (place and walk around, no custom buttons) or a native app (full flow, needs Apple Developer account and TestFlight).
3. Erase real parcels: photo step with a segmentation + inpainting model on a server. Not possible live in Chrome (no clean camera frames). Needs a decision on cost and hosting.
4. Real .glb models from Andre Lima instead of drawn boxes.
5. Light estimation so the shelf matches the room light.
6. Button colour: set `--action` in `app/ar/index.html` once Gilad names the colour.
