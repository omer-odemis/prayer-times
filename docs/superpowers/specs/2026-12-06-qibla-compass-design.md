# Live Qibla compass (2026-12-06)

**Intent.** Turn the phone to face the Qibla, offline, on Omer's iPhone (Android as a bonus).

**Goals.** "Start compass" button in the Qibla tile (iOS motion permission needs a tap); a dial that turns with the phone, a Kaaba marker at the Qibla bearing, "Facing Qibla" within ±5°; correct the magnetic compass to true north with NOAA WMM2025 (public domain per NCEI FAQ, valid 2025–2029); figure-8 calibration hint when the phone reports poor accuracy; permission denied / no compass leaves the plain bearing.

**Non-goals.** Vibration, AR camera view, altitude input (sea level assumed).

**Approaches (declination).** Own WMM code + NOAA's official test values (picked: no build step, public domain). `geomagnetism` npm (Apache-2.0, needs bundling). Ignore declination (≈11° error in PA, rejected).

**Builder's calls.** Qibla tile moves out of the 30-second re-render so the dial isn't rebuilt; iOS heading = webkitCompassHeading (magnetic, Apple docs) + declination; Android = 360 − alpha of `deviceorientationabsolute` + screen angle + declination; dial angle unwrapped so 359→0 doesn't spin; WMM files kept in `data/` for rebuilding.
