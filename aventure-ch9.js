/* Mode Aventure, chapitre 9 : Le Val Primordial (Pierre Primordiale). Gros jeu : La Route des Pierres. Pas de gardien. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  Object.assign(A.cast, { rita: ['Rita la Fouilleuse', 318], rex: ['Vieux Rex', 79], braisou: ['Braisou', 337], ecailles: ['La Reine des Écailles', 386] });
  Object.assign(A.audace, { intact: 'Gagne sans jamais être bloqué ni repoussé', sprint: 'Arrive au col avec une carte de 6 ou plus', rock: 'Lance un éboulement', relais: 'Chacun de vous deux réussit au moins un trio' });
  const route = (bots, goal, o) => Object.assign({ mode: 'route', bots, goal, max: 22 }, o || {});
  const relais = (bots, o) => Object.assign({ mode: 'relais', bots, team: true }, o || {});
  const course = (bots, o) => Object.assign({ mode: 'course', bots, winTrios: 4 }, o || {});

  Object.assign(A.story, {
    n_intro: S('scene', 'Le mur mince', [
      ['@', 'night', 8], ['nar', 'Le Val Primordial. Au-dessus des fougères géantes, le ciel a un pli, comme une vitre.'],
      ['maren', 'Le voilà. Le mur. D\'ici, on le voit à l\'œil nu.'], ['pip', 'Il y a quelque chose derrière ?'],
      ['maren', 'D\'où je viens, on dit que oui. Et que ça attend.', 'flash'],
      ['@', 'primal', 10], ['rita', 'Mes fossiles se sont levés ce matin. Tous. Sans demander.'],
      ['rex', 'Je me suis juste étiré. Soixante millions d\'années, ça raidit.', 'shake'],
      ['dart', 'Un caillou qui parle. Enfin un adversaire à ma taille.'],
      ['rita', 'La Pierre Primordiale est au col. Pas de gardien : seulement la route, et ceux qui la veulent aussi.']
    ]),
    n_j1: S('journal', 'Page du vieux journal, jour 61', [
      ['vag', 'Les os du val portent des gravures. Ce ne sont pas des griffures.'],
      ['vag', 'J\'ai passé le doigt dessus. Mon doigt connaissait la suite du dessin.'],
      ['vag', 'Je l\'ai retiré avant la fin.']
    ]),
    n_i1: S('talk', 'Les os gravés', [
      ['@', 'well', 4], ['rita', 'Cette écriture n\'est pas d\'ici. Aucun peuple de l\'île ne taille comme ça.'],
      ['maren', 'Moi je l\'ai déjà vue. Sur les coques des navires de la Régence.'], ['pip', 'Des os plus vieux que les bateaux ?'],
      ['rita', 'Voilà ce qui m\'empêche de dormir. Ça et Rex qui ronfle.']
    ]),
    n_f1: S('funny', 'Rex et la brosse', [
      ['@', 'primal', 3], ['rex', 'On m\'a brossé pendant trois semaines. Au pinceau.'], ['rita', 'Pour la science.'],
      ['rex', 'Pour la science, brossez au moins entre les côtes.'], ['nar', 'Dart propose ses services contre un petit os. Refusé.', 'shake']
    ]),
    n_m1: S('manuscript', 'Fémur numéro douze', [
      ['nar', '« Nous avons bâti le mur avec le jeu. Tant que la partie dure, il tient. »'],
      ['nar', '« Chaque pierre reprise le rend plus mince. Il faudra choisir entre les pierres et le mur. »']
    ]),
    n_i2: S('talk', 'L\'œuf', [
      ['@', 'night', 4], ['braisou', 'Maman garde la route. Elle laisse passer ceux qui portent à deux.'],
      ['dart', 'À deux ? Je porte très bien tout seul.'], ['braisou', 'Elle dit que c\'est justement ceux-là qui tombent.'],
      ['pip', 'Je prends l\'autre bout, Dart.'], ['dart', 'Soit. Mais le bout glorieux est pour moi.']
    ]),
    n_m2: S('manuscript', 'La paroi (chemin secret)', [
      ['nar', 'Une paroi entière de gravures. Une table, des joueurs, un mur qui monte autour.'],
      ['nar', 'Un des joueurs porte un pendentif. Il tient les cartes.', 'flash'],
      ['nar', 'Quelqu\'un, bien plus tard, a gratté son visage.']
    ]),
    n_j2: S('journal', 'Page du vieux journal, jour 64', [
      ['vag', 'Rita m\'a demandé pourquoi je ne regarde pas la paroi.'],
      ['vag', 'J\'ai dit que j\'avais froid. Il faisait trente degrés.'],
      ['vag', 'Pip n\'a rien dit. Il s\'est assis entre la paroi et moi.']
    ]),
    n_pre: S('scene', 'La dernière montée', [
      ['@', 'primal', 22], ['nar', 'La Reine des Écailles barre le col de tout son long. Puis elle se pousse.'],
      ['ecailles', 'Je ne suis pas une porte. Je marche avec ceux qui montent.'], ['dart', 'Pas de duel ? J\'avais préparé un discours.'],
      ['ecailles', 'Garde-le pour la descente. En haut, il faudra aller vite, et à deux.', 'flash']
    ]),
    n_end: S('scene', 'La Pierre Primordiale', [
      ['@', 'stone', 3], ['nar', 'Au col, la Pierre Primordiale est tiède, posée dans un nid vide.'],
      ['ecailles', 'Prends-la. Mais regarde ce qu\'elle tenait.'],
      ['@', 'night', 8], ['nar', 'Le pli du ciel s\'ouvre d\'un doigt. De l\'autre côté : une voile noire, immobile.', 'shake'],
      ['maren', 'Ils savent maintenant par où passer.'], ['pip', 'On la repose ?'],
      ['ecailles', 'On ne repose pas ce qui a déjà changé. On avance avant eux.']
    ]),
    n_j3: S('journal', 'Page du vieux journal, jour 65', [
      ['vag', 'Neuf pierres. Je me suis réjoui, puis j\'ai vu la voile.'],
      ['vag', 'Et si chaque victoire était une brique en moins ?'],
      ['vag', 'Dart a porté l\'autre bout jusqu\'en haut. Il n\'a pas réclamé la gloire une seule fois. Ou deux.']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    n1: [talk('La Route des Pierres', [['@', 'primal', 6], ['rita', 'Pioche une carte, joue-en une. Les petites avancent, le 9 fait tomber des cailloux, le 10 te dégage.'], ['rex', 'Le 11, c\'est mon éternuement.'], ['pip', 'Et le 12 ?'], ['rita', 'Un rempart. Il encaisse un mauvais coup.']]),
      talk('Premier col', [['@', 'primal', 2], ['rex', 'Tu marches vite pour quelqu\'un sans queue.'], ['dart', 'On compense.']])],
    n2: [sc('Les fossiles debout', [['@', 'primal', 12], ['rita', 'Ils jouent comme des vivants. Retourne leurs cartes avant qu\'ils ne se rendorment.'], ['rex', 'J\'entends tout.']]),
      sc('Remis en place', [['@', 'primal', 3], ['nar', 'Un squelette salue et se rassoit, os après os.', 'flash'], ['pip', 'Il manque un petit doigt.'], ['dart', 'Je n\'ai rien pris.']])],
    n3: [talk('La Course', [['@', 'primal', 8], ['braisou', 'Chez nous il faut quatre trios. Trois, c\'est pour les œufs.'], ['dart', 'Quatre. Je commençais à peine.']]),
      talk('Essoufflé', [['@', 'primal', 2], ['braisou', 'Tu cours bien ! Moi je crache du feu quand je perds.'], ['pip', 'Alors on a bien fait de gagner.']])],
    nq1: [fun('La collection mélangée', [['@', 'well', 4], ['rita', 'Rex a éternué dans mes tiroirs. Retrouve les pièces par trois.'], ['rex', 'C\'était un petit éternuement.']]),
      fun('Rangé', [['@', 'well', 2], ['nar', 'Il reste une pièce sans tiroir : un bouton de manteau très moderne.', 'shake'], ['rita', 'Qui a un manteau, par ici ?']])],
    n4: [sc('L\'éboulis', [['@', 'primal', 14], ['rex', 'La route monte. Ici, on se bouscule. Garde toujours un 10 sous la patte.'], ['dart', 'Je préfère bousculer.']]),
      sc('Passés', [['@', 'primal', 3], ['nar', 'Les cailloux roulent derrière toi. Personne dessous. Presque.', 'shake'], ['rex', 'J\'irai me chercher plus tard.']])],
    n5: [talk('Porter à deux', [['@', 'night', 6], ['braisou', 'Le Relais : trois trios à vous deux, et chacun le sien. Si un seul fait tout, ça ne compte pas.'], ['dart', 'Quelle injustice envers les talentueux.']]),
      sc('Relais passé', [['@', 'night', 3], ['dart', 'J\'ai attendu mon tour. Note la date.', 'flash'], ['pip', 'Noté.']])],
    nq2: [talk('La sieste des géants', [['@', 'primal', 4], ['rita', 'Un seul trio, sans réveiller personne.'], ['braisou', 'Chut. Surtout au douze.']]),
      talk('Ils dorment', [['@', 'night', 2], ['nar', 'Un ronflement fait trembler le val.', 'shake'], ['pip', 'C\'est Rex.'], ['rex', 'Hein ?']])],
    n6: [sc('Le pont de côtes', [['@', 'primal', 16], ['rita', 'À trois sur la route. Choisis bien qui tu retardes.'], ['maren', 'Celui qui est devant. Toujours.']]),
      sc('De l\'autre côté', [['@', 'primal', 3], ['nar', 'Le pont se recouche et redevient squelette.', 'flash']])],
    nq3: [talk('Le goûter de Braisou', [['@', 'night', 6], ['braisou', 'La Course à quatre ! Le gagnant garde la plus belle écaille.'], ['dart', 'Je la veux. Pour des raisons scientifiques.']]),
      talk('L\'écaille', [['@', 'night', 3], ['braisou', 'Tiens. Elle repousse, ne pleure pas pour moi.']])],
    n7: [sc('La nuit des os', [['@', 'well', 12], ['rita', 'Les gravures brillent la nuit. Retiens-les, elles s\'effacent au matin.'], ['vag', 'Je crois que je les retiens trop bien.']]),
      sc('L\'aube', [['@', 'primal', 3], ['nar', 'Le jour efface tout, sauf un petit pendentif gravé, sur un seul os.', 'flash']])],
    n8: [sc('Le dernier campement', [['@', 'night', 14], ['maren', 'Demain, le col. Ce soir, on répète à deux contre deux.'], ['dart', 'Avec moi, évidemment.']]),
      sc('Prêts', [['@', 'night', 3], ['dart', 'On est une bonne paire. Ne souris pas.'], ['vag', 'Je ne souris pas.'], ['nar', 'Il sourit.']])]
  };
  const E = 'easy', M = 'medium';
  const nodes = [
    { id: 'n_intro', kind: 'story', s: 'n_intro', x: 50 },
    T({ id: 'n1', x: 74, name: 'La Route des Pierres', desc: 'Nouveau grand jeu : avance, bloque, protège-toi.', req: ['n_intro'], need: 1, min: 7, diff: 2, rounds: [route([bot('rex', 'novice')], 36, { meFirst: true })], seals: [2, 13, 'sprint'] }),
    { id: 'n_j1', kind: 'story', s: 'n_j1', x: 22, req: ['n1'], side: true },
    T({ id: 'n2', x: 42, name: 'Les fossiles debout', desc: 'Les Traces à trois.', req: ['n1'], need: 1, min: 8, diff: 2, rounds: [memory([bot('rita', E), bot('rex', E)], 11)], seals: [6, 9, 'combo'] }),
    { id: 'n_i1', kind: 'story', s: 'n_i1', x: 82, req: ['n2'], side: true },
    T({ id: 'n3', x: 24, name: 'La Course aux Trios', desc: 'Nouvelle règle : il faut 4 trios.', req: ['n2'], need: 1, min: 10, diff: 2, then: ['n_f1'], rounds: [course([bot('braisou', E), bot('pip', E)])], seals: [8, 14, 'first'] }),
    { id: 'n_f1', kind: 'story', s: 'n_f1', x: 78, req: ['n3'], side: true },
    { id: 'nq1', kind: 'quest', x: 80, name: 'La collection mélangée', desc: 'Les Traces avec Rita et Pip.', req: ['n3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('rita', E), bot('pip', E)], 11)], seals: [6, 9, 'extreme'] },
    T({ id: 'n4', x: 52, name: 'L\'éboulis', desc: 'La Route à trois : on se bouscule.', req: ['n3'], need: 1, min: 9, diff: 3, rounds: [route([bot('rex', 'novice'), bot('rita', E)], 40)], seals: [3, 14, 'rock'] }),
    { id: 'n_m1', kind: 'story', s: 'n_m1', x: 16, req: ['n4'], side: true },
    T({ id: 'n5', x: 74, name: 'Porter à deux', desc: 'Nouvelle règle : Le Relais, avec Dart.', req: ['n4'], need: 1, min: 10, diff: 3, rounds: [relais([bot('braisou', E), bot('dart', M), bot('rex', E)])], seals: [8, 12, 'relais'] }),
    { id: 'nq2', kind: 'quest', x: 20, name: 'La sieste des géants', desc: 'Un seul trio, 2 manches à gagner sur 3.', req: ['n4'], need: 2, min: 9, diff: 2, rounds: [single([bot('rex', E)]), single([bot('braisou', E)]), single([bot('rex', M)])], seals: [7, 7, 'sweep'] },
    { id: 'n_i2', kind: 'story', s: 'n_i2', x: 22, req: ['n5'], side: true },
    T({ id: 'n6', x: 48, name: 'Le pont de côtes', desc: 'La Route à trois, avec Maren.', req: ['n5'], need: 1, min: 10, diff: 3, rounds: [route([bot('maren', E), bot('rex', 'novice')], 40)], seals: [3, 14, 'sprint'] }),
    { id: 'nq3', kind: 'quest', x: 80, name: 'Le goûter de Braisou', desc: 'La Course aux Trios à quatre.', req: ['n6'], need: 1, min: 11, diff: 3, rounds: [course([bot('braisou', E), bot('dart', E), bot('pip', E)])], seals: [8, 12, 'combo'] },
    T({ id: 'n7', x: 72, name: 'La nuit des os', desc: 'La Route, les Traces, puis la Course. Gagnes-en 2.', req: ['n6'], need: 2, min: 16, diff: 4, rounds: [route([bot('rita', M)], 36), memory([bot('rita', M), bot('pip', E)], 11), course([bot('braisou', M), bot('rex', E)])], seals: [7, 13, 'sweep'] }),
    { id: 'n_j2', kind: 'story', s: 'n_j2', x: 20, req: ['n7'], side: true },
    T({ id: 'n8', x: 34, name: 'Le dernier campement', desc: 'La Route en équipe, deux contre deux.', req: ['n7'], need: 1, min: 10, diff: 4, rounds: [route([bot('rex', E), bot('dart', M), bot('braisou', E)], 54, { team: true })], seals: [3, 13, 'rock'] }),
    { id: 'n_m2', kind: 'story', s: 'n_m2', x: 84, req: ['n3'], side: true, secret: true },
    T({ id: 'nend', end: true, x: 50, name: 'La dernière montée', desc: 'La Route, le Relais, puis la Route. 2 manches à gagner sur 3.', req: ['n8'], need: 2, min: 18, diff: 4, pre: 'n_pre', after: ['n_end', 'n_j3'],
      rounds: [route([bot('ecailles', E), bot('rex', E)], 40, { meFirst: true }), relais([bot('ecailles', M), bot('dart', M), bot('rex', E)]), route([bot('ecailles', M)], 42)], seals: [5, 14, 'sprint'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 9, name: 'Le Val Primordial', stone: 'Pierre Primordiale', theme: 'dino', bossSeals: 0, secretSeals: 15, trialTk: 28, questTk: 56,
    context: 'Des fougères géantes, des fossiles qui se relèvent et, dans le ciel, un mur devenu si mince qu\'on le voit. Pas de gardien ici : il faut monter jusqu\'au col.',
    cendre: 'La Cendre pousse à courir seul. Palier « Voile » : les cartes restent visibles un peu moins longtemps.',
    nodes
  });
  A.next = 'La Vallée des Mirages Sucrés';
})();
