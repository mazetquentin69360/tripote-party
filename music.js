/* Petites musiques générées par le code (aucun fichier, gratuit) : « salon » (calme) et « partie » (entraînante). */
(function () {
  let ac = null, master = null, mode = 'off', timer = 0, step = 0, nextT = 0;
  let muted = false; try { muted = localStorage.getItem('tp_mute') === '1'; } catch (e) {}
  const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const SONG = {
    menu: { bpm: 78, chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], arp: [0, 1, 2, 1, 2, 1, 0, 1], wave: 'sine', hat: false },
    game: { bpm: 122, chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]], arp: [0, 2, 1, 2, 0, 2, 1, 2], wave: 'triangle', hat: true }
  };
  function tone(f, t, d, type, vol) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .05);
  }
  function hat(t) {
    const b = ac.createBuffer(1, 1200, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 6000; g.gain.value = .25; s.buffer = b; s.connect(f); f.connect(g); g.connect(master); s.start(t);
  }
  function sched() {
    if (!ac || mode === 'off') return;
    const S = SONG[mode], dur = 60 / S.bpm / 2; // croche
    while (nextT < ac.currentTime + .35) {
      const i = step % 64, bar = Math.floor(i / 8) % 4, ch = S.chords[bar], k = i % 8;
      tone(N(ch[S.arp[k]] + 12), nextT, dur * 1.6, S.wave, .5);
      if (k === 0) { tone(N(ch[0] - 12), nextT, dur * 7, 'sine', .9); ch.forEach((m) => tone(N(m), nextT, dur * 7, 'sine', .22)); }
      if (mode === 'game') { if (k % 4 === 0) tone(N(ch[0] - 12), nextT, dur * 1.2, 'triangle', .8); if (k % 2 === 1) hat(nextT); if (k === 4) tone(N(ch[2] + 12), nextT, dur * 2, 'sine', .35); }
      nextT += dur; step++;
    }
  }
  function run() { clearInterval(timer); if (mode === 'off' || muted) return; if (!ac) return; ac.resume && ac.resume(); step = 0; nextT = ac.currentTime + .1; timer = setInterval(sched, 120); sched(); }
  function ensure() {
    if (ac) return true;
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return false;
    try { ac = new A(); master = ac.createGain(); master.gain.value = muted ? 0 : .11; master.connect(ac.destination); } catch (e) { ac = null; return false; }
    return true;
  }
  const api = {
    set(m) { if (m === mode) return; mode = m; if (ac) run(); },
    unlock() { if (!ensure()) return; if (ac.state === 'suspended') ac.resume(); if (!timer && mode !== 'off' && !muted) run(); },
    toggle() { muted = !muted; try { localStorage.setItem('tp_mute', muted ? '1' : '0'); } catch (e) {} if (master) master.gain.value = muted ? 0 : .11; if (muted) { clearInterval(timer); timer = 0; } else { ensure(); run(); } return muted; },
    get muted() { return muted; }
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach((e) => document.addEventListener(e, () => api.unlock(), { passive: true }));
  window.TPMusic = api;
})();
