/* Mode Aventure, chapitre 7 : Les Marches du Royaume (Pierre d'Acier). Gros jeu : La Cour des Rives. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory } = A.kit;
  Object.assign(A.cast, { fulbert: ['Le Roi Fulbert', 107], ysee: ['La Chambellane Ysée', 372], barnabe: ['Sire Barnabé', 108], rouille: ['Dame Rouille', 264] });
  Object.assign(A.audace, { president: 'Finis Président au moins une manche', closes: 'Ferme un pli avec la plus forte carte', triple: 'Pose trois cartes identiques d\'un seul coup' });
  const cour = (bots, goal, o) => Object.assign({ mode: 'cour', bots, goal, max: 5 }, o || {});
  const hill = (bots, n, o) => Object.assign({ mode: 'hill', bots, hill: n || 2 }, o || {});

  Object.assign(A.story, {
    k_intro: S('scene', 'Les Marches', [
      ['@', 'marches', 10], ['nar', 'Les Marches du Royaume. Mille degrés de fer montent vers une citadelle. Chaque marche grince.'],
      ['barnabe', 'Halte ! Qui va là ? Dites-le lentement, ma visière est coincée.'],
      ['pip', 'Ton armure est toute orange.'], ['barnabe', 'C\'est de la rouille. Elle a commencé le jour où j\'ai cessé de faire confiance à mon voisin.'],
      ['dart', 'Et ton voisin ?'], ['barnabe', 'Il rouille aussi. Je surveille.', 'shake'],
      ['@', 'throne', 8], ['nar', 'Là-haut, une salle du trône. Trois partis, trois portes, aucune qui s\'ouvre sur les autres.'],
      ['ysee', 'La Pierre d\'Acier est au roi. Le roi n\'écoute que sa Cour. Pour lui parler, il faut y avoir un rang.'],
      ['vag', 'Et comment on l\'obtient ?'], ['ysee', 'Aux cartes. Ici, même le portier a été élu à la dernière manche.', 'flash']
    ]),
    k_j1: S('journal', 'Page du vieux journal, jour 44', [
      ['vag', 'Dans ce pays, personne ne mange avant que quelqu\'un d\'autre ait goûté.'],
      ['vag', 'Le soir, ils dorment avec leur armure. Elle les protège de leurs amis.'],
      ['vag', 'Pip m\'a donné la moitié de son pain sans le goûter. Je l\'ai remarqué. Avant, je ne l\'aurais pas remarqué.']
    ]),
    k_i1: S('talk', 'Le portier', [
      ['@', 'marches', 4], ['barnabe', 'Avant, on laissait la porte ouverte. Puis une lettre est arrivée.'],
      ['vag', 'Quelle lettre ?'], ['barnabe', 'Aucune idée. Personne ne l\'a lue. Tout le monde sait qu\'elle accuse quelqu\'un.'],
      ['pip', 'Qui ?'], ['barnabe', 'C\'est justement pour ça que c\'est terrible.']
    ]),
    k_f1: S('funny', 'La burette', [
      ['@', 'marches', 2], ['dart', 'Un peu d\'huile, chevalier, et vous retrouverez votre souplesse.'],
      ['nar', 'Dart verse toute la burette. Sire Barnabé descend les mille marches sur le dos.', 'shake'],
      ['barnabe', 'Je n\'avais jamais été aussi rapiiide !'], ['dart', 'Service rendu.']
    ]),
    k_m1: S('manuscript', 'Ordre de guerre, sceau inconnu', [
      ['nar', '« Au capitaine de la porte ouest : votre frère de la porte est prépare une attaque. Frappez le premier. »'],
      ['nar', '« Au capitaine de la porte est : votre frère de la porte ouest prépare une attaque. Frappez le premier. »'],
      ['nar', 'Même écriture. Le sceau de cire montre une vague noire qu\'aucune maison du royaume ne porte.']
    ]),
    k_i2: S('talk', 'Ysée', [
      ['@', 'throne', 6], ['ysee', 'J\'ai comparé les sceaux. Ils viennent de l\'autre côté de la mer.'],
      ['vag', 'La Régence.'], ['ysee', 'Vous connaissez ce nom ?'],
      ['vag', 'Je l\'ai lu sur une tablette, dans un temple.'], ['ysee', 'Alors vous savez déjà qu\'ils écrivent à tout le monde.', 'flash']
    ]),
    k_m2: S('manuscript', 'La marge du registre (chemin secret)', [
      ['nar', '« Registre royal, il y a trois cents ans : un joueur sans nom refusa le rang de Président. »'],
      ['nar', '« Il dit : tant que quelqu\'un est dernier, la partie n\'est pas finie. »'],
      ['nar', 'À côté, un petit dessin : un pendentif rond, intact.']
    ]),
    k_j2: S('journal', 'Page du vieux journal, jour 47', [
      ['vag', 'J\'ai été Président. La première chose que le jeu m\'a demandée : prendre la meilleure carte du dernier.'],
      ['vag', 'Je l\'ai prise. C\'est la règle.'],
      ['vag', 'Dart a dit que ça ne comptait pas. Pip n\'a rien dit. Pip dit toujours quelque chose.']
    ]),
    k_pre: S('scene', 'Dame Rouille', [
      ['@', 'throne', 22], ['nar', 'Derrière le trône, une dame couverte de plaques rousses compte des clés. Le roi dort, son sceau à la main.'],
      ['rouille', 'Trois cent douze. Trois cent treize. Chaque serrure que je pose, ils me la paient deux fois.', 'shake'],
      ['ysee', 'C\'est vous qui portiez les lettres.'],
      ['rouille', 'Porter, c\'est un métier. Je n\'ai rien inventé : ils avaient tellement envie d\'y croire.'],
      ['dart', 'Madame, en garde.'], ['rouille', 'Assieds-toi, raton. Ici on se bat avec des rangs.'],
      ['rouille', 'Et le dernier me donne tout ce qu\'il a de mieux.', 'flash']
    ]),
    k_end: S('scene', 'La Pierre d\'Acier', [
      ['@', 'throne', 4], ['rouille', 'Dernière ? Moi ? Reprenez vos clés… elles ne m\'ouvraient rien.'],
      ['nar', 'La rouille tombe de ses épaules par plaques. Dessous, une femme fatiguée.', 'flash'],
      ['fulbert', 'J\'ai dormi ? Qui a signé tous ces ordres avec mon sceau ?'], ['ysee', 'Vous. Les yeux fermés.'],
      ['@', 'stone', 3], ['nar', 'La Pierre d\'Acier quitte la couronne. Au même instant, les portes de l\'est et de l\'ouest s\'ouvrent ensemble.'],
      ['pip', 'Ils se regardent.'], ['barnabe', 'Je vais dire bonjour à mon voisin. Restez près, au cas où.'],
      ['fulbert', 'Plus au sud, les Terres Arides manquent d\'eau propre. On y parle de puits noirs.']
    ]),
    k_j3: S('journal', 'Page du vieux journal, jour 49', [
      ['vag', 'Sept pierres. Sept lieux où quelqu\'un avait déjà écrit avant nous.'],
      ['vag', 'La Régence n\'a pas besoin de soldats. Une lettre suffit.'],
      ['vag', 'Je me demande quelle lettre il faudrait m\'envoyer, à moi.']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    k1: [talk('La Cour des Rives', [['@', 'throne', 6], ['ysee', 'La règle : videz votre main avant les autres.'], ['ysee', 'On pose une carte, une paire ou un trio. Après, il faut autant de cartes, plus fortes. Sinon on passe.'], ['dart', 'Passer ? Ce mot n\'est pas dans mon vocabulaire.'], ['ysee', 'Il y entrera.']]),
      talk('Un premier rang', [['@', 'throne', 2], ['ysee', 'Vous avez un rang. Les gardes vous disent « vous ».'], ['pip', 'Avant, ils disaient quoi ?'], ['ysee', '« Halte ».']])],
    k2: [sc('Le Roi de la Colline', [['@', 'marches', 14], ['barnabe', 'Sur les remparts, autre jeu : il faut tenir le sommet.'], ['barnabe', 'Commencez deux tours de suite seul en tête en trios, et la colline est à vous.'], ['dart', 'Je tiens tout. Sauf l\'équilibre.']]),
      sc('La colline est prise', [['@', 'marches', 3], ['barnabe', 'Tenir, c\'est le plus dur. Moi, je tiens surtout la rampe.'], ['nar', 'Une marche cesse de grincer.', 'flash']])],
    k3: [talk('La table des gardes', [['@', 'marches', 6], ['barnabe', 'Les deux portes ne se parlent plus. À table, chacun cache ses cartes derrière son bouclier.'], ['vag', 'Je jouerai à découvert, alors.'], ['barnabe', 'Pas à ce point-là.']]),
      talk('Pain partagé', [['@', 'marches', 2], ['pip', 'J\'offre une tournée de fromage.'], ['barnabe', 'Empoisonné ?'], ['pip', 'Seulement très fort.']])],
    kq1: [fun('Le rouage perdu', [['@', 'marches', 4], ['barnabe', 'Mon genou a perdu ses pièces. Elles vont par trois. Retrouvez-les.'], ['dart', 'Un chevalier en kit.'], ['barnabe', 'Sans notice.']]),
      fun('Genou neuf', [['@', 'marches', 2], ['nar', 'Le genou se replie. Dans le mauvais sens.', 'shake'], ['barnabe', 'Parfait pour reculer. Merci !']])],
    k4: [sc('L\'antichambre', [['@', 'throne', 10], ['ysee', 'Ici le rang reste d\'une manche à l\'autre. Le dernier offre sa meilleure carte au Président.'], ['vag', 'C\'est injuste.'], ['ysee', 'Le Président peut aussi décréter la Révolution : le 1 devient le plus fort. Tout se renverse.']]),
      sc('La porte intérieure', [['@', 'throne', 3], ['nar', 'Une porte à sept serrures s\'ouvre. Quelqu\'un, de l\'autre côté, avait la huitième clé.', 'flash'], ['pip', 'Ça sent le métal mouillé.']])],
    k5: [talk('Les archives', [['@', 'throne', 12], ['ysee', 'Les lettres sont rangées face cachée. Retrouvez-les par trois.'], ['vag', 'Pour savoir qui ment ?'], ['ysee', 'Pour savoir qui recopie.']]),
      sc('La même écriture', [['@', 'throne', 3], ['nar', 'Trois lettres, trois accusés, une seule encre.', 'flash'], ['ysee', 'Il nous faut le sceau.']])],
    kq2: [talk('La corvée de remparts', [['@', 'marches', 4], ['barnabe', 'La Cour en équipe. Les points de votre partenaire comptent avec les vôtres.'], ['dart', 'Qu\'il me regarde faire.'], ['barnabe', 'Le règlement préfère que vous le regardiez aussi.']]),
      talk('Un mur, deux maçons', [['@', 'marches', 2], ['barnabe', 'Vous avez laissé passer son tour. Joli.'], ['vag', 'Il avait mieux.'], ['barnabe', 'Ici, personne ne le suppose plus.']])],
    k6: [talk('Deux camps', [['@', 'marches', 18], ['ysee', 'Capitaine de l\'ouest, capitaine de l\'est, et vous. Tenez la colline : ils verront qu\'elle est assez large.'], ['pip', 'Pour trois ?'], ['ysee', 'Pour tout le royaume. Plus tard.']]),
      sc('La trêve', [['@', 'night', 6], ['nar', 'Le soir, deux torches se rejoignent au milieu de l\'escalier.'], ['pip', 'Ils discutent.'], ['dart', 'Ils s\'accusent à voix basse. C\'est un progrès.']])],
    kq3: [sc('Le banquet', [['@', 'throne', 10], ['fulbert', 'Zzz… banquet… accordé… zzz.'], ['ysee', 'À la Cour, même dormir est un ordre. Jouez la place d\'honneur.']]),
      talk('Place d\'honneur', [['@', 'throne', 3], ['ysee', 'La chaise près du feu est à vous.'], ['vag', 'Donnez-la à Barnabé. Il grince.']])],
    k7: [sc('La salle des clés', [['@', 'throne', 14], ['nar', 'Des milliers de clés pendent au plafond. Chacune ferme quelque chose qui était ouvert hier.'], ['dart', 'Je n\'aime pas cet endroit. On s\'y entend penser.'], ['pip', 'Tu penses quoi ?'], ['dart', 'Justement.']]),
      sc('Le sceau', [['@', 'throne', 4], ['nar', 'Au fond d\'un coffre, un cachet de cire noire : une vague, et une couture.', 'flash'], ['ysee', 'Aucune maison d\'ici ne porte cela.']])],
    k8: [sc('Le conseil de guerre', [['@', 'throne', 22], ['ysee', 'Si les deux capitaines signent ce soir, la guerre commence à l\'aube.'], ['vag', 'Il faut un Président qui ne signe pas.'], ['dart', 'Sans pression.']]),
      sc('Les plumes posées', [['@', 'throne', 26], ['nar', 'Deux plumes retombent dans l\'encrier. Derrière le rideau, on entend compter des clés.', 'shake'], ['rouille', '… Trois cent onze.']])]
  };
  const E = 'easy', M = 'medium';
  const nodes = [
    { id: 'k_intro', kind: 'story', s: 'k_intro', x: 50 },
    T({ id: 'k1', x: 26, name: 'La Cour des Rives', desc: 'Nouveau grand jeu : vide ta main avant les autres.', req: ['k_intro'], need: 1, min: 8, diff: 2, rounds: [cour([bot('barnabe', 'novice'), bot('ysee', 'novice')], 5, { meFirst: true })], seals: [0, 34, 'president'] }),
    { id: 'k_j1', kind: 'story', s: 'k_j1', x: 78, req: ['k1'], side: true },
    T({ id: 'k2', x: 56, name: 'Le Roi de la Colline', desc: 'Nouvelle règle : reste seul en tête deux tours de suite.', req: ['k1'], need: 1, min: 8, diff: 2, rounds: [hill([bot('barnabe', E), bot('pip', E)], 2)], seals: [6, 10, 'first'] }),
    { id: 'k_i1', kind: 'story', s: 'k_i1', x: 18, req: ['k2'], side: true },
    T({ id: 'k3', x: 74, name: 'La table des gardes', desc: 'Trio à quatre, cartes cendrées.', req: ['k2'], need: 1, min: 8, diff: 2, then: ['k_f1'], rounds: [classic([bot('barnabe', E), bot('ysee', E), bot('pip', E)], { ash: 2200 })], seals: [6, 9, 'first'] }),
    { id: 'k_f1', kind: 'story', s: 'k_f1', x: 20, req: ['k3'], side: true },
    { id: 'kq1', kind: 'quest', x: 22, name: 'Le rouage perdu', desc: 'Les Traces avec Sire Barnabé et Pip.', req: ['k3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('barnabe', E), bot('pip', E)], 10)], seals: [5, 8, 'extreme'] },
    T({ id: 'k4', x: 48, name: 'L\'antichambre', desc: 'La Cour à quatre, avec la Révolution.', req: ['k3'], need: 1, min: 10, diff: 3, rounds: [cour([bot('ysee', E), bot('barnabe', 'novice'), bot('pip', 'novice')], 7)], seals: [0, 31, 'closes'] }),
    { id: 'k_m1', kind: 'story', s: 'k_m1', x: 80, req: ['k4'], side: true },
    T({ id: 'k5', x: 26, name: 'Les archives', desc: 'Les Traces, adversaires attentifs. 2 manches à gagner sur 3.', req: ['k4'], need: 2, min: 12, diff: 3, rounds: [memory([bot('ysee', M), bot('barnabe', E)], 11), memory([bot('ysee', E), bot('barnabe', E)], 11), memory([bot('ysee', M), bot('pip', E)], 11)], seals: [6, 9, 'combo'] }),
    { id: 'kq2', kind: 'quest', x: 80, name: 'La corvée de remparts', desc: 'La Cour en équipe avec Sire Barnabé.', req: ['k4'], need: 1, min: 10, diff: 3, rounds: [cour([bot('ysee', E), bot('barnabe', M), bot('pip', E)], 8, { team: true })], seals: [0, 26, 'president'] },
    { id: 'k_i2', kind: 'story', s: 'k_i2', x: 76, req: ['k5'], side: true },
    T({ id: 'k6', x: 54, name: 'Deux camps', desc: 'Roi de la Colline à trois. 2 manches à gagner sur 3.', req: ['k5'], need: 2, min: 13, diff: 3, rounds: [0, 1, 2].map(() => hill([bot('barnabe', E), bot('ysee', E)], 2, { ash: 2200 })), seals: [6, 9, 'combo'] }),
    { id: 'kq3', kind: 'quest', x: 22, name: 'Le banquet', desc: 'La Cour à trois, premier à 6 points.', req: ['k6'], need: 1, min: 9, diff: 3, rounds: [cour([bot('fulbert', 'novice'), bot('dart', E)], 6)], seals: [0, 40, 'triple'] },
    T({ id: 'k7', x: 30, name: 'La salle des clés', desc: 'La Cour, la Colline, puis Les Traces. Gagnes-en 2.', req: ['k6'], need: 2, min: 16, diff: 4, rounds: [cour([bot('ysee', M), bot('barnabe', E)], 5), hill([bot('barnabe', M), bot('pip', E)], 2), memory([bot('ysee', M), bot('pip', E)], 11)], seals: [5, 18, 'sweep'] }),
    { id: 'k_j2', kind: 'story', s: 'k_j2', x: 80, req: ['k7'], side: true },
    T({ id: 'k8', x: 62, name: 'Le conseil de guerre', desc: 'La Cour à quatre contre les capitaines.', req: ['k7'], need: 1, min: 11, diff: 4, rounds: [cour([bot('barnabe', E), bot('ysee', E), bot('fulbert', 'novice')], 8, { max: 6 })], seals: [0, 32, 'president'] }),
    { id: 'k_m2', kind: 'story', s: 'k_m2', x: 18, req: ['k3'], side: true, secret: true },
    T({ id: 'kboss', kind: 'boss', x: 50, name: 'Dame Rouille', desc: 'La Cour, la Colline, puis La Cour. 2 manches à gagner sur 3.', req: ['k8'], need: 2, min: 18, diff: 4, pre: 'k_pre', after: ['k_end', 'k_j3'],
      rounds: [cour([bot('rouille', M), bot('dart', 'novice'), bot('pip', 'novice')], 7, { meFirst: true }), hill([bot('rouille', M), bot('dart', E)], 2, { ash: 1700 }), cour([bot('rouille', M), bot('barnabe', E)], 5)], seals: [3, 24, 'closes'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 7, name: 'Les Marches du Royaume', stone: 'Pierre d\'Acier', theme: 'castle', bossSeals: 9, secretSeals: 15, trialTk: 24, questTk: 51,
    context: 'Un royaume où chacun soupçonne son voisin, des armures qui rouillent, et des ordres de guerre scellés d\'une cire venue d\'ailleurs.',
    cendre: 'La Cendre souffle la méfiance. Palier « Voile » : les cartes restent visibles un peu moins longtemps.',
    nodes
  });
  A.next = 'Les Terres Arides';
})();
