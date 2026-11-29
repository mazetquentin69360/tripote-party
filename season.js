/* v70 : série de connexion, jour boosté et rangs saisonniers (un mois = une saison). Tout est stocké avec les trophées (tp_tr). */
(function () {
  const $ = (q) => document.querySelector(q);
  const S = () => TPTr.get();
  const num = (d) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const DAYNAMES = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

  /* ── Série de connexion : 1 à 7 jetons, +1 le 7e jour, puis on recommence ; un jour manqué = retour au jour 1 ── */
  const REW = (n) => n + (n === 7 ? 1 : 0);
  function login(now) {
    const s = S(), d = now || new Date(), today = num(d);
    if (s.logDay >= today) return null;
    const y = num(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1)), cont = s.logDay === y;
    s.logN = cont ? (s.logN % 7) + 1 : 1; s.logRow = cont ? s.logRow + 1 : 1;
    s.logDay = today; s.logTotal++; s.logBest = Math.max(s.logBest, s.logRow);
    const base = REW(s.logN), tk = TPTr.gain(base); s.tk += tk;
    if (window.TPDefis) TPDefis.login(s);
    monthly({ login: 1 }).forEach((m) => TPTr.say(m));
    TPTr.commit();
    return { day: s.logN, base, tk, boost: TPTr.boosted() };
  }

  /* ── Saisons ── */
  const THEMES = [
    ['❄️', 'Givre', ['#e0f2fe', '#38bdf8', '#1e3a8a']], ['💘', 'Cœur', ['#fecdd3', '#f43f5e', '#881337']], ['🌱', 'Sève', ['#d9f99d', '#22c55e', '#14532d']],
    ['🌦️', 'Giboulée', ['#e0e7ff', '#818cf8', '#312e81']], ['🌸', 'Floraison', ['#fce7f3', '#f472b6', '#9d174d']], ['☀️', 'Solstice', ['#fef9c3', '#facc15', '#c2410c']],
    ['🌊', 'Lagon', ['#cffafe', '#06b6d4', '#164e63']], ['🔥', 'Brasier', ['#fde047', '#ef4444', '#7f1d1d']], ['🍇', 'Vendange', ['#e9d5ff', '#9333ea', '#4c1d95']],
    ['🎃', 'Citrouille', ['#fed7aa', '#f97316', '#431407']], ['🍂', 'Brume', ['#f1f5f9', '#94a3b8', '#334155']], ['⭐', 'Étoile', ['#fff7c2', '#fbbf24', '#1d4ed8']]
  ];
  const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  /* v71 : un titre par rang et par mois (Bronze → Champion) */
  const SNAMES = [
    ['Flocon', 'Patineur', 'Bonhomme de neige', 'Ours polaire', 'Seigneur du givre'], ['Admirateur', 'Charmeur', 'Cœur vaillant', 'Cupidon d\'or', 'Âme sœur'],
    ['Jeune pousse', 'Jardinier', 'Bourgeon d\'or', 'Druide', 'Esprit de la sève'], ['Goutte d\'eau', 'Parapluie hardi', 'Arc-en-ciel', 'Dompteur d\'orage', 'Maître des averses'],
    ['Pâquerette', 'Fleuriste', 'Bouquet royal', 'Papillon d\'or', 'Reine des fleurs'], ['Rayon de soleil', 'Bronzé', 'Plein midi', 'Feu de la St-Jean', 'Roi Soleil'],
    ['Baigneur', 'Plongeur', 'Surfeur', 'Corsaire du lagon', 'Triton'], ['Étincelle', 'Torche', 'Volcan', 'Salamandre', 'Maître du brasier'],
    ['Grappillon', 'Vendangeur', 'Maître de chai', 'Grand cru', 'Roi des vignes'], ['Petit monstre', 'Sorcier', 'Vampire', 'Faucheur', 'Seigneur citrouille'],
    ['Promeneur', 'Guetteur', 'Veilleur de nuit', 'Spectre', 'Maître des brumes'], ['Lutin', 'Comète', 'Constellation', 'Supernova', 'Étoile suprême']
  ];
  /* v71 : le gros défi du mois (50 jetons) : [texte, ce qu'on compte, objectif] */
  const MQ = [
    ['Terminer 40 parties', 'played', 40], ['Gagner 10 parties en équipe', 'teamwin', 10], ['Gagner 12 parties contre des bots Difficile ou Très dur', 'hardwin', 12],
    ['Réussir 25 trios de 9 à 12', 'high', 25], ['Se connecter 20 jours', 'login', 20], ['Gagner 8 parties en moins de 4 minutes', 'fast', 8],
    ['Retourner 800 cartes', 'flips', 800], ['Gagner 12 parties à 5 ou 6 joueurs', 'bigwin', 12], ['Terminer 4 tournois', 'tour', 4],
    ['Gagner 7 parties avec 2 ratés maximum', 'calm', 7], ['Gagner 20 parties', 'wins', 20], ['Réussir 80 trios', 'trios', 80]
  ];
  const MQTK = 50;
  /* nom, icône, points nécessaires */
  const RANKS = [['Bronze', '🥉', 0], ['Argent', '🥈', 300], ['Or', '🥇', 800], ['Platine', '💠', 1600], ['Diamant', '💎', 2800], ['Champion', '👑', 4500]];
  const FIRST = 2611; /* première saison : novembre 2026 */
  const code = (d) => (d.getFullYear() % 100) * 100 + d.getMonth() + 1;
  const info = (c) => { const m = (c % 100) - 1, y = Math.floor(c / 100), t = THEMES[m]; return { code: c, icon: t[0], name: t[1], full: t[1] + ' ' + y, month: MONTHS[m] + ' 20' + y, col: t[2] }; };
  /* récompenses exclusives : cadre (Platine), aura (Diamant), titre (Champion) */
  const AURA_STYLE = ['stars waves', 'waves orbit', 'orbit stars', 'rays stars', 'stars rays', 'rays waves', 'waves stars', 'flames rays', 'orbit waves', 'flames orbit', 'waves rays', 'stars orbit'];
  const FRAME_STYLE = ['glow gems', 'double gems', 'glow double', 'solid gems', 'double glow', 'glow gems', 'dash gems', 'flame gems', 'gems glow', 'flame double', 'double gems', 'gems glow'];
  const items = (c) => {
    const i = info(c), m = (c % 100) - 1;
    return [{ id: 'f' + c, kind: 'frame', name: 'Cadre ' + i.full, rar: 'legendaire', style: FRAME_STYLE[m], c: i.col, orn: i.icon, price: 0, season: c },
      { id: 'au' + c, kind: 'aura', name: 'Aura ' + i.full, rar: 'legendaire', style: AURA_STYLE[m], c: [i.col[0], i.col[1]], price: 0, season: c }];
  };
  const titleName = (c, r) => (r === undefined || r === 5 ? 'Champion ' + info(c).name : SNAMES[(c % 100) - 1][r]) + ' ' + Math.floor(c / 100);
  const quest = (c) => { const q = MQ[(c % 100) - 1]; return { text: q[0], kind: q[1], need: q[2], tk: MQTK }; };
  const nextCode = (c) => (c % 100 === 12 ? c + 89 : c + 1);
  const rankFlag = (c, r) => (r === 5 ? 'st' + c : 'sr' + c + '_' + r);
  /* fait avancer le gros défi du mois ; inc = { type: quantité } */
  function monthly(inc) {
    roll(); const s = S(), q = quest(s.seaId), n = inc[q.kind] || 0;
    if (!n || s.mqDone) return [];
    s.mqV = Math.min(q.need, s.mqV + n);
    if (s.mqV < q.need) return [];
    s.mqDone = 1; const tk = TPTr.gain(MQTK); s.tk += tk; s.mqWon++;
    return ['🏆 Gros défi du mois réussi : +' + tk + ' 🪙'];
  }
  function monthlyGame(g) {
    const w = g.won ? 1 : 0, mt = g.myTrios || [];
    return monthly({ played: 1, wins: w, trios: mt.length, high: mt.filter((n) => n >= 9).length, flips: g.flips || 0, teamwin: w && g.team ? 1 : 0, hardwin: w && !g.online && (g.lv === 'hard' || g.lv === 'expert') ? 1 : 0,
      fast: w && g.dur > 0 && g.dur < 240 ? 1 : 0, bigwin: w && g.players >= 5 ? 1 : 0, tour: g.tour && g.tour.over ? 1 : 0, calm: w && (g.misses || 0) <= 2 ? 1 : 0 });
  }
  /* titres gagnés dans le mois en cours (dès qu'on a au moins 1 point) */
  function keep(s) { if (s.seaPts > 0) for (let i = 0; i <= rankOf(s.seaPts); i++) s.flags[rankFlag(s.seaId, i)] = 1; }
  /* les objets de saison sont connus de tous les téléphones (pour les voir sur les autres joueurs) ; ils ne sont listés que si on les a */
  function ensure() {
    if (!window.TPCos) return;
    const now = Math.max(code(new Date()), FIRST);
    for (let c = FIRST; c <= now; c = c % 100 === 12 ? c + 89 : c + 1) items(c).forEach((it) => {
      if (!TPCos.byId[it.id]) TPCos.byId[it.id] = it;
      const list = TPCos.KINDS[it.kind].list; if (TPTr.owns(it.id) && !list.some((x) => x.id === it.id)) list.push(TPCos.byId[it.id]);
    });
  }
  function roll(d) { const s = S(), c = code(d || new Date()); if (s.seaId !== c) { s.seaId = c; s.seaPts = 0; s.seaDay = 0; s.seaDayPts = 0; s.mqV = 0; s.mqDone = 0; } }
  const rankOf = (p) => RANKS.reduce((a, r, i) => (p >= r[2] ? i : a), 0);
  const CHALLENGE_CAP = 100; /* points de saison maximum par jour avec les défis */
  /* ajoute des points ; renvoie les messages (changement de rang) */
  function add(n, fromChallenges) {
    const s = S(); roll();
    if (fromChallenges) { const t = num(new Date()); if (s.seaDay !== t) { s.seaDay = t; s.seaDayPts = 0; } n = Math.max(0, Math.min(n, CHALLENGE_CAP - s.seaDayPts)); s.seaDayPts += n; }
    const before = rankOf(s.seaPts); s.seaPts += n; const after = rankOf(s.seaPts), msgs = [];
    s.seaBest = Math.max(s.seaBest, after);
    for (let i = before + 1; i <= after; i++) {
      msgs.push(RANKS[i][1] + ' Rang ' + RANKS[i][0] + ' atteint !');
      const it = items(s.seaId);
      if (i === 3 || i === 4) { const o = it[i - 3]; if (!TPTr.owns(o.id)) { s.own[o.id] = 0; msgs.push('🎁 Récompense : ' + o.name); } }
      msgs.push('🎖️ Titre : ' + titleName(s.seaId, i));
    }
    keep(s);
    if (msgs.length) ensure();
    return msgs;
  }
  const gamePoints = (g) => (g.won ? 30 : 10) + 5 * (g.myTrios || []).length + (g.online ? 10 : 0);
  /* les 12 mois à partir de maintenant, plus les titres gagnés avant */
  function titles() {
    roll(); const s = S(), seen = {}, out = [], codes = [];
    Object.keys(s.flags || {}).forEach((k) => { const m = /^s(?:t(\d{4})|r(\d{4})_\d)$/.exec(k); if (m) codes.push(+(m[1] || m[2])); });
    for (let i = 0, c = Math.max(s.seaId, FIRST); i < 12; i++, c = nextCode(c)) codes.push(c);
    codes.sort((a, b) => a - b).forEach((c) => {
      if (seen[c]) return; seen[c] = 1; const cur = c === s.seaId;
      RANKS.forEach((r, i) => {
        const ok = !!s.flags[rankFlag(c, i)]; if (c < s.seaId && !ok) return;
        const need = Math.max(1, r[2]);
        out.push({ name: titleName(c, i), hint: 'Rang ' + r[0] + ' en ' + info(c).month, ok, v: ok ? need : cur ? Math.min(s.seaPts, need) : 0, need, x: true, season: c });
      });
    });
    return out;
  }
  function state() { roll(); const s = S(); keep(s); const r = rankOf(s.seaPts), nx = RANKS[r + 1]; const d = new Date(), end = new Date(d.getFullYear(), d.getMonth() + 1, 1); return { info: info(s.seaId), pts: s.seaPts, rank: r, next: nx || null, days: Math.max(1, Math.ceil((end - d) / 86400000)) }; }

  /* ── Fenêtres ── */
  const bar = (v, max) => '<div class="trp"><s style="width:' + Math.min(100, Math.round(v / (max || 1) * 100)) + '%"></s></div>';
  const days = (n, done) => '<div class="lgdays">' + [1, 2, 3, 4, 5, 6, 7].map((k) => '<div class="' + (k < n || (done && k === n) ? 'got' : '') + (k === n ? ' now' : '') + '"><small>Jour ' + k + '</small><i>' + (k < n || (done && k === n) ? '✅' : k === 7 ? '🎁' : '🪙') + '</i><b>' + REW(k) + '</b></div>').join('') + '</div>';
  function modal(id) { let m = document.getElementById(id); if (!m) { m = document.createElement('div'); m.id = id; m.className = 'modal hidden'; $('#app').appendChild(m); m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-x]')) m.classList.add('hidden'); }); } return m; }
  function showLogin(r) {
    const m = modal('dailym');
    m.innerHTML = '<div class="sheet setsheet v70sheet"><h3>📅 Série de connexion</h3><p class="lgbig">Jour ' + r.day + ' : <b>+' + r.tk + ' 🪙</b></p>' + (r.boost ? '<p class="boostline">⚡ Jour boosté : ' + r.base + ' × 1,5</p>' : '') + days(r.day, true) + '<p class="tdesc">Reviens demain pour la suite. Un jour manqué et la série repart au jour 1.</p><button type="button" class="big neon small" data-x="1">Super !</button></div>';
    m.classList.remove('hidden');
  }
  function open() {
    const st = state(), s = S(), m = modal('seasonm'), it = items(st.info.code);
    const reward = (i) => '🎖️ « ' + titleName(st.info.code, i) + ' »' + (i === 3 ? '<br>🖼️ ' + it[0].name : i === 4 ? '<br>✨ ' + it[1].name : '');
    const q = quest(st.info.code), L = TPTr.level(), T = TPTr.titles(), mine = window.TPProfile ? TPProfile.title() : L.title;
    const general = '<h4 class="trh">⭐ Niveau général</h4><div class="genbox"><b class="lvn">' + L.n + '</b><div><strong>' + mine + '</strong>' + bar(L.xp - L.from, L.to - L.from) + '<small>' + T.filter((t) => t.ok).length + ' / ' + T.length + ' titres</small></div></div><button type="button" class="big ghost small" data-titles="1">🎖️ Voir tous mes titres</button>';
    const mq = '<div class="mqbox' + (s.mqDone ? ' done' : '') + '"><b>🏆 Gros défi du mois</b><span>' + q.text + '</span>' + bar(s.mqV, q.need) + '<small>' + (s.mqDone ? '✅ Réussi' : s.mqV + ' / ' + q.need + ' · récompense ' + TPTr.gain(q.tk) + ' 🪙') + '</small></div>';
    let year = '';
    for (let i = 0, c = st.info.code; i < 12; i++, c = nextCode(c)) { const x = info(c); year += '<div class="' + (i ? '' : 'cur') + '"><i>' + x.icon + '</i><span><b>' + x.name + '</b><small>' + x.month + '</small><em>' + quest(c).text + ' · 50 🪙</em></span></div>'; }
    m.innerHTML = '<div class="sheet setsheet v70sheet" style="--sa:' + st.info.col[1] + '">' + general + '<h3>' + st.info.icon + ' Saison ' + st.info.name + '</h3><p class="tdesc">' + st.info.month + ' · encore ' + st.days + ' jour' + (st.days > 1 ? 's' : '') + '</p>' +
      '<div class="seanow"><i>' + RANKS[st.rank][1] + '</i><b>' + RANKS[st.rank][0] + '</b><small>' + st.pts + ' points</small>' + (st.next ? bar(st.pts - RANKS[st.rank][2], st.next[2] - RANKS[st.rank][2]) + '<small>Encore ' + (st.next[2] - st.pts) + ' pour ' + st.next[0] + '</small>' : '<small>Rang le plus haut !</small>') + '</div>' +
      mq + '<div class="ranks">' + RANKS.map((r, i) => '<div class="' + (i <= st.rank ? 'on' : '') + (i === st.rank ? ' cur' : '') + '"><i>' + r[1] + '</i><span><b>' + r[0] + '</b>' + (reward(i) ? '<em>' + reward(i) + '</em>' : '') + '</span><small>' + r[2] + ' pts</small></div>').join('') + '</div>' +
      '<p class="tdesc">Victoire : 30 points · partie perdue : 10 · +5 par trio · +10 en ligne · défis : jusqu\'à 100 points par jour.<br>Le mois prochain, tout repart à zéro avec de nouvelles récompenses.</p>' +
      '<h4 class="trh">📅 Ma série de connexion</h4>' + days(s.logN || 1, true) + '<p class="tdesc">Meilleure série : ' + s.logBest + ' jour' + (s.logBest > 1 ? 's' : '') + '. Une fois par semaine, un jour au hasard donne 1,5 fois plus de jetons.</p>' +
      '<h4 class="trh">🗓️ Les 12 prochains mois</h4><div class="year">' + year + '</div>' +
      '<button type="button" class="big neon small" data-x="1">Retour</button></div>';
    m.classList.remove('hidden');
    const tb = m.querySelector('[data-titles]'); if (tb) tb.onclick = () => { m.classList.add('hidden'); if (window.TPProfile) TPProfile.titlesPage(); };
  }
  /* menu principal */
  function home() {
    const b = $('#hm-boost'); if (b) b.classList.toggle('hidden', !TPTr.boosted());
    const r = $('#hm-rank'); if (r) { const st = state(); r.textContent = st.info.icon + ' ' + RANKS[st.rank][0]; }
    const g = $('#hm-title'); if (g) g.textContent = window.TPProfile ? TPProfile.title() : TPTr.level().title;
    const lv = $('#hm-lvl'); if (lv) lv.textContent = TPTr.level().n;
  }
  let waiting = null;
  function popupWhenFree() {
    if (!waiting) return;
    const intro = $('#intro'), h = $('#home');
    if ((intro && !intro.classList.contains('hidden')) || !h || h.classList.contains('hidden') || document.querySelector('.modal:not(.hidden)')) { setTimeout(popupWhenFree, 700); return; }
    const r = waiting; waiting = null; showLogin(r);
  }
  function check() { try { roll(); const r = login(); if (r) { waiting = r; setTimeout(popupWhenFree, 900); } home(); if (r && window.TPApp) TPApp.refresh(); } catch (e) {} }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  window.TPSeason = { MQ, SNAMES, quest, monthly, monthlyGame, RANKS, THEMES, DAYNAMES, login, state, add, gamePoints, titles, items, info, ensure, open, home, check, showLogin, titleName };
  ensure();
  const bs = $('#btn-season'); if (bs) bs.onclick = open;
  /* les « ? » du menu */
  const HELP = {
    troph: ['🏅 Trophées', 'Des médailles (bronze, argent, or, coupe) gagnées en jouant. Elles donnent des jetons et font monter ton niveau général. Chaque jour, 3 trophées du jour sont proposés.'],
    defis: ['🎯 Défis', '25 000 défis rangés par catégorie : chaque ligne monte d\'un niveau à la fois. Ils donnent des points de saison (100 maximum par jour) et 2 jetons tous les 10 niveaux. Les 100 objets : un défi difficile par objet, un seul objet par jour. Les 100 réunis rapportent 500 jetons.'],
    titres: ['⭐ Général et mois', 'Général : ton niveau et tes titres, gardés pour toujours. Mois : ton rang de saison, de Bronze à Champion, remis à zéro chaque mois, avec un titre par rang et un gros défi qui rapporte 50 jetons. Les jours boostés, les jetons sont multipliés par 1,5.']
  };
  function help(k) { const h = HELP[k], m = modal('helpqm'); m.innerHTML = '<div class="sheet setsheet v70sheet"><h3>' + h[0] + '</h3><p>' + h[1] + '</p><button type="button" class="big neon small" data-x="1">OK</button></div>'; m.classList.remove('hidden'); }
  document.querySelectorAll('[data-hq]').forEach((b) => { b.onclick = () => help(b.dataset.hq); });
  /* la connexion est comptée une fois toute la page prête */
  if (document.readyState === 'complete') setTimeout(check, 0); else window.addEventListener('load', check);
})();
