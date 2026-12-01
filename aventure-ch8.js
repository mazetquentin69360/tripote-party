/* Mode Aventure, chapitre 8 : Les Terres Arides (Pierre du Canyon). Gros jeu : La Mise des Braves. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  Object.assign(A.cast, { billy: ['Billy Sabot', 307], pepite: ['La Mère Pépite', 188], maren: ['Maren la Traqueuse', 348], sherif: ['Le Shérif sans Ombre', 364] });
  Object.assign(A.audace, { trompe: 'Fais coucher tout le monde en relançant avec rien', strong: 'Gagne un abattage avec une Suite ou mieux', bigpot: 'Remporte un pot d\'au moins 20 braises', bounty: 'Réussis le trio de l\'avis de recherche' });
  const mise = (bots, max, o) => Object.assign({ mode: 'mise', bots, max, chips: 20 }, o || {});
  const chasse = (bots, points, o) => Object.assign({ mode: 'chasse', bots, points, wanted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }, o || {});

  Object.assign(A.story, {
    w_intro: S('scene', 'La terre qui craque', [
      ['@', 'canyon', 8], ['nar', 'Les Terres Arides. Des falaises rouges, un vent sec, et des puits d\'où monte une fumée noire.'],
      ['pepite', 'N\'y buvez pas. Ça donne soif de tout ce qu\'ont les autres.'],
      ['billy', 'La ville a un nouveau shérif. Il arrive à midi, et il n\'a pas d\'ombre.'],
      ['pip', 'À midi, personne n\'en a beaucoup.'], ['billy', 'Lui n\'en a pas à six heures.', 'shake'],
      ['@', 'saloon', 6], ['nar', 'Au saloon, on ne paie qu\'en braises. Elles ne valent rien dehors, tout dedans.'],
      ['pepite', 'La Pierre du Canyon est son étoile. Pour l\'approcher, il faut savoir miser. Et surtout savoir se coucher.'],
      ['dart', 'Me coucher ? Jamais.'], ['nar', 'Dart regarde le puits un peu trop longtemps.', 'flash']
    ]),
    w_j1: S('journal', 'Page du vieux journal, jour 53', [
      ['vag', 'Dart parle moins fort depuis les puits. Chez lui, c\'est un symptôme.'],
      ['vag', 'La fumée lui montre le jour où il a reculé. Il me l\'a raconté dans la forêt. Il ne veut pas le revoir.'],
      ['vag', 'Je ne sais pas quoi dire à quelqu\'un qui se souvient. Alors je distribue les cartes.']
    ]),
    w_i1: S('talk', 'La chasseuse', [
      ['@', 'canyon', 6], ['maren', 'Je viens de la mer. Je traque une prime.'],
      ['pip', 'Quelle prime ?'], ['maren', 'Un joueur au pendentif fêlé. On paie bien, de l\'autre côté.'],
      ['dart', 'Il faudra me passer sur le corps. Que j\'ai petit, je vous préviens.'],
      ['maren', 'Je ne chasse pas à la table. Jouons d\'abord.', 'flash']
    ]),
    w_f1: S('funny', 'L\'avis de recherche', [
      ['@', 'saloon', 3], ['dart', 'Un avis de recherche ! À mon effigie ! Enfin la gloire.'],
      ['billy', 'C\'est le menu.'], ['dart', '« Recherché : haricots. »'], ['billy', 'Vivants de préférence.'],
      ['nar', 'Dart garde tout de même l\'affiche.']
    ]),
    w_m1: S('manuscript', 'Contrat froissé', [
      ['nar', '« Ordre à la Traqueuse : ramener le joueur du milieu. Le ramener, pas le blesser. »'],
      ['nar', '« Il ne se souvient pas. Ne lui rappelez rien avant la dixième pierre. »'],
      ['nar', 'Signé d\'une vague noire. Le même cachet qu\'au royaume.']
    ]),
    w_i2: S('talk', 'Au bord du puits', [
      ['@', 'well', 4], ['dart', 'Le jour du recul, il y avait cette odeur.'],
      ['vag', 'Tu n\'es pas obligé d\'y retourner.'], ['dart', 'Justement. Cette fois, personne ne m\'oblige.'],
      ['nar', 'La fumée monte jusqu\'à ses moustaches. Dart ne bouge pas.', 'shake'],
      ['pip', 'Tu trembles.'], ['dart', 'Avec beaucoup de panache.']
    ]),
    w_m2: S('manuscript', 'La planche gravée (chemin secret)', [
      ['nar', '« Avant les vingt pierres, il y eut une partie où personne ne voulut se coucher. »'],
      ['nar', '« Les braises brûlèrent la table. Le joueur du milieu avait tout misé. »'],
      ['nar', 'Sous les mots, une fêlure dessinée, de haut en bas.']
    ]),
    w_j2: S('journal', 'Page du vieux journal, jour 56', [
      ['vag', 'Maren m\'a rendu le contrat. Elle a dit que la prime ne couvrait plus ses doutes.'],
      ['vag', 'Elle sait quelque chose sur moi. Je ne lui ai pas demandé.'],
      ['vag', 'Pour la première fois, ce n\'est pas parce que j\'ai oublié. C\'est parce que j\'ai peur de la réponse.']
    ]),
    w_pre: S('scene', 'Le Shérif sans Ombre', [
      ['@', 'saloon', 22], ['nar', 'Les portes battent. Le sol reste clair sous les bottes du shérif.'],
      ['sherif', 'Mon ombre, je l\'ai misée. J\'avais une très belle main.', 'shake'],
      ['sherif', 'Depuis, je ramasse celles des autres. Il m\'en faut une neuve.'],
      ['dart', 'Prenez la mienne. Si vous pouvez.'], ['vag', 'Dart.'], ['dart', 'Je ne recule pas. J\'ai essayé, c\'est mauvais pour le dos.', 'flash'],
      ['sherif', 'Alors asseyez-vous. Braises sur la table.']
    ]),
    w_end: S('scene', 'La Pierre du Canyon', [
      ['@', 'saloon', 4], ['sherif', 'Plus une braise. Il ne me reste que moi.'],
      ['nar', 'Sous ses bottes, une ombre revient, toute petite, comme celle d\'un enfant.', 'flash'],
      ['@', 'canyon', 4], ['nar', 'Les puits cessent de fumer un à un. Au fond du dernier, l\'eau est claire.'],
      ['@', 'stone', 3], ['nar', 'L\'étoile du shérif se détache : c\'est la Pierre du Canyon.'],
      ['pip', 'Dart, tu souris.'], ['dart', 'Un raton a le droit. Ne le répétez pas.'],
      ['maren', 'La dixième approche. Au Val Primordial, le mur devient mince. On le verra à l\'œil nu.']
    ]),
    w_j3: S('journal', 'Page du vieux journal, jour 58', [
      ['vag', 'Huit pierres. Dart a tenu.'],
      ['vag', 'J\'ai misé gros ce soir. Mes mains aimaient ça.'],
      ['vag', 'Elles se sont arrêtées quand Pip a posé la patte dessus.']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    w1: [talk('La Mise des Braves', [['@', 'saloon', 6], ['billy', 'Deux cartes à vous, trois au milieu. Elles se montrent une par une.'], ['billy', 'On reste, on suit, on mise, ou on se couche. Brelan, double paire, suite, paire : dans cet ordre.'], ['pip', 'Et les braises ?'], ['billy', 'Elles ne sortent pas d\'ici. Heureusement.']]),
      talk('Première mise', [['@', 'saloon', 2], ['billy', 'Tu t\'es couché au moins une fois ? Non ? Tu apprendras. Tout le monde apprend.'], ['dart', 'Pas moi.'], ['billy', 'Toi surtout.']])],
    w2: [sc('La Chasse', [['@', 'canyon', 14], ['maren', 'Chez nous, on affiche ce qu\'on cherche. Le trio recherché vaut trois points, les autres un.'], ['maren', 'Courir après la prime, ou ramasser le reste ? Choisis.'], ['dart', 'La prime. Question de style.']]),
      sc('La prime empochée', [['@', 'canyon', 3], ['maren', 'Tu ne vises pas seulement l\'affiche. Bien.'], ['nar', 'Elle décroche une feuille et la plie sans la montrer.', 'flash']])],
    w3: [talk('La tablée des prospecteurs', [['@', 'saloon', 6], ['pepite', 'Ils ont bu au puits. Chacun croit que les autres cachent une pépite.'], ['vag', 'Ils en cachent ?'], ['pepite', 'Moi, oui. Pas un mot.']]),
      talk('La pépite', [['@', 'saloon', 2], ['pepite', 'Tiens, regarde. C\'est un caillou. Il m\'a coûté trois amis.'], ['pip', 'Échange-le contre un.']])],
    wq1: [fun('Le cheval qui joue', [['@', 'canyon', 4], ['billy', 'Mon cheval a mangé le jeu. Retrouve les cartes par trois, avant la digestion.'], ['dart', 'Question de délicatesse.'], ['billy', 'Question de minutes.']]),
      fun('Le jeu rendu', [['@', 'canyon', 2], ['nar', 'Le cheval recrache le douze et garde le sept.', 'shake'], ['billy', 'Il a du goût.']])],
    w4: [sc('Les enchères du saloon', [['@', 'saloon', 10], ['pepite', 'À trois, les braises changent de mains vite. Regarde qui mise, pas seulement combien.'], ['pip', 'Billy se gratte quand il bluffe.'], ['billy', 'C\'est les puces.']]),
      sc('La salle se tait', [['@', 'saloon', 3], ['nar', 'Le pianiste s\'arrête. Tous regardent ton tas de braises.', 'flash'], ['pepite', 'La fumée va venir te souffler d\'en vouloir plus.']])],
    w5: [talk('Les noms sur les puits', [['@', 'well', 12], ['pepite', 'Chaque puits avait un nom. La fumée les a mélangés. Retrouvez-les.'], ['vag', 'Pour quoi faire ?'], ['pepite', 'Un puits qu\'on nomme redevient un puits.']]),
      sc('L\'eau claire', [['@', 'well', 3], ['nar', 'Un premier puits glougloute. L\'eau est froide et sans odeur.', 'flash'], ['pip', 'On peut boire !']])],
    wq2: [talk('Le convoi', [['@', 'canyon', 4], ['billy', 'La Chasse à deux contre deux. La prime de ton partenaire compte pour lui, couvre-le.'], ['dart', 'Le couvrir. J\'ai un chapeau.'], ['billy', 'Ça ira.']]),
      talk('Convoi arrivé', [['@', 'canyon', 2], ['billy', 'Arrivés entiers. Même les haricots.'], ['dart', 'Vivants ?'], ['billy', 'Discutables.']])],
    w6: [talk('Les duels', [['@', 'canyon', 18], ['maren', 'Face à face, un seul trio. Pas de seconde chance dans la manche.'], ['vag', 'Tu retiens la leçon de ta Régence ?'], ['maren', 'Je retiens qu\'elle n\'en laisse pas.']]),
      sc('Le contrat rendu', [['@', 'night', 6], ['maren', 'Garde ce papier. Je ne chasse plus ce soir.'], ['pip', 'Et demain ?'], ['maren', 'Demain, je réfléchis. C\'est nouveau.']])],
    wq3: [sc('La nuit des braises', [['@', 'saloon', 10], ['billy', 'À quatre, la dernière tournée. Le plus gros tas à la fin gagne la lanterne.'], ['pip', 'Et le plus petit ?'], ['billy', 'La vaisselle.']]),
      talk('La lanterne', [['@', 'night', 3], ['billy', 'La lanterne est à toi. Elle fait une ombre à tout le monde.'], ['dart', 'Voilà ce qu\'il manquait au shérif.']])],
    w7: [sc('La mine aux visages', [['@', 'well', 14], ['nar', 'Au fond de la mine, la roche renvoie des reflets. Le tien joue avant toi.'], ['pip', 'Il mise tout.'], ['vag', 'Moi non.'], ['nar', 'Le reflet sourit, comme s\'il avait déjà entendu ça.', 'shake']]),
      sc('Remonter', [['@', 'canyon', 4], ['nar', 'La lumière du jour fait cligner les yeux. Le reflet est resté en bas.', 'flash'], ['dart', 'Qu\'il y reste.']])],
    w8: [sc('Dart face au puits', [['@', 'well', 22], ['dart', 'Cette partie-là, c\'est la mienne. Reste à côté. Pas devant.'], ['vag', 'À côté.'], ['nar', 'La fumée prend la forme de la chose qui l\'a fait fuir.', 'shake']]),
      sc('Il tient', [['@', 'well', 26], ['dart', 'En garde, et sans trembler. Enfin… sans partir.', 'flash'], ['nar', 'La fumée recule. C\'est la première fois que Dart voit un dos.']])]
  };
  const E = 'easy', M = 'medium';
  const nodes = [
    { id: 'w_intro', kind: 'story', s: 'w_intro', x: 50 },
    T({ id: 'w1', x: 26, name: 'La Mise des Braves', desc: 'Nouveau grand jeu : mise, bluffe, ou couche-toi.', req: ['w_intro'], need: 1, min: 7, diff: 2, rounds: [mise([bot('billy', 'novice')], 6, { meFirst: true, bonus: 3 })], seals: [2, 18, 'strong'] }),
    { id: 'w_j1', kind: 'story', s: 'w_j1', x: 78, req: ['w1'], side: true },
    T({ id: 'w2', x: 56, name: 'La Chasse', desc: 'Nouvelle règle : le trio recherché vaut 3 points.', req: ['w1'], need: 1, min: 9, diff: 2, rounds: [chasse([bot('maren', E), bot('pip', E)], 6)], seals: [8, 14, 'bounty'] }),
    { id: 'w_i1', kind: 'story', s: 'w_i1', x: 18, req: ['w2'], side: true },
    T({ id: 'w3', x: 74, name: 'La tablée des prospecteurs', desc: 'Trio à quatre, cartes cendrées.', req: ['w2'], need: 1, min: 8, diff: 2, then: ['w_f1'], rounds: [classic([bot('pepite', E), bot('billy', E), bot('pip', E)], { ash: 2200 })], seals: [6, 9, 'first'] }),
    { id: 'w_f1', kind: 'story', s: 'w_f1', x: 20, req: ['w3'], side: true },
    { id: 'wq1', kind: 'quest', x: 22, name: 'Le cheval qui joue', desc: 'Les Traces avec Billy et Pip.', req: ['w3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('billy', E), bot('pip', E)], 10)], seals: [5, 8, 'extreme'] },
    T({ id: 'w4', x: 48, name: 'Les enchères du saloon', desc: 'La Mise à trois. Tu pars avec un peu d\'avance.', req: ['w3'], need: 1, min: 10, diff: 3, rounds: [mise([bot('pepite', E), bot('billy', 'novice')], 6, { bonus: 12 })], seals: [3, 15, 'bigpot'] }),
    { id: 'w_m1', kind: 'story', s: 'w_m1', x: 80, req: ['w4'], side: true },
    T({ id: 'w5', x: 26, name: 'Les noms sur les puits', desc: 'Les Traces, adversaires attentifs. 2 manches à gagner sur 3.', req: ['w4'], need: 2, min: 12, diff: 3, rounds: [memory([bot('pepite', M), bot('billy', E)], 11), memory([bot('pepite', E), bot('billy', E)], 11), memory([bot('pepite', M), bot('pip', E)], 11)], seals: [6, 9, 'combo'] }),
    { id: 'wq2', kind: 'quest', x: 80, name: 'Le convoi', desc: 'La Chasse en équipe avec Billy.', req: ['w4'], need: 1, min: 9, diff: 3, rounds: [chasse([bot('maren', M), bot('billy', M), bot('pepite', E)], 6, { team: true })], seals: [8, 12, 'bounty'] },
    { id: 'w_i2', kind: 'story', s: 'w_i2', x: 76, req: ['w5'], side: true },
    T({ id: 'w6', x: 54, name: 'Les duels', desc: 'Face à face contre Maren : un seul trio. 2 manches à gagner sur 3.', req: ['w5'], need: 2, min: 10, diff: 3, rounds: [single([bot('maren', E)]), single([bot('maren', E)]), single([bot('maren', M)])], seals: [4, 7, 'sweep'] }),
    { id: 'wq3', kind: 'quest', x: 22, name: 'La nuit des braises', desc: 'La Mise à quatre.', req: ['w6'], need: 1, min: 11, diff: 3, rounds: [mise([bot('billy', 'novice'), bot('pepite', 'novice'), bot('dart', 'novice')], 6, { bonus: 14 })], seals: [3, 15, 'bigpot'] },
    T({ id: 'w7', x: 30, name: 'La mine aux visages', desc: 'La Mise, La Chasse, puis Les Traces. Gagnes-en 2.', req: ['w6'], need: 2, min: 16, diff: 4, rounds: [mise([bot('maren', E)], 6), chasse([bot('maren', M), bot('pip', E)], 6), memory([bot('pepite', M), bot('pip', E)], 11)], seals: [6, 14, 'sweep'] }),
    { id: 'w_j2', kind: 'story', s: 'w_j2', x: 80, req: ['w7'], side: true },
    T({ id: 'w8', x: 62, name: 'Dart face au puits', desc: 'La Chasse en équipe avec Dart.', req: ['w7'], need: 1, min: 10, diff: 4, rounds: [chasse([bot('sherif', M), bot('dart', M), bot('billy', M)], 7, { team: true })], seals: [8, 14, 'bounty'] }),
    { id: 'w_m2', kind: 'story', s: 'w_m2', x: 18, req: ['w3'], side: true, secret: true },
    T({ id: 'wboss', kind: 'boss', x: 50, name: 'Le Shérif sans Ombre', desc: 'La Mise, La Chasse, puis La Mise. 2 manches à gagner sur 3.', req: ['w8'], need: 2, min: 18, diff: 4, pre: 'w_pre', after: ['w_end', 'w_j3'],
      rounds: [mise([bot('sherif', E), bot('dart', 'novice')], 7, { meFirst: true }), chasse([bot('sherif', M), bot('dart', E), bot('pip', E)], 7, { ash: 1700 }), mise([bot('sherif', M)], 8)], seals: [5, 18, 'strong'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 8, name: 'Les Terres Arides', stone: 'Pierre du Canyon', theme: 'west', bossSeals: 9, secretSeals: 15, trialTk: 26, questTk: 54,
    context: 'Des falaises rouges, des puits qui fument noir, une chasseuse venue de la mer et un shérif qui a perdu son ombre. Dart va devoir tenir bon.',
    cendre: 'La Cendre donne envie de miser trop. Palier « Voile » : les cartes restent visibles un peu moins longtemps.',
    nodes
  });
  A.next = 'Le Val Primordial';
})();
