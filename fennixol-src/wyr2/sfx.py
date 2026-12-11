import json,numpy as np,soundfile as sf,subprocess
R=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./rounds.js');console.log(JSON.stringify({R:window.ROUNDS,T:window.TOTAL}))"]));ROUNDS=R['R'];TOT=R['T'];SR=48000;N=int((TOT+.2)*SR)
vo=np.zeros(N)
for r in ROUNDS:
    a,s=sf.read('assets/%s.wav'%r['voice']);p=int(r['v0']*SR);vo[p:p+len(a)]+=a[:N-p]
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
def sneeze(): x=noise(.55,700,6500);return x*env(len(x),.02,7)
def achoo_baby():
    t=tt(.28);v=sweep(1100,620,.28)+.4*sweep(2200,1240,.28);return (v*.7+noise(.28,2000,9000)*.5)*env(len(t),.015,11)
def pop(f=700): x=sweep(f,f*2.2,.09);return x*env(len(x),.003,35)
def ding(f=1320):
    t=tt(.7);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*env(len(t),.003,6)
def buzz():
    t=tt(.4);return np.sign(np.sin(2*np.pi*140*t))*env(len(t),.005,5)*.5
def riser(d,f0=180,f1=1400):
    t=tt(d);k=t/d;return (sweep(f0,f1,d)*.6+noise(d,800,7000)*.4)*k**2
def heart(): x=sweep(75,45,.16)*env(int(.16*SR),.005,18);return np.concatenate([x,np.zeros(int(.09*SR)),x*.7])
def boing(): t=tt(.5);return np.sin(2*np.pi*np.cumsum(220+120*np.sin(2*np.pi*14*t)+200*t)/SR)*env(len(t),.01,6)

def tick(f=2640): x=sweep(f,f*.95,.05);return x*env(len(x),.001,60)
def swoosh(): return whoosh(.25,400,5000)
for i,r in enumerate(ROUNDS):
    if i>0: add(r['t0']-.02,swoosh(),.45)
    add(r['v0']+.35,pop(600),.4);add(r['v0']+r['b']['s']+.35,pop(760),.4)
    t=r['tick0']
    while t<r['rev']-.1: add(t,tick(),.9);t+=.42
    add(r['rev'],ding(1320),.5);add(r['rev'],boom(.35),.3);add(r['rev']+.1,pop(900),.35)
k=int(.04*SR);e=np.convolve(np.abs(vo),np.ones(k)/k,'same');duck=1-.4*np.clip(e/.06,0,1)
mix=vo/np.abs(vo).max()*.9+fx*duck*.45
sf.write('mix_raw.wav',np.tanh(mix*1.05),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.75:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
