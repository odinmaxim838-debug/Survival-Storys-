import time,sys,json,subprocess,asyncio,http.server,threading,functools
from playwright.async_api import async_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
async def main():
    port=int(sys.argv[1])
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Q,directory='.'));threading.Thread(target=srv.serve_forever,daemon=True).start()
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        import os
        if os.environ.get('FXQ'):await pg.add_init_script('globalThis.FXQ='+os.environ['FXQ'])
        pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print(m.text) if m.type=='error' else None)
        await pg.goto(f'http://127.0.0.1:{port}/index.html');await pg.wait_for_function('window.ready',timeout=60000)
        async def shot(t,path=None):
            await pg.evaluate(f'renderFrame({t})')
            return await pg.screenshot(type='jpeg',quality=93,path=path)
        if sys.argv[2]=='stills':
            for i,t in enumerate(sys.argv[3:]): await shot(float(t),f'st{i:02d}.jpg')
        else:
            a,z=int(sys.argv[3]),int(sys.argv[4])
            ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p',sys.argv[5]],stdin=subprocess.PIPE)
            for f in range(a,z):
                ff.stdin.write(await shot(f/30))
                if f%20==0:print('frame',f,time.time(),flush=True)
            ff.stdin.close();ff.wait()
    srv.shutdown()
asyncio.run(main())
