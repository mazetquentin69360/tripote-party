/* v70 : 25 000 défis rangés par catégorie et livret des 100 objets (un seul objet par jour).
   Les compteurs partent de zéro à l'arrivée de la v70 : S.dk = compteurs, S.dc = niveaux finis par série. */
(function () {
  const $ = (q) => document.querySelector(q);
  const TOTAL = 25000;
  const TH = ['neon', 'haunt', 'xmas', 'easter', 'love', 'beach', 'ski', 'hell', 'jungle', 'space', 'pirates', 'cyber', 'west', 'castle', 'ocean', 'candy', 'egypt', 'dino'];
  const thn = (t) => (window.TPTr && TPTr.THN[t] ? TPTr.THN[t] : ['🎨', t]);
  const WD = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const LV = [['easy', '🙂', 'Facile'], ['medium', '😎', 'Moyen'], ['hard', '😈', 'Difficile'], ['expert', '🧠', 'Très dur']];
  const PL = [3, 4, 5, 6], NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const SLOT = [['am', '🌅', 'le matin (5 h – 12 h)'], ['md', '🥪', 'le midi (12 h – 14 h)'], ['pm', '🌤️', 'l\'après-midi (14 h – 18 h)'], ['ev', '🌆', 'le soir (18 h – 22 h)'], ['nt', '🌙', 'la nuit (22 h – 5 h)']];

  /* ── séries : [clé, catégorie, icône, texte avec {n}, pas] ; pas = écart entre deux niveaux (0 = +1) ── */
  const SER = [];
  const add = (cat, key, icon, text, step) => SER.push({ key, cat, icon, text, step });
  /* Tournois */
  add('Tournois', 'tr', '🏆', 'Jouer {n} manches de tournoi', 1); add('Tournois', 'trw', '🎯', 'Gagner {n} manches de tournoi', .5); add('Tournois', 'tf', '🏁', 'Terminer {n} tournois', .25); add('Tournois', 'tw', '👑', 'Gagner {n} tournois', 0);
  [3, 5, 7, 10].forEach((n) => { add('Tournois', 'tf' + n, '🏁', 'Terminer {n} tournois en ' + n, 0); add('Tournois', 'tw' + n, '🥇', 'Gagner {n} tournois en ' + n, 0); add('Tournois', 'tr' + n, '🎲', 'Jouer {n} manches dans des tournois en ' + n, .4); });
  [['most', 'au plus grand nombre de victoires'], ['first', 'en manches gagnantes']].forEach((k) => { add('Tournois', 'tf_' + k[0], '🏁', 'Terminer {n} tournois ' + k[1], 0); add('Tournois', 'tw_' + k[0], '🥇', 'Gagner {n} tournois ' + k[1], 0); });
  [['solo', 'solo'], ['team', 'en équipe']].forEach((k) => { add('Tournois', 'tr_' + k[0], '🎲', 'Jouer {n} manches de tournoi ' + k[1], .4); add('Tournois', 'tf_' + k[0], '🏁', 'Terminer {n} tournois ' + k[1], 0); add('Tournois', 'tw_' + k[0], '🥇', 'Gagner {n} tournois ' + k[1], 0); });
  /* Connexion */
  add('Connexion', 'lg', '📅', 'Se connecter {n} jours', 0); add('Connexion', 'lgrow', '🔥', 'Se connecter {n} jours de suite', 0); add('Connexion', 'lg7', '🎁', 'Finir {n} séries de 7 jours', 0);
  add('Connexion', 'lgbo', '⚡', 'Se connecter {n} jours boostés', 0); add('Connexion', 'lgwe', '🛋️', 'Se connecter {n} jours de week-end', 0);
  WD.forEach((d, i) => add('Connexion', 'lg_' + i, '📆', 'Se connecter {n} fois un ' + d, 0));
  add('Connexion', 'bp', '⚡', 'Terminer {n} parties un jour boosté', .5); add('Connexion', 'bw', '⚡', 'Gagner {n} parties un jour boosté', .3);
  /* Parties */
  add('Parties', 'p', '🎮', 'Terminer {n} parties', 1.5); add('Parties', 'w', '🏆', 'Gagner {n} parties', 1); add('Parties', 'min', '⏱️', 'Jouer {n} minutes', 6); add('Parties', 'fl', '🃏', 'Retourner {n} cartes', 20);
  add('Parties', 'fast', '🚀', 'Gagner {n} fois en moins de 4 minutes', .25); add('Parties', 'long', '⏳', 'Finir {n} parties de plus de 12 minutes', .25);
  PL.forEach((p) => { add('Parties', 'pp' + p, '👥', 'Terminer {n} parties à ' + p + ' joueurs', .7); add('Parties', 'pw' + p, '🏆', 'Gagner {n} parties à ' + p + ' joueurs', .4); });
  /* Exploits */
  [['perf', '🎯', 'Gagner {n} fois sans aucun raté', 0], ['calm', '🧊', 'Gagner {n} fois avec 2 ratés ou moins', .2], ['crush', '💪', 'Gagner {n} fois quand les autres ont 1 trio ou moins', .2], ['back', '🪃', 'Réussir {n} remontadas', 0],
    ['first', '🥇', 'Faire le premier trio {n} fois', .5], ['combo', '🔁', 'Faire {n} fois deux trios à la suite', .25], ['center', '🎯', 'Faire {n} trios du centre', .25], ['own', '🤲', 'Faire {n} trios avec 2 cartes de ta main', .4],
    ['steal', '🥷', 'Faire {n} trios pris dans les mains', .25], ['spread', '🧩', 'Faire {n} trios venant de 3 endroits', .3], ['s3', '⚡', 'Réussir {n} séries de 3 victoires', 0], ['diff', '🌈', 'Gagner {n} fois avec 3 numéros différents', .2],
    ['big', '🐘', 'Gagner {n} fois avec trois trios de 9 ou plus', 0], ['small', '🐜', 'Gagner {n} fois avec trois trios de 3 ou moins', 0], ['seven', '7️⃣', 'Gagner {n} fois avec un trio de 7', .2]].forEach((x) => add('Exploits', x[0], x[1], x[2], x[3]));
  /* Trios et numéros */
  add('Trios', 't', '✨', 'Réussir {n} trios', 4); add('Trios', 'tlow', '🐜', 'Réussir {n} trios de 1 à 4', 1.2); add('Trios', 'tmid', '🎲', 'Réussir {n} trios de 5 à 8', 1.2); add('Trios', 'thigh', '🐘', 'Réussir {n} trios de 9 à 12', 1.2);
  NUMS.forEach((n) => {
    add('Trios', 'n' + n, '✨', 'Réussir {n} trios de ' + n, .5); add('Trios', 'nw' + n, '🏆', 'Gagner {n} parties avec un trio de ' + n, .2); add('Trios', 'no' + n, '🌐', 'Réussir {n} trios de ' + n + ' en ligne', .1); add('Trios', 'nt' + n, '🤝', 'Réussir {n} trios de ' + n + ' en équipe', .1);
    LV.forEach((l) => add('Numéros × bots', 'nl' + n + '_' + l[0], l[1], 'Réussir {n} trios de ' + n + ' contre des bots ' + l[2], .15));
    PL.forEach((p) => add('Numéros × joueurs', 'np' + n + '_' + p, '👥', 'Réussir {n} trios de ' + n + ' à ' + p + ' joueurs', .15));
    WD.forEach((d, i) => add('Calendrier', 'nd' + n + '_' + i, '📅', 'Réussir {n} trios de ' + n + ' un ' + d, .05));
  });
  /* Équipes, en ligne, bots */
  add('Équipes', 'ep', '🤝', 'Terminer {n} parties en équipe', .8); add('Équipes', 'ew', '🥳', 'Gagner {n} parties en équipe', .5); add('Équipes', 'et', '✨', 'Réussir {n} trios en équipe', 2); add('Équipes', 'pas', '🎁', 'Réussir {n} passes décisives', .5); add('Équipes', 'mvp', '🌟', 'Être MVP {n} fois', .25); add('Équipes', 'mis', '🎯', 'Réussir {n} missions d\'équipe', .3);
  [4, 6].forEach((p) => { add('Équipes', 'ep' + p, '👥', 'Terminer {n} parties en équipe à ' + p, .4); add('Équipes', 'ew' + p, '🏅', 'Gagner {n} parties en équipe à ' + p, .25); });
  add('En ligne', 'op', '🌐', 'Terminer {n} parties en ligne', 1); add('En ligne', 'ow', '🌍', 'Gagner {n} parties en ligne', .6); add('En ligne', 'oh', '🏠', 'Organiser {n} parties en ligne', .4); add('En ligne', 'ot', '✨', 'Réussir {n} trios en ligne', 2);
  PL.forEach((p) => { add('En ligne', 'op' + p, '👥', 'Terminer {n} parties en ligne à ' + p, .3); add('En ligne', 'ow' + p, '🏆', 'Gagner {n} parties en ligne à ' + p, .15); });
  WD.forEach((d, i) => add('En ligne', 'od' + i, '📅', 'Terminer {n} parties en ligne un ' + d, .15));
  LV.forEach((l) => {
    add('Bots', 'bp_' + l[0], l[1], 'Terminer {n} parties contre des bots ' + l[2], .8); add('Bots', 'bw_' + l[0], l[1], 'Gagner {n} parties contre des bots ' + l[2], .5); add('Bots', 'bt_' + l[0], l[1], 'Réussir {n} trios contre des bots ' + l[2], 1.5); add('Bots', 'bf_' + l[0], l[1], 'Gagner {n} fois sans raté contre des bots ' + l[2], 0);
    PL.forEach((p) => add('Bots', 'bl_' + l[0] + p, l[1], 'Gagner {n} parties contre des bots ' + l[2] + ' à ' + p, .15));
    WD.forEach((d, i) => add('Calendrier', 'bd_' + l[0] + i, l[1], 'Gagner {n} parties un ' + d + ' contre des bots ' + l[2], .05));
  });
  /* Horaires et jours */
  SLOT.forEach((s) => { add('Calendrier', 'hp_' + s[0], s[1], 'Terminer {n} parties ' + s[2], .6); add('Calendrier', 'hw_' + s[0], s[1], 'Gagner {n} parties ' + s[2], .35); add('Calendrier', 'ht_' + s[0], s[1], 'Réussir {n} trios ' + s[2], 1.5); });
  WD.forEach((d, i) => { add('Calendrier', 'dp' + i, '📅', 'Terminer {n} parties un ' + d, .5); add('Calendrier', 'dw' + i, '🏆', 'Gagner {n} parties un ' + d, .3); add('Calendrier', 'dt' + i, '✨', 'Réussir {n} trios un ' + d, 1.2); });
  /* Tables */
  TH.forEach((t) => {
    const I = () => thn(t)[0], N = thn(t)[1], on = ' sur la table ' + N, T = (key, text, step, cat) => add(cat || 'Tables', key + '_' + t, I(), text, step);
    T('gp', 'Terminer {n} parties' + on, .6); T('gw', 'Gagner {n} parties' + on, .35); T('gt', 'Réussir {n} trios' + on, 1.5); T('go', 'Gagner {n} parties en ligne' + on, .15); T('ge', 'Gagner {n} parties en équipe' + on, .15); T('gf', 'Gagner {n} fois en moins de 4 minutes' + on, .05);
    NUMS.forEach((n) => add('Tables × numéros', 'gn' + n + '_' + t, I(), 'Réussir {n} trios de ' + n + on, .1));
    LV.forEach((l) => add('Tables × bots', 'gl_' + t + '_' + l[0], I(), 'Gagner {n} parties contre des bots ' + l[2] + on, .1));
    PL.forEach((p) => add('Tables × joueurs', 'gj' + p + '_' + t, I(), 'Gagner {n} parties à ' + p + ' joueurs' + on, .1));
  });
  /* exactement 25 000 : les niveaux sont répartis entre les séries */
  const base = Math.floor(TOTAL / SER.length), extra = TOTAL - base * SER.length;
  SER.forEach((x, i) => { x.levels = base + (i < extra ? 1 : 0); });
  /* « 1 parties » → « 1 partie » */
  const label = (x, n) => { const t = x.text.replace('{n}', n); return n === 1 ? t.replace(/\b1 (tournois|parties|manches|trios|jours|minutes|cartes|passes|missions|remontadas|séries)( décisives| boostés)?/, (m, w, a) => '1 ' + w.slice(0, -1) + (a ? a.slice(0, -1) : '')) : t; };
  const byKey = {}; SER.forEach((x) => { byKey[x.key] = x; });
  /* objectif du niveau i (1, 2, 3…) : toujours plus haut que le précédent */
  const need = (x, i) => i + Math.round(x.step * i * (i + 1) / 2);
  const DIFF = [['Facile', .15, 1], ['Moyen', .35, 2], ['Difficile', .6, 3], ['Très dur', .85, 4], ['Extrême', 1.01, 5]];
  const diff = (x, i) => DIFF.find((d) => (i - 1) / x.levels < d[1]);
  const CATS = ['Tournois', 'Connexion', 'Parties', 'Trios', 'Exploits', 'Équipes', 'En ligne', 'Bots', 'Calendrier', 'Tables', 'Tables × numéros', 'Tables × bots', 'Tables × joueurs', 'Numéros × bots', 'Numéros × joueurs'];

  const up = (s, k, n) => { if (n === undefined) n = 1; if (n && byKey[k]) s.dk[k] = (s.dk[k] || 0) + n; };
  /* fait avancer les séries ; récompense : points de saison (1 à 5 selon la difficulté), 2 jetons tous les 10 niveaux */
  function evaluate(s, keys) {
    let n = 0, tk = 0, last = '';
    (keys || Object.keys(s.dk)).forEach((k) => {
      const x = byKey[k]; if (!x) return; let l = s.dc[k] || 0; const v = s.dk[k] || 0;
      while (l < x.levels && v >= need(x, l + 1)) { l++; n++; if (l % 10 === 0) tk += 2; last = label(x, need(x, l)); }
      if (l) s.dc[k] = l;
    });
    if (!n) return [];
    s.bonusXp = (s.bonusXp || 0) + 2 * n;
    const msgs = []; if (tk) { tk = TPTr.gain(tk); s.tk += tk; }
    const r = window.TPSeason ? TPSeason.defis(n) : { pts: 0, ranks: [] };
    msgs.push((n === 1 ? '🎯 Défi réussi : ' + last : '🎯 ' + n + ' défis réussis') + ' · +' + 2 * n + ' XP' + (r.pts ? ' · +' + r.pts + ' pt' + (r.pts > 1 ? 's' : '') + ' de saison' : '') + (tk ? ' · +' + tk + ' 🪙' : ''));
    return msgs.concat(r.ranks);
  }
  const done = () => { const s = TPTr.get(); return SER.reduce((a, x) => a + Math.min(x.levels, s.dc[x.key] || 0), 0); };

  /* connexion du jour */
  function login(s) {
    const d = new Date(), dow = d.getDay();
    up(s, 'lg'); up(s, 'lg_' + dow); if (dow === 0 || dow === 6) up(s, 'lgwe'); if (TPTr.boosted()) up(s, 'lgbo'); if (s.logN === 7) up(s, 'lg7');
    if (s.logRow > (s.dk.lgrow || 0)) s.dk.lgrow = s.logRow;
    evaluate(s).forEach((m) => TPTr.say(m));
  }

  /* ── Livret des 100 objets ── */
  /* [icône, nom, condition]. Toutes demandent une victoire. h = bots Difficile minimum, x = bots Très dur, p = nombre de joueurs, m = ratés maximum,
     s = durée maximum (secondes), n = trios obligatoires, t = table, e = en équipe, o = en ligne, back/first/combo/center/steal/spread/diff/big/small/crush */
  const OBJ = [
    ['🍳', 'Casserole', { h: 1 }], ['🛞', 'Roue de carrosse', { h: 1, p: 6 }], ['🩰', 'Ballerines', { m: 2 }], ['🪑', 'Chaise à bascule', { s: 240 }], ['🕰️', 'Vieille horloge', { n: [12] }],
    ['🔑', 'Clé rouillée', { n: [7] }], ['🏮', 'Lanterne', { t: 'haunt', h: 1 }], ['🎻', 'Violon', { first: 1, h: 1 }], ['🧭', 'Boussole', { t: 'pirates', m: 4 }], ['⚓', 'Ancre', { t: 'ocean', h: 1 }],
    ['🪓', 'Hachette', { crush: 1 }], ['🧸', 'Ours en peluche', { small: 1 }], ['🏺', 'Amphore', { t: 'egypt', h: 1 }], ['🪆', 'Poupée russe', { diff: 1, h: 1 }], ['🎩', 'Haut-de-forme', { x: 1 }],
    ['☂️', 'Parapluie', { back: 1 }], ['🔭', 'Longue-vue', { t: 'space', h: 1 }], ['🪗', 'Accordéon', { combo: 1, h: 1 }], ['🧲', 'Aimant', { center: 1, h: 1 }], ['🥾', 'Botte de randonnée', { t: 'jungle', h: 1 }],
    ['🛶', 'Canoë', { t: 'beach', m: 3 }], ['🛷', 'Luge', { t: 'ski', s: 270 }], ['🔔', 'Cloche', { t: 'xmas', h: 1 }], ['🥚', 'Œuf peint', { t: 'easter', m: 3 }], ['💌', 'Lettre d\'amour', { t: 'love', h: 1 }],
    ['🔱', 'Trident', { t: 'hell', x: 1 }], ['🤠', 'Chapeau de cow-boy', { t: 'west', h: 1 }], ['🛡️', 'Bouclier', { t: 'castle', h: 1 }], ['🍭', 'Sucette géante', { t: 'candy', h: 1 }], ['🦴', 'Os de dinosaure', { t: 'dino', h: 1 }],
    ['💾', 'Disquette', { t: 'cyber', h: 1 }], ['🪩', 'Boule à facettes', { t: 'neon', x: 1 }], ['🕯️', 'Chandelier', { h: 1, m: 3 }], ['🧵', 'Bobine de fil', { spread: 1, h: 1 }], ['🪡', 'Aiguille en or', { m: 0 }],
    ['🎺', 'Trompette', { p: 6, s: 360 }], ['🥁', 'Tambour', { p: 5, h: 1 }], ['🪘', 'Djembé', { e: 1, p: 4, h: 1 }], ['🎲', 'Dé géant', { e: 1, p: 6, h: 1 }], ['🪁', 'Cerf-volant', { s: 180 }],
    ['⏳', 'Sablier', { s: 150 }], ['🧨', 'Pétard', { s: 120 }], ['🪜', 'Échelle', { n: [10, 11] }], ['🧺', 'Panier en osier', { n: [1, 2] }], ['🫖', 'Théière', { n: [5, 6] }],
    ['🪞', 'Miroir', { n: [11, 12] }], ['🧳', 'Valise', { p: 4, h: 1, m: 4 }], ['📻', 'Poste de radio', { o: 1 }], ['☎️', 'Téléphone à cadran', { o: 1, p: 4 }], ['📯', 'Cor de chasse', { o: 1, m: 3 }],
    ['🎠', 'Cheval de manège', { o: 1, s: 270 }], ['🪃', 'Boomerang', { back: 1, h: 1 }], ['🗝️', 'Passe-partout', { steal: 1 }], ['🔒', 'Cadenas', { steal: 1, h: 1 }], ['🧰', 'Caisse à outils', { big: 1 }],
    ['🪙', 'Doublon ancien', { n: [7], h: 1 }], ['💍', 'Bague', { n: [7], x: 1 }], ['👑', 'Couronne', { x: 1, p: 6 }], ['🗡️', 'Dague', { x: 1, first: 1 }], ['🏹', 'Arc', { x: 1, m: 3 }],
    ['🔮', 'Boule de cristal', { x: 1, diff: 1 }], ['🧪', 'Fiole', { x: 1, s: 300 }], ['⚗️', 'Alambic', { x: 1, combo: 1 }], ['🧿', 'Amulette', { x: 1, back: 1 }], ['🏆', 'Vieille coupe', { x: 1, crush: 1 }],
    ['🪔', 'Lampe à huile', { x: 1, m: 1 }], ['🛎️', 'Sonnette d\'hôtel', { first: 1, s: 210 }], ['🧯', 'Extincteur', { t: 'hell', m: 2 }], ['🪣', 'Seau', { n: [3], h: 1, m: 4 }], ['🧹', 'Balai de sorcière', { t: 'haunt', m: 2 }],
    ['🪤', 'Tapette à souris', { center: 1, s: 270 }], ['🎣', 'Canne à pêche', { t: 'ocean', n: [4] }], ['🥌', 'Pierre de curling', { t: 'ski', m: 2 }], ['⛱️', 'Parasol', { t: 'beach', s: 240 }], ['🚂', 'Locomotive jouet', { combo: 1, s: 270 }],
    ['🛸', 'Maquette de soucoupe', { t: 'space', x: 1 }], ['🗿', 'Statue', { m: 1, h: 1 }], ['🪨', 'Météorite', { t: 'space', n: [9] }], ['🧊', 'Glaçon éternel', { t: 'ski', x: 1 }], ['🌵', 'Cactus en pot', { t: 'west', m: 2 }],
    ['🐚', 'Coquillage', { t: 'beach', n: [2] }], ['🦜', 'Perroquet empaillé', { t: 'pirates', x: 1 }], ['🏰', 'Château miniature', { t: 'castle', x: 1 }], ['🪬', 'Talisman', { t: 'egypt', n: [7] }], ['🥄', 'Louche', { n: [1, 3], h: 1 }],
    ['🧂', 'Salière', { n: [4, 8] }], ['🫕', 'Marmite à fondue', { p: 6, m: 3 }], ['🛴', 'Trottinette', { s: 180, h: 1 }], ['🚲', 'Vieux vélo', { p: 5, s: 270 }], ['🪚', 'Scie', { spread: 1, x: 1 }],
    ['🔨', 'Marteau', { crush: 1, h: 1 }], ['⛓️', 'Chaîne', { combo: 1, first: 1, h: 1 }], ['🎭', 'Masque de théâtre', { e: 1, x: 1 }], ['📜', 'Parchemin', { x: 1, m: 0 }], ['✒️', 'Plume d\'écrivain', { diff: 1, m: 2 }],
    ['🖼️', 'Tableau de maître', { big: 1, h: 1 }], ['🧩', 'Pièce de puzzle', { spread: 1, m: 3 }], ['🎁', 'Coffret mystère', { o: 1, back: 1 }], ['💎', 'Diamant brut', { x: 1, s: 210 }], ['🌟', 'Étoile du shérif', { x: 1, p: 6, m: 2 }]
  ];
  function describe(c) {
    const b = c.x ? ' contre des bots Très dur' : c.h ? ' contre des bots Difficile (ou plus)' : '';
    let t = 'Gagner' + (c.e ? ' en équipe' : '') + (c.o ? ' en ligne' : '') + b + (c.p ? ' à ' + c.p + ' joueurs' : '') + (c.t ? ' sur la table ' + thn(c.t)[1] : '');
    const m = [];
    if (c.n) m.push('en réussissant un trio de ' + c.n.join(' et un trio de '));
    if (c.m !== undefined) m.push(c.m === 0 ? 'sans aucun raté' : 'avec ' + c.m + ' raté' + (c.m > 1 ? 's' : '') + ' maximum');
    if (c.s) m.push('en moins de ' + Math.floor(c.s / 60) + ' min' + (c.s % 60 ? ' ' + (c.s % 60) : ''));
    if (c.first) m.push('en faisant le premier trio'); if (c.combo) m.push('avec deux trios à la suite'); if (c.center) m.push('avec un trio pris au centre'); if (c.steal) m.push('avec un trio pris dans les mains'); if (c.spread) m.push('avec un trio venant de 3 endroits');
    if (c.back) m.push('après avoir eu 2 trios de retard'); if (c.diff) m.push('avec 3 trios de numéros différents'); if (c.big) m.push('avec trois trios de 9 ou plus'); if (c.small) m.push('avec trois trios de 3 ou moins'); if (c.crush) m.push('en laissant aux autres 1 trio maximum');
    return t + (m.length ? ' ' + m.join(', ') : '') + '.';
  }
  function matches(c, g) {
    const mt = g.myTrios || [], ex = g.exp || {};
    if (!g.won) return false;
    if (c.x && (g.online || g.lv !== 'expert')) return false;
    if (c.h && (g.online || (g.lv !== 'hard' && g.lv !== 'expert'))) return false;
    if (c.e && !g.team) return false; if (c.o && !g.online) return false;
    if (c.p && g.players !== c.p) return false; if (c.t && g.theme !== c.t) return false;
    if (c.m !== undefined && !((g.misses || 0) <= c.m && (g.flips || 0) > 0)) return false;
    if (c.s && !(g.dur > 0 && g.dur < c.s)) return false;
    if (c.n && !c.n.every((n) => mt.indexOf(n) >= 0)) return false;
    if (c.first && !ex.first) return false; if (c.combo && !ex.combo) return false; if (c.center && !ex.center) return false; if (c.steal && !ex.steal) return false; if (c.spread && !ex.spread) return false;
    if (c.back && !g.comeback) return false;
    if (c.diff && !(mt.length >= 3 && new Set(mt).size === mt.length)) return false;
    if (c.big && !(mt.length >= 3 && mt.every((n) => n >= 9))) return false; if (c.small && !(mt.length >= 3 && mt.every((n) => n <= 3))) return false;
    if (c.crush && !(!g.team && (g.oppMax || 0) <= 1)) return false;
    return true;
  }
  const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  const owned = (s) => Object.keys(s.obj || {}).filter((k) => s.obj[k]).length;
  const BOOK_TK = 500;
  /* les 100 objets réunis : 500 jetons, une seule fois */
  function full(s) { if (s.flags.obj100 || owned(s) < OBJ.length) return []; s.flags.obj100 = 1; const tk = TPTr.gain(BOOK_TK); s.tk += tk; return ['🎉 Livret complet ! +' + tk + ' 🪙']; }
  /* un seul objet par jour : l'objet visé d'abord, sinon le premier dont le défi est réussi */
  function objects(s, g) {
    if (s.objDay === today()) return [];
    const ok = (i) => !s.obj['o' + i] && matches(OBJ[i][2], g);
    let i = s.objPin > 0 && ok(s.objPin - 1) ? s.objPin - 1 : -1;
    if (i < 0) i = OBJ.findIndex((x, k) => ok(k));
    if (i < 0) return [];
    s.obj['o' + i] = today(); s.objDay = today(); s.bonusXp = (s.bonusXp || 0) + 2; if (s.objPin === i + 1) s.objPin = 0;
    return ['📒 Objet gagné : ' + OBJ[i][0] + ' ' + OBJ[i][1] + ' (' + owned(s) + ' / 100) · +2 XP'].concat(full(s));
  }

  /* fin de partie */
  function game(s, g) {
    const d = new Date(), h = d.getHours(), dow = d.getDay(), mt = g.myTrios || [], w = g.won, p = g.players, t = g.theme, l = g.online ? null : g.lv, ex = g.exp || {};
    const slot = h >= 5 && h < 12 ? 'am' : h >= 12 && h < 14 ? 'md' : h >= 14 && h < 18 ? 'pm' : h >= 18 && h < 22 ? 'ev' : 'nt';
    const U = (k, n) => up(s, k, n), W = (k) => { if (w) U(k); }, nt = mt.length, perfect = w && (g.misses || 0) === 0 && (g.flips || 0) > 0, fast = w && g.dur > 0 && g.dur < 240;
    U('p'); W('w'); s.dkMin = (s.dkMin || 0) + (g.dur || 0); U('min', Math.floor(s.dkMin / 60) - (s.dk.min || 0)); U('fl', g.flips || 0); if (fast) U('fast'); if (g.dur > 720) U('long'); U('pp' + p); W('pw' + p);
    if (perfect) U('perf'); if (w && (g.misses || 0) <= 2) U('calm'); if (w && !g.team && (g.oppMax || 0) <= 1) U('crush'); if (w && g.comeback) U('back');
    ['first', 'combo', 'center', 'own', 'steal', 'spread'].forEach((k) => U(k, ex[k] || 0));
    if (w && s.cur > 0 && s.cur % 3 === 0) U('s3'); if (w && nt >= 3 && new Set(mt).size === nt) U('diff'); if (w && nt >= 3 && mt.every((n) => n >= 9)) U('big'); if (w && nt >= 3 && mt.every((n) => n <= 3)) U('small'); if (w && mt.indexOf(7) >= 0) U('seven');
    U('t', nt);
    mt.forEach((n) => { U(n <= 4 ? 'tlow' : n <= 8 ? 'tmid' : 'thigh'); U('n' + n); W('nw' + n); if (g.online) U('no' + n); if (g.team) U('nt' + n); if (l) U('nl' + n + '_' + l); U('np' + n + '_' + p); U('nd' + n + '_' + dow); if (t) U('gn' + n + '_' + t); });
    if (g.team) { U('ep'); W('ew'); U('et', nt); U('ep' + p); W('ew' + p); }
    if (g.online) { U('op'); W('ow'); if (g.host) U('oh'); U('ot', nt); U('op' + p); W('ow' + p); U('od' + dow); }
    if (l) { U('bp_' + l); W('bw_' + l); U('bt_' + l, nt); if (perfect) U('bf_' + l); W('bl_' + l + p); W('bd_' + l + dow); }
    U('hp_' + slot); W('hw_' + slot); U('ht_' + slot, nt); U('dp' + dow); W('dw' + dow); U('dt' + dow, nt);
    if (t) { U('gp_' + t); W('gw_' + t); U('gt_' + t, nt); if (g.online) W('go_' + t); if (g.team) W('ge_' + t); if (fast) U('gf_' + t); if (l) W('gl_' + t + '_' + l); W('gj' + p + '_' + t); }
    if (TPTr.boosted()) { U('bp'); W('bw'); }
    const tr = g.tour;
    if (tr) {
      const mode = g.team ? 'team' : 'solo';
      U('tr'); U('tr' + tr.n); U('tr_' + mode); if (w) U('trw');
      if (tr.over) { U('tf'); U('tf' + tr.n); U('tf_' + tr.kind); U('tf_' + mode); if (tr.mine) { U('tw'); U('tw' + tr.n); U('tw_' + tr.kind); U('tw_' + mode); } }
    }
    return evaluate(s).concat(objects(s, g));
  }
  /* compteurs d'équipe (passes, MVP, mission) */
  function team(s, r) { up(s, 'pas', r.passes || 0); if (r.mvp) up(s, 'mvp'); if (r.mission) up(s, 'mis'); return evaluate(s, ['pas', 'mvp', 'mis']); }

  /* ── Fenêtre des défis ── */
  let cat = '📅 Du jour', page = 1, only = false, allCats = false;
  const PAGE = 30, OB = '📒 100 objets', DQ = '📅 Du jour', SQ = '🗓️ Saison', MQT = '🌟 Du mois';
  const HOW = {
    '': 'Réussis des défis pour gagner de l’XP. 10 défis réussis = 1 point de saison et 1 XP. 🔒 = pas encore gagné.',
    [DQ]: '5 défis qui changent chaque jour (2 XP et 2 🪙 chacun) et 1 défi en or qui donne 3 points de saison.',
    [SQ]: '100 défis qui repartent à zéro chaque mois. Chacun donne 2 XP.',
    [MQT]: '50 défis liés à la saison du mois. Chacun donne 2 XP.',
    [OB]: 'Un seul objet par jour (+2 XP). Touche « Viser » pour choisir ton défi.',
    'Tournois': 'Jouer, finir et gagner des tournois.',
    'Connexion': 'Ouvrir le jeu : jours de suite, jours de la semaine et jours boostés.',
    'Parties': 'Terminer et gagner des parties, jouer longtemps et retourner des cartes.',
    'Trios': 'Réussir des trios, en général ou avec un numéro précis.',
    'Exploits': 'Les beaux coups : victoire sans raté, retour au score, premier trio…',
    'Équipes': 'Les parties en équipe : victoires, trios et passes.',
    'En ligne': 'Les parties avec d’autres personnes en ligne.',
    'Bots': 'Les parties contre les bots, pour chaque niveau.',
    'Calendrier': 'Jouer à certaines heures et certains jours.',
    'Tables': 'Jouer et gagner sur chaque table (thème).',
    'Tables × numéros': 'Réussir un trio d’un numéro précis sur une table précise.',
    'Tables × bots': 'Gagner contre un niveau de bots sur une table précise.',
    'Tables × joueurs': 'Gagner à un nombre de joueurs précis sur une table précise.',
    'Numéros × bots': 'Réussir un trio d’un numéro précis contre un niveau de bots.',
    'Numéros × joueurs': 'Réussir un trio d’un numéro précis à un nombre de joueurs précis.'
  };
  const MAIN = [DQ, SQ, MQT, OB];
  const SERIE = ' Chaque ligne monte d’un niveau à la fois : 2 XP par défi, et 2 jetons tous les 10 niveaux.';
  const explain = (c) => { const t = HOW[c] || ''; window.TPSet && TPSet.pop(c || '🎯 Les défis', MAIN.includes(c) || !c ? t : t + SERIE); };
  const bar = (v, max) => '<div class="trp"><s style="width:' + Math.min(100, Math.round(v / (max || 1) * 100)) + '%"></s></div>';
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function modal() {
    let m = $('#defism'); if (m) return m;
    m = document.createElement('div'); m.id = 'defism'; m.className = 'modal hidden'; $('#app').appendChild(m);
    m.addEventListener('click', (e) => {
      if (e.target === m || e.target.closest('[data-x]')) { m.classList.add('hidden'); return; }
      const q = e.target.closest('[data-qc]'); if (q) { explain(q.dataset.qc); return; }
      if (e.target.closest('[data-allc]')) { allCats = !allCats; draw(true); return; }
      const c = e.target.closest('[data-dc]'); if (c) { cat = c.dataset.dc; page = 1; allCats = false; draw(); return; }
      if (e.target.closest('[data-more]')) { page++; draw(true); return; }
      if (e.target.closest('[data-todo]')) { only = !only; draw(true); return; }
      const pin = e.target.closest('[data-pin]'); if (pin) { const s = TPTr.get(), v = +pin.dataset.pin; s.objPin = s.objPin === v ? 0 : v; TPTr.save(); draw(true); }
    });
    return m;
  }
  function serHtml() {
    const s = TPTr.get(), list = SER.filter((x) => x.cat === cat), got = list.reduce((a, x) => a + (s.dc[x.key] || 0), 0), tot = list.reduce((a, x) => a + x.levels, 0);
    const rows = list.slice(0, PAGE * page).map((x) => {
      const l = Math.min(x.levels, s.dc[x.key] || 0), end = l >= x.levels, n = need(x, end ? l : l + 1), v = s.dk[x.key] || 0, df = diff(x, end ? l : l + 1);
      return '<div class="trr' + (l ? ' on' : '') + '"><i class="tri">' + (typeof x.icon === 'function' ? x.icon() : x.icon) + '</i><div class="trt"><b>' + (end ? 'Série terminée !' : label(x, n)) + '</b>' + bar(v, n) + '<em>' + Math.min(v, n) + ' / ' + n + ' · niveau ' + l + ' / ' + x.levels + '</em></div><div class="dlv d' + df[2] + '"><span>' + df[0] + '</span><small>2 XP' + (!end && (l + 1) % 10 === 0 ? ' · 2 🪙' : '') + '</small></div></div>';
    });
    return '<p class="tdesc">' + cat + ' : <b>' + got + ' / ' + tot + '</b> défis réussis</p>' + rows.join('') + (list.length > PAGE * page ? '<button type="button" class="big ghost small trmore" data-more="1">Voir plus</button>' : '');
  }
  function objHtml() {
    const s = TPTr.get(), n = owned(s), used = s.objDay === today();
    const order = OBJ.map((x, i) => i).filter((i) => !only || !s.obj['o' + i]).sort((a, b) => (s.objPin === b + 1) - (s.objPin === a + 1));
    return '<div class="objhead"><b>' + n + ' / 100</b>' + bar(n, 100) + '<small class="obj500">' + (s.flags.obj100 ? '🎉 Livret complet : bonus gagné' : '🎁 Les 100 objets = ' + BOOK_TK + ' jetons') + '</small><small>' + (used ? '✅ Objet du jour gagné. Reviens demain.' : 'Un seul objet par jour (+2 XP). Touche « Viser » pour choisir ton défi.') + '</small></div>' +
      '<button type="button" class="objfil' + (only ? ' on' : '') + '" data-todo="1">' + (only ? '✔ ' : '') + 'Seulement ceux qui manquent</button>' +
      order.map((i) => { const o = OBJ[i], got = !!s.obj['o' + i], pin = s.objPin === i + 1; return '<div class="trr obj' + (got ? ' on' : '') + (pin ? ' pin' : '') + '"><i class="tri">' + o[0] + '</i><div class="trt"><b>' + o[1] + '</b><small>' + esc(describe(o[2])) + '</small></div>' + (got ? '<span class="ok">✅</span>' : '<button type="button" data-pin="' + (i + 1) + '">' + (pin ? '🎯 Visé' : 'Viser') + '</button>') + '</div>'; }).join('');
  }
  function draw(keep) {
    const m = modal(), sc = keep && m.querySelector('.sheet') ? m.querySelector('.sheet').scrollTop : 0, was = keep && m.querySelector('.trlist'), ly = was ? was.scrollTop : 0;
    m.innerHTML = '<div class="sheet setsheet v70sheet trsheet"><h3>🎯 Défis <u class="trq qq" data-qc="" aria-label="Explication">?</u> <small>' + done() + ' / ' + TOTAL + '</small></h3><p class="dfrule">🎯 10 défis réussis = <b>1 point</b> de saison + <b>1 XP</b></p><div class="trtabs cats' + (allCats ? ' all' : '') + '">' + MAIN.concat(CATS).map((c) => '<button type="button" class="' + (c === cat ? 'on' : '') + (MAIN.includes(c) ? ' main' : '') + '" data-dc="' + c + '">' + c + ' <u class="trq qq" data-qc="' + c + '" aria-label="Explication">?</u></button>').join('') + '</div><button type="button" class="catmore" data-allc="1">' + (allCats ? '▲ Fermer les catégories' : '📂 Toutes les catégories') + '</button><div class="trlist">' + (cat === OB ? objHtml() : cat === DQ ? TPSQ.dailyHtml() : cat === SQ ? TPSQ.questHtml() : cat === MQT ? TPSQ.monthHtml() : serHtml()) + '</div><div class="okbar"><button type="button" class="big neon small" data-x="1">OK</button></div></div>';
    m.querySelector('.sheet').scrollTop = sc; m.querySelector('.trlist').scrollTop = ly;
  }
  function open(c) { if (c) { cat = c === 'objets' ? OB : c; page = 1; } draw(); modal().classList.remove('hidden'); }
  /* le livret : la collection, vue depuis le profil */
  function book() {
    let m = $('#bookm');
    if (!m) { m = document.createElement('div'); m.id = 'bookm'; m.className = 'modal hidden'; $('#app').appendChild(m); m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-x]')) { m.classList.add('hidden'); return; } const o = e.target.closest('[data-o]'); if (o) { const i = +o.dataset.o; m.querySelector('.bkinfo').innerHTML = '<b>' + OBJ[i][0] + ' ' + OBJ[i][1] + '</b><small>' + (TPTr.get().obj['o' + i] ? '✅ Gagné' : esc(describe(OBJ[i][2]))) + '</small>'; } if (e.target.closest('[data-go]')) { m.classList.add('hidden'); only = true; open('objets'); } }); }
    const s = TPTr.get(), n = owned(s);
    m.innerHTML = '<div class="sheet setsheet v70sheet"><h3>📒 Le Tripotarium <small>' + n + ' / 100</small></h3><p class="tripsub">Le livret des 100 objets</p><p class="tdesc obj500">' + (s.flags.obj100 ? '🎉 Livret complet : bonus gagné' : '🎁 Les 100 objets = ' + BOOK_TK + ' jetons') + '</p><div class="bkinfo"><small>Touche un objet pour voir son défi.</small></div><div class="bkgrid">' + OBJ.map((o, i) => '<button type="button" data-o="' + i + '" class="' + (s.obj['o' + i] ? 'got' : '') + '" aria-label="' + esc(o[1]) + '"><i>' + o[0] + '</i></button>').join('') + '</div><button type="button" class="big ghost small" data-go="1">🎯 Choisir un défi</button><button type="button" class="big neon small" data-x="1">Retour au profil</button></div>';
    m.classList.remove('hidden');
  }
  window.TPDefis = { TOTAL, label, SER, CATS, OBJ, need, describe, matches, game, team, login, evaluate, done, open, book, objects: () => owned(TPTr.get()) };
  const b = $('#btn-defis'); if (b) b.onclick = () => open();
})();
