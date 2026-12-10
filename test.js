// Self-check for lib.js: node test.js
const assert = require('assert'), fs = require('fs'), path = require('path');
const PT = require('./lib.js');
const t = fs.readFileSync(path.join(__dirname, 'towns.txt'), 'utf8');
assert.strictEqual(PT.nearestTown(t, 40.13, -75.51), 'Phoenixville, PA');
assert.strictEqual(PT.nearestTown(t, 41.01, 28.95), 'Istanbul, TR');
assert.strictEqual(PT.nearestTown(t, 0, -150).length > 0, true); // mid-ocean still names something
assert.strictEqual(PT.compass(58), 'NE');
assert.strictEqual(PT.compass(350), 'N');
assert.strictEqual(PT.compass(-10), 'N');
const h = PT.hijri(new Date(2027, 1, 15, 12));
assert.strictEqual(h.month, 9);
assert.strictEqual(PT.hijri(new Date(2027, 1, 7, 12)).month, 8);
assert.strictEqual(PT.hijri(new Date(2026, 11, 6, 12)).text, '≈ 26 Jumada II 1448');
assert.strictEqual(PT.ago(30000), 'just now');
assert.strictEqual(PT.ago(4 * 60000), '4 min ago');
assert.strictEqual(PT.ago(3 * 3600000), '3 h ago');
assert.strictEqual(PT.ago(2 * 86400000), '2 days ago');
assert.ok(fs.statSync(path.join(__dirname, 'towns.txt')).size < 1024 * 1024);
// NOAA WMM2025 official test values: field 5 = declination
const rows = fs.readFileSync(path.join(__dirname, 'data/WMM2025_TestValues.txt'), 'utf8').split('\n').filter(l => /^\s*20\d\d/.test(l)).map(l => l.trim().split(/\s+/).map(Number));
assert.ok(rows.length >= 10, 'test rows found: ' + rows.length);
for (const [yr, alt, lat, lon, D] of rows) {
  const got = PT.declination(lat, lon, alt, yr);
  assert.ok(Math.abs(got - D) < 0.01, `WMM ${yr} ${alt}km ${lat},${lon}: got ${got.toFixed(3)} want ${D}`);
}
assert.ok(Math.abs(PT.decYear(new Date(2025, 6, 2, 12)) - 2025.5) < 0.01);
// Does the sun get 20° below the horizon tonight? (decides the 20° 'stop eating' time)
assert.strictEqual(PT.sunGetsBelow(40.13, new Date(2027, 5, 21, 12), 20), true);  // Phoenixville midsummer: ~26°
assert.strictEqual(PT.sunGetsBelow(47.6, new Date(2027, 5, 21, 12), 20), false);  // Seattle midsummer: ~19°
assert.strictEqual(PT.sunGetsBelow(51.5, new Date(2027, 1, 15, 12), 20), true);   // London February
assert.strictEqual(PT.sunGetsBelow(-33.9, new Date(2027, 5, 21, 12), 20), true);  // Cape Town winter
assert.strictEqual(PT.sunGetsBelow(-55, new Date(2027, 11, 21, 12), 20), false);  // far south, its midsummer
console.log('ok');
