import numpy as np, subprocess, os
SR=44100; D=55.3; N=int(SR*D)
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

sfx=np.zeros(N,np.float32)
def P(x,t,g=1.0): put(sfx,x,t,g)
def scan(f=1800,d=.14): return beep(f,d)
KN=(0.05,0.55,1.05,12.1,12.7,13.25,36.85,37.4,37.95)
for k in KN: P(knock(),k,1.0)
P(hit(),0.05,.9); P(hit(),12.1,.8); P(hit(),36.85,.8)
P(groan(),0.6,.45); P(groan(),2.2,.4); P(groan(),13.3,.4); P(groan(),37.1,.5); P(bark(),1.5,.2)
# Herzschlag: ruhig, ab 39.5 schneller
t_=4.0
while t_<12.0: P(beat(),t_,.55); P(beat(),t_+.18,.35); t_+=1.0
t_=39.5
while t_<49.4:
    iv=max(.42,.8-(t_-39.5)*.04); P(beat(),t_,.8); P(beat(),t_+.18,.5); t_+=iv
for tt in (5.4,14.0,18.4,22.0,25.0,30.4,35.2,38.4,41.9,43.9): P(whoosh(.35),tt-.1,.35)
P(horn(.5),25.85,.35)
for tt in (28.4,): P(static(.3),tt,.4)
P(hit(),44.95,.9); P(beep(1300,.7),44.95,.35); P(beep(1750,.5),45.1,.25)
P(hit(),48.2,1.0); P(beep(1200,1.1),48.2,.3); P(groan(),48.4,.3)
P(siren(.9),END if False else 49.6,.5); P(hit(),49.6,1.0)
t=np.arange(N)/SR
amb=(np.sin(2*np.pi*48*t)*.08+lp(noise(D),400)[:N]*.35)*np.minimum(1,t/1.5)
sfx+=amb.astype(np.float32)
vo=np.zeros(N,np.float32)
import re
END=49.6
VO={'v01':0.45,'v02':3.95,'v03':7.0,'v04':8.95,'v05':10.8,'v06':14.0,'v07':16.55,'v08':20.3,'v09':23.25,'v10':25.9,'v11':33.55,'v12':38.4,'v13':39.5,'v14':43.9,'v15':46.6}
for k,s in VO.items():
    x=dec(f'assets/vo/{k}.mp3'); act=x[np.abs(x)>0.02*np.abs(x).max()]; rms=np.sqrt((act**2).mean())+1e-6; x=np.tanh(x/rms*0.12*1.3)/1.3*1.0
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
