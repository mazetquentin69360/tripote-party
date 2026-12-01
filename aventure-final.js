/* Mode Aventure : chapitre 19 (La Citadelle des Liens) et chapitre 20 (La Rive du Commencement, le finale,
   deux fois plus long, avec animations d'écran et une fin qui annonce la Partie 2).
   Aucun nouveau moteur : les jeux déjà construits sont réutilisés. Personnages inventés. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  const N = 'novice', E = 'easy', M = 'medium', H = 'hard';
  Object.assign(A.cast, { regente: ['La Régente', 361], maree: ['La Marée', 399] });
  const sur = (bots, limit, o) => Object.assign({ mode: 'surench', bots, limit: limit || 12 }, o || {});
  const stop = (bots, target) => ({ mode: 'stop', bots, target });
  const braise = (bots) => ({ mode: 'braise', fuse: 5, bots });
  const relais = (bots, o) => Object.assign({ mode: 'relais', bots, team: true }, o || {});
  const course = (bots, o) => Object.assign({ mode: 'course', bots, winTrios: 4 }, o || {});
  const solo = (bots, quota) => ({ mode: 'solo', bots, solo: true, quota });
  const mole = (bots, goal, crew, o) => Object.assign({ mode: 'taupe', bots, goal, crew }, o || {});
  const liar = (bots, o) => Object.assign({ mode: 'liar', bots }, o || {});
  const sablier = (bots, trios, turns, secs) => ({ mode: 'sablier', bots, trios, turns, secs });
  const route = (bots, goal, o) => Object.assign({ mode: 'route', bots, goal, max: 22 }, o || {});
  const cap = (bots, points) => ({ mode: 'plafond', points, max: points * 3, bots });
  const night = (bots) => Object.assign(memory(bots, 12), { flash: 900, title: 'Les Traces de nuit' });
  const talk = (t, l) => S('talk', t, l), sc = (t, l) => S('scene', t, l), fun = (t, l) => S('funny', t, l), log = (t, l) => S('journal', t, l), doc = (t, l) => S('manuscript', t, l);
  const Q = (o) => Object.assign({ kind: 'quest' }, o);
  const tale = (id, x, req, o) => Object.assign({ id, kind: 'story', s: id, x }, req ? { req: [req], side: true } : {}, o || {});
  function make(spec, pairs, nodes) {
    pairs.forEach((p) => {
      const n = nodes.find((x) => x.id === p[0]); if (!n) return;
      A.story['av_' + n.id] = talk(n.name, [['@', p[1], 6]].concat(p[2]));
      A.story['ap_' + n.id] = sc(n.name + ' · fin', [['@', p[1], 2]].concat(p[3]));
      n.pre = 'av_' + n.id; n.after = (n.after || []).concat('ap_' + n.id);
    });
    A.chapters.push(Object.assign({ nodes }, spec));
  }

  /* ======================================================================= */
  /* Chapitre 19 : La Citadelle des Liens                                     */
  /* ======================================================================= */
  Object.assign(A.story, {
    lc_intro: S('scene', 'La Citadelle des Liens', [
      ['@', 'citadel', 8], ['nar', 'La Citadelle des Liens. Chaque pierre posée tient une promesse, et chaque promesse tient une chaîne dorée tendue entre les tours.'],
      ['houla', 'Ici, on garde les serments. Tous. Même ceux qu\'on a oubliés.'], ['mimosa', 'Roxane, tu as encore pris mon bouquet.'], ['roxane', 'Je l\'emprunte. Pour la gloire commune.'],
      ['brasier', 'Je tiens la herse. Je ne dors plus beaucoup.'], ['scorie', 'Je tiens la porte. Je ne dors plus du tout.'],
      ['@', 'citadel', 4], ['pip', 'Les vigies voient quarante voiles. Quarante, Dart.'], ['dart', 'Il y en a quarante et une, mais la dernière est polie.', 'shake'],
      ['nar', 'Une silhouette longue traverse le pont-levis. L\'air se refroidit d\'un coup.', 'flash'], ['malakor', 'Je viens choisir mon camp. Si vous voulez encore de moi.']
    ]),
    lc_j1: log('Page du vieux journal, jour 136', [['vag', 'Tout le monde observe Malakor. Lui observe le sol.'], ['vag', 'Brasier chuchote que Scorie traîne près des cartes. Scorie chuchote que Brasier compte les herses.'], ['vag', 'Quand les gens se méfient entre eux, la Cendre n\'a plus qu\'à regarder.']]),
    lc_i1: talk('Mimosa et Roxane', [['@', 'citadel', 4], ['mimosa', 'Je te fais confiance, Roxane. Mais je garde mes poches.'], ['roxane', 'Voilà la plus belle phrase d\'amitié que j\'aie entendue.']]),
    lc_f1: fun('Le pont-levis de Croûton', [['@', 'citadel', 3], ['crouton', 'Pont-levis, en position haute !'], ['nilo', 'Il est coincé.'], ['crouton', 'Position haute, donc. Chacun saute.'], ['nar', 'Dart saute. Le pont descend. Dart rebondit.', 'shake'], ['dart', 'C\'était un salut.']]),
    lc_m1: doc('Charte des Liens', [['nar', '« Article 1 : nul ne tient seul la Citadelle. »'], ['nar', '« Article 2 : un lien rompu se renoue plus fort, s\'il est renoué de bonne foi. »'], ['nar', '« Article 3 : celui qui trahit doit pouvoir revenir. C\'est ce qui rend la charte difficile. »']]),
    lc_i2: talk('Dart et Malakor', [['@', 'night', 4], ['dart', 'Tu m\'as fait peur, à la plage. Tu as fait peur à tout le monde.'], ['malakor', 'Tu as reculé jadis. Moi, j\'ai avancé trop loin. On est à égalité.'], ['dart', 'Tu es drôle, finalement.'], ['malakor', 'Jamais. Surtout pas.']]),
    lc_m2: doc('Lettre trouvée sous la herse (chemin secret)', [['nar', '« Mon vieux partenaire. Si tu lis ceci, la Régence a déjà quitté le port. »'], ['nar', '« Elle ne vient pas pour les pierres. Elle vient pour ton nom : elle le connaît. »'], ['nar', 'Signé : M.', 'flash']]),
    lc_j2: log('Page du vieux journal, jour 139', [['vag', 'Elle connaît mon nom. Malakor aussi. Orso aussi. Je suis le seul à ne pas le connaître.'], ['vag', 'Pip a dit que ce n\'est pas grave. Il a dit ça trop vite.']]),
    lc_pre: S('scene', 'La Régente', [
      ['@', 'citadel', 20], ['nar', 'Les quarante voiles accostent d\'un coup. Sur le quai, une silhouette en armure de cendre blanche s\'avance, sans un bruit.', 'quake'],
      ['regente', 'Tu es plus petit que prévu. Mais tu portes le pendentif. Tu es bien le Vagabond.'], ['vag', 'Tu me connais.'],
      ['regente', 'Mieux que toi. Beaucoup mieux. Joue : je te dirai le reste, si tu perds.', 'shake'], ['malakor', 'Elle n\'est que l\'avant-garde. La vraie Régence attend derrière.']
    ]),
    lc_end: S('scene', 'La Pierre du Lien', [
      ['@', 'stone', 4], ['nar', 'La Régente pose sa dernière carte. Le silence dure longtemps. Puis elle sourit.', 'flash'],
      ['regente', 'Bien. Tu as gagné la première partie. La Régence se retire. Elle reviendra avec le reste.'], ['pip', 'Le reste de quoi ?'],
      ['regente', 'De tout. Va, Vagabond. Rends-toi sur ta plage. Là où tout a commencé, tout finira. Ou recommencera.', 'shake'],
      ['@', 'citadel', 6], ['nar', 'Les quarante voiles s\'éloignent. Une pierre de miel et d\'argent roule dans la main du Vagabond : la Pierre du Lien.'],
      ['malakor', 'J\'ai choisi. Vous partez, je tiens la porte. Quelqu\'un doit le faire.'], ['dart', 'Malakor…'], ['malakor', 'Pas de salut. Pas de théâtre. Va.', 'shake']
    ]),
    lc_j3: log('Page du vieux journal, jour 142', [['vag', 'Dix-neuf pierres. Malakor est resté sur le rempart. Il n\'a pas dit au revoir, il a dit « va ».'], ['vag', 'La Régente m\'a donné rendez-vous sur la plage du début. Elle sait mon nom. Je pars, et je ne suis pas prêt.']])
  });
  const c19 = [
    { id: 'lc_intro', kind: 'story', s: 'lc_intro', x: 50 },
    T({ id: 'lc1', x: 26, name: 'La herse', desc: 'Trio en équipe : à deux contre deux.', req: ['lc_intro'], need: 1, min: 9, diff: 3, rounds: [classic([bot('mimosa', M), bot('scorie', E), bot('brasier', E)], { team: true })], seals: [5, 7, 'combo'] }),
    tale('lc_j1', 78, 'lc1'),
    T({ id: 'lc2', x: 58, name: 'Qui est la Taupe ?', desc: 'Missions à trois : un de vous trahit. Trouve-le.', req: ['lc1'], need: 1, min: 10, diff: 3, rounds: [mole([bot('mimosa', E), bot('roxane', E)], 13, 2, { meFirst: true })], seals: [2, 12, 'sansfaute'] }),
    tale('lc_i1', 18, 'lc2'),
    T({ id: 'lc3', x: 74, name: 'Parole de pirates', desc: 'Annonce, démasque, ne te fais pas prendre.', req: ['lc2'], need: 1, min: 8, diff: 3, then: ['lc_f1'], rounds: [liar([bot('latch1', E), bot('roxane', E), bot('latch2', N)], { mine: 5 })], seals: [0, 5, 'bluff'] }),
    tale('lc_f1', 20, 'lc3'),
    Q({ id: 'lcq1', x: 22, name: 'Les chaînes du pont', desc: 'Le Plafond : approche le nombre sans le dépasser.', req: ['lc3'], need: 1, min: 9, diff: 3, rounds: [cap([bot('brasier', E), bot('pip', E)], 5)], seals: [3, 14, 'exact'] }),
    T({ id: 'lc4', x: 46, name: 'Le pacte à deux', desc: 'Le Relais avec Malakor : il faut se faire confiance.', req: ['lc3'], need: 1, min: 11, diff: 4, rounds: [relais([bot('malakor', M), bot('mimosa', E), bot('roxane', E)])], seals: [8, 12, 'relais'] }),
    tale('lc_m1', 80, 'lc4'),
    T({ id: 'lc5', x: 26, name: 'Seul contre l\'écho', desc: 'Toi seul contre deux alliés qui doutent.', req: ['lc4'], need: 1, min: 10, diff: 4, rounds: [solo([bot('scorie', E), bot('roxane', E)], [3, 4])], seals: [9, 14, 'first'] }),
    Q({ id: 'lcq2', x: 80, name: 'Le duel de Malakor', desc: 'Face à face : un seul trio. 2 manches à gagner sur 3.', req: ['lc4'], need: 2, min: 9, diff: 4, rounds: [single([bot('malakor', E)], 8), single([bot('malakor', M)], 8), single([bot('malakor', M)], 8)], seals: [7, 7, 'sweep'] }),
    tale('lc_i2', 76, 'lc5'),
    T({ id: 'lc6', x: 52, name: 'La nuit des soupçons', desc: 'La Taupe à quatre : plus de suspects, plus de doutes.', req: ['lc5'], need: 1, min: 12, diff: 4, rounds: [mole([bot('mimosa', E), bot('roxane', M), bot('scorie', E)], 21, 3)], seals: [2, 12, 'flairer'] }),
    Q({ id: 'lcq3', x: 22, name: 'Les sentinelles', desc: 'Le Sablier : des trios contre la montre.', req: ['lc6'], need: 1, min: 9, diff: 3, rounds: [sablier([bot('brasier', E), bot('nilo', E)], 2, 11, 25)], seals: [8, 9, 'first'] }),
    T({ id: 'lc7', x: 28, name: 'Alliés ou rivaux', desc: 'Parole de pirates, la Taupe, puis le Relais. Gagnes-en 2.', req: ['lc6'], need: 2, min: 22, diff: 4, rounds: [liar([bot('latch1', E), bot('roxane', M), bot('latch2', E)], { team: true }), mole([bot('mimosa', M), bot('scorie', E)], 13, 2), relais([bot('malakor', M), bot('mimosa', M), bot('brasier', E)])], seals: [9, 20, 'sweep'] }),
    tale('lc_j2', 80, 'lc7'),
    T({ id: 'lc8', x: 62, name: 'Les chaînes se tendent', desc: 'Quitte ou Cendre, la Braise, puis la Surenchère. Gagnes-en 2.', req: ['lc7'], need: 2, min: 22, diff: 4, rounds: [stop([bot('malakor', M), bot('roxane', E)], 28), braise([bot('malakor', M), bot('brasier', E)]), sur([bot('malakor', M)], 12)], seals: [9, 20, 'sweep'] }),
    T({ id: 'lc9', x: 34, name: 'Le dernier rempart', desc: 'Trio à cinq, une carte du milieu cendrée.', req: ['lc8'], need: 1, min: 13, diff: 4, rounds: [classic([bot('malakor', M), bot('mimosa', M), bot('roxane', M), bot('scorie', E)], { ash: 1500 })], seals: [10, 13, 'first'] }),
    tale('lc_m2', 18, 'lc2', { secret: true }),
    T({ id: 'lcboss', kind: 'boss', x: 50, name: 'La Régente', desc: 'L\'avant-garde de la Régence. La Taupe, Parole de pirates, puis le Trio. 2 manches à gagner sur 3.', req: ['lc9'], need: 2, min: 24, diff: 5, pre: 'lc_pre', after: ['lc_end', 'lc_j3'],
      rounds: [mole([bot('regente', M), bot('mimosa', E)], 13, 2), liar([bot('regente', M), bot('roxane', E)]), classic([bot('regente', M), bot('malakor', M), bot('scorie', E)], { meFirst: true })], seals: [9, 20, 'sweep'] })
  ];
  make({
    id: 19, name: 'La Citadelle des Liens', stone: 'Pierre du Lien', theme: 'castle', table: 'castle', bossSeals: 13, secretSeals: 16, trialTk: 48, questTk: 78,
    context: 'Une citadelle tenue par des promesses. Il faut y mettre à l\'épreuve la confiance entre alliés, décider ce que Malakor devient, et affronter l\'avant-garde de la Régence.',
    cendre: 'Palier « Marée » : la méfiance se glisse entre alliés. Équipes, Taupe et objectifs ciblés s\'enchaînent.'
  }, [
    ['lc1', 'citadel', [['mimosa', 'La herse : à deux contre deux, comme avant. Roxane, tu es avec moi.'], ['roxane', 'Quelle chance.']], [['mimosa', 'On joue bien ensemble. Quand elle s\'en donne la peine.']]],
    ['lc2', 'night', [['pip', 'Il y a une Taupe parmi nous : quelqu\'un fait semblant de coopérer.'], ['dart', 'Je jure que ce n\'est pas moi.'], ['pip', 'C\'est exactement ce que dirait la Taupe.']], [['dart', 'Et c\'était qui ?'], ['pip', 'Ça n\'a plus d\'importance. Ça en avait un peu.']]],
    ['lc3', 'citadel', [['roxane', 'Parole de pirates : annonce un trio, et on voit si on te croit.']], [['roxane', 'Tu as bluffé comme un pro. Je suis fière et agacée.']]],
    ['lcq1', 'citadel', [['brasier', 'Les chaînes du pont : un peu trop, et elles cassent. Un peu moins, et elles pendent.']], [['brasier', 'Juste ce qu\'il faut. Comme pour le reste.']]],
    ['lc4', 'night', [['malakor', 'Le Relais. Je porte, tu portes. Je n\'ai pas partagé depuis des siècles.'], ['vag', 'Je te montre.']], [['malakor', 'C\'est moins lourd, partagé. Je l\'ignorais.']]],
    ['lc5', 'citadel', [['scorie', 'Seul contre deux, comme à ton arrivée. Nous, on doute encore un peu.']], [['scorie', 'Je doute moins. C\'est un début.']]],
    ['lcq2', 'night', [['malakor', 'Un duel. Un seul trio. Pas un mot de plus.']], [['malakor', 'Pas un mot de plus. Si ce n\'est : tu m\'as manqué.']]],
    ['lc6', 'night', [['roxane', 'La nuit, un de nous trahit. Qui ? Mimosa a regardé la lune. Suspect.'], ['mimosa', 'J\'admirais la lune.']], [['mimosa', 'Je te le dis : plus jamais.']]],
    ['lcq3', 'citadel', [['nilo', 'Les sentinelles s\'endorment. Il faut faire vite avant le relais.']], [['nilo', 'J\'ai tenu ! Presque ! Un peu !']]],
    ['lc7', 'citadel', [['dart', 'Alliés ou rivaux : trois jeux, deux victoires. Ça se joue au cœur.']], [['dart', 'Au cœur et au coude. Surtout au coude.']]],
    ['lc8', 'night', [['malakor', 'Les chaînes se tendent. Trois épreuves, il t\'en faut deux. La Régente nous regarde.']], [['malakor', 'Elle regarde moins. Tant mieux.']]],
    ['lc9', 'citadel', [['brasier', 'Le dernier rempart. Cinq joueurs, une carte cendrée. La Régente accoste.']], [['brasier', 'Les voiles sont à quai. Il est temps.']]]
  ], c19);
  A.next = 'La Rive du Commencement';

  /* ======================================================================= */
  /* Chapitre 20 : La Rive du Commencement (le finale, double longueur)       */
  /* ======================================================================= */
  Object.assign(A.audace, { catch: A.audace.catch || 'Démasque un menteur' });
  Object.assign(A.story, {
    tw_intro: S('scene', 'La plage du commencement', [
      ['!', 'ACTE I', 'La Rive du Commencement'],
      ['@', 'dawn', 14], ['nar', 'Une aube grise sur une plage immense. La mer est lourde. Le sable est semé de grains noirs. Tout est exactement comme au premier jour.', 'zoom'],
      ['pip', 'Je reconnais l\'endroit. Il sent la même chose. Ça me donne envie de pleurer et de manger.'], ['dart', 'Vingt chapitres plus tôt, un monsieur sortait de ce sable en crachotant.'],
      ['vag', 'Un Vagabond. Qui ne savait rien. Qui ne le sait pas encore tout à fait.'],
      ['@', 'sea', 8], ['nar', 'Au large, à l\'endroit où la Couture est scellée, la mer brille d\'un reflet qui n\'est pas le sien.', 'rift'],
      ['orso', 'Elle tient. Pour combien de temps ? Elle tient avec ton nom, et ton nom s\'use.'], ['vag', 'Alors on refait le Serment. Tous. Maintenant.', 'flash']
    ]),
    tw_j1: log('Page du vieux journal, jour 143', [['vag', 'Je suis revenu là où j\'ai ouvert les yeux. Les grains noirs sont toujours là. Moi, je ne suis plus pareil.'], ['vag', 'J\'ai dix-neuf pierres sur moi. Elles ne pèsent presque rien et elles pèsent tout.']]),
    tw_i1: talk('Zébulon, toujours là', [['@', 'dawn', 4], ['zeb', 'Un clou, mes amis ! Un clou superbe. Le même. Je l\'ai gardé pour l\'occasion.'], ['pip', 'Quelle occasion ?'], ['zeb', 'Je ne sais pas. Mais j\'ai un instinct de colporteur.']]),
    tw_f1: fun('Le salut de Dart, version finale', [['@', 'dawn', 3], ['dart', 'Observe, Vagabond : le Salut des Vingt Marées. Un chef-d\'œuvre. Une lame. Un poème. Une glissade.'], ['nar', 'Dart tournoie, pose le pied sur la même algue et finit allongé, le chapeau sur le museau.', 'shake'], ['dart', 'C\'était voulu.'], ['pip', 'Même le « aïe » ?'], ['dart', 'Surtout le « aïe ». Il vient du cœur. Il vient de vingt chapitres de cœur.']]),
    tw_m1: doc('Le Serment des Trois', [['nar', '« Trois s\'accordent sans orgueil : la Mémoire garde, l\'Audace ouvre, la Mesure retient. »'], ['nar', '« Qu\'une seule manque, et les deux autres blessent. »'], ['nar', '« Qu\'une quatrième main s\'y pose, et la rive tiendra. Si elle sait s\'arrêter. »', 'flash']]),
    tw_i2: talk('Pèse-Sel', [['@', 'day', 4], ['pesel', 'Je suis la Mesure. Je suis fatigué de me répéter. Mais je me répète : sache t\'arrêter.'], ['vag', 'Je m\'arrête. Parfois.'], ['pesel', 'Le « parfois » est ce qui m\'inquiète.']]),
    tw_j2: log('Page du vieux journal, jour 145', [['vag', 'Brasse a ri très fort. Orso a noté la date. Pèse-Sel a levé un sourcil, ce qui chez lui vaut un feu d\'artifice.'], ['vag', 'Dart, Pip et moi, assis sur la plage, comme au premier jour. Sauf que cette fois, on est trois.']]),
    tw_ecume_pre: S('scene', 'Retour de la marée', [
      ['@', 'tide', 30], ['nar', 'La mer se retire d\'un coup. Au milieu des rochers, une silhouette d\'écume sombre se lève, plus haute qu\'avant.', 'quake'],
      ['ecume', 'Un petit naufragé qui a grandi. Je me souviens de toi. Tu courais moins vite que ton ombre.', 'shake'],
      ['dart', 'Madame, votre écume a pris du poids.'], ['ecume', 'Et toi, tu ne baisses plus l\'épée. Tiens. Les années, ça forme.'], ['vag', 'Je ne suis plus le même. Joue.']
    ]),
    tw_ecume_end: S('scene', 'La marée recule', [
      ['@', 'sea', 8], ['ecume', 'Bien joué. La Marée, elle, n\'est pas aussi polie. Elle arrive avec la nuit.', 'wave'],
      ['nar', 'L\'écume retombe en flaques. Le sable devient presque clair. Mais, au loin, la Couture se met à battre comme un cœur.', 'rift'],
      ['orso', 'Il est temps. La Couture a senti ton retour.']
    ]),
    tw_act2: S('scene', 'La Couture', [
      ['!', 'ACTE II', 'La Couture'],
      ['@', 'seam', 12], ['nar', 'À la tombée de la nuit, la mer s\'ouvre sur une ligne de lumière verticale : la Couture. Elle est belle. Elle est terrifiante.', 'rift'],
      ['pip', 'Elle fait un bruit. Un tout petit bruit. Comme un souffle derrière une porte.'], ['dart', 'Quelqu\'un respire de l\'autre côté.'],
      ['orso', 'Ce n\'est pas quelqu\'un. C\'est quelque chose. Et il a faim.', 'quake'], ['vag', 'Le Serment, d\'abord. Après, je ferai ce qu\'il faut.']
    ]),
    tw_j3: log('Page du vieux journal, jour 147', [['vag', 'La Couture pulse. À chaque battement, mon pendentif fêlé chauffe un peu plus.'], ['vag', 'Je sais maintenant que c\'était mon nom qui la tenait. Et que mon nom s\'use.']]),
    tw_i3: talk('Pip veille', [['@', 'night', 4], ['pip', 'Je ne dors pas. J\'ai la trouille. Je te le dis pour que tu le saches.'], ['vag', 'Merci.'], ['pip', 'De rien. Va dormir, je garde les pieds de Dart.']]),
    tw_m2: doc('Dernière page du journal de Malakor', [['nar', '« J\'ai laissé entrer la Cendre pour bâtir un mur. Le mur a tenu. La Cendre est restée. »'], ['nar', '« Si le Vagabond revient, dis-lui : on ne répare pas une fissure en la cachant. On la tient ouverte, et on décide quoi laisser passer. »'], ['nar', 'M.', 'flash']]),
    tw_f2: fun('Le baluchon de Zébulon', [['@', 'seam', 3], ['zeb', 'J\'ai tout vendu. Il ne me reste que ce baluchon.'], ['pip', 'Il est plein.'], ['zeb', 'De rien. C\'est mon meilleur produit.'], ['nar', 'Le baluchon s\'ouvre. Il en sort un seul petit caillou, très fier.', 'shake']]),
    tw_m3: doc('Message dans une bouteille (chemin secret)', [['nar', 'Une bouteille échouée, bouchée à la cire noire. Dedans, un papier plié, de l\'écriture de quelqu\'un qui court.'], ['nar', '« Ne ferme pas la Couture. Ferme-la à moitié. Il faut un passage. Pour qu\'on revienne. »', 'flash'], ['nar', 'Signé d\'un pendentif fêlé, dessiné en bas de page.', 'glitch']]),
    tw_pre: S('scene', 'La Marée', [
      ['@', 'seam', 24], ['nar', 'La mer se lève comme un mur. Elle a un visage, ou presque. Elle a une voix, ou presque.', 'quake'],
      ['maree', 'Je suis ce que tu n\'as pas dit. Je suis tout ce que tu as oublié de regretter.', 'rift'], ['pip', 'Il parle comme dans ma tête, à trois heures du matin.'],
      ['dart', 'Il n\'a pas de chapeau. Je suis déjà moins impressionné.'], ['orso', 'Cinq manches. Pour la Mémoire, l\'Audace, la Mesure, la Couture, et toi.'],
      ['vag', 'Cinq manches. Je joue.', 'flash']
    ]),
    tw_end: S('scene', 'La Couture se referme', [
      ['@', 'seam', 12], ['nar', 'La Marée tombe. Dans un grand murmure, la ligne de lumière se resserre, se resserre, se resserre.', 'zoom'],
      ['vag', 'Pas tout à fait. Je laisse un passage.', 'rift'], ['pesel', 'Un passage ? Tu viens de l\'ouvrir à moitié sur toute la mer ?'], ['vag', 'Pour que ceux d\'ici puissent partir. Et que ceux de là-bas puissent venir, s\'ils ont des raisons.'],
      ['orso', 'La Mémoire est d\'accord. À contrecœur.'], ['brasse', 'L\'Audace aussi ! Évidemment !'], ['pesel', 'La Mesure… s\'incline. Elle a mal. Mais elle s\'incline.'],
      ['nar', 'Trois mains se posent sur la carte vierge. Une quatrième, hésitante, la rejoint : celle du Vagabond.', 'bloom'],
      ['@', 'stone', 8], ['nar', 'La Pierre du Commencement se forme : de sable, de braise, de givre, de lumière, d\'aube. Elle contient les dix-neuf autres.', 'bloom'],
      ['pip', 'Vingt pierres. Vingt !'], ['dart', 'Et on n\'a pas fini de s\'en vanter.']
    ]),
    tw_end2: S('scene', 'Le nom', [
      ['@', 'dawn', 10], ['nar', 'L\'aube se lève sur la plage. Les grains noirs deviennent du sable clair, un par un.'], ['orso', 'J\'avais promis de te rendre ton nom. Tu l\'as gagné.'],
      ['vag', 'Je… Non. Pas tout de suite. Je veux encore un peu être le Vagabond.'], ['dart', 'Il refuse un nom. C\'est la chose la plus noble que j\'aie vue.', 'shake'],
      ['orso', 'Il sera là quand tu le voudras. Je suis la Mémoire. Je n\'oublie rien.'], ['pip', 'Moi, j\'oublie tout. Mais je me souviendrai de ça.']
    ]),
    tw_end3: S('scene', 'Une voile', [
      ['@', 'horizon', 12], ['nar', 'Les compagnons rient. Pip lance des coquillages. Dart tente un salut. Une paix presque trop belle.'],
      ['nar', 'Au loin, une voile blanche se dessine, minuscule, à l\'endroit où la mer brille.', 'zoom'], ['pip', 'Une voile. Il y a une voile.'],
      ['nar', 'Elle s\'approche, s\'approche, puis s\'arrête, comme si elle attendait. Une bouteille glisse sur l\'eau jusqu\'à la plage.', 'rift'],
      ['vag', 'Un message. Il a mon pendentif dessiné au bas.', 'glitch'], ['nar', '« Viens, avant qu\'ils se réveillent. »', 'bloom'],
      ['dart', 'Qui ça, « ils » ?'], ['orso', 'Varkhane. La Mortemer. L\'Hiver-Roi.'], ['pesel', 'Les trois continents.'], ['brasse', 'Vers l\'aventure !'], ['pesel', 'Vers le désastre. Mais avec des amis.'],
      ['vag', 'Une pierre de plus, alors. Ou quelques-unes de plus.', 'flash']
    ]),
    tw_end4: S('scene', 'Fin de la Partie 1', [
      ['@', 'horizon', 6], ['nar', 'Le soleil se lève tout à fait. Le Vagabond ramasse sa carte vierge, qui n\'est plus vierge : un nouveau dessin s\'y trace, très lentement.'],
      ['!', 'LES CENDRES DE L\'ENTRE-RIVES', 'Fin de la Partie 1'],
      ['@', 'seam', 6], ['nar', 'Dessous, un autre titre, plus petit, en lettres qui brillent par à-coups.', 'glitch'],
      ['!', 'PARTIE 2', 'Varkhane · La Mortemer · L\'Hiver-Roi'],
      ['@', 'horizon', 4], ['nar', 'À SUIVRE…', 'fade']
    ]),
    tw_j4: log('Page du vieux journal, jour 150', [['vag', 'Vingt pierres. Vingt chapitres. Tout me paraît petit, même la mer.'], ['vag', 'Je ne connais toujours pas mon nom. Je connais des amis, un chapeau, une plage, et une voile qui nous attend.'], ['vag', 'Quand je serai prêt, je demanderai à Orso. Pas aujourd\'hui. Aujourd\'hui, on part.']])
  });
  const c20 = [
    { id: 'tw_intro', kind: 'story', s: 'tw_intro', x: 50 },
    T({ id: 'tw1', x: 26, name: 'Le retour sur le sable', desc: 'Trio à trois, comme au premier jour.', req: ['tw_intro'], need: 1, min: 8, diff: 2, rounds: [classic([bot('dart', E), bot('pip', E)], { meFirst: true })], seals: [6, 9, 'first'] }),
    tale('tw_j1', 78, 'tw1'),
    T({ id: 'tw2', x: 58, name: 'Les Traces de la grève', desc: 'Les Traces avec Pip et Nilo.', req: ['tw1'], need: 1, min: 9, diff: 3, rounds: [memory([bot('pip', E), bot('nilo', E)], 12)], seals: [6, 9, 'combo'] }),
    tale('tw_i1', 18, 'tw2'),
    T({ id: 'tw3', x: 74, name: 'La table des Trois', desc: 'Trio avec les trois Gardiens.', req: ['tw2'], need: 1, min: 10, diff: 3, then: ['tw_f1'], rounds: [classic([bot('orso', M), bot('brasse', E), bot('pesel', E)])], seals: [8, 11, 'combo'] }),
    tale('tw_f1', 20, 'tw3'),
    Q({ id: 'twq1', x: 22, name: 'Les coquillages de Zébulon', desc: 'Les Traces avec Zébulon.', req: ['tw3'], need: 1, min: 9, diff: 3, rounds: [memory([bot('zeb', E), bot('nilo', E)], 12)], seals: [6, 9, 'extreme'] }),
    T({ id: 'tw4', x: 46, name: 'La vague qui apprend', desc: 'La Surenchère à trois.', req: ['tw3'], need: 1, min: 10, diff: 3, rounds: [sur([bot('brasse', E), bot('pesel', E)], 12, { head: 3 })], seals: [3, 14, 'coupe'] }),
    tale('tw_m1', 80, 'tw4'),
    T({ id: 'tw5', x: 26, name: 'Un seul trio, trois fois', desc: 'Face à face : un seul trio. 2 manches à gagner sur 3.', req: ['tw4'], need: 2, min: 10, diff: 3, rounds: [single([bot('dart', E)], 8), single([bot('pip', M)], 8), single([bot('dart', M)], 8)], seals: [7, 7, 'sweep'] }),
    Q({ id: 'twq2', x: 80, name: 'Le duel de Dart', desc: 'Dart veut sa revanche. Un seul trio.', req: ['tw4'], need: 2, min: 9, diff: 3, rounds: [single([bot('dart', E)], 8), single([bot('dart', M)], 8), single([bot('dart', M)], 8)], seals: [7, 7, 'sweep'] }),
    tale('tw_i2', 76, 'tw5'),
    T({ id: 'tw6', x: 52, name: 'La Course au Serment', desc: 'La Course aux trios : 4 trios à faire.', req: ['tw5'], need: 1, min: 11, diff: 3, rounds: [course([bot('brasse', M), bot('pesel', E), bot('orso', E)])], seals: [8, 14, 'combo'] }),
    tale('tw_j2', 20, 'tw6'),
    T({ id: 'tw7', x: 28, name: 'Quitte ou Cendre sur la grève', desc: 'Premier à 28 points.', req: ['tw6'], need: 1, min: 10, diff: 4, rounds: [stop([bot('pesel', M), bot('mimosa', E)], 28)], seals: [14, 20, 'double'] }),
    Q({ id: 'twq3', x: 22, name: 'La marée des braises', desc: 'La Braise à trois.', req: ['tw7'], need: 1, min: 10, diff: 3, rounds: [braise([bot('roxane', M), bot('nilo', E)])], seals: [9, 13, 'passe'] }),
    T({ id: 'tw8', x: 62, name: 'L\'équipage', desc: 'Le Relais à six : ton camp contre un équipage de pirates.', req: ['tw7'], need: 1, min: 13, diff: 4, rounds: [relais([bot('dart', M), bot('pip', M), bot('mimosa', E), bot('roxane', E), bot('latch1', E)])], seals: [8, 14, 'relais'] }),
    T({ id: 'tw_ecume', x: 34, name: 'Écume Noire, deuxième manche', desc: 'La gardienne du premier jour est revenue. Trio, cartes cendrées. 2 manches à gagner sur 3.', req: ['tw8'], need: 2, min: 20, diff: 5, pre: 'tw_ecume_pre', after: ['tw_ecume_end'],
      rounds: [0, 1, 2].map(() => classic([bot('ecume', H), bot('dart', E), bot('pip', E)], { ash: 1500 })), seals: [8, 11, 'first'] }),
    { id: 'tw_act2', kind: 'story', s: 'tw_act2', x: 50, req: ['tw_ecume'] },
    T({ id: 'tw9', x: 26, name: 'Les premières fissures', desc: 'La Taupe à trois : quelqu\'un a laissé entrer la nuit.', req: ['tw_act2'], need: 1, min: 11, diff: 4, rounds: [mole([bot('mimosa', E), bot('roxane', E)], 13, 2)], seals: [2, 12, 'sansfaute'] }),
    tale('tw_j3', 78, 'tw9'),
    Q({ id: 'twq4', x: 22, name: 'Les sentinelles de sable', desc: 'Le Sablier : des trios contre la montre.', req: ['tw9'], need: 1, min: 9, diff: 3, rounds: [sablier([bot('nilo', E), bot('crouton', E)], 2, 11, 25)], seals: [8, 9, 'first'] }),
    T({ id: 'tw10', x: 58, name: 'Le sable qui oublie', desc: 'Les Traces de nuit : les cartes se cachent presque tout de suite.', req: ['tw9'], need: 1, min: 12, diff: 4, rounds: [night([bot('orso', M), bot('pip', E)])], seals: [6, 9, 'combo'] }),
    tale('tw_i3', 18, 'tw10'),
    T({ id: 'tw11', x: 74, name: 'Parole de la Couture', desc: 'Parole de pirates en équipe : n\'avale pas les mensonges.', req: ['tw10'], need: 1, min: 9, diff: 4, then: ['tw_f2'], rounds: [liar([bot('latch1', E), bot('brasse', M), bot('latch2', E)], { team: true })], seals: [1, 6, 'bluff'] }),
    tale('tw_f2', 20, 'tw11'),
    Q({ id: 'twq5', x: 82, name: 'La route des pierres', desc: 'La Route des Pierres avec Rex.', req: ['tw11'], need: 1, min: 11, diff: 4, rounds: [route([bot('rex', E), bot('rita', E)], 40)], seals: [3, 14, 'sprint'] }),
    T({ id: 'tw12', x: 46, name: 'Seuls contre la marée', desc: 'Trois voix de la Marée contre toi. 2 trios te suffisent, il leur en faut 5.', req: ['tw11'], need: 1, min: 12, diff: 4, rounds: [solo([bot('orso', M), bot('brasse', E), bot('pesel', E)], [2, 5])], seals: [6, 9, 'first'] }),
    tale('tw_m2', 80, 'tw12'),
    T({ id: 'tw13', x: 26, name: 'La grande Surenchère', desc: 'La Surenchère. 2 manches à gagner sur 3.', req: ['tw12'], need: 2, min: 20, diff: 4, rounds: [sur([bot('pesel', M)], 12), sur([bot('brasse', M)], 12), sur([bot('orso', H)], 12)], seals: [8, 24, 'coupe'] }),
    T({ id: 'tw14', x: 62, name: 'Le conseil des alliés', desc: 'La Taupe à cinq : l\'ennemi est peut-être à table.', req: ['tw13'], need: 1, min: 14, diff: 5, rounds: [mole([bot('mimosa', E), bot('roxane', E), bot('dart', E), bot('pip', E)], 20, 3)], seals: [2, 12, 'flairer'] }),
    Q({ id: 'twq6', x: 22, name: 'Le dernier goûter', desc: 'Trio à quatre, entre amis, sans enjeu. Presque.', req: ['tw14'], need: 1, min: 10, diff: 3, rounds: [classic([bot('nilo', E), bot('zeb', E), bot('crouton', E)])], seals: [8, 11, 'combo'] }),
    T({ id: 'tw15', x: 34, name: 'Le grand tournoi des Rives', desc: 'Six joueurs à table. 2 manches à gagner sur 3.', req: ['tw14'], need: 2, min: 26, diff: 5, rounds: [0, 1, 2].map(() => classic([bot('mimosa', M), bot('roxane', M), bot('latch1', E), bot('brasse', M), bot('pesel', M)])), seals: [10, 13, 'sweep'] }),
    tale('tw_m3', 18, 'tw5', { secret: true }),
    T({ id: 'tw16', x: 66, name: 'Les vagues de la Marée', desc: 'Quitte ou Cendre, la Braise, puis la Surenchère. Gagnes-en 2.', req: ['tw15'], need: 2, min: 22, diff: 5, rounds: [stop([bot('maree', M)], 28), braise([bot('maree', M), bot('pip', E)]), sur([bot('maree', M)], 12)], seals: [9, 20, 'sweep'] }),
    T({ id: 'tw17', x: 30, name: 'Le dernier palier', desc: 'Les Traces, la Course, puis le Relais. Gagnes-en 2.', req: ['tw16'], need: 2, min: 24, diff: 5, rounds: [night([bot('orso', H), bot('pip', E)]), course([bot('maree', M), bot('pesel', E)]), relais([bot('dart', M), bot('maree', M), bot('pesel', E)])], seals: [9, 20, 'sweep'] }),
    T({ id: 'twboss', kind: 'boss', x: 50, name: 'La Marée', desc: 'Le finale : cinq manches, cinq jeux. Le Trio, la Taupe, Parole de pirates, la Surenchère, le Relais. 3 manches à gagner sur 5.', req: ['tw17'], need: 3, min: 40, diff: 5, pre: 'tw_pre', after: ['tw_end', 'tw_end2', 'tw_end3', 'tw_end4', 'tw_j4'],
      rounds: [classic([bot('maree', M), bot('ecume', M), bot('pip', E)], { meFirst: true }), mole([bot('maree', M), bot('dart', E)], 13, 2), liar([bot('maree', M), bot('ecume', E)]), sur([bot('maree', H)], 12), relais([bot('dart', M), bot('maree', M), bot('pesel', E)])], seals: [9, 20, 'sweep'] })
  ];
  make({
    id: 20, name: 'La Rive du Commencement', stone: 'Pierre du Commencement', theme: 'beach', table: 'beach', bossSeals: 16, secretSeals: 20, trialTk: 60, questTk: 90, bossPrize: { tk: 150, xp: 160 },
    context: 'Le retour sur la plage du premier jour, pour refaire le Serment des Trois, refermer la Couture et affronter la Marée. Un finale en deux actes, deux fois plus long.',
    cendre: 'La Cendre ne triche jamais : aucune carte cachée n\'est vue. Mais ici, tout ce que tu as joué revient.'
  }, [
    ['tw1', 'dawn', [['dart', 'Un Trio, comme à la première fois. Même plage. Même chapeau. Même peur.'], ['pip', 'Moins de peur. Peut-être.']], [['dart', 'On s\'est amélioré. Presque tous les trois.']]],
    ['tw2', 'dawn', [['pip', 'Les Traces : retiens tout. Je te fais confiance.'], ['nilo', 'Je ne suis pas sûr de me faire confiance.']], [['nilo', 'Je me suis souvenu de tout ! De presque tout !']]],
    ['tw3', 'day', [['orso', 'La table des Trois. Mémoire, Audace, Mesure. Et un quatrième, qui doit faire ses preuves.'], ['brasse', 'Je mise tout sur lui !']], [['pesel', 'Il s\'est arrêté à temps. Deux fois. Je suis presque ému.']]],
    ['twq1', 'dawn', [['zeb', 'Mes coquillages se sont dispersés ! Chacun contient un secret, un souvenir, ou un cadeau !']], [['zeb', 'Retrouvés ! Je les vends au prix de l\'amitié, donc à moitié prix.']]],
    ['tw4', 'day', [['brasse', 'La Surenchère. Plus haut ou tu encaisses. Chez moi, on appelle ça la vie.']], [['brasse', 'Tu as encaissé comme un grand. Bravo.']]],
    ['tw5', 'dawn', [['dart', 'Un trio, c\'est tout. Un seul. Tu connais.'], ['vag', 'Je connais.']], [['dart', 'Pas mal. Pas mal du tout. Je dis ça sans théâtre. Un peu de théâtre.']]],
    ['twq2', 'day', [['dart', 'Ma revanche. Tu m\'as battu à la première partie. Je veux la belle.']], [['dart', 'La belle est pour toi. Et mon chapeau, et ma gratitude, et mon silence.']]],
    ['tw6', 'day', [['pesel', 'La Course au Serment : quatre trios. La Mesure observe, la Mémoire note, l\'Audace crie.'], ['brasse', 'JE CRIE !']], [['pesel', 'Il a crié. Pour une fois, il avait raison.']]],
    ['tw7', 'tide', [['pesel', 'Quitte ou Cendre : on sécurise, ou on risque. Sache t\'arrêter.']], [['pesel', 'Tu t\'es arrêté. Je pleure à l\'intérieur.']]],
    ['twq3', 'night', [['roxane', 'Les braises de la marée noire passent de main en main. Ne les garde pas.']], [['roxane', 'Je n\'ai rien gardé. Je suis fière de moi, je vais le dire quatre fois.']]],
    ['tw8', 'day', [['dart', 'L\'équipage : trois contre trois, comme sur un vrai pont. Pas de glissade, cette fois.'], ['pip', 'On a cinquante pour cent de chances de glisser.']], [['dart', 'Quarante, finalement. J\'ai glissé moins.']]],
    ['tw9', 'seam', [['orso', 'La Couture a laissé passer des ombres. Parmi nous, quelqu\'un fait semblant. La Taupe.'], ['pip', 'Je te le dis : ce n\'est pas moi.']], [['orso', 'Trouvée. Mais ce n\'était qu\'un début.']]],
    ['twq4', 'seam', [['nilo', 'Les sentinelles de sable fondent. Il faut faire des trios avant qu\'elles ne disparaissent.']], [['nilo', 'Il en reste une ! Grâce à toi !']]],
    ['tw10', 'night', [['orso', 'Le sable oublie, comme moi. Sauf que lui, il oublie vraiment. Les cartes se cachent vite.']], [['orso', 'Tu n\'as rien oublié. Je suis jalouse.']]],
    ['tw11', 'seam', [['brasse', 'Parole de la Couture : les mensonges qui sortent de la fissure ont un goût de sel. Goûte.']], [['brasse', 'Aucun menteur ne t\'a trompé. Je suis soufflé.']]],
    ['twq5', 'night', [['rex', 'La Route des Pierres, petit. Avance, bloque, et surtout, ne trébuche pas.']], [['rex', 'Tu avances comme un vieux marcheur. Respect.']]],
    ['tw12', 'seam', [['orso', 'Trois voix de la Marée contre toi. Elles disent tout ce que tu redoutes.']], [['pesel', 'Elles disent aussi ce que tu es, quand tu t\'arrêtes. Retiens-le.']]],
    ['tw13', 'tide', [['pesel', 'La grande Surenchère. Deux manches sur trois. Plus personne ne fait semblant.']], [['pesel', 'Tu as su lâcher le pli. C\'est la Mesure en acte.']]],
    ['tw14', 'night', [['pip', 'La Taupe à cinq. Je te regarde, Dart. Dart, tu transpires.'], ['dart', 'Il fait chaud.'], ['pip', 'Il fait nuit.']], [['pip', 'C\'était Mimosa. J\'ai de la peine.'], ['mimosa', 'C\'était à moitié moi.']]],
    ['twq6', 'day', [['nilo', 'Le dernier goûter, entre amis. Des biscuits, des cartes, pas d\'enjeu.'], ['zeb', 'Presque pas d\'enjeu.']], [['nilo', 'On ne le dit à personne, mais c\'était la meilleure partie.']]],
    ['tw15', 'day', [['brasse', 'Le grand tournoi des Rives : six joueurs, tout le monde est là. La plage est pleine.'], ['mimosa', 'J\'ai le sang froid. Pour une fois, j\'ai aussi chaud.']], [['roxane', 'On t\'a laissé gagner. Non. On a vraiment essayé.']]],
    ['tw16', 'tide', [['orso', 'Les vagues de la Marée. Quitte ou Cendre, la Braise, la Surenchère : elle a tout appris de toi.']], [['orso', 'Elle a tout appris. Tu lui as tout appris. Ça devient gênant.']]],
    ['tw17', 'seam', [['pesel', 'Le dernier palier. Une marche à la fois. Pas de marche de trop.'], ['vag', 'Pas une.']], [['pesel', 'La Marée respire. Elle t\'attend. Va.']]]
  ], c20);
  A.next = null;

  /* ---------- musiques (composées par le code) ---------- */
  (function () {
    const Mu = window.TPMusic; if (!Mu || !Mu.compose) return;
    const C = (k, o, sig) => Mu.compose('av_' + k, o, sig);
    const o = (bpm, key, sc, A1, B1, lead, comp, bass, k, s, h, bl, cp, mA, mB, more) => Object.assign({ bpm, key, sc, A: A1, B: B1, lead, comp, bass, k, s, h, bl, cp, mA, mB }, more || {});
    C('map19', o(78, 50, 'dor', [0, 3, 6, 4], [2, 5, 4, 0], 'bell', 'strings', 'sub', 'x...............', '................', '..a...a...a...a.', 'r.......5.......', 'x.......x.......',
      ['4---7---9-------', '5---8---a-------', '9---7---5---7---', '7---5---4-------'], ['9---b---e-------', 'a---c---f-------', 'b---9---7-------', '9---7---4-------'], { rev: .55, dly: .3 }));
    C('jeu19', o(112, 50, 'dor', [0, 3, 6, 4], [5, 3, 4, 0], 'steel', 'strings', 'upright', 'x.....x...x.....', '....w.......w...', 'a.aaa.aaa.aaa.aa', 'r..5..r...5.....', '..x.x...x.x...x.',
      ['7.4.7.9-b.9.7---', 'a.7.a.c-a.7.5---', 'b.8.b.d-b.8.6---', '9.7.4.2-4-------'], ['c-c-9-c-e---c---', 'a-a-7-a-c---a---', '8-a-8-5-8---a---', 'b-9-8-6-4-------']));
    C('map20', o(66, 55, 'maj', [0, 3, 5, 4], [3, 4, 0, 0], 'flute', 'strings', 'upright', 'x.....x...x.....', '....w.......w...', '..a...a...a...a.', 'r.......5.......', 'x.......x.......',
      ['4---7---9-b-9---', '8---b---d---b---', '9---c---e-c-9---', '7---5---4-------'], ['a---c---a-8-7---', '7---9---b---7---', '8-b-d---b-8-----', '9-7-4---7-------'], { amb: ['wave', 'gull'], rev: .5 }));
    C('jeu20', o(122, 50, 'dor', [0, 5, 6, 4], [3, 6, 5, 4], 'brass', 'strings', 'synth', 'x...x..xx...x...', '....s.......s..s', 'a.aaa.a.aaa.a.aa', 'r.r.r.5.r.r.o.5.', 'x..x..x.x..x..x.',
      ['0.0.3.4.7.4.3...', '5.5.8.9.c.9.8...', '6.6.9.a.d.a.9...', '4.3.4.6.8-------'], ['7.7.a.b.7.......', 'c.c.f.g.c.......', 'd.d.g.h.d.......', 'b.a.8.6.4-------'], { amb: ['wave'] }));
  })();
})();
