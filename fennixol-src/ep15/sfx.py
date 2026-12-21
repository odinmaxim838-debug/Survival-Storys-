import json,subprocess,numpy as np,soundfile as sf
from scipy.signal import butter,lfilter
T=json.load(open('timing.json'));L={l['id']:l for l in T['lines']};B=T['beats']
W=lambda i,k:L[i]['words'][k]['s']
SR=44100;N=int(T['total']*SR)
vo,vsr=sf.read('vo.wav');assert vsr==SR
vo=vo.mean(1) if vo.ndim>1 else vo
vo=np.pad(vo,(0,max(0,N-len(vo))))[:N];voN=vo/np.abs(vo).max()*.9
S='../assets/sfx/'
rng=np.random.default_rng(15)
def ld(n):
    a,sr=sf.read(S+n+'.wav');a=a.mean(1) if a.ndim>1 else a
    if sr!=SR:a=np.interp(np.arange(int(len(a)*SR/sr))/SR,np.arange(len(a))/sr,a)
    return a
fx=np.zeros(N)
def put(t,a,g=1.0,end=False):
    a=a*g;p=int((t-(len(a)/SR if end else 0))*SR)
    if p<0:a=a[-p:];p=0
    a=a[:max(0,N-p)];fx[p:p+len(a)]+=a
def add(t,n,g=.4,end=False,tail=None):
    a=ld(n)
    if tail:a=a[-int(tail*SR):]
    put(t,a,g,end)
def bp(x,lo,hi,o=2):
    b,a=butter(o,[lo/(SR/2),hi/(SR/2)],'band');return lfilter(b,a,x)
def lp(x,f,o=2):
    b,a=butter(o,f/(SR/2),'low');return lfilter(b,a,x)
tt=lambda d:np.arange(int(d*SR))/SR
def thunk(g=1):  # Schaufel in Erde
    t=tt(.28);body=np.sin(2*np.pi*(95*np.exp(-t*9)+45)*t)*np.exp(-t*16)
    n=bp(rng.standard_normal(len(t)),500,2600)*np.exp(-t*30)*.9
    gr=bp(rng.standard_normal(len(t)),2500,6000)*np.exp(-t*55)*.35
    return (body*1.2+n+gr)*g
def clank(g=1):
    t=tt(.9);a=sum(np.sin(2*np.pi*f*t+p)*np.exp(-t*d)*w for f,p,d,w in[(640,0,7,1),(1310,1,9,.7),(2150,2,12,.5),(3020,3,16,.35)])
    return (a*.5+bp(rng.standard_normal(len(t)),1500,5000)*np.exp(-t*40)*.5)*g
def step(g=1):
    t=tt(.22);return (np.sin(2*np.pi*(70*np.exp(-t*8)+34)*t)*np.exp(-t*14)*1.3+bp(rng.standard_normal(len(t)),120,700)*np.exp(-t*24)*.5)*g
def kick(g=1):
    t=tt(.3);return (bp(rng.standard_normal(len(t)),300,3000)*np.exp(-t*22)*.9+np.sin(2*np.pi*(180*np.exp(-t*12)+60)*t)*np.exp(-t*10))*g
def coin(f=1318,g=1,d=.9):
    t=tt(d);a=(np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*1.5*t)+.35*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*7)*(1-np.exp(-t*900))
    return a*.5*g
def ice(g=1):
    t=tt(1.2);a=sum(np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,d in[(2093,3),(2637,4),(3136,5),(3951,7)])*.25
    return (a+bp(rng.standard_normal(len(t)),4000,9000)*np.exp(-t*14)*.4)*g
def shimmer(g=1,d=1.6):
    t=tt(d);a=sum(np.sin(2*np.pi*f*t+k)*np.exp(-t*(2+k)) for k,f in enumerate([1046,1318,1568,2093,2637,3136]))*.2
    return a*g
def murmur(d,g=1,lo=250,hi=1700,rate=3.3):
    t=tt(d);n=bp(rng.standard_normal(len(t)),lo,hi)
    m=.55+.45*np.abs(np.sin(2*np.pi*rate*t+np.cumsum(rng.standard_normal(len(t)))*.0006))*(.7+.3*np.sin(2*np.pi*1.7*t))
    return n*m*g

S0=lambda i:L[i]['start']
Wd=lambda i,k:L[i]['words'][k]['s']
def noise(d,lo,hi):
    return bp(rng.standard_normal(int(d*SR)),lo,hi)
# ---------- Hook ----------
add(0.0,'bass-impact',.9)
for s in B['strikeHook']:put(s,thunk(),.85)
t=tt(3.1);put(0,np.sin(2*np.pi*(46+10*t)*t)*(t/3.1)**2*.35)
put(0,murmur(9.0,1,250,1700)*np.minimum(1,tt(9.0)/.6)*np.minimum(1,(9.0-tt(9.0))/1.2),.14)
add(Wd('hook',6)-.05,'whoosh-swish',.4);add(Wd('hook',10),'bell-ding',.6);put(Wd('hook',10),shimmer(1,1.4),.6)
add(Wd('hook',12)-.05,'whoosh-swish',.4);add(Wd('hook',16),'pop-1',.5);put(Wd('hook',16),clank(),.45)
# ---------- a ----------
add(S0('a')-.05,'whoosh-swish',.4)
t=tt(1.2);put(Wd('a',5)-.3,noise(1.2,700,3800)*(0.6+.4*np.sin(2*np.pi*55*t))*np.minimum(1,t/.1)*np.minimum(1,(1.2-t)/.2),.28)
add(Wd('a',6)-.03,'whoosh-swish',.35);add(Wd('a',7),'bell-ding',.55);put(Wd('a',7),shimmer(1,1.3),.6)
add(Wd('a',8)-.05,'riser',.4,end=False,tail=1.8)
add(Wd('a',11)-.05,'whoosh-swish',.35)
for k in (14,16):
    for j in range(4):put(Wd('a',k)+j*.12,coin(1318+j*220,.8),.6)
# ---------- b ----------
add(S0('b')-.05,'whoosh-swish',.35);add(Wd('b',3)-.05,'whoosh-swish',.3)
for k in (6,7,8,10):add(Wd('b',k),'pop-2',.5);add(Wd('b',k)+.02,'click',.3)
put(Wd('b',5)-.1,clank(),.4)
# ---------- c ----------
add(S0('c')-.05,'whoosh-swish',.35)
for i,s in enumerate(B['laugh']):add(s,'pop-1',.55);put(s+.15,np.sin(2*np.pi*(180-20*i)*tt(.18))*np.exp(-tt(.18)*14),.4)
put(Wd('c',5),np.sin(2*np.pi*80*tt(1.6))*np.exp(-tt(1.6)*2.2),.5)
add(Wd('c',8),'bass-impact',.7)
for s in B['strikeC']:put(s,thunk(),1.0)
# ---------- d: Zeitraffer ----------
for s in B['strikeD']:put(s,thunk(),.85)
put(Wd('d',0),shimmer(1,1.6),.4);add(Wd('d',2)-.05,'whoosh-large',.4)
add(Wd('d',4)-.02,'pop-1',.4);put(Wd('d',4),np.sin(2*np.pi*140*tt(.6))*np.exp(-tt(.6)*6),.4)
d_r=Wd('d',5);dd=E0=L['d']['end']-d_r+.2
t=tt(dd);put(d_r,noise(dd,1800,9000)*np.minimum(1,t/.15)*np.minimum(1,(dd-t)/.5),.35)
put(d_r+.15,noise(1.6,40,200)*np.exp(-tt(1.6)*2.6),1.4);add(d_r+.15,'bass-impact',.9)
# ---------- e ----------
for s in [S0('e')+.3+i*.55 for i in range(4)]:put(s,thunk(),.9)
put(B['hit'],clank(),1.0);put(B['hit'],thunk(),.6);add(B['hit']+.04,'bass-impact',.7)
dg=B['glow']-B['glowStart'];t=tt(dg);put(B['glowStart'],np.sin(2*np.pi*(55+25*t/dg)*t)*(t/dg)**1.5*.5)
add(B['glow'],'riser',.5,end=True,tail=2.5)
add(B['glow'],'whoosh-large',.55);add(B['glow']+.02,'bass-impact',.8);add(B['glow'],'camera-flash',.35);put(B['glow'],shimmer(1.0,1.6),.8)
add(B['rise']-.02,'bass-impact',1.0);add(B['rise'],'whoosh-large',.5);add(B['rise']+.05,'bell-ding',.7);put(B['rise']+.1,shimmer(1.0,1.8),1.0)
# ---------- f ----------
add(S0('f')-.05,'whoosh-swish',.35)
for i in range(3):put(S0('f')+.3+i*.12,np.sin(2*np.pi*(400+60*i)*tt(.3))*np.exp(-tt(.3)*12),.25)
add(B['flyA']-.05,'whoosh-large',.55);add(B['flyA']+.5,'whoosh-swish',.4)
add(B['flyB'],'bell-ding',.8);add(B['flyB'],'bass-impact',.5);add(B['flyB'],'camera-flash',.3);put(B['flyB'],shimmer(1,1.5),.8)
for i,c in enumerate(B['coinTicks']):put(c,coin(1318 if i%2 else 1760,1.0 if i%2==0 else .75),.85)
# ---------- g ----------
g0=S0('g')
put(g0-.1,murmur(3.6,1,500,3200,5.2)*np.minimum(1,tt(3.6)/.3)*np.minimum(1,(3.6-tt(3.6))/.4),.22)
add(g0-.05,'whoosh-swish',.35)
# ---------- h ----------
h0=S0('h');add(h0-.05,'whoosh-swish',.3)
t=tt(2.2);put(h0,np.sin(2*np.pi*55*t)*np.sin(np.pi*t/2.2)**2*.3+np.sin(2*np.pi*82.4*t)*np.sin(np.pi*t/2.2)**2*.18)
for i,k in enumerate([h0+1.9,h0+2.6,h0+3.15]):put(k,np.sin(2*np.pi*62*tt(.35))*np.exp(-tt(.35)*11),1.0-.0*i);add(k,'click',.25)
add(B['dive']-.05,'whoosh-large',.6)
add(B['gem'],'riser',.55,end=True,tail=2.6)
add(B['gem'],'bass-impact',1.0);add(B['gem'],'bell-ding',.7);put(B['gem'],shimmer(1,2.2),1.0);add(B['gem'],'camera-flash',.3)
# ---------- Re-Hooks ----------
for i,k in enumerate(B['rh']):
    add(k-.08,'whoosh-swish',.45);add(k,'bass-impact',.5 if i else .7)
# ---------- Karte ----------
c0=B['card'];add(c0,'whoosh-swish',.35)
for dt in [.12,.85,1.8]:add(c0+dt,'pop-1' if dt<1 else 'pop-2',.45)

# ---------- Mix ----------
k=int(.06*SR);ve=np.clip(np.convolve(np.abs(voN),np.ones(k)/k,'same')/.05,0,1)
mix=voN+fx*(1-.45*ve)*.85
sf.write('mix_raw.wav',np.tanh(mix*1.0),SR)
subprocess.run('ffmpeg -loglevel error -y -i mix_raw.wav -af loudnorm=I=-12.4:TP=-1.5:LRA=9,alimiter=limit=0.89:level=disabled -ar 48000 -ac 2 mix.wav',shell=True,check=True)
print('ok',T['total'])
