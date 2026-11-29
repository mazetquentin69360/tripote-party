/* Tripote Party – interface. Étape 1 : profil, salon, table, bots. (Jeu en ligne : étape suivante.) */
(function () {
  const VERSION = '55';
  const $ = (s) => document.querySelector(s);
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
  const av = (n, x) => { const c = ALL[n - 1] || CH[0]; if (!ALL[n - 1]) n = 1; x = x || ''; return '<span class="av fig ' + x + '" style="--a:' + c.a + ';--b:' + c.b + ';--hair:' + (n > 12 ? c.hair : HAIR[n - 1]) + '"><i class="pl"></i>' + (n > 12 ? c.svg : window.charSvg(n)).replace('viewBox="0 16 200 280"', 'viewBox="22 12 156 156"') + (x.indexOf('bk') >= 0 ? '<i class="nape"></i>' : '') + '<i class="arm"></i></span>'; };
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
  function show(id) { try { LOG.f('écran ' + id + (G ? ' (partie ' + G.phase + ')' : '')); } catch (e) {} if (id === 'home' && window.TPsetTheme && (document.documentElement.dataset.theme || 'neon') !== (function () { try { return localStorage.getItem('tp_theme') || 'neon'; } catch (e) { return 'neon'; } })()) window.TPsetTheme(function () { try { return localStorage.getItem('tp_theme') || 'neon'; } catch (e) { return 'neon'; } }(), true); document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('hidden', s.id !== id)); if (window.TPMusic) TPMusic.set(id === 'table' ? 'game' : 'menu', curTheme()); }

  /* ---------- Profil ---------- */
  function drawChip() {
    $('#chip').innerHTML = av(profile.av) + '<span><em>' + esc(profile.name) + '</em><small>Modifier mon profil</small></span>';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  let selAv = 1;
  let pendingJoin = '';
  function openProfile() {
    $('#pf-name').value = profile ? profile.name : '';
    selAv = profile && ALL[profile.av - 1] ? profile.av : 13;
    $('#pf-avatars').innerHTML = (XCH.length ? XCH : CH).map((c) => '<button type="button" data-av="' + c.n + '" class="' + (c.n === selAv ? 'sel' : '') + '">' + av(c.n) + c.name + '</button>').join('');
    $('#profile').classList.remove('hidden');
  }
  $('#pf-avatars').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    selAv = +b.dataset.av;
    document.querySelectorAll('#pf-avatars button').forEach((x) => x.classList.toggle('sel', x === b));
  });
  $('#pf-ok').onclick = () => {
    const name = $('#pf-name').value.trim();
    if (!name) { toast('Choisis un nom'); return; }
    profile = { name, av: selAv };
    saveProfile(); drawChip();
    $('#profile').classList.add('hidden');
    if (pendingJoin) { const c = pendingJoin; pendingJoin = ''; joinOnline(c); }
  };
  $('#chip').onclick = openProfile;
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
  /* v38 : grands décors (themes2.js) + bonbons / œufs en plus */
  if (window.TPSCENES) {
    Object.keys(window.TPSCENES).forEach((k) => { try { SCN[k] = (window.TPBACK && window.TPBACK[k] ? window.TPBACK[k]() : '') + window.TPSCENES[k]() + (window.TPFRONT && window.TPFRONT[k] ? window.TPFRONT[k]() : '') + SCN[k]; } catch (e) { console.log(e); } });
    SCN.haunt += rep(9, (i) => fl('cdy', ['🍬', '🍭', '🍫', '🍬', '🍭', '🍫', '🧁', '🍬', '🍭'][i], 'left:' + (6 + i * 10.5) + '%;top:-6%;animation-delay:' + (-i * 1.7) + 's;animation-duration:' + (9 + (i % 4) * 2) + 's;font-size:' + (20 + (i % 3) * 6) + 'px')) + '<span class="pk2" style="left:20%;bottom:5%">🍬</span><span class="pk2 p2" style="right:22%;bottom:5%">🍭</span>';
    SCN.easter += rep(8, (i) => fl('cdy', ['🥚', '🐣', '🌷', '🥚', '🐇', '🥚', '🌸', '🐥'][i], 'left:' + (5 + i * 12) + '%;top:-6%;animation-delay:' + (-i * 2) + 's;animation-duration:' + (11 + (i % 3) * 2) + 's;font-size:' + (20 + (i % 3) * 6) + 'px'));
    SCN.xmas += rep(7, (i) => fl('cdy', ['🔔', '🎁', '⭐', '🍪', '🧦', '🎄', '❄️'][i], 'left:' + (8 + i * 13) + '%;top:-6%;animation-delay:' + (-i * 2.2) + 's;animation-duration:' + (12 + (i % 3) * 2) + 's;font-size:' + (18 + (i % 3) * 5) + 'px'));
  }
  const THN = { neon: ['🟣', 'Néon'], haunt: ['🎃', 'Maison hantée'], xmas: ['🎄', 'Noël'], easter: ['🐣', 'Pâques'], love: ['💘', 'Saint-Valentin'], beach: ['🏖️', 'Plage'], ski: ['⛷️', 'Ski'], hell: ['🔥', 'Les Enfers'], jungle: ['🐒', 'Jungle'], space: ['🚀', 'Espace'], pirates: ['🏴‍☠️', 'Pirates'], cyber: ['🤖', 'Cyberpunk'], west: ['🤠', 'Far West'], castle: ['🏰', 'Moyen-Âge'] };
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
    sc.querySelectorAll('.fl,.sn2:not(.tree)').forEach((n) => s2.appendChild(n));
    document.querySelectorAll('.ths button').forEach((b) => b.classList.toggle('on', b.dataset.th === t));
    { const h = $('#home'); if (h) { let d = document.getElementById('mdeco'); if (!d) { d = document.createElement('div'); d.id = 'mdeco'; h.insertBefore(d, h.firstChild); } const E = { neon: '', haunt: '🎃👻🦇🍬🕷️🎃🦇👻', xmas: '❄️🎄⭐❄️🎁❄️⛄❄️', easter: '🥚🐣🌷🥚🐰🌸🥚🐣', love: '💘💖💕💗💘💞💖💕', beach: '🌴☀️🐚🏖️🌊🦀🌴🐚', ski: '❄️⛷️🏔️❄️🎿❄️⛷️❄️', hell: '🔥🌋😈🔥💀🔥👹🔥', jungle: '🍃🦜🌴🍃🐒🦋🍃🌺', space: '⭐🚀🪐✨🛸☄️⭐🌙', pirates: '⚓🏴‍☠️💰🦜⚓🗝️🌊💎', cyber: '⚡🤖💾🔮👾⚡💿🛸', west: '🌵🤠🐎⭐🌵🦅🪙🌵', castle: '🏰⚔️🐉👑🛡️🗡️🏹🔥' }[t] || ''; d.innerHTML = (window.TPHOME && window.TPHOME[t] || '') + Array.from(E).slice(0, window.TPHOME && window.TPHOME[t] ? 4 : 8).map((c, i) => '<i style="left:' + ((i * 13 + 6) % 92) + '%;animation-delay:' + (-i * 1.7) + 's;animation-duration:' + (9 + (i % 4) * 2) + 's">' + c + '</i>').join(''); } }
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = { haunt: '#0a0612', xmas: '#0b1a3a', easter: '#a7f3d0', love: '#3b0a24', beach: '#38bdf8', ski: '#1e1b4b', hell: '#1a0303', jungle: '#052e16', space: '#050816', pirates: '#082f49', cyber: '#0b0220', west: '#c2410c', castle: '#1e1b4b' }[t] || '#0b0618'; const tn = document.getElementById('thname'); if (tn) tn.textContent = THN[t][1];
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('.ths [data-th]'); if (!b) return; if (room && room.online && room.guest) return; const inRoom = room && room.online && !room.guest && !$('#room').classList.contains('hidden'); setTheme(b.dataset.th, inRoom); if (inRoom) { room.theme = b.dataset.th; broadcastRoom(); } });
  window.TPsetTheme = setTheme;
  { let t0 = 'neon'; try { t0 = localStorage.getItem('tp_theme') || 'neon'; } catch (e) {} setTheme(t0); }
  showStats();
  $('#btn-help').onclick = () => { if (window.TPTuto) TPTuto.open(); else $('#help').classList.remove('hidden'); };
  if ($('#btn-troph')) { $('#btn-troph').onclick = () => { drawTroph(); $('#troph').classList.remove('hidden'); }; $('#troph-ok').onclick = () => $('#troph').classList.add('hidden'); }
  $('#btn-set').onclick = () => $('#settings').classList.remove('hidden');
  $('#btn-roomset').onclick = () => $('#roomset').classList.remove('hidden');
  $('#roomset-ok').onclick = () => $('#roomset').classList.add('hidden');
  $('#roomset').addEventListener('click', (e) => { if (e.target.id === 'roomset') e.target.classList.add('hidden'); });
  $('#set-ok').onclick = () => $('#settings').classList.add('hidden');
  $('#settings').addEventListener('click', (e) => { if (e.target.id === 'settings') e.target.classList.add('hidden'); });
  $('#help-ok').onclick = () => $('#help').classList.add('hidden');
  const bugReport = () => { const t = LOG.text(); const box = $('#bug-txt'); box.value = t; box.classList.remove('hidden'); box.select(); try { navigator.clipboard.writeText(t).then(() => toast('Rapport copié : colle-le dans la discussion')).catch(() => toast('Sélectionne le texte et copie-le')); } catch (e) { toast('Sélectionne le texte et copie-le'); } };
  $('#btn-bug').onclick = bugReport; if ($('#btn-bug2')) $('#btn-bug2').onclick = () => { $('#help').classList.remove('hidden'); bugReport(); };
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
  const nTeams = (n) => Math.max(2, Math.min(3, Math.floor(n / 2)));
  function autoTeams() { const T = nTeams(room.players.length); room.players.forEach((p, i) => { p.team = i % T; }); }
  function teamsOk() { if (room.mode !== 'teams') return true; const n = room.players.length; if (n !== 4 && n !== 6) return false; const T = n / 2, c = new Array(T).fill(0); room.players.forEach((p) => { if (p.team >= 0 && p.team < T) c[p.team]++; }); return c.every((x) => x === 2); }
  function newRoom() {
    room = { mode: 'classic', code: mkCode(), theme: (document.documentElement.dataset.theme || 'neon'), players: [{ id: 'me', name: profile.name, avatar: profile.av, bot: false }] };
  }
  const LVN = { easy: 'Facile', medium: 'Moyen', hard: 'Difficile' }, LVS = ['easy', 'medium', 'hard'];
  let botLevel = 'medium'; try { const v = localStorage.getItem('tp_lv'); if (LVN[v]) botLevel = v; } catch (e) {}
  function lvUi() { const lt = document.getElementById('lvtag'); if (lt) lt.textContent = '· ' + LVN[botLevel]; document.querySelectorAll('.lvs').forEach((box) => { box.innerHTML = LVS.map((k) => '<button type="button" data-lv="' + k + '" class="' + (k === botLevel ? 'on' : '') + '">' + LVN[k] + '</button>').join(''); }); }
  document.addEventListener('click', (e) => { const b = e.target.closest('.lvs [data-lv]'); if (!b) return; botLevel = b.dataset.lv; try { localStorage.setItem('tp_lv', botLevel); } catch (x) {} lvUi(); });
  lvUi();
  function addBot() {
    if (room.players.length >= 6) { toast('6 joueurs maximum'); return; }
    const used = new Set(room.players.map((p) => p.avatar));
    const free = CH.filter((c) => !used.has(c.n));
    const c = free[Math.floor(Math.random() * free.length)];
    room.players.push({ id: 'bot' + c.n, name: c.name, avatar: c.n, bot: true, lvl: botLevel });
  }
  function drawRoom() {
    $('#room-code').textContent = room.code;
    const g = !!room.guest;
    $('#room-players').innerHTML = room.players.map((p, i) =>
      '<li>' + av(p.avatar) + '<span>' + esc(p.name) + '</span>' + (room.mode === 'teams' && TM[p.team] ? '<button class="tmb" style="--c:' + TM[p.team].c + '" data-tm="' + i + '" type="button"' + (g ? ' disabled' : '') + '>' + TM[p.team].e + ' ' + TM[p.team].n + '</button>' : '') + (p.bot && !g ? '<button class="lvb" data-lvi="' + i + '" type="button">' + LVN[p.lvl || 'medium'] + '</button><button data-rm="' + i + '" type="button">Retirer</button>' : (i === (g ? room.you : 0) ? '<small>toi</small>' : (p.bot ? '<small>bot ' + (LVN[p.lvl || 'medium'] || '').toLowerCase() + '</small>' : ''))) + '</li>').join('');
    const n = room.players.length; $('#lvs-room').classList.toggle('hidden', g);
    { const rm = $('#room-mode'); if (rm) { rm.classList.toggle('hidden', g && false); rm.querySelectorAll('[data-mode]').forEach((b) => { b.classList.toggle('on', b.dataset.mode === (room.mode || 'classic')); b.disabled = g; }); } }
    ['#btn-addbot', '#btn-start', '#btn-copy', '#btn-roomset'].forEach((q) => $(q).classList.toggle('hidden', g && q !== '#btn-copy' ? true : (g && q === '#btn-copy')));
    { const rt = $('#room-th'); if (rt) rt.classList.toggle('hidden', g); } $('#room-note').textContent = g ? 'En attente de l\'hôte… (' + n + '/6)' : (room.mode === 'teams' ? (teamsOk() ? '👥 Équipes prêtes (' + n + '/6)' : 'Équipes : 4 ou 6 joueurs, 2 par équipe (' + n + '/6) — touche une équipe pour changer') : (n < 3 ? 'Il faut au moins 3 joueurs (' + n + '/6)' : n + '/6 joueurs'));
    $('#btn-start').style.opacity = (room.mode === 'teams' ? !teamsOk() : n < 3) ? .4 : 1;
    try { const th = THN[room.theme || curTheme()] || THN.neon, nb = room.players.filter((p) => p.bot).length; $('#room-info').textContent = 'Table : ' + th[0] + ' ' + th[1] + ' · ' + (room.mode === 'teams' ? '👥 Équipes' : 'Classique') + ' · ' + (n - nb) + ' joueur' + (n - nb > 1 ? 's' : '') + (nb ? ' + ' + nb + ' bot' + (nb > 1 ? 's' : '') + ' (' + LVN[botLevel] + ')' : ''); $('#invrow').classList.toggle('hidden', !room.online); if (!room.online) $('#qrbox').classList.add('hidden'); } catch (e) {}
  }
  $('#room-players').addEventListener('click', (e) => {
    const lb = e.target.closest('[data-lvi]'); if (lb) { const p = room.players[+lb.dataset.lvi]; if (p) { p.lvl = LVS[(LVS.indexOf(p.lvl || 'medium') + 1) % 3]; drawRoom(); broadcastRoom(); } return; }
    const tb = e.target.closest('[data-tm]'); if (tb) { if (room.guest) return; const p = room.players[+tb.dataset.tm]; if (p) { const T = room.players.length / 2 >= 3 ? 3 : 2; p.team = ((p.team || 0) + 1) % Math.max(2, Math.min(3, Math.round(room.players.length / 2))); drawRoom(); broadcastRoom(); } return; }
    const b = e.target.closest('[data-rm]'); if (!b) return;
    room.players.splice(+b.dataset.rm, 1); if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom();
  });
  $('#btn-create').onclick = () => { if (!window.Peer && !window.TP_LOOP) { toast('Réseau indisponible'); return; } createOnline(); toast('Création du salon…'); };
  $('#btn-bots').onclick = () => { newRoom(); room.online = false; addBot(); addBot(); addBot(); startGame(); };
  $('#btn-addbot').onclick = () => { addBot(); if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom(); };
  $('#btn-join').onclick = () => joinOnline($('#join-code').value);
  $('#btn-copy').onclick = () => {
    const link = location.href.split('?')[0] + '?g=' + room.code;
    if (navigator.share) { navigator.share({ title: 'Tripote Party', text: 'Rejoins ma partie de Tripote Party !', url: link }).catch(() => {}); return; }
    try { navigator.clipboard.writeText(link); } catch (e) {}
    toast('Lien copié : envoie-le à tes potes');
  };
  const inviteLink = () => location.href.split('?')[0] + '?g=' + room.code;
  $('#btn-wa').onclick = () => { const txt = 'Rejoins ma partie de Tripote Party ! Code : ' + room.code + ' ' + inviteLink(); try { window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener'); } catch (e) { toast('Copie le lien et envoie-le'); } };
  $('#btn-qr').onclick = () => {
    const bx = $('#qrbox'); if (!bx.classList.contains('hidden')) { bx.classList.add('hidden'); return; }
    try { const q = qrcode(0, 'M'); q.addData(inviteLink()); q.make(); bx.innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }) + '<small>Scanne avec l\'appareil photo</small>'; bx.classList.remove('hidden'); } catch (e) { toast('QR code indisponible'); }
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('#room-mode [data-mode]'); if (!b || !room || room.guest) return; room.mode = b.dataset.mode; if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom(); });
  $('#btn-start').onclick = () => { if (room.mode === 'teams') { if (!teamsOk()) { toast('Équipes : 4 ou 6 joueurs, 2 par équipe'); return; } } else if (room.players.length < 3) { toast('Il faut 3 joueurs minimum'); return; } startGame(); };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { stopGame(); show(b.dataset.go); } });
  let quitT = 0;
  /* v55 : bouton Quitter toujours au-dessus de tout (même pendant l'écran trio et les grosses animations) */
  const quitTap = () => { const qs = [$('#btn-quit'), $('#qg')].filter(Boolean); if (qs[0].classList.contains('arm')) { clearTimeout(quitT); qs.forEach((q) => { q.classList.remove('arm'); q.textContent = '✕'; }); stopGame(); show('home'); return; } qs.forEach((q) => { q.classList.add('arm'); q.textContent = 'Quitter ?'; }); clearTimeout(quitT); quitT = setTimeout(() => { qs.forEach((q) => { q.classList.remove('arm'); q.textContent = '✕'; }); }, 3000); };
  $('#btn-quit').onclick = quitTap;
  { const g = document.createElement('button'); g.id = 'qg'; g.type = 'button'; g.className = 'quit qg hidden'; g.textContent = '✕'; g.setAttribute('aria-label', 'Quitter'); g.addEventListener('click', quitTap); document.body.appendChild(g);
    setInterval(() => { try { const t = $('#table'), on = !!document.getElementById('lineup') || (!!t && !t.classList.contains('hidden') && $('#end').classList.contains('hidden') && (document.documentElement.classList.contains('fxon') || !$('#stage').classList.contains('hidden') || !$('#fx').classList.contains('hidden'))); g.classList.toggle('hidden', !on); } catch (e) {} }, 150); }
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
  /* Limite de 30 s par tour : texte fixe en haut, sans compte à rebours (économise la batterie et les données) */
  let clk1 = 0, clk2 = 0;
  function stopClock() { clearTimeout(clk1); clearTimeout(clk2); const t = $('#tl'); if (t) t.classList.add('hidden'); }
  function startClock() {
    stopClock();
    if (dealing) { clk1 = setTimeout(startClock, 300); return; }
    const t = $('#tl'); if (!t) return;
    t.className = 'tl'; t.textContent = '⏱ 30 s pour jouer';
    clk1 = setTimeout(() => { t.className = 'tl warn'; t.textContent = '⚠ Plus que 10 s !'; }, 20000);
    clk2 = setTimeout(() => t.classList.add('hidden'), 30500);
  }
  /* v54 : trophées (stockés sur ce téléphone : tp_tr = compteurs, tp_trw = date de déblocage) */
  let gameT0 = 0;
  const TROPH = [
    ['first', '🎮', 'Première partie', 'Terminer 1 partie', (s) => s.played >= 1],
    ['p5', '🎲', 'Habitué', 'Terminer 5 parties', (s) => s.played >= 5],
    ['p25', '🃏', 'Accro aux cartes', 'Terminer 25 parties', (s) => s.played >= 25],
    ['p100', '🏟️', 'Légende du salon', 'Terminer 100 parties', (s) => s.played >= 100],
    ['w1', '🏆', 'Première victoire', 'Gagner 1 partie', (s) => s.wins >= 1],
    ['w5', '🥇', 'Champion', 'Gagner 5 parties', (s) => s.wins >= 5],
    ['w25', '👑', 'Roi du Trio', 'Gagner 25 parties', (s) => s.wins >= 25],
    ['t1', '✨', 'Premier trio', 'Réussir 1 trio', (s) => s.trios >= 1],
    ['t25', '🔥', 'Chasseur de trios', 'Réussir 25 trios', (s) => s.trios >= 25],
    ['t100', '💎', 'Machine à trios', 'Réussir 100 trios', (s) => s.trios >= 100],
    ['seven', '7️⃣', 'Chance du 7', 'Gagner avec le trio de 7', (s) => s.sevens >= 1],
    ['st3', '⚡', 'Série de 3', '3 victoires d\'affilée', (s) => s.best >= 3],
    ['st5', '🌟', 'Série de 5', '5 victoires d\'affilée', (s) => s.best >= 5],
    ['six', '👥', 'Grande tablée', 'Finir une partie à 6 joueurs', (s) => s.six >= 1],
    ['team', '🤝', 'Esprit d\'équipe', 'Gagner en mode Équipes', (s) => s.teamWins >= 1],
    ['fast', '🚀', 'Victoire éclair', 'Gagner en moins de 4 minutes', (s) => s.fast >= 1],
    ['long', '⏳', 'Marathon', 'Finir une partie de plus de 12 minutes', (s) => s.long >= 1],
    ['online', '🌐', 'Entre potes', 'Finir une partie en ligne', (s) => s.online >= 1],
    ['host', '🏠', 'Maître du salon', 'Organiser une partie en ligne', (s) => s.hosted >= 1],
    ['bots', '🤖', 'Casseur de bots', 'Gagner 5 parties contre des bots', (s) => s.botWins >= 5],
    ['crush', '💪', 'Victoire écrasante', 'Gagner pendant que les autres ont 1 trio ou moins', (s) => s.crush >= 1],
    ['th3', '🎨', 'Curieux', 'Jouer avec 3 thèmes différents', (s) => (s.themes || []).length >= 3],
    ['th8', '🌈', 'Collectionneur', 'Jouer avec 8 thèmes différents', (s) => (s.themes || []).length >= 8],
    ['thall', '🪄', 'Tous les thèmes', 'Jouer avec les 14 thèmes', (s) => (s.themes || []).length >= 14],
    ['night', '🌙', 'Oiseau de nuit', 'Finir une partie après minuit', (s) => s.night >= 1]
  ];
  const trRead = () => { try { return Object.assign({ played: 0, wins: 0, trios: 0, sevens: 0, best: 0, cur: 0, six: 0, teamWins: 0, fast: 0, long: 0, online: 0, hosted: 0, botWins: 0, crush: 0, night: 0, themes: [] }, JSON.parse(localStorage.getItem('tp_tr'))); } catch (e) { return { played: 0, wins: 0, trios: 0, sevens: 0, best: 0, cur: 0, six: 0, teamWins: 0, fast: 0, long: 0, online: 0, hosted: 0, botWins: 0, crush: 0, night: 0, themes: [] }; } };
  const trWon = () => { try { return JSON.parse(localStorage.getItem('tp_trw')) || {}; } catch (e) { return {}; } };
  function recordGame(p) {
    try {
      if (!G) return [];
      const me = G.player('me'), tw = G.teams && G.teamWin != null ? G.teamWin : null;
      const won = tw != null ? me.team === tw : (p && p.id === 'me');
      const s = trRead(), dur = gameT0 ? (Date.now() - gameT0) / 1000 : 0;
      s.played++; s.trios += (me.trios || []).length; if (won) { s.wins++; s.cur++; s.best = Math.max(s.best, s.cur); } else s.cur = 0;
      if (won && (me.trios || []).includes(7)) s.sevens++;
      if (G.players.length >= 6) s.six++;
      if (won && tw != null) s.teamWins++;
      if (won && dur && dur < 240) s.fast++;
      if (dur > 720) s.long++;
      if (role !== 'local') s.online++;
      if (role === 'host') s.hosted++;
      if (won && role === 'local') s.botWins++;
      if (won && tw == null && G.players.every((x) => x.id === me.id || (x.trios || []).length <= 1)) s.crush++;
      const th = curTheme(); if (!s.themes.includes(th)) s.themes.push(th);
      const h = new Date().getHours(); if (h >= 0 && h < 5) s.night++;
      localStorage.setItem('tp_tr', JSON.stringify(s));
      const w = trWon(), fresh = [];
      TROPH.forEach((t) => { if (!w[t[0]] && t[4](s)) { w[t[0]] = Date.now(); fresh.push(t); } });
      localStorage.setItem('tp_trw', JSON.stringify(w));
      return fresh;
    } catch (e) { return []; }
  }
  function drawTroph() {
    const w = trWon(), el = $('#trgrid'); if (!el) return;
    const n = TROPH.filter((t) => w[t[0]]).length; $('#trcount').textContent = n + ' / ' + TROPH.length;
    el.innerHTML = TROPH.map((t) => '<div class="tr' + (w[t[0]] ? ' on' : '') + '"><i>' + (w[t[0]] ? t[1] : '🔒') + '</i><b>' + t[2] + '</b><small>' + t[3] + '</small></div>').join('');
  }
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
    const b = document.createElement('b'); b.textContent = m.name + ' '; const t = document.createElement('span'); t.textContent = m.text;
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
    text = String(text || '').trim().slice(0, 60); if (!text || Date.now() - lastChat < 700) return; lastChat = Date.now();
    if (role === 'guest') { try { net.send({ t: 'chat', text }); } catch (e) {} } else if (role === 'host') relayChat({ name: profile.name, avatar: profile.av }, text); else showChat({ name: profile.name, avatar: profile.av, text });
  }
  function chatUi() {
    $('#chatbtn').classList.remove('hidden'); $('#chatlog').innerHTML = ''; $('#chatin').classList.add('hidden');
  }
  const H = {
    turn() { sel = null; render(); botStep(); startClock(); try { const mx = G ? Math.max.apply(null, G.players.map((x) => (x.trios || []).length)) : 0; if (window.TPMusic && TPMusic.heat) TPMusic.heat(mx >= 2 ? 1.14 : 1); } catch (e) {} if (G && G.current().id === 'me' && window.TPMusic) TPMusic.sfx('turn'); },
    reveal() { const r = G && G.revealed; const n = r ? r.length : 0; if (window.TPMusic) TPMusic.sfx(n >= 2 && r[n - 1].card.num === r[n - 2].card.num ? 'match' : 'flip'); render(); },
    mismatch() { sel = null; stopClock(); oops(); if (window.TPMusic) TPMusic.sfx('miss'); render(); },
    flipback() { render(); },
    show() { if (window.TPMusic) TPMusic.sfx('match'); render(); },
    trio(d) {
      sel = null; stopClock(); render();
      if (window.TPMusic) TPMusic.sfx('stage');
      const who = d.pid === 'me' ? 'Tu' : d.name;
      LOG.f('trio ' + d.num + ' par ' + who);
      trioStage(d, who, () => { confetti(); window.playTrio(d.num, who, () => { if (role !== 'guest' && G) G.resume(); }, d.count); });
    },
    win(p) { stopClock(); addStats(p); const fresh = recordGame(p); if (fresh.length) setTimeout(() => toast('🏅 Trophée : ' + fresh[0][2] + (fresh.length > 1 ? ' (+' + (fresh.length - 1) + ')' : '')), 2500); if (window.TPMusic) TPMusic.sfx('win'); endScreen(p, fresh); }
  };
  const backId = (vid, id) => (id === 'me' ? vid : id === 'host' ? 'me' : id);

  function sendAll(ev, d) {
    if (role !== 'host') return;
    Object.keys(conns).forEach((pid) => {
      const p = G.player(pid); if (!p || p.bot) return;
      const map = (id) => (id === pid ? 'me' : id === 'me' ? 'host' : id);
      const dd = d ? Object.assign({}, d, d.pid ? { pid: map(d.pid) } : {}, d.id ? { id: map(d.id) } : {}, d.parts ? { parts: d.parts.map((x) => Object.assign({}, x, { pid: map(x.pid) })) } : {}) : d;
      try { conns[pid].send({ t: 'ev', ev, d: dd, s: window.Net.snapshot(G, pid) }); } catch (e) {}
    });
  }

  function saveHost() {
    if (role === 'local' || role === 'host') { if (!G || G.phase === 'over' || G.winner) { ssSet('tp_host', null); return; } ssSet('tp_host', { role, code: room && room.code, players: room.players.map((p) => ({ id: p.id, tok: p.tok, name: p.name, avatar: p.avatar, bot: p.bot, lvl: p.lvl })), game: G.serialize(), guestN, ts: Date.now() }); }
  }
  function wireGame(g, my) {
    const on = (ev, fn, adapt) => g.on(ev, (d) => { if (G !== g || gen !== my) return; const dd = adapt ? adapt(d) : d; fn(dd); sendAll(ev, dd); saveHost(); });
    on('turn', H.turn); on('reveal', H.reveal); on('mismatch', H.mismatch); on('flipback', H.flipback); on('show', H.show, (d) => ({ pid: d.pid }));
    on('trio', H.trio, (d) => ({ pid: d.pid, num: d.num, name: g.player(d.pid).name, count: g.player(d.pid).trios.length, parts: d.parts }));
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
    room = { code: sv.code, online: sv.role === 'host', players: sv.players, you: 0 }; guestN = sv.guestN || 0; conns = {};
    role = sv.role; gen++; const my = gen;
    const g = window.Game.restore(sv.game, { trioMs: 1500 }); G = g; wireGame(g, my); botMem.clear();
    const go = () => { show('table'); chatUi(); render(); g.arm(); if (g.current().bot) botStep(); startClock(); toast('Partie reprise'); };
    if (sv.role === 'host') {
      room.players.forEach((p) => { if (p.id !== 'me' && !p.bot) awayTimer(p); });
      let tries = 0, opened = false; const open = () => { if (net) net.close(); net = window.Net.host(room.code, { open() { if (opened) return; opened = true; go(); }, error(e) { if (opened) return; if (e && e.type === 'unavailable-id' && tries++ < 20) setTimeout(open, 2000); else if (tries >= 20) { toast('Reprise impossible'); stopGame(); show('home'); } }, conn(c) {}, data: hostData, close: hostClose }); };
      open();
    } else go();
  }
  function startGame(skipIntro) {
    stopGame(true); try { window.TPMusic && TPMusic.heat && TPMusic.heat(1); } catch (e) {} gameT0 = Date.now();
    role = room.online ? 'host' : 'local';
    setTheme(role === 'local' ? 'neon' : (room.theme || curTheme()), true);
    if (room.mode === 'teams' && teamsOk()) { const T = room.players.length / 2, ord = []; for (let k = 0; k < 2; k++) for (let t = 0; t < T; t++) ord.push(room.players.filter((p) => p.team === t)[k]); room.players = ord; }
    const g = new window.Game(room.players, { trioMs: 1500, teams: room.mode === 'teams' && teamsOk() });
    G = g;
    const my = gen;
    wireGame(g, my);
    botMem.clear();
    if (role === 'host') Object.keys(conns).forEach((pid) => { try { conns[pid].send({ t: 'start', ni: !!skipIntro, th: curTheme() }); } catch (e) {} });
    playGameIntro(skipIntro, () => { if (G !== g || gen !== my) return; show('table'); startDeal(); chatUi(); g.start(); saveHost(); });
  }
  /* Mini animation de début de partie (5 s) puis on lance */
  /* Présentation des joueurs juste avant la partie (style « VS ») */
  function lineup(cb) {
    let L = []; try { L = ((G && G.players) || (room && room.players) || []).slice(0, 6); } catch (e) {}
    if (!L.length) { cb(); return; }
    const d = document.createElement('div'); d.id = 'lineup';
    d.innerHTML = '<i class="lu-b" style="top:18%"></i><i class="lu-b" style="top:74%;animation-delay:-.6s"></i><div class="lu-r">' + L.map((p, i) => '<div class="lu-p" style="animation-delay:' + (i * .12) + 's">' + av(p.id === 'me' ? profile.av : (p.avatar || 1)) + '<span>' + esc(p.id === 'me' ? profile.name : p.name) + '</span></div>').join('') + '</div><div class="lu-vs">C\'EST PARTI !</div>';
    document.body.appendChild(d); if (window.TPMusic) TPMusic.sfx('whoosh');
    let gone = false; const end = () => { if (gone) return; gone = true; d.style.transition = 'opacity .35s'; d.style.opacity = 0; setTimeout(() => d.remove(), 360); cb(); };
    d.onclick = end; setTimeout(end, 2500);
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
      gameT0 = Date.now();
      LOG.f('invité: start' + (m.rj ? ' reprise' : ''));
      if (m.th) setTheme(m.th, true);
      gen++; els.clear(); $('#center').innerHTML = ''; $('#hand').innerHTML = ''; $('#end').classList.add('hidden'); role = 'guest'; hold = [];
      const my = gen;
      playGameIntro(m.ni, () => { if (gen !== my) return; show('table'); if (!m.rj) startDeal(); chatUi(); const q = hold || []; hold = null; q.forEach((x) => guestEvent(x)); });
      return;
    }
    if (m.t !== 'ev') return;
    if (hold) { hold.push(m); return; }
    G = new window.Net.View(m.s);
    if (m.ev === 'sync') { role = 'guest'; if ($('#table').classList.contains('hidden')) show('table'); render(); return; }
    const d = m.d;
    if (m.ev === 'win') d.trios = d.trios || [];
    H[m.ev] && H[m.ev](d);
  }

  /* ---------- Salon en ligne ---------- */
  function broadcastRoom() {
    const list = room.players.map((p) => ({ name: p.name, avatar: p.avatar, bot: p.bot, lvl: p.lvl, team: p.team }));
    Object.keys(conns).forEach((pid, i) => {
      const idx = room.players.findIndex((p) => p.id === pid);
      try { conns[pid].send({ t: 'room', code: room.code, players: list, you: idx, th: room.theme || curTheme(), mode: room.mode || 'classic' }); } catch (e) {}
    });
  }
  function hostData(c, d) {
          c.__rx = Date.now();
          if (d.t === 'hello') {
            let ex = d.token && room.players.find((x) => x.tok === d.token);
            if (!ex && G && G.phase !== 'idle' && G.phase !== 'over') ex = room.players.find((x) => x.tok && x.id !== 'me' && x.name === String(d.name || 'Joueur').slice(0, 14) && (!conns[x.id] || !conns[x.id].open));
            LOG.f('hôte: hello de ' + d.name + (ex ? ' (reprise)' : ' (nouveau)'));
            if (ex) {
              const old = conns[ex.id]; conns[ex.id] = c; c.__id = ex.id; clearTimeout(ex.__t); ex.bot = false; away.delete(ex.id); drawAway();
              if (old && old !== c) { try { old.close(); } catch (e) {} }
              if (G && G.phase !== 'idle' && G.phase !== 'over') {
                const gp = G.player(ex.id); if (gp) gp.bot = false;
                try { if (!d.has) c.send({ t: 'start', ni: true, rj: true, th: curTheme() }); c.send({ t: 'ev', ev: 'sync', d: {}, s: window.Net.snapshot(G, ex.id) }); } catch (e) {}
                toast(ex.name + ' est revenu');
              } else { drawRoom(); broadcastRoom(); }
              return;
            }
            if (G && G.phase !== 'over' && G.phase !== 'idle') { c.send({ t: 'full', why: 'Partie déjà lancée' }); return; }
            if (room.players.length >= 6) { c.send({ t: 'full', why: 'Salon plein (6)' }); return; }
            const id = 'g' + (++guestN);
            room.players.push({ id, tok: d.token || '', name: String(d.name || 'Joueur').slice(0, 14), avatar: ALL[(d.avatar | 0) - 1] ? d.avatar | 0 : 13, bot: false });
            conns[id] = c; c.__id = id; if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom();
          } else if (d.t === 'bye' && c.__id) {
            const id = c.__id, p = room.players.find((x) => x.id === id); delete conns[id]; c.__id = null; away.delete(id); drawAway(); LOG.f('hôte: ' + (p && p.name) + ' a quitté');
            if (G && G.phase !== 'idle' && G.phase !== 'over') { if (p) { clearTimeout(p.__t); p.bot = true; const gp = G.player(id); if (gp) gp.bot = true; toast(p.name + ' est parti : un bot le remplace'); botStep(); } }
            else { room.players = room.players.filter((x) => x.id !== id); if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom(); }
            try { c.close(); } catch (e) {}
          } else if (d.t === 'chat' && c.__id) {
            const now = Date.now(); if (now - (c.__chat || 0) < 700) return; c.__chat = now;
            const p = room.players.find((x) => x.id === c.__id); if (p) relayChat(p, d.text);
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
          } else { room.players = room.players.filter((x) => x.id !== id); if (room.mode === 'teams') autoTeams(); drawRoom(); broadcastRoom(); }
        }
  function createOnline() {
    newRoom(); room.online = true; conns = {}; role = 'host';
    let tries = 0, opened = false;
    const open = () => {
      if (net) net.close();
      net = window.Net.host(room.code, {
        open() { if (opened) return; opened = true; drawRoom(); show('room'); },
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
    net = window.Net.join(code, {
      open() { LOG.f('invité: connecté (essai ' + rcTries + ')'); rcTries = 0; rcBan(false); ssSet('tp_sess', { code, ts: Date.now() }); net.send({ t: 'hello', name: profile.name, avatar: profile.av, token: myToken, has: !!G && !!$('#table') && !$('#table').classList.contains('hidden') }); },
      data(m) {
        if (mine !== netGen) return; lastRx = Date.now(); lastCode = code;
        if (m.t === 'hostbye') { LOG.f('invité: hôte parti'); toast('L\'hôte a quitté la partie'); stopGame(); show('home'); return; }
        if (m.t === 'full') { LOG.f('refusé: ' + m.why); toast(m.why); netGen++; net.close(); return; }
        if (m.t === 'chat') { showChat(m); return; }
        if (m.t === 'room') { if (m.th) setTheme(m.th, true); if (G && m.t === 'room' && !$('#table').classList.contains('hidden')) return; room = { code: m.code, online: true, guest: true, players: m.players.map((p, i) => ({ id: 'r' + i, name: p.name, avatar: p.avatar, bot: p.bot, lvl: p.lvl, team: p.team })), you: m.you, mode: m.mode || 'classic' }; drawRoom(); show('room'); return; }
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
        if (retry && rcTries < 40) { rcTries++; setTimeout(() => { if (mine === netGen) joinOnline(code, true); }, rcTries < 6 ? 2000 : 3500); return; }
        toast('Partie introuvable (code ou connexion bloquée)');
      }
    });
    role = 'guest';
  }
  function rcBan(on) { try { const b = $('#rcb'); if (b) b.classList.toggle('hidden', !on); } catch (e) {} }
  let rcTries = 0, lastRx = Date.now(), lastCode = '', wl = null, hiddenAt = 0;
  /* Écran verrouillé / appli en arrière-plan : on garde l'écran allumé pendant la partie et on se reconnecte tout de suite au retour */
  async function keepAwake(on) {
    try {
      if (on && 'wakeLock' in navigator && !document.hidden) { if (!wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } }
      else if (!on && wl) { await wl.release(); wl = null; }
    } catch (e) { wl = null; }
  }
  const inGame = () => !!G && !!$('#table') && !$('#table').classList.contains('hidden');
  function revive(why) {
    if (!(role === 'guest' || (room && room.guest)) || !lastCode || !inGame()) return;
    toast('Reconnexion…'); rcBan(true); rcTries = 0; joinOnline(lastCode, true);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    keepAwake(inGame());
    if (role === 'guest' && inGame() && (Date.now() - hiddenAt > 3000 || Date.now() - lastRx > 7000)) revive('retour');
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted && role === 'guest') revive('pageshow'); });
  window.addEventListener('online', () => { if (role === 'guest') revive('online'); });
  setInterval(() => { keepAwake(inGame()); if (role === 'guest' && inGame() && !document.hidden && Date.now() - lastRx > 13000) { lastRx = Date.now(); revive('silence'); } }, 4000);
  setInterval(() => { try { if (role === 'host') Object.keys(conns).forEach((k) => { try { const cc = conns[k]; if (G && G.phase !== 'idle' && G.phase !== 'over' && cc.__rx && Date.now() - cc.__rx > 16000) { LOG.f('hôte: ' + k + ' muet depuis 16 s'); hostClose(cc); try { cc.close(); } catch (e) {} return; } cc.send({ t: 'p' }); } catch (e) {} }); else if (role === 'guest' && net) net.send({ t: 'p' }); } catch (e) {} }, 5000);

  /* Avant l'animation : on montre les 3 cartes du trio, zoomées, avec leur origine (2,8 s) */
  let stageT = 0;
  function trioStage(d, who, then) {
    const st = $('#stage'); const parts = d.parts || [];
    if (!st || !parts.length) { then(); return; }
    const nameOf = (pid) => { if (pid === 'me') return 'toi'; const p = G && G.player && G.player(pid); return p ? p.name : '?'; };
    const cards = parts.map((pt, i) => {
      const c = CH[pt.num - 1];
      const lab = pt.from === 'center' ? 'Centre de la table' : pt.from === 'own' ? (d.pid === 'me' ? 'Ta main' : 'Sa main') : 'Main de ' + nameOf(pt.pid) + (pt.side ? (pt.side === 'lo' ? ' · la plus petite' : ' · la plus grande') : '');
      return '<div class="sg-i" style="animation-delay:' + (.25 + i * .22) + 's"><div class="card up" style="--w:' + Math.min(110, Math.floor((innerWidth - 60) / 3)) + 'px"><div class="inner"><div class="face cback"><i></i></div><div class="face front" style="--a:' + c.a + ';--b:' + c.b + '">' + window.artSvg(pt.num) + '<b class="num">' + pt.num + '</b><em>' + c.name + '</em></div></div></div><small>' + esc(lab) + '</small></div>';
    }).join('');
    st.innerHTML = '<div class="sg-t">' + esc(who) + (who === 'Tu' ? ' fais' : ' fait') + ' un trio de ' + d.num + ' !</div><div class="sg-r">' + cards + '</div>';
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
      f.innerHTML = window.artSvg(card.num) + '<b class="num">' + card.num + '</b><em>' + c.name + '</em>';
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
          '<div class="sh" style="--as:' + AS + 'px">' + av(p.avatar, act && G.phase === 'play' ? 'playing' : '') + '<div class="sn"><span>' + (G.teams && TM[p.team] ? TM[p.team].e + ' ' : '') + esc(p.name.split(' ').pop()) + '</span><em>' + L + ' carte' + (L > 1 ? 's' : '') + '</em>' + pips(p.trios.length) + '</div></div>' + (tap ? '<b class="tapme">👆 Touche</b>' : '') + '</div>';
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
      const chips = G.revealed.map((r) => '<i class="rv" style="--a:' + CH[r.card.num - 1].a + ';--b:' + CH[r.card.num - 1].b + '">' + r.card.num + '</i>').join('');
      html += '<div class="pnl" style="left:8px;top:4px;width:' + pwid + 'px;height:' + PH + 'px"><div class="ph">' + av(p.avatar, 'playing') + '<div class="sn"><span>' + esc(p.name.split(' ').pop()) + '</span><em>' + L + ' carte' + (L > 1 ? 's' : '') + ' · ' + pips(p.trios.length) + '</em></div>' + (chips ? '<div class="rvs"><small>Retournées</small>' + chips + '</div>' : '') + '<button class="px" type="button">✕</button></div>' +
        '<div class="pb"><button class="pbtn" type="button" data-pos="lo"' + (can(sel, 'lo') ? '' : ' disabled') + '>◀ La plus basse</button><button class="pbtn" type="button" data-pos="hi"' + (can(sel, 'hi') ? '' : ' disabled') + '>La plus haute ▶</button></div></div>';
    }
    // centre : cartes posées sur la table, bien au milieu de la zone libre
    const total = G.center.length, cols = Math.max(1, Math.ceil(total / 2)), rowsC = total > cols ? 2 : 1;
    const zTop = 6 + zoneH + 14, zH = fh - zTop - 12, LAB = 30;
    const cw = Math.max(34, Math.min(fw * 0.84 / cols - 6, (zH - LAB) / rowsC / 1.4 - 8, 62)), ch = cw * 1.4;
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
    me.hand.forEach((c, i) => { const m = i - (k - 1) / 2; put(c, hand, sx + i * step, hh - w * 1.4 - 4, w, { alive, up: true, mine: true, z: 3 + i, rot: m * 2.2, dy: Math.abs(m) * Math.abs(m) * 0.6 }); });

    els.forEach((e, id) => { if (!alive.has(id)) { els.delete(id); e.classList.add('gone'); setTimeout(() => e.remove(), 400); } });

    const mine = cur.id === 'me';
    { let ts = $('#tsc'); if (!ts) { ts = document.createElement('div'); ts.id = 'tsc'; $('#table').appendChild(ts); } if (G.teams) { const T = G.players.length / 2, me0 = G.player('me'); ts.className = ''; ts.innerHTML = Array.from({ length: T }, (_, t) => '<span class="' + (me0.team === t ? 'mine' : '') + '" style="--c:' + TM[t].c + '">' + TM[t].e + ' ' + G.players.filter((x) => x.team === t).reduce((a, x) => a + x.trios.length, 0) + '/3</span>').join(''); } else ts.className = 'hidden'; }
    const hud = $('#hud');
    hud.classList.toggle('mine', mine && G.phase === 'play');
    hud.textContent = G.phase === 'play' ? (mine ? 'À toi ! Carte ' + (G.revealed.length + 1) + ' / 3' : cur.name + ' joue… (' + G.revealed.length + '/3)') : '';
    $('#meinfo').classList.toggle('active', mine);
    const mh = av(profile.av, 'bk' + (mine && G.phase === 'play' ? ' playing' : '')) + '<span>' + (G.teams && TM[me.team] ? TM[me.team].e + ' ' : '') + esc(profile.name) + ' · ' + me.hand.length + ' cartes ' + pips(me.trios.length) + '' + '</span>';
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
  const REMEMBER = { easy: .3, medium: .72, hard: 1 }, DELAY = { easy: 1400, medium: 1100, hard: 800 };
  const lvOf = (id) => { const rp = room && room.players.find((x) => x.id === id); return (rp && rp.lvl) || 'medium'; };
  function remember(d) {
    if (!G || !d || !d.card) return;
    G.players.forEach((p) => { if (!p.bot) return; if (Math.random() < REMEMBER[lvOf(p.id)]) { let m = botMem.get(p.id); if (!m) botMem.set(p.id, m = new Map()); m.set(d.card.id, d.card.num); } });
  }
  function botMove(g, p) {
    const lv = lvOf(p.id), mem = botMem.get(p.id) || new Map(), mv = g.legalMoves(p.id);
    const own = new Map(p.hand.map((c) => [c.id, c.num]));
    const numOf = (m) => { const c = g.cardAt(m); if (!c) return undefined; return own.has(c.id) ? c.num : mem.get(c.id); };
    const rnd = (a) => a[Math.floor(Math.random() * a.length)];
    if (!g.revealed.length) {
      if (lv === 'easy') return rnd(mv);
      const cnt = {}; const ids = new Set(); own.forEach((n, id) => { ids.add(id); cnt[n] = (cnt[n] || 0) + 1; }); mem.forEach((n, id) => { if (!ids.has(id)) cnt[n] = (cnt[n] || 0) + 1; });
      let best = null, bc = 0;
      mv.forEach((m) => { const n = numOf(m); if (n !== undefined && (cnt[n] || 0) > bc) { bc = cnt[n]; best = m; } });
      if (best && bc >= 2) return best;
      const unk = mv.filter((m) => numOf(m) === undefined);
      return rnd(unk.length ? unk : mv);
    }
    const t = g.revealed[g.revealed.length - 1].card.num;
    const hit = mv.filter((m) => numOf(m) === t);
    if (hit.length && (lv !== 'easy' || Math.random() < .6)) return rnd(hit);
    if (lv === 'easy') return rnd(mv);
    const unk = mv.filter((m) => numOf(m) === undefined);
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
    }, DELAY[lvOf(p.id)] || 1100);
  }

  function confetti() {
    const cols = ['#e879f9', '#a78bfa', '#38bdf8', '#fde68a', '#f472b6'];
    for (let i = 0; i < 40; i++) {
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
    const title = win ? 'VICTOIRE !' : 'VICTOIRE';
    $('#end').innerHTML = '<div class="victory v2" style="--a:' + c.a + ';--b:' + c.b + '"><canvas class="vbg"></canvas><div class="vshade"></div>' +
      '<div class="vcrown">👑</div><div class="vpod"><div class="vfig">' + av(avn, 'playing') + '</div><div class="vbase"><b>1</b></div></div>' +
      '<div class="vtitle">' + Array.from(title).map((l, i) => '<b style="animation-delay:' + (.5 + i * .07) + 's">' + l + '</b>').join('') + '</div>' +
      '<div class="vname">' + (tw != null ? (win ? 'Bravo, ton équipe ' + TM[tw].e + ' a gagné !' : 'L\'équipe ' + TM[tw].e + ' ' + TM[tw].n + ' remporte la partie') : (win ? 'Bravo, c\'est toi !' : esc(p.name) + ' remporte la partie')) + '</div>' +
      '<p class="vsub">' + (allT.includes(7) ? 'Trio de 7 : victoire immédiate !' : (tw != null ? '3 trios pour l\'équipe' : '3 trios réussis')) + '</p><div class="vtrios">' + trios + '</div>' +
      (function () { try {
        const isW = (x) => (tw != null ? x.team === tw : x.id === p.id), ps = G.players.slice().sort((x, y) => (isW(y) - isW(x)) || (y.trios || []).length - (x.trios || []).length);
        const dur = gameT0 ? Math.round((Date.now() - gameT0) / 1000) : 0, med = ['🥇', '🥈', '🥉'];
        return '<div class="vrank">' + ps.map((x, i) => '<div class="vr' + (x.id === 'me' ? ' mine' : '') + '" style="animation-delay:' + (1.8 + i * .12) + 's"><span class="vm">' + (med[i] || (i + 1)) + '</span><span class="va">' + av(x.id === 'me' ? profile.av : (x.avatar || 1), 'playing') + '</span><b>' + (x.id === 'me' ? 'Toi' : esc(x.name)) + '</b><em>' + (x.trios || []).length + ' trio' + ((x.trios || []).length > 1 ? 's' : '') + ' · ' + x.hand.length + ' carte' + (x.hand.length > 1 ? 's' : '') + '</em></div>').join('') + '</div>' +
          (dur ? '<p class="vstat">⏱ Partie de ' + Math.floor(dur / 60) + ' min ' + (dur % 60) + ' s · ' + G.players.length + ' joueurs</p>' : '');
      } catch (e) { return ''; } })() +
      (fresh.length ? '<div class="vtro">' + fresh.slice(0, 2).map((t) => '<span>' + t[1] + ' Trophée : <b>' + t[2] + '</b></span>').join('') + (fresh.length > 2 ? '<span>🏅 +' + (fresh.length - 2) + ' autres trophées (menu 🏅)</span>' : '') + '</div>' : '') +
      '<div class="vbtn">' + (role === 'guest' ? '<p class="vsub">L\'hôte peut relancer une partie.</p>' : '<button id="e-again" class="big neon" type="button">Rejouer</button>') + '<button id="e-home" class="big ghost" type="button">Accueil</button></div></div>';
    $('#end').classList.remove('hidden');
    if (window.TPVic) { try { if (stopBg) stopBg(); stopBg = TPVic.run($('#end .vbg')); } catch (e) {} }
    if ($('#e-again')) $('#e-again').onclick = () => { if (stopBg) { stopBg(); stopBg = null; } $('#end').classList.add('hidden'); startGame(true); };
    $('#e-home').onclick = () => { stopGame(); show('home'); };
  }

  function checkVersion() {
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json()).then((j) => { if (j.v !== VERSION && !G && !net) location.reload(); }).catch(() => {});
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
  window.TP = { get room() { return room; }, get G() { return G; }, get net() { return net; }, render };
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
