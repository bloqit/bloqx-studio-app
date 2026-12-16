---
name: shop-rules
description: Domain rules for the Bloq.X Shop (smart shelf) planner. Use before changing shelf sizes, layout, conflict rules, KPIs, prices or any number shown to a client.
---
# Shop rules

Source of truth: `docs/TECH.md` (types, conflict rules, auto layout, KPIs) and André Lima's Shop configurator. Read them before editing `calibrate`, `conflict`, `autoLayout`, `kpi`.

## Never invent
- Unknown number, spec or price: leave it out, or mark it "estimate", "demo value" or "illustrative".
- Placeholders, not facts: 80% slots in use, 2 days a parcel waits, camera positions and count, "50 parcels in 5 min".
- Estimates: 25 open days a month, EUR 0.15 income per parcel, 30 s saved per parcel. All unmeasured.
- Price rule is open: EUR 125 per bundle of 10 shelf modules + 1 camera, or per module. Keep it a setting until Gilad confirms.
- MegaPoint: camera model, field of view, prices, door sizes are unknown. Ask Paulo Ribeiro. Do not guess.

## Names
Bloq.it, Bloq.X, Bloq.OS, MegaPoint, Shop. Never redraw a logo. Use `assets/bloqx-icon.png` or design-system files.

## Writing for the screen
Short plain sentences. Scannable. Few colours. No decorative copy. A child should know what to tap.

## Keep the state compatible
Saved key `bloqx-shop-view-v1`. If the shape of `P` changes, migrate old saves or bump the key and say so.
