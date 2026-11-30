import json,numpy as np,soundfile as sf,subprocess
T=json.load(open('timing.json'));L={l['id']:l for l in T['lines']}
vo,vsr=sf.read('vo.wav');SR=48000;N=int(T['total']*SR)
vo=np.interp(np.arange(N)/SR,np.arange(len(vo))/vsr,vo)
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
cut=lambda i:L[i]['start']-.18
# hook sneeze
add(0,riser(.28,300,1800),.5);add(.28,sneeze(),1);add(.28,boom(),1);add(.35,whoosh(.9,150,2500),.7)
for i in 'bcefghijlmn': add(cut(i)-.12,whoosh(.3),.28)
for k in range(8): add(2.7+k*.27,pop(350+k*70),.22)
add(L['c']['start'],riser(1.7,200,1300),.3);add(L['d']['start'],buzz(),.35)
add(cut('e'),riser(.35,100,500),.5);add(cut('e')+.35,boom(1.4),1);add(cut('e')+.35,noise(.9,400,5000)*env(int(.9*SR),.003,5),.6);add(cut('e')+.5,whoosh(1.2,200,2000),.6)
add(cut('f'),noise(cut('g')-cut('f'),150,700)*.5,.18)
g=L['g'];add(g['start']+(g['end']-g['start'])*.62,boom(.5),.4)
h=L['h'];add(h['start']+(h['end']-h['start'])*.58,ding(),.3)
add(L['i']['start'],ding(990),.18);add(L['j']['start']+1.3,boing(),.4)
for k,t in enumerate([23.7,24.2,24.6,24.9]): add(t,heart(),.7)
add(23.7,riser(1.45,150,1900),.55)
add(25.2,sneeze(),1);add(25.2,boom(1.5),1);add(25.25,whoosh(1,100,3000),.7)
add(L['l']['start'],ding(660),.35);add(L['l']['start']+1.1,sweep(900,250,1.0)*env(int(SR),.05,1.5),.28)
fs=L['l']['start']+1.1;w=cut('n')-fs;x=noise(w,200,3000);add(fs,x*np.linspace(.2,1,len(x)),.4)
add(L['n']['start'],noise(.5,100,900)*np.linspace(1,0,int(.5*SR)),.35)
for k in range(3): add(L['n']['start']+.4+k*.55,heart(),.8)
o=L['o'];add(o['start']+(o['end']-o['start'])*.55,achoo_baby(),.85)
B=o['end']-.45;add(B+.1,riser(.5,120,900),.35);add(B+.15,whoosh(1.1,200,3000),.8);add(B+.15,boom(.8),.6)
add(o['end']+.55,boom(1),.8);add(o['end']+.75,ding(880),.25)
# duck effects under the voice
k=int(.04*SR);e=np.convolve(np.abs(vo),np.ones(k)/k,'same');duck=1-.5*np.clip(e/.06,0,1)
mix=vo/np.abs(vo).max()*.9+fx*duck*.5
sf.write('mix_raw.wav',np.tanh(mix*1.05),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.75:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
