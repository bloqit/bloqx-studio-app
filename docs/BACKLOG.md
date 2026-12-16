# Backlog — start exactly here

No tickets exist yet. Create one per item and link it here.

## Now
0. **Read** `docs/SETUP-GITHUB.md` (repo, people, branch rule) and `docs/INSTALL-ON-PHONE.md`.
1. **Git.** Create the repo `bloqx-app` in the Bloq.it GitHub organisation. Commit this folder as the first commit. Turn on the branch rule for `main`.
2. **Design system.** Give Claude Code access to `bloqit/BLOQ.X-Brand-Design-System`. Read it. Replace the hand-copied tokens in `docs/DESIGN.md` and the CSS with the real ones. Use its logo files.
3. **Models.** Get the five .glb files from André Lima into `app/models/`. Check each module faces into the room and sits on the floor. If one is back to front, add a per-model flip (the configurator has a 180° switch for this).
4. **Real phone test.** Open on an iPhone. Check: photo from the camera, dragging dots and shelves with a finger, the result page.
5. **Share with a small group.** See "Sharing" below.

## Next
6. Split `app/index.html` into modules with a build step and unit tests for `calibrate`, `conflict`, `autoLayout`, `kpi`.
7. Bring in André's layout engine instead of the simplified one here (with his agreement).
8. Photo guidance: check the photo is usable, help place the dots (edge snapping or automatic floor detection).
9. Result page as a PDF.
10. Gilad's capacity rule ("10 M-size parcels per shelf") as a setting.

15. Parcels on the floor: find them in the photo, remove them from the picture, show them on the shelves. Finding can use a vision model. Removing needs an image-inpainting model, which the demo does not have.
16. Hide shelves behind real objects (depth from the photo, or a LiDAR room scan on iPhone Pro).

## Later
11. Real sign-in with a Bloq.it account. Saved projects per user.
12. Prices, quote, online order.
13. MegaPoint mode. Gilad asked for this on 16 Dec 2026 as the next big build. Plan and open questions in `docs/MEGAPOINT.md`. Move it up once items 1 to 5 are done.
14. Live AR on the phone, video or room scan.

## Sharing with a small group
| Option | Effort | Who can open it | Needs |
|---|---|---|---|
| A. The Claude artifact, shared with named people | None | People with a Bloq.it Claude account that Gilad adds | Gilad presses Share |
| B. Static site behind company sign-in | Small | Whoever engineering allows | A hosting choice and access control from SW engineering |
| C. Real app with accounts | Large | Invited users | Items 11 and a backend |

Option A works today: https://claude.ai/artifact/HFFEGNxoEjJwSsjznzEJHL
Option B is the natural first step from this repo: the app is static files, so any host that can restrict access to a list of people will do. Which host Bloq.it uses is not known here.
Do not put it on a public URL: shop photos are client data and the sign-in is a demo.

## Decisions still open
| Decision | Who |
|---|---|
| André's agreement to reuse models and layout code | André Lima, Gilad |
| Hosting and access control for the test group | SW engineering |
| How Bloq.it account sign-in works | SW engineering |
| Where photos and projects are stored; data protection | SW engineering, legal |
| Web app only, or a phone app for live AR | Gilad |
| Who maintains the app | Gilad |
