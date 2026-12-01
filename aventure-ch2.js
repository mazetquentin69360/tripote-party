/* Mode Aventure, chapitre 2 : La Fosse des Courants (Pierre des Abysses). */
(function () {
  const A = window.TPADV, { S, T, bot, classic, memory } = A.kit;
  Object.assign(A.cast, { passeur: ['Le Passeur englouti', 401], houla: ['Mère Houla', 122], brasse: ['Capitaine Brasse', 192] });
  const goal = (bots, nums, o) => Object.assign({ mode: 'goal', bots, nums }, o || {});
  const high = (bots, o) => goal(bots, [10, 11, 12], o);
  const low = (bots, o) => goal(bots, [1, 2, 3], o);
  const stop = (bots, target, o) => Object.assign({ mode: 'stop', bots, target }, o || {});
  Object.assign(A.audace, { high: 'Réussis un trio de 10, 11 ou 12', low: 'Réussis un trio de 1, 2 ou 3', double: 'Dans Quitte ou Cendre, sécurise 2 trios d\'un coup' });

  Object.assign(A.story, {
    b_intro: S('scene', 'Là où la mer tourne', [
      ['@', 'sea', 10], ['nar', 'Une barque rapiécée avance sur une mer épaisse. L\'eau ne fait presque pas de bruit.'],
      ['dart', 'Je navigue avec une grâce que peu de ratons peuvent… urp.'],
      ['pip', 'Il a le mal de mer. Je le note.'],
      ['houla', 'Notez surtout ceci : on ne regarde pas la Fosse trop longtemps. Elle regarde en retour.'],
      ['@', 'gulf', 22], ['nar', 'Devant la proue, les courants tournent en rond autour d\'un trou noir.', 'shake'],
      ['vag', 'La carte chauffe. Elle veut descendre.'],
      ['houla', 'Les cartes ne « veulent » pas, mon petit. Sauf quand elles reconnaissent quelqu\'un.', 'flash'],
      ['pip', 'Elle l\'a reconnu ?'], ['houla', 'Ramez. On en parlera au quai.']
    ]),
    b_j1: S('journal', 'Page du vieux journal, jour 7', [
      ['vag', 'Quand je retourne une carte au-dessus de la Fosse, elle devient tiède avant que je la voie.'],
      ['vag', 'La passeuse m\'a servi une soupe et s\'est assise loin. Elle a peur de moi, ou peur pour moi.'],
      ['vag', 'J\'ai demandé si j\'étais déjà venu. Elle a dit que la soupe refroidissait.']
    ]),
    b_i1: S('talk', 'Sur le quai flottant', [
      ['@', 'sea', 6], ['brasse', 'Capitaine Brasse. J\'enseigne l\'Audace à qui survit à la première leçon.'],
      ['vag', 'Quelle est la première leçon ?'], ['brasse', 'Retourner la carte que tout le monde évite.'],
      ['dart', 'Facile. Je l\'évite depuis toujours.']
    ]),
    b_f1: S('funny', 'Le duel des bouées', [
      ['@', 'day', 0], ['dart', 'Cette mouette a insulté mon chapeau. En garde, volatile !'],
      ['nar', 'La mouette attrape le chapeau, se pose sur une bouée et attend.'],
      ['pip', 'Tu négocies ou tu nages ?'], ['dart', 'Je… propose une trêve. Et un biscuit.'],
      ['nar', 'La mouette garde le chapeau et le biscuit.', 'shake'], ['dart', 'Victoire diplomatique.']
    ]),
    b_m1: S('manuscript', 'Journal de bord englouti', [
      ['nar', '« Trentième jour. Le pavillon violet nous suit sans voile ni rame. »'],
      ['nar', '« Ils ont demandé où dort la Pierre des Abysses. Le second a répondu. Il avait l\'air heureux, ensuite très froid. »'],
      ['nar', '« Si vous lisez ceci : ne descendez pas seul. »']
    ]),
    b_i2: S('talk', 'Dans la cale de l\'épave', [
      ['@', 'hold', 8], ['pip', 'Ce coffre n\'est pas d\'ici. Même le bois sent l\'ailleurs.'],
      ['zeb', 'Un sceau violet ! Je n\'achète pas. Je ne touche pas. Je ne suis même pas venu.'],
      ['vag', 'Je connais ce dessin.'], ['dart', 'Alors fais semblant de ne pas le connaître. C\'est plus prudent.']
    ]),
    b_m2: S('manuscript', 'Ordre scellé (chemin secret)', [
      ['nar', '« De la Régence aux capitaines : suivez la cendre, elle trouve les Pierres pour nous. »'],
      ['nar', '« Celui qui porte la carte vierge ne doit pas être tué. Il ouvre ce que nous ne pouvons pas ouvrir. »'],
      ['nar', 'En marge, une autre main : « Il ne se souvient de rien. Laissez-le avancer. »']
    ]),
    b_j2: S('journal', 'Page du vieux journal, jour 9', [
      ['vag', 'Dart m\'a raconté la dernière fois. Il tenait la table, la Cendre est montée, il a lâché ses cartes et couru.'],
      ['vag', 'Il l\'a dit en riant. Personne n\'a ri. Pip lui a donné la moitié de son fromage.'],
      ['vag', 'Moi, je ne sais pas ce que j\'ai fui. C\'est peut-être pire.']
    ]),
    b_pre: S('scene', 'Le péage des profondeurs', [
      ['@', 'deep', 8], ['nar', 'Au fond de la Fosse, une lanterne verte s\'allume. Puis une main qui la tient.'],
      ['passeur', 'Tout ce qui descend paie. Tout ce qui remonte paie deux fois.', 'shake'],
      ['dart', 'Nous avons un excellent crédit.'],
      ['passeur', 'Toi, le porteur de carte. Tu as déjà payé. Tu ne t\'en souviens pas ?'],
      ['vag', 'Qu\'est-ce que j\'ai donné ?'],
      ['passeur', 'Bats-moi, et je te rendrai la moitié de la réponse.', 'flash'],
      ['pip', 'Seulement la moitié ?!'], ['passeur', 'L\'autre moitié, tu ne la supporterais pas.']
    ]),
    b_end: S('scene', 'La Pierre des Abysses', [
      ['@', 'deep', 3], ['passeur', 'Tu joues comme avant. Plus lentement. C\'est mieux.'],
      ['@', 'stone', 3], ['nar', 'La lanterne se brise. Dedans, une pierre bleu nuit bat comme un cœur.', 'flash'],
      ['passeur', 'Voici ta moitié : tu as donné ton nom pour fermer une porte.'],
      ['vag', 'Quelle porte ?'], ['nar', 'La lanterne est éteinte. Le Passeur n\'est plus là.'],
      ['@', 'sea', 8], ['nar', 'En surface, à l\'horizon, des voiles noires encerclent un archipel.'],
      ['brasse', 'Des pillards. Ils ont senti la Pierre. Hissez ce qui reste de voile !'],
      ['dart', 'Des pirates. Enfin des gens qui sauront apprécier mon chapeau. Quand je l\'aurai récupéré.']
    ]),
    b_j3: S('journal', 'Page du vieux journal, jour 11', [
      ['vag', 'Deux pierres. J\'ai donné mon nom à une porte. Je l\'écris pour ne pas l\'oublier deux fois.'],
      ['vag', 'La passeuse m\'a serré le bras au départ. Elle m\'a appelé « petit », puis elle a failli dire autre chose.'],
      ['vag', 'Prochaine route : l\'Archipel des Voiles Noires.']
    ])
  });

  const crew = (a, b, c) => [bot('nilo', a), bot('pip', b)].concat(c ? [bot('brasse', c)] : []);
  A.chapters.push({
    id: 2, name: 'La Fosse des Courants', stone: 'Pierre des Abysses', theme: 'ocean', bossSeals: 6, secretSeals: 12, trialTk: 14, questTk: 36,
    context: 'Une barque te mène vers un gouffre où les courants tournent en rond. Les cartes deviennent tièdes dans ta main, et une épave porte un pavillon inconnu.',
    cendre: 'La mer est lourde et trouble. Les cartes cendrées se retournent plus vite dans les dernières épreuves.',
    nodes: [
      { id: 'b_intro', kind: 'story', s: 'b_intro', x: 50 },
      T({ id: 'b1', x: 72, name: 'Le quai des courants', desc: 'Les Cimes : vise les grandes cartes.', req: ['b_intro'], need: 1, min: 5, diff: 1, rounds: [high(crew('easy', 'easy'), { meFirst: true })], seals: [4, 6, 'first'] }),
      { id: 'b_j1', kind: 'story', s: 'b_j1', x: 20, req: ['b1'], side: true },
      T({ id: 'b2', x: 40, name: 'Les petits fonds', desc: 'Les Fonds : vise les petites cartes. 2 manches à gagner sur 3.', req: ['b1'], need: 2, min: 8, diff: 2, rounds: [0, 1, 2].map(() => low(crew('easy', 'easy'))), seals: [4, 6, 'sweep'] }),
      { id: 'b_i1', kind: 'story', s: 'b_i1', x: 82, req: ['b2'], side: true },
      T({ id: 'b3', x: 26, name: 'Quitte ou Cendre', desc: 'Nouveau jeu : sécuriser ou relancer ?', req: ['b2'], need: 1, min: 8, diff: 2, then: ['b_f1'], rounds: [stop(crew('easy', 'easy'), 18)], seals: [6, 10, 'double'] }),
      { id: 'b_f1', kind: 'story', s: 'b_f1', x: 80, req: ['b3'], side: true },
      { id: 'bq1', kind: 'quest', x: 78, name: 'La barque de la passeuse', desc: 'En équipe avec Mère Houla.', req: ['b3'], need: 1, min: 7, diff: 2, rounds: [{ mode: 'classic', team: true, bots: [bot('bigo1', 'easy'), bot('houla', 'medium'), bot('bigo2', 'easy')] }], seals: [5, 7, 'first'] },
      T({ id: 'b4', x: 55, name: 'Remonter l\'épave', desc: 'Les Traces dans la cale. 2 manches à gagner sur 3.', req: ['b3'], need: 2, min: 10, diff: 2, rounds: [memory(crew('easy', 'easy'), 8), memory(crew('easy', 'medium'), 8), memory(crew('easy', 'easy'), 8)], seals: [4, 6, 'sweep'] }),
      { id: 'b_i2', kind: 'story', s: 'b_i2', x: 18, req: ['b4'], side: true },
      { id: 'bq2', kind: 'quest', x: 82, name: 'La pêche au douze', desc: 'Seul le trio de 12 compte.', req: ['b4'], need: 1, min: 7, diff: 3, rounds: [goal(crew('easy', 'easy'), [12])], seals: [4, 6, 'first'] },
      T({ id: 'b5', x: 36, name: 'La table du Capitaine', desc: 'Quatre joueurs contre le maître d\'Audace. 2 manches à gagner sur 3.', req: ['b4'], need: 2, min: 12, diff: 3, rounds: [0, 1, 2].map((i) => classic(crew('easy', 'easy', i === 1 ? 'medium' : 'easy'), { ash: 2400 })), seals: [5, 7, 'sweep'] }),
      { id: 'b_m1', kind: 'story', s: 'b_m1', x: 78, req: ['b5'], side: true },
      { id: 'bq3', kind: 'quest', x: 16, name: 'Les paris des matelots', desc: 'Quitte ou Cendre en 24 points.', req: ['b5'], need: 1, min: 10, diff: 3, rounds: [stop(crew('easy', 'easy', 'easy'), 24)], seals: [7, 11, 'double'] },
      T({ id: 'b6', x: 62, name: 'Le courant contraire', desc: 'Quitte ou Cendre, 2 manches à gagner sur 3.', req: ['b5'], need: 2, min: 12, diff: 3, rounds: [0, 1, 2].map((i) => stop(crew('easy', i === 2 ? 'medium' : 'easy'), 20)), seals: [7, 10, 'double'] }),
      { id: 'b_j2', kind: 'story', s: 'b_j2', x: 16, req: ['b6'], side: true },
      T({ id: 'b7', x: 34, name: 'La descente', desc: 'Les Cimes, les Fonds, puis Quitte ou Cendre. Gagnes-en 2.', req: ['b6'], need: 2, min: 13, diff: 3, rounds: [high(crew('easy', 'medium'), { ash: 2200 }), low(crew('medium', 'easy'), { ash: 2200 }), stop(crew('easy', 'easy'), 20)], seals: [4, 6, 'sweep'] }),
      { id: 'b_m2', kind: 'story', s: 'b_m2', x: 84, req: ['b3'], side: true, secret: true },
      T({ id: 'bboss', kind: 'boss', x: 50, name: 'Le Passeur englouti', desc: 'Trio, les Fonds, puis Quitte ou Cendre. 2 manches à gagner sur 3, cartes cendrées.', req: ['b7'], need: 2, min: 15, diff: 4, pre: 'b_pre', after: ['b_end', 'b_j3'],
        rounds: [classic([bot('passeur', 'medium'), bot('dart', 'easy'), bot('pip', 'easy')], { ash: 1700 }), low([bot('passeur', 'medium'), bot('pip', 'easy')], { ash: 1700 }), stop([bot('passeur', 'medium'), bot('dart', 'easy')], 20, { ash: 1700 })], seals: [5, 7, 'sweep'] })
    ]
  });
  A.next = 'L\'Archipel des Voiles Noires';
})();
