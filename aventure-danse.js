/* Mode Aventure : « La Choré » (hors-séries). Reproduire une suite de 4 pads qui s'allonge. Le moteur est séparé de l'écran. */
(function () {
  const CHANCE = { novice: [.24, .14], easy: [.13, .11], medium: [.08, .085], hard: [.04, .06], expert: [.02, .04] };

  /* players : [{name, lvl}] ; le joueur 0 est l'humain. opts : {lives, start (pas au départ)} */
  function Engine(players, opts, rnd) {
    opts = opts || {}; rnd = rnd || Math.random;
    const N = players.length, lives = opts.lives || 3;
    const g = { players, seq: [], lives: players.map(() => lives), max: lives, turn: opts.first || 0, wave: 0, step: 0, winner: null };
    const add = () => { g.seq.push(rnd() * 4 | 0); };
    for (let i = 0; i < (opts.start || 3); i++) add();
    const alive = () => g.lives.map((v, i) => (v > 0 ? i : -1)).filter((i) => i >= 0);
    const first = g.turn;
    /* fin du tour : le suivant joue ; quand la table a fait un tour complet, la choré gagne un pas */
    const advance = () => {
      const a = alive();
      if (a.length === 1) { g.winner = a[0]; return; }
      let i = g.turn, wrapped = false;
      do { i = (i + 1) % N; if (i === first) wrapped = true; } while (g.lives[i] <= 0);
      g.turn = i; g.step = 0;
      if (wrapped) { g.wave++; add(); }
    };
    const fail = () => { g.lives[g.turn]--; advance(); };
    /* un pas de l'humain ou d'un robot : renvoie 'ok' (continue), 'done' (choré réussie) ou 'miss' */
    g.tap = (i, pad) => {
      if (g.winner != null || i !== g.turn) return null;
      if (pad !== g.seq[g.step]) { fail(); return 'miss'; }
      g.step++;
      if (g.step >= g.seq.length) { advance(); return 'done'; }
      return 'ok';
    };
    return g;
  }
  /* le pas où le robot se trompe (-1 : il réussit) : plus la choré est longue, plus il risque */
  function botMiss(g, i, rnd) {
    rnd = rnd || Math.random;
    const c = CHANCE[g.players[i].lvl] || CHANCE.easy, n = g.seq.length;
    const p = Math.min(.92, c[0] + c[1] * Math.max(0, n - 3));
    return rnd() < p ? 1 + (rnd() * (n - 1) | 0) : -1;
  }

  /* ---------- Écran ---------- */
  let T = null, ac = null;
  const NOTE = [262, 330, 392, 523];
  function beep(k, long) {
    try {
      if (window.TPMusic && TPMusic.muted) return;
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      if (!ac) ac = new C(); if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime, o = ac.createOscillator(), v = ac.createGain();
      o.type = k < 0 ? 'sawtooth' : 'square'; o.frequency.setValueAtTime(k < 0 ? 98 : NOTE[k], t);
      v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(.07, t + .01); v.gain.exponentialRampToValueAtTime(.0001, t + (long || .22));
      o.connect(v); v.connect(ac.destination); o.start(t); o.stop(t + (long || .22) + .02);
    } catch (e) {}
  }
  function stop() { if (!T) return; T.timers.forEach(clearTimeout); T.box.remove(); T = null; }
  /* cfg : {players:[{name,lvl,face}], opts, title, pads:[[icône, mot]×4], skin, ev(name, n), end(won), quit()} */
  function start(cfg) {
    stop();
    const g = Engine(cfg.players, cfg.opts);
    const box = document.createElement('div'); box.id = 'av-dance'; box.className = cfg.skin || '';
    box.innerHTML = '<div class="dn-head"><button type="button" class="quit" data-q aria-label="Quitter">✕</button><div class="dn-title" aria-live="polite"></div></div><div class="dn-floor"></div><p class="dn-msg" role="status"></p><div class="dn-dots" aria-hidden="true"></div><div class="dn-pads">' + cfg.pads.map((p, k) => '<button type="button" class="p' + k + '" data-pad="' + k + '"><i>' + p[0] + '</i><b translate="no">' + p[1] + '</b></button>').join('') + '</div><button type="button" class="big ghost small" data-again></button>';
    document.body.appendChild(box);
    T = { g, box, cfg, timers: [], msg: '', input: false, again: true };
    const q = (s) => box.querySelector(s);
    const later = (f, ms) => T.timers.push(setTimeout(f, ms));
    const draw = () => {
      q('.dn-title').innerHTML = '<small>' + cfg.title + '</small><b>' + g.seq.length + ' pas</b>';
      q('.dn-floor').innerHTML = g.players.map((p, i) => '<div class="dn-p' + (g.turn === i && g.winner == null ? ' on' : '') + (g.lives[i] <= 0 ? ' out' : '') + '">' + cfg.players[i].face + '<small>' + (i ? p.name : 'Toi') + '</small><em>' + '❤️'.repeat(Math.max(0, g.lives[i])) + '🖤'.repeat(g.max - Math.max(0, g.lives[i])) + '</em></div>').join('');
      q('.dn-msg').textContent = T.msg;
      q('.dn-dots').innerHTML = g.seq.map((x, k) => '<i class="' + (k < g.step ? 'on' : '') + '"></i>').join('');
      box.querySelectorAll('[data-pad]').forEach((b) => { b.disabled = !T.input; });
      q('[data-again]').textContent = T.again ? '👀 Revoir la choré (1 fois)' : '👀 Déjà revue';
      q('[data-again]').disabled = !T.input || !T.again;
    };
    const light = (k, ms) => { const b = box.querySelector('[data-pad="' + k + '"]'); b.classList.add('lit'); beep(k); later(() => b.classList.remove('lit'), ms); };
    const show = (gap, then) => { g.seq.forEach((k, n) => later(() => light(k, gap * .65), n * gap)); later(then, g.seq.length * gap + 150); };
    const finish = () => { const won = g.winner === 0; stop(); cfg.end(won); };
    const next = () => {
      T.input = false;
      if (g.winner != null) { T.msg = g.winner === 0 ? 'La piste est à toi !' : g.players[g.winner].name + ' garde la piste.'; draw(); later(finish, 1500); return; }
      const i = g.turn;
      if (!i) {
        T.msg = 'Regarde bien…'; draw();
        later(() => show(560, () => { T.input = true; T.msg = 'À toi ! Refais les ' + g.seq.length + ' pas.'; cfg.ev('turn'); draw(); }), 700);
        return;
      }
      T.msg = g.players[i].name + ' danse…'; draw();
      const miss = botMiss(g, i), gap = 330, n = miss < 0 ? g.seq.length : miss;
      for (let k = 0; k < n; k++) later(() => { g.tap(i, g.seq[g.step]); if (g.turn === i && g.winner == null) { light(g.seq[g.step - 1], 220); draw(); } else { beep(g.seq[g.seq.length - 1] || 0); } }, 600 + k * gap);
      later(() => {
        if (miss >= 0) { const len = g.seq.length; g.tap(i, (g.seq[g.step] + 1) % 4); beep(-1, .4); T.msg = g.players[i].name + ' s\'emmêle au pas ' + (miss + 1) + ' sur ' + len + ' !'; } else T.msg = g.players[i].name + ' réussit.';
        draw(); later(next, 1100);
      }, 600 + n * gap + 150);
    };
    box.addEventListener('click', (e) => {
      if (!T) return;
      const quit = e.target.closest('[data-q]');
      if (quit) { if (!quit.classList.contains('arm')) { quit.classList.add('arm'); quit.textContent = 'Quitter ?'; later(() => { quit.classList.remove('arm'); quit.textContent = '✕'; }, 2500); return; } stop(); cfg.quit(); return; }
      if (!T.input || g.turn !== 0) return;
      if (e.target.closest('[data-again]')) { if (!T.again) return; T.again = false; T.input = false; g.step = 0; T.msg = 'Encore une fois…'; draw(); later(() => show(560, () => { T.input = true; T.msg = 'À toi !'; draw(); }), 400); return; }
      const b = e.target.closest('[data-pad]'); if (!b) return;
      const k = +b.dataset.pad, len = g.seq.length, r = g.tap(0, k);
      if (r === 'miss') { beep(-1, .4); cfg.ev('wrong'); T.msg = 'Faux pas ! Une vie en moins.'; T.input = false; draw(); later(next, 1100); return; }
      light(k, 220);
      if (r === 'done') { cfg.ev('done', len); T.msg = 'Choré réussie !'; T.input = false; draw(); later(next, 900); return; }
      draw();
    });
    next();
  }
  window.TPDanse = { Engine, botMiss, start, stop, get game() { return T && T.g; }, get ready() { return !!(T && T.input); } };
})();
