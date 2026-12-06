// Pure helpers for the preview page (browser global PT; Node: require for test.js)
(function (root) {
  let parsed, parsedFrom;
  function nearestTown(text, lat, lon) {
    if (parsedFrom !== text) { parsedFrom = text; parsed = text.split('\n').filter(Boolean).map(l => l.split('\t')); }
    const r = Math.PI / 180, k = Math.cos(lat * r);
    let best, bd = Infinity;
    for (const t of parsed) {
      let dx = Math.abs(t[2] - lon); if (dx > 180) dx = 360 - dx; // across the date line
      const d = (dx * k) ** 2 + (t[1] - lat) ** 2;
      if (d < bd) { bd = d; best = t; }
    }
    return best ? best[0] + ', ' + best[3] : '';
  }
  const H = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' });
  const HM = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'long' });
  function hijri(d) {
    const p = Object.fromEntries(H.formatToParts(d).map(x => [x.type, x.value]));
    const day = parseInt(p.day), month = parseInt(p.month), year = parseInt(p.year);
    return { day, month, year, text: '≈ ' + day + ' ' + HM.format(d) + ' ' + year };
  }
  const compass = deg => ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round((((deg % 360) + 360) % 360) / 45) % 8];
  function ago(ms) {
    const m = Math.floor(ms / 60000);
    if (m < 1) return 'just now';
    if (m < 60) return m + ' min ago';
    const h = Math.floor(m / 60);
    if (h < 24) return h + ' h ago';
    const d = Math.floor(h / 24);
    return d + (d === 1 ? ' day ago' : ' days ago');
  }
  const PT = { nearestTown, hijri, compass, ago };
  if (typeof module !== 'undefined') module.exports = PT; else root.PT = PT;
})(this);
