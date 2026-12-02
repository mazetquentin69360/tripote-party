/* Mode Aventure : petites scènes drôles « hors contexte » (chapitres 3 à 20) et cartons de titre de chapitre.
   Aucun nouveau moteur : les scènes sont jouées après la première victoire d'une épreuve. Personnages inventés. */
(function () {
  const A = window.TPADV; if (!A) return;
  const fun = (t, l) => ({ type: 'funny', title: t, lines: l });
  /* [id du chapitre, titre, lignes] : une scène par chapitre, sans rapport avec l'intrigue */
  const F = [
    [3, 'Le perroquet comptable', [['pip', 'Dart, le perroquet vient de dire ton mot de passe.'], ['dart', 'Je n\'ai pas de mot de passe. J\'ai un chapeau.'], ['nilo', 'Il dit aussi que tu lui dois neuf cacahuètes.', 'shake'], ['dart', 'Qu\'on le baptise « Maître Intérêts ».']]],
    [4, 'Réunion des singes', [['pip', 'Les singes tiennent une réunion en haut de l\'arbre.'], ['crouton', 'Ordre du jour : les bananes.'], ['nilo', 'Point deux : qui a pris la banane ?', 'shake'], ['pip', 'Point trois : Crouton se cache derrière un buisson.'], ['crouton', 'Je suis un buisson. Un buisson qui mâche.']]],
    [5, 'Le bonhomme de neige syndiqué', [['dart', 'Le bonhomme de neige réclame des vacances.'], ['pip', 'Il a une écharpe. Il a des droits.'], ['nilo', 'Il demande un congé d\'été.'], ['dart', 'On ne peut pas. Il fondrait de joie.', 'flash']]],
    [6, 'Le chameau critique', [['pip', 'Le chameau me fixe depuis une heure.'], ['dart', 'Il juge ta façon de marcher.'], ['pip', 'Il a craché sur mes plans.'], ['nilo', 'Ce n\'est pas des plans, Pip, c\'est ta chaussure.', 'shake']]],
    [7, 'Le château a des opinions', [['crouton', 'Les murs du château murmurent. Je jure.'], ['dart', 'Qu\'est-ce qu\'ils disent ?'], ['crouton', 'Qu\'on devrait essuyer nos pieds.'], ['nar', 'Une porte se referme toute seule. Elle semblait vexée.', 'shake']]],
    [8, 'Le cow-boy et le cactus', [['dart', 'Le cactus m\'a défié en duel.'], ['pip', 'Tu as accepté ?'], ['dart', 'Je n\'ai pas eu le choix, il m\'a piqué la main en premier.'], ['nar', 'Dart perd. Le cactus ne bouge pas. C\'est ça, un champion.', 'zoom']]],
    [9, 'Le dinosaure vexé', [['nilo', 'Le petit dinosaure n\'aime pas qu\'on dise « lézard ».'], ['pip', 'Mais il est vert, il a des écailles, il grogne.'], ['nilo', 'Il a trois ans, Pip. Il est sensible.'], ['nar', 'Le dinosaure éternue et brûle les sourcils de Dart.', 'ember']]],
    [10, 'La guimauve qui parle', [['pip', 'La guimauve a dit « bonjour ».'], ['dart', 'Les guimauves ne parlent pas.'], ['nar', 'La guimauve rebondit trois fois, puis dit « Au revoir ».', 'shake'], ['dart', 'Je retire tout ce que j\'ai dit.']]],
    [11, 'Le phare timide', [['pip', 'Le phare s\'éteint dès qu\'on le regarde.'], ['nilo', 'Il est timide.'], ['dart', 'Un phare qui a le trac, on aura tout vu.'], ['nar', 'Le phare rallume tout, une seconde, pour dire « salut ». Puis s\'éteint.', 'flash']]],
    [12, 'Engrenage récalcitrant', [['crouton', 'Cette roue dentée fait un bruit de pigeon.'], ['dart', 'Elle sonne faux depuis la veille.'], ['nilo', 'On la graisse ?'], ['nar', 'La roue éternue de la vapeur. Elle tousse. Elle part en retraite.', 'shake']]],
    [13, 'Le trou noir fait du rangement', [['pip', 'Mon chapeau vient d\'être avalé par le ciel.'], ['dart', 'Le ciel range. Ça se voit.'], ['nar', 'Le chapeau revient en orbite, plié en quatre, avec une étiquette : « Retrouvé ».', 'zoom'], ['pip', 'Merci, ciel.']]],
    [14, 'L\'ombre qui boude', [['nilo', 'Mon ombre ne veut plus me suivre.'], ['pip', 'Elle dit pourquoi ?'], ['nilo', 'Elle dit que je marche trop vite.', 'shake'], ['nar', 'L\'ombre de Nilo s\'assoit et croise les bras.', 'fade']]],
    [15, 'Les braises ont faim', [['dart', 'Les braises demandent du pain.'], ['pip', 'On a que des cartes.'], ['nar', 'Une braise mord la carte. Elle recrache. Elle n\'aime pas les carreaux.', 'ember'], ['dart', 'Même elle, elle a du goût.']]],
    [16, 'Le hiéroglyphe têtu', [['pip', 'Ce hiéroglyphe dit « Pip est un génie ».'], ['dart', 'Il dit « Pip a pris mon sandwich ».'], ['nilo', 'Il dit les deux. Il est très bavard.'], ['nar', 'Le hiéroglyphe clignote, fier de lui.', 'bloom']]],
    [17, 'Le pingouin au volant', [['nilo', 'Le pingouin a trouvé un traîneau.'], ['pip', 'Il sait conduire ?'], ['nar', 'Le traîneau part sans lui. Le pingouin court derrière, très digne.', 'zoom'], ['dart', 'Il a l\'air d\'avoir le permis.']]],
    [18, 'La plante qui fait la tête', [['pip', 'Cette fleur a changé de couleur quand je lui ai parlé.'], ['nilo', 'Tu lui as dit quoi ?'], ['pip', 'Que j\'aimais mieux la rose.'], ['nar', 'La fleur devient rouge. Elle part en pétales offensés.', 'bloom']]],
    [19, 'Le garde et la herse', [['brasier', 'Une herse, ça se lève et ça se baisse. Pas de surprise.'], ['nar', 'La herse se lève, puis se baisse sur le chapeau de Dart.', 'shake'], ['dart', 'J\'accuse la herse.'], ['scorie', 'La herse plaide non coupable.']]],
    [20, 'Le dernier crabe', [['pip', 'Un crabe me suit depuis dix chapitres.'], ['dart', 'C\'est le même ?'], ['pip', 'Il porte mon chapeau de secours.'], ['nar', 'Le crabe sort une carte vierge, la plie en deux et la range. Il a tout vu.', 'zoom']]]
  ];
  const bgOf = (c) => {
    for (const n of c.nodes) { const st = A.story[n.pre] || A.story[n.s]; const l = st && st.lines && st.lines.find((x) => x[0] === '@'); if (l) return l[1]; }
    return 'day';
  };
  F.forEach(([id, title, lines]) => {
    const c = A.chapters.find((x) => x.id === id); if (!c) return;
    const key = 'fun_' + id; A.story[key] = fun(title, [['@', bgOf(c), 4]].concat(lines));
    const trials = c.nodes.filter((n) => n.kind === 'trial' && n.id !== (c.nodes.find((m) => m.kind === 'boss' || m.end) || {}).id);
    const host = trials[2] || trials[0]; if (host) host.after = (host.after || []).concat(key);
  });
  /* carton de titre au début de chaque chapitre (à partir du 3), joué avec la première scène */
  A.chapters.forEach((c) => {
    if (c.id < 3 || c.label) return;
    const first = c.nodes.find((n) => n.kind === 'story' && A.story[n.s]); if (!first) return;
    const st = A.story[first.s]; if (st.lines.some((l) => l[0] === '!')) return;
    const at = st.lines[0] && st.lines[0][0] === '@' ? 1 : 0;
    st.lines.splice(at, 0, ['!', 'CHAPITRE ' + c.id, c.name]);
  });
})();
