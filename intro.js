/* Intro cinématique : vol au-dessus d'une vraie montagne en 3D (terrain voxel généré, aucun fichier lourd),
   aigles, grotte, tunnel, désert, colline verte, pique-nique, coffre, jaquette. Tout est dessiné par le code. */
(function () {
  const MW = 512, MH = 1024;
  let HM, CM, ready = false, W = 0, H = 0, cv, ctx, vc, vx, vimg, vpix, Wi = 0, Hi = 0;
  const IMGS = {};
  const mul = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const LAT = new Float32Array(65536); { const r = mul(77); for (let i = 0; i < 65536; i++) LAT[i] = r(); }
  const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); const x0 = xi & 255, x1 = (xi + 1) & 255, y0 = (yi & 255) << 8, y1 = ((yi + 1) & 255) << 8; const a = LAT[y0 | x0], b = LAT[y0 | x1], c = LAT[y1 | x0], d = LAT[y1 | x1]; return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  const fbm = (x, y, o) => { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < o; i++) { s += vn(x * f, y * f) * a; n += a; a *= .5; f *= 2.03; } return s / n; };
  const ridged = (x, y) => { let s = 0, a = .55, f = 1, n = 0; for (let i = 0; i < 4; i++) { let v = 1 - Math.abs(vn(x * f, y * f) * 2 - 1); v *= v; s += v * a; n += a; a *= .5; f *= 2.1; } return s / n; };
  const sm = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (x) => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };

  /* ---------- Terrain ---------- */
  function gen() {
    HM = new Float32Array(MW * MH); CM = new Uint32Array(MW * MH);
    const PK = [[70, 430, .5, 120], [450, 400, .55, 130], [256, 560, .35, 110], [150, 330, .3, 90], [380, 520, .32, 100]];
    for (let y = 0; y < MH; y++) {
      const ws = 1, wd = 0, wg = 0;
      for (let x = 0; x < MW; x++) {
        const n = fbm(x * .012, y * .012, 4);
        let h = 0;
        if (ws > 0.002) {
          const d = Math.hypot(x - 256, (y - 450) * .95), mass = Math.exp(-Math.pow(d / 175, 2));
          let m2 = 0; for (let k = 0; k < PK.length; k++) { const p = PK[k]; m2 += p[2] * Math.exp(-Math.pow(Math.hypot(x - p[0], y - p[1]) / p[3], 2)); }
          const rg = (mass > .02 || m2 > .02) ? ridged(x * .014, y * .014) : 0;
          h += ws * (22 + 30 * n + mass * (60 + 150 * rg) + m2 * (30 + 80 * rg));
        }
        if (wd > 0.002) { h += wd * (34 + 24 * (Math.sin(x * .05 + n * 7) * .5 + .5) * (.6 + .4 * Math.sin(y * .021)) + 9 * n); }
        if (wg > 0.002) { const dh = Math.hypot((x - 256) * .8, y - 880); h += wg * (30 + 4 * n + 62 * Math.exp(-Math.pow(dh / 62, 2)) * (1 - sm(930, 975, y))); }
        HM[y * MW + x] = Math.min(255, h);
      }
    }
    for (let pass = 0; pass < 2; pass++) { const B = new Float32Array(HM); for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { let a = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) a += B[((y + j + MH) % MH) * MW + ((x + i + MW) % MW)]; HM[y * MW + x] = a / 9; } }
    const hs = (x, y) => HM[((y + MH) % MH) * MW + ((x + MW) % MW)];
    const hr = mul(9);
    for (let y = 0; y < MH; y++) {
      const ws = 1, wd = 0, wg = 0;
      for (let x = 0; x < MW; x++) {
        const h = HM[y * MW + x], sl = hs(x - 2, y - 2) - hs(x + 2, y + 2), steep = Math.abs(hs(x + 1, y) - hs(x - 1, y)) + Math.abs(hs(x, y + 1) - hs(x, y - 1));
        const shade = cl(1 + sl * .045, .5, 1.3), nz = fbm(x * .05, y * .05, 3), rnd = hr();
        let r = 0, g = 0, b = 0;
        if (ws > .002) {
          const snow = cl((h - 55) / 55 - steep * .09 + (nz - .5) * .9, 0, 1);
          let cr = mix(104, 245, snow), cg = mix(112, 249, snow), cb = mix(124, 255, snow);
          const sh = shade < 1 ? shade : 1; cr *= sh * .94; cg *= sh * .97; cb *= Math.min(1.12, sh + .12);
          const fr = cl(steep * .12 + (h - 70) / 90 + (nz - .5) * 1.1, 0, 1); cr = mix(cr, 178, fr * .55); cg = mix(cg, 214, fr * .55); cb = mix(cb, 248, fr * .55);
          r += ws * cr; g += ws * cg; b += ws * cb;
        }
        if (wd > .002) { const t = nz; r += wd * mix(228, 205, t) * shade; g += wd * mix(182, 140, t) * shade; b += wd * mix(112, 78, t) * shade; }
        if (wg > .002) { const t = nz, top = cl((h - 40) / 55, 0, 1), st = .94 + .06 * Math.sin(y * .5 + nz * 3); let cr = mix(70, 52, t) + top * 36, cg = mix(150, 124, t) + top * 30, cb = mix(52, 40, t) + top * 14; cr *= shade * st; cg *= shade * st; cb *= shade * st; r += wg * cr; g += wg * cg; b += wg * cb; }
        CM[y * MW + x] = (255 << 24) | (cl(b, 0, 255) << 16) | (cl(g, 0, 255) << 8) | cl(r, 0, 255);
      }
    }
  }

  /* ---------- Caméra / phases ---------- */
  const T = { tun: 5.5, exit: 8.5, green: 12.5, pic: 16.0, chest: 18.0, zoom: 19.8, cover: 21.6, end: 27 };
  function cam(t) {
    let y, x = 256;
    if (t < T.tun) { y = 20 + 12 * t + 1.05 * t * t * t; x = 256 + 10 * Math.sin(t * .7); }
    else if (t < T.exit) { y = 655; }
    else if (t < T.green) { const s = t - T.exit; y = 655 + 30 * s + 2 * s * s; x = 256 + 12 * Math.sin(s * .8); }
    else { const s = cl((t - T.green) / 5.2, 0, 1); y = 771 + 204 * (1 - Math.pow(1 - s, 1.6)); x = 256; }
    return { x, y };
  }
  const tAt = (x, y) => HM[(((y | 0) % MH + MH) % MH) * MW + (((x | 0) % MW + MW) % MW)];
  const SKY = {
    snow: { top: [22, 32, 56], mid: [96, 118, 152], hor: [200, 214, 232], fog: [176, 194, 218] },
    desert: { top: [58, 120, 210], mid: [160, 190, 225], hor: [255, 218, 168], fog: [255, 214, 160] },
    green: { top: [80, 170, 240], mid: [150, 205, 245], hor: [232, 246, 255], fog: [196, 228, 250] }
  };
  const lerpc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
  function skyAt(cy) {
    const wd = sm(560, 640, cy) * (1 - sm(740, 800, cy)), wg = sm(740, 800, cy);
    const k = (f) => { const a = lerpc(SKY.snow[f], SKY.desert[f], sm(560, 640, cy)); return lerpc(a, SKY.green[f], wg); };
    return { top: k('top'), mid: k('mid'), hor: k('hor'), fog: k('fog'), wd, wg };
  }

  /* ---------- Rendu terrain (voxel) ---------- */
  function terrain(c, camH, horizon, fog, dist, yaw) {
    vpix.fill(0);
    const ex = dist > 400 || dist === 300 ? (dist === 300 ? 2.6 : 1.6) : 1.6, cols = Wi, sc = Hi * .86, fr = fog[0], fgc = fog[1], fb = fog[2];
    for (let i = 0; i < cols; i++) {
      const a = (i / cols - .5) * 1.05 + yaw, dx = Math.sin(a), dy = Math.cos(a);
      let hidden = Hi, z = 1, dz = 1;
      while (z < dist) {
        const mx = ((c.x + dx * z) | 0) & 511, my = Math.max(0, Math.min(1023, (c.y + dy * z) | 0)), idx = my * 512 + mx;
        const sy = ((camH - HM[idx]) / z * sc + horizon) | 0;
        if (sy < hidden) {
          const f = Math.pow(z / dist, ex), p = CM[idx];
          const r = (p & 255) + (fr - (p & 255)) * f, g = ((p >> 8) & 255) + (fgc - ((p >> 8) & 255)) * f, b = ((p >> 16) & 255) + (fb - ((p >> 16) & 255)) * f;
          const col = (255 << 24) | (b << 16) | (g << 8) | r;
          for (let yy = sy < 0 ? 0 : sy; yy < hidden; yy++) vpix[yy * Wi + i] = col;
          hidden = sy; if (hidden <= 0) break;
        }
        z += dz; dz = 1 + z * .014;
      }
    }
    vx.putImageData(vimg, 0, 0);
  }

  /* ---------- Oiseaux ---------- */
  function eagle(x, y, s, flap, dir, front) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
    const w = W * .13, fl = Math.sin(flap) * .55;
    if (front) {
      ctx.fillStyle = '#2b1d14'; ctx.beginPath(); ctx.moveTo(0, -w * .1);
      ctx.bezierCurveTo(-w * .6, -w * (.25 + fl), -w * 1.2, -w * (.05 + fl * .6), -w * 1.5, w * (.15 - fl * .7));
      ctx.bezierCurveTo(-w * .9, w * .05, -w * .4, w * .2, 0, w * .3); ctx.bezierCurveTo(w * .4, w * .2, w * .9, w * .05, w * 1.5, w * (.15 - fl * .7));
      ctx.bezierCurveTo(w * 1.2, -w * (.05 + fl * .6), w * .6, -w * (.25 + fl), 0, -w * .1); ctx.fill();
      ctx.fillStyle = '#4a3322'; ctx.beginPath(); ctx.ellipse(0, w * .08, w * .17, w * .27, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -w * .12, w * .12, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#f2b705'; ctx.beginPath(); ctx.moveTo(-w * .05, -w * .1); ctx.lineTo(w * .05, -w * .1); ctx.lineTo(0, -w * .02); ctx.fill();
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-w * .05, -w * .15, w * .018, 0, 6.283); ctx.arc(w * .05, -w * .15, w * .018, 0, 6.283); ctx.fill();
      ctx.strokeStyle = '#f2b705'; ctx.lineWidth = w * .03; ctx.beginPath(); ctx.moveTo(-w * .08, w * .3); ctx.lineTo(-w * .1, w * .42); ctx.moveTo(w * .08, w * .3); ctx.lineTo(w * .1, w * .42); ctx.stroke();
    } else {
      ctx.fillStyle = '#2b1d14'; ctx.beginPath(); ctx.moveTo(-w * .1, 0);
      ctx.bezierCurveTo(-w * .5, -w * (.3 + fl), -w * .9, -w * (.35 + fl * 1.1), -w * 1.25, -w * (.1 + fl * 1.3));
      ctx.bezierCurveTo(-w * .85, -w * .02, -w * .5, w * .06, -w * .1, w * .08); ctx.lineTo(w * .15, w * .06);
      ctx.bezierCurveTo(w * .5, w * .06, w * .85, -w * .02, w * 1.25, -w * (.1 + fl * 1.3)); ctx.bezierCurveTo(w * .9, -w * (.35 + fl * 1.1), w * .5, -w * (.3 + fl), w * .1, 0); ctx.fill();
      ctx.strokeStyle = '#6b4a30'; ctx.lineWidth = w * .015; ctx.beginPath(); ctx.moveTo(-w * 1.2, -w * (.1 + fl * 1.3)); ctx.lineTo(-w * .5, -w * (.03 + fl * .3)); ctx.moveTo(w * 1.2, -w * (.1 + fl * 1.3)); ctx.lineTo(w * .5, -w * (.03 + fl * .3)); ctx.stroke();
      ctx.fillStyle = '#3a281b'; ctx.beginPath(); ctx.ellipse(0, w * .02, w * .32, w * .09, 0, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(w * .3, -w * .02, w * .08, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.moveTo(-w * .3, 0); ctx.lineTo(-w * .55, -w * .04); ctx.lineTo(-w * .55, w * .06); ctx.fill();
      ctx.fillStyle = '#f2b705'; ctx.beginPath(); ctx.moveTo(w * .36, -w * .04); ctx.lineTo(w * .46, w * .01); ctx.lineTo(w * .36, w * .02); ctx.fill();
    }
    ctx.restore();
  }
  function crow(x, y, s, flap, dir) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const w = W * .09, fl = Math.sin(flap) * .7;
    ctx.fillStyle = '#07070b'; ctx.beginPath(); ctx.moveTo(-w * .1, 0);
    ctx.bezierCurveTo(-w * .4, -w * (.35 + fl), -w * .8, -w * (.3 + fl), -w * 1.05, -w * (.05 + fl * 1.2)); ctx.bezierCurveTo(-w * .7, w * .02, -w * .4, w * .06, -w * .1, w * .07); ctx.lineTo(w * .1, w * .07);
    ctx.bezierCurveTo(w * .4, w * .06, w * .7, w * .02, w * 1.05, -w * (.05 + fl * 1.2)); ctx.bezierCurveTo(w * .8, -w * (.3 + fl), w * .4, -w * (.35 + fl), w * .1, 0); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, w * .03, w * .26, w * .08, 0, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.arc(w * .27, 0, w * .075, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w * .32, -w * .02); ctx.lineTo(w * .46, w * .02); ctx.lineTo(w * .32, w * .03); ctx.fill(); ctx.beginPath(); ctx.moveTo(-w * .24, 0); ctx.lineTo(-w * .5, -w * .05); ctx.lineTo(-w * .5, w * .08); ctx.fill();
    ctx.restore();
  }
  const EAGLES = [
    { a: 1.0, b: 3.4, x0: -.15, y0: .26, x1: 1.15, y1: .16, s: 1.0, d: 1 }, { a: 1.6, b: 4.1, x0: 1.15, y0: .2, x1: -.15, y1: .3, s: .8, d: -1 },
    { a: 2.2, b: 4.9, x0: -.15, y0: .12, x1: 1.15, y1: .22, s: .6, d: 1 }, { a: 2.7, b: 4.6, x0: 1.15, y0: .34, x1: -.15, y1: .2, s: 1.5, d: -1 },
    { a: 1.9, b: 4.4, x0: -.2, y0: .38, x1: 1.2, y1: .3, s: .5, d: 1 }, { a: 2.4, b: 5.0, x0: 1.2, y0: .1, x1: -.2, y1: .14, s: .45, d: -1 }
  ];
  function birds(t) {
    EAGLES.forEach((e, i) => { if (t < e.a || t > e.b) return; const p = (t - e.a) / (e.b - e.a), q = ease(p) * .3 + p * .7; eagle(W * mix(e.x0, e.x1, q), H * mix(e.y0, e.y1, q) + Math.sin(t * 1.5 + i) * H * .01, e.s * (W / 390), t * (7 + i), e.d, false); });
    // l'aigle qui fonce sur l'écran
    if (t > 3.2 && t < 4.7) { const p = (t - 3.2) / 1.5, s = .12 * Math.exp(Math.log(60) * p * p); eagle(W * (.5 + Math.sin(p * 4) * .03), H * (.3 + p * .22), s * (W / 390), t * 9, 1, true); }
    // corbeau avant le tunnel
    if (t > 4.75 && t < 5.5) { const p = (t - 4.75) / .75; crow(W * mix(1.2, -.2, p), H * (.42 - Math.sin(p * 3.14) * .08), 2.1 * (W / 390), t * 16, -1); }
    // corbeau à la sortie
    if (t > T.exit + .05 && t < T.exit + 1.3) { const p = (t - T.exit - .05) / 1.25; crow(W * mix(-.2, 1.2, p), H * (.3 + p * .1), 1.9 * (W / 390), t * 15, 1); }
  }

  /* ---------- Ciel, orage, givre ---------- */
  function sky(sk, t, horizonY) {
    const g = ctx.createLinearGradient(0, 0, 0, Math.max(horizonY, 40)); const C = (c) => 'rgb(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ')';
    g.addColorStop(0, C(sk.top)); g.addColorStop(.55, C(sk.mid)); g.addColorStop(1, C(sk.hor)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (sk.wd > .05) { ctx.globalAlpha = sk.wd; const sg = ctx.createRadialGradient(W * .7, horizonY - H * .08, 0, W * .7, horizonY - H * .08, W * .45); sg.addColorStop(0, 'rgba(255,250,220,1)'); sg.addColorStop(.12, 'rgba(255,240,180,.9)'); sg.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    if (sk.wg > .05) { ctx.globalAlpha = sk.wg; const cr = mul(4); for (let i = 0; i < 6; i++) { const cx = W * cr(), cy = horizonY * (.25 + cr() * .5), r = W * (.1 + cr() * .1); const gg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); gg.addColorStop(0, 'rgba(255,255,255,.95)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gg; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); } ctx.globalAlpha = 1; }
  }
  const BOLTS = [1.1, 1.9, 2.5, 3.3, 3.9, 4.6, 5.2];
  function storm(t, horizonY) {
    const grow = 1 + t * .05, cx = W * .5, cy = horizonY - H * .27, r = mul(31);
    for (let i = 0; i < 26; i++) {
      const bx = cx + (r() - .5) * W * .95 * grow, by = cy + (r() - .5) * H * .1 + Math.sin(t * .4 + i) * 2, br = W * (.16 + r() * .16) * grow;
      const g = ctx.createRadialGradient(bx, by, 0, bx, by, br); const d = 30 + r() * 25; g.addColorStop(0, 'rgba(' + d + ',' + (d + 6) + ',' + (d + 22) + ',.95)'); g.addColorStop(.6, 'rgba(' + (d + 25) + ',' + (d + 30) + ',' + (d + 50) + ',.5)'); g.addColorStop(1, 'rgba(60,70,95,0)');
      ctx.fillStyle = g; ctx.fillRect(bx - br, by - br, br * 2, br * 2);
    }
    let flash = 0;
    BOLTS.forEach((bt, k) => {
      const u = t - bt; if (u < 0 || u > .5) return;
      const fl = u < .08 ? 1 : u < .16 ? .35 : u < .24 ? .8 : Math.max(0, 1 - (u - .24) * 4); flash = Math.max(flash, fl);
      const rr = mul(500 + k * 13); let x = cx + (rr() - .5) * W * .5, y = cy + H * .05; ctx.save(); ctx.globalAlpha = Math.min(1, fl * 1.4);
      const path = [[x, y]]; for (let s = 0; s < 9; s++) { x += (rr() - .5) * W * .12; y += H * .045; path.push([x, y]); }
      for (const [lw, col, blur] of [[7, 'rgba(160,190,255,.5)', 24], [2.4, '#ffffff', 10]]) { ctx.lineWidth = lw * (W / 390); ctx.strokeStyle = col; ctx.shadowColor = '#9fc2ff'; ctx.shadowBlur = blur; ctx.beginPath(); path.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
      ctx.restore();
    });
    return flash;
  }
  let FROST;
  function frostLayer() {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const g = x.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .25, W / 2, H / 2, Math.max(W, H) * .72); g.addColorStop(0, 'rgba(210,240,255,0)'); g.addColorStop(.7, 'rgba(200,235,255,.35)'); g.addColorStop(1, 'rgba(235,250,255,.85)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    const r = mul(8); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineCap = 'round';
    for (let k = 0; k < 70; k++) { const side = k % 4, px = side < 2 ? (side ? W : 0) : r() * W, py = side < 2 ? r() * H : (side === 2 ? 0 : H); let a = Math.atan2(H / 2 - py, W / 2 - px) + (r() - .5) * 1.2, len = 20 + r() * 70; x.lineWidth = 1 + r() * 1.5; x.beginPath(); x.moveTo(px, py); let cx = px, cy = py; for (let s = 0; s < 4; s++) { cx += Math.cos(a) * len / 4; cy += Math.sin(a) * len / 4; x.lineTo(cx, cy); const b1 = a + .8, b2 = a - .8; x.moveTo(cx, cy); x.lineTo(cx + Math.cos(b1) * len * .22, cy + Math.sin(b1) * len * .22); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(b2) * len * .22, cy + Math.sin(b2) * len * .22); x.moveTo(cx, cy); a += (r() - .5) * .3; } x.stroke(); }
    FROST = c;
  }
  function snowfx(t, v) {
    ctx.fillStyle = '#fff'; const r = mul(3);
    for (let i = 0; i < 120; i++) { const z = .2 + r() * .8, x = r() * W, y0 = r() * H, sp = 30 + r() * 80 + v * 120; const y = (y0 + t * sp * z) % H, xx = x + Math.sin(t * 1.5 + i) * 8; ctx.globalAlpha = .4 + z * .5; ctx.beginPath(); ctx.arc(xx, y, (1 + z * 2.2) * (W / 390), 0, 6.283); ctx.fill(); }
    ctx.globalAlpha = 1;
  }

  /* ---------- Portail de tunnel ferroviaire, train, tunnel intérieur ---------- */
  const px = () => W * .5, py = () => H * .56;
  function portal(t) {
    const e = ease((t - .5) / 4.9); if (e <= 0) return; const R = W * .03 * Math.exp(Math.log(45) * Math.pow(e, 1.5)), cx = px(), cy = py(), base = cy + R * 1.1, aw = R * .95;
    // plateforme + rails qui arrivent du bas de l'écran
    const hw = R * .42, bw = R * 1.5;
    ctx.fillStyle = 'rgba(70,64,60,.92)'; ctx.beginPath(); ctx.moveTo(cx - hw * 1.5, base); ctx.lineTo(cx + hw * 1.5, base); ctx.lineTo(cx + bw * 4.5, H + 5); ctx.lineTo(cx - bw * 4.5, H + 5); ctx.fill();
    ctx.strokeStyle = '#b9bcc2'; ctx.lineWidth = Math.max(1, R * .05); [-1, 1].forEach((sd) => { ctx.beginPath(); ctx.moveTo(cx + sd * hw * .55, base); ctx.lineTo(cx + sd * bw * 1.5, H + 5); ctx.stroke(); });
    ctx.strokeStyle = 'rgba(40,28,20,.9)'; for (let k = 0; k < 14; k++) { const p = Math.pow(((k + t * 1.5 * (.4 + e)) % 14) / 14, 2); const yy = base + (H - base) * p, w = hw * .55 + (bw * 1.5 - hw * .55) * p; ctx.lineWidth = Math.max(1, R * .08 * (.3 + p * 2.4)); ctx.beginPath(); ctx.moveTo(cx - w * 1.25, yy); ctx.lineTo(cx + w * 1.25, yy); ctx.stroke(); }
    // arche en pierre
    const topY = cy - R * .75, g = ctx.createLinearGradient(0, topY - R * .4, 0, base); g.addColorStop(0, '#8d8479'); g.addColorStop(1, '#5d564f');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - aw * 1.35, base); ctx.lineTo(cx - aw * 1.35, topY); ctx.arc(cx, topY, aw * 1.35, Math.PI, 0); ctx.lineTo(cx + aw * 1.35, base); ctx.fill();
    ctx.strokeStyle = 'rgba(30,26,22,.55)'; ctx.lineWidth = Math.max(1, R * .018); for (let k = 0; k < 9; k++) { const a = Math.PI + k * Math.PI / 8; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * aw, topY + Math.sin(a) * aw); ctx.lineTo(cx + Math.cos(a) * aw * 1.35, topY + Math.sin(a) * aw * 1.35); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.ellipse(cx, topY - aw * 1.3, aw * 1.4, R * .12, 0, 0, 6.283); ctx.fill();
    const hg = ctx.createRadialGradient(cx, cy, 0, cx, cy, aw * 1.2); hg.addColorStop(0, '#000'); hg.addColorStop(1, '#0c0a0a'); ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(cx - aw, base); ctx.lineTo(cx - aw, topY); ctx.arc(cx, topY, aw, Math.PI, 0); ctx.lineTo(cx + aw, base); ctx.fill();
    // train : on le voit de dos entrer dans le tunnel
    const u = cl((t - 2.6) / 1.9, 0, 1), r = .72 * Math.pow(1 - u, 1.6) + .0, vis = 1 - sm(.88, 1, u);
    if (t > 1.6 && vis > .01) {
      const ty = base + (H - base) * r * .9, sc = 1 + r * 2.4, fw = hw * 1.5 * sc, fh = R * 1.0 * sc, fx = cx;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.globalAlpha = vis;
      // toit + côtés vers le portail
      ctx.fillStyle = '#2c3340'; ctx.beginPath(); ctx.moveTo(fx - fw / 2, ty - fh); ctx.lineTo(fx + fw / 2, ty - fh); ctx.lineTo(cx + hw * .75, base - R * .72); ctx.lineTo(cx - hw * .75, base - R * .72); ctx.fill();
      ctx.fillStyle = '#4a5568'; ctx.beginPath(); ctx.moveTo(fx - fw / 2, ty - fh); ctx.lineTo(fx - fw / 2, ty); ctx.lineTo(cx - hw * .75, base); ctx.lineTo(cx - hw * .75, base - R * .72); ctx.fill();
      ctx.fillStyle = '#3a4352'; ctx.beginPath(); ctx.moveTo(fx + fw / 2, ty - fh); ctx.lineTo(fx + fw / 2, ty); ctx.lineTo(cx + hw * .75, base); ctx.lineTo(cx + hw * .75, base - R * .72); ctx.fill();
      ctx.fillStyle = '#d33b2f'; ctx.fillRect(fx - fw / 2, ty - fh, fw, fh); ctx.fillStyle = '#9ad0e6'; ctx.fillRect(fx - fw * .32, ty - fh * .86, fw * .64, fh * .34); ctx.fillStyle = '#1c1f26'; ctx.fillRect(fx - fw / 2, ty - fh * .22, fw, fh * .22);
      ctx.fillStyle = '#ff2a1a'; ctx.shadowColor = '#ff3b2a'; ctx.shadowBlur = fh * .3; ctx.beginPath(); ctx.arc(fx - fw * .36, ty - fh * .32, fh * .06, 0, 6.283); ctx.arc(fx + fw * .36, ty - fh * .32, fh * .06, 0, 6.283); ctx.fill();
      ctx.restore();
    }
  }
  const rl = (p) => p * p;
  function tunnel(t) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); const u = (t - T.tun) / (T.exit - T.tun), cx = W / 2, vy = H * .5, f = W * .55, v = 14 + 130 * u * u, z0 = 14 * (u * 3) + 43 * Math.pow(u * 3, 3);
    // faisceau
    const hg = ctx.createRadialGradient(cx, vy, 0, cx, vy, W * .75); hg.addColorStop(0, 'rgba(255,240,200,.22)'); hg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = hg; ctx.fillRect(0, 0, W, H);
    const P = (X, Y, Z) => [cx + X * f / Z, vy - (Y - 1.1) * f / Z];
    ctx.lineCap = 'round';
    // rails
    ctx.strokeStyle = 'rgba(200,205,215,.85)'; ctx.lineWidth = W * .006; [-.72, .72].forEach((X) => { const a = P(X, 0, 40), b = P(X, 0, .9); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); });
    const SP = 2.2, NS = 18, off = z0 % SP, blur = v * .012;
    for (let k = 0; k < NS; k++) { const Z = 1 + k * SP - off + SP; if (Z < 2.2) continue; const a = P(-1.15, 0, Z), b = P(1.15, 0, Z), al = Math.min(1, 6 / Z); ctx.strokeStyle = 'rgba(120,84,52,' + al + ')'; ctx.lineWidth = Math.min(W * .03, Math.max(1, f * .09 / Z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    // lampes murales + traits de vitesse
    const SL = 7, off2 = z0 % SL;
    for (let k = 0; k < 8; k++) { const Z = 1.4 + k * SL - off2 + SL; if (Z < 1.2) continue; [-1.6, 1.6].forEach((X) => { const a = P(X, 2.3, Z), b = P(X, 2.3, Z + blur * Z * .5 + .3), al = Math.min(1, 30 / Z); ctx.strokeStyle = 'rgba(255,230,160,' + al + ')'; ctx.shadowColor = '#ffd36a'; ctx.shadowBlur = 14; ctx.lineWidth = Math.max(1.5, f * .09 / Z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.shadowBlur = 0; }); }
    const r = mul(12); ctx.lineWidth = Math.max(1, W * .003);
    for (let i = 0; i < 70; i++) { const ang = r() * 6.283, off3 = r(), p = ((off3 + z0 * .004) % 1), rad = Math.pow(p, 2.2) * Math.max(W, H) * .8 + 6, len = rad * (.05 + (v / 140) * .35 * p); ctx.strokeStyle = 'rgba(255,255,255,' + (.15 + p * .6) + ')'; ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * rad, vy + Math.sin(ang) * rad * .8); ctx.lineTo(cx + Math.cos(ang) * (rad + len), vy + Math.sin(ang) * (rad + len) * .8); ctx.stroke(); }
    const lr = W * (.012 + Math.pow(Math.max(0, (u - .7) / .3), 2.2) * 1.5), lg = ctx.createRadialGradient(cx, vy, 0, cx, vy, lr); lg.addColorStop(0, 'rgba(255,255,255,1)'); lg.addColorStop(.5, 'rgba(255,236,190,.8)'); lg.addColorStop(1, 'rgba(255,230,180,0)'); ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(cx, vy, lr, 0, 6.283); ctx.fill();
  }

  /* ---------- Désert et plaine : couches lissées (motion design) ---------- */
  const prof = (seed, x) => fbm(x * 2.2 + seed * 7.31, seed * 1.73 + .5, 3);
  function sunClouds(mode, t, hor) {
    const g = ctx.createLinearGradient(0, 0, 0, Math.max(hor, 40)), C = (c) => 'rgb(' + c.join(',') + ')';
    if (mode === 'd') { g.addColorStop(0, C([46, 110, 200])); g.addColorStop(.6, C([150, 190, 230])); g.addColorStop(1, C([255, 222, 175])); } else { g.addColorStop(0, C([70, 150, 235])); g.addColorStop(.6, C([150, 205, 245])); g.addColorStop(1, C([232, 246, 255])); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const sx = W * (mode === 'd' ? .68 : .3), sy = hor - H * (mode === 'd' ? .13 : .22), sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, W * .55); sg.addColorStop(0, 'rgba(255,252,230,1)'); sg.addColorStop(.07, 'rgba(255,244,200,.95)'); sg.addColorStop(.3, 'rgba(255,214,140,.35)'); sg.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    if (mode === 'g') { const r = mul(4); for (let i = 0; i < 7; i++) { const cxx = ((r() * 1.4 * W + t * W * .012 * (.4 + r())) % (W * 1.4)) - W * .2, cyy = Math.max(hor, 60) * (.15 + r() * .6), rr = W * (.1 + r() * .12); for (let k = 0; k < 4; k++) { const ox = cxx + (k - 1.5) * rr * .5, oy = cyy + (k % 2) * rr * .08, g2 = ctx.createRadialGradient(ox, oy, 0, ox, oy, rr * .7); g2.addColorStop(0, 'rgba(255,255,255,.85)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g2; ctx.fillRect(ox - rr, oy - rr, rr * 2, rr * 2); } } }
  }
  function cactus(x, y, s) { ctx.fillStyle = '#3f7a3a'; const w = s * .16; ctx.beginPath(); ctx.roundRect(x - w / 2, y - s, w, s, w / 2); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - s * .28, y - s * .62, s * .1, s * .3, s * .05); ctx.roundRect(x - s * .28, y - s * .42, s * .2, s * .08, s * .04); ctx.fill(); ctx.beginPath(); ctx.roundRect(x + s * .18, y - s * .75, s * .1, s * .3, s * .05); ctx.roundRect(x + s * .0, y - s * .48, s * .2, s * .08, s * .04); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x - w * .2, y - s * .95, w * .12, s * .85); }
  function tree(x, y, s) {
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(x + s * .15, y, s * .45, s * .1, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#5a3b22'; ctx.fillRect(x - s * .04, y - s * .35, s * .08, s * .35);
    [[0, -.7, .36], [-.2, -.55, .26], [.2, -.55, .27], [0, -.9, .26]].forEach((c) => { const g = ctx.createRadialGradient(x + (c[0] - .08) * s, y + (c[1] - .08) * s, 0, x + c[0] * s, y + c[1] * s, c[2] * s); g.addColorStop(0, '#7cc25a'); g.addColorStop(1, '#2f6b2a'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + c[0] * s, y + c[1] * s, c[2] * s, 0, 6.283); ctx.fill(); });
  }
  function scene(mode, t, hor, u, hillFn) {
    const N = 11, fr = u - Math.floor(u), far = mode === 'd' ? [238, 205, 165] : [170, 205, 190], near = mode === 'd' ? [208, 142, 74] : [58, 138, 48], hi = mode === 'd' ? [255, 232, 185] : [140, 205, 90];
    const AMP = mode === 'd' ? .12 : .05; let hillDone = !hillFn;
    for (let j = 0; j <= N; j++) {
      const p = (j - fr) / N; if (p <= 0) continue; const seed = j + Math.floor(u), base = hor + (H - hor) * Math.pow(p, 1.9) + 2, amp = H * AMP * (.15 + Math.pow(p, 1.3)), q = Math.pow(p, .55);
      if (!hillDone && p > .42) { hillFn(); hillDone = true; }
      const col = [mix(far[0], near[0], q), mix(far[1], near[1], q), mix(far[2], near[2], q)], top = [mix(col[0], hi[0], .45), mix(col[1], hi[1], .45), mix(col[2], hi[2], .45)];
      const gg = ctx.createLinearGradient(0, base - amp, 0, base + (H - hor) * .3 * p + 10); gg.addColorStop(0, 'rgb(' + top.map((v) => v | 0) + ')'); gg.addColorStop(1, 'rgb(' + col.map((v) => (v * .9) | 0) + ')');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(-5, H + 5); const pts = []; const n = 40; for (let i = 0; i <= n; i++) { const x = -5 + (W + 10) * i / n, y = base - amp * prof(seed, x / W); pts.push([x, y]); ctx.lineTo(x, y); } ctx.lineTo(W + 5, H + 5); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,' + (.18 + .12 * p) + ')'; ctx.lineWidth = Math.max(1, 2 * p * (W / 390)); ctx.beginPath(); pts.forEach((q2, i) => i ? ctx.lineTo(q2[0], q2[1] + 1) : ctx.moveTo(q2[0], q2[1] + 1)); ctx.stroke();
      const r = mul(seed * 17 + 3), alpha = Math.min(1, p * 5);
      ctx.globalAlpha = alpha;
      if (mode === 'd' && p > .25) for (let k = 0; k < 2; k++) { const x = r() * W, y = base - amp * prof(seed, x / W) + 3; if (r() < .6) cactus(x, y, H * .09 * p); }
      if (mode === 'g' && p > .12) for (let k = 0; k < 5; k++) { const x = r() * W, y = base - amp * prof(seed, x / W) + 4; if (r() < .7) tree(x, y, H * .12 * p); }
      if (mode === 'g' && p > .5) { ctx.strokeStyle = 'rgba(30,90,30,.35)'; ctx.lineWidth = 1; for (let k = 0; k < 40; k++) { const x = r() * W, y = base + r() * (H - base + 20); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - .5) * 4, y - 6 * p); ctx.stroke(); } }
      ctx.globalAlpha = 1;
    }
    if (!hillDone) hillFn();
  }
  function rails(hor, u) {
    const cx = W * .5, bw = W * .26; ctx.fillStyle = 'rgba(90,76,64,.9)'; ctx.beginPath(); ctx.moveTo(cx - 2, hor + 4); ctx.lineTo(cx + 2, hor + 4); ctx.lineTo(cx + bw * 1.25, H + 4); ctx.lineTo(cx - bw * 1.25, H + 4); ctx.fill();
    ctx.strokeStyle = '#c4c7cd'; [-1, 1].forEach((sd) => { ctx.lineWidth = 3 * (W / 390); ctx.beginPath(); ctx.moveTo(cx + sd, hor + 4); ctx.lineTo(cx + sd * bw * .8, H + 4); ctx.stroke(); });
    const fr = (u * 2) % 1; for (let k = 0; k < 16; k++) { const p = Math.pow((k + fr) / 16, 2.1), y = hor + 4 + (H - hor) * p, w = 3 + bw * 1.1 * p; ctx.strokeStyle = 'rgba(70,46,28,.9)'; ctx.lineWidth = 1 + 7 * p; ctx.beginPath(); ctx.moveTo(cx - w, y); ctx.lineTo(cx + w, y); ctx.stroke(); }
  }
  function bigHill(q, hor) {
    const cx = W * .5, bY = hor + H * 1.5 * Math.pow(q, 1.5) + H * .04, hh = H * .2 * (1 + 3.2 * q), hw = W * .55 * (1 + 2 * q);
    const path = () => { ctx.beginPath(); ctx.moveTo(cx - hw * 2, bY + H); ctx.lineTo(cx - hw * 2, bY); for (let i = -20; i <= 20; i++) { const x = cx + hw * i / 10; ctx.lineTo(x, bY - hh * Math.exp(-Math.pow(i / 10 / 1.0, 2) * 1.6) * (1 + .03 * Math.sin(i * 1.3))); } ctx.lineTo(cx + hw * 2, bY); ctx.lineTo(cx + hw * 2, bY + H); ctx.closePath(); };
    const g = ctx.createLinearGradient(cx - hw, bY - hh, cx + hw * .8, bY); g.addColorStop(0, '#8ccd5a'); g.addColorStop(.45, '#4f9e3a'); g.addColorStop(1, '#2f6e2c'); ctx.fillStyle = g; path(); ctx.fill();
    ctx.save(); path(); ctx.clip();
    const sh = ctx.createRadialGradient(cx - hw * .35, bY - hh * .85, 0, cx - hw * .35, bY - hh * .85, hw * .9); sh.addColorStop(0, 'rgba(255,255,200,.35)'); sh.addColorStop(1, 'rgba(255,255,200,0)'); ctx.fillStyle = sh; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(205,180,130,.8)'; ctx.lineWidth = Math.max(2, hh * .035); ctx.beginPath(); ctx.moveTo(cx + hw * .1, bY); ctx.bezierCurveTo(cx - hw * .3, bY - hh * .25, cx + hw * .35, bY - hh * .5, cx - hw * .05, bY - hh * .93); ctx.stroke();
    const r = mul(44); for (let i = 0; i < 22; i++) { const a = (r() - .5) * 1.7 * hw, hy = bY - hh * Math.exp(-Math.pow(a / hw, 2) * 1.6) * (.15 + r() * .7); tree(cx + a, hy + hh * .02, hh * .2); }
    ctx.restore();
  }
  function frontScene(t) {
    if (t < T.green) { const u = (t - T.exit) * .55 + .5 * Math.pow(Math.max(0, t - T.exit), 2) * .05, hor = H * .46; sunClouds('d', t, hor); scene('d', t, hor, u); rails(hor, u); }
    else {
      const q = cl((t - T.green) / (T.pic - T.green + .4), 0, 1), hor = H * (.46 - .62 * ease(q)), u = (t - T.exit) * .55 + 1;
      ctx.save(); const a = ease((t - T.green) / 1.2); if (a < 1) { const h0 = H * .46; sunClouds('d', t, h0); scene('d', t, h0, (T.green - T.exit) * .55); } ctx.globalAlpha = a; sunClouds('g', t, hor); scene('g', t, hor, u * .9, () => bigHill(q, hor)); ctx.restore();
    }
  }

  /* ---------- Pique-nique vu du dessus, coffre ---------- */
  let GRASS;
  function grass() { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#5aa83e'); g.addColorStop(1, '#3f8a30'); x.fillStyle = g; x.fillRect(0, 0, W, H); const r = mul(5); for (let i = 0; i < 700; i++) { x.fillStyle = 'rgba(' + (r() < .5 ? '30,100,30' : '120,190,70') + ',.10)'; x.beginPath(); x.ellipse(r() * W, r() * H, W * (.01 + r() * .03), W * (.004 + r() * .008), r() * 3, 0, 6.283); x.fill(); } GRASS = c; }
  const OUT = { 1: ['#3b6fb5', '#f4f1ec'], 3: ['#1c2a4a', '#6b4326'], 4: ['#f6f6f6', '#fafafa'], 9: ['#8a4fb5', '#e2762a'], 10: ['#1d3763', '#f2f2f2'] };
  function topChar(n, x, y, r, face, t, k, lift) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(face - Math.PI / 2); const o = OUT[n], bob = Math.sin(t * 2.5 + k) * r * .04; ctx.translate(0, bob);
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(r * .12, r * .18, r * 1.3, r * .95, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = o[0]; ctx.beginPath(); ctx.ellipse(0, r * .05, r * 1.25, r * .8, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#f0c49a'; const ay = r * (.75 + (lift || 0) * .25); ctx.beginPath(); ctx.arc(-r * .85, ay, r * .22, 0, 6.283); ctx.arc(r * .85, ay, r * .22, 0, 6.283); ctx.fill();
    ctx.strokeStyle = o[0]; ctx.lineWidth = r * .32; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-r * 1.0, 0); ctx.lineTo(-r * .85, ay); ctx.moveTo(r * 1.0, 0); ctx.lineTo(r * .85, ay); ctx.stroke();
    ctx.fillStyle = '#f0c49a'; ctx.beginPath(); ctx.arc(0, r * .1, r * .72, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.arc(0, r * .85, r * .12, 0, 6.283); ctx.fill();
    ctx.fillStyle = o[1];
    if (n === 4) { for (let i = 0; i < 7; i++) { const a = i * .9; ctx.beginPath(); ctx.arc(Math.cos(a) * r * .5, r * .05 + Math.sin(a) * r * .5, r * .42, 0, 6.283); ctx.fill(); } ctx.fillStyle = '#e4e4e4'; ctx.beginPath(); ctx.arc(0, r * .05, r * .55, 0, 6.283); ctx.fill(); }
    else if (n === 9) { for (let i = 0; i < 11; i++) { const a = i * .57; ctx.beginPath(); ctx.arc(Math.cos(a) * r * .62, r * .05 + Math.sin(a) * r * .62, r * .34, 0, 6.283); ctx.fill(); } ctx.beginPath(); ctx.arc(0, r * .05, r * .6, 0, 6.283); ctx.fill(); }
    else if (n === 10) { ctx.beginPath(); ctx.arc(0, r * .05, r * .74, 0, 6.283); ctx.fill(); ctx.fillStyle = '#1d3763'; ctx.beginPath(); ctx.ellipse(0, r * .62, r * .5, r * .22, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = '#e8b930'; ctx.beginPath(); ctx.arc(0, r * .05, r * .14, 0, 6.283); ctx.fill(); }
    else if (n === 1) { ctx.beginPath(); ctx.arc(0, -r * .15, r * .72, Math.PI * 1.02, Math.PI * 1.98, false); ctx.arc(0, r * .15, r * .2, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.arc(-r * .62, r * .1, r * .22, 0, 6.283); ctx.arc(r * .62, r * .1, r * .22, 0, 6.283); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(0, -r * .02, r * .74, Math.PI * .95, Math.PI * 2.05, false); ctx.fill(); }
    ctx.restore();
  }
  function topdown(t, alpha) {
    const cx = W * .5, cy = H * .5, open = ease((t - T.chest) / .9), z = t > T.zoom ? ease((t - T.zoom) / (T.cover - T.zoom)) : 0, S = Math.exp(Math.log(70) * z * z);
    ctx.save(); ctx.globalAlpha = alpha; if (!GRASS) grass(); ctx.drawImage(GRASS, 0, 0);
    ctx.translate(cx, cy); ctx.scale(S, S); ctx.translate(-cx, -cy);
    const bw = W * .88, bh = H * .42;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.05); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(-bw / 2 + 5, -bh / 2 + 7, bw, bh);
    const bg = ctx.createLinearGradient(-bw / 2, -bh / 2, bw / 2, bh / 2); bg.addColorStop(0, '#ffffff'); bg.addColorStop(.5, '#f6f4ee'); bg.addColorStop(1, '#ebe7de'); ctx.fillStyle = bg; ctx.fillRect(-bw / 2, -bh / 2, bw, bh); ctx.strokeStyle = 'rgba(160,150,130,.35)'; ctx.lineWidth = 1.5; ctx.strokeRect(-bw / 2 + 8, -bh / 2 + 8, bw - 16, bh - 16); ctx.strokeStyle = 'rgba(160,150,130,.12)'; ctx.lineWidth = 6; [[-.3, -.5, -.1, .5], [.15, -.5, .35, .5]].forEach((f) => { ctx.beginPath(); ctx.moveTo(bw * f[0], bh * f[1]); ctx.lineTo(bw * f[2], bh * f[3]); ctx.stroke(); });
    ctx.restore();
    ctx.font = (W * .085) + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    [['🧺', -.3, -.17], ['🍉', .27, -.16], ['🥖', -.12, .17], ['🧀', .02, .15], ['🍇', .33, .17], ['🥪', -.33, .02]].forEach((f) => ctx.fillText(f[0], cx + W * f[1], cy + H * f[2]));
    const R = W * .075, P = [[9, -.3, -.07], [4, -.2, .12], [3, .3, .08], [10, -.04, -.17], [1, .17, -.02]];
    P.forEach((p, k) => { const x = cx + W * p[1], y = cy + H * p[2]; topChar(p[0], x, y, R, Math.atan2(cy - y, cx - x), t, k, p[0] === 1 ? open : 0); });
    // coffre vu du dessus
    const cw = W * .2, ch = H * .075, lx = cx - cw / 2, ly = cy - ch / 2;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(lx + 4, ly + 6, cw, ch);
    ctx.fillStyle = '#4a2a10'; ctx.fillRect(lx, ly, cw, ch);
    const ig = ctx.createRadialGradient(cx, cy, 0, cx, cy, cw * .7); ig.addColorStop(0, 'rgba(255,250,200,' + open + ')'); ig.addColorStop(1, 'rgba(255,190,50,' + open + ')'); ctx.fillStyle = ig; ctx.fillRect(lx + 4, ly + 4, cw - 8, ch - 8);
    const lh = ch * (1 - open * .92); ctx.fillStyle = '#935a2a'; ctx.fillRect(lx, ly - (1 - lh / ch) * ch * .2, cw, lh); ctx.fillStyle = '#e8b930'; ctx.fillRect(lx, ly - (1 - lh / ch) * ch * .2 + lh * .4, cw, lh * .14); ctx.fillRect(cx - cw * .04, ly, cw * .08, lh);
    if (open > 0) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * (.25 + open * .5)); g.addColorStop(0, 'rgba(255,235,150,' + .8 * open + ')'); g.addColorStop(1, 'rgba(255,200,60,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); const r = mul(21); for (let i = 0; i < 28; i++) { const p = ((t - T.chest) * .5 + i * .13) % 1; ctx.fillStyle = 'rgba(255,230,120,' + (1 - p) * open + ')'; ctx.beginPath(); ctx.arc(cx + (r() - .5) * cw, cy - p * H * .12 + (r() - .5) * ch, 1.5 + r() * 3, 0, 6.283); ctx.fill(); } }
    ctx.restore();
    if (z > 0) { ctx.fillStyle = 'rgba(255,240,170,' + ease(z * 1.6 - .4) + ')'; ctx.fillRect(0, 0, W, H); }
  }

  /* ---------- Composition ---------- */
  function draw(t) {
    if (!ready) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.imageSmoothingEnabled = true;
    if (t >= T.tun && t < T.exit) { tunnel(t); return; }
    if (t < T.tun) {
      const c = cam(t), sk = skyAt(c.y), horizon = Hi * .46, horizonY = H * .46, camH = Math.max(tAt(c.x, c.y) + 28, 100);
      sky(sk, t, horizonY); const flash = storm(t, horizonY);
      terrain(c, camH, horizon, sk.fog, 520, Math.sin(t * .5) * .03); ctx.drawImage(vc, 0, 0, Wi, Hi, 0, 0, W, H);
      portal(t); snowfx(t, t / 6); birds(t);
      if (t > 4.2) { ctx.fillStyle = 'rgba(0,0,0,' + ease((t - 4.2) / 1.3) + ')'; ctx.fillRect(0, 0, W, H); }
      if (flash > 0) { ctx.fillStyle = 'rgba(220,235,255,' + flash * .55 + ')'; ctx.fillRect(0, 0, W, H); }
      return;
    }
    if (t < T.pic + 1.2) { frontScene(t); if (t < T.pic) birds(t); if (t < T.exit + 1.4) { ctx.fillStyle = 'rgba(255,255,255,' + Math.max(0, 1 - (t - T.exit) * 1.4) + ')'; ctx.fillRect(0, 0, W, H); } }
    if (t >= T.pic) topdown(t, ease((t - T.pic) / 1.1));
    if (t >= T.cover) { const a = ease((t - T.cover) / .6); ctx.fillStyle = 'rgba(255,245,200,' + (1 - a) + ')'; ctx.fillRect(0, 0, W, H); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(30,10,80,' + a + ')'); g.addColorStop(1, 'rgba(10,25,70,' + a + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  }

  /* ---------- Mini intro de partie (5 s) : montagne enneigée, coffre au sommet ---------- */
  let SUM = null;
  function summit() {
    let b = 0, bx = 256, by = 450; for (let y = 350; y < 560; y += 2) for (let x = 150; x < 370; x += 2) { const h = HM[y * MW + x]; if (h > b) { b = h; bx = x; by = y; } }
    const top = b - 9, R0 = 9, R1 = 24; // plateau plat de 9 cases, raccordé en douceur
    for (let y = by - R1; y <= by + R1; y++) for (let x = bx - R1; x <= bx + R1; x++) {
      const d = Math.hypot(x - bx, y - by); if (d > R1) continue; const i = (y & 1023) * MW + (x & 511), k = d <= R0 ? 1 : 1 - sm(R0, R1, d);
      HM[i] = mix(HM[i], top, k);
      if (d <= 5.5) { const r = 112 + ((x * 7 + y * 3) & 7), g = 110 + ((x * 5 + y) & 7), bl = 118; CM[i] = (255 << 24) | (bl << 16) | (g << 8) | r; }
      else if (d <= R0 + 2) { CM[i] = (255 << 24) | (252 << 16) | (248 << 8) | 244; }
    }
    SUM = { x: bx, y: by, h: top };
  }

  /* ---------- Coffre en vrai 3D (maillage + projection) ---------- */
  function chest3d(cx, by, w, o, yaw) {
    const F = [], pit = .42, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), th = -o * 1.95, ct = Math.cos(th), st = Math.sin(th);
    const WOOD = [150, 93, 48], DARK = [96, 56, 26], GOLDc = [236, 186, 48];
    const xs = [-.5, -.34, -.26, .26, .34, .5];
    const T = (x, y, z) => { // rotation + projection ; renvoie [sx, sy, z]
      const x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp, k = 1 / (1 - z2 * .22);
      return [cx + x1 * w * k, by - y2 * w * k, z2];
    };
    const face = (pts, col, glow) => { F.push({ p: pts, c: col, z: pts.reduce((a, q) => a + q[2], 0) / pts.length, g: glow }); };
    const lid = (y, z) => { const yy = y - .5, zz = z + .32; return [yy * ct - zz * st + .5, yy * st + zz * ct - .32]; }; // charnière en (y .5, z -.32)
    // corps : 6 tranches en x pour les ferrures
    for (let i = 0; i < 5; i++) {
      const x0 = xs[i], x1 = xs[i + 1], band = i === 1 || i === 3, c = band ? GOLDc : WOOD;
      face([T(x0, 0, .32), T(x1, 0, .32), T(x1, .5, .32), T(x0, .5, .32)], c);
      face([T(x0, 0, -.32), T(x1, 0, -.32), T(x1, .5, -.32), T(x0, .5, -.32)], band ? GOLDc : DARK);
    }
    face([T(-.5, 0, -.32), T(-.5, 0, .32), T(-.5, .5, .32), T(-.5, .5, -.32)], DARK);
    face([T(.5, 0, -.32), T(.5, 0, .32), T(.5, .5, .32), T(.5, .5, -.32)], DARK);
    if (o > 0) face([T(-.5, .5, -.32), T(.5, .5, -.32), T(.5, .5, .32), T(-.5, .5, .32)], [255, 232, 140], true);
    else face([T(-.5, .5, -.32), T(.5, .5, -.32), T(.5, .5, .32), T(-.5, .5, .32)], WOOD);
    // couvercle en arc
    const SEG = 8, prof = []; for (let a = 0; a <= SEG; a++) { const q = a / SEG * Math.PI, z = .32 * Math.cos(q), y = .5 + .24 * Math.sin(q); prof.push(lid(y, z)); }
    for (let a = 0; a < SEG; a++) for (let i = 0; i < 5; i++) {
      const x0 = xs[i], x1 = xs[i + 1], band = i === 1 || i === 3, A = prof[a], B = prof[a + 1];
      face([T(x0, A[0], A[1]), T(x1, A[0], A[1]), T(x1, B[0], B[1]), T(x0, B[0], B[1])], band ? GOLDc : (o > .3 && a > SEG / 2 ? DARK : WOOD));
    }
    [-.5, .5].forEach((x) => face(prof.map((q) => T(x, q[0], q[1])), DARK));
    // serrure
    const lk = lid(.5, .32); face([T(-.06, .32, .335), T(.06, .32, .335), T(.06, .47, .335), T(-.06, .47, .335)], GOLDc);
    F.sort((a, b) => a.z - b.z);
    F.forEach((f) => {
      const p = f.p, ax = p[1][0] - p[0][0], ay = p[1][1] - p[0][1], bx = p[2][0] - p[0][0], by2 = p[2][1] - p[0][1];
      const sh = f.g ? 1 : .62 + .38 * Math.abs((ax * by2 - ay * bx)) / (Math.hypot(ax, ay) * Math.hypot(bx, by2) + 1e-6) * (.6 + .4 * Math.max(0, Math.sin(f.z * 3 + 1)));
      const c = f.c; ctx.fillStyle = 'rgb(' + (c[0] * sh | 0) + ',' + (c[1] * sh | 0) + ',' + (c[2] * sh | 0) + ')';
      ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) ctx.lineTo(p[i][0], p[i][1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(30,15,5,.45)'; ctx.lineWidth = Math.max(1, w * .008); ctx.stroke();
    });
  }
  function chest2d(cx, by, w, o, yaw) {
    const bh = w * .5, top = by - bh;
    if (o > 0) { // rayons de lumière
      const g = ctx.createLinearGradient(0, top, 0, top - w * 2.4); g.addColorStop(0, 'rgba(255,240,170,' + .85 * o + ')'); g.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - w * .4, top); ctx.lineTo(cx - w * 1.5, top - w * 2.4); ctx.lineTo(cx + w * 1.5, top - w * 2.4); ctx.lineTo(cx + w * .4, top); ctx.fill();
      const rg = ctx.createRadialGradient(cx, top, 0, cx, top, w * 2); rg.addColorStop(0, 'rgba(255,235,150,' + .9 * o + ')'); rg.addColorStop(1, 'rgba(255,200,60,0)'); ctx.fillStyle = rg; ctx.fillRect(cx - w * 2, top - w * 2, w * 4, w * 4);
    }
    // socle de pierre, rochers enneigés
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(cx, by + 3, w * .9, w * .16, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#6f6c75'; ctx.beginPath(); ctx.ellipse(cx, by + 1, w * .78, w * .13, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = '#8b8892'; ctx.beginPath(); ctx.ellipse(cx, by - 1, w * .74, w * .1, 0, 0, 6.283); ctx.fill();
    [[-1.05, .02, .34], [1.0, .0, .3], [-.78, -.1, .2], [.85, -.08, .22]].forEach((r) => { const rx = cx + r[0] * w, ry = by + r[1] * w, rs = r[2] * w; ctx.fillStyle = '#58555e'; ctx.beginPath(); ctx.moveTo(rx - rs, ry + rs * .3); ctx.lineTo(rx - rs * .6, ry - rs * .7); ctx.lineTo(rx + rs * .1, ry - rs); ctx.lineTo(rx + rs * .9, ry - rs * .3); ctx.lineTo(rx + rs, ry + rs * .3); ctx.fill(); ctx.fillStyle = '#f4f8ff'; ctx.beginPath(); ctx.moveTo(rx - rs * .6, ry - rs * .7); ctx.lineTo(rx + rs * .1, ry - rs); ctx.lineTo(rx + rs * .55, ry - rs * .6); ctx.lineTo(rx - rs * .1, ry - rs * .45); ctx.fill(); });
    if (yaw !== undefined) { chest3d(cx, by - 1, w, o, yaw); return; }
    const bg = ctx.createLinearGradient(0, top, 0, by); bg.addColorStop(0, '#9a6130'); bg.addColorStop(1, '#5e3515'); ctx.fillStyle = bg; ctx.fillRect(cx - w / 2, top, w, bh);
    ctx.strokeStyle = 'rgba(40,20,8,.5)'; ctx.lineWidth = Math.max(1, w * .012); for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(cx - w / 2, top + bh * k / 4); ctx.lineTo(cx + w / 2, top + bh * k / 4); ctx.stroke(); }
    ctx.fillStyle = '#e8b930'; ctx.fillRect(cx - w / 2, top, w * .07, bh); ctx.fillRect(cx + w / 2 - w * .07, top, w * .07, bh); ctx.fillRect(cx - w * .05, top + bh * .25, w * .1, bh * .35);
    if (o > 0) { ctx.fillStyle = '#ffe9a0'; ctx.beginPath(); ctx.ellipse(cx, top, w * .46, w * .08 * o + 1, 0, 0, 6.283); ctx.fill(); }
    const lh = w * .26, lift = o * w * .42; ctx.fillStyle = o > 0 ? '#7a4a21' : '#a86a34'; ctx.beginPath(); ctx.moveTo(cx - w / 2 + o * w * .05, top - lift); ctx.lineTo(cx + w / 2 - o * w * .05, top - lift); ctx.quadraticCurveTo(cx, top - lift - lh * 1.5, cx - w / 2 + o * w * .05, top - lift); ctx.fill();
    ctx.fillStyle = '#e8b930'; ctx.fillRect(cx - w * .03, top - lift - lh * .55, w * .06, lh * .55);
  }
  const DAWN = { top: [48, 78, 150], mid: [172, 170, 204], hor: [255, 222, 182], fog: [226, 214, 224], wd: 0, wg: 0 };
  const GOLD = { top: [34, 22, 82], mid: [176, 104, 150], hor: [255, 196, 128], fog: [246, 206, 170], wd: 0, wg: 0 };
  function mist(t, y0, a) {
    const r = mul(61); for (let i = 0; i < 7; i++) { const x = ((r() * 1.4 + t * .015 * (1 + r())) % 1.4 - .2) * W, y = H * (y0 + r() * .12), rr = W * (.28 + r() * .2), g = ctx.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - rr, y - rr * .5, rr * 2, rr); }
  }
  function sunrays(t, a) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const cx = W * .78, cy = H * .22; for (let i = 0; i < 9; i++) { const ang = Math.PI * (.55 + i * .08) + Math.sin(t * .3 + i) * .02, g = ctx.createLinearGradient(cx, cy, cx + Math.cos(ang) * H, cy + Math.sin(ang) * H); g.addColorStop(0, 'rgba(255,230,170,' + a + ')'); g.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang - .03) * H * 1.4, cy + Math.sin(ang - .03) * H * 1.4); ctx.lineTo(cx + Math.cos(ang + .03) * H * 1.4, cy + Math.sin(ang + .03) * H * 1.4); ctx.fill(); } ctx.restore(); }
  const MINI = 7.8;
  const SF = {};
  const CL = Array.from({ length: 16 }, (_, i) => { const r = mul(300 + i); return { o: r(), x: r() - .5, y: r(), s: .6 + r() * .9 }; });
  function clouds(t, k) {
    if (k <= 0) return; ctx.save();
    CL.forEach((c, i) => { const d = (c.o + t * .3) % 1, sc = .15 + d * d * 3.2, x = W * (.5 + c.x * 2.2 * d), y = H * (.3 + c.y * .45) + (d - .5) * H * .3, rr = W * .5 * sc * c.s, al = Math.sin(d * Math.PI) * k * .75;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(255,255,255,' + al + ')'); g.addColorStop(.6, 'rgba(235,240,255,' + al * .5 + ')'); g.addColorStop(1, 'rgba(235,240,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); });
    ctx.restore();
  }
  function flyCards(t, T0, cx, cy, w) {
    for (let i = 0; i < 34; i++) {
      const u = t - T0 - i * .05; if (u < 0 || u > 2.6) continue;
      const a = i * 2.399, sp = .5 + (i % 5) * .22, X = Math.cos(a) * sp * u * 1.5, Z = u * (1.1 + (i % 4) * .3), Y = -(u * 2.4 - u * u * .9) - Math.sin(a) * .25 * u;
      const k = 1 / Math.max(.25, 1 - Z * .3), px = cx + X * w * k, py = cy + Y * w * k, cw = w * .42 * k, ch = cw * 1.4, rot = u * (3 + i % 4) + i, sx = Math.cos(rot), al = Math.min(1, u * 5) * (1 - Math.max(0, u - 2) / .6);
      ctx.save(); ctx.globalAlpha = Math.max(0, al); ctx.translate(px, py); ctx.rotate(Math.sin(rot * .5) * .8); ctx.scale(Math.abs(sx) < .08 ? .08 : sx, 1);
      const front = sx > 0, g = ctx.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2);
      if (front) { const ca = CARD_COLS[i % CARD_COLS.length]; g.addColorStop(0, ca[0]); g.addColorStop(1, ca[1]); } else { g.addColorStop(0, '#7c3aed'); g.addColorStop(1, '#2e1065'); }
      ctx.fillStyle = '#f6f0ff'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-cw / 2, -ch / 2, cw, ch, cw * .12) : ctx.rect(-cw / 2, -ch / 2, cw, ch); ctx.fill();
      ctx.fillStyle = g; const m = cw * .07; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-cw / 2 + m, -ch / 2 + m, cw - 2 * m, ch - 2 * m, cw * .09) : ctx.rect(-cw / 2 + m, -ch / 2 + m, cw - 2 * m, ch - 2 * m); ctx.fill();
      if (!front) { ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(0, 0, cw * .22, 0, 6.283); ctx.fill(); ctx.fillStyle = '#5b21b6'; ctx.font = '900 ' + cw * .3 + 'px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('T', 0, cw * .01); }
      else { ctx.fillStyle = '#fff'; ctx.font = '900 ' + cw * .55 + 'px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(1 + (i * 5) % 12), 0, 0); }
      ctx.restore();
    }
  }
  const CARD_COLS = [['#f97316', '#b91c1c'], ['#22c55e', '#166534'], ['#3b82f6', '#1e3a8a'], ['#a855f7', '#581c87'], ['#ef4444', '#7f1d1d'], ['#eab308', '#a16207']];
  function drawMini(t) {
    if (t < .1) { SF.o = 0; SF.w = 0; } if (t > .1 && !SF.w) { SF.w = 1; window.TPMusic && TPMusic.sfx('whoosh'); }
    const TO = 4.6, p = ease(t / 5.6), yaw = (1 - p) * .55, z = mix(380, 66, p), cam0 = { x: SUM.x - Math.sin(yaw) * z, y: SUM.y - Math.cos(yaw) * z }, hor = mix(.5, .36, p);
    const camH = mix(190, SUM.h + 20, p), shk = t > TO && t < TO + .6 ? (1 - (t - TO) / .6) * 7 : 0;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    sky(DAWN, t, H * hor); terrain(cam0, camH, Hi * hor, DAWN.fog, 480, yaw);
    if (shk) ctx.translate((Math.random() - .5) * shk, (Math.random() - .5) * shk);
    ctx.drawImage(vc, 0, 0, Wi, Hi, 0, 0, W, H);
    sunrays(t, .09); mist(t, .55, .2 * (1 - p * .7)); snowfx(t, .22);
    clouds(t, 1 - ease((t - .2) / 3.2));
    const by = ((camH - SUM.h) / Math.max(12, z) * Hi * .86 + Hi * hor) * (H / Hi), w = Math.min(W * .5, 18 / Math.max(12, z) * H * .86), cx = W * .5;
    if (t > 2.2) {
      const a = ease((t - 2.2) / .6), open = ease((t - TO) / .9);
      if (t > TO && !SF.o) { SF.o = 1; window.TPMusic && TPMusic.sfx('chest'); }
      ctx.save(); ctx.globalAlpha = a; chest2d(cx, by, w, open, mix(-1.15, .18, ease((t - 2.2) / 2.4)) + Math.sin(t * 1.2) * .03 * (1 - open));
      if (open > 0) {
        ctx.globalCompositeOperation = 'lighter';
        const top = by - w * .62, q = t - TO, pg = ctx.createLinearGradient(0, top, 0, 0); pg.addColorStop(0, 'rgba(255,236,150,' + .8 * open + ')'); pg.addColorStop(1, 'rgba(255,236,150,0)'); ctx.fillStyle = pg; ctx.fillRect(cx - w * .32, 0, w * .64, top);
        for (let k = 0; k < 3; k++) { const qq = Math.max(0, q - k * .22) / 1.3; if (qq > 0 && qq < 1) { ctx.strokeStyle = 'rgba(255,225,120,' + (1 - qq) + ')'; ctx.lineWidth = w * .05 * (1 - qq); ctx.beginPath(); ctx.ellipse(cx, top, w * (.3 + qq * 3.2), w * (.08 + qq * .9), 0, 0, 6.283); ctx.stroke(); } }
        const fl = ctx.createLinearGradient(0, 0, W, 0); fl.addColorStop(0, 'rgba(255,230,160,0)'); fl.addColorStop(.5, 'rgba(255,245,200,' + .55 * open + ')'); fl.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = fl; ctx.fillRect(0, top - 3, W, 6);
        const r = mul(9); for (let i = 0; i < 46; i++) { const qq = ((t - TO) * .8 + i * .06) % 1; ctx.fillStyle = 'rgba(255,225,120,' + (1 - qq) + ')'; ctx.beginPath(); ctx.arc(cx + (r() - .5) * w * 1.1 * (1 + qq), top - qq * w * 2.4, 1.5 + r() * 3.5, 0, 6.283); ctx.fill(); }
        ctx.globalCompositeOperation = 'source-over';
        flyCards(t, TO + .1, cx, top, w);
      }
      ctx.restore();
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const fx = W * (.15 + .7 * ((t * .22) % 1)), fg = ctx.createRadialGradient(fx, H * .2, 0, fx, H * .2, W * .5); fg.addColorStop(0, 'rgba(255,235,190,.16)'); fg.addColorStop(1, 'rgba(255,235,190,0)'); ctx.fillStyle = fg; ctx.fillRect(0, 0, W, H); ctx.restore();
    const vg = ctx.createRadialGradient(W / 2, H / 2, W * .25, W / 2, H / 2, H * .75); vg.addColorStop(0, 'rgba(10,4,30,0)'); vg.addColorStop(1, 'rgba(10,4,30,.55)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    const bar = H * .07 * ease(Math.min(1, t / .7)) * (1 - ease((t - 6.6) / .5)); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bar); ctx.fillRect(0, H - bar, W, bar);
    if (t > 5.6) {
      const u = ease((t - 5.6) / .5), sc = 1 + (1 - u) * 1.1, fs = W * .13;
      ctx.save(); ctx.globalAlpha = u; ctx.translate(W / 2, H * .14); ctx.scale(sc, sc); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 ' + fs + 'px system-ui,sans-serif';
      ctx.shadowColor = '#a855f7'; ctx.shadowBlur = W * .05; ctx.lineWidth = fs * .08; ctx.strokeStyle = '#3b0764'; ctx.strokeText('TRIPOTE', 0, 0); ctx.strokeText('PARTY', 0, fs * 1.05);
      const gr = ctx.createLinearGradient(0, -fs / 2, 0, fs * 1.5); gr.addColorStop(0, '#fff'); gr.addColorStop(.5, '#e9d5ff'); gr.addColorStop(1, '#c084fc'); ctx.fillStyle = gr; ctx.fillText('TRIPOTE', 0, 0); ctx.fillText('PARTY', 0, fs * 1.05);
      ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'lighter'; const sw = ((t - 5.9) / 1.0) * (W * 1.2) - W * .6; const sg = ctx.createLinearGradient(sw - W * .12, 0, sw + W * .12, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.7)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sg; ctx.fillText('TRIPOTE', 0, 0); ctx.fillText('PARTY', 0, fs * 1.05);
      ctx.restore();
    }
    if (t > 6.9) { ctx.fillStyle = 'rgba(255,248,230,' + ease((t - 6.9) / .7) + ')'; ctx.fillRect(0, 0, W, H); }
  }

  /* ---------- Décors animés en arrière-plan (victoire, double trio) ---------- */
  let MAINCV = null;
  function useCanvas(c) { cv = c; ctx = c.getContext('2d'); W = c.width; H = c.height; Wi = 150; Hi = Math.max(180, Math.round(Wi * H / W)); vc.width = Wi; vc.height = Hi; vimg = vx.createImageData(Wi, Hi); vpix = new Uint32Array(vimg.data.buffer); }
  function bgScene(t, fire, FW) {
    const ph = t * .16, R = 120, cx = SUM.x - R * Math.sin(ph), cy = SUM.y - R * Math.cos(ph), camH = SUM.h + 48 + Math.sin(t * .5) * 4, hor = .42;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    sky(GOLD, t, H * hor); terrain({ x: cx, y: cy }, camH, Hi * hor, GOLD.fog, 420, ph); ctx.drawImage(vc, 0, 0, Wi, Hi, 0, 0, W, H);
    sunrays(t, .09); mist(t, .5, .2); snowfx(t, .1);
    if (fire) { while (FW.next < t) { FW.next += .55 + Math.random() * .5; const bx = W * (.15 + Math.random() * .7), by = H * (.12 + Math.random() * .32), hue = [45, 320, 190, 270, 110][FW.k++ % 5]; for (let i = 0; i < 36; i++) { const a = i / 36 * 6.283, v = 40 + Math.random() * 90; FW.p.push({ x: bx, y: by, vx: Math.cos(a) * v * (W / 390), vy: Math.sin(a) * v * (W / 390), t0: t, hue }); } } FW.p = FW.p.filter((q) => t - q.t0 < 1.6); ctx.save(); ctx.globalCompositeOperation = 'lighter'; FW.p.forEach((q) => { const u = t - q.t0; ctx.fillStyle = 'hsla(' + q.hue + ',100%,65%,' + (1 - u / 1.6) + ')'; ctx.beginPath(); ctx.arc(q.x + q.vx * u, q.y + q.vy * u + 70 * u * u * (W / 390), 2.2 * (W / 390), 0, 6.283); ctx.fill(); }); ctx.restore(); }
  }
  /* ---------- Démarrage ---------- */
  function fit() { const d = Math.min(window.devicePixelRatio || 1, 1.5); W = cv.width = Math.round(innerWidth * d); H = cv.height = Math.round(innerHeight * d); Wi = 230; Hi = Math.max(200, Math.round(Wi * H / W)); vc.width = Wi; vc.height = Hi; vimg = vx.createImageData(Wi, Hi); vpix = new Uint32Array(vimg.data.buffer); FROST = null; GRASS = null; }
  function loadImgs() { [1, 3, 4, 9, 10].forEach((n) => { const s = window.charSvg(n).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="280" '); const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); IMGS[n] = im; }); }

  window.TPIntro = {
    init(el, opts) {
      cv = el.querySelector('#icv'); ctx = cv.getContext('2d'); vc = document.createElement('canvas'); vx = vc.getContext('2d'); fit();
      const build = () => { if (!ready) { gen(); ready = true; } };
      this.draw = (t) => { el.classList.remove('hidden'); build(); draw(t); };
      this.T = T; this.drawMini = (t) => { el.classList.remove('hidden'); build(); if (!SUM) summit(); drawMini(t); };
      MAINCV = cv;
      this.bg = (canvas, fire) => {
        build(); if (!SUM) summit(); const dpr = Math.min(window.devicePixelRatio || 1, 1.25); canvas.width = Math.round(canvas.clientWidth * dpr) || 300; canvas.height = Math.round(canvas.clientHeight * dpr) || 600;
        useCanvas(canvas); const FW = { p: [], next: 0, k: 0 }; let raf = 0, t0 = performance.now(), on = true;
        const loop = (now) => { if (!on) return; if (cv !== canvas) useCanvas(canvas); bgScene((now - t0) / 1000, fire, FW); raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop);
        return () => { on = false; cancelAnimationFrame(raf); };
      };
      this.mini = (onEnd) => {
        cv = MAINCV; ctx = cv.getContext('2d');
        el.classList.remove('hidden', 'out', 'hit'); el.classList.add('mini');
        ['.i-t', '.i-p', '.i-crew'].forEach((q) => { const n = el.querySelector(q); if (n) n.innerHTML = ''; });
        fit(); build(); if (!SUM) summit();
        let gone = false, raf = 0, t0 = performance.now();
        const end = () => { if (gone) return; gone = true; cancelAnimationFrame(raf); el.classList.add('out'); setTimeout(() => { el.classList.add('hidden'); el.classList.remove('mini', 'out'); }, 650); onEnd && onEnd(); };
        el.onclick = end;
        const loop = (now) => { if (gone) return; const t = (now - t0) / 1000; drawMini(t); if (t >= MINI) { end(); return; } raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop);
      };
      this.start = (onTitle, onEnd) => {
        el.classList.remove('hidden'); ctx.fillStyle = '#05070d'; ctx.fillRect(0, 0, W, H);
        let gone = false, raf = 0, t0 = 0, titled = false;
        const end = () => { if (gone) return; gone = true; cancelAnimationFrame(raf); el.classList.add('out'); setTimeout(() => el.classList.add('hidden'), 700); onEnd && onEnd(); };
        el.onclick = end;
        setTimeout(() => { if (gone) return; build(); t0 = performance.now();
          const loop = (now) => { if (gone) return; const t = (now - t0) / 1000; draw(t); if (t >= T.cover + .4 && !titled) { titled = true; onTitle && onTitle(); } if (t >= T.end) { end(); return; } raf = requestAnimationFrame(loop); };
          raf = requestAnimationFrame(loop); }, 60);
        window.addEventListener('resize', () => { if (!gone) fit(); });
      };
    }
  };
})();
