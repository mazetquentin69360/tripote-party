/* v64 : amis — chacun a un code personnel à partager (pas de compte). La demande d'ami et l'invitation passent en direct d'un téléphone à l'autre :
   les deux doivent avoir le jeu ouvert. La liste reste sur ce téléphone (tp_friends). */
(function () {
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', RX = /^[A-HJ-NP-Z2-9]{8}$/, ID = 'tripoteparty-ami-';
  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let H = null, peer = null, ready = false, mode = 'list', adding = false, pending = '', armed = '', popOpen = false, viewing = '', waitMsg = ''; const last = {};
  function myCode() {
    let c = read('tp_me_code', ''); if (RX.test(c)) return c;
    const a = new Uint32Array(8); try { crypto.getRandomValues(a); } catch (e) { for (let i = 0; i < 8; i++) a[i] = Math.random() * 4e9; }
    c = Array.from(a, (x) => ABC[x % ABC.length]).join(''); write('tp_me_code', c); return c;
  }
  const clean = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const pretty = (c) => c.slice(0, 4) + '-' + c.slice(4);
  const list = () => { const l = read('tp_friends', []); return Array.isArray(l) ? l.filter((f) => f && RX.test(f.code)).slice(0, 30) : []; };
  function put(code, patch) { const l = list(); let f = l.find((x) => x.code === code); if (!f) { if (l.length >= 30) return false; f = { code, name: 'Ami ' + code.slice(0, 4), av: 0, ok: false }; l.push(f); } Object.assign(f, patch || {}); write('tp_friends', l); return true; }
  const drop = (code) => write('tp_friends', list().filter((f) => f.code !== code));
  const who = (d) => ({ name: String(d.name || 'Joueur').replace(/[<>]/g, '').slice(0, 14), av: Number.isInteger(d.av) && d.av > 0 && d.av < 1000 ? d.av : 13 });
  const me = (t, extra) => { const p = H.get() || {}; return Object.assign({ t, from: myCode(), name: p.name || 'Joueur', av: p.av || 13 }, extra || {}); };

  /* ---------- liaison ---------- */
  function listen() {
    if (peer || !H || !H.get() || !(window.Peer || window.TP_LOOP) || !window.Net || !window.Net.peer) return;
    try {
      const p = window.Net.peer(ID + myCode()); peer = p;
      p.on('open', () => { ready = true; });
      p.on('connection', (c) => c.on('data', (d) => receive(d, c)));
      p.on('disconnected', () => { if (peer === p) { try { p.reconnect(); } catch (e) { reset(); } } });
      p.on('error', (e) => { if (e && e.type === 'peer-unavailable') return; if (peer === p) { reset(); setTimeout(listen, 15000); } });
    } catch (e) { peer = null; }
  }
  function reset() { try { peer && peer.destroy(); } catch (e) {} peer = null; ready = false; }
  /* envoie un message à un ami ; done(false) s'il ne répond pas */
  function send(code, msg, done) {
    listen(); let over = false, tries = 0;
    const end = (ok) => { if (over) return; over = true; if (done) done(ok); };
    const go = () => {
      if (!peer || !ready) { if (tries++ < 25) { setTimeout(go, 200); return; } end(false); return; }
      try {
        const c = peer.connect(ID + code, { reliable: true });
        c.on('data', (d) => receive(d, c));
        c.on('open', () => { try { c.send(msg); end(true); } catch (e) { end(false); } });
        setTimeout(() => end(false), 8000);
      } catch (e) { end(false); }
    };
    go();
  }
  /* v1.7 : un ami est « en ligne » si son jeu répond (donc s'il est ouvert chez lui) */
  const online = {}; let watch = 0;
  const myLook = () => { const p = H.get(); return p && window.TPCos ? TPCos.pack(p) : ''; };
  const safeLook = (s) => String(s || '').split('~').filter((id) => /^[a-z0-9]{2,12}$/.test(id) && window.TPCos && TPCos.byId.hasOwnProperty(id)).slice(0, 7).join('~');
  function seenNow(code, yes) { const was = online[code]; online[code] = { on: yes, at: Date.now() }; if (!was || was.on !== yes) redraw(); }
  function ping(code) {
    listen(); let over = false, tries = 0, c = null;
    const end = (ok) => { if (over) return; over = true; seenNow(code, ok); setTimeout(() => { try { c && c.close && c.close(); } catch (e) {} }, 2500); };
    const go = () => {
      if (!peer || !ready) { if (tries++ < 25) { setTimeout(go, 200); return; } return; }
      try { c = peer.connect(ID + code, { reliable: true }); c.on('data', (d) => receive(d, c)); c.on('open', () => { try { c.send(me('ping', { look: myLook() })); end(true); } catch (e) { end(false); } }); setTimeout(() => end(false), 6000); } catch (e) { end(false); }
    };
    go();
  }
  const pingAll = () => list().filter((f) => f.ok).forEach((f) => ping(f.code));
  function startWatch() { clearInterval(watch); pingAll(); watch = setInterval(() => { const el = root(); if (!el || el.classList.contains('hidden')) { clearInterval(watch); watch = 0; return; } pingAll(); }, 15000); }
  const state = (f) => { const s = online[f.code]; return !s ? ['wait', '… recherche'] : s.on ? ['on', '🟢 En ligne'] : ['off', '⚫ Hors ligne']; };
  const lookOf = (f) => safeLook(f.look || (f.prof && f.prof.look) || '');
  function receive(d, c) {
    if (!d || typeof d !== 'object' || !RX.test(d.from || '') || d.from === myCode()) return;
    const w = who(d), known = list().find((f) => f.code === d.from);
    if (d.t === 'ping' || d.t === 'pong') {
      if (!known || !known.ok) return;
      put(d.from, { name: w.name, av: w.av, look: safeLook(d.look) });
      if (d.t === 'ping' && Date.now() - (last['g' + d.from] || 0) > 1500) { last['g' + d.from] = Date.now(); try { c.send(me('pong', { look: myLook() })); } catch (e) {} }
      seenNow(d.from, true); redraw(); return;
    }
    if (d.t === 'prof') { if (known && known.ok && Date.now() - (last['p' + d.from] || 0) > 1500) { last['p' + d.from] = Date.now(); try { c.send(me('profr', { prof: card() })); } catch (e) {} } return; }
    if (d.t === 'profr') { const p = safeCard(d.prof); if (known && known.ok && p) { put(d.from, { name: w.name, av: w.av, prof: p, look: p.look, profAt: Date.now() }); online[d.from] = { on: true, at: Date.now() }; if (viewing === d.from) waitMsg = ''; redraw(); if (window.TPSeason) TPSeason.refresh(); } return; }
    if (d.t === 'add') {
      if (known) { put(d.from, { name: w.name, av: w.av, ok: true }); try { c.send(me('added')); } catch (e) {} redraw(); return; }
      if (Date.now() - (last['a' + d.from] || 0) < 20000) return; last['a' + d.from] = Date.now();
      popup(w, 'veut t\'ajouter en ami', 'Accepter', () => { if (!put(d.from, { name: w.name, av: w.av, ok: true })) { H.toast('30 amis maximum'); return; } try { c.send(me('added')); } catch (e) {} send(d.from, me('added')); H.toast(w.name + ' est ton ami'); if (window.TPTr) TPTr.flag('friend'); redraw(); });
    } else if (d.t === 'added' && known) { const first = !known.ok; put(d.from, { name: w.name, av: w.av, ok: true }); if (first) { H.toast('🤝 ' + w.name + ' est ton ami'); if (window.TPTr) TPTr.flag('friend'); } redraw(); }
    else if (d.t === 'inv' && known) {
      const room = clean(d.room); if (!/^[A-Z0-9]{4,6}$/.test(room)) return;
      put(d.from, { name: w.name, av: w.av, ok: true });
      if (H.here(room)) return;
      if (Date.now() - (last['i' + d.from] || 0) < 6000) return; last['i' + d.from] = Date.now();
      popup(w, 't\'invite à jouer' + (H.busy() ? ' (tu quitteras ta partie)' : ''), 'Rejoindre', () => { close(); H.join(room); }, lookOf(known));
    }
  }
  function popup(w, text, yes, fn, known) {
    if (popOpen) return; popOpen = true;
    const b = document.createElement('div'); b.id = 'frpop'; if (H.busy()) b.className = 'mini'; /* en partie : bandeau en haut, le jeu reste jouable */
    b.innerHTML = '<div class="frbox">' + H.av(w.av, known && window.TPCos ? TPCos.classes(known) : '') + '<p><b>' + (window.TPCos ? TPCos.nm(w.name, known) : H.esc(w.name)) + '</b> ' + text + '</p><div><button type="button" class="big ghost small" data-r="0">Non</button><button type="button" class="big neon small" data-r="1">' + yes + '</button></div></div>';
    const shut = () => { popOpen = false; b.remove(); };
    b.onclick = (e) => { const x = e.target.closest('[data-r]'); if (!x) return; shut(); if (x.dataset.r === '1') fn(); };
    document.body.appendChild(b); if (window.TPMusic) TPMusic.sfx('match'); setTimeout(() => { if (b.isConnected) shut(); }, 45000);
  }
  function invite(code) {
    const room = H.room(); const f = list().find((x) => x.code === code); if (!f) return;
    if (!room) { pending = code; close(); H.create(); return; }
    H.toast('Invitation envoyée à ' + f.name + '…');
    send(code, me('inv', { room }), (ok) => { H.toast(ok ? '✅ ' + f.name + ' a reçu ton invitation' : f.name + ' n\'a pas le jeu ouvert : envoie-lui le code ' + room); });
  }
  /* ---------- profil d'un ami (v72) ---------- */
  const card = () => TPProfile.card(), safeCard = (p) => TPProfile.safeCard(p);
  function look(code) {
    viewing = code; waitMsg = 'Chargement…'; draw();
    const fail = () => { if (viewing === code && waitMsg) { waitMsg = 'Profil pas à jour : ton ami doit avoir le jeu ouvert, en dernière version.'; redraw(); } };
    send(code, me('prof'), (ok) => { if (!ok) fail(); else setTimeout(fail, 6000); });
  }
  function profHtml(f) {
    const st = state(f); return '<div class="sheet setsheet mpsheet frsheet frprof"><h3>👤 Profil de ton ami</h3><p class="fronline fr-' + st[0] + '">' + st[1] + '</p>' + TPProfile.view(f.prof || (lookOf(f) ? { look: lookOf(f) } : null), f.name, f.av || 13) +
      '<p class="tdesc frwait">' + (waitMsg || '✅ À jour') + (waitMsg && f.prof && f.profAt ? '<br>Vu le ' + new Date(f.profAt).toLocaleDateString('fr-FR') : '') + '</p><button type="button" class="big neon small" data-f="back">Retour aux amis</button></div>';
  }

  /* ---------- fenêtre ---------- */
  const root = () => document.getElementById('friends');
  function redraw() { const el = root(); if (el && !el.classList.contains('hidden')) draw(); }
  function draw() {
    const el = root(), l = list(), keep = el.querySelector('#fr-in') ? el.querySelector('#fr-in').value : '', focus = document.activeElement && document.activeElement.id === 'fr-in';
    const order = (f) => (!f.ok ? 2 : online[f.code] && online[f.code].on ? 0 : 1);
    const friends = l.length ? '<ul class="frl">' + l.slice().sort((a, b) => order(a) - order(b)).map((f) => { const st = state(f), lk = lookOf(f); return '<li class="' + (f.ok ? 'fr-' + st[0] : '') + '"><button type="button" class="frview"' + (f.ok ? ' data-view="' + f.code + '"' : '') + '>' + H.av(f.av || 13, window.TPCos ? TPCos.classes(lk) : '') + '<span><b>' + (window.TPCos ? TPCos.nm(f.name, lk) : H.esc(f.name)) + '</b><small>' + (f.ok ? '<u class="frst">' + st[1] + '</u> · Voir le profil ›' : '⏳ pas encore confirmé') + '</small></span></button>' + (f.ok ? '' : '<button type="button" data-ask="' + f.code + '">Redemander</button>') + '<button type="button" class="go" data-inv="' + f.code + '">🎮 Inviter</button><button type="button" class="rm' + (armed === f.code ? ' arm' : '') + '" data-del="' + f.code + '" aria-label="Retirer">' + (armed === f.code ? 'Retirer ?' : '✕') + '</button></li>'; }).join('') + '</ul>' : '<p class="tdesc frnone">Aucun ami pour l\'instant.</p>';
    /* v66 : la liste d'abord ; le code et la saisie n'apparaissent qu'avec « Ajouter un ami » */
    const add = !adding ? '<button type="button" class="big neon" data-f="open-add">➕ Ajouter un ami</button>' :
      '<div class="fradd"><div class="frme"><small>Mon code ami</small><strong translate="no">' + pretty(myCode()) + '</strong><div><button type="button" data-f="copy">📋 Copier</button><button type="button" data-f="share">📤 Envoyer</button></div></div>' +
      '<div class="stin"><input id="fr-in" maxlength="9" placeholder="Code de ton ami" autocomplete="off" autocapitalize="characters"><button type="button" data-f="add">Ajouter</button></div>' +
      '<p class="tdesc">Envoie ton code, ou entre le sien. Vous devez avoir tous les deux le jeu ouvert.</p><button type="button" class="big ghost small" data-f="no-add">Annuler</button></div>';
    const seen = viewing && l.find((x) => x.code === viewing);
    if (seen) { const was = el.querySelector('.frprof'), sc = was ? was.scrollTop : 0; el.innerHTML = profHtml(seen); el.querySelector('.sheet').scrollTop = sc; return; }
    el.innerHTML = '<div class="sheet setsheet frsheet"><h3>👥 ' + (mode === 'invite' ? 'Jouer avec un ami' : 'Mes amis') + (l.length ? ' <small>' + l.length + '</small>' : '') + '</h3>' + friends + add +
      (l.length && !adding ? '<p class="tdesc">Pour inviter, ton ami doit avoir le jeu ouvert.</p>' : '') + '<button type="button" class="big ghost small" data-f="close">Fermer</button></div>';
    const i = el.querySelector('#fr-in'); if (i) { i.value = keep; if (focus) i.focus(); }
  }
  function open(m) { if (!H.get()) { H.edit(); return; } mode = m || 'list'; viewing = ''; adding = false; armed = ''; pending = ''; listen(); root().classList.remove('hidden'); draw(); startWatch(); }
  function close() { const el = root(); if (el) el.classList.add('hidden'); }
  function ask(code) { send(code, me('add'), (ok) => H.toast(ok ? 'Demande envoyée' : 'Ton ami n\'a pas le jeu ouvert : réessaie quand il y est')); }
  document.addEventListener('click', (e) => {
    const el = root(); if (!el || !e.target.closest || !e.target.closest('#friends')) return;
    if (e.target === el) { close(); return; }
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    const text = 'Mon code ami Tripote Party : ' + pretty(myCode()) + ' · ' + location.href.split('?')[0];
    if (d.f === 'close') close();
    else if (d.f === 'open-add') { adding = true; draw(); const x = el.querySelector('.fradd'); if (x) x.scrollIntoView({ block: 'nearest' }); }
    else if (d.f === 'no-add') { adding = false; draw(); }
    else if (d.f === 'copy') { const ko = () => H.toast('Note le code : ' + pretty(myCode())); try { navigator.clipboard.writeText(pretty(myCode())).then(() => H.toast('Code copié'), ko); } catch (x) { ko(); } }
    else if (d.f === 'share') { if (navigator.share) navigator.share({ text }).catch(() => {}); else { try { navigator.clipboard.writeText(text); H.toast('Message copié : envoie-le à ton ami'); } catch (x) { H.toast('Note le code : ' + pretty(myCode())); } } }
    else if (d.f === 'add') { const c = clean(el.querySelector('#fr-in').value); if (!RX.test(c)) { H.toast('Le code ami a 8 caractères'); return; } if (c === myCode()) { H.toast('C\'est ton propre code'); return; } if (!put(c)) { H.toast('30 amis maximum'); return; } el.querySelector('#fr-in').value = ''; adding = false; draw(); ask(c); }
    else if (d.f === 'back') { viewing = ''; draw(); }
    else if (d.view) look(d.view);
    else if (d.ask) ask(d.ask);
    else if (d.inv) invite(d.inv);
    else if (d.del) { if (armed === d.del) { drop(d.del); armed = ''; } else armed = d.del; draw(); }
  });
  window.TPFriends = {
    init(h) { H = h; setTimeout(listen, 1500); setInterval(listen, 8000); },
    open, close, myCode, list,
    /* v1.2 : classement entre amis */
    people: () => list().filter((f) => f.ok).map((f) => ({ look: lookOf(f), name: f.name, av: f.av, at: f.profAt, data: f.prof ? safeCard(f.prof) : null })),
    refreshAll() { list().filter((f) => f.ok).forEach((f) => send(f.code, me('prof'))); },
    av: (n, x) => H.av(n, x), myAv: () => (H.get() || {}).av,
    /* appelé quand le salon est prêt : envoie l'invitation en attente */
    roomReady() { if (pending) { const c = pending; pending = ''; invite(c); } }
  };
})();
