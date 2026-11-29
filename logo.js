/* v64 : logo de jeu dessiné par le code (éventail de cartes, lettres en relief, bandeau). */
(function () {
  const star = (x, y, r, d) => '<path class="lg-spk" style="animation-delay:' + d + 's" d="M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z" fill="#fff"/>';
  const card = (rot, fill) => '<g transform="rotate(' + rot + ' 200 190)"><rect x="165" y="6" width="70" height="98" rx="11" fill="#fff"/><rect x="171" y="12" width="58" height="86" rx="7" fill="' + fill + '"/><text x="200" y="52" text-anchor="middle" font-size="40" font-weight="900" fill="#fff" font-family="Arial Black,system-ui" stroke="#0004" stroke-width="2">7</text></g>';
  const word = (t, x, y, size, len, id) => {
    const a = 'x="' + x + '" y="' + y + '" text-anchor="middle" font-family="\'Arial Black\',\'Archivo Black\',system-ui,sans-serif" font-weight="900" font-size="' + size + '" textLength="' + len + '" lengthAdjust="spacingAndGlyphs"';
    return '<text ' + a + ' dy="8" fill="#1e0540" stroke="#1e0540" stroke-width="15" stroke-linejoin="round">' + t + '</text><text ' + a + ' fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round">' + t + '</text><text ' + a + ' fill="none" stroke="#4c1d95" stroke-width="4" stroke-linejoin="round">' + t + '</text><text ' + a + ' fill="url(#' + id + ')">' + t + '</text>';
  };
  function svg(k) {
    const g = (id, a, b, c) => '<linearGradient id="' + id + k + '" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stop-color="' + a + '"/><stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient>';
    return '<svg viewBox="0 0 400 224" aria-hidden="true"><defs>' + g('lgA', '#fffbe0', '#fde047', '#f97316') + g('lgB', '#ffffff', '#f0abfc', '#7c3aed') + g('lgC', '#fb7185', '#e11d48', '#9f1239') + '</defs><g class="lg-all">' +
      '<g class="lg-fan">' + card(-32, '#0ea5e9') + card(32, '#16a34a') + card(0, '#db2777') + '</g>' +
      word('TRIPOTE', 200, 134, 70, 336, 'lgA' + k) +
      '<path d="M62 152 L24 150 L40 172 L24 196 L74 192Z M338 152 L376 150 L360 172 L376 196 L326 192Z" fill="#9f1239" stroke="#1e0540" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M58 148 Q200 134 342 148 L334 202 Q200 188 66 202Z" fill="url(#lgC' + k + ')" stroke="#1e0540" stroke-width="6" stroke-linejoin="round"/><path d="M68 156 Q200 143 332 156" fill="none" stroke="#fff8" stroke-width="3" stroke-linecap="round"/>' +
      word('PARTY', 200, 191, 44, 200, 'lgB' + k) +
      star(34, 74, 14, 0) + star(370, 62, 11, -.7) + star(320, 24, 7, -1.2) + star(78, 28, 8, -.4) + star(382, 128, 7, -1.6) +
      '</g></svg>';
  }
  document.querySelectorAll('.logo, .sp-l').forEach((el, i) => { el.innerHTML = svg(i); });
})();
