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
# nur Dateien aus assets/sfx (keine eigenen Klaenge)
def pop(t,g=.3,k=1):add(t,'pop-%d'%k,g)
E=lambda i:L[i]['end']
# Hook
add(0,'bass-impact',.5)
for k in range(5):add(.2+k*.42,'click',.3)
add(W('hook',6),'bass-impact',.85)
# a
add(S0('a')-.05,'whoosh-swish',.25);add(W('a',3)-.1,'whoosh-large',.3,end=True);add(W('a',4)-.04,'bass-impact',.7);add(W('a',4)-.04,'camera-flash',.3);pop(W('a',5),.3,2)
# b
add(S0('b')-.05,'whoosh-swish',.25);add(W('b',8),'riser',.3,end=True,maxd=1.6);add(W('b',8),'bass-impact',.6);add(W('b',8)+.02,'bell-ding',.35);pop(W('b',3),.25)
# c
add(S0('c')-.05,'whoosh-swish',.25);add(E('c')-.1,'riser',.3,end=True,maxd=2.4);add(E('c')-.1,'bell-ding',.4);pop(W('c',5),.25,2)
# d
add(S0('d')-.05,'whoosh-swish',.25);add(W('d',9),'bass-impact',.6);add(W('d',9),'bell-ding',.4);pop(W('d',1),.2)
# e
add(S0('e')-.05,'whoosh-large',.3,end=True);pop(W('e',1),.3,2)
for k in range(6):add(W('e',6)+k*.2,'click',.3)
add(W('e',6)-.12,'whoosh-swish',.2)
# f
add(W('f',1)-.02,'among-us-sus',.4,maxd=1.3);add(W('f',3),'riser',.3,end=True,maxd=1.0);add(W('f',3),'bass-impact',.8)
for k in range(4):add(W('f',3)+k*.16,'bell-ding',.3)
# j
add(S0('j')-.05,'whoosh-swish',.2);add(W('j',6),'bass-impact',.6);pop(W('j',6),.3);add(W('j',9)-.05,'pop-2',.3)
# g
add(S0('g')-.05,'whoosh-swish',.25);pop(W('g',2),.3);add(W('g',4)-.08,'camera-flash',.4);add(W('g',4)-.08,'bass-impact',.4)
# h
for k in(0,1):add(W('h',k),'bass-impact',.3)
add(W('h',2),'riser',.3,end=True,maxd=1.0);add(W('h',2),'bass-impact',.7);add(W('h',2),'camera-flash',.35);add(W('h',2),'bell-ding',.3)
# i
add(W('i',0)-.03,'bass-impact',.6);add(W('i',0)-.03,'camera-flash',.35);pop(W('i',3),.25,2)
# k
add(W('k',6)-.05,'bass-impact',.85);add(W('k',6)+.25,'among-us-sus',.35,maxd=1.2)
subprocess.run(['python3','../assets/music/bed.py','../assets/music/lost-woods-slowed.mp3',str(T['total']),'bed.wav','4','-34'],check=True)
mu,_=sf.read('bed.wav');mu=mu.mean(1);mu=np.pad(mu,(0,max(0,N-len(mu))))[:N]
k=int(.06*SR);ve=np.clip(np.convolve(np.abs(voN),np.ones(k)/k,'same')/.05,0,1);duck=1-.45*np.convolve(ve,np.ones(int(.2*SR))/(.2*SR),'same')
g=1-.42*np.convolve(ve,np.ones(int(.05*SR))/(.05*SR),'same')
F=fx*g*1.2;sf.write('mix_raw.wav',np.tanh(voN+F+mu*duck*1.5),SR)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
for l in T['lines']:a,z=int(l['start']*SR),int(l['end']*SR);print(l['id'],'Stimme %.1f dB  Effekte %.1f dB'%(rms(voN[a:z]),rms(F[a:z])))
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-13:TP=-1.3:LRA=9,alimiter=limit=0.87:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
