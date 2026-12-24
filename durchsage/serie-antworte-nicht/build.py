# Zeitplan + Lippen + Ton je Folge:  python3 build.py N
import json,subprocess,sys,numpy as np
N=int(sys.argv[1]); SR=44100
open('x.mjs','w').write("import e from './episodes.mjs';console.log(JSON.stringify(e))")
EP=json.loads(subprocess.check_output(['node','x.mjs']))[N-1]
def dec(p,sr=SR):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout,dtype=np.float32).copy()
def trim(a,th=.012):
    i=np.where(np.abs(a)>th)[0]; return a[max(0,i[0]-SR//20):i[-1]+SR//8] if len(i) else a
t=0; beats=[]; env={}; vos=[]
for i,b in enumerate(EP['b']):
    sp,line,st,cam,figs=b[:5]; x=b[5] if len(b)>5 else {}
    vid=f'e{N:02d}_{i:02d}'; pre=.12; vo=0
    if sp!='-' and not x.get('silent'):
        a=trim(dec(f'vo/{vid}.mp3')); a*=.16/(np.sqrt((a**2).mean())+1e-9); vo=len(a)/SR; vos.append((t+pre,a,sp))
        hop=SR//30; k=len(a)//hop; r=np.sqrt((a[:k*hop].reshape(k,hop)**2).mean(1)); env[vid]=[round(float(v),2) for v in r/(r.max()+1e-9)]
        dur=vo+pre+.28
    else: dur=x.get('d',1.8); pre=0
    beats.append(dict(t0=round(t,3),t1=round(t+dur,3),vo=vo,pre=pre,vid=vid,sp=sp,line=line if vo else '',set=st,cam=cam,figs=figs,x=x)); t+=dur
end=t; total=end+3.8
hookEnd=next(b['t1'] for b in beats if b['t1']>=3.0)
if hookEnd>6: hookEnd=4.0
json.dump(dict(beats=beats,end=end,total=total,hookEnd=hookEnd),open(f'out/tl{N}.json','w'),ensure_ascii=False)
open(f'out/env{N}.js','w').write('globalThis.VOENV='+json.dumps(env)+';')
# ---- Ton
n=int(total*SR); rng=np.random.default_rng(N); mix=np.zeros(n,np.float32)
def put(a,at,g=1.0):
    i=int(at*SR); a=a[:max(0,n-i)]; mix[i:i+len(a)]+=(a*g).astype(np.float32)
def tm(d): return np.arange(int(d*SR))/SR
def lp(x,k): return np.convolve(x,np.ones(k)/k,mode='same')
def noise(d): return rng.standard_normal(int(d*SR))
def tone(f,d,dec_=.35): x=tm(d); return (np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*np.exp(-x/dec_)*np.minimum(1,x/.005)
def gong(at):
    for j,f in enumerate((784,587,392)): put(tone(f,1.6,.5),at+j*.22,.22)
def hit(at,g=.55): x=tm(1.1); put(np.sin(2*np.pi*(60-22*x)*x)*np.exp(-x/.35)+lp(noise(1.1),30)*np.exp(-x/.18),at,g)
def knock(at):
    for d in (0,.26,.8): x=tm(.2); put((np.sin(2*np.pi*95*x)+lp(noise(.2),8)*1.5)*np.exp(-x/.035),at+d,.55)
def riser(at,d=1.2): x=tm(d); put(lp(noise(d),4)*(x/d)**3+.3*np.sin(2*np.pi*(120*x+200*x*x))*(x/d)**2,at,.3)
for b in beats:
    x=b['x']; s=b['t0']
    if x.get('gong'): gong(s)
    if x.get('knock'): knock(s if not b['line'] else max(0,s-.1))
    if x.get('ring'):
        for d in (0,.7): y=tm(.45); put(np.sin(2*np.pi*950*y)*(np.sin(2*np.pi*24*y)>0)*np.minimum(1,(0.45-y)/.05),s+d,.16)
    if x.get('flash') or x.get('rehook'): hit(s)
    if x.get('phone') or x.get('paper'): y=tm(.3); put(lp(noise(.3),3)*np.sin(np.pi*y/.3),s,.18)
    if x.get('heli') or x.get('speaker'):
        d=b['t1']-s; y=tm(d); put(lp(noise(d),60)*(1+np.sign(np.sin(2*np.pi*11*y)))*2.2,s,.3)
    if x.get('shake') or x.get('open'): d=b['t1']-s; put(lp(noise(d),200)*5,s,.3); 
    if b['sp']=='-':
        k=s+.2
        while k<b['t1']-.2: y=tm(.25); thump=np.sin(2*np.pi*55*y)*np.exp(-y/.07); put(thump,k,.5); put(thump,k+.17,.3); k+=.75
hit(0,.8); knock(.0); riser(max(0,end-1.3)); hit(end,.8); gong(end+.15)
y=tm(total); drone=(np.sin(2*np.pi*48*y)*.5+np.sin(2*np.pi*72.3*y)*.25*(1+np.sin(2*np.pi*.13*y))+lp(noise(total),300)*2)*.07
put(drone,0)
song=dec('../assets/song.mp3')
if len(song): put(np.tile(song,int(n/len(song))+1)[:n],0,.04)
voice=np.zeros(n,np.float32)
for at,a,sp in vos:
    if sp.startswith('r'):
        a=lp(a,4).astype(np.float32); e=np.zeros(len(a)+SR//2,np.float32); e[:len(a)]+=a
        for d,g in ((.09,.35),(.21,.2)): o=int(d*SR); e[o:o+len(a)]+=a*g
        a=e
    i=int(at*SR); a=a[:n-i]; voice[i:i+len(a)]+=a
duck=1-.55*np.clip(lp(np.abs(voice),4000)*14,0,1)
out=voice+mix*duck*.8
out=np.tanh(out*1.2)*.9
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','1','-ar',str(SR),'-i','-',f'out/audio{N}.wav'],input=out.astype(np.float32).tobytes())
print(f'Folge {N}: {total:.1f}s, {len(vos)} Zeilen')
