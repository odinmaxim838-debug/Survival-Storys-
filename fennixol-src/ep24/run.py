import subprocess,threading,queue,os,time
E=530;N=1431;q=queue.Queue()
for a in range(0,E,77):q.put(('day',a,min(E,a+77)))
for a in range(E,N,75):q.put(('night',a,min(N,a+75)))
def w(k):
    while 1:
        try:v,a,z=q.get_nowait()
        except queue.Empty:return
        o=os.path.abspath(f'seg/{a:05d}.mp4')
        if os.path.exists(o):continue
        s=time.time();p=subprocess.run(['python3','render.py',str(8400+k*50+a%47),'vid',str(a),str(z),o+'.tmp.mp4'],cwd=v,capture_output=True,text=True)
        if p.returncode==0:os.rename(o+'.tmp.mp4',o)
        print(v,a,z,p.returncode,round(time.time()-s),p.stderr[-300:] if p.returncode else '',flush=True)
t=[threading.Thread(target=w,args=(k,)) for k in(0,1)];[x.start() for x in t];[x.join() for x in t];print('DONE',flush=True)
