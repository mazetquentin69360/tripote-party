/* Mode Aventure, chapitre 12 : La Cité d'Acier et de Vapeur (Pierre de Chrome). Gros jeu : Les Domaines. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  Object.assign(A.cast, { cuivre: ['Maître Cuivre', 196], rouage: ['Zia Rouage', 318], hibou: ['L\'Archiviste', 197], marion: ['Le Marionnettiste', 332] });
  Object.assign(A.audace, { assaut: 'Arrache un domaine avec 2 cartes d\'un coup', empire: 'Termine avec 4 domaines', prise: 'Prends un domaine à un adversaire' });
  const dom = (bots, o) => Object.assign({ mode: 'domaines', bots, need: 3 }, o || {});

  Object.assign(A.story, {
    a_intro: S('scene', 'La ville en panne', [
      ['@', 'steam', 8], ['nar', 'La Cité d\'Acier et de Vapeur. Des tramways reculent, des horloges sonnent treize.'],
      ['rouage', 'Toutes les machines obéissent à quelqu\'un d\'autre depuis le printemps.'],
      ['cuivre', 'ORDRE REÇU. SERVIR LE THÉ. DANS LA CHEMINÉE.', 'shake'],
      ['pip', 'Il est poli.'], ['rouage', 'Les ordres viennent d\'outre-mer, par câble. Celui qui les rejoue ici s\'appelle le Marionnettiste.'],
      ['hibou', 'Et moi, j\'ai les archives. Elles donnent un nom : Malakor.', 'flash']
    ]),
    a_j1: S('journal', 'Page du vieux journal, jour 82', [
      ['vag', 'Malakor. Tout le monde baisse la voix en le disant.'],
      ['vag', 'Moi, j\'ai eu envie de demander comment il allait.'],
      ['vag', 'Je ne l\'ai dit à personne.']
    ]),
    a_i1: S('talk', 'Les fiches', [
      ['@', 'well', 4], ['hibou', 'Malakor : ancien gardien. De quoi, la fiche est brûlée.'],
      ['rouage', 'C\'est lui qui commande les machines ?'], ['hibou', 'Non. C\'est lui qui les avait réglées pour résister à ces ordres.'],
      ['dart', 'Un méchant qui répare. Je ne sais plus où taper.']
    ]),
    a_f1: S('funny', 'Le grille-pain', [
      ['@', 'steam', 3], ['cuivre', 'ORDRE REÇU. DÉCLARER LA GUERRE.'], ['dart', 'À qui ?'], ['cuivre', 'AU PAIN.'],
      ['nar', 'La bataille fut brève et croustillante.', 'shake']
    ]),
    a_m1: S('manuscript', 'Bande perforée', [
      ['nar', '« Régence à relais 12. Faire plier la cité avant la douzième pierre. »'],
      ['nar', '« Le rempart de l\'ancien gardien tient encore. L\'user par petites commandes. »']
    ]),
    a_i2: S('talk', 'Zia', [
      ['@', 'night', 4], ['rouage', 'J\'ai fabriqué le premier pantin pour ranger mon atelier.'],
      ['pip', 'Et maintenant ?'], ['rouage', 'Maintenant il tient les fils des autres. Quelqu\'un lui a appris à en vouloir plus.'],
      ['vag', 'On coupe les bons fils, pas la tête.']
    ]),
    a_m2: S('manuscript', 'Dossier scellé (chemin secret)', [
      ['nar', 'Une photographie gravée sur métal : deux joueurs de dos, devant un mur.'],
      ['nar', '« Malakor et son partenaire. Dernière séance avant la rupture. »'],
      ['nar', 'Le partenaire porte un pendentif.', 'flash']
    ]),
    a_j2: S('journal', 'Page du vieux journal, jour 85', [
      ['vag', 'J\'ai regardé la photo longtemps.'],
      ['vag', 'Il a la main posée sur l\'épaule de l\'autre.'],
      ['vag', 'On ne pose pas la main comme ça sur un ennemi.']
    ]),
    a_pre: S('scene', 'Le Marionnettiste', [
      ['@', 'steam', 22], ['nar', 'Au sommet de la tour, des centaines de fils descendent dans la ville.'],
      ['marion', 'Chaque quartier a son fil. Le tien aussi. Il est très vieux.', 'shake'],
      ['rouage', 'Rends-leur leurs mains.'], ['marion', 'Gagne-les. Quartier par quartier.', 'flash']
    ]),
    a_end: S('scene', 'La Pierre de Chrome', [
      ['@', 'steam', 4], ['marion', 'Les fils sont coupés. Qui me dit quoi faire, maintenant ?'],
      ['rouage', 'Personne. Tu peux ranger l\'atelier, si tu veux.'],
      ['@', 'stone', 3], ['nar', 'La Pierre de Chrome tombe du mécanisme central. Les horloges sonnent midi.', 'flash'],
      ['@', 'night', 6], ['cuivre', 'MESSAGE ENTRANT. DE : MALAKOR.', 'shake'],
      ['cuivre', '« DOUZE. IL EN RESTE HUIT. TU NE SAIS PAS CE QUE TU OUVRES. »']
    ]),
    a_j3: S('journal', 'Page du vieux journal, jour 86', [
      ['vag', 'Douze pierres.'],
      ['vag', 'Son message n\'avait pas l\'air d\'une menace. Plutôt d\'une demande.'],
      ['vag', 'Demain, le Gouffre. Dart prétend ne pas avoir le vertige.']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    a1: [talk('Les Domaines', [['@', 'steam', 6], ['rouage', 'Six quartiers, deux nombres chacun. Pose une carte, ou deux du même quartier.'], ['rouage', 'Qui en a le plus le tient. Commence ton tour avec trois quartiers : la ville est à toi.'], ['dart', 'Maire Dart. Ça sonne bien.']]),
      talk('Premier quartier', [['@', 'steam', 2], ['rouage', 'Les lampadaires se rallument dans ton coin. Beau travail.']])],
    a2: [sc('L\'atelier fou', [['@', 'well', 12], ['cuivre', 'ORDRE REÇU. TOUT MÉLANGER.'], ['rouage', 'Retiens la place des pièces avant qu\'il recommence.']]),
      sc('Rangé', [['@', 'steam', 3], ['cuivre', 'ATELIER EN ORDRE. JE ME SENS… BIEN ?', 'flash']])],
    a3: [talk('Les trois régisseurs', [['@', 'steam', 8], ['hibou', 'À trois, personne ne garde un quartier longtemps. Prends au bon moment.'], ['pip', 'C\'est quand ?'], ['hibou', 'Juste avant ton tour. Réfléchis-y.']]),
      talk('Tamponné', [['@', 'steam', 2], ['hibou', 'Victoire enregistrée en trois exemplaires.']])],
    aq1: [fun('Les archives par terre', [['@', 'well', 4], ['hibou', 'Un courant d\'air. Classe-moi tout ça.'], ['dart', 'Par odeur ?'], ['hibou', 'Par trois.']]),
      fun('Classé', [['@', 'well', 2], ['nar', 'Reste une fiche : « Dart. Fromages empruntés ». Elle est longue.', 'shake']])],
    a4: [sc('La gare', [['@', 'steam', 14], ['rouage', 'Les trains passent par ordre. Annonce la bonne suite de trios.'], ['cuivre', 'LE DOUZE ENTRE EN GARE. IL EST EN RETARD.']]),
      sc('À l\'heure', [['@', 'steam', 3], ['nar', 'Un train arrive à l\'heure. Les voyageurs applaudissent, inquiets.', 'flash']])],
    a5: [talk('Les chaudières', [['@', 'steam', 8], ['cuivre', 'PRESSION MONTANTE. QUI TIENT LA SOUPAPE ?'], ['rouage', 'Elle passe de main en main. Fais des trios pour la refiler.']]),
      sc('Pression normale', [['@', 'steam', 3], ['nar', 'Un long sifflement, puis le calme.', 'flash'], ['dart', 'J\'ai les moustaches frisées.']])],
    aq2: [talk('Le championnat des automates', [['@', 'steam', 4], ['cuivre', 'UN SEUL TRIO. JE ME SUIS ENTRAÎNÉ.'], ['pip', 'Depuis quand ?'], ['cuivre', 'DEPUIS TOUT À L\'HEURE.']]),
      talk('Bon perdant', [['@', 'steam', 2], ['cuivre', 'DÉFAITE REÇUE. ELLE NE VIENT DE PERSONNE. ELLE EST À MOI.']])],
    a6: [sc('Les quartiers hauts', [['@', 'steam', 16], ['hibou', 'Ici ils jouent serré. Garde des paires pour reprendre d\'un coup.'], ['dart', 'Les beaux quartiers. Je mets une cravate.']]),
      sc('Les hauts sont à nous', [['@', 'night', 3], ['nar', 'Vus d\'en haut, les fils brillent. Ils vont tous à la tour.', 'shake']])],
    aq3: [sc('La fête des rouages', [['@', 'steam', 10], ['rouage', 'Deux contre deux. Vos quartiers comptent ensemble.'], ['dart', 'Je prends les quartiers à fromage.']]),
      talk('Médaille', [['@', 'steam', 3], ['rouage', 'Un écrou d\'honneur. Le seul qu\'il me restait.']])],
    a7: [sc('Le câble d\'outre-mer', [['@', 'well', 12], ['hibou', 'Le câble sort de la mer ici. Le couper demande de la mémoire, du sang-froid et du terrain.'], ['vag', 'Allons-y dans cet ordre.']]),
      sc('Silence sur la ligne', [['@', 'night', 3], ['cuivre', 'PLUS D\'ORDRES. QUE FAIT-ON ?'], ['pip', 'Ce que tu veux.'], ['cuivre', '…UN THÉ ?', 'flash']])],
    a8: [sc('La tour', [['@', 'steam', 18], ['rouage', 'Je monte avec toi. C\'est moi qui l\'ai fabriqué.'], ['marion', 'Maman ?', 'shake'], ['rouage', 'Ne commence pas.']]),
      sc('Dernier étage', [['@', 'steam', 3], ['nar', 'La dernière porte s\'ouvre sur une table couverte de fils.', 'flash']])]
  };
  const E = 'easy', M = 'medium';
  const nodes = [
    { id: 'a_intro', kind: 'story', s: 'a_intro', x: 50 },
    T({ id: 'a1', x: 26, name: 'Les Domaines', desc: 'Nouveau grand jeu : prends la ville, quartier par quartier.', req: ['a_intro'], need: 1, min: 8, diff: 2, rounds: [dom([bot('cuivre', 'novice')], { meFirst: true })], seals: [1, 5, 'prise'] }),
    { id: 'a_j1', kind: 'story', s: 'a_j1', x: 78, req: ['a1'], side: true },
    T({ id: 'a2', x: 56, name: 'L\'atelier fou', desc: 'Les Traces à trois.', req: ['a1'], need: 1, min: 8, diff: 2, rounds: [memory([bot('cuivre', E), bot('rouage', E)], 12)], seals: [6, 9, 'combo'] }),
    { id: 'a_i1', kind: 'story', s: 'a_i1', x: 18, req: ['a2'], side: true },
    T({ id: 'a3', x: 74, name: 'Les trois régisseurs', desc: 'Les Domaines à trois.', req: ['a2'], need: 1, min: 10, diff: 3, then: ['a_f1'], rounds: [dom([bot('hibou', 'novice'), bot('cuivre', 'novice')])], seals: [1, 7, 'assaut'] }),
    { id: 'a_f1', kind: 'story', s: 'a_f1', x: 20, req: ['a3'], side: true },
    { id: 'aq1', kind: 'quest', x: 22, name: 'Les archives par terre', desc: 'Les Traces avec l\'Archiviste.', req: ['a3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('hibou', E), bot('dart', E)], 12)], seals: [6, 9, 'extreme'] },
    T({ id: 'a4', x: 46, name: 'La gare', desc: 'La Suite, adversaires attentifs.', req: ['a3'], need: 1, min: 10, diff: 3, rounds: [{ mode: 'suite', bots: [bot('cuivre', M), bot('pip', E)] }], seals: [9, 13, 'first'] }),
    { id: 'a_m1', kind: 'story', s: 'a_m1', x: 80, req: ['a4'], side: true },
    T({ id: 'a5', x: 24, name: 'Les chaudières', desc: 'La Braise. 2 manches à gagner sur 3.', req: ['a4'], need: 2, min: 14, diff: 3, rounds: [{ mode: 'braise', fuse: 5, bots: [bot('cuivre', E), bot('pip', E)] }, { mode: 'braise', fuse: 5, bots: [bot('rouage', M)] }, { mode: 'braise', fuse: 5, bots: [bot('cuivre', M), bot('hibou', E)] }], seals: [10, 13, 'passe'] }),
    { id: 'aq2', kind: 'quest', x: 80, name: 'Le championnat des automates', desc: 'Face à face contre Cuivre : un seul trio.', req: ['a4'], need: 2, min: 9, diff: 3, rounds: [single([bot('cuivre', E)]), single([bot('cuivre', M)]), single([bot('cuivre', M)])], seals: [6, 7, 'sweep'] },
    { id: 'a_i2', kind: 'story', s: 'a_i2', x: 76, req: ['a5'], side: true },
    T({ id: 'a6', x: 52, name: 'Les quartiers hauts', desc: 'Les Domaines contre des joueurs habiles. 2 manches à gagner sur 3.', req: ['a5'], need: 2, min: 16, diff: 4, rounds: [dom([bot('hibou', E)]), dom([bot('rouage', M)]), dom([bot('hibou', M)])], seals: [1, 5, 'assaut'] }),
    { id: 'aq3', kind: 'quest', x: 22, name: 'La fête des rouages', desc: 'Les Domaines en équipe avec Zia.', req: ['a6'], need: 1, min: 11, diff: 3, rounds: [dom([bot('cuivre', E), bot('rouage', M), bot('hibou', E)], { team: true, need: 4 })], seals: [3, 8, 'prise'] },
    T({ id: 'a7', x: 28, name: 'Le câble d\'outre-mer', desc: 'Les Traces, la Braise, puis les Domaines. Gagnes-en 2.', req: ['a6'], need: 2, min: 18, diff: 4, rounds: [memory([bot('hibou', M), bot('pip', E)], 12), { mode: 'braise', fuse: 6, bots: [bot('cuivre', M), bot('pip', E)] }, dom([bot('hibou', M)])], seals: [6, 13, 'sweep'] }),
    { id: 'a_j2', kind: 'story', s: 'a_j2', x: 80, req: ['a7'], side: true },
    T({ id: 'a8', x: 62, name: 'La tour', desc: 'Les Domaines à trois, avant le sommet.', req: ['a7'], need: 1, min: 11, diff: 4, rounds: [dom([bot('marion', 'novice'), bot('cuivre', E)])], seals: [1, 7, 'prise'] }),
    { id: 'a_m2', kind: 'story', s: 'a_m2', x: 18, req: ['a3'], side: true, secret: true },
    T({ id: 'aboss', kind: 'boss', x: 50, name: 'Le Marionnettiste', desc: 'Les Domaines, un Trio en équipe, puis les Domaines. 2 manches à gagner sur 3.', req: ['a8'], need: 2, min: 20, diff: 5, pre: 'a_pre', after: ['a_end', 'a_j3'],
      rounds: [dom([bot('marion', E), bot('cuivre', E)], { meFirst: true }), classic([bot('marion', M), bot('rouage', M), bot('hibou', M)], { team: true }), dom([bot('marion', M)])], seals: [4, 9, 'assaut'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 12, name: 'La Cité d\'Acier et de Vapeur', stone: 'Pierre de Chrome', theme: 'steam', table: 'cyber', bossSeals: 9, secretSeals: 15, trialTk: 34, questTk: 62,
    context: 'Des tramways qui reculent, des automates qui obéissent à des ordres venus d\'outre-mer, et des archives qui prononcent un nom : Malakor.',
    cendre: 'La Cendre donne envie de tenir les fils des autres. Palier « Voile » : les cartes restent visibles un peu moins longtemps.',
    nodes
  });
  A.next = 'Le Gouffre Céleste';
})();
