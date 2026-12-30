import base64,threading,http.server
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page()
    g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.text[:600]) if m.type=='error' else None)
    g.goto(f'http://127.0.0.1:{srv.server_port}/pick.html');g.wait_for_function('window.READY===1',timeout=200000)
    for i in range(6):
        for n,o,c in(('a',{'mood':'smug','look':[.1,0],'turn':-.08},[-.22,1.46,2.3,0,1.39,0,30]),('b',{'mood':'scream','talk':1,'look':[0,.1]},[.08,1.5,1.45,0,1.47,0,30])):
            open(f'out/c{i}{n}.jpg','wb').write(base64.b64decode(g.evaluate('([i,o,c])=>pick(i,o,c)',[i,o,c])))
