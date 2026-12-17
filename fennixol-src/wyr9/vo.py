import json,numpy as np,soundfile as sf
W=json.load(open('words.json'))
# id, text, gap before (s)
L=[('hook',"Fly three hundred miles an hour, or teleport anywhere, once a day?",.05),
('cta',"Comment A or B!",.15),
('r1w',"Pick A: fly, one hour a day, with everyone watching. A hundred nine thousand, five hundred miles a year. Pick B: teleport, one jump a day, never the same place twice. Three hundred sixty-five new places a year.",.8),
('r2q',"Round two. A soulmate, but only one week a month. Or a great partner, every single day.",.3),
('r2w',"Eighty-four days a year with the one you can't live without. Or three hundred sixty-five days with someone you're happy with.",.8),
('r3q',"Round three. Thirty days alone in an Arctic cabin. Or fourteen days on a raft with five strangers.",.3),
('r3w',"Seven hundred twenty hours of silence and snow. Or three hundred thirty-six hours at sea with five strangers.",.8),
('pun',"Flying, or teleporting. Soulmate, or every day. Silence, or strangers. Which would you pick? Tell us in the comments.",.5),
('fin',"Send this to a friend. See what they pick.",1.2)]
t=0;out=[];buf=[];SR=44100
for i,x,g in L:
    a,sr=sf.read(f'mp3/{i}.wav');assert sr==SR
    nz=np.where(np.abs(a)>0.01)[0];lead=max(0,nz[0]-300);a=a[lead:nz[-1]+2500]
    if i=='fin': t=out[-1]['end']+.5+.3   # OUT = pun.end+.5, voice .3 s into the outro card
    else: t+=g
    d=len(a)/sr;off=lead/sr
    ws=[dict(w=w,s=round(t+s-off,3),e=round(t+e-off,3)) for w,s,e in W[i]]
    out.append(dict(id=i,text=x,start=round(t,3),end=round(t+d,3),words=ws));buf.append((t,a));t+=d
total=out[-1]['end']+.7
mix=np.zeros(int(total*SR),np.float32)
for st,a in buf:
    p=int(st*SR);mix[p:p+len(a)]+=a
sf.write('vo.wav',mix,SR)
open('timing.js','w').write('window.TIMING='+json.dumps(dict(total=total,lines=out)))
for o in out:print(o['id'],o['start'],o['end'])
print('total',total)
