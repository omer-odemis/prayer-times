// Pure helpers for the app (browser global PT; Node: require for test.js)
(function (root) {
  let parsed, parsedFrom;
  function nearestTown(text, lat, lon) {
    if (parsedFrom !== text) { parsedFrom = text; parsed = text.split(/\r?\n/).filter(Boolean).map(l => l.split('\t')); }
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
  const WMM=[1,0,-29351.8,0.0,12.0,0.0,1,1,-1410.8,4545.4,9.7,-21.5,2,0,-2556.6,0.0,-11.6,0.0,2,1,2951.1,-3133.6,-5.2,-27.7,2,2,1649.3,-815.1,-8.0,-12.1,3,0,1361.0,0.0,-1.3,0.0,3,1,-2404.1,-56.6,-4.2,4.0,3,2,1243.8,237.5,0.4,-0.3,3,3,453.6,-549.5,-15.6,-4.1,4,0,895.0,0.0,-1.6,0.0,4,1,799.5,278.6,-2.4,-1.1,4,2,55.7,-133.9,-6.0,4.1,4,3,-281.1,212.0,5.6,1.6,4,4,12.1,-375.6,-7.0,-4.4,5,0,-233.2,0.0,0.6,0.0,5,1,368.9,45.4,1.4,-0.5,5,2,187.2,220.2,0.0,2.2,5,3,-138.7,-122.9,0.6,0.4,5,4,-142.0,43.0,2.2,1.7,5,5,20.9,106.1,0.9,1.9,6,0,64.4,0.0,-0.2,0.0,6,1,63.8,-18.4,-0.4,0.3,6,2,76.9,16.8,0.9,-1.6,6,3,-115.7,48.8,1.2,-0.4,6,4,-40.9,-59.8,-0.9,0.9,6,5,14.9,10.9,0.3,0.7,6,6,-60.7,72.7,0.9,0.9,7,0,79.5,0.0,-0.0,0.0,7,1,-77.0,-48.9,-0.1,0.6,7,2,-8.8,-14.4,-0.1,0.5,7,3,59.3,-1.0,0.5,-0.8,7,4,15.8,23.4,-0.1,0.0,7,5,2.5,-7.4,-0.8,-1.0,7,6,-11.1,-25.1,-0.8,0.6,7,7,14.2,-2.3,0.8,-0.2,8,0,23.2,0.0,-0.1,0.0,8,1,10.8,7.1,0.2,-0.2,8,2,-17.5,-12.6,0.0,0.5,8,3,2.0,11.4,0.5,-0.4,8,4,-21.7,-9.7,-0.1,0.4,8,5,16.9,12.7,0.3,-0.5,8,6,15.0,0.7,0.2,-0.6,8,7,-16.8,-5.2,-0.0,0.3,8,8,0.9,3.9,0.2,0.2,9,0,4.6,0.0,-0.0,0.0,9,1,7.8,-24.8,-0.1,-0.3,9,2,3.0,12.2,0.1,0.3,9,3,-0.2,8.3,0.3,-0.3,9,4,-2.5,-3.3,-0.3,0.3,9,5,-13.1,-5.2,0.0,0.2,9,6,2.4,7.2,0.3,-0.1,9,7,8.6,-0.6,-0.1,-0.2,9,8,-8.7,0.8,0.1,0.4,9,9,-12.9,10.0,-0.1,0.1,10,0,-1.3,0.0,0.1,0.0,10,1,-6.4,3.3,0.0,0.0,10,2,0.2,0.0,0.1,-0.0,10,3,2.0,2.4,0.1,-0.2,10,4,-1.0,5.3,-0.0,0.1,10,5,-0.6,-9.1,-0.3,-0.1,10,6,-0.9,0.4,0.0,0.1,10,7,1.5,-4.2,-0.1,0.0,10,8,0.9,-3.8,-0.1,-0.1,10,9,-2.7,0.9,-0.0,0.2,10,10,-3.9,-9.1,-0.0,-0.0,11,0,2.9,0.0,0.0,0.0,11,1,-1.5,0.0,-0.0,-0.0,11,2,-2.5,2.9,0.0,0.1,11,3,2.4,-0.6,0.0,-0.0,11,4,-0.6,0.2,0.0,0.1,11,5,-0.1,0.5,-0.1,-0.0,11,6,-0.6,-0.3,0.0,-0.0,11,7,-0.1,-1.2,-0.0,0.1,11,8,1.1,-1.7,-0.1,-0.0,11,9,-1.0,-2.9,-0.1,0.0,11,10,-0.2,-1.8,-0.1,0.0,11,11,2.6,-2.3,-0.1,0.0,12,0,-2.0,0.0,0.0,0.0,12,1,-0.2,-1.3,0.0,-0.0,12,2,0.3,0.7,-0.0,0.0,12,3,1.2,1.0,-0.0,-0.1,12,4,-1.3,-1.4,-0.0,0.1,12,5,0.6,-0.0,-0.0,-0.0,12,6,0.6,0.6,0.1,-0.0,12,7,0.5,-0.1,-0.0,-0.0,12,8,-0.1,0.8,0.0,0.0,12,9,-0.4,0.1,0.0,-0.0,12,10,-0.2,-1.0,-0.1,-0.0,12,11,-1.3,0.1,-0.0,0.0,12,12,-0.7,0.2,-0.1,-0.1]; // n,m,g,h,gdot,hdot: NOAA WMM2025 (public domain), epoch 2025.0
  // Magnetic declination (degrees, east positive) from the World Magnetic Model; sea level is fine for a phone compass
  function declination(lat, lon, altKm, year) {
    const rad = Math.PI / 180, a = 6378.137, f = 1 / 298.257223563, e2 = f * (2 - f), re = 6371.2, N = 12, dt = year - 2025;
    const sp = Math.sin(lat * rad), cp = Math.cos(lat * rad), Rc = a / Math.sqrt(1 - e2 * sp * sp);
    const p = (Rc + altKm) * cp, z = (Rc * (1 - e2) + altKm) * sp, r = Math.hypot(p, z), phis = Math.asin(z / r);
    const ct = Math.sin(phis), st = Math.cos(phis); // cos/sin of geocentric colatitude
    const P = [], dP = [];
    for (let n = 0; n <= N; n++) { P.push(Array(N + 1).fill(0)); dP.push(Array(N + 1).fill(0)); }
    P[0][0] = 1;
    for (let n = 1; n <= N; n++) for (let m = 0; m <= n; m++) {
      if (m === n) {
        const k = n === 1 ? 1 : Math.sqrt((2 * n - 1) / (2 * n));
        P[n][n] = k * st * P[n - 1][n - 1]; dP[n][n] = k * (st * dP[n - 1][n - 1] + ct * P[n - 1][n - 1]);
      } else {
        const k1 = Math.sqrt(n * n - m * m), k2 = n >= 2 ? Math.sqrt((n - 1) ** 2 - m * m) : 0, p2 = n >= 2 ? P[n - 2][m] : 0, d2 = n >= 2 ? dP[n - 2][m] : 0;
        P[n][m] = ((2 * n - 1) * ct * P[n - 1][m] - k2 * p2) / k1;
        dP[n][m] = ((2 * n - 1) * (ct * dP[n - 1][m] - st * P[n - 1][m]) - k2 * d2) / k1;
      }
    }
    let Bt = 0, Bp = 0, Br = 0;
    for (let i = 0; i < WMM.length; i += 6) {
      const n = WMM[i], m = WMM[i + 1], g = WMM[i + 2] + dt * WMM[i + 4], h = WMM[i + 3] + dt * WMM[i + 5];
      const ar = (re / r) ** (n + 2), cm = Math.cos(m * lon * rad), sm = Math.sin(m * lon * rad);
      Br += (n + 1) * ar * (g * cm + h * sm) * P[n][m];
      Bt -= ar * (g * cm + h * sm) * dP[n][m];
      Bp += ar * m * (g * sm - h * cm) * P[n][m];
    }
    const Xs = -Bt, Ys = Bp / st, Zs = -Br, psi = phis - lat * rad;
    const X = Xs * Math.cos(psi) - Zs * Math.sin(psi);
    return Math.atan2(Ys, X) / rad;
  }
  const decYear = d => { const y = d.getFullYear(), s = new Date(y, 0, 1), e = new Date(y + 1, 0, 1); return y + (d - s) / (e - s); };
  // Lowest the sun gets tonight is 90° - |lat + solar declination|. shortcut: declination formula is ±1°, so nights within ~1° of the limit may go either way
  function sunGetsBelow(lat, d, deg) {
    const doy = (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5;
    return 90 - Math.abs(lat + 23.44 * Math.sin(2 * Math.PI * (doy - 81) / 365)) > deg;
  }
  const PT = { nearestTown, hijri, compass, ago, declination, decYear, sunGetsBelow };
  if (typeof module !== 'undefined') module.exports = PT; else root.PT = PT;
})(this);
