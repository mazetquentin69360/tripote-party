/* v56 : trophées à 4 niveaux (bronze, argent, or, coupe). Tout est stocké sur ce téléphone (tp_tr = compteurs, tp_trw = déblocages). */
(function () {
  const TIERS = [['bronze', '🥉', 'Bronze'], ['argent', '🥈', 'Argent'], ['or', '🥇', 'Or'], ['coupe', '🏆', 'Coupe']];
  const TH = ['neon', 'haunt', 'xmas', 'easter', 'love', 'beach', 'ski', 'hell', 'jungle', 'space', 'pirates', 'cyber', 'west', 'castle', 'ocean', 'candy', 'egypt', 'dino'];
  const THN = { neon: ['🟣', 'Néon'], haunt: ['🎃', 'Maison hantée'], xmas: ['🎄', 'Noël'], easter: ['🐣', 'Pâques'], love: ['💘', 'Saint-Valentin'], beach: ['🏖️', 'Plage'], ski: ['⛷️', 'Ski'], hell: ['🔥', 'Les Enfers'], jungle: ['🐒', 'Jungle'], space: ['🚀', 'Espace'], pirates: ['🏴‍☠️', 'Pirates'], cyber: ['🤖', 'Cyberpunk'], west: ['🤠', 'Far West'], castle: ['🏰', 'Moyen-Âge'], ocean: ['🐠', 'Océan'], candy: ['🍭', 'Pays des bonbons'], egypt: ['🐪', 'Égypte ancienne'], dino: ['🦖', 'Dinosaures'] };
  const NUMI = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟', '🕚', '🕛'];
  const DEF = () => ({ totPts: -1, own: {}, tk: 0, lg: 0, lgTop: 0, passes: 0, quests: 0, mvps: 0, missions: 0, fullLog: [], played: 0, wins: 0, losses: 0, lossCur: 0, lossBest: 0, trios: 0, sevens: 0, best: 0, cur: 0, six: 0, teamPlayed: 0, teamWins: 0, botWins: 0, online: 0, onlineWins: 0, hosted: 0, fast: 0, long: 0, crush: 0, night: 0, days: [], months: [], dstreak: 0, dbest: 0, today: { d: '', n: 0 }, maxDay: 0, mins: 0, flips: 0, misses: 0, chat: 0, shares: 0, reconn: 0, avatars: 0, names: 0, tuto: 0, tutoDone: 0, bug: 0, quits: 0, trophOpen: 0, themes: [], thW: {}, thP: {}, num: {}, plW: {}, lvW: {}, tW: {}, flags: {}, rec: {}, ex: {}, daily: { d: '', c: {}, done: [] }, weekly: { w: '', c: {}, done: [] }, dailyDone: 0, weeklyDone: 0, fullDays: 0, bonusXp: 0, perfect: 0, noTrio: 0, close: 0, allDiff: 0, big: 0, small: 0, manyMiss: 0, setCh: 0, chests: 0, logDay: 0, logN: 0, logRow: 0, logBest: 0, logTotal: 0, seaId: 0, seaPts: 0, seaBest: 0, seaDay: 0, seaDayPts: 0, mqV: 0, mqDone: 0, dfc: 0, md: {}, mqWon: 0, dk: {}, dc: {}, k: {}, scm: 0, sc: {}, sd: {}, std: {}, sqTot: 0, stTot: 0, dqd: 0, dqc: {}, dqx: {}, dkMin: 0, obj: {}, objDay: 0, objPin: 0 });
  let S = DEF(), W = {};
  const load = () => { try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem('tp_tr'))); } catch (e) { S = DEF(); } try { W = JSON.parse(localStorage.getItem('tp_trw')) || {}; } catch (e) { W = {}; } };
  const save = () => { try { localStorage.setItem('tp_tr', JSON.stringify(S)); localStorage.setItem('tp_trw', JSON.stringify(W)); } catch (e) {} };
  load();
  const n0 = (o, k) => (o && o[k]) || 0;
  const LIST = [];
  const sing = (d, n) => (n === 1 ? d.replace(/\b1 (parties|trios|jours|minutes|cartes|messages|trophées|réglages|thèmes|fois)\b/, (m, w) => '1 ' + (w === 'fois' ? w : w.slice(0, -1))) : d);
  /* série à 4 paliers */
  /* v62 : objectifs beaucoup plus hauts (les trophées déjà gagnés restent) */
  const HARD = { days: [5, 30, 100, 365], dstreak: [3, 7, 21, 45], maxDay: [5, 10, 20, 40], months: [2, 4, 8, 12], themes: [4, 9, 14, 18], streak: [3, 5, 8, 12], lossBest: [3, 5, 8, 12], weeklyDone: [3, 12, 40, 100], lvl: [10, 20, 35, 60], secrets: [1, 3, 5, 7], buy: [3, 25, 70, 130], meta: [30, 120, 350, 700], meta2: [1000, 1600, 2200, 2800], quits: [1, 5, 20, 50], tuto: [1, 3, 8, 20], reconn: [1, 3, 10, 25] };
  const MULT = [5, 6, 6, 8];
  function ser(cat, id, icon, name, desc, val, th) {
    th = HARD[id] || th.map((n, i) => n * MULT[i]);
    th.forEach((n, i) => LIST.push({ id: id + '_' + i, ser: id, cat, icon, name, desc: sing(desc.replace('{n}', n), n), tier: i, need: n, val }));
  }
  /* trophée unique */
  function uni(cat, id, icon, name, desc, tier, test, secret) { LIST.push({ id, cat, icon, name, desc, tier, need: 1, val: (s) => (test(s) ? 1 : 0), secret: !!secret }); }

  /* ── Parties ── */
  ser('Parties', 'played', '🎮', 'Joueur', 'Terminer {n} parties', (s) => s.played, [1, 10, 50, 250]);
  ser('Parties', 'wins', '🏆', 'Vainqueur', 'Gagner {n} parties', (s) => s.wins, [1, 10, 50, 200]);
  ser('Parties', 'losses', '😅', 'Bon perdant', 'Perdre {n} parties (et rester souriant)', (s) => s.losses, [1, 10, 50, 200]);
  ser('Parties', 'days', '📅', 'Fidèle', 'Jouer pendant {n} jours différents', (s) => s.days.length, [2, 7, 30, 100]);
  ser('Parties', 'dstreak', '🔥', 'Assidu', 'Jouer {n} jours de suite', (s) => s.dbest, [2, 3, 7, 14]);
  ser('Parties', 'maxDay', '🌞', 'Journée de folie', 'Finir {n} parties en une journée', (s) => s.maxDay, [3, 6, 12, 25]);
  ser('Parties', 'months', '🗓️', 'Saisonnier', 'Jouer pendant {n} mois différents', (s) => s.mcount || 0, [2, 4, 8, 12]);
  ser('Parties', 'mins', '⏱️', 'Temps de jeu', 'Jouer {n} minutes en tout', (s) => Math.floor(s.mins), [10, 60, 300, 1500]);
  ser('Parties', 'quits', '🚪', 'Sortie dramatique', 'Quitter {n} parties en cours', (s) => s.quits, [1, 5, 20, 50]);
  ser('Parties', 'six', '👥', 'Grande tablée', 'Finir {n} parties à 6 joueurs', (s) => s.six, [1, 5, 20, 60]);
  ser('Parties', 'fast', '🚀', 'Victoire éclair', 'Gagner {n} fois en moins de 4 minutes', (s) => s.fast, [1, 3, 10, 30]);
  ser('Parties', 'long', '⏳', 'Marathon', 'Finir {n} parties de plus de 12 minutes', (s) => s.long, [1, 3, 10, 30]);
  ser('Parties', 'crush', '💪', 'Domination', 'Gagner {n} fois alors que les autres ont 1 trio ou moins', (s) => s.crush, [1, 3, 10, 30]);
  ser('Parties', 'night', '🌙', 'Oiseau de nuit', 'Finir {n} parties entre minuit et 5 h', (s) => s.night, [1, 5, 20, 60]);
  ser('Parties', 'botWins', '🤖', 'Casseur de bots', 'Gagner {n} parties contre des bots', (s) => s.botWins, [1, 10, 40, 150]);
  /* ── Trios ── */
  ser('Trios', 'trios', '✨', 'Chasseur de trios', 'Réussir {n} trios', (s) => s.trios, [1, 25, 150, 600]);
  ser('Trios', 'sevens', '7️⃣', 'Chance du 7', 'Gagner avec un trio de 7 : {n} fois', (s) => s.sevens, [1, 3, 10, 30]);
  ser('Trios', 'flips', '🃏', 'Retourneur de cartes', 'Retourner {n} cartes', (s) => s.flips, [10, 200, 1500, 8000]);
  ser('Trios', 'misses', '🙈', 'Fan du raté', 'Rater {n} fois (ça arrive)', (s) => s.misses, [5, 50, 300, 1500]);
  ser('Trios', 'perfect', '🎯', 'Sans faute', 'Gagner {n} fois sans aucun raté', (s) => s.perfect, [1, 3, 10, 25]);
  ser('Trios', 'close', '😬', 'Si près du but', 'Perdre {n} fois avec 2 trios', (s) => s.close, [1, 5, 15, 40]);
  for (let n = 1; n <= 12; n++) ser('Numéros', 'num' + n, NUMI[n - 1], 'Trio de ' + n, 'Réussir {n} trios de ' + n, ((k) => (s) => n0(s.num, k))(n), [1, 5, 20, 60]);
  /* ── Séries ── */
  ser('Séries', 'streak', '⚡', 'Série de victoires', 'Gagner {n} parties d\'affilée', (s) => s.best, [2, 3, 5, 8]);
  ser('Séries', 'lossBest', '💪', 'Persévérant', 'Perdre {n} parties d\'affilée et revenir quand même', (s) => s.lossBest, [2, 3, 5, 10]);
  /* ── Équipes ── */
  ser('Équipes', 'teamPlayed', '🤝', 'Équipier', 'Finir {n} parties en mode Équipes', (s) => s.teamPlayed, [1, 10, 40, 150]);
  ser('Équipes', 'teamWins', '🥳', 'Esprit d\'équipe', 'Gagner {n} parties en Équipes', (s) => s.teamWins, [1, 5, 20, 60]);
  ser('Équipes', 'tw4', '🔵', 'Duo gagnant (4 joueurs)', 'Gagner {n} parties en Équipes à 4', (s) => n0(s.tW, 4), [1, 5, 15, 40]);
  ser('Équipes', 'tw6', '🔴', 'Trio d\'équipes (6 joueurs)', 'Gagner {n} parties en Équipes à 6', (s) => n0(s.tW, 6), [1, 5, 15, 40]);
  /* ── Joueurs / bots ── */
  [3, 4, 5, 6].forEach((k) => ser('Parties', 'pl' + k, ['3️⃣', '4️⃣', '5️⃣', '6️⃣'][k - 3], 'Vainqueur à ' + k + ' joueurs', 'Gagner {n} parties à ' + k + ' joueurs', (s) => n0(s.plW, k), [1, 5, 15, 40]));
  [['easy', '🙂', 'Facile'], ['medium', '😎', 'Moyen'], ['hard', '😈', 'Difficile']].forEach((l) => ser('Parties', 'lv' + l[0], l[1], 'Bots ' + l[2], 'Gagner {n} parties contre des bots ' + l[2], (s) => n0(s.lvW, l[0]), [1, 5, 20, 60]));
  /* ── En ligne ── */
  ser('En ligne', 'online', '🌐', 'Entre potes', 'Finir {n} parties en ligne', (s) => s.online, [1, 10, 50, 200]);
  ser('En ligne', 'onlineWins', '🌍', 'Champion en ligne', 'Gagner {n} parties en ligne', (s) => s.onlineWins, [1, 5, 25, 100]);
  ser('En ligne', 'hosted', '🏠', 'Maître du salon', 'Organiser {n} parties en ligne', (s) => s.hosted, [1, 5, 25, 100]);
  ser('En ligne', 'shares', '📣', 'Ambassadeur', 'Inviter des amis {n} fois', (s) => s.shares, [1, 5, 20, 60]);
  ser('En ligne', 'reconn', '📡', 'Revenant', 'Te reconnecter {n} fois après une coupure', (s) => s.reconn, [1, 3, 10, 25]);
  ser('En ligne', 'chat', '💬', 'Bavard', 'Envoyer {n} messages dans le chat', (s) => s.chat, [1, 10, 50, 200]);
  /* ── Thèmes ── */
  ser('Thèmes', 'themes', '🎨', 'Globe-trotter des thèmes', 'Jouer avec {n} thèmes différents', (s) => s.themes.length, [2, 5, 10, 18]);
  TH.forEach((t) => ser('Thèmes', 'thw_' + t, THN[t][0], 'Maître ' + THN[t][1], 'Gagner {n} parties sur la table ' + THN[t][1], (s) => n0(s.thW, t), [1, 5, 15, 40]));
  TH.forEach((t) => uni('Thèmes', 'thp_' + t, THN[t][0], 'Bienvenue : ' + THN[t][1], 'Jouer une partie sur la table ' + THN[t][1], 0, (s) => n0(s.thP, t) >= 1));
  uni('Thèmes', 'thw_all', '🌈', 'Tous les thèmes gagnés', 'Gagner au moins une partie sur chacun des 18 thèmes', 3, (s) => TH.every((t) => n0(s.thW, t) >= 1));
  /* ── Profil ── */
  ser('Profil', 'avatars', '🎭', 'Caméléon', 'Changer de personnage {n} fois', (s) => s.avatars, [1, 5, 15, 40]);
  ser('Profil', 'tuto', '🎓', 'Élève', 'Ouvrir les règles en images {n} fois', (s) => s.tuto, [1, 3, 8, 20]);
  uni('Profil', 'name', '✏️', 'Nouveau nom', 'Changer ton pseudo', 0, (s) => s.names >= 1);
  uni('Profil', 'tutodone', '🎉', 'Élève appliqué', 'Réussir le mini-tutoriel', 1, (s) => s.tutoDone >= 1);
  uni('Profil', 'bug', '🐞', 'Chasseur de bugs', 'Utiliser le bouton « Un bug ? »', 1, (s) => s.bug >= 1);
  uni('Profil', 'trophopen', '🏅', 'Curieux de trophées', 'Ouvrir la page des trophées', 0, (s) => s.trophOpen >= 1);
  uni('Profil', 'settings', '⚙️', 'Bricoleur', 'Changer un réglage', 0, (s) => s.setCh >= 1);
  ser('Profil', 'setCh', '🔧', 'Réglages avancés', 'Changer {n} réglages', (s) => s.setCh, [3, 10, 30, 80]);
  uni('Profil', 'sh_link', '🔗', 'Lien partagé', 'Partager le lien d\'invitation', 0, (s) => !!s.flags.sh_link);
  uni('Profil', 'sh_wa', '💬', 'Message WhatsApp', 'Inviter par WhatsApp', 0, (s) => !!s.flags.sh_wa);
  uni('Profil', 'sh_qr', '📷', 'Scan et go', 'Afficher le QR code', 0, (s) => !!s.flags.sh_qr);
  uni('Profil', 'status', '💭', 'Parole de joueur', 'Écrire un statut sur ton profil', 0, (s) => !!s.flags.status);
  uni('Profil', 'frame', '🖼️', 'Beau cadre', 'Choisir un cadre d\'avatar', 0, (s) => !!s.flags.frame);
  uni('Profil', 'export', '💾', 'Sauvegardé', 'Exporter ton profil', 1, (s) => !!s.flags.export);
  /* ── Fun & moments ── */
  uni('Fun', 'noTrio', '👀', 'Spectateur', 'Finir une partie sans faire de trio', 0, (s) => s.noTrio >= 1);
  uni('Fun', 'allDiff', '🌈', 'Arc-en-ciel', 'Gagner avec 3 trios de numéros tous différents', 1, (s) => s.allDiff >= 1);
  uni('Fun', 'big', '🐘', 'Les gros', 'Gagner avec trois trios de 9 ou plus', 1, (s) => s.big >= 1);
  uni('Fun', 'small', '🐜', 'Les petits', 'Gagner avec trois trios de 3 ou moins', 1, (s) => s.small >= 1);
  uni('Fun', 'manyMiss', '🍀', 'Chanceux', 'Gagner malgré 10 ratés ou plus', 1, (s) => s.manyMiss >= 1);
  const T = (id, icon, name, desc, tier, k, secret) => uni('Fun', id, icon, name, desc, tier, (s) => !!s.flags[k], secret);
  T('t_morning', '🌅', 'Lève-tôt', 'Finir une partie entre 5 h et 8 h', 0, 'morning');
  T('t_lunch', '🥪', 'Pause déjeuner', 'Finir une partie entre 12 h et 14 h', 0, 'lunch');
  T('t_snack', '🥐', 'L\'heure du goûter', 'Finir une partie entre 16 h et 17 h', 0, 'snack');
  T('t_aperitif', '🍹', 'Apéro cartes', 'Finir une partie entre 18 h et 20 h', 0, 'aperitif');
  T('t_weekend', '🛋️', 'Week-end détente', 'Jouer un samedi ou un dimanche', 0, 'weekend');
  T('t_monday', '😴', 'Lundi courage', 'Jouer un lundi', 0, 'monday');
  T('t_friday', '🎉', 'Vendredi soir', 'Jouer un vendredi après 18 h', 0, 'friday');
  T('d_noel', '🎅', 'Père Noël', 'Jouer le 24 ou le 25 décembre', 1, 'noel', true);
  T('d_nye', '🍾', 'Réveillon', 'Jouer le 31 décembre', 1, 'nye', true);
  T('d_ny', '🎆', 'Bonne année !', 'Jouer le 1er janvier', 1, 'ny', true);
  T('d_val', '💘', 'Cupidon', 'Jouer le 14 février', 1, 'val', true);
  T('d_fish', '🐟', 'Poisson d\'avril', 'Jouer le 1er avril', 1, 'fish', true);
  T('d_music', '🎶', 'Fête de la musique', 'Jouer le 21 juin', 1, 'music', true);
  T('d_bast', '🎇', 'Feu d\'artifice', 'Jouer le 14 juillet', 1, 'bast', true);
  T('d_hall', '🎃', 'Halloween', 'Jouer le 31 octobre', 1, 'hall', true);
  T('d_rent', '🎒', 'Rentrée', 'Jouer le 1er septembre', 1, 'rent', true);
  uni('Fun', 'allnum', '🔢', 'Tous les numéros', 'Réussir au moins un trio de chaque numéro, de 1 à 12', 3, (s) => { for (let i = 1; i <= 12; i++) if (!n0(s.num, i)) return false; return true; });
  uni('Fun', 'allpl', '🎡', 'Toutes les tablées', 'Gagner à 3, 4, 5 et 6 joueurs', 2, (s) => [3, 4, 5, 6].every((k) => n0(s.plW, k) >= 1));
  uni('Fun', 'alllv', '🧠', 'Cerveau d\'or', 'Gagner contre des bots Facile, Moyen et Difficile', 2, (s) => ['easy', 'medium', 'hard'].every((k) => n0(s.lvW, k) >= 1));
  uni('Fun', 'legend', '👑', 'Légende du Trio', 'Gagner 500 parties', 3, (s) => s.wins >= 500);
  uni('Fun', 'immortal', '♾️', 'Immortel', 'Gagner 15 parties d\'affilée', 3, (s) => s.best >= 15, true);
  uni('Fun', 'trio3', '🎩', 'Hat-trick express', 'Gagner en moins de 2 minutes', 2, (s) => !!s.flags.hat, true);
  /* ── v57 : bot Très dur ── */
  ser('Expert', 'lvexpert', '🧠', 'Dompteur de bots', 'Gagner {n} parties contre des bots Très dur', (s) => n0(s.lvW, 'expert'), [1, 5, 20, 60]);
  ser('Expert', 'expPlay', '🥊', 'Même pas peur', 'Terminer {n} parties contre des bots Très dur', (s) => n0(s.ex, 'expPlay'), [1, 10, 40, 120]);
  ser('Expert', 'expTrio', '🔬', 'Plus malin que la machine', 'Réussir {n} trios contre des bots Très dur', (s) => n0(s.ex, 'expTrio'), [1, 10, 50, 200]);
  uni('Expert', 'exp7', '💎', 'Sept en enfer', 'Battre des bots Très dur avec un trio de 7', 3, (s) => n0(s.ex, 'exp7') >= 1, true);
  uni('Expert', 'expPerfect', '🗿', 'Intouchable', 'Battre des bots Très dur sans aucun raté', 3, (s) => n0(s.ex, 'expPerfect') >= 1, true);
  /* ── v57 : exploits ── */
  ser('Exploits', 'comeback', '🪃', 'Remontada', 'Gagner {n} fois après avoir eu 2 trios de retard', (s) => n0(s.ex, 'comeback'), [1, 3, 10, 25]);
  ser('Exploits', 'first', '🥇', 'Premier servi', 'Faire le premier trio de la partie {n} fois', (s) => n0(s.ex, 'first'), [1, 10, 40, 150]);
  ser('Exploits', 'combo', '🔁', 'Coup double', 'Faire deux trios à la suite {n} fois', (s) => n0(s.ex, 'combo'), [1, 5, 20, 60]);
  ser('Exploits', 'xcenter', '🎯', 'Roi du milieu', 'Faire {n} trios avec seulement des cartes du centre', (s) => n0(s.ex, 'center'), [1, 3, 10, 30]);
  ser('Exploits', 'xown', '🤲', 'Dans ma poche', 'Faire {n} trios avec 2 cartes de ta main', (s) => n0(s.ex, 'own'), [1, 10, 40, 150]);
  ser('Exploits', 'steal', '🥷', 'Pickpocket', 'Faire {n} trios avec 3 cartes prises dans les mains', (s) => n0(s.ex, 'steal'), [1, 5, 20, 60]);
  ser('Exploits', 'spread', '🧩', 'Puzzle', 'Faire {n} trios avec des cartes de 3 endroits différents', (s) => n0(s.ex, 'spread'), [1, 5, 20, 60]);
  ser('Exploits', 'sansfaute2', '🧊', 'Sang-froid', 'Gagner {n} fois avec 2 ratés ou moins', (s) => n0(s.ex, 'calm'), [1, 5, 15, 40]);
  /* ── v57 : défis du jour et de la semaine ── */
  ser('Défis', 'dailyDone', '📌', 'Rendez-vous quotidien', 'Gagner {n} trophées du jour', (s) => s.dailyDone, [1, 10, 40, 150]);
  ser('Défis', 'fullDays', '🌟', 'Journée parfaite', 'Gagner les 3 trophées du jour {n} fois', (s) => s.fullDays, [1, 5, 20, 60]);
  ser('Défis', 'weeklyDone', '🗓️', 'Objectif de la semaine', 'Gagner {n} trophées de la semaine', (s) => s.weeklyDone, [1, 4, 12, 40]);
  ser('Défis', 'quests', '🧭', 'Aventurier des quêtes', 'Réussir {n} quêtes bonus', (s) => s.quests || 0, [1, 8, 30, 100]);
  /* ── v58 : équipes (ligue, passes, MVP, missions) et personnages ── */
  ser('Équipes', 'passes', '🎁', 'Passeur', 'Réussir {n} passes décisives en équipe', (s) => s.passes, [1, 10, 40, 120]);
  ser('Équipes', 'mvps', '🌟', 'Homme du match', 'Être MVP {n} fois en équipe', (s) => s.mvps, [1, 5, 20, 60]);
  ser('Équipes', 'missions', '🎯', 'Mission accomplie', 'Réussir {n} missions d\'équipe', (s) => s.missions, [1, 10, 30, 90]);
  ser('Équipes', 'ligue', '🛡️', 'Grimpeur de ligue', 'Atteindre {n} points de ligue', (s) => s.lg, [100, 250, 700, 1000]);
  ser('Collection', 'buy', '🎭', 'Recruteur', 'Débloquer {n} personnages avec des jetons', (s) => bought(s), [1, 10, 35, 86]);
  /* ── v64 : nouvelles médailles et coupes, difficiles ── */
  const hser = (cat, id, icon, name, desc, val, th) => { HARD[id] = th; ser(cat, id, icon, name, desc, val, th); };
  const E = (k) => (s) => n0(s.ex, k), cnt = (f) => (s) => { let c = 0; for (let i = 1; i <= 12; i++) if (n0(s.num, i) >= f) c++; return c; };
  hser('Maîtrise', 'm_wins', '👑', 'Grand champion', 'Gagner {n} parties', (s) => s.wins, [75, 300, 750, 1500]);
  hser('Maîtrise', 'm_trios', '🌠', 'Pluie de trios', 'Réussir {n} trios', (s) => s.trios, [300, 1000, 2500, 5000]);
  hser('Maîtrise', 'm_played', '🎖️', 'Vétéran', 'Terminer {n} parties', (s) => s.played, [100, 500, 1500, 3000]);
  hser('Maîtrise', 'm_flips', '🌀', 'Main infatigable', 'Retourner {n} cartes', (s) => s.flips, [3000, 15000, 40000, 100000]);
  hser('Maîtrise', 'm_perfect', '💎', 'Perfection', 'Gagner {n} fois sans aucun raté', (s) => s.perfect, [5, 20, 50, 120]);
  hser('Maîtrise', 'm_streak', '🌋', 'Série infernale', 'Gagner {n} parties d\'affilée', (s) => s.best, [6, 10, 15, 25]);
  hser('Maîtrise', 'm_seven', '🎰', 'Jackpot', 'Gagner {n} fois avec un trio de 7', (s) => s.sevens, [10, 40, 100, 250]);
  hser('Maîtrise', 'm_fast', '☄️', 'Vitesse lumière', 'Gagner {n} fois en moins de 4 minutes', (s) => s.fast, [10, 40, 100, 250]);
  hser('Maîtrise', 'm_crush', '🔨', 'Écrasement total', 'Gagner {n} fois quand les autres ont 1 trio ou moins', (s) => s.crush, [10, 40, 100, 250]);
  hser('Maîtrise', 'm_close', '🧨', 'Toujours à un cheveu', 'Perdre {n} fois avec 2 trios', (s) => s.close, [10, 50, 120, 300]);
  hser('Maîtrise', 'm_expert', '👾', 'Boss final', 'Battre {n} fois des bots Très dur', (s) => n0(s.lvW, 'expert'), [10, 40, 120, 300]);
  hser('Maîtrise', 'm_hard', '🐲', 'Dompteur de dragons', 'Battre {n} fois des bots Difficile', (s) => n0(s.lvW, 'hard'), [15, 60, 150, 400]);
  hser('Maîtrise', 'm_pl6', '🏟️', 'Roi de l\'arène', 'Gagner {n} parties à 6 joueurs', (s) => n0(s.plW, 6), [10, 40, 100, 250]);
  hser('Maîtrise', 'm_online', '🛰️', 'Star mondiale', 'Gagner {n} parties en ligne', (s) => s.onlineWins, [15, 60, 150, 400]);
  hser('Maîtrise', 'm_team', '⚔️', 'Général d\'équipe', 'Gagner {n} parties en Équipes', (s) => s.teamWins, [15, 60, 150, 300]);
  hser('Maîtrise', 'm_nums', '🧮', 'Tableau complet', 'Réussir 25 trios sur {n} numéros différents', cnt(25), [3, 6, 9, 12]);
  hser('Maîtrise', 'm_nums2', '🔮', 'Tableau d\'or', 'Réussir 100 trios sur {n} numéros différents', cnt(100), [2, 5, 8, 12]);
  hser('Maîtrise', 'm_themes', '🗺️', 'Roi des tables', 'Gagner 10 fois sur {n} thèmes différents', (s) => TH.filter((t) => n0(s.thW, t) >= 10).length, [3, 8, 13, 18]);
  hser('Maîtrise', 'm_comeback', '🦅', 'Retour impossible', 'Réussir {n} remontadas', E('comeback'), [5, 20, 50, 120]);
  hser('Maîtrise', 'm_steal', '🦊', 'Voleur légendaire', 'Faire {n} trios pris dans les mains', E('steal'), [15, 60, 150, 400]);
  hser('Maîtrise', 'm_center', '🌀', 'Œil du cyclone', 'Faire {n} trios du centre', E('center'), [10, 40, 100, 250]);
  hser('Maîtrise', 'm_combo', '⛓️', 'Enchaînement', 'Faire {n} fois deux trios à la suite', E('combo'), [15, 60, 150, 400]);
  hser('Maîtrise', 'm_first', '🚩', 'Toujours devant', 'Faire le premier trio de la partie {n} fois', E('first'), [75, 300, 700, 1500]);
  hser('Maîtrise', 'm_calm', '🏔️', 'Nerfs d\'acier', 'Gagner {n} fois avec 2 ratés ou moins', E('calm'), [20, 60, 150, 400]);
  hser('Maîtrise', 'm_chest', '🧰', 'Ouvreur de coffres', 'Gagner {n} coffres', (s) => s.chests || 0, [3, 15, 50, 150]);
  hser('Maîtrise', 'm_days', '🏯', 'Ancien', 'Jouer {n} jours différents', (s) => s.days.length, [50, 150, 300, 500]);
  hser('Défis', 'd_daily', '🗞️', 'Pilier du jour', 'Gagner {n} trophées du jour', (s) => s.dailyDone, [25, 100, 300, 600]);
  hser('Défis', 'd_full', '☀️', 'Soleil sans nuage', 'Faire {n} journées parfaites', (s) => s.fullDays, [10, 40, 100, 200]);
  hser('Défis', 'd_week', '📆', 'Maître des semaines', 'Gagner {n} trophées de la semaine', (s) => s.weeklyDone, [8, 20, 50, 100]);
  hser('Défis', 'd_quest', '⚜️', 'Quêteur suprême', 'Réussir {n} quêtes bonus', (s) => s.quests || 0, [50, 150, 400, 900]);
  hser('Collection', 'c_cos', '🐾', 'Dressing de star', 'Débloquer {n} auras, cadres, danses ou compagnons', (s) => cosCount(s), [1, 10, 35, 80]);
  /* coupes uniques très dures */
  const cup = (id, icon, name, desc, test) => uni('Maîtrise', id, icon, name, desc, 3, test);
  cup('cp_hat', '🎩', 'Triplé parfait', 'Gagner 3 fois sans raté contre des bots Très dur', (s) => n0(s.ex, 'expPerfect') >= 3);
  cup('cp_week', '🗿', 'Semaine de fer', 'Jouer 30 jours de suite', (s) => s.dbest >= 30);
  cup('cp_year', '🌍', 'Une année entière', 'Jouer pendant les 12 mois', (s) => (s.mcount || 0) >= 12);
  cup('cp_100e', '🤖', 'Cent contre la machine', 'Gagner 100 parties contre des bots Très dur', (s) => n0(s.lvW, 'expert') >= 100);
  cup('cp_2000', '🌌', 'Deux mille victoires', 'Gagner 2000 parties', (s) => s.wins >= 2000);
  cup('cp_20row', '🔥', 'Vingt d\'affilée', 'Gagner 20 parties d\'affilée', (s) => s.best >= 20);
  cup('cp_all50', '🧿', 'Les douze élus', 'Réussir 50 trios de chaque numéro', (s) => NUMI.every((x, i) => n0(s.num, i + 1) >= 50));
  cup('cp_dayx', '⛈️', 'Journée titanesque', 'Finir 30 parties en une journée', (s) => s.maxDay >= 30);
  /* ── v57 : prestige ── */
  ser('Prestige', 'lvl', '⭐', 'Montée en grade', 'Atteindre le niveau {n}', (s) => levelOf(xpOf(s)).n, [5, 10, 20, 35]);
  ser('Prestige', 'secrets', '🗝️', 'Chasseur de secrets', 'Débloquer {n} personnages secrets', (s) => secretCount(), [1, 3, 5, 7]);
  uni('Prestige', 'show3', '🪟', 'Vitrine', 'Épingler 3 trophées sur ton profil', 0, (s) => !!s.flags.show3);
  uni('Prestige', 'title', '🎖️', 'Bien titré', 'Choisir un titre sur ton profil', 0, (s) => !!s.flags.title);
  uni('Prestige', 'imported', '📥', 'Déménagement', 'Importer un profil avec un code', 1, (s) => !!s.flags.imported);
  uni('En ligne', 'friend', '🤝', 'Premier ami', 'Ajouter un ami', 1, (s) => !!s.flags.friend);
  uni('Profil', 'english', '🇬🇧', 'Hello!', 'Jouer en anglais', 0, (s) => !!s.flags.english, true);
  /* ── Méta : nombre de trophées ── */
  ser('Collection', 'meta', '🗃️', 'Collectionneur', 'Débloquer {n} trophées', () => Object.keys(W).filter((k) => k.indexOf('meta_') !== 0).length, [10, 50, 150, 300]);

  /* v61 : milliers de trophées combinés (sans jetons, peu de points) */
  const WD = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const LV = [['easy', '🙂', 'Facile'], ['medium', '😎', 'Moyen'], ['hard', '😈', 'Difficile'], ['expert', '🧠', 'Très dur']];
  const PL = [3, 4, 5, 6], NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  function gser(cat, key, icon, name, desc, th) { const from = LIST.length; ser(cat, 'g_' + key, icon, name, desc, (s) => n0(s.k, key), th); for (let i = from; i < LIST.length; i++) LIST[i].g = 1; }
  const A = [1, 5, 15, 40], B = [1, 10, 30, 100];
  TH.forEach((t) => {
    const T = THN[t][1], I = THN[t][0];
    NUMS.forEach((n) => gser('Thèmes+', 'tn_' + t + '_' + n, I, 'Trio de ' + n + ' · ' + T, 'Réussir {n} trios de ' + n + ' sur la table ' + T, A));
    LV.forEach((l) => gser('Thèmes+', 'tl_' + t + '_' + l[0], I, T + ' · bots ' + l[2], 'Gagner {n} parties sur ' + T + ' contre des bots ' + l[2], A));
    PL.forEach((p) => gser('Thèmes+', 'tp_' + t + '_' + p, I, T + ' à ' + p, 'Gagner {n} parties sur ' + T + ' à ' + p + ' joueurs', A));
    gser('Thèmes+', 'tg_' + t, I, 'Habitué · ' + T, 'Finir {n} parties sur la table ' + T, [3, 25, 75, 200]);
    gser('Thèmes+', 'tt_' + t, I, 'Chasseur · ' + T, 'Réussir {n} trios sur la table ' + T, B);
    gser('Thèmes+', 'to_' + t, I, 'En ligne · ' + T, 'Gagner {n} parties en ligne sur la table ' + T, A);
    WD.forEach((d, i) => gser('Calendrier', 'td_' + t + '_' + i, I, d + ' · ' + T, 'Finir {n} parties un ' + d.toLowerCase() + ' sur la table ' + T, A));
  });
  NUMS.forEach((n) => {
    const I = NUMI[n - 1];
    LV.forEach((l) => { gser('Numéros+', 'nl_' + n + '_' + l[0], I, 'Trio de ' + n + ' · ' + l[2], 'Réussir {n} trios de ' + n + ' contre des bots ' + l[2], B); gser('Numéros+', 'nw_' + n + '_' + l[0], I, 'Victoire au ' + n + ' · ' + l[2], 'Gagner {n} parties contre des bots ' + l[2] + ' avec un trio de ' + n, A); });
    PL.forEach((p) => gser('Numéros+', 'np_' + n + '_' + p, I, 'Trio de ' + n + ' à ' + p, 'Réussir {n} trios de ' + n + ' à ' + p + ' joueurs', B));
    gser('Numéros+', 'no_' + n, I, 'Trio de ' + n + ' en ligne', 'Réussir {n} trios de ' + n + ' en ligne', B);
    WD.forEach((d, i) => gser('Calendrier', 'nd_' + n + '_' + i, I, 'Trio de ' + n + ' du ' + d.toLowerCase(), 'Réussir {n} trios de ' + n + ' un ' + d.toLowerCase(), B));
  });
  LV.forEach((l) => PL.forEach((p) => gser('Niveaux', 'lp_' + l[0] + '_' + p, l[1], 'Bots ' + l[2] + ' à ' + p, 'Gagner {n} parties contre des bots ' + l[2] + ' à ' + p + ' joueurs', [1, 10, 30, 100])));
  WD.forEach((d, i) => { gser('Calendrier', 'dg_' + i, '📅', 'Joueur du ' + d.toLowerCase(), 'Finir {n} parties un ' + d.toLowerCase(), [1, 10, 50, 150]); gser('Calendrier', 'dw_' + i, '🏆', 'Champion du ' + d.toLowerCase(), 'Gagner {n} parties un ' + d.toLowerCase(), [1, 10, 30, 100]); });
  /* v72 : encore des milliers de combinaisons (1 XP chacune, aucun jeton) ; bots : e, m, h, x */
  const SL = [['easy', 'e'], ['medium', 'm'], ['hard', 'h'], ['expert', 'x']];
  function xser(key, icon, name, desc, th) { const from = LIST.length; gser('Combinaisons', key, icon, name, desc, th); for (let i = from; i < LIST.length; i++) LIST[i].low = 1; }
  TH.forEach((t) => {
    const T = THN[t][1], I = THN[t][0];
    NUMS.forEach((n) => {
      LV.forEach((l, j) => xser('xa_' + t + '_' + n + '_' + SL[j][1], NUMI[n - 1], T + ' · ' + n + ' · ' + l[2], 'Réussir {n} trios de ' + n + ' sur ' + T + ' contre des bots ' + l[2], A));
      PL.forEach((p) => xser('xb_' + t + '_' + n + '_' + p, I, T + ' · ' + n + ' à ' + p, 'Réussir {n} trios de ' + n + ' sur ' + T + ' à ' + p + ' joueurs', A));
    });
    LV.forEach((l, j) => {
      PL.forEach((p) => xser('xc_' + t + '_' + SL[j][1] + p, l[1], T + ' · ' + l[2] + ' à ' + p, 'Gagner {n} parties sur ' + T + ' contre des bots ' + l[2] + ' à ' + p + ' joueurs', A));
      WD.forEach((d, i) => xser('xd_' + t + '_' + i + SL[j][1], '📅', T + ' · ' + d + ' · ' + l[2], 'Gagner {n} parties sur ' + T + ' contre des bots ' + l[2] + ' un ' + d.toLowerCase(), A));
    });
  });
  ser('Collection', 'meta2', '🏛️', 'Musée des trophées', 'Débloquer {n} trophées', () => Object.keys(W).filter((k) => k.indexOf('meta') !== 0).length, [500, 1000, 2000, 3000]);
  /* compteurs combinés d'une partie ; botLv = niveau des bots (null en ligne) */
  function combos(g, mt, dow) {
    const k = S.k || (S.k = {}), up = (x, n) => { k[x] = (k[x] || 0) + (n === undefined ? 1 : n); };
    const t = g.theme, p = g.players, l = g.online ? null : g.lv, w = g.won;
    if (t) { up('tg_' + t); up('tt_' + t, mt.length); up('td_' + t + '_' + dow); if (w) { up('tp_' + t + '_' + p); if (l) up('tl_' + t + '_' + l); if (g.online) up('to_' + t); } }
    mt.forEach((n) => { if (t) up('tn_' + t + '_' + n); if (l) { up('nl_' + n + '_' + l); if (w) up('nw_' + n + '_' + l); } up('np_' + n + '_' + p); if (g.online) up('no_' + n); up('nd_' + n + '_' + dow); });
    if (t && l) { const c = { easy: 'e', medium: 'm', hard: 'h', expert: 'x' }[l]; if (c) { mt.forEach((n) => up('xa_' + t + '_' + n + '_' + c)); if (w) { up('xc_' + t + '_' + c + p); up('xd_' + t + '_' + dow + c); } } }
    if (t) mt.forEach((n) => up('xb_' + t + '_' + n + '_' + p));
    up('dg_' + dow); if (w) { up('dw_' + dow); if (l) up('lp_' + l + '_' + p); }
  }
  /* v61 : points de niveau selon la difficulté ; une défaite en retire un peu (jamais de jetons) */
  /* v1.1 : gains d'une partie finie selon le nombre de vraies personnes (mêmes gains en classique, équipe et tournoi) */
  const GAINS = [
    { who: '🤖 Toi avec des bots', win: { xp: 1, pts: 0, tk: 3 }, loss: { xp: 1, pts: 0, tk: 1 } },
    { who: '👥 2 vraies personnes', win: { xp: 30, pts: 30, tk: 12 }, loss: { xp: 10, pts: 10, tk: 5 } },
    { who: '🎉 3 personnes ou plus', win: { xp: 40, pts: 40, tk: 18 }, loss: { xp: 15, pts: 15, tk: 7 } }
  ];
  const tierOf = (h) => (h >= 3 ? 2 : h === 2 ? 1 : 0);
  const gains = (h, won) => GAINS[tierOf(h || 1)][won ? 'win' : 'loss'];
  function gainsBox(h, open, extra) {
    const line = (v) => '+' + v.xp + ' XP' + (v.pts ? ' · ' + v.pts + ' pts' : '') + (v.tk ? ' · ' + gain(v.tk) + ' 🪙' : '');
    return '<button type="button" class="gbtn" data-gopen="1" aria-expanded="' + !!open + '">' + (open ? '✖ Fermer les gains' : '🎁 Voir les gains') + '</button><div class="gtext"' + (open ? '' : ' hidden') + '>' + GAINS.map((g, i) => '<div class="grow' + (h && tierOf(h) === i ? ' on' : '') + '"><span>' + g.who + '</span>' + (i ? '<em>Victoire : ' + line(g.win) + '</em><em>Défaite : ' + line(g.loss) + '</em>' : '<em>' + line(g.win) + ' par partie</em>') + '</div>').join('') + '<small>Il faut finir la partie.' + (boosted() ? ' ⚡ Jour boosté : jetons × 1,5.' : '') + ' Les trophées et les défis rapportent en plus.</small>' + (extra ? '<small>' + extra + '</small>' : '') + '</div>';
  }

  /* XP, niveaux et titres */
  const PTS = [10, 25, 60, 150];
  const xpOf = (s) => Math.max(0, LIST.reduce((a, t) => a + (W[t.id] ? (t.low ? 1 : t.g ? 2 : PTS[t.tier]) : 0), 0) + (s.gx === undefined ? (s.played || 0) * 5 + (s.wins || 0) * 10 : s.gx) + (s.bonusXp || 0));
  const need = (n) => 40 * (n - 1) * (n - 1) + 60 * (n - 1);
  const TITLES = [[1, 'Apprenti'], [2, 'Curieux'], [3, 'Retourneur'], [5, 'Chasseur de trios'], [6, 'Œil vif'], [8, 'Fin limier'], [10, 'Habitué'], [12, 'Pro du trio'], [14, 'Roi du centre'], [16, 'Mémoire d\'éléphant'], [18, 'Stratège'], [20, 'Maître des cartes'], [23, 'Virtuose'], [25, 'Grand Tripoteur'], [27, 'Seigneur des trios'], [30, 'Légende'], [35, 'Titan des cartes'], [40, 'Mythe vivant'], [45, 'Immortel'], [50, 'Dieu du Trio'], [60, 'Esprit cosmique'], [75, 'Empereur éternel'], [90, 'L\'Absolu']];
  /* v64 : titres d'exploit (nom, condition, compteur, objectif) — certains sont très durs */
  const ex = (k) => (s) => n0(s.ex, k), lvw = (k) => (s) => n0(s.lvW, k);
  const XTITLES = [
    ['Porte-bonheur', 'Gagner 15 fois avec un trio de 7', (s) => s.sevens, 15], ['Sniper', 'Gagner 10 fois sans aucun raté', (s) => s.perfect, 10], ['Fusée', 'Gagner 20 fois en moins de 4 minutes', (s) => s.fast, 20],
    ['Rouleau compresseur', 'Gagner 25 fois quand les autres ont 1 trio ou moins', (s) => s.crush, 25], ['Revenant', 'Réussir 15 remontadas', ex('comeback'), 15], ['Pickpocket royal', 'Faire 50 trios pris dans les mains', ex('steal'), 50],
    ['Capitaine', 'Gagner 50 parties en équipe', (s) => s.teamWins, 50], ['Passeur de génie', 'Réussir 100 passes décisives', (s) => s.passes, 100], ['Star du web', 'Gagner 75 parties en ligne', (s) => s.onlineWins, 75],
    ['Tueur de machines', 'Battre 25 fois des bots Très dur', lvw('expert'), 25], ['Fléau des robots', 'Battre 100 fois des bots Très dur', lvw('expert'), 100], ['Cerveau parfait', 'Battre 5 fois des bots Très dur sans aucun raté', ex('expPerfect'), 5],
    ['Invincible', 'Gagner 10 parties d\'affilée', (s) => s.best, 10], ['Intouchable', 'Gagner 20 parties d\'affilée', (s) => s.best, 20], ['Marathonien', 'Jouer 60 jours de suite', (s) => s.dbest, 60],
    ['Centurion', 'Gagner 100 parties', (s) => s.wins, 100], ['Conquérant', 'Gagner 400 parties', (s) => s.wins, 400], ['Divinité', 'Gagner 1500 parties', (s) => s.wins, 1500],
    ['Machine à trios', 'Réussir 1000 trios', (s) => s.trios, 1000], ['Océan de trios', 'Réussir 4000 trios', (s) => s.trios, 4000], ['Globe-trotter', 'Gagner 10 fois sur chacun des 18 thèmes', (s) => TH.filter((t) => n0(s.thW, t) >= 10).length, 18],
    ['Maître des 12', 'Réussir 50 trios de chaque numéro', (s) => NUMI.filter((x, i) => n0(s.num, i + 1) >= 50).length, 12], ['Héros du quotidien', 'Faire 50 journées parfaites', (s) => s.fullDays, 50], ['Maître des quêtes', 'Réussir 300 quêtes bonus', (s) => s.quests || 0, 300],
    ['Collectionneur fou', 'Débloquer 100 cosmétiques', (s) => cosCount(s), 100], ['Richissime', 'Débloquer 150 personnages', (s) => bought(s), 150]
  ];
  const seaTitles = () => (window.TPSeason ? TPSeason.titles() : []);
  const titles = () => TITLES.map((t) => ({ name: t[1], hint: 'Niveau ' + t[0], ok: level().n >= t[0], v: Math.min(level().n, t[0]), need: t[0], x: false })).concat(XTITLES.map((t) => { const v = t[2](S) || 0; return { name: t[0], hint: t[1], ok: v >= t[3], v: Math.min(v, t[3]), need: t[3], x: true }; })).concat(window.TPTitles ? TPTitles.list(S) : [], seaTitles());
  function levelOf(xp) { let n = 1; while (n < 99 && need(n + 1) <= xp) n++; const t = TITLES.filter((x) => x[0] <= n).pop()[1]; return { n, xp, from: need(n), to: need(n + 1), title: t }; }
  const level = () => levelOf(xpOf(S));
  /* Personnages secrets : conditions */
  const SECRETS = {
    ghost: ['Gagner 60 parties', (s) => s.wins, 60], dragon: ['Réussir 600 trios', (s) => s.trios, 600], robot: ['Battre 15 fois des bots Très dur', (s) => n0(s.lvW, 'expert'), 15],
    unicorn: ['Gagner sur les 18 thèmes', (s) => Object.keys(s.thW || {}).length, 18], seven: ['Gagner 15 fois avec un trio de 7', (s) => s.sevens, 15],
    sage: ['Gagner 60 trophées du jour', (s) => s.dailyDone, 60], phoenix: ['Atteindre le niveau 30', (s) => levelOf(xpOf(s)).n, 30]
  };
  const secret = (k) => { const c = SECRETS[k]; if (!c) return { ok: false, v: 0, need: 1, hint: '' }; const v = c[1](S) || 0; const had = !!S.flags['sec_' + k]; return { ok: had || v >= c[2], v: had ? c[2] : Math.min(v, c[2]), need: c[2], hint: c[0] }; };
  function secretCount() { let n = 0; Object.keys(SECRETS).forEach((k) => { if (k !== 'phoenix') { if (S.flags['sec_' + k] || SECRETS[k][1](S) >= SECRETS[k][2]) n++; } }); if (S.flags.phoenix) n++; return n; }

  /* v58 : mini-jetons (gratuits, gagnés en jouant) et personnages à débloquer */
  const TK = [1, 2, 4, 10]; /* jetons par trophée : bronze, argent, or, coupe */
  const bought = (s) => Object.keys(s.own || {}).filter((k) => s.own[k] > 0 && /^c\d+$/.test(k)).length;
  const cosCount = (s) => Object.keys(s.own || {}).filter((k) => s.own[k] > 0 && /^(au|f|dn|pt|wr|sh|gl)\d{2,4}$/.test(k)).length;
  const earned = () => LIST.reduce((a, t) => a + (W[t.id] && !t.g ? TK[t.tier] : 0), 0) + (S.tk || 0);
  const spent = () => Object.keys(S.own || {}).reduce((a, k) => a + (S.own[k] > 0 ? S.own[k] : 0), 0);
  const tokens = () => Math.max(0, earned() - spent());
  const okey = (n) => (typeof n === 'number' ? 'c' + n : n);
  const owns = (n) => !!S.own && Object.prototype.hasOwnProperty.call(S.own, okey(n));
  function buy(n, price) { if (owns(n)) return true; if (!(price > 0) || tokens() < price) return false; S.own[okey(n)] = price; commit(); return true; }
  function grant(n) { if (!owns(n)) { S.own['c' + n] = 0; save(); } }
  /* Aventure : un objet offert (aura, cadre, danse, compagnon), rangé sous son identifiant */
  function give(id) { if (!owns(id)) { S.own[id] = 0; save(); } }
  /* v70 : un jour par semaine, au hasard mais le même pour tout le monde : jetons gagnés × 1,5 (arrondi en dessous) */
  const boosted = (d) => { const x = d || new Date(); return hash('boost:' + weekKey(x)) % 7 === (x.getDay() + 6) % 7; };
  const gain = (n) => (boosted() ? Math.floor(n * 1.5) : n);
  /* v58 : récompense d'une partie en équipe (ligue, passes, MVP, mission) */
  function team(r) { r.tokens = gain(r.tokens || 0); S.lg += r.points || 0; S.lgTop = Math.max(S.lgTop, S.lg); S.tk += r.tokens; S.passes += r.passes || 0; if (r.mvp) S.mvps++; if (r.mission) S.missions++; const m = window.TPDefis ? TPDefis.team(S, r) : []; return commit(false, m); }

  /* Trophées du jour : 3 par jour (bronze, argent, or) + 1 de la semaine, choisis d'après la date (les mêmes pour tout le monde) */
  /* [id, icône, texte, compteur, objectif] — un tableau par niveau */
  const DAILY = [
    [['play1', '🎮', 'Termine 1 partie', 'played', 1], ['trio2', '✨', 'Réussis 2 trios', 'trios', 2], ['flip15', '🃏', 'Retourne 15 cartes', 'flips', 15], ['mid', '🎲', 'Réussis un trio de 5 à 8', 'mid', 1], ['low', '🐜', 'Réussis un trio de 1 à 4', 'low', 1], ['team1', '🤝', 'Termine 1 partie en équipe', 'team', 1]],
    [['play3', '🕹️', 'Termine 3 parties', 'played', 3], ['win1', '🏆', 'Gagne 1 partie', 'wins', 1], ['trio4', '💫', 'Réussis 4 trios', 'trios', 4], ['high', '🐘', 'Réussis un trio de 9 à 12', 'high', 1], ['flip45', '🔄', 'Retourne 45 cartes', 'flips', 45], ['teamwin', '🥳', 'Gagne 1 partie en équipe', 'teamwin', 1]],
    [['win2', '👑', 'Gagne 2 parties', 'wins', 2], ['trio7', '🌠', 'Réussis 7 trios', 'trios', 7], ['hard', '😈', 'Termine 2 parties contre des bots Difficile ou Très dur', 'hard', 2], ['big', '👥', 'Termine 2 parties à 5 ou 6 joueurs', 'big', 2], ['calm', '🧊', 'Gagne avec 4 ratés ou moins', 'calm', 1], ['team3', '🛡️', 'Termine 3 parties en équipe', 'team', 3]]
  ];
  const DR = [{ tk: 3, xp: 30 }, { tk: 5, xp: 40 }, { tk: 8, xp: 60 }], DFULL = { tk: 6, xp: 60 }, WR = { tk: 25, xp: 150 };
  const WEEKLY = [['wwin', '🏅', 'Gagne 6 parties cette semaine', 'wins', 6], ['wtrio', '🌠', 'Réussis 20 trios cette semaine', 'trios', 20], ['wplay', '🎪', 'Termine 12 parties cette semaine', 'played', 12], ['whard', '🔥', 'Termine 4 parties contre des bots Difficile ou Très dur', 'hard', 4], ['wteam', '🤝', 'Termine 6 parties en équipe cette semaine', 'team', 6]];
  const hash = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const weekKey = (d) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dstr(x); };
  const todays = (ds) => { const out = []; DAILY.forEach((pool, i) => { const p = pool.filter((c) => !out.some((o) => o[3] === c[3])); out.push(p[hash(ds + ':' + i) % p.length]); }); return out; };
  const weekly = (wk) => WEEKLY[hash(wk) % WEEKLY.length];
  /* v62 : quêtes bonus (surtout des points de niveau, peu de jetons) : 6 par jour, 4 par semaine */
  const XD = [['xp2', '🎮', 'Termine 2 parties', 'played', 2], ['xp5', '🎲', 'Termine 5 parties', 'played', 5], ['xt3', '✨', 'Réussis 3 trios', 'trios', 3], ['xt6', '💫', 'Réussis 6 trios', 'trios', 6], ['xf30', '🃏', 'Retourne 30 cartes', 'flips', 30], ['xf80', '🔄', 'Retourne 80 cartes', 'flips', 80], ['xl2', '🐜', 'Réussis 2 trios de 1 à 4', 'low', 2], ['xm2', '🎯', 'Réussis 2 trios de 5 à 8', 'mid', 2], ['xh2', '🐘', 'Réussis 2 trios de 9 à 12', 'high', 2], ['xbig', '👥', 'Termine 1 partie à 5 ou 6 joueurs', 'big', 1], ['xhard', '😈', 'Termine 1 partie contre des bots Difficile ou Très dur', 'hard', 1], ['xon', '🌐', 'Termine 1 partie en ligne', 'online', 1], ['xonw', '🌍', 'Gagne 1 partie en ligne', 'onlinewin', 1], ['x7', '7️⃣', 'Réussis un trio de 7', 'seven', 1], ['xexp', '🧠', 'Gagne contre des bots Très dur', 'expwin', 1], ['xfast', '🚀', 'Gagne en moins de 4 minutes', 'quick', 1], ['xw3', '👑', 'Gagne 3 parties', 'wins', 3],
    ['xp10', '🏁', 'Termine 10 parties', 'played', 10, 60], ['xw5', '🔱', 'Gagne 5 parties', 'wins', 5, 80], ['xt12', '☄️', 'Réussis 12 trios', 'trios', 12, 60], ['xf150', '🌀', 'Retourne 150 cartes', 'flips', 150, 50], ['x73', '🎰', 'Réussis 3 trios de 7', 'seven', 3, 90],
    ['xhw', '🐲', 'Gagne 2 parties contre des bots Difficile ou Très dur', 'hardwin', 2, 80], ['xex3', '👾', 'Gagne 3 fois contre des bots Très dur', 'expwin', 3, 150], ['xnm', '💎', 'Gagne sans aucun raté', 'nomiss', 1, 150], ['xnm2', '🧊', 'Gagne 3 fois avec 4 ratés ou moins', 'calm', 3, 100],
    ['xq3', '⚡', 'Gagne 3 fois en moins de 4 minutes', 'quick', 3, 100], ['xs3', '🌋', 'Gagne 3 parties d\'affilée', 'streak3', 1, 90], ['x6w', '🏟️', 'Gagne 1 partie à 6 joueurs', 'win6', 1, 60], ['xon3', '🛰️', 'Gagne 3 parties en ligne', 'onlinewin', 3, 120], ['xtw3', '⚔️', 'Gagne 3 parties en équipe', 'teamwin', 3, 90]];
  const XW = [['yp25', '🎪', 'Termine 25 parties', 'played', 25], ['yw12', '🏅', 'Gagne 12 parties', 'wins', 12], ['yt45', '🌠', 'Réussis 45 trios', 'trios', 45], ['yf400', '🔄', 'Retourne 400 cartes', 'flips', 400], ['yon8', '🌐', 'Termine 8 parties en ligne', 'online', 8], ['yh10', '🔥', 'Termine 10 parties contre des bots Difficile ou Très dur', 'hard', 10], ['y77', '7️⃣', 'Réussis 5 trios de 7', 'seven', 5], ['ybig8', '👥', 'Termine 8 parties à 5 ou 6 joueurs', 'big', 8],
    ['yp60', '🏁', 'Termine 60 parties', 'played', 60, 220], ['yw30', '👑', 'Gagne 30 parties', 'wins', 30, 300], ['yt100', '☄️', 'Réussis 100 trios', 'trios', 100, 250], ['yex8', '👾', 'Gagne 8 fois contre des bots Très dur', 'expwin', 8, 400], ['ynm5', '💎', 'Gagne 5 fois sans aucun raté', 'nomiss', 5, 400],
    ['ys4', '🌋', 'Fais 4 séries de 3 victoires d\'affilée', 'streak3', 4, 300], ['yonw12', '🛰️', 'Gagne 12 parties en ligne', 'onlinewin', 12, 300], ['y612', '🏟️', 'Gagne 6 parties à 6 joueurs', 'win6', 6, 220]];
  const XDR = { tk: 0, xp: 20 }, XWR = { tk: 0, xp: 80 };
  const pick = (pool, key, count) => pool.map((c) => [hash(key + ':' + c[0]), c]).sort((a, b) => a[0] - b[0]).slice(0, count).map((x) => x[1]);
  function roll(d) { const ds = dstr(d), wk = weekKey(d); if (!S.daily || S.daily.d !== ds) S.daily = { d: ds, c: {}, done: [] }; if (!S.weekly || S.weekly.w !== wk) S.weekly = { w: wk, c: {}, done: [] }; }
  function challenges() { const d = new Date(); roll(d); const f = (c, box, r) => ({ icon: c[1], text: c[2], v: Math.min(box.c[c[3]] || 0, c[4]), need: c[4], done: box.done.includes(c[0]), xp: r.xp, tk: gain(r.tk) }); return { daily: todays(S.daily.d).map((c, i) => f(c, S.daily, DR[i])), weekly: f(weekly(S.weekly.w), S.weekly, WR), extra: pick(XD, S.daily.d, 10).map((c) => f(c, S.daily, c[5] ? { tk: 0, xp: c[5] } : XDR)), wextra: pick(XW, S.weekly.w, 8).map((c) => f(c, S.weekly, c[5] ? { tk: 0, xp: c[5] } : XWR)), full: DFULL }; }
  function progress(g, d) {
    roll(d); const mt = g.myTrios || [], hard = !g.online && (g.lv === 'hard' || g.lv === 'expert');
    const inc = { played: 1, wins: g.won ? 1 : 0, trios: mt.length, low: mt.filter((n) => n <= 4).length, mid: mt.filter((n) => n >= 5 && n <= 8).length, high: mt.filter((n) => n >= 9).length, hard: hard ? 1 : 0, big: g.players >= 5 ? 1 : 0, calm: g.won && (g.misses || 0) <= 4 ? 1 : 0, flips: g.flips || 0, online: g.online ? 1 : 0, onlinewin: g.online && g.won ? 1 : 0, seven: mt.filter((n) => n === 7).length, expwin: g.won && !g.online && g.lv === 'expert' ? 1 : 0, quick: g.won && g.dur && g.dur < 240 ? 1 : 0, team: g.team ? 1 : 0, teamwin: g.team && g.won ? 1 : 0, hardwin: g.won && hard ? 1 : 0, nomiss: g.won && !(g.misses || 0) && (g.flips || 0) > 0 ? 1 : 0, streak3: g.won && S.cur > 0 && S.cur % 3 === 0 ? 1 : 0, win6: g.won && g.players >= 6 ? 1 : 0 };
    [S.daily, S.weekly].forEach((box) => Object.keys(inc).forEach((k) => { box.c[k] = (box.c[k] || 0) + inc[k]; }));
    const msgs = [];
    todays(S.daily.d).forEach((c, i) => { if (!S.daily.done.includes(c[0]) && (S.daily.c[c[3]] || 0) >= c[4]) { S.daily.done.push(c[0]); S.dailyDone++; S.bonusXp += DR[i].xp; S.tk += gain(DR[i].tk); msgs.push('📌 Trophée du jour : ' + c[2] + ' · +' + gain(DR[i].tk) + ' 🪙'); if (todays(S.daily.d).every((x) => S.daily.done.includes(x[0])) && !S.fullLog.includes(S.daily.d)) { S.fullLog = S.fullLog.concat(S.daily.d).slice(-60); S.fullDays++; S.bonusXp += DFULL.xp; S.tk += gain(DFULL.tk); msgs.push('🌟 Les 3 trophées du jour ! +' + gain(DFULL.tk) + ' 🪙'); } } });
    const w = weekly(S.weekly.w); if (!S.weekly.done.includes(w[0]) && (S.weekly.c[w[3]] || 0) >= w[4]) { S.weekly.done.push(w[0]); S.weeklyDone++; S.bonusXp += WR.xp; S.tk += gain(WR.tk); msgs.push('🗓️ Trophée de la semaine ! +' + gain(WR.tk) + ' 🪙'); }
    [[S.daily, pick(XD, S.daily.d, 10), XDR], [S.weekly, pick(XW, S.weekly.w, 8), XWR]].forEach((q) => q[1].forEach((c) => { const box = q[0]; if (!box.done.includes(c[0]) && (box.c[c[3]] || 0) >= c[4]) { box.done.push(c[0]); S.quests = (S.quests || 0) + 1; const xp = c[5] || q[2].xp; S.bonusXp += xp; S.tk += gain(q[2].tk); msgs.push('🧭 Quête réussie : ' + c[2] + ' · +' + xp + ' XP'); } }));
    if (window.TPSQ) msgs.push(...TPSQ.game(S, inc, d));
    return msgs;
  }
  /* un trio fait par moi pendant une partie */
  function trio(i) { const E = S.ex; ['first', 'combo', 'center', 'own', 'steal', 'spread'].forEach((k) => { if (i[k]) E[k] = (E[k] || 0) + 1; }); return commit(); }

  const byId = {}; LIST.forEach((t) => { byId[t.id] = t; });
  /* évaluation : renvoie les trophées nouvellement débloqués */
  function evalAll() {
    const fresh = [];
    for (let pass = 0; pass < 3; pass++) { if (levelOf(xpOf(S)).n >= 30) S.flags.phoenix = 1; LIST.forEach((t) => { if (!W[t.id] && t.val(S) >= t.need) { W[t.id] = Date.now(); fresh.push(t); } }); }
    return fresh;
  }
  /* bandeau discret */
  let q = [], busy = false;
  function banner(list) {
    if (!list.length) return;
    if (list.length > 3) q.push('🏅 ' + list.length + ' trophées débloqués !'); else list.forEach((t) => q.push(TIERS[t.tier][1] + ' ' + TIERS[t.tier][2] + ' · ' + t.name));
    next();
  }
  function next() {
    if (busy || !q.length) return; busy = true;
    let b = document.getElementById('trban'); if (!b) { b = document.createElement('div'); b.id = 'trban'; document.body.appendChild(b); }
    b.textContent = q.shift(); b.className = 'on';
    setTimeout(() => { b.className = ''; setTimeout(() => { busy = false; next(); }, 350); }, 2600);
  }
  function commit(silent, msgs) {
    const before = S.lvSeen || 0; const f = evalAll();
    if (boosted()) f.forEach((t) => { if (!t.g) S.tk += gain(TK[t.tier]) - TK[t.tier]; });
    const now = level().n; S.lvSeen = now; save();
    if (!silent) { try { (msgs || []).forEach((m) => q.push(m)); if (before && now > before) q.push('⭐ Niveau ' + now + ' atteint !'); banner(f); next(); } catch (e) {} }
    return f;
  }
  const dstr = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  /* fin de partie : g = infos de la partie */
  let lastG = null;
  function game(g) {
    const d = new Date(), ds = dstr(d), h = d.getHours(), dow = d.getDay(), mo = d.getMonth() + 1, da = d.getDate();
    if (S.gx === undefined) S.gx = S.played * 5 + S.wins * 10;
    { const h = g.humans || 1, v = gains(h, g.won), tk = gain(v.tk); S.gx += v.xp; S.tk += tk; lastG = { xp: v.xp, pts: v.pts, tk, humans: h }; }
    S.played++; S.mins += (g.dur || 0) / 60;
    const mt = g.myTrios || [];
    S.trios += mt.length; mt.forEach((n) => { S.num[n] = (S.num[n] || 0) + 1; });
    if (g.won) { S.wins++; S.cur++; S.best = Math.max(S.best, S.cur); S.lossCur = 0; } else { S.losses++; S.cur = 0; S.lossCur++; S.lossBest = Math.max(S.lossBest, S.lossCur); }
    if (g.won && mt.includes(7)) S.sevens++;
    if (g.won && ((S.cur > 0 && S.cur % 3 === 0) || S.wins % 10 === 0)) S.chests = (S.chests || 0) + (S.cur % 3 === 0 ? 1 : 0) + (S.wins % 10 === 0 ? 1 : 0);
    if (g.players >= 6) S.six++;
    if (g.team) { S.teamPlayed++; if (g.won) { S.teamWins++; S.tW[g.players] = (S.tW[g.players] || 0) + 1; } }
    if (g.won && g.dur && g.dur < 240) S.fast++;
    if (g.dur > 720) S.long++;
    if (g.online) { S.online++; if (g.won) S.onlineWins++; if (g.host) S.hosted++; } else if (g.won) S.botWins++;
    if (g.won && !g.team && (g.oppMax || 0) <= 1) S.crush++;
    if (g.won) { S.plW[g.players] = (S.plW[g.players] || 0) + 1; if (g.lv) S.lvW[g.lv] = (S.lvW[g.lv] || 0) + 1; }
    if (g.theme) { if (!S.themes.includes(g.theme)) S.themes.push(g.theme); S.thP[g.theme] = (S.thP[g.theme] || 0) + 1; if (g.won) S.thW[g.theme] = (S.thW[g.theme] || 0) + 1; }
    if (h < 5) S.night++;
    /* les flips et ratés sont comptés en direct */
    { const E = S.ex, up = (k, n) => { E[k] = (E[k] || 0) + (n === undefined ? 1 : n); }, exp = !g.online && g.lv === 'expert';
      if (exp) { up('expPlay'); up('expTrio', mt.length); if (g.won && mt.includes(7)) up('exp7'); if (g.won && (g.misses || 0) === 0) up('expPerfect'); }
      if (g.won && g.comeback) up('comeback'); if (g.won && (g.misses || 0) <= 2) up('calm');
      const R = S.rec; if (g.dur) { if (g.won && (!R.fast || g.dur < R.fast)) R.fast = Math.round(g.dur); R.long = Math.max(R.long || 0, Math.round(g.dur)); }
      R.trios = Math.max(R.trios || 0, mt.length); R.flips = Math.max(R.flips || 0, g.flips || 0); if (g.won && (R.miss === undefined || (g.misses || 0) < R.miss)) R.miss = g.misses || 0; }
    const dmsg = progress(g, d);
    if (g.won && (g.misses || 0) === 0 && (g.flips || 0) > 0) S.perfect++;
    if (!g.won && mt.length === 0) S.noTrio++;
    if (!g.won && mt.length === 2) S.close++;
    if (g.won && mt.length >= 3 && new Set(mt).size === mt.length) S.allDiff++;
    if (g.won && mt.length >= 3 && mt.every((n) => n >= 9)) S.big++;
    if (g.won && mt.length >= 3 && mt.every((n) => n <= 3)) S.small++;
    if (g.won && (g.misses || 0) >= 10) S.manyMiss++;
    if (g.won && g.dur && g.dur < 120) S.flags.hat = 1;
    /* jours */
    if (!S.days.includes(ds)) { S.days.push(ds); if (S.days.length > 500) S.days.shift(); }
    { const ms = String(d.getFullYear()) + '-' + mo; if (!S.months.includes(ms)) S.months.push(ms); const mm = S.months.map((x) => x.split('-')[1]); S.mcount = new Set(mm).size; }
    if (S.today.d === ds) S.today.n++; else S.today = { d: ds, n: 1 }; S.maxDay = Math.max(S.maxDay, S.today.n);
    { let st = 0; const set = new Set(S.days), c = new Date(d); while (set.has(dstr(c))) { st++; c.setDate(c.getDate() - 1); } S.dstreak = st; S.dbest = Math.max(S.dbest, st); }
    const F = S.flags; if (h >= 5 && h < 8) F.morning = 1; if (h >= 12 && h < 14) F.lunch = 1; if (h >= 16 && h < 17) F.snack = 1; if (h >= 18 && h < 20) F.aperitif = 1;
    if (dow === 0 || dow === 6) F.weekend = 1; if (dow === 1) F.monday = 1; if (dow === 5 && h >= 18) F.friday = 1;
    if (mo === 12 && (da === 24 || da === 25)) F.noel = 1; if (mo === 12 && da === 31) F.nye = 1; if (mo === 1 && da === 1) F.ny = 1; if (mo === 2 && da === 14) F.val = 1; if (mo === 4 && da === 1) F.fish = 1;
    if (mo === 6 && da === 21) F.music = 1; if (mo === 7 && da === 14) F.bast = 1; if (mo === 10 && da === 31) F.hall = 1; if (mo === 9 && da === 1) F.rent = 1;
    combos(g, mt, dow);
    /* v70 : points de saison, défis et objets */
    let more = [];
    try { if (window.TPSeason) more = more.concat(TPSeason.add(TPSeason.gamePoints(g)), TPSeason.monthlyGame(g)); if (window.TPDefis) more = more.concat(TPDefis.game(S, g)); } catch (e) {}
    return commit(false, dmsg.concat(more));
  }
  /* compteur simple + évaluation */
  function add(k, n) { S[k] = (S[k] || 0) + (n === undefined ? 1 : n); return commit(); }
  function flag(k) { if (S.flags[k]) return []; S.flags[k] = 1; return commit(); }
  function quiet(k, n) { S[k] = (S[k] || 0) + (n === undefined ? 1 : n); save(); } /* flips/ratés : sans évaluation à chaque carte */
  /* page des trophées */
  const HELP = { 'Saison': 'Vingt trophées qui changent de thème chaque mois et repartent à zéro.', 'Du jour': 'Trois trophées nouveaux chaque jour, un coffre si tu les réussis tous, des quêtes bonus (surtout des points de niveau) et un trophée de la semaine.', 'Bientôt': 'Les trophées que tu es le plus près de gagner. Un bon point de départ.', 'Tous': 'Toute la collection. Chaque ligne a jusqu\'à 4 paliers : bronze, argent, or puis coupe.', 'Maîtrise': 'Les plus durs : de longues séries de médailles et des coupes pour les meilleurs.', 'Expert': 'À gagner contre les bots Très dur.', 'Exploits': 'Les beaux coups pendant une partie : remontada, premier trio, trio pris dans les mains…', 'Prestige': 'Ton niveau, tes personnages secrets et ton profil.', 'Parties': 'Jouer, gagner, revenir, jouer à 3, 4, 5 ou 6.', 'Trios': 'Les trios réussis, les cartes retournées et les ratés.', 'Numéros': 'Un trophée pour chaque numéro de 1 à 12.', 'Séries': 'Les parties gagnées (ou perdues) d\'affilée.', 'Équipes': 'Le mode Équipes : victoires, passes, MVP, missions et ligue.', 'En ligne': 'Les parties avec tes amis, les invitations et le chat.', 'Thèmes': 'Jouer et gagner sur chaque table.', 'Thèmes+': 'Les combinaisons : table + numéro, niveau de bot ou nombre de joueurs.', 'Numéros+': 'Les combinaisons : numéro + niveau de bot, nombre de joueurs ou en ligne.', 'Niveaux': 'Battre chaque niveau de bot à 3, 4, 5 et 6 joueurs.', 'Calendrier': 'Des trophées selon le jour de la semaine.', 'Profil': 'Découvrir l\'appli : profil, réglages, invitations.', 'Fun': 'Les moments amusants, les dates spéciales et quelques secrets.', 'Collection': 'Débloquer des trophées, des personnages et des objets de la boutique.', 'Défis': '' };
  let helpOn = false;
  const CATS = ['Du jour', 'Saison', 'Bientôt', 'Tous', 'Maîtrise', 'Expert', 'Exploits', 'Prestige', 'Parties', 'Trios', 'Numéros', 'Séries', 'Équipes', 'En ligne', 'Thèmes', 'Thèmes+', 'Numéros+', 'Niveaux', 'Combinaisons', 'Calendrier', 'Profil', 'Fun', 'Collection'];
  let curCat = 'Du jour', curTier = -1, page = 1, allCats = false;
  const PAGE = 40;
  function summary() { const c = [0, 0, 0, 0]; LIST.forEach((t) => { if (W[t.id]) c[t.tier]++; }); return { tiers: c, got: c[0] + c[1] + c[2] + c[3], total: LIST.length }; }
  const bar = (v, max) => '<div class="trp"><s style="width:' + Math.min(100, Math.round(v / (max || 1) * 100)) + '%"></s></div>';
  function lvHtml() { const L = level(); return '<div class="lvbox"><b class="lvn">' + L.n + '</b><div><strong>' + L.title + '</strong>' + bar(L.xp - L.from, L.to - L.from) + '<small>' + (L.xp - L.from) + ' / ' + (L.to - L.from) + ' XP avant le niveau ' + (L.n + 1) + '</small></div></div>'; }
  const left = () => { const n = new Date(), m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1); const min = Math.max(1, Math.ceil((m - n) / 60000)); return min >= 60 ? Math.floor(min / 60) + ' h ' + String(min % 60).padStart(2, '0') : min + ' min'; };
  const DAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  function weekDots() { let h = ''; for (let k = 6; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); const ok = (S.fullLog || []).includes(dstr(d)); h += '<span class="' + (ok ? 'on' : '') + (k ? '' : ' now') + '"><i>' + (ok ? '🌟' : '·') + '</i><small translate="no">' + DAYS[d.getDay()] + '</small></span>'; } return '<div class="dweek">' + h + '</div>'; }
  function chHtml() {
    const c = challenges(), done = c.daily.filter((x) => x.done).length;
    const card = (x, i) => '<div class="dtro t' + i + (x.done ? ' on' : '') + '"><i class="dmed">' + (x.done ? TIERS[i][1] : x.icon) + '</i><div class="trt"><small>' + TIERS[i][2] + '</small><b>' + x.text + '</b>' + bar(x.v, x.need) + '<em>' + x.v + ' / ' + x.need + '</em></div><div class="drw">' + (x.done ? '<span class="ok">✅</span>' : '<span>+' + x.tk + ' 🪙</span><small>+' + x.xp + ' XP</small>') + '</div></div>';
    const w = c.weekly;
    const quest = (x) => '<div class="dtro qst' + (x.done ? ' on' : '') + '"><i class="dmed">' + (x.done ? '✅' : x.icon) + '</i><div class="trt"><b>' + x.text + '</b>' + bar(x.v, x.need) + '<em>' + x.v + ' / ' + x.need + '</em></div><div class="drw">' + (x.done ? '<span class="ok">✅</span>' : '<span>+' + x.xp + ' XP</span>') + '</div></div>';
    return '<h4 class="trh">Trophées du jour</h4><p class="tdesc dleft">⏳ Nouveaux trophées dans ' + left() + '</p>' + c.daily.map(card).join('') +
      '<div class="dchest' + (done === 3 ? ' on' : '') + '"><i>' + (done === 3 ? '🎉' : '🎁') + '</i><div class="trt"><b>Coffre des 3 trophées</b>' + bar(done, 3) + '<em>' + done + ' / 3</em></div><div class="drw">' + (done === 3 ? '<span class="ok">✅</span>' : '<span>+' + c.full.tk + ' 🪙</span><small>+' + c.full.xp + ' XP</small>') + '</div></div>' +
      '<h4 class="trh">🧭 Quêtes bonus du jour</h4>' + c.extra.map(quest).join('') +
      '<h4 class="trh">🗺️ Grandes quêtes de la semaine</h4>' + c.wextra.map(quest).join('') +
      '<h4 class="trh">Mes 7 derniers jours</h4>' + weekDots() +
      '<h4 class="trh">Trophée de la semaine</h4><div class="dtro wk' + (w.done ? ' on' : '') + '"><i class="dmed">' + (w.done ? '🏆' : w.icon) + '</i><div class="trt"><b>' + w.text + '</b>' + bar(w.v, w.need) + '<em>' + w.v + ' / ' + w.need + '</em></div><div class="drw">' + (w.done ? '<span class="ok">✅</span>' : '<span>+' + w.tk + ' 🪙</span><small>+' + w.xp + ' XP</small>') + '</div></div>' +
      '<p class="tdesc">Les trophées changent chaque jour et chaque lundi.</p>';
  }
  const tkHtml = () => '<div class="tkbar"><span><i>🪙</i> <b>' + tokens() + '</b> jetons</span><button type="button" data-shop="1">🎭 Boutique</button></div>';
  const showcase = (ids) => (ids || []).filter((id) => byId[id] && W[id]).map((id) => byId[id]);
  function render(root) {
    if (!root) return; const sm = summary();
    const rows = [], seen = {};
    let list = LIST;
    if (curCat === 'Bientôt') { const nx = {}; LIST.forEach((t) => { if (!W[t.id] && !t.secret && !nx[t.ser || t.id]) nx[t.ser || t.id] = t; }); list = Object.keys(nx).map((k) => nx[k]).filter((t) => t.need > 1 && t.val(S) > 0).sort((a, b) => b.val(S) / b.need - a.val(S) / a.need).slice(0, 12); if (!list.length) rows.push('<p class="tdesc">Joue une partie pour voir tes prochains trophées.</p>'); }
    if (curCat === 'Saison') { rows.push(window.TPSQ ? TPSQ.trophyHtml() : ''); list = []; }
    if (curCat === 'Du jour') { rows.push(chHtml()); list = LIST.filter((t) => t.cat === 'Défis'); }
    const bySer = {}; LIST.forEach((x) => { if (x.ser) (bySer[x.ser] || (bySer[x.ser] = [])).push(x); });
    let shown = 0, more = false;
    list.forEach((t) => {
      if (shown >= PAGE * page) { more = true; return; }
      if (curCat !== 'Tous' && curCat !== 'Bientôt' && t.cat !== (curCat === 'Du jour' ? 'Défis' : curCat)) return;
      if (t.ser) { if (seen[t.ser]) return; seen[t.ser] = 1; const all = bySer[t.ser]; const got = all.filter((x) => W[x.id]).length; if (curTier >= 0 && !all.some((x) => x.tier === curTier && W[x.id])) return;
        const nx = all.find((x) => !W[x.id]), v = t.val(S), tgt = nx ? nx.need : all[3].need, pc = Math.min(100, Math.round(v / tgt * 100));
        const best = all.reduce((a, x) => (W[x.id] && x.tier > a ? x.tier : a), -1);
        shown++; rows.push('<div class="trr' + (got ? ' on tm' + best : '') + '"><i class="tri">' + (got ? t.icon : '🔒') + '</i><div class="trt"><b>' + t.name + '</b><small>' + (nx ? nx.desc : 'Tous les niveaux obtenus !') + '</small><div class="trp"><s style="width:' + pc + '%"></s></div><em>' + Math.min(v, tgt) + ' / ' + tgt + '</em></div><div class="trm">' + all.map((x) => '<span class="' + (W[x.id] ? 'g t' + x.tier : '') + '" title="' + TIERS[x.tier][2] + ' · ' + x.need + '">' + (W[x.id] ? TIERS[x.tier][1] : '○') + '</span>').join('') + '</div></div>');
      } else { const got = !!W[t.id]; if (curTier >= 0 && !(got && t.tier === curTier)) return;
        shown++; rows.push('<div class="trr' + (got ? ' on tm' + t.tier : '') + '"><i class="tri">' + (got ? t.icon : (t.secret ? '❔' : '🔒')) + '</i><div class="trt"><b>' + (!got && t.secret ? 'Trophée secret' : t.name) + '</b><small>' + (!got && t.secret ? 'À toi de le trouver…' : t.desc) + '</small></div><div class="trm"><span class="' + (got ? 'g t' + t.tier : '') + '" title="' + TIERS[t.tier][2] + '">' + (got ? TIERS[t.tier][1] : TIERS[t.tier][1].replace(/./gu, '○')) + '</span></div></div>'); }
    });
    if (more) rows.push('<button type="button" class="big ghost small trmore" data-more="1">Voir plus</button>');
    root.innerHTML = lvHtml() + '<p class="tdesc lvhow">⭐ Monte de niveau avec les victoires, les trophées et les défis.<br>🔒 = pas encore gagné : remplis l\'objectif pour l\'ouvrir.</p>' + tkHtml() + '<div class="trsum">' + TIERS.map((x, i) => '<button type="button" class="' + (curTier === i ? 'on' : '') + '" data-tier="' + i + '">' + x[1] + ' <b>' + sm.tiers[i] + '</b></button>').join('') + '<span>' + sm.got + ' / ' + sm.total + '</span></div><div class="trtabs cats' + (allCats ? ' all' : '') + '">' + CATS.map((c) => '<button type="button" class="' + (c === curCat ? 'on' : '') + (CATS.indexOf(c) < 4 ? ' main' : '') + '" data-cat="' + c + '">' + c + (c === curCat ? ' <u class="trq" data-q="1" aria-label="Explication">?</u>' : '') + '</button>').join('') + '</div><button type="button" class="catmore" data-allc="1">' + (allCats ? '▲ Fermer les catégories' : '📂 Toutes les catégories') + '</button>' + (helpOn ? '<p class="trhelp"><b>' + curCat + '</b> — ' + HELP[curCat] + '</p>' : '') + '<div class="trlist">' + (rows.join('') || '<p class="tdesc">Rien ici pour l\'instant.</p>') + '</div>';
    root.onclick = (e) => { if (e.target.closest('[data-shop]')) { window.TPShop && TPShop.open(); return; } if (e.target.closest('[data-q]')) { helpOn = !helpOn; render(root); return; } if (e.target.closest('[data-allc]')) { allCats = !allCats; render(root); return; } const c = e.target.closest('[data-cat]'); if (c) { curCat = c.dataset.cat; page = 1; helpOn = false; allCats = false; render(root); return; } if (e.target.closest('[data-more]')) { page++; const l = root.querySelector('.trlist'), y = l ? l.scrollTop : 0, sh = root.closest('.sheet'), sy = sh ? sh.scrollTop : 0; render(root); const n = root.querySelector('.trlist'); if (n) n.scrollTop = y; if (sh) sh.scrollTop = sy; return; } const t = e.target.closest('[data-tier]'); if (t) { const v = +t.dataset.tier; curTier = curTier === v ? -1 : v; page = 1; render(root); } };
  }
  /* v61 : points de partie figés et personnages secrets déjà gagnés conservés */
  if (S.gx === undefined) {
    S.gx = (S.played || 0) * 5 + (S.wins || 0) * 10;
    const old = { ghost: S.wins >= 10, dragon: S.trios >= 100, robot: n0(S.lvW, 'expert') >= 1, unicorn: Object.keys(S.thW || {}).length >= 7, seven: S.sevens >= 3, sage: S.dailyDone >= 10 };
    Object.keys(old).forEach((k) => { if (old[k]) S.flags['sec_' + k] = 1; });
    save();
  }
  /* rétro-attribution silencieuse au chargement */
  { if (!S.lvSeen) S.lvSeen = 0; const f = evalAll(); if (f.length) { save(); if (f.length) setTimeout(() => banner(f), 2500); } }
  window.TPTr = { lastGain: () => lastG, gains, gainsBox, bonus(n) { n = gain(n); S.tk += n; save(); return n; }, reward(tk, xp) { S.tk += tk; S.bonusXp = (S.bonusXp || 0) + xp; commit(); return { tk, xp }; }, gain, boosted, save, commit: () => commit(), say(m) { q.push(m); next(); }, tokens, earned, bought: () => bought(S), owns, buy, grant, give, team, TK, game, add, flag, quiet, trio, render, summary, list: LIST, tiers: TIERS, get: () => S, won: () => W, byId, THN, level, levelOf, TITLES, XTITLES, titles, challenges, secret, showcase, defaults: () => JSON.parse(JSON.stringify(DEF())) };
})();
