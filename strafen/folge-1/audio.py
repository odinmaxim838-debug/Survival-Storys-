import numpy as np,soundfile as sf,subprocess,json
SR=48000;D=57.4;N=int(D*SR);rng=np.random.default_rng(3)
def cut(f,a,b,sp):
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-to',str(b),'-i',f,'-af',f'atempo={sp}','-ar','48000','-ac','1','_c.wav'],check=True)
    x,_=sf.read('_c.wav');f=int(.012*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x
voc=np.zeros(N);kv=np.zeros(N)
def put(b,x,t,g=1):
    i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
for a,b,sp,t in[(4.07,9.75,1.1,3.664),(9.98,11.08,1.1,8.89),(11.05,13.62,1.1,12.76),(13.66,15.48,1.1,18.77),(15.6,17.28,1.1,21.48)]:put(voc,cut('n2.wav',a,b,sp),t)
_vn=rms_n2=None
N4=[(.06,1.66,1.08,29.35),(1.9,4.98,1.08,31.02),(5.3,6.1,1.08,34.22),(6.24,7.7,1.08,35.05),(7.93,8.9,1.05,40.3),(9.18,9.85,1.0,43.95),(10.06,11.45,1.0,44.56),(11.6,12.8,1.0,46.05),(13.05,15.25,1.03,47.4),(15.45,17.25,1.0,54.02)]
for a,b,sp,t in[(.05,2.36,1.1,.01),(2.48,3.76,1.1,2.18)]:
    _x=cut('n3.wav',a,b,sp);_r=lambda q:np.sqrt(np.mean(q[np.abs(q)>.01]**2));put(voc,_x*(_r(voc)/_r(_x) if t<1 else _g),t);_g=_r(voc)/_r(_x)
_g2=_r(voc);_nx=[cut('n4.wav',a,b,sp) for a,b,sp,t in N4];_rn=_r(np.concatenate(_nx))
for x_,(a,b,sp,t) in zip(_nx,N4):put(voc,x_*_g2/_rn,t)
_k2=[(cut('k2.wav',a,b,sp),t) for a,b,sp,t in[(3.96,7.35,1.0,15.3),(7.82,9.68,1.0,23.7)]]
_k4=[(cut('k4.wav',a,b,sp),t) for a,b,sp,t in[(.2,.92,1.16,9.93),(1.05,2.36,1.16,10.6),(2.42,3.5,1.16,11.75),(3.6,7.8,1.08,36.5),(7.92,10.2,1.0,41.42),(10.42,14.1,1.0,50.08)]]
for G in(_k2,_k4):
    rr_=_r(np.concatenate([x for x,_ in G]))
    for x,t in G:put(kv,x/rr_*.1,t)
rms=lambda x:np.sqrt(np.mean(x[np.abs(x)>.01]**2))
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
# Zielen, Laser, Zerfall, Halsband
for q in range(3):
    t=T(.045);put(fx,np.sin(2*np.pi*(1500+260*q)*t)*np.exp(-t*30),.30+q*.07,.22)
t=T(.62);f=190+2600*np.exp(-t*9)+60*np.sin(2*np.pi*31*t);ph=2*np.pi*np.cumsum(f)/SR;z_=np.tanh(np.sin(ph)*2.4+.6*np.sin(ph*1.5))*(.65+.35*np.sign(np.sin(2*np.pi*47*t)));put(fx,z_*np.clip((.62-t)/.1,0,1),.52,.34)
t=T(.5);b_=np.sin(2*np.pi*(48+150*np.exp(-t*26))*t)*np.exp(-t*7);put(fx,b_,.52,.75)
t=T(.85);n_=filt(rng.normal(size=len(t)),2200,11000);n_/=np.abs(n_).max();cr=(rng.random(len(t))>.9975).astype(float);cr=np.convolve(cr,np.exp(-np.arange(700)/90),'same');put(fx,(n_*.30+n_*cr*1.1)*np.clip(t/.05,0,1)*np.clip((.85-t)/.4,0,1),1.05,.36)
for d_,g_ in((1.56,1),(1.72,.45),(1.82,.2)):
    t=T(.4);put(fx,sum(np.sin(2*np.pi*fr*t)*np.exp(-t*k) for fr,k in((2350,16),(3720,22),(5480,30)))*.33,d_,.34*g_)
put(fx,sfx('bass-impact',1.2),2.2,.5)
put(fx,sfx('bell-ding',.8),3.0,.16)
t=T(.16);sn=rng.normal(size=len(t))*np.exp(-t*60)+np.sin(2*np.pi*180*t)*np.exp(-t*40);put(fx,sn,4.05,.4);put(fx,sfx('click'),4.15,.4)
put(fx,sfx('whoosh-swish'),4.45,.28)
def squeak(d,up):
    t=T(d);f=(620 if up else 760)+130*np.sin(2*np.pi*3.1*t)+(160*t/d if up else -200*t/d);return np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*2.2)*np.sin(np.pi*t/d)**1.2*(.6+.4*np.sin(2*np.pi*46*t))
put(fx,squeak(.5,1),5.66,.13);put(fx,squeak(.65,0),19.32,.09);put(fx,sfx('click'),20.0,.5)
put(fx,sfx('whoosh-large'),6.0,.25)
for i,x in enumerate([i*60/77 for i in range(9,26)]+[26.12+k*60/77 for k in range(1,4)]):put(fx,drip(1+.05*(i%3)),x,.3+.012*i)
for x in list(np.arange(34.3,40.2,60/77))+list(np.arange(50.35,57.3,60/77)):put(fx,drip(1),x,.42)
for i,x in enumerate(np.arange(41.45,43.7,.17)):put(fx,drip(1+.05*(i%4)),x,.34+.015*i)
for a,n in((9.0,5),(12.88,6),(34.25,5)):
    for i in range(n):
        t=T(.06);put(fx,(np.sin(2*np.pi*(2300 if i%2 else 1800)*t)+rng.normal(size=len(t))*.4)*np.exp(-t*90),a+.02+i*.17,.09)
put(fx,sfx('pop-1'),8.86,.2);put(fx,sfx('pop-2'),12.72,.2);put(fx,sfx('pop-1'),15.35,.2);put(fx,sfx('pop-2'),17.27,.2)
# Tiefer Schlag bei jeder Zeittafel, wie im Vorbild
for t0 in(8.90,12.74,34.14,43.75):
    t=T(.9);put(fx,np.tanh(np.sin(2*np.pi*(46*t+34/9*(1-np.exp(-t*9))))*2)*np.exp(-t*4.2),t0,.55)
hb=26.75
while hb<29:
    for d,g in((0,1),(.13,.7)):
        t=T(.2);put(fx,np.sin(2*np.pi*(58+70*np.exp(-t*30))*t)*np.exp(-t*18),hb+d,.6*g)
    hb+=.42
# Herzschlag in der Stille
hb=20.6
while hb<25.7:
    for d,g in((0,1),(.17,.7)):
        t=T(.22);put(fx,np.sin(2*np.pi*(58+60*np.exp(-t*30))*t)*np.exp(-t*17)+.3*np.sin(2*np.pi*150*t)*np.exp(-t*30),hb+d,.5*g)
    hb+=max(.5,.86-(hb-20.6)*.07)
put(fx,sfx('whoosh-large'),29.12,.4);put(fx,sfx('pop-2'),34.12,.2)
t=T(.12);st_=rng.normal(size=len(t))*np.exp(-t*45)*.6+np.sin(2*np.pi*120*t)*np.exp(-t*30);put(fx,st_,29.62,.6)
put(fx,squeak(.6,1),40.38,.12);put(fx,sfx('click'),41.0,.4)
put(fx,sfx('whoosh-swish'),44.5,.3)
for x in(44.62,45.14,46.02):put(fx,st_,x,.35)
put(fx,sfx('bell-ding',1.2),46.2,.3);put(fx,sfx('bass-impact',1.2),46.2,.45)
t=T(.75);f=260+1500*(t/.75)**2+50*np.sin(2*np.pi*27*t);put(fx,np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*2)*np.sin(np.pi*t/.75)**.7*(.6+.4*np.sign(np.sin(2*np.pi*39*t))),47.3,.2);put(fx,sfx('pop-1'),47.95,.35)
t=T(2.7);put(fx,sum(np.sin(2*np.pi*fr*t+k) for k,fr in enumerate((110,165,220.7,331)))*np.clip(t/.3,0,1)*np.clip((2.7-t)/.25,0,1),47.3,.035)
for x in(48.35,49.75):  # Wuff im Helm
    t=T(.17);f=520*np.exp(-t*6)+170;w_=np.tanh((np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(4*np.pi*np.cumsum(f)/SR)+rng.normal(size=len(t))*.12)*2.2)*np.sin(np.pi*np.clip(t/.17,0,1))**.6;w_=np.convolve(w_,np.ones(14)/14,'same');put(fx,w_,x,.22);put(fx,w_,x+.09,.06)
put(fx,sfx('whoosh-swish'),55.85,.3);put(fx,sfx('bell-ding',.8),56.7,.14);put(fx,sfx('pop-2'),57.3,.3);put(fx,sfx('whoosh-swish'),59.85,.3);put(fx,sfx('bass-impact',1.2),59.95,.4)
for x in []:
    t=T(.15);put(fx,filt(rng.normal(size=len(t)),2500,9000)*np.sin(np.pi*t/.15),x,.10)
# Ohrwurm: eigene alberne Tonfolge, kommt aus den Boxen im Bild
EW=[72,76,79,76,81,79,76,None,74,77,81,77,83,81,77,74]
for i in range(28):
    x=57.42+i*.15;mm_=EW[i%16]
    if mm_ and x<61.4:
        t=T(.14);fr=440*2**((mm_-69)/12);put(fx,filt((np.sign(np.sin(2*np.pi*fr*t))*.5+np.sin(2*np.pi*fr*t))*np.exp(-t*12),300,5000),x,.16 if x<59.9 else .24)
    if i%2==0:
        t=T(.12);put(fx,np.sin(2*np.pi*(60+140*np.exp(-t*40))*t)*np.exp(-t*20),x,.35)
ri=sfx('riser');L=int(1.9*SR);put(fx,ri[-L:]*np.linspace(.1,1,L),26.12-1.9,.3)
put(fx,sfx('bass-impact',1.3),26.12,.75);put(fx,drip(.7),26.12,.9)
room=filt(rng.normal(size=N),60,400);room/=np.abs(room).max();rm=np.zeros(N);rm[int(3.7*SR):int(26.1*SR)]=1;rm[int(34.1*SR):int(43.7*SR)]=1;rm[int(50*SR):]=1;fx+=room*rm*.018

# ---- eigener Phonk-Beat, 154 BPM
from scipy.signal import butter,sosfilt
Q=60/154;S16=Q/4;LK=np.zeros(N);LB=np.zeros(N);LM=np.zeros(N);LH=np.zeros(N)
fl=lambda x,f,t='lp',o=2:sosfilt(butter(o,f,t,fs=SR,output='sos'),x)
def kick():
    t=T(.34);f=50+430*np.exp(-t*34);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8.5);x=np.tanh(x*4.2);c=rng.normal(size=len(t))*np.exp(-t*420)*.5
    return (x+c)*np.clip((.34-t)/.03,0,1)
def bass(m,d):
    t=T(d);fr=440*2**((m-69)/12);g=fr*(1+.35*np.exp(-t*38));p=2*np.pi*np.cumsum(g)/SR;x=np.tanh(np.sin(p)*3.4+.45*np.sin(2*p));x=fl(x,420)+.22*fl(np.tanh(np.sin(p)*9),[180,1100],'bp')
    return x*np.clip(t/.004,0,1)*np.clip((d-t)/.03,0,1)
def bell(m,d=.26,ac=1):
    t=T(d+.05);fr=440*2**((m-69)/12);sq=lambda f:np.sign(np.sin(2*np.pi*f*t))*.6+.4*np.sin(2*np.pi*f*t);x=sq(fr)+.8*sq(fr*1.4983);x=fl(x,[fr*.75,min(9000,fr*6)],'bp');e=.65*np.exp(-t*26)+.35*np.exp(-t*8)
    return np.tanh(x*e*1.7)*ac
def clp():
    t=T(.2);n=fl(rng.normal(size=len(t)),[1000,8000],'bp');e=np.exp(-t*26)
    for d in(0,.009,.019):e+=np.exp(-np.abs(t-d)*500)*.6
    return np.tanh(n*e*1.4)
def ht(o):
    t=T(.13 if o else .045);n=fl(rng.normal(size=len(t)),8000,'hp');return n*np.exp(-t*(22 if o else 95))
# eigene Melodie (f-Moll), 2 Takte zu 16 Schritten; None = Pause
ME=[77,None,None,77,None,80,None,None,79,None,77,None,72,None,None,None, 77,None,None,77,None,84,None,82,None,None,80,None,79,None,76,None,
    77,None,None,77,None,80,None,None,79,None,77,None,72,None,75,None, 73,None,None,73,None,72,None,None,70,None,72,None,76,None,79,None]
BA=[29,29,29,29,29,29,32,32,29,29,29,29,25,25,24,24]
k0=3;k=k0
while k*Q<19.95 or False:
    pass
    if k*Q>=19.95:break
    k+=1
def play(a,b,shift=0):
    q=a
    while q<b:
        t=q*Q;n=q-shift
        put(LK,kick(),t,1)
        put(LB,bass(BA[n%16],Q*.98),t,1)
        if n%2==1:put(LH,clp(),t,.5)
        put(LH,ht(0),t,.12);put(LH,ht(1),t+2*S16,.30);put(LH,ht(0),t+3*S16,.12);put(LH,ht(0),t+S16,.08)
        for s in range(4):
            m=ME[(n*4+s)%64]
            if m:put(LM,bell(m,ac=1 if s==0 else .8),t+s*S16,.5)
        q+=1
play(3,51,3);k1=int(round(26.12/Q));play_t=26.12-k1*Q
_s=[x.copy() for x in(LK,LB,LM,LH)];LK[:]=0;LB[:]=0;LM[:]=0;LH[:]=0
play(k1,k1+8,k1)
off=int(play_t*SR)
for L,o in zip((LK,LB,LM,LH),_s):L[:]=np.roll(L,off)+o
# Sidechain: Bass und Melodie pumpen unter der Kick
sc=np.ones(N);ks=[q*Q for q in range(3,51)]+[26.12+q*Q for q in range(8)]
for t0 in ks:
    z=int(t0*SR);w=np.arange(int(Q*SR))/SR;g=np.clip(w/.17,0,1)**1.6;z2=min(N,z+len(g));sc[z:z2]=np.minimum(sc[z:z2],g[:z2-z])
ON=[(2.20,3.70,0),(7.0,8.05,0),(35.05,36.5,34.3),(53.46,57.4,50.35)]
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
m=v*.92+fx*duck*.62+bm*(1-.52*np.clip(e/.10,0,1))*.44;f=int(.06*SR);m[-f:]*=np.linspace(1,0,f);m=m/np.abs(m).max()*.9;sf.write('mix.wav',m,SR)
