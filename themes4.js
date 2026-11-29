/* v58 : 4 nouveaux mondes (Océan, Bonbons, Égypte, Dinosaures) : décor, accueil, musique. Tout est dessiné par le code. */
(function () {
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const sr = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const stars = (n, c, maxy) => R(n, (i) => '<circle class="tw" style="animation-delay:' + (-sr(i, 1) * 3) + 's" cx="' + (sr(i, 2) * 390) + '" cy="' + (sr(i, 3) * maxy) + '" r="' + (.8 + sr(i, 4) * 1.4) + '" fill="' + c + '"/>');
  const g = (id, a, b, c) => '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient>';
  const fish = (x, y, s, c, d) => '<g class="bob" style="animation-delay:' + d + 's"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse rx="26" ry="15" fill="' + c + '"/><path d="M-22 0 l-22 -15 v30z" fill="' + c + '"/><path d="M-4 -14 q10 -14 18 0z" fill="' + c + '"/><circle cx="14" cy="-4" r="5" fill="#fff"/><circle cx="15" cy="-4" r="2.4" fill="#111"/><path d="M-2 -12 q-8 12 0 24" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/></g></g>';

  /* OCÉAN : rayons de lumière, poissons, méduse, algues, coraux, épave */
  const ocean = '<defs>' + g('ocs', '#22d3ee', '#0369a1', '#082f49') + '</defs><rect width="390" height="844" fill="url(#ocs)" opacity=".55"/>' +
    '<g fill="#e0f2fe" opacity=".13">' + R(5, (i) => '<path class="sw" style="transform-origin:' + (30 + i * 85) + 'px 0;animation-delay:' + (-i * 1.1) + 's" d="M' + (30 + i * 85) + ' 0 l' + (i % 2 ? 60 : -30) + ' 560 h46 l' + (i % 2 ? -90 : 10) + ' -560z"/>') + '</g>' +
    fish(70, 190, 1.1, '#f97316', 0) + fish(300, 270, .8, '#facc15', -1.4) + fish(120, 420, .6, '#f472b6', -2.6) + fish(330, 110, .55, '#4ade80', -.8) +
    '<g class="bob" style="animation-delay:-2s"><path d="M286 440 q34 -56 68 0z" fill="#f0abfc" opacity=".85"/>' + R(5, (i) => '<path d="M' + (292 + i * 14) + ' 440 q' + (i % 2 ? 10 : -10) + ' 24 0 48 t0 40" stroke="#f0abfc" stroke-width="3" fill="none" opacity=".7"/>') + '<circle cx="308" cy="424" r="4" fill="#111"/><circle cx="332" cy="424" r="4" fill="#111"/></g>' +
    '<g stroke="#a5f3fc" stroke-width="2" fill="none" opacity=".7">' + R(14, (i) => '<circle class="tw" style="animation-delay:' + (-sr(i, 5) * 3) + 's" cx="' + (sr(i, 6) * 390) + '" cy="' + (100 + sr(i, 7) * 600) + '" r="' + (3 + sr(i, 8) * 7) + '"/>') + '</g>' +
    '<path d="M0 690 Q100 640 200 690 T390 670 V844 H0Z" fill="#a16207"/><path d="M0 750 Q120 710 220 754 T390 736 V844 H0Z" fill="#ca8a04"/>' +
    R(7, (i) => '<path class="sw" style="transform-origin:' + (16 + i * 60) + 'px 760px;animation-delay:' + (-i * .7) + 's" d="M' + (16 + i * 60) + ' 760 q-18 -40 0 -76 t0 -' + (50 + sr(i, 9) * 60) + '" stroke="' + (i % 2 ? '#16a34a' : '#15803d') + '" stroke-width="11" fill="none" stroke-linecap="round"/>') +
    '<g stroke="#f43f5e" stroke-width="10" stroke-linecap="round" fill="none"><path d="M60 790 v-46 M60 766 l-22 -22 M60 758 l22 -26"/></g><g stroke="#fb923c" stroke-width="9" stroke-linecap="round" fill="none"><path d="M320 800 v-52 M320 776 l-20 -24 M320 766 l24 -20"/></g>' +
    '<g transform="translate(196 722) rotate(-12)"><path d="M-70 0 h140 l-20 34 h-100z" fill="#451a03"/><rect x="-5" y="-60" width="8" height="62" fill="#78350f"/><circle cx="-28" cy="14" r="7" fill="#0c4a6e"/><circle cx="6" cy="14" r="7" fill="#0c4a6e"/></g>';
  /* BONBONS : sucettes géantes, nuages roses, collines en glace, maison en biscuit */
  const lolli = (x, y, r, c1, c2) => '<rect x="' + (x - 4) + '" y="' + y + '" width="8" height="' + (720 - y) + '" rx="4" fill="#fff"/><g class="sw" style="transform-origin:' + x + 'px ' + y + 'px"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c1 + '"/><path d="M' + x + ' ' + y + ' m0 -' + (r * .72) + ' a' + (r * .72) + ' ' + (r * .72) + ' 0 1 1 -' + (r * .7) + ' ' + (r * .8) + ' a' + (r * .45) + ' ' + (r * .45) + ' 0 1 1 ' + (r * .8) + ' -' + (r * .3) + '" fill="none" stroke="' + c2 + '" stroke-width="' + (r * .17) + '" stroke-linecap="round"/></g>';
  const puff = (x, y, s, c) => '<g class="drift" fill="' + c + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle r="24"/><circle cx="28" cy="6" r="18"/><circle cx="-28" cy="8" r="16"/><rect x="-44" y="8" width="88" height="16" rx="8"/></g>';
  const candy = '<defs>' + g('cds', '#a78bfa', '#f9a8d4', '#fde68a') + '</defs><rect width="390" height="844" fill="url(#cds)" opacity=".6"/>' +
    puff(80, 150, 1.2, '#fbcfe8') + puff(300, 230, .9, '#fff') + puff(180, 90, .7, '#fff') +
    lolli(52, 440, 48, '#ef4444', '#fff') + lolli(338, 390, 56, '#22d3ee', '#fdf4ff') + lolli(120, 540, 30, '#4ade80', '#fef9c3') +
    '<path d="M0 640 Q90 540 190 620 T390 590 V844 H0Z" fill="#f472b6"/><path d="M0 640 Q90 540 190 620 T390 590" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M0 730 Q120 660 240 726 T390 710 V844 H0Z" fill="#db2777"/>' +
    '<g transform="translate(236 596)"><rect width="104" height="76" rx="6" fill="#b45309"/><path d="M-12 6 L52 -52 L116 6Z" fill="#7c2d12"/><path d="M-12 6 q16 16 32 0 t32 0 32 0 32 0" stroke="#fff" stroke-width="7" fill="none"/><rect x="38" y="32" width="28" height="44" rx="14" fill="#fde047"/><circle cx="20" cy="30" r="9" fill="#38bdf8"/><circle cx="84" cy="30" r="9" fill="#4ade80"/></g>' +
    R(18, (i) => '<rect x="' + (sr(i, 11) * 380) + '" y="' + (736 + sr(i, 12) * 96) + '" width="14" height="5" rx="2.5" fill="' + ['#fde047', '#38bdf8', '#fff', '#4ade80'][i % 4] + '" transform="rotate(' + (sr(i, 13) * 180) + ' ' + (sr(i, 11) * 380 + 7) + ' ' + (738 + sr(i, 12) * 96) + ')"/>');
  /* ÉGYPTE : grand soleil, pyramides, sphinx, palmiers, Nil */
  const palm = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 q14 -60 4 -120" stroke="#78350f" stroke-width="11" fill="none" stroke-linecap="round"/><g class="sw" style="transform-origin:4px -120px"><path d="M4 -120 q-46 -30 -66 6 q34 -18 66 -6 q-26 -50 -60 -40 q36 4 60 40 q8 -54 48 -52 q-30 14 -48 52 q40 -30 62 0 q-32 -12 -62 0z" fill="#15803d"/></g></g>';
  const egypt = '<defs>' + g('egs', '#1e3a8a', '#f97316', '#fde68a') + '</defs><rect width="390" height="844" fill="url(#egs)" opacity=".65"/>' +
    stars(22, '#fff', 200) + '<circle cx="110" cy="260" r="74" fill="#fde047" opacity=".95"/><circle cx="110" cy="260" r="104" fill="#fde047" opacity=".25"/>' +
    '<path d="M120 640 L250 380 L390 640Z" fill="#d97706"/><path d="M250 380 L390 640 H280Z" fill="#92400e"/><path d="M-30 640 L74 450 L182 640Z" fill="#f59e0b"/><path d="M74 450 L182 640 H98Z" fill="#b45309"/><path d="M238 404 L250 380 L263 404 L252 400Z" fill="#fef08a"/>' +
    '<path d="M0 630 Q100 606 200 634 T390 624 V844 H0Z" fill="#d97706"/>' +
    '<g transform="translate(150 648)" fill="#a16207"><rect x="0" y="20" width="110" height="34" rx="12"/><rect x="82" y="42" width="52" height="12" rx="6"/><path d="M8 24 q-8 -52 24 -52 t24 52z"/><path d="M12 20 L2 -4 q6 -28 30 -28 t30 28 L52 20z" fill="#ca8a04"/><circle cx="32" cy="-2" r="17" fill="#d9a441"/><circle cx="26" cy="-5" r="2.6" fill="#111"/><circle cx="39" cy="-5" r="2.6" fill="#111"/></g>' +
    '<path d="M0 740 Q100 716 200 740 T390 730 V844 H0Z" fill="#0e7490"/><path class="wv1" d="M0 778 q25 -10 50 0 t50 0 50 0 50 0 50 0 50 0 50 0 50 0 V844 H0Z" fill="#155e75"/>' +
    palm(36, 736, 1.1) + palm(356, 746, .9) + '<g class="gull" fill="none" stroke="#1c1917" stroke-width="3"><path d="M40 130 q10 -10 20 0 q10 -10 20 0"/></g>';
  /* DINOSAURES : volcan, diplodocus, ptérodactyle, fougères, œufs */
  const fern = (x, y, s, c) => '<g class="sw" style="transform-origin:' + x + 'px ' + y + 'px"><g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + c + '">' + R(5, (i) => '<path d="M0 0 q' + ((i - 2) * 34 - 10) + ' -70 ' + ((i - 2) * 52) + ' -' + (92 - Math.abs(i - 2) * 22) + ' q' + (-(i - 2) * 14 + 22) + ' 38 ' + (-(i - 2) * 52) + ' ' + (92 - Math.abs(i - 2) * 22) + 'z"/>') + '</g></g>';
  const dino = '<defs>' + g('dns', '#451a03', '#ea580c', '#84cc16') + '</defs><rect width="390" height="844" fill="url(#dns)" opacity=".6"/>' +
    '<path d="M150 600 L238 330 h52 L390 580 V600Z" fill="#44403c"/><path d="M238 330 h52 l-8 26 -10 -12 -8 34 -12 -30 -10 6z" fill="#fb923c"/><g class="drift" fill="#78716c" opacity=".75"><circle cx="262" cy="288" r="24"/><circle cx="290" cy="260" r="30"/><circle cx="250" cy="238" r="20"/></g>' +
    R(6, (i) => '<circle class="tw" style="animation-delay:' + (-i * .5) + 's" cx="' + (222 + sr(i, 21) * 90) + '" cy="' + (270 + sr(i, 22) * 60) + '" r="' + (3 + sr(i, 23) * 3) + '" fill="#fde047"/>') +
    '<g class="bob"><path d="M40 190 q40 -34 70 -6 q28 -34 76 -22 q-32 10 -44 34 q-14 14 -34 6 q-22 -22 -68 -12z" fill="#57534e"/><path d="M106 186 l24 -12 -4 14z" fill="#57534e"/><circle cx="112" cy="188" r="2.5" fill="#fde047"/></g>' +
    '<path d="M0 620 Q100 570 200 612 T390 590 V844 H0Z" fill="#3f6212"/>' +
    '<g fill="#16a34a"><ellipse cx="150" cy="646" rx="74" ry="40"/><path d="M96 638 q-40 -6 -42 -96 q-2 -30 24 -30 q30 2 26 22 q-4 12 -22 10 q2 56 44 60z"/><path d="M208 640 q70 0 100 40 q-50 -18 -98 -6z"/><rect x="104" y="668" width="22" height="52" rx="9"/><rect x="170" y="668" width="22" height="52" rx="9"/></g><circle cx="76" cy="528" r="4" fill="#111"/><path d="M60 542 q12 8 26 0" stroke="#111" stroke-width="2.5" fill="none"/><g fill="#4ade80">' + R(6, (i) => '<circle cx="' + (112 + i * 16) + '" cy="' + (620 + Math.abs(i - 2.5) * 5) + '" r="7"/>') + '</g>' +
    '<path d="M0 724 Q120 690 220 730 T390 712 V844 H0Z" fill="#365314"/>' + fern(30, 780, 1.1, '#22c55e') + fern(362, 770, 1.2, '#15803d') + fern(228, 806, .7, '#4ade80') +
    '<g transform="translate(280 790)"><ellipse cx="-20" cy="0" rx="15" ry="20" fill="#fef3c7"/><ellipse cx="12" cy="4" rx="13" ry="17" fill="#fde68a"/><path d="M-32 -2 l8 6 7 -7 7 7 6 -5" stroke="#a16207" stroke-width="2" fill="none"/></g>';

  const SC = { ocean: ocean, candy: candy, egypt: egypt, dino: dino };
  window.TPSCENES = window.TPSCENES || {};
  window.TPHOME = window.TPHOME || {};
  Object.keys(SC).forEach((k) => {
    window.TPSCENES[k] = () => '<div class="bd"><svg class="bdsvg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">' + SC[k] + '</svg></div>';
    window.TPHOME[k] = '<svg class="hz" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + SC[k].replace(/id="(ocs|cds|egs|dns)"/g, 'id="$1h"').replace(/url\(#(ocs|cds|egs|dns)\)/g, 'url(#$1h)') + '</svg>';
  });

  /* musiques */
  const Z = () => new Array(16).fill(0), P = (...a) => { const z = Z(); a.forEach((i) => { z[i] = 1; }); return z; };
  const SONGS = {
    ocean: { bpm: 92, sw: .12, roots: [41, 45, 43, 48], chords: [[53, 57, 60, 64], [57, 60, 64], [55, 59, 62], [60, 64, 67]], bass: P(0, 7, 10), kick: P(0, 10), clap: Z(), hat: P(4, 12), stab: P(6, 14), pad: 1, arp: 1,
      lead: [[[0, 77], [6, 81], [10, 84]], [[0, 76], [6, 81], [10, 84]], [[0, 74], [6, 79], [10, 83]], [[0, 76], [8, 79]]], tm: { bass: 'sine', lead: 'sine', leadLen: 5, leadVol: .22, stab: 'sine', stabVol: .1, arp: 1, kick: .5, hat: .06 } },
    candy: { bpm: 132, sw: .08, roots: [48, 43, 41, 43], chords: [[60, 64, 67], [59, 62, 67], [57, 60, 65], [59, 62, 67]], bass: P(0, 4, 8, 12), kick: P(0, 8), clap: P(4, 12), hat: P(2, 6, 10, 14), stab: P(2, 6, 10, 14), bells: 1, arp: 1,
      lead: [[[0, 84], [2, 88], [4, 91], [8, 88], [12, 84]], [[0, 83], [2, 86], [4, 91], [8, 86], [12, 83]], [[0, 81], [2, 84], [4, 89], [8, 84], [12, 81]], [[0, 83], [3, 86], [6, 91], [10, 86]]], tm: { bass: 'triangle', bassVol: .4, lead: 'square', leadLen: 1.2, leadVol: .09, leadCut: 2400, stab: 'triangle', stabVol: .1, arp: 1, kick: .7, hat: .09 } },
    egypt: { bpm: 104, sw: .05, roots: [40, 41, 40, 38], chords: [[52, 56, 59], [53, 57, 60], [52, 56, 59], [50, 53, 57]], bass: P(0, 3, 6, 8, 11), kick: P(0, 6, 8), clap: P(4, 12), hat: P(2, 3, 7, 10, 11, 14), stab: P(7, 15), arp: 0,
      lead: [[[0, 76], [3, 77], [6, 80], [10, 77]], [[0, 76], [3, 77], [6, 81], [10, 80]], [[0, 76], [3, 80], [6, 83], [10, 80]], [[0, 77], [4, 76], [8, 74], [12, 76]]], tm: { bass: 'triangle', bassVol: .45, lead: 'sawtooth', leadLen: 2, leadVol: .12, leadCut: 1500, stab: 'triangle', stabVol: .1, arp: 0, kick: .7, hat: .1 } },
    dino: { bpm: 96, sw: .06, roots: [38, 38, 41, 36], chords: [[50, 53, 57], [50, 53, 57], [53, 57, 60], [48, 52, 55]], bass: P(0, 3, 8, 11), kick: P(0, 3, 6, 8, 11, 14), clap: P(12), hat: P(2, 10), stab: P(4, 12), pad: 1, arp: 0,
      lead: [[[0, 62], [6, 65], [10, 69]], [[0, 62], [6, 65], [10, 67]], [[0, 65], [6, 69], [10, 72]], [[0, 64], [8, 60]]], tm: { bass: 'sawtooth', bassCut: 360, bassVol: .45, lead: 'triangle', leadLen: 3, leadVol: .22, stab: 'sine', stabVol: .12, arp: 0, kick: 1, hat: .08 } }
  };
  if (window.TPMusic && window.TPMusic.addSong) Object.keys(SONGS).forEach((k) => window.TPMusic.addSong(k, SONGS[k]));
})();
