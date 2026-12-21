// FILM — "Der Staudamm" (Nacht 1). Jedes Bild ist eine reine Funktion von t.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H, B = S.B, ev = S.ev;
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

  // ---------- Zustand der Anzeige (Uhr, Pegel, Countdown) ----------
  const groupAt = (t) => { let g = S.groups[0]; for (const x of S.groups) if (t >= x.t0) g = x; return g; };
  function state(t) {
    let i = 0; for (let k = 0; k < B.length; k++) if (t >= B[k].t0) i = k;
    const cur = B[i], nxt = B[i + 1];
    const u = nxt ? clamp((t - cur.t0) / (nxt.t0 - cur.t0)) : 1;
    let m = nxt ? lerp(cur.m, nxt.m, u) : cur.m;
    let p = nxt ? lerp(cur.p, nxt.p, u) : cur.p;
    const sc = cur.scene;
    const resA = S.TL.beats.find((b) => b.id === 'b18');
    if (sc === 'resA') p = lerp(6.0, 4.1, ease.inOutQuad(clamp((t - resA.t0) / (resA.t1 - resA.t0 + 0.4))));
    if (sc === 'resB') p = 6.0;
    let cd = null; // Sekunden bis zum Bruch
    if (sc === 'limit') cd = Math.max(0, (18 - m) * 60);
    if (sc === 'optA' || sc === 'optB') cd = Math.max(0, (18 - m) * 60);
    if (sc === 'face') cd = 10 * (1 - clamp((t - ev.countStart) / (ev.countEnd - ev.countStart)));
    return { i, cur, m, p, cd, sc, lt: t - cur.t0 };
  }
  const LOC = { hook: 'STAUMAUER', sky: 'KRONE', dam: 'STAUMAUER', valley: 'TAL', gauge: 'PEGELHAUS', cam: 'KAMERA 3', cam2: 'KAMERA 3', limit: 'STAUMAUER', optA: 'SCHLEUSE', optB: 'STAUMAUER', face: 'PEGELHAUS', resA: 'SCHLEUSE', resB: 'STAUMAUER', teaser: 'KAMERA 3', ask: 'STAUMAUER' };

  // ---------- Himmel, Berge ----------
  function sky(ctx, t, moon = true) {
    const g = ctx.createLinearGradient(0, 0, 0, H * 0.75);
    g.addColorStop(0, C.skyTop); g.addColorStop(0.6, C.skyMid); g.addColorStop(1, C.skyLow);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (const s of STARS) { const a = 0.45 + 0.4 * Math.sin(t * 1.6 + s.ph); ctx.fillStyle = `rgba(230,236,255,${a})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill(); }
    if (moon) { glow(ctx, 830, 330, 260, '170,190,255', 0.28); circle(ctx, 830, 330, 58, '#E8ECFF'); circle(ctx, 812, 318, 11, 'rgba(160,170,210,0.45)'); circle(ctx, 848, 346, 8, 'rgba(160,170,210,0.4)'); }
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
    const { x, y, s = 1, look = 0, wide = 0, arm = 'down', bob = 0, sweat = 0, mouth = 'flat', lampOn = true, flip = 1 } = o;
    ctx.save(); ctx.translate(x, y + bob); ctx.scale(s * flip, s);
    const L = (pts, col, lw) => stroke(ctx, pts, col, lw);
    // Beine
    L([[-14, -150], [-20, 0]], '#0A0D1E', 13); L([[14, -150], [20, 0]], '#0A0D1E', 13);
    ctx.fillStyle = '#0A0D1E'; ctx.beginPath(); ctx.ellipse(-24, 0, 16, 7, 0, 0, TAU); ctx.ellipse(24, 0, 16, 7, 0, 0, TAU); ctx.fill();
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
    poly(ctx, [[690, 1250], [1080, 1296], [1080, 1920], [0, 1920], [0, 1250]], C.ground);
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
    poly(ctx, [[0, 1250], [470, 1250], [470, 1920], [0, 1920]], C.ground);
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
  }

  // ---------- Szenen ----------
  const SCENES = {};
  SCENES.hook = (ctx, t, st, lt) => section(ctx, t, { level: st.p, figArm: 'think', figLook: -1 });
  SCENES.limit = (ctx, t, st, lt) => section(ctx, t, { level: st.p, figArm: 'up', par: 1 });
  SCENES.optA = (ctx, t, st, lt) => section(ctx, t, { level: lerp(5.6, 5.3, clamp(lt / 6)), open: ease.outCubic(clamp(lt / 1.6)), flood: ease.outCubic(clamp((lt - 1.5) / 3)), figArm: 'point', figLook: 1 });
  SCENES.optB = (ctx, t, st, lt) => section(ctx, t, { level: st.p, crack: clamp(lt / 3.5) * 0.55, figArm: 'think' });
  SCENES.resA = (ctx, t, st, lt) => section(ctx, t, { level: st.p, open: 1, flood: 1, danger: false, figArm: 'down' });
  SCENES.resB = (ctx, t, st, lt) => {
    const k = clamp((t - (ev.crack - 1.4)) / 1.4), post = t >= ev.crack ? clamp((t - ev.crack) / 0.5) : 0;
    section(ctx, t, { level: 6.0, crack: 0.5 + k * 0.5, figArm: 'up' });
    if (post > 0 || k > 0) { ctx.save(); ctx.fillStyle = `rgba(255,59,78,${0.1 + 0.08 * Math.sin(t * 14)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  };
  SCENES.ask = (ctx, t, st, lt) => { section(ctx, t, { level: 5.2, danger: false, figArm: 'think' }); ctx.fillStyle = 'rgba(5,9,24,0.62)'; ctx.fillRect(0, 0, W, H); };

  SCENES.sky = (ctx, t, st, lt, gt) => {
    sky(ctx, t);
    mountains(ctx, 1160, gt * 0.2);
    poly(ctx, [[0, 1290], [1080, 1250], [1080, 1920], [0, 1920]], C.ground);
    // Staumauerkrone unten mit Figur, die nach oben schaut
    rr(ctx, 0, 1290, 1080, 40, 4, C.concrete);
    figure(ctx, { x: 300, y: 1290, s: 1.1, look: 0, arm: 'down', bob: Math.sin(t * 2) });
    // durchgestrichene Regenwolke als Chip
    const a = ease.outBack(clamp(gt / 0.4));
    ctx.save(); ctx.translate(780, 760); ctx.scale(a, a);
    rr(ctx, -150, -86, 300, 172, 28, 'rgba(10,14,40,0.7)');
    poly(ctx, [[-70, 10], [-80, -10], [-50, -34], [-20, -30], [0, -52], [40, -38], [70, -14], [60, 14], [-60, 14]], '#8C95C4');
    for (let k = -2; k <= 2; k++) stroke(ctx, [[k * 26, 28], [k * 26 - 8, 52]], '#8C95C4', 6);
    stroke(ctx, [[-110, -60], [110, 60]], C.red, 12);
    ctx.restore();
  };
  SCENES.dam = (ctx, t, st, lt, gt) => {
    sky(ctx, t);
    mountains(ctx, 900, gt * 0.5);
    // See hinter der Mauer
    rr(ctx, 0, 1060, 1080, 280, 0, '#17327C');
    for (let k = 0; k < 8; k++) stroke(ctx, [[(k * 150 + t * 14) % 1100 - 20, 1090 + k * 26], [(k * 150 + t * 14) % 1100 + 70, 1090 + k * 26]], 'rgba(160,190,255,0.25)', 4);
    glow(ctx, 830, 1100, 220, '170,190,255', 0.2);
    // Mauer frontal
    rr(ctx, -20, 1300, 1120, 300, 0, C.concrete);
    for (let x = 40; x < 1080; x += 120) rr(ctx, x, 1310, 18, 290, 0, C.concreteDark);
    rr(ctx, -20, 1280, 1120, 34, 0, C.concreteLight);
    poly(ctx, [[0, 1600], [1080, 1600], [1080, 1920], [0, 1920]], C.ground);
    // Laternen
    for (const lx of [150, 480, 810]) { stroke(ctx, [[lx, 1280], [lx, 1170]], '#0A0D1E', 7); circle(ctx, lx, 1162, 11, C.lamp); glow(ctx, lx, 1162, 130, '255,233,160', 0.3); }
    figure(ctx, { x: 330, y: 1282, s: 1.25, look: -0.5, arm: 'think', bob: Math.sin(t * 2) });
  };
  SCENES.valley = (ctx, t, st, lt, gt) => {
    sky(ctx, t, false);
    // Blick auf das Dorf von oben: Hang, Straße, Häuser
    mountains(ctx, 760, gt * 0.4);
    poly(ctx, [[0, 900], [1080, 820], [1080, 1920], [0, 1920]], C.ground);
    poly(ctx, [[0, 900], [1080, 820], [1080, 850], [0, 930]], C.ground2);
    stroke(ctx, [[-20, 1180], [300, 1120], [620, 1230], [1100, 1150]], C.road, 24);
    for (let i = 0; i < 9; i++) {
      const hx = 70 + (i % 3) * 330 + (i > 5 ? 40 : 0), hy = 1010 + Math.floor(i / 3) * 250, lit = HOUSES[i].lit;
      rr(ctx, hx, hy, 150, 100, 6, '#1B2260'); poly(ctx, [[hx - 10, hy], [hx + 75, hy - 56], [hx + 160, hy]], '#2B3475');
      rr(ctx, hx + 20, hy + 22, 34, 30, 3, lit ? C.yellow : '#0E1338'); rr(ctx, hx + 96, hy + 22, 34, 30, 3, '#0E1338');
      if (lit) glow(ctx, hx + 37, hy + 37, 80, '255,200,46', 0.35);
      // schlafende Menschen: Zzz über den Häusern
      const zz = (t * 0.7 + i * 0.37) % 1; ctx.save(); ctx.globalAlpha = 1 - zz; ctx.fillStyle = C.gray; ctx.font = font(34, 800); ctx.fillText('z', hx + 110 + zz * 24, hy - 46 - zz * 50); ctx.font = font(24, 800); ctx.fillText('z', hx + 134 + zz * 24, hy - 74 - zz * 50); ctx.restore();
    }
    // Chip "300 Menschen"
    const a = ease.outBack(clamp(lt / 0.4));
    ctx.save(); ctx.translate(540, 620); ctx.scale(a, a);
    rr(ctx, -150, -52, 300, 104, 52, 'rgba(10,14,40,0.82)'); ctx.strokeStyle = C.yellow; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-150, -52, 300, 104, 52); ctx.stroke();
    ctx.fillStyle = C.yellow; ctx.font = font(60, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('300', -30, 4);
    circle(ctx, 86, -14, 12, C.white); rr(ctx, 70, 0, 32, 28, 10, C.white);
    ctx.restore();
  };
  SCENES.gauge = (ctx, t, st, lt, gt) => {
    sky(ctx, t, false);
    // großer Pegelmesser
    const x0 = 410, w = 260, top = 520, bot = 1380, yG = (l) => bot - (l / 7) * (bot - top);
    rr(ctx, x0 - 20, top - 30, w + 40, bot - top + 60, 40, 'rgba(8,12,36,0.85)');
    ctx.save(); ctx.beginPath(); ctx.roundRect(x0, top, w, bot - top, 28); ctx.clip();
    const gr = ctx.createLinearGradient(0, yG(st.p), 0, bot); gr.addColorStop(0, C.waterTop); gr.addColorStop(1, C.waterBot);
    ctx.fillStyle = gr; ctx.fillRect(x0, yG(st.p), w, bot - yG(st.p));
    stroke(ctx, Array.from({ length: 27 }, (_, k) => [x0 + k * 10, yG(st.p) + Math.sin(k * 0.6 + t * 4) * 3]), C.foam, 4);
    ctx.restore();
    for (let l = 0; l <= 7; l++) { stroke(ctx, [[x0 + w + 6, yG(l)], [x0 + w + 36, yG(l)]], C.gray, 4, 'butt'); ctx.fillStyle = C.gray; ctx.font = font(30, 700); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(String(l), x0 + w + 46, yG(l)); }
    ctx.save(); ctx.setLineDash([18, 12]); stroke(ctx, [[x0 - 60, yG(6)], [x0 + w + 36, yG(6)]], C.red, 5, 'butt'); ctx.restore();
    // Zahl groß
    ctx.fillStyle = C.white; ctx.font = font(120, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(fmt1(st.p) + ' m', 540, 420);
    // Chip +10 cm/min
    if (st.cur.id === 'b07') { const a = ease.outBack(clamp(lt / 0.35)); ctx.save(); ctx.translate(840, 760); ctx.scale(a, a); rr(ctx, -140, -44, 280, 88, 44, C.yellow); ctx.fillStyle = '#10143A'; ctx.font = font(44, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('+10 CM / MIN', 0, 3); ctx.restore(); }
  };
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
  SCENES.cam = (ctx, t, st, lt, gt) => monitor(ctx, t, { orb: lerp(10, 34, ease.inQuad(clamp(gt / 6))), ox: 540 + Math.sin(t * 0.9) * 40, oy: 1180 - gt * 14 });
  SCENES.cam2 = (ctx, t, st, lt, gt) => monitor(ctx, t, { orb: lerp(40, 120, ease.inQuad(clamp(gt / 1.8))), ox: 540 + Math.sin(t * 0.9) * 30, oy: 1020 - gt * 10 });
  SCENES.teaser = (ctx, t, st, lt, gt) => {
    const k = clamp((t - ev.teaser) / 2.2);
    monitor(ctx, t, { orb: lerp(120, 70, k), ox: lerp(540, 840, ease.inOutQuad(k)), oy: lerp(1000, 1160, ease.inOutQuad(k)), gate: 1, label: 'KAM 3   SCHLEUSE' });
    const f = clamp(1 - (t - ev.teaser) / 0.25); if (f > 0) { ctx.fillStyle = `rgba(220,245,255,${0.55 * f})`; ctx.fillRect(0, 0, W, H); }
  };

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
  SCENES.face = (ctx, t, st, lt, gt) => {
    sky(ctx, t, false); ctx.fillStyle = '#080B22'; ctx.fillRect(0, 0, W, H);
    const lastHeart = S.heart.filter((b) => b <= t).pop(), hp = lastHeart !== undefined ? Math.exp(-(t - lastHeart) * 7) : 0;
    glow(ctx, 540, 760, 700, '255,59,78', 0.10 + 0.22 * hp);
    const sc = 3.7 + 0.1 * hp;
    figure(ctx, { x: 540, y: 1960, s: sc, wide: 1, arm: 'think', look: Math.sin(t * 3) * 0.6, mouth: 'worry', sweat: clamp(gt / 1.5) * 0.9, bob: 0 });
    ecg(ctx, t, 1010, C.red);
  };

  // ---------- Kamerabewegung pro Schnitt: kleiner Zoom-Pop + langsames Ranfahren ----------
  function camera(ctx, t, g) {
    const gt = t - g.t0, pop = 1 + 0.045 * Math.exp(-gt * 9), drift = 1 + 0.012 * Math.min(gt, 6);
    const z = pop * drift; ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
    if (t >= ev.crack && t < ev.crack + 0.6) { const k = Math.exp(-(t - ev.crack) * 7) * 22; ctx.translate(U.noise1(t * 40, 1) * k, U.noise1(t * 40, 2) * k); }
  }

  // ---------- Anzeige (HUD) und Untertitel ----------
  function hud(ctx, t, st) {
    const g = groupAt(t); const loc = LOC[st.sc] || 'STAUMAUER';
    const x = 56, y = 212;
    ctx.save(); ctx.textBaseline = 'alphabetic';
    if (Math.sin(t * 3.2) > -0.3) circle(ctx, x + 8, y - 4, 7, C.red);
    ctx.fillStyle = C.gray; ctx.font = font(21, 800); ctx.textAlign = 'left'; ctx.letterSpacing = '3px'; ctx.fillText(S.SERIES, x + 26, y + 2);
    const mins = 90 + Math.floor(st.m), hh = Math.floor(mins / 60), mm = mins % 60;
    ctx.letterSpacing = '0px'; ctx.fillStyle = C.white; ctx.font = font(66, 800); ctx.fillText(`${pad2(hh)}:${pad2(mm)}`, x, y + 72);
    const tw = ctx.measureText(`${pad2(hh)}:${pad2(mm)}`).width; ctx.fillStyle = C.gray; ctx.font = font(26, 800); ctx.fillText('UHR', x + tw + 10, y + 72);
    ctx.font = font(20, 700); ctx.letterSpacing = '3px'; ctx.fillText(loc, x, y + 104);
    // rechts: Pegel oder Countdown
    const rx = W - 56; ctx.textAlign = 'right'; ctx.letterSpacing = '3px';
    let label = 'PEGEL', val = fmt1(st.p) + ' M', col = C.yellow;
    if (st.cd !== null) { label = 'BRUCH IN'; const s = Math.ceil(st.cd); val = `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`; col = C.red; }
    else if (st.p >= 5.5) col = C.red;
    if (st.sc === 'teaser' || st.sc === 'ask') { val = '– –'; col = C.gray; }
    const blink = col === C.red ? (Math.sin(t * (st.sc === 'face' ? 14 : 7)) > -0.2 ? 1 : 0.35) : 1;
    ctx.fillStyle = C.gray; ctx.font = font(20, 800); ctx.fillText(label, rx, y + 2);
    ctx.globalAlpha = blink; ctx.fillStyle = col; ctx.letterSpacing = '0px'; ctx.font = font(66, 800); ctx.fillText(val, rx, y + 72);
    ctx.globalAlpha = 1;
    // kleine Balken wie im Referenz-Look
    const vw = ctx.measureText(val).width, lit = clamp(Math.round(((st.p - 4) / 2) * 5), 1, 5);
    for (let k = 0; k < 5; k++) { ctx.fillStyle = k < lit ? col : 'rgba(154,162,200,0.3)'; ctx.fillRect(rx - vw - 24 - (4 - k) * 10, y + 72 - 12 - k * 7, 6, 12 + k * 7); }
    ctx.restore();
  }
  const BASE_Y = Math.round(H * 0.715);
  function captions(ctx, t) {
    let cap = null, beat = null;
    for (const b of B) if (b.caps) for (const c of b.caps) { const end = c === b.caps[b.caps.length - 1] ? Math.min(b.t1 + 0.32, (B[B.indexOf(b) + 1] || { t0: 1e9 }).t0 - 0.02) : c.end; if (t >= c.t && t < end) { cap = c; beat = b; } }
    if (!cap) return;
    const a = clamp((t - cap.t) / 0.12), sc = 0.86 + 0.14 * ease.outBack(a, 2.2);
    const words = cap.text.split(' ').map((w) => ({ txt: w.replace(/\*/g, ''), hl: w.includes('*') }));
    // "*A:* SCHLEUSE" etc: Markierung kann einzelne Wörter oder ein Paar betreffen; Wörter mit * sind gelb
    let size = 104; ctx.save(); ctx.textBaseline = 'alphabetic';
    const fit = (sz) => { ctx.font = font(sz, 800); return words.reduce((s, w) => s + ctx.measureText(w.txt + ' ').width, 0) - ctx.measureText(' ').width; };
    while (fit(size) > W - 130 && size > 62) size -= 4;
    let lines = [words];
    if (fit(size) > W - 130) { const h = Math.ceil(words.length / 2); lines = [words.slice(0, h), words.slice(h)]; size = 84; }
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

  // ---------- Abschlussbild: A/B-Auswahl wie im Referenz-Look ----------
  function askPanel(ctx, t) {
    const b21 = S.TL.beats.find((b) => b.id === 'b21'), k = ease.outBack(clamp((t - b21.t0 + 0.1) / 0.45), 1.8);
    if (t < b21.t0 - 0.1) return;
    const item = (y, key, txt, col) => {
      ctx.save(); ctx.translate(540, y); ctx.scale(k, k);
      rr(ctx, -440, -64, 880, 128, 30, 'rgba(8,11,32,0.92)'); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-440, -64, 880, 128, 30); ctx.stroke();
      rr(ctx, -410, -40, 80, 80, 20, col); ctx.fillStyle = '#10143A'; ctx.font = font(60, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(key, -370, 4);
      ctx.fillStyle = C.white; ctx.font = font(52, 800); ctx.textAlign = 'left'; ctx.fillText(txt, -300, 4);
      ctx.restore();
    };
    item(520, 'A', 'SCHLEUSE ÖFFNEN', C.yellow); item(670, 'B', 'DAMM HALTEN', C.red);
    const sh = clamp((t - ev.askShare) / 0.4);
    if (sh > 0) { ctx.save(); ctx.globalAlpha = sh; ctx.fillStyle = C.white; ctx.font = font(38, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.strokeStyle = 'rgba(4,6,20,0.9)'; ctx.lineWidth = 8; ctx.lineJoin = 'round'; const s = 'Schick das jemandem, der nachts Wache schiebt.'; ctx.strokeText(s, 540, H * 0.83); ctx.fillText(s, 540, H * 0.83); ctx.restore(); }
  }

  Studio.film({
    draw(ctx, t) {
      const st = state(t), g = groupAt(t), gt = t - g.t0, lt = t - st.cur.t0;
      ctx.save(); camera(ctx, t, g);
      (SCENES[g.scene] || SCENES.hook)(ctx, t, st, t - g.beats[0].t0 + (g.beats[0].t0 - g.t0), gt);
      ctx.restore();
      // Alarm-Rand in der Grenz-Szene
      if (['limit', 'optA', 'optB', 'face'].includes(g.scene)) { const a = (0.10 + 0.08 * Math.sin(t * 7)) * (g.scene === 'face' ? 1.6 : 1); const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); v.addColorStop(0, 'rgba(255,59,78,0)'); v.addColorStop(1, `rgba(255,59,78,${a * 2})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
      // Blitz beim Knacken
      if (t >= ev.crack && t < ev.crack + 0.25) { ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - (t - ev.crack) / 0.25)})`; ctx.fillRect(0, 0, W, H); }
      // Schwarzbild: "Dann ist es still"
      if (t >= ev.blackStart && t < ev.blackEnd) { const f = clamp((t - ev.blackStart) / 0.25); ctx.fillStyle = `rgba(2,3,10,${f})`; ctx.fillRect(0, 0, W, H); }
      if (t < 0.3) { ctx.fillStyle = `rgba(2,3,10,${1 - t / 0.3 * 0.0})`; ctx.fillStyle = 'rgba(0,0,0,0)'; }
      if (g.scene === 'ask') askPanel(ctx, t);
      hud(ctx, t, st);
      if (!(t >= ev.blackStart && t < ev.blackEnd - 0.2)) captions(ctx, t);
    },
    post: { paper: 0, vignette: 0.32, grain: 0.05 },
    fadeOut: 0.6,
  });
})();
