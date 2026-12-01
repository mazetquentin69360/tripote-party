/* Mode Aventure, après les Dunes : le Passage, les deux hors-séries (tendances TikTok) et le Retour.
   Personnages inventés ; aucune personne réelle n'est mise en scène et aucune chanson n'est reprise. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  Object.assign(A.cast, {
    scrollo: ['Scrollo', 33], quoi: ['Maître Quoicou', 77], six: ['Sixtine', 111], sept: ['Septime', 112], brrr: ['DJ Brrr', 205], algo: ['L\'Algorithme', 366],
    doudou: ['La Mairesse Doudou', 250], popo: ['DJ Popotin', 48], rebond: ['Coach Rebond', 175], chut: ['Monsieur Chut', 391]
  });
  Object.assign(A.audace, { long: 'Réussis une choré d\'au moins 6 pas', flow: 'Gagne sans perdre une seule vie' });
  const E = 'easy', M = 'medium', N = 'novice';
  const P1 = [['🥁', 'Tchiki'], ['❄️', 'Brrr'], ['6️⃣', 'Six'], ['7️⃣', 'Sept']];
  const P2 = [['⬅️', 'Gauche'], ['➡️', 'Droite'], ['⬇️', 'Bas'], ['🍑', 'Hop !']];
  const choré = (bots, title, pads, o) => Object.assign({ mode: 'danse', bots, title, pads, lives: 2, start: 3 }, o || {});
  const c1 = (bots, o) => choré(bots, 'Tchiki Brrr', P1, o);
  const c2 = (bots, o) => choré(bots, 'La choré d\'Allo Doudou', P2, o);
  const sixseven = (bots, o) => Object.assign({ mode: 'goal', title: 'Six Seven', bots, nums: [6, 7], or: 2 }, o || {});
  const poison = (bots, n, o) => Object.assign({ mode: 'poison', bots, poison: n }, o || {});
  const suite = (bots, o) => Object.assign({ mode: 'suite', bots }, o || {});
  const cap = (bots, points, o) => Object.assign({ mode: 'plafond', bots, points, max: points * 3 }, o || {});
  const story = (o) => Object.assign(A.story, o);
  const talk = (t, l) => S('talk', t, l), sc = (t, l) => S('scene', t, l), fun = (t, l) => S('funny', t, l), log = (t, l) => S('journal', t, l), doc = (t, l) => S('manuscript', t, l);
  const R = {};
  /* un nœud de récit posé sur la carte */
  const tale = (id, x, req, o) => Object.assign({ id, kind: 'story', s: id, x }, req ? { req: [req], side: true } : {}, o || {});
  /* scène avant et après chaque épreuve et quête */
  const wire = (nodes) => nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = (n.after || []).concat('ap_' + n.id); });
  const chapter = (c) => { wire(c.nodes); A.chapters.push(c); };

  /* ================= Le Passage (mini-chapitre) ================= */
  story({
    s_intro: sc('Le rectangle qui brille', [
      ['@', 'temple', 4], ['nar', 'PASSAGE HORS-SÉRIE. Ici, on quitte l\'histoire un moment. La Pierre Solaire est à l\'abri.'],
      ['nar', 'Au pied du temple, une caisse échouée vibre. Dedans, un petit rectangle de verre qui s\'allume tout seul.', 'shake'],
      ['pip', 'Ça fait « bzz ». Les objets ne font pas « bzz ».'], ['dart', 'Je le provoque en duel.'],
      ['@', 'portal', 0], ['scrollo', 'Salut la team ! Scrollo, guide officiel. Vous avez touché l\'écran : vous êtes abonnés.', 'flash'],
      ['vag', 'Abonnés à quoi ?'], ['scrollo', 'Au Fil. Il ne finit jamais. Venez, c\'est gratuit, ça coûte juste tout votre après-midi.']
    ])
  });
  R.sboss = [talk('Le mot de passe', [['@', 'portal', 0], ['scrollo', 'Pour entrer, il faut avoir le rythme. Je joue quatre pas, tu les refais.'], ['dart', 'Quatre ? J\'en fais mille.'], ['scrollo', 'Super. Commence par quatre.']]),
    sc('La porte s\'ouvre', [['@', 'portal', 0], ['nar', 'L\'écran grandit, grandit, et avale tout le monde dans un tourbillon de petits cœurs.', 'flash'], ['pip', 'Mes moustaches téléchargent !']])];
  chapter({
    id: 61, label: 'Passage', name: 'La porte de verre', stone: 'Ticket d\'entrée', theme: 'feed', table: 'cyber', bossSeals: 0, secretSeals: 0, trialTk: 20, questTk: 20, bossPrize: { tk: 50, xp: 60 },
    context: 'Un passage hors-série : un rectangle lumineux venu de l\'Ailleurs mène dans le monde du Fil.',
    cendre: 'Aucune Cendre ici. Seulement des notifications.',
    nodes: [
      tale('s_intro', 50),
      { id: 'sboss', kind: 'boss', x: 50, name: 'Le mot de passe', desc: 'Découvre La Choré : refais la suite de pas.', req: ['s_intro'], need: 1, min: 3, diff: 1, rounds: [c1([bot('scrollo', N)], { lives: 3 })], seals: [1, 6, 'flow'] }
    ]
  });

  /* ================= Hors-série 1 : Le Fil Infini ================= */
  story({
    v_intro: sc('Bienvenue dans le Fil', [
      ['@', 'feed', 0], ['nar', 'HORS-SÉRIE 1. Une ville faite d\'écrans empilés. Tout défile vers le haut, même les trottoirs.'],
      ['scrollo', 'Règle numéro un : ici, quand quelqu\'un dit « six », quelqu\'un répond « seven ».'],
      ['six', 'Siiix !'], ['sept', 'Seveeen !'], ['nar', 'Les jumeaux lèvent et baissent les mains comme une balance.', 'shake'],
      ['dart', 'Et ça veut dire quoi ?'], ['six', 'Rien.'], ['sept', 'Et c\'est ça qui est fort.'],
      ['@', 'glitch', 0], ['algo', 'Nouveaux spectateurs détectés. Restez. Encore une vidéo. Encore une. Encore une.', 'flash'],
      ['scrollo', 'Lui, c\'est l\'Algorithme. Il garde le Badge du Fil, la seule sortie.']
    ]),
    v_j1: log('Page du vieux journal, hors-série', [['vag', 'Je ne comprends rien à ce monde. Dart, lui, a compris en six secondes.'], ['vag', 'Ou en sept.'], ['vag', 'Pip a quarante abonnés. Il ne dort plus.']]),
    v_i1: talk('La team du fond', [['@', 'feed', 0], ['brrr', 'Moi c\'est DJ Brrr. Mon seul mot de vocabulaire utile : tchiki.'], ['pip', 'Et brrr ?'], ['brrr', 'Brrr, c\'est mon nom de famille.'], ['brrr', 'Refais mon rythme et la rue entière te suit.']]),
    v_f1: fun('Quoi ?', [['@', 'feed', 0], ['dart', 'Maître, un mot : vous dites quoi, exactement ?'], ['quoi', 'Tu as dit quoi ?'], ['dart', 'J\'ai dit « quoi » ?'], ['quoi', 'QUOICOUBEH !', 'shake'], ['nar', 'Dart tombe à la renverse. La foule filme sous trois angles.']]),
    v_m1: doc('Conditions d\'utilisation', [['nar', '« Article 1 : en entrant, vous acceptez tout. »'], ['nar', '« Article 6 : voir article 7. Article 7 : voir article 6. »'], ['nar', 'Le reste fait quatre cents pages. Personne ne les a lues, pas même celui qui les a écrites.']]),
    v_i2: talk('Pause écran', [['@', 'night', 0], ['pip', 'Si on pose le rectangle cinq minutes, on perd des abonnés ?'], ['vag', 'On gagne cinq minutes.'], ['pip', 'C\'est une idée tellement bizarre.']]),
    v_j2: log('Page du vieux journal, hors-série (suite)', [['vag', 'Ici, une blague dure une semaine, puis tout le monde fait semblant de ne l\'avoir jamais aimée.'], ['vag', 'Maître Quoicou le sait. Il s\'accroche à la sienne.'], ['vag', 'Je l\'ai trouvé touchant. Je ne lui dirai pas : il répondrait.']]),
    v_m2: doc('Le brouillon effacé (chemin secret)', [['nar', '« Vidéo non publiée : un vagabond au pendentif fêlé joue aux cartes. Durée : trois siècles. »'], ['nar', '« Vues : une. »'], ['nar', 'Le nom du seul spectateur est masqué par de la cendre.']]),
    v_pre: sc('L\'Algorithme', [['@', 'glitch', 0], ['algo', 'Je sais ce que tu aimes. Je te le servirai jusqu\'à ce que tu le détestes.', 'shake'], ['vag', 'Je voudrais sortir.'], ['algo', 'Vidéo suivante : « Cinq raisons de ne pas sortir ».'], ['six', 'Bats-le à son propre jeu !'], ['sept', 'Il a trois formats. Retiens tout.']]),
    v_end: sc('Le Badge du Fil', [['@', 'glitch', 0], ['algo', 'Erreur. Tu as… regardé ailleurs.', 'flash'], ['@', 'feed', 0], ['nar', 'Les écrans s\'éteignent un à un, et la ville découvre qu\'elle a un ciel.'], ['scrollo', 'Le Badge est à toi. La sortie, elle, passe par une ville voisine.'], ['brrr', 'Tchiki…'], ['pip', '…brrr ?'], ['brrr', 'Il apprend vite. Direction Allo Doudou !']]),
    v_j3: log('Page du vieux journal, hors-série (fin)', [['vag', 'On quitte le Fil. J\'ai encore « six seven » dans les poignets.'], ['vag', 'Dart prétend que ça lui passera.'], ['vag', 'Il l\'a dit en balançant les mains.']])
  });
  Object.assign(R, {
    v1: [talk('Six Seven', [['@', 'feed', 0], ['six', 'Premier défi : fais un trio de 6.'], ['sept', 'Ou de 7. Les autres ne comptent pas.'], ['dart', 'Enfin une règle qui a du goût.']]), talk('Validé', [['@', 'feed', 0], ['six', 'Siiix !'], ['sept', 'Seveeen !'], ['vag', '… Merci.']])],
    v2: [talk('Le rythme de la rue', [['@', 'feed', 0], ['brrr', 'Tchiki, brrr, six, sept. Écoute, regarde, refais.'], ['pip', 'Dans l\'ordre ?'], ['brrr', 'Dans l\'ordre. Le désordre, c\'est pour les remix.']]), sc('La rue s\'anime', [['@', 'feed', 0], ['nar', 'Trois passants reprennent le rythme. Puis trente. Un lampadaire aussi.', 'flash'], ['brrr', 'Tchiki brrr !']])],
    v3: [sc('La conférence de Maître Quoicou', [['@', 'feed', 0], ['quoi', 'Aujourd\'hui : table ronde. Quelqu\'un a une question ?'], ['dart', 'Sur quoi ?'], ['quoi', 'Attends la fin de la partie, je savoure.']]), fun('La réponse', [['@', 'feed', 0], ['pip', 'Vous avez perdu, Maître.'], ['quoi', 'Quoi ?'], ['pip', 'Quoicoubeh.'], ['quoi', '… On m\'a eu avec mon propre matériel.', 'shake']])],
    vq1: [fun('Les 40 abonnés de Pip', [['@', 'feed', 0], ['pip', 'Mes abonnés réclament du contenu. Aide-moi à retrouver des trios.'], ['vag', 'Combien d\'abonnés ?'], ['pip', 'Quarante. Dont ma tante.']]), fun('Quarante et un', [['@', 'feed', 0], ['pip', 'Un de plus !'], ['dart', 'C\'est moi. Ne me remercie pas.']])],
    v4: [talk('Le piège viral', [['@', 'feed', 0], ['scrollo', 'Une tendance a mal tourné : ce trio-là fait perdre. Qui le réussit se fait afficher.'], ['dart', 'Je ne crains pas le ridicule.'], ['pip', 'On avait remarqué.']]), talk('Sain et sauf', [['@', 'feed', 0], ['scrollo', 'Pas de bad buzz. Rare.'], ['vag', 'C\'est grave, un bad buzz ?'], ['scrollo', 'Ça dure un jour. On le vit comme un siècle.']])],
    v5: [sc('Le duel des jumeaux', [['@', 'feed', 0], ['six', 'Deux contre toi !'], ['sept', 'Deux manches à gagner !'], ['vag', 'Vous vous entendez toujours ?'], ['six', 'Sauf sur qui est le six.'], ['sept', 'C\'est moi le sept, c\'est mieux.']]), talk('Respect', [['@', 'feed', 0], ['six', 'Tu joues bien.'], ['sept', 'Pour quelqu\'un sans compte.']])],
    vq2: [talk('La suite logique', [['@', 'feed', 0], ['scrollo', 'Un challenge : deux trios qui se suivent. Comme six et sept, tiens.'], ['six', 'On est jaloux de personne, mais on surveille.']]), talk('Challenge réussi', [['@', 'feed', 0], ['scrollo', 'Tu peux ajouter « challenge réussi » à ta biographie.'], ['vag', 'Je n\'ai pas de biographie. C\'est tout le problème.']])],
    v6: [talk('Battle de rue', [['@', 'night', 0], ['brrr', 'La nuit, la choré va plus loin. Trois danseurs, une piste.'], ['dart', 'Faites place au Salut des Trois Marées, version remix.']]), fun('La glissade', [['@', 'night', 0], ['nar', 'Dart termine la battle allongé.'], ['dart', 'C\'était voulu.'], ['brrr', 'Garde-le, ça fera une tendance.']])],
    vq3: [sc('Le compteur', [['@', 'glitch', 0], ['scrollo', 'L\'Algorithme compte tout. Approche son chiffre sans le dépasser.'], ['pip', 'Sinon ?'], ['scrollo', 'Il te recommande des vidéos de tondeuses.']]), talk('Sous le radar', [['@', 'feed', 0], ['scrollo', 'Juste ce qu\'il faut. Il ne t\'a même pas vu.']])],
    v7: [sc('La salle des tendances', [['@', 'feed', 0], ['nar', 'Un musée des blagues oubliées. Chaque vitrine murmure son refrain.'], ['quoi', 'Un jour, la mienne sera là.'], ['vag', 'Pas aujourd\'hui. Viens jouer.']]), talk('La relève', [['@', 'feed', 0], ['quoi', 'Merci. Personne ne m\'invite plus. On me répond, mais on ne m\'invite pas.']])],
    v8: [sc('La dernière notification', [['@', 'glitch', 0], ['nar', 'Une tour d\'écrans. Au sommet, une pastille rouge grosse comme une lune.', 'shake'], ['six', 'N\'ouvre pas.'], ['sept', 'Il faut l\'ouvrir.']]), sc('Tout en haut', [['@', 'glitch', 0], ['algo', 'Tu es monté jusqu\'ici ? Quel temps d\'écran magnifique.', 'flash']])]
  });
  chapter({
    id: 62, label: 'Hors-série 1', name: 'Le Fil Infini', stone: 'Badge du Fil', theme: 'feed', table: 'cyber', bossSeals: 9, secretSeals: 15, trialTk: 22, questTk: 48,
    context: 'Un monde d\'écrans où les tendances sont la loi : Six Seven, Quoicoubeh, Tchiki Brrr. L\'Algorithme garde la sortie.',
    cendre: 'Hors-série : aucune Cendre. L\'histoire reprend après Allo Doudou.',
    nodes: [
      tale('v_intro', 50),
      T({ id: 'v1', x: 28, name: 'Six Seven', desc: 'Un trio de 6 ou de 7 gagne tout de suite. Sinon, premier à 2 trios.', req: ['v_intro'], need: 1, min: 6, diff: 2, rounds: [sixseven([bot('six', E)], { meFirst: true })], seals: [8, 12, 'first'] }),
      tale('v_j1', 78, 'v1'),
      T({ id: 'v2', x: 56, name: 'Tchiki Brrr', desc: 'La Choré avec DJ Brrr.', req: ['v1'], need: 1, min: 5, diff: 2, rounds: [c1([bot('brrr', E)])], seals: [1, 7, 'long'] }),
      tale('v_i1', 18, 'v2'),
      T({ id: 'v3', x: 72, name: 'La table ronde', desc: 'Trio à quatre contre Maître Quoicou et les jumeaux.', req: ['v2'], need: 1, min: 8, diff: 2, then: ['v_f1'], rounds: [classic([bot('quoi', E), bot('six', E), bot('sept', E)])], seals: [6, 9, 'extreme'] }),
      tale('v_f1', 20, 'v3'),
      { id: 'vq1', kind: 'quest', x: 22, name: 'Les 40 abonnés de Pip', desc: 'Les Traces avec Pip et Scrollo.', req: ['v3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('pip', E), bot('scrollo', E)], 10)], seals: [5, 8, 'combo'] },
      T({ id: 'v4', x: 48, name: 'Le piège viral', desc: 'La Carte Poison : le trio de 6 est piégé. 2 manches à gagner sur 3.', req: ['v3'], need: 2, min: 13, diff: 3, rounds: [6, 7, 6].map((n) => poison([bot('scrollo', E), bot('quoi', E)], n)), seals: [6, 9, 'nopoison'] }),
      tale('v_m1', 80, 'v4'),
      T({ id: 'v5', x: 26, name: 'Les jumeaux', desc: 'Six Seven, Les Traces, puis Six Seven. 2 manches à gagner sur 3.', req: ['v4'], need: 2, min: 12, diff: 3, rounds: [sixseven([bot('six', M), bot('sept', E)]), memory([bot('six', E), bot('sept', E)], 11), sixseven([bot('sept', M), bot('six', E)])], seals: [6, 9, 'sweep'] }),
      { id: 'vq2', kind: 'quest', x: 80, name: 'La suite logique', desc: 'La Suite contre Scrollo et Sixtine.', req: ['v4'], need: 1, min: 9, diff: 3, rounds: [suite([bot('scrollo', E), bot('six', E)])], seals: [7, 12, 'first'] },
      tale('v_i2', 76, 'v5'),
      T({ id: 'v6', x: 54, name: 'Battle de nuit', desc: 'La Choré à trois.', req: ['v5'], need: 1, min: 7, diff: 3, rounds: [c1([bot('brrr', M), bot('dart', N)])], seals: [1, 8, 'long'] }),
      { id: 'vq3', kind: 'quest', x: 22, name: 'Le compteur', desc: 'Le Plafond contre Scrollo, premier à 4 points.', req: ['v6'], need: 1, min: 8, diff: 3, rounds: [cap([bot('scrollo', E)], 4)], seals: [0, 8, 'clean'] },
      T({ id: 'v7', x: 30, name: 'La salle des tendances', desc: 'La Choré, Six Seven, puis Les Traces. Gagnes-en 2.', req: ['v6'], need: 2, min: 14, diff: 4, rounds: [c1([bot('quoi', E)]), sixseven([bot('quoi', E), bot('pip', E)]), memory([bot('quoi', M), bot('pip', E)], 11)], seals: [5, 9, 'sweep'] }),
      tale('v_j2', 80, 'v7'),
      T({ id: 'v8', x: 62, name: 'La dernière notification', desc: 'Trio contre deux fans, cartes rapides. 2 manches à gagner sur 3.', req: ['v7'], need: 2, min: 15, diff: 4, rounds: [0, 1, 2].map(() => classic([bot('six', M), bot('quoi', E)], { ash: 2200 })), seals: [6, 9, 'first'] }),
      tale('v_m2', 18, 'v3', { secret: true }),
      T({ id: 'vboss', kind: 'boss', x: 50, name: 'L\'Algorithme', desc: 'La Choré, Six Seven, puis la Carte Poison. 2 manches à gagner sur 3.', req: ['v8'], need: 2, min: 15, diff: 4, pre: 'v_pre', after: ['v_end', 'v_j3'],
        rounds: [c1([bot('algo', M)]), sixseven([bot('algo', M), bot('six', E)], { ash: 1800 }), poison([bot('algo', M), bot('sept', E)], 6)], seals: [5, 9, 'sweep'] })
    ]
  });

  /* ================= Hors-série 2 : Allo Doudou ================= */
  story({
    h_intro: sc('Allo Doudou, la ville qui twerke', [
      ['@', 'doudou', 0], ['nar', 'HORS-SÉRIE 2. Au bout du Fil, un panneau clignote : « Allo Doudou, commune dansante ».'],
      ['nar', 'Le facteur twerke. Le boulanger twerke. Un feu rouge hésite, puis s\'y met.', 'shake'],
      ['doudou', 'Allooo, les doudous ! Ici, on ne serre pas la main. On remue le popotin.'],
      ['dart', 'Jamais. Un mousquetaire garde le bassin noble.'], ['nar', 'La musique monte. Le bassin de Dart prend une décision tout seul.', 'flash'],
      ['popo', 'Le problème, c\'est Monsieur Chut. Il a confisqué la Boule à Facettes.'],
      ['doudou', 'Sans elle, la sortie reste fermée. Et dimanche, on n\'a plus le droit de bouger.']
    ]),
    h_j1: log('Page du vieux journal, Allo Doudou', [['vag', 'Une ville où l\'on dit bonjour avec les hanches.'], ['vag', 'J\'ai répondu avec la tête. La boulangère m\'a regardé avec pitié.'], ['vag', 'Demain, je m\'applique.']]),
    h_i1: talk('Le règlement municipal', [['@', 'doudou', 0], ['doudou', 'Article premier : personne n\'est obligé de danser.'], ['pip', 'Vraiment ?'], ['doudou', 'Vraiment. Mais personne n\'a encore tenu plus de trois minutes.']]),
    h_f1: fun('Le salut du raton', [['@', 'doudou', 0], ['dart', 'Observez : le Twerk des Trois Marées.'], ['nar', 'Il se concentre, se cambre, et coince son épée dans une gouttière.', 'shake'], ['rebond', 'Plie les genoux, champion. La gouttière, c\'est niveau deux.']]),
    h_m1: doc('Affiche officielle', [['nar', '« Par ordre de Monsieur Chut : tout rebond supérieur à deux centimètres est interdit. »'], ['nar', '« Les ressorts sont priés de se rendre à la mairie. »'], ['nar', 'Quelqu\'un a dessiné des moustaches sur la signature.']]),
    h_i2: talk('Monsieur Chut', [['@', 'night', 0], ['popo', 'Avant, il dansait mieux que tout le monde.'], ['vag', 'Que s\'est-il passé ?'], ['popo', 'Une vidéo de lui est sortie. Les commentaires ont été méchants. Il n\'a plus jamais bougé.']]),
    h_j2: log('Page du vieux journal, Allo Doudou (suite)', [['vag', 'On croit toujours que le rabat-joie déteste la fête.'], ['vag', 'Souvent, il a juste peur qu\'on le regarde.'], ['vag', 'Je ne veux pas le battre pour l\'humilier.']]),
    h_m2: doc('La vieille cassette (chemin secret)', [['nar', '« Concours d\'Allo Doudou. Premier prix : Chut Chaloupe. »'], ['nar', 'Sur la photo, un jeune homme rit, un trophée sur la tête.'], ['nar', 'Au dos : « Garde ça, pour le jour où il oubliera. » Signé : Maman.']]),
    h_pre: sc('Monsieur Chut', [['@', 'club', 0], ['chut', 'Silence. Immobilité. Dignité.', 'shake'], ['doudou', 'Rends la Boule, Chaloupe.'], ['chut', 'Ne m\'appelez pas comme ça.'], ['vag', 'Jouons. Si je gagne, vous dansez une fois. Juste une.'], ['chut', 'Si tu perds, la ville se tait.']]),
    h_end: sc('La Boule à Facettes', [['@', 'club', 0], ['chut', 'Un pas. Un seul, j\'ai promis.'], ['nar', 'Son talon tape. Son genou suit. Trente ans de rebond sortent d\'un coup.', 'flash'], ['@', 'doudou', 0], ['nar', 'Toute la ville twerke autour de lui, et personne ne filme sans demander.'], ['doudou', 'La Boule est à toi. Elle ouvre le chemin du retour.'], ['dart', 'Déjà ? J\'avais presque le mouvement.']]),
    h_j3: log('Page du vieux journal, Allo Doudou (fin)', [['vag', 'On part. La Mairesse nous a offert un gâteau et un certificat de rebond.'], ['vag', 'Le mien porte la mention « peut mieux faire ».'], ['vag', 'Celui de Dart aussi. Il l\'a encadré.']])
  });
  Object.assign(R, {
    h1: [talk('Examen d\'entrée', [['@', 'doudou', 0], ['rebond', 'Gauche, droite, bas, hop. Refais ce que tu vois.'], ['pip', 'Même avec une queue ?'], ['rebond', 'Surtout avec une queue.']]), talk('Admis', [['@', 'doudou', 0], ['rebond', 'Admis. Mention « raide mais volontaire ».']])],
    h2: [talk('Le café du Popotin', [['@', 'doudou', 0], ['doudou', 'Une table, trois joueurs. On pose les cartes, pas les hanches.'], ['dart', 'Enfin du repos.']]), talk('L\'addition', [['@', 'doudou', 0], ['doudou', 'Café offert au vainqueur. Il remue tout seul, c\'est normal.']])],
    h3: [sc('La place aux Facteurs', [['@', 'doudou', 0], ['popo', 'Trois danseurs, une enceinte. Qui s\'emmêle sort du cercle.'], ['pip', 'Le cercle a des règles ?'], ['popo', 'Une : on applaudit tout le monde.']]), sc('Ovation', [['@', 'doudou', 0], ['nar', 'La place applaudit. Même celui qui est tombé a droit à son rappel.', 'flash']])],
    hq1: [fun('Le gâteau disparu', [['@', 'doudou', 0], ['doudou', 'Mon gâteau a disparu ! Retrouvez les indices, trois par trois.'], ['dart', 'Je n\'ai rien mangé.'], ['pip', 'Tu as de la crème sur le nez.']]), fun('Affaire classée', [['@', 'doudou', 0], ['dart', 'C\'était un test de qualité.'], ['doudou', 'Et le résultat ?'], ['dart', 'Excellent. Hélas.']])],
    h4: [talk('Le cercle des champions', [['@', 'club', 0], ['rebond', 'Duel en deux manches gagnantes. La choré monte vite.'], ['vag', 'Et si je me trompe ?'], ['rebond', 'Tu recommences. C\'est comme ça qu\'on apprend à rebondir.']]), sc('La ceinture dorée', [['@', 'club', 0], ['nar', 'Coach Rebond s\'incline, ce qui chez lui ressemble à une figure.', 'flash']])],
    h5: [talk('La tombola', [['@', 'doudou', 0], ['popo', 'Trio à quatre. Le lot : une enceinte qui rebondit.'], ['pip', 'Pourquoi tout rebondit ?'], ['popo', 'Pourquoi rien ne rebondirait ?']]), talk('Gros lot', [['@', 'doudou', 0], ['popo', 'Elle est à toi. Elle s\'enfuit, mais elle est à toi.']])],
    hq2: [talk('Le sound check', [['@', 'club', 0], ['popo', 'Les basses ne doivent pas dépasser le plafond. Littéralement : il tombe.'], ['dart', 'Un art de la mesure. Mon point faible.']]), talk('Réglé', [['@', 'club', 0], ['popo', 'Pile au bon volume. Le plafond te remercie.']])],
    h6: [sc('Contrôle de Chut', [['@', 'night', 0], ['chut', 'Patrouille de nuit. Qui forme un trio interdit sera immobilisé.', 'shake'], ['pip', 'Il a changé de chiffre !']]), talk('Esquive', [['@', 'night', 0], ['popo', 'Il est reparti sans amende. Il a même tapé du pied, tu as vu ?']])],
    hq3: [fun('Cours pour débutants', [['@', 'doudou', 0], ['rebond', 'Aujourd\'hui, cours avec Dart et Pip.'], ['pip', 'Je suis souple.'], ['dart', 'Je suis… présent.']]), fun('Diplômes', [['@', 'doudou', 0], ['rebond', 'Pip : très bien. Dart : a essayé.']])],
    h7: [sc('Les coulisses', [['@', 'club', 0], ['nar', 'Derrière la scène, une pile de caisses marquées « SILENCE ».'], ['popo', 'La Boule est quelque part là-dedans. Trois épreuves, trois verrous.']]), sc('Les verrous sautent', [['@', 'club', 0], ['nar', 'La dernière caisse s\'ouvre sur une lumière en mille éclats. Une main la referme.', 'flash'], ['chut', 'Pas si vite.']])],
    h8: [sc('Le défilé interdit', [['@', 'doudou', 0], ['doudou', 'Toute la ville marche avec toi. Au bout de la rue, la salle de Monsieur Chut.'], ['dart', 'En avant, et en rythme !']]), sc('Les portes', [['@', 'club', 0], ['nar', 'Les portes s\'ouvrent. La musique s\'arrête net.', 'shake']])]
  });
  chapter({
    id: 63, label: 'Hors-série 2', name: 'Allo Doudou', stone: 'Boule à Facettes', theme: 'doudou', table: 'candy', bossSeals: 9, secretSeals: 15, trialTk: 22, questTk: 48,
    context: 'Allo Doudou : la ville où l\'on dit bonjour en twerkant. Monsieur Chut a confisqué la Boule à Facettes.',
    cendre: 'Hors-série : aucune Cendre. Seulement un monsieur qui n\'ose plus danser.',
    nodes: [
      tale('h_intro', 50),
      T({ id: 'h1', x: 28, name: 'Examen de rebond', desc: 'La Choré avec Coach Rebond.', req: ['h_intro'], need: 1, min: 5, diff: 2, rounds: [c2([bot('rebond', E)])], seals: [1, 7, 'long'] }),
      tale('h_j1', 78, 'h1'),
      T({ id: 'h2', x: 56, name: 'Le café du Popotin', desc: 'Trio à trois.', req: ['h1'], need: 1, min: 8, diff: 2, rounds: [classic([bot('doudou', E), bot('popo', E)])], seals: [6, 9, 'first'] }),
      tale('h_i1', 18, 'h2'),
      T({ id: 'h3', x: 72, name: 'La place aux Facteurs', desc: 'La Choré à trois.', req: ['h2'], need: 1, min: 7, diff: 2, then: ['h_f1'], rounds: [c2([bot('popo', E), bot('dart', N)])], seals: [1, 8, 'long'] }),
      tale('h_f1', 20, 'h3'),
      { id: 'hq1', kind: 'quest', x: 22, name: 'Le gâteau disparu', desc: 'Les Traces avec la Mairesse et Dart.', req: ['h3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('doudou', E), bot('dart', E)], 10)], seals: [5, 8, 'extreme'] },
      T({ id: 'h4', x: 48, name: 'Le cercle des champions', desc: 'La Choré en duel. 2 manches à gagner sur 3.', req: ['h3'], need: 2, min: 12, diff: 3, rounds: [0, 1, 2].map(() => c2([bot('rebond', E)])), seals: [1, 7, 'sweep'] }),
      tale('h_m1', 80, 'h4'),
      T({ id: 'h5', x: 26, name: 'La tombola', desc: 'Trio à quatre. 2 manches à gagner sur 3.', req: ['h4'], need: 2, min: 13, diff: 3, rounds: [0, 1, 2].map(() => classic([bot('popo', E), bot('doudou', E), bot('pip', E)], { ash: 2400 })), seals: [6, 9, 'first'] }),
      { id: 'hq2', kind: 'quest', x: 80, name: 'Le sound check', desc: 'Le Plafond en équipe avec DJ Popotin.', req: ['h4'], need: 1, min: 8, diff: 3, rounds: [cap([bot('chut', E), bot('popo', M), bot('dart', E)], 5, { team: true })], seals: [0, 9, 'clean'] },
      tale('h_i2', 76, 'h5'),
      T({ id: 'h6', x: 54, name: 'Contrôle de Chut', desc: 'La Carte Poison. 2 manches à gagner sur 3.', req: ['h5'], need: 2, min: 13, diff: 3, rounds: [3, 8, 11].map((n) => poison([bot('chut', E), bot('popo', E)], n, { ash: 2200 })), seals: [6, 9, 'nopoison'] }),
      { id: 'hq3', kind: 'quest', x: 22, name: 'Cours pour débutants', desc: 'La Choré avec Dart et Pip.', req: ['h6'], need: 1, min: 7, diff: 2, rounds: [c2([bot('pip', E), bot('dart', N)], { lives: 3 })], seals: [1, 9, 'flow'] },
      T({ id: 'h7', x: 30, name: 'Les coulisses', desc: 'La Choré, Le Plafond, puis Les Traces. Gagnes-en 2.', req: ['h6'], need: 2, min: 14, diff: 4, rounds: [c2([bot('popo', M)]), cap([bot('chut', E)], 4), memory([bot('chut', M), bot('pip', E)], 11)], seals: [5, 9, 'sweep'] }),
      tale('h_j2', 80, 'h7'),
      T({ id: 'h8', x: 62, name: 'Le défilé interdit', desc: 'Trio en équipe avec la Mairesse.', req: ['h7'], need: 1, min: 10, diff: 4, rounds: [{ mode: 'classic', team: true, bots: [bot('chut', E), bot('doudou', M), bot('algo', E)] }], seals: [4, 7, 'first'] }),
      tale('h_m2', 18, 'h3', { secret: true }),
      T({ id: 'hboss', kind: 'boss', x: 50, name: 'Monsieur Chut', desc: 'La Choré, la Carte Poison, puis La Choré. 2 manches à gagner sur 3.', req: ['h8'], need: 2, min: 15, diff: 4, pre: 'h_pre', after: ['h_end', 'h_j3'],
        rounds: [c2([bot('chut', E)]), poison([bot('chut', M), bot('popo', E)], 7, { ash: 1800 }), c2([bot('chut', M)])], seals: [4, 9, 'sweep'] })
    ]
  });

  /* ================= Le Retour (mini-chapitre) ================= */
  story({
    r_intro: sc('Retour à l\'histoire', [
      ['@', 'portal', 0], ['nar', 'RETOUR À L\'HISTOIRE. La Boule à Facettes projette une porte en plein ciel.'],
      ['scrollo', 'Fin du hors-série. Les abonnements s\'arrêtent ici.'], ['pip', 'On se reverra ?'], ['scrollo', 'Ça dépend de l\'Algorithme.'],
      ['brrr', 'Un dernier rythme, pour la route.']
    ])
  });
  R.rboss = [talk('Le dernier rythme', [['@', 'portal', 0], ['brrr', 'Tout le monde ensemble. Refais-le et la porte tient.'], ['dart', 'Je le ferai avec une sobriété exemplaire.']]),
    sc('Le sable sous les pieds', [['@', 'dunes', 6], ['nar', 'Un éclair. Du sable, du vent, un temple. Le rectangle, dans la caisse, est éteint.', 'flash'], ['pip', 'C\'était vrai ?'], ['nar', 'Dart balance les mains sans s\'en rendre compte.'], ['vag', 'Les Marches du Royaume nous attendent.']])];
  chapter({
    id: 64, label: 'Retour', name: 'Le chemin des Dunes', stone: 'Porte du retour', theme: 'egypt', bossSeals: 0, secretSeals: 0, trialTk: 20, questTk: 20, bossPrize: { tk: 50, xp: 60 },
    context: 'Dernier pas hors de l\'histoire : un rythme, une porte, et le sable des Dunes.', cendre: 'La Cendre attend de l\'autre côté de la porte.',
    nodes: [
      tale('r_intro', 50),
      { id: 'rboss', kind: 'boss', x: 50, name: 'Le dernier rythme', desc: 'La Choré avec DJ Brrr et Scrollo.', req: ['r_intro'], need: 1, min: 4, diff: 1, rounds: [c1([bot('brrr', N), bot('scrollo', N)], { lives: 3 })], seals: [1, 6, 'flow'] }
    ]
  });
  A.next = 'Les Marches du Royaume';
})();
