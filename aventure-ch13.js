/* Mode Aventure, chapitre 13 : Le Gouffre Céleste (Pierre Astrale). Gros jeu : Les Constellations. Pas de gardien. */
(function () {
  const A = window.TPADV, { S, T, bot, memory, single } = A.kit;
  Object.assign(A.cast, { vega: ['Véga', 204], orrin: ['Orrin le Veilleur', 160], collec: ['La Collectionneuse', 256] });
  Object.assign(A.audace, { etoile: 'Trace une Étoile (3 cartes identiques)', longue: 'Trace une ligne de 4 cartes ou plus', doubler: 'Attrape deux étoiles d\'un coup' });
  const sky = (bots, goal, o) => Object.assign({ mode: 'constell', bots, goal: goal || 12 }, o || {});
  const solo = (bots, quota) => ({ mode: 'solo', bots, solo: true, quota });

  Object.assign(A.story, {
    x_intro: S('scene', 'Le bord du ciel', [
      ['@', 'abyss', 8], ['nar', 'Le Gouffre Céleste. La terre s\'arrête net ; en dessous, des étoiles.'],
      ['vega', 'Il y en avait trois mille au printemps. J\'en compte deux mille.'],
      ['dart', 'Vous les avez recomptées ?'], ['vega', 'Chaque nuit. Pleurer me fait perdre le compte, alors je me retiens.'],
      ['orrin', 'Quand le ciel se vide, on voit ce qu\'il y a derrière.', 'flash'],
      ['pip', 'Je n\'aime pas du tout cette phrase.']
    ]),
    x_j1: S('journal', 'Page du vieux journal, jour 89', [
      ['vag', 'Les étoiles s\'éteignent une par une. Sans bruit.'],
      ['vag', 'Je connais leurs noms. Personne ne me les a appris.'],
      ['vag', 'Véga m\'a regardé les réciter. Elle a fait semblant de ne pas entendre.']
    ]),
    x_i1: S('talk', 'La lunette', [
      ['@', 'night', 6], ['vega', 'Regarde dans la lunette. Dis-moi que je me trompe.'],
      ['nar', 'Au-delà des étoiles mortes : une mer, une côte, des tours noires.'],
      ['dart', 'C\'est loin.'], ['orrin', 'Moins qu\'hier.']
    ]),
    x_f1: S('funny', 'Le vertige', [
      ['@', 'abyss', 3], ['dart', 'Je n\'ai pas le vertige.'], ['pip', 'Tu tiens ma queue.'], ['dart', 'Par courtoisie.'],
      ['nar', 'La courtoisie dura toute la traversée.', 'shake']
    ]),
    x_m1: S('manuscript', 'Carte du ciel annotée', [
      ['nar', '« Chaque pierre reprise allume une étoile. Chaque pierre brisée en éteint cent. »'],
      ['nar', '« Au-delà : Varkhane, Mortemer, l\'Hiver-Roi. Ne pas leur faire signe. »']
    ]),
    x_i2: S('talk', 'La visiteuse', [
      ['@', 'night', 8], ['collec', 'Je collectionne les souvenirs. Les tiens sont rares : il t\'en manque presque tout.', 'flash'],
      ['vag', 'Vous les avez ?'], ['collec', 'Un ou deux. Je ne prête pas. Je joue.'],
      ['pip', 'Elle sent la poussière et le froid.']
    ]),
    x_m2: S('manuscript', 'Fiche de collection (chemin secret)', [
      ['nar', '« Pièce 214 : un rire, donné par le Vagabond avant la rupture. »'],
      ['nar', '« Le donateur a demandé qu\'on ne le lui rende que s\'il le gagne. »'],
      ['nar', 'La signature ressemble à la tienne.', 'flash']
    ]),
    x_j2: S('journal', 'Page du vieux journal, jour 92', [
      ['vag', 'J\'aurais donné un rire.'],
      ['vag', 'Pour payer quoi ?'],
      ['vag', 'Dart a raconté une blague. J\'ai ri. Ce n\'était pas celui-là.']
    ]),
    x_pre: S('scene', 'La dernière veille', [
      ['@', 'abyss', 18], ['vega', 'Si on perd cette nuit, la grande étoile s\'éteint.'],
      ['collec', 'Je viens la ramasser. Rien de personnel.'],
      ['dart', 'Posez ça. C\'est à nous.', 'shake'], ['orrin', 'Trace-la avant elle.', 'flash']
    ]),
    x_end: S('scene', 'La Pierre Astrale', [
      ['@', 'stone', 3], ['nar', 'La Pierre Astrale remonte du Gouffre. Mille étoiles se rallument d\'un coup.', 'flash'],
      ['@', 'abyss', 4], ['vega', 'Ne regarde pas en bas.'],
      ['nar', 'À la lumière revenue, on les voit : des voiles, par centaines. Une flotte.', 'shake'],
      ['collec', 'Ils n\'attendaient que ça : de la lumière pour naviguer.'],
      ['pip', 'On vient de leur allumer le chemin ?']
    ]),
    x_j3: S('journal', 'Page du vieux journal, jour 93', [
      ['vag', 'Treize pierres. Une flotte.'],
      ['vag', 'Chaque victoire éclaire aussi ceux d\'en face.'],
      ['vag', 'Je comprends mieux le message de Malakor. Ça ne me plaît pas.']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    x1: [talk('Les Constellations', [['@', 'abyss', 4], ['vega', 'Attrape des étoiles dans le ciel. Deux pareilles viennent ensemble.'], ['vega', 'Trois identiques ou une ligne qui se suit : trace-les pour marquer.'], ['pip', 'Et la vieille étoile ?'], ['vega', 'Elle s\'éteint. Ne traîne pas.']]),
      talk('Première figure', [['@', 'night', 2], ['vega', 'Tu l\'as tracée sans lever la main. Où as-tu appris ?']])],
    x2: [sc('Les noms perdus', [['@', 'night', 12], ['orrin', 'Les étoiles éteintes gardent leur place. Retrouve-les à trois.']]),
      sc('Retrouvées', [['@', 'abyss', 3], ['nar', 'Une petite lueur revient, vexée d\'avoir été oubliée.', 'flash']])],
    x3: [talk('Deux astronomes', [['@', 'abyss', 8], ['orrin', 'À trois, le ciel se vide vite. Prends ce que les autres veulent.'], ['dart', 'Enfin une règle à mon goût.']]),
      talk('Observé', [['@', 'night', 2], ['orrin', 'Noté dans le registre. En petit.']])],
    xq1: [fun('Le registre renversé', [['@', 'night', 4], ['vega', 'Mes fiches ! Elles sont tombées dans l\'ordre alphabétique inverse.'], ['dart', 'C\'est un ordre.'], ['vega', 'Pas chez moi.']]),
      fun('Rangé', [['@', 'night', 2], ['nar', 'Une fiche manque : « Dart, étoile filante n°1 ». Il l\'a gardée.', 'shake']])],
    x4: [talk('Seul contre deux', [['@', 'abyss', 10], ['orrin', 'La nuit, on joue parfois seul. Eux à deux, toi en face.'], ['orrin', 'Il t\'en faut moins qu\'à eux.'], ['dart', 'Seul ? Et moi ?'], ['pip', 'Toi, tu encourages en silence.']]),
      talk('Tenu', [['@', 'night', 2], ['vega', 'Tu n\'as pas tremblé. Enfin, pas des mains.']])],
    x5: [sc('Quatre figures', [['@', 'night', 12], ['vega', 'Un trio ne suffit plus pour tenir le ciel. Il en faut quatre.']]),
      sc('Quatre', [['@', 'abyss', 3], ['nar', 'Quatre points de lumière tiennent un pan de nuit.', 'flash']])],
    xq2: [talk('Le pari d\'Orrin', [['@', 'night', 6], ['orrin', 'Un seul trio. Le perdant monte la lunette au sommet.']]),
      talk('Quatre cents marches', [['@', 'abyss', 3], ['nar', 'Orrin monte la lunette en comptant les marches, à voix haute.', 'shake']])],
    x6: [sc('La nébuleuse', [['@', 'abyss', 16], ['vega', 'Ici les figures se paient cher. Vise les longues lignes.']]),
      sc('Éclaircie', [['@', 'night', 3], ['nar', 'Le brouillard d\'étoiles se déchire. Derrière, une côte.', 'flash']])],
    xq3: [sc('Les étoiles recherchées', [['@', 'night', 10], ['vega', 'J\'affiche l\'étoile qui manque. Son trio vaut triple.']]),
      sc('Catalogue à jour', [['@', 'night', 3], ['vega', 'Merci. Je dormirai peut-être une heure.']])],
    x7: [sc('La nuit blanche', [['@', 'abyss', 12], ['orrin', 'Mémoire, puis seul contre deux, puis le ciel. Gagnes-en deux.'], ['vag', 'Dans cet ordre.']]),
      sc('L\'aube n\'est pas venue', [['@', 'night', 3], ['nar', 'Il devrait faire jour. Le soleil hésite.', 'flash']])],
    x8: [sc('Seul contre trois', [['@', 'abyss', 18], ['collec', 'Mes pièces animées jouent ensemble. Toi, tu es une pièce unique.', 'shake'], ['vag', 'Alors regarde bien.']]),
      sc('Pièce non acquise', [['@', 'night', 3], ['collec', 'Dommage. Tu aurais été très bien sur mon étagère.', 'flash']])],
    x9: [talk('La Collectionneuse', [['@', 'night', 8], ['collec', 'Voyons si tes mains se souviennent mieux que toi.'], ['pip', 'Elle compte tes cartes. Compte les siennes.']]),
      talk('Un souvenir', [['@', 'abyss', 3], ['collec', 'Tiens, un fragment : tu chantais faux.'], ['dart', 'Ça, je confirme.', 'shake']])]
  };
  const E = 'easy', M = 'medium';
  const nodes = [
    { id: 'x_intro', kind: 'story', s: 'x_intro', x: 50 },
    T({ id: 'x1', x: 26, name: 'Les Constellations', desc: 'Nouveau grand jeu : attrape les étoiles et trace tes figures.', req: ['x_intro'], need: 1, min: 9, diff: 2, rounds: [sky([bot('vega', 'novice')], 11, { meFirst: true })], seals: [2, 11, 'doubler'] }),
    { id: 'x_j1', kind: 'story', s: 'x_j1', x: 78, req: ['x1'], side: true },
    T({ id: 'x2', x: 58, name: 'Les noms perdus', desc: 'Les Traces à trois.', req: ['x1'], need: 1, min: 8, diff: 2, rounds: [memory([bot('orrin', E), bot('vega', E)], 12)], seals: [6, 9, 'combo'] }),
    { id: 'x_i1', kind: 'story', s: 'x_i1', x: 18, req: ['x2'], side: true },
    T({ id: 'x3', x: 74, name: 'Deux astronomes', desc: 'Les Constellations à trois.', req: ['x2'], need: 1, min: 10, diff: 3, then: ['x_f1'], rounds: [sky([bot('orrin', 'novice'), bot('vega', E)], 12)], seals: [2, 11, 'etoile'] }),
    { id: 'x_f1', kind: 'story', s: 'x_f1', x: 20, req: ['x3'], side: true },
    { id: 'xq1', kind: 'quest', x: 22, name: 'Le registre renversé', desc: 'Les Traces avec Véga.', req: ['x3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('vega', E), bot('dart', E)], 12)], seals: [6, 9, 'extreme'] },
    T({ id: 'x4', x: 46, name: 'Seul contre deux', desc: 'Nouveau format : toi seul contre deux alliés.', req: ['x3'], need: 1, min: 10, diff: 3, rounds: [solo([bot('orrin', E), bot('vega', E)], [3, 4])], seals: [9, 14, 'first'] }),
    { id: 'x_m1', kind: 'story', s: 'x_m1', x: 80, req: ['x4'], side: true },
    T({ id: 'x5', x: 26, name: 'Quatre figures', desc: 'Le premier à 4 trios. Le 7 gagne toujours.', req: ['x4'], need: 1, min: 12, diff: 3, rounds: [{ mode: 'course', winTrios: 4, bots: [bot('vega', M)] }], seals: [10, 16, 'combo'] }),
    { id: 'xq2', kind: 'quest', x: 80, name: 'Le pari d\'Orrin', desc: 'Face à face : un seul trio.', req: ['x4'], need: 2, min: 9, diff: 3, rounds: [single([bot('orrin', E)]), single([bot('orrin', M)]), single([bot('orrin', M)])], seals: [6, 7, 'sweep'] },
    { id: 'x_i2', kind: 'story', s: 'x_i2', x: 76, req: ['x5'], side: true },
    T({ id: 'x6', x: 52, name: 'La nébuleuse', desc: 'Les Constellations. 2 manches à gagner sur 3.', req: ['x5'], need: 2, min: 16, diff: 4, rounds: [sky([bot('vega', E)], 13), sky([bot('orrin', E)], 13), sky([bot('vega', M)], 13)], seals: [4, 11, 'longue'] }),
    { id: 'xq3', kind: 'quest', x: 22, name: 'Les étoiles recherchées', desc: 'La Chasse avec Véga et Orrin.', req: ['x6'], need: 1, min: 11, diff: 3, rounds: [{ mode: 'chasse', points: 5, wanted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], bots: [bot('vega', E), bot('orrin', E)] }], seals: [10, 14, 'bounty'] },
    T({ id: 'x7', x: 28, name: 'La nuit blanche', desc: 'Les Traces, seul contre deux, puis les Constellations. Gagnes-en 2.', req: ['x6'], need: 2, min: 18, diff: 4, rounds: [memory([bot('orrin', M), bot('pip', E)], 12), solo([bot('vega', M), bot('orrin', E)], [3, 4]), sky([bot('vega', M)], 12)], seals: [8, 13, 'sweep'] }),
    { id: 'x_j2', kind: 'story', s: 'x_j2', x: 80, req: ['x7'], side: true },
    T({ id: 'x8', x: 62, name: 'Seul contre trois', desc: 'Trois alliés contre toi. 2 trios te suffisent, il leur en faut 5.', req: ['x7'], need: 1, min: 12, diff: 4, rounds: [solo([bot('collec', E), bot('orrin', E), bot('vega', E)], [2, 5])], seals: [6, 9, 'first'] }),
    T({ id: 'x9', x: 34, name: 'La Collectionneuse', desc: 'Les Constellations à trois, avant la dernière veille.', req: ['x8'], need: 1, min: 11, diff: 4, rounds: [sky([bot('collec', E), bot('orrin', 'novice')], 12)], seals: [2, 11, 'etoile'] }),
    { id: 'x_m2', kind: 'story', s: 'x_m2', x: 18, req: ['x3'], side: true, secret: true },
    T({ id: 'xend', end: true, x: 50, name: 'La dernière veille', desc: 'Les Constellations, seul contre trois, puis les Constellations. 2 manches à gagner sur 3.', req: ['x9'], need: 2, min: 20, diff: 5, pre: 'x_pre', after: ['x_end', 'x_j3'],
      rounds: [sky([bot('collec', E)], 12, { meFirst: true }), solo([bot('collec', E), bot('orrin', E), bot('vega', E)], [2, 5]), sky([bot('collec', M)], 12)], seals: [5, 11, 'longue'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 13, name: 'Le Gouffre Céleste', stone: 'Pierre Astrale', theme: 'astral', table: 'space', bossSeals: 0, secretSeals: 15, trialTk: 36, questTk: 64,
    context: 'Au bord du monde, les étoiles s\'éteignent. Dans la lunette de Véga, pour la première fois : l\'Ailleurs.',
    cendre: 'La Cendre éteint ce qu\'elle ne peut pas posséder. Palier « Fièvre » : les cartes restent visibles un peu moins longtemps.',
    nodes
  });
  A.next = 'Le Domaine des Ombres';
})();
