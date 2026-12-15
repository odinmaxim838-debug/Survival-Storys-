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
tA,tB,tC,tD,tE,tF,tG,tH,tI,tJ=[L[i]['start'] for i in 'abcdefghij'.replace('','')] if False else [L[i]['start'] for i in 'abcdefghij']
wB=W('f',10);BELL=W('f',12);ME=W('h',10)
add(0.0,'bass-impact',.7)
add(2.62,'core',.45)
for i,c in enumerate([tA,tB,tC,tD,tE,tF,tH,tJ]):add(c-.05,'whoosh-swish',.35)
add(wB+.0,'whoosh-large',.45,end=True)  # Schnitt zur Glocke
add(tG,'whoosh-swish',.35)
add(tI-.05,'whoosh-swish',.3)
add(W('a',6),'click',.5)          # Zettel im Briefkasten
add(tA+.0+0.9,'pop-1',.25) if False else None
add(W('hook',9)-.12,'pop-1',.35)  # Tag MY CRUSH
add(W('b',8)+.02,'pop-2',.4)      # Mia grabs / BLAH
add(W('c',9)-.35,'whoosh-swish',.3);add(W('c',9),'bass-impact',.55)  # Gary landet
add(W('d',6),'pop-1',.35)
add(W('e',8)-.05,'pop-2',.35)     # Schluessel
add(W('f',6),'camera-flash',.35)  # Notiz gegriffen
add(BELL-.02,'bell-ding',.8);add(BELL,'bass-impact',.5)
add(W('g',8),'pop-1',.3);add(W('g',10),'pop-2',.3)
add(ME-.0,'among-us-sus',.55,end=False)
add(ME,'riser',.35,end=True)
add(W('h',10)+.25,'pop-1',.3);add(W('h',10)+.45,'pop-2',.3)
add(tI+.02,'bell-ding',.6)
add(W('j',6)-.05,'pop-2',.4);add(W('j',3),'click',.5)
add(T['total']-1.0,'whoosh-swish',.3)
# riser vor der Glocke
add(BELL,'riser',.3,end=True)
# Musik
trk='../assets/music/fallen-down.mp3'
subprocess.run(['python3','../assets/music/bed.py',trk,str(T['total']),'bed.wav','6','-34'],check=True)
mu,msr=sf.read('bed.wav');mu=mu.mean(1) if mu.ndim>1 else mu;mu=np.pad(mu,(0,max(0,N-len(mu))))[:N]
k=int(.06*SR);ve=np.clip(np.convolve(np.abs(voN),np.ones(k)/k,'same')/.05,0,1)
duck=1-.45*np.convolve(ve,np.ones(int(.2*SR))/(.2*SR),'same')
mix=voN+fx*(1-.4*ve)*.9+mu*duck*1.6
sf.write('mix_raw.wav',np.tanh(mix*1.0),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-12.3:TP=-1.2:LRA=9,volume=2.2dB,alimiter=limit=0.89:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('ok',T['total'])
