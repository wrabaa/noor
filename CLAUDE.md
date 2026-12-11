# QIYAM (was NOOR) — rules for Claude

Siza's Islamic companion PWA, a spin-off of RISEN (repo wrabaa/risen). Plain HTML/CSS/JS, no build step, offline, IndexedDB ('noor', store 'settings').
New chat? Read `NOOR-HANDOFF.md` (plan, status, what is next).
Siza is not a developer: short plain answers, flag problems before building, build only after his "go".

## Origin (4 Dec 2026)
Started from RISEN release 2026-12-03.6. These files are RISEN's own, UNCHANGED, so fixes can be copied either way:
`shared.js`, `prayer.js`, `dhikr.js`, `quran.js`, `ramadan.js`, `styles.css` (NOOR-only styles sit in a <style> block in index.html).
`db.js` is NOOR's own but exposes `RisenDB.getSettings / setSetting` so the card files work as they are.
`app.js` = the Home (8 cards in TILES, order by `homeOrder`, minimize chevron, peek line), the Prayer sheet code (copied from RISEN app.js) and the Backup sheet.
Once NOOR's look starts to change, these files will drift from RISEN: note here which ones were changed.
- COPIED from RISEN `2026-12-11` (QIYAM edits marked in the file): `music.js`.
- CHANGED from RISEN: `styles.css` (colours, .2 / .4), `quran.js` (.5 Juz mode, .18 Ramadan goal), `ramadan.js` (.18 Ramadan mode), `prayer.js` (.27 worldwide).

## Shared with RISEN (4 Dec, Siza)
RISEN's `qiyam/` page (repo wrabaa/risen, Siza's me.html, crescent in the tab bar) LOADS this repo's files from `/noor/` (same site wrabaa.github.io): every change here reaches RISEN by itself. So:
- Never rename / remove a QIYAM file or a global (`Prayer`, `Dhikr`, `Quran`, `Ramadan`, `Qibla`, `Fasting`, `Asma`, `Week`, `I18N`, `L`, `RisenDB` API) without fixing RISEN's loader too.
- Card layout CSS goes in `components.css` using variables (`--acc`, `--acc2`, `--ink`…), never fixed copper; the QIYAM look (peach, copper, pictures) goes in `theme-warm.css`.
- Settings keys are shared with RISEN's database there: `homeOrder` / `homeCollapsed` / `lang` are renamed by RISEN's loader (q…) so they don't clash with RISEN's own Home.
- Data does NOT sync between the two icons (iPhone keeps each icon's storage apart). A Raspberry Pi sync server is planned later.

## Every release
1. Bump the number in `version.js` (YYYY-MM-DD.N) — sw.js and Settings read it; add any new file to `FILES` in `sw.js`.
2. Test in headless Chrome at 390 and 375 wide (`service_workers='block'`).
3. Add a line to the log below. Commit, push.

## Log
- `2026-12-11.9` MUSIC (same change in RISEN's music.js `.6`, the two files stay twins): swipe the cover / song name left = next song, right = the song before (`Music.swipe(#tiles)`, `.mhead` has data-noswipe + touch-action pan-y); REPEAT ONE button (5th in the row, lit when on, setting `qiyamRepeat`; RISEN `musicRepeat`): the same song again until turned off, off = the list plays on.
- `2026-12-11.8` ARRANGE fix (Siza: in RISEN the Music card jumped back): the drag skips hidden cards; RISEN hides Qibla (risen-theme.css), so the card under it (Music) measured against a 0-size card and never swapped.
- `2026-12-11.7` Sacred-month red moved from styles.css to components.css: RISEN's Deen page loads only components.css from QIYAM (its own RISEN styles otherwise), so the red never showed there. RULE: any style a QIYAM feature needs in BOTH apps goes in components.css. RISEN side (risen `.5`): after a new QIYAM, components.css is fetched fresh too.
- `2026-12-11.6` SAFETY (Siza: card drag stopped working after the Music release): app.js no longer needs the matching index.html — the 'My songs' sheet is made by app.js, and the player is read from `window.QMusic` (a silent stand-in when music.js is missing), so a phone holding old + new files mixed keeps a working Home. RISEN side (risen `.4`): after a new QIYAM is found, the Deen page loads every file fresh (`?fresh=1`, no 3 s fallback to old copies), so files are never mixed there.
- `2026-12-11.5` After a new release loads, a toast '✓ QIYAM updated · version' (localStorage `qiyam.ver`). RISEN side (risen `.3`): its Deen frame now checks /noor/version.js (crescent tap, app back to front, RISEN pull to refresh, every 10 min) and reloads itself on a newer QIYAM — before, a QIYAM-only release never reached RISEN while the app stayed open.
- `2026-12-11.4` MUSIC card (Siza: one player for QIYAM, one for the gym): `music.js` = a COPY of RISEN's music.js (artist QIYAM, `window.musicPause` / `musicPlaying` so RISEN's player and this one never play together). db.js v2: stores `songs` + `songdata` (not in the backup). Card + 'My songs' sheet copied from RISEN (app.js, index.html), shuffle setting `qiyamShuffle`, minimized card shows the song name, redraws in place (patchTile). Inside RISEN the loader tags these songs kind:'qiyam' in RISEN's stores, RISEN's gym player skips them. A new release never reloads while a song plays. Arabic: card title الصوتيات; controls stay left→right.
- `2026-12-11.3` NO FLICKER every minute (Siza): the minute tick no longer rebuilds a whole card when only its text changed (prayer countdown): `patchTile` in app.js updates just the changed words/numbers in place (Arabic kept via I18N.tr); a card whose layout changed is still rebuilt.
- `2026-12-11.2` Ramadan added to the red headline months (5 in all, Siza's choice; Ramadan is not one of the 4 sacred months).
- `2026-12-11.1` Sacred months (Muharram, Rajab, Dhul-Qa'dah, Dhul-Hijjah): Hijri headline month name red italic + ★ (`paintHello` .sacred / .sacredstar in styles.css; i18n PAT rule for a month name on its own).
- `2026-12-04.1` First release: Ramadan · Prayer · Dhikr · Quran cards, Hijri date as the Home headline, Backup (export / import JSON), lime crescent icon.
- `2026-12-04.2` Palette "Ramadan 2026 — Modern Luxury": bg Obsidian #191C1B, cards #222826, lines Deep Olive #303D32, text Porcelain #F5F2EB, muted Warm Taupe #A99B89, accent Muted Bronze #A58A62 (was lime), soft Soft Sand #E9E0D3 / Oat Beige #D8CBB8; tasbih ring bronze → gold #C9A46A (65 %) → muted red #B5523F; prayer 'to go' Oat Beige; icon crescent bronze on Obsidian (placeholder).
- `2026-12-04.3` Siza's own icon (embossed mosque, crescent, Quran, lantern, misbaha): cropped to the tile and stretched ~4 % to square so the iPhone's rounding hides its own corners.
- `2026-12-04.4` Brighter + eye candy: muted text #CDBFA9, accent lifted to gold-bronze #C9A86E, gold gradient Hijri headline, olive light in each card's top-left, gold glow on rings and big numbers, bronze card numbers (CSS in index.html <style> + styles.css colours).
- `2026-12-04.5` Quran BY PAGE or BY JUZ (sheet switch). Setting `quranMode`; place always stored as a page (Juz mode = first page of the juz, from QPAGE_JUZ), goals `quranGoal` (pages) / `quranGoalJuz`; +1 JUZ / − one juz; hold +5 only in page mode. quran.js now CHANGED from RISEN.
- `2026-12-04.6` ENGLISH / العربية switch (gear → Settings → Language; the gear sheet is now Settings: Language + Backup). `i18n.js`: setting `lang` in DB + localStorage `noor.lang`, switching reloads once; Arabic = dir rtl + every English text swapped from the `AR` table / `PAT` patterns by a MutationObserver, so card files stay English. Lebanese month names (كانون الثاني…), Western digits, no letter-spacing in Arabic. NEW TEXT IN ANY FILE = add its Arabic to `AR` (or `PAT` if it has numbers).
- `2026-12-04.35` Styles split, NO visible change (screenshots compared): `components.css` = card layout with colour VARIABLES only (shared with RISEN's qiyam/ page), `theme-warm.css` = the QIYAM look + the variable values (--acc, --acc2, --ink, --on-acc, --track, --dim2, --dim3, --faint2, --well, --acc-rgb, --acc2-rgb, --acc-grad, --lift). index.html loads theme-warm.css THEN components.css.
- `2026-12-04.34` NO FLICKER: a new release no longer reloads the app while it is on screen (Siza saw it 'restarting'); the reload waits until the app is hidden. Note: the minute tick only redraws a card whose text changed.
- `2026-12-04.33` Version number shown at the bottom of Settings ('QIYAM · 2026-12-04.33'). The number now lives ONLY in `version.js` (sw.js importScripts it).
- `2026-12-04.32` Week card: days still to come show the same layout (0, ☀ ☾, ·) faded, instead of empty (Siza).
- `2026-12-04.31` SCROLL FIX: Settings / Quran / Tasbih / Asma sheets start near the top (wrap padding = safe area + 12 px instead of 14vh) so their max-height fits the screen and the bottom can be reached.
- `2026-12-04.30` Settings: under RESTORE FROM FILE, in Arabic in both languages: «صدقة جارية عن جميع المسلمين وعن آل ربعة» (Siza).
- `2026-12-04.29` Weeks run MONDAY → SUNDAY (Siza): Week card shows this week's Mon–Sun (days to come empty, totals = this week so far); Prayer card week dots Mon–Sun too (days to come faded).
- `2026-12-04.28` Settings sheet (and Quran, Tasbih, Ask sheets) scroll inside when taller than the screen (Siza).
- `2026-12-04.27` WORLDWIDE PRAYER TIMES (prayer.js now CHANGED from RISEN): 18 methods (`Prayer.METHODS`: MWL, ISNA, Egypt, Umm al-Qura (Isha Maghrib+90, +120 in Ramadan), Karachi, Diyanet, Tehran, Jafari, Dubai, Qatar, Kuwait, Jordan, SE Asia 20/18, Russia, Morocco, Algeria, Tunisia, France 12°); AUTO picks by region boxes (`REGIONS`, first match; anywhere else MWL), Hanafi Asr auto for South Asia, manual override in the Prayer sheet (method select, Asr AUTO/STANDARD/HANAFI). High latitudes: angle-based rule everywhere (Fajr ≥ sunrise − night×f/60, Isha ≤ sunset + night×i/60); midnight sun / polar night (|lat| > 65 and no sunrise/sunset) → times of latitude 65°. Auto location (setting `prayerAuto`, default ON): on every open, if > 30 km from the saved place → saves new lat/lon, toast '📍 Prayer times updated…'; BAABDA button turns auto OFF. Prayer card shows '📍 region · method' when away from Baabda. Settings `prayerMethod`, `prayerAsr`. Checked: Baabda unchanged; Makkah, New York, Toronto, London, Oslo/Reykjavik/Tromsø June+Dec, Sydney, Jakarta, Karachi, Cairo, Istanbul, Dubai, Paris, Cape Town all give real times. i18n FIX: a PAT rule that returns the text unchanged now lets the next rule try.
- `2026-12-04.26` Asma title centred between its two carvings (one line). Fasting card gets the carved corner; Today / Tomorrow move in 58 px to clear it.
- `2026-12-04.25` Asma card: carved lattice in BOTH top corners (left one mirrored), so the centred card stays balanced.
- `2026-12-04.24` Asma card content takes the full card width, so the name is truly centred (Siza).
- `2026-12-04.23` ARRANGE CARDS: hold a card's title line 0.5 s (or Settings → ARRANGE CARDS) → all cards fold to their title with a ≡ grip and a bar 'Drag the cards… DONE'; drag up/down (pointer events, cards swap as the middle passes a neighbour, numbers renumber live); DONE saves setting `homeOrder` [titles]. `orderedTiles()` sorts TILES by it; a new card not in homeOrder goes to the end. Taps and the minute tick are off while arranging.
- `2026-12-04.22` WEEK card (upgrade #6, `week.js`, before Qibla): last 7 days (today last, highlighted): Prayers n/5 (copper disc at 5/5), Azkar ☀ morning / ☾ evening done, Quran pages read, Fast ✓ (fastLog or ramadanLog.f); totals n/35 prayers · n/14 azkar · pages · fasts. Azkar + Quran had no history, so the card stores a daily snapshot `weekLog` {date: {q, am, pm}} (60 days) whenever the Home draws; those rows start filling on 4 Dec 2026. Arabic weekday letters ن ث ر خ ج س ح.
- `2026-12-04.21` ASMA AL-HUSNA card (upgrade #5, `asma.js`, under Dhikr; order Ramadan · Prayer · Quran · Dhikr · Asma al-Husna · Fasting · Qibla): one name a day (day count from 1 Jan 2026, mod 99), big Arabic name, transliteration + English meaning (Arabic mode: short Arabic meaning), ‹ › browse (not saved), ALL 99 sheet (#asmaSheet, today highlighted, tap a name to show it). 99 names in Tirmidhi 3507 order incl. al-Ahad. FIX: app.js now waits for DOMContentLoaded before the first draw (the Home could draw before ramadan.js loaded → 'Ramadan is not defined').
- `2026-12-04.20` Quran card gets the carved lattice corner (96 px), surah name moved in 40 px so it clears it.
- `2026-12-04.19` FASTING card (upgrade #4, `fasting.js`, before Qibla): Today / Tomorrow status, next 3 Sunnah fasts (45 days ahead), ✓ FASTED TODAY (setting `fastLog`), count this Hijri month, Six of Shawwal n/6 in Shawwal. Rules: Mon, Thu, White Days 13–15, Arafah 9 DhH, first days of DhH, Tasu'a/Ashura 9–10 Muharram, Shawwal from day 2 until 6 done; no fasting: Eid al-Fitr, Eid al-Adha, Tashreeq 11–13 DhH; Ramadan = obligatory. Source line: Riyad as-Salihin, Book of Fasting. Checked: Arafah 1448 = Sat 15 May 2027, Ashura 1449 = Tue 15 Jun 2027.
- `2026-12-04.18` RAMADAN MODE (upgrade #3, ramadan.js now CHANGED from RISEN): during Ramadan the card shows DAY n of 30 ring, the next of IFTAR (Maghrib) / IMSAK (Fajr − 10 min) with its time and a red countdown, days to Eid, FASTED + TARAWEEH tick buttons (setting `ramadanLog` {date: {f, t}}), a 30-day strip (copper = fasted, outline = today, dot = odd nights 21–29), and from day 20 a Laylat al-Qadr line. Quran daily goal becomes 20 pages / 1 juz during Ramadan (quran.js). Settings → Preview Ramadan mode (setting `ramadanPreview`) fakes day 23 to see it now. Minimized card shows the countdown.
- `2026-12-04.17` Card order: Ramadan · Prayer · Quran · Dhikr · Qibla (compass last, Siza).
- `2026-12-04.16` Qibla card gets the carved lattice corner (104 px, top-right; left in Arabic).
- `2026-12-04.15` Card order: Ramadan · Prayer · Quran · Qibla · Dhikr (Quran moved under Prayer).
- `2026-12-04.14` Ramadan card: lattice removed (Siza), only the lantern stays. Dhikr card keeps its small lattice.
- `2026-12-04.13` 12-hour clock (Siza): every prayer time without AM/PM (`clk12` in app.js, card row + Prayer sheet); only the big next-prayer time has a small AM / PM (`.pampm`, Arabic ص / م). The 'to go' countdown is unchanged.
- `2026-12-04.12` QIBLA card (upgrade #2, `qibla.js`, 3rd card after Prayer): great-circle bearing + km to the Kaaba from the Prayer place (Baabda = 162°, 1,443 km). START COMPASS asks iPhone motion permission (tap), dial turns with the phone (webkitCompassHeading / deviceorientationabsolute), Kaaba marker on the dial, needle at the top; within ±5° the dial glows 'Facing the Qibla ✓', else 'Turn right/left N°'. Stops when the app is hidden. Nothing saved.
- `2026-12-04.11` PRAYER TRACKER (upgrade #1): tap a prayer's time on the Prayer card to tick it prayed (✓ under it; only once its time has come, else 'Not time yet'; tap again to untick; Sunrise is not a prayer). Under the row: 'N/5 today', 7 week dots (full = 5/5, half = some, today outlined) and Streak (days in a row with 5/5, counted from today if done else from yesterday). Setting `prayLog` {date: [names]}, last 400 days, in Backup. The Hijri line under the times is gone (it is the Home headline).
- `2026-12-04.10` App renamed NOOR → QIYAM (قيام) on screen, home-screen name, manifest, backup file (`qiyam-backup-…`, app:'qiyam'; old 'noor' backups still restore). Kept on purpose: repo/link `noor`, database name 'noor', localStorage `noor.lang` (renaming those would lose data on the phone).
- `2026-12-04.9` Prayer 'to go' countdown in Ferrari red #FF2800 (`--clock-red`).
- `2026-12-04.8` Siza's GPT pictures in `assets/ui/`: header.jpg (mosque at sunset, arch, palm; #app background, mirrored in Arabic), lantern.jpg + lattice.jpg on black, laid on the black cards with mix-blend-mode:lighten (Ramadan: lattice ::before + lantern ::after; Dhikr: small lattice ::after), mirrored to the left in Arabic. Hijri year solid dark copper #8A4512 + peach text glow for contrast on the sky.
- `2026-12-04.7` WARM look from Siza's mockup "Noor Ramadan Companion": peach-sand sunset page (#D9A67E → #F3D6B9), glossy black cards #1A1916 with copper rim, copper accent #DDA068, next prayer in a copper pill, Hijri year in copper (`paintHello`, span .yr), gear in a dark rounded square, status bar black-translucent. Sheets + Azkar page stay dark. All in the index.html <style> block (`.7 WARM`). 

## Ideas (wait for Siza's go)
- Upgrade list (4 Dec, Siza picks the order; my suggestion 1 → 2 → 3):
  1. ~~Prayer tracker~~ DONE .11
  2. ~~Qibla compass~~ DONE .12
  3. ~~Ramadan mode~~ DONE .18
  4. ~~Sunnah fasting card~~ DONE .19
  5. ~~Asma al-Husna~~ DONE .21
  6. ~~Week summary~~ DONE .22
  7. ARABIC: DONE in .6 as a Language switch in Settings (Siza chose a switch now, not a second link). Every new feature must add its Arabic to i18n.js.
- Limits to remember: no adhan / prayer-time alerts without a server; no tasbih vibration in iPhone Safari.
