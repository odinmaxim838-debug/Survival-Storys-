import json,numpy as np,soundfile as sf
W=json.load(open('words.json'))
# id, gap before (s)
G=[('hook',.05),('a',.2),('b',.25),('c',.25),('d',.25),('e',.25),('f',.25),('g',.25),('h',.3),('i',.2),('j',.2),('l1',.3),('k',.3),('m',.3),('n',.3),('l2',.35),('o',.3),('p',.3),('q',.3)]
t=0;lines=[];buf=[]
for i,g in G:
    a,sr=sf.read(f'mp3/{i}.wav');t+=g;d=len(a)/sr
    ws=[dict(w=w,s=round(t+s,3),e=round(t+min(e,d),3)) for w,s,e in W[i]]
    lines.append(dict(id=i,start=round(t,3),end=round(t+d,3),words=ws));buf.append((t,a));t+=d
total=round(t+.9,3)
mix=np.zeros(int(total*sr)+10,np.float32)
for st,a in buf:
    p=int(st*sr);mix[p:p+len(a)]+=a
sf.write('vo.wav',mix,sr)
json.dump(dict(total=total,lines=lines),open('timing.json','w'))
open('timing.js','w').write('window.TIMING='+json.dumps(dict(total=total,lines=lines)))
for l in lines:print(l['id'],l['start'],l['end'])
print(total)
