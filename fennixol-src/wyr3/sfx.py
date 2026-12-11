import json,numpy as np,soundfile as sf,subprocess
TM=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./timing.js');console.log(JSON.stringify(window.TIMING))"]));TOT=TM['total'];L={l['id']:l for l in TM['lines']}
SR=48000;N=int((TOT+.2)*SR)
vo,_=sf.read('vo.wav');vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
vo=np.repeat(vo[:,None],1,1)[:,0]
import scipy.signal as ss
if _!=SR: vo=ss.resample_poly(sf.read('vo.wav')[0],SR,_)[:N];vo=np.pad(vo,(0,N-len(vo)))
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
WIN=L['win']['start'];D35=L['day35']['start'];YR=L['year']['start'];PU=L['punch']['start']
add(0,pop(600),.4);add(.12,pop(760),.4)
add(L['cta']['start'],boom(.4),.4);add(L['cta']['start']+.05,whoosh(.3),.4)
t=1.0
while t<WIN-.05: add(t,tick(),.8);t+=1.0
add(WIN,whoosh(.4),.6);add(WIN,boom(.5),.35)
t=WIN+.2
while t<WIN+2.5: add(t,tick(3000),.3);t+=.09
add(D35,riser(2.1),.35);add(D35+2.1,ding(1320),.6);add(D35+2.1,coin(),.5)
add(YR,riser(3.3,200,2200),.4)
for i in range(6): add(YR+3.3+i*.07,coin(),.35)
add(YR+3.3,boom(.7),.5);add(YR+3.45,boom(.35),.4)
add(PU,whoosh(.3),.5);add(PU+.25,pop(500),.4);add(PU+.5,pop(700),.4)
add(PU+2.55,whoosh(.35),.5);add(PU+2.7,ding(1320),.4)
k=int(.04*SR);e=np.convolve(np.abs(vo),np.ones(k)/k,'same');duck=1-.4*np.clip(e/.06,0,1)
mix=vo/np.abs(vo).max()*.9+fx*duck*.45
sf.write('mix_raw.wav',np.tanh(mix*1.05),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-14:TP=-2:LRA=11 -ar 48000 -ac 2 mix.wav',shell=True,check=True)
