/* Musiques générées par le code (aucun fichier, gratuit) : « salon » (chill funky) et « partie » (électro-pop dynamique mais aérée). */
(function () {
  let ac = null, master = null, mode = 'off', timer = 0, step = 0, nextT = 0, noiseBuf = null;
  let muted = false; try { muted = localStorage.getItem('tp_mute') === '1'; } catch (e) {}
  const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // Chaque mesure = 16 doubles-croches. Progression Am - F - C - G (pop), motif de mélodie accrocheur (gamme pentatonique).
  const SONG = {
    game: {
      bpm: 112, sw: 0,
      roots: [45, 41, 48, 43],
      chords: [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]],
      bass: [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0],
      kick: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1],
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
  function env(g, t, a, d, vol) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
  function tone(f, t, d, type, vol, cut) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; env(g, t, .01, d, vol);
    let out = g; o.connect(g);
    if (cut) { const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(cut * 2.2, t); fl.frequency.exponentialRampToValueAtTime(cut, t + d * .6); g.disconnect(); o.disconnect(); o.connect(fl); fl.connect(g); }
    out.connect(master); o.start(t); o.stop(t + d + .05);
  }
  function kick(t, v) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + .13);
    env(g, t, .004, .22, v); o.connect(g); g.connect(master); o.start(t); o.stop(t + .3);
  }
  function noise(t, d, hp, vol) {
    if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate * .4, ac.sampleRate); const a = noiseBuf.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
    const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; s.buffer = noiseBuf;
    env(g, t, .002, d, vol); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + d + .05);
  }
  function sched() {
    if (!ac || mode === 'off') return;
    const S = SONG[mode], sd = 60 / S.bpm / 4, game = mode === 'game';
    while (nextT < ac.currentTime + .4) {
      const bar = Math.floor(step / 16) % 4, k = step % 16, ch = S.chords[bar];
      const t = nextT + ((k % 2) ? sd * S.sw : 0);
      if (S.kick[k]) kick(t, game ? .85 : .5);
      if (S.clap[k]) noise(t, .12, 1800, .35);
      if (S.hat[k]) noise(t, .04, 7000, game ? .16 : .12);
      if (S.bass[k]) tone(N(S.roots[bar]), t, sd * (game ? 2.6 : 3.4), game ? 'sawtooth' : 'triangle', game ? .38 : .5, game ? 520 : 0);
      if (S.stab[k]) ch.forEach((m) => tone(N(m), t, sd * 2.4, game ? 'square' : 'triangle', game ? .07 : .12, game ? 1700 : 1200));
      if (k === 0 && !game) ch.forEach((m) => tone(N(m), t, sd * 14, 'sine', .1));
      S.lead[bar].forEach((n) => { if (n[0] === k) { tone(N(n[1]), t, sd * (game ? 2.4 : 5), game ? 'triangle' : 'sine', game ? .26 : .2); if (game) tone(N(n[1]) * 2.003, t, sd * 1.6, 'sine', .05); } });
      nextT += sd; step++;
    }
  }
  function run() { clearInterval(timer); timer = 0; if (mode === 'off' || muted || !ac) return; ac.resume && ac.resume(); step = 0; nextT = ac.currentTime + .1; timer = setInterval(sched, 120); sched(); }
  function ensure() {
    if (ac) return true;
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return false;
    try {
      ac = new A(); master = ac.createGain(); master.gain.value = muted ? 0 : .12;
      const cp = ac.createDynamicsCompressor(); master.connect(cp); cp.connect(ac.destination);
    } catch (e) { ac = null; return false; }
    return true;
  }
  const api = {
    set(m) { if (m === mode) return; mode = m; if (ac) run(); },
    unlock() { if (!ensure()) return; if (ac.state === 'suspended') ac.resume(); if (!timer && mode !== 'off' && !muted) run(); },
    toggle() { muted = !muted; try { localStorage.setItem('tp_mute', muted ? '1' : '0'); } catch (e) {} if (master) master.gain.value = muted ? 0 : .12; if (muted) { clearInterval(timer); timer = 0; } else { ensure(); run(); } return muted; },
    get muted() { return muted; }
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach((e) => document.addEventListener(e, () => api.unlock(), { passive: true }));
  window.TPMusic = api;
})();
