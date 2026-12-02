/* Mode Aventure : ambiance animée de chaque décor (neige, lucioles, braises, bulles, sable…) et étalonnage de lumière.
   Sert aussi à regrouper les décors en « familles » pour choisir la musique de la scène. Aucun fichier d'image. */
(function () {
  const FAMS = {
    mer: ['sea', 'day', 'dawn', 'port', 'fleet', 'horizon'], foret: ['forest', 'root', 'primal', 'marches'], grotte: ['stone', 'cave', 'hold', 'pits', 'well', 'shadow', 'temple'],
    neige: ['blizzard', 'icehall', 'peak'], desert: ['dunes', 'canyon', 'saloon', 'cliffs'], taverne: ['tavern', 'deck', 'kitchen', 'club'], chateau: ['throne', 'fresco', 'citadel'],
    nuit: ['night', 'forestnight'], cosmos: ['portal', 'glitch', 'feed', 'seam'], vapeur: ['steam'], bonbon: ['candy', 'doudou'], abysses: ['tide', 'gulf', 'deep', 'abyss', 'wreck']
  };
  const OF = {}; Object.keys(FAMS).forEach((f) => FAMS[f].forEach((b) => { OF[b] = f; }));
  /* famille -> [type de particule, nombre, couleur] */
  const PART = {
    mer: ['spark', 10, '#ffffff'], foret: ['firefly', 14, '#d9f99d'], grotte: ['dust', 12, '#bae6fd'], neige: ['snow', 26, '#ffffff'], desert: ['sand', 16, '#fde68a'], taverne: ['dust', 12, '#fcd34d'],
    chateau: ['dust', 14, '#fde68a'], nuit: ['firefly', 12, '#93c5fd'], cosmos: ['star', 22, '#e9d5ff'], vapeur: ['steam', 9, '#e5e7eb'], bonbon: ['confetti', 20, '#f9a8d4'], abysses: ['bubble', 16, '#bae6fd']
  };
  const seed = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const fam = (bg) => OF[bg] || null;
  const html = (bg) => {
    const f = fam(bg), p = PART[f]; if (!p) return '';
    const R = seed(Array.from(bg).reduce((a, c) => a + c.charCodeAt(0) * 31, 7)), out = [];
    for (let i = 0; i < p[1]; i++) out.push('<i class="amb amb-' + p[0] + '" style="--x:' + Math.round(R() * 100) + '%;--y:' + Math.round(R() * 100) + '%;--d:' + (4 + R() * 9).toFixed(1) + 's;--l:-' + (R() * 9).toFixed(1) + 's;--s:' + (0.5 + R() * 1.1).toFixed(2) + ';--c:' + p[2] + ';--w:' + Math.round(R() * 40 - 20) + 'px"></i>');
    return '<div class="amb-layer">' + out.join('') + '</div>';
  };
  window.TPAmb = { fam, html, FAMS };
})();
