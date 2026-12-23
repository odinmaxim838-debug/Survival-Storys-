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
S0=lambda i:L[i]['start']
add(0.0,'bass-impact',.7);add(W('hook',8),'pop-1',.3)
for i in ['a','b','d','g','i','j','k','l','m','o']:add(S0(i)-.05,'whoosh-swish',.28)
for i in ['e','f','h']:add(S0(i),'whoosh-large',.35,end=True)
add(S0('b')+1.0,'riser',.3,end=True);add(W('b',5),'bass-impact',.55)
for tm in [W('d',4),W('e',10),W('f',6),W('h',0)]:add(tm,'bass-impact',.5);add(tm,'camera-flash',.3)
rv=W('m',3);add(rv,'riser',.3,end=True);add(W('m',6),'bass-impact',.55);add(W('m',6)+.05,'bell-ding',.4)
add(W('k',3)-.1,'riser',.28,end=True);add(W('k',3),'among-us-sus',.55)
for tm,n in [(W('a',6),'pop-1'),(W('b',2),'pop-2'),(W('c',6),'pop-1'),(W('d',0)+.9,'pop-2'),(W('g',4),'pop-1'),(W('h',2),'pop-2'),(W('i',2),'pop-1'),(W('j',4),'pop-2'),(W('l',5),'pop-1')]:add(tm,n,.3)
add(W('o',10),'bell-ding',.6)
add(T['total']-.8,'whoosh-swish',.3)
# Musik
trk='../assets/music/dust-collector-slowed.mp3'
subprocess.run(['python3','../assets/music/bed.py',trk,str(T['total']),'bed.wav','40','-34'],check=True)
mu,msr=sf.read('bed.wav');mu=mu.mean(1) if mu.ndim>1 else mu;mu=np.pad(mu,(0,max(0,N-len(mu))))[:N]
k=int(.06*SR);ve=np.clip(np.convolve(np.abs(voN),np.ones(k)/k,'same')/.05,0,1)
duck=1-.45*np.convolve(ve,np.ones(int(.2*SR))/(.2*SR),'same')
mix=voN+fx*(1-.4*ve)*.9+mu*duck*1.6
sf.write('mix_raw.wav',np.tanh(mix*1.0),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-12.3:TP=-1.2:LRA=9,volume=1.2dB,alimiter=limit=0.89:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('ok',T['total'])
