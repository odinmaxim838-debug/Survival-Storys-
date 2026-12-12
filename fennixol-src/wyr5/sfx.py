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
S=lambda i:L[i]['start'];E=lambda i:L[i]['end']
add(0,pop(600),.4);add(.12,pop(760),.4)
add(S('cta'),boom(.4),.4);add(S('cta')+.05,whoosh(.3),.4)
# per round: countdown ticks (1/s, faster in last 3 s), reveal boom, riser while counting, coins at crossing
rounds=[('hook','r1w'),('r2q','r2w'),('r3q','r3w')]
for qi,(q,w) in enumerate(rounds):
    q0=0.05 if qi==0 else S(q)-.05
    if qi>0: add(q0,whoosh(.4),.5);add(q0+.05,boom(.45),.4)
    ws=S(w);t=q0+1.0
    while t<ws-.05: add(t,tick(2640 if ws-t>3 else 3300),.8 if ws-t>3 else 1.0);t+=1.0
    add(ws,whoosh(.4),.6);add(ws,boom(.5),.4)
add(S('r1w')+2.6,sweep(400,80,.5),.5);add(S('r1x')+1.9,boom(.7),.5);add(S('r1x')+1.9,ding(660),.4)
for i in range(3):add(S('r2w')+1.35+i*.35,ding(880-i*120),.25)
add(S('r2w')+3.55,pop(900),.4);[add(S('r2w')+3.55+i*.12,pop(800+i*60),.25) for i in range(5)];add(S('r2w')+4.1,ding(1320),.5)
add(S('r3w')+2.7,boom(.9),.8);add(S('r3w')+2.7,whoosh(.3),.5)
add(S('r3x'),sweep(300,90,.6),.4);add(S('r3x')+2.9,boom(.7),.5);add(S('r3x')+2.9,ding(660),.4)
PU=S('pun')
[add(PU+d,pop(500+i*80),.4) for i,d in enumerate([.1,1.5,2.9,4.2])];add(PU+6.95,boom(.8),.55);add(PU+6.95,whoosh(.3),.5)
OUT=E('pun')+.8;add(OUT,whoosh(.35),.5);add(OUT+.3,ding(1320),.4)
k=int(.04*SR);e=np.convolve(np.abs(vo),np.ones(k)/k,'same');duck=1-.4*np.clip(e/.06,0,1)
mix=vo/np.abs(vo).max()*.9+fx*duck*.45
sf.write('mix_raw.wav',np.tanh(mix*1.05),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-14:TP=-2:LRA=11 -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('mix ok',TOT)
