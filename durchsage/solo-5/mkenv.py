import numpy as np, subprocess, json, glob, os
env={}
for f in sorted(glob.glob('assets/vo/v*.mp3')):
    n=os.path.basename(f)[:-4]
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    a=np.frombuffer(raw,dtype=np.float32)
    hop=16000//30
    k=len(a)//hop
    r=np.sqrt((a[:k*hop].reshape(k,hop)**2).mean(1))
    r=r/(r.max()+1e-9)
    env[n]=[round(float(x),2) for x in r]
open('env.js','w').write('globalThis.VOENV='+json.dumps(env)+';')
print({k:len(v) for k,v in env.items()})
