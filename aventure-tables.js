/* Mode Aventure, quatre gros jeux de cartes joués avec les cartes Trio :
   La Route des Pierres (ch. 9), Les Vents Contraires (ch. 10), Le Bouc Cendré (ch. 11), Les Domaines (ch. 12).
   Un seul écran partagé ; chaque jeu fournit son moteur, son robot et son affichage. */
(function () {
  const shuffle = (a, rnd) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const deckOf = (copies, rnd, top) => { const d = []; for (let n = 1; n <= (top || 12); n++) for (let k = 0; k < copies; k++) d.push({ id: n * 10 + k, num: n }); return shuffle(d, rnd); };
  const byNum = (a, b) => a.num - b.num || a.id - b.id;
  const sharp = (lvl) => ({ novice: .35, easy: .55, medium: .75, hard: .9, expert: 1 })[lvl] || .55;
  /* socle commun : joueurs, camps, pioche qui se reforme avec la défausse */
  function base(players, opts, rnd) {
    const g = { players, N: players.length, opts: opts || {}, rnd: rnd || Math.random, turn: (opts || {}).first || 0, over: null, winner: null, round: 1, deck: [], heap: [], hands: [], ev: [], nb: 0 };
    g.camp = (i) => (players[i].team != null ? 't' + players[i].team : 'p' + i);
    g.foes = (i) => players.map((p, j) => j).filter((j) => g.camp(j) !== g.camp(i));
    g.draw = (i) => { if (!g.deck.length) { g.deck = shuffle(g.heap, g.rnd); g.heap = []; } const c = g.deck.pop(); if (c) g.hands[i].push(c); return c; };
    g.won = (i) => g.winner != null && g.camp(g.winner) === g.camp(i);
    /* un exploit ou un raté du joueur, pour les Sceaux */
    g.note = (i, name) => { if (i === 0) g.ev.push(name); };
    g.act = (i, m) => {
      if (g.winner != null || g.over || i !== g.turn || !m) return null;
      const ok = g.moves(i).find((x) => x.k === m.k && x.c === m.c && x.t === m.t);
      if (!ok) return null;
      /* mélanger sa main, ou finir un tour après avoir pioché, ne compte pas pour un tour de plus */
      if (ok.k !== 'mix' && ok.k !== 'flair' && !(g.drawn && (ok.k === 'play' || ok.k === 'pass'))) g.note(i, 'turn');
      return g.apply(i, ok);
    };
    return g;
  }
  const best = (ids, score, rnd) => ids.slice().sort((a, b) => score(b) - score(a) || rnd() - .5)[0];

  /* ================= La Route des Pierres ================= */
  const ROUTE = {
    name: 'La Route des Pierres',
    Engine(players, opts, rnd) {
      const g = base(players, opts, rnd); g.goal = g.opts.goal || 40; g.max = g.opts.max || 24;
      g.pos = {}; g.blocked = players.map(() => false); g.shield = players.map(() => false); g.safe = true;
      players.forEach((p, i) => { g.pos[g.camp(i)] = 0; });
      g.deck = deckOf(4, g.rnd); g.hands = players.map(() => []); players.forEach((p, i) => { for (let k = 0; k < 5; k++) g.draw(i); g.hands[i].sort(byNum); });
      g.draw(g.turn);
      g.at = (i) => g.pos[g.camp(i)];
      g.moves = (i) => {
        const out = [];
        g.hands[i].forEach((c, k) => {
          const n = c.num;
          if (n <= 8 && !g.blocked[i]) out.push({ k: 'go', c: k });
          if (n === 9) g.foes(i).forEach((t) => { if (!g.blocked[t]) out.push({ k: 'rock', c: k, t }); });
          if (n === 10 && g.blocked[i]) out.push({ k: 'guide', c: k });
          if (n === 11) g.foes(i).forEach((t) => { if (g.at(t) > 0 && !out.some((x) => x.k === 'wind' && x.c === k && g.camp(x.t) === g.camp(t))) out.push({ k: 'wind', c: k, t }); });
          if (n === 12 && !g.shield[i]) out.push({ k: 'wall', c: k });
          out.push({ k: 'drop', c: k });
        });
        return out;
      };
      g.apply = (i, m) => {
        const card = g.hands[i].splice(m.c, 1)[0], r = { k: m.k, num: card.num, t: m.t };
        g.heap.push(card);
        if (m.k === 'go') { g.pos[g.camp(i)] = Math.min(g.goal, g.at(i) + card.num); if (g.at(i) >= g.goal) { g.winner = i; if (card.num >= 6) g.note(i, 'sprint'); if (g.safe) g.note(i, 'intact'); } }
        if (m.k === 'rock' || m.k === 'wind') {
          if (g.shield[m.t]) { g.shield[m.t] = false; r.parried = true; g.note(m.t, 'parade'); }
          else if (m.k === 'rock') { g.blocked[m.t] = true; g.note(i, 'rock'); if (m.t === 0) { g.safe = false; g.note(0, 'wrong'); } }
          else { g.pos[g.camp(m.t)] = Math.max(0, g.at(m.t) - 6); if (g.camp(m.t) === g.camp(0)) { g.safe = false; g.note(0, 'wrong'); } }
        }
        if (m.k === 'guide') g.blocked[i] = false;
        if (m.k === 'wall') g.shield[i] = true;
        g.hands[i].sort(byNum);
        if (g.winner == null) {
          g.turn = (i + 1) % g.N; g.nb++;
          if (g.nb >= g.max * g.N) g.winner = best(players.map((p, j) => j), (j) => g.at(j) * 10 - (j ? 0 : 1), g.rnd);
          else g.draw(g.turn);
          g.hands[g.turn].sort(byNum);
        }
        return r;
      };
      return g;
    },
    bot(g, i, rnd) {
      const moves = g.moves(i), s = sharp(g.players[i].lvl);
      const val = (m) => {
        const n = g.hands[i][m.c].num;
        if (m.k === 'go') return g.at(i) + n >= g.goal ? 100 : 20 + n * 2;
        if (m.k === 'guide') return 60;
        if (m.k === 'rock') return 18 + g.at(m.t) * (28 / g.goal);
        if (m.k === 'wind') return 14 + g.at(m.t) * (24 / g.goal);
        if (m.k === 'wall') return 22;
        /* défausser : d'abord ce qui sert le moins */
        return n <= 8 ? n * .5 : n === 10 ? -6 : n === 12 ? -4 : 2;
      };
      if (rnd() > s) return moves[rnd() * moves.length | 0];
      return moves.slice().sort((a, b) => val(b) - val(a))[0];
    },
    view(g, T) {
      const tag = (i) => (g.blocked[i] ? '🪨 bloqué' : g.shield[i] ? '🛡️ protégé' : '');
      const label = { go: (m, n) => '🥾 Avancer de ' + n, rock: (m) => '🪨 Ébouler ' + g.players[m.t].name, guide: () => '🧭 Me dégager', wind: (m) => '🌪️ Reculer ' + g.players[m.t].name, wall: () => '🛡️ Me protéger', drop: () => '🗑️ Défausser' };
      const seen = new Set(), lanes = g.players.map((p, i) => i).filter((i) => !seen.has(g.camp(i)) && seen.add(g.camp(i)));
      return {
        big: '🥾 ' + g.at(0) + ' / ' + g.goal, small: 'premier arrivé au col',
        opp: (i) => ({ em: '🥾 ' + g.at(i), off: g.blocked[i], sub: tag(i) }),
        mid: '<div class="tb-lanes">' + lanes.map((i) => '<div class="tb-lane' + (g.camp(i) === g.camp(0) ? ' own' : '') + '"><b>' + (g.camp(i) === g.camp(0) ? (g.opts.team ? 'Vous' : 'Toi') : g.players[i].name) + '</b><span><i style="width:' + (100 * g.at(i) / g.goal) + '%"></i></span></div>').join('') + '</div><p class="tb-help">1 à 8 : avance · 9 : éboulement · 10 : guide · 11 : vent (−6) · 12 : rempart</p>',
        me: tag(0), hint: g.blocked[0] ? 'Tu es bloqué : seul un 10 te dégage.' : 'Choisis une carte, puis une action.',
        label: (m) => label[m.k](m, g.hands[0][m.c].num),
        say: (i, r) => { const n = i ? g.players[i].name : 'Tu', t = r.t != null ? (r.t ? g.players[r.t].name : 'toi') : ''; return r.parried ? 'Rempart ! ' + (r.t ? g.players[r.t].name : 'Tu') + (r.t ? ' résiste.' : ' résistes.') : r.k === 'go' ? n + (i ? ' avance de ' : ' avances de ') + r.num + '.' : r.k === 'rock' ? 'Éboulement sur ' + t + ' !' : r.k === 'wind' ? (r.t ? 'Un vent repousse ' + t + ' de 6.' : 'Un vent te repousse de 6.') : r.k === 'guide' ? n + (i ? ' se dégage.' : ' te dégages.') : r.k === 'wall' ? n + (i ? ' dresse un rempart.' : ' dresses un rempart.') : n + (i ? ' défausse.' : ' défausses.'); }
      };
    }
  };

  /* ================= Les Vents Contraires ================= */
  const VENTS = {
    name: 'Les Vents Contraires',
    Engine(players, opts, rnd) {
      const g = base(players, opts, rnd); g.goal = g.opts.goal || 2; g.pts = players.map(() => 0);
      const start = g.turn;
      g.deal = () => {
        if (g.over) g.round++;
        g.over = null; g.dir = 1; g.nb = 0; g.drawn = false; g.deck = deckOf(4, g.rnd); g.heap = [];
        g.hands = players.map(() => []); players.forEach((p, i) => { for (let k = 0; k < (g.opts.cards || 6); k++) g.draw(i); g.hands[i].sort(byNum); });
        g.top = g.deck.pop().num; g.turn = (start + g.round - 1) % g.N;
      };
      g.fits = (n) => n === 7 || Math.abs(n - g.top) <= 3;
      g.moves = (i) => {
        const out = [];
        g.hands[i].forEach((c, k) => { if (g.fits(c.num)) out.push({ k: 'play', c: k }); });
        out.push(g.drawn ? { k: 'pass' } : { k: 'draw' });
        return out;
      };
      const step = (i, n) => (((i + g.dir * n) % g.N) + g.N) % g.N;
      const close = (w) => {
        g.pts[w]++; g.over = { title: (w ? g.players[w].name + ' vide sa main' : 'Tu vides ta main'), rows: players.map((p, i) => ({ name: i ? p.name : 'Toi', text: g.hands[i].length + ' carte(s)', ok: i === w, score: '🏅 ' + g.pts[i] })) };
        if (g.pts[w] >= g.goal) g.winner = w;
      };
      g.apply = (i, m) => {
        const r = { k: m.k };
        if (m.k === 'draw') { const c = g.draw(i); g.hands[i].sort(byNum); g.drawn = true; g.note(i, 'wrong'); if (c && g.fits(c.num)) return r; r.k = 'stuck'; g.drawn = false; g.turn = step(i, 1); }
        else if (m.k === 'pass') { g.drawn = false; g.turn = step(i, 1); }
        else {
          const card = g.hands[i].splice(m.c, 1)[0]; g.heap.push(card); g.top = card.num; g.drawn = false; r.num = card.num;
          if (card.num === 7) g.note(i, 'sept');
          if (!g.hands[i].length) { if (card.num === 7) g.note(i, 'finsept'); close(i); return r; }
          if (card.num === 3) { g.dir = -g.dir; r.fx = 'rev'; g.note(i, 'rev'); }
          if (card.num === 2) { const t = step(i, 1); g.draw(t); g.draw(t); g.hands[t].sort(byNum); r.fx = 'gust'; r.t = t; g.note(i, 'gust'); }
          if (card.num === 11) { r.fx = 'skip'; r.t = step(i, 1); g.turn = step(i, 2); } else g.turn = step(i, 1);
        }
        if (++g.nb >= 90) close(best(players.map((p, j) => j), (j) => -g.hands[j].length * 10 - (j ? 0 : 1), g.rnd));
        return r;
      };
      g.deal();
      return g;
    },
    bot(g, i, rnd) {
      const moves = g.moves(i), plays = moves.filter((m) => m.k === 'play');
      if (!plays.length) return moves[moves.length - 1];
      if (rnd() > sharp(g.players[i].lvl)) return plays[rnd() * plays.length | 0];
      const h = g.hands[i], val = (m) => { const n = h[m.c].num, near = h.filter((c, k) => k !== m.c && (c.num === 7 || Math.abs(c.num - n) <= 2)).length; return near * 10 + (n === 7 ? -25 : 0) + (n === 2 || n === 11 ? 8 : 0); };
      return plays.slice().sort((a, b) => val(b) - val(a))[0];
    },
    view(g, T) {
      return {
        big: (g.dir > 0 ? '↻' : '↺') + ' ' + g.top, small: 'à 3 près de la carte du dessus · premier à ' + g.goal + ' manches',
        opp: (i) => ({ em: '🏅 ' + g.pts[i] + ' · 🂠 ' + g.hands[i].length, sub: '' }),
        mid: '<div class="tb-pile">' + T.card(g.top, 66) + '</div><p class="tb-help">2 : le suivant pioche 2 · 3 : le vent tourne · 11 : le suivant saute · 7 : passe partout</p>',
        me: '🏅 ' + g.pts[0], hint: 'Pose une carte proche, ou pioche.',
        label: (m) => (m.k === 'play' ? '⬆️ Poser le ' + g.hands[0][m.c].num : m.k === 'draw' ? '🂠 Piocher' : '✋ Passer'),
        say: (i, r) => { const n = i ? g.players[i].name : 'Tu'; if (r.k === 'draw' || r.k === 'stuck') return n + (i ? ' pioche.' : ' pioches.'); if (r.k === 'pass') return n + (i ? ' passe.' : ' passes.'); const t = r.t != null ? (r.t ? g.players[r.t].name : 'toi') : ''; return n + (i ? ' pose ' : ' poses ') + 'un ' + r.num + (r.fx === 'rev' ? ' : le vent tourne !' : r.fx === 'gust' ? ' : rafale, + 2 cartes pour ' + t + '.' : r.fx === 'skip' ? (r.t ? ' : ' + t + ' saute son tour.' : ' : tu sautes ton tour.') : '.'); }
      };
    }
  };

  /* ================= Le Bouc Cendré ================= */
  const GOAT = 12, TELL = { novice: .6, easy: .45, medium: .3, hard: .18, expert: .1 };
  const BOUC = {
    name: 'Le Bouc Cendré',
    Engine(players, opts, rnd) {
      const g = base(players, opts, rnd); g.limit = g.opts.marks || 2; g.marks = players.map(() => 0);
      const start = g.turn;
      const pairs = (i) => { const h = g.hands[i]; let made = 0; for (let a = h.length - 1; a > 0; a--) { if (a >= h.length) continue; const b = h.findIndex((c, k) => k < a && c.num === h[a].num); if (b >= 0) { h.splice(a, 1); h.splice(b, 1); made++; a = h.length; } } return made; };
      g.live = () => players.map((p, i) => i).filter((i) => g.hands[i].length);
      g.victim = (i) => { for (let k = 1; k < g.N; k++) { const j = (i + k) % g.N; if (g.hands[j].length) return j; } return null; };
      const settle = () => {
        const left = g.live();
        if (left.length > 1) return false;
        const loser = left.length ? left[0] : 0;
        g.marks[loser]++;
        if (loser !== 0 && !g.held) g.note(0, 'flair');
        if (g.marks[loser] >= g.limit) g.winner = loser ? 0 : best(players.map((p, j) => j).slice(1), (j) => -g.marks[j], g.rnd);
        g.over = { title: (loser ? g.players[loser].name + ' garde le Bouc' : 'Le Bouc te reste'), rows: players.map((p, i) => ({ name: i ? p.name : 'Toi', text: i === loser ? '🐐' : 'libre', ok: i !== loser, score: '🐐 ' + g.marks[i] + ' / ' + g.limit })) };
        return true;
      };
      /* après un tour : le prochain joueur qui a encore des cartes */
      const advance = (i) => { let j = i; do { j = (j + 1) % g.N; } while (!g.hands[j].length); g.turn = j; g.mixed = false; hint(); };
      /* un adversaire qui tient le Bouc se trahit parfois : sa carte tremble */
      const hint = () => { g.tell = null; if (g.turn !== 0) return; const v = g.victim(0); if (v == null) return; const k = g.hands[v].findIndex((c) => c.num === GOAT); if (k >= 0 && g.rnd() < (TELL[players[v].lvl] || .4)) g.tell = k; };
      g.deal = () => {
        if (g.over) g.round++;
        g.over = null; g.held = false; g.heap = [];
        const d = shuffle(deckOf(2, g.rnd, 11).concat([{ id: 999, num: GOAT }]), g.rnd);
        g.hands = players.map(() => []); d.forEach((c, k) => g.hands[k % g.N].push(c));
        players.forEach((p, i) => { pairs(i); shuffle(g.hands[i], g.rnd); });
        if (g.hands[0].some((c) => c.num === GOAT)) g.held = true;
        if (settle()) return;
        g.turn = (start + g.round - 1) % g.N; while (!g.hands[g.turn].length) g.turn = (g.turn + 1) % g.N;
        g.mixed = false; hint();
      };
      g.moves = (i) => {
        const v = g.victim(i), out = v == null ? [] : g.hands[v].map((c, k) => ({ k: 'take', c: k, t: v }));
        if (!g.mixed && g.hands[i].length > 1) out.push({ k: 'mix' });
        return out;
      };
      g.apply = (i, m) => {
        if (m.k === 'mix') { shuffle(g.hands[i], g.rnd); g.mixed = true; return { k: 'mix' }; }
        const card = g.hands[m.t].splice(m.c, 1)[0], r = { k: 'take', t: m.t, num: card.num };
        g.hands[i].splice(g.rnd() * (g.hands[i].length + 1) | 0, 0, card);
        if (card.num === GOAT) { r.goat = true; if (i === 0) { g.held = true; g.note(0, 'wrong'); } if (m.t === 0) g.note(0, 'refile'); }
        r.pair = pairs(i) > 0; if (r.pair) g.note(i, 'pair');
        if (!settle()) advance(i);
        return r;
      };
      g.deal();
      return g;
    },
    bot(g, i, rnd) { const takes = g.moves(i).filter((m) => m.k === 'take'); const mix = g.moves(i).find((m) => m.k === 'mix'); if (mix && g.hands[i].some((c) => c.num === GOAT) && rnd() < .5) return mix; return takes[rnd() * takes.length | 0]; },
    view(g, T) {
      const v = g.turn === 0 && !g.over && g.winner == null ? g.victim(0) : null;
      return {
        big: '🐐 ' + g.marks[0] + ' / ' + g.limit, small: 'garder le 12 ' + g.limit + ' fois = perdu',
        opp: (i) => ({ em: '🐐 ' + g.marks[i] + ' · 🂠 ' + g.hands[i].length, off: !g.hands[i].length, sub: !g.hands[i].length && !g.over ? '🏁 libre' : '' }),
        mid: v != null ? '<p class="tb-pick">Prends une carte à <b>' + g.players[v].name + '</b></p><div class="tb-backs">' + g.hands[v].map((c, k) => '<button type="button" data-take="' + k + '" class="' + (g.tell === k ? 'shiver' : '') + '" aria-label="Carte cachée ' + (k + 1) + (g.tell === k ? ', elle tremble' : '') + '">' + T.back(40) + '</button>').join('') + '</div><p class="tb-help">Le Bouc, c\'est le 12. Une carte qui tremble… c\'est peut-être lui.</p>' : '<p class="tb-help">Les paires partent toutes seules. Le 12 est seul : c\'est le Bouc.</p>',
        me: g.hands[0].some((c) => c.num === GOAT) ? '🐐 Tu as le Bouc' : '', hint: 'Mélange ta main si tu veux, puis pioche chez ton voisin.',
        look: true, label: (m) => (m.k === 'mix' ? '🔀 Mélanger ma main' : null),
        say: (i, r) => { const n = i ? g.players[i].name : 'Tu'; if (r.k === 'mix') return n + (i ? ' mélange sa main.' : ' mélanges ta main.'); const from = r.t ? g.players[r.t].name : 'toi'; return n + (i ? ' pioche chez ' : ' pioches chez ') + from + (i === 0 ? ' : un ' + r.num + (r.goat ? ', le Bouc !' : r.pair ? ', une paire !' : '.') : r.pair ? ' et fait une paire.' : '.'); }
      };
    }
  };

  /* ================= Les Domaines ================= */
  const dom = (n) => Math.ceil(n / 2), DOMS = ['Forge', 'Gare', 'Halle', 'Phare', 'Mine', 'Tour'];
  const LAND = {
    name: 'Les Domaines',
    Engine(players, opts, rnd) {
      const g = base(players, opts, rnd); g.need = g.opts.need || 3;
      g.zones = DOMS.map(() => ({}));
      g.deck = deckOf(4, g.rnd); g.hands = players.map(() => []); players.forEach((p, i) => { for (let k = 0; k < 5; k++) g.draw(i); g.hands[i].sort(byNum); });
      g.owner = (z) => { const e = Object.keys(g.zones[z]).sort((a, b) => g.zones[z][b] - g.zones[z][a]); return !e.length || (e[1] && g.zones[z][e[1]] === g.zones[z][e[0]]) ? null : e[0]; };
      g.owned = (camp) => g.zones.filter((x, z) => g.owner(z) === camp).length;
      const total = (camp) => g.zones.reduce((s, x) => s + (x[camp] || 0), 0);
      g.moves = (i) => {
        const out = [], h = g.hands[i];
        h.forEach((c, k) => {
          out.push({ k: 'one', c: k });
          const j = h.findIndex((d, x) => x !== k && dom(d.num) === dom(c.num)); if (j >= 0) out.push({ k: 'two', c: k });
        });
        return out;
      };
      const end = () => { const camps = players.map((p, j) => j); g.winner = best(camps, (j) => g.owned(g.camp(j)) * 100 + total(g.camp(j)) - (j ? 0 : .5), g.rnd); };
      g.apply = (i, m) => {
        const h = g.hands[i], card = h[m.c], z = dom(card.num) - 1, camp = g.camp(i), before = g.owner(z);
        const used = [card]; if (m.k === 'two') used.push(h.find((d, x) => x !== m.c && dom(d.num) === z + 1));
        used.forEach((c) => { h.splice(h.indexOf(c), 1); });
        g.zones[z][camp] = (g.zones[z][camp] || 0) + used.length;
        const now = g.owner(z), r = { k: m.k, z, n: used.length };
        if (now === camp && before !== camp) { r.took = true; if (before) { g.note(i, 'prise'); if (before === g.camp(0) && camp !== g.camp(0)) g.note(0, 'wrong'); } if (m.k === 'two' && before) g.note(i, 'assaut'); }
        while (h.length < 5 && (g.deck.length || g.heap.length)) g.draw(i);
        h.sort(byNum);
        g.turn = (i + 1) % g.N; g.nb++;
        /* tenir assez de domaines au début de son tour fait gagner */
        const t = g.turn, mine = g.owned(g.camp(t));
        if (mine >= g.need) { g.winner = t; if (g.camp(t) === g.camp(0) && mine >= g.need + 1) g.note(0, 'empire'); }
        else if (!g.hands[t].length || g.nb >= (g.opts.max || 14) * g.N) end();
        return r;
      };
      return g;
    },
    bot(g, i, rnd) {
      const moves = g.moves(i), camp = g.camp(i);
      if (rnd() > sharp(g.players[i].lvl)) return moves[rnd() * moves.length | 0];
      const val = (m) => {
        const z = dom(g.hands[i][m.c].num) - 1, n = m.k === 'two' ? 2 : 1, x = g.zones[z];
        const rival = Math.max(0, ...Object.keys(x).filter((k) => k !== camp).map((k) => x[k])), mine = x[camp] || 0, after = mine + n;
        if (after > rival && mine <= rival) return 40 + (g.owner(z) ? 12 : 0) - n;
        if (after > rival) return after - rival <= 2 ? 16 - n * 2 : 4 - n * 3;
        return after === rival ? (g.owner(z) ? 22 : 8) : 2 - rival;
      };
      return moves.slice().sort((a, b) => val(b) - val(a))[0];
    },
    view(g, T) {
      const me = g.camp(0);
      return {
        big: '🚩 ' + g.owned(me) + ' / ' + g.need, small: 'commence ton tour avec ' + g.need + ' domaines',
        opp: (i) => ({ em: '🚩 ' + g.owned(g.camp(i)) + ' · 🂠 ' + g.hands[i].length, sub: '' }),
        mid: '<div class="tb-zones">' + DOMS.map((nm, z) => { const o = g.owner(z), x = g.zones[z], foe = Math.max(0, ...Object.keys(x).filter((k) => k !== me).map((k) => x[k])), who = o && o !== me ? g.players.find((p, i) => g.camp(i) === o).name : ''; return '<div class="tb-zone' + (o === me ? ' own' : o ? ' foe' : '') + '"><b>' + nm + '</b><small>' + (z * 2 + 1) + ' · ' + (z * 2 + 2) + '</small><em>' + (x[me] || 0) + ' / ' + foe + '</em><u>' + (o === me ? 'à toi' : who || 'libre') + '</u></div>'; }).join('') + '</div><p class="tb-help">Il faut poser strictement plus de cartes que les autres. 2 cartes du même domaine d\'un coup.</p>',
        me: '', hint: 'Choisis une carte : elle renforce son domaine.',
        label: (m) => { const nm = DOMS[dom(g.hands[0][m.c].num) - 1]; return m.k === 'two' ? '🚩🚩 2 cartes : ' + nm : '🚩 1 carte : ' + nm; },
        say: (i, r) => (i ? g.players[i].name : 'Tu') + (i ? ' pose ' : ' poses ') + r.n + ' carte' + (r.n > 1 ? 's' : '') + ' : ' + DOMS[r.z] + (r.took ? (i ? ' et le prend !' : ' et tu le prends !') : '.')
      };
    }
  };

  const GAMES = { route: ROUTE, vents: VENTS, bouc: BOUC, domaines: LAND };

  /* ---------- Écran partagé ---------- */
  let T = null;
  function stop() { if (!T) return; T.timers.forEach(clearTimeout); T.box.remove(); T = null; }
  /* cfg : {players:[{name,lvl,team,face}], opts, title, card(num,w), back(w), ev(name), end(won), quit()} */
  function start(kind, cfg) {
    stop();
    const G = GAMES[kind], g = G.Engine(cfg.players, cfg.opts);
    const box = document.createElement('div'); box.id = 'av-cap'; box.className = 'av-tb av-' + kind;
    box.innerHTML = '<div class="pl-head"><button type="button" class="quit" data-q aria-label="Quitter">✕</button><div class="pl-target" aria-live="polite"></div></div><div class="pl-opps"></div><div class="pl-mid"><div class="tb-mid"></div><p class="pl-msg" role="status"></p></div><div class="pl-me"></div><div class="pl-hand tb-hand"></div><div class="pl-acts tb-acts"></div><div class="pl-show hidden"></div>';
    document.body.appendChild(box);
    T = { g, box, cfg, kind, timers: [], msg: '', busy: false, sel: null, card: cfg.card, back: cfg.back };
    const q = (s) => box.querySelector(s);
    const later = (f, ms) => T.timers.push(setTimeout(f, ms));
    const flush = () => { while (g.ev.length) cfg.ev(g.ev.shift()); };
    const draw = () => {
      const V = G.view(g, T), me = g.turn === 0 && !T.busy && !g.over && g.winner == null;
      q('.pl-target').innerHTML = '<small>' + (cfg.title || G.name) + (g.deal && kind !== 'taupe' ? ' · manche ' + g.round : '') + '</small><b>' + V.big + '</b><small>' + V.small + '</small>';
      q('.pl-opps').innerHTML = g.players.slice(1).map((p, k) => { const i = k + 1, o = V.opp(i), ally = p.team != null && g.camp(i) === g.camp(0); return '<div class="pl-p' + (g.turn === i && !g.over ? ' on' : '') + (o.off ? ' out' : '') + '">' + cfg.players[i].face + '<small>' + (ally ? '🤝 ' : '') + p.name + '</small><em>' + o.em + '</em><u>' + (o.sub || '') + '</u></div>'; }).join('');
      q('.tb-mid').innerHTML = V.mid;
      q('.pl-msg').textContent = T.msg || (me ? V.hint : '');
      q('.pl-me').innerHTML = (me ? '<b>À toi !</b> ' : '') + (V.me || '');
      const h = g.hands[0] || [], moves = me ? g.moves(0) : [];
      const w = Math.max(30, Math.min(54, Math.floor((box.clientWidth - 30) / Math.max(5, Math.min(h.length, 8))) - 4));
      q('.tb-hand').innerHTML = h.map((c, k) => { const can = moves.some((m) => m.c === k && m.k !== 'take'); return '<button type="button" data-c="' + k + '" class="' + (T.sel === k ? 'sel' : '') + '"' + (can ? '' : V.look ? ' tabindex="-1"' : ' disabled') + ' aria-label="Carte ' + c.num + '">' + cfg.card(c.num, w) + '</button>'; }).join('');
      /* boutons : les actions de la carte choisie, puis les actions sans carte */
      const shown = moves.map((m, k) => [m, k]).filter((x) => x[0].k !== 'take' && (x[0].c === undefined || x[0].c === T.sel));
      q('.tb-acts').innerHTML = shown.length ? shown.map((x) => '<button type="button" class="big ' + (x[0].k === 'flair' || x[0].k === 'blind' || x[0].k === 'cash' || x[0].k === 'pass' || x[0].k === 'draw' || x[0].k === 'mix' || x[0].k === 'drop' ? 'ghost' : 'neon') + ' small" data-mv="' + x[1] + '">' + V.label(x[0]) + '</button>').join('') : '<button type="button" class="big ghost small" disabled>' + (me ? 'Choisis une carte' : '…') + '</button>';
    };
    const reveal = () => {
      T.busy = true;
      const r = g.over || { title: '', rows: [] }, show = q('.pl-show');
      show.innerHTML = '<h3>' + r.title + '</h3><div>' + r.rows.map((x) => '<div class="pl-row ' + (x.ok ? 'ok' : '') + '"><b>' + x.name + '</b><span>' + x.text + '</span><em>' + x.score + '</em></div>').join('') + '</div><button type="button" class="big neon small" data-next>' + (g.winner != null ? 'Voir le résultat' : 'Manche suivante') + '</button>';
      show.classList.remove('hidden');
    };
    const finish = () => { const won = g.won(0); stop(); cfg.end(won); };
    const apply = (i, m) => {
      const V = G.view(g, T), r = g.act(i, m); if (!r) return;
      T.sel = null; T.msg = V.say(i, r); flush(); next();
    };
    const next = () => {
      draw();
      if (g.over) { T.busy = true; later(reveal, 1200); return; }
      if (g.winner != null) { T.busy = true; later(finish, 1500); return; }
      if (g.turn === 0) return;
      const i = g.turn;
      later(() => apply(i, G.bot(g, i, Math.random)), 900 + Math.random() * 600);
    };
    box.addEventListener('click', (e) => {
      if (!T) return;
      const quit = e.target.closest('[data-q]');
      if (quit) { if (!quit.classList.contains('arm')) { quit.classList.add('arm'); quit.textContent = 'Quitter ?'; later(() => { quit.classList.remove('arm'); quit.textContent = '✕'; }, 2500); return; } stop(); cfg.quit(); return; }
      if (e.target.closest('[data-next]')) {
        q('.pl-show').classList.add('hidden');
        if (g.winner != null) { finish(); return; }
        g.deal(); flush(); T.busy = false; T.sel = null; T.msg = ''; next(); return;
      }
      if (T.busy || g.over || g.turn !== 0) return;
      const take = e.target.closest('[data-take]');
      if (take) { apply(0, g.moves(0).find((m) => m.k === 'take' && m.c === +take.dataset.take)); return; }
      const mv = e.target.closest('[data-mv]');
      if (mv) { apply(0, g.moves(0)[+mv.dataset.mv]); return; }
      const c = e.target.closest('[data-c]');
      if (c && g.moves(0).some((m) => m.c === +c.dataset.c && m.k !== 'take')) { T.sel = +c.dataset.c; T.msg = ''; draw(); }
    });
    next();
  }

  window.TPGros = { games: GAMES, kit: { base, deckOf, shuffle, best, sharp, byNum }, start, stop, get game() { return T ? T.g : null; }, get kind() { return T ? T.kind : null; } };
})();
