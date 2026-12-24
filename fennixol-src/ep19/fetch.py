import json,glob,subprocess,re
D='/root/.claude/projects/-home-claude-survival-storys-/5a02f6c1-a0e9-5517-b831-a9cb514afefd/tool-results/'
P=[('hook','In this town'),('a','That man'),('b','Now the whole'),('c','School is'),('d','Lunch is'),('e','But the Mayor'),('f','I follow'),('g','A vault'),('h','I run'),('i','The whole town'),('j','Police catch'),('k','Mia catches'),('l','Fine!')]
M=[]
for f in glob.glob(D+'toolu_*.txt'):
    try:d=json.load(open(f))
    except Exception:continue
    M+=d.get('media') or []
W={}
for i,p in P:
    m=[x for x in M if re.sub(r'\[[^\]]*\] *','',x['prompt']).strip().startswith(p)];assert m,i;m=m[0]
    subprocess.run(['curl','-sS','-f','-o',f'mp3/{i}.mp3',m['url']],check=True)
    st=2
    r=2**(st/12)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'mp3/{i}.mp3','-ac','1','-af',f'aresample=44100,asetrate={int(44100*r)},aresample=44100,atempo={1/r:.4f}',f'mp3/{i}.wav'],check=True)
    W[i]=[[w['text'],w['start'],w['end']] for w in m['words'] if w['type']=='word' and not w['text'].startswith('[')]
    print(i,m['duration_secs'],' '.join(f"{k}:{w[0]}" for k,w in enumerate(W[i])))
json.dump(W,open('words.json','w'))
