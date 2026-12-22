import numpy as np, subprocess, os
SR=44100; D=68.3; N=int(SR*D)
rng=np.random.default_rng(4)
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
for k in (.25,.75,1.25): put(sfx,knock(),k,1.0)
put(sfx,hit(),1.6,1.0)
# heartbeat 3.4-6.0 and 54-61
for s,e,iv in ((3.4,7.4,.8),(54,61,.6)):
    t=s
    while t<e: put(sfx,beat(),t,.8); put(sfx,beat(),t+.18,.5); t+=iv
put(sfx,static(1.2),6.4,.8)
put(sfx,whoosh(.4),5.5,.5); put(sfx,hit(),7.55,.6)
for i,tt in enumerate((9.9,10.7,11.5)): put(sfx,beep(880),tt,.5)
put(sfx,beep(1320,.5),12.1,.5)
put(sfx,bark(),12.6,.6); put(sfx,bark(),12.95,.5)
put(sfx,hit(),14.2,.7); put(sfx,whoosh(.4),15.8,.4)
put(sfx,creak(1.3),23.3,.7); put(sfx,whoosh(.5),25.5,.4)
for i in range(6): put(sfx,step(),26+ i*.45,.6)
put(sfx,bark(),27.0,.5); put(sfx,bark(),27.4,.4)
put(sfx,alarm(36),31.9,.35)
for i in range(14): put(sfx,step(),32.2+i*.42,.5)
put(sfx,groan(),34.0,.5); put(sfx,hit(),34.6,.5); put(sfx,groan(),47,.4)
put(sfx,creak(1.5),42.8,.7); put(sfx,hit(),43.2,.6); put(sfx,bark(),44,.5); put(sfx,bark(),44.4,.5)
put(sfx,groan(),52,.5)
put(sfx,horn(.7),50.6,.9); put(sfx,horn(.5),51.5,.8)
put(sfx,hit(),59.5,.8)
put(sfx,siren(1.0),61.0,.8); put(sfx,hit(),61.0,1.0)
# ambience
t=np.arange(N)/SR
amb=(np.sin(2*np.pi*48*t)*.08+lp(noise(D),400)[:N]*.35)*np.minimum(1,t/1.5)
sfx+=amb.astype(np.float32)
# voices
vo=np.zeros(N,np.float32)
import re
src=open('score.js').read()
VO=dict((k,float(v)) for k,v in re.findall(r'(v\d\d):\s*([\d.]+)',src))
for k,s in VO.items():
    x=dec(f'assets/vo/{k}.mp3'); x=x/ (np.abs(x).max()+1e-6)*0.9
    put(vo,x,s,1.0)
# song, very quiet
sg=dec('assets/song.mp3')[:N]
sg=np.pad(sg,(0,N-len(sg)))*0.06
sg*=np.minimum(1,t/2)
# duck sfx under voice
vr=lp(np.abs(vo),int(SR*.15)); duck=1-0.55*np.clip(vr*8,0,1)
mix=vo*0.85+sfx*0.28*duck+sg
mix*=np.minimum(1,(D-t)/0.5)
pk=np.abs(mix).max(); mix=mix/pk*0.89
import wave
w=wave.open('out/music.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('ok',D)
