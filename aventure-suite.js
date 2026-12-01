/* Mode Aventure : chapitre 16 (Les Ruines de la Mémoire), chapitre 17 (Le Solstice d'Hiver),
   hors-série 3 « Le Brainrot Express » (après le 17), puis chapitre 18 (Le Réveil des Bourgeons).
   Aucun nouveau moteur : on réutilise les jeux déjà construits. Personnages inventés, aucune personne réelle. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  const N = 'novice', E = 'easy', M = 'medium', H = 'hard';
  Object.assign(A.cast, {
    plume: ['Archiviste Plume', 52], souv: ['Le Souvenir', 0], heraut: ['Le Héraut de l\'Hiver-Roi', 71], brasier: ['Brasier', 238],
    rizzard: ['Rizzard le Charmeur Fauché', 330], sigma: ['Sigma Gérard', 340], fanum: ['Fanum le Percepteur', 355], npc: ['Denise la PNJ', 290], skibi: ['Le Grand Skibi', 233]
  });
  Object.assign(A.audace, { catch: A.audace.catch || 'Démasque un menteur' });
  const sur = (bots, limit, o) => Object.assign({ mode: 'surench', bots, limit: limit || 12 }, o || {});
  const stop = (bots, target) => ({ mode: 'stop', bots, target });
  const braise = (bots) => ({ mode: 'braise', fuse: 5, bots });
  const relais = (bots, o) => Object.assign({ mode: 'relais', bots, team: true }, o || {});
  const course = (bots, o) => Object.assign({ mode: 'course', bots, winTrios: 4 }, o || {});
  const solo = (bots, quota) => ({ mode: 'solo', bots, solo: true, quota });
  const suite = (bots, o) => Object.assign({ mode: 'suite', bots }, o || {});
  const poison = (bots, n, o) => Object.assign({ mode: 'poison', bots, poison: n }, o || {});
  const sablier = (bots, trios, turns, secs) => ({ mode: 'sablier', bots, trios, turns, secs });
  const goal = (title, bots, nums, o) => Object.assign({ mode: 'goal', title, bots, nums, or: 2 }, o || {});
  const cap = (bots, points) => ({ mode: 'plafond', points, max: points * 3, bots });
  const talk = (t, l) => S('talk', t, l), sc = (t, l) => S('scene', t, l), fun = (t, l) => S('funny', t, l), log = (t, l) => S('journal', t, l), doc = (t, l) => S('manuscript', t, l);
  const Q = (o) => Object.assign({ kind: 'quest' }, o);
  const tale = (id, x, req, o) => Object.assign({ id, kind: 'story', s: id, x }, req ? { req: [req], side: true } : {}, o || {});

  /* construit un chapitre : récits, scènes avant/après chaque épreuve, puis le chapitre lui-même */
  function make(P, spec, pairs, nodes) {
    pairs.forEach((p) => {
      const n = nodes.find((x) => x.id === p[0]); if (!n) return;
      const bg = p[1];
      A.story['av_' + n.id] = talk(n.name, [['@', bg, 6]].concat(p[2]));
      A.story['ap_' + n.id] = sc(n.name + ' · fin', [['@', bg, 2]].concat(p[3]));
      n.pre = 'av_' + n.id; n.after = (n.after || []).concat('ap_' + n.id);
    });
    A.chapters.push(Object.assign({ nodes }, spec));
  }

  /* ======================================================================= */
  /* Chapitre 16 : Les Ruines de la Mémoire                                   */
  /* ======================================================================= */
  Object.assign(A.story, {
    rm_intro: S('scene', 'Les colonnes qui oublient', [
      ['@', 'fresco', 8], ['nar', 'Les Ruines de la Mémoire. Des colonnes qui oublient leur forme, des murs où des visages s\'effacent à mesure qu\'on les regarde.'],
      ['plume', 'Chut. Ici, tout ce qu\'on dit est gravé… puis rongé.'], ['orso', 'Dame Orso, gardienne des lieux. Je n\'oublie rien. C\'est un défaut.'],
      ['dart', 'Elle a trois ans de retard sur mes anecdotes.'], ['orso', 'Quatre. Et tu as changé la fin à chaque fois.'],
      ['vag', 'J\'ai l\'impression d\'être déjà venu.'], ['orso', 'Tu l\'es. Une fois, il y a longtemps. Tu n\'as pas dit ton nom.', 'flash']
    ]),
    rm_j1: log('Page du vieux journal, jour 108', [['vag', 'Des visages sur les murs. Certains se ressemblent. L\'un d\'eux porte un pendentif fêlé.'], ['vag', 'Je n\'ose pas le regarder trop longtemps. Il s\'efface quand même.']]),
    rm_i1: talk('Plume et la poussière', [['@', 'dunes', 4], ['plume', 'Je classe les souvenirs. Les mauvais vont au fond.'], ['pip', 'Et si le fond est plein ?'], ['plume', 'Alors on s\'assoit dessus. Merci de poser la question.']]),
    rm_f1: fun('Le classement de Dart', [['@', 'fresco', 3], ['dart', 'J\'ai classé mes exploits par ordre alphabétique.'], ['pip', 'Il n\'y en a qu\'un.'], ['dart', 'Alors il est premier ET dernier. Efficace.'], ['nar', 'Plume rature discrètement la fiche.', 'shake']]),
    rm_m1: doc('Chronique du Grand Trio', [
      ['nar', '« Trois joueurs, trois Gardiens : la Mémoire, l\'Audace, la Mesure. Ils jouèrent une seule partie, et la rive tint mille ans. »'],
      ['nar', '« Un soir, l\'Audace posa une carte que la Mesure refusait. La Mémoire n\'a pas retenu sa main. »'],
      ['nar', '« Le Grand Trio se brisa. La Cendre se glissa dans la fissure. »', 'flash']]),
    rm_i2: talk('Orso et le nom', [['@', 'temple', 4], ['orso', 'Je connais ton nom. Je ne te le dirai pas avant que tu aies tout vu.'], ['vag', 'Pourquoi ?'], ['orso', 'Parce que tu as déjà fui une fois, avec la moitié de la vérité.']]),
    rm_m2: doc('Lettre sous une dalle (chemin secret)', [['nar', '« Si tu lis ceci, c\'est que tu as perdu la mémoire. C\'était le prix. »'], ['nar', '« J\'ai scellé la Couture avec mon propre nom. Ne le cherche pas. Sois meilleur que moi. »'], ['nar', 'Signé de ta main.', 'flash']]),
    rm_j2: log('Page du vieux journal, jour 111', [['vag', 'C\'est moi. C\'est ma main sur la carte qui a tout brisé.'], ['vag', 'Je n\'ai pas pu finir la phrase à voix haute. Dart me regardait.'], ['vag', 'Il n\'a rien dit. C\'était pire.']]),
    rm_pre: S('scene', 'La carte du soir', [
      ['@', 'temple', 20], ['nar', 'Au fond des ruines, une silhouette se lève, faite de souvenirs : un Vagabond sans visage, une carte brillante à la main.'],
      ['souv', 'Pose-la. La carte que tu as posée ce soir-là.', 'shake'], ['pip', 'Il est exactement comme toi !'],
      ['vag', 'Non. Il est comme moi à ce moment-là. Il ne sait pas encore ce qu\'il va casser.'], ['souv', 'Alors montre-moi que tu sais, maintenant.']
    ]),
    rm_end: S('scene', 'La Pierre de Mémoire', [
      ['@', 'stone', 4], ['nar', 'Le Souvenir s\'effondre en poussière claire. À sa place, une pierre ronde, tiède, couverte de petits visages.'],
      ['pip', 'Je suis resté, pour l\'instant. Mais cette fois, on se dit tout.'], ['vag', 'Tout. Même les trucs moches.'], ['pip', 'Surtout les trucs moches.'],
      ['@', 'night', 6], ['orso', 'Ton nom, un jour, je te le rendrai. Pas ce soir.']
    ]),
    rm_j3: log('Page du vieux journal, jour 114', [['vag', 'Seize pierres. La Mémoire est à moi, et elle est lourde.'], ['vag', 'Dart est parti vers le nord. Il a laissé son chapeau sur ma dalle. Exprès, je crois.']])
  });
  const c16 = [
    { id: 'rm_intro', kind: 'story', s: 'rm_intro', x: 50 },
    T({ id: 'rm1', x: 26, name: 'Le hall des visages', desc: 'Trio à trois : retiens qui pose quoi.', req: ['rm_intro'], need: 1, min: 8, diff: 2, rounds: [classic([bot('dart', E), bot('pip', E)], { meFirst: true })], seals: [6, 9, 'first'] }),
    tale('rm_j1', 78, 'rm1'),
    T({ id: 'rm2', x: 58, name: 'Les Traces de pierre', desc: 'Les Traces avec Dame Orso, qui n\'oublie rien.', req: ['rm1'], need: 1, min: 9, diff: 3, rounds: [memory([bot('orso', M), bot('pip', E)], 12)], seals: [6, 9, 'combo'] }),
    tale('rm_i1', 18, 'rm2'),
    T({ id: 'rm3', x: 74, name: 'La suite des noms', desc: 'Une suite de valeurs qui se suivent.', req: ['rm2'], need: 1, min: 9, diff: 3, then: ['rm_f1'], rounds: [suite([bot('plume', E), bot('dart', E)])], seals: [7, 11, 'extreme'] }),
    tale('rm_f1', 20, 'rm3'),
    Q({ id: 'rmq1', x: 22, name: 'Les fiches de Plume', desc: 'Les Traces à quatre.', req: ['rm3'], need: 1, min: 9, diff: 3, rounds: [memory([bot('plume', E), bot('pip', E), bot('dart', E)], 12)], seals: [6, 9, 'extreme'] }),
    T({ id: 'rm4', x: 46, name: 'Seul contre deux', desc: 'Toi seul contre deux gardiens des ruines.', req: ['rm3'], need: 1, min: 10, diff: 3, rounds: [solo([bot('orso', E), bot('plume', E)], [3, 4])], seals: [9, 14, 'first'] }),
    tale('rm_m1', 80, 'rm4'),
    T({ id: 'rm5', x: 26, name: 'Le Grand Mélange', desc: 'Trois règles à la suite : Trio, Surenchère, Traces. Gagnes-en 2.', req: ['rm4'], need: 2, min: 18, diff: 4, rounds: [classic([bot('dart', M), bot('pip', E)]), sur([bot('dart', E)], 12), memory([bot('pip', M), bot('dart', E)], 12)], seals: [7, 11, 'sweep'] }),
    Q({ id: 'rmq2', x: 80, name: 'La salle des échos', desc: 'Face à face : un seul trio.', req: ['rm4'], need: 2, min: 9, diff: 3, rounds: [single([bot('echo', E)], 8), single([bot('echo', M)], 8), single([bot('echo', M)], 8)], seals: [7, 7, 'sweep'] }),
    tale('rm_i2', 76, 'rm5'),
    T({ id: 'rm6', x: 52, name: 'Le miroir de pierre', desc: 'La Surenchère. 2 manches à gagner sur 3.', req: ['rm5'], need: 2, min: 18, diff: 4, rounds: [sur([bot('orso', E)], 12), sur([bot('plume', E)], 12), sur([bot('orso', M)], 12)], seals: [8, 24, 'coupe'] }),
    Q({ id: 'rmq3', x: 22, name: 'Les archives', desc: 'Quitte ou Cendre contre Plume.', req: ['rm6'], need: 1, min: 9, diff: 3, rounds: [stop([bot('plume', M), bot('pip', E)], 28)], seals: [14, 20, 'double'] }),
    T({ id: 'rm7', x: 28, name: 'Seul contre tous', desc: 'Trois gardiens contre toi. 2 trios te suffisent, il leur en faut 5.', req: ['rm6'], need: 1, min: 12, diff: 4, rounds: [solo([bot('orso', E), bot('plume', E), bot('echo', E)], [2, 5])], seals: [6, 9, 'first'] }),
    tale('rm_j2', 80, 'rm7'),
    T({ id: 'rm8', x: 62, name: 'Le couloir des regrets', desc: 'La Braise, puis le Trio. Gagnes-en 2.', req: ['rm7'], need: 2, min: 16, diff: 4, rounds: [braise([bot('orso', M), bot('pip', E)]), classic([bot('plume', M), bot('pip', E), bot('echo', E)], { ash: 1800 }), sur([bot('orso', M)], 12)], seals: [9, 13, 'sweep'] }),
    T({ id: 'rm9', x: 34, name: 'La dernière salle', desc: 'Trio à quatre, une carte du milieu cendrée.', req: ['rm8'], need: 1, min: 12, diff: 4, rounds: [classic([bot('orso', M), bot('plume', E), bot('pip', E)], { ash: 1500 })], seals: [8, 11, 'first'] }),
    tale('rm_m2', 18, 'rm3', { secret: true }),
    T({ id: 'rmboss', kind: 'boss', x: 50, name: 'Le Souvenir', desc: 'Ton propre souvenir. Trio, Surenchère, Traces de nuit. 2 manches à gagner sur 3.', req: ['rm9'], need: 2, min: 22, diff: 5, pre: 'rm_pre', after: ['rm_end', 'rm_j3'],
      rounds: [classic([bot('souv', M)], { meFirst: true }), sur([bot('souv', M)], 12), Object.assign(memory([bot('souv', H)], 12), { flash: 900, title: 'Les Traces du souvenir' })], seals: [9, 20, 'coupe'] })
  ];
  make('rm', {
    id: 16, name: 'Les Ruines de la Mémoire', stone: 'Pierre de Mémoire', theme: 'egypt', table: 'egypt', bossSeals: 12, secretSeals: 15, trialTk: 42, questTk: 70,
    context: 'Des ruines où chaque mur garde un souvenir et où chaque souvenir s\'efface. Ici, on apprend ce que le Vagabond a fait.',
    cendre: 'Palier « Emprise » : les règles se mélangent, et on joue parfois seul contre tous.'
  }, [
    ['rm1', 'fresco', [['orso', 'Le hall des visages. Retiens qui pose quoi : ça servira.'], ['dart', 'Je retiens surtout où est la sortie.']], [['orso', 'Tu as gardé les yeux ouverts. C\'est rare.']]],
    ['rm2', 'temple', [['orso', 'Les Traces. Tout est au milieu. Rien n\'est caché pour moi.'], ['pip', 'Alors on perd d\'avance !'], ['orso', 'Je jouerai moins bien. Presque.']], [['orso', 'J\'ai un peu triché sur ma mémoire. Je l\'ai coupée.']]],
    ['rm3', 'fresco', [['plume', 'Une suite : trois valeurs qui se suivent, comme des marches.'], ['dart', 'Comme un escalier de théâtre !']], [['plume', 'Bien monté. Descendre sera pire.']]],
    ['rmq1', 'dunes', [['plume', 'Mes fiches sont mélangées. Aide-moi à les retrouver.'], ['pip', 'Par ordre de quoi ?'], ['plume', 'D\'oubli.']], [['plume', 'Rangées. Je les reperdrai demain.']]],
    ['rm4', 'temple', [['orso', 'Seul contre deux. Ça te rappellera des choses.'], ['vag', 'Lesquelles ?'], ['orso', 'Exactement.']], [['orso', 'Tu t\'en sors seul. Ce n\'est pas une qualité, ici.']]],
    ['rm5', 'fresco', [['plume', 'Le Grand Mélange : une règle, puis une autre, puis encore une.'], ['dart', 'Le jeu a décidé de me détester.']], [['dart', 'Ça va. Tu joues bien, ces derniers temps. Presque trop bien.', 'shake'], ['nar', 'Dart pose son chapeau sur la dalle et s\'éloigne sans se retourner.', 'flash'], ['pip', 'Dart ? … Dart !']]],
    ['rmq2', 'dunes', [['echo', 'Je répète ce que tu dis, mais plus fort.'], ['pip', 'Fort !'], ['echo', 'FORT !']], [['echo', 'Je répète que tu as gagné. Gagné. Gagné.']]],
    ['rm6', 'fresco', [['orso', 'Le miroir de pierre te rend ce que tu poses. Avec les intérêts.'], ['pip', 'Les intérêts ?'], ['orso', 'Les braises.']], [['orso', 'Tu as su lâcher. Tu changes.']]],
    ['rmq3', 'temple', [['plume', 'Les archives. Sécurise tes points, ou retente le tout pour le tout.']], [['plume', 'Quitte ou Cendre, tu t\'en sors. Dans la vie, moins.']]],
    ['rm7', 'fresco', [['orso', 'Tout le monde contre toi. Comme au dernier soir.'], ['pip', 'Je suis avec lui.', 'flash'], ['orso', 'Pip, sur cette table, tu es de l\'autre côté. Pour le jeu.']], [['pip', 'Ça m\'a fait mal de te battre. Un peu. Beaucoup.']]],
    ['rm8', 'temple', [['plume', 'Le couloir des regrets. Ne t\'arrête pas pour les relire.'], ['pip', 'Trop tard, j\'en lis un.']], [['plume', 'Lequel ?'], ['pip', 'Le mien. Il est tout petit.']]],
    ['rm9', 'fresco', [['orso', 'Dernière salle. Après, il ne reste que toi.'], ['vag', 'C\'est ce que je crains.']], [['orso', 'Il t\'attend. Il ne mord pas. Il est plus cruel.']]]
  ], c16);
  A.next = 'Le Solstice d\'Hiver';

  /* ======================================================================= */
  /* Chapitre 17 : Le Solstice d'Hiver                                        */
  /* ======================================================================= */
  Object.assign(A.story, {
    sg_intro: S('scene', 'Une fête sans chaleur', [
      ['@', 'blizzard', 8], ['nar', 'Le Solstice d\'Hiver. Des lanternes dorées pendues dans la neige, un grand feu… qui ne chauffe personne.'],
      ['houla', 'Chaque année, on allume tout. Cette année, ça ne prend pas. La Cendre mange la chaleur.'], ['nilo', 'Il y a des beignets quand même. Froids.'],
      ['pip', 'Dart n\'est pas là.'], ['vag', 'Je sais.'], ['nar', 'Une silhouette dorée traverse la neige : un messager aux bottes de givre.', 'flash'],
      ['heraut', 'Peuple de l\'Entre-Rives. L\'Hiver-Roi vous salue. Il ne reviendra pas pour la danse.', 'shake']
    ]),
    sg_j1: log('Page du vieux journal, jour 118', [['vag', 'Il fait froid. Pas à cause de la neige.'], ['vag', 'Pip parle plus doucement qu\'avant. Je ne sais plus s\'il me pardonne.']]),
    sg_i1: talk('Mère Houla', [['@', 'icehall', 4], ['houla', 'Les fêtes se jouent à plusieurs. C\'est pour ça qu\'on les rate seul.'], ['vag', 'Je n\'y peux rien.'], ['houla', 'Si. Mais pas ce soir.']]),
    sg_f1: fun('Le beignet', [['@', 'icehall', 3], ['crouton', 'Un beignet, chevalier ?'], ['nilo', 'Il a l\'air d\'un palet.'], ['crouton', 'C\'est le cuisinier qui l\'a dit : « rond et lourd, comme la tradition ».'], ['nar', 'Le beignet roule jusqu\'au feu et ne brûle pas.', 'shake']]),
    sg_m1: doc('Annonce du Héraut', [['nar', '« Au nom de l\'Hiver-Roi : le Serment des Trois est rompu, l\'Entre-Rives est vacant. »'], ['nar', '« Chaque joueur n\'aura droit qu\'à une seule défaite. Les suivants ne seront pas comptés. »'], ['nar', '« Le Roi aime les parties courtes. »', 'flash']]),
    sg_i2: talk('Brasse et la tempête', [['@', 'peak', 4], ['brasse', 'Je suis capitaine d\'une mer, pas d\'un glaçon. Mais je tiens la barre.'], ['pip', 'Et si on perd ?'], ['brasse', 'Alors on perd debout.']]),
    sg_m2: doc('Dessin sur la glace (chemin secret)', [['nar', 'Quelqu\'un a gravé trois silhouettes dans la glace : un raton, un furet, un inconnu. La troisième est entourée.'], ['nar', 'Dessous, de la main de Dart : « Le chapeau, je le reprendrai. Plus tard. »', 'flash']]),
    sg_j2: log('Page du vieux journal, jour 121', [['vag', 'Gaspard m\'a fait un bonhomme de neige avec un pendentif fêlé. Je n\'ai pas su si c\'était un compliment.'], ['vag', 'Dart est là-bas, derrière la dernière lanterne. Il ne s\'approche pas. Il regarde.']]),
    sg_pre: S('scene', 'Le Héraut', [
      ['@', 'icehall', 20], ['heraut', 'Une seule défaite par joueur. Je ne suis pas cruel : je suis économe.', 'shake'], ['pip', 'Tu parles comme un comptable.'],
      ['heraut', 'Un comptable gagne toujours. Asseyez-vous.'], ['nar', 'Une porte de glace claque derrière vous. Dart est dans l\'ombre, à trois pas. Il ne dit rien.', 'flash']
    ]),
    sg_end: S('scene', 'La Pierre de Givre Doré', [
      ['@', 'stone', 4], ['nar', 'Le Héraut recule, une pierre dorée tombe dans la neige. Le feu, enfin, rougit.'],
      ['dart', 'J\'étais en retard. J\'ai pris le long chemin, il y avait un chapeau à remplacer.'], ['pip', 'Dart !'], ['dart', 'J\'ai reculé, jadis. Tu as brisé le Trio, sans le savoir. On a tous cassé quelque chose. Alors on rejoue.', 'flash'],
      ['vag', 'Merci.'], ['dart', 'Ne me remercie pas. Salue-moi, comme au théâtre.'], ['heraut', 'L\'Hiver-Roi attend. Mais il aime les retardataires.', 'shake']
    ]),
    sg_j3: log('Page du vieux journal, jour 124', [['vag', 'Dix-sept pierres. Dart est revenu et il a repris son chapeau.'], ['vag', 'Le Héraut a parlé d\'un roi et d\'un monde derrière la mer. Le Trio va devoir apprendre à jouer à six.']])
  });
  const c17 = [
    { id: 'sg_intro', kind: 'story', s: 'sg_intro', x: 50 },
    T({ id: 'sg1', x: 26, name: 'Autour du grand feu', desc: 'Trio à trois, pour se réchauffer.', req: ['sg_intro'], need: 1, min: 8, diff: 2, rounds: [classic([bot('houla', E), bot('nilo', E)], { meFirst: true })], seals: [6, 9, 'first'] }),
    tale('sg_j1', 78, 'sg1'),
    T({ id: 'sg2', x: 58, name: 'La Course des lanternes', desc: 'Nouvelle règle : il faut 4 trios.', req: ['sg1'], need: 1, min: 10, diff: 3, rounds: [course([bot('houla', E), bot('nilo', E)])], seals: [8, 14, 'first'] }),
    tale('sg_i1', 18, 'sg2'),
    T({ id: 'sg3', x: 74, name: 'Porter ensemble', desc: 'Le Relais : deux contre deux, avec Pip.', req: ['sg2'], need: 1, min: 10, diff: 3, then: ['sg_f1'], rounds: [relais([bot('pip', M), bot('crouton', E), bot('nilo', E)])], seals: [8, 12, 'relais'] }),
    tale('sg_f1', 20, 'sg3'),
    Q({ id: 'sgq1', x: 22, name: 'Les beignets froids', desc: 'Les Traces avec Sir Croûton.', req: ['sg3'], need: 1, min: 9, diff: 3, rounds: [memory([bot('crouton', E), bot('nilo', E)], 12)], seals: [6, 9, 'extreme'] }),
    T({ id: 'sg4', x: 46, name: 'Le pont de givre', desc: 'La Braise à trois : ne la garde pas.', req: ['sg3'], need: 1, min: 10, diff: 3, rounds: [braise([bot('brasse', M), bot('nilo', E)])], seals: [9, 13, 'passe'] }),
    tale('sg_m1', 80, 'sg4'),
    T({ id: 'sg5', x: 26, name: 'Trois contre trois', desc: 'Le Relais à six : ton camp contre le camp du Héraut.', req: ['sg4'], need: 1, min: 13, diff: 4, rounds: [relais([bot('pip', M), bot('crouton', E), bot('brasse', E), bot('nilo', E), bot('houla', E)])], seals: [8, 14, 'relais'] }),
    Q({ id: 'sgq2', x: 80, name: 'Le duel de Brasse', desc: 'Face à face : un seul trio.', req: ['sg4'], need: 2, min: 9, diff: 3, rounds: [single([bot('brasse', E)], 8), single([bot('brasse', M)], 8), single([bot('brasse', M)], 8)], seals: [7, 7, 'sweep'] }),
    tale('sg_i2', 76, 'sg5'),
    T({ id: 'sg6', x: 52, name: 'La grande tablée', desc: 'La Course aux trios à quatre. 2 manches à gagner sur 3.', req: ['sg5'], need: 2, min: 18, diff: 4, rounds: [course([bot('houla', E), bot('brasse', E), bot('nilo', E)]), course([bot('brasse', M), bot('crouton', E), bot('houla', E)]), course([bot('houla', M), bot('brasse', E), bot('pip', E)])], seals: [8, 14, 'combo'] }),
    Q({ id: 'sgq3', x: 22, name: 'Les flocons comptés', desc: 'Le Sablier : des trios contre la montre.', req: ['sg6'], need: 1, min: 9, diff: 3, rounds: [sablier([bot('nilo', E), bot('crouton', E)], 2, 11, 25)], seals: [8, 9, 'first'] }),
    T({ id: 'sg7', x: 28, name: 'Le dernier traîneau', desc: 'Quitte ou Cendre, la Braise, puis le Relais. Gagnes-en 2.', req: ['sg6'], need: 2, min: 20, diff: 4, rounds: [stop([bot('brasse', M)], 28), braise([bot('brasse', M), bot('pip', E)]), relais([bot('pip', M), bot('crouton', M), bot('brasse', E)])], seals: [9, 20, 'sweep'] }),
    tale('sg_j2', 80, 'sg7'),
    T({ id: 'sg8', x: 62, name: 'Les ombres du bal', desc: 'Trio à quatre : une carte du milieu cendrée.', req: ['sg7'], need: 1, min: 12, diff: 4, rounds: [classic([bot('houla', M), bot('brasse', M), bot('nilo', E)], { ash: 1700 })], seals: [8, 11, 'first'] }),
    T({ id: 'sg9', x: 34, name: 'Le chemin des lanternes', desc: 'Le Relais, une dernière fois, puis la porte du Héraut.', req: ['sg8'], need: 1, min: 12, diff: 4, rounds: [relais([bot('pip', M), bot('brasse', M), bot('crouton', E)])], seals: [8, 12, 'relais'] }),
    tale('sg_m2', 18, 'sg3', { secret: true }),
    T({ id: 'sgboss', kind: 'boss', x: 50, name: 'Le Héraut de l\'Hiver-Roi', desc: 'Il n\'aime pas les longues parties. Trio, Quitte ou Cendre, Relais. 2 manches à gagner sur 3.', req: ['sg9'], need: 2, min: 22, diff: 5, pre: 'sg_pre', after: ['sg_end', 'sg_j3'],
      rounds: [classic([bot('heraut', M), bot('houla', E), bot('pip', E)], { meFirst: true }), stop([bot('heraut', M)], 28), relais([bot('pip', M), bot('heraut', M), bot('crouton', E)])], seals: [9, 20, 'sweep'] })
  ];
  make('sg', {
    id: 17, name: 'Le Solstice d\'Hiver', stone: 'Pierre de Givre Doré', theme: 'ski', table: 'xmas', bossSeals: 12, secretSeals: 15, trialTk: 44, questTk: 72,
    context: 'La fête de la nuit la plus longue, sans chaleur. Les compagnons reviennent un à un, chacun avec sa raison, et un Héraut annonce l\'Hiver-Roi.',
    cendre: 'La Cendre prend la chaleur. Palier « Marée » : on joue en équipe, et les défaites comptent double face au Héraut.'
  }, [
    ['sg1', 'icehall', [['houla', 'Assieds-toi près du feu. Il ne chauffe pas, mais il éclaire.'], ['nilo', 'Moi, je joue pour me réchauffer les mains.']], [['houla', 'Tes mains tremblent encore. Les miennes aussi.']]],
    ['sg2', 'peak', [['houla', 'Quatre trios avant que les lanternes ne s\'éteignent. La Course des lanternes.'], ['nilo', 'Elles s\'éteignent vite.']], [['nilo', 'Elles sont toutes rallumées ! Presque !']]],
    ['sg3', 'icehall', [['pip', 'Le Relais : on se passe la main, comme on se passe le froid.'], ['crouton', 'Tu parles bien, furet.']], [['pip', 'Quand on porte à deux, ça pèse moins.']]],
    ['sgq1', 'icehall', [['crouton', 'Des beignets partout ! Je ne sais plus lequel est lequel.'], ['nilo', 'Ils sont tous froids. Donc égaux.']], [['crouton', 'J\'ai reconnu le mien : il est plus rond.']]],
    ['sg4', 'blizzard', [['brasse', 'Le pont de givre craque. La Braise passe : ne la garde pas.']], [['brasse', 'Tu as fait vite. Ça m\'a rassuré.']]],
    ['sg5', 'icehall', [['brasse', 'Trois contre trois. Pour la première fois, il y a six chaises.'], ['pip', 'Il n\'y en avait que trois, avant.']], [['pip', 'Six chaises, six cœurs. Ça chauffe un peu.']]],
    ['sgq2', 'peak', [['brasse', 'Duel d\'honneur. Un seul trio, et pas un mot après.']], [['brasse', 'Pas un mot. Si ce n\'est « bravo ».']]],
    ['sg6', 'icehall', [['houla', 'La grande tablée. Tout le monde veut gagner, personne ne veut perdre : le signe d\'un bon jeu.']], [['houla', 'La tablée a ri. C\'est nouveau, ici.']]],
    ['sgq3', 'peak', [['nilo', 'Le Sablier : les flocons tombent pour de vrai.'], ['crouton', 'On a un trio à faire avant le dernier.']], [['nilo', 'Il en restait un, dans mon col !']]],
    ['sg7', 'blizzard', [['brasse', 'Le dernier traîneau. Trois épreuves, il t\'en faut deux.'], ['vag', 'Une marche à la fois.']], [['brasse', 'On a de l\'avance. Ne la perdons pas en la racontant.']]],
    ['sg8', 'night', [['houla', 'Le bal des ombres. La Cendre y danse en cachette.'], ['nilo', 'Elle danse mal.']], [['houla', 'Elle a une carte de moins. Merci.']]],
    ['sg9', 'icehall', [['brasse', 'Le chemin des lanternes mène à la porte du Héraut. Un dernier effort, ensemble.']], [['pip', 'Il y a quelqu\'un derrière la porte. Un raton, je crois.']]]
  ], c17);
  A.next = 'Le Brainrot Express (hors-série)';

  /* ======================================================================= */
  /* Hors-série 3 : Le Brainrot Express                                       */
  /* ======================================================================= */
  
  Object.assign(A.story, {
    br_intro: S('scene', 'Le train qui parle tout seul', [
      ['@', 'feed', 0], ['nar', 'HORS-SÉRIE 3. En plein Solstice, un rectangle de verre sonne dans la poche de Pip. Un rail de lumière traverse la neige.'],
      ['pip', 'Il vibre. Il fait « bzz ». Encore.'], ['dart', 'Je l\'ai dit : provoquons-le en duel.'],
      ['@', 'portal', 0], ['rizzard', 'Salut les poteaux ! Rizzard, charmeur officiel du Brainrot Express. Je finis jamais mes phrases, je suis en train de… bref.', 'flash'],
      ['npc', 'Bonjour voyageur. Bonjour voyageur. Bonjour voyageur.'], ['vag', 'Elle bloque ?'], ['rizzard', 'C\'est Denise. Elle est PNJ. C\'est son métier.'],
      ['@', 'glitch', 0], ['skibi', 'Le Express ne s\'arrête que si un voyageur gagne plus de points d\'aura que moi. Et mon aura est… énorme.', 'shake']
    ]),
    br_j1: log('Page du vieux journal, hors-série', [['vag', 'Les wagons parlent par morceaux. Je comprends une phrase sur trois et ça me suffit.'], ['vag', 'Dart a déjà un surnom. Il refuse de dire lequel.']]),
    br_f1: fun('La règle du « sus »', [['@', 'club', 3], ['rizzard', 'Règle d\'or : celui qui dit « sus » perd son tour.'], ['dart', 'Je trouve ça très sus.'], ['rizzard', 'Perdu.'], ['dart', 'Mais c\'est un piège !'], ['npc', 'Bonjour voyageur.']]),
    br_f2: fun('La taxe de Fanum', [['@', 'glitch', 3], ['fanum', 'Taxe de goûter : un biscuit par passager. C\'est le règlement.'], ['pip', 'Quel règlement ?'], ['fanum', 'Le mien. Il est très récent.'], ['nar', 'Pip cache sa dernière noisette dans sa moustache.', 'shake']]),
    br_m2: doc('Ticket oublié (chemin secret)', [['nar', '« Voiture 7, place 7, aller simple pour nulle part. »'], ['nar', 'Au dos, quelqu\'un a écrit : « Si vous lisez ceci, descendez à la prochaine. Ou ne descendez pas. C\'est le Brainrot. »', 'flash']]),
    br_i1: talk('Sigma Gérard', [['@', 'club', 4], ['sigma', 'Je joue seul. Je dors seul. Je mange seul. Ça me fait une aura énorme.'], ['pip', 'Il est assis à ma table.'], ['sigma', 'Cette table est la mienne. Elle ne le sait pas encore.']]),
    br_m1: doc('Règlement du Brainrot Express', [['nar', '« Article 1 : les phrases s\'arrêtent quand on veut. »'], ['nar', '« Article 2 : celui qui comprend tout a perdu. »'], ['nar', '« Article 3 : l\'aura se gagne en jouant, jamais en l\'annonçant. »']]),
    br_j2: log('Page du vieux journal, hors-série', [['vag', 'Je crois que j\'ai gagné une aura. Je ne sais pas ce que c\'est, mais elle brille.'], ['vag', 'Denise m\'a dit « bonne chance ». C\'est la première fois qu\'elle change de phrase.']]),
    br_pre: S('scene', 'Le Grand Skibi', [
      ['@', 'glitch', 20], ['skibi', 'Voyageurs ! L\'Express va trop vite pour votre cerveau. Moi non plus, je ne comprends pas.', 'shake'], ['rizzard', 'Patron, on a du public.'],
      ['skibi', 'Alors on joue. Pas d\'argent, pas de gloire : de l\'aura.'], ['dart', 'Et si on perd ?'], ['skibi', 'On redémarre le train. Il adore ça.']
    ]),
    br_end: S('scene', 'Le Badge d\'Aura', [
      ['@', 'stone', 4], ['nar', 'Le Grand Skibi s\'assoit, vaincu et ravi. Un petit badge doré tombe dans la paume du Vagabond.'],
      ['skibi', 'Ton aura est… correcte. Prends ça : tu pourras dire que t\'étais là.'], ['rizzard', 'On se revoit dans le prochain wagon, je finis ma ph—'],
      ['@', 'portal', 4], ['nar', 'Le rail de lumière s\'efface dans la neige du Solstice.', 'flash'], ['pip', 'On est de retour ? J\'avais pas fini mon sandwich.']
    ]),
    br_j3: log('Page du vieux journal, retour', [['vag', 'Tout à l\'heure, j\'ai ri. Franchement ri. Ça faisait longtemps.'], ['vag', 'Le Trio m\'a manqué. Et la neige sent le biscuit.']])
  });
  const c65 = [
    { id: 'br_intro', kind: 'story', s: 'br_intro', x: 50 },
    T({ id: 'br1', x: 26, name: 'Le Rizz', desc: 'Un trio de 11 ou de 12 gagne tout de suite. Sinon, premier à 2 trios.', req: ['br_intro'], need: 1, min: 6, diff: 2, rounds: [goal('Le Rizz', [bot('rizzard', E)], [11, 12], { meFirst: true })], seals: [8, 12, 'high'] }),
    tale('br_j1', 78, 'br1'),
    T({ id: 'br2', x: 58, name: 'L\'Ohio', desc: 'Le trio de 7 est empoisonné : évite-le.', req: ['br1'], need: 1, min: 8, diff: 3, then: ['br_f1'], rounds: [poison([bot('rizzard', E), bot('sigma', E)], 7)], seals: [6, 10, 'nopoison'] }),
    tale('br_f1', 18, 'br2'),
    T({ id: 'br3', x: 74, name: 'La taxe de Fanum', desc: 'Le Plafond : approche le nombre sans le dépasser.', req: ['br2'], need: 1, min: 9, diff: 3, then: ['br_f2'], rounds: [cap([bot('fanum', E), bot('npc', E)], 5)], seals: [3, 14, 'exact'] }),
    tale('br_f2', 20, 'br3'),
    Q({ id: 'brq1', x: 22, name: 'Denise répète', desc: 'Les Traces avec Denise, qui oublie tout.', req: ['br3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('npc', N), bot('rizzard', E)], 10)], seals: [6, 9, 'extreme'] }),
    T({ id: 'br4', x: 46, name: 'Le Mewing', desc: 'Le Sablier : des trios contre la montre, sans parler.', req: ['br3'], need: 1, min: 8, diff: 3, rounds: [sablier([bot('sigma', E)], 2, 11, 25)], seals: [8, 9, 'first'] }),
    tale('br_i1', 80, 'br4'),
    T({ id: 'br5', x: 26, name: 'Le Sigma', desc: 'Un seul trio, et tout seul. Pas de pitié.', req: ['br4'], need: 1, min: 9, diff: 3, rounds: [single([bot('sigma', E), bot('rizzard', E)], 8)], seals: [7, 7, 'sweep'] }),
    Q({ id: 'brq2', x: 80, name: 'Les chaises du wagon', desc: 'Le Trio à quatre, pour se disputer une chaise.', req: ['br4'], need: 1, min: 10, diff: 3, rounds: [classic([bot('sigma', E), bot('npc', E), bot('fanum', E)])], seals: [8, 11, 'combo'] }),
    tale('br_m1', 76, 'br5'),
    T({ id: 'br6', x: 52, name: 'La suite sans fin', desc: 'Une suite de valeurs qui se suivent. 2 manches à gagner sur 3.', req: ['br5'], need: 2, min: 14, diff: 4, rounds: [suite([bot('rizzard', E)]), suite([bot('sigma', E)]), suite([bot('fanum', M)])], seals: [7, 11, 'extreme'] }),
    T({ id: 'br7', x: 28, name: 'Le wagon-bar', desc: 'Le Rizz, l\'Ohio, puis le Plafond. Gagnes-en 2.', req: ['br6'], need: 2, min: 16, diff: 4, rounds: [goal('Le Rizz', [bot('rizzard', M), bot('sigma', E)], [11, 12]), poison([bot('fanum', M), bot('npc', E)], 7), cap([bot('sigma', M), bot('rizzard', E)], 5)], seals: [8, 12, 'sweep'] }),
    tale('br_j2', 80, 'br7'),
    T({ id: 'br8', x: 62, name: 'Le tunnel des mèmes', desc: 'Trio à quatre : une carte du milieu cendrée.', req: ['br7'], need: 1, min: 11, diff: 4, rounds: [classic([bot('fanum', M), bot('sigma', M), bot('rizzard', E)], { ash: 1700 })], seals: [8, 11, 'first'] }),
    tale('br_m2', 18, 'br3', { secret: true }),
    T({ id: 'brboss', kind: 'boss', x: 50, name: 'Le Grand Skibi', desc: 'Le Rizz, le Plafond, puis le Trio. 2 manches à gagner sur 3.', req: ['br8'], need: 2, min: 20, diff: 5, pre: 'br_pre', after: ['br_end', 'br_j3'],
      rounds: [goal('Le Rizz', [bot('skibi', M)], [11, 12], { meFirst: true }), cap([bot('skibi', M), bot('rizzard', E)], 6), classic([bot('skibi', M), bot('sigma', E), bot('rizzard', E)])], seals: [8, 12, 'high'] })
  ];
  make('br', {
    id: 65, label: 'Hors-série 3', name: 'Le Brainrot Express', stone: 'Badge d\'Aura', theme: 'feed', table: 'neon', bossSeals: 0, secretSeals: 0, trialTk: 24, questTk: 24, bossPrize: { tk: 60, xp: 70 },
    context: 'Un hors-série drôle : un train de verre où tout le monde parle par morceaux et mesure sa valeur en « aura ».',
    cendre: 'Aucune Cendre ici. Seulement du bruit.'
  }, [
    ['br1', 'portal', [['rizzard', 'Le Rizz : le trio de 11 ou de 12 gagne tout de suite. Sinon c\'est… tu vois quoi.'], ['pip', 'Non.']], [['rizzard', 'T\'as du rizz. J\'ai pas les mots, mais je les cherche.']]],
    ['br2', 'club', [['sigma', 'L\'Ohio : le 7 est maudit. Ne le pose pas.'], ['dart', 'Pourquoi 7 ?'], ['sigma', 'Parce que c\'est Ohio.']], [['dart', 'Je n\'ai toujours rien compris. Mais j\'ai gagné.']]],
    ['br3', 'glitch', [['fanum', 'La taxe de Fanum : avance sans dépasser. Chaque point en trop me revient.']], [['fanum', 'Aucune taxe. Quelle tristesse.']]],
    ['brq1', 'club', [['npc', 'Bonjour voyageur. Aide-moi à retrouver mes cartes. Bonjour voyageur.']], [['npc', 'Merci. Au revoir. Merci. Au revoir.']]],
    ['br4', 'portal', [['sigma', 'Le Mewing : on ne parle pas pendant le Sablier. Si tu parles, ton aura baisse.'], ['dart', 'Je peux chuchoter ?'], ['sigma', 'Non.']], [['sigma', 'Pas un mot. Respect.']]],
    ['br5', 'glitch', [['sigma', 'Le Sigma : tout seul, un seul trio.'], ['vag', 'Je suis seul.'], ['sigma', 'C\'est le but.']], [['sigma', 'Tu as réussi seul. Je ne dirai rien.']]],
    ['brq2', 'club', [['fanum', 'Trois chaises pour quatre. Tu connais la règle.'], ['pip', 'Laquelle ?'], ['fanum', 'Celle que j\'invente.']], [['fanum', 'Tu as pris ma chaise. Je te la taxe.']]],
    ['br6', 'portal', [['rizzard', 'La suite sans fin : on continue tant qu\'on gagne. Et c\'est… voilà.']], [['rizzard', 'Elle a une fin, en fait. Ça m\'a choqué.']]],
    ['br7', 'club', [['sigma', 'Le wagon-bar. Trois jeux, gagnes-en deux. Le reste est du bruit.']], [['sigma', 'Tu as gagné. Mon aura a un peu pâli.']]],
    ['br8', 'glitch', [['fanum', 'Le tunnel des mèmes. Les cartes y ont des visages. N\'en regarde pas trop.'], ['pip', 'Il y en a une qui me fait un clin d\'œil.']], [['fanum', 'La sortie. Enfin. Je n\'ai rien taxé : je suis en deuil.']]]
  ], c65);

  /* ======================================================================= */
  /* Chapitre 18 : Le Réveil des Bourgeons                                    */
  /* ======================================================================= */
  Object.assign(A.story, {
    au_intro: S('scene', 'Les premières pousses', [
      ['@', 'dawn', 10], ['nar', 'Le Réveil des Bourgeons. Au bord du Solstice, des pousses grises percent la neige. Quand le soleil les touche, elles verdissent.'],
      ['pip', 'Ça marche ! Regarde, elle devient verte !'], ['dart', 'Trois minutes de vert, c\'est déjà une victoire.'],
      ['vag', 'Il faut reconstruire. Pas seulement les pierres : les liens.'], ['houla', 'Alors on va chercher tout le monde. Un par un.'],
      ['@', 'forest', 6], ['mimosa', 'On a entendu dire qu\'un Vagabond refaisait un Trio. On vient voir si c\'est vrai.', 'flash']
    ]),
    au_j1: log('Page du vieux journal, jour 126', [['vag', 'Les gens arrivent. Ils posent leurs sacs, ils me regardent, ils ne disent pas non.'], ['vag', 'C\'est tout ce que je demande, pour l\'instant.']]),
    au_i1: talk('Mimosa', [['@', 'day', 4], ['mimosa', 'Je suis championne au sang-froid. Tu veux un tournoi ? Je viens.'], ['pip', 'Elle est calme.'], ['mimosa', 'C\'est ce qu\'on dit avant de perdre ses nerfs.']]),
    au_f1: fun('Roxane et le concours', [['@', 'day', 3], ['roxane', 'Je suis la meilleure joueuse de la rive. Je l\'ai dit trois fois. Tu peux le répéter ?'], ['dart', 'Non.'], ['roxane', 'Je le dirai donc moi-même. Quatre fois.']]),
    au_m1: doc('Lettre d\'un réfugié', [['nar', '« Nous venons de Varkhane. Là-bas, on mise tout et on ne se rend jamais. »'], ['nar', '« La Régence arrive, avec des cartes qui ne sont pas les vôtres. »'], ['nar', '« Gardez les vôtres. Elles tiennent plus que vous ne croyez. »', 'flash']]),
    au_i2: talk('Les frères Latch', [['@', 'marches', 4], ['latch1', 'On joue en duo. Toujours.'], ['latch2', 'Même quand on est fâchés.'], ['latch1', 'Surtout quand on est fâchés.']]),
    au_m2: doc('Carte de l\'Ailleurs (chemin secret)', [['nar', 'Une carte déchirée, tracée par un réfugié : trois continents, trois couleurs. Une flèche noire pointe vers l\'Entre-Rives.'], ['nar', 'Au dos : « Ils ne veulent pas les pierres. Ils veulent la fissure. »', 'flash']]),
    au_j2: log('Page du vieux journal, jour 130', [['vag', 'Brasier a laissé un mot sur la dernière pousse : « Viens, si tu n\'as pas peur de perdre. »'], ['vag', 'J\'ai peur. J\'y vais quand même. C\'est peut-être ça, la Mesure.']]),
    au_pre: S('scene', 'Brasier', [
      ['@', 'night', 20], ['brasier', 'Les pousses, c\'est joli. Les braises, c\'est utile. Je ne veux pas qu\'on perde ce qu\'on gagne.', 'shake'], ['pip', 'Tu as peur de quoi ?'],
      ['brasier', 'De perdre ce que j\'ai bâti. Comme toi, avec le Grand Trio.'], ['vag', 'On peut en parler. Après la partie.'], ['brasier', 'Après. Si tu me bats.']
    ]),
    au_end: S('scene', 'La Pierre d\'Aube', [
      ['@', 'stone', 4], ['nar', 'Brasier s\'incline, les mains tremblantes. Une pierre rose et or roule dans les pousses.'],
      ['brasier', 'J\'avais peur de tout perdre. J\'ai perdu une partie. Et c\'est tenable.'], ['mimosa', 'Je te le disais : le sang-froid, c\'est de la pratique.'],
      ['@', 'dawn', 8], ['nar', 'Les pousses verdissent d\'un coup, sur toute la plaine.', 'flash'], ['dart', 'Dix-huit pierres. Il en reste deux. Et une Régente.']
    ]),
    au_j3: log('Page du vieux journal, jour 133', [['vag', 'Dix-huit pierres. Il y a du monde autour du feu, ce soir.'], ['vag', 'Plus personne n\'a l\'air de se demander si je mérite d\'être là. Ça me suffit.']])
  });
  const c18 = [
    { id: 'au_intro', kind: 'story', s: 'au_intro', x: 50 },
    T({ id: 'au1', x: 26, name: 'Les premières pousses', desc: 'Trio à trois, sous le soleil.', req: ['au_intro'], need: 1, min: 8, diff: 2, rounds: [classic([bot('mimosa', E), bot('pip', E)], { meFirst: true })], seals: [6, 9, 'first'] }),
    tale('au_j1', 78, 'au1'),
    T({ id: 'au2', x: 58, name: 'Le concours de Roxane', desc: 'La Surenchère à trois.', req: ['au1'], need: 1, min: 10, diff: 3, then: ['au_f1'], rounds: [sur([bot('roxane', E), bot('mimosa', E)], 12, { head: 3 })], seals: [3, 14, 'coupe'] }),
    tale('au_i1', 18, 'au2'),
    T({ id: 'au3', x: 74, name: 'Le duo des Latch', desc: 'Le Relais en duo avec Mimosa.', req: ['au2'], need: 1, min: 10, diff: 3, rounds: [relais([bot('mimosa', M), bot('latch1', E), bot('latch2', E)])], seals: [8, 12, 'relais'] }),
    tale('au_f1', 20, 'au3'),
    Q({ id: 'auq1', x: 22, name: 'Les graines de Zébulon', desc: 'Les Traces avec Zébulon.', req: ['au3'], need: 1, min: 9, diff: 3, rounds: [memory([bot('zeb', E), bot('nilo', E)], 12)], seals: [6, 9, 'extreme'] }),
    T({ id: 'au4', x: 46, name: 'Le premier tournoi', desc: 'Un tournoi à cinq : 2 manches à gagner sur 3.', req: ['au3'], need: 2, min: 20, diff: 4, rounds: [0, 1, 2].map(() => classic([bot('mimosa', E), bot('roxane', E), bot('latch1', E), bot('zeb', E)])), seals: [8, 11, 'first'] }),
    tale('au_m1', 80, 'au4'),
    T({ id: 'au5', x: 26, name: 'La Course aux bourgeons', desc: 'La Course aux trios : 4 trios à faire.', req: ['au4'], need: 1, min: 10, diff: 3, rounds: [course([bot('roxane', M), bot('mimosa', E), bot('zeb', E)])], seals: [8, 14, 'combo'] }),
    Q({ id: 'auq2', x: 80, name: 'Le duel de Mimosa', desc: 'Face à face : un seul trio.', req: ['au4'], need: 2, min: 9, diff: 3, rounds: [single([bot('mimosa', E)], 8), single([bot('mimosa', M)], 8), single([bot('mimosa', M)], 8)], seals: [7, 7, 'sweep'] }),
    tale('au_i2', 76, 'au5'),
    T({ id: 'au6', x: 52, name: 'Le grand tournoi', desc: 'Six joueurs à table. 2 manches à gagner sur 3.', req: ['au5'], need: 2, min: 24, diff: 4, rounds: [0, 1, 2].map(() => classic([bot('mimosa', M), bot('roxane', M), bot('latch1', E), bot('latch2', E), bot('zeb', E)])), seals: [10, 13, 'sweep'] }),
    Q({ id: 'auq3', x: 22, name: 'Les pousses cendrées', desc: 'La Braise à trois.', req: ['au6'], need: 1, min: 10, diff: 3, rounds: [braise([bot('roxane', M), bot('nilo', E)])], seals: [9, 13, 'passe'] }),
    T({ id: 'au7', x: 28, name: 'La prairie en fête', desc: 'Quitte ou Cendre, la Surenchère, puis le Relais. Gagnes-en 2.', req: ['au6'], need: 2, min: 22, diff: 4, rounds: [stop([bot('mimosa', M), bot('roxane', E)], 28), sur([bot('roxane', M)], 12), relais([bot('mimosa', M), bot('latch1', M), bot('zeb', E)])], seals: [9, 20, 'sweep'] }),
    tale('au_j2', 80, 'au7'),
    T({ id: 'au8', x: 62, name: 'Les réfugiés', desc: 'Seul contre trois : les nouveaux venus testent ton sérieux.', req: ['au7'], need: 1, min: 12, diff: 4, rounds: [solo([bot('mimosa', M), bot('roxane', E), bot('latch1', E)], [2, 5])], seals: [6, 9, 'first'] }),
    T({ id: 'au9', x: 34, name: 'Le chemin vers Brasier', desc: 'Trio à quatre, une carte cendrée.', req: ['au8'], need: 1, min: 12, diff: 4, rounds: [classic([bot('mimosa', M), bot('roxane', M), bot('latch1', E)], { ash: 1500 })], seals: [8, 11, 'first'] }),
    tale('au_m2', 18, 'au3', { secret: true }),
    T({ id: 'auboss', kind: 'boss', x: 50, name: 'Brasier', desc: 'Il a peur de tout perdre. La Braise, la Surenchère, Quitte ou Cendre. 2 manches à gagner sur 3.', req: ['au9'], need: 2, min: 22, diff: 5, pre: 'au_pre', after: ['au_end', 'au_j3'],
      rounds: [braise([bot('brasier', M), bot('pip', E)]), sur([bot('brasier', H)], 12, { meFirst: true }), stop([bot('brasier', M)], 30)], seals: [9, 20, 'coupe'] })
  ];
  make('au', {
    id: 18, name: 'Le Réveil des Bourgeons', stone: 'Pierre d\'Aube', theme: 'jungle', table: 'easter', bossSeals: 12, secretSeals: 15, trialTk: 46, questTk: 74,
    context: 'La neige recule, les pousses reverdissent. Il faut reconstruire : rallier les alliés, jouer un grand tournoi, et affronter Brasier, qui a peur de tout perdre.',
    cendre: 'Les pousses grises reverdissent quand on joue juste. Palier « Marée » : tournois à six et effets combinés.'
  }, [
    ['au1', 'dawn', [['mimosa', 'On commence léger : un Trio, trois joueurs, pas de pression.'], ['pip', 'Je suis déjà pressé.']], [['mimosa', 'Tu joues calmement. J\'aime ça.']]],
    ['au2', 'day', [['roxane', 'La Surenchère : plus fort ou tu encaisses. Je gagne toujours.'], ['dart', 'Tu l\'as dit quatre fois.']], [['roxane', 'Je n\'ai pas encore perdu. J\'ai simplement fini deuxième.']]],
    ['au3', 'marches', [['latch1', 'Le Relais. On se passe la main.'], ['latch2', 'On se la passe de force.']], [['latch1', 'Ça a marché. Pour une fois, on est d\'accord.']]],
    ['auq1', 'forest', [['zeb', 'Des graines rares, mélangées par le vent. Aide-moi à les retrouver !']], [['zeb', 'Cent pour cent retrouvées ! Quatre-vingt-dix. Disons quatre-vingts.']]],
    ['au4', 'day', [['mimosa', 'Le premier tournoi à cinq : le vainqueur reçoit un bouquet.'], ['roxane', 'C\'est moi, le bouquet.']], [['mimosa', 'Le bouquet est à toi. Et il sent le thym.']]],
    ['au5', 'forest', [['roxane', 'La Course aux bourgeons : quatre trios, comme quatre saisons.']], [['roxane', 'Je pensais que tu étais lent. Je me suis trompée de saison.']]],
    ['auq2', 'dawn', [['mimosa', 'Duel d\'honneur. Un seul trio, pas de commentaire.']], [['mimosa', 'Aucun commentaire. Si ce n\'est : bien joué.']]],
    ['au6', 'marches', [['latch1', 'Le grand tournoi. Six à table. Ça fait du monde.'], ['pip', 'Ça fait du bruit.']], [['latch2', 'On t\'a laissé gagner. Non. On a essayé.']]],
    ['auq3', 'night', [['roxane', 'La Braise passe. Il faut la refiler avant qu\'elle explose.']], [['roxane', 'Je n\'ai pas explosé. Pas cette fois.']]],
    ['au7', 'day', [['mimosa', 'La prairie en fête. Gagne deux jeux sur trois, et on danse.'], ['dart', 'Je danse déjà dans ma tête.']], [['dart', 'Je danse. Pas un mot sur le pas.']]],
    ['au8', 'forest', [['mimosa', 'Les réfugiés veulent voir si tu tiens la route. Seul contre trois.'], ['vag', 'Je suis habitué.']], [['mimosa', 'Ils sont rassurés. Moi aussi, un peu.']]],
    ['au9', 'night', [['dart', 'Le chemin vers Brasier. La cendre revient ici, plus fine.'], ['pip', 'Elle sent la peur.']], [['dart', 'Entre. Je reste derrière toi. Cette fois, je ne bouge pas.']]]
  ], c18);
  A.next = 'La Citadelle des Liens';

  /* ---------- musiques (composées par le code) ---------- */
  (function () {
    const Mu = window.TPMusic; if (!Mu || !Mu.compose) return;
    const C = (k, o, sig) => Mu.compose('av_' + k, o, sig);
    const o = (bpm, key, sc, A1, B1, lead, comp, bass, k, s, h, bl, cp, mA, mB, more) => Object.assign({ bpm, key, sc, A: A1, B: B1, lead, comp, bass, k, s, h, bl, cp, mA, mB }, more || {});
    C('map16', o(74, 48, 'dor', [0, 5, 3, 4], [2, 6, 5, 0], 'celesta', 'strings', 'sub', 'x...............', '................', '..a.......a.....', 'r.......5.......', 'x.......x.......',
      ['4---7---9-------', '5---8---a-------', '6---9---b-------', '7---5---4-------'], ['9---b---e-------', 'a---c---f-------', 'b---e---g-------', '9---7---4-------'], { rev: .6, dly: .35 }));
    C('jeu16', o(108, 48, 'dor', [0, 5, 6, 4], [3, 6, 5, 4], 'pluck', 'strings', 'sub', 'x...x..xx...x...', '....s.......s..s', 'a.aaa.a.aaa.a.aa', 'r.r.r.5.r.r.o.5.', 'x..x..x.x..x..x.',
      ['4.4.7.9.b.9.7...', '5.5.8.a.c.a.8...', '6.6.9.b.d.b.9...', '4.3.4.6.8-------'], ['7.7.a.b.7.......', 'c.c.f.g.c.......', 'd.d.g.h.d.......', 'b.a.8.6.4-------']));
    C('map17', o(70, 53, 'lyd', [0, 1, 5, 4], [3, 0, 1, 4], 'bell', 'celesta', 'sub', 'x...............', '................', '....a.......a...', 'r.......5.......', 'x.......x.......',
      ['4---7---b-------', '5---8---c-------', '9---7---5---7---', '8---6---4-------'], ['e-----b-9-------', 'f-----c-a-------', 'c---9---7---9---', 'b---9---7-------'], { arp: 1, rev: .65, dly: .35 }));
    C('jeu17', o(120, 53, 'maj', [0, 3, 4, 0], [5, 3, 1, 4], 'steel', 'bell', 'upright', 'x.....x...x.....', '....w.......w...', 'a.aaa.aaa.aaa.aa', 'r..5..r...5.....', '..x.x...x.x...x.',
      ['7.4.7.9-b.9.7---', 'a.7.a.c-a.7.5---', 'b.8.b.d-b.8.6---', '9.7.4.2-4-------'], ['c-c-9-c-e---c---', 'a-a-7-a-c---a---', '8-a-8-5-8---a---', 'b-9-8-6-4-------']));
    C('map65', o(132, 49, 'min', [0, 5, 6, 4], [3, 6, 5, 4], 'saw', 'epiano', 'synth', 'x...x...x...x...', '....s.......s...', 'hhhohhhohhhohhho', 'r.rrr.r.r.rrr.o.', 'x..x..x.x..x..x.',
      ['7-.4.7.9-.7.9.b-', '6-.4.6.8-.6.8.b-', '5-.3.5.7-.5.7.a-', '4-.6.8.b-.8.6.4-'], ['a-a-c-a-7---a---', 'b-b-d-b-8---b---', 'c-e-c-9-c-e-g---', 'e-c-9-7---------'], { arp: 1, amb: ['pop'] }));
    C('jeu65', o(144, 49, 'min', [0, 0, 5, 6], [3, 4, 5, 4], 'saw', 'bell', 'synth', 'x...x...x...x...', '....c.......c...', 'hhhohhhohhhohhho', 'r.rrr.o.r.rrr.5.', 'x..x..x.x..x..x.',
      ['7...b..9....7...', '7...b..e....c...', '5...a..8....c...', '6...d..b....8...'], ['e-b-9-7-b-------', 'c-a-8-5-a-------', 'd-b-9-6-b-------', 'b-9-8-6-8-------'], { arp: 1, rev: .45, amb: ['pop'] }));
    C('map18', o(88, 55, 'maj', [0, 3, 5, 4], [3, 4, 0, 0], 'flute', 'guitar', 'upright', 'x.....x...x.....', '....w.......w...', '..a...a...a...a.', 'r.......5.......', 'x.....x...x.....',
      ['4---7---9-b-9---', '8---b---d---b---', '9---c---e-c-9---', '7---5---4-------'], ['a---c---a-8-7---', '7---9---b---7---', '8-b-d---b-8-----', '9-7-4---7-------'], { amb: ['birds'], rev: .4 }));
    C('jeu18', o(114, 55, 'maj', [0, 5, 3, 4], [5, 3, 4, 0], 'marimba', 'guitar', 'upright', 'x..x..x...x.x...', '..t...t.t...tTTt', 'a.awa.awa.awawaw', 'r..r..5...r.5...', '..x..x..x..x..x.',
      ['7.9.b.7.9.b.e-b.', 'a.c.e.a.c.e.a-c.', '7.9.b.7.9.b.9-7.', '8.b.d.8.b.8.4---'], ['e.b.9.b.e---b---', 'c.a.7.a.c---a---', 'd.b.8.b.d.f.d---', 'b-9-7-4---------'], { amb: ['birds'] }));
  })();
})();
