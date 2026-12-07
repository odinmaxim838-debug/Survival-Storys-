// SONG — Ton für Nacht 7. Stimme + Effekte, alles aus score.js. Mit Sound-Check gegen die Sprechzeiten.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const S = require('./score');
const { DURATION, ev, B } = S;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const voice = bus(), drone = bus(), fx = bus(), hits = bus(), stat = bus(), verb = bus(), water = bus();
const get = (id) => B.find((b) => b.id === id);
const addLR = (b, x, t, g) => { if (x && x.L) b.addStereo(x.L, x.R, t, g); else b.addMono(x, t, g); };
const LOUD = [];
const loud = (name, t, len) => LOUD.push([t, len, name]);

for (const b of B) if (b.file) MIX.loadAudio(path.join(__dirname, b.file), { at: b.t0, length: DURATION }).mixInto(voice, 1);

// Drone: dunkel, ab der Hand tiefer
const k04 = get('k04'), k05 = get('k05'), k07 = get('k07'), k10 = get('k10'), k12 = get('k12'), k13 = get('k13');
const segs = [[0, DURATION, [26, 38, 45]], [k10.t0, DURATION, [25, 37, 44, 49]]];
for (const [t0, t1, notes] of segs) for (const m of notes) addLR(drone, I.padNote(m, t1 - t0 + 0.4, { cutoff: m < 40 ? 420 : 900, attack: 0.4, release: 0.6, detune: 0.2 }), t0, m < 40 ? 0.26 : 0.08);
const roar = (len, seed) => I.noiseSweep(len, 900, 500, { q: 0.5, seed, shape: () => 1 });
// Handy: Vibration + Ping nach dem ersten Satz, Schlag bei "Aber ich bin schon da"
fx.addMono(I.bell(1568, 0.3, 1.2, 1.0), 0.02, 0.3); stat.addMono(I.noiseSweep(0.5, 180, 180, { q: 4, seed: 61, shape: (u) => Math.abs(Math.sin(u * 90)) }), 0.05, 0.12);
hits.addMono(I.subBoom(1.6, 55, 26), ev.da, 0.9); hits.addMono(I.thud(80, 0.16, 8), ev.da, 0.8); loud('da', ev.da, 0.3);
// Treppe: Wasser donnert, Schritte
water.addMono(roar(k04.t1 - k04.t0 + 0.3, 81), k04.t0, 0.5);
stat.addMono(I.noiseSweep(0.5, 3000, 600, { q: 0.6, seed: 62 }), k04.t0 - 0.05, 0.5);
for (let t = k04.t0 + 0.2; t < k04.t1; t += 0.22) hits.addMono(I.woodTick(0.3), t, 0.35);
// Dorfstraße: Regen + Wind
stat.addMono(I.noiseSweep(get('k05').t1 - k05.t0 + 0.2, 5200, 4800, { q: 0.7, seed: 83, shape: () => 1 }), k05.t0, 0.07);
for (let t = k05.t0 + 0.1; t < ev.window - 0.4; t += 0.26) { if (!S.speech.some(([a, e]) => t > a - 0.05 && t < e + 0.05)) hits.addMono(I.woodTick(0.3), t, 0.25); }
// Fenster leuchtet
hits.addMono(I.subBoom(1.4, 60, 24), ev.window, 0.8); fx.addMono(I.bell(660, 0.3, 1.5, 1.0), ev.window, 0.2); loud('Fenster', ev.window, 0.4);
// Küche: leises Tropfen
const k06 = get('k06'); for (let t = k06.t0 + 0.3; t < k13.t0; t += 0.9) if (!S.speech.some(([a, e]) => t > a - 0.05 && t < e + 0.05)) fx.addMono(I.bell(2200, 0.05, 0.5, 0.5), t, 0.1);
// Striche: Kratzen
const k07b = get('k06'); for (let i = 0; i < 14; i++) { const t = k07b.t0 + 0.1 + i * 0.1; if (!S.speech.some(([a, e]) => t > a - 0.05 && t < e + 0.05)) stat.addMono(I.noiseSweep(0.07, 5000, 3000, { q: 2, seed: 90 + i }), t, 0.25); }
// Spiegelung
hits.addMono(I.subBoom(1.8, 52, 22), ev.shadow, 1.0); hits.addMono(I.thud(70, 0.18, 10), ev.shadow, 0.9); loud('Schatten', ev.shadow, 0.4);
// Ertrunken
hits.addMono(I.subBoom(2.0, 55, 22), ev.drown, 1.0); water.addMono(roar(1.4, 85), ev.drown, 0.4); hits.addMono(I.thud(60, 0.2, 11), ev.drown, 0.9); loud('ertrunken', ev.drown, 0.4);
// Uhr springt
stat.addMono(I.noiseSweep(0.35, 4000, 300, { q: 0.6, seed: 76 }), ev.clockJump, 0.8); hits.addMono(I.thud(70, 0.1, 9), ev.clockJump, 0.6); loud('Uhr', ev.clockJump, 0.3);
// Wasser im Raum
water.addMono(roar(DURATION - ev.flood, 86), ev.flood, 0.5);
hits.addMono(I.subBoom(2.4, 55, 22), ev.flood, 1.0); hits.addMono(I.thud(75, 0.2, 14), ev.flood, 0.9); loud('Flut', ev.flood, 0.4);
for (const t of S.heart) hits.addMono(I.heartbeat(), t, 0.7);
{ const p = I.bell(440, 2.0, 1.6, 1.5); fx.addMono(p, k13.t0, 0.12); verb.addMono(p, k13.t0, 0.25); }


// Nacht 7: Extra-Effekte (in Sprechpausen direkt nach dem Wort)
{ const aft = (seg, d = 0.04) => seg[1] + d;
  const tot = aft(get('k02').segs[0]); hits.addMono(I.subBoom(1.8, 52, 24), tot, 1.0); hits.addMono(I.thud(70, 0.18, 10), tot, 0.9); loud('tot', tot, 0.4);
  fx.addMono(I.bell(880, 0.25, 1.4, 1.0), 0.03, 0.22);
  const hk = aft(get('k07').segs[1]); hits.addMono(I.subBoom(1.6, 48, 24), hk, 0.9); stat.addMono(I.noiseSweep(0.4, 4200, 500, { q: 0.7, seed: 71 }), hk, 0.5); loud('helme', hk, 0.4);
  const hm = aft(get('k10').segs[0]); hits.addMono(I.subBoom(1.4, 50, 22), hm, 0.8); loud('helm', hm, 0.3);
  for (let i = 0; i < 9; i++) { const tt = get('k07').t0 + 0.08 * i; if (!S.speech.some(([a, e]) => tt > a - 0.05 && tt < e + 0.05)) hits.addMono(I.woodTick(0.3), tt, 0.3); }
}
// ---------- Sound-Check ----------
const clash = [];
for (const [t, len, name] of LOUD) for (const [a, e] of S.speech) if (t < e - 0.02 && t + len * 0.5 > a + 0.02) clash.push(`${name} @ ${t.toFixed(2)}s überlagert Sprache ${a.toFixed(2)}–${e.toFixed(2)}`);
console.log(clash.length ? 'SOUND-CHECK ✗\n  ' + clash.join('\n  ') : `SOUND-CHECK ✓  ${LOUD.length} laute Effekte, keiner liegt auf gesprochenem Text`);

const stems = { voice, drone, fx, hits, stat, water, verb: reverb(verb, { room: 0.85, damp: 0.4 }) };
MIX.duck([stems.drone, stems.water], voice, { depth: 0.55, attack: 0.02, release: 0.3, threshold: 0.03 });
const GAIN = { voice: 1.5, drone: 0.9, fx: 0.7, hits: 0.42, stat: 0.5, water: 0.6, verb: 0.8 };
const mix = MIX.mixdown(stems, GAIN, { stemDir: null });
MIX.highpass(mix, 25); MIX.fadeOut(mix, DURATION - 0.7, DURATION);
const M = MIX.master(mix, 0.6, undefined, { lufs: -13 });
MIX.writeWav(path.join(__dirname, 'out', 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s, ${M.lufs.toFixed(1)} LUFS)`);
