/* Tripote Party – interface. Étape 1 : profil, salon, table, bots. (Jeu en ligne : étape suivante.) */
(function () {
  const VERSION = '2.18';
  const $ = (s) => document.querySelector(s);
  const PS = (k) => (window.TPSet ? TPSet.get(k) : undefined);
  const vib = (p, kind) => window.TPSet && TPSet.vibrate(p, kind);
  document.documentElement.dataset.ver = VERSION;
  const myName = () => (room && room.adv ? 'Vagabond' : profile.name);
  const frc = (id) => (window.TPCos ? TPCos.classes(id) : '');
  const wn = (name, look) => (window.TPCos ? TPCos.nm(name, look) : esc(name));
  const myFr = () => (window.TPCos ? TPCos.pack(profile) : '');
  const CH = window.CARDS, XCH = window.XCHARS || [], ALL = CH.concat(XCH);
  const SEATS = {
    1: [[50, 16]],
    2: [[25, 15], [75, 15]],
    3: [[19, 38], [50, 12], [81, 38]],
    4: [[15, 42], [37, 12], [63, 12], [85, 42]],
    5: [[14, 48], [27, 20], [50, 8], [73, 20], [86, 48]]
  };
  let profile = null;
  try { profile = JSON.parse(localStorage.getItem('tp_profile')); } catch (e) {}
  let sel = null, room = null, G = null, els = new Map(), pickMap = new Map(), botTimer = 0, gen = 0;

  const saveProfile = () => { try { localStorage.setItem('tp_profile', JSON.stringify(profile)); } catch (e) {} };
  const HAIR = ['#ececec', '#4f8a1e', '#4a2c14', '#f4f4f4', '#8a96ab', '#2a1408', '#15151c', '#d92f4a', '#b8431c', '#f2f2f2', '#3a2412', '#f2f2f2'];
  const av = (n, x) => { const c = ALL[n - 1] || CH[0]; if (!ALL[n - 1]) n = 1; x = x || ''; const X = window.TPCos ? TPCos.parts(x) : { before: '', after: '', style: '', cls: '', hand: '' }; return '<span class="av fig ' + x + X.cls + '" style="--a:' + c.a + ';--b:' + c.b + ';--hair:' + (n > 12 ? c.hair : HAIR[n - 1]) + X.style + '">' + X.before + '<i class="pl"></i>' + (window.TPCos ? TPCos.body((n > 12 ? c.svg : window.charSvg(n)), X.cls + x) : (n > 12 ? c.svg : window.charSvg(n))).replace('viewBox="0 16 200 280"', 'viewBox="22 12 156 156"') + (x.indexOf('bk') >= 0 ? '<i class="nape"></i>' : '') + '<i class="arm">' + (X.hand || '') + '</i>' + X.after + '</span>'; };
  const PEEK = ['💨', '🤮', '🐴', '🍕', '🕊️', '🎶', '⚔️', '➕', '💤', '🦆', '💰', '🍹'];
  (function crew() { const el = document.getElementById('crew'); if (el) el.innerHTML = Array.from({ length: 12 }, (_, i) => '<div class="cr" style="animation-delay:' + (-i * .45) + 's">' + av(i + 1) + '</div>').join(''); })();
  let tt = 0;
  function toast(m) {
    const t = $('#toast'); t.textContent = m; t.classList.add('on');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 1800);
  }
  /* Sauvegarde de reprise : si le téléphone ferme l'appli (écran verrouillé longtemps), on retrouve sa place dans la partie. */
  /* Journal de bord (v43) : garde les 150 derniers événements pour comprendre un bug */
  const LOG = (function () {
    let a = []; try { a = JSON.parse(localStorage.getItem('tp_log') || '[]'); } catch (e) {}
    const save = () => { try { localStorage.setItem('tp_log', JSON.stringify(a.slice(-150))); } catch (e) {} };
    const f = (m) => { const d = new Date(); a.push(d.toTimeString().slice(0, 8) + ' ' + String(m).slice(0, 160)); if (a.length > 150) a.shift(); save(); };
    window.addEventListener('error', (e) => f('ERREUR ' + e.message + ' @' + String(e.filename || '').split('/').pop() + ':' + e.lineno));
    window.addEventListener('unhandledrejection', (e) => f('PROMESSE ' + (e.reason && (e.reason.message || e.reason))));
    document.addEventListener('visibilitychange', () => f('page ' + document.visibilityState));
    window.addEventListener('pagehide', () => f('pagehide'));
    window.addEventListener('offline', () => f('hors-ligne')); window.addEventListener('online', () => f('en ligne'));
    let nav = ''; try { nav = (performance.getEntriesByType('navigation')[0] || {}).type; } catch (e) {}
    f('--- ouverture v' + VERSION + ' (' + nav + ') ' + (navigator.userAgent.match(/(Android|iPhone|Windows|Mac|Linux)[^;)]*/) || [''])[0]);
    return { f, text: () => a.join('\n') };
  })();
  window.TPLOG = LOG;
  const BK = { get() { try { return JSON.parse(localStorage.getItem('tp_bk') || 'null'); } catch (e) { return null; } }, put(o) { try { localStorage.setItem('tp_bk', JSON.stringify(o)); } catch (e) {} } };
  try { if (!sessionStorage.getItem('tp_tok')) { const b = BK.get(); if (b && b.tok && Date.now() - b.ts < 20 * 60 * 1000) { sessionStorage.setItem('tp_tok', b.tok); if (b.tp_sess) sessionStorage.setItem('tp_sess', JSON.stringify(b.tp_sess)); if (b.tp_host) sessionStorage.setItem('tp_host', JSON.stringify(b.tp_host)); } } } catch (e) {}
  let netGen = 0; let myToken = ''; try { myToken = sessionStorage.getItem('tp_tok') || ''; } catch (e) {} if (!myToken) { myToken = Math.random().toString(36).slice(2) + Date.now().toString(36); try { sessionStorage.setItem('tp_tok', myToken); } catch (e) {} }
  const ssGet = (k) => { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } }, ssSet = (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} if (k === 'tp_sess' || k === 'tp_host') { const b = BK.get() || {}; b.tok = myToken; b.ts = Date.now(); if (v == null) delete b[k]; else b[k] = v; BK.put(b); } };
  function show(id) { if (id === 'home') setTimeout(() => { try { drawHome(); } catch (e) {} }, 0); try { LOG.f('écran ' + id + (G ? ' (partie ' + G.phase + ')' : '')); } catch (e) {} if (id === 'home' && window.TPsetTheme && (document.documentElement.dataset.theme || 'neon') !== (function () { try { return localStorage.getItem('tp_theme') || 'neon'; } catch (e) { return 'neon'; } })()) window.TPsetTheme(function () { try { return localStorage.getItem('tp_theme') || 'neon'; } catch (e) { return 'neon'; } }(), true); document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('hidden', s.id !== id)); if (window.TPMusic) TPMusic.set(id === 'table' ? 'game' : 'menu', (id === 'table' && room && room.adv && room.adv.music) || curTheme()); }

  /* ---------- Profil ---------- */
  function drawChip() {
    const lv = window.TPTr && TPTr.level ? TPTr.level() : null;
    $('#chip').innerHTML = av(profile.av, frc(myFr())) + '<span><em>' + wn(profile.name, myFr()) + '</em><small>' + (lv ? 'Niv. ' + lv.n + ' · Mon profil' : 'Mon profil') + '</small></span>';
    drawHome();
  }
  window.TPApp = { refresh: () => { if (profile) drawChip(); else drawHome(); } };
  /* v1.2 : les deux cartes de « Mes exploits » */
  function drawExploits() {
    try {
      const s = TPTr.get(), sm = TPTr.summary(), day = TPTr.challenges().daily.filter((x) => x.done).length;
      TPSQ.roll(s); const dq = TPSQ.daily(s.dqd).concat(TPSQ.gold(s.dqd)).filter((q) => s.dqx[q.id]).length, mo = TPSQ.month(s.scm).filter((q) => s.md[q.id]).length, got = TPDefis.done();
      const put = (id, n, tot, chips) => { $(id + ' .exn').textContent = n.toLocaleString('fr-FR') + ' / ' + tot.toLocaleString('fr-FR'); $(id + ' .trp s').style.width = Math.max(n ? 2 : 0, Math.round(n / tot * 100)) + '%'; $(id + ' .exchips').innerHTML = chips.map((c) => '<u>' + c + '</u>').join(''); };
      put('#btn-troph', sm.got, sm.total, ['📌 Jour ' + day + ' / 3', '🏵️ Saison ' + TPSQ.TRO.filter((q) => s.std[q.id]).length + ' / 20']);
      put('#btn-defis', got, TPDefis.TOTAL, ['📅 Jour ' + dq + ' / 6', '🌟 Mois ' + mo + ' / 50', '📒 ' + TPDefis.objects() + ' / 100']);
    } catch (e) {}
  }
  /* v58 : jetons, trophées du jour et ligue affichés sur l'accueil */
  function drawHome() {
    try {
      if (!window.TPTr) return;
      const t = $('#hm-tk'); if (t) t.textContent = TPTr.tokens();
      const d = $('#hm-day'); if (d) { const c = TPTr.challenges().daily, n = c.filter((x) => x.done).length; d.textContent = n + '/3'; d.classList.toggle('full', n === 3); }
      const l = $('#hm-lg'); if (l && window.TPTeam) l.textContent = TPTeam.label();
      if (window.TPSeason) TPSeason.home();
    } catch (e) {}
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  let selAv = 1;
  let pendingJoin = '';
  const isMine = (c) => (window.TPShop ? TPShop.owned(c.n) : true);
  function drawPicker() {
    const rank = (c) => (isMine(c) ? 0 : c.secret ? 1 : 1 + TPShop.price(c.n));
    $('#pf-avatars').innerHTML = (XCH.length ? XCH : CH).slice().sort((a, b) => rank(a) - rank(b) || a.n - b.n).map((c) => { const ok = isMine(c), r = window.TPShop ? TPShop.rarity(c)[0] : ''; return '<button type="button" data-av="' + c.n + '" class="r-' + r + (c.n === selAv ? ' sel' : '') + (c.secret ? ' secret' : '') + (ok ? '' : ' locked') + '"' + (!ok ? (c.secret ? ' data-lock="' + esc(c.hint) + '"' : ' data-buy="1"') : '') + '>' + av(c.n) + (ok ? c.name : c.secret ? '🔒 Secret' : '🔒 ' + TPShop.price(c.n) + ' 🪙') + '</button>'; }).join('');
    const pc = $('#pf-count'); if (pc && window.TPShop) { const n = TPShop.count(); pc.innerHTML = '<span><i>🪙</i> <b>' + TPTr.tokens() + '</b> jetons</span><span class="shn">' + n.got + ' / ' + n.total + ' débloqués</span>'; }
  }
  function openProfile() {
    $('#pf-name').value = profile ? profile.name : '';
    if (window.TPProfile) TPProfile.unlocked({});
    selAv = profile && ALL[profile.av - 1] ? profile.av : 13;
    drawPicker();
    $('#profile').classList.remove('hidden');
  }
  $('#pf-avatars').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.lock) { toast('🔒 ' + b.dataset.lock); return; }
    if (b.dataset.buy) { TPShop.open(+b.dataset.av); return; }
    selAv = +b.dataset.av;
    document.querySelectorAll('#pf-avatars button').forEach((x) => x.classList.toggle('sel', x === b));
  });
  $('#pf-ok').onclick = () => {
    const name = $('#pf-name').value.trim();
    if (!name) { toast('Choisis un nom'); return; }
    { const old = profile; profile = Object.assign({}, old || {}, { name, av: selAv }); if (old && window.TPTr) { if (old.av !== selAv) TPTr.add('avatars'); if (old.name !== name) TPTr.add('names'); } }
    saveProfile(); drawChip();
    $('#profile').classList.add('hidden');
    if (pendingJoin) { const c = pendingJoin; pendingJoin = ''; joinOnline(c); }
  };
  $('#chip').onclick = () => { if (window.TPProfile) TPProfile.open(); else openProfile(); };
  if (window.TPProfile) TPProfile.init({ av: (n, x) => av(n, x), esc, toast, get: () => profile, save: (p) => { profile = p; saveProfile(); drawChip(); }, edit: openProfile, stats: () => getStats() });
  const pickAv = (n) => {
    if (!profile) { selAv = n; drawPicker(); return; }
    if (profile.av !== n) { profile = Object.assign({}, profile, { av: n }); selAv = n; saveProfile(); window.TPTr && TPTr.add('avatars'); drawChip(); }
  };
  if (window.TPFriends) TPFriends.init({ av: (n, x) => av(n, x), esc, toast, get: () => profile, edit: openProfile, busy: () => !!(G && G.phase !== 'over' && G.phase !== 'idle'), room: () => (net && room && room.online && !$('#room').classList.contains('hidden') ? room.code : ''), create: () => $('#btn-online').click(), join: (c) => { document.querySelectorAll('.modal:not(.hidden)').forEach((m) => m.classList.add('hidden')); stopGame(); joinOnline(c); }, here: (c) => !!(net && room && room.code === c && (G || !$('#room').classList.contains('hidden'))) });
  if ($('#btn-friends')) $('#btn-friends').onclick = () => TPFriends.open();
  /* v1.3 : le texte des gains s'ouvre seulement avec son bouton */
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-gopen]'); if (!b) return; const t = b.nextElementSibling, show = t.hidden; t.hidden = !show; b.setAttribute('aria-expanded', show); b.textContent = show ? '✖ Fermer les gains' : '🎁 Voir les gains'; if (show) t.scrollIntoView({ block: 'nearest' }); });
  /* v1.1 : case « Gains à gagner » avant de lancer une partie */
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('#btn-create, #btn-tourney, #btn-tour')) document.querySelectorAll('[data-gains]').forEach((el) => { el.innerHTML = TPTr.gainsBox(); }); }, true);
  /* v72 : « Mes exploits » propose les trophées ou les défis */
  $('#btn-exploits').onclick = () => { drawExploits(); $('#exploits').classList.remove('hidden'); };
  $('#exploits').addEventListener('click', (e) => { if (e.target === $('#exploits') || e.target.closest('[data-x], .exbtn')) $('#exploits').classList.add('hidden'); });
  if ($('#btn-invfr')) $('#btn-invfr').onclick = () => TPFriends.open('invite');
  if (window.TPShop) TPShop.init({ equip: (f, v) => { profile = Object.assign({}, profile, { [f]: v }); saveProfile(); drawChip(); }, av: (n, x) => av(n, x), toast, get: () => profile, pick: pickAv, trophies: () => $('#btn-troph').click(), changed: () => { drawHome(); if (!$('#profile').classList.contains('hidden')) drawPicker(); if (!$('#myprof').classList.contains('hidden') && window.TPProfile) TPProfile.refresh(); if (!$('#troph').classList.contains('hidden')) drawTroph(); } });
  if ($('#btn-shop')) $('#btn-shop').onclick = () => TPShop.open('');
  if (window.TPTeam) {
    TPTeam.init({ av: (n, x) => av(n, x), esc, get: () => profile, edit: openProfile, lvUi: () => lvUi(),
      /* partie rapide en équipe contre des bots : moi + un partenaire choisi, contre 1 ou 2 duos */
      play: (size, mate, an) => {
        newRoom(); room.online = false; room.tbKey = 'teams'; room.mode = 'teams'; room.players[0].team = 0; room.animals = TPTeam.animals([an]);
        const c = CH[mate - 1]; room.players.push({ id: 'bot' + c.n, name: c.name, avatar: c.n, bot: true, lvl: botLevel, team: 0 });
        while (room.players.length < size) addBot();
        room.players.slice(2).forEach((p, i) => { p.team = 1 + (size === 6 ? Math.floor(i / 2) : 0); });
        startGame();
      },
      online: (an) => { if (!window.Peer && !window.TP_LOOP) { toast('Réseau indisponible'); return; } createOnline('teams'); room.animals = TPTeam.animals([an]); toast('Création du salon…'); }
    });
    $('#btn-team').onclick = () => TPTeam.open();
  }
  $('#chatbtn').onclick = () => { const s = $('#chatin'); s.classList.toggle('hidden'); if (!s.classList.contains('hidden')) $('#chattxt').focus(); };
  const doSend = () => { const t = $('#chattxt'); sendChat(t.value); t.value = ''; };
  $('#chatsend').onclick = doSend;
  $('#chattxt').onkeydown = (e) => { if (e.key === 'Enter') doSend(); };
  document.querySelectorAll('#chatq button').forEach((b) => { b.onclick = () => sendChat(b.textContent); });
  /* Tables (thèmes) : néon, maison hantée, Noël */
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const fl = (cls, txt, st) => '<span class="fl ' + cls + '" style="' + st + '">' + txt + '</span>';
  const SVG = (cls, vb, body) => '<svg class="' + cls + '" viewBox="' + vb + '" preserveAspectRatio="none">' + body + '</svg>';
  const SCN = {
    neon: '',
    haunt: '<i class="moon"></i><i class="fog f1"></i><i class="fog f2"></i><i class="fog f3"></i><i class="lightning fl"></i>' +
      SVG('house', '0 0 200 160', '<path d="M0 160V96l24-14V60l8-10 8 10v18l20-12 22 16 16-8 8-26 14 26 18-6v36l36 6v60z" fill="#07030d"/><path d="M70 60l30-30 30 30z" fill="#07030d"/><g fill="#fbbf24"><rect class="win" x="46" y="100" width="12" height="16"/><rect class="win w2" x="100" y="96" width="14" height="18"/><rect class="win" x="140" y="108" width="12" height="14"/><rect class="win w2" x="84" y="64" width="8" height="10"/></g>') +
      SVG('deadtree', '0 0 100 160', '<path d="M52 160V90L30 60l-14 4 16-16-6-22 12 14 10-30 4 32 24-20-12 28 22 6-26 8-4 26 14 10z" fill="#07030d"/>') +
      SVG('grave', '0 0 400 120', '<path d="M0 120V92l40-6 20 8 30-10 25 6 28-12 40 8 30-6 40 10 30-8 40 6 40-10 40 8 37-6v36z" fill="#07030d"/><path d="M60 94V70q0-12 12-12t12 12v24zM250 90V66q0-12 12-12t12 12v24zM330 94V76q0-10 10-10t10 10v18z" fill="#1a1230"/>') +
      rep(5, (i) => fl('bat', '🦇', 'top:' + (8 + i * 11) + '%;animation-delay:' + (-i * 3.1) + 's;animation-duration:' + (11 + i * 2) + 's')) +
      rep(3, (i) => fl('crow', '🐦‍⬛', 'top:' + (14 + i * 14) + '%;animation-delay:' + (-i * 6) + 's')) +
      fl('gh', '👻', 'left:8%;top:30%') + fl('gh g2', '👻', 'right:6%;top:52%') + fl('gh g3', '👻', 'left:40%;top:70%;font-size:26px') +
      fl('web', '🕸️', 'left:-6px;top:-4px') + fl('web w2', '🕸️', 'right:-6px;top:-4px') + fl('spd', '🕷️', 'left:12%') + fl('spd s2', '🕷️', 'right:16%') +
      fl('can', '🕯️', 'left:3%;top:46%') + fl('can c2', '🕯️', 'right:3%;top:40%') +
      '<span class="pk2" style="left:4%;bottom:3%">🎃</span><span class="pk2 p2" style="right:5%;bottom:3%">🎃</span><span class="pk2 p3" style="left:40%;bottom:2%">💀</span>',
    hell: '<i class="hsun"></i><i class="hglow"></i>' +
      SVG('hrocks', '0 0 400 120', '<path d="M0 120V70l20-30 14 24 22-44 18 40 26-20 16 34 30-46 20 38 24-24 22 30 30-52 18 40 26-18 20 30 24-40 18 36 24-10 20 28 26-34 16 30V120z" fill="#12030a"/><path d="M0 120V92q40-12 70 4t80-6 90 8 80-8 80 6V120z" fill="#ff4d1a"/><path d="M0 120V102q50-8 90 2t100-4 110 6 100-4V120z" fill="#fbbf24"/>') +
      '<i class="lava"></i>' +
      rep(30, (i) => fl('em', i % 4 ? '•' : '✦', 'left:' + ((i * 41) % 100) + '%;animation-delay:' + (-(i % 11) * .9) + 's;animation-duration:' + (5 + (i % 6) * 1.3) + 's;font-size:' + (8 + (i % 4) * 4) + 'px')) +
      rep(4, (i) => fl('imp', ['😈', '👹', '👺', '🦇'][i], 'top:' + (10 + i * 13) + '%;animation-delay:' + (-i * 4.5) + 's;animation-duration:' + (13 + i * 3) + 's')) +
      rep(9, (i) => fl('flm', '🔥', 'left:' + (i * 12 - 2) + '%;animation-delay:' + (-(i % 4) * .35) + 's;font-size:' + (26 + (i % 3) * 10) + 'px')) +
      fl('trd', '🔱', 'left:3%;top:36%') + fl('trd t2', '🔱', 'right:3%;top:30%') + fl('skl', '💀', 'left:30%;bottom:6%') + fl('skl s2', '💀', 'right:28%;bottom:7%') +
      fl('gate', '⛓️', 'left:2%;top:4%') + fl('gate g2', '⛓️', 'right:2%;top:4%'),
    xmas: rep(34, (i) => fl('sn2', i % 3 ? '❄' : '•', 'left:' + ((i * 37) % 100) + '%;animation-delay:' + (-(i % 9) * 1.1) + 's;animation-duration:' + (7 + (i % 5) * 1.6) + 's;font-size:' + (8 + (i % 4) * 4) + 'px')) +
      '<i class="aur"></i>' + fl('santa', '🎅🦌🦌', 'top:5%') + rep(8, (i) => fl('star', '⭐', 'left:' + (6 + i * 12) + '%;top:' + (3 + (i % 3) * 3) + '%;animation-delay:' + (i * .3) + 's;font-size:' + (10 + (i % 3) * 4) + 'px')) +
      '<div class="lights">' + rep(16, (i) => '<i style="background:' + ['#ef4444', '#22c55e', '#fde047', '#38bdf8'][i % 4] + ';animation-delay:' + (i % 4) * .4 + 's"></i>') + '</div>' +
      fl('bell', '🔔', 'left:4%;top:5%') + fl('bell b2', '🔔', 'right:4%;top:5%') +
      SVG('firs', '0 0 400 110', '<path d="M0 110V100h400v10z" fill="#e8f1ff"/><g fill="#14532d"><path d="M20 100l22-46 22 46zM30 78l12-26 12 26z"/><path d="M330 100l24-52 24 52z"/><path d="M92 100l16-34 16 34z"/><path d="M280 100l14-30 14 30z"/></g><g fill="#f8fafc"><path d="M36 64l6-12 6 12zM346 60l8-14 8 14z"/></g>') +
      '<span class="sn2 tree" style="left:3%;bottom:3%;font-size:46px">🎄</span><span class="sn2 tree" style="right:4%;bottom:3%;font-size:34px">🎁</span><span class="sn2 tree" style="left:30%;bottom:2%;font-size:28px">⛄</span><span class="sn2 tree" style="right:26%;bottom:2%;font-size:26px">🎁</span>',
    easter: '<i class="sunE"></i>' + rep(4, (i) => '<i class="cloud" style="top:' + (4 + i * 6) + '%;animation-delay:' + (-i * 9) + 's;animation-duration:' + (50 + i * 10) + 's;transform:scale(' + (.7 + i * .12) + ')"></i>') +
      SVG('hills', '0 0 400 140', '<path d="M0 140V70q60-40 120-10t110-8q90-20 170 20v68z" fill="#86efac"/><path d="M0 140V96q80-30 150 0t130-14q70-14 120 16v42z" fill="#4ade80"/><path d="M0 140V118q100-28 200-4t200-6v32z" fill="#22c55e"/>') +
      rep(8, (i) => '<i class="egg" style="left:' + (3 + i * 12.5) + '%;bottom:' + (2 + (i % 3)) + '%;--c1:' + ['#f472b6', '#fde047', '#60a5fa', '#a78bfa', '#fb923c', '#34d399', '#f87171', '#38bdf8'][i] + ';animation-delay:' + (i * .25) + 's"></i>') +
      fl('hop', '🐰', 'left:2%;bottom:7%;font-size:40px') + fl('hop h2', '🐇', 'right:3%;bottom:8%;font-size:34px') + fl('chick', '🐥', 'left:30%;bottom:6%') + fl('chick c2', '🐣', 'right:30%;bottom:6%') +
      rep(7, (i) => fl('flw', ['🌷', '🌼', '🌸', '🌷', '🌼', '🌸', '🌷'][i], 'left:' + (6 + i * 14) + '%;bottom:' + (1 + (i % 2) * 2) + '%;animation-delay:' + (i * .4) + 's')) +
      rep(4, (i) => fl('bfly', '🦋', 'top:' + (20 + i * 15) + '%;animation-delay:' + (-i * 4) + 's;animation-duration:' + (14 + i * 3) + 's')) + fl('cestb', '🧺', 'left:46%;bottom:3%;font-size:34px'),
    love: '<i class="bigheart"></i>' + rep(22, (i) => fl('hrt', ['💖', '❤️', '💗', '💕', '💘', '🌹'][i % 6], 'left:' + ((i * 41) % 100) + '%;animation-delay:' + (-(i % 11) * 1.2) + 's;animation-duration:' + (9 + (i % 5) * 1.8) + 's;font-size:' + (14 + (i % 4) * 7) + 'px')) +
      rep(10, (i) => '<i class="bokeh" style="left:' + ((i * 29) % 100) + '%;top:' + ((i * 47) % 90) + '%;width:' + (30 + (i % 4) * 24) + 'px;height:' + (30 + (i % 4) * 24) + 'px;animation-delay:' + (i * .5) + 's"></i>') +
      fl('cupid', '💘', 'top:12%') + fl('cupid c2', '😍', 'top:26%;animation-delay:-8s') + '<span class="sn2 tree" style="left:3%;bottom:3%;font-size:40px">🌹</span><span class="sn2 tree" style="right:4%;bottom:3%;font-size:36px">💝</span><span class="sn2 tree" style="left:44%;bottom:2%;font-size:30px">🍫</span>',
    beach: '<i class="sunB"></i>' + rep(3, (i) => '<i class="cloud" style="top:' + (6 + i * 7) + '%;animation-delay:' + (-i * 14) + 's;animation-duration:' + (60 + i * 12) + 's;transform:scale(' + (.8 + i * .1) + ')"></i>') +
      fl('boat', '⛵', 'top:26%') + rep(3, (i) => fl('gull', '🕊️', 'top:' + (10 + i * 8) + '%;animation-delay:' + (-i * 7) + 's')) +
      SVG('sea', '0 0 400 100', '<path class="wv1" d="M0 40q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0v60H0z" fill="#06b6d4"/><path class="wv2" d="M0 56q25-12 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0v44H0z" fill="#0891b2"/>') +
      SVG('sand', '0 0 400 60', '<path d="M0 60V22q100-18 200-4t200 4v38z" fill="#fcd34d"/><path d="M0 60V38q120-14 240-2t160-2v26z" fill="#f59e0b" opacity=".55"/>') +
      SVG('chair', '0 0 80 70', '<path d="M8 62L30 14" stroke="#7c2d12" stroke-width="5"/><path d="M52 62L34 22" stroke="#7c2d12" stroke-width="5"/><path d="M20 20L66 52" stroke="#fff" stroke-width="12"/><path d="M26 17L62 43" stroke="#ef4444" stroke-width="12" stroke-dasharray="6 6"/>') +
      fl('palm', '🌴', 'left:-2%;bottom:6%;font-size:64px') + fl('palm p2', '🌴', 'right:-2%;bottom:7%;font-size:56px') + fl('umb', '⛱️', 'right:18%;bottom:3%;font-size:40px') + fl('crab', '🦀', 'left:25%;bottom:2%;font-size:26px') + fl('drk', '🍹', 'left:44%;bottom:3%;font-size:28px') + fl('shl', '🐚', 'right:40%;bottom:2%;font-size:22px') +
      rep(6, (i) => fl('bub', '🫧', 'left:' + (8 + i * 16) + '%;animation-delay:' + (-i * 1.5) + 's')),
    ski: rep(32, (i) => fl('sn2', i % 3 ? '❄' : '•', 'left:' + ((i * 37) % 100) + '%;animation-delay:' + (-(i % 9) * 1.1) + 's;animation-duration:' + (6 + (i % 5) * 1.4) + 's;font-size:' + (8 + (i % 4) * 4) + 'px')) +
      '<i class="sunS"></i>' + SVG('alps', '0 0 400 200', '<path d="M0 200V90l50-60 40 50 40-30 50 60 50-70 60 80 50-40 60 50v60z" fill="#c7d2fe"/><path d="M0 200V120l40-30 50 40 50-50 60 60 60-40 60 50 80-30v80z" fill="#e0e7ff"/><g fill="#fff"><path d="M50 30l-18 22 12-4 6 6zM180 10l-22 30 14-6 8 8zM290 20l-20 32 12-6 8 6z"/></g>') +
      '<i class="cable"></i>' + fl('lift', '🚡', 'top:12%') + fl('lift l2', '🚡', 'top:12%;animation-delay:-9s') + fl('skier', '⛷️', 'top:24%') + fl('skier s2', '🏂', 'top:20%;animation-delay:-5s') + fl('skier s3', '⛷️', 'top:30%;animation-delay:-9s') +
      SVG('pines', '0 0 400 110', '<path d="M0 110V96h400v14z" fill="#f1f5f9"/><g fill="#166534"><path d="M16 98l18-44 18 44zM60 98l14-34 14 34zM300 98l16-40 16 40zM350 98l20-48 20 48z"/></g><g fill="#fff"><path d="M26 64l8-10 8 10zM310 68l6-10 6 10zM360 60l10-10 10 10z"/></g>') +
      '<span class="sn2 tree" style="left:42%;bottom:3%;font-size:34px">🏔️</span><span class="sn2 tree" style="right:3%;bottom:3%;font-size:30px">☕</span><span class="sn2 tree" style="left:5%;bottom:3%;font-size:34px">🛷</span>'
  };
  /* v53 : nouveaux thèmes (éléments qui flottent ; les grands décors viennent de themes3.js) */
  SCN.jungle = rep(10, (i) => fl('cdy', ['🍃', '🦜', '🍃', '🦋', '🍃', '🐒', '🍃', '🌺', '🍃', '🦎'][i], 'left:' + (4 + i * 10) + '%;top:-6%;animation-delay:' + (-i * 1.9) + 's;animation-duration:' + (10 + (i % 4) * 2) + 's;font-size:' + (20 + (i % 3) * 6) + 'px'));
  SCN.space = rep(8, (i) => fl('cdy', ['☄️', '🛸', '⭐', '👨‍🚀', '🪐', '✨', '🌠', '🛰️'][i], 'left:' + (4 + i * 12) + '%;top:-6%;animation-delay:' + (-i * 2.3) + 's;animation-duration:' + (12 + (i % 4) * 2) + 's;font-size:' + (20 + (i % 3) * 6) + 'px'));
  SCN.pirates = rep(8, (i) => fl('cdy', ['🦜', '💰', '🏴‍☠️', '⚓', '🗝️', '🦀', '💎', '🐙'][i], 'left:' + (4 + i * 12) + '%;top:-6%;animation-delay:' + (-i * 2.1) + 's;animation-duration:' + (11 + (i % 4) * 2) + 's;font-size:' + (20 + (i % 3) * 6) + 'px'));
  SCN.cyber = rep(8, (i) => fl('cdy', ['🤖', '⚡', '💾', '🔮', '👾', '💿', '🛸', '🔋'][i], 'left:' + (4 + i * 12) + '%;top:-6%;animation-delay:' + (-i * 2.2) + 's;animation-duration:' + (10 + (i % 4) * 2) + 's;font-size:' + (18 + (i % 3) * 6) + 'px'));
  SCN.west = rep(8, (i) => fl('cdy', ['🌵', '🤠', '🐎', '⭐', '🌵', '🦅', '🐍', '🪙'][i], 'left:' + (4 + i * 12) + '%;top:-6%;animation-delay:' + (-i * 2.4) + 's;animation-duration:' + (12 + (i % 4) * 2) + 's;font-size:' + (20 + (i % 3) * 6) + 'px'));
  SCN.castle = rep(8, (i) => fl('cdy', ['🛡️', '⚔️', '🐉', '👑', '🏰', '🗡️', '🏹', '🔥'][i], 'left:' + (4 + i * 12) + '%;top:-6%;animation-delay:' + (-i * 2.2) + 's;animation-duration:' + (11 + (i % 4) * 2) + 's;font-size:' + (20 + (i % 3) * 6) + 'px'));
  SCN.ocean = SCN.candy = SCN.egypt = SCN.dino = ''; /* v58 : décors dans themes4.js */
  /* v38 : grands décors (themes2.js) + bonbons / œufs en plus */
  if (window.TPSCENES) {
    Object.keys(window.TPSCENES).forEach((k) => { try { SCN[k] = (window.TPBACK && window.TPBACK[k] ? window.TPBACK[k]() : '') + window.TPSCENES[k]() + (window.TPFRONT && window.TPFRONT[k] ? window.TPFRONT[k]() : '') + SCN[k]; } catch (e) { console.log(e); } });
    SCN.haunt += rep(9, (i) => fl('cdy', ['🍬', '🍭', '🍫', '🍬', '🍭', '🍫', '🧁', '🍬', '🍭'][i], 'left:' + (6 + i * 10.5) + '%;top:-6%;animation-delay:' + (-i * 1.7) + 's;animation-duration:' + (9 + (i % 4) * 2) + 's;font-size:' + (20 + (i % 3) * 6) + 'px')) + '<span class="pk2" style="left:20%;bottom:5%">🍬</span><span class="pk2 p2" style="right:22%;bottom:5%">🍭</span>';
    SCN.easter += rep(8, (i) => fl('cdy', ['🥚', '🐣', '🌷', '🥚', '🐇', '🥚', '🌸', '🐥'][i], 'left:' + (5 + i * 12) + '%;top:-6%;animation-delay:' + (-i * 2) + 's;animation-duration:' + (11 + (i % 3) * 2) + 's;font-size:' + (20 + (i % 3) * 6) + 'px'));
    SCN.xmas += rep(7, (i) => fl('cdy', ['🔔', '🎁', '⭐', '🍪', '🧦', '🎄', '❄️'][i], 'left:' + (8 + i * 13) + '%;top:-6%;animation-delay:' + (-i * 2.2) + 's;animation-duration:' + (12 + (i % 3) * 2) + 's;font-size:' + (18 + (i % 3) * 5) + 'px'));
  }
  const THN = { neon: ['🟣', 'Néon'], haunt: ['🎃', 'Maison hantée'], xmas: ['🎄', 'Noël'], easter: ['🐣', 'Pâques'], love: ['💘', 'Saint-Valentin'], beach: ['🏖️', 'Plage'], ski: ['⛷️', 'Ski'], hell: ['🔥', 'Les Enfers'], jungle: ['🐒', 'Jungle'], space: ['🚀', 'Espace'], pirates: ['🏴‍☠️', 'Pirates'], cyber: ['🤖', 'Cyberpunk'], west: ['🤠', 'Far West'], castle: ['🏰', 'Moyen-Âge'], ocean: ['🐠', 'Océan'], candy: ['🍭', 'Pays des bonbons'], egypt: ['🐪', 'Égypte ancienne'], dino: ['🦖', 'Dinosaures'] };
  const curTheme = () => document.documentElement.dataset.theme || 'neon';
  const savedTheme = () => { try { return localStorage.getItem('tp_theme') || 'neon'; } catch (e) { return 'neon'; } };
  function setTheme(t, temp) {
    if (!SCN.hasOwnProperty(t)) t = 'neon';
    if (!temp) { try { localStorage.setItem('tp_theme', t); } catch (e) {} }
    document.documentElement.dataset.theme = t;
    let sc = document.getElementById('scn'); const tb = $('#table');
    if (!sc) { sc = document.createElement('div'); sc.id = 'scn'; tb.insertBefore(sc, tb.firstChild); }
    sc.innerHTML = SCN[t];
    let s2 = document.getElementById('scn2'); if (!s2) { s2 = document.createElement('div'); s2.id = 'scn2'; tb.insertBefore(s2, tb.firstChild.nextSibling); } s2.innerHTML = '';
    /* v57 : plus d'emojis qui tombent ou volent pendant les parties ; le décor de fond reste. */
    sc.querySelectorAll('.fl.cdy,.fl.sn2,.fl.hrt,.fl.em,.fl.bub,.fl.bat,.fl.crow,.fl.gh,.fl.imp,.fl.bfly,.fl.gull,.fl.cupid,.fl.santa,.fl.skier,.fl.spd').forEach((n) => n.remove());
    sc.querySelectorAll('.fl,.sn2:not(.tree)').forEach((n) => s2.appendChild(n));
    document.querySelectorAll('.ths button').forEach((b) => b.classList.toggle('on', b.dataset.th === t));
    { const h = $('#home'); if (h) { let d = document.getElementById('mdeco'); if (!d) { d = document.createElement('div'); d.id = 'mdeco'; h.insertBefore(d, h.firstChild); } const E = { neon: '', haunt: '🎃👻🦇🍬🕷️🎃🦇👻', xmas: '❄️🎄⭐❄️🎁❄️⛄❄️', easter: '🥚🐣🌷🥚🐰🌸🥚🐣', love: '💘💖💕💗💘💞💖💕', beach: '🌴☀️🐚🏖️🌊🦀🌴🐚', ski: '❄️⛷️🏔️❄️🎿❄️⛷️❄️', hell: '🔥🌋😈🔥💀🔥👹🔥', jungle: '🍃🦜🌴🍃🐒🦋🍃🌺', space: '⭐🚀🪐✨🛸☄️⭐🌙', pirates: '⚓🏴‍☠️💰🦜⚓🗝️🌊💎', cyber: '⚡🤖💾🔮👾⚡💿🛸', west: '🌵🤠🐎⭐🌵🦅🪙🌵', castle: '🏰⚔️🐉👑🛡️🗡️🏹🔥', ocean: '🐠🐚🫧🐙🐬⭐🐠🌊', candy: '🍭🍬🧁🍩🍫🍭🍪🍬', egypt: '🐪🏺☀️🐍🪲👁️🌴🐫', dino: '🦖🌋🥚🦕🌿🦴🦖🌴' }[t] || ''; d.innerHTML = (window.TPHOME && window.TPHOME[t] || '') + Array.from(E).slice(0, window.TPHOME && window.TPHOME[t] ? 4 : 8).map((c, i) => '<i style="left:' + ((i * 13 + 6) % 92) + '%;animation-delay:' + (-i * 1.7) + 's;animation-duration:' + (9 + (i % 4) * 2) + 's">' + c + '</i>').join(''); } }
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = { haunt: '#0a0612', xmas: '#0b1a3a', easter: '#a7f3d0', love: '#3b0a24', beach: '#38bdf8', ski: '#1e1b4b', hell: '#1a0303', jungle: '#052e16', space: '#050816', pirates: '#082f49', cyber: '#0b0220', west: '#c2410c', castle: '#1e1b4b', ocean: '#0c4a6e', candy: '#6d28d9', egypt: '#1e3a8a', dino: '#431407' }[t] || '#0b0618'; const tn = document.getElementById('thname'); if (tn) tn.textContent = THN[t][1];
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('.ths [data-th]'); if (!b) return; window.TPTr && TPTr.add('setCh'); if (room && room.online && room.guest) return; const inRoom = room && room.online && !room.guest && !$('#room').classList.contains('hidden'); setTheme(b.dataset.th, inRoom); if (inRoom) { room.theme = b.dataset.th; room.manual = true; if (room.tbKey) TPTables.set(room.tbKey, b.dataset.th); drawRoom(); broadcastRoom(); } });
  window.TPsetTheme = setTheme;
  /* v1.5 : une table par mode de jeu ; sans choix, on garde le fonctionnement d'avant */
  const modeTables = () => { try { const o = JSON.parse(localStorage.getItem('tp_modetb')); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
  const chosenTable = (k) => { const t = modeTables()[k]; return SCN.hasOwnProperty(t) ? t : ''; };
  const onlineTable = (k) => chosenTable(k) || savedTheme();
  const localTable = (k) => chosenTable(k) || (PS('botTheme') ? savedTheme() : 'neon');
  window.TPTables = {
    chosen: chosenTable, get: (k) => (k === 'bots' ? localTable(k) : onlineTable(k)), name: (t) => THN[t] || THN.neon,
    card(k, label) { const t = this.get(k), n = this.name(t); return '<button type="button" class="tbcard" data-mtb="' + k + '" data-mtl="' + label + '"><img src="pv-' + t + '.webp?v=1.6" alt=""><span><small>🎨 Table de jeu</small><b>' + n[0] + ' ' + n[1] + '</b></span><em>Changer ›</em></button>'; },
    set(k, t) { const o = modeTables(); if (SCN.hasOwnProperty(t)) o[k] = t; else delete o[k]; try { localStorage.setItem('tp_modetb', JSON.stringify(o)); } catch (e) {} }
  };
  { let t0 = 'neon'; try { t0 = localStorage.getItem('tp_theme') || 'neon'; } catch (e) {} setTheme(t0); }
  showStats();
  $('#btn-help').onclick = () => { if (window.TPTuto) TPTuto.open(); else $('#help').classList.remove('hidden'); };
  if ($('#btn-troph')) { $('#btn-troph').onclick = () => { window.TPTr && TPTr.add('trophOpen'); drawTroph(); $('#troph').classList.remove('hidden'); }; $('#troph-ok').onclick = () => { $('#troph').classList.add('hidden'); drawHome(); }; }
  $('#btn-set').onclick = () => { window.TPSet && (TPSet.closeAsk(), TPSet.render()); $('#settings').classList.remove('hidden'); };
  $('#btn-roomset').onclick = () => $('#roomset').classList.remove('hidden');
  $('#roomset-ok').onclick = () => $('#roomset').classList.add('hidden');
  $('#roomset').addEventListener('click', (e) => { if (e.target.id === 'roomset') e.target.classList.add('hidden'); });
  $('#set-ok').onclick = () => $('#settings').classList.add('hidden');
  $('#settings').addEventListener('click', (e) => { if (e.target.id === 'settings') e.target.classList.add('hidden'); });
  $('#help-ok').onclick = () => $('#help').classList.add('hidden');
  /* v66 : fenêtre « Signaler un bug ». Rien ne part tout seul : le joueur partage ou copie lui-même. */
  const bugText = () => { const d = $('#bug-desc').value.trim(); return 'Tripote Party v' + VERSION + ' · rapport de bug\n' + (d ? 'Problème : ' + d + '\n' : '') + 'Écran ' + innerWidth + '×' + innerHeight + ' · ' + navigator.userAgent + '\n--- journal ---\n' + LOG.text(); };
  const bugFill = () => { $('#bug-txt').value = bugText(); };
  const bugMsg = (t) => { $('#bug-msg').textContent = t; };
  const bugOpen = () => { window.TPTr && TPTr.add('bug'); bugFill(); bugMsg('Rien n\'est envoyé tout seul : tu choisis à qui.'); $('#bugm').classList.remove('hidden'); };
  /* copie : presse-papiers moderne, sinon ancienne méthode, sinon texte sélectionné à copier à la main */
  const bugCopy = () => {
    bugFill(); const box = $('#bug-txt'), ok = () => bugMsg('✅ Rapport copié. Colle-le dans un message.');
    const old = () => { box.closest('details').open = true; box.focus(); box.select(); box.setSelectionRange(0, box.value.length); let done = false; try { done = document.execCommand('copy'); } catch (e) {} if (done) ok(); else bugMsg('Copie impossible ici : appuie longtemps sur le rapport puis « Copier ».'); };
    try { navigator.clipboard.writeText(box.value).then(ok, old); } catch (e) { old(); }
  };
  $('#btn-bug2').onclick = bugOpen;
  /* v1.1 : ouvre l'application mail avec le message prêt ; le joueur appuie lui-même sur Envoyer */
  const BUG_MAIL = 'mazetquentinmiji@gmail.com';
  $('#bug-mail').onclick = () => {
    bugFill(); const full = $('#bug-txt').value, cut = full.length > 1500 ? full.slice(0, 1500) + '\n[… rapport coupé : le rapport complet est copié, colle-le ici]' : full;
    try { navigator.clipboard.writeText(full).catch(() => {}); } catch (e) {}
    const a = document.createElement('a'); a.href = 'mailto:' + BUG_MAIL + '?subject=' + encodeURIComponent('Bug Tripote Party v' + VERSION) + '&body=' + encodeURIComponent(cut); document.body.appendChild(a); a.click(); a.remove();
    bugMsg('Ton application mail s\'ouvre : appuie sur Envoyer. Sinon, écris à ' + BUG_MAIL + ' et colle le rapport.');
  };
  $('#bug-desc').addEventListener('input', bugFill);
  $('#bug-copy').onclick = bugCopy;
  $('#bug-send').onclick = () => { bugFill(); if (!navigator.share) { bugCopy(); return; } navigator.share({ title: 'Bug Tripote Party', text: $('#bug-txt').value }).catch((e) => { if (!e || e.name !== 'AbortError') bugCopy(); }); };
  $('#bug-ok').onclick = () => $('#bugm').classList.add('hidden');
  $('#bugm').addEventListener('click', (e) => { if (e.target.id === 'bugm') $('#bugm').classList.add('hidden'); });
  $('#help').addEventListener('click', (e) => { if (e.target.id === 'help') $('#help').classList.add('hidden'); });
  document.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('button') && window.TPMusic) TPMusic.sfx('tap'); }, true);
  /* Intro cinématique : montagne enneigée, on fonce dans une grotte de glace, impact, titre + personnages */
  (function intro() {
    const el = document.getElementById('intro'); if (!el || !window.TPIntro) return;
    let seen = false; try { seen = sessionStorage.getItem('tp_intro') === '1' || !!sessionStorage.getItem('tp_sess') || !!sessionStorage.getItem('tp_host'); sessionStorage.setItem('tp_intro', '1'); } catch (e) {}
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    TPIntro.init(el);
    window.__introDraw = (t) => TPIntro.draw(t);
    if (seen || reduce) return;
    setTimeout(() => TPIntro.start(() => {
      el.classList.add('hit');
      el.querySelector('.i-t').innerHTML = Array.from('TRIPOTE').map((l, i) => '<b style="animation-delay:' + (i * .06) + 's">' + l + '</b>').join('');
      el.querySelector('.i-p').innerHTML = Array.from('PARTY').map((l, i) => '<b style="animation-delay:' + (.25 + i * .08) + 's">' + l + '</b>').join('');
      setTimeout(() => { el.querySelector('.i-crew').innerHTML = CH.map((c, i) => '<div class="ic" style="animation-delay:' + (i * .09) + 's">' + av(i + 1) + '</div>').join(''); }, 800);
    }), 1700);
  })();

  /* ---------- Salon ---------- */
  const mkCode = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; let s = ''; for (let i = 0; i < 4; i++) s += a[Math.floor(Math.random() * a.length)]; return s; };
  const TM = [{ n: 'Bleue', e: '🔵', c: '#38bdf8' }, { n: 'Rouge', e: '🔴', c: '#fb7185' }, { n: 'Jaune', e: '🟡', c: '#fde047' }];
  const teamMarks = () => { const cb = PS('cb'); ['🔵', '🔴', '🟡'].forEach((e, i) => { TM[i].e = cb ? ['🔷', '🔺', '⭐'][i] : e; TM[i].c = cb ? ['#56b4e9', '#d55e00', '#f0e442'][i] : ['#38bdf8', '#fb7185', '#fde047'][i]; }); };
  window.TPTeamMarks = TM; teamMarks(); if (window.TPSet) TPSet.onChange((k) => { if (k === 'cb') { teamMarks(); if (G) render(); } });
  const nTeams = (n) => Math.max(2, Math.min(3, Math.floor(n / 2)));
  function autoTeams() { const T = nTeams(room.players.length); room.players.forEach((p, i) => { p.team = i % T; }); }
  function teamsOk() { if (room.mode !== 'teams') return true; const n = room.players.length; if (n !== 4 && n !== 6) return false; const T = n / 2, c = new Array(T).fill(0); room.players.forEach((p) => { if (p.team >= 0 && p.team < T) c[p.team]++; }); return c.every((x) => x === 2); }
  /* Cadre, titre et statut du profil, envoyés aux autres joueurs */
  const look = (o) => ({ fr: /^[a-z0-9~]{0,64}$/.test(o && o.fr || '') ? o.fr || '' : '', ti: String(o && o.ti || '').slice(0, 24), st: String(o && o.st || '').slice(0, 40) });
  const myLook = () => look({ fr: myFr(), ti: window.TPProfile ? TPProfile.title() : '', st: profile.status });
  function newRoom() {
    room = { mode: 'classic', turn: PS('turn'), code: mkCode(), theme: (document.documentElement.dataset.theme || 'neon'), players: [Object.assign({ id: 'me', name: profile.name, avatar: profile.av, bot: false }, myLook())] };
  }
  const LVN = { easy: 'Facile', medium: 'Moyen', hard: 'Difficile', expert: 'Très dur' }, LVS = ['easy', 'medium', 'hard', 'expert'];
  let botLevel = 'medium'; try { const v = localStorage.getItem('tp_lv'); if (LVN[v]) botLevel = v; } catch (e) {}
  function lvUi() { const lt = document.getElementById('lvtag'); if (lt) lt.textContent = '· ' + LVN[botLevel]; document.querySelectorAll('.lvs').forEach((box) => { box.innerHTML = LVS.map((k) => '<button type="button" data-lv="' + k + '" class="' + (k === botLevel ? 'on' : '') + '">' + LVN[k] + '</button>').join(''); }); }
  document.addEventListener('click', (e) => { const b = e.target.closest('.lvs [data-lv]'); if (!b) return; window.TPTr && TPTr.add('setCh'); botLevel = b.dataset.lv; try { localStorage.setItem('tp_lv', botLevel); } catch (x) {} lvUi(); });
  lvUi();
  window.TPresetLv = () => { botLevel = 'medium'; try { localStorage.removeItem('tp_lv'); } catch (e) {} lvUi(); };
  window.TPToast = (t) => toast(t);
  function addBot() {
    if (room.players.length >= 6) { toast('6 joueurs maximum'); return; }
    const used = new Set(room.players.map((p) => p.avatar));
    const free = CH.filter((c) => !used.has(c.n));
    const c = free[Math.floor(Math.random() * free.length)];
    room.players.push({ id: 'bot' + c.n, name: c.name, avatar: c.n, bot: true, lvl: botLevel });
  }
  function drawRoom() {
    { const i = document.querySelector('#btn-table i'), t = room.theme || curTheme(); if (i && i.dataset.t !== t) { i.dataset.t = t; i.innerHTML = '<img src="pv-' + t + '.webp?v=1.6" alt="">'; } }
    { const gb = $('#gains-room'); if (gb && window.TPTr) gb.innerHTML = TPTr.gainsBox(room.players.filter((p) => !p.bot).length, !!gb.querySelector('.gtext:not([hidden])')); }
    drawAnimals();
    { const h2 = $('#room h2'); if (h2) h2.textContent = !room.tour ? 'Salon' : room.mode === 'teams' ? '🏆 Tournoi en équipe' : '🏆 Tournoi solo'; const ro = $('.roomopts'); if (ro) ro.classList.toggle('three', !!room.tour); }
    $('#room-code').textContent = room.code;
    const g = !!room.guest;
    $('#room-players').innerHTML = room.players.map((p, i) =>
      '<li>' + av(p.avatar, frc(p.fr)) + '<span>' + wn(p.name, p.fr) + (p.ti ? '<em class="pti">' + esc(p.ti) + '</em>' : '') + (p.st ? '<em class="pst">« ' + esc(p.st) + ' »</em>' : '') + '</span>' + (room.mode === 'teams' && TM[p.team] ? '<button class="tmb" style="--c:' + TM[p.team].c + '" data-tm="' + i + '" type="button"' + (g ? ' disabled' : '') + '>' + TM[p.team].e + ' ' + TM[p.team].n + '</button>' : '') + (p.bot && !g ? '<button class="lvb" data-lvi="' + i + '" type="button">' + LVN[p.lvl || 'medium'] + '</button><button data-rm="' + i + '" type="button">Retirer</button>' : (i === (g ? room.you : 0) ? '<small>toi</small>' : (p.bot ? '<small>bot ' + (LVN[p.lvl || 'medium'] || '').toLowerCase() + '</small>' : ''))) + '</li>').join('');
    const n = room.players.length; $('#lvs-room').classList.toggle('hidden', g);
    { const rm = $('#room-mode'); if (rm) { rm.classList.toggle('hidden', !!room.tour); rm.querySelectorAll('[data-mode]').forEach((b) => { b.classList.toggle('on', b.dataset.mode === (room.mode || 'classic')); b.disabled = g; }); } }
    ['#btn-addbot', '#btn-start', '#btn-copy', '#btn-roomset', '#btn-table'].forEach((q) => $(q).classList.toggle('hidden', g && q !== '#btn-copy' ? true : (g && q === '#btn-copy')));
    { const rt = $('#room-th'); if (rt) rt.classList.toggle('hidden', g); }
    { const tb2 = $('#room-turn'); if (tb2 && window.TPSet) { tb2.classList.toggle('hidden', g); tb2.querySelector('.ths').innerHTML = TPSet.turnBtns(room.turn === undefined ? 30 : room.turn, 'rturn'); } } { const tb = $('#btn-tour'); if (tb) { tb.classList.toggle('hidden', g || !room.tour); tb.querySelector('small').textContent = room.tour ? TPTour.label(room.tour) : 'Non'; tb.classList.toggle('on', !!room.tour); } } $('#room-note').textContent = g ? 'En attente de l\'hôte… (' + n + '/6)' : (room.mode === 'teams' ? (teamsOk() ? '👥 Équipes prêtes (' + n + '/6)' : 'Équipes : 4 ou 6 joueurs, 2 par équipe (' + n + '/6) — touche une équipe pour changer') : (n < 3 ? 'Il faut au moins 3 joueurs (' + n + '/6)' : n + '/6 joueurs'));
    $('#btn-start').style.opacity = (room.mode === 'teams' ? !teamsOk() : n < 3) ? .4 : 1;
    try { const th = THN[room.theme || curTheme()] || THN.neon, nb = room.players.filter((p) => p.bot).length; $('#room-info').textContent = 'Table : ' + th[0] + ' ' + th[1] + ' · ' + (room.mode === 'teams' ? '👥 Équipes' : 'Classique') + (room.tour ? ' · 🏆 Tournoi (' + TPTour.label(room.tour) + ')' : '') + ' · ' + (room.turn === 0 ? 'sans limite de temps' : (room.turn || 30) + ' s par tour') + ' · ' + (n - nb) + ' joueur' + (n - nb > 1 ? 's' : '') + (nb ? ' + ' + nb + ' bot' + (nb > 1 ? 's' : '') + ' (' + LVN[botLevel] + ')' : ''); $('#invrow').classList.toggle('hidden', !room.online); if (!room.online) $('#qrbox').classList.add('hidden'); } catch (e) {}
  }
  /* animal d'équipe : chacun ne change que celui de SON équipe (jamais celui de l'adversaire) */
  const myTeamNo = () => { const p = room.guest ? room.players[room.you] : room.players.find((x) => x.id === 'me'); return p ? p.team : -1; };
  function drawAnimals() {
    const box = $('#room-animals'); if (!box || !window.TPTeam) return;
    const on = room.mode === 'teams'; box.classList.toggle('hidden', !on); if (!on) return;
    room.animals = TPTeam.animals(room.animals); TPTeam.setAnimals(room.animals);
    const T = nTeams(room.players.length), mine = myTeamNo();
    let h = '<small>Touche l\'animal de ton équipe pour le changer</small><div>'; for (let t = 0; t < T; t++) h += '<button type="button" data-team="' + t + '" style="--c:' + TM[t].c + '"' + (mine !== t ? ' disabled' : '') + '><i>' + TPTeam.NAMES[t][0] + '</i><b>' + TPTeam.NAMES[t][1] + '</b><small>' + TM[t].e + ' ' + TM[t].n + '</small></button>';
    box.innerHTML = h + '</div>';
  }
  function setAnimal(t, a) {
    const l = TPTeam.animals(room.animals); if (!TPTeam.ANIMALS[a] || !(t >= 0 && t < 3)) return;
    const o = l.indexOf(a); if (o >= 0 && o !== t) { if (o < nTeams(room.players.length)) return; l[o] = l[t]; }
    l[t] = a; room.animals = l; drawRoom(); broadcastRoom();
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#room-animals [data-team]'); if (!b || !room) return;
    const t = +b.dataset.team, l = TPTeam.animals(room.animals), n = nTeams(room.players.length); if (t !== myTeamNo()) return;
    TPTeam.pick(l[t], l.slice(0, n).filter((_, i) => i !== t), (a) => { if (!room || t !== myTeamNo()) return; if (room.guest) { try { net.send({ t: 'animal', team: t, a }); } catch (x) {} } else setAnimal(t, a); });
  });
  $('#room-players').addEventListener('click', (e) => {
    const lb = e.target.closest('[data-lvi]'); if (lb) { const p = room.players[+lb.dataset.lvi]; if (p) { p.lvl = LVS[(LVS.indexOf(p.lvl || 'medium') + 1) % LVS.length]; drawRoom(); broadcastRoom(); } return; }
    const tb = e.target.closest('[data-tm]'); if (tb) { if (room.guest) return; const p = room.players[+tb.dataset.tm]; if (p) { const T = room.players.length / 2 >= 3 ? 3 : 2; p.team = ((p.team || 0) + 1) % Math.max(2, Math.min(3, Math.round(room.players.length / 2))); drawRoom(); broadcastRoom(); } return; }
    const b = e.target.closest('[data-rm]'); if (!b) return;
    room.players.splice(+b.dataset.rm, 1); if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom();
  });
  $('#btn-online').onclick = () => { if (!window.Peer && !window.TP_LOOP) { toast('Réseau indisponible'); return; } createOnline(); toast('Création du salon…'); };
  $('#btn-bots').onclick = () => { $('#bot-tb').innerHTML = TPTables.card('bots', 'Bots'); lvUi(); $('#botm').classList.remove('hidden'); };
  $('#btn-botgo').onclick = () => { $('#botm').classList.add('hidden'); newRoom(); room.online = false; addBot(); addBot(); addBot(); startGame(); };
  $('#bot-close').onclick = () => $('#botm').classList.add('hidden');
  $('#botm').addEventListener('click', (e) => { if (e.target.id === 'botm') $('#botm').classList.add('hidden'); });
  { const bt = $('#btn-tourney'); if (bt) bt.onclick = () => TPTour.open(null, false, (v, t) => {
    if (!window.Peer && !window.TP_LOOP) { toast('Réseau indisponible'); return; }
    $('#create').classList.add('hidden'); createOnline(v === 'team' ? 'teams' : undefined, 'tourney'); room.tour = t; toast('Création du salon…');
  }); }
  { const br = $('#btn-tour'); if (br) br.onclick = () => { if (!room || room.guest) return; TPTour.open(room.tour, true, (v, t) => { room.tour = t; drawRoom(); broadcastRoom(); }); }; }
  $('#btn-addbot').onclick = () => { addBot(); if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom(); };
  $('#btn-join').onclick = () => joinOnline($('#join-code').value);
  $('#btn-copy').onclick = () => { window.TPTr && (TPTr.add('shares'), TPTr.flag('sh_link'));
    const link = location.href.split('?')[0] + '?g=' + room.code;
    if (navigator.share) { navigator.share({ title: 'Tripote Party', text: 'Rejoins ma partie de Tripote Party !', url: link }).catch(() => {}); return; }
    try { navigator.clipboard.writeText(link); } catch (e) {}
    toast('Lien copié : envoie-le à tes potes');
  };
  const inviteLink = () => location.href.split('?')[0] + '?g=' + room.code;
  $('#btn-wa').onclick = () => { window.TPTr && (TPTr.add('shares'), TPTr.flag('sh_wa')); const txt0 = 'Rejoins ma partie de Tripote Party ! Code : ' + room.code, txt = (window.TPI18n ? TPI18n.t(txt0) : txt0) + ' ' + inviteLink(); try { window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener'); } catch (e) { toast('Copie le lien et envoie-le'); } };
  $('#btn-qr').onclick = () => {
    const bx = $('#qrbox'); if (!bx.classList.contains('hidden')) { bx.classList.add('hidden'); return; } window.TPTr && (TPTr.add('shares'), TPTr.flag('sh_qr'));
    try { const q = qrcode(0, 'M'); q.addData(inviteLink()); q.make(); bx.innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }) + '<small>Scanne avec l\'appareil photo</small>'; bx.classList.remove('hidden'); } catch (e) { toast('QR code indisponible'); }
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('#room-turn [data-rturn]'); if (!b || !room || room.guest) return; room.turn = +b.dataset.rturn; drawRoom(); broadcastRoom(); });
  document.addEventListener('click', (e) => { const b = e.target.closest('#room-mode [data-mode]'); if (!b || !room || room.guest) return; room.mode = b.dataset.mode; if (room.mode === 'teams') autoTeams(); if (!room.tour) { room.tbKey = room.mode === 'teams' ? 'teams' : 'online'; if (!room.manual) { room.theme = onlineTable(room.tbKey); setTheme(room.theme, true); } } drawRoom(); broadcastRoom(); });
  $('#btn-start').onclick = () => { if (room.mode === 'teams') { if (!teamsOk()) { toast('Équipes : 4 ou 6 joueurs, 2 par équipe'); return; } } else if (room.players.length < 3) { toast('Il faut 3 joueurs minimum'); return; } if (room.tour) TPTour.reset(room.tour); startGame(); };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { stopGame(); show(b.dataset.go); } });
  let quitT = 0;
  /* v55 : bouton Quitter toujours au-dessus de tout (même pendant l'écran trio et les grosses animations) */
  const quitTap = () => { const qs = [$('#btn-quit'), $('#qg')].filter(Boolean); if (qs[0].classList.contains('arm') || PS('confirmQuit') === false) { clearTimeout(quitT); qs.forEach((q) => { q.classList.remove('arm'); q.textContent = '✕'; }); try { if (G && G.phase !== 'over' && G.phase !== 'idle' && window.TPTr) TPTr.add('quits'); } catch (e) {} const ad = role === 'local' && room && room.adv; stopGame(); if (ad) { room = null; ad.quit(); } else show('home'); return; } qs.forEach((q) => { q.classList.add('arm'); q.textContent = 'Quitter ?'; }); clearTimeout(quitT); quitT = setTimeout(() => { qs.forEach((q) => { q.classList.remove('arm'); q.textContent = '✕'; }); }, 3000); };
  $('#btn-quit').onclick = quitTap;
  { const g = document.createElement('button'); g.id = 'qg'; g.type = 'button'; g.className = 'quit qg hidden'; g.textContent = '✕'; g.setAttribute('aria-label', 'Quitter'); g.addEventListener('click', quitTap); document.body.appendChild(g);
    setInterval(() => { try { const t = $('#table'), on = !!document.getElementById('lineup') || (!!t && !t.classList.contains('hidden') && $('#end').classList.contains('hidden')); g.classList.toggle('hidden', !on); } catch (e) {} }, 80); }
  const mb = $('#mutebtn'); if (mb) { const ic = () => { mb.textContent = TPMusic.muted ? '🔇' : '🎵'; }; ic(); mb.onclick = () => { TPMusic.toggle(); ic(); }; }

  /* ---------- Table ---------- */
  function stopGame(keepNet) { try { LOG.f('stopGame' + (keepNet ? ' (garde réseau)' : '')); } catch (e) {} try { $('#rcb').classList.add('hidden'); } catch (e) {} sel = null; hold = null; clearTimeout(stageT); try { away.clear(); drawAway(); } catch (e) {} try { const st = $('#stage'); if (st) { st.classList.remove('on'); st.classList.add('hidden'); st.innerHTML = ''; } if (window.stopTrio) window.stopTrio(); } catch (e) {} try { const lu = document.getElementById('lineup'); if (lu) lu.remove(); } catch (e) {} netGen++; if (!keepNet) { ssSet('tp_sess', null); ssSet('tp_host', null); } if (stopBg) { stopBg(); stopBg = null; } stopClock(); gen++; G = null; clearTimeout(botTimer); if (!keepNet && net) { const nn = net; if (role === 'guest') { try { nn.send({ t: 'bye' }); } catch (e) {} setTimeout(() => { try { nn.close(); } catch (e) {} }, 500); } else { if (role === 'host') { Object.keys(conns).forEach((pid) => { try { conns[pid].send({ t: 'hostbye' }); } catch (e) {} }); setTimeout(() => { try { nn.close(); } catch (e) {} }, 500); } else nn.close(); } net = null; conns = {}; role = 'local'; } els.clear(); $('#center').innerHTML = ''; $('#hand').innerHTML = ''; $('#seats').innerHTML = ''; $('#end').classList.add('hidden'); }

  /* role : 'local' (bots seuls), 'host' (partie en ligne, c'est moi qui fais tourner), 'guest' (invité) */
  let role = 'local', net = null, myId = null, conns = {};
  const OOPS = [['Raté', '🙈'], ['Oups', '🫢'], ['Pas de trio', '🙃'], ['Aïe', '😅']];
  const NEON = ['#e879f9', '#22d3ee', '#fde047', '#a78bfa', '#f472b6', '#4ade80'];
  function oops() {
    const [txt, emo] = OOPS[Math.floor(Math.random() * OOPS.length)];
    const o = document.createElement('div'); o.className = 'oops';
    o.style.setProperty('--c1', NEON[Math.floor(Math.random() * 6)]); o.style.setProperty('--c2', NEON[Math.floor(Math.random() * 6)]);
    o.innerHTML = '<span class="oe">' + emo + '</span><b>' + txt + '</b>';
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('i'); p.className = 'ob'; p.textContent = ['✦', '★', '●', '✧', emo][i % 5];
      const ang = (Math.PI * 2 * i) / 8;
      p.style.setProperty('--x', Math.cos(ang) * (90 + Math.random() * 80) + 'px'); p.style.setProperty('--y', Math.sin(ang) * (70 + Math.random() * 70) + 'px');
      p.style.color = NEON[i % 6]; o.appendChild(p);
    }
    document.body.appendChild(o);
    setTimeout(() => o.remove(), 1300);
  }
  /* Distribution : les cartes partent du centre une par une, les joueurs entrent autour de la table */
  let dealing = false, dealN = 0, dealTm = 0;
  function startDeal() {
    dealing = true; dealN = 0; clearTimeout(dealTm);
    try { const f = $('#felt'); f.querySelectorAll('.deckpile,.deckcap').forEach((x) => x.remove()); const dk = document.createElement('div'); dk.className = 'deckpile'; dk.innerHTML = [4, 3, 2, 1, 0].map((k) => '<div class="card" style="position:absolute;left:' + (k * 1.5) + 'px;top:' + (k * 1.5) + 'px;width:100%;transition:none"><div class="inner" style="transition:none"><div class="face cback" style="position:absolute;inset:0"><i></i></div></div></div>').join(''); const cap = document.createElement('div'); cap.className = 'deckcap'; cap.textContent = 'Distribution des cartes'; f.append(dk, cap); setTimeout(() => { dk.remove(); cap.remove(); }, 3200); } catch (e) {}
    const t = $('#table'); t.classList.add('dealing');
    dealTm = setTimeout(() => { dealing = false; t.classList.remove('dealing'); }, 3200);
    if (window.TPMusic) { const n = (G && G.players.length || 4) * 6; for (let i = 0; i < Math.min(n, 30); i++) setTimeout(() => TPMusic.sfx('deal'), 120 + i * 75); }
  }
  /* Limite de temps par tour (réglable) : texte fixe en haut, sans compte à rebours */
  let clk3 = 0, clk1 = 0, clk2 = 0;
  function stopClock() { clearTimeout(clk1); clearTimeout(clk2); clearInterval(clk3); const t = $('#tl'); if (t) t.classList.add('hidden'); }
  function startClock() {
    stopClock();
    if (dealing) { clk1 = setTimeout(startClock, 300); return; }
    const t = $('#tl'); if (!t || !G) return;
    const ms = G.opts ? G.opts.turnMs : (G.turnMs === undefined ? 30000 : G.turnMs);
    if (!ms) return;
    if (PS('bigClock')) { const end = Date.now() + ms, tick = () => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); t.className = 'tl big' + (s <= 10 ? ' warn' : ''); t.textContent = '⏱ ' + s; if (!s) clearInterval(clk3); }; tick(); clk3 = setInterval(tick, 250); return; }
    t.className = 'tl'; t.textContent = '⏱ ' + Math.round(ms / 1000) + ' s pour jouer';
    clk1 = setTimeout(() => { t.className = 'tl warn'; t.textContent = '⚠ Plus que 10 s !'; }, Math.max(2000, ms - 10000));
    clk2 = setTimeout(() => t.classList.add('hidden'), ms + 500);
  }
  /* v56 : trophées → trophies.js (TPTr). Ici : on lui envoie les infos de fin de partie. */
  let gameT0 = 0, gFlips = 0, gMiss = 0, gLast = null, gBehind = false, gEx = {};
  /* v70 : où en est le tournoi, vu par moi (pour les défis) */
  function tourInfo(p, tw) { const t = p && p.tour; if (!t) return null; const me = G.player('me'); return { n: t.n, kind: t.kind, over: !!t.over, mine: !!t.over && (t.champ === 'me' || (tw != null && t.champ === 'T' + me.team)) }; }
  /* v57 : exploits calculés à chaque trio (pour les trophées) */
  function noteTrio(d) {
    try {
      const mine = d.pid === 'me', me = G.player('me'), total = G.players.reduce((s, x) => s + (x.trios || []).length, 0);
      if (!mine && !(G.teams && G.player(d.pid).team === me.team) && (G.player(d.pid).trios || []).length >= 2 && !(me.trios || []).length) gBehind = true;
      if (mine && window.TPTr && TPTr.trio) { const P = d.parts || []; const q = { num: d.num, first: total <= 1, combo: gLast === 'me', center: P.length === 3 && P.every((x) => x.from === 'center'), own: P.filter((x) => x.from === 'own').length >= 2, steal: P.length === 3 && P.every((x) => x.from === 'hand'), spread: new Set(P.map((x) => x.from + ':' + (x.pid || ''))).size >= 3 }; Object.keys(q).forEach((k) => { if (k !== 'num' && q[k]) gEx[k] = (gEx[k] || 0) + 1; }); TPTr.trio(q); }
      gLast = d.pid;
    } catch (e) {}
  }
  let teamRes = null, chestN = 0;
  function recordGame(p) {
    try {
      if (!G || !window.TPTr) return [];
      const me = G.player('me'), tw = G.teams && G.teamWin != null ? G.teamWin : null;
      const won = tw != null ? me.team === tw : (p && p.id === 'me');
      const others = G.players.filter((x) => x.id !== me.id && !(tw != null && x.team === me.team));
      const bot = (room && room.players || []).find((x) => x.bot);
      const res = TPTr.game({ won: !!won, team: tw != null, players: G.players.length, humans: G.players.filter((x) => !x.bot).length, dur: gameT0 ? (Date.now() - gameT0) / 1000 : 0, online: role !== 'local', host: role === 'host', theme: curTheme(), lv: role === 'local' ? botLevel : (bot && bot.lvl) || botLevel, comeback: !!won && gBehind, myTrios: me.trios || [], oppMax: Math.max.apply(null, [0].concat(others.map((x) => (x.trios || []).length))), flips: gFlips, misses: gMiss, exp: gEx, tour: tourInfo(p, tw) });
      teamRes = null; try { if (tw != null && window.TPTeam) { teamRes = TPTeam.finish(G, { humans: G.players.filter((x) => !x.bot).length, lv: role === 'local' ? botLevel : (bot && bot.lvl) || botLevel }); if (teamRes) teamRes.fresh.forEach((t) => res.push(t)); } } catch (e) { LOG.f('équipe ' + e.message); }
      chestN = 0; if (window.TPEnd && TPTr.bonus && G.players.filter((x) => !x.bot).length >= 2) { const st = TPTr.get(); chestN = TPEnd.reward(!!won, st.cur, st.wins); if (chestN) chestN = TPTr.bonus(chestN); }
      drawChip(); return res;
    } catch (e) { return []; }
  }
  function drawTroph() { try { TPTr.render($('#trgrid')); const s = TPTr.summary(); $('#trcount').textContent = s.got + ' / ' + s.total; } catch (e) {} }
  /* Victoires / parties jouées (parties en ligne uniquement, pas l'essai avec bots) */
  function getStats() { try { return Object.assign({ played: 0, wins: 0 }, JSON.parse(localStorage.getItem('tp_stats'))); } catch (e) { return { played: 0, wins: 0 }; } }
  function addStats(p) {
    if (role === 'local') return;
    const s = getStats(); s.played++; const won = G && G.teams && G.teamWin != null ? G.player('me').team === G.teamWin : (p && p.id === 'me'); if (won) s.wins++;
    try { localStorage.setItem('tp_stats', JSON.stringify(s)); } catch (e) {}
    showStats();
  }
  function showStats() { const s = getStats(), el = $('#stats'); if (el) el.innerHTML = '<span>🏆 ' + s.wins + ' victoire' + (s.wins > 1 ? 's' : '') + '</span><span>🎮 ' + s.played + ' partie' + (s.played > 1 ? 's' : '') + '</span>'; }
  /* Mini chat (parties en ligne) : l'hôte relaie les messages à tous */
  function showChat(m) {
    const box = $('#chatlog'); if (!box) return;
    const d = document.createElement('div'); d.className = 'cm';
    const av1 = document.createElement('span'); av1.className = 'cav'; av1.innerHTML = av(m.avatar || 1);
    const b = document.createElement('b'); b.textContent = m.name + ' '; const t = document.createElement('span'); t.textContent = m.text; b.translate = false; t.translate = false;
    d.append(av1, b, t); box.appendChild(d);
    while (box.children.length > 4) box.firstChild.remove();
    setTimeout(() => d.remove(), 8000);
  }
  let lastChat = 0;
  function relayChat(from, text) {
    text = String(text || '').trim().slice(0, 60); if (!text) return;
    const m = { t: 'chat', name: String(from.name || 'Joueur').slice(0, 14), avatar: from.avatar | 0, text };
    showChat(m);
    Object.keys(conns).forEach((pid) => { try { conns[pid].send(m); } catch (e) {} });
  }
  function sendChat(text) {
    text = String(text || '').trim().slice(0, 60); if (!text || Date.now() - lastChat < 700) return; lastChat = Date.now(); window.TPTr && TPTr.add('chat');
    if (role === 'guest') { try { net.send({ t: 'chat', text }); } catch (e) {} } else if (role === 'host') relayChat({ name: profile.name, avatar: profile.av }, text); else showChat({ name: profile.name, avatar: profile.av, text });
  }
  function chatUi() {
    $('#chatbtn').classList.remove('hidden'); $('#chatlog').innerHTML = ''; $('#chatin').classList.add('hidden');
  }
  const H = {
    turn() { sel = null; if (room && room.adv && G && !room.adv.turn(G)) return; render(); botStep(); startClock(); try { const mx = G ? Math.max.apply(null, G.players.map((x) => (G.teams ? G.players.filter((y) => y.team === x.team).reduce((a, y) => a + (y.trios || []).length, 0) : (x.trios || []).length))) : 0; if (window.TPMusic && TPMusic.heat) TPMusic.heat(mx >= 2 ? 1.14 : 1); } catch (e) {} if (G && G.current().id === 'me') { vib(40, 'turn'); if (window.TPMusic) TPMusic.sfx('turn'); } },
    reveal() { try { if (G && window.TPEnd) TPEnd.flip(G.current().id); if (G && G.current().id === 'me') { gFlips++; window.TPTr && TPTr.quiet('flips'); } } catch (e) {} const r = G && G.revealed; const n = r ? r.length : 0; if (window.TPMusic) TPMusic.sfx(n >= 2 && r[n - 1].card.num === r[n - 2].card.num ? 'match' : 'flip'); render(); },
    mismatch() { if (room && room.adv && G) room.adv.miss(G.current().id); try { if (G && window.TPEnd) TPEnd.miss(G.current().id); if (G && G.current().id === 'me') { vib([30, 50, 30], 'miss'); gMiss++; window.TPTr && TPTr.quiet('misses'); } } catch (e) {} sel = null; stopClock(); oops(); if (window.TPMusic) TPMusic.sfx('miss'); render(); },
    flipback() { render(); },
    show() { if (window.TPMusic) TPMusic.sfx('match'); render(); },
    trio(d) {
      sel = null; stopClock(); render();
      if (window.TPMusic) TPMusic.sfx('stage');
      const who = d.pid === 'me' ? 'Tu' : d.name;
      vib([80, 40, 160, 40, 80], 'trio'); if (room && room.adv) room.adv.trio(d, G); else noteTrio(d); try { window.TPTeam && TPTeam.trio(d, G); } catch (e) { LOG.f('équipe ' + e.message); }
      LOG.f('trio ' + d.num + ' par ' + who);
      trioStage(d, who, () => { confetti(); window.playTrio(d.num, esc(who), () => { if (role !== 'guest' && G) G.resume(); }, d.count); });
    },
    win(p) { if (room && room.adv) { stopClock(); vib([120, 60, 120, 60, 260], 'win'); if (window.TPMusic) TPMusic.sfx('win'); room.adv.end(p, G); return; } if (role !== 'guest' && room && room.tour && G) { p.tour = TPTour.record(room.tour, G.teams && G.teamWin != null ? 'T' + G.teamWin : p.id, G); room.lastTour = p.tour; } stopClock(); vib([120, 60, 120, 60, 260], 'win'); addStats(p); const fresh = recordGame(p); if (window.TPMusic) TPMusic.sfx('win'); endScreen(p, fresh); }
  };
  const backId = (vid, id) => (id === 'me' ? vid : id === 'host' ? 'me' : id);

  function sendAll(ev, d) {
    if (role !== 'host') return;
    Object.keys(conns).forEach((pid) => {
      const p = G.player(pid); if (!p || p.bot) return;
      const map = (id) => (id === pid ? 'me' : id === 'me' ? 'host' : id);
      const dd = d ? Object.assign({}, d, d.pid ? { pid: map(d.pid) } : {}, d.id ? { id: map(d.id) } : {}, d.parts ? { parts: d.parts.map((x) => Object.assign({}, x, { pid: map(x.pid) })) } : {}, d.tour ? { tour: TPTour.mapFor(d.tour, map) } : {}) : d;
      try { conns[pid].send({ t: 'ev', ev, d: dd, s: window.Net.snapshot(G, pid) }); } catch (e) {}
    });
  }

  function saveHost() {
    if (room && room.adv) return;
    if (role === 'local' || role === 'host') { if (!G || G.phase === 'over' || G.winner) { ssSet('tp_host', null); return; } ssSet('tp_host', { role, code: room && room.code, players: room.players.map((p) => ({ id: p.id, tok: p.tok, name: p.name, avatar: p.avatar, bot: p.bot, lvl: p.lvl, fr: p.fr, ti: p.ti, st: p.st })), turn: room.turn, tour: room.tour, mode: room.mode, animals: room.animals, game: G.serialize(), guestN, ts: Date.now() }); }
  }
  function wireGame(g, my) {
    const on = (ev, fn, adapt) => g.on(ev, (d) => { if (G !== g || gen !== my) return; const dd = adapt ? adapt(d) : d; fn(dd); sendAll(ev, dd); saveHost(); });
    on('turn', H.turn); on('reveal', H.reveal); on('mismatch', H.mismatch); on('flipback', H.flipback); on('show', H.show, (d) => ({ pid: d.pid }));
    on('trio', H.trio, (d) => ({ pid: d.pid, num: d.num, name: g.player(d.pid).name, count: g.player(d.pid).trios.length, parts: d.parts }));
    g.on('choose', (p) => { if (G === g && gen === my && room && room.adv) room.adv.choose(g, p); });
    g.on('turn', () => { if (G === g && room && room.adv && room.adv.chosen) room.adv.chosen(); });
    on('win', H.win, (p) => ({ id: p.id, name: p.name, trios: p.trios, avatar: p.avatar }));
    g.on('reveal', (d) => remember(d));
  }
  /* Reprise après un rechargement de la page (téléphone qui a fermé l'onglet) */
  /* Joueur absent : l'hôte choisit (attendre ou remplacer par un bot). Sans choix, bot après 90 s. */
  const away = new Map();
  function toBot(p) { if (!p || conns[p.id]) return; clearTimeout(p.__t); away.delete(p.id); drawAway(); p.bot = true; const gp = G && G.player(p.id); if (gp) gp.bot = true; toast(p.name + ' est parti : un bot le remplace'); botStep(); }
  function drawAway() {
    let d = $('#away'); if (!d) { d = document.createElement('div'); d.id = 'away'; $('#table').appendChild(d); }
    if (!away.size || role !== 'host') { d.className = 'hidden'; d.innerHTML = ''; return; }
    d.className = ''; d.innerHTML = Array.from(away.entries()).map(([id, nm]) => '<div class="aw"><span>⚠️ <b>' + esc(nm) + '</b> a perdu la connexion</span><button type="button" data-aw="bot" data-id="' + id + '">🤖 Bot</button><button type="button" data-aw="wait" data-id="' + id + '">⏳ Attendre</button></div>').join('');
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#away [data-aw]'); if (!b) return;
    const p = room && room.players.find((x) => x.id === b.dataset.id); if (!p) return;
    if (b.dataset.aw === 'bot') toBot(p); else { clearTimeout(p.__t); away.delete(p.id); drawAway(); toast('On attend ' + p.name + '…'); }
  });
  function awayTimer(p) { clearTimeout(p.__t); away.set(p.id, p.name); drawAway(); p.__t = setTimeout(() => toBot(p), 90000); }
  function resumeHost(sv) {
    room = { code: sv.code, online: sv.role === 'host', players: sv.players, turn: sv.turn, you: 0, tour: sv.tour || null, mode: sv.mode || 'classic', animals: sv.animals };
    window.TPTeam && TPTeam.setAnimals(room.animals); guestN = sv.guestN || 0; conns = {};
    role = sv.role; gen++; const my = gen;
    const g = window.Game.restore(sv.game, { trioMs: 1500 }); G = g; wireGame(g, my); botMem.clear();
    const go = () => { setTheme(sv.role === 'host' ? (room.theme || curTheme()) : localTable(room.tbKey || 'bots'), true); show('table'); TPTour.tag(room.tour ? TPTour.info(room.tour) : null); chatUi(); render(); g.arm(); if (g.current().bot) botStep(); startClock(); toast('Partie reprise'); };
    if (sv.role === 'host') {
      room.players.forEach((p) => { if (p.id !== 'me' && !p.bot) awayTimer(p); });
      let tries = 0, opened = false; const open = () => { if (net) net.close(); net = window.Net.host(room.code, { open() { if (opened) return; opened = true; go(); }, error(e) { if (opened) return; if (e && e.type === 'unavailable-id' && tries++ < 20) setTimeout(open, 2000); else if (tries >= 20) { toast('Reprise impossible'); stopGame(); show('home'); } }, conn(c) {}, data: hostData, close: hostClose }); };
      open();
    } else go();
  }
  function startGame(skipIntro) {
    stopGame(true); window.TPTeam && TPTeam.reset(); try { window.TPMusic && TPMusic.heat && TPMusic.heat(1); } catch (e) {} gameT0 = Date.now(); window.TPEnd && TPEnd.reset(); gFlips = 0; gMiss = 0; gLast = null; gBehind = false; gEx = {};
    role = room.online ? 'host' : 'local';
    setTheme(room.adv ? room.adv.theme : role === 'local' ? localTable(room.tbKey || 'bots') : (room.theme || curTheme()), true);
    if (room.mode === 'teams' && teamsOk()) { const T = room.players.length / 2, ord = []; for (let k = 0; k < 2; k++) for (let t = 0; t < T; t++) ord.push(room.players.filter((p) => p.team === t)[k]); room.players = ord; }
    const turn = role === 'local' ? PS('turn') : room.turn;
    const g = new window.Game(room.players, Object.assign({ trioMs: 1500, teams: room.mode === 'teams' && teamsOk(), turnMs: (turn === undefined ? 30 : turn) * 1000 }, room.adv ? Object.assign({}, room.adv.opts, { teams: room.adv.teams }) : {}));
    G = g;
    window.TPTeam && TPTeam.setAnimals(room.animals);
    const my = gen;
    wireGame(g, my);
    botMem.clear();
    if (room.tour) TPTour.next(room.tour);
    room.lastTour = null; const ti = room.tour ? TPTour.info(room.tour) : null; TPTour.tag(ti);
    if (role === 'host') Object.keys(conns).forEach((pid) => { try { conns[pid].send({ t: 'start', ni: !!skipIntro, th: curTheme(), an: room.animals, tour: ti }); } catch (e) {} });
    playGameIntro(skipIntro, () => { if (G !== g || gen !== my) return; show('table'); startDeal(); chatUi(); g.start(); saveHost(); });
  }
  /* Mini animation de début de partie (5 s) puis on lance */
  /* Présentation des joueurs juste avant la partie (style « VS ») */
  function lineup(cb) {
    let L = []; try { L = ((G && G.players) || (room && room.players) || []).slice(0, 6); } catch (e) {}
    if (!L.length) { cb(); return; }
    const d = document.createElement('div'); d.id = 'lineup';
    const mi = room && room.guest ? room.you : L.findIndex((p) => p.id === 'me'), meP = L[mi < 0 ? 0 : mi];
    const luP = (p, i) => { const isMe = p === meP; return '<div class="lu-p" style="animation-delay:' + (i * .12) + 's">' + av(isMe ? profile.av : (p.avatar || 1), frc(isMe ? myFr() : p.fr)) + '<span>' + wn(isMe ? profile.name : p.name, isMe ? myFr() : p.fr) + (p.ti ? '<em class="pti">' + esc(p.ti) + '</em>' : '') + '</span></div>'; };
    const teams = !!(window.TPTeam && room && room.mode === 'teams' && (L.length === 4 || L.length === 6) && L.every((p) => p.team >= 0));
    if (teams) d.className = 'lu-teams';
    d.innerHTML = '<i class="lu-b" style="top:18%"></i><i class="lu-b" style="top:74%;animation-delay:-.6s"></i>' + (teams ? TPTeam.vs(L, meP.team, TM, luP) : '<div class="lu-r">' + L.map(luP).join('') + '</div><div class="lu-vs">C\'EST PARTI !</div>');
    document.body.appendChild(d); if (window.TPMusic) TPMusic.sfx('whoosh');
    let gone = false; const end = () => { if (gone) return; gone = true; d.style.transition = 'opacity .35s'; d.style.opacity = 0; setTimeout(() => d.remove(), 360); cb(); };
    d.onclick = end; setTimeout(end, teams ? 4200 : 2500);
  }
  function playGameIntro(skip, go) {
    let done = false; const once = () => { if (done) return; done = true; go(); };
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (skip || reduce) { once(); return; }
    try { lineup(once); } catch (e) { once(); }
    setTimeout(once, 12000);
  }

  let hold = null, stopBg = null;
  /* Invité : applique ce que l'hôte envoie */
  function guestEvent(m) {
    if (m.t === 'start') {
      gameT0 = Date.now(); window.TPEnd && TPEnd.reset(); gFlips = 0; gMiss = 0; gLast = null; gBehind = false; gEx = {}; if (!m.rj) window.TPTeam && TPTeam.reset();
      LOG.f('invité: start' + (m.rj ? ' reprise' : ''));
      if (m.th) setTheme(m.th, true);
      TPTour.tag(m.tour || null); if (window.TPTeam) TPTeam.setAnimals(m.an);
      gen++; els.clear(); $('#center').innerHTML = ''; $('#hand').innerHTML = ''; $('#end').classList.add('hidden'); role = 'guest'; hold = [];
      const my = gen;
      playGameIntro(m.ni, () => { if (gen !== my) return; show('table'); if (!m.rj) startDeal(); chatUi(); const q = hold || []; hold = null; q.forEach((x) => guestEvent(x)); });
      return;
    }
    if (m.t !== 'ev') return;
    if (hold) { hold.push(m); return; }
    G = new window.Net.View(m.s);
    if (m.ev === 'win' && !$('#end').classList.contains('hidden')) return; /* résultat déjà affiché */
    if (m.ev === 'sync') { role = 'guest'; if (G.phase !== 'over') { if (stopBg) { stopBg(); stopBg = null; } $('#end').classList.add('hidden'); } if ($('#table').classList.contains('hidden')) show('table'); render(); return; }
    const d = m.d;
    if (m.ev === 'win') d.trios = d.trios || [];
    H[m.ev] && H[m.ev](d);
  }

  /* ---------- Salon en ligne ---------- */
  function broadcastRoom() {
    const list = room.players.map((p) => ({ name: p.name, avatar: p.avatar, bot: p.bot, lvl: p.lvl, team: p.team, fr: p.fr, ti: p.ti, st: p.st }));
    Object.keys(conns).forEach((pid, i) => {
      const idx = room.players.findIndex((p) => p.id === pid);
      try { conns[pid].send({ t: 'room', v: VERSION, code: room.code, players: list, you: idx, th: room.theme || curTheme(), mode: room.mode || 'classic', turn: room.turn, tour: TPTour.clean(room.tour), an: room.animals }); } catch (e) {}
    });
  }
  /* tournoi commencé et pas encore fini */
  const tourOn = () => !!(room && room.tour && room.tour.r > 0 && !room.tour.over);
  function hostData(c, d) {
          c.__rx = Date.now();
          if (d.t === 'hello') {
            let ex = d.token && room.players.find((x) => x.tok === d.token);
            if (!ex && G && G.phase !== 'idle' && G.phase !== 'over') ex = room.players.find((x) => x.tok && x.id !== 'me' && x.name === String(d.name || 'Joueur').slice(0, 14) && (!conns[x.id] || !conns[x.id].open));
            LOG.f('hôte: hello de ' + d.name + (ex ? ' (reprise)' : ' (nouveau)'));
            if (d.v !== VERSION) toast(String(d.name || 'Joueur').slice(0, 14) + ' a une autre version : recharger la page');
            if (ex) {
              const old = conns[ex.id]; conns[ex.id] = c; c.__id = ex.id; clearTimeout(ex.__t); ex.bot = false; away.delete(ex.id); drawAway();
              if (old && old !== c) { try { old.close(); } catch (e) {} }
              if (G && G.phase !== 'idle' && G.phase !== 'over') {
                const gp = G.player(ex.id); if (gp) gp.bot = false;
                try { if (!d.has) c.send({ t: 'start', ni: true, rj: true, th: curTheme(), an: room.animals, tour: room.tour ? TPTour.info(room.tour) : null }); c.send({ t: 'ev', ev: 'sync', d: {}, s: window.Net.snapshot(G, ex.id) }); } catch (e) {}
                toast(ex.name + ' est revenu');
              } else if (G && G.phase === 'over' && G.winner && d.has) {
                /* la partie s'est finie pendant la coupure : on lui envoie le résultat */
                const w = G.player(G.winner), wid = G.winner === ex.id ? 'me' : G.winner === 'me' ? 'host' : G.winner;
                const wmap = (x) => (x === ex.id ? 'me' : x === 'me' ? 'host' : x);
                try { c.send({ t: 'ev', ev: 'win', d: { id: wid, name: w.name, trios: w.trios, avatar: w.avatar, tour: room.lastTour ? TPTour.mapFor(room.lastTour, wmap) : undefined }, s: window.Net.snapshot(G, ex.id) }); } catch (e) {}
              } else { drawRoom(); broadcastRoom(); }
              return;
            }
            if (G && G.phase !== 'over' && G.phase !== 'idle') { c.send({ t: 'full', why: 'Partie déjà lancée' }); return; }
            if (tourOn()) { c.send({ t: 'full', why: 'Tournoi en cours' }); return; }
            if (room.players.length >= 6) { c.send({ t: 'full', why: 'Salon plein (6)' }); return; }
            const id = 'g' + (++guestN);
            room.players.push({ id, tok: d.token || '', name: String(d.name || 'Joueur').slice(0, 14), avatar: ALL[(d.avatar | 0) - 1] ? d.avatar | 0 : 13, bot: false });
            Object.assign(room.players[room.players.length - 1], look(d.look));
            conns[id] = c; c.__id = id; if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom();
          } else if (d.t === 'bye' && c.__id) {
            const id = c.__id, p = room.players.find((x) => x.id === id); delete conns[id]; c.__id = null; away.delete(id); drawAway(); LOG.f('hôte: ' + (p && p.name) + ' a quitté');
            if (G && G.phase !== 'idle' && G.phase !== 'over') { if (p) { clearTimeout(p.__t); p.bot = true; const gp = G.player(id); if (gp) gp.bot = true; toast(p.name + ' est parti : un bot le remplace'); botStep(); } }
            else if (tourOn()) { if (p) { clearTimeout(p.__t); p.bot = true; toast(p.name + ' est parti : un bot le remplace'); } }
            else { room.players = room.players.filter((x) => x.id !== id); if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom(); }
            try { c.close(); } catch (e) {}
          } else if (d.t === 'chat' && c.__id) {
            const now = Date.now(); if (now - (c.__chat || 0) < 700) return; c.__chat = now;
            const p = room.players.find((x) => x.id === c.__id); if (p) relayChat(p, d.text);
          } else if (d.t === 'animal' && c.__id) {
            const p = room.players.find((x) => x.id === c.__id); if (p && room.mode === 'teams' && p.team === d.team && !(G && G.phase !== 'over' && G.phase !== 'idle')) setAnimal(d.team, d.a);
          } else if (d.t === 'act' && G && c.__id) {
            const src = d.src.type === 'hand' ? { type: 'hand', pid: backId(c.__id, d.src.pid), pos: d.src.pos } : d.src;
            if (dealing) return;
            G.reveal(c.__id, src);
          }
        }
  function hostClose(c) {
    LOG.f('hôte: lien coupé avec ' + (c && c.__id));
          const id = c.__id; if (!id || conns[id] !== c) return;
          delete conns[id];
          const p = room.players.find((x) => x.id === id);
          if (G && G.phase !== 'idle' && G.phase !== 'over') {
            toast((p ? p.name : 'Un joueur') + ' a perdu la connexion…');
            if (p) awayTimer(p);
          } else if (tourOn()) { if (p) { p.bot = true; toast(p.name + ' a perdu la connexion : un bot jouera s\'il ne revient pas'); } }
          else { room.players = room.players.filter((x) => x.id !== id); if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom(); }
        }
  function createOnline(mode, key) {
    newRoom(); if (mode === 'teams') room.mode = 'teams'; room.tbKey = key || (mode === 'teams' ? 'teams' : 'online'); room.theme = onlineTable(room.tbKey); room.online = true; conns = {}; role = 'host';
    let tries = 0, opened = false;
    const open = () => {
      if (net) net.close();
      net = window.Net.host(room.code, {
        open() { if (opened) return; opened = true; setTheme(room.theme, true); drawRoom(); show('room'); if (window.TPFriends) TPFriends.roomReady(); },
        error(e) { if (opened) return; if (e && e.type === 'unavailable-id' && tries++ < 5) { room.code = mkCode(); open(); } else toast('Connexion impossible pour l\'instant'); },
        conn(c) { c.__pending = true; },
        data: hostData,
        close: hostClose
      });
    };
    open();
  }
  let guestN = 0;
  function joinOnline(code, retry) {
    code = code.trim().toUpperCase();
    if (code.length < 4) { toast('Entre le code à 4 lettres'); return; }
    if (net) net.close();
    netGen++; const mine = netGen;
    if (!retry) { rcTries = 0; toast('Connexion…'); }
    joinAt = Date.now();
    net = window.Net.join(code, {
      open() { joinAt = 0; LOG.f('invité: connecté (essai ' + rcTries + ')'); if (rcTries > 0 && window.TPTr) TPTr.add('reconn'); rcTries = 0; rcBan(false); ssSet('tp_sess', { code, ts: Date.now() }); net.send({ t: 'hello', v: VERSION, name: profile.name, avatar: profile.av, look: myLook(), token: myToken, has: !!G && !!$('#table') && !$('#table').classList.contains('hidden') }); },
      data(m) {
        if (mine !== netGen) return; lastRx = Date.now(); lastCode = code;
        if (m.t === 'hostbye') { LOG.f('invité: hôte parti'); toast('L\'hôte a quitté la partie'); stopGame(); show('home'); return; }
        if (m.t === 'full') { LOG.f('refusé: ' + m.why); toast(m.why); netGen++; net.close(); return; }
        if (m.t === 'chat') { showChat(m); return; }
        if (m.t === 'room' && m.v !== VERSION) versionGap(code);
        if (m.t === 'room') { if (m.th) setTheme(m.th, true); if (G && m.t === 'room' && !$('#table').classList.contains('hidden')) return; room = { code: m.code, online: true, guest: true, players: m.players.map((p, i) => Object.assign({ id: 'r' + i, name: p.name, avatar: p.avatar, bot: p.bot, lvl: p.lvl, team: p.team }, look(p))), turn: m.turn, you: m.you, mode: m.mode || 'classic', tour: TPTour.clean(m.tour), animals: TPTeam.animals(m.an) }; drawRoom(); show('room'); return; }
        guestEvent(m);
      },
      close() {
        LOG.f('invité: lien coupé');
        if (mine !== netGen) return;
        if (!(role === 'guest' || (room && room.guest))) return;
        if (rcTries >= 40) { toast('Connexion perdue : touche ✕ pour quitter'); return; }
        if (rcTries === 0) toast('Connexion perdue… je me reconnecte'); rcBan(true);
        rcTries++; setTimeout(() => { if (mine === netGen) joinOnline(code, true); }, rcTries < 6 ? 1500 : 3500);
      },
      error(e) {
        LOG.f('invité: erreur ' + (e && e.type));
        if (mine !== netGen) return;
        joinAt = 0;
        if (retry && rcTries < 40) { rcTries++; setTimeout(() => { if (mine === netGen) joinOnline(code, true); }, rcTries < 6 ? 2000 : 3500); return; }
        toast('Partie introuvable : l\'hôte doit garder le jeu ouvert (sinon code ou réseau bloqué)');
      }
    });
    role = 'guest';
  }
  /* Deux téléphones avec des versions différentes : celui qui est en retard se recharge et revient dans le salon */
  function versionGap(code) {
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json()).then((j) => {
      let done = ''; try { done = sessionStorage.getItem('tp_vr') || ''; } catch (e) {}
      if (j.v !== VERSION && done !== j.v) { try { sessionStorage.setItem('tp_vr', j.v); } catch (e) {} location.replace(location.pathname + '?g=' + code); }
      else toast('L\'hôte a une autre version : il doit recharger la page');
    }).catch(() => {});
  }
  function rcBan(on) { try { const b = $('#rcb'); if (b) b.classList.toggle('hidden', !on); } catch (e) {} }
  let rcTries = 0, lastRx = Date.now(), lastCode = '', wl = null, hiddenAt = 0, joinAt = 0, lastBeat = Date.now();
  /* Écran verrouillé / appli en arrière-plan : on garde l'écran allumé pendant la partie et on se reconnecte tout de suite au retour */
  async function keepAwake(on) {
    try {
      on = on && PS('wake') !== false;
      if (on && 'wakeLock' in navigator && !document.hidden) { if (!wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } }
      else if (!on && wl) { await wl.release(); wl = null; }
    } catch (e) { wl = null; }
  }
  const inGame = () => !!G && !!$('#table') && !$('#table').classList.contains('hidden');
  const inLobby = () => !!(room && room.guest) && !!$('#room') && !$('#room').classList.contains('hidden');
  function revive(why) {
    if (!(role === 'guest' || (room && room.guest)) || !lastCode || !(inGame() || inLobby())) return;
    if (joinAt && Date.now() - joinAt < 24000) return; /* une connexion est déjà en cours : la laisser finir */
    toast('Reconnexion…'); rcBan(true); rcTries = 0; joinOnline(lastCode, true);
  }
  /* L'hôte revient après une mise en veille : personne n'est « muet » à cause de sa propre absence */
  function hostWake() { if (role !== 'host') return; Object.keys(conns).forEach((k) => { if (conns[k].__rx) conns[k].__rx = Date.now(); }); if (net && net.wake) net.wake(); }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    keepAwake(inGame());
    hostWake();
    if (role === 'guest' && (inGame() || inLobby()) && (Date.now() - hiddenAt > 3000 || Date.now() - lastRx > 7000)) revive('retour');
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted && role === 'guest') revive('pageshow'); });
  window.addEventListener('online', () => { if (role === 'guest') revive('online'); });
  setInterval(() => { keepAwake(inGame()); if (role === 'guest' && (inGame() || inLobby()) && !document.hidden && Date.now() - lastRx > 13000) { lastRx = Date.now(); revive('silence'); } }, 4000);
  setInterval(() => { try { if (Date.now() - lastBeat > 9000) hostWake(); lastBeat = Date.now(); if (role === 'host') Object.keys(conns).forEach((k) => { try { const cc = conns[k]; if (G && G.phase !== 'idle' && G.phase !== 'over' && cc.__rx && Date.now() - cc.__rx > 16000) { LOG.f('hôte: ' + k + ' muet depuis 16 s'); hostClose(cc); try { cc.close(); } catch (e) {} return; } cc.send({ t: 'p' }); } catch (e) {} }); else if (role === 'guest' && net) net.send({ t: 'p' }); } catch (e) {} }, 5000);

  /* Avant l'animation : on montre les 3 cartes du trio, zoomées, avec leur origine (2,8 s) */
  let stageT = 0;
  function trioStage(d, who, then) {
    const st = $('#stage'); const parts = d.parts || [];
    if (!st || !parts.length) { then(); return; }
    const nameOf = (pid) => { if (pid === 'me') return 'toi'; const p = G && G.player && G.player(pid); return p ? p.name : '?'; };
    const cards = parts.map((pt, i) => {
      const c = CH[pt.num - 1];
      const lab = pt.from === 'center' ? 'Centre de la table' : pt.from === 'own' ? (d.pid === 'me' ? 'Ta main' : 'Sa main') : pt.pid === 'me' ? 'Ta main' + (pt.side ? (pt.side === 'lo' ? ' · la plus petite' : ' · la plus grande') : '') : 'Main de ' + nameOf(pt.pid) + (pt.side ? (pt.side === 'lo' ? ' · la plus petite' : ' · la plus grande') : '');
      return '<div class="sg-i" style="animation-delay:' + (.25 + i * .22) + 's"><div class="card up" data-num="' + pt.num + '" style="--w:' + Math.min(104, Math.floor((innerWidth - 60) / 3)) + 'px"><div class="inner"><div class="face cback"><i></i></div><div class="face front" style="--a:' + c.a + ';--b:' + c.b + '">' + window.artSvg(pt.num) + '<b class="num">' + pt.num + '</b><em translate="no">' + c.name + '</em></div></div></div><small>' + esc(lab) + '</small></div>';
    }).join('');
    /* v57 : celui qui fait le trio est affiché en très grand */
    const mineT = d.pid === 'me', gp = G && G.player && G.player(d.pid), avn = mineT ? profile.av : ((gp && gp.avatar) || 1);
    st.innerHTML = '<div class="sg-who' + (mineT ? ' mine' : '') + '">' + av(avn, 'playing' + frc(mineT ? myFr() : gp && gp.fr)) + '<b class="sg-name">' + wn(mineT ? myName() : who, mineT ? myFr() : gp && gp.fr) + '</b></div><div class="sg-t">' + (mineT ? 'Tu fais' : 'fait') + ' un trio de ' + d.num + ' !</div><div class="sg-r">' + cards + '</div>';
    st.classList.remove('hidden'); st.classList.add('on');
    clearTimeout(stageT); stageT = setTimeout(() => { st.classList.remove('on'); st.classList.add('hidden'); st.innerHTML = ''; then(); }, 2900);
  }
  const pips = (n) => '<i class="pips" title="' + n + ' trio(s)"><b class="' + (n > 0 ? 'on' : '') + '"></b><b class="' + (n > 1 ? 'on' : '') + '"></b><b class="' + (n > 2 ? 'on' : '') + '"></b></i>';
  const ow0 = () => 18;
  function put(card, layer, x, y, w, o) {
    let e = els.get(card.id);
    if (!e) {
      e = document.createElement('div');
      e.className = 'card'; e.dataset.id = card.id;
      e.innerHTML = '<div class="inner"><div class="face cback"><i></i></div><div class="face front"></div></div>';
      els.set(card.id, e);
    }
    if (card.num && e.dataset.num !== String(card.num)) {
      const c = CH[card.num - 1], f = e.querySelector('.front');
      f.style.setProperty('--a', c.a); f.style.setProperty('--b', c.b);
      f.innerHTML = window.artSvg(card.num) + '<b class="num">' + card.num + '</b><em translate="no">' + c.name + '</em>';
      e.dataset.num = card.num;
      const old = e.querySelector('.peek'); if (old) old.remove();
      e.insertAdjacentHTML('afterbegin', '<div class="peek" style="--e:\'' + PEEK[card.num - 1] + '\'">' + window.charSvg(card.num).replace('viewBox="0 16 200 280"', 'viewBox="22 12 156 156"') + '</div>');
    }
    if (e.parentNode !== layer) {
      if (dealing) {
        const sx = o.mine ? layer.clientWidth / 2 - w / 2 : layer.clientWidth / 2 - w / 2, sy = o.mine ? -layer.clientHeight * 1.6 : layer.clientHeight * 0.42;
        e.style.transitionDelay = '0s'; e.style.opacity = 0;
        e.style.transform = 'translate(' + sx + 'px,' + sy + 'px) ' + (o.mine ? 'perspective(500px) rotateX(10deg) ' : '') + 'rotate(' + ((dealN % 2 ? -1 : 1) * 260) + 'deg) scale(.3)';
        layer.appendChild(e); void e.offsetWidth;
        e.style.transitionDelay = (dealN++ * 0.07) + 's'; e.style.opacity = '';
      } else { e.style.transitionDelay = ''; layer.appendChild(e); }
    }
    e.style.setProperty('--w', w + 'px');
    const up = o.up || G.faceUp(card.id), wasUp = e.classList.contains('up');
    if (up !== wasUp && e.parentNode === layer && !dealing && !o.mine) { e.classList.remove('back-d'); if (!up) e.classList.add('back-d'); e.classList.add('flipping'); clearTimeout(e.__ft); e.__ft = setTimeout(() => e.classList.remove('flipping', 'back-d'), 850); }
    e.classList.toggle('up', up);
    e.classList.toggle('ash', G.ash === card.id);
    e.classList.toggle('shown', G.faceUp(card.id));
    e.classList.toggle('pick', pickMap.has(card.id) && !o.opp && !o.pan); e.classList.toggle('inpan', !!o.pan);
    const lift = G.faceUp(card.id);
    e.style.transform = 'translate(' + x + 'px,' + (y - (o.mine && lift ? 12 : 0) + (o.opp && lift ? 16 : 0) - (o.pan && lift ? 8 : 0) + (o.dy || 0)) + 'px) ' + (o.mine ? 'perspective(500px) rotateX(10deg) rotate(' + (o.rot || 0) + 'deg) ' : '') + 'scale(' + (lift && !o.mine ? (o.pan ? 1.12 : o.opp ? 1.5 : 1.3) : 1) + ')';
    e.style.zIndex = o.pan ? (lift ? 130 : 60 + o.z) : lift ? 20 : (o.z || 1);
    o.alive.add(card.id);
  }

  function render() {
    if (!G) return;
    const felt = $('#felt'), cl = $('#center'), hand = $('#hand'), seats = $('#seats');
    $('#table').classList.toggle('teamsg', !!G.teams); /* avant de mesurer le tapis : la jauge d'équipe le raccourcit */
    const fw = felt.clientWidth, fh = felt.clientHeight;
    const alive = new Set();
    pickMap.clear();
    G.legalMoves('me').forEach((m) => pickMap.set(G.cardAt(m).id, m));
    const cur = G.current();
    const n = G.players.length;
    const mi = G.players.findIndex((p) => p.id === 'me');
    const opp = []; for (let i = 1; i < n; i++) opp.push(G.players[(mi + i) % n]);
    const NO = opp.length, rowC = NO <= 3 ? [NO] : NO === 4 ? [2, 2] : [3, 2];
    const AS = rowC.length === 1 ? 64 : 54, pw = Math.min(fw / Math.max(...rowC), 150);
    const ow = Math.max(30, Math.min(pw * .34, 46)), oh = ow * 1.4, rowH = AS + 8 + oh + 12, zoneH = rowC.length * rowH + 16;
    const myTurn = cur.id === 'me' && G.phase === 'play', legal = myTurn ? G.legalMoves('me') : [];
    const can = (pid, pos) => legal.find((m) => m.type === 'hand' && m.pid === pid && m.pos === pos);
    if (sel && (!myTurn || !(can(sel, 'lo') || can(sel, 'hi')))) sel = null;
    let html = '', oi = 0;
    rowC.forEach((cnt, r) => {
      for (let q = 0; q < cnt; q++, oi++) {
        const p = opp[oi], cx = fw / 2 + (q - (cnt - 1) / 2) * pw, top = 22 + r * rowH, L = p.hand.length, act = cur.id === p.id;
        const tap = myTurn && !sel && (can(p.id, 'lo') || can(p.id, 'hi'));
        const step = L > 1 ? Math.min(ow * .52, (pw - 14 - ow) / (L - 1)) : 0, x0 = cx - (ow + step * (L - 1)) / 2, fy = top + AS + 8;
        if (!sel || sel === p.id) p.hand.forEach((c, k) => { if (sel === p.id) return; put(c, cl, x0 + k * step, fy, ow, { alive, z: 2 + k, opp: true }); });
        html += '<div class="seat' + (G.teams ? ' tm' : '') + (act ? ' active' : '') + (tap ? ' tappable' : '') + (sel && sel !== p.id ? ' dim' : '') + '" data-pid="' + p.id + '" style="' + (G.teams && TM[p.team] ? '--tc:' + TM[p.team].c + ';' : '') + 'left:' + cx + 'px;top:' + top + 'px;width:' + pw + 'px;animation-delay:' + (oi * 0.18) + 's">' +
          '<div class="sh" style="--as:' + AS + 'px">' + av(p.avatar, (act && G.phase === 'play' ? 'playing' : '') + frc(p.fr)) + '<div class="sn"><span>' + (G.teams && TM[p.team] ? TM[p.team].e + ' ' : '') + wn(room && room.adv ? p.name : p.name.split(' ').pop(), p.fr) + '</span><em>' + L + ' carte' + (L > 1 ? 's' : '') + '</em>' + pips(p.trios.length) + '</div></div>' + (tap ? '<b class="tapme">👆 Touche</b>' : '') + '</div>';
      }
    });
    // panneau du joueur choisi : son tas de cartes + boutons « la plus basse / la plus haute »
    if (sel) {
      const p = G.player(sel), L = p.hand.length, pwid = fw - 16, short = fh < 520;
      let ow2 = short ? 40 : 52, step2 = 0, ups = p.hand.filter((c) => G.faceUp(c.id)).length;
      for (const o2 of (short ? [40, 36, 32] : [52, 46, 40, 34])) { ow2 = o2; const dn = L - ups; step2 = dn > 1 ? Math.min(ow2 * .6, (pwid - 16 - ow2 - ups * ow2 * 1.08) / (dn - 1)) : 0; if (step2 >= 9 || dn <= 1) break; }
      const PH = 70 + ow2 * 1.4 + 14 + 40 + 10;
      let xx = 8 + (pwid - 16 - (ow2 + p.hand.reduce((s, c, k) => s + (k < L - 1 ? (G.faceUp(c.id) ? ow2 * 1.08 : step2) : 0), 0))) / 2 + 8;
      p.hand.forEach((c, k) => { put(c, cl, xx, 4 + 70 - 4, ow2, { alive, z: 40 + k, pan: true }); xx += G.faceUp(c.id) ? ow2 * 1.08 : step2; });
      const chips = G.revealed.map((r) => '<i class="rv" data-num="' + r.card.num + '" style="--a:' + CH[r.card.num - 1].a + ';--b:' + CH[r.card.num - 1].b + '">' + r.card.num + '</i>').join('');
      html += '<div class="pnl" style="left:8px;top:4px;width:' + pwid + 'px;height:' + PH + 'px"><div class="ph">' + av(p.avatar, 'playing') + '<div class="sn"><span>' + wn(room && room.adv ? p.name : p.name.split(' ').pop(), p.fr) + '</span><em>' + L + ' carte' + (L > 1 ? 's' : '') + ' · ' + pips(p.trios.length) + '</em></div>' + (chips ? '<div class="rvs"><small>Retournées</small>' + chips + '</div>' : '') + '<button class="px" type="button">✕</button></div>' +
        '<div class="pb"><button class="pbtn" type="button" data-pos="lo"' + (can(sel, 'lo') ? '' : ' disabled') + '>◀ La plus basse</button><button class="pbtn" type="button" data-pos="hi"' + (can(sel, 'hi') ? '' : ' disabled') + '>La plus haute ▶</button></div></div>';
    }
    // centre : cartes posées sur la table, bien au milieu de la zone libre
    const total = G.center.length, traces = !!(G.opts && G.opts.deal === 0) || !!(room && room.adv && room.adv.opts.deal === 0); let cols = traces ? 6 : Math.max(1, Math.ceil(total / 2)), rowsC = traces ? Math.max(1, Math.ceil(total / cols)) : total > cols ? 2 : 1;
    const zTop = 6 + zoneH + 14, zH = fh - zTop - 12, LAB = 30;
    const minCw = G.teams && fh < 460 ? 26 : 34, fitCw = (cl_, rw_) => Math.min(fw * 0.84 / cl_ - 6, (zH - LAB) / rw_ / 1.4 - 8, 62);
    /* beaucoup de cartes au milieu (ex. L'Alignement) : plus de rangées pour que tout tienne à l'écran */
    for (let r = rowsC; !traces && r <= 8 && cols * (Math.max(minCw, fitCw(cols, rowsC)) + 6) - 6 > fw - 8; r++) { rowsC = r; cols = Math.max(1, Math.ceil(total / r)); }
    const cw = Math.max(cols * (minCw + 6) - 6 > fw - 8 ? 22 : minCw, fitCw(cols, rowsC)), ch = cw * 1.4;
    const gx = cols * (cw + 6) - 6, gy = rowsC * (ch + 6) - 6, x0c = fw / 2 - gx / 2, y0c = zTop + LAB + Math.max(0, (zH - LAB - gy) / 2);
    html += '<div class="zlab" style="left:' + fw / 2 + 'px;top:' + (y0c - 28) + 'px">Cartes du milieu</div>';
    if (seats.dataset.h !== html) { seats.innerHTML = html; seats.dataset.h = html; }
    G.center.forEach((c, i) => {
      if (!c) return;
      put(c, cl, x0c + (i % cols) * (cw + 6), y0c + Math.floor(i / cols) * (ch + 6), cw, { alive, z: 1, ctr: true });
    });

    // ma main (visible pour moi)
    const me = G.player('me');
    const hw = hand.clientWidth, hh = hand.clientHeight;
    const w = Math.max(40, Math.min(hh / 1.4 - 8, 82));
    const k = me.hand.length;
    const step = k > 1 ? Math.min(w * 0.92, (hw - w - 10) / (k - 1)) : 0;
    const sx = (hw - (w + step * (k - 1))) / 2;
    me.hand.forEach((c, i) => { const m = i - (k - 1) / 2; put(c, hand, sx + i * step, hh - w * 1.4 - 4, w, { alive, up: true, mine: true, z: 3 + i, rot: m * 3.3, dy: Math.abs(m) * Math.abs(m) * 1.5 }); });

    els.forEach((e, id) => { if (!alive.has(id)) { els.delete(id); e.classList.add('gone'); setTimeout(() => e.remove(), 400); } });

    const mine = cur.id === 'me';
    { let ts = $('#tsc'); if (!ts) { ts = document.createElement('div'); ts.id = 'tsc'; $('#table').appendChild(ts); } if (G.teams && window.TPTeam) TPTeam.hud(G, ts, TM); else ts.className = 'hidden'; }
    const hud = $('#hud');
    hud.classList.toggle('mine', mine && G.phase === 'play');
    hud.textContent = G.phase === 'play' ? (mine ? 'À toi ! Carte ' + (G.revealed.length + 1) + ' / 3' : cur.name + ' joue… (' + G.revealed.length + '/3)') : '';
    if (room && room.adv && hud.textContent && room.adv.goal()) hud.textContent += ' · ' + room.adv.goal();
    $('#meinfo').classList.toggle('active', mine);
    const mh = av(profile.av, 'bk' + (mine && G.phase === 'play' ? ' playing' : '') + frc(myFr())) + '<span>' + (G.teams && TM[me.team] ? TM[me.team].e + ' ' : '') + wn(myName(), myFr()) + ' · ' + me.hand.length + ' cartes ' + pips(me.trios.length) + '' + '</span>';
    if ($('#meinfo').dataset.h !== mh) { $('#meinfo').innerHTML = mh; $('#meinfo').dataset.h = mh; }
  }

  document.addEventListener('click', (e) => {
    if (!G) return;
    const st = e.target.closest('.seat.tappable');
    if (st) { sel = st.dataset.pid; render(); return; }
    if (e.target.closest('.pnl .px')) { sel = null; render(); return; }
    const pb = e.target.closest('.pbtn');
    if (pb && sel && !pb.disabled) {
      const src = G.legalMoves('me').find((m) => m.type === 'hand' && m.pid === sel && m.pos === pb.dataset.pos);
      if (dealing) return;
      if (src && G.phase === 'play' && G.current().id === 'me') { if (role === 'guest') net.send({ t: 'act', src }); else G.reveal('me', src); }
      return;
    }
    const c = e.target.closest('.card.pick'); if (!c) return;
    const src = pickMap.get(c.dataset.id);
    if (dealing || !src || G.phase !== 'play' || G.current().id !== 'me') return;
    if (role === 'guest') net.send({ t: 'act', src }); else G.reveal('me', src);
  });

  /* Bots : 3 niveaux. Mémoire des cartes vues (facile = oublie beaucoup, difficile = n'oublie rien). */
  const botMem = new Map();
  const REMEMBER = { novice: .1, easy: .3, medium: .72, hard: 1, expert: 1 }, DELAY = { novice: 1500, easy: 1400, medium: 1100, hard: 800, expert: 750 };
  const lvOf = (id) => { const rp = room && room.players.find((x) => x.id === id); return (rp && rp.lvl) || 'medium'; };
  /* styles de jeu des bots de l'Aventure (window.TPBotSty : nom -> style) : vif, prudent, chanceux, éléphant */
  const styOf = (p) => (window.TPBotSty && p && window.TPBotSty[p.name]) || '';
  const STY_MEM = { vif: .85, prudent: 1.15, chanceux: .9, elephant: 10 }, STY_DELAY = { vif: .6, prudent: 1.25, chanceux: .9, elephant: 1.1 };
  function remember(d) {
    if (!G || !d || !d.card) return;
    G.players.forEach((p) => { if (!p.bot) return; if (Math.random() < Math.min(1, REMEMBER[lvOf(p.id)] * (STY_MEM[styOf(p)] || 1))) { let m = botMem.get(p.id); if (!m) botMem.set(p.id, m = new Map()); m.set(d.card.id, d.card.num); } });
  }
  function botMove(g, p) {
    const lv = lvOf(p.id), mem = botMem.get(p.id) || new Map(), mv = g.legalMoves(p.id);
    if (styOf(p) === 'chanceux' && mv.length && Math.random() < .12) return mv[Math.floor(Math.random() * mv.length)];
    if (lv === 'expert' && window.TPExpert) return TPExpert(g, p, mem, mv);
    const own = new Map(p.hand.map((c) => [c.id, c.num]));
    const numOf = (m) => { const c = g.cardAt(m); if (!c) return undefined; return own.has(c.id) ? c.num : mem.get(c.id); };
    const rnd = (a) => a[Math.floor(Math.random() * a.length)];
    const weak = lv === 'easy' || lv === 'novice';
    /* variantes de l'Aventure : valeurs à rechercher ou à éviter */
    const O = g.opts, bad = (m) => O.poison != null && numOf(m) === O.poison;
    const want = (n) => (O.line ? (g.owner[O.line.indexOf(n)] ? 0 : .5) : O.stairs ? ((p.floors || []).includes(Math.ceil(n / 4)) ? 0 : 3) : O.suite ? (g.camp(p).some((x) => x.trios.some((t) => Math.abs(t - n) === 1)) ? 1.5 : 0) : O.goal ? (O.goal.includes(n) ? 1.5 : 0) : 0);
    if (!g.revealed.length) {
      if (weak) { const ok = O.poison != null && Math.random() < .7 ? mv.filter((m) => !bad(m)) : mv; return rnd(ok.length ? ok : mv); }
      const cnt = {}; const ids = new Set(); own.forEach((n, id) => { ids.add(id); cnt[n] = (cnt[n] || 0) + 1; }); mem.forEach((n, id) => { if (!ids.has(id)) cnt[n] = (cnt[n] || 0) + 1; });
      let best = null, bc = 0;
      let bw = 0;
      mv.forEach((m) => { const n = numOf(m); if (n === undefined || n === O.poison) return; const w = (cnt[n] || 0) + (O.line || O.stairs || O.suite ? want(n) : 0); if (w > bw) { bw = w; bc = cnt[n] || 0; best = m; } });
      if (best && bc >= 2) return best;
      const unk = mv.filter((m) => numOf(m) === undefined);
      return rnd(unk.length ? unk : mv);
    }
    const t = g.revealed[g.revealed.length - 1].card.num;
    const hit = t === O.poison && !weak ? [] : mv.filter((m) => numOf(m) === t);
    if (hit.length && (!weak || Math.random() < (lv === 'novice' ? .45 : .6))) return rnd(hit);
    if (weak) return rnd(mv);
    const unk = mv.filter((m) => numOf(m) === undefined);
    if (t === O.poison) { const no = mv.filter((m) => numOf(m) !== t); if (no.length) return rnd(no); }
    return rnd(unk.length ? unk : mv);
  }
  function botStep() {
    clearTimeout(botTimer);
    if (dealing) { botTimer = setTimeout(botStep, 300); return; }
    if (!G || role === 'guest' || G.phase !== 'play') return;
    const g = G, p = g.current();
    if (!p.bot) return;
    botTimer = setTimeout(() => {
      if (G !== g || g.phase !== 'play' || g.current() !== p) return;
      const mv = g.legalMoves(p.id);
      if (!mv.length) return;
      g.reveal(p.id, botMove(g, p) || mv[0]);
      if (G === g && g.phase === 'play' && g.current() === p) botStep();
    }, Math.round((DELAY[lvOf(p.id)] || 1100) * (STY_DELAY[styOf(p)] || 1)));
  }

  function confetti() {
    const cols = ['#e879f9', '#a78bfa', '#38bdf8', '#fde68a', '#f472b6'];
    for (let i = 0; i < (PS('eco') ? 0 : 40); i++) {
      const d = document.createElement('i'); d.className = 'confetti';
      d.style.left = Math.random() * 100 + '%'; d.style.background = cols[i % 5];
      d.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px'); d.style.setProperty('--r', (Math.random() * 720) + 'deg');
      d.style.animationDelay = Math.random() * 0.8 + 's';
      document.body.appendChild(d); setTimeout(() => d.remove(), 3000);
    }
  }
  function endScreen(p, fresh) {
    fresh = fresh || [];
    const tw = G && G.teams && G.teamWin != null ? G.teamWin : null;
    const win = tw != null ? G.player('me').team === tw : p.id === 'me';
    const avn = win ? profile.av : (p.avatar || 1), c = ALL[avn - 1] || CH[0];
    const allT = tw != null ? [].concat.apply([], G.players.filter((x) => x.team === tw).map((x) => x.trios || [])) : (p.trios || []);
    const trios = allT.map((t, i) => '<i style="background:' + CH[t - 1].a + ';animation-delay:' + (1.6 + i * .18) + 's">' + t + '</i>').join('');
    const isW = (x) => (tw != null ? x.team === tw : x.id === p.id), ranked = G.players.slice().sort((x, y) => (isW(y) - isW(x)) || (y.trios || []).length - (x.trios || []).length || x.hand.length - y.hand.length);
    const rank = (x, i) => (tw != null ? (isW(x) ? 1 : 2) : i + 1), nm = (x) => (x.id === 'me' ? (window.TPCos && TPCos.writeOf(myFr()) ? wn(profile.name, myFr()) : 'Toi') : wn(x.name, x.fr)), face = (x) => av(x.id === 'me' ? profile.av : (x.avatar || 1), frc(x.id === 'me' ? myFr() : x.fr));
    const tour = p.tour || null, podHtml = !window.TPEnd ? '' : tw != null ? TPEnd.teamWin(TPTeam.NAMES[tw], ranked.filter(isW), nm, face) : TPEnd.podium(ranked, rank, nm, face), teamChest = window.TPTr && window.TPEnd ? chestN : 0;
    const look2 = (window.TPVic && TPVic.style && TPVic.style(curTheme())) || { crown: '👑', title: 'VICTOIRE', line: '' };
    const tr = (x) => (window.TPI18n ? TPI18n.t(x) : x); const title = tr(look2.title) + (win ? (window.TPI18n && TPI18n.lang === 'en' ? '!' : ' !') : '');
    $('#end').innerHTML = '<div class="victory v2" data-vth="' + curTheme() + '" style="--a:' + c.a + ';--b:' + c.b + '"><canvas class="vbg"></canvas><div class="vshade"></div>' +
      '<div class="vcrown">' + look2.crown + '</div>' +
      '<div class="vtitle' + (title.length > 11 ? ' long' : '') + '" aria-label="' + title + '">' + title.split(' ').map((w, wi) => '<span class="vw">' + Array.from(w).map((l, i) => '<b style="animation-delay:' + (.5 + (wi * 6 + i) * .06) + 's">' + l + '</b>').join('') + '</span>').join(' ') + '</div>' + (look2.line ? '<p class="vline">' + look2.line + '</p>' : '') +
      '<div class="vname">' + (tw != null ? (win ? 'Bravo, ton équipe ' + TM[tw].e + ' a gagné !' : 'L\'équipe ' + TM[tw].e + ' ' + TM[tw].n + ' remporte la partie') : (win ? (window.TPCos && TPCos.writeOf(myFr()) ? 'Bravo ' + wn(profile.name, myFr()) + ' !' : 'Bravo, c\'est toi !') : wn(p.name, p.fr) + ' remporte la partie')) + '</div>' +
      '<p class="vsub">' + (allT.includes(7) ? 'Trio de 7 : victoire immédiate !' : (tw != null ? '3 trios pour l\'équipe' : '3 trios réussis')) + '</p>' + TPTour.html(tour) + '<div class="vtrios">' + trios + '</div>' + podHtml + (window.TPEnd ? TPEnd.chest(teamChest) + (window.TPTr && G.players.filter((x) => !x.bot).length >= 2 ? TPEnd.progress(TPTr.get().cur, TPTr.get().wins) : '') : '') + (tw != null && window.TPTeam ? TPTeam.endHtml(teamRes) : '') +
      (function () { try {
        const dur = gameT0 ? Math.round((Date.now() - gameT0) / 1000) : 0;
        const lg = window.TPTr && TPTr.lastGain && TPTr.lastGain();
        return (lg ? '<p class="pxp">+' + lg.xp + ' XP' + (lg.pts ? ' · +' + lg.pts + ' pts de saison' : '') + (lg.tk ? ' · +' + lg.tk + ' 🪙' : '') + (lg.humans < 2 ? '<small>Avec 2 vraies personnes, tu gagnes plus.</small>' : '') + '</p>' : '') + (window.TPEnd && tw == null ? TPEnd.titles(ranked, nm) : '') + (tw == null && ranked.length > 3 ? '<div class="vrank">' + ranked.slice(3).map((x, i) => '<div class="vr' + (x.id === 'me' ? ' mine' : '') + '" style="animation-delay:' + (1.8 + i * .12) + 's"><span class="vm">' + rank(x, i + 3) + '</span><span class="va">' + face(x) + '</span><b' + (x.id === 'me' ? '' : ' translate="no"') + '>' + nm(x) + '</b><em>' + (x.trios || []).length + ' trio' + ((x.trios || []).length > 1 ? 's' : '') + ' · ' + x.hand.length + ' carte' + (x.hand.length > 1 ? 's' : '') + '</em></div>').join('') + '</div>' : '') +
          (dur ? '<p class="vstat">⏱ Partie de ' + Math.floor(dur / 60) + ' min ' + (dur % 60) + ' s · ' + G.players.length + ' joueurs</p>' : '');
      } catch (e) { LOG.f('fin ' + e.message); return ''; } })() +
      (fresh.length ? '<div class="vtro">' + fresh.slice(0, 2).map((t) => '<span>' + TPTr.tiers[t.tier][1] + ' Trophée : <b>' + t.name + '</b></span>').join('') + (fresh.length > 2 ? '<span>🏅 +' + (fresh.length - 2) + ' autres trophées (menu 🏅)</span>' : '') + '</div>' : '') +
      '<div class="vbtn">' + (role === 'guest' ? '<p class="vsub">' + (tour && !tour.over ? 'L\'hôte lance la manche suivante.' : 'L\'hôte peut relancer une partie.') + '</p>' : '<button id="e-again" class="big neon" type="button">' + (!tour ? 'Rejouer' : tour.over ? 'Nouveau tournoi' : 'Manche suivante') + '</button>') + '<button id="e-home" class="big ghost" type="button">Accueil</button></div></div>';
    $('#end').classList.remove('hidden');
    if (window.TPEnd) TPEnd.wire($('#end'), () => { vib([40, 40, 120], 'win'); if (window.TPMusic) TPMusic.sfx('match'); confetti(); });
    if (window.TPVic) { try { if (stopBg) stopBg(); stopBg = TPVic.run($('#end .vbg'), curTheme()); } catch (e) {} }
    if ($('#e-again')) $('#e-again').onclick = () => { if (stopBg) { stopBg(); stopBg = null; } $('#end').classList.add('hidden'); startGame(true); };
    $('#e-home').onclick = () => { stopGame(); show('home'); };
  }

  let verToast = '';
  function checkVersion() {
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json()).then((j) => {
      if (j.v === VERSION || G || net) return;
      /* jamais de rechargement pendant l'Aventure, un mini-défi, une scène ou une fenêtre : seulement depuis le menu */
      const home = document.querySelector('#home'), onHome = !!home && !home.classList.contains('hidden') && !document.querySelector('#av-modal, .av-story, .av-intro, .av-mini');
      if (onHome && !(window.TPAdventure && TPAdventure.busy && TPAdventure.busy())) { location.reload(); return; }
      if (verToast !== j.v) { verToast = j.v; toast('Nouvelle version prête : elle se chargera au retour au menu'); }
    }).catch(() => {});
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkVersion(); });
  setInterval(checkVersion, 60000); checkVersion();
  (function resume() {
    if (new URLSearchParams(location.search).get('g')) return;
    const h = ssGet('tp_host'), g = ssGet('tp_sess');
    if (h && Date.now() - h.ts < 20 * 60 * 1000 && profile && window.Game && window.Game.restore) { try { resumeHost(h); return; } catch (e) { ssSet('tp_host', null); } }
    if (g && Date.now() - g.ts < 20 * 60 * 1000 && profile) { toast('Je te remets dans la partie…'); joinOnline(g.code, true); }
  })();
  /* Fluidité : si le téléphone rame, on allège tout seul les effets (ombres, flous, particules). */
  (function perf() {
    let n = 0, t0 = 0, left = 3;
    const R = document.documentElement;
    const f = (t) => { if (document.hidden) { n = 0; t0 = 0; requestAnimationFrame(f); return; } if (!t0) t0 = t; n++; if (t - t0 > 2500) { const fps = n / ((t - t0) / 1000); if (fps < 42) R.classList.add('lite', 'slow'); if (--left > 0) { n = 0; t0 = t; } else return; } requestAnimationFrame(f); };
    setTimeout(() => requestAnimationFrame(f), 4000);
  })();
  const vf = document.querySelector('.foot'); if (vf) vf.textContent += ' · v' + VERSION;
  window.addEventListener('resize', () => render());
  if (profile) drawChip(); else { profile = { name: '', av: 13 }; openProfile(); profile = null; }
  const q = new URLSearchParams(location.search).get('g');
  if (q) {
    $('#join-code').value = q.toUpperCase();
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    if (profile) setTimeout(() => joinOnline(q), 400); else pendingJoin = q;
  }
  if (!profile) { /* profil demandé à l'ouverture */ }
  window.TPApp = {
    ready() { if (!profile) { openProfile(); return false; } return true; },
    show, theme(t) { setTheme(t, true); }, av: (n) => av(n), myAv: () => av(profile.av, frc(myFr())), myAvNum: () => profile.av, avWith: (cls) => av(profile.av, cls),
    card(n, w) { const c = CH[n - 1]; return '<div class="card up" style="--w:' + w + 'px"><div class="inner"><div class="face cback"><i></i></div><div class="face front" style="--a:' + c.a + ';--b:' + c.b + '">' + window.artSvg(n) + '<b class="num">' + n + '</b><em translate="no">' + c.name + '</em></div></div></div>'; },
    back: (w) => '<div class="card" style="--w:' + w + 'px"><div class="inner"><div class="face cback"><i></i></div><div class="face front"></div></div></div>',
    go() { if (G && G.phase === 'play') { render(); botStep(); } },
    start(cfg) { stopGame(); room = { code: '', online: false, players: cfg.players, adv: cfg, mode: cfg.teams ? 'teams' : 'classic' }; startGame(true); },
    stop() { if (G) { G.disarm(); G.phase = 'over'; } stopGame(); room = null; }
  };
  window.TP = { get room() { return room; }, get G() { return G; }, get net() { return net; }, render };
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
