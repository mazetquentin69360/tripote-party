/* Tripote Party – interface. Étape 1 : profil, salon, table, bots. (Jeu en ligne : étape suivante.) */
(function () {
  const VERSION = '17';
  const $ = (s) => document.querySelector(s);
  const CH = window.CARDS;
  const SEATS = {
    1: [[50, 16]],
    2: [[25, 15], [75, 15]],
    3: [[19, 38], [50, 12], [81, 38]],
    4: [[15, 42], [37, 12], [63, 12], [85, 42]],
    5: [[14, 48], [27, 20], [50, 8], [73, 20], [86, 48]]
  };
  let profile = null;
  try { profile = JSON.parse(localStorage.getItem('tp_profile')); } catch (e) {}
  let room = null, G = null, els = new Map(), pickMap = new Map(), botTimer = 0, gen = 0;

  const saveProfile = () => { try { localStorage.setItem('tp_profile', JSON.stringify(profile)); } catch (e) {} };
  const HAIR = ['#ececec', '#4f8a1e', '#4a2c14', '#f4f4f4', '#8a96ab', '#2a1408', '#15151c', '#d92f4a', '#b8431c', '#f2f2f2', '#3a2412', '#f2f2f2'];
  const av = (n, x) => { const c = CH[n - 1]; x = x || ''; return '<span class="av fig ' + x + '" style="--a:' + c.a + ';--b:' + c.b + ';--hair:' + HAIR[n - 1] + '"><i class="pl"></i>' + window.charSvg(n).replace('viewBox="0 16 200 280"', 'viewBox="22 12 156 156"') + (x.indexOf('bk') >= 0 ? '<i class="nape"></i>' : '') + '<i class="arm"></i></span>'; };
  const PEEK = ['💨', '🤮', '🐴', '🍕', '🕊️', '🎶', '⚔️', '➕', '💤', '🦆', '💰', '🍹'];
  (function crew() { const el = document.getElementById('crew'); if (el) el.innerHTML = Array.from({ length: 12 }, (_, i) => '<div class="cr" style="animation-delay:' + (-i * .45) + 's">' + av(i + 1) + '</div>').join(''); })();
  let tt = 0;
  function toast(m) {
    const t = $('#toast'); t.textContent = m; t.classList.add('on');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 1800);
  }
  function show(id) { document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('hidden', s.id !== id)); }

  /* ---------- Profil ---------- */
  function drawChip() {
    $('#chip').innerHTML = av(profile.av) + '<span><em>' + esc(profile.name) + '</em><small>Modifier mon profil</small></span>';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  let selAv = 1;
  function openProfile() {
    $('#pf-name').value = profile ? profile.name : '';
    selAv = profile ? profile.av : 1;
    $('#pf-avatars').innerHTML = CH.map((c) => '<button type="button" data-av="' + c.n + '" class="' + (c.n === selAv ? 'sel' : '') + '">' + av(c.n) + c.name.split(' ').pop() + '</button>').join('');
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
  };
  $('#chip').onclick = openProfile;
  $('#chatbtn').onclick = () => { const s = $('#chatin'); s.classList.toggle('hidden'); if (!s.classList.contains('hidden')) $('#chattxt').focus(); };
  const doSend = () => { const t = $('#chattxt'); sendChat(t.value); t.value = ''; };
  $('#chatsend').onclick = doSend;
  $('#chattxt').onkeydown = (e) => { if (e.key === 'Enter') doSend(); };
  document.querySelectorAll('#chatq button').forEach((b) => { b.onclick = () => sendChat(b.textContent); });
  showStats();
  /* Intro cinématique : montagne enneigée, on fonce dans une grotte de glace, impact, titre + personnages */
  (function intro() {
    const el = document.getElementById('intro'); if (!el) return;
    let seen = false; try { seen = sessionStorage.getItem('tp_intro') === '1'; sessionStorage.setItem('tp_intro', '1'); } catch (e) {}
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cv = document.getElementById('icv');
    const ctx = cv.getContext('2d');
    let W = 0, H = 0;
    const fit = () => { const d = Math.min(window.devicePixelRatio || 1, 1.5); W = cv.width = Math.round(innerWidth * d); H = cv.height = Math.round(innerHeight * d); };
    fit();
    const rnd = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const mkPeaks = (seed, n, hMin, hMax, wMin, wMax) => { const r = rnd(seed), p = []; for (let i = 0; i < n; i++) { const jag = []; for (let k = 1; k < 6; k++) jag.push((r() - .5) * .18); p.push({ x: -.15 + (i + r() * .6) / n * 1.3, h: hMin + r() * (hMax - hMin), w: wMin + r() * (wMax - wMin), jag, skew: (r() - .5) * .12 }); } return p; };
    const FAR = mkPeaks(11, 9, .12, .3, .1, .2), MID = mkPeaks(7, 6, .2, .42, .16, .3), NEAR = mkPeaks(23, 4, .14, .3, .2, .34);
    const snowR = rnd(5), SN = Array.from({ length: 150 }, () => ({ x: snowR() * 2 - 1, y: snowR() * 2 - 1, z: .15 + snowR() * .85, s: snowR() }));
    const SH = Array.from({ length: 34 }, (_, k) => { const r = rnd(100 + k); return { a: r() * 6.283, v: .5 + r() * 1.2, sz: 8 + r() * 22, rot: r() * 6 }; });
    const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
    const cl = (x) => Math.max(0, Math.min(1, x));

    function peak(p, base, light, shade) {
      const ax = p.x * W + p.skew * W, ay = base - p.h * H, hw = p.w * W;
      const side = (dir, col) => {
        ctx.beginPath(); ctx.moveTo(ax, ay);
        for (let k = 1; k < 6; k++) { const f = k / 6; ctx.lineTo(ax + dir * (hw * f * (.55 + f * .45)) + p.jag[k - 1] * hw, ay + (base - ay) * f); }
        ctx.lineTo(ax + dir * hw, base); ctx.lineTo(p.x * W, base); ctx.closePath();
        const g = ctx.createLinearGradient(ax, ay, ax + dir * hw, base); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); ctx.fillStyle = g; ctx.fill();
      };
      side(-1, light); side(1, shade);
      ctx.strokeStyle = 'rgba(120,165,215,.35)'; ctx.lineWidth = 1.2; ctx.beginPath();
      for (let k = 0; k < 3; k++) { ctx.moveTo(ax, ay + 2); ctx.lineTo(ax + (k - 1) * hw * .22 + p.jag[k] * hw, ay + (base - ay) * (.55 + k * .08)); } ctx.stroke();
    }
    const CX = () => W * .5, CY = () => H * .6;
    function scene(S) {
      const cx = CX(), cy = CY(), hor = H * .62;
      const sky = ctx.createLinearGradient(0, 0, 0, hor); sky.addColorStop(0, '#8fc6f2'); sky.addColorStop(.6, '#d6ecff'); sky.addColorStop(1, '#f4faff'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      const sun = ctx.createRadialGradient(W * .78, H * .16, 0, W * .78, H * .16, W * .5); sun.addColorStop(0, 'rgba(255,255,255,.95)'); sun.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);
      const layer = (k, fn) => { ctx.save(); const s = Math.pow(S, k); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy); fn(); ctx.restore(); };
      layer(.06, () => FAR.forEach((p) => peak(p, hor, ['#ffffff', '#dfeeff'], ['#b8d3ee', '#d9e8f8'])));
      layer(.16, () => MID.forEach((p) => peak(p, hor + H * .04, ['#ffffff', '#e4f0ff'], ['#a9c6e6', '#cfe1f5'])));
      layer(1, () => {
        const base = H * .7, ax = W * .5, ay = H * .06, hw = W * .78;
        const half = (dir, c0, c1) => { ctx.beginPath(); ctx.moveTo(ax, ay); const pts = [[.07, .02], [.14, -.03], [.22, .04], [.33, -.02], [.46, .05], [.6, -.02], [.78, .03]]; pts.forEach(([f, j]) => ctx.lineTo(ax + dir * hw * (f * .9 + f * f * .1) + j * hw * dir, ay + (base - ay) * f)); ctx.lineTo(ax + dir * hw, base); ctx.lineTo(ax, base); ctx.closePath(); const g = ctx.createLinearGradient(ax, ay, ax + dir * hw, base); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fill(); };
        half(-1, '#ffffff', '#e3f0ff'); half(1, '#9cbde2', '#cfe2f6');
        ctx.strokeStyle = 'rgba(110,155,210,.4)'; ctx.lineWidth = 2; ctx.beginPath(); [[-.1, .3], [.06, .42], [.16, .55], [-.2, .5], [.0, .6]].forEach(([dx, f]) => { ctx.moveTo(ax + dx * .2 * hw, ay + 10); ctx.lineTo(ax + dx * hw, ay + (base - ay) * f); }); ctx.stroke();
        // grotte
        const cw = W * .09, ch = H * .075;
        const arch = () => { ctx.beginPath(); ctx.moveTo(cx - cw, cy + ch * .6); ctx.bezierCurveTo(cx - cw, cy - ch * 1.5, cx + cw, cy - ch * 1.5, cx + cw, cy + ch * .6); ctx.closePath(); };
        ctx.save(); ctx.shadowColor = '#7fe3ff'; ctx.shadowBlur = 24; arch(); ctx.fillStyle = '#7fd7ff'; ctx.fill(); ctx.restore();
        arch(); const gc = ctx.createRadialGradient(cx, cy, 0, cx, cy, cw * 1.1); gc.addColorStop(0, '#2a7ab8'); gc.addColorStop(.5, '#0b2f55'); gc.addColorStop(1, '#020b16'); ctx.fillStyle = gc; ctx.fill();
        ctx.fillStyle = '#eafcff'; for (let k = 0; k < 16; k++) { const x = cx - cw * .8 + k * cw * .107, top = cy - ch * 1.12 + Math.pow(Math.abs(k - 7.5) / 7.5, 2) * ch * .75, hh = ch * (.07 + (k * 37 % 5) / 40); ctx.beginPath(); ctx.moveTo(x - cw * .035, top); ctx.lineTo(x + cw * .035, top); ctx.lineTo(x, top + hh); ctx.fill(); }
      });
      layer(1.18, () => {
        const g = ctx.createLinearGradient(0, H * .68, 0, H); g.addColorStop(0, '#f6fbff'); g.addColorStop(1, '#bcd8f2'); ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(-W, H * 1.6); ctx.lineTo(-W, H * .7); ctx.bezierCurveTo(W * .1, H * .66, W * .35, H * .72, cx - W * .12, H * .69); ctx.lineTo(cx + W * .12, H * .69); ctx.bezierCurveTo(W * .65, H * .72, W * .9, H * .66, W * 2, H * .7); ctx.lineTo(W * 2, H * 1.6); ctx.fill();
        NEAR.forEach((p, i) => { if (Math.abs(p.x - .5) > .12) peak(p, H * .74, ['#ffffff', '#e8f3ff'], ['#a6c4e4', '#d4e5f7']); });
      });
    }
    function snow(t, fall) {
      ctx.fillStyle = '#fff';
      SN.forEach((p) => {
        const z = fall ? p.z : Math.max(.06, ((p.z - t * .2) % 1 + 1) % 1);
        const x = W / 2 + p.x / z * W * .35 + (fall ? Math.sin(t * 2 + p.s * 9) * 10 : 0), y = fall ? ((p.y + 1) * H / 2 + t * (40 + p.s * 80) * p.z) % H : H / 2 + p.y / z * H * .35;
        if (x < -20 || x > W + 20 || y < -20 || y > H + 20) return;
        const r = (fall ? 1.5 + p.z * 2.5 : Math.min(5, .8 / z)) * (W / 390);
        ctx.globalAlpha = fall ? .55 + p.z * .4 : Math.min(.95, .5 / z);
        if (!fall && z < .5) { ctx.strokeStyle = '#fff'; ctx.lineWidth = r; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(W / 2 + (x - W / 2) * .93, H / 2 + (y - H / 2) * .93); ctx.stroke(); } else { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill(); }
      }); ctx.globalAlpha = 1;
    }
    function tunnel(u) {
      const cx = CX(), cy = CY() - H * .03;
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * .8); bg.addColorStop(0, '#1d5f99'); bg.addColorStop(.35, '#0b2f55'); bg.addColorStop(1, '#020812'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      for (let i = 13; i >= 0; i--) {
        const d = ((i * .5 - u * 3.4) % 7 + 7) % 7 + .12, r = W * .2 / d, a = Math.min(1, 1.6 / d + .1) * Math.min(1, d * 2);
        ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 1.1, 0, 0, 6.283);
        ctx.lineWidth = 2 + 14 / d; ctx.strokeStyle = (i % 2 ? 'rgba(160,230,255,' : 'rgba(255,255,255,') + (a * .6) + ')'; ctx.shadowColor = '#7fe3ff'; ctx.shadowBlur = 16; ctx.stroke(); ctx.shadowBlur = 0;
        for (let k = 0; k < 7; k++) { const an = k * .9 + i * 1.7; const sx = cx + Math.cos(an) * r, sy = cy + Math.sin(an) * r * 1.1; ctx.fillStyle = 'rgba(255,255,255,' + (a * .8) + ')'; ctx.beginPath(); ctx.moveTo(sx, sy - 7 / d - 2); ctx.lineTo(sx + 3 + 2 / d, sy); ctx.lineTo(sx, sy + 7 / d + 2); ctx.lineTo(sx - 3 - 2 / d, sy); ctx.fill(); }
      }
      const lr = W * (.04 + Math.pow(Math.max(0, u / 2), 3) * 1.6);
      const lg = ctx.createRadialGradient(cx, cy, 0, cx, cy, lr); lg.addColorStop(0, 'rgba(255,255,255,1)'); lg.addColorStop(.4, 'rgba(210,245,255,.85)'); lg.addColorStop(1, 'rgba(160,230,255,0)'); ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(cx, cy, lr, 0, 6.283); ctx.fill();
    }
    const T_TUN = 3.3, T_HIT = 5.3, T_END = 9.2;
    function draw(t) {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
      if (t < T_TUN) {
        const p = ease(t / T_TUN), S = Math.exp(Math.log(8.5) * p); scene(S); snow(t, false);
        ctx.fillStyle = 'rgba(255,255,255,' + (.18 * (1 - p)) + ')'; ctx.fillRect(0, 0, W, H);
      } else if (t < T_HIT) { tunnel(t - T_TUN); }
      else {
        const u = t - T_HIT, sh = Math.max(0, 1 - u * 1.5) * 16 * (W / 390);
        ctx.save(); ctx.translate((Math.random() - .5) * sh, (Math.random() - .5) * sh);
        const S = 1 + 7.5 * Math.pow(1 - ease(u / 1.1), 2); scene(S); snow(t, true);
        const dk = ctx.createLinearGradient(0, 0, 0, H); const a = ease((u - .2) / 1.2); dk.addColorStop(0, 'rgba(25,10,70,' + (a * .78) + ')'); dk.addColorStop(1, 'rgba(10,25,70,' + (a * .6) + ')'); ctx.fillStyle = dk; ctx.fillRect(-30, -30, W + 60, H + 60);
        // onde de choc + éclats de glace
        const rr = u * W * 1.7; ctx.lineWidth = 10 * Math.max(0, 1 - u * 1.2) + 1; ctx.strokeStyle = 'rgba(200,245,255,' + Math.max(0, 1 - u * 1.3) + ')'; ctx.beginPath(); ctx.arc(CX(), CY(), rr, 0, 6.283); ctx.stroke();
        SH.forEach((s) => { const d = s.v * u * W * .9, x = CX() + Math.cos(s.a) * d, y = CY() + Math.sin(s.a) * d + 260 * u * u * (W / 390), al = Math.max(0, 1 - u / 1.4); if (al <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(s.rot + u * 4); ctx.fillStyle = 'rgba(225,248,255,' + al + ')'; ctx.beginPath(); ctx.moveTo(0, -s.sz); ctx.lineTo(s.sz * .45, s.sz * .6); ctx.lineTo(-s.sz * .4, s.sz * .5); ctx.fill(); ctx.restore(); });
        ctx.restore();
        if (u < .5) { ctx.fillStyle = 'rgba(255,255,255,' + (.95 * (1 - u / .5)) + ')'; ctx.fillRect(0, 0, W, H); }
      }
    }
    window.__introDraw = (t) => { el.classList.remove('hidden'); draw(t); };
    if (seen || reduce) return;
    el.classList.remove('hidden');
    let gone = false, t0 = performance.now(), titled = false, crewed = false, raf = 0;
    const end = () => { if (gone) return; gone = true; cancelAnimationFrame(raf); el.classList.add('out'); setTimeout(() => el.classList.add('hidden'), 700); };
    const loop = (now) => {
      if (gone) return;
      const t = (now - t0) / 1000;
      draw(t);
      if (t >= T_HIT + .12 && !titled) { titled = true; el.classList.add('hit'); el.querySelector('.i-t').innerHTML = Array.from('TRIPOTE').map((l, i) => '<b style="animation-delay:' + (i * .06) + 's">' + l + '</b>').join(''); el.querySelector('.i-p').innerHTML = Array.from('PARTY').map((l, i) => '<b style="animation-delay:' + (.25 + i * .08) + 's">' + l + '</b>').join(''); }
      if (t >= T_HIT + 1 && !crewed) { crewed = true; el.querySelector('.i-crew').innerHTML = CH.map((c, i) => '<div class="ic" style="animation-delay:' + (i * .09) + 's">' + av(i + 1) + '</div>').join(''); }
      if (t >= T_END) { end(); return; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    el.onclick = end;
    window.addEventListener('resize', fit);
  })();

  /* ---------- Salon ---------- */
  const mkCode = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; let s = ''; for (let i = 0; i < 4; i++) s += a[Math.floor(Math.random() * a.length)]; return s; };
  function newRoom() {
    room = { code: mkCode(), players: [{ id: 'me', name: profile.name, avatar: profile.av, bot: false }] };
  }
  function addBot() {
    if (room.players.length >= 6) { toast('6 joueurs maximum'); return; }
    const used = new Set(room.players.map((p) => p.avatar));
    const free = CH.filter((c) => !used.has(c.n));
    const c = free[Math.floor(Math.random() * free.length)];
    room.players.push({ id: 'bot' + c.n, name: c.name, avatar: c.n, bot: true });
  }
  function drawRoom() {
    $('#room-code').textContent = room.code;
    const g = !!room.guest;
    $('#room-players').innerHTML = room.players.map((p, i) =>
      '<li>' + av(p.avatar) + '<span>' + esc(p.name) + '</span>' + (p.bot && !g ? '<button data-rm="' + i + '" type="button">Retirer</button>' : (i === (g ? room.you : 0) ? '<small>toi</small>' : (p.bot ? '<small>bot</small>' : ''))) + '</li>').join('');
    const n = room.players.length;
    ['#btn-addbot', '#btn-start', '#btn-copy'].forEach((q) => $(q).classList.toggle('hidden', g && q !== '#btn-copy' ? true : (g && q === '#btn-copy')));
    $('#room-note').textContent = g ? 'En attente de l\'hôte… (' + n + '/6)' : (n < 3 ? 'Il faut au moins 3 joueurs (' + n + '/6)' : n + '/6 joueurs');
    $('#btn-start').style.opacity = n < 3 ? .4 : 1;
  }
  $('#room-players').addEventListener('click', (e) => {
    const b = e.target.closest('[data-rm]'); if (!b) return;
    room.players.splice(+b.dataset.rm, 1); drawRoom(); broadcastRoom();
  });
  $('#btn-create').onclick = () => { if (!window.Peer && !window.TP_LOOP) { toast('Réseau indisponible'); return; } createOnline(); toast('Création du salon…'); };
  $('#btn-bots').onclick = () => { newRoom(); room.online = false; addBot(); addBot(); addBot(); startGame(); };
  $('#btn-addbot').onclick = () => { addBot(); drawRoom(); broadcastRoom(); };
  $('#btn-join').onclick = () => joinOnline($('#join-code').value);
  $('#btn-copy').onclick = () => {
    const link = location.href.split('?')[0] + '?g=' + room.code;
    try { navigator.clipboard.writeText(link); } catch (e) {}
    toast('Lien copié : envoie-le à tes potes');
  };
  $('#btn-start').onclick = () => { if (room.players.length < 3) { toast('Il faut 3 joueurs minimum'); return; } startGame(); };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { stopGame(); show(b.dataset.go); } });
  $('#btn-quit').onclick = () => { stopGame(); show('home'); };

  /* ---------- Table ---------- */
  function stopGame(keepNet) { stopClock(); gen++; G = null; clearTimeout(botTimer); if (!keepNet && net) { net.close(); net = null; conns = {}; role = 'local'; } els.clear(); $('#center').innerHTML = ''; $('#hand').innerHTML = ''; $('#seats').innerHTML = ''; $('#end').classList.add('hidden'); }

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
    const t = $('#table'); t.classList.add('dealing');
    dealTm = setTimeout(() => { dealing = false; t.classList.remove('dealing'); }, 2600);
  }
  /* Limite de 30 s par tour : texte fixe en haut, sans compte à rebours (économise la batterie et les données) */
  let clk1 = 0, clk2 = 0;
  function stopClock() { clearTimeout(clk1); clearTimeout(clk2); const t = $('#tl'); if (t) t.classList.add('hidden'); }
  function startClock() {
    stopClock();
    const t = $('#tl'); if (!t) return;
    t.className = 'tl'; t.textContent = '⏱ 30 s pour jouer';
    clk1 = setTimeout(() => { t.className = 'tl warn'; t.textContent = '⚠ Plus que 10 s !'; }, 20000);
    clk2 = setTimeout(() => t.classList.add('hidden'), 30500);
  }
  /* Victoires / parties jouées (parties en ligne uniquement, pas l'essai avec bots) */
  function getStats() { try { return Object.assign({ played: 0, wins: 0 }, JSON.parse(localStorage.getItem('tp_stats'))); } catch (e) { return { played: 0, wins: 0 }; } }
  function addStats(p) {
    if (role === 'local') return;
    const s = getStats(); s.played++; if (p && p.id === 'me') s.wins++;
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
    turn() { render(); botStep(); startClock(); },
    reveal() { render(); },
    mismatch() { stopClock(); oops(); render(); },
    flipback() { render(); },
    trio(d) { stopClock(); render(); confetti(); window.playTrio(d.num, d.pid === 'me' ? 'Tu' : d.name, () => { if (role !== 'guest' && G) G.resume(); }, d.count); },
    win(p) { stopClock(); addStats(p); endScreen(p); }
  };
  const backId = (vid, id) => (id === 'me' ? vid : id === 'host' ? 'me' : id);

  function sendAll(ev, d) {
    if (role !== 'host') return;
    Object.keys(conns).forEach((pid) => {
      const p = G.player(pid); if (!p || p.bot) return;
      const map = (id) => (id === pid ? 'me' : id === 'me' ? 'host' : id);
      const dd = d ? Object.assign({}, d, d.pid ? { pid: map(d.pid) } : {}, d.id ? { id: map(d.id) } : {}) : d;
      try { conns[pid].send({ t: 'ev', ev, d: dd, s: window.Net.snapshot(G, pid) }); } catch (e) {}
    });
  }

  function startGame() {
    stopGame(true);
    role = room.online ? 'host' : 'local';
    const g = new window.Game(room.players, {});
    G = g;
    const my = gen;
    const on = (ev, fn, adapt) => g.on(ev, (d) => {
      if (G !== g || gen !== my) return;
      const dd = adapt ? adapt(d) : d;
      fn(dd); sendAll(ev, dd);
    });
    on('turn', H.turn);
    on('reveal', H.reveal);
    on('mismatch', H.mismatch);
    on('flipback', H.flipback);
    on('trio', H.trio, (d) => ({ pid: d.pid, num: d.num, name: g.player(d.pid).name, count: g.player(d.pid).trios.length }));
    on('win', H.win, (p) => ({ id: p.id, name: p.name, trios: p.trios, avatar: p.avatar }));
    if (role === 'host') Object.keys(conns).forEach((pid) => { try { conns[pid].send({ t: 'start' }); } catch (e) {} });
    show('table');
    startDeal(); chatUi();
    g.start();
  }

  /* Invité : applique ce que l'hôte envoie */
  function guestEvent(m) {
    if (m.t === 'start') { gen++; els.clear(); $('#center').innerHTML = ''; $('#hand').innerHTML = ''; $('#end').classList.add('hidden'); role = 'guest'; show('table'); startDeal(); chatUi(); return; }
    if (m.t !== 'ev') return;
    G = new window.Net.View(m.s);
    const d = m.d;
    if (m.ev === 'win') d.trios = d.trios || [];
    H[m.ev] && H[m.ev](d);
  }

  /* ---------- Salon en ligne ---------- */
  function broadcastRoom() {
    const list = room.players.map((p) => ({ name: p.name, avatar: p.avatar, bot: p.bot }));
    Object.keys(conns).forEach((pid, i) => {
      const idx = room.players.findIndex((p) => p.id === pid);
      try { conns[pid].send({ t: 'room', code: room.code, players: list, you: idx }); } catch (e) {}
    });
  }
  function createOnline() {
    newRoom(); room.online = true; conns = {}; role = 'host';
    let tries = 0;
    const open = () => {
      if (net) net.close();
      net = window.Net.host(room.code, {
        open() { drawRoom(); show('room'); },
        error(e) { if (e && e.type === 'unavailable-id' && tries++ < 5) { room.code = mkCode(); open(); } else toast('Connexion impossible pour l\'instant'); },
        conn(c) { c.__pending = true; },
        data(c, d) {
          if (d.t === 'hello') {
            if (G && G.phase !== 'over' && G.phase !== 'idle') { c.send({ t: 'full', why: 'Partie déjà lancée' }); return; }
            if (room.players.length >= 6) { c.send({ t: 'full', why: 'Salon plein (6)' }); return; }
            const id = 'g' + (++guestN);
            room.players.push({ id, name: String(d.name || 'Joueur').slice(0, 14), avatar: CH[(d.avatar | 0) - 1] ? d.avatar | 0 : 1, bot: false });
            conns[id] = c; c.__id = id; drawRoom(); broadcastRoom();
          } else if (d.t === 'chat' && c.__id) {
            const now = Date.now(); if (now - (c.__chat || 0) < 700) return; c.__chat = now;
            const p = room.players.find((x) => x.id === c.__id); if (p) relayChat(p, d.text);
          } else if (d.t === 'act' && G && c.__id) {
            const src = d.src.type === 'hand' ? { type: 'hand', pid: backId(c.__id, d.src.pid), pos: d.src.pos } : d.src;
            G.reveal(c.__id, src);
          }
        },
        close(c) {
          const id = c.__id; if (!id) return;
          delete conns[id];
          const p = room.players.find((x) => x.id === id);
          if (G && G.phase !== 'idle' && G.phase !== 'over') { if (p) { p.bot = true; const gp = G.player(id); if (gp) gp.bot = true; } toast((p ? p.name : 'Un joueur') + ' est parti : un bot le remplace'); botStep(); }
          else { room.players = room.players.filter((x) => x.id !== id); drawRoom(); broadcastRoom(); }
        }
      });
    };
    open();
  }
  let guestN = 0;
  function joinOnline(code) {
    code = code.trim().toUpperCase();
    if (code.length < 4) { toast('Entre le code à 4 lettres'); return; }
    if (net) net.close();
    toast('Connexion…');
    net = window.Net.join(code, {
      open() { net.send({ t: 'hello', name: profile.name, avatar: profile.av }); },
      data(m) {
        if (m.t === 'full') { toast(m.why); net.close(); return; }
        if (m.t === 'chat') { showChat(m); return; }
        if (m.t === 'room') { room = { code: m.code, online: true, guest: true, players: m.players.map((p, i) => ({ id: 'r' + i, name: p.name, avatar: p.avatar, bot: p.bot })), you: m.you }; drawRoom(); show('room'); return; }
        guestEvent(m);
      },
      close() { if (role === 'guest' || (room && room.guest)) { toast('Connexion perdue'); stopGame(); show('home'); } },
      error() { toast('Partie introuvable (code ou connexion bloquée)'); }
    });
    role = 'guest';
  }

  function put(card, layer, x, y, w, o) {
    let e = els.get(card.id);
    if (!e) {
      e = document.createElement('div');
      e.className = 'card'; e.dataset.id = card.id;
      e.innerHTML = '<div class="inner"><div class="face back"><i></i></div><div class="face front"></div></div>';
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
        e.style.transform = 'translate(' + sx + 'px,' + sy + 'px) scale(.3)';
        layer.appendChild(e); void e.offsetWidth;
        e.style.transitionDelay = (dealN++ * 0.035) + 's'; e.style.opacity = '';
      } else { e.style.transitionDelay = ''; layer.appendChild(e); }
    }
    e.style.setProperty('--w', w + 'px');
    const up = o.up || G.faceUp(card.id);
    e.classList.toggle('up', up);
    e.classList.toggle('shown', G.faceUp(card.id));
    e.classList.toggle('pick', pickMap.has(card.id));
    const lift = G.faceUp(card.id);
    e.style.transform = 'translate(' + x + 'px,' + (y - (o.mine && lift ? 12 : 0) + (o.dy || 0)) + 'px) ' + (o.mine ? 'perspective(500px) rotateX(10deg) rotate(' + (o.rot || 0) + 'deg) ' : '') + 'scale(' + (lift && !o.mine ? 1.22 : 1) + ')';
    e.style.zIndex = lift ? 20 : (o.z || 1);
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
    const pos = SEATS[opp.length];
    const ow = fw * (opp.length >= 4 ? 0.12 : opp.length === 3 ? 0.15 : 0.18);
    const oh = ow * 1.4;
    let html = '';
    opp.forEach((p, i) => {
      const cx = pos[i][0] / 100 * fw, cy = pos[i][1] / 100 * fh;
      const L = p.hand.length;
      if (L) {
        const lo = [], hi = [];
        let i = 0; while (i < L) { lo.push(i); if (!G.faceUp(p.hand[i].id)) break; i++; }
        let j = L - 1; while (j > i) { hi.push(j); if (!G.faceUp(p.hand[j].id)) break; j--; }
        const off = ow * 0.5, base = hi.length ? ow + 2 : ow / 2;
        lo.forEach((k, t) => put(p.hand[k], cl, cx - base - (lo.length - 1 - t) * off, cy - oh / 2, ow, { alive, z: 2 + t }));
        hi.forEach((k, t) => put(p.hand[k], cl, cx + (base === ow / 2 ? 0 : 2) + (hi.length - 1 - t) * off, cy - oh / 2, ow, { alive, z: 2 + t }));
      }
      html += '<div class="cnt" style="left:' + cx + 'px;top:' + (cy - oh / 2 - 21) + 'px"><b class="mc"></b>' + L + '</div>';
      html += '<div class="seat' + (cur.id === p.id ? ' active' : '') + '" style="left:' + cx + 'px;top:' + (cy + oh / 2 + 3) + 'px;animation-delay:' + (i * 0.18) + 's">' +
        av(p.avatar, cur.id === p.id && G.phase === 'play' ? 'playing' : '') + '<span>' + esc(p.name.split(' ').pop()) + '</span>' + (p.trios.length ? '<i>' + p.trios.map((t) => '★' + t).join(' ') + '</i>' : '') + '</div>';
    });
    if (seats.dataset.h !== html) { seats.innerHTML = html; seats.dataset.h = html; }

    // centre
    const total = G.center.length, cols = Math.ceil(total / 2);
    const cw = Math.min(fw * 0.78 / cols - 4, fh * 0.34 / 2 / 1.4 - 3), ch = cw * 1.4;
    const x0 = fw / 2 - cols * (cw + 4) / 2, y0 = fh * 0.9 - ch - 2;
    G.center.forEach((c, i) => {
      if (!c) return;
      put(c, cl, x0 + (i % cols) * (cw + 4), y0 + Math.floor(i / cols) * (ch + 4), cw, { alive, z: 1 });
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
    const hud = $('#hud');
    hud.classList.toggle('mine', mine && G.phase === 'play');
    hud.textContent = G.phase === 'play' ? (mine ? 'À toi ! Carte ' + (G.revealed.length + 1) + ' / 3' : cur.name + ' joue… (' + G.revealed.length + '/3)') : '';
    $('#meinfo').classList.toggle('active', mine);
    const mh = av(profile.av, 'bk' + (mine && G.phase === 'play' ? ' playing' : '')) + '<span>' + esc(profile.name) + ' · ' + me.hand.length + ' cartes' + (me.trios.length ? ' · ' + me.trios.map((t) => '★' + t).join(' ') : '') + '</span>';
    if ($('#meinfo').dataset.h !== mh) { $('#meinfo').innerHTML = mh; $('#meinfo').dataset.h = mh; }
  }

  document.addEventListener('click', (e) => {
    const c = e.target.closest('.card.pick'); if (!c || !G) return;
    const src = pickMap.get(c.dataset.id);
    if (!src || G.phase !== 'play' || G.current().id !== 'me') return;
    if (role === 'guest') net.send({ t: 'act', src }); else G.reveal('me', src);
  });

  function botStep() {
    clearTimeout(botTimer);
    if (!G || role === 'guest' || G.phase !== 'play') return;
    const g = G, p = g.current();
    if (!p.bot) return;
    botTimer = setTimeout(() => {
      if (G !== g || g.phase !== 'play' || g.current() !== p) return;
      const mv = g.legalMoves(p.id);
      if (!mv.length) return;
      let pickd = null;
      if (g.revealed.length) {
        const t = g.revealed[g.revealed.length - 1].card.num;
        pickd = mv.find((m) => m.type === 'hand' && m.pid === p.id && g.cardAt(m).num === t);
      }
      if (!pickd) pickd = mv[Math.floor(Math.random() * mv.length)];
      g.reveal(p.id, pickd);
      if (G === g && g.phase === 'play' && g.current() === p) botStep();
    }, 1000);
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
  function endScreen(p) {
    const win = p.id === 'me';
    const avn = win ? profile.av : (p.avatar || 1), c = CH[avn - 1];
    const trios = (p.trios || []).map((t) => '<i style="background:' + CH[t - 1].a + '">' + t + '</i>').join('');
    $('#end').innerHTML = '<div class="victory" style="--a:' + c.a + ';--b:' + c.b + '"><div class="vrays"></div><div class="vspot"></div>' +
      '<div class="vtrophy">🏆</div><div class="vfig">' + av(avn, 'playing') + '</div>' +
      '<div class="vname">' + (win ? 'TU GAGNES !' : esc(p.name) + ' gagne !') + '</div>' +
      '<p class="vsub">' + ((p.trios || []).includes(7) ? 'Trio de 7 : victoire immédiate !' : '3 trios') + '</p><div class="vtrios">' + trios + '</div>' +
      (role === 'guest' ? '<p class="vsub">L\'hôte peut relancer une partie.</p>' : '<button id="e-again" class="big neon" type="button">Rejouer</button>') + '<button id="e-home" class="big ghost" type="button">Accueil</button></div>';
    $('#end').classList.remove('hidden');
    confetti(); setTimeout(confetti, 900); setTimeout(confetti, 1800);
    if ($('#e-again')) $('#e-again').onclick = () => { $('#end').classList.add('hidden'); startGame(); };
    $('#e-home').onclick = () => { stopGame(); show('home'); };
  }

  function checkVersion() {
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json()).then((j) => { if (j.v !== VERSION && !G) location.reload(); }).catch(() => {});
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkVersion(); });
  setInterval(checkVersion, 60000); checkVersion();
  const vf = document.querySelector('.foot'); if (vf) vf.textContent += ' · v' + VERSION;
  window.addEventListener('resize', () => render());
  if (profile) drawChip(); else { profile = { name: '', av: 1 }; openProfile(); profile = null; }
  const q = new URLSearchParams(location.search).get('g');
  if (q) $('#join-code').value = q.toUpperCase();
  if (!profile) { /* profil demandé à l'ouverture */ }
  window.TP = { get G() { return G; }, render };
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
