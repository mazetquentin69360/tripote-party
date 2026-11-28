/* Tripote Party – interface. Étape 1 : profil, salon, table, bots. (Jeu en ligne : étape suivante.) */
(function () {
  const $ = (s) => document.querySelector(s);
  const CH = window.CARDS;
  const SEATS = {
    1: [[50, 24]],
    2: [[24, 28], [76, 28]],
    3: [[15, 46], [50, 20], [85, 46]],
    4: [[12, 50], [36, 20], [64, 20], [88, 50]],
    5: [[10, 54], [26, 26], [50, 14], [74, 26], [90, 54]]
  };
  let profile = null;
  try { profile = JSON.parse(localStorage.getItem('tp_profile')); } catch (e) {}
  let room = null, G = null, els = new Map(), pickMap = new Map(), botTimer = 0, gen = 0;

  const saveProfile = () => { try { localStorage.setItem('tp_profile', JSON.stringify(profile)); } catch (e) {} };
  const av = (n) => '<span class="av">' + window.artSvg(n, '30 0 140 150') + '</span>';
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
    $('#room-players').innerHTML = room.players.map((p, i) =>
      '<li>' + av(p.avatar) + '<span>' + esc(p.name) + '</span>' + (p.bot ? '<button data-rm="' + i + '" type="button">Retirer</button>' : '<small>toi</small>') + '</li>').join('');
    const n = room.players.length;
    $('#room-note').textContent = n < 3 ? 'Il faut au moins 3 joueurs (' + n + '/6)' : n + '/6 joueurs';
    $('#btn-start').style.opacity = n < 3 ? .4 : 1;
  }
  $('#room-players').addEventListener('click', (e) => {
    const b = e.target.closest('[data-rm]'); if (!b) return;
    room.players.splice(+b.dataset.rm, 1); drawRoom();
  });
  $('#btn-create').onclick = () => { newRoom(); drawRoom(); show('room'); };
  $('#btn-bots').onclick = () => { newRoom(); addBot(); addBot(); addBot(); startGame(); };
  $('#btn-addbot').onclick = () => { addBot(); drawRoom(); };
  $('#btn-join').onclick = () => toast('Rejoindre en ligne : pas encore prêt');
  $('#btn-copy').onclick = () => {
    const link = location.href.split('?')[0] + '?g=' + room.code;
    try { navigator.clipboard.writeText(link); } catch (e) {}
    toast('Lien copié (il ne marchera qu\'en ligne, bientôt)');
  };
  $('#btn-start').onclick = () => { if (room.players.length < 3) { toast('Il faut 3 joueurs minimum'); return; } startGame(); };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) { stopGame(); show(b.dataset.go); } });
  $('#btn-quit').onclick = () => { stopGame(); show('home'); };

  /* ---------- Table ---------- */
  function stopGame() { gen++; G = null; clearTimeout(botTimer); els.clear(); $('#center').innerHTML = ''; $('#hand').innerHTML = ''; $('#seats').innerHTML = ''; $('#end').classList.add('hidden'); }

  function startGame() {
    stopGame();
    const g = new window.Game(room.players, {});
    G = g;
    const my = gen;
    const on = (ev, fn) => g.on(ev, (d) => { if (G === g && gen === my) fn(d); });
    on('turn', () => { render(); botStep(); });
    on('reveal', () => render());
    on('mismatch', () => { toast(['Raté !', 'Aïe !', 'Pas de chance !', 'Oups !'][Math.floor(Math.random() * 4)]); document.body.classList.add('wobble'); setTimeout(() => document.body.classList.remove('wobble'), 500); if (navigator.vibrate) navigator.vibrate(60); render(); });
    on('flipback', () => render());
    on('trio', (d) => {
      render();
      const p = g.player(d.pid);
      window.playTrio(d.num, p.id === 'me' ? 'Tu' : p.name, () => { if (G === g) g.resume(); });
    });
    on('win', (p) => endScreen(p));
    show('table');
    g.start();
  }

  function put(card, layer, x, y, w, o) {
    let e = els.get(card.id);
    if (!e) {
      const c = CH[card.num - 1];
      e = document.createElement('div');
      e.className = 'card'; e.dataset.id = card.id;
      e.innerHTML = '<div class="inner"><div class="face back"><i></i></div><div class="face front" style="--a:' + c.a + ';--b:' + c.b + '">' +
        window.artSvg(card.num) + '<b class="num">' + card.num + '</b><em>' + c.name + '</em></div></div>';
      els.set(card.id, e);
    }
    if (e.parentNode !== layer) layer.appendChild(e);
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
      if (p.hand.length) {
        const lo = p.hand[0], hi = p.hand[p.hand.length - 1];
        if (p.hand.length === 1) put(lo, cl, cx - ow / 2, cy - oh / 2, ow, { alive, z: 2 });
        else { put(lo, cl, cx - ow - 2, cy - oh / 2, ow, { alive, z: 2 }); put(hi, cl, cx + 2, cy - oh / 2, ow, { alive, z: 2 }); }
      }
      html += '<div class="seat' + (cur.id === p.id ? ' active' : '') + '" style="left:' + cx + 'px;top:' + (cy + oh / 2 + 3) + 'px">' +
        av(p.avatar) + '<span>' + esc(p.name.split(' ').pop()) + '</span><i>' + p.hand.length + ' cartes' + (p.trios.length ? ' · ' + p.trios.map((t) => '★' + t).join(' ') : '') + '</i></div>';
    });
    seats.innerHTML = html;

    // centre
    const total = G.center.length, cols = Math.ceil(total / 2);
    const cw = Math.min(fw * 0.78 / cols - 4, fh * 0.4 / 2 / 1.4 - 3), ch = cw * 1.4;
    const x0 = fw / 2 - cols * (cw + 4) / 2, y0 = fh * 0.8 - ch - 2;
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
    $('#meinfo').innerHTML = av(profile.av) + '<span>' + esc(profile.name) + (me.trios.length ? ' · ' + me.trios.map((t) => '★' + t).join(' ') : '') + '</span>';
  }

  document.addEventListener('click', (e) => {
    const c = e.target.closest('.card.pick'); if (!c || !G) return;
    const src = pickMap.get(c.dataset.id);
    if (src && G.phase === 'play' && G.current().id === 'me') { G.reveal('me', src); }
  });

  function botStep() {
    clearTimeout(botTimer);
    if (!G || G.phase !== 'play') return;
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
    if (p.id === 'me') confetti();
    const win = p.id === 'me';
    $('#end').innerHTML = '<div class="sheet end"><big>' + (win ? 'TU GAGNES !' : esc(p.name) + ' gagne') + '</big>' +
      '<p>' + (p.trios.includes(7) ? 'Trio de 7 !' : '3 trios : ' + p.trios.map((t) => '★' + t).join(' ')) + '</p>' +
      '<button id="e-again" class="big neon" type="button">Rejouer</button><button id="e-home" class="big ghost" type="button">Accueil</button></div>';
    $('#end').classList.remove('hidden');
    $('#e-again').onclick = () => { $('#end').classList.add('hidden'); startGame(); };
    $('#e-home').onclick = () => { stopGame(); show('home'); };
  }

  window.addEventListener('resize', () => render());
  if (profile) drawChip(); else { profile = { name: '', av: 1 }; openProfile(); profile = null; }
  const q = new URLSearchParams(location.search).get('g');
  if (q) $('#join-code').value = q.toUpperCase();
  if (!profile) { /* profil demandé à l'ouverture */ }
  window.TP = { get G() { return G; }, render };
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
