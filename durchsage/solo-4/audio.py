import numpy as np, subprocess, os
SR=44100; D=63.0; N=int(SR*D)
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
for k in (.0,.5,1.0): P(knock(),k,1.0)
P(hit(),1.7,.8)
for s_,e_,iv in ((3.4,10.0,.8),(41.4,58.0,.6)):
    t_=s_
    while t_<e_: P(beat(),t_,.8); P(beat(),t_+.18,.5); t_+=iv
P(groan(),3.7,.5); P(groan(),5.2,.35); P(bark(),8.4,.35)
P(static(.5),10.1,.8); P(horn(.4),10.0,.5)
P(hit(),13.2,.5); P(whoosh(.4),13.0,.4)
P(whoosh(.4),19.6,.3); P(hit(),23.0,.4)
for i in range(9): P(step(),25.1+i*.45,.6)
P(creak(1.0),26.5,.4); P(groan(),28.0,.4)
P(hit(),29.3,.8); P(groan(),29.5,.5); P(groan(),30.2,.4)
P(whoosh(.5),34.1,.5)
for i in range(7): P(step(),34.6+i*.4,.5)
P(bark(),38.2,.4); P(groan(),39.5,.4)
P(horn(.7),41.4,.9); P(horn(.5),42.3,.8)
for tt in (42.1,42.8,43.5): P(beep(880),tt,.5)
P(creak(2.5),41.8,.6)
P(groan(),45.0,.4); P(hit(),49.5,.9)
for i in range(4): P(step(),49.8+i*.3,.5)
P(whoosh(.5),51.2,.4); P(groan(),53.6,.5); P(groan(),54.6,.5)
P(beep(1200,.5),55.0,.3); P(hit(),56.3,1.0)
P(siren(.8),58.3,.7); P(hit(),58.3,1.0)
t=np.arange(N)/SR
amb=(np.sin(2*np.pi*48*t)*.08+lp(noise(D),400)[:N]*.35)*np.minimum(1,t/1.5)
sfx+=amb.astype(np.float32)
vo=np.zeros(N,np.float32)
import re
VO={'v01':0.2,'v17':3.4,'v02':6.3,'v03':10.1,'v04':16.5,'v05':18.0,'v06':21.4,'v07':25.0,'v09':29.3,'v10':30.9,'v11':34.3,'v12':37.3,'v13':41.4,'v14':44.7,'v15':46.9,'v16':49.5,'v18':51.4,'v19':53.6,'v20':56.3}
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
