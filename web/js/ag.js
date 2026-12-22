// Ag: ayni istemci iki kipte calisir. "sunucu" (WebSocket odasi) ya da "tek" (tek ekran, kayit tarayicida).
const yerel = { al(k) { try { return localStorage.getItem('zangoc.' + k); } catch { return null; } }, koy(k, v) { try { localStorage.setItem('zangoc.' + k, v); } catch { } }, sil(k) { try { localStorage.removeItem('zangoc.' + k); } catch { } } };
export { yerel };
const rasgele = (n, a = 'ABCDEFGHJKLMNPRSTUVYZ23456789') => Array.from({ length: n }, () => a[Math.floor(Math.random() * a.length)]).join('');
export class Ag {
  constructor() { this.pid = yerel.al('pid'); if (!this.pid) { this.pid = 'o' + rasgele(9).toLowerCase(); yerel.koy('pid', this.pid); } this.kip = 'tek'; this.oda = null; this.kurucu = this.pid; this.uye = [{ pid: this.pid, ad: '' }]; this.dinle = {}; this.davet = null; }
  on(k, f) { this.dinle[k] = f; return this; } de(k, ...a) { this.dinle[k]?.(...a); }
  get ben() { return this.kip === 'tek' || this.kurucu === this.pid; }
  async yokla() { try { const c = new AbortController(); setTimeout(() => c.abort(), 2500); const r = await fetch('api/davet', { signal: c.signal, cache: 'no-store' }); if (!r.ok) return null; const j = await r.json(); if (!j.zangoc) return null; this.davet = j; return j; } catch { return null; } }
  yeniOda() { return rasgele(5); }
  link() { const y = /^(localhost|127\.|\[::1\])/.test(location.hostname), k = '/?oda=' + this.oda; if (!y) return location.origin + k; if (this.davet?.link) return this.davet.link + k; return null; }
  yerelLink() { const l = this.davet?.yerel?.find(x => !/\/\/(127|169\.254)\./.test(x)); return l ? l + '/?oda=' + this.oda : null; }
  baglan(oda, ad) { this.kip = 'sunucu'; this.oda = oda; this.ad = ad; this.bitti = false; this.ac(); clearInterval(this.nb); this.nb = setInterval(() => this.ws?.readyState === 1 && this.ws.send('P|'), 25000); }
  ac() { const w = this.ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws'); w.onopen = () => { this.dene = 0; w.send(`J|${this.oda}|${this.pid}|${this.ad}`); }; w.onclose = () => { if (this.bitti || w !== this.ws) return; this.de('koptu'); this.dene = (this.dene || 0) + 1; setTimeout(() => !this.bitti && this.ac(), Math.min(6000, 600 * this.dene)); };
    w.onmessage = e => { const m = e.data, t = m[0], g = m.slice(2); if (t === 'W' || t === 'U') { const j = JSON.parse(g); const o = this.uye; this.kurucu = j.kurucu; this.uye = j.uye; this.de('uyeler', j.uye, o, t === 'W'); } else if (t === 'K') { let s = null; try { s = g ? JSON.parse(g) : null; } catch { } this.de('kayit', s); } else if (t === 'M') { const i = g.indexOf('|'); let j; try { j = JSON.parse(g.slice(i + 1)); } catch { return; } this.de('mesaj', g.slice(0, i), j); } else if (t === 'X') { this.bitti = true; this.de('atildi', g); } }; }
  yay(j) { if (this.kip === 'sunucu' && this.ws?.readyState === 1) this.ws.send('B|' + JSON.stringify(j)); }
  ozel(p, j) { if (p === this.pid) return this.de('mesaj', p, j); if (this.kip === 'sunucu' && this.ws?.readyState === 1) this.ws.send('T|' + p + '|' + JSON.stringify(j)); }
  kaydet(s) { clearTimeout(this.kt); this.kt = setTimeout(() => { const j = JSON.stringify(s); if (this.kip === 'tek') yerel.koy('kayit', j); else if (this.ben && this.ws?.readyState === 1) this.ws.send('K|' + j); }, 900); }
  kapat() { this.bitti = true; clearInterval(this.nb); this.ws?.close(); }
}
