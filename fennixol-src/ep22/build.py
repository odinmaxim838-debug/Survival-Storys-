# Baut day/film.js (Tag-Look) und night/film.js (Neon-Abend) aus Look + Figuren + main.js
import os,shutil,subprocess
R=os.path.dirname(os.path.abspath(__file__))+'/'
rd=lambda p:open(R+p).read()
faces,hair,body=rd('faces.js'),rd('hair.js'),rd('body.js')
imp=[l for l in body.split('\n') if l.startswith('import')];body='\n'.join(l for l in body.split('\n') if not l.startswith('import'))
for v,s,n in(('day','look-tag','false'),('night','look-neon','true')):
    e=rd(s+'/engine.js').split('\n')
    i=lambda p:next(k for k,l in enumerate(e) if l.startswith(p))
    a,b=i('function rb2'),i('// ---------- R6 avatar');c,d=i('function rbHair'),i('function car(c)')
    code='\n'.join(imp+e[:a]+e[b:c]+[faces,hair,body]+e[d:])
    code+='\nconst NIGHT=%s;\n'%n+rd(s+'/env.js')+rd(s+'/fx.js')+rd('main.js')
    o=R+v;os.makedirs(o,exist_ok=True);open(o+'/film.js','w').write(code);open('/tmp/f.mjs','w').write(code)
    subprocess.run(['node','--check','/tmp/f.mjs'],check=True)
    for f in('index.html','timing.js','render.py','film_stills.py','lineup.py','scr.jpg'):shutil.copy(R+f,o)
    if not os.path.islink(o+'/node_modules'):os.symlink('../node_modules',o+'/node_modules')
