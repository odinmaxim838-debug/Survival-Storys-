import json,glob,os,subprocess
d='/root/.claude/projects/-home-claude-survival-storys-/ebdc5d98-3aec-58f4-a08b-072b8844b11c/tool-results/'
order=["Bleib bei mir","Lass los, Ben","komm zu mir","meine Stimme","Letzter Aufruf","Lasse ich sie hier","noch da","Kein Geräusch","Nicht das Auto","Binde mir","Wir schaffen","Tor schließt","Wer von euch","Niemand","er hat es gesehen"]
seen={}
for f in glob.glob(d+'toolu_*.txt'):
    try: j=json.load(open(f))
    except: continue
    for m in j.get('media',[]) if isinstance(j,dict) else []:
        p=m['prompt']
        for i,k in enumerate(order):
            if k in p and i not in seen:
                seen[i]=(m['url'],m['duration_secs'],p)
for i in range(len(order)):
    if i not in seen: print('MISSING',i); continue
    n='v%02d'%(i+1); out='assets/vo/%s.mp3'%n
    subprocess.run(['curl','-sS','-m','60','-o',out,seen[i][0]])
    print(n,seen[i][1],os.path.getsize(out),seen[i][2][:50])
