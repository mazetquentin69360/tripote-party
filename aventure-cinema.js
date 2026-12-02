/* Mode Aventure : cinématique d'ouverture (une fois par session) et grande cinématique de fin de chapitre. Aucun fichier d'image. */
(function () {
  const calm = () => (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (window.TPSet && TPSet.get('noAnim')) || document.documentElement.classList.contains('noanim');
  const lite = () => document.documentElement.classList.contains('lite');
  const seed = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const sparks = (n, cls, s) => { const R = seed(s); let h = ''; for (let i = 0; i < n; i++) h += '<i class="' + cls + '" style="left:' + Math.round(R() * 100) + '%;--d:' + (3 + R() * 4).toFixed(1) + 's;--l:-' + (R() * 5).toFixed(1) + 's;--s:' + (.5 + R()).toFixed(2) + '"></i>'; return h; };
  function show(cls, html, ms, minMs, done) {
    const el = document.createElement('div'); el.className = 'av-cin ' + cls; el.innerHTML = html + '<i class="cin-skip">Touche pour continuer</i>'; document.body.appendChild(el);
    let over = false; const t0 = Date.now();
    const end = () => { if (over) return; over = true; el.classList.add('out'); setTimeout(() => { el.remove(); done(); }, 420); };
    el.onclick = () => { if (Date.now() - t0 > minMs) end(); };
    setTimeout(end, ms);
  }
  window.TPCinema = {
    opening(done) {
      let seen = false; try { seen = sessionStorage.getItem('tp_open') === '1'; sessionStorage.setItem('tp_open', '1'); } catch (e) { /* stockage indisponible */ }
      if (seen || calm()) { done(); return; }
      show('op', '<div class="cin-bg"></div><div class="cin-sparks">' + sparks(lite() ? 10 : 26, 'cin-ember', 11) + '</div><small>MODE AVENTURE</small><h1><span>Les Cendres</span><span>de l\'Entre-Rives</span></h1><p>Un trio. Un Vagabond. Une marée qui revient.</p>', 4600, 900, done);
    },
    chapterEnd(info, done) {
      if (calm()) { done(); return; }
      const rows = '<div class="cin-rec"><span><b>' + info.trials + '</b>épreuves</span><span><b>' + info.seals + '</b>sceaux</span><span><b>' + info.scenes + '</b>récits</span></div>';
      show('end', '<div class="cin-bg"></div><div class="cin-rays"></div><div class="cin-sparks">' + sparks(lite() ? 12 : 34, 'cin-conf', 29) + '</div><small>CHAPITRE ' + info.id + ' TERMINÉ</small><div class="cin-stone">💠</div><h1><span>' + info.stone + '</span></h1><p>' + info.name + '</p>' + rows, 6200, 1500, done);
    }
  };
})();
