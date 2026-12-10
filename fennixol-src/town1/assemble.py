# assemble.py segs.json out.mp4 [stills]
# Roblox Studio recordings (slow motion, magenta sync frames) -> exact 30 fps film + pixel captions + mix.wav
# segs.json: [{"dir": capture folder, "a": film start, "b": film end, "speed": slow factor}, ...]
import json,sys,os,glob,subprocess,numpy as np
from cfg import FF
import caps
W,H,FPS=1080,1920,30
T=json.load(open('timing.json'));N=int(round(T['total']*FPS))
CAPY=int(H*0.665)
EXTRA=[(caps.T['S'][10]+.25,caps.T['S'][11],int(H*0.60),caps.render([('COMMENT',caps.WHITE),('YES',caps.GRN),('/',caps.WHITE),('NO',caps.RED)],7)),
       (T['total']-2.0,T['total'],int(H*0.56),caps.render([('@FENNIXOL',caps.WHITE)],10)),
       (T['total']-1.8,T['total'],int(H*0.56)+110,caps.render([('FOLLOW',caps.WHITE),('FOR',caps.WHITE),('PART',caps.YEL),('2',caps.YEL)],6))]
def blend(frame,strip,y):
    h=strip.shape[0];a=strip[...,3:4].astype(np.float32)/255;reg=frame[y:y+h].astype(np.float32)
    frame[y:y+h]=(reg*(1-a)+strip[...,:3].astype(np.float32)*a).astype(np.uint8)
def overlay(frame,t):
    s=caps.strip_for(t)
    if s is not None:blend(frame,s,CAPY)
    for a,b,y,img in EXTRA:
        if a<=t<b:blend(frame,img,y)
def is_marker(f):
    c=f[H//2-200:H//2+200:8,W//2-200:W//2+200:8].reshape(-1,3).mean(0);return c[0]>180 and c[1]<90 and c[2]>180
def frames_of(seg):
    d=seg['dir'];vid=glob.glob(os.path.join(d,'*.mp4'))[0];pts=[p['pts']/90000 for p in json.load(open(os.path.join(d,'pts.json')))]
    p=subprocess.Popen([FF,'-loglevel','error','-i',vid,'-an','-vf',f'scale={W}:{H}:flags=lanczos','-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    i=0
    while True:
        b=p.stdout.read(W*H*3)
        if len(b)<W*H*3:break
        yield (pts[i] if i<len(pts) else pts[-1]+(i-len(pts)+1)/30),np.frombuffer(b,np.uint8).reshape(H,W,3)
        i+=1
    p.wait()
def film_frames(seg):
    """yields (film_time, frame) for the real (non-marker) frames of one recording"""
    seen_marker=False;prev=None;start=None
    for pt,f in frames_of(seg):
        m=is_marker(f)
        if start is None:
            if m:seen_marker=True;prev=pt
            elif seen_marker:start=(prev+pt)/2
            else:continue
        if start is not None:
            if m:return
            yield seg['a']+(pt-start)*seg['speed'],f
def main():
    segs=json.load(open(sys.argv[1]));out=sys.argv[2];stills=len(sys.argv)>3
    enc=subprocess.Popen([FF,'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i','mix.wav',
        '-c:v','h264_nvenc','-preset','p6','-rc','vbr','-b:v','12M','-maxrate','16M','-bufsize','24M','-tune','hq','-movflags','+faststart','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest',out],stdin=subprocess.PIPE)
    n=0;last=np.zeros((H,W,3),np.uint8);report=[]
    for seg in segs:
        n1=min(N,int(round(seg['b']*FPS)));got=0;cur=None;gen=film_frames(seg);nxt=next(gen,None);uniq=0
        while n<n1:
            t=n/FPS
            while nxt is not None and (cur is None or abs(nxt[0]-t)<=abs(cur[0]-t)):cur=nxt;nxt=next(gen,None);uniq+=1
            fr=(cur[1] if cur is not None else last).copy();last=fr
            overlay(fr,t);enc.stdin.write(fr.tobytes());n+=1;got+=1
        report.append((seg['a'],seg['b'],got,uniq,None if cur is None else round(cur[0],2)))
        for _ in gen:pass
    while n<N:
        fr=last.copy();overlay(fr,n/FPS);enc.stdin.write(fr.tobytes());n+=1
    enc.stdin.close();enc.wait()
    for r in report:print('seg %.2f-%.2f frames %d unique %d last film t %s'%r)
main()
