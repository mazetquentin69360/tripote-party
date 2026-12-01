/* Mode Aventure, chapitre 5 : Les Crêtes Blanches (Pierre du Sommet). Gros jeu : le Grand Tournoi. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  Object.assign(A.cast, { orso: ['Dame Orso', 66], gaspard: ['Gaspard', 13], gaspardc: ['Gaspard cendré', 14], mimosa: ['Mimosa', 302] });
  const stairs = (bots, o) => Object.assign({ mode: 'stairs', bots }, o || {});
  const sablier = (bots, trios, turns, secs) => ({ mode: 'sablier', bots, trios, turns, secs });

  Object.assign(A.story, {
    e_intro: S('scene', 'La neige grise', [
      ['@', 'peak', 14], ['nar', 'Les Crêtes Blanches ne sont plus blanches. La neige tombe grise et ne fond pas dans la main.'],
      ['pip', 'Mon nez gèle. Même la Cendre sent le froid, ici.'],
      ['dart', 'Un vrai mousquetaire ne grelotte pas. Il vibre avec élégance.'],
      ['@', 'icehall', 8], ['nar', 'Dans une salle de glace, une vieille ourse relève la tête de ses registres.'],
      ['orso', 'Te voilà. Tu as maigri.', 'flash'],
      ['vag', 'Vous me connaissez ?'],
      ['orso', 'Je n\'oublie rien. C\'est mon métier et mon malheur. Mais je ne parle qu\'à un champion.'],
      ['orso', 'Gagne le Tournoi des Crêtes, et monte jusqu\'à Gaspard. Il garde la pierre. Il ne se reconnaît plus.']
    ]),
    e_j1: S('journal', 'Page du vieux journal, jour 28', [
      ['vag', '« Tu as maigri. » Trois mots, et j\'ai eu les jambes molles.'],
      ['vag', 'Elle sait qui je suis. Elle ne le dira pas. Je pourrais la supplier.'],
      ['vag', 'Je préfère gagner. Je crois que j\'ai peur d\'une réponse offerte.']
    ]),
    e_i1: S('talk', 'La championne', [
      ['@', 'peak', 4], ['mimosa', 'Championne trois hivers de suite. Je ne tremble pas, je ne parle pas, je gagne.'],
      ['pip', 'Tu viens de parler.'], ['mimosa', 'Exception de courtoisie.'],
      ['mimosa', 'Un conseil : en tournoi, la deuxième place compte. Ne joue pas chaque manche comme la dernière.'],
      ['vag', 'Pourquoi m\'aider ?'], ['mimosa', 'Depuis la neige grise, plus personne ne vient perdre contre moi.']
    ]),
    e_f1: S('funny', 'Le yéti frileux', [
      ['@', 'icehall', 4], ['gaspard', 'Atch… pardon. Je suis le cousin du gardien. Frileux depuis toujours.'],
      ['dart', 'Un yéti frileux ?'], ['gaspard', 'On ne choisit pas. J\'ai sept écharpes et une tisane.'],
      ['nar', 'Il éternue. Dart disparaît sous une avalanche privée.', 'shake'],
      ['dart', 'C\'était voulu.'], ['pip', 'Par lui, sûrement.']
    ]),
    e_m1: S('manuscript', 'Lettre gelée', [
      ['nar', '« Maîtresse Orso, gardez ceci au froid et ne le lui montrez qu\'à la fin. »'],
      ['nar', '« S\'il revient sans souvenirs, c\'est que tout a marché. Laissez-le les gagner un par un. »'],
      ['nar', 'La signature est prise dans la glace. On devine une carte, entièrement vierge.']
    ]),
    e_i2: S('talk', 'Au coin du poêle', [
      ['@', 'icehall', 6], ['orso', 'On m\'appelle la Mémoire. Les gens croient que c\'est un cadeau.'],
      ['dart', 'Retenir les prénoms ? Formidable.'], ['orso', 'Retenir aussi chaque porte qu\'on vous a fermée.'],
      ['vag', 'Étais-je quelqu\'un de bien ?'],
      ['nar', 'Dame Orso remue longuement son thé.'], ['orso', 'Tu étais quelqu\'un qui osait. Je n\'ai pas dit la même chose.']
    ]),
    e_m2: S('manuscript', 'Registre d\'Orso (chemin secret)', [
      ['nar', '« Passage d\'un voyageur à la carte vierge. Il demande la route des Dunes. »'],
      ['nar', '« La date est plus vieille que moi. Ma grand-mère a écrit la même ligne. Sa mère aussi. »'],
      ['nar', '« Trois fois le même visage. Je refuse d\'en tirer une conclusion avant le printemps. »']
    ]),
    e_j2: S('journal', 'Page du vieux journal, jour 31', [
      ['vag', 'Orso dit que des gens ont vu mon visage avant leur naissance.'],
      ['vag', 'Pip a calculé. Elle s\'est arrêtée quand ça a dépassé ses pattes.'],
      ['vag', 'Si je suis si vieux, qui ai-je laissé m\'attendre ?']
    ]),
    e_pre: S('scene', 'Gaspard cendré', [
      ['@', 'blizzard', 30], ['nar', 'Au sommet, la tempête s\'arrête net. Un géant couvert de neige grise se redresse.'],
      ['gaspardc', 'PERSONNE ne prendra ma pierre. Ils veulent tous la prendre. TOUS.', 'shake'],
      ['gaspard', 'Cousin, c\'est moi. J\'ai apporté ton écharpe.'],
      ['gaspardc', 'Un piège. Une écharpe piégée.'],
      ['pip', 'La peur de perdre. La Cendre l\'a rempli jusqu\'aux oreilles.'],
      ['dart', 'Asseyez-vous, monsieur. Perdre fait moins mal qu\'on croit. J\'ai beaucoup d\'expérience.', 'flash']
    ]),
    e_end: S('scene', 'La Pierre du Sommet', [
      ['@', 'peak', 3], ['nar', 'Gaspard cligne des yeux. La neige grise glisse de sa fourrure par paquets entiers.'],
      ['gaspardc', '… J\'ai froid.', 'flash'], ['gaspard', 'Ça, c\'est la famille.'],
      ['@', 'stone', 3], ['nar', 'Il ouvre sa patte : une pierre pâle, brillante comme un matin de gel.'],
      ['@', 'icehall', 2], ['orso', 'Tu as tenu ta promesse sans la connaître. Voici la mienne : va voir les Dunes Oubliées.'],
      ['orso', 'Un mur y porte ton portrait. Ne le regarde pas trop longtemps.']
    ]),
    e_j3: S('journal', 'Page du vieux journal, jour 33', [
      ['vag', 'Cinq pierres.'],
      ['vag', 'Gaspard avait peur de perdre. Moi, j\'ai peur de ce que j\'ai gagné autrefois.'],
      ['vag', 'Demain, le sable à nouveau. Mais pas le même.']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    e1: [talk('La première marche', [['@', 'peak', 8], ['orso', 'La montagne a trois étages : les petits chiffres, les moyens, les grands. Un trio à chacun.'], ['dart', 'Et si je reste au premier, très brillamment ?'], ['orso', 'Tu y passes l\'hiver, très brillamment.']]),
      sc('Le premier refuge', [['@', 'peak', 4], ['nar', 'Une lanterne s\'allume dans un refuge à demi enseveli.'], ['pip', 'Il y a de la soupe !'], ['nar', 'Il y avait de la soupe. L\'éclaireur éclaire vite.']])],
    e2: [talk('Le temps qui gèle', [['@', 'blizzard', 12], ['mimosa', 'Le Sablier. Dehors, hésiter c\'est geler. Joue vite.'], ['vag', 'Et si je me trompe vite ?'], ['mimosa', 'Au moins tu auras chaud.']]),
      talk('Chronométré', [['@', 'peak', 3], ['mimosa', 'Pas mal. Tu décides avant d\'avoir peur.'], ['vag', 'C\'est une qualité ?'], ['mimosa', 'Une seule fois sur deux.']])],
    e3: [sc('L\'inscription', [['@', 'icehall', 4], ['nar', 'La salle du tournoi. Quatre sièges de glace et des gradins muets.'], ['mimosa', 'Trois manches, des points à chaque fois. Seul le total compte.'], ['dart', 'Je m\'inscris au nom du panache.'], ['orso', 'Le panache n\'est pas assis à la table. Lui, si.']]),
      sc('Les quarts de finale', [['@', 'icehall', 2], ['nar', 'Quelques gradins applaudissent. Le bruit surprend tout le monde.', 'flash'], ['orso', 'Ils n\'avaient pas applaudi depuis l\'automne.']])],
    eq1: [fun('La luge de Sir Croûton', [['@', 'peak', 4], ['crouton', 'J\'ai taillé une luge dans un pain de campagne. Montez !'], ['pip', 'Il y a un frein ?'], ['crouton', 'La croûte.', 'shake']]),
      fun('Arrivée', [['@', 'peak', 2], ['nar', 'La luge s\'arrête dans un sapin. Le sapin n\'avait rien demandé.'], ['crouton', 'Record battu.'], ['dart', 'Quel record ?'], ['crouton', 'Le premier.']])],
    e4: [talk('L\'escalier de glace', [['@', 'peak', 14], ['pip', 'Les marches sont couvertes de grains. Certaines cartes se retournent trop vite.'], ['orso', 'Observe qui monte à côté de toi.']]),
      sc('À mi-pente', [['@', 'peak', 5], ['nar', 'Sous vos pieds, la vallée apparaît, tachée de gris comme une vieille carte.'], ['dart', 'D\'ici, on voit que ça s\'étend.']])],
    e5: [talk('Le thé de la Mémoire', [['@', 'icehall', 6], ['orso', 'Toutes les cartes au milieu. Montre-moi que tu retiens quelque chose.'], ['vag', 'Depuis la plage, j\'ai tout retenu.'], ['orso', 'Depuis la plage. Oui.']]),
      talk('Une miette de passé', [['@', 'icehall', 2], ['orso', 'Tu ranges les cartes avec la main gauche, comme avant.'], ['vag', 'Avant quoi ?'], ['orso', 'Gagne encore.']])],
    eq2: [talk('Le duel des tisanes', [['@', 'icehall', 4], ['gaspard', 'Un seul trio. Le perdant boit ma tisane au lichen.'], ['pip', 'Je n\'ai jamais autant voulu gagner.']]),
      fun('Au lichen', [['@', 'icehall', 2], ['dart', 'J\'ai goûté par solidarité.'], ['gaspard', 'Et ?'], ['dart', 'La solidarité s\'arrête ici.', 'shake']])],
    e6: [sc('Les demi-finales', [['@', 'icehall', 8], ['mimosa', 'Maintenant on joue sérieusement. Je prends le siège d\'en face.'], ['nar', 'Les gradins sont pleins. La neige grise colle aux vitres.'], ['pip', 'Ils misent leurs réserves d\'hiver sur nous. Enfin, contre nous.']]),
      sc('La finale approche', [['@', 'icehall', 4], ['mimosa', 'Battue. Je peux enfin travailler à quelque chose.'], ['nar', 'Elle sourit. C\'est si rare que Dart applaudit.', 'flash']])],
    eq3: [talk('La cordée', [['@', 'blizzard', 10], ['gaspard', 'En montagne, on s\'encorde. En escalier aussi : vos marches comptent ensemble.'], ['dart', 'Attachez-moi à quelqu\'un de léger.']]),
      talk('Corde tendue', [['@', 'peak', 4], ['gaspard', 'Vous vous êtes attendus. La plupart ne le font pas.'], ['vag', 'La plupart ont froid et peur.'], ['gaspard', 'Moi aussi. J\'attends quand même.']])],
    e7: [talk('Le col du Sablier', [['@', 'blizzard', 18], ['pip', 'La tempête arrive. On passe avant, ou on reste là jusqu\'au dégel.'], ['dart', 'Le dégel est prévu ?'], ['orso', 'Non.']]),
      sc('Au-dessus des nuages', [['@', 'peak', 2], ['nar', 'Le col franchi, le ciel est d\'un bleu net. Au loin, très loin, des dunes rousses.'], ['vag', 'Je connais cette ligne d\'horizon.']])],
    e8: [sc('L\'antre du sommet', [['@', 'blizzard', 26], ['nar', 'Des empreintes géantes tournent en rond devant une caverne de glace.'], ['gaspard', 'Il compte ses cailloux depuis un mois. Il croit qu\'il en manque.'], ['vag', 'On va lui parler comme on sait : à table.']]),
      sc('Le grondement', [['@', 'blizzard', 32], ['nar', 'La caverne tremble. Deux yeux gris s\'ouvrent au fond.', 'shake'], ['pip', 'Il nous a comptés aussi.']])]
  };
  const E = 'easy', M = 'medium';
  const cup = (n, bots) => [0, 1, 2].slice(0, n).map((i) => classic(bots, { ash: i === n - 1 ? 2200 : 2500 }));
  const nodes = [
    { id: 'e_intro', kind: 'story', s: 'e_intro', x: 50 },
    T({ id: 'e1', x: 26, name: 'Les Escaliers', desc: 'Nouvelle règle : un trio à chacun des trois étages.', req: ['e_intro'], need: 1, min: 9, diff: 2, rounds: [stairs([bot('orso', 'novice'), bot('pip', 'novice')], { meFirst: true })], seals: [23, 27, 'extreme'] }),
    { id: 'e_j1', kind: 'story', s: 'e_j1', x: 78, req: ['e1'], side: true },
    T({ id: 'e2', x: 54, name: 'Le Sablier', desc: 'Nouvelle règle : 2 trios contre le temps.', req: ['e1'], need: 1, min: 6, diff: 2, rounds: [sablier([bot('mimosa', E), bot('pip', E)], 2, 10, 15)], seals: [6, 8, 'combo'] }),
    { id: 'e_i1', kind: 'story', s: 'e_i1', x: 18, req: ['e2'], side: true },
    T({ id: 'e3', x: 74, name: 'Le Tournoi des Crêtes', desc: 'Nouveau grand jeu : un tournoi à quatre, aux points.', req: ['e2'], need: 2, cup: true, min: 14, diff: 3, then: ['e_f1'], rounds: cup(2, [bot('mimosa', E), bot('gaspard', E), bot('pip', E)]), seals: [6, 9, 'sweep'] }),
    { id: 'e_f1', kind: 'story', s: 'e_f1', x: 20, req: ['e3'], side: true },
    { id: 'eq1', kind: 'quest', x: 22, name: 'La luge de Sir Croûton', desc: 'En équipe avec Sir Croûton, avant l\'arrivée en bas.', req: ['e3'], need: 1, min: 7, diff: 2, rounds: [classic([bot('gaspard', E), bot('crouton', M), bot('mimosa', E)], { team: true })], seals: [5, 7, 'first'] },
    T({ id: 'e4', x: 48, name: 'L\'escalier de glace', desc: 'Les Escaliers à trois. 2 manches à gagner sur 3.', req: ['e3'], need: 2, min: 13, diff: 3, rounds: [0, 1, 2].map(() => stairs([bot('orso', E), bot('gaspard', E)])), seals: [16, 20, 'sweep'] }),
    { id: 'e_m1', kind: 'story', s: 'e_m1', x: 80, req: ['e4'], side: true },
    T({ id: 'e5', x: 26, name: 'Le thé de la Mémoire', desc: 'Les Traces contre Dame Orso. 2 manches à gagner sur 3.', req: ['e4'], need: 2, min: 12, diff: 3, rounds: [memory([bot('orso', E), bot('pip', E)], 10), memory([bot('orso', M), bot('pip', E)], 10), memory([bot('orso', E), bot('dart', E)], 10)], seals: [6, 9, 'combo'] }),
    { id: 'eq2', kind: 'quest', x: 80, name: 'Le duel des tisanes', desc: 'Un seul trio décide, en 8 tours.', req: ['e4'], need: 1, min: 5, diff: 3, rounds: [single([bot('gaspard', E), bot('pip', E)], 8)], seals: [4, 6, 'extreme'] },
    { id: 'e_i2', kind: 'story', s: 'e_i2', x: 76, req: ['e5'], side: true },
    T({ id: 'e6', x: 54, name: 'Les demi-finales', desc: 'Tournoi à quatre en 3 manches, aux points.', req: ['e5'], need: 3, cup: true, min: 18, diff: 4, rounds: cup(3, [bot('mimosa', M), bot('orso', E), bot('gaspard', E)]), seals: [6, 9, 'first'] }),
    { id: 'eq3', kind: 'quest', x: 22, name: 'La cordée', desc: 'Les Escaliers en équipe avec Gaspard.', req: ['e6'], need: 1, min: 9, diff: 3, rounds: [stairs([bot('mimosa', E), bot('gaspard', M), bot('orso', E)], { team: true })], seals: [14, 16, 'combo'] },
    T({ id: 'e7', x: 30, name: 'Le col du Sablier', desc: 'Deux Sabliers et les Escaliers. Gagnes-en 2.', req: ['e6'], need: 2, min: 13, diff: 4, rounds: [sablier([bot('mimosa', E), bot('pip', E)], 2, 9, 12), stairs([bot('orso', E), bot('mimosa', E)]), sablier([bot('mimosa', E), bot('orso', E)], 2, 9, 12)], seals: [10, 13, 'sweep'] }),
    { id: 'e_j2', kind: 'story', s: 'e_j2', x: 80, req: ['e7'], side: true },
    T({ id: 'e8', x: 62, name: 'L\'antre du sommet', desc: 'Trio cendré, Les Traces, puis Les Escaliers. Gagnes-en 2.', req: ['e7'], need: 2, min: 14, diff: 4, rounds: [classic([bot('gaspard', E), bot('pip', E)], { ash: 2000 }), memory([bot('orso', M), bot('pip', E)], 10), stairs([bot('gaspard', M), bot('dart', E)])], seals: [7, 9, 'extreme'] }),
    { id: 'e_m2', kind: 'story', s: 'e_m2', x: 18, req: ['e3'], side: true, secret: true },
    T({ id: 'eboss', kind: 'boss', x: 50, name: 'Gaspard cendré', desc: 'Le grand tournoi final : 3 manches aux points, cartes cendrées.', req: ['e8'], need: 3, cup: true, min: 18, diff: 4, pre: 'e_pre', after: ['e_end', 'e_j3'],
      rounds: [0, 1, 2].map(() => classic([bot('gaspardc', M), bot('mimosa', E), bot('dart', E)], { ash: 1700 })), seals: [6, 9, 'first'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 5, name: 'Les Crêtes Blanches', stone: 'Pierre du Sommet', theme: 'ski', bossSeals: 9, secretSeals: 15, trialTk: 20, questTk: 45,
    context: 'La neige tombe grise. Une vieille gardienne affirme te connaître, mais ne parlera qu\'au champion du Tournoi des Crêtes.',
    cendre: 'Palier « Voile » : les couleurs se ternissent et les cartes restent visibles un peu moins longtemps.',
    nodes
  });
  A.next = 'Les Dunes Oubliées';
})();
