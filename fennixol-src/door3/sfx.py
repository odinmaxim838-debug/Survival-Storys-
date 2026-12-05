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
# hook
def clank(): t=tt(.35);return (np.sin(2*np.pi*190*t)+.6*np.sin(2*np.pi*517*t)+noise(.35,1500,6000)[:len(t)]*.7)*env(len(t),.002,13)
def tick(f=1500): x=sweep(f,f*.9,.07);return x*env(len(x),.001,45)
def zap(d=.8): t=tt(d);return (np.sign(np.sin(2*np.pi*95*t))*.5+noise(d,2000,9000)[:len(t)])*env(len(t),.003,4.5)
A,B,C,D,E,F,G,H=[L[k] for k in 'abcdefgh']
add(0,boom(1.2),1.1);add(0,clank(),.7);add(.12,boom(.6),.6)
add(A['start']+(A['end']-A['start'])*.36+.15,ding(990),.45);add(A['start']+(A['end']-A['start'])*.36+.15,ding(1320),.35)
add(B['start']-.25,whoosh(.35),.45);add(B['start']+1.0,pop(600),.4)
cd0=B['end']+.1;cd1=C['start']-.15;step=(cd1-cd0)/3
for i in range(3):
    add(cd0+i*step,tick(900+i*250),.9);add(cd0+i*step,boom(.35),.45);add(cd0+i*step+step*.5,tick(700),.35)
add(cd0,riser(cd1-cd0,120,900),.28)
for k,st in (('c',C['start']-.15),('e',E['start']-.15)):
    add(st-.1,whoosh(.4),.5);add(st+.55,clank(),.95);add(st+.55,boom(.5),.5)
# freezer
FZ=D['end']+.25;w0=C['end']-.3;wind=noise(FZ-w0,500,2600);add(w0,wind*np.linspace(.1,1,len(wind)),.5)
for k in range(11): add(D['start']+.1+k*.16*(1-k*.02),tick(2600+k*220),.4)
add(FZ,boom(.9),.9);add(FZ,noise(.7,3000,12000)*env(int(.7*SR),.002,7),.9);add(FZ,ding(2100),.35)
# trapdoor over lava
DR=E['start']+1.15;SK=F['start']-.05
for k in range(4): add(E['start']+.45+k*.18,clank(),.3+k*.1)
add(DR,boom(1.0),1.1);add(DR,clank(),.9)
fall=sweep(900,160,SK-DR);add(DR,fall*env(len(fall),.02,1.2),.4)
add(SK,boom(1.2),1.1);bz=noise(1.0,1200,7000);add(SK,bz*env(len(bz),.01,3.5),.8)
R3=G['start']-.2;add(R3-.1,whoosh(.4),.45);add(R3+.35,riser(G['start']+.75-R3-.35,250,1500),.4)
W=G['start']+.75;add(W,boom(.8),.7);add(W,ding(1320),.55);add(W+.1,ding(1760),.45)
for k in range(18): add(W+.2+k*.11,ding(1600+(k%5)*190)*.6,.16)
add(H['start']-.3,whoosh(.4),.45);add(H['start']+.35,pop(520),.45)
add(T['total']-.55,riser(.55,200,1100),.4)
# duck effects under the voice
k=int(.04*SR);e=np.convolve(np.abs(vo),np.ones(k)/k,'same');duck=1-.5*np.clip(e/.06,0,1)
mix=vo/np.abs(vo).max()*.9+fx*duck*.5
sf.write('mix_raw.wav',np.tanh(mix*1.05),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.75:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
