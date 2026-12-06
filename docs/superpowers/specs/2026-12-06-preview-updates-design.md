# Preview: six updates (2026-12-06)

**Intent.** Try six improvements in a side copy (`preview/`) on the iPhone before replacing the main app. Main app stays untouched.

**Goals**
1. Summary strip under the now-banner: each prayer's safe start–finish; tap jumps to its tile.
2. Hijri date in the header (Umm al-Qura via `Intl`, marked ≈).
3. Qibla bearing as a number + compass point (adhan `Qibla()`); no motion permission. Live arrow only if asked later.
4. Friday: Dhuhr tile renamed Jumu'ah with a note.
5. Ramadan (Hijri month 9, or `?ramadan=1`): "Suhoor ends" on Fajr, "Iftar" on Maghrib, banner countdown to the next of them.
6. Place name from a bundled nearest-town list + "checked N min ago"; older than a day says tap Location to refresh.

**Non-goals.** Screen-reader labels (held until Omer sees the preview), notifications, week view, live compass.

**Anti-goals.** Sending the position anywhere; breaking the main app's offline cache or saved location.

**Constraints.** Preview registers no service worker (its activate step would delete the main cache `pt-1`); the root worker's scope already covers `preview/`. Saved location (`psz-loc`) only gains fields. Town data: GeoNames cities15000 (CC BY 4.0, credited on the page), trimmed to name/lat/lon/label.

**Approaches (place name).** A: bundled town list, offline, private, ~0.8 MB (picked). B: OpenStreetMap online lookup, sends position, rejected for privacy/offline.

**Builder's calls.** Label format "Town, ST" in the US, "Town, CC" elsewhere; nearest town by flat-earth distance; list loaded lazily only when a name is needed.
