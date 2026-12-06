# Qibla Compass Implementation Plan

**Goal:** Live Qibla compass corrected to true north. **Spec:** docs/superpowers/specs/2026-12-06-qibla-compass-design.md

## Review Focus
1. Heading wrap 359°→1° must not spin the dial the long way.
2. Permission denied or no events in 3 s → message, bearing still shown.
3. Declination sign: true = magnetic + D (D east positive; PA ≈ −11°).
4. Re-render every 30 s must not reset the running compass.
5. Location change while compass runs → new bearing and declination.

### Task 1: `PT.declination(lat, lon, altKm, year) -> degrees` in lib.js
- [ ] test.js: every row of data/WMM2025_TestValues.txt matches field 5 within 0.01°; `PT.decYear(new Date(2025,6,2))` ≈ 2025.5. Run `node test.js` → fail.
- [ ] Implement WMM (coefficients inlined from data/WMM2025.COF, n ≤ 12, WGS84 geodetic → geocentric). → ok. Commit.

### Task 2: Compass UI in index.html
- [ ] Static `#qibla` section after `#tiles`; render() only updates its numbers.
- [ ] Start button → requestPermission (iOS) → listeners; dial rotation `-(heading)`, Kaaba at bearing; "Facing Qibla" ±5°; calibration hint if accuracy <0 or >25; 3 s no-data message.
- [ ] Playwright: dispatch fake `deviceorientation` events with webkitCompassHeading 0, 68.5 (≈57.5+11), 359→1 sequence; check text and transform; no console errors. Commit; ask Omer before pushing.
