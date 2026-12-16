import json,numpy as np,soundfile as sf
W=json.load(open('words.json'))
# id, text, gap before (s)
L=[('hook',"Live a hundred fifty years and lose everyone, or live sixty with them all?",.05),
('cta',"Comment A or B!",.15),
('r1w',"Pick A: a hundred fifty years. Fifty-four thousand, seven hundred fifty days, everyone you love gone first. Pick B: sixty years. Twenty-one thousand, nine hundred days, nobody leaves before you.",.8),
('r2q',"Round two. A job you hate, two hundred thousand dollars a year. Or a job you love, fifty thousand.",.3),
('r2w',"Forty years: eight million dollars, and eighty thousand hours you hate. Or two million dollars, and eighty thousand hours you love.",.8),
('r3q',"Round three. Stranded for a year. Your best friend, but no tools. Or a full survival kit, but alone.",.3),
('r3w',"Eight thousand, seven hundred sixty hours with someone to talk to, and nothing to build with. Or the same hours with every tool, and total silence.",.8),
('pun',"Long life, or loved ones. Big paycheck, or a job you love. A friend, or a kit. Which would you pick? Tell us in the comments.",.5),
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
