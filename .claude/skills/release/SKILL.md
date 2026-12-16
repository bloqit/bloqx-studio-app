---
name: release
description: Ship a change of the Bloq.X app. Use when Gilad says "release", "ship", "publish", "push this" or when a set of changes is finished. Runs the test, bumps the service worker version, commits on a branch and opens a draft pull request.
---
# Release a change

Gilad is not a developer. Do every Git step for him and say in one line what was done.

1. Run `CHROMIUM_PATH=/opt/pw-browsers/chromium npm test` (in a normal laptop setup: `npm test`). If it fails, fix or report. Never ship a red test.
2. Bump `VERSION` in `app/sw.js` (patch number: 0.2.0 -> 0.2.1). Without this, installed phones keep the old app.
3. Update `docs/TECH.md` if behaviour or data format changed. Update `docs/BACKLOG.md` if a job is done.
4. Work on a branch `claude/<short-topic>`, never straight on `main` after the first import.
5. Commit with a plain message: what changed and why.
6. Push and open a **draft** pull request. Fill `.github/pull_request_template.md`.
7. Tell Gilad: what changed, what to look at on his phone, what is still open.
