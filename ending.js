/* v60 : fin de partie « podium + titres + coffre ». Les titres viennent de compteurs réels de la partie. */
(function () {
  let S = {};
  const get = (id) => S[id] || (S[id] = { flips: 0, miss: 0 });
  const pl = (n, w) => n + ' ' + w + (n > 1 ? 's' : '');
  /* ps = joueurs classés ; name(x) et face(x) fournis par l'appli */
  function podium(ps, rank, name, face) {
    const top = ps.slice(0, 3).map((x, i) => ({ x, i, r: rank(x, i) }));
    const order = top.length > 2 ? [top[1], top[0], top[2]] : top;
    return '<div class="podium">' + order.map((o) => '<div class="pj p' + (o.i + 1) + ' ' + (o.r === 1 ? 'joy' : o.r === 2 ? 'meh' : 'sad') + '"><div class="pface">' + face(o.x) + '</div>' +
      '<b' + (o.x.id === 'me' ? '' : ' translate="no"') + '>' + name(o.x) + '</b><em>' + pl((o.x.trios || []).length, 'trio') + '</em><div class="pbase">' + o.r + '</div></div>').join('') + '</div>';
  }
  function titles(ps, name) {
    const out = [], used = new Set();
    const give = (cls, title, list, text) => { const x = list.find((p) => !used.has(p.id)); if (!x || out.length >= 3) return; used.add(x.id); out.push({ cls, title, x, text: text(x) }); };
    const by = (f, k) => ps.filter(f).sort((a, b) => k(b) - k(a));
    give('t1', 'Œil de lynx', by((p) => (p.trios || []).length && get(p.id).flips, (p) => -get(p.id).miss), (p) => pl(get(p.id).miss, 'raté'));
    give('t2', 'Tête en l\'air', by((p) => get(p.id).miss >= 2, (p) => get(p.id).miss), (p) => pl(get(p.id).miss, 'raté'));
    give('t3', 'Fouineur', by((p) => get(p.id).flips >= 3, (p) => get(p.id).flips), (p) => pl(get(p.id).flips, 'carte') + ' retournée' + (get(p.id).flips > 1 ? 's' : ''));
    if (!out.length) return '';
    return '<div class="ptitles">' + out.map((t, i) => '<div class="ptit ' + t.cls + '" style="animation-delay:' + (2.2 + i * .25) + 's"><b>' + t.title + '</b><span><i' + (t.x.id === 'me' ? '' : ' translate="no"') + '>' + name(t.x) + '</i> · <small>' + t.text + '</small></span></div>').join('') + '</div>';
  }
  const chest = (n) => (n ? '<button type="button" class="pchest" data-n="' + n + '"><span class="pbox"><i></i></span><span class="ptxt">Ouvre ton coffre</span></button>' : '');
  function wire(root, onOpen) {
    const c = root.querySelector('.pchest'); if (!c) return;
    c.onclick = () => { if (c.classList.contains('open')) return; c.classList.add('open'); c.querySelector('.ptxt').textContent = '+' + c.dataset.n + (c.dataset.n > 1 ? ' jetons' : ' jeton'); root.querySelectorAll('.pj').forEach((p) => { p.classList.add('party'); });  onOpen(); };
  }
  /* v64 : coffres rares — tous les 3 succès d'affilée (10 jetons) et toutes les 10 victoires (25 jetons) */
  const reward = (won, cur, wins) => (won ? (cur > 0 && cur % 3 === 0 ? 10 : 0) + (wins > 0 && wins % 10 === 0 ? 25 : 0) : 0);
  const progress = (cur, wins) => '<p class="pchp">🎁 Prochain coffre : série <b>' + (cur % 3) + ' / 3</b> victoires d\'affilée · ou <b>' + (wins % 10) + ' / 10</b> victoires</p>';
  /* v64 : en équipes, seule l'équipe gagnante est montrée, avec tous ses membres et leurs chiffres */
  function teamWin(team, members, name, face) {
    const sum = (f) => members.reduce((a, x) => a + f(x), 0), nb = (x) => (x.trios || []).length;
    return '<div class="twin"><div class="twh"><i>' + team[0] + '</i><b>' + team[1] + '</b><small>Équipe gagnante</small></div>' +
      '<div class="podium team n' + members.length + '">' + members.map((x) => '<div class="pj joy"><div class="pface">' + face(x) + '</div><b' + (x.id === 'me' ? '' : ' translate="no"') + '>' + name(x) + '</b><div class="pstats"><span><b>' + nb(x) + '</b><small>' + (nb(x) > 1 ? 'trios' : 'trio') + '</small></span><span><b>' + get(x.id).flips + '</b><small>cartes</small></span><span><b>' + get(x.id).miss + '</b><small>' + (get(x.id).miss > 1 ? 'ratés' : 'raté') + '</small></span></div></div>').join('') + '</div>' +
      '<div class="twsum"><span>✨ <b>' + sum(nb) + '</b> trios</span><span>🃏 <b>' + sum((x) => get(x.id).flips) + '</b> cartes retournées</span><span>🎯 <b>' + Math.round(100 * (1 - sum((x) => get(x.id).miss) / Math.max(1, sum((x) => get(x.id).miss) + sum(nb)))) + ' %</b> de réussite</span></div></div>';
  }
  window.TPEnd = { reset() { S = {}; }, flip(id) { get(id).flips++; }, miss(id) { get(id).miss++; }, podium, titles, chest, wire, reward, progress, teamWin };
})();
