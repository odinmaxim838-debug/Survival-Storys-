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
wBell=W('f',3)
add(0.0,'bass-impact',.7)
add(W('hook',7)-.12,'pop-1',.35)       # Tag MY CRUSH
for c in [tA,tB,tC,tD,tE,tF,tH,tJ]:add(c-.05,'whoosh-swish',.35)
add(tG,'whoosh-swish',.3);add(tI-.05,'whoosh-swish',.3)
add(tA+.2,'click',.5)                   # HUD startet
add(W('a',9),'pop-2',.3)                # Tag LILY
add(W('a',14),'pop-1',.3)               # Tag MAYOR
add(W('b',6)-.02,'bass-impact',.5)      # HI LILY I UM boom
add(W('b',11)+.1,'pop-2',.3)
add(W('c',4),'pop-2',.35)               # Tag MIA
add(W('c',7),'pop-1',.3)                # BLAH
add(W('d',4)+.25,'whoosh-swish',.35)    # Eimer fliegt
add(W('d',8)+.25,'pop-1',.4)            # Eimer sitzt
add(W('d',10),'pop-2',.3)               # Tag GARY
add(W('d',11)-.05,'bass-impact',.55);add(W('d',11)-.3,'whoosh-large',.35,end=False)  # Trompete
add(W('d',16),'camera-flash',.35)       # Eimer fliegt weg
add(W('e',2),'pop-2',.3)                # Tag HEART
for i in (13,14,15):add(W('e',i)-.05,'click',.5)
add(W('f',0),'camera-flash',.3)         # Zero
add(wBell,'riser',.3,end=True)
add(wBell-.02,'bell-ding',.8);add(wBell,'whoosh-large',.4,end=True)
add(W('f',4)-.02,'bass-impact',.6)      # LILY I LIKE YOU
add(W('g',1),'pop-1',.3)
add(W('g',11),'pop-2',.3)               # Tag LILY
add(W('g',15),'riser',.25,end=True)
add(W('g',15),'among-us-sus',.55);add(W('g',15),'camera-flash',.3)
add(W('h',7),'pop-1',.35)
add(W('h',13)-.05,'pop-2',.4);add(W('h',13)-.2,'whoosh-swish',.3)
add(W('i',7),'bell-ding',.6)
add(W('j',2),'pop-2',.3)
add(W('j',6),'pop-1',.35);add(W('j',6)+.15,'click',.4)
add(T['total']-1.0,'whoosh-swish',.3)
# Musik
trk='../assets/music/warm-nights.mp3'
subprocess.run(['python3','../assets/music/bed.py',trk,str(T['total']),'bed.wav','10','-34'],check=True)
mu,msr=sf.read('bed.wav');mu=mu.mean(1) if mu.ndim>1 else mu;mu=np.pad(mu,(0,max(0,N-len(mu))))[:N]
k=int(.06*SR);ve=np.clip(np.convolve(np.abs(voN),np.ones(k)/k,'same')/.05,0,1)
duck=1-.45*np.convolve(ve,np.ones(int(.2*SR))/(.2*SR),'same')
mix=voN+fx*(1-.4*ve)*.9+mu*duck*1.6
sf.write('mix_raw.wav',np.tanh(mix*1.0),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-12.3:TP=-1.2:LRA=9,volume=1.2dB,alimiter=limit=0.89:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('ok',T['total'])
