/* Décor de victoire : arène néon 3D (tunnel d'anneaux, sol quadrillé en perspective, projecteurs, confettis 3D, feux d'artifice). */
(function () {
  window.TPVic = {
    run(cv, col) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5), lite = document.documentElement.classList.contains('lite');
      const W = cv.width = Math.round(cv.clientWidth * dpr) || 390, H = cv.height = Math.round(cv.clientHeight * dpr) || 800, ctx = cv.getContext('2d'), u = W / 390;
      const hz = H * .62, FOC = W * .9, t0 = performance.now(); let raf = 0, on = true;
      const rnd = Math.random, N = lite ? 70 : 140;
      const conf = Array.from({ length: N }, () => ({ x: (rnd() - .5) * 8, y: -rnd() * 9, z: 1 + rnd() * 7, vy: .5 + rnd() * .9, rot: rnd() * 6.28, vr: (rnd() - .5) * 9, h: [45, 320, 190, 270, 110, 20][(rnd() * 6) | 0], s: .09 + rnd() * .08 }));
      const FW = { p: [], next: .6 };
      const proj = (x, y, z) => [W / 2 + x / z * FOC, hz + y / z * FOC, FOC / z];
      function frame(now) {
        if (!on) return; const t = (now - t0) / 1000;
        const g = ctx.createRadialGradient(W / 2, hz, 0, W / 2, hz, H * .8); g.addColorStop(0, '#3b1170'); g.addColorStop(.45, '#170638'); g.addColorStop(1, '#05020c'); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        // tunnel d'anneaux dorés qui viennent vers nous
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const sp = 1.4 + Math.max(0, 1.6 - t) * 2.2;
        for (let i = 0; i < 14; i++) {
          const z = ((i - t * sp) % 14 + 14) % 14 + .6, r = 2.1 / z * FOC * .5, a = Math.min(1, (14 - z) / 8) * .55;
          ctx.strokeStyle = 'hsla(' + (270 + i * 9) + ',95%,65%,' + a + ')'; ctx.lineWidth = Math.max(1, 5 / z * u); ctx.beginPath(); ctx.ellipse(W / 2, hz - H * .12, r * 1.25, r, 0, 0, 6.283); ctx.stroke();
        }
        // projecteurs qui balayent
        for (let k = 0; k < 4; k++) {
          const bx = W * (.12 + k * .25), ang = Math.sin(t * .8 + k * 1.7) * .5, len = H * 1.1, gr = ctx.createLinearGradient(bx, H, bx + Math.sin(ang) * len, H - len);
          gr.addColorStop(0, 'hsla(' + (k % 2 ? 48 : 300) + ',100%,70%,.30)'); gr.addColorStop(1, 'hsla(' + (k % 2 ? 48 : 300) + ',100%,70%,0)');
          ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(bx - 8 * u, H); ctx.lineTo(bx + 8 * u, H); ctx.lineTo(bx + Math.sin(ang) * len + 90 * u, H - len); ctx.lineTo(bx + Math.sin(ang) * len - 90 * u, H - len); ctx.fill();
        }
        // sol quadrillé en perspective
        const off = (t * 1.6) % 1;
        for (let j = 0; j < 16; j++) { const z = 1 + j - off, y = proj(0, 1.2, z)[1], a = Math.min(1, 1 - j / 16) * .7; ctx.strokeStyle = 'rgba(217,119,255,' + a + ')'; ctx.lineWidth = Math.max(1, 2 * u * (1 - j / 18)); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
        for (let i = -10; i <= 10; i++) { const p1 = proj(i * .8, 1.2, 1), p2 = proj(i * .8, 1.2, 16); ctx.strokeStyle = 'rgba(217,119,255,.5)'; ctx.lineWidth = Math.max(1, u); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); }
        ctx.restore();
        // onde de choc dorée à l'arrivée
        if (t < 1.4) { const q = t / 1.4; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 3; k++) { const qq = Math.max(0, q - k * .12); ctx.strokeStyle = 'rgba(253,224,71,' + (1 - qq) * .8 + ')'; ctx.lineWidth = (14 - k * 4) * u * (1 - qq); ctx.beginPath(); ctx.arc(W / 2, H * .38, qq * W * 1.1, 0, 6.283); ctx.stroke(); } ctx.restore(); }
        // feux d'artifice
        if (!lite || true) { while (FW.next < t) { FW.next += .5 + rnd() * .5; const bx = W * (.15 + rnd() * .7), by = H * (.1 + rnd() * .3), hue = [45, 320, 190, 270, 110][(rnd() * 5) | 0]; for (let i = 0; i < (lite ? 22 : 40); i++) { const a = i / (lite ? 22 : 40) * 6.283, v = 40 + rnd() * 90; FW.p.push({ x: bx, y: by, vx: Math.cos(a) * v * u, vy: Math.sin(a) * v * u, t0: t, hue }); } } FW.p = FW.p.filter((q) => t - q.t0 < 1.5); ctx.save(); ctx.globalCompositeOperation = 'lighter'; FW.p.forEach((q) => { const d = t - q.t0; ctx.fillStyle = 'hsla(' + q.hue + ',100%,65%,' + (1 - d / 1.5) + ')'; ctx.beginPath(); ctx.arc(q.x + q.vx * d, q.y + q.vy * d + 70 * d * d * u, 2.4 * u, 0, 6.283); ctx.fill(); }); ctx.restore(); }
        // confettis 3D (rectangles qui tournent, plus gros = plus près)
        conf.forEach((c) => {
          c.y += c.vy * .016 * 2.4; c.rot += c.vr * .016; if (c.y > 4) { c.y = -6; c.x = (rnd() - .5) * 8; }
          if (t < .4) return; const p = proj(c.x, c.y, c.z), s = c.s * p[2], cw = s * Math.abs(Math.cos(c.rot)) + 1, ch = s * 1.7;
          ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(c.rot * .3); ctx.fillStyle = 'hsl(' + c.h + ',95%,' + (50 + 15 * Math.cos(c.rot)) + '%)'; ctx.fillRect(-cw / 2, -ch / 2, cw, ch); ctx.restore();
        });
        // étoiles de scène
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      return () => { on = false; cancelAnimationFrame(raf); };
    }
  };
})();
