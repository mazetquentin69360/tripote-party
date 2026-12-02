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
  const rnd = (n) => { try { const c = window.crypto || self.crypto, u = new Uint32Array(1); const lim = 4294967296 - (4294967296 % n); do { c.getRandomValues(u); } while (u[0] >= lim); return u[0] % n; } catch (e) { return Math.floor(Math.random() * n); } };
  /* v2.3 : mélange plus sérieux (aléa du navigateur, deux passages) */
  const shuffle = (a) => { for (let r = 0; r < 2; r++) for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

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
      const deck = [], top = this.opts.values || 12;
      let id = 0;
      for (let num = 1; num <= top; num++) for (let k = 0; k < 3; k++) deck.push({ id: 'c' + (id++), num });
      const per = this.opts.deal === 0 ? 0 : DEAL[n];
      /* Jamais 3 cartes identiques dans la même main : on remélange jusqu'à ce que ce soit bon. */
      /* Paires rares : au plus 1 paire par main, et peu de paires en tout (parfois un peu plus, pour que ce reste possible). */
      const maxPairs = Math.floor(n / 3) + (Math.random() < .3 ? 1 : 0);
      let best = null, bestScore = 1e9;
      for (let tries = 0; per && tries < 3000; tries++) {
        shuffle(deck);
        let ok = true, pairs = 0;
        for (let i = 0; i < n && ok; i++) { const c = {}; let hp = 0; for (const k of deck.slice(i * per, (i + 1) * per)) { c[k.num] = (c[k.num] || 0) + 1; if (c[k.num] > 2) { ok = false; break; } if (c[k.num] === 2) hp++; } if (hp > 1) pairs += 5; pairs += hp; }
        if (!ok) continue;
        if (new Set(Array.from({ length: n }, (_, i) => deck.slice(i * per, (i + 1) * per).map((k) => k.num).sort((a, b) => a - b).join())).size < n) continue; /* jamais deux mains identiques */
        if (pairs < bestScore) { bestScore = pairs; best = deck.slice(); }
        if (pairs <= maxPairs) break;
      }
      if (best) { deck.length = 0; best.forEach((x) => deck.push(x)); }
      /* Les Traces (aucune carte en main) : sans cette ligne, le milieu restait rangé 1-1-1, 2-2-2… et les trios étaient toujours au même endroit */
      if (!per) { shuffle(deck); shuffle(deck); }
      this.players.forEach((p) => {
        p.hand = deck.splice(0, per).sort((a, b) => a.num - b.num || a.id.localeCompare(b.id));
        p.trios = []; p.bank = 0; p.pot = 0; p.potN = 0;
      });
      this.nb = 0;
      this.owner = [];
      this.players.forEach((p) => { p.step = 0; p.floors = []; });
      this.center = deck.slice();
      /* Aventure : une carte du milieu cendrée se retourne plus vite */
      this.ash = this.opts.ashMs && this.center.length ? this.center[Math.floor(Math.random() * this.center.length)].id : null;
      this.revealed = [];
      this.locked.clear();
      this.turn = this.opts.first != null ? this.opts.first : Math.floor(Math.random() * n);
      this.phase = 'play';
      this.winner = null; this.teamWin = null;
      if (this.opts.braise) { this.ember = (this.turn + n - 1) % n; this.fuse = this.opts.braise; this.passed = false; }
      this.emit('start');
      this.arm();
      this.emit('turn', this.current());
    }

    /* Limite de temps par tour (pas d'affichage seconde par seconde : l'interface écrit juste « 30 s » puis « 10 s »). */
    arm() {
      this.disarm();
      if (!this.opts.turnMs) return;
      this.tl = setTimeout(() => {
        if (this.phase === 'choose') { this.choose(false); return; }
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
      if (this.opts.stop) { const c = this.current(); c.pot = 0; c.potN = 0; }
      const shown = this.revealed.slice();
      this.revealed = [];
      shown.forEach((r) => {
        this.locked.add(r.card.id);
        const ms = r.card.id === this.ash ? this.opts.ashMs : r.src.type === 'center' ? this.opts.centerMs : this.opts.handMs;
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
      /* Aventure : le trio empoisonné ne compte pas et fait perdre le trio précédent */
      if (this.opts.poison === num) { p.trios.pop(); if (p.trios.length) p.trios.pop(); this.emit('poison', p); }
      else if (this.opts.line) { const at = this.opts.line.indexOf(num); if (at >= 0) this.owner[at] = this.side(p); if (this.aligned(this.side(p))) { this.winner = p.id; if (this.teams) this.teamWin = p.team; } }
      else if (this.opts.stairs) { const camp = this.camp(p), floors = new Set([].concat(...camp.map((x) => x.trios)).map((t) => Math.ceil(t / 4))); camp.forEach((x) => { x.step = floors.size; x.floors = [...floors]; }); if (floors.size >= 3) { this.winner = p.id; if (this.teams) this.teamWin = p.team; } }
      else if (this.opts.suite) { const all = [].concat(...this.camp(p).map((x) => x.trios)); if (all.some((t) => Math.abs(t - num) === 1)) { this.winner = p.id; if (this.teams) this.teamWin = p.team; } }
      /* Aventure, La Chasse : l'avis de recherche vaut 3 points, les autres trios 1 */
      /* Aventure, Le Relais : 3 trios pour le camp, et chacun au moins un */
      else if (this.opts.relais) { const camp = this.camp(p); if (camp.reduce((s, x) => s + x.trios.length, 0) >= 3 && camp.every((x) => x.trios.length)) { this.winner = p.id; if (this.teams) this.teamWin = p.team; } }
      else if (this.opts.chasse) { const hit = num === this.wanted(num); p.pts = (p.pts || 0) + (hit ? 3 : 1); if (hit) this.emit('bounty', p); if (this.pts(p) >= this.opts.chasse.points) { this.winner = p.id; if (this.teams) this.teamWin = p.team; } }
      else if (this.teams) { const tot = this.players.filter((x) => x.team === p.team).reduce((s, x) => s + x.trios.length, 0), q = this.opts.quota; if (q ? tot >= q[p.team] : num === 7 || tot >= (this.opts.winTrios || 3)) { this.winner = p.id; this.teamWin = p.team; } }
      else if (this.opts.stop) { p.pot = (p.pot || 0) + num; p.potN = (p.potN || 0) + 1; if ((p.bank || 0) + p.pot >= this.opts.stop) { this.bank(p); this.winner = p.id; } }
      else if (this.opts.goal) { if (this.opts.goal.includes(num) || p.trios.length >= this.opts.goalOr) this.winner = p.id; }
      else if (num === 7 || p.trios.length >= (this.opts.winTrios || 3)) this.winner = p.id;
      /* Aventure, La Braise : un trio la fait passer à l'adversaire le mieux placé */
      if (this.opts.braise) { this.passed = !this.winner && this.players[this.ember] === p; if (this.passed) this.ember = this.rival(p); }
      this.emit('trio', { pid: p.id, num, cards: same.map((r) => r.card).concat(own), parts: same.map((r) => ({ num: r.card.num, from: r.src.type === 'center' ? 'center' : 'hand', pid: r.src.pid, side: r.src.type === 'hand' ? r.src.pos : undefined })).concat(own.map((c) => ({ num: c.num, from: 'own', pid: p.id }))) });
    }

    /* L'interface appelle resume() quand l'animation du trio est finie. */
    resume() {
      if (this.phase !== 'fx') return;
      if (this.winner) { this.phase = 'over'; this.emit('win', this.player(this.winner)); return; }
      /* Quitte ou Cendre : après un trio, le joueur choisit de sécuriser ou de continuer */
      if (this.opts.stop && !this.empty()) { this.phase = 'choose'; this.arm(); this.emit('choose', this.current()); return; }
      this.nextTurn();
    }
    /* Aventure, L'Alignement : grille de 4 colonnes sur 3 lignes, il faut 3 cases du même camp à la suite */
    side(p) { return this.teams ? 't' + p.team : p.id; }
    camp(p) { return this.teams ? this.players.filter((x) => x.team === p.team) : [p]; }
    aligned(s) {
      const o = this.owner, at = (x, y) => x >= 0 && x < 4 && y >= 0 && y < 3 && o[y * 4 + x] === s;
      for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) if ([[1, 0], [0, 1], [1, 1], [-1, 1]].some((d) => [0, 1, 2].every((k) => at(x + d[0] * k, y + d[1] * k)))) return true;
      return false;
    }
    rival(p) { const o = this.players.map((x, i) => i).filter((i) => this.side(this.players[i]) !== this.side(p)); return o.sort((a, b) => this.players[b].trios.length - this.players[a].trios.length)[0]; }
    /* La Chasse : en équipe, les points du camp s'additionnent */
    pts(p) { return this.camp(p).reduce((s, x) => s + (x.pts || 0), 0); }
    /* première valeur de l'avis de recherche encore libre (le trio en cours, « fresh », compte comme encore libre) */
    wanted(fresh) { const taken = new Set([].concat(...this.players.map((x) => x.trios))); if (fresh != null) taken.delete(fresh); const v = this.opts.chasse.wanted.find((x) => !taken.has(x)); return v == null ? null : v; }
    /* score au bout du temps pour les variantes de l'Aventure */
    score(p) { return this.opts.chasse ? this.pts(p) * 10 + p.trios.length : this.opts.line ? this.owner.filter((x) => x === this.side(p)).length * 10 + p.trios.length : this.opts.stairs ? p.step * 10 + p.trios.length : p.trios.length; }
    empty() { return !this.center.some(Boolean) && !this.players.some((p) => p.hand.length); }
    bank(p) { this.banked = { pid: p.id, n: p.potN || 0, pts: p.pot || 0 }; p.bank = (p.bank || 0) + (p.pot || 0); p.pot = 0; p.potN = 0; this.emit('bank', this.banked); }
    choose(more) {
      if (this.phase !== 'choose') return false;
      this.disarm();
      if (more) { this.phase = 'play'; this.revealed = []; this.again = true; this.arm(); this.emit('turn', this.current()); this.again = false; return true; }
      const p = this.current(); this.bank(p); this.phase = 'play'; this.nextTurn(); return true;
    }

    nextTurn() {
      if (this.phase === 'over') return;
      if (this.opts.stop) {
        /* temps écoulé sans raté : les points en jeu sont perdus. Fin si plus de cartes, ou après 60 tours */
        const c = this.current(); c.pot = 0; c.potN = 0; this.nb = (this.nb || 0) + 1;
        if (this.empty() || this.nb >= 60) { const w = this.players.slice().sort((a, b) => (b.bank || 0) - (a.bank || 0))[0]; this.winner = w.id; this.phase = 'over'; this.disarm(); this.emit('win', w); return; }
      }
      if (this.opts.line || this.opts.stairs || this.opts.suite || this.opts.chasse || this.opts.relais || this.opts.braise) {
        /* plus de cartes ou trop de tours : le meilleur score gagne (à égalité, l'avantage va à l'adversaire du premier joueur) */
        this.nb = (this.nb || 0) + 1;
        if (this.empty() || this.nb >= (this.opts.limit || 75)) { const w = this.players.slice().reverse().sort((a, b) => this.score(b) - this.score(a))[0]; this.winner = w.id; if (this.teams) this.teamWin = w.team; this.phase = 'over'; this.disarm(); this.emit('win', w); return; }
      }
      this.turn = (this.turn + 1) % this.players.length;
      this.revealed = [];
      /* la mèche brûle d'un cran à chaque tour ; à zéro, le porteur perd son dernier trio */
      if (this.opts.braise && --this.fuse <= 0) { const h = this.players[this.ember]; const lost = h.trios.pop(); this.boom = { pid: h.id, num: lost }; this.emit('braise', this.boom); this.fuse = this.opts.braise; this.ember = (this.ember + 1) % this.players.length; }
      /* Aventure, Roi de la Colline : être seul en tête au début de son tour, plusieurs fois de suite, fait gagner */
      if (this.opts.hill) {
        const p = this.current(), mine = this.side(p), tot = {};
        this.players.forEach((x) => { const k = this.side(x); tot[k] = (tot[k] || 0) + x.trios.length; });
        const alone = tot[mine] > 0 && Object.keys(tot).every((k) => k === String(mine) || tot[k] < tot[mine]);
        this.camp(p).forEach((x) => { x.hill = alone ? (x.hill || 0) + (x === p ? 1 : 0) : 0; });
        if (alone && p.hill >= this.opts.hill) { this.winner = p.id; if (this.teams) this.teamWin = p.team; this.phase = 'over'; this.disarm(); this.emit('win', p); return; }
      }
      this.phase = 'play';
      this.arm();
      this.emit('turn', this.current());
    }
  }

  window.Game = Game;
})();
