// WORLD — 3D-Szenen (Wohnung, Flur, Straße), Akteure als gezeichnete Sprites, Nachbearbeitung.
(function () {
  const TAU = Math.PI * 2;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const sm = (x) => x * x * (3 - 2 * x);
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, seed = 0) => { const i = Math.floor(x), f = x - i; return lerp(hash(i + seed * 17.3), hash(i + 1 + seed * 17.3), sm(f)) * 2 - 1; };

  function create(T, R, F, W, H) {
    const F3 = globalThis.Figures3D.create(T);
    const tex = (w, h, fn, rep) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h);
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
      if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
      return t;
    };
    const speckle = (g, w, h, n, a, cols) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.globalAlpha = a * (0.4 + hash(i * 3.1) * 0.6); g.fillRect(hash(i * 1.7) * w, hash(i * 9.3 + 2) * h, 1 + hash(i * 5.7) * 3, 1 + hash(i * 7.9) * 3); } g.globalAlpha = 1; };
    const grad = (g, w, h, stops, vertical = true) => { const gr = vertical ? g.createLinearGradient(0, 0, 0, h) : g.createLinearGradient(0, 0, w, 0); stops.forEach(([p, c]) => gr.addColorStop(p, c)); g.fillStyle = gr; g.fillRect(0, 0, w, h); };
    const mat = (o) => new T.MeshLambertMaterial(o);
    const box = (w, h, d, m) => new T.Mesh(new T.BoxGeometry(w, h, d), m);
    const plane = (w, h, m) => new T.Mesh(new T.PlaneGeometry(w, h), m);

    // ---------- Akteure (Sprites) ----------
    const PX = 299; // Pixel pro Meter in der Figurenzeichnung
    function actor(o) {
      const cw = o.cw || 520, ch = o.ch || 760, k = (o.cw || 520) / 520;
      const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; const cx = cv.getContext('2d');
      const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.minFilter = T.LinearFilter; t.generateMipmaps = false;
      const m = new T.MeshLambertMaterial({ map: t, transparent: true, alphaTest: 0.04, emissive: new T.Color(o.emissive || 0x201018), emissiveMap: t, side: T.DoubleSide });
      const wm = cw / PX / k, hm = ch / PX / k; // Weltgröße (Meter), bei kleinerer Leinwand skaliert die Figur mit
      const g = new T.PlaneGeometry(cw / PX, ch / PX); g.translate(0, ch / PX / 2 - 36 / PX, 0);
      const mesh = new T.Mesh(g, m);
      const sh = new T.Mesh(new T.PlaneGeometry(1.7, 0.55), new T.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.6, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.01;
      const grp = new T.Group(); grp.add(mesh); grp.add(sh);
      return { grp, mesh, sh, cv, cx, t, k, draw(opt, time) { cx.clearRect(0, 0, cw, ch); F.draw(cx, { ...opt, scale: (opt.scale || 1) * k, t: time }); t.needsUpdate = true; } };
    }
    const shadowTex = tex(128, 64, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); r.addColorStop(0, 'rgba(0,0,0,0.9)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
    const glowTex = tex(128, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.3, 'rgba(255,255,255,0.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
    const glow = (col, s, op = 1) => { const m = new T.Mesh(new T.PlaneGeometry(s, s), new T.MeshBasicMaterial({ map: glowTex, color: col, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false })); return m; };

    // ---------- Texturen ----------
    const wallpaper = tex(512, 512, (g, w, h) => {
      grad(g, w, h, [[0, '#6e4b4a'], [1, '#52353a']]);
      for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(255,220,200,0.07)'; g.fillRect(x, 0, 32, h); }
      for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(40,20,20,' + (0.03 + hash(i) * 0.05) + ')'; g.beginPath(); g.ellipse(hash(i * 2.3) * w, hash(i * 5.1) * h, 30 + hash(i) * 60, 10 + hash(i * 3) * 80, 0, 0, TAU); g.fill(); }
      g.fillStyle = 'rgba(30,18,20,0.5)'; g.fillRect(0, h * 0.82, w, h * 0.18); g.fillStyle = 'rgba(255,230,210,0.15)'; g.fillRect(0, h * 0.82, w, 3);
      speckle(g, w, h, 600, 0.08, ['#000', '#fff']);
    }, [3, 1]);
    const wood = tex(512, 512, (g, w, h) => {
      for (let i = 0; i < 10; i++) { const c = 60 + hash(i * 3) * 30; g.fillStyle = `rgb(${c + 40},${c * 0.62 + 20},${c * 0.4 + 14})`; g.fillRect(0, i * h / 10, w, h / 10 - 2); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, i * h / 10 + h / 10 - 2, w, 2); g.fillStyle = 'rgba(0,0,0,0.5)'; g.fillRect(hash(i * 7) * w, i * h / 10, 2, h / 10); }
      speckle(g, w, h, 900, 0.12, ['#000', '#c89060']);
    }, [3, 3]);
    const doorTex = (num) => tex(256, 512, (g, w, h) => {
      g.fillStyle = '#6d4429'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,0.45)'; g.lineWidth = 6;
      for (const [x, y, ww, hh] of [[28, 30, 200, 190], [28, 250, 200, 230]]) { g.fillStyle = '#7b4e30'; g.fillRect(x, y, ww, hh); g.strokeRect(x, y, ww, hh); }
      speckle(g, w, h, 500, 0.14, ['#000', '#e0b080']);
      g.fillStyle = '#b8a05a'; g.fillRect(200, 250, 18, 18); g.fillStyle = '#d8d0c0'; g.fillRect(60, 8, 54, 20); g.fillStyle = '#222'; g.font = 'bold 16px sans-serif'; g.fillText(num || '4B', 66, 24);
    });
    const hallWall = tex(512, 512, (g, w, h) => {
      grad(g, w, h, [[0, '#8a8a6a'], [0.62, '#7c7c5e'], [0.64, '#3e4a46'], [1, '#33403c']]);
      for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(30,20,10,' + (0.04 + hash(i) * 0.07) + ')'; g.beginPath(); g.ellipse(hash(i * 2.3) * w, hash(i * 5.1) * h * 0.6, 20 + hash(i) * 50, 8 + hash(i * 3) * 50, 0, 0, TAU); g.fill(); }
      g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(0, h * 0.62, w, 4); speckle(g, w, h, 800, 0.1, ['#000', '#fff']);
    }, [4, 1]);
    const lino = tex(256, 512, (g, w, h) => {
      for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#4f4a44' : '#5b5650'; g.fillRect(x * w / 4, y * h / 8, w / 4, h / 8); }
      speckle(g, w, h, 900, 0.18, ['#000', '#fff']);
    }, [1, 5]);
    const asphalt = tex(1024, 1024, (g, w, h) => {
      g.fillStyle = '#4a4f5a'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${hash(i) > 0.5 ? '255,255,255' : '0,0,0'},${0.03 + hash(i * 3) * 0.05})`; g.beginPath(); g.ellipse(hash(i * 2.3) * w, hash(i * 5.1) * h, 40 + hash(i) * 120, 30 + hash(i * 7) * 90, hash(i) * 3, 0, TAU); g.fill(); }
      speckle(g, w, h, 9000, 0.22, ['#000', '#9aa0aa', '#2a2e36', '#c4c8d0']);
      g.strokeStyle = 'rgba(10,10,14,0.55)'; g.lineWidth = 2.2; for (let i = 0; i < 14; i++) { g.beginPath(); let x = hash(i * 3) * w, y = hash(i * 7) * h; g.moveTo(x, y); for (let j = 0; j < 9; j++) { x += (hash(i * 11 + j) - 0.5) * 100; y += (hash(i * 13 + j) - 0.35) * 80; g.lineTo(x, y); if (hash(i * 5 + j) > 0.75) { g.moveTo(x, y); g.lineTo(x + (hash(j + i) - 0.5) * 50, y + 30); g.moveTo(x, y); } } g.stroke(); }
      g.fillStyle = 'rgba(230,200,90,0.75)'; for (let y = 0; y < h; y += 220) g.fillRect(w / 2 - 6, y, 12, 120);
      g.fillStyle = 'rgba(215,215,220,0.55)'; for (let i = 0; i < 4; i++) g.fillRect(w * 0.12, i * 260 + 60, 90, 10);
      g.strokeStyle = 'rgba(20,20,24,0.8)'; g.lineWidth = 9; g.beginPath(); g.arc(w * 0.72, h * 0.3, 34, 0, TAU); g.stroke(); g.fillStyle = 'rgba(30,30,36,0.7)'; g.beginPath(); g.arc(w * 0.72, h * 0.3, 30, 0, TAU); g.fill();
      g.fillStyle = 'rgba(20,18,24,0.35)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(hash(i * 9) * w, hash(i * 4) * h, 50 + hash(i) * 40, 10, 0, 0, TAU); g.fill(); }
    }, [5, 5]);
    const facade = (seed) => tex(256, 512, (g, w, h) => {
      const base = ['#4b3a44', '#3f3a52', '#54413a', '#3a4650', '#5a4650'][seed % 5]; g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (let y = 0; y < 16; y++) for (let x = 0; x < 6; x++) { const lit = hash(seed * 100 + y * 7 + x * 3) > 0.78, red = hash(seed * 50 + y + x * 9) > 0.95; g.fillStyle = red ? '#d8442a' : lit ? '#f2b45a' : 'rgba(20,16,26,0.9)'; g.fillRect(12 + x * 40, 12 + y * 31, 26, 20); }
      speckle(g, w, h, 600, 0.1, ['#000', '#fff']);
    });
    const sky = tex(8, 256, (g, w, h) => grad(g, w, h, [[0, '#2a1a3e'], [0.45, '#8a3f5a'], [0.78, '#e8864a'], [1, '#f7c079']]));
    const flame = (t, seed) => { // Flamme als Textur (pro Aufruf neu gezeichnet)
    };

    // ============ WOHNUNG ============
    function buildApartment() {
      const sc = new T.Scene(); sc.background = new T.Color(0x1d1018); sc.fog = new T.Fog(0x2a1620, 12, 26);
      const cam = new T.PerspectiveCamera(34, W / H, 0.1, 60);
      const back = plane(11, 3.3, mat({ map: wallpaper })); back.position.set(0, 1.65, -1.6); sc.add(back);
      const floor = plane(11, 9, mat({ map: wood })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 2.5); sc.add(floor);
      const wl = plane(9, 3.3, mat({ map: wallpaper })); wl.rotation.y = Math.PI / 2; wl.position.set(-5.5, 1.65, 2.8); sc.add(wl);
      const wr = plane(9, 3.3, mat({ map: wallpaper })); wr.rotation.y = -Math.PI / 2; wr.position.set(5.5, 1.65, 2.8); sc.add(wr);
      const ceil = plane(11, 9, mat({ color: 0x5a3640 })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 3.3, 2.5); sc.add(ceil);
      // Fenster mit Morgenhimmel
      const wx = -1.55, wy = 1.75;
      const skyT = tex(256, 256, (g, w, h) => { grad(g, w, h, [[0, '#04061a'], [0.55, '#0e1c44'], [1, '#26407a']]); g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 40; i++) g.fillRect(hash(i * 7.1) * w, hash(i * 3.3) * h * 0.55, 1.5, 1.5); g.fillStyle = '#080c1a'; for (let i = 0; i < 12; i++) { const bh = 40 + hash(i * 4.1) * 110; g.fillRect(i * 22 - 6, h - bh, 20, bh); } g.fillStyle = 'rgba(255,200,110,0.85)'; for (let i = 0; i < 26; i++) g.fillRect(hash(i * 5.3) * w, h - 12 - hash(i * 2.7) * 110, 3, 4); });
      const glass = new T.Mesh(new T.PlaneGeometry(1.5, 1.6), new T.MeshBasicMaterial({ map: skyT })); glass.position.set(wx, wy, -1.58); sc.add(glass);
      for (const [x, y, w, h] of [[wx, wy + 0.84, 1.7, 0.1], [wx, wy - 0.84, 1.7, 0.1], [wx - 0.8, wy, 0.1, 1.76], [wx + 0.8, wy, 0.1, 1.76], [wx, wy, 0.06, 1.6], [wx, wy, 1.5, 0.05]]) { const f = box(w, h, 0.1, mat({ color: 0x2b1c1a })); f.position.set(x, y, -1.52); sc.add(f); }
      const curtain = (x) => { const c = box(0.34, 1.9, 0.05, mat({ color: 0x7a3a46 })); c.position.set(x, wy, -1.48); sc.add(c); }; curtain(wx - 0.98); curtain(wx + 0.98);
      // Lichtstrahlen
      const shaftT = tex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(130,160,255,0.35)'); gr.addColorStop(1, 'rgba(130,160,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const gx = g.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, w, h); });
      const shafts = []; for (let i = 0; i < 3; i++) { const s = new T.Mesh(new T.PlaneGeometry(0.5, 4.2), new T.MeshBasicMaterial({ map: shaftT, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0.55 })); s.position.set(wx + 0.55 + i * 0.55, 1.3, -0.9 + i * 0.05); s.rotation.z = 0.55; s.rotation.y = 0; sc.add(s); shafts.push(s); }
      // Tür
      const dx = 1.2; const door = new T.Group(); door.position.set(dx, 0, -1.52);
      const slab = box(1.02, 2.1, 0.07, mat({ map: doorTex('4B') })); slab.position.set(0, 1.05, 0); door.add(slab);
      const frame = box(1.2, 2.2, 0.12, mat({ color: 0x2b1c1a })); frame.position.set(dx, 1.1, -1.55); sc.add(frame);
      const chain = new T.Mesh(new T.TorusGeometry(0.05, 0.012, 6, 14), mat({ color: 0xcdbb7a })); chain.position.set(-0.34, 1.5, 0.06); door.add(chain);
      sc.add(door);
      const gapGlow = glow(0xff2a1c, 1.6, 0.0); gapGlow.position.set(dx, 0.06, -1.4); gapGlow.scale.set(1, 0.14, 1); sc.add(gapGlow);
      const gapFloor = new T.Mesh(new T.PlaneGeometry(1.0, 0.7), new T.MeshBasicMaterial({ map: glowTex, color: 0xff2a1c, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); gapFloor.rotation.x = -Math.PI / 2; gapFloor.position.set(dx, 0.015, -1.1); sc.add(gapFloor);
      // Sofa (Barrikade)
      const couch = new T.Group(); const cm = mat({ color: 0xb46a5a }), cd = mat({ color: 0x8a4a48 }), cl = mat({ color: 0xcf8068 }), cwood = mat({ color: 0x2a1c18 });
      { const add = (m, x, y, z) => { m.position.set(x, y, z); couch.add(m); return m; };
        add(box(1.9, 0.2, 0.85, cd), 0, 0.22, 0);
        for (const lx of [-0.85, 0.85]) for (const lz of [-0.34, 0.34]) add(box(0.08, 0.14, 0.08, cwood), lx, 0.07, lz);
        for (const cx of [-0.44, 0.44]) add(box(0.86, 0.17, 0.72, cl), cx, 0.41, 0.06);
        add(box(1.9, 0.62, 0.2, cd), 0, 0.64, -0.33);
        for (const cx of [-0.44, 0.44]) { const bc = add(box(0.84, 0.46, 0.17, cm), cx, 0.66, -0.2); bc.rotation.x = -0.14; }
        for (const ax of [-0.92, 0.92]) { add(box(0.18, 0.36, 0.85, cd), ax, 0.4, 0); const ar = new T.Mesh(new T.CylinderGeometry(0.095, 0.095, 0.85, 12), cd); ar.rotation.x = Math.PI / 2; add(ar, ax, 0.58, 0); }
        const pil = add(box(0.3, 0.3, 0.1, mat({ color: 0x3a7a78 })), -0.62, 0.66, -0.05); pil.rotation.set(-0.1, 0.25, 0.45);
        couch.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); }
      sc.add(couch);
      // Bücherregal + Kartons
      const shelf = box(1.1, 2.2, 0.35, mat({ map: tex(128, 256, (g, w, h) => { g.fillStyle = '#3a2820'; g.fillRect(0, 0, w, h); for (let r = 0; r < 6; r++) { let x = 6; while (x < w - 10) { const bw = 6 + hash(r * 9 + x) * 8; g.fillStyle = ['#8a3a3a', '#3a5a8a', '#c8a050', '#4a7a5a', '#6a4a7a'][Math.floor(hash(r * 3 + x) * 5)]; g.fillRect(x, r * 40 + 8, bw, 32 - hash(x + r) * 10); x += bw + 1; } g.fillStyle = '#251810'; g.fillRect(0, r * 40 + 40, w, 4); } }) })); shelf.position.set(-3.4, 1.1, -1.4); sc.add(shelf);
      const crate = (x, z, s, ry) => { const c = box(s, s, s, mat({ color: 0x8a6a46 })); c.position.set(x, s / 2, z); c.rotation.y = ry; sc.add(c); return c; };
      crate(-4.2, -1.0, 0.5, 0.3); crate(3.0, -1.1, 0.6, -0.2); crate(3.0, -0.9, 0.4, 0.5).position.y = 0.8;
      // Vorräte: Wasserkasten + Dosen auf dem Regal
      { const cr = box(0.62, 0.3, 0.42, mat({ color: 0x3b4a5a })); cr.position.set(-2.55, 0.15, -1.15); sc.add(cr);
        for (let i = 0; i < 9; i++) { const b = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 0.32, 10), new T.MeshLambertMaterial({ color: 0x7fc4ee, emissive: new T.Color(0x1a3a52) })); b.position.set(-2.77 + (i % 3) * 0.22, 0.46, -1.27 + Math.floor(i / 3) * 0.12); sc.add(b); const cp = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.04, 8), new T.MeshLambertMaterial({ color: 0x2a60c8 })); cp.position.set(b.position.x, 0.64, b.position.z); sc.add(cp); }
        for (let i = 0; i < 5; i++) { const cn = new T.Mesh(new T.CylinderGeometry(0.055, 0.055, 0.11, 10), new T.MeshLambertMaterial({ color: [0xc8503a, 0xc8a03a, 0x6a9a4a, 0xc8503a, 0xb8b8c0][i], emissive: new T.Color(0x201008) })); cn.position.set(-3.65 + i * 0.13, 1.17, -1.25); sc.add(cn); } }
      // Tisch + Radio
      const table = box(0.9, 0.7, 0.5, mat({ color: 0x4d3326 })); table.position.set(-0.55, 0.35, -1.2); sc.add(table);
      const radio = box(0.5, 0.3, 0.22, mat({ color: 0x5c4630 })); radio.position.set(-0.55, 0.85, -1.2); sc.add(radio);
      const dial = new T.Mesh(new T.PlaneGeometry(0.3, 0.1), new T.MeshBasicMaterial({ color: 0xffa84a })); dial.position.set(-0.6, 0.88, -1.085); sc.add(dial);
      const spk = new T.Mesh(new T.CircleGeometry(0.1, 16), new T.MeshBasicMaterial({ color: 0x1a120c })); spk.position.set(-0.43, 0.84, -1.085); sc.add(spk);
      const radioGlow = glow(0xff8a30, 1.4, 0.5); radioGlow.position.set(-0.55, 0.88, -1.05); sc.add(radioGlow);
      // Stehlampe (flackert)
      const lamp = new T.Group(); const pole = box(0.04, 1.6, 0.04, mat({ color: 0x2a2018 })); pole.position.y = 0.8; const shade = new T.Mesh(new T.CylinderGeometry(0.16, 0.26, 0.3, 12, 1, true), new T.MeshBasicMaterial({ color: 0xffc27a, side: T.DoubleSide })); shade.position.y = 1.65; lamp.add(pole, shade); lamp.position.set(3.7, 0, -1.2); sc.add(lamp);
      const lampGlow = glow(0xffb060, 2.2, 0.55); lampGlow.position.set(3.7, 1.6, -1.1); sc.add(lampGlow);
      // Lichter
      sc.add(new T.AmbientLight(0x5a6aa0, 1.5));
      const sun = new T.DirectionalLight(0x8aa4ff, 1.7); sun.position.set(-4, 3, 3); sc.add(sun);
      const polB = new T.PointLight(0x3a6aff, 0, 9, 1.3); polB.position.set(-1.55, 2.4, -0.9); sc.add(polB); const polR = new T.PointLight(0xff2a3a, 0, 9, 1.3); polR.position.set(-1.2, 2.2, -0.9); sc.add(polR);
      const redL = new T.PointLight(0xff2a1c, 0, 4.5, 1.6); redL.position.set(dx, 0.3, -0.7); sc.add(redL);
      const lampL = new T.PointLight(0xffb060, 3, 7, 1.7); lampL.position.set(3.4, 1.5, -0.5); sc.add(lampL);
      // Staub
      const N = 90; const dg = new T.BufferGeometry(); const dpos = new Float32Array(N * 3); dg.setAttribute('position', new T.BufferAttribute(dpos, 3));
      const dust = new T.Points(dg, new T.PointsMaterial({ color: 0xffd9a0, size: 0.035, transparent: true, opacity: 0.7, depthWrite: false, blending: T.AdditiveBlending })); dust.visible = false; sc.add(dust);
      const ben = actor({}); ben.grp.position.set(-0.7, 0, 0.05); sc.add(ben.grp); ben.grp.visible = true;
      const ben3 = F3.make('ben', 1, { bat: false }); ben3.visible = false; sc.add(ben3); ben3.traverse((m) => { if (m.isMesh && m.material && m.material.isMeshToonMaterial) m.receiveShadow = false; });
      // Hubschrauber vor dem Fenster + Suchscheinwerfer
      const heliT = tex(256, 128, (g, w, h) => { g.fillStyle = '#080b12'; g.strokeStyle = '#080b12'; g.beginPath(); g.ellipse(100, 72, 52, 26, 0, 0, Math.PI * 2); g.fill(); g.lineWidth = 9; g.beginPath(); g.moveTo(140, 64); g.lineTo(232, 52); g.stroke(); g.beginPath(); g.moveTo(226, 54); g.lineTo(240, 30); g.lineWidth = 6; g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(98, 46); g.lineTo(98, 36); g.stroke(); g.fillRect(14, 34, 190, 4); g.lineWidth = 4; g.beginPath(); g.moveTo(60, 104); g.lineTo(140, 104); g.moveTo(80, 94); g.lineTo(78, 104); g.moveTo(124, 94); g.lineTo(126, 104); g.stroke(); g.fillStyle = '#2a3a58'; g.beginPath(); g.ellipse(70, 66, 20, 14, -0.3, 0, Math.PI * 2); g.fill(); });
      const heliM = new T.Mesh(new T.PlaneGeometry(0.62, 0.31), new T.MeshBasicMaterial({ map: heliT, transparent: true, depthWrite: false })); heliM.renderOrder = 5; sc.add(heliM);
      const heliRed = glow(0xff2020, 0.16, 0.0); sc.add(heliRed); const heliLamp = glow(0xdfeaff, 0.5, 0.0); sc.add(heliLamp);
      const spot = new T.SpotLight(0xdfeaff, 0, 14, 0.32, 0.7, 1.4); sc.add(spot); sc.add(spot.target);
      const coneMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { op: { value: 0 } }, vertexShader: 'varying vec3 vN; varying vec2 vU; void main(){ vN = normalize(normalMatrix * normal); vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'varying vec3 vN; varying vec2 vU; uniform float op; void main(){ float f = pow(abs(normalize(vN).z), 2.2); float a = f * smoothstep(0.0, 0.08, vU.y) * (1.0 - 0.6 * vU.y); gl_FragColor = vec4(vec3(0.78, 0.88, 1.0) * a * op, a * op); }' });
      const cone = new T.Mesh(new T.CylinderGeometry(0.8, 0.04, 1, 32, 1, true), coneMat); cone.renderOrder = 4; sc.add(cone);
      return {
        scene: sc, cam, ben, ben3,
        update(t, o) { // o: {variant, lt (Zeit im Shot), shot, voice (0..1), knock (0..1), shake}
          const lt = o.lt;
          // Sofa wird vor die Tür geschoben
          const ps = o.ps == null ? -99 : o.ps; const gt = o.t || 0; const pe = sm(clamp(ps / 2.3));
          const sofaX = lerp(-2.1, 0.62, pe); couch.position.set(sofaX, 0, lerp(-0.95, -0.55, pe)); couch.rotation.y = lerp(0.05, 0, pe);
          let phase, view, yaw = 0, bx, expr = 'grit', flip = false, bz = 0.05;
          if (o.stage === 0) { // vor dem Türloch: Ben weiß noch nichts
            if (gt < 3.4) { phase = 'listen'; view = 'front'; bx = -0.95; yaw = lerp(0.55, 0.95, sm(clamp((gt - 1.0) / 2.0))); }
            else { const wk = clamp((gt - 3.4) / 4.3); bx = lerp(-0.95, 0.5, sm(wk)); phase = wk < 1 ? 'walk' : 'idle'; view = 'side'; if (wk >= 1) expr = 'scared'; bz = 0.4; }
          } else if (ps < -1.2) { phase = 'listen'; view = 'front'; bx = 0.5; yaw = 0.8; expr = 'scared'; bz = 0.4; }
          else if (ps < 0) { const wk = clamp((ps + 1.2) / 1.2); bx = lerp(0.5, -3.1, sm(wk)); phase = 'walk'; view = 'side'; flip = true; expr = 'scared'; bz = 0.4; }
          else if (ps < 2.3) { phase = 'push'; view = 'side'; bx = sofaX - 1.0; expr = 'grit'; }
          else { phase = 'listen'; view = 'front'; bx = -0.38; expr = 'scared'; yaw = lerp(lerp(0.8, -0.2, sm(clamp((ps - 2.8) / 0.9))), -0.97, sm(clamp(((o.hk || 0) - 0.05) * 4))); }
          if (o.over) { const ov = o.over; if (ov.bx != null) bx = ov.bx; if (ov.view) view = ov.view; if (ov.yaw != null) yaw = ov.yaw; if (ov.expr) expr = ov.expr; if (ov.phase) phase = ov.phase; if (ov.flip != null) flip = ov.flip; if (ov.bz != null) bz = ov.bz; }
          ben.grp.position.x = bx; ben.grp.position.z = bz; ben.grp.scale.x = flip ? -1 : 1;
          ben.draw({ kind: 'ben', variant: 'A', view, yaw, pose: phase, wear: 0.1, seed: 7, expr, speed: phase === 'walk' ? (flip ? 2.2 : 0.8) : 1 }, phase === 'push' ? ps : (phase === 'walk' && flip ? ps * 2 : gt));
          ben.sh.position.x = 0; ben.sh.scale.set(1, 1, 1);
          // Tür bebt, Spalt glüht rot
          const shake = o.shake || 0; door.position.x = dx + noise(lt * 38, 1) * 0.012 * shake; door.rotation.y = noise(lt * 31, 2) * 0.012 * shake;
          const flick = 0.55 + 0.45 * Math.sin(lt * 9.7) * Math.sin(lt * 3.3 + 1) + o.alarm * 0.6;
          gapGlow.material.opacity = clamp(0.3 + flick * 0.5, 0, 1) * 0.8; gapFloor.material.opacity = clamp(0.1 + flick * 0.2, 0, 1); redL.intensity = 0.4 + flick * 1.2 + shake * 1.5;
          lampL.intensity = 3 * (0.8 + 0.2 * Math.sin(lt * 21) * Math.sin(lt * 7.3) + noise(lt * 11, 9) * 0.1 - (o.blackout || 0));
          radioGlow.material.opacity = 0.35 + (o.voice || 0) * 0.55; radio.position.x = -0.55 + noise(lt * 60, 3) * 0.003 * (o.voice || 0);
          { const bl = Math.sin(gt * 7.1 + lt * 0.3) > 0 ? 1 : 0; polB.intensity = 3.5 * bl * (o.dcam && o.dcam.nopol ? 0 : 1); polR.intensity = 2.5 * (1 - bl) * (o.dcam && o.dcam.nopol ? 0 : 1); }
          shafts.forEach((s, i) => { s.material.opacity = 0.42 + 0.12 * Math.sin(lt * 1.3 + i * 2); });
          { const hk = o.hk || 0, on = o.hon || 0; const hx = lerp(wx + 0.62, wx - 0.55, sm(hk)), hy = wy + 0.34 - 0.18 * Math.sin(hk * Math.PI) + Math.sin(lt * 5) * 0.01; const sz = 0.9 + 0.8 * sm(hk);
            heliM.visible = on > 0 && hk < 1; heliM.position.set(hx, hy, -1.57); heliM.scale.set(-sz, sz, 1); heliM.rotation.z = 0.08 - hk * 0.1;
            heliRed.position.set(hx + 0.22 * sz, hy + 0.1 * sz, -1.56); heliRed.material.opacity = heliM.visible ? (Math.sin(lt * 9) > 0.2 ? 0.95 : 0) : 0;
            const tx = lerp(-1.6, 0.9, sm(clamp(hk * 1.15))), tz = lerp(0.9, 0.1, hk); const on2 = heliM.visible ? 1 : 0; const flick = 0.85 + 0.15 * Math.sin(lt * 17);
            heliLamp.position.set(hx - 0.15 * sz, hy - 0.1 * sz, -1.55); heliLamp.material.opacity = on2 * 0.9 * flick;
            spot.position.set(hx - 0.15 * sz, hy - 0.1 * sz, -1.5); spot.target.position.set(tx, 0.9, tz); spot.intensity = on2 * 70 * flick;
            const P0 = new T.Vector3(hx - 0.15 * sz, hy - 0.1 * sz, -1.5), P1 = new T.Vector3(tx, 0.9, tz); const Ln = P0.distanceTo(P1);
            cone.position.copy(P0).lerp(P1, 0.5); cone.scale.set(1, Ln, 1); cone.lookAt(P1); cone.rotateX(Math.PI / 2); coneMat.uniforms.op.value = on2 * 0.9 * flick; }

          const arr = dg.attributes.position.array; for (let i = 0; i < N; i++) { arr[i * 3] = -3 + hash(i * 1.3) * 6 + Math.sin(lt * 0.4 + i) * 0.25; arr[i * 3 + 1] = 0.2 + ((hash(i * 2.9) * 3 + lt * (0.05 + hash(i) * 0.08)) % 2.8); arr[i * 3 + 2] = -1.2 + hash(i * 4.7) * 2.8; } dg.attributes.position.needsUpdate = true;
          // Kamera: langsamer Dolly + Handkamera
          const k = clamp(lt / 3.9); const ck = o.shot === 'B' ? sm(clamp(((o.t || 0) - (o.ckT || 10.0)) / 2.6)) : 0; const dolly = (o.shot === 'B' ? lerp(6.3, 5.7, sm(k)) : o.shot === 'W' ? lerp(5.9, 5.2, sm(k)) : lerp(6.2, 4.9, sm(k))) - 1.6 * ck;
          const camXB = lerp(lerp(bx, bx + 0.8, sm(clamp(ps / 0.6))), lerp(-0.55, -0.4, sm(k)), sm(clamp((ps - 1.3) / 1.0)));
          cam.position.set((o.shot === 'B' ? camXB : bx - 0.25) + (-0.3 - (o.shot === 'B' ? -0.4 : 0)) * ck + noise(lt * 1.4, 4) * 0.04, (o.shot === 'B' ? 1.35 + 0.3 * ck : o.shot === 'W' ? 1.3 : lerp(0.55, 0.9, sm(k))) + noise(lt * 1.1, 5) * 0.03, dolly);
          cam.lookAt((o.shot === 'B' ? camXB - 0.4 : bx + 0.1) + (-0.32 + 0.8) * ck + noise(lt * 2.2, 6) * 0.01, (o.shot === 'W' ? 1.0 : lerp(o.shot === 'B' ? 1.0 : 1.35, 0.95, sm(k))) + 0.38 * ck, 0); cam.fov = 34 + (o.shot === 'B' ? 1.5 : 0) + k * 2; cam.updateProjectionMatrix();
          if (o.dcam) { const d = o.dcam; cam.position.set(d.x + noise(lt * 1.9, 21) * 0.015, d.y + Math.sin(lt * 1.6) * 0.012 + noise(lt * 2.6, 22) * 0.01, d.z); cam.lookAt(d.tx + noise(lt * 2.4, 23) * 0.01, d.ty, d.tz); cam.fov = d.fov || 62; cam.updateProjectionMatrix(); }
          ben.grp.visible = !o.dcam || !!o.dcam.showBen;
        },
      };
    }

        // ============ KÜCHE (Vorräte) ============
    function buildKitchen() {
      const sc = new T.Scene(); sc.background = new T.Color(0x0a0710); sc.fog = new T.Fog(0x140c16, 6, 16);
      const cam = new T.PerspectiveCamera(50, W / H, 0.05, 30);
      const tiles = tex(256, 256, (g, w, h) => { g.fillStyle = '#3a3440'; g.fillRect(0, 0, w, h); g.strokeStyle = '#26212c'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); } }, [4, 4]);
      const fl = plane(6, 6, mat({ map: tiles })); fl.rotation.x = -Math.PI / 2; sc.add(fl);
      const mkWall = (w, x, z, ry) => { const p = plane(w, 2.7, mat({ map: wallpaper })); p.position.set(x, 1.35, z); p.rotation.y = ry; sc.add(p); };
      mkWall(6, 0, -2.4, 0); mkWall(6, -2.6, 0.6, Math.PI / 2); mkWall(6, 2.6, 0.6, -Math.PI / 2);
      const ce = plane(6, 6, mat({ color: 0x2e2028 })); ce.rotation.x = Math.PI / 2; ce.position.set(0, 2.7, 0.6); sc.add(ce);
      const backT = tex(256, 128, (g, w, h) => { g.fillStyle = '#c8c2b0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#9a9484'; g.lineWidth = 3; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, [3, 1]);
      const splash = plane(3.4, 0.6, mat({ map: backT })); splash.position.set(-0.6, 1.25, -2.39); sc.add(splash);
      // Unterschränke + Arbeitsplatte
      const cab = mat({ color: 0x5a6a5a }), top = mat({ color: 0x2a2624 });
      const base = box(3.4, 0.86, 0.6, cab); base.position.set(-0.6, 0.43, -2.1); sc.add(base);
      const ctop = box(3.5, 0.05, 0.64, top); ctop.position.set(-0.6, 0.885, -2.1); sc.add(ctop);
      for (let i = 0; i < 5; i++) { const d = box(0.62, 0.76, 0.02, mat({ color: 0x667866 })); d.position.set(-2.0 + i * 0.68, 0.43, -1.79); sc.add(d); const hdl = box(0.12, 0.02, 0.03, mat({ color: 0xb8b8b8 })); hdl.position.set(-2.0 + i * 0.68, 0.72, -1.77); sc.add(hdl); }
      // Oberschrank mit Tür (öffnet), Dosen drin
      for (const [w, h, d, x, y, z] of [[1.3, 0.04, 0.36, -1.4, 1.67, -2.2], [1.3, 0.04, 0.36, -1.4, 2.33, -2.2], [0.04, 0.7, 0.36, -2.03, 2.0, -2.2], [0.04, 0.7, 0.36, -0.77, 2.0, -2.2], [1.3, 0.02, 0.34, -1.4, 2.0, -2.2]]) { const pz = box(w, h, d, cab); pz.position.set(x, y, z); sc.add(pz); }
      const inner = box(1.26, 0.66, 0.02, mat({ color: 0x3a3230 })); inner.position.set(-1.4, 2.0, -2.37); sc.add(inner);
      const cans = []; for (let i = 0; i < 5; i++) { const cn = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 0.13, 12), new T.MeshLambertMaterial({ color: [0xc8503a, 0xc8a03a, 0x6a9a4a, 0xc8503a, 0xb8b8c0][i], emissive: new T.Color(0x201008) })); cn.position.set(-1.85 + i * 0.2, 1.755, -2.12); sc.add(cn); cans.push(cn); }
      const noodle = box(0.24, 0.12, 0.08, mat({ color: 0xe8c040 })); noodle.position.set(-1.1, 2.08, -2.12); sc.add(noodle);
      const cdoor = new T.Group(); cdoor.position.set(-2.05, 2.0, -2.0); sc.add(cdoor); { const d = box(1.3, 0.7, 0.03, mat({ color: 0x667866 })); d.position.set(0.65, 0, 0.015); cdoor.add(d); }
      const ucab2 = box(1.1, 0.7, 0.36, cab); ucab2.position.set(0.3, 2.0, -2.2); sc.add(ucab2);
      // Kühlschrank mit Tür und Innenlicht
      const fr = box(0.8, 1.9, 0.68, mat({ color: 0xd8d8dc })); fr.position.set(1.9, 0.95, -2.02); sc.add(fr);
      const frIn = new T.Mesh(new T.PlaneGeometry(0.7, 1.75), new T.MeshBasicMaterial({ color: 0xfff4d8 })); frIn.position.set(1.9, 0.95, -1.675); sc.add(frIn);
      const shelvesF = []; for (let i = 0; i < 3; i++) { const sh = box(0.68, 0.02, 0.1, mat({ color: 0xbfc8d0, emissive: new T.Color(0x605a50) })); sh.position.set(1.9, 0.5 + i * 0.45, -1.66); sc.add(sh); shelvesF.push(sh); }
      const frDoor = new T.Group(); frDoor.position.set(2.3, 0, -1.67); sc.add(frDoor); { const d = box(0.8, 1.9, 0.06, mat({ color: 0xe4e4e8 })); d.position.set(-0.4, 0.95, 0.03); frDoor.add(d); const hd = box(0.03, 0.5, 0.04, mat({ color: 0x888888 })); hd.position.set(-0.72, 1.15, 0.08); frDoor.add(hd); }
      const frL = new T.PointLight(0xfff0d0, 0, 5, 1.4); frL.position.set(1.9, 1.1, -1.2); sc.add(frL); const frGlow = glow(0xfff0d0, 2.2, 0); frGlow.position.set(1.9, 0.95, -1.5); sc.add(frGlow);
      // Wasser (9 Flaschen) auf der Arbeitsplatte
      const water = []; for (let i = 0; i < 9; i++) { const b = new T.Mesh(new T.CylinderGeometry(0.055, 0.055, 0.3, 10), new T.MeshLambertMaterial({ color: 0x7fc4ee, emissive: new T.Color(0x1a3a52), transparent: true, opacity: 0.9 })); b.position.set(0.35 + (i % 5) * 0.13, 1.06, -2.15 + Math.floor(i / 5) * 0.15); sc.add(b); water.push(b); }
      // Fenster links: Nachbarhaus mit flackernden Fenstern, Blaulicht
      const skyT = tex(256, 256, (g, w, h) => { grad(g, w, h, [[0, '#04061a'], [1, '#1a2c5a']]); g.fillStyle = '#0a0d18'; g.fillRect(20, 60, 200, 200); for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { g.fillStyle = hash(r * 7 + c) > 0.6 ? '#ffcf7a' : '#141826'; g.fillRect(34 + c * 31, 74 + r * 30, 18, 16); } });
      const win = new T.Mesh(new T.PlaneGeometry(1.1, 1.0), new T.MeshBasicMaterial({ map: skyT })); win.position.set(-2.58, 1.6, -0.6); win.rotation.y = Math.PI / 2; sc.add(win);
      for (const [dy, dz, sy, sz] of [[0.52, 0, 0.08, 1.2], [-0.52, 0, 0.08, 1.2], [0, -0.58, 1.1, 0.08], [0, 0.58, 1.1, 0.08], [0, 0, 1.0, 0.04]]) { const f = box(0.08, sy, sz, mat({ color: 0x2b1c1a })); f.position.set(-2.56, 1.6 + dy, -0.6 + dz); sc.add(f); }
      const winFlick = []; for (let i = 0; i < 4; i++) { const g2 = glow(0xffcf7a, 0.16, 0.0); g2.position.set(-2.55, 1.4 + (i % 2) * 0.3, -0.85 + i * 0.15); g2.rotation.y = Math.PI / 2; sc.add(g2); winFlick.push(g2); }
      const polB = new T.PointLight(0x3a6aff, 0, 8, 1.3); polB.position.set(-2.1, 1.8, -0.6); sc.add(polB); const polR = new T.PointLight(0xff2a3a, 0, 8, 1.3); polR.position.set(-2.1, 1.5, -0.2); sc.add(polR);
      // Tisch mit Stühlen, Sachen werden draufgelegt
      const tbl = box(1.2, 0.05, 0.8, mat({ color: 0x6a4a34 })); tbl.position.set(0, 0.76, 0.4); sc.add(tbl);
      for (const [x, z] of [[-0.55, 0.05], [0.55, 0.05], [-0.55, 0.75], [0.55, 0.75]]) { const lg = box(0.05, 0.74, 0.05, mat({ color: 0x4a3224 })); lg.position.set(x, 0.37, z); sc.add(lg); }
      const chair = box(0.45, 0.45, 0.45, mat({ color: 0x5a4636 })); chair.position.set(-0.9, 0.22, 0.4); sc.add(chair);
      const tW = [], tC = []; for (let i = 0; i < 9; i++) { const b = water[i].clone(); b.position.set(-0.45 + (i % 5) * 0.12, 0.93, 0.25 + Math.floor(i / 5) * 0.14); b.visible = false; sc.add(b); tW.push(b); }
      for (let i = 0; i < 5; i++) { const c = cans[i].clone(); c.position.set(0.2 + (i % 3) * 0.14, 0.85, 0.3 + Math.floor(i / 3) * 0.16); c.visible = false; sc.add(c); tC.push(c); }
      const tN = noodle.clone(); tN.position.set(0.3, 0.84, 0.62); tN.visible = false; sc.add(tN);
      const cabL = new T.PointLight(0xffd8a0, 0, 3, 1.5); cabL.position.set(-1.4, 1.9, -1.3); sc.add(cabL); const lampT = new T.PointLight(0xffc890, 1.6, 4, 1.6); lampT.position.set(0, 2.2, 0.4); sc.add(lampT); const bulb = glow(0xffc890, 0.6, 0.7); bulb.position.set(0, 2.25, 0.4); sc.add(bulb);
      sc.add(new T.AmbientLight(0x2c3a70, 1.6));
      // Spüle + Wasserhahn + Behälter, die vollgefüllt werden
      const sink = box(0.6, 0.02, 0.4, mat({ color: 0x9aa4ac })); sink.position.set(-0.6, 0.892, -2.1); sc.add(sink);
      const fauc = new T.Group(); fauc.position.set(-0.6, 0.9, -2.33); sc.add(fauc); { const a = new T.Mesh(new T.CylinderGeometry(0.02, 0.02, 0.3, 8), mat({ color: 0xc0c8d0 })); a.position.y = 0.15; fauc.add(a); const b = new T.Mesh(new T.CylinderGeometry(0.018, 0.018, 0.22, 8), mat({ color: 0xc0c8d0 })); b.rotation.x = Math.PI / 2; b.position.set(0, 0.3, 0.11); fauc.add(b); }
      const stream = new T.Mesh(new T.CylinderGeometry(0.012, 0.016, 1, 8), new T.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.75 })); sc.add(stream);
      const conts = [];
      const mkC = (x, y, z, r, h, col) => { const g = new T.Group(); g.position.set(x, y, z); sc.add(g);
        const body = new T.Mesh(new T.CylinderGeometry(r, r * 0.92, h, 16, 1, true), new T.MeshLambertMaterial({ color: col, side: T.DoubleSide, transparent: true, opacity: 0.85 })); body.position.y = h / 2; g.add(body);
        const bot = new T.Mesh(new T.CircleGeometry(r * 0.92, 16), mat({ color: col })); bot.rotation.x = -Math.PI / 2; bot.position.y = 0.005; g.add(bot);
        const wat = new T.Mesh(new T.CylinderGeometry(r * 0.93, r * 0.88, 1, 16), new T.MeshLambertMaterial({ color: 0x4aa8e8, emissive: new T.Color(0x0a3050), transparent: true, opacity: 0.85 })); g.add(wat);
        conts.push({ g, wat, h }); return g; };
      mkC(-0.6, 0.895, -2.12, 0.12, 0.2, 0x6a6e74); // Topf im Becken
      mkC(-1.7, 0, -1.5, 0.16, 0.34, 0x3a6ab0); // Eimer
      mkC(-1.25, 0, -1.48, 0.17, 0.26, 0x6a6e74); // grosser Topf
      mkC(-0.85, 0, -1.45, 0.09, 0.32, 0xd8e4ee); mkC(-0.62, 0, -1.45, 0.09, 0.32, 0xd8e4ee); // Kanister
      for (let i = 0; i < 4; i++) mkC(-0.35 + i * 0.13, 0, -1.45, 0.05, 0.3, 0xcfe8ff); // Flaschen
      mkC(0.3, 0, -1.4, 0.15, 0.22, 0xb05030); // Schüssel
      conts.forEach((c) => { c.g.visible = false; });
      const ben = actor({}); sc.add(ben.grp);
      return {
        scene: sc, cam,
        update(t, o) { // o: lt, fridge 0..1, cab 0..1, nW, nC, noodle, ben{x,z,view,yaw,expr,pose,vis}, cam{x,y,z,tx,ty,tz,fov}
          const lt = o.lt;
          frDoor.rotation.y = -1.7 * (o.fridge || 0); frL.intensity = 4.5 * (o.fridge || 0); frGlow.material.opacity = 0.55 * (o.fridge || 0); frIn.visible = (o.fridge || 0) > 0.02;
          cdoor.rotation.y = -1.6 * (o.cab || 0); cabL.intensity = 3.5 * (o.cab || 0);
          water.forEach((b, i) => { b.visible = i >= (o.nW || 0); }); tW.forEach((b, i) => { b.visible = i < (o.nW || 0); });
          cans.forEach((c, i) => { c.visible = i >= (o.nC || 0); }); tC.forEach((c, i) => { c.visible = i < (o.nC || 0); }); noodle.visible = !o.noodle; tN.visible = !!o.noodle;
          const bl = Math.sin(lt * 6.8) > 0 ? 1 : 0; polB.intensity = 5 * bl; polR.intensity = 3.5 * (1 - bl);
          winFlick.forEach((g2, i) => { g2.material.opacity = Math.sin(lt * (3 + i) + i * 2) > 0.3 ? 0.8 : 0; });
          lampT.intensity = 1.6 * (0.85 + 0.15 * Math.sin(lt * 23) * Math.sin(lt * 7));
          { const fl = o.fill; const on = fl != null && fl >= 0; conts.forEach((c, i) => { c.g.visible = on; const lv = on ? clamp(fl * conts.length * 0.75 - i * 0.6, 0.02, 0.95) : 0; c.wat.scale.y = Math.max(0.001, lv * c.h); c.wat.position.y = lv * c.h / 2; });
            stream.visible = on && !!o.tap; const sy0 = 1.18, sy1 = 0.92 + (on ? clamp(fl * conts.length * 0.75, 0.02, 0.95) * 0.2 : 0); stream.scale.y = sy0 - sy1; stream.position.set(-0.6 + Math.sin(lt * 40) * 0.002, (sy0 + sy1) / 2, -2.12); }
          const b = o.ben || {}; ben.grp.visible = b.vis !== false; ben.grp.position.set(b.x || 0, 0, b.z || -0.6); ben.grp.scale.x = b.flip ? -1 : 1;
          ben.draw({ kind: 'ben', variant: 'A', view: b.view || 'front', yaw: b.yaw || 0, pose: b.pose || 'idle', wear: 0.1, seed: 7, expr: b.expr || 'scared', speed: b.pose === 'walk' ? 0.9 : 1 }, lt);
          const c = o.cam; cam.position.set(c.x + noise(lt * 1.6, 71) * 0.02, c.y + noise(lt * 1.9, 72) * 0.015, c.z); cam.lookAt(c.tx, c.ty, c.tz); cam.fov = c.fov || 50; cam.updateProjectionMatrix();
        },
      };
    }

    // ============ SCHLAFZIMMER (First Person, Ben liegt im Bett) ============
    function buildBedroom() {
      const sc = new T.Scene(); sc.background = new T.Color(0x0a0710); sc.fog = new T.Fog(0x120a16, 5, 14);
      const cam = new T.PerspectiveCamera(74, W / H, 0.05, 30);
      const fl = plane(5, 5, mat({ map: wood })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 0); sc.add(fl);
      const mkWall = (w, x, z, ry) => { const p = plane(w, 2.7, mat({ map: wallpaper })); p.position.set(x, 1.35, z); p.rotation.y = ry; sc.add(p); };
      mkWall(5, 0, -2.4, 0); mkWall(5, -2.4, 0, Math.PI / 2); mkWall(5, 2.4, 0, -Math.PI / 2); mkWall(5, 0, 2.4, Math.PI);
      const ce = plane(5, 5, mat({ color: 0x3a2430 })); ce.rotation.x = Math.PI / 2; ce.position.set(0, 2.7, 0); sc.add(ce);
      // Bett
      const frame = box(1.6, 0.34, 2.2, mat({ color: 0x3a2418 })); frame.position.set(0, 0.17, 0.2); sc.add(frame);
      const matt = box(1.5, 0.2, 2.1, mat({ color: 0x8a8498 })); matt.position.set(0, 0.44, 0.2); sc.add(matt);
      const blanketT = tex(256, 256, (g, w, h) => { grad(g, w, h, [[0, '#3a4a78'], [1, '#2a3560']]); g.strokeStyle = 'rgba(180,200,255,0.18)'; g.lineWidth = 6; for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(0, i * 28 + 8); g.bezierCurveTo(w * 0.3, i * 28 - 10, w * 0.7, i * 28 + 26, w, i * 28 + 6); g.stroke(); } speckle(g, w, h, 500, 0.1, ['#000', '#fff']); });
      const blanket = box(1.56, 0.16, 1.3, mat({ map: blanketT })); blanket.position.set(0, 0.64, -0.15); sc.add(blanket);
      const fold = box(1.56, 0.1, 0.4, mat({ map: blanketT })); fold.position.set(0, 0.7, 0.55); fold.rotation.x = -0.2; sc.add(fold);
      const pillow = box(0.8, 0.16, 0.45, mat({ color: 0x9a94a8 })); pillow.position.set(0, 0.62, 1.1); sc.add(pillow);
      const head = box(1.6, 0.9, 0.08, mat({ color: 0x3a2418 })); head.position.set(0, 0.6, 1.34); sc.add(head);
      // Nachttisch RECHTS neben dem Bett mit Radio + Wecker
      const ns = box(0.5, 0.62, 0.46, mat({ color: 0x4d3326 })); ns.position.set(1.05, 0.31, 0.9); sc.add(ns);
      const radioG = new T.Group(); radioG.position.set(1.05, 0.62, 0.78); radioG.rotation.y = -Math.PI / 2; sc.add(radioG);
      const rb = box(0.44, 0.26, 0.2, mat({ color: 0x5c4630 })); rb.position.set(0, 0.13, 0); radioG.add(rb);
      const rdial = new T.Mesh(new T.PlaneGeometry(0.22, 0.07), new T.MeshBasicMaterial({ color: 0x5a3a18 })); rdial.position.set(-0.07, 0.17, 0.101); radioG.add(rdial);
      const rspk = new T.Mesh(new T.CircleGeometry(0.075, 16), new T.MeshBasicMaterial({ color: 0x1a120c })); rspk.position.set(0.12, 0.12, 0.101); radioG.add(rspk);
      const rant = box(0.012, 0.5, 0.012, mat({ color: 0xbbbbbb })); rant.position.set(0.18, 0.45, -0.05); rant.rotation.z = -0.35; radioG.add(rant);
      const rglow = glow(0xff2a1c, 0.7, 0.0); rglow.position.set(0, 0.16, 0.18); radioG.add(rglow);
      const clockT = tex(256, 128, (g, w, h) => { g.fillStyle = '#120808'; g.fillRect(0, 0, w, h); g.fillStyle = '#ff2a1c'; g.font = '84px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('03:47', w / 2, h / 2 + 4); });
      const clockG = new T.Group(); clockG.position.set(1.05, 0.62, 1.12); clockG.rotation.y = -Math.PI / 2; sc.add(clockG);
      const cb = box(0.2, 0.1, 0.08, mat({ color: 0x1a1214 })); cb.position.y = 0.05; clockG.add(cb);
      const cf = new T.Mesh(new T.PlaneGeometry(0.17, 0.085), new T.MeshBasicMaterial({ map: clockT })); cf.position.set(0, 0.05, 0.041); clockG.add(cf);
      const cglow = glow(0xff2a1c, 0.5, 0.35); cglow.position.set(0, 0.05, 0.1); clockG.add(cglow);
      // Fenster links mit Blaulicht
      const skyT = tex(256, 256, (g, w, h) => { grad(g, w, h, [[0, '#04061a'], [0.55, '#0e1c44'], [1, '#26407a']]); g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 40; i++) g.fillRect(hash(i * 7.1) * w, hash(i * 3.3) * h * 0.55, 1.5, 1.5); g.fillStyle = '#080c1a'; for (let i = 0; i < 12; i++) { const bh = 40 + hash(i * 4.1) * 110; g.fillRect(i * 22 - 6, h - bh, 20, bh); } g.fillStyle = 'rgba(255,200,110,0.85)'; for (let i = 0; i < 26; i++) g.fillRect(hash(i * 5.3) * w, h - 12 - hash(i * 2.7) * 110, 3, 4); });
      const win = new T.Mesh(new T.PlaneGeometry(1.2, 1.3), new T.MeshBasicMaterial({ map: skyT })); win.position.set(-2.38, 1.5, -0.3); win.rotation.y = Math.PI / 2; sc.add(win);
      for (const [dy, dz, sy, sz] of [[0.68, 0, 0.1, 1.4], [-0.68, 0, 0.1, 1.4], [0, -0.66, 1.4, 0.1], [0, 0.66, 1.4, 0.1], [0, 0, 1.3, 0.05]]) { const f = box(0.08, sy, sz, mat({ color: 0x2b1c1a })); f.position.set(-2.36, 1.5 + dy, -0.3 + dz); sc.add(f); }
      const cur = (z) => { const c = box(0.05, 1.7, 0.3, mat({ color: 0x7a3a46 })); c.position.set(-2.3, 1.5, z); sc.add(c); }; cur(-1.05); cur(0.45);
      const polBlue = new T.PointLight(0x3a6aff, 0, 7, 1.4); polBlue.position.set(-1.9, 1.5, -0.3); sc.add(polBlue);
      const polRed = new T.PointLight(0xff2a3a, 0, 7, 1.4); polRed.position.set(-1.9, 1.3, 0.3); sc.add(polRed);
      // Tür zum Wohnzimmer (hinten), Schrank
      const door = box(0.9, 2.0, 0.06, mat({ map: doorTex('') })); door.position.set(0.7, 1.0, -2.36); sc.add(door);
      const dgap = glow(0xff6a3a, 1.2, 0.35); dgap.scale.set(1, 0.1, 1); dgap.position.set(0.7, 0.04, -2.3); sc.add(dgap);
      const ward = box(1.0, 2.1, 0.5, mat({ color: 0x3a2a24 })); ward.position.set(-1.5, 1.05, -2.1); sc.add(ward);
      const chair = box(0.45, 0.45, 0.45, mat({ color: 0x5a4636 })); chair.position.set(1.5, 0.22, -1.2); sc.add(chair);
      const rug = plane(1.4, 2.0, mat({ color: 0x52303a })); rug.rotation.x = -Math.PI / 2; rug.position.set(-0.2, 0.01, -1.3); sc.add(rug);
      sc.add(new T.AmbientLight(0x2c3a70, 1.9)); const moon = new T.DirectionalLight(0x6a80ff, 0.9); moon.position.set(-4, 3, 1); sc.add(moon);
      const radioL = new T.PointLight(0xff3a24, 0, 5, 1.5); radioL.position.set(0.9, 0.9, 0.78); sc.add(radioL);
      const phoneB = box(0.16, 0.015, 0.08, mat({ color: 0x111116 })); phoneB.position.set(1.0, 0.63, 1.0); phoneB.rotation.y = 0.3; sc.add(phoneB);
      const phoneS = new T.Mesh(new T.PlaneGeometry(0.14, 0.065), new T.MeshBasicMaterial({ color: 0x101018 })); phoneS.rotation.x = -Math.PI / 2; phoneS.rotation.z = 0.3; phoneS.position.set(1.0, 0.639, 1.0); sc.add(phoneS);
      const phoneG = glow(0xff3a3a, 0.7, 0); phoneG.position.set(1.0, 0.7, 1.0); sc.add(phoneG);
      const eyeL = new T.PointLight(0xffd9a0, 0, 4, 1.6); eyeL.position.set(0, 1.5, 0.2); sc.add(eyeL);
      return {
        scene: sc, cam,
        update(t, o) { // o.lt: Sekunden seit Szenenstart
          const lt = o.lt, sir = o.siren || 0, vo = o.voice || 0;
          const flick = 0.5 + 0.5 * Math.sin(lt * 14) * Math.sin(lt * 3.7);
          rglow.material.opacity = sir * (0.16 + 0.14 * flick) + vo * 0.05; radioL.intensity = sir * (1.4 + 2.2 * flick) + vo * 0.8; rdial.material.color.setHex(sir > 0.1 ? 0xff5a2a : 0x5a3a18);
          radioG.position.x = 1.05 + noise(lt * 55, 3) * 0.0025 * sir;
          const bl = Math.sin(lt * 6.5) > 0 ? 1 : 0; polBlue.intensity = (0.6 + 6 * bl) * (o.pol == null ? 1 : o.pol); polRed.intensity = (0.4 + 6 * (1 - bl)) * (o.pol == null ? 1 : o.pol); cglow.material.opacity = 0.3 + 0.1 * Math.sin(lt * 2);
          eyeL.intensity = o.eye || 0;
          // Kamera-Choreografie (lt in Sekunden ab Szenenstart)
          const sit = sm(clamp((lt - (o.sit - 0)) / 1.1)), stand = sm(clamp((lt - o.stand) / 1.5)), rea = sm(clamp((lt - o.react) / 0.25)), rec = sm(clamp((lt - o.react - 0.9) / 1.8)), tur = sm(clamp((lt - o.react - 0.9) / 1.5));
          const look = o.look != null ? o.look : sm(clamp((lt - 0.3) / 1.0)); // Kopf dreht sich zum Nachttisch (rechts)
          const px = lerp(lerp(0, -0.05, sit), 0.15, stand) - rea * 0.12; const py = lerp(lerp(0.74, 1.12, sit), 1.58, stand) - rea * 0.05; const pz = lerp(lerp(1.25, 1.0, sit), 0.6, stand) + rea * 0.25;
          cam.position.set(px + Math.sin(lt * 1.3) * 0.006 + noise(lt * 6, 51) * 0.004 * (1 + sir * 2) + noise(lt * 30, 52) * 0.02 * rea * (1 - rec), py + Math.sin(lt * 1.9) * 0.01 + Math.sin(lt * 0.8) * 0.006 * (1 - sit) + noise(lt * 31, 53) * 0.02 * rea * (1 - rec), pz);
          // Blickziel: erst Zimmerdecke, dann Wecker/Radio (rechts), dann Tür
          const tCeil = [0.1, 2.0, -1.2], tRadio = [1.05, 0.78 + 0.1 * stand, 0.84], tDoor = [0.6, 1.3, -2.4];
          let tx = lerp(tCeil[0], tRadio[0], look), ty = lerp(tCeil[1], tRadio[1], look), tz = lerp(tCeil[2], tRadio[2], look);
          tx = lerp(tx, tDoor[0], tur); ty = lerp(ty, tDoor[1], tur); tz = lerp(tz, tDoor[2], tur);
          cam.lookAt(tx + noise(lt * 2.1, 54) * 0.01 + (o.lx || 0), ty + noise(lt * 1.7, 55) * 0.01 + (o.ly || 0), tz); cam.fov = 74 + rea * 9 * (1 - rec); cam.updateProjectionMatrix();
          phoneS.material.color.setHex(o.phone > 0.5 && Math.sin(lt * 18) > -0.2 ? 0xff3a3a : 0x101018); phoneG.material.opacity = (o.phone || 0) * (0.5 + 0.4 * Math.sin(lt * 18));
          if (o.dcam) { const d = o.dcam; cam.position.set(d.x + noise(lt * 1.9, 61) * 0.01, d.y + noise(lt * 2.3, 62) * 0.008, d.z); cam.lookAt(d.tx, d.ty, d.tz); cam.fov = d.fov || 60; cam.updateProjectionMatrix(); }
        },
      };
    }

    // ============ FLUR (First Person) ============
    function buildHall() {
      const sc = new T.Scene(); sc.background = new T.Color(0x0e0a10); sc.fog = new T.Fog(0x1c1420, 16, 40);
      const cam = new T.PerspectiveCamera(72, W / H, 0.05, 40);
      const LEN = 12, ZE = -5.0; let dr4A, dw4A, dr4C, dw4C;
      const fl = plane(1.9, LEN, mat({ map: lino })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, ZE + LEN / 2); sc.add(fl);
      const ce = plane(1.9, LEN, mat({ color: 0x1c1618 })); ce.rotation.x = Math.PI / 2; ce.position.set(0, 2.5, ZE + LEN / 2); sc.add(ce);
      for (const s of [-1, 1]) { const segs = s < 0 ? [[0, 7.4], [9.1, LEN]] : [[0, LEN]]; for (const [q0, q1] of segs) { const w = plane(q1 - q0, 2.5, mat({ map: hallWall, color: 0x9fb0b8 })); w.rotation.y = -s * Math.PI / 2; w.position.set(s * 0.95, 1.25, ZE + (q0 + q1) / 2); sc.add(w); }
        // Nachbartüren
        for (const z of [-0.5, -3.0, 1.2]) { const hg = new T.Group(); hg.position.set(s * 0.93, 0, z + 0.45); sc.add(hg); const d = box(0.06, 2.0, 0.9, mat({ map: doorTex(s < 0 ? '4A' : '4C') })); d.position.set(0, 1.0, -0.45); hg.add(d);
          const dw = new T.Mesh(new T.PlaneGeometry(0.9, 2.0), new T.MeshBasicMaterial({ color: 0x4a2c18 })); dw.rotation.y = -s * Math.PI / 2; dw.position.set(s * 0.945, 1.0, z); dw.visible = false; sc.add(dw);
          if (s < 0 && z === 1.2) { dr4A = hg; dw4A = dw; } if (s > 0 && z === -3.0) { dr4C = hg; dw4C = dw; } } }
      const endW = plane(1.9, 2.5, mat({ map: hallWall })); endW.position.set(0, 1.25, ZE - 0.12); sc.add(endW);
      // Tür am Ende (die Tür aus der Wohnung)
      const door = new T.Group(); door.position.set(0, 0, ZE + 0.02); sc.add(door);
      const slab = box(1.02, 2.1, 0.07, new T.MeshBasicMaterial({ map: doorTex('4B'), color: 0xcfcfcf })); slab.position.set(0, 1.05, 0); door.add(slab);
      const frame = box(1.2, 2.2, 0.1, mat({ color: 0x241a18 })); frame.position.set(0, 1.1, ZE - 0.06); sc.add(frame);
      const peep = new T.Mesh(new T.CircleGeometry(0.018, 10), new T.MeshBasicMaterial({ color: 0xffb347 })); peep.position.set(0, 1.55, 0.04); door.add(peep);
      const peepG = glow(0xffb347, 0.3, 0.7); peepG.position.set(0, 1.55, 0.06); door.add(peepG);
      const gap = glow(0xff2a1c, 1.5, 0.9); gap.scale.set(1, 0.12, 1); gap.position.set(0, 0.05, 0.05); door.add(gap);
      const gapF = new T.Mesh(new T.PlaneGeometry(1.0, 1.4), new T.MeshBasicMaterial({ map: glowTex, color: 0xff2a1c, transparent: true, opacity: 0.6, blending: T.AdditiveBlending, depthWrite: false })); gapF.rotation.x = -Math.PI / 2; gapF.position.set(0, 0.012, ZE + 0.6); sc.add(gapF);
      // Hände unter der Tür + Füße-Schatten
      const hands = []; for (let i = 0; i < 4; i++) { const h = actor({ cw: 260, ch: 190 }); h.mesh.rotation.x = -Math.PI / 2 + 1.2; h.grp.position.set(-0.3 + i * 0.2, 0.0, ZE + 0.1); h.sh.visible = false; sc.add(h.grp); hands.push(h); }
      const handSpr = (cx, o) => { // zeichnet eine Hand, die unter der Tür herausgreift
        cx.clearRect(0, 0, 260, 190); cx.save(); cx.translate(130, 0); cx.rotate(o.rot || 0);
        cx.fillStyle = '#8c9a88'; cx.strokeStyle = '#1d1420'; cx.lineWidth = 6; cx.lineCap = 'round'; cx.lineJoin = 'round';
        const L = 60 + o.ext * 100; cx.beginPath(); cx.moveTo(-26, 0); cx.lineTo(-22, L); cx.quadraticCurveTo(0, L + 26, 22, L); cx.lineTo(26, 0); cx.closePath(); cx.fill(); cx.stroke();
        for (let i = -2; i <= 2; i++) { cx.beginPath(); const fx = i * 11; cx.moveTo(fx, L - 4); cx.lineTo(fx + i * 4 + Math.sin(o.k + i) * 6, L + 34 + (2 - Math.abs(i)) * 6); cx.lineWidth = 11; cx.strokeStyle = '#1d1420'; cx.stroke(); cx.lineWidth = 7; cx.strokeStyle = '#8c9a88'; cx.stroke(); cx.fillStyle = '#d8d2b0'; cx.beginPath(); cx.arc(fx + i * 4 + Math.sin(o.k + i) * 6, L + 36 + (2 - Math.abs(i)) * 6, 3.5, 0, TAU); cx.fill(); }
        cx.fillStyle = '#7a0f14'; cx.beginPath(); cx.ellipse(0, L * 0.5, 14, 7, 0.3, 0, TAU); cx.fill(); cx.restore();
      };
      // Lampen
      const lamps = []; for (const z of [1.6, -1.8]) { const l = box(0.3, 0.06, 0.12, new T.MeshBasicMaterial({ color: 0xffe9b0 })); l.position.set(0, 2.45, z); sc.add(l); const g = glow(0xffe0a0, 1.4, 0.4); g.rotation.x = Math.PI / 2; g.position.set(0, 2.38, z); sc.add(g); const pl = new T.PointLight(0xffe0a0, 10, 9, 1.4); pl.position.set(0, 2.2, z); sc.add(pl); lamps.push({ l, g, pl }); }
      const hallAmb = new T.AmbientLight(0xa090b0, 3.6); sc.add(hallAmb);
      const redL = new T.PointLight(0xff2a1c, 4, 5, 1.5); redL.position.set(0, 0.4, ZE + 0.7); sc.add(redL);
      const torch = new T.SpotLight(0xfff0c8, 16, 14, 0.5, 0.7, 1.6); sc.add(torch); sc.add(torch.target);
      { const sf = plane(1.8, 1.7, mat({ color: 0x1a1216 })); sf.rotation.x = -Math.PI / 2; sf.position.set(-1.85, 0.002, ZE + 8.25); sc.add(sf); const sb = plane(1.7, 2.5, new T.MeshBasicMaterial({ color: 0x0b0709 })); sb.rotation.y = Math.PI / 2; sb.position.set(-2.75, 1.25, ZE + 8.25); sc.add(sb); const sl = new T.PointLight(0x884030, 2.0, 5, 1.6); sl.position.set(-1.6, 1.9, ZE + 8.25); sc.add(sl); }
      const hookZ = actor({}); hookZ.grp.rotation.y = Math.PI; hookZ.grp.visible = false; hookZ.sh.visible = false; sc.add(hookZ.grp);
      const zs = [0, 1, 2].map((i) => { const a = actor({}); a.grp.rotation.y = Math.PI; a.grp.visible = false; a.sh.visible = false; sc.add(a.grp); return a; });
      const hz = []; for (let i = 0; i < 7; i++) { const z = F3.make('zom', 40 + i); z.visible = false; sc.add(z); hz.push({ z, x: [-0.15, 0.3, -0.45, 0.5, 0.0, -0.3, 0.35][i], d: i * 0.28 + (i % 2) * 0.1 }); }
      const npcCfg = [{ seed: 5, hat: '#b8442a', sc: 1.0 }, { seed: 9, hat: '#3d6fa8', sc: 1.0 }, { seed: 14, hat: '#d8c04a', sc: 0.62 }];
      const npcs = npcCfg.map((c) => { const a = actor({}); a.grp.rotation.y = Math.PI; a.grp.visible = false; a.sh.visible = false; sc.add(a.grp); return { a, c }; });
      // Treppenhaus-Details: Schild, Fenster mit Mondlicht, Geländer, Briefkästen
      const signT = tex(256, 96, (g, w, h) => { g.fillStyle = '#0d5a2a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8ffe8'; g.font = '56px Anton, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TREPPE', w / 2, h / 2 + 4); });
      const sign = new T.Mesh(new T.PlaneGeometry(0.7, 0.26), new T.MeshBasicMaterial({ map: signT })); sign.position.set(0, 2.12, ZE + LEN - 0.1); sign.rotation.y = Math.PI; sc.add(sign);
      const stairWin = new T.Mesh(new T.PlaneGeometry(1.5, 1.7), new T.MeshBasicMaterial({ color: 0x7c92e0 })); stairWin.position.set(0, 1.45, ZE + LEN - 0.06); stairWin.rotation.y = Math.PI; sc.add(stairWin);
      for (const [bx2, by2, bw, bh] of [[0, 1.45, 0.06, 1.7], [0, 1.45, 1.5, 0.06], [-0.38, 1.45, 0.04, 1.7], [0.38, 1.45, 0.04, 1.7]]) { const br = box(bw, bh, 0.04, mat({ color: 0x14182a })); br.position.set(bx2, by2, ZE + LEN - 0.1); sc.add(br); }
      const railM = mat({ color: 0x20262e }); const rail = box(1.9, 0.06, 0.06, railM); rail.position.set(0, 1.0, ZE + LEN - 0.5); sc.add(rail);
      for (let i = 0; i < 9; i++) { const p = box(0.04, 1.0, 0.04, railM); p.position.set(-0.85 + i * 0.2125, 0.5, ZE + LEN - 0.5); sc.add(p); }
      const mbox = box(0.1, 0.9, 1.7, mat({ color: 0x6a7480 })); mbox.position.set(0.9, 1.3, ZE + LEN - 3.2); sc.add(mbox);
      for (let i = 0; i < 6; i++) { const sl = box(0.02, 0.05, 0.22, mat({ color: 0x15181c })); sl.position.set(0.84, 1.0 + (i % 2) * 0.35, ZE + LEN - 3.9 + Math.floor(i / 2) * 0.55); sc.add(sl); }
      const endLamp = new T.PointLight(0xffd9a0, 5, 7, 1.5); endLamp.position.set(0, 2.2, ZE + 1.2); sc.add(endLamp);
      // Splitter (Tür bricht)
      const planks = []; for (let i = 0; i < 6; i++) { const p = box(0.18 + hash(i) * 0.1, 0.5 + hash(i * 3) * 0.5, 0.05, mat({ map: doorTex('') })); p.visible = false; sc.add(p); planks.push(p); }
      // ---- Teil 2: Flur-Gang (Stromausfall, stehende Zombies, Wecker-Lockmanöver) ----
      const benH = actor({}); benH.grp.visible = false; sc.add(benH.grp);
      const annaH = actor({}); annaH.grp.visible = false; annaH.sh.visible = false; sc.add(annaH.grp);
      const clkG = new T.Group(); { const b = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 0.05, 16), new T.MeshLambertMaterial({ color: 0xc02a2a, emissive: new T.Color(0x601010) })); b.rotation.x = Math.PI / 2; clkG.add(b); const fc = new T.Mesh(new T.CircleGeometry(0.055, 16), new T.MeshBasicMaterial({ color: 0xf4f0e0 })); fc.position.z = 0.026; clkG.add(fc); for (const sx of [-1, 1]) { const bl = new T.Mesh(new T.SphereGeometry(0.032, 8, 6), new T.MeshLambertMaterial({ color: 0xd8d0a0 })); bl.position.set(sx * 0.05, 0.07, 0); clkG.add(bl); } } clkG.visible = false; sc.add(clkG);
      const clkGlow = glow(0xff3a3a, 0.7, 0); sc.add(clkGlow);
      function walk(t, o) { // o: {cam, amb, torch, lamps, zs:[{x,z,ry,sp,amp,lean,arms,hz}], ben, anna, open4C, clk, redGap, tt}
        const c = o.cam; cam.position.set(c.x, c.y, c.z); cam.lookAt(c.tx, c.ty, c.tz); cam.fov = c.fov || 60; cam.updateProjectionMatrix();
        hallAmb.intensity = o.amb == null ? 0.7 : o.amb;
        const tt = o.tt || 0;
        lamps.forEach((L, i) => { const f = o.lamps == null ? 0 : o.lamps; L.pl.intensity = 7 * f; L.g.material.opacity = 0.45 * f; L.l.material.color.setScalar(clamp(0.25 + f * 0.75, 0.2, 1)); });
        endLamp.intensity = o.lamps == null ? 0 : 5 * o.lamps;
        const dir = new T.Vector3(c.tx - c.x, c.ty - c.y, c.tz - c.z).normalize();
        torch.position.set(c.x + 0.12, c.y - 0.1, c.z); torch.target.position.set(c.x + dir.x * 6 + (o.sway || 0), c.y + dir.y * 6, c.z + dir.z * 6); torch.intensity = o.torch == null ? 0 : o.torch;
        gap.visible = gapF.visible = true; gap.material.opacity = (o.redGap == null ? 0.5 : o.redGap) * (0.8 + 0.2 * Math.sin(tt * 8.7)); gapF.material.opacity = (o.redGap == null ? 0.5 : o.redGap) * 0.8; redL.intensity = 3 * (o.redGap == null ? 0.5 : o.redGap) * 2;
        peepG.visible = peep.visible = false;
        hands.forEach((h) => { h.mesh.visible = false; }); planks.forEach((p) => { p.visible = false; }); slab.visible = true; hookZ.grp.visible = false; npcs.forEach((n) => { n.a.grp.visible = false; }); zs.forEach((z) => { z.grp.visible = false; });
        door.position.x = 0; door.rotation.y = o.doorOpen ? -1.3 * o.doorOpen : 0; door.position.z = ZE + 0.02;
        hz.forEach((h, i) => { const q = o.zs && o.zs[i]; h.z.visible = !!(q && q.vis !== false); if (!h.z.visible) return; h.z.position.set(q.x, 0, q.z); h.z.rotation.y = q.ry == null ? Math.PI : q.ry; F3.pose(h.z, (q.tt == null ? tt : q.tt) + i * 0.7, { sp: q.sp == null ? 1.2 : q.sp, amp: q.amp == null ? 0.12 : q.amp, lean: q.lean == null ? 0.12 : q.lean, arms: q.arms == null ? -1.15 : q.arms, headZ: Math.sin(tt * 0.9 + i * 2) * 0.22, headX: Math.sin(tt * 0.6 + i) * 0.08 }); });
        const o4 = o.open4C || 0; dr4C.rotation.y = 1.0 * o4; dw4C.visible = o4 > 0.02;
        const put2 = (A, q, female) => { if (!q || q.vis === false) { A.grp.visible = false; return; } A.grp.visible = true; A.grp.position.set(q.x, q.hop || 0, q.z); const s2 = q.sc || 1.1; A.grp.scale.set(s2 * (q.flip || 1), s2, s2); A.grp.rotation.z = q.rz || 0; if (A.mesh.material.color) A.mesh.material.color.setScalar(q.lit == null ? 0.7 : q.lit);
          A.draw({ kind: female ? 'npc' : 'ben', variant: 'A', view: q.view === 'back' ? 'front' : (q.view || 'front'), back: q.view === 'back', yaw: q.yaw || 0, pose: q.pose || 'idle', female: !!female, panic: !!female, expr: q.expr || 'scared', seed: female ? 5 : 7, hat: '#b8442a', wear: 0.1, speed: q.speed || 1, mouth: q.mouth }, q.tt == null ? tt : q.tt); };
        put2(benH, o.ben, false); put2(annaH, o.anna, true);
        const k = o.clk; clkG.visible = !!(k && k.vis); clkGlow.visible = clkG.visible; if (clkG.visible) { clkG.position.set(k.x, k.y, k.z); clkG.rotation.set(k.rx || 0, 0, k.rz || 0); const ring = k.ring ? (Math.sin(tt * 60) > 0 ? 1 : 0.4) : 0; clkG.position.x += k.ring ? Math.sin(tt * 90) * 0.01 : 0; clkGlow.position.set(k.x, k.y + 0.03, k.z + 0.05); clkGlow.material.opacity = ring * 0.9; clkGlow.lookAt(cam.position); }
      }
      return {
        scene: sc, cam, door, torch, walk,
        update(t, o) { // o: {lt, dur, knocks:[{k:0..1,big}], burst}
          const lt = o.lt, k = clamp(lt / o.dur);
          const walk = sm(clamp(lt / (o.dur - 0.35)));
          const z = lerp(3.4, -2.7, walk) + (o.tb > 0 ? Math.min(o.tb, 1.6) * 1.7 : 0); const bob = Math.sin(lt * 7.2) * 0.022 * (1 - walk * 0.6), sway = Math.sin(lt * 3.6) * 0.018;
          cam.position.set(sway + noise(lt * 2.2, 11) * 0.012, 1.62 + bob + noise(lt * 1.7, 12) * 0.01, z);
          const look = lerp(-0.06, 0.02, k); cam.lookAt(sway * 0.5, 1.5 + look * 1 + Math.sin(lt * 7.2) * 0.012, ZE); cam.fov = 72 - walk * 10 + (o.kn || 0) * 2; cam.updateProjectionMatrix();
          torch.position.copy(cam.position).add(new T.Vector3(0.12, -0.08, 0)); torch.target.position.set(sway * 0.3 + noise(lt * 3.1, 13) * 0.06, 1.4, ZE);
          const kn = o.kn || 0; door.position.x = noise(lt * 46, 15) * 0.014 * kn; door.rotation.y = noise(lt * 41, 16) * 0.018 * kn; door.position.z = ZE + 0.02 + kn * 0.015;
          lamps.forEach((L, i) => { const f = 0.75 + 0.25 * Math.sin(lt * (17 + i * 4)) * Math.sin(lt * 5 + i) + noise(lt * 9, 20 + i) * 0.15 - (o.dark || 0) * (i ? 0.9 : 0.5); L.pl.intensity = 7 * clamp(f, 0.05, 1.2); L.g.material.opacity = 0.45 * clamp(f, 0.05, 1); L.l.material.color.setScalar(clamp(0.5 + f * 0.5, 0.2, 1)); });
          const fl2 = 0.6 + 0.4 * Math.sin(lt * 8.7) * Math.sin(lt * 2.9) + kn * 0.6; gap.material.opacity = clamp(0.5 + fl2 * 0.5, 0, 1); redL.intensity = 3 + fl2 * 6; gapF.material.opacity = 0.5 + fl2 * 0.35;
          hands.forEach((h, i) => { const ext = clamp((lt - o.handsAt - i * 0.1) / 0.6) * (0.5 + 0.5 * Math.sin(lt * 5 + i * 2) * 0.3 + 0.5); const show = lt > o.handsAt + i * 0.1; h.mesh.visible = show; handSpr(h.cx, { ext: ext * (0.7 + (i % 2) * 0.3), k: lt * 6 + i, rot: (i - 1.5) * 0.15 + Math.sin(lt * 7 + i) * 0.1 }); h.t.needsUpdate = true; h.grp.position.set(-0.32 + i * 0.21, 0.003, ZE + 0.02); });
          hz.forEach((h, i) => { const tb = (o.tb == null ? -1 : o.tb) - h.d; h.z.visible = tb >= 0; if (tb < 0) return; const camz = cam.position.z; const zz = Math.min(ZE - 0.6 + tb * (3.4 + i * 0.2), camz - 1.9 - i * 0.6); h.z.position.set(h.x * (1 - Math.min(1, tb * 0.8) * 0.4), 0, zz); h.z.rotation.y = 0; F3.pose(h.z, o.lt + i, { sp: 9, amp: 0.9, lean: 0.35, arms: -1.5, headZ: Math.sin(o.lt * 3 + i) * 0.3 }); });
          // Türbruch
          const b = o.burst; slab.visible = !(b >= 0); planks.forEach((p, i) => { p.visible = b >= 0; if (b >= 0) { const v = b; p.position.set((hash(i) - 0.5) * 0.9 + (hash(i + 5) - 0.5) * v * 2.2, 1.0 + (hash(i * 3) - 0.5) * 1.6 + v * 2.0 - v * v * 3.5, ZE + 0.05 + v * (3.0 + hash(i * 7) * 3.0)); p.rotation.set(v * (hash(i) * 8 - 4), v * (hash(i * 2) * 8 - 4), v * (hash(i * 5) * 8 - 4)); } });
          npcs.forEach((n) => { n.a.grp.visible = !!o.peep; }); zs.forEach((z) => { z.grp.visible = false; }); if (!o.peep) torch.intensity = 16;
          gap.visible = gapF.visible = !o.peep; peepG.visible = peep.visible = !o.peep;
          hookZ.grp.visible = false;
          if (o.peep) {
            const pt = o.pt || 0; cam.position.set(0, 1.58, ZE + 0.25); cam.lookAt(0, 1.5, ZE + 8); cam.fov = 96; cam.updateProjectionMatrix(); torch.intensity = 0; redL.intensity = 0;
            hands.forEach((h) => { h.mesh.visible = false; }); planks.forEach((p) => { p.visible = false; }); 
            const ph = o.ph; hz.forEach((h) => { h.z.visible = false; });
            lamps.forEach((L) => { L.pl.intensity *= 0.45; });
            const lipv = (tt) => { const L = globalThis.LIPW; return L ? (L[Math.floor(tt * 60)] || 0) : null; };
            const put = (n, x, z, vis, rz, view, flip, spd, expr, sz, hop, yaw, pose, mouth) => { n.a.grp.visible = vis; n.a.grp.position.set(x, hop || 0, z); const kk2 = n.c.sc * (sz || 1); n.a.grp.scale.set(kk2 * (flip || 1), kk2, kk2); if (n.a.mesh && n.a.mesh.material && n.a.mesh.material.color) n.a.mesh.material.color.setScalar(0.5); n.a.grp.rotation.z = rz || 0; if (vis) n.a.draw({ kind: 'npc', view: view === 'back' ? 'front' : (view || 'front'), back: view === 'back', yaw: yaw || 0, pose: pose, female: n === npcs[0], panic: n === npcs[0], mouth: mouth == null ? undefined : mouth, seed: n.c.seed, hat: n.c.hat, expr: expr || 'scared', wear: 0, speed: spd == null ? 2.3 : spd }, pt + n.c.seed); };
            const ramp = (a0, a1) => sm(clamp((pt - a0) / (a1 - a0)));
            const run = (a0, a1) => ({ hop: Math.abs(Math.sin(pt * 13)) * 0.07, lean: Math.sin(pt * 6.5) * 0.05 });
            // Tür 4A: einen Spalt auf, Mann späht, rennt los, Tür steht offen, schwingt später zu
            const o4A = ramp(ph.doorA, ph.doorA + 0.3) * (1 - ramp(ph.shutA, ph.shutA + 0.3));
            dr4A.rotation.y = 1.0 * o4A; dw4A.visible = o4A > 0.02;
            { const out = ramp(ph.doorA + 0.05, ph.doorA + 0.55); const w = clamp((pt - ph.run0) / (ph.run1 - ph.run0)); const r = run();
              if (pt > ph.doorA + 0.05 && pt < ph.run0) put(npcs[1], lerp(-0.88, -0.45, out), ZE + 6.2 + out * 0.15, true, 0, 'front', 1, 0.6, 'shout', 1.15, 0, Math.sin(pt * 7) * 0.5);
              else { const w1 = clamp(w / 0.58), w2 = clamp((w - 0.58) / 0.42); if (pt >= ph.run0 && w < 1) { if (w < 0.58) put(npcs[1], lerp(-0.45, -0.3, w1), ZE + lerp(6.35, 8.1, w1), true, r.lean, 'back', 1, 3.6, 'scared', 1.15, r.hop, 0, 'run'); else put(npcs[1], lerp(-0.3, -1.8, sm(w2)), ZE + 8.3, true, r.lean, 'side', 1, 3.6, 'scared', 1.15, r.hop, 0, 'run'); } else put(npcs[1], 0, 0, false); } }
            // Frau: kommt vom Flurende gerannt, hämmert, späht durchs Guckloch, dreht sich um, rennt zur Tür 4C
            { let x = 0.1, z = ZE + 1.6, view = 'front', spd = 0.5, vis = pt > ph.wRun, ex = 'scared', rz = 0, hop = 0, yaw = 0;
              if (pt < ph.knock[0]) { const w = clamp((pt - ph.wRun) / (ph.knock[0] - ph.wRun)); z = ZE + lerp(9.5, 1.6, sm(w)); spd = 3.8; const r = run(); hop = r.hop; rz = r.lean; yaw = Math.sin(pt * 6) * 0.8; }
              else if (pt < ph.turn) { const kk = ph.knock.reduce((m, k) => Math.max(m, pt > k ? Math.exp(-(pt - k) * 10) : 0), 0); const L = ramp(ph.lens, ph.lens + 0.7); z = ZE + lerp(1.6, 1.0, L) - kk * 0.05; x = lerp(0.1, 0.02, L) + kk * 0.03; spd = 0.3; yaw = L * 0.0; if (pt > ph.zomb) { x += Math.sin(pt * 31) * 0.006; } ex = 'scared'; }
              else if (pt < ph.toDoor) { view = 'front'; spd = 0.4; yaw = -0.9; z = ZE + lerp(1.0, 1.6, ramp(ph.turn, ph.toDoor)); }
              else { view = 'side'; const w = ramp(ph.toDoor, ph.toDoor + 0.5); const e = ramp(ph.enter, ph.enter + 0.55); x = lerp(0.1, 0.62, w) + e * 0.55; z = ZE + lerp(1.6, 2.0, w); spd = pt < ph.rattle[0] ? 3.4 : (pt < ph.enter ? 0.8 : 2.6); const r = run(); hop = pt < ph.rattle[0] || pt > ph.enter ? r.hop : 0; if (pt > ph.rattle[0] && pt < ph.enter) ex = 'shout'; if (pt > ph.enter + 0.45) vis = false; }
              const spk = (pt > ph.speak - 0.1 && pt < ph.speak + 4.4) || (pt > ph.whisper - 0.1 && pt < ph.whisper + 5.0); const wm = spk ? lipv(t) : (pt > ph.rattle[0] && pt < ph.enter ? 0.7 * (0.6 + 0.4 * Math.sin(pt * 40)) : 0.28 + 0.2 * Math.sin(pt * 9));
              put(npcs[0], x + (pt > ph.rattle[0] && pt < ph.enter ? Math.sin(pt * 38) * 0.02 : 0), z, vis, rz, view, 1, spd, ex, 1.15, hop, yaw, pt >= ph.toDoor ? (pt < ph.rattle[0] || pt > ph.enter ? 'run' : 'push') : (pt < ph.knock[0] ? 'run' : undefined), wm); }
            const rat = pt > ph.rattle[0] && pt < ph.rattle[1] ? Math.sin(pt * 55) * 0.035 : 0; const o4C = ramp(ph.open, ph.open + 0.35) * (1 - ramp(ph.close, ph.close + 0.15));
            dr4C.rotation.y = rat + 1.0 * o4C; dw4C.visible = o4C > 0.02;
            // Zombies: kleine 2D-Figuren weit hinten, zuerst schlurfend, dann hektisch
            zs.forEach((za, i) => { const u = pt - ph.zomb - i * 0.4; const vis = u > 0; za.grp.visible = vis; if (!vis) return; const e = clamp(u / 1.3); const zz = Math.max(ZE + 4.0 + i * 0.6, ZE + lerp(8.3, 7.4, e) - Math.max(0, u - 1.3) * (2.0 + i * 0.15)); const x = lerp(-1.7, [-0.35, 0.25, -0.05][i], sm(e)) + Math.sin(pt * 8 + i * 2) * 0.04; za.grp.position.set(x, Math.abs(Math.sin(pt * 12 + i)) * 0.05, zz); za.grp.scale.set(0.9, 0.9, 0.9); if (za.mesh && za.mesh.material && za.mesh.material.color) za.mesh.material.color.setScalar(0.7); za.draw({ kind: 'zom', view: 'front', seed: 40 + i, wear: 0.7, expr: 'grit', speed: 3.0 }, pt + i); });
            if (o.hook && o.hook.d) { const hk = o.hook; hookZ.grp.visible = true; hookZ.grp.position.set(hk.x || 0, 0, ZE + 0.25 + (hk.d || 0.62)); const sc2 = hk.sz || 1.3; hookZ.grp.scale.set(sc2, sc2, sc2); if (hookZ.mesh.material.color) hookZ.mesh.material.color.setScalar(0.85); hookZ.draw({ kind: 'zom', view: 'front', seed: hk.seed || 44, wear: 0.9, expr: 'shout', blood: !!hk.blood, speed: hk.still ? 0 : 3.0 }, hk.still ? 0 : (o.pt || 0) * (hk.jaw || 3)); }
            door.position.x = (pt > o.ph.knock[0] - 0.05 && pt < o.ph.knock[2] + 0.25 ? noise(lt * 46, 15) * 0.02 : 0);
          }
        },
      };
    }

    // ============ STRASSE (Vogelperspektive) ============

    // ============ echte 3D-Figuren (Comic-Look mit Kontur) ============
    const OUT = new T.MeshBasicMaterial({ color: 0x120a10, side: T.BackSide });
    function part(geo, col, o) { const g = new T.Group(); const m = new T.Mesh(geo, new T.MeshLambertMaterial({ color: col, emissive: new T.Color(col).multiplyScalar(0.18) })); const ol = new T.Mesh(geo, OUT); ol.scale.setScalar(1.12); g.add(ol, m); return g; }
    function limb(len, r, col) { const g = new T.Group(); const p = part(new T.CapsuleGeometry(r, len, 3, 8), col); p.position.y = -len / 2 - r * 0.6; g.add(p); return g; }
    function fig3d(kind, seed) {
      const zom = kind === 'zom'; const rnd = (k) => hash(seed * 7.3 + k * 3.1);
      const skin = zom ? [0x8fa08a, 0x9aa890, 0x7f9488, 0xa09c88][Math.floor(rnd(1) * 4)] : 0xf3c9b0;
      const top = zom ? [0x6a4a52, 0x4a5a6a, 0x5a6a48, 0x7a6a4a, 0x5a4a6a][Math.floor(rnd(2) * 5)] : 0x2f5f9e;
      const pants = zom ? [0x2a2a38, 0x3a3228, 0x28323a][Math.floor(rnd(3) * 3)] : 0x242838;
      const root = new T.Group(); const hips = new T.Group(); hips.position.y = 0.92; root.add(hips);
      const torso = part(new T.CapsuleGeometry(0.27, 0.36, 4, 10), top); torso.position.y = 0.34; hips.add(torso);
      const head = new T.Group(); head.position.y = 0.86; hips.add(head);
      const hd = part(new T.SphereGeometry(0.27, 18, 14), skin); head.add(hd);
      const legL = limb(0.5, 0.1, pants), legR = limb(0.5, 0.1, pants); legL.position.set(-0.13, 0, 0); legR.position.set(0.13, 0, 0); hips.add(legL, legR);
      for (const l of [legL, legR]) { const f = part(new T.BoxGeometry(0.2, 0.1, 0.32), zom ? 0x1a1620 : 0x15121a); f.position.set(0, -0.62, 0.06); l.add(f); }
      const armL = limb(0.42, 0.075, zom ? skin : top), armR = limb(0.42, 0.075, zom ? skin : top); armL.position.set(-0.36, 0.62, 0); armR.position.set(0.36, 0.62, 0); hips.add(armL, armR);
      for (const a of [armL, armR]) { const h = part(new T.SphereGeometry(0.085, 10, 8), skin); h.position.y = -0.56; a.add(h); }
      if (zom) {
        for (const sx of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.045, 8, 6), new T.MeshBasicMaterial({ color: 0xf0f09a })); e.position.set(sx * 0.1, 0.04, 0.25); head.add(e); }
        const mo = new T.Mesh(new T.SphereGeometry(0.075, 10, 8), new T.MeshBasicMaterial({ color: 0x2a0810 })); mo.scale.set(1.2, 1, 0.5); mo.position.set(0, -0.11, 0.255); head.add(mo);
        const bl = new T.Mesh(new T.BoxGeometry(0.18 + rnd(5) * 0.1, 0.12, 0.02), new T.MeshBasicMaterial({ color: 0x8a1018 })); bl.position.set((rnd(6) - 0.5) * 0.25, 0.12, 0.285); torso.add(bl);
        const hr = part(new T.SphereGeometry(0.285, 14, 10, 0, TAU, 0, 1.1), [0x1a1218, 0x3a2a20, 0x2a2a2e][Math.floor(rnd(8) * 3)]); hr.position.set(0, 0.04, -0.03); head.add(hr);
      } else {
        for (const sx of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.04, 8, 6), new T.MeshBasicMaterial({ color: 0x18121a })); e.position.set(sx * 0.1, 0.03, 0.255); head.add(e); }
        const cap = part(new T.SphereGeometry(0.29, 16, 10, 0, TAU, 0, 1.25), 0x6b727c); cap.position.y = 0.02; head.add(cap);
        const band = part(new T.CylinderGeometry(0.29, 0.29, 0.07, 16, 1, true), 0x4e545e); band.position.y = 0.1; head.add(band);
        const bat = new T.Group(); const b = part(new T.CylinderGeometry(0.05, 0.035, 0.95, 8), 0xa9743f); b.position.y = -0.2; bat.add(b); bat.position.y = -0.56; bat.rotation.x = Math.PI / 2; armR.add(bat); root.userData.bat = bat;
      }
      const sh = new T.Mesh(new T.PlaneGeometry(1.1, 0.7), new T.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.55, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.012; root.add(sh);
      root.userData.p = { hips, torso, head, legL, legR, armL, armR }; root.scale.setScalar(zom ? 0.95 + rnd(9) * 0.12 : 1.0);
      return root;
    }
    function pose3d(f, t, o) { // o: {sp (Schrittrate), lean, arms (-1.5 = vorgestreckt), swing (0..1 oder -1), rush}
      const p = f.userData.p; const ph = t * (o.sp || 6);
      const s = Math.sin(ph), c = Math.cos(ph);
      p.legL.rotation.x = s * 0.7 * (o.amp == null ? 1 : o.amp); p.legR.rotation.x = -s * 0.7 * (o.amp == null ? 1 : o.amp);
      p.hips.position.y = 0.92 + Math.abs(c) * 0.05 * (o.amp == null ? 1 : o.amp);
      p.hips.rotation.x = o.lean || 0; p.head.rotation.x = -(o.lean || 0) * 0.6 + (o.headX || 0); p.head.rotation.z = (o.headZ || 0);
      if (o.swing != null && o.swing >= 0) { const k = o.swing; const a = k < 0.35 ? lerp(-2.6, -2.9, k / 0.35) : lerp(-2.9, 0.4, sm(clamp((k - 0.35) / 0.3))); p.armR.rotation.x = a; p.armR.rotation.z = -0.15; p.armL.rotation.x = -0.6 + s * 0.2; p.hips.rotation.y = lerp(0.5, -0.7, sm(clamp((k - 0.3) / 0.35))); }
      else { p.hips.rotation.y = 0; p.armL.rotation.x = o.arms != null ? o.arms + s * 0.15 : -s * 0.6; p.armR.rotation.x = o.arms != null ? o.arms - s * 0.15 : s * 0.6; p.armL.rotation.z = 0.1; p.armR.rotation.z = -0.1; }
    }

    function buildStreet() {
      const sc = new T.Scene(); sc.background = sky; sc.fog = new T.Fog(0x7a5a60, 26, 70);
      const cam = new T.PerspectiveCamera(42, W / H, 0.1, 150);
      const gr = plane(120, 120, mat({ map: asphalt })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; sc.add(gr);
      // Bürgersteig + Zebrastreifen
      const walk = (x, z, w, d) => { const p = box(w, 0.15, d, mat({ color: 0x5a5058 })); p.position.set(x, 0.075, z); sc.add(p); };
      walk(-14, 0, 8, 90); walk(14, 0, 8, 90);
      for (let i = -5; i <= 5; i++) { const s = plane(0.7, 3.2, new T.MeshBasicMaterial({ color: 0xcfc8b8, transparent: true, opacity: 0.8 })); s.rotation.x = -Math.PI / 2; s.position.set(i * 1.1, 0.012, 9); sc.add(s); }
      // Gebäude
      for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1, row = Math.floor(i / 2); const h = 10 + hash(i * 3.1) * 12, w = 8 + hash(i * 1.7) * 4; const f = facade(i); f.wrapS = f.wrapT = T.RepeatWrapping; f.repeat.set(w / 8, h / 16);
        const b = box(w, h, 10, [mat({ map: f }), mat({ map: f }), mat({ color: 0x1c1418 }), mat({ color: 0x1c1418 }), mat({ map: f }), mat({ map: f })]); b.position.set(side * (19.5 + hash(i) * 2), h / 2, -34 + row * 10.5); sc.add(b); }
      // Autos
      const cars = []; const car = (x, z, ry, col) => { const g = new T.Group(); const body = box(2.0, 0.7, 4.2, mat({ color: col })); body.position.y = 0.55; const roof = box(1.8, 0.6, 2.2, mat({ color: mix(col) })); roof.position.set(0, 1.15, -0.1); const win = box(1.82, 0.4, 2.0, mat({ color: 0x1a2430 })); win.position.set(0, 1.12, -0.1); g.add(body, win, roof); roof.position.y = 1.42; roof.scale.y = 0.35; g.position.set(x, 0, z); g.rotation.y = ry; sc.add(g); cars.push(g); return g; };
      function mix(c) { return c; }
      car(-5.2, -4.5, 0.5, 0x7a2a2a); car(6.0, 5.5, -0.4, 0x2a4a7a); car(-8, 7, 1.4, 0x5a5a4a); const burning = car(7.5, -6.5, 0.9, 0x3a3a3a);
      // Wracks, Kisten, Müll, Absperrungen
      for (const c of cars) { for (const [dx, dz] of [[-1.0, 1.4], [1.0, 1.4], [-1.0, -1.4], [1.0, -1.4]]) { const wh = new T.Mesh(new T.CylinderGeometry(0.38, 0.38, 0.28, 12), mat({ color: 0x15151a })); wh.rotation.z = Math.PI / 2; wh.position.set(dx, 0.38, dz); c.add(wh); } for (const dz of [-2.15, 2.15]) { const bm = box(1.9, 0.16, 0.14, mat({ color: 0x9aa0aa })); bm.position.set(0, 0.35, dz); c.add(bm); } const hl = glow(0xfff0b0, 1.2, 0.0); }
      for (let i = 0; i < 16; i++) { const k = 0.35 + hash(i * 3) * 0.5; const b = box(k, k * 0.8, k, mat({ color: [0x9a7a52, 0x8a6a46, 0xa88a60][i % 3] })); b.position.set((hash(i * 2.9) - 0.5) * 26, k * 0.4, (hash(i * 5.3) - 0.5) * 24); b.rotation.y = hash(i) * 3; b.castShadow = true; sc.add(b); }
      for (let i = 0; i < 9; i++) { const bg = new T.Mesh(new T.SphereGeometry(0.4, 10, 8), mat({ color: 0x1c1c22 })); bg.scale.set(1, 0.7, 1); bg.position.set((hash(i * 7.7) - 0.5) * 24, 0.25, (hash(i * 3.3) - 0.5) * 22); bg.castShadow = true; sc.add(bg); }
      for (let i = 0; i < 4; i++) { const bar = new T.Group(); const top = box(2.2, 0.16, 0.08, mat({ color: 0xe8e8e8 })); top.position.y = 0.9; const st = box(2.2, 0.16, 0.08, mat({ color: 0xd8341f })); st.position.y = 0.65; for (const sx of [-1, 1]) { const lg = box(0.08, 0.95, 0.08, mat({ color: 0x555a64 })); lg.position.set(sx, 0.47, 0); bar.add(lg); } bar.add(top, st); bar.position.set(-7 + i * 4.6, 0, -10 + (i % 2) * 2); bar.rotation.y = hash(i) * 0.6; bar.traverse((o) => { o.castShadow = true; }); sc.add(bar); }
      for (let i = 0; i < 5; i++) { const cn = new T.Mesh(new T.ConeGeometry(0.2, 0.55, 10), mat({ color: 0xff6a1c })); cn.position.set((hash(i * 4.1) - 0.5) * 16, 0.28, (hash(i * 8.3) - 0.5) * 16); cn.castShadow = true; sc.add(cn); }
      // Flammen + Rauch (animierte Sprites)
      const flameC = document.createElement('canvas'); flameC.width = 128; flameC.height = 192; const fcx = flameC.getContext('2d'); const flameT = new T.CanvasTexture(flameC); flameT.colorSpace = T.SRGBColorSpace;
      const flames = []; for (let i = 0; i < 4; i++) { const f = new T.Mesh(new T.PlaneGeometry(1.8, 2.7), new T.MeshBasicMaterial({ map: flameT, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); f.position.set(7.5 + (i - 1.5) * 0.4, 1.6, -6.5 + (i % 2 - 0.5) * 0.8); sc.add(f); flames.push(f); }
      const smokeT = tex(128, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); r.addColorStop(0, 'rgba(30,24,30,0.8)'); r.addColorStop(1, 'rgba(30,24,30,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
      const smokes = []; for (let i = 0; i < 10; i++) { const s = new T.Mesh(new T.PlaneGeometry(3, 3), new T.MeshBasicMaterial({ map: smokeT, transparent: true, depthWrite: false, opacity: 0.6 })); sc.add(s); smokes.push(s); }
      const fireL = new T.PointLight(0xff7a2a, 40, 22, 1.5); fireL.position.set(7.5, 2.2, -6.5); sc.add(fireL);
      // Straßenlaternen
      for (const [x, z] of [[-10.5, -8], [10.5, 8], [-10.5, 14]]) { const p = box(0.12, 6, 0.12, mat({ color: 0x2a2428 })); p.position.set(x, 3, z); sc.add(p); const g = glow(0xffb060, 3.5, 0.6); g.rotation.x = -Math.PI / 2; g.position.set(x, 0.05, z); sc.add(g); }
      sc.add(new T.AmbientLight(0xa8a8c8, 1.7)); const sun = new T.DirectionalLight(0xffa060, 3.6); sun.position.set(-10, 12, -14); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 50 }); sun.shadow.bias = -0.0008; sc.add(sun);
      // Blutspritzer (am Boden)
      const bloodT = tex(128, 128, (g, w, h) => { g.fillStyle = 'rgba(120,10,16,0.85)'; for (let i = 0; i < 18; i++) { g.beginPath(); g.ellipse(w / 2 + (hash(i) - 0.5) * 70, h / 2 + (hash(i * 3) - 0.5) * 70, 3 + hash(i * 7) * 12, 2 + hash(i * 5) * 9, hash(i) * 3, 0, TAU); g.fill(); } });
      const bloods = []; for (let i = 0; i < 14; i++) { const b = new T.Mesh(new T.PlaneGeometry(2.4, 2.4), new T.MeshBasicMaterial({ map: bloodT, transparent: true, depthWrite: false, opacity: 0 })); b.rotation.x = -Math.PI / 2; b.rotation.z = hash(i) * TAU; b.position.set((hash(i * 2.3) - 0.5) * 6, 0.02 + i * 0.0006, (hash(i * 4.1) - 0.5) * 6); sc.add(b); bloods.push(b); }
      // Ben + Horde
      const ben3 = F3.make('ben', 1); sc.add(ben3);
      const Z = []; for (let i = 0; i < 54; i++) { const f = F3.make('zom', i + 3); sc.add(f); const ang = (i / 54) * TAU + (hash(i) - 0.5) * 0.3; Z.push({ f, ang, r0: 5.2 + hash(i * 2.7) * 4.5, rf: 2.2 + hash(i * 5.1) * 1.6, sp: 1.2 + hash(i * 3.3) * 0.8, d: hash(i * 9) * 0.9, rush: hash(i * 11) > 0.55 }); }
      const puffs = []; for (let i = 0; i < 12; i++) { const m = glow(0xff1a1a, 0.5, 0); sc.add(m); puffs.push(m); }
      return {
        scene: sc, cam,
        update(t, o) { // lt, dur
          const lt = o.lt, k = clamp(lt / o.dur);
          // Flammen
          fcx.clearRect(0, 0, 128, 192); for (let i = 0; i < 3; i++) { const g = fcx.createRadialGradient(64, 150, 4, 64, 120, 80 - i * 18); g.addColorStop(0, i ? 'rgba(255,240,160,0.95)' : 'rgba(255,120,30,0.9)'); g.addColorStop(1, 'rgba(255,60,10,0)'); fcx.fillStyle = g; fcx.beginPath(); fcx.moveTo(64 - 34 + i * 8, 190); for (let j = 0; j <= 10; j++) { const u = j / 10; fcx.lineTo(64 - 30 + u * 60 + Math.sin(lt * 11 + j * 1.3 + i) * 7, 190 - Math.sin(u * Math.PI) * (150 - i * 28) - Math.sin(lt * 9 + j * 2 + i * 3) * 14); } fcx.lineTo(64 + 30, 190); fcx.fill(); } flameT.needsUpdate = true;
          flames.forEach((f, i) => { f.lookAt(cam.position); f.scale.set(1 + 0.15 * Math.sin(lt * 9 + i * 2), 1 + 0.2 * Math.sin(lt * 7 + i), 1); });
          smokes.forEach((s, i) => { const u = ((lt * 0.35 + i / 10) % 1); s.position.set(7.5 + u * 2.4 + Math.sin(i) * 0.4, 2.4 + u * 9, -6.5 - u * 1.2); s.lookAt(cam.position); s.scale.setScalar(0.7 + u * 2.6); s.material.opacity = 0.55 * Math.sin(u * Math.PI); });
          fireL.intensity = 38 + noise(lt * 14, 31) * 12;
          // Kamera: Vogelperspektive → tiefer, kreist
          const az = lerp(0.1, 0.65, sm(k)) , pitch = lerp(1.05, 0.78, sm(k)), rad = lerp(13, 9.6, sm(k));
          cam.position.set(Math.sin(az) * Math.cos(pitch) * rad + noise(lt * 2, 40) * 0.05, Math.sin(pitch) * rad + noise(lt * 1.6, 41) * 0.05, Math.cos(az) * Math.cos(pitch) * rad); cam.lookAt(0, 0.9, 0); cam.fov = lerp(46, 40, sm(k)); cam.updateProjectionMatrix(); if (o.fill) { cam.position.set(-9 + sm(k) * 1.4 + noise(lt * 1.3, 44) * 0.04, 8.4, 12.5); cam.lookAt(3.2, 0.2, -1.5); cam.fov = 44; cam.updateProjectionMatrix(); }
          // Ben: schlägt mit dem Schläger, Zombies rücken nach
          // Ben (echtes 3D) schlägt mit dem Schläger, dreht sich zu den Gegnern; Zombies rücken nach
          const swingK = (lt * 1.9) % 1;
          ben3.visible = !o.fill; ben3.position.set(0, 0, 0); ben3.rotation.y = Math.sin(lt * 1.1) * 1.6 + 0.4;
          F3.pose(ben3, lt, { sp: 5, amp: 0.25, lean: 0.1, swing: swingK, mouth: 0.8, brow: 0.8 });
          const hit = [];
          Z.forEach((z, i) => {
            const rfi = o.fill ? 0.8 + hash(i * 5.1) * 7.5 : z.rf, r0i = o.fill ? 10 + hash(i * 2.7) * 6 : z.r0; const tt = Math.max(0, lt - z.d); const dist = Math.max(rfi, r0i - tt * z.sp * (o.fill ? 1.5 : 1)); const near = !o.fill && dist < rfi + 0.05;
            const wob = Math.sin(lt * 1.6 + i) * 0.06;
            const x = Math.cos(z.ang + wob) * dist, zz = Math.sin(z.ang + wob) * dist;
            z.f.position.set(x, 0, zz); z.f.rotation.y = Math.atan2(-x, -zz);
            const sp = near ? 3 : (z.rush ? 9 : 5.5) * (0.8 + hash(i) * 0.4);
            F3.pose(z.f, lt + i * 0.37, { sp, amp: near ? 0.3 : 1, lean: z.rush ? 0.32 : 0.14, arms: -1.45 + Math.sin(lt * 3 + i) * 0.15, headZ: Math.sin(lt * 2 + i * 1.7) * 0.25, headX: Math.sin(lt * 1.3 + i) * 0.1 });
            if (near && ((lt * 1.9 + i * 0.13) % 1) > 0.5 && i % 3 === 0) hit.push([x, zz]);
          });
          const nb = bloods.length; bloods.forEach((b, i) => { b.material.opacity = o.fill ? 0 : clamp((lt - 2.2 - i * 0.18) / 1.0) * 0.85; });
          puffs.forEach((p, i) => { const cyc = (lt * 1.9 + i * 0.29) % 1; const on = i < hit.length ? 1 : 0; const q = hit[i] || [0, 0]; p.position.set(q[0], 1.1 + cyc * 0.6, q[1]); p.lookAt(cam.position); p.material.opacity = on * (1 - cyc) * 0.85; p.scale.setScalar(0.6 + cyc * 1.5); });
        },
      };
    }

    // ============ DACH VON BLOCK 4 (Blick aus Bens Fenster) ============
    function buildRoof() {
      const sc = new T.Scene(); sc.background = new T.Color(0x070b18); sc.fog = new T.Fog(0x0e1428, 60, 260);
      const cam = new T.PerspectiveCamera(34, W / H, 0.5, 600);
      const BZ = -26, DECK = 10, DEPTH = 26, PADX = -3, PADZ = -40;
      const skyT = tex(256, 512, (g, w, h) => { grad(g, w, h, [[0, '#03050d'], [0.45, '#08102a'], [0.7, '#161a3a'], [0.82, '#5a3638'], [1, '#7a4030']]); g.fillStyle = '#fff'; for (let i = 0; i < 240; i++) { g.globalAlpha = 0.25 + hash(i * 2.1) * 0.65; g.fillRect(hash(i * 7.1) * w, hash(i * 3.3) * h * 0.6, 1.4, 1.4); } g.globalAlpha = 1; });
      const skyM = new T.Mesh(new T.PlaneGeometry(560, 280), new T.MeshBasicMaterial({ map: skyT, fog: false })); skyM.position.set(0, 90, -260); sc.add(skyM);
      // ferne Skyline
      const farT = tex(256, 256, (g, w, h) => { g.fillStyle = '#0a0e1c'; g.fillRect(0, 0, w, h); for (let y = 0; y < 14; y++) for (let x = 0; x < 10; x++) { const lit = hash(y * 13 + x * 5) > 0.86; g.fillStyle = lit ? '#e0983c' : '#0c1020'; g.fillRect(8 + x * 24, 8 + y * 17, 12, 9); } });
      for (let i = 0; i < 16; i++) { const w = 14 + hash(i * 1.9) * 12, h = 22 + hash(i * 3.7) * 40; const b = new T.Mesh(new T.BoxGeometry(w, h, 12), new T.MeshBasicMaterial({ map: farT })); b.position.set(-150 + i * 20 + hash(i) * 8, h / 2 - 10, -170 - hash(i * 4.4) * 40); sc.add(b); }
      // Brandschein am Horizont
      const fireG = glow(0xff6a20, 120, 0.35); fireG.position.set(60, 18, -200); sc.add(fireG); const fireG2 = glow(0xff4a18, 90, 0.3); fireG2.position.set(-90, 10, -210); sc.add(fireG2);
      // Block 4: Fassade, Dachdeck, Brüstung
      const facT = tex(1024, 256, (g, w, h) => { g.fillStyle = '#201c28'; g.fillRect(0, 0, w, h); for (let y = 0; y < 5; y++) for (let x = 0; x < 40; x++) { const lit = hash(y * 31 + x * 7) > 0.84, red = hash(y * 17 + x * 3) > 0.97; g.fillStyle = red ? '#d8442a' : lit ? '#f2b45a' : '#0d0b12'; g.fillRect(8 + x * 25.4, 12 + y * 48, 15, 28); } speckle(g, w, h, 900, 0.08, ['#000', '#fff']); });
      const fac = new T.Mesh(new T.PlaneGeometry(64, 10.5), new T.MeshLambertMaterial({ map: facT, emissive: new T.Color(0x383844), emissiveMap: facT })); fac.position.set(0, DECK / 2 - 0.2, BZ); sc.add(fac);
      const gnd = plane(300, 200, mat({ color: 0x0a0c14 })); gnd.rotation.x = -Math.PI / 2; gnd.position.set(0, -0.4, -60); sc.add(gnd);
      const deckT = tex(256, 256, (g, w, h) => { g.fillStyle = '#242730'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,0.35)'; for (let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 2, h); speckle(g, w, h, 900, 0.14, ['#000', '#9aa0b0']); }, [10, 6]);
      const deck = plane(64, DEPTH, mat({ map: deckT })); deck.rotation.x = -Math.PI / 2; deck.position.set(0, DECK, BZ - DEPTH / 2); sc.add(deck);
      const parM = mat({ color: 0x343846 });
      { const pf = box(64, 0.9, 0.35, parM); pf.position.set(0, DECK + 0.45, BZ - 0.17); sc.add(pf); for (const sx of [-1, 1]) { const ps = box(0.35, 0.9, DEPTH, parM); ps.position.set(sx * 32, DECK + 0.45, BZ - DEPTH / 2); sc.add(ps); } const pb = box(64, 0.9, 0.35, parM); pb.position.set(0, DECK + 0.45, BZ - DEPTH); sc.add(pb); }
      // Treppenhausaufbau mit Tür (Zombies kommen hier heraus)
      const SX = 8, SZ = BZ - 20;
      const stair = box(5.0, 3.2, 4.4, mat({ color: 0x2a2e3a })); stair.position.set(SX, DECK + 1.6, SZ - 2.2); sc.add(stair);
      const sdoor = new T.Mesh(new T.PlaneGeometry(1.3, 2.2), new T.MeshBasicMaterial({ color: 0x0c0e14 })); sdoor.position.set(SX, DECK + 1.1, SZ + 0.02); sc.add(sdoor);
      const sGlow = glow(0xff7a30, 4.5, 0); sGlow.position.set(SX, DECK + 1.2, SZ + 0.3); sc.add(sGlow); const sLight = new T.PointLight(0xff7a30, 0, 14, 1.4); sLight.position.set(SX, DECK + 1.6, SZ + 1.2); sc.add(sLight);
      // Antennen mit roten Warnlichtern
      const blink = []; for (const [ax, az, ah] of [[-14, BZ - 6, 6], [15, BZ - 12, 8], [-22, BZ - 18, 5]]) { const m = box(0.12, ah, 0.12, mat({ color: 0x1c1f28 })); m.position.set(ax, DECK + ah / 2, az); sc.add(m); const g = glow(0xff2020, 0.9, 0.9); g.position.set(ax, DECK + ah, az + 0.2); sc.add(g); blink.push(g); }
      // Hubschrauberlandeplatz
      const padT = tex(512, 512, (g, w, h) => { g.fillStyle = '#2a2d36'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8c23a'; g.lineWidth = 16; g.beginPath(); g.arc(w / 2, h / 2, 230, 0, TAU); g.stroke(); g.fillStyle = '#e8c23a'; g.fillRect(150, 150, 36, 212); g.fillRect(326, 150, 36, 212); g.fillRect(150, 238, 212, 36); });
      const pad = new T.Mesh(new T.CircleGeometry(4.6, 40), new T.MeshLambertMaterial({ map: padT })); pad.rotation.x = -Math.PI / 2; pad.position.set(PADX, DECK + 0.03, PADZ); sc.add(pad);
      const padL = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; const l = glow(0xffd070, 0.7, 0.9); l.position.set(PADX + Math.cos(a) * 4.9, DECK + 0.2, PADZ + Math.sin(a) * 4.9); sc.add(l); padL.push(l); }
      // Lichter
      sc.add(new T.AmbientLight(0x3a4478, 1.5)); const moon = new T.DirectionalLight(0x7a8ac0, 0.9); moon.position.set(-20, 40, 20); sc.add(moon);
      const spot = new T.SpotLight(0xe4eeff, 0, 0, 0.34, 0.6, 1.1); sc.add(spot); sc.add(spot.target);
      // Hubschrauber (Billboard) + Rotor + Suchscheinwerfer
      const heliT = tex(512, 256, (g, w, h) => {
        g.lineJoin = 'round'; g.lineCap = 'round';
        g.fillStyle = 'rgba(210,225,255,0.17)'; g.beginPath(); g.ellipse(256, 82, 250, 14, 0, 0, TAU); g.fill();
        g.fillStyle = 'rgba(230,240,255,0.2)'; g.beginPath(); g.ellipse(256, 82, 160, 7, 0, 0, TAU); g.fill();
        g.strokeStyle = '#05070c'; g.lineWidth = 7; g.beginPath(); g.moveTo(256, 118); g.lineTo(256, 88); g.stroke();
        g.strokeStyle = '#05070c'; g.lineWidth = 8; g.beginPath(); g.moveTo(150, 242); g.lineTo(350, 242); g.moveTo(200, 242); g.lineTo(210, 206); g.moveTo(300, 242); g.lineTo(292, 206); g.stroke();
        g.fillStyle = '#10141e'; g.strokeStyle = '#05070c'; g.lineWidth = 6; g.beginPath(); g.moveTo(330, 150); g.lineTo(470, 134); g.lineTo(470, 148); g.lineTo(330, 188); g.closePath(); g.fill(); g.stroke();
        g.beginPath(); g.moveTo(452, 138); g.lineTo(486, 84); g.lineTo(494, 142); g.closePath(); g.fill(); g.stroke();
        g.beginPath(); g.ellipse(256, 168, 112, 56, 0, 0, TAU); g.fill(); g.stroke();
        g.fillStyle = '#243656'; g.beginPath(); g.ellipse(180, 158, 50, 32, -0.2, 0, TAU); g.fill();
        g.fillStyle = 'rgba(150,190,255,0.5)'; g.beginPath(); g.ellipse(168, 146, 28, 12, -0.3, 0, TAU); g.fill();
        g.strokeStyle = '#3a4a6a'; g.lineWidth = 3; g.beginPath(); g.ellipse(256, 168, 112, 56, 0, Math.PI * 1.08, Math.PI * 1.7); g.stroke();
        g.fillStyle = 'rgba(210,225,255,0.3)'; g.beginPath(); g.ellipse(486, 112, 30, 30, 0, 0, TAU); g.fill();
      });
      const heliM = new T.Mesh(new T.PlaneGeometry(13, 6.5), new T.MeshBasicMaterial({ map: heliT, transparent: true, depthWrite: false, fog: false })); heliM.renderOrder = 5; sc.add(heliM);
      const hRed = glow(0xff2020, 1.3, 0); sc.add(hRed); const hLamp = glow(0xe8f0ff, 3.0, 0); sc.add(hLamp);
      const cone = new T.Mesh(new T.CylinderGeometry(1, 0.03, 1, 28, 1, true), new T.MeshBasicMaterial({ color: 0xbfd2ff, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); cone.renderOrder = 4; sc.add(cone);
      const dust = glow(0xa0acc8, 26, 0); dust.rotation.x = -Math.PI / 2; dust.position.set(PADX, DECK + 0.5, PADZ); sc.add(dust);
      // Menschen (2D-Figuren) und Zombies (3D)
      const HP = [[-7, -43], [-5.5, -38], [-1, -44], [1.5, -39.5], [-8.5, -40], [-3.5, -45], [0.2, -36.5], [-6, -36.5], [3, -42.5]];
      const CAUGHT = [1, 4, 7];
      const ppl = HP.map((p, i) => { const a = actor({}); a.grp.position.set(p[0], DECK, p[1]); a.sh.visible = false; sc.add(a.grp); return { a, home: p, seed: [5, 9, 14, 3, 21, 8, 17, 12, 26][i], hat: ['#b8442a', '#3d6fa8', '#d8c04a', '#4a8a5a', '#8a4a8a', '#c8c8d0', '#d8742a', '#3a6a7a', '#a83a4a'][i] }; });
      const zs = []; for (let i = 0; i < 14; i++) { const z = F3.make('zom', 60 + i); z.visible = false; sc.add(z); zs.push({ z, tx: PADX + (hash(i * 3.3) - 0.5) * 9, tz: PADZ + (hash(i * 5.7) - 0.5) * 6, d: i * 0.26 }); }
      const bloods = []; for (let i = 0; i < 6; i++) { const b = glow(0xc01018, 1.2, 0); sc.add(b); bloods.push(b); }
      const landY = DECK + 3.2;
      function heliPos(o) { // Ankunft (arr: Sekunden), Landung, Abflug (dep: Sekunden)
        const a = o.arr == null ? -1 : o.arr, d = o.dep == null ? -1 : o.dep; const AR = o.arrDur || 7;
        if (a < 0) return null;
        if (d >= 0) { const lift = sm(clamp(d / 2.4)), fly = sm(clamp((d - 1.8) / 5.5)); const wob = Math.sin(d * 3.1) * 0.5 * (1 - fly) * lift; return { x: lerp(PADX, 70, fly * fly), y: lerp(landY, landY + 7, lift) + fly * 30 + wob, z: lerp(PADZ, -110, fly), flip: fly > 0.3 ? -1 : 1, h: 1, tilt: -0.12 * fly, lift }; }
        const u = clamp(a / AR); const p0 = [-85, 42, -115], p1 = [-30, 27, -62], p2 = [PADX, 20, PADZ];
        let x, y, z; if (u < 0.72) { const v = sm(u / 0.72); const q = (1 - v) * (1 - v), r = 2 * (1 - v) * v, s = v * v; x = q * p0[0] + r * p1[0] + s * p2[0]; y = q * p0[1] + r * p1[1] + s * p2[1]; z = q * p0[2] + r * p1[2] + s * p2[2]; } else { const v = sm((u - 0.72) / 0.28); x = PADX + Math.sin(a * 2.2) * 0.08; y = lerp(20, landY, v); z = PADZ; }
        return { x, y, z, flip: 1, h: u < 0.72 ? 0 : 1, tilt: u < 0.72 ? 0.1 * (1 - u) : 0, lift: u >= 1 ? 0 : 1 };
      }
      return {
        scene: sc, cam, heliPos,
        update(t, o) { // o: {cam, arr, dep, land, zt, door, lamp, flick}
          const c = o.cam; cam.position.set(c.x + noise(t * 1.3, 51) * (o.hand == null ? 0.03 : o.hand), c.y + noise(t * 1.1, 52) * (o.hand == null ? 0.03 : o.hand), c.z); cam.lookAt(c.tx, c.ty, c.tz); cam.fov = c.fov || 34; cam.updateProjectionMatrix();
          const fl = 0.88 + 0.12 * Math.sin(t * 17) + noise(t * 9, 53) * 0.05;
          blink.forEach((g, i) => { g.material.opacity = Math.sin(t * 2.2 + i * 1.7) > 0.55 ? 0.95 : 0.12; });
          padL.forEach((g, i) => { g.material.opacity = (Math.floor(t * 3 + i * 0.5) % 2 ? 0.95 : 0.35) * (o.padOn == null ? 1 : o.padOn); });
          const hp = heliPos(o); const vis = !!hp; heliM.visible = hRed.visible = hLamp.visible = cone.visible = dust.visible = vis; spot.intensity = 0;
          const doorOpen = o.door == null ? 0 : o.door; sGlow.material.opacity = doorOpen * 0.9; sLight.intensity = doorOpen * 30; sdoor.material.color.setHex(doorOpen > 0.5 ? 0x7a3a1a : 0x0c0e14);
          const L = o.land == null ? -1 : o.land, ZT = o.zt == null ? -1 : o.zt, DP = o.dep == null ? -1 : o.dep;
          if (vis) {
            const sz = 1; heliM.position.set(hp.x, hp.y, hp.z); heliM.scale.set(-hp.flip * sz, sz, 1); heliM.rotation.z = hp.tilt * hp.flip;
            const lx = hp.x + hp.flip * -3.4, ly = hp.y - 2.3, lz = hp.z + 0.3; hLamp.position.set(lx, ly, lz); hLamp.material.opacity = 0.95 * fl * (o.lamp == null ? 1 : o.lamp);
            hRed.position.set(hp.x + hp.flip * 6.1, hp.y + 1.5, hp.z + 0.2); hRed.material.opacity = Math.sin(t * 8) > 0.2 ? 0.95 : 0;
            // Suchscheinwerfer: wandert über das Dach, danach auf den Landeplatz
            const sw = o.sweep == null ? 1 : o.sweep; const tx = lerp(PADX + Math.sin(t * 0.9) * 14, PADX, sw), tz = lerp(PADZ + 6 + Math.cos(t * 0.7) * 5, PADZ, sw);
            const P0 = new T.Vector3(lx, ly, lz), P1 = new T.Vector3(tx, DECK, tz); const Ln = P0.distanceTo(P1);
            cone.position.copy(P0).lerp(P1, 0.5); cone.scale.set(Ln * 0.2, Ln, Ln * 0.2); cone.lookAt(P1); cone.rotateX(Math.PI / 2); cone.material.opacity = 0.2 * fl * (o.lamp == null ? 1 : o.lamp);
            spot.position.copy(P0); spot.target.position.copy(P1); spot.intensity = 260 * fl * (o.lamp == null ? 1 : o.lamp);
            const near = clamp(1 - (hp.y - landY) / 14); const dOn = (DP >= 0 ? clamp(1 - DP / 4) : 1) * near; dust.position.set(PADX, DECK + 0.6, PADZ); dust.material.opacity = 0.34 * dOn * (0.8 + 0.2 * Math.sin(t * 21)); dust.scale.set(1 + 0.15 * Math.sin(t * 6), 1 + 0.15 * Math.cos(t * 5), 1);
          }
          // Menschen
          ppl.forEach((p, i) => { const g = p.a.grp; let x = p.home[0], z = p.home[1], view = 'front', pose = 'scared', expr = 'shout', flip = 1, rz = 0, spd = 0.8, vis2 = o.people !== false, hop = Math.abs(Math.sin(t * 7 + i * 1.3)) * 0.07;
            const caught = CAUGHT.includes(i); const dl = 0.35 + i * 0.2;
            if (!caught && L >= dl) { const w = clamp((L - dl) / (1.3 + (i % 3) * 0.2)); const bx = PADX + (i % 2 ? 1.5 : -1.5), bz = PADZ + 0.4; x = lerp(p.home[0], bx, w); z = lerp(p.home[1], bz, w); view = 'side'; pose = 'run'; flip = (bx - p.home[0]) < 0 ? -1 : 1; spd = 2.4; hop = 0; expr = 'scared'; if (w >= 1) vis2 = false; }
            if (caught) { const ci = CAUGHT.indexOf(i); const ct = 2.9 + ci * 0.55; if (ZT >= ct) { const f = clamp((ZT - ct) / 0.4); rz = f * 1.45 * (ci % 2 ? 1 : -1); hop = 0; view = 'front'; pose = 'scared'; } else if (ZT >= ct - 1.4) { x += Math.sin(t * 28 + i) * 0.04; } }
            if (DP > 0.2 && !caught) vis2 = false;
            g.visible = vis2; g.position.set(x, DECK + hop, z); g.scale.set(1.12 * flip, 1.12, 1.12); g.rotation.z = rz; if (g.visible) p.a.draw({ kind: 'npc', view, yaw: 0, pose, female: i % 3 === 2, panic: true, mouth: 0.5 + 0.5 * Math.sin(t * 12 + i), seed: p.seed, hat: p.hat, expr, wear: 0, speed: spd }, t + i); });
          bloods.forEach((b, i) => { const ci = i % 3; const ct = 2.9 + ci * 0.55 + 0.25; const pe = CAUGHT[ci]; b.position.set(ppl[pe].home[0], DECK + 0.6, ppl[pe].home[1] + 0.3); b.lookAt(cam.position); b.material.opacity = i < 3 ? clamp((ZT - ct) * 2) * 0.8 : 0; });
          // Zombies
          zs.forEach((q, i) => { const p = ZT - q.d; q.z.visible = p > 0 && o.zombies !== false; if (!q.z.visible) return; const dx = q.tx - SX, dz = q.tz - SZ, dist = Math.hypot(dx, dz); const sp = 5.2; const trav = Math.min(dist, p * sp); const x = SX + dx / dist * trav, z = SZ + dz / dist * trav; const arrived = trav >= dist; q.z.position.set(x, DECK, z); q.z.rotation.y = Math.atan2(dx, dz); F3.pose(q.z, t + i * 0.37, { sp: arrived ? 3 : 9, amp: arrived ? 0.25 : 1, lean: arrived ? 0.2 : 0.34, arms: -1.4, headZ: Math.sin(t * 2 + i) * 0.2, headX: 0.1 }); });
        },
      };
    }

    // ============ 4C (Annas Wohnung, Nacht, Stromausfall) ============
    function buildFlat() {
      const sc = new T.Scene(); sc.background = new T.Color(0x07050a); sc.fog = new T.Fog(0x0a070e, 8, 22);
      const cam = new T.PerspectiveCamera(50, W / H, 0.05, 40);
      const wp2 = tex(512, 512, (g, w, h) => { grad(g, w, h, [[0, '#4a4a58'], [1, '#34343e']]); for (let x = 0; x < w; x += 48) { g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(x, 0, 24, h); } for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(0,0,0,' + (0.04 + hash(i) * 0.05) + ')'; g.beginPath(); g.ellipse(hash(i * 2.3) * w, hash(i * 5.1) * h, 30 + hash(i) * 60, 10 + hash(i * 3) * 70, 0, 0, TAU); g.fill(); } g.fillStyle = 'rgba(20,16,22,0.5)'; g.fillRect(0, h * 0.84, w, h * 0.16); speckle(g, w, h, 500, 0.08, ['#000', '#fff']); }, [2, 1]);
      const RW = 3.0, RD = 3.2; // Halbbreite, Halbtiefe
      const back = plane(RW * 2, 2.8, mat({ map: wp2 })); back.position.set(0, 1.4, -RD); sc.add(back);
      const front = plane(RW * 2, 2.8, mat({ map: wp2 })); front.rotation.y = Math.PI; front.position.set(0, 1.4, RD); sc.add(front);
      const wl = plane(RD * 2, 2.8, mat({ map: wp2 })); wl.rotation.y = Math.PI / 2; wl.position.set(-RW, 1.4, 0); sc.add(wl);
      const wr = plane(RD * 2, 2.8, mat({ map: wp2 })); wr.rotation.y = -Math.PI / 2; wr.position.set(RW, 1.4, 0); sc.add(wr);
      const fl = plane(RW * 2, RD * 2, mat({ map: wood })); fl.rotation.x = -Math.PI / 2; sc.add(fl);
      const ce = plane(RW * 2, RD * 2, mat({ color: 0x2a2630 })); ce.rotation.x = Math.PI / 2; ce.position.y = 2.8; sc.add(ce);
      // Fenster hinten mit Jalousie, Blaulicht von draußen
      const wy = 1.55, wxx = 0.6; const outT = tex(128, 128, (g, w, h) => { grad(g, w, h, [[0, '#05081a'], [1, '#1c2848']]); g.fillStyle = '#080a14'; for (let i = 0; i < 8; i++) { const bh = 20 + hash(i * 4.1) * 70; g.fillRect(i * 17 - 4, h - bh, 15, bh); } g.fillStyle = 'rgba(255,170,70,0.9)'; for (let i = 0; i < 14; i++) g.fillRect(hash(i * 3.1) * w, h * 0.5 + hash(i * 7.7) * h * 0.45, 2, 2); });
      const glass = new T.Mesh(new T.PlaneGeometry(1.6, 1.5), new T.MeshBasicMaterial({ map: outT })); glass.position.set(wxx, wy, -RD + 0.02); sc.add(glass);
      for (const [x, y, w, h] of [[wxx, wy + 0.78, 1.8, 0.1], [wxx, wy - 0.78, 1.8, 0.1], [wxx - 0.85, wy, 0.1, 1.66], [wxx + 0.85, wy, 0.1, 1.66], [wxx, wy, 0.05, 1.5]]) { const f = box(w, h, 0.1, mat({ color: 0x1c1618 })); f.position.set(x, y, -RD + 0.06); sc.add(f); }
      const blind = []; for (let i = 0; i < 6; i++) { const s = box(1.6, 0.04, 0.02, mat({ color: 0x4a4650 })); s.position.set(wxx, wy + 0.7 - i * 0.12, -RD + 0.1); s.rotation.x = 0.5; sc.add(s); blind.push(s); }
      const polB = new T.PointLight(0x3a6aff, 0, 9, 1.3); polB.position.set(wxx, wy, -RD + 0.6); sc.add(polB); const polR = new T.PointLight(0xff2a3a, 0, 9, 1.3); polR.position.set(wxx + 0.3, wy, -RD + 0.6); sc.add(polR);
      // Sofa links hinten
      const sofa = new T.Group(); { const sm1 = mat({ color: 0x5a4658 }), sm2 = mat({ color: 0x6e5870 }); const add = (m, x, y, z) => { m.position.set(x, y, z); sofa.add(m); return m; }; add(box(1.9, 0.4, 0.85, sm1), 0, 0.2, 0); add(box(1.9, 0.55, 0.2, sm1), 0, 0.62, -0.32); for (const x of [-0.46, 0.46]) add(box(0.86, 0.16, 0.7, sm2), x, 0.48, 0.06); for (const x of [-0.97, 0.97]) add(box(0.16, 0.55, 0.85, sm1), x, 0.4, 0); } sofa.position.set(-1.75, 0, -RD + 0.6); sc.add(sofa);
      // Decke auf dem Boden (Annas Versteck) + Couchtisch mit Kerze, Rucksack, Vorräte
      const blanket = box(1.1, 0.05, 0.8, mat({ color: 0x6a3a44 })); blanket.position.set(-1.0, 0.03, 0.2); blanket.rotation.y = 0.3; sc.add(blanket);
      const table = new T.Group(); { const top = box(1.1, 0.05, 0.6, mat({ color: 0x5a4030 })); top.position.y = 0.45; table.add(top); for (const [x, z] of [[-0.5, -0.25], [0.5, -0.25], [-0.5, 0.25], [0.5, 0.25]]) { const l = box(0.05, 0.45, 0.05, mat({ color: 0x3a2a20 })); l.position.set(x, 0.22, z); table.add(l); } } table.position.set(0.4, 0, -0.9); sc.add(table);
      const candle = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.14, 8), new T.MeshLambertMaterial({ color: 0xe8e0c8, emissive: new T.Color(0x504830) })); candle.position.set(0.1, 0.55, -0.9); sc.add(candle);
      const flameG = glow(0xffa040, 0.55, 0.9); flameG.position.set(0.1, 0.66, -0.9); sc.add(flameG); const candleL = new T.PointLight(0xffa050, 5, 7, 1.5); candleL.position.set(0.1, 0.8, -0.8); sc.add(candleL);
      const bag = new T.Group(); { const bb = box(0.4, 0.5, 0.22, mat({ color: 0x3a5a3a })); bb.position.y = 0.25; bag.add(bb); const bp = box(0.3, 0.18, 0.06, mat({ color: 0x2a4a2a })); bp.position.set(0, 0.2, 0.14); bag.add(bp); for (let i = 0; i < 3; i++) { const cn = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.1, 8), new T.MeshLambertMaterial({ color: [0xc8503a, 0xc8a03a, 0x6a9a4a][i] })); cn.position.set(-0.12 + i * 0.12, 0.55, 0); bag.add(cn); } } bag.position.set(0.65, 0.48, -0.9); sc.add(bag);
      const bag2 = new T.Group(); { const bb = box(0.45, 0.5, 0.25, mat({ color: 0x2a3a5a })); bb.position.y = 0.25; bag2.add(bb); } bag2.position.set(1.95, 0, 1.2); bag2.rotation.y = 0.4; sc.add(bag2);
      // Wohnungstür (Flur-Seite, links vorne), schwingt in den Raum
      const edr = new T.Group(); edr.position.set(-RW, 0, 1.55); { const sl = box(0.06, 2.1, 0.95, mat({ map: doorTex('4C') })); sl.position.set(0, 1.05, -0.47); edr.add(sl); } sc.add(edr);
      const entryDark = plane(1.0, 2.1, new T.MeshBasicMaterial({ color: 0x0a0c16 })); entryDark.rotation.y = Math.PI / 2; entryDark.position.set(-RW - 0.04, 1.05, 1.08); sc.add(entryDark);
      const entryGlow = glow(0xe8f0ff, 3.2, 0); entryGlow.position.set(-RW + 0.3, 1.2, 1.1); entryGlow.rotation.y = Math.PI / 2; sc.add(entryGlow);
      // Schlafzimmertür (rechte Wand, hinten): Zombie steht darin, wird eingesperrt
      const BDZ = -1.35; const frameM = mat({ color: 0x1c1618 }); { const dk = plane(1.0, 2.1, new T.MeshBasicMaterial({ color: 0x050408 })); dk.rotation.y = -Math.PI / 2; dk.position.set(RW - 0.03, 1.05, BDZ); sc.add(dk); const f1 = box(0.12, 2.2, 1.2, frameM); f1.position.set(RW - 0.06, 1.1, BDZ); sc.add(f1); const dkp = box(1.0, 0.1, 0.8, mat({ color: 0x050408 })); dkp.position.set(RW + 0.4, 1.0, BDZ); sc.add(dkp); }
      const bdoor = new T.Group(); bdoor.position.set(RW - 0.1, 0, BDZ + 0.5); { const sl = box(0.06, 2.1, 0.95, mat({ map: doorTex('') })); sl.position.set(0, 1.05, -0.47); bdoor.add(sl); } sc.add(bdoor);
      const bedGlow = glow(0x2a1a40, 3, 0.5); bedGlow.position.set(RW - 0.5, 1.2, BDZ); bedGlow.rotation.y = -Math.PI / 2; sc.add(bedGlow);
      // Schrank (wird vor die Schlafzimmertür geschoben)
      const ward = new T.Group(); { const wb = box(0.6, 2.0, 0.95, mat({ color: 0x4a3a30 })); wb.position.y = 1.0; ward.add(wb); const wd = box(0.02, 1.7, 0.9, mat({ color: 0x3a2c24 })); wd.position.set(-0.31, 1.0, 0); ward.add(wd); const hn = box(0.04, 0.2, 0.04, mat({ color: 0xb8a060 })); hn.position.set(-0.33, 1.0, 0.1); ward.add(hn); } ward.position.set(RW - 0.4, 0, 1.35); sc.add(ward);
      // Lichter (Stromausfall: sehr dunkel, nur Kerze + Blaulicht + Taschenlampe)
      const amb = new T.AmbientLight(0x4a5a90, 0.8); sc.add(amb);
      const torch = new T.SpotLight(0xfff0c8, 0, 12, 0.5, 0.7, 1.5); sc.add(torch); sc.add(torch.target);
      const ben = actor({}); sc.add(ben.grp); const anna = actor({}); sc.add(anna.grp);
      const zom = F3.make('zom', 77); zom.visible = false; sc.add(zom);
      const zomS = actor({}); zomS.sh.visible = false; sc.add(zomS.grp);
      return {
        scene: sc, cam,
        update(t, o) { // o: {cam, ben, anna, zom, bdoor, ward, entry, candle, police, torch:{x,y,z,tx,ty,tz,i}, pound}
          const c = o.cam; cam.position.set(c.x + noise(t * 1.4, 61) * 0.012, c.y + noise(t * 1.2, 62) * 0.012, c.z); cam.lookAt(c.tx, c.ty, c.tz); cam.fov = c.fov || 50; cam.updateProjectionMatrix();
          const cf = (o.candle == null ? 1 : o.candle) * (0.8 + 0.2 * Math.sin(t * 13) * Math.sin(t * 4.1) + noise(t * 8, 63) * 0.12); candleL.intensity = 5 * cf; flameG.material.opacity = 0.9 * cf; flameG.visible = candle.visible = (o.candle == null ? 1 : o.candle) > 0.01;
          const bl = Math.sin(t * 7.1) > 0 ? 1 : 0, pol = o.police == null ? 1 : o.police; polB.intensity = 2.6 * bl * pol; polR.intensity = 2.0 * (1 - bl) * pol;
          const ts = o.torch; if (ts) { torch.position.set(ts.x, ts.y, ts.z); torch.target.position.set(ts.tx, ts.ty, ts.tz); torch.intensity = ts.i == null ? 22 : ts.i; } else torch.intensity = 0;
          amb.intensity = o.amb == null ? 0.8 : o.amb;
          const en = o.entry || 0; edr.rotation.y = -1.35 * en; entryGlow.material.opacity = en * 0.35;
          const bo = o.bdoor == null ? 0 : o.bdoor; const po = o.pound || 0; bdoor.rotation.y = -(1.45 * bo) + noise(t * 40, 64) * 0.012 * po;
          const wp = o.ward || 0; ward.position.z = lerp(1.35, BDZ + 0.15, sm(clamp(wp))); ward.position.x = RW - 0.4 + noise(t * 45, 65) * 0.01 * po;
          bag.visible = !(o.bagGone);
          const put = (A, q, female, zombieSprite) => { if (!q || q.vis === false) { A.grp.visible = false; return; } A.grp.visible = true; A.grp.position.set(q.x, q.hop || 0, q.z); const s2 = q.sc || 1.2; A.grp.scale.set(s2 * (q.flip || 1), s2, s2); A.grp.rotation.z = q.rz || 0; A.grp.rotation.y = q.ry || 0; if (A.mesh.material.color) A.mesh.material.color.setScalar(q.lit == null ? 0.8 : q.lit);
            A.draw({ kind: female ? 'npc' : 'ben', variant: 'A', view: q.view === 'back' ? 'front' : (q.view || 'front'), back: q.view === 'back', yaw: q.yaw || 0, pose: q.pose || 'idle', female: !!female, panic: !!female, expr: q.expr || 'scared', seed: female ? 5 : 7, hat: '#b8442a', wear: q.wear == null ? 0.1 : q.wear, speed: q.speed || 1, mouth: q.mouth, k: q.k }, q.tt == null ? t : q.tt); };
          put(ben, o.ben, false); put(anna, o.anna, true);
          const z = o.zom; zom.visible = !!(z && z.vis !== false); if (zom.visible) { zom.position.set(z.x, z.y || 0, z.z); zom.rotation.y = z.ry == null ? 0 : z.ry; zom.rotation.z = z.rz || 0; F3.pose(zom, (z.tt == null ? t : z.tt), { sp: z.sp == null ? 2 : z.sp, amp: z.amp == null ? 0.3 : z.amp, lean: z.lean == null ? 0.2 : z.lean, arms: z.arms == null ? -1.4 : z.arms, headZ: Math.sin(t * 2.2) * 0.2, headX: 0.1 }); }
        },
      };
    }

    // ============ Nachbearbeitung ============
    let composer, passGrade, bloom;
    async function initPost(sceneRef) {
      const { EffectComposer } = await import('three/addons/postprocessing/EffectComposer.js');
      const { RenderPass } = await import('three/addons/postprocessing/RenderPass.js');
      const { UnrealBloomPass } = await import('three/addons/postprocessing/UnrealBloomPass.js');
      const { OutputPass } = await import('three/addons/postprocessing/OutputPass.js');
      const { ShaderPass } = await import('three/addons/postprocessing/ShaderPass.js');
      composer = new EffectComposer(R, new T.WebGLRenderTarget(W, H, { samples: 4, type: T.HalfFloatType })); composer.setSize(W, H);
      const rp = new RenderPass(new T.Scene(), new T.PerspectiveCamera()); composer.addPass(rp);
      bloom = new UnrealBloomPass(new T.Vector2(W / 2, H / 2), 0.55, 0.65, 0.78); composer.addPass(bloom); composer.addPass(new OutputPass());
      passGrade = new ShaderPass({
        uniforms: { tDiffuse: { value: null }, time: { value: 0 }, vig: { value: 0.5 }, shake: { value: 0 }, flash: { value: 0 }, tint: { value: new T.Vector3(1.04, 0.98, 0.94) }, aber: { value: 0.0012 }, peep: { value: 0 }, zoom: { value: new T.Vector3(1, 0.5, 0.5) }, dream: { value: 0 } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
        fragmentShader: `uniform sampler2D tDiffuse; uniform float time, vig, flash, aber, shake, peep, dream; uniform vec3 tint, zoom; varying vec2 vUv;
          float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
          void main(){ vec2 uv=vUv; if(peep>0.5){ vec2 q=(vUv-0.5)*vec2(1.0,1.78); float r2=dot(q,q); uv=0.5+(vUv-0.5)*(0.62+1.0*r2); } uv=zoom.yz+(uv-0.5)/zoom.x; vec2 c=uv-0.5; float d=dot(c,c);
            vec2 o=c*aber*(1.0+shake*4.0)*(0.6+d*4.0);
            vec3 col=vec3(texture2D(tDiffuse,uv+o).r, texture2D(tDiffuse,uv).g, texture2D(tDiffuse,uv-o).b);
            if(dream>0.0){ vec3 b=vec3(0.0); for(int i=1;i<=6;i++){ float k=float(i)*0.012*dream; b+=texture2D(tDiffuse,0.5+(uv-0.5)*(1.0-k)).rgb; } b/=6.0; col=mix(col,b,smoothstep(0.02,0.16,d)*dream); }
            float l=dot(col,vec3(0.299,0.587,0.114));
            col=mix(vec3(l),col,1.12-0.75*dream); col+=vec3(0.05,0.03,0.08)*dream*smoothstep(0.05,0.3,d);
            col=col*tint; col+=vec3(-0.01,0.0,0.02)*(1.0-l);
            col=(col-0.5)*1.07+0.5+0.012;
            col*=1.0-vig*smoothstep(0.12,0.62,d*1.6);
            float g=h(uv*vec2(1080.0,1920.0)+time*61.7)-0.5; col+=g*0.045;
            if(peep>0.5){ vec2 q=(vUv-0.5)*vec2(1.0,1.78); float r=length(q); col*=1.0-0.55*smoothstep(0.22,0.44,r); col*=1.0-smoothstep(0.425,0.45,r); }
            col=mix(col,vec3(1.0),flash);
            gl_FragColor=vec4(clamp(col,0.0,1.0),1.0); }`,
      });
      composer.addPass(passGrade);
      return { composer, rp, passGrade, bloom };
    }
    return { buildApartment, buildBedroom, buildKitchen, buildHall, buildStreet, buildRoof, buildFlat, initPost, hash, noise, clamp, lerp, sm };
  }
  globalThis.World = { create };
})();
