// Bot yoldas: kurucunun tarayicisinda calisir, her cagrida tek bir hamle dondurur (null = turu bitir).
// Gorev baslatmaz, yol olaylarina kendiliginden basmaz; onderi izler, savasir, iyilestirir, dusenleri kaldirir.
import { ESYA, SINIF, KART } from './veri.js';
import * as K from './cekirdek.js';
import { menzil, uzak, alan } from './harita.js';
const deger = e => { const E = ESYA[e]; return E ? E.dg || 0 : 0; };
export function kartSec(S, p) { // en iyi sansli ve en az kotu secenek
  const o = K.secenekler(S, p, p.kart.k); if (!o.length) return null; const yr = K.yardim(S, p); let en = null, m = -1e9;
  for (const x of o) { const e = x.e || '', s = x.z ? Math.max(.05, Math.min(.95, (21 + K.st(p, x.z[0]) + yr - x.z[1]) / 20)) : 1; const puan = t => (/savas/.test(t) ? -14 : 0) + (/kul\d/.test(t) ? -6 : 0) + (/esya:/.test(t) ? 8 : 0) + (/xp(\d+)/.exec(t)?.[1] || 0) * .5 + (/can-/.test(t) ? -6 : 0) + (/altin\d/.test(t) ? 5 : 0); const v = s * (puan(e) + 2) + (1 - s) * (x.z ? puan(x.ke || '') : 0) - (/altin-/.test(e) ? 4 : 0); if (v > m) { m = v; en = x; } } return en; }
export function botHamle(S, H, id) {
  const p = S.oy[id]; if (!p || p.bay || p.hazir) return null; const oy = S.sira.map(i => S.oy[i]);
  if (p.puan > 0) return { t: 'stat', s: ESYA[p.kus.silah].st };
  if (p.kart) { if (p.kart.dk) return { t: 'cik' }; if (p.kart.s) return { t: 'kapat' }; if (p.kart.k.startsWith('o_') || p.kart.k === 'final') { const o = kartSec(S, p); return o ? { t: 'sec', n: o.i } : null; } return { t: 'cik' }; }
  for (let n = 0; n < p.env.length; n++) { const e = p.env[n], E = ESYA[e]; if (e === 'lanetmuska') continue; if (E.tur === 'silah' && E.st === ESYA[SINIF[p.sinif].silah].st && deger(e) > deger(p.kus.silah)) return { t: 'kusan', n }; if ((E.tur === 'zirh' || E.tur === 'tilsim') && deger(e) > deger(p.kus[E.tur])) return { t: 'kusan', n }; }
  const dus = S.dus.filter(e => S.kesif[e.h] === '1').sort((a, b) => uzak(a.h, p.h) - uzak(b.h, p.h)), teh = h => S.teh.some(T => uzak(T.h, h) <= T.r), dolu = h => S.dus.some(e => e.h === h && S.kesif[h] === '1'); const M = menzil(H, p.h, p.hrk, dolu);
  const git = puanla => { let en = p.h, m = puanla(p.h, 0); for (const [h, v] of M) { if (h !== p.h && H.olay[h] && !S.yen[h]) continue; const q = puanla(h, v.c); if (q < m - 1e-6) { m = q; en = h; } } return en === p.h ? null : { t: 'yuru', h: en }; };
  if (teh(p.h)) { const y = git((h, c) => (teh(h) ? 100 : 0) + c * .1 + (dus[0] ? uzak(h, dus[0].h) * .05 : 0)); if (y) return y; }
  const bay = oy.filter(q => q.bay).sort((a, b) => uzak(a.h, p.h) - uzak(b.h, p.h))[0], lid = oy.filter(q => !q.bot && !q.bay && q.bagli).sort((a, b) => uzak(a.h, p.h) - uzak(b.h, p.h))[0]; const yt = p.eyl > 0 ? K.yetler(p).filter(y => !p.cd[y.id]) : [];
  if (p.eyl > 0) {
    if (bay && uzak(bay.h, p.h) <= 1) return { t: 'kaldir', p: bay.id }; if (bay) { const y = yt.find(y => y.kaldir && (y.alanDost || uzak(bay.h, p.h) <= y.men)); if (y) return { t: 'yet', y: y.id, p: bay.id }; }
    const yar = oy.filter(q => !q.bay && q.hp < K.mhp(q) * .55).sort((a, b) => a.hp / K.mhp(a) - b.hp / K.mhp(b)); for (const q of yar) { const y = yt.find(y => y.sifa && !y.kaldir && !y.kul && ((y.hdf === 'dost' && uzak(q.h, p.h) <= y.men) || (y.alanDost && uzak(q.h, p.h) <= y.alanDost) || (y.hdf === 'kendin' && !y.alanDost && q === p))); if (y) return { t: 'yet', y: y.id, p: q.id }; }
    if (p.hp < K.mhp(p) * .4) { const n = p.env.findIndex(e => e === 'iksir' || e === 'ruhsise'); if (n >= 0) return { t: 'kullan', n }; } }
  if (bay && p.eyl > 0) { const y = git((h, c) => uzak(h, bay.h) * 10 + c * .1); if (y) return y; }
  const d = dus.find(e => (e.uy || (lid && uzak(e.h, lid.h) <= 3)) && uzak(e.h, p.h) <= 8 && (!lid || uzak(e.h, lid.h) <= 8)); if (d) { const u = uzak(d.h, p.h), men = ESYA[p.kus.silah].men || 1;
    if (p.eyl > 0) { const ys = yt.filter(y => (y.hsr && ((y.hdf === 'dusman' && u <= y.men) || (y.hdf === 'alan' && u <= y.men) || (y.hdf === 'kendin' && dus.filter(e => uzak(e.h, p.h) <= y.alan).length >= (y.alan > 1 ? 2 : 1)))) || (y.dostDur && u <= 4 && oy.filter(q => !q.bay && uzak(q.h, p.h) <= y.alanDost).length > 1) || (!y.hsr && y.hdf === 'dusman' && u <= y.men && !d.dur.sersem)).sort((a, b) => (b.hsr ? b.hsr[0] * b.hsr[1] : 5) - (a.hsr ? a.hsr[0] * a.hsr[1] : 5)); if (ys[0]) return { t: 'yet', y: ys[0].id, d: d.i, h: d.h }; const h2 = dus.filter(e => uzak(e.h, p.h) <= men).sort((a, b) => a.hp - b.hp)[0]; if (h2) return { t: 'saldir', d: h2.i };
      const y = git((h, c) => { const q = uzak(h, d.h); return (teh(h) ? 60 : 0) + Math.max(0, q - men) * 10 + Math.max(0, men - q) * (men > 1 ? 1.2 : 0) + c * .1; }); if (y) return y; }
    return null; }
  if (lid && uzak(lid.h, p.h) > 2) return git((h, c) => Math.max(0, uzak(h, lid.h) - 1) * 10 + (oy.some(q => q !== p && q.h === h) ? 3 : 0) + c * .05);
  return null; }
