// Demirhane (C++) paketini okur ve three.js geometrisine cevirir.
import * as THREE from '../kitap/three.module.min.js';
export const M = {};
export const saat = { value: 0 };
export async function modelleriYukle(ilerle, url = 'veri/modeller.bin') {
  const r = await fetch(url), top = +r.headers.get('content-length') || 5e6, ok = r.body.getReader(), par = []; let n = 0;
  for (;;) { const { done, value } = await ok.read(); if (done) break; par.push(value); n += value.length; ilerle && ilerle(Math.min(1, n / top)); }
  const buf = new Uint8Array(n); let o = 0; for (const p of par) { buf.set(p, o); o += p.length; }
  const b = buf.buffer, dv = new DataView(b); let p = 4; const u32 = () => { const v = dv.getUint32(p, true); p += 4; return v; }, f32 = () => { const v = dv.getFloat32(p, true); p += 4; return v; }, al = () => { p = (p + 3) & ~3; };
  const adet = u32();
  for (let i = 0; i < adet; i++) {
    const L = u32(), ad = new TextDecoder().decode(new Uint8Array(b, p, L)); p += L; al();
    const mn = [f32(), f32(), f32()], S = f32(), nv = u32(), nt = u32();
    const q = new Uint16Array(b, p, nv * 3); p += nv * 6; al();
    const pos = new Float32Array(nv * 3); for (let k = 0; k < nv * 3; k++) pos[k] = q[k] / 65535 * S + mn[k % 3];
    const nr = new Int8Array(b, p, nv * 3); p += nv * 3; al();
    const cs = new Uint8Array(b, p, nv * 4); p += nv * 4;
    const mg = new Uint8Array(b, p, nv); p += nv; al();
    const big = nv >= 65536, idx = big ? new Uint32Array(b, p, nt * 3) : new Uint16Array(b, p, nt * 3); p += nt * 3 * (big ? 4 : 2); al();
    const ek = new Uint8Array(nv * 2); for (let k = 0; k < nv; k++) { ek[k * 2] = (mg[k] >> 4) * 17; ek[k * 2 + 1] = (mg[k] & 15) * 17; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nr, 3, true));
    g.setAttribute('boya', new THREE.BufferAttribute(cs, 4, true)); g.setAttribute('ek', new THREE.BufferAttribute(ek, 2, true));
    g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeBoundingBox(); g.computeBoundingSphere(); M[ad] = g;
  }
  return M;
}
// Boyali minyatur malzemesi: kose rengi + pisirilmis golge + metal + kor isigi
export function boyaMalzemesi(o = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: .82, metalness: 0, ...o.std });
  m.userData.u = { uSaat: saat, uSalin: { value: o.salin || 0 }, uTon: { value: new THREE.Color(o.ton ?? 0xffffff) }, uParla: { value: o.parla ?? 1 }, uVurgu: { value: new THREE.Color(0) } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.userData.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 boya; attribute vec2 ek; varying vec4 vBoya; varying vec2 vEk; varying vec3 vYer; uniform float uSaat, uSalin;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vBoya=boya; vEk=ek; vYer=position;
      #ifdef USE_INSTANCING
       vec2 kok=instanceMatrix[3].xz;
      #else
       vec2 kok=modelMatrix[3].xz;
      #endif
      float sl=uSalin*position.y*position.y; transformed.x+=sin(uSaat*1.1+kok.x*1.7+kok.y)*sl; transformed.z+=cos(uSaat*.9+kok.y*2.1)*sl*.6;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vBoya; varying vec2 vEk; varying vec3 vYer; uniform vec3 uTon,uVurgu; uniform float uSaat,uParla;
      float hs(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
      .replace('#include <color_fragment>', `
      vec3 bk=pow(max(vBoya.rgb,vec3(0.)),vec3(2.2)); float gr=vn(vYer*38.)*.6+vn(vYer*95.)*.4;
      bk*=.78+.44*gr; float ao=clamp(vBoya.a,0.,1.); diffuseColor.rgb=bk*uTon*mix(.35,1.,ao);`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=clamp(mix(roughness,.38,vEk.x)-gr*.08,.05,1.);`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor=clamp(vEk.x,0.,1.)*.55;`)
      .replace('#include <emissivemap_fragment>', `float kor=smoothstep(.25,1.,vEk.y); totalEmissiveRadiance+=pow(max(vBoya.rgb,vec3(0.)),vec3(1.8))*kor*uParla*(1.9+.35*sin(uSaat*5.+vYer.x*9.))+uVurgu;`)
      .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*ao; reflectedLight.directDiffuse*=mix(.55,1.,ao); reflectedLight.directSpecular*=ao;`);
  };
  m.customProgramCacheKey = () => 'boya3';
  return m;
}
