/* Mode Aventure : « La Mise des Braves » (miser des braises, bluffer). Les braises n'existent que dans la partie : ce ne sont pas les jetons de la boutique. */
(function () {
  const NAMES = ['Rien', 'Paire', 'Suite', 'Double paire', 'Brelan'];
  /* meilleure combinaison de 2 à 5 cartes : [rang, départages…] */
  function rate(cards) {
    const by = {}; cards.forEach((c) => { by[c.num] = (by[c.num] || 0) + 1; });
    const nums = Object.keys(by).map(Number).sort((a, b) => b - a), all = cards.map((c) => c.num).sort((a, b) => b - a);
    const three = nums.find((n) => by[n] >= 3); if (three != null) return [4, three].concat(all);
    const pairs = nums.filter((n) => by[n] === 2);
    if (pairs.length >= 2) return [3, pairs[0], pairs[1]].concat(all);
    const run = nums.find((n) => by[n - 1] && by[n - 2]); if (run != null) return [2, run].concat(all);
    if (pairs.length) return [1, pairs[0]].concat(all);
    return [0].concat(all);
  }
  const cmp = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = (a[i] || 0) - (b[i] || 0); if (d) return d; } return 0; };

  /* players : [{name, lvl, team}] ; le joueur 0 est l'humain. opts : {chips (braises de départ), max (manches), raise, first} */
  function Engine(players, opts, rnd) {
    opts = opts || {}; rnd = rnd || Math.random;
    const N = players.length, STEP = opts.raise || 3;
    const g = { players, chips: players.map(() => opts.chips || 20), max: opts.max || 8, round: 0, hands: [], board: [], deck: [], shown: 0, pot: 0, bet: 0, paid: [], folded: [], acted: [], raises: 0, turn: 0, dealer: opts.first != null ? opts.first - 1 : (rnd() * N | 0), over: null, winner: null };
    /* avance de départ du joueur sur les tables à plusieurs */
    g.chips[0] += opts.bonus || 0;
    const alive = (i) => g.hands[i] && g.hands[i].length > 0;
    const inHand = () => players.map((p, i) => i).filter((i) => alive(i) && !g.folded[i]);
    const pay = (i, n) => { const x = Math.min(n, g.chips[i]); g.chips[i] -= x; g.paid[i] += x; g.pot += x; return x; };
    g.public = () => g.board.slice(0, g.shown);
    g.toCall = (i) => Math.max(0, g.bet - (g.street[i] || 0));
    /* la relance est limitée pour que chacun puisse toujours suivre */
    g.raiseBy = () => { const low = Math.min.apply(null, inHand().map((i) => g.chips[i] - g.toCall(i))); return g.raises >= 2 ? 0 : Math.max(0, Math.min(STEP, low)); };
    const openStreet = () => { g.bet = 0; g.street = players.map(() => 0); g.acted = players.map(() => false); g.raises = 0; };
    g.deal = () => {
      g.round++; g.over = null; g.pot = 0;
      const deck = [];
      for (let n = 1; n <= 12; n++) for (let k = 0; k < 3; k++) deck.push({ id: n * 10 + k, num: n });
      for (let i = deck.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; const t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
      g.hands = players.map((p, i) => (g.chips[i] > 0 ? [deck.pop(), deck.pop()] : []));
      g.board = [deck.pop(), deck.pop(), deck.pop()]; g.shown = 1;
      g.folded = players.map(() => false); g.paid = players.map(() => 0);
      openStreet();
      players.forEach((p, i) => { if (alive(i)) pay(i, 1); });
      do { g.dealer = (g.dealer + 1 + N) % N; } while (!alive(g.dealer));
      g.turn = g.dealer;
      /* un joueur à sec après la mise de départ ne parle plus */
      if (!g.chips[g.turn]) { if (inHand().some((i) => g.chips[i] > 0)) advance(); else showdown(); }
    };
    function showdown() {
      const left = inHand(), full = left.length > 1;
      if (full) g.shown = 3;
      const rated = {}; left.forEach((i) => { rated[i] = rate(g.hands[i].concat(g.board)); });
      const best = left.slice().sort((a, b) => cmp(rated[b], rated[a]))[0];
      const winners = left.filter((i) => !full || cmp(rated[i], rated[best]) === 0), share = Math.floor(g.pot / winners.length);
      const gain = players.map(() => 0);
      winners.forEach((i, k) => { gain[i] = share + (k < g.pot - share * winners.length ? 1 : 0); g.chips[i] += gain[i]; });
      g.over = { winners, gain, full, names: players.map((p, i) => (full && rated[i] ? NAMES[rated[i][0]] : '')), pot: g.pot };
      g.pot = 0;
      const rich = players.map((p, i) => i).filter((i) => g.chips[i] > 0);
      if (g.chips[0] <= 0 || rich.length < 2 || g.round >= g.max) {
        const top = Math.max.apply(null, g.chips), lead = players.map((p, i) => i).filter((i) => g.chips[i] === top);
        /* à égalité à la dernière manche, il faut être seul devant : l'égalité ne suffit pas */
        g.winner = lead.length > 1 ? lead.find((i) => i !== 0) : lead[0];
      }
    }
    function advance() {
      const left = inHand();
      if (left.length < 2) { showdown(); return; }
      if (left.every((i) => (g.acted[i] || !g.chips[i]) && (!g.toCall(i) || !g.chips[i]))) {
        if (g.shown >= 3 || left.filter((i) => g.chips[i] > 0).length < 2) { showdown(); return; }
        g.shown++; openStreet();
        let i = g.dealer; while (!left.includes(i) || !g.chips[i]) i = (i + 1) % N; g.turn = i; return;
      }
      let i = g.turn; do { i = (i + 1) % N; } while (!left.includes(i) || !g.chips[i]); g.turn = i;
    }
    /* what : 'call' (suivre ou rester), 'raise' (miser ou relancer), 'fold' (se coucher) */
    g.act = (i, what) => {
      if (g.winner != null || g.over || i !== g.turn || !alive(i) || g.folded[i]) return null;
      const call = g.toCall(i);
      let r;
      if (what === 'fold') { g.folded[i] = true; r = { fold: 1 }; }
      else if (what === 'raise') { const by = g.raiseBy(); if (!by) return null; const n = pay(i, call + by); g.street[i] += n; g.bet = g.street[i]; g.raises++; g.acted = players.map(() => false); r = { raise: by, paid: n, first: g.raises === 1 }; }
      else { const n = pay(i, call); g.street[i] += n; r = { call: n }; }
      g.acted[i] = true; advance(); return r;
    };
    g.won = (i) => g.winner === i;
    g.deal();
    return g;
  }

  /* chance de gagner estimée en tirant au sort les cartes que le robot ne voit pas : il ne triche pas */
  function odds(g, i, tries, rnd) {
    const known = new Set(g.hands[i].concat(g.public()).map((c) => c.id)), rest = [];
    for (let n = 1; n <= 12; n++) for (let k = 0; k < 3; k++) if (!known.has(n * 10 + k)) rest.push({ id: n * 10 + k, num: n });
    const foes = g.players.map((p, j) => j).filter((j) => j !== i && g.hands[j].length && !g.folded[j]).length;
    let win = 0;
    for (let t = 0; t < tries; t++) {
      const d = rest.slice();
      const take = () => { const j = rnd() * d.length | 0; const c = d[j]; d[j] = d[d.length - 1]; d.pop(); return c; };
      const board = g.public(); while (board.length < 3) board.push(take());
      const mine = rate(g.hands[i].concat(board));
      let best = true, tie = 1;
      for (let f = 0; f < foes && best; f++) { const d2 = cmp(rate([take(), take()].concat(board)), mine); if (d2 > 0) best = false; else if (!d2) tie++; }
      if (best) win += 1 / tie;
    }
    return { p: win / tries, foes };
  }
  function botAction(g, i, rnd) {
    rnd = rnd || Math.random;
    const lvl = g.players[i].lvl, o = odds(g, i, lvl === 'novice' ? 30 : lvl === 'easy' ? 70 : 160, rnd);
    const edge = o.p * (o.foes + 1); /* 1 = main moyenne */
    const call = g.toCall(i), price = call ? call / (g.pot + call) : 0;
    const bluff = { novice: .04, easy: .07, medium: .1, hard: .13, expert: .15 }[lvl] || .07;
    const noise = (rnd() - .5) * (lvl === 'novice' ? .8 : lvl === 'easy' ? .45 : .2);
    if (g.raiseBy() && (edge + noise > 1.55 || (!call && rnd() < bluff))) return { what: 'raise' };
    if (!call) return { what: 'call' };
    const caller = lvl === 'novice' || lvl === 'easy' ? .75 : .95; /* les débutants suivent trop */
    if (o.p + noise * .2 < price * caller && rnd() > bluff) return { what: 'fold' };
    return { what: 'call' };
  }

  /* ---------- Écran ---------- */
  let T = null;
  function stop() { if (!T) return; T.timers.forEach(clearTimeout); T.box.remove(); T = null; }
  /* cfg : {players:[{name,lvl,team,face}], opts, title, card(num,w), back(w), ev(name), end(won), quit()} */
  function start(cfg) {
    stop();
    const g = Engine(cfg.players, cfg.opts);
    const box = document.createElement('div'); box.id = 'av-cap'; box.className = 'av-mise';
    box.innerHTML = '<div class="pl-head"><button type="button" class="quit" data-q aria-label="Quitter">✕</button><div class="pl-target" aria-live="polite"></div></div><div class="pl-opps"></div><div class="pl-mid"><div class="mi-board"></div><p class="pl-msg" role="status"></p><p class="mi-help">Brelan &gt; Double paire &gt; Suite de 3 &gt; Paire</p></div><div class="pl-me"></div><div class="pl-hand"></div><div class="pl-acts"><button type="button" class="big ghost small" data-fold>🏳️ Me coucher</button><button type="button" class="big ghost small" data-call></button><button type="button" class="big neon small" data-raise></button></div><div class="pl-show hidden"></div>';
    document.body.appendChild(box);
    T = { g, box, cfg, timers: [], msg: '', busy: false };
    const q = (s) => box.querySelector(s);
    const later = (f, ms) => T.timers.push(setTimeout(f, ms));
    const tag = (i) => (!g.hands[i].length ? '💨 ruiné' : g.folded[i] ? 'couché' : g.street[i] ? 'mise ' + g.street[i] : '');
    const draw = () => {
      const me = g.turn === 0 && !T.busy && !g.over && g.winner == null && !g.folded[0];
      q('.pl-target').innerHTML = '<small>' + (cfg.title || 'La Mise des Braves') + ' · manche ' + g.round + '/' + g.max + '</small><b>🔥 ' + (g.over ? g.over.pot : g.pot) + '</b><small>braises au milieu · finis seul en tête</small>';
      q('.pl-opps').innerHTML = g.players.slice(1).map((p, k) => { const i = k + 1; return '<div class="pl-p' + (g.turn === i && !g.over ? ' on' : '') + (g.folded[i] || !g.hands[i].length ? ' out' : '') + '">' + cfg.players[i].face + '<small>' + p.name + '</small><em>🔥 ' + g.chips[i] + '</em><span>' + g.hands[i].map(() => cfg.back(24)).join('') + '</span><u>' + tag(i) + '</u></div>'; }).join('');
      q('.mi-board').innerHTML = g.board.map((c, k) => (k < g.shown ? cfg.card(c.num, 58) : cfg.back(58))).join('');
      q('.pl-msg').textContent = T.msg;
      const mine = g.hands[0].length ? NAMES[rate(g.hands[0].concat(g.public()))[0]] : '';
      q('.pl-me').innerHTML = (me ? '<b>À toi !</b> ' : '') + 'Tu as <strong>' + (mine === 'Rien' ? 'rien' : mine) + '</strong> · 🔥 ' + g.chips[0] + (g.folded[0] ? ' · couché' : '');
      q('.pl-hand').innerHTML = g.hands[0].map((c) => cfg.card(c.num, 62)).join('');
      const call = g.over ? 0 : g.toCall(0), by = g.over ? 0 : g.raiseBy();
      q('[data-fold]').disabled = !me || !call;
      q('[data-call]').textContent = call ? '✅ Suivre ' + call : '✅ Rester';
      q('[data-call]').disabled = !me;
      q('[data-raise]').textContent = '🔥 ' + (call ? 'Relancer +' : 'Miser ') + (by || '');
      q('[data-raise]').disabled = !me || !by;
    };
    const reveal = () => {
      T.busy = true;
      const r = g.over, show = q('.pl-show');
      show.innerHTML = '<h3>' + (r.full ? 'On retourne tout' : 'Tout le monde s\'est couché') + '</h3>' + (r.full ? '<div class="mi-row">' + g.board.map((c) => cfg.card(c.num, 34)).join('') + '</div>' : '') + '<div>' + g.players.map((p, i) => (g.hands[i].length ? '<div class="pl-row ' + (r.winners.includes(i) ? 'ok' : g.folded[i] ? 'ko' : '') + '"><b>' + (i ? p.name : 'Toi') + '</b><span>' + (r.full && !g.folded[i] ? g.hands[i].map((c) => cfg.card(c.num, 30)).join('') + ' <small>' + r.names[i] + '</small>' : g.folded[i] ? '<small>couché</small>' : '<small>cartes gardées secrètes</small>') + '</span><em>' + (r.gain[i] ? '+' + r.gain[i] + ' · ' : '') + '🔥' + g.chips[i] + '</em></div>' : '')).join('') + '</div><button type="button" class="big neon small" data-next>' + (g.winner != null ? 'Voir le résultat' : 'Manche suivante') + '</button>';
      show.classList.remove('hidden');
      if (r.winners.includes(0)) {
        /* gagner sans montrer ses cartes avec une main faible : un vrai bluff */
        if (!r.full && T.raised && rate(g.hands[0].concat(g.public()))[0] === 0) cfg.ev('trompe');
        if (r.full && rate(g.hands[0].concat(g.board))[0] >= 2) cfg.ev('strong');
        if (r.pot >= 20) cfg.ev('bigpot');
      }
    };
    const apply = (i, what) => {
      const r = g.act(i, what); if (!r) return;
      const n = i ? g.players[i].name : 'Tu';
      if (r.fold) T.msg = i ? n + ' se couche.' : 'Tu te couches.';
      else if (r.raise) T.msg = (i ? n + (r.first ? ' mise ' : ' relance de ') : r.first ? 'Tu mises ' : 'Tu relances de ') + r.raise + '.';
      else T.msg = r.call ? (i ? n + ' suit.' : 'Tu suis.') : (i ? n + ' reste.' : 'Tu restes.');
      if (i === 0) { cfg.ev('turn'); if (r.raise) T.raised = true; }
      next();
    };
    const next = () => {
      draw();
      if (g.over) { T.busy = true; later(reveal, 1200); return; }
      if (g.turn === 0) return;
      const i = g.turn;
      later(() => apply(i, botAction(g, i).what), 1000 + Math.random() * 600);
    };
    box.addEventListener('click', (e) => {
      if (!T) return;
      const quit = e.target.closest('[data-q]');
      if (quit) { if (!quit.classList.contains('arm')) { quit.classList.add('arm'); quit.textContent = 'Quitter ?'; later(() => { quit.classList.remove('arm'); quit.textContent = '✕'; }, 2500); return; } stop(); cfg.quit(); return; }
      if (e.target.closest('[data-next]')) {
        q('.pl-show').classList.add('hidden');
        if (g.winner != null) { const won = g.won(0); stop(); cfg.end(won); return; }
        g.deal(); T.busy = false; T.raised = false; T.msg = 'Nouvelle manche : chacun pose 1 braise.'; next(); return;
      }
      if (T.busy || g.over || g.turn !== 0) return;
      if (e.target.closest('[data-call]')) apply(0, 'call');
      else if (e.target.closest('[data-raise]')) apply(0, 'raise');
      /* se coucher compte comme un raté (Sceau de Mémoire) */
      else if (e.target.closest('[data-fold]')) { cfg.ev('wrong'); apply(0, 'fold'); }
    });
    T.msg = 'Chacun a posé 1 braise. Tes 2 cartes sont secrètes, 3 cartes communes se dévoilent.';
    next();
  }
  window.TPMise = { Engine, botAction, rate, cmp, start, stop, get game() { return T && T.g; } };
})();
