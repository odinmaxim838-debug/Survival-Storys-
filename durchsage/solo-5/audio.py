import numpy as np, subprocess, os
SR=44100; D=69.8; N=int(SR*D)
rng=np.random.default_rng(5)
def dec(p):
    r=subprocess.run(['ffmpeg','-v','quiet','-i',p,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(r,dtype=np.float32)
def put(buf,x,t,g=1.0):
    i=int(t*SR); x=x[:max(0,N-i)]; buf[i:i+len(x)]+=x*g
def env(n,a=0.005,d=0.2):
    t=np.arange(n)/SR; return np.minimum(t/a,1)*np.exp(-t/d)
def noise(dur): return rng.standard_normal(int(dur*SR)).astype(np.float32)
def lp(x,k=50): 
    return np.convolve(x,np.ones(k)/k,mode='same')
def knock(): n=int(.18*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*90*t)+0.5*np.sin(2*np.pi*170*t))*env(n,.002,.05)+lp(noise(.18),8)*env(n,.001,.03)*1.5
def hit(): n=int(1.2*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*(55-20*t)*t)*env(n,.003,.4)*1.2+lp(noise(1.2),30)*env(n,.002,.25)
def beep(f=880,d=.12): n=int(d*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*f*t)*np.minimum(1,(n-np.arange(n))/(.01*SR))*.5
def static(d): return lp(noise(d),3)*0.35
def whoosh(d=.5): n=int(d*SR); w=lp(noise(d),40+int(0)); return w*np.sin(np.pi*np.arange(n)/n)*1.5
def horn(d=.7): n=int(d*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*220*t)+np.sin(2*np.pi*277*t)+.5*np.sin(2*np.pi*330*t))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05)*.4
def siren(d): n=int(d*SR); t=np.arange(n)/SR; f=700+300*np.sin(2*np.pi*1.4*t); ph=2*np.pi*np.cumsum(f)/SR; return np.sin(ph)*.35
def bark(): n=int(.25*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*(420-250*t)*t)*env(n,.005,.09)*.8*(1+.5*np.sin(2*np.pi*60*t))
def alarm(d): n=int(d*SR); t=np.arange(n)/SR; f=np.where((t*4)%1<.5,1100,1500); ph=2*np.pi*np.cumsum(f)/SR; return np.sign(np.sin(ph))*.2
def creak(d=1.2): n=int(d*SR); t=np.arange(n)/SR; f=300+120*np.sin(2*np.pi*3*t)+200*t; ph=2*np.pi*np.cumsum(f)/SR; return np.sin(ph)*lp(noise(d),5)*3*np.sin(np.pi*t/d)*.5
def groan(d=1.3): n=int(d*SR); t=np.arange(n)/SR; f=90+30*np.sin(2*np.pi*.8*t); ph=2*np.pi*np.cumsum(f)/SR; return (np.sin(ph)+.5*np.sin(2*ph))*lp(noise(d),2)*np.sin(np.pi*t/d)*.5
def step(): n=int(.1*SR); return lp(noise(.1),20)*env(n,.002,.025)*2
def beat(): n=int(.3*SR); t=np.arange(n)/SR; return np.sin(2*np.pi*55*t)*env(n,.005,.08)

def nt(u):
    if u<3.7: return u
    if u<29.2: return u+2.7
    if u<32.4: return None
    return u-0.5
sfx=np.zeros(N,np.float32)
def P(x,t,g=1.0):
    tt=nt(t)
    if tt is not None: put(sfx,x,tt,g)
def scan(f=1800,d=.14): return beep(f,d)
P(hit(),0.1,1.0); P(groan(),1.7,.5)
for s,e,iv in ((3.8,7.0,.8),(18.8,24.5,.7),(29.3,32.3,.6),(53,61,.55)):
    t_=s
    while t_<e: P(beat(),t_,.8); P(beat(),t_+.18,.5); t_+=iv
P(groan(),7.2,.5); P(groan(),9.0,.35); P(bark(),9.6,.4)
P(static(.5),14.3,.8); P(horn(.4),14.2,.5)
P(hit(),21.6,.5); P(whoosh(.4),21.4,.4)
P(bark(),27.6,.4)
P(alarm(14),32.4,.35)
P(hit(),32.5,.7)
for tt in (34.7,35.4,36.1,36.8): P(groan(),tt,.5)
for i in range(10): P(step(),34.9+i*.26,.6)
P(hit(),34.7,.9); P(bark(),35.9,.5); P(bark(),36.3,.5)
P(whoosh(.5),41.5,.5); P(creak(.8),42.0,.4); P(hit(),43.6,.5)
P(horn(.7),44.4,.9)
for tt in (45.2,45.9,46.6): P(beep(880),tt,.5)
for i in range(16): P(step(),46.6+i*.21,.7)
P(groan(),48,.4); P(groan(),49,.4)
P(hit(),50.1,.8)
P(whoosh(.5),52.9,.4)
for tt in (58.6,58.95,59.3): P(scan(),tt,.7)
P(beep(1200,.9),59.5,.6); P(hit(),59.5,.9)
P(siren(1.0),61.0,.8); P(hit(),61.0,1.0)
tx=3.7
while tx<6.3: put(sfx,beat(),tx,.8); put(sfx,beat(),tx+.18,.5); tx+=.8
put(sfx,whoosh(.4),3.55,.5)
put(sfx,groan(),61.5,.45); put(sfx,hit(),66.5,.9)
tx=63.4
while tx<66.4: put(sfx,beat(),tx,.8); put(sfx,beat(),tx+.18,.5); tx+=.7
t=np.arange(N)/SR
amb=(np.sin(2*np.pi*48*t)*.08+lp(noise(D),400)[:N]*.35)*np.minimum(1,t/1.5)
sfx+=amb.astype(np.float32)
vo=np.zeros(N,np.float32)
import re
VO={'v01':0.2,'v16':3.75,'v02':6.5,'v03':9.7,'v04':13.5,'v05':17.2,'v06':21.5,'v07':27.5,'v09':32.0,'v10':37.1,'v11':41.1,'v12':44.0,'v13':49.7,'v14':52.5,'v15':55.5,'v17':60.65,'v18':63.4}
for k,s in VO.items():
    x=dec(f'assets/vo/{k}.mp3'); x=x/ (np.abs(x).max()+1e-6)*0.9
    put(vo,x,s,1.0)
sg=dec('assets/song.mp3')[:N]
sg=np.pad(sg,(0,N-len(sg)))*0.06
sg*=np.minimum(1,t/2)
vr=lp(np.abs(vo),int(SR*.15)); duck=1-0.55*np.clip(vr*8,0,1)
mix=vo*0.85+sfx*0.28*duck+sg
mix*=np.minimum(1,(D-t)/0.5)
pk=np.abs(mix).max(); mix=mix/pk*0.89
import wave
w=wave.open('out/music.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',D)
