/* Mode Aventure « Les Cendres de l'Entre-Rives » : contenu (histoire et épreuves). Le moteur est dans aventure.js.
   Ajouter un chapitre = ajouter un objet dans TPADV.chapters. */
(function () {
  /* personnages : nom affiché, portrait (personnage du jeu) */
  const CAST = {
    vag: ['Le Vagabond', 0], dart: ['Dart', 145], pip: ['Pip', 300], ecume: ['Écume Noire', 162], zeb: ['Zébulon', 121],
    nilo: ['Nilo', 316], bigo1: ['Berthe Bigorneau', 140], bigo2: ['Berta Bigorneau', 312], nar: ['', 0]
  };
  const bot = (who, lvl) => ({ who, lvl });
  /* manches : classic = Trio ; memory = Les Traces (tout au centre) ; single = un seul trio */
  const classic = (bots, o) => Object.assign({ mode: 'classic', bots }, o || {});
  const memory = (bots, values) => ({ mode: 'memory', bots, values });
  const single = (bots, turns) => ({ mode: 'single', bots, turns });

  const AUDACE = {
    first: 'Réussis le premier trio d\'une manche', combo: 'Réussis 2 trios sans qu\'un adversaire en marque entre les deux',
    extreme: 'Réussis un trio de 1, 2, 11 ou 12', center: 'Réussis un trio avec 3 cartes du milieu', seven: 'Réussis le trio de 7',
    sweep: 'Gagne sans perdre une seule manche', steal: 'Réussis un trio avec 3 cartes prises chez les autres'
  };

  const S = (type, title, lines) => ({ type, title, lines });
  const story = {
    intro: S('scene', 'L\'Étranger de la Rive', [
      ['@', 'dawn', 22],
      ['nar', 'Une aube grise sur une plage immense. La mer est lourde. Le sable est semé de grains noirs qui coupent.'],
      ['nar', 'Une main sort du sable. Elle serre une carte entièrement vierge.'],
      ['pip', 'Dart ! Dart ! Il y a un monsieur planté dans la plage. Il respire. Enfin, il crachote.'],
      ['dart', 'Recule, éclaireur ! Un inconnu sur ma rive mérite un salut en règle… et une méfiance de bon goût.'],
      ['vag', 'Où… suis-je ?'],
      ['dart', 'Sur la Côte des Brisants, joyau de l\'Entre-Rives. Un joyau un peu sale, ces temps-ci.'],
      ['pip', 'C\'est la Cendre-Noire. Ça pue le froid brûlé. Et ton pendentif est fêlé, tu le savais ?'],
      ['vag', 'Je ne sais même pas mon nom.'],
      ['dart', 'Alors tu seras le Vagabond. C\'est net, c\'est noble, et ça ne coûte rien.'],
      ['@', 'stone', 8], ['nar', 'La carte vierge tiédit. Un dessin pâle y apparaît : une pierre couleur de sable.', 'flash'],
      ['pip', 'La Pierre de Sable ! La première des vingt. Sans elles, la rive se meurt.'],
      ['dart', 'En garde, Vagabond. Voyons d\'abord si tes doigts se souviennent des cartes.']
    ]),
    j1: S('journal', 'Page du vieux journal, jour 1', [
      ['vag', 'Je ne sais pas qui je suis. Mes doigts, eux, savent. Ils trouvent la petite carte et la grande avant que j\'y pense.'],
      ['vag', 'Le raton parle comme au théâtre. Le furet parle sans respirer. Je les suis : je n\'ai personne d\'autre.'],
      ['vag', 'Sous mes ongles, des grains noirs. Ils sont froids. J\'ai l\'impression de les avoir déjà vus.']
    ]),
    i1: S('talk', 'Au bord de l\'eau', [
      ['@', 'day', 6],
      ['pip', 'Tu as vu ? La carte a chauffé dans ta main au moment du trio.'],
      ['dart', 'Bah. Le soleil.'], ['pip', 'Il n\'y a pas de soleil.'], ['dart', '… Un détail.']
    ]),
    f1: S('funny', 'Le salut parfait', [
      ['@', 'day', 4],
      ['dart', 'Observe, Vagabond : le Salut des Trois Marées. Un art. Une lame. Un poème.'],
      ['nar', 'Dart tournoie, pose le pied sur une algue et finit son salut allongé, le chapeau sur le museau.'],
      ['dart', 'C\'était voulu.'], ['pip', 'Même le « aïe » ?'], ['dart', 'Surtout le « aïe ». Il vient du cœur.']
    ]),
    i2: S('talk', 'Près de l\'épave', [
      ['@', 'wreck', 10],
      ['zeb', 'Un clou, mes amis ! Un clou superbe, jamais rouillé. Je le vends, ou je l\'échange contre un secret.'],
      ['pip', 'Il sent pas le fer d\'ici. Il sent… loin.'],
      ['zeb', 'Il vient d\'une planche échouée à la dernière marée noire. Les planches non plus ne sont pas d\'ici.'],
      ['vag', 'D\'où, alors ?'], ['zeb', 'De l\'autre côté de la mer. Là où personne de sensé ne regarde.']
    ]),
    m1: S('manuscript', 'Parchemin trouvé sous la dune', [
      ['nar', '« Quand les Trois s\'accorderont sans orgueil, la rive tiendra. »'],
      ['nar', '« La Mémoire garde. L\'Audace ouvre. La Mesure retient. Qu\'une seule manque, et les deux autres blessent. »'],
      ['nar', '« Vingt pierres furent posées, une par région. La première dort dans le sable, là où la mer rend ce qu\'elle a pris. »']
    ]),
    j2: S('journal', 'Page du vieux journal, jour 3', [
      ['vag', 'Dart a refusé d\'approcher de la mare noire. Il a trouvé trois raisons, toutes très belles. Aucune n\'était la bonne.'],
      ['vag', 'Les gens de la côte cachent leurs filets, comptent leurs poissons deux fois, ne partagent plus. Pip appelle ça la fièvre froide.'],
      ['vag', 'Cette nuit, j\'ai rêvé de trois chaises vides. Je me suis réveillé en cherchant la troisième.']
    ]),
    m2: S('manuscript', 'Lettre jaunie (chemin secret)', [
      ['nar', '« Capitaine, ne mettez pas les voiles vers l\'est. La Régence paie en or et se rembourse en cendre. »'],
      ['nar', '« Ils ne veulent pas nos ports. Ils veulent ce qui les tient debout. »'],
      ['nar', 'La signature est effacée. Au dos, un dessin : un pendentif. Le tien, avant la fêlure.']
    ]),
    pre: S('scene', 'La marée noire', [
      ['@', 'tide', 40],
      ['nar', 'La mer se retire d\'un coup. Au milieu des rochers, une silhouette d\'écume sombre se lève.'],
      ['ecume', 'Un petit naufragé qui ramasse ce que la mer a pris. Quelle impolitesse.', 'shake'],
      ['dart', 'Madame, votre écume manque de tenue.'],
      ['ecume', 'Toi ? Je me souviens de toi. Tu courais si vite, la dernière fois.'],
      ['nar', 'Le museau de Dart se baisse. Son épée aussi.'],
      ['pip', 'Dart…'], ['vag', 'Reste. Joue avec moi.'],
      ['ecume', 'Asseyez-vous donc. Je gagne toujours à marée basse.']
    ]),
    end: S('scene', 'La Pierre de Sable', [
      ['@', 'stone', 4],
      ['nar', 'L\'écume retombe en flaques. Sous les rochers, une pierre couleur d\'aube roule jusqu\'à tes pieds.'],
      ['ecume', 'Garde-la. Chaque pierre que tu reprends… ouvre un peu la porte.'],
      ['dart', 'Quelle porte ? Revenez ! … Elle ne revient pas. Tant mieux, tout compte fait.'],
      ['pip', 'Le sable redevient clair, regarde !'],
      ['@', 'sea', 6], ['nar', 'La carte vierge se dessine : des courants, un gouffre sous la mer. Au loin, une voile inconnue s\'éloigne.'],
      ['vag', 'Une pierre. Il en reste dix-neuf.'],
      ['dart', 'Dix-neuf ! Et moi qui avais prévu une sieste.']
    ]),
    j3: S('journal', 'Page du vieux journal, jour 5', [
      ['vag', 'La pierre est tiède. Quand je l\'ai touchée, j\'ai entendu ma propre voix dire : « Pas encore. »'],
      ['vag', 'Dart est resté à table jusqu\'au bout. Il fait comme si ce n\'était rien. Ses pattes tremblaient encore au dîner.'],
      ['vag', 'Prochaine étape : la Fosse des Courants.']
    ])
  };

  const T = (o) => Object.assign({ kind: 'trial' }, o);
  /* f1 est jouée après la première victoire à t4 (voir « then ») */
  /* seals : [ratés max par manche (Mémoire), tours max par manche (Mesure), défi d'Audace] */
  const ch1 = {
    id: 1, name: 'La Côte des Brisants', stone: 'Pierre de Sable', theme: 'beach', bossSeals: 6, secretSeals: 12, trialTk: 12, questTk: 33,
    context: 'Tu te réveilles sans mémoire sur une plage couverte de grains noirs. Dart et Pip te trouvent. La Cendre-Noire coupe le sable et refroidit les cœurs.',
    cendre: 'Palier « Grains » : certaines cartes du milieu sont cendrées. Dans les dernières épreuves, elles se retournent plus vite.',
    nodes: [
      { id: 'intro', kind: 'story', s: 'intro', x: 50 },
      T({ id: 't1', x: 28, name: 'Premiers pas sur le sable', desc: 'Apprends les gestes : un seul trio suffit.', req: ['intro'], need: 1, min: 4, diff: 1,
        rounds: [classic([bot('dart', 'novice'), bot('pip', 'novice')], { winTrios: 1, meFirst: true })], seals: [2, 3, 'first'] }),
      { id: 'j1', kind: 'story', s: 'j1', x: 78, req: ['t1'], side: true },
      T({ id: 't2', x: 55, name: 'La marée des souvenirs', desc: 'Les Traces : toutes les cartes sont au milieu. Premier à 3 trios.', req: ['t1'], need: 1, min: 6, diff: 1,
        rounds: [memory([bot('pip', 'easy')], 6)], seals: [6, 9, 'combo'] }),
      { id: 'i1', kind: 'story', s: 'i1', x: 18, req: ['t2'], side: true },
      T({ id: 't3', x: 70, name: 'Trois sur la grève', desc: 'Le vrai Trio : 3 trios, ou le trio de 7.', req: ['t2'], need: 1, min: 8, diff: 2,
        rounds: [classic([bot('dart', 'easy'), bot('pip', 'easy')])], seals: [6, 9, 'extreme'] }),
      { id: 'q1', kind: 'quest', x: 18, name: 'Escorte du colporteur', desc: 'En équipe avec Zébulon contre les sœurs Bigorneau.', req: ['t3'], need: 1, min: 7, diff: 2,
        rounds: [{ mode: 'classic', team: true, bots: [bot('bigo1', 'easy'), bot('zeb', 'medium'), bot('bigo2', 'easy')] }], seals: [4, 6, 'first'] },
      T({ id: 't4', then: ['f1'], x: 45, name: 'Le trio du pêcheur', desc: 'Un seul trio décisif, avant la fin de tes 8 tours. 2 manches à gagner sur 3.', req: ['t3'], need: 2, min: 9, diff: 2,
        rounds: [single([bot('nilo', 'easy'), bot('dart', 'easy')], 8), single([bot('nilo', 'easy'), bot('pip', 'easy')], 8), single([bot('dart', 'easy'), bot('pip', 'easy')], 8)], seals: [3, 3, 'sweep'] }),
      { id: 'f1', kind: 'story', s: 'f1', x: 82, req: ['t4'], side: true },
      { id: 'q2', kind: 'quest', x: 80, name: 'La page perdue', desc: 'Retrouve la page envolée : Les Traces à 3.', req: ['t3'], need: 1, min: 8, diff: 2,
        rounds: [memory([bot('pip', 'easy'), bot('nilo', 'easy')], 8)], seals: [4, 7, 'extreme'] },
      T({ id: 't5', x: 62, name: 'Table à quatre', desc: 'Quatre joueurs. 2 manches à gagner sur 3.', req: ['t4'], need: 2, min: 12, diff: 3,
        rounds: [0, 1, 2].map(() => classic([bot('dart', 'easy'), bot('pip', 'easy'), bot('nilo', 'easy')], { ash: 2600 })), seals: [5, 8, 'first'] }),
      { id: 'i2', kind: 'story', s: 'i2', x: 20, req: ['t5'], side: true },
      { id: 'm1', kind: 'story', s: 'm1', x: 82, req: ['t5'], side: true },
      T({ id: 't6', x: 36, name: 'Les traces de la nuit', desc: 'Les Traces à 3, adversaires plus attentifs. 2 manches à gagner sur 3.', req: ['t5'], need: 2, min: 11, diff: 3,
        rounds: [memory([bot('pip', 'medium'), bot('nilo', 'easy')], 8), memory([bot('dart', 'medium'), bot('pip', 'easy')], 8), memory([bot('pip', 'medium'), bot('dart', 'easy')], 8)], seals: [4, 6, 'combo'] }),
      { id: 'j2', kind: 'story', s: 'j2', x: 80, req: ['t6'], side: true },
      { id: 'q3', kind: 'quest', x: 18, name: 'Tournoi de la cabane', desc: 'Le tournoi des pêcheurs : 2 manches à gagner sur 3, à quatre.', req: ['t5'], need: 2, min: 12, diff: 3,
        rounds: [0, 1, 2].map(() => classic([bot('nilo', 'easy'), bot('bigo1', 'easy'), bot('zeb', 'easy')])), seals: [5, 7, 'first'] },
      T({ id: 't7', x: 64, name: 'La rive s\'assombrit', desc: 'Trois épreuves à la suite : Trio, Les Traces, un seul trio. Gagnes-en 2.', req: ['t6'], need: 2, min: 14, diff: 3,
        rounds: [classic([bot('dart', 'easy'), bot('pip', 'easy')], { ash: 2200 }), memory([bot('pip', 'medium'), bot('dart', 'easy')], 8), single([bot('dart', 'easy'), bot('pip', 'medium')], 8)], seals: [5, 7, 'extreme'] }),
      { id: 'm2', kind: 'story', s: 'm2', x: 18, req: ['t3'], side: true, secret: true },
      T({ id: 'boss', kind: 'boss', x: 50, name: 'Écume Noire', desc: 'La gardienne de la côte. 2 manches à gagner sur 3, cartes cendrées.', req: ['t7'], need: 2, min: 15, diff: 4, pre: 'pre', after: ['end', 'j3'],
        rounds: [0, 1, 2].map(() => classic([bot('ecume', 'medium'), bot('dart', 'easy'), bot('pip', 'easy')], { ash: 1800 })), seals: [5, 7, 'first'] })
    ]
  };

  /* locked : le Mode Aventure est publié mais fermé. Passer à false pour l'ouvrir (sur demande de Quentin). */
  window.TPADV = { cast: CAST, audace: AUDACE, story, chapters: [ch1], next: 'La Fosse des Courants', locked: true };
  window.TPADV.kit = { S, T, bot, classic, memory, single };
})();
