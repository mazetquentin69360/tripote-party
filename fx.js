/* Animations plein écran quand quelqu'un fait un trio : une petite scène rigolote par personnage. */
(function () {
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
      for (let i = 0; i < 18; i++) E('s1-line', '', box, { top: rnd(4, 96) + '%', width: rnd(20, 60) + 'vw', animationDelay: rnd(0, 1.6) + 's', animationDuration: rnd(.35, .6) + 's' });
      rain(box, ['💨', '🔥', '💨'], 14, 'fx-p', 1.6);
      E('s1-fire', '🔥🔥', box);
    },
    2(box, fx) { /* Vomito : gonfle, rote, vomit vert */
      E('s2-vomit', '', box);
      for (let i = 0; i < 16; i++) E('s2-chunk', ['🤢', '🟢', '🤮'][i % 3], box, { '--x': rnd(-48, 48) + 'vw', '--y': rnd(20, 70) + 'vh', animationDelay: (1.4 + rnd(0, .5)) + 's', fontSize: rnd(24, 48) + 'px' });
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
      for (let i = 0; i < 10; i++) E('s4-o', ['🍝', '🍅', '🧀', '🍕', '🥖'][i % 5], o, { '--a': (i * 36) + 'deg' });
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
      for (let i = 0; i < 24; i++) { const r = E('fx-ray', '', box); r.style.transform = 'rotate(' + (i * 15) + 'deg)'; }
      for (let i = 0; i < 8; i++) E('s7-star', '⭐', box, { top: rnd(8, 85) + '%', '--dir': i % 2 ? 1 : -1, animationDelay: (1 + i * .25) + 's' });
      for (let i = 0; i < 7; i++) E('s7-smoke', '', box, { left: rnd(30, 70) + '%', top: rnd(30, 60) + '%', animationDelay: rnd(1.6, 2.3) + 's', '--s': rnd(1, 2.4) });
    },
    8(box) { /* Docteur Pastèque : cabinet, outils de médecin autour de lui */
      ['💉', '🩺', '💊', '🩹', '🧪', '🔬', '🩻', '🌡️'].forEach((t, i) => E('s8-tool', t, box, { '--a': (i * 45) + 'deg', animationDelay: (1 + i * .12) + 's' }));
      E('s8-ecg', '<svg viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 30H120L135 30 150 6 168 54 184 30H260L275 30 290 12 305 46 320 30H400" fill="none" stroke="#10b981" stroke-width="3" stroke-linejoin="round"/></svg>', box);
    },
    9(box) { /* Madame Dodo : nuit, Zzz, puis horizontale / verticale */
      E('s9-night', '', box);
      for (let i = 0; i < 14; i++) E('s9-z', ['Z', 'z', 'Zz'][i % 3], box, { left: rnd(20, 80) + '%', fontSize: rnd(30, 80) + 'px', animationDelay: rnd(0, 2.4) + 's' });
      E('s9-moon', '🌙', box);
      E('s9-coffee', '☕', box);
    },
    10(box) { /* Capitaine Canard : marée, canards en plastique */
      for (let i = 0; i < 7; i++) E('s10-duck', '🦆', box, { bottom: rnd(8, 40) + '%', fontSize: rnd(34, 60) + 'px', animationDelay: (i * .35) + 's', animationDuration: rnd(2.4, 3.4) + 's', '--d': i % 2 ? 1 : -1 });
      E('s10-sea', '<svg viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 30Q50 0 100 30T200 30T300 30T400 30V100H0Z" fill="#22d3eecc"/><path d="M0 50Q50 20 100 50T200 50T300 50T400 50V100H0Z" fill="#0ea5e9"/></svg>', box);
      rain(box, ['🫧', '⚓', '🫧'], 10, 'fx-p', 1.8);
    },
    11(box) { /* Bébé Boss : pluie de billets, tampon APPROUVÉ */
      fall(box, ['💰', '💵', '💸', '🍼'], 30, 1.8);
      E('s11-stamp', 'APPROUVÉ', box);
    },
    12(box, fx) { /* Papi Pastaga : boit son verre, puis le jette par terre */
      E('s12-glass', glass, box);
      E('s12-gulp', 'GLOU GLOU GLOU…', box);
      E('s12-ahh', 'AAAH !', box);
      for (let i = 0; i < 4; i++) E('s12-ice', '🧊', box, { animationDelay: (.9 + i * .3) + 's', left: (40 + i * 6) + '%' });
      at(3950, () => {
        for (let i = 0; i < 16; i++) { const a = (Math.PI * 2 * i) / 16; E('s12-shard', '', box, { left: '22%', top: '86%', '--x': Math.cos(a) * rnd(30, 70) + 'vmin', '--y': Math.sin(a) * rnd(30, 60) + 'vmin', '--r': rnd(-720, 720) + 'deg' }); }
        splash(fx); document.body.classList.add('shake'); setTimeout(() => document.body.classList.remove('shake'), 700);
        if (navigator.vibrate) navigator.vibrate([120, 30, 200]);
      });
    }
  };

  const THEME = {
    1: { title: 'TURBO !', dur: 4000 }, 2: { title: 'BLEURGH !', dur: 4200 }, 3: { title: 'AU GALOP !', dur: 4000 },
    4: { title: 'MANGIA !', dur: 4000 }, 5: { title: 'COUIC ! SPLATCH !', dur: 4200, late: 1.3 }, 6: { title: 'DISCO !', dur: 4000 },
    7: { title: 'TRIO DE 7 !', dur: 4200 }, 8: { title: 'DOCTEUR !', dur: 4000 }, 9: { title: 'HORIZONTALE… VERTICALE !', dur: 4600, small: 1, late: 1.8 },
    10: { title: 'COIN COIN !', dur: 4000 }, 11: { title: 'BOSS !', dur: 4200, late: 1.6 }, 12: { title: 'SANTÉ !', dur: 5700, late: 3.95 }
  };

  function splash(box) {
    E('fx-wash yellow', '', box);
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16 + rnd(-0.2, 0.2), dist = rnd(90, 190);
      E('fx-drop yellow', '', box, { '--x': Math.cos(a) * dist + 'vmin', '--y': Math.sin(a) * dist + 'vmin', '--s': rnd(1.2, 3.2), animationDelay: rnd(0, .25) + 's' });
    }
    for (let i = 0; i < 9; i++) E('fx-run yellow', '', box, { left: rnd(2, 96) + '%', width: rnd(14, 34) + 'px', '--len': rnd(35, 85) + 'vh', animationDelay: rnd(.3, 1.1) + 's' });
  }
  function slime(box) {
    E('fx-slime', '<svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 0H100V24C96 24 96 44 90 44C84 44 86 22 78 22C70 22 72 54 64 54C56 54 58 26 50 26C42 26 44 48 36 48C28 48 30 20 22 20C14 20 16 40 10 40C4 40 4 24 0 24Z" fill="#8bd12b"/><path d="M0 0H100V16C94 16 92 30 86 30C80 30 80 14 72 14C64 14 66 34 58 34C50 34 52 14 44 14C36 14 38 30 30 30C22 30 24 12 16 12C8 12 8 22 0 22Z" fill="#c8f23a" opacity=".7"/></svg>', box);
    for (let i = 0; i < 10; i++) E('fx-run green', '', box, { left: rnd(2, 96) + '%', width: rnd(12, 30) + 'px', '--len': rnd(30, 80) + 'vh', animationDelay: rnd(.2, 1) + 's' });
  }

  const BGS = {
    2: Array.from({ length: 14 }, (_, i) => '<i class="bub" style="left:' + (i * 7 + 2) + '%;animation-delay:' + (i * .23) + 's"></i>').join(''),
    3: '<i class="hill h1"></i><i class="hill h2"></i><i class="fence"></i>',
    4: '<i class="pan" style="left:10%">🍳</i><i class="pan" style="left:78%;animation-delay:.4s">🥘</i><i class="counter"></i>',
    5: '<i class="sun5">☀️</i><i class="cl c1"></i><i class="cl c2"></i><i class="cl c3"></i>',
    6: '<i class="floor"></i>',
    7: '<i class="moon7"></i><i class="bam" style="left:6%"></i><i class="bam" style="left:16%;height:80%"></i><i class="bam" style="right:6%"></i><i class="bam" style="right:17%;height:78%"></i>',
    8: '<i class="cross">+</i><i class="chart">E<br>F P<br>T O Z<br>L P E D</i><i class="bedd"></i>',
    9: '<i class="bed"></i><i class="pillow"></i>',
    10: '<i class="sun10"></i><i class="ship">🚢</i>',
    11: '<i class="sky11"></i><i class="desk"></i>',
    12: '<i class="sun12"></i><i class="palm" style="left:-2%">🌴</i><i class="palm r" style="right:-2%">🌴</i><i class="beach"></i>'
  };

  window.playTrio = function (num, who, done, count) {
    const fx = document.getElementById('fx');
    const c = window.CARDS[num - 1], th = THEME[num];
    fx.innerHTML = '';
    fx.style.setProperty('--a', c.a); fx.style.setProperty('--b', c.b);
    fx.classList.remove('hidden'); fx.classList.add('on');
    document.body.classList.add('shake');
    setTimeout(() => document.body.classList.remove('shake'), 600);
    E('fx-bg bg' + num, BGS[num] || '', fx);
    const box = E('fx-box s' + num, '', fx);
    E('fx-flare', '', box);
    for (let i = 0; i < 3; i++) E('fx-ring', '', box, { animationDelay: (.1 + i * .22) + 's' });
    for (let i = 0; i < 34; i++) { const left = i % 2; E('fx-conf', '', box, { left: left ? '2%' : '98%', background: ['#e879f9', '#22d3ee', '#fde047', '#4ade80', '#f472b6', '#fff'][i % 6], '--x': (left ? 1 : -1) * rnd(10, 85) + 'vw', '--y': -rnd(35, 90) + 'vh', '--r': rnd(-900, 900) + 'deg', animationDelay: rnd(.05, .5) + 's' }); }
    scenes[num](box, fx);
    E('fx-badge', num === 7 ? '⭐ TRIO DE 7 = VICTOIRE ! ⭐' : '🏆 TRIO N°' + (count || 1) + ' / 3', fx);
    const late = th.late != null ? th.late : .25;
    const hero = E('fx-hero', '<div class="fx-stage"><div class="fx-card">' + window.artSvg(num) + '<div class="fx-num">' + num + '</div></div><div class="fx-actor b' + num + '">' + window.charSvg(num) + (num === 1 ? '<span class="flame">🔥</span>' : '') + '</div></div>' +
      '<div class="fx-title' + (th.small ? ' small' : '') + '" style="animation-delay:' + late + 's,' + (late + .65) + 's">' + th.title + '</div>' +
      '<div class="fx-who" style="animation-delay:' + (late + .25) + 's">' + who + ' fait un trio de ' + num + '</div>', fx);
    if (navigator.vibrate && num !== 12) navigator.vibrate([80, 40, 160, 40, 80]);
    let finished = false;
    const end = () => {
      if (finished) return; finished = true;
      later.splice(0).forEach(clearTimeout);
      fx.classList.remove('on'); fx.classList.add('hidden'); fx.innerHTML = '';
      done && done();
    };
    fx.onclick = end;
    later.push(setTimeout(end, th.dur));
  };
})();
