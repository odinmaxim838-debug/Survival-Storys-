import sys,base64,subprocess,time,threading,http.server,functools
from playwright.sync_api import sync_playwright
mode=sys.argv[1]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':1080,'height':1920});g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.text[:900]) if m.type in('error','warning') else None)
    g.goto(f'http://127.0.0.1:{srv.server_port}/film.html');g.wait_for_function('window.READY',timeout=60000)
    grab=lambda t:base64.b64decode(g.evaluate("t=>{draw(t);return document.getElementById('cv').toDataURL('image/jpeg',.94).split(',')[1]}",t))
    if mode=='still':
        for t in sys.argv[2].split(','):
            s=time.time();open(f'out/s_{float(t):05.2f}.jpg','wb').write(grab(float(t)));print(t,round(time.time()-s,2),flush=True)
    else:
        a,z,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p',o],stdin=subprocess.PIPE)
        for i in range(a,z):
            f.stdin.write(grab(i/30))
            if (i-a)%60==0:print(i,flush=True)
        f.stdin.close();f.wait();print('done')
