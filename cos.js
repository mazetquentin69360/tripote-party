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
  const ALL = [].concat(AURAS, FRAMES, DANCES, PETS, WRITES), byId = {}; ALL.forEach((x) => { byId[x.id] = x; });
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
  const auraSvg = (it) => '<svg viewBox="-8 -8 116 116" overflow="visible">' + it.style.split(' ').reverse().map((s) => LAYER[s](it.c[0], it.c[1])).join('') + '</svg>';
  const petSvg = (it) => '<svg viewBox="0 0 100 100" overflow="visible">' + (it.rar === 'mega' ? '<g class="pmg">' + LAYER.rays(it.c[1], it.c[2]) + '</g>' : '') + ART[it.style](it.c[0], it.c[1], it.c[2]) + (it.rar === 'mega' ? '<path d="M24 14 L22 -4 L32 6 L40 -8 L48 6 L58 -4 L56 14Z" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>' : '') + '</svg>';
  const cache = {};
  const art = (it) => cache[it.id] || (cache[it.id] = it.kind === 'aura' ? auraSvg(it) : petSvg(it));

  /* le « look » complet voyage dans le même champ que l'ancien cadre : « cadre~au01~dn02~pt03 » */
  const pack = (p) => (p ? [p.frame, p.aura, p.dance, p.pet, p.write].filter((x) => x && x !== 'none').join('~') : '');
  const classes = (s) => String(s || '').split('~').map((t) => (!/^[a-z0-9]{2,12}$/.test(t) || t === 'none' || /^wr\d{2,4}$/.test(t) ? '' : /^(au|dn|pt)\d{2,4}$/.test(t) ? ' x-' + t : ' fr fr-' + t)).join('');
  /* morceaux à ajouter dans un avatar, d'après ses classes */
  function parts(cls) {
    const out = { before: '', after: '', style: '', cls: '' };
    const au = /x-(au\d+)/.exec(cls), pt = /x-(pt\d+)/.exec(cls), dn = /x-(dn\d+)/.exec(cls), fr = /fr-(f\d+)/.exec(cls);
    if (au && byId[au[1]]) out.before = '<i class="au6 ' + (byId[au[1]].rar === L ? 'lg' : byId[au[1]].rar === M ? 'lg mg' : byId[au[1]].rar === R ? 'meh' : '') + '">' + art(byId[au[1]]) + '</i>';
    if (pt && byId[pt[1]]) out.after = '<i class="petx' + (byId[pt[1]].rar === R ? ' still' : byId[pt[1]].rar === M ? ' mg' : '') + '">' + art(byId[pt[1]]) + '</i>';
    if (fr && byId[fr[1]]) { const f = byId[fr[1]]; out.style = ';--f1:' + f.c[0] + ';--f2:' + f.c[1] + ';--f3:' + f.c[2]; out.cls += ' pf ' + f.style.split(' ').map((x) => 'pf-' + x).join(' '); if (/gems/.test(f.style)) out.after += '<i class="gem"></i>'; if (/mega/.test(f.style)) out.after += '<i class="mgr"></i>'; if (f.orn) out.after += '<i class="orn">' + f.orn + '</i>'; }
    if (dn && byId[dn[1]]) { const d = byId[dn[1]]; out.cls += ' dnc ' + d.style.split(' ').map((x) => 'dn-' + x).join(' '); if (d.c.length) out.after += '<i class="dfx"><s>' + d.c[0] + '</s><s>' + d.c[1] + '</s></i>'; }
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
  const limb = (cls, d, c) => '<g class="' + cls + '"><path d="' + d + '" fill="none" stroke="#1b1530" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/></g>';
  function body(svg, cls) {
    if (!/dn-mega/.test(cls || '')) return svg;
    /* un cou et un haut du corps pour que la tête ne flotte pas une fois sortie du cadre */
    svg = svg.replace(/<path d="M38 294 [^>]*fill="([^"]+)"/, (m, c) => '<rect x="72" y="122" width="56" height="86" rx="24" fill="' + c + '"/>' + m);
    return svg.replace(/(<svg[^>]*>)/, (m) => m + limb('mlg l', 'M76 278 L66 348 L46 352', '#4338ca') + limb('mlg r', 'M124 278 L134 348 L154 352', '#4338ca')).replace(/<\/svg>\s*$/, limb('mam l', 'M54 216 L18 190 L8 146', '#f2b98d') + limb('mam r', 'M146 216 L182 190 L192 146', '#f2b98d') + '</svg>');
  }

  const KINDS = { aura: { name: 'Auras', icon: '✨', field: 'aura', list: AURAS }, frame: { name: 'Cadres', icon: '🖼️', field: 'frame', list: FRAMES }, dance: { name: 'Danses', icon: '💃', field: 'dance', list: DANCES }, pet: { name: 'Compagnons', icon: '🐾', field: 'pet', list: PETS }, write: { name: 'Écritures', icon: '✍️', field: 'write', list: WRITES } };
  const owned = (id) => !!(window.TPTr && TPTr.owns(id));
  window.TPCos = { KINDS, all: ALL, byId, pack, classes, parts, art, owned, nm, writeOf, burst, body };
})();
