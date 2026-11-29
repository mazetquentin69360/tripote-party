/* v53 : 6 nouveaux thèmes (Jungle, Espace, Pirates, Cyberpunk, Far West, Moyen-Âge) : décor de table, scène d'accueil, musique. Tout est dessiné par le code. */
(function () {
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const sr = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const stars = (n, c, maxy) => R(n, (i) => '<circle class="tw" style="animation-delay:' + (-sr(i, 1) * 3) + 's" cx="' + (sr(i, 2) * 390) + '" cy="' + (sr(i, 3) * (maxy || 400)) + '" r="' + (.8 + sr(i, 4) * 1.6) + '" fill="' + (c || '#fff') + '"/>');
  const leaf = (x, y, s, rot, c1, c2) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')"><path d="M0 0 C30 -40 90 -50 130 -10 C90 -4 50 20 0 0Z" fill="' + c1 + '"/><path d="M0 0 C40 -22 80 -28 122 -10" stroke="' + c2 + '" stroke-width="3" fill="none"/></g>';
  const cloud = (x, y, s, c) => '<g class="drift" opacity=".8" fill="' + c + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="46" ry="15"/><ellipse cx="30" cy="-10" rx="30" ry="15"/></g>';

  /* JUNGLE : feuilles géantes, lianes qui se balancent, temple, soleil à travers la canopée, perroquet */
  const jungle = '<defs><radialGradient id="jsn" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fef08a"/><stop offset="1" stop-color="#fef08a" stop-opacity="0"/></radialGradient></defs>' +
    '<circle cx="300" cy="120" r="150" fill="url(#jsn)" opacity=".55"/>' +
    '<path d="M0 560 L60 470 L90 500 L150 420 L210 520 L260 450 L330 530 L390 470 V844 H0Z" fill="#14532d" opacity=".7"/>' +
    '<g fill="#1e3a1a"><path d="M118 470 h154 v34 h20 v64 h-194 v-64 h20z"/></g><g fill="#fde047" opacity=".7"><rect x="150" y="500" width="14" height="22" rx="7"/><rect x="226" y="500" width="14" height="22" rx="7"/></g>' +
    '<path d="M0 640 Q100 590 200 640 T390 620 V844 H0Z" fill="#166534"/><path d="M0 720 Q120 680 220 724 T390 706 V844 H0Z" fill="#15803d"/>' +
    R(5, (i) => '<g class="sw" style="transform-origin:' + (40 + i * 80) + 'px 0;animation-delay:' + (-i * .9) + 's"><path d="M' + (40 + i * 80) + ' 0 q' + (i % 2 ? 14 : -14) + ' 90 0 ' + (150 + sr(i, 5) * 150) + '" stroke="#166534" stroke-width="5" fill="none"/><circle cx="' + (40 + i * 80) + '" cy="' + (150 + sr(i, 5) * 150) + '" r="7" fill="#4ade80"/></g>') +
    leaf(-10, 130, 1.5, 30, '#15803d', '#86efac') + leaf(400, 160, 1.5, 150, '#16a34a', '#bbf7d0') + leaf(-10, 700, 1.7, -35, '#166534', '#4ade80') + leaf(400, 720, 1.7, -145, '#15803d', '#86efac') +
    '<g class="bob"><ellipse cx="86" cy="310" rx="22" ry="30" fill="#ef4444"/><circle cx="86" cy="276" r="15" fill="#ef4444"/><path d="M92 270 l16 6 -14 6z" fill="#fde047"/><circle cx="88" cy="272" r="3" fill="#111"/><path d="M70 330 l-24 70 l34 -40z" fill="#3b82f6"/><path d="M96 330 l16 56 l-6 -60z" fill="#22c55e"/></g>';
  /* ESPACE : Saturne géante, lune, fusée, nébuleuse */
  const space = '<defs><radialGradient id="spp" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fcd34d"/><stop offset=".6" stop-color="#f97316"/><stop offset="1" stop-color="#7c2d12"/></radialGradient><radialGradient id="spn" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#a855f7" stop-opacity=".55"/><stop offset="1" stop-color="#a855f7" stop-opacity="0"/></radialGradient></defs>' +
    '<ellipse cx="90" cy="180" rx="220" ry="140" fill="url(#spn)"/><ellipse cx="330" cy="560" rx="200" ry="150" fill="url(#spn)" opacity=".7"/>' + stars(70, '#fff', 844) +
    '<g class="bob"><circle cx="270" cy="250" r="98" fill="url(#spp)"/><path d="M190 230 q80 20 160 -4 M184 262 q90 24 172 -2 M200 290 q70 14 140 -4" stroke="#7c2d12" stroke-width="7" opacity=".4" fill="none"/>' +
    '<ellipse cx="270" cy="262" rx="190" ry="34" fill="none" stroke="#fde68a" stroke-width="12" opacity=".85" transform="rotate(-18 270 262)"/><ellipse cx="270" cy="262" rx="156" ry="26" fill="none" stroke="#fb923c" stroke-width="6" opacity=".7" transform="rotate(-18 270 262)"/></g>' +
    '<circle cx="62" cy="600" r="46" fill="#cbd5e1"/><circle cx="48" cy="590" r="9" fill="#94a3b8"/><circle cx="76" cy="616" r="6" fill="#94a3b8"/><circle cx="68" cy="578" r="5" fill="#94a3b8"/>' +
    '<g class="rkt"><path d="M60 740 l18 -60 l18 60z" fill="#e2e8f0"/><circle cx="78" cy="716" r="6" fill="#38bdf8"/><path d="M60 740 l-12 18 l20 -8zM96 740 l12 18 l-20 -8z" fill="#ef4444"/><path class="flm3" d="M70 746 q8 34 16 0z" fill="#fb923c"/></g>' +
    '<circle cx="330" cy="760" r="22" fill="#38bdf8"/><path d="M314 752 q14 -12 30 2 q-8 14 -20 8z" fill="#4ade80"/>';
  /* PIRATES : grand navire, lune, mer, coffre au trésor */
  const pirates = '<defs><radialGradient id="pmn" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#fef3c7"/><stop offset="1" stop-color="#fef3c7" stop-opacity="0"/></radialGradient></defs>' +
    stars(40, '#fff', 300) + '<circle cx="96" cy="130" r="80" fill="url(#pmn)"/><circle cx="96" cy="130" r="44" fill="#fef3c7"/>' +
    '<path d="M0 560 Q100 536 200 560 T390 552 V844 H0Z" fill="#0c4a6e"/>' +
    '<g class="rock" style="transform-origin:200px 580px"><path d="M70 560 h250 l-30 56 h-190z" fill="#451a03"/><path d="M70 560 h250" stroke="#92400e" stroke-width="5"/><rect x="194" y="340" width="8" height="222" fill="#78350f"/>' +
    '<path d="M202 350 q86 40 80 130 h-80z" fill="#f5f5f4"/><path d="M194 368 q-74 36 -66 112 h66z" fill="#e7e5e4"/><path d="M202 335 l42 14 -42 14z" fill="#111"/><circle cx="224" cy="349" r="4" fill="#fff"/>' +
    '<circle cx="124" cy="590" r="6" fill="#fde047"/><circle cx="196" cy="594" r="6" fill="#fde047"/><circle cx="268" cy="590" r="6" fill="#fde047"/></g>' +
    '<path class="wv1" d="M0 600 q25 -16 50 0 t50 0 50 0 50 0 50 0 50 0 50 0 50 0 V844 H0Z" fill="#0369a1"/><path class="wv2" d="M0 650 q25 -14 50 0 t50 0 50 0 50 0 50 0 50 0 50 0 50 0 V844 H0Z" fill="#075985"/><path d="M0 720 q30 -10 60 0 t60 0 60 0 60 0 60 0 60 0 60 0 V844 H0Z" fill="#082f49"/>' +
    '<g transform="translate(300 790)"><rect x="-34" y="-16" width="68" height="34" rx="6" fill="#92400e"/><path d="M-34 -16 q34 -30 68 0z" fill="#b45309"/><rect x="-6" y="-8" width="12" height="14" fill="#fde047"/></g>';
  /* CYBERPUNK : ville néon, soleil synthwave, pluie */
  const bld = (x, w, h, c) => '<rect x="' + x + '" y="' + (700 - h) + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>' + R(Math.floor(h / 26), (i) => R(Math.floor(w / 16), (j) => sr(i * 7 + j, x) > .45 ? '<rect x="' + (x + 5 + j * 16) + '" y="' + (700 - h + 8 + i * 26) + '" width="7" height="12" fill="' + (sr(i, j + x) > .5 ? '#22d3ee' : '#f472b6') + '" opacity=".8"/>' : ''));
  const cyber = '<defs><linearGradient id="cys" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde047"/><stop offset=".55" stop-color="#f472b6"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>' +
    '<circle cx="195" cy="360" r="120" fill="url(#cys)" opacity=".9"/><g fill="#0b0220">' + R(7, (i) => '<rect x="60" y="' + (380 + i * 16) + '" width="270" height="' + (2 + i) + '"/>') + '</g>' +
    bld(10, 60, 230, '#1e1b4b') + bld(70, 44, 320, '#312e81') + bld(114, 70, 200, '#1e1b4b') + bld(200, 50, 360, '#312e81') + bld(250, 64, 250, '#1e1b4b') + bld(314, 76, 300, '#312e81') +
    '<g class="neonA"><rect x="120" y="470" width="60" height="22" rx="4" fill="none" stroke="#22d3ee" stroke-width="3"/><text x="150" y="487" font-size="14" font-weight="900" fill="#22d3ee" text-anchor="middle">TRIO</text></g><g class="neonA n2"><rect x="256" y="520" width="50" height="20" rx="4" fill="none" stroke="#f472b6" stroke-width="3"/><text x="281" y="535" font-size="12" font-weight="900" fill="#f472b6" text-anchor="middle">PARTY</text></g>' +
    '<rect x="0" y="700" width="390" height="144" fill="#0b0220"/><g stroke="#a855f7" stroke-width="1.5" opacity=".7">' + R(9, (i) => '<path d="M' + (195 + (i - 4) * 20) + ' 700 L' + (195 + (i - 4) * 120) + ' 844"/>') + R(5, (i) => '<path d="M0 ' + (716 + i * i * 6) + ' H390"/>') + '</g>' +
    R(26, (i) => '<line class="rn" style="animation-delay:' + (-sr(i, 9) * 1.2) + 's" x1="' + (sr(i, 8) * 390) + '" y1="-30" x2="' + (sr(i, 8) * 390 - 8) + '" y2="0" stroke="#7dd3fc" stroke-width="1.5" opacity=".6"/>');
  /* FAR WEST : mesa, gros soleil, cactus, saloon, boule d'herbe */
  const west = '<defs><linearGradient id="wsu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fef08a"/><stop offset="1" stop-color="#fb923c"/></linearGradient></defs>' +
    '<circle cx="195" cy="360" r="130" fill="url(#wsu)"/><path d="M-10 560 L40 470 H120 L150 500 H210 L240 440 H330 L370 520 L410 540 V844 H-10Z" fill="#9a3412"/><path d="M-10 620 L60 560 H150 L200 600 H300 L360 566 H410 V844 H-10Z" fill="#c2410c"/><path d="M0 690 Q120 660 240 700 T390 680 V844 H0Z" fill="#d97706"/><path d="M0 760 Q140 730 260 766 T390 750 V844 H0Z" fill="#b45309"/>' +
    '<g fill="#166534"><rect x="44" y="590" width="16" height="90" rx="8"/><rect x="26" y="620" width="12" height="40" rx="6"/><rect x="26" y="640" width="30" height="10" rx="5"/><rect x="66" y="610" width="12" height="36" rx="6"/><rect x="60" y="630" width="24" height="9" rx="4"/></g>' +
    '<g transform="translate(250 650)"><rect x="0" y="0" width="100" height="60" fill="#78350f"/><path d="M-6 0 h112 l-8 -26 h-96z" fill="#92400e"/><rect x="38" y="20" width="24" height="40" fill="#451a03"/><rect x="10" y="14" width="18" height="18" fill="#fde047"/><rect x="72" y="14" width="18" height="18" fill="#fde047"/><text x="50" y="-8" font-size="13" font-weight="900" fill="#fef3c7" text-anchor="middle">SALOON</text></g>' +
    '<g class="tmb"><circle cx="60" cy="790" r="16" fill="none" stroke="#a16207" stroke-width="3"/><path d="M48 784 l24 12 M48 796 l24 -12 M60 774 v32" stroke="#a16207" stroke-width="2"/></g>' +
    '<g class="gull" fill="none" stroke="#1c1917" stroke-width="3"><path d="M40 160 q10 -10 20 0 q10 -10 20 0"/></g>';
  /* MOYEN-ÂGE : château, dragon, bannières, collines */
  const castle = '<defs><linearGradient id="cmo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#312e81"/><stop offset="1" stop-color="#be185d"/></linearGradient></defs>' +
    stars(30, '#fff', 260) + '<circle cx="310" cy="110" r="36" fill="#fef9c3"/>' +
    '<path d="M0 640 Q100 580 200 620 T390 600 V844 H0Z" fill="#14532d" opacity=".8"/>' +
    '<g fill="#1e1b4b"><rect x="70" y="400" width="250" height="240"/><rect x="40" y="340" width="70" height="300"/><rect x="280" y="340" width="70" height="300"/><rect x="155" y="300" width="80" height="340"/>' +
    '<path d="M36 340 l39 -56 l39 56zM276 340 l39 -56 l39 56zM151 300 l44 -64 l44 64z" fill="#7f1d1d"/>' + R(6, (i) => '<rect x="' + (72 + i * 42) + '" y="388" width="22" height="16"/>') + '</g>' +
    '<g fill="#fde047"><rect x="188" y="340" width="14" height="26" rx="7"/><rect x="64" y="400" width="12" height="22" rx="6"/><rect x="314" y="400" width="12" height="22" rx="6"/></g><path d="M165 640 v-60 q30 -34 60 0 v60z" fill="#451a03"/>' +
    '<path d="M195 236 v-40" stroke="#fff" stroke-width="3"/><path class="flg" d="M195 196 l40 12 -40 12z" fill="#ef4444"/>' +
    '<g class="dragon"><path d="M-30 190 q70 -50 150 -10 q40 -40 80 -10 q-20 30 -50 22 q-40 36 -90 14 q-60 24 -90 -16z" fill="#16a34a"/><path d="M60 170 q-10 -50 30 -60 q-6 30 20 46z" fill="#15803d"/><path d="M200 170 l30 -10 -14 20z" fill="#fde047"/><circle cx="188" cy="176" r="4" fill="#111"/><path class="brt" d="M230 184 q40 6 64 -10 q-20 24 -64 30z" fill="#fb923c"/></g>' +
    R(2, (i) => '<g transform="translate(' + (i ? 330 : 36) + ' 700)"><path d="M0 0 v-70" stroke="#78350f" stroke-width="5"/><path d="M0 -70 h30 v34 l-15 -10 -15 10z" fill="' + (i ? '#2563eb' : '#dc2626') + '"/></g>');

  const SC = { jungle: jungle, space: space, pirates: pirates, cyber: cyber, west: west, castle: castle };
  window.TPSCENES = window.TPSCENES || {};
  window.TPHOME = window.TPHOME || {};
  Object.keys(SC).forEach((k) => {
    window.TPSCENES[k] = () => '<div class="bd"><svg class="bdsvg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">' + SC[k] + '</svg></div>';
    window.TPHOME[k] = '<svg class="hz" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + SC[k] + '</svg>';
  });

  /* musiques */
  const Z = () => new Array(16).fill(0), P = (...a) => { const z = Z(); a.forEach((i) => { z[i] = 1; }); return z; };
  const SONGS = {
    jungle: { bpm: 118, sw: .06, roots: [45, 45, 43, 40], chords: [[57, 60, 64], [57, 60, 64], [55, 59, 62], [52, 55, 59]], bass: P(0, 3, 6, 10, 12), kick: P(0, 6, 10), clap: P(4, 12), hat: P(2, 5, 8, 11, 14), stab: P(3, 9, 14), arp: 0,
      lead: [[[0, 69], [3, 72], [6, 69], [10, 67]], [[0, 69], [3, 72], [6, 76], [10, 72]], [[0, 67], [3, 71], [6, 67], [10, 64]], [[0, 64], [3, 67], [6, 71], [10, 67]]], tm: { bass: 'triangle', bassVol: .5, lead: 'square', leadLen: 1.4, leadVol: .14, leadCut: 1400, stab: 'triangle', stabVol: .12, arp: 0, kick: .9, hat: .12 } },
    space: { bpm: 100, sw: 0, roots: [40, 36, 43, 38], chords: [[52, 59, 64], [48, 55, 60], [55, 59, 62], [50, 57, 62]], bass: P(0, 8), kick: P(0, 8), clap: Z(), hat: P(4, 12), stab: P(6, 14), pad: 1, arp: 1,
      lead: [[[0, 76], [6, 79], [10, 83]], [[0, 72], [6, 76], [10, 79]], [[0, 74], [6, 79], [10, 83]], [[0, 74], [6, 78], [10, 81]]], tm: { bass: 'sine', lead: 'sine', leadLen: 6, leadVol: .2, stab: 'triangle', stabVol: .08, stabCut: 1400, arp: 1, kick: .5, hat: .07 } },
    pirates: { bpm: 126, sw: .12, roots: [38, 38, 43, 38], chords: [[50, 57, 62], [50, 57, 62], [55, 59, 62], [50, 57, 62]], bass: P(0, 6, 8, 14), kick: P(0, 8), clap: P(4, 12), hat: P(2, 6, 10, 14), stab: P(2, 6, 10, 14), arp: 0,
      lead: [[[0, 74], [2, 74], [4, 77], [6, 81], [8, 81], [10, 79], [12, 77]], [[0, 74], [2, 74], [4, 77], [6, 81], [8, 81], [10, 79], [12, 77]], [[0, 74], [2, 79], [4, 79], [6, 79], [8, 77], [10, 76], [12, 77]], [[0, 74], [4, 72], [8, 69], [12, 74]]], tm: { bass: 'sawtooth', bassCut: 500, bassVol: .4, lead: 'square', leadLen: 1.6, leadVol: .13, leadCut: 1800, stab: 'triangle', stabVol: .13, arp: 0, kick: .8, hat: .12 } },
    cyber: { bpm: 112, sw: 0, roots: [41, 41, 44, 39], chords: [[53, 56, 60], [53, 56, 60], [56, 60, 63], [51, 55, 58]], bass: P(0, 3, 4, 7, 8, 11, 12, 15), kick: P(0, 4, 8, 12), clap: P(4, 12), hat: P(2, 6, 10, 14), stab: P(0, 6, 10), arp: 1,
      lead: [[[0, 77], [3, 80], [6, 84], [10, 80]], [[0, 77], [3, 80], [6, 82], [10, 80]], [[0, 80], [3, 84], [6, 87], [10, 84]], [[0, 79], [3, 82], [6, 86], [10, 82]]], tm: { bass: 'sawtooth', bassCut: 600, bassVol: .45, lead: 'sawtooth', leadLen: 1.6, leadVol: .13, leadCut: 2200, stab: 'square', stabVol: .07, stabCut: 1400, arp: 1, kick: 1, hat: .11 } },
    west: { bpm: 108, sw: .1, roots: [45, 45, 40, 45], chords: [[57, 60, 64], [57, 60, 64], [52, 56, 59], [57, 60, 64]], bass: P(0, 8), kick: P(0, 8), clap: P(4, 12), hat: P(2, 6, 10, 14), stab: P(6, 14), arp: 0,
      lead: [[[0, 76], [4, 72], [6, 69], [8, 72], [12, 76]], [[0, 76], [4, 72], [6, 69], [8, 72], [12, 69]], [[0, 71], [4, 68], [6, 71], [8, 76], [12, 75]], [[0, 76], [3, 72], [6, 69], [8, 64]]], tm: { bass: 'triangle', bassVol: .45, lead: 'sawtooth', leadLen: 2.4, leadVol: .12, leadCut: 1300, stab: 'triangle', stabVol: .1, arp: 0, kick: .6, hat: .09 } },
    castle: { bpm: 96, sw: .05, roots: [38, 41, 43, 38], chords: [[50, 57, 62], [53, 57, 60], [55, 58, 62], [50, 57, 62]], bass: P(0, 6, 8), kick: P(0, 8), clap: P(12), hat: P(4, 10), stab: P(2, 10), pad: 1, bells: 1,
      lead: [[[0, 74], [4, 77], [8, 81], [12, 77]], [[0, 77], [4, 81], [8, 84], [12, 81]], [[0, 79], [4, 83], [8, 86], [12, 83]], [[0, 74], [4, 77], [8, 74], [12, 69]]], tm: { bass: 'sawtooth', bassCut: 380, bassVol: .4, lead: 'triangle', leadLen: 3, leadVol: .2, stab: 'sine', stabVol: .1, arp: 0, kick: .7, hat: .08 } }
  };
  if (window.TPMusic && window.TPMusic.addSong) Object.keys(SONGS).forEach((k) => window.TPMusic.addSong(k, SONGS[k]));
})();
