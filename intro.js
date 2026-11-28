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
      const ws = 1 - sm(620, 700, y), wd = sm(620, 700, y) * (1 - sm(765, 815, y)), wg = sm(765, 815, y);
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
      const ws = 1 - sm(620, 700, y), wd = sm(620, 700, y) * (1 - sm(765, 815, y)), wg = sm(765, 815, y);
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
  const T = { tun: 5.5, exit: 8.3, green: 11.5, pic: 15.4, chest: 17.4, zoom: 19.2, cover: 21.0, end: 26.5 };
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

  /* ---------- Grotte + tunnel ---------- */
  function cave(t) {
    const e = ease((t - 3.4) / 2.1); if (e <= 0) return; const cx = W * .5, cy = H * .56, R = W * .012 * Math.exp(Math.log(110) * e * e);
    ctx.save(); ctx.shadowColor = '#9fe8ff'; ctx.shadowBlur = 24 * (W / 390); ctx.fillStyle = '#c9f2ff'; ctx.beginPath(); ctx.ellipse(cx, cy, R * 1.12, R * 1.25, 0, 0, 6.283); ctx.fill(); ctx.restore();
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.2); g.addColorStop(0, '#000'); g.addColorStop(.7, '#020812'); g.addColorStop(1, '#0a2a44'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 1.15, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#eafcff'; for (let k = 0; k < 14; k++) { const a = Math.PI * (1.08 + k * .063), px = cx + Math.cos(a) * R * 1.02, py = cy + Math.sin(a) * R * 1.17; ctx.beginPath(); ctx.moveTo(px - R * .04, py); ctx.lineTo(px + R * .04, py); ctx.lineTo(px, py + R * (.1 + (k * 7 % 4) * .04)); ctx.fill(); }
  }
  function tunnel(t) {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); const u = (t - T.tun) / (T.exit - T.tun), cx = W / 2, cy = H * .5, r = mul(12), N = 110;
    const dist = 200 * u * 2.7 + 700 * Math.pow(u * 2.7, 3) / 3;
    ctx.lineCap = 'round';
    for (let i = 0; i < N; i++) {
      const ang = r() * 6.283, off = r(), p = ((off + dist * .0016) % 1), rad = Math.pow(p, 2.2) * Math.max(W, H) * .95 + 4, v = 1 + u * 5, len = rad * (.06 + v * .16 * p);
      const x1 = cx + Math.cos(ang) * rad, y1 = cy + Math.sin(ang) * rad, x2 = cx + Math.cos(ang) * (rad + len), y2 = cy + Math.sin(ang) * (rad + len);
      ctx.strokeStyle = 'rgba(255,255,255,' + (.25 + p * .75) + ')'; ctx.lineWidth = (.6 + p * 2.8) * (W / 390); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    const lr = W * (.01 + Math.pow(Math.max(0, (u - .72) / .28), 2.2) * 1.4); const lg = ctx.createRadialGradient(cx, cy, 0, cx, cy, lr); lg.addColorStop(0, 'rgba(255,255,255,1)'); lg.addColorStop(.5, 'rgba(200,235,255,.7)'); lg.addColorStop(1, 'rgba(200,235,255,0)'); ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(cx, cy, lr, 0, 6.283); ctx.fill();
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
    ctx.fillStyle = '#e23b3b'; ctx.fillRect(-bw / 2, -bh / 2, bw, bh); ctx.fillStyle = '#fff'; const sq = W * .07; ctx.save(); ctx.beginPath(); ctx.rect(-bw / 2, -bh / 2, bw, bh); ctx.clip(); for (let yy = -8; yy < 8; yy++) for (let xx = -8; xx < 8; xx++) if ((xx + yy) & 1) ctx.fillRect(xx * sq, yy * sq, sq, sq); ctx.restore();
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
    const c = cam(t), snowPh = t < T.tun, sk = skyAt(c.y), gp = cl((t - T.green) / 4.9, 0, 1);
    const hor = t < T.green ? .46 : mix(.4, -.3, ease(gp)), horizon = Hi * hor, horizonY = H * hor;
    let camH = Math.max(tAt(c.x, c.y) + 28, snowPh ? 100 : 70);
    if (t >= T.green) camH = Math.max(tAt(c.x, c.y) + 30, mix(150, 62, ease(gp)));
    if (t < T.pic + 1.2) {
      sky(sk, t, horizonY);
      let flash = 0; if (snowPh) flash = storm(t, horizonY);
      terrain(c, camH, horizon, sk.fog, snowPh ? 520 : (t > T.green - 1.5 ? 300 : 420), t < T.tun ? Math.sin(t * .5) * .03 : 0);
      ctx.drawImage(vc, 0, 0, Wi, Hi, 0, 0, W, H);
      if (snowPh) { cave(t); snowfx(t, t / 6); birds(t); }
      else if (t < T.pic) { birds(t); if (t < T.exit + 1.4) { ctx.fillStyle = 'rgba(255,255,255,' + Math.max(0, 1 - (t - T.exit) * 1.4) + ')'; ctx.fillRect(0, 0, W, H); } }
      if (flash > 0) { ctx.fillStyle = 'rgba(220,235,255,' + flash * .55 + ')'; ctx.fillRect(0, 0, W, H); }
    }
    if (t >= T.pic) topdown(t, ease((t - T.pic) / 1.1));
    if (t >= T.cover) { const a = ease((t - T.cover) / .6); ctx.fillStyle = 'rgba(255,245,200,' + (1 - a) + ')'; ctx.fillRect(0, 0, W, H); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(30,10,80,' + a + ')'); g.addColorStop(1, 'rgba(10,25,70,' + a + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  }

  /* ---------- Démarrage ---------- */
  function fit() { const d = Math.min(window.devicePixelRatio || 1, 1.5); W = cv.width = Math.round(innerWidth * d); H = cv.height = Math.round(innerHeight * d); Wi = 230; Hi = Math.max(200, Math.round(Wi * H / W)); vc.width = Wi; vc.height = Hi; vimg = vx.createImageData(Wi, Hi); vpix = new Uint32Array(vimg.data.buffer); FROST = null; GRASS = null; }
  function loadImgs() { [1, 3, 4, 9, 10].forEach((n) => { const s = window.charSvg(n).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="280" '); const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); IMGS[n] = im; }); }

  window.TPIntro = {
    init(el, opts) {
      cv = el.querySelector('#icv'); ctx = cv.getContext('2d'); vc = document.createElement('canvas'); vx = vc.getContext('2d'); fit();
      const build = () => { if (!ready) { gen(); ready = true; } };
      this.draw = (t) => { el.classList.remove('hidden'); build(); draw(t); };
      this.T = T;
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
