/* v57 : page « Mon profil » — statut, cadres, titres, trio préféré, records, vitrine, persos secrets, export / import par code. */
(function () {
  /* id, nom, condition affichée, test sur le résumé des trophées */
  const FRAMES = [
    ['none', 'Aucun', 'Toujours disponible', () => [1, 1]],
    ['bronze', 'Bronze', '100 trophées', (s) => [s.got, 100]], ['argent', 'Argent', '400 trophées', (s) => [s.got, 400]],
    ['neon', 'Néon', '1200 trophées', (s) => [s.got, 1200]], ['legende', 'Légende', '3000 trophées', (s) => [s.got, 3000]]
  ];
  let H = null, mode = 'main', pendingImport = null, tmode = 'normal', after = null;
  const root = () => document.getElementById('myprof');
  const frameState = (f) => { const [v, n] = f[3](TPTr.summary()); return { ok: v >= n, v: Math.min(v, n), n }; };
  const shopFrame = (id) => !!(window.TPCos && TPCos.byId[id] && TPCos.byId[id].kind === 'frame');
  const frameOk = (id) => { const f = FRAMES.find((x) => x[0] === id); return f ? frameState(f).ok : shopFrame(id) && TPCos.owned(id); };
  /* les anciens cadres retirés, ou plus assez mérités, sont enlevés */
  const cleanFrame = () => { const p = H && H.get(); if (p && p.frame && p.frame !== 'none' && !frameOk(p.frame)) H.save(Object.assign({}, p, { frame: 'none' })); };
  const unlocked = (c) => !c.secret || TPTr.secret(c.secret).ok;
  const secrets = () => (window.XCHARS || []).filter((c) => c.secret);
  const refreshHints = () => secrets().forEach((c) => { const s = TPTr.secret(c.secret); c.hint = s.hint + ' (' + s.v + ' / ' + s.need + ')'; });
  function title() {
    const p = H && H.get(), lv = TPTr.level(); const t = p && p.title && TPTr.titles().find((x) => x.name === p.title && x.ok);
    return t ? t.name : lv.title;
  }
  const time = (s) => (s ? Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0') + ' s' : '—');
  function favorite(s) { let best = 0, n = 0; for (let i = 1; i <= 12; i++) { const v = (s.num && s.num[i]) || 0; if (v > n) { n = v; best = i; } } return { num: best, n }; }
  function favHtml(s) {
    const f = favorite(s); if (!f.num) return '<p class="tdesc">Fais ton premier trio pour le découvrir.</p>';
    const c = window.CARDS[f.num - 1];
    return '<div class="favt"><div class="card up" data-num="' + f.num + '" style="--w:64px;position:relative"><div class="inner"><div class="face cback"><i></i></div><div class="face front" style="--a:' + c.a + ';--b:' + c.b + '">' + window.artSvg(f.num) + '<b class="num">' + f.num + '</b><em>' + c.name + '</em></div></div></div><div><strong>Trio de ' + f.num + '</strong><small>' + c.name + ' · réussi ' + f.n + ' fois</small></div></div>';
  }
  function recHtml(s) {
    const R = s.rec || {}, cells = [['🔥', 'Meilleure série', s.best || 0], ['⚡', 'Victoire la plus rapide', time(R.fast)], ['⏳', 'Partie la plus longue', time(R.long)], ['✨', 'Trios en une partie', R.trios || 0], ['🃏', 'Cartes retournées en une partie', R.flips || 0], ['🎯', 'Victoire avec le moins de ratés', R.miss === undefined ? '—' : R.miss], ['🌞', 'Parties en un jour', s.maxDay || 0], ['📅', 'Jours de suite', s.dbest || 0]];
    return '<div class="recs">' + cells.map((c) => '<div><i>' + c[0] + '</i><b>' + c[2] + '</b><small>' + c[1] + '</small></div>').join('') + '</div>';
  }
  /* v1.4 : où l'on en est dans les deux classements */
  function rankCards(g, mois, pts, tap) {
    const one = (k, label, name, p) => '<' + (tap ? 'button type="button" data-p="' + k + '"' : 'div') + ' class="pfrank"><small>' + label + '</small><b>' + name + '</b><em>' + p + '</em></' + (tap ? 'button' : 'div') + '>';
    return '<div class="pfranks">' + one('rkgen', '⭐ Classement général', g ? g.icon + ' ' + g.name : '—', g ? g.pts + ' pts' : 'Pas à jour') + one('rkmois', '🗓️ Classement du mois', mois || '—', pts + ' pts') + '</div>';
  }
  const preview = (k, icon, label, line) => '<button type="button" class="pfmore" data-p="' + k + '"><i>' + icon + '</i><span><b>' + label + '</b><small>' + line + '</small></span><em>›</em></button>';
  const numsHtml = (c, rate, tro, troT) => '<div class="recs"><div><i>🎮</i><b>' + c.played + '</b><small>Parties</small></div><div><i>🏆</i><b>' + c.wins + '</b><small>Victoires</small></div><div><i>📈</i><b>' + rate + ' %</b><small>Réussite</small></div><div><i>🏅</i><b>' + tro + '</b><small>Trophées sur ' + troT + '</small></div></div>';
  /* v1.9 : les petites cases Chaussures et Gants du profil */
  function wearCard(p, k) {
    const K = TPCos.KINDS[k], it = TPCos.byId[p[K.field]], n = K.list.filter((x) => TPCos.owned(x.id)).length;
    return '<button type="button" class="pfmore pfwear" data-p="' + k + '"><i>' + (it && it.kind === k ? TPCos.art(it) : K.icon) + '</i><span><b>' + K.name + '</b><small>' + (it && it.kind === k ? it.name : n ? 'Rien de porté · ' + n + ' à toi' : 'Rien pour l’instant') + '</small></span><em>›</em></button>';
  }
  /* v1.6 : titres, cadres, persos, auras, danses et compagnons rangés dans « Ma collection » */
  let inColl = false;
  function open(keep) {
    inColl = false;
    const el = root(), p = H.get(); if (!p) { H.edit(); return; }
    const sc = keep ? el.querySelector('.sheet').scrollTop : 0;
    const s = TPTr.get(), sm = TPTr.summary(), lv = TPTr.level(), won = TPTr.won();
    const show = TPTr.showcase(p.show);
    const T = TPTr.titles(), nT = T.filter((t) => t.ok).length, nS = secrets().filter(unlocked).length, nF = FRAMES.slice(1).filter((f) => frameState(f).ok).length + TPCos.KINDS.frame.list.filter((f) => TPCos.owned(f.id)).length;
    const rate = s.played ? Math.round(s.wins / s.played * 100) : 0;
    refreshHints();
    el.innerHTML = '<div class="sheet setsheet mpsheet"><h3>👤 Mon profil</h3>' +
      '<div class="mphead"><div class="mpav">' + H.av(p.av, TPCos.classes(TPCos.pack(p))) + '</div><strong>' + TPCos.nm(p.name, TPCos.pack(p)) + '</strong><span class="mpti">' + title() + '</span>' +
      '<button type="button" class="big ghost small" data-p="edit">✏️ Nom et personnage</button></div>' +
      '<div class="lvbox"><b class="lvn">' + lv.n + '</b><div><strong>Niveau ' + lv.n + '</strong><div class="trp"><s style="width:' + Math.round((lv.xp - lv.from) / (lv.to - lv.from) * 100) + '%"></s></div><small>' + (lv.xp - lv.from) + ' / ' + (lv.to - lv.from) + ' XP avant le niveau ' + (lv.n + 1) + '</small></div></div>' +
      (window.TPSeason ? rankCards(TPSeason.gen(), TPSeason.state().info.icon + ' ' + TPSeason.RANKS[TPSeason.state().rank][0], TPSeason.state().pts, true) : '') +
      '<div class="tkbar"><span><i>🪙</i> <b>' + TPTr.tokens() + '</b> jetons</span><button type="button" data-p="shop">🎭 Boutique ' + TPShop.count().got + ' / ' + TPShop.count().total + '</button></div>' +
      '<div class="setsec"><div class="setlab">💭 Mon statut</div><div class="stin"><input id="mp-status" maxlength="40" placeholder="Ex. : Roi du trio de 7" value="' + H.esc(p.status || '') + '"><button type="button" data-p="status">OK</button></div></div>' +
      '<button type="button" class="pfbook" data-p="book"><i>📒</i><span><b>Le Tripotarium</b><u>Le livret des 100 objets</u></span><small>' + (window.TPDefis ? TPDefis.objects() : 0) + ' / 100</small></button>' +
      preview('collection', '🗃️', 'Ma collection', 'Titres, cadres, persos secrets, auras, danses, compagnons, écritures') +
      wearCard(p, 'shoes') + wearCard(p, 'glove') +
      preview('stats', '📊', 'Mes chiffres', '🎮 Parties : ' + s.played) +
      '<div class="setsec"><div class="setlab">❤️ Mon trio préféré</div>' + favHtml(s) + '</div>' +
      preview('records', '🥇', 'Mes records', '🔥 Meilleure série : ' + (s.best || 0)) +
      '<div class="setsec"><div class="setlab">🪟 Ma vitrine <b>' + show.length + ' / 3</b></div><div class="showc">' + (show.length ? show.map((t) => '<div class="t' + t.tier + '"><i>' + t.icon + '</i><b>' + t.name + '</b><small>' + TPTr.tiers[t.tier][1] + ' ' + TPTr.tiers[t.tier][2] + '</small></div>').join('') : '<p class="tdesc">Épingle tes 3 plus beaux trophées.</p>') + '</div><button type="button" class="big ghost small" data-p="vitrine">🏆 Trophées de ma vitrine</button></div>' +
      '<div class="setsec"><div class="setlab">💾 Sauvegarde par code</div><p class="tdesc">Le code contient ton profil, tes trophées, tes records et tes réglages. Garde-le ou colle-le sur un autre téléphone.</p><div class="stin"><button type="button" data-p="export">📤 Exporter mon code</button><button type="button" data-p="import">📥 Importer un code</button></div><div id="mp-io"></div></div>' +
      '<div class="okbar"><button type="button" class="big neon small" data-p="close">OK</button></div></div>';
    el.classList.remove('hidden'); mode = 'main';
    el.querySelector('.sheet').scrollTop = sc;
  }
  /* v1.1 : ce qu'un ami peut voir (ni jetons ni sauvegarde) */
  function card() {
    const p = H.get() || {}, s = TPTr.get(), sm = TPTr.summary(), lv = TPTr.level(), T = TPTr.titles(), st = window.TPSeason ? TPSeason.state() : null, f = favorite(s), cos = TPShop.count();
    refreshHints();
    return { lv: lv.n, xp: lv.xp - lv.from, need: lv.to - lv.from, title: title(), status: p.status || '', look: TPCos.pack(p), rank: st ? st.info.icon + ' ' + TPSeason.RANKS[st.rank][0] : '', sea: st ? st.info.code : 0, pts: st ? st.pts : 0, tot: window.TPSeason ? TPSeason.gen().pts : 0,
      obj: window.TPDefis ? TPDefis.objects() : 0, nT: T.filter((t) => t.ok).length, tT: T.length, nF: FRAMES.slice(1).filter((x) => frameState(x).ok).length + TPCos.KINDS.frame.list.filter((x) => TPCos.owned(x.id)).length, tF: FRAMES.length - 1 + TPCos.KINDS.frame.list.length,
      nS: secrets().filter(unlocked).length, tS: secrets().length, nC: cos.got, tC: cos.total, played: s.played, wins: s.wins, trios: s.trios, tro: sm.got, troT: sm.total, fav: f.num, favN: f.n,
      best: s.best, maxDay: s.maxDay, dbest: s.dbest, rec: s.rec, show: (p.show || []).filter((id) => TPTr.won()[id]).slice(0, 3) };
  }
  const num = (v) => (typeof v === 'number' && isFinite(v) && v > 0 ? Math.min(Math.floor(v), 1e9) : 0);
  const txt = (v) => (typeof v === 'string' ? v : '').replace(/[<>]/g, '').slice(0, 40);
  /* nettoie ce qui vient d'un autre téléphone */
  function safeCard(p) {
    if (!isObj(p)) return null;
    const c = { lv: num(p.lv) || 1, title: txt(p.title), status: txt(p.status), rank: txt(p.rank) };
    ['sea', 'pts', 'xp', 'need', 'nT', 'tT', 'nF', 'tF', 'nS', 'tS', 'nC', 'tC', 'played', 'wins', 'trios', 'tro', 'troT', 'favN', 'best', 'maxDay', 'dbest'].forEach((k) => { c[k] = num(p[k]); });
    c.tot = typeof p.tot === 'number' ? num(p.tot) : -1;
    c.obj = Math.min(100, num(p.obj)); c.fav = num(p.fav) <= 12 ? num(p.fav) : 0;
    c.look = typeof p.look === 'string' ? p.look.split('~').filter((id) => /^[A-Za-z0-9_-]{1,24}$/.test(id) && window.TPCos && TPCos.byId.hasOwnProperty(id)).slice(0, 7).join('~') : '';
    c.rec = {}; const R = isObj(p.rec) ? p.rec : {}; ['fast', 'long', 'trios', 'flips', 'miss'].forEach((k) => { if (typeof R[k] === 'number' && isFinite(R[k]) && R[k] >= 0) c.rec[k] = Math.floor(R[k]); });
    c.show = (Array.isArray(p.show) ? p.show : []).filter((id) => typeof id === 'string' && TPTr.byId.hasOwnProperty(id)).slice(0, 3);
    return c;
  }
  const fold = (icon, label, line, body) => '<details class="pffold"><summary class="pfmore"><i>' + icon + '</i><span><b>' + label + '</b><small>' + line + '</small></span><em>›</em></summary>' + body + '</details>';
  /* même présentation que « Mon profil » */
  function view(data, name, av) {
    const c = safeCard(data), head = '<div class="mphead"><div class="mpav">' + H.av(av, c ? TPCos.classes(c.look) : '') + '</div><strong>' + TPCos.nm(name, c ? c.look : '') + '</strong>' + (c ? '<span class="mpti">' + H.esc(c.title) + '</span>' : '') + (c && c.status ? '<p class="tdesc">« ' + H.esc(c.status) + ' »</p>' : '') + '</div>';
    if (!c) return head;
    const tile = (i, b, n) => '<button type="button" class="ro"><i>' + i + '</i><b>' + b + '</b><small>' + n + '</small></button>', rate = c.played ? Math.min(100, Math.round(c.wins / c.played * 100)) : 0;
    const show = c.show.map((id) => TPTr.byId[id]);
    return head + '<div class="lvbox"><b class="lvn">' + c.lv + '</b><div><strong>Niveau ' + c.lv + '</strong><div class="trp"><s style="width:' + Math.min(100, Math.round(c.xp / (c.need || 1) * 100)) + '%"></s></div><small>' + c.xp + ' / ' + c.need + ' XP avant le niveau ' + (c.lv + 1) + '</small></div></div>' +
      rankCards(c.tot >= 0 && window.TPSeason ? TPSeason.grade(c.tot) : null, H.esc(c.rank), c.pts, false) +
      '<div class="pfbook"><i>📒</i><span><b>Le Tripotarium</b><u>Le livret des 100 objets</u></span><small>' + c.obj + ' / 100</small></div>' +
      fold('🗃️', 'Sa collection', 'Titres, cadres, persos secrets, auras, danses, écritures', '<div class="pfbtns">' + tile('🎖️', 'Titres', c.nT + ' / ' + c.tT) + tile('🖼️', 'Cadres', c.nF + ' / ' + c.tF) + tile('🗝️', 'Persos secrets', c.nS + ' / ' + c.tS) + tile('✨', 'Auras, danses…', c.nC + ' / ' + c.tC) + '</div>') +
      fold('📊', 'Ses chiffres', '🎮 Parties : ' + c.played, numsHtml(c, rate, c.tro, c.troT)) +
      '<div class="setsec"><div class="setlab">❤️ Son trio préféré</div>' + (c.fav ? favHtml({ num: { [c.fav]: c.favN || 1 } }) : '<p class="tdesc">Pas encore de trio.</p>') + '</div>' +
      fold('🥇', 'Ses records', '🔥 Meilleure série : ' + c.best, recHtml(c)) +
      '<div class="setsec"><div class="setlab">🪟 Sa vitrine <b>' + show.length + ' / 3</b></div><div class="showc">' + (show.length ? show.map((t) => '<div class="t' + t.tier + '"><i>' + t.icon + '</i><b>' + t.name + '</b><small>' + TPTr.tiers[t.tier][1] + ' ' + TPTr.tiers[t.tier][2] + '</small></div>').join('') : '<p class="tdesc">Rien d\'épinglé.</p>') + '</div></div>';
  }
  /* sous-pages : titres, cadres, personnages secrets */
  function sub(kind, keep) {
    const el = root(), p = H.get(), sc = keep ? el.querySelector('.sheet').scrollTop : 0; let head = '', body = '';
    if (kind === 'titles') {
      const T = TPTr.titles(), cur = title(), row = (t) => '<button type="button" data-title="' + H.esc(t.name) + '" class="' + (t.name === cur ? 'on' : '') + (t.ok ? '' : ' locked') + '"><b>' + (t.ok ? '' : '🔒 ') + t.name + '</b><small>' + t.hint + (t.ok ? '' : ' · ' + t.v + ' / ' + t.need) + '</small></button>';
      head = '🎖️ Mes titres';
      const nb = (l) => l.filter((t) => t.ok).length + ' / ' + l.length, normal = T.filter((t) => !t.season), season = T.filter((t) => t.season);
      const tabs = '<div class="titabs"><button type="button" data-tmode="normal" class="' + (tmode === 'normal' ? 'on' : '') + '">⭐ Normal<small>' + nb(normal) + '</small></button><button type="button" data-tmode="season" class="' + (tmode === 'season' ? 'on' : '') + '">🗓️ Saison<small>' + nb(season) + '</small></button></div>';
      if (tmode === 'season') {
        const months = Array.from(new Set(season.map((t) => t.season)));
        body = tabs + '<p class="tdesc">Un mois = un thème. Les titres gagnés restent ; les titres manqués ne reviennent pas.</p>' + months.map((c) => { const i = TPSeason.info(c); return '<div class="setlab">' + i.icon + ' ' + i.name + ' · ' + i.month + '</div><div class="titl x">' + season.filter((t) => t.season === c).map(row).join('') + '</div>'; }).join('');
      } else body = tabs + '<p class="tdesc">🔒 = pas encore gagné : remplis l\'objectif écrit sous le titre.</p><div class="setlab">⭐ Titres de niveau</div><div class="titl">' + normal.filter((t) => !t.x).map(row).join('') + '</div><div class="setlab">🔥 Titres d\'exploit</div><div class="titl x">' + normal.filter((t) => t.x).sort((a, b) => b.ok - a.ok || b.v / b.need - a.v / a.need).map(row).join('') + '</div>';
    } else if (kind === 'frames') {
      const fr = p.frame || 'none', tile = (id, name, ok, note) => '<button type="button" data-frame="' + id + '" class="' + (fr === id ? 'on' : '') + (ok ? '' : ' locked') + '">' + H.av(p.av, id !== 'none' ? TPCos.classes(id) : '') + '<b>' + name + '</b><small>' + note + '</small></button>';
      const mine = TPCos.KINDS.frame.list.filter((f) => TPCos.owned(f.id));
      head = '🖼️ Mes cadres';
      body = '<div class="setlab">🏅 À gagner avec les trophées</div><div class="frames">' + FRAMES.map((f) => { const st = frameState(f); return tile(f[0], f[1], st.ok, st.ok ? (f[0] === 'none' ? '' : '✅') : '🔒 ' + st.v + ' / ' + st.n); }).join('') + '</div><div class="setlab">🛍️ Achetés à la boutique</div>' + (mine.length ? '<div class="frames">' + mine.map((f) => tile(f.id, f.name, true, '✅')).join('') + '</div>' : '<p class="tdesc">Aucun pour l\'instant.</p>') + '<button type="button" class="big ghost small" data-p="shopfr">🛍️ Voir les cadres de la boutique</button>';
    } else if (kind === 'collection') {
      inColl = true;
      const T = TPTr.titles(), nT = T.filter((t) => t.ok).length, nF = FRAMES.filter((f) => frameState(f).ok).length + TPCos.KINDS.frame.list.filter((f) => TPCos.owned(f.id)).length, nS = secrets().filter(unlocked).length;
      head = '🗃️ Ma collection'; body = '<div class="pfbtns"><button type="button" data-p="titles"><i>🎖️</i><b>Titres</b><small>' + nT + ' / ' + T.length + '</small></button><button type="button" data-p="frames"><i>🖼️</i><b>Cadres</b><small>' + nF + ' / ' + (FRAMES.length - 1 + TPCos.KINDS.frame.list.length) + '</small></button><button type="button" data-p="secrets"><i>🗝️</i><b>Persos secrets</b><small>' + nS + ' / ' + secrets().length + '</small></button><button type="button" data-p="cos"><i>✨</i><b>Auras, danses, compagnons, écritures</b><small>Boutique</small></button></div>';
    } else if (kind === 'records') {
      head = '🥇 Mes records'; body = recHtml(TPTr.get());
    } else if (kind === 'stats') {
      const s = TPTr.get(), sm = TPTr.summary();
      head = '📊 Mes chiffres'; body = numsHtml(s, s.played ? Math.round(s.wins / s.played * 100) : 0, sm.got, sm.total);
    } else {
      head = '🗝️ Personnages secrets';
      body = '<div class="secg">' + secrets().map((c) => { const ok = unlocked(c), st = TPTr.secret(c.secret); return '<button type="button" data-secret="' + c.n + '" class="' + (ok ? '' : 'locked') + (p.av === c.n ? ' on' : '') + '">' + H.av(c.n) + '<b>' + (ok ? c.name : '???') + '</b><small>' + (ok ? (p.av === c.n ? 'Choisi' : 'Toucher pour jouer avec') : st.hint + ' · ' + st.v + ' / ' + st.need) + '</small></button>'; }).join('') + '</div>';
    }
    el.innerHTML = '<div class="sheet setsheet mpsheet"><h3>' + head + '</h3>' + body + '<div class="okbar"><button type="button" class="big neon small okbtn" data-p="' + (kind === 'collection' ? 'collok' : 'back') + '">OK</button></div></div>';
    el.classList.remove('hidden'); mode = kind; el.querySelector('.sheet').scrollTop = sc;
  }
  let ask = '';
  function picker() {
    const el = root(), p = H.get(), won = TPTr.won(), sel = (p.show || []).filter((id) => won[id]);
    const list = TPTr.list.filter((t) => won[t.id] && !sel.includes(t.id)).sort((a, b) => b.tier - a.tier || won[b.id] - won[a.id]).slice(0, 150);
    const sc = mode === 'pick' ? el.querySelector('.sheet').scrollTop : 0;
    el.innerHTML = '<div class="sheet setsheet mpsheet"><h3>➕ Ajouter un trophée</h3><p class="tdesc">' + (list.length ? 'Touche un trophée pour le mettre dans ta vitrine (' + sel.length + ' / 3).' : 'Aucun autre trophée pour l\'instant : joue une partie !') + '</p><div class="pickl">' + list.map((t) => '<button type="button" data-pick="' + t.id + '" class="' + (sel.includes(t.id) ? 'on' : '') + '"><i>' + t.icon + '</i><span><b>' + t.name + '</b><small>' + t.desc + '</small></span><em>' + TPTr.tiers[t.tier][1] + '</em></button>').join('') + '</div><div class="okbar"><button type="button" class="big neon small okbtn" data-p="vitrine">OK</button></div></div>';
    mode = 'pick'; el.querySelector('.sheet').scrollTop = sc;
  }
  /* v1.3 : la vitrine, avec les trophées choisis ; retirer demande une confirmation */
  function vitrine(keep) {
    const el = root(), p = H.get(), sel = TPTr.showcase(p.show), sc = keep ? el.querySelector('.sheet').scrollTop : 0, t = ask && sel.find((x) => x.id === ask);
    el.innerHTML = '<div class="sheet setsheet mpsheet"><h3>🪟 Ma vitrine</h3><p class="tdesc">' + (sel.length ? sel.length + ' / 3 choisis. Touche un trophée pour le retirer.' : 'Aucun trophée choisi pour l\u2019instant.') + '</p>' +
      '<div class="vlist">' + sel.map((x) => '<button type="button" class="t' + x.tier + '" data-unpin="' + x.id + '"><i>' + x.icon + '</i><span><b>' + x.name + '</b><small>' + x.desc + '</small></span><em>✖</em></button>').join('') + '</div>' +
      (sel.length < 3 ? '<button type="button" class="big ghost small" data-p="pick">➕ Ajouter un trophée</button>' : '<p class="tdesc">Ta vitrine est pleine : retire un trophée pour en mettre un autre.</p>') +
      '<div class="okbar"><button type="button" class="big neon small okbtn" data-p="back">OK</button></div></div>' +
      (t ? '<div class="vconf"><div><i>' + t.icon + '</i><p>Retirer « <b>' + t.name + '</b> » de ta vitrine ?<br><small>Le trophée reste gagné.</small></p><button type="button" class="big neon small" data-vc="yes">Oui, retirer</button><button type="button" class="big ghost small" data-vc="no">Annuler</button></div></div>' : '');
    el.classList.remove('hidden'); mode = 'show'; el.querySelector('.sheet').scrollTop = sc;
  }
  /* ---------- Export / import ---------- */
  const sum = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const b64 = (str) => { const a = new TextEncoder().encode(str); let s = ''; for (let i = 0; i < a.length; i += 8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 8000)); return btoa(s); };
  const unb64 = (s) => new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)));
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const raw = (k) => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  function makeCode() {
    const d = { v: 1, p: H.get(), tr: TPTr.get(), w: TPTr.won(), st: read('tp_stats'), set: window.TPSet ? TPSet.get() : null, lv: raw('tp_lv'), th: raw('tp_theme'), av: read('tp_av') };
    const body = b64(JSON.stringify(d)); return 'TP1.' + body + '.' + sum(body);
  }
  /* on ne garde que ce qui a la bonne forme : un code modifié ne peut rien casser */
  const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
  const safeNums = (o) => { const r = {}; if (isObj(o)) Object.keys(o).slice(0, 60000).forEach((k) => { if (/^[A-Za-z0-9_]{1,20}$/.test(k) && k !== '__proto__' && typeof o[k] === 'number' && isFinite(o[k])) r[k] = o[k]; }); return r; };
  function parseCode(code) {
    const m = /^TP1\.([A-Za-z0-9+/=]+)\.([a-z0-9]+)$/.exec(String(code || '').replace(/\s+/g, ''));
    if (!m || sum(m[1]) !== m[2]) return null;
    let d; try { d = JSON.parse(unb64(m[1])); } catch (e) { return null; }
    if (!isObj(d) || d.v !== 1 || !isObj(d.p) || typeof d.p.name !== 'string' || !d.p.name.trim()) return null;
    const nbChars = 12 + (window.XCHARS || []).length;
    const p = { name: d.p.name.trim().slice(0, 14), av: d.p.av >= 1 && d.p.av <= nbChars ? d.p.av | 0 : 13, status: String(d.p.status || '').slice(0, 40), title: String(d.p.title || '').slice(0, 24), frame: FRAMES.some((f) => f[0] === d.p.frame) || shopFrame(d.p.frame) ? d.p.frame : 'none', show: (Array.isArray(d.p.show) ? d.p.show : []).filter((id) => TPTr.byId.hasOwnProperty(id)).slice(0, 3) };
    ['aura', 'dance', 'pet', 'write', 'shoes', 'glove'].forEach((k) => { const it = window.TPCos && TPCos.byId[d.p[k]]; if (it && it.kind === k) p[k] = d.p[k]; });
    const def = TPTr.defaults(), tr = TPTr.defaults(), src = isObj(d.tr) ? d.tr : {};
    Object.keys(def).forEach((k) => { const a = def[k], b = src[k]; if (typeof a === 'number') { if (typeof b === 'number' && isFinite(b)) tr[k] = b; } else if (Array.isArray(a)) { if (Array.isArray(b)) tr[k] = b.filter((x) => typeof x === 'string' && /^[a-z0-9-]{1,20}$/.test(x)).slice(-500); } else if (['daily', 'weekly'].indexOf(k) < 0) tr[k] = safeNums(b); });
    ['daily', 'weekly'].forEach((k) => { const b = src[k], key = k === 'daily' ? 'd' : 'w'; if (isObj(b) && /^\d{4}-\d\d-\d\d$/.test(b[key])) tr[k] = { [key]: b[key], c: safeNums(b.c), done: (Array.isArray(b.done) ? b.done : []).filter((x) => typeof x === 'string' && /^[a-z0-9]{1,10}$/.test(x)).slice(0, 30) }; });
    ['mcount', 'lvSeen', 'gx'].forEach((k) => { if (typeof src[k] === 'number') tr[k] = src[k]; });
    const w = {}; if (isObj(d.w)) Object.keys(d.w).forEach((id) => { if (TPTr.byId.hasOwnProperty(id) && typeof d.w[id] === 'number') w[id] = d.w[id]; });
    return { p, tr, w, adv: window.TPAdventure && d.av ? TPAdventure.clean(d.av) : null, st: safeNums(d.st), set: window.TPSet ? TPSet.clean(d.set) : null, lv: /^(easy|medium|hard|expert)$/.test(d.lv) ? d.lv : '', th: /^[a-z]{1,10}$/.test(d.th) ? d.th : '' };
  }
  function apply(x) {
    x.tr.flags.imported = 1;
    try {
      localStorage.setItem('tp_profile', JSON.stringify(x.p)); localStorage.setItem('tp_tr', JSON.stringify(x.tr)); localStorage.setItem('tp_trw', JSON.stringify(x.w));
      localStorage.setItem('tp_stats', JSON.stringify(Object.assign({ played: 0, wins: 0 }, x.st))); if (x.set) localStorage.setItem('tp_set', JSON.stringify(x.set));
      if (x.adv) localStorage.setItem('tp_av', JSON.stringify(x.adv)); else localStorage.removeItem('tp_av'); if (x.lv) localStorage.setItem('tp_lv', x.lv); if (x.th) localStorage.setItem('tp_theme', x.th);
    } catch (e) { return false; }
    return true;
  }
  const save = (patch) => { H.save(Object.assign({}, H.get(), patch)); };
  document.addEventListener('click', (e) => {
    const el = root(); if (!el || !e.target.closest || !e.target.closest('#myprof')) return;
    if (e.target === el) { el.classList.add('hidden'); after = null; return; }
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, p = H.get();
    if (d.p === 'close') el.classList.add('hidden');
    else if (d.p === 'back') { if (after) { const f = after; after = null; el.classList.add('hidden'); f(); } else if (inColl) sub('collection'); else open(); }
    else if (d.p === 'collok') open();
    else if (d.tmode) { tmode = d.tmode; sub('titles'); }
    else if (d.p === 'shop') TPShop.open();
    else if (d.p === 'book') TPDefis.book();
    else if (d.p === 'cos') TPShop.open('aura');
    else if (d.p === 'shopfr') TPShop.open('frame');
    else if (d.p === 'shoes' || d.p === 'glove') TPShop.open(d.p);
    else if (d.p === 'titles' || d.p === 'frames' || d.p === 'secrets' || d.p === 'records' || d.p === 'stats' || d.p === 'collection') sub(d.p);
    else if (d.p === 'rkgen' || d.p === 'rkmois') { el.classList.add('hidden'); TPSeason.open(d.p === 'rkgen' ? 'general' : 'season', () => { open(); }); }
    else if (d.p === 'edit') { el.classList.add('hidden'); H.edit(); }
    else if (d.p === 'status') { const v = el.querySelector('#mp-status').value.trim().slice(0, 40); save({ status: v }); if (v) TPTr.flag('status'); H.toast('Statut enregistré'); open(true); }
    else if (d.title) { const t = TPTr.titles().find((x) => x.name === d.title); if (!t.ok) { H.toast('🔒 ' + t.hint); return; } save({ title: d.title }); TPTr.flag('title'); sub('titles', true); }
    else if (d.frame) { if (!frameOk(d.frame)) { const f = FRAMES.find((x) => x[0] === d.frame); H.toast('🔒 ' + (f ? f[2] : 'Boutique')); return; } save({ frame: d.frame }); if (d.frame !== 'none') TPTr.flag('frame'); sub('frames', true); }
    else if (d.secret) { const c = secrets().find((x) => x.n === +d.secret); if (!unlocked(c)) { H.toast('🔒 ' + TPTr.secret(c.secret).hint); return; } save({ av: c.n }); sub('secrets', true); }
    else if (d.p === 'pick') picker();
    else if (d.p === 'vitrine') { ask = ''; vitrine(); }
    else if (d.unpin) { ask = d.unpin; vitrine(true); }
    else if (d.vc) { if (d.vc === 'yes') { save({ show: (p.show || []).filter((x) => x !== ask) }); H.toast('Trophée retiré de la vitrine'); } ask = ''; vitrine(true); }
    else if (d.pick) { const l = TPTr.showcase(p.show).map((x) => x.id); if (l.includes(d.pick)) return; if (l.length >= 3) { H.toast('3 trophées maximum : retire-en un'); return; } l.push(d.pick); save({ show: l }); if (l.length === 3) TPTr.flag('show3'); ask = ''; vitrine(); }
    else if (d.p === 'export') { TPTr.flag('export'); const code = makeCode(), io = el.querySelector('#mp-io'); io.innerHTML = '<textarea id="mp-code" readonly rows="4"></textarea><button type="button" class="big ghost small" data-p="copy">📋 Copier le code</button>'; io.querySelector('textarea').value = code; io.scrollIntoView({ block: 'nearest' }); }
    else if (d.p === 'copy') { const t = el.querySelector('#mp-code'); t.select(); const ko = () => H.toast('Sélectionne le texte et copie-le'); try { navigator.clipboard.writeText(t.value).then(() => H.toast('Code copié'), ko); } catch (x) { ko(); } }
    else if (d.p === 'import') { pendingImport = null; const io = el.querySelector('#mp-io'); io.innerHTML = '<textarea id="mp-in" rows="4" placeholder="Colle ton code ici"></textarea><button type="button" class="big ghost small" data-p="check">Vérifier le code</button><p id="mp-msg" class="tdesc"></p>'; io.scrollIntoView({ block: 'nearest' }); }
    else if (d.p === 'check') { const x = parseCode(el.querySelector('#mp-in').value), m = el.querySelector('#mp-msg'); pendingImport = x; if (!x) { m.textContent = '❌ Code invalide ou incomplet.'; return; } m.innerHTML = '✅ Profil trouvé : <b translate="no">' + H.esc(x.p.name) + '</b> · ' + Object.keys(x.w).length + ' trophées<br>Il remplacera le profil de ce téléphone.<br><button type="button" class="big neon small" data-p="apply">Remplacer mon profil</button>'; }
    else if (d.p === 'apply') { if (pendingImport && apply(pendingImport)) { H.toast('Profil importé'); setTimeout(() => location.reload(), 600); } else H.toast('Import impossible'); }
  });
  window.TPProfile = { card, safeCard, view, titlesPage: (then) => { after = then || null; if (H.get()) sub('titles'); else H.edit(); }, init(h) { H = h; refreshHints(); setTimeout(cleanFrame, 0); }, open: () => { after = null; open(); }, refresh: () => { if (inColl) sub('collection'); else open(); }, unlocked: (c) => { refreshHints(); return unlocked(c); }, title, makeCode, parseCode, FRAMES };
})();
