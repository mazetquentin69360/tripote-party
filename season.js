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
    const base = REW(s.logN), tk = TPTr.gain(base); s.tk += tk; s.bonusXp = (s.bonusXp || 0) + tk; /* v1.2 : autant d'XP que de jetons */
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
  /* nom, icône, points nécessaires, clé fixe (les titres déjà gagnés gardent la leur), couleur */
  const RANKS = [['Bronze', '🥉', 0, 0, '#c2783f'], ['Argent', '🥈', 150, 1, '#cbd5e1'], ['Or', '🥇', 400, 2, '#facc15'], ['Platine', '💠', 800, 3, '#38bdf8'], ['Émeraude', '❇️', 1300, 'e', '#10b981'],
    ['Diamant', '💎', 2000, 4, '#818cf8'], ['Champion', '👑', 3000, 5, '#f59e0b'], ['Légende', '🔱', 4500, 'l', '#e879f9'],
    ['Cosmique', '🪐', 6500, 'c', '#fde68a'], ['Cosmique suprême', '🌠', 9000, 'k', '#a5b4fc']];
  const TKEYS = [2, 'l']; /* v1.2 : deux titres par mois, aux rangs Or et Légende */
  /* v1.4 : classement général, sur les points cumulés de tous les mois : [nom, icône, points, couleur] */
  const GRADES = [['Recrue', '🐣', 0, '#a8a29e'], ['Bois', '🪵', 100, '#a16207'], ['Pierre', '🪨', 250, '#9ca3af'], ['Cuivre', '🟤', 450, '#b45309'], ['Fer', '⚙️', 700, '#94a3b8'],
    ['Bronze', '🥉', 1000, '#c2783f'], ['Acier', '🔩', 1400, '#64748b'], ['Argent', '🥈', 1900, '#cbd5e1'], ['Or', '🥇', 2500, '#facc15'], ['Platine', '💠', 3200, '#38bdf8'],
    ['Quartz', '🔹', 4000, '#7dd3fc'], ['Ambre', '🔶', 5000, '#fb923c'], ['Topaze', '🟡', 6200, '#fde047'], ['Améthyste', '🟣', 7600, '#a855f7'], ['Saphir', '🔷', 9200, '#3b82f6'],
    ['Rubis', '♦️', 11000, '#ef4444'], ['Émeraude', '❇️', 13000, '#10b981'], ['Diamant', '💎', 15500, '#818cf8'], ['Obsidienne', '⚫', 18500, '#6b7280'], ['Cristal', '🔮', 22000, '#c084fc'],
    ['Maître', '🎓', 26000, '#22d3ee'], ['Champion', '👑', 37000, '#f59e0b'], ['Héros', '🦸', 44000, '#f87171'], ['Titan', '🗿', 52000, '#d6d3d1'],
    ['Mythe', '🐉', 61000, '#4ade80'], ['Légende', '🔱', 71000, '#e879f9'], ['Immortel', '♾️', 82000, '#2dd4bf'], ['Céleste', '☄️', 94000, '#93c5fd'], ['Cosmique', '🌌', 107000, '#8b5cf6'],
    ['Éternel', '🌟', 125000, '#fde047'],
  ['Grand prêtre', '📿', 220000, '#fbcfe8']];
  /* v1.9 : certains grades ont des sous-grades (on touche la case pour les voir) : indice du grade → [nom, points] */
  const SUBS = {
    'Cristal': [['Cristal 1', 22000], ['Cristal 2', 23300], ['Cristal voyant', 24600]],
    'Maître': [['Maître', 26000], ['Grand maître', 31000]],
    'Champion': [['Champion', 37000], ['Grand champion', 40500]],
    'Héros': [['Héros', 44000], ['Super-héros', 48000]],
    'Titan': [['Titan', 52000], ['Grand titan', 56500]],
    'Mythe': [['Mythe', 61000], ['Mythique', 64500], ['Mythe suprême', 68000]],
    'Légende': [['Légende 1', 71000], ['Légende vivante', 74500], ['Grande légende', 78000]],
    'Immortel': [['Immortel 1', 82000], ['Immortel 2', 86000], ['Immortel 3', 90000]],
    'Cosmique': [['Cosmique', 107000], ['Cosmique suprême', 116000]],
    'Éternel': [['Éternel 1', 125000], ['Éternel 2', 140000], ['Éternel 3', 157000], ['Éternel 4', 176000], ['Éternel suprême', 197000]],
    'Grand prêtre': [['Grand prêtre 1', 220000], ['Grand prêtre 2', 245000], ['Grand prêtre 3', 273000], ['Grand prêtre 4', 304000], ['Grand prêtre cosmique', 338000]]
  };
  function grade(p) {
    const i = GRADES.reduce((a, g, k) => (p >= g[2] ? k : a), 0), g = GRADES[i], subs = SUBS[g[0]];
    const lv = subs ? subs.reduce((a, x, k) => (p >= x[1] ? k : a), 0) : -1, ng = GRADES[i + 1];
    const next = subs && lv < subs.length - 1 ? { name: subs[lv + 1][0], pts: subs[lv + 1][1] } : ng ? { name: SUBS[ng[0]] ? SUBS[ng[0]][0][0] : ng[0], pts: ng[2] } : null;
    return { pts: p, i, lv, name: subs ? subs[lv][0] : g[0], icon: g[1], color: g[3], from: subs ? subs[lv][1] : g[2], next };
  }
  /* premier passage : le cumul part des points du mois en cours et du meilleur rang atteint les mois d'avant */
  function total(s) {
    if (s.totPts >= 0) return;
    const best = {};
    Object.keys(s.flags || {}).forEach((k) => { const m = /^s(?:t(\d{4})|r(\d{4})_([0-9el]))$/.exec(k); if (!m) return; const c = +(m[1] || m[2]); if (c === s.seaId) return; const key = m[1] ? '5' : m[3], r = RANKS.find((x) => String(x[3]) === key); if (r) best[c] = Math.max(best[c] || 0, r[2]); });
    s.totPts = Math.max(0, s.seaPts || 0) + Object.keys(best).reduce((a, c) => a + best[c], 0);
  }
  const gen = () => { roll(); return grade(S().totPts); };
  const FIRST = 2611; /* première saison : novembre 2026 */
  const code = (d) => (d.getFullYear() % 100) * 100 + d.getMonth() + 1;
  const info = (c) => { const m = (c % 100) - 1, y = Math.floor(c / 100), t = THEMES[m]; return { code: c, icon: t[0], name: t[1], full: t[1] + ' ' + y, month: MONTHS[m] + ' 20' + y, col: t[2] }; };
  /* récompenses exclusives : cadre (Platine), aura (Diamant), titres (Or, Légende) */
  const AURA_STYLE = ['stars waves', 'waves orbit', 'orbit stars', 'rays stars', 'stars rays', 'rays waves', 'waves stars', 'flames rays', 'orbit waves', 'flames orbit', 'waves rays', 'stars orbit'];
  const FRAME_STYLE = ['glow gems', 'double gems', 'glow double', 'solid gems', 'double glow', 'glow gems', 'dash gems', 'flame gems', 'gems glow', 'flame double', 'double gems', 'gems glow'];
  const items = (c) => {
    const i = info(c), m = (c % 100) - 1;
    return [{ id: 'f' + c, kind: 'frame', name: 'Cadre ' + i.full, rar: 'legendaire', style: FRAME_STYLE[m], c: i.col, orn: i.icon, price: 0, season: c },
      { id: 'au' + c, kind: 'aura', name: 'Aura ' + i.full, rar: 'legendaire', style: AURA_STYLE[m], c: [i.col[0], i.col[1]], price: 0, season: c }];
  };
  const titleName = (c, k) => (k === 'l' ? 'Légende ' + info(c).name : k === undefined || k === 5 ? 'Champion ' + info(c).name : SNAMES[(c % 100) - 1][k]) + ' ' + Math.floor(c / 100);
  const quest = (c) => { const q = MQ[(c % 100) - 1]; return { text: q[0], kind: q[1], need: q[2], tk: MQTK }; };
  const nextCode = (c) => (c % 100 === 12 ? c + 89 : c + 1);
  const rankFlag = (c, k) => (k === 5 ? 'st' + c : 'sr' + c + '_' + k);
  /* fait avancer le gros défi du mois ; inc = { type: quantité } */
  function monthly(inc) {
    roll(); const s = S(), q = quest(s.seaId), n = inc[q.kind] || 0;
    if (!n || s.mqDone) return [];
    s.mqV = Math.min(q.need, s.mqV + n);
    if (s.mqV < q.need) return [];
    s.mqDone = 1; s.bonusXp = (s.bonusXp || 0) + 2; const tk = TPTr.gain(MQTK); s.tk += tk; s.mqWon++;
    return ['🏆 Gros défi du mois réussi : +' + tk + ' 🪙'];
  }
  function monthlyGame(g) {
    const w = g.won ? 1 : 0, mt = g.myTrios || [];
    return monthly({ played: 1, wins: w, trios: mt.length, high: mt.filter((n) => n >= 9).length, flips: g.flips || 0, teamwin: w && g.team ? 1 : 0, hardwin: w && !g.online && (g.lv === 'hard' || g.lv === 'expert') ? 1 : 0,
      fast: w && g.dur > 0 && g.dur < 240 ? 1 : 0, bigwin: w && g.players >= 5 ? 1 : 0, tour: g.tour && g.tour.over ? 1 : 0, calm: w && (g.misses || 0) <= 2 ? 1 : 0 });
  }
  /* titres et récompenses du mois en cours (selon le rang atteint) */
  function keep(s) {
    if (!(s.seaPts > 0)) return; const r = rankOf(s.seaPts);
    for (let i = 0; i <= r; i++) { const k = RANKS[i][3]; if (TKEYS.includes(k)) s.flags[rankFlag(s.seaId, k)] = 1; if (k === 3 || k === 4) { const id = items(s.seaId)[k - 3].id; if (!TPTr.owns(id)) s.own[id] = 0; } }
  }
  /* les objets de saison sont connus de tous les téléphones (pour les voir sur les autres joueurs) ; ils ne sont listés que si on les a */
  function ensure() {
    if (!window.TPCos) return;
    const now = Math.max(code(new Date()), FIRST);
    for (let c = FIRST; c <= now; c = c % 100 === 12 ? c + 89 : c + 1) items(c).forEach((it) => {
      if (!TPCos.byId[it.id]) TPCos.byId[it.id] = it;
      const list = TPCos.KINDS[it.kind].list; if (TPTr.owns(it.id) && !list.some((x) => x.id === it.id)) list.push(TPCos.byId[it.id]);
    });
  }
  function roll(d) { const s = S(), c = code(d || new Date()); total(s); if (s.seaId !== c) { s.seaId = c; s.seaPts = 0; s.seaDay = 0; s.seaDayPts = 0; s.mqV = 0; s.mqDone = 0; s.dfc = 0; } }
  const rankOf = (p) => RANKS.reduce((a, r, i) => (p >= r[2] ? i : a), 0);
  const CHALLENGE_CAP = 100; /* points de saison maximum par jour avec les défis */
  /* ajoute des points ; renvoie les messages (changement de rang) */
  function add(n, fromChallenges) {
    const s = S(); roll();
    if (fromChallenges) { const t = num(new Date()); if (s.seaDay !== t) { s.seaDay = t; s.seaDayPts = 0; } n = Math.max(0, Math.min(n, CHALLENGE_CAP - s.seaDayPts)); s.seaDayPts += n; }
    const before = rankOf(s.seaPts), g0 = grade(s.totPts); s.seaPts += n; s.totPts += n; const after = rankOf(s.seaPts), msgs = [], g1 = grade(s.totPts);
    if (g1.i !== g0.i || g1.lv !== g0.lv) msgs.push(g1.icon + ' Classement général : ' + g1.name + ' !');
    s.seaBest = Math.max(s.seaBest, after);
    for (let i = before + 1; i <= after; i++) {
      msgs.push(RANKS[i][1] + ' Rang ' + RANKS[i][0] + ' atteint !');
      const k = RANKS[i][3];
      if (k === 3 || k === 4) { const o = items(s.seaId)[k - 3]; if (!TPTr.owns(o.id)) { s.own[o.id] = 0; msgs.push('🎁 Récompense : ' + o.name); } }
      if (TKEYS.includes(k)) msgs.push('🎖️ Titre : ' + titleName(s.seaId, k));
    }
    keep(s);
    if (msgs.length) ensure();
    return msgs;
  }
  /* 2.17 : points ajoutés seulement au classement général (points d'Aventure), sans toucher à la saison */
  function addTotal(n) { const s = S(); roll(); const g0 = grade(s.totPts); s.totPts += Math.max(0, n | 0); const g1 = grade(s.totPts), msgs = []; if (g1.i !== g0.i || g1.lv !== g0.lv) msgs.push(g1.icon + ' Classement général : ' + g1.name + ' !'); keep(s); if (msgs.length) ensure(); return msgs; }
  /* v1.4 : 10 défis réussis = 1 point de saison et 1 XP */
  function defis(n) { roll(); const s = S(); s.dfc = (s.dfc || 0) + n; const p = Math.floor(s.dfc / 10); s.dfc %= 10; s.bonusXp = (s.bonusXp || 0) + p; const before = s.seaPts, ranks = p ? add(p, true) : []; return { pts: s.seaPts - before, xp: p, ranks }; }
  const gamePoints = (g) => TPTr.gains(g.humans, g.won).pts;
  /* les 12 mois à partir de maintenant, plus les titres gagnés avant */
  function titles() {
    roll(); const s = S(), seen = {}, out = [], codes = [];
    Object.keys(s.flags || {}).forEach((k) => { const m = /^s(?:t(\d{4})|r(\d{4})_[0-9el])$/.exec(k); if (m) codes.push(+(m[1] || m[2])); });
    for (let i = 0, c = Math.max(s.seaId, FIRST); i < 12; i++, c = nextCode(c)) codes.push(c);
    codes.sort((a, b) => a - b).forEach((c) => {
      if (seen[c]) return; seen[c] = 1; const cur = c === s.seaId;
      [0, 1, 2, 3, 4, 5, 'l'].forEach((k) => {
        const ok = !!s.flags[rankFlag(c, k)]; if (!ok && (c < s.seaId || !TKEYS.includes(k))) return;
        const r = RANKS.find((x) => x[3] === k), need = Math.max(1, r[2]);
        out.push({ name: titleName(c, k), hint: 'Rang ' + r[0] + ' en ' + info(c).month, ok, v: ok ? need : cur ? Math.min(s.seaPts, need) : 0, need, x: true, season: c });
      });
    });
    return out;
  }
  function state() { roll(); const s = S(); keep(s); const r = rankOf(s.seaPts), nx = RANKS[r + 1]; const d = new Date(), end = new Date(d.getFullYear(), d.getMonth() + 1, 1); return { info: info(s.seaId), pts: s.seaPts, rank: r, next: nx || null, days: Math.max(1, Math.ceil((end - d) / 86400000)) }; }

  /* ── Fenêtres ── */
  const bar = (v, max) => '<div class="trp"><s style="width:' + Math.min(100, Math.round(v / (max || 1) * 100)) + '%"></s></div>';
  const days = (n, done) => '<div class="lgdays">' + [1, 2, 3, 4, 5, 6, 7].map((k) => '<div class="' + (k < n || (done && k === n) ? 'got' : '') + (k === n ? ' now' : '') + '"><small>Jour ' + k + '</small><i>' + (k < n || (done && k === n) ? '✅' : k === 7 ? '🎁' : '🪙') + '</i><b>' + REW(k) + ' 🪙</b><em>+' + REW(k) + ' XP</em></div>').join('') + '</div>';
  function modal(id) { let m = document.getElementById(id); if (!m) { m = document.createElement('div'); m.id = id; m.className = 'modal hidden'; $('#app').appendChild(m); m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-x]')) m.classList.add('hidden'); }); } return m; }
  function showLogin(r) {
    const m = modal('dailym');
    m.innerHTML = '<div class="sheet setsheet v70sheet"><h3>📅 Série quotidienne</h3><p class="lgbig">Jour ' + r.day + ' : <b>+' + r.tk + ' 🪙 · +' + r.tk + ' XP</b></p>' + (r.boost ? '<p class="boostline">⚡ Jour boosté : ' + r.base + ' × 1,5</p>' : '') + days(r.day, true) + '<p class="tdesc">Reviens demain pour la suite. Un jour manqué et la série repart au jour 1.</p><button type="button" class="big neon small" data-x="1">Super !</button></div>';
    m.classList.remove('hidden');
  }
  /* ── Classement : Général, Saison, Amis ── */
  let tab = 'season', view = '', help = false, fsub = 'season';
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const helpBtn = (text) => '<button type="button" class="dfq" data-help="1">' + (help ? '✖ Fermer l’explication' : '❓ Explication') + '</button>' + (help ? '<p class="tdesc dfhow">' + text + '</p>' : '');
  const nf = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  /* une case de classement */
  const cell = (icon, name, sub, pts, color, on, cur, attr) => '<' + (attr ? 'button type="button" ' + attr : 'div') + ' class="rung' + (on ? ' got' : '') + (cur ? ' here' : '') + '" style="--rc:' + color + '"><i>' + icon + '</i><span><b>' + name + '</b>' + (sub ? '<em>' + sub + '</em>' : '') + (cur ? '<u>📍 Tu es ici</u>' : '') + '</span><small>' + nf(pts) + ' pts</small></' + (attr ? 'button' : 'div') + '>';
  function genHtml() {
    const g = gen(), L = TPTr.level(), T = TPTr.titles(), mine = window.TPProfile ? TPProfile.title() : L.title;
    return '<div class="rkhero" style="--rc:' + g.color + '"><small>⭐ Classement général · points cumulés</small><i>' + g.icon + '</i><strong>' + g.name + '</strong><small>' + nf(g.pts) + ' points au total</small>' + (g.next ? bar(g.pts - g.from, g.next.pts - g.from) + '<small>Encore ' + nf(g.next.pts - g.pts) + ' pour ' + g.next.name + '</small>' : '<small>Le sommet !</small>') + '</div>' +
      '<button type="button" class="rkbtn wide" data-titles="1"><i>🎖️</i><b>Mes titres</b><small>' + T.filter((t) => t.ok).length + ' / ' + T.length + ' · ' + esc(mine) + ' · niveau ' + L.n + '</small></button>' +
      '<div class="ladder">' + GRADES.map((x, i) => cell(x[1], x[0], SUBS[x[0]] ? 'Toucher pour voir ' + SUBS[x[0]].length + ' niveaux ›' : '', x[2], x[3], i <= g.i, i === g.i, SUBS[x[0]] ? 'data-v="g' + i + '"' : '')).reverse().join('') + '</div>' +
      helpBtn('Tous les points de saison gagnés s’additionnent ici, mois après mois. Ce total ne repart jamais à zéro.');
  }
  function subHtml(i) {
    const g = gen(), x = GRADES[i], subs = SUBS[x[0]];
    return '<h3>' + x[1] + ' ' + x[0] + '</h3><p class="tdesc">Tu as ' + nf(g.pts) + ' points.</p><div class="ladder">' + subs.map((v, l) => cell(x[1], v[0], '', v[1], x[3], g.pts >= v[1], g.i === i && g.lv === l)).reverse().join('') + '</div>';
  }
  function seaHtml() {
    const st = state(), s = S(), it = items(st.info.code), q = quest(st.info.code), r = RANKS[st.rank], nx = st.next;
    const reward = (k) => (TKEYS.includes(k) ? '🎖️ « ' + titleName(st.info.code, k) + ' »' : k === 3 ? '🖼️ ' + it[0].name : k === 4 ? '✨ ' + it[1].name : '');
    return '<div class="rkhero" style="--rc:' + r[4] + ';--sa:' + st.info.col[1] + '"><small>' + st.info.icon + ' Saison ' + st.info.name + ' · ' + st.info.month + ' · encore ' + st.days + ' jour' + (st.days > 1 ? 's' : '') + '</small><i>' + r[1] + '</i><strong>' + r[0] + '</strong><small>' + st.pts + ' points</small>' + (nx ? bar(st.pts - r[2], nx[2] - r[2]) + '<small>Encore ' + (nx[2] - st.pts) + ' pour ' + nx[1] + ' ' + nx[0] + '</small>' : '<small>Rang le plus haut !</small>') + '</div>' +
      '<div class="rkbtns"><button type="button" class="rkbtn" data-v="year"><i>📅</i><b>Les 12 mois</b></button><button type="button" class="rkbtn" data-v="streak"><i>🔥</i><b>Série quotidienne</b><small>Jour ' + (s.logN || 1) + ' / 7</small></button></div>' +
      '<div class="mqbox' + (s.mqDone ? ' done' : '') + '"><b>🏆 Gros défi du mois</b><span>' + q.text + '</span>' + bar(s.mqV, q.need) + '<small>' + (s.mqDone ? '✅ Réussi' : s.mqV + ' / ' + q.need + ' · récompense ' + TPTr.gain(q.tk) + ' 🪙') + '</small></div>' +
      '<div class="ladder">' + RANKS.map((x, i) => cell(x[1], x[0], reward(x[3]), x[2], x[4], i <= st.rank, i === st.rank)).reverse().join('') + '</div>' +
      helpBtn('Parties : 2 vraies personnes 30 points (10 si perdue), 3 ou plus 40 (15 si perdue), avec des bots seuls 0.<br>Défis : 10 défis réussis = 1 point et 1 XP. Le défi en or du jour = 3 points. 100 points de défis maximum par jour.<br>Le mois prochain, tout repart à zéro.');
  }
  function friendsHtml() {
    const st = state(), L = TPTr.level(), p = (window.TPFriends && TPFriends.people()) || [], me = (window.TPProfile && TPProfile.card()) || {};
    const season = fsub === 'season';
    const rows = [{ me: true, name: 'Toi', av: TPFriends && TPFriends.myAv(), data: me }].concat(p).map((f) => {
      const d = f.data, ok = !!d && (season ? d.sea === st.info.code : d.tot >= 0), gd = ok && !season ? grade(d.tot) : null;
      const val = !ok ? -1 : season ? d.pts : d.tot;
      const rk = ok && season ? RANKS[rankOf(d.pts)] : null;
      return { f, val, look: f.me ? (me.look || '') : (f.look || ''), text: !ok ? (d ? 'Pas à jour' : 'Pas encore de profil') : season ? rk[1] + ' ' + rk[0] : gd.icon + ' ' + gd.name, num: !ok ? '—' : nf(season ? d.pts : d.tot) + ' pts' };
    }).sort((a, b) => b.val - a.val);
    return '<div class="rkseg"><button type="button" data-fs="season" class="' + (season ? 'on' : '') + '">🗓️ Saison</button><button type="button" data-fs="general" class="' + (season ? '' : 'on') + '">⭐ Général</button></div>' +
      '<ol class="rklist">' + rows.map((r, i) => '<li class="' + (r.f.me ? 'mine' : '') + '"><b class="pos">' + (r.val < 0 ? '·' : ['🥇', '🥈', '🥉'][i] || i + 1) + '</b>' + TPFriends.av(r.f.av || 13, window.TPCos ? TPCos.classes(r.look) : '') + '<span><b>' + (window.TPCos ? TPCos.nm(r.f.name, r.look) : esc(r.f.name)) + '</b><small>' + r.text + (!r.f.me && r.f.at && r.val >= 0 ? ' · vu le ' + new Date(r.f.at).toLocaleDateString('fr-FR') : '') + '</small></span><em>' + r.num + '</em></li>').join('') + '</ol>' +
      (p.length ? '' : '<p class="tdesc">Ajoute des amis avec le bouton en haut à droite du menu.</p>') +
      helpBtn('Le classement montre le dernier profil reçu de chaque ami. Pour le mettre à jour, ton ami doit avoir le jeu ouvert (version 1.4 ou plus pour le général).');
  }
  function yearHtml() {
    let year = '';
    for (let i = 0, c = state().info.code; i < 12; i++, c = nextCode(c)) { const x = info(c); year += '<div class="' + (i ? '' : 'cur') + '" style="--sa:' + x.col[1] + '"><i>' + x.icon + '</i><span><b>' + x.name + '</b><small>' + x.month + '</small><em>' + quest(c).text + ' · 50 🪙</em></span></div>'; }
    return '<h3>📅 Les 12 mois</h3><div class="year">' + year + '</div>';
  }
  function streakHtml() {
    const s = S();
    return '<h3>🔥 Série quotidienne</h3>' + days(s.logN || 1, true) + '<p class="tdesc">Chaque jour : autant d’XP que de jetons. Meilleure série : ' + s.logBest + ' jour' + (s.logBest > 1 ? 's' : '') + '.<br>Une fois par semaine, un jour au hasard donne 1,5 fois plus.</p>';
  }
  function render(keepScroll) {
    const m = modal('seasonm'), old = m.querySelector('.sheet'), sc = keepScroll && old ? old.scrollTop : 0;
    const body = view ? (view === 'year' ? yearHtml() : view[0] === 'g' ? subHtml(+view.slice(1)) : streakHtml()) + '<div class="okbar"><button type="button" class="big neon small okbtn" data-v="">OK</button></div>' :
      '<h3>🏆 Classement</h3><div class="rktabs">' + [['general', '⭐', 'Général'], ['season', '🗓️', 'Saison'], ['friends', '👥', 'Amis']].map((t) => '<button type="button" data-st="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '"><i>' + t[1] + '</i>' + t[2] + '</button>').join('') + '</div>' +
      (tab === 'general' ? genHtml() : tab === 'friends' ? friendsHtml() : seaHtml()) + '<div class="okbar"><button type="button" class="big neon small" data-x="1">OK</button></div>';
    m.innerHTML = '<div class="sheet setsheet v70sheet rksheet">' + body + '</div>';
    m.querySelector('.sheet').scrollTop = sc;
  }
  let after = null;
  function open(t, then) {
    tab = typeof t === 'string' ? t : 'season'; view = ''; help = false; after = then || null;
    const m = modal('seasonm');
    if (!m.dataset.wired) {
      m.dataset.wired = '1';
      m.addEventListener('click', (e) => {
        if (e.target === m) { after = null; return; }
        const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
        if (d.x) { const f = after; after = null; if (f) f(); return; }
        if (d.st) { tab = d.st; help = false; render(); if (tab === 'friends' && window.TPFriends) TPFriends.refreshAll(); }
        else if (d.v !== undefined) { view = d.v; render(); }
        else if (d.fs) { fsub = d.fs; render(true); }
        else if (d.help) { help = !help; render(true); }
        else if (d.titles) { m.classList.add('hidden'); const f = after; if (window.TPProfile) TPProfile.titlesPage(() => open('general', f)); }
      });
    }
    render(); m.classList.remove('hidden');
  }
  /* appelé quand le profil d'un ami arrive */
  function refresh() { const m = document.getElementById('seasonm'); if (m && m.classList && !m.classList.contains('hidden') && tab === 'friends' && !view) render(true); }
  /* menu principal */
  function home() {
    const b = $('#hm-boost'); if (b) b.classList.toggle('hidden', !TPTr.boosted());
    const r = $('#hm-rank'); if (r) { const st = state(); r.textContent = st.info.icon + ' ' + RANKS[st.rank][0]; }
    const g = $('#hm-title'); if (g) { const x = gen(); g.textContent = x.icon + ' ' + x.name; }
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
  window.TPSeason = { GRADES, SUBS, grade, gen, defis, addTotal, refresh, TKEYS, MQ, SNAMES, quest, monthly, monthlyGame, RANKS, THEMES, DAYNAMES, login, state, add, gamePoints, titles, items, info, ensure, open, home, check, showLogin, titleName };
  ensure();
  const bs = $('#btn-season'); if (bs) bs.onclick = () => open();
  /* la connexion est comptée une fois toute la page prête */
  if (document.readyState === 'complete') setTimeout(check, 0); else window.addEventListener('load', check);
})();
