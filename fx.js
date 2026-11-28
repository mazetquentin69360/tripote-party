/* Animations plein écran quand quelqu'un fait un trio : une petite scène rigolote par personnage. */
(function () {
  const LITE = /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent) || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  if (LITE) document.documentElement.classList.add('lite');
  const K = (v) => Math.max(3, Math.round(v * (LITE ? .45 : 1)));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const E = (cls, html, parent, st) => {
    const d = document.createElement('div');
    d.className = cls; if (html != null) d.innerHTML = html;
    if (st) Object.keys(st).forEach((k) => (k.startsWith('--') ? d.style.setProperty(k, st[k]) : (d.style[k] = st[k])));
    parent.appendChild(d); return d;
  };
  const rain = (box, list, n, cls, dur) => {
    for (let i = 0; i < n; i++) E(cls || 'fx-p', list[i % list.length], box, { left: rnd(0, 96) + '%', fontSize: rnd(26, 58) + 'px', '--dx': rnd(-80, 80) + 'px', '--rot': rnd(-540, 540) + 'deg', animationDuration: rnd(dur || 1.8, (dur || 1.8) + 1.4) + 's', animationDelay: rnd(0, 1.2) + 's' });
  };
  const fall = (box, list, n, delayMax) => {
    for (let i = 0; i < n; i++) E('fx-fall', list[i % list.length], box, { left: rnd(0, 94) + '%', fontSize: rnd(28, 60) + 'px', '--dx': rnd(-60, 60) + 'px', '--rot': rnd(-400, 400) + 'deg', animationDuration: rnd(1.6, 3) + 's', animationDelay: rnd(0, delayMax || 1.5) + 's' });
  };
  const later = []; const at = (ms, fn) => later.push(setTimeout(fn, ms));
  const glass = '<svg viewBox="0 0 100 130"><defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#cfe" stop-opacity=".35"/></linearGradient></defs><g class="liq"><path d="M20 38H80L74 112H26Z" fill="#fde047"/><ellipse cx="50" cy="38" rx="30" ry="5" fill="#fef08a"/><rect x="34" y="60" width="16" height="16" rx="3" fill="#fff" opacity=".7" transform="rotate(14 42 68)"/><rect x="52" y="76" width="14" height="14" rx="3" fill="#fff" opacity=".6" transform="rotate(-10 59 83)"/></g><path d="M16 30H84L76 118Q75 124 68 124H32Q25 124 24 118Z" fill="url(#gl)" stroke="#fff" stroke-width="3"/></svg>';

  /* --- une scène par personnage --- */
  const scenes = {
    1(box) { /* Papi Turbo : arrive en roue arrière, lignes de vitesse */
      for (let i = 0; i < K(18); i++) E('s1-line', '', box, { top: rnd(4, 96) + '%', width: rnd(20, 60) + 'vw', animationDelay: rnd(0, 1.6) + 's', animationDuration: rnd(.35, .6) + 's' });
      rain(box, ['💨', '🔥', '💨'], 14, 'fx-p', 1.6);
      E('s1-fire', '🔥🔥', box);
    },
    2(box, fx) { /* Vomito : gonfle, rote, vomit vert */
      E('s2-vomit', '', box);
      for (let i = 0; i < K(16); i++) E('s2-chunk', ['🤢', '🟢', '🤮'][i % 3], box, { '--x': rnd(-48, 48) + 'vw', '--y': rnd(20, 70) + 'vh', animationDelay: (1.4 + rnd(0, .5)) + 's', fontSize: rnd(24, 48) + 'px' });
      at(1400, () => slime(fx));
    },
    3(box) { /* Cavalier Gérard : galop + troupeau + caddie */
      for (let i = 0; i < 5; i++) E('s3-horse', '🐎', box, { bottom: (4 + i * 3) + '%', fontSize: (44 + i * 6) + 'px', animationDelay: (i * .25) + 's' });
      E('s3-cart', '🛒', box);
      rain(box, ['💨', '🌾', '💨'], 12, 'fx-p', 1.6);
    },
    4(box) { /* Chef Spaghetti : lance les pâtes comme une crêpe */
      fall(box, ['🍝', '🍅', '🧀', '🍝'], 26, 1.6);
      const o = E('s4-orbit', '', box);
      for (let i = 0; i < K(10); i++) E('s4-o', ['🍝', '🍅', '🧀', '🍕', '🥖'][i % 5], o, { '--a': (i * 36) + 'deg' });
    },
    5(box) { /* Bob le Pigeon : bat des ailes, plumes, fiente */
      fall(box, ['🪶', '🪶', '🐦'], 18, 1.4);
      E('s5-poop', '💩', box);
      E('s5-splat', '', box);
    },
    6(box) { /* Tonton Disco : boule à facettes + faisceaux */
      E('s6-beams', '', box);
      E('s6-ball', '<i></i>🪩', box);
      rain(box, ['✨', '🕺', '💃', '🎶'], 18, 'fx-p', 1.6);
    },
    7(box) { /* Ninja Raté : dash, étoiles, fumée, rayons dorés */
      for (let i = 0; i < K(24); i++) { const r = E('fx-ray', '', box); r.style.transform = 'rotate(' + (i * 15) + 'deg)'; }
      for (let i = 0; i < K(8); i++) E('s7-star', '⭐', box, { top: rnd(8, 85) + '%', '--dir': i % 2 ? 1 : -1, animationDelay: (1 + i * .25) + 's' });
      for (let i = 0; i < K(7); i++) E('s7-smoke', '', box, { left: rnd(30, 70) + '%', top: rnd(30, 60) + '%', animationDelay: rnd(1.6, 2.3) + 's', '--s': rnd(1, 2.4) });
    },
    8(box) { /* Docteur Pastèque : cabinet, outils de médecin autour de lui */
      ['💉', '🩺', '💊', '🩹', '🧪', '🔬', '🩻', '🌡️'].forEach((t, i) => E('s8-tool', t, box, { '--a': (i * 45) + 'deg', animationDelay: (1 + i * .12) + 's' }));
      E('s8-ecg', '<svg viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 30H120L135 30 150 6 168 54 184 30H260L275 30 290 12 305 46 320 30H400" fill="none" stroke="#10b981" stroke-width="3" stroke-linejoin="round"/></svg>', box);
    },
    9(box) { /* Madame Dodo : nuit, Zzz, puis horizontale / verticale */
      E('s9-night', '', box);
      for (let i = 0; i < K(14); i++) E('s9-z', ['Z', 'z', 'Zz'][i % 3], box, { left: rnd(20, 80) + '%', fontSize: rnd(30, 80) + 'px', animationDelay: rnd(0, 2.4) + 's' });
      E('s9-moon', '🌙', box);
      E('s9-coffee', '☕', box);
    },
    10(box) { /* Capitaine Canard : marée, canards en plastique */
      for (let i = 0; i < K(7); i++) E('s10-duck', '🦆', box, { bottom: rnd(8, 40) + '%', fontSize: rnd(34, 60) + 'px', animationDelay: (i * .35) + 's', animationDuration: rnd(2.4, 3.4) + 's', '--d': i % 2 ? 1 : -1 });
      E('s10-sea', '<svg viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 30Q50 0 100 30T200 30T300 30T400 30V100H0Z" fill="#22d3eecc"/><path d="M0 50Q50 20 100 50T200 50T300 50T400 50V100H0Z" fill="#0ea5e9"/></svg>', box);
      rain(box, ['🫧', '⚓', '🫧'], 10, 'fx-p', 1.8);
    },
    11(box) { /* Bébé Boss : pluie de billets, tampon APPROUVÉ */
      fall(box, ['💰', '💵', '💸', '🍼'], 30, 1.8);
      E('s11-stamp', 'APPROUVÉ', box);
    },
    12(box, fx) { /* Papi Pastaga : boit son verre, puis le jette par terre */
      E('s12-glass', glass, box);
      for (let i = 0; i < 4; i++) E('s12-ice', '🧊', box, { animationDelay: (.9 + i * .3) + 's', left: (40 + i * 6) + '%' });
      at(3950, () => {
        for (let i = 0; i < K(16); i++) { const a = (Math.PI * 2 * i) / 16; E('s12-shard', '', box, { left: '22%', top: '86%', '--x': Math.cos(a) * rnd(30, 70) + 'vmin', '--y': Math.sin(a) * rnd(30, 60) + 'vmin', '--r': rnd(-720, 720) + 'deg' }); }
        splash(fx); document.body.classList.add('shake'); setTimeout(() => document.body.classList.remove('shake'), 700);
        if (navigator.vibrate) navigator.vibrate([120, 30, 200]);
      });
    }
  };

  const THEME = {
    1: { dur: 6200 }, 2: { dur: 6200 }, 3: { dur: 6200 }, 4: { dur: 6200 }, 5: { dur: 6400 }, 6: { dur: 6200 },
    7: { dur: 6600 }, 8: { dur: 6200 }, 9: { dur: 6600 }, 10: { dur: 6200 }, 11: { dur: 6200 }, 12: { dur: 7200 }
  };

  function splash(box) {
    E('fx-wash yellow', '', box);
    for (let i = 0; i < K(16); i++) {
      const a = (Math.PI * 2 * i) / 16 + rnd(-0.2, 0.2), dist = rnd(90, 190);
      E('fx-drop yellow', '', box, { '--x': Math.cos(a) * dist + 'vmin', '--y': Math.sin(a) * dist + 'vmin', '--s': rnd(1.2, 3.2), animationDelay: rnd(0, .25) + 's' });
    }
    for (let i = 0; i < K(9); i++) E('fx-run yellow', '', box, { left: rnd(2, 96) + '%', width: rnd(14, 34) + 'px', '--len': rnd(35, 85) + 'vh', animationDelay: rnd(.3, 1.1) + 's' });
  }
  function slime(box) {
    E('fx-slime', '<svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 0H100V24C96 24 96 44 90 44C84 44 86 22 78 22C70 22 72 54 64 54C56 54 58 26 50 26C42 26 44 48 36 48C28 48 30 20 22 20C14 20 16 40 10 40C4 40 4 24 0 24Z" fill="#8bd12b"/><path d="M0 0H100V16C94 16 92 30 86 30C80 30 80 14 72 14C64 14 66 34 58 34C50 34 52 14 44 14C36 14 38 30 30 30C22 30 24 12 16 12C8 12 8 22 0 22Z" fill="#c8f23a" opacity=".7"/></svg>', box);
    for (let i = 0; i < K(10); i++) E('fx-run green', '', box, { left: rnd(2, 96) + '%', width: rnd(12, 30) + 'px', '--len': rnd(30, 80) + 'vh', animationDelay: rnd(.2, 1) + 's' });
  }

  const blobs = '<i class="blob b1"></i><i class="blob b2"></i><i class="blob b3"></i>';
  const stars = (n) => Array.from({ length: n }, (_, i) => '<i class="star2" style="left:' + ((i * 37) % 100) + '%;top:' + ((i * 53) % 70) + '%;animation-delay:' + ((i % 7) * .4) + 's"></i>').join('');
  const bars = Array.from({ length: 16 }, (_, i) => '<i class="eq" style="left:' + (i * 6.3 + 1) + '%;animation-delay:' + ((i * 7) % 10) * .06 + 's"></i>').join('');
  const lasers = Array.from({ length: 8 }, (_, i) => '<i class="laser" style="--a:' + (i * 22 - 78) + 'deg;animation-delay:' + i * .12 + 's;background:' + ['#e879f9', '#22d3ee', '#facc15', '#4ade80'][i % 4] + '"></i>').join('');
  const stripes = Array.from({ length: 9 }, (_, i) => '<i class="band" style="top:' + (6 + i * 11) + '%;animation-delay:' + (i * .17) + 's"></i>').join('');
  const SCENERY = {
    1: '<i class="warp"></i>',
    2: '<i class="rings"></i>',
    3: '<i class="sunset"></i><i class="hill h1"></i><i class="hill h2"></i><i class="hill h3"></i>',
    4: '<i class="cloth"></i><i class="steam" style="left:12%"></i><i class="steam" style="left:70%;animation-delay:.8s"></i>',
    5: '<i class="sun5"></i><i class="cl c1"></i><i class="cl c2"></i><i class="cl c3"></i><i class="cl c4"></i>',
    6: lasers + '<i class="floor"></i>' + bars,
    7: '<i class="redsun"></i>' + stripes + '<i class="bam" style="left:3%"></i><i class="bam" style="left:14%;height:76%"></i><i class="bam" style="right:3%"></i><i class="bam" style="right:15%;height:80%"></i>',
    8: '<i class="plusfield"></i><i class="cross2">+</i>',
    9: stars(34) + '<i class="aurora"></i><i class="moon9"></i>',
    10: '<i class="sun10"></i><i class="wv w1"></i><i class="wv w2"></i><i class="wv w3"></i>',
    11: '<i class="rays11"></i><i class="skyline"></i><i class="skyline s2"></i><svg class="graph" viewBox="0 0 400 200" preserveAspectRatio="none"><path d="M0 190 L60 150 L110 165 L170 90 L230 110 L300 40 L400 6" fill="none" stroke="#4ade80" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    12: '<i class="retro"></i><i class="palm" style="left:-3%"></i><i class="palm r" style="right:-3%"></i><i class="grid12"></i>'
  };
  const EMO = { 1: '🔥💨', 2: '🤢🫧', 3: '🐴🛒', 4: '🍕🍝', 5: '🐦🥖', 6: '🪩✨', 7: '⭐🥷', 8: '🍉➕', 9: '💤🌙', 10: '🦆🌊', 11: '💰📈', 12: '🍹🌴' };
  const emo = (n) => { const e = Array.from(EMO[n]); let h = ''; for (let i = 0; i < K(14); i++) h += '<i class="emo" style="left:' + ((i * 29 + 7) % 92) + '%;top:' + ((i * 47 + 11) % 88) + '%;font-size:' + (22 + (i % 4) * 9) + 'px;animation-delay:' + (-(i % 6) * .7) + 's">' + e[i % e.length] + '</i>'; return h; };
  const bgHtml = (n) => blobs + '<i class="bignum">' + n + '</i>' + (SCENERY[n] || '') + emo(n) + '<i class="sweep"></i><i class="vig"></i>';

  window.playTrio = function (num, who, done, count) {
    const fx = document.getElementById('fx');
    const c = window.CARDS[num - 1], th = THEME[num];
    fx.innerHTML = '';
    fx.style.setProperty('--a', c.a); fx.style.setProperty('--b', c.b);
    fx.classList.remove('hidden'); fx.classList.add('on');
    document.body.classList.add('shake');
    setTimeout(() => document.body.classList.remove('shake'), 600);
    E('fx-bg m' + num, bgHtml(num), fx);
    const box = E('fx-box s' + num, '', fx);
    E('fx-flare', '', box);
    for (let i = 0; i < 3; i++) E('fx-ring', '', box, { animationDelay: (.1 + i * .22) + 's' });
    for (let i = 0; i < K(34); i++) { const left = i % 2; E('fx-conf', '', box, { left: left ? '2%' : '98%', background: ['#e879f9', '#22d3ee', '#fde047', '#4ade80', '#f472b6', '#fff'][i % 6], '--x': (left ? 1 : -1) * rnd(10, 85) + 'vw', '--y': -rnd(35, 90) + 'vh', '--r': rnd(-900, 900) + 'deg', animationDelay: rnd(.05, .5) + 's' }); }
    scenes[num](box, fx);
    E('fx-badge', num === 7 ? '⭐ TRIO DE 7 = VICTOIRE ! ⭐' : '🏆 TRIO N°' + (count || 1) + ' / 3', fx);
    const mq = (c.name.toUpperCase() + ' · ').repeat(9);
    for (let i = 0; i < 5; i++) E('fx-mq r' + (i % 2), mq, fx, { top: (4 + i * 20) + '%', animationDuration: (14 + i * 3) + 's' });
    E('fx-wipe a', '', fx); E('fx-wipe b', '', fx);
    E('fx-streak', '', fx); later.push(setTimeout(() => E('fx-streak two', '', fx), 2700));
    if (window.TPMusic) TPMusic.sfx('trio');
    ['#e879f9', '#22d3ee', '#fde047', '#4ade80'].forEach((col, i) => E('fx-nr', '', fx, { '--c': col, animationDelay: (i * .14) + 's' }));
    for (let i = 0; i < K(28); i++) E('fx-spark', '', fx, { '--c': ['#e879f9', '#22d3ee', '#fde047', '#fff'][i % 4], '--r': (i * 360 / K(28)) + 'deg', animationDelay: (i % 4) * .06 + 's' });
    E('fx-flash', '', fx); E('fx-speed', '', fx); E('fx-band', '', fx); E('fx-bar top', '', fx); E('fx-bar bot', '', fx);
    E('fx-plus', '<b>+1</b><small>TRIO</small>', fx);
    const late = .9;
    const hero = E('fx-hero', '<div class="fx-stage"><i class="aura"></i><i class="orbit">' + Array.from({ length: 10 }, (_, k) => '<s style="left:' + (50 + 50 * Math.cos(k / 10 * 6.2832)) + '%;top:' + (50 + 50 * Math.sin(k / 10 * 6.2832)) + '%"></s>').join('') + '</i><div class="fx-card">' + window.artSvg(num) + '<div class="fx-num">' + num + '</div></div><div class="fx-actor b' + num + '">' + window.charSvg(num) + (num === 1 ? '<span class="flame">🔥</span>' : '') + '</div></div>' +
      '<div class="fx-title nm">' + (() => { let n = 0; return c.name.split(' ').map((w) => '<span class="wd">' + Array.from(w).map((ch) => '<span class="lt" style="animation-delay:' + (late + (n++) * .045) + 's">' + ch + '</span>').join('') + '</span>').join(''); })() + '</div>' +
      '<div class="fx-who" style="animation-delay:' + (late + .25) + 's">' + who + (who === 'Tu' ? ' fais' : ' fait') + ' un trio de ' + num + '</div>', fx);
    // 2e vague à mi-parcours : onde de choc + explosion d'emojis du personnage
    later.push(setTimeout(() => {
      for (let i = 0; i < 3; i++) E('fx-ring', '', box, { animationDelay: (i * .2) + 's' });
      if (window.TPMusic) TPMusic.sfx('boom'); ['#22d3ee', '#fde047', '#e879f9'].forEach((col, i) => E('fx-nr', '', fx, { '--c': col, animationDelay: (i * .15) + 's' })); document.body.classList.add('shake'); setTimeout(() => document.body.classList.remove('shake'), 600);
      const em = Array.from(EMO[num]);
      for (let i = 0; i < K(18); i++) { const ang = i / 18 * Math.PI * 2, d = rnd(30, 60); E('fx-burst', em[i % em.length], box, { '--x': Math.cos(ang) * d + 'vw', '--y': Math.sin(ang) * d * .9 + 'vh', fontSize: rnd(26, 46) + 'px', animationDelay: rnd(0, .25) + 's' }); }
    }, 2700));
    if (navigator.vibrate && num !== 12) navigator.vibrate([80, 40, 160, 40, 80]);
    let finished = false;
    const end = () => {
      if (finished) return; finished = true;
      later.splice(0).forEach(clearTimeout);
      fx.classList.remove('on'); fx.classList.add('hidden'); fx.innerHTML = '';
      done && done();
    };
    fx.onclick = null; /* pas de saut : l'animation va jusqu'au bout */
    later.push(setTimeout(end, th.dur));
  };

  /* Mini animation « Double trio » (3,2 s) */
  window.playDouble = function (who, done) {
    const fx = document.getElementById('fx'); if (!fx) { done && done(); return; }
    fx.style.setProperty('--a', '#fde047'); fx.style.setProperty('--b', '#7c3aed');
    let h = '<div class="dbl"><canvas class="dbl-bg"></canvas><div class="dbl-shade"></div><div class="dbl-glow"></div>';
    for (let i = 0; i < K(14); i++) { const a = i / 14 * 6.283, d = 28 + (i % 3) * 8; h += '<i class="dbl-s" style="--x:' + (Math.cos(a) * d).toFixed(1) + 'vw;--y:' + (Math.sin(a) * d * .9).toFixed(1) + 'vh;animation-delay:' + (.25 + (i % 5) * .08).toFixed(2) + 's">' + (i % 2 ? '★' : '✦') + '</i>'; }
    h += '<div class="dbl-st"><span>★</span><span>★</span></div><b class="dbl-t">DOUBLE TRIO</b><p class="dbl-w">' + who + ' ' + (who === 'Tu' ? 'as' : 'a') + ' déjà 2 trios !</p></div>';
    h += '<i class="dbl-x2">×2</i>'; ['#fde047', '#e879f9', '#22d3ee'].forEach((col, i) => { h += '<i class="fx-nr" style="--c:' + col + ';animation-delay:' + (i * .18) + 's"></i>'; });
    for (let i = 0; i < K(24); i++) h += '<i class="fx-spark" style="--c:' + ['#fde047', '#e879f9', '#22d3ee', '#fff'][i % 4] + ';--r:' + (i * 360 / K(24)) + 'deg;animation-delay:' + ((i % 5) * .08) + 's"></i>';
    fx.innerHTML = h; fx.classList.remove('hidden'); fx.classList.add('on'); fx.onclick = null;
    if (window.TPMusic) TPMusic.sfx('double'); document.body.classList.add('shake'); setTimeout(() => document.body.classList.remove('shake'), 700);
    let stop = null; try { const cvs = fx.querySelector('.dbl-bg'); if (window.TPIntro && TPIntro.bg && cvs) stop = TPIntro.bg(cvs, false); } catch (e) {}
    if (navigator.vibrate) navigator.vibrate([60, 40, 120]);
    setTimeout(() => { if (stop) stop(); fx.classList.remove('on'); fx.classList.add('hidden'); fx.innerHTML = ''; done && done(); }, 3800);
  };
})();
