/* v1.2 : 5 défis du jour + 1 défi en or, 100 défis de saison, 50 défis du mois et 20 trophées de saison. Tout est stocké avec les trophées (tp_tr). */
(function () {
  const WHAT = {
    played: ['🎮', (n) => 'Terminer ' + n + (n > 1 ? ' parties' : ' partie')], wins: ['🏆', (n) => 'Gagner ' + n + (n > 1 ? ' parties' : ' partie')],
    trios: ['✨', (n) => 'Réussir ' + n + (n > 1 ? ' trios' : ' trio')], flips: ['🃏', (n) => 'Retourner ' + n + (n > 1 ? ' cartes' : ' carte')],
    low: ['🐜', (n) => 'Réussir ' + n + (n > 1 ? ' trios' : ' trio') + ' de 1 à 4'], mid: ['🎯', (n) => 'Réussir ' + n + (n > 1 ? ' trios' : ' trio') + ' de 5 à 8'],
    high: ['🐘', (n) => 'Réussir ' + n + (n > 1 ? ' trios' : ' trio') + ' de 9 à 12'], seven: ['7️⃣', (n) => 'Réussir ' + n + (n > 1 ? ' trios' : ' trio') + ' de 7'],
    calm: ['🧊', (n) => 'Gagner ' + n + ' fois avec 4 ratés ou moins'], quick: ['⚡', (n) => 'Gagner ' + n + ' fois en moins de 4 minutes'],
    big: ['👥', (n) => 'Terminer ' + n + (n > 1 ? ' parties' : ' partie') + ' à 5 ou 6 joueurs'], hard: ['😈', (n) => 'Terminer ' + n + (n > 1 ? ' parties' : ' partie') + ' contre des bots Difficile ou Très dur'],
    nomiss: ['💎', (n) => 'Gagner ' + n + ' fois sans aucun raté'], hardwin: ['🐲', (n) => 'Gagner ' + n + ' fois contre des bots Difficile ou Très dur'],
    teamwin: ['⚔️', (n) => 'Gagner ' + n + (n > 1 ? ' parties' : ' partie') + ' en équipe'], onlinewin: ['🌐', (n) => 'Gagner ' + n + (n > 1 ? ' parties' : ' partie') + ' en ligne'],
    streak3: ['🌋', (n) => 'Faire ' + n + (n > 1 ? ' séries' : ' série') + ' de 3 victoires d\'affilée']
  };
  /* défis du jour : 5 tirés chaque jour, tous sur des compteurs différents */
  const POOL = [['played', 3], ['wins', 1], ['trios', 4], ['flips', 40], ['low', 1], ['mid', 1], ['high', 1], ['seven', 1], ['calm', 1], ['quick', 1], ['big', 1], ['hard', 1]];
  /* 100 défis de saison : 10 compteurs × 10 paliers */
  const STEPS = {
    played: [1, 3, 5, 8, 12, 16, 20, 25, 30, 40], wins: [1, 2, 3, 4, 6, 8, 10, 12, 15, 20], trios: [2, 5, 8, 12, 18, 25, 32, 40, 50, 60], flips: [20, 50, 100, 150, 200, 300, 400, 500, 650, 800],
    low: [1, 2, 3, 4, 6, 8, 10, 13, 16, 20], mid: [1, 2, 3, 4, 6, 8, 10, 13, 16, 20], high: [1, 2, 3, 4, 6, 8, 10, 13, 16, 20], seven: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    calm: [1, 2, 3, 4, 5, 6, 8, 10, 12, 15], quick: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  };
  const QUESTS = [];
  for (let i = 0; i < 10; i++) Object.keys(STEPS).forEach((k) => QUESTS.push({ id: k + '_' + i, k, n: STEPS[k][i] }));
  const TRO = [['played', 15], ['played', 35], ['wins', 8], ['wins', 25], ['trios', 30], ['trios', 70], ['flips', 500], ['flips', 1000], ['low', 15], ['mid', 15], ['high', 15], ['seven', 8], ['calm', 8], ['quick', 8], ['nomiss', 2], ['hardwin', 5], ['teamwin', 5], ['onlinewin', 5], ['big', 10], ['streak3', 3]]
    .map((x) => ({ id: x[0] + '_' + x[1], k: x[0], n: x[1] }));
  /* v1.2 : défi en or du jour (3 points) */
  const GPOOL = [['wins', 2], ['trios', 6], ['played', 5], ['flips', 80], ['low', 2], ['mid', 2], ['high', 2]];
  /* v1.2 : 50 défis du mois : 5 compteurs fixes + 5 qui changent avec la saison, paliers différents des 100 défis */
  const MSTEPS = {
    big: [1, 3, 6, 12, 20], hard: [1, 3, 6, 12, 20], hardwin: [1, 2, 3, 6, 10], teamwin: [1, 2, 4, 7, 10], nomiss: [1, 2, 3, 4, 5],
    played: [2, 7, 10, 18, 35], wins: [5, 7, 9, 11, 18], trios: [3, 10, 15, 28, 45], flips: [30, 75, 250, 450, 700], low: [5, 7, 9, 11, 18], mid: [5, 7, 9, 11, 18], high: [5, 7, 9, 11, 18], seven: [11, 12, 13, 14, 15], calm: [7, 9, 11, 13, 18], quick: [11, 12, 13, 14, 15]
  };
  const DXP = 2, DTK = 2, QXP = 2, GPTS = 3, TXP = 10, TTK = 5;
  const text = (q) => WHAT[q.k][1](q.n), icon = (q) => WHAT[q.k][0];
  const dayNum = (d) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const monthNum = (d) => d.getFullYear() * 100 + d.getMonth() + 1;
  const hash = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  function daily(num) {
    const left = POOL.slice(), out = [];
    for (let i = 0; i < 5; i++) { const x = left.splice(hash('dq:' + num + ':' + i) % left.length, 1)[0]; out.push({ id: x[0] + '_' + x[1], k: x[0], n: x[1] }); }
    return out;
  }
  const gold = (num) => { const x = GPOOL[hash('gold:' + num) % GPOOL.length]; return { id: 'g_' + x[0] + '_' + x[1], k: x[0], n: x[1] }; };
  function month(mo) {
    const base = Object.keys(STEPS), m = (mo % 100) - 1, keys = ['big', 'hard', 'hardwin', 'teamwin', 'nomiss'].concat([0, 1, 2, 3, 4].map((i) => base[(m + i * 2) % base.length])), out = [];
    for (let i = 0; i < 5; i++) keys.forEach((k) => out.push({ id: k + '_' + MSTEPS[k][i], k, n: MSTEPS[k][i] }));
    return out;
  }
  function roll(s, d) {
    const day = dayNum(d || new Date()), mo = monthNum(d || new Date());
    if (s.dqd !== day) { s.dqd = day; s.dqc = {}; s.dqx = {}; }
    if (s.scm !== mo) { s.scm = mo; s.sc = {}; s.sd = {}; s.std = {}; s.md = {}; }
  }
  /* fin de partie : inc = { compteur: quantité } ; renvoie les messages */
  function game(s, inc, d) {
    roll(s, d);
    Object.keys(WHAT).forEach((k) => { const v = inc[k] || 0; if (v) { s.dqc[k] = (s.dqc[k] || 0) + v; s.sc[k] = (s.sc[k] || 0) + v; } });
    const msgs = [], win = (list, box, done) => list.filter((q) => !done[q.id] && (box[q.k] || 0) >= q.n).map((q) => { done[q.id] = 1; return q; });
    const a = win(daily(s.dqd), s.dqc, s.dqx), g = win([gold(s.dqd)], s.dqc, s.dqx), b = win(QUESTS, s.sc, s.sd), e = win(month(s.scm), s.sc, s.md), c = win(TRO, s.sc, s.std);
    if (a.length) { const tk = TPTr.gain(DTK * a.length); s.tk += tk; s.bonusXp += DXP * a.length; msgs.push('📅 ' + (a.length > 1 ? a.length + ' défis du jour réussis' : 'Défi du jour : ' + text(a[0])) + ' · +' + DXP * a.length + ' XP · +' + tk + ' 🪙'); }
    if (g.length) { s.bonusXp += DXP; const before = s.seaPts, ranks = window.TPSeason ? TPSeason.add(GPTS, true) : []; msgs.push('🌟 Défi en or réussi · +' + DXP + ' XP' + (s.seaPts > before ? ' · +' + (s.seaPts - before) + ' pts' : ''), ...ranks); }
    if (b.length) { s.bonusXp += QXP * b.length; s.sqTot += b.length; msgs.push('🗓️ ' + (b.length > 1 ? b.length + ' défis de saison réussis' : 'Défi de saison : ' + text(b[0])) + ' · +' + QXP * b.length + ' XP'); }
    if (e.length) { s.bonusXp += QXP * e.length; msgs.push('🌟 ' + (e.length > 1 ? e.length + ' défis du mois réussis' : 'Défi du mois : ' + text(e[0])) + ' · +' + QXP * e.length + ' XP'); }
    /* 10 défis = 1 point (le défi en or a ses propres points) */
    const n = a.length + b.length + e.length;
    if (n && window.TPSeason) { const r = TPSeason.defis(n); if (r.xp) msgs.push('🎯 10 défis = ' + (r.pts ? '+' + r.pts + ' point' + (r.pts > 1 ? 's' : '') + ' de saison et ' : '') + '+' + r.xp + ' XP', ...r.ranks); }
    if (c.length) { const tk = TPTr.gain(TTK * c.length); s.tk += tk; s.bonusXp += TXP * c.length; s.stTot += c.length; msgs.push('🏵️ ' + (c.length > 1 ? c.length + ' trophées de saison' : 'Trophée de saison : ' + text(c[0])) + ' · +' + TXP * c.length + ' XP · +' + tk + ' 🪙'); }
    return msgs;
  }
  const bar = (v, max) => '<div class="trp"><s style="width:' + Math.min(100, Math.round(v / max * 100)) + '%"></s></div>';
  const row = (q, box, done, reward, mark) => { const ok = !!done[q.id], v = ok ? q.n : Math.min(q.n, box[q.k] || 0); return '<div class="trr sq' + (ok ? ' on' : '') + '"><i class="tri">' + (ok ? '✅' : icon(q)) + '</i><div class="trt"><b>' + (mark ? mark + ' ' : '') + text(q) + '</b>' + bar(v, q.n) + '<em>' + v + ' / ' + q.n + '</em></div><div class="dlv"><small>' + reward + '</small></div></div>'; };
  const info = () => (window.TPSeason ? TPSeason.info(TPTr.get().seaId || monthNum(new Date()) % 10000) : { name: '', icon: '🏵️', month: '' });
  function dailyHtml() {
    const s = TPTr.get(); roll(s); const l = daily(s.dqd), g = gold(s.dqd), n = l.concat(g).filter((q) => s.dqx[q.id]).length;
    return '<p class="tdesc"><b>' + n + ' / 6</b> défis du jour réussis</p><div class="goldq">' + row(g, s.dqc, s.dqx, '🌟 +3 pts · +' + DXP + ' XP', '🌟') + '</div>' + l.map((q) => row(q, s.dqc, s.dqx, '+' + DXP + ' XP · +' + DTK + ' 🪙')).join('');
  }
  const sorted = (list, done) => list.slice().sort((a, b) => (done[a.id] ? 1 : 0) - (done[b.id] ? 1 : 0));
  function questHtml() {
    const s = TPTr.get(); roll(s); const i = info(), n = QUESTS.filter((q) => s.sd[q.id]).length;
    return '<p class="tdesc">' + i.icon + ' Saison ' + i.name + ' : <b>' + n + ' / 100</b></p>' + sorted(QUESTS, s.sd).map((q) => row(q, s.sc, s.sd, '+' + QXP + ' XP')).join('');
  }
  function monthHtml() {
    const s = TPTr.get(); roll(s); const i = info(), l = month(s.scm), n = l.filter((q) => s.md[q.id]).length;
    return '<p class="tdesc">' + i.icon + ' Défis du mois « ' + i.name + ' » : <b>' + n + ' / 50</b></p>' + sorted(l, s.md).map((q) => row(q, s.sc, s.md, '+' + QXP + ' XP', i.icon)).join('');
  }
  function trophyHtml() {
    const s = TPTr.get(); roll(s); const i = info(), n = TRO.filter((q) => s.std[q.id]).length;
    return '<p class="tdesc">' + i.icon + ' Trophées de la saison ' + i.name + ' (' + i.month + ') : <b>' + n + ' / 20</b>. Chacun : ' + TXP + ' XP et ' + TTK + ' 🪙. Gagnés au total : ' + s.stTot + '.</p>' + TRO.map((q) => row(q, s.sc, s.std, '+' + TXP + ' XP · +' + TTK + ' 🪙', i.icon)).join('');
  }
  window.TPSQ = { POOL, QUESTS, TRO, daily, gold, month, roll, game, text, dailyHtml, questHtml, monthHtml, trophyHtml };
})();
