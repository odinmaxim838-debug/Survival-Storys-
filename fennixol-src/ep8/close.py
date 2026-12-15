import asyncio,functools,http.server,threading,sys
from playwright.async_api import async_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
async def main():
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',8842),functools.partial(Q,directory='.'));threading.Thread(target=srv.serve_forever,daemon=True).start()
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        pg.on('pageerror',lambda e:print('ERR',e))
        await pg.goto('http://127.0.0.1:8842/index.html');await pg.wait_for_function('window.ready',timeout=15000)
        await pg.add_style_tag(content='#hud,#bub,#cap,#hook,#end,.tg,#lines{display:none!important}')
        for i,(lx,h) in enumerate([(-6,-3.3),(-6,3.3),(6,-3.3),(6,3.3)]):
            await pg.evaluate(f'window.LINEUP=1;window.LC=1;window.LX={lx};window.LH={h};renderFrame(1)');await pg.screenshot(path=f'c{i}.jpg',type='jpeg',quality=92,clip={'x':0,'y':500,'width':1080,'height':900})
asyncio.run(main())
