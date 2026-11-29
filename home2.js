/* v46 : grandes scènes thématiques pour l'écran d'accueil (SVG, 390x844) */
(function () {
  const W = (b) => '<svg class="hz" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + b + '</svg>';
  const stars = (n, c) => Array.from({ length: n }, (_, i) => '<circle class="tw" style="animation-delay:' + (-(i * .37) % 3) + 's" cx="' + ((i * 97 + 23) % 380) + '" cy="' + ((i * 53 + 11) % 330) + '" r="' + (1 + (i % 3) * .6) + '" fill="' + (c || '#fff') + '"/>').join('');
  const tree = (x, y, s, c1, c2) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 -70 L24 -30 L12 -30 L32 8 L14 8 L38 50 L-38 50 L-14 8 L-32 8 L-12 -30 L-24 -30Z" fill="' + c1 + '"/><path d="M0 -70 L24 -30 L12 -30 L32 8 L14 8 L38 50 L0 50Z" fill="' + c2 + '" opacity=".55"/><rect x="-6" y="50" width="12" height="16" fill="#5b3a29"/></g>';

  /* PÂQUES : énorme œuf décoré + collines + petits œufs + lapin */
  const egg = '<g class="bob" style="transform-origin:195px 770px"><path id="eg" d="M195 395 C285 395 338 520 338 625 C338 725 276 790 195 790 C114 790 52 725 52 625 C52 520 105 395 195 395Z" fill="url(#ge)" stroke="#fff" stroke-width="5" stroke-opacity=".7"/>' +
    '<clipPath id="ce"><path d="M195 395 C285 395 338 520 338 625 C338 725 276 790 195 790 C114 790 52 725 52 625 C52 520 105 395 195 395Z"/></clipPath><g clip-path="url(#ce)">' +
    '<path d="M40 540 l22 -22 22 22 22 -22 22 22 22 -22 22 22 22 -22 22 22 22 -22 22 22 22 -22 22 22 22 -22 22 22 22 -22 22 22 V575 H40Z" fill="#a78bfa"/>' +
    '<rect x="40" y="610" width="320" height="26" fill="#f472b6"/><rect x="40" y="650" width="320" height="10" fill="#fde047"/>' +
    Array.from({ length: 9 }, (_, i) => '<circle cx="' + (75 + i * 30) + '" cy="' + (692 + (i % 2) * 18) + '" r="8" fill="' + ['#22d3ee', '#fb7185', '#fde047'][i % 3] + '"/>').join('') +
    '<ellipse cx="150" cy="470" rx="32" ry="60" fill="#fff" opacity=".35" transform="rotate(-18 150 470)"/></g></g>';
  const small = (x, y, c, c2, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 -26 C15 -26 24 -6 24 8 C24 22 14 30 0 30 C-14 30 -24 22 -24 8 C-24 -6 -15 -26 0 -26Z" fill="' + c + '"/><path d="M-23 6 l8 -8 8 8 8 -8 8 8 8 -8 8 8 8 -8 V14 H-23Z" fill="' + c2 + '"/></g>';
  const easter = W('<defs><linearGradient id="ge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbcfe8"/><stop offset=".55" stop-color="#fde68a"/><stop offset="1" stop-color="#93c5fd"/></linearGradient></defs>' +
    '<circle cx="320" cy="90" r="46" fill="#fff7ae" opacity=".9"/><g class="drift" fill="#fff" opacity=".85"><ellipse cx="70" cy="110" rx="46" ry="16"/><ellipse cx="102" cy="100" rx="30" ry="16"/><ellipse cx="250" cy="180" rx="40" ry="13"/></g>' +
    '<path d="M0 640 C80 580 160 600 230 640 C300 676 350 640 390 610 V844 H0Z" fill="#86efac"/><path d="M0 720 C90 680 200 710 290 690 C340 680 370 690 390 700 V844 H0Z" fill="#4ade80"/>' +
    small(40, 700, '#f9a8d4', '#fff', 1.1) + small(350, 705, '#93c5fd', '#fde047', 1.2) + small(90, 790, '#fde047', '#fb7185', .9) + small(310, 800, '#c4b5fd', '#fff', 1) + small(20, 590, '#fb7185', '#fde047', .8) + small(372, 560, '#a7f3d0', '#f472b6', .8) + egg +
    '<g class="bob2" style="transform-origin:195px 395px"><ellipse cx="170" cy="368" rx="12" ry="40" fill="#fff" stroke="#f9a8d4" stroke-width="4"/><ellipse cx="170" cy="368" rx="5" ry="26" fill="#f9a8d4"/><ellipse cx="222" cy="368" rx="12" ry="40" fill="#fff" stroke="#f9a8d4" stroke-width="4" transform="rotate(12 222 400)"/><ellipse cx="222" cy="368" rx="5" ry="26" fill="#f9a8d4" transform="rotate(12 222 400)"/></g>' +
    '<g>' + [30, 135, 255, 345].map((x, i) => '<g transform="translate(' + x + ' ' + (760 + (i % 2) * 40) + ')"><circle r="9" fill="#fff"/><circle r="4" fill="#fde047"/><circle cx="-11" cy="-4" r="6" fill="#f9a8d4"/><circle cx="11" cy="-4" r="6" fill="#f9a8d4"/></g>').join('') + '</g>');

  /* SKI : énorme montagne enneigée + télésiège + sapins + skieur */
  const ski = W('<defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#312e81"/><stop offset="1" stop-color="#0e7490"/></linearGradient><linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0f2fe"/><stop offset=".5" stop-color="#7dd3fc"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs>' +
    '<rect width="390" height="844" fill="url(#gs)" opacity=".9"/>' + stars(30, '#e0f2fe') + '<circle cx="320" cy="96" r="30" fill="#fef9c3"/><circle cx="332" cy="88" r="26" fill="#312e81" opacity=".55"/>' +
    '<path d="M-20 844 L-20 520 L70 430 L120 470 L200 250 L250 330 L300 290 L420 470 L420 844Z" fill="#1e3a8a" opacity=".6"/>' +
    '<path d="M-30 844 L150 300 L195 205 L240 300 L430 844Z" fill="url(#gm)"/><path d="M195 205 L240 300 L215 288 L200 318 L185 290 L150 300Z" fill="#fff"/><path d="M195 205 L240 300 L430 844 L300 844Z" fill="#1e3a8a" opacity=".35"/>' +
    '<path d="M150 400 L195 330 L240 400 L215 392 L195 420 L175 392Z" fill="#fff" opacity=".9"/>' +
    '<path class="trk" d="M40 360 L350 150" stroke="#0f172a" stroke-width="2" fill="none"/><g class="lift"><line x1="0" y1="0" x2="0" y2="14" stroke="#0f172a" stroke-width="2"/><rect x="-14" y="14" width="28" height="18" rx="4" fill="#f43f5e"/><rect x="-10" y="18" width="20" height="8" fill="#fde68a"/></g>' +
    '<path d="M0 700 C100 640 260 690 390 620 V844 H0Z" fill="#e0f2fe"/><path d="M0 770 C120 730 250 780 390 730 V844 H0Z" fill="#fff"/>' +
    tree(35, 730, 1.1, '#065f46', '#064e3b') + tree(90, 770, .8, '#047857', '#064e3b') + tree(350, 735, 1.2, '#065f46', '#064e3b') + tree(300, 775, .85, '#047857', '#064e3b') +
    '<g class="skier"><circle cx="0" cy="-16" r="6" fill="#fde68a"/><path d="M0 -10 L-8 8 M0 -10 L10 4 M-8 8 L-2 18 M-8 8 L-14 18" stroke="#f43f5e" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-18 22 L16 14" stroke="#22d3ee" stroke-width="3"/></g>');

  /* ENFERS : énorme volcan, lave, démon */
  const hell = W('<defs><linearGradient id="gh" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff6a00"/><stop offset=".5" stop-color="#b91c1c"/><stop offset="1" stop-color="#1a0303"/></linearGradient><radialGradient id="gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fde047"/><stop offset=".5" stop-color="#f97316"/><stop offset="1" stop-color="#f9731600"/></radialGradient></defs>' +
    '<rect width="390" height="844" fill="url(#gh)" opacity=".55"/><circle class="glow" cx="195" cy="330" r="190" fill="url(#gl)"/>' +
    '<path d="M-20 844 L110 430 L165 360 L150 330 L240 330 L225 360 L280 430 L410 844Z" fill="#1c0a0a"/><path d="M150 330 L240 330 L225 360 L205 345 L190 372 L172 350 L165 360Z" fill="#fb923c"/>' +
    '<path class="lava" d="M190 372 C180 430 215 470 190 540 C170 600 220 650 195 720 L240 720 C262 650 215 600 238 540 C262 470 220 430 205 372Z" fill="#fb923c"/><path d="M150 440 C140 500 170 540 150 610" stroke="#f97316" stroke-width="8" fill="none" class="lava"/><path d="M250 450 C262 510 232 560 255 640" stroke="#f97316" stroke-width="7" fill="none" class="lava"/>' +
    '<g class="erupt">' + [0, 1, 2, 3, 4, 5, 6].map((i) => '<circle cx="' + (172 + i * 8) + '" cy="320" r="' + (3 + i % 3) + '" fill="#fde047" style="animation-delay:' + (-i * .5) + 's;--dx:' + ((i - 3) * 26) + 'px"/>').join('') + '</g>' +
    '<path d="M0 760 C60 730 120 790 195 760 C270 730 330 790 390 750 V844 H0Z" fill="#f97316"/><path d="M0 800 C80 780 160 820 250 795 C320 775 360 810 390 800 V844 H0Z" fill="#fde047" opacity=".8"/>' +
    '<g transform="translate(60 250)"><path d="M-34 -42 Q-50 -86 -22 -66 Q-4 -76 14 -66 Q42 -86 28 -42 Q42 -6 0 12 Q-48 -6 -34 -42Z" fill="#7f1d1d"/><path d="M-22 -34 l12 8 -14 4Z M18 -34 l-12 8 14 4Z" fill="#fde047"/><path d="M-12 -6 Q0 6 12 -6" stroke="#fde047" stroke-width="3" fill="none"/></g>' +
    '<g transform="translate(335 230) scale(.8)"><path d="M-34 -42 Q-50 -86 -22 -66 Q-4 -76 14 -66 Q42 -86 28 -42 Q42 -6 0 12 Q-48 -6 -34 -42Z" fill="#450a0a"/><path d="M-22 -34 l12 8 -14 4Z M18 -34 l-12 8 14 4Z" fill="#f97316"/></g>');

  /* HALLOWEEN : lune géante, maison hantée, arbre, chauves-souris */
  const bat = (x, y, s, d) => '<g class="fly" style="animation-delay:' + d + 's" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 C-6 -10 -20 -12 -34 -2 C-26 -2 -22 4 -18 8 C-14 4 -8 4 0 8 C8 4 14 4 18 8 C22 4 26 -2 34 -2 C20 -12 6 -10 0 0Z" fill="#0b0612"/></g>';
  const haunt = W('<defs><radialGradient id="gmn" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#fde68a"/><stop offset="1" stop-color="#fde68a00"/></radialGradient></defs>' +
    '<circle cx="330" cy="80" r="130" fill="url(#gmn)" opacity=".6"/><circle cx="330" cy="80" r="70" fill="#fef3c7"/><circle cx="312" cy="66" r="11" fill="#fcd34d" opacity=".6"/><circle cx="346" cy="98" r="15" fill="#fcd34d" opacity=".5"/>' + stars(18, '#fde68a') + bat(80, 120, 1, 0) + bat(180, 70, .7, -1) + bat(330, 290, .8, -2) +
    '<path d="M0 700 C100 670 200 720 390 680 V844 H0Z" fill="#150a20"/>' +
    '<g transform="translate(70 700)"><path d="M0 0 V-120 L40 -170 L80 -120 V0Z" fill="#0b0612"/><path d="M-30 0 V-70 L10 -96 V0Z M60 0 V-96 L100 -70 V0Z" fill="#0b0612"/><rect x="20" y="-110" width="16" height="22" fill="#f59e0b" class="tw"/><rect x="48" y="-70" width="14" height="20" fill="#f59e0b" class="tw" style="animation-delay:-1s"/><rect x="-14" y="-44" width="14" height="18" fill="#f59e0b" class="tw" style="animation-delay:-2s"/><rect x="74" y="-44" width="14" height="18" fill="#f59e0b" class="tw" style="animation-delay:-.5s"/><path d="M36 0 V-26 A10 10 0 0 1 56 -26 V0Z" fill="#7c2d12"/></g>' +
    '<g transform="translate(310 700)" stroke="#0b0612" stroke-width="10" fill="none" stroke-linecap="round"><path d="M0 0 V-130 M0 -80 L-46 -130 M0 -100 L40 -150 M-46 -130 L-60 -170 M40 -150 L58 -190"/></g>' +
    Array.from({ length: 6 }, (_, i) => '<g transform="translate(' + (30 + i * 62) + ' ' + (778 + (i % 2) * 22) + ')"><path d="M-12 14 V-6 A12 12 0 0 1 12 -6 V14Z" fill="#6b7280"/><path d="M0 -6 V8 M-6 0 H6" stroke="#374151" stroke-width="2"/></g>').join('') +
    '<g transform="translate(190 800)"><ellipse rx="26" ry="22" fill="#f97316"/><path d="M-10 -22 Q0 -34 10 -22" stroke="#166534" stroke-width="5" fill="none"/><path d="M-14 -4 l6 -8 6 8Z M2 -4 l6 -8 6 8Z M-12 8 Q0 16 12 8" fill="#0b0612" stroke="#0b0612" stroke-width="2"/></g>');

  /* NOËL : énorme sapin décoré, neige, cadeaux, bonhomme de neige */
  const ball = (x, y, c) => '<circle class="tw" cx="' + x + '" cy="' + y + '" r="7" fill="' + c + '"/>';
  const xmas = W('<defs><linearGradient id="gx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16a34a"/><stop offset="1" stop-color="#14532d"/></linearGradient></defs>' + stars(26, '#fff') +
    '<path d="M0 760 C100 730 250 780 390 740 V844 H0Z" fill="#fff"/>' +
    '<g transform="translate(195 0)"><rect x="-16" y="720" width="32" height="50" fill="#7c2d12"/><path d="M0 330 L74 460 L40 460 L100 570 L58 570 L124 690 L-124 690 L-58 570 L-100 570 L-40 460 L-74 460Z" fill="url(#gx)"/><path d="M0 330 L74 460 L40 460 L100 570 L58 570 L124 690 L0 690Z" fill="#052e16" opacity=".35"/>' +
    '<path class="tw" d="M0 292 l9 22 24 2 -18 16 6 24 -21 -13 -21 13 6 -24 -18 -16 24 -2Z" fill="#fde047"/>' +
    '<path d="M-60 520 Q0 560 60 500 M-90 630 Q0 676 90 610 M-30 420 Q0 440 30 410" stroke="#fde047" stroke-width="4" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/>' +
    ball(-30, 470, '#ef4444') + ball(34, 440, '#3b82f6') + ball(-66, 600, '#fde047') + ball(20, 540, '#ef4444') + ball(78, 620, '#a855f7') + ball(-8, 640, '#3b82f6') + ball(-100, 668, '#ef4444') + ball(100, 668, '#fde047') + '</g>' +
    '<g transform="translate(60 770)"><rect x="-28" y="-32" width="56" height="42" fill="#ef4444"/><rect x="-5" y="-32" width="10" height="42" fill="#fde047"/><path d="M0 -32 C-22 -52 -6 -58 0 -32 C6 -58 22 -52 0 -32Z" fill="#fde047"/></g>' +
    '<g transform="translate(325 775)"><rect x="-24" y="-28" width="48" height="36" fill="#3b82f6"/><rect x="-5" y="-28" width="10" height="36" fill="#fff"/></g>' +
    '<g transform="translate(330 690)"><circle cy="46" r="34" fill="#fff"/><circle cy="0" r="24" fill="#fff"/><circle cx="-8" cy="-4" r="3" fill="#0f172a"/><circle cx="8" cy="-4" r="3" fill="#0f172a"/><path d="M0 2 L22 6 L0 9Z" fill="#f97316"/><rect x="-18" y="-36" width="36" height="14" fill="#0f172a"/><rect x="-26" y="-24" width="52" height="5" fill="#0f172a"/></g>');

  /* SAINT-VALENTIN : énorme cœur qui bat */
  const hp = 'M195 640 C60 540 40 420 120 380 C165 358 190 390 195 410 C200 390 225 358 270 380 C350 420 330 540 195 640Z';
  const love = W('<defs><radialGradient id="gv" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fda4af"/><stop offset=".6" stop-color="#e11d48"/><stop offset="1" stop-color="#9f1239"/></radialGradient></defs>' +
    '<g transform="translate(39 190) scale(.8)"><g class="beat" style="transform-origin:195px 520px"><path d="' + hp + '" fill="#fb7185" opacity=".35" transform="translate(195 520) scale(1.18) translate(-195 -520)"/><path d="' + hp + '" fill="url(#gv)"/><path d="M110 430 C100 460 120 490 140 500" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".55"/></g></g>' +
    '<path d="M30 300 L330 580" stroke="#fde68a" stroke-width="5"/><path d="M330 580 l-26 -2 16 -18Z" fill="#fde68a"/><path d="M30 300 l-18 -14 M30 300 l-4 -24 M30 300 l-24 6" stroke="#f472b6" stroke-width="5"/>' +
    Array.from({ length: 9 }, (_, i) => '<path class="up" style="animation-delay:' + (-i * 1.3) + 's;animation-duration:' + (8 + i % 3 * 2) + 's" transform="translate(' + (20 + i * 42) + ' 800) scale(' + (.5 + (i % 3) * .3) + ')" d="M0 14 C-20 0 -16 -18 0 -10 C16 -18 20 0 0 14Z" fill="' + ['#fb7185', '#f472b6', '#fda4af'][i % 3] + '"/>').join('') +
    '<path d="M0 800 C100 780 200 820 390 790 V844 H0Z" fill="#881337"/>');

  /* PLAGE : énorme soleil, mer, palmiers, parasol, voilier */
  const palm = (x, y, s) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0 C6 -60 -6 -110 4 -160" stroke="#92400e" stroke-width="14" fill="none" stroke-linecap="round"/><g class="sway" style="transform-origin:4px -160px" fill="#16a34a"><path d="M4 -160 C-30 -190 -70 -170 -90 -140 C-50 -160 -30 -158 4 -160Z"/><path d="M4 -160 C40 -196 80 -176 100 -146 C60 -164 36 -160 4 -160Z"/><path d="M4 -160 C-10 -200 10 -230 40 -236 C20 -214 14 -190 4 -160Z"/><path d="M4 -160 C-20 -196 -50 -208 -76 -200 C-50 -190 -26 -180 4 -160Z"/><circle cx="0" cy="-154" r="7" fill="#92400e"/><circle cx="12" cy="-150" r="7" fill="#78350f"/></g></g>';
  const beach = W('<defs><radialGradient id="gu" cx=".5" cy=".5" r=".5"><stop offset=".5" stop-color="#fde047"/><stop offset="1" stop-color="#fde04700"/></radialGradient></defs>' +
    '<circle class="spin" cx="300" cy="150" r="170" fill="url(#gu)" opacity=".75"/><circle cx="300" cy="150" r="70" fill="#fde047"/><circle cx="300" cy="150" r="70" fill="none" stroke="#fbbf24" stroke-width="6" stroke-dasharray="6 12" class="spin" style="transform-origin:300px 150px"/>' +
    '<rect y="560" width="390" height="140" fill="#0ea5e9"/><path class="wave" d="M0 580 q30 -14 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V620 H0Z" fill="#38bdf8"/><path class="wave2" d="M0 620 q30 -14 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V660 H0Z" fill="#7dd3fc" opacity=".8"/>' +
    '<g class="sail" transform="translate(110 560)"><path d="M0 0 V-80 L52 -12Z" fill="#fff"/><path d="M-6 0 H64 L50 14 H4Z" fill="#b45309"/></g>' +
    '<path d="M0 700 C120 670 260 720 390 690 V844 H0Z" fill="#fde68a"/><path d="M0 770 C140 745 260 790 390 760 V844 H0Z" fill="#fcd34d"/>' + palm(48, 740, 1.15) + palm(345, 750, 1) +
    '<g transform="translate(200 740)"><path d="M0 0 V-84" stroke="#78350f" stroke-width="5"/><path d="M-78 -80 A78 78 0 0 1 78 -80Z" fill="#ef4444"/><path d="M-26 -80 A78 78 0 0 1 -26 -150 M26 -80 A78 78 0 0 0 26 -150" stroke="#fff" stroke-width="12" fill="none"/></g>' +
    '<g transform="translate(120 810)"><path d="M0 0 l8 -14 8 14 8 -14 8 14Z" fill="#fb7185"/></g><g transform="translate(290 812)"><circle r="9" fill="#f9a8d4"/><path d="M0 -9 L0 -22 M-6 -7 L-16 -17 M6 -7 L16 -17" stroke="#f9a8d4" stroke-width="3"/></g>');

  window.TPHOME = { haunt: haunt, xmas: xmas, easter: easter, love: love, beach: beach, ski: ski, hell: hell };
})();
