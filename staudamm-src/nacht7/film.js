// FILM — "Der Staudamm" Nacht 6 ("Der Zähler"). Jedes Bild ist eine reine Funktion von t.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H, B = S.B, ev = S.ev;
  const beat = (id) => B.find((b) => b.id === id);
  const TAU = Math.PI * 2;

  // ---------- Farben ----------
  const C = {
    skyTop: '#050918', skyMid: '#111A47', skyLow: '#2A3273',
    m1: '#252C66', m2: '#1B2155', m3: '#11163C',
    concrete: '#737DA8', concreteDark: '#575F86', concreteLight: '#8E98C2',
    waterTop: '#3A7BE0', waterBot: '#14388A', foam: '#BFD8FF',
    ground: '#0D1233', ground2: '#151B45', road: '#3C4478',
    yellow: '#FFC82E', red: '#FF3B4E', white: '#F4F6FF', gray: '#9AA2C8',
    jacket: '#2E8B72', jacketDark: '#236B58', stripe: '#E6EDF8', helmet: '#F2F4FA', lamp: '#FFE9A0',
  };

  // ---------- kleine Zeichenhelfer (flaches Vektor-Design) ----------
  const poly = (ctx, pts, fill) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
  const circle = (ctx, x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const rr = (ctx, x, y, w, h, r, fill) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const stroke = (ctx, pts, color, lw, cap = 'round') => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke(); };
  const glow = (ctx, x, y, r, rgb, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
  const font = (size, weight = 800) => G.font(size, 'Inter', weight);
  const fmt1 = (v) => v.toFixed(1).replace('.', ',');
  const pad2 = (n) => String(Math.floor(n)).padStart(2, '0');

  // ---------- feste, zufällige Elemente (seeded, also in jedem Frame gleich) ----------
  const rng = U.mulberry32(41);
  const STARS = Array.from({ length: 150 }, () => ({ x: rng() * W, y: rng() * H * 0.62, r: 0.8 + rng() * 2.2, ph: rng() * TAU }));
  const HOUSES = Array.from({ length: 9 }, (_, i) => ({ i, lit: rng() < 0.28, w: 46 + rng() * 20, h: 34 + rng() * 14 }));
  const CRACK = (() => { const r = U.mulberry32(9); const pts = [[520, 640]]; let x = 520, y = 640; for (let i = 0; i < 14; i++) { x += (r() - 0.5) * 36; y += 38 + r() * 18; pts.push([x, y]); } return pts; })();
  const CRACK2 = (() => { const r = U.mulberry32(19); const pts = [[CRACK[5][0], CRACK[5][1]]]; let x = pts[0][0], y = pts[0][1]; for (let i = 0; i < 6; i++) { x += 14 + r() * 30; y += 18 + r() * 20; pts.push([x, y]); } return pts; })();


  // ---------- Himmel, Berge ----------
  function sky(ctx, t, moon = true) {
    const g = ctx.createLinearGradient(0, 0, 0, H * 0.75);
    g.addColorStop(0, C.skyTop); g.addColorStop(0.6, C.skyMid); g.addColorStop(1, C.skyLow);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (const s of STARS) { const a = 0.45 + 0.4 * Math.sin(t * 1.6 + s.ph); ctx.fillStyle = `rgba(230,236,255,${a})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill(); }
    if (moon) { glow(ctx, 860, 470, 240, '170,190,255', 0.28); circle(ctx, 860, 470, 54, '#E8ECFF'); circle(ctx, 843, 458, 10, 'rgba(160,170,210,0.45)'); circle(ctx, 876, 484, 7, 'rgba(160,170,210,0.4)'); }
  }
  function mountains(ctx, y0, par = 0) {
    poly(ctx, [[-40, y0 - 120], [160, y0 - 330], [330, y0 - 190], [520, y0 - 400], [720, y0 - 210], [900, y0 - 340], [1130, y0 - 150], [1130, y0 + 400], [-40, y0 + 400]].map((p) => [p[0] + par * 12, p[1]]), C.m1);
    poly(ctx, [[-40, y0 - 40], [200, y0 - 210], [380, y0 - 90], [600, y0 - 250], [820, y0 - 100], [1130, y0 - 220], [1130, y0 + 400], [-40, y0 + 400]].map((p) => [p[0] + par * 26, p[1]]), C.m2);
    // helle Kanten (Schnee) als Flächen
    poly(ctx, [[160 + par * 12, y0 - 330], [205 + par * 12, y0 - 262], [150 + par * 12, y0 - 268]], 'rgba(190,205,255,0.22)');
    poly(ctx, [[520 + par * 12, y0 - 400], [585 + par * 12, y0 - 300], [505 + par * 12, y0 - 310]], 'rgba(190,205,255,0.22)');
    poly(ctx, [[900 + par * 12, y0 - 340], [950 + par * 12, y0 - 270], [885 + par * 12, y0 - 275]], 'rgba(190,205,255,0.2)');
  }

  // ---------- Figur: schwarzes Gesicht, weiße Augen, grüne Arbeitsjacke, weißer Helm mit Lampe ----------
  function figure(ctx, o) {
    const { x, y, s = 1, look = 0, wide = 0, arm = 'down', bob = 0, sweat = 0, mouth = 'flat', lampOn = true, flip = 1, run } = o;
    ctx.save(); ctx.translate(x, y + bob); ctx.scale(s * flip, s);
    const L = (pts, col, lw) => stroke(ctx, pts, col, lw);
    // Beine
    if (run !== undefined) { const a = Math.sin(run * TAU) * 46, b = -a; L([[-14, -150], [-20 + a, -30 - Math.max(0, -a) * 0.8]], '#0A0D1E', 13); L([[14, -150], [20 + b, -30 - Math.max(0, -b) * 0.8]], '#0A0D1E', 13); circle(ctx, -24 + a, -26 - Math.max(0, -a) * 0.8, 12, '#0A0D1E'); circle(ctx, 24 + b, -26 - Math.max(0, -b) * 0.8, 12, '#0A0D1E'); } else {
    L([[-14, -150], [-20, 0]], '#0A0D1E', 13); L([[14, -150], [20, 0]], '#0A0D1E', 13);
    ctx.fillStyle = '#0A0D1E'; ctx.beginPath(); ctx.ellipse(-24, 0, 16, 7, 0, 0, TAU); ctx.ellipse(24, 0, 16, 7, 0, 0, TAU); ctx.fill(); }
    // Arme (hinter dem Körper: linker Arm)
    const aL = { down: [[-34, -256], [-44, -196], [-40, -146]], think: [[-34, -256], [-52, -214], [-40, -170]], up: [[-34, -256], [-70, -300], [-52, -352]], point: [[-34, -256], [-44, -196], [-40, -146]] }[arm];
    const aR = { down: [[34, -256], [44, -196], [40, -146]], think: [[34, -256], [58, -226], [26, -262]], up: [[34, -256], [70, -300], [52, -352]], point: [[34, -256], [92, -262], [150, -270]] }[arm];
    L(aL, C.jacketDark, 20); circle(ctx, aL[2][0], aL[2][1], 10, '#0A0D1E');
    // Torso
    rr(ctx, -38, -276, 76, 130, 22, C.jacket);
    ctx.fillStyle = C.stripe; ctx.fillRect(-38, -222, 76, 10); ctx.fillRect(-38, -190, 76, 10);
    rr(ctx, -6, -276, 12, 130, 4, C.jacketDark);
    // rechter Arm vorn
    L(aR, C.jacket, 20); circle(ctx, aR[2][0], aR[2][1], 10, '#0A0D1E');
    // Kopf
    circle(ctx, 0, -322, 46, '#0A0D1E');
    // Augen
    const ey = -326, er = 12 + wide * 5;
    ctx.fillStyle = C.white; ctx.beginPath(); ctx.ellipse(-17, ey, er, er + 3, 0, 0, TAU); ctx.ellipse(17, ey, er, er + 3, 0, 0, TAU); ctx.fill();
    circle(ctx, -17 + look * 5, ey + 1, 5.5 - wide, '#0A0D1E'); circle(ctx, 17 + look * 5, ey + 1, 5.5 - wide, '#0A0D1E');
    if (mouth === 'worry') stroke(ctx, [[-10, -298], [0, -303], [10, -298]], C.white, 3);
    if (mouth === 'o') { ctx.fillStyle = C.white; ctx.beginPath(); ctx.ellipse(0, -300, 5, 7, 0, 0, TAU); ctx.fill(); }
    // Helm
    ctx.fillStyle = C.helmet; ctx.beginPath(); ctx.arc(0, -334, 52, Math.PI, TAU); ctx.closePath(); ctx.fill();
    rr(ctx, -58, -338, 116, 12, 6, '#D4D9EA');
    rr(ctx, -6, -386, 12, 52, 5, '#D4D9EA');
    circle(ctx, 0, -352, 10, lampOn ? C.lamp : '#8890B0');
    if (lampOn) glow(ctx, 0, -352, 70, '255,233,160', 0.5);
    if (sweat > 0) { ctx.fillStyle = `rgba(150,200,255,${sweat})`; ctx.beginPath(); ctx.moveTo(50, -330); ctx.quadraticCurveTo(62, -306, 50, -300); ctx.quadraticCurveTo(38, -306, 50, -330); ctx.fill(); }
    ctx.restore();
  }

  // ---------- Querschnitt der Staumauer ----------
  const yL = (l) => 1250 - l * 88; // 0 m -> y 1250, 7 m -> y 634
  function village(ctx, t, flood, lit = 1) {
    // Hang rechts mit Straße und Häusern
    poly(ctx, [[690, 1250], [1080, 1296], [1080, 2100], [0, 2100], [0, 1250]], C.ground);
    poly(ctx, [[690, 1262], [1080, 1308], [1080, 1330], [690, 1285]], C.ground2);
    stroke(ctx, [[700, 1266], [1080, 1312]], C.road, 16);
    HOUSES.forEach((h, i) => {
      const hx = 740 + i * 40, hy = 1286 + (hx - 700) * 0.118 + 52;
      rr(ctx, hx, hy - h.h, h.w * 0.55, h.h, 3, '#1D2458');
      poly(ctx, [[hx - 4, hy - h.h], [hx + h.w * 0.275, hy - h.h - 20], [hx + h.w * 0.55 + 4, hy - h.h]], '#2A3270');
      if (h.lit && lit) rr(ctx, hx + 8, hy - h.h + 8, 10, 10, 2, C.yellow);
      else rr(ctx, hx + 8, hy - h.h + 8, 10, 10, 2, '#0F1438');
    });
    if (flood > 0) {
      const fx = 700 + 380 * ease.outCubic(flood);
      ctx.save(); ctx.globalAlpha = 0.88;
      poly(ctx, [[690, 1252], [fx, 1252 + (fx - 690) * 0.118 + 4], [fx, 1320 + (fx - 700) * 0.118], [690, 1290]], '#2D6FD4');
      for (let k = 0; k < 6; k++) { const xx = 700 + ((t * 140 + k * 70) % (fx - 700 + 1)); stroke(ctx, [[xx, 1274 + (xx - 700) * 0.118], [xx + 22, 1274 + (xx - 700) * 0.118]], C.foam, 3); }
      ctx.restore();
    }
  }
  function section(ctx, t, o) {
    const { level, open = 0, crack = 0, flood = 0, danger = true, fig = true, figArm = 'down', figLook = 0, litVillage = 1 } = o;
    sky(ctx, t);
    ctx.save(); ctx.translate(0, -80);
    mountains(ctx, 930, o.par || 0);
    // Stausee
    const yw = yL(level);
    const g = ctx.createLinearGradient(0, yw, 0, 1250); g.addColorStop(0, C.waterTop); g.addColorStop(1, C.waterBot);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, yw);
    for (let x = 0; x <= 470; x += 10) ctx.lineTo(x, yw + Math.sin(x * 0.03 + t * 2.4) * 3.5);
    ctx.lineTo(470, 1250); ctx.lineTo(0, 1250); ctx.closePath(); ctx.fill();
    stroke(ctx, Array.from({ length: 48 }, (_, k) => [k * 10, yw + Math.sin(k * 10 * 0.03 + t * 2.4) * 3.5]), 'rgba(191,216,255,0.8)', 3);
    for (let k = 0; k < 5; k++) { const xx = (k * 97 + t * 18) % 440; stroke(ctx, [[xx, yw + 28 + k * 26], [xx + 34, yw + 28 + k * 26]], 'rgba(191,216,255,0.22)', 3); }
    village(ctx, t, flood, litVillage);
    poly(ctx, [[0, 1250], [470, 1250], [470, 2100], [0, 2100]], C.ground);
    poly(ctx, [[0, 1250], [470, 1250], [470, 1266], [0, 1266]], C.ground2);
    // Mauer
    poly(ctx, [[470, 640], [572, 640], [692, 1250], [470, 1250]], C.concrete);
    poly(ctx, [[470, 640], [500, 640], [500, 1250], [470, 1250]], C.concreteLight);
    poly(ctx, [[572, 640], [692, 1250], [640, 1250], [556, 640]], C.concreteDark);
    for (let y = 740; y < 1250; y += 100) stroke(ctx, [[470, y], [470 + (y - 640) * 0.2 + 102, y]], 'rgba(20,26,64,0.35)', 3);
    rr(ctx, 456, 628, 130, 16, 4, C.concreteLight);
    // Laterne auf der Krone
    stroke(ctx, [[560, 628], [560, 560]], '#0A0D1E', 6); circle(ctx, 560, 554, 9, C.lamp); glow(ctx, 560, 554, 120, '255,233,160', 0.32);
    // Schleuse unten
    rr(ctx, 596, 1150, 64, 70, 6, '#0C1030');
    if (open > 0) {
      const w = 64 * open;
      rr(ctx, 596, 1150 + 70 - 70 * open, 64, 70 * open, 6, '#2D6FD4');
      ctx.save(); ctx.globalAlpha = 0.95;
      poly(ctx, [[660, 1170], [700, 1212], [900, 1262 + 20], [900, 1292], [700, 1262], [660, 1220]], '#4F8EF0');
      for (let k = 0; k < 8; k++) { const xx = 680 + ((t * 260 + k * 56) % 230); stroke(ctx, [[xx, 1236 + (xx - 680) * 0.15], [xx + 26, 1240 + (xx - 680) * 0.15]], C.foam, 4); }
      ctx.restore();
    } else rr(ctx, 600, 1156, 56, 58, 4, '#1A2058');
    // Gefahrenlinie bei 6,0 m
    if (danger) {
      const y6 = yL(6.0), pulse = 0.55 + 0.45 * Math.sin(t * 6);
      ctx.save(); ctx.setLineDash([22, 14]); ctx.globalAlpha = 0.5 + 0.5 * pulse; stroke(ctx, [[0, y6], [1080, y6]], C.red, 4, 'butt'); ctx.restore();
      ctx.save(); ctx.font = font(26, 800); ctx.fillStyle = C.red; ctx.textAlign = 'left'; ctx.fillText('BRUCH  6,0 M', 28, y6 - 14); ctx.restore();
    }
    // Risse
    if (crack > 0) {
      const n = Math.floor(clamp(crack) * (CRACK.length - 1)) + 1;
      stroke(ctx, CRACK.slice(0, n + 1), '#070A1E', 6);
      if (crack > 0.45) stroke(ctx, CRACK2.slice(0, Math.floor(clamp((crack - 0.45) * 2) * (CRACK2.length - 1)) + 1), '#070A1E', 5);
      if (crack > 0.95) stroke(ctx, CRACK.slice(0, n + 1), 'rgba(255,255,255,0.5)', 2);
    }
    if (fig) figure(ctx, { x: 520, y: 640, s: 0.62, arm: figArm, look: figLook, bob: Math.sin(t * 2) * 0.8 });
    ctx.restore();
  }

  function monitor(ctx, t, o) {
    // Unterwasserkamera auf einem Monitor mit leuchtendem Objekt
    const { orb, gate = 0, label = 'KAM 3   TIEFE 40 M' } = o;
    sky(ctx, t, false); ctx.fillStyle = 'rgba(3,5,16,0.6)'; ctx.fillRect(0, 0, W, H);
    const mx = 70, my = 470, mw = 940, mh = 900;
    rr(ctx, mx - 22, my - 22, mw + 44, mh + 44, 48, '#0A0D24');
    ctx.save(); ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 32); ctx.clip();
    const g = ctx.createLinearGradient(0, my, 0, my + mh); g.addColorStop(0, '#0B3A57'); g.addColorStop(1, '#021019'); ctx.fillStyle = g; ctx.fillRect(mx, my, mw, mh);
    for (let k = 0; k < 40; k++) { const px = mx + ((k * 173 + Math.sin(t * 0.4 + k) * 20) % mw + mw) % mw, py = my + ((k * 97 - t * 22 * (0.4 + (k % 5) * 0.2)) % mh + mh) % mh; circle(ctx, px, py, 1.5 + (k % 3), 'rgba(160,220,255,0.35)'); }
    if (gate > 0) { rr(ctx, mx + mw * 0.62, my + mh * 0.38, 250, 320, 10, '#0A2236'); rr(ctx, mx + mw * 0.62 + 24, my + mh * 0.38 + 40, 202, 240, 8, '#04121D'); for (let k = 0; k < 5; k++) stroke(ctx, [[mx + mw * 0.62 + 24, my + mh * 0.38 + 60 + k * 44], [mx + mw * 0.62 + 226, my + mh * 0.38 + 60 + k * 44]], '#0C3350', 4); }
    const ox = o.ox, oy = o.oy, r = orb * (1 + 0.06 * Math.sin(t * 5));
    glow(ctx, ox, oy, r * 3.4, '150,230,255', 0.55); glow(ctx, ox, oy, r * 1.8, '230,250,255', 0.8); circle(ctx, ox, oy, r * 0.55, '#F4FEFF');
    for (let y = my; y < my + mh; y += 6) { ctx.fillStyle = 'rgba(0,0,0,0.13)'; ctx.fillRect(mx, y, mw, 2); }
    ctx.restore();
    ctx.fillStyle = C.red; if (Math.sin(t * 4) > 0) circle(ctx, mx + 36, my - 52, 9, C.red);
    ctx.fillStyle = C.white; ctx.font = font(30, 800); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('REC   ' + label, mx + 58, my - 52);
  }

  // Herzschlag-Kurve (EKG) quer über das Bild, Spitzen laufen von links nach rechts
  function ecg(ctx, t, y0, col) {
    const pts = []; const beats = S.heart.filter((b) => t >= b && t - b < 2.6);
    for (let x = 0; x <= W; x += 6) {
      let y = y0;
      for (const b of beats) { const dx = x - (t - b) * 420; if (Math.abs(dx) < 70) { const u = dx / 70; y -= (u > -0.2 && u < 0.2 ? (1 - Math.abs(u) / 0.2) * 150 : 0) + (u < -0.2 ? -(1 + u) * 16 : 0); } }
      pts.push([x, y]);
    }
    ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 18; stroke(ctx, pts, col, 6); ctx.restore();
  }

  // ---------- Szenen ----------
  // Tal: Dorf von oben, Wasser steigt über die Straße
  function valleyBase(ctx, t, gt, houseLit, water) {
    sky(ctx, t, false);
    mountains(ctx, 760, gt * 0.4);
    poly(ctx, [[0, 900], [1080, 820], [1080, 2100], [0, 2100]], C.ground);
    poly(ctx, [[0, 900], [1080, 820], [1080, 850], [0, 930]], C.ground2);
    stroke(ctx, [[-20, 1180], [300, 1120], [620, 1230], [1100, 1150]], C.road, 24);
    for (let i = 0; i < 9; i++) {
      const hx = 70 + (i % 3) * 330 + (i > 5 ? 40 : 0), hy = 1010 + Math.floor(i / 3) * 250, lit = houseLit(i);
      rr(ctx, hx, hy, 150, 100, 6, '#1B2260'); poly(ctx, [[hx - 10, hy], [hx + 75, hy - 56], [hx + 160, hy]], '#2B3475');
      rr(ctx, hx + 20, hy + 22, 34, 30, 3, lit > 0 ? `rgba(255,200,46,${0.35 + 0.65 * lit})` : '#0E1338'); rr(ctx, hx + 96, hy + 22, 34, 30, 3, lit > 0 ? `rgba(255,200,46,${0.3 * lit})` : '#0E1338');
      if (lit > 0) glow(ctx, hx + 37, hy + 37, 90, '255,200,46', 0.38 * lit);
    }
    if (water > 0) {
      const top = lerp(1700, 1170, water);
      ctx.save(); ctx.globalAlpha = 0.78;
      ctx.beginPath(); ctx.moveTo(0, top); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, top + Math.sin(x * 0.02 + t * 3) * 8); ctx.lineTo(W, 2100); ctx.lineTo(0, 2100); ctx.closePath();
      const g = ctx.createLinearGradient(0, top, 0, 1920); g.addColorStop(0, '#3A7BE0'); g.addColorStop(1, '#10275F'); ctx.fillStyle = g; ctx.fill();
      ctx.restore();
      stroke(ctx, Array.from({ length: 55 }, (_, k) => [k * 20, top + Math.sin(k * 20 * 0.02 + t * 3) * 8]), C.foam, 4);
      for (let k = 0; k < 10; k++) { const xx = ((k * 131 + t * 220) % 1180) - 50; stroke(ctx, [[xx, top + 40 + (k % 4) * 60], [xx + 60, top + 40 + (k % 4) * 60]], 'rgba(191,216,255,0.35)', 4); }
    }
  }

  // Funkgerät (Nahaufnahme). mode: idle | talk | tx (du sprichst) | off | dead ; knob: 0 = AN, 1 = AUS
  function radio(ctx, t, o) {
    const { mode = 'idle', who = 'self', glitch = 0, dim = 0, knob = 0, ptt = 0, zoom = 1, beat: bt } = o;
    sky(ctx, t, false); ctx.fillStyle = 'rgba(3,5,16,0.72)'; ctx.fillRect(0, 0, W, H);
    const red = who === 'self', scr = red ? '#2A0B12' : '#0B2A1E', fg = red ? '#FF5A6A' : '#7CFFB2';
    ctx.save(); ctx.translate(540, 1000); ctx.scale(zoom, zoom); ctx.rotate(-0.04 + Math.sin(t * 1.3) * 0.01);
    rr(ctx, 70, -560, 56, 260, 20, '#141833');
    // Drehschalter oben links mit AN/AUS
    ctx.save(); ctx.translate(-120, -360); rr(ctx, -46, -40, 92, 50, 14, '#141833'); ctx.rotate(lerp(-0.9, 0.9, knob)); rr(ctx, -10, -70, 20, 70, 8, '#3A4070'); ctx.restore();
    ctx.fillStyle = knob > 0.5 ? C.red : C.gray; ctx.font = font(24, 800); ctx.textAlign = 'center'; ctx.fillText(knob > 0.5 ? 'AUS' : 'AN', -120, -430);
    rr(ctx, -230, -330, 460, 900, 70, '#1A1F3A');
    rr(ctx, -210, -310, 420, 30, 14, '#252B52');
    const on = mode !== 'off' && mode !== 'dead';
    const led = on && (mode === 'talk' || mode === 'tx' || Math.sin(t * 6) > 0.6);
    circle(ctx, 150, -300, 14, led ? (mode === 'tx' ? '#43FF8E' : C.red) : '#2A2F55'); if (led) glow(ctx, 150, -300, 70, mode === 'tx' ? '67,255,142' : '255,59,78', 0.6);
    rr(ctx, -180, -250, 360, 230, 24, on ? (mode === 'tx' ? '#0B2A1E' : scr) : '#05060C');
    ctx.save(); ctx.beginPath(); ctx.roundRect(-180, -250, 360, 230, 24); ctx.clip();
    if (on) {
      const col = mode === 'tx' ? '#7CFFB2' : fg;
      ctx.fillStyle = col; ctx.font = font(30, 800); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '2px';
      ctx.fillText(mode === 'tx' ? 'SENDEN …' : (Math.sin(t * 23) > 0 ? 'KANAL 3 · ???' : 'KANAL 3 · DU'), -156, -205);
      const idx = bt && bt.env ? Math.floor((t - bt.t0) * 30) : -1;
      for (let k = 0; k < 22; k++) {
        let amp = 0.06 + 0.05 * Math.abs(Math.sin(t * 9 + k));
        if ((mode === 'talk' || mode === 'tx') && bt && bt.env && idx >= 0) { const e = bt.env[Math.max(0, Math.min(bt.env.length - 1, idx - Math.abs(k - 11) % 6))] || 0; amp = 0.08 + e * (0.65 + 0.35 * Math.abs(Math.sin(k * 1.7 + t * 31))); }
        const h = amp * 150; rr(ctx, -156 + k * 15.5, -95 - h / 2, 9, h, 4, col);
      }
      for (let y = -250; y < -20; y += 5) { ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-180, y, 360, 2); }
    }
    ctx.restore();
    for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) circle(ctx, -150 + c * 37.5, 60 + r * 38, 8, '#0D1028');
    // Sprechtaste (PTT) unten rechts
    rr(ctx, -170, 360, 150, 90, 24, '#252B52');
    rr(ctx, 20, 360 + ptt * 10, 150, 90 - ptt * 10, 24, ptt > 0 ? '#1F6B47' : '#252B52'); ctx.fillStyle = ptt > 0 ? '#BFFFD9' : C.gray; ctx.font = font(26, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PTT', 95, 405 + ptt * 5);
    if (ptt > 0) glow(ctx, 95, 405, 140, '67,255,142', 0.35 * ptt);
    ctx.restore();
    if (glitch > 0) for (let k = 0; k < 9; k++) { const y = (Math.sin(k * 91.7 + Math.floor(t * 24) * 13.3) * 0.5 + 0.5) * H, h = 8 + (k % 3) * 14; ctx.fillStyle = k % 2 ? `rgba(255,59,78,${0.35 * glitch})` : `rgba(80,220,255,${0.3 * glitch})`; ctx.fillRect(0, y, W, h); }
    if (dim > 0) { ctx.fillStyle = `rgba(2,3,10,${dim})`; ctx.fillRect(0, 0, W, H); }
  }
  const speaking = (b, t) => b && t >= b.t0 && t < b.t1;
  function stamp(ctx, t, t0, txt, sub, col, x, y, size, rot) {
    if (t < t0) return; const k = clamp((t - t0) / 0.14), s = lerp(1.5, 1, ease.outCubic(k));
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * size, s * size);
    ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-230, -120, 460, 240, 26); ctx.stroke();
    ctx.fillStyle = col; ctx.font = font(140, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, -10);
    ctx.font = font(34, 800); ctx.letterSpacing = '5px'; ctx.fillText(sub, 0, 82); ctx.restore();
  }

  // ---------- Zustand: Uhr, Pegel ----------
  const groupAt = (t) => { let g = S.groups[0]; for (const x of S.groups) if (t >= x.t0) g = x; return g; };
  const K = {}; for (const b of B) K[b.id] = b;
  const step = (t, t0, a, b) => (t < t0 ? a : lerp(a, b, ease.outCubic(clamp((t - t0) / 0.25))));
  function level(t) { return 9; }
  function minutes(t) {
    if (t >= ev.clockJump) return 102;
    if (t >= K.k10.t0) return 92 + Math.floor(clamp((t - K.k10.t0) / (ev.clockJump - K.k10.t0)) * 9.99);
    return 92;
  }
  function state(t) { let i = 0; for (let k = 0; k < B.length; k++) if (t >= B[k].t0) i = k; return { i, cur: B[i], sc: B[i].scene, lt: t - B[i].t0 }; }
  const LOC = { radio: 'STAUMAUER · LEITSTAND', helmets: 'STAUMAUER · LEITSTAND', phone: 'HANDY', house: 'TAL · DEIN HAUS', stairs: 'STAUMAUER · TREPPE', street: 'DORFSTRASSE', kitchen: 'DEIN HAUS · KÜCHE', tally: 'DEIN HAUS · KÜCHE', mirror: 'DEIN HAUS · KÜCHE', hand: 'DEIN HAUS · KÜCHE', clock: '???', flood: 'DEIN HAUS · KÜCHE', ask: 'DEIN HAUS · KÜCHE' };
  const envAt = (b, t) => (b && b.env ? b.env[Math.floor((t - b.t0) * 30)] || 0 : 0);
  const SCENES = {};

  // ---------- Pegellatte an der Mauer, Wasser steigt (Kamera folgt der Wasserlinie) ----------
  function gaugeBoard(ctx, t, lv, alarm = 0) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3E4570'); g.addColorStop(1, '#262C52'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let y = -((lv * 420) % 300); y < H; y += 300) stroke(ctx, [[0, y], [W, y]], 'rgba(15,20,50,0.35)', 4);
    const WY = 1180, py = (m) => WY - (m - lv) * 420;
    rr(ctx, 380, -20, 320, H + 40, 0, '#E9ECF6');
    for (let m = Math.floor(lv) - 3; m <= Math.ceil(lv) + 4; m++) {
      for (let d = 0; d < 10; d++) { const y = py(m + d / 10); ctx.fillStyle = m >= 7 ? C.red : '#11163C'; ctx.fillRect(380, y - 6, d === 0 ? 320 : (d % 2 ? 90 : 150), d === 0 ? 14 : 10); }
      ctx.fillStyle = m >= 7 ? C.red : '#11163C'; ctx.font = font(120, 800); ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(String(m), 680, py(m) - 70);
    }
    const yk = py(7); if (yk > -50 && yk < H + 50) { ctx.save(); ctx.setLineDash([24, 14]); stroke(ctx, [[0, yk], [W, yk]], C.red, 6, 'butt'); ctx.restore(); ctx.fillStyle = C.red; ctx.font = font(34, 800); ctx.textAlign = 'left'; ctx.fillText('KRONE 7,0 M', 30, yk - 30); }
    ctx.save(); ctx.globalAlpha = 0.86; ctx.beginPath(); ctx.moveTo(0, WY);
    for (let x = 0; x <= W; x += 15) ctx.lineTo(x, WY + Math.sin(x * 0.018 + t * 4) * 16 + Math.sin(x * 0.05 - t * 7) * 6);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    const wg = ctx.createLinearGradient(0, WY, 0, H); wg.addColorStop(0, C.waterTop); wg.addColorStop(1, '#0B1E52'); ctx.fillStyle = wg; ctx.fill(); ctx.restore();
    stroke(ctx, Array.from({ length: 73 }, (_, k) => [k * 15, WY + Math.sin(k * 15 * 0.018 + t * 4) * 16 + Math.sin(k * 15 * 0.05 - t * 7) * 6]), C.foam, 7);
    for (let k = 0; k < 18; k++) { const x = (k * 151 + t * 90) % W, y = WY + 60 + ((k * 83 + t * 140) % 600); circle(ctx, x, y, 4 + (k % 4) * 3, 'rgba(191,216,255,0.35)'); }
    if (alarm > 0) { ctx.fillStyle = `rgba(255,40,60,${alarm})`; ctx.fillRect(0, 0, W, H); }
  }
  // Hebel: großer roter Notablass-Hebel wird nach unten gezogen
  SCENES.lever = (ctx, t, st, gt) => {
    const lt = t - K.k01.t0, pull = clamp(lt / (ev.pull - K.k01.t0)), a = lerp(-1.0, 0.95, ease.inCubic(pull));
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E1230'); g.addColorStop(1, '#05070F'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    glow(ctx, 540, 900, 900, '255,59,78', 0.1 + 0.1 * pull);
    ctx.save(); ctx.translate(540, 980); const z = 1 + 0.18 * pull; ctx.scale(z, z);
    rr(ctx, -330, -420, 660, 760, 40, '#1A1F3A'); rr(ctx, -300, -390, 600, 700, 30, '#10142E');
    ctx.fillStyle = C.red; ctx.font = font(52, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '8px'; ctx.fillText('NOTABLASS', 0, -330);
    ctx.letterSpacing = '0px'; ctx.fillStyle = C.gray; ctx.font = font(30, 800); ctx.fillText('NUR BEI DAMMBRUCH', 0, -280);
    rr(ctx, -40, 120, 80, 120, 14, '#2A3060'); rr(ctx, -140, 200, 280, 60, 20, '#252B52');
    ctx.save(); ctx.translate(0, 190); ctx.rotate(a);
    rr(ctx, -16, -330, 32, 340, 14, '#C9CEE6'); circle(ctx, 0, -340, 48, C.red); circle(ctx, -12, -354, 14, 'rgba(255,255,255,0.35)');
    ctx.restore(); circle(ctx, 0, 190, 26, '#3A4070');
    ctx.restore();
    // Hand/Arm der Figur am Rand
    figure(ctx, { x: 160 + 60 * pull, y: 1500, s: 1.35, arm: 'up', look: 1, wide: 0.5, sweat: 0.7, mouth: 'worry' });
    // Gefahr-Streifen
    ctx.fillStyle = `rgba(255,59,78,${0.1 + 0.25 * Math.abs(Math.sin(t * 7))})`; ctx.fillRect(0, 0, W, 14); ctx.fillRect(0, H - 14, W, 14);
  };
  // Dorf, in einem Haus brennt Licht, ein Schrei: rote Ringe
  SCENES.house = (ctx, t, st, gt) => {
    const z = 1 + 0.9 * ease.inOutQuad(clamp(gt / 2.4)), hx = 70 + 330 + 75, hy = 1260 + 50;
    ctx.save(); ctx.translate(hx, hy); ctx.scale(z, z); ctx.translate(-hx, -hy);
    valleyBase(ctx, t, gt, (i) => (i === 4 ? 1 : 0), 0.0);
    for (let r = 0; r < 4; r++) { const ph = (t * 1.6 + r * 0.25) % 1; ctx.strokeStyle = `rgba(255,59,78,${0.7 * (1 - ph)})`; ctx.lineWidth = 8 * (1 - ph) + 2; ctx.beginPath(); ctx.arc(hx, hy - 20, 30 + ph * 260, 0, TAU); ctx.stroke(); }
    ctx.restore(); ctx.fillStyle = 'rgba(2,4,14,0.25)'; ctx.fillRect(0, 0, W, H);
  };
  SCENES.vote = (ctx, t, st, gt) => {
    radio(ctx, t, { mode: 'idle', who: 'self', dim: 0.5, zoom: 1.05 + 0.04 * clamp(gt / 3) });
    stamp(ctx, t, ev.vote, 'B', '10 : 4 · NOTABLASS', C.red, 540, 960, 1.05, -0.08);
  };
  // Schleuse öffnet sich, Wasser schießt heraus
  SCENES.sluice = (ctx, t, st, gt) => {
    const o = t >= ev.open ? ease.outCubic(clamp((t - ev.open) / 0.5)) : 0;
    const z = 1.25 + 0.2 * clamp(gt / 1.6); ctx.fillStyle = C.skyTop; ctx.fillRect(-100, -100, W + 200, H + 200);
    ctx.save(); ctx.translate(640, 1180); ctx.scale(z, z); ctx.translate(-640, -1180);
    section(ctx, t, { level: 9.0 - 0.0 * o, open: o, danger: false, fig: false, flood: o * 0.8 });
    ctx.restore();
    for (let k = 0; k < 18; k++) { const ph = (t * 2.2 + k * 0.17) % 1, x = 620 + ph * 380, y = 1130 + Math.sin(ph * Math.PI) * -120 + (k % 5) * 12; circle(ctx, x, y, 4 + (k % 3) * 3, `rgba(200,225,255,${0.6 * o * (1 - ph)})`); }
  };
  SCENES.gauge = (ctx, t, st, gt) => {
    let a = 0; for (const e of [ev.lvl7, ev.lvl8, ev.lvl9]) if (t >= e) a = Math.max(a, 0.35 * Math.exp(-(t - e) * 5));
    gaugeBoard(ctx, t, level(t), a + (t >= ev.lvl9 ? 0.08 + 0.06 * Math.sin(t * 9) : 0));
  };
  SCENES.clock = (ctx, t, st, gt) => {
    sky(ctx, t, false); ctx.fillStyle = 'rgba(3,5,16,0.8)'; ctx.fillRect(0, 0, W, H);
    const m = minutes(t), hh = Math.floor((90 + m) / 60), mm = (90 + m) % 60, jump = t >= ev.clockJump, jit = jump ? Math.exp(-(t - ev.clockJump) * 6) * 26 : U.noise1(t * 30, 5) * 4;
    ctx.save(); ctx.translate(540 + U.noise1(t * 40, 4) * jit, 860); const s = 1 + 0.05 * clamp(gt / 2); ctx.scale(s, s);
    rr(ctx, -420, -170, 840, 340, 40, 'rgba(8,10,28,0.95)'); ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-420, -170, 840, 340, 40); ctx.stroke();
    ctx.fillStyle = C.red; ctx.shadowColor = C.red; ctx.shadowBlur = jump ? 50 : 20; ctx.font = font(230, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`${pad2(hh)}:${pad2(mm)}`, 0, 0);
    ctx.shadowBlur = 0; ctx.font = font(40, 800); ctx.letterSpacing = '8px'; ctx.fillText('BRUCH UM 03:12', 0, 250); ctx.restore();
    if (jump && t < ev.clockJump + 0.4) for (let k = 0; k < 8; k++) { ctx.fillStyle = k % 2 ? 'rgba(255,59,78,0.4)' : 'rgba(80,220,255,0.3)'; ctx.fillRect(0, (Math.sin(k * 91.7 + Math.floor(t * 24) * 13.3) * 0.5 + 0.5) * H, W, 10 + (k % 3) * 16); }
  };

  // ---------- Kontrollraum ----------
  function room(ctx, t, o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#151A3C'); g.addColorStop(1, '#0B0F26'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 120) ctx.fillRect(x, 0, 2, 1350); ctx.fillStyle = 'rgba(0,0,0,0.15)';
    rr(ctx, 0, 1350, W, H - 1350, 0, '#0A0C1E'); stroke(ctx, [[0, 1350], [W, 1350]], '#262C55', 6);
    // Fenster mit Regen
    rr(ctx, 90, 470, 300, 360, 10, '#05081A'); for (let k = 0; k < 14; k++) { const x = 100 + (k * 23) % 280, y = 480 + ((k * 61 + t * 900) % 340); stroke(ctx, [[x, y], [x - 6, y + 22]], 'rgba(150,190,255,0.5)', 2); }
    stroke(ctx, [[240, 470], [240, 830]], '#1B2148', 8); stroke(ctx, [[90, 650], [390, 650]], '#1B2148', 8);
    // Tür
    const dx = o.doorX ?? 640, sh = o.shake || 0;
    ctx.save(); ctx.translate(dx + U.noise1(t * 60, 7) * sh, 0);
    rr(ctx, -10, 640, 300, 720, 8, '#2A3060'); rr(ctx, 10, 660, 260, 690, 6, '#3A4278');
    rr(ctx, 50, 700, 180, 200, 6, '#262C58'); rr(ctx, 50, 960, 180, 330, 6, '#262C58');
    circle(ctx, 240, 1030, 15, '#C9CEE6');
    ctx.fillStyle = 'rgba(255,240,200,0.1)'; ctx.fillRect(10, 1340, 260, 10);
    ctx.restore();
    // Schreibtisch mit Funkgerät
    rr(ctx, 60, 1080, 380, 26, 6, '#2B3266'); stroke(ctx, [[90, 1106], [90, 1350]], '#1E2350', 12); stroke(ctx, [[410, 1106], [410, 1350]], '#1E2350', 12);
    rr(ctx, 200, 930, 120, 150, 18, '#1A1F3A'); rr(ctx, 215, 950, 90, 50, 8, '#2A0B12'); circle(ctx, 290, 940, 7, Math.sin(t * 6) > 0.4 ? C.red : '#2A2F55');
    // Deckenlampe
    stroke(ctx, [[540, 0], [540, 300]], '#05070F', 4); poly(ctx, [[480, 300], [600, 300], [570, 270], [510, 270]], '#1E2350'); glow(ctx, 540, 320, 700, '255,233,160', 0.12 + 0.02 * Math.sin(t * 20));
  }
  SCENES.door = (ctx, t, st, gt) => {
    let sh = 0; for (const e of ev.knocks) if (t >= e && t < e + 0.25) sh = Math.max(sh, 22 * Math.exp(-(t - e) * 14));
    const z = 1.35 + 0.25 * clamp(gt / 3); ctx.save(); ctx.translate(790, 1000); ctx.scale(z, z); ctx.translate(-790, -1000);
    room(ctx, t, { shake: sh }); ctx.restore();
    for (const e of ev.knocks) if (t >= e && t < e + 0.12) { ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(0, 0, W, H); }
  };
  // Funkgerät spricht (Kinderstimme): grün, Glitch
  SCENES.radio = (ctx, t, st, gt) => {
    const bt = st.cur, kid = bt.id === 'k10', g = t >= ev.crackle ? 1 : 0;
    const gl = kid ? 0.5 + 0.5 * Math.abs(Math.sin(t * 13)) : (t < ev.crackle ? 0 : Math.exp(-(t - ev.crackle) * 3) * 0.9 + (bt.id === 'k09' ? 0.3 : 0));
    radio(ctx, t, { mode: t < ev.crackle ? 'idle' : 'talk', who: 'other', glitch: gl, dim: t < ev.crackle ? 0.55 : 0.1, zoom: 1.05 + 0.1 * clamp((t - K.k08.t0) / 4), beat: kid ? bt : null });
    if (t >= ev.giggle && t < K.k10.t0) { glow(ctx, 540, 700, 600, '124,255,178', 0.18 * Math.abs(Math.sin(t * 20))); }
  };
  // Foto der Tochter, Kerze, Riss
  SCENES.daughter = (ctx, t, st, gt) => {
    ctx.fillStyle = '#05060E'; ctx.fillRect(0, 0, W, H);
    glow(ctx, 540, 860, 760, '255,200,120', 0.16 + 0.03 * Math.sin(t * 9));
    const z = 1 + 0.12 * clamp(gt / 2.2); ctx.save(); ctx.translate(540, 860); ctx.scale(z, z);
    rr(ctx, -300, -400, 600, 780, 18, '#3A2A1E'); rr(ctx, -270, -370, 540, 720, 10, '#20242F');
    // Kind: Kopf, Zöpfe, Kleid
    circle(ctx, 0, -150, 90, '#E3C8A8'); circle(ctx, -100, -130, 30, '#2A1A10'); circle(ctx, 100, -130, 30, '#2A1A10');
    ctx.fillStyle = '#2A1A10'; ctx.beginPath(); ctx.arc(0, -168, 94, Math.PI, TAU); ctx.fill();
    poly(ctx, [[-110, 330], [110, 330], [60, -40], [-60, -40]], '#7A2F3A');
    circle(ctx, -30, -150, 9, '#10142E'); circle(ctx, 30, -150, 9, '#10142E');
    stroke(ctx, [[-22, -108], [0, -98], [22, -108]], '#7A3030', 5);
    ctx.restore();
    // Riss quer über das Foto, wächst bei "tot"
    const c = clamp((t - K.k11.t0) / (K.k11.t1 - K.k11.t0));
    stroke(ctx, CRACK.slice(0, Math.floor(c * (CRACK.length - 1)) + 1).map((p) => [p[0] + 40, p[1] + 120]), '#000', 7);
    // Kerze
    rr(ctx, 90, 1330, 60, 150, 8, '#D8D2C0'); circle(ctx, 120, 1310 + Math.sin(t * 17) * 3, 18, '#FFD27A'); glow(ctx, 120, 1310, 160, '255,200,120', 0.45);
    ctx.fillStyle = C.gray; ctx.font = font(40, 800); ctx.textAlign = 'center'; ctx.letterSpacing = '6px'; ctx.fillText('† VOR 3 JAHREN', 540, 1560);
    ctx.fillStyle = `rgba(0,0,0,${0.55 * clamp((t - ev.tot) / 0.3)})`; ctx.fillRect(0, 0, W, H);
  };
  // Tür geht von innen auf, Silhouette mit leuchtenden Augen
  SCENES.doorOpen = (ctx, t, st, gt) => {
    const o = ease.inOutQuad(clamp((t - K.k13.t0 - 0.5) / (ev.doorEnd - K.k13.t0 - 0.6)));
    const z = 1.35 + 0.35 * o; ctx.save(); ctx.translate(790, 1000); ctx.scale(z, z); ctx.translate(-790, -1000);
    room(ctx, t, {});
    // Öffnung: dunkles Rot, Tür klappt auf
    const dx = 640; ctx.save(); ctx.beginPath(); ctx.rect(dx - 10, 640, 300, 720); ctx.clip();
    ctx.fillStyle = '#12020A'; ctx.fillRect(dx - 10, 640, 300, 720);
    glow(ctx, dx + 140, 1000, 380, '255,59,78', 0.3 * o);
    if (o > 0.45) { const a = clamp((o - 0.45) / 0.4); ctx.globalAlpha = a; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(dx + 140, 1040, 46, 60, 0, 0, TAU); ctx.fill(); poly(ctx, [[dx + 70, 1340], [dx + 210, 1340], [dx + 180, 1090], [dx + 100, 1090]], '#000'); circle(ctx, dx + 122, 1030, 6 + 3 * a, '#FFF'); circle(ctx, dx + 158, 1030, 6 + 3 * a, '#FFF'); ctx.globalAlpha = 1; }
    ctx.restore();
    const w = 300 * (1 - o); if (w > 2) { ctx.fillStyle = '#3A4278'; poly(ctx, [[dx - 10, 640], [dx - 10 + w, 650 + 40 * o], [dx - 10 + w, 1340 - 40 * o], [dx - 10, 1360]], '#3A4278'); }
    ctx.restore();
  };
  // ---------- Nacht 6: neue Szenen ----------
  const rnd6 = U.mulberry32(66);
  const TALLY = Array.from({ length: 170 }, (_, i) => ({ g: Math.floor(i / 5), k: i % 5, jx: (rnd6() - 0.5) * 5, jy: (rnd6() - 0.5) * 5 }));
  const wob = (t, s) => U.noise1(t * 30, s);

  // Handy mit Nachricht der toten Tochter
  SCENES.phone = (ctx, t, st, gt) => {
    ctx.fillStyle = '#05070F'; ctx.fillRect(0, 0, W, H);
    const lt = t - K.k01.t0, buzz = lt < 0.6 ? 9 : 2;
    glow(ctx, 540, 900, 900, '255,59,78', 0.1 + 0.06 * Math.sin(t * 6));
    ctx.save(); ctx.translate(540 + wob(t, 6) * buzz, 960 + wob(t, 7) * buzz); const z = 1 + 0.06 * clamp(gt / 3); ctx.scale(z, z);
    rr(ctx, -330, -620, 660, 1240, 70, '#161A33'); rr(ctx, -306, -596, 612, 1192, 54, '#0B0E24');
    rr(ctx, -306, -596, 612, 140, 54, '#141A3C'); circle(ctx, -230, -526, 38, '#3A2A3A'); circle(ctx, -230, -534, 14, '#E3C8A8'); poly(ctx, [[-258, -496], [-202, -496], [-212, -520], [-248, -520]], '#7A2F3A');
    ctx.fillStyle = C.white; ctx.font = font(36, 800); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('Lea', -170, -540);
    const dead = t >= K.k02.t0; ctx.fillStyle = dead ? C.red : C.gray; ctx.font = font(24, 700); ctx.fillText(dead ? '† SEIT 3 JAHREN' : 'zuletzt online: jetzt', -170, -500);
    const msg = 'Papa, komm nicht nach Hause.', n = Math.min(msg.length, Math.floor(lt * 22));
    const w = 500; rr(ctx, -280, -330, w, 130, 30, '#2B3068'); ctx.fillStyle = C.white; ctx.font = font(36, 700); ctx.fillText(msg.slice(0, n) + (n < msg.length ? '▍' : ''), -250, -265, w - 60);
    if (dead) { const a = clamp((t - K.k02.t0) / 0.3); ctx.globalAlpha = a; rr(ctx, -280, -150, w, 100, 30, '#2B3068'); ctx.fillStyle = C.red; ctx.fillText('Er wartet im Haus.', -250, -100); ctx.globalAlpha = 1; }
    ctx.fillStyle = C.gray; ctx.font = font(22, 700); ctx.textAlign = 'center'; ctx.fillText('03:02', 0, 560);
    ctx.restore();
    for (let y = 0; y < H; y += 6) { ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, y, W, 2); }
  };

  // Treppe am Damm: Figur rennt abwärts, Wasser donnert links
  SCENES.stairs = (ctx, t, st, gt) => {
    sky(ctx, t, true);
    const lt = t - K.k04.t0, sp = 520 + 160 * clamp(lt / 6), off = (lt * sp) % 120;
    ctx.fillStyle = 'rgba(3,5,16,0.35)'; ctx.fillRect(0, 0, W, H);
    // Staumauer-Wand im Hintergrund (Beton), Wasserfall links
    poly(ctx, [[0, 300], [1080, 700], [1080, 2100], [0, 2100]], C.concreteDark);
    for (let k = 0; k < 9; k++) stroke(ctx, [[0, 500 + k * 220 - off * 0.5], [1080, 900 + k * 220 - off * 0.5]], 'rgba(20,26,64,0.4)', 4);
    // Stufen laufen diagonal nach unten-links, Figur bleibt in der Bildmitte
    for (let i = -3; i < 16; i++) { const x = 1200 - i * 120 + off, y = 760 + (1200 - x) * 0.5; poly(ctx, [[x, y], [x + 120, y], [x + 120, y + 70], [x, y + 70]], i % 2 ? '#8A93BE' : '#737DA8'); stroke(ctx, [[x, y], [x + 120, y]], '#BFC6E4', 6); }
    ctx.save(); ctx.translate(620, 1010 + Math.abs(Math.sin(lt * 9)) * -14); ctx.rotate(0.45);
    figure(ctx, { x: 0, y: 0, s: 1.05, run: lt * 2.4, arm: 'up', look: 1, wide: 0.8, mouth: 'o', sweat: 0.6 }); ctx.restore();
    // Wassermassen links unten, Gischt
    ctx.save(); ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.moveTo(0, 1500 - lt * 20);
    for (let x = 0; x <= 520; x += 20) ctx.lineTo(x, 1500 - lt * 20 + Math.sin(x * 0.04 + t * 9) * 26); ctx.lineTo(520, 2100); ctx.lineTo(0, 2100); ctx.closePath(); ctx.fillStyle = '#2D6FD4'; ctx.fill(); ctx.restore();
    for (let k = 0; k < 24; k++) { const ph = (t * 2.6 + k * 0.11) % 1; circle(ctx, ((k * 97 + t * 60) % 560), 1480 - ph * 520, 4 + (k % 4) * 3, `rgba(200,225,255,${0.7 * (1 - ph)})`); }
    // Tempo-Streifen
    for (let k = 0; k < 14; k++) { const y = ((k * 211 + t * 900) % H), x = (k * 331) % W; stroke(ctx, [[x, y], [x - 140, y + 70]], 'rgba(220,230,255,0.28)', 3); }
    // Titelkarte "10 Minuten vorher"
    if (lt < 0.7) { const a = lt < 0.4 ? 1 : 1 - (lt - 0.4) / 0.3; ctx.save(); ctx.globalAlpha = a * 0.9; ctx.fillStyle = '#020309'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = C.red; ctx.font = font(120, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('RENN', 540, 860); ctx.fillStyle = C.white; ctx.font = font(70, 800); ctx.fillText('NACH OBEN', 540, 990); ctx.restore(); }
  };

  // Dorfstraße: rennen, am Ende leuchtet ein Fenster (deins)
  SCENES.street = (ctx, t, st, gt) => {
    sky(ctx, t, true); ctx.fillStyle = 'rgba(3,5,16,0.4)'; ctx.fillRect(0, 0, W, H);
    const lt = t - K.k05.t0, sp = lt < ev.window - K.k05.t0 - 2.2 ? 700 : 120, off = (lt * 520) % 600;
    mountains(ctx, 1000, lt * 0.4);
    poly(ctx, [[0, 1330], [1080, 1330], [1080, 2100], [0, 2100]], C.ground); stroke(ctx, [[0, 1360], [1080, 1360]], C.road, 90);
    for (let i = -1; i < 4; i++) { const x = i * 600 - off + 120, hh = 330 + (i % 2) * 90; rr(ctx, x, 1330 - hh, 360, hh, 8, '#171C4C'); poly(ctx, [[x - 20, 1330 - hh], [x + 180, 1330 - hh - 110], [x + 380, 1330 - hh]], '#222A68'); for (let w = 0; w < 2; w++) rr(ctx, x + 50 + w * 170, 1330 - hh + 70, 80, 90, 6, '#0C1030'); }
    // dein Haus kommt von rechts ins Bild, Fenster leuchtet
    const hx = 1080 - 640 * ease.outCubic(clamp((lt - 3.0) / 3.5)), lit = t >= K.k05.segs[2][0] - 0.2;
    rr(ctx, hx, 960, 460, 370, 10, '#1D2458'); poly(ctx, [[hx - 30, 960], [hx + 230, 800], [hx + 490, 960]], '#2B3475'); rr(ctx, hx + 70, 1100, 110, 120, 8, lit ? C.yellow : '#0C1030'); if (lit) glow(ctx, hx + 125, 1160, 420, '255,200,46', 0.55); rr(ctx, hx + 300, 1130, 100, 200, 6, '#12163A');
    const fy = 1350 + Math.abs(Math.sin(lt * 10)) * -16, fx = lt < 3.5 ? 360 : lerp(360, 220, clamp((lt - 3.5) / 3));
    figure(ctx, { x: fx, y: fy, s: 0.95, run: lt * 2.6, arm: 'down', look: 1, wide: 0.5 });
    for (let k = 0; k < 16; k++) { const y = (k * 137 + t * 1100) % H; stroke(ctx, [[(k * 281) % W, y], [(k * 281) % W - 18, y + 70]], 'rgba(150,190,255,0.3)', 2); }
  };

  // Küche: Tochter am Tisch, Fenster, tropfende Lampe. Nahaufnahme und Wasser ab k09
  function kitchenBase(ctx, t, o) {
    const { close = 0, water = 0 } = o;
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#171B40'); g.addColorStop(1, '#0A0C1E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    rr(ctx, 90, 420, 330, 420, 12, '#05081A'); circle(ctx, 250, 520, 46, '#E8ECFF'); stroke(ctx, [[255, 420], [255, 840]], '#1B2148', 8); stroke(ctx, [[90, 640], [420, 640]], '#1B2148', 8);
    rr(ctx, 0, 1380, W, H - 1380, 0, '#0A0C1E'); stroke(ctx, [[0, 1380], [W, 1380]], '#262C55', 6);
    // Tisch + Stuhl
    rr(ctx, 200, 1180, 700, 36, 10, '#3A2A3A'); stroke(ctx, [[250, 1216], [250, 1620]], '#2A1E2A', 18); stroke(ctx, [[850, 1216], [850, 1620]], '#2A1E2A', 18);
    // Tochter hinter dem Tisch
    const z = 1 + close * 0.7; ctx.save(); ctx.translate(560, 1000 + close * 160); ctx.scale(z, z);
    poly(ctx, [[-120, 220], [120, 220], [70, -30], [-70, -30]], '#7A2F3A');
    circle(ctx, 0, -130, 90, '#E3C8A8'); circle(ctx, -100, -110, 30, '#2A1A10'); circle(ctx, 100, -110, 30, '#2A1A10');
    ctx.fillStyle = '#2A1A10'; ctx.beginPath(); ctx.arc(0, -148, 94, Math.PI, TAU); ctx.fill();
    const pale = 0.55 + 0.1 * Math.sin(t * 3); circle(ctx, -30, -130, 9 + close * 3, '#10142E'); circle(ctx, 30, -130, 9 + close * 3, '#10142E');
    stroke(ctx, [[-22, -88], [0, -82], [22, -88]], '#7A3030', 5);
    for (let k = 0; k < 4; k++) { const dy = ((t * 70 + k * 40) % 160); circle(ctx, -50 + k * 33, -60 + dy, 4, `rgba(150,200,255,${0.6 * (1 - dy / 160)})`); }
    ctx.restore();
    rr(ctx, 200, 1180, 700, 36, 10, '#3A2A3A');
    // Lampe, schwingend
    const sw = Math.sin(t * 1.7) * 0.05; ctx.save(); ctx.translate(540, 0); ctx.rotate(sw); stroke(ctx, [[0, 0], [0, 360]], '#05070F', 4); poly(ctx, [[-70, 400], [70, 400], [40, 340], [-40, 340]], '#2A3070'); ctx.restore();
    glow(ctx, 540 + Math.sin(sw) * 360, 420, 760, '255,233,160', 0.12 + 0.02 * Math.sin(t * 19));
    if (water > 0) { const top = lerp(2100, 280, ease.inCubic(water)); ctx.save(); ctx.globalAlpha = 0.78; ctx.beginPath(); ctx.moveTo(0, top); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, top + Math.sin(x * 0.02 + t * 6) * 14); ctx.lineTo(W, 2200); ctx.lineTo(0, 2200); ctx.closePath(); const wg = ctx.createLinearGradient(0, top, 0, 2000); wg.addColorStop(0, '#3A7BE0'); wg.addColorStop(1, '#10275F'); ctx.fillStyle = wg; ctx.fill(); ctx.restore(); stroke(ctx, Array.from({ length: 55 }, (_, k) => [k * 20, top + Math.sin(k * 20 * 0.02 + t * 6) * 14]), C.foam, 5); }
  }
  SCENES.kitchen = (ctx, t, st, gt) => {
    const close = st.cur.id === 'k09' ? ease.inOutQuad(clamp(gt / 1.6)) : 0;
    kitchenBase(ctx, t, { close, water: st.cur.id === 'k09' && t > ev.drown ? clamp((t - ev.drown) / 2) * 0.12 : 0 });
    if (st.cur.id === 'k06') { ctx.fillStyle = `rgba(2,4,14,${0.35 - 0.3 * clamp(gt / 1.2)})`; ctx.fillRect(0, 0, W, H); }
  };

  // Wand voller Striche, es werden mehr
  SCENES.tally = (ctx, t, st, gt) => {
    ctx.fillStyle = '#1A1D34'; ctx.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 140) stroke(ctx, [[0, y], [W, y]], '#12142A', 4);
    const lt = gt, n = Math.floor(ease.outCubic(clamp(lt / 1.6)) * TALLY.length), z = 1 + 0.25 * clamp(lt / 2.5);
    ctx.save(); ctx.translate(540, 980); ctx.scale(z, z); ctx.translate(-540, -980);
    const cols = 8;
    for (let i = 0; i < n; i++) { const p = TALLY[i], gx = 120 + (p.g % cols) * 115, gy = 450 + Math.floor(p.g / cols) * 150, x = gx + p.k * 16 + p.jx;
      if (p.k < 4) stroke(ctx, [[x, gy + p.jy], [x + 2, gy + 90 + p.jy]], 'rgba(235,238,255,0.85)', 5); else stroke(ctx, [[gx - 8, gy + 80], [gx + 72, gy + 10]], 'rgba(255,90,100,0.95)', 5); }
    ctx.restore();
    ctx.save(); ctx.fillStyle = C.red; ctx.font = font(170, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = C.red; ctx.shadowBlur = 30; ctx.fillText(String(Math.min(143, Math.floor(n * 0.85))), 540, 1580); ctx.restore();
    const v = ctx.createRadialGradient(540, 960, 300, 540, 960, 1100); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  };

  // Spiegelung im Fenster: Helm ohne Licht, kein Schatten
  SCENES.mirror = (ctx, t, st, gt) => {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B0F26'); g.addColorStop(1, '#05060E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const z = 1 + 0.18 * clamp((t - K.k08.t0) / 4); ctx.save(); ctx.translate(540, 980); ctx.scale(z, z); ctx.translate(-540, -980);
    rr(ctx, 170, 330, 740, 1050, 14, '#030512'); const gl = ctx.createLinearGradient(170, 330, 910, 1380); gl.addColorStop(0, 'rgba(120,150,255,0.18)'); gl.addColorStop(1, 'rgba(20,30,80,0.05)'); rr(ctx, 170, 330, 740, 1050, 14, gl);
    stroke(ctx, [[540, 330], [540, 1380]], '#1B2148', 10); stroke(ctx, [[170, 855], [910, 855]], '#1B2148', 10);
    ctx.save(); ctx.beginPath(); ctx.rect(170, 330, 740, 1050); ctx.clip(); ctx.globalAlpha = 0.85; if (t >= ev.shadow - 0.3) { const gk = clamp((t - ev.shadow + 0.3) / 0.8); for (let q = 0; q < 8; q++) { const gx = 250 + (q % 4) * 195 + (q > 3 ? 95 : 0), gy = 760 + Math.floor(q / 4) * 330; ctx.globalAlpha = 0.35 * gk; figure(ctx, { x: gx, y: gy, s: 0.5, lampOn: false, look: 0, wide: 0.6, mouth: 'worry' }); } ctx.globalAlpha = 0.85; }
    figure(ctx, { x: 540, y: 1350, s: 1.7, lampOn: false, look: 0, wide: 0.9, mouth: 'worry' }); ctx.restore();
    ctx.restore();
    // Boden mit Lichtkegel, Stuhl hat Schatten, Figur nicht
    poly(ctx, [[0, 1500], [W, 1500], [W, H], [0, H]], '#07091A'); glow(ctx, 540, 1640, 480, '255,233,160', 0.16);
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.ellipse(800, 1700, 120, 26, 0, 0, TAU); ctx.fill(); rr(ctx, 770, 1520, 60, 160, 6, '#2A1E2A');
    if (t >= ev.shadow) { ctx.fillStyle = `rgba(255,59,78,${0.35 * Math.exp(-(t - ev.shadow) * 3)})`; ctx.fillRect(0, 0, W, H); }
    const v = ctx.createRadialGradient(540, 960, 320, 540, 960, 1100); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  };

  // Hand streckt sich zur Kamera
  SCENES.hand = (ctx, t, st, gt) => {
    ctx.fillStyle = '#05060E'; ctx.fillRect(0, 0, W, H); glow(ctx, 540, 960, 900, t < K.k02.t0 ? '255,150,60' : '255,59,78', t < K.k02.t0 ? 0.32 : 0.14);
    const lt = gt, k = ease.inCubic(clamp(lt / (t < K.k03.t0 ? 3.4 : 2.0))), big = t < K.k03.t0, sc = big ? 1.0 + 0.6 * k : 0.5 + 1.1 * k;
    ctx.save(); ctx.translate(big ? 540 : 560 - 60 * (1 - k), big ? 1020 - 100 * k : 1200 - 260 * k); ctx.scale(sc, sc); ctx.rotate(-0.2 + 0.2 * k);
    ctx.fillStyle = '#E3C8A8'; ctx.beginPath(); ctx.ellipse(0, 0, 150, 190, 0, 0, TAU); ctx.fill();
    for (let f = 0; f < 5; f++) { const a = -0.7 + f * 0.36, len = f === 0 ? 110 : 150 + (f === 2 ? 30 : 0); ctx.save(); ctx.translate(Math.sin(a) * 110, -Math.cos(a) * 150); ctx.rotate(a); rr(ctx, -27, -len, 54, len + 20, 26, '#E3C8A8'); ctx.restore(); }
    rr(ctx, -140, 150, 280, 420, 24, '#7A2F3A');
    for (let d = 0; d < 6; d++) { const dy = ((t * 120 + d * 90) % 340); circle(ctx, -80 + d * 32, 40 + dy, 6, `rgba(120,180,255,${0.7 * (1 - dy / 340)})`); }
    ctx.restore();
    ecg(ctx, t, 1700, '#FF3B4E');
  };

  // Wasser steht im Raum (Küche läuft voll)
  SCENES.flood = (ctx, t, st, gt) => {
    const lt = gt; kitchenBase(ctx, t, { close: 0, water: clamp(lt / 1.4) });
    ctx.fillStyle = `rgba(255,40,60,${0.12 + 0.12 * Math.abs(Math.sin(t * 9))})`; ctx.fillRect(0, 0, W, H);
  };

  SCENES.radio = (ctx, t, st, gt) => { radio(ctx, t, { mode: 'talk', who: 'self', glitch: 0.35 + 0.3 * Math.abs(Math.sin(t * 5)), beat: st.cur, zoom: 1 + 0.08 * clamp(gt / 3) }); };
  const HELMS = Array(9).fill('PEGELWÄRTER');
  SCENES.helmets = (ctx, t, st, gt) => {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#12163A'); g.addColorStop(1, '#05060E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let y = 300; y < H; y += 200) stroke(ctx, [[0, y], [W, y]], '#0E1130', 4);
    const z = 1 + 0.12 * clamp(gt / 4); ctx.save(); ctx.translate(540, 980); ctx.scale(z, z); ctx.translate(-540, -980);
    for (let i = 0; i < 9; i++) {
      const row = Math.floor(i / 3), col = i % 3, x = 220 + col * 320, y = 440 + row * 300, appear = clamp((t - st.cur.t0 - 0.08 * i) / 0.25);
      if (appear <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(ease.outBack(appear, 1.8), ease.outBack(appear, 1.8));
      stroke(ctx, [[0, -150], [0, -100]], '#2A3070', 6);
      ctx.beginPath(); ctx.arc(0, 0, 110, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = '#F2C230'; ctx.fill();
      rr(ctx, -128, -6, 256, 26, 10, '#C99A1C'); rr(ctx, -22, -92, 44, 40, 10, '#FFF2B0');
      const lit = Math.sin(t * 2.2 + i) > -0.2; if (lit) glow(ctx, 0, -70, 150, '255,230,140', 0.4);
      const tg = t >= K.k07.segs[1][0]; if (tg) { rr(ctx, -110, 40, 220, 58, 10, '#E8ECFF'); ctx.fillStyle = '#10143A'; ctx.font = font(27, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(HELMS[i], 0, 70); }
      ctx.restore();
    }
    ctx.restore();
    const v = ctx.createRadialGradient(540, 960, 300, 540, 960, 1100); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  };

  SCENES.ask = (ctx, t, st, gt) => {
    kitchenBase(ctx, t, { close: 0, water: 0.93 });
    ctx.fillStyle = 'rgba(3,5,16,0.62)'; ctx.fillRect(0, 0, W, H);
    const lastHeart = S.heart.filter((x) => x <= t).pop(), hp = lastHeart !== undefined ? Math.exp(-(t - lastHeart) * 7) : 0;
    glow(ctx, 540, 960, 800, '255,59,78', 0.05 + 0.18 * hp);
  };

  // ---------- Kamera ----------
  function camera(ctx, t, g) {
    const gt = t - g.t0, pop = 1 + 0.05 * Math.exp(-gt * 9), drift = 1 + 0.012 * Math.min(gt, 6);
    const z = pop * drift; ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
    let k = 0;
    k = ({ phone: 7, stairs: 6, hand: 8, flood: 14, house: 6, radio: 4, helmets: 3 })[g.scene] || 0;
    for (const e of [ev.da, ev.window, ev.shadow, ev.drown, ev.clockJump, ev.flood]) if (t >= e && t < e + 0.6) k += Math.exp(-(t - e) * 7) * 20;
    if (k > 0) { ctx.translate(U.noise1(t * 38, 1) * k, U.noise1(t * 38, 2) * k); ctx.rotate(U.noise1(t * 20, 3) * k * 0.0009); }
  }

  // ---------- Anzeige (HUD) ----------
  function hud(ctx, t, st) {
    const loc = LOC[st.sc] || 'STAUMAUER', x = 56, y = 212;
    ctx.save(); ctx.textBaseline = 'alphabetic';
    if (Math.sin(t * 3.2) > -0.3) circle(ctx, x + 8, y - 4, 7, C.red);
    ctx.fillStyle = C.gray; ctx.font = font(21, 800); ctx.textAlign = 'left'; ctx.letterSpacing = '3px'; ctx.fillText(S.SERIES, x + 26, y + 2);
    const mins = 90 + minutes(t), tt = `${pad2(Math.floor(mins / 60))}:${pad2(mins % 60)}`;
    ctx.letterSpacing = '0px'; ctx.fillStyle = mins >= 191 ? C.red : C.white; ctx.font = font(66, 800); ctx.fillText(tt, x, y + 72);
    const tw = ctx.measureText(tt).width; ctx.fillStyle = C.gray; ctx.font = font(26, 800); ctx.fillText('UHR', x + tw + 10, y + 72);
    ctx.font = font(20, 700); ctx.letterSpacing = '3px'; ctx.fillText(loc, x, y + 104);
    const rx = W - 56; ctx.textAlign = 'right';
    const lv = level(t), pegel = false;
    const label = pegel ? 'PEGEL' : 'BRUCH UM', val = pegel ? fmt1(lv) + ' M' : '03:12', col = pegel && lv < 7.5 ? C.yellow : C.red;
    const blink = col === C.red ? (Math.sin(t * 8) > -0.2 ? 1 : 0.35) : 1;
    ctx.fillStyle = C.gray; ctx.font = font(20, 800); ctx.letterSpacing = '3px'; ctx.fillText(label, rx, y + 2);
    ctx.globalAlpha = blink; ctx.fillStyle = col; ctx.letterSpacing = '0px'; ctx.font = font(66, 800); ctx.fillText(val, rx, y + 72);
    ctx.restore();
  }
  const BASE_Y = Math.round(H * 0.735);
  function captions(ctx, t) {
    let cap = null;
    for (const b of B) if (b.caps) for (const c of b.caps) { const end = c === b.caps[b.caps.length - 1] ? Math.min(b.t1 + 0.32, (B[B.indexOf(b) + 1] || { t0: 1e9 }).t0 - 0.02) : c.end + 0.25; if (t >= c.t && t < end) cap = c; }
    if (!cap) return;
    const a = clamp((t - cap.t) / 0.12), sc = 0.86 + 0.14 * ease.outBack(a, 2.2);
    const words = cap.text.split(' ').map((w) => ({ txt: w.replace(/\*/g, ''), hl: w.includes('*') }));
    let size = 104; ctx.save(); ctx.textBaseline = 'alphabetic';
    const fit = (sz) => { ctx.font = font(sz, 800); return words.reduce((s, w) => s + ctx.measureText(w.txt + ' ').width, 0) - ctx.measureText(' ').width; };
    while (fit(size) > W - 130 && size > 62) size -= 4;
    let lines = [words];
    if (fit(size) > W - 130) { size = 84; ctx.font = font(size, 800); lines = [[]]; let lw = 0; const sp = ctx.measureText(' ').width; for (const w of words) { const ww = ctx.measureText(w.txt).width; if (lines[lines.length - 1].length && lw + sp + ww > W - 130) { lines.push([]); lw = 0; } const L = lines[lines.length - 1]; lw += (L.length ? sp : 0) + ww; L.push(w); } }
    ctx.translate(W / 2, BASE_Y); ctx.scale(sc, sc); ctx.globalAlpha = a; ctx.letterSpacing = '1px'; ctx.font = font(size, 800); ctx.textAlign = 'left';
    lines.forEach((ln, li) => {
      const wsp = ctx.measureText(' ').width, tw = ln.reduce((s, w) => s + ctx.measureText(w.txt).width, 0) + wsp * (ln.length - 1);
      let x = -tw / 2; const y = li * (size * 1.08);
      ln.forEach((w) => {
        ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(4,6,20,0.92)'; ctx.lineWidth = size * 0.17; ctx.strokeText(w.txt, x, y);
        if (w.hl) { ctx.shadowColor = 'rgba(255,200,46,0.6)'; ctx.shadowBlur = 24; }
        ctx.fillStyle = w.hl ? C.yellow : C.white; ctx.fillText(w.txt, x, y); ctx.shadowBlur = 0;
        x += ctx.measureText(w.txt).width + wsp;
      });
    });
    ctx.restore();
  }

  // ---------- Abschlussbild: A/B (nur am Ende) + Aufruf zum Kommentieren ----------
  function askPanel(ctx, t) {
    const b = K.k13, sA = b.segs[1][0] - 0.05, sB = b.segs[3][0] - 0.05, sC = b.segs[5][0] - 0.05;
    const item = (y, key, txt, col, ph, t0) => {
      if (t < t0) return; const k = ease.outBack(clamp((t - t0) / 0.4), 1.8);
      const pz = 1 + 0.025 * Math.max(0, Math.sin(t * 3.2 + ph)); ctx.save(); ctx.translate(540, y); ctx.scale(k * pz, k * pz);
      rr(ctx, -440, -64, 880, 128, 30, 'rgba(8,11,32,0.92)'); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-440, -64, 880, 128, 30); ctx.stroke();
      rr(ctx, -410, -40, 80, 80, 20, col); ctx.fillStyle = '#10143A'; ctx.font = font(60, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(key, -370, 4);
      ctx.fillStyle = C.white; ctx.font = font(50, 800); ctx.textAlign = 'left'; ctx.fillText(txt, -300, 4);
      ctx.restore();
    };
    item(520, 'A', 'IHR DEN HELM GEBEN', C.yellow, 0, sA); item(670, 'B', 'DIE LAMPE ANMACHEN', C.red, Math.PI, sB);
    if (t >= sC) {
      const k = ease.outBack(clamp((t - sC) / 0.4), 1.8), pz = 1 + 0.04 * Math.max(0, Math.sin(t * 5));
      ctx.save(); ctx.translate(540, 880); ctx.scale(k * pz, k * pz);
      rr(ctx, -460, -70, 920, 140, 70, C.yellow); ctx.fillStyle = '#10143A'; ctx.font = font(40, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('SCHREIB A ODER B IN DIE KOMMENTARE ↓', 0, 4); ctx.restore();
      ctx.save(); ctx.globalAlpha = clamp((t - sC - 0.6) / 0.4); ctx.textAlign = 'center'; ctx.fillStyle = C.gray; ctx.font = font(34, 700);
      ctx.fillText('Ihr entscheidet, wie Nacht 8 beginnt.', 540, 1010); ctx.restore();
    }
  }

  Studio.film({
    draw(ctx, t) {
      const st = state(t), g = groupAt(t), gt = t - g.t0;
      ctx.save(); camera(ctx, t, g);
      (SCENES[g.scene] || SCENES.crown)(ctx, t, st, gt);
      ctx.restore();
      for (const [e, col, a] of [[ev.da, '255,255,255', 0.6], [ev.window, '255,200,46', 0.45], [ev.shadow, '255,40,60', 0.5], [ev.drown, '120,180,255', 0.55], [ev.clockJump, '255,255,255', 0.6], [ev.flood, '255,40,60', 0.6]])
        if (t >= e && t < e + 0.4) { ctx.fillStyle = `rgba(${col},${a * Math.exp(-(t - e) * 10)})`; ctx.fillRect(0, 0, W, H); }
      if (g.scene === 'ask') askPanel(ctx, t);
      hud(ctx, t, st);
      captions(ctx, t);
    },
    post: { paper: 0, vignette: 0.34, grain: 0.06 },
    fadeOut: 0.5,
  });
})();
