#!/usr/bin/env python3
"""Teil 3: liest Stimmen aus assets/t3/<id>.mp3, baut SFX synthetisch, mischt out/audio.wav und schreibt assets/lip.js.
Zeitquelle: timeline.js (per node nach out/timeline.json exportiert)."""
import json, subprocess, os, numpy as np
from scipy.signal import butter, lfilter

SR = 44100
os.makedirs('out', exist_ok=True)
subprocess.run(['node', '-e', "require('fs').writeFileSync('out/timeline.json',JSON.stringify(require('./timeline.js')))"], check=True)
TL = json.load(open('out/timeline.json'))
DUR = TL['DUR']; N = int((DUR + 0.5) * SR)
rng = np.random.default_rng(7)

def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

def bp(x, lo, hi, order=2):
    b, a = butter(order, [lo / (SR / 2), hi / (SR / 2)], btype='band'); return lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = butter(order, f / (SR / 2)); return lfilter(b, a, x)
def hp(x, f, order=2):
    b, a = butter(order, f / (SR / 2), btype='high'); return lfilter(b, a, x)
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def env(n, a, r):
    t = np.arange(n) / SR; return np.minimum(t / max(a, 1e-4), 1) * np.exp(-t / r)

mix = np.zeros(N, dtype=np.float32)
def put(sig, t, gain=1.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if i < N and j > i: mix[i:j] += (sig[:j - i] * gain).astype(np.float32)

# ---------- Stimmen ----------
lip = {}
for L in TL['LINES']:
    x = load(f"assets/t3/{L['file']}.mp3")
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    # Lip-Huellkurve (30 fps)
    hop = SR // 30; n = len(x) // hop
    e = np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2)) for i in range(n)])
    e = np.clip(e / (np.percentile(e, 95) + 1e-9), 0, 1)
    e = np.convolve(e, [.25, .5, .25], mode='same')
    lip[L['id']] = [round(float(v), 2) for v in e]
    g = 1.0
    if L['who'] == 's':   # Radio: Bandpass + leichte Verzerrung + Rauschen
        x = np.tanh(2.2 * bp(x, 350, 3400)) * 0.8
        x = x + 0.05 * bp(noise(len(x) / SR), 800, 5000)
    if L['who'] == 'r':   # hinter der Tuer: dumpfer, Hall; im Hook (t=0) lauter und offen
        if L['t'] < 1:
            x = x * 1.0
        else:
            x = lp(x, 2600)
            d = int(.09 * SR); x = x + 0.35 * np.concatenate([np.zeros(d, np.float32), x[:-d]]); g = 0.8
    if L['who'] == 'b':   # innerer Monolog: etwas Raum, ganz leichter Hall
        d = int(.05 * SR); x = x + 0.12 * np.concatenate([np.zeros(d, np.float32), x[:-d]])
    put(x, L['t'], g)
json.dump(lip, open('out/lip.json', 'w'))
open('assets/lip.js', 'w').write('window.LIP=' + json.dumps(lip) + ';')

# ---------- Effekte ----------
voice_only = mix.copy(); mix[:] = 0

def thump(t, gain=1.0, f0=60):
    n = int(.7 * SR); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * (f0 + 90 * np.exp(-tt * 25)) * tt) * np.exp(-tt * 9)
    s += 0.6 * lp(noise(.7), 500)[:n] * np.exp(-tt * 22)
    put(s, t, gain)

def knock(t, gain=1.0):
    n = int(.25 * SR); tt = np.arange(n) / SR
    s = lp(noise(.25), 900)[:n] * np.exp(-tt * 30) + np.sin(2 * np.pi * 120 * tt) * np.exp(-tt * 28)
    put(s * 1.4, t, gain)

def scratch(t, d, gain=.5):
    x = hp(noise(d), 1500); m = (np.sin(np.arange(len(x)) / SR * 2 * np.pi * rng.uniform(7, 11)) > 0.2).astype(np.float32)
    put(x * m * np.hanning(len(x)), t, gain)

def bark(t, gain=.3, f=420):
    n = int(.28 * SR); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * (f - 120 * tt / .28) * tt) * np.exp(-tt * 9) + 0.7 * bp(noise(.28), 350, 1400)[:n] * np.exp(-tt * 10)
    put(lp(s, 2500), t, gain); put(lp(s, 2000), t + .34, gain * .8)

def whoosh(t, d, gain=.5, rev=False):
    x = bp(noise(d), 300, 6000); w = np.hanning(len(x)) ** 2
    if rev: w = np.linspace(0, 1, len(x)) ** 2
    put(x * w, t, gain)

def hit(t, gain=1.0):
    thump(t, gain, 48); put(hp(noise(.4), 2000) * env(int(.4 * SR), .001, .08), t, .35 * gain)

# Hook (0-3.4): Klopfen an der Tuer, laut, plus Anstieg zum Schnitt
for k in [0.03, 0.95, 1.85, 2.75]: knock(k, 1.0)
whoosh(2.7, .7, .55, rev=True); hit(3.4, 1.0)
# Uhr: leises Ticken ab Story-Start
for s in np.arange(4.0, 54.4, 1.0):
    put(bp(noise(.03), 1500, 4000) * env(int(.03 * SR), .001, .006), s, .22)
# Herzschlag: schneller gegen Ende
t = 3.6
while t < 51.4:
    bpm = 62 + 50 * max(0, (t - 28) / 24); per = 60 / bpm
    thump(t, .16, 50); thump(t + .17, .11, 46); t += per
# Grundrauschen / Rumpeln
amb = lp(noise(DUR + .5), 180) * 0.18 + lp(noise(DUR + .5), 900) * 0.012
put(amb.astype(np.float32), 0, 1.0)
# Hubschrauber: Rotor-Wummern, entfernt sich ab 22.7
tt = np.arange(int(27 * SR)) / SR
rot = (np.sin(2 * np.pi * 11 * tt) > 0.4) * lp(noise(27), 220) * 3
vol = np.where(tt < 22.7, 1.0, np.clip(1 - (tt - 22.7) / 4.5, 0, 1)); put((rot * vol * .12).astype(np.float32), 0, 1.0)
# Hunde, Autoalarm, Sirene in der Ferne
for b_, f in [(7.0, 430), (13.2, 380), (26.5, 450), (32.5, 400), (46.0, 420)]: bark(b_, .26, f)
tt = np.arange(int(5 * SR)) / SR; alarm = np.sin(2 * np.pi * (800 + 500 * (np.sin(2 * np.pi * 2.5 * tt) > 0)) * tt) * 0.06
put(lp(alarm, 2500), 29.6, 1.0)
tt = np.arange(int(18 * SR)) / SR; sir = np.sin(2 * np.pi * (700 + 250 * np.sin(2 * np.pi * .35 * tt)) * tt) * 0.012 * np.minimum(tt / 3, 1)
put(lp(sir, 1800), 3.5, 1.0)
# Schlafzimmertuer: Schlaege und Kratzen (15-19 Uhr), danach Stille
for k in [15.4, 16.2, 16.7, 17.3, 18.0, 18.5]: knock(k, .75)
scratch(15.0, 3.6, .22)
# Radio-Rauschen unter der Durchsage
put((bp(noise(5.6), 600, 6000) * 0.05 * np.hanning(int(5.6 * SR))).astype(np.float32), 22.4, 1.0)
put(hp(noise(.2), 1500) * env(int(.2 * SR), .001, .03), 22.6, .3)
# Klinke (45-47) als knarzendes Quietschen
n = int(2.0 * SR); tt = np.arange(n) / SR; sq = np.sin(2 * np.pi * (700 + 350 * tt / 2) * tt + 6 * np.sin(2 * np.pi * 9 * tt)) * 0.08 * (0.5 + 0.5 * np.sin(2 * np.pi * 3 * tt))
put(lp(sq, 3000).astype(np.float32), 45.0, 1.0)
scratch(45.4, 1.6, .25)
# Ganz leises Fluestern der Rufer vor dem Ende
# Stille 50.8-51.4 (Spannung), dann Stuhl faellt, Tuer knarzt, Hit + Drohnen
whoosh(51.1, .35, .5); thump(51.4, 1.0, 55); knock(51.5, 1.0)
n = int(2.6 * SR); tt = np.arange(n) / SR; cr = np.sin(2 * np.pi * (180 - 90 * tt / 2.6) * tt + 10 * np.sin(2 * np.pi * 11 * tt)) * 0.12
put(lp(cr, 1200) * np.hanning(n) ** .5, 51.8, 1.0)
tt = np.arange(int(3 * SR)) / SR; dr = (np.sin(2 * np.pi * 43 * tt) + .5 * np.sin(2 * np.pi * 61 * tt)) * np.linspace(0, 1, len(tt)) ** 2 * .6
put(dr.astype(np.float32), 51.5, 1.0)
hit(53.0, .9)

# ---------- Mischen: Stimme zuerst, Effekte absenken unter Sprache ----------
sfx = mix.copy()
env_v = np.abs(voice_only); env_v = lp(env_v, 8); env_v = np.clip(env_v / 0.25, 0, 1)
duck = 1 - 0.45 * env_v
out = voice_only * 1.0 + sfx * duck * 0.9
# Ausblenden an den Enden
out[:int(.01 * SR)] *= 0
out = out[:int(DUR * SR)]
fade = int(.15 * SR); out[-fade:] *= np.linspace(1, 0, fade)
# Normalisieren auf ca. -16 LUFS-aehnlich (Spitze -1 dB)
out = out / (np.max(np.abs(out)) + 1e-9) * 0.89
import wave
w = wave.open('out/audio.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
rms = np.sqrt(np.mean(out ** 2)); print('audio ok dauer', len(out) / SR, 'rms dB', 20 * np.log10(rms + 1e-9), 'peak', np.max(np.abs(out)))
