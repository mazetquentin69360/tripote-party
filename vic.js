/* v57 : une animation de victoire par monde (18 thèmes), dessinée par le code sur un canvas : ciel, décor, acteurs et pluie propres au thème. */
(function () {
  const ST = {
    neon: { crown: '👑', title: 'VICTOIRE', line: 'La salle néon est en feu' },
    haunt: { crown: '🎃', title: 'VICTOIRE HANTÉE', line: 'Même les fantômes applaudissent' },
    xmas: { crown: '🎅', title: 'JOYEUSE VICTOIRE', line: 'Le plus beau cadeau sous le sapin' },
    easter: { crown: '🐰', title: 'VICTOIRE EN OR', line: 'Tu as trouvé l\'œuf d\'or' },
    love: { crown: '💘', title: 'COUP DE CŒUR', line: 'La victoire est tombée amoureuse' },
    beach: { crown: '🏄', title: 'VICTOIRE AU SOLEIL', line: 'La plus grosse vague du jour' },
    ski: { crown: '⛷️', title: 'SOMMET ATTEINT', line: 'Tout en haut de la montagne' },
    hell: { crown: '😈', title: 'VICTOIRE INFERNALE', line: 'Le volcan entre en éruption' },
    jungle: { crown: '🦁', title: 'ROI DE LA JUNGLE', line: 'Toute la jungle rugit' },
    space: { crown: '🚀', title: 'VICTOIRE COSMIQUE', line: 'Décollage vers les étoiles' },
    pirates: { crown: '🏴‍☠️', title: 'TRÉSOR GAGNÉ', line: 'Tout le butin est pour toi, moussaillon' },
    cyber: { crown: '🤖', title: 'SYSTÈME VAINCU', line: 'Victoire téléchargée à 100 %' },
    west: { crown: '🤠', title: 'LOI DE L\'OUEST', line: 'La ville n\'a plus qu\'un shérif' },
    castle: { crown: '👑', title: 'SACRE ROYAL', line: 'Longue vie à la couronne' },
    ocean: { crown: '🔱', title: 'ROI DES MERS', line: 'Tout l\'océan fait la fête' },
    candy: { crown: '🍭', title: 'SUCRÉE VICTOIRE', line: 'Il pleut des bonbons' },
    egypt: { crown: '👁️', title: 'VICTOIRE DE PHARAON', line: 'Les pyramides s\'illuminent' },
    dino: { crown: '🦖', title: 'VICTOIRE GÉANTE', line: 'Même le T-Rex applaudit' }
  };
  const TAU = Math.PI * 2;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function run(cv, theme) {
    if (!ST[theme]) theme = 'neon';
    const cl = document.documentElement.classList, lite = cl.contains('lite'), eco = cl.contains('eco');
    const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5);
    const W = cv.width = Math.round(cv.clientWidth * dpr) || 390, H = cv.height = Math.round(cv.clientHeight * dpr) || 800, c = cv.getContext('2d'), u = W / 390, h = H / u;
    const t0 = performance.now(); let raf = 0, on = true, last = t0;
    const NP = eco ? 14 : lite ? 36 : 70;
    /* ---- outils (coordonnées sur 390 de large) ---- */
    const sky = (...cols) => { const g = c.createLinearGradient(0, 0, 0, h); cols.forEach((x, i) => g.addColorStop(i / (cols.length - 1), x)); c.fillStyle = g; c.fillRect(0, 0, 390, h); };
    const glow = (x, y, r, col) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
    const disc = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
    const oval = (x, y, rx, ry, col, a) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); };
    const rect = (x, y, w, he, col) => { c.fillStyle = col; c.fillRect(x, y, w, he); };
    const poly = (col, p) => { c.fillStyle = col; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); };
    const line = (col, w, p) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
    const stars = (n, t, maxy) => { for (let i = 0; i < n; i++) { const a = .35 + .65 * Math.abs(Math.sin(t * 1.6 + i)); c.globalAlpha = a; disc((i * 97 + 31) % 390, (i * 61 + 17) % (maxy || h * .55), .7 + (i % 3) * .6, '#fff'); } c.globalAlpha = 1; };
    const hills = (y, amp, col, ph) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= 390; x += 15) c.lineTo(x, y + Math.sin(x / 62 + ph) * amp + Math.sin(x / 27 + ph * 2) * amp * .35); c.lineTo(390, h); c.fill(); };
    /* ---- formes de la pluie de fête ---- */
    const shape = {
      conf(p) { rect(-p.s / 2, -p.s, p.s * Math.abs(Math.cos(p.r)) + 1, p.s * 1.8, p.c); },
      snow(p) { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; line(p.c, 1.4, [-Math.cos(a) * p.s, -Math.sin(a) * p.s, Math.cos(a) * p.s, Math.sin(a) * p.s]); } },
      heart(p) { const s = p.s; c.fillStyle = p.c; c.beginPath(); c.moveTo(0, s); c.bezierCurveTo(-s * 1.6, -s * .2, -s * .6, -s * 1.4, 0, -s * .5); c.bezierCurveTo(s * .6, -s * 1.4, s * 1.6, -s * .2, 0, s); c.fill(); },
      egg(p) { oval(0, 0, p.s * .75, p.s, p.c); rect(-p.s * .7, -1.5, p.s * 1.4, 3, '#fff'); },
      candy(p) { disc(0, 0, p.s * .6, p.c); poly(p.c, [-p.s * .5, 0, -p.s * 1.3, -p.s * .6, -p.s * 1.3, p.s * .6]); poly(p.c, [p.s * .5, 0, p.s * 1.3, -p.s * .6, p.s * 1.3, p.s * .6]); },
      ember(p) { glow(0, 0, p.s * 1.8, p.c); disc(0, 0, p.s * .35, '#fff7c2'); },
      leaf(p) { oval(0, 0, p.s, p.s * .45, p.c); line('#14532d', 1, [-p.s, 0, p.s, 0]); },
      star(p) { const a = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? p.s * .45 : p.s, q = i * Math.PI / 5 - Math.PI / 2; a.push(Math.cos(q) * r, Math.sin(q) * r); } poly(p.c, a); },
      coin(p) { const w = Math.abs(Math.cos(p.r)) * p.s + 1; oval(0, 0, w, p.s, p.c); oval(0, 0, w * .55, p.s * .6, '#fef3c7'); },
      bit(p) { c.fillStyle = p.c; c.font = '700 ' + (p.s * 2) + 'px monospace'; c.fillText(p.r % 2 > 1 ? '1' : '0', 0, 0); },
      bubble(p) { c.strokeStyle = p.c; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, p.s, 0, TAU); c.stroke(); }
    };
    const rain = (kind, cols, o) => Object.assign({ kind, cols, up: false, spin: true, vy: 55, size: [4, 9] }, o || {});
    const flyer = (x, y, s, col, flap) => { c.fillStyle = col; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 9 * s, y - 10 * s * flap - 3, x - 20 * s, y - 2 * s); c.quadraticCurveTo(x - 10 * s, y - 2, x, y + 5 * s); c.quadraticCurveTo(x + 10 * s, y - 2, x + 20 * s, y - 2 * s); c.quadraticCurveTo(x + 9 * s, y - 10 * s * flap - 3, x, y); c.fill(); };
    const burst = []; let nb = .5;
    const fireworks = (t, cols) => { if (!eco) { while (nb < t) { nb += rnd(.55, 1); const x = rnd(50, 340), y = rnd(h * .07, h * .3), col = cols[(Math.random() * cols.length) | 0]; const n = lite ? 16 : 32; for (let i = 0; i < n; i++) { const a = i / n * TAU, v = rnd(40, 120); burst.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t0: t, col }); } } } for (let i = burst.length - 1; i >= 0; i--) { const q = burst[i], d = t - q.t0; if (d > 1.5) { burst.splice(i, 1); continue; } c.globalAlpha = 1 - d / 1.5; disc(q.x + q.vx * d, q.y + q.vy * d + 60 * d * d, 2.4, q.col); } c.globalAlpha = 1; };

    /* ---- les 18 mondes ---- */
    const WORLD = {
      neon: { rain: rain('conf', ['#e879f9', '#22d3ee', '#fde047', '#4ade80', '#f472b6']), draw(t) {
        sky('#05020c', '#2a0a55', '#10052a');
        for (let i = 0; i < 12; i++) { const r = ((i * 46 + t * 80) % 552) + 20; c.strokeStyle = 'hsla(' + (260 + i * 12) + ',95%,65%,' + (1 - r / 580) * .7 + ')'; c.lineWidth = 3; c.beginPath(); c.ellipse(195, h * .38, r, r * .8, 0, 0, TAU); c.stroke(); }
        for (let j = 0; j < 12; j++) { const q = (j + (t * 1.5) % 1) / 12, y = h * .64 + q * q * h * .36; line('rgba(217,119,255,' + q + ')', 1.5, [0, y, 390, y]); }
        for (let i = -8; i <= 8; i++) line('rgba(217,119,255,.45)', 1, [195 + i * 16, h * .64, 195 + i * 110, h]);
        fireworks(t, ['#fde047', '#e879f9', '#22d3ee']);
      } },
      haunt: { rain: rain('candy', ['#fb923c', '#a855f7', '#4ade80', '#f43f5e']), draw(t) {
        sky('#07031a', '#2a1050', '#4a1a3a'); stars(30, t);
        glow(300, h * .14, 110, 'rgba(254,240,138,.5)'); disc(300, h * .14, 48, '#fef3c7'); disc(286, h * .13, 9, '#fde68a'); disc(316, h * .155, 6, '#fde68a');
        const b = h * .8; rect(30, b - 150, 130, 170, '#0b0512'); poly('#0b0512', [20, b - 150, 95, b - 225, 170, b - 150]); rect(46, b - 215, 30, 80, '#0b0512'); poly('#0b0512', [40, b - 215, 61, b - 265, 82, b - 215]);
        [[52, 120], [100, 120], [130, 80], [56, 190], [85, 62]].forEach((w, i) => rect(w[0], b - w[1], 16, 22, Math.sin(t * 3 + i * 2) > -.3 ? '#fbbf24' : '#3b2208'));
        hills(b, 14, '#0d0718', 1);
        [[70, 36], [205, 48], [330, 30]].forEach((p, i) => { const y = h - 70 - (i % 2) * 14, s = p[1], k = .8 + .2 * Math.sin(t * 6 + i); glow(p[0], y, s * 1.9, 'rgba(251,146,60,' + .45 * k + ')'); oval(p[0], y, s, s * .82, '#ea580c'); oval(p[0], y, s * .55, s * .82, '#f97316'); rect(p[0] - 3, y - s, 6, 12, '#166534'); poly('#fde047', [p[0] - s * .55, y - 6, p[0] - s * .3, y - s * .45, p[0] - s * .1, y - 6]); poly('#fde047', [p[0] + s * .55, y - 6, p[0] + s * .3, y - s * .45, p[0] + s * .1, y - 6]); poly('#fde047', [p[0] - s * .6, y + 8, p[0] - s * .3, y + 18, p[0] - s * .1, y + 9, p[0] + s * .15, y + 19, p[0] + s * .6, y + 8, p[0], y + s * .62]); });
        for (let i = 0; i < 9; i++) { const x = ((t * (45 + i * 7) + i * 83) % 460) - 35, y = h * (.08 + (i % 5) * .09) + Math.sin(t * 3 + i) * 18; flyer(x, y, .7 + (i % 3) * .25, '#05020a', Math.sin(t * 14 + i)); }
        for (let i = 0; i < 3; i++) { const x = 40 + i * 150 + Math.sin(t + i * 2) * 30, y = h * (.45 + i * .1) + Math.sin(t * 2 + i) * 14; c.globalAlpha = .8; c.fillStyle = '#f1f5f9'; c.beginPath(); c.arc(x, y, 20, Math.PI, 0); c.lineTo(x + 20, y + 30); for (let k = 3; k >= -3; k--) c.lineTo(x + k * 6.6, y + 30 + (k % 2 ? -8 : 0)); c.closePath(); c.fill(); oval(x - 7, y - 2, 3, 5, '#111'); oval(x + 7, y - 2, 3, 5, '#111'); oval(x, y + 10, 4, 6, '#111'); c.globalAlpha = 1; }
      } },
      xmas: { rain: rain('snow', ['#fff', '#e0f2fe', '#bae6fd'], { vy: 38 }), draw(t) {
        sky('#04122e', '#0d2a5c', '#1e4d7a'); stars(40, t);
        for (let i = 0; i < 3; i++) { c.globalAlpha = .18; c.strokeStyle = ['#4ade80', '#22d3ee', '#a78bfa'][i]; c.lineWidth = 34; c.beginPath(); for (let x = -20; x <= 410; x += 20) { const y = h * (.1 + i * .05) + Math.sin(x / 70 + t + i * 2) * 26; x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); c.globalAlpha = 1; }
        const sx = ((t * 80) % 640) - 150, sy = h * .19 + Math.sin(t * 2) * 12; for (let i = 0; i < 3; i++) { const x = sx + 70 + i * 36, y = sy + Math.sin(t * 8 + i) * 4; oval(x, y, 13, 7, '#92400e'); disc(x + 13, y - 8, 5, '#92400e'); line('#d97706', 2, [x + 13, y - 12, x + 9, y - 21, x + 17, y - 18]); line('#78350f', 2, [x - 7, y + 4, x - 10, y + 15]); line('#78350f', 2, [x + 7, y + 4, x + 11, y + 15]); } disc(sx + 156, sy - 8, 3, '#ef4444'); line('#fde68a', 1, [sx + 30, sy, sx + 140, sy - 4]); poly('#dc2626', [sx - 20, sy - 4, sx + 30, sy - 4, sx + 22, sy + 16, sx - 12, sy + 16]); disc(sx, sy - 14, 11, '#dc2626'); disc(sx + 2, sy - 28, 7, '#fcd9b6'); poly('#dc2626', [sx - 6, sy - 32, sx + 2, sy - 48, sx + 10, sy - 32]); line('#fde68a', 3, [sx - 24, sy + 21, sx + 30, sy + 21]);
        hills(h * .78, 16, '#dbeafe', 2);
        [[55, 1], [335, 1.15], [128, .6], [272, .65]].forEach((p, k) => { const x = p[0], s = p[1], b = h * .86; rect(x - 6 * s, b - 8, 12 * s, 24 * s, '#78350f'); for (let i = 0; i < 3; i++) poly(i % 2 ? '#15803d' : '#166534', [x - (52 - i * 12) * s, b - i * 36 * s, x, b - (62 + i * 36) * s, x + (52 - i * 12) * s, b - i * 36 * s]); for (let i = 0; i < 9; i++) disc(x + Math.sin(i * 2.4) * (38 - i * 3) * s, b - 12 - i * 13 * s, 3.5 * s, Math.sin(t * 5 + i + k) > 0 ? ['#ef4444', '#fde047', '#38bdf8'][i % 3] : '#fff'); c.save(); c.translate(x, b - 138 * s); shape.star({ s: 11 * s, c: '#fde047' }); c.restore(); });
        [[100, '#dc2626'], [190, '#16a34a'], [280, '#7c3aed']].forEach((g, i) => { const y = h - 58 + (i % 2) * 8; rect(g[0] - 19, y, 38, 34, g[1]); rect(g[0] - 3, y, 6, 34, '#fde047'); rect(g[0] - 22, y - 7, 44, 8, g[1]); disc(g[0] - 6, y - 10, 5, '#fde047'); disc(g[0] + 6, y - 10, 5, '#fde047'); });
      } },
      easter: { rain: rain('egg', ['#f472b6', '#fde047', '#60a5fa', '#a78bfa', '#fb923c', '#34d399']), draw(t) {
        sky('#7dd3fc', '#bae6fd', '#fef9c3'); glow(70, h * .12, 130, 'rgba(254,240,138,.9)'); disc(70, h * .12, 34, '#fde047');
        for (let i = 0; i < 3; i++) { const x = ((t * (12 + i * 5) + i * 150) % 520) - 60, y = h * (.08 + i * .1); disc(x, y, 18, '#fff'); disc(x + 20, y - 7, 22, '#fff'); disc(x + 43, y, 16, '#fff'); }
        hills(h * .72, 24, '#86efac', 0); hills(h * .8, 18, '#4ade80', 2); hills(h * .89, 12, '#22c55e', 4);
        oval(195, h - 62, 48, 60, '#facc15'); oval(178, h - 85, 12, 24, '#fef9c3', -.4); line('#b45309', 5, [150, h - 62, 165, h - 75, 180, h - 55, 195, h - 75, 210, h - 55, 225, h - 75, 240, h - 62]);
        [[62, 0], [325, 1.6]].forEach((p) => { const x = p[0], j = Math.abs(Math.sin(t * 4 + p[1])) * 55, y = h - 80 - j; oval(x - 9, y - 50, 6, 24, '#fff', -.15); oval(x + 9, y - 50, 6, 24, '#fff', .15); oval(x - 9, y - 50, 2.5, 16, '#f9a8d4', -.15); oval(x + 9, y - 50, 2.5, 16, '#f9a8d4', .15); disc(x, y - 20, 18, '#fff'); oval(x, y + 12, 22, 26, '#fff'); disc(x - 6, y - 23, 3, '#111'); disc(x + 6, y - 23, 3, '#111'); disc(x, y - 15, 3, '#fb7185'); });
        for (let i = 0; i < 12; i++) { const x = (i * 71 + 14) % 390, y = h - 20 - (i % 3) * 14; for (let k = 0; k < 5; k++) disc(x + Math.cos(k * 1.257 + t) * 6, y + Math.sin(k * 1.257 + t) * 6, 4.5, ['#f472b6', '#fff', '#c084fc'][i % 3]); disc(x, y, 3.5, '#fde047'); }
      } },
      love: { rain: rain('heart', ['#fb7185', '#f472b6', '#fda4af', '#e11d48'], { up: true, spin: false, vy: 46, size: [5, 13] }), draw(t) {
        sky('#2a0420', '#831843', '#f472b6');
        const k = 1 + Math.max(0, Math.sin(t * 6)) * .07; c.save(); c.translate(195, h * .34); c.scale(k, k); glow(0, 0, 220, 'rgba(251,113,133,.55)'); c.globalAlpha = .55; shape.heart({ s: 115, c: '#fb7185' }); shape.heart({ s: 82, c: '#e11d48' }); c.globalAlpha = 1; c.restore();
        const ax = ((t * 170) % 700) - 150, ay = h * .55 - ax * .18; line('#fde68a', 4, [ax, ay, ax + 90, ay - 16]); poly('#fde68a', [ax + 90, ay - 27, ax + 110, ay - 20, ax + 93, ay - 6]); line('#fff', 3, [ax - 8, ay - 9, ax + 8, ay, ax - 5, ay + 12]);
        for (let i = 0; i < 12; i++) { c.globalAlpha = .14; disc((i * 83 + 30) % 390, (i * 131 + t * 14) % h, 16 + (i % 4) * 12, '#fff'); c.globalAlpha = 1; }
        hills(h * .86, 14, '#4a0724', 1); for (let i = 0; i < 9; i++) { const x = 20 + i * 44, y = h - 40 - (i % 3) * 16; line('#166534', 3, [x, y, x - 2, h]); disc(x, y, 12, '#e11d48'); disc(x - 2, y - 2, 7, '#be123c'); disc(x, y - 1, 3, '#fb7185'); }
        fireworks(t, ['#fecdd3', '#fb7185', '#fff']);
      } },
      beach: { rain: rain('bubble', ['#fff', '#cffafe'], { up: true, spin: false, vy: 40 }), draw(t) {
        sky('#1e3a8a', '#f97316', '#fde047'); const sy = h * .5 - Math.min(1, t / 3) * h * .08; glow(195, sy, 190, 'rgba(255,237,160,.85)'); disc(195, sy, 70, '#fef08a');
        rect(0, h * .6, 390, h * .4, '#0e7490'); for (let i = 0; i < 6; i++) hills(h * (.62 + i * .035), 5, ['#06b6d4', '#0891b2', '#22d3ee', '#0e7490', '#06b6d4', '#155e75'][i], t * (i % 2 ? 2 : -2) + i);
        const sx = ((t * 55) % 520) - 60, wy = h * .66 + Math.sin(t * 3) * 6; line('#0f172a', 5, [sx - 28, wy + 8, sx + 28, wy + 4]); line('#fcd9b6', 5, [sx, wy + 4, sx + 3, wy - 20]); disc(sx + 5, wy - 28, 7, '#fcd9b6'); line('#ef4444', 4, [sx - 14, wy - 14, sx + 20, wy - 22]);
        hills(h * .86, 10, '#fbbf24', 3);
        [[28, 1], [362, -1]].forEach((p) => { const x = p[0], d = p[1], top = h * .5, sw = Math.sin(t * 1.5) * 6; c.strokeStyle = '#78350f'; c.lineWidth = 15; c.beginPath(); c.moveTo(x - d * 14, h); c.quadraticCurveTo(x - d * 4, h * .7, x + d * 14 + sw, top); c.stroke(); for (let i = 0; i < 6; i++) { const a = -Math.PI + i * Math.PI / 5; oval(x + d * 14 + sw + Math.cos(a) * 40, top + Math.sin(a) * 26 + 6, 44, 10, i % 2 ? '#15803d' : '#16a34a', Math.atan2(Math.sin(a) * .7, Math.cos(a))); } disc(x + d * 14 + sw, top + 8, 9, '#92400e'); });
        for (let i = 0; i < 5; i++) flyer((t * 26 + i * 95) % 430 - 20, h * (.1 + (i % 3) * .06), .55, '#fff', Math.sin(t * 7 + i));
      } },
      ski: { rain: rain('snow', ['#fff', '#e0f2fe'], { vy: 45 }), draw(t) {
        sky('#1e1b4b', '#4f46e5', '#fbcfe8'); stars(18, t, h * .3);
        poly('#a5b4fc', [-30, h * .75, 95, h * .34, 220, h * .75]); poly('#c7d2fe', [150, h * .75, 300, h * .38, 440, h * .75]); poly('#eef2ff', [20, h * .8, 195, h * .26, 380, h * .8]); poly('#fff', [160, h * .37, 195, h * .26, 233, h * .37, 214, h * .355, 200, h * .39, 180, h * .355]);
        line('#475569', 4, [195, h * .26, 195, h * .19]); const w = Math.sin(t * 5) * 5; poly('#ef4444', [197, h * .19, 237, h * .2 + w, 197, h * .23]);
        hills(h * .8, 18, '#e0e7ff', 1); hills(h * .9, 12, '#fff', 3);
        for (let i = 0; i < 3; i++) { const q = (t * .28 + i * .34) % 1, x = (i % 2 ? 390 - q * 440 : q * 440 - 30), y = h * .62 + q * h * .3, d = i % 2 ? -1 : 1; line('#0f172a', 3, [x - 20 * d, y + 12, x + 22 * d, y + 20]); line(['#ef4444', '#22c55e', '#f59e0b'][i], 9, [x, y + 10, x + 5 * d, y - 8]); disc(x + 7 * d, y - 17, 7, '#fcd9b6'); line('#fff', 2, [x - 14 * d, y + 14, x - 42 * d, y + 5]); }
        [20, 55, 340, 372].forEach((x, i) => { const b = h - 24 - (i % 2) * 18; for (let k = 0; k < 3; k++) poly('#166534', [x - 28 + k * 6, b - k * 24, x, b - 42 - k * 24, x + 28 - k * 6, b - k * 24]); });
        fireworks(t, ['#fff', '#93c5fd', '#fde047']);
      } },
      hell: { rain: rain('ember', ['rgba(255,120,30,.9)', 'rgba(239,68,68,.9)', 'rgba(251,191,36,.9)'], { up: true, spin: false, vy: 80, size: [3, 8] }), draw(t) {
        sky('#120003', '#5c0b0b', '#c2410c'); const b = h * .78, top = h * .43;
        glow(195, top, 180 + Math.sin(t * 7) * 20, 'rgba(255,140,30,.75)');
        for (let i = 0; i < (eco ? 14 : 46); i++) { const q = (t * .75 + i * .137) % 1, a = ((i * 53) % 100 - 50) / 50; disc(195 + a * q * 190, top - Math.sin(q * Math.PI) * (110 + (i % 7) * 22) + q * q * 150, 3 + (i % 4) * 2, i % 3 ? '#fb923c' : '#fde047'); }
        poly('#1c0509', [-40, b, 150, top, 240, top, 430, b]); oval(195, top, 46, 9, '#fbbf24'); line('#f97316', 11, [180, top + 4, 160, top + 80, 172, top + 140, 130, b]); line('#fb923c', 8, [215, top + 4, 232, top + 70, 215, top + 150, 262, b]);
        rect(0, b, 390, h - b, '#7c1d06'); for (let i = 0; i < 4; i++) hills(b + 12 + i * 32, 7, ['#ea580c', '#b91c1c', '#f97316', '#7f1d1d'][i], t * (i % 2 ? 1.6 : -1.6) + i);
        for (let i = 0; i < 4; i++) { const x = ((t * (38 + i * 9) + i * 120) % 470) - 40, y = h * (.1 + i * .07) + Math.sin(t * 2 + i) * 14; flyer(x, y, 1.1, '#0b0002', Math.sin(t * 8 + i)); }
        [34, 356].forEach((x) => { line('#0b0002', 6, [x, h, x, h - 110]); line('#0b0002', 5, [x - 24, h - 130, x - 20, h - 105, x + 20, h - 105, x + 24, h - 130]); line('#0b0002', 5, [x, h - 105, x, h - 138]); });
      } },
      jungle: { rain: rain('leaf', ['#4ade80', '#16a34a', '#a3e635', '#fbbf24'], { vy: 42, size: [6, 13] }), draw(t) {
        sky('#052e16', '#166534', '#a3e635'); glow(195, h * .3, 230, 'rgba(254,240,138,.7)');
        for (let i = 0; i < 6; i++) { c.globalAlpha = .1; poly('#fef9c3', [195, h * .2, -60 + i * 100 + Math.sin(t + i) * 20, h, -10 + i * 100 + Math.sin(t + i) * 20, h]); c.globalAlpha = 1; }
        const b = h * .76; for (let i = 0; i < 4; i++) rect(95 + i * 22, b - i * 28, 200 - i * 44, 30, i % 2 ? '#57534e' : '#78716c'); rect(175, b - 128, 40, 40, '#44403c'); glow(195, b - 108, 40, 'rgba(253,224,71,.9)');
        hills(h * .78, 18, '#14532d', 0); hills(h * .9, 14, '#052e16', 2);
        for (let i = 0; i < 6; i++) { const x = 20 + i * 72, len = h * (.12 + (i % 3) * .08), sw = Math.sin(t * 1.4 + i) * 20; c.strokeStyle = '#14532d'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, -5); c.quadraticCurveTo(x - sw, len * .6, x + sw, len); c.stroke(); for (let k = 1; k < 5; k++) oval(x + sw * k / 5 * .5 + (k % 2 ? 8 : -8), len * k / 5, 11, 5, '#22c55e', k % 2 ? .6 : -.6); }
        [[-5, 1], [395, -1]].forEach((p) => { for (let i = 0; i < 4; i++) { const a = (-.2 - i * .45) + Math.sin(t * 1.2 + i) * .05; oval(p[0] + p[1] * Math.cos(a) * 55, h - 20 + Math.sin(a) * 90, 75, 18, i % 2 ? '#15803d' : '#22c55e', p[1] * a); } });
        for (let i = 0; i < 3; i++) { const x = ((t * (60 + i * 14) + i * 170) % 490) - 50, y = h * (.14 + i * .12) + Math.sin(t * 3 + i) * 20, col = ['#ef4444', '#3b82f6', '#facc15'][i]; flyer(x, y, 1, col, Math.sin(t * 11 + i)); disc(x + 3, y - 3, 6, col); poly('#f59e0b', [x + 8, y - 6, x + 17, y - 2, x + 8, y + 1]); }
      } },
      space: { rain: rain('star', ['#fff', '#fde047', '#a5b4fc', '#f0abfc'], { vy: 30, size: [3, 7] }), draw(t) {
        sky('#02030f', '#0b1030', '#2e1065'); glow(80, h * .62, 220, 'rgba(168,85,247,.35)'); glow(330, h * .18, 190, 'rgba(34,211,238,.28)');
        for (let i = 0; i < (eco ? 30 : 90); i++) { const a = i * 2.399, q = (t * .22 + i / 90) % 1, r = q * q * 480; c.globalAlpha = q; line('#fff', 1 + q * 1.5, [195 + Math.cos(a) * r, h * .38 + Math.sin(a) * r, 195 + Math.cos(a) * (r + q * 22), h * .38 + Math.sin(a) * (r + q * 22)]); c.globalAlpha = 1; }
        disc(318, h * .13, 36, '#f59e0b'); oval(318, h * .13, 62, 11, 'rgba(253,230,138,.7)', -.35); disc(62, h * .24, 19, '#22d3ee'); disc(56, h * .233, 6, '#0e7490');
        disc(195, h + 190, 300, '#6d28d9'); disc(120, h - 55, 26, '#5b21b6'); disc(285, h - 40, 18, '#5b21b6'); disc(205, h - 85, 10, '#5b21b6');
        const q = (t % 4.5) / 4.5, rx = 55 + Math.sin(q * 3) * 25, ry = h - q * q * (h + 200); poly('#f97316', [rx - 11, ry + 30, rx, ry + 62 + Math.sin(t * 40) * 9, rx + 11, ry + 30]); oval(rx, ry, 16, 38, '#e2e8f0'); poly('#ef4444', [rx - 13, ry - 24, rx, ry - 56, rx + 13, ry - 24]); poly('#ef4444', [rx - 14, ry + 14, rx - 28, ry + 38, rx - 9, ry + 30]); poly('#ef4444', [rx + 14, ry + 14, rx + 28, ry + 38, rx + 9, ry + 30]); disc(rx, ry - 8, 8, '#38bdf8');
        const ux = 310 + Math.sin(t * 1.3) * 55, uy = h * .55 + Math.sin(t * 2.1) * 16; c.globalAlpha = .25; poly('#a7f3d0', [ux - 10, uy, ux - 34, uy + 90, ux + 34, uy + 90, ux + 10, uy]); c.globalAlpha = 1; oval(ux, uy - 8, 15, 13, '#67e8f9'); oval(ux, uy, 34, 10, '#94a3b8'); for (let i = -2; i <= 2; i++) disc(ux + i * 12, uy + 2, 2.5, Math.sin(t * 9 + i) > 0 ? '#fde047' : '#f43f5e');
      } },
      pirates: { rain: rain('coin', ['#facc15', '#f59e0b', '#fde047'], { vy: 85, size: [5, 10] }), draw(t) {
        sky('#020b1f', '#0c4a6e', '#f59e0b'); stars(24, t, h * .3); disc(70, h * .13, 30, '#fef3c7');
        const bx = 205 + Math.sin(t) * 8, by = h * .62 + Math.sin(t * 2) * 7; c.save(); c.translate(bx, by); c.rotate(Math.sin(t * 1.7) * .05); poly('#451a03', [-110, 0, 118, -8, 80, 52, -75, 52]); rect(-112, -7, 232, 10, '#78350f'); for (let i = 0; i < 5; i++) disc(-62 + i * 31, 20, 7, '#fde047'); [[-55, 140], [30, 180]].forEach((m) => { rect(m[0] - 3, -m[1], 6, m[1], '#1c0a00'); c.fillStyle = '#f5f5f4'; c.beginPath(); c.moveTo(m[0] - 42, -m[1] + 18); c.quadraticCurveTo(m[0] + 14, -m[1] + 60, m[0] - 42, -m[1] + 104); c.lineTo(m[0] + 42, -m[1] + 96); c.quadraticCurveTo(m[0] + 78, -m[1] + 55, m[0] + 42, -m[1] + 24); c.fill(); }); const w = Math.sin(t * 6) * 5; poly('#0a0a0a', [33, -180, 82, -172 + w, 78, -150 + w, 33, -156]); disc(54, -165 + w * .5, 6, '#fff'); line('#fff', 2, [46, -158 + w * .5, 62, -155 + w * .5]); c.restore();
        const cq = (t % 2.2) / 2.2; if (cq < .5) { disc(bx - 100 - cq * 220, by - 10 - Math.sin(cq * 2 * Math.PI) * 55, 7, '#111'); c.globalAlpha = 1 - cq * 2; disc(bx - 112, by - 8, 10 + cq * 50, '#e5e7eb'); c.globalAlpha = 1; }
        for (let i = 0; i < 4; i++) hills(h * (.67 + i * .05), 7, ['#075985', '#0369a1', '#0c4a6e', '#082f49'][i], t * (i % 2 ? 1.8 : -1.8) + i);
        const ty = h - 58; glow(195, ty - 10, 90, 'rgba(253,224,71,' + (.5 + Math.sin(t * 4) * .2) + ')'); rect(150, ty, 90, 44, '#78350f'); poly('#92400e', [150, ty, 160, ty - 36, 250, ty - 36, 240, ty]); for (let i = 0; i < 16; i++) disc(158 + (i * 23) % 76, ty - 2 - (i % 3) * 5, 7, i % 2 ? '#facc15' : '#fde047'); rect(150, ty + 14, 90, 7, '#d97706'); rect(188, ty + 8, 14, 18, '#fde047');
        fireworks(t, ['#fde047', '#fff', '#fb923c']);
      } },
      cyber: { rain: rain('bit', ['#22d3ee', '#4ade80', '#e879f9'], { spin: false, vy: 120, size: [5, 8] }), draw(t) {
        sky('#05010f', '#1e0750', '#be185d'); const sy = h * .36; glow(195, sy, 170, 'rgba(244,114,182,.6)'); disc(195, sy, 88, '#fb7185'); for (let i = 0; i < 6; i++) rect(100, sy + 8 + i * 15, 190, 3 + i, '#3b0a55');
        const b = h * .76; for (let i = 0; i < 11; i++) { const x = i * 37 - 6, he = 70 + ((i * 67) % 150); rect(x, b - he, 33, he + 5, '#0a0420'); line(i % 2 ? '#22d3ee' : '#e879f9', 2, [x, b - he, x + 33, b - he]); for (let k = 0; k < he / 18 - 1; k++) for (let m = 0; m < 3; m++) if (Math.sin(i * 7 + k * 3 + m + Math.floor(t * 2)) > .25) rect(x + 5 + m * 9, b - he + 9 + k * 18, 4, 7, (i + m) % 2 ? '#67e8f9' : '#f0abfc'); }
        rect(0, b, 390, h - b, '#090317'); for (let j = 0; j < 10; j++) { const q = (j + (t * 2) % 1) / 10, y = b + q * q * (h - b); line('rgba(34,211,238,' + q + ')', 1.5, [0, y, 390, y]); } for (let i = -8; i <= 8; i++) line('rgba(34,211,238,.45)', 1, [195 + i * 14, b, 195 + i * 90, h]);
        for (let i = 0; i < 3; i++) { const x = ((t * (110 + i * 40) + i * 140) % 520) - 60, y = h * (.12 + i * .1), d = i % 2 ? -1 : 1, px = d > 0 ? x : 390 - x; line(i % 2 ? '#e879f9' : '#22d3ee', 3, [px - d * 55, y, px - d * 18, y]); oval(px, y, 22, 8, '#1e293b'); disc(px + d * 12, y - 1, 4, '#fde047'); }
        if (!eco && Math.sin(t * 11) > .96) rect(0, (t * 900) % h, 390, 6, 'rgba(34,211,238,.5)');
      } },
      west: { rain: rain('star', ['#fde047', '#fbbf24', '#fff7ed'], { vy: 40 }), draw(t) {
        sky('#431407', '#c2410c', '#fcd34d'); glow(195, h * .46, 210, 'rgba(255,237,160,.9)'); disc(195, h * .46, 72, '#fef08a');
        poly('#7c2d12', [-10, h * .74, 18, h * .5, 90, h * .5, 112, h * .74]); poly('#9a3412', [272, h * .74, 295, h * .44, 345, h * .44, 358, h * .55, 400, h * .57, 400, h * .74]);
        rect(0, h * .73, 390, h * .27, '#b45309'); hills(h * .82, 8, '#92400e', 2);
        [[42, 1], [348, .8]].forEach((p) => { const x = p[0], s = p[1], b = h * .92; line('#14532d', 20 * s, [x, b, x, b - 110 * s]); line('#14532d', 13 * s, [x, b - 55 * s, x - 30 * s, b - 55 * s, x - 30 * s, b - 90 * s]); line('#14532d', 13 * s, [x, b - 70 * s, x + 28 * s, b - 70 * s, x + 28 * s, b - 105 * s]); });
        const hx = ((t * 120) % 560) - 90, hy = h * .78 - Math.abs(Math.sin(t * 9)) * 9, k = Math.sin(t * 18) * 10; [[-18, k], [-8, -k], [14, k], [24, -k]].forEach((l) => line('#1c0a00', 5, [hx + l[0], hy + 6, hx + l[0] + l[1], hy + 30])); oval(hx, hy, 31, 15, '#1c0a00'); line('#1c0a00', 13, [hx + 22, hy - 5, hx + 40, hy - 25]); oval(hx + 47, hy - 28, 14, 8, '#1c0a00', .4); line('#1c0a00', 6, [hx - 30, hy - 4, hx - 48, hy + 8]); line('#1c0a00', 9, [hx - 2, hy - 8, hx + 2, hy - 30]); disc(hx + 3, hy - 37, 7, '#1c0a00'); oval(hx + 3, hy - 43, 17, 3.5, '#1c0a00'); rect(hx - 4, hy - 52, 14, 9, '#1c0a00');
        const tx = 430 - ((t * 85) % 480), ty = h - 55 - Math.abs(Math.sin(t * 5)) * 25; c.save(); c.translate(tx, ty); c.rotate(-t * 4); c.strokeStyle = '#78350f'; c.lineWidth = 2; for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(0, 0, 22, 8 + i * 2, i * .9, 0, TAU); c.stroke(); } c.restore();
        fireworks(t, ['#fff7ed', '#fde047', '#ef4444']);
      } },
      castle: { rain: rain('conf', ['#fde047', '#dc2626', '#2563eb', '#f5f5f4']), draw(t) {
        sky('#0f0a2e', '#312e81', '#f59e0b'); stars(28, t, h * .35);
        const b = h * .8, tower = (x, w, he) => { rect(x, b - he, w, he, '#334155'); for (let i = 0; i < 4; i++) rect(x + i * w / 4, b - he - 10, w / 7, 12, '#334155'); poly('#7f1d1d', [x - 6, b - he - 9, x + w / 2, b - he - 66, x + w + 6, b - he - 9]); const f = Math.sin(t * 5 + x) * 4; line('#cbd5e1', 2, [x + w / 2, b - he - 66, x + w / 2, b - he - 94]); poly('#fde047', [x + w / 2, b - he - 94, x + w / 2 + 28, b - he - 88 + f, x + w / 2, b - he - 78]); for (let k = 0; k < 3; k++) rect(x + w / 2 - 5, b - he + 20 + k * 38, 10, 18, '#fbbf24'); };
        rect(80, b - 105, 230, 105, '#475569'); for (let i = 0; i < 10; i++) rect(82 + i * 23.5, b - 116, 12, 13, '#475569'); tower(45, 56, 160); tower(289, 56, 160); tower(165, 60, 205); c.fillStyle = '#451a03'; c.beginPath(); c.arc(195, b - 36, 28, Math.PI, 0); c.lineTo(223, b); c.lineTo(167, b); c.fill();
        hills(b, 6, '#166534', 1); hills(h * .91, 10, '#14532d', 3); poly('#b91c1c', [172, b, 218, b, 300, h, 90, h]);
        [30, 360].forEach((x) => { line('#451a03', 6, [x, h - 20, x, h - 90]); glow(x, h - 100, 45, 'rgba(251,146,60,.8)'); oval(x, h - 98 - Math.sin(t * 13 + x) * 3, 8, 15 + Math.sin(t * 17) * 3, '#fb923c'); oval(x, h - 94, 4, 8, '#fde047'); });
        const dx = ((t * 62) % 600) - 110, dy = h * .17 + Math.sin(t * 2.4) * 18; flyer(dx, dy, 2.4, '#15803d', Math.sin(t * 6)); oval(dx + 4, dy + 4, 22, 9, '#16a34a'); disc(dx + 28, dy - 4, 9, '#16a34a'); disc(dx + 31, dy - 7, 2, '#fde047'); line('#16a34a', 6, [dx - 16, dy + 6, dx - 45, dy + 18]); if (Math.sin(t * 2) > .3) { glow(dx + 52, dy, 24, 'rgba(251,146,60,.95)'); poly('#fde047', [dx + 36, dy - 2, dx + 66, dy - 10, dx + 60, dy + 8]); }
        fireworks(t, ['#fde047', '#ef4444', '#93c5fd']);
      } },
      ocean: { rain: rain('bubble', ['#cffafe', '#a5f3fc', '#fff'], { up: true, spin: false, vy: 70, size: [3, 10] }), draw(t) {
        sky('#22d3ee', '#0369a1', '#06283d'); for (let i = 0; i < 5; i++) { c.globalAlpha = .1 + .05 * Math.sin(t + i); const x = i * 90 + Math.sin(t * .6 + i) * 24; poly('#e0f2fe', [x, 0, x + 34, 0, x + 120, h * .75, x + 30, h * .75]); } c.globalAlpha = 1;
        for (let i = 0; i < 9; i++) { const d = i % 2 ? -1 : 1, q = ((t * (40 + i * 11) + i * 77) % 520) - 60, x = d > 0 ? q : 390 - q, y = h * (.1 + (i * .083) % .62) + Math.sin(t * 2 + i) * 8, col = ['#f97316', '#facc15', '#f472b6', '#4ade80'][i % 4], s = .6 + (i % 3) * .2; oval(x, y, 22 * s, 12 * s, col); poly(col, [x - d * 18 * s, y, x - d * 36 * s, y - 12 * s, x - d * 36 * s, y + 12 * s]); disc(x + d * 11 * s, y - 3 * s, 3.5 * s, '#fff'); disc(x + d * 12 * s, y - 3 * s, 1.8 * s, '#111'); }
        const wx = ((t * 34) % 640) - 130, wy = h * .2; oval(wx, wy, 62, 25, '#1e3a8a'); poly('#1e3a8a', [wx - 55, wy, wx - 92, wy - 24 + Math.sin(t * 3) * 7, wx - 92, wy + 18 + Math.sin(t * 3) * 7]); disc(wx + 38, wy - 6, 4, '#fff'); for (let i = 0; i < 5; i++) disc(wx + 30 + Math.sin(t * 8 + i) * 6, wy - 36 - i * 9, 4 - i * .5, '#bae6fd');
        hills(h * .86, 10, '#a16207', 1); hills(h * .93, 7, '#ca8a04', 3); for (let i = 0; i < 9; i++) { const x = 12 + i * 46, b = h * .95; c.strokeStyle = i % 2 ? '#16a34a' : '#15803d'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, b); c.quadraticCurveTo(x + Math.sin(t * 2 + i) * 22, b - 40, x + Math.sin(t * 2 + i + 1) * 12, b - 80 - (i % 3) * 20); c.stroke(); }
      } },
      candy: { rain: rain('candy', ['#ef4444', '#22d3ee', '#fde047', '#4ade80', '#fff'], { vy: 70 }), draw(t) {
        sky('#6d28d9', '#ec4899', '#fde68a'); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + t * .25; c.globalAlpha = .13; poly('#fff', [195, h * .33, 195 + Math.cos(a) * 600, h * .33 + Math.sin(a) * 600, 195 + Math.cos(a + .22) * 600, h * .33 + Math.sin(a + .22) * 600]); } c.globalAlpha = 1;
        const b = h * .8; [[46, 150, '#ef4444'], [346, 175, '#22d3ee'], [110, 80, '#4ade80'], [290, 70, '#fde047']].forEach((p, i) => { const x = p[0], y = b - p[1]; line('#fff', 7, [x, b + 20, x, y]); const r = i < 2 ? 38 : 22; disc(x, y, r, p[2]); c.strokeStyle = '#fff'; c.lineWidth = r * .18; c.beginPath(); for (let a = 0; a < 14; a += .3) { const q = a / 14 * r * .85, px = x + Math.cos(a + t * 2) * q, py = y + Math.sin(a + t * 2) * q; if (a) c.lineTo(px, py); else c.moveTo(px, py); } c.stroke(); });
        hills(b, 18, '#f472b6', 1); hills(h * .89, 12, '#db2777', 3); for (let i = 0; i < 24; i++) rect((i * 89 + 11) % 385, h * .9 + (i * 37) % (h * .09), 12, 4, ['#fde047', '#38bdf8', '#fff', '#4ade80'][i % 4]);
        fireworks(t, ['#fff', '#fde047', '#f9a8d4']);
      } },
      egypt: { rain: rain('coin', ['#fbbf24', '#fde047', '#f59e0b'], { vy: 75 }), draw(t) {
        sky('#0f172a', '#c2410c', '#fde68a'); stars(26, t, h * .3); const sy = h * .34; glow(195, sy, 200, 'rgba(253,224,71,.75)'); disc(195, sy, 70, '#fde047'); for (let i = 0; i < 14; i++) { const a = i * TAU / 14 + t * .3; line('rgba(253,230,138,.6)', 4, [195 + Math.cos(a) * 86, sy + Math.sin(a) * 86, 195 + Math.cos(a) * (122 + Math.sin(t * 4 + i) * 12), sy + Math.sin(a) * (122 + Math.sin(t * 4 + i) * 12)]); }
        const b = h * .77; poly('#f59e0b', [-40, b, 70, b - 150, 180, b]); poly('#b45309', [70, b - 150, 180, b, 96, b]); poly('#d97706', [170, b, 290, b - 200, 420, b]); poly('#92400e', [290, b - 200, 420, b, 315, b]); disc(290, b - 200, 7 + Math.sin(t * 6) * 3, '#fff7c2');
        rect(0, b, 390, h - b, '#d97706'); hills(h * .85, 7, '#b45309', 2); const cx = 440 - ((t * 38) % 520), cy = h * .8; oval(cx, cy, 28, 15, '#451a03'); disc(cx + 2, cy - 14, 12, '#451a03'); line('#451a03', 8, [cx - 24, cy, cx - 38, cy - 30]); oval(cx - 44, cy - 32, 11, 7, '#451a03'); [-18, -7, 9, 20].forEach((x, i) => line('#451a03', 5, [cx + x, cy + 6, cx + x + Math.sin(t * 5 + i * 1.7) * 7, cy + 34]));
        hills(h * .93, 6, '#0e7490', 1);
        fireworks(t, ['#fde047', '#22d3ee', '#fff']);
      } },
      dino: { rain: rain('leaf', ['#4ade80', '#84cc16', '#22c55e', '#facc15'], { vy: 48 }), draw(t) {
        sky('#1c0a00', '#c2410c', '#a3e635'); const b = h * .76; glow(195, b - 250, 150 + Math.sin(t * 5) * 20, 'rgba(251,146,60,.75)'); poly('#44403c', [60, b, 165, b - 235, 225, b - 235, 340, b]); poly('#fb923c', [165, b - 235, 225, b - 235, 214, b - 205, 204, b - 220, 194, b - 180, 184, b - 215, 173, b - 200]);
        for (let i = 0; i < (eco ? 4 : 14); i++) { const q = (t * .6 + i * .137) % 1, x = 195 + (i - 7) * 17 * q * 1.4, y = b - 235 - Math.sin(q * Math.PI) * (90 + (i % 4) * 26) + q * 60; disc(x, y, 4.5 * (1 - q) + 1.5, i % 2 ? '#fde047' : '#f97316'); }
        for (let i = 0; i < 3; i++) { const x = ((t * (55 + i * 18) + i * 160) % 520) - 60; flyer(x, h * (.09 + i * .08), 1.3, '#292524', Math.sin(t * 6 + i)); }
        hills(b, 12, '#3f6212', 1); const dx = 100 + Math.sin(t * .8) * 18, dy = h * .8, neck = Math.sin(t * 2) * 8; oval(dx, dy, 52, 28, '#16a34a'); line('#16a34a', 19, [dx + 34, dy - 6, dx + 66, dy - 52, dx + 74 + neck, dy - 88]); oval(dx + 84 + neck, dy - 94, 18, 12, '#16a34a'); disc(dx + 89 + neck, dy - 97, 2.5, '#111'); line('#16a34a', 11, [dx - 46, dy + 2, dx - 82, dy + 20 + neck]); [-26, 24].forEach((x) => rect(dx + x - 8, dy + 14, 16, 36, '#15803d'));
        hills(h * .91, 10, '#365314', 3);
      } }
    };
    const w = WORLD[theme], R = w.rain;
    const parts = Array.from({ length: NP }, () => ({ x: rnd(0, 390), y: rnd(-h, h), s: rnd(R.size[0], R.size[1]), v: rnd(.6, 1.4), r: rnd(0, TAU), vr: rnd(-4, 4), sw: rnd(0, TAU), c: R.cols[(Math.random() * R.cols.length) | 0] }));
    function frame(now) {
      if (!on) return; const t = Math.max(0, (now - t0) / 1000), dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now;
      c.setTransform(u, 0, 0, u, 0, 0); c.globalAlpha = 1;
      w.draw(t);
      parts.forEach((p) => { p.y += (R.up ? -1 : 1) * R.vy * p.v * dt; p.r += p.vr * dt; if (!R.up && p.y > h + 20) { p.y = -20; p.x = rnd(0, 390); } if (R.up && p.y < -20) { p.y = h + 20; p.x = rnd(0, 390); } c.save(); c.translate(p.x + Math.sin(t * 1.4 + p.sw) * 14, p.y); if (R.spin) c.rotate(p.r * (R.kind === 'bit' ? 0 : .5)); shape[R.kind](p); c.restore(); });
      if (t < 1.2) { const q = t / 1.2; c.strokeStyle = 'rgba(255,255,255,' + (1 - q) * .8 + ')'; c.lineWidth = 12 * (1 - q) + 1; c.beginPath(); c.arc(195, h * .33, q * 420, 0, TAU); c.stroke(); }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => { on = false; cancelAnimationFrame(raf); };
  }
  window.TPVic = { run, style: (t) => ST[t] || ST.neon, themes: Object.keys(ST) };
})();
