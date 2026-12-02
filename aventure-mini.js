/* Mode Aventure : mini-défis bonus après une victoire (rapidité, mémoire, énigme, précision). 1 jeton si réussi, une fois par étape et par session. */
(function () {
  const RID = [
    ['Plus on en prend, plus on en laisse derrière soi. Qu\'est-ce que c\'est ?', ['Des pas', 'Des cartes', 'Des ombres'], 0],
    ['Je n\'ai ni voix ni oreilles, pourtant je répète tout. Qui suis-je ?', ['Un écho', 'Un perroquet', 'Un livre'], 0],
    ['Trois cartes identiques me font gagner. Quel est mon nom ?', ['Un trio', 'Une paire', 'Un carré'], 0],
    ['Je suis plus fort quand on me retourne, et tout le monde me cherche. Qui suis-je ?', ['Un 7', 'Un 1', 'Un 12'], 0],
    ['Plus il y a de feu, plus je deviens petite. Qui suis-je ?', ['Une bougie', 'Une braise', 'Une étoile'], 0],
    ['J\'ai des pages mais pas d\'ailes, je voyage sans bouger. Qui suis-je ?', ['Un livre', 'Un oiseau', 'Une carte'], 0],
    ['On me casse sans me toucher. Qu\'est-ce que c\'est ?', ['Un silence', 'Un miroir', 'Un oeuf'], 0],
    ['Je suis toujours devant toi mais on ne peut pas me voir. Qui suis-je ?', ['L\'avenir', 'Le vent', 'Un mur'], 0]
  ];
  const EM = ['🔥', '🌊', '🌿', '⭐', '🌙', '💎', '🍀', '⚡'];
  const shuf = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  let el = null, timers = [];
  const clear = () => { timers.forEach((t) => { clearTimeout(t); clearInterval(t); }); timers = []; };
  const at = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
  function shell(title, hint) {
    clear(); if (el) el.remove();
    el = document.createElement('div'); el.className = 'av-modal av-mini';
    el.innerHTML = '<div class="av-sheet"><h3></h3><p class="mh"></p><div class="mb"></div><p class="mr" aria-live="polite"></p></div>';
    el.querySelector('h3').textContent = title; el.querySelector('.mh').textContent = hint; document.body.appendChild(el); return el.querySelector('.mb');
  }
  function end(ok, cb, msg) {
    clear(); const r = el.querySelector('.mr'); r.textContent = (ok ? '✅ Réussi ! ' : '❌ Raté. ') + (msg || '');
    el.querySelector('.mb').style.pointerEvents = 'none';
    at(() => { el.remove(); el = null; cb(ok); }, 1400);
  }
  const GAMES = {
    rapide(cb) {
      const b = shell('⚡ Rapidité', 'Touche 6 cases allumées en 8 secondes.'); let n = 0, cur = -1;
      b.className = 'mb mg-grid'; b.innerHTML = Array.from({ length: 12 }, (_, i) => '<button type="button" data-i="' + i + '"></button>').join('');
      const light = () => { b.querySelectorAll('button').forEach((x) => x.classList.remove('on')); let k; do { k = Math.floor(Math.random() * 12); } while (k === cur); cur = k; b.children[k].classList.add('on'); };
      b.onclick = (e) => { const x = e.target.closest('button'); if (!x) return; if (+x.dataset.i === cur) { n++; if (n >= 6) end(true, cb, '6 sur 6.'); else light(); } };
      light(); at(() => { if (el && n < 6) end(false, cb, n + ' sur 6.'); }, 8000);
    },
    memoire(cb) {
      const b = shell('🧠 Mémoire', 'Retiens les 4 symboles, puis retrouve-les dans l\'ordre.'); const seq = shuf(EM).slice(0, 4); let k = 0;
      b.className = 'mb mg-mem'; b.innerHTML = '<div class="show">' + seq.join(' ') + '</div>';
      at(() => {
        b.innerHTML = '<div class="show">?</div><div class="mg-grid mg-4">' + shuf(EM).map((e) => '<button type="button">' + e + '</button>').join('') + '</div>';
        b.onclick = (ev) => { const x = ev.target.closest('button'); if (!x) return; if (x.textContent === seq[k]) { x.classList.add('on'); k++; b.querySelector('.show').textContent = seq.slice(0, k).join(' ') + ' ?'; if (k >= 4) end(true, cb, 'Bien vu.'); } else end(false, cb, 'C\'était ' + seq.join(' ') + '.'); };
      }, 2600);
    },
    enigme(cb) {
      const q = RID[Math.floor(Math.random() * RID.length)], b = shell('🔎 Énigme', q[0]), opts = shuf(q[1].map((t, i) => [t, i === q[2]]));
      b.className = 'mb mg-q'; b.innerHTML = opts.map((o, i) => '<button type="button" data-i="' + i + '">' + o[0] + '</button>').join('');
      b.onclick = (e) => { const x = e.target.closest('button'); if (!x) return; end(opts[+x.dataset.i][1], cb, 'La réponse : ' + q[1][q[2]] + '.'); };
    },
    precis(cb) {
      const b = shell('🎯 Précision', 'Touche quand le curseur est dans la zone verte. 3 fois de suite.'); let hit = 0, p = 0, dir = 1; const zone = 18;
      b.className = 'mb mg-bar'; b.innerHTML = '<div class="bar"><i class="zone"></i><i class="cur"></i></div><button type="button" class="big neon small">Stop</button><div class="mg-hits"></div>';
      const bar = b.querySelector('.bar'), cur = b.querySelector('.cur'), zn = b.querySelector('.zone'), hits = b.querySelector('.mg-hits');
      let z0 = 40; const place = () => { z0 = 10 + Math.random() * (80 - zone); zn.style.left = z0 + '%'; zn.style.width = zone + '%'; };
      place(); const tick = setInterval(() => { p += dir * (1.6 + hit * .5); if (p > 100) { p = 100; dir = -1; } if (p < 0) { p = 0; dir = 1; } cur.style.left = p + '%'; }, 16); timers.push(tick);
      b.querySelector('button').onclick = () => { if (p >= z0 && p <= z0 + zone) { hit++; hits.textContent = '🟢'.repeat(hit); if (hit >= 3) end(true, cb, '3 en plein centre.'); else place(); } else end(false, cb, 'Presque.'); };
      at(() => { if (el && hit < 3) end(false, cb, 'Trop lent.'); }, 15000);
    }
  };
  const done = new Set();
  window.TPMini = { done, play(id, cb) { const g = Object.keys(GAMES), k = g[Math.floor(Math.random() * g.length)]; GAMES[k]((ok) => { if (ok && !done.has(id)) { done.add(id); if (window.TPTr && TPTr.bonus) TPTr.bonus(1); } cb(ok); }); } };
})();
