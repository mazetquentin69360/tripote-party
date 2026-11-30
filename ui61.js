/* v61 : fenêtre « Créer une partie » ; v63 : aperçu des tables (la croix rouge est retirée). */
(function () {
  const $ = (s) => document.querySelector(s);
  /* Créer une partie : en ligne, équipes, puis bots */
  const cr = $('#create');
  /* v1.5 : la case « Table » de chaque mode, avec son aperçu */
  const drawMt = () => cr.querySelectorAll('[data-mtb]').forEach((b) => { if (!window.TPTables) return; const t = TPTables.get(b.dataset.mtb), n = TPTables.name(t); b.innerHTML = '<img src="pv-' + t + '.webp?v=1.5" alt=""><span>' + n[0] + ' Table</span>'; b.setAttribute('aria-label', 'Table du mode ' + b.dataset.mtl + ' : ' + n[1] + '. Toucher pour changer.'); b.title = n[1]; });
  $('#btn-create').addEventListener('click', () => { drawMt(); cr.classList.remove('hidden'); });
  cr.addEventListener('click', (e) => { const b = e.target.closest('[data-mtb]'); if (!b) return; const k = b.dataset.mtb; openGal('#roomset', { title: 'Table · ' + b.dataset.mtl, cur: TPTables.get(k), chosen: !!TPTables.chosen(k), pick: (t) => { TPTables.set(k, t); drawMt(); } }); });
  cr.addEventListener('click', (e) => { if (e.target === cr || e.target.closest('#btn-online, #btn-team, #btn-bots, #cr-close')) cr.classList.add('hidden'); });
  /* v63 : aperçu d'une table avant de la choisir (image réelle de la table + sa musique) */
  let box = null, tile = null, pass = false, onPick = null;
  const gameTheme = () => document.documentElement.dataset.theme || 'neon';
  function closePv() { if (!box) return; box.remove(); box = null; tile = null; if (window.TPMusic) TPMusic.set('menu', gameTheme()); }
  function openPv(b, pick) {
    closePv(); tile = b; onPick = pick || null; const t = b.dataset.th;
    box = document.createElement('div'); box.id = 'thpv';
    box.innerHTML = '<div class="pvbox"><h3>' + b.textContent + ' <span>' + b.title + '</span></h3><img src="pv-' + t + '.webp?v=1.5" alt="Aperçu de la table"><div class="pvbtns"><button type="button" class="big ghost small" data-pv="no">Retour</button><button type="button" class="big neon small" data-pv="ok">Choisir</button></div></div>';
    document.body.appendChild(box);
    if (window.TPMusic) TPMusic.set('game', t);
  }
  /* v64 : galerie de toutes les tables (réglages et salon) */
  let gal = null;
  const closeGal = () => { if (gal) { gal.remove(); gal = null; } };
  function openGal(where, o) {
    closeGal(); const tiles = Array.from(document.querySelectorAll(where + ' .ths.tiles [data-th]'));
    const cur = o ? o.cur : document.documentElement.dataset.theme || 'neon';
    gal = document.createElement('div'); gal.id = 'thgal';
    gal.innerHTML = '<div class="galbox"><h3>🎨 ' + (o ? o.title : 'Les tables') + '</h3><p class="tdesc">Touche une table pour la voir en grand avec sa musique.</p><div class="galgrid">' + tiles.map((b) => '<button type="button" data-gal="' + b.dataset.th + '" class="' + (b.dataset.th === cur ? 'on' : '') + '"><img src="pv-' + b.dataset.th + '.webp?v=1.5" alt="" loading="lazy"><span>' + b.textContent + ' ' + b.title + '</span></button>').join('') + '</div>' + (o && o.chosen ? '<button type="button" class="big ghost small" data-gal="*">↩️ Revenir à la table par défaut</button>' : '') + '<button type="button" class="big neon small" data-gal="">Fermer</button></div>';
    gal.addEventListener('click', (e) => { e.stopPropagation(); const g = e.target.closest('[data-gal]'); if (g && g.dataset.gal === '*') { o.pick(''); closeGal(); } else if (g && g.dataset.gal) openPv(tiles.find((b) => b.dataset.th === g.dataset.gal), o && o.pick); else if (g || e.target === gal) closeGal(); });
    document.body.appendChild(gal);
  }
  $('#btn-thgal').addEventListener('click', () => openGal('#settings'));
  $('#btn-table').addEventListener('click', () => openGal('#roomset'));
  document.addEventListener('click', (e) => {
    if (box && box.contains(e.target)) {
      e.stopPropagation();
      const a = e.target.closest('[data-pv]');
      if (a && a.dataset.pv === 'ok') { const b = tile, pick = onPick; closePv(); if (pick) pick(b.dataset.th); else { pass = true; b.click(); pass = false; } closeGal(); if (window.TPMusic) TPMusic.set('menu', gameTheme()); }
      else if (a || e.target === box) closePv();
      return;
    }
    const b = e.target.closest && e.target.closest('.ths.tiles [data-th]');
    if (b && !pass) { e.stopPropagation(); e.preventDefault(); openPv(b); }
  }, true);
})();
