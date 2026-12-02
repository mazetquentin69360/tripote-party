/* Mode Aventure : « Parole de Pirate » (jeu de menteur avec les cartes Trio). Le moteur est séparé de l'écran. */
(function () {
  const FAM = [['Petites', '1 à 4', 1, 4], ['Moyennes', '5 à 8', 5, 8], ['Grandes', '9 à 12', 9, 12]];
  const word = (f, k) => (k > 1 ? FAM[f][0] : FAM[f][0].slice(0, -1));
  const inFam = (n, f) => n >= FAM[f][2] && n <= FAM[f][3];

  /* players : [{id, name, lvl, team}] ; le joueur 0 est l'humain. opts : {deal, mine (cartes du joueur 0), max, first} */
  function Engine(players, opts, rnd) {
    opts = opts || {}; rnd = rnd || Math.random;
    const N = players.length, deck = [];
    for (let n = 1; n <= 12; n++) for (let k = 0; k < 3; k++) deck.push({ id: n * 10 + k, num: n });
    for (let i = deck.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; const t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
    const per = opts.deal || (N === 3 ? 8 : 7);
    const g = {
      players, hands: players.map((p, i) => deck.splice(0, i === 0 && opts.mine ? opts.mine : per).sort((a, b) => a.num - b.num)),
      pile: [], last: null, fam: rnd() * 3 | 0, turn: opts.first != null ? opts.first : rnd() * N | 0,
      plays: 0, max: opts.max || 80, winner: null, mine: players.map(() => []), log: []
    };
    const team = (i) => (players[i].team != null ? players[i].team : 'p' + i);
    g.team = team;
    const win = (i) => { g.winner = i; };
    /* le dernier joueur a vidé sa main : le suivant doit l'accuser ou le laisser gagner */
    g.pending = () => !!g.last && !g.hands[g.last.by].length;
    g.play = (i, ids) => {
      if (g.winner != null || i !== g.turn || g.pending() || !ids.length || ids.length > 3) return null;
      const cards = ids.map((id) => g.hands[i].find((c) => c.id === id)); if (cards.some((c) => !c)) return null;
      g.hands[i] = g.hands[i].filter((c) => !ids.includes(c.id));
      const passed = g.last;
      g.pile.push.apply(g.pile, cards); g.mine[i].push.apply(g.mine[i], cards);
      g.last = { by: i, cards, n: cards.length, lie: cards.some((c) => !inFam(c.num, g.fam)) }; g.log.push(g.last);
      g.plays++; g.turn = (i + 1) % N;
      /* limite de tours : le moins de cartes gagne */
      if (g.plays >= g.max && !g.pending()) { let b = 0; g.hands.forEach((h, k) => { if (h.length < g.hands[b].length) b = k; }); win(b); }
      return { passed };
    };
    g.letGo = (i) => { if (g.winner != null || i !== g.turn || !g.pending()) return false; win(g.last.by); return true; };
    /* joueurs qu'on peut accuser : tous ceux qui ont posé des cartes dans le pot (sauf soi et ses alliés) */
    g.targets = (i) => { if (g.pending()) return g.team(g.last.by) !== g.team(i) ? [g.last.by] : []; const o = []; g.log.forEach((r) => { if (r.by !== i && g.team(r.by) !== g.team(i) && o.indexOf(r.by) < 0) o.push(r.by); }); return o; };
    /* on peut crier « Menteur ! » contre n'importe quel joueur du pot : on vérifie sa dernière pose */
    g.call = (i, target) => {
      if (g.winner != null || i !== g.turn || !g.last) return null;
      const t = target == null ? g.last.by : target; if (g.targets(i).indexOf(t) < 0) return null;
      let L = null; for (let k = g.log.length - 1; k >= 0; k--) if (g.log[k].by === t) { L = g.log[k]; break; }
      if (!L) return null;
      const lie = L.lie, loser = lie ? L.by : i, starter = lie ? i : L.by, got = g.pile.length;
      const res = { caller: i, by: L.by, cards: L.cards, lie, loser, got, fam: g.fam, older: L !== g.last };
      if (!lie && !g.hands[L.by].length) { win(L.by); g.last = null; return res; }
      g.hands[loser] = g.hands[loser].concat(g.pile).sort((a, b) => a.num - b.num);
      g.pile = []; g.last = null; g.log = []; g.mine = players.map(() => []);
      g.fam = (g.fam + 1) % 3; g.turn = starter;
      if (g.plays >= g.max) { let b = 0; g.hands.forEach((h, k) => { if (h.length < g.hands[b].length) b = k; }); win(b); }
      return res;
    };
    g.won = (i) => g.winner != null && team(g.winner) === team(i);
    return g;
  }

  /* le robot ne regarde que sa main et les cartes qu'il a lui-même posées : il ne triche pas */
  function botAction(g, i, rnd) {
    rnd = rnd || Math.random;
    const lvl = g.players[i].lvl, hard = lvl === 'hard' || lvl === 'expert', med = lvl === 'medium', hand = g.hands[i], L = g.last;
    if (L && g.team(L.by) !== g.team(i)) {
      const known = hand.concat(g.mine[i]).filter((c) => inFam(c.num, g.fam)).length;
      if (known + L.n > 12) return { call: 1 };
      let p;
      if (g.pending()) p = hard ? .9 : med ? .75 : lvl === 'novice' ? .35 : .5;
      else {
        p = hard ? .05 + .13 * (L.n - 1) + .07 * Math.max(0, known - 3) : med ? .07 + .1 * (L.n - 1) + .03 * Math.max(0, known - 4) : lvl === 'novice' ? .04 : .06 + .05 * (L.n - 1);
        if (g.pile.length > 8) p -= .07;
      }
      if (rnd() < p) return { call: 1 };
    }
    if (g.pending()) return { letGo: 1 };
    const good = hand.filter((c) => inFam(c.num, g.fam)), bad = hand.filter((c) => !inFam(c.num, g.fam));
    const pick = (a) => a[rnd() * a.length | 0];
    let cards;
    if (good.length) {
      /* un débutant prudent ne pose pas tout d'un coup */
      cards = good.slice(0, hard ? 3 : med ? (rnd() < .6 ? 3 : 2) : 1 + (rnd() < .5 ? 1 : 0));
      if ((hard || med) && cards.length < 3 && bad.length && hand.length > 3 && rnd() < (hard ? .25 : .15)) cards.push(pick(bad));
    } else {
      cards = [pick(bad)];
      if (hard && bad.length > 3 && rnd() < .3) cards.push(pick(bad.filter((c) => c !== cards[0])));
    }
    return { play: cards.map((c) => c.id) };
  }

  /* ---------- Écran ---------- */
  let T = null;
  function stop() { if (!T) return; T.timers.forEach(clearTimeout); T.box.remove(); T = null; }
  /* cfg : {players:[{id,name,lvl,team,face}], opts, title, myAv, card(num,w), back(w), ev(name), end(won), quit()} */
  function start(cfg) {
    stop();
    const g = Engine(cfg.players, cfg.opts);
    const box = document.createElement('div'); box.id = 'av-liar';
    box.innerHTML = '<div class="lp-head"><button type="button" class="quit" data-q aria-label="Quitter">✕</button><div class="lp-order" aria-live="polite"></div></div><div class="lp-opps"></div><div class="lp-mid"><div class="lp-pile"></div><p class="lp-msg" role="status"></p></div><div class="lp-me"></div><div class="lp-hand"></div><div class="lp-acts"><button type="button" class="big ghost small" data-call></button><button type="button" class="big neon small" data-put></button></div><div class="lp-show hidden"></div>';
    document.body.appendChild(box);
    T = { g, box, cfg, timers: [], sel: [], busy: false, bubble: {}, msg: '' };
    const q = (s) => box.querySelector(s);
    const later = (f, ms) => T.timers.push(setTimeout(f, ms));
    const nm = (i) => (i === 0 ? 'toi' : g.players[i].name);
    const draw = () => {
      const F = FAM[g.fam], me = g.turn === 0 && !T.busy && g.winner == null;
      q('.lp-order').innerHTML = '<small>Ordre du capitaine</small><b>' + F[0].toUpperCase() + '</b><small>cartes ' + F[1] + '</small>';
      q('.lp-opps').innerHTML = g.players.slice(1).map((p, k) => { const i = k + 1; return '<div class="lp-p' + (g.turn === i && g.winner == null ? ' on' : '') + (cfg.players[0].team != null ? (p.team === cfg.players[0].team ? ' ally' : ' foe') : '') + '">' + (T.bubble[i] ? '<u>' + T.bubble[i] + '</u>' : '') + p.face + '<small>' + (p.team === cfg.players[0].team && p.team != null ? '🤝 ' : '') + p.name + '</small><em>🂠 ' + g.hands[i].length + '</em></div>'; }).join('');
      q('.lp-pile').innerHTML = g.pile.length ? g.pile.slice(-9).map((c, k) => '<span style="transform:translate(-50%,-50%) rotate(' + ((c.id * 37) % 50 - 25) + 'deg) translate(' + ((c.id * 13) % 30 - 15) + 'px,' + ((c.id * 7) % 16 - 8) + 'px)">' + cfg.back(46) + '</span>').join('') + '<b>' + g.pile.length + '</b>' : '<i>Pot vide</i>';
      q('.lp-msg').textContent = T.msg;
      q('.lp-me').innerHTML = (g.turn === 0 && g.winner == null ? '<b>À toi !</b> ' : '') + 'Vagabond · ' + g.hands[0].length + ' cartes · tour ' + g.plays + '/' + g.max;
      const h = g.hands[0], w = Math.max(40, Math.min(66, Math.floor((box.clientWidth - 24) / Math.min(8, Math.max(1, h.length))) - 4));
      q('.lp-hand').innerHTML = h.map((c) => '<button type="button" data-c="' + c.id + '" class="' + (T.sel.includes(c.id) ? 'sel' : '') + (inFam(c.num, g.fam) ? ' fam' : '') + '" aria-pressed="' + T.sel.includes(c.id) + '" aria-label="Carte ' + c.num + '">' + cfg.card(c.num, w) + '</button>').join('');
      const call = q('[data-call]'), put = q('[data-put]');
      call.disabled = !(me && g.last && g.targets(0).length);
      call.textContent = '🏴‍☠️ Menteur !';
      if (g.pending() && me) { put.disabled = false; put.textContent = 'Je le crois'; }
      else { put.disabled = !(me && T.sel.length); put.textContent = T.sel.length ? 'Poser : « ' + T.sel.length + ' ' + word(g.fam, T.sel.length) + ' »' : 'Choisis 1 à 3 cartes'; }
    };
    const finish = () => {
      draw();
      const won = g.won(0); T.msg = won ? '🏆 Manche gagnée !' : '🌊 ' + g.players[g.winner].name + ' remporte la manche.'; q('.lp-msg').textContent = T.msg; T.busy = true;
      later(() => { stop(); cfg.end(won); }, 1800);
    };
    const doCall = (i, target) => {
      const r = g.call(i, target); if (!r) return;
      T.busy = true; T.sel = []; T.bubble = {};
      if (i === 0) cfg.ev(r.lie ? 'caught' : 'wrong'); else if (r.by === 0 && r.lie) cfg.ev('busted');
      const show = q('.lp-show');
      show.innerHTML = '<h3>' + (i === 0 ? 'Tu cries' : g.players[i].name + ' crie') + ' : Menteur !' + (r.older ? ' <small>contre ' + nm(r.by) + '</small>' : '') + '</h3><div>' + r.cards.map((c) => '<span class="' + (inFam(c.num, r.fam) ? 'ok' : 'ko') + '">' + cfg.card(c.num, 74) + '</span>').join('') + '</div><p>' + (r.lie ? '❌ C\'était un mensonge ! ' + (r.by === 0 ? 'Tu ramasses' : g.players[r.by].name + ' ramasse') : '✅ C\'était vrai ! ' + (r.loser === 0 ? 'Tu ramasses' : g.players[r.loser].name + ' ramasse')) + (g.winner != null && !r.lie ? ' rien : la main est vide.' : ' le pot (' + r.got + ' cartes).') + '</p>';
      show.classList.remove('hidden'); if (navigator.vibrate && (!window.TPSet || TPSet.get('vib') !== false)) try { navigator.vibrate(60); } catch (e) {}
      later(() => { show.classList.add('hidden'); T.busy = false; if (g.winner != null) return finish(); T.msg = 'Nouvel ordre. ' + (g.turn === 0 ? 'Tu commences.' : g.players[g.turn].name + ' commence.'); next(); }, 3600);
    };
    const doPlay = (i, ids) => {
      const f = word(g.fam, ids.length), r = g.play(i, ids); if (!r) return;
      if (r.passed && r.passed.by === 0 && r.passed.lie) cfg.ev('bluff');
      if (i === 0) { cfg.ev('turn'); if (g.last.lie) cfg.ev('lied'); }
      T.sel = []; T.bubble = {}; if (i) T.bubble[i] = ids.length + ' ' + f + ' !';
      T.msg = (i === 0 ? 'Tu poses' : g.players[i].name + ' pose') + ' ' + ids.length + ' carte' + (ids.length > 1 ? 's' : '') + ' : « ' + ids.length + ' ' + f + ' ».' + (g.pending() ? ' Dernières cartes de ' + nm(i) + ' !' : '');
      if (g.winner != null) return finish();
      next();
    };
    const doLet = (i) => { if (!g.letGo(i)) return; if (g.last.by === 0 && g.last.lie) cfg.ev('bluff'); finish(); };
    const next = () => {
      draw();
      if (g.winner != null || g.turn === 0) return;
      const i = g.turn;
      later(() => { const a = botAction(g, i); if (a.call) doCall(i); else if (a.letGo) doLet(i); else doPlay(i, a.play); }, g.pending() ? 2200 : 1500 + Math.random() * 600);
    };
    box.addEventListener('click', (e) => {
      if (!T) return;
      if (e.target.closest('[data-q]')) { const b = e.target.closest('[data-q]'); if (!b.classList.contains('arm')) { b.classList.add('arm'); b.textContent = 'Quitter ?'; later(() => { b.classList.remove('arm'); b.textContent = '✕'; }, 2500); return; } stop(); cfg.quit(); return; }
      if (T.busy || g.winner != null || g.turn !== 0) return;
      const c = e.target.closest('[data-c]');
      if (c) { if (g.pending()) return; const id = +c.dataset.c, k = T.sel.indexOf(id); if (k >= 0) T.sel.splice(k, 1); else if (T.sel.length < 3) T.sel.push(id); else window.TPToast('3 cartes au plus'); draw(); return; }
      const tg = e.target.closest('[data-tgt]'); if (tg) { const pk = q('.lp-pick'); if (pk) pk.remove(); doCall(0, +tg.dataset.tgt); return; }
      if (e.target.closest('[data-pickx]')) { const pk = q('.lp-pick'); if (pk) pk.remove(); return; }
      if (e.target.closest('[data-call]')) {
        const ts = g.targets(0); if (!ts.length) return;
        if (ts.length === 1) { doCall(0, ts[0]); return; }
        const old = q('.lp-pick'); if (old) { old.remove(); return; }
        const pk = document.createElement('div'); pk.className = 'lp-pick';
        pk.innerHTML = '<h4>Menteur ! Contre qui ?</h4><div>' + ts.map((t) => '<button type="button" data-tgt="' + t + '">' + g.players[t].face + '<b>' + g.players[t].name + (t === g.last.by ? ' <small>(dernier)</small>' : '') + '</b></button>').join('') + '</div><button type="button" class="ghost" data-pickx>Annuler</button>';
        box.appendChild(pk); return;
      }
      if (e.target.closest('[data-put]')) { if (g.pending()) doLet(0); else if (T.sel.length) doPlay(0, T.sel.slice()); }
    });
    T.msg = g.turn === 0 ? 'À toi de commencer.' : g.players[g.turn].name + ' commence.';
    next();
  }
  window.TPLiar = { Engine, botAction, start, stop, FAM, inFam, get game() { return T && T.g; } };
})();
