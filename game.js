/* Règles de Tripote Party (moteur sans interface).
   Règles données par Quentin :
   - 36 cartes (1 à 12, 3 exemplaires), distribuées : 3 joueurs = 9, 4 = 7, 5 = 6, 6 = 5. Le reste forme le centre.
   - Chaque main est rangée du plus petit au plus grand.
   - À son tour : on retourne une carte à la fois : la plus petite ou la plus grande d'un autre joueur (redemander la plus petite donne la suivante), ou une carte du centre.
     Les cartes identiques déjà dans sa propre main comptent dans le trio.
   - Si la carte est différente de la précédente, le tour s'arrête. Trois cartes identiques = un trio.
   - Toutes les cartes restent visibles 3,2 s, puis se retournent ; le joueur suivant ne joue qu'après.
   - Gagne : 3 trios, ou le trio de 7 tout de suite. */
(function () {
  const DEAL = { 3: 9, 4: 7, 5: 6, 6: 5 };
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  class Game {
    constructor(players, opts) {
      this.opts = Object.assign({ handMs: 3200, centerMs: 3200, ownAnytime: false, turnMs: 30000 }, opts || {});
      this.players = players.map((p) => ({ id: p.id, name: p.name, avatar: p.avatar, bot: !!p.bot, hand: [], trios: [], team: p.team, fr: p.fr, ti: p.ti }));
      this.teams = !!this.opts.teams; this.teamWin = null;
      this.listeners = {};
      this.center = [];
      this.revealed = [];
      this.locked = new Set();
      this.turn = 0;
      this.phase = 'idle';
      this.winner = null;
    }
    /* Sauvegarde / reprise (si le téléphone recharge la page en pleine partie) */
    serialize() { return { players: this.players.map((p) => ({ id: p.id, name: p.name, avatar: p.avatar, bot: p.bot, hand: p.hand, trios: p.trios, team: p.team, fr: p.fr, ti: p.ti })), center: this.center, turn: this.turn, winner: this.winner, opts: { turnMs: this.opts.turnMs, teams: this.opts.teams } }; }
    static restore(j, opts) {
      const g = new Game(j.players, Object.assign({}, opts || {}, j.opts || {}));
      g.players.forEach((p, i) => { p.hand = j.players[i].hand; p.trios = j.players[i].trios; });
      g.center = j.center; g.turn = j.turn; g.winner = null; g.phase = 'play'; g.revealed = [];
      return g;
    }
    on(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); return this; }
    emit(ev, d) { (this.listeners[ev] || []).forEach((f) => f(d)); }

    start() {
      const n = this.players.length;
      const deck = [];
      let id = 0;
      for (let num = 1; num <= 12; num++) for (let k = 0; k < 3; k++) deck.push({ id: 'c' + (id++), num });
      const per = DEAL[n];
      /* Jamais 3 cartes identiques dans la même main : on remélange jusqu'à ce que ce soit bon. */
      /* Paires rares : au plus 1 paire par main, et peu de paires en tout (parfois un peu plus, pour que ce reste possible). */
      const maxPairs = Math.floor(n / 3) + (Math.random() < .3 ? 1 : 0);
      let best = null, bestScore = 1e9;
      for (let tries = 0; tries < 3000; tries++) {
        shuffle(deck);
        let ok = true, pairs = 0;
        for (let i = 0; i < n && ok; i++) { const c = {}; let hp = 0; for (const k of deck.slice(i * per, (i + 1) * per)) { c[k.num] = (c[k.num] || 0) + 1; if (c[k.num] > 2) { ok = false; break; } if (c[k.num] === 2) hp++; } if (hp > 1) pairs += 5; pairs += hp; }
        if (!ok) continue;
        if (new Set(Array.from({ length: n }, (_, i) => deck.slice(i * per, (i + 1) * per).map((k) => k.num).sort((a, b) => a - b).join())).size < n) continue; /* jamais deux mains identiques */
        if (pairs < bestScore) { bestScore = pairs; best = deck.slice(); }
        if (pairs <= maxPairs) break;
      }
      if (best) { deck.length = 0; best.forEach((x) => deck.push(x)); }
      this.players.forEach((p) => {
        p.hand = deck.splice(0, per).sort((a, b) => a.num - b.num || a.id.localeCompare(b.id));
        p.trios = [];
      });
      this.center = deck.slice();
      this.revealed = [];
      this.locked.clear();
      this.turn = Math.floor(Math.random() * n);
      this.phase = 'play';
      this.winner = null; this.teamWin = null;
      this.emit('start');
      this.arm();
      this.emit('turn', this.current());
    }

    /* Limite de temps par tour (pas d'affichage seconde par seconde : l'interface écrit juste « 30 s » puis « 10 s »). */
    arm() {
      this.disarm();
      if (!this.opts.turnMs) return;
      this.tl = setTimeout(() => {
        if (this.phase !== 'play') return;
        this.emit('timeout', this.current());
        if (this.revealed.length) this.mismatch(); else this.nextTurn();
      }, this.opts.turnMs);
    }
    disarm() { clearTimeout(this.tl); this.tl = null; }

    current() { return this.players[this.turn]; }
    player(id) { return this.players.find((p) => p.id === id); }
    faceUp(cardId) { return this.locked.has(cardId) || this.revealed.some((r) => r.card.id === cardId); }

    /* Combien de cartes ce joueur a déjà montrées ce tour par le bas (lo) ou le haut (hi) : redemander « la plus petite » donne la suivante. */
    idx(pid, pos) { return this.revealed.filter((r) => r.src.type === 'hand' && r.src.pid === pid && r.src.pos === pos).length; }
    cardAt(src) {
      if (src.type === 'center') return this.center[src.idx] || null;
      const p = this.player(src.pid);
      if (!p || !p.hand.length) return null;
      const L = p.hand.length, lo = this.idx(p.id, 'lo'), hi = this.idx(p.id, 'hi');
      if (src.pos === 'lo') return lo < L - hi ? p.hand[lo] : null;
      return L - lo - hi >= 2 ? p.hand[L - 1 - hi] : null;
    }
    sameSrc(a, b) { return a.type === b.type && (a.type === 'center' ? a.idx === b.idx : (a.pid === b.pid && a.pos === b.pos)); }

    legalMoves(pid) {
      if (this.phase !== 'play' || this.current().id !== pid) return [];
      const moves = [];
      const add = (src) => { const c = this.cardAt(src); if (c && !this.faceUp(c.id)) moves.push(src); };
      const r = this.revealed;
      const ownOk = this.opts.ownAnytime || (r.length === 2 && r[0].card.num === r[1].card.num);
      this.players.forEach((p) => {
        if (!p.hand.length) return;
        if (p.id === pid && !ownOk) return;
        add({ type: 'hand', pid: p.id, pos: 'lo' });
        add({ type: 'hand', pid: p.id, pos: 'hi' });
      });
      this.center.forEach((c, i) => { if (c) add({ type: 'center', idx: i }); });
      return moves;
    }

    /* Copies qu'un joueur a EN MAIN et qui comptent pour un trio : seulement celles posées à une extrémité de sa main (la plus petite ou la plus grande), de proche en proche. */
    ownRun(p, num) {
      const h = p.hand, ids = [];
      let i = 0; while (i < h.length && h[i].num === num) { ids.push(h[i].id); i++; }
      let j = h.length - 1; while (j >= i && h[j].num === num) { ids.push(h[j].id); j--; }
      return ids.filter((id) => !this.revealed.some((r) => r.card.id === id));
    }

    reveal(pid, src) {
      if (!this.legalMoves(pid).some((m) => this.sameSrc(m, src))) return false;
      const card = this.cardAt(src);
      this.revealed.push({ src, card, by: pid });
      const r = this.revealed;
      this.emit('reveal', { pid, src, card, count: r.length });
      const n = r.length, me = this.player(pid), num = card.num;
      // Les cartes identiques déjà dans la main du joueur comptent dans le trio.
      const same = r.filter((x) => x.card.num === num).length;
      const own = this.ownRun(me, num).length;
      if (same + own >= 3) {
        const d = this.opts.trioMs | 0;
        if (d > 0) {
          this.disarm(); this.phase = 'resolving';
          /* On montre aussi les cartes du trio qui étaient dans la main de celui qui le fait. */
          this.ownRun(me, num).slice(0, Math.max(0, 3 - same)).forEach((id) => this.locked.add(id));
          this.emit('show', { pid });
          setTimeout(() => { if (this.phase === 'resolving' && this.revealed.length) this.trio(num); }, d);
        } else this.trio(num);
        return true;
      }
      if (n >= 2 && r[n - 1].card.num !== r[n - 2].card.num) { this.mismatch(); return true; }
      // Plus aucune carte jouable : le tour s'arrête.
      if (!this.legalMoves(pid).length) this.mismatch();
      return true;
    }

    mismatch() {
      this.disarm();
      this.phase = 'resolving';
      const shown = this.revealed.slice();
      this.revealed = [];
      shown.forEach((r) => {
        this.locked.add(r.card.id);
        const ms = r.src.type === 'center' ? this.opts.centerMs : this.opts.handMs;
        setTimeout(() => { this.locked.delete(r.card.id); this.emit('flipback', r.card.id); }, ms);
      });
      this.emit('mismatch', shown);
      setTimeout(() => this.nextTurn(), Math.max(this.opts.handMs, this.opts.centerMs) + 400);
    }

    trio(num) {
      this.disarm();
      const p = this.current();
      const same = this.revealed.filter((r) => r.card.num === num);
      const others = this.revealed.filter((r) => r.card.num !== num);
      const ownIds = this.ownRun(p, num).slice(0, 3 - same.length);
      const own = p.hand.filter((c) => ownIds.includes(c.id));
      same.forEach((r) => {
        if (r.src.type === 'center') this.center[r.src.idx] = null;
        else { const o = this.player(r.src.pid); o.hand = o.hand.filter((c) => c.id !== r.card.id); }
        this.locked.delete(r.card.id);
      });
      p.hand = p.hand.filter((c) => !own.some((o) => o.id === c.id));
      own.forEach((o) => this.locked.delete(o.id));
      // Une carte différente montrée avant le trio reste visible un instant, puis se retourne.
      others.forEach((r) => {
        this.locked.add(r.card.id);
        const ms = r.src.type === 'center' ? this.opts.centerMs : this.opts.handMs;
        setTimeout(() => { this.locked.delete(r.card.id); this.emit('flipback', r.card.id); }, ms);
      });
      this.revealed = [];
      p.trios.push(num);
      this.phase = 'fx';
      if (this.teams) { const tot = this.players.filter((x) => x.team === p.team).reduce((s, x) => s + x.trios.length, 0); if (num === 7 || tot >= 3) { this.winner = p.id; this.teamWin = p.team; } }
      else if (num === 7 || p.trios.length >= 3) this.winner = p.id;
      this.emit('trio', { pid: p.id, num, cards: same.map((r) => r.card).concat(own), parts: same.map((r) => ({ num: r.card.num, from: r.src.type === 'center' ? 'center' : 'hand', pid: r.src.pid, side: r.src.type === 'hand' ? r.src.pos : undefined })).concat(own.map((c) => ({ num: c.num, from: 'own', pid: p.id }))) });
    }

    /* L'interface appelle resume() quand l'animation du trio est finie. */
    resume() {
      if (this.phase !== 'fx') return;
      if (this.winner) { this.phase = 'over'; this.emit('win', this.player(this.winner)); return; }
      this.nextTurn();
    }

    nextTurn() {
      if (this.phase === 'over') return;
      this.turn = (this.turn + 1) % this.players.length;
      this.revealed = [];
      this.phase = 'play';
      this.arm();
      this.emit('turn', this.current());
    }
  }

  window.Game = Game;
})();
