/* Mode Aventure, chapitre 11 : Les Falaises de Lumière (Pierre de Lumière). Gros jeu : Le Bouc Cendré. Pas de gardien. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory, single } = A.kit;
  Object.assign(A.cast, { lumi: ['Lumi la Veilleuse', 53], pixel: ['Pixel', 103], luna: ['Luna des Falaises', 101], arpenteur: ['L\'Arpenteur de Varkhane', 421] });
  Object.assign(A.audace, { refile: 'Refile le Bouc à un adversaire', flair: 'Finis une manche sans avoir jamais touché le Bouc', pair: 'Fais une paire en piochant', eclair: 'Réussis le Sablier' });
  const bouc = (bots, marks, o) => Object.assign({ mode: 'bouc', bots, marks }, o || {});
  const sablier = (bots, trios, turns, secs) => ({ mode: 'sablier', bots, trios, turns, secs });

  Object.assign(A.story, {
    l_intro: S('scene', 'Le message', [
      ['@', 'night', 8], ['nar', 'Les Falaises de Lumière. Des enseignes géantes clignotent face à la mer.'],
      ['lumi', 'Depuis hier, elles disent toutes la même chose.'],
      ['nar', '« OREL. REVIENS À LA TABLE. »', 'flash'],
      ['pip', 'C\'est qui, Orel ?'], ['nar', 'Tu as répondu « oui ? » avant d\'avoir lu la fin.', 'shake'],
      ['dart', 'Intéressant. On t\'appelle comment, le mardi ?'],
      ['lumi', 'Quelqu\'un écrit avec nos lampes. Elles s\'éteignent une à une pour faire les lettres.']
    ]),
    l_j1: S('journal', 'Page du vieux journal, jour 75', [
      ['vag', 'Orel. Je l\'écris pour voir si ma main hésite.'],
      ['vag', 'Elle n\'hésite pas.'],
      ['vag', 'Je préfère Vagabond. Celui-là, je l\'ai gagné.']
    ]),
    l_i1: S('talk', 'La veilleuse', [
      ['@', 'night', 4], ['lumi', 'Une lampe éteinte, c\'est un bateau qui se perd. Il m\'en manque trente.'],
      ['vag', 'Qui les éteint ?'], ['lumi', 'Un grand marcheur en manteau de verre. Il demande son chemin, puis il mise le tien.']
    ]),
    l_f1: S('funny', 'Le néon de Dart', [
      ['@', 'cliffs', 3], ['dart', 'J\'ai fait écrire « DART LE MAGNIFIQUE ».'], ['pixel', 'Il restait du courant pour trois lettres.'],
      ['nar', 'La falaise affiche « DAR ».', 'shake'], ['dart', 'C\'est énigmatique. J\'achète.']
    ]),
    l_m1: S('manuscript', 'Message intercepté', [
      ['nar', '« De la Régence à l\'Arpenteur. Il répond à son ancien nom. »'],
      ['nar', '« Ne le forcez pas. Un joueur forcé ne joue pas. Invitez-le. »']
    ]),
    l_i2: S('talk', 'Le marcheur', [
      ['@', 'cliffs', 4], ['arpenteur', 'Chez moi, le désert est en verre. On y voit tout ce qu\'on a perdu, sous ses pieds.'],
      ['vag', 'Tu sais qui est Orel ?'], ['arpenteur', 'Je sais combien il vaut. Ce n\'est pas pareil.'],
      ['dart', 'Il vaut un raton et un… un Pip. Au minimum.']
    ]),
    l_m2: S('manuscript', 'Sous la lentille (chemin secret)', [
      ['nar', 'Au sommet du phare, une plaque : « Aux inventeurs de la partie. »'],
      ['nar', 'Quatre noms. Trois sont lisibles : aucun ne te dit rien.'],
      ['nar', 'Le quatrième a quatre lettres.', 'flash']
    ]),
    l_j2: S('journal', 'Page du vieux journal, jour 78', [
      ['vag', 'J\'ai demandé aux autres de m\'appeler comme avant.'],
      ['vag', 'Pip a demandé : avant quand ?'],
      ['vag', 'Avant hier. Ça nous suffit à tous les deux.']
    ]),
    l_pre: S('scene', 'Le grand tournoi', [
      ['@', 'night', 22], ['nar', 'Toutes les lampes encore vivantes se tournent vers une seule table.'],
      ['arpenteur', 'Pas de combat. Un tournoi. Celui qui finit devant allume ce qu\'il veut.'],
      ['luna', 'Et si c\'est toi ?'], ['arpenteur', 'Alors Orel vient voir le désert.'],
      ['vag', 'Le Vagabond joue. Orel, on verra.', 'flash']
    ]),
    l_end: S('scene', 'La Pierre de Lumière', [
      ['@', 'stone', 3], ['nar', 'La Pierre de Lumière s\'allume dans la plus vieille lampe.', 'flash'],
      ['@', 'night', 6], ['nar', 'Les enseignes reviennent, une à une. La dernière affiche : « VAGABOND ».'],
      ['arpenteur', 'Tu as choisi ton nom. Ils auront du mal à te le racheter.'],
      ['arpenteur', 'Je reviendrai. Je laisse toujours une mise sur la table.'],
      ['nar', 'Il pose un jeton de verre et descend la falaise à pied. Tout droit.']
    ]),
    l_j3: S('journal', 'Page du vieux journal, jour 79', [
      ['vag', 'Onze pierres. Un nom en trop.'],
      ['vag', 'Luna m\'a montré la mer : des lumières au large, très régulières.'],
      ['vag', 'Les étoiles ne se rangent pas en ligne.']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    l1: [talk('Le Bouc Cendré', [['@', 'cliffs', 6], ['pixel', 'Les paires partent. Tu pioches à l\'aveugle chez ton voisin. Un seul 12 dans le paquet : le Bouc.'], ['pixel', 'Ne reste pas avec lui. Regarde les cartes qui tremblent.'], ['dart', 'Moi je ne tremble jamais.'], ['pip', 'Là, si.']]),
      talk('Sans le Bouc', [['@', 'cliffs', 2], ['pixel', 'Bien joué. Le Bouc dort chez quelqu\'un d\'autre.']])],
    l2: [sc('Les lampes à rallumer', [['@', 'night', 12], ['lumi', 'Chaque trio rallume une lampe. Vite, la marée monte.'], ['pip', 'Combien de temps ?'], ['lumi', 'Regarde le sablier, pas moi.']]),
      sc('Un bateau passe', [['@', 'night', 3], ['nar', 'Un chalutier klaxonne en passant. Il a vu la lampe.', 'flash']])],
    l3: [talk('La tablée des gardiens', [['@', 'cliffs', 8], ['luna', 'À quatre, le Bouc voyage. Brouille tes cartes quand tu l\'as.'], ['dart', 'Ou fais une tête d\'innocent.'], ['luna', 'Tu n\'en as pas en stock.']]),
      talk('Il change de main', [['@', 'cliffs', 2], ['luna', 'J\'ai vu ta moustache bouger. J\'ai quand même pris la mauvaise.']])],
    lq1: [fun('Les pixels perdus', [['@', 'night', 4], ['pixel', 'Mon enseigne a perdu ses morceaux. Retrouve-les par trois.'], ['dart', 'Ça dessine un fromage.']]),
      fun('C\'était la lune', [['@', 'night', 2], ['pixel', 'C\'était la lune.'], ['dart', 'Un fromage, donc.', 'shake']])],
    l4: [sc('Le signal', [['@', 'cliffs', 14], ['luna', 'Les lumières parlent par chiffres. Réponds avec les cartes demandées.'], ['pip', 'Et si on se trompe ?'], ['luna', 'On dit des bêtises à toute la côte.']]),
      sc('Message reçu', [['@', 'night', 3], ['nar', 'Au loin, une lampe répond : trois éclats. Quelqu\'un t\'écoutait.', 'shake']])],
    l5: [talk('Le phare', [['@', 'well', 6], ['lumi', 'En haut, on joue de mémoire : la lentille cache les cartes.'], ['vag', 'Pourquoi je connais l\'escalier ?'], ['lumi', 'Tout le monde connaît les escaliers.']]),
      sc('La lentille', [['@', 'night', 3], ['nar', 'Le phare s\'allume. Tu savais où était l\'interrupteur.', 'flash']])],
    lq2: [talk('Le courant de nuit', [['@', 'cliffs', 4], ['pixel', 'Plus que quelques tours de courant. Dépêche.'], ['dart', 'Je pédale ?'], ['pixel', 'Tu pédales.']]),
      talk('Batteries pleines', [['@', 'cliffs', 2], ['dart', 'Qu\'on me masse les mollets.']])],
    l6: [sc('Les bouffons de lumière', [['@', 'cliffs', 16], ['pixel', 'Ces trois-là mentent bien. Cherche la carte qui tremble, et doute quand même.'], ['pip', 'La mienne tremble tout le temps.']]),
      sc('Démasqués', [['@', 'cliffs', 3], ['nar', 'Les trois hologrammes saluent et s\'éteignent.', 'flash']])],
    lq3: [sc('La fête des lampes', [['@', 'night', 10], ['lumi', 'À cinq ! Tout le port joue. Un Bouc, et tout le monde crie.'], ['dart', 'Je crie d\'avance.']]),
      talk('La lanterne', [['@', 'night', 3], ['lumi', 'Garde la plus petite lampe. Elle ne s\'éteint pas.']])],
    l7: [sc('La corniche', [['@', 'cliffs', 12], ['luna', 'Le sablier, le Bouc, la mémoire. La corniche ne pardonne que les prudents.'], ['dart', 'Donc pas moi.'], ['luna', 'Tiens la corde.']]),
      sc('Le sommet', [['@', 'night', 3], ['nar', 'La mer est noire jusqu\'au bout, sauf une ligne de petits points.', 'shake']])],
    l8: [sc('Répétition', [['@', 'cliffs', 14], ['luna', 'Avant le tournoi, un échauffement en équipe. On se couvre.'], ['pip', 'Je couvre Dart.'], ['dart', 'Avec quoi ? Tu fais ma taille.']]),
      sc('Prêts', [['@', 'night', 3], ['luna', 'Il arrive. On entend le verre sous ses bottes.', 'flash']])]
  };
  const E = 'easy', M = 'medium';
  const nodes = [
    { id: 'l_intro', kind: 'story', s: 'l_intro', x: 50 },
    T({ id: 'l1', x: 72, name: 'Le Bouc Cendré', desc: 'Nouveau grand jeu : ne reste pas avec le Bouc.', req: ['l_intro'], need: 1, min: 7, diff: 2, rounds: [bouc([bot('pixel', 'novice'), bot('pip', 'novice')], 2, { meFirst: true })], seals: [2, 20, 'refile'] }),
    { id: 'l_j1', kind: 'story', s: 'l_j1', x: 20, req: ['l1'], side: true },
    T({ id: 'l2', x: 44, name: 'Les lampes à rallumer', desc: 'Le Sablier : des trios contre la montre.', req: ['l1'], need: 1, min: 7, diff: 2, rounds: [sablier([bot('lumi', E)], 2, 11, 25)], seals: [8, 9, 'first'] }),
    { id: 'l_i1', kind: 'story', s: 'l_i1', x: 82, req: ['l2'], side: true },
    T({ id: 'l3', x: 22, name: 'La tablée des gardiens', desc: 'Le Bouc à quatre.', req: ['l2'], need: 1, min: 9, diff: 2, then: ['l_f1'], rounds: [bouc([bot('luna', E), bot('lumi', E), bot('pip', E)], 2)], seals: [2, 24, 'flair'] }),
    { id: 'l_f1', kind: 'story', s: 'l_f1', x: 76, req: ['l3'], side: true },
    { id: 'lq1', kind: 'quest', x: 80, name: 'Les pixels perdus', desc: 'Les Traces avec Pixel et Dart.', req: ['l3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('pixel', E), bot('dart', E)], 11)], seals: [6, 9, 'extreme'] },
    T({ id: 'l4', x: 50, name: 'Le signal', desc: 'Cartes visées, vise les grandes.', req: ['l3'], need: 1, min: 9, diff: 3, rounds: [{ mode: 'goal', nums: [10, 11, 12], or: 3, bots: [bot('luna', E), bot('pip', E)] }], seals: [7, 11, 'high'] }),
    { id: 'l_m1', kind: 'story', s: 'l_m1', x: 18, req: ['l4'], side: true },
    T({ id: 'l5', x: 76, name: 'Le phare', desc: 'Les Traces. 2 manches à gagner sur 3.', req: ['l4'], need: 2, min: 13, diff: 3, rounds: [memory([bot('lumi', M), bot('pip', E)], 12), memory([bot('lumi', M)], 12), memory([bot('luna', M), bot('pip', E)], 12)], seals: [7, 10, 'combo'] }),
    { id: 'lq2', kind: 'quest', x: 22, name: 'Le courant de nuit', desc: 'Le Sablier à trois.', req: ['l4'], need: 1, min: 8, diff: 3, rounds: [sablier([bot('pixel', E), bot('dart', E)], 2, 10, 22)], seals: [6, 8, 'first'] },
    { id: 'l_i2', kind: 'story', s: 'l_i2', x: 24, req: ['l5'], side: true },
    T({ id: 'l6', x: 50, name: 'Les bouffons de lumière', desc: 'Le Bouc contre des joueurs habiles.', req: ['l5'], need: 1, min: 10, diff: 3, rounds: [bouc([bot('pixel', M), bot('luna', M), bot('lumi', M)], 2)], seals: [2, 24, 'refile'] }),
    { id: 'lq3', kind: 'quest', x: 78, name: 'La fête des lampes', desc: 'Le Bouc à cinq.', req: ['l6'], need: 1, min: 10, diff: 3, rounds: [bouc([bot('lumi', E), bot('pixel', E), bot('dart', E), bot('pip', E)], 2)], seals: [2, 26, 'pair'] },
    T({ id: 'l7', x: 74, name: 'La corniche', desc: 'Le Sablier, le Bouc, puis les Traces. Gagnes-en 2.', req: ['l6'], need: 2, min: 15, diff: 4, rounds: [sablier([bot('luna', M)], 2, 11, 22), bouc([bot('luna', M), bot('pip', E)], 2), memory([bot('luna', M), bot('pip', E)], 12)], seals: [6, 16, 'sweep'] }),
    { id: 'l_j2', kind: 'story', s: 'l_j2', x: 20, req: ['l7'], side: true },
    T({ id: 'l8', x: 36, name: 'Répétition', desc: 'Trio en équipe avec Luna.', req: ['l7'], need: 1, min: 11, diff: 4, rounds: [classic([bot('arpenteur', M), bot('luna', M), bot('pixel', E)], { team: true })], seals: [8, 12, 'combo'] }),
    { id: 'l_m2', kind: 'story', s: 'l_m2', x: 84, req: ['l3'], side: true, secret: true },
    T({ id: 'lend', end: true, cup: true, x: 50, name: 'Le grand tournoi', desc: 'Tournoi à cinq en 3 manches : finis premier au total.', req: ['l8'], need: 3, min: 20, diff: 4, pre: 'l_pre', after: ['l_end', 'l_j3'],
      rounds: [0, 1, 2].map((k) => { const b = [bot('arpenteur', M), bot('luna', E), bot('lumi', E), bot('dart', E)]; return k === 1 ? memory(b, 12) : classic(b); }), seals: [7, 11, 'first'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 11, name: 'Les Falaises de Lumière', stone: 'Pierre de Lumière', theme: 'light', table: 'neon', bossSeals: 0, secretSeals: 15, trialTk: 32, questTk: 60,
    context: 'Des enseignes géantes face à la mer. Elles s\'éteignent pour écrire un message qui t\'appelle par un autre nom. Pas de gardien : un grand tournoi t\'attend au bout.',
    cendre: 'La Cendre souffle qu\'un nom perdu vaut tout. Palier « Voile » : les cartes restent visibles un peu moins longtemps.',
    nodes
  });
  A.next = 'La Cité d\'Acier et de Vapeur';
})();
