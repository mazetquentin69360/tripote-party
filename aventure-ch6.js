/* Mode Aventure, chapitre 6 : Les Dunes Oubliées (Pierre Solaire). Gros jeu : Le Plafond. */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory } = A.kit;
  Object.assign(A.cast, { cassim: ['Cassim le caravanier', 261], pesel: ['Le Vieux Pèse-Sel', 116], scribe: ['Le Scribe sans Mémoire', 381] });
  Object.assign(A.audace, { gold: 'Forme un trio d\'or : trois cartes identiques' });
  const cap = (bots, points, o) => Object.assign({ mode: 'plafond', bots, points, max: points * 3 }, o || {});
  const poison = (bots, n, o) => Object.assign({ mode: 'poison', bots, poison: n }, o || {});

  Object.assign(A.story, {
    g_intro: S('scene', 'Le sable qui efface', [
      ['@', 'dunes', 10], ['nar', 'Les Dunes Oubliées. Le vent passe sur les pierres gravées et emporte les lettres une à une.'],
      ['cassim', 'Bienvenue ! Écrivez votre nom maintenant : demain, vous aurez besoin de le relire.'],
      ['pip', 'Mes traces disparaissent derrière moi.'],
      ['dart', 'Parfait. Personne ne saura que j\'ai trébuché.'],
      ['pesel', 'Ici, l\'excès tue. Une gorgée de trop et la gourde est vide. Un pas de trop et la dune cède.', 'shake'],
      ['@', 'temple', 6], ['nar', 'Au loin, un temple à demi enfoui. Au fronton, une pierre couleur de midi.'],
      ['cassim', 'La Pierre Solaire. Le Scribe la garde. Il a oublié pourquoi, ce qui le rend très difficile à convaincre.']
    ]),
    g_j1: S('journal', 'Page du vieux journal, jour 36', [
      ['vag', 'Le vieux Pèse-Sel pèse tout avant de parler. Même ses silences.'],
      ['vag', 'Il appelle ça la Mesure : savoir s\'arrêter avant le bord.'],
      ['vag', 'Mes doigts veulent toujours une carte de plus.']
    ]),
    g_i1: S('talk', 'La carte de Varkhane', [
      ['@', 'dunes', 6], ['cassim', 'J\'ai trouvé ceci dans une caisse échouée. Une carte d\'un pays de verre.'],
      ['pip', '« Varkhane. » Connais pas.'], ['cassim', 'Là-bas, paraît-il, tout se mise. Même les années qu\'il vous reste.'],
      ['dart', 'Et la route qui y mène ?'], ['cassim', 'Elle est tracée dans un seul sens. Vers ici.', 'flash']
    ]),
    g_f1: S('funny', 'La gourde', [
      ['@', 'dunes', 3], ['dart', 'Je rationne l\'eau avec une discipline de fer.'],
      ['pip', 'Ta gourde est vide.'], ['dart', 'J\'ai rationné très vite.'],
      ['nar', 'Le Vieux Pèse-Sel note quelque chose dans un carnet et souligne deux fois.']
    ]),
    g_m1: S('manuscript', 'Papyrus à moitié effacé', [
      ['nar', '« Le voyageur… carte sans figure… posa la dernière pierre et… »'],
      ['nar', '« …il reviendra quand… ne le reconnaîtra… pas même lui. »'],
      ['nar', 'Le sable a pris le reste. La date, intacte, remonte à plusieurs siècles.']
    ]),
    g_i2: S('talk', 'Pèse-Sel', [
      ['@', 'temple', 4], ['pesel', 'Trois vertus tiennent la rive. La mienne est la moins applaudie.'],
      ['vag', 'S\'arrêter.'], ['pesel', 'Au bon moment. Avant, c\'est de la crainte. Après, c\'est un trou.'],
      ['vag', 'Et moi, je m\'arrêtais ?'], ['nar', 'La balance du vieil homme penche, sans qu\'on y ait rien posé.'],
      ['pesel', 'Je pèse du sel. Pas des gens que je viens de rencontrer. Une seconde fois.']
    ]),
    g_m2: S('manuscript', 'La tablette scellée (chemin secret)', [
      ['nar', '« Rapport à la Régence : la côte, la fosse, l\'archipel, la forêt, le sommet ont été repris. »'],
      ['nar', '« Chaque fois, le mur faiblit un peu. Continuez de ne pas l\'arrêter. »'],
      ['nar', 'Dans la marge, d\'une autre main : « Et s\'il comprend ? » Personne n\'a répondu.']
    ]),
    g_j2: S('journal', 'Page du vieux journal, jour 39', [
      ['vag', 'La fresque a mon nez, mon pendentif, ma façon de tenir la carte.'],
      ['vag', 'Elle a plusieurs siècles. Cassim dit que les peintres copient. Copier qui ?'],
      ['vag', 'Dart a déclaré que le mien était plus beau. C\'était gentil de faire semblant.']
    ]),
    g_pre: S('scene', 'Le Scribe sans Mémoire', [
      ['@', 'temple', 20], ['nar', 'Une silhouette enveloppée de bandelettes écrit sur un mur. Le sable efface chaque ligne.'],
      ['scribe', 'Qui êtes-vous ? Non. Qui suis-je ? Non plus. L\'important : personne ne passe.', 'shake'],
      ['vag', 'Je viens pour la pierre.'],
      ['scribe', 'Tu l\'as déjà dit. Il y a trois cents ans. Ou ce matin.', 'flash'],
      ['pip', 'Il s\'en souvient ?'], ['scribe', 'De quoi ?'],
      ['scribe', 'Jouons. Les nombres, eux, ne s\'effacent pas.']
    ]),
    g_end: S('scene', 'La Pierre Solaire', [
      ['@', 'temple', 4], ['scribe', 'Plafond atteint. Tu t\'es arrêté.'],
      ['scribe', 'Je me rappelle… Tu ne t\'arrêtais pas.', 'flash'],
      ['@', 'fresco', 6], ['nar', 'Le sable glisse du grand mur. Une fresque apparaît : trois chaises, trois joueurs, vingt pierres.'],
      ['nar', 'Le joueur du milieu porte un pendentif intact. Il a ton visage.', 'shake'],
      ['pip', 'C\'est toi.'], ['vag', 'C\'est quelqu\'un qui me ressemble. Depuis très longtemps.'],
      ['@', 'stone', 3], ['nar', 'La Pierre Solaire tombe dans le sable, tiède comme une main.'],
      ['cassim', 'La suite est au royaume, au-delà des Marches. On dit qu\'il se déchire.']
    ]),
    g_j3: S('journal', 'Page du vieux journal, jour 41', [
      ['vag', 'Six pierres. Un portrait. Trois chaises.'],
      ['vag', 'J\'avais rêvé de ces chaises dès le troisième jour.'],
      ['vag', 'Je ne dirai pas encore aux autres que j\'ai reconnu la chaise vide : c\'était la mienne.']
    ])
  });

  const talk = (title, lines) => S('talk', title, lines), sc = (title, lines) => S('scene', title, lines), fun = (title, lines) => S('funny', title, lines);
  const R = {
    g1: [talk('Jusqu\'au bord', [['@', 'dunes', 6], ['pesel', 'Le Plafond. On annonce un nombre. Tu t\'en approches. Tu ne le dépasses pas.'], ['pesel', 'Le marché montre ses cartes. La pioche ne montre rien.'], ['dart', 'La pioche, évidemment. Question de style.']]),
      talk('La juste dose', [['@', 'dunes', 2], ['pesel', 'Tu as regardé avant de prendre. Une habitude qui sauve.'], ['dart', 'Et la mienne ?'], ['pesel', 'Elle divertit.']])],
    g2: [sc('La datte empoisonnée', [['@', 'dunes', 14], ['cassim', 'La Cendre a gâté une valeur du jeu. Qui fait ce trio perd, et perd aussi le précédent.'], ['pip', 'Il faut retenir le poison autant que le reste.'], ['cassim', 'Et savoir le laisser aux autres.']]),
      sc('L\'oasis', [['@', 'dunes', 3], ['nar', 'Une oasis rend un peu de vert au sable.', 'flash'], ['cassim', 'Buvez. Doucement. Doucement, Dart !']])],
    g3: [talk('La caravane', [['@', 'dunes', 6], ['cassim', 'Mes chameliers jouent leur ration. Prenez place, et évitez de tout rafler.'], ['vag', 'Pourquoi ?'], ['cassim', 'Ils sont nombreux.']]),
      talk('Rations rendues', [['@', 'dunes', 2], ['vag', 'Gardez vos rations.'], ['cassim', 'Un vainqueur qui rend… La Cendre doit détester ça.']])],
    gq1: [fun('Le chameau têtu', [['@', 'dunes', 4], ['cassim', 'Mon chameau n\'avance que si on retrouve ses affaires. Toutes. Par trois.'], ['dart', 'Négocions avec lui.'], ['nar', 'Le chameau crache avec une précision d\'artiste.', 'shake']]),
      fun('En route', [['@', 'dunes', 2], ['pip', 'Il avance !'], ['cassim', 'Dans l\'autre sens.'], ['pip', 'Il avance.']])],
    g4: [sc('L\'entrée du temple', [['@', 'temple', 8], ['nar', 'Deux statues sans visage gardent la porte. Entre elles, une table de pierre.'], ['pesel', 'Plus le plafond est disputé, plus la tête doit rester froide.'], ['dart', 'Il fait quarante-huit degrés.']]),
      sc('La porte s\'ouvre', [['@', 'temple', 3], ['nar', 'La porte glisse. Une odeur de papier ancien sort de l\'ombre.', 'flash'], ['pip', 'Quelqu\'un écrit, là-dedans.']])],
    g5: [talk('La salle des copistes', [['@', 'temple', 12], ['cassim', 'Les gravures s\'effacent. Les trios sont au milieu : retiens-les avant le sable.'], ['vag', 'J\'ai de l\'entraînement : j\'ai tout oublié une fois.']]),
      sc('Une ligne sauvée', [['@', 'temple', 3], ['nar', 'Une inscription tient bon : « …le jeu fut fait à plusieurs mains. »'], ['pesel', 'Retiens celle-là. Le sable la veut beaucoup.']])],
    gq2: [talk('La balance du sel', [['@', 'dunes', 4], ['pesel', 'En équipe. Votre partenaire marque pour vous. Encore faut-il le laisser faire.'], ['dart', 'Laisser faire. Quelle épreuve cruelle.']]),
      talk('Équilibre', [['@', 'dunes', 2], ['pesel', 'Tu t\'es arrêté parce qu\'il avait mieux. C\'est rare.'], ['vag', 'C\'était calculé.'], ['pesel', 'C\'était confiant. Mieux.']])],
    g6: [talk('Les scorpions', [['@', 'dunes', 18], ['pip', 'Cette fois le poison a changé de chiffre. Lis bien avant de jouer.'], ['dart', 'Je lis toujours. En diagonale. Avec panache.']]),
      sc('La nuit froide', [['@', 'night', 6], ['nar', 'La nuit tombe d\'un coup. Les étoiles dessinent trois sièges au-dessus du temple.'], ['pip', 'Dis, tu les vois aussi ?'], ['vag', 'Oui.']])],
    gq3: [sc('Le marché de nuit', [['@', 'night', 10], ['cassim', 'Au marché de nuit, on joue au Plafond à quatre. Les cartes partent vite.'], ['pip', 'Et les bourses aussi.']]),
      talk('La lampe', [['@', 'night', 3], ['cassim', 'Une lampe en récompense. Elle éclaire ce qu\'on a envie d\'oublier.'], ['dart', 'Gardez-la éteinte près de mes comptes.']])],
    g7: [sc('La galerie des visages', [['@', 'fresco', 14], ['nar', 'Sur les murs, des centaines de portraits au visage gratté. Un seul résiste sous le sable.'], ['scribe', 'Partez. Je ne sais pas qui vous êtes, et je préférais.', 'shake'], ['pip', 'Il a peur de se souvenir.']]),
      sc('Le portrait', [['@', 'fresco', 4], ['nar', 'Sous les doigts de Pip, un menton apparaît. Puis un pendentif.', 'flash'], ['dart', 'Un hasard. Un cousin. Un cousin très ancien.']])],
    g8: [sc('La dernière marche', [['@', 'temple', 22], ['pesel', 'Je n\'entre pas. J\'ai déjà pesé ce qu\'il y a au fond.'], ['vag', 'Et alors ?'], ['pesel', 'Lourd. Allez-y doucement.']]),
      sc('Face au mur', [['@', 'temple', 26], ['nar', 'Au bout de la galerie, le grattement d\'une plume. Il s\'arrête.', 'shake'], ['scribe', 'Encore toi ?']])]
  };
  const E = 'easy', M = 'medium';
  const nodes = [
    { id: 'g_intro', kind: 'story', s: 'g_intro', x: 50 },
    T({ id: 'g1', x: 26, name: 'Le Plafond', desc: 'Nouveau grand jeu : approche le nombre sans le dépasser.', req: ['g_intro'], need: 1, min: 7, diff: 2, rounds: [cap([bot('pesel', E)], 4, { meFirst: true })], seals: [1, 9, 'clean'] }),
    { id: 'g_j1', kind: 'story', s: 'g_j1', x: 78, req: ['g1'], side: true },
    T({ id: 'g2', x: 54, name: 'La Carte Poison', desc: 'Nouvelle règle : un trio est empoisonné.', req: ['g1'], need: 1, min: 8, diff: 2, rounds: [poison([bot('cassim', E), bot('pip', E)], 7)], seals: [6, 10, 'nopoison'] }),
    { id: 'g_i1', kind: 'story', s: 'g_i1', x: 18, req: ['g2'], side: true },
    T({ id: 'g3', x: 74, name: 'La caravane', desc: 'Trio à quatre, cartes cendrées.', req: ['g2'], need: 1, min: 8, diff: 2, then: ['g_f1'], rounds: [classic([bot('cassim', E), bot('pesel', E), bot('pip', E)], { ash: 2200 })], seals: [6, 9, 'first'] }),
    { id: 'g_f1', kind: 'story', s: 'g_f1', x: 20, req: ['g3'], side: true },
    { id: 'gq1', kind: 'quest', x: 22, name: 'Le chameau têtu', desc: 'Les Traces avec Cassim et Pip.', req: ['g3'], need: 1, min: 8, diff: 2, rounds: [memory([bot('cassim', E), bot('pip', E)], 10)], seals: [5, 8, 'extreme'] },
    T({ id: 'g4', x: 48, name: 'L\'entrée du temple', desc: 'Le Plafond en duel. 2 manches à gagner sur 3.', req: ['g3'], need: 2, min: 15, diff: 3, rounds: [0, 1, 2].map(() => cap([bot('pesel', E)], 4)), seals: [0, 8, 'gold'] }),
    { id: 'g_m1', kind: 'story', s: 'g_m1', x: 80, req: ['g4'], side: true },
    T({ id: 'g5', x: 26, name: 'La salle des copistes', desc: 'Les Traces, adversaires attentifs. 2 manches à gagner sur 3.', req: ['g4'], need: 2, min: 12, diff: 3, rounds: [memory([bot('pesel', M), bot('cassim', E)], 11), memory([bot('pesel', E), bot('cassim', E)], 11), memory([bot('pesel', M), bot('pip', E)], 11)], seals: [6, 9, 'combo'] }),
    { id: 'gq2', kind: 'quest', x: 80, name: 'La balance du sel', desc: 'Le Plafond en équipe avec le Vieux Pèse-Sel.', req: ['g4'], need: 1, min: 8, diff: 3, rounds: [cap([bot('cassim', E), bot('pesel', M), bot('dart', E)], 5, { team: true })], seals: [0, 9, 'clean'] },
    { id: 'g_i2', kind: 'story', s: 'g_i2', x: 76, req: ['g5'], side: true },
    T({ id: 'g6', x: 54, name: 'Les scorpions', desc: 'La Carte Poison à trois. 2 manches à gagner sur 3.', req: ['g5'], need: 2, min: 13, diff: 3, rounds: [4, 9, 12].map((n) => poison([bot('cassim', E), bot('pesel', E)], n, { ash: 2200 })), seals: [6, 9, 'nopoison'] }),
    { id: 'gq3', kind: 'quest', x: 22, name: 'Le marché de nuit', desc: 'Le Plafond à trois, premier à 4 points.', req: ['g6'], need: 1, min: 8, diff: 3, rounds: [cap([bot('cassim', E), bot('dart', E)], 4)], seals: [0, 8, 'exact'] },
    T({ id: 'g7', x: 30, name: 'La galerie des visages', desc: 'Le Plafond, La Carte Poison, puis Les Traces. Gagnes-en 2.', req: ['g6'], need: 2, min: 15, diff: 4, rounds: [cap([bot('scribe', E), bot('pip', E)], 5), poison([bot('scribe', E), bot('cassim', E)], 11), memory([bot('scribe', M), bot('pip', E)], 11)], seals: [5, 10, 'sweep'] }),
    { id: 'g_j2', kind: 'story', s: 'g_j2', x: 80, req: ['g7'], side: true },
    T({ id: 'g8', x: 62, name: 'La dernière marche', desc: 'Le Plafond en duel contre le Scribe. 2 manches à gagner sur 3.', req: ['g7'], need: 2, min: 15, diff: 4, rounds: [0, 1, 2].map(() => cap([bot('scribe', M)], 4)), seals: [0, 8, 'clean'] }),
    { id: 'g_m2', kind: 'story', s: 'g_m2', x: 18, req: ['g3'], side: true, secret: true },
    T({ id: 'gboss', kind: 'boss', x: 50, name: 'Le Scribe sans Mémoire', desc: 'Le Plafond, la Carte Poison, puis Le Plafond. 2 manches à gagner sur 3.', req: ['g8'], need: 2, min: 16, diff: 4, pre: 'g_pre', after: ['g_end', 'g_j3'],
      rounds: [cap([bot('scribe', E), bot('dart', 'novice')], 4, { meFirst: true }), poison([bot('scribe', M), bot('dart', E), bot('pip', E)], 7, { ash: 1700 }), cap([bot('scribe', E)], 5)], seals: [3, 11, 'exact'] })
  ];
  nodes.forEach((n) => { const p = R[n.id]; if (!p) return; A.story['av_' + n.id] = p[0]; A.story['ap_' + n.id] = p[1]; n.pre = 'av_' + n.id; n.after = ['ap_' + n.id]; });
  A.chapters.push({
    id: 6, name: 'Les Dunes Oubliées', stone: 'Pierre Solaire', theme: 'egypt', bossSeals: 9, secretSeals: 15, trialTk: 22, questTk: 48,
    context: 'Un sable qui efface les gravures, un temple, et sur ses murs un visage vieux de plusieurs siècles. Le tien ?',
    cendre: 'Palier « Voile » : le sable efface vite. Les cartes restent visibles un peu moins longtemps.',
    nodes
  });
  A.next = 'Les Marches du Royaume';
})();
