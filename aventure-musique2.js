/* Mode Aventure : musiques de boss, de finale et de scènes, composées par le code (aucun fichier).
   Chaque morceau a sa mélodie (générée à partir d'une graine), ses accords, ses percussions ; les boss et le finale
   utilisent le moteur « orchestral » (chœur, taiko, cordes, cuivres, changement de ton). Rien n'est enregistré : tout se calcule. */
(function () {
  const M = window.TPMusic; if (!M || !M.compose) return;
  const seeded = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const RH = ['n--nn-n-n--nn-n-', 'n-n-n-nnn-n-n---', 'n---n-n-n---n-n-', 'n-nn-nn-n-nn-n--', 'n-------n-n-n-n-', 'nn-n-n--nn-n-n--', 'n--n--n-n-n-----', 'n-n-nn--n-n-nn--'];
  const SLOW = ['n-------n-------', 'n-----n-n-------', 'n---n---n---n---', 'n-------n---n---'];
  const dig = (n) => Math.max(5, Math.min(17, n)).toString(36);
  /* 4 mesures de mélodie sur la progression donnée */
  function line(R, prog, bank, last) {
    let cur = 7 + prog[0] + (R() < .5 ? 0 : 2);
    return prog.map((root, bar) => {
      const rh = bank[Math.floor(R() * bank.length)], tones = [root, root + 2, root + 4, root + 7, root + 9, root + 11];
      let out = '', onsets = rh.split('').filter((c) => c === 'n').length, seen = 0;
      for (let i = 0; i < rh.length; i++) {
        if (rh[i] !== 'n') { out += rh[i]; continue; }
        seen++;
        if (last && bar === 3 && seen === onsets) cur = 7; else {
          cur += [-2, -1, -1, 0, 1, 1, 2, 3][Math.floor(R() * 8)];
          if (R() < .55) cur = tones.reduce((b, t) => (Math.abs(t - cur) < Math.abs(b - cur) ? t : b), tones[0]);
          if (cur < 5) cur += 3; if (cur > 16) cur -= 3;
        }
        out += dig(cur);
      }
      return out;
    });
  }
  const PROGS = [[[0, 5, 3, 4], [2, 5, 3, 4]], [[0, 6, 3, 4], [2, 6, 5, 0]], [[0, 3, 6, 4], [5, 3, 4, 0]], [[0, 0, 5, 6], [3, 5, 6, 4]], [[0, 4, 5, 3], [3, 4, 2, 0]], [[0, 1, 0, 6], [3, 1, 6, 0]]];
  const DRUMS = [
    { k: 'x...x...x...x...', s: '....s.......s...', h: 'hhhohhhohhhohhho', bl: 'r.rrr.r.r.rrr.o.', cp: 'x...x...x...x...', t: 'D..D..D.D...D.D.' },
    { k: 'x.xx..x.x.xx..x.', s: '....s.......s..s', h: 'h.h.h.h.h.h.h.ho', bl: 'rr.rr.r.rr.rr.o.', cp: 'x-......x-......', t: 'D.D...D.D.D...DD' },
    { k: 'x.....x...x.x...', s: '....s.......s...', h: 'a.aaa.aaa.aaa.aa', bl: 'r..r..5.r..r..o.', cp: '..x.x...x.x...x.', t: 'D...D...D..DD...' }
  ];
  /* épreuves : [id, bpm, tonalité, gamme, mélodie, accompagnement, basse] */
  const BOSS = [
    [3, 158, 47, 'dor', 'brass', 'accordion', 'upright'], [4, 150, 45, 'phry', 'dist', 'marimba', 'dist'], [5, 148, 48, 'min', 'saw', 'bell', 'synth'], [6, 144, 46, 'harm', 'oud', 'strings', 'sub'],
    [7, 140, 45, 'min', 'horn', 'strings', 'upright'], [8, 138, 43, 'mix', 'dist', 'guitar', 'upright'], [9, 152, 38, 'loc', 'dist', 'brass', 'dist'], [10, 160, 52, 'lyd', 'chip', 'marimba', 'synth'],
    [11, 146, 50, 'lyd', 'horn', 'epiano', 'sub'], [12, 134, 44, 'phry', 'brass', 'harpsi', 'synth'], [13, 142, 48, 'lyd', 'saw', 'celesta', 'sub'], [14, 136, 42, 'phry', 'theremin', 'organ', 'sub'],
    [15, 150, 41, 'harm', 'brass', 'steel', 'dist'], [16, 128, 46, 'phry', 'oud', 'strings', 'sub'], [17, 140, 51, 'min', 'bell', 'strings', 'synth'], [18, 138, 45, 'dor', 'horn', 'marimba', 'sub'],
    [19, 152, 47, 'harm', 'brass', 'harpsi', 'upright'], [62, 140, 42, 'min', 'chip', 'saw', 'dist'], [63, 126, 52, 'maj', 'chip', 'epiano', 'synth'], [65, 156, 40, 'phry', 'dist', 'chip', 'dist']
  ];
  const FORM_BOSS = ['p', 'p', 'a', 'a', 'a', 'a', 'b', 'b', 'b', 'b', 'a', 'a', 'b', 'b', 'b', 'b', 'p', 'p', 'b', 'b', 'b', 'b', 'b', 'b'];
  BOSS.forEach(([id, bpm, key, sc, lead, comp, bass], n) => {
    const R = seeded(id * 7919 + 13), pr = PROGS[n % PROGS.length], d = DRUMS[n % DRUMS.length], A = pr[0], B = pr[1];
    M.compose('av_boss' + id, { bpm, key, sc, A, B, lead, comp, bass, k: d.k, s: d.s, h: d.h, bl: d.bl, cp: d.cp, mA: line(R, A, RH, false), mB: line(R, B, RH, true),
      epic: 1, taiko: d.t, form: FORM_BOSS, mod: [[18, 24, 2]], horn2: n % 2 === 0, rev: .4, dly: .22, amb: ['thunder'] });
  });
  /* épreuves : une deuxième musique par chapitre, pour varier (tirée au hasard) */
  const JEUB = [[3, 142, 'accordion'], [4, 120, 'flute'], [5, 134, 'celesta'], [6, 112, 'oud'], [7, 118, 'harpsi'], [8, 110, 'whistle'], [9, 126, 'marimba'], [10, 148, 'chip'], [11, 122, 'steel'], [12, 116, 'bell'],
    [13, 130, 'bell'], [14, 108, 'theremin'], [15, 124, 'brass'], [16, 114, 'oud'], [17, 128, 'celesta'], [18, 120, 'flute'], [19, 126, 'harpsi'], [20, 132, 'steel']];
  JEUB.forEach(([id, bpm, lead], n) => {
    const R = seeded(id * 104729 + 7), pr = PROGS[(n + 2) % PROGS.length], d = DRUMS[(n + 1) % DRUMS.length], base = 44 + (id * 5) % 9, sc = ['dor', 'min', 'maj', 'mix', 'lyd', 'phry'][(n + 3) % 6];
    M.compose('av_jeub' + id, { bpm, key: base, sc, A: pr[0], B: pr[1], lead, comp: ['strings', 'guitar', 'marimba', 'epiano'][n % 4], bass: ['upright', 'sub', 'synth'][n % 3], k: d.k, s: d.s, h: d.h, bl: d.bl, cp: d.cp,
      mA: line(R, pr[0], RH, false), mB: line(R, pr[1], RH, true), rev: .35, arp: n % 3 === 0 ? 1 : 0 });
  });
  /* ---------- LA BATTLE FINALE : 40 mesures, 3 tonalités, chœur, taiko, cordes, cuivres ---------- */
  const FIN = ['p', 'p', 'p', 'p', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'p', 'p', 'a', 'a', 'a', 'a', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'p', 'p'];
  const fr = seeded(20201201), fA = [0, 5, 6, 4], fB = [3, 5, 4, 0];
  M.compose('av_final', { bpm: 152, key: 45, sc: 'harm', A: fA, B: fB, lead: 'brass', comp: 'strings', bass: 'dist', k: 'x.xx..x.x.xx..x.', s: '....s.......s..s', h: 'h.h.h.h.h.h.h.ho', bl: 'rr.rr.r.rr.rr.o.', cp: 'x-......x-......',
    mA: ['7---8---7-a-8---', 'c---b---9---7---', 'a---9---8-c-a---', 'b---8---6-4-----'], mB: ['e---c-e-g---e---', 'c---a-c-e---c---', 'b---8-b-d-b-8---', 'g-e-c-b-9-7-----'],
    epic: 1, taiko: 'D.D...D.D.D...DD', form: FIN, mod: [[26, 34, 2], [34, 38, 4]], horn2: true, rev: .45, dly: .25, sev: 0, amb: ['thunder', 'toll'] });
  /* deuxième couche du finale : même thème, plus sombre (manches du milieu) */
  M.compose('av_final2', { bpm: 138, key: 40, sc: 'phry', A: [0, 1, 0, 6], B: [3, 1, 6, 0], lead: 'horn', comp: 'strings', bass: 'dist', k: 'x.....x...x.x...', s: '....s.......s...', h: 'a.aaa.aaa.aaa.aa', bl: 'r..r..5.r..r..o.', cp: 'x...x...x...x...',
    mA: line(seeded(777), [0, 1, 0, 6], RH, false), mB: line(seeded(778), [3, 1, 6, 0], RH, true), epic: 1, taiko: 'D...D...D..DD...', form: FORM_BOSS, mod: [[18, 24, 3]], rev: .5, amb: ['toll'] });
  /* ---------- scènes : citadelle, couture, épilogue ---------- */
  M.compose('av_citadelle', { bpm: 88, key: 47, sc: 'dor', A: [0, 5, 3, 4], B: [2, 5, 6, 0], lead: 'horn', comp: 'harpsi', bass: 'upright', k: 'x...............', s: '................', h: 'a...a...a...a...', bl: 'r.......5.......', cp: 'x.......x.......',
    mA: line(seeded(31), [0, 5, 3, 4], SLOW, false), mB: line(seeded(32), [2, 5, 6, 0], SLOW, true), epic: 1, taiko: 'D.......D.......', rev: .6, amb: ['wind'] });
  M.compose('av_couture', { bpm: 96, key: 38, sc: 'loc', A: [0, 1, 0, 6], B: [5, 3, 1, 0], lead: 'theremin', comp: 'organ', bass: 'sub', k: 'x...............', s: '................', h: 'a...........a...', bl: 'r...............', cp: 'x...............',
    mA: line(seeded(41), [0, 1, 0, 6], SLOW, false), mB: line(seeded(42), [5, 3, 1, 0], SLOW, true), epic: 1, taiko: 'D.......D...D...', rev: .85, dly: .4, amb: ['whale', 'toll', 'thunder'] });
  M.compose('av_epilogue', { bpm: 66, key: 52, sc: 'maj', A: [0, 5, 3, 4], B: [3, 4, 0, 0], lead: 'flute', comp: 'strings', bass: 'sub', k: '................', s: '................', h: '................', bl: 'r...............', cp: 'x...............',
    mA: ['4-------7---9---', '5-------8---a---', '4---7---9---b---', '9-------7-------'], mB: ['b-------9-------', 'a---8---7-------', '9---b---d-------', 'b-------7-------'], rev: .75, dly: .35, arp: 2, amb: ['wave', 'gull'] });
  M.compose('av_suspense', { bpm: 84, key: 44, sc: 'phry', A: [0, 1, 0, 3], B: [5, 3, 1, 0], lead: 'bell', comp: 'strings', bass: 'sub', k: 'x...............', s: '................', h: '....a.......a...', bl: 'r...............', cp: 'x...............',
    mA: line(seeded(51), [0, 1, 0, 3], SLOW, false), mB: line(seeded(52), [5, 3, 1, 0], SLOW, true), rev: .8, dly: .4, arp: 2, amb: ['drip', 'creak'] });
  /* cartes : une deuxième musique calme par chapitre, tirée en alternance avec la première */
  const MAPB = [[3, 'steel', 'guitar'], [4, 'flute', 'marimba'], [5, 'celesta', 'strings'], [6, 'oud', 'strings'], [7, 'harpsi', 'strings'], [8, 'whistle', 'guitar'], [9, 'marimba', 'strings'], [10, 'celesta', 'marimba'],
    [11, 'flute', 'epiano'], [12, 'bell', 'harpsi'], [13, 'bell', 'strings'], [14, 'theremin', 'organ'], [15, 'steel', 'strings'], [16, 'oud', 'strings'], [17, 'celesta', 'strings'], [18, 'flute', 'marimba'], [19, 'horn', 'harpsi'], [20, 'flute', 'strings']];
  MAPB.forEach(([id, lead, comp], n) => {
    const R = seeded(id * 31337 + 5), pr = PROGS[(n + 4) % PROGS.length], base = 46 + (id * 3) % 8, sc = ['dor', 'maj', 'min', 'lyd', 'mix', 'phry'][(n + 1) % 6];
    M.compose('av_mapb' + id, { bpm: 66 + (id * 7) % 20, key: base, sc, A: pr[0], B: pr[1], lead, comp, bass: 'sub', k: 'x...............', s: '................', h: '....a.......a...', bl: 'r...............', cp: 'x.......x.......',
      mA: line(R, pr[0], SLOW, false), mB: line(R, pr[1], SLOW, true), rev: .65, dly: .35, arp: 2, amb: [['wind', 'birds', 'wave', 'owl'][n % 4]] });
  });
  /* scènes : une musique par famille de décor + trois musiques de rôle (avant boss, après boss, secret) */
  const FAMS = [
    ['mer', 'flute', 'harpsi', 'maj', 50, 76, 'sub', ['wave', 'gull']], ['foret', 'whistle', 'guitar', 'dor', 46, 70, 'upright', ['birds', 'wind']], ['grotte', 'bell', 'strings', 'phry', 42, 62, 'sub', ['drip', 'creak']],
    ['neige', 'celesta', 'strings', 'lyd', 52, 64, 'sub', ['wind']], ['desert', 'oud', 'guitar', 'harm', 45, 80, 'upright', ['wind']], ['taverne', 'accordion', 'guitar', 'mix', 47, 104, 'upright', ['creak']],
    ['chateau', 'horn', 'harpsi', 'dor', 47, 84, 'upright', ['toll']], ['nuit', 'bell', 'epiano', 'min', 44, 60, 'sub', ['owl', 'wind']], ['cosmos', 'theremin', 'epiano', 'lyd', 50, 72, 'synth', ['thunder']],
    ['vapeur', 'steel', 'organ', 'mix', 43, 92, 'upright', ['creak']], ['bonbon', 'marimba', 'celesta', 'maj', 53, 108, 'synth', ['birds']], ['abysses', 'theremin', 'strings', 'loc', 38, 58, 'sub', ['whale', 'drip']]
  ];
  FAMS.forEach(([f, lead, comp, sc, key, bpm, bass, amb], n) => {
    const R = seeded(900 + n * 17), pr = PROGS[(n * 5 + 2) % PROGS.length], fast = bpm > 100;
    M.compose('av_sc_' + f, { bpm, key, sc, A: pr[0], B: pr[1], lead, comp, bass, k: fast ? 'x...x...x...x...' : 'x...............', s: fast ? '....s.......s...' : '................', h: fast ? 'h.h.h.h.h.h.h.ho' : '....a.......a...', bl: 'r...............', cp: 'x.......x.......',
      mA: line(R, pr[0], fast ? RH : SLOW, false), mB: line(R, pr[1], fast ? RH : SLOW, true), rev: .6, dly: .3, arp: fast ? 0 : 2, amb });
  });
  M.compose('av_sc_tension', { bpm: 96, key: 40, sc: 'phry', A: [0, 1, 0, 6], B: [5, 1, 0, 0], lead: 'bell', comp: 'strings', bass: 'sub', k: 'x...x...x...x...', s: '................', h: '....a.......a...', bl: 'r...............', cp: '................',
    mA: line(seeded(61), [0, 1, 0, 6], SLOW, false), mB: line(seeded(62), [5, 1, 0, 0], SLOW, true), epic: 1, taiko: 'D.......D...D.D.', rev: .7, dly: .3, amb: ['thunder', 'toll'] });
  M.compose('av_sc_triomphe', { bpm: 110, key: 48, sc: 'maj', A: [0, 4, 5, 3], B: [0, 3, 4, 0], lead: 'horn', comp: 'strings', bass: 'upright', k: 'x...x...x...x...', s: '....s.......s...', h: 'h.h.h.h.h.h.h.ho', bl: 'r.rr..r.r.rr..o.', cp: 'x...x...x...x...',
    mA: line(seeded(71), [0, 4, 5, 3], RH, false), mB: line(seeded(72), [0, 3, 4, 0], RH, true), epic: 1, taiko: 'D...D...D...D.DD', rev: .5, dly: .2 });
  M.compose('av_sc_secret', { bpm: 72, key: 50, sc: 'lyd', A: [0, 2, 5, 3], B: [4, 2, 0, 0], lead: 'celesta', comp: 'harpsi', bass: 'sub', k: '................', s: '................', h: '................', bl: 'r...............', cp: 'x...............',
    mA: line(seeded(81), [0, 2, 5, 3], SLOW, false), mB: line(seeded(82), [4, 2, 0, 0], SLOW, true), rev: .8, dly: .45, arp: 2, amb: ['drip', 'owl'] });
  /* ---------- quel air, quand ---------- */
  const T = window.TPAvMusic, has = (k) => M.songs().indexOf(k) >= 0, mood0 = T.mood;
  T.mood = (type, bg) => (type === 'scene' || type === 'funny') && bg === 'horizon' ? 'av_epilogue' : type === 'scene' && bg === 'seam' ? 'av_couture' : type === 'scene' && bg === 'citadel' ? 'av_citadelle' : mood0(type, bg);
  /* rôle de la scène d'après sa clé : avant un boss, après un boss, scène secrète */
  let ROLE = null;
  const roles = () => {
    if (ROLE) return ROLE; ROLE = {};
    try { (window.TPADV.chapters || []).forEach((c) => (c.nodes || []).forEach((n) => {
      const boss = n.kind === 'boss' || n.end;
      [].concat(n.pre || []).forEach((k) => { ROLE[k] = boss ? 'tension' : ROLE[k]; });
      [].concat(n.after || []).forEach((k) => { ROLE[k] = boss ? 'triomphe' : ROLE[k]; });
      if (n.secret) [].concat(n.pre || [], n.after || []).forEach((k) => { ROLE[k] = 'secret'; });
    })); } catch (e) { /* rôles inconnus : on garde la musique du décor */ }
    return ROLE;
  };
  T.role = (key) => (key ? roles()[key] || null : null);
  T.scene = (type, bg, key) => {
    let k = T.mood(type, bg);
    const generic = k === 'av_calme' || k === 'av_mystere' || (k === 'av_danger' && ['blizzard', 'tide', 'gulf', 'root', 'temple', 'well', 'kitchen', 'cave', 'hold'].indexOf(bg) >= 0);
    const role = key && type !== 'funny' ? roles()[key] : null, f = window.TPAmb && window.TPAmb.fam(bg);
    if (role && has('av_sc_' + role)) k = 'av_sc_' + role; else if (generic && type !== 'funny' && f && has('av_sc_' + f)) k = 'av_sc_' + f;
    const dark = k === 'av_couture' || k === 'av_danger' || k === 'av_sc_tension';
    M.set(dark ? 'game' : 'menu', k);
  };
  const pick = {}, pickMap = {};
  T.map = (ch) => { const b = 'av_mapb' + ch, a = 'av_map' + ch; if (pickMap[ch] == null) pickMap[ch] = has(b) && has(a) ? Math.random() < .5 : false; M.set('menu', pickMap[ch] ? b : has(a) ? a : b); };
  T.trial = (ch, boss, round) => {
    if (boss) { M.set('game', ch === 20 ? (round < 2 ? 'av_final2' : 'av_final') : has('av_boss' + ch) ? 'av_boss' + ch : 'av_gardien'); return; }
    const b = 'av_jeub' + ch, a = 'av_jeu' + ch; pick[ch] = has(b) && has(a) ? !pick[ch] : false;
    M.set('game', pick[ch] ? b : has(a) ? a : b);
  };
})();
