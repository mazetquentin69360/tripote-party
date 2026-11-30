/* v67 : mode Tournoi (3, 5, 7 ou 10 manches). L'hôte compte les points, les invités reçoivent le tableau. */
(() => {
  const N = [3, 5, 7, 10];
  /* mêmes équipes (et marques daltonien) que le salon */
  const TE = (k) => { const t = (window.TPTeamMarks || [])[k]; return t ? t.e + ' ' + t.n : String(k + 1); };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clean = (t) => (t && N.indexOf(+t.n) >= 0 ? { n: +t.n, kind: t.kind === 'first' ? 'first' : 'most' } : null);
  const make = (n, kind) => Object.assign(clean({ n, kind }) || { n: 3, kind: 'most' }, { r: 0, wins: {}, over: false });
  const label = (t) => (t.kind === 'first' ? 'premier à ' + t.n + ' manches gagnées' : t.n + ' manches, le plus de victoires');
  /* Nouvelle manche (repart de zéro si le tournoi précédent est fini) */
  function next(t) { if (t.over) { t.r = 0; t.wins = {}; t.over = false; } t.r++; }
  function reset(t) { t.r = 0; t.wins = {}; t.over = false; }
  const info = (t) => ({ n: t.n, kind: t.kind, r: t.r, dec: t.kind === 'most' && t.r > t.n });
  /* Fin d'une manche : key = identifiant du gagnant (ou 'T0', 'T1'… en équipes) */
  function record(t, key, g) {
    t.wins[key] = (t.wins[key] || 0) + 1;
    let rows;
    if (g.teams) { const ids = Array.from(new Set(g.players.map((p) => p.team))).sort(); rows = ids.map((k) => ({ id: 'T' + k, team: k, mem: g.players.filter((p) => p.team === k).map((p) => p.id) })); }
    else rows = g.players.map((p) => ({ id: p.id, name: p.name, fr: p.fr }));
    rows.forEach((x) => { x.w = t.wins[x.id] || 0; });
    rows.sort((a, b) => b.w - a.w);
    const top = rows[0].w, lead = rows.filter((x) => x.w === top);
    t.over = t.kind === 'first' ? (t.wins[key] >= t.n) : (t.r >= t.n && lead.length === 1);
    const champ = t.over ? (t.kind === 'first' ? key : lead[0].id) : null;
    return { n: t.n, kind: t.kind, r: t.r, over: t.over, champ, dec: !t.over && t.kind === 'most' && t.r >= t.n, rows };
  }
  /* Adapte le tableau au point de vue d'un invité */
  const mapFor = (res, map) => Object.assign({}, res, { champ: res.champ && res.champ[0] !== 'T' ? map(res.champ) : res.champ, rows: res.rows.map((x) => Object.assign({}, x, x.mem ? { mem: x.mem.map(map) } : { id: map(x.id) })) });
  const who = (x) => (x.mem ? 'Équipe ' + TE(x.team) + (x.mem.indexOf('me') >= 0 ? ' (toi)' : '') : (x.id === 'me' ? 'Toi' : (window.TPCos ? TPCos.nm(x.name, x.fr) : esc(x.name))));
  function html(res) {
    if (!res || !res.rows) return '';
    const c = res.over && res.rows.find((x) => x.id === res.champ), mine = c && (c.id === 'me' || (c.mem && c.mem.indexOf('me') >= 0));
    const head = res.over ? '👑 ' + (c.mem ? (mine ? 'Ton équipe gagne le tournoi !' : who(c) + ' gagne le tournoi !') : (mine ? 'Tu gagnes le tournoi !' : who(c) + ' gagne le tournoi !')) : '🏆 Tournoi · manche ' + res.r + (res.kind === 'most' && res.r <= res.n ? ' / ' + res.n : '');
    const sub = res.over ? res.r + ' manches jouées' : res.dec ? '⚡ Égalité : manche décisive !' : label(res);
    return '<div class="tourbox' + (res.over ? ' done' : '') + '"><b class="th">' + head + '</b><small>' + sub + '</small>' + res.rows.map((x, i) => '<div class="tqr' + (x.id === 'me' || (x.mem && x.mem.indexOf('me') >= 0) ? ' mine' : '') + (res.over && x.id === res.champ ? ' champ' : '') + '"><i>' + (i + 1) + '</i><span>' + who(x) + '</span><em>' + (res.kind === 'first' ? x.w + ' / ' + res.n : x.w + (x.w > 1 ? ' manches' : ' manche')) + '</em></div>').join('') + '</div>';
  }
  /* Petite étiquette pendant la partie */
  function tag(i) {
    let d = document.getElementById('tourtag');
    if (!d) { const t = document.getElementById('me'); if (!t) return; d = document.createElement('div'); d.id = 'tourtag'; t.appendChild(d); }
    const c = i && clean(i);
    d.className = c ? (i.dec ? 'dec' : '') : 'hidden';
    d.textContent = !c ? '' : i.dec ? '⚡ Décisive' : c.kind === 'first' ? '🏆 M' + (i.r | 0) + ' · à ' + c.n : '🏆 ' + (i.r | 0) + ' / ' + c.n;
  }
  /* Fenêtre de réglage */
  let sel = { n: 3, kind: 'most' }, cb = null;
  const $ = (q) => document.querySelector(q);
  function paint() {
    document.querySelectorAll('#tourm [data-tn]').forEach((b) => b.classList.toggle('on', +b.dataset.tn === sel.n));
    document.querySelectorAll('#tourm [data-tk]').forEach((b) => b.classList.toggle('on', b.dataset.tk === sel.kind));
    $('#tour-expl').textContent = sel.kind === 'first' ? 'Le premier qui gagne ' + sel.n + ' manches remporte le tournoi.' : 'On joue ' + sel.n + ' manches. Celui qui en gagne le plus remporte le tournoi. En cas d\'égalité : manche décisive.';
  }
  /* inRoom : on est déjà dans un salon (activer / désactiver) */
  function open(cur, inRoom, done) {
    if (cur) sel = { n: cur.n, kind: cur.kind };
    cb = done; paint();
    $('#tour-new').classList.toggle('hidden', inRoom); $('#tour-room').classList.toggle('hidden', !inRoom);
    $('#tour-tb').innerHTML = !inRoom && window.TPTables ? TPTables.card('tourney', 'Tournoi') : ''; $('#tourm').classList.remove('hidden');
  }
  document.addEventListener('click', (e) => {
    const m = e.target.closest('#tourm'); if (!m) return;
    const n = e.target.closest('[data-tn]'); if (n) { sel.n = +n.dataset.tn; paint(); return; }
    const k = e.target.closest('[data-tk]'); if (k) { sel.kind = k.dataset.tk; paint(); return; }
    const a = e.target.closest('[data-ta]');
    if (a) { m.classList.add('hidden'); const v = a.dataset.ta; if (cb && v !== 'close') cb(v, v === 'off' ? null : make(sel.n, sel.kind)); return; }
    if (e.target === m) m.classList.add('hidden');
  });
  window.TPTour = { make, clean, label, next, reset, info, record, mapFor, html, tag, open };
})();
