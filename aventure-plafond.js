/* Mode Aventure : « Le Plafond » (approcher un nombre sans le dépasser, avec les cartes Trio). Le moteur est séparé de l'écran. */
(function () {
  const sum = (h) => h.reduce((t, c) => t + c.num, 0);
  const gold = (h) => h.some((c) => h.filter((d) => d.num === c.num).length >= 3);

  /* players : [{name, lvl, team}] ; le joueur 0 est l'humain. opts : {goal (points pour gagner), max (manches), edge (points d'avance des adversaires)} */
  function Engine(players, opts, rnd) {
    opts = opts || {}; rnd = rnd || Math.random;
    const N = players.length, team = (i) => (players[i].team != null ? players[i].team : 'p' + i);
    const g = { players, team, goal: opts.goal || 5, max: opts.max || 12, pts: players.map(() => 0), hands: [], market: [], deck: [], target: 21, turn: 0, round: 0, stand: [], bust: [], erased: [], winner: null, over: null };
    const draw = () => {
      if (!g.deck.length) {
        const used = new Set(g.market.concat.apply(g.market, g.hands).map((c) => c.id));
        for (let n = 1; n <= 12; n++) for (let k = 0; k < 3; k++) if (!used.has(n * 10 + k)) g.deck.push({ id: n * 10 + k, num: n });
        for (let i = g.deck.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; const t = g.deck[i]; g.deck[i] = g.deck[j]; g.deck[j] = t; }
      }
      return g.deck.pop();
    };
    g.score = (t) => players.reduce((s, p, i) => s + (team(i) === t ? g.pts[i] : 0), 0);
    g.total = (i) => (gold(g.hands[i]) ? g.target : sum(g.hands[i]));
    g.deal = () => {
      g.round++; g.over = null; g.deck = []; g.hands = []; g.market = [];
      g.target = 18 + (rnd() * 7 | 0);
      players.forEach(() => g.hands.push([]));
      g.hands.forEach((h) => h.push(draw()));
      for (let i = 0; i < 3; i++) g.market.push(draw());
      g.stand = players.map(() => false); g.bust = players.map(() => false); g.erased = players.map(() => false);
      g.turn = (g.round - 1 + (opts.first || 0)) % N;
    };
    const done = (i) => g.stand[i] || g.bust[i];
    const close = () => {
      const ok = players.map((p, i) => i).filter((i) => !g.bust[i]), best = ok.length ? Math.max.apply(null, ok.map((i) => g.total(i))) : 0;
      const won = ok.filter((i) => g.total(i) === best), gain = players.map(() => 0);
      const seen = new Set();
      won.forEach((i) => { if (seen.has(team(i))) return; seen.add(team(i)); gain[i] = gold(g.hands[i]) ? 3 : best === g.target ? 2 : 1; g.pts[i] += gain[i]; });
      g.over = { winners: won, gain, target: g.target };
      const teams = Array.from(new Set(players.map((p, i) => team(i)))).sort((a, b) => g.score(b) - g.score(a));
      const top = g.score(teams[0]), clear = teams.length < 2 || g.score(teams[1]) < top;
      if ((top >= g.goal && clear) || g.round >= g.max) { const mine = g.score(team(0)); g.winner = clear ? players.findIndex((p, i) => team(i) === teams[0]) : (mine === top ? players.findIndex((p, i) => team(i) !== team(0) && g.score(team(i)) === top) : players.findIndex((p, i) => team(i) === teams[0])); }
    };
    const advance = () => {
      if (players.every((p, i) => done(i))) { close(); return; }
      let i = g.turn; do { i = (i + 1) % N; } while (done(i)); g.turn = i;
    };
    /* what : 'deck' (carte inconnue), 0..2 (carte du marché), 'stand', 'erase' (le sable efface ta dernière carte, une fois par manche, puis tu joues encore) */
    g.act = (i, what) => {
      if (g.winner != null || g.over || i !== g.turn || done(i)) return null;
      const h = g.hands[i];
      if (what === 'erase') { if (g.erased[i] || h.length < 2) return null; g.erased[i] = true; return { erased: h.pop() }; }
      if (what === 'stand') { g.stand[i] = true; advance(); return { stand: 1 }; }
      let c;
      if (what === 'deck') c = draw(); else { if (!g.market[what]) return null; c = g.market[what]; g.market[what] = draw(); }
      h.push(c);
      const t = g.total(i);
      if (t > g.target) g.bust[i] = true; else if (t === g.target) g.stand[i] = true;
      advance(); return { card: c, bust: g.bust[i], exact: t === g.target, gold: gold(h) };
    };
    g.won = (i) => g.winner != null && team(g.winner) === team(i);
    g.deal();
    return g;
  }

  /* le robot voit son jeu, le marché et le nombre de cartes des autres : il ne triche pas */
  function botAction(g, i, rnd) {
    rnd = rnd || Math.random;
    const lvl = g.players[i].lvl, hard = lvl === 'hard' || lvl === 'expert', med = lvl === 'medium';
    const h = g.hands[i], need = g.target - g.total(i);
    let best = -1, bv = 0;
    g.market.forEach((c, k) => { const three = h.filter((d) => d.num === c.num).length >= 2; const v = three ? 99 : c.num <= need ? c.num : 0; if (v > bv) { bv = v; best = k; } });
    if (best >= 0 && (bv === 99 || bv === need)) return { what: best };
    const limit = hard ? 6 : med ? 6 + (rnd() < .3 ? 1 : 0) : lvl === 'novice' ? 3 + (rnd() * 8 | 0) : 4 + (rnd() * 6 | 0);
    if (best >= 0 && (hard || med) && need - bv <= 4) return { what: best };
    if (need >= limit) return { what: best >= 0 && bv >= 5 && rnd() < (lvl === 'novice' ? .3 : .6) ? best : 'deck' };
    return { what: 'stand' };
  }

  /* ---------- Écran ---------- */
  let T = null;
  function stop() { if (!T) return; T.timers.forEach(clearTimeout); T.box.remove(); T = null; }
  /* cfg : {players:[{name,lvl,team,face}], opts, card(num,w), back(w), ev(name), end(won), quit()} */
  function start(cfg) {
    stop();
    const g = Engine(cfg.players, cfg.opts);
    const box = document.createElement('div'); box.id = 'av-cap';
    box.innerHTML = '<div class="pl-head"><button type="button" class="quit" data-q aria-label="Quitter">✕</button><div class="pl-target" aria-live="polite"></div></div><div class="pl-opps"></div><div class="pl-mid"><div class="pl-market"></div><p class="pl-msg" role="status"></p></div><div class="pl-me"></div><div class="pl-hand"></div><div class="pl-acts"><button type="button" class="big ghost small" data-erase></button><button type="button" class="big ghost small" data-stand>✋ Je reste</button><button type="button" class="big neon small" data-deck>🂠 Piocher</button></div><div class="pl-show hidden"></div>';
    document.body.appendChild(box);
    T = { g, box, cfg, timers: [], msg: '', busy: false };
    const q = (s) => box.querySelector(s);
    const later = (f, ms) => T.timers.push(setTimeout(f, ms));
    const tag = (i) => (g.bust[i] ? '💥 dépassé' : g.stand[i] ? '✋ reste' : '');
    const allied = (i) => cfg.players[i].team != null && cfg.players[i].team === cfg.players[0].team;
    const draw = () => {
      const me = g.turn === 0 && !T.busy && !g.over && g.winner == null && !g.stand[0] && !g.bust[0];
      q('.pl-target').innerHTML = '<small>Manche ' + g.round + '/' + g.max + ' · plafond</small><b>' + g.target + '</b><small>premier à ' + g.goal + ' points</small>';
      q('.pl-opps').innerHTML = g.players.slice(1).map((p, k) => { const i = k + 1; return '<div class="pl-p' + (g.turn === i && !g.over ? ' on' : '') + (g.bust[i] ? ' out' : '') + '">' + cfg.players[i].face + '<small>' + (allied(i) ? '🤝 ' : '') + p.name + '</small><em>🏅 ' + g.pts[i] + '</em><span>' + g.hands[i].map((c, j) => (j ? cfg.card(c.num, 26) : cfg.back(26))).join('') + '</span><u>' + tag(i) + '</u></div>'; }).join('');
      q('.pl-market').innerHTML = g.market.map((c, k) => '<button type="button" data-m="' + k + '"' + (me ? '' : ' disabled') + ' aria-label="Prendre la carte ' + c.num + '">' + cfg.card(c.num, 62) + '</button>').join('');
      q('.pl-msg').textContent = T.msg;
      q('.pl-me').innerHTML = (me ? '<b>À toi !</b> ' : '') + 'Ton total : <strong class="' + (g.bust[0] ? 'ko' : g.total(0) === g.target ? 'ok' : '') + '">' + g.total(0) + '</strong> / ' + g.target + ' · 🏅 ' + (cfg.players[0].team != null ? g.score(g.team(0)) + ' (équipe)' : g.pts[0]) + ' ' + tag(0);
      const w = Math.max(40, Math.min(62, Math.floor((box.clientWidth - 24) / Math.max(5, g.hands[0].length)) - 4));
      q('.pl-hand').innerHTML = g.hands[0].map((c) => cfg.card(c.num, w)).join('');
      q('[data-erase]').textContent = g.erased[0] ? '🏜️ Utilisé' : '🏜️ Effacer';
      q('[data-erase]').disabled = !me || g.erased[0] || g.hands[0].length < 2;
      q('[data-stand]').disabled = !me; q('[data-deck]').disabled = !me;
    };
    const reveal = () => {
      T.busy = true;
      const r = g.over, show = q('.pl-show');
      show.innerHTML = '<h3>Plafond ' + r.target + ' : on retourne tout</h3><div>' + g.players.map((p, i) => '<div class="pl-row ' + (r.winners.includes(i) ? 'ok' : g.bust[i] ? 'ko' : '') + '"><b>' + (i ? p.name : 'Toi') + '</b><span>' + g.hands[i].map((c) => cfg.card(c.num, 30)).join('') + '</span><em>' + (g.bust[i] ? '💥' : g.total(i)) + (r.gain[i] ? ' · +' + r.gain[i] : '') + '</em></div>').join('') + '</div><button type="button" class="big neon small" data-next>' + (g.winner != null ? 'Voir le résultat' : 'Manche suivante') + '</button>';
      show.classList.remove('hidden');
      if (r.winners.includes(0) && g.total(0) === r.target) cfg.ev('exact');
    };
    const apply = (i, what) => {
      const r = g.act(i, what); if (!r) return;
      const n = i ? g.players[i].name : 'Tu';
      if (r.erased) T.msg = (i ? n + ' efface' : 'Le sable efface') + ' une carte.';
      else if (r.stand) T.msg = i ? n + ' reste.' : 'Tu restes.';
      else T.msg = (i ? n + ' prend' : 'Tu prends') + ' une carte' + (what === 'deck' ? ' de la pioche' : ' du marché (' + r.card.num + ')') + (r.gold ? ' : TRIO D\'OR !' : r.bust ? ' : dépassé !' : r.exact ? ' : pile au plafond !' : '.');
      if (i === 0) { if (!r.erased) cfg.ev('turn'); if (r.bust) cfg.ev('wrong'); if (r.gold) cfg.ev('gold'); }
      next();
    };
    const next = () => {
      draw();
      if (g.over) { later(reveal, 1100); T.busy = true; return; }
      if (g.turn === 0) return;
      const i = g.turn;
      later(() => apply(i, botAction(g, i).what), 1200 + Math.random() * 500);
    };
    box.addEventListener('click', (e) => {
      if (!T) return;
      const quit = e.target.closest('[data-q]');
      if (quit) { if (!quit.classList.contains('arm')) { quit.classList.add('arm'); quit.textContent = 'Quitter ?'; later(() => { quit.classList.remove('arm'); quit.textContent = '✕'; }, 2500); return; } stop(); cfg.quit(); return; }
      if (e.target.closest('[data-next]')) {
        q('.pl-show').classList.add('hidden');
        if (g.winner != null) { const won = g.won(0); stop(); cfg.end(won); return; }
        g.deal(); T.busy = false; T.msg = 'Nouveau plafond : ' + g.target + '.'; next(); return;
      }
      if (T.busy || g.over || g.turn !== 0) return;
      const m = e.target.closest('[data-m]');
      if (m) apply(0, +m.dataset.m);
      else if (e.target.closest('[data-deck]')) apply(0, 'deck');
      else if (e.target.closest('[data-stand]')) apply(0, 'stand');
      else if (e.target.closest('[data-erase]')) apply(0, 'erase');
    });
    T.msg = 'Approche ' + g.target + ' sans le dépasser. Ta carte cachée reste secrète.';
    next();
  }
  window.TPPlafond = { Engine, botAction, start, stop, get game() { return T && T.g; } };
})();
