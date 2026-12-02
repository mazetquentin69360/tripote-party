/* Mode Aventure : scènes « chaos total » (chapitres 4 à 20, un chapitre sur deux). Tout part en vrille, sans rapport avec l'intrigue. */
(function () {
  const A = window.TPADV; if (!A) return;
  const C = [
    [4, 'Le singe a pris le volant', [['nar', 'Un singe vient de s\'asseoir sur la charrette. Elle n\'avait pas de moteur.'], ['pip', 'Pourquoi on avance ?', 'shake'], ['nilo', 'Parce qu\'il a vendu la charrette à une liane.', 'quake'], ['dart', 'La liane roule vite ?'], ['nar', 'Tout le monde crie. Le singe klaxonne avec une banane.', 'flash']]],
    [6, 'Le désert est en solde', [['crouton', 'Tout est à moitié prix : le sable, le soleil, les mirages.'], ['pip', 'Je prends dix mirages.', 'bloom'], ['dart', 'Ils sont faux.'], ['crouton', 'Alors ils sont deux fois moins chers.'], ['nar', 'Un chameau arrive avec un caddie. Il a une liste.', 'shake'], ['nilo', 'Il a ma liste. Il a MA liste.', 'quake']]],
    [8, 'Le saloon explose de joie', [['nar', 'Quelqu\'un a crié « tournée générale ». Quelqu\'un d\'autre a compris « tournoi ».'], ['dart', 'Pourquoi tout le monde fait des pompes ?', 'shake'], ['pip', 'Le barman distribue des médailles en carton.'], ['nilo', 'J\'en ai gagné trois. Je ne sais pas pourquoi.', 'bloom'], ['nar', 'Le piano s\'envole par la fenêtre. Personne ne s\'en étonne.', 'quake']]],
    [10, 'Guerre de bonbons', [['nar', 'Un bonbon en a touché un autre. Ça a mal tourné.'], ['pip', 'Les gélifiés attaquent par la gauche !', 'shake'], ['crouton', 'Je suis du côté du caramel.'], ['nilo', 'Il n\'y a pas de côté du caramel.', 'flash'], ['nar', 'Une pluie de confettis ferme la bataille. Tout le monde est collant.', 'bloom']]],
    [12, 'Les engrenages font grève', [['nar', 'Chaque engrenage a posé ses dents sur la table.'], ['dart', 'Ils veulent plus de graisse.'], ['pip', 'Et moins de tic-tac.'], ['nilo', 'Le grand ressort a démissionné. Il a sauté par la fenêtre.', 'shake'], ['nar', 'La ville entière fait « boing ». C\'est la seule chose qu\'elle sait faire.', 'quake']]],
    [14, 'Ton reflet fait n\'importe quoi', [['nar', 'Ton reflet vient de te tirer la langue. Dans le miroir. Sans toi.'], ['pip', 'Il danse. Tu ne danses pas.', 'glitch'], ['dart', 'Il a signé un contrat avec le miroir d\'à côté.'], ['nilo', 'Il demande le droit à l\'image.', 'flash'], ['nar', 'Les miroirs se mettent à applaudir. Un seul se casse de rire.', 'shake']]],
    [16, 'Le dragon a oublié pourquoi', [['nar', 'Le dragon respire profondément. Il s\'arrête.'], ['dart', 'Il va cracher du feu ?', 'ember'], ['nar', 'Le dragon éternue. Un tout petit nuage de farine.'], ['pip', 'On va faire des crêpes.', 'bloom'], ['nilo', 'Je sais pas qui est le plus déçu : lui ou nous.'], ['nar', 'Une crêpe vole. Elle ne retombera jamais.', 'zoom']]],
    [18, 'Le grand concours de grimaces', [['crouton', 'Je lance le concours. Le premier qui rit perd.'], ['pip', 'Je ne rirai pas.'], ['nar', 'Dart fait une grimace. Pip tient trois secondes.', 'shake'], ['nilo', 'Il a ri. Il a ri en plein milieu de sa phrase.', 'flash'], ['nar', 'Le juge, un coussin, déclare tout le monde gagnant. Il est cousu de bonnes intentions.', 'bloom']]],
    [20, 'Le dernier éternuement', [['nar', 'Avant l\'ultime épreuve, la Marée prend une grande inspiration.'], ['pip', 'Elle va tout engloutir !', 'quake'], ['nar', 'Elle éternue. Une mouette en tombe, un peu vexée.', 'shake'], ['dart', 'La mouette demande un mouchoir.'], ['nilo', 'On peut lui donner ton chapeau, Pip ?', 'flash'], ['nar', 'Le chapeau devient une barque. Tout le monde y monte. Personne ne sait pourquoi.', 'zoom']]]
  ];
  const bgOf = (c) => { for (const n of c.nodes) { const st = A.story[n.pre] || A.story[n.s]; const l = st && st.lines && st.lines.find((x) => x[0] === '@'); if (l) return l[1]; } return 'day'; };
  C.forEach(([id, title, lines]) => {
    const c = A.chapters.find((x) => x.id === id); if (!c) return;
    const key = 'chaos_' + id; A.story[key] = { type: 'funny', title: '💥 ' + title, lines: [['@', bgOf(c), 12]].concat(lines) };
    const boss = c.nodes.find((m) => m.kind === 'boss' || m.end) || {};
    const trials = c.nodes.filter((n) => n.kind === 'trial' && n.id !== boss.id), host = trials[4] || trials[trials.length - 1];
    if (host) host.after = (host.after || []).concat(key);
  });
})();
