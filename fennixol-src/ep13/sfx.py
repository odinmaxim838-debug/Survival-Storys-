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
tA,tB,tC,tD,tE,tF,tG,tH,tI,tJ=[L[i]['start'] for i in 'abcdefghij']
add(0.0,'bass-impact',.7)
add(W('hook',10)-.1,'pop-1',.3)
for c in [tA,tB,tC,tD,tF,tG,tH,tI,tJ]:add(c-.05,'whoosh-swish',.3)
add(W('a',6)-.05,'whoosh-swish',.3)
add(tE,'whoosh-large',.4,end=True)
add(W('b',3)+.1,'whoosh-swish',.35);add(W('b',3)+.15,'pop-2',.3)
rh=W('c',5);add(rh-.05,'riser',.3,end=True);add(rh,'whoosh-large',.35,end=True);add(rh+.05,'bass-impact',.5)
add(tF,'riser',.3,end=True);add(tF+.05,'bass-impact',.7);add(tF+.05,'camera-flash',.3)
for t_,n in [(W('a',2),'pop-1'),(W('b',1),'pop-2'),(W('b',9),'pop-1'),(W('c',2),'pop-2'),(W('d',6),'pop-1'),(W('d',9),'pop-2'),(W('e',11),'pop-1'),(W('f',2),'pop-2'),(W('f',13),'pop-1'),(W('h',2),'pop-2'),(W('h',7),'pop-1'),(W('h',10),'pop-2'),(W('j',10),'pop-1')]:add(t_,n,.3)
add(W('d',1)+.15,'click',.4);add(W('d',1)+.2,'pop-2',.3)
add(W('d',17)+.1,'whoosh-swish',.35);add(W('d',17)+.12,'pop-1',.35)
add(W('d',12),'pop-2',.25)
for c in [W('g',1),W('g',6),W('g',9),W('h',7),W('h',10)]:add(c-.12,'whoosh-swish',.28)
rv=W('h',6);add(rv-.1,'riser',.3,end=True);add(rv,'among-us-sus',.55);add(rv,'camera-flash',.3)
add(W('i',19),'bell-ding',.5);add(W('i',19)+.1,'pop-1',.3)
add(W('j',13),'bell-ding',.75)
add(T['total']-1.0,'whoosh-swish',.3)
# Musik
trk='../assets/music/lost-woods-slowed.mp3'
subprocess.run(['python3','../assets/music/bed.py',trk,str(T['total']),'bed.wav','20','-34'],check=True)
mu,msr=sf.read('bed.wav');mu=mu.mean(1) if mu.ndim>1 else mu;mu=np.pad(mu,(0,max(0,N-len(mu))))[:N]
k=int(.06*SR);ve=np.clip(np.convolve(np.abs(voN),np.ones(k)/k,'same')/.05,0,1)
duck=1-.45*np.convolve(ve,np.ones(int(.2*SR))/(.2*SR),'same')
mix=voN+fx*(1-.4*ve)*.9+mu*duck*1.6
sf.write('mix_raw.wav',np.tanh(mix*1.0),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-12.3:TP=-1.2:LRA=9,volume=1.2dB,alimiter=limit=0.89:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('ok',T['total'])
