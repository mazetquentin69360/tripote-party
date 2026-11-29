/* v57 : page « Mon profil » — statut, cadres, titres, trio préféré, records, vitrine, persos secrets, export / import par code. */
(function () {
  /* id, nom, condition affichée, test sur le résumé des trophées */
  const FRAMES = [
    ['none', 'Aucun', 'Toujours disponible', () => [1, 1]],
    ['bronze', 'Bronze', '5 trophées', (s) => [s.got, 5]], ['argent', 'Argent', '20 trophées', (s) => [s.got, 20]], ['or', 'Or', '50 trophées', (s) => [s.got, 50]],
    ['neon', 'Néon', '80 trophées', (s) => [s.got, 80]], ['feu', 'Feu', '25 trophées or', (s) => [s.tiers[2], 25]], ['glace', 'Glace', '130 trophées', (s) => [s.got, 130]],
    ['coupe', 'Coupe', '10 trophées coupe', (s) => [s.tiers[3], 10]], ['arc', 'Arc-en-ciel', '200 trophées', (s) => [s.got, 200]], ['legende', 'Légende', '300 trophées', (s) => [s.got, 300]]
  ];
  let H = null, mode = 'main', pendingImport = null;
  const root = () => document.getElementById('myprof');
  const frameState = (f) => { const [v, n] = f[3](TPTr.summary()); return { ok: v >= n, v: Math.min(v, n), n }; };
  const unlocked = (c) => !c.secret || TPTr.secret(c.secret).ok;
  const secrets = () => (window.XCHARS || []).filter((c) => c.secret);
  const refreshHints = () => secrets().forEach((c) => { const s = TPTr.secret(c.secret); c.hint = s.hint + ' (' + s.v + ' / ' + s.need + ')'; });
  function title() {
    const p = H && H.get(), lv = TPTr.level(); const t = p && TPTr.TITLES.find((x) => x[1] === p.title && x[0] <= lv.n);
    return t ? t[1] : lv.title;
  }
  const time = (s) => (s ? Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0') + ' s' : '—');
  function favorite(s) { let best = 0, n = 0; for (let i = 1; i <= 12; i++) { const v = (s.num && s.num[i]) || 0; if (v > n) { n = v; best = i; } } return { num: best, n }; }
  function favHtml(s) {
    const f = favorite(s); if (!f.num) return '<p class="tdesc">Fais ton premier trio pour le découvrir.</p>';
    const c = window.CARDS[f.num - 1];
    return '<div class="favt"><div class="card up" data-num="' + f.num + '" style="--w:64px;position:relative"><div class="inner"><div class="face cback"><i></i></div><div class="face front" style="--a:' + c.a + ';--b:' + c.b + '">' + window.artSvg(f.num) + '<b class="num">' + f.num + '</b><em>' + c.name + '</em></div></div></div><div><strong>Trio de ' + f.num + '</strong><small>' + c.name + ' · réussi ' + f.n + ' fois</small></div></div>';
  }
  function recHtml(s) {
    const R = s.rec || {}, cells = [['🔥', 'Meilleure série', s.best || 0], ['⚡', 'Victoire la plus rapide', time(R.fast)], ['⏳', 'Partie la plus longue', time(R.long)], ['✨', 'Trios en une partie', R.trios || 0], ['🃏', 'Cartes retournées en une partie', R.flips || 0], ['🎯', 'Victoire avec le moins de ratés', R.miss === undefined ? '—' : R.miss], ['🌞', 'Parties en un jour', s.maxDay || 0], ['📅', 'Jours de suite', s.dbest || 0]];
    return '<div class="recs">' + cells.map((c) => '<div><i>' + c[0] + '</i><b>' + c[2] + '</b><small>' + c[1] + '</small></div>').join('') + '</div>';
  }
  function open(keep) {
    const el = root(), p = H.get(); if (!p) { H.edit(); return; }
    const sc = keep ? el.querySelector('.sheet').scrollTop : 0;
    const s = TPTr.get(), sm = TPTr.summary(), lv = TPTr.level(), won = TPTr.won();
    const show = TPTr.showcase(p.show), fr = p.frame || 'none';
    const rate = s.played ? Math.round(s.wins / s.played * 100) : 0;
    refreshHints();
    el.innerHTML = '<div class="sheet setsheet mpsheet"><h3>👤 Mon profil</h3>' +
      '<div class="mphead"><div class="mpav">' + H.av(p.av, 'playing' + (fr !== 'none' ? ' fr fr-' + fr : '')) + '</div><strong translate="no">' + H.esc(p.name) + '</strong><span class="mpti">' + title() + '</span>' +
      '<button type="button" class="big ghost small" data-p="edit">✏️ Nom et personnage</button></div>' +
      '<div class="lvbox"><b class="lvn">' + lv.n + '</b><div><strong>Niveau ' + lv.n + '</strong><div class="trp"><s style="width:' + Math.round((lv.xp - lv.from) / (lv.to - lv.from) * 100) + '%"></s></div><small>' + (lv.xp - lv.from) + ' / ' + (lv.to - lv.from) + ' XP avant le niveau ' + (lv.n + 1) + '</small></div></div>' +
      '<div class="tkbar"><span><i>🪙</i> <b>' + TPTr.tokens() + '</b> jetons</span><button type="button" data-p="shop">🎭 Boutique ' + TPShop.count().got + ' / ' + TPShop.count().total + '</button></div>' +
      '<div class="setsec"><div class="setlab">💭 Mon statut</div><div class="stin"><input id="mp-status" maxlength="40" placeholder="Ex. : Roi du trio de 7" value="' + H.esc(p.status || '') + '"><button type="button" data-p="status">OK</button></div></div>' +
      '<div class="setsec"><div class="setlab">🎖️ Mon titre</div><div class="chips">' + TPTr.TITLES.map((t) => '<button type="button" data-title="' + H.esc(t[1]) + '" class="' + (t[1] === title() ? 'on' : '') + '"' + (t[0] > lv.n ? ' disabled' : '') + '>' + (t[0] > lv.n ? '🔒 Niv. ' + t[0] : t[1]) + '</button>').join('') + '</div></div>' +
      '<div class="setsec"><div class="setlab">🖼️ Cadre d\'avatar</div><div class="frames">' + FRAMES.map((f) => { const st = frameState(f); return '<button type="button" data-frame="' + f[0] + '" class="' + (fr === f[0] ? 'on' : '') + (st.ok ? '' : ' locked') + '">' + H.av(p.av, f[0] !== 'none' ? 'fr fr-' + f[0] : '') + '<b>' + f[1] + '</b><small>' + (st.ok ? (f[0] === 'none' ? '' : '✅') : '🔒 ' + st.v + ' / ' + st.n) + '</small></button>'; }).join('') + '</div></div>' +
      '<div class="setsec"><div class="setlab">📊 Mes chiffres</div><div class="recs"><div><i>🎮</i><b>' + s.played + '</b><small>Parties</small></div><div><i>🏆</i><b>' + s.wins + '</b><small>Victoires</small></div><div><i>📈</i><b>' + rate + ' %</b><small>Réussite</small></div><div><i>🏅</i><b>' + sm.got + '</b><small>Trophées sur ' + sm.total + '</small></div></div></div>' +
      '<div class="setsec"><div class="setlab">❤️ Mon trio préféré</div>' + favHtml(s) + '</div>' +
      '<div class="setsec"><div class="setlab">🥇 Mes records</div>' + recHtml(s) + '</div>' +
      '<div class="setsec"><div class="setlab">🪟 Ma vitrine <b>' + show.length + ' / 3</b></div><div class="showc">' + (show.length ? show.map((t) => '<div class="t' + t.tier + '"><i>' + t.icon + '</i><b>' + t.name + '</b><small>' + TPTr.tiers[t.tier][1] + ' ' + TPTr.tiers[t.tier][2] + '</small></div>').join('') : '<p class="tdesc">Épingle tes 3 plus beaux trophées.</p>') + '</div><button type="button" class="big ghost small" data-p="pick">📌 Choisir mes trophées</button></div>' +
      '<div class="setsec"><div class="setlab">🗝️ Personnages secrets <b>' + secrets().filter(unlocked).length + ' / ' + secrets().length + '</b></div><div class="secg">' + secrets().map((c) => { const ok = unlocked(c), st = TPTr.secret(c.secret); return '<button type="button" data-secret="' + c.n + '" class="' + (ok ? '' : 'locked') + (p.av === c.n ? ' on' : '') + '">' + H.av(c.n) + '<b>' + (ok ? c.name : '???') + '</b><small>' + (ok ? (p.av === c.n ? 'Choisi' : 'Toucher pour jouer avec') : st.hint + ' · ' + st.v + ' / ' + st.need) + '</small></button>'; }).join('') + '</div></div>' +
      '<div class="setsec"><div class="setlab">💾 Sauvegarde par code</div><p class="tdesc">Le code contient ton profil, tes trophées, tes records et tes réglages. Garde-le ou colle-le sur un autre téléphone.</p><div class="stin"><button type="button" data-p="export">📤 Exporter mon code</button><button type="button" data-p="import">📥 Importer un code</button></div><div id="mp-io"></div></div>' +
      '<button type="button" class="big neon small" data-p="close">OK</button></div>';
    el.classList.remove('hidden'); mode = 'main';
    el.querySelector('.sheet').scrollTop = sc;
  }
  function picker() {
    const el = root(), p = H.get(), won = TPTr.won(), sel = (p.show || []).filter((id) => won[id]);
    const list = TPTr.list.filter((t) => won[t.id]).sort((a, b) => b.tier - a.tier || won[b.id] - won[a.id]).slice(0, 150);
    const sc = mode === 'pick' ? el.querySelector('.sheet').scrollTop : 0;
    el.innerHTML = '<div class="sheet setsheet mpsheet"><h3>📌 Ma vitrine</h3><p class="tdesc">' + (list.length ? 'Choisis jusqu\'à 3 trophées (' + sel.length + ' / 3).' : 'Aucun trophée pour l\'instant : joue une partie !') + '</p><div class="pickl">' + list.map((t) => '<button type="button" data-pick="' + t.id + '" class="' + (sel.includes(t.id) ? 'on' : '') + '"><i>' + t.icon + '</i><span><b>' + t.name + '</b><small>' + t.desc + '</small></span><em>' + TPTr.tiers[t.tier][1] + '</em></button>').join('') + '</div><button type="button" class="big neon small" data-p="back">OK</button></div>';
    mode = 'pick'; el.querySelector('.sheet').scrollTop = sc;
  }
  /* ---------- Export / import ---------- */
  const sum = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const b64 = (str) => { const a = new TextEncoder().encode(str); let s = ''; for (let i = 0; i < a.length; i += 8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 8000)); return btoa(s); };
  const unb64 = (s) => new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)));
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const raw = (k) => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  function makeCode() {
    const d = { v: 1, p: H.get(), tr: TPTr.get(), w: TPTr.won(), st: read('tp_stats'), set: window.TPSet ? TPSet.get() : null, lv: raw('tp_lv'), th: raw('tp_theme') };
    const body = b64(JSON.stringify(d)); return 'TP1.' + body + '.' + sum(body);
  }
  /* on ne garde que ce qui a la bonne forme : un code modifié ne peut rien casser */
  const isObj = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
  const safeNums = (o) => { const r = {}; if (isObj(o)) Object.keys(o).slice(0, 200).forEach((k) => { if (/^[A-Za-z0-9_]{1,20}$/.test(k) && k !== '__proto__' && typeof o[k] === 'number' && isFinite(o[k])) r[k] = o[k]; }); return r; };
  function parseCode(code) {
    const m = /^TP1\.([A-Za-z0-9+/=]+)\.([a-z0-9]+)$/.exec(String(code || '').replace(/\s+/g, ''));
    if (!m || sum(m[1]) !== m[2]) return null;
    let d; try { d = JSON.parse(unb64(m[1])); } catch (e) { return null; }
    if (!isObj(d) || d.v !== 1 || !isObj(d.p) || typeof d.p.name !== 'string' || !d.p.name.trim()) return null;
    const nbChars = 12 + (window.XCHARS || []).length;
    const p = { name: d.p.name.trim().slice(0, 14), av: d.p.av >= 1 && d.p.av <= nbChars ? d.p.av | 0 : 13, status: String(d.p.status || '').slice(0, 40), title: String(d.p.title || '').slice(0, 24), frame: FRAMES.some((f) => f[0] === d.p.frame) ? d.p.frame : 'none', show: (Array.isArray(d.p.show) ? d.p.show : []).filter((id) => TPTr.byId.hasOwnProperty(id)).slice(0, 3) };
    const def = TPTr.defaults(), tr = TPTr.defaults(), src = isObj(d.tr) ? d.tr : {};
    Object.keys(def).forEach((k) => { const a = def[k], b = src[k]; if (typeof a === 'number') { if (typeof b === 'number' && isFinite(b)) tr[k] = b; } else if (Array.isArray(a)) { if (Array.isArray(b)) tr[k] = b.filter((x) => typeof x === 'string' && /^[a-z0-9-]{1,20}$/.test(x)).slice(-500); } else if (['daily', 'weekly'].indexOf(k) < 0) tr[k] = safeNums(b); });
    ['daily', 'weekly'].forEach((k) => { const b = src[k], key = k === 'daily' ? 'd' : 'w'; if (isObj(b) && /^\d{4}-\d\d-\d\d$/.test(b[key])) tr[k] = { [key]: b[key], c: safeNums(b.c), done: (Array.isArray(b.done) ? b.done : []).filter((x) => typeof x === 'string' && /^[a-z0-9]{1,10}$/.test(x)).slice(0, 20) }; });
    ['mcount', 'lvSeen'].forEach((k) => { if (typeof src[k] === 'number') tr[k] = src[k]; });
    const w = {}; if (isObj(d.w)) Object.keys(d.w).forEach((id) => { if (TPTr.byId.hasOwnProperty(id) && typeof d.w[id] === 'number') w[id] = d.w[id]; });
    return { p, tr, w, st: safeNums(d.st), set: window.TPSet ? TPSet.clean(d.set) : null, lv: /^(easy|medium|hard|expert)$/.test(d.lv) ? d.lv : '', th: /^[a-z]{1,10}$/.test(d.th) ? d.th : '' };
  }
  function apply(x) {
    x.tr.flags.imported = 1;
    try {
      localStorage.setItem('tp_profile', JSON.stringify(x.p)); localStorage.setItem('tp_tr', JSON.stringify(x.tr)); localStorage.setItem('tp_trw', JSON.stringify(x.w));
      localStorage.setItem('tp_stats', JSON.stringify(Object.assign({ played: 0, wins: 0 }, x.st))); if (x.set) localStorage.setItem('tp_set', JSON.stringify(x.set));
      if (x.lv) localStorage.setItem('tp_lv', x.lv); if (x.th) localStorage.setItem('tp_theme', x.th);
    } catch (e) { return false; }
    return true;
  }
  const save = (patch) => { H.save(Object.assign({}, H.get(), patch)); };
  document.addEventListener('click', (e) => {
    const el = root(); if (!el || !e.target.closest || !e.target.closest('#myprof')) return;
    if (e.target === el) { el.classList.add('hidden'); return; }
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, p = H.get();
    if (d.p === 'close') el.classList.add('hidden');
    else if (d.p === 'back') open();
    else if (d.p === 'shop') TPShop.open();
    else if (d.p === 'edit') { el.classList.add('hidden'); H.edit(); }
    else if (d.p === 'status') { const v = el.querySelector('#mp-status').value.trim().slice(0, 40); save({ status: v }); if (v) TPTr.flag('status'); H.toast('Statut enregistré'); open(true); }
    else if (d.title) { save({ title: d.title }); TPTr.flag('title'); open(true); }
    else if (d.frame) { const f = FRAMES.find((x) => x[0] === d.frame); if (!frameState(f).ok) { H.toast('🔒 ' + f[2]); return; } save({ frame: d.frame }); if (d.frame !== 'none') TPTr.flag('frame'); open(true); }
    else if (d.secret) { const c = secrets().find((x) => x.n === +d.secret); if (!unlocked(c)) { H.toast('🔒 ' + TPTr.secret(c.secret).hint); return; } save({ av: c.n }); open(true); }
    else if (d.p === 'pick') picker();
    else if (d.pick) { let s = (p.show || []).slice(); if (s.includes(d.pick)) s = s.filter((x) => x !== d.pick); else if (s.length < 3) s.push(d.pick); else { H.toast('3 trophées maximum'); return; } save({ show: s }); if (s.length === 3) TPTr.flag('show3'); picker(); }
    else if (d.p === 'export') { TPTr.flag('export'); const code = makeCode(), io = el.querySelector('#mp-io'); io.innerHTML = '<textarea id="mp-code" readonly rows="4"></textarea><button type="button" class="big ghost small" data-p="copy">📋 Copier le code</button>'; io.querySelector('textarea').value = code; io.scrollIntoView({ block: 'nearest' }); }
    else if (d.p === 'copy') { const t = el.querySelector('#mp-code'); t.select(); const ko = () => H.toast('Sélectionne le texte et copie-le'); try { navigator.clipboard.writeText(t.value).then(() => H.toast('Code copié'), ko); } catch (x) { ko(); } }
    else if (d.p === 'import') { pendingImport = null; const io = el.querySelector('#mp-io'); io.innerHTML = '<textarea id="mp-in" rows="4" placeholder="Colle ton code ici"></textarea><button type="button" class="big ghost small" data-p="check">Vérifier le code</button><p id="mp-msg" class="tdesc"></p>'; io.scrollIntoView({ block: 'nearest' }); }
    else if (d.p === 'check') { const x = parseCode(el.querySelector('#mp-in').value), m = el.querySelector('#mp-msg'); pendingImport = x; if (!x) { m.textContent = '❌ Code invalide ou incomplet.'; return; } m.innerHTML = '✅ Profil trouvé : <b translate="no">' + H.esc(x.p.name) + '</b> · ' + Object.keys(x.w).length + ' trophées<br>Il remplacera le profil de ce téléphone.<br><button type="button" class="big neon small" data-p="apply">Remplacer mon profil</button>'; }
    else if (d.p === 'apply') { if (pendingImport && apply(pendingImport)) { H.toast('Profil importé'); setTimeout(() => location.reload(), 600); } else H.toast('Import impossible'); }
  });
  window.TPProfile = { init(h) { H = h; refreshHints(); }, open: () => open(), unlocked: (c) => { refreshHints(); return unlocked(c); }, title, makeCode, parseCode, FRAMES };
})();
