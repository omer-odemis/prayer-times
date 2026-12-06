// Self-check for lib.js: node preview/test.js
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
console.log('ok');
