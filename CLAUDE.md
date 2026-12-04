# NOOR — rules for Claude

Siza's Islamic companion PWA, a spin-off of RISEN (repo wrabaa/risen). Plain HTML/CSS/JS, no build step, offline, IndexedDB ('noor', store 'settings').
Siza is not a developer: short plain answers, flag problems before building, build only after his "go".

## Origin (4 Dec 2026)
Started from RISEN release 2026-12-03.6. These files are RISEN's own, UNCHANGED, so fixes can be copied either way:
`shared.js`, `prayer.js`, `dhikr.js`, `quran.js`, `ramadan.js`, `styles.css` (NOOR-only styles sit in a <style> block in index.html).
`db.js` is NOOR's own but exposes `RisenDB.getSettings / setSetting` so the card files work as they are.
`app.js` = the Home (4 cards, minimize chevron, peek line), the Prayer sheet code (copied from RISEN app.js) and the Backup sheet.
Once NOOR's look starts to change, these files will drift from RISEN: note here which ones were changed.
- CHANGED from RISEN: `styles.css` (colours only, .2: palette "Ramadan 2026 — Modern Luxury").

## Every release
1. Bump `VERSION` in `sw.js` (YYYY-MM-DD.N); add any new file to `FILES` there.
2. Test in headless Chrome at 390 and 375 wide (`service_workers='block'`).
3. Add a line to the log below. Commit, push.

## Log
- `2026-12-04.1` First release: Ramadan · Prayer · Dhikr · Quran cards, Hijri date as the Home headline, Backup (export / import JSON), lime crescent icon.
- `2026-12-04.2` Palette "Ramadan 2026 — Modern Luxury": bg Obsidian #191C1B, cards #222826, lines Deep Olive #303D32, text Porcelain #F5F2EB, muted Warm Taupe #A99B89, accent Muted Bronze #A58A62 (was lime), soft Soft Sand #E9E0D3 / Oat Beige #D8CBB8; tasbih ring bronze → gold #C9A46A (65 %) → muted red #B5523F; prayer 'to go' Oat Beige; icon crescent bronze on Obsidian (placeholder).
- `2026-12-04.3` Siza's own icon (embossed mosque, crescent, Quran, lantern, misbaha): cropped to the tile and stretched ~4 % to square so the iPhone's rounding hides its own corners.
- `2026-12-04.4` Brighter + eye candy: muted text #CDBFA9, accent lifted to gold-bronze #C9A86E, gold gradient Hijri headline, olive light in each card's top-left, gold glow on rings and big numbers, bronze card numbers (CSS in index.html <style> + styles.css colours).

## Ideas (wait for Siza's go)
- Maybe a new look beyond colours. Sage #899486 not used yet.
- Expand the Islamic cards.
