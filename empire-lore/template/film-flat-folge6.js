// THE FILM: "The Christmas Truce of 1914" (Empire Lore Part 6). Neon look. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const Subs = globalThis.Subs;
  const { ev, cut } = S;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const CX = SAFE.x + SAFE.w / 2;
  const GOLD = '#FFD23F', RED = '#FF4D5E', CREAM = '#FFF4DC', CYAN = '#4DE8FF', GREEN = '#5BFF8F', KHAKI = '#C9B26A', GREY = '#9AA7B8';
  const TITLE = 'Bungee';
  const GROUND = 1240;

  const SUBS = Subs.fromVoice({ lines: S.vo.map((l) => ({ t: l.at, end: l.end, text: l.text, words: l.words })) }, { maxWords: 4, hold: 0.25 });
  const sceneAt = (t) => { let i = 0; for (let k = 0; k < cut.length; k++) if (t >= cut[k]) i = k; return i; };
  const appear = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.2);
  const decay = (t, t0, k) => (t >= t0 ? Math.exp(-(t - t0) * k) : 0);

  const BRIT = { skin: Ch.SKIN_TONES[1], hair: '#3A2A1E', hairStyle: 'short', shirt: KHAKI, pants: '#8C7A45', build: 'regular', headwear: 'cap', headwearColor: '#8C7A45' };
  const GERM = { skin: Ch.SKIN_TONES[0], hair: '#C9A15A', hairStyle: 'short', shirt: GREY, pants: '#5E6B7A', build: 'regular', headwear: 'cap', headwearColor: '#5E6B7A' };

  function hills(ctx, base, amp, seed, fill, step = 40) {
    ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(-20, base + 600);
    for (let x = -20; x <= W + 20; x += step) ctx.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin(x * 0.006 + seed) * Math.cos(x * 0.0023 + seed * 2)));
    ctx.lineTo(W + 20, base + 600); ctx.closePath(); ctx.fill();
  }
  function pines(ctx, base, seed, fill, n, size) {
    ctx.fillStyle = fill;
    for (let i = 0; i < n; i++) {
      const x = U.hash(seed, i) * W, h = size * (0.7 + U.hash(seed + 1, i) * 0.6), y = base - 30 * U.hash(seed + 2, i);
      for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - h * (0.32 - k * 0.06), y - k * h * 0.28); ctx.lineTo(x, y - h * 0.55 - k * h * 0.28); ctx.lineTo(x + h * (0.32 - k * 0.06), y - k * h * 0.28); ctx.closePath(); ctx.fill(); }
      ctx.fillRect(x - 5, y, 10, 22);
    }
  }
  function night(ctx, t = 0, warm = 0) {
    G.bg(ctx, '#0B1233');
    const sg = ctx.createLinearGradient(0, 0, 0, GROUND + 80);
    sg.addColorStop(0, '#080D2A'); sg.addColorStop(0.4, '#1B2C66'); sg.addColorStop(0.78, '#4B63A3'); sg.addColorStop(1, warm ? '#C9795A' : '#8E9CC8');
    ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) {
      const x = U.hash(7, i) * W, y = U.hash(8, i) * 760, r = 1.5 + U.hash(9, i) * 2.5;
      ctx.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.abs(Math.sin(t * 1.5 + i))})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    const mg = ctx.createRadialGradient(780, 420, 40, 780, 420, 300);
    mg.addColorStop(0, 'rgba(255,241,201,0.55)'); mg.addColorStop(1, 'rgba(255,241,201,0)');
    ctx.fillStyle = mg; ctx.fillRect(380, 20, 800, 800);
    ctx.fillStyle = '#FFF1C9'; ctx.beginPath(); ctx.arc(780, 420, 92, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#E7D6A8'; ctx.beginPath(); ctx.arc(750, 395, 18, 0, Math.PI * 2); ctx.arc(812, 450, 12, 0, Math.PI * 2); ctx.fill();
    hills(ctx, GROUND - 330, 120, 1.3, '#34457E');
    pines(ctx, GROUND - 300, 31, '#2A3A6E', 14, 150);
    hills(ctx, GROUND - 190, 100, 4.1, '#25336A');
    pines(ctx, GROUND - 170, 41, '#1D2A58', 10, 210);
    for (let i = 0; i < 3; i++) { ctx.fillStyle = `rgba(190,205,240,${0.10 + 0.04 * i})`; ctx.beginPath(); ctx.ellipse(((t * 12 + i * 400) % (W + 600)) - 200, GROUND - 120 + i * 40, 520, 36, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  function ground(ctx, y = GROUND) {
    const g = ctx.createLinearGradient(0, y, 0, y + 700);
    g.addColorStop(0, '#9FB0D6'); g.addColorStop(0.35, '#6F7FAE'); g.addColorStop(1, '#2C3768');
    ctx.fillStyle = g; ctx.fillRect(-40, y, W + 80, H + 700);
    ctx.fillStyle = '#5E6C9A'; ctx.fillRect(-40, y, W + 80, 10);
    for (let i = 0; i < 9; i++) { // craters and frozen mud
      const cx = U.hash(51, i) * W, cy = y + 120 + U.hash(52, i) * 520, rw = 70 + U.hash(53, i) * 90;
      ctx.fillStyle = 'rgba(40,48,92,0.35)'; ctx.beginPath(); ctx.ellipse(cx, cy, rw, rw * 0.16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(210,224,250,0.25)'; ctx.beginPath(); ctx.ellipse(cx - 4, cy - 5, rw * 0.9, rw * 0.1, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  function crate(ctx, x, y, s, seed) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#7A5A38'; ctx.fillRect(-50, -70, 100, 70);
    ctx.fillStyle = '#5E4428'; ctx.fillRect(-50, -70, 100, 10); ctx.fillRect(-50, -10, 100, 10); ctx.fillRect(-6, -70, 12, 70);
    ctx.restore();
  }
  function lantern(ctx, x, y, t, s = 1) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, 170 * s);
    g.addColorStop(0, 'rgba(255,200,90,0.55)'); g.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 180 * s, y - 180 * s, 360 * s, 360 * s);
    ctx.fillStyle = '#3A2A1E'; ctx.fillRect(x - 4, y - 70 * s, 8, 70 * s);
    ctx.fillStyle = '#FFC95A'; ctx.beginPath(); ctx.roundRect(x - 18 * s, y - 4, 36 * s, 50 * s * (1 + 0.03 * Math.sin(t * 9)), 8); ctx.fill();
    ctx.fillStyle = '#3A2A1E'; ctx.fillRect(x - 22 * s, y - 10, 44 * s, 10); ctx.fillRect(x - 22 * s, y + 44 * s, 44 * s, 8);
  }
  function fgprops(ctx, t) { // foreground set dressing, same everywhere so scenes feel like one place
    crate(ctx, 90, GROUND + 700, 1.5, 1); crate(ctx, 190, GROUND + 700, 1.1, 2);
    ctx.fillStyle = '#4A5230'; ctx.beginPath(); ctx.ellipse(960, GROUND + 700, 150, 46, 0, 0, Math.PI * 2); ctx.fill();
    lantern(ctx, 120, GROUND + 520, t, 1.2);
  }
  function trench(ctx, x0, x1, y, seed, color = KHAKI) {
    const base = color === KHAKI ? '#A18D5C' : '#6F7D94', dark = color === KHAKI ? '#7B6A40' : '#4F5C74';
    ctx.fillStyle = dark; ctx.fillRect(x0, y - 8, x1 - x0, 90);
    for (let x = x0, i = 0; x < x1; x += 86, i++) { ctx.fillStyle = base; ctx.beginPath(); ctx.ellipse(x + 43, y - 18 - (i % 2) * 6, 46, 28, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = dark; ctx.fillRect(x + 12, y - 12 - (i % 2) * 6, 62, 4); }
    for (let x = x0 + 40, i = 0; x < x1 - 40; x += 86, i++) { ctx.fillStyle = base; ctx.beginPath(); ctx.ellipse(x + 43, y - 54, 46, 26, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  function wire(ctx, x0, x1, y, seed) {
    for (let x = x0 + 30; x <= x1; x += 150) { G.line(ctx, [[x, y + 40], [x, y - 70]], { color: '#4A3A2A', lw: 10, seed: seed + x }); G.line(ctx, [[x - 26, y - 40], [x + 26, y - 70]], { color: '#4A3A2A', lw: 7, seed: seed + x + 1 }); }
    for (let k = 0; k < 3; k++) { const pts = []; for (let x = x0, i = 0; x <= x1; x += 30, i++) pts.push([x, y - 50 + k * 28 + Math.sin(i * 1.7 + k) * 14]); G.line(ctx, pts, { color: '#C9D2E6', lw: 3, seed: seed + k }); }
  }
  function tag(ctx, text, t, t0, { y = SAFE.y + 350, color = GOLD } = {}) {
    const k = appear(t, t0, 0.35);
    if (k <= 0) return;
    ctx.save(); ctx.translate(CX, y); ctx.rotate(-0.03); ctx.scale(k, k);
    const w = G.measure(ctx, text, 62, TITLE, 400) + 70;
    G.rrect(ctx, -w / 2, -58, w, 92, 16, { fill: 'rgba(7,10,24,0.85)', color, lw: 6, seed: text.length * 7 });
    G.text(ctx, text, 0, 18, { size: 62, fam: TITLE, weight: 400, color: CREAM, align: 'center' });
    ctx.restore();
  }
  function stamp(ctx, text, x, y, t, t0, { color = RED, size = 120, rot = -0.12 } = {}) {
    const a = t - t0;
    if (a < 0) return;
    const k = a < 0.12 ? lerp(2.4, 1, ease.inQuad(a / 0.12)) : 1 + 0.06 * Math.exp(-(a - 0.12) * 12);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
    ctx.globalAlpha *= clamp(a / 0.06);
    const w = G.measure(ctx, text, size, TITLE, 400) + 60;
    G.rrect(ctx, -w / 2, -size * 0.85, w, size * 1.15, 18, { fill: 'rgba(7,10,24,0.85)', color, lw: 10, seed: 9 });
    G.text(ctx, text, 0, size * 0.12, { size, fam: TITLE, weight: 400, color, align: 'center' });
    ctx.restore();
  }
  function candle(ctx, x, y, t, k, seed) {
    if (k <= 0) return;
    G.rrect(ctx, x - 8, y - 40 * k, 16, 40 * k, 3, { fill: CREAM, color: CREAM, lw: 2, seed });
    const fl = 1 + 0.15 * Math.sin(t * 13 + seed);
    G.ellipse(ctx, x, y - 40 * k - 14, 8 * k, 16 * k * fl, { fill: GOLD, color: GOLD, lw: 2, seed: seed + 1 });
    const g = ctx.createRadialGradient(x, y - 50, 0, x, y - 50, 90 * k);
    g.addColorStop(0, 'rgba(255,210,63,0.35)'); g.addColorStop(1, 'rgba(255,210,63,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 100, y - 150, 200, 200);
  }
  function tree(ctx, x, y, s, k, t, seed) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    for (let i = 0; i < 3; i++) G.poly(ctx, [[-90 + i * 18, -i * 70], [0, -120 - i * 70], [90 - i * 18, -i * 70]], { fill: '#0E3A22', color: GREEN, lw: 5, seed: seed + i });
    G.rrect(ctx, -12, 0, 24, 30, 3, { fill: '#3A2416', color: '#C98A4B', lw: 3, seed: seed + 5 });
    for (let i = 0; i < 7; i++) {
      const lx = (U.hash(seed, i) - 0.5) * 120 * (1 - (i % 3) / 3), ly = -20 - (i / 7) * 200;
      const on = 0.6 + 0.4 * Math.sin(t * 6 + i);
      ctx.fillStyle = `rgba(255,${i % 2 ? 210 : 90},${i % 2 ? 63 : 90},${on})`;
      ctx.beginPath(); ctx.arc(lx, ly, 8, 0, Math.PI * 2); ctx.fill();
    }
    G.poly(ctx, [[0, -235], [10, -215], [0, -195], [-10, -215]], { fill: GOLD, color: GOLD, lw: 3, seed: seed + 9 });
    ctx.restore();
  }
  function notes(ctx, x, y, t, t0, seed, color = CYAN) {
    if (t < t0) return;
    for (let i = 0; i < 4; i++) {
      const a = ((t - t0) * 0.5 + i / 4) % 1;
      const nx = x + Math.sin((t - t0) * 2 + i * 2 + seed) * 50 + i * 20, ny = y - a * 320;
      G.text(ctx, i % 2 ? '♪' : '♫', nx, ny, { size: 70, fam: 'Patrick Hand', weight: 400, color, align: 'center', alpha: Math.sin(Math.PI * a) });
    }
  }
  function soldier(ctx, o, style, face = {}) {
    Ch.person(ctx, { pose: 'stand', style, brows: 'normal', mouth: 'smile', seed: 3000, ...o, ...face });
  }

  function scene0(ctx, t) {
    night(ctx, t, 1);
    [ev.boom, ...ev.shells].forEach((f, i) => {
      const d = decay(t, f, 4);
      if (d > 0.01) { ctx.fillStyle = `rgba(255,140,60,${0.45 * d})`; ctx.fillRect(0, 0, W, GROUND); G.ellipse(ctx, 250 + i * 330, GROUND - 40, 120 * (1 + (t - f)), 70 * (1 + (t - f)), { fill: `rgba(255,120,40,${0.6 * d})`, color: GOLD, lw: 4, seed: 40 + i }); }
    });
    ground(ctx);
    trench(ctx, -40, W + 40, GROUND + 40, 100, KHAKI);
    wire(ctx, 0, W, GROUND - 150, 7);
    soldier(ctx, { x: 360, y: GROUND + 260, s: 1.12, look: 0.3 }, BRIT, { mouth: t < ev.quiet ? 'flat' : 'open', brows: 'worried', eyes: t < ev.quiet ? 'normal' : 'wide' });
    soldier(ctx, { x: 720, y: GROUND + 280, s: 1.05, look: -0.3, seed: 3010 }, BRIT, { mouth: 'flat', brows: 'worried' });
    trench(ctx, -40, W + 40, GROUND + 230, 200, KHAKI);
    tag(ctx, 'DEC 24, 1914', t, 0.6);
    if (t > ev.quiet) G.text(ctx, '. . . silence', CX, 760, { size: 70, fam: 'Patrick Hand', weight: 400, color: CYAN, align: 'center', alpha: clamp((t - ev.quiet) / 0.4) });
  }

  function scene1(ctx, t) {
    night(ctx, t); ground(ctx, GROUND - 100);
    trench(ctx, -40, W + 40, GROUND - 60, 300, GREY);
    const ck = clamp((t - ev.candles) / 0.3);
    for (let i = 0; i < 6; i++) candle(ctx, 90 + i * 180, GROUND - 120, t, clamp(ck * 6 - i), 400 + i * 3);
    tree(ctx, 270, GROUND - 120, 1.25, appear(t, ev.trees, 0.4), t, 500);
    tree(ctx, 820, GROUND - 120, 1.0, appear(t, ev.trees + 0.15, 0.4), t, 520);
    soldier(ctx, { x: 540, y: GROUND + 200, s: 1.12, look: 0 }, GERM, { mouth: t > ev.singing ? 'open' : 'smile' });
    trench(ctx, -40, W + 40, GROUND + 120, 320, GREY);
    notes(ctx, 600, 980, t, ev.singing, 1);
    tag(ctx, 'GERMAN TRENCHES', t, cut[1] + 0.1, { color: GREY });
  }

  function scene2(ctx, t) {
    night(ctx, t); ground(ctx);
    wire(ctx, 0, W, GROUND - 40, 8);
    notes(ctx, 300, 1400, t, ev.singBack, 3, GOLD);
    const climb = ease.outCubic(clamp((t - ev.climb) / 1.2));
    const walk = clamp((t - ev.climb - 1.2) / 2.5);
    const up = t > ev.unarmed;
    soldier(ctx, { x: lerp(540, 600, walk), y: lerp(GROUND + 330, GROUND + 20, climb) - walk * 30, s: lerp(1.15, 1.0, walk), look: 0, handL: up ? [-150, -440] : null, handR: up ? [150, -440] : null, seed: 3100 }, BRIT, { mouth: 'flat', brows: 'worried' });
    soldier(ctx, { x: 200, y: GROUND + 380, s: 1.12, look: 0.5, seed: 3120 }, BRIT, { mouth: 'open' });
    soldier(ctx, { x: 880, y: GROUND + 380, s: 1.12, look: -0.5, seed: 3130 }, BRIT, { mouth: 'open' });
    trench(ctx, -40, W + 40, GROUND + 290, 600, KHAKI);
    tag(ctx, "NO MAN'S LAND", t, cut[2] + 0.1, { color: RED });
    if (up) stamp(ctx, 'UNARMED', CX, 640, t, ev.unarmed, { color: CYAN, size: 96 });
  }

  function scene3(ctx, t) {
    night(ctx, t); ground(ctx);
    wire(ctx, 0, 300, GROUND - 30, 9); wire(ctx, 780, W, GROUND - 30, 10);
    const meet = ease.outCubic(clamp((t - cut[3]) / 1.4));
    const sh = t > ev.shake ? Math.sin((t - ev.shake) * 14) * 12 * decay(t, ev.shake, 1.5) : 0;
    const on = t > ev.shake - 0.3;
    soldier(ctx, { x: lerp(120, 360, meet), y: GROUND + 60, s: 1.15, look: 0.6, handR: on ? [189, -300 + sh] : null, seed: 3200 }, BRIT, { mouth: 'smile' });
    soldier(ctx, { x: lerp(960, 720, meet), y: GROUND + 60, s: 1.15, look: -0.6, handL: on ? [-189, -300 + sh] : null, seed: 3210 }, GERM, { mouth: 'smile' });
    if (t > ev.swap) {
      const a = clamp((t - ev.swap) / 0.7), b = clamp((t - ev.swap - 0.6) / 0.7);
      const arc = (k) => -Math.sin(Math.PI * k) * 160;
      G.rrect(ctx, lerp(380, 690, a) - 45, 860 + arc(a), 90, 50, 6, { fill: '#3A1A1A', color: RED, lw: 4, seed: 700 });
      G.text(ctx, 'CIGS', lerp(380, 690, a), 895 + arc(a), { size: 24, fam: TITLE, weight: 400, color: CREAM, align: 'center' });
      if (t > ev.swap + 0.6) {
        ctx.save(); ctx.translate(lerp(700, 390, b), 850 + arc(b));
        G.rrect(ctx, -22, -10, 44, 90, 10, { fill: '#1A3A22', color: GREEN, lw: 4, seed: 710 });
        G.rrect(ctx, -9, -42, 18, 36, 4, { fill: '#1A3A22', color: GREEN, lw: 4, seed: 711 });
        ctx.restore();
      }
    }
    tag(ctx, 'ENEMIES?', t, cut[3] + 0.1, { color: RED });
  }

  function scene4(ctx, t) {
    night(ctx, t); ground(ctx);
    trench(ctx, -40, 220, GROUND + 20, 800, KHAKI); trench(ctx, 860, W + 40, GROUND + 20, 820, GREY);
    const a = t - ev.kick, p = (((a % 1.4) + 1.4) % 1.4) / 1.4, dir = Math.floor(Math.max(0, a) / 1.4) % 2;
    const bx = a < 0 ? 330 : lerp(dir ? 760 : 330, dir ? 330 : 760, p), by = GROUND - 30 - (a < 0 ? 0 : Math.sin(Math.PI * p) * 380);
    soldier(ctx, { x: 270, y: GROUND + 60, s: 1.12, look: 0.5, gesture: 'cheer', seed: 3300 }, BRIT, { mouth: 'open' });
    soldier(ctx, { x: 820, y: GROUND + 60, s: 1.12, look: -0.5, gesture: 'cheer', seed: 3310 }, GERM, { mouth: 'open' });
    G.ellipse(ctx, bx, by, 34, 34, { fill: '#5A3A1E', color: GOLD, lw: 5, seed: 900 });
    G.line(ctx, [[bx - 30, by], [bx + 30, by]], { color: GOLD, lw: 3, seed: 901 });
    tag(ctx, 'FOOTBALL!', t, cut[4] + 0.1, { color: GREEN });
  }

  function scene5(ctx, t) {
    night(ctx, t); ground(ctx, GROUND + 100);
    const k = ease.outCubic(clamp((t - ev.count[0]) / (ev.count[1] - ev.count[0])));
    const n = Math.round(k * 100000);
    const show = Math.round(k * 18);
    for (let i = 0; i < show; i++) {
      const col = i % 6, row = Math.floor(i / 6);
      soldier(ctx, { x: 170 + col * 150 + (row % 2) * 40, y: GROUND + 260 - row * 110, s: 0.4, look: 0, seed: 3400 + i }, i % 2 ? GERM : BRIT, { mouth: 'smile' });
    }
    ctx.save(); ctx.translate(CX, 620); const pk = 1 + 0.15 * decay(t, ev.count[1], 6); ctx.scale(pk, pk);
    G.text(ctx, n.toLocaleString('en-US'), 0, 0, { size: 170, fam: TITLE, weight: 400, color: GOLD, align: 'center' });
    ctx.restore();
    G.text(ctx, 'SOLDIERS', CX, 760, { size: 70, fam: TITLE, weight: 400, color: CYAN, align: 'center' });
    G.text(ctx, '(estimate)', CX, 840, { size: 44, fam: 'Patrick Hand', weight: 400, color: CREAM, align: 'center' });
  }

  function scene6(ctx, t) {
    night(ctx, t); ground(ctx);
    ctx.fillStyle = '#56633F'; ctx.beginPath(); ctx.moveTo(60, GROUND + 10); ctx.lineTo(540, GROUND - 520); ctx.lineTo(1020, GROUND + 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#3A452B'; ctx.beginPath(); ctx.moveTo(380, GROUND + 10); ctx.lineTo(540, GROUND - 300); ctx.lineTo(700, GROUND + 10); ctx.closePath(); ctx.fill();
    lantern(ctx, 150, GROUND - 250, t, 1.3); lantern(ctx, 930, GROUND - 250, t, 1.3);
    G.rrect(ctx, 120, GROUND - 120, 840, 60, 8, { fill: '#2A1A14', color: '#C98A4B', lw: 5, seed: 1000 });
    const GEN = { skin: Ch.SKIN_TONES[1], hair: '#DDDDDD', hairStyle: 'short', outfit: 'suit', robe: '#5A4A2A', trim: RED, pants: '#3A3020', shirt: CREAM, build: 'heavy', headwear: 'cap', headwearColor: RED };
    const angry = t > ev.furious;
    const bang = t > ev.never ? decay(t, ev.never, 8) : 0;
    Ch.person(ctx, { x: 540, y: GROUND + 40 - bang * 30, s: 1.05, pose: 'stand', style: GEN, look: 0, brows: angry ? 'angry' : 'normal', mouth: angry ? 'open' : 'flat', gesture: t > ev.furious + 0.8 ? 'point' : null, seed: 3500 });
    tag(ctx, 'HIGH COMMAND', t, cut[6] + 0.1, { color: RED });
    if (angry) { ctx.fillStyle = `rgba(255,40,60,${0.12 + 0.08 * Math.sin(t * 8)})`; ctx.fillRect(0, -300, W, H + 700); }
    stamp(ctx, 'NEVER AGAIN', CX, 1400, t, ev.never, { color: RED, size: 110 });
    if (t >= ev.end) {
      const a = t - ev.end;
      ctx.fillStyle = `rgba(5,8,18,${0.96 * clamp(a / 0.15)})`; ctx.fillRect(0, -300, W, H + 700);
      const f = decay(t, ev.end, 8); ctx.fillStyle = `rgba(255,240,200,${0.5 * f})`; ctx.fillRect(0, -300, W, H + 700);
      stamp(ctx, 'NEXT:', CX, 600, t, ev.end, { color: GOLD, size: 110, rot: -0.06 });
      const k = clamp((a - 0.5) / 0.4);
      G.text(ctx, 'The biggest land empire', CX, 820, { size: 62, fam: TITLE, weight: 400, color: CYAN, align: 'center', alpha: k });
      G.text(ctx, 'in history', CX, 910, { size: 62, fam: TITLE, weight: 400, color: CYAN, align: 'center', alpha: k });
      const k2 = clamp((a - 1.3) / 0.4);
      G.text(ctx, 'Follow so you', CX, 1110, { size: 64, fam: 'Patrick Hand', weight: 400, color: CREAM, align: 'center', alpha: k2 });
      G.text(ctx, "don't miss it", CX, 1190, { size: 64, fam: 'Patrick Hand', weight: 400, color: CREAM, align: 'center', alpha: k2 });
    }
  }

  const SCENES = [scene0, scene1, scene2, scene3, scene4, scene5, scene6];
  Studio.film({
    draw(ctx, t) {
      const i = sceneAt(t), a = t - cut[i];
      const hitsAt = [ev.boom, ...ev.shells, ev.never, ev.end];
      const shake = hitsAt.reduce((s, h) => s + 20 * decay(t, h, 7), 0);
      const z = 1 + 0.07 * Math.exp(-a * 9) + 0.025 * clamp(a / 6);
      ctx.fillStyle = '#141A2E'; ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.translate(U.noise1(t * 30, 1) * shake, U.noise1(t * 30, 2) * shake);
      ctx.translate(CX, H * 0.45); ctx.scale(z, z); ctx.translate(-CX, -H * 0.45);
      ctx.translate(0, -260);
      SCENES[i](ctx, t);
      if (i !== 5 && i !== 6) fgprops(ctx, t);
      ctx.restore();
      if (t < 0.2) { ctx.fillStyle = `rgba(255,180,100,${0.7 * (1 - t / 0.2)})`; ctx.fillRect(0, 0, W, H); }
      if (i > 0 && a < 0.15) { ctx.fillStyle = `rgba(255,255,255,${0.45 * (1 - a / 0.15)})`; ctx.fillRect(0, 0, W, H); }
      if (t < ev.end) Subs.draw(ctx, t, SUBS, { style: 'pop', size: 66, y: SAFE.y + SAFE.h - 80, color: '#FFFFFF', highlight: '#FFD23F' });
    },
    post: { vignette: 0.35, grain: 0.04 },
    fadeOut: 1.0,
  });
})();
