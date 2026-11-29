/* Grands décors derrière les tables (dessinés par le code, aucun fichier). */
(function () {
  const S = (inner, defs) => '<div class="bd"><svg class="bdsvg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">' + (defs ? '<defs>' + defs + '</defs>' : '') + inner + '</svg></div>';
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const sr = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const mir = (d) => d; // chemins déjà écrits des deux côtés

  /* ───────── LES ENFERS : démon géant, volcan en éruption ───────── */
  const hell = () => S(
    /* ailes */
    '<path d="M195 300 C120 250 44 190 -10 110 C34 168 62 196 74 208 C52 232 40 262 22 296 C84 274 134 292 195 336Z" fill="#3a0610"/>' +
    '<path d="M195 300 C270 250 346 190 400 110 C356 168 328 196 316 208 C338 232 350 262 368 296 C306 274 256 292 195 336Z" fill="#3a0610"/>' +
    '<path d="M60 206 L30 150 M92 214 L70 160 M300 206 L330 150 M270 214 L292 160" stroke="#5c0b16" stroke-width="3" fill="none"/>' +
    /* cornes + tête */
    '<path d="M146 150 C100 122 88 70 108 14 C122 68 150 98 176 118Z" fill="#240309"/><path d="M244 150 C290 122 302 70 282 14 C268 68 240 98 214 118Z" fill="#240309"/>' +
    '<ellipse cx="195" cy="192" rx="60" ry="72" fill="#5c0b16"/>' +
    '<path d="M138 186 L110 206 L140 214Z M252 186 L280 206 L250 214Z" fill="#5c0b16"/>' +
    '<path d="M156 168 L188 182 L160 194Z" fill="#fde047"/><path d="M234 168 L202 182 L230 194Z" fill="#fde047"/>' +
    '<path d="M148 156 L192 176 M242 156 L198 176" stroke="#1a0204" stroke-width="7" stroke-linecap="round"/>' +
    '<circle cx="168" cy="184" r="3" fill="#1a0204"/><circle cx="222" cy="184" r="3" fill="#1a0204"/>' +
    '<path d="M186 196 L195 218 L204 196Z" fill="#3a0610"/>' +
    '<path d="M148 238 Q195 284 242 238 Q195 254 148 238Z" fill="#14000a"/>' +
    '<path d="M158 243 l6 12 l6 -9 M178 250 l5 14 l6 -12 M204 250 l6 14 l5 -12 M222 243 l6 9 l6 -12" fill="#fff8e1" stroke="#fff8e1" stroke-width="2" stroke-linejoin="round"/>' +
    '<ellipse class="heye" cx="195" cy="192" rx="62" ry="74" fill="none" stroke="#ff4d1a" stroke-width="3" opacity=".5"/>' +
    /* fumée */
    '<g class="smoke" fill="#2a1414"><circle cx="150" cy="392" r="26" opacity=".5"/><circle cx="196" cy="372" r="34" opacity=".5"/><circle cx="244" cy="390" r="28" opacity=".5"/><circle cx="214" cy="340" r="22" opacity=".4"/></g>' +
    /* volcan */
    '<path d="M-10 720 L146 436 Q195 416 244 436 L400 720Z" fill="#26090a"/><path d="M146 436 L120 520 L160 500 L150 600 L196 520 L230 610 L240 500 L268 520 L244 436Z" fill="#3a1010" opacity=".8"/>' +
    '<ellipse cx="195" cy="434" rx="52" ry="12" fill="#ff7a1a"/><ellipse cx="195" cy="432" rx="38" ry="7" fill="#fde047"/>' +
    '<g stroke-linecap="round" fill="none"><path class="lvr" d="M170 440 Q150 500 168 560 Q150 620 172 700" stroke="#ff4d1a" stroke-width="9"/><path class="lvr l2" d="M210 440 Q236 510 214 580 Q238 640 220 720" stroke="#fb923c" stroke-width="8"/><path class="lvr l3" d="M192 442 Q196 520 186 600" stroke="#fde047" stroke-width="5"/></g>' +
    R(9, (i) => '<circle class="fb" cx="' + (170 + sr(i, 1) * 50) + '" cy="426" r="' + (4 + sr(i, 2) * 5) + '" fill="#ffb347" style="animation-delay:' + (-i * .5) + 's;--dx:' + ((sr(i, 3) - .5) * 220) + 'px"/>'));

  /* ───────── HALLOWEEN : clown tueur, sorcière sur la lune, bonbons ───────── */
  const haunt = () => S(
    '<circle cx="290" cy="118" r="50" fill="#fde68a" opacity=".9"/><circle cx="290" cy="118" r="50" fill="none" stroke="#f59e0b" stroke-width="3" opacity=".5"/>' +
    /* sorcière sur balai devant la lune */
    '<g class="witch" fill="#07030d"><path d="M236 124 L350 100" stroke="#07030d" stroke-width="5" stroke-linecap="round"/><path d="M236 124 L214 112 L222 128 L212 136Z"/><path d="M270 112 Q276 84 296 80 L290 96 Q308 88 320 98 Q300 104 290 112Z"/><path d="M284 76 L296 52 L304 82Z"/><ellipse cx="296" cy="82" rx="16" ry="4"/><circle cx="300" cy="94" r="7"/></g>' +
    /* clown tueur */
    '<g class="clown"><path d="M92 300 Q40 230 70 170 Q86 150 108 170 Q120 140 150 150 Q170 100 195 100 Q220 100 240 150 Q270 140 282 170 Q310 150 322 170 Q350 230 298 300Z" fill="#16a34a"/>' +
    '<ellipse cx="195" cy="224" rx="92" ry="104" fill="#f5f0e6"/>' +
    '<path d="M110 150 Q100 104 130 92 Q150 130 150 160Z" fill="#16a34a"/><path d="M280 150 Q290 104 260 92 Q240 130 240 160Z" fill="#16a34a"/>' +
    '<path d="M126 192 L168 206 L132 226Z" fill="#1a0204"/><path d="M264 192 L222 206 L258 226Z" fill="#1a0204"/>' +
    '<circle cx="150" cy="208" r="7" fill="#dc2626"/><circle cx="240" cy="208" r="7" fill="#dc2626"/>' +
    '<path d="M112 186 L172 198 M278 186 L218 198" stroke="#1a0204" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M136 214 Q130 262 118 290 M254 214 Q260 262 272 290" stroke="#3b82f6" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<circle cx="195" cy="238" r="20" fill="#dc2626"/><circle cx="188" cy="231" r="5" fill="#fca5a5"/>' +
    '<path d="M104 262 Q195 360 286 262 Q195 290 104 262Z" fill="#b91c1c"/>' +
    '<path d="M104 262 Q195 360 286 262 Q195 290 104 262Z" fill="#1a0204" transform="translate(0 -4) scale(1 .78) translate(0 66)" opacity=".85"/>' +
    '<path d="M122 270 l10 26 l9 -22 M150 280 l10 32 l10 -28 M182 288 l12 34 l12 -30 M214 282 l10 32 l10 -28 M244 274 l10 26 l9 -22" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g>' +
    /* toiles et tombes en bas */
    '<path d="M0 844 V760 q30 -30 60 -4 q34 -34 70 0 q40 -30 70 -6 q40 -30 80 2 q40 -26 80 0 q40 -24 70 8 V844Z" fill="#0a0414"/>' +
    '<path d="M44 760 V730 q0 -16 16 -16 t16 16 v30Z M280 762 V732 q0 -14 14 -14 t14 14 v30Z" fill="#1d1233"/>' +
    '<g class="eyes2" fill="#fde047"><circle cx="40" cy="520" r="4"/><circle cx="54" cy="520" r="4"/><circle cx="338" cy="470" r="4"/><circle cx="352" cy="470" r="4"/></g>');

  /* ───────── NOËL : grand sapin, boules, guirlandes ───────── */
  const xmas = () => {
    const balls = [[150, 200, '#ef4444'], [240, 190, '#facc15'], [192, 250, '#60a5fa'], [120, 300, '#facc15'], [270, 296, '#ef4444'], [196, 330, '#f472b6'], [96, 390, '#60a5fa'], [160, 388, '#ef4444'], [232, 382, '#facc15'], [300, 392, '#f472b6'], [70, 470, '#ef4444'], [140, 468, '#facc15'], [204, 462, '#60a5fa'], [268, 470, '#ef4444'], [330, 476, '#facc15'], [100, 548, '#f472b6'], [172, 552, '#60a5fa'], [244, 548, '#ef4444'], [316, 556, '#facc15'], [46, 560, '#facc15']];
    return S(
      '<g><path d="M195 60 L262 190 H228 L290 320 H246 L322 460 H264 L354 600 H36 L126 460 H68 L144 320 H100 L162 190 H128Z" fill="#14803d"/>' +
      '<path d="M195 60 L240 160 L195 140 L150 160Z" fill="#22a85a" opacity=".6"/><path d="M195 190 L246 300 L195 280 L144 300Z" fill="#22a85a" opacity=".45"/><path d="M195 320 L270 450 L195 430 L120 450Z" fill="#22a85a" opacity=".35"/>' +
      '<rect x="176" y="600" width="38" height="64" fill="#7a4a26"/></g>' +
      '<path d="M130 180 Q195 220 262 180 M104 300 Q195 350 286 300 M70 444 Q195 508 322 444 M46 574 Q195 640 344 574" stroke="#fde68a" stroke-width="4" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/>' +
      '<polygon class="star" points="195,14 206,42 236,42 212,60 221,90 195,72 169,90 178,60 154,42 184,42" fill="#fde047"/>' +
      balls.map((b, i) => '<circle class="bl" cx="' + b[0] + '" cy="' + b[1] + '" r="' + (10 + (i % 3) * 2) + '" fill="' + b[2] + '" style="animation-delay:' + (-i * .37) + 's"/><circle cx="' + (b[0] - 3) + '" cy="' + (b[1] - 4) + '" r="3" fill="#fff" opacity=".7"/>').join('') +
      R(16, (i) => '<circle class="lt" cx="' + (60 + sr(i, 5) * 270) + '" cy="' + (120 + sr(i, 6) * 440) + '" r="3.4" fill="' + ['#fff', '#fde047', '#7dd3fc', '#fca5a5'][i % 4] + '" style="animation-delay:' + (-i * .23) + 's"/>') +
      '<g><rect x="26" y="690" width="64" height="54" fill="#dc2626"/><rect x="52" y="690" width="12" height="54" fill="#fde68a"/><rect x="26" y="710" width="64" height="10" fill="#fde68a"/><rect x="300" y="700" width="56" height="48" fill="#2563eb"/><rect x="323" y="700" width="10" height="48" fill="#fde68a"/><rect x="236" y="720" width="44" height="30" fill="#16a34a"/><rect x="252" y="720" width="9" height="30" fill="#fde68a"/></g>' +
      '<path d="M0 844 V770 q60 -26 120 -4 t130 -2 t140 8 V844Z" fill="#e8f1fb" opacity=".95"/>');
  };

  /* ───────── SKI : montagne néon, télésiège, pistes, skieurs ───────── */
  const ski = () => S(
    '<g fill="#0e1b45"><path d="M-10 520 L110 250 L160 320 L230 130 L330 360 L400 280 V720 H-10Z"/></g>' +
    '<path d="M-10 520 L110 250 L160 320 L230 130 L330 360 L400 280" fill="none" stroke="#22d3ee" stroke-width="7" opacity=".35" stroke-linejoin="round"/><path d="M-10 520 L110 250 L160 320 L230 130 L330 360 L400 280" fill="none" stroke="#67e8f9" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M230 130 L200 196 L222 188 L240 214 L262 182 L286 212Z" fill="#e0f2fe"/><path d="M110 250 L92 290 L112 282 L130 296Z" fill="#e0f2fe"/>' +
    /* pistes */
    '<path id="sp1" d="M232 150 Q180 260 250 330 Q300 390 200 470 Q140 520 230 600" fill="none" stroke="#f0abfc" stroke-width="3.5" stroke-dasharray="9 7" opacity=".95"/>' +
    '<path id="sp2" d="M112 270 Q80 340 132 396 Q170 440 110 520" fill="none" stroke="#67e8f9" stroke-width="3" stroke-dasharray="7 6" opacity=".9"/>' +
    '<path d="M232 150 Q180 260 250 330 Q300 390 200 470 Q140 520 230 600" fill="none" stroke="#f0abfc" stroke-width="10" opacity=".14"/>' +
    /* télésiège */
    '<path id="cab" d="M-10 330 L120 410 L260 300 L400 372" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>' +
    '<path d="M120 410 V460 M260 300 V350" stroke="#94a3b8" stroke-width="5"/>' +
    '<g class="chair"><g><path d="M0 0 V16" stroke="#94a3b8" stroke-width="2"/><rect x="-8" y="16" width="16" height="7" rx="2" fill="#f472b6"/><circle cx="0" cy="12" r="3.5" fill="#fde68a"/><animateMotion dur="14s" repeatCount="indefinite" rotate="0"><mpath href="#cab"/></animateMotion></g><g><path d="M0 0 V16" stroke="#94a3b8" stroke-width="2"/><rect x="-8" y="16" width="16" height="7" rx="2" fill="#22d3ee"/><circle cx="0" cy="12" r="3.5" fill="#fde68a"/><animateMotion dur="14s" begin="-5s" repeatCount="indefinite" rotate="0"><mpath href="#cab"/></animateMotion></g><g><path d="M0 0 V16" stroke="#94a3b8" stroke-width="2"/><rect x="-8" y="16" width="16" height="7" rx="2" fill="#a3e635"/><circle cx="0" cy="12" r="3.5" fill="#fde68a"/><animateMotion dur="14s" begin="-10s" repeatCount="indefinite" rotate="0"><mpath href="#cab"/></animateMotion></g></g>' +
    /* skieurs sur les pistes */
    ['sp1|6s|0|#ef4444', 'sp1|6s|-3s|#facc15', 'sp2|4.5s|-1s|#a3e635', 'sp2|4.5s|-3.4s|#f472b6'].map((a) => { const p = a.split('|'); return '<g><path d="M-5 9 L5 5 M-5 13 L5 9" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/><circle cx="0" cy="-8" r="3.4" fill="#fcd9b6"/><rect x="-3.5" y="-5" width="7" height="10" rx="3" fill="' + p[3] + '"/><animateMotion dur="' + p[1] + '" begin="' + p[2] + '" repeatCount="indefinite" rotate="0"><mpath href="#' + p[0] + '"/></animateMotion></g>'; }).join('') +
    /* sapins */
    R(9, (i) => { const x = 20 + i * 44 + sr(i, 2) * 16, y = 640 + sr(i, 3) * 40; return '<path d="M' + x + ' ' + y + ' l12 -30 l-6 0 l10 -26 l-6 0 l8 -24 l-8 0 l-8 24 l-6 0 l10 26 l-6 0Z" fill="#0b3b3a"/>'; }) +
    /* néon : étoiles + enseigne */
    '<text x="195" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="34" letter-spacing="6" fill="none" stroke="#67e8f9" stroke-width="2.4" class="neonsign">SKI</text>' +
    R(14, (i) => '<circle class="lt" cx="' + (sr(i, 8) * 390) + '" cy="' + (sr(i, 9) * 250) + '" r="1.6" fill="#fff" style="animation-delay:' + (-i * .3) + 's"/>') +
    '<path d="M0 844 V744 q80 -36 170 -10 t130 4 t100 -8 V844Z" fill="#e9f3ff"/>');

  /* ───────── PÂQUES : plein d'œufs, collines, lapin ───────── */
  const egg = (x, y, s, c1, c2, p, d) => {
    const w = 16 * s, h = 21 * s, id = 'eg' + x + '_' + y;
    let dec = '';
    if (p === 0) dec = '<path d="M' + (-w) + ' ' + (h * .1) + ' q' + (w * .5) + ' ' + (-h * .22) + ' ' + w + ' 0 t' + w + ' 0" fill="none" stroke="' + c2 + '" stroke-width="' + (3 * s) + '"/>';
    else if (p === 1) dec = '<circle cx="' + (-w * .3) + '" cy="' + (-h * .2) + '" r="' + (3 * s) + '" fill="' + c2 + '"/><circle cx="' + (w * .35) + '" cy="' + (h * .15) + '" r="' + (3.5 * s) + '" fill="' + c2 + '"/><circle cx="' + (-w * .1) + '" cy="' + (h * .5) + '" r="' + (2.6 * s) + '" fill="' + c2 + '"/>';
    else dec = '<path d="M' + (-w) + ' ' + (h * .05) + ' l' + (w * .5) + ' ' + (-h * .2) + ' l' + (w * .5) + ' ' + (h * .2) + ' l' + (w * .5) + ' ' + (-h * .2) + ' l' + (w * .5) + ' ' + (h * .2) + '" fill="none" stroke="' + c2 + '" stroke-width="' + (3 * s) + '"/><rect x="' + (-w) + '" y="' + (h * .45) + '" width="' + (w * 2) + '" height="' + (4 * s) + '" fill="' + c2 + '"/>';
    return '<g class="eg" style="animation-delay:' + d + 's" transform="translate(' + x + ' ' + y + ')"><clipPath id="' + id + '"><ellipse cx="0" cy="0" rx="' + w + '" ry="' + h + '"/></clipPath><ellipse cx="0" cy="0" rx="' + w + '" ry="' + h + '" fill="' + c1 + '"/><g clip-path="url(#' + id + ')">' + dec + '</g><ellipse cx="' + (-w * .4) + '" cy="' + (-h * .45) + '" rx="' + (w * .18) + '" ry="' + (h * .3) + '" fill="#fff" opacity=".55" transform="rotate(20)"/></g>';
  };
  const PAL = [['#fda4af', '#fff'], ['#93c5fd', '#fde047'], ['#fde047', '#f472b6'], ['#86efac', '#fff'], ['#c4b5fd', '#fde047'], ['#fdba74', '#fff'], ['#67e8f9', '#f472b6']];
  const easter = () => S(
    '<path d="M0 560 Q100 480 200 540 T390 500 V844 H0Z" fill="#7dd87d"/><path d="M0 640 Q120 580 230 630 T390 600 V844 H0Z" fill="#5fc760"/><path d="M0 740 Q150 690 280 730 T390 710 V844 H0Z" fill="#43b04a"/>' +
    '<circle cx="320" cy="84" r="40" fill="#fff6a8" opacity=".9"/>' +
    R(10, (i) => '<path d="M' + (20 + i * 40) + ' 130 q' + (10 + sr(i, 2) * 8) + ' -16 ' + (24 + sr(i, 3) * 10) + ' 0 q-8 -2 -12 6 q-4 -8 -12 -6z" fill="#fff" opacity=".6"/>').slice(0, 0) +
    '<g fill="#fff" opacity=".85"><ellipse cx="80" cy="96" rx="40" ry="13"/><ellipse cx="110" cy="86" rx="28" ry="12"/><ellipse cx="250" cy="150" rx="46" ry="14"/><ellipse cx="282" cy="140" rx="28" ry="12"/></g>' +
    /* lapin */
    '<g class="bun"><ellipse cx="195" cy="470" rx="62" ry="72" fill="#fff"/><ellipse cx="160" cy="352" rx="17" ry="56" fill="#fff" transform="rotate(-10 160 352)"/><ellipse cx="230" cy="352" rx="17" ry="56" fill="#fff" transform="rotate(10 230 352)"/><ellipse cx="160" cy="354" rx="8" ry="40" fill="#fbb6ce" transform="rotate(-10 160 354)"/><ellipse cx="230" cy="354" rx="8" ry="40" fill="#fbb6ce" transform="rotate(10 230 354)"/><ellipse cx="195" cy="420" rx="56" ry="50" fill="#fff"/><circle cx="174" cy="414" r="6" fill="#1b1530"/><circle cx="216" cy="414" r="6" fill="#1b1530"/><circle cx="176" cy="412" r="2" fill="#fff"/><circle cx="218" cy="412" r="2" fill="#fff"/><ellipse cx="195" cy="432" rx="8" ry="6" fill="#f472b6"/><path d="M195 438 v8 M182 450 q13 8 26 0" stroke="#1b1530" stroke-width="2.5" fill="none"/><ellipse cx="156" cy="436" rx="9" ry="6" fill="#fbb6ce" opacity=".8"/><ellipse cx="234" cy="436" rx="9" ry="6" fill="#fbb6ce" opacity=".8"/><circle cx="195" cy="540" r="14" fill="#fff"/></g>' +
    R(26, (i) => { const x = 20 + sr(i, 1) * 350, y = i < 10 ? 190 + sr(i, 2) * 150 : 560 + sr(i, 3) * 250; const c = PAL[i % PAL.length]; return egg(x, y, .7 + sr(i, 4) * .8, c[0], c[1], i % 3, -sr(i, 5) * 4); }) +
    '<g><path d="M30 760 q60 40 120 0 l-14 50 q-46 16 -92 0Z" fill="#c08457"/><path d="M30 760 q60 -50 120 0" fill="none" stroke="#a16a3a" stroke-width="5"/></g>' +
    R(8, (i) => '<g transform="translate(' + (20 + i * 50) + ' ' + (700 + (i % 3) * 18) + ')"><circle r="5" fill="#fff"/><circle cx="9" r="5" fill="#fde047"/><circle cx="-9" r="5" fill="#f9a8d4"/><circle cy="9" r="5" fill="#fde047"/><circle cy="-9" r="5" fill="#f9a8d4"/><circle r="4" fill="#f59e0b"/></g>'));

  /* ───────── SAINT-VALENTIN : grand cœur néon, cupidon ───────── */
  const heart = (cx, cy, s) => 'M' + cx + ' ' + (cy + 40 * s) + ' C' + (cx - 70 * s) + ' ' + (cy - 4 * s) + ' ' + (cx - 40 * s) + ' ' + (cy - 60 * s) + ' ' + cx + ' ' + (cy - 20 * s) + ' C' + (cx + 40 * s) + ' ' + (cy - 60 * s) + ' ' + (cx + 70 * s) + ' ' + (cy - 4 * s) + ' ' + cx + ' ' + (cy + 40 * s) + 'Z';
  const love = () => S(
    '<path class="bh" d="' + heart(195, 300, 3.1) + '" fill="#be185d" opacity=".4"/><path d="' + heart(195, 300, 3.1) + '" fill="none" stroke="#f9a8d4" stroke-width="9" opacity=".28"/><path d="' + heart(195, 300, 3.1) + '" fill="none" stroke="#ffe4f0" stroke-width="3"/>' +
    '<path d="' + heart(195, 300, 2.2) + '" fill="none" stroke="#fb7185" stroke-width="3" opacity=".8"/>' +
    '<path d="' + heart(70, 600, 1) + '" fill="#f43f5e" opacity=".5"/><path d="' + heart(330, 560, 1.2) + '" fill="#f43f5e" opacity=".45"/><path d="' + heart(300, 740, .8) + '" fill="#ec4899" opacity=".5"/>' +
    /* flèche de cupidon */
    '<g class="arw"><path d="M30 390 L360 210" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/><path d="M360 210 l-22 -2 l8 -12z" fill="#fde68a"/><path d="M30 390 l16 -10 l-4 14z M40 396 l16 -10 l-4 14z" fill="#f472b6"/></g>' +
    /* cupidon */
    '<g class="cup"><circle cx="64" cy="132" r="19" fill="#fcd9b6"/><path d="M44 126 Q64 96 84 126" fill="#fde047"/><circle cx="58" cy="132" r="2.6" fill="#1b1530"/><circle cx="72" cy="132" r="2.6" fill="#1b1530"/><path d="M58 140 q6 5 12 0" stroke="#1b1530" stroke-width="2" fill="none"/><path d="M60 150 q-6 40 6 50 q12 -10 6 -50Z" fill="#fcd9b6"/><path d="M62 158 Q20 140 14 100 Q40 112 56 144Z" fill="#fff"/><path d="M70 158 Q112 140 118 100 Q92 112 76 144Z" fill="#fff"/><path d="M96 170 Q120 150 118 126" stroke="#92400e" stroke-width="4" fill="none"/></g>' +
    R(20, (i) => '<path class="hrt" d="' + heart(20 + sr(i, 1) * 350, 800, .22 + sr(i, 2) * .25) + '" fill="' + ['#fb7185', '#f472b6', '#fda4af', '#e11d48'][i % 4] + '" style="animation-delay:' + (-sr(i, 3) * 9) + 's;animation-duration:' + (7 + sr(i, 4) * 6) + 's"/>'));

  /* ───────── PLAGE : soleil, mer, palmiers, transat, voilier ───────── */
  const beach = () => S(
    '<circle class="sun" cx="195" cy="210" r="86" fill="#fde047"/><circle cx="195" cy="210" r="120" fill="#fde047" opacity=".25"/>' +
    '<g stroke="#fde047" stroke-width="5" stroke-linecap="round" opacity=".7" class="rays">' + R(16, (i) => { const a = i / 16 * 6.2832; return '<path d="M' + (195 + Math.cos(a) * 140).toFixed(1) + ' ' + (210 + Math.sin(a) * 140).toFixed(1) + ' L' + (195 + Math.cos(a) * 170).toFixed(1) + ' ' + (210 + Math.sin(a) * 170).toFixed(1) + '"/>'; }) + '</g>' +
    '<path d="M0 340 H390 V844 H0Z" fill="#22b8cf"/><path d="M0 340 H390 V400 H0Z" fill="#4dd0e1"/>' +
    '<path class="wv1" d="M-20 380 q30 -14 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><path class="wv2" d="M-20 430 q30 -14 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>' +
    /* voilier */
    '<g class="boat"><path d="M120 360 h70 l-12 18 h-46z" fill="#7a4a26"/><path d="M155 358 V270" stroke="#5a3416" stroke-width="3"/><path d="M158 276 L190 350 H158Z" fill="#fff"/><path d="M152 290 L126 350 H152Z" fill="#fb7185"/></g>' +
    /* sable */
    '<path d="M0 640 Q120 600 240 630 T390 610 V844 H0Z" fill="#f5deb3"/><path d="M0 720 Q140 690 280 716 T390 704 V844 H0Z" fill="#edcf92"/>' +
    /* palmiers */
    '<g fill="#7a4a26"><path d="M40 700 Q56 560 36 420 L48 420 Q72 560 62 700Z"/><path d="M350 700 Q338 580 358 440 L346 440 Q322 580 330 700Z"/></g>' +
    '<g fill="#15803d"><path d="M42 424 Q0 400 -20 440 Q20 420 42 430 Q10 380 -10 360 Q30 380 46 424 Q50 372 40 340 Q64 380 50 424 Q90 380 120 392 Q80 410 52 430 Q100 430 120 462 Q80 438 52 436Z"/><path d="M352 444 Q394 420 412 460 Q372 440 352 450 Q384 400 404 380 Q364 400 348 444 Q340 392 352 360 Q326 400 346 444 Q306 400 276 412 Q316 430 346 450 Q298 450 280 482 Q320 458 346 456Z"/></g>' +
    '<circle cx="48" cy="436" r="6" fill="#92400e"/><circle cx="40" cy="442" r="6" fill="#92400e"/><circle cx="350" cy="456" r="6" fill="#92400e"/>' +
    /* parasol + transat + ballon */
    '<g><path d="M240 700 L252 560" stroke="#7a4a26" stroke-width="4"/><path d="M190 566 Q252 500 314 566Z" fill="#fb7185"/><path d="M252 566 L218 566 Q232 524 252 516Z" fill="#fff" opacity=".9"/><path d="M252 566 L286 566 Q272 524 252 516Z" fill="#fff" opacity=".9"/></g>' +
    '<g><path d="M120 744 L168 690 L192 720 L140 760Z" fill="#38bdf8"/><path d="M120 744 L140 760 L120 790 L100 774Z" fill="#fde047"/><path d="M168 690 L184 640 L196 650 L192 720Z" fill="#38bdf8"/><path d="M120 744 L112 790 M140 760 L136 796" stroke="#7a4a26" stroke-width="4"/></g>' +
    '<g class="ball"><circle cx="300" cy="760" r="22" fill="#fff"/><path d="M300 738 A22 22 0 0 1 322 760 L300 760Z" fill="#ef4444"/><path d="M278 760 A22 22 0 0 1 300 738 L300 760Z" fill="#facc15"/><path d="M300 782 A22 22 0 0 1 278 760 L300 760Z" fill="#3b82f6"/></g>' +
    '<g fill="#f472b6"><path d="M60 790 l14 -22 l8 14 l10 -8 l-6 22z"/></g>');

  window.TPSCENES = { hell, haunt, xmas, ski, easter, love, beach };
})();
