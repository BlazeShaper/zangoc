import sys,threading,http.server,functools,os
from playwright.sync_api import sync_playwright
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def translate_path(self,p):
        p=p.split('?')[0]
        return p if p.startswith('/tmp/') else super().translate_path(p)
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=root));threading.Thread(target=s.serve_forever,daemon=True).start()
q,out,w,h=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':w,'height':h})
    g.on('console',lambda m:print(m.type,m.text[:600]) if m.type in('error',) else None);g.on('pageerror',lambda e:print('ERR',e))
    g.goto(f'http://127.0.0.1:{s.server_port}/arac/onizle.html?{q}');g.wait_for_function("document.title=='hazir'",timeout=120000);g.screenshot(path=out,type='jpeg',quality=88);b.close()
