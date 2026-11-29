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
  const titleName = (c) => 'Champion ' + info(c).full;
  /* les objets de saison sont connus de tous les téléphones (pour les voir sur les autres joueurs) ; ils ne sont listés que si on les a */
  function ensure() {
    if (!window.TPCos) return;
    const now = Math.max(code(new Date()), FIRST);
    for (let c = FIRST; c <= now; c = c % 100 === 12 ? c + 89 : c + 1) items(c).forEach((it) => {
      if (!TPCos.byId[it.id]) TPCos.byId[it.id] = it;
      const list = TPCos.KINDS[it.kind].list; if (TPTr.owns(it.id) && !list.some((x) => x.id === it.id)) list.push(TPCos.byId[it.id]);
    });
  }
  function roll(d) { const s = S(), c = code(d || new Date()); if (s.seaId !== c) { s.seaId = c; s.seaPts = 0; s.seaDay = 0; s.seaDayPts = 0; } }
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
      if (i === 5) { s.flags['st' + s.seaId] = 1; msgs.push('🎖️ Titre : ' + titleName(s.seaId)); }
    }
    if (msgs.length) ensure();
    return msgs;
  }
  const gamePoints = (g) => (g.won ? 30 : 10) + 5 * (g.myTrios || []).length + (g.online ? 10 : 0);
  const titles = () => Object.keys((S().flags) || {}).filter((k) => /^st\d{4}$/.test(k)).map((k) => ({ name: titleName(+k.slice(2)), hint: 'Rang Champion', ok: true, v: 1, need: 1, x: true }));
  function state() { roll(); const s = S(), r = rankOf(s.seaPts), nx = RANKS[r + 1]; const d = new Date(), end = new Date(d.getFullYear(), d.getMonth() + 1, 1); return { info: info(s.seaId), pts: s.seaPts, rank: r, next: nx || null, days: Math.max(1, Math.ceil((end - d) / 86400000)) }; }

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
    const reward = (i) => (i === 3 ? '🖼️ ' + it[0].name : i === 4 ? '✨ ' + it[1].name : i === 5 ? '🎖️ Titre « ' + titleName(st.info.code) + ' »' : '');
    m.innerHTML = '<div class="sheet setsheet v70sheet" style="--sa:' + st.info.col[1] + '"><h3>' + st.info.icon + ' Saison ' + st.info.name + '</h3><p class="tdesc">' + st.info.month + ' · encore ' + st.days + ' jour' + (st.days > 1 ? 's' : '') + '</p>' +
      '<div class="seanow"><i>' + RANKS[st.rank][1] + '</i><b>' + RANKS[st.rank][0] + '</b><small>' + st.pts + ' points</small>' + (st.next ? bar(st.pts - RANKS[st.rank][2], st.next[2] - RANKS[st.rank][2]) + '<small>Encore ' + (st.next[2] - st.pts) + ' pour ' + st.next[0] + '</small>' : '<small>Rang le plus haut !</small>') + '</div>' +
      '<div class="ranks">' + RANKS.map((r, i) => '<div class="' + (i <= st.rank ? 'on' : '') + (i === st.rank ? ' cur' : '') + '"><i>' + r[1] + '</i><span><b>' + r[0] + '</b>' + (reward(i) ? '<em>' + reward(i) + '</em>' : '') + '</span><small>' + r[2] + ' pts</small></div>').join('') + '</div>' +
      '<p class="tdesc">Victoire : 30 points · partie perdue : 10 · +5 par trio · +10 en ligne · défis : jusqu\'à 100 points par jour.<br>Le mois prochain, tout repart à zéro avec de nouvelles récompenses.</p>' +
      '<h4 class="trh">📅 Ma série de connexion</h4>' + days(s.logN || 1, true) + '<p class="tdesc">Meilleure série : ' + s.logBest + ' jour' + (s.logBest > 1 ? 's' : '') + '. Une fois par semaine, un jour au hasard donne 1,5 fois plus de jetons.</p>' +
      '<button type="button" class="big neon small" data-x="1">Retour</button></div>';
    m.classList.remove('hidden');
  }
  /* menu principal */
  function home() {
    const b = $('#hm-boost'); if (b) b.classList.toggle('hidden', !TPTr.boosted());
    const r = $('#hm-rank'); if (r) { const st = state(); r.textContent = RANKS[st.rank][1] + ' ' + RANKS[st.rank][0]; }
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
  window.TPSeason = { RANKS, THEMES, DAYNAMES, login, state, add, gamePoints, titles, items, info, ensure, open, home, check, showLogin, titleName };
  ensure();
  const bs = $('#btn-season'); if (bs) bs.onclick = open;
  /* la connexion est comptée une fois toute la page prête */
  if (document.readyState === 'complete') setTimeout(check, 0); else window.addEventListener('load', check);
})();
