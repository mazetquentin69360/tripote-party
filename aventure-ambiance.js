/* Mode Aventure : ambiance animée de chaque décor (neige, lucioles, braises, bulles, sable…) et étalonnage de lumière.
   Sert aussi à regrouper les décors en « familles » pour choisir la musique de la scène. Aucun fichier d'image. */
(function () {
  const FAMS = {
    mer: ['sea', 'day', 'dawn', 'port', 'fleet', 'horizon'], foret: ['forest', 'root', 'primal', 'marches'], grotte: ['stone', 'cave', 'hold', 'pits', 'well', 'shadow', 'temple'],
    neige: ['blizzard', 'icehall', 'peak'], desert: ['dunes', 'canyon', 'saloon', 'cliffs'], taverne: ['tavern', 'deck', 'kitchen', 'club'], chateau: ['throne', 'fresco', 'citadel'],
    nuit: ['night', 'forestnight'], cosmos: ['portal', 'glitch', 'feed', 'seam'], vapeur: ['steam'], bonbon: ['candy', 'doudou'], abysses: ['tide', 'gulf', 'deep', 'abyss', 'wreck']
  };
  const OF = {}; Object.keys(FAMS).forEach((f) => FAMS[f].forEach((b) => { OF[b] = f; }));
  /* famille -> [type de particule, nombre, couleur] */
  const PART = {
    mer: ['spark', 10, '#ffffff'], foret: ['firefly', 14, '#d9f99d'], grotte: ['dust', 12, '#bae6fd'], neige: ['snow', 26, '#ffffff'], desert: ['sand', 16, '#fde68a'], taverne: ['dust', 12, '#fcd34d'],
    chateau: ['dust', 14, '#fde68a'], nuit: ['firefly', 12, '#93c5fd'], cosmos: ['star', 22, '#e9d5ff'], vapeur: ['steam', 9, '#e5e7eb'], bonbon: ['confetti', 20, '#f9a8d4'], abysses: ['bubble', 16, '#bae6fd']
  };
  const seed = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const fam = (bg) => OF[bg] || null;
  const html = (bg) => {
    const f = fam(bg), p = PART[f]; if (!p) return '';
    const R = seed(Array.from(bg).reduce((a, c) => a + c.charCodeAt(0) * 31, 7)), out = [];
    const cnt = Math.max(5, Math.round(p[1] * .65));
    for (let i = 0; i < cnt; i++) out.push('<i class="amb amb-' + p[0] + '" style="--x:' + Math.round(R() * 100) + '%;--y:' + Math.round(R() * 100) + '%;--d:' + (4 + R() * 9).toFixed(1) + 's;--l:-' + (R() * 9).toFixed(1) + 's;--s:' + (0.5 + R() * 1.1).toFixed(2) + ';--c:' + p[2] + ';--w:' + Math.round(R() * 40 - 20) + 'px"></i>');
    return '<div class="amb-layer">' + out.join('') + '</div>';
  };
  /* premier plan : silhouettes sombres sur les bords (donne de la profondeur devant les personnages) */
  const SIL = {
    mer: '<path d="M0 100V78q6-14 10-2t8-18 8 20V100zM84 100V70q4-22 8-4t8-14v48z"/><path d="M0 100q25-8 50-2t50-4v6z" opacity=".6"/>',
    foret: '<path d="M0 100V30l5 14-3 6 7 8-4 6 8 10-3 26zM100 100V24l-6 16 4 6-8 8 5 7-9 11 4 28z"/><path d="M12 100q4-20 8-6t6-12 6 18z" opacity=".8"/>',
    grotte: '<path d="M0 0h16l-4 22-6 12-4-8zM84 0h16v26l-6-10-6 22-4-14zM0 100V84l8-10 4 12 6-8 6 22zM100 100V80l-8-6-6 14-6-10-4 22z"/>',
    neige: '<path d="M0 100V76q10-10 20-4t12-10v38zM100 100V70q-12-8-22-2t-14-8v40z"/><path d="M30 100q20-8 40 0z" opacity=".5"/>',
    desert: '<path d="M0 100V62l5 0V48l5 0V66l6 0 0 34zM92 100V58h6v10h4v32z"/><path d="M20 100q30-10 60 0z" opacity=".5"/>',
    taverne: '<path d="M0 100V60h14v40zM86 100V56h14v44z"/><path d="M0 0h100v8q-25 8-50 2T0 10z"/>',
    chateau: '<path d="M0 100V20h10v80zM90 100V20h10v80z"/><path d="M0 0h100v10l-8 6-8-6-8 6-8-6-8 6-8-6-8 6-8-6-8 6-8-6-8 6z"/>',
    nuit: '<path d="M0 100V72l4-14 4 14 4-24 4 24 4-10 4 36zM100 100V66l-5-18-5 18-4-26-5 26-4-12-5 46z"/>',
    cosmos: '<path d="M0 100q10-30 30-24t12 24zM100 100q-10-34-30-26t-12 26z" opacity=".7"/>',
    vapeur: '<path d="M0 100V50h8v50zM92 100V44h8v56z"/><circle cx="6" cy="64" r="5"/><circle cx="94" cy="60" r="5"/>',
    bonbon: '<path d="M0 100V70q8-8 14 0t8 30zM100 100V66q-8-8-14 0t-8 34z"/>',
    abysses: '<path d="M0 100V70q4-10 6 0t4-12 4 16 4-6v32zM100 100V64q-4-10-6 0t-4-12-4 16-4-6v38z"/>'
  };
  const fg = (bg) => { const f = fam(bg); return f ? '<svg class="c-fgs" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + SIL[f] + '</svg>' : ''; };
  /* personnages expressifs : émotion déduite du texte et de l'effet, bulle d'émotion, tenue du lieu, entrée spectaculaire */
  const EMO = [
    ['anger', '💢', /(col[eè]re|rage|furieu|hurl|silence !|maudi|tra[iî]tre|insolen|comment oses|jamais !|gr[rr]+|je te briserai|fini de rire)/i],
    ['fear', '😱', /(peur|trembl|terrifi|au secours|fuyez|cauchemar|ne bougez|l[aâ]chez|derri[eè]re toi|cours|monstre|danger)/i],
    ['sad', '💧', /(triste|pleur|seul|adieu|h[eé]las|d[eé]sol[eé]|pardon|je ne peux plus|perdu|manqu|souvenir|disparu)/i],
    ['joy', '✨', /(haha|hihi|g[eé]nial|bravo|victoire|merci|youpi|super|ravi|f[eê]te|danse|chante|ensemble|gagn[eé]|incroyable !|champion)/i],
    ['love', '💖', /(je t'aime|adorable|mon ami|ch[eè]re|tendre|amiti[eé]|c[oœ]ur)/i],
    ['surprise', '❗', /(quoi \?|\?!|!\?|impossible|soudain|comment \?|c'est .{0,10}\?|attendez|regardez|oh )/i],
    ['think', '💭', /(hmm|r[eé]fl[eé]chi|peut-[eê]tre|et si|je crois|mystère|myst[eè]re|\.\.\.)/i]
  ];
  const FXEMO = { shake: 'fear', quake: 'fear', ember: 'anger', flash: 'surprise', glitch: 'surprise', bloom: 'joy', fade: 'sad', rift: 'surprise', wave: 'joy', zoom: 'surprise' };
  const OUT = { mer: '🕶️', foret: '🍃', grotte: '⛑️', neige: '🧣', desert: '🤠', taverne: '🍺', chateau: '👑', nuit: '🌙', cosmos: '🪐', vapeur: '⚙️', bonbon: '🍭', abysses: '🫧' };
  const ENT = ['drop', 'spin', 'zoom', 'smoke', 'slide'];
  const emo = (text, fx) => { for (const e of EMO) if (e[2].test(text || '')) return e; const k = FXEMO[fx]; if (k) { const f = EMO.find((x) => x[0] === k); if (f) return f; } return /!\s*$/.test(text || '') ? ['joy', '✨'] : null; };
  const react = (el, text, fx, f, type) => {
    if (!el) return;
    if (!el.dataset.rx) {
      el.dataset.rx = '1'; const who = el.dataset.who || '';
      const h = Array.from(who).reduce((a, c) => a + c.charCodeAt(0), 0); el.classList.add('ent-' + ENT[h % ENT.length]);
      const puff = document.createElement('i'); puff.className = 'c-puff'; el.appendChild(puff);
      if (f && OUT[f] && who !== 'nar') { const o = document.createElement('i'); o.className = 'c-hat'; o.textContent = OUT[f]; el.appendChild(o); }
    }
    const e = emo(text, fx); const old = el.querySelector('.c-emo'); if (old) old.remove();
    el.dataset.emo = e ? e[0] : (type === 'funny' ? 'dance' : '');
    if (type === 'funny' && !e) el.dataset.emo = 'dance';
    const stg = el.closest && el.closest('.c-stage');
    if (stg) {
      const sad = !!e && e[0] === 'sad'; stg.classList.toggle('mood-sad', sad); stg.classList.toggle('mood-love', !!e && e[0] === 'love');
      let r = stg.querySelector('.c-rain');
      if (sad && !r && !document.documentElement.classList.contains('lite')) { r = document.createElement('div'); r.className = 'c-rain'; let h = ''; for (let k = 0; k < 28; k++) h += '<i style="left:' + (k * 3.6 + (k % 3)) + '%;--d:' + (.8 + (k % 5) * .15) + 's;--l:-' + ((k % 7) * .2) + 's"></i>'; r.innerHTML = h; stg.insertBefore(r, stg.querySelector('.c-flash')); }
      if (!sad && r) r.remove();
    }
    if (e) { const b = document.createElement('i'); b.className = 'c-emo'; b.textContent = e[1]; el.appendChild(b); }
  };
  /* ciel de la carte : jour / crépuscule / nuit selon l'heure, et météo du jour (clair, pluie, brume, vent) */
  const sky = () => {
    const h = new Date().getHours(), tod = h >= 21 || h < 6 ? 'night' : h >= 18 || h < 8 ? 'dusk' : 'day', d = new Date(), wk = ['clear', 'rain', 'mist', 'wind', 'clear'][(d.getDate() + d.getMonth()) % 5];
    const R = seed(d.getDate() * 97 + 13); let p = '';
    const n = wk === 'rain' ? 40 : tod === 'night' ? 22 : wk === 'wind' ? 12 : 0, kind = wk === 'rain' ? 'rain' : tod === 'night' ? 'star' : 'leaf';
    for (let i = 0; i < n; i++) p += '<i class="amb amb-' + kind + '" style="--x:' + Math.round(R() * 100) + '%;--y:' + Math.round(R() * 100) + '%;--d:' + (wk === 'rain' ? .7 + R() * .6 : 3 + R() * 6).toFixed(2) + 's;--l:-' + (R() * 6).toFixed(1) + 's;--s:' + (0.6 + R()).toFixed(2) + ';--c:#e0f2fe;--w:' + Math.round(R() * 60 - 20) + 'px"></i>';
    return '<div class="av-sky" data-tod="' + tod + '" data-wx="' + wk + '" aria-hidden="true">' + p + '</div>';
  };
  /* économie : tout se met en pause quand la page est cachée ; mode léger si la batterie est faible */
  const root = document.documentElement;
  document.addEventListener('visibilitychange', () => root.classList.toggle('tp-paused', document.hidden));
  try { if (navigator.getBattery) navigator.getBattery().then((b) => { const f = () => { if (!b.charging && b.level <= .2) root.classList.add('lite'); }; f(); b.addEventListener('levelchange', f); b.addEventListener('chargingchange', f); }); } catch (e) { /* batterie indisponible */ }
  window.TPAmb = { fam, html, fg, react, sky, FAMS };
})();
