# NOOR — rules for Claude

Siza's Islamic companion PWA, a spin-off of RISEN (repo wrabaa/risen). Plain HTML/CSS/JS, no build step, offline, IndexedDB ('noor', store 'settings').
Siza is not a developer: short plain answers, flag problems before building, build only after his "go".

## Origin (4 Dec 2026)
Started from RISEN release 2026-12-03.6. These files are RISEN's own, UNCHANGED, so fixes can be copied either way:
`shared.js`, `prayer.js`, `dhikr.js`, `quran.js`, `ramadan.js`, `styles.css` (NOOR-only styles sit in a <style> block in index.html).
`db.js` is NOOR's own but exposes `RisenDB.getSettings / setSetting` so the card files work as they are.
`app.js` = the Home (4 cards, minimize chevron, peek line), the Prayer sheet code (copied from RISEN app.js) and the Backup sheet.
Once NOOR's look starts to change, these files will drift from RISEN: note here which ones were changed.

## Every release
1. Bump `VERSION` in `sw.js` (YYYY-MM-DD.N); add any new file to `FILES` there.
2. Test in headless Chrome at 390 and 375 wide (`service_workers='block'`).
3. Add a line to the log below. Commit, push.

## Log
- `2026-12-04.1` First release: Ramadan · Prayer · Dhikr · Quran cards, Hijri date as the Home headline, Backup (export / import JSON), lime crescent icon.

## Ideas (wait for Siza's go)
- New colours and look (Siza: "change the colours a bit, maybe the look").
- Expand the Islamic cards.
