import json,glob,subprocess,re
D='/root/.claude/projects/-home-claude-survival-storys-/650651f8-de3f-5462-8aa9-a84685dd8052/tool-results/'
P=[('hook','In this town'),('a','Seventy percent'),('b','Rule one'),('c','So I wave'),('d','Then Mia runs'),('e','Forty seconds'),('f','Then Gary'),('g','Twenty seconds'),('h','Lily! I like'),('i','I know. I see'),('j','You see me'),('k',"Because I'm fading"),('l',"She's see-through"),('m','I take her hand'),('n','Finally. There'),('o','Wait. Why')]
M=[]
for f in glob.glob(D+'toolu_*.txt'):
    try:d=json.load(open(f))
    except Exception:continue
    M+=d.get('media') or []
W={}
for i,p in P:
    m=[x for x in M if re.sub(r'\[[^\]]*\] *','',x['prompt']).strip().startswith(p)];assert m,i;m=m[0]
    subprocess.run(['curl','-sS','-f','-o',f'mp3/{i}.mp3',m['url']],check=True)
    st=5 if i in('i','k','n') else 2
    r=2**(st/12)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'mp3/{i}.mp3','-ac','1','-af',f'aresample=44100,asetrate={int(44100*r)},aresample=44100,atempo={1/r:.4f}',f'mp3/{i}.wav'],check=True)
    W[i]=[[w['text'],w['start'],w['end']] for w in m['words'] if w['type']=='word' and not w['text'].startswith('[')]
    print(i,m['duration_secs'],' '.join(f"{k}:{w[0]}" for k,w in enumerate(W[i])))
json.dump(W,open('words.json','w'))
