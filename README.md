# Bloq.X Shop View

See smart shelves in a photo of your own shop.

Status: working demo. Not a product. Sign-in and ordering are demo buttons.

## Try it
```
npm install
npm start          # http://localhost:8080
```
Phone on the same Wi-Fi: open `http://<your-computer-ip>:8080`.

## Test
```
npx playwright install chromium
npm test
```

## Flow
1. Sign in (demo).
2. Add a photo, or try the demo room.
3. Drag four dots to the floor corners. Type width and depth.
4. Pick one of three layouts. Drag shelves to change it.
5. See the result: shop picture with shelves, capacity, estimates, parts list.

## Install on a phone
No app store. Open the hosted address and add it to the home screen. See `docs/INSTALL-ON-PHONE.md`.

## New to GitHub?
Follow `docs/SETUP-GITHUB.md`.

Read `CLAUDE.md` first, then `docs/`.
