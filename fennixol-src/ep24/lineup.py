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
        pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print(m.text) )
        await pg.goto(f'http://127.0.0.1:{port}/index.html');await pg.wait_for_function('window.ready',timeout=150000)
        async def shot(t,path=None):
            await pg.evaluate(f'renderFrame({t})')
            return await pg.screenshot(type='jpeg',quality=93,path=path)
        for k,v in json.load(open(sys.argv[2])).items():
            await pg.evaluate('a=>lineup(...a)',v);await pg.screenshot(type='jpeg',quality=94,path=k+'.jpg')
    srv.shutdown()
asyncio.run(main())
