# Preview Updates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A `preview/` copy of the app with summary strip, Hijri date, Qibla bearing, Friday and Ramadan modes, and an offline town name with "checked N ago".

**Architecture:** `preview/index.html` is a copy of the root page; new pure helpers live in `preview/lib.js` (browser global `PT`, also `module.exports` for a Node self-check). Towns come from a trimmed GeoNames file fetched lazily.

**Tech Stack:** Plain HTML/JS, adhan-js 4.4.3 (`../vendor/`), `Intl.DateTimeFormat` islamic-umalqura, Node for the self-check, Playwright MCP for the visual check.

**Spec:** `docs/superpowers/specs/2026-12-06-preview-updates-design.md`

## Global Constraints
- Root files (`index.html`, `sw.js`, `manifest.webmanifest`) unchanged.
- Preview registers no service worker.
- `psz-loc` keeps `{lat,lon,name}`; new fields only added (`at` = ms timestamp of last GPS check).
- No network calls except same-origin `towns.txt`.
- GeoNames credit: "Town names: GeoNames (CC BY 4.0)" in the How-it's-worked-out section.

## Review Focus
1. Saved location from the main app has no `at` → header shows name, no age, no crash.
2. `towns.txt` fails to load (offline before first fetch) → keep the saved name.
3. Hijri month 9 detection must use the `islamic-umalqura` calendar with `en-u-nu-latn` numerals (else Arabic digits break `parseInt`).
4. Viewing another day with ‹ › → Friday/Ramadan follow the viewed day, banner follows today.
5. Mid-ocean / no town within the list → nearest still returns something; label used as-is.

---

### Task 1: Town data + helpers with self-check

**Files:** Create `tools/build-towns.py`, `preview/towns.txt`, `preview/lib.js`, `preview/test.js`

**Interfaces — Produces (`PT` global / module.exports):**
- `nearestTown(text: string, lat: number, lon: number) -> string` — `text` lines `name\tlat\tlon\tCC-or-ST`; returns `"Name, ST"` (US) / `"Name, CC"`.
- `hijri(d: Date) -> {day:number, month:number, year:number, text:string}` — `text` like `"≈ 25 Jumada II 1448"`.
- `compass(deg: number) -> string` — 8 points, `N NE E SE S SW W NW`.
- `ago(ms: number) -> string` — `"just now"`, `"4 min ago"`, `"3 h ago"`, `"2 days ago"`.

- [ ] Step 1: `build-towns.py <cities15000.txt> <out>` writes `name\tlat(2dp)\tlon(2dp)\tlabel` (label = admin1 for US, else country code). Expected size < 1 MB.
- [ ] Step 2: `test.js` asserts: `nearestTown(t,40.13,-75.51)==='Phoenixville, PA'`; `nearestTown(t,41.01,28.95)==='Istanbul, TR'`; `compass(58)==='NE'`, `compass(350)==='N'`; `hijri(new Date(2027,1,15)).month===9` (Ramadan 1448 8 Feb–8 Mar 2027 in Umm al-Qura, checked with Node 2026-12-06); `ago(4*60000)==='4 min ago'`. Run `node preview/test.js` → fails (no lib).
- [ ] Step 3: Implement `lib.js`. Run → `ok`.
- [ ] Step 4: Commit.

### Task 2: Preview page

**Files:** Create `preview/index.html` (copy of root, then edit). **Consumes:** Task 1 `PT.*`; adhan `new A.Qibla(coords)` (degrees from N).

- [ ] Step 1: Copy; fix asset paths to `../`; remove SW registration; add `<script src="lib.js">`; title "Prayer Times (preview)".
- [ ] Step 2: Summary strip under `#now`: one button per prayer `Fajr 5:52–7:01`, click scrolls to `#t-<name>`.
- [ ] Step 3: Header: `place · checked N ago · Hijri · weekday date`; age > 24 h → append "tap Location to refresh".
- [ ] Step 4: Qibla tile beside Night: `Qibla 58° (NE) from true north`.
- [ ] Step 5: Viewed day is Friday → Dhuhr tile title "Jumu'ah", note "Friday prayer with the congregation, from the start of Dhuhr."
- [ ] Step 6: Ramadan (viewed/today hijri month 9 or `?ramadan=1`): Fajr tile tag "Suhoor ends <fajr>", Maghrib "Iftar <maghrib>"; banner adds "Iftar in N" / "Suhoor ends in N" for the next of the two.
- [ ] Step 7: `locate()` stores `at`; when GPS moves you or the name is "Current location"/empty, fetch `towns.txt` once and set `name = nearestTown(...)`; fetch failure keeps the name.
- [ ] Step 8: Playwright at 390×844 with geolocation 40.13,-75.51: header shows "Phoenixville, PA · checked just now"; `?ramadan=1` shows Suhoor/Iftar; › to Friday shows Jumu'ah; no console errors. Screenshot both themes.
- [ ] Step 9: Root page still loads unchanged (git diff shows no root edits). Commit. Push only after Omer says yes.
