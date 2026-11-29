/* 40 personnages de profil (différents des 12 cartes). Dessinés par le code, aucun fichier image.
   Ids 13 à 52. Les anciens profils (1 à 12) continuent de marcher. */
(function () {
  const INK = '#1b1530', W = '#fff';
  const eye = (x, y, r, px, py, p) => { r = r || 8; px = px === undefined ? 1 : px; py = py === undefined ? 1.5 : py; p = p || 3.8; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff"/><circle cx="' + (x + px) + '" cy="' + (y + py) + '" r="' + p + '" fill="' + INK + '"/><circle cx="' + (x + px + 1.8) + '" cy="' + (y + py - 1.4) + '" r="1.3" fill="#fff"/>'; };
  const P = (d, f, extra) => '<path d="' + d + '" fill="' + (f || 'none') + '" ' + (extra || '') + '/>';
  const stroke = (d, c, w) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 3.5) + '" stroke-linecap="round" stroke-linejoin="round"/>';

  const EYES = {
    n: () => eye(82, 92) + eye(118, 92),
    a: () => eye(82, 94, 8, 2, 1.5) + eye(118, 94, 8, -2, 1.5) + stroke('M68 78 L94 88', INK, 5) + stroke('M132 78 L106 88', INK, 5),
    c: () => eye(100, 90, 17, 0, 2, 8),
    t: () => eye(80, 94, 7) + eye(120, 94, 7) + eye(100, 70, 7, 0, 1, 3.2),
    g: (c) => '<circle cx="82" cy="92" r="9" fill="' + (c || '#ffe14d') + '"/><circle cx="118" cy="92" r="9" fill="' + (c || '#ffe14d') + '"/><rect x="80.5" y="84" width="3" height="16" rx="1.5" fill="' + INK + '"/><rect x="116.5" y="84" width="3" height="16" rx="1.5" fill="' + INK + '"/>',
    x: () => stroke('M74 84 L90 100 M90 84 L74 100 M110 84 L126 100 M126 84 L110 100', INK, 4.5),
    s: () => stroke('M72 94 Q82 102 92 94 M108 94 Q118 102 128 94', INK, 4),
    v: () => '<rect x="58" y="78" width="84" height="26" rx="13" fill="#0f172a"/><rect x="64" y="85" width="72" height="12" rx="6" fill="#22d3ee"/><rect x="70" y="88" width="20" height="4" rx="2" fill="#fff" opacity=".8"/>',
    d: () => '<circle cx="82" cy="94" r="6.5" fill="' + INK + '"/><circle cx="118" cy="94" r="6.5" fill="' + INK + '"/><circle cx="84" cy="92" r="2" fill="#fff"/><circle cx="120" cy="92" r="2" fill="#fff"/>',
    k: () => '<circle cx="82" cy="94" r="7" fill="' + INK + '"/><circle cx="118" cy="94" r="7" fill="' + INK + '"/>',
    h: () => '<ellipse cx="80" cy="92" rx="13" ry="17" fill="#0b0618"/><ellipse cx="120" cy="92" rx="13" ry="17" fill="#0b0618"/><circle cx="76" cy="86" r="4" fill="#fff"/><circle cx="116" cy="86" r="4" fill="#fff"/>',
    o: () => '<polygon points="70,98 82,80 94,98" fill="#ffd23f"/><polygon points="106,98 118,80 130,98" fill="#ffd23f"/>'
  };
  const MOUTH = {
    sm: () => stroke('M82 116 Q100 134 118 116', INK, 4),
    op: () => '<path d="M80 114 Q100 142 120 114 Q100 120 80 114Z" fill="#5b1030"/><path d="M90 126 Q100 136 110 126 Q100 122 90 126Z" fill="#ff7a90"/>',
    fg: () => stroke('M80 114 Q100 130 120 114', INK, 4) + '<polygon points="88,119 93,119 90.5,129" fill="#fff"/><polygon points="107,119 112,119 109.5,129" fill="#fff"/>',
    zz: () => '<path d="M76 114 L84 122 L92 114 L100 122 L108 114 L116 122 L124 114 L122 130 Q100 140 78 130Z" fill="#2a0f1e"/><path d="M76 114 L84 122 L92 114 L100 122 L108 114 L116 122 L124 114" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>',
    fl: () => stroke('M84 120 L116 120', INK, 4.5),
    tk: () => stroke('M80 118 Q100 128 120 118', INK, 4) + '<path d="M82 118 L77 100 L90 117Z" fill="#fff8e1"/><path d="M118 118 L123 100 L110 117Z" fill="#fff8e1"/>',
    O: () => '<ellipse cx="100" cy="122" rx="9" ry="12" fill="#3a1a4a"/>',
    big: () => '<path d="M70 112 Q100 150 130 112 Z" fill="#4a0d2a"/><path d="M76 113 h8 v8 h-8z M92 114 h8 v10 h-8z M108 113 h8 v8 h-8z" fill="#fff"/>',
    st: () => stroke('M76 118 Q100 128 124 118', INK, 4) + stroke('M84 112 v12 M94 115 v12 M106 115 v12 M116 112 v12', INK, 2.5),
    sk: () => stroke('M82 120 L118 120', INK, 4) + stroke('M88 114 v12 M96 114 v12 M104 114 v12 M112 114 v12', INK, 3),
    cat: () => stroke('M100 114 L100 118', INK, 3) + stroke('M100 118 Q92 128 84 118 M100 118 Q108 128 116 118', INK, 3.5),
    none: () => ''
  };
  /* ── Éléments (dos / oreilles / haut / extras) ── */
  const HORN = (c, s) => P('M62 70 Q44 40 ' + (58 - s) + ' 22 Q70 46 82 62Z', c) + P('M138 70 Q156 40 ' + (142 + s) + ' 22 Q130 46 118 62Z', c);
  const HORNC = (c) => P('M60 74 Q34 66 40 36 Q44 24 52 20 Q50 44 74 58Z', c) + P('M140 74 Q166 66 160 36 Q156 24 148 20 Q150 44 126 58Z', c);
  const EARP = (c, i, y) => P('M60 ' + (y || 96) + ' L22 ' + ((y || 96) - 30) + ' L58 ' + ((y || 96) - 52) + 'Z', c) + P('M140 ' + (y || 96) + ' L178 ' + ((y || 96) - 30) + ' L142 ' + ((y || 96) - 52) + 'Z', c) + P('M54 ' + ((y || 96) - 8) + ' L34 ' + ((y || 96) - 28) + ' L54 ' + ((y || 96) - 42) + 'Z', i) + P('M146 ' + ((y || 96) - 8) + ' L166 ' + ((y || 96) - 28) + ' L146 ' + ((y || 96) - 42) + 'Z', i);
  const EARR = (c, i, y, r) => '<circle cx="' + (62) + '" cy="' + (y || 62) + '" r="' + (r || 16) + '" fill="' + c + '"/><circle cx="' + (138) + '" cy="' + (y || 62) + '" r="' + (r || 16) + '" fill="' + c + '"/><circle cx="62" cy="' + (y || 62) + '" r="' + ((r || 16) - 6) + '" fill="' + i + '"/><circle cx="138" cy="' + (y || 62) + '" r="' + ((r || 16) - 6) + '" fill="' + i + '"/>';
  const EARCAT = (c, i) => P('M58 70 L56 28 L90 54Z', c) + P('M142 70 L144 28 L110 54Z', c) + P('M62 62 L61 38 L80 54Z', i) + P('M138 62 L139 38 L120 54Z', i);
  const EARBIG = (c, i) => P('M60 80 L8 46 L12 96 L58 108Z', c) + P('M140 80 L192 46 L188 96 L142 108Z', c) + P('M52 84 L22 62 L24 92 L54 100Z', i) + P('M148 84 L178 62 L176 92 L146 100Z', i);
  const FUR = (c) => { let s = ''; for (let i = 0; i < 7; i++) { const x = 62 + i * 13; s += P('M' + x + ' 56 L' + (x + 7) + ' 40 L' + (x + 14) + ' 56Z', c); } return s; };
  const WINGS = (c, d) => P('M60 186 Q-6 150 4 96 Q40 120 54 150 Q30 118 34 80 Q72 110 70 160Z', c) + P('M140 186 Q206 150 196 96 Q160 120 146 150 Q170 118 166 80 Q128 110 130 160Z', c) + (d || '');
  const BATW = (c) => P('M64 176 Q-4 150 2 104 Q20 122 34 114 Q38 134 56 132 Q60 150 72 156Z', c) + P('M136 176 Q204 150 198 104 Q180 122 166 114 Q162 134 144 132 Q140 150 128 156Z', c);
  const SANTAHAT = (c) => P('M56 62 Q60 14 112 12 Q142 12 150 46 L146 62 Q100 48 56 62Z', c) + '<rect x="50" y="54" width="100" height="18" rx="9" fill="#fff"/><circle cx="150" cy="44" r="12" fill="#fff"/>';
  const ELFHAT = (c, t) => P('M58 62 Q70 26 128 6 Q132 30 142 62Q100 52 58 62Z', c) + '<rect x="52" y="54" width="96" height="14" rx="7" fill="' + t + '"/><circle cx="130" cy="8" r="9" fill="' + t + '"/>';
  const WITCH = (c) => '<ellipse cx="100" cy="58" rx="64" ry="12" fill="' + c + '"/>' + P('M64 58 Q82 24 94 -6 Q116 24 136 58Z', c) + '<rect x="66" y="42" width="68" height="10" fill="#f59e0b"/>';
  const PIRATE = (c) => P('M42 64 Q56 14 100 12 Q144 14 158 64 Q100 48 42 64Z', c) + '<circle cx="100" cy="38" r="9" fill="#fff"/><path d="M94 33 l12 10 M106 33 l-12 10" stroke="' + c + '" stroke-width="3"/><rect x="42" y="60" width="116" height="9" rx="4" fill="#7a1f12"/>';
  const TOPHAT = (c) => '<rect x="62" y="12" width="76" height="44" rx="6" fill="' + c + '"/><rect x="48" y="52" width="104" height="10" rx="5" fill="' + c + '"/><rect x="62" y="40" width="76" height="9" fill="#e11d48"/>';
  const COWBOY = (c) => '<ellipse cx="100" cy="56" rx="72" ry="13" fill="' + c + '"/>' + P('M64 56 Q66 18 100 22 Q134 18 136 56Z', c) + '<rect x="66" y="42" width="68" height="8" fill="#5a3416"/>';
  const HALO = () => '<ellipse cx="100" cy="30" rx="30" ry="9" fill="none" stroke="#fde047" stroke-width="7"/>';
  const CROWN = (c) => P('M62 56 L58 22 L80 40 L100 14 L120 40 L142 22 L138 56Z', c);
  const HELM = (c) => P('M52 90 Q48 26 100 22 Q152 26 148 90 Q100 66 52 90Z', c) + '<path d="M52 56 L148 56" stroke="#0004" stroke-width="3"/><path d="M100 22 L100 56" stroke="#0004" stroke-width="3"/>' + P('M78 22 L100 -2 L122 22Z', '#fde047');
  const MOHAWK = () => ['#f43f5e', '#fb923c', '#facc15', '#4ade80', '#38bdf8', '#a78bfa'].map((c, i) => '<circle cx="' + (100 + ((i % 2) ? 6 : -6)) + '" cy="' + (28 - i * 0 + (i > 2 ? 0 : 0)) + '" r="0" fill="' + c + '"/>').join('') + ['#f43f5e', '#fb923c', '#facc15', '#4ade80', '#38bdf8'].map((c, i) => '<circle cx="' + (58 + i * 21) + '" cy="' + (46 - Math.sin(i / 4 * 3.14) * 24) + '" r="' + (18 - Math.abs(i - 2) * 2) + '" fill="' + c + '"/>').join('');
  const ANT = (c) => stroke('M100 52 L100 20', '#475569', 4) + '<circle cx="100" cy="16" r="8" fill="' + c + '"/>';
  const ANT2 = (c) => stroke('M80 54 Q66 28 56 16', '#4d7c0f', 4) + '<circle cx="54" cy="14" r="7" fill="' + c + '"/>' + stroke('M120 54 Q134 28 144 16', '#4d7c0f', 4) + '<circle cx="146" cy="14" r="7" fill="' + c + '"/>';
  const ANTLER = (c) => stroke('M70 58 Q56 36 60 14 M62 38 Q46 34 40 22 M66 48 Q82 40 82 28', c, 6) + stroke('M130 58 Q144 36 140 14 M138 38 Q154 34 160 22 M134 48 Q118 40 118 28', c, 6);
  const UNIHORN = () => P('M92 56 L100 2 L108 56Z', '#fde68a') + '<path d="M93 44 L107 40 M95 32 L105 28 M97 20 L103 17" stroke="#f472b6" stroke-width="3"/>';
  const STEM = () => P('M96 54 Q94 30 106 22 Q110 34 108 54Z', '#4d7c0f') + stroke('M108 30 Q124 22 128 36', '#4d7c0f', 3);
  const HAIRV = (c) => P('M54 80 Q50 30 100 26 Q150 30 146 80 Q132 52 112 50 Q92 62 72 54 Q60 60 54 80Z', c);
  const BEARD = (c) => P('M56 104 Q60 168 100 172 Q140 168 144 104 Q130 130 100 128 Q70 130 56 104Z', c);
  const MUST = (c) => P('M78 112 Q90 106 100 114 Q110 106 122 112 Q112 124 100 118 Q88 124 78 112Z', c);
  const CARROT = () => P('M100 100 L146 108 L100 114Z', '#fb923c');
  const BEAK = (c) => P('M84 100 Q100 90 116 100 Q112 122 100 128 Q88 122 84 100Z', c);
  const SNOUT = (c) => '<ellipse cx="100" cy="112" rx="22" ry="16" fill="' + c + '"/><circle cx="92" cy="110" r="3.5" fill="' + INK + '"/><circle cx="108" cy="110" r="3.5" fill="' + INK + '"/>';
  const NOSE = (c, r) => '<circle cx="100" cy="106" r="' + (r || 9) + '" fill="' + c + '"/><circle cx="97" cy="103" r="2.5" fill="#fff6"/>';
  const BIGNOSE = (c) => '<ellipse cx="100" cy="108" rx="14" ry="16" fill="' + c + '"/><circle cx="94" cy="114" r="3" fill="#0003"/><circle cx="106" cy="114" r="3" fill="#0003"/>';
  const WHISK = () => stroke('M60 108 L84 112 M58 118 L84 117 M140 108 L116 112 M142 118 L116 117', '#fff', 2.5);
  const BLUSH = (c) => '<ellipse cx="68" cy="108" rx="9" ry="6" fill="' + (c || '#ff7a9055') + '"/><ellipse cx="132" cy="108" rx="9" ry="6" fill="' + (c || '#ff7a9055') + '"/>';
  const PATCH = () => '<path d="M56 74 L140 100" stroke="#111" stroke-width="3"/><ellipse cx="82" cy="92" rx="13" ry="11" fill="#111"/>';
  const SCAR = () => stroke('M122 74 L132 104', '#7a1f12', 3) + stroke('M120 84 L134 80 M122 94 L136 92', '#7a1f12', 2);
  const BANDS = () => '<g stroke="#e7dcc0" stroke-width="7" stroke-linecap="round" opacity=".95"><path d="M60 66 L138 56"/><path d="M58 112 L142 100"/><path d="M60 126 L136 116"/><path d="M62 78 L90 74 M112 70 L140 68" /></g>';
  const STITCH = () => stroke('M122 62 L132 92', '#3f6212', 3) + stroke('M118 70 L128 66 M120 80 L132 76 M122 90 L134 86', '#3f6212', 2.5) + '<circle cx="70" cy="64" r="2.4" fill="#3f6212"/>';
  const BOLTS = () => '<circle cx="62" cy="98" r="5" fill="#94a3b8" stroke="#475569" stroke-width="2"/><circle cx="138" cy="98" r="5" fill="#94a3b8" stroke="#475569" stroke-width="2"/>';
  const SKULL = () => '<circle cx="82" cy="94" r="12" fill="#0b0618"/><circle cx="118" cy="94" r="12" fill="#0b0618"/><circle cx="82" cy="94" r="3" fill="#fff"/><circle cx="118" cy="94" r="3" fill="#fff"/><path d="M100 104 L92 118 L108 118Z" fill="#0b0618"/>';
  const GLASS = () => '<ellipse cx="100" cy="82" rx="50" ry="44" fill="#bae6fd" opacity=".35" stroke="#e2e8f0" stroke-width="6"/><path d="M68 60 Q80 46 98 44" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>';
  const COLLAR = (c) => P('M56 190 L82 176 L100 214 L118 176 L144 190 L150 230 L100 250 L50 230Z', c);
  const SCARF = (c) => '<path d="M58 168 Q100 190 142 168 L146 188 Q100 210 54 188Z" fill="' + c + '"/><rect x="118" y="182" width="20" height="46" rx="6" fill="' + c + '"/>';
  const BAND = (c) => '<path d="M54 70 Q100 52 146 70 L146 82 Q100 64 54 82Z" fill="' + c + '"/>';
  const WARTS = () => '<circle cx="124" cy="104" r="3.5" fill="#3f6212"/><circle cx="76" cy="62" r="3" fill="#3f6212"/>';
  const FREC = () => '<g fill="#b4532a"><circle cx="72" cy="104" r="2"/><circle cx="80" cy="108" r="2"/><circle cx="120" cy="108" r="2"/><circle cx="128" cy="104" r="2"/></g>';
  const SHADE = '<ellipse cx="84" cy="70" rx="15" ry="8" fill="#ffffff2e"/>';

  const mk = (o) => {
    const hs = o.head || 'r';
    const head = hs === 'w' ? '<ellipse cx="100" cy="96" rx="50" ry="40" fill="' + o.skin + '"/>' : hs === 't' ? '<ellipse cx="100" cy="92" rx="38" ry="47" fill="' + o.skin + '"/>' : hs === 's' ? '<rect x="58" y="54" width="84" height="80" rx="26" fill="' + o.skin + '"/>' : '<circle cx="100" cy="94" r="42" fill="' + o.skin + '"/>';
    const body = '<path d="M38 294 Q42 192 100 178 Q158 192 162 294Z" fill="' + o.body + '"/>' + (o.bodyX || '');
    return (o.back || '') + body + (o.ears || '') + head + SHADE + (o.face || '') + (EYES[o.eyes || 'n'](o.ec)) + (o.nose || '') + (MOUTH[o.mouth || 'sm']()) + (o.extra || '') + (o.top || '');
  };

  const D = [
    /* Yétis */
    ['Yéti Givré', '#7dd3fc', '#1e3a8a', '#f1f8ff', '#cfe7fb', { skin: '#f1f8ff', body: '#cfe7fb', head: 'w', top: FUR('#f1f8ff'), eyes: 'n', mouth: 'op', nose: NOSE('#7dd3fc', 7), extra: BLUSH('#7dd3fc66') }],
    ['Yéti Grognon', '#94a3b8', '#1e293b', '#e5e9f0', '#8a98ab', { skin: '#dfe6ee', body: '#8a98ab', head: 'w', top: FUR('#dfe6ee'), eyes: 'a', mouth: 'tk', nose: NOSE('#475569', 8) }],
    ['Bébé Yéti', '#bae6fd', '#6d28d9', '#ffffff', '#dbeafe', { skin: '#fbfdff', body: '#dbeafe', head: 'r', top: FUR('#ffffff'), eyes: 'd', mouth: 'sm', extra: BLUSH('#f9a8d4aa') }],
    /* Démons */
    ['Démon Braisou', '#ff6b4a', '#7f1d1d', '#e11d48', '#7f1d1d', { skin: '#e8344a', body: '#4a0e1c', top: HORN('#2a0710', 8), eyes: 'a', mouth: 'fg', ears: EARP('#e8344a', '#ff9aa8', 100) }],
    ['Diablotin Rigolo', '#fb923c', '#9a3412', '#f97316', '#7c2d12', { skin: '#f97316', body: '#7c2d12', head: 'w', top: HORN('#5b1d0a', 0), eyes: 'n', mouth: 'op', extra: BLUSH('#fde04755') }],
    ['Démon Violet', '#a855f7', '#3b0764', '#9333ea', '#3b0764', { skin: '#9333ea', body: '#2e1065', top: HORNC('#fbbf24'), eyes: 'g', ec: '#ffe14d', mouth: 'zz' }],
    ['Succube Flammette', '#f472b6', '#9d174d', '#fb7185', '#831843', { skin: '#fb7185', body: '#831843', top: HORNC('#4c0519'), ears: EARP('#fb7185', '#fecdd3', 98), eyes: 'n', mouth: 'sm', back: BATW('#4c0519'), extra: BLUSH('#fff3') }],
    /* Gargouilles */
    ['Gargouille Pierrot', '#9ca3af', '#1f2937', '#9ca3af', '#4b5563', { skin: '#a1a8b3', body: '#6b7280', back: WINGS('#4b5563'), ears: EARP('#a1a8b3', '#6b7280', 96), top: HORN('#4b5563', 0), eyes: 'a', mouth: 'tk' }],
    ['Gargouille Mousse', '#86efac', '#14532d', '#a3b18a', '#588157', { skin: '#a3b18a', body: '#588157', head: 's', back: WINGS('#3a5a40'), top: HORN('#3a5a40', 4), eyes: 'n', mouth: 'op', extra: '<circle cx="76" cy="66" r="6" fill="#4d7c0f88"/><circle cx="128" cy="70" r="8" fill="#4d7c0f77"/>' }],
    /* Noël */
    ['Lutin Pinpin', '#4ade80', '#14532d', '#fcd9b6', '#15803d', { skin: '#fcd9b6', body: '#15803d', bodyX: '<rect x="38" y="236" width="124" height="12" fill="#dc2626"/>', ears: EARP('#fcd9b6', '#f9a8a8', 100), top: ELFHAT('#16a34a', '#dc2626'), eyes: 'n', mouth: 'sm', extra: BLUSH() }],
    ['Lutine Cannelle', '#f87171', '#7f1d1d', '#fde2c8', '#b91c1c', { skin: '#fde2c8', body: '#b91c1c', bodyX: '<rect x="38" y="236" width="124" height="12" fill="#fff"/>', ears: EARP('#fde2c8', '#f9a8a8', 100), top: ELFHAT('#dc2626', '#fff'), eyes: 'n', mouth: 'sm', extra: BLUSH() + '<path d="M52 108 q-14 16 -6 36 M148 108 q14 16 6 36" stroke="#92400e" stroke-width="8" fill="none" stroke-linecap="round"/>' }],
    ['Papa Frimas', '#ef4444', '#7f1d1d', '#fbd5b5', '#dc2626', { skin: '#fbd5b5', body: '#dc2626', bodyX: '<rect x="38" y="240" width="124" height="14" fill="#1f2937"/>', back: '', top: SANTAHAT('#dc2626'), eyes: 'n', mouth: 'none', nose: NOSE('#f87171', 9), extra: BEARD('#fff') + '<ellipse cx="100" cy="118" rx="14" ry="8" fill="#e5e7eb"/>' + MUST('#fff') }],
    ['Bonhomme Flocon', '#e0f2fe', '#0369a1', '#ffffff', '#e2e8f0', { skin: '#ffffff', body: '#f1f5f9', bodyX: '<circle cx="100" cy="232" r="6" fill="#0f172a"/><circle cx="100" cy="256" r="6" fill="#0f172a"/>', top: TOPHAT('#111827'), eyes: 'k', mouth: 'none', nose: CARROT(), extra: '<g fill="#111827"><circle cx="82" cy="124" r="2.6"/><circle cx="92" cy="130" r="2.6"/><circle cx="108" cy="130" r="2.6"/><circle cx="118" cy="124" r="2.6"/></g>' + SCARF('#dc2626') }],
    ['Renne Rudy', '#d6a373', '#5a3416', '#b9794a', '#7a4a26', { skin: '#b9794a', body: '#7a4a26', head: 't', top: ANTLER('#e7d3b0'), ears: EARR('#b9794a', '#f0c8a0', 70, 12), eyes: 'n', mouth: 'sm', nose: NOSE('#ef4444', 12) }],
    /* Halloween & monstres */
    ['Fantôme Bouh', '#e0e7ff', '#4338ca', '#ffffff', '#c7d2fe', { skin: '#f8fafc', body: '#e0e7ff', bodyX: '<path d="M38 286 q16 -14 30 0 q16 -14 32 0 q16 -14 32 0 q16 -14 30 0 L162 294 L38 294Z" fill="#e0e7ff"/>', eyes: 'h', mouth: 'O', extra: BLUSH('#f9a8d466') }],
    ['Citrouille Jack', '#fb923c', '#7c2d12', '#f97316', '#4d7c0f', { skin: '#f97316', body: '#3f2a14', head: 'w', top: STEM(), eyes: 'o', mouth: 'zz', face: '<path d="M70 52 Q100 40 130 52 M60 70 Q100 48 140 70" stroke="#c2410c" stroke-width="3" fill="none"/><path d="M100 50 L100 138" stroke="#c2410c" stroke-width="3"/>' }],
    ['Squelette Os-Pied', '#e5e7eb', '#334155', '#f3f4f6', '#1f2937', { skin: '#f3f4f6', body: '#1f2937', bodyX: '<path d="M60 200 h80 M64 216 h72 M70 232 h60" stroke="#e5e7eb" stroke-width="5" stroke-linecap="round"/><path d="M100 190 v70" stroke="#e5e7eb" stroke-width="6"/>', head: 't', eyes: 'n', mouth: 'sk', face: SKULL(), extra: '' }],
    ['Momie Bandelette', '#e7dcc0', '#78350f', '#d9c79a', '#c9b682', { skin: '#d9c79a', body: '#c9b682', bodyX: '<path d="M44 226 L156 214 M42 248 L158 238 M44 270 L158 262" stroke="#f1e6c4" stroke-width="8" stroke-linecap="round"/>', face: BANDS(), eyes: 'n', mouth: 'fl' }],
    ['Zombie Grouik', '#a3e635', '#365314', '#9bc76d', '#3f6212', { skin: '#9bc76d', body: '#3f6212', face: STITCH(), top: P('M62 52 Q68 30 82 40 L88 28 L100 44 L110 26 L120 42 Q136 34 140 54 Q100 40 62 52Z', '#3b2a1a'), eyes: 'n', mouth: 'st', extra: '<circle cx="118" cy="92" r="11" fill="#fff" stroke="#3f6212" stroke-width="2"/>' + eye(118, 92, 9, -2, 1, 4) }],
    ['Comte Crocs', '#c4b5fd', '#2e1065', '#e8e4f0', '#1e1b4b', { skin: '#ebe7f5', body: '#1e1b4b', bodyX: COLLAR('#7f1d1d'), top: P('M56 78 Q52 30 100 26 Q148 30 144 78 Q124 50 100 62 Q76 50 56 78Z', '#111827'), ears: EARP('#ebe7f5', '#fbcfe8', 92), eyes: 'a', ec: '', mouth: 'fg' }],
    ['Sorcière Verruca', '#86efac', '#14532d', '#8fcf6a', '#2e1065', { skin: '#8fcf6a', body: '#2e1065', top: WITCH('#4c1d95'), nose: BIGNOSE('#7fbf5a'), eyes: 'n', mouth: 'sm', extra: WARTS(), back: '<path d="M52 90 Q30 130 44 170 M148 90 Q170 130 156 170" stroke="#d97706" stroke-width="10" fill="none" stroke-linecap="round"/>' }],
    ['Loup-Garou Poilu', '#a8a29e', '#292524', '#8d7b6b', '#57534e', { skin: '#8d7b6b', body: '#57534e', ears: EARCAT('#8d7b6b', '#d6b8a0'), nose: SNOUT('#6b5a4c'), eyes: 'a', mouth: 'none', extra: '<path d="M84 122 Q100 132 116 122" fill="#3a0d0d"/><polygon points="88,121 92,121 90,128" fill="#fff"/><polygon points="108,121 112,121 110,128" fill="#fff"/>' + FUR('#8d7b6b') }],
    /* Fantastique */
    ['Dragon Cracheur', '#4ade80', '#14532d', '#34c759', '#166534', { skin: '#34c759', body: '#166534', back: WINGS('#15803d'), top: HORN('#fde68a', 6), nose: SNOUT('#6ee7a0'), eyes: 'a', mouth: 'none', extra: '<path d="M84 124 Q100 134 116 124" stroke="#14532d" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M104 92 q10 -14 -2 -26 q18 6 8 26" fill="#fb923c" opacity="0"/>' }],
    ['Dragonneau Bulle', '#7dd3fc', '#0c4a6e', '#60b5f4', '#1d4ed8', { skin: '#60b5f4', body: '#1d4ed8', head: 'w', top: HORN('#fde68a', -6), nose: SNOUT('#93d0fa'), eyes: 'd', mouth: 'none', extra: '<path d="M88 124 Q100 130 112 124" stroke="#1e3a8a" stroke-width="3.5" fill="none" stroke-linecap="round"/>' + BLUSH('#f9a8d488') }],
    ['Cyclope Gros-Œil', '#c084fc', '#4c1d95', '#a78bfa', '#4c1d95', { skin: '#a78bfa', body: '#4c1d95', head: 'w', top: P('M70 54 Q76 34 84 52 M100 50 Q100 28 108 48 M122 54 Q132 38 136 58', '#312e81', 'stroke="#312e81" stroke-width="5" stroke-linecap="round" fill="none"'), eyes: 'c', mouth: 'big' }],
    ['Alien Zork', '#bef264', '#365314', '#a3e635', '#3f6212', { skin: '#a3e635', body: '#3f6212', head: 't', top: ANT2('#f472b6'), eyes: 'h', mouth: 'sm', extra: '' }],
    ['Robot Bip', '#94a3b8', '#0f172a', '#cbd5e1', '#475569', { skin: '#cbd5e1', body: '#64748b', bodyX: '<rect x="76" y="210" width="48" height="30" rx="6" fill="#0f172a"/><circle cx="90" cy="225" r="5" fill="#22d3ee"/><circle cx="110" cy="225" r="5" fill="#f43f5e"/>', head: 's', top: ANT('#f43f5e'), eyes: 'v', mouth: 'none', extra: BOLTS() + '<rect x="80" y="116" width="40" height="10" rx="3" fill="#475569"/><path d="M86 116 v10 M94 116 v10 M102 116 v10 M110 116 v10" stroke="#94a3b8" stroke-width="2"/>' }],
    ['Pirate Barbe-Rouge', '#fb7185', '#1e293b', '#f0b98a', '#1e3a5f', { skin: '#f0b98a', body: '#1e3a5f', bodyX: '<path d="M60 190 L140 290" stroke="#e5e7eb" stroke-width="7"/>', top: PIRATE('#111827'), eyes: 'n', mouth: 'sm', extra: SCAR() + BEARD('#c2410c') + '<path d="M80 118 Q100 134 120 118" stroke="#fff" stroke-width="3" fill="none"/>' + PATCH(), nose: '' }],
    ['Troll des Cavernes', '#a3a3a3', '#292524', '#a7a58a', '#5f5b3f', { skin: '#a7a58a', body: '#5f5b3f', head: 'w', top: P('M74 56 Q80 22 92 50 Q100 20 108 50 Q122 24 128 56', '#3b2f1d', 'stroke="#3b2f1d" stroke-width="6" fill="none" stroke-linecap="round"'), nose: BIGNOSE('#9a9879'), eyes: 'a', mouth: 'tk', ears: EARR('#a7a58a', '#7a785f', 92, 14) }],
    ['Ogre Bouboule', '#84cc16', '#365314', '#8bc34a', '#6d4c1d', { skin: '#8bc34a', body: '#6d4c1d', head: 'w', ears: EARR('#8bc34a', '#c5e1a5', 66, 14), top: '', nose: NOSE('#7cb342', 10), eyes: 'n', mouth: 'tk', extra: BLUSH('#f9731633') + '<path d="M70 66 Q82 58 92 66 M108 66 Q118 58 130 66" stroke="#558b2f" stroke-width="4" fill="none" stroke-linecap="round"/>' }],
    ['Gobelin Zozo', '#bef264', '#3f6212', '#9acd32', '#7c4a1e', { skin: '#9acd32', body: '#7c4a1e', head: 'w', ears: EARBIG('#9acd32', '#d9f99d'), nose: NOSE('#7fb81e', 8), eyes: 'a', mouth: 'zz' }],
    /* Autres */
    ['Pingouin Glaçon', '#7dd3fc', '#0f172a', '#1f2937', '#111827', { skin: '#1f2937', body: '#111827', bodyX: '<ellipse cx="100" cy="258" rx="42" ry="60" fill="#f8fafc"/>', face: '<path d="M62 84 Q100 58 138 84 Q130 134 100 138 Q70 134 62 84Z" fill="#f8fafc"/>', eyes: 'd', mouth: 'none', nose: BEAK('#fb923c'), top: '' }],
    ['Chat Noir Minou', '#facc15', '#111827', '#2b2b35', '#1a1a22', { skin: '#2b2b35', body: '#1a1a22', ears: EARCAT('#2b2b35', '#f472b6'), eyes: 'g', ec: '#fde047', mouth: 'cat', nose: P('M94 104 L106 104 L100 111Z', '#f472b6'), extra: WHISK() }],
    ['Licorne Paillette', '#f9a8d4', '#6d28d9', '#fdf2f8', '#c4b5fd', { skin: '#fdf2f8', body: '#c4b5fd', back: P('M50 90 Q30 120 44 170 Q60 140 66 110Z', '#f472b6') + P('M150 90 Q170 120 156 170 Q140 140 134 110Z', '#38bdf8'), ears: EARCAT('#fdf2f8', '#f9a8d4'), top: UNIHORN() + P('M62 66 Q80 40 100 54 Q120 40 138 66 Q120 56 100 70 Q80 56 62 66Z', '#f472b6'), eyes: 'n', mouth: 'sm', extra: BLUSH('#f9a8d4aa') }],
    ['Samouraï Kiki', '#f87171', '#1e1b4b', '#f4c9a0', '#1e1b4b', { skin: '#f4c9a0', body: '#7f1d1d', bodyX: COLLAR('#1e1b4b'), top: HELM('#7f1d1d'), eyes: 'a', mouth: 'fl', extra: '<path d="M70 114 Q86 110 100 118 Q114 110 130 114" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>' }],
    ['Cow-boy Tex', '#fbbf24', '#78350f', '#f0b98a', '#1d4ed8', { skin: '#f0b98a', body: '#1d4ed8', bodyX: SCARF('#dc2626'), top: COWBOY('#a0662c'), eyes: 'n', mouth: 'sm', extra: FREC() + MUST('#7a4a26') }],
    ['Spoutnik l\'Astro', '#93c5fd', '#1e3a8a', '#fcd9b6', '#e5e7eb', { skin: '#fcd9b6', body: '#e5e7eb', bodyX: '<rect x="76" y="214" width="48" height="26" rx="6" fill="#ef4444"/><circle cx="100" cy="227" r="6" fill="#fde047"/>', eyes: 'n', mouth: 'sm', extra: GLASS(), top: '' }],
    ['Clown Pouet', '#f472b6', '#4c1d95', '#fffaf0', '#7c3aed', { skin: '#fffaf0', body: '#7c3aed', bodyX: '<circle cx="100" cy="214" r="9" fill="#fde047"/><circle cx="100" cy="238" r="9" fill="#22d3ee"/>', back: MOHAWK(), nose: NOSE('#ef4444', 11), eyes: 'n', mouth: 'op', extra: '<path d="M68 76 l12 -10 M132 76 l-12 -10" stroke="#3b82f6" stroke-width="5" stroke-linecap="round"/><path d="M62 108 q6 12 14 2 M138 108 q-6 12 -14 2" stroke="#ef4444" stroke-width="4" fill="none"/>' }],
    ['Ange Gabi', '#fde68a', '#0369a1', '#fde4c8', '#ffffff', { skin: '#fde4c8', body: '#f8fafc', back: WINGS('#f8fafc'), top: HALO() + P('M56 80 Q52 36 100 32 Q148 36 144 80 Q128 54 100 64 Q72 54 56 80Z', '#fcd34d'), eyes: 'n', mouth: 'sm', extra: BLUSH() }],
    ['Chauve-souris Vamp', '#a78bfa', '#2e1065', '#6d4aa8', '#2e1065', { skin: '#6d4aa8', body: '#2e1065', back: BATW('#3b2478'), ears: EARBIG('#6d4aa8', '#c4b5fd'), eyes: 'g', ec: '#fde047', mouth: 'fg', nose: P('M94 104 L106 104 L100 111Z', '#2e1065') }]
  ];

  const list = D.map((d, i) => ({ n: 13 + i, name: d[0], a: d[1], b: d[2], hair: d[3], svg: '<svg class="chr" viewBox="0 16 200 280" overflow="visible">' + mk(d[5]) + '</svg>' }));
  window.XCHARS = list;
  window.avatarName = (n) => { const c = list[n - 13]; return c ? c.name : (window.CARDS[n - 1] || {}).name; };
})();
