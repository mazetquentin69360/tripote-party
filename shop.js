/* v58 : boutique de personnages. Les mini-jetons se gagnent en jouant (trophées, équipes) : aucun argent réel. */
(function () {
  /* clé, nom, prix de base, personnages */
  const RAR = [
    ['free', 'Offert', 0, [13, 17, 22, 25, 27, 28, 39, 44, 45, 64, 65, 67]],
    ['commun', 'Commun', 40, []],
    ['atypique', 'Atypique', 120, []],
    ['rare', 'Rare', 350, [16, 20, 24, 29, 30, 36, 37, 38, 40, 46, 48, 49, 52, 56, 60, 63, 69, 72, 73, 79, 88, 93, 99, 101, 102, 104, 105, 109]],
    ['epique', 'Épique', 800, [18, 19, 32, 33, 34, 47, 53, 54, 58, 59, 84, 85, 86, 87, 103, 106, 107, 108]],
    ['ultra', 'Ultra rare', 1600, []],
    ['legendaire', 'Légendaire', 3000, [35, 51, 55, 80, 81, 82, 83, 95, 96, 110]]
  ];
  const SECRET = ['mythique', 'Secret'];
  const STEP = .05; /* chaque personnage acheté fait monter les prix de 5 % */
  const byN = {}; RAR.forEach((r, i) => r[3].forEach((n) => { byN[n] = i; }));
  const chars = () => window.XCHARS || [];
  const char = (n) => chars()[n - 13];
  const IDX = (k) => RAR.findIndex((r) => r[0] === k);
  const rarIdx = (n) => { if (byN[n] !== undefined) return byN[n]; const c = (window.XCHARS || [])[n - 13]; return IDX((c && c.rar) || 'atypique'); };
  const rarity = (c) => (c.secret ? SECRET : RAR[rarIdx(c.n)]);
  const owned = (n) => { const c = char(n); if (!c) return true; if (c.secret) return !!(window.TPProfile && TPProfile.unlocked(c)); return rarIdx(n) === 0 || TPTr.owns(n); };
  const price = (n) => Math.round(RAR[rarIdx(n)][2] * (1 + STEP * TPTr.bought()));
  const count = () => { const l = chars(); return { got: l.filter((c) => owned(c.n)).length, total: l.length }; };
  let H = null, filter = 'all', ask = 0, onChange = null;
  const root = () => document.getElementById('shop');
  function tile(c) {
    const ok = owned(c.n), r = rarity(c), p = !ok && !c.secret ? price(c.n) : 0, cur = H.get() && H.get().av === c.n;
    return '<button type="button" class="sc r-' + r[0] + (ok ? ' own' : '') + (cur ? ' on' : '') + '" data-sc="' + c.n + '"><em>' + r[1] + '</em>' + H.av(c.n) + '<b translate="no">' + (c.secret && !ok ? '???' : c.name) + '</b><small>' + (ok ? (cur ? '✅ Choisi' : 'À toi') : c.secret ? '🗝️ Secret' : '🔒 ' + p + ' 🪙') + '</small></button>';
  }
  function draw(keep) {
    const el = root(); if (!el) return; const sc = keep && el.querySelector('.sheet') ? el.querySelector('.sheet').scrollTop : 0;
    const n = count(), tk = TPTr.tokens();
    const order = (c) => (c.secret ? 99 : rarIdx(c.n));
    let list = chars().slice().sort((a, b) => order(a) - order(b) || a.n - b.n);
    if (filter === 'mine') list = list.filter((c) => owned(c.n)); else if (filter !== 'all') list = list.filter((c) => rarity(c)[0] === filter);
    const tabs = [['all', 'Tous'], ['mine', 'À moi']].concat(RAR.slice(1).map((r) => [r[0], r[1]]), [SECRET]);
    let box = '';
    if (ask) {
      const c = char(ask), p = price(ask), miss = p - tk;
      box = '<div class="scask"><div class="scbox r-' + rarity(c)[0] + '"><em>' + rarity(c)[1] + '</em>' + H.av(c.n, 'playing') + '<b translate="no">' + c.name + '</b>' +
        (miss > 0 ? '<p>Il te manque <b>' + miss + ' 🪙</b>.<br>Gagne des trophées pour avoir plus de jetons.</p><button type="button" class="big neon small" data-s="troph">🏅 Voir les trophées du jour</button>' : '<p>Prix : <b>' + p + ' 🪙</b> · il te restera ' + (tk - p) + ' 🪙</p><button type="button" class="big neon small" data-s="buy">Débloquer</button>') +
        '<button type="button" class="big ghost small" data-s="no">Retour</button></div></div>';
    }
    el.innerHTML = '<div class="sheet setsheet shsheet"><h3>🎭 Boutique des personnages</h3>' +
      '<div class="tkbar"><span><i>🪙</i> <b>' + tk + '</b> jetons</span><span class="shn">' + n.got + ' / ' + n.total + ' débloqués</span></div>' +
      '<p class="tdesc">Les grands trophées rapportent des jetons : 🥉 1 · 🥈 2 · 🥇 4 · 🏆 10. Les trophées du jour, le coffre de fin de partie et le mode Équipes en donnent aussi. Plus tu débloques de personnages, plus les prix montent un peu. 100 % gratuit.</p>' +
      '<div class="trtabs shtabs">' + tabs.map((t) => '<button type="button" class="' + (filter === t[0] ? 'on' : '') + '" data-f="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' +
      '<div class="scgrid">' + list.map(tile).join('') + '</div><button type="button" class="big neon small" data-s="close">OK</button></div>' + box;
    el.classList.remove('hidden');
    if (el.querySelector('.sheet')) el.querySelector('.sheet').scrollTop = sc;
  }
  function open(n) { ask = n && !owned(n) && !char(n).secret ? n : 0; if (n) filter = rarity(char(n))[0]; draw(false); }
  function close() { ask = 0; const el = root(); if (el) el.classList.add('hidden'); if (onChange) onChange(); }
  document.addEventListener('click', (e) => {
    const el = root(); if (!el || !e.target.closest || !e.target.closest('#shop')) return;
    if (e.target === el) { close(); return; }
    if (e.target.classList.contains('scask')) { ask = 0; draw(true); return; }
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.f) { filter = d.f; draw(false); }
    else if (d.sc) { const c = char(+d.sc); if (owned(c.n)) { H.pick(c.n); H.toast('Personnage choisi'); draw(true); if (onChange) onChange(); } else if (c.secret) H.toast('🔒 ' + TPTr.secret(c.secret).hint); else { ask = c.n; draw(true); } }
    else if (d.s === 'close') close();
    else if (d.s === 'no') { ask = 0; draw(true); }
    else if (d.s === 'troph') { close(); H.trophies(); }
    else if (d.s === 'buy') { const n = ask; if (TPTr.buy(n, price(n))) { ask = 0; H.pick(n); H.toast('🎉 Nouveau personnage débloqué !'); if (window.TPMusic) TPMusic.sfx('chest'); } else H.toast('Pas assez de jetons'); draw(true); if (onChange) onChange(); }
  });
  window.TPShop = {
    init(h) { H = h; onChange = h.changed; const p = h.get(); if (p && p.av >= 13 && !owned(p.av) && !TPTr.get().flags.gf) TPTr.grant(p.av); TPTr.flag('gf'); },
    open, owned, price, rarity, count, RAR
  };
})();
