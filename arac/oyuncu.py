# Yardimci test botu: oyunu GERCEK fare tiklamalariyla, acemi bir oyuncu gibi oynar; takilma ve angarya olcer.
from dene import *
import sys
KISI=int(sys.argv[1]) if len(sys.argv)>1 else 3;TUR=int(sys.argv[2]) if len(sys.argv)>2 else 8;ONEK=sys.argv[3] if len(sys.argv)>3 else 'x';BOT=len(sys.argv)>4 and sys.argv[4]=='bot'
T0=time.time();H=[];G={'tik':0,'bos':0,'bitir':0,'hata':[],'bekleme':0.0,'dongu':0}
BAK="""()=>{const o=__oyun,S=o.S,s=o.sahne;if(!S||S.faz==='son')return{son:1};const p=S.oy[o.akt];const gor=q=>{const e=document.querySelector(q);if(!e||e.hidden||!e.offsetParent&&getComputedStyle(e).position!=='fixed')return null;const b=e.getBoundingClientRect();return b.width?[b.x+b.width/2,b.y+b.height/2]:null};
 const r={uyari:[...document.querySelectorAll('#bildirim div')].map(e=>e.textContent),sirakim:S.akt,tur:S.tur,akt:o.akt,h:p.h,hrk:p.hrk,eyl:p.eyl,hazir:p.hazir,bay:p.bay,im:JSON.stringify([S.tur,S.sira.map(i=>[S.oy[i].h,S.oy[i].hp,S.oy[i].eyl,S.oy[i].hazir,S.oy[i].kart]),S.dus.map(e=>[e.h,e.hp]),S.akt]),mes:o.mesgul,saat:s.saat,sirada:S.duzen==='sira'?S.akt===o.akt:null,ana:Object.fromEntries(Object.entries(S.g).map(([k,v])=>[k,v.a]))};
 if(!document.getElementById('pencere').hidden)r.pen=1;const k=document.getElementById('kart');if(!k.hidden){const b=[...k.querySelectorAll('.secen button,.gov>button')].filter(b=>!b.disabled);const c=b[0]||null;if(c){c.scrollIntoView({block:'nearest'});const q=c.getBoundingClientRect();r.kart=[q.x+q.width/2,q.y+q.height/2,c.textContent,b.length]}}
 r.bitir=gor('#bitir');r.git=gor('#bGit');const U=o.uzak;const d=S.dus.filter(e=>S.kesif[e.h]==='1'&&U(e.h,p.h)<=4).sort((a,b)=>U(a.h,p.h)-U(b.h,p.h))[0];if(d){const g=s.piy.get(d.i);if(g){const e=s.ekran(g.position,.35);r.dus=[e.x,e.y,d.i]}}
 return r}"""
HIZLI="async()=>{const o=__oyun,s=o.sahne,r=s.r,k=s.kom,a=r.render;if(k)k.render=()=>{};r.render=()=>{};if(k){s.__k=k.__proto__.render}for(let i=0;i<70;i++){s.kare(.09);await new Promise(q=>setTimeout(q,4));if(!o.mesgul&&i>4)break}r.render=a;if(k)delete k.render;return o.mesgul}"
def git_hedef(g):return g.evaluate("()=>{const e=document.querySelector('#gorevler button');if(!e)return null;const b=e.getBoundingClientRect();return[b.x+b.width/2,b.y+b.height/2]}")
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=A);g=b.new_context(viewport={'width':1280,'height':720}).new_page();izle(g,'A',H);g.add_init_script("window.__dur=1;try{localStorage.setItem('zangoc.gordu','1');localStorage.setItem('zangoc.kalite','0')}catch{}");g.goto('http://127.0.0.1:7782/');g.wait_for_selector('#bTek',timeout=90000);g.evaluate("import('./js/harita.js').then(m=>__oyun.uzak=m.uzak)");g.fill('#adim','Uğur');g.click('#bTek');g.wait_for_selector('.sinif');time.sleep(.6)
    for i in range(KISI-1):g.click('text=Bot yoldaş ekle' if BOT else 'text=Aynı ekrandan yoldaş ekle');time.sleep(.3)
    g.click('#bBasla');time.sleep(.5)
    def don():
        t=g.evaluate('__oyun.sahne.saat')
        for _ in range(14):
            if not g.evaluate(HIZLI):break
        g.evaluate(HIZLI)
        G['bekleme']+=g.evaluate('__oyun.sahne.saat')-t
    def tik(x,y,n):
        G['tik']+=1;G['son']=n;g.mouse.click(x,y);time.sleep(.05);don()
    don();ayni=0;eski=None;n=0;fot=0
    while n<TUR*26:
        n+=1;s=g.evaluate(BAK)
        if n%25==0:print('  ..',n,s.get('tur'),G['tik'],G.get('son'),round(time.time()-T0),flush=True)
        if time.time()-T0>210:G['hata'].append('sure doldu');break
        if s.get('son') or s['tur']>TUR:break
        if s['im']==eski:
            ayni+=1;G['bos']+=1;print('   BOS',s['tur'],G.get('son'),s['h'],s['hrk'],s['eyl'],'sira',s['sirada'],s.get('dus'),s.get('uyari'))
        else:ayni=0
        eski=s['im']
        if s.get('pen'):g.keyboard.press('Escape');don();continue
        if s.get('kart'):tik(*s['kart'][:2],'kart:'+s['kart'][2][:30]);continue
        if s['sirada'] is False:
            time.sleep(.3);don();continue
        if s['bay'] or s['hazir'] or ayni>=2:
            if s['bitir']:G['bitir']+=1;tik(*s['bitir'],'bitir')
            if ayni>9:G['hata'].append(('TAKILDI',s['tur'],G.get('son')));break
            continue
        if s.get('dus') and s['eyl']>0 and ayni==0:tik(*s['dus'][:2],'dusman');continue
        if s.get('git') and ayni==0:tik(*s['git'],'git');continue
        h=git_hedef(g)
        if h and s['hrk']>0 and ayni==0:
            tik(*h,'gorev');q=g.evaluate("()=>{const o=__oyun,s=o.sahne;for(let i=0;i<60;i++)s.kare(.09);const e=s.ekran(s.hed,.1);return[e.x,e.y]}");tik(*q,'hedef')
            g.evaluate("()=>{const o=__oyun;o.sahne.odak(o.S.oy[o.akt].h)}");continue
        if s['bitir']:G['bitir']+=1;tik(*s['bitir'],'bitir')
    s=g.evaluate(BAK);kare(g,20,f'/tmp/{ONEK}.jpg');T=max(1,s.get('tur',1)-1)
    print(f"{KISI} kisi: {T} tur, {G['tik']} tik ({G['tik']/T:.1f}/tur), bosa {G['bos']}, elle bitir {G['bitir']}, canlandirma {G['bekleme']/T:.1f} sn/tur",G['hata'],s.get('ana'));b.close()
finally:srv.kill();print('\n'.join(H) or 'hata yok')
