/* v64 : cosmétiques de la boutique — auras, cadres, danses de victoire et compagnons. Tout est dessiné par le code, rien ne change les règles ni les cartes. */
(function () {
  const U = 'ultra', L = 'legendaire';
  const mk = (kind, pre, price, rows) => rows.map((r, i) => ({ id: pre + String(i + 1).padStart(2, '0'), kind, name: r[0], rar: r[1], style: r[2], c: r[3], price: price[r[1] === L ? 1 : 0] }));

  /* ── Auras : [nom, rareté, forme, couleurs] ── */
  const AURAS = mk('aura', 'au', [900, 1800], [
    ['Halo doré', U, 'halo', ['#fde047', '#f59e0b']], ['Halo lagon', U, 'halo', ['#67e8f9', '#0ea5e9']], ['Halo rose', U, 'halo', ['#f9a8d4', '#db2777']],
    ['Rayons du soleil', U, 'rays', ['#fde047', '#fb923c']], ['Rayons néon', U, 'rays', ['#e879f9', '#22d3ee']], ['Rayons forêt', U, 'rays', ['#a3e635', '#16a34a']],
    ['Orbite de lunes', U, 'orbit', ['#e2e8f0', '#818cf8']], ['Orbite de braises', U, 'orbit', ['#fdba74', '#ef4444']], ['Orbite de bulles', U, 'orbit', ['#bae6fd', '#2dd4bf']],
    ['Ondes violettes', U, 'waves', ['#c084fc', '#7c3aed']], ['Ondes marines', U, 'waves', ['#22d3ee', '#2563eb']], ['Ondes toxiques', U, 'waves', ['#bef264', '#65a30d']],
    ['Flammes rouges', U, 'flames', ['#fde047', '#ef4444']], ['Flammes bleues', U, 'flames', ['#e0f2fe', '#3b82f6']], ['Flammes fantômes', U, 'flames', ['#d1fae5', '#10b981']],
    ['Pluie d\'étoiles', U, 'stars', ['#fef08a', '#ffffff']], ['Poussière de fée', U, 'stars', ['#f9a8d4', '#a5f3fc']], ['Cristaux de givre', U, 'stars', ['#e0f2fe', '#7dd3fc']],
    ['Colère du dragon', L, 'flames rays', ['#fde047', '#dc2626']], ['Couronne céleste', L, 'rays stars', ['#fff7c2', '#fbbf24']], ['Galaxie vivante', L, 'orbit stars', ['#c084fc', '#22d3ee']],
    ['Abysse royal', L, 'waves orbit', ['#22d3ee', '#6366f1']], ['Phénix éternel', L, 'flames stars', ['#fb923c', '#f472b6']], ['Aurore boréale', L, 'rays waves', ['#4ade80', '#a78bfa']],
    ['Foudre divine', L, 'bolts rays', ['#fef08a', '#38bdf8']], ['Néant', L, 'bolts orbit', ['#f0abfc', '#581c87']]
  ]);
  /* ── Cadres : [nom, rareté, forme, 3 couleurs, ornement] ── */
  const FRAMES = mk('frame', 'f', [700, 1500], [
    ['Rubis', U, 'solid', ['#fecaca', '#dc2626', '#7f1d1d']], ['Saphir', U, 'solid', ['#bfdbfe', '#2563eb', '#172554']], ['Émeraude', U, 'solid', ['#bbf7d0', '#16a34a', '#052e16']],
    ['Améthyste', U, 'solid', ['#e9d5ff', '#9333ea', '#3b0764']], ['Or rose', U, 'double', ['#ffe4e6', '#fda4af', '#be123c']], ['Obsidienne', U, 'double', ['#94a3b8', '#1e293b', '#e879f9']],
    ['Bonbon', U, 'dash', ['#f9a8d4', '#ffffff', '#38bdf8']], ['Abeille', U, 'dash', ['#fde047', '#111827', '#fde047']], ['Zèbre néon', U, 'dash', ['#22d3ee', '#0f172a', '#f0abfc']],
    ['Lave', U, 'glow', ['#fde047', '#ea580c', '#450a0a']], ['Banquise', U, 'glow', ['#ffffff', '#7dd3fc', '#0369a1']], ['Poison', U, 'glow', ['#d9f99d', '#65a30d', '#1a2e05']],
    ['Perles', U, 'gems', ['#ffffff', '#e2e8f0', '#94a3b8']], ['Trésor pirate', U, 'gems', ['#fde68a', '#b45309', '#451a03']], ['Circuit', U, 'gems', ['#67e8f9', '#0f766e', '#022c22']],
    ['Feu follet', U, 'flame', ['#fde047', '#f97316', '#dc2626']], ['Flamme azur', U, 'flame', ['#e0f2fe', '#38bdf8', '#1d4ed8']], ['Soleil couchant', U, 'solid', ['#fde047', '#f43f5e', '#7c3aed']],
    ['Roi dragon', L, 'flame gems', ['#fde047', '#ef4444', '#7f1d1d'], '🐉'], ['Couronne impériale', L, 'double gems', ['#fff7c2', '#f59e0b', '#7c2d12'], '👑'], ['Éclat divin', L, 'glow gems', ['#ffffff', '#fde047', '#38bdf8'], '✨'],
    ['Reine des glaces', L, 'glow double', ['#ffffff', '#a5f3fc', '#6366f1'], '❄️'], ['Cosmos', L, 'gems glow', ['#f0abfc', '#6366f1', '#22d3ee'], '🪐'], ['Pastèque royale', L, 'dash gems', ['#f43f5e', '#16a34a', '#fde047'], '🍉'],
    ['Foudre', L, 'flame double', ['#fef9c3', '#facc15', '#1d4ed8'], '⚡'], ['Fleur sacrée', L, 'double glow', ['#fce7f3', '#f472b6', '#4ade80'], '🌸']
  ]);
  /* ── Danses de victoire ── */
  const DANCES = mk('dance', 'dn', [900, 1800], [
    ['Saut de joie', U, 'jump', []], ['La toupie', U, 'spin', []], ['Le twist', U, 'twist', []], ['Moonwalk', U, 'moon', []], ['Le robot', U, 'robot', []], ['La vague', U, 'wave', []],
    ['Kangourou', U, 'kanga', []], ['Pingouin', U, 'penguin', []], ['Samba', U, 'samba', []], ['Le métronome', U, 'metro', []], ['Gelée folle', U, 'jelly', []], ['Le crabe', U, 'crab', []], ['Hochement rock', U, 'rock', []], ['Petit train', U, 'train', []],
    ['Salto doré', L, 'salto', ['✨', '⭐']], ['Tornade', L, 'tornado', ['🌪️', '💨']], ['Décollage fusée', L, 'rocket', ['🔥', '🚀']], ['Roi de la piste', L, 'disco', ['🎵', '🪩']], ['Breakdance', L, 'break', ['⚡', '🎶']], ['Géant triomphant', L, 'giant', ['👑', '🎉']]
  ]);

  /* v1.7 : rares volontairement nuls, nouveaux légendaires, méga légendaires et écritures du nom. Les nouveaux numéros sont ajoutés à la suite. */
  const R = 'rare', M = 'mega';
  const add = (list, kind, pre, prices, rows) => rows.forEach((r) => list.push({ id: pre + String(list.length + 1).padStart(2, '0'), kind, name: r[0], rar: r[1], style: r[2], c: r[3], orn: r[4], price: prices[r[1]] }));
  add(AURAS, 'aura', 'au', { rare: 150, legendaire: 1800, mega: 3500 }, [
    ['Petite brume', R, 'meh1', ['#9ca3af', '#6b7280']], ['Trois poussières', R, 'meh2', ['#a8a29e', '#78716c']], ['Rond fatigué', R, 'meh3', ['#94a3b8', '#64748b']], ['Vapeur de soupe', R, 'meh4', ['#d6d3d1', '#a8a29e']], ['Presque rien', R, 'meh5', ['#cbd5e1', '#94a3b8']],
    ['Tempête de saphir', L, 'waves bolts stars', ['#bae6fd', '#2563eb']], ['Brasier royal', L, 'flames orbit', ['#fde047', '#be123c']], ['Vortex émeraude', L, 'rays orbit', ['#bef264', '#047857']], ['Pluie de rubis', L, 'halo stars', ['#fecaca', '#e11d48']], ['Éclipse dorée', L, 'rays bolts', ['#fde68a', '#1e1b4b']], ['Souffle polaire', L, 'flames waves', ['#ffffff', '#22d3ee']],
    ['Big Bang', M, 'rays comets rings stars', ['#fde047', '#e879f9']], ['Cœur du soleil', M, 'flames comets rays', ['#fff7c2', '#f97316']], ['Trou noir', M, 'rings bolts comets', ['#c084fc', '#22d3ee']], ['Déluge divin', M, 'waves rings stars comets', ['#67e8f9', '#ffffff']], ['Enfer absolu', M, 'flames bolts rings', ['#fde047', '#dc2626']], ['Prisme infini', M, 'rays rings comets bolts', ['#4ade80', '#f472b6']]
  ]);
  add(FRAMES, 'frame', 'f', { rare: 120, legendaire: 1500, mega: 3000 }, [
    ['Carton', R, 'plain', ['#c8a97e', '#b8976a', '#a68458']], ['Plastique gris', R, 'plain', ['#b6bcc6', '#a3aab5', '#9199a5']], ['Bout de ficelle', R, 'plain dots', ['#d6c7a1', '#c2b188', '#a9976c']], ['Beige triste', R, 'plain', ['#e7dcc8', '#d8cbb2', '#c9baa0']], ['Rouille fatiguée', R, 'plain dots', ['#a47a62', '#8d6450', '#755040']],
    ['Griffes du démon', L, 'flame dash', ['#fda4af', '#be123c', '#1f0508'], '😈'], ['Trône de cristal', L, 'gems double', ['#ffffff', '#67e8f9', '#7c3aed'], '💎'], ['Serpent d\'or', L, 'dash glow', ['#fef08a', '#ca8a04', '#14532d'], '🐍'], ['Orage royal', L, 'glow flame', ['#e0f2fe', '#6366f1', '#fde047'], '🌩️'], ['Lune d\'argent', L, 'double gems', ['#ffffff', '#cbd5e1', '#6366f1'], '🌙'], ['Cœur de lave', L, 'glow dash', ['#fde047', '#ea580c', '#7f1d1d'], '🌋'],
    ['Couronne de l\'univers', M, 'mega gems', ['#fde047', '#e879f9', '#22d3ee'], '👑'], ['Soleil vivant', M, 'mega flame', ['#fff7c2', '#fb923c', '#ef4444'], '☀️'], ['Dragon suprême', M, 'mega flame gems', ['#bef264', '#16a34a', '#fde047'], '🐲'], ['Diamant éternel', M, 'mega gems', ['#ffffff', '#a5f3fc', '#818cf8'], '💎'], ['Portail du néant', M, 'mega dash', ['#f0abfc', '#581c87', '#ef4444'], '👁️'], ['Foudre absolue', M, 'mega flame', ['#fef9c3', '#38bdf8', '#facc15'], '⚡']
  ]);
  add(DANCES, 'dance', 'dn', { legendaire: 1800, mega: 3500 }, [
    ['La grande roue', L, 'wheel', ['🎡', '✨']], ['Hélicoptère', L, 'helico', ['🚁', '💨']], ['Tour de magie', L, 'magic', ['🎩', '✨']], ['Pas du zombie', L, 'zombie', ['🧟', '🦇']], ['Salut du champion', L, 'champ', ['🏆', '🥇']], ['Yo-yo', L, 'yoyo', ['🪀', '⭐']],
    ['Évasion du cadre', M, 'mega m1', ['🎉', '⭐']], ['Show du roi', M, 'mega m2', ['👑', '🎶']], ['Breaker fou', M, 'mega m3', ['⚡', '🎧']], ['Samba suprême', M, 'mega m4', ['🪅', '🌟']], ['Envol légendaire', M, 'mega m5', ['🚀', '🔥']]
  ]);
  const WRITES = [];
  add(WRITES, 'write', 'wr', { ultra: 900, legendaire: 1800, mega: 3300 }, [
    ['Néon', U, 'neon', []], ['Givre', U, 'ice', []], ['Or massif', U, 'gold', []], ['Bonbon', U, 'candy', []],
    ['Enflammé', L, 'fire', []], ['Électrique', L, 'volt', []], ['Arc-en-ciel', L, 'rainbow', []], ['Galaxie', L, 'galaxy', []],
    ['Brasier vivant', M, 'inferno', ['🔥', '✨']], ['Foudre suprême', M, 'thunder', ['⚡', '💥']], ['Roi cosmique', M, 'cosmic', ['👑', '🌟']], ['Glitch absolu', M, 'glitch', ['👾', '✨']]
  ]);

  /* ── Compagnons : dessins sur 100 × 100 ── */
  const eye = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 4.5) + '" fill="#fff"/><circle cx="' + (x - 1) + '" cy="' + (y + .6) + '" r="' + (r || 4.5) * .55 + '" fill="#1b1530"/><circle cx="' + (x - 2) + '" cy="' + (y - .8) + '" r="1" fill="#fff"/>';
  const P = (d, f, o) => '<path d="' + d + '" fill="' + f + '"' + (o || '') + '/>';
  const S = (d, c, w) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const E = (x, y, rx, ry, f) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"/>';
  const wingG = (d) => '<g class="pw">' + d + '</g>';
  const ART = {
    /* dragon d'Europe : corps, ventre, ailes */
    drake: (a, b, w) => wingG(P('M58 52 Q66 12 96 14 Q88 26 92 34 Q82 32 80 42 Q74 38 68 50Z', w)) + S('M66 76 Q94 86 92 62', a, 9) + P('M88 66 L99 54 L96 70Z', w) + E(54, 70, 22, 20, a) + E(48, 75, 12, 13, b) + E(40, 92, 8, 5, a) + E(66, 92, 8, 5, a) + P('M30 22 L24 6 L40 18Z M50 20 L60 5 L56 24Z', b) + E(38, 38, 23, 20, a) + E(24, 46, 13, 10, a) + '<circle cx="19" cy="43" r="1.8" fill="#1b1530"/><circle cx="26" cy="42" r="1.8" fill="#1b1530"/>' + eye(34, 32) + eye(50, 32) + S('M16 51 Q26 57 36 50', '#1b1530', 2) + P('M52 52 l6 -9 4 11z M64 58 l9 -6 -1 12z', w),
    /* dragon de Chine : long corps ondulant, crinière, moustaches */
    long: (a, b, m) => S('M32 46 C70 40 82 62 56 70 C30 78 36 96 66 92 C80 90 90 84 94 74', a, 15) + S('M34 48 C68 44 76 60 54 68 C32 76 38 92 66 90', b, 4) + P('M94 74 Q100 60 90 56 Q92 66 84 70 Q96 82 94 74Z', m) + P('M52 40 l6 -9 4 11z M70 52 l9 -6 -2 11z M44 72 l-10 -4 7 12z', m) + P('M18 22 Q10 6 22 4 Q20 12 28 16 M44 20 Q52 4 60 10 Q50 12 48 24Z', '#fde68a') + E(30, 34, 28, 22, m) + E(30, 34, 21, 18, a) + E(22, 44, 16, 11, b) + eye(24, 28) + eye(40, 28) + '<circle cx="14" cy="40" r="2" fill="#1b1530"/><circle cx="26" cy="40" r="2" fill="#1b1530"/>' + S('M14 46 Q-2 52 6 66 M36 46 Q46 58 34 68', m, 2.5) + S('M14 50 Q22 55 30 50', '#1b1530', 2),
    pup: (a, b, ear) => S('M72 74 Q92 68 88 50', a, 7) + E(54, 74, 22, 19, a) + E(50, 80, 11, 11, b) + E(40, 93, 8, 5, b) + E(66, 93, 8, 5, b) + (ear === 'dog' ? E(18, 40, 9, 18, ear2(a)) + E(66, 40, 9, 18, ear2(a)) : ear === 'bunny' ? E(30, 12, 8, 20, a) + E(52, 12, 8, 20, a) + E(30, 12, 4, 14, b) + E(52, 12, 4, 14, b) : ear === 'bear' ? '<circle cx="21" cy="24" r="11" fill="' + a + '"/><circle cx="63" cy="24" r="11" fill="' + a + '"/>' : P('M18 36 L16 6 L40 22Z M66 36 L68 6 L44 22Z', a) + P('M22 28 L21 15 L32 22Z M62 28 L63 15 L52 22Z', b)) + E(42, 43, 27, 24, a) + E(42, 53, 14, 11, b) + eye(31, 39, 5) + eye(53, 39, 5) + E(42, 49, 4.5, 3.2, '#1b1530') + S('M36 56 Q42 61 48 56', '#1b1530', 2),
    bird: (a, b, w) => wingG(P('M30 58 Q2 50 8 28 Q16 42 34 42Z M70 58 Q98 50 92 28 Q84 42 66 42Z', w)) + S('M42 86 v9 M58 86 v9', '#f59e0b', 4) + E(50, 60, 26, 28, a) + E(50, 70, 16, 17, b) + eye(39, 47, 7) + eye(61, 47, 7) + P('M43 56 L57 56 L50 67Z', '#f59e0b') + P('M44 34 Q46 18 52 24 Q58 14 58 34Z', w),
    phoenix: (a, b, w) => wingG(P('M34 58 Q0 56 4 18 Q14 36 18 24 Q22 42 38 40Z M66 58 Q100 56 96 18 Q86 36 82 24 Q78 42 62 40Z', w)) + P('M50 78 Q30 100 18 94 Q34 90 38 76Z M50 78 Q70 100 82 94 Q66 90 62 76Z M44 80 Q50 104 56 80Z', b) + E(50, 62, 18, 22, a) + '<circle cx="50" cy="40" r="17" fill="' + a + '"/>' + P('M42 26 Q38 6 50 12 Q52 0 62 6 Q54 12 58 26Z', b) + eye(43, 38) + eye(57, 38) + P('M45 46 L55 46 L50 55Z', '#fde047'),
    uni: (a, b, m) => S('M74 70 Q96 66 94 90', m, 9) + E(56, 70, 24, 18, a) + S('M40 80 v14 M52 84 v11 M66 84 v11 M76 78 v15', a, 8) + P('M30 26 L28 0 L40 22Z', '#fde047') + P('M42 20 Q70 18 66 58 Q56 40 46 44Z', m) + E(32, 38, 19, 18, a) + E(20, 48, 12, 10, b) + P('M40 22 L52 8 L52 28Z', a) + eye(30, 34) + '<circle cx="15" cy="48" r="1.8" fill="#1b1530"/>' + S('M15 55 Q21 58 27 54', '#1b1530', 1.8),
    griffin: (a, b, w) => wingG(P('M56 56 Q60 14 96 10 Q90 22 94 28 Q84 30 86 40 Q74 38 70 54Z', w)) + S('M72 80 Q96 82 90 62', b, 6) + '<circle cx="90" cy="60" r="6" fill="' + w + '"/>' + E(54, 72, 23, 18, b) + S('M42 82 v12 M66 82 v12', '#f59e0b', 7) + E(36, 42, 22, 22, a) + P('M22 22 L20 6 L34 20Z M48 22 L58 8 L54 28Z', a) + eye(30, 36) + eye(47, 36) + P('M24 46 Q38 42 46 48 Q40 52 36 62 Q34 52 24 46Z', '#fbbf24'),
    /* les compagnons nuls : posés là, immobiles */
    stick: (a, b) => S('M14 90 L84 70', a, 10) + S('M44 82 L38 66 M62 76 L72 86', a, 6) + S('M20 89 L76 73', b, 2),
    rock: (a, b) => P('M20 92 Q14 70 36 64 Q52 52 70 66 Q90 72 82 92Z', a) + P('M34 72 Q46 62 58 68 Q46 70 40 80Z', b),
    sock: (a, b) => P('M36 34 L62 34 L62 66 Q62 76 74 80 Q90 86 82 94 Q64 98 46 88 Q36 80 36 66Z', a) + S('M36 44 H62 M36 52 H62', b, 4) + '<circle cx="72" cy="86" r="4" fill="#57534e"/>',
    leaf: (a, b) => P('M16 90 Q30 58 82 72 Q66 100 16 90Z', a) + S('M20 89 Q46 80 78 74 M40 83 L46 72 M56 79 L66 88', b, 2.5),
    can: (a, b) => P('M30 58 Q50 50 70 58 L64 74 L72 94 Q50 100 30 94 L36 74Z', a) + E(50, 57, 20, 5, b) + S('M36 74 L64 74', b, 3),
    slime: (a, b) => P('M14 88 Q10 40 50 24 Q90 40 86 88 Q70 98 50 92 Q30 98 14 88Z', a) + E(36, 46, 8, 5, '#ffffff77') + eye(38, 62, 7) + eye(64, 62, 7) + S('M42 76 Q51 84 60 76', '#1b1530', 2.5) + '<circle cx="50" cy="18" r="5" fill="' + b + '"/>',
    ghost: (a, b) => P('M20 94 V46 Q20 14 50 14 Q80 14 80 46 V94 L68 84 L58 94 L50 84 L40 94 L32 84Z', a) + eye(39, 44, 7) + eye(61, 44, 7) + E(50, 62, 6, 8, '#1b1530') + E(30, 56, 5, 3, b) + E(70, 56, 5, 3, b),
    penguin: (a, b) => E(50, 60, 26, 33, a) + E(50, 68, 17, 24, '#fff') + wingG(P('M26 50 Q8 66 14 78 Q24 70 30 66Z M74 50 Q92 66 86 78 Q76 70 70 66Z', a)) + E(39, 93, 9, 4, b) + E(61, 93, 9, 4, b) + eye(40, 42, 6) + eye(60, 42, 6) + P('M43 50 L57 50 L50 59Z', b),
    turtle: (a, b) => E(30, 90, 9, 6, b) + E(72, 90, 9, 6, b) + P('M22 84 Q24 40 56 40 Q88 40 90 84Z', a) + S('M40 52 L50 66 L68 66 L76 52 M50 66 L44 82 M68 66 L74 82', '#00000044', 3) + E(24, 58, 18, 17, b) + eye(18, 53) + eye(32, 53) + S('M16 66 Q23 70 30 66', '#1b1530', 2),
    octo: (a, b) => S('M28 64 Q8 74 14 92 M40 72 Q30 92 40 96 M60 72 Q70 92 60 96 M72 64 Q92 74 86 92', a, 9) + E(50, 46, 30, 30, a) + eye(39, 46, 7) + eye(61, 46, 7) + S('M43 60 Q50 66 57 60', '#1b1530', 2.5) + E(36, 28, 6, 4, b) + E(60, 24, 4, 3, b)
  };
  function ear2(c) { return 'color-mix(in srgb,' + c + ' 65%,#000)'; }
  const PETS = mk('pet', 'pt', [1000, 2000], [
    ['Dragonnet vert', U, 'drake', ['#4ade80', '#fef08a', '#15803d']], ['Dragonnet braise', U, 'drake', ['#f87171', '#fed7aa', '#991b1b']], ['Dragon de glace', U, 'drake', ['#7dd3fc', '#e0f2fe', '#1d4ed8']],
    ['Dragon de jade', U, 'long', ['#34d399', '#d1fae5', '#047857']], ['Chiot Biscuit', U, 'pup', ['#d97706', '#fde8c8', 'dog']], ['Chaton Réglisse', U, 'pup', ['#475569', '#f9a8d4', 'cat']],
    ['Renardeau', U, 'pup', ['#f97316', '#fff7ed', 'cat']], ['Lapin Guimauve', U, 'pup', ['#f1f5f9', '#fbcfe8', 'bunny']], ['Ourson Miel', U, 'pup', ['#b45309', '#fcd9a0', 'bear']],
    ['Chouette Plume', U, 'bird', ['#a16207', '#fef3c7', '#713f12']], ['Poussin Soleil', U, 'bird', ['#fde047', '#fef9c3', '#f59e0b']], ['Pingouin Flocon', U, 'penguin', ['#1e293b', '#f59e0b']],
    ['Tortue Mousse', U, 'turtle', ['#15803d', '#86efac']], ['Gluant rigolo', U, 'slime', ['#a3e635', '#fde047']], ['Petit fantôme', U, 'ghost', ['#e2e8f0', '#f9a8d4']], ['Poulpe Bulle', U, 'octo', ['#e879f9', '#f5d0fe']],
    ['Dragon impérial de Chine', L, 'long', ['#ef4444', '#fde68a', '#f59e0b']], ['Dragon céleste doré', L, 'long', ['#fbbf24', '#fff7c2', '#dc2626']], ['Dragon royal d\'Europe', L, 'drake', ['#7c3aed', '#fde047', '#f59e0b']],
    ['Dragon d\'ombre', L, 'drake', ['#1e1b4b', '#818cf8', '#e879f9']], ['Dragon arc-en-ciel', L, 'long', ['#a78bfa', '#a5f3fc', '#f472b6']], ['Phénix', L, 'phoenix', ['#f97316', '#fde047', '#ef4444']],
    ['Phénix des glaces', L, 'phoenix', ['#38bdf8', '#e0f2fe', '#6366f1']], ['Licorne étoilée', L, 'uni', ['#fdf4ff', '#fbcfe8', '#c084fc']], ['Griffon', L, 'griffin', ['#fef3c7', '#d97706', '#92400e']], ['Cerbère junior', L, 'pup', ['#450a0a', '#fb923c', 'dog']]
  ]);

  add(PETS, 'pet', 'pt', { rare: 200, mega: 3800 }, [
    ['Bout de bois', R, 'stick', ['#8b6b4a', '#b99a76']], ['Caillou', R, 'rock', ['#8b8f96', '#a9adb3']], ['Vieille chaussette', R, 'sock', ['#d6d3d1', '#a8a29e']], ['Feuille morte', R, 'leaf', ['#a98a4b', '#6f5a2e']], ['Canette écrasée', R, 'can', ['#9ca3af', '#d1d5db']],
    ['Dragon des origines', M, 'long', ['#fde047', '#ffffff', '#ef4444']], ['Wyverne du chaos', M, 'drake', ['#111827', '#f43f5e', '#a855f7']], ['Phénix suprême', M, 'phoenix', ['#f43f5e', '#fde047', '#e879f9']], ['Licorne céleste', M, 'uni', ['#e0f2fe', '#fde68a', '#22d3ee']], ['Griffon divin', M, 'griffin', ['#ffffff', '#fbbf24', '#fde047']]
  ]);
  /* ═════════ v1.8 : beaucoup plus d'objets. Les nouveaux numéros sont toujours ajoutés à la suite. ═════════ */
  const PAL = {
    or: ['#fff7c2', '#f59e0b', '#7c2d12'], rubis: ['#fecaca', '#e11d48', '#4c0519'], saphir: ['#bfdbfe', '#2563eb', '#172554'], jade: ['#bbf7d0', '#059669', '#022c22'],
    violet: ['#e9d5ff', '#9333ea', '#2e1065'], rose: ['#fce7f3', '#ec4899', '#500724'], ciel: ['#e0f2fe', '#38bdf8', '#0c4a6e'], lime: ['#ecfccb', '#84cc16', '#365314'],
    feu: ['#fde047', '#f97316', '#7f1d1d'], nuit: ['#a5b4fc', '#4338ca', '#0b0618'], menthe: ['#ccfbf1', '#14b8a6', '#134e4a'], neige: ['#ffffff', '#cbd5e1', '#475569'],
    neon: ['#22d3ee', '#e879f9', '#14052e'], aurore: ['#4ade80', '#a78bfa', '#0f172a'], soleil: ['#fde047', '#f43f5e', '#7c3aed'], abysse: ['#67e8f9', '#0e7490', '#020617']
  };
  const two = (p) => [PAL[p][0], PAL[p][1]];
  const rows = (rar, list, fn) => list.map((r) => fn(r.split('|'), rar));
  /* ── Auras : nom|formes|couleurs ── */
  add(AURAS, 'aura', 'au', { rare: 150 }, rows(R, ['Buée de vitre|meh6', 'Miettes volantes|meh7', 'Trait hésitant|meh8', 'Pschitt éventé|meh9', 'Ombre pâlichonne|meh10'], ([n, s], r) => [n, r, s, ['#a8a29e', '#78716c']]));
  const auraRows = (rar, price, list) => add(AURAS, 'aura', 'au', { [rar]: price }, rows(rar, list, ([n, s, p], r) => [n, r, s, two(p)]));
  auraRows(U, 900, ['Pétales roses|petals|rose', 'Cœurs doux|hearts|rubis', 'Alvéoles de miel|hex|or', 'Bulles de savon|bubbles|ciel', 'Flocons légers|snow|neige', 'Petite musique|notes|violet', 'Éclats de jade|shards|jade', 'Pointes solaires|spikes|feu', 'Spirale menthe|spiral|menthe', 'Feuillage vivant|leaves|lime']);
  auraRows(L, 1800, ['Jardin impérial|petals orbit|rose', 'Passion écarlate|hearts waves|rubis', 'Ruche royale|hex rays|or', 'Récif enchanté|bubbles spiral|abysse', 'Blizzard royal|snow rings|ciel', 'Symphonie céleste|notes stars rays|aurore', 'Cristal obscur|shards bolts|nuit', 'Couronne de braise|spikes flames|feu', 'Vortex néon|spiral arcs|neon', 'Forêt ancienne|leaves halo stars|jade']);
  auraRows(M, 3500, ['Supernova|spikes comets rings stars|soleil', 'Jardin des dieux|petals rays arcs comets|rose', 'Amour infini|hearts spiral comets waves|rubis', 'Matrice dorée|hex rings bolts comets|or', 'Océan primordial|bubbles waves spiral comets|abysse', 'Hiver éternel|snow spikes rings stars|ciel', 'Concert cosmique|notes arcs comets rays|neon', 'Fracture stellaire|shards spikes bolts rings|violet', 'Tempête aurorale|spiral waves arcs stars|aurore', 'Dragon de jade|leaves flames comets rings|jade']);

  /* ── Cadres : nom|forme|couleurs|ornement (live = il bouge) ── */
  const frameRows = (rar, price, list) => add(FRAMES, 'frame', 'f', { [rar]: price }, rows(rar, list, ([n, s, p, o], r) => [n, r, s, PAL[p] || p.split(','), o]));
  frameRows(R, 120, ['Papier journal|plain dots|#d4d4d4,#a3a3a3,#737373', 'Élastique mou|plain|#d9b38c,#c49a6c,#a67c52', 'Trombone tordu|plain dots|#9ca3af,#6b7280,#4b5563']);
  frameRows(L, 1500, ['Anneau du phénix|tri gems live|feu|🔥', 'Perles des abysses|beads double|abysse|🐚', 'Rouage céleste|saw gems|or|⚙️', 'Rubans jumeaux|twin|rose|🎀', 'Roi des lagons|tri double|ciel|🔱', 'Collier de jade|beads gems|jade|🍀', 'Étoile polaire|saw glow live|neige|⭐', 'Velours impérial|twin gems|violet|⚜️', 'Sucre d\'orge|tri|rubis|🍭', 'Nuit étoilée|beads glow live|nuit|🌠', 'Griffon doré|saw double|soleil|🦅', 'Forêt royale|twin|lime|🌿', 'Néon cyber|tri glow live|neon|🤖', 'Corail sacré|beads|rose|🪸', 'Aurore couronnée|saw twin live|aurore|👑']);
  frameRows(M, 3000, ['Roue des titans|mega saw|or|🏆', 'Cœur de nébuleuse|mega tri|violet|🌌', 'Serment du phénix|mega flame|feu|🦚', 'Abîme couronné|mega beads|abysse|🐙', 'Éclat d\'aurore|mega twin gems|aurore|🌈', 'Lames de rubis|mega saw gems|rubis|🗡️', 'Anneau néon suprême|mega dash tri|neon|💠', 'Blizzard divin|mega beads gems|ciel|⛄', 'Jardin éternel|mega tri flame|rose|🌹', 'Trône des étoiles|mega gems twin|soleil|🌟']);
  FRAMES.forEach((f, i) => { if (f.rar === L && i < 40 && i % 3 === 0 && !/live/.test(f.style)) f.style += ' live'; });

  /* ── Compagnons : nom|dessin|couleur 1|couleur 2|couleur 3 ── */
  const petRows = (rar, price, list) => add(PETS, 'pet', 'pt', { [rar]: price }, rows(rar, list, ([n, s, a, b, c], r) => [n, r, s, [a, b, c || b]]));
  petRows(R, 200, ['Clou rouillé|nail|#9a6b52|#6b4435', 'Bouton perdu|button|#a8a29e|#57534e', 'Bouchon de liège|cork|#c8a97e|#8b6b4a', 'Croûton sec|bread|#d6a05c|#a8763a', 'Boulette de papier|paper|#e7e5e4|#a8a29e', 'Cuillère tordue|spoon|#cbd5e1|#94a3b8', 'Brique ébréchée|brick|#b45f4a|#8a3f2f', 'Allumette brûlée|match|#d6b98c|#292524', 'Gomme usée|eraser|#f0a8b8|#7c9cc9', 'Vieux ver séché|worm|#b9927c|#8a6552']);
  petRows(U, 1000, ['Grenouille Flip|frog|#4ade80|#fef9c3|#166534', 'Poisson Bulle|fish|#fb923c|#fff7ed|#ea580c', 'Abeille Mimi|bee|#fde047|#e0f2fe|#1f2937', 'Axolotl Rosé|axo|#f9a8d4|#fce7f3|#db2777', 'Panda Boulette|panda|#f8fafc|#1f2937', 'Crabe Pinçou|crab|#ef4444|#fecaca|#991b1b', 'Méduse Lilas|jelly|#c4b5fd|#f5d0fe|#7c3aed', 'Hérisson Piquou|hedgehog|#8b5e3c|#fde8c8|#451a03', 'Dino Cornichon|dino|#84cc16|#ecfccb|#3f6212', 'Champi Pois|mushroom|#dc2626|#fef3c7|#ffffff']);
  petRows(L, 2000, ['Renard à neuf queues|kitsune|#f97316|#fff7ed|#fde047', 'Kitsune des neiges|kitsune|#e0f2fe|#ffffff|#38bdf8', 'Baleine des nuages|whale|#60a5fa|#dbeafe|#fde047', 'Baleine galactique|whale|#6d28d9|#c4b5fd|#f0abfc', 'Serpent à plumes|serpent|#10b981|#fde047|#ef4444', 'Cobra royal|serpent|#7c3aed|#fbbf24|#22d3ee', 'Axolotl impérial|axo|#a855f7|#f5d0fe|#fde047', 'Grenouille couronnée|frog|#14b8a6|#fde047|#115e59', 'Méduse abyssale|jelly|#22d3ee|#a5f3fc|#6366f1', 'Dino de lave|dino|#ea580c|#fde047|#7f1d1d', 'Dragon de corail|long|#fb7185|#ffe4e6|#e11d48', 'Dragon d\'orage|long|#38bdf8|#fef9c3|#1d4ed8', 'Wyverne d\'émeraude|drake|#047857|#bef264|#fde047', 'Wyverne de nacre|drake|#f5d0fe|#ffffff|#38bdf8', 'Griffon d\'ébène|griffin|#374151|#111827|#fbbf24', 'Licorne de minuit|uni|#312e81|#a5b4fc|#f472b6', 'Phénix de jade|phoenix|#10b981|#d9f99d|#065f46', 'Esprit étincelle|star|#fde047|#fff7c2|#f97316', 'Robot gardien|bot|#94a3b8|#22d3ee|#fbbf24', 'Chat des astres|pup|#1e1b4b|#a5b4fc|cat']);
  petRows(M, 3800, ['Hydre souveraine|hydra|#16a34a|#bef264|#fde047', 'Hydre du néant|hydra|#6d28d9|#f0abfc|#22d3ee', 'Kitsune divine|kitsune|#fde047|#ffffff|#ef4444', 'Léviathan céleste|whale|#0891b2|#a5f3fc|#fde047', 'Roi serpent arc-en-ciel|serpent|#f43f5e|#fde047|#22d3ee', 'Mécha-dragon omega|bot|#ef4444|#fde047|#22d3ee', 'Étoile primordiale|star|#f0abfc|#ffffff|#22d3ee', 'Dragon des abysses|long|#0e7490|#67e8f9|#a855f7', 'Phénix éclipse|phoenix|#312e81|#fde047|#f43f5e', 'Wyverne solaire|drake|#f59e0b|#fff7c2|#dc2626']);

  /* nouveaux dessins (100 × 100) */
  const C2 = (x, y, r, f) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>';
  Object.assign(ART, {
    nail: (a, b) => S('M20 90 L76 74', a, 7) + S('M15 83 L24 97', b, 7),
    button: (a, b) => E(50, 82, 20, 14, a) + C2(43, 79, 3, b) + C2(57, 79, 3, b) + C2(45, 87, 3, b) + C2(56, 87, 3, b),
    cork: (a, b) => P('M34 62 L66 62 L62 94 L38 94Z', a) + E(50, 62, 16, 6, b),
    bread: (a, b) => P('M18 92 Q16 68 46 70 Q80 62 84 92Z', a) + S('M32 78 l8 8 M52 76 l8 8', b, 3),
    paper: (a, b) => P('M26 90 L22 74 L36 62 L56 66 L72 60 L80 78 L68 94 L46 90 L36 96Z', a) + S('M36 62 L46 90 M56 66 L68 94 M22 74 L80 78', b, 2),
    spoon: (a, b) => S('M44 82 Q66 90 88 68', a, 7) + E(30, 80, 16, 11, a) + E(28, 79, 9, 6, b),
    brick: (a, b) => P('M18 68 L70 64 L82 72 L82 92 L22 94 L18 86Z', a) + S('M20 80 L80 78 M44 68 V80 M60 79 V92', b, 3),
    match: (a, b) => S('M24 92 L76 70', a, 6) + E(78, 69, 8, 6, b),
    eraser: (a, b) => P('M20 72 L66 64 L74 86 L28 94Z', a) + P('M50 67 L66 64 L74 86 L58 89Z', b),
    worm: (a, b) => S('M14 90 Q28 70 42 86 T70 82 Q80 74 88 80', a, 10) + C2(87, 79, 2, b),
    frog: (a, b, w) => E(26, 86, 14, 8, w) + E(74, 86, 14, 8, w) + E(50, 68, 30, 24, a) + E(50, 76, 18, 14, b) + C2(34, 42, 14, a) + C2(66, 42, 14, a) + eye(34, 40, 9) + eye(66, 40, 9) + S('M32 62 Q50 76 68 62', '#1b1530', 3),
    fish: (a, b, w) => wingG(P('M70 56 L98 34 Q90 56 98 80Z M42 34 Q52 12 70 30Z', w)) + E(44, 56, 34, 26, a) + S('M50 36 Q62 56 50 76', b, 6) + eye(28, 50, 8) + S('M12 62 Q18 68 26 64', '#1b1530', 2.5),
    bee: (a, b, w) => wingG(E(30, 30, 16, 22, b) + E(68, 28, 16, 22, b)) + E(50, 62, 30, 25, a) + S('M52 40 Q62 62 52 85 M68 44 Q78 62 68 80', w, 7) + eye(34, 56) + S('M28 70 Q34 75 42 70', '#1b1530', 2) + S('M34 40 L26 20 M44 38 L46 18', w, 2.5),
    axo: (a, b, w) => S('M26 36 L6 24 M24 46 L2 44 M28 56 L8 66 M74 36 L94 24 M76 46 L98 44 M72 56 L92 66', w, 6) + E(50, 78, 18, 16, a) + S('M62 86 Q84 94 88 76', a, 9) + E(50, 46, 28, 22, a) + E(50, 54, 14, 9, b) + eye(38, 40) + eye(62, 40) + S('M42 52 Q50 59 58 52', '#1b1530', 2),
    panda: (a, b) => E(50, 74, 24, 20, a) + E(32, 90, 10, 7, b) + E(68, 90, 10, 7, b) + C2(24, 24, 11, b) + C2(76, 24, 11, b) + E(50, 44, 30, 26, a) + E(37, 41, 9, 11, b) + E(63, 41, 9, 11, b) + eye(38, 40, 5) + eye(62, 40, 5) + E(50, 54, 5, 3.5, b) + S('M44 60 Q50 65 56 60', b, 2),
    crab: (a, b, w) => S('M30 74 L12 90 M40 80 L30 96 M70 74 L88 90 M60 80 L70 96', w, 5) + wingG(P('M24 56 Q0 52 6 28 L16 38 L22 24 Q34 40 30 52Z M76 56 Q100 52 94 28 L84 38 L78 24 Q66 40 70 52Z', a)) + E(50, 66, 30, 20, a) + eye(40, 50) + eye(60, 50) + S('M42 70 Q50 76 58 70', '#1b1530', 2) + E(34, 68, 5, 3, b) + E(66, 68, 5, 3, b),
    jelly: (a, b, w) => S('M32 58 Q22 74 34 94 M44 62 Q54 78 42 96 M56 62 Q46 80 60 94 M68 58 Q80 76 68 92', w, 4.5) + P('M18 60 Q16 14 50 14 Q84 14 82 60 Q66 52 50 62 Q34 52 18 60Z', a) + E(38, 28, 8, 5, b) + eye(40, 42) + eye(60, 42) + S('M44 52 Q50 56 56 52', '#1b1530', 2),
    hedgehog: (a, b, w) => P('M10 84 L16 62 L8 54 L24 48 L20 32 L38 36 L44 18 L56 34 L72 22 L74 40 L92 40 L84 56 L96 66 L84 76 L88 88Z', w) + E(50, 70, 30, 22, a) + E(36, 70, 22, 18, b) + eye(30, 64) + eye(46, 64) + E(20, 76, 5, 4, '#1b1530') + E(44, 93, 8, 4, a) + E(70, 93, 8, 4, a),
    dino: (a, b, w) => S('M68 80 Q94 88 94 60', a, 11) + P('M52 34 l8 -12 6 14z M66 46 l12 -8 0 14z M76 62 l14 -4 -6 12z', w) + E(56, 70, 24, 20, a) + E(50, 76, 12, 13, b) + S('M42 86 v9 M68 86 v9', a, 9) + E(34, 40, 24, 21, a) + eye(30, 33) + eye(46, 33) + S('M14 48 Q28 60 44 50', '#1b1530', 2.5) + P('M20 50 l4 7 4 -5 4 6 4 -6z', '#fff'),
    mushroom: (a, b, w) => P('M34 56 Q30 94 50 94 Q70 94 66 56Z', b) + P('M8 58 Q10 14 50 14 Q90 14 92 58 Q50 70 8 58Z', a) + C2(30, 38, 7, w) + C2(58, 28, 8, w) + C2(76, 46, 5, w) + eye(42, 72) + eye(58, 72) + S('M45 84 Q50 88 55 84', '#1b1530', 2),
    kitsune: (a, b, w) => wingG([-70, -52, -35, -18, 0, 18, 35, 52, 70].map((d) => '<g transform="rotate(' + d + ' 54 80)"><path d="M54 80 Q36 44 54 8 Q72 44 54 80Z" fill="' + a + '"/><path d="M54 8 Q45 24 49 32 Q54 24 59 32 Q63 24 54 8Z" fill="' + w + '"/></g>').join('')) + E(52, 74, 20, 18, a) + E(50, 80, 10, 11, b) + P('M20 36 L16 4 L40 22Z M66 36 L70 4 L46 22Z', a) + E(43, 44, 25, 22, a) + P('M22 50 Q43 80 64 50 Q43 58 22 50Z', b) + S('M28 40 q6 -6 12 0 M48 40 q6 -6 12 0', '#1b1530', 3) + E(43, 55, 4, 3, '#1b1530'),
    whale: (a, b, w) => wingG(P('M78 54 Q96 34 98 14 Q86 26 80 20 Q72 34 70 50Z M34 76 Q20 96 6 90 Q18 80 20 70Z', a)) + E(46, 62, 38, 28, a) + P('M10 66 Q46 102 80 68 Q46 82 10 66Z', b) + eye(28, 54, 7) + S('M14 66 Q24 72 34 68', '#1b1530', 2.5) + S('M42 32 Q38 10 24 12 M42 32 Q48 8 62 14', w, 4),
    serpent: (a, b, w) => S('M34 44 C80 40 84 66 52 68 C18 70 20 94 56 92 C76 91 86 84 94 72', a, 14) + S('M36 44 C72 44 78 62 52 66', b, 4) + wingG(P('M50 44 Q58 8 90 8 Q82 20 88 24 Q74 28 76 38Z', w)) + E(30, 34, 22, 18, a) + P('M22 18 L26 2 L32 16 L42 4 L40 20Z', b) + eye(24, 30) + eye(40, 30) + S('M14 44 Q24 52 38 44', '#1b1530', 2) + S('M16 46 L4 54 L2 62 M4 54 L-4 55', w, 2),
    star: (a, b, w) => P('M50 6 L62 36 L96 38 L70 60 L80 94 L50 74 L20 94 L30 60 L4 38 L38 36Z', a, ' stroke="' + w + '" stroke-width="3" stroke-linejoin="round"') + E(50, 52, 22, 18, b) + eye(40, 48, 7) + eye(60, 48, 7) + S('M42 62 Q50 69 58 62', '#1b1530', 2.5),
    bot: (a, b, w) => wingG(P('M30 56 L2 34 L10 52 L0 56 L14 64 L6 76 L30 70Z M70 56 L98 34 L90 52 L100 56 L86 64 L94 76 L70 70Z', w)) + '<rect x="30" y="60" width="40" height="30" rx="9" fill="' + a + '"/><rect x="22" y="20" width="56" height="42" rx="14" fill="' + a + '"/><rect x="28" y="30" width="44" height="18" rx="9" fill="#0f172a"/>' + C2(40, 39, 5, b) + C2(60, 39, 5, b) + S('M50 20 V6', a, 4) + C2(50, 6, 5, w) + C2(50, 74, 7, b) + S('M38 90 v7 M62 90 v7', w, 6),
    hydra: (a, b, w) => wingG(P('M34 62 Q0 54 2 22 Q14 38 20 28 Q24 46 40 48Z M66 62 Q100 54 98 22 Q86 38 80 28 Q76 46 60 48Z', w)) + S('M44 70 Q20 60 20 34 M56 70 Q80 60 80 34 M50 68 V30', a, 12) + E(50, 78, 28, 18, a) + E(50, 82, 16, 11, b) + [[20, 30, 14], [80, 30, 14], [50, 22, 17]].map(([x, y, r]) => P('M' + (x - 9) + ' ' + (y - r + 3) + ' L' + (x - 7) + ' ' + (y - r - 9) + ' L' + x + ' ' + (y - r + 1) + ' L' + (x + 7) + ' ' + (y - r - 9) + ' L' + (x + 9) + ' ' + (y - r + 3) + 'Z', w) + E(x, y, r, r - 2, a) + eye(x - 5, y - 3, 4) + eye(x + 5, y - 3, 4) + S('M' + (x - 6) + ' ' + (y + 6) + ' Q' + x + ' ' + (y + 11) + ' ' + (x + 6) + ' ' + (y + 6), '#1b1530', 2)).join('')
  });

  /* ── Danses : raretés décalées d'un cran, puis nouvelles danses ── */
  DANCES.forEach((d) => { d.rar = d.rar === U ? 'epique' : d.rar === L ? U : L; });
  DANCES.forEach((d) => { if (d.rar === 'epique') d.rar = 'elite'; });
  const KEY = [];
  const danceRows = (rar, list) => list.forEach(([n, fx, frames]) => { const k = 'g' + (DANCES.length + 1); add(DANCES, 'dance', 'dn', { [rar]: 0 }, [[n, rar, k, fx]]); KEY.push([k, frames]); });
  danceRows('elite', [
    ['Petits bonds', [], ['', 'translateY(-14%)', '', 'translateY(-22%) rotate(6deg)']], ['Coucou penché', [], ['rotate(-18deg)', '', 'rotate(18deg)', '']], ['Le ressort', [], ['scale(1.2,.75)', 'scale(.82,1.25)', 'scale(1.1,.9)', 'scale(.9,1.12)']], ['Pas chassés', [], ['translateX(-24%)', 'translateY(-8%)', 'translateX(24%)', 'translateY(-8%)']], ['La balançoire', [], ['translate(-20%,-10%) rotate(-24deg)', 'translateY(6%)', 'translate(20%,-10%) rotate(24deg)', 'translateY(6%)']],
    ['Tête en l\'air', [], ['translateY(-4%)', 'translateY(-28%) scale(.92,1.1)', 'translateY(-28%) rotate(-12deg)', 'scale(1.14,.86)']], ['Le culbuto', [], ['rotate(-30deg) translateY(4%)', 'rotate(24deg)', 'rotate(-16deg)', 'rotate(8deg)']], ['Zigzag', [], ['translate(-22%,-18%)', 'translate(-6%,8%)', 'translate(10%,-18%)', 'translate(22%,8%)']], ['Demi-tours', [], ['rotateY(0)', 'rotateY(180deg) translateY(-12%)', 'rotateY(360deg)', 'rotateY(180deg)']], ['Frisson joyeux', [], ['translateX(-8%) rotate(-5deg)', 'translateX(8%) rotate(5deg)', 'translateX(-8%) translateY(-10%)', 'translateX(8%) rotate(-5deg)', 'translateY(-16%)', '']]
  ]);
  danceRows(U, [
    ['Double toupie', ['💫', '✨'], ['rotateY(0)', 'translateY(-20%) rotateY(540deg)', 'rotateY(1080deg) scale(1.12,.88)', 'rotateY(1440deg)']], ['Saut périlleux', ['🤸', '✨'], ['scale(1.2,.78)', 'translateY(-34%) rotate(180deg)', 'rotate(360deg) scale(1.15,.82)', 'rotate(360deg)']], ['La vrille', ['🌀', '⭐'], ['', 'translate(-18%,-24%) rotate(-360deg)', 'translateY(6%) rotate(-360deg)', 'translate(18%,-24%) rotate(-720deg)']], ['Pogo punk', ['🎸', '⚡'], ['scale(1.25,.7)', 'translateY(-40%) rotate(-14deg)', 'scale(1.2,.75)', 'translateY(-40%) rotate(14deg)']], ['Glissade royale', ['👟', '✨'], ['translateX(-34%) skewX(22deg)', 'translateX(34%) skewX(22deg)', 'translateX(34%) scaleX(-1) skewX(22deg)', 'translateX(-34%) scaleX(-1) skewX(22deg)']],
    ['Cœur qui bat', ['💖', '💗'], ['scale(1)', 'scale(1.35)', 'scale(.95)', 'scale(1.3)', 'scale(1) rotate(-8deg)']], ['Le boomerang', ['🪃', '💨'], ['', 'translate(34%,-14%) rotate(200deg) scale(.7)', 'translate(0,-34%) rotate(360deg) scale(.6)', 'translate(-34%,-14%) rotate(540deg) scale(.8)']], ['Flamenco', ['🌹', '💃'], ['rotate(-14deg) skewX(8deg)', 'rotateY(360deg) translateY(-10%)', 'rotate(14deg) skewX(-8deg)', 'scale(1.08,.9)']], ['Rebond lunaire', ['🌙', '⭐'], ['scale(1.15,.82)', 'translateY(-52%) rotate(-10deg) scale(.9)', 'translateY(-58%) rotate(10deg) scale(.9)', 'scale(1.2,.76)']], ['Tourbillon fou', ['🌪️', '🍃'], ['', 'translate(24%,-20%) rotateY(720deg) rotate(20deg)', 'translate(0,-34%) rotateY(1440deg)', 'translate(-24%,-20%) rotateY(2160deg) rotate(-20deg)']]
  ]);
  danceRows(L, [
    ['Comète dansante', ['☄️', '✨'], ['scale(.9)', 'translate(34%,-34%) rotate(40deg) scale(.7)', 'translate(-34%,-34%) rotate(360deg) scale(.7)', 'translate(0,6%) rotate(360deg) scale(1.3,.8)', 'rotate(360deg)']], ['Cyclone doré', ['🌟', '🌪️'], ['', 'translateY(-30%) rotateY(1080deg) scale(1.25)', 'translateY(-44%) rotateY(1800deg) rotate(180deg)', 'rotateY(2520deg) rotate(360deg)']], ['Roi du ring', ['🥊', '🏆'], ['translateX(-20%) rotate(-16deg)', 'translateX(24%) scale(1.35)', 'translateY(-30%) rotate(-10deg)', 'translateX(-24%) scale(1.35)', 'scale(1.2,.74)']], ['Danse du phénix', ['🔥', '🪶'], ['scale(1.2,.6)', 'translateY(-50%) scale(1.3)', 'translateY(-50%) rotateY(720deg) scale(1.15)', 'translateY(-10%) rotate(-14deg)']], ['Éclair zigzag', ['⚡', '💥'], ['translate(-34%,-30%) skewX(-24deg)', 'translate(20%,-8%) skewX(24deg)', 'translate(-20%,8%) skewX(-24deg)', 'translate(34%,-30%) skewX(24deg)', 'scale(1.4)', '']],
    ['Super rebond', ['⭐', '🎉'], ['scale(1.35,.6)', 'translateY(-60%) scale(.75,1.3)', 'translateY(-60%) rotate(720deg)', 'scale(1.4,.6)', 'translateY(-26%)']], ['Ballet céleste', ['🩰', '✨'], ['rotate(-10deg)', 'translateY(-30%) rotateY(360deg) scale(.9,1.2)', 'translate(24%,-14%) rotate(20deg)', 'translate(-24%,-14%) rotate(-20deg) rotateY(720deg)']], ['Séisme', ['💥', '🪨'], ['translate(-14%,6%) rotate(-9deg)', 'translate(14%,-6%) rotate(9deg) scale(1.2)', 'translate(-10%,-10%) rotate(12deg)', 'translate(12%,8%) rotate(-12deg) scale(1.3,.7)', 'translateY(-24%) scale(1.15)']], ['Mirage', ['🔮', '💫'], ['', 'translateX(-30%) scale(.4,1.5)', 'translateX(30%) scale(1.5,.5)', 'scale(.2) rotate(360deg)', 'scale(1.35) rotate(360deg)']], ['Supersonique', ['🚀', '💨'], ['skewX(-18deg)', 'translateX(46%) scale(1.3,.7)', 'translateX(-46%) scale(1.3,.7)', 'translateY(-46%) scale(.7,1.4)', 'rotate(360deg)']]
  ]);

  /* danses méga « connues » : chaque pas = [bras gauche (haut, avant-bras), bras droit, jambe gauche (cuisse, mollet), jambe droite, corps x %, y %, penché] ; 0 = vers le bas, 90 = à l'horizontale vers l'extérieur */
  const D0 = [10, 10], UP = [165, 175], OUT = [90, 90];
  const st = (al, ar, o) => Object.assign({ al, ar, ll: D0, lr: D0, x: 0, y: 8, b: 0, s: .8, sy: 1, ry: 0 }, o || {});
  const FAMOUS = [
    ['Six Seven', '6️⃣7️⃣', [st([35, 100], [35, 55], { y: 4 }), st([35, 55], [35, 130], { y: 12 }), st([35, 130], [35, 55], { y: 4 }), st([35, 55], [35, 130], { y: 12 })]],
    ['Le dab', '😎✨', [st([20, 20], [20, 20]), st([-128, -140], [150, 150], { b: 20 }), st([-128, -140], [150, 150], { b: 24, y: 14 }), st([20, 20], [20, 20]), st([150, 150], [-128, -140], { b: -20 }), st([150, 150], [-128, -140], { b: -24, y: 14 })]],
    ['Le floss', '🦷💫', [st([70, 80], [-45, -55], { x: -10, b: 8 }), st([-45, -55], [70, 80], { x: 10, b: -8 }), st([70, 80], [-45, -55], { x: -10, b: 8, ll: [20, 5] }), st([-45, -55], [70, 80], { x: 10, b: -8, lr: [20, 5] })]],
    ['Macarena', '💃🎶', [st(OUT, [10, 10]), st(OUT, OUT), st([-50, -80], OUT), st([-50, -80], [-50, -80]), st([150, -150], [-50, -80], { b: 6 }), st([150, -150], [150, -150]), st([10, -70], [10, -70], { x: -12, b: 10 }), st([10, -70], [10, -70], { x: 12, b: -10 })]],
    ['Gangnam Style', '🐎🕶️', [st([35, -100], [35, -60], { ll: [40, -10], lr: D0, y: 2 }), st([35, -75], [35, -90], { y: 14, ll: [24, 0], lr: [24, 0] }), st([35, -100], [35, -60], { lr: [40, -10], y: 2 }), st([150, 200], [35, -60], { y: 12, ll: [30, 0], lr: [30, 0], b: 8 })]],
    ['Y-M-C-A', '🔤🙌', [st([140, 145], [140, 145]), st([110, 215], [110, 215]), st([90, 160], [-120, -60], { b: -14 }), st([165, 195], [165, 195], { y: 2 })]],
    ['Griddy', '👓⚡', [st([-20, 60], [60, 150], { ll: [38, -20], x: -12, y: 4 }), st([140, 215], [140, 215], { y: 12 }), st([60, 150], [-20, 60], { lr: [38, -20], x: 12, y: 4 }), st([140, 215], [140, 215], { y: 12 })]],
    ['Carlton', '🎩🎵', [st([60, 30], [-30, -60], { x: -14, b: 14 }), st([20, 20], [20, 20], { y: 14 }), st([-30, -60], [60, 30], { x: 14, b: -14 }), st([20, 20], [20, 20], { y: 14 })]],
    ['Running man', '🏃💨', [st([30, -90], [30, -90], { ll: [55, -35], y: -2 }), st([55, -40], [55, -40], { ll: [12, 12], lr: [-18, 30], y: 12 }), st([30, -90], [30, -90], { lr: [55, -35], y: -2 }), st([55, -40], [55, -40], { lr: [12, 12], ll: [-18, 30], y: 12 })]],
    ['Shuffle', '👟🌟', [st([50, 90], [20, 20], { ll: [34, 34], lr: [-10, -10], x: -18 }), st([20, 20], [50, 90], { ll: [8, -30], lr: [30, 60], y: 2 }), st([20, 20], [50, 90], { lr: [34, 34], ll: [-10, -10], x: 18 }), st([50, 90], [20, 20], { lr: [8, -30], ll: [30, 60], y: 2 })]],
    ['Le ver', '🪱🌊', [st([90, 90], [90, 90], { b: -30, y: -6 }), st([60, 150], [100, 40], { sy: .75, y: 20 }), st([90, 90], [90, 90], { b: 30, y: -6 }), st([100, 40], [60, 150], { sy: .75, y: 20 })]],
    ['Hip-hop', '🎤🔥', [st([100, 175], [30, -90], { x: -12, b: 10 }), st([50, -60], [50, -60], { y: 16, ll: [32, -10], lr: [32, -10] }), st([30, -90], [100, 175], { x: 12, b: -10 }), st([160, 175], [160, 175], { y: -6 })]],
    ['Charleston', '🎷✨', [st([60, 30], [60, 30], { ll: [45, 60], x: -8 }), st([-30, -50], [-30, -50], { ll: [-12, -28], lr: [-12, -28], y: 14 }), st([60, 30], [60, 30], { lr: [45, 60], x: 8 }), st([-30, -50], [-30, -50], { ll: [-12, -28], lr: [-12, -28], y: 14 })]],
    ['Tcha-tcha', '💃🌹', [st([90, 140], [30, -80], { x: -20, ll: [26, 10] }), st([70, 120], [70, 120], { x: -8, y: 12 }), st([30, -80], [90, 140], { x: 20, lr: [26, 10] }), st([70, 120], [70, 120], { x: 8, y: 12 })]],
    ['La danse des canards', '🦆🦆', [st([40, 140], [40, 140], { y: 2 }), st([85, -30], [85, -30], { y: 2 }), st([40, 140], [40, 140], { y: 20, ll: [40, -25], lr: [40, -25] }), st([85, -30], [85, -30], { y: 20, ll: [40, -25], lr: [40, -25] }), st([-25, -60], [-25, -60], { y: -4 })]],
    ['Renegade', '🌀🔥', [st([95, 20], [20, -90], { x: -10 }), st([-40, -100], [-40, -100], { b: 12 }), st([20, -90], [95, 20], { x: 10 }), st([150, 100], [10, 10], { b: -12 }), st([10, 10], [150, 100], { b: 12 }), st([70, -70], [70, -70], { y: 16 })]],
    ['Hand jive', '👏✋', [st([20, -90], [20, -90], { y: 14 }), st([50, -110], [30, -70]), st([30, -70], [50, -110]), st([120, 170], [20, -90], { b: -8 }), st([20, -90], [120, 170], { b: 8 })]],
    ['L\'arroseur', '💦🌱', [st([150, -120], [110, 110], { b: -4 }), st([150, -120], [90, 90]), st([150, -120], [65, 65]), st([150, -120], [30, 30], { b: 6 }), st([150, -120], [75, 75])]],
    ['French cancan', '🦵🎀', [st([55, -40], [55, -40], { ll: [100, 20], y: -2 }), st([55, -40], [55, -40], { ll: [100, 100], b: 6 }), st([55, -40], [55, -40], { y: 14 }), st([55, -40], [55, -40], { lr: [100, 20], y: -2 }), st([55, -40], [55, -40], { lr: [100, 100], b: -6 }), st([55, -40], [55, -40], { y: 14 })]],
    ['La lessiveuse', '🧺🫧', [st([20, 80], [-20, -80], { x: -12 }), st([60, -40], [60, -40], { y: 16 }), st([-20, -80], [20, 80], { x: 12 }), st([100, -20], [100, -20], { y: 0 })]],
    ['Le whip', '🏎️💨', [st([20, 20], [95, 90], { ll: [40, 0], lr: [40, 0], y: 16 }), st([20, 20], [60, -50], { ll: [40, 0], lr: [40, 0], y: 18, b: 8 }), st([95, 90], [20, 20], { ll: [40, 0], lr: [40, 0], y: 16 }), st([60, -50], [20, 20], { ll: [40, 0], lr: [40, 0], y: 18, b: -8 })]],
    ['Nae nae', '✋🎶', [st([40, -80], [155, 180], { x: -12, b: 10, ll: [28, 0] }), st([40, -80], [130, 160], { x: 12, b: -10, lr: [28, 0] }), st([40, -80], [155, 180], { x: -12, b: 10, y: 16 }), st([40, -80], [130, 160], { x: 12, b: -10, y: 16 })]],
    ['Cabbage patch', '🥬🌀', [st([60, -60], [20, -100], { x: -14, y: 4 }), st([85, -45], [-10, -110], { y: 16 }), st([20, -100], [60, -60], { x: 14, y: 4 }), st([-10, -110], [85, -45], { y: -2 })]],
    ['Le ventilateur', '🌬️🌀', [st([0, 0], [180, 180]), st([90, 90], [270, 270]), st([180, 180], [360, 360]), st([270, 270], [450, 450]), st([360, 360], [540, 540])]],
    ['Harlem shake', '🫨🎉', [st([40, 120], [120, 40], { b: 18, x: -10 }), st([130, 40], [20, 100], { b: -18, x: 12, y: -6 }), st([80, 200], [80, -40], { b: 22, y: 18 }), st([160, 90], [160, 90], { b: -22, y: -10 }), st([-30, 40], [100, 180], { b: 12, x: 14 })]],
    ['Orange justice', '🍊⚖️', [st([60, 40], [60, 40], { ll: [22, -14], lr: [22, -14], y: 16 }), st([-40, -80], [-40, -80], { y: 2 }), st([110, 70], [-20, -60], { x: -14, b: 12 }), st([-20, -60], [110, 70], { x: 14, b: -12 })]],
    ['La poule', '🐔🌽', [st([70, -50], [70, -50], { ll: [30, -30], lr: [30, -30], y: 18 }), st([40, -10], [40, -10], { y: 4, b: 10 }), st([70, -50], [70, -50], { ll: [30, -30], lr: [30, -30], y: 18 }), st([40, -10], [40, -10], { y: 4, b: -10 })]],
    ['Kiki saute', '🦘🎉', [st([30, -90], [30, -90], { y: 16, ll: [36, -20], lr: [36, -20] }), st(UP, UP, { y: -34, ll: [40, 70], lr: [40, 70] }), st([30, -90], [30, -90], { y: 16, ll: [36, -20], lr: [36, -20] }), st([100, 140], [40, -60], { x: 18, b: -10 }), st([40, -60], [100, 140], { x: -18, b: 10 })]]
  ];
  const POSES = [];
  FAMOUS.forEach(([n, fx, steps]) => { const k = 'p' + (DANCES.length + 1); add(DANCES, 'dance', 'dn', { mega: 0 }, [[n, M, 'mega ' + k, Array.from(fx.matchAll(/\p{Extended_Pictographic}️?⃣?|\d️⃣/gu), (m) => m[0]).slice(0, 2)]]); POSES.push([k, steps]); });
  DANCES.forEach((d) => { d.price = { elite: 400, ultra: 600, legendaire: 1100, mega: 3500 }[d.rar]; if (d.name === 'Six Seven') d.c = ['6️⃣', '7️⃣']; });

  /* ═════════ v2.0 : butin du Mode Aventure. Objets offerts (jamais vendus), « étape|nom|… ». Ajoutés à la suite pour garder les numéros. ═════════ */
  Object.assign(ART, {
    camel: (a, b) => S('M30 74 V94 M42 78 V94 M64 78 V94 M76 74 V94', a, 6) + P('M24 76 Q22 56 38 58 Q46 36 56 56 Q66 40 72 58 Q86 58 82 76 Q54 88 24 76Z', a) + S('M28 64 Q16 54 20 36', a, 10) + E(18, 32, 13, 10, a) + E(10, 36, 7, 5, b) + eye(20, 28, 4.5) + S('M8 38 h8', '#1b1530', 1.8) + S('M82 66 Q92 70 90 80', a, 3),
    cake: (a, b, w) => P('M20 58 H80 V92 Q50 100 20 92Z', a) + P('M20 58 Q50 46 80 58 Q76 70 68 62 Q60 74 52 63 Q44 74 36 62 Q28 70 20 58Z', b) + S('M50 50 V34', w, 5) + P('M50 18 Q60 30 50 34 Q40 30 50 18Z', '#fb923c') + eye(39, 78) + eye(61, 78) + S('M44 87 Q50 92 56 87', '#1b1530', 2.2),
    knight: (a, b, w) => E(50, 82, 20, 14, a) + E(38, 94, 8, 5, b) + E(62, 94, 8, 5, b) + P('M24 50 Q24 16 50 16 Q76 16 76 50 V64 Q50 74 24 64Z', a) + P('M31 42 H69 V54 H31Z', '#1b1530') + eye(41, 48, 4) + eye(59, 48, 4) + S('M50 54 V68', b, 3) + P('M50 18 Q46 0 70 4 Q60 8 60 18Z', w) + S('M82 90 L94 54', b, 5),
    cactus: (a, b, w) => P('M32 90 H68 L62 100 H38Z', w) + S('M28 62 Q16 62 18 42 M72 70 Q86 70 84 52', a, 11) + S('M50 86 V30', a, 28) + S('M44 36 v6 M58 44 v6 M42 76 v6 M60 76 v6', b, 2.5) + eye(43, 54) + eye(57, 54) + S('M45 66 Q50 70 55 66', '#1b1530', 2.2) + C2(50, 15, 6, '#f472b6')
  });
  const gifts = (list) => list.forEach((x) => { x.price = 0; });
  const butin = (kind, row) => {
    const [node, name, rar, ...r] = row.split('|');
    if (kind === 'aura') add(AURAS, 'aura', 'au', { [rar]: 0 }, [[name, rar, r[0], [r[1], r[2]]]]);
    else if (kind === 'frame') add(FRAMES, 'frame', 'f', { [rar]: 0 }, [[name, rar, r[0], PAL[r[1]] || r[1].split(','), r[2]]]);
    else add(PETS, 'pet', 'pt', { [rar]: 0 }, [[name, rar, r[0], [r[1], r[2], r[3] || r[2]]]]);
    const list = kind === 'aura' ? AURAS : kind === 'frame' ? FRAMES : PETS; list[list.length - 1].adv = node;
  };
  const choré = (node, name, rar, fx, frames) => { danceRows(rar, [[name, fx, frames]]); const d = DANCES[DANCES.length - 1]; d.adv = node; gifts([d]); };
  /* chapitres 1 à 3 : des trucs vraiment nuls */
  butin('frame', 't1|Sable mouillé|rare|plain|#c2a878,#a8895a,#8a6d45');
  butin('pet', 'q1|Bouchon de Zébulon|rare|cork|#b98d5c|#7c5a38');
  choré('boss', 'Crabe fatigué', 'rare', [], ['', 'translateX(-6%)', '', 'translateX(5%)', '', '']);
  butin('aura', 'b2|Trois bulles molles|rare|meh9|#7dd3fc|#0369a1');
  butin('pet', 'bq2|Botte repêchée|rare|sock|#5b6b4a|#374030');
  butin('frame', 'bboss|Corde moisie|rare|plain dots|#a3a86b,#868b55,#656a3e');
  butin('pet', 'c1|Hareng saur|rare|fish|#a68a6a|#d6c3a8|#7c6248');
  butin('frame', 'cq2|Planche pourrie|rare|plain|#7c6a4f,#65543c,#4a3d2b');
  choré('cboss', 'Jambe de bois', 'rare', [], ['', 'rotate(7deg)', '', '', 'rotate(7deg)', '']);
  /* chapitres 4 et 5 : ça commence à ressembler à quelque chose */
  butin('pet', 'd1|Feuille de Brindille|rare|leaf|#65a30d|#365314');
  butin('aura', 'dq1|Pollen qui gratte|rare|meh7|#a3e635|#4d7c0f');
  butin('pet', 'dboss|Champignon de la Sylve|elite|mushroom|#dc2626|#fef3c7|#ffffff');
  butin('aura', 'e1|Flocons de Mimosa|elite|snow|#ffffff|#93c5fd');
  butin('pet', 'eq1|Pingouin lugeur|elite|penguin|#334155|#f59e0b');
  butin('frame', 'eboss|Glaçon de Gaspard|elite|glow|ciel');
  /* chapitres 6 à 8 : de beaux objets */
  butin('frame', 'g1|Balance du Pèse-Sel|ultra|double gems|or|⚖️');
  butin('pet', 'gq1|Chameau têtu|ultra|camel|#d6a15f|#fde8c8');
  butin('aura', 'gboss|Sable du Scribe|ultra|spiral|#fde68a|#b45309');
  butin('frame', 'k1|Rivets d\'acier|ultra|saw|neige');
  butin('pet', 'kq1|Petit Chevalier rouillé|ultra|knight|#b45309|#57534e|#dc2626');
  butin('aura', 'kboss|Couronne de la Cour|legendaire|rays arcs|#fde047|#b91c1c');
  choré('w1', 'Pas du cow-boy', 'ultra', ['🤠', '🌵'], ['', 'translateY(-12%) rotate(-12deg)', 'translateX(14%) rotate(10deg)', 'translateY(-12%) rotate(12deg)', 'translateX(-14%) rotate(-10deg)', 'scale(1.15,.85)']);
  butin('pet', 'wq1|Cactus Piquant|ultra|cactus|#16a34a|#bbf7d0|#b45309');
  butin('frame', 'wboss|Étoile du Shérif|legendaire|double gems|or|⭐');
  /* mini-chapitres et hors-séries */
  butin('frame', 'sboss|Porte de verre|ultra|glow|neon');
  butin('frame', 'v1|Six-Sept|ultra|dash gems|neon|🔢');
  choré('v2', 'Tchiki Brrr', 'ultra', ['🎧', '❄️'], ['', 'translateX(-9%) rotate(-9deg)', 'translateX(9%) rotate(9deg)', 'translateX(-9%) rotate(-9deg)', 'translateY(-18%) scale(.9,1.12)', 'rotate(0) scale(1.14,.86)']);
  butin('aura', 'vboss|Fil Infini|legendaire|spiral notes|#22d3ee|#e879f9');
  choré('h1', 'Rebond du Coach', 'ultra', ['⭐', '🎵'], ['scale(1.18,.8)', 'translateY(-24%)', 'scale(1.18,.8)', 'translateY(-24%) rotate(10deg)', 'scale(1.18,.8)', 'translateY(-24%) rotate(-10deg)']);
  butin('pet', 'hq1|Gâteau retrouvé|ultra|cake|#f9a8d4|#fff7ed|#7c3aed');
  butin('aura', 'hboss|Boule à facettes|legendaire|notes arcs|#f0abfc|#38bdf8');
  choré('rboss', 'Salut des Dunes', 'ultra', ['🏜️', '✨'], ['', 'rotate(-14deg)', 'translateY(8%) scale(1.15,.82)', 'translateY(-20%) rotateY(360deg)', 'rotateY(360deg)', 'rotateY(360deg) rotate(14deg)']);
  /* chapitres 9 à 12 : les plus beaux objets */
  butin('pet', 'n1|Bébé Écaille|legendaire|dino|#2dd4bf|#fef9c3|#f97316');
  butin('frame', 'nq1|Os gravés|legendaire|beads gems|neige|🦴');
  butin('aura', 'nend|Souffle de la Reine|legendaire|leaves flames rings|#4ade80|#f97316');
  butin('frame', 'u1|Sucre filé|legendaire|twin gems|rose|🍬');
  choré('uq1', 'Valse du caramel', 'legendaire', ['🍭', '✨'], ['', 'rotate(-16deg) scale(1.08,.9)', 'translateX(12%) rotate(14deg)', 'translateY(-16%) scale(.9,1.14)', 'rotate(360deg)', 'translateX(-12%) rotate(-14deg)']);
  butin('aura', 'uboss|Tourbillon de sucre|mega|petals spiral hearts comets|#f9a8d4|#67e8f9');
  butin('pet', 'l1|Étincelle du Phare|mega|star|#67e8f9|#ffffff|#e879f9');
  butin('frame', 'lq1|Enseigne des Falaises|mega|mega dash tri|neon|🏮');
  butin('aura', 'lend|Aurore des Falaises|mega|rays arcs stars comets|#a5f3fc|#c084fc');
  butin('pet', 'a1|Petit Automate|mega|bot|#cbd5e1|#fbbf24|#22d3ee');
  choré('aq1', 'Pas de l\'automate', 'mega', ['⚙️', '💨'], ['', 'translateX(10%)', 'translateX(10%) rotate(90deg)', 'rotate(90deg)', 'rotate(180deg) translateY(-14%)', 'rotate(270deg)', 'rotate(360deg) scale(1.15,.85)']);
  butin('frame', 'aboss|Couronne de Chrome|mega|mega saw gems twin|neige|⚙️');
  /* chapitres 13 à 15 */
  butin('pet', 'x1|Petite Comète|mega|star|#fde68a|#ffffff|#6366f1');
  choré('xq1', 'Valse des étoiles', 'mega', ['⭐', '🌙'], ['', 'translateY(-16%) rotate(-12deg)', 'translateY(-24%) rotate(180deg)', 'translateY(-16%) rotate(360deg)', 'scale(1.16,.84)', 'translateX(10%) rotate(14deg)', 'translateX(-10%) rotate(-14deg)']);
  butin('aura', 'xend|Poussière d\'astres|mega|stars comets arcs rays|#fde68a|#818cf8');
  butin('pet', 'o1|Ombre Câline|mega|ghost|#7c3aed|#ede9fe|#c084fc');
  choré('oq1', 'Pas du miroir', 'mega', ['🪞', '✨'], ['', 'translateX(14%) rotate(10deg)', 'scaleX(-1) translateX(14%)', 'scaleX(-1) translateY(-16%)', 'translateX(-14%) rotate(-10deg)', 'scaleX(-1) translateX(-14%)', 'scale(1.14,.86)']);
  butin('frame', 'oboss|Couronne d\'Ombre|mega|mega tri gems twin|rose|🌑');
  butin('pet', 'z1|Braisillon|mega|dino|#ea580c|#fde68a|#7f1d1d');
  choré('zq1', 'Danse de la lave', 'mega', ['🔥', '🌋'], ['', 'translateY(8%) scale(1.2,.8)', 'translateY(-22%) scale(.86,1.16)', 'rotate(-16deg) translateX(-10%)', 'rotate(16deg) translateX(10%)', 'translateY(-22%) rotate(360deg)', 'scale(1.18,.82)']);
  butin('aura', 'zboss|Rempart de Malakor|mega|flames rays arcs rings|#fb923c|#fbbf24');
  /* chapitres 16 à 18 et hors-série 3 : les plus beaux objets d'aventure (à gagner, jamais vendus) */
  butin('pet', 'rm1|Petit Souvenir|mega|ghost|#fde68a|#ffffff|#a78bfa');
  choré('rmq1', 'Pas de la mémoire', 'mega', ['📜', '✨'], ['', 'translateY(-14%) rotate(-10deg)', 'translateX(12%) rotate(12deg)', 'rotate(180deg) translateY(-10%)', 'rotate(360deg)', 'translateX(-12%) rotate(-12deg)', 'scale(1.14,.86)']);
  butin('aura', 'rmboss|Mémoire retrouvée|mega|stars rays arcs rings|#fde68a|#a78bfa');
  butin('frame', 'sg1|Givre doré|mega|mega tri gems twin|or|❄️');
  butin('pet', 'sgq1|Petit Pingouin du Solstice|mega|penguin|#1e293b|#fde68a');
  butin('aura', 'sgboss|Aurore du Solstice|mega|snow stars comets arcs|#fde68a|#93c5fd');
  choré('br2', 'Pas Sigma', 'ultra', ['🗿', '😎'], ['', 'scale(1,.86) translateY(6%)', 'translateX(-10%) rotate(-6deg)', 'translateX(10%) rotate(6deg)', 'translateY(-14%) scale(.92,1.1)', 'rotate(360deg)']);
  butin('frame', 'brq2|Cadre Ohio|ultra|dash gems|neon|🚂');
  butin('aura', 'brboss|Aura +1000|legendaire|stars spiral notes|#22d3ee|#f0abfc');
  butin('pet', 'au1|Petite Pousse|mega|leaf|#4ade80|#166534');
  choré('auq1', 'Valse des bourgeons', 'mega', ['🌱', '🌸'], ['', 'translateY(-12%) scale(.92,1.12)', 'rotate(-14deg) translateX(-8%)', 'rotate(14deg) translateX(8%)', 'translateY(-20%) rotate(360deg)', 'scale(1.16,.84)']);
  butin('frame', 'auboss|Couronne d\'Aube|mega|mega dash tri|rose|🌅');
  /* chapitres 19 et 20 : le finale, les plus beaux objets d'aventure (à gagner, jamais vendus) */
  butin('pet', 'lc1|Petite Chaîne Dorée|mega|ghost|#fde68a|#ffffff|#f59e0b');
  choré('lcq1', 'Pas des chaînes', 'mega', ['⛓️', '✨'], ['', 'translateY(-12%) rotate(-8deg)', 'translateX(12%) rotate(10deg)', 'rotate(180deg) translateY(-10%)', 'rotate(360deg)', 'scale(1.14,.86)']);
  butin('frame', 'lcboss|Sceau de la Citadelle|mega|mega dash tri gems|or|🏰');
  butin('aura', 'lc9|Lien indéfectible|mega|stars rays arcs rings|#fde68a|#f472b6');
  butin('pet', 'tw1|Petit Vagabond|mega|ghost|#fde68a|#ffffff|#38bdf8');
  choré('twq3', 'Danse de la marée', 'mega', ['🌊', '✨'], ['', 'translateY(-14%) rotate(-10deg)', 'translateX(12%) rotate(12deg)', 'rotate(180deg) translateY(-10%)', 'rotate(360deg)', 'scale(1.16,.84)']);
  butin('frame', 'twboss|Couronne du Commencement|mega|mega dash tri gems twin|or|🌅');
  butin('aura', 'tw17|Aube des Vingt Pierres|mega|stars spiral rays arcs rings|#fde68a|#a5b4fc');

  /* ── Écritures : 30 + 30 + 30 ── */
  const WCSS = [];
  const NAMES = { ultra: ['Corail', 'Menthe', 'Lavande', 'Citron', 'Framboise', 'Océan', 'Cuivre', 'Argent', 'Cerise', 'Pistache', 'Azur', 'Pêche', 'Prune', 'Kiwi', 'Rubis pur', 'Saphir pur', 'Ombre violette', 'Halo doré', 'Craie', 'Contour rose', 'Contour bleu', 'Relief orange', 'Relief jade', 'Double néon', 'Pastel', 'Chocolat', 'Camouflage', 'Pointillés', 'Rayures marines', 'Marbre'],
    legendaire: ['Lave coulante', 'Vague bleue', 'Aurore', 'Soleil couchant', 'Toxique', 'Barbe à papa', 'Métal liquide', 'Dragon vert', 'Sang royal', 'Nébuleuse rose', 'Banquise vivante', 'Or en fusion', 'Cyber', 'Tropical', 'Vampire', 'Sirène', 'Éclipse', 'Plasma', 'Feu bleu', 'Feu vert', 'Disco', 'Hologramme', 'Chrome', 'Laser rose', 'Orage violet', 'Miel brillant', 'Lagon', 'Phosphore', 'Braise sombre', 'Prisme'],
    mega: ['Tsunami', 'Pluie de météores', 'Trampoline royal', 'Tornade sacrée', 'Battement divin', 'Fantôme spectral', 'Séisme cosmique', 'Roue stellaire', 'Dragon ondulant', 'Feu d\'artifice', 'Amour explosif', 'Blizzard vivant', 'Venin suprême', 'Soleil rebondissant', 'Vampire éternel', 'Diamant tournoyant', 'Sirène des abysses', 'Néon fou', 'Phénix dansant', 'Galaxie en spirale', 'Roi pirate', 'Licorne magique', 'Volcan', 'Étoile filante', 'Cyber-glitch royal', 'Jungle vivante', 'Ovni', 'Champion du monde', 'Cœur de lave', 'Empereur absolu'] };
  const WP = Object.keys(PAL);
  const MFX = ['wwave', 'wm-jump', 'wm-flip', 'wm-pulse', 'wm-swing', 'wm-ghost', 'wm-shake', 'wm-spin', 'wm-wave2', 'wm-pop'];
  const MIC = [['🌊', '💧'], ['☄️', '✨'], ['👑', '🎉'], ['🌪️', '💨'], ['💖', '💗'], ['👻', '💫'], ['🪐', '💥'], ['🎡', '⭐'], ['🐉', '🔥'], ['🎆', '🎇'], ['💘', '💥'], ['❄️', '⛄'], ['🐍', '☠️'], ['☀️', '🌟'], ['🦇', '🩸'], ['💎', '✨'], ['🧜', '🐚'], ['💡', '⚡'], ['🪶', '🔥'], ['🌌', '⭐'], ['🏴‍☠️', '💰'], ['🦄', '🌈'], ['🌋', '🔥'], ['🌠', '✨'], ['👾', '🤖'], ['🌿', '🦜'], ['🛸', '👽'], ['🏆', '🥇'], ['❤️‍🔥', '🔥'], ['⚜️', '👑']];
  const clip = '-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent;text-shadow:none!important;';
  [U, L, M].forEach((rar, ri) => NAMES[rar].forEach((n, i) => {
    const k = 'x' + (WRITES.length + 1), p = PAL[WP[(i * 5 + ri * 3 + Math.floor(i / 16)) % WP.length]], a = p[0], b = p[1], c = p[2], s = '.wn-' + k;
    add(WRITES, 'write', 'wr', { [rar]: { ultra: 900, legendaire: 1800, mega: 3300 }[rar] }, [[n, rar, k, rar === M ? MIC[i] : []]]);
    if (rar === U) WCSS.push([
      s + '{color:' + a + '!important;text-shadow:0 0 4px ' + b + ',0 0 10px ' + b + '}', s + '{' + clip + 'background:linear-gradient(180deg,' + a + ' 30%,' + b + ');filter:drop-shadow(0 1px 0 ' + c + ')}',
      s + '{color:' + a + '!important;text-shadow:1px 1px 0 ' + b + ',2px 2px 0 ' + b + ',3px 3px 0 ' + c + '}', s + '{color:' + a + '!important;-webkit-text-stroke:3px ' + c + ';paint-order:stroke fill;text-shadow:0 0 8px ' + b + '}',
      s + '{' + clip + 'background:repeating-linear-gradient(' + (45 + i * 11) + 'deg,' + a + ' 0 5px,' + b + ' 5px 10px);filter:drop-shadow(0 1px 0 ' + c + ')}'][i % 5]);
    else if (rar === L) WCSS.push(s + '{' + clip + 'background:' + ['linear-gradient(90deg,' + a + ',' + b + ',#fff,' + b + ',' + a + ')', 'repeating-linear-gradient(115deg,' + a + ' 0,' + b + ' 12.5%,' + a + ' 25%)', 'linear-gradient(100deg,' + b + ' 35%,#fff 50%,' + b + ' 65%)'][i % 3] + ';background-size:200% 100%!important;filter:drop-shadow(0 0 ' + (4 + i % 3 * 2) + 'px ' + b + ');animation:wslide ' + (1.2 + (i % 5) * .45) + 's linear infinite' + (i % 4 === 3 ? ',wm-glow 1s ease-in-out infinite alternate' : '') + '}');
    else {
      const fx = MFX[i % MFX.length], dur = (.9 + (i % 4) * .3).toFixed(1), grad = i >= 10;
      WCSS.push(s + ' tpl{' + (grad ? clip + 'background:linear-gradient(' + (i % 2 ? 0 : 90) + 'deg,' + b + ',' + a + ' 50%,' + (i >= 20 ? '#fff' : b) + ');filter:drop-shadow(0 0 6px ' + b + ');' : 'color:' + a + ';text-shadow:0 0 4px ' + b + ',0 0 10px ' + b + (i >= 5 ? ',2px 2px 0 ' + c : '') + ';') + 'animation:' + fx + ' ' + dur + 's ease-in-out infinite!important;animation-delay:calc(var(--i) * -' + (.07 + (i % 3) * .05).toFixed(2) + 's)!important}' +
        s + ' tpl::after{content:"' + MIC[i][0] + '";position:absolute;left:50%;top:-.6em;font-size:.5em;-webkit-text-fill-color:initial;transform:translateX(-50%);opacity:0;text-shadow:none;animation:wember ' + (1 + i % 3 * .3) + 's ease-out infinite;animation-delay:calc(var(--i) * -.31s);pointer-events:none}' +
        (i % 2 ? s + '::before{content:"' + MIC[i][1] + ' ";font-size:.7em}' : s + '::after{content:" ' + MIC[i][1] + '";font-size:.7em}'));
    }
  }));

  /* feuille de style fabriquée par le code (nouvelles danses et écritures) */
  (function () {
    if (typeof document === 'undefined' || !document.head || !document.createElement) return;
    const D = ':is(.pj.joy,.pj.party,.scbox.dprev) ', out = WCSS.slice();
    KEY.forEach(([k, f]) => { const n = f.length; out.push('.av.dn-' + k + '{--dn:dn-' + k + '}', '@keyframes dn-' + k + '{' + f.map((t, i) => Math.round(i * 100 / n) + '%{transform:' + (t || 'none') + '}').join('') + '100%{transform:' + (f[0] || 'none') + '}}'); });
    const PARTS = ['aLu', 'aLf', 'aRu', 'aRf', 'lLu', 'lLf', 'lRu', 'lRf'];
    POSES.forEach(([k, steps]) => {
      /* deux tours de la chorégraphie entre la sortie du cadre (14 %) et le retour (88 %) */
      const loop = steps.length >= 6 ? steps : steps.concat(steps), n = loop.length, at = (i) => +(14 + i * 74 / (n - 1)).toFixed(1);
      const angle = (p, j) => { const left = j % 4 < 2, arm = j < 4, v = arm ? (left ? p.al : p.ar) : (left ? p.ll : p.lr), u = j % 2 === 0 ? v[0] : v[1] - v[0]; return left ? u : -u; };
      const rest = (j) => (j < 4 && j % 2 === 0 ? (j % 4 < 2 ? 10 : -10) : 0);
      PARTS.forEach((name, j) => out.push('@keyframes ' + k + name + '{0%,6%{transform:rotate(' + rest(j) + 'deg)}' + loop.map((p, i) => at(i) + '%{transform:rotate(' + angle(p, j) + 'deg)}').join('') + '95%,100%{transform:rotate(' + rest(j) + 'deg)}}', D + '.av.dnc.dn-' + k + ' .' + name + '{animation:' + k + name + ' 6s ease-in-out infinite}'));
      out.push('@keyframes ' + k + 'b{0%,6%{transform:none}' + loop.map((p, i) => at(i) + '%{transform:rotate(' + p.b + 'deg)}').join('') + '95%,100%{transform:none}}', D + '.av.dnc.dn-' + k + ' .mbody{animation:' + k + 'b 6s ease-in-out infinite}');
      out.push('.av.dn-' + k + '{--dn:dnP-' + k + '}', '@keyframes dnP-' + k + '{0%,100%{transform:none}6%{transform:scale(1.15,.82)}' + loop.map((p, i) => at(i) + '%{transform:translate(' + p.x + '%,' + p.y + '%) scale(' + p.s + ',' + (p.s * p.sy).toFixed(2) + ')}').join('') + '95%{transform:none}}');
    });
    const el = document.createElement('style'); el.id = 'tp18css'; el.textContent = out.join('\n'); document.head.appendChild(el);
  })();

  /* membres articulés des danses connues : épaule → coude → main, hanche → genou → pied */
  const bar = (len, c, w, cap) => '<path d="M0 0 L0 ' + len + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="' + cap + '"/>';
  /* contour et couleur d'un membre en deux morceaux, sans trait au milieu du coude ou du genou */
  const joint = (x, y, up, low, l1, l2, c, end) => '<g transform="translate(' + x + ' ' + y + ')"><g class="' + up + '">' + bar(l1, '#1b1530', 27, 'round') + bar(l1, c, 19, 'round') +
    '<g transform="translate(0 ' + l1 + ')"><g class="' + low + '">' + bar(l2, '#1b1530', 27, 'butt') + '<circle cy="' + l2 + '" r="13.5" fill="#1b1530"/>' + bar(l2, c, 19, 'round') + '<circle r="9.5" fill="' + c + '"/>' + end + '</g></g></g></g>';
  const onFoot = (sh, x, y, dir, k) => '<g class="mshoe" transform="translate(' + x + ' ' + y + ') scale(' + dir * k + ' ' + k + ')">' + shoeSvg(sh) + '</g>';
  const onHand = (gl, x, y, up) => '<g class="mglove' + (gl.rar === 'ultraleg' ? ' shiny' : '') + '" style="--gc:' + gl.c[1] + '" transform="translate(' + x + ' ' + y + ') scale(1.2)">' + gloveSvg(gl, up) + '</g>';
  function rig(svg, sh, gl) {
    const col = (svg.match(/<path d="M38 294 [^>]*?fill="([^"]+)"/) || [])[1] || '#6d5bd0';
    const leg = (x, s) => joint(x, 276, 'l' + s + 'u', 'l' + s + 'f', 38, 36, '#4338ca', sh ? onFoot(sh, s === 'L' ? -5 : 5, 34, s === 'L' ? -1 : 1, 1.12) : '<ellipse cx="' + (s === 'L' ? -7 : 7) + '" cy="38" rx="17" ry="10" fill="#1b1530"/>');
    const arm = (x, s) => joint(x, 206, 'a' + s + 'u', 'a' + s + 'f', 58, 54, col, gl ? onHand(gl, 0, 58, false) : '<circle cx="0" cy="58" r="15" fill="#f2b98d" stroke="#1b1530" stroke-width="4"/>');
    return svg.replace(/(<svg[^>]*>)/, (m) => m + '<g class="mrig">' + leg(78, 'L') + leg(122, 'R') + '</g><g class="mbody">').replace(/<\/svg>\s*$/, '<g class="mrig">' + arm(62, 'L') + arm(138, 'R') + '</g></g></svg>');
  }

  /* v1.9 : chaussures et gants. Une chaussure est dessinée de profil, pointe vers la droite, semelle en bas (cadre -20…32 × -18…18).
     Un gant est dessiné poignet en haut et doigts vers le bas (cadre -20…20). Aucun logo ni modèle de marque. */
  const SHOES = [], GLOVES = [], K0 = '#1b1530';
  const sp = (d, f, w, e) => '<path d="' + d + '" fill="' + f + '" stroke="' + K0 + '" stroke-width="' + (w === undefined ? 2 : w) + '" stroke-linejoin="round" stroke-linecap="round"' + (e || '') + '/>';
  const ln = (d, c, w) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const dot = (x, y, r, f, w) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (w ? ' stroke="' + K0 + '" stroke-width="' + w + '"' : '') + '/>';
  const shine = (x, y, s) => sp('M' + x + ' ' + (y - s) + 'Q' + x + ' ' + y + ' ' + (x + s) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + s) + 'Q' + x + ' ' + y + ' ' + (x - s) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - s) + 'Z', '#fff', 0);
  const UPPER = 'M-15 -10 Q-6 -13 -1 -7 Q8 1 19 1 Q28 3 27 10 L-16 10 Q-18 -2 -15 -10Z';
  const sole = (c, y, h) => sp('M-17 ' + y + ' L27 ' + y + ' Q29 ' + (y + h) + ' 22 ' + (y + h) + ' L-13 ' + (y + h) + ' Q-19 ' + (y + h) + ' -17 ' + y + 'Z', c);
  const boot = (c) => sp('M-14 -17 L4 -17 L5 -4 Q10 0 19 1 Q28 3 27 10 L-15 10Z', c);
  const claws = (c, y) => [[20, y - 6], [26, y], [23, y + 5]].map((p) => sp('M' + p[0] + ' ' + p[1] + ' q8 0 9 7 q-5 -3 -10 -1z', c, 1.4)).join('');
  const marks = (kind, c) => (kind === 'spots' ? [[-8, -2], [3, 5], [14, 6], [-10, 6]].map((p) => dot(p[0], p[1], 2.6, c)).join('')
    : kind === 'stripes' ? ln('M-9 -8 l3 9 M-1 -6 l3 10 M8 0 l2 8', c, 2.6)
    : kind === 'scales' ? [[-9, -2], [-2, 1], [5, 4], [-6, 5], [12, 6]].map((p) => ln('M' + (p[0] - 3) + ' ' + p[1] + ' q3 4 6 0', c, 1.6)).join('')
    : kind === 'flames' ? sp('M-14 9 Q-12 -4 -7 3 Q-5 -8 1 2 Q4 -3 7 9Z', c, 0)
    : kind === 'stars' ? shine(-7, -2, 4) + shine(8, 4, 3) : '');
  const SHOE = {
    basic: (a) => sp(UPPER, a, 2.4) + sole('#6b6b70', 9, 6),
    sneak1: (a, b) => sp(UPPER, a) + ln('M-12 4 Q2 7 20 4', b, 3.2) + sole('#f4f4f5', 9, 5) + ln('M-3 -6 l5 -2 M1 -3 l5 -2', '#f4f4f5', 1.6),
    sneak2: (a, b) => sp(UPPER, a) + ln('M-9 8 L-1 -5 M0 9 L8 -1', b, 3.2) + sole('#f4f4f5', 9, 5),
    air: (a, b, c) => sp(UPPER, a) + sp('M-15 2 Q-2 -4 8 5 Q16 9 26 7 L26 10 L-16 10Z', b, 1.2) + sole(c, 8, 9) + [[-10, 12.5], [-2, 12.5], [6, 12.5]].map((p) => '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.4" ry="2.6" fill="#e0f2fe" stroke="' + K0 + '" stroke-width="1"/>').join('') + ln('M-3 -7 l6 -2 M1 -3 l6 -2', '#fff', 1.8) + shine(21, -8, 5),
    clog: (a, b) => sp('M-14 -3 Q-12 -9 -3 -7 Q4 -12 17 -9 Q30 -5 29 6 Q29 13 20 13 L-12 13 Q-19 12 -17 4Z', a) + ln('M-15 -1 Q-2 -14 6 -6', b, 4) + [[6, -3], [13, -3], [20, -1], [10, 2], [17, 4], [23, 4]].map((p) => dot(p[0], p[1], 1.9, K0)).join('') + dot(-8, 1, 3.4, b, 1.2) + ln('M-14 9 L25 9', b, 2) + shine(24, -11, 5),
    slide: (a, b, c) => sp('M-13 -17 L3 -17 L3 -2 Q12 -1 20 3 Q27 6 22 9 L-13 9 Q-17 0 -13 -4Z', c) + ln('M-13 -13 L3 -13 M-13 -9 L3 -9', a, 2.4) + sole(a, 8, 7) + sp('M-5 8 L-1 -2 Q7 -4 13 2 L16 8Z', a) + ln('M3 1 L7 6 M7 0 L11 5', b, 2.2) + shine(21, -9, 5),
    foot: (a, b) => sp(UPPER, a) + ln('M-12 3 Q4 8 22 2', b, 3) + sole(b, 9, 3.5) + [-11, -3, 12, 21].map((x) => sp('M' + (x - 2.4) + ' 12.5 L' + (x + 2.4) + ' 12.5 L' + x + ' 18Z', '#e5e7eb', 1.2)).join(''),
    crampon: (a, b) => boot(a) + sole('#374151', 9, 4) + ln('M-8 -11 L1 -7 M-8 -5 L2 -1 M1 -11 L-8 -7', b, 1.8) + [-13, -5, 4, 13, 22].map((x) => sp('M' + (x - 3) + ' 13 L' + (x + 3) + ' 13 L' + x + ' 19Z', '#cbd5e1', 1.2)).join('') + sp('M25 12 L34 17 L26 15Z', '#cbd5e1', 1.2),
    fins: (a, b) => sp('M-2 0 Q14 -6 34 -12 Q30 2 36 16 Q14 11 -2 12Z', a) + ln('M6 3 L30 -5 M7 6 L31 8', b, 2) + sp('M-15 -8 Q-4 -12 4 0 L6 11 L-16 11Z', b),
    skate: (a, b) => boot(a) + ln('M-8 -10 L1 -7 M-8 -4 L3 0', b, 2) + ln('M-9 11 L-9 15 M17 11 L17 15', '#94a3b8', 3) + ln('M-17 16.5 L23 16.5 Q30 16 29 11', '#e5e7eb', 3),
    roller: (a, b) => boot(a) + ln('M-8 -10 L2 -6 M-8 -4 L4 1', b, 2) + sole(b, 8, 3.5) + [-10, 1, 12, 22].map((x) => dot(x, 15, 4.6, '#fde047', 1.8)).join(''),
    ski: (a, b) => boot(a) + ln('M-13 -8 L4 -8 M-13 0 L9 0', b, 3) + sp('M-20 11 L28 11 Q35 10 36 3 L39 4 Q38 15 28 16 L-20 16Z', b),
    ballet: (a, b) => sp('M-15 0 Q-8 -3 -2 2 Q10 6 27 5 Q31 12 20 12 L-13 12 Q-18 8 -15 0Z', a) + ln('M-12 0 L2 -15 M-1 3 L-14 -13 M-14 -13 L2 -15', b, 2.2) + dot(-3, 3, 2.2, b),
    bowling: (a, b) => sp(UPPER, a) + sp('M-3 -6 Q6 2 14 1 L10 10 L-6 10Z', b, 1.2) + sole('#7c2d12', 9, 5) + ln('M-1 -4 l5 -1 M3 -1 l5 -1', '#fff', 1.6),
    rain: (a, b) => boot(a) + sp('M-15 -18 L5 -18 L5 -13 L-15 -13Z', b) + sole(b, 9, 5) + ln('M-9 -9 L-9 2', '#ffffff88', 3),
    snowshoe: (a, b) => '<ellipse cx="5" cy="12" rx="27" ry="7" fill="none" stroke="' + b + '" stroke-width="4"/>' + ln('M-14 8 L18 17 M-6 17 L24 8 M5 6 L5 18', '#e5e7eb', 1.4) + boot(a),
    clown: (a, b) => sp('M-14 -9 Q-4 -12 2 -3 Q8 -2 12 -2 Q36 -14 38 5 Q38 14 24 13 L-14 12 Q-19 2 -14 -9Z', a) + dot(25, -2, 5, b, 1.6) + sole('#fde047', 11, 5) + ln('M-6 -7 Q0 -12 4 -5 M-6 -7 Q-12 -12 -8 -3', b, 2.4),
    cowboy: (a, b) => sp('M-13 -18 Q-5 -13 4 -18 L5 -3 Q12 0 20 2 L33 9 L33 11 L-14 11Z', a) + ln('M-8 -11 Q-4 -4 0 -11', b, 2) + sole('#3f2410', 9, 3.5) + sp('M-15 11 L-8 11 L-9 17 L-14 17Z', '#3f2410', 1.4) + dot(-20, 8, 4, '#fde047', 1.4) + ln('M-20 2 V14 M-26 8 H-15', '#b45309', 1.2),
    wood: (a, b) => sp('M-16 -3 Q-6 -9 2 -4 Q16 -10 26 -4 Q31 -2 34 -9 Q36 14 20 15 L-12 15 Q-20 12 -16 -3Z', a) + ln('M-8 5 Q6 9 22 4', b, 2) + dot(14, -1, 2.6, b) + '<ellipse cx="-7" cy="-4" rx="8" ry="3" fill="' + K0 + '"/>',
    hoof: (a, b, m, c) => sp('M-10 -16 L7 -16 Q9 -4 14 1 L-15 1 Q-9 -6 -10 -16Z', a) + marks(m, c) + sp('M-15 1 L14 1 L20 14 Q2 19 -19 14Z', b) + ln('M1 6 L2 15', '#ffffff55', 1.6) + ln('M-14 2 L13 2', '#ffffff66', 1.4),
    paw: (a, b, m, c) => sp('M-13 -15 L5 -15 Q6 -4 15 -1 Q29 2 27 11 Q26 15 18 15 L-10 15 Q-19 13 -16 2Z', a) + marks(m, c) + ln('M13 15 q-1 -6 3 -8 M21 14 q0 -5 3 -6', K0, 1.6) + [4, 13, 22].map((x) => '<ellipse cx="' + x + '" cy="14" rx="3" ry="1.8" fill="' + b + '"/>').join(''),
    claw: (a, b, m, c) => sp('M-13 -15 L5 -15 Q4 -3 14 0 Q25 1 25 9 L22 14 L-12 14 Q-19 8 -14 -2Z', a) + marks(m, c) + claws(b, 7) + sp('M-14 4 L-24 9 L-14 12Z', b, 1.4),
    bird: (a, b, m, c) => ln('M-6 -16 Q0 -4 -2 6', K0, 11) + ln('M-6 -16 Q0 -4 -2 6', a, 7) + marks(m, c) + ['M-2 6 L26 3', 'M-2 7 L22 15', 'M-2 7 L8 16', 'M-2 7 L-17 13'].map((d) => ln(d, K0, 7.5) + ln(d, a, 4)).join('') + [[26, 3], [22, 15], [8, 16], [-17, 13]].map((p) => sp('M' + p[0] + ' ' + (p[1] - 2) + ' l7 2 l-6 3z', b, 1)).join(''),
    web: (a, b, m, c) => ln('M-5 -15 L-3 3', K0, 11) + ln('M-5 -15 L-3 3', a, 7) + sp('M-7 2 Q8 -3 30 0 Q22 5 27 9 Q18 10 20 16 Q4 11 -14 15 Q-12 6 -7 2Z', a) + marks(m, c) + ln('M-3 5 L24 3 M-3 6 L19 13', b, 1.8),
    stump: (a, b, m, c) => sp('M-12 -16 L10 -16 Q12 0 20 8 L20 15 L-18 15 L-18 8 Q-10 0 -12 -16Z', a) + marks(m, c) + [-11, 0, 11].map((x) => sp('M' + (x - 4.5) + ' 15 Q' + x + ' 5 ' + (x + 4.5) + ' 15Z', b, 1.2)).join(''),
    longfoot: (a, b, m, c) => sp('M-14 -14 L2 -14 Q0 -2 10 3 Q26 4 38 9 Q40 15 30 15 L-12 15 Q-20 6 -14 -14Z', a) + marks(m, c) + ln('M29 15 q0 -5 5 -5', b, 2)
  };
  const shoeSvg = (it) => SHOE[it.style](it.c[0], it.c[1], it.c[2], it.c[3]);
  const wear = (list, kind, pre, rar, price, rows2) => rows2.forEach(([n, style, c]) => list.push({ id: pre + String(list.length + 1).padStart(2, '0'), kind, name: n, rar, style, c, price }));
  wear(SHOES, 'shoes', 'sh', 'epique', 250, [['gris', '#9ca3af'], ['noir', '#2b2b33'], ['blanc', '#e5e7eb'], ['bleu', '#2563eb'], ['rouge', '#dc2626']].map(([n, c]) => ['Chaussure moche ' + n, 'basic', [c]]));
  wear(SHOES, 'shoes', 'sh', 'elite', 450, [['rouge', '#dc2626', 'blanche', '#fff'], ['bleue', '#2563eb', 'blanche', '#fff'], ['verte', '#16a34a', 'blanche', '#fff'], ['jaune', '#facc15', 'noire', '#1f2937'], ['rose', '#ec4899', 'blanche', '#fff'], ['violette', '#7c3aed', 'jaune', '#fde047'], ['orange', '#f97316', 'noire', '#1f2937'], ['noire', '#27272f', 'rouge', '#ef4444'], ['blanche', '#f1f5f9', 'bleue', '#2563eb'], ['turquoise', '#14b8a6', 'blanche', '#fff']]
    .flatMap(([n, a, s, b]) => [['Basket ' + n + ', une bande ' + s, 'sneak1', [a, b]], ['Basket ' + n + ', deux bandes', 'sneak2', [a, b]]]));
  wear(SHOES, 'shoes', 'sh', 'ultra', 900, [
    ['Sabots de cheval', 'hoof', ['#8b5a2b', '#2b2018']], ['Sabots de licorne', 'hoof', ['#fdf2f8', '#f0abfc', 'stars', '#f472b6']], ['Sabots de cerf', 'hoof', ['#b7793e', '#4a2f1b', 'spots', '#fde9c8']], ['Sabots de vache', 'hoof', ['#f8fafc', '#57534e', 'spots', '#1f2937']], ['Sabots de zèbre', 'hoof', ['#f8fafc', '#27272a', 'stripes', '#111827']], ['Sabots de faune', 'hoof', ['#7c5a3a', '#292524', 'stripes', '#a98260']], ['Sabots de centaure doré', 'hoof', ['#fbbf24', '#b45309', 'stars', '#fff']], ['Sabots du Minotaure', 'hoof', ['#5b3420', '#0c0a09', 'stripes', '#3b2012']],
    ['Pattes de lion', 'paw', ['#eab308', '#fde68a']], ['Pattes de tigre', 'paw', ['#fb923c', '#fecaca', 'stripes', '#1f2937']], ['Pattes de loup', 'paw', ['#9ca3af', '#e5e7eb']], ['Pattes d\'ours', 'paw', ['#7c4a21', '#d6a878']], ['Pattes de panda', 'paw', ['#27272a', '#f9a8d4']], ['Pattes de léopard', 'paw', ['#fcd34d', '#fde68a', 'spots', '#57341a']], ['Pattes de yéti', 'paw', ['#e0f2fe', '#7dd3fc', 'stripes', '#bae6fd']], ['Pattes de Cerbère', 'paw', ['#3f3f46', '#ef4444', 'flames', '#dc2626']],
    ['Pieds de dragon vert', 'claw', ['#22c55e', '#fef3c7', 'scales', '#14532d']], ['Pieds de dragon rouge', 'claw', ['#ef4444', '#fde047', 'scales', '#7f1d1d']], ['Pieds de dragon de glace', 'claw', ['#7dd3fc', '#ffffff', 'scales', '#1d4ed8']], ['Pieds de T-Rex', 'claw', ['#84a34a', '#e7e5e4', 'spots', '#4d6327']], ['Pieds de crocodile', 'claw', ['#4d7c0f', '#fef9c3', 'scales', '#1a2e05']], ['Pieds de basilic', 'claw', ['#a3e635', '#581c87', 'scales', '#3f6212']],
    ['Serres d\'aigle', 'bird', ['#facc15', '#1f2937']], ['Pattes de poule', 'bird', ['#fb923c', '#fde9c8']], ['Serres de phénix', 'bird', ['#f97316', '#fde047', 'stars', '#fff']], ['Serres de griffon', 'bird', ['#d4a017', '#78350f', 'stripes', '#92400e']],
    ['Palmes de canard', 'web', ['#fb923c', '#c2410c']], ['Pattes de grenouille', 'web', ['#4ade80', '#15803d', 'spots', '#166534']],
    ['Pieds d\'éléphant', 'stump', ['#a1a1aa', '#f4f4f5']], ['Pieds de kangourou', 'longfoot', ['#d6a15f', '#57341a']]
  ]);
  wear(SHOES, 'shoes', 'sh', 'legendaire', 1800, [
    ['Crampons de foot rouges', 'foot', ['#ef4444', '#fff']], ['Crampons de foot bleus', 'foot', ['#2563eb', '#fde047']], ['Crampons de foot verts fluo', 'foot', ['#a3e635', '#111827']],
    ['Crampons d\'alpiniste orange', 'crampon', ['#f97316', '#111827']], ['Crampons d\'alpiniste rouges', 'crampon', ['#b91c1c', '#fde047']], ['Crampons d\'alpiniste bleus', 'crampon', ['#0369a1', '#e0f2fe']],
    ['Palmes de plongée jaunes', 'fins', ['#facc15', '#1f2937']], ['Palmes de plongée bleues', 'fins', ['#38bdf8', '#1e3a8a']], ['Patins à glace', 'skate', ['#f8fafc', '#2563eb']],
    ['Rollers roses', 'roller', ['#ec4899', '#7c3aed']], ['Rollers noirs', 'roller', ['#27272a', '#22d3ee']], ['Chaussures de ski', 'ski', ['#dc2626', '#e5e7eb']], ['Chaussons de danse classique', 'ballet', ['#f9a8d4', '#db2777']],
    ['Chaussures de bowling', 'bowling', ['#dc2626', '#2563eb']], ['Bottes de pluie jaunes', 'rain', ['#fde047', '#15803d']], ['Bottes de pluie grenouille', 'rain', ['#22c55e', '#facc15']], ['Raquettes à neige', 'snowshoe', ['#7c4a21', '#a16207']],
    ['Chaussures de clown géantes', 'clown', ['#ef4444', '#2563eb']], ['Bottes de cowboy à éperons', 'cowboy', ['#a0522d', '#fde047']], ['Sabots en bois', 'wood', ['#d6a15f', '#7c4a21']]
  ]);
  wear(SHOES, 'shoes', 'sh', 'mega', 4500, [
    ['Baskets à bulles Aurore', 'air', ['#312e81', '#22d3ee', '#a78bfa']], ['Baskets à bulles Braise', 'air', ['#18181b', '#f97316', '#ef4444']], ['Baskets à bulles Or', 'air', ['#fef3c7', '#f59e0b', '#fde047']], ['Baskets à bulles Océan', 'air', ['#0c4a6e', '#2dd4bf', '#e0f2fe']], ['Baskets à bulles Bonbon', 'air', ['#fdf2f8', '#ec4899', '#67e8f9']],
    ['Sabots à trous Lime', 'clog', ['#a3e635', '#7c3aed']], ['Sabots à trous Flamant', 'clog', ['#f472b6', '#22d3ee']], ['Sabots à trous Soleil', 'clog', ['#fde047', '#ef4444']], ['Sabots à trous Galaxie', 'clog', ['#4c1d95', '#e879f9']], ['Sabots à trous Lagon', 'clog', ['#22d3ee', '#f97316']],
    ['Claquettes-chaussettes classiques', 'slide', ['#27272a', '#fff', '#f8fafc']], ['Claquettes-chaussettes Champion', 'slide', ['#f59e0b', '#1f2937', '#fef3c7']], ['Claquettes-chaussettes Royales', 'slide', ['#7c3aed', '#fde047', '#ede9fe']], ['Claquettes-chaussettes Feu', 'slide', ['#dc2626', '#fde047', '#27272a']], ['Claquettes-chaussettes Menthe', 'slide', ['#14b8a6', '#fff', '#ccfbf1']]
  ]);

  const GSHAPE = 'M-10 -14 L10 -14 L10 -5 Q19 -4 18 5 Q17 10 12 7 L12 11 Q12 18 6.5 16 Q3 20 -2 17 Q-7 20 -10 15 Q-15 14 -13 4 Q-13 -3 -10 -5Z';
  const gbase = (a, b) => sp(GSHAPE, a, 2.2) + ln('M-5 8 L-5 15 M1 9 L1 16 M7 8 L7 14', '#00000055', 1.4) + sp('M-11 -17 L11 -17 L11 -10 L-11 -10Z', b, 2);
  const GLOVE = {
    plain: (a, b) => gbase(a, b),
    theme: (a, b) => gbase(a, b) + ln('M-9 -7 L9 -7', b, 2),
    glow: (a, b) => gbase(a, b) + ln('M-7 -3 Q-9 5 -6 10', '#ffffffcc', 3) + shine(5, -1, 5) + shine(-3, 7, 3),
    s67: (a, b) => gbase(a, b)
  };
  /* up : gant tourné doigts vers le haut (main levée) ; le dessin tourne, l'inscription reste à l'endroit */
  const gloveSvg = (it, up) => (up ? '<g transform="rotate(180)">' : '<g>') + GLOVE[it.style](it.c[0], it.c[1]) + '</g>' +
    (it.c[2] ? '<text x="0" y="' + (up ? -1 : 5) + '" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="' + (it.style === 's67' ? 9.5 : 12) + '"' + (it.style === 's67' ? ' fill="' + it.c[2] + '" stroke="' + K0 + '" stroke-width=".6" paint-order="stroke">67' : ' fill="#fff">' + it.c[2]) + '</text>' : '');
  wear(GLOVES, 'glove', 'gl', 'ultra', 1500, [['rouges', '#dc2626'], ['bleus', '#2563eb'], ['verts', '#16a34a'], ['jaunes', '#facc15'], ['roses', '#ec4899'], ['violets', '#7c3aed'], ['orange', '#f97316'], ['noirs', '#27272f'], ['blancs', '#f1f5f9'], ['turquoise', '#14b8a6'], ['marron', '#8b5a2b'], ['gris', '#9ca3af']].map(([n, c]) => ['Gants ' + n, 'plain', [c, c]]));
  wear(GLOVES, 'glove', 'gl', 'legendaire', 2500, [['Néon', '#1e1b4b', '#22d3ee', '⚡'], ['Halloween', '#f97316', '#27272a', '🎃'], ['Noël', '#dc2626', '#f8fafc', '🎄'], ['Pâques', '#a5f3fc', '#f9a8d4', '🐣'], ['Saint-Valentin', '#f43f5e', '#fecdd3', '💘'], ['Plage', '#38bdf8', '#fde68a', '🌴'], ['Ski', '#e0f2fe', '#1d4ed8', '⛷️'], ['Enfer', '#7f1d1d', '#f97316', '🔥'], ['Jungle', '#166534', '#a3e635', '🐒'], ['Espace', '#1e1b4b', '#a78bfa', '🚀'], ['Pirates', '#27272a', '#dc2626', '☠️'], ['Cyber', '#0f172a', '#e879f9', '🤖'], ['Far West', '#a16207', '#78350f', '🤠'], ['Château', '#64748b', '#fde047', '🏰'], ['Océan', '#0e7490', '#67e8f9', '🐠'], ['Bonbons', '#f9a8d4', '#38bdf8', '🍭'], ['Égypte', '#eab308', '#1d4ed8', '🐫'], ['Dinosaures', '#4d7c0f', '#fb923c', '🦖']].map(([n, a, b, e]) => ['Gants ' + n, 'theme', [a, b, e]]));
  wear(GLOVES, 'glove', 'gl', 'ultraleg', 4000, [['rubis', '#fb4b6b', '#fecdd3'], ['saphir', '#3b82f6', '#bfdbfe'], ['émeraude', '#10b981', '#bbf7d0'], ['or', '#fbbf24', '#fef9c3'], ['améthyste', '#a855f7', '#e9d5ff'], ['diamant', '#bae6fd', '#ffffff'], ['rose', '#f472b6', '#fce7f3'], ['lave', '#fb923c', '#fde047'], ['argent', '#cbd5e1', '#ffffff'], ['lagon', '#22d3ee', '#a7f3d0']].map(([n, a, b]) => ['Gants brillants ' + n, 'glow', [a, b]]));
  wear(GLOVES, 'glove', 'gl', 'mega', 6500, [['Nuit', '#18181b', '#fde047', '#fde047'], ['Neige', '#f8fafc', '#dc2626', '#dc2626'], ['Feu', '#dc2626', '#fde047', '#fde047'], ['Océan', '#1d4ed8', '#67e8f9', '#ffffff'], ['Or', '#fbbf24', '#7c2d12', '#7c2d12'], ['Galaxie', '#4c1d95', '#e879f9', '#ffffff'], ['Jungle', '#166534', '#fde047', '#fde047'], ['Bonbon', '#ec4899', '#67e8f9', '#ffffff'], ['Glace', '#a5f3fc', '#1e3a8a', '#1e3a8a'], ['Ombre', '#27272a', '#ef4444', '#ef4444']].map(([n, a, b, t]) => ['Gants 67 ' + n, 's67', [a, b, t]]));
  /* dessin d'un objet porté, pour la boutique et la petite vignette à côté du personnage */
  const wearSvg = (it) => (it.kind === 'shoes' ? '<svg viewBox="-28 -30 72 60" overflow="visible"><g transform="translate(-9 -8) scale(.82)" opacity=".92">' + shoeSvg(it) + '</g><g transform="translate(4 7)">' + shoeSvg(it) + '</g></svg>'
    : '<svg viewBox="-26 -24 52 48" overflow="visible"><g transform="translate(-9 -3) rotate(-14) scale(.9)">' + gloveSvg(it, true) + '</g><g transform="translate(10 3) rotate(12)">' + gloveSvg(it, true) + '</g></svg>');

  const ALL = [].concat(AURAS, FRAMES, DANCES, PETS, WRITES, SHOES, GLOVES), byId = {}; ALL.forEach((x) => { byId[x.id] = x; });
  /* ── dessins des auras ── */
  const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n, i)).join('');
  const LAYER = {
    halo: (a, b) => '<g class="ap"><circle cx="50" cy="50" r="49" fill="' + b + '" opacity=".22"/><circle cx="50" cy="50" r="42" fill="' + b + '" opacity=".3"/><circle cx="50" cy="50" r="34" fill="' + a + '" opacity=".38"/><circle cx="50" cy="50" r="45" fill="none" stroke="' + a + '" stroke-width="2.5"/></g>',
    rays: (a, b) => '<g class="as">' + ring(14, (d, i) => '<path d="M50 50 L46 1 L54 1Z" transform="rotate(' + d + ' 50 50)" fill="' + (i % 2 ? b : a) + '" opacity=".6"/>') + '</g>',
    orbit: (a, b) => '<circle cx="50" cy="50" r="44" fill="' + b + '" opacity=".16"/><g class="as"><circle cx="50" cy="50" r="45" fill="none" stroke="' + b + '" stroke-width="1.2" opacity=".7"/>' + ring(7, (d, i) => '<circle cx="50" cy="5" r="' + (i % 2 ? 3.4 : 5.6) + '" transform="rotate(' + d + ' 50 50)" fill="' + (i % 2 ? b : a) + '"/>') + '</g>',
    waves: (a, b) => [0, 1, 2].map((i) => '<circle class="aw" style="animation-delay:' + (-i * .8) + 's" cx="50" cy="50" r="48" fill="none" stroke="' + (i % 2 ? b : a) + '" stroke-width="3.5"/>').join('') + '<circle cx="50" cy="50" r="30" fill="' + b + '" opacity=".25"/>',
    flames: (a, b) => ring(11, (d, i) => '<g transform="rotate(' + (d) + ' 50 50)"><g class="af" style="animation-delay:' + (-(i % 5) * .17) + 's"><path d="M40 20 Q36 8 50 -6 Q49 4 58 8 Q66 16 58 22Z" fill="' + b + '" opacity=".85"/><path d="M45 19 Q44 11 50 4 Q56 12 54 19Z" fill="' + a + '"/></g></g>') + '<circle cx="50" cy="50" r="37" fill="' + b + '" opacity=".22"/>',
    stars: (a, b) => [[8, 22, 7], [92, 18, 5.5], [3, 62, 5], [97, 58, 7], [50, 0, 6], [22, 4, 4], [80, 90, 4.5], [16, 88, 5.5], [72, 4, 3.5]].map((p, i) => '<path class="at" style="animation-delay:' + (-i * .31) + 's" d="M' + p[0] + ' ' + (p[1] - p[2]) + 'Q' + p[0] + ' ' + p[1] + ' ' + (p[0] + p[2]) + ' ' + p[1] + 'Q' + p[0] + ' ' + p[1] + ' ' + p[0] + ' ' + (p[1] + p[2]) + 'Q' + p[0] + ' ' + p[1] + ' ' + (p[0] - p[2]) + ' ' + p[1] + 'Q' + p[0] + ' ' + p[1] + ' ' + p[0] + ' ' + (p[1] - p[2]) + 'Z" fill="' + (i % 2 ? b : a) + '"/>').join(''),
    rings: (a, b) => '<g class="as r2"><circle cx="50" cy="50" r="48" fill="none" stroke="' + a + '" stroke-width="2.5" stroke-dasharray="22 9"/></g><g class="as"><circle cx="50" cy="50" r="43" fill="none" stroke="' + b + '" stroke-width="3" stroke-dasharray="5 7"/></g>',
    comets: (a, b) => '<g class="as fast">' + ring(3, (d, i) => '<g transform="rotate(' + d + ' 50 50)"><path d="M50 -4 Q74 -2 86 14" fill="none" stroke="' + (i % 2 ? b : a) + '" stroke-width="3" stroke-linecap="round" opacity=".7"/><circle cx="86" cy="14" r="5.5" fill="#fff" stroke="' + a + '" stroke-width="2"/></g>') + '</g>',
    meh1: (a) => '<circle cx="50" cy="50" r="45" fill="' + a + '" opacity=".14"/>',
    meh2: (a) => '<g fill="' + a + '" opacity=".5"><circle cx="9" cy="40" r="1.8"/><circle cx="90" cy="64" r="1.4"/><circle cx="68" cy="7" r="1.6"/></g>',
    meh3: (a) => '<circle cx="50" cy="50" r="45" fill="none" stroke="' + a + '" stroke-width="1" stroke-dasharray="60 30" opacity=".35"/>',
    meh4: (a) => '<g fill="none" stroke="' + a + '" stroke-width="1.6" opacity=".3" stroke-linecap="round"><path d="M30 10 q6 -6 0 -12 M52 6 q6 -6 0 -12 M72 11 q6 -6 0 -12"/></g>',
    meh5: (a) => '<circle cx="92" cy="30" r="1.3" fill="' + a + '" opacity=".45"/>',
    bolts: (a, b) => ring(6, (d, i) => '<g transform="rotate(' + (d + 15) + ' 50 50)"><path class="at" style="animation-delay:' + (-i * .23) + 's" d="M52 -4 L43 12 L51 11 L45 26 L61 6 L52 7 L60 -4Z" fill="' + (i % 2 ? b : a) + '"/></g>')
  };
  /* v1.8 : petits motifs répartis en couronne, autour du cadre */
  const crown = (n, r, d, a, b, cls, k) => ring(n, (g, i) => '<g transform="rotate(' + (g + (k || 0)) + ' 50 50) translate(50 ' + (50 - r) + ')"><path class="' + cls + '" style="animation-delay:' + (-i * .27) + 's" d="' + d + '" fill="' + (i % 2 ? b : a) + '"/></g>');
  const spin = (inner, extra) => '<g class="as' + (extra || '') + '">' + inner + '</g>';
  Object.assign(LAYER, {
    petals: (a, b) => spin(crown(12, 46, 'M0 -10 Q8 -2 0 9 Q-8 -2 0 -10Z', a, b, 'at')),
    hearts: (a, b) => spin(crown(9, 48, 'M0 7 C-14 -3 -5 -12 0 -4 C5 -12 14 -3 0 7Z', a, b, 'at'), ' r2'),
    hex: (a, b) => spin(crown(10, 47, 'M-7 -4 L0 -8 L7 -4 L7 4 L0 8 L-7 4Z', a, b, 'at')),
    bubbles: (a, b) => spin(crown(11, 47, 'M-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M-3 -2 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0', a, b, 'at', 7), ' r2'),
    snow: (a, b) => spin(crown(9, 48, 'M-1.5 -9 h3 v6 l5 -3 1.5 3 -5 3 5 3 -1.5 3 -5 -3 v6 h-3 v-6 l-5 3 -1.5 -3 5 -3 -5 -3 1.5 -3 5 3z', a, b, 'at')),
    notes: (a, b) => spin(crown(8, 48, 'M1 -9 L9 -6 L9 -2 L3 -4 L3 5 A5 4 0 1 1 1 2Z', a, b, 'at')),
    shards: (a, b) => spin(crown(13, 46, 'M0 -14 L5 0 L0 7 L-5 0Z', a, b, 'at'), ' r2'),
    spikes: (a, b) => spin(crown(18, 44, 'M-5 3 L0 -15 L5 3Z', a, b, 'af2')),
    leaves: (a, b) => spin(crown(14, 47, 'M-9 4 Q-4 -10 9 -5 Q4 9 -9 4Z', a, b, 'at'), ' r2'),
    spiral: (a, b) => spin(ring(6, (g, i) => '<path transform="rotate(' + g + ' 50 50)" d="M50 6 Q84 8 94 40" fill="none" stroke="' + (i % 2 ? b : a) + '" stroke-width="' + (i % 2 ? 3 : 5) + '" stroke-linecap="round"/>'), ' fast'),
    arcs: (a, b) => spin('<circle cx="50" cy="50" r="53" fill="none" stroke="' + a + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="40 71"/>', ' fast') + spin('<circle cx="50" cy="50" r="43" fill="none" stroke="' + b + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="25 43"/>', ' r2'),
    meh6: (a) => '<circle cx="50" cy="50" r="46" fill="none" stroke="' + a + '" stroke-width="3" opacity=".1"/>',
    meh7: (a) => '<g fill="' + a + '" opacity=".45"><path d="M10 30l4 1-2 3zM88 72l4 2-4 2zM60 3l3 3-4 1z"/></g>',
    meh8: (a) => '<path d="M14 24 Q8 34 7 46" fill="none" stroke="' + a + '" stroke-width="1.6" opacity=".4" stroke-linecap="round"/>',
    meh9: (a) => '<g fill="none" stroke="' + a + '" opacity=".35"><circle cx="90" cy="26" r="3"/><circle cx="96" cy="17" r="2"/><circle cx="88" cy="14" r="1.2"/></g>',
    meh10: (a) => '<ellipse cx="50" cy="94" rx="44" ry="8" fill="' + a + '" opacity=".16"/>'
  });
  /* méga légendaires : une couche qui bouge franchement (éclats en orbite et onde), en plus des formes */
  const megaFx = (a, b) => '<g class="mgo">' + ring(5, (g, i) => '<g transform="rotate(' + g + ' 50 50)"><path d="M50 -7 L53 1 L61 4 L53 7 L50 15 L47 7 L39 4 L47 1Z" fill="#fff" stroke="' + (i % 2 ? b : a) + '" stroke-width="1.6"/></g>') + '</g><circle class="mgw" cx="50" cy="50" r="44" fill="none" stroke="' + a + '" stroke-width="2.2"/>';
  const auraSvg = (it) => '<svg viewBox="-8 -8 116 116" overflow="visible"><g class="mgbeat">' + it.style.split(' ').reverse().map((s) => LAYER[s](it.c[0], it.c[1])).join('') + '</g>' + (it.rar === M ? megaFx(it.c[0], it.c[1]) : '') + '</svg>';
  const mythWings = (a, b) => ['M40 56 Q4 62 -14 22 Q4 32 6 14 Q18 30 24 14 Q34 34 48 36Z', 'M60 56 Q96 62 114 22 Q96 32 94 14 Q82 30 76 14 Q66 34 52 36Z'].map((d, i) => '<path class="mw mw' + i + '" d="' + d + '" fill="' + (i ? b : a) + '" stroke="#fff" stroke-width="1.5" opacity=".92"/>').join('');
  const petSvg = (it) => { const m = it.rar === M, a = it.c[0], b = it.c[1], c = it.c[2] || b; return '<svg viewBox="0 0 100 100" overflow="visible">' + (m ? '<g class="pmg">' + LAYER.rays(b, c) + '</g><g class="pring"><circle cx="50" cy="54" r="56" fill="none" stroke="' + c + '" stroke-width="3" stroke-dasharray="26 14"/></g>' + mythWings(c, a) : '') + ART[it.style](a, b, it.c[2]) + (m ? '<path d="M34 12 L31 -8 L42 1 L50 -14 L58 1 L69 -8 L66 12Z" fill="#fde047" stroke="#b45309" stroke-width="1.5"/><circle cx="50" cy="2" r="3" fill="#ef4444"/><g class="porb">' + [0, 120, 240].map((g, i) => '<g transform="rotate(' + g + ' 50 54)"><circle cx="50" cy="-4" r="6" fill="' + (i === 1 ? c : i ? b : '#fff') + '" stroke="#fff" stroke-width="2"/></g>').join('') + '</g>' : '') + '</svg>'; };
  const cache = {};
  const art = (it) => cache[it.id] || (cache[it.id] = it.kind === 'aura' ? auraSvg(it) : it.kind === 'shoes' || it.kind === 'glove' ? wearSvg(it) : petSvg(it));

  /* le « look » complet voyage dans le même champ que l'ancien cadre : « cadre~au01~dn02~pt03 » */
  const pack = (p) => (p ? [p.frame, p.aura, p.dance, p.pet, p.write, p.shoes, p.glove].filter((x) => x && x !== 'none').join('~') : '');
  const classes = (s) => String(s || '').split('~').map((t) => (!/^[a-z0-9]{2,12}$/.test(t) || t === 'none' || /^wr\d{2,4}$/.test(t) ? '' : /^(au|dn|pt|sh|gl)\d{2,4}$/.test(t) ? ' x-' + t : ' fr fr-' + t)).join('');
  /* morceaux à ajouter dans un avatar, d'après ses classes */
  function parts(cls) {
    const out = { before: '', after: '', style: '', cls: '', hand: '' };
    const au = /x-(au\d+)/.exec(cls), pt = /x-(pt\d+)/.exec(cls), dn = /x-(dn\d+)/.exec(cls), fr = /fr-(f\d+)/.exec(cls);
    if (au && byId[au[1]]) out.before = '<i class="au6 ' + (byId[au[1]].rar === L ? 'lg' : byId[au[1]].rar === M ? 'lg mg' : byId[au[1]].rar === R ? 'meh' : '') + '">' + art(byId[au[1]]) + '</i>';
    if (pt && byId[pt[1]]) out.after = '<i class="petx' + (byId[pt[1]].rar === R ? ' still' : byId[pt[1]].rar === M ? ' mg' : '') + '">' + art(byId[pt[1]]) + '</i>';
    if (fr && byId[fr[1]]) { const f = byId[fr[1]]; out.style = ';--f1:' + f.c[0] + ';--f2:' + f.c[1] + ';--f3:' + f.c[2]; out.cls += ' pf ' + f.style.split(' ').map((x) => 'pf-' + x).join(' '); if (f.rar !== M && !/live/.test(f.style)) out.cls += ' pf-still'; if (/gems/.test(f.style)) out.after += '<i class="gem"></i>'; if (/mega/.test(f.style)) out.after += '<i class="mgr"></i>'; if (f.orn) out.after += '<i class="orn">' + f.orn + '</i>'; }
    if (dn && byId[dn[1]]) { const d = byId[dn[1]]; out.cls += ' dnc ' + d.style.split(' ').map((x) => 'dn-' + x).join(' '); if (d.c && d.c.length) out.after += '<i class="dfx"><s>' + d.c[0] + '</s><s>' + d.c[1] + '</s></i>'; }
    /* chaussures : petite vignette discrète à côté du personnage ; gants : sur la main quand elle se lève */
    const sh = worn(cls, 'sh'), gl = worn(cls, 'gl');
    if (sh) out.after += '<i class="shoetag">' + art(sh) + '</i>';
    if (gl) out.hand = '<b class="gv' + (gl.rar === 'ultraleg' ? ' shiny' : '') + '" style="--gc:' + gl.c[1] + '"><svg viewBox="-20 -20 40 40" overflow="visible">' + gloveSvg(gl, true) + '</svg></b>';
    return out;
  }
  /* ornement des cadres légendaires */
  ['🐉', '👑', '✨', '❄️', '🪐', '🍉', '⚡', '🌸'].forEach((o, i) => { FRAMES[18 + i].orn = o; });

  /* v1.7 : le nom avec son écriture. Balises à part (tpn, tpl) pour ne pas être touchées par les styles des autres textes. */
  const escN = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const writeOf = (look) => { const m = /(?:^|~| x-)(wr\d{2,4})(?![0-9])/.exec(String(look || '')); return m && byId[m[1]] ? byId[m[1]] : null; };
  function nm(name, look) {
    const w = writeOf(look); if (!w) return '<tpn translate="no">' + escN(name) + '</tpn>';
    if (w.rar !== M) return '<tpn translate="no" class="wn wn-' + w.style + '">' + escN(name) + '</tpn>';
    return '<tpn translate="no" class="wn wmg wn-' + w.style + '" data-fx="' + w.c.join(' ') + '" aria-label="' + escN(name) + '">' + Array.from(String(name)).map((l, i) => '<tpl style="--i:' + i + '" data-l="' + escN(l) + '">' + (l === ' ' ? '&nbsp;' : escN(l)) + '</tpl>').join('') + '</tpn>';
  }
  /* les écritures méga légendaires réagissent quand on les touche */
  function burst(el) {
    const r = el.getBoundingClientRect(), fx = String(el.dataset.fx || '✨').split(' ');
    el.classList.remove('wpop'); void el.offsetWidth; el.classList.add('wpop'); setTimeout(() => el.classList.remove('wpop'), 800);
    for (let i = 0; i < 12; i++) { const s = document.createElement('i'); s.className = 'wspark'; s.textContent = fx[i % fx.length]; s.style.left = (r.left + r.width * (i + .5) / 12) + 'px'; s.style.top = (r.top + r.height / 2) + 'px'; s.style.setProperty('--dx', Math.round((Math.random() - .5) * 120) + 'px'); s.style.setProperty('--dy', Math.round(-30 - Math.random() * 80) + 'px'); document.body.appendChild(s); setTimeout(() => s.remove(), 900); }
  }
  document.addEventListener('pointerdown', (e) => { const el = e.target.closest && e.target.closest('tpn.wmg'); if (el) burst(el); }, true);

  /* danses méga : le personnage a besoin de jambes et de bras pour sortir du cadre */
  const limb = (cls, d, c, end) => '<g class="' + cls + '"><path d="' + d + '" fill="none" stroke="#1b1530" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>' + (end || '') + '</g>';
  /* l'objet porté, lu dans les classes de l'avatar (x-sh05, x-gl12) */
  const worn = (cls, pre) => { const m = new RegExp('x-(' + pre + '\\d{2,4})(?![0-9])').exec(String(cls || '')); return m && byId[m[1]] ? byId[m[1]] : null; };
  function body(svg, cls) {
    if (!/dn-mega/.test(cls || '')) return svg;
    const sh = worn(cls, 'sh'), gl = worn(cls, 'gl');
    const posed = /(^| )dn-p\d/.test(cls);
    /* un cou et un haut du corps pour que la tête ne flotte pas une fois sortie du cadre */
    svg = svg.replace(/<path d="M38 294 [^>]*fill="([^"]+)"/, (m, c) => '<rect x="72" y="122" width="56" height="86" rx="24" fill="' + c + '"/>' + m);
    if (posed) return rig(svg, sh, gl);
    return svg.replace(/(<svg[^>]*>)/, (m) => m + limb('mlg l', 'M76 278 L66 348 L46 352', '#4338ca', sh ? onFoot(sh, 51, 346, -1, 1.12) : '') + limb('mlg r', 'M124 278 L134 348 L154 352', '#4338ca', sh ? onFoot(sh, 149, 346, 1, 1.12) : '')).replace(/<\/svg>\s*$/, limb('mam l', 'M54 216 L18 190 L8 146', '#f2b98d', gl ? onHand(gl, 8, 146, true) : '') + limb('mam r', 'M146 216 L182 190 L192 146', '#f2b98d', gl ? onHand(gl, 192, 146, true) : '') + '</svg>');
  }

  const KINDS = { aura: { name: 'Auras', icon: '✨', field: 'aura', list: AURAS }, frame: { name: 'Cadres', icon: '🖼️', field: 'frame', list: FRAMES }, dance: { name: 'Danses', icon: '💃', field: 'dance', list: DANCES }, pet: { name: 'Compagnons', icon: '🐾', field: 'pet', list: PETS }, write: { name: 'Écritures', icon: '✍️', field: 'write', list: WRITES }, shoes: { name: 'Chaussures', icon: '👟', field: 'shoes', list: SHOES }, glove: { name: 'Gants', icon: '🧤', field: 'glove', list: GLOVES } };
  const owned = (id) => !!(window.TPTr && TPTr.owns(id));
  window.TPCos = { KINDS, all: ALL, byId, pack, classes, parts, art, owned, nm, writeOf, burst, body };
})();
