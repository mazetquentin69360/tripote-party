/* v57 : bot « Très dur ». Il ne triche pas : il n'utilise que sa main, les cartes déjà montrées (qu'il n'oublie jamais)
   et ce que le tri des mains permet de déduire. */
(function () {
  window.TPExpert = function (g, p, mem, mv) {
    const own = new Map(p.hand.map((c) => [c.id, c.num]));
    const known = (c) => (c ? (own.has(c.id) ? own.get(c.id) : mem.get(c.id)) : undefined);
    const numOf = (m) => known(g.cardAt(m));
    const shown = new Set(g.revealed.map((r) => r.card.id));
    /* Combien d'exemplaires de chaque numéro restent cachés (inconnus de ce bot) */
    const left = new Array(13).fill(3);
    g.players.forEach((q) => (q.trios || []).forEach((n) => { left[n] = 0; }));
    const seen = new Map();
    g.players.forEach((q) => q.hand.forEach((c) => { const n = known(c); if (n !== undefined) seen.set(c.id, n); }));
    g.center.forEach((c) => { const n = known(c); if (n !== undefined) seen.set(c.id, n); });
    seen.forEach((n) => { if (left[n] > 0) left[n]--; });
    /* Probabilités d'une carte cachée, en tenant compte du tri de la main */
    function odds(m) {
      const w = new Array(13).fill(0);
      let lo = 1, hi = 12, skew = null, k = 0;
      if (m.type === 'hand') {
        const q = g.player(m.pid), card = g.cardAt(m), i = q.hand.findIndex((c) => c.id === card.id);
        q.hand.forEach((c, j) => { const n = known(c); if (n === undefined) { if (j !== i) k++; return; } if (j < i) lo = Math.max(lo, n); if (j > i) hi = Math.min(hi, n); });
        skew = m.pos; k = Math.min(k, 5);
      }
      let sum = 0;
      for (let n = lo; n <= hi; n++) { let x = left[n]; if (skew === 'lo') x *= Math.pow((12.6 - n) / 12, k); else if (skew === 'hi') x *= Math.pow((n - .4) / 12, k); w[n] = x; sum += x; }
      if (sum > 0) for (let n = 1; n <= 12; n++) w[n] /= sum;
      return w;
    }
    /* Exemplaires de n que le bot peut réunir maintenant (ses extrémités, bouts connus des autres, centre) */
    function reach(n) {
      let t = g.ownRun(p, n).length;
      g.players.forEach((q) => {
        if (q.id === p.id) return;
        const h = q.hand; let i = 0; while (i < h.length && known(h[i]) === n) { if (!shown.has(h[i].id)) t++; i++; }
        let j = h.length - 1; while (j >= i && known(h[j]) === n) { if (!shown.has(h[j].id)) t++; j--; }
      });
      g.center.forEach((c) => { if (c && known(c) === n && !shown.has(c.id)) t++; });
      return t;
    }
    const best = (list, score) => { let b = null, s = -1e9; list.forEach((m) => { const v = score(m) + Math.random() * 1e-4; if (v > s) { s = v; b = m; } }); return b; };
    const mine = (m) => (m.type === 'hand' && m.pid === p.id ? 1 : 0);
    const unknown = mv.filter((m) => numOf(m) === undefined);
    if (g.revealed.length) {
      const t = g.revealed[g.revealed.length - 1].card.num;
      const hit = mv.filter((m) => numOf(m) === t);
      if (hit.length) return best(hit, (m) => -mine(m));
      return unknown.length ? best(unknown, (m) => odds(m)[t]) : mv[0];
    }
    /* 1. Un trio certain ? On le prend (le 7 d'abord). */
    const sure = [];
    for (let n = 1; n <= 12; n++) if (reach(n) >= 3 && mv.some((m) => numOf(m) === n && !mine(m))) sure.push(n);
    if (sure.length) { const n = sure.includes(7) ? 7 : sure[0]; return best(mv.filter((m) => numOf(m) === n), (m) => -mine(m)); }
    /* 2. Sinon, retourner d'abord une carte inconnue qui peut compléter un trio, ou apporter une information. */
    const r = []; for (let n = 1; n <= 12; n++) r[n] = reach(n);
    if (unknown.length) return best(unknown, (m) => { const w = odds(m); let s = 0; for (let n = 1; n <= 12; n++) { if (!w[n]) continue; s += w[n] * (r[n] >= 2 ? 10 : r[n] === 1 ? 1 : .1) * (n === 7 ? 1.3 : 1); } return s; });
    return best(mv, (m) => r[numOf(m)] || 0);
  };
})();
