#include "forge.hpp"
using namespace pal;
// Yon: karakter +z yonune bakar, ayaklar y=0, boy ~1.0
MODEL(mezarci,130,6500){
 // bacaklar + cizmeler
 s.mirror().k(.03f).mat(KOYU_DERI).chain({{.085f,.03f,.0f},{.09f,.2f,.0f},{.075f,.42f,-.01f}},{.05f,.052f,.07f}).ellipsoid({.092f,.03f,.045f},{.05f,.035f,.085f});
 s.mat(DEMIR).k(.006f).torus({.09f,.17f,0},.054f,.01f);
 s.mirror(false).k(.05f).mat(KUMAS_KUL).cone({0,.47f,0},.17f,.13f,.16f,.03f).ellipsoid({0,.68f,-.01f},{.17f,.13f,.12f});
 // uzun palto etegi
 s.rough(.012f,14).cone({0,.36f,-.02f},.21f,.14f,.15f,.03f).rough(0);
 s.mat(KOYU_DERI).k(.008f).torus({0,.51f,0},.142f,.02f).mat(PIRINC).box({0,.51f,.15f},{.03f,.026f,.012f},.006f);
 // kollar
 s.mat(KUMAS_KUL).k(.04f).chain({{-.17f,.74f,0},{-.235f,.6f,.04f},{-.17f,.52f,.15f}},{.06f,.052f,.045f}).chain({{.17f,.74f,0},{.25f,.62f,.02f},{.24f,.5f,.12f}},{.06f,.052f,.045f});
 s.mat(DERI).k(.012f).sphere({-.155f,.51f,.17f},.042f).sphere({.24f,.485f,.145f},.042f);
 // omuz zirhi
 s.mat(PASLI).k(.01f).ellipsoid({-.19f,.77f,0},{.09f,.055f,.09f},{0,0,24}).ellipsoid({-.215f,.735f,0},{.085f,.05f,.085f},{0,0,34});
 // bas + kukuleta + sakal
 s.mat(TEN).k(.02f).ellipsoid({0,.9f,.03f},{.07f,.085f,.075f}).ellipsoid({0,.89f,.105f},{.014f,.024f,.018f});
 s.mat(BEYAZ_SAC).rough(.01f,26).ellipsoid({0,.825f,.075f},{.055f,.075f,.045f}).rough(0);
 s.mat(KUMAS_KARA).k(.03f).ellipsoid({0,.925f,-.03f},{.105f,.11f,.1f}).cone({0,.8f,-.02f},.15f,.09f,.05f,.02f).cut().k(.02f).ellipsoid({0,.895f,.07f},{.066f,.082f,.075f}).cut(false);
 s.mat(TEN).k(.01f).ellipsoid({0,.893f,.035f},{.058f,.07f,.055f});
 // kurek
 s.push({.24f,.5f,.15f},{6,0,-6}).mat(KOYU_AHSAP).k(.005f).capsule({0,-.48f,0},{0,.36f,0},.016f,.016f).mat(DEMIR).box({0,.47f,0},{.075f,.11f,.014f},.012f).box({0,.35f,0},{.03f,.03f,.02f},.01f).pop();
 // sirtta fener ve ip
 s.mat(DERI).k(.006f).capsule({-.15f,.76f,.08f},{.13f,.52f,.13f},.016f,.016f).mat(PIRINC).cyl({-.15f,.42f,.1f},.035f,.012f).mat(MUM).cyl({-.15f,.455f,.1f},.024f,.028f).mat(PIRINC).cone({-.15f,.495f,.1f},.036f,.01f,.014f);
}
MODEL(cam_agac,96,1800){
 s.mat(KABUK).k(.02f).rough(.012f,18).capsule({0,0,0},{.03f,1.35f,.02f},.075f,.02f).rough(0);
 s.mat(KUMAS_YESIL).rough(.05f,9).k(.03f);for(int i=0;i<5;i++){float t=i/4.f;s.cone({.01f*i,.42f+i*.23f,0},.42f-.3f*t,.05f,.14f,.02f,{(i%2?5.f:-4.f),0,(i%3-1)*5.f});}
}
