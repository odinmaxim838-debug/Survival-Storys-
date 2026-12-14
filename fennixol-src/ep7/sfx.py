import json,numpy as np,soundfile as sf,subprocess
T=json.load(open('timing.json'));L={l['id']:l for l in T['lines']}
W=lambda i,k:L[i]['words'][k]['s']
SR=48000;N=int(T['total']*SR)
vo,vsr=sf.read('vo.wav');vo=np.interp(np.arange(N)/SR,np.arange(len(vo))/vsr,vo)
fx=np.zeros(N);rg=np.random.default_rng(7)
def add(t,a,g=1):
    p=int(t*SR)
    if p<0 or p>=N:return
    a=a[:N-p];fx[p:p+len(a)]+=a*g
tt=lambda d:np.arange(int(d*SR))/SR
def band(x,lo,hi):
    f=np.fft.rfft(x);fr=np.fft.rfftfreq(len(x),1/SR);f*=1/(1+(lo/(fr+1))**4)/(1+(fr/hi)**4);y=np.fft.irfft(f,len(x));return y/(np.abs(y).max()+1e-9)
noise=lambda d,lo,hi:band(rg.standard_normal(int(d*SR)),lo,hi)
def sweep(f0,f1,d,vib=0,vf=0):
    t=tt(d);f=f0*(f1/f0)**(t/d)*(1+vib*np.sin(2*np.pi*vf*t));return np.sin(2*np.pi*np.cumsum(f)/SR)
def env(n,a=.01,k=5):
    t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t*k)
def boom(d=1.1):x=sweep(110,30,d);n=noise(d,20,600);return (x+n*.7)*env(len(x),.004,4)
def whoosh(d=.45,lo=300,hi=3500):x=noise(d,lo,hi);return x*np.sin(np.pi*tt(d)[:len(x)]/d)**2
def pop(f=700):x=sweep(f,f*2.2,.09);return x*env(len(x),.003,35)
def meow():
    d=.55;t=tt(d);f0=rg.uniform(600,820);f=f0*(1+.5*np.sin(np.pi*t/d))
    x=np.sin(2*np.pi*np.cumsum(f)/SR)+.5*np.sin(4*np.pi*np.cumsum(f)/SR)+.25*np.sin(6*np.pi*np.cumsum(f)/SR)
    return x*np.sin(np.pi*t/d)**.7*.6
def woof():
    d=.22;x=sweep(rg.uniform(300,380),160,d)+.6*noise(d,300,2500);return x*env(len(x),.004,14)
def thud(v=1):
    x=sweep(95,38,.35)*env(int(.35*SR),.002,11);n=noise(.2,60,700)*env(int(.2*SR),.001,25);x[:len(n)]+=.4*n;return x*v
def crash():
    d=.9;n=noise(d,200,9000)*env(int(d*SR),.002,5);b=boom(.8);n[:len(b)]+=b*.8;return n
def neigh():
    d=1.1;t=tt(d);x=sweep(700,1500,d*.45,.03,30);y=sweep(1500,520,d*.55,.04,34);z=np.concatenate([x,y])[:len(t)];return (z+.3*noise(d,1500,6000)[:len(z)])*np.sin(np.pi*t[:len(z)]/d)**.6*.6
def trumpet():
    d=1.6;t=tt(d);f=420+260*np.sin(np.pi*t/d)**.5*(t/d<.6)+80*(t/d);ph=2*np.pi*np.cumsum(f)/SR
    x=np.sign(np.sin(ph))*.5+np.sin(ph)+.4*noise(d,800,5000);return x*np.minimum(1,t/.05)*np.exp(-np.maximum(0,t-d*.6)*4)*.55
def bell(d=3.5,f=392):
    t=tt(d);y=0
    for r,a,dec in[(1,1,1.3),(2.0,.6,1.8),(2.76,.5,2.2),(4.07,.35,3),(5.4,.25,3.6)]:y=y+a*np.sin(2*np.pi*f*r*t+rg.uniform(0,6))*np.exp(-t*dec)
    return y*np.minimum(1,t/.003)
def riser(d,f0=180,f1=1400):t=tt(d);k=t/d;return (sweep(f0,f1,d)*.5+noise(d,800,7000)*.5)*k**2
def tick(h=1):x=noise(.05,1500,6000)*env(int(.05*SR),.001,90);return x*h
def ding(f=1320):t=tt(.9);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*env(len(t),.003,5)
tA,tB,tC,tD,tE,tF,tG,tT,tI,tJ,tK=[L[i]['start'] for i in 'abcdefgtijk']
FL=W('t',2);STAMP=tB+1.4;STEND=tD-.1;BURST=L['d']['end']+.12;BACKCUT=tK+2.7
# hook rain
for k,tm in enumerate([.12,.7,1.15,1.7,2.1,2.7,3.2,3.7,4.2,4.5,4.8,5.0,5.2]):add(tm,meow() if k%2==0 else woof(),.3+.05*k/3)
add(W('hook',10)-.1,boom(1.4),.8);add(W('hook',10)-.2,riser(.5,150,900),.3)
add(W('hook',9),whoosh(.6,200,2500),.3)
cuts=[tA-.2,tB-.05,STAMP,STEND+.02,tF-.1,tG-.05,tT-.02,tI-.1,tJ-.05,tK-.05,BACKCUT]
for c in cuts:add(c-.1,whoosh(.32),.45)
add(tA+4.45,pop(500),.5)
for k in range(6):add(tA+5.0+k*.5,pop(380+k*50),.15)
add(W('b',2),pop(900),.4);add(W('b',4)+.05,neigh(),.6);add(STAMP-.05,boom(.9),.7)
# stampede hooves
t0=STAMP;k=0
while t0<STEND:
    v=.45+.55*min(1,(t0-STAMP)/1.2)
    add(t0,thud(.55*v),1);add(t0+.07,thud(.4*v),1);t0+=.19
add(STAMP+.8,neigh(),.5);add(STAMP+3.4,neigh(),.45);add(W('c',4),boom(.8),.5);add(W('c',5),boom(.8),.5);add(W('c',6),boom(1),.7)
# mayor / hut / elephant
add(tD+.7,whoosh(.5,200,2000),.3)
t0=W('d',10)
for k in range(16):add(t0+k*.08*(1-k/40),thud(.12+k*.02),1)
add(t0,riser(BURST-t0,60,500),.5)
add(BURST-.02,crash(),1);add(BURST-.02,boom(1.4),1.1);add(BURST+.12,trumpet(),.85)
add(W('e',5),boom(.7),.35)
# sky
add(W('f',8)-.55-.1,riser(.9,200,1600),.4);add(W('f',8)+.35,crash(),.9)
add(tG,riser(2.4,80,700),.45)
ts=tG+1.5;k=0
while ts<tT-.35:
    add(ts+.9,crash(),.55);add(ts+.9,boom(.5),.5);add(ts+.5,whoosh(.45,150,2500),.2);ts+=.36;k+=1
add(W('g',16),riser(FL-W('g',16)-.2,200,2200),.5)
# bell pull & clang
for k in range(3):add(tT+.25+k*.3,bell(1.2,260),.25)
add(FL,bell(4.5,392),1.2);add(FL,boom(1.6),1.2);add(FL,noise(.7,300,9000)*env(int(.7*SR),.004,4),.5)
# after cancel: duck everything except wind/room tone
post=np.zeros(N);post[int(FL*SR):]=1
fxd=fx.copy();fxd[int((FL+.9)*SR):]*=0  # nothing leaks after the clang tail
fx=fxd
wind=noise(T['total'],100,900)*.04
amb=np.zeros(N);i0=int((FL+.4)*SR);i1=int((tJ-.2)*SR);amb[i0:i1]=wind[:i1-i0]*np.minimum(1,np.arange(i1-i0)/(SR*1.5))
fx+=amb
# clock restarts
for k in range(int((W('j',5)-(tJ+.3))/.5)):add(tJ+.3+k*.5,tick(.9),.7)
add(W('j',3),thud(1),.6);add(W('j',4),boom(.8),.6)
add(W('j',5),ding(880),.5);add(W('j',5)-.3,riser(.3,300,3000),.35)
add(W('j',5)+.02,boom(1.5),1.1);add(W('j',5)+.02,whoosh(.9,150,3000),.6)
# loop back: rain again
add(BACKCUT-.1,whoosh(.4),.5)
for k,tm in enumerate([BACKCUT+.3,BACKCUT+.65,BACKCUT+.9,BACKCUT+1.2,BACKCUT+1.45]):add(tm,meow() if k%2==0 else woof(),.4)
add(BACKCUT+.9,boom(1),.5)
# voice envelope for ducking
k=int(.06*SR);e=np.convolve(np.abs(vo),np.ones(k)/k,'same');ve=np.clip(e/.05,0,1)
# music
subprocess.run(f'ffmpeg -loglevel error -y -ss 28 -t {T["total"]+1} -i ../assets/music/Numbers-Temporex-Instrumental.mp3 -ar 48000 -ac 1 mus.wav',shell=True,check=True)
mu,_=sf.read('mus.wav');mu=np.pad(mu,(0,max(0,N-len(mu))))[:N]
mu/= (np.sqrt(np.mean(mu**2))+1e-9)
voN=vo/np.abs(vo).max()*.9
vr=np.sqrt(np.mean(voN[np.abs(voN)>.02]**2))
mg=vr*10**(-20/20)
t=np.arange(N)/SR
mgain=np.ones(N)
dip=np.interp(t,[FL-.1,FL+.15,tI+.5,tJ+.3,tJ+1.5,T['total']],[1,.12,.12,.4,1,1]);mgain*=dip
duck=1-.45*np.convolve(ve,np.ones(int(.15*SR))/(.15*SR),'same')
fade=np.minimum(1,t/1.0)*np.minimum(1,(T['total']-t)/3.0)
music=mu*mg*mgain*duck*fade
fxs=fx/(np.abs(fx).max()+1e-9)
mix=voN+fxs*(1-.5*ve)*.5+music
sf.write('mix_raw.wav',np.tanh(mix*1.05),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-13:TP=-1.5:LRA=9,alimiter=limit=0.9:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('ok',T['total'],vr,mg)
