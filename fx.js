/* Animations plein écran quand quelqu'un fait un trio. Une ambiance par personnage. */
(function () {
  const THEME = {
    1: { emo: ['🚀', '🔥', '💨'], title: 'TURBO !' },
    2: { emo: ['🤢', '🤮', '💚'], title: 'BLEURGH !', special: 'slime' },
    3: { emo: ['🐎', '💨', '🛒'], title: 'AU GALOP !' },
    4: { emo: ['🍝', '🍝', '🔴'], title: 'MANGIA !' },
    5: { emo: ['🐦', '🥪', '🪶'], title: 'COUIC !' },
    6: { emo: ['🪩', '✨', '🕺'], title: 'DISCO !' },
    7: { emo: ['⭐', '💥', '🥷', '🏆'], title: 'TRIO DE 7 !', special: 'gold' },
    8: { emo: ['🍉', '🩺', '💦'], title: 'DOCTEUR !' },
    9: { emo: ['☕', '💤', '🥱'], title: 'ZZZ… TRIO !' },
    10: { emo: ['🦆', '🌊', '⚓'], title: 'COIN COIN !' },
    11: { emo: ['💼', '💰', '👶'], title: 'BOSS !' },
    12: { emo: ['🥃', '🌴', '☀️'], title: 'PASTAGA !', special: 'splash' }
  };
  const rnd = (a, b) => a + Math.random() * (b - a);

  function particles(box, list, n) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'fx-p';
      s.textContent = list[i % list.length];
      s.style.left = rnd(0, 100) + '%';
      s.style.fontSize = rnd(22, 54) + 'px';
      s.style.setProperty('--dx', rnd(-90, 90) + 'px');
      s.style.setProperty('--rot', rnd(-540, 540) + 'deg');
      s.style.animationDuration = rnd(1.8, 3.2) + 's';
      s.style.animationDelay = rnd(0, 0.9) + 's';
      box.appendChild(s);
    }
  }

  function splash(box) {
    const wash = document.createElement('div');
    wash.className = 'fx-wash yellow';
    box.appendChild(wash);
    for (let i = 0; i < 16; i++) {
      const d = document.createElement('div');
      d.className = 'fx-drop yellow';
      const a = (Math.PI * 2 * i) / 16 + rnd(-0.2, 0.2);
      const dist = rnd(90, 190);
      d.style.setProperty('--x', Math.cos(a) * dist + 'vmin');
      d.style.setProperty('--y', Math.sin(a) * dist + 'vmin');
      d.style.setProperty('--s', rnd(1.2, 3.2));
      d.style.animationDelay = rnd(0, 0.25) + 's';
      box.appendChild(d);
    }
    for (let i = 0; i < 9; i++) {
      const d = document.createElement('div');
      d.className = 'fx-run yellow';
      d.style.left = rnd(2, 96) + '%';
      d.style.width = rnd(14, 34) + 'px';
      d.style.setProperty('--len', rnd(35, 85) + 'vh');
      d.style.animationDelay = rnd(0.3, 1.1) + 's';
      box.appendChild(d);
    }
  }

  function slime(box) {
    const top = document.createElement('div');
    top.className = 'fx-slime';
    top.innerHTML = '<svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 0H100V24C96 24 96 44 90 44C84 44 86 22 78 22C70 22 72 54 64 54C56 54 58 26 50 26C42 26 44 48 36 48C28 48 30 20 22 20C14 20 16 40 10 40C4 40 4 24 0 24Z" fill="#8bd12b"/><path d="M0 0H100V16C94 16 92 30 86 30C80 30 80 14 72 14C64 14 66 34 58 34C50 34 52 14 44 14C36 14 38 30 30 30C22 30 24 12 16 12C8 12 8 22 0 22Z" fill="#c8f23a" opacity=".7"/></svg>';
    box.appendChild(top);
    for (let i = 0; i < 10; i++) {
      const d = document.createElement('div');
      d.className = 'fx-run green';
      d.style.left = rnd(2, 96) + '%';
      d.style.width = rnd(12, 30) + 'px';
      d.style.setProperty('--len', rnd(30, 80) + 'vh');
      d.style.animationDelay = rnd(0.2, 1) + 's';
      box.appendChild(d);
    }
  }

  function gold(box) {
    for (let i = 0; i < 24; i++) {
      const r = document.createElement('div');
      r.className = 'fx-ray';
      r.style.transform = 'rotate(' + (i * 15) + 'deg)';
      box.appendChild(r);
    }
  }

  window.playTrio = function (num, who, done) {
    const fx = document.getElementById('fx');
    const c = window.CARDS[num - 1];
    const th = THEME[num];
    fx.innerHTML = '';
    fx.style.setProperty('--a', c.a);
    fx.style.setProperty('--b', c.b);
    fx.classList.remove('hidden');
    fx.classList.add('on');
    document.body.classList.add('shake');

    const box = document.createElement('div');
    box.className = 'fx-box';
    fx.appendChild(box);
    if (th.special === 'gold') gold(box);
    particles(box, th.emo, 34);

    const hero = document.createElement('div');
    hero.className = 'fx-hero';
    hero.innerHTML = '<div class="fx-card">' + window.artSvg(num) + '<div class="fx-num">' + num + '</div></div>' +
      '<div class="fx-title">' + th.title + '</div><div class="fx-who">' + who + ' fait un trio de ' + num + '</div>';
    fx.appendChild(hero);

    if (th.special === 'splash') splash(fx);
    if (th.special === 'slime') slime(fx);
    if (navigator.vibrate) navigator.vibrate([80, 40, 160, 40, 80]);
    setTimeout(() => document.body.classList.remove('shake'), 700);

    let finished = false;
    const end = () => {
      if (finished) return;
      finished = true;
      fx.classList.remove('on');
      fx.classList.add('hidden');
      fx.innerHTML = '';
      done && done();
    };
    fx.onclick = end;
    setTimeout(end, 3300);
  };
})();
