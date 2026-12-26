// DIE DURCHSAGE (eigenständige Einzelfolge) – Look wie das Vorbild: 3D-Raum (three.js) + flache 2D-Figuren als Sprites mit dicken Konturen.
import * as T from './assets/three/three.module.js';
const W = 1080, H = 1920, TAU = Math.PI * 2, OL = '#140c14';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, sm = (k) => { k = cl(k); return k * k * (3 - 2 * k); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const VO = { v01: 0.45, v02: 3.95, v03: 7.0, v04: 8.95, v05: 10.8, v06: 14.0, v07: 16.55, v08: 20.3, v09: 23.25, v10: 25.9, v11: 33.55, v12: 38.4, v13: 39.5, v14: 43.9, v15: 46.6 };
globalThis.VOT = VO;
const mouth = (v, t) => { const e = v && globalThis.VOENV[v]; if (!e) return 0; const i = Math.floor((t - VO[v]) * 30); return i >= 0 && i < e.length ? cl(e[i] * 1.5) : 0; };
const DUR = 55.3, END = 49.6;

const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H, false); R.outputColorSpace = T.SRGBColorSpace;
const sc = new T.Scene(); sc.background = new T.Color(0x120a14); sc.fog = new T.Fog(0x2a1620, 10, 34);
const cam = new T.PerspectiveCamera(40, W / H, 0.05, 80);
const tex = (w, h, fn, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#000' : '#fff'; g.globalAlpha = a * hash(i * 3.1); g.fillRect(hash(i * 1.7) * w, hash(i * 9.3) * h, 3, 3); } g.globalAlpha = 1; };
const mat = (o) => new T.MeshLambertMaterial(o), basic = (o) => new T.MeshBasicMaterial(o);
const add = (m, x, y, z) => { m.position.set(x, y, z); sc.add(m); return m; };
const box = (w, h, d, m) => new T.Mesh(new T.BoxGeometry(w, h, d), m), plane = (w, h, m) => new T.Mesh(new T.PlaneGeometry(w, h), m);
const glowT = tex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 1, 64, 64, 64); r.addColorStop(0, '#fff'); r.addColorStop(.3, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const glow = (col, w, h, op) => plane(w, h, basic({ map: glowT, color: col, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false }));

// ---------- 3D: Wohnung 4B (rot beleuchtet, Nacht-Blau vom Fenster) ----------
sc.background = new T.Color(0x0e0610); sc.fog = new T.Fog(0x1a0810, 9, 26);
const wallT = tex(512, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a0f24'); gr.addColorStop(.6, '#3a1224'); gr.addColorStop(1, '#2a0c16'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(255,255,255,.035)'; g.fillRect(x, 0, 30, h); } g.fillStyle = 'rgba(10,0,6,.5)'; g.fillRect(0, h * .8, w, h * .2); g.fillStyle = '#5a2a30'; g.fillRect(0, h * .79, w, 7); speck(g, w, h, 1400, .12); }, [2, 1]);
const flT = tex(512, 512, (g, w, h) => { g.fillStyle = '#2c1218'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(x, 0, 4, h); } speck(g, w, h, 2200, .16); }, [4, 6]);
const back = add(plane(9, 3.4, mat({ map: wallT })), 0, 1.7, -3.8);
const fl = add(plane(9, 14, mat({ map: flT })), 0, 0, 3); fl.rotation.x = -Math.PI / 2;
const ce = add(plane(9, 14, mat({ color: 0x1c0a14 })), 0, 3.4, 3); ce.rotation.x = Math.PI / 2;
for (const s of [-1, 1]) { const w = add(plane(14, 3.4, mat({ map: wallT })), s * 4.5, 1.7, 3); w.rotation.y = -s * Math.PI / 2; }
// Tür 4B
const doorX = 0.95, doorZ = -3.74;
add(box(1.4, 2.5, .14, mat({ color: 0x14060a })), doorX, 1.25, doorZ);
const doorMat = mat({ color: 0x9c1218, emissive: new T.Color(0x4a0508) });
const doorG = new T.Group(); doorG.add(box(1.1, 2.3, .1, doorMat)); for (const y of [.55, -.55]) { const p = box(.82, .8 + (y > 0 ? .1 : -.1), .03, mat({ color: 0x7a0c12, emissive: new T.Color(0x300305) })); p.position.set(0, y, .06); doorG.add(p); }
const knob = new T.Mesh(new T.TorusGeometry(.055, .014, 8, 20), basic({ color: 0xd9a87a })); knob.position.set(-.38, -.05, .08); doorG.add(knob);
const plateT = tex(128, 80, (g, w, h) => { g.fillStyle = '#d7a8d0'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a1030'; g.font = '56px Anton'; g.textAlign = 'center'; g.fillText('4B', 64, 58); });
const plate = plane(.2, .125, basic({ map: plateT })); plate.position.set(0, .88, .08); doorG.add(plate);
doorG.position.set(doorX, 1.15, doorZ + .1); sc.add(doorG);
const slit = add(glow(0xff2a2a, 1.8, .5, .75), doorX, .08, doorZ + .3); const slitFloor = add(glow(0xff2020, 2.4, 3.5, .45), doorX, .02, doorZ + 1.6); slitFloor.rotation.x = -Math.PI / 2;
const doorGlow = add(glow(0xff2a30, 3.4, 3.6, .35), doorX, 1.4, doorZ + .6);
// Fenster mit Nachthimmel + Vorhänge
const skyT = tex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#07082a'); gr.addColorStop(.7, '#1c1a5a'); gr.addColorStop(1, '#4a2a6a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${.3 + .6 * hash(i * 3.3)})`; g.fillRect(hash(i * 1.1) * w, hash(i * 7.7) * h * .75, 2, 2); } g.fillStyle = '#0b0618'; for (let i = 0; i < 9; i++) { const bh = 40 + hash(i * 5) * 90; g.fillRect(i * 30 - 6, h - bh, 28, bh); for (let k = 0; k < 6; k++) if (hash(i * 9 + k) > .6) { g.fillStyle = '#ffcf7a'; g.fillRect(i * 30 + 2 + (k % 2) * 10, h - bh + 8 + k * 11, 5, 6); g.fillStyle = '#0b0618'; } } });
const winX = -2.0;
add(plane(1.5, 1.7, basic({ map: skyT, fog: false })), winX, 1.75, -3.76);
for (const [x, y, w, h] of [[winX, 2.62, 1.7, .12], [winX, .9, 1.7, .12], [winX - .8, 1.76, .12, 1.8], [winX + .8, 1.76, .12, 1.8], [winX, 1.76, .06, 1.7]]) add(box(w, h, .1, mat({ color: 0x1a0a16 })), x, y, -3.72);
for (const s of [-1, 1]) add(box(.5, 2.4, .12, mat({ color: 0x4a1a6a, emissive: new T.Color(0x1a0830) })), winX + s * 1.08, 1.5, -3.64);
add(glow(0x6a7aff, 3.2, 3.4, .35), winX, 1.7, -3.4);
// Möbel
const sofaM = mat({ color: 0x7a1822, emissive: new T.Color(0x240608) });
const sofa = new T.Group(); sofa.add(box(2.2, .5, .95, sofaM)); const sb = box(2.2, .75, .22, sofaM); sb.position.set(0, .4, -.42); sofa.add(sb); for (const s of [-1, 1]) { const a = box(.22, .6, .95, sofaM); a.position.set(s * 1.1, .15, 0); sofa.add(a); } sofa.position.set(-.9, .25, -3.15); sc.add(sofa);
add(box(.7, .5, .6, mat({ color: 0x1c3a8a, emissive: new T.Color(0x0a1a40) })), -2.55, .25, -2.9);
add(box(1.0, .4, .55, mat({ color: 0x2a1418 })), -.3, .2, -1.6);
const lampB = add(box(.08, 1.3, .08, mat({ color: 0x1a0a10 })), 2.55, .65, -3.2); const lampS = add(new T.Mesh(new T.CylinderGeometry(.2, .3, .3, 14, 1, true), basic({ color: 0xffb060, side: T.DoubleSide })), 2.55, 1.4, -3.2); const lampG = add(glow(0xffa050, 2.4, 2.4, .5), 2.55, 1.4, -3.0);
const amb = new T.AmbientLight(0x7a5ec8, 1.4); sc.add(amb);
const red = new T.PointLight(0xff2a30, 8, 12, 1.2); red.position.set(doorX - .3, 2.4, -2.4); sc.add(red);
const blueL = new T.PointLight(0x5a6aff, 6, 11, 1.2); blueL.position.set(-2.2, 2.2, -2.0); sc.add(blueL);
const dust = (() => { const g = new T.BufferGeometry(), p = new Float32Array(300); g.setAttribute('position', new T.BufferAttribute(p, 3)); sc.add(new T.Points(g, new T.PointsMaterial({ color: 0xffb0a0, size: .02, transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending }))); return g; })();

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
const actors = {};
function actor(id, fn, o, x, z, { s = 1, flip = 1, ry = 0, y = 0 } = {}) {
  let a = actors[id];
  if (!a) { const c = document.createElement('canvas'); c.width = 1040; c.height = 1520; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.minFilter = T.LinearFilter; t.generateMipmaps = false;
    const g = new T.PlaneGeometry(520 / 299, 760 / 299); g.translate(0, 344 / 299, 0);
    const mesh = new T.Mesh(g, mat({ map: t, transparent: true, alphaTest: .04, emissive: new T.Color(0x6a5a7c), emissiveMap: t, side: T.DoubleSide }));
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


// ---------- Türspion (2D-Zombie im Fischauge) ----------
const peepC = document.createElement('canvas'); peepC.width = 1040; peepC.height = 1520;
const KN = [0.05, 0.55, 1.05, 12.1, 12.7, 13.25, 36.85, 37.4, 37.95]; // Klopfen
const knockK = (t) => { let k = 0; for (const x of KN) if (t >= x && t < x + .22) k = Math.max(k, 1 - (t - x) / .22); return k; };
function peep(t, lt, P) {
  ctx.fillStyle = '#050206'; ctx.fillRect(0, 0, W, H);
  const kk = knockK(t), z = lerp(P.z[0], P.z[1], sm(lt / P.d)), sx = Math.sin(t * 61) * 5 * (kk + .15), sy = Math.cos(t * 53) * 5 * (kk + .15);
  const cx = 540 + sx, cy = 880 + sy, Rr = 450;
  const g = peepC.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1040, 1520); g.setTransform(2, 0, 0, 2, 520, 1448);
  ben(g, { kind: 'zom', seed: P.seed || 10, wear: .55, wounds: 1, t: .3, expr: 'shout', mouth: .8 });
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, Rr, 0, TAU); ctx.clip();
  const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, Rr); bg.addColorStop(0, '#5a2a18'); bg.addColorStop(1, '#1a0806'); ctx.fillStyle = bg; ctx.fillRect(cx - Rr, cy - Rr, 2 * Rr, 2 * Rr);
  ctx.strokeStyle = 'rgba(255,170,90,.18)'; ctx.lineWidth = 6; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(cx + i * 30, cy - 20); ctx.lineTo(cx + i * 190, cy + Rr); ctx.stroke(); }
  const hc = [520, 624], half = 300 / z; const dw = 2 * Rr * 1.0;
  ctx.drawImage(peepC, hc[0] - half, hc[1] - half * 1.0 - P.dy * half, 2 * half, 2 * half, cx - dw / 2, cy - dw / 2 + 20, dw, dw);
  // Blut-Tränen + leuchtende Augen
  const k = dw / (2 * half), ex = [cx - 0.5 * k * 70 * 1.0, cx + 0.5 * k * 70 * 1.0];
  ctx.restore();
  // Rand: Linse
  ctx.save(); ctx.lineWidth = 44; ctx.strokeStyle = '#4a2a1c'; ctx.beginPath(); ctx.arc(cx, cy, Rr + 22, 0, TAU); ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = OL; ctx.beginPath(); ctx.arc(cx, cy, Rr + 45, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, Rr, 0, TAU); ctx.stroke();
  const gl = ctx.createRadialGradient(cx - 140, cy - 200, 10, cx - 140, cy - 200, 260); gl.addColorStop(0, 'rgba(255,255,255,.18)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); ctx.beginPath(); ctx.arc(cx, cy, Rr, 0, TAU); ctx.clip(); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
  const rv = ctx.createRadialGradient(cx, cy, Rr * .5, cx, cy, Rr); rv.addColorStop(0, 'rgba(20,0,0,0)'); rv.addColorStop(1, 'rgba(20,0,0,.75)'); ctx.fillStyle = rv; ctx.fillRect(0, 0, W, H);
  if (P.glow) { const a = P.glow * (.6 + .4 * Math.sin(t * 9)); for (const x of [cx - 52 * (z * .9), cx + 52 * (z * .9)]) { const eg = ctx.createRadialGradient(x, cy + 6 - P.dy * 0, 4, x, cy + 6, 60); eg.addColorStop(0, `rgba(255,220,60,${a})`); eg.addColorStop(1, 'rgba(255,180,30,0)'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = eg; ctx.fillRect(x - 60, cy - 60, 120, 140); ctx.globalCompositeOperation = 'source-over'; } }
  ctx.restore();
}

// ---------- Overlays ----------
const SCR = (t, s) => { const e = Math.min(1, t / 1); return e; };
function bokeh(t) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 16; i++) { const x = (hash(i * 3.7) * 1.2 - .1) * W + Math.sin(t * .3 + i) * 40, y = (hash(i * 9.1) * 1.1 - .05) * H - ((t * (8 + i)) % 60), r = 30 + hash(i * 5.3) * 70, col = i % 3 === 0 ? '255,60,70' : i % 3 === 1 ? '120,110,255' : '200,80,200'; const gr = ctx.createRadialGradient(x, y, r * .2, x, y, r); gr.addColorStop(0, `rgba(${col},.10)`); gr.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gr; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
  ctx.restore();
}
function beams(t) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const x = 140 + i * 360 + Math.sin(t * .5 + i * 2) * 50; const gr = ctx.createLinearGradient(x, 0, x + 260, 900); gr.addColorStop(0, 'rgba(150,110,255,.12)'); gr.addColorStop(1, 'rgba(150,110,255,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 120, 0); ctx.lineTo(x + 420, 1000); ctx.lineTo(x + 150, 1000); ctx.fill(); } ctx.restore(); }
const phoneScreen1 = (lt) => () => { txt('06:30', -210, -470, 36, '#fff', { align: 'left', stroke: 0 }); txt('LTE 24 %', 230, -470, 36, '#fff', { align: 'right', stroke: 0 }); txt('ZWEITE EVAKUIERUNG', 0, -330, 56, '#fff', { stroke: 0 }); txt('07:00', 0, -120, 230, '#ffd21f', { stroke: 0 }); txt('SAMMELPUNKT:', 0, 30, 44, '#fff', { stroke: 0 }); txt('TIEFGARAGE', 0, 110, 70, '#fff', { stroke: 0 }); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-210, 200, 420, 160, 18); ctx.fill(); txt('INFIZIERTE:', 0, 262, 40, '#b81826', { stroke: 0 }); txt('KEIN ZUTRITT', 0, 332, 62, '#b81826', { stroke: 0 }); };
const phoneScreen2 = (lt) => () => { txt('06:31', -210, -470, 34, '#fff', { align: 'left', stroke: 0 }); txt('LTE 22 %', 230, -470, 34, '#fff', { align: 'right', stroke: 0 }); txt('06:31', 0, -250, 220, '#fff', { stroke: 0 }); txt('MITTWOCH, 16. DEZEMBER', 0, -140, 34, '#bbb', { stroke: 0 }); txt('AKKU 22 %', 0, 60, 90, '#fff', { stroke: 0 }); ctx.fillStyle = '#333'; ctx.beginPath(); ctx.roundRect(-190, 120, 380, 34, 17); ctx.fill(); ctx.fillStyle = '#ffa31a'; ctx.beginPath(); ctx.roundRect(-190, 120, 84, 34, 17); ctx.fill(); };

// ---------- Szenen ----------
const HEAD = 1.36;
const close = (x, z, dx = 0, d0 = 2.5, d1 = 2.0) => [[x + dx, HEAD, z + d0, x + dx, HEAD - .16, z], [x + dx, HEAD, z + d1, x + dx, HEAD - .1, z]];
const wide = (d0 = 6.2, d1 = 5.0, tx = 0, z = 0) => [[tx, 1.6, z + d0, tx, 1.05, z], [tx, 1.5, z + d1, tx, 1.05, z]];
const BX = -.55, AX = .55;
const ysec = (lt, a, b) => cl((lt - a) / (b - a));
const duo = (t, lt, ov = {}) => { actor('ben', ben, { mouth: ov.bm || 0, sweat: 1, sweatY: lt * 18, ...ov.ben }, ov.bx ?? BX, ov.bz ?? 0); actor('anna', anna, { arm: 'scratch', veins: .35, sweat: 1, sweatY: lt * 14, yellow: 0, ...ov.anna }, ov.ax ?? AX, ov.az ?? 0); };
const yellowK = (t) => cl((t - 40.0) / 5.5) * .35 + (t > 44.8 ? .65 : 0); // Annas Augen: erst Andeutung, dann bei "Oder?" gelb
const annaC = (v, ex = {}, cx = -.02) => ({ cam: close(AX, 0, cx), fn: (t, lt) => { actor('anna', anna, { arm: 'scratch', veins: veinsOf(t), mouth: mouth(v, t), yellow: yellowK(t), sweat: 1, sweatY: lt * 20, wide: 1, tilt: -.04, ...ex }, AX, 0); } });
const benC = (v, ex = {}, d0 = 2.5, d1 = 2.0) => ({ cam: close(BX, 0, .02, d0, d1), fn: (t, lt) => { actor('ben', ben, { mouth: mouth(v, t), sweat: 1, sweatY: lt * 20, ...ex }, BX + Math.sin(lt * 23) * .004, 0); } });
const veinsOf = (t) => cl(.25 + (t - 20) / 30);
const armShot = (a, b) => ({ cam: [[AX + .42, 1.34, 1.9, AX + .42, 1.28, 0], [AX + .44, 1.36, 1.3, AX + .44, 1.34, 0]], fn: (t, lt) => actor('anna', anna, { arm: 'scratch', veins: veinsOf(t) + (t > 41 ? .3 : 0), yellow: 0 }, AX, 0) });
const SHOTS = [
  { t0: 0, peep: { z: [1.0, 1.25], d: 1.9, dy: .05, glow: .5, seed: 10 }, knockText: 1 },
  { t0: 1.9, peep: { z: [1.35, 1.75], d: 2.0, dy: .12, glow: 1, seed: 10 } },
  { t0: 3.95, ...benC('v02', { expr: 'scared' }, 2.6, 1.9) },
  { t0: 5.4, cam: wide(6.2, 4.8, .1, -.5), fn: (t, lt) => duo(t, lt, { bx: BX - .1, ax: AX, anna: { arm: 'down' } }) },
  { t0: 7.0, ...benC('v03', { expr: 'scared' }, 2.2, 1.7) },
  { t0: 8.95, ...annaC('v04', { arm: 'down', tilt: .05 }) },
  { t0: 10.8, ...benC('v05', {}, 2.0, 1.6) },
  { t0: 12.0, door: 1, cam: [[doorX - .1, 1.4, 1.4, doorX, 1.2, doorZ], [doorX, 1.35, .5, doorX, 1.2, doorZ]], fn: () => {} },
  { t0: 13.25, peep: { z: [1.5, 2.0], d: .8, dy: .1, glow: 1, seed: 17 } },
  { t0: 14.0, ...benC('v06', { expr: 'grit' }, 2.5, 1.9) },
  { t0: 16.4, ...annaC('v07', { wide: 1 }) },
  { t0: 18.4, ...armShot() },
  { t0: 20.3, ...benC('v08', { expr: 'grit' }, 2.4, 1.8) },
  { t0: 22.0, cam: wide(5.4, 4.4, .0, 0), fn: (t, lt) => duo(t, lt, { bx: BX, ax: AX, anna: { arm: 'down', wide: 1 } }) },
  { t0: 23.25, ...annaC('v09', { arm: 'down', wide: 1, tilt: .04 }) },
  { t0: 25.0, cam: [[.3, 1.4, 3.6, .1, 1.2, 0], [.1, 1.4, 3.2, .1, 1.2, 0]], fn: (t, lt) => duo(t, lt, { bx: BX, ax: AX, anna: { arm: 'down' } }) },
  { t0: 25.9, phoneS: 1, cam: wide(5.0, 4.4, .1, 0), fn: (t, lt) => duo(t, lt, { bx: -.7, ax: .7, anna: { arm: 'down', wide: 1 } }) },
  { t0: 28.4, cam: wide(4.6, 3.6, .0, 0), fn: (t, lt) => duo(t, lt, { bx: BX, ax: AX, anna: { arm: 'down', wide: 1 } }), ring: 1 },
  { t0: 30.4, ...annaC(null, { arm: 'down', wide: 1, tilt: -.06 }) },
  { t0: 32.0, ...benC(null, { expr: 'scared' }, 2.3, 1.7) },
  { t0: 33.55, ...benC('v11', { expr: 'scared' }, 1.9, 1.4) },
  { t0: 35.2, ...annaC(null, { arm: 'down', wide: 1, tilt: .05 }) },
  { t0: 36.7, peep: { z: [1.2, 1.6], d: 1.7, dy: .08, glow: 1, seed: 23 } },
  { t0: 38.4, ...annaC('v12', { wide: 1, tilt: -.05 }) },
  { t0: 39.5, phoneS: 2, cam: wide(5.0, 4.4, .1, 0), fn: (t, lt) => duo(t, lt, { bx: -.7, ax: .7, anna: { arm: 'down', wide: 1 } }) },
  { t0: 41.9, ...armShot() },
  { t0: 43.9, ...annaC('v14', { wide: 1, tilt: -.03 }, -.02) },
  { t0: 46.6, ...benC('v15', { expr: 'scared' }, 2.2, 1.6) },
  { t0: 48.2, eyeGlow: [375, 765], cam: close(AX, 0, -.02, 1.6, 1.2), fn: (t, lt) => actor('anna', anna, { arm: 'scratch', veins: 1, yellow: 1, wide: 1, sweat: 1, sweatY: lt * 20 }, AX, 0) },
  { t0: END, end: 1 },
];
const SUBS = [[.45, 3.7, 'MACH AUF! BITTE! SIE SIND HINTER MIR!', 'AUF BITTE'], [3.95, 6.8, 'DIE DINGER DA DRAUSSEN KÖNNEN STIMMEN NACHMACHEN.', 'STIMMEN'], [7.0, 8.8, 'DAS… DAS IST ANNAS STIMME.', 'ANNAS'], [8.95, 10.7, 'DAS BIN NICHT ICH.', 'NICHT'], [10.8, 12, 'ICH WEISS.', 'WEISS'], [14, 16.4, 'ANNA. ZEIG MIR DEINEN ARM. GANZ.', 'ARM'], [16.55, 18.4, 'DAS IST NUR EIN KRATZER!', 'KRATZER'], [18.4, 20.2, 'VON DER TÜR!', 'TÜR'], [20.3, 22.0, 'BISS ODER KRATZER. DAS REICHT.', 'REICHT'], [22.0, 23.2, 'DAS HAT DIE DURCHSAGE GESAGT.', 'DURCHSAGE'], [23.25, 25.7, 'ICH FÜHL MICH GUT. WIRKLICH.', 'GUT'], [27.2, 29.1, 'ACHTUNG. ZWEITE EVAKUIERUNG', 'EVAKUIERUNG'], [29.3, 31.1, 'UM SIEBEN UHR. SAMMELPUNKT:', 'SIEBEN'], [31.2, 33.4, 'TIEFGARAGE. INFIZIERTE WERDEN NICHT MITGENOMMEN.', 'TIEFGARAGE NICHT'], [33.55, 36.6, 'INFIZIERTE NICHT. SIE WÜRDEN SIE HIERLASSEN.', 'HIERLASSEN'], [38.4, 39.4, 'MIR IST SO KALT.', 'KALT'], [39.6, 43.5, 'SECHS UHR EINUNDDREISSIG. NOCH 29 MINUTEN.', '29'], [43.9, 46.4, 'WIR GEHEN ZUSAMMEN. ODER?', 'ZUSAMMEN'], [46.6, 49.3, 'IHRE AUGEN. SIE LEUCHTEN.', 'LEUCHTEN']];
function subs(t) {
  const s = SUBS.find((x) => t >= x[0] && t < x[1]); if (!s) return; ctx.font = '78px Anton'; const lines = []; let cur = '';
  for (const w of s[2].split(' ')) { const n = cur ? cur + ' ' + w : w; if (ctx.measureText(n).width > 860 && cur) { lines.push(cur); cur = w; } else cur = n; } lines.push(cur);
  const key = s[3].split(' '), pop = 1 + (1 - sm((t - s[0]) / .12)) * .12;
  ctx.save(); ctx.translate(540, 1420 - (lines.length - 1) * 48); ctx.scale(pop, pop);
  lines.forEach((l, i) => { ctx.font = '78px Anton'; let x = -ctx.measureText(l).width / 2; for (const w of l.split(' ')) { const col = key.includes(w.replace(/[.,!?…:]/g, '')) ? '#ffcf3f' : '#fff'; txt(w, x, i * 94, 78, col, { align: 'left' }); ctx.font = '78px Anton'; x += ctx.measureText(w + ' ').width; } });
  ctx.restore();
}
function endCard(t, lt) {
  const g = ctx.createRadialGradient(540, 700, 50, 540, 900, 1100); g.addColorStop(0, '#2a080e'); g.addColorStop(1, '#0a0406'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const a = (d) => (ctx.globalAlpha = cl((lt - d) / .25));
  a(0); txt('DIE', 540, 450, 170, '#fff', { stroke: 0 }); txt('DURCHSAGE', 540, 630, 170, '#ff2b3c', { stroke: 0 });
  a(.5); txt('WAS MACHT BEN?', 540, 1110, 70, '#ffcf3f', { stroke: 0 });
  a(1.0); txt('A: ANNA EINSPERREN', 540, 1210, 62, '#fff', { stroke: 0 });
  a(1.5); txt('B: ZUSAMMEN GEHEN', 540, 1290, 62, '#fff', { stroke: 0 });
  ctx.globalAlpha = 1;
}
const clockOf = (t) => (t < 12.5 ? '06:28' : t < 25 ? '06:29' : t < 37.5 ? '06:30' : '06:31');
function frame3d(S, t, lt, dur) {
  for (const a of Object.values(actors)) a.mesh.visible = a.sh.visible = false;
  const c0 = S.cam[0], c1 = S.cam[1], kk = sm(lt / dur), c = c0.map((v, i) => lerp(v, c1[i], kk));
  const kn = knockK(t), shake = (lt < .2 ? .012 : 0) + (S.door ? .02 * kn : 0);
  cam.position.set(c[0] + Math.sin(t * 1.7) * .012 + Math.sin(t * 71) * shake, c[1] + Math.sin(t * 2.3) * .008 + Math.cos(t * 83) * shake, c[2]); cam.lookAt(c[3], c[4], c[5]);
  doorG.position.x = doorX + (S.door ? Math.sin(t * 90) * .012 * kn : 0);
  red.intensity = 3 + Math.sin(t * 3) * 1 + (S.door ? 10 * kn : 0) + (t > 44.5 ? 4 : 0); blueL.intensity = 5 + Math.sin(t * 2) * 1.0;
  doorGlow.material.opacity = .3 + .08 * Math.sin(t * 3) + (S.door ? .3 * kn : 0); slit.material.opacity = .6 + .15 * Math.sin(t * 5);
  lampG.material.opacity = hash(Math.floor(t * 8)) > .96 ? .25 : .5;
  const p = dust.attributes.position.array; for (let i = 0; i < 100; i++) { p[i * 3] = -2.5 + hash(i * 1.3) * 5 + Math.sin(t * .4 + i) * .2; p[i * 3 + 1] = (hash(i * 2.9) * 3 + t * .05) % 3; p[i * 3 + 2] = -3 + hash(i * 4.7) * 6; } dust.attributes.position.needsUpdate = true;
  S.fn(t, lt); R.render(sc, cam);
}
window.draw = (t) => {
  let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].t0) i++; const S = SHOTS[i], lt = t - S.t0, dur = (SHOTS[i + 1]?.t0 ?? DUR) - S.t0;
  ctx.globalAlpha = 1;
  if (S.end) endCard(t, lt);
  else {
    if (S.peep) peep(t, lt, S.peep);
    else { frame3d(S, t, lt, dur); ctx.drawImage(R.domElement, 0, 0); }
    const v = ctx.createRadialGradient(540, 930, 420, 540, 960, 1180); v.addColorStop(0, 'rgba(10,0,10,0)'); v.addColorStop(1, 'rgba(10,0,10,.82)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    if (!S.peep) { beams(t); bokeh(t); }
    if (S.phoneS) phone(S.phoneS === 1 ? '#a50c12' : '#16131a', lt, (S.phoneS === 1 ? phoneScreen1 : phoneScreen2)(lt));
    if (S.ring) { ctx.lineWidth = 9; for (let k = 0; k < 3; k++) { const q = (lt * 1.4 + k / 3) % 1; ctx.strokeStyle = `rgba(255,210,70,${(1 - q) * .7})`; ctx.beginPath(); ctx.arc(540, 700, 70 + q * 330, -2.5, -.64); ctx.stroke(); } }
    if (S.peep && t < 3.95) { const a = t < 1.9 ? ['MACH AUF!', 'BITTE!', 0] : ['SIE RUFT MIT', 'ANNAS STIMME.', 1.9]; const p = 1 + (1 - sm((t - a[2]) / .14)) * .25; ctx.save(); ctx.translate(540, 280); ctx.scale(p, p); txt(a[0], 0, 0, 120, '#fff'); txt(a[1], 0, 140, 126, '#ff3b3b'); ctx.restore(); }
    if ((S.door || (S.peep && t > 12)) && knockK(t) > 0) { const q = knockK(t); ctx.save(); ctx.translate(540, 760); ctx.scale(1 + .25 * q, 1 + .25 * q); ctx.rotate((hash(Math.floor(t * 10)) - .5) * .1); txt('KLOPF', 0, 0, 190, '#ffcf3f'); ctx.restore(); }
    if (!S.peep) { txt(clockOf(t), 40, 250, 72, '#ffcf3f', { align: 'left' }); txt('WOHNUNG 4B', 40, 296, 34, '#fff', { align: 'left' }); }
    if (S.eyeGlow) { const a = cl(lt / .3) * (.75 + .25 * Math.sin(t * 20)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const x of S.eyeGlow) { const gr = ctx.createRadialGradient(x, 555, 5, x, 555, 170); gr.addColorStop(0, `rgba(255,225,60,${a})`); gr.addColorStop(1, 'rgba(255,190,30,0)'); ctx.fillStyle = gr; ctx.fillRect(x - 170, 385, 340, 340); } ctx.restore(); }
    subs(t);
    if (lt < .07 && t > .1) { ctx.fillStyle = `rgba(255,200,200,${.22 * (1 - lt / .07)})`; ctx.fillRect(0, 0, W, H); }
    if (t > END - .3) { ctx.fillStyle = `rgba(255,30,40,${.55 * (1 - cl((t - (END - .3)) / .3))})`; ctx.fillRect(0, 0, W, H); }
  }
  if (t > DUR - .4) { ctx.fillStyle = `rgba(0,0,0,${cl((t - (DUR - .4)) / .4)})`; ctx.fillRect(0, 0, W, H); }
};
await document.fonts.load('40px Anton'); window.READY = true;
