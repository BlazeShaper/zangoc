// Demirhane: kayitli tum modelleri yontar, tek ikili pakete yazar.  Kullanim: demirhane <cikti.bin> [ad-filtresi]
// Paket: "ZNG1" u32 adet { u8 adUz, ad, f32 min[3], f32 olcek, u32 nv, u32 nt, u16 konum[nv*3], i8 normal[nv*3], u8 rgba[nv*4], u8 metal_isik[nv], hizalama, u16/u32 indeks }
#include "forge.hpp"
#include <thread>
#include <mutex>
#include <atomic>
#include <cstring>
#include <chrono>
int main(int c,char**a){
 std::string out=c>1?a[1]:"modeller.bin",flt=c>2?a[2]:"";auto R=registry();
 if(!flt.empty())R.erase(std::remove_if(R.begin(),R.end(),[&](Reg&r){return (","+flt+",").find(","+r.name+",")==std::string::npos;}),R.end());
 std::vector<Mesh> ms(R.size());std::atomic<int> nx{0};std::mutex mu;std::vector<std::thread> th;auto t0=std::chrono::steady_clock::now();
 int N=std::max(1u,std::thread::hardware_concurrency());
 for(int t=0;t<N;t++)th.emplace_back([&]{for(;;){int i=nx++;if(i>=(int)R.size())break;Sculpt s(R[i].name,R[i].res,R[i].tris);R[i].fn(s);ms[i]=bake(s);std::lock_guard<std::mutex> l(mu);printf("%-18s %5zu kose %5zu ucgen\n",R[i].name.c_str(),ms[i].v.size(),ms[i].f.size());fflush(stdout);}});
 for(auto&t:th)t.join();
 std::vector<uint8_t> b;auto put=[&](const void*p,size_t n){auto q=(const uint8_t*)p;b.insert(b.end(),q,q+n);};auto al=[&]{while(b.size()%4)b.push_back(0);};
 put("ZNG1",4);uint32_t n=ms.size();put(&n,4);
 for(auto&m:ms){uint32_t L=m.name.size();put(&L,4);put(m.name.data(),L);al();V lo(1e9f),hi(-1e9f);for(auto&p:m.v){lo={std::min(lo.x,p.x),std::min(lo.y,p.y),std::min(lo.z,p.z)};hi={std::max(hi.x,p.x),std::max(hi.y,p.y),std::max(hi.z,p.z)};}
  float S=std::max({hi.x-lo.x,hi.y-lo.y,hi.z-lo.z,1e-6f});put(&lo,12);put(&S,4);uint32_t nv=m.v.size(),nt=m.f.size();put(&nv,4);put(&nt,4);
  for(auto&p:m.v){uint16_t q[3]={(uint16_t)((p.x-lo.x)/S*65535+.5f),(uint16_t)((p.y-lo.y)/S*65535+.5f),(uint16_t)((p.z-lo.z)/S*65535+.5f)};put(q,6);}al();
  for(auto&p:m.n){int8_t q[3]={(int8_t)roundf(p.x*127),(int8_t)roundf(p.y*127),(int8_t)roundf(p.z*127)};put(q,3);}al();
  for(auto&k:m.c)put(k.data(),4);put(m.x.data(),nv);al();
  for(auto&f:m.f)for(int j:f){if(nv<65536){uint16_t q=j;put(&q,2);}else{uint32_t q=j;put(&q,4);}}al();}
 FILE*f=fopen(out.c_str(),"wb");fwrite(b.data(),1,b.size(),f);fclose(f);
 printf("== %zu model, %.2f MB, %.1f sn\n",ms.size(),b.size()/1e6,std::chrono::duration<double>(std::chrono::steady_clock::now()-t0).count());}
