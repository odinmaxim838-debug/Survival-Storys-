// FIGURES — prozedural gezeichnete 2D-Figuren (Ben in 2 Varianten, Zombies mit Wunden).
// Reine Funktion von (opt, t). Ansichten: 'side' (blickt nach rechts, flip spiegelt) und 'front'.
(function () {
  const TAU = Math.PI * 2;
  const OL = '#1d1420'; // Umrissfarbe
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const rnd = (s) => { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const mix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const r = ((pa >> 16) & 255) * (1 - k) + ((pb >> 16) & 255) * k, g = ((pa >> 8) & 255) * (1 - k) + ((pb >> 8) & 255) * k, bl = (pa & 255) * (1 - k) + (pb & 255) * k; return '#' + [r, g, bl].map((v) => Math.round(v).toString(16).padStart(2, '0')).join(''); };

  // ---------- Posen ----------
  // Winkel: 0 = nach unten, + = nach vorn (Blickrichtung). Beine: h = Hüfte (0 = gerade runter), k = Knie (Beugung nach hinten, >=0)
  function poseOf(name, t, o) {
    const p = { lean: 0, head: 0, bob: 0, aF: [0.1, 0.2], aB: [-0.1, 0.2], lF: [0, 0], lB: [0, 0], crouch: 0, step: 0 };
    const ph = t * (o.speed || 1.6) * TAU;
    if (name === 'idle') {
      const b = Math.sin(t * 2.2);
      p.bob = b * 3; p.lean = 0.02 + b * 0.012; p.head = -0.03 + b * 0.02;
      p.aF = [0.12 + b * 0.02, 0.25]; p.aB = [-0.08, 0.2]; p.lF = [0.06, 0.03]; p.lB = [-0.08, 0.03];
    } else if (name === 'walk') {
      const s = Math.sin(ph), c = Math.cos(ph);
      p.bob = -Math.abs(c) * 9; p.lean = 0.07; p.head = -0.05;
      p.lF = [s * 0.6, Math.max(0, -s) * 0.9]; p.lB = [-s * 0.6, Math.max(0, s) * 0.9];
      p.aF = [-s * 0.55, 0.3 + Math.max(0, s) * 0.3]; p.aB = [s * 0.55, 0.3 + Math.max(0, -s) * 0.3];
      p.step = s;
    } else if (name === 'run') {
      const s = Math.sin(ph), c = Math.cos(ph);
      p.bob = -Math.abs(c) * 16; p.lean = 0.28; p.head = -0.14;
      p.lF = [s * 0.95, 0.4 + Math.max(0, -s) * 1.3]; p.lB = [-s * 0.95, 0.4 + Math.max(0, s) * 1.3];
      p.aF = [-s * 0.95, 1.2]; p.aB = [s * 0.95, 1.2];
    } else if (name === 'push') { // schiebt Möbel vor die Tür
      const k = Math.sin(t * 7) * 0.5 + 0.5;
      p.lean = 0.42 + k * 0.05; p.head = -0.2; p.bob = k * 3; p.crouch = 8;
      p.aF = [1.45, 0.12]; p.aB = [1.4, 0.15]; p.lF = [0.7 + k * 0.05, 0.25]; p.lB = [-0.45, 0.35];
    } else if (name === 'scared') { // weicht zurück, Hände hoch
      const j = Math.sin(t * 17) * 0.02;
      p.lean = -0.16; p.head = 0.08; p.bob = j * 50; p.aF = [1.05, 1.1]; p.aB = [0.9, 1.15]; p.lF = [0.38, 0.32]; p.lB = [-0.12, 0.2];
    } else if (name === 'listen') { // lauscht an der Tür
      p.lean = 0.2; p.head = 0.22; p.aF = [0.3, 0.9]; p.aB = [-0.15, 0.25]; p.lF = [0.12, 0.12]; p.lB = [-0.12, 0.1]; p.bob = Math.sin(t * 2) * 2;
    } else if (name === 'swing') { // Schlag mit Gegenstand
      const k = clamp(o.k == null ? 0.5 : o.k);
      const a = -1.8 + 4.0 * k;
      p.lean = 0.1 + 0.3 * Math.sin(k * Math.PI); p.head = -0.1; p.aF = [a, 0.15]; p.aB = [a - 0.1, 0.18]; p.lF = [0.45, 0.2]; p.lB = [-0.35, 0.3]; p.crouch = 6;
    } else if (name === 'zwalk') { // Zombie: schlurfen, Arme vor
      const s = Math.sin(ph), c = Math.cos(ph);
      p.bob = -Math.abs(c) * 6; p.lean = 0.22 + Math.sin(ph * 0.5) * 0.04; p.head = 0.28 + Math.sin(ph * 0.5 + 1) * 0.06;
      p.lF = [s * 0.42, Math.max(0, -s) * 0.5]; p.lB = [-s * 0.3, 0.12 + Math.max(0, s) * 0.5];
      p.aF = [1.38 + Math.sin(ph + 0.8) * 0.1, 0.18]; p.aB = [1.18 + Math.sin(ph) * 0.12, 0.3];
    } else if (name === 'zrush') { // Zombie: Sturmlauf
      const s = Math.sin(ph * 1.5), c = Math.cos(ph * 1.5);
      p.bob = -Math.abs(c) * 14; p.lean = 0.5; p.head = 0.35;
      p.lF = [s * 0.9, 0.3 + Math.max(0, -s) * 1.1]; p.lB = [-s * 0.9, 0.3 + Math.max(0, s) * 1.1];
      p.aF = [1.2 + s * 0.4, 0.25]; p.aB = [1.0 - s * 0.4, 0.3];
    } else if (name === 'zgrab') { // Zombie greift
      const k = Math.sin(t * 9) * 0.1;
      p.lean = 0.3; p.head = 0.3; p.aF = [1.55 + k, 0.05]; p.aB = [1.5 - k, 0.08]; p.lF = [0.3, 0.2]; p.lB = [-0.3, 0.3];
    }
    return p;
  }

  // ---------- Zeichen-Helfer ----------
  function limb(ctx, a, b, w, fill, outline) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = outline || OL; ctx.lineWidth = w + 9; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.strokeStyle = fill; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  }
  function shade(ctx, a, b, w, col) { // dunkles Band an der Unterseite eines Gliedes (Cel-Shading)
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    ctx.strokeStyle = col; ctx.lineWidth = w * 0.38; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(a[0] + nx * w * 0.3, a[1] + ny * w * 0.3); ctx.lineTo(b[0] + nx * w * 0.3, b[1] + ny * w * 0.3); ctx.stroke();
  }
  function blob(ctx, x, y, r, col, r2) { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, r, r2 || r, 0, 0, TAU); ctx.fill(); }
  function wound(ctx, x, y, s, R) {
    const r = R || Math.random;
    ctx.save(); ctx.translate(x, y); ctx.rotate(r() * 3);
    ctx.fillStyle = '#7a0f14'; ctx.beginPath();
    for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU, rr = s * (0.7 + r() * 0.5); ctx.lineTo(Math.cos(a) * rr * 1.3, Math.sin(a) * rr * 0.8); }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c4202a'; ctx.beginPath(); ctx.ellipse(-s * 0.1, -s * 0.1, s * 0.7, s * 0.4, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2a0508'; ctx.beginPath(); ctx.ellipse(s * 0.05, 0, s * 0.35, s * 0.2, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#7a0f14'; ctx.lineWidth = s * 0.28; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(s * 0.2, s * 0.5); ctx.lineTo(s * 0.28, s * 1.4 + r() * s); ctx.stroke();
    ctx.restore();
  }
  function slash(ctx, x, y, len, ang, wear, col) { // Kratzer in Kleidung: heller Riss + Blutfaden
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.lineCap = 'round';
    ctx.strokeStyle = col; ctx.lineWidth = 9 * wear + 3; ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.quadraticCurveTo(0, -len * 0.06, len / 2, 0); ctx.stroke();
    ctx.strokeStyle = '#22121a'; ctx.lineWidth = 4 * wear + 1.5; ctx.beginPath(); ctx.moveTo(-len / 2 + 3, 0); ctx.quadraticCurveTo(0, -len * 0.06, len / 2 - 3, 0); ctx.stroke();
    ctx.strokeStyle = '#b3202b'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-len / 4, 1); ctx.lineTo(len / 5, 0); ctx.stroke();
    ctx.restore();
  }
  function tornEdge(ctx, x0, y0, x1, y1, n, amp, col, R) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x0, y0);
    for (let i = 0; i <= n; i++) { const u = i / n; const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u + (i % 2 ? amp : -amp * 0.2) * (0.6 + R() * 0.8); ctx.lineTo(x, y); }
    ctx.lineTo(x1, y1 - 2); ctx.lineTo(x0, y0 - 2); ctx.closePath(); ctx.fill();
  }

  // ---------- Paletten ----------
  const PAL = {
    ben: { top: '#3b6ea5', topD: '#2a4f7c', topL: '#8db8e6', pants: '#394058', pantsD: '#262c40', boot: '#3b2b26', skin: '#f1c7a0', skinD: '#d9a67c', head: '#f6f3ec', headD: '#dcd6c9', under: '#4b2f34', hair: '#47291f' },
  };
  function zPalette(seed) {
    const R = rnd(seed * 977 + 13);
    const tops = ['#7b3b3b', '#3f5f4a', '#6b5a2e', '#4a4f7a', '#8a8a8a', '#5a3f6b', '#2f6b73', '#9a6a3a'];
    const pants = ['#2d3144', '#4a3b2e', '#33403a', '#3a3a3f', '#503a4a'];
    const skins = ['#9aa58f', '#8c9a95', '#a6a98c', '#95a1a4', '#8f9b84'];
    const top = tops[Math.floor(R() * tops.length)], pa = pants[Math.floor(R() * pants.length)], sk = skins[Math.floor(R() * skins.length)];
    return { top, topD: mix(top, '#000000', 0.32), topL: mix(top, '#ffffff', 0.4), pants: pa, pantsD: mix(pa, '#000000', 0.35), boot: '#2a2220', skin: sk, skinD: mix(sk, '#000000', 0.28), hair: ['#2b2420', '#3b3a36', '#5a4a3a', '#1c1c20'][Math.floor(R() * 4)], under: '#3a2a2e', R };
  }

  // ---------- Gesichter ----------
  function faceBen(ctx, hx, hy, r, o, dir, tilt) {
    const V = o.variant || 'A';
    const exp = o.expr || 'calm';
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(tilt);
    if (V === 'A') { // runder, weißer Kopf (Referenz-Look, eigene Figur) + Mütze
      ctx.fillStyle = PAL.ben.head; ctx.strokeStyle = OL; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r - 3, 0, TAU); ctx.clip(); ctx.fillStyle = PAL.ben.headD; ctx.beginPath(); ctx.arc(-dir * r * 0.35, r * 0.18, r * 1.05, 0, TAU); ctx.arc(dir * r * 0.15, -r * 0.1, r * 1.12, 0, TAU, true); ctx.fill('evenodd'); ctx.restore();
      // Mütze
      ctx.fillStyle = '#6b727c'; ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.03, Math.PI * 1.04, Math.PI * 1.96); ctx.lineTo(r * 0.98, -r * 0.34); ctx.lineTo(-r * 0.98, -r * 0.34); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#4e545e'; ctx.fillRect(-r * 1.02, -r * 0.58, r * 2.04, r * 0.26); ctx.strokeRect(-r * 1.02, -r * 0.58, r * 2.04, r * 0.26);
      const ex = dir * r * 0.34, eyy = r * 0.02;
      const eyeOpen = exp === 'scared' ? 1.35 : exp === 'shout' ? 1.1 : 1;
      for (const sx of [ex - dir * r * 0.0 + (dir > 0 ? -r * 0.08 : r * 0.08), ex + dir * r * 0.34]) {
        ctx.fillStyle = '#18121a'; ctx.beginPath(); ctx.ellipse(sx, eyy, r * 0.09, r * 0.13 * eyeOpen, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sx + r * 0.025, eyy - r * 0.04 * eyeOpen, r * 0.03, 0, TAU); ctx.fill();
      }
      ctx.strokeStyle = '#18121a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      const mx = ex + dir * r * 0.16, my = r * 0.48;
      ctx.beginPath();
      if (exp === 'scared') { ctx.ellipse(mx, my, r * 0.1, r * 0.13, 0, 0, TAU); }
      else if (exp === 'shout') { ctx.ellipse(mx, my, r * 0.16, r * 0.19, 0, 0, TAU); ctx.fillStyle = '#3a0f18'; ctx.fill(); }
      else if (exp === 'grit') { ctx.moveTo(mx - r * 0.15, my); ctx.lineTo(mx + r * 0.15, my - r * 0.02); }
      else { ctx.arc(mx, my - r * 0.12, r * 0.17, 0.25 * Math.PI, 0.75 * Math.PI); }
      ctx.stroke();
      // Augenbrauen (Ausdruck)
      if (exp === 'scared' || exp === 'grit' || exp === 'shout') { ctx.lineWidth = 6; for (const sx of [ex - dir * r * 0.1, ex + dir * r * 0.34]) { ctx.beginPath(); const up = exp === 'scared' ? -1 : 1; ctx.moveTo(sx - r * 0.13, eyy - r * 0.27 - up * r * 0.0); ctx.lineTo(sx + r * 0.13, eyy - r * 0.27 + up * -r * 0.0 + (exp === 'scared' ? -r * 0.05 : r * 0.07)); ctx.stroke(); } }
      // Schmutz / Kratzer
      ctx.strokeStyle = '#c4202a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(dir * r * 0.5, r * 0.25); ctx.lineTo(dir * r * 0.8, r * 0.38); ctx.stroke();
      ctx.fillStyle = 'rgba(70,50,40,0.25)'; ctx.beginPath(); ctx.ellipse(-dir * r * 0.4, r * 0.5, r * 0.22, r * 0.12, 0.4, 0, TAU); ctx.fill();
    } else { // B: Cartoon-Gesicht mit Haut, Haaren, Mimik
      ctx.fillStyle = PAL.ben.skin; ctx.strokeStyle = OL; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r - 3, 0, TAU); ctx.clip(); ctx.fillStyle = PAL.ben.skinD; ctx.beginPath(); ctx.arc(-dir * r * 0.4, r * 0.2, r * 1.1, 0, TAU); ctx.arc(dir * r * 0.14, -r * 0.1, r * 1.12, 0, TAU, true); ctx.fill('evenodd'); ctx.restore();
      // Haare
      ctx.fillStyle = PAL.ben.hair;
      ctx.beginPath(); ctx.moveTo(-r * 1.02, r * 0.1);
      const hp = [[-1.05, -0.35], [-0.9, -0.82], [-0.5, -1.1], [-0.15, -1.0], [0.1, -1.18], [0.5, -1.02], [0.82, -0.8], [1.0, -0.4], [0.95, -0.12]];
      for (const [px, py] of hp) ctx.lineTo(px * r, py * r);
      ctx.lineTo(r * 0.5, -r * 0.42); ctx.lineTo(r * 0.1, -r * 0.5); ctx.lineTo(-r * 0.3, -r * 0.38); ctx.lineTo(-r * 0.75, -r * 0.2); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Ohr
      ctx.fillStyle = PAL.ben.skinD; ctx.beginPath(); ctx.ellipse(-dir * r * 0.55, r * 0.05, r * 0.12, r * 0.17, 0, 0, TAU); ctx.fill(); ctx.stroke();
      const eyes = [dir * r * 0.18, dir * r * 0.58];
      const wide = exp === 'scared' ? 1.3 : exp === 'grit' ? 0.7 : 1;
      for (const sx of eyes) {
        ctx.fillStyle = '#fff'; ctx.strokeStyle = OL; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(sx, r * 0.02, r * 0.14, r * 0.17 * wide, 0, 0, TAU); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#2a1a14'; ctx.beginPath(); ctx.arc(sx + dir * r * 0.05, r * 0.03, r * (exp === 'scared' ? 0.05 : 0.08), 0, TAU); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sx + dir * r * 0.075, r * -0.01, r * 0.025, 0, TAU); ctx.fill();
      }
      ctx.strokeStyle = PAL.ben.hair; ctx.lineWidth = 7; ctx.lineCap = 'round';
      for (const sx of eyes) { ctx.beginPath(); const a = exp === 'scared' ? -0.12 : exp === 'grit' ? 0.22 : 0.03; ctx.moveTo(sx - r * 0.16, -r * 0.24 - (dir * (sx - eyes[0]) > 0 ? 0 : 0) + a * r * (dir > 0 ? 1 : -1) * 0.0); ctx.lineTo(sx + r * 0.16, -r * 0.27 - a * r * 0.25); ctx.stroke(); }
      // Nase + Mund
      ctx.strokeStyle = OL; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(dir * r * 0.78, r * 0.12); ctx.quadraticCurveTo(dir * r * 0.98, r * 0.28, dir * r * 0.76, r * 0.34); ctx.stroke();
      ctx.beginPath(); const mx = dir * r * 0.5, my = r * 0.56;
      if (exp === 'scared') { ctx.ellipse(mx, my, r * 0.11, r * 0.16, 0, 0, TAU); ctx.fillStyle = '#3a0f18'; ctx.fill(); }
      else if (exp === 'shout') { ctx.ellipse(mx, my, r * 0.17, r * 0.22, 0, 0, TAU); ctx.fillStyle = '#3a0f18'; ctx.fill(); }
      else if (exp === 'grit') { ctx.moveTo(mx - r * 0.2, my); ctx.lineTo(mx + r * 0.2, my - r * 0.03); }
      else { ctx.moveTo(mx - r * 0.16, my); ctx.quadraticCurveTo(mx, my + r * 0.08, mx + r * 0.16, my - r * 0.02); }
      ctx.stroke();
      ctx.fillStyle = 'rgba(40,30,25,0.35)'; for (let i = 0; i < 16; i++) { const a = 0.4 + i * 0.22; ctx.fillRect(dir * r * 0.4 + Math.cos(a) * r * 0.32 - 2, r * 0.55 + Math.sin(a) * r * 0.24 - 2, 3, 3); }
      ctx.strokeStyle = '#c4202a'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(dir * r * 0.28, r * 0.34); ctx.lineTo(dir * r * 0.55, r * 0.46); ctx.stroke();
      ctx.fillStyle = '#c4202a'; ctx.beginPath(); ctx.arc(-dir * r * 0.15, -r * 0.55, 5, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function faceZombie(ctx, hx, hy, r, o, dir, tilt, P, t) {
    const R = P.R; const jaw = 0.6 + 0.4 * Math.sin(t * 5 + (o.seed || 0));
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(tilt);
    // Hals-Schatten / Unterkiefer (hängend)
    ctx.fillStyle = P.skinD; ctx.strokeStyle = OL; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.ellipse(dir * r * 0.18, r * (0.78 + jaw * 0.1), r * 0.62, r * (0.28 + jaw * 0.06), 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = P.skin; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r - 3, 0, TAU); ctx.clip(); ctx.fillStyle = P.skinD; ctx.beginPath(); ctx.arc(-dir * r * 0.4, r * 0.2, r * 1.1, 0, TAU); ctx.arc(dir * r * 0.14, -r * 0.1, r * 1.12, 0, TAU, true); ctx.fill('evenodd');
    // Adern / Flecken
    ctx.strokeStyle = 'rgba(60,40,70,0.45)'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); const x = -r * 0.5 + R() * r, y = -r * 0.6 + R() * r * 0.5; ctx.moveTo(x, y); ctx.lineTo(x + (R() - 0.5) * 30, y + 18 + R() * 20); ctx.stroke(); }
    ctx.restore();
    // Haarreste
    ctx.fillStyle = P.hair; ctx.beginPath(); ctx.moveTo(-r * 0.98, -r * 0.1); for (let i = 0; i < 7; i++) { const a = Math.PI + (i / 6) * Math.PI * 0.95; ctx.lineTo(Math.cos(a) * r * (1.05 + (i % 2) * 0.12), Math.sin(a) * r * (1.05 + (i % 2) * 0.12)); } ctx.lineTo(r * 0.3, -r * 0.55); ctx.lineTo(-r * 0.4, -r * 0.45); ctx.closePath(); ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.stroke();
    // Augen: schwarze Höhlen mit hellem Pupillenpunkt
    const eyes = [dir * r * 0.14, dir * r * 0.56];
    for (let i = 0; i < 2; i++) { const sx = eyes[i], sz = i ? 0.9 : 1.05;
      ctx.fillStyle = '#120a10'; ctx.beginPath(); ctx.ellipse(sx, r * 0.0, r * 0.17 * sz, r * 0.21 * sz, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#e8e48c'; ctx.beginPath(); ctx.arc(sx + dir * r * 0.04, r * 0.02, r * (0.055 + (i ? 0 : 0.02)), 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(232,228,140,0.28)'; ctx.beginPath(); ctx.arc(sx + dir * r * 0.04, r * 0.02, r * 0.13, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(eyes[0] - r * 0.2, -r * 0.3); ctx.lineTo(eyes[0] + r * 0.14, -r * 0.2); ctx.moveTo(eyes[1] - r * 0.12, -r * 0.2); ctx.lineTo(eyes[1] + r * 0.2, -r * 0.3); ctx.stroke();
    // Mund offen mit Blut
    const mx = dir * r * 0.4, my = r * 0.52, mw = r * 0.42, mh = r * (0.2 + jaw * 0.28);
    ctx.fillStyle = '#2a0a10'; ctx.strokeStyle = OL; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(mx, my + mh * 0.2, mw, mh, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8e2cf'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(mx - mw * 0.7 + i * mw * 0.45, my - mh * 0.65); ctx.lineTo(mx - mw * 0.55 + i * mw * 0.45, my - mh * 0.65); ctx.lineTo(mx - mw * 0.62 + i * mw * 0.45, my - mh * 0.15 + (i % 2) * 4); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#b3202b'; ctx.beginPath(); ctx.ellipse(mx, my + mh * 0.95, mw * 0.9, mh * 0.45, 0, 0, Math.PI); ctx.fill(); ctx.fillRect(mx - mw * 0.5, my + mh * 0.9, 6, 20 + jaw * 20); ctx.fillRect(mx + mw * 0.25, my + mh * 0.9, 5, 14 + (1 - jaw) * 26);
    // Kopfwunde
    if ((o.wounds || 0) > 0.3) wound(ctx, -dir * r * 0.15, -r * 0.55, r * 0.22, R);
    ctx.restore();
  }

  // ---------- Hauptzeichnung: Seitenansicht ----------
  function drawSide(ctx, o, t) {
    const zombie = o.kind === 'zom';
    const P = zombie ? zPalette(o.seed || 1) : { ...PAL.ben, R: rnd((o.seed || 7) * 31) };
    const wear = clamp(o.wear == null ? 0.3 : o.wear);
    const pose = poseOf(o.pose || 'idle', t, o);
    const dir = 1;
    const sc = o.scale || 1;
    const Wc = ctx.canvas.width, Hc = ctx.canvas.height;
    ctx.save();
    ctx.translate(Wc / 2, Hc - 36); ctx.scale(sc * (o.flip ? -1 : 1), sc); ctx.translate(0, 0);
    const legL = 196, thigh = 98, shin = 98, torsoH = 168, torsoW = zombie ? 106 : 118, r = zombie ? 78 : 84, armU = 84, armL = 84;
    const hip = [0, -legL + pose.crouch + pose.bob];
    const lean = pose.lean;
    const shoulder = [hip[0] + Math.sin(lean) * torsoH, hip[1] - Math.cos(lean) * torsoH];
    const neck = [shoulder[0] + Math.sin(lean + pose.head * 0.5) * 14, shoulder[1] - Math.cos(lean + pose.head * 0.5) * 14];
    const hd = [neck[0] + Math.sin(lean + pose.head) * (r * 0.78) + dir * 6, neck[1] - Math.cos(lean + pose.head) * (r * 0.78)];
    const ang = (a, len, from) => [from[0] + Math.sin(a) * len, from[1] + Math.cos(a) * len];
    const leg = (h, k, back) => { const kn = ang(h, thigh, hip); const ft = ang(h - k, shin, kn); return [kn, ft]; };
    const [knB, ftB] = leg(pose.lB[0], pose.lB[1]); const [knF, ftF] = leg(pose.lF[0], pose.lF[1]);
    // Fuß am Boden halten (nur leichte Korrektur)
    const arm = (a1, a2) => { const sh = [shoulder[0] - Math.sin(lean) * 4, shoulder[1] + Math.cos(lean) * 14]; const el = ang(a1, armU, sh); const hn = ang(a1 + a2, armL, el); return [sh, el, hn]; };
    const [sB, eB, hB] = arm(pose.aB[0], pose.aB[1]); const [sF, eF, hF] = arm(pose.aF[0], pose.aF[1]);

    const top = P.top, topD = P.topD, pants = P.pants, pantsD = P.pantsD;
    const drawLeg = (kn, ft, back) => {
      const pc = back ? pantsD : pants;
      limb(ctx, hip, kn, 50, pc); limb(ctx, kn, ft, 44, pc);
      shade(ctx, hip, kn, 50, 'rgba(0,0,0,0.22)'); shade(ctx, kn, ft, 44, 'rgba(0,0,0,0.22)');
      // Stiefel
      ctx.fillStyle = P.boot; ctx.strokeStyle = OL; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(ft[0] + 20, ft[1] + 3, 40, 21, 0.03, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.ellipse(ft[0] + 28, ft[1] - 4, 20, 6, 0, 0, TAU); ctx.fill();
      if (wear > 0.35) { ctx.fillStyle = 'rgba(40,28,20,0.35)'; ctx.beginPath(); ctx.ellipse(ft[0] + 8, ft[1] - 20, 22, 10, 0.2, 0, TAU); ctx.fill(); }
    };
    const drawArm = (s, e, h, back) => {
      const sl = back ? topD : top; const skin = P.skin;
      limb(ctx, s, e, 42, sl); limb(ctx, e, h, 36, zombie && (o.seed || 1) % 3 === 0 ? skin : sl);
      shade(ctx, s, e, 42, 'rgba(0,0,0,0.22)'); shade(ctx, e, h, 36, 'rgba(0,0,0,0.2)');
      if (!zombie || (o.seed || 1) % 3 !== 0) { // Ärmelsaum + Hand
        ctx.fillStyle = back ? mix(skin, '#000000', 0.2) : skin; ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(h[0], h[1], 19, 0, TAU); ctx.fill(); ctx.stroke();
      } else { ctx.fillStyle = skin; ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(h[0], h[1], 20, 0, TAU); ctx.fill(); ctx.stroke(); }
      if (zombie) { ctx.strokeStyle = OL; ctx.lineWidth = 4; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(h[0] + 12, h[1] + i * 7); ctx.lineTo(h[0] + 28, h[1] + i * 9); ctx.stroke(); } }
      // Kratzer auf dem Ärmel
      const R = P.R; const n = Math.round(wear * 3);
      for (let i = 0; i < n; i++) { const u = 0.25 + R() * 0.5; const x = s[0] + (e[0] - s[0]) * u, y = s[1] + (e[1] - s[1]) * u; slash(ctx, x, y, 36 + R() * 14, 0.9 + R() * 0.6, wear, P.topL); }
      if (wear > 0.55) tornEdge(ctx, e[0] - 14, e[1] + 4, e[0] + 14, e[1] + 4, 6, 8, mix(P.skin, '#7a4a4a', 0.1), P.R); // zerfetzter Ärmel
    };
    // Reihenfolge: hinterer Arm, hinteres Bein, Torso, vorderes Bein, Kopf, vorderer Arm
    drawArm(sB, eB, hB, true);
    drawLeg(knB, ftB, true);
    // Torso
    ctx.save();
    const tx = (hip[0] + shoulder[0]) / 2, ty = (hip[1] + shoulder[1]) / 2;
    ctx.translate(tx, ty); ctx.rotate(lean);
    const tw = torsoW, th = torsoH + 14;
    const rr = (x, y, w, h, rad) => { ctx.beginPath(); ctx.moveTo(x + rad, y); ctx.arcTo(x + w, y, x + w, y + h, rad); ctx.arcTo(x + w, y + h, x, y + h, rad); ctx.arcTo(x, y + h, x, y, rad); ctx.arcTo(x, y, x + w, y, rad); ctx.closePath(); };
    ctx.fillStyle = top; ctx.strokeStyle = OL; ctx.lineWidth = 8; rr(-tw / 2, -th / 2, tw, th, 44); ctx.fill(); ctx.stroke();
    ctx.save(); rr(-tw / 2 + 3, -th / 2 + 3, tw - 6, th - 6, 42); ctx.clip();
    ctx.fillStyle = topD; ctx.beginPath(); ctx.rect(-tw / 2, -th / 2, tw * 0.34, th); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.rect(tw * 0.1, -th / 2, tw * 0.1, th * 0.75); ctx.fill();
    // Reißverschluss/Naht
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(tw * 0.36, -th / 2 + 6); ctx.lineTo(tw * 0.36, th / 2); ctx.stroke();
    // Unterhemd-Riss + Kratzer
    const R = P.R; const nS = Math.round(1 + wear * 4);
    for (let i = 0; i < nS; i++) slash(ctx, -tw * 0.1 + R() * tw * 0.35, -th * 0.28 + R() * th * 0.5, 60 + R() * 30, 0.9 + R() * 0.7, wear, P.topL);
    if (wear > 0.4) { ctx.fillStyle = P.under; ctx.beginPath(); ctx.moveTo(-tw * 0.1, -th * 0.05); ctx.lineTo(tw * 0.22, th * 0.0); ctx.lineTo(tw * 0.18, th * 0.2); ctx.lineTo(-tw * 0.06, th * 0.16); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#b3202b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-tw * 0.04, th * 0.04); ctx.lineTo(tw * 0.16, th * 0.08); ctx.stroke(); }
    // Dreck
    ctx.fillStyle = 'rgba(40,28,24,' + (0.12 + wear * 0.3) + ')'; for (let i = 0; i < 3 + wear * 5; i++) { ctx.beginPath(); ctx.ellipse(-tw / 2 + R() * tw, -th / 2 + R() * th, 8 + R() * 16, 5 + R() * 10, R() * 3, 0, TAU); ctx.fill(); }
    if (zombie) { for (let i = 0; i < 2 + Math.round((o.wounds == null ? 0.7 : o.wounds) * 3); i++) wound(ctx, -tw * 0.2 + R() * tw * 0.5, -th * 0.3 + R() * th * 0.6, 16 + R() * 14, R); }
    ctx.restore();
    // Saum unten (zerrissen)
    if (wear > 0.25) { ctx.save(); rr(-tw / 2 + 3, -th / 2 + 3, tw - 6, th - 6, 42); ctx.clip(); tornEdge(ctx, -tw / 2, th / 2 - 10, tw / 2, th / 2 - 10, 9, 14 + wear * 10, P.pants, P.R); ctx.restore(); }
    ctx.restore();
    drawLeg(knF, ftF, false);
    // Hals
    ctx.fillStyle = zombie ? P.skinD : (o.variant === 'A' ? PAL.ben.headD : PAL.ben.skinD); ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.fillRect(neck[0] - 16, neck[1] - 14, 32, 30);
    if (zombie) faceZombie(ctx, hd[0], hd[1], r, o, dir, lean * 0.4 + pose.head, P, t);
    else faceBen(ctx, hd[0], hd[1], r, o, dir, lean * 0.4 + pose.head);
    drawArm(sF, eF, hF, false);
    // Waffe/Gegenstand (Ben in swing/run)
    if (!zombie && o.prop === 'bat') {
      const a = pose.aF[0] + pose.aF[1] * 0.0; const hnd = hF; const dx = Math.sin(a + 1.1), dy = Math.cos(a + 1.1);
      ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(hnd[0] - dx * 20, hnd[1] - dy * 20); ctx.lineTo(hnd[0] + dx * 150, hnd[1] + dy * 150 * -1); ctx.stroke();
      ctx.strokeStyle = '#a9743f'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(hnd[0] - dx * 20, hnd[1] - dy * 20); ctx.lineTo(hnd[0] + dx * 150, hnd[1] + dy * 150 * -1); ctx.stroke();
    }
    if (!zombie && o.prop === 'torch') {
      const hnd = hF; ctx.fillStyle = '#444a52'; ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.fillRect(hnd[0] + 4, hnd[1] - 18, 54, 28); ctx.strokeRect(hnd[0] + 4, hnd[1] - 18, 54, 28);
      ctx.fillStyle = '#ffe9a0'; ctx.beginPath(); ctx.arc(hnd[0] + 62, hnd[1] - 4, 15, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // ---------- Frontansicht (klein, für Horde / Blick auf Figur) ----------
  function drawFront(ctx, o, t) {
    const zombie = o.kind === 'zom';
    const P = zombie ? zPalette(o.seed || 1) : { ...PAL.ben, R: rnd((o.seed || 7) * 31) };
    const wear = clamp(o.wear == null ? 0.3 : o.wear);
    const Wc = ctx.canvas.width, Hc = ctx.canvas.height;
    const ph = t * (o.speed || 1.4) * TAU; const sc = o.scale || 1;
    const s = Math.sin(ph), c = Math.cos(ph);
    ctx.save(); ctx.translate(Wc / 2, Hc - 36); ctx.scale(sc, sc);
    const sway = zombie ? Math.sin(ph * 0.5 + (o.seed || 0)) * 10 : 0;
    const bob = zombie ? -Math.abs(c) * 8 : Math.sin(t * 2.2) * 3;
    const legL = 190, torsoH = 168, r = zombie ? 78 : 84;
    const hip = [sway * 0.4, -legL + bob];
    const sh = [hip[0] + sway, hip[1] - torsoH];
    // Beine
    for (const side of [-1, 1]) { const f = zombie ? s * side : 0; const x = hip[0] + side * 30, y0 = hip[1]; const ft = [x + side * 6 + f * 8, -2 - Math.max(0, f) * 26];
      limb(ctx, [x, y0], ft, 48, P.pants); shade(ctx, [x, y0], ft, 48, 'rgba(0,0,0,0.2)');
      ctx.fillStyle = P.boot; ctx.strokeStyle = OL; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(ft[0] + side * 5, ft[1] + 4, 32, 20, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
    // Arme (hinter dem Torso → Zombie: nach vorn gestreckt = kurz, Hände auf Kopfhöhe)
    const armPts = (side) => { const s0 = [sh[0] + side * 62, sh[1] + 24]; if (zombie) { const up = 90 + Math.sin(ph + side) * 14; const e = [s0[0] + side * 26, s0[1] + 34]; const h = [e[0] + side * 4, e[1] - up * 0.7]; return [s0, e, h]; } const e = [s0[0] + side * 14, s0[1] + 78]; const h = [e[0] + side * 8, e[1] + 66]; return [s0, e, h]; };
    for (const side of [-1, 1]) { const [s0, e, h] = armPts(side); limb(ctx, s0, e, 40, P.top); limb(ctx, e, h, 34, P.top); shade(ctx, s0, e, 40, 'rgba(0,0,0,0.2)');
      ctx.fillStyle = P.skin; ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(h[0], h[1], 18, 0, TAU); ctx.fill(); ctx.stroke(); if (wear > 0.4) tornEdge(ctx, e[0] - 16, e[1] + (zombie ? -4 : 4), e[0] + 16, e[1] + (zombie ? -4 : 4), 5, 7, P.skin, P.R); }
    // Torso
    const rr = (x, y, w, h, rad) => { ctx.beginPath(); ctx.moveTo(x + rad, y); ctx.arcTo(x + w, y, x + w, y + h, rad); ctx.arcTo(x + w, y + h, x, y + h, rad); ctx.arcTo(x, y + h, x, y, rad); ctx.arcTo(x, y, x + w, y, rad); ctx.closePath(); };
    const tw = 150, th = torsoH + 14; ctx.save(); ctx.translate((hip[0] + sh[0]) / 2, (hip[1] + sh[1]) / 2); ctx.rotate(sway * 0.004);
    ctx.fillStyle = P.top; ctx.strokeStyle = OL; ctx.lineWidth = 8; rr(-tw / 2, -th / 2, tw, th, 44); ctx.fill(); ctx.stroke();
    ctx.save(); rr(-tw / 2 + 3, -th / 2 + 3, tw - 6, th - 6, 42); ctx.clip(); ctx.fillStyle = P.topD; ctx.fillRect(-tw / 2, -th / 2, tw * 0.22, th); ctx.fillRect(tw * 0.34, -th / 2, tw * 0.2, th);
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -th / 2); ctx.lineTo(0, th / 2); ctx.stroke();
    const R = P.R; const nS = Math.round(1 + wear * 4); for (let i = 0; i < nS; i++) slash(ctx, -tw * 0.3 + R() * tw * 0.6, -th * 0.3 + R() * th * 0.55, 60 + R() * 30, 0.9 + R() * 0.7, wear, P.topL);
    ctx.fillStyle = 'rgba(40,28,24,' + (0.12 + wear * 0.3) + ')'; for (let i = 0; i < 3 + wear * 5; i++) { ctx.beginPath(); ctx.ellipse(-tw / 2 + R() * tw, -th / 2 + R() * th, 8 + R() * 16, 5 + R() * 10, R() * 3, 0, TAU); ctx.fill(); }
    if (zombie) for (let i = 0; i < 2 + Math.round((o.wounds == null ? 0.7 : o.wounds) * 3); i++) wound(ctx, -tw * 0.3 + R() * tw * 0.6, -th * 0.3 + R() * th * 0.6, 16 + R() * 14, R);
    ctx.restore(); ctx.restore();
    // Kopf (Frontalgesicht)
    const hd = [sh[0] + sway * 0.6, sh[1] - r * 0.72]; const tilt = zombie ? 0.2 * Math.sin(ph * 0.5 + (o.seed || 0)) + 0.15 : 0;
    ctx.save(); ctx.translate(hd[0], hd[1]); ctx.rotate(tilt);
    if (zombie) {
      ctx.fillStyle = P.skin; ctx.strokeStyle = OL; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = P.hair; ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.04, Math.PI * 1.05, Math.PI * 1.95); ctx.lineTo(r * 0.7, -r * 0.5); ctx.lineTo(-r * 0.7, -r * 0.45); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (const sx of [-1, 1]) { ctx.fillStyle = '#120a10'; ctx.beginPath(); ctx.ellipse(sx * r * 0.36, r * 0.0, r * 0.17, r * 0.22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#e8e48c'; ctx.beginPath(); ctx.arc(sx * r * 0.36, r * 0.03, r * 0.06, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(232,228,140,0.28)'; ctx.beginPath(); ctx.arc(sx * r * 0.36, r * 0.03, r * 0.14, 0, TAU); ctx.fill(); }
      const jaw = 0.6 + 0.4 * Math.sin(t * 5 + (o.seed || 0)); ctx.fillStyle = '#2a0a10'; ctx.strokeStyle = OL; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, r * 0.56, r * 0.3, r * (0.18 + jaw * 0.22), 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#b3202b'; ctx.fillRect(-r * 0.12, r * 0.7, 6, 22 + jaw * 20); ctx.fillRect(r * 0.12, r * 0.7, 5, 14);
      ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-r * 0.6, -r * 0.3); ctx.lineTo(-r * 0.18, -r * 0.2); ctx.moveTo(r * 0.6, -r * 0.3); ctx.lineTo(r * 0.18, -r * 0.2); ctx.stroke();
      if ((o.wounds || 0) > 0.3) wound(ctx, -r * 0.35, -r * 0.5, r * 0.2, R);
    } else { // Ben frontal (Variante A/B)
      const A = (o.variant || 'A') === 'A'; const exp = o.expr || 'calm';
      ctx.fillStyle = A ? PAL.ben.head : PAL.ben.skin; ctx.strokeStyle = OL; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke();
      if (A) { ctx.fillStyle = '#6b727c'; ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 1.03, Math.PI * 1.04, Math.PI * 1.96); ctx.lineTo(r * 0.98, -r * 0.34); ctx.lineTo(-r * 0.98, -r * 0.34); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4e545e'; ctx.fillRect(-r * 1.02, -r * 0.58, r * 2.04, r * 0.26); ctx.strokeRect(-r * 1.02, -r * 0.58, r * 2.04, r * 0.26);
        for (const sx of [-1, 1]) { ctx.fillStyle = '#18121a'; ctx.beginPath(); ctx.ellipse(sx * r * 0.3, r * 0.04, r * 0.09, r * 0.14 * (exp === 'scared' ? 1.3 : 1), 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sx * r * 0.3 + 3, r * 0.0, r * 0.03, 0, TAU); ctx.fill(); }
        ctx.strokeStyle = '#18121a'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); const mo = o.mouth || 0; if (mo > 0.08) { ctx.ellipse(0, r * 0.52, r * (0.11 + mo * 0.05), r * (0.04 + mo * 0.18), 0, 0, TAU); ctx.fillStyle = '#3a0f18'; ctx.fill(); } else if (exp === 'scared') ctx.ellipse(0, r * 0.5, r * 0.09, r * 0.11, 0, 0, TAU); else if (exp === 'grit') { ctx.moveTo(-r * 0.18, r * 0.5); ctx.lineTo(r * 0.18, r * 0.5); } else ctx.arc(0, r * 0.38, r * 0.2, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
        if (exp === 'scared') { ctx.lineWidth = 8; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * r * 0.14, -r * 0.27); ctx.lineTo(sx * r * 0.46, -r * 0.16); ctx.stroke(); } }
      } else { ctx.fillStyle = PAL.ben.hair; ctx.beginPath(); ctx.arc(0, -r * 0.15, r * 1.06, Math.PI * 1.02, Math.PI * 1.98); ctx.lineTo(r * 0.8, -r * 0.35); ctx.lineTo(r * 0.3, -r * 0.5); ctx.lineTo(-r * 0.2, -r * 0.4); ctx.lineTo(-r * 0.8, -r * 0.3); ctx.closePath(); ctx.fill(); ctx.stroke();
        for (const sx of [-1, 1]) { ctx.fillStyle = '#fff'; ctx.strokeStyle = OL; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(sx * r * 0.32, r * 0.04, r * 0.14, r * 0.17 * (exp === 'scared' ? 1.3 : 1), 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2a1a14'; ctx.beginPath(); ctx.arc(sx * r * 0.32, r * 0.05, r * 0.07, 0, TAU); ctx.fill(); }
        ctx.strokeStyle = OL; ctx.lineWidth = 4; ctx.beginPath(); if (exp === 'scared') { ctx.ellipse(0, r * 0.52, r * 0.12, r * 0.16, 0, 0, TAU); ctx.fillStyle = '#3a0f18'; ctx.fill(); } else { ctx.moveTo(-r * 0.2, r * 0.5); ctx.quadraticCurveTo(0, r * 0.58, r * 0.2, r * 0.48); } ctx.stroke(); }
    }
    ctx.restore();
    ctx.restore();
  }

  function draw(ctx, o) {
    const t = o.t || 0;
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    if (o.view === 'front') drawFront(ctx, o, t); else drawSide(ctx, o, t);
  }
  globalThis.Figures = { draw, poseOf, wound, rnd, mix };
})();
