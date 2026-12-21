// FIGURES3D — echte 3D-Comic-Figuren (Ben + Rufer) mit Gelenken, Texturen, Kontur. Toon-Look.
(function () {
  const TAU = Math.PI * 2;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const sm = (x) => x * x * (3 - 2 * x);
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  function create(T) {
    // Toon-Verlauf (4 Stufen)
    const gm = new T.DataTexture(new Uint8Array([70, 70, 70, 255, 140, 140, 140, 255, 205, 205, 205, 255, 255, 255, 255, 255]), 4, 1, T.RGBAFormat); gm.minFilter = gm.magFilter = T.NearestFilter; gm.needsUpdate = true;
    const OUT = new T.MeshBasicMaterial({ color: 0x0e0810, side: T.BackSide });
    const toon = (col, map, em) => new T.MeshToonMaterial({ color: col, map: map || null, gradientMap: gm, emissive: new T.Color(em == null ? col : em).multiplyScalar(em == null ? 0.16 : 1) });
    const cvTex = (w, h, fn, wrap) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (wrap) t.wrapS = T.RepeatWrapping; return t; };
    const hx = (c) => '#' + new T.Color(c).getHexString();
    const shade = (c, k) => hx(new T.Color(c).multiplyScalar(k));
    const grime = (g, w, h, n, a, seed) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(20,14,10,${a * (0.3 + hash(seed + i) * 0.7)})`; g.beginPath(); g.ellipse(hash(seed + i * 2.1) * w, hash(seed + i * 3.7) * h, 4 + hash(seed + i * 5.3) * 22, 3 + hash(seed + i * 7.1) * 16, hash(i) * 3, 0, TAU); g.fill(); } };

    function mesh(geo, mat, outline, k) { const g = new T.Group(); const m = new T.Mesh(geo, mat); m.castShadow = true; g.add(m); if (outline) { const o = new T.Mesh(geo, OUT); o.scale.setScalar(k || 1.09); g.add(o); } g.userData.m = m; return g; }
    function limb(len, r, mat, outline = true) { const g = new T.Group(); const p = mesh(new T.CapsuleGeometry(r, len, 4, 10), mat, outline, 1.12); p.position.y = -len / 2; g.add(p); return g; }

    // ---- Texturen ----
    function jacketTex(col, zom, seed) {
      return cvTex(256, 256, (g, w, h) => {
        g.fillStyle = hx(col); g.fillRect(0, 0, w, h);
        for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(0, i * 44, w, 20); }
        g.strokeStyle = shade(col, 0.55); g.lineWidth = 3;
        if (!zom) { g.fillStyle = '#c9ced6'; g.fillRect(0, 0, 5, h); g.fillRect(w - 5, 0, 5, h); for (let y = 8; y < h; y += 14) { g.fillStyle = '#8a909a'; g.fillRect(0, y, 7, 4); g.fillRect(w - 7, y, 7, 4); }
          for (const x of [w * 0.12, w * 0.88]) { g.strokeRect(x - 20, 70, 40, 34); g.beginPath(); g.moveTo(x - 20, 80); g.lineTo(x + 20, 80); g.stroke(); }
          g.fillStyle = shade(col, 0.7); g.fillRect(0, 168, w, 8); g.fillStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(hash(i + seed) * w, 120 + hash(i * 3 + seed) * 120); g.lineTo(hash(i + 9 + seed) * w, 150 + hash(i * 3 + 5 + seed) * 90); g.lineWidth = 2; g.stroke(); }
          grime(g, w, h, 5, 0.1, seed);
        } else {
          grime(g, w, h, 16, 0.45, seed);
          for (let i = 0; i < 4; i++) { const x = hash(seed + i * 4.3) * w, y = 20 + hash(seed + i * 9.1) * 200; g.fillStyle = '#5a2428'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 26, y + 6); g.lineTo(x + 18, y + 36); g.lineTo(x + 2, y + 28); g.closePath(); g.fill(); g.fillStyle = '#2a0a10'; g.beginPath(); g.ellipse(x + 14, y + 18, 8, 10, 0, 0, TAU); g.fill(); }
          g.fillStyle = 'rgba(138,16,24,0.85)'; for (let i = 0; i < 14; i++) { g.beginPath(); g.ellipse(hash(seed + i * 1.9) * w, hash(seed + i * 8.1) * h, 3 + hash(i + seed) * 12, 2 + hash(i * 2 + seed) * 8, hash(i) * 3, 0, TAU); g.fill(); }
          g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.moveTo(0, 230); for (let x = 0; x <= w; x += 16) g.lineTo(x, 230 + (x / 16 % 2) * 26 + hash(x + seed) * 12); g.lineTo(w, 256); g.lineTo(0, 256); g.closePath(); g.fill();
        }
      }, true);
    }
    function skinTex(col, zom, seed) {
      return cvTex(128, 128, (g, w, h) => {
        g.fillStyle = hx(col); g.fillRect(0, 0, w, h);
        if (zom) { g.strokeStyle = 'rgba(70,40,90,0.5)'; g.lineWidth = 1.6; for (let i = 0; i < 14; i++) { g.beginPath(); let x = hash(seed + i) * w, y = hash(seed + i * 3) * h; g.moveTo(x, y); for (let j = 0; j < 4; j++) { x += (hash(i * 7 + j + seed) - 0.5) * 24; y += (hash(i * 9 + j + seed) - 0.3) * 18; g.lineTo(x, y); } g.stroke(); }
          grime(g, w, h, 9, 0.28, seed); g.fillStyle = 'rgba(120,14,22,0.8)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(hash(seed + i * 5) * w, hash(seed + i * 11) * h, 3 + hash(i) * 6, 2 + hash(i + 3) * 5, 0, 0, TAU); g.fill(); }
        } else { g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(0, 0, w, 30); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(120,70,50,0.06)'; g.beginPath(); g.arc(hash(i) * w, hash(i * 2) * h, 4, 0, TAU); g.fill(); } }
      }, true);
    }

    function hand(skin, zom, side) { // Handfläche + Finger
      const g = new T.Group(); const sk = toon(skin);
      const palm = mesh(new T.SphereGeometry(0.075, 10, 8), sk, true, 1.12); palm.scale.set(1, 0.9, 0.55); g.add(palm);
      const nF = 4; for (let i = 0; i < nF; i++) { const f = limb(0.06, 0.017, sk, false); f.position.set((i - 1.5) * 0.034, -0.045, 0.0); f.rotation.x = zom ? 0.7 + i * 0.05 : 0.25; f.rotation.z = (i - 1.5) * 0.12; g.add(f); if (zom) { const nl = new T.Mesh(new T.ConeGeometry(0.012, 0.035, 5), toon(0xd8d2b0)); nl.position.y = -0.1; nl.rotation.x = Math.PI; f.add(nl); } }
      const th = limb(0.04, 0.019, sk, false); th.position.set(side * 0.06, -0.01, 0.01); th.rotation.z = side * 0.9; g.add(th);
      return g;
    }

    function make(kind, seed, o = {}) {
      const zom = kind === 'zom'; const rnd = (k) => hash(seed * 7.3 + k * 3.1);
      const skin = zom ? [0x93a28c, 0x9aa890, 0x86998a, 0xa8a590, 0x7f9690][Math.floor(rnd(1) * 5)] : 0xf3c9b0;
      const top = zom ? [0x6a4a52, 0x4a5a6a, 0x5a6a48, 0x7a6a4a, 0x5a4a6a, 0x3f4a58, 0x6a3f3a][Math.floor(rnd(2) * 7)] : 0x2f5f9e;
      const pants = zom ? [0x2a2a38, 0x3a3228, 0x28323a, 0x403a3a][Math.floor(rnd(3) * 4)] : 0x242838;
      const root = new T.Group(); const hips = new T.Group(); hips.position.y = 0.94; root.add(hips);
      const matSkin = toon(skin, skinTex(skin, zom, seed)), matTop = toon(top, jacketTex(top, zom, seed)), matPants = toon(pants, cvTex(64, 64, (g, w, h) => { g.fillStyle = hx(pants); g.fillRect(0, 0, w, h); if (zom) grime(g, w, h, 8, 0.4, seed + 3); else { g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(0, 0, 8, h); } }, true));
      const hunch = zom ? 0.28 + rnd(4) * 0.2 : 0;
      // Becken + Torso
      const pelvis = mesh(new T.SphereGeometry(0.22, 12, 8), matPants, true, 1.1); pelvis.scale.set(1.05, 0.7, 0.8); pelvis.position.y = 0.04; hips.add(pelvis);
      const chest = new T.Group(); hips.add(chest); chest.position.y = 0.06;
      const bodyG = new T.CylinderGeometry(0.28, 0.23, 0.62, 16); const torso = mesh(bodyG, matTop, true, 1.07); torso.position.y = 0.34; torso.scale.set(1, 1, 0.72); chest.add(torso);
      const shold = mesh(new T.SphereGeometry(0.29, 14, 8), matTop, true, 1.07); shold.scale.set(1, 0.38, 0.72); shold.position.y = 0.63; chest.add(shold);
      const neck = mesh(new T.CylinderGeometry(0.075, 0.09, 0.14, 10), matSkin, true, 1.1); neck.position.y = 0.74; chest.add(neck);
      if (!zom) { const bp = mesh(new T.BoxGeometry(0.34, 0.46, 0.17), toon(0x3b3f48), true, 1.06); bp.position.set(0, 0.36, -0.22); chest.add(bp); for (const sx of [-1, 1]) { const st = new T.Mesh(new T.BoxGeometry(0.05, 0.5, 0.03), toon(0x22252c)); st.position.set(sx * 0.13, 0.36, 0.178); st.rotation.x = 0.06; chest.add(st); } }
      // Kopf
      const head = new T.Group(); head.position.y = 0.9; chest.add(head);
      const hd = mesh(new T.SphereGeometry(0.28, 24, 18), matSkin, true, 1.07); hd.scale.set(1, 1.06, 1.0); head.add(hd);
      for (const sx of [-1, 1]) { const ear = mesh(new T.SphereGeometry(0.06, 8, 6), matSkin, true, 1.15); ear.scale.set(0.5, 1, 0.8); ear.position.set(sx * 0.275, -0.01, -0.01); head.add(ear); }
      const nose = mesh(new T.SphereGeometry(0.045, 10, 8), matSkin, true, 1.15); nose.position.set(0, -0.03, 0.275); nose.scale.set(0.9, 1, 1.1); head.add(nose);
      const eyes = []; const brows = [];
      for (const sx of [-1, 1]) {
        if (zom) {
          const ring = new T.Mesh(new T.SphereGeometry(0.085, 10, 8), new T.MeshBasicMaterial({ color: 0x1a0c18 })); ring.scale.set(1, 0.85, 0.3); ring.position.set(sx * 0.115, 0.05, 0.235); head.add(ring);
          const e = new T.Mesh(new T.SphereGeometry(0.052, 10, 8), new T.MeshBasicMaterial({ color: 0xf4f2a4 })); e.position.set(sx * 0.115, 0.05, 0.255); head.add(e); eyes.push(e);
          const pu = new T.Mesh(new T.SphereGeometry(0.02, 6, 5), new T.MeshBasicMaterial({ color: 0x20140a })); pu.position.set(sx * 0.115, 0.05, 0.303); head.add(pu);
          const br = new T.Mesh(new T.BoxGeometry(0.1, 0.022, 0.03), toon(shade(skin, 0.5))); br.position.set(sx * 0.115, 0.16, 0.245); br.rotation.z = -sx * 0.5; head.add(br); brows.push(br);
        } else {
          const w = new T.Mesh(new T.SphereGeometry(0.058, 12, 10), new T.MeshBasicMaterial({ color: 0xffffff })); w.scale.set(1, 1.15, 0.45); w.position.set(sx * 0.105, 0.04, 0.255); head.add(w); eyes.push(w);
          const pu = new T.Mesh(new T.SphereGeometry(0.03, 8, 6), new T.MeshBasicMaterial({ color: 0x18121a })); pu.position.set(sx * 0.105, 0.035, 0.285); head.add(pu);
          const br = new T.Mesh(new T.BoxGeometry(0.1, 0.026, 0.03), toon(0x2a1c18)); br.position.set(sx * 0.105, 0.14, 0.255); head.add(br); brows.push(br);
        }
      }
      let jaw = null, mouth = null;
      if (zom) {
        jaw = new T.Group(); jaw.position.set(0, -0.1, 0.02); head.add(jaw);
        const jm = mesh(new T.SphereGeometry(0.19, 14, 8, 0, TAU, Math.PI / 2, Math.PI / 2), matSkin, true, 1.08); jm.scale.set(1, 0.8, 1.0); jm.position.y = 0.0; jaw.add(jm);
        const inside = new T.Mesh(new T.SphereGeometry(0.17, 12, 8, 0, TAU, 0, Math.PI / 2), new T.MeshBasicMaterial({ color: 0x300a12 })); inside.position.y = 0.01; inside.scale.set(1, 0.7, 1); jaw.add(inside);
        const tongue = new T.Mesh(new T.BoxGeometry(0.1, 0.02, 0.1), new T.MeshBasicMaterial({ color: 0x9a2a3a })); tongue.position.set(0, 0.0, 0.1); jaw.add(tongue);
        for (let i = 0; i < 4; i++) { const tt = new T.Mesh(new T.BoxGeometry(0.025, 0.04, 0.02), toon(0xe6dcb4)); tt.position.set((i - 1.5) * 0.04, 0.03, 0.19 - Math.abs(i - 1.5) * 0.03); jaw.add(tt); }
        const bl = new T.Mesh(new T.BoxGeometry(0.15, 0.1, 0.01), new T.MeshBasicMaterial({ color: 0x7a1018 })); bl.position.set(0, -0.12, 0.24); bl.rotation.x = 0.3; head.add(bl);
        const hair = rnd(8); if (hair > 0.25) { const hr = mesh(new T.SphereGeometry(0.295, 16, 10, 0, TAU, 0, hair > 0.6 ? 1.15 : 0.9), toon([0x1a1218, 0x3a2a20, 0x2a2a2e, 0x5a4a38][Math.floor(rnd(9) * 4)]), true, 1.06); hr.position.set(0, 0.04, -0.03); head.add(hr); }
        const sc = new T.Mesh(new T.BoxGeometry(0.1, 0.012, 0.02), new T.MeshBasicMaterial({ color: 0x6a0a12 })); sc.position.set(0.1, 0.2, 0.25); sc.rotation.z = 0.6; head.add(sc);
      } else {
        mouth = new T.Group(); mouth.position.set(0, -0.1, 0.262); head.add(mouth);
        const smile = new T.Mesh(new T.TorusGeometry(0.05, 0.01, 6, 14, Math.PI), new T.MeshBasicMaterial({ color: 0x2a1418 })); smile.rotation.z = Math.PI; mouth.add(smile); mouth.userData.smile = smile;
        const open = new T.Mesh(new T.SphereGeometry(0.05, 10, 8), new T.MeshBasicMaterial({ color: 0x3a0f18 })); open.scale.set(1, 0.1, 0.4); mouth.add(open); mouth.userData.open = open;
        const cap = mesh(new T.SphereGeometry(0.305, 20, 12, 0, TAU, 0, 1.22), toon(0x6b727c, cvTex(64, 32, (g, w, h) => { g.fillStyle = '#6b727c'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 2, h); }, true)), true, 1.05); cap.position.y = 0.025; head.add(cap);
        const band = mesh(new T.CylinderGeometry(0.31, 0.31, 0.075, 20, 1, true), toon(0x4e545e), true, 1.04); band.position.y = 0.105; head.add(band);
        const pom = mesh(new T.SphereGeometry(0.06, 10, 8), toon(0x8a919c), true, 1.1); pom.position.y = 0.33; head.add(pom);
      }
      // Arme (Schulter → Ellbogen → Hand)
      const arms = [];
      for (const sx of [-1, 1]) {
        const sh = new T.Group(); sh.position.set(sx * 0.35, 0.6, 0); chest.add(sh);
        const ball = mesh(new T.SphereGeometry(0.095, 10, 8), matTop, true, 1.1); sh.add(ball);
        const up = limb(0.28, 0.08, matTop); sh.add(up);
        const el = new T.Group(); el.position.y = -0.37; sh.add(el);
        const fa = limb(0.26, 0.068, zom ? matSkin : matTop); el.add(fa);
        const hd2 = hand(skin, zom, sx); hd2.position.y = -0.4; hd2.rotation.y = 0; el.add(hd2);
        if (zom) { for (let i = 0; i < 3; i++) { const rg = new T.Mesh(new T.BoxGeometry(0.03, 0.12 + rnd(i + 12) * 0.08, 0.01), toon(shade(top, 0.8))); rg.position.set((i - 1) * 0.045, -0.46 + 0.4, 0.07); rg.rotation.z = (i - 1) * 0.3; up.add(rg); } const wd = new T.Mesh(new T.SphereGeometry(0.05, 8, 6), new T.MeshBasicMaterial({ color: 0x6a0a12 })); wd.scale.set(1, 1.6, 0.4); wd.position.set(0, -0.12, 0.065); fa.add(wd); }
        arms.push({ sh, el, hand: hd2 });
      }
      // Beine (Hüfte → Knie → Fuß)
      const legs = [];
      for (const sx of [-1, 1]) {
        const hp = new T.Group(); hp.position.set(sx * 0.14, 0.0, 0); hips.add(hp);
        const th = limb(0.34, 0.105, matPants); hp.add(th);
        const kn = new T.Group(); kn.position.y = -0.46; hp.add(kn);
        const sn = limb(0.34, 0.088, matPants); kn.add(sn);
        const ft = mesh(new T.BoxGeometry(0.2, 0.11, 0.38), toon(zom ? 0x1c1820 : 0x1a1620), true, 1.08); ft.position.set(0, -0.5, 0.07); kn.add(ft);
        const sole = new T.Mesh(new T.BoxGeometry(0.205, 0.035, 0.4), toon(0xd8d4c8)); sole.position.set(0, -0.545, 0.07); kn.add(sole);
        legs.push({ hp, kn });
      }
      // Zombie: Stofffetzen
      if (zom) for (let i = 0; i < 4; i++) { const f = new T.Mesh(new T.BoxGeometry(0.07, 0.2 + rnd(i + 20) * 0.15, 0.012), toon(shade(top, 0.75))); f.position.set(-0.17 + i * 0.115, 0.08, 0.2 - Math.abs(i - 1.5) * 0.02); f.rotation.z = (rnd(i + 30) - 0.5) * 0.5; chest.add(f); }
      // Schläger
      let bat = null;
      if (!zom && o.bat !== false) { bat = new T.Group(); const bm = mesh(new T.CylinderGeometry(0.055, 0.032, 0.95, 10), toon(0xa9743f), true, 1.1); bm.position.y = 0.18; bat.add(bm); const grip = new T.Mesh(new T.CylinderGeometry(0.036, 0.036, 0.24, 8), toon(0x2a2a2a)); grip.position.y = -0.2; bat.add(grip); bat.position.set(0, -0.4, 0.03); bat.rotation.x = Math.PI / 2; arms[1].el.add(bat); }
      const shT = new T.CanvasTexture((() => { const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,0.5)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return c; })());
      const blob = new T.Mesh(new T.PlaneGeometry(1.2, 0.8), new T.MeshBasicMaterial({ map: shT, transparent: true, depthWrite: false })); blob.rotation.x = -Math.PI / 2; blob.position.y = 0.012; root.add(blob);
      root.userData.r = { hips, chest, head, jaw, mouth, eyes, brows, arms, legs, bat, zom, hunch, lame: zom ? (rnd(14) > 0.7 ? 1 : 0) : 0, ph: rnd(15) * 6.28, shades: [] };
      root.scale.setScalar(zom ? 0.94 + rnd(9) * 0.12 : 1.0);
      return root;
    }

    // Pose: o {sp, amp, lean, arms(-1.5 vorgestreckt|null), swing(0..1|null), headX, headZ, mouth(0..1), brow(-1..1)}
    function pose(root, t, o) {
      const r = root.userData.r; const zom = r.zom; const amp = o.amp == null ? 1 : o.amp; const ph = t * (o.sp || 6) + r.ph;
      const s = Math.sin(ph), c = Math.cos(ph);
      const [L, R] = r.legs; const lm = r.lame ? [0.45, 1] : [1, 1];
      L.hp.rotation.x = s * 0.62 * amp * lm[0]; R.hp.rotation.x = -s * 0.62 * amp * lm[1];
      L.kn.rotation.x = Math.max(0, -s) * 0.95 * amp * lm[0] + 0.05; R.kn.rotation.x = Math.max(0, s) * 0.95 * amp * lm[1] + 0.05;
      r.hips.position.y = 0.94 - 0.02 + Math.abs(c) * 0.05 * amp;
      r.hips.rotation.x = (o.lean || 0) + r.hunch * 0.5; r.chest.rotation.x = r.hunch * 0.6; r.chest.rotation.z = zom ? Math.sin(ph * 0.5) * 0.07 : 0;
      r.head.rotation.x = (o.headX || 0) + (zom ? 0.15 + r.hunch * 0.3 - (o.lean || 0) * 0.6 : -(o.lean || 0) * 0.5);
      r.head.rotation.z = o.headZ || 0; r.head.rotation.y = o.headY || 0;
      const [aL, aR] = r.arms;
      if (o.swing != null && o.swing >= 0) {
        const k = o.swing; const wind = k < 0.35; const a = wind ? lerp(-2.4, -2.75, sm(k / 0.35)) : lerp(-2.75, -0.2, sm(clamp((k - 0.35) / 0.28)));
        aR.sh.rotation.x = a; aR.sh.rotation.z = -0.12; aR.el.rotation.x = wind ? -1.1 : lerp(-1.1, -0.15, sm(clamp((k - 0.35) / 0.28)));
        aL.sh.rotation.x = a * 0.8; aL.sh.rotation.z = 0.2; aL.el.rotation.x = -0.9;
        r.hips.rotation.y = lerp(0.6, -0.8, sm(clamp((k - 0.3) / 0.35)));
        if (r.bat) r.bat.rotation.x = Math.PI / 2 + (wind ? 0.2 : -0.2);
      } else {
        const base = o.arms != null ? o.arms : null;
        if (base != null) { aL.sh.rotation.x = base + s * 0.12 - (zom ? 0.05 : 0); aR.sh.rotation.x = base + (zom ? 0.35 : 0) - s * 0.12; aL.el.rotation.x = -0.3 - (zom ? 0.3 : 0); aR.el.rotation.x = -0.25 - (zom ? 0.9 : 0); }
        else { aL.sh.rotation.x = -s * 0.55; aR.sh.rotation.x = s * 0.55; aL.el.rotation.x = -0.3 - Math.max(0, s) * 0.4; aR.el.rotation.x = -0.3 - Math.max(0, -s) * 0.4; }
        aL.sh.rotation.z = 0.12; aR.sh.rotation.z = -0.12; r.hips.rotation.y = 0; if (r.bat) r.bat.rotation.x = Math.PI / 2 - 0.4;
      }
      if (zom && r.jaw) { r.jaw.rotation.x = 0.25 + (0.5 + 0.5 * Math.sin(t * 6 + r.ph * 3)) * 0.5; }
      if (!zom && r.mouth) { const m = o.mouth || 0; r.mouth.userData.open.scale.y = 0.1 + m * 1.2; r.mouth.userData.smile.visible = m < 0.2; r.mouth.userData.smile.rotation.z = Math.PI * (o.brow < 0 ? 0 : 1); r.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * (o.brow || 0) * 0.5; b.position.y = 0.14 + (o.brow < 0 ? 0.03 : 0); }); }
    }
    return { make, pose };
  }
  globalThis.Figures3D = { create };
})();
