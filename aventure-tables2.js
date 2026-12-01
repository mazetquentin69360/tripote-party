/* Mode Aventure, trois gros jeux de plus (cartes Trio) :
   Les Constellations (ch. 13), La Taupe Cendrée (ch. 14), La Surenchère (ch. 15).
   Même écran et même socle que aventure-tables.js. */
(function () {
  const A = window.TPGros, { base, deckOf, shuffle, best, sharp, byNum } = A.kit;
  const who = (g, i) => (i ? g.players[i].name : 'Tu');

  /* ================= Les Constellations ================= */
  const STAR_PTS = 5, linePts = (n) => (n >= 5 ? 8 : n === 4 ? 5 : 3);
  /* les constellations qu'une main permet de tracer */
  function shapes(h) {
    const out = [], count = {};
    h.forEach((c) => { count[c.num] = (count[c.num] || 0) + 1; });
    for (let n = 1; n <= 12; n++) if (count[n] >= 3) out.push({ k: 'trio', t: n, pts: STAR_PTS, nums: [n, n, n] });
    for (let n = 1; n <= 10; n++) {
      if (!count[n] || count[n - 1]) continue;
      const nums = []; for (let m = n; count[m]; m++) nums.push(m);
      if (nums.length >= 3) out.push({ k: 'run', t: n * 100 + nums.length, pts: linePts(nums.length), nums });
    }
    return out;
  }
  const CONSTELL = {
    name: 'Les Constellations',
    Engine(players, opts, rnd) {
      const g = base(players, opts, rnd); g.goal = g.opts.goal || 12; g.max = g.opts.max || 18;
      g.pts = players.map(() => 0); g.deck = deckOf(4, g.rnd); g.sky = []; g.must = null; g.drawn = false;
      g.hands = players.map(() => []);
      players.forEach((p, i) => { for (let k = 0; k < 3; k++) g.draw(i); g.hands[i].sort(byNum); });
      const next = () => { if (!g.deck.length) { g.deck = shuffle(g.heap, g.rnd); g.heap = []; } return g.deck.pop(); };
      const fill = () => { while (g.sky.length < 6) { const c = next(); if (!c) break; g.sky.push(c); } };
      fill();
      g.moves = (i) => {
        const h = g.hands[i];
        if (g.must === 'drop') return h.map((c, k) => ({ k: 'drop', c: k }));
        const out = g.sky.map((c, k) => ({ k: 'take', c: k }));
        out.push({ k: 'blind' });
        shapes(h).forEach((s) => out.push({ k: s.k, t: s.t }));
        return out;
      };
      const finish = () => { g.winner = best(players.map((p, j) => j), (j) => g.pts[j] * 100 - g.hands[j].length - (j ? 0 : .5), g.rnd); };
      const end = (i, r) => {
        g.must = null; g.hands[i].sort(byNum);
        if (g.pts[i] >= g.goal) { g.winner = i; return r; }
        g.nb++;
        /* un tour de table : la plus vieille étoile s'éteint */
        if (g.nb % g.N === 0) { const old = g.sky.shift(); if (old) { g.heap.push(old); r.fade = old.num; } fill(); }
        if (g.nb >= g.max * g.N) finish(); else g.turn = (i + 1) % g.N;
        return r;
      };
      g.apply = (i, m) => {
        const h = g.hands[i];
        if (m.k === 'drop') { const c = h.splice(m.c, 1)[0]; g.heap.push(c); g.note(i, 'wrong'); return end(i, { k: 'drop', num: c.num }); }
        if (m.k === 'take' || m.k === 'blind') {
          const r = { k: m.k };
          if (m.k === 'take') {
            const num = g.sky[m.c].num, got = [g.sky[m.c]], other = g.sky.find((c, k) => k !== m.c && c.num === num);
            if (other) { got.push(other); g.note(i, 'doubler'); }
            got.forEach((c) => { g.sky.splice(g.sky.indexOf(c), 1); h.push(c); }); r.num = num; r.n = got.length;
            fill();
          } else { const c = next(); if (c) h.push(c); }
          if (h.length > 7) { g.must = 'drop'; h.sort(byNum); return r; }
          return end(i, r);
        }
        const s = shapes(h).find((x) => x.k === m.k && x.t === m.t);
        s.nums.forEach((n) => { g.heap.push(h.splice(h.findIndex((c) => c.num === n), 1)[0]); });
        g.pts[i] += s.pts; g.note(i, s.k === 'trio' ? 'etoile' : 'ligne'); if (s.k === 'run' && s.nums.length >= 4) g.note(i, 'longue');
        return end(i, { k: s.k, pts: s.pts, nums: s.nums });
      };
      return g;
    },
    bot(g, i, rnd) {
      const moves = g.moves(i), h = g.hands[i], s = sharp(g.players[i].lvl);
      const worth = (hand) => { const count = {}; hand.forEach((c) => { count[c.num] = (count[c.num] || 0) + 1; }); let v = 0; for (let n = 1; n <= 12; n++) { if (!count[n]) continue; v += count[n] * count[n]; if (count[n + 1]) v += 2; if (count[n + 1] && count[n + 2]) v += 4; } return v; };
      if (g.must === 'drop') {
        if (rnd() > s) return moves[rnd() * moves.length | 0];
        return moves.slice().sort((a, b) => worth(h.filter((c, k) => k !== b.c)) - worth(h.filter((c, k) => k !== a.c)))[0];
      }
      const traces = moves.filter((m) => m.k === 'trio' || m.k === 'run');
      const val = (m) => (m.k === 'trio' ? STAR_PTS : linePts(m.t % 100));
      if (traces.length) {
        const top = traces.slice().sort((a, b) => val(b) - val(a))[0];
        /* un joueur habile attend parfois une ligne plus longue */
        const wait = s > .7 && top.k === 'run' && top.t % 100 === 3 && h.length < 6 && g.pts[i] + 3 < g.goal && rnd() < .35;
        if (!wait && (rnd() < s + .2)) return top;
      }
      const takes = moves.filter((m) => m.k === 'take');
      if (!takes.length || rnd() > s) return takes.length && rnd() < .8 ? takes[rnd() * takes.length | 0] : { k: 'blind' };
      const score = (m) => { const num = g.sky[m.c].num, got = g.sky.filter((c) => c.num === num).slice(0, 2), hand = h.concat(got); return worth(hand) + shapes(hand).reduce((t, x) => t + x.pts * 3, 0) - worth(h); };
      const top = takes.slice().sort((a, b) => score(b) - score(a))[0];
      return score(top) >= 3 ? top : { k: 'blind' };
    },
    view(g, T) {
      const me = g.turn === 0 && !T.busy && g.winner == null;
      return {
        big: '✨ ' + g.pts[0] + ' / ' + g.goal, small: 'premier à ' + g.goal + ' points',
        opp: (i) => ({ em: '✨ ' + g.pts[i] + ' · 🂠 ' + g.hands[i].length, sub: '' }),
        mid: '<div class="tb-sky">' + g.sky.map((c, k) => '<button type="button" data-take="' + k + '"' + (me && !g.must ? '' : ' disabled') + ' aria-label="Étoile ' + c.num + (k === 0 ? ', elle va s\'éteindre' : '') + '" class="' + (k === 0 ? 'fading' : '') + '">' + T.card(c.num, 44) + '</button>').join('') + '</div><p class="tb-help">Touche une étoile du ciel (les doubles viennent ensemble). 3 identiques : 5 pts · ligne de 3, 4, 5+ : 3, 5, 8 pts. La plus à gauche s\'éteint bientôt.</p>',
        me: '✨ ' + g.pts[0], look: true,
        hint: g.must ? 'Trop de cartes : touche-en une, puis « Lâcher ».' : 'Prends une étoile, pioche, ou trace.',
        label: (m) => (m.k === 'drop' ? '🗑️ Lâcher le ' + g.hands[0][m.c].num : m.k === 'blind' ? '🂠 Piocher à l\'aveugle' : m.k === 'trio' ? '✨ Étoile de ' + m.t + ' (+5)' : (() => { const a = Math.floor(m.t / 100), n = m.t % 100; return '🌠 Ligne ' + a + '→' + (a + n - 1) + ' (+' + linePts(n) + ')'; })()),
        say: (i, r) => who(g, i) + (r.k === 'take' ? (i ? ' attrape ' : ' attrapes ') + (r.n > 1 ? 'deux ' + r.num : 'un ' + r.num) : r.k === 'blind' ? (i ? ' pioche' : ' pioches') : r.k === 'drop' ? (i ? ' lâche' : ' lâches') + ' un ' + r.num : (i ? ' trace ' : ' traces ') + (r.k === 'trio' ? 'une Étoile de ' + r.nums[0] : 'la ligne ' + r.nums[0] + '→' + r.nums[r.nums.length - 1]) + ' (+' + r.pts + ')') + '.' + (r.fade ? ' Le ' + r.fade + ' s\'éteint.' : '')
      };
    }
  };

  /* ================= La Taupe Cendrée ================= */
  const LIE = { novice: .85, easy: .75, medium: .65, hard: .55, expert: .5 };
  const TAUPE = {
    name: 'La Taupe Cendrée',
    Engine(players, opts, rnd) {
      const g = base(players, opts, rnd); g.size = g.opts.crew || 3; g.goal = g.opts.goal || 25;
      g.mole = 1 + (g.rnd() * (g.N - 1) | 0); g.fails = g.opts.fails || 4; g.wins = g.opts.wins || 3;
      g.good = 0; g.bad = 0; g.sus = players.map(() => 0); g.flaired = false; g.sniff = null; g.last = null; g.log = [];
      g.deck = deckOf(4, g.rnd); g.hands = players.map(() => []); players.forEach((p, i) => { for (let k = 0; k < 5; k++) g.draw(i); g.hands[i].sort(byNum); });
      g.chief = g.turn; g.phase = 'crew'; g.crew = []; g.played = []; g.votes = [];
      g.won = (i) => g.winner != null && (i === g.mole) === (g.winner === g.mole);
      /* les équipes possibles : le chef et ses compagnons, codées en masque */
      const crews = (chief) => { const others = players.map((p, j) => j).filter((j) => j !== chief), out = []; const pick = (from, mask, left) => { if (!left) { out.push(mask); return; } for (let k = from; k <= others.length - left; k++) pick(k + 1, mask | (1 << others[k]), left - 1); }; pick(0, 1 << chief, g.size - 1); return out; };
      g.moves = (i) => {
        const out = [];
        if (g.phase === 'crew') crews(i).forEach((t) => out.push({ k: 'crew', t }));
        if (g.phase === 'play') g.hands[i].forEach((c, k) => out.push({ k: 'play', c: k }));
        if (g.phase === 'vote') players.forEach((p, j) => { if (j !== i) out.push({ k: 'vote', t: j }); });
        if (i === 0 && g.phase !== 'vote' && !g.flaired && g.last) g.last.crew.forEach((j) => { if (j) out.push({ k: 'flair', t: j }); });
        return out;
      };
      const rows = (extra) => players.map((p, i) => ({ name: i ? p.name : 'Toi', text: extra(i), ok: i !== g.mole, score: '' }));
      const resolve = () => {
        const total = g.played.reduce((s, x) => s + x.num, 0), ok = total >= g.goal;
        if (ok) g.good++; else { g.bad++; g.note(0, 'wrong'); }
        g.crew.forEach((j) => { g.sus[j] += ok ? -.35 / g.size : 1; });
        const shown = shuffle(g.played.map((x) => x.num), g.rnd);
        g.last = { crew: g.crew.slice(), played: g.played.slice(), ok, total, shown };
        g.log.push(ok);
        g.over = { title: (ok ? 'Mission réussie' : 'Mission ratée') + ' : ' + shown.join(' + ') + ' = ' + total + ' / ' + g.goal, rows: g.crew.map((j) => ({ name: j ? players[j].name : 'Toi', text: 'dans l\'équipe', ok, score: '' })) };
        if (g.bad >= g.fails) { g.winner = g.mole; g.over.title = g.bad + ' échecs : la Taupe était ' + players[g.mole].name; }
      };
      const tally = () => {
        const count = players.map(() => 0); /* ta voix compte double : c'est toi qui mènes l'enquête */
        g.votes.forEach((v) => { count[v.t] += v.by === 0 ? 2 : 1; });
        const top = Math.max(...count), tied = count.map((n, j) => j).filter((j) => count[j] === top), mine = g.votes.find((v) => v.by === 0);
        const out = tied.length === 1 ? tied[0] : mine && tied.includes(mine.t) ? mine.t : tied.find((j) => j !== g.mole);
        const caught = out === g.mole;
        if (mine && mine.t === g.mole) g.note(0, 'demasque'); else g.note(0, 'wrong');
        if (caught && !g.bad) g.note(0, 'sansfaute');
        g.winner = caught ? 0 : g.mole;
        g.over = { title: caught ? 'Démasquée : ' + players[g.mole].name : 'La Taupe s\'échappe : c\'était ' + players[g.mole].name, rows: rows((i) => { const v = g.votes.find((x) => x.by === i); return v ? 'vote ' + (v.t ? players[v.t].name : 'toi') : ''; }) };
      };
      g.deal = () => {
        if (!g.over) return;
        g.over = null; g.round++;
        g.crew = []; g.played = [];
        if (g.good >= g.wins) { g.phase = 'vote'; g.votes = []; g.turn = 0; return; }
        g.phase = 'crew'; g.chief = (g.chief + 1) % g.N; g.turn = g.chief;
      };
      g.apply = (i, m) => {
        if (m.k === 'flair') { const mine = g.last.played.find((x) => x.by === m.t).num, low = Math.min(...g.last.played.map((x) => x.num)); g.flaired = true; g.sniff = { t: m.t, low: mine === low }; if (m.t === g.mole && mine === low) g.note(0, 'flairer'); return { k: 'flair', t: m.t, low: mine === low }; }
        if (m.k === 'crew') { g.crew = players.map((p, j) => j).filter((j) => m.t & (1 << j)); g.crew.sort((a, b) => ((a - i + g.N) % g.N) - ((b - i + g.N) % g.N)); g.phase = 'play'; g.turn = g.crew[0]; return { k: 'crew', crew: g.crew }; }
        if (m.k === 'play') {
          const card = g.hands[i].splice(m.c, 1)[0]; g.heap.push(card); g.played.push({ by: i, num: card.num }); g.draw(i); g.hands[i].sort(byNum);
          if (g.played.length < g.crew.length) g.turn = g.crew[g.played.length]; else resolve();
          return { k: 'play', num: card.num };
        }
        g.votes.push({ by: i, t: m.t });
        if (g.votes.length < g.N) g.turn = (i + 1) % g.N; else tally();
        return { k: 'vote', t: m.t };
      };
      return g;
    },
    bot(g, i, rnd) {
      const moves = g.moves(i).filter((m) => m.k !== 'flair'), mole = i === g.mole, s = sharp(g.players[i].lvl);
      /* un joueur simulé (place 0) se sert de son flair */
      if (i === 0 && g.moves(0).some((m) => m.k === 'flair') && rnd() < s) { const f = g.moves(0).filter((m) => m.k === 'flair').sort((a, b) => g.sus[b.t] - g.sus[a.t])[0]; return f; }
      const doubt = (j) => g.sus[j] + (i === 0 && g.sniff && g.sniff.t === j ? (g.sniff.low ? .6 : -.4) : 0);
      if (g.phase === 'crew') {
        if (mole || rnd() > s) return moves[rnd() * moves.length | 0];
        const cost = (m) => g.players.reduce((t, p, j) => t + (j !== i && (m.t & (1 << j)) ? doubt(j) : 0), 0) + rnd() * .25;
        return moves.map((m) => [m, cost(m)]).sort((a, b) => a[1] - b[1])[0][0];
      }
      if (g.phase === 'play') {
        const n = moves.length;
        if (mole && rnd() < (LIE[g.players[i].lvl] || .65)) return moves[rnd() < .75 ? 0 : 1];
        if (!mole && rnd() > s) return moves[rnd() * n | 0];
        /* un loyal donne fort : sa meilleure ou sa deuxième carte (les autres cartes sont cachées) */
        return moves[n - 1 - (rnd() < .3 ? 1 : 0)];
      }
      if (mole) { const list = moves.filter((m) => m.t !== g.mole); return list.sort((a, b) => g.sus[b.t] - g.sus[a.t] + (rnd() - .5))[0]; }
      const noise = (1 - s) * (i ? 1.8 : .8);
      return moves.map((m) => [m, doubt(m.t) + (rnd() - .5) * noise]).sort((a, b) => b[1] - a[1])[0][0];
    },
    view(g, T) {
      const name = (j) => (j ? g.players[j].name : 'toi');
      const track = Array.from({ length: g.wins + g.fails - 1 }, (x, k) => '<i class="' + (g.log[k] === true ? 'ok' : g.log[k] === false ? 'ko' : '') + '">' + (g.log[k] === true ? '✓' : g.log[k] === false ? '✕' : k + 1) + '</i>').join('');
      const last = g.last ? '<p class="tb-last">Dernière : ' + g.last.crew.map(name).join(', ') + ' → ' + g.last.shown.join(' · ') + ' (' + g.last.total + ')</p>' : '';
      const sniff = g.sniff ? '<p class="tb-sniff">👃 ' + g.players[g.sniff.t].name + (g.sniff.low ? ' avait posé la plus faible.' : ' n\'avait pas posé la plus faible.') + '</p>' : '';
      const state = g.phase === 'vote' ? 'Qui est la Taupe ? Votez.' : g.phase === 'play' ? 'Équipe : ' + g.crew.map(name).join(', ') : (g.chief ? g.players[g.chief].name + ' choisit l\'équipe' : 'Choisis ton équipe');
      return {
        big: '✓ ' + g.good + ' / ' + g.wins + ' · ✕ ' + g.bad + ' / ' + g.fails, small: 'objectif de mission : ' + g.goal,
        opp: (j) => ({ em: g.phase !== 'vote' && g.crew.includes(j) ? '🕯️ en mission' : g.chief === j && g.phase === 'crew' ? '👑 chef' : '·', sub: g.votes.some((v) => v.by === j) ? '🗳️' : '' }),
        mid: '<div class="tb-track">' + track + '</div><p class="tb-pick">' + state + '</p>' + last + sniff + '<p class="tb-help">Les cartes d\'une mission sont mélangées avant d\'être montrées. La Taupe veut les rater… sans se faire voir.</p>',
        me: '', look: true,
        hint: g.phase === 'crew' ? 'Choisis qui part avec toi.' : g.phase === 'play' ? 'Touche une carte, puis envoie-la.' : 'Désigne la Taupe.',
        label: (m) => (m.k === 'play' ? '🕯️ Envoyer le ' + g.hands[0][m.c].num : m.k === 'vote' ? '🗳️ ' + g.players[m.t].name : m.k === 'flair' ? '👃 Flairer ' + g.players[m.t].name : '👥 Avec ' + g.players.map((p, j) => j).filter((j) => j && (m.t & (1 << j))).map(name).join(' + ')),
        say: (i, r) => { const n = who(g, i); if (r.k === 'crew') return n + (i ? ' envoie : ' : ' envoies : ') + r.crew.map(name).join(', ') + '.'; if (r.k === 'play') return n + (i ? ' pose une carte.' : ' poses un ' + r.num + '.'); if (r.k === 'flair') return 'Tu flaires ' + g.players[r.t].name + '.'; return n + (i ? ' vote contre ' : ' votes contre ') + name(r.t) + '.'; }
      };
    }
  };

  /* ================= La Surenchère ================= */
  const SUR = {
    name: 'La Surenchère',
    Engine(players, opts, rnd) {
      const g = base(players, opts, rnd); g.limit = g.opts.limit || 12; g.ash = players.map(() => 0);
      const start = g.turn;
      /* avance donnée au joueur : les adversaires partent avec quelques braises */
      if (g.opts.head) players.forEach((p, i) => { if (i) g.ash[i] = g.opts.head; });
      g.deal = () => {
        if (g.over) g.round++;
        g.over = null; g.nb = 0; g.top = null; g.pot = 0; g.deck = deckOf(4, g.rnd); g.heap = [];
        g.hands = players.map(() => []); players.forEach((p, i) => { for (let k = 0; k < (g.opts.cards || 7); k++) g.draw(i); g.hands[i].sort(byNum); });
        g.turn = (start + g.round - 1) % g.N;
      };
      const beats = (n, count) => !g.top || (count === 2 ? g.top.n === 1 || n > g.top.num : g.top.n === 1 && n > g.top.num);
      g.moves = (i) => {
        const out = [], h = g.hands[i];
        h.forEach((c, k) => {
          if (beats(c.num, 1)) out.push({ k: 'one', c: k });
          if (h.some((d, x) => x !== k && d.num === c.num) && beats(c.num, 2)) out.push({ k: 'two', c: k });
        });
        if (g.top) out.push({ k: 'cash' });
        return out;
      };
      const close = (w) => {
        players.forEach((p, i) => { if (w !== i) g.ash[i] += g.hands[i].length; });
        if (w === 0) g.note(0, 'vide');
        g.over = { title: (w == null ? 'La manche s\'arrête' : w ? g.players[w].name + ' vide sa main' : 'Tu vides ta main'), rows: players.map((p, i) => ({ name: i ? p.name : 'Toi', text: '+' + g.hands[i].length + ' braise(s)', ok: i === w, score: '🔥 ' + g.ash[i] + ' / ' + g.limit })) };
        if (g.ash.some((v) => v >= g.limit) || g.round >= (g.opts.max || 6)) {
          g.winner = best(players.map((p, j) => j), (j) => -g.ash[j] * 100 + (j === w ? 10 : 0) - (j ? 0 : .5), g.rnd);
          if (g.winner === 0 && g.ash[0] <= g.limit / 2) g.note(0, 'froid');
        }
      };
      g.apply = (i, m) => {
        const h = g.hands[i];
        if (m.k === 'cash') {
          const got = g.pot; g.ash[i] += got; g.pot = 0; g.top = null; g.note(i, 'wrong');
          if (i !== 0 && got >= 4) g.note(0, 'piege');
          if (g.ash[i] >= g.limit) close(null);
          return { k: 'cash', got };
        }
        const card = h[m.c], used = [card]; if (m.k === 'two') used.push(h.find((d, x) => x !== m.c && d.num === card.num));
        const cut = m.k === 'two' && g.top && g.top.n === 1;
        used.forEach((c) => { g.heap.push(h.splice(h.indexOf(c), 1)[0]); });
        g.top = { num: card.num, n: used.length }; g.pot += used.length + (used.length === 2 ? 2 : 0);
        if (cut) g.note(i, 'coupe');
        const r = { k: m.k, num: card.num, cut };
        if (!h.length) { close(i); return r; }
        if (++g.nb >= 80) { close(null); return r; }
        g.turn = (i + 1) % g.N;
        return r;
      };
      g.deal();
      return g;
    },
    bot(g, i, rnd) {
      const moves = g.moves(i), h = g.hands[i], s = sharp(g.players[i].lvl);
      if (rnd() > s) return moves[rnd() * moves.length | 0];
      const num = (m) => h[m.c].num, ones = moves.filter((m) => m.k === 'one').sort((a, b) => num(a) - num(b)), twos = moves.filter((m) => m.k === 'two').sort((a, b) => num(a) - num(b));
      const paired = (n) => h.filter((c) => c.num === n).length > 1;
      if (!g.top) return twos.length && num(twos[0]) <= 8 ? twos[0] : ones.find((m) => !paired(num(m))) || ones[0];
      if (twos.length && h.length === 2) return twos[0];
      const single = ones.find((m) => !paired(num(m)));
      if (single && !(num(single) >= 11 && g.pot <= 2 && h.length > 3)) return single;
      if (twos.length && (g.pot >= 3 || h.length <= 4)) return twos[0];
      const cash = moves.find((m) => m.k === 'cash');
      if (cash && g.pot <= 2) return cash;
      return single || ones[0] || twos[0] || cash;
    },
    view(g, T) {
      return {
        big: '🔥 ' + g.ash[0] + ' / ' + g.limit, small: 'à ' + g.limit + ' braises quelque part, le moins brûlé gagne',
        opp: (i) => ({ em: '🔥 ' + g.ash[i] + ' · 🂠 ' + g.hands[i].length, sub: '' }),
        mid: '<div class="tb-pile">' + (g.top ? T.card(g.top.num, 60) + (g.top.n === 2 ? T.card(g.top.num, 60) : '') : '<span class="tb-empty">Pli vide</span>') + '</div><p class="tb-pick">Dans le pli : <b>' + g.pot + '</b> braise(s)</p><p class="tb-help">Plus fort, ou une paire qui coupe. Sinon tu encaisses le pli et tu relances.</p>',
        me: '🔥 ' + g.ash[0], hint: g.top ? 'Surenchéris, ou encaisse.' : 'À toi de relancer.',
        label: (m) => (m.k === 'cash' ? '🔥 J\'encaisse (' + g.pot + ')' : m.k === 'two' ? '📣 Paire de ' + g.hands[0][m.c].num : '📣 Poser le ' + g.hands[0][m.c].num),
        say: (i, r) => { const n = who(g, i); if (r.k === 'cash') return n + (i ? ' encaisse ' : ' encaisses ') + r.got + ' braise(s).'; return n + (r.cut ? (i ? ' coupe avec une paire de ' : ' coupes avec une paire de ') + r.num : (i ? ' pose ' : ' poses ') + (r.k === 'two' ? 'une paire de ' : 'un ') + r.num) + '.'; }
      };
    }
  };

  Object.assign(A.games, { constell: CONSTELL, taupe: TAUPE, surench: SUR });
})();
