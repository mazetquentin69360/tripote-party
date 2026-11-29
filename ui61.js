/* v61 : croix rouge pour fermer chaque fenêtre, et fenêtre « Créer une partie ». */
(function () {
  const $ = (s) => document.querySelector(s);
  const CLOSE = { settings: '#set-ok', roomset: '#roomset-ok', help: '#help-ok', troph: '#troph-ok', shop: '[data-s=close]', myprof: '[data-p=close]', teamhub: '[data-t=close]', create: '#cr-close', profile: null };
  const hasProfile = () => { try { return !!(JSON.parse(localStorage.getItem('tp_profile')) || {}).name; } catch (e) { return false; } };
  function shut(id) {
    const m = $('#' + id), b = CLOSE[id] && m.querySelector(CLOSE[id]);
    if (b) b.click(); else m.classList.add('hidden');
  }
  function dress(id) {
    const m = $('#' + id); if (!m) return;
    const sh = m.querySelector('.sheet'); if (!sh || sh.querySelector(':scope > .xrow')) return;
    if (id === 'profile' && !hasProfile()) return; /* premier lancement : il faut choisir un nom */
    const row = document.createElement('div'); row.className = 'xrow';
    row.innerHTML = '<button type="button" class="xclose" aria-label="Fermer"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg></button>';
    row.firstChild.onclick = (e) => { e.stopPropagation(); shut(id); };
    sh.prepend(row);
  }
  Object.keys(CLOSE).forEach((id) => {
    const m = $('#' + id); if (!m) return;
    dress(id);
    new MutationObserver(() => dress(id)).observe(m, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  });
  /* Créer une partie : en ligne, équipes, puis bots */
  const cr = $('#create');
  $('#btn-create').addEventListener('click', () => cr.classList.remove('hidden'));
  cr.addEventListener('click', (e) => { if (e.target === cr || e.target.closest('#btn-online, #btn-team, #btn-bots, #cr-close')) cr.classList.add('hidden'); });
})();
