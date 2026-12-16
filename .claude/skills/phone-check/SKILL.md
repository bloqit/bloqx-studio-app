---
name: phone-check
description: See the app the way a phone user does. Use after any visible change, or when Gilad asks "how does it look". Runs the app on an emulated iPhone and Android, takes screenshots of each screen.
---
# Phone check

1. `npm start` in the background (port 8080). Stop it afterwards, only that process.
2. Playwright is preinstalled: `require('playwright')`, launch with `executablePath: '/opt/pw-browsers/chromium'` and `args: ['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']`.
3. Emulate `devices['iPhone 14']` and `devices['Pixel 7']`. Do not set deviceScaleFactor by hand.
4. Walk the flow like `tests/flow.test.js`: photo, floor, design, result. Screenshot each screen into the scratchpad folder.
5. Look at the screenshots. Check: nothing cut off, text readable, buttons reachable with a thumb, no overlap.
6. Report what is wrong in plain words. Fix, then repeat.
