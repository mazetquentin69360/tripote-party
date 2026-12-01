/* Mode Aventure, chapitre 10 : La Vallée des Mirages Sucrés (Pierre du Sucre). Gros jeu : Les Vents Contraires. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  Object.assign(A.cast, { praline: ['Praline la Confiseuse', 315], mielle: ['Mielle', 134], velours: ['Monsieur Velours', 95], confiseur: ['Le Confiseur Insatiable', 124] });
  Object.assign(A.audace, { finsept: 'Gagne une manche en posant un 7 en dernier', rev: 'Fais tourner le vent avec un 3', gust: 'Envoie une rafale avec un 2', passe: 'Réussis un trio quand tu tiens la braise' });
  const vents = (bots, goal, o) => Object.assign({ mode: 'vents', bots, goal }, o || {});
  const braise = (bots, fuse, o) => Object.assign({ mode: 'braise', bots, fuse }, o || {});

  Object.assign(A.story, {
    u_intro: S('scene', 'Trop beau', [
      ['@', 'candy', 8], ['nar', 'La Vallée des Mirages Sucrés. Les toits sont en nougat, la rivière sent la fraise.'],
      ['pip', 'Je reste ici pour toujours.'], ['praline', 'C\'est ce qu\'ils disent tous. Goûte d\'abord.'],
      ['nar', 'Le caramel est amer. Les couleurs bavent quand on les touche.', 'shake'],
      ['praline', 'Le Confiseur a la Pierre du Sucre. Il en veut toujours une cuillère de plus.'],
      ['velours', 'Voyageur ! Quel joli pendentif. Puis-je vous offrir quelque chose ? N\'importe quoi ?'],
      ['dart', 'Un homme poli. Surveillez vos poches.']
    ]),
    u_j1: S('journal', 'Page du vieux journal, jour 68', [
      ['vag', 'Ici tout le monde a déjà trop et demande encore.'],
      ['vag', 'Monsieur Velours m\'offre des gâteaux. Il ne mange jamais.'],
      ['vag', 'Il prononce « Pierre » avec l\'accent de Maren.']
    ]),
    u_i1: S('talk', 'L\'offre', [
      ['@', 'night', 4], ['velours', 'Vos souvenirs vous manquent. Je connais quelqu\'un qui en conserve.'],
      ['vag', 'En conserve ?'], ['velours', 'En bocaux. Bien rangés. Vous ne payez qu\'une pierre.'],
      ['pip', 'Une seule ?'], ['velours', 'La première. Après, on s\'arrange toujours.', 'flash']
    ]),
    u_f1: S('funny', 'Indigestion', [
      ['@', 'candy', 3], ['dart', 'J\'ai mangé la poignée de porte.'], ['praline', 'Elle était en bois.'],
      ['dart', 'Voilà donc ce goût d\'honnêteté.', 'shake']
    ]),
    u_m1: S('manuscript', 'Étiquette de bocal', [
      ['nar', '« Mortemer. Souvenir d\'un homme, quarante ans. Ne pas ouvrir près de lui. »'],
      ['nar', '« Livraison : Monsieur V. À remettre contre une pierre. »']
    ]),
    u_i2: S('talk', 'Mielle', [
      ['@', 'candy', 4], ['mielle', 'Mes abeilles ne trouvent plus de vraies fleurs. Elles piquent le papier peint.'],
      ['vag', 'Depuis quand ?'], ['mielle', 'Depuis que le monsieur poli est arrivé avec ses caisses.'],
      ['pip', 'On regarde dans les caisses ?'], ['mielle', 'La nuit. Sans sucer ton pouce, il colle.']
    ]),
    u_m2: S('manuscript', 'Le carnet de Velours (chemin secret)', [
      ['nar', '« Sujet reconnu au pendentif. Ne se souvient de rien. Docile quand il joue. »'],
      ['nar', '« La Collectionneuse paiera double pour le souvenir d\'origine. »'],
      ['nar', 'En marge : « Prévenir Malakor ? » puis, rayé : « Non. »', 'flash']
    ]),
    u_j2: S('journal', 'Page du vieux journal, jour 71', [
      ['vag', 'J\'ai failli dire oui à Velours.'],
      ['vag', 'Ce n\'était pas pour savoir. C\'était pour ne plus avoir peur de savoir.'],
      ['vag', 'Pip a mangé la carte de visite. Décision prise.']
    ]),
    u_pre: S('scene', 'Le Confiseur Insatiable', [
      ['@', 'kitchen', 22], ['nar', 'La cuisine est immense. Les marmites débordent et il en allume encore.'],
      ['confiseur', 'J\'avais une recette parfaite. Il lui manquait un peu. Toujours un peu.', 'shake'],
      ['praline', 'Papa, arrête le feu.'], ['pip', 'Papa ?!'],
      ['confiseur', 'Après cette partie. Et la suivante. Distribue.', 'flash']
    ]),
    u_end: S('scene', 'La Pierre du Sucre', [
      ['@', 'kitchen', 4], ['confiseur', 'Je n\'ai plus faim. C\'est affreux. Qu\'est-ce qu\'on fait, quand on n\'a plus faim ?'],
      ['praline', 'On dîne avec sa fille.'],
      ['@', 'stone', 3], ['nar', 'La Pierre du Sucre sort de la plus grosse marmite, toute collante.', 'flash'],
      ['@', 'night', 4], ['velours', 'Quel dommage. J\'aurais préféré vous la devoir.'],
      ['nar', 'Il ôte son visage comme un gant. Dessous, un masque de la Mortemer. Puis plus personne.', 'shake']
    ]),
    u_j3: S('journal', 'Page du vieux journal, jour 72', [
      ['vag', 'Dix pierres. La moitié de la route.'],
      ['vag', 'Quelqu\'un vend mes souvenirs. Je ne sais même pas à quoi ils ressemblent.'],
      ['vag', 'Praline cuisine avec son père. Ça brûle un peu. Ils rient.']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    u1: [talk('Les Vents Contraires', [['@', 'candy', 6], ['mielle', 'Pose près de la carte du dessus : trois de plus ou de moins. Sinon tu pioches.'], ['mielle', 'Le 3 retourne le vent, le 2 fait piocher, le 11 coupe la parole, le 7 s\'en moque.'], ['dart', 'Enfin une carte à mon image.']]),
      talk('Main vide', [['@', 'candy', 2], ['mielle', 'Plus rien dans les pattes ! Même pas une miette.'], ['pip', 'J\'en ai, moi.']])],
    u2: [sc('Les vitrines', [['@', 'candy', 12], ['praline', 'Les vitrines changent dès qu\'on détourne les yeux. Retiens-les.'], ['pip', 'Même le gâteau à six étages ?'], ['praline', 'Surtout lui.']]),
      sc('Du carton', [['@', 'candy', 3], ['nar', 'Le gâteau à six étages sonne creux. Du carton peint.', 'shake'], ['pip', 'Je le savais. Presque.']])],
    u3: [talk('La Braise', [['@', 'kitchen', 8], ['confiseur', 'Un caramel brûlant passe de main en main. Trois tours et il colle à jamais.'], ['praline', 'Fais un trio : tu le refiles au mieux servi.'], ['dart', 'Refiler, c\'est tout un art.']]),
      talk('Doigts intacts', [['@', 'kitchen', 2], ['praline', 'Tu as soufflé dessus au bon moment.'], ['dart', 'J\'ai soufflé sur Pip.']])],
    uq1: [fun('La commande', [['@', 'candy', 4], ['praline', 'Cent bonbons à trier par trois avant la cliente.'], ['dart', 'Je goûte pour vérifier.']]),
      fun('Il en manque', [['@', 'candy', 2], ['praline', 'Quatre-vingt-dix-neuf.'], ['nar', 'Dart a la joue ronde.', 'shake']])],
    u4: [sc('La tempête de sucre', [['@', 'candy', 14], ['mielle', 'À trois, le vent change tout le temps. Garde un 7 pour la fin.'], ['pip', 'Et si je n\'en ai pas ?'], ['mielle', 'Garde l\'air confiant.']]),
      sc('Accalmie', [['@', 'candy', 3], ['nar', 'La poudre retombe. Les couleurs aussi, en grandes coulures.', 'flash']])],
    u5: [talk('Les ruches', [['@', 'night', 6], ['mielle', 'Mes reines jouent à la Course : il faut quatre trios.'], ['vag', 'Quatre pour des abeilles ?'], ['mielle', 'Elles ont six pattes, elles comptent large.']]),
      sc('Vraies fleurs', [['@', 'night', 3], ['nar', 'Une abeille revient avec du vrai pollen. La ruche s\'arrête pour regarder.', 'flash']])],
    uq2: [talk('Le thé poli', [['@', 'kitchen', 4], ['velours', 'Un petit duel, entre gens bien élevés ?'], ['vag', 'Un seul trio.'], ['velours', 'Vous voyez, vous me devez déjà du temps.']]),
      talk('Tasse froide', [['@', 'kitchen', 2], ['velours', 'Charmant. Gardez la tasse.'], ['dart', 'Il est trop gentil. Frappez-le avec.']])],
    u6: [sc('Les caisses', [['@', 'well', 16], ['mielle', 'La nuit, les caisses soufflent. Ne les laisse pas te presser.'], ['pip', 'Il y a des bocaux.'], ['nar', 'Dans l\'un d\'eux, un rire. Il ressemble au tien.', 'shake']]),
      sc('Refermées', [['@', 'night', 3], ['vag', 'On laisse tout fermé.'], ['pip', 'Même le rire ?'], ['vag', 'Pour l\'instant.']])],
    uq3: [sc('Le concours de caramel', [['@', 'kitchen', 10], ['praline', 'La Braise à quatre. Le dernier brûlé fait la vaisselle.'], ['dart', 'Je ne fais la vaisselle de personne.']]),
      talk('La louche d\'or', [['@', 'kitchen', 3], ['praline', 'La louche est à toi. Elle colle, c\'est normal.']])],
    u7: [sc('La rivière de fraise', [['@', 'candy', 12], ['praline', 'Pour traverser : du vent, de la braise et de la mémoire.'], ['pip', 'Et un bateau ?'], ['praline', 'Il a fondu.']]),
      sc('L\'autre rive', [['@', 'candy', 3], ['nar', 'La rivière sentait la fraise. C\'était de l\'eau teinte.', 'flash']])],
    u8: [sc('La porte de la cuisine', [['@', 'kitchen', 18], ['praline', 'Je viens avec toi. À deux contre deux, il écoutera peut-être.'], ['confiseur', 'Encore une fournée !', 'shake']]),
      sc('Il lève les yeux', [['@', 'kitchen', 4], ['confiseur', 'Praline ? Tu as grandi.'], ['praline', 'Pendant que tu touillais.', 'flash']])]
  };
  const E = 'easy', M = 'medium';
  const nodes = [
    { id: 'u_intro', kind: 'story', s: 'u_intro', x: 50 },
    T({ id: 'u1', x: 28, name: 'Les Vents Contraires', desc: 'Nouveau grand jeu : vide ta main avant les autres.', req: ['u_intro'], need: 1, min: 7, diff: 2, rounds: [vents([bot('mielle', 'novice')], 2, { meFirst: true })], seals: [6, 20, 'rev'] }),
    { id: 'u_j1', kind: 'story', s: 'u_j1', x: 80, req: ['u1'], side: true },
    T({ id: 'u2', x: 58, name: 'Les vitrines', desc: 'Les Traces à trois, cartes cendrées.', req: ['u1'], need: 1, min: 8, diff: 2, rounds: [memory([bot('praline', E), bot('mielle', E)], 11)], seals: [6, 9, 'combo'] }),
    { id: 'u_i1', kind: 'story', s: 'u_i1', x: 18, req: ['u2'], side: true },
    T({ id: 'u3', x: 76, name: 'La Braise', desc: 'Nouvelle règle : le caramel brûlant circule.', req: ['u2'], need: 1, min: 9, diff: 2, then: ['u_f1'], rounds: [braise([bot('praline', E), bot('pip', E)], 6)], seals: [7, 11, 'passe'] }),
    { id: 'u_f1', kind: 'story', s: 'u_f1', x: 22, req: ['u3'], side: true },
    { id: 'uq1', kind: 'quest', x: 20, name: 'La commande', desc: 'Les Traces avec Praline et Dart.', req: ['u3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('praline', E), bot('dart', E)], 11)], seals: [6, 9, 'extreme'] },
    T({ id: 'u4', x: 46, name: 'La tempête de sucre', desc: 'Les Vents à trois.', req: ['u3'], need: 1, min: 10, diff: 3, rounds: [vents([bot('mielle', 'novice'), bot('praline', 'novice')], 2)], seals: [8, 24, 'gust'] }),
    { id: 'u_m1', kind: 'story', s: 'u_m1', x: 82, req: ['u4'], side: true },
    T({ id: 'u5', x: 24, name: 'Les ruches', desc: 'La Course aux Trios, adversaires attentifs.', req: ['u4'], need: 1, min: 10, diff: 3, rounds: [{ mode: 'course', winTrios: 4, bots: [bot('mielle', M), bot('pip', E)] }], seals: [9, 14, 'combo'] }),
    { id: 'uq2', kind: 'quest', x: 80, name: 'Le thé poli', desc: 'Un seul trio contre Monsieur Velours.', req: ['u4'], need: 2, min: 9, diff: 3, rounds: [single([bot('velours', E)]), single([bot('velours', E)]), single([bot('velours', M)])], seals: [7, 7, 'sweep'] },
    { id: 'u_i2', kind: 'story', s: 'u_i2', x: 76, req: ['u5'], side: true },
    T({ id: 'u6', x: 50, name: 'Les caisses', desc: 'La Braise, mèche courte. 2 manches à gagner sur 3.', req: ['u5'], need: 2, min: 14, diff: 3, rounds: [braise([bot('velours', E), bot('pip', E)], 5), braise([bot('velours', M)], 5), braise([bot('velours', M), bot('mielle', E)], 5)], seals: [10, 13, 'passe'] }),
    { id: 'uq3', kind: 'quest', x: 22, name: 'Le concours de caramel', desc: 'La Braise à quatre.', req: ['u6'], need: 1, min: 11, diff: 3, rounds: [braise([bot('praline', E), bot('dart', E), bot('pip', E)], 6)], seals: [8, 12, 'first'] },
    T({ id: 'u7', x: 28, name: 'La rivière de fraise', desc: 'Les Vents, la Braise, puis les Traces. Gagnes-en 2.', req: ['u6'], need: 2, min: 17, diff: 4, rounds: [vents([bot('mielle', M)], 2), braise([bot('praline', M), bot('pip', E)], 6), memory([bot('mielle', M), bot('pip', E)], 12)], seals: [8, 14, 'sweep'] }),
    { id: 'u_j2', kind: 'story', s: 'u_j2', x: 80, req: ['u7'], side: true },
    T({ id: 'u8', x: 60, name: 'La porte de la cuisine', desc: 'Trio en équipe avec Praline.', req: ['u7'], need: 1, min: 11, diff: 4, rounds: [classic([bot('confiseur', M), bot('praline', M), bot('velours', E)], { team: true })], seals: [8, 12, 'combo'] }),
    { id: 'u_m2', kind: 'story', s: 'u_m2', x: 18, req: ['u3'], side: true, secret: true },
    T({ id: 'uboss', kind: 'boss', x: 50, name: 'Le Confiseur Insatiable', desc: 'Les Vents, la Braise, puis les Vents. 2 manches à gagner sur 3.', req: ['u8'], need: 2, min: 18, diff: 4, pre: 'u_pre', after: ['u_end', 'u_j3'],
      rounds: [vents([bot('confiseur', E), bot('praline', E)], 2, { meFirst: true }), braise([bot('confiseur', M), bot('praline', E), bot('pip', E)], 5), vents([bot('confiseur', M)], 2)], seals: [10, 24, 'gust'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 10, name: 'La Vallée des Mirages Sucrés', stone: 'Pierre du Sucre', theme: 'candy', bossSeals: 9, secretSeals: 15, trialTk: 30, questTk: 58,
    context: 'Tout est trop beau et tout le monde en veut plus. Le sucre est amer, les couleurs bavent, et un monsieur très poli propose des cadeaux.',
    cendre: 'La Cendre souffle « encore un peu ». Palier « Voile » : les cartes restent visibles un peu moins longtemps.',
    nodes
  });
  A.next = 'Les Falaises de Lumière';
})();
