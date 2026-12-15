import asyncio,functools,http.server,threading,sys
from playwright.async_api import async_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
async def main():
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',8841),functools.partial(Q,directory='.'));threading.Thread(target=srv.serve_forever,daemon=True).start()
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print('C',m.text) if m.type=='error' else None)
        await pg.goto('http://127.0.0.1:8841/index.html');await pg.wait_for_function('window.ready',timeout=15000)
        await pg.add_style_tag(content='#hud,#bub,#cap,#hook,#end,.tg,#lines{display:none!important}')
        for n,x in((1,-6.6),(1,6.6),(2,-11),(2,11)):
            await pg.evaluate(f'window.LINEUP={n};window.LX={x};renderFrame(1)');await pg.screenshot(path=f'lineup{n}_{int(x)}.jpg',type='jpeg',quality=93)
asyncio.run(main())
