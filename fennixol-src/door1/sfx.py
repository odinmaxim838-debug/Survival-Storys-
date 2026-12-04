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
add(0,boom(1.1),1);add(0,buzz(),.35);add(.1,whoosh(.9,150,2500),.6);add(.35,ding(1320),.3)
for i in 'bcdefghij': add(cut(i)-.05,whoosh(.3),.3)
CB=L['b']['start']-.1;CC=L['c']['start']-.1
for k in range(3): add(CB+k*(CC-CB)/3,pop(500+k*180),.55)
add(L['c']['start']+.75,boom(.6),.6);add(L['c']['start']+.8,achoo_baby(),.4)
ZAP=L['d']['start']+1.05;add(L['d']['start'],riser(1.05,150,900),.4);add(ZAP,boom(1.0),.9);
for k in range(9): add(ZAP+k*.045,pop(900-k*70),.4)
BLUE=L['e']['start']+.75;add(BLUE,sweep(700,60,1.0)*env(int(1.0*SR),.03,2),.5)
add(BLUE,noise(L['g']['start']+1.4-BLUE,80,900)*np.linspace(.4,1,int((L['g']['start']+1.4-BLUE)*SR))[:int((L['g']['start']+1.4-BLUE)*SR)],.38)
for k in range(6): add(L['f']['start']+k*.3,heart(),.55)
KICK=L['g']['start']+1.15;add(KICK-.9,riser(.9,250,1700),.45);add(KICK,boom(1.1),1)
for k in range(22): add(KICK+.15+k*.15,ding(1500+(k%4)*230)*.6,.16)
BITE=L['i']['start']+.65;add(BITE,boom(.9),.9);add(BITE,buzz(),.5)
for k in range(5): add(BITE+.25+k*.28,noise(.09,500,4000)*env(int(.09*SR),.002,30),.8)
add(L['j']['start']-.1,riser(T['total']-L['j']['start']+.1,120,1400),.5)
add(T['total']-.3,boom(.3),.7)
# duck effects under the voice
k=int(.04*SR);e=np.convolve(np.abs(vo),np.ones(k)/k,'same');duck=1-.5*np.clip(e/.06,0,1)
mix=vo/np.abs(vo).max()*.9+fx*duck*.5
sf.write('mix_raw.wav',np.tanh(mix*1.05),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.75:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
