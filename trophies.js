/* v56 : trophées à 4 niveaux (bronze, argent, or, coupe). Tout est stocké sur ce téléphone (tp_tr = compteurs, tp_trw = déblocages). */
(function () {
  const TIERS = [['bronze', '🥉', 'Bronze'], ['argent', '🥈', 'Argent'], ['or', '🥇', 'Or'], ['coupe', '🏆', 'Coupe']];
  const TH = ['neon', 'haunt', 'xmas', 'easter', 'love', 'beach', 'ski', 'hell', 'jungle', 'space', 'pirates', 'cyber', 'west', 'castle'];
  const THN = { neon: ['🟣', 'Néon'], haunt: ['🎃', 'Maison hantée'], xmas: ['🎄', 'Noël'], easter: ['🐣', 'Pâques'], love: ['💘', 'Saint-Valentin'], beach: ['🏖️', 'Plage'], ski: ['⛷️', 'Ski'], hell: ['🔥', 'Les Enfers'], jungle: ['🐒', 'Jungle'], space: ['🚀', 'Espace'], pirates: ['🏴‍☠️', 'Pirates'], cyber: ['🤖', 'Cyberpunk'], west: ['🤠', 'Far West'], castle: ['🏰', 'Moyen-Âge'] };
  const NUMI = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟', '🕚', '🕛'];
  const DEF = () => ({ played: 0, wins: 0, losses: 0, lossCur: 0, lossBest: 0, trios: 0, sevens: 0, best: 0, cur: 0, six: 0, teamPlayed: 0, teamWins: 0, botWins: 0, online: 0, onlineWins: 0, hosted: 0, fast: 0, long: 0, crush: 0, night: 0, days: [], months: [], dstreak: 0, dbest: 0, today: { d: '', n: 0 }, maxDay: 0, mins: 0, flips: 0, misses: 0, chat: 0, shares: 0, reconn: 0, avatars: 0, names: 0, tuto: 0, tutoDone: 0, bug: 0, quits: 0, trophOpen: 0, themes: [], thW: {}, thP: {}, num: {}, plW: {}, lvW: {}, tW: {}, flags: {}, perfect: 0, noTrio: 0, close: 0, allDiff: 0, big: 0, small: 0, manyMiss: 0, setCh: 0 });
  let S = DEF(), W = {};
  const load = () => { try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem('tp_tr'))); } catch (e) { S = DEF(); } try { W = JSON.parse(localStorage.getItem('tp_trw')) || {}; } catch (e) { W = {}; } };
  const save = () => { try { localStorage.setItem('tp_tr', JSON.stringify(S)); localStorage.setItem('tp_trw', JSON.stringify(W)); } catch (e) {} };
  load();
  const n0 = (o, k) => (o && o[k]) || 0;
  const LIST = [];
  const sing = (d, n) => (n === 1 ? d.replace(/\b1 (parties|trios|jours|minutes|cartes|messages|trophées|réglages|thèmes|fois)\b/, (m, w) => '1 ' + (w === 'fois' ? w : w.slice(0, -1))) : d);
  /* série à 4 paliers */
  function ser(cat, id, icon, name, desc, val, th) {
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
  ser('Thèmes', 'themes', '🎨', 'Globe-trotter des thèmes', 'Jouer avec {n} thèmes différents', (s) => s.themes.length, [2, 5, 9, 14]);
  TH.forEach((t) => ser('Thèmes', 'thw_' + t, THN[t][0], 'Maître ' + THN[t][1], 'Gagner {n} parties sur la table ' + THN[t][1], (s) => n0(s.thW, t), [1, 5, 15, 40]));
  TH.forEach((t) => uni('Thèmes', 'thp_' + t, THN[t][0], 'Bienvenue : ' + THN[t][1], 'Jouer une partie sur la table ' + THN[t][1], 0, (s) => n0(s.thP, t) >= 1));
  uni('Thèmes', 'thw_all', '🌈', 'Tous les thèmes gagnés', 'Gagner au moins une partie sur chacun des 14 thèmes', 3, (s) => TH.every((t) => n0(s.thW, t) >= 1));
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
  /* ── Méta : nombre de trophées ── */
  ser('Collection', 'meta', '🗃️', 'Collectionneur', 'Débloquer {n} trophées', () => Object.keys(W).filter((k) => k.indexOf('meta_') !== 0).length, [10, 50, 150, 300]);

  const byId = {}; LIST.forEach((t) => { byId[t.id] = t; });
  /* évaluation : renvoie les trophées nouvellement débloqués */
  function evalAll() {
    const fresh = [];
    for (let pass = 0; pass < 2; pass++) LIST.forEach((t) => { if (!W[t.id] && t.val(S) >= t.need) { W[t.id] = Date.now(); fresh.push(t); } });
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
  function commit(silent) { const f = evalAll(); save(); if (!silent) { try { banner(f); } catch (e) {} } return f; }
  const dstr = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  /* fin de partie : g = infos de la partie */
  function game(g) {
    const d = new Date(), ds = dstr(d), h = d.getHours(), dow = d.getDay(), mo = d.getMonth() + 1, da = d.getDate();
    S.played++; S.mins += (g.dur || 0) / 60;
    const mt = g.myTrios || [];
    S.trios += mt.length; mt.forEach((n) => { S.num[n] = (S.num[n] || 0) + 1; });
    if (g.won) { S.wins++; S.cur++; S.best = Math.max(S.best, S.cur); S.lossCur = 0; } else { S.losses++; S.cur = 0; S.lossCur++; S.lossBest = Math.max(S.lossBest, S.lossCur); }
    if (g.won && mt.includes(7)) S.sevens++;
    if (g.players >= 6) S.six++;
    if (g.team) { S.teamPlayed++; if (g.won) { S.teamWins++; S.tW[g.players] = (S.tW[g.players] || 0) + 1; } }
    if (g.won && g.dur && g.dur < 240) S.fast++;
    if (g.dur > 720) S.long++;
    if (g.online) { S.online++; if (g.won) S.onlineWins++; if (g.host) S.hosted++; } else if (g.won) S.botWins++;
    if (g.won && !g.team && (g.oppMax || 0) <= 1) S.crush++;
    if (g.won) { S.plW[g.players] = (S.plW[g.players] || 0) + 1; if (g.lv) S.lvW[g.lv] = (S.lvW[g.lv] || 0) + 1; }
    if (g.theme) { if (!S.themes.includes(g.theme)) S.themes.push(g.theme); S.thP[g.theme] = (S.thP[g.theme] || 0) + 1; if (g.won) S.thW[g.theme] = (S.thW[g.theme] || 0) + 1; }
    if (h < 5) S.night++;
    S.flips += 0; /* les flips et ratés sont comptés en direct */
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
    return commit();
  }
  /* compteur simple + évaluation */
  function add(k, n) { S[k] = (S[k] || 0) + (n === undefined ? 1 : n); return commit(); }
  function flag(k) { if (S.flags[k]) return []; S.flags[k] = 1; return commit(); }
  function quiet(k, n) { S[k] = (S[k] || 0) + (n === undefined ? 1 : n); save(); } /* flips/ratés : sans évaluation à chaque carte */
  /* page des trophées */
  const CATS = ['Tous', 'Parties', 'Trios', 'Numéros', 'Séries', 'Équipes', 'En ligne', 'Thèmes', 'Profil', 'Fun', 'Collection'];
  let curCat = 'Tous', curTier = -1;
  function summary() { const c = [0, 0, 0, 0]; LIST.forEach((t) => { if (W[t.id]) c[t.tier]++; }); return { tiers: c, got: c[0] + c[1] + c[2] + c[3], total: LIST.length }; }
  function render(root) {
    if (!root) return; const sm = summary();
    const rows = [], seen = {};
    LIST.forEach((t) => {
      if (curCat !== 'Tous' && t.cat !== curCat) return;
      if (t.ser) { if (seen[t.ser]) return; seen[t.ser] = 1; const all = LIST.filter((x) => x.ser === t.ser); const got = all.filter((x) => W[x.id]).length; if (curTier >= 0 && !all.some((x) => x.tier === curTier && W[x.id])) return;
        const nx = all.find((x) => !W[x.id]), v = t.val(S), tgt = nx ? nx.need : all[3].need, pc = Math.min(100, Math.round(v / tgt * 100));
        rows.push('<div class="trr' + (got ? ' on' : '') + '"><i class="tri">' + (got ? t.icon : '🔒') + '</i><div class="trt"><b>' + t.name + '</b><small>' + (nx ? nx.desc : 'Tous les niveaux obtenus !') + '</small><div class="trp"><s style="width:' + pc + '%"></s></div><em>' + Math.min(v, tgt) + ' / ' + tgt + '</em></div><div class="trm">' + all.map((x) => '<span class="' + (W[x.id] ? 'g t' + x.tier : '') + '" title="' + TIERS[x.tier][2] + ' · ' + x.need + '">' + (W[x.id] ? TIERS[x.tier][1] : '○') + '</span>').join('') + '</div></div>');
      } else { const got = !!W[t.id]; if (curTier >= 0 && !(got && t.tier === curTier)) return;
        rows.push('<div class="trr' + (got ? ' on' : '') + '"><i class="tri">' + (got ? t.icon : (t.secret ? '❔' : '🔒')) + '</i><div class="trt"><b>' + (!got && t.secret ? 'Trophée secret' : t.name) + '</b><small>' + (!got && t.secret ? 'À toi de le trouver…' : t.desc) + '</small></div><div class="trm"><span class="' + (got ? 'g t' + t.tier : '') + '" title="' + TIERS[t.tier][2] + '">' + (got ? TIERS[t.tier][1] : TIERS[t.tier][1].replace(/./gu, '○')) + '</span></div></div>'); }
    });
    root.innerHTML = '<div class="trsum">' + TIERS.map((x, i) => '<button type="button" class="' + (curTier === i ? 'on' : '') + '" data-tier="' + i + '">' + x[1] + ' <b>' + sm.tiers[i] + '</b></button>').join('') + '<span>' + sm.got + ' / ' + sm.total + '</span></div><div class="trtabs">' + CATS.map((c) => '<button type="button" class="' + (c === curCat ? 'on' : '') + '" data-cat="' + c + '">' + c + '</button>').join('') + '</div><div class="trlist">' + (rows.join('') || '<p class="tdesc">Rien ici pour l\'instant.</p>') + '</div>';
    root.onclick = (e) => { const c = e.target.closest('[data-cat]'); if (c) { curCat = c.dataset.cat; render(root); return; } const t = e.target.closest('[data-tier]'); if (t) { const v = +t.dataset.tier; curTier = curTier === v ? -1 : v; render(root); } };
  }
  /* rétro-attribution silencieuse au chargement */
  { const f = evalAll(); if (f.length) { save(); if (f.length) setTimeout(() => banner(f), 2500); } }
  window.TPTr = { game, add, flag, quiet, render, summary, list: LIST, tiers: TIERS, get: () => S, won: () => W, byId, THN };
})();
