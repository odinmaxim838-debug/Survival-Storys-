import json,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
T=json.load(open('timing.json'));L={l['id']:l for l in T['lines']};W=lambda i,k:L[i]['words'][k]['s'];S0=lambda i:L[i]['start']
SR=44100;N=int(T['total']*SR);vo,_=sf.read('vo.wav');vo=np.pad(vo,(0,max(0,N-len(vo))))[:N];voN=vo/np.abs(vo).max()*.9
for l in T['lines']:
    a,z=int(l['start']*SR),int(l['end']*SR);r=20*np.log10(np.sqrt(np.mean(voN[a:z]**2)));voN[a:z]=np.tanh(voN[a:z]*10**(np.clip((-16.5-r)*.75,0,5.5)/20))
def ld(n):
    a,sr=sf.read(f'../assets/sfx/{n}.wav');a=a.mean(1) if a.ndim>1 else a
    return a if sr==SR else np.interp(np.arange(int(len(a)*SR/sr))/SR,np.arange(len(a))/sr,a)
fx=np.zeros(N)
def put(t,a,g):
    a=a*g;p=int(t*SR)
    if p<0:a=a[-p:];p=0
    a=a[:max(0,N-p)];fx[p:p+len(a)]+=a
def add(t,n,g=.4,end=False,maxd=None):
    a=ld(n)
    if maxd:a=a[-int(maxd*SR):] if end else a[:int(maxd*SR)];f=int(.05*SR);a=a.copy();a[:f]*=np.linspace(0,1,f);a[-f:]*=np.linspace(1,0,f)
    put(t-(len(a)/SR if end else 0),a,g)
R=np.random.default_rng(3);tt=lambda d:np.arange(int(d*SR))/SR
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def crash():t=tt(1.1);n=R.normal(size=len(t));return (bp(n,900,7000)*np.exp(-t*6)*.5+bp(n,60,400)*np.exp(-t*9)*1.6+sum(np.sin(6.283*f*t)*np.exp(-t*d) for f,d in((523,9),(1190,7),(2310,8)))*.12)*.7
def skid(d=.6):t=tt(d);return np.sin(6.283*np.cumsum(1500-500*t/d+60*np.sin(t*90))/SR)*.12*np.minimum(1,t*12)+bp(R.normal(size=len(t)),1200,3000)*.18*np.minimum(1,t*8)
def splat():t=tt(.55);n=R.normal(size=len(t));f=420*np.exp(-t*7)+90;return bp(n,250,1800)*np.exp(-t*11)*1.1+np.sin(6.283*np.cumsum(f)/SR)*np.exp(-t*9)*.5
def siren(d):t=tt(d);f=np.where((t*2.6).astype(int)%2,620,860);x=np.sin(6.283*np.cumsum(f)/SR);return np.tanh(x*2)*.25*np.minimum(1,t*8)*np.minimum(1,(d-t)*5)
def boing():t=tt(.5);return np.sin(6.283*np.cumsum(260+180*np.sin(t*38)*np.exp(-t*5))/SR)*np.exp(-t*6)*.5
def clang():t=tt(1.6);return sum(np.sin(6.283*f*t)*np.exp(-t*d)*g for f,d,g in((311,3,.4),(783,4,.35),(1244,5,.25),(2093,7,.18)))
def rumble():t=tt(1.0);return bp(R.normal(size=len(t)),40,300)*np.exp(-t*4)*1.8
def cheer(d):
    t=tt(d);n=R.normal(size=len(t));x=bp(n,500,2600)*.5+bp(n,900,1500)*.4
    for k in range(9):f=R.uniform(350,900);x+=np.sin(6.283*np.cumsum(f*(1+.18*np.sin(t*R.uniform(3,8)+k)))/SR)*.035
    return x*np.minimum(1,t*6)*np.minimum(1,(d-t)*2)
def step():t=tt(.09);return bp(R.normal(size=len(t)),150,900)*np.exp(-t*45)
def crick(d):t=tt(d);return np.sin(6.283*4300*t)*(np.sin(6.283*28*t)>0)*((t*1.7)%1<.35)*.05
def pop(s=1):t=tt(.12);return np.sin(6.283*np.cumsum(300*s+2600*t*s)/SR)*np.exp(-t*24)*.6
# Hook
add(0,'bass-impact',.5);b=W('hook',3);add(b,'bass-impact',.8);put(b,clang(),.3);add(W('hook',5),'whoosh-swish',.25)
for k in range(8):put(.12+k*.26,step(),.3)
# a
add(S0('a')-.05,'whoosh-swish',.25);put(W('a',2),boing(),.4);add(W('a',2),'pop-1',.3);put(W('a',3)-.3,siren(2.0),.4);add(W('a',4)+.05,'bass-impact',.6);add(W('a',4)+.05,'camera-flash',.3)
# b
add(S0('b'),'whoosh-large',.3,end=True);
for k in range(7):put(S0('b')+.1+k*.2,step(),.3)
add(W('b',5)-.05,'pop-2',.3);add(W('b',5),'bass-impact',.35)
# c
add(S0('c'),'whoosh-large',.3,end=True);add(W('c',2),'pop-1',.3);add(W('c',4),'bass-impact',.45);put(W('c',4),boing(),.3)
# d
add(S0('d'),'whoosh-large',.3,end=True)
for k in range(6):put(S0('d')+.1+k*.25,step(),.3)
add(W('d',5),'pop-2',.3);add(W('d',5)+.3,'bell-ding',.25)
# d2
add(S0('d2'),'whoosh-large',.3,end=True);put(S0('d2')+.2,siren(3.2),.35)
for k in range(10):put(S0('d2')+.1+k*.22,step(),.3)
add(W('d2',3),'pop-1',.3);add(W('d2',7),'whoosh-swish',.3)
# e
add(S0('e'),'whoosh-large',.3,end=True);put(S0('e'),crick(4.4),.8);add(W('e',1),'pop-2',.3)
# f
for k in range(7):put(S0('f')+.1+k*.3,step(),.18)
add(W('f',3),'riser',.3,end=True,maxd=1.6)
# g
add(W('g',6)-.9,'riser',.4,end=True,maxd=1.4);add(W('g',6)+.02,'among-us-sus',.45,maxd=1.6);add(W('g',6),'bass-impact',.45);add(W('g',6)+.1,'camera-flash',.3)
# h
add(W('h',2),'bass-impact',.4);add(W('h',5),'bass-impact',.6);add(W('h',5)+.1,'bell-ding',.3);add(S0('h'),'whoosh-swish',.25)
# i
add(S0('i'),'whoosh-large',.3,end=True)
for k in range(6):put(S0('i')+.1+k*.18,step(),.25)
add(W('i',2),'bass-impact',.45);put(W('i',2),boing(),.35)
# i2
add(W('i2',2),'bass-impact',.9);add(W('i2',2),'camera-flash',.3);put(W('i2',2),clang(),.3)
# j
add(W('j',0),'bell-ding',.3);put(W('j',0)+.05,cheer(1.7),.3);add(W('j',0)+.2,'pop-1',.3)
# k
add(S0('k')-.05,'bass-impact',.45);add(W('k',7),'bass-impact',.9);put(W('k',7),clang(),.3);add(W('k',7)+.2,'among-us-sus',.35,maxd=1.2)
subprocess.run(['python3','../assets/music/bed.py','../assets/music/7-weeks-3-days.mp3',str(T['total']),'bed.wav','10','-34'],check=True)
mu,_=sf.read('bed.wav');mu=mu.mean(1);mu=np.pad(mu,(0,max(0,N-len(mu))))[:N]
k=int(.06*SR);ve=np.clip(np.convolve(np.abs(voN),np.ones(k)/k,'same')/.05,0,1);duck=1-.45*np.convolve(ve,np.ones(int(.2*SR))/(.2*SR),'same')
g=1-.42*np.convolve(ve,np.ones(int(.05*SR))/(.05*SR),'same')
F=fx*g*1.2;sf.write('mix_raw.wav',np.tanh(voN+F+mu*duck*1.5),SR)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
for l in T['lines']:a,z=int(l['start']*SR),int(l['end']*SR);print(l['id'],'Stimme %.1f dB  Effekte %.1f dB'%(rms(voN[a:z]),rms(F[a:z])))
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-13:TP=-1.3:LRA=9,alimiter=limit=0.87:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
