import json,subprocess,numpy as np,soundfile as sf
T=json.load(open('timing.json'));L={l['id']:l for l in T['lines']}
W=lambda i,k:L[i]['words'][k]['s']
SR=44100;N=int(T['total']*SR)
vo,vsr=sf.read('vo.wav');assert vsr==SR
vo=np.pad(vo,(0,max(0,N-len(vo))))[:N];voN=vo/np.abs(vo).max()*.9
S='../assets/sfx/'
def ld(n):
    a,sr=sf.read(S+n+'.wav');a=a.mean(1) if a.ndim>1 else a
    if sr!=SR:a=np.interp(np.arange(int(len(a)*SR/sr))/SR,np.arange(len(a))/sr,a)
    return a
fx=np.zeros(N)
def add(t,n,g=.4,end=False,maxd=None):
    a=ld(n)*g
    if maxd:a=a[:int(maxd*SR)];a=a*np.minimum(1,np.arange(len(a))/SR*0+1)
    p=int((t-(len(a)/SR if end else 0))*SR)
    if p<0:a=a[-p:];p=0
    a=a[:N-p];fx[p:p+len(a)]+=a
tA,tB,tC,tD,tE,tF,tG,tH,tI,tJ,tK=[L[i]['start'] for i in 'abcdefghijk']
add(0.0,'bass-impact',.7)
add(W('hook',9)-.12,'pop-1',.3)          # Tag LILY
for c in [tA,tB,tC,tD,tF,tG,tH,tJ,tK]:add(c-.05,'whoosh-swish',.3)
add(tE,'whoosh-large',.4,end=True)        # Szenenwechsel Klassenzimmer -> Flur
add(W('a',3),'pop-2',.3)                  # Sprechblase
for d in [W('b',2),W('c',3),W('c',7),W('c',14),W('e',15),W('j',12),W('k',17)]:add(d-.03,'bell-ding',.75)
add(W('b',0),'pop-1',.3);add(W('b',1),'pop-2',.3)
add(W('b',8),'pop-2',.3)                  # Mia gasps
add(W('d',0)+.05,'pop-1',.3);add(W('d',8),'click',.4)
add(W('e',9),'pop-2',.3)
add(W('f',2)+.15,'bass-impact',.6);add(W('f',2)+.15,'camera-flash',.3)   # Crash
add(W('f',7),'pop-1',.3);add(W('f',7)-.3,'whoosh-swish',.3)
add(W('f',10),'pop-2',.3)
add(W('g',0),'pop-1',.3);add(W('g',8),'pop-2',.3)
add(W('h',10),'pop-1',.35);add(W('h',11),'pop-2',.3)
add(W('i',3)-.1,'riser',.3,end=True)      # Riser endet beim Reveal
add(W('i',3),'among-us-sus',.55);add(W('i',3),'camera-flash',.3)
add(W('i',10),'pop-1',.3)
add(W('j',2),'pop-2',.3);add(W('j',9),'pop-1',.3);add(W('j',14),'pop-2',.3);add(W('j',17),'pop-1',.3)
add(W('j',18),'pop-2',.4);add(W('j',18)+.15,'bell-ding',.35)
add(W('k',5),'pop-2',.3);add(tK+1.8,'click',.4)
add(T['total']-1.0,'whoosh-swish',.3)
# Musik
trk='../assets/music/fallen-down.mp3'
subprocess.run(['python3','../assets/music/bed.py',trk,str(T['total']),'bed.wav','12','-34'],check=True)
mu,msr=sf.read('bed.wav');mu=mu.mean(1) if mu.ndim>1 else mu;mu=np.pad(mu,(0,max(0,N-len(mu))))[:N]
k=int(.06*SR);ve=np.clip(np.convolve(np.abs(voN),np.ones(k)/k,'same')/.05,0,1)
duck=1-.45*np.convolve(ve,np.ones(int(.2*SR))/(.2*SR),'same')
mix=voN+fx*(1-.4*ve)*.9+mu*duck*1.6
sf.write('mix_raw.wav',np.tanh(mix*1.0),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-12.3:TP=-1.2:LRA=9,volume=1.2dB,alimiter=limit=0.89:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('ok',T['total'])
