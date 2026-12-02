/* Musiques générées par le code (aucun fichier, gratuit) : « salon » (chill funky) et « partie » (électro-pop dynamique mais aérée). */
(function () {
  let ac = null, master = null, bus = null, musG = null, sfxG = null, vm = 1, vs = 1, musOn = true, mode = 'off', timer = 0, step = 0, nextT = 0, noiseBuf = null;
  let muted = false; try { muted = localStorage.getItem('tp_mute') === '1'; } catch (e) {}
  const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
  /* v61 : une vraie composition par monde. Mélodies : 1 caractère = 1 double-croche, chiffre/lettre = degré de la gamme, '-' tient la note, '.' silence.
     Forme : intro, couplet A (2 fois), refrain B (2 fois), pause, et on recommence. */
  const SC = { maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11], phry: [0, 1, 4, 5, 7, 8, 10], dor: [0, 2, 3, 5, 7, 9, 10], mix: [0, 2, 4, 5, 7, 9, 10], lyd: [0, 2, 4, 6, 7, 9, 11], loc: [0, 1, 3, 5, 6, 8, 10] };
  const S = (bpm, key, sc, o) => Object.assign({ bpm, key, sc, sw: 0, n: 16, rev: .22, dly: .18, amb: [] }, o);
  const SONG = {
    neon: S(118, 57, 'min', { A: [0, 5, 2, 6], B: [3, 4, 0, 6], lead: 'saw', comp: 'pluck', bass: 'synth', k: 'x...x...x...x...', s: '....c.......c...', h: '..h...h...h...ho', bl: 'r.o.r.o.r.o.r.o.', cp: '...x..x....x..x.', arp: 1,
      mA: ['4-..4-7-9---7-4-', '5-..5-7-9---b-9-', '6-..6-9-b---9-6-', '6-.8-.a-b-a-8-6-'], mB: ['a---7-a-c-a-7---', 'b---8-b-d-b-8---', '7-9-b-e---b-9-7-', 'd-b-a-8-6---8---'] }),
    haunt: S(132, 50, 'harm', { n: 12, A: [0, 3, 4, 0], B: [5, 3, 1, 4], lead: 'theremin', comp: 'organ', bass: 'upright', k: 'x...........', s: '....r...r...', h: '............', bl: 'r...........', cp: '....x...x...', rev: .45, amb: ['owl', 'wolf', 'wind', 'toll'],
      mA: ['7-----6-7---', 'a-----8-7---', '8---6---4---', '7-------4---'], mB: ['c-----b-c---', 'a-----8-a---', '8-a-8---5---', '6-------8---'], bell: 1 }),
    xmas: S(124, 55, 'maj', { sw: .12, A: [0, 3, 1, 4], B: [5, 3, 0, 4], lead: 'celesta', comp: 'strings', bass: 'upright', k: 'x.......x.......', s: '....r.......r...', h: 'j.jjj.jjj.jjj.jj', bl: 'r.......5.......', cp: 'x.......x.......', rev: .32, amb: ['sleigh', 'toll'],
      mA: ['4-4-7---4-2-0---', '5-5-7---a-9-7---', '5-3-5-8-a---8---', '6-8-6-4-1---4---'], mB: ['9-7-5---7-9-c---', 'a-8-7---5-7-a---', 'b-9-7-4-2-4-7---', '8-a-b-d-b---8---'] }),
    easter: S(136, 60, 'maj', { sw: .1, A: [0, 5, 3, 4], B: [3, 0, 1, 4], lead: 'marimba', comp: 'pluck', bass: 'upright', k: 'x.......x.......', s: '....w.......w...', h: '..a...a...a...a.', bl: 'r...5...r...5...', cp: '..x...x...x...x.', amb: ['birds', 'birds'],
      mA: ['0-2-4-7-4-2-4...', '5-7-9-c-9-7-9...', '3-5-7-a-7-5-7...', '4-6-8-b-8-6-4...'], mB: ['a.a.c.a.7---5---', '9.9.b.9.7---4---', '8.8.a.8.5.3.1---', '4.6.8.b.d-b-8---'] }),
    love: S(78, 53, 'maj', { sw: .16, A: [0, 5, 1, 4], B: [3, 2, 1, 4], lead: 'flute', comp: 'epiano', bass: 'sub', k: 'x.........x.....', s: '....r.......r...', h: '..a...a...a...a.', bl: 'r.....5.r.......', cp: 'x.....x...x.....', rev: .4, sev: 1, amb: ['birds'],
      mA: ['4-----2-4---7---', '9-----7-5-------', '8-----5-8---a---', 'b---a---8-------'], mB: ['a-----9-a---c---', 'b-----9-6-------', '8---a---c---a---', 'b-------8---6---'] }),
    beach: S(104, 55, 'maj', { sw: .18, A: [0, 3, 4, 3], B: [5, 3, 0, 4], lead: 'steel', comp: 'guitar', bass: 'upright', k: 'x.....x...x.....', s: '....w.......w...', h: 'a.aaa.aaa.aaa.aa', bl: 'r..5..r...5.....', cp: '..x.x...x.x...x.', amb: ['wave', 'gull', 'wave'],
      mA: ['4.7.9-7-4.2.0---', '5.7.a-7-5.3.5---', '4.6.8-b-8.6.4---', '5.7.a-c-a-7-5---'], mB: ['9-c-9-7-5---7-9-', 'a-c-a-7-5---3-5-', '7-4-7-9-b---9-7-', '8-b-d-b-8-6-4---'] }),
    ski: S(142, 52, 'min', { A: [0, 5, 2, 6], B: [3, 0, 5, 4], lead: 'saw', comp: 'bell', bass: 'synth', k: 'x...x...x...x...', s: '....s.......s...', h: 'hhhohhhohhhohhho', bl: 'rrororrrrrororor', cp: 'x...x...x...x...', arp: 1, amb: ['wind'],
      mA: ['7-..4-7-9-b-9-7-', 'c-..9-c-e-c-9-7-', '9-..6-9-b-d-b-9-', 'a-..8-6-8-a-d-a-'], mB: ['a-a-a-7-a---c---', 'e-e-e-b-e---b-9-', 'c-c-c-9-c-a-9-7-', 'b-8-b-d-b-8-6-4-'] }),
    hell: S(150, 40, 'phry', { A: [0, 1, 0, 6], B: [5, 3, 1, 0], lead: 'dist', comp: 'brass', bass: 'dist', k: 'x.xx..x.x.xx..x.', s: '....s.......s...', h: 'h.h.h.h.h.h.h.ho', bl: 'rr.rr.r.rr.rr.o.', cp: 'x-......x-......', rev: .2, amb: ['fire', 'thunder', 'fire'],
      mA: ['7.7.8.7.a-9-8-7-', '8.8.9.8.c-a-9-8-', '7.7.8.7.e-c-b-a-', '6.6.8.6.9-8-7-6-'], mB: ['c---b-a-9---7---', 'a---9-8-7---5---', '8---9-a-c---8---', '7-8-9-b-e-------'] }),
    jungle: S(108, 45, 'dor', { sw: .12, A: [0, 3, 0, 6], B: [2, 3, 4, 0], lead: 'flute', comp: 'marimba', bass: 'sub', k: 'x..x..x...x.x...', s: '..t...t.t...tTTt', h: 'a.awa.awa.awawaw', bl: 'r..r..5...r.5...', cp: '..x..x..x..x.x..', amb: ['birds', 'frog', 'birds', 'drip'],
      mA: ['7-9-b-..9-7-4---', 'a-c-e-..c-a-7---', '7-9-b-..c-b-9---', '6-8-a-..8-6-8---'], mB: ['b.b.9.b.d---b---', 'a.a.c.a.e---c---', 'b.d.f.d.b---8---', 'e-c-b-9-7-------'] }),
    space: S(88, 48, 'lyd', { A: [0, 1, 5, 4], B: [2, 5, 1, 0], lead: 'theremin', comp: 'strings', bass: 'sub', k: 'x.........x.....', s: '............r...', h: '....a.......a...', bl: 'r...............', cp: 'x...............', arp: 2, rev: .55, dly: .35, amb: ['laser', 'beep', 'beep'],
      mA: ['4-------7---b---', 'a-------8---5---', '9-------c---e---', 'b---------------'], mB: ['d---b---9-------', 'c---9---7-------', 'a---8---c---f---', 'e---------------'] }),
    pirates: S(168, 50, 'dor', { n: 12, A: [0, 6, 0, 4], B: [2, 6, 3, 0], lead: 'accordion', comp: 'accordion', bass: 'upright', k: 'x.....x.....', s: '....r.....rr', h: '..a.a...a.a.', bl: 'r.....5.....', cp: '..x.x...x.x.', amb: ['wave', 'gull', 'creak'],
      mA: ['4-47-79-97-4', '6-68-8b-b8-6', '7-9b-bc-b9-7', 'b-98-64-----'], mB: ['9-9b-9c---b-', 'a-ac-ab---8-', 'a-8a-c a-8-7', 'b-9-7-7-----'] }),
    cyber: S(110, 42, 'min', { A: [0, 0, 5, 6], B: [3, 5, 6, 4], lead: 'chip', comp: 'saw', bass: 'dist', k: 'x.....x.x..x....', s: '....c.......c...', h: 'hhh.hhhhhhh.hhoh', bl: 'r.rr..r.r.rr..o.', cp: '..x.....x.......', arp: 1, dly: .3, amb: ['beep', 'laser'],
      mA: ['e..e.eb.....9.7.', 'e..e.ec.....9.7.', 'c..c.c9.....7.5.', 'd..d.da.....8.6.'], mB: ['a-7-a-c-e---c-a-', 'c-9-c-e-g---e-c-', 'd-a-d-f-h---f-d-', 'b-8-b-d-f-d-b-8-'] }),
    west: S(100, 45, 'mix', { sw: .2, A: [0, 3, 0, 4], B: [5, 3, 6, 0], lead: 'whistle', comp: 'guitar', bass: 'upright', k: 'x.......x.......', s: '....w.......w.w.', h: 'g.gg....g.gg....', bl: 'r...5...r...5...', cp: '..x.x.x...x.x.x.', rev: .35, amb: ['coyote', 'wind'],
      mA: ['4-----77b-------', 'a-----77c---a---', '9-----77b---9-7-', '8-----6-4-------'], mB: ['c---9---c-e-c-9-', 'a---7---a-c-a-7-', 'd---a---d-f-d-a-', 'b-9-7-4-7-------'] }),
    castle: S(112, 50, 'dor', { A: [0, 6, 3, 0], B: [2, 6, 0, 4], lead: 'flute', comp: 'harpsi', bass: 'upright', k: 'x.....x.x.......', s: '....t.......t.t.', h: '..a...a...a...a.', bl: 'r.......5.......', cp: 'x.x.x.x.x.x.x.x.', rev: .35, amb: ['toll', 'birds'],
      mA: ['7---9-b-c-b-9---', '6---8-a-b-a-8---', '5---7-a-c-a-7---', '4-6-7-9-7-------'], mB: ['b---9-b-d---b---', 'a---8-a-d---a---', 'b-c-b-9-7---9---', '8-6-4-6-8-------'], horn: 1 }),
    ocean: S(76, 53, 'lyd', { A: [0, 1, 2, 1], B: [5, 4, 1, 0], lead: 'bell', comp: 'strings', bass: 'sub', k: 'x...............', s: '................', h: '....a.......a...', bl: 'r.........5.....', cp: 'x...............', arp: 2, rev: .6, dly: .35, sev: 1, amb: ['bubble', 'wave', 'whale', 'bubble'],
      mA: ['4---7---b-------', '5---8---c-------', '6---9---d---b---', 'c-------8-------'], mB: ['c---9---7---9---', 'b---8---6---8---', 'a---8---c---f---', 'e-------b-------'] }),
    candy: S(140, 60, 'maj', { sw: .08, A: [0, 4, 5, 3], B: [3, 4, 2, 5], lead: 'chip', comp: 'marimba', bass: 'synth', k: 'x...x...x...x...', s: '....c.......c...', h: '..h...h...h...h.', bl: 'r.o.5.o.r.o.5.o.', cp: '..x...x...x...x.', arp: 1, amb: ['bubble', 'pop'],
      mA: ['7.9.b.e.b-9-7...', '8.b.d.f.d-b-8...', '9.c.e.g.e-c-9...', 'a.c.e.c.a-7-5...'], mB: ['c-c-a-c-e---c---', 'd-d-b-d-f---d---', 'e-e-b-e-g---e---', 'c-e-g-e-c-9-7---'] }),
    egypt: S(104, 52, 'phry', { sw: .06, A: [0, 1, 0, 6], B: [3, 1, 6, 0], lead: 'oud', comp: 'strings', bass: 'sub', k: 'x...x.....x.....', s: '..w...ww..w...w.', h: 'a.a.a.a.a.a.aaaa', bl: 'r.......r..5....', cp: 'x...............', rev: .35, amb: ['wind', 'toll'],
      mA: ['78987-4-5-7-----', '89a98-5-8-a-----', '789ab-9-7-8-9-7-', '68a86-8-7-------'], mB: ['a-b-ccbaa-8-7---', '8-9-aa987-8-9---', 'd-c-bbaa9-8-6---', '789879-8-7------'] }),
    dino: S(92, 38, 'min', { A: [0, 0, 5, 6], B: [3, 5, 6, 0], lead: 'brass', comp: 'marimba', bass: 'dist', k: 'x..x....x..x....', s: '....T..t....T.tT', h: '..w...w...w...w.', bl: 'r..r....r..r....', cp: '..x..x....x..x..', amb: ['roar', 'drip', 'birds'],
      mA: ['7-----9-a---9-7-', '7-----a-c---a-7-', '9-----a-c---a-9-', '8---a---d-------'], mB: ['a---c---e---c-a-', 'c---a---9---7---', 'd---a---8---a---', 'e-c-a-9-7-------'] })
  };
  function env(g, t, a, d, vol) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
  function tone(f, t, d, type, vol, cut, dest) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; env(g, t, .01, d, vol);
    let out = g; o.connect(g);
    if (cut) { const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(cut * 2.2, t); fl.frequency.exponentialRampToValueAtTime(cut, t + d * .6); g.disconnect(); o.disconnect(); o.connect(fl); fl.connect(g); }
    out.connect(dest || bus || master); o.start(t); o.stop(t + d + .05);
  }
  function kick(t, v) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + .13);
    env(g, t, .004, .22, v); o.connect(g); g.connect(bus || master); o.start(t); o.stop(t + .3);
  }
  function noise(t, d, hp, vol, dest) {
    if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate * .4, ac.sampleRate); const a = noiseBuf.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
    const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; s.buffer = noiseBuf;
    env(g, t, .002, d, vol); s.connect(f); f.connect(g); g.connect(dest || bus || master); s.start(t); s.stop(t + d + .05);
  }
  /* ── moteur musical v61 : instruments, écho, réverbération, ambiances ── */
  let heatK = 1, cur = null, theme = 'neon';
  function rig(ctx, out, song, lite) {
    const G = { ctx, song, lite, in: ctx.createGain() };
    G.in.connect(out);
    G.pad = ctx.createGain(); G.pad.connect(G.in);
    G.dly = ctx.createGain(); const d = ctx.createDelay(1.5), fb = ctx.createGain(), lp = ctx.createBiquadFilter(); d.delayTime.value = 60 / song.bpm * .75; fb.gain.value = .32; lp.type = 'lowpass'; lp.frequency.value = 2600;
    G.dly.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); const dw = ctx.createGain(); dw.gain.value = song.dly; lp.connect(dw); dw.connect(G.in);
    G.rev = ctx.createGain();
    if (!lite) { const len = Math.floor(ctx.sampleRate * 1.8), b = ctx.createBuffer(2, len, ctx.sampleRate); for (let c = 0; c < 2; c++) { const a = b.getChannelData(c); for (let i = 0; i < len; i++) a[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
      const cv = ctx.createConvolver(); cv.buffer = b; const rw = ctx.createGain(); rw.gain.value = song.rev; G.rev.connect(cv); cv.connect(rw); rw.connect(G.in); }
    const nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), na = nb.getChannelData(0); for (let i = 0; i < na.length; i++) na[i] = Math.random() * 2 - 1; G.noise = nb;
    return G;
  }
  function send(G, node, o) {
    let n = node; if (o.pan && G.ctx.createStereoPanner) { const p = G.ctx.createStereoPanner(); p.pan.value = o.pan; node.connect(p); n = p; }
    n.connect(o.pad ? G.pad : G.in);
    if (o.rev) { const g = G.ctx.createGain(); g.gain.value = o.rev; n.connect(g); g.connect(G.rev); }
    if (o.dly) { const g = G.ctx.createGain(); g.gain.value = o.dly; n.connect(g); g.connect(G.dly); }
  }
  /* voix : liste d'oscillateurs [forme, rapport, désaccord, volume] + enveloppe + filtre + vibrato + modulation FM */
  function voice(G, t, f, d, o) {
    const c = G.ctx, g = c.createGain(), a = o.a || .008, v = o.v || .2, end = t + d + (o.r || .08);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a);
    if (o.hold) { g.gain.setValueAtTime(v, t + Math.max(a, d * .75)); g.gain.linearRampToValueAtTime(.0001, end); } else g.gain.exponentialRampToValueAtTime(.0001, end);
    let dest = g;
    if (o.cut) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.Q.value = o.q || 1; fl.frequency.setValueAtTime(o.cut * (o.env || 1), t); if (o.env) fl.frequency.exponentialRampToValueAtTime(o.cut, t + Math.min(d, .25)); fl.connect(g); dest = fl; }
    let lfo = null; if (o.vib) { lfo = c.createOscillator(); lfo.frequency.value = o.vibF || 5.5; const lg = c.createGain(); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * o.vib, t + Math.min(d, .3)); lfo.connect(lg); lfo.lg = lg; lfo.start(t); lfo.stop(end); }
    o.osc.forEach((q) => { const s = c.createOscillator(); s.type = q[0]; const fr = f * q[1]; if (o.glide) { s.frequency.setValueAtTime(o.glide * q[1], t); s.frequency.exponentialRampToValueAtTime(fr, t + .09); } else s.frequency.value = fr; s.detune.value = q[2] || 0;
      if (lfo) lfo.lg.connect(s.frequency);
      if (o.fm) { const m = c.createOscillator(), mg = c.createGain(); m.frequency.value = fr * o.fm[0]; mg.gain.setValueAtTime(fr * o.fm[1], t); mg.gain.exponentialRampToValueAtTime(fr * .02, t + d); m.connect(mg); mg.connect(s.frequency); m.start(t); m.stop(end); }
      const qg = c.createGain(); qg.gain.value = q[3] === undefined ? 1 : q[3]; s.connect(qg); qg.connect(dest); s.start(t); s.stop(end); });
    send(G, g, o);
  }
  function nz(G, t, d, type, f, v, o) {
    const c = G.ctx, s = c.createBufferSource(), g = c.createGain(), fl = c.createBiquadFilter(); o = o || {}; s.buffer = G.noise; s.loop = true; fl.type = type; fl.frequency.setValueAtTime(f, t); if (o.to) fl.frequency.exponentialRampToValueAtTime(o.to, t + d); fl.Q.value = o.q || .8;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.a || .002)); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(fl); fl.connect(g); send(G, g, o); s.start(t, Math.random() * .5); s.stop(t + d + .05);
  }
  const saws = [['sawtooth', 1, -9, .5], ['sawtooth', 1, 9, .5]];
  const INS = {
    saw: { osc: saws.concat([['square', .5, 0, .25]]), cut: 2600, env: 2.2, v: .17, hold: 1, vib: .004, rev: .25, dly: .6 },
    chip: { osc: [['square', 1, 0, .6], ['square', 2, 6, .2]], v: .12, hold: 1, cut: 4200, dly: .5, rev: .1 },
    pluck: { osc: [['sawtooth', 1], ['square', 2, 5, .3]], cut: 900, env: 5, q: 3, v: .09, rev: .3 },
    theremin: { osc: [['sine', 1], ['triangle', 2, 0, .08]], a: .09, v: .2, hold: 1, vib: .018, vibF: 6, r: .25, rev: .8, dly: .4 },
    celesta: { osc: [['sine', 2]], fm: [3.5, 1.4], v: .2, r: .6, rev: .5, dly: .25 },
    bell: { osc: [['sine', 1], ['sine', 2.01, 0, .3]], fm: [2.76, 1.1], v: .16, r: .9, rev: .7, dly: .3 },
    marimba: { osc: [['sine', 1], ['sine', 4, 0, .22]], v: .3, r: .05, rev: .25, short: .22 },
    steel: { osc: [['sine', 1], ['triangle', 2, 4, .45]], fm: [2, .9], v: .2, r: .2, rev: .35 },
    flute: { osc: [['triangle', 1], ['sine', 2, 0, .18]], a: .05, v: .22, hold: 1, vib: .009, rev: .5, dly: .2, breath: 1 },
    whistle: { osc: [['sine', 1]], a: .04, v: .2, hold: 1, vib: .016, vibF: 6.5, rev: .6, dly: .5, glideUp: 1, oct: 12 },
    organ: { osc: [['sine', .5, 0, .5], ['sine', 1], ['sine', 2, 3, .5], ['sine', 3, 0, .3], ['sine', 4, -3, .2]], a: .02, v: .07, hold: 1, vib: .003, rev: .7 },
    strings: { osc: [['sawtooth', 1, -12, .4], ['sawtooth', 1, 12, .4], ['triangle', .5, 0, .5]], a: .35, v: .06, hold: 1, cut: 1500, r: .5, rev: .6 },
    brass: { osc: saws, a: .05, cut: 700, env: 3.2, q: 2, v: .13, hold: 1, rev: .35 },
    epiano: { osc: [['sine', 1]], fm: [1, 1.2], v: .13, r: .4, rev: .4 },
    guitar: { osc: [['sawtooth', 1], ['triangle', 1, 6, .6]], cut: 700, env: 4, v: .1, short: .32, rev: .25 },
    harpsi: { osc: [['sawtooth', 1], ['square', 2, 3, .35]], cut: 3000, env: 2, v: .06, short: .28, rev: .3 },
    oud: { osc: [['sawtooth', 1], ['triangle', 2.005, 0, .4]], cut: 1100, env: 4.5, q: 4, v: .17, vib: .007, rev: .4, dly: .3 },
    accordion: { osc: [['square', 1, -11, .35], ['sawtooth', 1, 11, .45], ['square', 2, 0, .12]], a: .03, cut: 2200, v: .1, hold: 1, vib: .005, rev: .25 },
    dist: { osc: [['sawtooth', 1, -6, .6], ['square', 1.5, 6, .35]], cut: 1500, env: 2.5, q: 5, v: .13, hold: 1, rev: .15 },
    /* v2.4 : instruments d'orchestre pour les musiques de boss et de finale */
    choir: { osc: [['sawtooth', 1, -7, .5], ['triangle', 2, 7, .4]], a: .5, v: .07, hold: 1, cut: 1100, q: 2.5, vib: .006, vibF: 5, r: .7, rev: .9, pad: 1 },
    harp: { osc: [['triangle', 1], ['sine', 2, 3, .35]], v: .22, short: .5, r: .35, rev: .55, dly: .3 },
    trem: { osc: [['sawtooth', 1, 0, .7]], a: .004, cut: 2400, env: 1.6, v: .05, short: .13, r: .03, rev: .3 },
    horn: { osc: [['sawtooth', 1, -5, .55], ['sawtooth', 1, 5, .55], ['square', .5, 0, .3]], a: .09, cut: 900, env: 2.6, q: 2, v: .12, hold: 1, vib: .004, rev: .5, dly: .2 },
    stab: { osc: [['sawtooth', 1, -8, .5], ['sawtooth', 1, 8, .5], ['square', 2, 0, .2]], a: .004, cut: 2800, env: 2, v: .12, short: .35, r: .25, rev: .6 }
  };
  const BASS = {
    synth: { osc: [['sawtooth', 1], ['square', .5, 0, .6]], cut: 300, env: 4, q: 5, v: .28, hold: 1 },
    upright: { osc: [['triangle', 1], ['sine', 2, 0, .25]], cut: 700, env: 2, v: .5 },
    sub: { osc: [['sine', 1], ['triangle', 1, 0, .3]], a: .02, v: .45, hold: 1 },
    dist: { osc: [['sawtooth', 1, -8, .6], ['sawtooth', .5, 8, .6]], cut: 380, env: 3, q: 6, v: .3, hold: 1 }
  };
  const play = (G, t, midi, d, ins, extra) => { const o = Object.assign({}, ins, extra || {}); if (o.glideUp) o.glide = N(midi - 2); voice(G, t, N(midi), o.short ? Math.min(d, o.short) : d, o); if (o.breath) nz(G, t, Math.min(d, .25), 'bandpass', N(midi) * 3, .025, { rev: .3 }); };
  function drum(G, t, k, v) {
    const c = G.ctx, boom = (f0, f1, d, vol, o) => { const s = c.createOscillator(), g = c.createGain(); s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(f1, t + d * .6); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g); send(G, g, o || {}); s.start(t); s.stop(t + d + .05); };
    if (k === 'x') { boom(150, 42, .3, .8 * v); nz(G, t, .02, 'highpass', 3000, .08 * v); G.pad.gain.setValueAtTime(.45, t); G.pad.gain.linearRampToValueAtTime(1, t + .22); }
    else if (k === 's') { nz(G, t, .18, 'bandpass', 1900, .38 * v, { rev: .35 }); boom(240, 150, .1, .25 * v); }
    else if (k === 'c') { [0, .012, .026].forEach((x) => nz(G, t + x, .12, 'bandpass', 1500, .22 * v, { rev: .4 })); }
    else if (k === 'r') nz(G, t, .22, 'bandpass', 900, .12 * v, { a: .04, rev: .5 });
    else if (k === 'w') boom(900, 700, .07, .2 * v, { rev: .2, pan: .3 });
    else if (k === 't') boom(190, 95, .22, .45 * v, { rev: .25, pan: -.25 });
    else if (k === 'T') boom(120, 55, .38, .6 * v, { rev: .35, pan: .25 });
    else if (k === 'D') { boom(95, 38, .55, 1 * v, { rev: .5 }); nz(G, t, .05, 'lowpass', 900, .22 * v, { rev: .3 }); }
    else if (k === 'C') nz(G, t, 1.6, 'highpass', 4200, .22 * v, { rev: .7 });
    else if (k === 'R') [0, .06, .12, .18].forEach((x, i) => boom(150, 90, .12, (.25 + i * .12) * v, { rev: .3, pan: i % 2 ? .3 : -.3 }));
    else if (k === 'h') nz(G, t, .04, 'highpass', 8000, .13 * v, { pan: .2 });
    else if (k === 'o') nz(G, t, .22, 'highpass', 7000, .1 * v, { pan: .2 });
    else if (k === 'a') nz(G, t, .07, 'bandpass', 6000, .09 * v, { a: .02, pan: -.3 });
    else if (k === 'g') nz(G, t, .05, 'bandpass', 3200, .1 * v, { pan: -.2 });
    else if (k === 'j') [3100, 4300, 5600].forEach((f) => voice(G, t, f * (1 + Math.random() * .01), .09, { osc: [['sine', 1]], v: .014 * v, rev: .3, pan: .35 }));
  }
  function ambient(G, t, k, len) {
    const V = (t0, f, d, o) => voice(G, t0, f, d, Object.assign({ osc: [['sine', 1]], v: .05, rev: .8, pan: Math.random() * 1.4 - .7 }, o));
    const R = Math.random;
    if (k === 'owl') [0, .45, .7].forEach((x, i) => V(t + x, i ? 390 : 440, i ? .18 : .3, { a: .06, v: .09 }));
    else if (k === 'wolf') V(t, 520, 1.8, { glide: 260, a: .5, v: .05, vib: .02, hold: 1 });
    else if (k === 'wind') nz(G, t, len, 'bandpass', 350, .09, { a: len * .45, to: 900, q: 3, rev: .4 });
    else if (k === 'wave') nz(G, t, len, 'lowpass', 300, .2, { a: len * .55, to: 1700, rev: .3 });
    else if (k === 'toll') [1, 2.4, 3.9].forEach((m, i) => V(t, 180 * m, 2.4, { v: .06 / (i + 1) }));
    else if (k === 'sleigh') for (let i = 0; i < 10; i++) drum(G, t + i * .07, 'j', .5 + i * .05);
    else if (k === 'birds') for (let i = 0; i < 5; i++) { const f = 2200 + R() * 1600; V(t + i * .13 + R() * .05, f * 1.3, .08, { glide: f, v: .03 }); }
    else if (k === 'gull') [0, .35, .65].forEach((x) => V(t + x, 900, .25, { glide: 1500, v: .025, osc: [['triangle', 1]] }));
    else if (k === 'fire') for (let i = 0; i < 18; i++) nz(G, t + R() * len, .02, 'highpass', 1500 + R() * 3000, .12 * R(), { pan: R() - .5 });
    else if (k === 'thunder') nz(G, t, 2.2, 'lowpass', 500, .45, { a: .08, to: 60, rev: .7 });
    else if (k === 'frog') [0, .18, .5, .68].forEach((x) => V(t + x, 210, .1, { glide: 140, v: .06, osc: [['square', 1]], cut: 700 }));
    else if (k === 'drip') [0, .6, 1.4].forEach((x) => V(t + x * R() + x, 1700, .07, { glide: 700, v: .05 }));
    else if (k === 'laser') V(t, 180, .6, { glide: 2400, v: .025, osc: [['sawtooth', 1]], cut: 2500 });
    else if (k === 'beep') for (let i = 0; i < 4; i++) V(t + i * .11, [880, 1320, 1760, 990][(R() * 4) | 0], .05, { v: .025, osc: [['square', 1]], dly: .6 });
    else if (k === 'creak') V(t, 95, .8, { glide: 160, v: .035, osc: [['sawtooth', 1]], cut: 600, vib: .08, vibF: 17 });
    else if (k === 'coyote') [0, .5].forEach((x, i) => V(t + x, i ? 760 : 620, i ? 1.1 : .35, { glide: 440, v: .04, vib: .02 }));
    else if (k === 'bubble') for (let i = 0; i < 7; i++) V(t + R() * 1.5, 500 + R() * 900, .09, { glide: 250 + R() * 200, v: .05 });
    else if (k === 'pop') [0, .2, .55].forEach((x) => V(t + x, 1200, .05, { glide: 300, v: .06 }));
    else if (k === 'whale') V(t, 210, 2.6, { glide: 130, a: .8, v: .07, vib: .03, vibF: 3, hold: 1 });
    else if (k === 'roar') { V(t, 62, 1.3, { glide: 130, v: .12, osc: [['sawtooth', 1], ['square', 1.02]], cut: 420, vib: .1, vibF: 23, a: .15 }); nz(G, t, 1.2, 'lowpass', 600, .14, { a: .2, to: 120 }); }
  }
  /* intro 4, A 8, B 8, pause 4, A 8, B 8 … */
  const FM = (s) => s.form || FORM;
  const FORM = ['b', 'b', 'b', 'b', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'p', 'p', 'p', 'p'];
  /* v63 : motif signature de chaque monde [instrument, notes de l'accord (0 2 4 7), percussion en plus] */
  const SIG = {
    neon: ['pluck', '0.7.4.7.0.7.4.72', '..c...c...c...c.'], haunt: ['harpsi', '0.2.4.7.4.2.', '..w.....w...'], xmas: ['celesta', '7.4.7.4.2.4.7...', 'j.j.j.j.j.j.j.j.'],
    easter: ['marimba', '0.4.2.7.0.4.2.7.', '..w..w....w..w..'], love: ['epiano', '0..2..4..7..4..2', '....g.......g...'], beach: ['steel', '..4.7..2..4.7.4.', 'g..g..g.g..g..g.'],
    ski: ['bell', '0247024702470247', '..a...a...a...a.'], hell: ['dist', '00.0..0.00.0.2.4', 't..t..t.t..tTTTT'], jungle: ['marimba', '0.04.2.70.04.2.4', 't.ww.t.wt.ww.tTT'],
    space: ['bell', '0...4...7...2...', '................'], pirates: ['accordion', '0.44.70.44.2', 't....tt....t'], cyber: ['chip', '0070402700704072', '....c..c....c.cc'],
    west: ['guitar', '0.44..2.0.44..7.', 'w.gg..w.w.gg..w.'], castle: ['harpsi', '0.2.4.2.7.4.2.4.', 't...t.t.t...t.TT'], ocean: ['steel', '0..4..7..2..4...', '................'],
    candy: ['chip', '0.4.7.4.2.4.7.2.', '..c...c...c..cc.'], egypt: ['oud', '0.20.4.20.2.7.4.', 't.ww.wt.t.ww.wTw'], dino: ['brass', '0.....0.4.......', 'T..T..t.T..T.tTt']
  };
  const dg = (s, d) => { const sc = SC[s.sc]; return s.key + sc[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7); };
  function stepAt(G, n, t, sd, calm) {
    const s0 = G.song, F = FM(s0), k = n % s0.n, barN = Math.floor(n / s0.n), idx = barN % F.length, sec = F[idx], bar = barN % 4;
    let off = 0; (s0.mod || []).forEach((m) => { if (idx >= m[0] && idx < m[1]) off = m[2]; });
    const s = off ? Object.assign({}, s0, { key: s0.key + off }) : s0;
    const prog = sec === 'b' ? s.B : s.A, root = prog[bar], phrase = sec === 'b' ? s.mB : s.mA;
    const chord = [0, 2, 4].concat(s.sev ? [6] : []).map((i) => dg(s, root + i)), lastBar = F[(idx + 1) % F.length] !== sec && bar === 3;
    const t2 = t + (k % 2 ? sd * s.sw : 0), full = sec === 'a' || sec === 'b', dv = calm ? .45 : sec === 'i' ? .65 : 1;
    if (sec !== 'p') {
      if (s.k[k] === 'x' && !(calm && k)) drum(G, t2, 'x', calm ? .4 : 1);
      if (s.s[k] !== '.' && !calm && sec !== 'i') drum(G, t2, s.s[k], 1);
    }
    if (s.h[k] && s.h[k] !== '.') drum(G, t2, s.h[k], sec === 'p' ? .5 : dv);
    if (lastBar && !calm && sec !== 'p' && k >= s.n - 4) drum(G, t2, k % 2 ? 't' : 'T', .5 + (k - s.n + 4) * .15);
    const b = s.bl[k];
    if (b && b !== '.' && sec !== 'p' && !(sec === 'i' && barN < 2) && !(calm && b !== 'r')) { let len = 1; while (k + len < s.n && s.bl[k + len] === '.' && len < 4) len++; let m = dg(s, root + (b === '5' ? 4 : 0)) + (b === 'o' ? 12 : 0) - 12; while (m < 31) m += 12; while (m > 52 && b !== 'o') m -= 12; play(G, t2, m, sd * len * .9, BASS[s.bass]); }
    if (k === 0) chord.forEach((m, i) => play(G, t, m, sd * s.n * .95, INS[s.comp === 'organ' ? 'organ' : 'strings'], { pad: 1, pan: (i - 1) * .35, v: (sec === 'p' || calm ? .06 : .04) }));
    if (s.cp[k] === 'x' && (full || sec === 'p') && !(calm && sec !== 'a')) { const long = s.cp[k + 1] === '-'; chord.forEach((m, i) => play(G, t2 + i * (s.comp === 'guitar' ? .014 : 0), m, sd * (long ? 6 : 2.2), INS[s.comp], { pan: (i - 1) * .3 })); }
    if (s.arp && (sec === 'b' || sec === 'p' || (s.arp === 2 && sec !== 'i')) && k % (s.arp === 2 ? 2 : 1) === 0) play(G, t2, chord[[0, 1, 2, 1][k % 4]] + 12 + (k % 8 >= 4 ? 12 : 0), sd * .9, INS[s.arp === 2 ? 'bell' : 'pluck'], { v: .035, pan: (k % 4 - 1.5) * .35, dly: .6 });
    if (full) {
      const line = phrase[bar], ch = line[k];
      if (ch && ch !== '.' && ch !== '-' && ch !== ' ') { let len = 1; while (k + len < s.n && line[k + len] === '-') len++; const deg = parseInt(ch, 36), ins = INS[s.lead], m = dg(s, deg) + (ins.oct || 0);
        play(G, t2, m, sd * len * .95, ins, calm ? { v: ins.v * .6 } : null);
        const second = idx % 8 >= 4;
        if (second && !calm) play(G, t2, dg(s, deg - (sec === 'b' ? 2 : 0)) + (sec === 'a' ? 12 : 0), sd * len * .9, INS[s.bell || sec === 'a' ? 'bell' : s.lead], { v: .05, pan: .35 }); }
    }
    const sig = SIG[G.name];
    if (sig && !calm && sec !== 'p') {
      const c = sig[1][k];
      if (c && c !== '.') play(G, t2, dg(s, root + parseInt(c, 10)) + (sig[0] === 'dist' || sig[0] === 'brass' ? 0 : 12), sd * 1.6, INS[sig[0]], { v: INS[sig[0]].v * (sec === 'b' ? .42 : .55), pan: k % 4 < 2 ? -.45 : .45 });
      if (sig[2][k] && sig[2][k] !== '.') drum(G, t2, sig[2][k], sec === 'b' ? .75 : .5);
      /* coup de cymbale au début de chaque nouvelle partie */
      if (k === 0 && bar === 0 && F[(idx + F.length - 1) % F.length] !== sec) nz(G, t, 1.4, 'highpass', 5000, .16, { rev: .5 });
    }
    /* v64 : couche « club » en partie — claps, charleston ouvert, montée avant chaque partie, impact et contre-chant */
    if (!calm && sec !== 'p') {
      const b4 = s.n / 4;
      if (sec === 'b' && (k === b4 || k === b4 * 3)) drum(G, t, 'c', .7);
      if (k % 4 === 2) drum(G, t2, 'o', sec === 'b' ? .75 : .45);
      if (sec === 'b' && k % 4 === 0 && s.k[k] !== 'x') drum(G, t, 'x', .55);
      if (sec === 'b' && k % 2 === 0) play(G, t2, dg(s, root + [0, 4, 7, 4, 2, 7, 4, 9][(k / 2) % 8]) + 12, sd * 1.1, INS.pluck, { v: .045, pan: k % 4 ? .55 : -.55, dly: .4 });
      if (k % 4 === 2 && sec === 'b') play(G, t2, dg(s, root) - 12, sd * 1.4, BASS.synth, { v: .12 });
      if (lastBar && k === 0) nz(G, t, sd * s.n, 'bandpass', 300, .13, { a: sd * s.n * .95, to: 7000, q: 1.5, rev: .4 });
    }
    if (!calm && k === 0 && bar === 0 && sec === 'b') { drum(G, t, 'T', 1); nz(G, t, 1.6, 'highpass', 4000, .2, { rev: .6 }); }
    if (s.horn && k === 0 && sec === 'b' && bar % 2 === 0) [0, 4].forEach((i) => play(G, t, dg(s, root + i), sd * 12, INS.brass, { v: .06 }));
    if (s.epic && !calm) {
      const full2 = sec === 'a' || sec === 'b', big = sec === 'b';
      if (k === 0 && bar === 0 && full2 && F[(idx + F.length - 1) % F.length] !== sec) { drum(G, t, 'C', 1); [0, 2, 4].forEach((i) => play(G, t, dg(s, root + i) + 12, sd * 4, INS.stab, { pan: (i - 2) * .25 })); }
      if (k === 0 && (full2 || sec === 'p')) chord.forEach((m, i) => play(G, t, m + (big ? 12 : 0), sd * s.n * .98, INS.choir, { pan: (i - 1) * .4, v: big ? .075 : .05 }));
      if (s.taiko && s.taiko[k % s.taiko.length] !== '.' && sec !== 'p' && !(sec === 'a' && barN % 2)) drum(G, t2, s.taiko[k % s.taiko.length], big ? 1 : .7);
      if (big && !G.lite && k % 4 === 0) [0, 2].forEach((i) => play(G, t2, chord[i] + (i === 2 ? 12 : 0), sd * .9, INS.trem, { pan: (i - 1) * .5 }));
      if (sec === 'b' && !G.lite && k % 4 === 0) play(G, t2, dg(s, root + [0, 2, 4, 7][(k / 4) % 4]) + 24, sd * 3, INS.harp, { pan: .4 });
      if (lastBar && k >= s.n - 4 && sec !== 'p') drum(G, t2, 'R', 1);
      if (s.horn2 && big && bar % 2 === 0 && k === 0) [0, 4, 7].forEach((i) => play(G, t, dg(s, root + i) - 12, sd * s.n * 1.9, INS.horn, { pan: -.3 }));
    }
    if (k === 0 && s.amb.length && (barN % 2 === 0 || sec === 'p')) ambient(G, t + sd * (sec === 'p' ? 0 : 6), s.amb[(barN >> 1) % s.amb.length], sd * s.n * 1.6);
  }
  const tempo = (s, calm) => 60 / (s.bpm * (calm ? .82 : heatK * 1.05)) / 4;
  /* v64 : chaque bloc de 2 mesures est calculé à l'avance puis rejoué ; si le téléphone est en retard, on rejoue le dernier bloc au lieu de couper */
  const CH = 2, TAIL = 2.2, SR = 32000, cache = new Map();
  let token = 0, pos = 0, busy = false, queue = [], lastItem = null, lite = false;
  function render(th, ci, calm, hk) {
    const key = [th, ci, calm ? 1 : 0, calm ? 0 : hk, lite ? 1 : 0].join(':');
    if (cache.has(key)) return cache.get(key);
    const song = SONG[th], sd = tempo(song, calm), dur = CH * song.n * sd;
    const A = window.OfflineAudioContext || window.webkitOfflineAudioContext, c = new A(2, Math.ceil(SR * (dur + TAIL)), SR);
    const out = c.createGain(), lo = c.createBiquadFilter(), hi = c.createBiquadFilter(); lo.type = 'lowshelf'; lo.frequency.value = 150; lo.gain.value = 3; hi.type = 'highshelf'; hi.frequency.value = 5500; hi.gain.value = 2.5;
    out.gain.setValueAtTime(1, dur + TAIL - .3); out.gain.linearRampToValueAtTime(0, dur + TAIL - .01); out.connect(lo); lo.connect(hi); hi.connect(c.destination);
    const G = rig(c, out, song, lite); G.name = th;
    for (let i = 0; i < CH * song.n; i++) stepAt(G, ci * CH * song.n + i, i * sd, sd, calm);
    const p = new Promise((ok, ko) => { c.oncomplete = (e) => ok({ buf: e.renderedBuffer, dur }); const r = c.startRendering(); if (r && r.catch) r.catch(ko); });
    p.catch(() => cache.delete(key)); cache.set(key, p);
    while (cache.size > 30) cache.delete(cache.keys().next().value);
    return p;
  }
  function put(item, ci) {
    const src = ac.createBufferSource(), at = Math.max(nextT, ac.currentTime + .05); src.buffer = item.buf; src.connect(bus); src.start(at);
    nextT = at + item.dur; lastItem = item; queue = queue.filter((q) => q.at + q.dur + TAIL > ac.currentTime); queue.push({ src, at, dur: item.dur, ci });
  }
  function sched() {
    if (!ac || mode === 'off' || !bus) return;
    const calm = mode === 'menu', left = nextT - ac.currentTime;
    if (busy) { if (lastItem && left < .15) put(lastItem, pos); return; }
    if (lastItem && left > lastItem.dur + .6) return;
    busy = true; const my = token, ci = pos;
    render(theme, ci, calm, heatK).then((item) => { if (my !== token) return; busy = false; put(item, ci); pos = (ci + 1) % (FM(SONG[theme]).length / CH); sched(); }, () => { if (my === token) busy = false; });
  }
  function run() {
    clearInterval(timer); timer = 0; token++; busy = false; queue = []; lastItem = null;
    if (bus) { const ob = bus, n = ac.currentTime; try { ob.gain.cancelScheduledValues(n); ob.gain.setValueAtTime(ob.gain.value, n); ob.gain.linearRampToValueAtTime(0, n + .25); } catch (e) {} setTimeout(() => { try { ob.disconnect(); } catch (e) {} }, 2000); bus = null; }
    if (mode === 'off' || muted || !musOn || !ac) return;
    bus = ac.createGain(); bus.gain.setValueAtTime(0, ac.currentTime); bus.gain.linearRampToValueAtTime(.8, ac.currentTime + .6); bus.connect(musG || master);
    lite = document.documentElement.classList.contains('lite');
    pos = 0; nextT = ac.currentTime + .05; sched(); timer = setInterval(sched, 120);
  }
  /* accélération en direct : on remplace les blocs pas encore commencés */
  function retime() {
    if (!ac || !bus || mode !== 'game') return;
    const later = queue.filter((q) => q.at > ac.currentTime + .1);
    if (later.length) { later.forEach((q) => { try { q.src.stop(); } catch (e) {} }); nextT = later[0].at; pos = later[0].ci; queue = queue.filter((q) => later.indexOf(q) < 0); }
    token++; busy = false; sched();
  }
  /* rendu hors ligne d'un extrait (tests et écoute) */
  function preview(th, secs, calm, from) {
    const song = SONG[th], c = new OfflineAudioContext(2, 44100 * secs, 44100), m = c.createGain(), cp = c.createDynamicsCompressor(); m.gain.value = .12 * .85; m.connect(cp); cp.connect(c.destination);
    const G = rig(c, m, song, false); G.name = th; const sd = tempo(song, calm); let n = (from || 0) * song.n, t = .05; while (t < secs - .1) { stepAt(G, n++, t, sd, calm); t += sd; }
    return c.startRendering();
  }
  function ensure() {
    if (ac) return true;
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return false;
    try {
      ac = new A(); master = ac.createGain(); master.gain.value = muted ? 0 : .12;
      const cp = ac.createDynamicsCompressor(); master.connect(cp); cp.connect(ac.destination);
      musG = ac.createGain(); musG.gain.value = vm; musG.connect(master); sfxG = ac.createGain(); sfxG.gain.value = vs; sfxG.connect(master);
    } catch (e) { ac = null; return false; }
    return true;
  }

  /* Bruitages (WebAudio, aucun fichier) */
  function sfx(name) {
    if (muted || !ensure()) return; if (ac.state === 'suspended') ac.resume && ac.resume();
    const t = ac.currentTime + .005, M = sfxG;
    const T = (f, d, ty, v, at, cut) => tone(f, t + (at || 0), d, ty || 'sine', v, cut, M);
    const NZ = (d, hp, v, at) => noise(t + (at || 0), d, hp, v, M);
    const sw = (f0, f1, d, ty, v, at) => { const o = ac.createOscillator(), g = ac.createGain(), s = t + (at || 0); o.type = ty || 'sine'; o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(f1, s + d); env(g, s, .01, d, v); o.connect(g); g.connect(M); o.start(s); o.stop(s + d + .05); };
    const TY = ({ ocean: 'sine', egypt: 'sawtooth', dino: 'sawtooth', candy: 'square', cyber: 'sawtooth', pirates: 'square', space: 'sine', castle: 'triangle', jungle: 'triangle', west: 'sawtooth', hell: 'sawtooth', haunt: 'sine' })[document.documentElement.dataset.theme] || 'triangle';
    switch (name) {
      case 'tap': T(900, .06, 'triangle', .25); break;
      case 'deal': NZ(.07, 2500, .5); T(520 + Math.random() * 120, .05, 'triangle', .25); break;
      case 'flip': NZ(.12, 3000, .55); sw(180, 60, .1, 'sine', .5); sw(300, 800, .14, TY, .3); T(1200, .08, 'sine', .15, .12); break;
      case 'match': sw(500, 900, .12, TY, .4); T(880, .2, 'sine', .35, .1); T(1320, .24, 'sine', .3, .16); T(1760, .3, 'sine', .18, .24); break;
      case 'miss': sw(420, 140, .4, 'sawtooth', .35, 0); sw(260, 80, .5, 'triangle', .3, .12); T(110, .3, 'square', .18, .05, 500); break;
      case 'turn': T(660, .12, 'sine', .3); T(990, .18, 'sine', .25, .09); break;
      case 'stage': sw(200, 1200, .5, 'sawtooth', .18); NZ(.5, 1500, .25); break;
      case 'whoosh': NZ(.45, 900, .4); sw(150, 900, .45, 'sine', .25); break;
      case 'boom': sw(160, 38, .5, 'sine', .9); NZ(.35, 200, .5); break;
      case 'chest': for (let i = 0; i < 6; i++) T(N(72 + [0, 4, 7, 12, 16, 19][i]), .6, 'triangle', .22, i * .07); NZ(.5, 5000, .25); break;
      case 'trio': sw(120, 40, .4, 'sine', .8); [0, 4, 7, 12, 16].forEach((m, i) => T(N(67 + m), .55, TY, .38, .08 + i * .09)); NZ(.4, 4000, .35, .05); break;
      case 'double': sw(140, 40, .5, 'sine', .9); [0, 5, 9, 12, 17, 21].forEach((m, i) => T(N(72 + m), .6, 'square', .15, .05 + i * .07, 2600)); [0, 4, 7].forEach((m) => T(N(84 + m), 1, 'sine', .2, .45)); NZ(.5, 3000, .4); break;
      case 'win': sw(130, 38, .6, 'sine', 1); [0, 4, 7, 12, 7, 12, 16, 19, 24].forEach((m, i) => T(N(67 + m), .5, TY, .38, .1 + i * .11)); [0, 4, 7, 12].forEach((m) => T(N(79 + m), 1.6, 'sine', .2, 1.1)); for (let i = 0; i < 8; i++) NZ(.08, 6000, .25, 1.2 + i * .13); break;
    }
  }
  /* v1.9 : petite musique drôle derrière les danses méga légendaires (6 s, comme la chorégraphie) : tuba « poum-tchak », kazoo, flûte à coulisse et klaxon */
  let jg = null, jt = 0, jn = 0;
  const DANCE = ':is(.pj.joy,.pj.party,.scbox.dprev) .av.dnc.dn-mega';
  /* les vraies danses méga ont une chorégraphie « dn-p… » (5 anciennes danses, devenues légendaires, gardent la classe dn-mega) */
  const seen = () => Array.from(document.querySelectorAll(DANCE)).some((e) => / dn-p\d/.test(e.className) && !e.closest('.hidden') && e.getClientRects().length);
  function slide(f0, f1, t, d, v, ty) { const o = ac.createOscillator(), g = ac.createGain(); o.type = ty || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); env(g, t, .03, d, v); o.connect(g); g.connect(jg); o.start(t); o.stop(t + d + .1); }
  function kazoo(f, t, d, v) {
    const o = ac.createOscillator(), lfo = ac.createOscillator(), depth = ac.createGain(), g = ac.createGain(), fl = ac.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = f; lfo.frequency.value = 11; depth.gain.value = f * .025; lfo.connect(depth); depth.connect(o.frequency);
    fl.type = 'bandpass'; fl.frequency.value = 1400; fl.Q.value = 1.4; env(g, t, .02, d, v); o.connect(fl); fl.connect(g); g.connect(jg); o.start(t); lfo.start(t); o.stop(t + d + .05); lfo.stop(t + d + .05);
  }
  function jingle(t) {
    const b = .375;
    for (let i = 0; i < 14; i++) { const x = t + i * b, bar = Math.floor(i / 4), root = [48, 53, 55, 48][bar]; tone(N(root - 12 + (i % 2 ? -5 : 0)), x, .22, 'square', .3, 420, jg); [4, 7].forEach((m) => tone(N(root + 12 + m), x + b / 2, .09, 'triangle', .22, 0, jg)); noise(x + b / 2, .05, 3500, .22, jg); }
    [[72, 0, .5], [76, .5, .5], [79, 1, .5], [76, 1.5, .5], [79, 2, 1], [81, 4, .5], [77, 4.5, .5], [74, 5, .5], [77, 5.5, .5], [74, 6, .75], [79, 8, .33], [79, 8.5, .33], [79, 9, .33], [83, 9.5, .5], [86, 10, 1], [84, 12, .5], [79, 12.5, .5], [76, 13, .5], [72, 13.5, .5]].forEach((n) => kazoo(N(n[0]), t + n[1] * b, n[2] * b * .95, .75));
    slide(420, 1500, t + 3 * b, b * .9, .35); slide(1500, 360, t + 11 * b, b * .9, .35);
    [14, 14.75].forEach((x) => { slide(233, 220, t + x * b, b * .55, .32, 'sawtooth'); slide(294, 277, t + x * b, b * .55, .22, 'sawtooth'); });
  }
  function jingleStop() {
    if (!jg) return; const g = jg, n = ac.currentTime; jg = null;
    try { g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + .15); } catch (e) {}
    setTimeout(() => { try { g.disconnect(); } catch (e) {} }, 400);
    if (bus) { bus.gain.cancelScheduledValues(n); bus.gain.setValueAtTime(bus.gain.value, n); bus.gain.linearRampToValueAtTime(.8, n + .6); }
  }
  function danceWatch() {
    const want = !!ac && ac.state === 'running' && !muted && musOn && !document.hidden && seen();
    if (!want) { jingleStop(); return; }
    if (!jg) { jg = ac.createGain(); jg.gain.value = .85; jg.connect(musG || master); jt = ac.currentTime + .08; }
    /* la musique de fond baisse pendant la danse */
    if (bus && bus.gain.value > .2) { const n = ac.currentTime; bus.gain.cancelScheduledValues(n); bus.gain.setValueAtTime(bus.gain.value, n); bus.gain.linearRampToValueAtTime(.12, n + .2); }
    if (jt - ac.currentTime < .7) { const at = Math.max(jt, ac.currentTime + .05); jingle(at); jn++; jt = at + 6; }
  }
  if (document.querySelectorAll) setInterval(() => { try { danceWatch(); } catch (e) {} }, 300);
  const api = {
    sfx,
    get dancing() { return { on: !!jg, loops: jn }; },
    heat(x) { const v = Math.max(.8, Math.min(1.3, x || 1)); if (v === heatK) return; heatK = v; retime(); },
    get tempoFactor() { return heatK; },
    addSong() {}, preview,
    /* Aventure : ajoute une composition (même format que SONG) sans toucher à celles du jeu */
    compose(k, o, sig) { SONG[k] = S(o.bpm, o.key, o.sc, o); if (sig) SIG[k] = sig; },
    get track() { return theme; }, songs: () => Object.keys(SONG),
    set(m, th) { const nt = th && SONG[th] ? th : theme; if (m === mode && nt === theme) return; mode = m; theme = nt; heatK = m === 'menu' ? 1 : heatK; if (ac) run(); },
    unlock() { if (!ensure()) return; if (ac.state === 'suspended') ac.resume(); if (!timer && mode !== 'off' && !muted && musOn) run(); },
    /* v57 : volumes séparés + musique coupée seule */
    mix(m, s, on) { vm = m; vs = s; if (musG) musG.gain.value = vm; if (sfxG) sfxG.gain.value = vs; if (on !== musOn) { musOn = on; if (ac) { if (!on) { clearInterval(timer); timer = 0; } run(); } } },
    get levels() { return { music: vm, sfx: vs, musicOn: musOn, playing: !!timer }; },
    toggle() { muted = !muted; try { localStorage.setItem('tp_mute', muted ? '1' : '0'); } catch (e) {} if (master) master.gain.value = muted ? 0 : .12; if (muted) { clearInterval(timer); timer = 0; } else { ensure(); run(); } return muted; },
    get muted() { return muted; }
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach((e) => document.addEventListener(e, () => api.unlock(), { passive: true }));
  window.TPMusic = api;
})();
