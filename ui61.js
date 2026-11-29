/* v61 : fenêtre « Créer une partie » ; v63 : aperçu des tables (la croix rouge est retirée). */
(function () {
  const $ = (s) => document.querySelector(s);
  /* Créer une partie : en ligne, équipes, puis bots */
  const cr = $('#create');
  $('#btn-create').addEventListener('click', () => cr.classList.remove('hidden'));
  cr.addEventListener('click', (e) => { if (e.target === cr || e.target.closest('#btn-online, #btn-team, #btn-bots, #cr-close')) cr.classList.add('hidden'); });
  /* v63 : aperçu d'une table avant de la choisir (image réelle de la table + sa musique) */
  let box = null, tile = null, pass = false;
  const gameTheme = () => document.documentElement.dataset.theme || 'neon';
  function closePv() { if (!box) return; box.remove(); box = null; tile = null; if (window.TPMusic) TPMusic.set('menu', gameTheme()); }
  function openPv(b) {
    closePv(); tile = b; const t = b.dataset.th;
    box = document.createElement('div'); box.id = 'thpv';
    box.innerHTML = '<div class="pvbox"><h3>' + b.textContent + ' <span>' + b.title + '</span></h3><img src="pv-' + t + '.webp?v=63" alt="Aperçu de la table"><div class="pvbtns"><button type="button" class="big ghost small" data-pv="no">Retour</button><button type="button" class="big neon small" data-pv="ok">Choisir</button></div></div>';
    document.body.appendChild(box);
    if (window.TPMusic) TPMusic.set('game', t);
  }
  document.addEventListener('click', (e) => {
    if (box && box.contains(e.target)) {
      e.stopPropagation();
      const a = e.target.closest('[data-pv]');
      if (a && a.dataset.pv === 'ok') { const b = tile; closePv(); pass = true; b.click(); pass = false; if (window.TPMusic) TPMusic.set('menu', gameTheme()); }
      else if (a || e.target === box) closePv();
      return;
    }
    const b = e.target.closest && e.target.closest('.ths.tiles [data-th]');
    if (b && !pass) { e.stopPropagation(); e.preventDefault(); openPv(b); }
  }, true);
})();
