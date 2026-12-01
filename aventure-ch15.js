/* Mode Aventure, chapitre 15 : Les Fosses de Cendre (Pierre de Braise). Gros jeu : La Surenchère. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  Object.assign(A.cast, { malakor: ['Malakor', 243], scorie: ['Capitaine Scorie', 207], tison: ['Tison', 156], cendrelle: ['Cendrelle', 117] });
  Object.assign(A.audace, { coupe: 'Coupe une carte avec une paire', vide: 'Vide ta main en premier', froid: 'Gagne avec la moitié des braises ou moins', piege: 'Fais encaisser 4 braises ou plus' });
  const sur = (bots, limit, o) => Object.assign({ mode: 'surench', bots, limit: limit || 12 }, o || {});
  const stop = (bots, target) => ({ mode: 'stop', bots, target });
  const braise = (bots) => ({ mode: 'braise', fuse: 5, bots });

  Object.assign(A.story, {
    z_intro: S('scene', 'La lave noire', [
      ['@', 'pits', 8], ['nar', 'Les Fosses de Cendre. La lave y est noire et ne réchauffe personne.'],
      ['tison', 'Ici on mise gros parce qu\'on a peur de perdre. Et on perd.'],
      ['cendrelle', 'Je renais tous les matins. La peur aussi.'],
      ['dart', 'Où est Malakor ?'], ['tison', 'Sur le rempart. Il ne l\'a pas quitté depuis des siècles.', 'flash']
    ]),
    z_j1: S('journal', 'Page du vieux journal, jour 103', [
      ['vag', 'La chaleur colle. Les gens parlent bas.'],
      ['vag', 'Au loin, un mur. Une seule silhouette dessus.'],
      ['vag', 'Elle ne regarde pas vers nous. Elle regarde la mer.']
    ]),
    z_i1: S('talk', 'Le capitaine', [
      ['@', 'pits', 6], ['scorie', 'Officier de la Régence. Je viens vous proposer un marché.'],
      ['dart', 'Non.'], ['scorie', 'Je ne l\'ai pas dit.'], ['dart', 'Non d\'avance. Ça gagne du temps.']
    ]),
    z_f1: S('funny', 'Les bottes', [
      ['@', 'pits', 3], ['pip', 'Ça sent le roussi.'], ['dart', 'Et le fromage ?'], ['pip', 'Non. Tes bottes.'],
      ['nar', 'Les bottes de Dart fumaient depuis une heure.', 'shake']
    ]),
    z_m1: S('manuscript', 'Journal de rempart', [
      ['nar', '« Année 1. J\'ai ouvert la porte d\'un doigt. Un filet de Cendre est entré. »'],
      ['nar', '« Avec elle, je bâtis un mur contre ce qui vient derrière. »'],
      ['nar', '« Qu\'on me haïsse. Un mur n\'a pas besoin qu\'on l\'aime. »']
    ]),
    z_i2: S('talk', 'Cendrelle', [
      ['@', 'night', 6], ['cendrelle', 'La Cendre que vous combattez, c\'est son mortier.'],
      ['pip', 'Alors si on gagne, le mur tombe ?'], ['cendrelle', 'Voilà la bonne question. Tu es le premier à la poser.'],
      ['vag', 'Il faut un autre mortier.']
    ]),
    z_m2: S('manuscript', 'Lettre jamais envoyée (chemin secret)', [
      ['nar', '« Mon vieux partenaire. Tu aurais trouvé une meilleure solution. »'],
      ['nar', '« Tu n\'es plus là. J\'ai pris la mauvaise, parce qu\'il en fallait une. »'],
      ['nar', 'Signé : M.', 'flash']
    ]),
    z_j2: S('journal', 'Page du vieux journal, jour 106', [
      ['vag', 'Il m\'attendait. Pas un ennemi : un homme fatigué.'],
      ['vag', 'Scorie veut qu\'on abatte le mur pour lui.'],
      ['vag', 'Pour la première fois, gagner me fait peur.']
    ]),
    z_pre: S('scene', 'Sur le rempart', [
      ['@', 'pits', 22], ['malakor', 'Tu viens pour la pierre. Elle tient le mur.', 'shake'],
      ['vag', 'Montre-moi qu\'il n\'y a pas d\'autre moyen.'],
      ['malakor', 'Montre-moi que tu sais t\'arrêter. La dernière fois, tu n\'as pas su.'],
      ['nar', 'Il pose les cartes sur la pierre brûlante.', 'flash']
    ]),
    z_end: S('scene', 'La Pierre de Braise', [
      ['@', 'pits', 4], ['malakor', 'Tu t\'es arrêté à temps. Deux fois.'],
      ['@', 'stone', 3], ['nar', 'La Pierre de Braise se détache. Le mur tremble, puis tient : tes cartes l\'étayent.', 'flash'],
      ['@', 'night', 6], ['scorie', 'La Régence ne paie pas les perdants. Je change de camp.'],
      ['dart', 'Tu es sûr ?'], ['scorie', 'Ils me tueront. Autant que ce soit pour une bonne raison.'],
      ['malakor', 'Prochaine fois, on ne se dispute pas une pierre. On parle du Grand Trio.', 'shake']
    ]),
    z_j3: S('journal', 'Page du vieux journal, jour 107', [
      ['vag', 'Quinze pierres.'],
      ['vag', 'Malakor a laissé entrer un peu de Cendre pour bloquer bien pire.'],
      ['vag', 'Et le Grand Trio ? Il a dit « la dernière fois, tu n\'as pas su ». Su quoi ?']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    z1: [talk('La Surenchère', [['@', 'pits', 4], ['tison', 'Pose plus fort que la carte d\'avant. Une paire coupe tout.'], ['tison', 'Tu ne peux pas, ou tu ne veux pas ? Encaisse le pli : ses cartes deviennent tes braises.'], ['dart', 'Et si je ne veux pas perdre ?'], ['tison', 'Alors tu perds plus.']]),
      talk('Peu brûlé', [['@', 'pits', 2], ['tison', 'Tu as su lâcher un petit pli. Rare ici.']])],
    z2: [sc('Quitte ou Cendre', [['@', 'pits', 12], ['cendrelle', 'Au bord de la fosse, les points se gagnent à l\'extrême. Sécurise à temps.']]),
      sc('À l\'abri', [['@', 'night', 3], ['nar', 'Une bulle de lave éclate là où tu te tenais.', 'shake']])],
    z3: [talk('Les deux forgerons', [['@', 'pits', 8], ['tison', 'À trois, le pli grossit vite. Garde une paire pour couper.'], ['dart', 'Je garde tout. C\'est une technique.']]),
      talk('Forgé', [['@', 'pits', 2], ['cendrelle', 'Il a encaissé onze braises. Souffle-lui dessus.']])],
    zq1: [fun('Les outils de Tison', [['@', 'pits', 4], ['tison', 'La forge a tout mélangé. Retrouve mes pinces.'], ['pip', 'Par trois ?'], ['tison', 'J\'ai trois mains les jours de fête.']]),
      fun('Retrouvées', [['@', 'pits', 2], ['nar', 'Une pince était dans la botte de Dart. Chaude.', 'shake']])],
    z4: [sc('La braise vivante', [['@', 'pits', 14], ['cendrelle', 'Elle passe de main en main. Fais des trios pour la refiler.']]),
      sc('Éteinte', [['@', 'night', 3], ['nar', 'La braise s\'éteint dans un petit soupir.', 'flash']])],
    z5: [talk('La table des déserteurs', [['@', 'pits', 8], ['scorie', 'Mise des Braves. Chez nous, qui se couche est jeté à la fosse.'], ['dart', 'Ambiance.']]),
      sc('Tapis', [['@', 'pits', 3], ['scorie', 'Vous misez comme quelqu\'un qui n\'a pas peur. Comment ?', 'flash']])],
    zq2: [talk('Le duel de Cendrelle', [['@', 'night', 4], ['cendrelle', 'Un seul trio. Si je perds, je renais plus tôt demain.']]),
      talk('Réveil matinal', [['@', 'night', 2], ['cendrelle', 'Cinq heures. Merci beaucoup.']])],
    z6: [sc('La grande forge', [['@', 'pits', 16], ['tison', 'Deux manches sur trois. Ne laisse pas la colère choisir la carte.']]),
      sc('Trempé', [['@', 'night', 3], ['nar', 'L\'acier sort droit. Toi aussi.', 'flash']])],
    zq3: [sc('Les pierres du mur', [['@', 'pits', 10], ['tison', 'Au Plafond : approche le nombre sans le dépasser. Un mur trop haut tombe.']]),
      talk('Calé', [['@', 'pits', 3], ['tison', 'Une assise propre. Il la remarquera.']])],
    z7: [sc('La descente', [['@', 'pits', 12], ['cendrelle', 'La fosse, la braise, la forge. Gagnes-en deux.'], ['vag', 'Une marche à la fois.']]),
      sc('Au fond', [['@', 'night', 3], ['nar', 'Tout en bas, une porte entrouverte d\'un doigt.', 'shake']])],
    z8: [sc('Le marché de Scorie', [['@', 'pits', 18], ['scorie', 'Abattez le mur, la Régence vous couvre d\'or.'], ['dart', 'On a déjà dit non.'], ['scorie', 'Alors jouons-le.', 'flash']]),
      sc('Refusé', [['@', 'night', 3], ['scorie', 'Ils vont me demander des comptes. Je n\'en ai plus.']])],
    z9: [talk('Le chemin de ronde', [['@', 'pits', 8], ['cendrelle', 'Dernière table avant le rempart. La Cendre en ternit une carte.'], ['pip', 'Respire.']]),
      talk('Il t\'a vu', [['@', 'pits', 3], ['malakor', 'Monte. Seul le premier pas est difficile.', 'shake']])]
  };
  const E = 'easy', M = 'medium';
  const nodes = [
    { id: 'z_intro', kind: 'story', s: 'z_intro', x: 50 },
    T({ id: 'z1', x: 26, name: 'La Surenchère', desc: 'Nouveau grand jeu : monte plus haut, ou encaisse.', req: ['z_intro'], need: 1, min: 8, diff: 2, rounds: [sur([bot('tison', 'novice')], 12, { meFirst: true, head: 4 })], seals: [3, 14, 'coupe'] }),
    { id: 'z_j1', kind: 'story', s: 'z_j1', x: 78, req: ['z1'], side: true },
    T({ id: 'z2', x: 58, name: 'Quitte ou Cendre', desc: 'Version extrême : premier à 30 points.', req: ['z1'], need: 1, min: 10, diff: 3, rounds: [stop([bot('cendrelle', M), bot('tison', E)], 30)], seals: [14, 20, 'double'] }),
    { id: 'z_i1', kind: 'story', s: 'z_i1', x: 18, req: ['z2'], side: true },
    T({ id: 'z3', x: 74, name: 'Les deux forgerons', desc: 'La Surenchère à trois.', req: ['z2'], need: 1, min: 10, diff: 3, then: ['z_f1'], rounds: [sur([bot('tison', 'novice'), bot('cendrelle', 'novice')], 12, { head: 3 })], seals: [3, 14, 'piege'] }),
    { id: 'z_f1', kind: 'story', s: 'z_f1', x: 20, req: ['z3'], side: true },
    { id: 'zq1', kind: 'quest', x: 22, name: 'Les outils de Tison', desc: 'Les Traces avec Tison.', req: ['z3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('tison', E), bot('dart', E)], 12)], seals: [6, 9, 'extreme'] },
    T({ id: 'z4', x: 46, name: 'La braise vivante', desc: 'La Braise à trois.', req: ['z3'], need: 1, min: 10, diff: 3, rounds: [braise([bot('cendrelle', M), bot('tison', E)])], seals: [9, 13, 'passe'] }),
    { id: 'z_m1', kind: 'story', s: 'z_m1', x: 80, req: ['z4'], side: true },
    T({ id: 'z5', x: 26, name: 'La table des déserteurs', desc: 'La Mise des Braves.', req: ['z4'], need: 1, min: 11, diff: 3, rounds: [{ mode: 'mise', max: 8, chips: 20, bots: [bot('scorie', 'novice'), bot('tison', 'novice')] }], seals: [3, 28, 'bigpot'] }),
    { id: 'zq2', kind: 'quest', x: 80, name: 'Le duel de Cendrelle', desc: 'Face à face : un seul trio.', req: ['z4'], need: 2, min: 9, diff: 3, rounds: [single([bot('cendrelle', E)]), single([bot('cendrelle', M)]), single([bot('cendrelle', M)])], seals: [6, 7, 'sweep'] },
    { id: 'z_i2', kind: 'story', s: 'z_i2', x: 76, req: ['z5'], side: true },
    T({ id: 'z6', x: 52, name: 'La grande forge', desc: 'La Surenchère. 2 manches à gagner sur 3.', req: ['z5'], need: 2, min: 18, diff: 4, rounds: [sur([bot('tison', E)], 12), sur([bot('cendrelle', E)], 12), sur([bot('tison', M)], 12)], seals: [8, 24, 'froid'] }),
    { id: 'zq3', kind: 'quest', x: 22, name: 'Les pierres du mur', desc: 'Le Plafond avec Tison.', req: ['z6'], need: 1, min: 11, diff: 3, rounds: [{ mode: 'plafond', points: 5, max: 15, bots: [bot('tison', E), bot('pip', E)] }], seals: [3, 14, 'exact'] },
    T({ id: 'z7', x: 28, name: 'La descente', desc: 'Quitte ou Cendre, la Braise, puis la Surenchère. Gagnes-en 2.', req: ['z6'], need: 2, min: 20, diff: 4, rounds: [stop([bot('cendrelle', M)], 28), braise([bot('tison', M), bot('pip', E)]), sur([bot('tison', M)], 12)], seals: [9, 20, 'sweep'] }),
    { id: 'z_j2', kind: 'story', s: 'z_j2', x: 80, req: ['z7'], side: true },
    T({ id: 'z8', x: 62, name: 'Le marché de Scorie', desc: 'La Surenchère à trois contre le capitaine.', req: ['z7'], need: 1, min: 11, diff: 4, rounds: [sur([bot('scorie', E), bot('tison', E)], 12, { head: 3 })], seals: [3, 14, 'vide'] }),
    T({ id: 'z9', x: 34, name: 'Le chemin de ronde', desc: 'Trio à quatre avec une carte cendrée.', req: ['z8'], need: 1, min: 12, diff: 4, rounds: [classic([bot('scorie', E), bot('cendrelle', M), bot('tison', E)], { ash: 1500 })], seals: [8, 11, 'first'] }),
    { id: 'z_m2', kind: 'story', s: 'z_m2', x: 18, req: ['z3'], side: true, secret: true },
    T({ id: 'zboss', kind: 'boss', x: 50, name: 'Malakor', desc: 'Premier duel : Surenchère, Quitte ou Cendre, Surenchère. 2 manches à gagner sur 3.', req: ['z9'], need: 2, min: 22, diff: 5, pre: 'z_pre', after: ['z_end', 'z_j3'],
      rounds: [sur([bot('malakor', E)], 12, { meFirst: true }), stop([bot('malakor', M)], 28), sur([bot('malakor', M)], 12)], seals: [9, 20, 'coupe'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 15, name: 'Les Fosses de Cendre', stone: 'Pierre de Braise', theme: 'ember', table: 'hell', bossSeals: 12, secretSeals: 15, trialTk: 40, questTk: 68,
    context: 'Une lave noire, des joueurs rongés par la peur de perdre, et sur un rempart, depuis des siècles : Malakor.',
    cendre: 'La Cendre fait miser plus pour ne pas perdre. Palier « Emprise » : cartes cendrées et braises.',
    nodes
  });
  A.next = 'Les Ruines de la Mémoire';
})();
