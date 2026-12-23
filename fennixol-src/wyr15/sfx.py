import json,numpy as np,soundfile as sf,subprocess
TM=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./timing.js');console.log(JSON.stringify(window.TIMING))"]));TOT=TM['total'];L={l['id']:l for l in TM['lines']}
SR=48000;N=int((TOT+.2)*SR)
import scipy.signal as ss
v,vs=sf.read('vo.wav');vo=ss.resample_poly(v,SR,vs)[:N];vo=np.pad(vo,(0,N-len(vo)))
fx=np.zeros(N);rg=np.random.default_rng(3)
def add(t,a,g=1):
    p=int(t*SR);a=a[:max(0,N-p)];fx[p:p+len(a)]+=a*g
tt=lambda d:np.arange(int(d*SR))/SR
def band(x,lo,hi):
    f=np.fft.rfft(x);fr=np.fft.rfftfreq(len(x),1/SR);f*=1/(1+(lo/(fr+1))**4)/(1+(fr/hi)**4);y=np.fft.irfft(f,len(x));return y/(np.abs(y).max()+1e-9)
noise=lambda d,lo,hi:band(rg.standard_normal(int(d*SR)),lo,hi)
def sweep(f0,f1,d):
    t=tt(d);f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/SR)
def env(n,a=.01,k=5):
    t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t*k)
def boom(d=1.1): x=sweep(110,30,d);n=noise(d,20,600);return (x+n*.7)*env(len(x),.004,4)
def whoosh(d=.45,lo=300,hi=3500):
    x=noise(d,lo,hi);return x*np.sin(np.pi*tt(d)[:len(x)]/d)**2
def pop(f=700): x=sweep(f,f*2.2,.09);return x*env(len(x),.003,35)
def ding(f=1320):
    t=tt(.7);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*env(len(t),.003,6)
def tick(f=2640): x=sweep(f,f*.95,.05);return x*env(len(x),.001,60)
def riser(d,f0=180,f1=1400):
    t=tt(d);k=t/d;return (sweep(f0,f1,d)*.6+noise(d,800,7000)*.4)*k**2
def coin(): return (ding(1760)*.6+ding(2350)*.4)[:int(.35*SR)]
S=lambda i:L[i]['start'];E=lambda i:L[i]['end'];WD=lambda i,k:L[i]['words'][k]
import os
SD='../assets/sfx/'
def ld(n):
    x,sr=sf.read(SD+n+'.wav')
    if x.ndim>1:x=x.mean(1)
    if sr!=SR:x=ss.resample_poly(x,SR,sr)
    return x
FX={n:ld(n) for n in ['bass-impact','among-us-sus','riser','whoosh-swish','whoosh-large','camera-flash','glitch','pop-1','pop-2','click','money','bell-ding']}
def sfx(t,n,g=.5,dur=None):
    a=FX[n]
    if dur: a=a[:int(dur*SR)]
    add(t,a,g)
def riser_end(tend,d=2.5,g=.45):
    a=FX['riser'];a=a[:int(d*SR)] if len(a)>d*SR else a
    add(max(0,tend-len(a)/SR),a,g)
# --- hook: bass impact on first frame, pops for the two cards
sfx(0.02,'bass-impact',.7);sfx(.45,'pop-1',.35);sfx(1.2,'pop-2',.35)
def at(i,k):return L[i]['words'][k]['s']
PU=S('pun');OUT=E('pun')+.5
# --- CTA (gross, nur 1 s)
sfx(S('cta'),'bell-ding',.5);sfx(S('cta')+.02,'whoosh-swish',.3)
# --- RE-HOOK 1 (Sekunde ~4.6): "Round two gets personal." + Mikro-Hook "Wait for the number."
sfx(S('rh1')-.03,'whoosh-swish',.4);sfx(S('rh1'),'pop-1',.4);sfx(at('rh1',5)-.05,'pop-2',.4)
def reveal(ws,qs):
    t=max(qs+.2,ws-3)
    while t<ws-.05: add(t,tick(2640 if ws-t>1.5 else 3300),.5 if ws-t>1.5 else .7);t+=1.0
    riser_end(ws+.05,1.8,.3);sfx(ws,'whoosh-swish',.4);sfx(ws+.05,'among-us-sus',.4)
reveal(S('r1w'),0.05)
# --- RE-HOOK 2 (Uebergang Aufloesung 1 -> Runde 2): Musterbruch Zoom-Punch/Glitch + Bruecke
q2=S('br')-.05
sfx(q2-.4,'whoosh-large',.5);sfx(q2,'glitch',.45);sfx(q2+.02,'bass-impact',.55);sfx(q2+.35,'pop-1',.35)
sfx(at('r2q',7)-.1,'pop-2',.4)
reveal(S('r2w'),S('r2q'))
# Gag-Aufloesung: pro Seite ein Pop (Zeichnung poppt auf) + Slide-Whistle-artiger Sweep, kein Counter
for w,ks in [('r1w',[0,5]),('r2w',[0,6])]:
    for j,k in enumerate(ks):
        sfx(at(w,k)-.05,'pop-1' if j==0 else 'pop-2',.5);sfx(at(w,k)-.02,'whoosh-swish',.25)
sfx(at('r1w',5)+.05,'camera-flash',.25);sfx(at('r2w',6)+.05,'camera-flash',.25)
for w in ['r1w','r2w']: sfx(E(w)-.45,'pop-2',.3)
# --- RE-HOOK 3 (~26 s): "Now pick your side." Riser/Spannungspause vor der Pointe
sfx(S('rh3')-.03,'whoosh-swish',.4);sfx(S('rh3'),'pop-1',.4);sfx(at('rh3',4)-.05,'pop-2',.4)
riser_end(PU-.02,1.8,.3)
# punchline: zwei Reihen, grosse Frage, Kommentare
for k,n in [(0,'pop-1'),(3,'pop-2'),(6,'pop-1')]: sfx(at('pun',k)-.05,n,.4)
sfx(at('pun',10)-.05,'bell-ding',.45);sfx(at('pun',10)+.05,'whoosh-swish',.3)
sfx(OUT-.25,'whoosh-large',.5);sfx(OUT+.3,'bell-ding',.45)
k=int(.04*SR);e=np.convolve(np.abs(vo),np.ones(k)/k,'same');duck=1-.4*np.clip(e/.06,0,1)
# music bed (ducked under speech)
import subprocess as sp
sp.run(['python3','../assets/music/bed.py','../assets/music/dust-collector-slowed.mp3',str(round(TOT+.2,2)),'bed.wav','47','-34'],check=True)
bd,bs=sf.read('bed.wav')
if bd.ndim>1:bd=bd.mean(1)
bd=ss.resample_poly(bd,SR,bs)[:N];bd=np.pad(bd,(0,N-len(bd)))
mduck=1-.35*np.clip(e/.05,0,1)
mix=vo/np.abs(vo).max()*.9+fx*duck*.45+bd*mduck*1.0
sf.write('mix_raw.wav',np.tanh(mix*1.05),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-14:TP=-2:LRA=11 -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('mix ok',TOT)
