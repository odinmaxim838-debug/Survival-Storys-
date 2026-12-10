# Mix: narrator (vo.wav) + user sounds in sfx/ (riser.mp3 builds tension before the Unikat, stinky.mp3 on the shoe,
# music.mp3 as quiet background, ducked under the voice) + synthesized effects. Output mix.wav at -14 LUFS.
import json,subprocess,numpy as np,soundfile as sf
from cfg import FF,wav
T=json.load(open('timing.json',encoding='utf-8'));L={l['id']:l for l in T['lines']};S=T['S'];FL=T['flash']
wt=lambda i,k:L[i]['words'][k]['a']
SR=48000;N=int(T['total']*SR)
vo,_=sf.read('vo.wav');vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
def load(n):
    wav('sfx/%s.mp3'%n,'_%s.wav'%n,SR);a,_=sf.read('_%s.wav'%n);return a
fx=np.zeros(N)
import random as _r
class RG:                                   # numpy.random is blocked on this PC (app control), stdlib random instead
    def __init__(s,seed):s.r=_r.Random(seed)
    def standard_normal(s,n):
        u=np.frombuffer(s.r.randbytes(8*n),dtype=np.uint16).reshape(n,4).astype(np.float64);return (u.sum(1)/65535-2)*1.73
    def random(s):return s.r.random()
rg=RG(3)
def add(t,a,g=1):
    p=int(max(0,t)*SR);a=a[:max(0,N-p)];fx[p:p+len(a)]+=a*g
tt=lambda d:np.arange(int(d*SR))/SR
def band(x,lo,hi):
    f=np.fft.rfft(x);fr=np.fft.rfftfreq(len(x),1/SR);f*=1/(1+(lo/(fr+1))**4)/(1+(fr/hi)**4);y=np.fft.irfft(f,len(x));return y/(np.abs(y).max()+1e-9)
noise=lambda d,lo,hi:band(rg.standard_normal(int(d*SR)),lo,hi)
def sweep(f0,f1,d):
    t=tt(d);f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/SR)
def env(n,a=.01,k=5):
    t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t*k)
def boom(d=1.1): x=sweep(110,30,d);n=noise(d,20,600);return (x+n*.7)*env(len(x),.004,4)
def whoosh(d=.45,lo=300,hi=3500):
    x=noise(d,lo,hi);return x*np.sin(np.pi*tt(d)[:len(x)]/d)**2
def pop(f=700): x=sweep(f,f*2.2,.09);return x*env(len(x),.003,35)
def ding(f=1320,d=.7):
    t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.5*t))*env(len(t),.003,6)
def coins(t0,n,g=.14,sp=.07):
    for k in range(n): add(t0+k*sp+rg.random()*.03,ding(1500+(k%6)*210+rg.random()*80,.35),g)
def thud(): x=noise(.18,60,900);return x*env(len(x),.004,22)
def beep(f): t=tt(.085);return np.sin(2*np.pi*f*t)*np.minimum(1,t/.004)*np.minimum(1,(.085-t)/.02)
def sad(): t=tt(.9);f=330*(.72**(t/.9));return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.25*np.minimum(1,t/.03)*np.minimum(1,(.9-t)/.3)
def choir(d=2.6):
    t=tt(d);o=np.zeros(len(t))
    for f in(220,277.18,329.63,440,554.37,659.26,880):
        v=1+.006*np.sin(2*np.pi*5.2*t+f);o+=sum(np.sin(2*np.pi*f*h*np.cumsum(v)/SR)/h**1.6 for h in(1,2,3,4))
    return o/np.abs(o).max()*np.minimum(1,t/.25)*np.minimum(1,(d-t)/1.1)
def cut(a,d,fade=.25):
    a=a[:int(d*SR)].copy();m=int(fade*SR);a[-m:]*=np.linspace(1,0,m);return a
F2,F3,F4=wt('l2',4)-.05,wt('l3',5)-.05,wt('l4',4)
# --- user sounds ---
ri=load('riser');ri=ri/np.abs(ri).max();r0=FL-5.22;ri=cut(ri,FL-r0+.05,.06);add(r0,ri,.9)
st=load('stinky');st=cut(st[int(.2*SR):],2.9,.5);st=st/np.abs(st).max();add(F4-.05,st,.75)
# --- scene 1: hook hit, digging, money ---
add(0,boom(1.2),1.1);add(.12,boom(.6),.5)
for k in range(8): add(.5+k*.42,thud(),.35)
M=wt('l1',10);add(M,boom(.8),.8);add(M,ding(1320),.5);coins(M+.05,16)
# --- finds ---
for F,v,f in((F2,wt('l2',5),1320),(F3,wt('l3',10),990)):
    add(F-.35,whoosh(.35),.5);add(F,boom(.8),.85);add(F,ding(f),.55);add(F+.08,ding(f*1.5),.4);coins(F+.15,10);add(v,pop(600),.5);coins(v+.05,12,.12)
add(F4-.5,sweep(300,900,.45)*np.linspace(.1,1,int(.45*SR)),.25);add(wt('l4',7)+.42,pop(420),.7);add(wt('l4',7)+.45,ding(880,.3),.25)
# --- laughed / dig montage / shop ---
add(S[4]+.05,boom(.6),.5);add(wt('l5',1)+.5,sad(),.5)
for k in range(int((S[6]-S[5]-.3)/.33)): add(S[5]+.2+k*.33,thud(),.5);add(S[5]+.2+k*.33+.16,pop(900+k*25),.12)
add(S[5]-.2,whoosh(.4),.5);add(S[6]-.25,whoosh(.4),.5)
for k,b in enumerate((.75,1.75,2.75)):
    add(S[6]+b,ding(1568+k*200,.5),.5);add(S[6]+b+.09,ding(2093+k*260,.6),.45);add(S[6]+b,thud(),.4)
add(S[6]+3.05,ding(1760),.4)
# --- detector: beeps get faster and higher, then white-out, boom, choir ---
for i,b in enumerate(T['beeps']): add(b,beep(900+i*45),.55)
add(FL,boom(1.4),1.2);add(FL+.02,choir(),.75);add(FL+.1,ding(1760,1.2),.4)
# --- showcase ---
M9=wt('l9',6);add(M9-.3,whoosh(.35),.5);add(M9,boom(1.0),1.0);add(M9,noise(.5,2500,9000)*env(int(.5*SR),.002,9),.5);coins(M9+.05,34,.15,.05)
add(M9+1.9,ding(1760),.5);add(M9+1.95,ding(2637),.4)
add(S[9],boom(.6),.6);coins(S[9]+.1,10,.1);add(wt('l10',11),ding(1320),.45)
add(S[10]-.2,whoosh(.35),.5);add(S[10],boom(.5),.6);add(S[10]+.3,pop(520),.5);add(S[10]+.42,pop(420),.5);add(S[10]+.6,pop(700),.5)
add(S[11]-.2,whoosh(.35),.5);add(S[11],boom(.7),.7);D=wt('l12',5);add(D,ding(1320),.5);add(D+.08,ding(1980),.4);coins(D+.1,12,.1)
add(T['total']-1.6,whoosh(.4),.4);add(T['total']-1.4,ding(990),.35)
for k in(1,2,3,5,6,7,9): add(S[k]-.18,whoosh(.3),.3)
# --- mood beds: one ambience per place, always faded in and out and kept quiet ---
def bed(t0,t1,x,g,fi=.6,fo=.6):
    n=int((t1-t0)*SR);x=np.resize(x,n);tl=np.arange(n)/SR
    add(t0,x*np.minimum(1,tl/fi)*np.clip((t1-t0-tl)/fo,0,1),g)
def lfo(d,f,lo=.4):
    t=tt(d);return lo+(1-lo)*(.5+.5*np.sin(2*np.pi*f*t))
def birds(d):
    o=np.zeros(int(d*SR))
    for k in range(int(d*2.2)):
        p=int(rg.random()*(d-.3)*SR);f0=2600+rg.random()*1800;c=sweep(f0,f0*(1.25+rg.random()*.4),.07+rg.random()*.06)
        c=c*np.sin(np.pi*np.arange(len(c))/len(c));o[p:p+len(c)]+=c*(.4+rg.random()*.6)
    return o/np.abs(o).max()
def crickets(d):
    t=tt(d);return np.sin(2*np.pi*4400*t)*(np.sin(2*np.pi*28*t)>.6)*(np.sin(2*np.pi*.9*t)>-.2)
def drone(d,fs=(110,130.81,164.81)):
    t=tt(d);o=sum(np.sin(2*np.pi*f*t+np.sin(2*np.pi*.15*t)*.8)+.3*np.sin(2*np.pi*f*2*t) for f in fs);return o/np.abs(o).max()
def heart():
    x=sweep(70,40,.12)*env(int(.12*SR),.004,25);y=np.zeros(int(.36*SR));y[:len(x)]+=x;y[int(.2*SR):int(.2*SR)+len(x)]+=x*.7;return y
def crowd(d,lo=300,hi=3200):
    return noise(d,lo,hi)*lfo(d,3.1,.55)*lfo(d,.7,.6)
bed(0,S[1]+.2,birds(S[1]+.2),.10)                                  # village morning
bed(S[1]-.1,S[2]+.1,birds(S[2]-S[1]+.2),.08)
bed(S[2]-.1,S[3]+.1,noise(S[3]-S[2]+.2,180,2600)*lfo(S[3]-S[2]+.2,.35,.7),.07)   # river
bed(S[3]-.1,16.4,birds(16.4-S[3]+.1),.06)
bed(17.6,S[5],drone(S[5]-17.6),.07,1.5,.8)                        # sad pad from the shoe to the laughing
bed(18.4,S[5],noise(S[5]-18.4,150,900)*lfo(S[5]-18.4,.2,.4),.06,1.5,.6)   # cold wind
bed(21.0,29.4,noise(29.4-21.0,900,7500)*lfo(29.4-21.0,.13,.75),.075,1.6,1.0)   # rain, heaviest at night
bed(S[5],26.6,noise(26.6-S[5],80,400)*lfo(26.6-S[5],.09,.5),.06,.4,.6)
bed(S[5],26.6,crickets(26.6-S[5]),.025,.6,.6)
add(S[5]+.15,(noise(2.4,25,180)*env(int(2.4*SR),.25,1.4)),.22)  # distant thunder
bed(26.6,S[6],birds(S[6]-26.6),.07,.8,.4)                         # dawn
bed(S[6],33.6,noise(33.6-S[6],60,260),.04,.3,.3)                  # shop room tone
add(S[6]+.12,ding(2349,1.2),.18);add(S[6]+.2,ding(3136,1.0),.12)   # door bell
bed(33.6,36.6,noise(3,120,1400)*lfo(3,.25,.5),.06,.6,.5)          # dusk wind in the forest
for k in(0,.55): add(34.1+k,sweep(410,360,.32)*env(int(.32*SR),.04,6),.06)   # owl
hb=36.4
while hb<FL-.25: add(hb,heart(),.32);hb+=max(.42,.95-(hb-36.4)*.22) # heartbeat speeds up with the beeps
bed(S[8]+.2,S[9],drone(S[9]-S[8]-.2,(220,277.18,329.63)),.05,1.2,.6)   # warm wonder pad
add(42.95,crowd(.7,500,3800)*np.sin(np.pi*tt(.7)/.7),.12)         # villagers gasp
bed(S[9],S[10],crowd(S[10]-S[9]),.08,.4,.6)                     # cheering at the museum
bed(S[11],T['total'],crowd(T['total']-S[11]),.07,.8,1.4)
bed(S[9],T['total'],birds(T['total']-S[9]),.05,.8,1.4)
# --- music: quiet bed, ducked under the voice, silent gap around the white-out ---
mu=load('music');mu=np.resize(mu,N)/ (np.sqrt((mu**2).mean())*8)       # about -18 dBFS rms before ducking
k=int(.05*SR);e=np.convolve(np.abs(vo),np.ones(k)/k,'same');e=np.convolve(e,np.ones(int(.25*SR))/int(.25*SR),'same');vn=np.abs(vo).max()
duck=1-.55*np.clip(e/(.05*vn),0,1)
t=np.arange(N)/SR;gate=np.minimum(1,t/.4)*np.clip((T['total']-t)/1.2,0,1)*(1-np.clip(1-np.abs(t-FL)/.9,0,1)*.85)
gate*=1-.6*np.clip((t-17.4)/1.2,0,1)*np.clip((S[6]-t)/1.5,0,1)      # music steps back while the story is sad
mix=vo/vn*.9+fx*(1-.45*np.clip(e/(.05*vn),0,1))*.5+mu*duck*gate*.85
mix=mix/np.abs(mix).max()*.7                                   # headroom instead of soft clipping (tanh made the voice crackle)
sf.write('mix_raw.wav',mix.astype(np.float32),SR,subtype='FLOAT')
subprocess.run([FF,'-loglevel','error','-y','-i','mix_raw.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.89:attack=5:release=60:level=disabled','-ar','48000','-ac','2','mix.wav'],check=True)
print('mix ok',T['total'])
