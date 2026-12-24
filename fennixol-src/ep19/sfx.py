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
add(0.0,'bass-impact',.7);add(W('hook',7),'money',.35)
for i in ['a','b','c','d','e','f','g','h','i','j','k','l']:add(S0(i)-.05,'whoosh-swish',.28)
add(W('a',8),'bass-impact',.55);add(W('a',8),'camera-flash',.3)
add(W('b',5),'pop-1',.3);add(W('c',7),'pop-2',.3);add(W('d',9),'money',.35)
add(W('e',9)-.1,'riser',.3,end=True);add(W('e',10),'among-us-sus',.55)
add(W('f',3),'pop-1',.3);add(W('g',1),'bass-impact',.55);add(W('g',8),'camera-flash',.4);add(W('g',8),'bass-impact',.5)
add(W('h',8),'money',.3);add(W('h',9),'pop-2',.3)
add(W('i',7),'bass-impact',.5);add(W('j',4),'money',.45);add(W('j',4)+.05,'bell-ding',.3)
add(W('k',3),'money',.4);add(W('l',6),'bass-impact',.55)
add(T['total']-.8,'whoosh-swish',.3)
# Musik
trk='../assets/music/lost-woods-slowed.mp3'
subprocess.run(['python3','../assets/music/bed.py',trk,str(T['total']),'bed.wav','6','-34'],check=True)
mu,msr=sf.read('bed.wav');mu=mu.mean(1) if mu.ndim>1 else mu;mu=np.pad(mu,(0,max(0,N-len(mu))))[:N]
k=int(.06*SR);ve=np.clip(np.convolve(np.abs(voN),np.ones(k)/k,'same')/.05,0,1)
duck=1-.45*np.convolve(ve,np.ones(int(.2*SR))/(.2*SR),'same')
mix=voN+fx*(1-.4*ve)*.9+mu*duck*1.6
sf.write('mix_raw.wav',np.tanh(mix*1.0),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-12.3:TP=-1.2:LRA=9,volume=1.2dB,alimiter=limit=0.89:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('ok',T['total'])
