/* v57 : réglages (gardés sur ce téléphone, clé tp_set). */
(function () {
  const DEF = { music: 100, sfx: 100, musicOn: true, vib: true, eco: false, cb: false, turn: 30, confirmQuit: true, lang: 'fr', botTheme: false, bigText: false, bigBtn: false, bigClock: false, noAnim: false, contrast: false, wake: true, vibTurn: true, vibTrio: true, vibMiss: true, vibWin: true };
  const LINK = 'https://mazetquentin69360.github.io/tripote-party/';
  let askReset = false;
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
    R.classList.toggle('bigtxt', S.bigText); R.classList.toggle('bigbtn', S.bigBtn); R.classList.toggle('noanim', S.noAnim); R.classList.toggle('hc', S.contrast);
    if (window.TPMusic && TPMusic.mix) TPMusic.mix(S.music / 100, S.sfx / 100, S.musicOn);
    if (window.TPI18n) TPI18n.set(S.lang);
  }
  function set(k, v) { S = clean(Object.assign({}, S, { [k]: v })); try { localStorage.setItem('tp_set', JSON.stringify(S)); } catch (e) {} apply(); subs.forEach((f) => { try { f(k); } catch (e) {} }); }
  /* kind : turn, trio, miss, win (chacun a son interrupteur, sous l'interrupteur général) */
  const VK = { turn: 'vibTurn', trio: 'vibTrio', miss: 'vibMiss', win: 'vibWin' };
  function vibrate(p, kind) { try { if (S.vib && (!VK[kind] || S[VK[kind]]) && navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  /* remet seulement les réglages : profil, jetons, trophées et amis ne sont pas touchés */
  function reset() { S = Object.assign({}, DEF); try { localStorage.setItem('tp_set', JSON.stringify(S)); } catch (e) {} apply(); subs.forEach((f) => { try { f('all'); } catch (e) {} }); }
  const sw = (k, label, hint) => '<button type="button" class="swl' + (S[k] ? ' on' : '') + '" data-sw="' + k + '" aria-pressed="' + !!S[k] + '"><span>' + label + (hint ? '<small>' + hint + '</small>' : '') + '</span><i></i></button>';
  const slider = (k, label) => '<label class="sld"><span>' + label + '</span><input type="range" min="0" max="100" step="5" value="' + S[k] + '" data-rg="' + k + '"><b>' + S[k] + ' %</b></label>';
  const turnBtns = (cur, attr) => TURNS.map((t) => '<button type="button" data-' + attr + '="' + t + '" class="' + (t === cur ? 'on' : '') + '">' + (t ? t + ' s' : '∞') + '</button>').join('');
  function render() {
    const box = document.getElementById('setmore'); if (!box) return;
    const sec = (t, h) => '<div class="setsec"><div class="setlab">' + t + '</div>' + h + '</div>';
    const ver = (document.documentElement.dataset.ver || '');
    box.innerHTML = sec('Son', sw('musicOn', '🎵 Musique', 'Coupe la musique seule, les bruitages restent') + slider('music', 'Volume musique') + slider('sfx', 'Volume bruitages')) +
      sec('Vibration', sw('vib', '📳 Vibration', navigator.vibrate ? '' : 'Non disponible sur cet appareil') + (S.vib ? '<div class="swsub">' + sw('vibTurn', 'Mon tour') + sw('vibTrio', 'Trio') + sw('vibMiss', 'Raté') + sw('vibWin', 'Fin de partie et coffre') + '</div>' : '')) +
      sec('Lisibilité', sw('bigText', '🔠 Texte et cartes plus grands', 'Écritures agrandies, numéros des cartes plus gros') + sw('bigBtn', '👆 Gros boutons', 'Plus faciles à toucher') + sw('contrast', '🌓 Contraste fort', 'Textes et cartes plus nets, fond calmé') + sw('cb', '👁️ Mode daltonien', 'Couleurs contrastées et un symbole par numéro')) +
      sec('En partie', sw('bigClock', '⏱ Chrono en gros', 'Secondes restantes affichées en grand') + sw('wake', '💡 Garder l\'écran allumé', 'wakeLock' in navigator ? 'Pendant la partie' : 'Non disponible sur cet appareil') + sw('confirmQuit', '🚪 Confirmer avant de quitter', 'Il faut toucher ✕ deux fois') + sw('botTheme', '🤖 Mon thème contre les bots', 'Sinon la table reste Néon')) +
      sec('Confort', sw('noAnim', '⏸ Sans animations', 'Écrans et cartes presque immobiles') + sw('eco', '🔋 Mode économie', 'Moins d\'animations, batterie préservée')) +
      sec('Durée du tour', '<div class="ths seg">' + turnBtns(S.turn, 'turn') + '</div>') +
      sec('Langue', '<div class="ths seg"><button type="button" data-lang="fr" class="' + (S.lang === 'fr' ? 'on' : '') + '">🇫🇷 Français</button><button type="button" data-lang="en" class="' + (S.lang === 'en' ? 'on' : '') + '">🇬🇧 English</button></div>') +
      sec('À propos', '<p class="tdesc about">Tripote Party · version <b>' + ver + '</b><br>Jeu gratuit, 3 à 6 joueurs, sans compte.<br><span translate="no">' + LINK + '</span></p><button type="button" class="big ghost small" data-ab="copy">🔗 Copier le lien du jeu</button>') +
      (askReset ? '<div class="setsec rstbox"><p class="tdesc">Remettre <b>tous les réglages</b> par défaut ?<br>Ton profil, tes jetons, tes trophées et tes amis restent.</p><button type="button" class="big neon small" data-rs="yes">Oui, remettre par défaut</button><button type="button" class="big ghost small" data-rs="no">Annuler</button></div>' : '<button type="button" class="big ghost small" data-rs="ask">↺ Tout remettre par défaut</button>');
  }
  const changed = () => { window.TPTr && TPTr.add('setCh'); };
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('#setmore button'); if (!t) return;
    if (t.dataset.ab) { const ko = () => window.TPToast && TPToast(LINK); try { navigator.clipboard.writeText(LINK).then(() => window.TPToast && TPToast('Lien copié'), ko); } catch (x) { ko(); } return; }
    if (t.dataset.rs) {
      askReset = t.dataset.rs === 'ask';
      if (t.dataset.rs === 'yes') { reset(); if (window.TPresetLv) TPresetLv(); window.TPToast && TPToast('Réglages remis par défaut'); }
      render(); if (askReset) { const b = document.querySelector('#setmore .rstbox'); if (b) b.scrollIntoView({ block: 'center' }); } return;
    }
    if (t.dataset.sw) { set(t.dataset.sw, !S[t.dataset.sw]); if (/^vib/.test(t.dataset.sw)) vibrate(60); }
    else if (t.dataset.turn !== undefined) set('turn', +t.dataset.turn);
    else if (t.dataset.lang) { set('lang', t.dataset.lang); window.TPTr && t.dataset.lang === 'en' && TPTr.flag('english'); }
    changed(); render();
  });
  document.addEventListener('input', (e) => { const r = e.target.closest && e.target.closest('#setmore [data-rg]'); if (!r) return; set(r.dataset.rg, +r.value); r.nextElementSibling.textContent = r.value + ' %'; });
  document.addEventListener('change', (e) => { const r = e.target.closest && e.target.closest('#setmore [data-rg]'); if (!r) return; if (r.dataset.rg === 'sfx' && window.TPMusic) TPMusic.sfx('match'); changed(); });
  window.TPSet = { get: (k) => (k ? S[k] : Object.assign({}, S)), set, reset, closeAsk: () => { askReset = false; }, render, apply, vibrate, turnBtns, clean, TURNS, onChange: (f) => subs.push(f) };
  apply();
})();
