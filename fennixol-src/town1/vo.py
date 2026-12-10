# Narrator: ElevenLabs "Adam" (voice id pNInz6obpgDQGcFmaJgB, model eleven_v4), one take for the whole script -> sfx/vo_adam_raw.mp3
# Word times come from the ElevenLabs transcript (words.json). Each line is cut out, played 1.1x faster by resampling
# (so the pitch rises with the speed, +1.65 semitones) and placed on its scene.
import json,numpy as np,soundfile as sf
from cfg import wav
SPEED=1.1;SR=48000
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
PLAN=[0.05,4.15,9.2,14.3,19.75,23.3,29.3,36.3,39.6,45.1,48.6,50.5]   # earliest start per line (s)
W=json.load(open('words.json',encoding='utf-8'))
wav('sfx/vo_adam_raw.mp3','vo_raw.wav',SR);raw,_=sf.read('vo_raw.wav')
out=[];buf=[];i=0;prev_end=-9;flash=0
wav('sfx/vo_adam_l12.mp3','vo_l12.wav',SR);raw12,_=sf.read('vo_l12.wav')
if raw12.ndim>1:raw12=raw12.mean(1)
def est_words(txt,x):                      # separate take for the last line: trim silence, spread words by length
    e=np.abs(x);on=np.where(e>.02)[0];a=max(on[0]/SR-.05,0);b=min(on[-1]/SR+.2,len(x)/SR)
    ws=txt.split();wt=[len(w)+(4 if w[-1] in '.,!' else 1) for w in ws];c=np.cumsum([0]+wt)/sum(wt)
    return a,b,[(w,a+(b-a)*c[k],a+(b-a)*c[k+1]) for k,w in enumerate(ws)]
for n,(lid,txt) in enumerate(LINES):
    if lid=='l12':
        a,b,ws=est_words(txt,raw12);seg=raw12[int(a*SR):int(b*SR)].copy()
        seg=np.interp(np.arange(int(len(seg)/SPEED))*SPEED,np.arange(len(seg)),seg)
        st=max(PLAN[n],prev_end+.2);d=len(seg)/SR;prev_end=st+d
        out.append(dict(id=lid,text=txt,start=round(st,3),end=round(st+d,3),words=[dict(s=w[0],a=round(st+(w[1]-a)/SPEED,3),b=round(st+(w[2]-a)/SPEED,3)) for w in ws]))
        buf.append((st,seg));continue
    ws=W[i:i+len(txt.split())];i+=len(ws);assert [w[0] for w in ws]==txt.split(),(lid,ws)
    a=max(ws[0][1]-.07,(W[i-len(ws)-1][2]+ws[0][1])/2 if n else 0);b=min(ws[-1][2]+.22,(ws[-1][2]+W[i][1])/2+.04 if i<len(W) else len(raw)/SR)
    seg=raw[int(a*SR):int(b*SR)].copy();m=int(.008*SR);seg[:m]*=np.linspace(0,1,m);seg[-m:]*=np.linspace(1,0,m)
    seg=np.interp(np.arange(int(len(seg)/SPEED))*SPEED,np.arange(len(seg)),seg)          # faster + higher
    st=max(PLAN[n],prev_end+.2)
    if lid=='l9':st=max(st,flash+1.05)
    d=len(seg)/SR;prev_end=st+d
    out.append(dict(id=lid,text=txt,start=round(st,3),end=round(st+d,3),words=[dict(s=w[0],a=round(st+(w[1]-a)/SPEED,3),b=round(st+(w[2]-a)/SPEED,3)) for w in ws]))
    buf.append((st,seg))
    if lid=='l8':flash=round(prev_end+.1,3)
L={o['id']:o for o in out}
S=[0]+[round(o['start']-.15,3) for o in out[1:]]
S[7]=round(L['l8']['start']-2.3,3)       # detector scene opens before the voice: beeps + riser
S[8]=round(flash+.9,3)                   # showcase scene after white-out + server message
beeps=[];t=S[7]+.35;gap=.62
while t<flash-.12:beeps.append(round(t,3));t+=gap;gap=max(.07,gap*.84)
total=round(out[-1]['end']+1.9,3)
mix=np.zeros(int(total*SR),np.float32)
for st,a in buf:
    p=int(st*SR);mix[p:p+len(a)]+=a
sf.write('vo.wav',mix,SR)
T=dict(total=total,S=S,flash=flash,beeps=beeps,lines=out)
json.dump(T,open('timing.json','w',encoding='utf-8'),ensure_ascii=False)
open('timing.js','w',encoding='utf-8').write('window.TIMING='+json.dumps(T,ensure_ascii=False))
for o in out:print(o['id'],o['start'],o['end'],o['text'])
print('S',S,'flash',flash,'total',total,'beeps',len(beeps))
