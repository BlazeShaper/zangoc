// Altigen harita: tohumdan kurulur, her oyuncuda ayni cikar.
import { YER, BIYOM } from './veri.js';
export const C = 35, R = 25, K3 = Math.sqrt(3);
export const ix = (s, t) => t * C + s, sut = h => h % C, sat = h => Math.floor(h / C);
export const ax = h => { const t = sat(h), s = sut(h); return [s - (t - (t & 1)) / 2, t]; };
export const uzak = (a, b) => { const [q, r] = ax(a), [k, m] = ax(b); return (Math.abs(q - k) + Math.abs(q + r - k - m) + Math.abs(r - m)) / 2; };
export const konum = h => { const [q, r] = ax(h); return [K3 * (q + r / 2) - C * K3 / 2, 1.5 * r - R * .75]; };
const YON = [[[1, 0], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1]], [[1, 0], [1, -1], [0, -1], [-1, 0], [0, 1], [1, 1]]];
export const komsu = h => { const t = sat(h), s = sut(h), o = []; for (const [a, b] of YON[t & 1]) { const x = s + a, y = t + b; if (x >= 0 && y >= 0 && x < C && y < R) o.push(ix(x, y)); } return o; };
export function rast(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function haritaKur(seed) {
  const g = rast(seed), N = C * R, bi = new Array(N).fill(null), yuk = new Float32Array(N), yol = new Uint8Array(N), poi = {}, poiH = {};
  const f = []; for (let i = 0; i < 64; i++) f.push([g() * 6.28, g() * 6.28]);
  const gur = (x, y, k, o) => { let v = 0, a = 1; for (let i = 0; i < 3; i++) { const [p, q] = f[o + i]; v += a * Math.sin(x * k * (1 + i * .9) + p + Math.sin(y * k * 1.3 + q) * 1.6) * Math.cos(y * k * (1.1 + i * .8) + q); a *= .55; } return v; };
  const M = [['ot', 16, 19, 1], ['kul', 17, 12.5, 1], ['orman', 5, 13, 1], ['batak', 28, 20, 1], ['tuz', 28, 9.5, 1], ['dag', 8, 5.5, 1], ['kar', 9, 1.5, 1], ['kizil', 19, 3.5, 1.05]];
  for (let h = 0; h < N; h++) {
    const s = sut(h), t = sat(h), nx = (s - 17) / 17.6, ny = (t - 12) / 12.8;
    if (nx * nx * nx * nx + ny * ny * ny * ny + gur(s, t, .33, 0) * .16 > 1.02) continue;
    let en = 1e9, b = 'ot'; const dx = gur(s, t, .28, 5) * 1.9, dy = gur(s, t, .31, 10) * 1.9;
    for (const [ad, x, y, w] of M) { const d = Math.hypot(s + dx - x, (t + dy - y) * 1.15) * w; if (d < en) { en = d; b = ad; } }
    const v = gur(s, t, .55, 15); if (b === 'batak' && v > .75) b = 'su'; else if (b !== 'kizil' && b !== 'dag' && b !== 'kar' && gur(s, t, .21, 20) > 1.28) b = 'su'; bi[h] = b;
  }
  // irmak: dagdan bataga
  { let x = 11, y = 8; for (let i = 0; i < 40 && y < 23; i++) { const h = ix(Math.round(x), Math.round(y)); if (bi[h]) bi[h] = 'su'; const e = Math.sin(i * .5 + f[30][0]) * .5; x += .52 + e * .5; y += i % 3 === 0 ? .9 : .32; if (x > 23) break; } }
  for (const k in YER) { const y = YER[k], h = ix(y.s, y.t); poi[k] = h; poiH[h] = k; for (const n of [h, ...komsu(h)]) if (!bi[n] || bi[n] === 'su') { let e = 1e9, b = 'ot'; for (const [ad, a, c] of M) { const d = Math.hypot(sut(n) - a, sat(n) - c); if (d < e) { e = d; b = ad; } } bi[n] = b; } }
  // yollar
  const yap = (a, b) => { const P = bul(bi, yol, a, b, true); if (P) for (const h of P) { yol[h] = 1; if (bi[h] === 'su') bi[h] = 'kopru'; } };
  for (const [a, b] of [['muhtar', 'han'], ['muhtar', 'demirci'], ['muhtar', 'sapel'], ['muhtar', 'pazar'], ['sapel', 'mezarlik'], ['sapel', 'konak'], ['han', 'degirmen'], ['konak', 'dikilitas'], ['konak', 'kervan'], ['degirmen', 'kulube'], ['demirci', 'iskele'], ['kervan', 'ayna'], ['dikilitas', 'dusencan'], ['dusencan', 'kule'], ['konak', 'daragaci'], ['daragaci', 'kurtini'], ['kurtini', 'maden'], ['maden', 'dokumhane'], ['ayna', 'kutuphane'], ['iskele', 'kafatasi']]) yap(poi[a], poi[b]);
  const kopru = new Uint8Array(N); for (let h = 0; h < N; h++) if (bi[h] === 'kopru') { bi[h] = 'su'; kopru[h] = 1; }
  // baglanti garantisi
  for (const k in poi) for (let i = 0; i < 6 && !bul(bi, yol, poi.muhtar, poi[k], false, kopru); i++) yolAc(bi, kopru, poi.muhtar, poi[k]);
  const temel = { ot: 0, kul: .04, orman: .06, batak: -.12, tuz: .1, dag: .42, kar: .75, kizil: .22, su: -.22 };
  for (let h = 0; h < N; h++) if (bi[h]) { const s = sut(h), t = sat(h); let y = temel[bi[h]]; if (bi[h] !== 'su') y += gur(s, t, .8, 25) * (bi[h] === 'dag' || bi[h] === 'kar' ? .2 : .055); yuk[h] = y; }
  { const u = Float32Array.from(yuk); for (let h = 0; h < N; h++) if (bi[h] && yol[h] && !kopru[h]) { let a = u[h] * 2, n = 2; for (const k of komsu(h)) if (yol[k] && bi[k] !== 'su') { a += u[k]; n++; } yuk[h] = a / n; } for (let h = 0; h < N; h++) if (kopru[h]) { yuk[h] = -.02; } }
  // gizli olaylar ve sandiklar
  const olay = new Uint8Array(N), bos = []; for (let h = 0; h < N; h++) if (bi[h] && (bi[h] !== 'su' || kopru[h]) && !poiH[h] && uzak(h, poi.muhtar) > 2) bos.push(h);
  for (const h of bos) if (g() < (yol[h] ? .12 : .17) && !komsu(h).some(n => olay[n])) olay[h] = 1;
  const sandik = []; for (let i = 0; i < 400 && sandik.length < 18; i++) { const h = bos[Math.floor(g() * bos.length)]; if (!olay[h] && !yol[h] && uzak(h, poi.muhtar) > 4 && sandik.every(x => uzak(x, h) > 4)) sandik.push(h); }
  const H = { seed, N, bi, yuk, yol, kopru, poi, poiH, olay, sandik, bos };
  H.bed = h => bi[h] == null ? 99 : (yol[h] || kopru[h]) ? 1 : BIYOM[bi[h]].bed; H.gec = h => H.bed(h) < 50;
  return H;
}
function yolAc(bi, kopru, a, b) { let h = a; for (let i = 0; i < 80 && h !== b; i++) { let e = 1e9, y = h; for (const n of komsu(h)) { const d = uzak(n, b); if (bi[n] && d < e) { e = d; y = n; } } if (y === h) break; h = y; if (bi[h] === 'su') kopru[h] = 1; } }
function bul(bi, yol, a, b, su, kopru) { // A* (kurulum icin)
  const g = new Map([[a, 0]]), ge = new Map(), q = [[0, a]]; while (q.length) { let m = 0; for (let i = 1; i < q.length; i++) if (q[i][0] < q[m][0]) m = i; const [, h] = q.splice(m, 1)[0]; if (h === b) { const p = [b]; let x = b; while (ge.has(x)) { x = ge.get(x); p.push(x); } return p; } for (const n of komsu(h)) { if (!bi[n]) continue; const w = bi[n] === 'su' && !(kopru && kopru[n]); if (w && !su) continue; const c = g.get(h) + (yol[n] ? .4 : w ? 5 : bi[n] === 'dag' || bi[n] === 'kar' ? 2 : 1.2); if (c < (g.get(n) ?? 1e9)) { g.set(n, c); ge.set(n, h); q.push([c + uzak(n, b) * .4, n]); } } } return null; }
// Dijkstra: menzil icindeki tum altigenler {h:{c,o}}
export function menzil(H, a, puan, engel) { const D = new Map([[a, { c: 0, o: -1 }]]), q = [[0, a]]; while (q.length) { let m = 0; for (let i = 1; i < q.length; i++) if (q[i][0] < q[m][0]) m = i; const [c, h] = q.splice(m, 1)[0]; if (c > D.get(h).c) continue; for (const n of komsu(h)) { if (!H.gec(n) || (engel && engel(n))) continue; const y = c + H.bed(n); if (y > puan) continue; const e = D.get(n); if (!e || y < e.c) { D.set(n, { c: y, o: h }); q.push([y, n]); } } } return D; }
export function yolu(D, b) { if (!D.has(b)) return null; const p = []; let h = b; while (h !== -1) { p.push(h); h = D.get(h).o; } return p.reverse(); }
export const alan = (H, h, r) => { const o = []; const t0 = sat(h), s0 = sut(h); for (let t = Math.max(0, t0 - r); t <= Math.min(R - 1, t0 + r); t++) for (let s = Math.max(0, s0 - r - 1); s <= Math.min(C - 1, s0 + r + 1); s++) { const n = ix(s, t); if (H.bi[n] && uzak(n, h) <= r) o.push(n); } return o; };
