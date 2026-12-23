// DIE DURCHSAGE – TEIL 5 (Tag). Flache 2D-Figuren, dicke Konturen, große Nahaufnahmen, Sonnenaufgang.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp } = U;
  const W = G.W, H = G.H, VO = S.VO, SAFE = S.SAFE;
  const TAU = Math.PI * 2;
  const OL = '#0a0510';
  const ease = (x) => x * x * (3 - 2 * x);
  const lerp = (a, b, k) => a + (b - a) * k;
  const hx = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  const mixc = (a, b, k) => { const B = hx(b); const kk = k * 0.85; const D = B.map((v) => v + (255 - v) * 0.4); return `rgb(${Math.round(lerp(B[0], D[0], kk))},${Math.round(lerp(B[1], D[1], kk))},${Math.round(lerp(B[2], D[2], kk))})`; };
  const rnd = (seed) => U.mulberry32(seed);
  const sunK = (t) => clamp(t / 68);
  const env = (v, t) => { const e = globalThis.VOENV[v]; if (!e) return 0; const i = Math.floor((t - VO[v]) * 30); return i >= 0 && i < e.length ? e[i] : 0; };
  const speaking = (v, t) => t >= VO[v] && t < VO[v] + globalThis.VOENV[v].length / 30;
  const mouthOf = (v, t) => (speaking(v, t) ? clamp(env(v, t) * 1.5) : 0);

  // ---------- Grundformen (alles mit dicker Kontur) ----------
  function ell(ctx, x, y, rx, ry, fill, lw = 12, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.stroke(); } }
  function rr(ctx, x, y, w, h, r, fill, lw = 12) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.stroke(); } }
  function poly(ctx, pts, fill, lw = 12) { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.stroke(); } }
  function line(ctx, pts, col, lw, cap = 'round') { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); }
  function limb(ctx, a, b, w, col) { line(ctx, [a, b], OL, w + 14); line(ctx, [a, b], col, w); }
  function glow(ctx, x, y, r, rgb, a, add = true) { ctx.save(); if (add) ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
  const font = (s, w = 400) => `${w} ${s}px "Anton", Impact, sans-serif`;

  // ---------- Gesichter ----------
  function eye(ctx, x, y, rx, ry, o) {
    ell(ctx, x, y, rx, ry, '#fdfdfd', Math.max(6, rx * 0.12));
    const px = x + (o.look ? o.look[0] : 0) * rx * 0.45, py = y + (o.look ? o.look[1] : 0) * ry * 0.45;
    ell(ctx, px, py, rx * 0.46, ry * 0.5, '#111', 0);
    ell(ctx, px - rx * 0.14, py - ry * 0.18, rx * 0.12, rx * 0.12, '#fff', 0);
  }
  function benHead(ctx, x, y, r, o = {}) {
    const m = o.mouth || 0, wide = o.wide == null ? 0.5 : o.wide;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0);
    ell(ctx, 0, -r * 0.1, r * 1.22, r * 1.25, '#18255a', r * 0.07);
    ell(ctx, 0, 0, r, r * 1.02, '#9a63d8', r * 0.075);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.99, r * 1.0, 0, 0, TAU); ctx.clip();
    ell(ctx, 0, -r * 1.18, r * 1.35, r * 0.62, '#18255a', r * 0.07);
    ctx.restore();
    ell(ctx, 0, 0, r, r * 1.02, null, r * 0.075);
    const ey = -r * 0.06, ex = r * 0.38, er = r * (0.2 + wide * 0.12);
    eye(ctx, -ex, ey, er, er * 1.2, o); eye(ctx, ex, ey, er, er * 1.2, o);
    const bw = o.brow == null ? -0.35 : o.brow;
    line(ctx, [[-ex - er, ey - er * 1.5 + bw * er * 0.6], [-ex + er, ey - er * 1.5 - bw * er * 0.6]], OL, r * 0.075);
    line(ctx, [[ex - er, ey - er * 1.5 - bw * er * 0.6], [ex + er, ey - er * 1.5 + bw * er * 0.6]], OL, r * 0.075);
    ell(ctx, 0, r * 0.52, r * (0.15 + m * 0.07), r * (0.03 + m * 0.2), m > 0.05 ? '#3a0f28' : OL, r * 0.04);
    if (o.sweat) { ctx.fillStyle = '#7cc8ff'; ctx.strokeStyle = OL; ctx.lineWidth = r * 0.04; ctx.beginPath(); const sx = r * 0.78, sy = -r * 0.35 + (o.sweatY || 0); ctx.moveTo(sx, sy - r * 0.2); ctx.quadraticCurveTo(sx + r * 0.2, sy + r * 0.05, sx, sy + r * 0.16); ctx.quadraticCurveTo(sx - r * 0.2, sy + r * 0.05, sx, sy - r * 0.2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
  function annaHead(ctx, x, y, r, o = {}) {
    const m = o.mouth || 0, yel = o.yellow || 0, wide = o.wide == null ? 0.4 : o.wide;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0);
    const bk = o.braid == null ? 1 : o.braid;
    for (let i = 0; i < 5; i++) ell(ctx, bk * r * (0.95 + i * 0.05), r * (0.5 + i * 0.36), r * (0.22 - i * 0.02), r * 0.22, '#e0b13d', r * 0.05, 0.3);
    ell(ctx, 0, 0, r, r * 1.04, '#f4dfd3', r * 0.075);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.99, r * 1.03, 0, 0, TAU); ctx.clip();
    poly(ctx, [[-r * 1.2, -r * 1.3], [r * 1.2, -r * 1.3], [r * 1.2, -r * 0.2], [r * 0.55, -r * 0.45], [r * 0.1, -r * 0.18], [-r * 0.35, -r * 0.5], [-r * 0.9, -r * 0.3], [-r * 1.2, -r * 0.1]], '#e8bd48', r * 0.07);
    ctx.restore();
    ell(ctx, 0, 0, r, r * 1.04, null, r * 0.075);
    const ey = r * 0.1, ex = r * 0.38, er = r * (0.2 + wide * 0.1);
    for (const sx of [-1, 1]) {
      const cx = sx * ex;
      ell(ctx, cx, ey, er, er * 1.15, '#fdfdfd', r * 0.05);
      const px = cx + (o.look ? o.look[0] : 0) * er * 0.4, py = ey + (o.look ? o.look[1] : 0) * er * 0.4;
      if (yel > 0.01) {
        glow(ctx, cx, ey, er * (3 + yel * 3), '255,220,40', 0.55 * yel);
        ell(ctx, cx, ey, er * 0.98, er * 1.12, mixc('#fdfdfd', '#ffe21f', yel), 0);
        ell(ctx, cx, ey, er, er * 1.15, null, r * 0.05);
        ell(ctx, px, py, er * (0.5 - yel * 0.2), er * (0.62 - yel * 0.1), '#2b1d00', 0);
      } else { ell(ctx, px, py, er * 0.55, er * 0.6, '#5aa9d8', 0); ell(ctx, px, py, er * 0.27, er * 0.3, '#111', 0); ell(ctx, px - er * 0.15, py - er * 0.2, er * 0.13, er * 0.13, '#fff', 0); }
    }
    line(ctx, [[-ex - er, ey - er * 1.5], [-ex + er, ey - er * 1.7]], '#8a6a1e', r * 0.06);
    line(ctx, [[ex - er, ey - er * 1.7], [ex + er, ey - er * 1.5]], '#8a6a1e', r * 0.06);
    ell(ctx, 0, r * 0.62, r * (0.13 + m * 0.05), r * (0.025 + m * 0.15), m > 0.05 ? '#7a2438' : '#b3555a', r * 0.04);
    if (o.cold) { ell(ctx, -r * 0.62, r * 0.32, r * 0.2, r * 0.1, 'rgba(190,150,200,0.5)', 0); ell(ctx, r * 0.62, r * 0.32, r * 0.2, r * 0.1, 'rgba(190,150,200,0.5)', 0); }
    ctx.restore();
  }
  function zomHead(ctx, x, y, r, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0);
    const sil = o.sil;
    ell(ctx, 0, 0, r, r * 1.05, sil ? '#150a1c' : '#8aa070', sil ? 0 : r * 0.07);
    if (!sil) { poly(ctx, [[-r * 0.9, -r * 0.5], [-r * 0.2, -r * 0.95], [r * 0.7, -r * 0.8], [r * 0.2, -r * 0.55], [-r * 0.3, -r * 0.62]], '#3a3a2a', r * 0.05); line(ctx, [[r * 0.2, -r * 0.2], [r * 0.5, r * 0.15]], '#6b1d22', r * 0.06); }
    const yc = o.eye || '#ffd21f';
    for (const sx of [-1, 1]) { if (!sil) ell(ctx, sx * r * 0.36, -r * 0.05, r * 0.2, r * 0.24, '#14080c', r * 0.04); ell(ctx, sx * r * 0.36, -r * 0.05, r * 0.09, r * 0.09, yc, 0); if (o.glow) glow(ctx, sx * r * 0.36, -r * 0.05, r * 0.7, '255,210,30', 0.35); }
    if (!sil) { ell(ctx, 0, r * 0.5, r * 0.26, r * 0.2, '#2a0a12', r * 0.05); for (let i = -2; i <= 2; i++) line(ctx, [[i * r * 0.09, r * 0.36], [i * r * 0.09, r * 0.45]], '#cfc8a8', r * 0.04); }
    ctx.restore();
  }


  function solHead(ctx, x, y, r, o = {}) {
    const m = o.mouth || 0;
    ctx.save(); ctx.translate(x, y);
    ell(ctx, 0, 0, r, r * 1.04, '#e0b890', r * 0.075);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.99, r * 1.03, 0, 0, TAU); ctx.clip();
    poly(ctx, [[-r * 1.3, -r * 1.4], [r * 1.3, -r * 1.4], [r * 1.3, -r * 0.3], [-r * 1.3, -r * 0.3]], '#3d4f3a', r * 0.07);
    ctx.restore(); ell(ctx, 0, 0, r, r * 1.04, null, r * 0.075);
    for (const sx of [-1, 1]) { ell(ctx, sx * r * 0.36, r * 0.0, r * 0.15, r * 0.15, '#fdfdfd', r * 0.04); ell(ctx, sx * r * 0.36, r * 0.0, r * 0.07, r * 0.07, '#111', 0); }
    line(ctx, [[-r * 0.6, -r * 0.3], [-r * 0.15, -r * 0.18]], OL, r * 0.07); line(ctx, [[r * 0.6, -r * 0.3], [r * 0.15, -r * 0.18]], OL, r * 0.07);
    ell(ctx, 0, r * 0.55, r * (0.2 + m * 0.06), r * (0.04 + m * 0.2), m > 0.05 ? '#3a0f28' : OL, r * 0.04);
    ctx.restore();
  }

  // ---------- Ganzkörperfiguren (Füße bei x,y) ----------
  function bodyOf(ctx, kind, x, y, s, o = {}) {
    const flip = o.flip ? -1 : 1, w = o.w || 0, sw = Math.sin(w);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
    const jacket = kind === 'ben' ? '#2f6fd0' : kind === 'anna' ? '#8a5230' : kind === 'sol' ? '#3d4f3a' : '#556048';
    const pants = kind === 'ben' ? '#1d1d3a' : kind === 'anna' ? '#3a2a24' : '#2a2d33';
    const lean = (o.lean || 0);
    const lf = [[-26, -200], [-26 + sw * 38, 0]], lb = [[26, -200], [26 - sw * 38, 0]];
    limb(ctx, lf[0], lf[1], 40, pants); limb(ctx, lb[0], lb[1], 40, pants);
    ell(ctx, lf[1][0] + 10, 0, 34, 14, '#120a14', 8); ell(ctx, lb[1][0] + 10, 0, 34, 14, '#120a14', 8);
    ctx.save(); ctx.translate(lean * 40, 0);
    const arm = o.arm || 'down';
    const ab = arm === 'point' ? [[46, -392], [74, -300], [60, -230]] : arm === 'hold' ? [[46, -392], [20, -330], [-12, -330]] : [[46, -392], [58 - sw * 18, -310], [54 - sw * 24, -240]];
    const skin = kind === 'zom' ? '#8aa070' : kind === 'sol' ? '#e0b890' : '#f4dfd3';
    limb(ctx, ab[0], ab[1], 34, jacket); limb(ctx, ab[1], ab[2], 30, jacket); ell(ctx, ab[2][0], ab[2][1], 18, 18, skin, 8);
    rr(ctx, -62, -440, 124, 250, 40, jacket, 12);
    line(ctx, [[0, -430], [0, -200]], kind === 'ben' ? '#1a4aa0' : '#5e3419', 8);
    const af = arm === 'point' ? [[-46, -392], [-110, -350], [-190, -352]] : arm === 'hold' ? [[-46, -392], [-70, -330], [-30, -300]] : arm === 'up' ? [[-46, -392], [-100, -450], [-96, -540]] : [[-46, -392], [-58 + sw * 18, -310], [-54 + sw * 24, -240]];
    limb(ctx, af[0], af[1], 34, jacket); limb(ctx, af[1], af[2], 30, jacket); ell(ctx, af[2][0], af[2][1], 18, 18, skin, 8);
    const hy = -520;
    if (kind === 'ben') benHead(ctx, 0, hy, 82, o); else if (kind === 'sol') solHead(ctx, 0, hy, 82, o); else if (kind === 'anna') annaHead(ctx, 0, hy, 80, o); else zomHead(ctx, 0, hy, 80, o);
    ctx.restore();
    ctx.restore();
  }
  function zombieStill(ctx, x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    const sil = o.sil, cl = sil ? '#150a1c' : (o.cloth || '#4b5240'), pn = sil ? '#150a1c' : '#2a2d33', sk = sil ? '#150a1c' : '#8aa070';
    const lw = sil ? 0 : 12;
    const L = (a, b, wd, col) => { if (!sil) line(ctx, [a, b], OL, wd + 14); line(ctx, [a, b], col, wd); };
    L([-24, -200], [-28, 0], 40, pn); L([24, -200], [28, 0], 40, pn);
    L([-46, -392], [-70, -310], 32, cl); L([-70, -310], [-52, -230], 28, sk);
    L([46, -392], [86, -330], 32, cl); L([86, -330], [120, -270], 28, sk);
    ctx.beginPath(); ctx.roundRect(-60, -440, 120, 250, 36); ctx.fillStyle = cl; ctx.fill(); if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = OL; ctx.stroke(); }
    if (!sil) { poly(ctx, [[-60, -250], [-30, -230], [0, -260], [30, -225], [60, -250], [60, -190], [-60, -190]], '#3a3f31', 6); line(ctx, [[-20, -380], [-5, -330]], '#6b1d22', 7); }
    zomHead(ctx, o.hx || 6, -520, 80, { sil, tilt: o.tilt == null ? 0.12 : o.tilt, glow: o.glow });
    ctx.restore();
  }

  // ---------- Licht, Bokeh, Strahlen ----------
  function bokeh(ctx, t, seed, col, n = 14, amt = 0.28) {
    const r = rnd(seed);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, rad = 40 + r() * 130, ph = r() * 6; const a = amt * (0.5 + 0.5 * Math.sin(t * 0.7 + ph)); const gx = x + Math.sin(t * 0.3 + ph) * 30, gy = y + Math.cos(t * 0.25 + ph) * 24; const g = ctx.createRadialGradient(gx, gy, rad * 0.6, gx, gy, rad); g.addColorStop(0, col.replace('A', (a * 0.5).toFixed(3))); g.addColorStop(0.85, col.replace('A', a.toFixed(3))); g.addColorStop(1, col.replace('A', '0')); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gx, gy, rad, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  function beam(ctx, p0, p1, p2, p3, a, rgb = '255,190,90') {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(p0[0], p0[1], (p2[0] + p3[0]) / 2, (p2[1] + p3[1]) / 2);
    g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function dust(ctx, t, seed, a = 0.5) { const r = rnd(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { const x = (r() * W + t * 10 * (0.3 + r())) % W, y = (r() * H - t * 14 * (0.2 + r()) + H * 4) % H, rad = 2 + r() * 4; ctx.fillStyle = `rgba(255,220,150,${a * (0.3 + 0.7 * Math.abs(Math.sin(t + i)))})`; ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill(); } ctx.restore(); }

  function skyGrad(ctx, t, x, y, w, h) {
    const k = sunK(t);
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, mixc('#2a1260', '#e98a56', k)); g.addColorStop(0.55, mixc('#8a2a62', '#ffb35c', k)); g.addColorStop(1, mixc('#d8486a', '#ffe08a', k));
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  }
  function citySil(ctx, x, y, w, seed, col = '#1a0c24') {
    const r = rnd(seed); let cx = x; while (cx < x + w) { const bw = 50 + r() * 90, bh = 90 + r() * 260; ctx.fillStyle = col; ctx.fillRect(cx, y - bh, bw, bh + 400); if (r() < 0.5) { ctx.fillStyle = 'rgba(255,210,120,0.7)'; ctx.fillRect(cx + 12 + r() * 20, y - bh + 24 + r() * 60, 12, 16); } cx += bw - 4; }
  }
  function sunDisc(ctx, t, x, y, r) { glow(ctx, x, y, r * 4.5, '255,190,90', 0.45); ell(ctx, x, y, r, r, mixc('#ff7a44', '#fff0a8', sunK(t)), 0); }

  // ---------- Räume ----------
  function wall(ctx, t, top = 0, bot = H) {
    const k = sunK(t);
    const g = ctx.createLinearGradient(0, top, 0, bot); g.addColorStop(0, mixc('#3a1844', '#7a4048', k)); g.addColorStop(1, mixc('#220e2c', '#4e2634', k));
    ctx.fillStyle = g; ctx.fillRect(0, top, W, bot - top);
  }
  function floor4(ctx, t, y) { const k = sunK(t); ctx.fillStyle = mixc('#1a0b22', '#3a1e26', k); ctx.fillRect(0, y, W, H - y); ctx.fillStyle = OL; ctx.fillRect(0, y - 6, W, 12); }
  function redDoor(ctx, t, x, y, w, h, shake = 0) {
    ctx.save(); ctx.translate(x + shake, y);
    rr(ctx, -16, -16, w + 32, h + 16, 6, '#2a1230', 14);
    rr(ctx, 0, 0, w, h, 4, '#c8283c', 14);
    rr(ctx, w * 0.14, h * 0.08, w * 0.72, h * 0.34, 10, '#a81e30', 10); rr(ctx, w * 0.14, h * 0.52, w * 0.72, h * 0.38, 10, '#a81e30', 10);
    rr(ctx, w * 0.36, h * 0.12, w * 0.28, w * 0.12, 6, '#1a0f1c', 6); ctx.fillStyle = '#e8d8c0'; ctx.font = font(w * 0.1); ctx.textAlign = 'center'; ctx.fillText('4B', w / 2, h * 0.12 + w * 0.1);
    ell(ctx, w / 2, h * 0.3, w * 0.07, w * 0.07, '#d9b44a', 10); ell(ctx, w / 2, h * 0.3, w * 0.036, w * 0.036, '#120812', 5); glow(ctx, w / 2 + 6, h * 0.3 - 4, w * 0.1, '255,200,90', 0.5);
    ell(ctx, w * 0.86, h * 0.56, 14, 14, '#d9b44a', 8);
    ctx.restore();
  }
  function gapLight(ctx, t, x, y, w, a) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(0, y, 0, y + 220); g.addColorStop(0, `rgba(255,200,90,${a})`); g.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w + 260, y + 240); ctx.lineTo(x - 260, y + 240); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function window4(ctx, t, x, y, w, h, blinds = true) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); skyGrad(ctx, t, x, y, w, h); citySil(ctx, x - 20, y + h * 0.85, w + 40, 33); const k = sunK(t); sunDisc(ctx, t, x + w * 0.5, y + h * (0.45 - 0.06 * k), w * 0.12); ctx.restore();
    ctx.lineWidth = 16; ctx.strokeStyle = OL; ctx.strokeRect(x, y, w, h);
    if (blinds) { for (let i = 1; i < 9; i++) { const yy = y + (h / 9) * i; line(ctx, [[x, yy], [x + w, yy]], '#241028', 10); } }
    line(ctx, [[x + w / 2, y], [x + w / 2, y + h]], OL, 12);
  }
  function roomBG(ctx, t, o = {}) {
    wall(ctx, t); floor4(ctx, t, H * 0.74);
    const wx = o.wx == null ? 60 : o.wx;
    window4(ctx, t, wx, 360, 420, 560); const k = sunK(t); beam(ctx, [wx + 20, 520], [wx + 400, 480], [820, 1500], [220, 1650], 0.12 + 0.28 * k);
    if (o.door !== false) redDoor(ctx, t, o.dx == null ? 690 : o.dx, 420, 290, 760);
    bokeh(ctx, t, 77, 'rgba(255,150,90,A)', 12, 0.22 + sunK(t) * 0.1);
  }

  function garageBG(ctx, t, o = {}) {
    const k = sunK(t); ctx.fillStyle = mixc('#1a1018', '#3a2a2c', k); ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#2a2430'; ctx.fillRect(0, 0, W, 520); ctx.fillStyle = mixc('#2a2026', '#4a3a3c', k); ctx.fillRect(0, 1180, W, H - 1180);
    for (let i = 0; i < 4; i++) rr(ctx, 40 + i * 270, 560, 130, 700, 0, '#5a5a66', 12);
    ctx.save(); ctx.beginPath(); ctx.moveTo(560, 520); ctx.lineTo(1080, 360); ctx.lineTo(1080, 1180); ctx.lineTo(560, 1180); ctx.closePath(); ctx.clip();
    skyGrad(ctx, t, 560, 360, 520, 820); sunDisc(ctx, t, 900, 760, 90); ctx.restore();
    poly(ctx, [[560, 520], [1080, 360], [1080, 1180], [560, 1180]], null, 14);
    beam(ctx, [600, 560], [1060, 420], [-100, 1800], [-300, 1500], 0.35 + 0.25 * k);
    beam(ctx, [700, 700], [1060, 620], [400, 1900], [120, 1900], 0.25 + 0.2 * k);
    for (const c of [[40, 1100, 1.0, '#3a4a8a'], [500, 1130, 0.9, '#8a3a3a'], [820, 1090, 0.7, '#4a6a4a']]) { ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(c[2], c[2]); rr(ctx, 0, 0, 380, 120, 40, c[3], 12); rr(ctx, 70, -80, 220, 100, 30, c[3], 12); ell(ctx, 90, 130, 44, 44, '#111', 10); ell(ctx, 290, 130, 44, 44, '#111', 10); ctx.restore(); }
    if (o.zombies !== false) { const r = rnd(3); for (let i = 0; i < 9; i++) { const zx = 80 + i * 110 + r() * 20, zy = 1230 + (i % 3) * 36, zs = 0.42 + (i % 3) * 0.07; zombieStill(ctx, zx, zy, zs, { sil: true, tilt: 0.1 + r() * 0.15, glow: true, flip: i % 2 }); } }
    bokeh(ctx, t, 111, 'rgba(255,190,100,A)', 10, 0.22); dust(ctx, t, 16, 0.7);
  }
  // ---------- Szenen (Teil 5, Tiefgarage, Tag) ----------
  const SC = {};
  function garageClose(ctx, t, seed = 5) {
    const k = sunK(t);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, mixc('#2a2430', '#6a5a5c', k)); g.addColorStop(1, mixc('#1a1018', '#8a6a5a', k)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    beam(ctx, [700, 0], [1080, 0], [500, 1900], [-200, 1900], 0.3 + 0.2 * k);
    for (let i = 0; i < 3; i++) rr(ctx, 60 + i * 380, 300, 90, 1500, 0, '#5a5a66', 10);
    bokeh(ctx, t, seed, 'rgba(255,190,100,A)', 12, 0.28); dust(ctx, t, seed + 1, 0.6);
  }
  const lerp2 = (a, b, k) => a + (b - a) * k;
  function remain(t) { return t < 44.5 ? Math.max(10, 120 - (t - 14.3) * 3.64) : Math.max(0, 10 - (t - 44.5)); }
  function mmss(s) { const m = Math.floor(s / 60), x = Math.floor(s % 60); return String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); }

  SC.grip = (ctx, t, lt) => {
    garageClose(ctx, t, 3);
    const sh = Math.sin(lt * 55) * 6, pu = 0.6 + 0.4 * Math.sin(lt * 9);
    ctx.save(); ctx.translate(560 + sh, 1000); ctx.rotate(-0.1 + Math.sin(lt * 40) * 0.02);
    rr(ctx, 120, -120, 900, 240, 100, '#f4dfd3', 16);
    rr(ctx, 700, -190, 520, 380, 80, '#8a5230', 16);
    for (let i = 0; i < 7; i++) { const y0 = -80 + i * 26; line(ctx, [[160, y0], [300, y0 + (i % 2 ? 18 : -10)], [440, y0 + 6], [620, y0 + 12]], `rgba(60,20,110,${pu})`, 11 - i); }
    for (let i = 0; i < 4; i++) limb(ctx, [20, -50 + i * 34], [-150 - i * 8, -80 + i * 70], 34, '#f4dfd3');
    ell(ctx, 60, 0, 100, 95, '#f4dfd3', 14);
    ctx.restore();
    rr(ctx, 440 + sh, 1090, 230, 900, 70, '#2f6fd0', 16);
    ell(ctx, 590 + sh, 1020, 170, 190, '#9a63d8', 16);
    for (let i = 0; i < 4; i++) ell(ctx, 490 + sh + i * 52, 900, 36, 70, '#9a63d8', 12, 0.1);
    for (let i = 0; i < 4; i++) ell(ctx, 500 + sh + i * 52, 880, 14, 20, 'rgba(255,255,255,0.6)', 0);
    ctx.fillStyle = 'rgba(255,40,50,' + (0.05 + 0.05 * Math.sin(lt * 20)) + ')'; ctx.fillRect(0, 0, W, H);
  };
  SC.benShout = (ctx, t, lt) => {
    garageClose(ctx, t, 11);
    benHead(ctx, 600, 1000, 500, { wide: 1, look: [-0.7, 0.1], mouth: Math.max(0.5, mouthOf('v01', t)), sweat: 1, sweatY: lt * 30, brow: -0.9 });
    ctx.save(); ctx.translate(120, 1500); limb(ctx, [0, 0], [320, -120], 90, '#2f6fd0'); ell(ctx, 350, -130, 70, 64, '#9a63d8', 14); ctx.restore();
  };
  function annaClose(vk, yf, o = {}) {
    return (ctx, t, lt) => {
      garageClose(ctx, t, o.seed || 21);
      const y = clamp(yf(lt, t));
      annaHead(ctx, o.x || 380, 1010, o.r || 500, { mouth: Math.max(o.minMouth || 0, mouthOf(vk, t)), wide: 0.7, look: [Math.sin(lt * 3) * 0.5 + 0.2, 0.1], cold: true, yellow: y, tilt: o.tilt == null ? -0.04 : o.tilt, braid: 1 });
      if (o.tears) { ctx.save(); ctx.globalAlpha = 0.85; ell(ctx, 300, 1150 + (lt % 1.2) * 120, 12, 24, '#bfe6ff', 6); ctx.restore(); }
      if (y > 0.4) { ctx.fillStyle = 'rgba(255,220,60,' + (0.04 + 0.05 * y) + ')'; ctx.fillRect(0, 0, W, H); }
    };
  }
  SC.annaPlead = annaClose('v02', (lt) => 0.25 + 0.3 * Math.max(0, Math.sin(lt * 5)), { seed: 22, tears: true });
  SC.annaHold = annaClose('v07', (lt) => (Math.sin(lt * 7) > 0.2 ? 0.9 : 0.15) * clamp(0.4 + lt / 3), { seed: 23 });
  SC.annaBeg = annaClose('v10', (lt) => 0.35 + 0.15 * Math.sin(lt * 6), { seed: 24, tears: true, tilt: 0.05 });
  SC.annaDread = annaClose('v15', (lt) => 0.1 + 0.9 * clamp(lt / 2), { seed: 25, minMouth: 0.1 });
  SC.rufer = (ctx, t, lt) => {
    garageBG(ctx, t, { zombies: false });
    ctx.fillStyle = 'rgba(20,6,16,0.35)'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) zombieStill(ctx, 90 + i * 170, 1235 + (i % 2) * 20, 0.4, { sil: true, glow: true, tilt: 0.1, flip: i % 2 });
    zombieStill(ctx, 760, 1500, 1.3, { sil: true, tilt: 0.18, glow: true });
    const sp = speaking('v03', t) ? env('v03', t) : 0;
    for (let i = 0; i < 3; i++) { const ph = ((t * 1.8 + i / 3) % 1); ctx.strokeStyle = `rgba(255,230,120,${(1 - ph) * 0.75})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(760, 760, 60 + ph * (300 + sp * 200), -2.5, -0.6); ctx.stroke(); }
  };
  SC.benThink = (ctx, t, lt) => {
    garageClose(ctx, t, 31);
    benHead(ctx, 620, 1020, 490, { wide: 0.95, look: [-0.8, 0.2], mouth: mouthOf('v04', t), sweat: 1, sweatY: lt * 20, brow: -0.8 });
    ctx.save(); ell(ctx, 140, 1300, 150, 200, '#8a5230', 14); ctx.restore();
  };
  SC.sign = (ctx, t, lt) => {
    garageClose(ctx, t, 41);
    const r = remain(t);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 0, W, H);
    rr(ctx, 70, 520, 940, 700, 50, '#0c0408', 18);
    glow(ctx, W / 2, 870, 800, '255,40,60', 0.25 + 0.1 * Math.sin(lt * 5), false);
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = font(66); ctx.textAlign = 'center'; ctx.fillText('LETZTER AUFRUF', W / 2, 650);
    ctx.fillStyle = '#ff2b3c'; ctx.font = font(300); ctx.shadowColor = '#ff2b3c'; ctx.shadowBlur = 40; ctx.fillText(mmss(r), W / 2, 920); ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffd21f'; ctx.font = font(86); ctx.fillText('TORE SCHLIESSEN', W / 2, 1100);
    const sp = speaking('v05', t) ? env('v05', t) : 0;
    for (let i = 0; i < 3; i++) { const ph = ((t * 1.6 + i / 3) % 1); ctx.strokeStyle = `rgba(255,200,100,${(1 - ph) * 0.7})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(W / 2, 360, 70 + ph * (260 + sp * 160), Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
    rr(ctx, W / 2 - 60, 300, 120, 80, 18, '#5a5a66', 12);
  };
  SC.twoShot = (ctx, t, lt) => {
    garageBG(ctx, t, { zombies: true });
    const lean = 0.18 + 0.05 * Math.sin(lt * 4);
    bodyOf(ctx, 'anna', 640, 1880, 1.15, { yellow: 0.4, look: [1, 0], lean, cold: true });
    bodyOf(ctx, 'ben', 330, 1880, 1.15, { mouth: mouthOf('v06', t), wide: 0.8, look: [1, 0.3], arm: 'point', brow: -0.6, sweat: 1, sweatY: lt * 20 });
    ctx.save(); ctx.translate(430, 1520); limb(ctx, [0, 0], [200, 10], 36, '#2f6fd0'); ell(ctx, 220, 10, 30, 28, '#9a63d8', 10); ctx.restore();
  };
  SC.veins = (ctx, t, lt) => {
    garageClose(ctx, t, 51);
    ctx.save(); ctx.translate(540, 980); ctx.rotate(-0.2);
    rr(ctx, -520, -170, 560, 340, 120, '#8a5230', 16);
    rr(ctx, -10, -120, 700, 240, 110, '#f4dfd3', 16);
    const sc = [[100, -60, 300, -20], [120, -5, 330, 30], [90, 50, 280, 85]];
    sc.forEach((s) => { line(ctx, [[s[0], s[1]], [s[2], s[3]]], '#a01828', 20); line(ctx, [[s[0], s[1]], [s[2], s[3]]], '#ff4a5a', 8); });
    const pu = 0.65 + 0.35 * Math.sin(lt * 5), spread = clamp(lt / 3);
    for (let i = 0; i < 8; i++) { const y0 = -100 + i * 30, x0 = 600 - spread * 560; line(ctx, [[x0, y0 + 40], [x0 + 100, y0 + (i % 2 ? 24 : -4)], [x0 + 220 + i * 12, y0 + 16], [660, y0 + 40]], `rgba(60,20,110,${pu})`, 11 - i * 0.8); }
    ctx.restore();
    ctx.save(); ctx.translate(180, 1230); ell(ctx, 0, 0, 120, 100, '#9a63d8', 16); for (let i = 0; i < 4; i++) ell(ctx, 80 + i * 6, -60 + i * 34, 70, 26, '#9a63d8', 12, -0.2); ctx.restore();
  };
  SC.hush = (ctx, t, lt) => {
    garageClose(ctx, t, 61);
    ctx.fillStyle = 'rgba(20,6,16,0.3)'; ctx.fillRect(0, 0, W, H);
    benHead(ctx, 520, 940, 470, { wide: 0.8, look: [0.5, 0.2], mouth: mouthOf('v08', t) * 0.6, brow: -0.5, sweat: 1, sweatY: lt * 15 });
    ctx.save(); ctx.translate(520, 1140); rr(ctx, -42, -470, 84, 480, 40, '#9a63d8', 16); ell(ctx, 0, -470, 56, 40, '#9a63d8', 14); ctx.restore();
    for (let i = 0; i < 4; i++) zombieStill(ctx, 130 + i * 280, 1850, 0.5, { sil: true, glow: true, tilt: 0.12, flip: i % 2 });
  };
  SC.alarmCar = (ctx, t, lt) => {
    garageBG(ctx, t, { zombies: false });
    const on = Math.sin(t * 16) > 0;
    ctx.fillStyle = on ? 'rgba(255,50,40,0.28)' : 'rgba(255,170,50,0.2)'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(120, 1100); rr(ctx, 0, 0, 760, 260, 70, '#8a3a3a', 16); rr(ctx, 130, -160, 440, 200, 60, '#8a3a3a', 16); rr(ctx, 170, -120, 160, 130, 30, '#cfe8ff', 10); rr(ctx, 350, -120, 180, 130, 30, '#cfe8ff', 10); ell(ctx, 170, 270, 90, 90, '#111', 12); ell(ctx, 590, 270, 90, 90, '#111', 12);
    ell(ctx, 740, 60, 30, 36, on ? '#fff06a' : '#c88a30', 8); glow(ctx, 740, 60, 360, on ? '255,70,50' : '255,190,60', 0.8); glow(ctx, 20, 60, 300, on ? '255,70,50' : '255,190,60', 0.6); ctx.restore();
    bodyOf(ctx, 'ben', 330, 1880, 1.0, { mouth: mouthOf('v09', t), wide: 1, look: [1, 0], brow: -0.9, sweat: 1, arm: 'point' });
    bodyOf(ctx, 'anna', 640, 1880, 1.0, { yellow: 0.6, look: [1, 0] });
    for (let i = 0; i < 5; i++) zombieStill(ctx, 700 + i * 70, 1160, 0.33, { sil: true, glow: true, tilt: 0.1, flip: true });
  };
  SC.swarm = (ctx, t, lt) => {
    garageBG(ctx, t, { zombies: false });
    ctx.fillStyle = 'rgba(255,40,40,' + (0.12 + 0.1 * Math.sin(t * 16)) + ')'; ctx.fillRect(0, 0, W, H);
    const r = rnd(7), p = clamp(lt / 2.7);
    for (let i = 0; i < 9; i++) { const sc = lerp(0.35, 0.95, p) * (0.8 + (i % 3) * 0.2); zombieStill(ctx, 120 + i * 105 + r() * 20 - (p * 30), lerp(1220, 1650, p) + (i % 3) * 40, sc, { sil: true, glow: true, tilt: 0.1 + r() * 0.2, flip: i % 2 }); }
    ctx.save(); ctx.translate(400, 1900); limb(ctx, [0, 0], [160, -80], 90, '#2f6fd0'); ctx.restore();
  };
  SC.tie = (ctx, t, lt) => {
    garageClose(ctx, t, 71);
    const k = clamp(lt / 2.2);
    ctx.save(); ctx.translate(540, 980);
    rr(ctx, -520, -250, 520, 220, 90, '#8a5230', 16); rr(ctx, -40, -250, 560, 220, 90, '#f4dfd3', 16);
    rr(ctx, -520, 20, 520, 220, 90, '#8a5230', 16); rr(ctx, -40, 20, 560, 220, 90, '#f4dfd3', 16);
    for (let i = 0; i < 3; i++) line(ctx, [[200, -140 + i * 24], [300, -150 + i * 24]], 'rgba(60,20,110,0.7)', 9);
    const n = Math.floor(k * 5);
    for (let i = 0; i <= n; i++) { const cx = 120 + i * 18; line(ctx, [[cx, -270], [cx + 40, -20], [cx - 10, 250]], OL, 26); line(ctx, [[cx, -270], [cx + 40, -20], [cx - 10, 250]], '#e8e8f0', 14); }
    ctx.restore();
    ctx.save(); ctx.translate(120 + k * 80, 1400); ell(ctx, 0, 0, 120, 100, '#9a63d8', 16); for (let i = 0; i < 4; i++) ell(ctx, 90 + i * 8, -50 + i * 32, 70, 26, '#9a63d8', 12, -0.15); ctx.restore();
    ctx.save(); ctx.translate(980 - k * 80, 1400); ell(ctx, 0, 0, 120, 100, '#9a63d8', 16); for (let i = 0; i < 4; i++) ell(ctx, -90 - i * 8, -50 + i * 32, 70, 26, '#9a63d8', 12, 0.15); ctx.restore();
  };
  function drawTruck(ctx, t, x, y, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, 0, 0, 760, 420, 30, '#5a6a4a', 16); rr(ctx, 560, 120, 250, 300, 30, '#4a5a3a', 16); rr(ctx, 600, 160, 180, 110, 20, '#cfe8ff', 10);
    ell(ctx, 160, 430, 78, 78, '#111', 12); ell(ctx, 620, 430, 78, 78, '#111', 12);
    const bl = Math.sin(t * 12) > 0; rr(ctx, 790, 330, 36, 52, 8, bl ? '#fff6c8' : '#cfa84a', 8); glow(ctx, 810, 350, 260, '255,235,160', bl ? 0.7 : 0.25);
    ctx.fillStyle = '#e8e8e8'; ctx.font = font(70); ctx.textAlign = 'center'; ctx.fillText('EVAKUIERUNG', 300, 250);
    ctx.restore();
  }
  SC.gate = (ctx, t, lt) => {
    garageBG(ctx, t, { zombies: false });
    drawTruck(ctx, t, 140, 880);
    const r = remain(t);
    rr(ctx, 560, 480, 440, 150, 28, '#0c0408', 14); ctx.fillStyle = '#ff2b3c'; ctx.font = font(120); ctx.textAlign = 'center'; ctx.fillText(mmss(r), 780, 600);
    for (let i = 0; i < 5; i++) zombieStill(ctx, 80 + i * 200, 1340, 0.42, { sil: true, glow: true, tilt: 0.1, flip: i % 2 });
  };
  SC.run = (ctx, t, lt) => {
    garageBG(ctx, t, { zombies: false });
    drawTruck(ctx, t, 520, 740, 0.62 + lt * 0.08);
    const p = lt / 3.5;
    for (let i = 0; i < 5; i++) zombieStill(ctx, -40 + i * 90 + lt * 70, 1320 + (i % 2) * 30, 0.55, { sil: true, glow: true, tilt: 0.2, flip: false });
    const w = lt * 9;
    bodyOf(ctx, 'anna', 520 + p * 120, 1720 + p * 90, 0.95 + p * 0.1, { w: w + 1.4, arm: 'hold', yellow: 0.5, lean: 0.12, look: [1, 0] });
    bodyOf(ctx, 'ben', 330 + p * 120, 1730 + p * 90, 0.95 + p * 0.1, { w, lean: 0.12, wide: 0.8, look: [1, 0], brow: -0.6 });
  };
  SC.soldier = (ctx, t, lt) => {
    garageBG(ctx, t, { zombies: false });
    drawTruck(ctx, t, -120, 760, 0.9);
    ctx.fillStyle = 'rgba(20,6,16,0.25)'; ctx.fillRect(0, 0, W, H);
    bodyOf(ctx, 'sol', 600, 1940, 1.45, { mouth: mouthOf('v13', t), arm: 'point' });
    ctx.save(); ctx.translate(210, 1420); ctx.rotate(-0.1); rr(ctx, 0, 0, 200, 300, 28, '#ffd21f', 14); rr(ctx, 24, 26, 152, 120, 14, '#0e1a12', 8); line(ctx, [[40, 90], [80, 60], [110, 110], [150, 70]], '#58ff8a', 8); ctx.restore();
  };
  SC.benLie = (ctx, t, lt) => {
    garageClose(ctx, t, 81);
    benHead(ctx, 600, 1010, 490, { wide: 0.9, look: [Math.sin(lt * 4) * 0.8, 0.2], mouth: mouthOf('v14', t), sweat: 1, sweatY: lt * 22, brow: -0.7 });
    ctx.save(); ctx.globalAlpha = 0.7; ell(ctx, 80, 1500, 200, 320, '#8a5230', 14); ctx.restore();
  };
  SC.scan = (ctx, t, lt) => {
    const bl = Math.sin(lt * 20) > 0;
    ctx.fillStyle = bl ? '#3a0610' : '#16030a'; ctx.fillRect(0, 0, W, H);
    glow(ctx, W / 2, 900, 900, '255,40,60', 0.45, false);
    ctx.save(); ctx.translate(W / 2, 960); ctx.rotate(-0.04);
    rr(ctx, -380, -620, 760, 1240, 60, '#ffd21f', 18); rr(ctx, -320, -540, 640, 760, 30, '#0e0406', 12);
    ctx.fillStyle = '#ff2b3c'; ctx.font = font(150); ctx.textAlign = 'center'; ctx.shadowColor = '#ff2b3c'; ctx.shadowBlur = 40;
    ctx.fillText('POSITIV', 0, -200); ctx.font = font(86); ctx.fillText('INFIZIERT', 0, -80); ctx.shadowBlur = 0;
    for (let i = 0; i < 18; i++) { const hh = 40 + Math.abs(Math.sin(i * 1.7 + lt * 8)) * 120; ctx.fillStyle = '#ff4a5a'; ctx.fillRect(-300 + i * 34, 180 - hh, 22, hh); }
    ctx.fillStyle = '#ffd21f'; ctx.font = font(70); ctx.fillText('07:00', 0, 420);
    ctx.restore();
  };
  SC.endCard = (ctx, t, lt) => {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a0a1c'); g.addColorStop(1, '#0b0408'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    bokeh(ctx, t, 141, 'rgba(255,90,80,A)', 14, 0.3);
    const pop = (d) => { const k = clamp((lt - d) / 0.25); return { a: k, s: 1 + (1 - k) * 0.25 }; };
    const T = (txt, y, size, col, d) => { const p = pop(d); ctx.save(); ctx.globalAlpha = p.a; ctx.translate(W / 2, y); ctx.scale(p.s, p.s); ctx.textAlign = 'center'; ctx.font = font(size); ctx.lineWidth = size * 0.12; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = col; ctx.fillText(txt, 0, 0); ctx.restore(); };
    T('DIE DURCHSAGE', 560, 140, '#ffffff', 0.1); T('TEIL 5', 700, 120, '#ffd21f', 0.4);
    T('WAS MACHT BEN?', 920, 112, '#ffffff', 0.9);
    const box = (txt, y, col, d) => { const p = pop(d); ctx.save(); ctx.globalAlpha = p.a; rr(ctx, 110, y - 100, 860, 150, 36, col, 14); ctx.fillStyle = '#fff'; ctx.font = font(78); ctx.textAlign = 'center'; ctx.lineWidth = 10; ctx.strokeStyle = OL; ctx.strokeText(txt, W / 2, y + 2); ctx.fillText(txt, W / 2, y + 2); ctx.restore(); };
    box('A: ANNA VERSTECKEN', 1130, '#b02a3e', 1.6); box('B: DIE WAHRHEIT SAGEN', 1330, '#2f6fd0', 2.2);
    if (lt > 5.5) { const k = clamp((lt - 5.5) / 0.3); ctx.save(); ctx.globalAlpha = k; SC.grip(ctx, t, lt - 5.5); ctx.restore(); }
  };

  // ---------- Schnitt ----------
  const SHOTS = [
    { t0: 0, t1: 1.7, fn: SC.grip, cam: [1.0, 1.16, 0, -30, 0, -20] },
    { t0: 1.7, t1: 3.7, fn: SC.benShout, cam: [1.0, 1.15, -20, 20, 0, 0] },
    { t0: 3.7, t1: 6.9, fn: SC.annaPlead, cam: [1.0, 1.16, 0, 20, 0, 10] },
    { t0: 6.9, t1: 10.7, fn: SC.rufer, cam: [1.0, 1.18, 30, -30, 0, 20] },
    { t0: 10.7, t1: 14.4, fn: SC.benThink, cam: [1.0, 1.18, 0, -20, 0, 0] },
    { t0: 14.4, t1: 18.7, fn: SC.sign, cam: [1.0, 1.15, 0, 0, 0, 0] },
    { t0: 18.7, t1: 21.6, fn: SC.twoShot, cam: [1.0, 1.12, 0, -40, 0, -20] },
    { t0: 21.6, t1: 24.7, fn: SC.veins, cam: [1.0, 1.2, 0, -30, 0, 0] },
    { t0: 24.7, t1: 29.2, fn: SC.annaHold, cam: [1.0, 1.18, 0, 30, 0, 0] },
    { t0: 29.2, t1: 32.4, fn: SC.hush, cam: [1.0, 1.14, 0, 0, 0, 10] },
    { t0: 32.4, t1: 34.7, fn: SC.alarmCar, cam: [1.0, 1.15, -20, 20, 0, 0] },
    { t0: 34.7, t1: 37.5, fn: SC.swarm, cam: [1.0, 1.2, 0, 0, 0, 30] },
    { t0: 37.5, t1: 41.5, fn: SC.annaBeg, cam: [1.0, 1.16, 0, 20, 0, 0] },
    { t0: 41.5, t1: 44.4, fn: SC.tie, cam: [1.0, 1.2, 0, 0, 0, 0] },
    { t0: 44.4, t1: 46.5, fn: SC.gate, cam: [1.0, 1.12, 20, -20, 0, 0] },
    { t0: 46.5, t1: 50.0, fn: SC.run, cam: [1.0, 1.1, -40, 40, 0, 0] },
    { t0: 50.0, t1: 52.9, fn: SC.soldier, cam: [1.0, 1.15, 0, 0, 0, -20] },
    { t0: 52.9, t1: 55.9, fn: SC.benLie, cam: [1.0, 1.18, 0, -20, 0, 0] },
    { t0: 55.9, t1: 58.5, fn: SC.annaDread, cam: [1.0, 1.22, 0, 30, 0, 0] },
    { t0: 58.5, t1: 62.0, fn: SC.scan, cam: [1.0, 1.15, 0, 0, 0, 0] },
    { t0: 62.0, t1: 68.3, fn: SC.endCard, cam: [1, 1, 0, 0, 0, 0], noHud: true },
  ];

  const SUBS = [
    [0.3, 1.7, 'ANNA! BLEIB BEI MIR!', 'BLEIB'], [1.8, 3.6, 'ICH LASSE DICH NICHT LOS!', 'LOS'],
    [3.9, 6.8, 'LASS LOS, BEN… SIE RUFEN MICH.', 'RUFEN'],
    [7.1, 10.6, 'ANNA… KOMM ZU MIR… HIER LANG…', 'KOMM', '#ff6a6a'],
    [10.9, 12.5, 'DAS IST MEINE STIMME.', 'STIMME'], [12.5, 14.3, 'ABER ICH HABE NICHTS GESAGT.', 'NICHTS'],
    [14.6, 15.9, 'ACHTUNG.', 'ACHTUNG'], [15.9, 18.6, 'LETZTER AUFRUF. TORE SCHLIESSEN IN 2 MINUTEN.', 'MINUTEN'],
    [18.9, 21.6, 'LASSE ICH SIE HIER, STIRBT SIE.', 'STIRBT'], [21.6, 24.6, 'NEHME ICH SIE MIT… STIRBT VIELLEICHT JEDER.', 'JEDER'],
    [24.9, 27.0, 'BEN… ICH BIN NOCH DA.', 'DA'], [27.0, 29.1, 'ABER NICHT MEHR LANGE.', 'LANGE'],
    [29.4, 32.3, 'KEIN GERÄUSCH. KEIN EINZIGES.', 'EINZIGES'],
    [32.6, 34.6, 'NEIN! NICHT DAS AUTO!', 'AUTO', '#ff6a6a'],
    [37.7, 39.5, 'BINDE MIR DIE HÄNDE.', 'HÄNDE'], [39.5, 41.4, 'SCHNELL. BEVOR SIE ÜBERNIMMT.', 'ÜBERNIMMT'],
    [41.7, 44.2, 'WIR SCHAFFEN DAS. BEIDE.', 'BEIDE'],
    [44.6, 46.5, 'TOR SCHLIESST IN 10 SEKUNDEN.', 'SEKUNDEN'],
    [50.3, 52.8, 'HALT! WER VON EUCH IST GEBISSEN?', 'GEBISSEN'],
    [53.1, 55.8, 'NIEMAND. WIR SIND GESUND.', 'GESUND'],
    [56.1, 58.4, 'BEN… ER HAT ES GESEHEN.', 'GESEHEN'],
  ];
  function drawSub(ctx, t) {
    const s = SUBS.find((x) => t >= x[0] && t < x[1]); if (!s) return;
    const lt = t - s[0], k = clamp(lt / 0.12), size = 84;
    const words = s[2].split(' '); const keyWords = (s[3] || '').split(' ');
    ctx.save(); ctx.font = font(size); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    const lines = []; let cur = '';
    for (const w of words) { const test = cur ? cur + ' ' + w : w; if (ctx.measureText(test).width > 900 && cur) { lines.push(cur); cur = w; } else cur = test; }
    lines.push(cur);
    const baseY = 1400 - (lines.length - 1) * 100;
    ctx.translate(W / 2, baseY); ctx.scale(1 + (1 - k) * 0.18, 1 + (1 - k) * 0.18);
    const sp = ctx.measureText(' ').width;
    lines.forEach((ln, li) => {
      const ws = ln.split(' '); const widths = ws.map((w) => ctx.measureText(w).width); const total = widths.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
      let x = -total / 2;
      ws.forEach((w, i) => { const isKey = keyWords.includes(w.replace(/[.,!?…]/g, '')); ctx.lineWidth = 16; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.strokeText(w, x, li * 100); ctx.fillStyle = isKey ? '#ffd21f' : (s[4] || '#ffffff'); ctx.fillText(w, x, li * 100); x += widths[i] + sp; });
    });
    ctx.restore();
  }
  function hookText(ctx, t) {
    const items = [[0.0, 1.7, 'SIE IST', 'INFIZIERT.'], [1.7, 3.6, 'WIE LANGE', 'NOCH ANNA?']];
    const it = items.find((x) => t >= x[0] && t < x[1]); if (!it) return;
    const lt = t - it[0], k = ease(clamp(lt / 0.14)), shake = Math.sin(t * 90) * (lt < 0.2 ? 6 : 0);
    ctx.save(); ctx.translate(W / 2 + shake, 480); const sc = 1 + (1 - k) * 0.4; ctx.scale(sc, sc); ctx.textAlign = 'center'; ctx.font = font(124);
    ctx.lineWidth = 26; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.strokeText(it[2], 0, 0); ctx.fillStyle = '#fff'; ctx.fillText(it[2], 0, 0);
    ctx.font = font(176); ctx.strokeText(it[3], 0, 176); ctx.fillStyle = '#ffd21f'; ctx.fillText(it[3], 0, 176);
    ctx.restore();
  }
  function hud(ctx, t, loc) {
    const tm = Math.floor(58 + Math.min(t, 61) / 61 * 2.05); const hh = tm >= 60 ? '07' : '06', m2 = String(tm >= 60 ? tm - 60 : tm).padStart(2, '0');
    const x = SAFE.x + 24, y = SAFE.y + 76;
    ctx.save(); ctx.textAlign = 'left'; ctx.font = font(84); ctx.lineWidth = 18; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.strokeText(`${hh}:${m2}`, x, y); ctx.fillStyle = tm >= 59 ? '#ff4b4b' : '#fff'; ctx.fillText(`${hh}:${m2}`, x, y);
    ctx.font = font(40); ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.strokeText(loc, x, y + 54); ctx.fillStyle = '#f2d0d0'; ctx.fillText(loc, x, y + 54);
    const bl = Math.floor(t * 2) % 2; ctx.fillStyle = bl ? '#ff2b3c' : '#7a1a22'; ctx.beginPath(); ctx.arc(x + ctx.measureText(loc).width + 28, y + 40, 10, 0, TAU); ctx.fill();
    ctx.restore();
  }
  const HITS = [0.15, 1.7, 7.0, 14.4, 32.5, 34.7, 41.6, 50.2, 58.6, 59.5, 61.0];
  function shakeAt(t) { let a = 0; for (const h of HITS) { const d = t - h; if (d >= 0 && d < 0.35) a = Math.max(a, 16 * Math.exp(-d * 11)); } if (t > 34.7 && t < 37.5) a = Math.max(a, 8); if (t > 46.5 && t < 50) a = Math.max(a, 6); return a; }
  function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.72); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(8,2,12,0.7)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }

  Studio.film({
    draw(ctx, t) {
      const sh = SHOTS.find((s) => t >= s.t0 && t < s.t1) || SHOTS[SHOTS.length - 1];
      const lt = t - sh.t0, dur = sh.t1 - sh.t0, p = ease(clamp(lt / dur));
      const [z0, z1, x0, x1, y0, y1] = sh.cam;
      const z = lerp(z0, z1, p), cx = lerp(x0, x1, p), cy = lerp(y0, y1, p);
      const a = shakeAt(t);
      ctx.save();
      ctx.translate(W / 2 + cx + U.noise1(t * 40, 3) * a, H / 2 + cy + U.noise1(t * 40, 4) * a);
      ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
      ctx.fillStyle = '#0a0510'; ctx.fillRect(-200, -200, W + 400, H + 400);
      sh.fn(ctx, t, lt);
      ctx.restore();
      const k = sunK(t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,170,80,${0.04 + 0.05 * k})`; ctx.fillRect(0, 0, W, H); ctx.restore();
      vignette(ctx);
      const cutD = t - sh.t0; if (cutD < 0.07 && sh.t0 > 0.1 && !sh.noHud) { ctx.fillStyle = `rgba(255,240,210,${0.35 * (1 - cutD / 0.07)})`; ctx.fillRect(0, 0, W, H); }
      if (t < 3.6) hookText(ctx, t);
      if (!sh.noHud) { hud(ctx, t, 'TIEFGARAGE'); drawSub(ctx, t); }
      if (t >= 61.0 && t < 62.0) { const d = t - 61.0; ctx.fillStyle = `rgba(255,30,40,${0.65 * (1 - d)})`; ctx.fillRect(0, 0, W, H); if (t > 61.6) { ctx.fillStyle = `rgba(0,0,0,${clamp((t - 61.6) / 0.4)})`; ctx.fillRect(0, 0, W, H); } }
    },
    post: { vignette: 0.15, grain: 0.05 },
    fadeOut: 0.4,
  });
})();
