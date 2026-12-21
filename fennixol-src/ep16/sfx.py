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
for i in ['a','b','d','g','h','j','l1','m','l2','o','p']:add(S0(i)-.05,'whoosh-swish',.28)
for i in ['e','f','i']:add(S0(i),'whoosh-large',.35,end=True)
add(W('e',7),'whoosh-large',.35,end=True)
# Rehooks: Riser + Impact
add(S0('c'),'riser',.3,end=True);add(S0('c')+.02,'bass-impact',.55)
for tm in [W('d',9),W('g',4),W('f',10),W('k',5),W('c',7)]:add(tm,'bass-impact',.55);add(tm,'camera-flash',.3)
rv=W('n',3);add(rv,'riser',.3,end=True);add(rv,'among-us-sus',.55);add(W('n',8),'bass-impact',.5)
for tm,n in [(W('a',4),'pop-1'),(W('b',4),'pop-2'),(W('d',0)+.9,'pop-1'),(W('e',9),'pop-2'),(W('f',6),'pop-1'),(W('h',8),'pop-2'),(W('j',0),'pop-1'),(W('o',3),'pop-2'),(W('l2',5),'pop-1')]:add(tm,n,.3)
add(W('o',3)+.3,'bell-ding',.4);add(W('q',8),'bell-ding',.6)
add(T['total']-.8,'whoosh-swish',.3)
# Regen-Ambiente (synthetisch)
rg=np.random.default_rng(3).standard_normal(N);rg=np.diff(rg,prepend=0);rg=np.convolve(rg,np.ones(5)/5,'same')
env=np.interp(np.arange(N)/SR,[0,L['p']['start'],L['p']['start']+1.0,T['total']-.9,T['total']],[.03,.03,.0,.015,.03])
fx+=rg*env*.5
# Musik
trk='../assets/music/7-weeks-3-days.mp3'
subprocess.run(['python3','../assets/music/bed.py',trk,str(T['total']),'bed.wav','34','-34'],check=True)
mu,msr=sf.read('bed.wav');mu=mu.mean(1) if mu.ndim>1 else mu;mu=np.pad(mu,(0,max(0,N-len(mu))))[:N]
k=int(.06*SR);ve=np.clip(np.convolve(np.abs(voN),np.ones(k)/k,'same')/.05,0,1)
duck=1-.45*np.convolve(ve,np.ones(int(.2*SR))/(.2*SR),'same')
mix=voN+fx*(1-.4*ve)*.9+mu*duck*1.6
sf.write('mix_raw.wav',np.tanh(mix*1.0),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-12.3:TP=-1.2:LRA=9,volume=1.2dB,alimiter=limit=0.89:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('ok',T['total'])
