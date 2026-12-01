/* Mode Aventure, chapitre 3 : L'Archipel des Voiles Noires (Pierre du Pavillon). Gros jeu : Parole de Pirate. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  Object.assign(A.cast, { roxane: ['Roxane Trois-Dés', 109], pie: ['La Pie Cendrine', 165], latch1: ['Léo Latch', 180], latch2: ['Lino Latch', 184] });
  const liar = (bots, o) => Object.assign({ mode: 'liar', bots }, o || {});
  const stop = (bots, target) => ({ mode: 'stop', bots, target });
  Object.assign(A.audace, { bluff: 'Dans Parole de Pirate, fais passer 3 mensonges', catch: 'Dans Parole de Pirate, démasque un menteur', honest: 'Gagne Parole de Pirate sans jamais mentir' });

  Object.assign(A.story, {
    c_intro: S('scene', 'Les voiles noires', [
      ['@', 'fleet', 12], ['nar', 'Douze navires aux voiles noires encerclent l\'archipel. Le vent sent la poudre et le métal froid.'],
      ['brasse', 'Ils veulent la Pierre du Pavillon. Nous aussi. La différence, c\'est que nous sommes polis.'],
      ['dart', 'Laissez-moi parler. J\'ai le sens de la diplomatie et un chapeau neuf.'],
      ['nar', 'Un boulet traverse le chapeau neuf.', 'shake'],
      ['dart', '… J\'avais le sens de la diplomatie.'],
      ['@', 'port', 8], ['roxane', 'Des invités ! Chez nous, on ne se bat pas. On joue. Et le perdant lave le pont.', 'flash'],
      ['pip', 'Elle sourit trop. Ça sent le dé pipé.'],
      ['vag', 'À quoi joue-t-on ?'],
      ['roxane', 'Parole de Pirate, mon joli. Tu poses tes cartes, tu jures ce qu\'elles sont. Et tu mens comme tu respires.']
    ]),
    c_j1: S('journal', 'Page du vieux journal, jour 13', [
      ['vag', 'Ici, tout le monde ment et personne ne s\'en cache. C\'est presque reposant.'],
      ['vag', 'Leur or est gris. Quand on le gratte, il reste gris.'],
      ['vag', 'J\'ai menti trois fois ce soir. J\'étais très bon. Je n\'aime pas savoir ça.']
    ]),
    c_i1: S('talk', 'Les yeux de Roxane', [
      ['@', 'tavern', 6], ['pie', 'Un renseignement ? Je le vends. Deux fois, si le premier client n\'écoute pas.'],
      ['vag', 'Où est la Pierre ?'], ['pie', 'Là où Roxane regarde quand elle ment.'],
      ['pip', 'Elle ment tout le temps.'], ['pie', 'Alors observez bien ses yeux. Ça fera une pièce.']
    ]),
    c_f1: S('funny', 'Le perroquet témoin', [
      ['@', 'port', 0], ['dart', 'Ce perroquet va confirmer que je n\'ai pas triché. Parle, noble volatile.'],
      ['nar', 'Le perroquet s\'éclaircit la gorge.'], ['nar', '« Dart cache un sept dans sa botte ! »', 'shake'],
      ['dart', 'Il confond. C\'est un huit.'], ['pip', 'Merci pour l\'aveu.']
    ]),
    c_m1: S('manuscript', 'Registre de cargaison', [
      ['nar', '« Reçu : quarante caisses scellées. Ne pas ouvrir. Ne pas dormir à côté. »'],
      ['nar', '« Payé en or neuf. L\'or a terni avant la fin du déchargement. »'],
      ['nar', '« Expéditeur : la Régence. Destinataire : qui voudra bien devenir avide. »']
    ]),
    c_i2: S('talk', 'Dans la cale scellée', [
      ['@', 'cave', 14], ['pip', 'Ne touche pas. C\'est de la Cendre. Des caisses entières.'],
      ['latch1', 'On voulait juste la revendre.'], ['latch2', 'Depuis, mon frère compte ses doigts.'], ['latch1', 'Il m\'en doit un.'],
      ['vag', 'Ils la livrent exprès. Pour que les gens se méfient les uns des autres.'],
      ['dart', 'Tu parles comme quelqu\'un qui connaît leurs méthodes.'], ['nar', 'Personne ne rit.']
    ]),
    c_m2: S('manuscript', 'Carnet de Roxane (chemin secret)', [
      ['nar', '« L\'homme à la carte vierge viendra. On m\'a dit de le laisser gagner. »'],
      ['nar', '« Je ne laisse gagner personne. Qu\'ils viennent me le reprocher. »'],
      ['nar', 'Au bas de la page, un nom raturé : Malakor.']
    ]),
    c_j2: S('journal', 'Page du vieux journal, jour 15', [
      ['vag', 'Brasse dit qu\'oser sans regarder, ce n\'est pas de l\'audace, c\'est de la chance.'],
      ['vag', 'La Pie m\'a donné un nom gratuitement : Malakor. Gratuitement. Ça m\'a fait peur.'],
      ['vag', 'En l\'entendant, mon pendentif a vibré.']
    ]),
    c_pre: S('scene', 'Le défi de Roxane', [
      ['@', 'deck', 16], ['roxane', 'Tu as battu mes matelots. Charmant. Ils trichent mal, c\'est ma faute.'],
      ['dart', 'Trois contre une, madame. Rendez la Pierre.'],
      ['roxane', 'Toi, tu vas t\'asseoir et trembler. Moi, je vais lancer mes trois dés.', 'shake'],
      ['nar', 'Les dés tombent. Tous les trois montrent une face noire.'],
      ['roxane', 'Oh. D\'habitude, ils mentent mieux que ça.', 'flash'],
      ['pip', 'La Cendre la tient. Elle a peur et elle ne le sait pas.'],
      ['vag', 'Distribue.']
    ]),
    c_end: S('scene', 'La Pierre du Pavillon', [
      ['@', 'deck', 4], ['roxane', 'Perdu. Sans tricher. Enfin, sans que ça marche.'],
      ['@', 'stone', 3], ['nar', 'Du grand mât tombe un pavillon noir. Enroulée dedans, une pierre rouge sombre.', 'flash'],
      ['roxane', 'Un conseil gratuit, le seul de ma vie : celui qui paie en cendre cherche une forêt.'],
      ['pip', 'La Grande Sylve…'],
      ['@', 'fleet', 6], ['brasse', 'Les voiles noires se dispersent. Certaines restent. Elles attendent un ordre.'],
      ['dart', 'Qu\'elles attendent. J\'ai un pont à ne pas laver.']
    ]),
    c_j3: S('journal', 'Page du vieux journal, jour 17', [
      ['vag', 'Trois pierres. Un nom : Malakor.'],
      ['vag', 'Roxane devait me laisser gagner. Quelqu\'un veut que je les rassemble.'],
      ['vag', 'Prochaine route : la Grande Sylve.']
    ])
  });

  const E = 'easy', M = 'medium';
  const two = (a, b) => [bot('latch1', a), bot('latch2', b)];
  const duo = () => [bot('latch1', E), bot('brasse', M), bot('latch2', E)];
  A.chapters.push({
    id: 3, name: 'L\'Archipel des Voiles Noires', stone: 'Pierre du Pavillon', theme: 'pirates', bossSeals: 6, secretSeals: 12, trialTk: 16, questTk: 39,
    context: 'Des pillards aux voiles noires courent après la même Pierre que toi. Leur or est terni, et chacun triche.',
    cendre: 'La Cendre voyage en caisses scellées. Elle rend avide : ici, mentir fait partie du jeu.',
    nodes: [
      { id: 'c_intro', kind: 'story', s: 'c_intro', x: 50 },
      T({ id: 'c1', x: 24, name: 'Parole de Pirate', desc: 'Nouveau grand jeu : mens bien, démasque les autres.', req: ['c_intro'], need: 1, min: 6, diff: 2, rounds: [liar(two('novice', 'novice'), { mine: 6, meFirst: true })], seals: [0, 6, 'catch'] }),
      { id: 'c_j1', kind: 'story', s: 'c_j1', x: 78, req: ['c1'], side: true },
      T({ id: 'c2', x: 52, name: 'L\'abordage', desc: 'Trio en équipe avec le Capitaine Brasse.', req: ['c1'], need: 1, min: 9, diff: 2, rounds: [classic(duo(), { team: true })], seals: [5, 7, 'combo'] }),
      { id: 'c_i1', kind: 'story', s: 'c_i1', x: 18, req: ['c2'], side: true },
      T({ id: 'c3', x: 74, name: 'La grande tablée', desc: 'Parole de Pirate à quatre.', req: ['c2'], need: 1, min: 8, diff: 2, then: ['c_f1'], rounds: [liar([bot('latch1', E), bot('pie', E), bot('latch2', 'novice')], { mine: 5 })], seals: [0, 5, 'bluff'] }),
      { id: 'c_f1', kind: 'story', s: 'c_f1', x: 20, req: ['c3'], side: true },
      { id: 'cq1', kind: 'quest', x: 22, name: 'La taverne du Mât Penché', desc: 'Quitte ou Cendre avec la Pie.', req: ['c3'], need: 1, min: 8, diff: 2, rounds: [stop([bot('pie', E), bot('zeb', E)], 22)], seals: [6, 9, 'double'] },
      T({ id: 'c4', x: 48, name: 'La carte au trésor', desc: 'Les Traces : retrouve les trios au milieu. 2 manches à gagner sur 3.', req: ['c3'], need: 2, min: 11, diff: 3, rounds: [memory(two(E, E), 9), memory(two(E, M), 9), memory(two(E, E), 9)], seals: [5, 7, 'sweep'] }),
      { id: 'c_m1', kind: 'story', s: 'c_m1', x: 80, req: ['c4'], side: true },
      { id: 'cq2', kind: 'quest', x: 80, name: 'Les frères Latch', desc: 'Parole de Pirate en équipe avec Mère Houla.', req: ['c4'], need: 1, min: 8, diff: 2, rounds: [liar([bot('latch1', E), bot('houla', M), bot('latch2', E)], { team: true })], seals: [0, 6, 'bluff'] },
      T({ id: 'c5', x: 26, name: 'Équipage contre équipage', desc: 'Parole de Pirate en 2 contre 2. 2 manches à gagner sur 3.', req: ['c4'], need: 2, min: 12, diff: 3, rounds: [0, 1, 2].map(() => liar([bot('latch1', E), bot('brasse', M), bot('latch2', E)], { team: true })), seals: [1, 6, 'sweep'] }),
      { id: 'c_i2', kind: 'story', s: 'c_i2', x: 76, req: ['c5'], side: true },
      { id: 'cq3', kind: 'quest', x: 78, name: 'Le dernier doublon', desc: 'Un seul trio décide, en 8 tours.', req: ['c5'], need: 1, min: 5, diff: 3, rounds: [single(two(E, E), 8)], seals: [4, 6, 'extreme'] },
      T({ id: 'c6', x: 54, name: 'Le pont principal', desc: 'Trio à quatre. 2 manches à gagner sur 3, cartes cendrées.', req: ['c5'], need: 2, min: 13, diff: 3, rounds: [0, 1, 2].map((i) => classic([bot('latch1', E), bot('pie', i === 1 ? M : E), bot('latch2', E)], { ash: 2300 })), seals: [5, 7, 'sweep'] }),
      { id: 'c_j2', kind: 'story', s: 'c_j2', x: 22, req: ['c6'], side: true },
      T({ id: 'c7', x: 28, name: 'La nuit des mensonges', desc: 'Parole de Pirate, Quitte ou Cendre, puis Trio en équipe. Gagnes-en 2.', req: ['c6'], need: 2, min: 14, diff: 4, rounds: [liar(two(E, M), { mine: 7 }), stop(two(E, E), 22), classic(duo(), { team: true, ash: 2200 })], seals: [4, 7, 'first'] }),
      { id: 'c_m2', kind: 'story', s: 'c_m2', x: 82, req: ['c3'], side: true, secret: true },
      T({ id: 'cboss', kind: 'boss', x: 50, name: 'Roxane Trois-Dés', desc: 'Parole de Pirate, Trio cendré, puis Parole de Pirate. 2 manches à gagner sur 3.', req: ['c7'], need: 2, min: 15, diff: 4, pre: 'c_pre', after: ['c_end', 'c_j3'],
        rounds: [liar([bot('roxane', E), bot('dart', 'novice')], { mine: 5, meFirst: true }), classic([bot('roxane', M), bot('dart', E), bot('pip', E)], { ash: 1800 }), liar([bot('roxane', M), bot('pip', 'novice')], { mine: 5 })], seals: [3, 7, 'catch'] })
    ]
  });
  A.next = 'La Grande Sylve';
})();
