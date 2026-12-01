/* Mode Aventure, chapitre 4 : La Grande Sylve (Pierre de Liane). Gros jeu : L'Alignement. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory } = A.kit;
  Object.assign(A.cast, { brindille: ['Brindille', 319], ecorce: ['Vieil Écorce', 195], racine: ['La Racine Muette', 384], crouton: ['Sir Croûton', 89] });
  Object.assign(A.audace, { nopoison: 'Gagne sans réussir le trio empoisonné', exact: 'Marque une manche pile au plafond', clean: 'Gagne sans jamais dépasser le plafond' });
  const line = (bots, cells, o) => Object.assign({ mode: 'line', bots, line: cells }, o || {});
  const suite = (bots, o) => Object.assign({ mode: 'suite', bots }, o || {});
  const L1 = [1, 6, 11, 4, 9, 2, 7, 12, 5, 10, 3, 8], L2 = [7, 3, 12, 5, 1, 9, 4, 10, 11, 6, 8, 2], L3 = [4, 8, 1, 10, 12, 5, 9, 2, 6, 11, 3, 7];

  Object.assign(A.story, {
    d_intro: S('scene', 'La forêt qui ne bouge plus', [
      ['@', 'forest', 6], ['nar', 'La Grande Sylve. Des troncs larges comme des maisons. Pas un souffle. Une feuille tombée reste suspendue à mi-hauteur.'],
      ['pip', 'Les oiseaux ont la bouche ouverte. Ils chantent depuis des semaines sans un son.'],
      ['brindille', 'Parlez bas. Ici, ce qui dérange est enraciné.', 'shake'],
      ['dart', 'Enraciné ! Charmant. Je vous attends donc à la lisière.'],
      ['pip', 'Dart. Tu recules.'], ['dart', 'Je prends du champ. C\'est stratégique.'],
      ['@', 'root', 14], ['nar', 'Entre deux racines pousse une graine noire, lisse comme du verre. Aucun arbre d\'ici n\'en porte de pareille.'],
      ['brindille', 'Elle est arrivée avec la marée noire. Depuis, la Pierre de Liane ne répond plus.'],
      ['vag', 'Alors on va la chercher.']
    ]),
    d_j1: S('journal', 'Page du vieux journal, jour 20', [
      ['vag', 'La forêt est arrêtée comme une phrase qu\'on n\'a pas finie.'],
      ['vag', 'Brindille dit que les arbres jouent encore. Lentement. Une case par saison.'],
      ['vag', 'Dart a dormi dos au feu, face aux arbres. Il surveille quelque chose.']
    ]),
    d_i1: S('talk', 'La graine noire', [
      ['@', 'root', 8], ['ecorce', 'J\'ai vu passer mille automnes. Aucune graine n\'a jamais eu froid comme celle-là.'],
      ['vag', 'D\'où vient-elle ?'], ['ecorce', 'Elle sent le sel et le métal. Elle vient de l\'autre côté.'],
      ['pip', 'Comme le clou. Comme les caisses.'], ['ecorce', 'Quelqu\'un sème, enfants. Et il est patient.']
    ]),
    d_f1: S('funny', 'Le chevalier-boulanger', [
      ['@', 'forest', 4], ['crouton', 'Halte ! Sir Croûton, défenseur du pain chaud, vous provoque en duel de miches !'],
      ['dart', 'J\'accepte. Où sont les miches ?'], ['crouton', 'Dans la forêt figée. Elles sont dures depuis trois semaines.', 'shake'],
      ['nar', 'La première miche rebondit sur le chapeau de Dart avec un bruit de pavé.'],
      ['pip', 'Match nul. Surtout pour le chapeau.']
    ]),
    d_m1: S('manuscript', 'Écorce gravée', [
      ['nar', '« Trois cases d\'un même peuple, et la sève reprend. »'],
      ['nar', '« Ne force pas la ligne : celui qui regarde seulement la sienne laisse pousser celle de l\'autre. »'],
      ['nar', 'La gravure est ancienne. Un ajout, tout frais : « Ils arrivent par les racines. »']
    ]),
    d_i2: S('talk', 'Ce que Dart n\'a jamais dit', [
      ['@', 'forestnight', 8], ['dart', 'Assieds-toi. Je ne le dirai qu\'une fois, et avec une très mauvaise posture.'],
      ['dart', 'Il y a trois ans, la Cendre est venue sur ma rive. Une famille m\'appelait. J\'ai couru. Dans l\'autre sens.'],
      ['pip', '…'], ['dart', 'Écume Noire l\'a vu. Depuis, je salue très fort pour qu\'on regarde mon épée et pas mes pieds.'],
      ['vag', 'Tu es resté à table, face à elle.'], ['dart', 'Parce que quelqu\'un me l\'a demandé gentiment.'],
      ['vag', 'Alors je te le redemande. Reste.']
    ]),
    d_m2: S('manuscript', 'Message dans le tronc creux (chemin secret)', [
      ['nar', '« Aux semeurs : plantez près des Pierres. Les gens feront le reste, par peur. »'],
      ['nar', '« Si l\'homme à la carte vierge approche, ne l\'arrêtez pas. Chaque Pierre qu\'il reprend nous sert. »'],
      ['nar', 'Le sceau est celui de la Régence. L\'encre est encore humide.']
    ]),
    d_j2: S('journal', 'Page du vieux journal, jour 23', [
      ['vag', 'Dart a eu peur et il l\'a dit. Je crois que c\'est la chose la plus audacieuse que j\'aie vue ici.'],
      ['vag', 'Moi, je ne sais pas de quoi j\'ai peur. Je ne me souviens pas.'],
      ['vag', 'La graine noire a tourné vers moi quand j\'ai parlé.']
    ]),
    d_pre: S('scene', 'La Racine Muette', [
      ['@', 'root', 22], ['nar', 'Le sol se soulève. Une immense silhouette de bois noueux ouvre des yeux sans bouche.'],
      ['brindille', 'C\'était la gardienne. Elle chantait pour la forêt. La graine a poussé dans sa gorge.', 'shake'],
      ['nar', 'La Racine frappe la terre. Une grille de lianes se dessine entre vous.'],
      ['dart', 'Cette fois, je ne bouge pas. Que ce soit bien noté.', 'flash'],
      ['pip', 'C\'est noté. En gros.'],
      ['vag', 'Elle veut jouer. C\'est la seule façon qu\'il lui reste de parler.']
    ]),
    d_end: S('scene', 'La Pierre de Liane', [
      ['@', 'root', 4], ['nar', 'La troisième liane s\'aligne. La graine noire se fend et tombe en poussière.'],
      ['racine', '… Merci.', 'flash'],
      ['@', 'forest', 2], ['nar', 'La feuille suspendue touche enfin le sol. Mille oiseaux terminent leur chant en même temps.'],
      ['racine', 'La pierre est à toi. Écoute : la neige, là-haut, se souvient de ton visage.'],
      ['@', 'stone', 3], ['nar', 'Au creux des racines, une pierre verte pulse comme un cœur.'],
      ['dart', 'Une forêt sauvée, et je n\'ai fui à aucun moment. Qu\'on grave ça quelque part.']
    ]),
    d_j3: S('journal', 'Page du vieux journal, jour 25', [
      ['vag', 'Quatre pierres. La forêt respire.'],
      ['vag', 'La gardienne n\'avait pas été vaincue par la force. Elle avait juste cessé de pouvoir parler.'],
      ['vag', 'Prochaine route : les Crêtes Blanches. Quelqu\'un là-haut me connaîtrait.']
    ])
  });

  /* avant (première tentative) et après (première victoire) */
  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    d1: [talk('Deux qui se suivent', [['@', 'forest', 6], ['brindille', 'Ici, un seul ne suffit pas. Un arbre pousse après l\'autre.'], ['brindille', 'Deux trios dont les chiffres se suivent. Sept, puis huit. Ou six, puis sept.'], ['dart', 'Compter. Mon art favori après tous les autres.']]),
      sc('La première pousse', [['@', 'forest', 2], ['nar', 'Une jeune pousse frémit au bord du chemin. Le premier mouvement depuis des semaines.', 'flash'], ['brindille', 'Elle vous a entendus. Venez plus loin.']])],
    d2: [sc('La grille de lianes', [['@', 'root', 10], ['nar', 'Des lianes se tendent entre les troncs et forment douze cases.'], ['ecorce', 'L\'Alignement. Chaque trio prend sa case. Trois à la suite, et le passage s\'ouvre.'], ['pip', 'Et si eux alignent avant nous ?'], ['ecorce', 'Alors vous dormirez dehors un bon siècle.', 'shake']]),
      sc('Le passage', [['@', 'forest', 4], ['nar', 'Les lianes s\'écartent avec un long craquement.'], ['ecorce', 'Tu regardes sa ligne avant la tienne. On t\'a appris.'], ['vag', 'Personne ne me l\'a appris. Que je me souvienne.']])],
    d3: [talk('Les voisins soupçonneux', [['@', 'forest', 12], ['crouton', 'Des inconnus ! Montrez vos miches.'], ['brindille', 'La Cendre les rend méfiants. Ils comptent leurs noisettes.'], ['dart', 'Gagnons-leur de quoi parler d\'autre chose.']]),
      talk('Un pain partagé', [['@', 'day', 4], ['crouton', 'Vous gagnez, je partage. Voilà longtemps que je n\'avais pas coupé un pain en quatre.'], ['pip', 'En cinq. Il y a un Dart qui compte double.']])],
    dq1: [fun('La noisette sacrée', [['@', 'forest', 2], ['brindille', 'L\'écureuil gardien a perdu sa noisette. Il la reconnaîtrait entre mille.'], ['dart', 'Toutes les noisettes se ressemblent.'], ['nar', 'Une noisette lui tombe sur le museau, avec indignation.', 'shake']]),
      fun('Retrouvée', [['@', 'day', 2], ['pip', 'Elle était dans ta poche, Dart.'], ['dart', 'Je la mettais en sécurité.'], ['brindille', 'Dans un trou de poche ?'], ['dart', 'Surtout dans un trou de poche.']])],
    d4: [talk('Lignes croisées', [['@', 'root', 14], ['pip', 'Deux adversaires, deux lignes à surveiller.'], ['ecorce', 'En biais aussi, ça compte. Les racines ne poussent jamais tout droit.']]),
      sc('La sève revient', [['@', 'forest', 3], ['nar', 'Sous l\'écorce, un liquide vert recommence à monter.', 'flash'], ['ecorce', 'Un arbre sur deux m\'a salué ce matin. Un progrès.']])],
    dq2: [talk('La chasse aux graines', [['@', 'forestnight', 10], ['brindille', 'Des graines noires partout. Pour les détruire, il faut deux trios qui se suivent.'], ['crouton', 'Et un pain de rechange.']]),
      talk('Le feu de camp', [['@', 'forestnight', 3], ['nar', 'Les graines craquent dans le feu avec une odeur de métal.'], ['crouton', 'Ça ne cuira jamais rien de bon.'], ['pip', 'Elles ont toutes la même marque. Elles ont été fabriquées.']])],
    d5: [sc('Le pont suspendu', [['@', 'forest', 8], ['nar', 'Un pont de racines enjambe un ravin. Il ne tient que si les nombres se suivent.'], ['dart', 'Passez devant. Non. Je passe devant.', 'shake'], ['pip', 'Qui êtes-vous et qu\'avez-vous fait de Dart ?']]),
      sc('De l\'autre côté', [['@', 'forest', 3], ['dart', 'J\'ai regardé en bas deux fois. La première par erreur.'], ['vag', 'Tu es passé le premier.'], ['dart', 'Ne le répète pas trop. Ou alors répète-le beaucoup.']])],
    dq3: [fun('Le concours de silence', [['@', 'forest', 4], ['ecorce', 'Tradition : celui qui parle en premier paie la tisane.'], ['dart', 'Facile. Regardez-moi me taire magnifiquement.'], ['pip', 'Perdu.']]),
      fun('La tisane', [['@', 'day', 3], ['dart', 'Une tisane de mousse. Je paie pour boire de la mousse.'], ['ecorce', 'Elle est vieille de deux cents ans.'], ['dart', 'Ça ne la rend pas meilleure, ça la rend têtue.']])],
    d6: [talk('Les souvenirs de la sylve', [['@', 'forestnight', 8], ['ecorce', 'La forêt retourne ses cartes. Toutes au milieu. Retiens où dorment les trios.'], ['vag', 'La mémoire. J\'espère qu\'elle ne parle pas de la mienne.']]),
      sc('Un visage dans l\'écorce', [['@', 'root', 6], ['nar', 'Sur un tronc, quelqu\'un a taillé un joueur assis, une carte à la main.'], ['pip', 'Il te ressemble.'], ['ecorce', 'Il était déjà là quand j\'étais un gland.', 'flash'], ['vag', '…']])],
    d7: [sc('Le cœur figé', [['@', 'root', 18], ['nar', 'Au cœur de la forêt, tout se mêle : les suites, la grille, les cartes cendrées.'], ['brindille', 'Après ça, il n\'y a plus qu\'elle.'], ['dart', 'Alors faisons-le bien, qu\'elle nous trouve en forme.']]),
      sc('Devant la gardienne', [['@', 'root', 24], ['nar', 'La brume s\'ouvre sur deux yeux immenses et une gorge pleine de ronces noires.'], ['pip', 'Elle nous attendait.'], ['vag', 'Elle appelle à l\'aide.']])]
  };
  const nodes = [
    { id: 'd_intro', kind: 'story', s: 'd_intro', x: 50 },
    T({ id: 'd1', x: 26, name: 'La Suite', desc: 'Nouvelle règle : deux trios dont les valeurs se suivent.', req: ['d_intro'], need: 1, min: 7, diff: 2, rounds: [suite([bot('brindille', 'easy'), bot('pip', 'novice')], { meFirst: true })], seals: [7, 11, 'extreme'] }),
    { id: 'd_j1', kind: 'story', s: 'd_j1', x: 78, req: ['d1'], side: true },
    T({ id: 'd2', x: 54, name: 'L\'Alignement', desc: 'Nouveau grand jeu : prends les cases, aligne-en trois.', req: ['d1'], need: 1, min: 9, diff: 2, rounds: [line([bot('ecorce', 'easy')], L1, { meFirst: true })], seals: [13, 19, 'combo'] }),
    { id: 'd_i1', kind: 'story', s: 'd_i1', x: 18, req: ['d2'], side: true },
    T({ id: 'd3', x: 74, name: 'Les voisins soupçonneux', desc: 'Trio à quatre, cartes cendrées.', req: ['d2'], need: 1, min: 8, diff: 2, then: ['d_f1'], rounds: [classic([bot('crouton', 'easy'), bot('brindille', 'easy'), bot('pip', 'easy')], { ash: 2400 })], seals: [6, 9, 'first'] }),
    { id: 'd_f1', kind: 'story', s: 'd_f1', x: 20, req: ['d3'], side: true },
    { id: 'dq1', kind: 'quest', x: 22, name: 'La noisette sacrée', desc: 'Les Traces : retrouve les trios au milieu.', req: ['d3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('brindille', 'easy'), bot('pip', 'easy')], 9)], seals: [5, 8, 'extreme'] },
    T({ id: 'd4', x: 48, name: 'Lignes croisées', desc: 'L\'Alignement à trois. 2 manches à gagner sur 3.', req: ['d3'], need: 2, min: 13, diff: 3, rounds: [L2, L3, L1].map((c) => line([bot('ecorce', 'easy'), bot('brindille', 'easy')], c)), seals: [10, 15, 'sweep'] }),
    { id: 'd_m1', kind: 'story', s: 'd_m1', x: 80, req: ['d4'], side: true },
    { id: 'dq2', kind: 'quest', x: 80, name: 'La chasse aux graines', desc: 'La Suite en équipe avec Sir Croûton.', req: ['d4'], need: 1, min: 9, diff: 2, rounds: [suite([bot('brindille', 'easy'), bot('crouton', 'medium'), bot('pip', 'easy')], { team: true })], seals: [6, 9, 'combo'] },
    T({ id: 'd5', x: 26, name: 'Le pont suspendu', desc: 'La Suite à trois. 2 manches à gagner sur 3.', req: ['d4'], need: 2, min: 13, diff: 3, rounds: [0, 1, 2].map(() => suite([bot('brindille', 'easy'), bot('dart', 'easy')])), seals: [7, 10, 'sweep'] }),
    { id: 'd_i2', kind: 'story', s: 'd_i2', x: 76, req: ['d5'], side: true },
    { id: 'dq3', kind: 'quest', x: 78, name: 'Le concours de silence', desc: 'Un duel d\'Alignement contre Vieil Écorce.', req: ['d5'], need: 1, min: 9, diff: 3, rounds: [line([bot('ecorce', 'medium')], L3, { meFirst: true })], seals: [16, 21, 'first'] },
    T({ id: 'd6', x: 54, name: 'Les souvenirs de la sylve', desc: 'Les Traces à trois. 2 manches à gagner sur 3.', req: ['d5'], need: 2, min: 12, diff: 3, rounds: [memory([bot('ecorce', 'easy'), bot('brindille', 'easy')], 10), memory([bot('ecorce', 'medium'), bot('brindille', 'easy')], 10), memory([bot('ecorce', 'easy'), bot('pip', 'easy')], 10)], seals: [6, 9, 'combo'] }),
    { id: 'd_j2', kind: 'story', s: 'd_j2', x: 22, req: ['d6'], side: true },
    T({ id: 'd7', x: 28, name: 'Le cœur figé', desc: 'La Suite, L\'Alignement, puis Trio cendré. Gagnes-en 2.', req: ['d6'], need: 2, min: 14, diff: 4, rounds: [suite([bot('brindille', 'easy'), bot('ecorce', 'medium')], { ash: 2200 }), line([bot('ecorce', 'medium'), bot('brindille', 'easy')], L2), classic([bot('ecorce', 'easy'), bot('brindille', 'easy')], { ash: 2000 })], seals: [7, 11, 'extreme'] }),
    { id: 'd_m2', kind: 'story', s: 'd_m2', x: 82, req: ['d3'], side: true, secret: true },
    T({ id: 'dboss', kind: 'boss', x: 50, name: 'La Racine Muette', desc: 'L\'Alignement, Trio cendré, puis L\'Alignement. 2 manches à gagner sur 3.', req: ['d7'], need: 2, min: 15, diff: 4, pre: 'd_pre', after: ['d_end', 'd_j3'],
      rounds: [line([bot('racine', 'easy')], L1, { meFirst: true }), classic([bot('racine', 'medium'), bot('dart', 'easy'), bot('pip', 'easy')], { ash: 1700 }), line([bot('racine', 'medium')], L3)], seals: [10, 15, 'combo'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 4, name: 'La Grande Sylve', stone: 'Pierre de Liane', theme: 'jungle', bossSeals: 6, secretSeals: 12, trialTk: 18, questTk: 42,
    context: 'La forêt est figée. Une graine qui ne vient d\'aucun arbre d\'ici y a pris racine, et Dart n\'ose plus avancer.',
    cendre: 'La Cendre pousse comme une plante. Elle fige les arbres et rend chacun soupçonneux de son voisin.',
    nodes
  });
  A.next = 'Les Crêtes Blanches';
})();
