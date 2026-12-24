// DIE DURCHSAGE (Einzelfolge aus Teil 5, eigenständig) – Look wie Teil 1-3: 3D-Räume (three.js) + flache 2D-Figuren als Sprites.
import * as T from './assets/three/three.module.js';
const W = 1080, H = 1920, TAU = Math.PI * 2, OL = '#140c14';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, sm = (k) => { k = cl(k); return k * k * (3 - 2 * k); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const VO = { v01: 0.2, v02: 3.8, v03: 7.0, v04: 10.8, v05: 14.5, v06: 18.8, v07: 24.8, v08: 29.3, v09: 32.5, v10: 37.6, v11: 41.6, v12: 44.5, v13: 50.2, v14: 53.0, v15: 56.0, v16: 3.75, v17: 60.65, v18: 63.4 };
const mouth = (v, t) => { const e = globalThis.VOENV[v]; const i = Math.floor((t - VO[v]) * 30); return i >= 0 && i < e.length ? cl(e[i] * 1.5) : 0; };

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
sc.add(new T.AmbientLight(0x8a6a9a, 1.5));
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
let remain = (t) => t < 44.5 ? Math.max(10, 120 - (t - 14.3) * 3.64) : Math.max(0, 10 - (t - 44.5));
const mmss = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');

// ---------- Szenen: Kamera [x,y,z, tx,ty,tz] Start -> Ende ----------
const HEAD = 1.36;
const close = (x, z, dx = 0, d0 = 2.5, d1 = 2.0) => [[x + dx, HEAD, z + d0, x + dx, HEAD - .16, z], [x + dx, HEAD, z + d1, x + dx, HEAD - .1, z]];
const wide = (d0 = 6.2, d1 = 5.0, tx = 0, z = 0) => [[tx, 1.6, z + d0, tx, 1.05, z], [tx, 1.5, z + d1, tx, 1.05, z]];
const BX = -.55, AX = .55;
const duo = (t, lt, ov = {}) => { actor('ben', ben, { mouth: ov.bm || 0, sweat: 1, sweatY: lt * 18, ...ov.ben }, ov.bx ?? BX, ov.bz ?? 0); actor('anna', anna, { arm: 'scratch', veins: .7, sweat: 1, sweatY: lt * 14, yellow: .3, ...ov.anna }, ov.ax ?? AX, ov.az ?? 0); };
const horde = (n, z, t, spread = 5) => { for (let i = 0; i < n; i++) zombie(i, -spread / 2 + (i + .5) * spread / n + (hash(i) - .5) * .3, z + hash(i * 5) * .9, .95 + hash(i * 3) * .1); };
const annaC = (v, yf, ex = {}) => ({ cam: close(AX, 0, -.02), fn: (t, lt) => { actor('anna', anna, { mouth: mouth(v, t), yellow: cl(yf(lt)), sweat: 1, sweatY: lt * 20, wide: 1, tilt: -.04, ...ex, ...(ex.cry ? { tear: lt * .7 } : {}) }, AX, 0); } });
const benC = (v, ex = {}) => ({ cam: close(BX, 0, .02), fn: (t, lt) => { actor('ben', ben, { mouth: mouth(v, t), sweat: 1, sweatY: lt * 20, ...ex }, BX + Math.sin(lt * 23) * .006, 0); } });
const SHOTS = [
  { t0: 0, loc: 1, cam: [[.2, 1.34, 3.2, .2, 1.1, 0], [.3, 1.34, 2.6, .3, 1.18, 0]], fn: (t, lt) => duo(t, lt, { bx: -.3, ax: .62, bm: mouth('v01', t), anna: { arm: 'scratch', veins: 1, yellow: .7, wide: 1 } }) },
  { t0: 1.7, ...benC('v01') },
  { t0: 3.7, ...annaC('v02', (lt) => .3 + .4 * Math.max(0, Math.sin(lt * 5)), { cry: 1 }) },
  { t0: 6.9, cam: wide(7.5, 4.8, 0, -2), fn: (t, lt) => { horde(5, -3.4, t, 4); zombie(9, .1, -1.6, 1.15); }, over: (t, lt) => { ctx.lineWidth = 9; for (let i = 0; i < 3; i++) { const p = (t * 1.6 + i / 3) % 1; ctx.strokeStyle = `rgba(255,210,70,${(1 - p) * .8})`; ctx.beginPath(); ctx.arc(540, 700, 70 + p * 330, -2.5, -.64); ctx.stroke(); } } },
  { t0: 10.7, ...benC('v04') },
  { t0: 14.4, cam: wide(4.8, 4.3), fn: (t, lt) => duo(t, lt), over: (t, lt) => phone('#a50c12', lt, () => { txt('06:58', -200, -470, 38, '#fff', { align: 'left', stroke: 0 }); txt('LTE 19 %', 222, -470, 38, '#fff', { align: 'right', stroke: 0 }); txt('LETZTER AUFRUF', 0, -270, 64, '#fff', { stroke: 0 }); txt('TORE SCHLIESSEN IN', 0, -180, 50, '#fff', { stroke: 0 }); txt(mmss(remain(t)), 0, 40, 210, '#ffd21f', { stroke: 0 }); txt('SAMMELPUNKT:', 0, 190, 52, '#fff', { stroke: 0 }); txt('TIEFGARAGE', 0, 262, 60, '#fff', { stroke: 0 }); }) },
  { t0: 18.7, cam: wide(4.6, 3.7), fn: (t, lt) => duo(t, lt, { bm: mouth('v06', t) }) },
  { t0: 21.6, cam: [[AX + .4, 1.34, 1.9, AX + .4, 1.24, 0], [AX + .42, 1.36, 1.35, AX + .42, 1.32, 0]], fn: (t, lt) => actor('anna', anna, { arm: 'scratch', veins: cl(.3 + lt / 2), yellow: .2 }, AX, 0) },
  { t0: 24.7, ...annaC('v07', (lt) => (Math.sin(lt * 7) > .2 ? .95 : .1) * cl(.4 + lt / 3)) },
  { t0: 29.2, cam: wide(4.6, 3.8), fn: (t, lt) => { duo(t, lt, { bm: mouth('v08', t) * .6 }); horde(5, -3.6, t, 5); } },
  { t0: 32.4, cam: [[-1.2, 1.9, 4.6, -1.3, 1.0, -2], [-1.5, 1.7, 3.6, -1.6, 1.0, -2.4]], alarm: 1, fn: (t, lt) => { duo(t, lt, { bx: -1.1, ax: -.1, az: .1, bm: mouth('v09', t), anna: { arm: 'down', yellow: .6, wide: 1 } }); }, over: () => { if (Math.floor(tNow * 6) % 2) txt('TUUUT!', 540, 560, 150, '#ffd21f'); } },
  { t0: 34.7, cam: wide(6.4, 5.2, 0, -1), alarm: 1, fn: (t, lt) => { const p = sm(lt / 2.6); for (let i = 0; i < 9; i++) zombie(i, -2.2 + (i % 5) * 1.1 + (i > 4 ? .5 : 0), lerp(-4.4, -.6, p) - (i > 4 ? 1 : 0)); } },
  { t0: 37.5, ...annaC('v10', (lt) => .35 + .2 * Math.sin(lt * 6), { cry: 1, arm: 'reach', tilt: .05 }) },
  { t0: 41.5, cam: [[AX, 1.0, 2.7, AX, .9, 0], [AX, .95, 2.1, AX, .86, 0]], fn: (t, lt) => { actor('anna', anna, { arm: 'tied', yellow: .3, mouth: 0 }, AX, 0); actor('ben', ben, { mouth: mouth('v11', t) }, AX - .85, -.25); } },
  { t0: 44.4, cam: [[1.6, 1.5, 2.6, 2.4, 1.4, -4.9], [2.0, 1.4, 1.2, 2.5, 1.4, -4.9]], gate: 1, fn: (t, lt) => { for (let i = 0; i < 4; i++) zombie(i, -.6 + i * .5, -1.8 - (i % 2) * .7); }, over: (t) => { txt(mmss(remain(t)), 540, 520, 190, '#ff3b45'); } },
  { t0: 46.5, cam: [[.4, 1.7, 5.6, 1.2, 1.0, -2], [1.6, 1.5, 3.4, 2.3, 1.0, -3]], gate: 1, alarm: 1, fn: (t, lt) => { const p = sm(lt / 3.4), hop = (k) => Math.abs(Math.sin(lt * 10 + k)) * .09; const x = lerp(-.2, 1.7, p), z = lerp(1.4, -2.6, p); actor('ben', ben, { speed: 1.6, t: lt, mouth: .3 }, x - .4, z, { y: hop(0) }); actor('anna', anna, { arm: 'down', yellow: .5, sweat: 1 }, x + .4, z - .2, { y: hop(1.5) }); for (let i = 0; i < 4; i++) zombie(i, x - 2.4 + i * .5, z + .4 + (i % 2) * .5 - .9); } },
  { t0: 50.0, cam: close(1.9, -2.2, .02, 3.0, 2.5), gate: 1, fn: (t, lt) => actor('sol', soldier, { mouth: mouth('v13', t) }, 1.9, -2.2) },
  { t0: 52.9, ...benC('v14') },
  { t0: 55.9, ...annaC('v15', (lt) => .1 + .9 * cl(lt / 2), { arm: 'down' }) },
  { t0: 58.5, cam: wide(6, 5.4), alarm: 1, fn: (t, lt) => duo(t, lt), over: (t, lt) => phone('#2a0408', lt, () => { txt('SCANNER', 0, -420, 56, '#fff', { stroke: 0 }); txt('POSITIV', 0, -130, 160, Math.sin(lt * 20) > 0 ? '#ff2b3c' : '#ff7a82', { stroke: 0 }); txt('INFIZIERT', 0, -20, 90, '#ff2b3c', { stroke: 0 }); ctx.fillStyle = '#ff4a5a'; for (let i = 0; i < 13; i++) { const h = 30 + Math.abs(Math.sin(i * 1.7 + lt * 8)) * 110; ctx.fillRect(-208 + i * 33, 190 - h, 20, h); } txt('07:00', 0, 330, 80, '#ffd21f', { stroke: 0 }); }) },
  { t0: 62.0, end: 1 },
];
let tN = 0;
const INS = [
  { cam: wide(4.9, 4.1), fn: (t, lt) => { duo(tN, lt, { bm: mouth('v16', tN) }); horde(5, -3.9, tN, 5); } },
  { cam: close(1.9, -2.2, .02, 3.0, 2.5), gate: 1, alarm: 1, fn: (t, lt) => actor('sol', soldier, { mouth: mouth('v17', tN) }, 1.9, -2.2) },
  { cam: close(BX, 0, .02, 2.5, 1.9), gate: 1, alarm: 1, fn: (t, lt) => actor('ben', ben, { mouth: mouth('v18', tN), sweat: 1, sweatY: lt * 20, expr: 'scared' }, BX + Math.sin(lt * 23) * .006, 0) },
];
const INSDUR = [2.7, 2.8, 3.2];
const SUBS2 = [[3.8, 6.4, 'DIE DINGER DRAUSSEN KÖNNEN STIMMEN NACHMACHEN.', 'STIMMEN'], [60.7, 63.2, 'POSITIV. DER TRUCK FÄHRT OHNE EUCH.', 'OHNE EUCH'], [63.5, 66.4, 'ICH HABE GELOGEN. JETZT HILFT UNS KEINER.', 'GELOGEN']];
const SUBS = [[.3, 1.7, 'ANNA! BLEIB BEI MIR!', 'BLEIB'], [1.8, 3.6, 'ICH LASSE DICH NICHT LOS!', 'LOS'], [3.9, 6.8, 'LASS LOS, BEN… SIE RUFEN MICH.', 'RUFEN'], [7.1, 10.6, 'ANNA… KOMM ZU MIR… HIER LANG…', '*'], [10.9, 12.5, 'DAS IST MEINE STIMME.', 'STIMME'], [12.5, 14.3, 'ABER ICH HABE NICHTS GESAGT.', 'NICHTS'], [14.6, 15.9, 'ACHTUNG.', 'ACHTUNG'], [15.9, 18.6, 'LETZTER AUFRUF. TORE SCHLIESSEN IN ZWEI MINUTEN.', 'ZWEI MINUTEN'], [18.9, 21.6, 'LASSE ICH SIE HIER, STIRBT SIE.', 'STIRBT'], [21.6, 24.6, 'NEHME ICH SIE MIT… STIRBT VIELLEICHT JEDER.', 'JEDER'], [24.9, 27, 'BEN… ICH BIN NOCH DA.', 'DA'], [27, 29.1, 'ABER NICHT MEHR LANGE.', 'LANGE'], [32.6, 34.6, 'NEIN! NICHT DAS AUTO!', 'AUTO'], [37.7, 39.5, 'BINDE MIR DIE HÄNDE.', 'HÄNDE'], [39.5, 41.4, 'SCHNELL. BEVOR SIE ÜBERNIMMT.', 'ÜBERNIMMT'], [41.7, 44.2, 'WIR SCHAFFEN DAS. BEIDE.', 'BEIDE'], [44.6, 46.5, 'TOR SCHLIESST IN ZEHN SEKUNDEN.', 'ZEHN SEKUNDEN'], [50.3, 52.8, 'HALT! WER VON EUCH IST GEBISSEN?', 'GEBISSEN'], [53.1, 55.8, 'NIEMAND. WIR SIND GESUND.', 'GESUND'], [56.1, 58.4, 'BEN… ER HAT ES GESEHEN.', 'GESEHEN']];
function subs(t, arr = SUBS) {
  const s = arr.find((x) => t >= x[0] && t < x[1]); if (!s) return; ctx.font = '78px Anton'; const lines = []; let cur = '';
  for (const w of s[2].split(' ')) { const n = cur ? cur + ' ' + w : w; if (ctx.measureText(n).width > 860 && cur) { lines.push(cur); cur = w; } else cur = n; } lines.push(cur);
  const key = s[3].split(' '), pop = 1 + (1 - sm((t - s[0]) / .12)) * .12;
  ctx.save(); ctx.translate(540, 1420 - (lines.length - 1) * 48); ctx.scale(pop, pop);
  lines.forEach((l, i) => { ctx.font = '78px Anton'; let x = -ctx.measureText(l).width / 2; for (const w of l.split(' ')) { const col = s[3] === '*' || key.includes(w.replace(/[.,!?…]/g, '')) ? '#ffcf3f' : '#fff'; txt(w, x, i * 94, 78, col, { align: 'left' }); ctx.font = '78px Anton'; x += ctx.measureText(w + ' ').width; } });
  ctx.restore();
}
function endCard(t, lt) {
  const g = ctx.createRadialGradient(540, 700, 50, 540, 900, 1100); g.addColorStop(0, '#2a080e'); g.addColorStop(1, '#0a0406'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const a = (d) => (ctx.globalAlpha = cl((lt - d) / .25));
  a(0); txt('DIE', 540, 450, 170, '#fff', { stroke: 0 }); txt('DURCHSAGE', 540, 630, 170, '#ff2b3c', { stroke: 0 });
  a(.45); txt('HÄTTE BEN SIE LOSLASSEN SOLLEN?', 540, 1110, 62, '#ffcf3f', { stroke: 0 });
  a(.95); txt('A: FESTHALTEN', 540, 1210, 60, '#fff', { stroke: 0 });
  a(1.4); txt('B: LOSLASSEN', 540, 1290, 60, '#fff', { stroke: 0 });
  ctx.globalAlpha = 1;
}
let tNow = 0;
function frame3d(S, t, lt, dur) {
  for (const a of Object.values(actors)) a.mesh.visible = a.sh.visible = false;
  const k = sm(lt / dur), [c0, c1] = S.cam, c = c0.map((v, i) => lerp(v, c1[i], k));
  const shake = (t < .35 ? .03 : 0) + (S.alarm ? .012 : 0) + (lt < .2 ? .012 : 0);
  cam.position.set(c[0] + Math.sin(t * 1.7) * .012 + Math.sin(t * 71) * shake, c[1] + Math.sin(t * 2.3) * .008 + Math.cos(t * 83) * shake, c[2]); cam.lookAt(c[3], c[4], c[5]);
  red.intensity = S.alarm ? (Math.sin(t * 14) > 0 ? 22 : 3) : 1.5 + Math.sin(t * 3); blue.intensity = 6 + Math.sin(t * 2) * 1.5;
  alarmCar.children.forEach((m) => { if (m.material.type === 'MeshBasicMaterial') m.material.color.setHex(S.alarm && Math.sin(t * 16) > 0 ? 0xff5030 : 0xffe9b0); });
  const down = S.gate ? cl((t - 44.5) / 11) : 0; shutter.forEach((s, i) => { s.position.y = 3.05 + i * .31 - down * 2.3; s.visible = s.position.y < 2.95; });
  shafts.forEach((s, i) => (s.material.opacity = .4 + .12 * Math.sin(t * 1.3 + i * 2)));
  tubes.forEach((m, i) => (m.material.opacity = hash(Math.floor(t * 9) + i * 31) > .93 ? .15 : .5));
  const p = dust.attributes.position.array; for (let i = 0; i < 120; i++) { p[i * 3] = -3 + hash(i * 1.3) * 6 + Math.sin(t * .4 + i) * .2; p[i * 3 + 1] = (hash(i * 2.9) * 3 + t * .06) % 3; p[i * 3 + 2] = -2 + hash(i * 4.7) * 4; } dust.attributes.position.needsUpdate = true;
  S.fn(t, lt); R.render(sc, cam);
}
const TOTAL = 69.8;
function mapT(t) { if (t < 3.7) return { u: t }; if (t < 6.4) return { ins: 0, lt: t - 3.7 }; if (t < 31.9) return { u: t - 2.7 }; if (t < 60.5) return { u: t + .5 }; if (t < 63.3) return { ins: 1, lt: t - 60.5 }; if (t < 66.5) return { ins: 2, lt: t - 63.3 }; return { end: 1, lt: t - 66.5 }; }
window.draw = (t) => {
  tN = t; const m = mapT(t); ctx.globalAlpha = 1;
  if (m.end) endCard(t, m.lt);
  else {
    let S, lt, dur, u, tt;
    if (m.ins != null) { S = INS[m.ins]; lt = m.lt; dur = INSDUR[m.ins]; u = m.ins ? 61 : t; tt = u; }
    else { u = m.u; tNow = u; let i = 0; while (i + 1 < SHOTS.length && u >= SHOTS[i + 1].t0) i++; S = SHOTS[i]; lt = u - S.t0; dur = (SHOTS[i + 1]?.t0 ?? 68.2) - S.t0; tt = u; }
    frame3d(S, tt, lt, dur); ctx.drawImage(R.domElement, 0, 0);
    const v = ctx.createRadialGradient(540, 930, 420, 540, 960, 1180); v.addColorStop(0, 'rgba(10,0,10,0)'); v.addColorStop(1, 'rgba(10,0,10,.82)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    if (S.over) S.over(u, lt);
    if (u < 3.6 && m.ins == null) { const [a, b, l0] = u < 1.7 ? ['SIE IST', 'INFIZIERT.', 0] : ['WIE LANGE', 'NOCH ANNA?', 1.7]; const p = 1 + (1 - sm((u - l0) / .14)) * .25; ctx.save(); ctx.translate(540, 360); ctx.scale(p, p); txt(a, 0, 0, 126, '#fff'); txt(b, 0, 142, 126, '#ff3b3b'); ctx.restore(); }
    else { const late = u > 50; txt(late ? '07:00' : u > 34 ? '06:59' : '06:58', 40, 250, 72, '#ffcf3f', { align: 'left' }); txt('TIEFGARAGE', 40, 296, 34, '#fff', { align: 'left' }); }
    if (m.ins != null) subs(t, SUBS2); else subs(u);
    if (lt < .07 && t > .1) { ctx.fillStyle = `rgba(255,220,220,${.25 * (1 - lt / .07)})`; ctx.fillRect(0, 0, W, H); }
  }
  if (t > TOTAL - .4) { ctx.fillStyle = `rgba(0,0,0,${cl((t - (TOTAL - .4)) / .4)})`; ctx.fillRect(0, 0, W, H); }
};
await document.fonts.load('40px Anton'); window.READY = true;
