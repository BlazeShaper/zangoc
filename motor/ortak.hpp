#pragma once
#include "forge.hpp"
using namespace pal;
inline V yon(float a,float r,float y){return {sinf(a)*r,y,cosf(a)*r};}
// simetrik cizmeli bacaklar
inline void bacak(Sculpt&s,Mat pant,Mat bot,float x=.085f,float kal=.052f,float bel=.43f){s.mirror().k(.03f).mat(pant).capsule({x,.2f,0},{x*.85f,bel,-.01f},kal,kal*1.35f).mat(bot).chain({{x,.03f,0},{x*1.05f,.21f,0}},{kal,kal*1.12f}).ellipsoid({x*1.05f,.03f,.045f},{kal*.75f,.035f,.09f}).k(.005f).torus({x*1.05f,.2f,0},kal*1.12f,.011f).mirror(false);}
inline void kol(Sculpt&s,Mat m,Mat el,V o,V d,V b,float r=.055f){s.k(.035f).mat(m).chain({o,d,b},{r,r*.88f,r*.78f});s.k(.01f).mat(el).sphere(b+norm(b-d)*(r*.55f),r*.78f);}
inline void yuz(Sculpt&s,V p,Mat ten,float k=1){s.push(p,V(),k).mat(ten).k(.02f).ellipsoid({0,0,0},{.066f,.083f,.072f}).ellipsoid({0,-.005f,.072f},{.013f,.024f,.017f}).ellipsoid({0,-.055f,.045f},{.035f,.028f,.03f}).cut().k(.008f).sphere({-.027f,.012f,.07f},.014f).sphere({.027f,.012f,.07f},.014f).box({0,-.043f,.078f},{.02f,.0045f,.012f},.002f).cut(false).pop();}
// etek kivrimlari
inline void etek(Sculpt&s,float y0,float y1,float r0,float r1,int n,float d=.022f){float h=(y1-y0)*.5f;s.k(.03f).cone({0,y0+h,0},r0,r1,h,.02f);s.k(.02f);for(int i=0;i<n;i++){float a=i*6.2832f/n+.2f*hash3(i,3,n);s.capsule(yon(a,r0*.97f,y0+.015f),yon(a+.12f,r1*.9f,y1-.03f),d*1.25f,d*.5f);}}
inline void zincir(Sculpt&s,std::vector<V> p,float r,Mat m){s.mat(m).k(.003f);for(size_t i=0;i+1<p.size();i++){V d=p[i+1]-p[i];int n=std::max(1,(int)(len(d)/(r*2.6f)));for(int j=0;j<n;j++){V a=p[i]+d*((j+.02f)/n),b=p[i]+d*((j+.98f)/n);V sd=norm(cross(d,(j&1)?V(1,.2f,0):V(0,.2f,1)))*(r*.55f);s.capsule(a+sd,b+sd,r*.42f,r*.42f).capsule(a-sd,b-sd,r*.42f,r*.42f).capsule(b+sd,b-sd,r*.42f,r*.42f);}}}
inline void cancik(Sculpt&s,V p,float r,Mat m=PIRINC){s.mat(m).k(.008f).cone(p,r,r*.5f,r*.75f,r*.2f).ellipsoid(p+V(0,r*.7f,0),{r*.52f,r*.4f,r*.52f}).torus(p-V(0,r*.7f,0),r*.98f,r*.16f).mat(DEMIR).sphere(p-V(0,r*.95f,0),r*.24f);}
inline void kurukafa(Sculpt&s,V p,float k,V rot=V(),Mat goz=Mat{0x120c0a}){s.push(p,rot,k).mat(KEMIK).k(.025f).ellipsoid({0,.03f,0},{.075f,.075f,.088f}).box({0,-.035f,.045f},{.042f,.032f,.036f},.016f).cut().k(.01f).sphere({-.031f,.018f,.078f},.022f).sphere({.031f,.018f,.078f},.022f).box({0,-.012f,.09f},{.008f,.013f,.014f},.003f).k(.002f);for(int i=-1;i<=1;i++)s.box({i*.017f,-.05f,.084f},{.0028f,.015f,.014f},.001f);s.cut(false).mat(goz).k(.003f).sphere({-.031f,.018f,.062f},.013f).sphere({.031f,.018f,.062f},.013f).pop();}
