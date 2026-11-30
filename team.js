/* v58 : mode Équipes « grand format » — salle d'équipe, ligue, missions, passes décisives, jauge, MVP.
   Les cartes et les règles ne changent pas : tout ceci est de l'habillage et des récompenses. */
(function () {
  const ANIMALS = [['🦈', 'Les Requins'], ['🐉', 'Les Dragons'], ['🦁', 'Les Lions'], ['🐺', 'Les Loups'], ['🦅', 'Les Aigles'], ['🐯', 'Les Tigres'], ['🦊', 'Les Renards'], ['🐻', 'Les Ours'], ['🦄', 'Les Licornes'], ['🐍', 'Les Serpents'], ['🐼', 'Les Pandas'], ['🦂', 'Les Scorpions']];
  const NAMES = ANIMALS.slice(0, 3);
  /* 3 animaux différents, un par équipe */
  function animals(a) { const r = []; for (let t = 0; t < 3; t++) { let v = a && Number.isInteger(a[t]) && ANIMALS[a[t]] ? a[t] : -1; if (v < 0 || r.indexOf(v) >= 0) { v = 0; while (r.indexOf(v) >= 0 || (a && a.indexOf(v) > t)) v++; } r.push(v); } return r; }
  function setAnimals(a) { animals(a).forEach((v, t) => { NAMES[t] = ANIMALS[v]; }); }
  /* choix dans une fenêtre : cur = animal actuel, taken = pris par les autres équipes */
  function pick(cur, taken, done) {
    const old = document.getElementById('anpick'); if (old) old.remove();
    const d = document.createElement('div'); d.id = 'anpick'; d.className = 'modal';
    d.innerHTML = '<div class="sheet setsheet"><h3>Choisis l\'animal</h3><div class="angrid">' + ANIMALS.map((x, i) => '<button type="button" data-an="' + i + '" class="' + (i === cur ? 'on' : '') + '"' + (taken.indexOf(i) >= 0 ? ' disabled' : '') + '><i>' + x[0] + '</i><small>' + x[1] + '</small></button>').join('') + '</div><button type="button" class="big ghost small" data-an="x">Retour</button></div>';
    d.onclick = (e) => { const b = e.target.closest('[data-an]'); if (!b && e.target !== d) return; d.remove(); if (b && b.dataset.an !== 'x') done(+b.dataset.an); };
    document.body.appendChild(d);
  }
  /* nom, icône, points nécessaires, jetons offerts à la montée */
  const LEAGUES = [['Bronze', '🥉', 0, 0], ['Argent', '🥈', 100, 15], ['Or', '🥇', 250, 25], ['Platine', '💠', 450, 40], ['Émeraude', '❇️', 575, 50], ['Diamant', '💎', 700, 60], ['Champions', '👑', 1000, 100], ['Légende', '🔱', 1500, 150]];
  const MISSIONS = [
    ['pass', '🎁', 'Réussissez une passe décisive', (c) => c.passes >= 1],
    ['both', '🤝', 'Chacun de vous deux marque un trio', (c) => c.both],
    ['first', '⚡', 'Marquez le premier trio de la partie', (c) => c.first],
    ['me2', '🔥', 'Réussis 2 trios toi-même', (c) => c.mine >= 2],
    ['wall', '🧱', 'Gagnez en laissant 1 trio maximum à chaque adversaire', (c) => c.won && c.oppMax <= 1],
    ['partner', '🙌', 'Ton partenaire marque un trio', (c) => c.partner >= 1]
  ];
  const PTS = { win: 30, loss: 8, trio: 3, pass: 3, mission: 10 }, MULT = { easy: .6, medium: 1, hard: 1.3, expert: 1.6 };
  let H = null, st = null, size = 4, mate = 1, animal = 0;
  try { const v = JSON.parse(localStorage.getItem('tp_team') || 'null'); if (v) { if (v.size === 6) size = 6; if (v.mate >= 1 && v.mate <= 12) mate = v.mate | 0; if (Number.isInteger(v.animal) && ANIMALS[v.animal]) animal = v.animal; } } catch (e) {}
  const keep = () => { try { localStorage.setItem('tp_team', JSON.stringify({ size, mate, animal })); } catch (e) {} };
  const pts = () => (window.TPTr ? TPTr.get().lg || 0 : 0);
  const leagueIdx = (p) => { let i = 0; LEAGUES.forEach((l, k) => { if (p >= l[2]) i = k; }); return i; };
  const label = () => { const p = pts(), l = LEAGUES[leagueIdx(p)]; return l[1] + ' Ligue ' + l[0] + ' · ' + p + ' pts'; };
  function leagueHtml(p) {
    const i = leagueIdx(p), l = LEAGUES[i], n = LEAGUES[i + 1];
    const pc = n ? Math.round((p - l[2]) / (n[2] - l[2]) * 100) : 100;
    return '<div class="lgbox"><i>' + l[1] + '</i><div class="trt"><b>Ligue ' + l[0] + '</b><div class="trp"><s style="width:' + pc + '%"></s></div><small>' + (n ? p + ' / ' + n[2] + ' pts · à la montée : +' + n[3] + ' 🪙' : p + ' pts · sommet atteint !') + '</small></div></div>';
  }
  /* ---------- Salle d'équipe ---------- */
  let mateOpen = false;
  const root = () => document.getElementById('teamhub');
  function open() {
    const el = root(); if (!el) return; const p = H.get(); if (!p) { H.edit(); return; }
    const sc = el.querySelector('.sheet') ? el.querySelector('.sheet').scrollTop : 0, cards = window.CARDS;
    el.innerHTML = '<div class="sheet setsheet thsheet"><h3>👥 Mode Équipes</h3>' +
      leagueHtml(pts()) +
      '<div class="lgsteps">' + LEAGUES.map((l, i) => '<span class="' + (i <= leagueIdx(pts()) ? 'on' : '') + '"><i>' + l[1] + '</i><small>' + l[0] + '</small></span>').join('') + '</div>' +
      (window.TPTables ? TPTables.card('teams', 'Équipes') : '') +
      '<div class="setsec"><div class="setlab">Format</div><div class="ths seg"><button type="button" data-size="4" class="' + (size === 4 ? 'on' : '') + '">2 contre 2</button><button type="button" data-size="6" class="' + (size === 6 ? 'on' : '') + '">2 contre 2 contre 2</button></div></div>' +
      '<div class="setsec"><div class="setlab">Mon partenaire</div><button type="button" class="matesel" data-t="mate" aria-expanded="' + mateOpen + '">' + H.av(mate) + '<b translate="no">' + cards[mate - 1].name + '</b><small>' + (mateOpen ? 'Choisis ▲' : 'Changer ▼') + '</small></button>' + (mateOpen ? '<div class="mates">' + cards.map((c, i) => '<button type="button" data-mate="' + (i + 1) + '" class="' + (mate === i + 1 ? 'on' : '') + '" aria-label="' + c.name + '">' + H.av(i + 1) + '<small translate="no">' + c.name + '</small></button>').join('') + '</div>' : '') + '</div>' +
      '<div class="setsec"><div class="setlab">Animal de mon équipe</div><button type="button" class="big ghost small anbtn" data-t="animal">' + ANIMALS[animal][0] + ' ' + ANIMALS[animal][1] + ' · changer</button></div>' +
      '<div class="setsec"><div class="setlab">Niveau des bots</div><div class="lvs"></div></div>' +
      '<div class="duo"><div class="duo-a">' + H.av(p.av, 'playing' + (window.TPCos ? TPCos.classes(TPCos.pack(p)) : '')) + '<b>' + (window.TPCos ? TPCos.nm(p.name, TPCos.pack(p)) : H.esc(p.name)) + '</b></div><i>🤝</i><div class="duo-a">' + H.av(mate, 'playing') + '<b translate="no">' + cards[mate - 1].name + '</b></div></div>' +
      '<button type="button" class="big neon" data-t="play">⚔️ Jouer maintenant</button>' +
      '<button type="button" class="big withfriend" data-t="online">👥 Jouer avec un ami<small>Un salon avec un code à partager</small></button>' +
      '<div class="gainsbox">' + TPTr.gainsBox(0, false, 'Équipe, avec 2 vraies personnes ou plus : points de ligue en plus (victoire, trios, passes, mission) et jetons à chaque promotion.') + '</div>' +
      '<div class="okbar"><button type="button" class="big ghost small" data-t="close">Retour</button></div></div>';
    el.classList.remove('hidden'); H.lvUi(); el.querySelector('.sheet').scrollTop = sc;
  }
  document.addEventListener('click', (e) => {
    const el = root(); if (!el || !e.target.closest || !e.target.closest('#teamhub')) return;
    if (e.target === el) { el.classList.add('hidden'); mateOpen = false; return; }
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.size) { size = +d.size; keep(); open(); }
    else if (d.mate) { mate = +d.mate; mateOpen = false; keep(); open(); }
    else if (d.t === 'mate') { mateOpen = !mateOpen; open(); }
    else if (d.t === 'close') { el.classList.add('hidden'); mateOpen = false; }
    else if (d.t === 'play') { el.classList.add('hidden'); mateOpen = false; H.play(size, mate, animal); }
    else if (d.t === 'online') { el.classList.add('hidden'); mateOpen = false; H.online(animal); }
    else if (d.t === 'animal') pick(animal, [], (v) => { animal = v; keep(); open(); });
  });
  /* ---------- Pendant la partie ---------- */
  function reset() { st = null; document.querySelectorAll('.tban').forEach((n) => n.remove()); }
  function state() { if (!st) { st = { m: MISSIONS[Math.floor(Math.random() * MISSIONS.length)], passes: 0, myPasses: 0, mine: 0, partner: 0, first: false, trios: 0, point: {} }; } return st; }
  const mission = () => state().m;
  const teamOf = (G, id) => { const p = G.player(id); return p ? p.team : -1; };
  const count = (G, t) => G.players.filter((p) => p.team === t).reduce((a, p) => a + (p.trios || []).length, 0);
  function banner(txt, cls) {
    const b = document.createElement('div'); b.className = 'tban ' + (cls || ''); b.textContent = txt;
    b.style.top = (13 + document.querySelectorAll('.tban').length * 8) + '%';
    document.body.appendChild(b); setTimeout(() => b.remove(), 2700);
  }
  function trio(d, G) {
    if (!G || !G.teams) return;
    const s = state(), me = G.player('me'), t = teamOf(G, d.pid), us = t === me.team;
    const pass = (d.parts || []).some((x) => x.from === 'hand' && x.pid !== d.pid && teamOf(G, x.pid) === t);
    const total = G.players.reduce((a, p) => a + (p.trios || []).length, 0);
    s.trios++;
    if (us) {
      if (total <= 1) s.first = true;
      if (pass) s.passes++;
      if (d.pid === 'me') s.mine++; else s.partner++;
      if (pass) banner('🎁 PASSE DÉCISIVE !', 'us'); else if (d.pid !== 'me') banner('🙌 Bravo partenaire !', 'us');
    } else if (pass) banner('🎁 Passe adverse', 'them');
    const n = count(G, t); if (n === 2 && !s.point[t]) { s.point[t] = 1; banner(us ? '🔥 BALLE DE MATCH pour vous !' : '⚠️ Balle de match adverse !', us ? 'us' : 'them'); }
  }
  /* jauge : une ligne par équipe, 3 cases à remplir */
  function hud(G, box, TM) {
    const me = G.player('me'), T = G.players.length / 2, s = state();
    let h = '';
    for (let t = 0; t < T; t++) {
      const tr = [].concat.apply([], G.players.filter((p) => p.team === t).map((p) => p.trios || []));
      h += '<div class="tg' + (me.team === t ? ' mine' : '') + (tr.length === 2 ? ' hot' : '') + '" style="--c:' + TM[t].c + '"><b>' + NAMES[t][0] + '</b>' + [0, 1, 2].map((k) => '<i class="' + (tr[k] ? 'on' : '') + '" translate="no">' + (tr[k] || '') + '</i>').join('') + '</div>';
    }
    const html = h + '<small class="tms">' + s.m[1] + ' ' + s.m[2] + '</small>';
    box.className = 'gauge'; if (box.dataset.h !== html) { box.innerHTML = html; box.dataset.h = html; }
  }
  /* écran « VS » d'avant-match : L = joueurs avec .team */
  function vs(L, myTeam, TM, look) {
    const T = L.length / 2, m = mission(); let cols = [];
    for (let k = 0; k < T; k++) { const t = (myTeam + k) % T; cols.push('<div class="tvs-c' + (t === myTeam ? ' mine' : '') + '" style="--c:' + TM[t].c + '"><i>' + NAMES[t][0] + '</i><b>' + NAMES[t][1] + '</b>' + L.filter((p) => p.team === t).map(look).join('') + '</div>'); }
    return '<div class="tvs n' + T + '">' + cols.join('<em>VS</em>') + '</div><div class="tvs-m"><small>Ta mission</small><b>' + m[1] + ' ' + m[2] + '</b><span>+10 pts de ligue (2 vraies personnes ou plus)</span></div>';
  }
  /* ---------- Fin de partie ---------- */
  function finish(G, info) {
    if (!G || !G.teams || G.teamWin == null || !window.TPTr) return null;
    const s = state(), me = G.player('me'), won = G.teamWin === me.team;
    const mates = G.players.filter((p) => p.team === me.team);
    const c = { passes: s.passes, mine: (me.trios || []).length, partner: mates.filter((p) => p.id !== me.id).reduce((a, p) => a + (p.trios || []).length, 0), first: s.first, won, oppMax: Math.max.apply(null, [0].concat(G.players.filter((p) => p.team !== me.team).map((p) => (p.trios || []).length))) };
    c.both = c.mine >= 1 && c.partner >= 1;
    const ok = !!s.m[3](c), pas = Math.min(3, s.passes), mult = MULT[info.lv] || 1;
    const real = (info.humans || 1) >= 2; /* bots seuls : ni points de ligue ni jetons */
    const points = !real ? 0 : Math.round(((won ? PTS.win : PTS.loss) + PTS.trio * c.mine + PTS.pass * pas + (ok ? PTS.mission : 0)) * mult);
    const before = leagueIdx(pts()), after = leagueIdx(pts() + points);
    let promo = 0; for (let i = before + 1; i <= after; i++) promo += LEAGUES[i][3];
    
    /* MVP : le plus de trios ; à égalité, avantage à l'équipe gagnante puis à celui qui a le moins de cartes */
    const mvp = G.players.slice().sort((a, b) => (b.trios || []).length - (a.trios || []).length || (b.team === G.teamWin) - (a.team === G.teamWin) || a.hand.length - b.hand.length)[0];
    const tokens = real ? promo : 0; const r = { won, points, tokens, passes: s.passes, mission: ok, m: s.m, promo: after > before ? LEAGUES[after] : null, real, mvp: mvp.id === me.id, mvpName: mvp.id === me.id ? null : mvp.name, mvpAv: mvp.avatar, mvpTrios: (mvp.trios || []).length, total: 0 };
    r.fresh = TPTr.team(r) || []; r.total = pts();
    st = null;
    return r;
  }
  function endHtml(r) {
    if (!r) return '';
    return '<div class="tend">' +
      (r.promo ? '<div class="tpromo">' + r.promo[1] + ' Promotion : Ligue ' + r.promo[0] + ' !</div>' : '') +
      '<div class="tgot"><span><b>+' + r.points + '</b><small>points de ligue</small></span>' + (r.tokens ? '<span><b>+' + r.tokens + ' 🪙</b><small>promotion</small></span>' : '') + '<span><b>' + r.passes + '</b><small>' + (r.passes > 1 ? 'passes' : 'passe') + '</small></span></div>' +
      (r.real ? '' : '<p class="tdesc">Points de ligue : seulement avec 2 vraies personnes ou plus.</p>') +
      '<p class="tmi' + (r.mission ? ' ok' : '') + '">' + (r.mission ? '✅ Mission réussie' : '❌ Mission ratée') + ' · ' + r.m[2] + '</p>' +
      '<p class="tmvp">🌟 MVP : ' + (r.mvp ? '<b>Toi !</b>' : '<b translate="no">' + H.esc(r.mvpName) + '</b>') + '</p>' +
      leagueHtml(r.total) + '</div>';
  }
  window.TPTeam = { init(h) { H = h; }, open, label, reset, mission, trio, hud, vs, finish, endHtml, NAMES, LEAGUES, ANIMALS, animals, setAnimals, pick };
})();
