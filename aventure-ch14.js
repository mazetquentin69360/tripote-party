/* Mode Aventure, chapitre 14 : Le Domaine des Ombres (Pierre d'Ombre). Gros jeu : La Taupe Cendrée. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory } = A.kit;
  Object.assign(A.cast, { umbra: ['Umbra', 85], ortie: ['Mère Ortie', 336], echo: ['Petit Écho', 310], reflet: ['Ton Reflet', 177] });
  Object.assign(A.audace, { sansfaute: 'Aucune mission ratée', flairer: 'Flaire la Taupe quand elle pose la plus faible' });
  const mole = (bots, goal, crew, o) => Object.assign({ mode: 'taupe', bots, goal, crew }, o || {});
  const night = (bots, values) => Object.assign(memory(bots, values || 12), { flash: 900, title: 'Les Traces de nuit' });
  const liar = (bots, o) => Object.assign({ mode: 'liar', bots }, o || {});

  Object.assign(A.story, {
    o_intro: S('scene', 'Là où les reflets parlent', [
      ['@', 'shadow', 8], ['nar', 'Le Domaine des Ombres. Les flaques montrent ce qu\'on faisait hier.'],
      ['umbra', 'Ici, ne croyez pas votre reflet. Il ment mieux que vous.'],
      ['dart', 'Impossible. Je suis imbattable.'], ['nar', 'Son reflet hausse les épaules.', 'shake'],
      ['ortie', 'Une taupe de Cendre voyage avec chaque groupe qui entre. Chez vous aussi.', 'flash']
    ]),
    o_j1: S('journal', 'Page du vieux journal, jour 96', [
      ['vag', 'Quelqu\'un parmi nous renseigne la Cendre.'],
      ['vag', 'J\'ai regardé Pip dormir. Je me suis trouvé laid de le soupçonner.'],
      ['vag', 'C\'est exactement ce qu\'elle veut.']
    ]),
    o_i1: S('talk', 'La flaque', [
      ['@', 'well', 6], ['echo', 'Dans l\'eau, je t\'ai vu. Tu dessinais des cartes.'],
      ['vag', 'Quand ?'], ['echo', 'Avant qu\'il y ait des pierres.'],
      ['pip', 'Avant ? Il n\'a pas l\'air si vieux.']
    ]),
    o_f1: S('funny', 'L\'ombre de Dart', [
      ['@', 'shadow', 3], ['dart', 'Mon ombre me suit.'], ['umbra', 'C\'est son métier.'], ['dart', 'Elle me suit mal. Elle a pris la pause.'],
      ['nar', 'L\'ombre reprit le travail après le goûter.', 'shake']
    ]),
    o_m1: S('manuscript', 'Voix de Mortemer', [
      ['nar', '« Ici Mortemer. Nous achetons les mémoires au poids. »'],
      ['nar', '« Prix spécial pour celle de l\'inventeur. Il sait qui il est. Plus maintenant. »']
    ]),
    o_i2: S('talk', 'Mère Ortie', [
      ['@', 'night', 6], ['ortie', 'Les pierres obéissent au jeu. Quelqu\'un a écrit le jeu.'],
      ['dart', 'Un vieux sage.'], ['ortie', 'Il était jeune. Il avait de l\'aide.'],
      ['nar', 'Elle regarde tes mains.', 'flash']
    ]),
    o_m2: S('manuscript', 'Premier brouillon des règles (chemin secret)', [
      ['nar', '« Trois cartes pareilles : l\'accord. Un 7 : le Serment. »'],
      ['nar', '« Corrigé par moi : laisser à chacun une chance de revenir. »'],
      ['nar', 'La correction est de ton écriture.', 'flash']
    ]),
    o_j2: S('journal', 'Page du vieux journal, jour 99', [
      ['vag', 'J\'ai aidé à créer le jeu.'],
      ['vag', 'C\'est pour ça que les cartes chauffent. Elles reconnaissent la main.'],
      ['vag', 'J\'ai laissé à chacun une chance de revenir. J\'espère que ça vaut pour moi.']
    ]),
    o_pre: S('scene', 'Face au miroir', [
      ['@', 'shadow', 22], ['reflet', 'Je suis ce que tu étais : celui qui savait tout.', 'shake'],
      ['reflet', 'Tu as jeté ta mémoire. Moi, je l\'ai ramassée.'],
      ['pip', 'Il a ta voix.'], ['vag', 'Pas mon ton.', 'flash']
    ]),
    o_end: S('scene', 'La Pierre d\'Ombre', [
      ['@', 'shadow', 4], ['reflet', 'Garde tes amis. Ils pèsent plus lourd que moi.'],
      ['@', 'stone', 3], ['nar', 'La Pierre d\'Ombre glisse hors du miroir, froide et lisse.', 'flash'],
      ['@', 'night', 6], ['dart', 'Alors comme ça, tu as inventé le jeu.'], ['vag', 'Aidé.'],
      ['dart', 'Donc la règle qui m\'a fait perdre mardi, c\'est toi.', 'shake']
    ]),
    o_j3: S('journal', 'Page du vieux journal, jour 100', [
      ['vag', 'Cent jours. Quatorze pierres.'],
      ['vag', 'Je préfère ce que je suis avec eux à ce que savait le reflet.'],
      ['vag', 'Direction les Fosses. Il paraît que Malakor nous attend.']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    o1: [talk('La Taupe Cendrée', [['@', 'shadow', 4], ['umbra', 'Un chef choisit l\'équipe. Chacun pose une carte cachée. Le total doit atteindre l\'objectif.'], ['umbra', 'La Taupe veut faire échouer. Observe qui part quand ça rate.'], ['pip', 'Je peux flairer ?'], ['umbra', 'Une seule fois.']]),
      talk('Démasquée', [['@', 'shadow', 2], ['umbra', 'Bien vu. Elle ne s\'y attendait pas.']])],
    o2: [sc('La nuit sans lune', [['@', 'night', 12], ['ortie', 'Les cartes se referment vite ici. Regarde une fois, retiens pour toujours.']]),
      sc('Vu dans le noir', [['@', 'night', 3], ['nar', 'Tes yeux s\'habituent. Quelque chose d\'autre aussi.', 'shake']])],
    o3: [talk('Les reflets menteurs', [['@', 'shadow', 8], ['umbra', 'Parole de Pirate, version ombres. Ils jurent tous.'], ['dart', 'Un pirate ici ? Il est perdu.']]),
      talk('Pris sur le fait', [['@', 'well', 2], ['umbra', 'Les flaques t\'applaudissent. En clapotant.']])],
    oq1: [fun('La collection d\'Écho', [['@', 'well', 4], ['echo', 'J\'ai caché mes cailloux. Je sais plus où.'], ['pip', 'Ils sont cartes, tes cailloux.'], ['echo', 'Chut.']]),
      fun('Retrouvés', [['@', 'well', 2], ['nar', 'Il en cache aussitôt trois, pour recommencer.', 'shake']])],
    o4: [sc('L\'expédition', [['@', 'shadow', 14], ['ortie', 'À trois par mission, la Taupe se cache mieux. Additionne les soupçons.']]),
      sc('Rentrés', [['@', 'night', 3], ['nar', 'Le groupe revient. Personne ne se tourne le dos.', 'flash']])],
    o5: [talk('La carte noire', [['@', 'shadow', 8], ['ortie', 'Une valeur est empoisonnée. La réussir coûte cher.'], ['dart', 'Laquelle ?'], ['ortie', 'C\'est écrit en haut. Lis.']]),
      sc('Sans venin', [['@', 'well', 3], ['nar', 'La carte noire reste au fond, très vexée.', 'flash']])],
    oq2: [talk('Le marchand de mensonges', [['@', 'night', 4], ['echo', 'Lui, il vend des faux souvenirs. Fais-lui la même.']]),
      talk('Remboursé', [['@', 'night', 2], ['echo', 'Il a pleuré pour de faux.']])],
    o6: [sc('La grande chasse à la Taupe', [['@', 'shadow', 16], ['umbra', 'Deux enquêtes à réussir sur trois. La Taupe change à chaque fois.']]),
      sc('Terrier vide', [['@', 'night', 3], ['nar', 'Un tunnel de cendre s\'effondre sous vos pieds.', 'shake']])],
    oq3: [sc('Le pont des deux ombres', [['@', 'shadow', 10], ['ortie', 'En relais : trois trios, chacun au moins un.'], ['dart', 'Je fais le premier. Le deuxième aussi, si tu insistes.']]),
      talk('Traversé', [['@', 'shadow', 3], ['ortie', 'Vos ombres se sont serré la main.']])],
    o7: [sc('La nuit des trois épreuves', [['@', 'night', 12], ['umbra', 'La nuit, le mensonge, puis la Taupe. Gagnes-en deux.']]),
      sc('Aube grise', [['@', 'shadow', 3], ['echo', 'T\'as pas dormi. Moi non plus. C\'était bien.', 'flash']])],
    o8: [sc('Le conseil des cinq', [['@', 'shadow', 18], ['ortie', 'Cinq autour du feu. Les soupçons courent. Garde la tête froide.']]),
      sc('Le feu tient', [['@', 'night', 3], ['nar', 'Le feu brûle droit. La Cendre recule d\'un pas.', 'flash']])],
    o9: [talk('Le couloir des miroirs', [['@', 'well', 8], ['umbra', 'Trio, mais les miroirs ternissent une carte du centre.'], ['dart', 'Je me recoiffe vite fait.']]),
      talk('Sortie', [['@', 'shadow', 3], ['umbra', 'Derrière cette porte, c\'est toi.', 'shake']])]
  };
  const E = 'easy', M = 'medium';
  const crew = (a, b, c) => [bot('umbra', a), bot('ortie', b), bot('echo', c)];
  const trio = (a, b) => [bot('umbra', a), bot('ortie', b)];
  const nodes = [
    { id: 'o_intro', kind: 'story', s: 'o_intro', x: 50 },
    T({ id: 'o1', x: 26, name: 'La Taupe Cendrée', desc: 'Nouveau grand jeu : à trois, trouve la Taupe.', req: ['o_intro'], need: 1, min: 9, diff: 2, rounds: [mole(trio('novice', 'novice'), 13, 2, { meFirst: true })], seals: [2, 12, 'sansfaute'] }),
    { id: 'o_j1', kind: 'story', s: 'o_j1', x: 78, req: ['o1'], side: true },
    T({ id: 'o2', x: 58, name: 'La nuit sans lune', desc: 'Les Traces de nuit : les cartes se referment vite.', req: ['o1'], need: 1, min: 8, diff: 3, rounds: [night([bot('ortie', E), bot('echo', E)])], seals: [6, 9, 'combo'] }),
    { id: 'o_i1', kind: 'story', s: 'o_i1', x: 18, req: ['o2'], side: true },
    T({ id: 'o3', x: 74, name: 'Les reflets menteurs', desc: 'Parole de Pirate à trois.', req: ['o2'], need: 1, min: 10, diff: 3, then: ['o_f1'], rounds: [liar([bot('umbra', 'novice'), bot('echo', 'novice')])], seals: [4, 14, 'catch'] }),
    { id: 'o_f1', kind: 'story', s: 'o_f1', x: 20, req: ['o3'], side: true },
    { id: 'oq1', kind: 'quest', x: 22, name: 'La collection d\'Écho', desc: 'Les Traces de nuit avec Écho.', req: ['o3'], need: 1, min: 8, diff: 2, rounds: [night([bot('echo', E), bot('pip', E)], 10)], seals: [6, 9, 'extreme'] },
    T({ id: 'o4', x: 46, name: 'L\'expédition', desc: 'La Taupe : missions à trois.', req: ['o3'], need: 1, min: 10, diff: 3, rounds: [mole(crew(E, E, E), 21, 3)], seals: [2, 12, 'flairer'] }),
    { id: 'o_m1', kind: 'story', s: 'o_m1', x: 80, req: ['o4'], side: true },
    T({ id: 'o5', x: 26, name: 'La carte noire', desc: 'La Carte Poison : le 8 est empoisonné.', req: ['o4'], need: 1, min: 10, diff: 3, rounds: [{ mode: 'poison', poison: 8, bots: [bot('ortie', M), bot('echo', E)] }], seals: [9, 13, 'nopoison'] }),
    { id: 'oq2', kind: 'quest', x: 80, name: 'Le marchand de mensonges', desc: 'Parole de Pirate en tête à tête.', req: ['o4'], need: 1, min: 9, diff: 3, rounds: [liar([bot('echo', E)])], seals: [4, 14, 'bluff'] },
    { id: 'o_i2', kind: 'story', s: 'o_i2', x: 76, req: ['o5'], side: true },
    T({ id: 'o6', x: 52, name: 'La grande chasse', desc: 'La Taupe. 2 enquêtes à réussir sur 3.', req: ['o5'], need: 2, min: 18, diff: 4, rounds: [mole(trio(E, E), 13, 2), mole(crew(E, M, E), 21, 3), mole(trio(M, E), 14, 2)], seals: [4, 14, 'sansfaute'] }),
    { id: 'oq3', kind: 'quest', x: 22, name: 'Le pont des deux ombres', desc: 'Le Relais en équipe avec Umbra.', req: ['o6'], need: 1, min: 11, diff: 3, rounds: [{ mode: 'relais', team: true, bots: [bot('ortie', E), bot('umbra', M), bot('echo', E)] }], seals: [10, 14, 'relais'] },
    T({ id: 'o7', x: 28, name: 'La nuit des trois épreuves', desc: 'La nuit, le Menteur, puis la Taupe. Gagnes-en 2.', req: ['o6'], need: 2, min: 18, diff: 4, rounds: [night([bot('ortie', M), bot('pip', E)]), liar([bot('umbra', E), bot('echo', E)]), mole(trio(E, E), 13, 2)], seals: [8, 13, 'sweep'] }),
    { id: 'o_j2', kind: 'story', s: 'o_j2', x: 80, req: ['o7'], side: true },
    T({ id: 'o8', x: 62, name: 'Le conseil des cinq', desc: 'La Taupe à cinq.', req: ['o7'], need: 1, min: 12, diff: 4, rounds: [mole(crew(E, E, E).concat([bot('dart', E)]), 20, 3)], seals: [2, 12, 'flairer'] }),
    T({ id: 'o9', x: 34, name: 'Le couloir des miroirs', desc: 'Trio à trois avec une carte cendrée.', req: ['o8'], need: 1, min: 11, diff: 4, rounds: [classic([bot('umbra', M), bot('ortie', E)], { ash: 1500 })], seals: [9, 13, 'first'] }),
    { id: 'o_m2', kind: 'story', s: 'o_m2', x: 18, req: ['o3'], side: true, secret: true },
    T({ id: 'oboss', kind: 'boss', x: 50, name: 'Ton Reflet', desc: 'La Taupe, le Menteur, puis un Trio contre ton reflet. 2 manches à gagner sur 3.', req: ['o9'], need: 2, min: 20, diff: 5, pre: 'o_pre', after: ['o_end', 'o_j3'],
      rounds: [mole(trio(E, E), 13, 2, { meFirst: true }), liar([bot('reflet', M)]), classic([bot('reflet', M)], { meFirst: true })], seals: [8, 13, 'sweep'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 14, name: 'Le Domaine des Ombres', stone: 'Pierre d\'Ombre', theme: 'shadow', table: 'haunt', bossSeals: 12, secretSeals: 15, trialTk: 38, questTk: 66,
    context: 'Des reflets qui mentent, une Taupe de Cendre dans le groupe, et une écriture sur les premières règles : la tienne.',
    cendre: 'La Cendre fait douter de ses amis. Palier « Emprise » : alliances fragiles, cartes visibles moins longtemps.',
    nodes
  });
  A.next = 'Les Fosses de Cendre';
})();
