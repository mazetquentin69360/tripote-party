/* v57 : réglages (gardés sur ce téléphone, clé tp_set). */
(function () {
  const DEF = { music: 100, sfx: 100, musicOn: true, vib: true, eco: false, cb: false, turn: 30, confirmQuit: true, lang: 'fr', botTheme: false };
  const TURNS = [15, 30, 45, 60, 0];
  let S = Object.assign({}, DEF);
  const clean = (o) => { const r = Object.assign({}, DEF); if (o && typeof o === 'object') Object.keys(DEF).forEach((k) => { if (typeof o[k] === typeof DEF[k]) r[k] = o[k]; }); r.music = Math.max(0, Math.min(100, r.music | 0)); r.sfx = Math.max(0, Math.min(100, r.sfx | 0)); if (!TURNS.includes(r.turn)) r.turn = 30; if (r.lang !== 'en') r.lang = 'fr'; return r; };
  try { S = clean(JSON.parse(localStorage.getItem('tp_set'))); } catch (e) {}
  const subs = [];
  let ecoAdded = [];
  function apply() {
    const R = document.documentElement;
    if (S.eco) ['lite', 'slow', 'eco'].forEach((c) => { if (!R.classList.contains(c)) { R.classList.add(c); ecoAdded.push(c); } });
    else { ecoAdded.forEach((c) => R.classList.remove(c)); ecoAdded = []; }
    R.classList.toggle('cb', S.cb);
    if (window.TPMusic && TPMusic.mix) TPMusic.mix(S.music / 100, S.sfx / 100, S.musicOn);
    if (window.TPI18n) TPI18n.set(S.lang);
  }
  function set(k, v) { S = clean(Object.assign({}, S, { [k]: v })); try { localStorage.setItem('tp_set', JSON.stringify(S)); } catch (e) {} apply(); subs.forEach((f) => { try { f(k); } catch (e) {} }); }
  function vibrate(p) { try { if (S.vib && navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  const sw = (k, label, hint) => '<button type="button" class="swl' + (S[k] ? ' on' : '') + '" data-sw="' + k + '" aria-pressed="' + !!S[k] + '"><span>' + label + (hint ? '<small>' + hint + '</small>' : '') + '</span><i></i></button>';
  const slider = (k, label) => '<label class="sld"><span>' + label + '</span><input type="range" min="0" max="100" step="5" value="' + S[k] + '" data-rg="' + k + '"><b>' + S[k] + ' %</b></label>';
  const turnBtns = (cur, attr) => TURNS.map((t) => '<button type="button" data-' + attr + '="' + t + '" class="' + (t === cur ? 'on' : '') + '">' + (t ? t + ' s' : '∞') + '</button>').join('');
  function render() {
    const box = document.getElementById('setmore'); if (!box) return;
    box.innerHTML = '<div class="setsec"><div class="setlab">Son</div>' + sw('musicOn', '🎵 Musique', 'Coupe la musique seule, les bruitages restent') + slider('music', 'Volume musique') + slider('sfx', 'Volume bruitages') + sw('vib', '📳 Vibration', navigator.vibrate ? '' : 'Non disponible sur cet appareil') + '</div>' +
      '<div class="setsec"><div class="setlab">Confort</div>' + sw('eco', '🔋 Mode économie', 'Moins d\'animations, batterie préservée') + sw('cb', '👁️ Mode daltonien', 'Couleurs contrastées et un symbole par numéro') + sw('confirmQuit', '🚪 Confirmer avant de quitter', 'Il faut toucher ✕ deux fois') + sw('botTheme', '🤖 Mon thème contre les bots', 'Sinon la table reste Néon') + '</div>' +
      '<div class="setsec"><div class="setlab">Durée du tour</div><div class="ths seg">' + turnBtns(S.turn, 'turn') + '</div></div>' +
      '<div class="setsec"><div class="setlab">Langue</div><div class="ths seg"><button type="button" data-lang="fr" class="' + (S.lang === 'fr' ? 'on' : '') + '">🇫🇷 Français</button><button type="button" data-lang="en" class="' + (S.lang === 'en' ? 'on' : '') + '">🇬🇧 English</button></div></div>';
  }
  const changed = () => { window.TPTr && TPTr.add('setCh'); };
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('#setmore button'); if (!t) return;
    if (t.dataset.sw) { set(t.dataset.sw, !S[t.dataset.sw]); if (t.dataset.sw === 'vib') vibrate(60); }
    else if (t.dataset.turn !== undefined) set('turn', +t.dataset.turn);
    else if (t.dataset.lang) { set('lang', t.dataset.lang); window.TPTr && t.dataset.lang === 'en' && TPTr.flag('english'); }
    changed(); render();
  });
  document.addEventListener('input', (e) => { const r = e.target.closest && e.target.closest('#setmore [data-rg]'); if (!r) return; set(r.dataset.rg, +r.value); r.nextElementSibling.textContent = r.value + ' %'; });
  document.addEventListener('change', (e) => { const r = e.target.closest && e.target.closest('#setmore [data-rg]'); if (!r) return; if (r.dataset.rg === 'sfx' && window.TPMusic) TPMusic.sfx('match'); changed(); });
  window.TPSet = { get: (k) => (k ? S[k] : Object.assign({}, S)), set, render, apply, vibrate, turnBtns, clean, TURNS, onChange: (f) => subs.push(f) };
  apply();
})();
