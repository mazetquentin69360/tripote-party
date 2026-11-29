/* v54 : règles en images (4 diapos dessinées) + mini-tutoriel interactif. Aucune carte du jeu n'est modifiée : on affiche seulement des vignettes de numéros. */
(function () {
  const col = (n) => { const c = (window.CARDS || [])[n - 1] || { a: '#a78bfa', b: '#4c1d95' }; return 'linear-gradient(160deg,' + c.a + ',' + c.b + ')'; };
  const card = (n, o) => '<span class="tc' + (o && o.back ? ' bk' : '') + (o && o.hl ? ' hl' : '') + (o && o.ok ? ' ok' : '') + (o && o.ko ? ' ko' : '') + '"' + (o && o.id ? ' data-i="' + o.id + '"' : '') + ' style="' + (o && o.back ? '' : 'background:' + col(n)) + '">' + (o && o.back ? '<i>T</i>' : n) + '</span>';
  const SL = [
    { t: 'Le but du jeu', d: 'Faire 3 trios avant les autres. Un trio de 7 = victoire immédiate !', h: '<div class="trow">' + card(4, { ok: 1 }) + card(4, { ok: 1 }) + card(4, { ok: 1 }) + '</div><div class="tcap">3 cartes du même numéro = 1 trio</div><div class="trow big">' + card(7, { ok: 1 }) + card(7, { ok: 1 }) + card(7, { ok: 1 }) + '</div><div class="tcap">🏆 Trio de 7 : tu gagnes tout de suite</div>' },
    { t: 'À ton tour', d: 'Retourne jusqu\'à 3 cartes : la plus petite ou la plus grande de la main d\'un joueur, ou une carte du centre.', h: '<div class="tlab">Main d\'un joueur (triée)</div><div class="trow">' + card(0, { back: 1, hl: 1 }) + card(0, { back: 1 }) + card(0, { back: 1 }) + card(0, { back: 1 }) + card(0, { back: 1, hl: 1 }) + '</div><div class="tcap">👆 seulement les deux bouts : la plus petite ou la plus grande</div><div class="tlab">Centre de la table</div><div class="trow">' + card(0, { back: 1, hl: 1 }) + card(0, { back: 1, hl: 1 }) + card(0, { back: 1, hl: 1 }) + '</div>' },
    { t: 'Même numéro ? Continue !', d: 'Si la carte retournée est identique à la précédente, tu continues. Sinon, c\'est raté.', h: '<div class="trow">' + card(5, { ok: 1 }) + '<b class="tarr">→</b>' + card(5, { ok: 1 }) + '<b class="tarr">→</b>' + card(5, { ok: 1 }) + '</div><div class="tcap">✅ 5, 5, 5 : trio gagné, tu gardes les cartes</div><div class="trow">' + card(5, {}) + '<b class="tarr">→</b>' + card(9, { ko: 1 }) + '</div><div class="tcap">❌ 5 puis 9 : raté, tout se retourne, au suivant</div>' },
    { t: 'Le temps et les équipes', d: '30 secondes par tour (réglable). En ligne : un code à 4 lettres, 3 à 6 joueurs. En mode Équipes : 3 trios pour l\'équipe.', h: '<div class="trow"><span class="tbig">⏱ 30 s</span><span class="tbig">👥 3 à 6</span></div><div class="tcap">Invite tes potes avec le code, le lien WhatsApp ou le QR code</div><div class="trow"><span class="tbig">🔵 + 🔵</span><span class="tbig">🔴 + 🔴</span></div><div class="tcap">Équipes : les trios s\'additionnent</div>' }
  ];
  let i = 0, root = null;
  function mk() {
    if (root) return root;
    root = document.createElement('div'); root.id = 'tuto'; root.className = 'modal hidden';
    document.body.appendChild(root); return root;
  }
  function close() { root.classList.add('hidden'); }
  function slide() {
    const s = SL[i];
    root.innerHTML = '<div class="sheet tsheet"><div class="tdots">' + SL.map((_, k) => '<i class="' + (k === i ? 'on' : '') + '"></i>').join('') + '</div><h3>' + s.t + '</h3><div class="tpic">' + s.h + '</div><p class="tdesc">' + s.d + '</p>' +
      '<div class="trowb"><button class="big ghost small" data-a="prev"' + (i ? '' : ' disabled') + ' type="button">‹</button>' + (i < SL.length - 1 ? '<button class="big neon small" data-a="next" type="button">Suivant ›</button>' : '<button class="big neon small" data-a="play" type="button">🎓 Essayer en vrai</button>') + '</div><button class="tlink" data-a="txt" type="button">Règles écrites</button><button class="tlink" data-a="x" type="button">Fermer</button></div>';
  }
  /* mini-tutoriel : 3 gestes guidés */
  function practice() {
    const st = { step: 0 };
    const draw = (msg, open) => {
      root.innerHTML = '<div class="sheet tsheet"><h3>🎓 Essaie !</h3><p class="tdesc" id="tmsg">' + msg + '</p>' +
        '<div class="tlab">Main du bot (triée)</div><div class="trow">' + (open[0] ? card(5, { id: 'b0', ok: 1 }) : card(0, { id: 'b0', back: 1, hl: st.step === 0 })) + card(0, { back: 1 }) + card(0, { back: 1 }) + card(0, { back: 1 }) + '</div>' +
        '<div class="tlab">Centre</div><div class="trow">' + (open[1] ? card(5, { id: 'c0', ok: 1 }) : card(0, { id: 'c0', back: 1, hl: st.step === 1 })) + card(0, { back: 1 }) + card(0, { back: 1 }) + '</div>' +
        '<div class="tlab">Ta main (triée)</div><div class="trow">' + (open[2] ? card(5, { id: 'm0', ok: 1 }) : card(0, { id: 'm0', back: 1, hl: st.step === 2 })) + card(0, { back: 1 }) + card(0, { back: 1 }) + '</div>' +
        '<button class="tlink" data-a="x" type="button">Fermer</button></div>';
    };
    const open = [false, false, false];
    draw('1/3 · Touche la <b>plus petite carte</b> du bot (la première à gauche).', open);
    root.onclick = (e) => {
      const a = e.target.closest('[data-a]'); if (a && a.dataset.a === 'x') { close(); return; }
      const c = e.target.closest('.tc[data-i]'); if (!c) return;
      const id = c.dataset.i;
      if (st.step === 0 && id === 'b0') { open[0] = true; st.step = 1; draw('✅ C\'est un 5 ! 2/3 · Même numéro ? Cherche un autre 5 : touche une carte du <b>centre</b>.', open); }
      else if (st.step === 1 && id === 'c0') { open[1] = true; st.step = 2; draw('✅ Un autre 5 ! 3/3 · Dernière : touche ta propre <b>plus petite carte</b>.', open); }
      else if (st.step === 2 && id === 'm0') { open[2] = true; st.step = 3; draw('🎉 <b>TRIO de 5 !</b> Tu gardes les 3 cartes. Tu sais jouer !', open); window.TPTr && TPTr.add('tutoDone'); root.querySelector('.sheet').insertAdjacentHTML('beforeend', '<button class="big neon small" data-a="x" type="button">Super, merci !</button>'); }
      else { const m = root.querySelector('#tmsg'); if (m) { m.classList.remove('shake'); void m.offsetWidth; m.classList.add('shake'); } }
    };
  }
  window.TPTuto = {
    open() {
      window.TPTr && TPTr.add('tuto'); mk(); i = 0; slide(); root.classList.remove('hidden');
      root.onclick = (e) => { const a = e.target.closest('[data-a]'); if (!a) return; const k = a.dataset.a; if (k === 'next') { i = Math.min(SL.length - 1, i + 1); slide(); } else if (k === 'prev') { i = Math.max(0, i - 1); slide(); } else if (k === 'play') practice(); else if (k === 'txt') { close(); const h = document.getElementById('help'); if (h) h.classList.remove('hidden'); } else if (k === 'x') close(); };
    }
  };
})();
