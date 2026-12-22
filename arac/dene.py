import sys,subprocess,time,json,os
from playwright.sync_api import sync_playwright
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.makedirs('/tmp/srv',exist_ok=True)
if not os.path.exists('/tmp/srv/web'):os.symlink(root+'/web','/tmp/srv/web')
srv=subprocess.Popen([root+'/sunucu/sunucu_linux','--tunelsiz','--kok','/tmp/srv','--port','7782'],stdout=subprocess.DEVNULL)
def izle(g,ad,hatalar):
    g.on('console',lambda m:hatalar.append(f'{ad} {m.text[:400]}') if m.type=='error' else None);g.on('pageerror',lambda e:hatalar.append(f'{ad} ERR {str(e)[:500]} {(e.stack or "")[:300]}'))
def cek(g,y):g.screenshot(path=y,type='jpeg',quality=86,timeout=90000)
ILERLE="(n)=>{const s=__oyun.sahne,k=s.kom,r=s.r;const o=r.render,ko=k&&k.render;if(k)k.render=()=>{};r.render=()=>{};for(let i=0;i<n;i++)s.kare(.09);r.render=o;if(k)k.render=ko;s.kare(.01);}"
def kare(g,n=30,y=None):
    g.evaluate(ILERLE,n)
    if y:
        g.evaluate("new Promise(r=>requestAnimationFrame(()=>{__oyun.sahne.kare(.01);r()}))");cek(g,y)
def sur(g,sn=4):
    # canlandirmalari gercek zamana yakin ilerlet
    t=time.time()
    while time.time()-t<sn:
        g.evaluate(ILERLE,6);time.sleep(.03)
        if time.time()-t>.8 and not g.evaluate('__oyun.mesgul'):break
