/* Musiques générées par le code (aucun fichier, gratuit) : « salon » (chill funky) et « partie » (électro-pop dynamique mais aérée). */
(function () {
  let ac = null, master = null, bus = null, musG = null, sfxG = null, vm = 1, vs = 1, musOn = true, mode = 'off', timer = 0, step = 0, nextT = 0, noiseBuf = null;
  let muted = false; try { muted = localStorage.getItem('tp_mute') === '1'; } catch (e) {}
  const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // Chaque mesure = 16 doubles-croches. Progression Am - F - C - G (pop), motif de mélodie accrocheur (gamme pentatonique).
  const SONG = {
    game: {
      bpm: 124, sw: 0,
      roots: [45, 41, 48, 43],
      chords: [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]],
      bass: [1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0],
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 1],
      arp: 1,
      stab: [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      // motif sur 4 mesures : [pas, degré MIDI]
      lead: [
        [[0, 76], [3, 79], [6, 76], [10, 74]],
        [[0, 72], [3, 76], [6, 72], [10, 69]],
        [[0, 76], [3, 79], [6, 81], [10, 79]],
        [[0, 74], [3, 71], [6, 74], [8, 76]]
      ]
    },
    menu: {
      bpm: 86, sw: .12,
      roots: [48, 45, 41, 43],
      chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]],
      bass: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      kick: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      clap: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      hat: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      stab: [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      lead: [[[2, 79], [8, 76]], [[2, 76], [8, 72]], [[2, 77], [8, 72]], [[2, 79], [8, 74]]]
    }
  };

  /* v51 : une musique par table. tm = timbres (basse, lead, stab, arp), pad = nappe tenue, bells = clochettes sur les temps faibles */
  const Z = () => new Array(16).fill(0), P = (...a) => { const z = Z(); a.forEach((i) => { z[i] = 1; }); return z; };
  const THEME_SONG = {
    haunt: { bpm: 104, sw: .08, roots: [45, 40, 38, 40], chords: [[57, 60, 64], [56, 59, 64], [53, 57, 62], [56, 59, 64]], bass: P(0, 3, 6, 8, 11, 14), kick: P(0, 8), clap: P(12), hat: P(4, 10), stab: P(7, 15), pad: 1,
      lead: [[[0, 76], [4, 75], [8, 72], [12, 71]], [[0, 71], [4, 68], [8, 71], [12, 75]], [[0, 74], [4, 72], [8, 69], [12, 74]], [[0, 75], [6, 71], [8, 68], [12, 64]]], tm: { bass: 'sawtooth', bassCut: 380, lead: 'sine', leadLen: 4, leadVol: .22, stab: 'triangle', stabVol: .09, stabCut: 900, arp: 0, kick: .6, hat: .1 } },
    xmas: { bpm: 116, sw: .1, roots: [48, 53, 55, 48], chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67]], bass: P(0, 6, 8, 14), kick: P(0, 8), clap: P(4, 12), hat: P(2, 6, 10, 14), stab: P(4, 12), bells: 1,
      lead: [[[0, 84], [2, 84], [4, 84], [8, 84], [10, 84], [12, 84]], [[0, 84], [4, 88], [7, 86], [8, 84], [12, 81]], [[0, 83], [2, 83], [4, 83], [8, 83], [10, 83], [12, 83]], [[0, 83], [4, 86], [7, 84], [8, 79], [12, 79]]], tm: { bass: 'triangle', lead: 'sine', leadLen: 1.6, leadVol: .24, stab: 'triangle', stabVol: .1, stabCut: 1500, arp: 0, kick: .55, hat: .1 } },
    easter: { bpm: 134, sw: .05, roots: [48, 45, 41, 43], chords: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], bass: P(0, 4, 8, 12), kick: P(0, 8), clap: P(4, 12), hat: P(2, 6, 10, 14), stab: P(2, 6, 10, 14), arp: 1,
      lead: [[[0, 79], [2, 81], [4, 84], [6, 81], [8, 79], [12, 76]], [[0, 76], [2, 79], [4, 81], [6, 79], [8, 76], [12, 72]], [[0, 77], [2, 81], [4, 84], [6, 81], [8, 77], [12, 81]], [[0, 79], [2, 83], [4, 86], [6, 83], [8, 79], [12, 79]]], tm: { bass: 'square', bassCut: 600, bassVol: .22, lead: 'square', leadLen: 1, leadVol: .13, stab: 'triangle', stabVol: .1, stabCut: 2000, arp: 'triangle', kick: .6, hat: .12 } },
    love: { bpm: 90, sw: .14, roots: [41, 40, 38, 36], chords: [[57, 60, 64, 67], [55, 59, 62, 67], [53, 57, 60, 65], [52, 55, 59, 64]], bass: P(0, 7, 10), kick: P(0), clap: Z(), hat: P(8), stab: P(3, 11), pad: 1,
      lead: [[[0, 81], [6, 79], [10, 76]], [[0, 79], [6, 76], [10, 74]], [[0, 77], [6, 81], [10, 79]], [[0, 76], [8, 79]]], tm: { bass: 'sine', lead: 'triangle', leadLen: 6, leadVol: .2, stab: 'sine', stabVol: .1, stabCut: 1200, arp: 0, kick: .4, hat: .08 } },
    beach: { bpm: 112, sw: .16, roots: [48, 43, 45, 41], chords: [[60, 64, 67], [59, 62, 67], [57, 60, 64], [57, 60, 65]], bass: P(0, 7, 10), kick: P(0, 10), clap: P(8), hat: P(2, 6, 10, 14), stab: P(2, 6, 10, 14), arp: 0,
      lead: [[[0, 79], [3, 81], [6, 84], [10, 81]], [[0, 83], [3, 81], [6, 79], [10, 76]], [[0, 81], [3, 84], [6, 88], [10, 84]], [[0, 81], [3, 79], [6, 77], [10, 76]]], tm: { bass: 'triangle', lead: 'triangle', leadLen: 1.6, leadVol: .3, stab: 'sawtooth', stabVol: .06, stabCut: 1800, arp: 0, kick: .6, hat: .1 } },
    ski: { bpm: 140, sw: 0, roots: [40, 36, 43, 38], chords: [[52, 55, 59], [48, 52, 55], [55, 59, 62], [50, 54, 57]], bass: P(0, 2, 4, 6, 8, 10, 12, 14), kick: P(0, 4, 8, 12), clap: P(4, 12), hat: P(2, 6, 10, 14, 15), stab: P(6, 14), arp: 1,
      lead: [[[0, 83], [3, 86], [6, 83], [10, 79]], [[0, 79], [3, 83], [6, 79], [10, 76]], [[0, 86], [3, 90], [6, 86], [10, 83]], [[0, 81], [3, 85], [6, 81], [8, 78]]], tm: { bass: 'sawtooth', bassCut: 700, bassVol: .3, lead: 'sawtooth', leadLen: 2, leadVol: .14, stab: 'square', stabVol: .06, stabCut: 2600, arp: 'sawtooth', kick: .9, hat: .15 } },
    hell: { bpm: 98, sw: 0, roots: [40, 41, 40, 39], chords: [[52, 59, 64], [53, 60, 65], [52, 59, 64], [51, 58, 63]], bass: P(0, 1, 3, 6, 8, 9, 11, 14), kick: P(0, 3, 8, 10, 11), clap: P(4, 12), hat: P(2, 6, 10, 14), stab: P(0, 8), arp: 0,
      lead: [[[0, 64], [3, 65], [6, 64], [10, 62]], [[0, 65], [3, 64], [6, 61], [10, 64]], [[0, 64], [3, 65], [6, 68], [10, 65]], [[0, 63], [3, 62], [6, 63], [8, 59]]], tm: { bass: 'sawtooth', bassCut: 420, bassVol: .5, lead: 'sawtooth', leadLen: 2.6, leadVol: .2, stab: 'sawtooth', stabVol: .09, stabCut: 800, arp: 0, kick: 1, hat: .1 } }
  };
  Object.keys(THEME_SONG).forEach((k) => { SONG['game_' + k] = THEME_SONG[k]; });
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
  let heatK = 1;
  function sched() {
    if (!ac || mode === 'off') return;
    const S = SONG[mode] || SONG.game, sd = 60 / (S.bpm * heatK) / 4, game = mode.indexOf('game') === 0, T = S.tm || {};
    const pick = (a, b) => (a === undefined ? b : a);
    while (nextT < ac.currentTime + .4) {
      const bar = Math.floor(step / 16) % 4, k = step % 16, ch = S.chords[bar];
      const t = nextT + ((k % 2) ? sd * S.sw : 0);
      if (S.kick[k]) kick(t, pick(T.kick, game ? .85 : .5));
      if (S.clap[k]) noise(t, .12, 1800, .35);
      if (S.hat[k]) noise(t, .04, 7000, pick(T.hat, game ? .16 : .12));
      if (S.bass[k]) tone(N(S.roots[bar]), t, sd * (game ? 2.6 : 3.4), pick(T.bass, game ? 'sawtooth' : 'triangle'), pick(T.bassVol, game ? .38 : .5), pick(T.bassCut, game ? 520 : 0));
      if (S.stab[k]) ch.forEach((m) => tone(N(m), t, sd * 2.4, pick(T.stab, game ? 'square' : 'triangle'), pick(T.stabVol, game ? .07 : .12), pick(T.stabCut, game ? 1700 : 1200)));
      if (k === 0 && (!game || S.pad)) ch.forEach((m) => tone(N(m), t, sd * 14, 'sine', .1));
      if (S.bells && k % 4 === 2) tone(N(ch[0] + 36 + (bar % 2) * 4), t, sd * 2, 'sine', .07);
      S.lead[bar].forEach((n) => { if (n[0] === k) { tone(N(n[1]), t, sd * (game ? pick(T.leadLen, 2.4) : 5), pick(T.lead, game ? 'triangle' : 'sine'), pick(T.leadVol, game ? .26 : .2)); if (game && !T.leadLen) tone(N(n[1]) * 2.003, t, sd * 1.6, 'sine', .05); } });
      const ap = pick(T.arp, S.arp ? 'square' : 0);
      if (ap && k % 2 === 0) tone(N(ch[(k / 2) % 3] + 24), t, sd * 1.4, ap, .035, 2400);
      nextT += sd; step++;
    }
  }
  function run() { clearInterval(timer); timer = 0; if (bus) { const ob = bus, n = ac.currentTime; try { ob.gain.cancelScheduledValues(n); ob.gain.setValueAtTime(ob.gain.value, n); ob.gain.linearRampToValueAtTime(0, n + .12); } catch (e) {} setTimeout(() => { try { ob.disconnect(); } catch (e) {} }, 400); bus = null; } if (mode === 'off' || muted || !musOn || !ac) return; bus = ac.createGain(); bus.gain.value = 1; bus.connect(musG); ac.resume && ac.resume(); step = 0; nextT = ac.currentTime + .1; timer = setInterval(sched, 120); sched(); }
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
  const api = {
    sfx,
    heat(x) { heatK = Math.max(.8, Math.min(1.3, x || 1)); },
    addSong(k, d) { SONG['game_' + k] = d; },
    set(m, th) { const key = m === 'game' && th && SONG['game_' + th] ? 'game_' + th : m; if (key === mode) return; mode = key; if (ac) run(); },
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
