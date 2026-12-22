// ZANGOC - Ses Ocagi: fiziksel/modal modelleme ile calgi, koro, can ve efekt sentezleyicisi.
// Kullanim: ses muzik <nota.txt> <cikti.wav>   |   ses efekt <klasor>
#include <cmath>
#include <cstdio>
#include <cstdint>
#include <cstring>
#include <string>
#include <vector>
#include <algorithm>
#include <functional>
#include <map>
using namespace std;
const float SR=44100,TAU=6.2831853f;
static uint32_t rs=12345;inline float rnd(){rs^=rs<<13;rs^=rs>>17;rs^=rs<<5;return (rs&0xffffff)/8388607.5f-1;}
inline float hz(float m){return 440*powf(2,(m-69)/12);}
struct Bq{float b0=1,b1=0,b2=0,a1=0,a2=0,x1=0,x2=0,y1=0,y2=0;
 void bp(float f,float q){float w=TAU*min(f,SR*.45f)/SR,al=sinf(w)/(2*q),a0=1+al;b0=al/a0;b1=0;b2=-al/a0;a1=-2*cosf(w)/a0;a2=(1-al)/a0;}
 void lp(float f,float q=.707f){float w=TAU*min(f,SR*.45f)/SR,al=sinf(w)/(2*q),c=cosf(w),a0=1+al;b0=(1-c)/2/a0;b1=(1-c)/a0;b2=b0;a1=-2*c/a0;a2=(1-al)/a0;}
 void hp(float f,float q=.707f){float w=TAU*min(f,SR*.45f)/SR,al=sinf(w)/(2*q),c=cosf(w),a0=1+al;b0=(1+c)/2/a0;b1=-(1+c)/a0;b2=b0;a1=-2*c/a0;a2=(1-al)/a0;}
 float operator()(float x){float y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y+1e-20f;return y;}};
inline float blep(float t,float dt){if(t<dt){t/=dt;return t+t-t*t-1;}if(t>1-dt){t=(t-1)/dt;return t*t+t+t+1;}return 0;}
struct Saw{float p=0;Saw(){p=(rnd()+1)*.5f;}float operator()(float f){float dt=f/SR;p+=dt;if(p>=1)p-=1;return 2*p-1-blep(p,dt);}};
using Buf=vector<float>;
inline float adsr(float t,float d,float a,float r,float s=1){float e=t<a?.5f-.5f*cosf(3.14159f*t/a):1;if(t>d)e*=expf(-(t-d)/r*3.f);return e*s;}
struct Nota{float t,f,d,v;float pf=0;}; // baslangic sn, frekans, sure sn, siddet 0..1, onceki frekans (kaydirma)

// --- yayli: testere + govde rezonanslari + yay hisirtisi + gecikmeli vibrato
static Buf yayli(const Nota&n,int unison,bool solo){float rel=solo?.16f:.3f;int N=(int)((n.d+rel*1.6f)*SR);Buf o(N);vector<Saw> s(unison);vector<float> det(unison),vp(unison);for(int i=0;i<unison;i++){det[i]=1+rnd()*(solo?.0006f:.0032f);vp[i]=rnd()*3;}
 const float F[2][5]={{190,410,820,1500,2700},{420,930,1650,2900,4300}};const float Q[5]={4,5,4,3.2f,3};const float G[2][5]={{1.f,.9f,.55f,.34f,.16f},{.8f,1.f,.75f,.62f,.25f}};Bq b[5],lp,nb,hp;for(int i=0;i<5;i++)b[i].bp(F[solo][i],Q[i]);lp.lp((solo?2600:1500)+n.v*(solo?4200:3000)+n.f*1.6f);nb.bp(solo?3400:2200,1.2f);hp.hp(solo?170:38);
 float a=solo?.045f+.05f*(1-n.v):.07f+.09f*(1-n.v);if(n.d<.45f)a=.022f;float vr=5.4f+rnd()*.4f;for(int i=0;i<N;i++){float t=i/SR;float vd=(solo?.0085f:.0042f)*min(1.f,max(0.f,(t-(solo?.18f:.25f))/.35f));float g=1;if(n.pf>0&&solo){float k=min(1.f,t/.09f);g=powf(n.pf/n.f,(1-k)*(1-k));}
  float x=0;for(int u=0;u<unison;u++)x+=s[u](n.f*g*det[u]*(1+vd*sinf(TAU*(vr+u*.13f)*t+vp[u])));x/=sqrtf(unison);float ns=nb(rnd())*(.10f+.2f*expf(-t*24))*(solo?1.1f:.7f);x+=ns;float y=x*.22f;for(int k=0;k<5;k++)y+=b[k](x)*G[solo][k]*1.5f;float sw=1-.16f*cosf(TAU*min(1.f,t/max(.3f,n.d)));o[i]=hp(lp(y))*adsr(t,n.d,a,rel)*n.v*sw*.42f;}return o;}
// --- koro: cok sesli testere + formant (a-o-u arasi)
static float mixf(float a,float b,float t){return a+(b-a)*t;}
static Buf koro(const Nota&n,bool kadin){int N=(int)((n.d+.55f)*SR);Buf o(N);const int U=6;Saw s[U];float d[U],r[U],ph[U];for(int i=0;i<U;i++){d[i]=1+rnd()*.0058f;r[i]=4.7f+rnd()*.7f;ph[i]=rnd()*3;}
 float ac=min(1.f,.25f+n.v);float F[5]={kadin?mixf(420,850,ac):mixf(360,680,ac),kadin?mixf(900,1220,ac):mixf(760,1080,ac),kadin?2850.f:2450.f,kadin?3700.f:3150.f,4700};
 float G[5]={1,.62f,.30f,.2f,.08f},Q[5]={6,8,10,11,9};Bq b[5],lp,nb;for(int i=0;i<5;i++)b[i].bp(F[i],Q[i]);lp.lp(kadin?5200:4000);nb.bp(kadin?2600:1900,1);float a=n.d<.6f?.035f:.2f+.12f*(1-n.v);
 for(int i=0;i<N;i++){float t=i/SR,x=0;for(int u=0;u<U;u++){float vb=.0055f*min(1.f,t/.5f);x+=s[u](n.f*d[u]*(1+vb*sinf(TAU*r[u]*t+ph[u])));}x=x/2.4f+nb(rnd())*.22f;float y=x*.05f;for(int k=0;k<5;k++)y+=b[k](x)*G[k]*1.9f;o[i]=lp(y)*adsr(t,n.d,a,.42f)*n.v*.5f;}return o;}
static float mx(float a,float b,float t){return a+(b-a)*t;}
// --- kopuz: Karplus-Strong + gogus rezonansi, cift tel
static Buf kopuz(const Nota&n){float L=2.6f;int N=(int)(min(L,n.d+1.5f)*SR);Buf o(N);for(int st=0;st<2;st++){float f=n.f*(st?1.0021f:.9991f);float D=SR/f-.5f;int M=(int)D;float fr=D-M;vector<float> d(M+2);float br=.25f+.65f*n.v;float l=0;for(auto&x:d){l+= (rnd()-l)*br;x=l;}int pp=max(1,(int)(M*.17f));vector<float> e=d;for(int i=0;i<(int)d.size();i++)d[i]-=.85f*e[(i+pp)%d.size()];int p=0;float z=0,ap=0;float g=powf(.001f,1/(f*(1.7f+90/f)));for(int i=0;i<N;i++){int q=(p+1)%(M+1);float x=d[p]*(1-fr)+d[q]*fr;float y=g*(.52f*x+.48f*z);z=x;d[p]=y;p=q;float t=i/SR;float mu=t>n.d?expf(-(t-n.d)*5):1;o[i]+=x*mu*.5f;}}
 Bq b1,b2,b3,h;b1.bp(210,3);b2.bp(430,3.5f);b3.bp(1150,2);h.hp(75);for(int i=0;i<N;i++){float x=o[i];float pk=i<400?rnd()*.12f*(1-i/400.f):0;o[i]=h(x*.75f+b1(x)*.7f+b2(x)*.6f+b3(x+pk)*.4f)*n.v*.95f;}return o;}
struct Mod{float r,a,d;};
static Buf modal(float f,float v,const vector<Mod>&m,float dur,float vur,float nf,float dbl=.0012f){int N=(int)(dur*SR);Buf o(N);for(auto&k:m){float w1=TAU*f*k.r*(1-dbl)/SR,w2=TAU*f*k.r*(1+dbl)/SR;if(f*k.r>SR*.45f)continue;float p1=rnd()*3,p2=rnd()*3;float dc=expf(-6.9f/(k.d*SR)),e=k.a*.5f;for(int i=0;i<N;i++){o[i]+=e*(sinf(w1*i+p1)+sinf(w2*i+p2));e*=dc;}}Bq b;b.bp(nf,.8f);for(int i=0;i<N;i++){float t=i/SR;float at=min(1.f,t/.002f);o[i]=(o[i]*at+b(rnd())*vur*expf(-t*70))*v;if(i>N-3000)o[i]*=(N-i)/3000.f;}return o;}
static Buf can(const Nota&n){float d=n.f<70?9:6;return modal(n.f*2,n.v,{{.5f,.75f,d},{1,.6f,d*.75f},{1.189f,.5f,d*.55f},{1.505f,.26f,d*.42f},{2.0f,.48f,d*.4f},{2.51f,.2f,d*.25f},{2.66f,.18f,d*.22f},{3.01f,.18f,d*.18f},{4.17f,.12f,d*.11f},{5.43f,.08f,d*.07f},{6.79f,.05f,d*.05f}},d*.95f,1.1f,1700);}
static Buf cam(const Nota&n){return modal(n.f,n.v*.5f,{{1,.8f,2.1f},{2.756f,.22f,.9f},{5.404f,.1f,.35f},{2.0f,.1f,1.2f}},2.4f,.12f,5200,.0006f);}
static Buf ors(const Nota&n){return modal(415,n.v*.42f,{{1,.3f,.7f},{1.83f,.5f,1.1f},{2.71f,.4f,.9f},{3.94f,.42f,.8f},{5.12f,.3f,.55f},{6.87f,.25f,.4f},{9.3f,.2f,.25f},{12.1f,.12f,.16f}},1.4f,1.5f,3800,.002f);}
static Buf davul(float f0,float f1,float dc,float ns,float nf,float v,float dur,float klik){int N=(int)(dur*SR);Buf o(N);Bq b,l;b.bp(nf,.7f);l.lp(1200);float p=0,p2=0,p3=0;for(int i=0;i<N;i++){float t=i/SR;float f=f1+(f0-f1)*expf(-t*26);p+=TAU*f/SR;p2+=TAU*f*1.593f/SR;p3+=TAU*f*2.295f/SR;float x=sinf(p)*expf(-t/dc)+.42f*sinf(p2)*expf(-t/(dc*.45f))+.24f*sinf(p3)*expf(-t/(dc*.3f));x=tanhf(x*(1.1f+v*.9f));x+=b(rnd())*ns*expf(-t*(18+10*(1-v)))+l(rnd())*klik*expf(-t*160);o[i]=x*v*min(1.f,(N-i)/800.f);}return o;}
static Buf taiko(float m,float v){if(m<37)return davul(118,52,.42f,.32f,320,v*1.05f,1.6f,1.4f);if(m<39)return davul(190,96,.24f,.42f,620,v*.8f,.9f,1.5f);Buf o=davul(720,560,.028f,.9f,2100,v*.55f,.25f,1.f);return o;}
static Buf bendir(float m,float v){Buf o;if(m<37)o=davul(135,84,.24f,.2f,420,v*.8f,.8f,.7f);else if(m<39)o=davul(330,300,.06f,.7f,2300,v*.55f,.35f,.8f);else o=davul(420,410,.03f,.6f,3400,v*.35f,.2f,.5f);Bq b;b.bp(2700,1.5f);for(size_t i=0;i<o.size();i++){float t=i/SR;o[i]+=b(rnd()*fabsf(o[i]))*.9f*expf(-t*9);}return o;}
static Buf dem(const Nota&n){int N=(int)((n.d+.9f)*SR);Buf o(N);Saw s[5];const float r[5]={1,1.0035f,.9968f,1.5f,2.003f},g[5]={.6f,.5f,.5f,.28f,.2f};Bq l,b;l.lp(300+n.v*700);b.bp(420,1.5f);for(int i=0;i<N;i++){float t=i/SR,x=0;for(int k=0;k<5;k++)x+=s[k](n.f*r[k])*g[k];if((i&255)==0){float yf=1/(1.f);(void)yf;l.lp(260+n.v*760*(1+.45f*sinf(TAU*.11f*(t+n.t))));}o[i]=(l(x)+b(x)*.18f)*adsr(t,n.d,min(.7f,n.d*.3f),.8f)*n.v*.62f;}return o;}
static Buf boru(const Nota&n){int N=(int)((n.d+.35f)*SR);Buf o(N);Saw s[3];float d[3]={1,1.0028f,.9974f};Bq l,b,b2;b.bp(520,1.6f);b2.bp(1250,2.2f);float a=n.d<.6f?.035f:.07f;for(int i=0;i<N;i++){float t=i/SR,x=0;float e=adsr(t,n.d,a,.28f);float sc=1-.012f*expf(-t*30);for(int k=0;k<3;k++)x+=s[k](n.f*d[k]*sc*(1+.0022f*sinf(TAU*5*t+k)*min(1.f,t/.6f)));if((i&63)==0)l.lp(180+n.f*1.2f+(700+3300*n.v*n.v)*e*(.6f+.4f*expf(-t*3)),.9f);x=tanhf(l(x)*.8f);o[i]=(x*.6f+b(x)*.55f+b2(x)*.3f)*e*n.v*.6f;}return o;}
static Buf org(const Nota&n){int N=(int)((n.d+.25f)*SR);Buf o(N);const float r[9]={.5f,1,1.0018f,2,2.997f,4,5.02f,6,8},g[9]={.45f,.8f,.5f,.55f,.3f,.36f,.12f,.16f,.14f};float p[9];for(auto&x:p)x=rnd()*3;Bq b;b.bp(n.f*3,2);for(int i=0;i<N;i++){float t=i/SR,x=0;for(int k=0;k<9;k++){if(n.f*r[k]<9000)x+=sinf(TAU*n.f*r[k]*t+p[k])*g[k];}x+=b(rnd())*(.12f+.9f*expf(-t*40));o[i]=x*adsr(t,n.d,.045f,.2f)*n.v*.2f*(1+.03f*sinf(TAU*5.2f*t));}return o;}
static Buf ney(const Nota&n){int N=(int)((n.d+.22f)*SR);Buf o(N);float p=rnd();Bq b,b2,l;b.bp(n.f*1.0f,5);b2.bp(n.f*2.02f,3);l.lp(5000);float a=.075f;float ph=0;for(int i=0;i<N;i++){float t=i/SR;float vb=.0075f*min(1.f,max(0.f,(t-.22f)/.4f));float sc=1-.028f*expf(-t*17);if(n.pf>0){float k=min(1.f,t/.07f);sc*=powf(n.pf/n.f,(1-k)*(1-k)*.8f);}ph+=TAU*n.f*sc*(1+vb*sinf(TAU*5.1f*t+p))/SR;float w=rnd();float e=adsr(t,n.d,a,.17f);float x=sinf(ph)+(.3f+.25f*n.v)*sinf(2*ph+.4f)+.16f*sinf(3*ph+1)+.05f*sinf(4*ph);float br=(b(w)*1.4f+b2(w)*.8f+w*.022f)*(.45f+1.1f*expf(-t*16));o[i]=l(x*.36f+br*.5f)*e*n.v*.75f*(1+.05f*sinf(TAU*5.1f*t+p));}return o;}

struct Stereo{Buf l,r;Stereo(size_t n=0):l(n),r(n){}};
// FDN yanki: 8 hat, sonumlu (tas mahzen)
static void yanki(const Buf&in,Stereo&o,float rt,float damp){static const int L[8]={1687,2053,2539,3089,3571,4211,4799,5387};vector<float> d[8];int p[8]={0};float z[8]={0},g[8];for(int i=0;i<8;i++){d[i].assign(L[i],0);g[i]=powf(10,-3.f*L[i]/(rt*SR));}
 vector<float> ap[4];const int AL[4]={347,521,797,1123};int aq[4]={0};for(int i=0;i<4;i++)ap[i].assign(AL[i],0);int pre=(int)(.022f*SR);
 for(size_t i=0;i<o.l.size();i++){float x=(i>=(size_t)pre&&i-pre<in.size())?in[i-pre]:0;for(int k=0;k<4;k++){float b=ap[k][aq[k]];float y=-.62f*x+b;ap[k][aq[k]]=x+.62f*y;x=y;aq[k]=(aq[k]+1)%AL[k];}
  float v[8],s=0;for(int k=0;k<8;k++){v[k]=d[k][p[k]];z[k]+=(v[k]-z[k])*(1-damp);v[k]=z[k]*g[k];s+=v[k];}s*=.25f;for(int k=0;k<8;k++){d[k][p[k]]=x*.4f+v[k]-s+1e-20f;p[k]=(p[k]+1)%L[k];}
  o.l[i]+=v[0]-v[2]+v[4]-v[6];o.r[i]+=v[1]-v[3]+v[5]-v[7];}}
static void wav(const string&f,const Stereo&s,float kaz=1){FILE*h=fopen(f.c_str(),"wb");uint32_t n=s.l.size(),b=n*4,x;uint16_t y;auto u4=[&](uint32_t v){x=v;fwrite(&x,4,1,h);};auto u2=[&](uint16_t v){y=v;fwrite(&y,2,1,h);};fwrite("RIFF",1,4,h);u4(36+b);fwrite("WAVEfmt ",1,8,h);u4(16);u2(1);u2(2);u4(44100);u4(44100*4);u2(4);u2(16);fwrite("data",1,4,h);u4(b);vector<int16_t> q(n*2);for(uint32_t i=0;i<n;i++){auto c=[&](float v){v*=kaz;v=v>.8f?.8f+.2f*tanhf((v-.8f)/.2f):v<-.8f?-.8f+.2f*tanhf((v+.8f)/.2f):v;return (int16_t)(v*32000);};q[i*2]=c(s.l[i]);q[i*2+1]=c(s.r[i]);}fwrite(q.data(),4,n,h);fclose(h);}

struct Kanal{float kaz,pan,yan;};
static const map<string,Kanal> KN={{"cello",{.62f,-.28f,.3f}},{"kemence",{.66f,.18f,.42f}},{"choirM",{.62f,-.1f,.62f}},{"choirF",{.5f,.14f,.7f}},{"lute",{.95f,.1f,.24f}},{"bell",{.4f,0,.6f}},{"glass",{.4f,.34f,.65f}},{"taiko",{.95f,0,.3f}},{"bendir",{.85f,-.2f,.22f}},{"anvil",{.42f,.36f,.5f}},{"drone",{.42f,0,.2f}},{"horn",{.55f,.3f,.45f}},{"organ",{.52f,-.05f,.55f}},{"ney",{.5f,-.24f,.55f}}};
static int muzik(const char*in,const char*out){FILE*f=fopen(in,"r");float bpm,bt;if(!f||fscanf(f,"%f %f",&bpm,&bt)!=2)return 1;float sn=60/bpm;size_t L=(size_t)(bt*sn*SR),T=L+(size_t)(10*SR);Stereo dry(T);Buf send(T);char nm[32];float b,m,d,v;string prev;float pend=-1,pfr=0;int adet=0;
 while(fscanf(f,"%31s %f %f %f %f",nm,&b,&m,&d,&v)==5){string i=nm;auto it=KN.find(i);if(it==KN.end())continue;Kanal k=it->second;Nota n{b*sn+(float)(rnd()*.004f),hz(m),max(.05f,d*sn),powf(v/127,1.25f)};if(n.t<0)n.t=0;if(i==prev&&fabsf(n.t-pend)<.09f)n.pf=pfr;prev=i;pend=n.t+n.d;pfr=n.f;
  Buf o;if(i=="cello")o=yayli(n,4,false);else if(i=="kemence")o=yayli(n,1,true);else if(i=="choirM")o=koro(n,false);else if(i=="choirF")o=koro(n,true);else if(i=="lute")o=kopuz(n);else if(i=="bell")o=can(n);else if(i=="glass")o=cam(n);else if(i=="taiko")o=taiko(m,n.v);else if(i=="bendir")o=bendir(m,n.v);else if(i=="anvil")o=ors(n);else if(i=="drone")o=dem(n);else if(i=="horn")o=boru(n);else if(i=="organ")o=org(n);else o=ney(n);
  float a=(k.pan+1)*.7854f,gl=cosf(a)*k.kaz*1.2f,gr=sinf(a)*k.kaz*1.2f;size_t s0=(size_t)(n.t*SR);for(size_t j=0;j<o.size()&&s0+j<T;j++){dry.l[s0+j]+=o[j]*gl;dry.r[s0+j]+=o[j]*gr;send[s0+j]+=o[j]*k.kaz*k.yan;}adet++;}
 fclose(f);yanki(send,dry,3.1f,.34f);
 // kuyrugu basa sar -> kusursuz dongu
 for(size_t i=L;i<T;i++){dry.l[i-L]+=dry.l[i];dry.r[i-L]+=dry.r[i];}dry.l.resize(L);dry.r.resize(L);
 double e=0;float pk=0;for(size_t i=0;i<L;i++){e+=dry.l[i]*dry.l[i]+dry.r[i]*dry.r[i];pk=max(pk,max(fabsf(dry.l[i]),fabsf(dry.r[i])));}float rms=sqrt(e/(2*L));float g=min(.135f/rms,1.25f/pk);
 // dongu dikisi icin bas/son payi (0.25 sn) ekle
 size_t P=(size_t)(.25f*SR);Stereo o(L+2*P);for(size_t i=0;i<o.l.size();i++){size_t s=(i+L-P)%L;o.l[i]=dry.l[s];o.r[i]=dry.r[s];}wav(out,o,g);printf("%s nota=%d sure=%.2f rms=%.3f tepe=%.2f\n",out,adet,L/SR,rms*g,pk*g);return 0;}

// ---------------- EFEKTLER
struct Ef{Stereo s;Buf yb;float yk;Ef(float sn,float y=.25f):s((size_t)(sn*SR)),yb((size_t)(sn*SR)),yk(y){}
 void koy(const Buf&b,float t,float g=1,float pan=0){size_t o=(size_t)(t*SR);float a=(pan+1)*.7854f;for(size_t i=0;i<b.size()&&o+i<s.l.size();i++){s.l[o+i]+=b[i]*g*cosf(a);s.r[o+i]+=b[i]*g*sinf(a);yb[o+i]+=b[i]*g*yk;}}};
static Buf hisir(float dur,function<float(float)> env,function<float(float)> frq,float q){int N=(int)(dur*SR);Buf o(N);Bq b;for(int i=0;i<N;i++){float t=i/SR;if((i&31)==0)b.bp(frq(t),q);o[i]=b(rnd())*env(t);}return o;}
static Buf hirlti(float dur,float f0,float f1,float v){int N=(int)(dur*SR);Buf o(N);Saw a,c;Bq b1,b2,b3,l;l.lp(3000);float wob=0;for(int i=0;i<N;i++){float t=i/SR,k=t/dur;if((i&63)==0){b1.bp(mx(380,620,sinf(k*3.1f)),3);b2.bp(mx(900,1300,sinf(k*3.1f)),4);b3.bp(2300,3);wob+=(rnd()-wob)*.12f;}float f=mx(f0,f1,k)*(1+wob*.35f);float am=.55f+.45f*sinf(TAU*(27+9*wob)*t);float x=(a(f)+c(f*1.013f)+rnd()*.7f)*am;float e=min(1.f,t/.08f)*min(1.f,(dur-t)/(dur*.45f));o[i]=l(tanhf((b1(x)*2.2f+b2(x)*1.5f+b3(x)*.6f+x*.1f)*1.7f))*e*v;}return o;}
static int efekt(string k){auto yaz=[&](const char*ad,Ef&e,float hedef=.8f,float rt=1.6f){Stereo o((size_t)(e.s.l.size()+(e.yk>0?rt*.8f*SR:0)));for(size_t i=0;i<e.s.l.size();i++){o.l[i]=e.s.l[i];o.r[i]=e.s.r[i];}if(e.yk>0)yanki(e.yb,o,rt,.4f);float pk=1e-6f;for(size_t i=0;i<o.l.size();i++)pk=max(pk,max(fabsf(o.l[i]),fabsf(o.r[i])));for(size_t i=o.l.size()-min<size_t>(2000,o.l.size());i<o.l.size();i++){float g=(o.l.size()-i)/2000.f;o.l[i]*=g;o.r[i]*=g;}wav(k+"/"+ad+".wav",o,hedef/pk);};
 auto N=[](float m,float d,float v){return Nota{0,hz(m),d,v};};
 {Ef e(1.1f,.12f);float t=0;for(int i=0;i<9;i++){e.koy(davul(900+rnd()*300,640+rnd()*200,.016f,1.f,2600+rnd()*900,.55f*(1-i*.07f),.09f,1.4f),t,1,rnd()*.4f);t+=.045f+.018f*i;}yaz("zar",e,.6f,.5f);}
 {Ef e(.4f,.12f);e.koy(davul(620,430,.03f,1.f,1700,.9f,.2f,1.6f),0);e.koy(davul(760,560,.02f,.8f,2300,.5f,.15f,1.2f),.07f);yaz("zar_dur",e,.7f,.5f);}
 {Ef e(1.3f,.4f);int m[4]={62,66,69,74};for(int i=0;i<4;i++){e.koy(cam(N(m[i]+12,1,.8f)),i*.075f);e.koy(kopuz(N(m[i],1,.8f)),i*.075f,.7f);}yaz("basari",e,.6f,2);}
 {Ef e(1.5f,.4f);int m[7]={62,66,69,74,78,81,86};for(int i=0;i<7;i++){e.koy(cam(N(m[i]+6,1.5f,.9f)),i*.06f);}e.koy(koro(N(62,1,.8f),true),.1f,.8f);e.koy(koro(N(69,1,.8f),true),.1f,.6f);e.koy(can(N(38,2,.7f)),0,.5f);yaz("kritik",e,.75f,2.4f);}
 {Ef e(1.2f,.35f);e.koy(yayli(N(45,.35f,.8f),4,false),0);e.koy(yayli(N(39,.7f,.85f),4,false),.22f);e.koy(davul(110,50,.3f,.2f,300,.7f,.8f,.6f),.22f);yaz("basarisiz",e,.65f,1.6f);}
 {Ef e(.32f,.06f);e.koy(davul(190,110,.05f,.8f,700,.7f,.2f,.9f),0);e.koy(hisir(.14f,[](float t){return expf(-t*36);},[](float){return 1500.f;},.8f),.012f,.5f);yaz("adim",e,.45f,.4f);}
 {Ef e(.7f,.2f);e.koy(hisir(.26f,[](float t){return sinf(min(1.f,t/.24f)*3.14f);},[](float t){return 900+t*9000;},1.2f),0,1.3f);e.koy(modal(1450,.5f,{{1,.5f,.5f},{1.71f,.4f,.4f},{2.63f,.35f,.3f},{3.9f,.2f,.2f}},.6f,1,5000),.13f,.55f);yaz("kilic",e,.6f,1);}
 {Ef e(.5f,.16f);e.koy(davul(170,64,.12f,.9f,900,1.f,.4f,2.f),0);e.koy(hisir(.16f,[](float t){return expf(-t*30);},[](float t){return 2600-t*8000;},.9f),0,1.1f);yaz("vurus",e,.75f,.7f);}
 {Ef e(.6f,.12f);e.koy(kopuz(N(38,.12f,1)),0,.8f);e.koy(hisir(.3f,[](float t){return expf(-t*9)*min(1.f,t/.01f);},[](float t){return 5200-t*8000;},2.2f),.02f,1.2f);yaz("ok",e,.55f,.6f);}
 {Ef e(1.4f,.5f);e.koy(hisir(1.1f,[](float t){return sinf(min(1.f,t/1.1f)*3.14f);},[](float t){return 500+2600*t;},5),0,1.6f);for(int i=0;i<8;i++)e.koy(cam(N(74+(i*7)%19,1,.6f)),.08f*i,.55f,rnd()*.6f);yaz("buyu",e,.6f,2.2f);}
 {Ef e(1.6f,.55f);for(int i=0;i<5;i++)e.koy(cam(N((int[]){69,74,78,81,86}[i],1.4f,.55f)),.11f*i,.6f);e.koy(koro(N(66,1,.6f),true),0,.8f);e.koy(koro(N(74,1,.5f),true),.1f,.6f);yaz("sifa",e,.55f,2.4f);}
 {Ef e(.7f,.12f);for(int i=0;i<6;i++)e.koy(modal(3100+rnd()*900,.35f,{{1,.6f,.22f},{1.6f,.5f,.16f},{2.4f,.3f,.1f}},.35f,.4f,7000),.035f*i+.02f*fabsf(rnd()),1,rnd()*.4f);yaz("altin",e,.45f,.5f);}
 {Ef e(.5f,.05f);e.koy(hisir(.32f,[](float t){return sinf(min(1.f,t/.32f)*3.14f)*(.6f+.4f*fabsf(sinf(t*90)));},[](float t){return 2400+3400*t;},.9f),0);yaz("sayfa",e,.35f,.4f);}
 {Ef e(1.5f,.3f);e.koy(hirlti(.5f,75,120,.35f),0,.6f);e.koy(modal(520,.4f,{{1,.5f,.3f},{2.1f,.4f,.25f},{3.3f,.3f,.2f}},.5f,1,2500),.02f,.6f);for(int i=0;i<5;i++)e.koy(cam(N((int[]){62,66,69,74,81}[i]+5,1,.6f)),.35f+.07f*i,.6f);yaz("sandik",e,.6f,1.6f);}
 {Ef e(.09f,0);e.koy(davul(950,700,.012f,.5f,2600,.5f,.07f,.6f),0);yaz("tik",e,.28f);}
 {Ef e(1.2f,.3f);e.koy(hirlti(1.0f,70,48,.9f),0);yaz("hirilti",e,.65f,1.2f);}
 {Ef e(1.5f,.4f);e.koy(hirlti(1.3f,150,42,.9f),0);e.koy(hisir(1,[](float t){return expf(-t*3);},[](float t){return 1500-1200*t;},1),0,.7f);yaz("olum",e,.65f,1.6f);}
 {Ef e(3.0f,.5f);e.koy(hirlti(2.6f,52,34,1),0);e.koy(hirlti(2.4f,79,45,.7f),.1f,.8f,.3f);e.koy(davul(80,34,.9f,.4f,200,1,2,1),0);e.koy(can(N(26,3,.7f)),0,.5f);yaz("boss",e,.85f,3);}
 {Ef e(8.f,.6f);e.koy(can(N(26,8,1)),0,1);e.koy(can(N(33,8,.3f)),0,.5f);e.koy(davul(70,31,1.2f,.3f,180,.9f,2.5f,1),0,.7f);yaz("can",e,.9f,5);}
 {Ef e(2.6f,.5f);int m[6]={62,63,66,67,69,74};for(int i=0;i<6;i++)e.koy(kopuz(N(m[i],.8f,.9f)),i*.12f,.9f);for(int x:{50,57,62,66})e.koy(koro(N(x,1.3f,.8f),x>58),.7f,.5f);e.koy(can(N(38,3,.7f)),.72f,.6f);yaz("seviye",e,.7f,2.6f);}
 {Ef e(1.1f,.4f);e.koy(boru(N(50,.25f,.7f)),0);e.koy(boru(N(57,.6f,.8f)),.26f);yaz("katil",e,.5f,1.8f);}
 {Ef e(1.8f,.4f);e.koy(boru(N(38,1.3f,.95f)),0);e.koy(boru(N(39,1.3f,.8f)),0,.7f);e.koy(taiko(36,1),0,1);e.koy(taiko(36,.8f),.3f,1);e.koy(taiko(36,1),.6f,1);yaz("savas_bas",e,.75f,1.8f);}
 {Ef e(1.0f,.3f);e.koy(hisir(.9f,[](float t){return expf(-t*4)*min(1.f,t/.03f);},[](float t){return 700+300*sinf(t*40);},1.4f),0,1.5f);yaz("ates",e,.55f,1);}
 {Ef e(1.2f,.55f);e.koy(ney(N(74,.5f,.6f)),0);e.koy(ney(N(70,.7f,.5f)),.35f);yaz("ruh",e,.45f,2.4f);}
 // ortam donguleri (basi sonuna orulu)
 auto dongu=[&](const char*ad,float sn,function<void(Ef&)> f,float hedef){float x=2;Ef e(sn+x,0);f(e);size_t L=(size_t)(sn*SR),X=(size_t)(x*SR);Stereo o(L);for(size_t i=0;i<L;i++){float a=i<X?(float)i/X:1;o.l[i]=e.s.l[i]*sqrtf(a);o.r[i]=e.s.r[i]*sqrtf(a);if(i<X){o.l[i]+=e.s.l[L+i]*sqrtf(1-a);o.r[i]+=e.s.r[L+i]*sqrtf(1-a);}}float pk=0;for(size_t i=0;i<L;i++)pk=max(pk,max(fabsf(o.l[i]),fabsf(o.r[i])));wav(k+"/"+ad+".wav",o,hedef/pk);};
 dongu("ruzgar",20,[](Ef&e){float D=22;for(int c=0;c<3;c++){float p=rnd()*3;e.koy(hisir(D,[=](float t){return .5f+.32f*sinf(t*(.31f+c*.17f)+p)+.18f*sinf(t*1.3f+p*2);},[=](float t){return 260+c*330+140*sinf(t*(.27f+c*.11f)+p);},2.6f+c*2),0,1.f/(1+c),(c-1)*.6f);}},.5f);
 dongu("gece_sesi",20,[](Ef&e){float D=22;e.koy(hisir(D,[](float t){return .35f+.15f*sinf(t*.4f);},[](float t){return 330+60*sinf(t*.3f);},2),0,.7f);for(int i=0;i<34;i++){float t=fabsf(rnd())*20.5f,f=3900+rnd()*350,pn=rnd()*.8f;int N=(int)(.5f*SR);Buf b(N);for(int j=0;j<N;j++){float x=j/SR;b[j]=sinf(TAU*f*x)*max(0.f,sinf(TAU*23*x))*sinf(3.14f*x/.5f)*.05f;}e.koy(b,t,.8f,pn);}for(int i=0;i<3;i++){float t0=3+i*6.3f;e.koy(ney(Nota{0,hz(53+i%2*2),.35f,.5f}),t0,.35f,.5f-i*.5f);e.koy(ney(Nota{0,hz(53+i%2*2),.8f,.5f}),t0+.6f,.3f,.5f-i*.5f);}},.5f);
 dongu("ates_dongu",12,[](Ef&e){float D=14;e.koy(hisir(D,[](float t){return .4f+.15f*sinf(t*7)*sinf(t*2.3f);},[](float){return 260.f;},.8f),0,.8f);for(int i=0;i<170;i++)e.koy(davul(1500+rnd()*900,900,.004f,1,3200+rnd()*1500,.2f+.3f*fabsf(rnd()),.03f,1),fabsf(rnd())*13.8f,.5f,rnd()*.6f);},.45f);
 return 0;}
int main(int c,char**a){if(c>3&&!strcmp(a[1],"muzik"))return muzik(a[2],a[3]);if(c>2&&!strcmp(a[1],"efekt"))return efekt(a[2]);printf("kullanim: ses muzik nota.txt cikti.wav | ses efekt klasor\n");return 1;}
