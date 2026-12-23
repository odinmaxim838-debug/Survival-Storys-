import json,sys,subprocess,os,glob
f=sorted(glob.glob('/root/.claude/projects/-home-claude-survival-storys-/0b48431f-3556-545c-b1e4-b331d4333a35/tool-results/*.txt'),key=os.path.getmtime)[-1]
d=json.load(open(f))
order=["Ben… mach auf","Anna steht neben","Letzte Evakuierung","Zeig mir deine Hand","nur kalt","Sie lügt","Wir gehen jetzt","Der Himmel wird hell","hier lang","Das war deine Stimme","Nicht antworten","ich höre sie","Letzter Aufruf","Deine Augen","bleibe nicht zurück","Anna, nicht"]
gen={g['id']:g for g in d['generations']}
for m in d['media']:
    p=m['prompt']
    for i,k in enumerate(order):
        if k in p:
            n='v%02d'%(i+1); out='/home/claude/durchsage-t4/assets/vo/%s.mp3'%n
            if not os.path.exists(out) or os.path.getsize(out)<1000:
                subprocess.run(['curl','-sS','-m','60','-o',out,m['url']])
            print(n,m.get('duration_secs'),p[:40])
