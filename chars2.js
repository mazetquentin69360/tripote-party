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
    none: () => '',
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


  /* ── 45 personnages de plus (ids 53 à 97) ── */
  const FHAT = (c) => P('M62 62 Q70 20 108 14 Q146 20 140 62Q100 50 62 62Z', c);
  const LEAF = (c) => P('M60 62 Q80 22 128 14 Q148 36 140 62Q100 50 60 62Z', c) + P('M120 16 Q146 -2 160 16 Q142 26 126 24Z', '#4ade80') + stroke('M130 18 L152 14', '#166534', 2);
  const VIKING = (c) => P('M54 78 Q54 26 100 24 Q146 26 146 78 Q100 58 54 78Z', c) + P('M58 52 Q30 44 24 14 Q44 22 62 40Z', '#fff8e1') + P('M142 52 Q170 44 176 14 Q156 22 138 40Z', '#fff8e1') + '<rect x="94" y="24" width="12" height="40" fill="#9ca3af"/>';
  const KNIGHT = (c) => P('M52 100 Q50 22 100 20 Q150 22 148 100 L148 130 Q100 140 52 130Z', c) + '<rect x="62" y="80" width="76" height="14" rx="4" fill="#0f172a"/><path d="M100 30 V80" stroke="#0004" stroke-width="3"/>' + P('M82 20 Q100 -6 118 20Z', '#dc2626');
  const MUSK = (c) => '<ellipse cx="100" cy="58" rx="72" ry="14" fill="' + c + '"/>' + P('M62 58 Q70 24 100 26 Q130 24 138 58Z', c) + P('M120 30 Q170 -4 186 28 Q156 22 130 44Z', '#fff');
  const STARHAT = (c) => P('M52 66 Q92 56 100 -10 Q112 56 148 66 Q100 76 52 66Z', c) + '<polygon points="100,22 104,34 117,34 107,42 111,54 100,47 89,54 93,42 83,34 96,34" fill="#fde047"/>';
  const FIREHELM = (c) => P('M52 76 Q52 26 100 22 Q148 26 148 76 Q100 62 52 76Z', c) + '<rect x="40" y="68" width="120" height="10" rx="5" fill="' + c + '"/><circle cx="100" cy="44" r="10" fill="#fde047"/>';
  const POLICE = (c) => P('M56 66 Q60 22 100 20 Q140 22 144 66Q100 52 56 66Z', c) + '<rect x="46" y="62" width="108" height="10" rx="5" fill="#0f172a"/><circle cx="100" cy="42" r="9" fill="#fde047"/>';
  const PHARA = (c) => P('M46 56 Q100 20 154 56 L170 170 L130 150 L120 100 L80 100 L70 150 L30 170Z', c) + '<path d="M50 62 H150 M46 80 H154" stroke="#1d4ed8" stroke-width="7"/>';
  const GLOBE = () => '<circle cx="100" cy="94" r="58" fill="#bae6fd" opacity=".28" stroke="#e2e8f0" stroke-width="5"/>';
  const PUNK = () => [0, 1, 2, 3, 4, 5, 6].map((i) => P('M' + (68 + i * 11) + ' 58 L' + (74 + i * 11) + ' ' + (-2 + Math.abs(3 - i) * 8) + ' L' + (80 + i * 11) + ' 58Z', ['#f43f5e', '#a3e635', '#22d3ee'][i % 3])).join('');
  const FLOWER = () => '<g>' + [0, 1, 2, 3, 4].map((i) => '<circle cx="' + (112 + Math.cos(i * 1.2566) * 10) + '" cy="' + (50 + Math.sin(i * 1.2566) * 10) + '" r="7" fill="' + (i % 2 ? '#f472b6' : '#fde047') + '"/>').join('') + '<circle cx="112" cy="50" r="5" fill="#f59e0b"/></g>';
  const MASK = (c) => P('M52 86 Q100 62 148 86 Q140 112 118 108 Q100 96 82 108 Q60 112 52 86Z', c);
  const SNOUTL = (c, n) => '<ellipse cx="100" cy="114" rx="26" ry="19" fill="' + c + '"/><ellipse cx="100" cy="104" rx="9" ry="6" fill="' + (n || INK) + '"/>';
  const TRUNK = (c) => P('M88 96 Q86 150 108 156 Q122 158 124 144 Q112 148 108 136 Q110 104 112 96Z', c) + stroke('M92 112 H108 M92 126 H108', '#0003', 2);
  const MANE = (c) => '<circle cx="100" cy="94" r="62" fill="' + c + '"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => P('M' + (100 + Math.cos(i * .628) * 52) + ' ' + (94 + Math.sin(i * .628) * 52) + ' l' + (Math.cos(i * .628) * 18) + ' ' + (Math.sin(i * .628) * 18) + ' l' + (Math.cos(i * .628 + .3) * -6) + ' ' + (Math.sin(i * .628 + .3) * -6) + 'Z', c)).join('');
  const STRIPES = (c) => stroke('M60 72 L76 78 M58 92 L74 94 M140 72 L124 78 M142 92 L126 94 M96 52 V68', c, 6);
  const SPOTS = (c) => '<ellipse cx="66" cy="82" rx="12" ry="14" fill="' + c + '"/><ellipse cx="136" cy="110" rx="10" ry="8" fill="' + c + '"/>';
  const FINS = (c) => P('M56 86 Q30 80 22 54 Q50 60 62 76Z', c) + P('M144 86 Q170 80 178 54 Q150 60 138 76Z', c);
  const RAYS = (c) => [0, 1, 2, 3, 4, 5, 6].map((i) => '<path d="M' + (100 + Math.cos(3.14 + i * .52) * 46) + ' ' + (60 + Math.sin(3.14 + i * .52) * 30) + ' L' + (100 + Math.cos(3.14 + i * .52) * 74) + ' ' + (60 + Math.sin(3.14 + i * .52) * 50) + '" stroke="' + c + '" stroke-width="8" stroke-linecap="round"/>').join('');
  const SHARKF = () => P('M92 52 L100 4 L116 56Z', '#64748b');
  const TENT = (c) => [0, 1, 2, 3].map((i) => '<path d="M' + (66 + i * 22) + ' 130 Q' + (56 + i * 22 + (i % 2 ? 14 : -14)) + ' 176 ' + (70 + i * 22) + ' 190" stroke="' + c + '" stroke-width="12" fill="none" stroke-linecap="round"/>').join('');
  const WANDM = () => stroke('M150 168 L176 112', '#fde68a', 5) + '<polygon points="180,98 184,108 195,108 186,115 190,126 180,119 170,126 174,115 165,108 176,108" fill="#fde047"/>';
  const GING = () => '<g fill="#fff"><circle cx="86" cy="130" r="3"/><circle cx="114" cy="130" r="3"/></g><path d="M80 66 Q100 56 120 66" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>';
  const SPARK = () => '<g fill="#fde047"><polygon points="40,70 43,78 51,78 45,83 47,91 40,86 33,91 35,83 29,78 37,78"/><polygon points="160,60 162,66 168,66 163,70 165,76 160,72 155,76 157,70 152,66 158,66"/></g>';

  const D2 = [
    ['Fée Lumi', '#f9a8d4', '#7e22ce', '#fff', '', { skin: '#fde4c8', body: '#f472b6', back: WINGS('#bae6fd88'), top: P('M54 80 Q50 34 100 30 Q150 34 146 80 Q130 52 100 62 Q70 52 54 80Z', '#f9a8d4') + '<polygon points="100,6 104,18 116,18 106,26 110,38 100,31 90,38 94,26 84,18 96,18" fill="#fde047"/>', eyes: 'n', mouth: 'sm', extra: BLUSH() + WANDM() + SPARK() }],
    ['Sirène Écume', '#5eead4', '#0f766e', '#fff', '', { skin: '#fde4c8', body: '#14b8a6', bodyX: '<path d="M60 220 q20 18 40 0 q20 18 40 0" stroke="#5eead4" stroke-width="5" fill="none"/>', ears: FINS('#2dd4bf'), top: P('M52 84 Q46 30 100 26 Q154 30 148 84 Q132 50 100 60 Q68 50 52 84Z', '#06b6d4') + '<circle cx="100" cy="40" r="7" fill="#fff"/>', eyes: 'n', mouth: 'sm', extra: BLUSH() }],
    ['Triton Poséidon', '#38bdf8', '#1e3a8a', '#fff', '', { skin: '#d9a77f', body: '#2563eb', top: CROWN('#fde047') + '<path d="M100 10 V-4 M92 -2 V8 M108 -2 V8" stroke="#fde047" stroke-width="3"/>', eyes: 'n', mouth: 'none', extra: BEARD('#e0f2fe') + MUST('#e0f2fe') }],
    ['Elfe Sylvain', '#86efac', '#166534', '#fff', '', { skin: '#fcdcb8', body: '#166534', ears: EARP('#fcdcb8', '#f9a8a8', 98), top: LEAF('#22c55e'), eyes: 'n', mouth: 'sm', extra: BLUSH() }],
    ['Nain Pioche', '#fb923c', '#7c2d12', '#fff', '', { skin: '#f0b98a', body: '#78350f', head: 'w', top: FIREHELM('#9ca3af'), eyes: 'n', mouth: 'none', nose: NOSE('#e08a5a', 10), extra: BEARD('#c2410c') + MUST('#c2410c') }],
    ['Viking Bjorn', '#fbbf24', '#7c2d12', '#fff', '', { skin: '#f4c9a0', body: '#7c4a1e', head: 'w', top: VIKING('#9ca3af'), eyes: 'a', mouth: 'none', extra: BEARD('#f59e0b') + stroke('M54 110 q-10 40 -2 70 M146 110 q10 40 2 70', '#f59e0b', 9) }],
    ['Sire Armure', '#cbd5e1', '#334155', '#fff', '', { skin: '#cbd5e1', body: '#64748b', bodyX: '<path d="M100 190 V260" stroke="#94a3b8" stroke-width="5"/>', head: 's', top: KNIGHT('#94a3b8'), eyes: 'none', mouth: 'none', extra: '<path d="M70 110 H130 M70 120 H130" stroke="#475569" stroke-width="4"/>' }],
    ['Mousquetaire Pif', '#fb7185', '#1e3a8a', '#fff', '', { skin: '#f4c9a0', body: '#1d4ed8', bodyX: '<rect x="90" y="190" width="20" height="90" fill="#dc2626"/>', top: MUSK('#7a1f12'), eyes: 'n', mouth: 'sm', extra: MUST('#3b2a1a') }],
    ['Alien Gris', '#d1d5db', '#4b5563', '#fff', '', { skin: '#c7ccd4', body: '#6b7280', head: 't', eyes: 'h', mouth: 'fl', extra: '' }],
    ['Pieuvre Ventouse', '#c084fc', '#581c87', '#fff', '', { skin: '#a855f7', body: '#7e22ce', head: 't', back: TENT('#9333ea'), eyes: 'n', mouth: 'op', extra: '<g fill="#e9d5ff"><circle cx="74" cy="66" r="4"/><circle cx="126" cy="66" r="4"/><circle cx="100" cy="52" r="4"/></g>' + BLUSH('#f0abfc88') }],
    ['Requin Dentu', '#60a5fa', '#172554', '#fff', '', { skin: '#7c8da6', body: '#475569', head: 'w', top: SHARKF(), eyes: 'k', mouth: 'zz', extra: '<path d="M56 120 Q100 150 144 120 Q100 110 56 120Z" fill="#e2e8f0" opacity=".5"/>' }],
    ['Grenouille Gros-Yeux', '#4ade80', '#14532d', '#fff', '', { skin: '#65c466', body: '#15803d', head: 'w', top: '<circle cx="74" cy="62" r="20" fill="#65c466"/><circle cx="126" cy="62" r="20" fill="#65c466"/>' + eye(74, 62, 13, 1, 2, 6) + eye(126, 62, 13, -1, 2, 6), eyes: 'none', mouth: 'sm', extra: BLUSH('#fb923c55') }],
    ['Lapin Croque', '#fbcfe8', '#9d174d', '#fff', '', { skin: '#fdf2f8', body: '#f9a8d4', ears: P('M70 60 Q56 -10 78 -8 Q92 20 92 58Z', '#fdf2f8') + P('M130 60 Q144 -10 122 -8 Q108 20 108 58Z', '#fdf2f8') + P('M76 50 Q68 6 78 4 Q86 24 86 50Z', '#f9a8d4') + P('M124 50 Q132 6 122 4 Q114 24 114 50Z', '#f9a8d4'), eyes: 'd', mouth: 'sm', nose: NOSE('#f472b6', 6), extra: BLUSH() + '<rect x="94" y="118" width="12" height="14" rx="3" fill="#fff" stroke="#d1d5db" stroke-width="1.5"/>' }],
    ['Ours Mielleux', '#d6a373', '#78350f', '#fff', '', { skin: '#a8703f', body: '#8a5a2b', ears: EARR('#a8703f', '#e8c39a', 62, 15), eyes: 'd', mouth: 'sm', nose: SNOUTL('#e8c39a', '#3b2a1a'), extra: '' }],
    ['Panda Bambou', '#f3f4f6', '#111827', '#fff', '', { skin: '#f8fafc', body: '#1f2937', ears: EARR('#111827', '#111827', 60, 15), eyes: 'k', mouth: 'sm', nose: NOSE('#111827', 7), face: '<ellipse cx="80" cy="94" rx="14" ry="17" fill="#111827" transform="rotate(20 80 94)"/><ellipse cx="120" cy="94" rx="14" ry="17" fill="#111827" transform="rotate(-20 120 94)"/><circle cx="80" cy="94" r="4" fill="#fff"/><circle cx="120" cy="94" r="4" fill="#fff"/>', extra: '' }],
    ['Renard Rusé', '#fb923c', '#7c2d12', '#fff', '', { skin: '#f97316', body: '#c2410c', ears: EARCAT('#f97316', '#fff'), face: P('M56 100 Q100 70 144 100 Q132 140 100 142 Q68 140 56 100Z', '#fff7ed'), eyes: 'a', mouth: 'sm', nose: NOSE('#1f2937', 6), extra: '' }],
    ['Loup des Neiges', '#e0f2fe', '#0c4a6e', '#fff', '', { skin: '#dbe5ee', body: '#94a3b8', ears: EARCAT('#dbe5ee', '#a5b4c4'), eyes: 'g', ec: '#7dd3fc', mouth: 'fg', nose: SNOUTL('#f1f5f9', '#1e293b'), extra: '' }],
    ['Hibou Sage', '#fde68a', '#78350f', '#fff', '', { skin: '#b08968', body: '#7a5230', head: 'w', ears: P('M60 58 L52 24 L84 48Z', '#7a5230') + P('M140 58 L148 24 L116 48Z', '#7a5230'), face: '<circle cx="76" cy="90" r="22" fill="#f5e6c8"/><circle cx="124" cy="90" r="22" fill="#f5e6c8"/>', eyes: 'n', mouth: 'none', nose: BEAK('#f59e0b'), extra: '' }],
    ['Singe Banane', '#fbbf24', '#78350f', '#fff', '', { skin: '#8d5a2b', body: '#6b4423', ears: EARR('#8d5a2b', '#f0c8a0', 94, 16), face: P('M64 84 Q100 64 136 84 Q140 132 100 136 Q60 132 64 84Z', '#f0c8a0'), eyes: 'n', mouth: 'op', extra: '<path d="M150 168 q22 -2 24 -28 q-6 20 -24 22Z" fill="#fde047"/>' }],
    ['Lion Crinière', '#fbbf24', '#92400e', '#fff', '', { skin: '#f2b45a', body: '#b45309', back: MANE('#b45309'), ears: EARR('#f2b45a', '#fcd9a0', 56, 12), eyes: 'n', mouth: 'cat', nose: P('M94 102 L106 102 L100 110Z', '#7c2d12'), extra: '' }],
    ['Tigre Rayé', '#fb923c', '#7c2d12', '#fff', '', { skin: '#f59e0b', body: '#d97706', ears: EARR('#f59e0b', '#fff', 60, 15), face: STRIPES('#1f2937') + P('M60 106 Q100 130 140 106 Q130 140 100 142 Q70 140 60 106Z', '#fff'), eyes: 'a', mouth: 'cat', nose: P('M94 102 L106 102 L100 110Z', '#f472b6'), extra: '' }],
    ['Éléphant Trompe', '#cbd5e1', '#475569', '#fff', '', { skin: '#a8b2c0', body: '#7c8799', ears: P('M58 80 Q6 50 8 110 Q14 150 56 120Z', '#a8b2c0') + P('M142 80 Q194 50 192 110 Q186 150 144 120Z', '#a8b2c0') + P('M52 88 Q22 70 24 108 Q30 130 52 114Z', '#f0b8c0') + P('M148 88 Q178 70 176 108 Q170 130 148 114Z', '#f0b8c0'), eyes: 'd', mouth: 'none', nose: TRUNK('#a8b2c0'), extra: '' }],
    ['Koala Câlin', '#d1d5db', '#4b5563', '#fff', '', { skin: '#9ca3af', body: '#6b7280', ears: EARR('#9ca3af', '#e5e7eb', 72, 22), eyes: 'd', mouth: 'none', nose: BIGNOSE('#1f2937'), extra: '' }],
    ['Vache Meuh', '#f1f5f9', '#1f2937', '#fff', '', { skin: '#fff', body: '#f1f5f9', bodyX: SPOTS('#1f2937'), ears: EARBIG('#fff', '#f9a8d4'), top: '<path d="M62 56 Q54 30 70 24 Q76 40 80 56Z M138 56 Q146 30 130 24 Q124 40 120 56Z" fill="#fde68a"/>', face: SPOTS('#1f2937'), eyes: 'd', mouth: 'none', nose: '<ellipse cx="100" cy="116" rx="26" ry="18" fill="#f9a8d4"/><circle cx="90" cy="116" r="4" fill="#be185d"/><circle cx="110" cy="116" r="4" fill="#be185d"/>', extra: '' }],
    ['Cochon Groin', '#f9a8d4', '#9d174d', '#fff', '', { skin: '#fbb6ce', body: '#f472b6', head: 'w', ears: EARCAT('#fbb6ce', '#f472b6'), eyes: 'd', mouth: 'sm', nose: '<ellipse cx="100" cy="112" rx="20" ry="14" fill="#f472b6"/><ellipse cx="92" cy="112" rx="3.5" ry="5" fill="#9d174d"/><ellipse cx="108" cy="112" rx="3.5" ry="5" fill="#9d174d"/>', extra: BLUSH('#f43f5e55') }],
    ['Poussin Piou', '#fde047', '#a16207', '#fff', '', { skin: '#fde047', body: '#facc15', top: P('M92 54 Q100 30 108 54Z M80 56 Q84 36 92 56Z M108 56 Q116 36 120 56Z', '#fbbf24'), eyes: 'd', mouth: 'none', nose: BEAK('#fb923c'), extra: BLUSH('#fb923c55') }],
    ['Dino Rex', '#86efac', '#14532d', '#fff', '', { skin: '#4ade80', body: '#16a34a', head: 'w', top: [0, 1, 2, 3, 4].map((i) => P('M' + (66 + i * 17) + ' 56 L' + (74 + i * 17) + ' ' + (30 - (i === 2 ? 8 : 0)) + ' L' + (82 + i * 17) + ' 56Z', '#15803d')).join(''), eyes: 'a', mouth: 'zz', nose: SNOUTL('#86efac', '#14532d'), extra: SPOTS('#15803d') }],
    ['Phénix Flamme', '#fb923c', '#991b1b', '#fff', '', { skin: '#f97316', body: '#dc2626', back: WINGS('#fb923c'), top: P('M70 60 Q60 20 84 -4 Q82 30 96 34 Q92 6 112 -10 Q112 24 130 30 Q146 30 130 60Z', '#fde047') + P('M84 60 Q84 32 100 14 Q108 36 116 60Z', '#fb923c'), eyes: 'g', ec: '#fff', mouth: 'none', nose: BEAK('#fde047'), extra: '' }],
    ['Pharaon Sphinx', '#fde047', '#1e3a8a', '#fff', '', { skin: '#d9a77f', body: '#fde047', back: PHARA('#fde047'), eyes: 'n', mouth: 'fl', extra: '<path d="M88 136 L112 136 L108 170 L92 170Z" fill="#1d4ed8"/>' + stroke('M68 90 H56 M132 90 H144', INK, 3) }],
    ['Anubis Chacal', '#475569', '#0f172a', '#fff', '', { skin: '#2f3640', body: '#1e293b', ears: P('M62 66 L46 4 L90 50Z', '#2f3640') + P('M138 66 L154 4 L110 50Z', '#2f3640') + P('M62 56 L52 18 L82 48Z', '#fde047') + P('M138 56 L148 18 L118 48Z', '#fde047'), eyes: 'g', ec: '#fde047', mouth: 'none', nose: SNOUTL('#3a4350', '#fde047'), extra: '<path d="M50 176 Q100 196 150 176 L150 188 Q100 208 50 188Z" fill="#fde047"/>' }],
    ['Reine du Nil', '#fcd34d', '#164e63', '#fff', '', { skin: '#c68a5a', body: '#0e7490', top: P('M52 66 Q100 20 148 66 L140 140 L130 100 L70 100 L60 140Z', '#111827') + '<path d="M50 66 Q100 40 150 66 V74 Q100 50 50 74Z" fill="#fde047"/>', eyes: 'n', mouth: 'sm', extra: '<path d="M66 92 L52 90 M134 92 L148 90" stroke="#0e7490" stroke-width="3"/>' + BLUSH('#f9731655') }],
    ['Gladiateur Rouge', '#ef4444', '#450a0a', '#fff', '', { skin: '#e0a878', body: '#991b1b', top: KNIGHT('#b45309') + P('M80 20 Q100 -20 120 20Z', '#dc2626'), eyes: 'n', mouth: 'fl', extra: SCAR() }],
    ['Ninja Ombre', '#1e293b', '#020617', '#fff', '', { skin: '#111827', body: '#0f172a', top: BAND('#dc2626'), face: '<rect x="56" y="82" width="88" height="22" rx="11" fill="#f1c9a0"/>', eyes: 'a', mouth: 'none', extra: '' }],
    ['Magicien Étoilé', '#818cf8', '#1e1b4b', '#fff', '', { skin: '#f4c9a0', body: '#4338ca', bodyX: '<g fill="#fde047"><circle cx="70" cy="230" r="3"/><circle cx="130" cy="250" r="3"/><circle cx="104" cy="214" r="3"/></g>', top: STARHAT('#4338ca'), eyes: 'n', mouth: 'sm', extra: BEARD('#e5e7eb') + MUST('#e5e7eb') }],
    ['Sorcier Noir', '#7c3aed', '#0f0a1e', '#fff', '', { skin: '#b9a9c9', body: '#1e1b4b', top: P('M60 62 Q70 20 100 18 Q130 20 140 62Q100 50 60 62Z', '#0f0a1e') + P('M52 62 Q100 44 148 62 L140 70 Q100 56 60 70Z', '#0f0a1e'), eyes: 'g', ec: '#a855f7', mouth: 'zz', extra: '' }],
    ['Détective Loupe', '#a3a3a3', '#292524', '#fff', '', { skin: '#f0c49a', body: '#78716c', top: P('M54 66 Q60 22 100 22 Q140 22 146 66Q100 50 54 66Z', '#78716c') + '<rect x="46" y="62" width="108" height="9" rx="4" fill="#57534e"/>', eyes: 'n', mouth: 'fl', extra: MUST('#57534e') + '<circle cx="126" cy="96" r="20" fill="#bae6fd" opacity=".4" stroke="#92400e" stroke-width="5"/><path d="M140 112 L158 134" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>' }],
    ['Boulanger Baguette', '#fde68a', '#92400e', '#fff', '', { skin: '#f4c9a0', body: '#fff', top: '<path d="M60 62 Q56 14 100 12 Q144 14 140 62Q100 52 60 62Z" fill="#fff"/><rect x="58" y="54" width="84" height="12" rx="4" fill="#e5e7eb"/>', eyes: 'n', mouth: 'sm', extra: MUST('#92400e') + '<path d="M130 190 L186 150" stroke="#d6a053" stroke-width="12" stroke-linecap="round"/>' }],
    ['Pompier Flamby', '#f87171', '#7f1d1d', '#fff', '', { skin: '#f0b98a', body: '#dc2626', bodyX: '<rect x="38" y="230" width="124" height="14" fill="#fde047"/>', top: FIREHELM('#dc2626'), eyes: 'n', mouth: 'sm', extra: BLUSH() }],
    ['Policier Sifflet', '#60a5fa', '#172554', '#fff', '', { skin: '#f0b98a', body: '#1e3a8a', top: POLICE('#1e3a8a'), eyes: 'n', mouth: 'fl', extra: '<circle cx="124" cy="136" r="7" fill="#9ca3af"/>' + MUST('#3b2a1a') }],
    ['Docteur Bobo', '#5eead4', '#134e4a', '#fff', '', { skin: '#f4c9a0', body: '#fff', bodyX: '<path d="M70 190 q10 40 30 50 q20 -10 30 -50" stroke="#475569" stroke-width="4" fill="none"/><circle cx="100" cy="244" r="8" fill="#94a3b8"/>', top: '<ellipse cx="100" cy="56" rx="26" ry="12" fill="#e5e7eb"/><circle cx="100" cy="54" r="8" fill="#94a3b8"/><circle cx="100" cy="54" r="4" fill="#fff"/>', eyes: 'n', mouth: 'sm', extra: BLUSH() }],
    ['Punk Crête', '#f43f5e', '#1e1b4b', '#fff', '', { skin: '#f0b98a', body: '#1f2937', bodyX: '<path d="M60 220 l10 10 M120 240 l10 10 M90 260 l10 10" stroke="#9ca3af" stroke-width="4"/>', top: PUNK(), eyes: 'a', mouth: 'sm', extra: '<circle cx="60" cy="100" r="3" fill="#e5e7eb"/><circle cx="140" cy="100" r="3" fill="#e5e7eb"/><circle cx="108" cy="124" r="3" fill="#e5e7eb"/>' }],
    ['Hippie Fleur', '#4ade80', '#7e22ce', '#fff', '', { skin: '#f0c49a', body: '#a855f7', top: P('M54 90 Q42 30 100 28 Q158 30 146 90 Q130 50 100 60 Q70 50 54 90Z', '#92400e') + FLOWER(), ears: '', eyes: 'n', mouth: 'sm', extra: '<ellipse cx="78" cy="92" rx="12" ry="11" fill="#fde04755" stroke="#fde047" stroke-width="3"/><ellipse cx="122" cy="92" rx="12" ry="11" fill="#fde04755" stroke="#fde047" stroke-width="3"/>' + BLUSH() }],
    ['Super-Héros Cape', '#ef4444', '#1e3a8a', '#fff', '', { skin: '#f0c49a', body: '#2563eb', back: P('M30 296 Q20 200 56 176 L144 176 Q180 200 170 296Z', '#dc2626'), bodyX: '<circle cx="100" cy="226" r="16" fill="#fde047"/><path d="M92 226 h16 M100 218 v16" stroke="#dc2626" stroke-width="4"/>', top: MASK('#dc2626'), eyes: 'n', mouth: 'sm', extra: '<path d="M60 70 Q100 46 140 70 Q100 56 60 70Z" fill="#92400e"/>' }],
    ['Cyborg Zéro', '#22d3ee', '#0f172a', '#fff', '', { skin: '#f0c49a', body: '#334155', face: '<path d="M100 52 Q146 60 144 100 Q140 130 100 138Z" fill="#94a3b8"/><path d="M110 70 H134 M110 84 H134" stroke="#475569" stroke-width="3"/>', eyes: 'n', mouth: 'fl', extra: '<circle cx="118" cy="92" r="10" fill="#ef4444"/><circle cx="118" cy="92" r="4" fill="#fecaca"/><circle cx="82" cy="92" r="8" fill="#fff"/><circle cx="83" cy="93" r="4" fill="#1b1530"/>' }],
    ['Bonhomme Pain d\'Épice', '#fdba74', '#7c2d12', '#fff', '', { skin: '#c4813d', body: '#a8651f', head: 'w', top: '', eyes: 'd', mouth: 'sm', extra: GING() + '<circle cx="100" cy="150" r="5" fill="#ef4444"/><circle cx="100" cy="170" r="5" fill="#16a34a"/>' }],
    ['Cupcake Chantilly', '#f9a8d4', '#831843', '#fff', '', { skin: '#fbcfe8', body: '#c2410c', head: 'w', top: '<path d="M58 66 Q60 30 100 26 Q140 30 142 66Z" fill="#fff"/><circle cx="100" cy="22" r="10" fill="#ef4444"/><path d="M60 58 Q100 40 140 58" stroke="#f9a8d4" stroke-width="6" fill="none"/>', eyes: 'd', mouth: 'sm', extra: BLUSH('#f43f5e55') + '<g fill="#fde047"><circle cx="76" cy="50" r="2.5"/><circle cx="124" cy="46" r="2.5"/><circle cx="100" cy="42" r="2.5"/></g>' }],
    ['Méduse Lumineuse', '#a5f3fc', '#164e63', '#fff', '', { skin: '#bae6fd', body: '#38bdf8', head: 'w', back: TENT('#7dd3fc'), top: '<path d="M48 90 Q50 20 100 18 Q150 20 152 90Z" fill="#a5f3fcaa"/>', eyes: 'd', mouth: 'O', extra: '' }],
    ['Cactus Pic-Pic', '#4ade80', '#14532d', '#fff', '', { skin: '#4d9a4d', body: '#3b7d3b', head: 't', top: '<path d="M62 60 Q40 56 38 30 Q44 28 48 36 Q52 48 64 52Z M138 60 Q160 56 162 30 Q156 28 152 36 Q148 48 136 52Z" fill="#4d9a4d"/><path d="M100 52 q-6 -14 0 -24 q6 10 0 24Z" fill="#f472b6"/>', eyes: 'd', mouth: 'sm', extra: stroke('M72 80 h8 M120 80 h8 M80 124 h8 M112 124 h8', '#fff', 2.5) }],
    ['Astronaute Luna', '#bae6fd', '#1e1b4b', '#fff', '', { skin: '#fcd9b6', body: '#e2e8f0', head: 'r', top: GLOBE(), eyes: 'n', mouth: 'sm', extra: BLUSH('#f9a8d466') + ANT('#ef4444') }],
    ['Tarzan Liane', '#86efac', '#14532d', '#fff', '', { skin: '#d9a066', body: '#16a34a', head: 'r', top: LEAF('#15803d'), eyes: 'n', mouth: 'op', extra: BLUSH('#f9731655') }],
    ['Hackeuse Néon', '#f0abfc', '#3b0764', '#fff', '', { skin: '#fcd9b6', body: '#1e1b4b', head: 'r', top: PUNK(), eyes: 'v', mouth: 'sm', extra: stroke('M58 126 L142 126', '#22d3ee', 3) }],
    ['Shérif Étoile', '#fcd34d', '#78350f', '#fff', '', { skin: '#e8b98a', body: '#92400e', head: 'r', top: COWBOY('#a16207'), eyes: 'a', mouth: 'fl', extra: MUST('#451a03') + '<polygon points="100,150 105,163 119,163 108,171 112,185 100,177 88,185 92,171 81,163 95,163" fill="#fde047"/>' }],
    ['Bandit Masqué', '#fdba74', '#431407', '#fff', '', { skin: '#e8b98a', body: '#44403c', head: 'r', top: COWBOY('#292524'), eyes: 'a', mouth: 'sm', extra: MASK('#111827') }],
    ['Reine Couronne', '#f9a8d4', '#581c87', '#fff', '', { skin: '#fcd9b6', body: '#7e22ce', head: 'r', top: CROWN('#fbbf24'), eyes: 'n', mouth: 'sm', extra: BLUSH('#f9a8d4aa') }],
    ['Roi Barbu', '#fde68a', '#7f1d1d', '#fff', '', { skin: '#e8b98a', body: '#b91c1c', head: 'r', top: CROWN('#f59e0b'), eyes: 'n', mouth: 'sm', extra: BEARD('#e5e7eb') }],
    ['Chevalier Vaillant', '#cbd5e1', '#1e293b', '#fff', '', { skin: '#fcd9b6', body: '#64748b', head: 'r', top: KNIGHT('#94a3b8'), eyes: 'n', mouth: 'fl' }],
    ['Corsaire Bandeau', '#fca5a5', '#1e1b4b', '#fff', '', { skin: '#d9a066', body: '#b91c1c', head: 'r', top: PIRATE('#111827'), eyes: 'a', mouth: 'tk', extra: PATCH('#111827') + SCAR('#7f1d1d') }],
    ['Gorille Roi-Banane', '#a8a29e', '#1c1917', '#fff', '', { skin: '#57534e', body: '#44403c', head: 'w', top: FUR('#44403c'), eyes: 'a', mouth: 'op', extra: '<ellipse cx="100" cy="112" rx="30" ry="22" fill="#a8a29e"/>' }]
  ];
  D2.forEach((d) => { if (!d[5].top && d[5].top !== '') d[5].top = ''; D.push(d); });

  /* v57 : personnages secrets, débloqués avec les trophées (condition dans trophies.js) */
  const halo = (c) => '<ellipse cx="100" cy="30" rx="42" ry="10" fill="none" stroke="' + c + '" stroke-width="6"/>';
  const horns = (c, c2) => P('M66 62 Q36 44 44 12 Q58 40 84 48Z', c) + P('M134 62 Q164 44 156 12 Q142 40 116 48Z', c) + stroke('M50 24 Q58 40 70 48', c2, 3) + stroke('M150 24 Q142 40 130 48', c2, 3);
  const SEC = [
    ['ghost', 'Fantôme Doré', '#fde68a', '#78350f', { skin: '#fcd34d', body: '#f59e0b', head: 'r', top: halo('#fff7c2'), eyes: 'h', mouth: 'op' }],
    ['dragon', 'Dragon de Cristal', '#a5f3fc', '#164e63', { skin: '#67e8f9', body: '#0891b2', head: 'r', top: horns('#e0f2fe', '#38bdf8'), eyes: 'g', mouth: 'fg' }],
    ['robot', 'Robot Suprême', '#fca5a5', '#450a0a', { skin: '#cbd5e1', body: '#334155', head: 'r', top: stroke('M100 52 L100 22', '#94a3b8', 6) + '<circle cx="100" cy="18" r="10" fill="#ef4444"/>', eyes: 'v', mouth: 'zz' }],
    ['unicorn', 'Licorne Disco', '#f5d0fe', '#701a75', { skin: '#fdf4ff', body: '#c026d3', head: 'r', top: P('M100 4 L116 56 L84 56Z', '#fde047') + stroke('M92 38 L110 32 M89 48 L113 42', '#f59e0b', 3) + P('M58 70 Q40 40 76 48 Q66 56 58 70Z', '#22d3ee') + P('M142 70 Q160 40 124 48 Q134 56 142 70Z', '#f472b6'), eyes: 'h', mouth: 'sm' }],
    ['seven', 'Roi du Sept', '#fef08a', '#3730a3', { skin: '#fcd9b6', body: '#4338ca', head: 'r', top: P('M62 56 L58 18 L80 38 L100 8 L120 38 L142 18 L138 56Z', '#facc15') + stroke('M90 32 L112 32 L98 54', '#7c2d12', 6), eyes: 'n', mouth: 'sm' }],
    ['sage', 'Grand Sage', '#bbf7d0', '#14532d', { skin: '#e8b98a', body: '#166534', head: 'r', top: P('M100 2 L146 62 L54 62Z', '#15803d') + '<circle cx="100" cy="36" r="7" fill="#fde047"/>', eyes: 's', mouth: 'fl', extra: P('M64 112 Q100 196 136 112 Q100 136 64 112Z', '#f8fafc') }],
    ['phoenix', 'Phénix', '#fdba74', '#7f1d1d', { skin: '#fb923c', body: '#dc2626', head: 'r', top: P('M64 60 Q52 20 82 40 Q80 4 100 34 Q120 0 118 40 Q150 16 136 60Z', '#facc15') + P('M80 56 Q80 30 100 48 Q116 26 120 56Z', '#ef4444'), eyes: 'o', mouth: 'sm' }]
  ];

  const list = D.map((d, i) => ({ n: 13 + i, name: d[0], a: d[1], b: d[2], hair: d[3], svg: '<svg class="chr" viewBox="0 16 200 280" overflow="visible">' + mk(d[5]) + '</svg>' }));
  SEC.forEach((d) => list.push({ n: 13 + list.length, name: d[1], secret: d[0], hint: '', a: d[2], b: d[3], hair: d[3], svg: '<svg class="chr" viewBox="0 16 200 280" overflow="visible">' + mk(d[4]) + '</svg>' }));
  /* v62 : 60 personnages de plus (après les secrets, pour ne changer aucun ancien numéro) */
  {
    const dots = (c) => '<g fill="' + c + '"><circle cx="72" cy="66" r="5"/><circle cx="128" cy="72" r="6"/><circle cx="100" cy="56" r="4"/><circle cx="68" cy="118" r="3"/></g>';
    const stars = (c) => [[28, 60], [172, 52], [20, 150], [182, 138], [100, 2]].map((p) => '<path d="M' + p[0] + ' ' + (p[1] - 11) + 'l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="' + c + '"/>').join('');
    const aura = (c) => '<circle cx="100" cy="108" r="96" fill="' + c + '" opacity=".22"/><circle cx="100" cy="108" r="74" fill="' + c + '" opacity=".25"/>' + stars(c);
    const tuft = (c) => P('M84 60 Q86 24 104 30 Q100 40 108 42 Q122 22 126 40 Q112 44 118 60Z', c);
    const bun = (c) => '<circle cx="100" cy="44" r="22" fill="' + c + '"/>' + P('M54 86 Q54 46 100 46 Q146 46 146 86 Q126 62 100 66 Q74 62 54 86Z', c);
    const chef = () => '<path d="M60 62 Q36 26 74 26 Q82 0 108 14 Q146 4 142 34 Q166 52 140 62Q100 52 60 62Z" fill="#fff"/>';
    const cap = (c) => P('M56 66 Q60 24 100 24 Q140 24 144 66Q100 50 56 66Z', c) + P('M100 54 Q150 46 178 66 Q140 62 108 64Z', c);
    const ant2 = (c) => stroke('M80 56 L66 22 M120 56 L134 22', '#475569', 4) + '<circle cx="66" cy="20" r="8" fill="' + c + '"/><circle cx="134" cy="20" r="8" fill="' + c + '"/>';
    const NEW = [
      /* communs */
      ['commun', 'Patate Joyeuse', '#d6a373', '#78350f', { skin: '#d9a566', body: '#a16207', head: 'w', top: tuft('#4d7c0f'), eyes: 'd', extra: dots('#a16207') }],
      ['commun', 'Tomate Timide', '#f87171', '#7f1d1d', { skin: '#ef4444', body: '#166534', head: 'w', top: STEM(), eyes: 'd', mouth: 'fl', extra: BLUSH('#fecaca') }],
      ['commun', 'Navet Navré', '#e9d5ff', '#6b21a8', { skin: '#f5f3ff', body: '#9333ea', head: 't', top: tuft('#22c55e'), eyes: 's', mouth: 'fl' }],
      ['commun', 'Facteur Léon', '#fde047', '#1e3a8a', { skin: '#f4c9a0', body: '#1d4ed8', top: cap('#facc15'), extra: MUST('#78350f') }],
      ['commun', 'Mamie Chignon', '#fbcfe8', '#831843', { skin: '#fcd9b6', body: '#be185d', top: bun('#e5e7eb'), eyes: 's', extra: BLUSH() }],
      ['commun', 'Papi Moustache', '#cbd5e1', '#334155', { skin: '#e8b98a', body: '#475569', eyes: 's', mouth: 'none', extra: MUST('#f8fafc') + BEARD('#e5e7eb') }],
      ['commun', 'Chef Louche', '#fdba74', '#9a3412', { skin: '#f4c9a0', body: '#fff', top: chef(), mouth: 'op' }],
      ['commun', 'Skateur Tom', '#4ade80', '#14532d', { skin: '#d9a77f', body: '#16a34a', top: cap('#ef4444') }],
      ['commun', 'Coiffeuse Lola', '#f472b6', '#701a75', { skin: '#fde4c8', body: '#a21caf', top: bun('#db2777'), extra: BLUSH() }],
      ['commun', 'Jardinier Marcel', '#86efac', '#365314', { skin: '#f0b98a', body: '#4d7c0f', top: COWBOY('#d9a441'), extra: MUST('#451a03') }],
      ['commun', 'Souris Grise', '#d1d5db', '#374151', { skin: '#b8bfca', body: '#6b7280', ears: EARR('#b8bfca', '#f9a8d4', 58, 22), eyes: 'd', nose: NOSE('#f472b6', 6) }],
      ['commun', 'Chat Pantoufle', '#fcd34d', '#92400e', { skin: '#fbbf24', body: '#b45309', ears: EARCAT('#fbbf24', '#fff1c2'), eyes: 's', mouth: 'cat', nose: NOSE('#7c2d12', 5) }],
      ['commun', 'Toutou Biscuit', '#e7c9a0', '#6b4423', { skin: '#e7c9a0', body: '#8a5a2b', ears: P('M62 64 Q24 60 32 124 Q54 122 64 94Z M138 64 Q176 60 168 124 Q146 122 136 94Z', '#8a5a2b'), eyes: 'd', mouth: 'op', nose: NOSE('#1f2937', 8) }],
      ['commun', 'Canard Coin', '#fef08a', '#a16207', { skin: '#fff7c2', body: '#fde047', head: 'w', top: tuft('#fde047'), eyes: 'd', mouth: 'none', nose: BEAK('#fb923c') }],
      ['commun', 'Mouton Frisé', '#f1f5f9', '#475569', { skin: '#e8d5c4', body: '#f8fafc', top: [0, 1, 2, 3, 4].map((i) => '<circle cx="' + (66 + i * 17) + '" cy="' + (60 - (i % 2) * 8) + '" r="16" fill="#fff"/>').join(''), eyes: 'd' }],
      ['commun', 'Escargot Tranquille', '#bef264', '#3f6212', { skin: '#bef264', body: '#a16207', head: 't', top: ant2('#bef264'), eyes: 's' }],
      ['commun', 'Abeille Bizz', '#fde047', '#1f2937', { skin: '#fde047', body: '#1f2937', bodyX: '<rect x="44" y="220" width="112" height="18" fill="#fde047"/>', back: WINGS('#e0f2fe99'), top: ant2('#1f2937'), eyes: 'd' }],
      ['commun', 'Glaçon Frisquet', '#a5f3fc', '#155e75', { skin: '#cffafe', body: '#67e8f9', head: 's', eyes: 'k', mouth: 'zz' }],
      ['commun', 'Champi Rigolo', '#fca5a5', '#7f1d1d', { skin: '#fde8d0', body: '#e7c9a0', top: P('M30 70 Q40 -6 100 -4 Q160 -6 170 70 Q100 44 30 70Z', '#dc2626') + '<g fill="#fff"><circle cx="70" cy="34" r="9"/><circle cx="112" cy="18" r="8"/><circle cx="138" cy="44" r="7"/></g>', extra: BLUSH() }],
      ['commun', 'Chaussette Perdue', '#c4b5fd', '#4c1d95', { skin: '#c4b5fd', body: '#7c3aed', head: 't', bodyX: '<path d="M48 226 H152 M44 252 H156" stroke="#fde047" stroke-width="10"/>', eyes: 'x', mouth: 'O' }],
      /* atypiques */
      ['atypique', 'Banane Ninja', '#fde047', '#713f12', { skin: '#fde047', body: '#1f2937', head: 't', top: BAND('#111827') + tuft('#713f12'), eyes: 'a', mouth: 'fl' }],
      ['atypique', 'Pingouin DJ', '#7dd3fc', '#0f172a', { skin: '#1e293b', body: '#0f172a', face: '<ellipse cx="100" cy="104" rx="36" ry="32" fill="#fff"/>', top: stroke('M52 84 Q60 24 100 26 Q140 24 148 84', '#f43f5e', 9) + '<circle cx="52" cy="90" r="14" fill="#f43f5e"/><circle cx="148" cy="90" r="14" fill="#f43f5e"/>', nose: BEAK('#fb923c'), mouth: 'none' }],
      ['atypique', 'Crabe Pince', '#fb7185', '#881337', { skin: '#f43f5e', body: '#be123c', head: 'w', back: P('M42 190 Q-8 150 18 100 L30 128 L46 104 Q60 150 62 180Z M158 190 Q208 150 182 100 L170 128 L154 104 Q140 150 138 180Z', '#f43f5e'), top: ant2('#fff') }],
      ['atypique', 'Mime Marcel', '#e5e7eb', '#111827', { skin: '#f8fafc', body: '#111827', bodyX: '<path d="M46 214 H154 M42 240 H158 M40 266 H160" stroke="#fff" stroke-width="8"/>', top: cap('#111827'), eyes: 'k', mouth: 'O', extra: BLUSH('#ef4444aa') }],
      ['atypique', 'Sushi Samouraï', '#fda4af', '#14532d', { skin: '#f8fafc', body: '#14532d', head: 's', top: P('M54 74 Q60 30 100 32 Q140 30 146 74 Q100 54 54 74Z', '#fb7185'), eyes: 'a', mouth: 'fl' }],
      ['atypique', 'Hérisson Piquant', '#d6a373', '#422006', { skin: '#e7c9a0', body: '#713f12', back: MANE('#713f12'), eyes: 'd', nose: NOSE('#1f2937', 8) }],
      ['atypique', 'Plongeur Bulle', '#22d3ee', '#164e63', { skin: '#f4c9a0', body: '#0e7490', top: GLOBE(), mouth: 'O' }],
      ['atypique', 'Raton Chapardeur', '#9ca3af', '#111827', { skin: '#9ca3af', body: '#4b5563', ears: EARCAT('#9ca3af', '#111827'), face: MASK('#111827'), eyes: 'n', nose: NOSE('#111827', 7) }],
      ['atypique', 'Rockeuse Riff', '#fb7185', '#3b0764', { skin: '#fcd9b6', body: '#111827', top: PUNK(), eyes: 'a', mouth: 'op' }],
      ['atypique', 'Paresseux Dodo', '#d6c3a5', '#57534e', { skin: '#cbb492', body: '#8d7455', face: '<path d="M58 90 Q80 70 96 96 Q76 112 58 90Z M142 90 Q120 70 104 96 Q124 112 142 90Z" fill="#6b4f35"/>', eyes: 's', nose: NOSE('#3b2a1a', 7) }],
      /* rares */
      ['rare', 'Kraken Câlin', '#f0abfc', '#4a044e', { skin: '#d946ef', body: '#a21caf', head: 't', back: TENT('#c026d3'), eyes: 'c', extra: dots('#f5d0fe') }],
      ['rare', 'Vampire Dandy', '#fca5a5', '#450a0a', { skin: '#e5e7eb', body: '#111827', back: BATW('#7f1d1d'), top: TOPHAT('#111827'), eyes: 'g', ec: '#ef4444', mouth: 'fg' }],
      ['rare', 'Loup-Garou', '#a8a29e', '#1c1917', { skin: '#78716c', body: '#44403c', back: MANE('#57534e'), ears: EARCAT('#78716c', '#a8a29e'), eyes: 'g', mouth: 'zz', nose: SNOUTL('#a8a29e', '#1c1917') }],
      ['rare', 'Cyclope Costaud', '#86efac', '#14532d', { skin: '#65a30d', body: '#365314', head: 's', top: HORNC('#fef3c7'), eyes: 'c', mouth: 'tk' }],
      ['rare', 'Génie Lampe', '#67e8f9', '#1e3a8a', { skin: '#38bdf8', body: '#1d4ed8', top: bun('#111827'), ears: EARP('#38bdf8', '#bae6fd', 98), extra: BEARD('#1e1b4b') }],
      ['rare', 'Minotaure', '#fdba74', '#431407', { skin: '#92400e', body: '#57210a', top: HORNC('#fef3c7'), ears: EARBIG('#92400e', '#fdba74'), eyes: 'a', nose: SNOUTL('#d6a373', '#431407') }],
      ['rare', 'Fée Toxique', '#a3e635', '#365314', { skin: '#d9f99d', body: '#4d7c0f', back: WINGS('#a3e63588'), top: ant2('#a3e635'), eyes: 'g', ec: '#facc15' }],
      ['rare', 'Pirate Fantôme', '#99f6e4', '#134e4a', { skin: '#ccfbf1', body: '#0f766e', top: PIRATE('#134e4a'), eyes: 'h', mouth: 'zz' }],
      ['rare', 'Golem de Lave', '#fb923c', '#1c1917', { skin: '#44403c', body: '#292524', head: 's', bodyX: stroke('M70 200 L90 230 L76 262 M130 206 L116 244 L138 270', '#fb923c', 6), eyes: 'o', mouth: 'zz', extra: stroke('M70 62 L84 78 L76 92 M138 70 L124 84', '#fb923c', 4) }],
      ['rare', 'Samouraï Sakura', '#f9a8d4', '#4c0519', { skin: '#f4c9a0', body: '#9f1239', top: BAND('#fde047') + CROWN('#fde047'), eyes: 'a', mouth: 'fl' }],
      /* épiques */
      ['epique', 'Dragon Braise', '#f87171', '#450a0a', { skin: '#dc2626', body: '#7f1d1d', back: BATW('#b91c1c'), top: HORNC('#fbbf24'), eyes: 'g', mouth: 'zz', nose: SNOUTL('#f87171', '#450a0a') }],
      ['epique', 'Yéti Royal', '#bfdbfe', '#1e3a8a', { skin: '#eff6ff', body: '#93c5fd', head: 'w', top: FUR('#eff6ff') + CROWN('#60a5fa'), eyes: 'a', mouth: 'tk' }],
      ['epique', 'Mage des Glaces', '#a5f3fc', '#0c4a6e', { skin: '#e0f2fe', body: '#0369a1', top: STARHAT('#0ea5e9'), eyes: 'g', ec: '#38bdf8', extra: BEARD('#f0f9ff') }],
      ['epique', 'Mécha Tigre', '#fdba74', '#1f2937', { skin: '#f97316', body: '#334155', head: 's', ears: EARCAT('#f97316', '#94a3b8'), face: STRIPES('#1f2937'), eyes: 'v', mouth: 'zz' }],
      ['epique', 'Reine Abyssale', '#818cf8', '#1e1b4b', { skin: '#6366f1', body: '#312e81', back: TENT('#4338ca'), ears: FINS('#22d3ee'), top: CROWN('#22d3ee'), eyes: 'g', ec: '#a5f3fc' }],
      ['epique', 'Chevalier Dragon', '#4ade80', '#14532d', { skin: '#cbd5e1', body: '#166534', back: BATW('#14532d'), top: KNIGHT('#16a34a'), eyes: 'none', mouth: 'none' }],
      /* ultra rares */
      ['ultra', 'Panda Galaxie', '#c084fc', '#1e1b4b', { skin: '#ede9fe', body: '#312e81', back: aura('#c084fc'), ears: EARR('#4c1d95', '#c084fc', 60, 16), face: '<ellipse cx="80" cy="94" rx="14" ry="17" fill="#4c1d95"/><ellipse cx="120" cy="94" rx="14" ry="17" fill="#4c1d95"/>', eyes: 'g', ec: '#fde047', nose: NOSE('#1e1b4b', 7) }],
      ['ultra', 'Phénix de Glace', '#7dd3fc', '#082f49', { skin: '#38bdf8', body: '#0369a1', back: aura('#7dd3fc') + WINGS('#bae6fd'), top: tuft('#e0f2fe'), eyes: 'g', ec: '#fff', mouth: 'none', nose: BEAK('#fde047') }],
      ['ultra', 'Démon Néon', '#f0abfc', '#2e0249', { skin: '#1e1b4b', body: '#0f0a1e', back: aura('#ff3df2') + BATW('#c026d3'), top: HORNC('#22d3ee'), eyes: 'g', ec: '#22d3ee', mouth: 'fg' }],
      ['ultra', 'Ange Mécanique', '#fde68a', '#334155', { skin: '#e2e8f0', body: '#64748b', back: aura('#fde047') + WINGS('#cbd5e1'), top: HALO(), eyes: 'v' }],
      ['ultra', 'Kitsune Céleste', '#fda4af', '#4c0519', { skin: '#fff7ed', body: '#e11d48', back: aura('#fb7185') + WINGS('#fecdd3'), ears: EARCAT('#fff7ed', '#e11d48'), eyes: 'g', ec: '#f59e0b', mouth: 'cat', extra: stroke('M62 112 L80 108 M138 112 L120 108', '#e11d48', 4) }],
      ['ultra', 'Sorcière Comète', '#a78bfa', '#14052e', { skin: '#bbf7d0', body: '#4c1d95', back: aura('#a78bfa'), top: STARHAT('#2e1065'), eyes: 'g', ec: '#fde047' }],
      ['ultra', 'Requin Plasma', '#22d3ee', '#042f2e', { skin: '#0891b2', body: '#164e63', head: 'w', back: aura('#22d3ee'), top: SHARKF(), eyes: 'v', mouth: 'zz' }],
      ['ultra', 'Titan Solaire', '#fde047', '#7c2d12', { skin: '#facc15', body: '#ea580c', head: 's', back: aura('#fde047') + MANE('#f97316'), eyes: 'o', mouth: 'fl' }],
      ['ultra', 'Licorne Ténèbres', '#d8b4fe', '#0f0a1e', { skin: '#3b0764', body: '#1e1b4b', back: aura('#d8b4fe'), ears: EARCAT('#3b0764', '#d8b4fe'), top: P('M100 -2 L114 56 L86 56Z', '#e879f9'), eyes: 'g', ec: '#f0abfc' }],
      ['ultra', 'Astro Dino', '#86efac', '#052e16', { skin: '#4ade80', body: '#e2e8f0', back: aura('#4ade80'), top: GLOBE(), eyes: 'a', mouth: 'zz' }],
      /* légendaires */
      ['legendaire', 'Empereur Pastèque', '#fbbf24', '#14532d', { skin: '#f43f5e', body: '#15803d', back: aura('#fbbf24') + WINGS('#fde047'), top: CROWN('#fde047'), eyes: 'a', mouth: 'tk', extra: dots('#450a0a') }],
      ['legendaire', 'Dragon Arc-en-Ciel', '#f9a8d4', '#312e81', { skin: '#a78bfa', body: '#22d3ee', back: aura('#f472b6') + BATW('#facc15'), top: HORNC('#4ade80') + CROWN('#fb7185'), eyes: 'g', ec: '#fff', mouth: 'fg' }],
      ['legendaire', 'Dieu des Cartes', '#fef08a', '#581c87', { skin: '#fde68a', body: '#7e22ce', back: aura('#fde047') + WINGS('#fff7c2'), top: HALO() + CROWN('#f59e0b'), eyes: 'g', ec: '#fff', mouth: 'none', extra: BEARD('#fff') }],
      ['legendaire', 'Spectre Suprême', '#67e8f9', '#020617', { skin: '#0f172a', body: '#020617', back: aura('#22d3ee') + TENT('#0891b2'), top: HORNC('#a5f3fc'), eyes: 'o', mouth: 'zz' }]
    ];
    NEW.forEach((d) => list.push({ n: 13 + list.length, name: d[1], rar: d[0], a: d[2], b: d[3], hair: d[3], svg: '<svg class="chr" viewBox="0 16 200 280" overflow="visible">' + mk(d[4]) + '</svg>' }));
    /* v64 : trois raretés au milieu et personnages en plus ; plus la rareté monte, plus le dessin est riche */
    const medal = (c) => '<circle cx="100" cy="228" r="17" fill="' + c + '" stroke="#fff" stroke-width="3"/><path d="M100 217l3.5 7.5 8 1-6 5.5 2 8-7.5-4.5-7.5 4.5 2-8-6-5.5 8-1z" fill="#fff"/>';
    const armor = (c) => '<path d="M34 236 Q30 196 70 188 L78 214 Q54 214 52 244Z M166 236 Q170 196 130 188 L122 214 Q146 214 148 244Z" fill="' + c + '" stroke="#fff8" stroke-width="3"/>';
    const cape = (c) => P('M52 188 Q4 250 8 296 L60 282 L100 296 L140 282 L192 296 Q196 250 148 188Z', c);
    const ringB = (c) => '<circle cx="100" cy="100" r="84" fill="none" stroke="' + c + '" stroke-width="7" stroke-dasharray="26 12" opacity=".85"/>';
    const gem = (c) => '<path d="M100 50 L111 62 L100 76 L89 62Z" fill="' + c + '" stroke="#fff" stroke-width="2.5"/>';
    const flames = (a, b) => P('M30 150 Q6 96 40 74 Q34 98 52 100 Q34 50 76 26 Q68 56 90 62 Q84 20 104 -4 Q116 24 112 54 Q136 40 138 18 Q168 56 150 96 Q170 92 166 68 Q194 106 168 150Z', a) + P('M48 144 Q34 106 56 92 Q56 110 70 106 Q60 76 88 54 Q90 82 104 76 Q108 54 124 46 Q140 76 128 100 Q146 100 150 90 Q166 120 150 144Z', b);
    const N3 = [
      ['peucommun', 'Cornichon Zen', '#84cc16', '#365314', { skin: '#84cc16', body: '#4d7c0f', head: 't', eyes: 's', extra: dots('#65a30d'), top: BAND('#fef3c7') }],
      ['peucommun', 'Mamie Tricot', '#f9a8d4', '#831843', { skin: '#fcd9b6', body: '#be185d', top: bun('#e5e7eb'), eyes: 'n', extra: BLUSH() }],
      ['peucommun', 'Skateur Max', '#60a5fa', '#1e3a8a', { skin: '#f4c9a0', body: '#1d4ed8', top: cap('#ef4444'), mouth: 'op', extra: FREC() }],
      ['peucommun', 'Hamster Joufflu', '#fdba74', '#9a3412', { skin: '#fbbf77', body: '#ea580c', head: 'w', ears: EARR('#fbbf77', '#fecdd3', 60, 15), eyes: 'd', extra: BLUSH('#fb718599') + WHISK() }],
      ['peucommun', 'Boulanger Théo', '#fde68a', '#92400e', { skin: '#fcd9b6', body: '#f8fafc', top: chef(), extra: MUST('#78350f') }],
      ['peucommun', 'Grenouille Flaque', '#4ade80', '#166534', { skin: '#22c55e', body: '#15803d', head: 'w', ears: EARR('#22c55e', '#dcfce7', 58, 18), eyes: 'n', mouth: 'big' }],
      ['peucommun', 'Facteur Hugo', '#93c5fd', '#1e40af', { skin: '#eab08a', body: '#1e40af', bodyX: SCARF('#fde047'), top: cap('#1e3a8a') }],
      ['peucommun', 'Canard Plouf', '#fde047', '#ca8a04', { skin: '#fde047', body: '#facc15', top: tuft('#facc15'), eyes: 'd', mouth: 'none', nose: BEAK('#f97316') }],
      ['peucommun', 'Docteure Zoé', '#a7f3d0', '#047857', { skin: '#c68a63', body: '#ecfdf5', bodyX: COLLAR('#10b981'), top: bun('#1f2937') }],
      ['peucommun', 'Panda Roux', '#fb923c', '#7c2d12', { skin: '#ea580c', body: '#7c2d12', ears: EARCAT('#ea580c', '#fff7ed'), face: MASK('#fff7ed'), eyes: 'k', nose: NOSE('#1c1917', 7), mouth: 'cat' }],
      ['peucommun', 'Mineur Pépite', '#fbbf24', '#44403c', { skin: '#e8b48c', body: '#57534e', top: FIREHELM('#f59e0b'), extra: BEARD('#78350f') }],
      ['peucommun', 'Mouton Nuage', '#e2e8f0', '#475569', { skin: '#44403c', body: '#f1f5f9', top: FUR('#f8fafc'), ears: EARBIG('#44403c', '#fda4af'), eyes: 'n', mouth: 'sm' }],
      ['peucommun', 'DJ Pixel', '#c4b5fd', '#4c1d95', { skin: '#f4c9a0', body: '#6d28d9', top: cap('#22d3ee'), eyes: 'v', mouth: 'op' }],
      ['peucommun', 'Aubergine Chic', '#a855f7', '#3b0764', { skin: '#7e22ce', body: '#581c87', head: 't', top: STEM(), eyes: 'n', extra: MUST('#1e1b4b') }],
      ['superrare', 'Capitaine Corail', '#fb7185', '#881337', { skin: '#fda4af', body: '#9f1239', bodyX: medal('#fbbf24'), back: cape('#0e7490'), top: PIRATE('#881337'), eyes: 'a', extra: BEARD('#be123c') }],
      ['superrare', 'Renard Mystique', '#fdba74', '#7c2d12', { skin: '#f97316', body: '#4c1d95', back: ringB('#c084fc'), ears: EARCAT('#f97316', '#fff7ed'), eyes: 'g', ec: '#a5f3fc', mouth: 'cat', extra: gem('#a855f7') }],
      ['superrare', 'Chevalier Prune', '#c084fc', '#3b0764', { skin: '#cbd5e1', body: '#581c87', bodyX: armor('#a855f7'), back: cape('#be185d'), top: KNIGHT('#7e22ce'), eyes: 'none', mouth: 'none' }],
      ['superrare', 'Chaman Écorce', '#a3e635', '#3f2d12', { skin: '#a16207', body: '#4d7c0f', top: ANTLER('#fde68a') + LEAF('#65a30d'), eyes: 'g', ec: '#bef264', extra: STRIPES('#451a03') }],
      ['superrare', 'Robot Cuivre', '#fdba74', '#431407', { skin: '#c2410c', body: '#7c2d12', head: 's', bodyX: medal('#22d3ee'), top: ant2('#22d3ee'), eyes: 'v', mouth: 'st', extra: BOLTS() }],
      ['superrare', 'Hibou Savant', '#fcd34d', '#451a03', { skin: '#92400e', body: '#451a03', back: WINGS('#78350f'), ears: EARP('#92400e', '#fcd34d', 96), top: STARHAT('#1e3a8a'), eyes: 'g', ec: '#fbbf24', mouth: 'none', nose: BEAK('#f59e0b') }],
      ['superrare', 'Sirène Perle', '#5eead4', '#134e4a', { skin: '#fde2c8', body: '#0d9488', back: TENT('#14b8a6'), ears: FINS('#5eead4'), top: bun('#0f766e') + FLOWER(), extra: BLUSH() }],
      ['superrare', 'Ninja Écarlate', '#f87171', '#0f0a1e', { skin: '#111827', body: '#7f1d1d', bodyX: armor('#111827'), back: cape('#991b1b'), top: BAND('#ef4444'), eyes: 'a', mouth: 'none' }],
      ['superrare', 'Cow-boy Étoile', '#fbbf24', '#451a03', { skin: '#e8b48c', body: '#7c2d12', bodyX: medal('#fde047'), back: cape('#a16207'), top: COWBOY('#92400e'), eyes: 'a', extra: MUST('#451a03') }],
      ['superrare', 'Lutin Aurore', '#86efac', '#14532d', { skin: '#bbf7d0', body: '#15803d', back: WINGS('#a7f3d088'), ears: EARP('#bbf7d0', '#4ade80', 100), top: ELFHAT('#16a34a', '#fde047'), eyes: 'g', ec: '#22c55e' }],
      ['superrare', 'Zombie Rockstar', '#a3e635', '#1a2e05', { skin: '#84a35a', body: '#3b0764', bodyX: medal('#f0abfc'), back: ringB('#a3e635'), top: PUNK(), eyes: 'x', mouth: 'zz', extra: STITCH() }],
      ['superrare', 'Pharaon Chat', '#fcd34d', '#1e3a8a', { skin: '#1f2937', body: '#1d4ed8', bodyX: COLLAR('#fbbf24'), ears: EARCAT('#1f2937', '#fbbf24'), top: PHARA('#fbbf24'), eyes: 'g', ec: '#34d399', mouth: 'cat' }],
      ['superrare', 'Astronaute Nova', '#bae6fd', '#0f172a', { skin: '#c68a63', body: '#e2e8f0', bodyX: medal('#ef4444') + armor('#94a3b8'), back: ringB('#38bdf8'), top: GLOBE(), mouth: 'op' }],
      ['superrare', 'Glaçon Frimeur', '#a5f3fc', '#155e75', { skin: '#cffafe', body: '#0891b2', head: 's', back: ringB('#e0f2fe'), top: CROWN('#7dd3fc'), eyes: 'v', mouth: 'sm' }],
      ['elite', 'Paladin Aube', '#fde68a', '#1e3a8a', { skin: '#f4c9a0', body: '#1d4ed8', bodyX: armor('#fbbf24') + medal('#fff7c2'), back: aura('#fde68a') + cape('#2563eb'), top: KNIGHT('#fbbf24'), eyes: 'g', ec: '#38bdf8' }],
      ['elite', 'Sorcier Volcan', '#fb923c', '#450a0a', { skin: '#7c2d12', body: '#450a0a', back: flames('#dc262688', '#f9731699') + cape('#7f1d1d'), top: STARHAT('#991b1b'), eyes: 'o', extra: BEARD('#fed7aa') }],
      ['elite', 'Valkyrie Orage', '#93c5fd', '#1e1b4b', { skin: '#fde2c8', body: '#334155', bodyX: armor('#cbd5e1') + medal('#38bdf8'), back: aura('#60a5fa') + WINGS('#dbeafe'), top: VIKING('#94a3b8'), eyes: 'a' }],
      ['elite', 'Roi Corail', '#2dd4bf', '#042f2e', { skin: '#0f766e', body: '#134e4a', bodyX: armor('#f43f5e'), back: aura('#2dd4bf') + TENT('#0d9488'), ears: FINS('#fb7185'), top: CROWN('#fb7185'), eyes: 'g', ec: '#fde047', extra: BEARD('#99f6e4') }],
      ['elite', 'Tigre Impérial', '#fbbf24', '#450a0a', { skin: '#f59e0b', body: '#991b1b', bodyX: armor('#fde047') + medal('#dc2626'), back: aura('#f59e0b') + MANE('#b45309'), ears: EARCAT('#f59e0b', '#fff'), face: STRIPES('#451a03'), top: CROWN('#fde047'), eyes: 'g', ec: '#ef4444', mouth: 'fg' }],
      ['elite', 'Cyber Geisha', '#f0abfc', '#1e1b4b', { skin: '#f8fafc', body: '#be185d', bodyX: COLLAR('#22d3ee'), back: aura('#f0abfc') + ringB('#22d3ee'), top: bun('#0f172a') + FLOWER(), eyes: 'g', ec: '#22d3ee', extra: gem('#22d3ee') }],
      ['elite', 'Dragon Jade', '#34d399', '#022c22', { skin: '#059669', body: '#064e3b', bodyX: armor('#fbbf24'), back: aura('#34d399') + BATW('#047857'), top: HORNC('#fde68a') + gem('#fbbf24'), eyes: 'g', ec: '#fde047', mouth: 'zz', nose: SNOUTL('#34d399', '#022c22') }],
      ['elite', 'Faucheur Lunaire', '#a5b4fc', '#0f0a1e', { skin: '#e2e8f0', body: '#1e1b4b', back: aura('#818cf8') + cape('#312e81') + WINGS('#4338ca'), top: HORN('#c7d2fe', 6), eyes: 'o', mouth: 'sk', extra: gem('#818cf8') }],
      ['elite', 'Amazone Soleil', '#fdba74', '#7c2d12', { skin: '#92593a', body: '#c2410c', bodyX: armor('#fbbf24') + medal('#f43f5e'), back: aura('#fb923c') + MANE('#451a03'), top: CROWN('#fde047') + BAND('#dc2626'), eyes: 'a' }],
      ['elite', 'Mécha Aigle', '#7dd3fc', '#0c4a6e', { skin: '#e2e8f0', body: '#0369a1', head: 's', bodyX: armor('#38bdf8') + medal('#fde047'), back: aura('#38bdf8') + WINGS('#94a3b8'), top: HORN('#fbbf24', 10), eyes: 'v', mouth: 'none', nose: BEAK('#fbbf24') }],
      ['elite', 'Comte Sanglant', '#fb7185', '#1c0a0a', { skin: '#f1f5f9', body: '#111827', bodyX: COLLAR('#dc2626') + medal('#dc2626'), back: aura('#e11d48') + BATW('#450a0a') + cape('#7f1d1d'), top: TOPHAT('#111827'), eyes: 'g', ec: '#ef4444', mouth: 'fg' }],
      ['elite', 'Fée Cristal', '#e9d5ff', '#4c1d95', { skin: '#fde2f3', body: '#7e22ce', back: aura('#d8b4fe') + WINGS('#f5d0fecc') + ringB('#a5f3fc'), top: HALO() + bun('#c084fc'), eyes: 'g', ec: '#a855f7', extra: gem('#f0abfc') + BLUSH() }],
      ['ultra', 'Kraken Cosmique', '#818cf8', '#050316', { skin: '#4338ca', body: '#1e1b4b', head: 't', bodyX: armor('#22d3ee') + medal('#f0abfc'), back: aura('#818cf8') + TENT('#6366f1') + ringB('#f0abfc'), top: CROWN('#22d3ee'), eyes: 't', mouth: 'zz' }],
      ['ultra', 'Samouraï Foudre', '#fde047', '#1e1b4b', { skin: '#f4c9a0', body: '#1e1b4b', bodyX: armor('#fde047') + medal('#38bdf8'), back: aura('#fde047') + flames('#38bdf877', '#fef08a99') + cape('#1d4ed8'), top: HORNC('#fde047') + KNIGHT('#1e3a8a'), eyes: 'g', ec: '#fde047' }],
      ['ultra', 'Reine Phénix', '#fb923c', '#450a0a', { skin: '#fed7aa', body: '#be123c', bodyX: armor('#fbbf24') + gem('#fde047'), back: aura('#fb923c') + flames('#ef444499', '#fbbf24aa') + WINGS('#f97316'), top: CROWN('#fde047'), eyes: 'g', ec: '#ef4444', extra: BLUSH('#fb718599') }],
      ['ultra', 'Gardien Émeraude', '#4ade80', '#022c22', { skin: '#065f46', body: '#022c22', head: 's', bodyX: armor('#34d399') + medal('#fde047'), back: aura('#4ade80') + BATW('#059669') + ringB('#bef264'), ears: EARP('#065f46', '#4ade80', 96), top: ANTLER('#bbf7d0') + CROWN('#fbbf24'), eyes: 'g', ec: '#bef264', mouth: 'tk' }],
      ['legendaire', 'Archange Stellaire', '#fff7c2', '#1e3a8a', { skin: '#fde7cf', body: '#f8fafc', bodyX: armor('#fbbf24') + medal('#38bdf8'), back: aura('#fff7c2') + ringB('#fbbf24') + WINGS('#ffffff') + '<g transform="translate(0 46) scale(1 .8)">' + WINGS('#fde68a') + '</g>', top: HALO() + CROWN('#fbbf24'), eyes: 'g', ec: '#38bdf8', extra: gem('#38bdf8') }],
      ['legendaire', 'Seigneur Magma', '#f97316', '#0c0a09', { skin: '#1c1917', body: '#0c0a09', head: 's', bodyX: armor('#ea580c') + medal('#fde047'), back: flames('#dc2626', '#f97316') + BATW('#7c2d12') + ringB('#fde047'), top: HORNC('#fbbf24') + CROWN('#ef4444'), eyes: 'o', mouth: 'zz', extra: stroke('M70 62 L84 78 L76 92 M138 70 L124 84', '#fde047', 4) }],
      ['legendaire', 'Impératrice Galaxie', '#f0abfc', '#14052e', { skin: '#e9d5ff', body: '#4c1d95', bodyX: armor('#f0abfc') + medal('#22d3ee'), back: aura('#f0abfc') + ringB('#22d3ee') + cape('#312e81') + WINGS('#c084fc'), top: HALO() + CROWN('#22d3ee') + gem('#f472b6'), eyes: 'g', ec: '#fde047', extra: dots('#fff') }],
      ['legendaire', 'Léviathan Royal', '#22d3ee', '#020617', { skin: '#0e7490', body: '#083344', head: 'w', bodyX: armor('#fbbf24') + medal('#22d3ee'), back: aura('#22d3ee') + TENT('#0891b2') + BATW('#155e75') + ringB('#fde047'), ears: FINS('#67e8f9'), top: HORNC('#fde68a') + CROWN('#fbbf24'), eyes: 'g', ec: '#fde047', mouth: 'zz', nose: SNOUTL('#22d3ee', '#020617') }]
    ];
    /* les anciens légendaires et secrets reçoivent un décor à la hauteur de leur rang */
    const upg = (n, c, extra) => { const x = list[n - 13]; if (x) x.svg = x.svg.replace(/(<svg[^>]*>)/, (m) => m + aura(c) + (extra || '')); };
    upg(35, '#4ade80', ringB('#fde047')); upg(51, '#fde68a', ringB('#fff7c2')); upg(55, '#38bdf8', ringB('#a5f3fc')); upg(80, '#fb923c', flames('#ef444488', '#fbbf2499'));
    upg(81, '#fde047', ringB('#fbbf24') + cape('#1d4ed8')); upg(82, '#fbbf24', ringB('#a855f7') + cape('#4c1d95')); upg(83, '#22d3ee', ringB('#fde047') + cape('#0e7490') + WINGS('#fbbf24'));
    upg(95, '#f43f5e', ringB('#fde047')); upg(96, '#22d3ee', ringB('#ef4444') + WINGS('#64748b')); upg(110, '#facc15', ringB('#f97316') + cape('#b45309'));
    [111, 112, 113, 114, 115, 116, 117].forEach((n, i) => upg(n, ['#fde047', '#67e8f9', '#f87171', '#f0abfc', '#fbbf24', '#4ade80', '#fb923c'][i], ringB(['#fff', '#a5f3fc', '#fde047', '#22d3ee', '#fb7185', '#fde047', '#fef08a'][i])));
    N3.forEach((d) => list.push({ n: 13 + list.length, name: d[1], rar: d[0], a: d[2], b: d[3], hair: d[3], svg: '<svg class="chr" viewBox="0 16 200 280" overflow="visible">' + mk(d[4]) + '</svg>' }));
    /* v1.7 : 50 personnages de plus (toujours à la fin, pour ne changer aucun ancien numéro) */
    const halo2 = (c, d) => '<g class="cmp">' + aura(c) + '</g><g class="cmr">' + ringB(d) + '</g>';
    const sparks = (c) => '<g class="cmt">' + stars(c) + '</g>';
    const blades = (c) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => '<path d="M100 104 L92 -2 L108 -2Z" fill="' + c + '" opacity=".55" transform="rotate(' + (i * 45) + ' 100 104)"/>').join('');
    const sun = (c) => '<g class="cmr"><circle cx="100" cy="104" r="100" fill="none"/>' + blades(c) + '</g>';
    const eyes3 = (c) => gem(c) + BLUSH('#ffffff44');
    const C4 = (rar, name, a, b, o) => [rar, name, a, b, o];
    const N4 = [
      C4('rare', 'Croissant Chaud', '#fcd34d', '#92400e', { skin: '#f59e0b', body: '#b45309', head: 'w', top: tuft('#fde68a'), eyes: 's', extra: BLUSH() }),
      C4('rare', 'Loutre Plouf', '#a8a29e', '#44403c', { skin: '#8b5e3c', body: '#5c3d27', ears: EARR('#8b5e3c', '#fed7aa', 62, 13), eyes: 'd', nose: NOSE('#1b1530', 6), extra: WHISK() }),
      C4('rare', 'Barbier Marius', '#93c5fd', '#1e3a8a', { skin: '#e8b98a', body: '#f8fafc', bodyX: SCARF('#dc2626'), top: tuft('#111827'), extra: MUST('#111827') }),
      C4('rare', 'Cactus Piquant', '#86efac', '#14532d', { skin: '#22c55e', body: '#a16207', head: 't', top: FLOWER(), eyes: 'a', extra: dots('#166534') }),
      C4('rare', 'Pompier Lulu', '#fca5a5', '#7f1d1d', { skin: '#f4c9a0', body: '#7f1d1d', top: FIREHELM('#ef4444'), mouth: 'op', extra: FREC() }),
      C4('rare', 'Raton Gourmand', '#cbd5e1', '#334155', { skin: '#94a3b8', body: '#475569', ears: EARCAT('#64748b', '#f9a8d4'), face: MASK('#1e293b'), eyes: 'n', mouth: 'cat' }),
      C4('superrare', 'Pilote Zéphyr', '#7dd3fc', '#0c4a6e', { skin: '#fcd9b6', body: '#0369a1', bodyX: SCARF('#fde047'), top: BAND('#78350f') + cap('#92400e'), eyes: 'n', mouth: 'op' }),
      C4('superrare', 'Paon Vaniteux', '#2dd4bf', '#134e4a', { skin: '#0d9488', body: '#115e59', back: RAYS('#22d3ee') + RAYS('#a3e635'), nose: BEAK('#fbbf24'), mouth: 'none', eyes: 'n', top: tuft('#22d3ee') }),
      C4('superrare', 'Catcheur Tonnerre', '#fde047', '#7c2d12', { skin: '#d9a77f', body: '#b91c1c', bodyX: medal('#fde047'), head: 's', face: MASK('#2563eb'), eyes: 'a', mouth: 'tk' }),
      C4('superrare', 'Apicultrice Zoé', '#fef08a', '#854d0e', { skin: '#fde4c8', body: '#facc15', back: WINGS('#ffffff88'), top: ant2('#111827'), eyes: 'n', extra: BLUSH() }),
      C4('epique', 'Golem de Basalte', '#fb923c', '#431407', { skin: '#44403c', body: '#292524', head: 's', bodyX: armor('#ea580c'), face: SCAR() + stroke('M70 66 L84 80 L78 94', '#fb923c', 4), eyes: 'o', mouth: 'zz' }),
      C4('epique', 'Licorne DJ', '#f9a8d4', '#6b21a8', { skin: '#fdf4ff', body: '#7c3aed', ears: EARCAT('#fdf4ff', '#f9a8d4'), top: UNIHORN(), eyes: 'v', mouth: 'op', extra: BLUSH('#f9a8d4') }),
      C4('epique', 'Ninja Sakura', '#fbcfe8', '#831843', { skin: '#fde4c8', body: '#831843', face: BANDS(), top: FLOWER(), eyes: 'a', mouth: 'none', extra: SPARK() }),
      C4('epique', 'Requin Pirate', '#94a3b8', '#0f172a', { skin: '#64748b', body: '#1e293b', head: 't', top: SHARKF() + PIRATE('#111827'), face: PATCH(), mouth: 'zz', nose: SNOUTL('#94a3b8') }),
      C4('elite', 'Valkyrie Aube', '#fde68a', '#9a3412', { skin: '#fde4c8', body: '#b45309', back: WINGS('#fef3c7') + aura('#fde68a'), bodyX: armor('#fbbf24'), top: KNIGHT('#f59e0b') + HORN('#fff7c2', 12), eyes: 'a' }),
      C4('elite', 'Lion Impérial', '#fbbf24', '#7c2d12', { skin: '#f59e0b', body: '#7c2d12', back: aura('#fbbf24') + MANE('#b45309'), bodyX: medal('#dc2626') + armor('#fde047'), top: CROWN('#fde047'), eyes: 'g', ec: '#7c2d12', nose: NOSE('#7c2d12', 7), mouth: 'cat' }),
      C4('ultra', 'Dragon de Saphir', '#38bdf8', '#172554', { skin: '#2563eb', body: '#1e3a8a', head: 's', back: aura('#38bdf8') + BATW('#1d4ed8') + ringB('#bae6fd'), bodyX: armor('#7dd3fc'), top: HORNC('#e0f2fe') + gem('#67e8f9'), eyes: 'g', ec: '#e0f2fe', mouth: 'fg' }),
      C4('ultra', 'Sorcier Éclipse', '#a78bfa', '#0b0618', { skin: '#c4b5fd', body: '#1e1b4b', back: aura('#7c3aed') + ringB('#fde047') + cape('#2e1065'), top: STARHAT('#312e81'), eyes: 'g', ec: '#fde047', extra: BEARD('#e9d5ff') + WANDM() }),
      C4('ultra', 'Tigre Spectral', '#5eead4', '#042f2e', { skin: '#ccfbf1', body: '#0f766e', back: aura('#2dd4bf') + flames('#14b8a677', '#99f6e499'), ears: EARCAT('#ccfbf1', '#2dd4bf'), face: STRIPES('#0f766e'), eyes: 'g', ec: '#0d9488', mouth: 'fg' }),
      C4('ultra', 'Pharaonne Solaire', '#fde047', '#713f12', { skin: '#c68863', body: '#ca8a04', back: aura('#fde047') + RAYS('#fbbf24') + ringB('#22d3ee'), bodyX: medal('#1d4ed8'), top: PHARA('#facc15') + gem('#dc2626'), eyes: 'n', extra: BLUSH() }),
      C4('ultra', 'Mécha Dragon', '#f87171', '#111827', { skin: '#94a3b8', body: '#334155', head: 's', back: aura('#ef4444') + WINGS('#475569') + ringB('#f87171'), bodyX: armor('#ef4444') + medal('#22d3ee'), top: HORN('#ef4444', 14) + ant2('#ef4444'), eyes: 'v', mouth: 'st' }),
      C4('ultra', 'Mage Aurore', '#4ade80', '#052e2b', { skin: '#fde4c8', body: '#047857', back: aura('#4ade80') + ringB('#c084fc') + cape('#065f46'), top: STARHAT('#059669'), eyes: 'g', ec: '#22c55e', extra: WANDM() + BLUSH() }),
      C4('ultra', 'Loup Lunaire', '#cbd5e1', '#1e1b4b', { skin: '#e2e8f0', body: '#312e81', back: aura('#a5b4fc') + ringB('#fef9c3') + cape('#1e1b4b'), ears: EARCAT('#e2e8f0', '#818cf8'), eyes: 'g', ec: '#6366f1', mouth: 'fg', nose: NOSE('#1b1530', 7), extra: SPARK() }),
      C4('ultra', 'Démon Fluo', '#e879f9', '#14052e', { skin: '#3b0764', body: '#14052e', back: aura('#e879f9') + BATW('#a21caf') + ringB('#22d3ee'), ears: EARP('#3b0764', '#e879f9', 96), top: HORN('#22d3ee', 10), eyes: 'g', ec: '#22d3ee', mouth: 'zz' }),
      C4('ultra', 'Roi Poulpe', '#f472b6', '#500724', { skin: '#db2777', body: '#831843', head: 'w', back: aura('#f472b6') + TENT('#be185d') + ringB('#fde047'), top: CROWN('#fde047'), eyes: 't', mouth: 'op' }),
      C4('ultra', 'Chevalier Cristal', '#bae6fd', '#0c4a6e', { skin: '#e0f2fe', body: '#0369a1', back: aura('#bae6fd') + ringB('#ffffff') + cape('#0284c7'), bodyX: armor('#e0f2fe') + medal('#38bdf8'), top: KNIGHT('#7dd3fc') + gem('#ffffff'), eyes: 'g', ec: '#38bdf8' }),
      C4('legendaire', 'Phénix Pourpre', '#f0abfc', '#4a044e', { skin: '#f5d0fe', body: '#86198f', back: aura('#e879f9') + flames('#a21caf99', '#f0abfcaa') + WINGS('#c026d3') + ringB('#fde047'), bodyX: armor('#fbbf24') + medal('#e879f9'), top: CROWN('#fde047'), eyes: 'g', ec: '#a21caf' }),
      C4('legendaire', 'Titan des Orages', '#60a5fa', '#0a1030', { skin: '#bfdbfe', body: '#1e3a8a', head: 's', back: aura('#60a5fa') + ringB('#fde047') + cape('#172554') + RAYS('#fef08a'), bodyX: armor('#fde047') + medal('#38bdf8'), top: HORNC('#fde047') + CROWN('#fbbf24'), eyes: 'g', ec: '#fde047', extra: BEARD('#e0f2fe') }),
      C4('legendaire', 'Kitsune Lunaire', '#fed7aa', '#7c2d12', { skin: '#fff7ed', body: '#ea580c', back: aura('#fdba74') + flames('#f9731677', '#fed7aa99') + RAYS('#ffffff') + ringB('#f43f5e'), ears: EARCAT('#fff7ed', '#f97316'), top: FLOWER() + CROWN('#fde047'), eyes: 'g', ec: '#ea580c', mouth: 'cat', extra: BLUSH('#fb7185aa') }),
      C4('legendaire', 'Hydre Émeraude', '#86efac', '#022c22', { skin: '#16a34a', body: '#064e3b', head: 's', back: aura('#4ade80') + TENT('#15803d') + BATW('#14532d') + ringB('#fde047'), bodyX: armor('#fbbf24') + medal('#4ade80'), ears: FINS('#86efac'), top: HORN('#fde68a', 14) + CROWN('#fbbf24'), eyes: 't', mouth: 'zz' }),
      C4('legendaire', 'Reine Nébuleuse', '#c084fc', '#0f0524', { skin: '#ede9fe', body: '#5b21b6', back: aura('#a855f7') + WINGS('#7c3aed') + ringB('#f9a8d4') + cape('#2e1065'), bodyX: medal('#f9a8d4'), top: HALO() + CROWN('#f9a8d4'), eyes: 'g', ec: '#c026d3', extra: gem('#22d3ee') + SPARK() }),
      C4('legendaire', 'Shogun Écarlate', '#f87171', '#1c0505', { skin: '#f4c9a0', body: '#7f1d1d', back: aura('#ef4444') + flames('#991b1b99', '#f8717199') + cape('#450a0a') + ringB('#fde047'), bodyX: armor('#111827') + medal('#fde047'), top: HORNC('#fde047') + KNIGHT('#b91c1c'), eyes: 'g', ec: '#fde047', extra: MUST('#111827') }),
      C4('legendaire', 'Roi des Glaces', '#e0f2fe', '#082f49', { skin: '#e0f2fe', body: '#0e7490', back: aura('#a5f3fc') + WINGS('#bae6fd') + ringB('#ffffff') + cape('#155e75'), bodyX: armor('#ffffff') + medal('#38bdf8'), top: CROWN('#a5f3fc') + HALO(), eyes: 'g', ec: '#0284c7', extra: BEARD('#ffffff') + MUST('#e0f2fe') }),
      C4('legendaire', 'Anubis Éternel', '#fbbf24', '#0a0a0a', { skin: '#18181b', body: '#09090b', back: aura('#fbbf24') + WINGS('#ca8a04') + ringB('#22d3ee'), bodyX: armor('#fbbf24') + medal('#22d3ee'), ears: EARBIG('#18181b', '#fbbf24'), top: PHARA('#a16207'), eyes: 'g', ec: '#fde047', mouth: 'none', nose: SNOUTL('#27272a') }),
      C4('legendaire', 'Ange de Titane', '#67e8f9', '#0f172a', { skin: '#e2e8f0', body: '#64748b', head: 's', back: aura('#22d3ee') + WINGS('#cbd5e1') + '<g transform="translate(0 46) scale(1 .8)">' + WINGS('#67e8f9') + '</g>' + ringB('#fde047'), bodyX: armor('#22d3ee') + medal('#fde047'), top: HALO() + ant2('#22d3ee'), eyes: 'v', mouth: 'sm' }),
      C4('legendaire', 'Sultan des Sables', '#fdba74', '#431407', { skin: '#a16207', body: '#9a3412', back: aura('#fb923c') + RAYS('#fde047') + ringB('#2dd4bf') + cape('#7c2d12'), bodyX: medal('#2dd4bf'), top: BAND('#fef3c7') + CROWN('#fde047') + gem('#2dd4bf'), eyes: 'g', ec: '#2dd4bf', extra: BEARD('#1c1917') + MUST('#1c1917') }),
      C4('legendaire', 'Papillon Royal', '#f9a8d4', '#3b0764', { skin: '#fde4f3', body: '#a21caf', back: aura('#f472b6') + WINGS('#22d3ee') + '<g transform="translate(0 60) scale(1 .75)">' + WINGS('#f472b6') + '</g>' + ringB('#fde047'), top: ant2('#fde047') + CROWN('#fbbf24'), eyes: 'g', ec: '#db2777', extra: BLUSH() }),
      C4('legendaire', 'Capitaine Abysses', '#2dd4bf', '#031b1a', { skin: '#99f6e4', body: '#134e4a', back: aura('#14b8a6') + TENT('#0f766e') + cape('#042f2e') + ringB('#fde047'), bodyX: armor('#fbbf24') + medal('#2dd4bf'), top: PIRATE('#042f2e') + gem('#fde047'), face: PATCH(), eyes: 'n', extra: BEARD('#0f766e') }),
      C4('legendaire', 'Dame Foudre', '#fef08a', '#1e1b4b', { skin: '#fef9c3', body: '#4338ca', back: aura('#fde047') + RAYS('#38bdf8') + WINGS('#fde04799') + ringB('#38bdf8'), bodyX: medal('#fde047'), top: bun('#facc15') + CROWN('#38bdf8'), eyes: 'g', ec: '#2563eb', extra: SPARK() + BLUSH() }),
      C4('mega', 'Dieu Solaire', '#fff7c2', '#b45309', { skin: '#fde68a', body: '#f59e0b', back: sun('#fde047') + halo2('#fbbf24', '#ffffff') + WINGS('#fff7c2') + flames('#f9731699', '#fde047cc'), bodyX: armor('#ffffff') + medal('#ef4444'), top: HALO() + CROWN('#fbbf24'), eyes: 'g', ec: '#ea580c', extra: eyes3('#ef4444') + BEARD('#fff7c2') + sparks('#ffffff') }),
      C4('mega', 'Dragon Cosmique', '#c084fc', '#05010f', { skin: '#4c1d95', body: '#1e1b4b', head: 's', back: sun('#7c3aed') + halo2('#22d3ee', '#f0abfc') + BATW('#a855f7') + TENT('#6366f1'), bodyX: armor('#22d3ee') + medal('#fde047'), ears: EARP('#4c1d95', '#22d3ee', 96), top: HORNC('#22d3ee') + HORN('#f0abfc', 14) + CROWN('#fde047'), eyes: 'g', ec: '#22d3ee', mouth: 'zz', extra: sparks('#a5f3fc') }),
      C4('mega', 'Phénix Originel', '#fb7185', '#2a0505', { skin: '#fdba74', body: '#dc2626', back: sun('#f97316') + halo2('#ef4444', '#fde047') + flames('#dc2626cc', '#fde047dd') + WINGS('#ef4444') + '<g transform="translate(0 50) scale(1 .78)">' + WINGS('#fbbf24') + '</g>', bodyX: armor('#fde047') + medal('#ffffff'), top: tuft('#fde047') + CROWN('#fbbf24'), nose: BEAK('#fde047'), mouth: 'none', eyes: 'g', ec: '#ffffff', extra: sparks('#fde047') }),
      C4('mega', 'Empereur du Néant', '#a855f7', '#000000', { skin: '#09090b', body: '#000000', back: sun('#581c87') + halo2('#a855f7', '#ef4444') + cape('#3b0764') + BATW('#581c87') + TENT('#7e22ce'), bodyX: armor('#a855f7') + medal('#ef4444'), top: HORNC('#ef4444') + CROWN('#a855f7') + gem('#ef4444'), eyes: 'g', ec: '#ef4444', mouth: 'fg', extra: sparks('#f0abfc') }),
      C4('mega', 'Déesse Aurore', '#a7f3d0', '#312e81', { skin: '#fdf2f8', body: '#0d9488', back: sun('#4ade80') + halo2('#22d3ee', '#f9a8d4') + WINGS('#a7f3d0') + '<g transform="translate(0 46) scale(1 .8)">' + WINGS('#c4b5fd') + '</g>', bodyX: medal('#f9a8d4'), top: P('M52 84 Q42 28 100 24 Q158 28 148 84 Q132 50 100 60 Q68 50 52 84Z', '#2dd4bf') + HALO() + CROWN('#f9a8d4') + FLOWER(), eyes: 'g', ec: '#0d9488', extra: gem('#a78bfa') + BLUSH() + sparks('#ffffff') }),
      C4('mega', 'Léviathan Primordial', '#22d3ee', '#01070d', { skin: '#0891b2', body: '#083344', head: 'w', back: sun('#0e7490') + halo2('#22d3ee', '#a3e635') + TENT('#06b6d4') + WINGS('#155e75') + BATW('#0e7490'), bodyX: armor('#67e8f9') + medal('#fde047'), ears: FINS('#a5f3fc'), top: SHARKF() + HORNC('#fde68a') + CROWN('#fbbf24'), eyes: 'g', ec: '#a3e635', mouth: 'zz', nose: SNOUTL('#22d3ee', '#020617'), extra: sparks('#a5f3fc') }),
      C4('mega', 'Séraphin Absolu', '#ffffff', '#1d4ed8', { skin: '#fff7ed', body: '#ffffff', back: sun('#bae6fd') + halo2('#ffffff', '#fde047') + WINGS('#ffffff') + '<g transform="translate(0 46) scale(1 .8)">' + WINGS('#fde68a') + '</g><g transform="translate(0 -34) scale(1 .82)">' + WINGS('#e0f2fe') + '</g>', bodyX: armor('#fde047') + medal('#38bdf8'), top: HALO() + CROWN('#fde047') + gem('#38bdf8'), eyes: 'g', ec: '#38bdf8', extra: sparks('#fde047') }),
      C4('mega', 'Titan de Magma', '#f97316', '#100500', { skin: '#1c1917', body: '#0c0a09', head: 's', back: sun('#ea580c') + halo2('#f97316', '#fde047') + flames('#b91c1ccc', '#fb923cdd') + BATW('#7c2d12'), bodyX: armor('#f97316') + medal('#fde047'), top: HORNC('#fb923c') + HORN('#fde047', 16), eyes: 'o', mouth: 'zz', face: stroke('M70 62 L86 80 L76 96 M136 66 L122 86 L134 100 M92 56 L100 70', '#fde047', 4.5), extra: sparks('#fb923c') }),
      C4('mega', 'Panda Divin', '#bef264', '#14532d', { skin: '#ffffff', body: '#18181b', back: sun('#84cc16') + halo2('#bef264', '#fde047') + cape('#b91c1c') + RAYS('#fde047'), bodyX: armor('#fbbf24') + medal('#22c55e'), ears: EARR('#18181b', '#3f3f46', 60, 18), face: SPOTS('#18181b') + '<ellipse cx="128" cy="86" rx="12" ry="14" fill="#18181b"/>', top: HALO() + CROWN('#fde047'), eyes: 'g', ec: '#bef264', nose: NOSE('#18181b', 8), extra: sparks('#ecfccb') }),
      C4('mega', 'Tripoteur Suprême', '#f0abfc', '#1a0533', { skin: '#fcd9b6', body: '#6d28d9', back: sun('#e879f9') + halo2('#22d3ee', '#fde047') + cape('#4c1d95') + WINGS('#f0abfc'), bodyX: armor('#fde047') + medal('#e879f9'), top: STARHAT('#7c3aed') + HALO(), eyes: 'v', mouth: 'big', extra: MUST('#fde047') + sparks('#ffffff') })
    ];
    N4.forEach((d) => list.push({ n: 13 + list.length, name: d[1], rar: d[0], a: d[2], b: d[3], hair: d[3], svg: '<svg class="chr' + (d[0] === 'mega' ? ' cmega' : '') + '" viewBox="0 16 200 280" overflow="visible">' + mk(d[4]) + '</svg>' }));
    /* v1.8 : 150 personnages de plus. Une ligne = nom|famille|peau|tenue|yeux|bouche ; le décor grandit avec la rareté. */
    const K = {
      chat: (s) => ({ ears: EARCAT(s, '#f9a8d4'), extra: WHISK(), nose: NOSE('#be185d', 5) }),
      chien: (s, b) => ({ ears: EARR(b, s, 70, 17), nose: NOSE('#1b1530', 8) }),
      lapin: (s) => ({ ears: P('M66 60 Q44 -8 74 -4 Q94 14 90 56Z', s) + P('M134 60 Q156 -8 126 -4 Q106 14 110 56Z', s), nose: NOSE('#f472b6', 5) }),
      ours: (s) => ({ ears: EARR(s, '#fde4c8', 60, 17), nose: NOSE('#3b2413', 8) }),
      renard: (s) => ({ ears: EARP(s, '#fff1e6'), nose: NOSE('#1b1530', 6), extra: WHISK() }),
      souris: (s) => ({ ears: EARR(s, '#f9a8d4', 56, 22), nose: NOSE('#f472b6', 5), extra: WHISK() }),
      cochon: () => ({ nose: SNOUT('#fb7185'), ears: EARCAT('#fb7185', '#fecdd3') }),
      grenouille: (s) => ({ head: 'w', ears: EARR(s, '#ffffff', 58, 18), extra: BLUSH() }),
      oiseau: () => ({ nose: BEAK('#fbbf24'), mouth: 'none' }),
      poisson: (s) => ({ ears: FINS(s), top: SHARKF() }),
      pieuvre: (s) => ({ top: TENT(s), extra: BLUSH() }),
      insecte: () => ({ top: ant2('#1f2937'), back: WINGS('#e0f2fe99') }),
      fruit: () => ({ top: STEM(), extra: BLUSH() }),
      legume: () => ({ head: 't', top: LEAF('#22c55e') }),
      plante: () => ({ head: 't', top: FLOWER(), extra: dots('#14532d55') }),
      gateau: () => ({ head: 's', top: tuft('#fff1f2'), extra: dots('#f43f5e') }),
      robot: () => ({ head: 's', top: ANT('#22d3ee'), ears: EARR('#64748b', '#22d3ee', 94, 22) }),
      alien: (s) => ({ head: 'w', top: ant2(s), extra: BLUSH('#ffffff55') }),
      fantome: () => ({ head: 't', extra: BLUSH('#a5b4fc88') }),
      demon: () => ({ top: HORN('#2a0710', 8), ears: BATW('#450a0a') }),
      ange: () => ({ top: HALO(), back: WINGS('#ffffffcc') }),
      dragon: (s) => ({ top: HORNC('#fde68a'), ears: FINS(s), nose: SNOUTL(s, '#1b1530') }),
      chef: () => ({ top: chef(), extra: MUST('#3f2a14') }),
      pirate: () => ({ top: PIRATE('#111827'), face: PATCH() }),
      cowboy: () => ({ top: COWBOY('#92582a') }),
      sorcier: (s, b) => ({ top: WITCH(b) }),
      mage: (s, b) => ({ top: STARHAT(b), extra: BEARD('#e2e8f0') }),
      chevalier: () => ({ top: KNIGHT('#94a3b8') }),
      viking: () => ({ top: VIKING('#9ca3af'), extra: BEARD('#d97706') }),
      ninja: (s, b) => ({ face: MASK(b), top: BAND('#111827') }),
      pharaon: () => ({ top: PHARA('#fbbf24') }),
      pompier: () => ({ top: FIREHELM('#dc2626') }),
      police: () => ({ top: POLICE('#1e3a8a') }),
      mousquetaire: (s, b) => ({ top: MUSK(b), extra: MUST('#3f2a14') }),
      chic: () => ({ top: TOPHAT('#111827'), extra: MUST('#1f2937') }),
      punk: () => ({ top: PUNK() }),
      sport: (s, b) => ({ top: cap(b) }),
      chignon: () => ({ top: bun('#6b3f1d') }),
      coiffe: (s, b) => ({ top: HAIRV(b) }),
      yeti: (s) => ({ head: 'w', top: FUR(s) }),
      singe: (s) => ({ ears: EARR(s, '#fde4c8', 94, 20), nose: NOSE('#3b2413', 5) }),
      tigre: (s) => ({ ears: EARCAT(s, '#fff'), face: STRIPES('#1b1530'), extra: WHISK() }),
      lion: (s) => ({ back: MANE('#b45309'), ears: EARR(s, '#fde4c8', 62, 13), nose: NOSE('#3b2413', 7) }),
      elephant: (s) => ({ ears: EARBIG(s, '#f9a8d4'), nose: TRUNK(s), mouth: 'none' }),
      licorne: (s) => ({ ears: EARCAT(s, '#f9a8d4'), top: UNIHORN() }),
      cerf: (s) => ({ ears: EARP(s, '#fde4c8'), top: ANTLER('#92582a'), nose: NOSE('#3b2413', 7) }),
      lutin: () => ({ top: ELFHAT('#16a34a', '#ef4444') }),
      noel: () => ({ top: SANTAHAT('#dc2626'), extra: BEARD('#ffffff') }),
      astro: () => ({ top: GLOBE() }),
      vampire: () => ({ top: HAIRV('#111827'), mouth: 'fg', back: BATW('#3b0764') }),
      zombie: () => ({ face: STITCH(), extra: WARTS() }),
      momie: () => ({ face: BANDS() })
    };
    const N18 = {
      commun: 'Léo le Livreur|sport|#f4c9a0|#f97316|n|sm;Nina Lunettes|chignon|#fcd9b6|#0ea5e9|c|sm;Chat Tigrou|chat|#fb923c|#9a3412|n|cat;Toutou Gaston|chien|#d6a05c|#7c4a1e|n|op;Lapin Pompon|lapin|#f1f5f9|#94a3b8|d|sm;Ourson Noisette|ours|#b07a4a|#7c4a1e|n|sm;Souris Chipie|souris|#cbd5e1|#64748b|n|sm;Cochon Rosette|cochon|#fda4af|#e11d48|n|sm;Rainette Lili|grenouille|#4ade80|#166534|n|big;Moineau Pipo|oiseau|#c8a27a|#7c5a3a|n|none;Pomme Rouge|fruit|#ef4444|#7f1d1d|n|sm;Carotte Gigi|legume|#fb923c|#c2410c|n|op;Kevin Casquette|sport|#e8b98a|#16a34a|n|sm;Mamie Rose|chignon|#fde4c8|#db2777|c|sm;Poisson Rouge|poisson|#fb923c|#ea580c|n|O;Singe Coco|singe|#a97142|#6b4423|n|big;Poulette Cocotte|oiseau|#fef3c7|#dc2626|n|none;Marius Moustache|chef|#f4c9a0|#e5e7eb|n|sm;Emma Couettes|coiffe|#fcd9b6|#7c3aed|n|sm;Bob Pépère|chic|#e8b98a|#475569|t|sm',
      peucommun: 'Livreuse Pizza|sport|#e8b98a|#dc2626|n|op;Chat Siamois|chat|#e7d3b5|#44403c|d|cat;Berger Rex|chien|#c08040|#292524|n|tk;Lapine Fraise|lapin|#fecdd3|#e11d48|d|sm;Ours Polaire|ours|#f8fafc|#38bdf8|n|sm;Renardeau Zou|renard|#fb923c|#c2410c|d|sm;Abeille Maya|insecte|#fde047|#1f2937|n|sm;Citron Pressé|fruit|#fde047|#65a30d|x|zz;Poireau Paul|legume|#d9f99d|#4d7c0f|t|sm;Donut Dora|gateau|#f9a8d4|#9d174d|d|big;Boxeur Tony|punk|#d9a77f|#b91c1c|a|tk;Policière Lina|police|#fcd9b6|#1d4ed8|n|sm;Cowboy Billy|cowboy|#e8b98a|#a16207|n|sm;Mouette Rieuse|oiseau|#f8fafc|#0284c7|s|none;Petit Alien|alien|#86efac|#15803d|n|op;Fantôme Timide|fantome|#f1f5f9|#c7d2fe|d|O;Lutin Farceur|lutin|#fde4c8|#15803d|v|big;Crevette Rose|poisson|#fda4af|#fb7185|d|sm;Biscotte|gateau|#d6a05c|#92400e|c|sm;Skateuse Jade|coiffe|#e8b98a|#059669|s|tk',
      rare: 'Chef Sakura|chef|#fcd9b6|#be123c|c|sm;Pingouin Marin|oiseau|#1e293b|#0369a1|n|none;Raton Cambrioleur|ninja|#a8a29e|#292524|s|tk;Mécano Rita|sport|#d9a77f|#1d4ed8|a|sm;Cerf Brindille|cerf|#c08a5a|#4d7c0f|d|sm;Pieuvre Rosie|pieuvre|#f472b6|#9d174d|n|op;Pompier Karim|pompier|#c98f66|#991b1b|n|sm;Magicienne Iris|sorcier|#fcd9b6|#6d28d9|v|sm;Momie Rigolote|momie|#e7dcc0|#a8a29e|n|big;Éléphant Pachou|elephant|#94a3b8|#475569|d|none',
      superrare: 'Capitaine Nemo|pirate|#e8b98a|#1e3a8a|n|tk;Ninja Bambou|ninja|#fcd9b6|#14532d|a|none;Vampirette Luna|vampire|#e9d5ff|#6b21a8|g|fg;Zombie Skateur|zombie|#a3e635|#365314|x|zz;Robot Barman|robot|#cbd5e1|#334155|v|zz;Lion Danseur|lion|#fbbf24|#b45309|s|big;Mousquetaire Aria|mousquetaire|#fcd9b6|#be185d|n|sm;Astro Pierrot|astro|#f4c9a0|#e5e7eb|n|op;Tigresse Maki|tigre|#fb923c|#7c2d12|a|fg;Viking Astrid|viking|#fcd9b6|#7f1d1d|a|op',
      epique: 'Chevalier Ambre|chevalier|#fcd9b6|#d97706|a|tk;Sorcière Ortie|sorcier|#86efac|#3b0764|v|fg;Dragonnet Rubis|dragon|#ef4444|#7f1d1d|n|fg;Pharaon Doré|pharaon|#d9a77f|#1d4ed8|n|sm;Samouraï Érable|ninja|#e8b98a|#b91c1c|a|tk;Yéti Rockeur|yeti|#bae6fd|#1e40af|s|big;Cyber Chat|chat|#334155|#0891b2|g|cat;Mage Brume|mage|#e2e8f0|#64748b|d|none;Démonette Pixie|demon|#f472b6|#701a75|v|fg;Alien Chasseur|alien|#2dd4bf|#134e4a|a|zz',
      elite: 'Garde Céleste|chevalier|#fde4c8|#0ea5e9|n|sm;Reine Frelon|insecte|#facc15|#111827|a|fg;Loup d\'Argent|renard|#cbd5e1|#334155|a|fg;Chasseuse de Comètes|astro|#c98f66|#7c3aed|g|sm;Dragon d\'Ambre|dragon|#f59e0b|#78350f|g|fg;Shinobi Azur|ninja|#7dd3fc|#0c4a6e|g|none;Comtesse Pourpre|vampire|#f5d0fe|#86198f|g|fg;Jarl Tempête|viking|#e8b98a|#1e3a8a|a|op;Kitsune Rouge|renard|#ef4444|#450a0a|g|sm;Druide Cerf|cerf|#a97142|#14532d|d|sm;Oracle des Mers|poisson|#22d3ee|#155e75|d|sm;Corsaire Écarlate|pirate|#d9a77f|#991b1b|s|tk;Golem de Jade|robot|#34d399|#065f46|o|zz;Faucheur Menthe|fantome|#a7f3d0|#022c22|o|zz;Ange Cuivre|ange|#fbcfa0|#b45309|n|sm;Diable au Smoking|demon|#fb7185|#111827|s|tk;Tigre Boréal|tigre|#a5f3fc|#1e3a8a|g|fg;Panthère Nuit|chat|#1e1b4b|#4c1d95|g|fg;Mage Corail|mage|#fda4af|#be123c|n|none;Shérif Spectral|cowboy|#e0e7ff|#4338ca|o|sm;Sultane Jasmine|pharaon|#c98f66|#7e22ce|d|sm;Orque Royale|poisson|#1f2937|#0369a1|a|fg;Elfe des Cimes|lutin|#d9f99d|#166534|s|sm;Lionne Aurore|lion|#fde68a|#db2777|a|fg;Mécha Panda|robot|#f8fafc|#111827|g|zz;Hydre Câline|pieuvre|#4ade80|#14532d|d|big;Sorcier Cendre|sorcier|#a8a29e|#1c1917|o|zz;Chevalière Opale|chevalier|#f5d0fe|#0891b2|a|sm;Phénix Cadet|oiseau|#f97316|#9f1239|g|none;Seigneur Cactus|plante|#16a34a|#713f12|a|tk',
      ultra: 'Empereur des Abysses|pieuvre|#0891b2|#082f49|g|zz;Licorne Comète|licorne|#f0abfc|#4c1d95|d|sm;Roi Yéti Cosmique|yeti|#c7d2fe|#312e81|g|op;Valkyrie Solaire|viking|#fde4c8|#d97706|g|sm;Mécha Samouraï|robot|#ef4444|#18181b|v|zz;Dragon Opaline|dragon|#a5f3fc|#6d28d9|g|fg;Pharaon des Ombres|pharaon|#6366f1|#0f0a1f|o|zz;Archimage Prisme|mage|#e9d5ff|#7e22ce|g|none;Prince Vampire|vampire|#e2e8f0|#7f1d1d|g|fg;Gardien des Forêts|cerf|#65a30d|#1a2e05|o|sm',
      legendaire: 'Titan des Glaces|yeti|#e0f2fe|#0c4a6e|g|op;Reine des Dragons|dragon|#f43f5e|#4c0519|g|fg;Astre Vivant|alien|#fde047|#b45309|g|big;Grand Kraken Doré|pieuvre|#fbbf24|#713f12|g|zz;Archange Aurore|ange|#fff7ed|#7c3aed|g|sm;Seigneur des Foudres|mage|#7dd3fc|#1e3a8a|g|none;Impératrice Jade|pharaon|#6ee7b7|#064e3b|g|sm;Lion Céleste|lion|#fef08a|#1d4ed8|g|fg;Roi Démon Obsidienne|demon|#7f1d1d|#09090b|o|zz;Phénix Saphir|oiseau|#38bdf8|#172554|g|none;Paladin Éternel|chevalier|#fde4c8|#ca8a04|g|sm;Shogun Dragon|ninja|#fca5a5|#450a0a|g|none;Licorne Astrale|licorne|#e0e7ff|#4338ca|g|sm;Mécha Colosse|robot|#fde047|#1e293b|g|zz;Sorcière Éclipse|sorcier|#c4b5fd|#1e1b4b|g|fg;Tigre Divin|tigre|#fef3c7|#b91c1c|g|fg;Amiral Fantôme|pirate|#a5f3fc|#083344|o|zz;Cerf Primordial|cerf|#bbf7d0|#065f46|g|sm;Jarl des Aurores|viking|#bae6fd|#5b21b6|g|op;Comte Néant|vampire|#a78bfa|#030712|g|fg',
      mega: 'Dieu Dragon Suprême|dragon|#fde047|#7f1d1d|g|fg;Déesse des Galaxies|ange|#f5d0fe|#2e1065|g|sm;Empereur Phénix|oiseau|#fb923c|#450a0a|g|none;Titan du Chaos|demon|#9f1239|#030712|o|zz;Léviathan Céleste|pieuvre|#22d3ee|#0c1e4a|g|zz;Roi Lion Solaire|lion|#fef08a|#9a3412|g|fg;Archimage Infini|mage|#c4b5fd|#1e1b4b|g|none;Mécha Dieu Omega|robot|#e2e8f0|#7f1d1d|g|zz;Reine Licorne Éternelle|licorne|#fdf4ff|#be185d|g|sm;Kitsune aux Neuf Flammes|renard|#fff7ed|#ea580c|g|fg;Seigneur des Étoiles|astro|#fde4c8|#312e81|g|sm;Pharaon Immortel|pharaon|#fbbf24|#064e3b|g|sm;Chevalier de l\'Aube Divine|chevalier|#fff7c2|#2563eb|g|sm;Yéti Ancestral|yeti|#ffffff|#0e7490|g|op;Shogun Céleste|ninja|#e0f2fe|#4c1d95|g|none;Faucheuse Cosmique|fantome|#ddd6fe|#14052e|o|zz;Gardien du Temps|cerf|#fde68a|#134e4a|g|sm;Vampire Originel|vampire|#fecdd3|#450a0a|g|fg;Odin Tempête|viking|#e8b98a|#082f49|g|op;Tigre des Univers|tigre|#f0abfc|#0f172a|g|fg'
    };
    const GOLD = ['#fde047', '#22d3ee', '#f0abfc', '#4ade80', '#fb7185', '#fbbf24', '#a5b4fc'];
    const decor = (rar, i, o, b) => {
      const c = GOLD[i % GOLD.length], d = GOLD[(i + 3) % GOLD.length];
      const add2 = (k, v) => { o[k] = (o[k] || '') + v; }, under = (v) => { o.back = v + (o.back || ''); }, wear = (v) => { o.bodyX = (o.bodyX || '') + v; };
      if (rar === 'peucommun') wear([SCARF(c), COLLAR('#ffffffcc')][i % 2]);
      if (rar === 'rare') wear([SCARF(c), COLLAR(c), medal(c)][i % 3]);
      if (rar === 'superrare') wear(COLLAR('#ffffffcc') + medal(c));
      if (rar === 'epique') { under(i % 2 ? flames(c + '77', d + '99') : cape(d)); wear(medal(c)); }
      if (rar === 'elite') { under([ringB(c) + cape(b), aura(c), cape(d) + ringB(c)][i % 3]); wear(i % 2 ? armor(c) : medal(c)); }
      if (rar === 'ultra') { under(ringB(c) + WINGS(d + 'cc')); wear(armor(c) + medal(d)); add2('extra', stars('#ffffff')); }
      if (rar === 'legendaire') { under((i % 2 ? sun(c) : aura(c) + ringB(d)) + cape(b)); wear(armor(d) + medal(c)); add2('extra', sparks('#ffffff')); }
      if (rar === 'mega') { under(sun(c) + halo2(d, c) + (i % 3 === 0 ? flames(c + 'cc', d + 'dd') : i % 3 === 1 ? WINGS(c) : RAYS(d)) + cape(b)); wear(armor(c) + medal(d)); add2('top', i % 2 ? CROWN('#fde047') : HALO()); add2('extra', sparks(c)); }
    };
    Object.keys(N18).forEach((rar) => N18[rar].split(';').forEach((row, i) => {
      const [name, fam, skin, body, eyes, mouth] = row.split('|');
      const o = Object.assign({ skin: skin, body: body, eyes: eyes, mouth: mouth, ec: GOLD[(i + 1) % GOLD.length] }, K[fam](skin, body));
      decor(rar, i, o, body);
      list.push({ n: 13 + list.length, name: name, rar: rar, a: skin, b: body, hair: body, svg: '<svg class="chr' + (rar === 'mega' ? ' cmega' : '') + '" viewBox="0 16 200 280" overflow="visible">' + mk(o) + '</svg>' });
    }));
  }
  window.XCHARS = list;
  window.avatarName = (n) => { const c = list[n - 13]; return c ? c.name : (window.CARDS[n - 1] || {}).name; };
})();
