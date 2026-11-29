/* v71 : beaucoup plus de titres « normaux » (ils ne disparaissent jamais). Les titres de saison sont dans season.js. */
(function () {
  const n0 = (o, k) => (o && o[k]) || 0;
  const ex = (k) => (s) => n0(s.ex, k), dk = (k) => (s) => n0(s.dk, k);
  /* [ce qu'il faut faire avec {n}, compteur, [[titre, objectif], …]] */
  const LADDERS = [
    ['Terminer {n} parties', (s) => s.played, [['Nouveau venu', 3], ['Habitué du tapis', 25], ['Pilier de table', 100], ['Vieux briscard', 400], ['Monument', 1200]]],
    ['Gagner {n} parties', (s) => s.wins, [['Première gloire', 3], ['Gagneur', 20], ['Champion du salon', 60], ['Terreur des tables', 200], ['Roi incontesté', 750]]],
    ['Réussir {n} trios', (s) => s.trios, [['Cueilleur de trios', 10], ['Artisan du trio', 75], ['Maître du trio', 300], ['Grand sorcier', 1500], ['Dieu du trio', 6000]]],
    ['Retourner {n} cartes', (s) => s.flips, [['Curieux des cartes', 100], ['Doigts agiles', 600], ['Mains de velours', 2500], ['Tourbillon', 10000], ['Main légendaire', 50000]]],
    ['Gagner {n} fois avec un trio de 7', (s) => s.sevens, [['Petit veinard', 2], ['Ami du 7', 8], ['Seigneur du 7', 40], ['Septième ciel', 120]]],
    ['Gagner {n} fois sans aucun raté', (s) => s.perfect, [['Précis', 1], ['Œil de lynx', 5], ['Sans bavure', 30], ['Parfait absolu', 80]]],
    ['Gagner {n} fois en moins de 4 minutes', (s) => s.fast, [['Pressé', 2], ['Éclair', 10], ['Bolide', 50], ['Mur du son', 150]]],
    ['Gagner {n} fois quand les autres ont 1 trio ou moins', (s) => s.crush, [['Costaud', 3], ['Bulldozer', 12], ['Raz-de-marée', 60], ['Tyran des tables', 150]]],
    ['Gagner {n} parties en équipe', (s) => s.teamWins, [['Bon copain', 3], ['Coéquipier en or', 15], ['Chef de meute', 80], ['Légende d\'équipe', 200]]],
    ['Gagner {n} parties en ligne', (s) => s.onlineWins, [['Connecté', 3], ['Duelliste', 20], ['Vedette en ligne', 120], ['Phénomène mondial', 300]]],
    ['Organiser {n} parties en ligne', (s) => s.hosted, [['Hôte sympa', 3], ['Maître de maison', 20], ['Grand organisateur', 80]]],
    ['Battre {n} fois des bots Difficile', (s) => n0(s.lvW, 'hard'), [['Défieur', 3], ['Casse-circuits', 25], ['Roi des robots', 120]]],
    ['Se connecter {n} jours', (s) => s.logTotal, [['De passage', 3], ['Fidèle au poste', 14], ['Pensionnaire', 60], ['Gardien des lieux', 200], ['Éternel', 365]]],
    ['Se connecter {n} jours de suite', (s) => s.logBest, [['Régulier', 3], ['Semaine pleine', 7], ['Increvable', 30], ['Flamme éternelle', 100]]],
    ['Réussir {n} remontadas', ex('comeback'), [['Jamais fini', 2], ['Roi du retour', 30], ['Miraculé', 80]]],
    ['Faire {n} trios pris dans les mains', ex('steal'), [['Chapardeur', 3], ['Monte-en-l\'air', 25], ['Prince des voleurs', 120]]],
    ['Faire {n} trios du centre', ex('center'), [['Pêcheur du centre', 3], ['Gardien du milieu', 25], ['Empereur du centre', 80]]],
    ['Faire {n} fois deux trios à la suite', ex('combo'), [['Doublé', 3], ['En rafale', 30], ['Mitraillette', 100]]],
    ['Faire le premier trio {n} fois', ex('first'), [['Lève-le-doigt', 5], ['Premier de cordée', 50], ['Toujours premier', 250]]],
    ['Terminer {n} tournois', dk('tf'), [['Compétiteur', 1], ['Routier des tournois', 10], ['Vétéran d\'arène', 50]]],
    ['Gagner {n} tournois', dk('tw'), [['Vainqueur de coupe', 1], ['Collectionneur d\'or', 10], ['Empereur', 40]]],
    ['Réussir {n} défis', () => (window.TPDefis ? TPDefis.done() : 0), [['Relève le défi', 25], ['Chasseur de défis', 250], ['Dévoreur de défis', 1500], ['Maître des défis', 6000], ['Les 25 000', 25000]]],
    ['Gagner {n} objets du livret', () => (window.TPDefis ? TPDefis.objects() : 0), [['Chineur', 1], ['Brocanteur', 10], ['Antiquaire', 40], ['Conservateur', 70], ['Gardien du livret', 100]]]
  ];
  const THEME_NAMES = { neon: 'Étoile du néon', haunt: 'Chasseur de fantômes', xmas: 'Lutin en chef', easter: 'Chasseur d\'œufs', love: 'Cœur d\'artichaut', beach: 'Maître nageur', ski: 'Roi des pistes', hell: 'Diable au corps', jungle: 'Roi de la jungle', space: 'Cosmonaute', pirates: 'Capitaine pirate', cyber: 'Pirate du réseau', west: 'Shérif', castle: 'Châtelain', ocean: 'Loup de mer', candy: 'Bec sucré', egypt: 'Pharaon', dino: 'Dompteur de dinos' };
  function list(s) {
    const out = [], add = (name, hint, v, need) => out.push({ name, hint, ok: v >= need, v: Math.min(v, need), need, x: true });
    LADDERS.forEach((l) => { const v = l[1](s) || 0; l[2].forEach((t) => add(t[0], l[0].replace('{n}', t[1]).replace(/^(.*\b)1 (tournoi|objet)s\b/, '$11 $2'), v, t[1])); });
    for (let i = 1; i <= 12; i++) add('Fan du ' + i, 'Réussir 30 trios de ' + i, n0(s.num, i), 30);
    Object.keys(THEME_NAMES).forEach((t) => add(THEME_NAMES[t], 'Gagner 15 parties sur la table ' + (window.TPTr && TPTr.THN[t] ? TPTr.THN[t][1] : t), n0(s.thW, t), 15));
    return out;
  }
  window.TPTitles = { list };
})();
