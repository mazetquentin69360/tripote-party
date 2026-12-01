/* v64 : boutique (personnages, auras, cadres, danses, compagnons). Les mini-jetons se gagnent en jouant (trophées, équipes) : aucun argent réel. */
(function () {
  /* clé, nom, prix de base, personnages */
  const RAR = [
    ['free', 'Offert', 0, [13, 17, 22, 25, 27, 28, 39, 44, 45, 64, 65, 67]],
    ['commun', 'Commun', 40, []],
    ['peucommun', 'Peu commun', 75, []],
    ['atypique', 'Atypique', 120, []],
    ['rare', 'Rare', 350, [16, 20, 24, 29, 30, 36, 37, 38, 40, 46, 48, 49, 52, 56, 60, 63, 69, 72, 73, 79, 88, 93, 99, 101, 102, 104, 105, 109]],
    ['superrare', 'Super rare', 550, []],
    ['epique', 'Épique', 800, [18, 19, 32, 33, 34, 47, 53, 54, 58, 59, 84, 85, 86, 87, 103, 106, 107, 108]],
    ['elite', 'Élite', 1150, []],
    ['ultra', 'Ultra rare', 1600, []],
    ['legendaire', 'Légendaire', 3000, [35, 51, 55, 80, 81, 82, 83, 95, 96, 110]],
    ['mega', 'Méga légendaire', 5500, []]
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
  let H = null, filter = 'all', ask = 0, onChange = null, kind = 'char';
  const C = () => window.TPCos;
  const TABS = () => [['char', '🎭', 'Persos']].concat(Object.keys(C().KINDS).map((k) => [k, C().KINDS[k].icon, C().KINDS[k].name]));
  const kindBar = () => '<div class="shkinds">' + TABS().map((t) => '<button type="button" class="' + (kind === t[0] ? 'on' : '') + '" data-kind="' + t[0] + '"><i>' + t[1] + '</i><small>' + t[2] + '</small></button>').join('') + '</div>';
  const RN = { rare: 'Rare', epique: 'Épique', elite: 'Élite', ultra: 'Ultra rare', legendaire: 'Légendaire', ultraleg: 'Ultra légendaire', mega: 'Méga légendaire' };
  const RORD = ['rare', 'epique', 'elite', 'ultra', 'legendaire', 'ultraleg', 'mega'];
  /* un seul bouton « Rareté » ; les objets arrivent par paquets pour que le téléphone reste fluide */
  const PAGE = 24; let menu = false, shownN = PAGE;
  const rarBar = (opts) => { const cur = (opts.find((o) => o[0] === filter) || opts[0]); return '<div class="shrar"><button type="button" class="shrbtn r-' + cur[0] + '" data-s="menu" aria-expanded="' + menu + '">Rareté : <b>' + cur[1] + '</b> <i>' + (menu ? '▲' : '▼') + '</i></button>' + (menu ? '<div class="shrmenu">' + opts.map((o) => '<button type="button" class="r-' + o[0] + (filter === o[0] ? ' on' : '') + '" data-f="' + o[0] + '">' + o[1] + '</button>').join('') + '</div>' : '') + '</div>'; };
  const page = (list, fn) => list.slice(0, shownN).map(fn).join('') + (list.length > shownN ? '<button type="button" class="shmore" data-s="more">Voir plus (' + (list.length - shownN) + ')</button>' : '');
  /* aperçu : mon personnage avec l'objet porté */
  const look = (it, extra) => { const p = H.get() || { av: 13 }, o = Object.assign({}, p); o[C().KINDS[it.kind].field] = it.id; /* l'aperçu ne montre que l'objet regardé (une aura garde mon cadre, pour voir les deux ensemble) */
    return H.av(p.av, (extra || '') + C().classes(C().pack({ frame: it.kind === 'frame' ? it.id : it.kind === 'aura' ? o.frame : '', aura: it.kind === 'aura' ? it.id : '', dance: it.kind === 'dance' ? it.id : '', pet: it.kind === 'pet' ? it.id : '', shoes: it.kind === 'dance' ? o.shoes : '', glove: it.kind === 'dance' ? o.glove : '' }))); };
  /* pour une écriture, l'aperçu montre mon nom écrit avec */
  const shown = (it, extra) => (it.kind === 'write' ? '<div class="wprev">' + C().nm((H.get() || {}).name || 'Pseudo', it.id) + '</div>' : it.kind === 'shoes' || it.kind === 'glove' ? '<div class="wearprev">' + C().art(it) + '</div>' : look(it, extra));
  const worn = (it) => { const p = H.get(); return !!p && p[C().KINDS[it.kind].field] === it.id; };
  function cosTile(it) {
    const ok = C().owned(it.id), on = ok && worn(it);
    return '<button type="button" class="sc cs r-' + it.rar + (ok ? ' own' : '') + (on ? ' on' : '') + '" data-it="' + it.id + '"><em>' + RN[it.rar] + '</em>' + shown(it) + '<b>' + it.name + '</b><small>' + (ok ? (on ? '✅ Porté' : 'À toi') : it.adv ? '🧭 Aventure' : '🔒 ' + it.price + ' 🪙') + '</small></button>';
  }
  /* le butin d'aventure ne s'achète pas ; tant que le mode est fermé, on ne montre que ce qu'on a déjà */
  const listed = (x) => !x.adv || C().owned(x.id) || !(window.TPADV && TPADV.locked);
  const advWhere = (it) => { const D = window.TPADV; if (!D) return ''; const c = D.chapters.find((x) => x.nodes.some((n) => n.id === it.adv)); if (!c) return ''; return (c.label || 'Chapitre ' + c.id) + ', « ' + c.nodes.find((n) => n.id === it.adv).name + ' »'; };
  const root = () => document.getElementById('shop');
  function tile(c) {
    const ok = owned(c.n), r = rarity(c), p = !ok && !c.secret ? price(c.n) : 0, cur = H.get() && H.get().av === c.n;
    return '<button type="button" class="sc r-' + r[0] + (ok ? ' own' : '') + (cur ? ' on' : '') + '" data-sc="' + c.n + '"><em>' + r[1] + '</em>' + H.av(c.n) + '<b translate="no">' + (c.secret && !ok ? '???' : c.name) + '</b><small>' + (ok ? (cur ? '✅ Choisi' : 'À toi') : c.secret ? '🗝️ Secret' : '🔒 ' + p + ' 🪙') + '</small></button>';
  }
  function draw(keep) {
    const el = root(); if (!el) return; const sc = keep && el.querySelector('.sheet') ? el.querySelector('.sheet').scrollTop : 0;
    const tk = TPTr.tokens();
    if (kind !== 'char') {
      const K = Object.assign({}, C().KINDS[kind]); K.list = K.list.filter(listed);
      let items = K.list.slice().sort((a, b) => RORD.indexOf(a.rar) - RORD.indexOf(b.rar)); if (filter === 'mine') items = items.filter((x) => C().owned(x.id)); else if (filter === 'adv') items = items.filter((x) => x.adv); else if (RN[filter]) items = items.filter((x) => x.rar === filter);
      let box = '';
      if (ask) {
        const it = C().byId[ask], miss = it.price - tk;
        box = '<div class="scask"><div class="scbox cs dprev r-' + it.rar + '"><em>' + RN[it.rar] + '</em>' + shown(it) + '<b>' + it.name + '</b>' +
          (it.adv ? '<p>🧭 Se gagne dans le Mode Aventure :<br><b>' + advWhere(it) + '</b></p>' : miss > 0 ? '<p>Il te manque <b>' + miss + ' 🪙</b>.</p><button type="button" class="big neon small" data-s="troph">🏅 Voir les trophées du jour</button>' : '<p>Prix : <b>' + it.price + ' 🪙</b> · il te restera ' + (tk - it.price) + ' 🪙</p><button type="button" class="big neon small" data-s="buyit">Débloquer</button>') +
          '<button type="button" class="big ghost small" data-s="no">Retour</button></div></div>';
      }
      el.innerHTML = '<div class="sheet setsheet shsheet"><h3>🛍️ Boutique</h3>' + kindBar() +
        '<div class="tkbar"><span><i>🪙</i> <b>' + tk + '</b> jetons</span><span class="shn">' + K.list.filter((x) => C().owned(x.id)).length + ' / ' + K.list.length + ' débloqués</span></div>' +
        '<p class="tdesc">Touche un objet pour le voir, le porter ou l\'enlever.</p>' +
        rarBar([['all', 'Toutes'], ['mine', 'À moi']].concat(K.list.some((x) => x.adv) ? [['adv', '🧭 Aventure (à gagner)']] : [], RORD.filter((r) => K.list.some((x) => x.rar === r)).map((r) => [r, RN[r]]))) +
        '<div class="scgrid">' + (items.length ? page(items, cosTile) : '<p class="tdesc">Rien ici pour l\'instant.</p>') + '</div><div class="okbar"><button type="button" class="big neon small" data-s="close">OK</button></div></div>' + box;
      el.classList.remove('hidden'); if (el.querySelector('.sheet')) el.querySelector('.sheet').scrollTop = sc; return;
    }
    const n = count();
    const order = (c) => (c.secret ? 99 : rarIdx(c.n));
    let list = chars().slice().sort((a, b) => order(a) - order(b) || a.n - b.n);
    if (filter === 'mine') list = list.filter((c) => owned(c.n)); else if (filter !== 'all') list = list.filter((c) => rarity(c)[0] === filter);
    const tabs = [['all', 'Toutes'], ['mine', 'À moi']].concat(RAR.slice(1).map((r) => [r[0], r[1]]), [SECRET]);
    let box = '';
    if (ask) {
      const c = char(ask), p = price(ask), miss = p - tk;
      box = '<div class="scask"><div class="scbox r-' + rarity(c)[0] + '"><em>' + rarity(c)[1] + '</em>' + H.av(c.n) + '<b translate="no">' + c.name + '</b>' +
        (miss > 0 ? '<p>Il te manque <b>' + miss + ' 🪙</b>.<br>Gagne des trophées pour avoir plus de jetons.</p><button type="button" class="big neon small" data-s="troph">🏅 Voir les trophées du jour</button>' : '<p>Prix : <b>' + p + ' 🪙</b> · il te restera ' + (tk - p) + ' 🪙</p><button type="button" class="big neon small" data-s="buy">Débloquer</button>') +
        '<button type="button" class="big ghost small" data-s="no">Retour</button></div></div>';
    }
    el.innerHTML = '<div class="sheet setsheet shsheet"><h3>🛍️ Boutique</h3>' + kindBar() +
      '<div class="tkbar"><span><i>🪙</i> <b>' + tk + '</b> jetons</span><span class="shn">' + n.got + ' / ' + n.total + ' débloqués</span></div>' +
      '<p class="tdesc">Gagne des jetons avec les trophées. 100 % gratuit.</p>' +
      rarBar(tabs) +
      '<div class="scgrid">' + (list.length ? page(list, tile) : '<p class="tdesc">Rien ici pour l\'instant.</p>') + '</div><div class="okbar"><button type="button" class="big neon small" data-s="close">OK</button></div></div>' + box;
    el.classList.remove('hidden');
    if (el.querySelector('.sheet')) el.querySelector('.sheet').scrollTop = sc;
  }
  function open(n) {
    menu = false; shownN = PAGE;
    if (typeof n === 'string' && C().KINDS[n]) { kind = n; filter = 'all'; ask = 0; draw(false); return; }
    kind = 'char'; filter = 'all'; ask = n && !owned(n) && !char(n).secret ? n : 0; if (n) filter = rarity(char(n))[0]; draw(false); }
  function close() { ask = 0; const el = root(); if (el) el.classList.add('hidden'); if (onChange) onChange(); }
  document.addEventListener('click', (e) => {
    const el = root(); if (!el || !e.target.closest || !e.target.closest('#shop')) return;
    if (e.target === el) { close(); return; }
    if (e.target.classList.contains('scask')) { ask = 0; draw(true); return; }
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.kind) { kind = d.kind; filter = 'all'; ask = 0; menu = false; shownN = PAGE; draw(false); }
    else if (d.it) { const it = C().byId[d.it]; if (C().owned(it.id)) { if (!H.get()) { H.toast('Crée d\'abord ton profil'); return; } const off = worn(it); H.equip(C().KINDS[it.kind].field, off ? '' : it.id); H.toast(off ? 'Enlevé' : 'Porté : ' + it.name); if (!off && it.kind === 'dance') ask = 0; draw(true); } else { ask = it.id; draw(true); } }
    else if (d.s === 'buyit') { const it = C().byId[ask]; if (TPTr.buy(it.id, it.price)) { ask = 0; if (H.get()) H.equip(C().KINDS[it.kind].field, it.id); H.toast('🎉 Débloqué : ' + it.name); if (window.TPMusic) TPMusic.sfx('chest'); } else H.toast('Pas assez de jetons'); draw(true); if (onChange) onChange(); }
    else if (d.f) { filter = d.f; menu = false; shownN = PAGE; draw(false); }
    else if (d.s === 'menu') { menu = !menu; draw(true); }
    else if (d.s === 'more') { shownN += PAGE; draw(true); }
    else if (d.sc) { const c = char(+d.sc); if (owned(c.n)) { H.pick(c.n); H.toast('Personnage choisi'); draw(true); if (onChange) onChange(); } else if (c.secret) H.toast('🔒 ' + TPTr.secret(c.secret).hint); else { ask = c.n; draw(true); } }
    else if (d.s === 'close') close();
    else if (d.s === 'no') { ask = 0; draw(true); }
    else if (d.s === 'troph') { close(); const mp = document.getElementById('myprof'); if (mp) mp.classList.add('hidden'); H.trophies(); }
    else if (d.s === 'buy') { const n = ask; if (TPTr.buy(n, price(n))) { ask = 0; H.pick(n); H.toast('🎉 Nouveau personnage débloqué !'); if (window.TPMusic) TPMusic.sfx('chest'); } else H.toast('Pas assez de jetons'); draw(true); if (onChange) onChange(); }
  });
  window.TPShop = {
    init(h) { H = h; onChange = h.changed; const p = h.get(); if (p && p.av >= 13 && !owned(p.av) && !TPTr.get().flags.gf) TPTr.grant(p.av); TPTr.flag('gf'); },
    open, owned, price, rarity, count, RAR
  };
})();
