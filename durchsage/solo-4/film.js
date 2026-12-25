// DIE DURCHSAGE (Einzelfolge aus Teil 4, eigenständig) – Look wie Teil 1-3: 3D-Räume (three.js) + flache 2D-Figuren als Sprites.
import * as T from './assets/three/three.module.js';
const W = 1080, H = 1920, TAU = Math.PI * 2, OL = '#140c14';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, sm = (k) => { k = cl(k); return k * k * (3 - 2 * k); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const VO = { v01: 0.2, v17: 3.4, v02: 6.3, v03: 10.1, v04: 16.5, v05: 18.0, v06: 21.4, v07: 25.0, v09: 29.3, v10: 30.9, v11: 34.3, v12: 37.3, v13: 41.4, v14: 44.7, v15: 46.9, v16: 49.5, v18: 51.4, v19: 53.6, v20: 56.3 };
const mouth = (v, t) => { const e = v && globalThis.VOENV[v]; if (!e) return 0; const i = Math.floor((t - VO[v]) * 30); return i >= 0 && i < e.length ? cl(e[i] * 1.5) : 0; };

// ---------- 3D: Tiefgarage ----------
const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H, false); R.outputColorSpace = T.SRGBColorSpace;
const sc = new T.Scene(); sc.background = new T.Color(0x120a14); sc.fog = new T.Fog(0x2a1620, 10, 34);
const cam = new T.PerspectiveCamera(40, W / H, 0.05, 80);
const tex = (w, h, fn, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#000' : '#fff'; g.globalAlpha = a * hash(i * 3.1); g.fillRect(hash(i * 1.7) * w, hash(i * 9.3) * h, 3, 3); } g.globalAlpha = 1; };
const mat = (o) => new T.MeshLambertMaterial(o), basic = (o) => new T.MeshBasicMaterial(o);
const add = (m, x, y, z) => { m.position.set(x, y, z); sc.add(m); return m; };
const box = (w, h, d, m) => new T.Mesh(new T.BoxGeometry(w, h, d), m), plane = (w, h, m) => new T.Mesh(new T.PlaneGeometry(w, h), m);
const concrete = tex(512, 512, (g, w, h) => { g.fillStyle = '#6e5560'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 128) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, 0, 5, h); } g.fillStyle = 'rgba(20,10,16,.45)'; g.fillRect(0, h * .7, w, h * .3); g.fillStyle = '#c8962a'; g.fillRect(0, h * .69, w, 9); speck(g, w, h, 1800, .2); }, [5, 1]);
const floorT = tex(512, 512, (g, w, h) => { g.fillStyle = '#463a46'; g.fillRect(0, 0, w, h); speck(g, w, h, 3000, .18); g.fillStyle = 'rgba(230,200,120,.6)'; g.fillRect(8, 0, 8, h * .6); }, [8, 10]);
const back = add(plane(18, 4, mat({ map: concrete })), 0, 2, -5);
const floor = add(plane(18, 24, mat({ map: floorT })), 0, 0, 6); floor.rotation.x = -Math.PI / 2;
const ceil = add(plane(18, 24, mat({ color: 0x2c2030 })), 0, 4, 6); ceil.rotation.x = Math.PI / 2;
for (const s of [-1, 1]) { const w = add(plane(24, 4, mat({ map: concrete })), s * 7, 2, 6); w.rotation.y = -s * Math.PI / 2; }
const pillT = tex(128, 512, (g, w, h) => { g.fillStyle = '#7a626c'; g.fillRect(0, 0, w, h); speck(g, w, h, 500, .2); for (let y = h * .72; y < h; y += 34) { g.fillStyle = '#d9a82c'; g.fillRect(0, y, w, 17); g.fillStyle = '#221820'; g.fillRect(0, y + 17, w, 17); } });
for (const x of [-3.4, 3.4]) for (const z of [-3.6, 1.0, 5.6]) add(box(.5, 4, .5, mat({ map: pillT })), x, 2, z);
// Leuchtröhren
const glowT = tex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 1, 64, 64, 64); r.addColorStop(0, '#fff'); r.addColorStop(.3, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const glow = (col, w, h, op) => plane(w, h, basic({ map: glowT, color: col, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false }));
const tubes = []; for (const z of [-3, 0.5, 4]) { add(box(1.6, .05, .14, basic({ color: 0xffe2c0 })), -1.2, 3.9, z); tubes.push(add(glow(0xffc890, 3.4, 1.0, .5), -1.2, 3.82, z)); }
// Autos
const car = (x, z, ry, col) => { const g = new T.Group(); const m = mat({ color: col, emissive: new T.Color(col).multiplyScalar(.12) }); const b = box(1.9, .6, 3.6, m); b.position.y = .62; const r = box(1.75, .55, 1.9, m); r.position.set(0, 1.18, -.2); const win = box(1.78, .36, 1.7, mat({ color: 0x141c2a })); win.position.set(0, 1.2, -.2); g.add(b, r, win); for (const [a, c] of [[-.95, 1.2], [.95, 1.2], [-.95, -1.2], [.95, -1.2]]) { const wh = new T.Mesh(new T.CylinderGeometry(.36, .36, .26, 14), mat({ color: 0x121016 })); wh.rotation.z = Math.PI / 2; wh.position.set(a, .36, c); g.add(wh); } for (const s of [-.65, .65]) { const l = box(.32, .14, .05, basic({ color: 0xffe9b0 })); l.position.set(s, .66, 1.82); g.add(l); } g.position.set(x, 0, z); g.rotation.y = ry; sc.add(g); return g; };
car(-4.9, -2.2, .12, 0x2f4f8a); car(-5.0, 2.8, -.08, 0x4a6a4a); car(5.0, 3.0, .1, 0x6a6a72); const alarmCar = car(-2.3, -3.4, 1.45, 0x9a3038);
// Tor mit Tageslicht (rechts hinten)
const dayT = tex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffcf8a'); gr.addColorStop(.6, '#ffe9b4'); gr.addColorStop(1, '#c98a6a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#5a3048'; for (let i = 0; i < 9; i++) { const bh = 40 + hash(i * 3) * 90; g.fillRect(i * 30, h * .78 - bh, 26, bh + 60); } });
add(plane(3.4, 2.9, basic({ map: dayT, fog: false })), 2.6, 1.45, -4.96);
for (const [x, y, w, h] of [[2.6, 2.98, 3.7, .18], [.83, 1.45, .18, 3.0], [4.37, 1.45, .18, 3.0]]) add(box(w, h, .2, mat({ color: 0x241820 })), x, y, -4.9);
const shutter = []; for (let i = 0; i < 9; i++) shutter.push(add(box(3.4, .31, .06, mat({ color: 0x4a3a44 })), 2.6, 5, -4.9));
add(glow(0xffb870, 6, 5, .45), 2.6, 1.6, -4.7);
const shaftT = tex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,190,120,.4)'); gr.addColorStop(1, 'rgba(255,190,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const x = g.createLinearGradient(0, 0, w, 0); x.addColorStop(0, '#000'); x.addColorStop(.5, 'rgba(0,0,0,0)'); x.addColorStop(1, '#000'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = x; g.fillRect(0, 0, w, h); });
const shafts = [0, 1, 2].map((i) => { const s = add(plane(.6, 6, basic({ map: shaftT, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: .5 })), 1.3 + i * .85, 1.7, -3.6 + i * .2); s.rotation.z = -.6; return s; });

// ---------- 3D: Flur / Treppenhaus (Sonnenaufgang im Fenster) ----------
const garageObjs = sc.children.slice();
const hx = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mixc = (a, b, k) => { const A = hx(a), B = hx(b); return `rgb(${Math.round(lerp(A[0], B[0], k))},${Math.round(lerp(A[1], B[1], k))},${Math.round(lerp(A[2], B[2], k))})`; };
const wallT = tex(512, 512, (g, w, h) => { g.fillStyle = '#5c4060'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x, 0, 32, h); } g.fillStyle = 'rgba(20,8,20,.5)'; g.fillRect(0, h * .78, w, h * .22); g.fillStyle = '#c0902e'; g.fillRect(0, h * .77, w, 8); speck(g, w, h, 1500, .15); }, [6, 1]);
const hfloor = tex(512, 512, (g, w, h) => { g.fillStyle = '#3e2c38'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 64) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y, w, 4); } speck(g, w, h, 2000, .15); }, [3, 8]);
const skyC = document.createElement('canvas'); skyC.width = 256; skyC.height = 256; const skyT = new T.CanvasTexture(skyC); skyT.colorSpace = T.SRGBColorSpace;
function drawSky(k) { const g = skyC.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, mixc('#2a1260', '#e98a56', k)); gr.addColorStop(.55, mixc('#8a2a62', '#ffb35c', k)); gr.addColorStop(1, mixc('#d8486a', '#ffe08a', k)); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const sy = 250 - 150 * k; const sg = g.createRadialGradient(128, sy, 4, 128, sy, 90); sg.addColorStop(0, 'rgba(255,240,190,.95)'); sg.addColorStop(.25, 'rgba(255,200,110,.5)'); sg.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = sg; g.fillRect(0, 0, 256, 256); g.fillStyle = 'rgba(255,248,215,1)'; g.beginPath(); g.arc(128, sy, 15, 0, TAU); g.fill();
  g.fillStyle = mixc('#160a22', '#3a2030', k); for (let i = 0; i < 12; i++) { const bh = 40 + hash(i * 5) * 80; g.fillRect(i * 22 - 4, 256 - bh, 20, bh); } skyT.needsUpdate = true; }
const hallStart = sc.children.length;
const HZ = -9;
add(plane(4, 3.4, mat({ map: wallT })), 0, 1.7, HZ);
const hfl = add(plane(4, 20, mat({ map: hfloor })), 0, 0, 1); hfl.rotation.x = -Math.PI / 2;
const hce = add(plane(4, 20, mat({ color: 0x2c2030 })), 0, 3.4, 1); hce.rotation.x = Math.PI / 2;
for (const s of [-1, 1]) { const w = add(plane(20, 3.4, mat({ map: wallT })), s * 2, 1.7, 1); w.rotation.y = -s * Math.PI / 2; }
add(plane(2.6, 2.0, basic({ map: skyT, fog: false })), 0, 1.75, HZ + .02);
for (const [x, y, w, h] of [[0, 2.8, 2.9, .16], [0, .7, 2.9, .16], [-1.4, 1.75, .16, 2.2], [1.4, 1.75, .16, 2.2], [0, 1.75, .08, 2.0]]) add(box(w, h, .12, mat({ color: 0x2a1c26 })), x, y, HZ + .06);
const hallGlow = add(glow(0xffa860, 7, 6, .4), 0, 1.8, HZ + .6);
const floorGlow = add(glow(0xffa860, 2.4, 6, .35), 0, .02, -5.5); floorGlow.rotation.x = -Math.PI / 2;
const doorM = mat({ color: 0x6a4630, emissive: new T.Color(0x1a0c06) });
for (const z of [-6, -3.2, 3.2]) { add(box(.08, 2.2, 1.0, doorM), -1.96, 1.1, z); add(box(.08, 2.2, 1.0, doorM), 1.96, 1.1, z - 1.2); }
add(box(.08, 2.3, 1.1, mat({ color: 0x7a4a2a, emissive: new T.Color(0x2a1006) })), -1.96, 1.15, -.5);
const plate = add(plane(.3, .2, basic({ map: tex(128, 80, (g, w, h) => { g.fillStyle = '#d9b34a'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a10'; g.font = '58px Anton'; g.textAlign = 'center'; g.fillText('4B', 64, 60); }) })), -1.9, 1.7, -.5); plate.rotation.y = Math.PI / 2;
const hallLamps = [-4, 0, 3.5].map((z) => { add(box(.9, .05, .12, basic({ color: 0xffe2c0 })), 0, 3.35, z); return add(glow(0xffc890, 2.4, .9, .35), 0, 3.28, z); });
const hallObjs = sc.children.slice(hallStart);
hallObjs.forEach((o) => (o.visible = false));

const amb = new T.AmbientLight(0x8a6a9a, 1.5); sc.add(amb);
const sun = new T.DirectionalLight(0xffb080, 1.3); sun.position.set(4, 3, 1); sc.add(sun);
const blue = new T.PointLight(0x4a6aff, 6, 12, 1.2); blue.position.set(-3, 2.6, 1); sc.add(blue);
const red = new T.PointLight(0xff2a2a, 0, 14, 1.2); red.position.set(.5, 3, -1); sc.add(red);
const dust = (() => { const g = new T.BufferGeometry(), p = new Float32Array(360); g.setAttribute('position', new T.BufferAttribute(p, 3)); sc.add(new T.Points(g, new T.PointsMaterial({ color: 0xffd9a0, size: .022, transparent: true, opacity: .6, depthWrite: false, blending: T.AdditiveBlending }))); return g; })();

// ---------- 2D-Figuren ----------
const ell = (g, x, y, rx, ry, fill, lw = 8, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = OL; g.stroke(); } };
const limb = (g, pts, w, col) => { g.lineCap = g.lineJoin = 'round'; for (const [c, lw] of [[OL, w + 13], [col, w]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); } };
function scratchPatch(g, x, y, rot, veins) { // Unterarm mit 3 Kratzern (wie Teil 3)
  g.save(); g.translate(x, y); g.rotate(rot); ell(g, 0, 0, 36, 60, '#f0c29c', 7); g.strokeStyle = '#b81826'; g.lineWidth = 9; g.lineCap = 'round'; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(-22, i * 20 + 10); g.lineTo(22, i * 20 - 10); g.stroke(); }
  if (veins) { g.strokeStyle = `rgba(80,30,130,${veins})`; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-6 + i * 3, 0); g.lineTo(-24 + i * 12, -26); g.lineTo(-20 + i * 10, -52); g.moveTo(-6 + i * 3, 0); g.lineTo(-18 + i * 11, 40); g.stroke(); } } g.restore(); }
// Anna: weißer Rundkopf, blonde Kappe + Pferdeschwanz, braune Jacke (Vorlage Teil 1-3). Ursprung = Füße.
function anna(g, o) {
  const s = o.arm || 'down', jac = '#8c5a2b';
  for (const x of [-26, 26]) { g.fillStyle = '#3b4a34'; g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.roundRect(x - 22, -195, 44, 192, 10); g.fill(); g.stroke(); ell(g, x * 1.25, -4, 34, 17, '#1c1418', 7); }
  if (s !== 'scratch') limb(g, s === 'tied' ? [[56, -325], [80, -235], [14, -215]] : [[56, -325], [84, -250], [88, -185]], 36, jac);
  if (s !== 'scratch') ell(g, s === 'tied' ? 14 : 88, s === 'tied' ? -215 : -180, 21, 21, '#f0c29c', 7);
  limb(g, s === 'tied' ? [[-56, -325], [-80, -235], [-14, -215]] : s === 'reach' ? [[-56, -325], [-110, -300], [-150, -330]] : [[-56, -325], [-84, -250], [-88, -185]], 36, jac);
  ell(g, s === 'tied' ? -14 : s === 'reach' ? -156 : -88, s === 'tied' ? -215 : s === 'reach' ? -332 : -180, 21, 21, '#f0c29c', 7);
  g.fillStyle = jac; g.strokeStyle = OL; g.lineWidth = 9; g.beginPath(); g.moveTo(-70, -345); g.quadraticCurveTo(0, -375, 70, -345); g.lineTo(62, -185); g.lineTo(-62, -185); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#6e4520'; g.beginPath(); g.moveTo(-30, -355); g.lineTo(0, -300); g.lineTo(30, -355); g.fill(); g.strokeStyle = '#e8dcc8'; g.lineWidth = 5; for (const x of [-14, 14]) { g.beginPath(); g.moveTo(x, -330); g.lineTo(x * 1.2, -262); g.stroke(); }
  if (s === 'tied') { for (let i = 0; i < 4; i++) limb(g, [[-30, -232 + i * 12], [30, -226 + i * 12]], 6, '#e8e4da'); }
  if (s === 'scratch') { limb(g, [[56, -325], [110, -285], [120, -360]], 36, jac); scratchPatch(g, 124, -402, .25, o.veins || 0); }
  const hy = -440, r = 95;
  g.save(); g.translate(0, hy); g.rotate(o.tilt || 0);
  ell(g, 112, 42, 27, 66, '#e6bd4f', 9, -.4); ell(g, 0, -8, r + 12, r + 8, '#e6bd4f', 9);
  ell(g, 0, 4, r - 6, r - 8, '#fff4e8', 8);
  g.fillStyle = '#e6bd4f'; g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.moveTo(-r + 2, -10); g.quadraticCurveTo(-r, -r - 6, 0, -r - 6); g.quadraticCurveTo(r, -r - 6, r - 2, -10); g.quadraticCurveTo(r * .55, -r * .58, r * .18, -r * .34); g.quadraticCurveTo(-r * .25, -r * .62, -r + 2, -10); g.fill(); g.stroke();
  const y = o.yellow || 0, wide = o.wide ? 1.15 : 1;
  for (const x of [-32, 32]) { if (y > .05) { const gr = g.createRadialGradient(x, 6, 2, x, 6, 44); gr.addColorStop(0, `rgba(255,220,40,${.8 * y})`); gr.addColorStop(1, 'rgba(255,220,40,0)'); g.fillStyle = gr; g.fillRect(x - 44, -38, 88, 88); }
    ell(g, x, 8, 12 * wide, 19 * wide, y > .5 ? '#ffd21a' : '#140c14', y > .5 ? 5 : 0); if (y > .5) ell(g, x, 8, 4, 12, '#140c14', 0); else ell(g, x + 4, 0, 4, 5, '#fff', 0);
    g.strokeStyle = OL; g.lineWidth = 5; g.beginPath(); for (const [a, b] of [[-12, -10], [0, -17], [12, -10]]) { g.moveTo(x + a * .6, -10 * wide); g.lineTo(x + a * 1.3, b - 12 * wide); } g.moveTo(x - 17, -36); g.lineTo(x + 17, -36 + (x < 0 ? -10 : 10)); g.stroke();
    g.strokeStyle = 'rgba(90,50,90,.45)'; g.beginPath(); g.arc(x, 18, 18, .2 * Math.PI, .8 * Math.PI); g.stroke(); ell(g, x * 1.5, 42, 16, 10, 'rgba(240,150,150,.45)', 0); }
  const m = o.mouth || 0; if (m > .08) ell(g, 0, 56, 12 + m * 6, 6 + m * 20, '#3a0f18', 5); else { g.strokeStyle = OL; g.lineWidth = 6; g.beginPath(); g.moveTo(-18, 60); g.quadraticCurveTo(0, 50, 18, 60); g.stroke(); }
  if (o.sweat) for (const [x, yy] of [[-52, -38], [62, -26]]) ell(g, x, yy + (o.sweatY || 0) % 26, 7, 12, '#7cc8ff', 4);
  if (o.tear != null) ell(g, -44, 40 + (o.tear % 1) * 40, 7, 11, '#bfe6ff', 4);
  g.restore();
}
function ben(g, o) {
  g.save(); // Figures zeichnet relativ zur Leinwand: Ursprung zurückrechnen
  g.translate(-260, -(760 - 36));
  const tmp = document.createElement('canvas'); tmp.width = 520; tmp.height = 760; const tg = tmp.getContext('2d');
  globalThis.Figures.draw(tg, { kind: o.kind || 'ben', variant: 'A', view: 'front', wear: o.wear == null ? .1 : o.wear, seed: o.seed || 7, expr: o.expr || 'scared', mouth: o.mouth || 0, speed: o.speed == null ? .01 : o.speed, t: o.t || 0 });
  g.restore(); g.drawImage(tmp, -260, -724);
  const hy = -190 - 168 - 60;
  if (o.sweat) ell(g, 66, hy - 18 + ((o.sweatY || 0) % 30), 8, 14, '#7cc8ff', 4);
}
function soldier(g, o) { ben(g, { ...o, expr: 'grit' }); const hy = -190 - 168 - 60; g.fillStyle = '#4a5a3a'; g.strokeStyle = OL; g.lineWidth = 9; g.beginPath(); g.arc(0, hy - 12, 96, Math.PI, TAU); g.closePath(); g.fill(); g.stroke(); g.fillRect(-105, hy - 20, 210, 20); g.strokeRect(-105, hy - 20, 210, 20); g.fillStyle = '#4a5a3a'; g.beginPath(); g.roundRect(-74, -352, 148, 172, 40); g.fill(); g.stroke(); g.fillStyle = '#2e3a24'; for (const x of [-52, 12]) { g.fillRect(x, -270, 40, 46); g.strokeRect(x, -270, 40, 46); } }
const actors = {};
function actor(id, fn, o, x, z, { s = 1, flip = 1, ry = 0, y = 0 } = {}) {
  let a = actors[id];
  if (!a) { const c = document.createElement('canvas'); c.width = 1040; c.height = 1520; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.minFilter = T.LinearFilter; t.generateMipmaps = false;
    const g = new T.PlaneGeometry(520 / 299, 760 / 299); g.translate(0, 344 / 299, 0);
    const mesh = new T.Mesh(g, mat({ map: t, transparent: true, alphaTest: .04, emissive: new T.Color(0x6a5a66), emissiveMap: t, side: T.DoubleSide }));
    const sh = plane(1.4, .5, basic({ map: glowT, color: 0x000000, transparent: true, opacity: .7, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sc.add(mesh, sh); a = actors[id] = { c, t, mesh, sh }; }
  const g = a.c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1040, 1520); g.setTransform(2, 0, 0, 2, 520, 1448); fn(g, o); a.t.needsUpdate = true;
  a.mesh.visible = a.sh.visible = true; a.mesh.position.set(x, y, z); a.mesh.scale.set(s * flip, s, 1); a.mesh.rotation.y = ry; a.sh.position.set(x, .012, z);
}
const zombie = (i, x, z, s = 1) => actor('z' + i, (g) => ben(g, { kind: 'zom', seed: 3 + i * 7, wear: .25, t: .3 + i }), {}, x, z, { s });


// ---------- 2D-Überlagerungen ----------
function hands(y, sleeve = '#3f6fae') { // zwei Daumen + blauer Ärmel wie in der Vorlage
  ctx.fillStyle = sleeve; ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(150, H + 20); ctx.lineTo(250, y + 240); ctx.lineTo(830, y + 240); ctx.lineTo(930, H + 20); ctx.fill(); ctx.stroke();
  ell(ctx, 215, y, 82, 190, '#f0c29c', 12, .5); ell(ctx, 865, y, 82, 190, '#f0c29c', 12, -.5); }
const txt = (s, x, y, size, col, o = {}) => { ctx.font = `${size}px Anton`; ctx.textAlign = o.align || 'center'; if (o.stroke !== 0) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke || size * .17; ctx.strokeStyle = '#0c060c'; ctx.strokeText(s, x, y); } ctx.fillStyle = col; ctx.fillText(s, x, y); };
function phone(screen, lt, drawScreen) {
  const rise = sm(lt / .25); ctx.save(); ctx.translate(540, 900 + (1 - rise) * 300); ctx.rotate(.025 + Math.sin(lt * 9) * .006);
  ctx.fillStyle = '#17121a'; ctx.strokeStyle = OL; ctx.lineWidth = 14; ctx.beginPath(); ctx.roundRect(-285, -560, 570, 1130, 70); ctx.fill(); ctx.stroke();
  ctx.fillStyle = screen; ctx.beginPath(); ctx.roundRect(-262, -537, 524, 1084, 52); ctx.fill(); drawScreen(); ctx.restore(); hands(1330);
}

// ---------- Szenen: Kamera [x,y,z, tx,ty,tz] Start -> Ende ----------
const HEAD = 1.36;
const close = (x, z, dx = 0, d0 = 2.5, d1 = 2.0) => [[x + dx, HEAD, z + d0, x + dx, HEAD - .16, z], [x + dx, HEAD, z + d1, x + dx, HEAD - .1, z]];
const wide = (d0 = 6.2, d1 = 5.0, tx = 0, z = 0) => [[tx, 1.6, z + d0, tx, 1.05, z], [tx, 1.5, z + d1, tx, 1.05, z]];
const BX = -.55, AX = .55;
const duo = (t, lt, ov = {}) => { actor('ben', ben, { mouth: ov.bm || 0, sweat: 1, sweatY: lt * 18, ...ov.ben }, ov.bx ?? BX, ov.bz ?? 0); actor('anna', anna, { arm: 'scratch', veins: .7, sweat: 1, sweatY: lt * 14, yellow: .3, ...ov.anna }, ov.ax ?? AX, ov.az ?? 0); };
const horde = (n, z, t, spread = 5) => { for (let i = 0; i < n; i++) zombie(i, -spread / 2 + (i + .5) * spread / n + (hash(i) - .5) * .3, z + hash(i * 5) * .9, .95 + hash(i * 3) * .1); };
const annaC = (v, yf, ex = {}) => ({ cam: close(AX, 0, -.02), fn: (t, lt) => { actor('anna', anna, { mouth: mouth(v, t), yellow: cl(yf(lt)), sweat: 1, sweatY: lt * 20, wide: 1, tilt: -.04, ...ex, ...(ex.cry ? { tear: lt * .7 } : {}) }, AX, 0); } });
const benC = (v, ex = {}) => ({ cam: close(BX, 0, .02), fn: (t, lt) => { actor('ben', ben, { mouth: mouth(v, t), sweat: 1, sweatY: lt * 20, ...ex }, BX + Math.sin(lt * 23) * .006, 0); } });

const sk = (t) => cl(t / 52);
const clockOf = (t) => '06:' + String(31 + Math.floor(28 * cl(t / 58))).padStart(2, '0');
const placeOf = (t) => (t < 25 ? 'WOHNUNG 4B' : t < 34.3 ? 'TREPPENHAUS' : 'TIEFGARAGE');
const mmss = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const remain = (t) => Math.max(0, 120 - (t - 41.4) * 7.2);
const rings = (x, y) => (t) => { ctx.lineWidth = 9; for (let i = 0; i < 3; i++) { const p = (t * 1.6 + i / 3) % 1; ctx.strokeStyle = `rgba(255,210,70,${(1 - p) * .8})`; ctx.beginPath(); ctx.arc(x, y, 70 + p * 330, -2.5, -.64); ctx.stroke(); } };
const annaN = (yf, ex = {}) => annaC(null, yf, ex);
const walk = (t, lt, z0, z1, x0, x1, dur) => { const p = sm(lt / dur), hop = (k) => Math.abs(Math.sin(lt * 10 + k)) * .09; const x = lerp(x0, x1, p), z = lerp(z0, z1, p); actor('ben', ben, { speed: 1.6, t: lt, mouth: .2, sweat: 1, sweatY: lt * 18 }, x - .4, z, { y: hop(0) }); actor('anna', anna, { arm: 'down', yellow: .35, sweat: 1, sweatY: lt * 14 }, x + .4, z - .2, { y: hop(1.5) }); };
const SHOTS = [
  { t0: 0, alarm: 1, cam: [[.1, 1.3, 3.4, .1, 1.15, 0], [.2, 1.3, 2.5, .2, 1.2, 0]], fn: (t, lt) => duo(t, lt, { bx: -.4, ax: .6, anna: { arm: 'scratch', veins: .9, yellow: .5, wide: 1 } }), over: (t) => { if (Math.floor(t * 8) % 3 === 0) { ctx.fillStyle = 'rgba(255,40,40,.12)'; ctx.fillRect(0, 0, W, H); } } },
  { t0: 1.7, ...annaN((lt) => .3 + .65 * cl(lt / 1.3), { cry: 0 }) },
  { t0: 3.4, cam: wide(7.5, 5.2, 0, -3), fn: (t, lt) => { zombie(0, .2, -5.4, 1.05); duo(t, lt, { bx: -.6, ax: .5, az: .3, bz: .3, bm: mouth('v17', t) }); }, over: (t) => rings(540, 700)(t) },
  { t0: 6.3, ...benC('v02') },
  { t0: 8.1, ...annaN((lt) => .25 + .2 * Math.sin(lt * 6), { cry: 1, tilt: .05 }) },
  { t0: 10.1, cam: wide(4.8, 4.2), fn: (t, lt) => duo(t, lt), over: (t, lt) => phone('#a50c12', lt, () => { txt('06:36', -200, -470, 38, '#fff', { align: 'left', stroke: 0 }); txt('RADIO 19 %', 222, -470, 38, '#fff', { align: 'right', stroke: 0 }); txt('LETZTE', 0, -300, 70, '#fff', { stroke: 0 }); txt('EVAKUIERUNG', 0, -220, 70, '#fff', { stroke: 0 }); txt('07:00', 0, 20, 230, '#ffd21f', { stroke: 0 }); txt('TIEFGARAGE', 0, 170, 70, '#fff', { stroke: 0 }); txt('INFIZIERTE: NEIN', 0, 300, 50, '#ff5a64', { stroke: 0 }); }) },
  { t0: 13.2, cam: [[AX + .4, 1.34, 1.9, AX + .4, 1.24, 0], [AX + .42, 1.36, 1.35, AX + .42, 1.32, 0]], fn: (t, lt) => actor('anna', anna, { arm: 'scratch', veins: cl(.3 + lt / 2.5), yellow: .15 }, AX, 0) },
  { t0: 16.5, ...benC('v04') },
  { t0: 18.0, ...annaC('v05', () => .05, { tilt: .06 }) },
  { t0: 19.7, cam: [[AX + .4, 1.3, 1.5, AX + .4, 1.22, 0], [AX + .44, 1.3, 1.1, AX + .44, 1.3, 0]], fn: (t, lt) => actor('anna', anna, { arm: 'scratch', veins: cl(.6 + lt / 2), yellow: 0 }, AX, 0) },
  { t0: 21.4, ...benC('v06') },
  { t0: 23.0, ...annaN((lt) => (Math.sin(lt * 8) > .3 ? .85 : .1), { tilt: -.08 }) },
  { t0: 25.0, cam: [[-1.0, 1.5, 6.5, -.3, 1.2, -2], [-.4, 1.5, 4.6, -.2, 1.2, -2.6]], fn: (t, lt) => { walk(t, lt, 2.0, -2.4, -.2, .2, 2.0); } },
  { t0: 27.0, cam: [[.4, .75, 3.6, .1, 1.3, -3], [.2, .8, 2.6, .1, 1.3, -3.4]], fn: (t, lt) => { walk(t, lt, -.4, -2.6, .1, -.1, 2.3); for (let i = 0; i < 3; i++) zombie(i, -.9 + i * .9, -6.2 - (i % 2) * .8, 1); } },
  { t0: 29.3, cam: wide(6.4, 5.2, 0, -2), alarm: 1, fn: (t, lt) => { duo(t, lt, { bx: -.6, ax: .5, bz: -1, az: -1 }); for (let i = 0; i < 4; i++) zombie(i, -1.1 + i * .75, -5.2 - (i % 2) * .8, 1); }, over: (t) => rings(540, 760)(t) },
  { t0: 30.9, ...annaC('v10', (lt) => .35 + .2 * Math.sin(lt * 6), { cry: 1 }) },
  { t0: 32.6, ...benC('v10') },
  { t0: 34.3, cam: [[-1.2, 1.9, 4.6, -1.3, 1.0, -2], [-1.5, 1.7, 3.6, -1.6, 1.0, -2.4]], fn: (t, lt) => { duo(t, lt, { bx: -1.1, ax: -.1, az: .1, bm: mouth('v11', t), anna: { arm: 'down', yellow: .4, wide: 1 } }); horde(4, -4.4, t, 4); } },
  { t0: 37.3, ...annaC('v12', (lt) => .35 + .15 * Math.sin(lt * 6), { cry: 1 }) },
  { t0: 39.2, cam: wide(6.4, 5.2, 0, -1), fn: (t, lt) => { const p = sm(lt / 2.2); duo(t, lt, { bx: -.9, ax: .1, bz: 1.2, az: 1.2 }); for (let i = 0; i < 6; i++) zombie(i, -2.2 + i * .9, lerp(-4.4, -3.2, p) - (i % 2) * .7); } },
  { t0: 41.4, gate: 1, cam: [[1.6, 1.5, 2.6, 2.4, 1.4, -4.9], [2.0, 1.4, 1.2, 2.5, 1.4, -4.9]], fn: (t, lt) => { for (let i = 0; i < 4; i++) zombie(i, -.6 + i * .5, -1.8 - (i % 2) * .7); }, over: (t) => { txt('TORE SCHLIESSEN IN', 540, 420, 58, '#fff'); txt(mmss(remain(t)), 540, 600, 190, '#ff3b45'); } },
  { t0: 44.7, ...annaN((lt) => .15 + .75 * cl(lt / 1.8), { wide: 1 }) },
  { t0: 46.9, ...annaC('v15', (lt) => .85 + .1 * Math.sin(lt * 9), { cry: 1, tilt: -.05 }) },
  { t0: 49.5, cam: wide(5.2, 4.2, .3, -.5), alarm: 1, fn: (t, lt) => { const p = sm(lt / 1.9); actor('ben', ben, { mouth: mouth('v16', t), sweat: 1, sweatY: lt * 20, expr: 'scared' }, -.7, .2, { y: Math.abs(Math.sin(lt * 14)) * .05 }); actor('anna', anna, { arm: 'down', yellow: .95, wide: 1 }, lerp(.5, 1.5, p), lerp(0, -1.4, p), { y: Math.abs(Math.sin(lt * 11)) * .06 }); for (let i = 0; i < 5; i++) zombie(i, 1.2 + i * .35 - 1, -4.2 - (i % 2) * .6); } },
  { t0: 51.4, cam: close(AX, 0, -.02, 2.2, 1.7), fn: (t, lt) => actor('anna', anna, { mouth: mouth('v18', t), yellow: 1, sweat: 1, sweatY: lt * 20, wide: 1, tilt: -.04, tear: lt * .7 }, AX, 0) },
  { t0: 53.6, cam: [[-.2, .6, 4.4, .1, 1.35, -2], [0, .8, 3.4, .1, 1.3, -2.4]], fn: (t, lt) => { actor('anna', anna, { mouth: mouth('v19', t), yellow: 1, wide: 1, sweat: 1, sweatY: lt * 14 }, .2, -.6); for (let i = 0; i < 6; i++) zombie(i, -2.2 + i * .9, -3.4 - (i % 2) * .8, 1.05); } },
  { t0: 55.0, ...annaC('v19', () => 1, { cry: 1, tilt: .03 }) },
  { t0: 56.3, cam: close(BX, 0, .02, 2.2, 1.6), fn: (t, lt) => { actor('anna', anna, { yellow: 1, wide: 1 }, AX + .5, -.4, { s: .9 }); actor('ben', ben, { mouth: mouth('v20', t), sweat: 1, sweatY: lt * 20, expr: 'scared' }, BX, 0); } },
  { t0: 58.3, end: 1 },
];
const SUBS = [[.3, 3.3, 'BEN… MACH AUF. BITTE.', 'AUF'], [3.5, 6.2, 'DIE DINGER DRAUSSEN KÖNNEN STIMMEN NACHMACHEN.', 'STIMMEN'], [6.4, 8.1, 'ANNA STEHT NEBEN MIR.', 'ANNA'], [8.1, 10, 'WER RUFT DA DRAUSSEN?', 'WER'], [10.2, 11.2, 'ACHTUNG.', 'ACHTUNG'], [11.2, 13.2, 'LETZTE EVAKUIERUNG UM 7 UHR.', 'UHR'], [13.2, 14.4, 'TIEFGARAGE.', 'TIEFGARAGE'], [14.4, 16.4, 'INFIZIERTE WERDEN NICHT MITGENOMMEN.', 'NICHT'], [16.6, 17.9, 'ZEIG MIR DEINE HAND.', 'HAND'], [18.1, 19.7, 'ES IST NUR KALT, BEN.', 'KALT'], [19.7, 21.3, 'NUR KALT.', 'KALT'], [21.5, 22.8, 'SIE LÜGT.', 'LÜGT'], [22.8, 24.9, 'ODER SIE WEISS ES SELBST NICHT.', 'NICHT'], [25.1, 27, 'WIR GEHEN JETZT. LEISE.', 'LEISE'], [27, 29.1, 'SIE HÖREN JEDES GERÄUSCH.', 'GERÄUSCH'], [29.4, 30.8, 'ANNA, HIER LANG!', 'HIER'], [31, 32.6, 'DAS WAR DEINE STIMME.', 'STIMME'], [32.6, 34.2, 'DU HAST NICHTS GESAGT.', 'NICHTS'], [34.4, 35.7, 'NICHT ANTWORTEN.', 'ANTWORTEN'], [35.7, 37.1, 'NICHT RENNEN.', 'RENNEN'], [37.4, 39.2, 'BEN… ICH HÖRE SIE.', 'HÖRE'], [39.2, 41.3, 'SIE RUFEN MEINEN NAMEN.', 'NAMEN'], [41.5, 42.9, 'LETZTER AUFRUF.', 'AUFRUF'], [42.9, 44.6, 'INFIZIERTE BLEIBEN ZURÜCK.', 'ZURÜCK'], [44.8, 46.8, 'ANNA? DEINE AUGEN.', 'AUGEN'], [47, 48.4, 'ICH BLEIBE NICHT ZURÜCK.', 'ZURÜCK'], [48.4, 49.4, 'ODER?', 'ODER'], [49.6, 51.1, 'ANNA, NICHT!', 'NICHT'], [51.5, 53.5, 'SIE RUFEN NICHT NACH MIR, BEN.', 'MIR'], [53.7, 56.2, 'SIE RUFEN NACH DEM, WAS IN MIR IST.', 'IN MIR'], [56.4, 58.2, 'UND ES ANTWORTET.', 'ANTWORTET']];
function subs(t) {
  const s = SUBS.find((x) => t >= x[0] && t < x[1]); if (!s) return; ctx.font = '78px Anton'; const lines = []; let cur = '';
  for (const w of s[2].split(' ')) { const n = cur ? cur + ' ' + w : w; if (ctx.measureText(n).width > 860 && cur) { lines.push(cur); cur = w; } else cur = n; } lines.push(cur);
  const key = s[3].split(' '), pop = 1 + (1 - sm((t - s[0]) / .12)) * .12;
  ctx.save(); ctx.translate(540, 1420 - (lines.length - 1) * 48); ctx.scale(pop, pop);
  lines.forEach((l, i) => { ctx.font = '78px Anton'; let x = -ctx.measureText(l).width / 2; for (const w of l.split(' ')) { const col = key.includes(w.replace(/[.,!?…]/g, '')) ? '#ffcf3f' : '#fff'; txt(w, x, i * 94, 78, col, { align: 'left' }); ctx.font = '78px Anton'; x += ctx.measureText(w + ' ').width; } });
  ctx.restore();
}
function endCard(t, lt) {
  const g = ctx.createRadialGradient(540, 700, 50, 540, 900, 1100); g.addColorStop(0, '#2a080e'); g.addColorStop(1, '#0a0406'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const a = (d) => (ctx.globalAlpha = cl((lt - d) / .25));
  a(0); txt('DIE', 540, 450, 170, '#fff', { stroke: 0 }); txt('DURCHSAGE', 540, 630, 170, '#ff2b3c', { stroke: 0 });
  a(.5); txt('WEN RETTET BEN?', 540, 1110, 70, '#ffcf3f', { stroke: 0 });
  a(1.0); txt('A: ANNA', 540, 1210, 62, '#fff', { stroke: 0 });
  a(1.5); txt('B: SICH SELBST', 540, 1290, 62, '#fff', { stroke: 0 });
  ctx.globalAlpha = 1;
}
let tNow = 0;
function frame3d(S, t, lt, dur) {
  for (const a of Object.values(actors)) a.mesh.visible = a.sh.visible = false;
  const hall = t < 34.3, k = sk(t);
  garageObjs.forEach((o) => (o.visible = !hall)); hallObjs.forEach((o) => (o.visible = hall));
  drawSky(k);
  const col = mixc('#1a0a2a', '#7a4a3a', k); sc.background.set(hall ? col : '#2a1620'); sc.fog.color.set(hall ? mixc('#3a1a3a', '#8a5a48', k) : mixc('#2a1620', '#6a4630', k));
  amb.color.set(mixc('#7a4a9a', '#ffd9b0', k)); amb.intensity = lerp(1.3, 1.9, k); sun.color.set(mixc('#9a3a8a', '#ffb050', k)); sun.intensity = lerp(.7, 2.3, k);
  hallGlow.material.opacity = lerp(.25, .6, k); floorGlow.material.opacity = lerp(.2, .55, k); hallLamps.forEach((m, i) => (m.material.opacity = hash(Math.floor(t * 9) + i * 17) > .95 ? .1 : .3));
  const k2 = Math.min(1, k * 1.2); [...garageObjs].forEach((o) => { if (o.material && o.material.blending === T.AdditiveBlending && o.position.z < -4.5 && o.position.x > 2) o.material.opacity = lerp(.25, .65, k2); });
  const c0 = S.cam[0], c1 = S.cam[1], kk = sm(lt / dur), c = c0.map((v, i) => lerp(v, c1[i], kk));
  const shake = (t < .35 ? .03 : 0) + (S.alarm ? .012 : 0) + (lt < .2 ? .012 : 0);
  cam.position.set(c[0] + Math.sin(t * 1.7) * .012 + Math.sin(t * 71) * shake, c[1] + Math.sin(t * 2.3) * .008 + Math.cos(t * 83) * shake, c[2]); cam.lookAt(c[3], c[4], c[5]);
  red.intensity = S.alarm ? (Math.sin(t * 14) > 0 ? 22 : 3) : lerp(2.5, .6, k) + Math.sin(t * 3); blue.intensity = lerp(6, 2, k) + Math.sin(t * 2) * 1.2;
  alarmCar.children.forEach((m) => { if (m.material.type === 'MeshBasicMaterial') m.material.color.setHex(0xffe9b0); });
  if (!hall) { const down = S.gate ? cl((t - 41.6) / 12) : (t > 44.7 ? .3 : 0); shutter.forEach((s, i) => { s.position.y = 3.05 + i * .31 - down * 2.3; s.visible = s.position.y < 2.95; }); shafts.forEach((s, i) => (s.material.opacity = .4 + .12 * Math.sin(t * 1.3 + i * 2))); tubes.forEach((m, i) => (m.material.opacity = hash(Math.floor(t * 9) + i * 31) > .93 ? .15 : .5)); }
  const p = dust.attributes.position.array; for (let i = 0; i < 120; i++) { p[i * 3] = -1.6 + hash(i * 1.3) * 3.2 + Math.sin(t * .4 + i) * .2; p[i * 3 + 1] = (hash(i * 2.9) * 3 + t * .06) % 3; p[i * 3 + 2] = -3 + hash(i * 4.7) * 6; } dust.attributes.position.needsUpdate = true;
  S.fn(t, lt); R.render(sc, cam);
}
window.draw = (t) => {
  tNow = t; let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].t0) i++; const S = SHOTS[i], lt = t - S.t0, dur = (SHOTS[i + 1]?.t0 ?? 63) - S.t0;
  ctx.globalAlpha = 1;
  if (S.end) endCard(t, lt);
  else {
    frame3d(S, t, lt, dur); ctx.drawImage(R.domElement, 0, 0);
    const v = ctx.createRadialGradient(540, 930, 420, 540, 960, 1180); v.addColorStop(0, 'rgba(10,0,10,0)'); v.addColorStop(1, 'rgba(10,0,10,.82)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    if (S.over) S.over(t, lt);
    if (t < 3.4) { const [a, b, l0] = t < 1.7 ? ['DRAUSSEN RUFT', 'ANNA.', 0] : ['ANNA STEHT', 'NEBEN MIR.', 1.7]; const p = 1 + (1 - sm((t - l0) / .14)) * .25; ctx.save(); ctx.translate(540, 360); ctx.scale(p, p); txt(a, 0, 0, 110, '#fff'); txt(b, 0, 142, 126, '#ff3b3b'); ctx.restore(); }
    else { txt(clockOf(t), 40, 250, 72, '#ffcf3f', { align: 'left' }); txt(placeOf(t), 40, 296, 34, '#fff', { align: 'left' }); }
    subs(t);
    if (lt < .07 && t > .1) { ctx.fillStyle = `rgba(255,220,220,${.25 * (1 - lt / .07)})`; ctx.fillRect(0, 0, W, H); }
    if (t > 57.7) { ctx.fillStyle = t > 58.0 ? `rgba(0,0,0,${cl((t - 58.0) / .3)})` : `rgba(255,30,40,${.6 * (1 - (t - 57.7) / .3)})`; ctx.fillRect(0, 0, W, H); }
  }
  if (t > 62.6) { ctx.fillStyle = `rgba(0,0,0,${cl((t - 62.6) / .4)})`; ctx.fillRect(0, 0, W, H); }
};
await document.fonts.load('40px Anton'); window.READY = true;
