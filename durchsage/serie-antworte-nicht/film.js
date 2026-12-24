// DIE DURCHSAGE – Serie "Antworte nicht". Eine Engine für alle Folgen: ?ep=N
import * as T from './assets/three/three.module.js';
import EPS from './episodes.mjs';
const W = 1080, H = 1920, TAU = Math.PI * 2, OL = '#140c14';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, sm = (k) => { k = cl(k); return k * k * (3 - 2 * k); };
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const N = +new URLSearchParams(location.search).get('ep'), EP = EPS[N - 1];
const TL = await (await fetch(`out/tl${N}.json`)).json();
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); R.setSize(W, H, false);
const sc = new T.Scene(); sc.background = new T.Color(0x120a14); sc.fog = new T.Fog(0x241226, 10, 34);
const cam = new T.PerspectiveCamera(40, W / H, .05, 80);
const tex = (w, h, fn, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...rep); } return t; };
const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#000' : '#fff'; g.globalAlpha = a * hash(i * 3.1); g.fillRect(hash(i * 1.7) * w, hash(i * 9.3) * h, 3, 3); } g.globalAlpha = 1; };
const mat = (o) => new T.MeshLambertMaterial(o), basic = (o) => new T.MeshBasicMaterial(o);
const box = (w, h, d, m) => new T.Mesh(new T.BoxGeometry(w, h, d), m), plane = (w, h, m) => new T.Mesh(new T.PlaneGeometry(w, h), m);
const put = (p, m, x, y, z, ry = 0, rx = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, 0); p.add(m); return m; };
const fill = (col, extra) => tex(512, 512, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); speck(g, w, h, 1600, .18); extra && extra(g, w, h); }, [3, 1]);
const glowT = tex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 1, 64, 64, 64); r.addColorStop(0, '#fff'); r.addColorStop(.3, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
const glow = (col, w, h, op) => plane(w, h, basic({ map: glowT, color: col, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false }));
const text3 = (s, col, bg, w = 256, h = 96) => tex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = `${h * .7}px Anton`; g.textAlign = 'center'; g.fillText(s, w / 2, h * .76); });
await document.fonts.load('40px Anton');

// ---------- Räume ----------
const SETS = {};
function room(name, wallCol, floorCol, { stripes, ceilH = 3.4, width = 10, back = -2.2 } = {}) {
  const g = new T.Group(); sc.add(g); SETS[name] = g;
  const wall = fill(wallCol, stripes ? (c, w, h) => { for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(255,210,220,.07)'; c.fillRect(x, 0, 30, h); } c.fillStyle = 'rgba(10,0,10,.4)'; c.fillRect(0, h * .78, w, h); } : (c, w, h) => { c.fillStyle = 'rgba(10,0,10,.35)'; c.fillRect(0, h * .7, w, h); c.fillStyle = 'rgba(230,180,90,.35)'; c.fillRect(0, h * .69, w, 7); });
  put(g, plane(width, ceilH, mat({ map: wall })), 0, ceilH / 2, back);
  put(g, plane(width, 16, mat({ map: fill(floorCol, (c, w, h) => { for (let y = 0; y < h; y += 64) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, y, w, 3); } }) })), 0, 0, back + 8, 0, -Math.PI / 2);
  put(g, plane(width, 16, mat({ color: 0x241624 })), 0, ceilH, back + 8, 0, Math.PI / 2);
  for (const s of [-1, 1]) put(g, plane(16, ceilH, mat({ map: wall })), s * width / 2, ceilH / 2, back + 8, -s * Math.PI / 2);
  return g;
}
function door(g, x, z, label, col = 0x8a1c24, ry = 0) {
  const d = new T.Group(); put(g, d, x, 0, z, ry);
  put(d, box(1.2, 2.3, .06, mat({ color: 0x1c1014 })), 0, 1.15, 0);
  const leaf = put(d, box(1.02, 2.16, .06, mat({ color: col, emissive: new T.Color(col).multiplyScalar(.15) })), 0, 1.08, .04);
  for (const [y, h] of [[1.58, .72], [.62, .82]]) put(d, box(.74, h, .02, mat({ color: new T.Color(col).multiplyScalar(.75) })), 0, y, .08);
  put(d, plane(.3, .12, basic({ map: text3(label, '#222', '#f0b8d0') })), 0, 2.02, .1);
  put(d, new T.Mesh(new T.TorusGeometry(.06, .016, 8, 20), mat({ color: 0xe0b060 })), 0, 1.5, .11);
  put(d, glow(0xff3040, 1.4, .25, .5), 0, .04, .2);
  return leaf;
}
function sofa(g, x, z, col) { const m = mat({ color: col }); put(g, box(2.0, .45, .8, m), x, .4, z); put(g, box(2.0, .6, .22, m), x, .85, z - .34); for (const s of [-1, 1]) put(g, box(.22, .4, .8, m), x + s * 1.02, .75, z); }
function windowW(g, x, z, night) { const t = tex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); night ? (gr.addColorStop(0, '#0a0c2c'), gr.addColorStop(1, '#34286a')) : (gr.addColorStop(0, '#ffb070'), gr.addColorStop(1, '#ffe4a8')); c.fillStyle = gr; c.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const bh = 50 + hash(i * 3) * 110; c.fillStyle = night ? '#100a22' : '#6a3a50'; c.fillRect(i * 30, h - bh, 26, bh); if (night) { c.fillStyle = '#ffca60'; c.fillRect(i * 30 + 8, h - bh + 20, 6, 8); } } });
  put(g, plane(1.2, 1.4, basic({ map: t })), x, 1.8, z + .02); for (const [dx, w, h] of [[0, .06, 1.5], [-.62, .08, 1.5], [.62, .08, 1.5]]) put(g, box(w, h, .06, mat({ color: 0x20121c })), x + dx, 1.8, z + .04); for (const s of [-1, 1]) put(g, box(.34, 2.0, .08, mat({ color: 0x5a1c3a })), x + s * .82, 1.7, z + .08); }
{ const g = room('flat', '#4a1c34', '#3a2028', { stripes: 1 }); door(g, .25, -2.17, '4B'); windowW(g, -1.35, -2.2, 1); sofa(g, -1.7, -1.5, 0x7a2440); put(g, box(.5, .5, .5, mat({ color: 0x1c2a5a })), 1.6, .25, -1.7); }
{ const g = room('flatA', '#1e2450', '#241e34', { stripes: 1 }); door(g, -.25, -2.17, '4C', 0x2a4a7a); windowW(g, 1.35, -2.2, 1); sofa(g, 1.7, -1.5, 0x2a5a6a); }
const hallLamps = [];
{ const g = room('hall', '#3a2a3a', '#2a2228', { width: 3.6, back: -9, ceilH: 3.0 }); door(g, 0, -8.97, '4A', 0x6a3a28); for (const z of [-6, -3, 0]) { door(g, -1.77, z, '4C', 0x6a2028, Math.PI / 2); door(g, 1.77, z - 1.4, '4B', 0x6a2028, -Math.PI / 2); } for (const z of [-7, -3.5, 0, 3]) { put(g, box(.6, .04, .2, basic({ color: 0xffe0c0 })), 0, 2.96, z); hallLamps.push(put(g, glow(0xffc090, 1.8, .8, .5), 0, 2.9, z)); } }
let liftDoors;
{ const g = room('lift', '#4a4650', '#2a2830', { width: 2.6, back: -1.3, ceilH: 3.0 }); put(g, box(2.4, .05, .05, mat({ color: 0xc8c0b0 })), 0, 1.0, -1.25); for (const s of [-.8, 0, .8]) put(g, box(.03, 3, .02, mat({ color: 0x222028 })), s, 1.5, -1.27); put(g, plane(.5, .18, basic({ map: text3('▼ -3', '#ff4040', '#100808') })), 0, 2.6, -1.25); put(g, glow(0xfff0d0, 2.2, 1, .45), 0, 2.9, -.6);
  const out = new T.Group(); put(g, out, 0, 0, -1.22); put(out, plane(1.8, 2.3, basic({ color: 0x05020a })), 0, 1.15, 0); liftDoors = [put(g, box(.92, 2.3, .05, mat({ color: 0x8a8690 })), -.46, 1.15, -1.18), put(g, box(.92, 2.3, .05, mat({ color: 0x8a8690 })), .46, 1.15, -1.18)]; liftDoors.out = out; }
let heliM, speakerM;
{ const g = new T.Group(); sc.add(g); SETS.roof = g;
  put(g, plane(12, 9, mat({ map: fill('#4a3a44') })), 0, 0, .5, 0, -Math.PI / 2);
  put(g, box(12, .7, .3, mat({ color: 0x5a4450 })), 0, .35, -4);
  put(g, plane(30, 16, basic({ fog: false, map: tex(512, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a2458'); gr.addColorStop(.55, '#d8607a'); gr.addColorStop(.75, '#ffc078'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#ffe8b0'; c.beginPath(); c.arc(w * .56, h * .7, 30, 0, TAU); c.fill(); for (let i = 0; i < 24; i++) { const bh = 40 + hash(i * 7) * 90; c.fillStyle = '#2a1830'; c.fillRect(i * 22, h * .82 - bh, 20, bh + 200); } }) })), 0, 2.4, -10);
  for (const x of [-2.4, 2.2]) put(g, box(.9, 1.1, .9, mat({ color: 0x6a5a62 })), x, .55, -3);
  const ht = tex(512, 256, (c) => { c.fillStyle = '#14101c'; c.strokeStyle = '#14101c'; c.beginPath(); c.ellipse(220, 140, 110, 60, 0, 0, TAU); c.fill(); c.lineWidth = 22; c.beginPath(); c.moveTo(300, 130); c.lineTo(470, 100); c.stroke(); c.lineWidth = 8; c.beginPath(); c.moveTo(20, 60); c.lineTo(430, 60); c.moveTo(220, 60); c.lineTo(220, 90); c.moveTo(130, 225); c.lineTo(320, 225); c.moveTo(170, 195); c.lineTo(160, 225); c.moveTo(270, 195); c.lineTo(285, 225); c.moveTo(470, 60); c.lineTo(470, 140); c.stroke(); c.fillStyle = '#ffd890'; c.beginPath(); c.ellipse(165, 125, 40, 26, 0, 0, TAU); c.fill(); });
  heliM = put(g, plane(2.6, 1.3, basic({ map: ht, transparent: true, fog: false })), .2, 3.0, -4.5);
  speakerM = new T.Group(); put(g, speakerM, .2, 1.95, -4.4); put(speakerM, box(.02, .6, .02, basic({ color: 0x101010 })), 0, .5, 0); put(speakerM, new T.Mesh(new T.CylinderGeometry(.34, .12, .45, 16), mat({ color: 0xc8c0b8 })), 0, 0, 0).rotation.z = Math.PI / 2; put(speakerM, box(.16, .2, .2, mat({ color: 0x20181c })), .3, 0, 0); }
let shutter = [];
{ const g = room('garage', '#5a4450', '#3a323c', { width: 14, back: -5, ceilH: 4 });
  const pill = tex(128, 512, (c, w, h) => { c.fillStyle = '#7a626c'; c.fillRect(0, 0, w, h); speck(c, w, h, 500, .2); for (let y = h * .72; y < h; y += 34) { c.fillStyle = '#d9a82c'; c.fillRect(0, y, w, 17); c.fillStyle = '#221820'; c.fillRect(0, y + 17, w, 17); } });
  for (const x of [-3.4, 3.4]) for (const z of [-3.6, 1, 5.6]) put(g, box(.5, 4, .5, mat({ map: pill })), x, 2, z);
  for (const [x, z, col] of [[-4.6, -2, 0x2f4f8a], [-4.8, 2.6, 0x4a6a4a], [4.8, 2.8, 0x8a3038]]) { put(g, box(1.9, .6, 3.6, mat({ color: col })), x, .62, z); put(g, box(1.75, .55, 1.9, mat({ color: col })), x, 1.18, z - .2); for (const dx of [-.95, .95]) for (const dz of [-1.2, 1.2]) put(g, new T.Mesh(new T.CylinderGeometry(.36, .36, .26, 14), mat({ color: 0x121016 })), x + dx, .36, z + dz).rotation.z = Math.PI / 2; }
  put(g, plane(3.4, 2.9, basic({ fog: false, map: tex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffcf8a'); gr.addColorStop(1, '#c98a6a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }) })), 1.9, 1.45, -4.96);
  for (const [x, y, w, h] of [[1.9, 2.98, 3.7, .18], [.13, 1.45, .18, 3], [3.67, 1.45, .18, 3]]) put(g, box(w, h, .2, mat({ color: 0x241820 })), x, y, -4.9);
  for (let i = 0; i < 9; i++) shutter.push(put(g, box(3.4, .31, .06, mat({ color: 0x4a3a44 })), 1.9, 5, -4.9)); put(g, glow(0xffb870, 6, 5, .4), 1.9, 1.6, -4.7); }
let onAirM;
{ const g = room('studio', '#2c1a22', '#241a1c', { width: 7, back: -2.6 });
  for (let x = -3; x <= 3; x += .5) for (let y = .3; y < 3.2; y += .5) if ((x * 2 + y * 2) % 2 > .5) put(g, box(.44, .44, .08, mat({ color: 0x3a2430 })), x, y, -2.55);
  onAirM = put(g, plane(1.0, .34, basic({ map: text3('AUF SENDUNG', '#fff', '#b8101c', 384, 128) })), 0, 2.55, -2.45);
  put(g, box(2.6, .1, .7, mat({ color: 0x5a3a30 })), 0, .78, -1.5); put(g, box(1.2, .7, .4, mat({ color: 0x2a2a34 })), -1.0, 1.18, -1.65); for (let i = 0; i < 8; i++) put(g, box(.08, .08, .02, basic({ color: i % 3 ? 0x40ff80 : 0xff4040 })), -1.45 + i * .13, 1.36, -1.44); for (const x of [-1.25, -.75]) put(g, new T.Mesh(new T.TorusGeometry(.14, .03, 8, 24), mat({ color: 0xb0a0a0 })), x, 1.08, -1.43);
  put(g, box(.05, .55, .05, mat({ color: 0x888888 })), .3, 1.08, -1.3); put(g, new T.Mesh(new T.CapsuleGeometry(.09, .14, 6, 12), mat({ color: 0xc8c8d0 })), .3, 1.45, -1.3); }
sc.add(new T.AmbientLight(0x7a5a92, 1.2));
const sun = new T.DirectionalLight(0xffb080, 1.2); sun.position.set(3, 3, 2); sc.add(sun);
const blue = new T.PointLight(0x4a6aff, 6, 12, 1.2); blue.position.set(-2.5, 2.4, 1); sc.add(blue);
const red = new T.PointLight(0xff2a2a, 3, 12, 1.2); red.position.set(1.5, 1.6, -.5); sc.add(red);
const dg = new T.BufferGeometry(), dp = new Float32Array(360); dg.setAttribute('position', new T.BufferAttribute(dp, 3)); sc.add(new T.Points(dg, new T.PointsMaterial({ color: 0xffd9a0, size: .018, transparent: true, opacity: .6, depthWrite: false, blending: T.AdditiveBlending })));

// ---------- Figuren (flach, dicke Kontur) ----------
const ell = (g, x, y, rx, ry, f, lw = 8, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); if (f) { g.fillStyle = f; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = OL; g.stroke(); } };
const limb = (g, pts, w, col) => { g.lineCap = g.lineJoin = 'round'; for (const [c, lw] of [[OL, w + 13], [col, w]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); } };
const rrect = (g, x, y, w, h, r, f, lw = 8) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = f; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = OL; g.stroke(); } };
const SKIN = '#f0c29c';
function person(g, o) {
  const S = o.who === 'S', b = o.who === 'B' || S, jac = S ? '#4f6238' : b ? '#2f5c9e' : '#8c5a2b', pose = o.pose || 'down', d = o.dir || 1, t = o.t || 0;
  for (const x of [-27, 27]) { rrect(g, x - 22, -195, 44, 192, 10, S ? '#39482a' : b ? '#2c3250' : '#3b4a34'); ell(g, x * 1.25, -4, 34, 17, '#1c1418', 7); }
  const rest = (s) => [[s * 56, -325], [s * 86, -250], [s * 90, -185]];
  let L = rest(-1), Rr = rest(1), front = false;
  const set = (e, h) => (Rr = [[56, -325], e, h]), setL = (e, h) => (L = [[-56, -325], e, h]);
  const kn = Math.abs(Math.sin(t * 9)) * 22;
  if (pose === 'phone') { set([124, -300], [96, -412]); front = true; }
  if (pose === 'knock') { set([126, -292], [128 - kn, -405]); }
  if (pose === 'shh') { set([104, -272], [20, -366]); front = true; }
  if (pose === 'stop') set([132, -322], [160, -412]);
  if (pose === 'point') { if (d > 0) set([138, -322], [212, -344]); else setL([-138, -322], [-212, -344]); }
  if (pose === 'torch') { set([108, -262], [150, -296]); front = true; }
  if (pose === 'push') { set([128, -340], [160, -395]); setL([-128, -340], [-160, -395]); }
  if (pose === 'reach') { if (d > 0) set([128, -312], [196, -330]); else setL([-128, -312], [-196, -330]); }
  if (pose === 'cover') { set([112, -268], [30, -372]); setL([-112, -268], [-30, -372]); front = true; }
  if (pose === 'paper') { set([96, -250], [66, -262]); setL([-96, -250], [-66, -262]); front = true; }
  if (pose === 'write') { set([90, -236], [22, -262 + Math.sin(t * 16) * 6]); setL([-92, -240], [-48, -250]); front = true; }
  if (pose === 'tied') { set([86, -235], [15, -218]); setL([-86, -235], [-15, -218]); front = true; }
  if (pose === 'scratch') { set([114, -250], [66, -292]); front = true; }
  const arms = () => { for (const a of [L, Rr]) { limb(g, a, 36, jac); ell(g, a[2][0], a[2][1], 21, 21, SKIN, 7); } };
  if (!front) arms();
  g.beginPath(); g.moveTo(-70, -345); g.quadraticCurveTo(0, -376, 70, -345); g.lineTo(62, -183); g.lineTo(-62, -183); g.closePath(); g.fillStyle = jac; g.fill(); g.lineWidth = 9; g.strokeStyle = OL; g.stroke();
  if (S) { rrect(g, -52, -300, 104, 60, 8, '#3c4a28', 6); limb(g, [[-78, -215], [74, -285]], 15, '#20242c'); } else if (b) { g.strokeStyle = '#1a3a6a'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, -352); g.lineTo(0, -186); g.stroke(); rrect(g, -44, -262, 30, 34, 6, '#2a5694', 5); }
  else { g.fillStyle = '#6e4520'; g.beginPath(); g.moveTo(-30, -356); g.lineTo(0, -302); g.lineTo(30, -356); g.fill(); g.strokeStyle = '#e8dcc8'; g.lineWidth = 5; for (const x of [-14, 14]) { g.beginPath(); g.moveTo(x, -330); g.lineTo(x * 1.2, -262); g.stroke(); } }
  const r = 95, ex = o.mimik || 'calm', y = o.yellow || 0, m = o.mouth || 0;
  g.save(); g.translate(0, -440); g.rotate(o.tilt || 0);
  if (!b) { ell(g, 112, 42, 27, 66, '#e6bd4f', 9, -.4); ell(g, 0, -8, r + 12, r + 8, '#e6bd4f', 9); ell(g, 0, 4, r - 6, r - 8, '#fff4e8', 8); g.fillStyle = '#e6bd4f'; g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.moveTo(-r + 2, -10); g.quadraticCurveTo(-r, -r - 6, 0, -r - 6); g.quadraticCurveTo(r, -r - 6, r - 2, -10); g.quadraticCurveTo(r * .55, -r * .58, r * .18, -r * .34); g.quadraticCurveTo(-r * .25, -r * .62, -r + 2, -10); g.fill(); g.stroke(); }
  else { ell(g, 0, 0, r - 4, r - 4, '#eef0fa', 9); g.beginPath(); g.moveTo(-r + 3, -34); g.quadraticCurveTo(-r + 6, -r - 12, 0, -r - 12); g.quadraticCurveTo(r - 6, -r - 12, r - 3, -34); g.closePath(); g.fillStyle = S ? '#4f6238' : '#566078'; g.fill(); g.lineWidth = 8; g.stroke(); rrect(g, -r + 1, -52, (r - 1) * 2, 27, 8, S ? '#39482a' : '#3c445c'); }
  const scared = ex === 'scared', wide = scared ? 1.15 : 1;
  for (const x of [-32, 32]) {
    if (y > .05) { const gr = g.createRadialGradient(x, 6, 2, x, 6, 44); gr.addColorStop(0, `rgba(255,220,40,${.8 * y})`); gr.addColorStop(1, 'rgba(255,220,40,0)'); g.fillStyle = gr; g.fillRect(x - 44, -38, 88, 88); }
    ell(g, x, 8, 12 * wide, 18 * wide, y > .5 ? '#ffd21a' : OL, y > .5 ? 5 : 0); if (y > .5) ell(g, x, 8, 4, 12, OL, 0); else ell(g, x + 4, 1, 4, 5, '#fff', 0);
    g.strokeStyle = OL; g.lineWidth = b ? 8 : 5; g.lineCap = 'round'; g.beginPath();
    if (!b) for (const [a, c] of [[-12, -10], [0, -17], [12, -10]]) { g.moveTo(x + a * .6, -12 * wide); g.lineTo(x + a * 1.3, c - 12 * wide); }
    const tilt = scared ? (x < 0 ? -10 : 10) : ex === 'grit' || ex === 'shout' ? (x < 0 ? 10 : -10) : 0; if (b) { g.moveTo(x - 18, -18 - tilt / 2 - (scared ? 4 : 0)); g.lineTo(x + 18, -18 + tilt / 2 - (scared ? 4 : 0)); } else { g.moveTo(x - 17, -36); g.lineTo(x + 17, -36 + tilt); } g.stroke();
    if (!b) ell(g, x * 1.5, 42, 16, 10, 'rgba(240,150,150,.45)', 0); }
  if (m > .08) ell(g, 0, 54, 12 + m * 6, 6 + m * 20, '#3a0f18', 5); else if (ex === 'shout') ell(g, 0, 54, 20, 24, '#3a0f18', 5); else { g.strokeStyle = OL; g.lineWidth = 6; g.beginPath(); if (ex === 'calm') { g.moveTo(-18, 52); g.quadraticCurveTo(0, 64, 18, 52); } else if (ex === 'grit') { g.moveTo(-18, 56); g.lineTo(18, 56); } else { g.moveTo(-16, 60); g.quadraticCurveTo(0, 50, 16, 60); } g.stroke(); }
  if (scared) ell(g, b ? 62 : -58, -12 + (t * 14) % 24, 7, 12, '#7cc8ff', 4);
  g.restore();
  if (front) arms();
  if (pose === 'phone') rrect(g, 80, -460, 34, 68, 8, '#20182a', 6);
  if (pose === 'shh') limb(g, [[20, -370], [6, -402]], 12, SKIN);
  if (pose === 'stop') for (let i = -2; i <= 1; i++) limb(g, [[160 + i * 9, -420], [160 + i * 12, -446]], 8, SKIN);
  if (pose === 'point') limb(g, [[d * 225, -346], [d * 250, -348]], 9, SKIN);
  if (pose === 'torch') { g.fillStyle = 'rgba(255,240,180,.28)'; g.beginPath(); g.moveTo(170, -300); g.lineTo(260, -380); g.lineTo(260, -200); g.fill(); rrect(g, 138, -316, 46, 26, 8, '#9a9aa8', 6); ell(g, 184, -303, 9, 17, '#fff4c0', 5); }
  if (pose === 'paper' || pose === 'write') { rrect(g, -58, -300, 116, 78, 4, '#f6f2e6', 6); g.fillStyle = '#20182a'; g.font = '22px Anton'; g.textAlign = 'center'; g.fillText('ANTWORTET', 0, -266); g.fillText('NICHT.', 0, -238); if (pose === 'write') limb(g, [[22, -262], [44, -296]], 8, '#d8a020'); ell(g, -52, -250, 17, 17, SKIN, 6); ell(g, pose === 'write' ? 22 : 56, -258, 17, 17, SKIN, 6); }
  if (pose === 'tied') for (let i = 0; i < 4; i++) limb(g, [[-30, -236 + i * 12], [30, -230 + i * 12]], 6, '#e8e4da');
  if (pose === 'scratch') { g.save(); g.translate(52, -318); g.rotate(-.75); ell(g, 0, 0, 34, 58, SKIN, 7); g.strokeStyle = '#b81826'; g.lineWidth = 9; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(-20, i * 19 + 9); g.lineTo(20, i * 19 - 9); g.stroke(); } g.restore(); }
}
function zombie(g, o) {
  const c = document.createElement('canvas'); c.width = 520; c.height = 760;
  globalThis.Figures.draw(c.getContext('2d'), { kind: 'zom', view: 'front', seed: o.seed, wear: .2, wounds: .2, speed: .01, t: o.t });
  g.drawImage(c, -260, -724);
}
const actors = {};
function actor(id, fn, o, x, z, s = 1) {
  let a = actors[id];
  if (!a) { const c = document.createElement('canvas'); c.width = 1040; c.height = 1520; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.minFilter = T.LinearFilter; t.generateMipmaps = false;
    const gm = new T.PlaneGeometry(520 / 299, 760 / 299); gm.translate(0, 344 / 299, 0);
    const mesh = new T.Mesh(gm, mat({ map: t, transparent: true, alphaTest: .04, emissive: new T.Color(0x44343f), emissiveMap: t }));
    const sh = plane(1.4, .5, basic({ map: glowT, color: 0, transparent: true, opacity: .7, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sc.add(mesh, sh); a = actors[id] = { c, t, mesh, sh }; }
  const g = a.c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1040, 1520); g.setTransform(2, 0, 0, 2, 520, 1448); fn(g, o); a.t.needsUpdate = true;
  a.mesh.visible = a.sh.visible = true; a.mesh.position.set(x, 0, z); a.mesh.scale.setScalar(s); a.sh.position.set(x, .012, z);
}

// ---------- 2D-Ebene ----------
const txt = (s, x, y, size, col, o = {}) => { ctx.font = `${size}px Anton`; ctx.textAlign = o.align || 'center'; if (o.stroke !== 0) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke || size * .17; ctx.strokeStyle = '#0c060c'; ctx.strokeText(s, x, y); } ctx.fillStyle = col; ctx.fillText(s, x, y); };
const wrap = (s, size, max) => { ctx.font = `${size}px Anton`; const out = []; let cur = ''; for (const w of s.split(' ')) { const n = cur ? cur + ' ' + w : w; if (ctx.measureText(n.replace(/\*/g, '')).width > max && cur) { out.push(cur); cur = w; } else cur = n; } out.push(cur); return out; };
function hands(y) { rrect(ctx, 200, y + 230, 680, 700, 90, '#3f6fae', 12); ell(ctx, 215, y, 82, 190, SKIN, 12, .5); ell(ctx, 865, y, 82, 190, SKIN, 12, -.5); }
function phone(a, lt, ring) {
  ctx.save(); ctx.translate(540, 900 + (1 - sm(lt / .2)) * 260); ctx.rotate(.025 + (ring ? Math.sin(lt * 70) * .02 : 0));
  rrect(ctx, -285, -560, 570, 1130, 70, '#17121a', 14); rrect(ctx, -262, -537, 524, 1084, 52, ring ? '#101828' : '#a50c12', 0);
  txt(EP.time, -200, -470, 38, '#fff', { align: 'left', stroke: 0 });
  txt(a[0], 0, -300, 74, '#fff', { stroke: 0 }); ctx.font = '180px Anton'; txt(a[1], 0, -40, Math.min(180, 180 * 450 / ctx.measureText(a[1]).width), '#ffd21f', { stroke: 0 }); txt(a[2], 0, 140, 58, '#fff', { stroke: 0 }); txt(a[3], 0, 220, 58, '#fff', { stroke: 0 });
  if (ring) { ell(ctx, -130, 380, 70, 70, '#d8303a', 8); ell(ctx, 130, 380, 70 + Math.sin(lt * 10) * 8, 70 + Math.sin(lt * 10) * 8, '#30b860', 8); }
  ctx.restore(); hands(1330);
}
function paper(s, lt) {
  ctx.save(); ctx.translate(540, 940 + (1 - sm(lt / .25)) * 300); ctx.rotate(-.04);
  rrect(ctx, -400, -330, 800, 640, 14, '#f4efe0', 12);
  const ls = wrap(s, 100, 700); let shown = Math.floor(lt * 28);
  ls.forEach((l, i) => { const part = l.slice(0, Math.max(0, shown)); shown -= l.length; txt(part, 0, -60 - (ls.length - 1) * 62 + i * 124, 100, '#22202c', { stroke: 0 }); });
  ctx.restore(); hands(1260);
}
function subs(B, t) {
  if (!B.line || t > B.t0 + B.vo + .25) return;
  const chunks = B.line.match(/[^.!?…]+[.!?…]*\s*/g).map((s) => s.trim()).filter(Boolean);
  const total = chunks.join(' ').length; let acc = 0, cur = chunks[chunks.length - 1], c0 = 0;
  for (const c of chunks) { const d = (c.length / total) * B.vo; if (t - B.t0 - B.pre < acc + d) { cur = c; c0 = acc; break; } acc += d; c0 = acc; }
  const ls = wrap(cur, 78, 880), rufer = B.sp[0] === 'r';
  ls.forEach((l, i) => { ctx.font = '78px Anton'; let x = 540 - ctx.measureText(l.replace(/\*/g, '')).width / 2; const y = 1450 - (ls.length - 1) * 48 + i * 96; for (const w of l.split(' ')) { const key = w.includes('*'), clean = w.replace(/\*/g, ''); txt(clean, x, y, 78, rufer ? (key ? '#ff3b45' : '#ff9a9a') : key ? '#ffcf3f' : '#fff', { align: 'left' }); ctx.font = '78px Anton'; x += ctx.measureText(clean + ' ').width; } });
}
function ruleCard(lt, cy) {
  const p = sm(lt / .2), out = sm((lt - 2.0) / .25); ctx.save(); ctx.globalAlpha = p * (1 - out); ctx.translate(540, cy); ctx.rotate(-.035); ctx.scale(1.3 - .3 * p, 1.3 - .3 * p);
  const ls = wrap(EP.rule, 96, 800); rrect(ctx, -450, -130, 900, 160 + ls.length * 112, 24, '#ffcf1f', 14); txt('REGEL ' + N, 0, -36, 62, '#8a1018', { stroke: 0 }); ls.forEach((l, i) => txt(l, 0, 74 + i * 112, 96, '#17101a', { stroke: 0 })); ctx.restore();
}
function endCard(lt) {
  const g = ctx.createRadialGradient(540, 700, 50, 540, 900, 1100); g.addColorStop(0, '#2a080e'); g.addColorStop(1, '#0a0406'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const a = (d) => (ctx.globalAlpha = cl((lt - d) / .2));
  a(0); txt('DIE', 540, 430, 170, '#fff', { stroke: 0 }); txt('DURCHSAGE', 540, 610, 170, '#ff2b3c', { stroke: 0 });
  a(.2); txt('TEIL ' + N, 540, 710, 56, '#e8dede', { stroke: 0 }); rrect(ctx, 190, 790, 700, 100, 16, '#ffcf1f', 0); txt('REGEL: ' + EP.rule, 540, 860, EP.rule.length > 20 ? 42 : 54, '#17101a', { stroke: 0 });
  a(.6); txt(EP.q, 540, 1110, 70, '#ffcf3f', { stroke: 0 }); a(1); txt(EP.ask[0], 540, 1220, 60, '#fff', { stroke: 0 }); a(1.3); txt(EP.ask[1], 540, 1305, 60, '#fff', { stroke: 0 });
  ctx.globalAlpha = 1;
}

// ---------- Kamera und Bild ----------
const HEAD = 1.36;
const parse = (s) => { if (!s) return null; const [x, pose, mimik] = s.split(','); return { x: +x, pose, mimik }; };
function frame(B, i, t) {
  const lt = t - B.t0, dur = B.t1 - B.t0, k = sm(lt / dur), x = B.x || {}, F = B.figs || {};
  for (const a of Object.values(actors)) a.mesh.visible = a.sh.visible = false;
  const setName = B.set === 'peep' ? 'hall' : B.set; for (const n in SETS) SETS[n].visible = n === setName;
  const wob = (i % 2 ? 1 : -1);
  let pb = parse(F.B), pa = parse(F.A), c = B.cam, from, to;
  const twin = x.twin && !B.line?.startsWith('Zwei') ? true : !!x.twin;
  const fx = (p, d) => (p ? p.x : d);
  const close = (px) => [[px + .05 * wob, HEAD, 2.55, px, HEAD - .17, 0], [px, HEAD, 1.95, px, HEAD - .1, 0]];
  const wide = (tx = 0, d0 = 5.2, d1 = 4.2, ty = 1.05) => [[tx + .25 * wob, 1.55, d0, tx, ty, 0], [tx, 1.5, d1, tx, ty, 0]];
  const zz = B.sp[0] === 'r' ? t : .4;
  if (c === 'closeB') [from, to] = close(fx(pb, -.5)); else if (c === 'closeA') [from, to] = close(fx(pa, .5)); else if (c === 'twinL') [from, to] = close(-.55); else if (c === 'twinR') [from, to] = close(.55);
  else if (c === 'closeZ') [from, to] = [[0, HEAD, 3.2, 0, 1.2, 0], [0, HEAD, 1.9, 0, 1.3, 0]];
  else if (c === 'door') { const dx = setName === 'flatA' ? -.25 : .25; [from, to] = [[dx - .15, 1.45, 3.4, dx, 1.3, -2], [dx, 1.45, 1.7, dx, 1.4, -2]]; pb = setName === 'flat' && pb ? { ...pb, x: -.62 } : null; pa = setName === 'flatA' && pa ? { ...pa, x: .66 } : null; }
  else if (c === 'peep') [from, to] = [[0, 1.6, -2.4, 0, 1.2, -6], [0, 1.6, -3.1, 0, 1.25, -6]];
  else if (c === 'phone' || c === 'floor') [from, to] = wide(0, 5, 4.6);
  else if (c === 'panel') [from, to] = wide(0, 4.4, 4.0);
  else if (c === 'gate') [from, to] = [[.6, 1.5, 3, 1.6, 1.3, -4], [1, 1.4, 1.4, 1.8, 1.3, -4]];
  else if (c === 'mic') [from, to] = [[0, 1.5, 3.4, .05, 1.2, -.6], [.15, 1.45, 2.5, .1, 1.25, -.8]];
  else if (c === 'sky') [from, to] = [[0, 1.3, 2.5, .2, 2.4, -4.5], [0, 1.4, 1.2, .2, 2.5, -4.5]];
  else if (c === 'two') [from, to] = wide(0, 4.4, 3.6); else [from, to] = setName === 'lift' ? wide(0, 5.0, 4.4) : wide(0, 6.0, 4.6);
  if (setName === 'lift' && (c === 'closeA' || c === 'closeB')) { from[2] = 2.4; to[2] = 2.0; }
  const sh = (x.shake ? .018 : 0) + (lt < .18 && (x.flash || x.gong || x.knock) ? .02 : 0) + (i === 0 && lt < .4 ? .035 : 0);
  const v = from.map((a, j) => lerp(a, to[j], k));
  cam.position.set(v[0] + Math.sin(t * 1.7) * .01 + Math.sin(t * 71) * sh, v[1] + Math.sin(t * 2.3) * .007 + Math.cos(t * 83) * sh, v[2]); cam.lookAt(v[3], v[4], v[5]);
  const m = B.line ? (globalThis.VOENV?.[B.vid]?.[Math.floor((t - B.t0 - B.pre) * 30)] || 0) * 1.5 : 0;
  const yellow = x.yellow || 0;
  const draw = (id, p, who, z = 0, extra = {}) => p && actor(id, person, { who, pose: p.pose, mimik: p.mimik, t, dir: p.x > 0 ? -1 : 1, mouth: (B.sp === who) ? cl(m) : 0, yellow: who === 'A' ? yellow : 0, ...extra }, p.x, z);
  draw('B', pb, 'B'); draw('A', pa, 'A');
  if (x.soldier) actor('S', person, { who: 'S', pose: 'stop', mimik: 'calm', t: 0, dir: -1, mouth: 0, yellow: .8 }, c === 'two' || c === 'wide' ? 1.3 : 1.75, c === 'gate' ? -3.2 : -2.4);
  if (twin) { const l = { x: -.55, pose: 'reach', mimik: 'scared' }, r = { x: .55, pose: 'cover', mimik: 'scared' }; draw('A', l, 'A', -.05, { mouth: B.sp === 'rA' ? cl(m) : 0, yellow: 0, dir: 1 }); draw('A2', r, 'A', -.05, { mouth: B.sp === 'A' ? cl(m) : 0, yellow: 0 }); }
  const nz = F.Z || 0;
  for (let j = 0; j < nz; j++) {
    let zx = nz === 1 ? 0 : -1.15 + (j % 4) * .75 + (j > 3 ? .35 : 0), z = setName === 'hall' ? -3.2 - (j > 3 ? 1 : 0) - hash(j) * .5 : setName === 'lift' ? -1.1 + (j > 3 ? -.05 : 0) : -1.7 - (j > 3 ? .7 : 0);
    if (setName === 'studio') { zx = (j % 2 ? 1 : -1) * (1.0 + Math.floor(j / 2) * .45); z = -1.0 - (j % 3) * .2; }
    if (setName === 'roof') z = -2.4 - (j % 2) * .4;
    if (c === 'peep') z = -6; if (c === 'closeZ' && j === 0) { zx = 0; z = 0; }
    actor('z' + j, zombie, { seed: 3 + j * 7, t: j === 0 && B.sp[0] === 'r' ? t * 2 : .4 + j }, zx, z, setName === 'lift' ? .85 : 1);
  }
  const darkOn = !!x.dark;
  red.intensity = x.shake ? (Math.sin(t * 14) > 0 ? 18 : 3) : 2.5 + Math.sin(t * 3); blue.intensity = darkOn ? 2 : 6 + Math.sin(t * 2) * 1.5;
  hallLamps.forEach((l, j) => (l.material.opacity = darkOn ? 0 : hash(Math.floor(t * 9) + j * 31) > .9 ? .1 : .5));
  liftDoors[0].position.x = -.46 - (x.open ? sm(lt / .8) * .9 : 0); liftDoors[1].position.x = .46 + (x.open ? sm(lt / .8) * .9 : 0); liftDoors.out.visible = !!x.open;
  heliM.visible = !!(x.heli || x.speaker); heliM.position.y = 3.0 + Math.sin(t * 3) * .08; speakerM.visible = !!x.speaker; speakerM.rotation.z = Math.sin(t * 2.4) * .12;
  shutter.forEach((s, j) => { const down = x.gate && /FÄLLT/.test(x.text || '') ? sm(lt / 1.6) : 0; s.position.y = 3.05 + j * .31 - down * 2.9; s.visible = s.position.y < 2.95; });
  onAirM.visible = false;
  for (let j = 0; j < 120; j++) { dp[j * 3] = -2 + hash(j * 1.3) * 4 + Math.sin(t * .4 + j) * .2; dp[j * 3 + 1] = (hash(j * 2.9) * 3 + t * .06) % 3; dp[j * 3 + 2] = -2 + hash(j * 4.7) * 3.5; } dg.attributes.position.needsUpdate = true;
  R.render(sc, cam); ctx.drawImage(R.domElement, 0, 0);
  // Licht und Nachbearbeitung
  if (darkOn) { const g = ctx.createRadialGradient(540, 1000, 150, 540, 1000, 1000); g.addColorStop(0, 'rgba(4,2,14,.45)'); g.addColorStop(1, 'rgba(2,0,8,.93)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  const vg = ctx.createRadialGradient(540, 930, 420, 540, 960, 1180); vg.addColorStop(0, 'rgba(10,0,10,0)'); vg.addColorStop(1, 'rgba(10,0,10,.8)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if (c === 'peep') { ctx.save(); ctx.fillStyle = '#050205'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(540, 900, 500, 0, TAU, true); ctx.fill(); ctx.lineWidth = 26; ctx.strokeStyle = '#8a6a38'; ctx.beginPath(); ctx.arc(540, 900, 500, 0, TAU); ctx.stroke(); ctx.restore(); }
  if (c === 'panel') { rrect(ctx, 260, 520 , 560, 820, 40, '#b8b4be', 14); txt(x.panel === '0' ? 'E' : x.panel, 540, 700, 150, '#ff2b3c'); ['4', '3', '2', '1', 'E', '-3'].forEach((n, j) => { const px = 420 + (j % 2) * 240, py = 830 + Math.floor(j / 2) * 170, on = (x.panel === '0' && n === 'E') || n === x.panel; ell(ctx, px, py, 70, 70, on ? '#ffcf1f' : '#e8e6ee', 10); txt(n, px, py + 26, 72, '#17101a', { stroke: 0 }); }); if (x.panel === '0') ell(ctx, 420, 1210 + Math.sin(lt * 9) * 6, 46, 62, SKIN, 10, -.4); }
  if (x.onair) { rrect(ctx, 340, 300, 400, 90, 14, '#b8101c', 8); if (Math.sin(t * 6) > -.4) ell(ctx, 385, 345, 16, 16, '#fff', 0); txt('AUF SENDUNG', 565, 364, 50, '#fff', { stroke: 0 }); }
  if (x.city) { for (let j = 0; j < 9; j++) { const bx = j * 124 - 10, top = 760 + hash(j * 5) * 420; ctx.fillStyle = '#140c1e'; ctx.fillRect(bx, top, 118, H - top); let n = 0; for (let yy = top + 26; yy < H - 60; yy += 74) for (let xx = bx + 18; xx < bx + 100; xx += 46) { const on = lt > hash(j * 31 + n++ * 7) * 2.1; ctx.fillStyle = on ? '#ffd25a' : '#261a34'; ctx.fillRect(xx, yy, 24, 38); } } }
  if (x.phone) phone(x.phone, lt, x.ring);
  if (x.paper) paper(x.paper, lt);
  if (x.breath) for (const px of [330, 750]) txt('…', px, 560, 90, '#cfe8ff');
  if (x.knock && lt < 1.6) { const n = lt < .25 ? 1 : lt < .7 ? 2 : 3; for (let j = 0; j < n; j++) txt('KLOPF', 540 + (j - 1) * 250, (x.text ? 760 : 420) + (j % 2) * 90, 100, '#ffcf3f'); }
  if (x.ring && !x.phone) txt('BRRR', 540, 500, 120, '#ffcf3f');
  if (x.flash && lt < .15) { ctx.fillStyle = `rgba(255,245,220,${.7 * (1 - lt / .15)})`; ctx.fillRect(0, 0, W, H); }
}
window.TOTAL = TL.total;
window.draw = (t) => {
  ctx.globalAlpha = 1;
  if (t >= TL.end) endCard(t - TL.end);
  else {
    let i = 0; while (i + 1 < TL.beats.length && t >= TL.beats[i + 1].t0) i++; const B = TL.beats[i], x = B.x || {}, lt = t - B.t0;
    frame(B, i, t);
    const hookEnd = TL.hookEnd;
    if (t < hookEnd) { const p = 1.25 - .25 * sm(t / .14); ctx.save(); ctx.translate(540, 340); ctx.scale(p, p); const size = Math.min(128, 1500 / Math.max(EP.hook[0].length, EP.hook[1].length) * 1.15); txt(EP.hook[0], 0, 0, size, '#fff'); txt(EP.hook[1], 0, size * 1.14, size, '#ff3b3b'); ctx.restore(); }
    else { txt(EP.time, 40, 250, 72, '#ffcf3f', { align: 'left' }); txt({ flat: 'WOHNUNG 4B', flatA: 'WOHNUNG 4C', hall: 'FLUR 4. STOCK', peep: 'FLUR 4. STOCK', lift: 'AUFZUG', roof: 'DACH', garage: 'TIEFGARAGE', studio: 'SENDERAUM' }[B.set], 40, 296, 34, '#fff', { align: 'left' }); rrect(ctx, 660, 196, 380, 62, 12, 'rgba(255,207,31,.95)', 5); txt('REGEL ' + N, 850, 243, 44, '#17101a', { stroke: 0 }); }
    if (t >= hookEnd && t < hookEnd + 2.3) ruleCard(t - hookEnd, x.phone || x.paper ? 1290 : 560);
    else {
      const big = x.rehook || (x.after && lt > B.vo * .7 ? x.after : null) || x.text;
      if (big && t >= hookEnd) { const s = x.rehook || x.after ? 100 : 80, col = x.rehook || x.after ? '#ff3b45' : '#ffcf3f'; const ls = wrap(big, s, 900); const p = 1.2 - .2 * sm(lt / .15); ctx.save(); ctx.translate(540, x.phone || x.paper ? 330 : 440); ctx.scale(p, p); ls.forEach((l, j) => txt(l, 0, j * s * 1.15, s, col)); ctx.restore(); }
    }
    subs(B, t);
    if (lt < .07 && t > .1) { ctx.fillStyle = `rgba(255,220,220,${.22 * (1 - lt / .07)})`; ctx.fillRect(0, 0, W, H); }
    if (t > TL.end - .35) { ctx.fillStyle = `rgba(0,0,0,${cl((t - TL.end + .35) / .35)})`; ctx.fillRect(0, 0, W, H); }
  }
};
window.READY = true;
