// ZANGOC - Demirhane: isaretli mesafe alani (SDF) tabanli heykel motoru.
// Her model kod ile yontulur -> surface nets ile orulur -> QEM ile sadelestirilir
// -> kuru firca + yikama teknigiyle "boyanir" -> modeller.bin dosyasina yazilir.
#pragma once
#include <vector>
#include <string>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <algorithm>
#include <functional>
#include <map>
#include <unordered_map>
#include <queue>
#include <array>

struct V { float x=0,y=0,z=0; V(){} V(float a,float b,float c):x(a),y(b),z(c){} explicit V(float a):x(a),y(a),z(a){} };
inline V operator+(V a,V b){return {a.x+b.x,a.y+b.y,a.z+b.z};}
inline V operator-(V a,V b){return {a.x-b.x,a.y-b.y,a.z-b.z};}
inline V operator*(V a,float s){return {a.x*s,a.y*s,a.z*s};}
inline V operator*(V a,V b){return {a.x*b.x,a.y*b.y,a.z*b.z};}
inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
inline V cross(V a,V b){return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
inline float len(V a){return std::sqrt(dot(a,a));}
inline V norm(V a){float l=len(a);return l>1e-9f?a*(1/l):V(0,1,0);}
inline float clampf(float x,float a,float b){return x<a?a:(x>b?b:x);}
inline float mixf(float a,float b,float t){return a+(b-a)*t;}
inline V mix(V a,V b,float t){return a+(b-a)*t;}

struct M3 { float m[9]={1,0,0,0,1,0,0,0,1}; };
inline V mul(const M3&a,V v){return {a.m[0]*v.x+a.m[1]*v.y+a.m[2]*v.z,a.m[3]*v.x+a.m[4]*v.y+a.m[5]*v.z,a.m[6]*v.x+a.m[7]*v.y+a.m[8]*v.z};}
inline V mulT(const M3&a,V v){return {a.m[0]*v.x+a.m[3]*v.y+a.m[6]*v.z,a.m[1]*v.x+a.m[4]*v.y+a.m[7]*v.z,a.m[2]*v.x+a.m[5]*v.y+a.m[8]*v.z};}
inline M3 mul(const M3&a,const M3&b){M3 r;for(int i=0;i<3;i++)for(int j=0;j<3;j++){r.m[i*3+j]=0;for(int k=0;k<3;k++)r.m[i*3+j]+=a.m[i*3+k]*b.m[k*3+j];}return r;}
// derece cinsinden, once X sonra Y sonra Z
inline M3 euler(V d){float k=0.01745329252f;float a=d.x*k,b=d.y*k,c=d.z*k;M3 X,Y,Z;
 X.m[4]=cosf(a);X.m[5]=-sinf(a);X.m[7]=sinf(a);X.m[8]=cosf(a);
 Y.m[0]=cosf(b);Y.m[2]=sinf(b);Y.m[6]=-sinf(b);Y.m[8]=cosf(b);
 Z.m[0]=cosf(c);Z.m[1]=-sinf(c);Z.m[3]=sinf(c);Z.m[4]=cosf(c);return mul(Z,mul(Y,X));}

inline float hash3(int x,int y,int z){uint32_t h=(uint32_t)x*374761393u+(uint32_t)y*668265263u+(uint32_t)z*2147483647u;h=(h^(h>>13))*1274126177u;h^=h>>16;return (h&0xffffff)/16777215.0f;}
inline float vnoise(V p){int x=(int)floorf(p.x),y=(int)floorf(p.y),z=(int)floorf(p.z);float fx=p.x-x,fy=p.y-y,fz=p.z-z;
 fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);fz=fz*fz*(3-2*fz);float r=0;for(int i=0;i<8;i++){int a=i&1,b=i>>1&1,c=i>>2&1;r+=hash3(x+a,y+b,z+c)*(a?fx:1-fx)*(b?fy:1-fy)*(c?fz:1-fz);}return r*2-1;}
inline float fbm(V p,int o=3){float s=0,a=.55f;for(int i=0;i<o;i++){s+=a*vnoise(p);p=p*2.03f+V(7.1f,3.7f,1.3f);a*=.5f;}return s;}

// ---- Malzemeler: renk 0xRRGGBB, metal 0..1, isik (kendinden parlama) 0..1
struct Mat { uint32_t c; float metal=0, glow=0; };
namespace pal {
 static const Mat DEMIR{0x5b5f66,.9f}, CELIK{0x9aa0a6,1.f}, PASLI{0x6b4632,.55f}, PIRINC{0x9c7a3a,.9f}, ALTIN{0xc79a3b,1.f}, KARA_DEMIR{0x2b2d31,.85f},
  DERI{0x5a3d28}, KOYU_DERI{0x33241a}, TEN{0xb08a70}, OLU_TEN{0x8b9080}, KEMIK{0xc9bc9c}, ESKI_KEMIK{0x9d8f70},
  AHSAP{0x5d452f}, KOYU_AHSAP{0x3a2b20}, KUL_AHSAP{0x77706a}, KABUK{0x413831}, TAS{0x74726e}, KOYU_TAS{0x46464a}, YOSUN{0x4d5a35}, TUZ{0xcfcac4},
  KUMAS_KUL{0x57555a}, KUMAS_KARA{0x26262c}, KUMAS_KIZIL{0x6e1f1c}, KUMAS_HARDAL{0x8d6a2b}, KUMAS_MAVI{0x2f3f55}, KUMAS_YESIL{0x39452f}, KUMAS_MOR{0x43304e}, KETEN{0x9c8f78},
  SAMAN{0x8f7a48}, KIREMIT{0x5f3a2e}, SIVA{0x9b9082}, KAR{0xdfe3e8}, TOPRAK{0x4a3a2c}, KUL{0x6a6665}, CAMUR{0x3b3527}, OT{0x5b5c38}, KURU_OT{0x837446},
  KAN{0x7a1210}, ATES{0xff8a2a,0,1.f}, KOR{0xe2491a,0,.9f}, MUM{0xffd58a,0,1.f}, HAYALET{0x8fd0c4,0,.55f}, ZEHIR{0x8fd14a,0,.7f}, RUH{0x7fb2ff,0,.8f}, LANET{0xc22b3a,0,.8f}, BEYAZ_SAC{0xc8c4bb}, KARA_SAC{0x1f1b1a}, ET{0x7d3b35};
}

enum Prim{SPHERE,ELLIPSOID,CAPSULE,BOX,CYL,TORUS,PRISM,BLADE,HALFSPACE,GEM,ROOF};
struct Op { Prim t; V p; M3 R; V a,b; float r1=0,r2=0; int n=0; bool cut=false; float k=0; Mat m; float na=0,nf=0; V bc; float br=1e9f; bool mirror=false; float shell=0; };

struct Sculpt {
 std::string name; int res; int tris; std::vector<Op> ops;
 Mat cm{0x808080}; float ck=.02f; bool csub=false, cmir=false; float cna=0,cnf=8, csh=0;
 struct Fr{V t;M3 R;float s;}; std::vector<Fr> st{{V(),M3(),1.f}};
 float grime=1.f;          // genel kir miktari
 V bmin{1e9f},bmax{-1e9f};
 Sculpt(std::string n,int r=96,int t=3000):name(n),res(r),tris(t){}
 // --- durum (zincirlenebilir)
 Sculpt& mat(Mat m){cm=m;return *this;}
 Sculpt& mat(uint32_t c,float metal=0,float glow=0){cm=Mat{c,metal,glow};return *this;}
 Sculpt& k(float s){ck=s;return *this;}                      // yumusak birlesme yaricapi
 Sculpt& cut(bool b=true){csub=b;return *this;}               // sonraki ilkeller oyar
 Sculpt& mirror(bool b=true){cmir=b;return *this;}            // sonraki ilkeller x ekseninde simetrik (YEREL degil, model uzayi x=0 duzlemi)
 Sculpt& rough(float amp,float freq=8){cna=amp;cnf=freq;return *this;} // yuzey puruzu (0=kapali)
 Sculpt& push(V t,V rot=V(),float s=1){Fr f=st.back();Fr g;g.t=f.t+mul(f.R,t)*f.s;g.R=mul(f.R,euler(rot));g.s=f.s*s;st.push_back(g);return *this;}
 Sculpt& pop(){if(st.size()>1)st.pop_back();return *this;}
 V W(V p){Fr&f=st.back();return f.t+mul(f.R,p)*f.s;}
 Op& add(Prim t,V p,V rot,float bound){Fr&f=st.back();Op o;o.t=t;o.p=W(p);o.R=mul(f.R,euler(rot));o.m=cm;o.k=ck*f.s;o.cut=csub;o.mirror=cmir;o.na=cna;o.nf=cnf;o.bc=o.p;o.br=bound*f.s;ops.push_back(o);return ops.back();}
 // --- ilkeller (olculer metre gibi dusun; insan ~1.0 birim boyunda)
 Sculpt& sphere(V p,float r){Op&o=add(SPHERE,p,V(),r);o.r1=r*st.back().s;return *this;}
 Sculpt& ellipsoid(V p,V r,V rot=V()){Op&o=add(ELLIPSOID,p,rot,std::max({r.x,r.y,r.z}));o.a=r*st.back().s;return *this;}
 Sculpt& capsule(V a,V b,float ra,float rb){Op&o=add(CAPSULE,(a+b)*.5f,V(),len(b-a)*.5f+std::max(ra,rb));o.a=W(a);o.b=W(b);o.r1=ra*st.back().s;o.r2=rb*st.back().s;return *this;} // iki ucu farkli kalinlik
 Sculpt& chain(std::vector<V> p,std::vector<float> r){for(size_t i=0;i+1<p.size();i++)capsule(p[i],p[i+1],r[i],r[i+1]);return *this;}
 Sculpt& box(V p,V half,float round=.01f,V rot=V()){Op&o=add(BOX,p,rot,len(half));o.a=half*st.back().s;o.r1=std::min(round,std::min({half.x,half.y,half.z})*.95f)*st.back().s;return *this;}
 Sculpt& cyl(V p,float r,float halfH,float round=.01f,V rot=V()){Op&o=add(CYL,p,rot,sqrtf(r*r+halfH*halfH));o.a=V(r,halfH,r)*st.back().s;o.r1=std::min(round,std::min(r,halfH)*.95f)*st.back().s;o.r2=o.a.x;return *this;}
 Sculpt& cone(V p,float rBot,float rTop,float halfH,float round=.01f,V rot=V()){Op&o=add(CYL,p,rot,sqrtf(std::max(rBot,rTop)*std::max(rBot,rTop)+halfH*halfH));o.a=V(rBot,halfH,rTop)*st.back().s;o.r1=std::min(round,halfH*.95f)*st.back().s;o.r2=o.a.z;o.n=1;return *this;}
 Sculpt& torus(V p,float R,float r,V rot=V()){Op&o=add(TORUS,p,rot,R+r);o.r1=R*st.back().s;o.r2=r*st.back().s;return *this;} // halka xz duzleminde yatar
 Sculpt& prism(V p,int n,float r,float halfH,float round=.01f,V rot=V()){Op&o=add(PRISM,p,rot,sqrtf(r*r+halfH*halfH));o.a=V(r,halfH,r)*st.back().s;o.n=n;o.r1=round*st.back().s;return *this;} // n kenarli prizma, eksen y
 Sculpt& blade(V a,V b,float width,float thick,V flat=V(0,0,1)){V d=norm(W(b)-W(a));V f=mul(st.back().R,flat);V s=norm(cross(d,f));f=norm(cross(s,d));Op&o=add(BLADE,(a+b)*.5f,V(),len(b-a)*.5f+width);M3 R;R.m[0]=s.x;R.m[1]=d.x;R.m[2]=f.x;R.m[3]=s.y;R.m[4]=d.y;R.m[5]=f.y;R.m[6]=s.z;R.m[7]=d.z;R.m[8]=f.z;o.R=R;float S=st.back().s;o.a=V(width*S,len(b-a)*.5f*S,thick*S);return *this;} // a=kabza b=sivri uc; width/thick yari olcu, flat=yuzey normali
 Sculpt& plane(V p,V n){Op&o=add(HALFSPACE,p,V(),1e8f);o.a=norm(mul(st.back().R,n));o.br=1e9f;return *this;} // cut ile: n yonundeki her seyi keser
 Sculpt& gem(V p,V half,V rot=V()){Op&o=add(GEM,p,rot,std::max({half.x,half.y,half.z}));o.a=half*st.back().s;return *this;} // sekizyuzlu kristal
 Sculpt& roof(V p,V half,float round=.01f,V rot=V()){Op&o=add(ROOF,p,rot,len(half));o.a=half*st.back().s;o.r1=round*st.back().s;return *this;} // besik cati: taban p.y-half.y, sirt z boyunca

 // --- mesafe
 static float prim(const Op&o,V w){
  if(o.t==CAPSULE){V ba=o.b-o.a,pa=w-o.a;float h=clampf(dot(pa,ba)/std::max(dot(ba,ba),1e-9f),0,1);return len(pa-ba*h)-mixf(o.r1,o.r2,h);}
  if(o.t==HALFSPACE)return -dot(w-o.p,o.a);
  V q=mulT(o.R,w-o.p);
  switch(o.t){
   case SPHERE:return len(q)-o.r1;
   case ELLIPSOID:{V n{q.x/o.a.x,q.y/o.a.y,q.z/o.a.z};float k0=len(n);V m{n.x/o.a.x,n.y/o.a.y,n.z/o.a.z};float k1=len(m);return k1>1e-6f?k0*(k0-1)/k1:-std::min({o.a.x,o.a.y,o.a.z});}
   case BOX:{V d{fabsf(q.x)-o.a.x+o.r1,fabsf(q.y)-o.a.y+o.r1,fabsf(q.z)-o.a.z+o.r1};V e{std::max(d.x,0.f),std::max(d.y,0.f),std::max(d.z,0.f)};return len(e)+std::min(std::max({d.x,d.y,d.z}),0.f)-o.r1;}
   case CYL:{float r=sqrtf(q.x*q.x+q.z*q.z);float t=clampf(q.y/o.a.y*.5f+.5f,0,1);float R=o.n?mixf(o.a.x,o.a.z,t):o.a.x;float sl=o.n?o.a.y*2/sqrtf(4*o.a.y*o.a.y+(o.a.x-o.a.z)*(o.a.x-o.a.z)):1;float dx=(r-R)*sl+o.r1,dy=fabsf(q.y)-o.a.y+o.r1;float ex=std::max(dx,0.f),ey=std::max(dy,0.f);return sqrtf(ex*ex+ey*ey)+std::min(std::max(dx,dy),0.f)-o.r1;}
   case TORUS:{float r=sqrtf(q.x*q.x+q.z*q.z)-o.r1;return sqrtf(r*r+q.y*q.y)-o.r2;}
   case PRISM:{float an=6.2831853f/o.n,th=atan2f(q.z,q.x);th=th-an*floorf(th/an+.5f);float r=sqrtf(q.x*q.x+q.z*q.z);float dx=r*cosf(th)-o.a.x*cosf(an*.5f)+o.r1,dy=fabsf(q.y)-o.a.y+o.r1;float ex=std::max(dx,0.f),ey=std::max(dy,0.f);return sqrtf(ex*ex+ey*ey)+std::min(std::max(dx,dy),0.f)-o.r1;}
   case BLADE:{float t=clampf(q.y/o.a.y*.5f+.5f,0,1);float w2=o.a.x*(t<.72f?1:1-(t-.72f)/.28f*.97f);float th=o.a.z;float x=fabsf(q.x),z=fabsf(q.z);float nl=sqrtf(w2*w2+th*th)+1e-6f;float d1=(x*th+z*w2-w2*th)/nl;float d2=fabsf(q.y)-o.a.y;return std::max(d1,d2)*.9f;}
   case GEM:{V n{1/o.a.x,1/o.a.y,1/o.a.z};float l=len(n);return (fabsf(q.x)*n.x+fabsf(q.y)*n.y+fabsf(q.z)*n.z-1)/l;}
   case ROOF:{float H=2*o.a.y;float nx=H,ny=o.a.x;float l=sqrtf(nx*nx+ny*ny);float d1=(fabsf(q.x)*nx+(q.y+o.a.y)*ny-o.a.x*H)/l;float d2=-(q.y+o.a.y),d3=fabsf(q.z)-o.a.z;return std::max({d1,d2,d3})-o.r1;}
   default:return 1e9f;}
 }
 static float opd(const Op&o,V w){V q=w;if(o.mirror)q.x=fabsf(q.x)*(o.bc.x<0?-1.f:1.f);
  float d=prim(o,q);if(o.na>0&&d<o.na*4)d+=o.na*fbm(w*o.nf,2);return d;}
 float eval(V w,Mat*m=nullptr,V*col=nullptr)const{return evalL(w,nullptr,(int)ops.size(),col,m);}
 float evalL(V w,const int*idx,int n,V*col,Mat*mo)const{
  float d=1e9f;V c(0.5f,0.5f,0.5f);float me=0,gl=0;
  for(int i=0;i<n;i++){const Op&o=ops[idx?idx[i]:i];float e=opd(o,w);
   if(!o.cut){float kk=std::max(o.k,1e-4f);if(d>1e8f){d=e;if(col){setc(o,c,me,gl);}continue;}
     float h=clampf(.5f+.5f*(d-e)/kk,0,1);if(col){V nc;float nm,ng;setc(o,nc,nm,ng);float hh=clampf(.5f+.5f*(d-e)/std::max(std::min(kk*.35f,.012f),1e-4f),0,1);c=mix(c,nc,hh);me=mixf(me,nm,hh);gl=mixf(gl,ng,hh);}
     d=mixf(d,e,h)-kk*h*(1-h);}
   else{float kk=std::max(o.k,1e-4f);float h=clampf(.5f-.5f*(d+e)/kk,0,1);if(col&&h>.5f){V nc;float nm,ng;setc(o,nc,nm,ng);c=nc;me=nm;gl=ng;}d=mixf(d,-e,h)+kk*h*(1-h);}
  }
  if(col){*col=c;if(mo){mo->metal=me;mo->glow=gl;}}
  return d;}
 static void setc(const Op&o,V&c,float&m,float&g){c=V((o.m.c>>16&255)/255.f,(o.m.c>>8&255)/255.f,(o.m.c&255)/255.f);m=o.m.metal;g=o.m.glow;}
};

struct Mesh { std::string name; std::vector<V> v,n; std::vector<std::array<uint8_t,4>> c; std::vector<uint8_t> x; std::vector<std::array<int,3>> f; };

// --- QEM sadelestirme
struct Qd{double a[10]={0};void add(V n,float d,double w){double x=n.x,y=n.y,z=n.z,e=d;double q[10]={x*x,x*y,x*z,x*e,y*y,y*z,y*e,z*z,z*e,e*e};for(int i=0;i<10;i++)a[i]+=q[i]*w;}
 void add(const Qd&b){for(int i=0;i<10;i++)a[i]+=b.a[i];}
 double ev(V p)const{double x=p.x,y=p.y,z=p.z;return a[0]*x*x+2*a[1]*x*y+2*a[2]*x*z+2*a[3]*x+a[4]*y*y+2*a[5]*y*z+2*a[6]*y+a[7]*z*z+2*a[8]*z+a[9];}};
inline void simplify(std::vector<V>&v,std::vector<std::array<int,3>>&f,int target){
 int nv=v.size();std::vector<Qd> q(nv);std::vector<std::vector<int>> vf(nv);std::vector<char> alive(f.size(),1);std::vector<int> ver(nv,0);
 for(size_t i=0;i<f.size();i++){auto&t=f[i];V n=cross(v[t[1]]-v[t[0]],v[t[2]]-v[t[0]]);float A=len(n);n=norm(n);float d=-dot(n,v[t[0]]);for(int j=0;j<3;j++){q[t[j]].add(n,d,A+1e-9);vf[t[j]].push_back(i);}}
 struct E{double c;int a,b,va,vb;V p;bool operator<(const E&o)const{return c>o.c;}};std::priority_queue<E> pq;
 auto push=[&](int a,int b){Qd s=q[a];s.add(q[b]);V m=(v[a]+v[b])*.5f;V cand[3]={v[a],v[b],m};double best=1e30;V bp;for(int i=0;i<3;i++){double e=s.ev(cand[i]);if(e<best){best=e;bp=cand[i];}}
  // tam cozum
  double A=s.a[0],B=s.a[1],C=s.a[2],D=s.a[4],Ee=s.a[5],F=s.a[7];double det=A*(D*F-Ee*Ee)-B*(B*F-Ee*C)+C*(B*Ee-D*C);if(fabs(det)>1e-14){double bx=-s.a[3],by=-s.a[6],bz=-s.a[8];V o((float)((bx*(D*F-Ee*Ee)-B*(by*F-Ee*bz)+C*(by*Ee-D*bz))/det),(float)((A*(by*F-Ee*bz)-bx*(B*F-Ee*C)+C*(B*bz-by*C))/det),(float)((A*(D*bz-by*Ee)-B*(B*bz-by*C)+bx*(B*Ee-D*C))/det));if(len(o-m)<len(v[a]-v[b])*1.5f){double e=s.ev(o);if(e<best){best=e;bp=o;}}}
  float L=len(v[a]-v[b]);pq.push({best+1e-9*L*L,a,b,ver[a],ver[b],bp});};
 for(auto&t:f)for(int j=0;j<3;j++){int a=t[j],b=t[(j+1)%3];if(a<b)push(a,b);}
 int cnt=f.size();std::vector<char> dead(nv,0);
 while(cnt>target&&!pq.empty()){E e=pq.top();pq.pop();if(dead[e.a]||dead[e.b]||ver[e.a]!=e.va||ver[e.b]!=e.vb)continue;
  bool bad=false;for(int s=0;s<2&&!bad;s++){int u=s?e.b:e.a,w=s?e.a:e.b;for(int fi:vf[u])if(alive[fi]){auto&t=f[fi];if(t[0]==w||t[1]==w||t[2]==w)continue;V p[3];for(int j=0;j<3;j++)p[j]=t[j]==u?e.p:v[t[j]];V n0=cross(v[t[1]]-v[t[0]],v[t[2]]-v[t[0]]),n1=cross(p[1]-p[0],p[2]-p[0]);if(dot(n0,n1)<0.15f*len(n0)*len(n1)){bad=true;break;}}}
  if(bad)continue;
  // manifold kontrolu
  std::vector<int> na,nb;for(int fi:vf[e.a])if(alive[fi])for(int j:f[fi])if(j!=e.a)na.push_back(j);for(int fi:vf[e.b])if(alive[fi])for(int j:f[fi])if(j!=e.b)nb.push_back(j);std::sort(na.begin(),na.end());na.erase(std::unique(na.begin(),na.end()),na.end());std::sort(nb.begin(),nb.end());nb.erase(std::unique(nb.begin(),nb.end()),nb.end());int com=0;for(int x:na)if(std::binary_search(nb.begin(),nb.end(),x))com++;if(com>2)continue;
  v[e.a]=e.p;q[e.a].add(q[e.b]);dead[e.b]=1;ver[e.a]++;
  for(int fi:vf[e.b])if(alive[fi]){auto&t=f[fi];if(t[0]==e.a||t[1]==e.a||t[2]==e.a){alive[fi]=0;cnt--;}else{for(int j=0;j<3;j++)if(t[j]==e.b)t[j]=e.a;vf[e.a].push_back(fi);}}
  std::vector<int> nn;for(int fi:vf[e.a])if(alive[fi])for(int j:f[fi])if(j!=e.a)nn.push_back(j);std::sort(nn.begin(),nn.end());nn.erase(std::unique(nn.begin(),nn.end()),nn.end());for(int w:nn)push(e.a,w);
 }
 std::vector<int> mp(nv,-1);std::vector<V> v2;std::vector<std::array<int,3>> f2;
 for(size_t i=0;i<f.size();i++)if(alive[i]){std::array<int,3> t;for(int j=0;j<3;j++){int a=f[i][j];if(mp[a]<0){mp[a]=v2.size();v2.push_back(v[a]);}t[j]=mp[a];}f2.push_back(t);}
 v.swap(v2);f.swap(f2);
}

inline Mesh bake(Sculpt&s){
 Mesh M;M.name=s.name;V lo(1e9f),hi(-1e9f);
 for(auto&o:s.ops){if(o.cut||o.br>1e8f)continue;for(int m=0;m<(o.mirror?2:1);m++){V c=o.bc;if(m)c.x=-c.x;float r=o.br+o.na;lo={std::min(lo.x,c.x-r),std::min(lo.y,c.y-r),std::min(lo.z,c.z-r)};hi={std::max(hi.x,c.x+r),std::max(hi.y,c.y+r),std::max(hi.z,c.z+r)};}}
 // kaba tarama ile gercek sinirlar
 {V e=hi-lo;float h=std::max({e.x,e.y,e.z})/40;V l2(1e9f),h2(-1e9f);for(float z=lo.z;z<=hi.z+h;z+=h)for(float y=lo.y;y<=hi.y+h;y+=h)for(float x=lo.x;x<=hi.x+h;x+=h)if(s.eval({x,y,z})<h*1.8f){l2={std::min(l2.x,x-h),std::min(l2.y,y-h),std::min(l2.z,z-h)};h2={std::max(h2.x,x+h),std::max(h2.y,y+h),std::max(h2.z,z+h)};}
  if(l2.x<1e8f){lo={std::max(lo.x,l2.x),std::max(lo.y,l2.y),std::max(lo.z,l2.z)};hi={std::min(hi.x,h2.x),std::min(hi.y,h2.y),std::min(hi.z,h2.z)};}}
 V e=hi-lo;float h=std::max({e.x,e.y,e.z})/s.res;lo=lo-V(h*2);hi=hi+V(h*2);
 int nx=(int)((hi.x-lo.x)/h)+2,ny=(int)((hi.y-lo.y)/h)+2,nz=(int)((hi.z-lo.z)/h)+2;
 std::vector<float> g((size_t)nx*ny*nz,1.f);auto id=[&](int x,int y,int z){return (size_t)z*ny*nx+(size_t)y*nx+x;};
 const int B=8;std::vector<int> act;
 for(int bz=0;bz<nz;bz+=B)for(int by=0;by<ny;by+=B)for(int bx=0;bx<nx;bx+=B){V c=lo+V(bx+B*.5f,by+B*.5f,bz+B*.5f)*h;float R=B*h*.95f;act.clear();
   for(size_t i=0;i<s.ops.size();i++){const Op&o=s.ops[i];if(o.br<1e8f){V w=c;if(o.mirror)w.x=fabsf(w.x)*(o.bc.x<0?-1.f:1.f);if(len(w-o.bc)>o.br+R+o.k+o.na+h*2)continue;}act.push_back(i);}
   for(int z=bz;z<std::min(bz+B,nz);z++)for(int y=by;y<std::min(by+B,ny);y++)for(int x=bx;x<std::min(bx+B,nx);x++){float d=act.empty()?1.f:s.evalL(lo+V(x,y,z)*h,act.data(),act.size(),nullptr,nullptr);g[id(x,y,z)]=d>1e8f?1.f:d;}}
 std::vector<int> vi((size_t)nx*ny*nz,-1);std::vector<V> v;std::vector<std::array<int,3>> f;
 for(int z=0;z<nz-1;z++)for(int y=0;y<ny-1;y++)for(int x=0;x<nx-1;x++){float c[8];int mask=0;for(int i=0;i<8;i++){c[i]=g[id(x+(i&1),y+(i>>1&1),z+(i>>2&1))];if(c[i]<0)mask|=1<<i;}if(mask==0||mask==255)continue;
   V p;int n=0;static const int ed[12][2]={{0,1},{2,3},{4,5},{6,7},{0,2},{1,3},{4,6},{5,7},{0,4},{1,5},{2,6},{3,7}};for(auto&E:ed){float a=c[E[0]],b=c[E[1]];if((a<0)==(b<0))continue;float t=a/(a-b);V pa((float)(E[0]&1),(float)(E[0]>>1&1),(float)(E[0]>>2&1)),pb((float)(E[1]&1),(float)(E[1]>>1&1),(float)(E[1]>>2&1));p=p+mix(pa,pb,t);n++;}
   p=p*(1.f/n);vi[id(x,y,z)]=v.size();v.push_back(lo+(V(x,y,z)+p)*h);}
 auto quad=[&](int a,int b,int c,int d,bool fl){if(a<0||b<0||c<0||d<0)return;if(fl){f.push_back({a,c,b});f.push_back({a,d,c});}else{f.push_back({a,b,c});f.push_back({a,c,d});}};
 for(int z=1;z<nz-1;z++)for(int y=1;y<ny-1;y++)for(int x=1;x<nx-1;x++){float d=g[id(x,y,z)];bool in=d<0;
   if(in!=(g[id(x+1,y,z)]<0))quad(vi[id(x,y-1,z-1)],vi[id(x,y,z-1)],vi[id(x,y,z)],vi[id(x,y-1,z)],!in);
   if(in!=(g[id(x,y+1,z)]<0))quad(vi[id(x-1,y,z-1)],vi[id(x-1,y,z)],vi[id(x,y,z)],vi[id(x,y,z-1)],!in);
   if(in!=(g[id(x,y,z+1)]<0))quad(vi[id(x-1,y-1,z)],vi[id(x,y-1,z)],vi[id(x,y,z)],vi[id(x-1,y,z)],!in);}
 auto grad=[&](V p,float e){return norm(V(s.eval(p+V(e,0,0))-s.eval(p-V(e,0,0)),s.eval(p+V(0,e,0))-s.eval(p-V(0,e,0)),s.eval(p+V(0,0,e))-s.eval(p-V(0,0,e))));};
 simplify(v,f,s.tris);
 float size=std::max({e.x,e.y,e.z});
 M.v=v;M.f=f;M.n.resize(v.size());M.c.resize(v.size());M.x.resize(v.size());
 std::vector<V> gn(v.size());for(auto&t:f){V n=cross(v[t[1]]-v[t[0]],v[t[2]]-v[t[0]]);for(int j=0;j<3;j++)gn[t[j]]=gn[t[j]]+n;}
 V dirs[14];for(int i=0;i<14;i++){float y=1-(i+.5f)/14,r=sqrtf(1-y*y),a=i*2.39996f;dirs[i]=V(cosf(a)*r,y,sinf(a)*r);}
 for(size_t i=0;i<v.size();i++){V p=v[i],n=grad(p,h*.6f);V gnn=norm(gn[i]);if(dot(n,gnn)<.2f)n=gnn;n=norm(mix(n,gnn,.35f));M.n[i]=n;
  V col;Mat m;s.eval(p-n*(h*.15f),&m,&col);
  // ortam golgesi
  V t=norm(fabsf(n.y)<.9f?cross(n,V(0,1,0)):cross(n,V(1,0,0))),b=cross(n,t);float occ=0,wt=0;for(auto&d:dirs){V w=norm(t*d.x+n*d.y+b*d.z);float dist=0,o=0;for(int k=1;k<=4;k++){dist=size*(.012f+.022f*k*k*.5f);float sd=s.eval(p+w*dist+n*(h*.4f));o=std::max(o,clampf(1-sd/dist*1.6f,0,1)*(1.15f-.2f*k));}occ+=o*d.y;wt+=d.y;}
  float ao=clampf(1-occ/wt*.95f,.12f,1);if(p.y<size*.05f+lo.y)ao*=.85f;
  // egrilik: cikinti -> kuru firca, girinti -> yikama
  float hh=std::max(h*1.6f,size*.014f);float cv=0;V tt[4]={t,t*-1.f,b,b*-1.f};for(auto&q:tt)cv+=s.eval(p+q*hh);cv=cv/(4*hh);
  float edge=clampf(cv*2.4f-.12f,0,1),cav=clampf(-cv*3.f,0,1);
  float mott=fbm(p*(9/std::max(size,.4f)),3),fine=vnoise(p*(60/std::max(size,.4f)));
  if(m.glow<.3f){V dirt=col*V(.42f,.36f,.32f);col=mix(col,dirt,clampf(cav*.75f+std::max(0.f,-mott)*.35f*s.grime,0,.85f));V hl=mix(col*1.75f+V(.06f,.055f,.05f),V(.85f,.82f,.75f),m.metal*.45f);col=mix(col,hl,edge*(.42f+.3f*m.metal));col=col*(1+mott*.16f+fine*.07f);
    float up=clampf(n.y*.5f+.5f,0,1);col=col*mixf(.8f,1.12f,up);}
  auto u=[](float x){return (uint8_t)clampf(x*255+.5f,0,255);};
  M.c[i]={u(col.x),u(col.y),u(col.z),u(ao)};M.x[i]=(uint8_t)(((int)(clampf(m.metal,0,1)*15+.5f)<<4)|(int)(clampf(m.glow,0,1)*15+.5f));}
 return M;}

using Fn=void(*)(Sculpt&);
struct Reg{std::string name;int res,tris;Fn fn;};
inline std::vector<Reg>& registry(){static std::vector<Reg> r;return r;}
struct Adder{Adder(const char*n,int res,int tris,Fn f){registry().push_back({n,res,tris,f});}};
#define MODEL(ad,res,tris) static void yont_##ad(Sculpt&s);static Adder kayit_##ad(#ad,res,tris,yont_##ad);static void yont_##ad(Sculpt&s)
