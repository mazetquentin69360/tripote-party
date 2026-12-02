/* Mode Aventure : carte, Sceaux, récits et épreuves. Les parties tournent dans app.js (window.TPApp). */
(function () {
  const D = window.TPADV, KEY = 'tp_av';
  const $ = (s) => document.querySelector(s);
  let ch = D.chapters[0];
  const byId = {}; D.chapters.forEach((c) => c.nodes.forEach((n) => { byId[n.id] = n; }));
  const allNodes = () => [].concat.apply([], D.chapters.map((c) => c.nodes));
  /* un chapitre se termine par un gardien, ou par une dernière étape sans gardien (« end ») */
  const isEnd = (n) => n.kind === 'boss' || !!n.end;
  const finale = (c) => c.nodes.find(isEnd);
  /* un chapitre s'ouvre quand le précédent est terminé */
  const opened = (i) => i === 0 || !!(S.done[finale(D.chapters[i - 1]).id]);
  /* gains d'une première victoire : jetons selon le chapitre, XP selon l'étape ; le gardien paie le chapitre entier */
  const CHAPTER = { tk: 400, xp: 400 };
  /* les mini-chapitres et hors-séries ont un nom à la place d'un numéro */
  const label = (c) => c.label || 'Chapitre ' + c.id;
  const tableTheme = () => ch.table || ch.theme;
  const veil = () => ch.id >= 5 && !ch.label;
  /* 2.15 : plus de jetons : épreuves et quêtes ×1,5, fin de chapitre ×2 */
  const prize = (n) => { const p = isEnd(n) ? ch.bossPrize || CHAPTER : n.kind === 'quest' ? { tk: ch.questTk, xp: 60 } : { tk: ch.trialTk, xp: 40 }; return { tk: Math.round(p.tk * (isEnd(n) ? 2 : 1.5)), xp: p.xp }; };
  const money = (r) => '+' + r.tk + ' 🪙 · +' + r.xp + ' XP';
  const SEAL = [['m', '🧠', 'Mémoire'], ['a', '⚡', 'Audace'], ['s', '⚖️', 'Mesure']];
  /* plus dur dès le chapitre 3 (un cran), boss et finales : deux crans ; l'aide du Vagabond rabaisse d'un cran */
  const UP = { novice: 'easy', easy: 'medium', medium: 'hard', hard: 'expert', expert: 'expert' };
  const harder = (l, n) => (ch.id < 3 ? l : n.kind === 'boss' || n.end ? UP[UP[l]] : UP[l]);
  /* chaque adversaire a son style de jeu, toujours le même (d'après son identifiant) */
  const STYLES = ['vif', 'prudent', 'chanceux', 'elephant'];
  const styleOf = (who) => STYLES[Array.from(who).reduce((a, c) => a + c.charCodeAt(0), 0) % 4];
  const STY_LAB = { vif: 'Vif', prudent: 'Prudent', chanceux: 'Chanceux', elephant: 'Éléphant' };
  const STY_TXT = { vif: 'joue vite', prudent: 'prudent, ne rate presque pas', chanceux: 'tente des coups de chance', elephant: 'retient toutes les cartes' };
  const LOWER = { expert: 'hard', hard: 'medium', medium: 'easy', easy: 'novice', novice: 'novice' };
  const LVL = { novice: 'Débutant', easy: 'Facile', medium: 'Moyen', hard: 'Difficile', expert: 'Très dur' };
  const MODE = { classic: 'Trio', memory: 'Les Traces', single: 'Un seul trio', goal: 'Cartes visées', stop: 'Quitte ou Cendre', liar: 'Parole de Pirate', line: 'L\'Alignement', suite: 'La Suite', stairs: 'Les Escaliers', poison: 'La Carte Poison', sablier: 'Le Sablier', plafond: 'Le Plafond', cour: 'La Cour des Rives', mise: 'La Mise des Braves', hill: 'Roi de la Colline', chasse: 'La Chasse', danse: 'La Choré', relais: 'Le Relais', course: 'La Course aux Trios', braise: 'La Braise', route: 'La Route des Pierres', vents: 'Les Vents Contraires', bouc: 'Le Bouc Cendré', domaines: 'Les Domaines', solo: 'Seul contre tous', constell: 'Les Constellations', taupe: 'La Taupe Cendrée', surench: 'La Surenchère' };
  const goalName = (nums) => (nums[0] > 6 ? 'Les Cimes' : 'Les Fonds');
  const modeName = (r) => r.title || (r.mode === 'goal' ? goalName(r.nums) : MODE[r.mode]);
  const RULES = {
    liar: (r) => '🏴‍☠️ Parole de Pirate : le capitaine ordonne une famille (Petites 1-4, Moyennes 5-8 ou Grandes 9-12). Pose 1 à 3 cartes face cachée en jurant qu\'elles en sont, vraies ou non. À ton tour, tu peux crier « Menteur ! » contre n\'importe quel joueur qui a posé des cartes dans le pot (on vérifie sa dernière pose) : le menteur pris ramasse le pot, sinon c\'est l\'accusateur. Le premier sans cartes gagne.' + (r.mine ? ' Tu commences avec ' + r.mine + ' cartes seulement.' : ''),
    goal: (r) => '🎯 ' + (r.title || goalName(r.nums)) + ' : le premier trio de ' + r.nums.join(', de ').replace(/, de (\d+)$/, ' ou de $1') + ' gagne la manche. ' + (r.or ? 'Sinon, le premier à ' + r.or + ' trios gagne.' : 'Les autres trios ne comptent pas.'),
    line: () => '🌿 L\'Alignement : chaque trio prend sa case sur la grille. Le premier camp qui aligne 3 cases (en ligne, en colonne ou en biais) gagne. S\'il n\'y a plus de cartes, le plus de cases l\'emporte.',
    suite: () => '🪜 La Suite : gagne avec deux trios dont les valeurs se suivent (par exemple 4 et 5).',
    stairs: () => '⛰️ Les Escaliers : monte les 3 marches. Il faut un trio de 1 à 4, un de 5 à 8 et un de 9 à 12, dans l\'ordre que tu veux. En équipe, vos trios comptent ensemble.',
    poison: (r) => '☠️ La Carte Poison : le trio de ' + r.poison + ' est empoisonné. Qui le réussit ne marque pas et perd son trio précédent.',
    sablier: (r) => '⏳ Le Sablier : ' + r.trios + ' trios avant la fin de tes ' + r.turns + ' tours, avec ' + r.secs + ' secondes par tour.',
    plafond: (r) => '🎯 Le Plafond : à chaque manche un nombre est annoncé (18 à 24). Prends une carte du marché ou pioche pour t\'en approcher sans dépasser. Le plus proche marque 1 point, 2 s\'il tombe pile, 3 avec un trio d\'or (3 cartes identiques). Une fois par manche, « Effacer » retire ta dernière carte. Premier à ' + r.points + ' points.',
    danse: (r) => '💃 ' + (r.title || 'La Choré') + ' : les 4 pads jouent une suite, refais-la dans le même ordre. Elle gagne un pas à chaque tour de table. Une erreur coûte une vie. Le dernier avec une vie gagne. Tu peux revoir la choré une fois par épreuve.',
    cour: (r) => '👑 La Cour des Rives : débarrasse-toi de tes cartes le premier. On pose 1 à 3 cartes identiques ; il faut ensuite autant de cartes, plus fortes, sinon on passe. Le 12 ferme le pli. Le 1er marque le plus de points. Ensuite le dernier échange sa plus forte carte contre la plus faible du Président, qui peut décréter la Révolution (le 1 devient le plus fort). Premier à ' + r.goal + ' points.',
    mise: (r) => '🔥 La Mise des Braves : 2 cartes secrètes, 3 cartes communes dévoilées une à une. À chaque étape tu restes, tu suis, tu mises ou tu te couches. Brelan, puis Double paire, puis Suite de 3, puis Paire. Après ' + r.max + ' manches, il faut avoir seul le plus de braises (les braises n\'existent que dans la partie).',
    hill: (r) => '⛰️ Roi de la Colline : commence ton tour seul en tête en nombre de trios, ' + r.hill + ' fois de suite, pour gagner. Le 7 ou 3 trios gagnent aussi.',
    chasse: (r) => '📜 La Chasse : l\'avis de recherche annonce une valeur. Son trio vaut 3 points, les autres 1. L\'avis change quand la valeur est prise. Premier à ' + r.points + ' points.',
    relais: () => '🤝 Le Relais : en équipe, réussissez 3 trios, et chacun doit en réussir au moins un. Le 7 ne suffit pas.',
    course: (r) => '🏁 La Course aux Trios : le premier à ' + r.winTrios + ' trios gagne (le 7 gagne toujours tout de suite).',
    braise: (r) => '🔥 La Braise : une braise circule. Quand tu réussis un trio, tu la passes à l\'adversaire qui en a le plus. Tous les ' + r.fuse + ' tours elle éclate : qui la tient perd son dernier trio. Le 7 ou 3 trios gagnent.',
    route: (r) => '🥾 La Route des Pierres : à ton tour tu pioches, puis tu joues ou défausses une carte. 1 à 8 font avancer d\'autant. Le 9 bloque un adversaire, le 10 te dégage, le 11 le fait reculer de 6, le 12 te protège du prochain coup. Premier à ' + r.goal + ' ; après ' + r.max + ' tours chacun, le plus avancé gagne.',
    vents: (r) => '🌬️ Les Vents Contraires : pose une carte égale ou à 3 près de celle du dessus, sinon pioche. Le 7 passe partout, le 3 change le sens, le 2 fait piocher 2 au suivant, le 11 lui fait sauter son tour. Qui vide sa main gagne la manche ; premier à ' + r.goal + ' manches.',
    bouc: (r) => '🐐 Le Bouc Cendré : les paires se défaussent toutes seules. Chacun pioche une carte cachée chez son voisin. Le 12 est seul : c\'est le Bouc. Le garder à la fin d\'une manche donne une marque. La partie s\'arrête dès qu\'un joueur a ' + r.marks + ' marques : tu gagnes si ce n\'est pas toi.',
    domaines: (r) => '🚩 Les Domaines : 6 domaines (1-2, 3-4… 11-12). À ton tour pose 1 carte, ou 2 du même domaine. Il est à celui qui y a le plus de cartes (égalité : à personne). Commence ton tour avec ' + r.need + ' domaines pour gagner ; sinon, à la fin des cartes, le plus de domaines l\'emporte.',
    solo: (r) => '⚔️ Seul contre tous : tu joues seul contre ' + r.bots.length + ' adversaires alliés. Il te faut ' + r.quota[0] + ' trios ; eux en veulent ' + r.quota[1] + ' à eux tous. Le 7 ne suffit pas.',
    constell: (r) => '✨ Les Constellations : à ton tour, attrape une étoile du ciel (2 si la valeur y est en double), pioche à l\'aveugle, ou trace une constellation. 3 cartes identiques : 5 points. Une ligne qui se suit : 3 cartes 3 points, 4 cartes 5, 5 et plus 8. 7 cartes en main au plus. À chaque tour de table, la plus vieille étoile s\'éteint. Premier à ' + r.goal + ' points.',
    taupe: (r) => '🕯️ La Taupe Cendrée : un de tes compagnons est la Taupe, en secret. Chacun son tour, un chef choisit l\'équipe d\'une mission ; chaque membre pose une carte, mélangée avant d\'être montrée. La mission réussit si le total atteint ' + r.goal + '. Une fois par épreuve, tu peux flairer un membre de la dernière mission. ' + (r.wins || 3) + ' réussites : on vote pour démasquer la Taupe, et ta voix compte double. ' + (r.fails || 4) + ' échecs : elle gagne.',
    surench: (r) => '📣 La Surenchère : pose une carte plus forte que la précédente, ou une paire, qui coupe toute carte seule. Sinon « J\'encaisse » : les cartes du pli deviennent tes braises (une paire en ajoute 2) et tu relances. Quand quelqu\'un vide sa main, les autres prennent une braise par carte restante. Dès qu\'un joueur atteint ' + r.limit + ' braises, le moins brûlé gagne.',
    stop: (r) => '🔥 Quitte ou Cendre : un trio rapporte sa valeur en points. Ensuite, « Je sécurise » les met à l\'abri, « Encore » te fait rejouer ; un raté fait perdre les points non sécurisés. Premier à ' + r.target + ' points.'
  };

  /* ---------- Sauvegarde ---------- */
  function load() {
    let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    return clean(s);
  }
  /* on ne garde que ce qui a la bonne forme (code de sauvegarde modifié, ancienne version…) */
  function clean(s) {
    const o = { done: {}, seen: {}, fails: {}, pg: {} };
    if (!s || typeof s !== 'object') return o;
    allNodes().forEach((n) => {
      const d = s.done && s.done[n.id]; if (d && typeof d === 'object') o.done[n.id] = { m: d.m ? 1 : 0, a: d.a ? 1 : 0, s: d.s ? 1 : 0 };
      if (n.s && s.seen && s.seen[n.s]) o.seen[n.s] = 1;
      if (s.pg && s.pg[n.id]) o.pg[n.id] = 1;
      const f = s.fails && s.fails[n.id]; if (f > 0) o.fails[n.id] = Math.min(999, f | 0);
    });
    Object.keys(D.story).forEach((k) => { if (s.seen && s.seen[k]) o.seen[k] = 1; });
    return o;
  }
  let S = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  const isDone = (n) => (n.kind === 'story' ? !!S.seen[n.s] : !!S.done[n.id]);
  const seals = (only) => ch.nodes.filter((n) => (only ? n.kind === only : n.kind !== 'story')).reduce((t, n) => { const d = S.done[n.id]; return t + (d ? d.m + d.a + d.s : 0); }, 0);
  /* seules les épreuves principales (hors gardien) comptent pour ouvrir le gardien et le chemin secret */
  const mainSeals = () => seals('trial');
  const unlocked = (n) => (n.req || []).every((r) => isDone(byId[r])) && !(n.kind === 'boss' && mainSeals() < ch.bossSeals) && !(n.secret && mainSeals() < ch.secretSeals);

  /* ---------- Portraits ---------- */
  function face(who) {
    const c = D.cast[who] || D.cast.nar;
    if (who === 'vag') return window.TPApp.myAv();
    return c[1] ? window.TPApp.av(c[1]) : '';
  }

  /* ---------- Fenêtres ---------- */
  let box = null;
  function modal(cls, html) {
    close(); box = document.createElement('div'); box.id = 'av-modal'; box.className = 'av-modal ' + cls;
    box.innerHTML = '<div class="av-sheet">' + html + '</div>'; document.body.appendChild(box);
    if (/\bav-(camp|book)\b/.test(cls)) { const me = box; me.addEventListener('click', (e) => { if (e.target === me) close(); }); }
    return box;
  }
  function close() { if (box) { box.remove(); box = null; } }

  /* ---------- Récits (cinématiques animées) ---------- */
  const ICON = { scene: '🎬', funny: '😂', journal: '📖', manuscript: '📜', talk: '💬' };
  let typing = null;
  function tell(key, then) {
    const st = D.story[key]; let i = 0, shot = '', full = null, shots = 0; const hist = [];
    const paper = st.type === 'journal' || st.type === 'manuscript';
    const calm = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (window.TPSet && TPSet.get('noAnim'));
    const stop = () => { clearInterval(typing); typing = null; };
    const done = () => { stop(); const fresh = !S.seen[key]; S.seen[key] = 1; save(); close(); draw(); music(); if (fresh && st.type === 'journal' && window.TPToast) window.TPToast('📖 Nouvelle relique : ' + st.title); if (then) then(); };
    modal('av-story av-' + st.type + (paper ? ' av-paper' : ' av-cine'),
      (paper ? '' : '<div class="c-stage"><div class="c-cam"></div><div class="c-fx"></div><div class="c-cast"></div><div class="c-flash"></div></div><i class="c-bar t"></i><i class="c-bar b"></i>') +
      '<h3>' + ICON[st.type] + ' ' + st.title + '</h3><div class="av-lines" role="log" aria-live="polite"></div><div class="av-btns"><button type="button" class="big ghost small" data-h aria-label="Historique des dialogues">📜</button><button type="button" class="big ghost small" data-p>Passer</button><button type="button" class="big neon small" data-n>Suite ›</button></div>');
    const q = (s) => box.querySelector(s), lines = q('.av-lines');
    const setShot = (k, ashN) => {
      if (paper || k === shot) return; shot = k;
      if (window.TPAvMusic) TPAvMusic.scene(st.type, k, key);
      const cam = q('.c-cam'); cam.innerHTML = window.TPCine.bg(k); q('.c-fx').innerHTML = window.TPCine.ash(ashN == null ? 18 : ashN) + (ch.id >= 3 && window.TPAmb && !calm ? window.TPAmb.html(k) : ''); q('.c-cast').innerHTML = '';
      { const stg = q('.c-stage'), f = ch.id >= 3 && window.TPAmb ? window.TPAmb.fam(k) : null; if (f) stg.dataset.fam = f; else delete stg.dataset.fam;
        let fgEl = stg.querySelector('.c-fg'); if (!fgEl) { fgEl = document.createElement('div'); fgEl.className = 'c-fg'; stg.insertBefore(fgEl, stg.querySelector('.c-flash')); }
        fgEl.innerHTML = f && !calm ? window.TPAmb.fg(k) + '<i class="c-rays"></i>' : ''; }
      cam.classList.remove('go', 'cv0', 'cv1', 'cv2', 'cv3'); void cam.offsetWidth; cam.classList.add('go', 'cv' + (shots++ % 4));
    };
    /* les deux derniers personnages restent en scène, celui qui parle est mis en avant */
    const actor = (who) => {
      const cast = q('.c-cast');
      cast.querySelectorAll('.c-act').forEach((e) => e.classList.remove('talk'));
      if (!who) return;
      let e = cast.querySelector('[data-who="' + who + '"]');
      if (!e) {
        const used = Array.from(cast.children).map((x) => x.dataset.side);
        const side = who === 'vag' ? 'l' : used.includes('r') && !used.includes('l') ? 'l' : 'r';
        cast.querySelectorAll('[data-side="' + side + '"]').forEach((x) => x.remove());
        e = document.createElement('div'); e.className = 'c-act ' + side; e.dataset.who = who; e.dataset.side = side; e.innerHTML = '<div>' + face(who) + '</div>'; cast.appendChild(e);
      }
      e.classList.add('talk');
    };
    const write = (el, text, who) => {
      let k = 0; stop();
      const end = () => { stop(); el.textContent = text; full = null; label(); };
      if (calm) { end(); return; }
      full = end; el.textContent = '';
      typing = setInterval(() => { if (!el.isConnected) { stop(); return; } k += 1; el.textContent = text.slice(0, k); lines.scrollTop = lines.scrollHeight; if (k % 3 === 1 && /\S/.test(text[k - 1] || '')) window.TPCine.blip(who); if (k >= text.length) end(); }, 22);
    };
    const label = () => { q('[data-n]').textContent = full ? 'Tout afficher' : i >= st.lines.length ? 'Terminer' : 'Suite ›'; };
    const step = () => {
      while (st.lines[i] && st.lines[i][0] === '@') { setShot(st.lines[i][1], st.lines[i][2]); i++; }
      const oldT = q('.c-title'); if (oldT) oldT.remove();
      const l = st.lines[i]; if (!l) return; i++;
      /* carte titre plein écran : ['!', 'TITRE', 'sous-titre'] (touche pour continuer) */
      if (l[0] === '!') { const stg = q('.c-stage'); if (stg) { const t = document.createElement('div'); t.className = 'c-title'; t.innerHTML = '<h2></h2><p></p>'; t.firstChild.textContent = l[1]; t.lastChild.textContent = l[2] || ''; stg.appendChild(t); } lines.innerHTML = ''; actor(null); if (window.TPCine && TPCine.blip) TPCine.blip('nar'); label(); return; }
      const who = l[0], c = D.cast[who] || D.cast.nar, nar = who === 'nar';
      hist.push([nar ? '' : c[0], l[1]]);
      { const role = window.TPAvMusic && TPAvMusic.role ? TPAvMusic.role(key) : null, sg = q('.c-stage');
        if (sg) { sg.classList.toggle('beat', role === 'tension' || role === 'triomphe'); sg.classList.toggle('c-last', i >= st.lines.length); if (role === 'tension' && i >= st.lines.length && !calm) { sg.className = sg.className.replace(/\s*\bcfx-\S+/g, ''); sg.classList.add('cfx-slow'); } } }
      if (paper) lines.insertAdjacentHTML('beforeend', '<p class="av-nar"></p>');
      else { lines.innerHTML = nar ? '<p class="av-nar"></p>' : '<div class="av-say w-' + who + '"><b>' + c[0] + '</b><p></p></div>'; actor(nar ? null : who); if (!nar && !calm && window.TPAmb) { const stg = q('.c-stage'); TPAmb.react(q('.c-cast [data-who="' + who + '"]'), l[1], l[2], stg && stg.dataset.fam, st.type); } }
      if (l[2] && !calm) { const m = q('.c-stage'); if (m) { m.className = m.className.replace(/\s*\bcfx-\S+/g, ''); void m.offsetWidth; m.classList.add('cfx-' + l[2]); } }
      const ps = lines.querySelectorAll('p'); write(ps[ps.length - 1], l[1], who); label();
    };
    const next = () => { if (full) full(); else if (i >= st.lines.length) done(); else step(); };
    if (paper && window.TPAvMusic) TPAvMusic.scene(st.type);
    if (!paper) { const s0 = st.lines[0] && st.lines[0][0] === '@' ? st.lines[0] : null; setShot(s0 ? s0[1] : st.bg || 'day', s0 ? s0[2] : st.ash); q('.c-stage').onclick = next; lines.onclick = next; }
    q('[data-n]').onclick = next;
    q('[data-p]').onclick = done;
    q('[data-h]').onclick = () => {
      let h = box.querySelector('.av-hist'); if (h) { h.remove(); return; }
      h = document.createElement('div'); h.className = 'av-hist'; h.innerHTML = '<h4>📜 Dialogues</h4>' + (hist.slice(0, -1).map((x) => '<p>' + (x[0] ? '<b></b> ' : '<i></i> ') + '</p>').join('') || '<p><i>Rien encore.</i></p>');
      hist.slice(0, -1).forEach((x, k) => { const p = h.querySelectorAll('p')[k]; if (p) { if (x[0]) p.querySelector('b').textContent = x[0] + ' :'; p.appendChild(document.createTextNode(x[1])); } });
      h.onclick = () => h.remove(); box.querySelector('.av-sheet').appendChild(h); h.scrollTop = h.scrollHeight;
    };
    step();
  }

  const music = () => { const a = $('#adv'); if (window.TPAvMusic && a && !a.classList.contains('hidden') && !(window.TP && window.TP.G)) TPAvMusic.map(ch.id); };

  /* ---------- Carte ---------- */
  const ICO = { trial: '⚔️', boss: '👑', quest: '🧭' };
  function draw() {
    const root = $('#adv'); if (!root) return;
    /* mini-chapitre : étapes plus espacées, au milieu d'un paysage qui remplit tout l'écran */
    const list = ch.nodes, mini = list.length < 4, GAP = mini ? 150 : 86, base = list.length * GAP + 60;
    const H = mini ? Math.max(base, (root.clientHeight || window.innerHeight) - 90) : base;
    const pos = list.map((n, i) => ({ x: n.x, y: H - 60 - i * GAP - (H - base) / 2 }));
    const idx = {}; list.forEach((n, i) => { idx[n.id] = i; });
    let paths = ''; list.forEach((n, i) => (n.req || []).forEach((r) => { const a = pos[idx[r]], b = pos[i], on = unlocked(n); paths += '<path class="' + (on ? 'on' : '') + (n.side || n.kind === 'quest' ? ' side' : '') + '" d="M' + a.x * 4 + ' ' + a.y + 'C' + a.x * 4 + ' ' + (a.y - 50) + ' ' + b.x * 4 + ' ' + (b.y + 50) + ' ' + b.x * 4 + ' ' + b.y + '"/>'; }));
    const nodes = list.map((n, i) => {
      const open = unlocked(n), ok = isDone(n), st = n.kind === 'story' ? D.story[n.s] : null;
      const icon = n.secret && !open ? '❔' : st ? ICON[st.type] : n.end ? '🏁' : ICO[n.kind];
      const d = S.done[n.id];
      const label = st ? (n.secret && !open ? 'Chemin secret · ' + ch.secretSeals + ' Sceaux' : st.title) : n.name;
      const under = st ? '' : '<span class="av-seals">' + SEAL.map((x) => '<i class="' + (d && d[x[0]] ? 'on' : '') + '">' + x[1] + '</i>').join('') + '</span>';
      return '<button type="button" class="av-node ' + n.kind + (open ? '' : ' lock') + (ok ? ' ok' : '') + (open && !ok ? ' new' : '') + '" data-node="' + n.id + '" style="left:' + pos[i].x + '%;top:' + pos[i].y + 'px"><b>' + (open || n.secret ? icon : '🔒') + '</b><small>' + label + '</small>' + under + '</button>';
    }).join('');
    const ci = D.chapters.indexOf(ch), last = finale(ch), won = !!S.done[last.id], nx = D.chapters[ci + 1];
    const top = won ? 80 : 0;
    const map = root.querySelector('.av-map'), keep = map && +root.dataset.ch === ch.id ? map.scrollTop : null;
    root.dataset.ch = ch.id; root.dataset.map = ch.theme; root.classList.toggle('av-hs', !!ch.label); root.innerHTML = '<div class="av-head"><button type="button" class="back" data-av="home">‹ Retour</button><div><div class="av-chnav"><button type="button" data-ch="' + (ci - 1) + '"' + (ci > 0 ? '' : ' disabled') + ' aria-label="Chapitre précédent">◀</button><small>' + label(ch) + (won ? ' · terminé' : '') + '</small><button type="button" data-ch="' + (ci + 1) + '"' + (nx && opened(ci + 1) ? '' : ' disabled') + ' aria-label="Chapitre suivant">▶</button></div><h2>' + ch.name + '</h2></div><div class="av-count"><b>🏵️ ' + seals() + '</b><b>🪙 ' + window.TPTr.tokens() + '</b></div></div>' +
      '<div class="av-bar"><span>' + (won ? '💠 ' + ch.stone + ' récupérée' : last.end ? '🏁 Sans gardien : va au bout du chemin' : mainSeals() >= ch.bossSeals ? '👑 Gardien ouvert' : '👑 Gardien : ' + mainSeals() + ' / ' + ch.bossSeals + ' Sceaux d\'épreuves') + '</span><span class="av-bt"><button type="button" data-av="book">📖 Livre</button><button type="button" data-av="camp">🏕️ Bivouac</button></span></div>' +
      '<div class="av-map"><div class="av-land" style="height:' + (H + top) + 'px">' + window.TPLand.build(ch.theme, pos.map((p, i) => ({ x: p.x, y: p.y + top, id: list[i].id })), root.clientWidth || window.innerWidth, H + top) + (won ? (nx ? '<button type="button" class="av-soon av-nextch" data-ch="' + (ci + 1) + '">⛵ ' + label(nx) + ' : ' + nx.name + ' ›</button>' : '<p class="av-soon">⛵ Chapitre ' + (D.chapters.filter((c) => !c.label).length + 1) + ' : ' + D.next + '<br><small>Bientôt</small></p>') : '') + '<div class="av-track" style="height:' + H + 'px"><svg class="av-paths" viewBox="0 0 400 ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + paths + '</svg>' + nodes + '</div></div></div>';
    root.classList.toggle('av-v2', ch.id >= 3);
    if (ch.id >= 3) { const land = root.querySelector('.av-land'); if (land) land.insertAdjacentHTML('afterbegin', '<div class="av-amb" aria-hidden="true"></div><div class="av-vig" aria-hidden="true"></div>' + (window.TPAmb ? TPAmb.sky() : '')); }
    if (window.TPCarte) TPCarte.enhance(root, ch);
    const m2 = root.querySelector('.av-map');
    if (keep != null) m2.scrollTop = keep;
    else { const next = root.querySelector('.av-node.trial.new, .av-node.boss.new') || root.querySelector('.av-node.new'); if (next) requestAnimationFrame(() => { m2.scrollTop = next.offsetTop + (won ? 80 : 0) - m2.clientHeight * .55; }); }
  }

  function camp() {
    const keys = Array.from(new Set([].concat.apply([], ch.nodes.map((n) => (n.s ? [n.s] : [n.pre].concat(n.after || [])))))).filter((k) => k && S.seen[k]);
    modal('av-camp', '<h3>🏕️ Bivouac</h3><p>' + ch.context + '</p><p class="av-ash">🌑 ' + ch.cendre + '</p><h4>Récits retrouvés (' + keys.length + ')</h4><div class="av-list">' + (keys.map((k) => '<button type="button" data-tale="' + k + '">' + ICON[D.story[k].type] + ' ' + D.story[k].title + '</button>').join('') || '<small>Rien pour l\'instant.</small>') + '</div><h4>Les 3 Sceaux</h4><p>🧠 Mémoire : peu de ratés. ⚡ Audace : réussir le défi annoncé. ⚖️ Mesure : gagner en peu de tours. Gagner suffit pour avancer.</p><div class="av-btns"><button type="button" class="big neon small" data-x>OK</button></div>');
    box.querySelector('[data-x]').onclick = close;
    box.querySelectorAll('[data-tale]').forEach((b) => { b.onclick = () => tell(b.dataset.tale); });
  }

  function sheet(n) {
    const d = S.done[n.id], fails = S.fails[n.id] || 0;
    const bots = n.rounds[0].bots.map((b) => '<span>' + face(b.who) + '<small>' + D.cast[b.who][0] + '<br>' + LVL[harder(b.lvl, n)] + (ch.id >= 3 ? '<br><i title="' + STY_TXT[styleOf(b.who)] + '">' + STY_LAB[styleOf(b.who)] + '</i>' : '') + '</small></span>').join('');
    const modes = Array.from(new Set(n.rounds.map((r) => modeName(r) + (r.team ? ' en équipe' : '')))).join(', ');
    const rules = Array.from(new Set(n.rounds.filter((r) => RULES[r.mode]).map((r) => RULES[r.mode](r)))).map((t) => '<p class="av-ash">' + t + '</p>').join('');
    const rows = [
      '🧠 <b>Mémoire</b> : ' + n.seals[0] + ' ratés au plus par manche (en moyenne)',
      '⚡ <b>Audace</b> : ' + D.audace[n.seals[2]],
      '⚖️ <b>Mesure</b> : ' + n.seals[1] + ' tours à toi au plus par manche (en moyenne)'
    ].map((t, i) => '<li class="' + (d && d[SEAL[i][0]] ? 'on' : '') + '">' + t + (d && d[SEAL[i][0]] ? ' ✔' : '') + '</li>').join('');
    const reward = d ? 'Déjà réussie : rejoue pour les Sceaux.' : (isEnd(n) ? '🎁 Chapitre réussi : ' : '🎁 Victoire : ') + money(prize(n));
    modal('av-info', '<h3>' + (n.end ? '🏁' : ICO[n.kind]) + ' ' + n.name + '</h3><p>' + n.desc + '</p><p class="av-meta">' + modes + ' · ' + (n.rounds[0].bots.length + 1) + ' joueurs · ' + (n.cup ? 'tournoi en ' + n.rounds.length + ' manches' : n.need > 1 ? n.need + ' manches à gagner sur ' + n.rounds.length : '1 manche') + ' · difficulté ' + '★'.repeat(n.diff) + ' · environ ' + n.min + ' min</p><div class="av-bots">' + bots + '</div>' + rules + '<ul class="av-sl">' + rows + '</ul>' +
      (n.cup ? '<p class="av-ash">🏆 Tournoi : à chaque manche, le 1er marque 5 points, puis 3, 2 et 1. Il faut finir seul en tête au total.</p>' : '') +
      (veil() ? '<p class="av-ash">🌫️ Palier « Voile » : les cartes restent visibles un peu moins longtemps.</p>' : '') +
      (n.rounds.some((r) => r.ash) ? '<p class="av-ash">🌑 Des cartes cendrées (cerclées de noir) se retournent plus vite.</p>' : '') +
      (fails >= 3 ? '<label class="av-help"><input type="checkbox" id="av-help"> Aide de Pip : adversaires plus distraits (sans le Sceau d\'Audace)</label>' : '') +
      '<p class="av-meta">' + reward + (!d && lootOf(n.id).length ? ' · 🎒 un objet' : '') + '</p><div class="av-btns"><button type="button" class="big ghost small" data-x>Retour</button><button type="button" class="big neon small" data-go1>▶ Jouer</button></div>');
    box.querySelector('[data-x]').onclick = close;
    box.querySelector('[data-go1]').onclick = () => {
      const help = !!(box.querySelector('#av-help') || {}).checked;
      const go = () => start(n, help);
      if (n.pre) tell(n.pre, go); else { close(); go(); }
    };
  }

  /* ---------- Épreuve ---------- */
  let M = null;
  /* arrivée sur une étape : petite cinématique (plus longue et plus épique pour un boss) ; toucher pour passer */
  function intro(n, go) {
    const calm = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (window.TPSet && TPSet.get('noAnim'));
    if (calm || ch.id < 3 || n.kind === 'story' || n.kind === 'quest') { go(); return; }
    const boss = n.kind === 'boss' || !!n.end, bots = (n.rounds[0].bots || []).slice(0, 4);
    const el = document.createElement('div'); el.className = 'av-intro' + (boss ? ' boss' : ''); el.dataset.map = ch.theme;
    el.innerHTML = '<div class="ai-bg"></div><div class="ai-bolt"></div>' + (boss ? '<small class="ai-tag">⚔️ BOSS ⚔️</small>' : '<small class="ai-tag">' + ICO[n.kind] + ' ÉPREUVE</small>') +
      '<h2></h2><p></p><div class="ai-faces">' + bots.map((b, k) => '<span style="--k:' + k + '">' + face(b.who) + '</span>').join('') + '</div><i class="ai-skip">Touche pour passer</i>';
    el.querySelector('h2').textContent = n.name; el.querySelector('p').textContent = boss ? (ch.name || '') : (n.desc || '').split('.')[0];
    document.body.appendChild(el);
    if (window.TPCine && TPCine.blip) TPCine.blip('nar');
    let done = false; const end = () => { if (done) return; done = true; el.classList.add('out'); setTimeout(() => { el.remove(); go(); }, 380); };
    el.onclick = end; setTimeout(end, boss ? 4200 : 1900);
  }
  function start(n, help) { M = { n, help, r: 0, wins: 0, losses: 0, misses: 0, turns: 0, got: {}, pts: [] }; intro(n, round); }
  /* L'Alignement : la grille au-dessus de la table */
  function board(g, R) {
    let b = document.getElementById('av-line');
    if (!g || !R) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'av-line'; b.setAttribute('aria-label', 'Grille de l\'Alignement'); $('#table').appendChild(b); }
    const mine = g.side(g.player('me'));
    b.innerHTML = R.line.map((n, i) => '<i class="' + (g.owner[i] ? (g.owner[i] === mine ? 'own' : 'foe') : '') + '">' + n + '</i>').join('');
  }
  function round() {
    close();
    const n = M.n, R = n.rounds[M.r];
    let turns = 0, over = false, mineLast = false, trios = 0;
    const players = [{ id: 'me', name: 'Vagabond', avatar: window.TPApp.myAvNum(), team: R.team || R.solo ? 0 : undefined }].concat(R.bots.map((b, i) => ({ id: 'adv' + i, name: D.cast[b.who][0], avatar: D.cast[b.who][1], bot: true, lvl: M.help ? LOWER[b.lvl] : harder(b.lvl, n), team: R.solo ? 1 : R.team ? (i === 1 ? 0 : 1) : undefined })));
    window.TPBotSty = {}; R.bots.forEach((b) => { window.TPBotSty[D.cast[b.who][0]] = styleOf(b.who); });
    const opts = { turnMs: 45000 };
    if (R.mode === 'memory') Object.assign(opts, { deal: 0, values: R.values });
    if (R.mode === 'single') opts.winTrios = 1;
    if (R.winTrios) opts.winTrios = R.winTrios;
    if (R.ash) opts.ashMs = R.ash;
    if (R.meFirst) opts.first = 0;
    if (R.mode === 'goal') { opts.goal = R.nums; if (R.or) opts.goalOr = R.or; }
    if (R.mode === 'stop') opts.stop = R.target;
    const finish = (won) => {
      if (over) return; over = true; close(); M.turns += turns; M.r++;
      if (won) M.wins++; else M.losses++;
      /* tournoi : points selon le classement de la manche */
      const g = window.TP.G;
      if (n.cup && g) {
        const w = g.winner, key = (p) => (p.id === w ? 1000 : 0) + p.trios.length * 20 - p.hand.length;
        g.players.slice().sort((a, b) => key(b) - key(a)).forEach((p, k) => { const i = p.id === 'me' ? 0 : +p.id.slice(3) + 1; M.pts[i] = (M.pts[i] || 0) + [5, 3, 2, 1, 0, 0][k]; });
      }
      board(); window.TPApp.stop(); between(won);
    };
    if (veil()) Object.assign(opts, { handMs: 2800, centerMs: 2800 });
    if (R.mode === 'line') opts.line = R.line;
    if (R.mode === 'suite') opts.suite = true;
    if (R.mode === 'stairs') opts.stairs = true;
    if (R.mode === 'poison') opts.poison = R.poison;
    if (R.mode === 'sablier') Object.assign(opts, { winTrios: R.trios, turnMs: R.secs * 1000 });
    if (R.mode === 'hill') opts.hill = R.hill;
    if (R.mode === 'chasse') opts.chasse = { points: R.points, wanted: R.wanted.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]) };
    if (R.mode === 'relais') opts.relais = true;
    if (R.mode === 'braise') opts.braise = R.fuse;
    if (R.solo) opts.quota = R.quota;
    /* la nuit : les cartes se referment plus vite */
    if (R.flash) Object.assign(opts, { handMs: R.flash, centerMs: R.flash });
    if (window.TPGros && window.TPGros.games[R.mode]) {
      if (window.TPAvMusic) TPAvMusic.trial(ch.id, n.kind === 'boss', M ? M.r : 0);
      window.TPApp.theme(tableTheme());
      window.TPGros.start(R.mode, {
        players: players.map((p, i) => ({ name: p.name, team: p.team, lvl: p.lvl, face: i ? face(R.bots[i - 1].who) : '' })),
        opts: Object.assign({ goal: R.goal, max: R.max, marks: R.marks, need: R.need, cards: R.cards, team: R.team, limit: R.limit, crew: R.crew, fails: R.fails, wins: R.wins, head: R.head }, R.meFirst ? { first: 0 } : {}),
        title: modeName(R), card: window.TPApp.card, back: window.TPApp.back,
        ev(name) { if (name === 'turn') turns++; else if (name === 'wrong') { M.misses++; M.bust = 1; } else M.got[name] = 1; },
        end: finish,
        quit() { over = true; M = null; close(); open(); }
      });
      return;
    }
    if (R.mode === 'plafond') {
      window.TPApp.theme(tableTheme());
      if (window.TPAvMusic) TPAvMusic.trial(ch.id, n.kind === 'boss', M ? M.r : 0);
      window.TPPlafond.start({
        players: players.map((p, i) => ({ name: p.name, team: p.team, lvl: p.lvl, face: i ? face(R.bots[i - 1].who) : '' })),
        opts: { goal: R.points, max: R.max }, card: window.TPApp.card, back: window.TPApp.back,
        ev(name) { if (name === 'turn') turns++; if (name === 'wrong') { M.misses++; M.bust = 1; } if (name === 'exact') M.got.exact = 1; if (name === 'gold') M.got.gold = 1; },
        end: finish,
        quit() { over = true; M = null; close(); open(); }
      });
      return;
    }
    if (R.mode === 'cour' || R.mode === 'mise') {
      if (window.TPAvMusic) TPAvMusic.trial(ch.id, n.kind === 'boss', M ? M.r : 0);
      window.TPApp.theme(tableTheme());
      (R.mode === 'cour' ? window.TPCour : window.TPMise).start({
        players: players.map((p, i) => ({ name: p.name, team: p.team, lvl: p.lvl, face: i ? face(R.bots[i - 1].who) : '' })),
        opts: R.mode === 'cour' ? { goal: R.goal, max: R.max, first: R.meFirst ? 0 : undefined } : { chips: R.chips, bonus: R.bonus, max: R.max, first: R.meFirst ? 0 : undefined },
        title: modeName(R), card: window.TPApp.card, back: window.TPApp.back,
        /* les exploits réussis servent de défis d'Audace */
        ev(name) { if (name === 'turn') turns++; else if (name === 'wrong') M.misses++; else M.got[name] = 1; },
        end: finish,
        quit() { over = true; M = null; close(); open(); }
      });
      return;
    }
    if (R.mode === 'danse') {
      if (window.TPAvMusic) TPAvMusic.hush();
      window.TPDanse.start({
        players: players.map((p, i) => ({ name: p.name, lvl: p.lvl, face: i ? face(R.bots[i - 1].who) : window.TPApp.myAv() })),
        opts: { lives: R.lives, start: R.start }, title: modeName(R), pads: R.pads, skin: ch.theme,
        ev(name, len) { if (name === 'turn') turns++; if (name === 'wrong') { M.misses++; M.bust = 1; } if (name === 'done' && len >= 6) M.got.long = 1; },
        end: finish,
        quit() { over = true; M = null; close(); open(); }
      });
      return;
    }
    if (R.mode === 'liar') {
      if (window.TPAvMusic) TPAvMusic.trial(ch.id, n.kind === 'boss', M ? M.r : 0);
      window.TPApp.theme(tableTheme());
      window.TPLiar.start({
        players: players.map((p, i) => ({ name: p.name, team: p.team, lvl: p.lvl, face: i ? face(R.bots[i - 1].who) : '' })),
        opts: { mine: R.mine, first: R.meFirst ? 0 : undefined },
        card: window.TPApp.card, back: window.TPApp.back,
        ev(name) {
          if (name === 'turn') turns++;
          if (name === 'wrong' || name === 'busted') M.misses++;
          if (name === 'caught') M.got.catch = 1;
          if (name === 'bluff') { M.bluffs = (M.bluffs || 0) + 1; if (M.bluffs >= 3) M.got.bluff = 1; }
          if (name === 'lied') M.lied = 1;
        },
        end: finish,
        quit() { over = true; M = null; close(); open(); }
      });
      return;
    }
    window.TPApp.start({
      players, opts, theme: tableTheme(), teams: !!(R.team || R.solo), music: 'av_' + (n.kind === 'boss' ? 'gardien' : 'jeu' + ch.id),
      goal: () => {
        const g = window.TP.G;
        if (R.mode === 'line') { board(g, R); return 'aligne 3'; }
        if (R.mode === 'poison') return '☠️ ' + R.poison;
        if (R.mode === 'hill') { if (!g) return 'sois seul en tête'; const me = g.player('me'), foe = Math.max.apply(null, g.players.filter((p) => g.side(p) !== g.side(me)).map((p) => p.hill || 0)); return '⛰️ ' + (me.hill || 0) + '/' + R.hill + ' · adv. ' + foe + '/' + R.hill; }
        if (R.mode === 'chasse') { if (!g) return 'avis de recherche'; const w = g.wanted(), me = g.player('me'), foe = Math.max.apply(null, g.players.filter((p) => g.side(p) !== g.side(me)).map((p) => g.pts(p))); return '📜 ' + (w == null ? '—' : w) + (g.teams ? ' · vous ' : ' · toi ') + g.pts(me) + '/' + R.points + ' · adv. ' + foe; }
        if (R.mode === 'relais') { if (!g) return 'relais : 3 trios'; const t = g.camp(g.player('me')).map((x) => x.trios.length); return '🤝 ' + (t[0] + (t[1] || 0)) + '/3 · chacun au moins 1'; }
        if (R.mode === 'braise') { if (!g || g.ember == null) return '🔥 la braise circule'; const h = g.players[g.ember]; return '🔥 ' + (h.id === 'me' ? 'chez toi' : 'chez ' + h.name) + ' · ' + g.fuse + ' tour' + (g.fuse > 1 ? 's' : ''); }
        if (g && g.boom) { const b = g.boom; g.boom = null; window.TPToast('💥 La braise éclate chez ' + (b.pid === 'me' ? 'toi' : g.player(b.pid).name) + (b.num != null ? ' : un trio perdu' : '')); }
        if (R.mode === 'solo') { if (!g) return 'seul contre tous'; const sum = (t) => g.players.filter((p) => p.team === t).reduce((s, p) => s + p.trios.length, 0); return '⚔️ toi ' + sum(0) + '/' + R.quota[0] + ' · eux ' + sum(1) + '/' + R.quota[1]; }
        if (R.mode === 'course') return '🏁 premier à ' + R.winTrios + ' trios';
        if (R.mode === 'sablier') return '⏳ tour ' + Math.min(turns, R.turns) + '/' + R.turns;
        if (R.mode === 'suite' && g) { const t = [].concat(...g.camp(g.player('me')).map((x) => x.trios)); return t.length ? 'suite avec ' + Array.from(new Set([].concat.apply([], t.map((v) => [v - 1, v + 1])))).filter((v) => v > 0 && v <= 12).sort((a, b) => a - b).join(' · ') : '2 trios qui se suivent'; }
        if (R.mode === 'stairs' && g) { const f = g.player('me').floors || []; return 'il manque : ' + [1, 2, 3].filter((v) => !f.includes(v)).map((v) => (v * 4 - 3) + '–' + v * 4).join(' · '); }
        if (n.cup) return 'manche ' + (M.r + 1) + '/' + n.rounds.length + ' · toi ' + (M.pts[0] || 0) + ' pts';
        if (R.mode === 'single' && R.turns) return 'tour ' + Math.min(turns, R.turns) + '/' + R.turns;
        if (R.mode === 'goal') return 'vise ' + R.nums.join(' · ') + (R.or ? ' ou ' + R.or + ' trios' : '');
        if (R.mode === 'stop' && g) { const me = g.player('me'), best = Math.max.apply(null, g.players.filter((p) => p.id !== 'me').map((p) => p.bank || 0)); return '🏦 ' + (me.bank || 0) + '/' + R.target + (me.pot ? ' +' + me.pot : '') + ' · adv. ' + best; }
        return n.rounds.length > 1 ? 'manche ' + (M.r + 1) : '';
      },
      choose(g, p) {
        if (p.id !== 'me') {
          /* un adversaire sécurise s'il a assez, sinon il tente parfois sa chance */
          const sure = p.pot >= 8 || Math.random() < .55;
          window.TPToast(p.name + (sure ? ' sécurise ' + p.pot + ' points' : ' dit : encore !'));
          setTimeout(() => { if (window.TP.G === g) { g.choose(!sure); window.TPApp.go(); } }, 1100); return;
        }
        modal('av-info av-choose', '<h3>🔥 Quitte ou Cendre</h3><p class="av-score">' + p.pot + ' points en jeu</p><p class="av-meta">À l\'abri : ' + (p.bank || 0) + ' / ' + R.target + '</p><div class="av-btns"><button type="button" class="big ghost small" data-more>🎲 Encore !</button><button type="button" class="big neon small" data-safe>🏦 Je sécurise</button></div>');
        const pick = (more) => { close(); if (!more && (p.potN || 0) >= 2) M.got.double = 1; if (window.TP.G === g) { g.choose(more); window.TPApp.go(); } };
        box.querySelector('[data-more]').onclick = () => pick(true);
        box.querySelector('[data-safe]').onclick = () => pick(false);
      },
      chosen() { if (box && box.classList.contains('av-choose')) close(); },
      turn(g) {
        if (g.current().id !== 'me' || g.again) return true;
        if (R.turns && turns >= R.turns) { setTimeout(() => finish(false), 0); return false; }
        turns++; return true;
      },
      miss(pid) { if (pid === 'me') M.misses++; },
      trio(d, g) {
        const P = d.parts || [], mine = d.pid === 'me';
        if (window.TPAmb && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
          const who = mine ? null : R.bots[+String(d.pid).replace('adv', '')], tb = $('#table');
          if (d.num === 7 && tb) { const bl = document.createElement('div'); bl.className = 'tp-bolt'; bl.innerHTML = '<svg viewBox="0 0 100 200" preserveAspectRatio="none"><path d="M58 0 38 78h18L30 200l48-96H58l22-104z"/></svg>'; tb.appendChild(bl); setTimeout(() => bl.remove(), 1300); }
          if (tb) { const rx = document.createElement('div'); rx.className = 'tp-react' + (mine ? ' me' : ''); rx.innerHTML = '<span>' + (mine ? window.TPApp.myAv() : who ? face(who.who) : '') + '</span><i>' + (d.num === 7 ? '⚡' : mine ? '✨' : '💢') + '</i>'; tb.appendChild(rx); setTimeout(() => rx.remove(), 1500); }
        }
        if (R.mode === 'poison' && d.num === R.poison) { if (mine) M.poisoned = 1; window.TPToast('☠️ Trio empoisonné : un trio perdu'); mineLast = false; return; }
        if (R.mode === 'line') board(g, R);
        if (mine) {
          if (!trios) M.got.first = 1;
          if (mineLast) M.got.combo = 1;
          if (d.num === 7) M.got.seven = 1;
          if (g.opts.chasse && g.wanted(d.num) === d.num) M.got.bounty = 1;
          if (d.num >= 10) M.got.high = 1;
          if (d.num <= 3) M.got.low = 1;
          /* gagner d'un coup avec 2 trios dans le même tour compte comme un doublé */
          if (g.opts.stop && g.banked && g.banked.pid === 'me' && g.banked.n >= 2) M.got.double = 1;
          if ([1, 2, 11, 12].includes(d.num)) M.got.extreme = 1;
          if (P.length === 3 && P.every((x) => x.from === 'center')) M.got.center = 1;
          if (P.length === 3 && P.every((x) => x.from === 'hand' && x.pid !== 'me')) M.got.steal = 1;
        }
        if (mine && g.opts.braise && g.passed) M.got.passe = 1;
        if (mine && g.opts.relais) { const t = g.camp(g.player('me')).map((x) => x.trios.length); if (t.every((v) => v > 0)) M.got.relais = 1; }
        trios++;
        /* en équipe, un trio du partenaire ne casse pas la série */
        const ally = !mine && g.teams && g.player(d.pid).team === g.player('me').team;
        if (!ally) mineLast = mine;
      },
      end(p, g) { finish(g.teams ? g.teamWin === g.player('me').team : p.id === 'me'); },
      quit() { over = true; M = null; board(); close(); open(); }
    });
  }

  function between(won) {
    const n = M.n, left = n.rounds.length - M.r;
    open(true);
    if (n.cup) {
      const R0 = n.rounds[0], names = ['Toi'].concat(R0.bots.map((b) => D.cast[b.who][0]));
      const table = '<ol class="av-cup">' + names.map((nm, i) => [nm, M.pts[i] || 0, i]).sort((a, b) => b[1] - a[1]).map((x) => '<li class="' + (x[2] ? '' : 'cup-me') + '"><span>' + x[0] + '</span><b>' + x[1] + ' pts</b></li>').join('') + '</ol>';
      const top = names.every((nm, i) => !i || (M.pts[0] || 0) > (M.pts[i] || 0));
      if (!left) { M.table = table; return result(top); }
      modal('av-info', '<h3>🏆 Classement</h3>' + table + '<p>Manche suivante : ' + modeName(n.rounds[M.r]) + '.</p><div class="av-btns"><button type="button" class="big ghost small" data-x>Abandonner</button><button type="button" class="big neon small" data-go1>Manche suivante</button></div>');
      box.querySelector('[data-x]').onclick = () => { M = null; close(); };
      box.querySelector('[data-go1]').onclick = round;
      return;
    }
    if (M.wins >= n.need) return result(true);
    if (M.wins + left < n.need) return result(false);
    modal('av-info', '<h3>' + (won ? '✅ Manche gagnée' : '❌ Manche perdue') + '</h3><p class="av-score">' + M.wins + ' — ' + M.losses + '</p><p>Il te faut ' + n.need + ' manches. Suivante : ' + modeName(n.rounds[M.r]) + '.</p><div class="av-btns"><button type="button" class="big ghost small" data-x>Abandonner</button><button type="button" class="big neon small" data-go1>Manche suivante</button></div>');
    box.querySelector('[data-x]').onclick = () => { M = null; close(); };
    box.querySelector('[data-go1]').onclick = round;
  }

  function result(won) {
    const m = M, n = m.n; M = null;
    if (!won) {
      S.fails[n.id] = (S.fails[n.id] || 0) + 1; save(); draw();
      const foe = (n.rounds[n.rounds.length - 1].bots || [])[0], TAUNT = ['« Pas mal. Mais pas assez. »', '« Encore un essai, Vagabond ? »', '« Je t\'attendais plus fort. »', '« La prochaine fois, peut-être. »', '« Tu as failli m\'avoir. Failli. »'];
      const defeat = foe && ch.id >= 3 ? '<div class="av-def"><span class="ad-face">' + face(foe.who) + '</span><p><b>' + D.cast[foe.who][0] + '</b>' + TAUNT[(S.fails[n.id] + n.id.length) % TAUNT.length] + '</p></div>' : '';
      modal('av-info', defeat + '<h3>🌊 La marée l\'emporte</h3><p>Rien n\'est perdu : retente quand tu veux.</p>' + (m.table || '') + (S.fails[n.id] >= 3 ? '<p class="av-ash">🐾 L\'aide de Pip est disponible (facultative).</p>' : '') + '<div class="av-btns"><button type="button" class="big ghost small" data-x>Carte</button><button type="button" class="big neon small" data-go1>Rejouer</button></div>');
      box.querySelector('[data-x]').onclick = close;
      box.querySelector('[data-go1]').onclick = () => sheet(n);
      return;
    }
    const first = !S.done[n.id], old = S.done[n.id] || { m: 0, a: 0, s: 0 };
    const aud = n.seals[2] === 'sweep' ? !m.losses : n.seals[2] === 'honest' ? !m.lied : n.seals[2] === 'clean' || n.seals[2] === 'flow' ? !m.bust : n.seals[2] === 'nopoison' ? !m.poisoned : !!m.got[n.seals[2]];
    const now = { m: m.misses <= n.seals[0] * m.r ? 1 : 0, a: aud && !m.help ? 1 : 0, s: m.turns <= n.seals[1] * m.r ? 1 : 0 };
    S.done[n.id] = { m: old.m | now.m, a: old.a | now.a, s: old.s | now.s }; delete S.fails[n.id]; save();
    const got = first ? window.TPTr.reward(prize(n).tk, prize(n).xp) : null, won_items = loot(n.id), rel = first ? relicOf(ch, n) : null, pts = grantPts(ch, n), rejeu = first ? 0 : window.TPTr.bonus(Math.max(2, Math.round(prize(n).tk * .15)));
    draw();
    modal('av-info', '<h3>' + (isEnd(n) ? '💠 ' + ch.stone + ' !' : '🏆 Victoire') + '</h3><div class="av-got">' + SEAL.map((x, i) => '<span class="' + (now[x[0]] ? 'on' : '') + '" style="animation-delay:' + (i * .2) + 's"><i>' + x[1] + '</i>' + x[2] + '</span>').join('') + '</div>' + (m.table || '') + '<p class="av-meta">Ratés : ' + m.misses + ' (limite ' + n.seals[0] * m.r + ') · Tes tours : ' + m.turns + ' (limite ' + n.seals[1] * m.r + ')</p>' + (got ? (isEnd(n) ? '<p class="av-meta">🏆 ' + label(ch) + ' terminé !</p>' : '') + '<p class="av-score">' + money(got) + '</p>' : '') + (pts ? '<p class="av-score">⭐ +' + pts.toLocaleString('fr-FR') + ' points (classement général)</p>' : '') + (rejeu ? '<p class="av-score">🪙 +' + rejeu + ' (victoire rejouée)</p>' : '') + relicBox(rel) + '<div class="av-btns"><button type="button" class="big neon small" data-go1>Continuer</button></div>');
    if (ch.id >= 3 && window.TPMini && !n.end && n.kind !== 'boss' && !TPMini.done.has(n.id)) {
      const bt = document.createElement('button'); bt.type = 'button'; bt.className = 'big ghost small'; bt.textContent = '⚡ Mini-défi (+3 🪙)';
      const row = box.querySelector('.av-btns'); if (row) { row.insertBefore(bt, row.firstChild); bt.onclick = () => { bt.disabled = true; TPMini.play(n.id, (ok) => { bt.textContent = ok ? '✅ Bonus gagné : +3 🪙' : '❌ Raté'; draw(); }); }; }
    }
    box.querySelector('[data-go1]').onclick = () => {
      close();
      const queue = [];
      const go2 = () => { (n.after || []).forEach((k) => queue.push(k)); if (first) (n.then || []).forEach((k) => { if (!S.seen[k]) queue.push(k); }); const play2 = () => { const k = queue.shift(); if (k) tell(k, play2); }; play2(); };
      if (first && isEnd(n) && ch.id >= 3 && window.TPCinema) { const tr = ch.nodes.filter((x) => x.kind !== 'story'); TPCinema.chapterEnd({ id: ch.id, name: ch.name, stone: ch.stone, trials: tr.filter((x) => S.done[x.id]).length, seals: seals(), scenes: Object.keys(S.seen).filter((k) => S.seen[k]).length }, go2); return; }
      go2();
    };
  }

  /* ---------- Butin d'aventure : petits objets gagnés à certaines étapes (aucun titre, aucune couleur) ---------- */
  const lootOf = () => []; /* plus d'objets de la boutique dans l'Aventure : voir les reliques ci-dessous */
  /* donne les objets d'une étape réussie, et renvoie ceux qu'on n'avait pas encore */
  function loot(id) { return lootOf(id).filter((x) => !window.TPTr.owns(x.id)).map((x) => { window.TPTr.give(x.id); return x; }); }
  const lootBox = (l) => (l.length ? '<div class="av-loot">' + l.map((it) => '<div><i class="lk-' + it.kind + '">' + (it.kind === 'dance' ? '💃' : it.kind === 'frame' ? window.TPApp.avWith(window.TPCos.classes(it.id)) : window.TPCos.art(it)) + '</i><span><small>Nouvel objet · ' + window.TPCos.KINDS[it.kind].name + '</small><b>' + it.name + '</b></span></div>').join('') + '<p>À porter depuis la Boutique.</p></div>' : '');

  /* ---------- Points d'Aventure (classement général) : un chapitre rapporte 2000 points, +100 par chapitre ; le boss en donne 40 % ---------- */
  const CPTS = (c) => 2000 + 100 * (c.id - 1);
  function nodePts(c, n) {
    if (c.label || n.kind === 'story') return 0;
    const real = c.nodes.filter((x) => x.kind !== 'story'), boss = real.filter(isEnd).length, others = real.length - boss;
    return isEnd(n) ? Math.round(CPTS(c) * .4 / Math.max(1, boss)) : Math.ceil(CPTS(c) * .6 / Math.max(1, others));
  }
  function grantPts(c, n) {
    if (!window.TPSeason || !TPSeason.addTotal || S.pg[n.id]) return 0;
    const p = nodePts(c, n); if (!p) return 0;
    S.pg[n.id] = 1; save(); (TPSeason.addTotal(p) || []).forEach((m) => { if (window.TPToast) window.TPToast(m); }); return p;
  }
  /* Reliques de l'Aventure : créées pour l'histoire, séparées de la boutique ---------- */
  const RIC = ['🏺', '🪶', '🧭', '🔔', '🕯️', '🪞', '📿', '🧿', '⚓', '🔭'];
  const hsum = (t) => Array.from(t).reduce((a, c) => a + c.charCodeAt(0), 0);
  function relicOf(c, n) {
    if (n.kind === 'story') { const st = D.story[n.s]; return st && st.type === 'journal' ? { icon: '📖', name: st.title, kind: 'Page de journal', desc: 'Une page du journal du Vagabond, trouvée dans « ' + c.name + ' ».' } : null; }
    if (isEnd(n)) return { icon: '💠', name: c.stone, kind: 'Pierre', desc: 'Gardée à la fin de « ' + c.name + ' ».' };
    if (n.kind === 'quest') return { icon: '🗝️', name: 'Trophée : ' + n.name, kind: 'Trophée de quête', desc: 'Rapporté de la quête « ' + n.name + ' » (' + c.name + ').' };
    return { icon: RIC[hsum(n.id) % RIC.length], name: 'Souvenir : ' + n.name, kind: 'Souvenir', desc: 'Gagné en réussissant « ' + n.name + ' » (' + c.name + ').' };
  }
  const relicBox = (r) => (r ? '<div class="av-loot av-rel"><div><i>' + r.icon + '</i><span><small>Nouvelle relique · ' + r.kind + '</small><b>' + r.name + '</b></span></div><p>Rangée dans le Livre de l\'Aventure (📖 sur la carte).</p></div>' : '');
  function book() {
    let tot = 0, own = 0;
    const secs = D.chapters.map((c, ci) => {
      if (ci > 0 && !opened(ci)) return '';
      const list = c.nodes.map((n) => ({ n, r: relicOf(c, n) })).filter((x) => x.r);
      const got = list.filter((x) => isDone(x.n)); tot += list.length; own += got.length;
      return '<h4>' + label(c) + ' · ' + c.name + ' <small>' + got.length + ' / ' + list.length + '</small></h4><div class="av-rgrid">' + list.map((x) => isDone(x.n) ? '<div class="on" title="' + x.r.desc.replace(/"/g, '') + '"><i>' + x.r.icon + '</i><b>' + x.r.name + '</b></div>' : '<div><i>❔</i><b>???</b></div>').join('') + '</div>';
    }).join('');
    modal('av-info av-book', '<h3>📖 Livre de l\'Aventure</h3><p class="av-meta">' + own + ' / ' + tot + ' reliques trouvées. Elles se gagnent seulement en jouant.</p><div class="av-bkscroll">' + secs + '</div><div class="av-btns"><button type="button" class="big ghost small" data-x>Fermer</button></div>');
  }

  /* ---------- Entrée ---------- */
  function open(silent) {
    S = load();
    { let back = 0; D.chapters.forEach((c) => c.nodes.forEach((n) => { if (S.done[n.id]) back += grantPts(c, n); })); if (back && window.TPToast) setTimeout(() => window.TPToast('⭐ Points d\'Aventure rattrapés : +' + back.toLocaleString('fr-FR')), 600); }
    /* les étapes réussies avant l'arrivée du butin le donnent aussi */
    allNodes().forEach((n) => { if (S.done[n.id]) loot(n.id); }); window.TPApp.show('adv'); window.TPApp.theme(tableTheme()); draw(); music();
    if (!silent && !S.seen[ch.nodes[0].s]) tell(ch.nodes[0].s);
  }
  /* reprend le dernier chapitre ouvert */
  function latest() { S = load(); let i = 0; while (D.chapters[i + 1] && opened(i + 1)) i++; ch = D.chapters[i]; }
  function goChapter(i) { if (!D.chapters[i] || !opened(i)) return; ch = D.chapters[i]; const m = $('#adv .av-map'); if (m) m.remove(); open(); }
  let rs = null;
  window.addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { const a = $('#adv'), art = a && a.querySelector('.av-land-art'); if (art && !a.classList.contains('hidden') && Math.abs(a.clientWidth - art.getAttribute('width')) > 8) draw(); }, 250); });
  function leave() { window.TPLiar.stop(); window.TPPlafond.stop(); window.TPDanse.stop(); window.TPCour.stop(); window.TPMise.stop(); window.TPGros.stop(); board(); close(); M = null; window.TPApp.show('home'); }

  document.addEventListener('click', (e) => {
    if (e.target.closest('#btn-adv')) { if (D.locked) window.TPToast('🔒 Le Mode Aventure ouvre bientôt'); else if (window.TPApp.ready()) { const go = () => { const m = $('#adv .av-map'); if (m) m.remove(); latest(); open(); }; if (window.TPCinema) TPCinema.opening(go); else go(); } return; }
    const c = e.target.closest('#adv [data-ch]'); if (c) { if (!c.disabled) goChapter(+c.dataset.ch); return; }
    const a = e.target.closest('#adv [data-av]'); if (a) { if (a.dataset.av === 'home') leave(); else if (a.dataset.av === 'book') book(); else camp(); return; }
    const b = e.target.closest('#adv [data-node]'); if (!b) return;
    const n = byId[b.dataset.node];
    if (!unlocked(n)) { window.TPToast(n.secret ? 'Chemin secret : ' + ch.secretSeals + ' Sceaux d\'épreuves' : n.kind === 'boss' && (n.req || []).every((r) => isDone(byId[r])) ? 'Il faut ' + ch.bossSeals + ' Sceaux : rejoue des épreuves' : 'Termine d\'abord le chemin'); return; }
    if (n.kind === 'story') tell(n.s); else sheet(n);
  });

  /* verrou : le bouton est visible, mais on n'entre pas tant que « locked » est vrai (aventure-data.js) */
  if (D.locked) { const b = $('#btn-adv'); if (b) { b.classList.add('av-locked'); b.setAttribute('aria-disabled', 'true'); b.innerHTML = '<span><span class="av-compass" aria-hidden="true"><i>🔒</i></span>Mode Aventure</span><small>Bientôt disponible</small>'; } }

  window.TPAdventure = { open, tell, chapter: goChapter, busy: () => !!M || !!document.querySelector('.av-story'), export: () => load(), pts: () => { let t = 0; const per = D.chapters.filter((c) => !c.label).map((c) => { const v = c.nodes.reduce((a, n) => a + nodePts(c, n), 0); t += v; return [c.id, v]; }); return { total: t, per }; }, clean, state: () => S, match: () => M };
})();
