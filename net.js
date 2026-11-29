/* Réseau de Tripote Party : connexion directe entre téléphones (PeerJS, gratuit, sans compte).
   L'hôte fait tourner la partie ; les invités reçoivent une vue où les cartes cachées n'ont pas de chiffre. */
(function () {
  /* Faux PeerJS pour les tests (deux onglets du même navigateur). Actif seulement si window.TP_LOOP. */
  class FakePeer {
    constructor(id) {
      this.id = id || 'x' + Math.random().toString(36).slice(2, 8);
      this.h = {}; this.conns = {};
      this.ch = new BroadcastChannel('tp-loop');
      this.ch.onmessage = (m) => this.recv(m.data);
      setTimeout(() => this.emit('open', this.id), 20);
    }
    on(e, f) { this.h[e] = f; return this; }
    emit(e, d) { this.h[e] && this.h[e](d); }
    mk(cid, other) {
      const c = { peer: other, h: {}, on(e, f) { this.h[e] = f; return this; }, close: () => this.ch.postMessage({ k: 'close', to: other, from: this.id, cid }), send: (d) => this.ch.postMessage({ k: 'data', to: other, from: this.id, cid, d: JSON.parse(JSON.stringify(d)) }) };
      this.conns[cid] = c; return c;
    }
    connect(to) {
      const cid = Math.random().toString(36).slice(2);
      const c = this.mk(cid, to);
      this.ch.postMessage({ k: 'conn', to, from: this.id, cid });
      return c;
    }
    recv(m) {
      if (m.to !== this.id) return;
      if (m.k === 'conn') { const c = this.mk(m.cid, m.from); this.emit('connection', c); setTimeout(() => { this.ch.postMessage({ k: 'ack', to: m.from, from: this.id, cid: m.cid }); c.h.open && c.h.open(); }, 10); }
      else if (m.k === 'ack') { const c = this.conns[m.cid]; c && c.h.open && c.h.open(); }
      else if (m.k === 'data') { const c = this.conns[m.cid]; c && c.h.data && c.h.data(m.d); }
      else if (m.k === 'close') { const c = this.conns[m.cid]; c && c.h.close && c.h.close(); }
    }
    destroy() { Object.values(this.conns).forEach((c) => c.close()); this.ch.close(); }
  }
  const P = () => (window.TP_LOOP ? FakePeer : window.Peer);
  const PREFIX = 'tripoteparty-';
  const ICE = { config: { iceServers: [
    { urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:global.stun.twilio.com:3478' },
    { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' },
    { urls: ['turn:openrelay.metered.ca:80', 'turn:openrelay.metered.ca:443', 'turns:openrelay.metered.ca:443?transport=tcp'], username: 'openrelayproject', credential: 'openrelayproject' }
  ] } };

  /* Vue d'un invité : même interface que Game (lecture seule). */
  class View {
    constructor(s) { Object.assign(this, s); }
    current() { return this.players[this.turn]; }
    player(id) { return this.players.find((p) => p.id === id); }
    faceUp(id) { return this.faceIds.includes(id); }
    idx(pid, pos) { return this.revealed.filter((r) => r.src.type === 'hand' && r.src.pid === pid && r.src.pos === pos).length; }
    cardAt(src) {
      if (src.type === 'center') return this.center[src.idx] || null;
      const p = this.player(src.pid);
      if (!p || !p.hand.length) return null;
      const L = p.hand.length, lo = this.idx(p.id, 'lo'), hi = this.idx(p.id, 'hi');
      if (src.pos === 'lo') return lo < L - hi ? p.hand[lo] : null;
      return L - lo - hi >= 2 ? p.hand[L - 1 - hi] : null;
    }
    legalMoves(pid) { return pid === 'me' ? this.legal : []; }
  }

  /* Instantané d'une partie pour un joueur (vid = son identifiant côté hôte). */
  function snapshot(g, vid) {
    const map = (id) => (id === vid ? 'me' : id === 'me' ? 'host' : id);
    const back = (id) => (id === 'me' ? vid : id === 'host' ? 'me' : id);
    const ms = (s) => (s.type === 'hand' ? { type: 'hand', pid: map(s.pid), pos: s.pos } : s);
    const faceIds = [];
    const show = (c, own) => {
      if (!c) return null;
      if (own || g.faceUp(c.id)) { if (g.faceUp(c.id)) faceIds.push(c.id); return { id: c.id, num: c.num }; }
      return { id: c.id, num: 0 };
    };
    return {
      players: g.players.map((p) => ({ id: map(p.id), name: p.name, avatar: p.avatar, bot: p.bot, trios: p.trios, team: p.team, fr: p.fr, ti: p.ti, hand: p.hand.map((c) => show(c, p.id === vid)) })),
      center: g.center.map((c) => show(c, false)),
      turnMs: g.opts ? g.opts.turnMs : 30000,
      revealed: g.revealed.map((r) => ({ src: ms(r.src), card: { id: r.card.id, num: r.card.num }, by: map(r.by) })),
      faceIds, teams: !!g.teams, teamWin: g.teamWin == null ? null : g.teamWin, turn: g.turn, phase: g.phase, winner: g.winner ? map(g.winner) : null,
      legal: g.legalMoves(vid).map(ms), _back: null
    };
  }

  function host(code, h) {
    const peer = new (P())(PREFIX + code, Object.assign({}, ICE, window.TP_PEEROPTS || {}));
    peer.on('open', () => h.open && h.open());
    peer.on('error', (e) => h.error && h.error(e));
    /* Si le serveur d'annuaire nous perd (téléphone qui dort, réseau instable), on se reconnecte : sinon le code ne marche plus pour les autres. */
    peer.on('disconnected', () => { const retry = () => { if (peer.destroyed) return; try { peer.reconnect(); } catch (e) {} setTimeout(() => { if (peer.disconnected && !peer.destroyed) retry(); }, 3000); }; retry(); });
    peer.on('connection', (c) => {
      c.on('open', () => h.conn && h.conn(c));
      c.on('data', (d) => h.data && h.data(c, d));
      c.on('close', () => h.close && h.close(c));
      c.on('error', () => {});
    });
    /* au retour sur le jeu : on redevient joignable tout de suite */
    return { wake() { if (peer.disconnected && !peer.destroyed) { try { peer.reconnect(); } catch (e) {} } }, close() { try { peer.destroy(); } catch (e) {} } };
  }

  function join(code, h) {
    let peer = null, conn = null, done = false, tries = 0, dead = false;
    const fail = (e) => { if (!done && !dead) { done = true; clearTimeout(to); try { peer.destroy(); } catch (x) {} h.error && h.error(e); } };
    const to = setTimeout(() => fail({ type: 'timeout' }), 22000);
    const start = () => {
      peer = new (P())(undefined, Object.assign({}, ICE, window.TP_PEEROPTS || {}));
      peer.on('open', () => {
        if (conn) return; /* l'annuaire peut se reconnecter : ne pas ouvrir une 2e liaison */
        conn = peer.connect(PREFIX + code, { reliable: true });
        conn.on('open', () => { done = true; clearTimeout(to); h.open && h.open(); });
        conn.on('data', (d) => h.data && h.data(d));
        conn.on('close', () => { if (!dead) h.close && h.close(); });
        conn.on('error', fail);
      });
      peer.on('error', (e) => { if (!done && e && e.type === 'peer-unavailable' && tries++ < 10 && !dead) { try { peer.destroy(); } catch (x) {} setTimeout(start, 1500); } else if (!done) fail(e); });
    };
    start();
    return { _c: () => conn, send(d) { conn && conn.send(d); }, close() { dead = true; clearTimeout(to); try { peer.destroy(); } catch (e) {} } };
  }

  window.Net = { host, join, View, snapshot, peer: (id) => new (P())(id, ICE) };
})();
