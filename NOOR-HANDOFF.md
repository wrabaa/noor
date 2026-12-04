# QIYAM (was NOOR) — handoff for a new chat (4 Dec 2026, live release `2026-12-04.35`, RISEN `2026-12-04.2`)

You are my planning partner AND builder for NOOR. I'm Siza. Short answers, plain words, real ideas: lead, and flag problems before they happen. Build only after my "go".
**Start working at once. Do NOT re-read everything.** Read ONLY: repo `CLAUDE.md` (rules + release log), then this file.

## What NOOR is
- My Islamic companion app, a spin-off of RISEN's Islamic cards (Ramadan, Prayer, Dhikr, Quran). It is a SEPARATE project, so RISEN (`me.html`) stays as it is: simple and to the point.
- NOOR is where we expand and fine-tune. If we like where it goes, we may copy pieces back into RISEN later.
- Link: https://wrabaa.github.io/noor/ · Repo: `wrabaa/noor` (public, branch `main`, GitHub Pages from `main` / root).
- Plain HTML/CSS/JS, offline, no account, all data on the phone (IndexedDB `noor`). Backup = gear → save / restore a JSON file.
- NOOR keeps its own data: tasbih, Quran page and custom azkar are NOT shared with RISEN.

## How to work on it (for Claude)
- Clone: `git clone --depth 1 https://github.com/wrabaa/noor /home/claude/noor`. Attach with `add_repo` wrabaa/noor, access push (the Claude GitHub app has noor, risen, watchtower).
- Test: `python3 -m http.server 8766` in the repo, Playwright headless Chrome at 390 and 375 wide, `service_workers='block'`.
- Every release: bump `VERSION` in `sw.js`, log line in `CLAUDE.md`, commit with the trailers, push.
- RISEN source (read-only): `https://github.com/wrabaa/risen`. NOOR started from RISEN release `2026-12-03.6`.

## Where we are (done, 4 Dec)
- `.1` First release: 4 cards (Ramadan · Prayer · Dhikr · Quran), Hijri date as the Home headline, Backup.
- `.2` Palette "Ramadan 2026 — Modern Luxury" (Obsidian, Deep Olive, Warm Taupe, Oat Beige, Soft Sand, Porcelain, Muted Bronze; Sage not used yet).
- `.3` My own icon (embossed mosque, crescent, Quran, lantern, misbaha).
- `.4` Brighter text + eye candy: gold-bronze accent `#C9A86E`, gold gradient headline, gold glow on rings, olive light in the cards.
- `.5` Quran BY PAGE or BY JUZ (✏️ on the Quran card).
- `.6` Language switch ENGLISH / العربية (gear → Settings). Arabic = right-to-left, Lebanese month names. Any new text needs its Arabic in `i18n.js`.
- `.7`–`.9` WARM look from my mockup: peach sunset page, black cards with copper rim, my GPT pictures (mosque header, lantern, lattice), countdown in Ferrari red.
- `.10` Renamed to **QIYAM** (قيام). Repo and link still `noor`.
- `.11` Prayer tracker · `.12` Qibla compass · `.13` 12-hour times (small AM/PM only on the big time).
- `.14`–`.17`, `.20`, `.25`–`.26` Carved lattice on Quran, Dhikr, Asma (both corners), Fasting, Qibla; Ramadan has the lantern only. Prayer + Week are plain.
- `.18` Ramadan mode (+ preview switch) · `.19` Fasting card · `.21` Asma al-Husna · `.22` Week card · `.23` drag to arrange cards.
- `.27` Worldwide prayer times (see below).
- **Card order now:** Ramadan · Prayer · Quran · Dhikr · Asma al-Husna · Fasting · Week · Qibla (I can change it myself by dragging).
- Colours: fine for now. We MAY change them later, but not yet.

## Waiting on ME (Siza) — after the break
- Test QIYAM on the iPhone: finger-drag of the cards, the Qibla compass for real, the location question (if it asks EVERY time, tell Claude), Ramadan preview (switch it OFF after), no more flicker (Settings version line = latest).
- Test the RISEN Deen page (crescent tab on me.html): same cards in lime, my RISEN data, back arrow, offline after one visit.
- Read the 99 names + meanings and the Azkar wording; send only what's wrong.
- Decide: rename the repo `noor` → `qiyam` (Backup first → rename on GitHub → add the icon again → Restore). ⚠️ RISEN's Deen page loads `/noor/`: if the repo is renamed, RISEN's loader + sw.js must change to `/qiyam/` in the SAME step.
- Maybe: lattice on the Prayer and Week cards (QIYAM).

## Not done yet (open)
- Raspberry Pi sync server (RISEN ↔ QIYAM ↔ other phones) — plan first.
- Adhan / prayer alerts: impossible in a web app on iPhone without a server (the Pi could do it later, or a native app).

## The plan: upgrade list — ALL DONE (4 Dec)
1. ~~Prayer tracker~~ DONE (`.11`): tap a prayer's time to tick it; 5/5 today, week dots, streak.
2. ~~Qibla compass~~ DONE (`.12`): 162° from Baabda, turns with the phone, glows when facing Makkah.
3. ~~Ramadan mode~~ DONE (`.18`): Iftar / Imsak countdown, Fasted + Taraweeh ticks, 30-day strip, last 10 nights, Quran goal 20 pages a day. Settings → Preview Ramadan mode to see it now.
4. ~~Sunnah fasting card~~ DONE (`.19`): today / tomorrow, next 3 Sunnah fasts, ✓ Fasted today, month count, Six of Shawwal.
5. ~~Asma al-Husna~~ DONE (`.21`): one name a day under Dhikr, ‹ › to browse, ALL 99 list. Source: Sunan al-Tirmidhi 3507.
6. ~~Week summary~~ DONE (`.22`): last 7 days of prayers, azkar, Quran pages and fasts, with totals. Azkar + Quran rows fill from 4 Dec 2026.
7. ~~Arabic~~ DONE (.6) as a switch in Settings. From now on every new feature ships in both languages.
- ~~Drag cards~~ DONE (`.23`): hold a card's title, or Settings → ARRANGE CARDS, drag, DONE.
- Maybe: a new look beyond colours.

## BIG PICTURE (Siza, 4 Dec): one code base, everywhere
- **QIYAM is the lab** (wrabaa.github.io/noor): the full, pretty version. Ideas are tried here first.
- **RISEN gets the same code, in RISEN's look** (DONE 4 Dec, RISEN release `2026-12-04.1`): on Siza's me.html the Islamic cards leave Home; a crescent icon in the floating tab bar opens the Islamic page `risen/qiyam/`. That page LOADS QIYAM's own files from `/noor/` (same site), so every fix in QIYAM reaches RISEN by itself. Look = RISEN (black, lime, Oswald), no pictures. Data = RISEN's own database (his tasbih, Quran page, azkar, prayer settings carry over and are in RISEN's backup).
- **Shared code YES, shared taps NO:** on iPhone every home-screen icon has its own locked storage, so ticks in RISEN do not show in the QIYAM icon (and back). Daily use = RISEN.
- **Later: sync through the Raspberry Pi** (Siza: "we are making everything, even the Pi"): a small server on his Pi that both apps talk to, so data follows him across icons / phones. Separate project, plan it with Siza first.
- Rule for QIYAM code from now on: keep card LAYOUT in `components.css` (no fixed colours, use the variables), and the QIYAM look in `theme-warm.css`, so RISEN can load the cards without the peach / copper / pictures.

## Worldwide (`.27`)
- Prayer times work anywhere: auto location on open (> 30 km moved), method picked by region (18 methods, Muslim World League elsewhere), Hanafi Asr option, high-latitude + midnight-sun rules. Prayer settings: method / Asr / auto location ON-OFF. BAABDA button = back home, auto OFF.

## Limits to remember
- No adhan / prayer-time alerts: a web app on iPhone can't ring without a server.
- No tasbih vibration: iPhone Safari doesn't allow it.

## Start of every new session
Open with this list: where we are, what's waiting on me, and the upgrade list, so I can pick where to start.
