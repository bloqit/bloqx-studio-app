# Product

## Vision (Gilad, Dec 2026)
An app for shop owners (PUDO points). They take photos or a video of the shop, or scan it. The app shows Bloq.X solutions in their real space, almost like AR. They change the layout by hand. They get a good-looking report with KPIs, close to a quote, and can order online. Smart shelf first. MegaPoint later. Inspiration: IKEA Kreativ, Planner 5D, camplan.ai.

## Flow built today
| Step | What the user does | What the app does |
|---|---|---|
| Sign in | Taps one button | Demo only. No account is checked |
| Photo | Takes or uploads a photo. Optional name and logo | Scales the photo to 1600 px |
| Floor | Drags 4 dots to the floor corners. Types width and depth. Marks walls | Works out the camera position and lens |
| Design | Picks an idea, drags shelves, adds items | Draws shelves in the photo. Green and red guidance |
| Result | Reads, copies, taps Order | Pictures, KPIs, three ideas compared, parts list |

Up to 3 photos of the same floor. Before/after button. Saves in the browser only.

## Three ideas per floor
- Essential: back wall only.
- Balanced: all walls.
- Maximum: walls and a back-to-back middle row.
Each can be smart shelf, or smart shelf with cameras.

## Guidance rules shown to the user
- Green floor: space to stand in front of a shelf (900, 1000, 1200 or 1500 mm).
- Red: shelves overlap; a shelf blocks another's standing space; no room to stand; entrance not clear; outside the marked floor.

## Real, estimate, demo
| Item | Status | Source |
|---|---|---|
| Module sizes, shelf heights, dividers, covers | Real | André's Shop configurator |
| Capacity = slots = (dividers + 1) × shelves | Real rule | same |
| Parcels a day, income, time saved | Estimate | store-pays model; two placeholders |
| "50 parcels in 5 min" | Demo value | Gilad's example figure |
| Share of handovers automated | "To measure" | no data |
| Cameras | Illustrative | no camera rule yet |
| Prices | Absent | none available |
| Sign-in, order | Demo buttons | need a backend |

## Open product questions
- Gilad's rule "10 M-size parcels per shelf" versus slot counting.
- Which KPIs a shop owner cares about most. Not tested with owners.
- Who gets paid and how (see the project doc "Shop store-pays model", Dec 2026).

## People
- Gilad Avidor: owner. Paulo Ribeiro: co-lead Bloq.X.
- André Lima: owns the Shop configurator and the 3D models. His agreement is needed to reuse his code and models long-term.
- Marta Leão: Bloq.X design system.
