// DIE DURCHSAGE – TEIL 4. Flache 2D-Figuren, dicke Konturen, große Nahaufnahmen, Sonnenaufgang.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp } = U;
  const W = G.W, H = G.H, VO = S.VO, SAFE = S.SAFE;
  const TAU = Math.PI * 2;
  const OL = '#0a0510';
  const ease = (x) => x * x * (3 - 2 * x);
  const lerp = (a, b, k) => a + (b - a) * k;
  const hx = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  const mixc = (a, b, k) => { const A = hx(a), B = hx(b); return `rgb(${Math.round(lerp(A[0], B[0], k))},${Math.round(lerp(A[1], B[1], k))},${Math.round(lerp(A[2], B[2], k))})`; };
  const rnd = (seed) => U.mulberry32(seed);
  const sunK = (t) => clamp(t / 60);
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

  // ---------- Ganzkörperfiguren (Füße bei x,y) ----------
  function bodyOf(ctx, kind, x, y, s, o = {}) {
    const flip = o.flip ? -1 : 1, w = o.w || 0, sw = Math.sin(w);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
    const jacket = kind === 'ben' ? '#2f6fd0' : kind === 'anna' ? '#8a5230' : '#556048';
    const pants = kind === 'ben' ? '#1d1d3a' : kind === 'anna' ? '#3a2a24' : '#2a2d33';
    const lean = (o.lean || 0);
    const lf = [[-26, -200], [-26 + sw * 38, 0]], lb = [[26, -200], [26 - sw * 38, 0]];
    limb(ctx, lf[0], lf[1], 40, pants); limb(ctx, lb[0], lb[1], 40, pants);
    ell(ctx, lf[1][0] + 10, 0, 34, 14, '#120a14', 8); ell(ctx, lb[1][0] + 10, 0, 34, 14, '#120a14', 8);
    ctx.save(); ctx.translate(lean * 40, 0);
    const arm = o.arm || 'down';
    const ab = arm === 'point' ? [[46, -392], [74, -300], [60, -230]] : arm === 'hold' ? [[46, -392], [20, -330], [-12, -330]] : [[46, -392], [58 - sw * 18, -310], [54 - sw * 24, -240]];
    const skin = kind === 'zom' ? '#8aa070' : '#f4dfd3';
    limb(ctx, ab[0], ab[1], 34, jacket); limb(ctx, ab[1], ab[2], 30, jacket); ell(ctx, ab[2][0], ab[2][1], 18, 18, skin, 8);
    rr(ctx, -62, -440, 124, 250, 40, jacket, 12);
    line(ctx, [[0, -430], [0, -200]], kind === 'ben' ? '#1a4aa0' : '#5e3419', 8);
    const af = arm === 'point' ? [[-46, -392], [-110, -350], [-190, -352]] : arm === 'hold' ? [[-46, -392], [-70, -330], [-30, -300]] : arm === 'up' ? [[-46, -392], [-100, -450], [-96, -540]] : [[-46, -392], [-58 + sw * 18, -310], [-54 + sw * 24, -240]];
    limb(ctx, af[0], af[1], 34, jacket); limb(ctx, af[1], af[2], 30, jacket); ell(ctx, af[2][0], af[2][1], 18, 18, skin, 8);
    const hy = -520;
    if (kind === 'ben') benHead(ctx, 0, hy, 82, o); else if (kind === 'anna') annaHead(ctx, 0, hy, 80, o); else zomHead(ctx, 0, hy, 80, o);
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
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); skyGrad(ctx, t, x, y, w, h); citySil(ctx, x - 20, y + h * 0.85, w + 40, 33); const k = sunK(t); sunDisc(ctx, t, x + w * 0.5, y + h * (0.95 - 0.5 * k), w * 0.12); ctx.restore();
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

  // ---------- Szenen ----------
  const knocks = [0.25, 0.75, 1.25];
  const SC = {};
  SC.doorClose = (ctx, t, lt) => {
    wall(ctx, t); floor4(ctx, t, H * 0.84);
    let sh = 0; for (const k of knocks) { const d = lt - k; if (d >= 0 && d < 0.18) sh = Math.sin(d * 120) * 14 * (1 - d / 0.18); }
    redDoor(ctx, t, 120, 80, 760, 1480, sh);
    gapLight(ctx, t, 140, 1560, 720, 0.7);
    ell(ctx, 420, 1580, 70, 18, OL, 0); ell(ctx, 600, 1582, 70, 18, OL, 0);
    glow(ctx, 480, 440, 300, '255,200,90', 0.18 + 0.1 * Math.sin(lt * 6));
    bokeh(ctx, t, 5, 'rgba(255,90,80,A)', 14, 0.32);
  };
  SC.annaEyes = (ctx, t, lt) => {
    wall(ctx, t); bokeh(ctx, t, 9, 'rgba(255,170,60,A)', 12, 0.3);
    const fl = lt < 0.12 ? 0.3 : (Math.sin(lt * 40) > 0.6 ? 0.85 : 1);
    annaHead(ctx, 360, 1000, 520, { yellow: fl, wide: 0.7, look: [0.5, 0], braid: 1, cold: true });
    ctx.fillStyle = 'rgba(255,220,60,' + (0.07 + 0.05 * Math.sin(lt * 14)) + ')'; ctx.fillRect(0, 0, W, H);
  };
  SC.benClose = (ctx, t, lt) => {
    wall(ctx, t); bokeh(ctx, t, 21, 'rgba(255,120,90,A)', 12, 0.28);
    const m = mouthOf('v02', t);
    ctx.save(); ctx.translate(-80, 1700); rr(ctx, -50, -260, 330, 520, 70, '#8a5230', 14); ctx.restore();
    benHead(ctx, 700, 1000, 470, { wide: 0.9, look: [-1, 0.1], mouth: m, sweat: 1, sweatY: lt * 30, brow: -0.7 });
  };
  SC.roomWide = (ctx, t, lt) => {
    roomBG(ctx, t);
    bodyOf(ctx, 'ben', 330, 1500, 1.05, { w: 0, mouth: mouthOf('v02', t), wide: 0.8, look: [1, 0], sweat: 1, brow: -0.6 });
    bodyOf(ctx, 'anna', 600, 1500, 1.05, { yellow: 0.85, wide: 0.7, look: [-1, 0] });
    dust(ctx, t, 3, 0.7);
  };
  SC.radio = (ctx, t, lt) => {
    wall(ctx, t); window4(ctx, t, 470, 150, 520, 700); const k = sunK(t);
    beam(ctx, [490, 300], [900, 280], [760, 1500], [100, 1650], 0.2 + 0.3 * k);
    ctx.fillStyle = mixc('#2a1230', '#4a2230', k); ctx.fillRect(0, 1380, W, 600); ctx.fillStyle = OL; ctx.fillRect(0, 1376, W, 20);
    const jit = Math.sin(lt * 40) * 2;
    rr(ctx, 150, 920, 640, 460, 50, '#3b4a5a', 16); rr(ctx, 190, 960, 420, 380, 30, '#1c2630', 12);
    for (let i = 0; i < 9; i++) line(ctx, [[220, 1000 + i * 38], [580, 1000 + i * 38]], '#0e141a', 10);
    ell(ctx, 690, 1010, 50, 50, '#d34a3a', 10); ell(ctx, 690, 1150, 40, 40, '#c8c8d0', 10); rr(ctx, 650, 1230, 90, 36, 8, '#e8d84a', 8);
    line(ctx, [[760, 925], [900 + jit * 2, 450], [940 + jit, 330]], '#c8c8d0', 12);
    const sp = speaking('v03', t) ? env('v03', t) : 0;
    for (let i = 0; i < 4; i++) { const ph = ((t * 1.6 + i / 4) % 1); ctx.strokeStyle = `rgba(255,120,100,${(1 - ph) * 0.8})`; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(400, 1150, 220 + ph * 520 * (0.6 + sp), 0, TAU); ctx.stroke(); }
    bokeh(ctx, t, 31, 'rgba(255,100,80,A)', 10, 0.22);
  };
  SC.countdown = (ctx, t, lt) => {
    ctx.fillStyle = '#1b0610'; ctx.fillRect(0, 0, W, H);
    glow(ctx, W / 2, 900, 900, '255,40,60', 0.25 + 0.1 * Math.sin(lt * 5), false);
    rr(ctx, 70, 640, 940, 520, 50, '#0c0408', 18);
    ctx.fillStyle = '#ff2b3c'; ctx.font = font(300); ctx.textAlign = 'center'; ctx.shadowColor = '#ff2b3c'; ctx.shadowBlur = 40; ctx.fillText('07:00', W / 2, 960); ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffd21f'; ctx.font = font(86); ctx.fillText('TIEFGARAGE', W / 2, 1100);
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = font(60); ctx.fillText('LETZTE EVAKUIERUNG', W / 2, 560);
    rr(ctx, 120, 1220, 840, 40, 20, '#24101a', 8); rr(ctx, 124, 1224, 832 * (0.04 + 0.04 * lt), 32, 16, '#ff2b3c', 0);
    bokeh(ctx, t, 41, 'rgba(255,60,70,A)', 10, 0.25);
  };
  SC.twoShot = (ctx, t, lt) => {
    roomBG(ctx, t, { dx: 720 });
    bodyOf(ctx, 'ben', 300, 1520, 1.15, { mouth: mouthOf('v04', t), wide: 0.7, look: [1, 0.3], arm: 'point', brow: -0.5 });
    bodyOf(ctx, 'anna', 640, 1520, 1.15, { wide: 0.5, look: [-1, 0.4], cold: true });
    dust(ctx, t, 8, 0.6);
  };
  SC.hands = (ctx, t, lt) => {
    wall(ctx, t); bokeh(ctx, t, 17, 'rgba(255,150,90,A)', 12, 0.25);
    ctx.save(); ctx.translate(540, 980); ctx.rotate(-0.25);
    rr(ctx, -520, -170, 560, 340, 120, '#8a5230', 16);
    line(ctx, [[-60, -120], [-60, 120]], '#5e3419', 10);
    rr(ctx, -10, -120, 640, 240, 110, '#f4dfd3', 16);
    const sc = [[100, -60, 300, -20], [120, -5, 330, 30], [90, 50, 280, 85]];
    sc.forEach((s) => { line(ctx, [[s[0], s[1]], [s[2], s[3]]], '#a01828', 20); line(ctx, [[s[0], s[1]], [s[2], s[3]]], '#ff4a5a', 8); });
    const pu = 0.65 + 0.35 * Math.sin(lt * 5);
    for (let i = 0; i < 6; i++) { const y0 = -90 + i * 36; line(ctx, [[330, y0 + 40], [420, y0 + (i % 2 ? 24 : -4)], [520 + i * 12, y0 + 16], [610, y0 + 40]], `rgba(60,20,110,${pu})`, 10 - i * 0.8); }
    ctx.restore();
    ctx.save(); ctx.translate(180, 1170); ell(ctx, 0, 0, 120, 100, '#9a63d8', 16); for (let i = 0; i < 4; i++) ell(ctx, 80 + i * 6, -60 + i * 34, 70, 26, '#9a63d8', 12, -0.2); ctx.restore();
  };
  SC.annaCold = (ctx, t, lt) => {
    wall(ctx, t); bokeh(ctx, t, 47, 'rgba(255,170,110,A)', 10, 0.25);
    const j = Math.sin(lt * 60) * 3;
    const yel = lt > 2.4 ? clamp((lt - 2.4) * 2.5) * 0.7 : 0;
    annaHead(ctx, 330 + j, 1020, 480, { mouth: mouthOf('v05', t), wide: 0.5, look: [0.3, 0.3], cold: true, yellow: yel, tilt: -0.04, braid: 1 });
    ctx.save(); ctx.globalAlpha = 0.5 * (0.5 + 0.5 * Math.sin(lt * 3)); ell(ctx, 580, 1420, 120, 60, '#eaf4ff', 0); ell(ctx, 700, 1390, 80, 40, '#eaf4ff', 0); ctx.restore();
  };
  SC.benThink = (ctx, t, lt) => {
    wall(ctx, t); bokeh(ctx, t, 53, 'rgba(255,100,90,A)', 12, 0.28);
    ctx.save(); ell(ctx, 130, 1280, 150, 200, '#8a5230', 14); ctx.restore();
    benHead(ctx, 650, 1020, 480, { wide: 0.95, look: [-0.8, 0.2], mouth: 0, sweat: 1, sweatY: lt * 20, brow: -0.8 });
  };
  SC.doorOpen = (ctx, t, lt) => {
    const k = clamp(lt / 1.6);
    const g = ctx.createRadialGradient(W / 2, 860, 50, W / 2, 860, 1100); g.addColorStop(0, '#fff3c8'); g.addColorStop(0.5, '#ffc070'); g.addColorStop(1, '#a8403c'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = OL; ctx.fillRect(0, 0, 130, H); ctx.fillRect(W - 130, 0, 130, H); ctx.fillRect(0, 0, W, 200);
    ctx.save(); ctx.translate(130, 200); ctx.transform(Math.max(0.12, 1 - k * 0.85), 0, 0, 1, 0, 0); rr(ctx, 0, 0, 820, H - 200, 4, '#c8283c', 16); ctx.restore();
    bodyOf(ctx, 'ben', 380, 1900, 1.55, { w: 0, lean: 0.1 }); bodyOf(ctx, 'anna', 760, 1900, 1.55, { w: 0, lean: 0.1 });
    dust(ctx, t, 12, 0.8);
  };
  SC.hall = (ctx, t, lt) => {
    const k = sunK(t); wall(ctx, t);
    poly(ctx, [[0, 1100], [W, 1100], [W, H], [0, H]], mixc('#1a0b22', '#3a1e26', k), 0);
    poly(ctx, [[0, 0], [380, 520], [380, 1000], [0, 1250]], mixc('#2a1034', '#5a3040', k), 12);
    poly(ctx, [[W, 0], [W - 380, 520], [W - 380, 1000], [W, 1250]], mixc('#2a1034', '#5a3040', k), 12);
    ctx.save(); ctx.beginPath(); ctx.rect(380, 520, 320, 480); ctx.clip(); skyGrad(ctx, t, 380, 520, 320, 480); sunDisc(ctx, t, 540, 820, 70); ctx.restore(); ctx.lineWidth = 14; ctx.strokeStyle = OL; ctx.strokeRect(380, 520, 320, 480);
    beam(ctx, [400, 560], [680, 560], [900, 1900], [160, 1900], 0.3 + 0.2 * k);
    for (const dx of [60, 190]) rr(ctx, dx, 380 + dx * 0.4, 130, 360, 6, '#8a2234', 8);
    const zs = [[470, 1040, 0.4], [620, 1030, 0.38], [330, 1250, 0.7], [760, 1270, 0.78]];
    zs.forEach((z, i) => zombieStill(ctx, z[0], z[1], z[2], { sil: z[2] < 0.5, tilt: 0.1 + (i % 2) * 0.1, glow: true, flip: i % 2 }));
    dust(ctx, t, 21, 0.6); bokeh(ctx, t, 61, 'rgba(255,170,80,A)', 8, 0.2);
  };
  SC.stairWindow = (ctx, t, lt) => {
    const k = sunK(t); wall(ctx, t);
    ctx.save(); ctx.beginPath(); ctx.rect(70, 190, 940, 1100); ctx.clip();
    skyGrad(ctx, t, 70, 190, 940, 1100); citySil(ctx, 60, 1000, 960, 91, '#1c0e26'); citySil(ctx, 0, 1150, 1100, 92, '#12081c');
    sunDisc(ctx, t, 560, 960 - 220 * clamp(lt / 4), 110);
    const r = rnd(5); for (let i = 0; i < 12; i++) zombieStill(ctx, 120 + i * 74 + r() * 30, 1260 + r() * 20, 0.17, { sil: true, tilt: 0.1 });
    for (let i = 0; i < 4; i++) rr(ctx, 120 + i * 230, 1240, 150, 50, 14, '#0e0714', 0);
    if (t > 31.5) { const al = Math.sin(t * 14) > 0; ctx.fillStyle = al ? 'rgba(255,60,50,0.85)' : 'rgba(255,170,60,0.85)'; ctx.fillRect(500, 1236, 30, 14); glow(ctx, 515, 1244, 160, al ? '255,60,50' : '255,170,60', 0.6); }
    ctx.restore();
    ctx.lineWidth = 20; ctx.strokeStyle = OL; ctx.strokeRect(70, 190, 940, 1100); line(ctx, [[540, 190], [540, 1290]], OL, 16); line(ctx, [[70, 740], [1010, 740]], OL, 16);
    beam(ctx, [120, 300], [700, 260], [980, 1700], [200, 1900], 0.18 + 0.25 * k);
    bodyOf(ctx, 'ben', 250, 1950, 1.5, { w: 0, wide: 0.7, look: [0.6, -0.2], brow: -0.4 });
    bodyOf(ctx, 'anna', 560, 1950, 1.5, { w: 0, look: [0.7, -0.2], yellow: 0.3, wide: 0.5 });
    dust(ctx, t, 14, 0.6);
  };
  function stairsBG(ctx, t, o = {}) {
    const k = sunK(t); wall(ctx, t);
    for (let i = 0; i < 9; i++) { const y = 700 + i * 160, x0 = 1000 - i * 140; poly(ctx, [[x0, y], [x0 + 520, y], [x0 + 520, y + 160], [x0, y + 160]], mixc('#2a1634', '#5a3444', k * (1 - i * 0.05)), 12); poly(ctx, [[x0, y], [x0 + 520, y], [x0 + 560, y - 30], [x0 + 40, y - 30]], mixc('#4a2a52', '#8a5a58', k), 10); }
    line(ctx, [[0, 560], [1080, 1500]], OL, 24); line(ctx, [[0, 640], [1080, 1580]], '#8a3a40', 14);
    window4(ctx, t, 90, 120, 360, 460, false);
    beam(ctx, [100, 300], [440, 260], [900, 1500], [380, 1700], 0.15 + 0.2 * k);
    if (o.red) { const al = Math.sin(t * 14) > 0; ctx.fillStyle = al ? 'rgba(255,50,40,0.18)' : 'rgba(255,170,60,0.12)'; ctx.fillRect(0, 0, W, H); }
  }
  SC.stairsDown = (ctx, t, lt) => {
    stairsBG(ctx, t, { red: t > 31.9 });
    const w = lt * 5;
    bodyOf(ctx, 'ben', 330 + lt * 20, 1250 + lt * 30, 0.95, { w, flip: true, lean: -0.1, wide: 0.7, look: [-1, 0.4], brow: -0.5 });
    bodyOf(ctx, 'anna', 640 + lt * 20, 1420 + lt * 30, 1.0, { w: w + 1.3, flip: true, lean: -0.1, look: [-1, 0.4], yellow: 0.3 });
    bokeh(ctx, t, 71, 'rgba(255,90,60,A)', 8, 0.2);
  };
  SC.below = (ctx, t, lt) => {
    const g = ctx.createRadialGradient(540, 1100, 60, 540, 1100, 1100); g.addColorStop(0, '#5a2a30'); g.addColorStop(1, '#0b0510'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) { const y = 400 + i * 220, x0 = 600 - i * 80; poly(ctx, [[x0, y], [x0 + 400, y], [x0 + 400, y + 200], [x0, y + 200]], '#1a0c22', 10); }
    zombieStill(ctx, 520, 1280, 1.5, { sil: true, tilt: 0.2, glow: true });
    for (let i = 0; i < 3; i++) { const ph = ((t * 2 + i / 3) % 1); ctx.strokeStyle = `rgba(155,120,255,${(1 - ph) * 0.7})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(520, 560, 40 + ph * 260, -2.6, -0.5); ctx.stroke(); }
    bokeh(ctx, t, 81, 'rgba(255,60,60,A)', 8, 0.18);
  };
  SC.annaScared = (ctx, t, lt) => {
    wall(ctx, t); bokeh(ctx, t, 91, 'rgba(255,100,90,A)', 12, 0.28);
    ctx.save(); ctx.globalAlpha = 0.9; ell(ctx, 80, 1500, 200, 320, '#2f6fd0', 14); ctx.restore();
    annaHead(ctx, 700, 1020, 470, { mouth: mouthOf('v10', t), wide: 1, look: [Math.sin(lt * 3.3) * 0.9, 0.2], cold: true, tilt: 0.05, braid: -0.6 });
  };
  SC.shh = (ctx, t, lt) => {
    wall(ctx, t); bokeh(ctx, t, 99, 'rgba(255,170,90,A)', 12, 0.28);
    benHead(ctx, 520, 940, 470, { wide: 0.8, look: [0.5, 0.2], mouth: mouthOf('v11', t) * 0.7, brow: -0.5, sweat: 1, sweatY: lt * 15 });
    ctx.save(); ctx.translate(520, 1140); rr(ctx, -42, -470, 84, 480, 40, '#9a63d8', 16); ell(ctx, 0, -470, 56, 40, '#9a63d8', 14); ctx.restore();
  };
  SC.garageDoor = (ctx, t, lt) => {
    const k = clamp(lt / 1.6);
    ctx.fillStyle = '#10080c'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); ctx.rect(150, 200, 780, 1500); ctx.clip();
    const g = ctx.createLinearGradient(0, 200, 0, 1700); g.addColorStop(0, '#ffe9b0'); g.addColorStop(1, '#ff9a4a'); ctx.fillStyle = g; ctx.fillRect(150, 200, 780, 1500);
    glow(ctx, 540, 900, 900, '255,255,220', 0.6);
    ctx.restore();
    rr(ctx, 150 - k * 780, 200, 780, 1500, 0, '#4a4f58', 16); for (let i = 1; i < 6; i++) line(ctx, [[150 - k * 780, 200 + i * 250], [930 - k * 780, 200 + i * 250]], '#2a2d33', 10);
    ctx.lineWidth = 22; ctx.strokeStyle = OL; ctx.strokeRect(150, 200, 780, 1500);
    bodyOf(ctx, 'ben', 330, 1950, 1.2, { lean: 0.05 }); bodyOf(ctx, 'anna', 720, 1950, 1.2, { lean: 0.05 });
    dust(ctx, t, 15, 0.9);
  };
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
  SC.garageWide = (ctx, t, lt) => { garageBG(ctx, t); bodyOf(ctx, 'ben', 260, 1880, 1.0, { wide: 0.7, look: [1, 0], brow: -0.5 }); bodyOf(ctx, 'anna', 460, 1890, 1.0, { look: [1, 0], yellow: 0.5 }); };
  SC.annaListen = (ctx, t, lt) => {
    garageBG(ctx, t);
    ctx.fillStyle = 'rgba(20,6,16,0.55)'; ctx.fillRect(0, 0, W, H);
    annaHead(ctx, 380, 1030, 500, { mouth: mouthOf('v12', t), wide: 0.6, look: [0.8, -0.1], yellow: clamp(lt / 3.4) * 0.9, tilt: 0.06, braid: 1 });
    ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 3; i++) { const ph = ((t * 1.5 + i / 3) % 1); ctx.strokeStyle = `rgba(255,220,60,${(1 - ph) * 0.8})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(900, 700, 40 + ph * 220, 0, TAU); ctx.stroke(); } ctx.restore();
  };
  SC.truck = (ctx, t, lt) => {
    garageBG(ctx, t, { zombies: false });
    const r = rnd(8); for (let i = 0; i < 6; i++) zombieStill(ctx, 80 + i * 170 + r() * 30, 1230, 0.36, { sil: true, glow: true, tilt: 0.1 });
    ctx.save(); ctx.translate(200, 900); rr(ctx, 0, 0, 760, 420, 30, '#5a6a4a', 16); rr(ctx, 560, 120, 250, 300, 30, '#4a5a3a', 16); rr(ctx, 600, 160, 180, 110, 20, '#cfe8ff', 10); ell(ctx, 160, 430, 78, 78, '#111', 12); ell(ctx, 620, 430, 78, 78, '#111', 12);
    const bl = Math.sin(t * 12) > 0; rr(ctx, 790, 330, 36, 52, 8, bl ? '#fff6c8' : '#cfa84a', 8); glow(ctx, 810, 350, 260, '255,235,160', bl ? 0.7 : 0.25);
    ctx.fillStyle = '#e8e8e8'; ctx.font = font(70); ctx.textAlign = 'center'; ctx.fillText('EVAKUIERUNG', 300, 250); ctx.restore();
    bodyOf(ctx, 'zom', 140, 1650, 1.0, { arm: 'point' });
    rr(ctx, 560, 1460, 440, 150, 28, '#0c0408', 14); ctx.fillStyle = '#ff2b3c'; ctx.font = font(120); ctx.textAlign = 'center'; ctx.fillText('06:58', 780, 1580);
  };
  SC.benFear = (ctx, t, lt) => {
    wall(ctx, t); ctx.fillStyle = 'rgba(255,215,40,0.12)'; ctx.fillRect(0, 0, W, H); bokeh(ctx, t, 121, 'rgba(255,200,60,A)', 12, 0.3);
    benHead(ctx, 600, 1000, 480, { wide: 1, look: [-0.9, 0], mouth: mouthOf('v14', t), brow: -0.9, sweat: 1, sweatY: lt * 14 });
    glow(ctx, 0, 1000, 900, '255,220,40', 0.3);
  };
  SC.annaFinal = (ctx, t, lt) => {
    ctx.fillStyle = '#0d0610'; ctx.fillRect(0, 0, W, H); bokeh(ctx, t, 131, 'rgba(255,200,40,A)', 10, 0.25);
    const k = clamp(lt / 0.3);
    annaHead(ctx, 330 - (1 - k) * 80, 1000, 560 + k * 40, { mouth: mouthOf('v15', t), wide: 0.8, look: [0.6, 0], yellow: 1, tilt: -0.03, braid: 1 });
    ctx.fillStyle = 'rgba(255,220,60,' + (0.06 + 0.05 * Math.sin(lt * 18)) + ')'; ctx.fillRect(0, 0, W, H);
  };
  SC.annaWalks = (ctx, t, lt) => {
    garageBG(ctx, t, { zombies: false });
    for (let i = 0; i < 7; i++) zombieStill(ctx, 120 + i * 140, 1210 + (i % 2) * 18, 0.5, { sil: true, glow: true, tilt: 0.12, flip: i % 2 });
    bodyOf(ctx, 'anna', 560 + lt * 20, 1700 - lt * 40, 1.0 - lt * 0.05, { w: lt * 4.5, yellow: 1, lean: 0.12 });
    ctx.save(); ctx.translate(-40 + Math.sin(lt * 5) * 10, 1500); limb(ctx, [0, 0], [330, -30], 90, '#2f6fd0'); ell(ctx, 360, -30, 60, 56, '#9a63d8', 14); ctx.restore();
  };
  SC.endCard = (ctx, t, lt) => {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a0a1c'); g.addColorStop(1, '#0b0408'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    bokeh(ctx, t, 141, 'rgba(255,90,80,A)', 14, 0.3);
    const pop = (d) => { const k = clamp((lt - d) / 0.25); return { a: k, s: 1 + (1 - k) * 0.25 }; };
    const T = (txt, y, size, col, d) => { const p = pop(d); ctx.save(); ctx.globalAlpha = p.a; ctx.translate(W / 2, y); ctx.scale(p.s, p.s); ctx.textAlign = 'center'; ctx.font = font(size); ctx.lineWidth = size * 0.12; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = col; ctx.fillText(txt, 0, 0); ctx.restore(); };
    T('DIE DURCHSAGE', 560, 140, '#ffffff', 0.1); T('TEIL 4', 700, 120, '#ffd21f', 0.4);
    T('WAS MACHT BEN?', 920, 112, '#ffffff', 0.9);
    const box = (txt, y, col, d) => { const p = pop(d); ctx.save(); ctx.globalAlpha = p.a; rr(ctx, 110, y - 100, 860, 150, 36, col, 14); ctx.fillStyle = '#fff'; ctx.font = font(78); ctx.textAlign = 'center'; ctx.lineWidth = 10; ctx.strokeStyle = OL; ctx.strokeText(txt, W / 2, y + 2); ctx.fillText(txt, W / 2, y + 2); ctx.restore(); };
    box('A: ANNA AUFHALTEN', 1130, '#b02a3e', 1.6); box('B: ZUM TRUCK RENNEN', 1330, '#2f6fd0', 2.2);
    if (lt > 5.5) { const k = clamp((lt - 5.5) / 0.3); ctx.save(); ctx.globalAlpha = k; SC.annaEyes(ctx, t, lt - 5.5); ctx.restore(); }
  };

  // ---------- Schnitt ----------
  const SHOTS = [
    { t0: 0, t1: 1.6, fn: SC.doorClose, cam: [1.0, 1.14, 0, -30, 0, -40], loc: 'WOHNUNG 4B' },
    { t0: 1.6, t1: 3.4, fn: SC.annaEyes, cam: [1.0, 1.18, 0, 20, 0, 10], loc: 'WOHNUNG 4B' },
    { t0: 3.4, t1: 5.6, fn: SC.benClose, cam: [1.0, 1.12, -30, 20, 0, 0], loc: 'WOHNUNG 4B' },
    { t0: 5.6, t1: 7.4, fn: SC.roomWide, cam: [1.0, 1.1, 0, 0, 0, -30], loc: 'WOHNUNG 4B' },
    { t0: 7.4, t1: 9.8, fn: SC.radio, cam: [1.0, 1.15, 40, -30, 0, 30], loc: 'WOHNUNG 4B' },
    { t0: 9.8, t1: 12.2, fn: SC.countdown, cam: [1.0, 1.18, 0, 0, 0, 0], loc: 'WOHNUNG 4B' },
    { t0: 12.2, t1: 14.2, fn: SC.twoShot, cam: [1.0, 1.15, 0, -60, 0, -20], loc: 'WOHNUNG 4B' },
    { t0: 14.2, t1: 15.9, fn: SC.hands, cam: [1.0, 1.2, 0, -40, 0, 0], loc: 'WOHNUNG 4B' },
    { t0: 15.9, t1: 19.5, fn: SC.annaCold, cam: [1.0, 1.16, 0, 30, 0, -10], loc: 'WOHNUNG 4B' },
    { t0: 19.5, t1: 23.4, fn: SC.benThink, cam: [1.0, 1.2, 0, -30, 0, 0], loc: 'WOHNUNG 4B' },
    { t0: 23.4, t1: 25.6, fn: SC.doorOpen, cam: [1.0, 1.2, 0, 0, 0, 0], loc: 'FLUR 4. STOCK' },
    { t0: 25.6, t1: 28.0, fn: SC.hall, cam: [1.0, 1.22, 0, 0, 0, 20], loc: 'FLUR 4. STOCK' },
    { t0: 28.0, t1: 31.9, fn: SC.stairWindow, cam: [1.0, 1.12, 0, -20, 0, -20], loc: 'TREPPENHAUS' },
    { t0: 31.9, t1: 34.6, fn: SC.stairsDown, cam: [1.05, 1.0, 0, 0, 0, 0], loc: 'TREPPENHAUS' },
    { t0: 34.6, t1: 36.5, fn: SC.below, cam: [1.0, 1.2, 0, 0, 0, -40], loc: 'TREPPENHAUS' },
    { t0: 36.5, t1: 39.9, fn: SC.annaScared, cam: [1.0, 1.15, 0, 20, 0, 0], loc: 'TREPPENHAUS' },
    { t0: 39.9, t1: 42.8, fn: SC.shh, cam: [1.0, 1.14, 0, 0, 0, 10], loc: 'TREPPENHAUS' },
    { t0: 42.8, t1: 45.0, fn: SC.garageDoor, cam: [1.0, 1.1, 0, 0, 0, 0], loc: 'TIEFGARAGE' },
    { t0: 45.0, t1: 46.4, fn: SC.garageWide, cam: [1.0, 1.1, 0, -30, 0, 0], loc: 'TIEFGARAGE' },
    { t0: 46.4, t1: 50.5, fn: SC.annaListen, cam: [1.0, 1.15, 0, 20, 0, 0], loc: 'TIEFGARAGE' },
    { t0: 50.5, t1: 54.0, fn: SC.truck, cam: [1.0, 1.15, 40, -20, 0, 0], loc: 'TIEFGARAGE' },
    { t0: 54.0, t1: 56.5, fn: SC.benFear, cam: [1.0, 1.16, 0, 0, 0, 0], loc: 'TIEFGARAGE' },
    { t0: 56.5, t1: 59.4, fn: SC.annaFinal, cam: [1.0, 1.2, 0, 30, 0, 0], loc: 'TIEFGARAGE' },
    { t0: 59.4, t1: 62.0, fn: SC.annaWalks, cam: [1.0, 1.1, 0, 0, 0, 0], loc: 'TIEFGARAGE' },
    { t0: 62.0, t1: 68.3, fn: SC.endCard, cam: [1, 1, 0, 0, 0, 0], loc: null, noHud: true },
  ];

  const SUBS = [
    [0.4, 3.2, 'BEN… MACH AUF. BITTE.', 'AUF', '#ff6a6a'],
    [3.5, 5.3, 'ANNA STEHT NEBEN MIR.', 'ANNA'], [5.3, 7.2, 'WER RUFT DA DRAUSSEN?', 'WER'],
    [7.6, 8.7, 'ACHTUNG.', 'ACHTUNG'], [8.7, 10.7, 'LETZTE EVAKUIERUNG UM 7 UHR.', 'UHR'], [10.7, 11.9, 'TIEFGARAGE.', 'TIEFGARAGE'], [11.9, 13.9, 'INFIZIERTE WERDEN NICHT MITGENOMMEN.', 'NICHT'],
    [14.2, 15.6, 'ZEIG MIR DEINE HAND.', 'HAND'],
    [15.9, 17.5, 'ES IST NUR KALT, BEN.', 'KALT'], [17.5, 19.2, 'NUR KALT.', 'KALT'],
    [19.7, 21.1, 'SIE LÜGT.', 'LÜGT'], [21.1, 23.2, 'ODER SIE WEISS ES SELBST NICHT.', 'NICHT'],
    [23.5, 25.5, 'WIR GEHEN JETZT. LEISE.', 'LEISE'], [25.6, 27.6, 'SIE HÖREN JEDES GERÄUSCH.', 'GERÄUSCH'],
    [28.1, 30.0, 'DER HIMMEL WIRD HELL.', 'HELL'], [30.0, 32.0, 'ABER DIE RUFER GEHEN NICHT WEG.', 'RUFER'],
    [34.7, 36.1, 'ANNA, HIER LANG!', 'HIER', '#ff6a6a'],
    [36.6, 38.3, 'DAS WAR DEINE STIMME.', 'STIMME'], [38.3, 39.9, 'DU HAST NICHTS GESAGT.', 'NICHTS'],
    [40.1, 41.4, 'NICHT ANTWORTEN.', 'ANTWORTEN'], [41.4, 42.8, 'NICHT RENNEN.', 'RENNEN'],
    [46.5, 48.4, 'BEN… ICH HÖRE SIE.', 'HÖRE'], [48.4, 50.4, 'SIE RUFEN MEINEN NAMEN.', 'NAMEN'],
    [50.7, 52.2, 'LETZTER AUFRUF.', 'AUFRUF'], [52.2, 53.9, 'INFIZIERTE BLEIBEN ZURÜCK.', 'ZURÜCK'],
    [54.1, 56.2, 'ANNA? DEINE AUGEN.', 'AUGEN'],
    [56.7, 58.2, 'ICH BLEIBE NICHT ZURÜCK.', 'ZURÜCK'], [58.2, 59.3, 'ODER?', 'ODER'],
    [59.6, 61.0, 'ANNA, NICHT!', 'NICHT'],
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
    const items = [[0.0, 1.6, 'DRAUSSEN RUFT', 'ANNA.'], [1.6, 3.4, 'ANNA STEHT', 'NEBEN MIR.']];
    const it = items.find((x) => t >= x[0] && t < x[1]); if (!it) return;
    const lt = t - it[0], k = ease(clamp(lt / 0.14)), shake = Math.sin(t * 90) * (lt < 0.2 ? 6 : 0);
    ctx.save(); ctx.translate(W / 2 + shake, 560); const sc = 1 + (1 - k) * 0.4; ctx.scale(sc, sc); ctx.textAlign = 'center'; ctx.font = font(118);
    ctx.lineWidth = 26; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.strokeText(it[2], 0, 0); ctx.fillStyle = '#fff'; ctx.fillText(it[2], 0, 0);
    ctx.font = font(170); ctx.strokeText(it[3], 0, 170); ctx.fillStyle = '#ffd21f'; ctx.fillText(it[3], 0, 170);
    ctx.restore();
  }
  function hud(ctx, t, loc) {
    const mins = 31 + (t / 60) * 29; const mm = Math.floor(mins); const full = mm >= 60; const hh = full ? '07' : '06', m2 = String(full ? 0 : mm).padStart(2, '0');
    const x = SAFE.x + 24, y = SAFE.y + 76;
    ctx.save(); ctx.textAlign = 'left'; ctx.font = font(84); ctx.lineWidth = 18; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.strokeText(`${hh}:${m2}`, x, y); ctx.fillStyle = mm >= 58 ? '#ff4b4b' : '#fff'; ctx.fillText(`${hh}:${m2}`, x, y);
    ctx.font = font(40); ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.strokeText(loc, x, y + 54); ctx.fillStyle = '#f2d0d0'; ctx.fillText(loc, x, y + 54);
    const bl = Math.floor(t * 2) % 2; ctx.fillStyle = bl ? '#ff2b3c' : '#7a1a22'; ctx.beginPath(); ctx.arc(x + ctx.measureText(loc).width + 28, y + 40, 10, 0, TAU); ctx.fill();
    ctx.restore();
  }
  const HITS = [0.25, 0.75, 1.25, 1.6, 7.6, 14.2, 23.4, 31.9, 34.6, 43.2, 50.6, 59.5, 61.0];
  function shakeAt(t) { let a = 0; for (const h of HITS) { const d = t - h; if (d >= 0 && d < 0.35) a = Math.max(a, 16 * Math.exp(-d * 11)); } return a; }
  function vignette(ctx) { const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.72); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(8,2,12,0.82)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }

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
      const k = sunK(t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,140,60,${0.03 + 0.07 * k})`; ctx.fillRect(0, 0, W, H); ctx.restore();
      vignette(ctx);
      const cutD = t - sh.t0; if (cutD < 0.07 && sh.t0 > 0.1 && !sh.noHud) { ctx.fillStyle = `rgba(255,240,210,${0.35 * (1 - cutD / 0.07)})`; ctx.fillRect(0, 0, W, H); }
      if (t < 3.4) hookText(ctx, t);
      if (!sh.noHud) { hud(ctx, t, sh.loc); drawSub(ctx, t); }
      if (t >= 61.0 && t < 62.0) { const d = t - 61.0; ctx.fillStyle = `rgba(255,30,40,${0.65 * (1 - d)})`; ctx.fillRect(0, 0, W, H); if (t > 61.6) { ctx.fillStyle = `rgba(0,0,0,${clamp((t - 61.6) / 0.4)})`; ctx.fillRect(0, 0, W, H); } }
    },
    post: { vignette: 0.15, grain: 0.05 },
    fadeOut: 0.4,
  });
})();
