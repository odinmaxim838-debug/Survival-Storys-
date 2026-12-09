# render.py PORT stills T1 T2 ...      -> st00.jpg, st01.jpg ...
# render.py PORT vid A Z out.mp4       -> frames A..Z-1 at 30 fps (run 2 parts in parallel, then concat)
import sys,subprocess,asyncio,http.server,threading,functools
from playwright.async_api import async_playwright
from cfg import FF,encoders
ENC={'libx264':['-c:v','libx264','-preset','medium','-crf','18'],'h264_nvenc':['-c:v','h264_nvenc','-preset','p6','-rc','vbr','-cq','19','-b:v','0'],
     'h264_qsv':['-c:v','h264_qsv','-global_quality','20'],'h264_amf':['-c:v','h264_amf','-quality','quality','-rc','cqp','-qp_i','19','-qp_p','21'],'h264_mf':['-c:v','h264_mf','-b:v','9M']}
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
async def main():
    port=int(sys.argv[1])
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Q,directory='.'));threading.Thread(target=srv.serve_forever,daemon=True).start()
    async with async_playwright() as p:
        try:b=await p.chromium.launch(channel='msedge')          # installed Edge, no browser download needed
        except Exception:b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print(m.text) if m.type=='error' else None)
        await pg.goto(f'http://127.0.0.1:{port}/index.html');await pg.wait_for_function('window.ready',timeout=60000)
        async def shot(t,path=None):
            await pg.evaluate(f'renderFrame({t})')
            return await pg.screenshot(type='jpeg',quality=93,path=path)
        if sys.argv[2]=='stills':
            for i,t in enumerate(sys.argv[3:]): await shot(float(t),f'st{i:02d}.jpg')
        else:
            a,z=int(sys.argv[3]),int(sys.argv[4]);enc=sys.argv[6] if len(sys.argv)>6 else encoders()[0]
            ff=subprocess.Popen([FF,'-loglevel','error','-y','-f','image2pipe','-framerate','30','-i','-']+ENC[enc]+['-pix_fmt','yuv420p',sys.argv[5]],stdin=subprocess.PIPE)
            for f in range(a,z):
                ff.stdin.write(await shot(f/30))
                if f%100==0:print('frame',f,flush=True)
            ff.stdin.close();ff.wait()
    srv.shutdown()
asyncio.run(main())
