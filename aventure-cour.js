/* Mode Aventure : « La Cour des Rives » (se débarrasser de ses cartes, les rangs restent d'une manche à l'autre). Le moteur est séparé de l'écran. */
(function () {
  /* players : [{name, lvl, team}] ; le joueur 0 est l'humain. opts : {goal (points pour gagner), max (manches), first} */
  function Engine(players, opts, rnd) {
    opts = opts || {}; rnd = rnd || Math.random;
    const N = players.length, team = (i) => (players[i].team != null ? players[i].team : 'p' + i);
    const g = { players, goal: opts.goal || (N - 1) * 3, max: opts.max || 6, pts: players.map(() => 0), hands: [], pile: null, passed: [], out: [], turn: 0, lead: 0, round: 0, over: null, winner: null, rank: null, gift: null, rev: false, decree: false };
    const sort = (h) => h.sort((a, b) => a.num - b.num || a.id - b.id);
    /* force d'une valeur : à l'envers pendant une Révolution */
    g.power = (n) => (g.rev ? 13 - n : n);
    g.score = (t) => players.reduce((s, p, i) => s + (team(i) === t ? g.pts[i] : 0), 0);
    g.deal = () => {
      g.round++; g.over = null; g.gift = null; g.pile = null; g.out = []; g.rev = false;
      const deck = [];
      for (let n = 1; n <= 12; n++) for (let k = 0; k < 3; k++) deck.push({ id: n * 10 + k, num: n });
      for (let i = deck.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; const t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
      const per = Math.min(Math.floor(36 / N), 10);
      g.hands = players.map((p, i) => sort(deck.slice(i * per, (i + 1) * per)));
      g.passed = players.map(() => false);
      if (g.rank) {
        /* le dernier de la Cour offre sa plus forte carte au Président, qui lui rend sa plus faible */
        const top = g.rank[0], low = g.rank[N - 1], a = g.hands[low].pop(), b = g.hands[top].shift();
        g.hands[top].push(a); g.hands[low].push(b); sort(g.hands[top]); sort(g.hands[low]);
        g.gift = { top, low, up: a, down: b };
        g.decree = true; g.turn = top;
      } else { g.decree = false; g.turn = opts.first != null ? opts.first : rnd() * N | 0; }
      g.lead = g.turn;
    };
    /* le Président choisit le décret avant le premier pli */
    g.decide = (i, rev) => { if (!g.decree || i !== g.turn || g.winner != null) return null; g.decree = false; g.rev = !!rev; return { decree: g.rev }; };
    /* les groupes jouables : [{num, count}] */
    g.moves = (i) => {
      const by = {}; g.hands[i].forEach((c) => { by[c.num] = (by[c.num] || 0) + 1; });
      const res = [];
      Object.keys(by).forEach((k) => {
        const n = +k;
        if (g.pile) { if (by[k] >= g.pile.count && g.power(n) > g.power(g.pile.num)) res.push({ num: n, count: g.pile.count }); }
        else for (let c = 1; c <= by[k]; c++) res.push({ num: n, count: c });
      });
      return res.sort((a, b) => g.power(a.num) - g.power(b.num) || a.count - b.count);
    };
    const active = (i) => !g.out.includes(i);
    const clearPile = (starter) => { g.pile = null; g.passed = players.map(() => false); let i = starter; while (!active(i)) i = (i + 1) % N; g.turn = i; g.lead = i; };
    const close = () => {
      const rest = players.map((p, i) => i).filter(active).sort((a, b) => g.hands[a].length - g.hands[b].length);
      const rank = g.out.concat(rest), gain = players.map(() => 0);
      rank.forEach((i, k) => { gain[i] = N - 1 - k; g.pts[i] += gain[i]; });
      g.rank = rank; g.over = { rank, gain };
      const teams = Array.from(new Set(players.map((p, i) => team(i)))).sort((a, b) => g.score(b) - g.score(a));
      const top = g.score(teams[0]), clear = teams.length < 2 || g.score(teams[1]) < top;
      if ((top >= g.goal && clear) || g.round >= g.max) {
        /* égalité au dernier tour : le mieux classé de la manche départage */
        const best = rank.find((i) => g.score(team(i)) === top);
        g.winner = best;
      }
    };
    const advance = () => {
      let i = g.turn;
      for (let k = 0; k < N; k++) {
        i = (i + 1) % N;
        if (g.pile && i === g.pile.by) { clearPile(i); return true; }
        if (active(i) && !(g.pile && g.passed[i])) { g.turn = i; return false; }
      }
      clearPile(g.pile ? g.pile.by : g.turn); return true;
    };
    /* what : {num, count} pour poser, 'pass' pour passer */
    g.act = (i, what) => {
      if (g.winner != null || g.over || g.decree || i !== g.turn) return null;
      if (what === 'pass') { if (!g.pile) return null; g.passed[i] = true; return { pass: 1, cleared: advance() }; }
      if (!what || !g.moves(i).some((m) => m.num === what.num && m.count === what.count)) return null;
      const cards = g.hands[i].filter((c) => c.num === what.num).slice(0, what.count);
      g.hands[i] = g.hands[i].filter((c) => !cards.includes(c));
      g.pile = { num: what.num, count: what.count, by: i, cards };
      const done = !g.hands[i].length;
      if (done) g.out.push(i);
      if (g.out.length >= N - 1) { close(); return { cards, out: done }; }
      /* la plus forte valeur ferme le pli : la main reste au joueur */
      const closes = g.power(what.num) === 12;
      let cleared = false;
      if (closes) { clearPile(i); cleared = true; } else cleared = advance();
      return { cards, out: done, closes, cleared };
    };
    g.won = (i) => g.winner != null && team(g.winner) === team(i);
    g.deal();
    return g;
  }

  /* le robot ne voit que son jeu, le pli et le nombre de cartes des autres : il ne triche pas */
  function botAction(g, i, rnd) {
    rnd = rnd || Math.random;
    const lvl = g.players[i].lvl, hard = lvl === 'hard' || lvl === 'expert', med = lvl === 'medium';
    if (g.decree) { const mean = g.hands[i].reduce((s, c) => s + c.num, 0) / g.hands[i].length; return { decree: lvl === 'novice' ? rnd() < .5 : mean < 6.2 }; }
    const moves = g.moves(i);
    if (!moves.length) return { what: 'pass' };
    const by = {}; g.hands[i].forEach((c) => { by[c.num] = (by[c.num] || 0) + 1; });
    const sloppy = lvl === 'novice' ? .55 : lvl === 'easy' ? .3 : med ? .12 : .03;
    if (rnd() < sloppy) { if (g.pile && rnd() < .5) return { what: 'pass' }; return { what: moves[rnd() * moves.length | 0] }; }
    const whole = moves.filter((m) => m.count === by[m.num]);
    const finish = moves.find((m) => m.count === g.hands[i].length);
    if (finish) return { what: finish };
    if (!g.pile) return { what: whole[0] || moves[0] };
    const pick = whole[0] || moves[0];
    /* garder ses cartes fortes tant que personne n'est près de finir */
    const danger = g.hands.some((h, j) => j !== i && h.length && h.length <= 3);
    if ((hard || med) && !danger && g.power(pick.num) >= 11 && g.hands[i].length > 4) return { what: 'pass' };
    if (hard && pick.count < by[pick.num] && !danger && g.hands[i].length > 5) return { what: 'pass' };
    return { what: pick };
  }

  /* ---------- Écran ---------- */
  let T = null;
  function stop() { if (!T) return; T.timers.forEach(clearTimeout); T.box.remove(); T = null; }
  const TITLE = (k, n) => (k === 0 ? '👑 Président' : k === n - 1 ? '🧹 Dernier' : k === 1 ? '🎩 Conseiller' : '📜 Courtisan');
  /* cfg : {players:[{name,lvl,team,face}], opts, title, card(num,w), back(w), ev(name), end(won), quit()} */
  function start(cfg) {
    stop();
    const g = Engine(cfg.players, cfg.opts);
    const box = document.createElement('div'); box.id = 'av-cap'; box.className = 'av-cour';
    box.innerHTML = '<div class="pl-head"><button type="button" class="quit" data-q aria-label="Quitter">✕</button><div class="pl-target" aria-live="polite"></div></div><div class="pl-opps"></div><div class="pl-mid"><div class="co-pile"></div><p class="pl-msg" role="status"></p></div><div class="pl-me"></div><div class="pl-hand co-hand"></div><div class="pl-acts co-acts"></div><div class="pl-show hidden"></div>';
    document.body.appendChild(box);
    T = { g, box, cfg, timers: [], msg: '', busy: false, sel: null };
    const q = (s) => box.querySelector(s);
    const later = (f, ms) => T.timers.push(setTimeout(f, ms));
    const role = (i) => (g.rank ? TITLE(g.rank.indexOf(i), g.players.length).split(' ')[0] : '');
    const allied = (i) => cfg.players[i].team != null && cfg.players[i].team === cfg.players[0].team;
    const tag = (i) => (g.out.includes(i) ? '🏁 sorti' : g.passed[i] ? 'passe' : '');
    const draw = () => {
      const me = g.turn === 0 && !T.busy && !g.over && g.winner == null;
      q('.pl-target').innerHTML = '<small>' + (cfg.title || 'La Cour des Rives') + ' · manche ' + g.round + '/' + g.max + '</small><b>' + (g.rev ? '🔄 Révolution' : '⬆️ plus fort') + '</b><small>premier à ' + g.goal + ' points' + (g.rev ? ' · le 1 est le plus fort' : ' · le 12 ferme le pli') + '</small>';
      q('.pl-opps').innerHTML = g.players.slice(1).map((p, k) => { const i = k + 1; return '<div class="pl-p' + (g.turn === i && !g.over ? ' on' : '') + (g.passed[i] ? ' out' : '') + '">' + cfg.players[i].face + '<small>' + role(i) + (allied(i) ? '🤝 ' : ' ') + p.name + '</small><em>🏅 ' + g.pts[i] + ' · 🂠 ' + g.hands[i].length + '</em><u>' + tag(i) + '</u></div>'; }).join('');
      q('.co-pile').innerHTML = g.pile ? '<small>' + (g.pile.by ? g.players[g.pile.by].name : 'Toi') + ' · ' + ['', 'seule', 'paire', 'trio'][g.pile.count] + '</small><span>' + g.pile.cards.map((c) => cfg.card(c.num, 62)).join('') + '</span>' : '<small>Pli vide : ' + (g.turn ? g.players[g.turn].name + ' ouvre' : 'à toi d\'ouvrir') + '</small><span></span>';
      q('.pl-msg').textContent = T.msg;
      q('.pl-me').innerHTML = (me ? '<b>À toi !</b> ' : '') + role(0) + ' 🏅 ' + (cfg.players[0].team != null ? g.score(cfg.players[0].team) + ' (équipe)' : g.pts[0]) + ' ' + tag(0);
      const h = g.hands[0], can = me && !g.decree ? g.moves(0) : [];
      const w = Math.max(30, Math.min(54, Math.floor((box.clientWidth - 30) / Math.max(5, Math.min(h.length, 8))) - 4));
      q('.co-hand').innerHTML = h.map((c) => { const ok = can.some((m) => m.num === c.num), on = T.sel && T.sel.num === c.num && h.filter((d) => d.num === c.num).indexOf(c) < T.sel.count; return '<button type="button" data-n="' + c.num + '" class="' + (on ? 'sel' : '') + '"' + (ok ? '' : ' disabled') + ' aria-label="Carte ' + c.num + '">' + cfg.card(c.num, w) + '</button>'; }).join('');
      q('.co-acts').innerHTML = g.decree && g.turn === 0 && !g.over
        ? '<button type="button" class="big ghost small" data-d="0">⬆️ Ordre normal</button><button type="button" class="big neon small" data-d="1">🔄 Révolution</button>'
        : '<button type="button" class="big ghost small" data-pass' + (me && g.pile ? '' : ' disabled') + '>✋ Passer</button><button type="button" class="big neon small" data-play' + (me && T.sel ? '' : ' disabled') + '>' + (T.sel ? 'Poser ' + T.sel.count + ' × ' + T.sel.num : 'Choisis une carte') + '</button>';
    };
    const reveal = () => {
      T.busy = true;
      const r = g.over, show = q('.pl-show');
      show.innerHTML = '<h3>La Cour se range</h3><div>' + r.rank.map((i, k) => '<div class="pl-row ' + (k === 0 ? 'ok' : '') + '"><b>' + (i ? g.players[i].name : 'Toi') + '</b><span>' + TITLE(k, g.players.length) + '</span><em>+' + r.gain[i] + ' · ' + g.pts[i] + '</em></div>').join('') + '</div><button type="button" class="big neon small" data-next>' + (g.winner != null ? 'Voir le résultat' : 'Manche suivante') + '</button>';
      show.classList.remove('hidden');
      /* finir dernier compte comme un raté (Sceau de Mémoire) */
      if (r.rank[0] === 0) cfg.ev('president'); if (r.rank[g.players.length - 1] === 0) cfg.ev('wrong');
    };
    const apply = (i, what) => {
      const r = g.act(i, what); if (!r) return;
      const n = i ? g.players[i].name : 'Tu';
      T.sel = null;
      if (r.pass) T.msg = i ? n + ' passe.' : 'Tu passes.';
      else T.msg = (i ? n + ' pose ' : 'Tu poses ') + what.count + ' × ' + what.num + (r.out ? (i ? ' et sort !' : ' et sors !') : r.closes ? ' : le pli est fermé.' : '.');
      if (r.pass && r.cleared) T.msg += ' Nouveau pli.';
      if (i === 0) { cfg.ev('turn'); if (r.closes) cfg.ev('closes'); if (what !== 'pass' && what.count === 3) cfg.ev('triple'); }
      next();
    };
    const next = () => {
      draw();
      if (g.over) { T.busy = true; later(reveal, 1200); return; }
      if (g.turn === 0) { if (!g.decree && g.pile && !g.moves(0).length) { T.msg += ' Rien pour monter : tu passes.'; draw(); T.busy = true; later(() => { T.busy = false; apply(0, 'pass'); }, 1100); } return; }
      const i = g.turn;
      later(() => {
        const a = botAction(g, i);
        if (g.decree) { g.decide(i, a.decree); T.msg = g.players[i].name + (a.decree ? ' décrète la Révolution !' : ' garde l\'ordre normal.'); next(); return; }
        apply(i, a.what);
      }, 1000 + Math.random() * 500);
    };
    box.addEventListener('click', (e) => {
      if (!T) return;
      const quit = e.target.closest('[data-q]');
      if (quit) { if (!quit.classList.contains('arm')) { quit.classList.add('arm'); quit.textContent = 'Quitter ?'; later(() => { quit.classList.remove('arm'); quit.textContent = '✕'; }, 2500); return; } stop(); cfg.quit(); return; }
      if (e.target.closest('[data-next]')) {
        q('.pl-show').classList.add('hidden');
        if (g.winner != null) { const won = g.won(0); stop(); cfg.end(won); return; }
        g.deal(); T.busy = false; T.sel = null;
        const f = g.gift, nm = (i) => (i ? g.players[i].name : 'toi');
        T.msg = f ? (f.low ? g.players[f.low].name + ' offre' : 'Tu offres') + ' un ' + f.up.num + ' à ' + nm(f.top) + (f.low ? ' et reçoit un ' : ' et reçois un ') + f.down.num + '.' : '';
        next(); return;
      }
      if (T.busy || g.over || g.turn !== 0) return;
      const d = e.target.closest('[data-d]');
      if (d) { g.decide(0, d.dataset.d === '1'); if (g.rev) cfg.ev('revolution'); T.msg = g.rev ? 'Tu décrètes la Révolution : le 1 devient le plus fort.' : 'Ordre normal.'; next(); return; }
      const c = e.target.closest('[data-n]');
      if (c) {
        const num = +c.dataset.n, opts = g.moves(0).filter((m) => m.num === num).map((m) => m.count);
        if (!opts.length) return;
        const max = Math.max.apply(null, opts);
        /* un toucher prend tout le groupe, les suivants en retirent une carte à la fois */
        const count = T.sel && T.sel.num === num ? (opts.filter((x) => x < T.sel.count).pop() || max) : max;
        T.sel = { num, count }; draw(); return;
      }
      if (e.target.closest('[data-play]') && T.sel) apply(0, T.sel);
      else if (e.target.closest('[data-pass]')) apply(0, 'pass');
    });
    T.msg = 'Vide ta main le premier. Pose plus fort, avec le même nombre de cartes, ou passe.';
    next();
  }
  window.TPCour = { Engine, botAction, start, stop, get game() { return T && T.g; } };
})();
