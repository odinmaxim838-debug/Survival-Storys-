import numpy as np,soundfile as sf,subprocess,json
SR=48000;D=58.4;N=int(D*SR);rng=np.random.default_rng(3)
def cut(f,a,b,sp):
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-to',str(b),'-i',f,'-af',f'atempo={sp}','-ar','48000','-ac','1','_c.wav'],check=True)
    x,_=sf.read('_c.wav');f=int(.012*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x
voc=np.zeros(N);kv=np.zeros(N)
def put(b,x,t,g=1):
    i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g

rms=lambda x:np.sqrt(np.mean(x[np.abs(x)>.01]**2))
NV=[(.05,1.95,.03),(2.19,3.5,2.0),(3.7,5.5,3.75),(5.62,6.98,5.65),(7.15,8.5,7.25),(8.68,9.72,8.95),(9.8,10.9,14.75),(11.05,11.86,19.0),(12.02,13.5,19.95),(13.71,15.2,22.85),(15.3,16.68,24.4),(16.75,18.83,25.85),(18.84,21.1,27.88),(21.26,22.25,33.12),(22.45,23.9,36.0),(24.11,25.38,48.55),(25.56,26.12,51.45),(26.42,27.6,52.3)]
for a,b,t in NV:put(voc,cut('n.wav',a,b,1.06),t)
KV=[(.12,3.3,10.05-.03,1.05),(3.78,6.3,16.1,1.0),(6.57,7.35,21.7,1.0),(7.55,9.5,30.35,1.0),(9.95,10.6,41.25,1.0),(10.87,12.75,42.2,1.0),(12.97,14.6,44.45,1.0),(14.6,16.85,46.1,1.0),(17.23,17.9,54.0,1.0),(18.05,19.7,54.95,1.0)]
for a,b,t,sp in KV:put(kv,cut('k.wav',a,b,sp),t)
kv*=rms(voc)/rms(kv)
env=[];
for i in range(int(D*30)):
    s=kv[i*1600:(i+1)*1600];env.append(float(np.sqrt(np.mean(s**2))) if len(s) else 0)
env=np.array(env);env=np.clip(env/np.percentile(env[env>.01],85),0,1);json.dump([round(float(v),2) for v in env],open('env.json','w'))
fx=np.zeros(N);T=lambda d:np.arange(int(d*SR))/SR
def drip(p=1,rev=1):
    t=T(.5);f=900*p+1500*p*(1-np.exp(-t*45));x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*26)*.8;x+=rng.normal(size=len(t))*np.exp(-t*160)*.35
    y=np.zeros(int(.9*SR));y[:len(x)]+=x
    if rev:
        for d,g in((.07,.3),(.13,.2),(.21,.12),(.32,.07)):put(y,x,d,g)
    return y
def filt(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);F[(f<lo)|(f>hi)]=0;return np.fft.irfft(F,len(x))
S='../../fennixol-src/assets/sfx/'
def sfx(n,d=None):
    x,sr=sf.read(S+n+'.wav');x=x.mean(1) if x.ndim>1 else x;x=np.interp(np.arange(0,len(x),sr/SR),np.arange(len(x)),x);x/=np.abs(x).max();return x[:int(d*SR)] if d else x
def squeak(d,up):
    t=T(d);f=(620 if up else 760)+130*np.sin(2*np.pi*3.1*t)+(160*t/d if up else -200*t/d);return np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*2.2)*np.sin(np.pi*t/d)**1.2*(.6+.4*np.sin(2*np.pi*46*t))

w8=lambda t0,g=.55:put(fx,(lambda t:np.tanh(np.sin(2*np.pi*(46*t+34/9*(1-np.exp(-t*9))))*2)*np.exp(-t*4.2))(T(.9)),t0,g)
# Mond, Wuff, Sprung
t=T(2.0);put(fx,sum(np.sin(2*np.pi*fr*t+k) for k,fr in enumerate((110,165,220.7,331)))*np.clip(t/.05,0,1)*np.clip((2-t)/.12,0,1),0,.04)
def wuff(x,g=.22):
    t=T(.17);f=520*np.exp(-t*6)+170;w_=np.tanh((np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(4*np.pi*np.cumsum(f)/SR)+rng.normal(size=len(t))*.12)*2.2)*np.sin(np.pi*np.clip(t/.17,0,1))**.6;w_=np.convolve(w_,np.ones(14)/14,'same');put(fx,w_,x,g);put(fx,w_,x+.09,g*.3)
wuff(0.0,.3);wuff(.62,.2);wuff(1.72,.24);put(fx,sfx('whoosh-swish'),.35,.25)
put(fx,sfx('bass-impact',1.2),2.0,.55);put(fx,sfx('bell-ding',.8),2.95,.16);put(fx,sfx('pop-1'),4.35,.35);put(fx,sfx('whoosh-swish'),5.5,.3)
for i in range(4):  # Kette
    for q in range(3):
        t=T(.12);put(fx,sum(np.sin(2*np.pi*fr*t)*np.exp(-t*k) for fr,k in((2900+q*230,40),(4300,55),(6100,70)))*.33,5.7+i*.16+q*.03,.10)
# Kurbel: Knarzen je Umdrehung, Zählerklick
def crank(p,g):
    d=min(p*.8,.7);t=T(d);f=150+60*np.sin(2*np.pi*t/d)+18*np.sign(np.sin(2*np.pi*23*t));x=np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*3)*(rng.random(len(t))*.5+.5);x=filt(x,180,2600);x/=np.abs(x).max()+1e-9;s_=filt(rng.normal(size=len(t)),900,5000);s_/=np.abs(s_).max();return (x*.55+s_*.5*(.5+.5*np.sin(2*np.pi*t/d)))*np.sin(np.pi*t/d)**.7*g
def tick(g):
    t=T(.05);return (np.sin(2*np.pi*1900*t)*.6+rng.normal(size=len(t))*.6)*np.exp(-t*110)*g
Q=60/154
def run(a,b,p,off,g):
    n=np.ceil((a-off)/p)
    while off+n*p<b:
        put(fx,crank(p,g),max(0,off+n*p-p*.5));put(fx,tick(g*1.6),off+n*p);n+=1
run(5.7,8.75,1.1,5.6,.13);run(9.0,14.6,2*Q,13.0,.11);run(14.8,18.9,1.25,14.65,.16);run(18.95,19.9,1.1,18.95,.2)
for x in np.arange(26.0,27.8,.105):put(fx,tick(.2),x);
run(26.0,27.8,.42,22.75,.10)
run(30.4,33.0,2.6,30.45,.26);run(33.1,35.4,1.9,33.6,.2)
put(fx,crank(1.4,.3),37.65);put(fx,crank(1.2,.34),38.6);put(fx,crank(1.0,.38),39.35)
# Sand
t=T(1.7);sd=filt(rng.normal(size=len(t)),1200,9000);sd/=np.abs(sd).max();put(fx,sd*(.45+.55*np.sin(2*np.pi*t/.375)**2)*np.clip(t/.1,0,1)*np.clip((1.7-t)/.1,0,1),19.93,.34)
put(fx,sfx('whoosh-large'),19.6,.35);w8(21.7,.5)
for a,n in((9.0,5),(14.85,5),(33.2,5)):
    for i in range(n):
        t=T(.06);put(fx,(np.sin(2*np.pi*(2300 if i%2 else 1800)*t)+rng.normal(size=len(t))*.4)*np.exp(-t*90),a+.02+i*.17,.09)
for x in(8.88,14.7,33.08):w8(x);put(fx,sfx('pop-2'),x,.2)
# Karte
t=T(.12);st_=rng.normal(size=len(t))*np.exp(-t*45)*.6+np.sin(2*np.pi*120*t)*np.exp(-t*30)
put(fx,sfx('whoosh-large'),22.68,.4);put(fx,st_,23.2,.6)
# Schraube
for i in range(3):put(fx,squeak(.5,1),28.62+i*.8,.15);put(fx,sfx('click'),29.1+i*.8,.4);put(fx,st_,29.1+i*.8,.25)
# 9999
t=T(.35);put(fx,sum(np.sin(2*np.pi*fr*t)*np.exp(-t*k) for fr,k in((1250,14),(1880,20)))*.5,35.5,.3);put(fx,tick(.7),35.5)
hb=35.9
while hb<40.0:
    for d,g in((0,1),(.17,.7)):
        t=T(.22);put(fx,np.sin(2*np.pi*(58+60*np.exp(-t*30))*t)*np.exp(-t*17)+.3*np.sin(2*np.pi*150*t)*np.exp(-t*30),hb+d,.5*g)
    hb+=max(.46,.84-(hb-35.9)*.1)
ri=sfx('riser');L=int(1.6*SR);put(fx,ri[-L:]*np.linspace(.05,1,L),40.2-1.6,.26)
# 0000: alle Walzen klackern, dann Stille
for i in range(9):put(fx,tick(.7),40.2+i*.026)
put(fx,st_,40.42,.8);put(fx,sfx('bell-ding',1.0),40.44,.28)
w8(42.2,.8);put(fx,sfx('bass-impact',1.3),42.2,.6);put(fx,sfx('whoosh-large'),42.9,.35)
for x in(46.24,46.96,47.76):put(fx,sfx('pop-1'),x,.35)
put(fx,sfx('whoosh-swish'),48.4,.3)
for q,x in enumerate((48.72,48.98,49.24)):
    t=T(.12);put(fx,np.sin(2*np.pi*(900+q*160)*t)*np.exp(-t*22),x,.28)
t=T(.3);put(fx,(np.sin(2*np.pi*1320*t)+np.sin(2*np.pi*1760*t)*(t>.1))*np.exp(-t*9)*.5,49.5,.22)
t=T(1.35);f=1700-1400*(t/1.35)**.6+50*np.sin(2*np.pi*27*t);put(fx,np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*2)*np.sin(np.pi*t/1.35)**.6*(.6+.4*np.sign(np.sin(2*np.pi*39*t))),49.95,.24)
put(fx,sfx('bass-impact',1.2),51.25,.5)
def blub(x,p=1,g=.25):   # Besucher gluckst
    for i in range(3):
        t=T(.16);f=p*(230+i*70+190*np.sin(np.pi*t/.16)+30*np.sin(2*np.pi*38*t));y=np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*2.5)*np.sin(np.pi*t/.16)**.8;put(fx,filt(y,150,2600),x+i*.15,g)
blub(51.95,1,.2);blub(53.4,1.25,.24)
put(fx,sfx('whoosh-swish'),53.8,.25);put(fx,sfx('bell-ding',.8),57.45,.14)
room=filt(rng.normal(size=N),60,400);room/=np.abs(room).max();rm=np.zeros(N)
for a,b in((3.65,19.9),(21.6,22.7),(26,40.2),(41.2,48.4),(53.85,58.4)):rm[int(a*SR):int(b*SR)]=1
fx+=room*rm*.018
from scipy.signal import butter,sosfilt
S16=Q/4
fl=lambda x,f,t='lp',o=2:sosfilt(butter(o,f,t,fs=SR,output='sos'),x)
def kick():
    t=T(.34);f=50+430*np.exp(-t*34);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8.5);x=np.tanh(x*4.2);c=rng.normal(size=len(t))*np.exp(-t*420)*.5
    return (x+c)*np.clip((.34-t)/.03,0,1)
def bass(m,d):
    t=T(d);fr=440*2**((m-69)/12);g=fr*(1+.35*np.exp(-t*38));p=2*np.pi*np.cumsum(g)/SR;x=np.tanh(np.sin(p)*3.4+.45*np.sin(2*p));x=fl(x,420)+.22*fl(np.tanh(np.sin(p)*9),[180,1100],'bp')
    return x*np.clip(t/.004,0,1)*np.clip((d-t)/.03,0,1)
ON=[(2.0,3.65,2.0),(13.0,14.65,13.0),(56.6,58.4,56.6)]
low=np.zeros(N);g=np.zeros(N)
for a_,b_,ph in ON:
    g[int(a_*SR):int(b_*SR)]=1;n=int(np.ceil((a_-ph)/Q-.02)) if ph or a_>3 else int(np.floor(a_/Q))
    while ph+n*Q<b_-.02:
        x=bass(29,Q*.98);w=np.arange(len(x))/SR;put(low,kick()*.95,ph+n*Q);put(low,x*np.clip(w/.17,0,1)**1.6*.62,ph+n*Q);n+=1
r=int(.006*SR);g=np.convolve(g,np.ones(r)/r,'same')
bm=np.tanh(low*1.25)*g

bm/=np.abs(bm).max()
v=voc+kv;v/=np.abs(v).max();fx/=max(1,np.abs(fx).max())
# Ducking
e=np.sqrt(np.convolve(v**2,np.ones(4800)/4800,'same'));duck=1-.4*np.clip(e/.12,0,1)
m=v*.92+fx*duck*.62+bm*(1-.52*np.clip(e/.10,0,1))*.37;f=int(.06*SR);m[-f:]*=np.linspace(1,0,f);m=m/np.abs(m).max()*.9;sf.write('mix.wav',m,SR)
