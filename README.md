# Prayer Times

Personal web app: Diyanet prayer times plus the windows every madhab agrees on.
Runs fully on the phone (offline, location never leaves the device).

Live: https://omer-odemis.github.io/prayer-times/

Calculation: [adhan-js](https://github.com/batoulapps/adhan-js) 4.4.3, MIT, see `vendor/adhan-LICENSE`.
Diyanet match: Turkey method, Isha 17° in Turkey / 16° elsewhere, checked against full-year Diyanet tables (Istanbul, Phoenixville, Miami) within 2 min.
Town names: [GeoNames](https://www.geonames.org/) cities15000, CC BY 4.0, rebuilt with `tools/build-towns.py`.
Self-check: `node test.js`.
