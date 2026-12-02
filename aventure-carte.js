/* Mode Aventure : carte vivante (chapitre 3 et suivants) : pion qui marche, zoom (boutons, pincer, double-tap), relief et brume,
   promeneurs et bestioles, icône propre à chaque jeu. Se branche après chaque dessin de la carte. */
(function () {
  const MODE = { braise: '🔥', stop: '🛑', plafond: '🪜', course: '🏁', suite: '🔢', sablier: '⏳', relais: '🤝', poison: '☠️', goal: '🎯', classic: '🃏', surench: '📣', solo: '⚔️', liar: '🏴‍☠️', taupe: '🕯️', route: '🥾', mise: '🪙', chasse: '📜', vents: '🌬️', stairs: '🪜', single: '☝️', memory: '🧠', line: '📏', hill: '⛰️', domaines: '🚩', danse: '💃', cour: '🎭', constell: '✨', bouc: '🐐' };
  const CRIT = { mer: ['🐟', '🦀', '🦆'], foret: ['🦋', '🐿️', '🦌'], grotte: ['🦇', '🕷️'], neige: ['🐧', '🐇'], desert: ['🦎', '🐪', '🦂'], taverne: ['🐀', '🐈'], chateau: ['🦅', '🐎'], nuit: ['🦉', '🦊'], cosmos: ['🛸', '☄️'], vapeur: ['🐦', '🐀'], bonbon: ['🐝', '🦋'], abysses: ['🐠', '🐙'] };
  const calm = () => (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (window.TPSet && TPSet.get('noAnim')) || document.documentElement.classList.contains('noanim');
  const lite = () => document.documentElement.classList.contains('lite');
  let zoom = 1;
  const HID = ['Un vieux carnet dit : « les cendres se souviennent de ceux qui passent. »', 'Une pierre gravée de trois traits : un trio a dormi ici.', 'Un coin tranquille. Quelqu\u2019un y a laissé une carte froissée.', 'Des traces anciennes mènent ailleurs. Le chemin est secret.'];
  const ROAD = ['Une plume de cendre tombe devant toi.', 'Un vent tiède fait claquer ta cape.', 'Au loin, une ombre te regarde passer.', 'Tu entends un rire derrière les arbres.', 'Une carte déchirée traîne dans l\u2019herbe.'];
  const say = (land, at, txt) => {
    const o = land.querySelector('.av-road'); if (o) o.remove();
    const b = document.createElement('div'); b.className = 'av-road'; b.textContent = txt; { const w = land.clientWidth || 360, x = parseFloat(at.style.left) || at.offsetLeft; b.style.left = Math.max(110, Math.min(w - 110, at.style.left && /%/.test(at.style.left) ? w * x / 100 : x)) + 'px'; } b.style.top = (parseFloat(at.style.top) || at.offsetTop) - 70 + 'px';
    land.appendChild(b); setTimeout(() => b.remove(), 3600);
  };
  const A = window.TPADV;
  const seed = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const famOf = (c) => { if (!window.TPAmb || !A) return null; for (const n of c.nodes) { const st = A.story[n.pre] || A.story[n.s]; const l = st && st.lines && st.lines.find((x) => x[0] === '@'); if (l) return window.TPAmb.fam(l[1]); } return null; };
  const KEY = (c) => 'tp_pion_' + c.id;
  const getPos = (c) => { try { return localStorage.getItem(KEY(c)); } catch (e) { return null; } };
  const setPos = (c, id) => { try { localStorage.setItem(KEY(c), id); } catch (e) { /* stockage indisponible */ } };

  function enhance(root, ch) {
    if (!root || !ch || ch.id < 3) return;
    const map = root.querySelector('.av-map'), land = root.querySelector('.av-land'); if (!map || !land) return;
    /* 1. une icône propre à chaque jeu */
    land.querySelectorAll('.av-node.trial:not(.lock) b, .av-node.quest:not(.lock) b').forEach((b) => {
      const n = ch.nodes.find((x) => x.id === b.parentNode.dataset.node); if (!n || !n.rounds) return;
      const m = n.rounds[0] && n.rounds[0].mode; if (MODE[m]) b.textContent = MODE[m];
    });
    /* 2. relief : brume qui dérive, crêtes lointaines et parallaxe au défilement */
    if (!calm()) {
      land.insertAdjacentHTML('afterbegin', '<div class="av-mist" aria-hidden="true"></div><div class="av-mist m2" aria-hidden="true"></div>');
      const amb = land.querySelector('.av-amb'); let raf = 0;
      if (amb && !lite()) map.addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; amb.style.backgroundPosition = '0 ' + Math.round(-map.scrollTop * .22) + 'px'; }); }, { passive: true });
    }
    /* 3. promeneurs (personnages du chapitre) et bestioles du décor */
    if (!calm()) {
      const H = land.clientHeight || 1400, W = land.clientWidth || 360;
      const R = seed(ch.id * 131 + 7), who = [];
      ch.nodes.forEach((n) => (n.rounds || []).forEach((r) => (r.bots || []).forEach((b) => { if (who.indexOf(b.who) < 0) who.push(b.who); })));
      const fam = famOf(ch), crit = (fam && CRIT[fam]) || ['🦋'];
      const nW = lite() ? 1 : 3, nC = lite() ? 0 : 5;
      const faces = (window.TPApp && window.TPApp.av) ? who.slice(0, nW).map((w, i) => { const c = A.cast[w]; return c && c[1] ? '<span class="av-walker" style="top:' + Math.round(200 + R() * (H - 400)) + 'px;--a:' + Math.round(W * (.02 + R() * .1)) + 'px;--b:' + Math.round(W * (.6 + R() * .28)) + 'px;--d:' + (30 + R() * 24).toFixed(0) + 's;animation-delay:-' + (R() * 24).toFixed(0) + 's"><em>' + window.TPApp.av(c[1]) + '</em></span>' : ''; }).join('') : '';
      let cr = ''; for (let i = 0; i < nC; i++) cr += '<span class="av-crit" style="top:' + Math.round(R() * H) + 'px;left:' + Math.round(R() * 90) + '%;--d:' + (5 + R() * 7).toFixed(1) + 's;animation-delay:-' + (R() * 8).toFixed(1) + 's">' + crit[i % crit.length] + '</span>';
      land.insertAdjacentHTML('beforeend', '<div class="av-life" aria-hidden="true">' + faces + cr + '</div>');
    }
    /* 4. pion du Vagabond */
    const open = Array.from(land.querySelectorAll('.av-node:not(.lock)'));
    const start = land.querySelector('.av-node.new') || open[open.length - 1] || land.querySelector('.av-node');
    const saved = getPos(ch), at = (saved && land.querySelector('.av-node[data-node="' + saved + '"]:not(.lock)')) || start;
    if (at && window.TPApp && window.TPApp.myAv) {
      const pion = document.createElement('div'); pion.className = 'av-pion'; pion.innerHTML = '<span>' + window.TPApp.myAv() + '</span><i></i><u>Toi</u>';
      const put = (n) => { pion.style.left = n.style.left; pion.style.top = (parseFloat(n.style.top) - 58) + 'px'; pion.dataset.at = n.dataset.node; };
      put(at); land.appendChild(pion); land.__pion = { el: pion, put };
    }
    if (window.TPDeco) window.TPDeco.enhance(root, ch, famOf(ch));
    /* 4b. lieux cachés (2 par chapitre, à trouver en touchant) */
    {
      const R2 = seed(ch.id * 977 + 13), H2 = land.clientHeight || 1400, key = 'tp_hid_' + ch.id; let got = []; try { got = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { got = []; }
      for (let i = 0; i < 2; i++) {
        const x = Math.round(8 + R2() * 78), y = Math.round(160 + R2() * (H2 - 320));
        land.insertAdjacentHTML('beforeend', '<button type="button" class="av-hid' + (got.indexOf(i) >= 0 ? ' on' : '') + '" data-hid="' + i + '" style="left:' + x + '%;top:' + y + 'px" aria-label="Lieu caché">' + (got.indexOf(i) >= 0 ? '📜' : '✨') + '</button>');
      }
      land.querySelectorAll('.av-hid').forEach((h) => h.addEventListener('click', (e) => {
        e.stopPropagation(); const i = +h.dataset.hid; if (got.indexOf(i) < 0) { got.push(i); try { localStorage.setItem(key, JSON.stringify(got)); } catch (er) { /* stockage indisponible */ } }
        h.classList.add('on'); h.textContent = '📜'; say(land, h, HID[(ch.id + i) % HID.length]);
      }));
    }
    /* 5. zoom */
    const apply = (z, keepCenter) => {
      const old = zoom; zoom = Math.max(.75, Math.min(1.8, Math.round(z * 100) / 100));
      const cy = map.scrollTop + map.clientHeight / 2; land.style.zoom = zoom === 1 ? '' : zoom; map.style.overflowX = zoom > 1 ? 'auto' : '';
      if (keepCenter) map.scrollTop = cy * (zoom / old) - map.clientHeight / 2;
      const lab = root.querySelector('.av-zoomctl b'); if (lab) lab.textContent = Math.round(zoom * 100) + '%';
    };
    root.insertAdjacentHTML('beforeend', '<div class="av-zoomctl"><button type="button" data-z="+" aria-label="Zoom avant">＋</button><b>100%</b><button type="button" data-z="-" aria-label="Zoom arrière">−</button></div>');
    root.querySelector('.av-zoomctl').onclick = (e) => { const b = e.target.closest('button'); if (b) apply(zoom + (b.dataset.z === '+' ? .25 : -.25), true); };
    if (zoom !== 1) apply(zoom, false);
    let d0 = 0, z0 = 1;
    const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    map.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { d0 = dist(e.touches); z0 = zoom; } }, { passive: true });
    map.addEventListener('touchmove', (e) => { if (e.touches.length === 2 && d0) { e.preventDefault(); apply(z0 * dist(e.touches) / d0, true); } }, { passive: false });
    map.addEventListener('touchend', () => { d0 = 0; }, { passive: true });
    map.addEventListener('dblclick', (e) => { if (!e.target.closest('.av-node')) apply(zoom > 1.2 ? 1 : 1.6, true); });
  }

  /* le pion marche jusqu'à l'étape touchée, puis l'étape s'ouvre */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#adv [data-node]'); if (!b || b.dataset.walked === '1') { if (b) delete b.dataset.walked; return; }
    const land = b.closest('.av-land'), P = land && land.__pion; if (!P || b.classList.contains('lock') || calm() || P.el.dataset.at === b.dataset.node) { if (P && !b.classList.contains('lock')) P.put(b); return; }
    e.stopImmediatePropagation(); e.preventDefault();
    if (P.busy) return; P.busy = true;
    const el = P.el, x0 = el.offsetLeft, y0 = el.offsetTop, x1 = b.offsetLeft, y1 = parseFloat(b.style.top) - 58, d = Math.hypot((x1 - x0), (y1 - y0)), ms = Math.max(600, Math.min(1500, d * 2.4));
    el.classList.add('walk'); el.classList.toggle('flip', x1 < x0);
    const k = Math.max(2, Math.round(d / 70)), frames = [];
    for (let i = 0; i <= k; i++) { const t = i / k; frames.push({ left: (x0 + (x1 - x0) * t) + 'px', top: (y0 + (y1 - y0) * t - (i % 2 ? 10 : 0)) + 'px', offset: t }); }
    const anim = el.animate(frames, { duration: ms, easing: 'ease-in-out' });
    if (!lite()) { const nf = Math.max(3, Math.round(d / 36)); for (let i = 1; i <= nf; i++) setTimeout(() => { const t = i / nf, f = document.createElement('i'); f.className = 'av-fp' + (i % 2 ? '' : ' r'); f.textContent = '👣'; f.style.left = (x0 + (x1 - x0) * t + 14) + 'px'; f.style.top = (y0 + (y1 - y0) * t + 34) + 'px'; f.style.rotate = (x1 < x0 ? -90 : 90) * (Math.abs(x1 - x0) > Math.abs(y1 - y0) ? 1 : 0) + (y1 < y0 ? 0 : 180) * (Math.abs(x1 - x0) > Math.abs(y1 - y0) ? 0 : 1) + 'deg'; land.appendChild(f); setTimeout(() => f.remove(), 9000); }, ms * i / (nf + 1)); }
    if (d > 150 && Math.random() < .4) setTimeout(() => { if (P.busy) say(land, el, ROAD[Math.floor(Math.random() * ROAD.length)]); }, ms * .5);
    const finish = () => { P.busy = false; el.classList.remove('walk'); el.style.left = b.style.left; el.style.top = y1 + 'px'; el.dataset.at = b.dataset.node; setPos({ id: land.closest('#adv').dataset.ch }, b.dataset.node); b.dataset.walked = '1'; b.click(); };
    anim.onfinish = finish; anim.oncancel = finish;
  }, true);

  window.TPCarte = { enhance };
})();
