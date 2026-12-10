# Narrator: ElevenLabs "Adam" (voice id pNInz6obpgDQGcFmaJgB, model eleven_v4), one separate take per line -> sfx/vo_l1.mp3 .. vo_l12.mp3
# (one long take cut into lines left word fragments at the cuts). Each take: silence trimmed, played faster with
# high-quality resampling (pitch rises with the speed, at least 1.1x) so it fits its scene, placed at the scene's start.
# Scene times (S, flash, beeps, total) stay as they are, because the film was shot to them.
import json,re,subprocess,numpy as np,soundfile as sf
from cfg import FF
SR=48000;BASE=1.1
LINES=[("l1","In this town, everybody digs for relics… and they drop MONEY."),
("l2","My teacher found a crown. Six hundred coins. Every hour."),
("l3","My best friend found a coin from the Roman Empire. One hundred twenty. Every hour."),
("l4","And me? I found… Grandpa's old shoe. One coin. Per hour."),
("l5","Everybody laughed."),
("l6","So I dug. Day and night."),
("l7","Every coin went into better tools."),
("l8","Then… my detector screamed!"),
("l9","A Unikat. The rarest thing existing. One million coins. Every hour!"),
("l10","Now the richest person in town… is the kid with the shoe."),
("l11","Would YOU have kept digging?"),
("l12","Dig a Museum. Releases December twentieth, twenty twenty-six. Playtest it now, in our Discord!")]
T=json.load(open('timing.json',encoding='utf-8'));OLD={l['id']:l for l in T['lines']}
starts=[OLD[i]['start'] for i,_ in LINES]
def load(n,speed):
    subprocess.run([FF,'-loglevel','error','-y','-i',f'sfx/vo_{n}.mp3','-af',f'aresample=48000,asetrate={SR*speed:.0f},aresample={SR}:filter_size=64:cutoff=0.97','-ac','1',f'_vo_{n}.wav'],check=True)
    x,_=sf.read(f'_vo_{n}.wav');return x
def trim(x):
    k=int(.01*SR);e=np.sqrt(np.convolve(x**2,np.ones(k)/k,'same'));on=np.where(e>.012)[0]
    a=max(on[0]-int(.03*SR),0);b=min(on[-1]+int(.12*SR),len(x));y=x[a:b].copy()
    m=int(.006*SR);y[:m]*=np.linspace(0,1,m);m=int(.03*SR);y[-m:]*=np.linspace(1,0,m);return y,a
def vw(w):return max(1,len(re.findall(r'[aeiouy]+',w.lower())))
def words(txt,x,st):
    # word times: the line is split into phrases at punctuation; phrase borders are put on the longest pauses
    # in the take (in time order), and inside a phrase the time is shared by the words' vowel groups
    ws=txt.split();ph=[[]]
    for k,w in enumerate(ws):
        ph[-1].append(k)
        if w[-1] in '.,!?…' and k<len(ws)-1:ph.append([])
    k=int(.01*SR);e=np.sqrt(np.convolve(x**2,np.ones(k)/k,'same'));q=e<.02
    pauses=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if (j-i)/SR>=.06 and i>0 and j<len(q):pauses.append(((j-i)/SR,i/SR,j/SR))
            i=j
        else:i+=1
    d=len(x)/SR;need=len(ph)-1
    if len(pauses)>=need:cuts=sorted(sorted(pauses,reverse=True)[:need],key=lambda p:p[1])
    else:
        tot=sum(vw(ws[k]) for g in ph for k in g);acc=0;cuts=[]
        for g in ph[:-1]:acc+=sum(vw(ws[k]) for k in g);cuts.append((0,d*acc/tot,d*acc/tot))
    bounds=[(0,cuts[0][1] if cuts else d)]+[(cuts[i][2],cuts[i+1][1] if i+1<len(cuts) else d) for i in range(len(cuts))]
    res=[]
    for g,(a,b) in zip(ph,bounds):
        wt=[vw(ws[k]) for k in g];c=np.cumsum([0]+wt)/sum(wt)
        for n,k in enumerate(g):res.append(dict(s=ws[k],a=round(st+a+(b-a)*c[n],3),b=round(st+a+(b-a)*c[n+1]-.02,3)))
    return res
def words_tr(n,txt,x,st,sp,a0):
    # exact word times from the ElevenLabs transcript of the take (sfx/words_<line>.json), mapped through speed and trim
    try:tw=[w for w in json.load(open(f'sfx/words_{n}.json',encoding='utf-8'))['words'] if w['type']=='word']
    except FileNotFoundError:return words(txt,x,st)
    ws=txt.split()
    if len(tw)!=len(ws):return words(txt,x,st)
    f=lambda t:round(st+max(0,t/sp-a0/SR),3)
    return [dict(s=w,a=f(t['start']),b=f(t['end'])) for w,t in zip(ws,tw)]
N=int(T['total']*SR);mix=np.zeros(N,np.float32);out=[]
for k,(n,txt) in enumerate(LINES):
    st=starts[k];nxt=starts[k+1] if k+1<len(LINES) else T['total']-.3;slot=nxt-st-.15
    raw,_=trim(load(n,1.0));sp=max(BASE,round(len(raw)/SR/slot+.005,3))
    x,a0=trim(load(n,sp));p=int(st*SR);mix[p:p+len(x)]+=x[:N-p]
    out.append(dict(id=n,text=txt,start=round(st,3),end=round(st+len(x)/SR,3),speed=sp,words=words_tr(n,txt,x,st,sp,a0)))
sf.write('vo.wav',mix,SR)
T['lines']=out
json.dump(T,open('timing.json','w',encoding='utf-8'),ensure_ascii=False)
open('timing.js','w',encoding='utf-8').write('window.TIMING='+json.dumps(T,ensure_ascii=False))
for o in out:print(o['id'],o['start'],o['end'],o['speed'],o['text'])
print('total',T['total'])
