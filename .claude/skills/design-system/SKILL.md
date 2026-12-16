---
name: design-system
description: Apply the Bloq.X brand design system to the app. Use when restyling, changing colours, fonts, buttons, icons or when the design-system repo changes.
---
# Design system

Source: `design-system/` (git submodule of `bloqit/BLOQ.X-Brand-Design-System`) once connected. Until then `docs/DESIGN.md` holds hand-copied tokens. The repo wins over the doc.

## Steps
1. Read the design-system repo: tokens (colour, type, spacing, radius), components, logos, icons.
2. Put the real tokens in one CSS block of `app/index.html` as variables (`--orange-600`, `--n-900`, ...). No hex codes elsewhere.
3. Replace `app/icons/*` and `assets/bloqx-icon.png` with the repo's logo files if they are sharper. Never redraw a logo.
4. Update `docs/DESIGN.md`: remove "hand-copied", list what came from the repo.
5. Check light and dark themes, `prefers-reduced-motion`, contrast (text 4.5:1), tap targets 44 px or more.
6. Run the `phone-check` skill and show Gilad the screenshots.

## Look Gilad asked for
Orange for main actions, active step and top number. Raised pill buttons that sink on press. Frosted glass cards and header. Soft orange glow. Light and dark follow the system. Few colours; green, red, blue only carry meaning.
