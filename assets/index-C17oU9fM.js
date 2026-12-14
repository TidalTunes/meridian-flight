import{v as j,f as jn,l as $o,a as Go,r as Ue,b as d0,s as ve,c as ha,d as Ln,T as Z,P as e0,t as s0,e as P1,h as La,g as Fn,i as Un,j as Vn,k as _n,o as Vs,m as o1,n as Nn,p as ot,q as be,u as M1,w as In,x as a1,y as Bn,z as On,A as Ze,B as Hn,C as Wn,D as _s,E as pa,F as P0,G as $n,H as dt,I as ut,J as ce,K as je,L as Ot,M as ma,N as va,O as xa,Q as ba,R as Ns,S as Is,U as ga,V as Ao,W as os,X as Gn,Y as s1,Z as n1,_ as r1,$ as i1,a0 as ya,a1 as Kn,a2 as Fa,a3 as Qn,a4 as Yn,a5 as Bs,a6 as Xn,a7 as Zn,a8 as Jn,a9 as er,aa as Os,ab as tr,ac as or}from"./formation-DXyWN35U.js";import{cg as M0,M as F0,cj as n0,ai as So,o as te,V as Jt,K as k0,ci as D0,J as Ua,h as Ve,co as go,cm as yo,C as de,az as Xt,k as U0,cq as ar,cx as sr,cn as Re,D as Et,bH as _e,i as C0,cy as nr,cz as rr,c5 as Va,ch as _a,ct as ir,cA as Hs,x as q1,aU as j1,c6 as lr,y as cr,L as L1,z as Na,av as fr,f as W0,a as ne,am as wo,O as Xo,aM as Ia,cl as F1,cB as Ba,H as zo,cf as Ct,cr as U1,F as V1,cp as Ws,cC as dr,d as $s,P as Gs,ah as as,cD as ur,bI as hr,U as _1,ck as N1,X as Oa,g as Ks,aD as Qs,u as Ys,B as pr,cE as mr,cF as Ha,q as vr,cu as xr,cG as br}from"./three-core-DpeiDA9m.js";import{W as Wa,a as gr}from"./three-renderer-CcyL4XBE.js";import"./spatial-index-CTHWbizF.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const f of s)if(f.type==="childList")for(const u of f.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function t(s){const f={};return s.integrity&&(f.integrity=s.integrity),s.referrerPolicy&&(f.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?f.credentials="include":s.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function a(s){if(s.ep)return;s.ep=!0;const f=t(s);fetch(s.href,f)}})();const wa=[-15600,699500,12,Math.PI/2,0,0,0,.19,.894,.183,.78,.75,-.265,0],vo=(o,e)=>-(o*o+e*e)/(2*Ue);function yr(){const o=jn(wa[0],wa[1],0),{up:e,right:t}=$o(o,Go()),a=new M0().setFromRotationMatrix(new F0().lookAt(j(),t,e)),s=a.clone().invert();return{origin:o,rotation:a,inverse:s,yard:null}}const Qe=new M0().setFromAxisAngle(j(1,0,0),-.285),wr=j(0,30200,47200),ke=(o,e,t)=>j(o,e,t).applyQuaternion(Qe).add(wr),re=j(0,1120,3500),$a=-5120,Xs=[["BREAKWATER",1280,1780],["WEST RELAY",-3190,-650],["CROWN ARRAY",290,-2690]],Zs=[[-2100,2020],[-4440,1540],[-3400,560],[2430,940],[170,-1450],[1400,-2340],[-2870,-2240],[-4660,-1850],[730,1140],[-790,240]],Mr={carrier:["Resolute","Tianhe"],frigate:["Kestrel","Haiyan"],interceptor:["Rook","Jade"],heavy:["Goshawk","Manta"],special:["Shepherd","Lantern"],jet:["Shrike","Petrel"],battery:["Sentry","Sentry"],node:["Relay","Relay"]},kr={carrier:[2750,16500,23],frigate:[670,1620,38],special:[108,720,72],interceptor:[9,52,263],heavy:[12,86,221],jet:[11,48,234],battery:[24,116,0],node:[101,680,0],player:[9,100,310]};function Ga(o,e){const t=[];if(o==="battery")return[j(0,5,0)];for(const a of[-1,1])if(o==="frigate")(e?[308,335,335,319,282,214]:[112,131,155,201,202,184]).forEach((f,u)=>t.push(j(a*f,e?10:4,(u-2.5)*(e?99:140))));else if(o==="carrier")for(let s=0;s<8;s++)t.push(j(a*(e?676:575),e?64:45,s*390-1320));return t}const Ma=-2390,l1=-1810,{smoothstep:to}=n0,{sin:Pt,cos:ss,abs:oo,hypot:Sr,max:To,min:c1}=Math;function po(o,e,t=-1e3){if(oo(o)>11100||oo(e)>11600)return t;const a=281*Pt(o*.00137+e*5e-4)+117*ss(e*.00313-o*.00349)+47*Pt(o*.0108+e*.006)+18*Pt(e*.0251+o*.022),s=o+.47*a,f=e+a,u=c1(-f-3120,8660-oo(s+840)),m=c1(s-2020,4640-f,8960-s),l=c1(-s-6010,1770-f,9820+s),r=1-Sr((s+1150)/3090,(f+1830)/3210),i=To(u,m,l,r*1710),n=Pt(.00231*s+f*81e-5)+.62*Pt(f*.00369+s*.0016)+.25*Pt(.0098*s-.006*f)+.13*Pt(.021*s+.025*f),c=to(-f,4550,8740)*to(9580-oo(o),0,3400),p=to(s,2760,5850)*to(6700-f,0,4800),h=To(0,164+123*n+278*ss(s*74e-5+f*67e-5)),b=to(i,-145,1470),d=c1(6.1,i*.107)+b*To(0,.51+.83*n+c*(240+h)+p*(169+.72*h));return To(t,d-1400*to(To(oo(o),oo(e)),9250,11e3))}const zr=`
uniform float harborActive;
vec2 bayPoint(vec2 xy){return vec2(699500.-xy.y,-15600.-xy.x);}
float estuary(vec2 p,float base){
  float x=p.x,z=p.y;
  if(abs(x)>11100.||abs(z)>11600.)return base;
  float wave=281.*sin(x*.00137+z*.0005)+117.*cos(z*.00313-x*.00349)+47.*sin(x*.0108+z*.006)+18.*sin(z*.0251+x*.022);
  float dx=x+.47*wave,dz=z+wave;
  float head=min(-dz-3120.,8660.-abs(dx+840.));
  float arm=min(min(dx-2020.,4640.-dz),8960.-dx);
  float west=min(min(-dx-6010.,1770.-dz),9820.+dx);
  float island=1.-length((vec2(dx,dz)+vec2(1150.,1830.))/vec2(3090.,3210.));
  float land=max(max(head,arm),max(west,island*1710.));
  float rolling=sin(.00231*dx+dz*.00081)+.62*sin(dz*.00369+dx*.0016)+.25*sin(.0098*dx-.006*dz)+.13*sin(.021*dx+.025*dz);
  float ridge=smoothstep(4550.,8740.,-dz)*smoothstep(0.,3400.,9580.-abs(x));
  float side=smoothstep(2760.,5850.,dx)*smoothstep(0.,4800.,6700.-dz);
  float peak=max(0.,164.+123.*rolling+278.*cos(dx*.00074+dz*.00067));
  float grade=smoothstep(-145.,1470.,land);
  float h=min(6.1,land*.107)+grade*max(0.,.51+.83*rolling+ridge*(240.+peak)+side*(169.+.72*peak));
  return max(base,h-1400.*smoothstep(9250.,11000.,max(abs(x),abs(z))));
}
`,v0=8,Ar=[[-180,-2520,3640,1920,.037,1],[-3080,-1780,1730,3130,.048,.56],[-1210,-475,1530,1710,-.08,.72],[648,-430,1840,1660,.038,.91],[2230,-1640,1e3,3540,.05,.45],[1280,1290,1510,1500,-.16,.58],[-1650,1490,1690,1730,-.139,.41],[-3230,987,1070,1710,-.021,.28],[2460,794,640,1020,.04,.22],[-4e3,-3940,2860,830,.022,.28],[-1170,-4180,2340,922,-.035,.31],[1070,-4020,1900,810,.03,.34],[-6030,-1730,720,2860,.029,.14],[-5320,2270,2020,780,.03,.21]],ns=[-270,-2310],Tr=[$a,-170,1650,3870,0],Rr=Math.PI,{sin:qt,cos:jt}=Math;function Cr(){const o=d0(387237),e=new Map,t=new Map,a=(d,v)=>Math.floor(d/100)+Math.floor(v/100)*1e3;function s(d,v,g,y,w,M,A){const T=Math.cos(A),k=Math.sin(A),x=g/2,z=w/2,S=(Math.abs(g*T)+Math.abs(w*k))/2+9,R=(Math.abs(w*T)+Math.abs(g*k))/2+9,D={x:d,z:v,halfX:x,halfZ:z,c:T,s:k,top:M+y/2,base:M-y/2};for(let E=Math.floor((d-S)/100);E<=Math.floor((d+S)/100);E++)for(let P=Math.floor((v-R)/100);P<=Math.floor((v+R)/100);P++){const _=E+1e3*P;t.has(_)||t.set(_,[]),t.get(_).push(D)}}function f(d,v,g,y=0){if(v>850||Math.abs(d)>9550||Math.abs(g)>9300)return!1;const w=t.get(a(d,g));if(!w)return!1;for(const M of w){if(v>M.top+y||v<M.base-y)continue;const A=d-M.x,T=g-M.z;if(Math.abs(A*M.c-T*M.s)<M.halfX+y&&Math.abs(A*M.s+T*M.c)<M.halfZ+y)return!0}return!1}let u=0;function m(d,v,g,y,w,M,A,T,k=1,x=0,z=!1){const S=Math.floor(d/1320)+Math.floor(v/1320)*100;e.has(S)||e.set(S,[[],[],[]]);const R=vo(d,v)+y*.5+M;e.get(S)[x].push([d,R,v,g,y,w,A,T,k,o()]),z&&s(d,v,g,y,w,R,A)}const l=[[-590,-2130,78,526],[-255,-2620,91,684],[-78,-2490,75,463],[-1080,-2580,68,393],[414,-804,67,375],[-1150,-293,64,319],[-3394,-1450,56,267],[925,902,64,238]],r=[...l.map(([d,v,g])=>[d,v,g*1.33]),...Xs.map(([,d,v])=>[d,v,145]),...Zs.map(([d,v])=>[d,v,40])],i=(d,v,g,y)=>r.some(([w,M,A])=>Math.abs(w-d)<A+g/2&&Math.abs(M-v)<A+y/2);for(const[d,v,g,y,w,M]of Ar){const A=Math.cos(w),T=Math.sin(w),k=(D,E,P,_,B,L,I,O=1,C=0,F=!1)=>m(d+A*D+T*E,v-T*D+A*E,P,_,B,L,w,I,O,C,F),x=Math.round(g/155),z=Math.round(y/144),S=g/x,R=y/z;for(let D=0;D<x;D++)for(let E=0;E<z;E++){const P=-g/2+(D+.5)*S,_=-y/2+(E+.5)*R,B=d+P*A+_*T,L=v-P*T+_*A;if(Math.hypot(P/g,_/y)>.575+.049*Math.sin(B*.0047+L*.0031)&&!i(B,L,S,R))continue;k(P,_,S+.13,29,R+.13,v0-29,4,o(.8,1.15));const O=D%5===0||D===x-1||E%7===0||E===z-1,C=S-(O?34:19),F=R-(O?34:19),q=M<.3&&E%4===1,V=o()<.065||Math.hypot(B+14,L+1540)<289;if(k(P,_,C,1.2,F,v0,V?7:9,o(.82,1.26)),O){k(P+S/2-4,_,1.7,.16,R*.996,v0+.14,7,.85,1);for(let W=0;W<4;W++)k(P+S/2-9,_+W*30-45,1.9,1.4,4.5,v0+.2,5,o(.44,2.2),2),k(P+S/2-4,_+W*30-44,4,7,4,v0+.3,7,o(.82,1.29),2)}const N=Math.exp(-(((B-ns[0])/713)**2+((L-ns[1])/590)**2)),$=.49*M+.55*N+.21*Math.cos(B*.0037)*Math.sin(L*.0031),Q=o(.8,1.6)*Math.max(.14,$),Y=Q>.63||q?2:3,U=Q>.44?2:3;!V&&Q>.51&&!i(B,L,C,F)&&k(P,_,C*.96,10,F*.97,v0,0,o(.7,.92),0,!0);for(let W=0;W<Y;W++)for(let J=0;J<U;J++){const o0=P+((W+.5)/Y-.5)*C,t0=_+((J+.5)/U-.5)*F,q0=d+o0*A+t0*T,H=v-o0*T+t0*A,K=C/Y*o(.55,.89),G=F/U*o(.56,.94);if(i(q0,H,K,G))continue;if(V||o()<.089){for(let ae=0;ae<4;ae++){const ue=o(5,13);k(o0+o(-12,12),t0+o(-11,11),ue,ue*o(.64,1.44),ue,v0+1,7,o(.73,1.31),1)}continue}const X=q?o(7,19):Math.min(489,9+Q*(24+145*Math.pow(o(),3))+N*132*o()),a0=q?2:X>110?o()<.5?1:3:Math.floor(o(0,4)),p0=o(.54,1.35),N0=X>105;if(k(o0,t0,K,X,G,v0+.44,a0,p0,0,!0),u++,N0){const ae=X*o(.054,.26);k(o0,t0,K*.84,ae,G*.8,v0+X,a0,p0*.89,0,!0),k(o0,t0,K*.86,1.57,G*.815,v0+X+ae,5,1.7,1),k(o0,t0,K*.39,12,G*.57,v0+X+ae,5,.8,1),o()<.46&&k(o0,t0,1.6,42,1.6,v0+X+ae,5,1.15,1),k(o0,t0,K*1.02,1.52,G*.9,v0+X-.91,6,.42,1),k(o0+K*.48,t0,K*.14,X*.982,G*.41,v0,5,1.8,1)}else k(o0-K*.135,t0+G*.187,K*.4,o(1.1,4.1),G*.37,v0+X,5,o(.91,1.64),1),k(o0+K*.29,t0,K*.17,1.9,G*.52,v0+X,5,.9,2)}}for(const D of[-1,1]){for(let E=2;E<x-2;E++)k(-g/2+(E+.5)*S,D*(y/2-2.6),S,27,6,v0-26,9,.84);for(let E=2;E<z-2;E++)k(D*(g/2-2.7),-y/2+(E+.5)*R,6,28,R,v0-27,9,.84)}}for(let d=0;d<10;d++){const v=-3030+68*d,g=2055+32*Math.cos(d);m(v,g,64,28,466,-20,0,9,.86);for(let y=0;y<26;y++)m(v+o(-23,23),g+o(-170,98),5,o(4,13),17,9,0,y%2?8:2,o(.51,1.21),1);for(const y of[-1,1])m(v+13*y,g+152,5,71,8,7,0,8,.85,0,!0);m(v,g+211,11,8,175,66,0,8,1,0,!0),m(v,g+151,39,12,38,48,0,5,1.3,1)}const[n,c,p,h]=Tr;for(let d=0;d<32;d++){const v=c+h*((d+.5)/32-.5);for(let g=0;g<4;g++)m(n+p*((g+.5)/4-.5),v,p/4+.19,30,h/32+.16,v0-30,0,10,.81);for(const g of[-1,1]){m(n+g*272,v,59,.17,h/32,v0,0,4,.71),d%4===0&&m(n+g*160,v,264,.23,37,v0,0,4,.72),m(n+g*48,v,2,.27,h/32,v0,0,4,.75,1),m(n+g*272,v,.4,.04,h/32,v0+.235,0,8,1.35,1),d%4===0&&m(n+g*162,v,220,.04,.55,v0+.241,0,8,1.31,1);for(let y=0;y<6;y++)m(n+g*52,v+y*20-51,.52,.55,.53,v0+.22,0,6,d===30?4:1.8,1);if(d>1&&d%2===0&&d<29){m(n+551*g,v,303,29,137,v0,0,3,.99,0,!0),m(n+524*g,v,234,43,83,v0,0,5,1.42,1);for(let y=-1;y<=1;y++){m(n+399*g,v+y*43,6.6,22,38,v0,0,5,.21,1),m(n+395*g,v+y*43,15,1.6,42,v0+22,0,9,1.26,1),m(n+387*g,v+y*43,1,.92,19,v0+21,0,6,.66,1);for(const w of[-1,1])m(n+355*g,v+y*43+w*14,79,.091,.39,v0,0,9,1.61,1)}}}m(n,v,94,.31,h/32+.11,v0,0,11,1)}m(n+380,502,28,94,25,v0,0,5,1.06,0,!0),m(n+380,502,43,16,39,102,0,1,.92,0,!0);const b=[[-5150,1850,-5150,2060],[-4490,-1340,-3810,-1340],[-2470,-1380,-1370,-1380],[-1760,-1770,-1760,-860],[-395,-480,-60,-480],[470,-1780,470,-980],[1180,-51,1180,780],[1322,-2130,1930,-2130],[-1600,119,-1600,820],[-3020,-468,-3020,401],[-3230,1510,-1800,1510],[-1230,1010,830,1010],[1130,-2970,1130,-3880],[-1730,-3170,-1730,-3880],[-830,-4060,-830,-8310],[1540,-4130,1540,-7800],[1970,-1290,2460,581]];for(const[d,v,g,y]of b){const w=Math.hypot(g-d,y-v),M=Math.atan2(g-d,y-v),A=Math.ceil(w/94);for(let T=0;T<A;T++){const k=(T+.5)/A,x=d+(g-d)*k,z=v+(y-v)*k,S=10.5+Math.sin(k*Rr)**2*Math.min(45,w*.055);m(x,z,37,8,w/A+3,S-6,M,4,.89,0,!0),m(x,z,9,S+15,13,-18,M,9,.85);for(const R of[-1,1]){const D=x+R*18*Math.cos(M),E=z-R*18*Math.sin(M);m(D,E,1.4,3,w/A+3,S+1,M,9,1.2,1),m(D,E,1.1,6,1.1,S+1,M,5,1,1),m(D,E,1.8,1.4,3,S+7,M,6,.63,1)}}}for(const[d,v,g]of r){m(d,v,2*g,34,2*g,-24,0,9,.81),m(d,v,1.81*g,1.2,1.81*g,10,0,4,.9);for(const y of[-1,1])m(d+g*y*.89,v,2,1.7,1.4*g,10,0,6,.68,1),m(d,v+g*y*.89,1.4*g,1.7,2,10,0,6,.68,1)}for(let d=0;d<64;d++)for(let v=0;v<76;v++){const g=(v-47)*191+46*qt(d*.5),y=(d-45)*184+53*jt(v*.61);if(g<2880&&g>-6400&&y>-4750&&y<3e3)continue;const w=po(g,y),M=Math.hypot(po(g+96,y)-w,po(g,y+96)-w),A=.55+.19*qt(g*.004+y*.0014)+.21*jt(.0026*y-8e-4*g);if(w<4.6||w>315||M>36||o()>A)continue;const T=.44*qt(y*.00132)+.52*jt(g*.00171),k=2+Math.floor(o(0,4));for(let x=0;x<k;x++){const z=g+o(-64,64),S=y+o(-66,66),R=po(z,S);if(R<4)continue;const D=o(17,36),E=o(19,46),P=o(12,38)+A**3*67;m(z,S,D,P+13,E,R-12,T,x%4,o(.68,1.31),0,!0),m(z,S,D*.38,3,E*.51,R+P+1,T,5,1.1,1),u++}}for(const[d,[v,g,y,w]]of l.entries()){let T=function(k,x,z,S,R,D,E=1,P=0,_=!1){m(v+k*y*jt(M),g-k*y*qt(M),y*x,R,y*z,S,M,D,E,P,_)};const M=o(-.5,.5),A=w/10;if(m(v,g,y*1.84,32,y*2,10,M,3,1,0,!0),u++,d%3===0){for(const k of[-1,1]){const x=w*(k>0?.87:1);T(.53*k,.62,1.03,30,x,3,.94,0,!0),T(.83*k,.084,1.08,30,x+11,9,1.25);for(let z=1;z<=7;z++)T(.53*k,.661,1.05,27+x*z/7,3.8,5,1.52);T(.53*k,.41,.64,30+x,12,5),T(.83*k,.046,.09,41+x,2,6,2)}for(const k of[.29,.76])T(0,.5,.7,30+w*k,19,1,1.29,0,!0),T(0,.54,.74,47+w*k,4.2,9,1.3);continue}if(d%3===2){for(let k=0;k<4;k++){const x=w*(1-k*.135),z=(k-1.5)*.417;T(z,.425,1.36-k*.081,30,x,1,.77+k*.07,0,!0),T(z,.47,1.41-k*.081,30+x,3.5,9,1.1),T(z-.19,.046,1.39-k*.081,29,x+13,5,1.54),T(z,.28,.68,33+x,6,5)}continue}for(let k=0;k<10;k++){const x=k/10,z=1.49-.41*x-.51*x*x,S=30+A*k,R=M+x*(w>500?.53:.19);m(v,g,y*z,A+2,y*z*.94,S,R,1,.78,0,!0),m(v,g,y*(z+.03),2.5,y*(z+.03)*.94,S+A-3,R,5,1.3,0);for(const D of[-1,1]){const E=v+D*.454*y*z*jt(R),P=g-D*.454*y*z*qt(R);m(E,P,7,A+3,y*z*.98,S,R,9,1.54,0),m(E,P,9,1.8,y*z,S+A-1,R,6,.38,1)}}m(v,g,y*.46,44,y*.51,29+w,M,5,.81,0,!0),m(v,g,4,w*.12,4,65+w,M,9,.94,0,!0),m(v,g,5.1,5.2,5.1,65+w*1.12,M,6,3.2,0)}for(let d=0;d<32;d++){const v=-3850+d*189;if(d%8<3)continue;const g=v<-2350?1930:v<-860?2350:v<500?550:2110,y=o(108,302);m(v,g,31,29,y,-22,.02,9,.97),m(v,g+y*.31,18,9,y*.21,7,.02,2,1.14,1)}for(let d=0;d<142;d++){const v=o(-7660,6810),g=o(500,6200);if(po(v,g)>-4||g<2500&&v<2370)continue;const y=o(24,99),w=o(-2.6,1.8);m(v,g,y*.24,6,y,-2,w,5,.52),m(v,g,y*.21,1.47,y*.92,3.8,w,9,1.4),m(v+y*.23*qt(w),g+y*.23*jt(w),y*.189,8,y*.34,5,w,3,1.36),m(v+y*.23*qt(w),g+y*.23*jt(w),1.2,11,1.2,12,w,5,1,1)}return{zones:e,buildings:u,obstructed:f}}function Dr(o,e){const t=Go(),a=j();e.wrapS=e.wrapT=So;const s=ve.clone(),f={climate:{value:new Jt(1,1,0,0)},terrainBase:{value:a},planetUp:{value:t.up},mapEast:{value:t.right},mapNorth:{value:t.ahead},cartesian:{value:new te},terrainTime:{value:0},altitude:{value:0},noise:{value:o},solar:{value:ve},weather:{value:e},heating:{value:0},engagement:{value:0},harborActive:{value:0},exposure:{value:0}};function u(m,l,r){$o(m.position,t),a.copy(l),f.cartesian.value.set(t.x,t.y),f.altitude.value=t.height,f.terrainTime.value=r,f.heating.value=m.heat,f.engagement.value=+!!m.battle,f.harborActive.value=+!!(m.battle&&m.defense),f.exposure.value=m.ev+(f.harborActive.value?.51*(1-n0.smoothstep(t.height,3200,15600)):0),m.light?ve.copy(m.light):ve.copy(s),f.climate.value.fromArray(m.climate)}return{params:f,frame:t,update:u}}const I1=`
vec3 groundLight(float sourceHeight) {
  float twilight=smoothstep(-.232,.023,sourceHeight);
  return mix(vec3(.113,.139,.197),vec3(1.),twilight);
}
vec3 nightAir(float sourceHeight) {
  return vec3(.008,.013,.028)*(1.-smoothstep(-.205,.013,sourceHeight));
}
`,at=`
${I1}
const float R=${Ue.toFixed(5)};
uniform vec4 climate;
uniform vec3 terrainBase,planetUp,mapEast,mapNorth,solar;
uniform vec2 cartesian;
uniform float terrainTime,altitude,heating,engagement;
uniform sampler2D weather,noise;
float sq(float a){return a*a;}
float elevation(vec3 p){
  float h=R+altitude;
  return (2.*h*dot(p,planetUp)+dot(p,p))/(length(p+planetUp*h)+h)+altitude;
}
float shellDistance(vec3 p,vec3 d,float h){
  float q=dot(p,d);
  float det=q*q+(R+h)*(R+h)-dot(p,p);
  if(det<0.)return -1.;
  return -q+sqrt(det);
}
// At quadrature the visible limb is scattered daylight. The long
// forward-scattering path through twilight takes over toward the sun.
float sideLight(float elevationCos,float toward){
  return smoothstep(.153,.619,elevationCos)*(1.-smoothstep(.23,.822,toward));
}
// Exponential Rayleigh and aerosol scale heights. For long slanted rays
// integrate the curved optical path around its nearest point to the sphere.
vec3 aerial(vec3 color, vec3 start,vec3 d,float distanceM){
  float h0=elevation(start);
  vec3 C=planetUp*(R+altitude)+start;
  float nearT=clamp(-dot(C,d),0.,distanceM);
  float tangent=elevation(start+d*nearT);
  if(tangent>54000.)return color;
  float align=max(0.,dot(d,solar));
  float day=dot(normalize(C+nearT*d),solar);
  float light=smoothstep(-.18,.29,day);
  float hot=pow(align,16.);
  float dusk=exp(-abs(day)*6.8);
  float beam=smoothstep(-.12,.047,day);
  vec3 high=mix(vec3(.041,.088,.166),vec3(.365,.669,1.34),light);
  vec3 lightRay=vec3(.94,.773,.577)*(.16+.84*beam);
  
  float orbit=smoothstep(5600.,34000.,h0);
  float thickness=0.,mist=0.;
  float a=max(0.,nearT-212000.);
  float b=min(distanceM,nearT+212000.);
  // Quadratic distribution concentrates samples in the dense first km.
  for(int i=0;i<6;i++){
    float t=float(i)/6.,u=t+1./6.;
    float z=.5*(t+u);
    float L=nearT-a, W=b-nearT;
    float l=max(0.,elevation(start+d*(nearT-z*z*L)));
    float w=max(0.,elevation(start+d*(nearT+z*z*W)));
    float dt=u*u-t*t;
    thickness+=(exp(-l*.000208)*L+exp(-w*.000208)*W)*dt;
    mist+=(exp(-l*.000676)*L+exp(-w*.000676)*W)*dt;
  }
  
  // Attenuate the tenuous outer layers as the line of sight grazes space.
  float thin=exp(-max(0.,tangent)*.000499*orbit)*mix(climate.x,1.,orbit);
  vec3 depth=vec3(.0000092,.0000218,.000046)*thickness*thin;
  float haze=.000037*mist*thin;
  vec3 trans=exp(-depth-vec3(haze));
  float forward=pow(max(.009,1.7056-1.694*align),-1.15);
  
  vec3 scattered=high*(.66+.48*align*align);
  float terrestrial=(1.-orbit)*smoothstep(.08,.52,day);
  scattered=mix(scattered,vec3(.355,1.19,3.15)*(.8+.39*align*align),terrestrial);
  scattered+=vec3(.46,.251,.085)*hot*dusk;
  vec3 aerosol=lightRay*(.525+.038*forward);
  vec3 scatter=mix(scattered,aerosol,vec3(haze)/(depth+vec3(haze+.00001)));
  float limb=exp(-max(0.,tangent)*.000102)*smoothstep(7600.,70000.,h0);
  scatter+=limb*(vec3(.029,.186,.53)*(.58+hot)+vec3(1.19,.686,.318)*hot*dusk);
  
  float tint=smoothstep(-.34,.19,day);
  scatter*=mix(vec3(.34,.57,.89),vec3(.92,.966,1.),tint);
  scatter+=vec3(.061,.12,.215)*terrestrial;
  // Dust and air receive no direct light through solid rock. The lit
  // shell outlives the last direct ray by the angle to the local horizon.
  float twilight=smoothstep(-.096,.101,day);
  float night=mix(.0002,1.,twilight);
  float visible=1.-smoothstep(27000.,54000.,tangent);
  bool skyRay=distanceM>1390000.;
  vec3 earthshine=mix(groundLight(day),mix(vec3(.0007,.002,.004),vec3(1.),smoothstep(-.242,.026,day)),orbit);
  if(!skyRay)color*=earthshine;
  // Slant sunlight scatters off haze on long paths. Shorter rays in a
  // valley see mostly neutral blue skylight with a distinct terrain shadow.
  float localAir=(1.-orbit)*(1.-smoothstep(12800.,39000.,distanceM));
  scatter=mix(scatter,vec3(.385,.534,.772)*(.88+.18*align),localAir*.84);
  // The belt of reddened light opposite a setting sun sits above the
  // shadow of the planet. Derive its angle at the eye, rather than at
  // the far end of a ray that might be on the night side already.
  vec3 observer=normalize(C);
  float mu=dot(observer,solar);
  float sunset=(1.-smoothstep(.044,.172,mu))*smoothstep(-.15,.006,mu)*(1.-orbit)*smoothstep(.16,.65,climate.x);
  if(sunset>.001){
    float dip=sqrt(max(0.,2.*h0/R));
    float inclination=dot(observer,d)+dip;
    float glow=smoothstep(.012,.102,inclination)*(1.-smoothstep(.092,.313,inclination));
    float remote=1.-localAir;
    vec3 horizon=mix(vec3(.261,.305,.528),vec3(1.57,.635,.262),glow);
    vec3 sky=mix(horizon,vec3(.243,.475,.918),smoothstep(.122,.582,inclination));
    float upper=smoothstep(.014,.108,inclination);
    vec3 veil=mix(vec3(.174,.201,.351),sky,remote);
    veil+=vec3(.546,.176,.053)*hot;
    // Along the setting star's azimuth, ground haze lights up before
    // the sun clears the ridge. Keep shaded, short paths cool.
    float sunward=engagement*pow(align,5.)*smoothstep(1100.,11000.,distanceM);
    veil+=sunward*(vec3(1.53,.328,.031)*glow+vec3(.237,.042,.008));
    veil*=mix(vec3(1.),vec3(1.,.877,.635),sunward);
    scatter=mix(scatter,veil,sunset);
    night=mix(night,max(night,.318+.68*upper),sunset);
  }
  float elevated=smoothstep(1240.,3370.,h0)*(1.-orbit);
  float blueSky=smoothstep(.193,.642,mu)*elevated;
  scatter*=mix(vec3(1.),vec3(.768,1.187,1.392),blueSky);
  if(elevated>.0 && distanceM<100000.){
    // High dry air above the valleys. Shadowed snow is illuminated from
    // the sky, while the basin haze comes mostly from the layer below it.
    float dryAir=smoothstep(310.,1680.,tangent)*(1.-smoothstep(32000.,88000.,distanceM));
    float clear=1.-smoothstep(1.14,2.54,climate.x);
    scatter*=mix(vec3(1.),vec3(.51,.318,.276),elevated*dryAir*(.31+.69*clear));
  }
  // At shallow sun angles the low aerosol layer sends warmer light
  // across the cirque. Keep it out of the clean upper atmosphere.
  float morning=smoothstep(.093,.23,mu)*(1.-smoothstep(.34,.588,mu))
    *(1.-orbit)*smoothstep(72.,508.,h0)*(1.-smoothstep(2390.,4270.,h0));
  float hazePath=smoothstep(4620.,17260.,distanceM);
  float warmAir=morning*hazePath;
  scatter=mix(scatter,scatter*vec3(.877,1.34,.923)+vec3(.022,.064,.026),warmAir);
  // From above the convective layer the clear sky has a short blue
  // path to space. Rays toward the ocean return through the denser
  // marine haze. Forward scatter whitens the horizon between the two.
  float highFlight=smoothstep(4030.,9100.,h0)*(1.-smoothstep(15200.,25900.,h0));
  if(highFlight>.001){
    float limb=dot(observer,d)+sqrt(max(0.,1.-sq(R/length(C))));
    float overSea=1.-smoothstep(-.167,.018,limb);
    vec3 zenith=vec3(.24,.492,.692)*(.63+.37*align*align);
    vec3 pale=vec3(.563,.628,.624)+vec3(.48,.397,.302)*hot;
    float horizon=exp(-abs(limb-.003)*13.);
    vec3 gradient=mix(zenith,vec3(.104,.153,.186),overSea);
    vec3 tint=mix(gradient,pale,horizon)+.274*hot;
    float sunsetHaze=engagement*pow(align,3.)*(1.-smoothstep(.085,.278,mu));
    tint+=vec3(.94,.322,.039)*sunsetHaze*(horizon+.155);
    tint*=mix(vec3(1.),vec3(1.,.906,.685),sunsetHaze);
    scatter=mix(scatter,tint,highFlight);
  }
  vec3 lightInAir=(scatter*night+nightAir(day)*(1.-orbit))*(1.-trans);
  vec3 col=color*trans+lightInAir;
  if(orbit>.001){
    float impact=length(cross(C,d))-R;
    if(dot(C,d)>0.)impact=h0;
    float solarDisk=length(d-solar);
    float depression=asin(clamp(dot(normalize(C),solar),-1.,1.))+acos(min(1.,R/length(C)));
    float at=dot(normalize(C-d*dot(C,d)),solar);
    float beamFade=smoothstep(-.123,.019,depression);
    float litArc=smoothstep(-.246,.058,at);
    float dayEdge=smoothstep(.017,.287,day);
    float backlight=exp(-solarDisk*11.);
    float hKm=impact*.001;
    // Grazing paths see the high Rayleigh layer above a much narrower,
    // redder refracted band. Attenuate the latter behind the terminator.
    float halo=exp(-abs(hKm-1.34)*.491);
    float depthBlue=exp(-max(0.,hKm-3.75)*.788)*smoothstep(1.06,3.71,hKm);
    float violet=exp(-max(0.,hKm-4.8)*.467)*smoothstep(2.9,5.93,hKm);
    vec3 nitrogen=vec3(.008,.427,1.629)*depthBlue+vec3(.001,.066,.292)*violet;
    vec3 ember=vec3(3.43,1.013,.041)*exp(-abs(hKm-1.57)*1.83);
    vec3 back=vec3(1.31,1.036,.63)*halo*backlight*backlight*beamFade*(6.6+13.1*exp(-solarDisk*45.));
    back*=mix(1.,exp(-abs(hKm-1.32)*2.),smoothstep(.001,.024,depression));
    // Absorption reddens the grazing beam before the photosphere
    // emerges. The aureole contracts as the direct beam takes over.
    float dawn=1.-smoothstep(-.05,.008,depression);
    vec3 core=vec3(.263,.669,1.)*exp(-abs(hKm-2.36)*1.41);
    vec3 band=(nitrogen*(1.91+backlight*2.66)+ember*(.14+5.45*backlight)*(.07+.93*dawn)+back+core*(.59+1.45*dawn))*litArc;
    // Off the solar axis, twilight has two distinct paths. Aerosol
    // forward scatter is extinguished very rapidly in the lowest layer.
    // The high blue veil receives sunlight beyond the surface horizon.
    float duskArc=smoothstep(.28,.424,solarDisk)*(1.-smoothstep(-.027,.014,depression))*smoothstep(-.082,-.054,depression);
    if(duskArc>.001){
      float vertical=max(0.,hKm-4.42);
      float dense=smoothstep(1.86,4.56,hKm);
      float longPath=exp(-vertical*.461);
      vec3 veil=vec3(.286,.944,2.27)*dense*longPath;
      veil+=vec3(.033,.147,.224)*exp(-vertical*.269)*dense;
      vec3 lightLeak=vec3(.36,.253,.205)*exp(-abs(hKm-2.13)*2.32);
      vec3 edge=vec3(.811,.026,.002)*exp(-abs(hKm-1.13)*3.41);
      float red=smoothstep(-.234,-.101,at);
      band=mix(band,veil*litArc*1.83+(lightLeak+edge)*red,duskArc);
    }
    vec3 daylight=vec3(.09,.215,.42)*(1.-trans)*(.781+.219*hot);
    float limb=1.-smoothstep(1.5,13.,hKm);
    // The surface falls into shadow first. A grazing column above it
    // still receives direct light. Resolve the last pass through the
    // aerosols below the blue Rayleigh peak.
    float grazingSun=smoothstep(-.168,-.071,depression)*(1.-smoothstep(-.036,.006,depression));
    float tangential=exp(-max(.0,hKm-1.31)*1.87);
    vec3 lowSun=vec3(4.91,1.22,.018)*tangential*exp(-abs(hKm-1.28)*.45);
    float diffuseArc=exp(-max(.0,hKm-4.68)*.653)*smoothstep(1.67,4.21,hKm);
    vec3 airBlue=vec3(.003,.394,2.12)*diffuseArc+vec3(.135,.86,1.11)*exp(-abs(hKm-2.61)*2.49);
    float flareStrength=exp(-solarDisk*5.91);
    vec3 lastLight=litArc*(lowSun*(.13+4.6*flareStrength)+airBlue*(.471+5.71*flareStrength));
    band=mix(band,lastLight,grazingSun*.71*smoothstep(.857,.96,align));
    // Short blue wavelengths are preferentially lost through a long
    // tangent column. The high veil remains illuminated after sunset.
    float below=smoothstep(.041,.126,-depression)*smoothstep(.95,1.,align);
    float aerosols=1.-smoothstep(1.95,4.05,hKm);
    band*=mix(vec3(1.),vec3(.153,.009,.0006),below*aerosols);
    band+=vec3(.772,.099,.001)*below*exp(-abs(hKm-1.748)*1.48);
    float amberEdge=below*(1.-smoothstep(1.37,3.26,hKm));
    band*=mix(vec3(1.),vec3(1.06,.54,.036),amberEdge);
    // Multiple scattering lifts the dark side of the column. The dense
    // path below the ozone layer cuts off most of the short wavelengths.
    float airMass=below*(1.-smoothstep(1.58,2.88,hKm));
    band=mix(band,vec3(.94,.156,.00018)*exp(-abs(hKm-1.411)*.853),airMass*.91);
    vec3 orbital=daylight*dayEdge+band*limb+lightInAir*(.013+.16*dayEdge);
    // At low solar elevations the ocean and the cloud shelf reflect
    // into the same haze. The aureole falls off with angular separation.
    float glitter=smoothstep(.008,.24,depression)*exp(-6.61*(1.-align));
    // Amber light in the lower limb, beneath the blue upper layers.
    float forwardArc=engagement*pow(align,5.)*exp(-abs(hKm-1.04)*.52);
    orbital+=vec3(3.97,1.061,.136)*forwardArc*beamFade;
    orbital+=vec3(.318,.213,.094)*glitter*(1.-trans.g)*dayEdge;
    orbital*=mix(vec3(1.),vec3(1.16,.98,.74),glitter);
    // Airglow persists in shadow. A tangent sightline crosses the thin
    // emitting shell twice, giving a bright edge above a dimmer veil.
    float shadow=(1.-smoothstep(-.53,-.12,at))*(1.-smoothstep(-.315,-.119,depression));
    float layer=exp(-abs(hKm-12.7)*.49);
    float green=exp(-abs(hKm-6.21)*1.36);
    float upper=exp(-abs(hKm-14.85)*.218);
    vec3 nightBand=vec3(.0154,.0026,.00023)*layer+vec3(.0019,.00057,.00012)*upper;
    nightBand+=vec3(.031,.018,.0019)*green;
    orbital+=nightBand*shadow*smoothstep(1.5,4.8,hKm)*(1.-smoothstep(16.,28.,hKm));
    // Forward scattered red light in the illuminated tops of the deck.
    float penumbra=smoothstep(-.19,-.039,depression)*(1.-smoothstep(-.009,.06,depression));
    float warmth=penumbra*smoothstep(.9,1.,align);
    orbital*=mix(vec3(1.),vec3(1.22,.778,.514),warmth*(1.-smoothstep(.15,2.5,hKm)));
    orbital+=vec3(.162,.049,.014)*warmth*exp(-abs(hKm+.81)*.42);
    if(!skyRay){
      float crest=smoothstep(-.014,.019,depression);
      float sunlit=smoothstep(-.261,-.028,day);
      float moonlit=(1.-smoothstep(-.34,-.147,depression))*(1.-dayEdge);
      orbital+=vec3(.017,.0153,.0116)*moonlit;
      orbital+=vec3(.0024,.0051,.0118)*crest*exp(-abs(day+.194)*6.6);
      orbital+=vec3(.023,.051,.087)*sunlit*(1.-dayEdge)*crest;
      // The slanted view under a rising sun crosses the luminous upper
      // atmosphere even when the ocean is already through the terminator.
      float grazingColumn=exp(-abs(day+.133)*7.12)*crest;
      orbital+=grazingColumn*(vec3(.012,.028,.068)+vec3(.194,.088,.024)*pow(align,42.));
    }
    // Slant rays crossing a boundary between day and night pass through
    // sunlit haze before seeing the surface in shadow. The angular span
    // of this zone shrinks as the camera drops through the atmosphere.
    if(!skyRay){
      float slant=1.-smoothstep(.04,.369,day);
      float suspended=slant*smoothstep(-.204,-.041,day)*smoothstep(.035,.236,depression);
      vec3 diffuse=vec3(.133,.103,.088)*(.54+.46*align)*(.54+.46*glitter);
      vec3 amber=vec3(.272,.152,.04)*pow(align,22.)*exp(-abs(day+.009)*8.4);
      orbital*=1.-.46*suspended;
      orbital+=(diffuse+amber)*suspended*(1.-trans.b);
    }
    // The scale height seen in orbit must follow the radius of this
    // small world. For a ray tangent to an exponential atmosphere the
    // integrated column also falls exponentially with impact height.
    float horizonAngle=sqrt(max(0.,1.-sq((R+impact)/(R+tangent))));
    float side=sideLight(at,align)*(1.-smoothstep(.096,.409,horizonAngle));
    if(!skyRay)side*=1.-smoothstep(2860.,6820.,tangent);
    if(side>.001){
      float column=exp(-max(hKm,0.)/0.508);
      vec3 tau=vec3(.092,.68,10.51)*column+vec3(8.85,65.,93.)*column*column;
      vec3 sky=vec3(.169,.236,.451)*(1.-exp(-tau));
      sky+=vec3(.007,.009,.012)*column;
      orbital=mix(orbital,sky,side);
    }
    col=mix(col,color*trans+orbital,orbit);
  }
  return mix(color,col,visible);
}
`,Er=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec3 parcel;
uniform mat4 cityProjection;
uniform float pitch;
varying vec4 clip;
varying vec3 wp,N,building,lot,extent;
varying vec2 tex;
void main(){
 vec3 scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec3 local=(instanceMatrix*vec4(position,1.)).xyz;
 vec3 n=normalize(mat3(instanceMatrix)*normal);
 building=parcel;
 lot=(position+.5)*scale;
 extent=scale;
 tex=abs(normal.y)>.5?lot.xz:vec2(abs(normal.x)>.5?lot.z:lot.x,lot.y);
 if(building.x>9.5)tex=local.xz;
 N=mat3(modelMatrix)*n;
 wp=(modelMatrix*vec4(local,1.)).xyz;
 // A shallow sun projects the PCF footprint over several metres of
 // pavement. Offset by that footprint in world units on horizontal faces.
 float lift=(n.y>.7?1.54:.64)*14620.*pitch;
 clip=cityProjection*vec4(local+n*lift,1.);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 #include <logdepthbuf_vertex>
}`,Pr=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler2DShadow cityDepth;
uniform float pitch;
uniform vec4 departing[3];
uniform float runway;
uniform vec3 sun;
varying vec4 clip;
varying vec3 wp,N,building,lot,extent;
varying vec2 tex;
`+at+Ln+`
float districtHash(vec2 a){
 vec3 x=fract(vec3(a.xyx)*vec3(.213,.377,.475));
 x+=dot(x,x.zxy+29.6);
 return fract((x.x+x.z)*x.y);
}
void main(){
 #include <logdepthbuf_fragment>
 vec3 n=normalize(N),eye=cameraPosition-wp;
 float dist=length(eye);
 vec3 V=eye/max(.0001,dist);
 float roof=dot(n,planetUp);
 float u=building.z,k=building.x;
 vec2 sampleAt=tex+(k>9.5?vec2(0.):vec2(981.*u,47.*u));
 vec4 grain=texture2D(noise,sampleAt*.051);
 vec4 stain=texture2D(noise,sampleAt*.014);
 float weathered=.56+.49*grain.b+.37*stain.g;
 float direct=pcf(cityDepth,clip,pitch,.000065);
 float sunlit=direct*max(0.,dot(n,sun));
 vec3 albedo=vec3(.4,.368,.331);
 vec3 emission=vec3(0.);
 float gloss=.03,reflectivity=.02;
 float ao=.82;
 float floorHeight=mix(3.,4.8,u);
 vec2 cell=tex/vec2(1.56+1.82*u,floorHeight);
 vec2 aa=fwidth(cell);
 float grid=1.-smoothstep(.29,.95,max(aa.x,aa.y));
 if(k<3.5){
    float strata=mod(floor(u*157.),5.);
    bool office=k>2.5||abs(k-1.)<.4;
    albedo=mix(vec3(.45,.42,.37),vec3(.28,.295,.32),u);
    if(office)albedo=mix(vec3(.117,.151,.177),vec3(.34,.38,.4),strata*.25);
    if(k>1.5&&k<2.5)albedo=mix(vec3(.38,.205,.131),vec3(.43,.355,.28),u);
    if(abs(roof)<.5){
        vec2 b=abs(fract(cell)-.5);
      float post=smoothstep(.401,.482,b.x);
      float ledge=smoothstep(office?.3:.19,office?.42:.28,b.y);
      if(k>2.5)post*=.46;
      float reveal=1.-max(ledge,post);
      float panes=mix(office?.61:.31,reveal,grid);
      float random=districtHash(floor(cell)+19.*u);
      float suite=districtHash(floor(cell*vec2(.19,1.))+u);
      float floorLight=smoothstep(.68,.84,suite+.14*random)*smoothstep(.49,.81,u+random*.5);
      float lobby=1.-smoothstep(3.,8.,lot.y);
      float rib=mix(.71,1.,smoothstep(.012,.038,abs(fract(cell.x*.17)-.5)));
      float footer=max(1.-smoothstep(.24,.33,b.y),office?.3:.05);
      albedo*=mix(1.,rib*(1.-.28*ledge),grid);
      vec3 glass=mix(vec3(.019,.033,.047),vec3(.081,.147,.187),u);
      float returnBand=.79+.24*sin(1.63*floor(cell.y)+u*42.);
      float ribLight=.119*smoothstep(.31,.44,b.x)*grid;
      albedo=mix(albedo,glass*(.63+stain.r*.92),panes)*returnBand+ribLight;
      gloss=.035+.45*panes;
      reflectivity=panes*(office?.66:.29);
      vec3 interior=mix(vec3(.64,.78,.95),vec3(1.,.68,.34),smoothstep(.14,.47,suite));
      emission=interior*panes*mix(.031,(.035+.39*random)*floorLight*footer,grid)*(.68+.92*lobby);
      float edge=1.-smoothstep(.6,2.,extent.y-lot.y);
      emission+=vec3(.51,.32,.096)*step(.939,random)*grid*panes;
      emission+=edge*step(.89,u)*vec3(.64,.341,.076);
      ao=.36+.53*smoothstep(.0,1.,lot.y/extent.y);
      ao*=.74+.26*smoothstep(0.,18.,lot.y);
    }else{
      albedo=mix(vec3(.14,.138,.128),vec3(.48,.465,.412),u);
      vec2 edge=min(lot.xz,extent.xz-lot.xz);
      float low=min(edge.x,edge.y);
      albedo*=.52+.48*smoothstep(.5,2.5,low);
      albedo+=.153*(1.-smoothstep(.22,.57,low));
      vec2 lines=abs(fract(tex/vec2(6.,10.))-.5);
      albedo*=1.-.27*grid*smoothstep(.46,.49,max(lines.x,lines.y));
    }
 }else if(k<4.5){
   albedo=mix(vec3(.041,.045,.051),vec3(.133,.133,.124),stain.r);
   vec2 edge=min(lot.xz,extent.xz-lot.xz);
   if(extent.y>20.&&roof>.5){
     float lane=1.-smoothstep(.09,.25,abs(min(edge.x,edge.y)-3.4));
     albedo+=vec3(.34,.295,.17)*lane*grid;
     float divider=abs(fract((edge.x+edge.y)/7.)-.5);
     albedo+=vec3(.36)*grid*step(.27,divider)*(1.-smoothstep(.03,.15,abs(min(edge.x,edge.y)-.33)));
   }
   ao=.39;
 }else if(k<5.5){
    albedo=vec3(.232,.236,.235)*(.62+.64*u);
    reflectivity=.139; gloss=.16;
 }else if(k<6.5){
    emission=(u>.71?vec3(.28,1.12,1.87):vec3(1.54,.764,.26))*building.y;
    albedo=vec3(.11);
 }else if(k<7.5){
    albedo=mix(vec3(.059,.086,.041),vec3(.14,.166,.044),grain.b);
    ao=.39;
 }else if(k<8.5){
    albedo=vec3(.59,.136,.033);
 }else if(k<9.5){
    albedo=vec3(.299,.291,.279);
    ao=extent.y<2.?.52:.81;
 }else{
   // Continue the joint pattern, rubber deposits and lane paint across tiles.
   vec2 joint=abs(fract(tex/vec2(7.,9.))-.5);
   float seam=smoothstep(.482,.5,max(joint.x,joint.y))*grid;
   float tile=districtHash(floor(tex/vec2(7.,9.)));
   float lane=abs(tex.x-runway);
   float foot=max(.036,fwidth(tex.x));
   if(k<10.5){
     albedo=vec3(.253,.245,.227)*(.77+.29*tile-.33*seam);
   }else{
     float track=abs(mod(lane+11.,22.)-11.);
     float rubber=exp(-pow(abs(track-2.1)*.46,2.))*(.31+.56*stain.b);
     albedo=vec3(.094,.097,.105)*(.88+.17*tile-.4*seam-.63*rubber);
     float center=(1.-smoothstep(.81-foot,.81+foot,lane))*step(15.,mod(tex.y,39.));
     float edge=1.-smoothstep(.5-foot,.5+foot,abs(lane-44.));
     float threshold=step(1718.,abs(tex.y+170.))*step(abs(tex.y+170.),1775.)*
         step(lane,39.)*step(abs(mod(lane+3.,6.)-3.),1.77);
     float paint=max(center,max(edge,threshold));
     albedo=mix(albedo,vec3(.66,.644,.57),paint*(.64+.35*grain.g));
     // The runway heads toward +Z. Project the fuselage, delta wing
     // and forward planes along the same sun direction as the port.
     for(int i=0;i<3;i++){
       vec4 jet=departing[i];
       vec2 d=tex-jet.xy;
       float span=max(1.65,max(clamp(4.14-.77*d.y,0.,7.)*smoothstep(-6.,-5.,d.y),
                    3.6*max(0.,1.-abs(d.y-3.3)*.59)));
       span=min(span,clamp(1.72*(1.-max(0.,d.y-5.)*.188),.04,1.72)+
                6.*(1.-smoothstep(2.7,4.4,d.y)));
       float body=max(abs(d.x)-span,max(-8.3-d.y,d.y-10.19));
       float shadow=1.-smoothstep(-jet.z,jet.z,body);
       sunlit*=1.-jet.w*shadow;
     }
   }
   ao=.55;
 }
 vec3 r=reflect(-V,n);
 float glint=pow(max(0.,dot(r,sun)),mix(68.,380.,gloss));
 float facing=1.-max(0.,dot(n,V));
 vec3 sky=mix(vec3(.028,.04,.054),vec3(.267,.41,.64),smoothstep(-.26,.26,dot(r,planetUp)));
 vec3 bounce=vec3(.235,.306,.411)*(.75+.25*roof);
 vec3 directLight=vec3(4.61,3.41,2.38)*sunlit;
 vec3 light=albedo*weathered*building.y*(ao*bounce+directLight)+emission;
 light+=sky*reflectivity*ao*(.43+.76*facing*facing);
 light+=vec3(3.6,2.66,1.64)*direct*glint*gloss;
 gl_FragColor=vec4(aerial(light,cameraPosition-terrainBase,-V,dist),1.);
}`;function qr(o,e,t,a,s,f,u){const m=Math.min(a.shadowSize,3072),l=ha(m,7310,28400,s),r=Array.from({length:3},()=>new Jt(0,0,1,0)),i=new k0({vertexShader:Er,fragmentShader:Pr,uniforms:{...u,cityDepth:{value:l.map},cityProjection:{value:l.matrix},pitch:{value:1/m},sun:u.solar,runway:{value:$a},departing:{value:r}}}),n=new D0,c=new D0,p=[],h=new Ua(1,1,1),b=new F0,d=j(),v=new M0,g=j(0,1,0),y=j();for(const w of e.zones.values())for(let M=0;M<w.length;M++){const A=w[M];if(!A.length)continue;const T=new Ve;T.setIndex(h.index);for(const S of["position","normal","uv"])T.setAttribute(S,h.attributes[S]);const k=new go(new Float32Array(A.length*3),3);T.setAttribute("parcel",k);const x=new yo(T,i,A.length);let z=0;for(const[S,R,D,E,P,_,B,L,I,O]of A){if(b.compose(d.set(S,R,D),v.setFromAxisAngle(g,B),y.set(E,P,_)),L>=9||L===4||P<2&&L>=6){const C=b.elements;C[1]-=(S*C[0]+D*C[2])/Ue,C[9]-=(S*C[8]+D*C[10])/Ue}x.setMatrixAt(z,b),k.setXYZ(z++,L,I,O)}if(x.computeBoundingSphere(),x.castShadow=M===0,x.renderOrder=16+M,n.add(x),p.push({mesh:x,lod:M}),!M){const S=new yo(T,i,0);S.instanceMatrix=x.instanceMatrix,S.count=x.count,S.boundingSphere=x.boundingSphere,c.add(S)}}return l.draw(t,n,j(-1500,0,-900),f),o.add(n),c.matrixAutoUpdate=!1,{mirror:c,update(w,M){if(n.visible=w.lengthSq()<38e3**2,c.visible=n.visible&&w.y<2600,!n.visible)return;let A=0;if(w.y<4800)for(const T of M.craft){if(T.death||T.waiting||T.takeoff==null||A>=r.length)continue;const{x:k,y:x,z}=T.p,S=x-vo(k,z)-8.31,R=S/Math.max(.09,f.y);r[A++].set(k-f.x*R,z-f.z*R,.33+.052*S,1-n0.smoothstep(S,14,118))}for(;A<r.length;)r[A++].w=0;c.matrix.copy(o.matrixWorld),c.matrixWorldNeedsUpdate=!0;for(const{mesh:T,lod:k}of p){const x=k===2?1640:k===1?3590:38e3;T.visible=T.boundingSphere.distanceToPoint(w)<x}}}}function Te(o,e,t,a,s,f,u=[0,0,0],m=!0){const l=f/(e?1.5:1.9),r=e?15934498:12854326,i=16774879;o.at(t,a,s,u,()=>{const n=(h,b,d)=>j(f*(h-.5),d*f*48e-5,l*(b-.5)),c=(h,b,d,v,g,y)=>o.face([n(h,b,y),n(h,v,y),n(d,v,y),n(d,b,y)],g);function p(h,b,d,v=0){const g=(y,w)=>n(h+Math.sin(y)*w*l/f,b-Math.cos(y)*w,3);for(let y=0;y<5;y++){const w=y*Z/5+v;o.face([g(w,d),g(w-.2*Math.PI,.382*d),n(h,b,3),g(w+.2*Math.PI,.382*d)],e?16768834:i)}}if(c(0,0,1,1,r,0),e){p(1/6,.25,.15);for(const[h,b]of[[10,2],[12,4],[12,7],[10,9]])p(h/30,b/20,.05,Math.atan2(5-h,b-5))}else{for(let h=1;h<13;h+=2)c(0,h/13,1,(h+1)/13,i,1);c(0,0,.4,7/13,1124440,2);for(let h=0;h<9;h++)for(let b=0;b<6-h%2;b++){const d=(b+.5+.5*(h%2))*.4/6,v=(h+1)*.054;m?p(d,v,.026):c(d-.01,v-.017,d+.01,v+.017,i,3)}}})}const Le=2304305,y0=4278609,ee=9474186,St=13224124,se=6776930,Ht=14983485,Wt=new de(2.2,2.45,2.7),lt=new de(4.1,1.76,.38),f1=new de(.52,3,6.8),k1=new de(8,.19,.037),xo=[-1,1],S1=[Math.PI/2,0,0];function jr(o,e,t){const a=e?14371369:14323765,s=e?6976107:8028548,f=Ma,u=920,m=f+u/2;o.box(0,-53,m,466,77,u,y0),o.box(0,115,m,452,78,u,y0),o.box(0,25,f+u,388,110,24,s),o.box(0,-14,m,365,1,u,6053211),o.box(0,73,m,370,9,u,Le);for(const l of xo){o.box(196*l,27,m,42,108,u,y0),o.box(178*l,32,m,17,79,u,s),o.box(122*l,4,f,32,38,20,ee),o.box(131*l,15,f+2,26,83,20,s),o.box(l*112,-11,m,8,7,u,a);for(let r=0;r<12;r++){const i=f+38+76*r;if(o.box(l*123,23,i,92,4,72,y0),o.box(l*123,29,i,82,9,65,Le),o.box(l*83,29,i,3,3,61,r%3?Wt:Ht),o.beam([l*147,16,i-34],[l*84,67,i-34],7,s,8),o.box(l*51,66,i,9,4,50,Wt),o.box(l*31,-13.26,i,1,.21,65,a),!!t){o.box(125*l,-9,i,55,11,52,3619905),o.box(l*158,1,i,17,33,61,Le),o.box(l*120,18,i,92,3,63,6120288),o.box(l*115,15,i,81,1.3,53,s),o.box(l*101,13.8,i,8,1.6,31,r%4?lt:f1),o.box(l*77,19.7,i,2,4.5,72,a),o.box(l*80,21,i,1,1,28,lt),o.box(l*168,39,i,5,21,66,2106668);for(let n=0;n<6;n++)o.box(l*80,29,i-30+12*n,3,11,1.4,s),o.box(l*(83+n*5.5),54+n*2,i,4,4,71,y0);o.box(l*162,24,i-31,31,96,8,s),o.beam([l*144,-14,i-31],[l*114,34,i-31],6,ee,6),o.beam([l*121,23,i-29],[l*76,70,i-29],8,y0,8),o.beam([l*89,67,i-31],[l*39,61,i-31],7,ee,6);for(let n=0;n<3;n++)o.tube(l*(46+n*5),62,i,1.35,76,n===1?a:se,8),o.box(l*(13+16*n),67,i,14,6,68,y0),o.box(l*(8+13*n),62,i-27,9,4,6,n===0?Wt:s),o.box(l*25,-13.25,i+23*n-24,1.05,.24,4,f1),o.box(l*70,-13.2,i+21*n-25,1,.4,3,lt);if(r%3===2){o.box(l*57,51,i,51,6,15,a);for(let n=0;n<5;n++)o.box(l*(39+5*n),48,i+2,2.3,2.3,11,y0,[0,0,.64]),o.box(l*(36+5*n),49,i-7.6,1.9,5,1,Ht,[0,0,.64]);o.box(l*36,50,i+8,6,2,1.6,lt),o.tube(l*71,45,i,1.35,12,ee,8,S1),o.box(l*71,38,i,14,4,7,se),o.box(l*71,37,i+4,11,1,.5,Wt)}o.box(l*12,-13.38,i,6,.19,74,2041388),o.box(l*12,-13.23,i,.52,.23,71,ee),o.box(l*13.6,-13.23,i,.35,.23,71,ee),o.box(l*2.5,-13.36,i,.42,.23,70,St),o.box(l*34,-13.37,i,1.35,.24,67,St),o.box(l*48,-13.25,i-5,19,.35,1.7,St,[0,-l*.42,0]),o.box(l*42,-13.3,i+8,12,.3,2.6,a);for(let n=0;n<4;n++)o.box(l*18,-13.23,i+5*n-24,3.4,.21,.47,n===3?Ht:St),o.box(l*44,-13.21,i+4.3*n+13,8,.295,1.6,n%2?Le:Ht,[0,-l*.46,0]);o.box(l*77,-12,i,4,4,61,Le),o.box(l*69,-10,i,3.1,9,8,a),r%2===0&&(o.box(l*95,-6,i,12,14,34,se),o.tube(l*95,-2,i,5,35,ee,10))}}for(let r=0;r<11;r++)o.box(l*(13+r*19),78,f-4,15,3,5,r%3?Wt:k1),o.box(l*(7+r*10),-13,f+12,4,1,19,St);o.box(l*110,30,f+3,2,65,3,f1),o.box(l*59,64,f,99,3,4,f1);for(let r=0;r<8;r++)o.box(l*151,3+8*r,f-5,9,5,9,r%2?k1:y0);t&&Te(o,e,l*82,29,f+34,15,[Math.PI/2,0,l*Math.PI/2])}if(t){for(let l=0;l<26;l++)o.box(0,-13.189,f+l*34+10,1.1,.38,17,Ht);for(let l=1;l<13;l++){const r=f+76*l-74;o.box(0,66,r,179,6,5,s),o.box(0,61,r,84,6,5,y0),o.box(0,59,r-3.3,43,1.3,1.2,lt)}}}function Js(o){const e=[];for(const t of xo){for(let a=0;a<3;a++)e.push([t*(72+a*139),0,o?2375:2520,a===2?48:60]);for(let a=0;a<2;a++)e.push([t*(125+a*112),-106,o?2300:2460,40]);e.push([t*(o?602:502),12,o?1770:2110,62])}return e}function Lr(o,e,t,a,s,f,u){const m=u?24:12;o.at(e,t,a,[0,0,0],()=>{o.coat(()=>o.lathe(0,0,[[-5*s,s],[-3*s,1.42*s],[-1.4*s,s],[-.7*s,.79*s],[0,s],[-.09*s,.79*s],[-.62*s,.61*s]],l=>l===2?y0:l>3?se:ee,m,!1),P1.satin),o.tube(0,0,-.4*s,.7*s,.11*s,f?new de(13,1.7,.48):new de(3,9,22),m);for(let l=0;l<(u?7:2);l++)o.tube(0,0,-(1.24+l*.3)*s,s*(1+l*.08),s*.11,l===4?Ht:y0,m);if(u)for(let l=0;l<16;l++){const r=l*Z/16;o.box(s*.944*Math.cos(r),s*.944*Math.sin(r),-s*.32,s*.141,s*.25,s*.63,se,[0,0,r])}})}function K1(o,e,t,a,s,f,u){o.at(e,t,a,[0,0,0],()=>{o.fair([[-238,41,-78,7],[-88,59,-93,s*.63],[96,77,-99,s],[182,29,-73,67]],y0,.4,12,2);for(let m=0;m<6;m++){const l=73+13*(m%3),r=s*(.29+m*.121);if(o.hull([[-94+m*15,l*.74,r,r+22],[13,l,r,r+28],[149,l*.73,r-16,r+26]],m===4?u?8464672:2175569:St),o.box(0,r+7,-96+m*15,l*1.5,4,6,Le),f)for(let i=0;i<16;i++)o.box((i-7.5)*l*.09,r+8,-100+m*15,l*.066,2.5,2,i%5?lt:y0)}for(const m of xo)if(o.box(m*80,s*.82,40,29,s*.44,41,ee),o.box(m*82,s*1.11,40,6,s*.27,8,y0),o.box(m*82,s*1.254,40,5,5,5,k1),o.tube(m*112,s*.811,47,22,49,ee,10,[0,Math.PI/2,0]),f)for(let l=0;l<7;l++)o.box(m*93,s*.65,35+l*11,8,61,6,l%2?Le:se);o.tube(0,s*1.09,51,15,.36*s,ee,10,S1),o.tube(0,s*1.247,51,34,11,y0,12,S1),o.box(0,s*1.36,51,4,.22*s,4,St),o.box(0,s*1.47,51,5,6,5,k1)})}function Fr(o,e){const t=new e0(84,955+o),a=t.rand,s=o?12696742:12896454,f=o?9971485:2570323,u=o?Ht:11482917,m=(l,r)=>r===6?y0:r===2&&l%4===1?f:r===0||r===4?se:s;t.fair([[-1500,234,-135,150],[-880,424,-202,223],[280,493,-261,231],[980,491,-243,238],[2020,450,-190,188],[2230,319,-158,113]],m,o?.62:.36,24,2),jr(t,o,e);for(const l of xo){const r=o?[[-2670,24,-28,14,.2,417],[-2380,120,-99,87,.2,379],[-1760,205,-127,111,.2,396],[-1160,278,-141,183,.2,455],[-230,293,-188,155,.2,477],[930,258,-141,171,.2,469],[1420,217,-110,122,.2,492],[1660,97,-74,94,.2,598]]:[[-2450,46,-73,19,.25,293],[-2300,130,-109,110,.3,343],[-1600,175,-117,129,.25,371],[-1040,224,-146,153,.2,380],[560,212,-164,163,.25,422],[1330,193,-127,144,.23,414],[1760,145,-117,132,.25,470],[2010,83,-78,97,.24,502]];for(const n of r)n[5]*=l;if(t.fair(r,m,o?.64:.31,e?24:12,e?3:1),o){for(const n of[-1,1]){const c=(p,h)=>p===1||p===5?f:h===2?s:se;t.fair([[-1830,21,0,19,0,463*l],[-1220,124,21,124,0,664*l],[-721,158,4,115,0,845*l],[-90,157,-31,72,0,926*l],[712,150,-82,62,0,858*l],[1380,111,-55,36,0,727*l],[1620,42,-26,28,0,599*l]].map(([p,h,b,d,v,g])=>[p,h,Math.min(n*d,n*b)+n*99,Math.max(n*d,n*b)+n*99,v,g]),c,.67,16,e?4:2)}for(let n=0;n<17;n++){const c=-1220+151*n,p=910-230*(c/1230)**2;t.beam([l*479,0,c],[l*p,95,c+179],32,n%5?y0:u,54),t.beam([l*p,95,c],[l*p,-105,c+60],32,y0,45),t.box(l*p,8,c,55,31,91,f)}}else{t.hull([[-1510,54,-25,42,.3,l*581],[-815,112,-87,4,.24,l*690],[1060,92,-88,17,.2,l*701],[1620,66,-32,19,.25,l*550]],f),t.box(l*621,-31,0,167,69,2270,Le);for(let n=0;n<12;n++){const c=-1e3+n*181,p=l*(n%4===0?738:711);if(t.hull([[c,60,-112,12,.25,p],[c+28,90,-142,34,.2,p],[c+137,94,-147,33,.19,p],[c+161,72,-124,22,.26,p]],n%5===0?u:s),t.box(p,-56,c+165,171,72,21,se),t.box(p+l*92,-41,c+75,4,15,122,f),t.box(p+l*95,-41,c+87,6,5,87,n%4?Wt:lt),e)for(let h=0;h<8;h++)t.box(p+l*91,-84,c+25+h*15,13,31,8,se)}}const i=o?731:605;t.box(l*(i-60),12,110,154,107,2620,Le);for(let n=0;n<20;n++){const c=-1270+n*136,p=(i+60*Math.sin(n/20*Math.PI))*l;if(t.box(p,37,c,86,19,131,n%6?ee:u),t.box(p,-27,c,114,26,132,n%3?y0:se),t.box(p,5,c,58,58,132,y0),t.box(p+l*32,9,c,9,3,102,n%3?Wt:lt),e){for(let h=0;h<10;h++)t.box(p+l*38,-9,c+11*h-55,28,a(5,19),a(3,9),h%2?ee:y0),t.box(p+l*32,9,c+11*h-55,11,5,2,Le);t.box(p+l*21,55,c,27,17,115,f),t.tube(p+l*20,65,c,6,147,y0,8)}}for(let n=0;n<17;n++){const c=-1440+n*181,p=l*(o?478:406),h=130+36*Math.sin((n+1)*.191);if(t.hull([[c,97,80,h,.31,p],[c+32,128,71,h+31,.18,p],[c+167,120,66,h+25,.22,p]],n%7===0?f:s0(s,a(.61,1.1))),t.box(p+l*56,h+27,c+96,27,9,112,n%4?f:u),e)for(let b=0;b<5;b++)t.box(p-l*51,h+31,c+44+23*b,a(61,114),a(5,21),18,b%3?se:y0)}for(let n=0;n<5;n++)t.box(l*301,117,-2249+139*n,107,39,120,n===2?f:ee),t.box(l*280,138,-2249+139*n,31,5,128,u);t.coat(()=>t.tube(l*231,-177,464,75,3160,ee,12),P1.satin);for(let n=0;n<14;n++){const c=-864+203*n;if(t.box(l*220,-237,c,192,58,149,n%4===0?f:y0),t.box(l*220,-271,c,156,16,136,se),t.box(l*217,-280,c,105,6,7,lt),e)for(let p=0;p<5;p++)t.box(l*217,-284,c+21*p-47,116,19,11,y0)}(o||l>0)&&K1(t,l*(o?484:339),175,o?210:780,o?220:355,e,o),!o&&l<0&&K1(t,-358,173,1190,166,e,o)}t.hull([[-2451,159,-139,-69],[-2201,230,-197,-68],[-1390,239,-221,-60],[1110,161,-358,-147],[2100,124,-217,-66]],(l,r)=>r===6?f:s),t.hull([[-2413,155,77,108],[-2250,221,82,180],[-1120,262,87,241],[116,233,158,257],[1600,259,175,275],[2040,201,93,145]],(l,r)=>r===2?f:s);for(let l=0;l<19;l++){const r=-2040+l*212,i=r<-1e3?190+(r+2040)*.052:r>1500?259-(r-1500)*.26:251+r*.015,n=161+a(-25,28);t.box(0,i-26,r,n*2,72,198,l===4||l===15?u:s),t.box(0,i+9,r,111,13,205,f);for(const c of xo)if(t.box(c*132,i+9,r,52,22,153,y0),t.box(c*132,i+22,r,33,5,117,se),e)for(let p=0;p<8;p++){const h=a(3,23);t.box(c*a(88,157),i+25+h/2,r-80+21*p,a(22,65),h,a(6,21),a()>.5?ee:Le)}}o&&K1(t,0,259,1020,318,e,o);for(const l of Ga("carrier",o)){const{x:r,y:i,z:n}=l;t.box(r,i-17,n,120,39,101,y0),t.tube(r,i-5,n,34,21,St,12,S1)}t.box(0,144,-2393,181,56,28,f),Te(t,o,0,143,-2407.7,72,[-Math.PI/2,Math.PI,0],e),t.box(0,285,-655,233,24,149,se),Te(t,o,0,298,-655,204,[0,0,0],e);for(const l of xo){const r=l*(o?975:787);t.box(r,0,0,64,173,318,f),Te(t,o,r+l*33,0,0,219,[Math.PI/2,0,-l*Math.PI/2],e),t.box(l*275,-4,2210,252,194,76,y0)}for(const[l,r,i,n]of Js(o))Lr(t,l,r,i,n,o,e);return t}const Bo=12040373,Zo=14801866,_0=4344400,ht=1646373,fe=8422282,Mo=12417592,Dt=12333862,B1=new de(4,9,19),mt=new de(15,1.5,.55),en=new de(2.3,1.65,.86),Ka=[Math.PI/2,0,0],tt=[-1,1];function O1(o,e){return o==="carrier"?Js(e):o==="frigate"?Fn[e].map(([t,a,s,f])=>[t,a*La(e),s,f]):o==="interceptor"?Un[e]:o==="special"?tt.map(t=>e?[t*32,0,61,6]:[t*24,2,83,8]):o==="heavy"?e?[[-1.6,.08,4.4,.96],[1.6,.08,4.4,.96]]:[[-3,.1,7.8,.93],[3,.1,7.8,.93]]:o==="jet"?tt.map(t=>[t*.95,0,e?8.7:7.95,.595]):[]}function Qa(o,e,t,a,s,f,u){o.at(e,t,a,[0,0,0],()=>{if(o.coat(()=>o.lathe(0,0,[[-4*s,s*.77],[-2.7*s,s*1.11],[-1.12*s,s],[-.78*s,s*.87],[-.59*s,s],[-.08*s,s*.85],[0,s*.8],[-.07*s,s*.61],[-.52*s,s*.58]],m=>m===0||m===3||m===6?fe:_0,u?20:8,!1),P1.satin),o.tube(0,0,-.21*s,s*.665,.14*s,f?mt:B1,12),!!u){for(let m=0;m<14;m++){const l=m*Z/14;o.box(s*.93*Math.cos(l),s*.93*Math.sin(l),-.44*s,s*.06,s*.16,s*.79,m%3?fe:Mo,[0,0,l])}for(let m=0;m<4;m++)o.tube(0,0,(-1.41-m*.27)*s,1.117*s,.091*s,m===2?Mo:Bo,16)}})}function tn(o,e,t){const a=[[-2,.04,.52,.65],[-1,.63,.51,1.34],[0,.756,.59,1.64],[1.3,.64,.4,1.42],[2.1,.05,.68,.89]];o.at(0,.12,e,[0,0,0],()=>{if(o.fair(a.map(([s,f,u,m])=>[s,f+.11,u-.45,m-.134]),ht,.86,t?16:8,1),o.coat(()=>o.fair(a,5654585,.95,t?24:8,t?3:1),P1.metal),t)for(const[s,f]of[[1,-1],[2,.37],[3,1.36]]){const u=a[s][3];o.lathe(0,.67,[[f-.027,a[s][1]+.025,u-.623],[f+.036,a[s][1]+.025,u-.623]],_0,20,!1)}})}function Ur(o,e){const t=new e0(5.2,123+o),a=o?5792359:10660014,s=o?Dt:2440020,f=o?8.2:7.5;t.fair([[-10.9,.021,-.36,-.31],[-8.63,.56,-.62,.12],[-5.1,1.04,-.71,.86],[-2.4,1.67,-.86,1.01],[1.6,2.31,-.54,.84],[4.5,1.97,-.46,.77],[f-1,1.3,-.41,.43]],(u,m)=>u?m===6?_0:a:fe,.58,e?20:8,e?3:1),tn(t,-4.37,e);for(const u of tt){const m=(l,r,i,n)=>t.plate(l.map(([c,p])=>[u*c,p]),r,i,n,.21);if(t.fair([[-4,.34,-.21,.14,0,1.42*u],[-3.13,.69,-.71,.51,0,1.43*u],[1,.88,-.97,.93,0,1.09*u],[f-1,.64,-.67,.72,0,.95*u]],(l,r)=>l===0&&r<1?ht:r===6?_0:a,.59,e?16:8,1),t.box(1.5*u,-.06,-3.61,.71,.65,.12,ht,[.26,u*.53,0]),m(o?[[1.5,-3],[7.08,4.34],[6.75,5.2],[1.48,5.86]]:[[1.23,-4],[7.6,2],[7.34,3.58],[1.43,5.48]],-.135,.19,a),m([[1.71,3.4],[4.4,6.55],[4.2,7.6],[1.54,7.1]],-.25,-.075,fe),o&&m([[1.04,-5.2],[3.8,-2.57],[3.44,-1.9],[1.08,-2.38]],.11,.25,fe),t.at(1.68*u,.35,3.22,[0,0,u*1.08],()=>{m([[0,-1.16],[2.98,2.4],[2.86,3.64],[.1,3.23]],-.114,.102,a),m([[2.54,2.12],[2.98,2.41],[2.87,3.64],[2.49,3.56]],-.118,.105,s)}),e){t.box(u*4.4,.17,o?5.25:4.21,4,.035,.06,ht,[0,u*(o?.11:.315),0]),t.box(u*3.06,.19,2,.04,.023,3.48,_0),Te(t,o,u*4.47,.208,o?3.55:2.68,1.61);for(let l=0;l<6;l++)t.box(u*1.79,.62,1.1+l*.181,.58,.169,.09,_0);t.tube(u*2.04,.33,6.19,.09,2,ht,6),t.box(u*(o?7:7.52),.11,o?4.55:2.21,.098,.093,.25,u<0?mt:B1)}}for(const u of O1("jet",o))Qa(t,...u,o,e);return t}function Vr(o,e){const t=new e0(5.1,1902+o),a=o?8598321:14538181,s=o?Mo:2175810,f=e?24:8;t.fair(o?[[-7,.28,-.09,.04],[-4,2,-.71,.87],[-1,3.11,-1.14,1.09],[2.4,2.35,-.97,.82],[3.7,1.49,-.7,.78]]:[[-9,.29,-.23,.11],[-6,.82,-.61,.52],[-2,1.62,-.94,1.15],[3.8,1.58,-1.13,.97],[6.38,.51,-.48,.53]],(u,m)=>m===6||m===4?_0:u===1?s:a,.56,f,e?2:1),tn(t,o?-1.91:-2.1,e);for(const u of tt)if(o?(t.fair([[-4,.14,-.06,.16,0,u*1.5],[-2,2.84,-.53,.54,0,u*4.2],[.2,3.97,-.81,.87,0,u*5.18],[2.65,2.4,-.33,.94,0,u*6.04],[5,.25,.56,1.42,0,u*7.64]],(m,l)=>l===0?Mo:l===2&&m===1?Zo:m===2?s:a,.74,f,e?3:2),t.plate([[3*u,-2],[7*u,-1.44],[7*u,1.23],[4*u,2]],.26,.94,a,.31),t.tube(u*7.46,.67,2.72,.31,4.6,ht,f)):(t.plate([[1*u,-3],[9.8*u,3.3],[9.9*u,5.31],[1*u,3.7]],-.42,.24,a,.14),t.fair([[-7.8,.41,-.32,.09,0,u*3],[-4,1.03,-.76,.93,0,u*3],[-1,1.31,-1.02,1.21,0,u*3],[4,1.22,-1.21,1.47,0,u*3],[6,.86,-.97,1,0,u*3]],(m,l)=>m===1?Dt:l===2?a:s,.52,f,1),t.plate([[u*5,-.28],[u*6.65,.91],[u*6.8,4.75],[u*5,4.45]],.13,.32,Dt),t.at(u*3.27,.71,2.8,[0,0,u*.99],()=>t.plate([[0,-2],[3*u,1.92],[3.3*u,3.89],[0,2.5]],-.14,.14,s,.12)),t.tube(u*9.21,.02,3.32,.206,5.78,_0,f)),e){Te(t,o,o?u*5.3:u*5.76,o?.957:.337,o?.01:2.64,1.32);for(let m=0;m<6;m++)t.box(u*(o?4:3),o?.92:1.4,1.06+m*.191,.85,.15,.089,_0);t.box(u*(o?7.54:9.25),o?.68:.05,o?5.04:6.26,.17,.17,.16,u===1?mt:B1)}for(const u of O1("heavy",o))Qa(t,...u,o,e);return t}function _r(o,e){const t=new e0(15,870+o),a=e?32:12,s=o?11837571:12763322,f=o?10036505:2572377;t.fair([[-83,6,-4,6],[-44,20,-15,14],[8,22,-15,19],[49,21,-14,17],[68,14,-7,11]],(u,m)=>m===2?f:s,.55,a,2);for(const u of tt){if(t.box(u*19,0,11,29,12,49,_0),o){for(const m of tt)t.at(0,0,-9,[0,0,u*m*.61],()=>{if(t.fair([[-48,2,-1,2,0,u*68],[-18,11,-5,7,0,u*61],[16,15,-6,9,0,u*43],[42,14,-7,7,0,u*27]],(l,r)=>l===2||r===6?f:s,.63,a,1),t.tube(u*66,0,-38,2,43,Mo,8),t.tube(u*66,0,-60,1.8,5,mt,8),e)for(let l=0;l<17;l++)t.box(u*(60-l*1.41),7,-19+2.7*l,15,1.9,1.35,_0,[0,-u*.43,0])});t.tube(u*32,0,25,10,49,f,12)}else{t.lathe(u*24,2,[[-69,4],[-42,11],[32,12],[66,9]],m=>m===1?fe:f,a);for(let m=0;m<6;m++){const l=m*15-43;t.tube(24*u,2,l,12.64,4,s,a),t.box(32*u,-6,l,13,22,14,m===2?Dt:s),e&&t.box(39*u,-3,l,2,6,11,Nr)}t.box(u*16,-18,12,8,7,90,_0)}for(let m=0;m<9;m++)t.box(u*(9+m*.83),9,-56+m*5,3,3.5,2,en)}if(o){t.tube(0,0,-73,19,11,mt,a);for(let u=0;u<3;u++)t.lathe(0,0,[[-62+18*u,29],[-58+18*u,31],[-56+18*u,24],[-63+18*u,23],[-62+18*u,29]],u===1?Mo:_0,a,!1)}else t.box(0,21,14,16,19,36,f),t.hull([[-23,12,24,28],[14,24,24,35],[41,10,21,32]],Zo),t.box(0,30,-15,26,3,4,ht);t.box(0,20,-29,26,15,21,fe),Te(t,o,0,27.6,-29,22,[0,0,0],e);for(const u of O1("special",o))Qa(t,...u,o,e);return t}const Nr=new de(.2,2,4);function Ir(o,e){const t=new e0(8),a=o?Dt:3691125;t.tube(0,0,0,6,9,_0,10,Ka),t.hull([[-6,3,-2,5],[-2,6,-4,5],[5,5,-3,3]],a);for(const s of tt)t.tube(s*3,1,-7,1.52,13,Bo,8),t.tube(s*3,1,-13,.94,8,_0,8),t.tube(s*3,1,-17,1.26,.9,o?mt:B1,8);return t}function Br(o,e){const t=_n(o,e),a=La(o);for(const s of Ga("frigate",o))t.beam([s.x*.49,0,s.z],[s.x,s.y/a-6,s.z],19,_0,31),t.tube(s.x,s.y/a-9,s.z,13,9,fe,10,Ka),t.box(s.x,s.y/a-12,s.z,19,9,28,o?Dt:Zo);if(e)for(const s of tt){const f=s*(o?244:138),u=o?-182:251;t.box(f,o?79:47,u,o?85:56,o?29:8,o?59:34,fe),Te(t,o,f,o?94:51.4,u,o?73:48)}return t}function Or(o,e){const t=Vn(o,e);return e&&Te(t,o,o?-2.87:-6.22,o?.36:.081,o?-1:2.93,1.58),t}function rs(o,e,t){const a=new e0(18),s=(f,u,m,l,r=16)=>a.tube(0,f,0,u,m,l,r,Ka);if(!t){s(-11,20,9,_0),s(-5,15,5,Bo),s(0,9,6,ht);for(const f of tt)a.box(f*17,-7,0,7,16,17,f===1?fe:Dt);return Te(a,o,17,1.1,0,6.8),a}s(-93,107,36,_0,12),s(-74,82,22,Bo),s(-40,51,68,_0),s(0,41,79,mt),s(52,47,23,fe),s(80,27,53,Dt),s(138,7,86,Bo),s(182,5,6,mt);for(let f=0;f<6;f++){const u=Z*f/6;a.at(0,0,0,[0,u,0],()=>{if(a.hull([[19,16,-77,131],[49,14,-80,98],[78,9,-92,-9]],f%2?Zo:10104352),a.box(0,11,62,5,78,6,mt),f===0&&(a.box(0,-11,78,26,17,2,_0),Te(a,o,0,-11,79.15,22,[Math.PI/2,0,0])),e)for(let m=0;m<7;m++)a.box(0,-33+m*8,67,16,3,4,_0)}),s(57+f*9,47-f*2,3,f%3?fe:en)}return a}function Hr(o){const e=new e0(1.7);for(const a of[-1,0,1]){const s=a*1.86,f=a?2.18:-4.78,u=a?.419:.336,m=u-2.28;e.beam([s*.83,-.43,f-.37],[s,m,f],.166,Zo,.166,8),e.beam([s*.78,-.53,f+.76],[s,m+.24,f],.114,fe,.114,6);for(const l of tt)e.tube(s+l*.15,m,f,u,.19,ht,16,[0,Math.PI/2,0]),e.tube(s+l*.15,m,f,u*.47,.212,fe,12,[0,Math.PI/2,0])}const t=e.mesh(new D0,o).geometry;return t.setAttribute("access",new Xt(new Uint8Array(t.attributes.position.count).fill(150),1,!0)),t}const Wr={carrier:Fr,frigate:Br,interceptor:Or,heavy:Vr,special:_r,jet:Ur,battery:(o,e)=>rs(o,e,!1),node:(o,e)=>rs(o,e,!0),mount:Ir},ka=o=>["carrier","frigate","special","node"].includes(o);function*$r(){for(const[o,e]of Object.entries(Wr))for(const t of["node","battery"].includes(o)?[1]:[0,1])for(const a of["mount","battery","node"].includes(o)?[!0]:[!1,!0])yield{type:o,side:t,fine:a,build:e}}function Gr(o,e){const{type:t,side:a,fine:s,build:f}=o,u=f(a,s).mesh(new D0,e).geometry;return t==="frigate"&&u.scale(1,La(a),1),u}const Q1=j(),Ro=j(),ao=j(),so=j(),z1=j(),Oo=j(),Y1=new ar,bt={position:j(),velocity:j(),jolt:0};function Kr(o){const e=new U0(o);return e.castShadow=!0,o.computeBoundingSphere(),Vs(e)}function is(o,e,t,a,s=0){Ro.subVectors(e,o.p),ao.subVectors(t,o.velocity);const f=ao.length();if(!f)return a;ao.divideScalar(f);const u=-Ro.dot(ao);if(u<-o.radius||u>f*a+o.radius||Ro.lengthSq()-u*u>o.radius**2)return a;Ro.applyQuaternion(o.inv),ao.applyQuaternion(o.inv);const m=f*a,l=o.shell?.obstruction(Ro,ao,m,s)??m;return l<m?l/f:a}function Ya(o,e,t,a){if(Math.min(e.y,e.y+t.y*a)>850)return a;const s=6/Math.max(1,t.length());let f=t.y<0?Math.max(0,(850-e.y)/t.y):0;for(;f<a;f+=s){if(so.copy(e).addScaledVector(t,f),so.y<-97||o.obstructed(so.x,so.y,so.z))return f;if(so.y>850&&t.y>=0)break}return a}function Qr(o,e){return!o.shell||e.p.distanceToSquared(o.p)>(o.radius+22)**2?0:(bt.position.subVectors(e.p,o.p).applyQuaternion(o.inv),bt.velocity.subVectors(e.velocity,o.velocity).applyQuaternion(o.inv),bt.jolt=0,o.shell.contact(bt),bt.jolt&&(e.p.copy(bt.position).applyQuaternion(o.q).add(o.p),e.velocity.copy(bt.velocity).applyQuaternion(o.q).add(o.velocity)),bt.jolt)}function Yr(o,e){const t=o.pilot.p;for(const s of o.vessels)s.death||!s.shell||s.p.distanceToSquared(t)>(s.radius+180)**2||(z1.subVectors(t,s.p).applyQuaternion(s.inv),Oo.subVectors(e,s.p).applyQuaternion(s.inv),s.shell.clip(z1,Oo),e.copy(Oo).applyQuaternion(s.q).add(s.p));Q1.subVectors(e,t);const a=Ya(o.plan,t,Q1,1);a<1&&e.copy(t).addScaledVector(Q1,Math.max(.19,a-.09))}function Xr(o,e){const t=o.pilot.p;Y1.origin.copy(t),Y1.direction.copy(e);for(const a of o.vessels)if(!(a.death||!a.shell||Y1.distanceSqToPoint(a.p)>a.radius**2)&&(z1.subVectors(t,a.p).applyQuaternion(a.inv),Oo.copy(e).applyQuaternion(a.inv),a.shell.obstruction(z1,Oo,14e3)<14e3))return!0;return t.y<800&&Ya(o.plan,t,e,4e3)<4e3}function Zr(o,e,t){const a=new sr(.48,1.055,192,12);a.rotateX(-Math.PI/2);const s=[];function f(){const b=new k0({transparent:!0,blending:_e,side:Et,depthWrite:!1,forceSinglePass:!0,uniforms:{age:{value:0},noise:{value:e}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 coord;
      void main(){
        coord=position.xz;
        vec3 p=position;
        p.y=.003*sin(p.x*32.)+.0021*cos(p.z*47.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 coord;
      uniform float age;
      uniform sampler2D noise;
      void main(){
        #include <logdepthbuf_fragment>
        float r=length(coord);
        vec2 t=coord/r;
        vec3 flecks=texture2D(noise,t*1.71+age*.038+r*.27).rgb;
        vec3 eddy=texture2D(noise,coord*3.6+.164*flecks.rg).rgb;
        float rim=r-1.+.018*flecks.x;
        float dx=max(.0021,fwidth(rim));
        float front=exp(-abs(rim)/dx)*min(1.,.006/dx);
        float glow=exp(-abs(rim)*48.);
        float wake=exp(-abs(r-.93+.073*(eddy.b-.5))*21.)*smoothstep(.31,.74,eddy.g)*flecks.y;
        float rays=pow(flecks.z,3.)+eddy.r*.24;
        vec3 heat=vec3(.44,1.18,2.95)*(glow+front*7.)+vec3(5.9,2.46,.83)*wake;
        gl_FragColor=vec4(heat*(.52+rays*2.15)*pow(1.-age,1.26),1.);
      }`}),d=new U0(a,b);return d.renderOrder=5,o.add(d),s.push(d),d}const u=new yo(new Ua(1,.18,1.68),t,720),m=u.geometry,l=new Float32Array(3*m.attributes.position.count);for(let b=0;b<l.length;b++)l[b]=.287;m.setAttribute("color",new Xt(l,3)),u.instanceMatrix.setUsage(Re),u.frustumCulled=!1,o.add(u);const r=d0(845),i=Array.from({length:139},()=>({dir:j(r(-1,1),r(-1,1),r(-1,1)).normalize().multiplyScalar(r(.21,1.25)),axis:j(r(-1,1),r(-1,1),r(-1,1)).normalize(),r:r(.31,1.17)})),n=new F0,c=j(),p=new M0,h=j();return function(d){u.count=0;let v=0;for(const g of d.waves)if(g.live&&g.p.distanceToSquared(d.pilot.p)<2e4**2){const y=s[v++]??f();y.visible=!0;const w=g.age/g.ttl;y.position.copy(g.p),y.quaternion.copy(g.q),y.rotateZ(.42),y.rotateX(.28),y.scale.setScalar(g.size*(.03+.95*Math.pow(w,.67))),y.material.uniforms.age.value=w}for(;v<s.length;v++)s[v].visible=!1;for(const g of d.blasts){if(!g.live||g.kind||g.p.distanceToSquared(d.pilot.p)>Jr(g.size)**2)continue;const y=g.age/g.ttl;for(let w=0;w<16&&u.count<720;w++){const M=i[(Math.floor(g.seed*17)+w)%i.length];c.copy(g.p).addScaledVector(M.dir,g.size*(.01+2.23*y)),p.setFromAxisAngle(M.axis,g.age*(M.r*4+1)+g.seed),h.setScalar(g.size*.048*M.r*(1-y*y)),u.setMatrixAt(u.count++,n.compose(c,p,h))}}u.visible=u.count>0,u.instanceMatrix.needsUpdate=u.visible}}const Jr=o=>Math.min(12e3,1600+o*16),Lt=j(),ls=j(),cs=j(),st=j(),fs=j(),ei=j(),ti=j(),{min:Co,max:no}=Math,X1=o=>Array.from({length:o},()=>({live:!1,p:j(),velocity:j()})),m0=o=>o&&!o.death&&!o.waiting;class oi{constructor(e){this.plan=e,this.rng=d0(87341),this.time=this.tick=this.index=this.fx=this.fired=this.flash=this.hit=this.streak=this.damage=0,this.shield=100,this.next=this.respawn=this.lost=this.eliminations=this.intercepts=0,this.lastHurt=this.lastKill=-10,this.pulses=X1(620),this.blasts=X1(310),this.waves=X1(12),this.inheritMotion=!0,this.target=null,this.ruptures=[],this.quake=0}burst(e,t,a=0,s=null){const f=this.blasts[this.fx++%this.blasts.length];return f.live=!0,f.size=t,f.kind=a,f.seed=this.rng(0,76),f.p.copy(e),s?f.velocity.copy(s).multiplyScalar(.28):f.velocity.setScalar(0),f.age=0,f.ttl=a?.28:t>80?this.rng(2.5,4.2):this.rng(1.1,2),f}wave(e){const t=this.waves.find(a=>!a.live)??this.waves[0];t.live=!0,t.age=0,t.p.copy(e.p),t.q=e.q,t.ttl=e.type==="carrier"?8.4:e.type==="frigate"?4.6:2.8,t.size=e.type==="carrier"?7100:e.type==="frigate"?1760:613,e.p.distanceTo(this.pilot.p)<t.size*2.7&&(this.quake=1)}destroy(e,t=!1){if(!e.death)if(e.hp=0,e.death=this.time||.001,e===this.pilot?(this.lost++,this.respawn=5,this.flash=0,this.shield=0):(t&&(this.eliminations++,this.lastKill=this.time),e.side&&e.airborne&&!e.surface&&this.intercepts++),e.type==="carrier"||e.type==="frigate"||e.type==="node"||e.type==="special"){const a=e.type==="carrier";this.ruptures.push({a:e,age:0,next:0,delay:a?2.3:e.type==="frigate"?1.15:.4}),e.breaking=!0,this.burst(e.p,a?404:130)}else this.burst(e.p,e.type==="battery"?48:29,0,e.velocity)}explosions(e){this.quake=Math.max(0,this.quake-e*.63);for(const t of[this.blasts,this.waves])for(const a of t)a.live&&((a.age+=e)>a.ttl&&(a.live=!1),a.p.addScaledVector(a.velocity,e));for(let t=this.ruptures.length-1;t>=0;t--){const a=this.ruptures[t],s=a.a,f=s.type==="carrier",u=f?1:s.type==="frigate"?.24:.081;if(a.age+=e,a.age>a.delay){s.breaking=!1,this.wave(s);for(let m=0;m<(f?32:14);m++)st.set(this.rng(-430,430),this.rng(-145,190),this.rng(-1920,1920)).multiplyScalar(u).applyQuaternion(s.q).add(s.p),this.burst(st,u*this.rng(490,1060)).velocity.subVectors(st,s.p).multiplyScalar(this.rng(.04,.37));this.burst(s.p,u*1740,1),this.ruptures.splice(t,1)}else a.age>=a.next&&(st.set(this.rng(-490,490),this.rng(-213,260),3910*(a.age/a.delay-.5)).multiplyScalar(u).applyQuaternion(s.q).add(s.p),this.burst(st,this.rng(210,630)*u),a.next+=.045)}}hurt(e,t,a=!1,s=e.p){if(!(!m0(e)||this.time<e.grace)){if(e===this.pilot){if(this.time-this.lastHurt<.29)return;this.lastHurt=this.time,this.damage=.65;const f=Co(this.shield,t);this.shield-=f,t-=f}else a&&(this.hit=.22,this.streak++),e.side&&(e.type==="node"||e.type==="special")&&(a?e.breach=this.time+6:(!e.breach||this.time>e.breach)&&(t=Math.min(t*.16,Math.max(0,e.hp-e.maxHp*.55)))),e.airborne&&this.time<e.field&&(t*=.62),e.airborne&&this.rng()<.26&&(e.breakUntil=this.time+this.rng(.7,1.67));e.hp=no(0,e.hp-t),e.hp<=0?this.destroy(e,a):e!==this.pilot&&this.burst(s,e.airborne?9:a?25:13,1)}}select(e){const t=this.pilot,a=e?.origin??t.p,s=e?.direction??fs.set(0,0,-1).applyQuaternion(t.q);let f=null,u=1/0;for(const m of this.units){if(!m.side||!m0(m))continue;Lt.subVectors(m.p,a);const l=Lt.dot(s);if(l<0||l>6900)continue;if(m.shell){if(!m.giant){const p=m.type==="node"?67:0;Lt.y+=p;const h=Lt.dot(s),b=m.radius*.5+Math.min(90,l*.031);if(Lt.lengthSq()-h*h<b*b&&l<4180&&l*.74<u){f=m,u=l*.74;continue}}const c=is(m,a,ti.copy(s).multiplyScalar(o1).add(m.velocity),1.65);c<1.65&&c*o1<u&&(f=m,u=c*o1);continue}const r=(m.airborne?12:m.radius*.62)+Co(75,l*.038),i=(Lt.lengthSq()-l*l)/(r*r);if(i>1||l>3740)continue;const n=i*385+l*.72-(m===this.target?78:0);n<u&&(f=m,u=n)}this.target=f}pulse(e,t,a,s,f=!1){const u=this.pulses[this.index++%this.pulses.length],m=e===this.pilot,l=m?o1:f?1510:Nn;u.live=!0,u.p.copy(t),u.side=e.side,u.owner=e,u.player=m,u.age=0,u.large=f,u.stop=null;const r=ei.copy(s);if(a&&!a.giant){ls.subVectors(a.velocity,e.velocity);for(let n=0;n<2;n++)r.copy(s).addScaledVector(ls,t.distanceTo(r)/l)}if(!m){const n=r.distanceTo(t)*(f?.037:e.airborne?.023:.027);r.add(Lt.set(this.rng(-n,n),this.rng(-n,n),this.rng(-n,n)))}u.velocity.subVectors(r,t).setLength(l).add(e.velocity),u.ttl=f?5.7:m?1.42:1.54;for(const n of this.vessels){if(n===e||!m0(n)||!n.shell)continue;const c=is(n,u.p,u.velocity,u.ttl);c<u.ttl&&(u.stop=n,u.ttl=c)}const i=Ya(this.plan,u.p,u.velocity,u.ttl);return i<u.ttl&&(u.stop=null,u.ttl=i),u.force=m?22:f?16:e.airborne?4:6,u}release(e){const t=this.pilot,a=this.target;if(this.next=this.time+.172,cs.set(this.fired++%2?5.07:-5.07,-.28,-2).applyQuaternion(t.q).add(t.p),a&&!a.giant)st.copy(a.p),a.type==="node"&&(st.y+=67);else{const s=e?.direction??fs.set(0,0,-1).applyQuaternion(t.q);st.copy(e?.origin??t.p).addScaledVector(s,a?Math.max(24,a.p.distanceTo(t.p)-a.radius*.36):1630)}this.pulse(t,cs,a,st),this.flash=.068}travel(e,t){const a=Co(e.ttl,t);let s=a,f=null;const u=this.bySide[1-e.side];for(let m=0;m<u.length;m++){const l=u[m];if(!m0(l)||l.shell)continue;const r=l.radius*(l.airborne?e.player?1.37:.93:1),i=l.p.x-e.p.x,n=l.p.y-e.p.y,c=l.p.z-e.p.z;if(Math.abs(i)>r+92||Math.abs(n)>r+92||Math.abs(c)>r+92)continue;const p=e.velocity.x-l.velocity.x,h=e.velocity.y-l.velocity.y,b=e.velocity.z-l.velocity.z,d=no(0,Co(s,(i*p+n*h+c*b)/no(.1,p*p+h*h+b*b)));(i-d*p)**2+(n-d*h)**2+(c-d*b)**2<r*r&&(s=d,f=l)}if(e.p.addScaledVector(e.velocity,s),e.age+=s,e.ttl-=a,f||e.ttl<=0){e.live=!1;const m=f??e.stop;m0(m)&&m.side!==e.side?this.hurt(m,m===this.pilot?e.force*1.41:e.force,e.player,e.p):e.stop&&this.burst(e.p,10,1)}}fight(e,t,a){this.flash=no(0,this.flash-e),this.hit=no(0,this.hit-e),this.damage=no(0,this.damage-e),this.respawn||(this.time-this.lastHurt>5&&(this.shield=Co(100,this.shield+e*7)),(this.tick%4===0||t.firing&&this.time>=this.next)&&this.select(a),t.firing&&this.time>=this.next&&this.release(a));for(const s of this.pulses)s.live&&this.travel(s,e);this.explosions(e)}}const pt=[[-6.15,.492,.389,.512],[-5.72,.716,.436,.851],[-5.19,.828,.491,1.277],[-4.63,.919,.531,1.703],[-4.2,.972,.571,1.949],[-3.88,.996,.591,2.067],[-3.46,1.018,.598,2.128],[-2.871,1.019,.625,2.141],[-2.341,.982,.648,2.049],[-1.849,.928,.671,1.862],[-1.26,.855,.674,1.545],[-.954,.749,.661,1.261]],Sa=pt.length-1,za=o=>pt[o+1][0]-pt[o][0],d1=(o,e)=>(pt[o+1][e]-pt[o][e])/za(o);function ds(o,e){if(!o)return d1(0,e);if(o===Sa)return d1(Sa-1,e);const t=d1(o-1,e),a=d1(o,e);return t*a<=0?0:2*t*a/(t+a)}function ai(o){let e=0;for(;e<Sa-1&&o>pt[e+1][0];)e++;const t=(o-pt[e][0])/za(e);return pt[e].map((a,s)=>a+(pt[e+1][s]-a)*t*t*(3-2*t)+t*(1-t)*za(e)*((1-t)*ds(e,s)-t*ds(e+1,s)))}const us=n0.smoothstep;function nt(o,e,t=0){const[,a,s,f]=ai(o),u=Math.cos(e),m=Math.sin(e);return j((a+t)*u*Math.pow(1.012/(u*u+.012),.053),s+(f-s+t)*m*Math.pow(1.024/(m*m+.024),.101),o)}const J0=(o,e)=>Array.from({length:o+1},(t,a)=>e(a/o,a)),ye=1842461,G0=3289907,Ie=7103318,Z1=10985104,ro=8947323,Do=13223093;function si(){return ot(1024,256,o=>{o.fillStyle="#272624",o.fillRect(8,16,98,225),o.fillStyle="#ebe4cf",o.font="bold 59px Helvetica Neue, Arial",o.fillText("7",38,117),o.fillRect(33,146,48,9),o.fillRect(33,163,48,9),o.fillStyle="#262626",o.font="600 56px Helvetica Neue, Arial",o.fillText("CANOPY   RELEASE",136,68),o.font="500 37px Helvetica Neue, Arial",o.fillText("PUSH   TO   UNLOCK",139,138),o.fillText("LIFT   HANDLE   FULLY",139,184),o.fillRect(137,218,572,6),o.beginPath(),o.moveTo(750,86);for(const[t,a]of[[893,86],[893,34],[1010,125],[893,217],[893,168],[750,168]])o.lineTo(t,a);o.closePath(),o.fill();const e=d0(147);for(let t=0;t<1470;t++)o.clearRect(e(0,1024),e(0,242),e(1,8),e(1,4))})}function ni(o,e){const t=new D0,a=new e0(4.8),s=new e0(2.3),f=new e0;o.add(t);const u=J0(66,h=>J0(64,b=>nt(-6.15+h*5.196,b*Math.PI)));s.surface(u,16777215,!1,!1);const m=(h,b,d)=>{const v=(g,y,w,M)=>a.beam(h.clone().addScaledVector(b,g).toArray(),h.clone().addScaledVector(b,y).toArray(),w,M,w,8);v(-.005,.0012,d,G0),v(.0011,.003,d*.76,ro)};function l(h,b,d,v,g){const y=[-.013,.007,.012,.009,.014,d*.86,d,d,d*.81,.013,.009,.011,.006,-.014],w=[-1,-.985,-.928,-.839,-.8,-.715,-.64,.64,.715,.8,.84,.937,.987,1],M=[G0,ye,Ie,ye,ro,v,v,v,Z1,ye,Ie,ye,G0],A=w.map((T,k)=>J0(60,x=>{const z=x*Math.PI;return nt(h(z)+T*b,z,y[k])}));if(a.surface(A,T=>M[T],!1,!1,.975),g)for(let T=7;T<=53;T+=2){const k=T*Math.PI/60;for(const x of[-1,1]){const z=h(k)+x*b*.477,S=nt(z,k,d),R=S.clone().sub(nt(z,k,0)).normalize();m(S,R,.0092)}}}l(h=>-3.791-.121*Math.sin(h),.087,.029,3289910,!0),l(h=>-2.453+.21*Math.sin(h),.115,.047,7697258,!0),l(()=>-6.096,.052,.019,G0,!1),l(()=>-1.02,.06,.026,G0,!1);const r=J0(18,(h,b)=>J0(48,d=>{const v=d*Math.PI,g=-2.404+.21*Math.sin(v);return nt(n0.lerp(g,-.989,h),v,b===12?.018:.025)}));a.surface(r,(h,b)=>h===11?G0:h===12?ro:b<9||b>38?Ie:b===9||b===38?G0:Do,!1,!1);const i=J0(40,h=>{const b=(1-h)*Math.PI;return nt(-2.453+.21*Math.sin(b),b,-.045)});a.surface([i,i.map(h=>h.clone().add(j(0,0,.065)))],G0,!1,!1);const n=[.046,.008,-.029,-.066].map((h,b)=>J0(46,d=>{const v=(1-d)*Math.PI;return nt(-2.453+.21*Math.sin(v)-[.087,.102,.082,.054][b],v,h)}));a.surface(n,h=>[Ie,ye,G0][h],!1,!1,.965),a.face(i.map(h=>h.clone().add(j(0,0,.061))),3618868);for(const[h,b,d]of[[-.036,.037,G0],[-.078,.014,Ie],[-.095,.007,ye]])a.hose(J0(27,v=>{const g=v*Math.PI;return nt(-2.474+.197*Math.sin(g),g,h).toArray()}),b,d,10,42);for(const h of[-1,1]){a.at(.331*h,1.925,-2.309,[.193,0,-.438*h],()=>{a.barrel(0,0,[[-.091,.037],[-.08,.047],[-.031,.049],[-.021,.066],[.081,.075]],x=>x===0?Ie:x===2?ye:ro,14,!0);for(const x of[-.054,.054])a.tube(x,0,-.024,.007,.014,Z1,8)});const b=J0(12,x=>[h*(.49+.13*x),1.789-.111*x,-2.41+.141*x]);a.hose(b,.016,G0,8,14);for(let x=0;x<4;x++){const[z,S,R]=b[1+x*3];a.tube(z,S,R-.01,.011,.015,x===1?Ie:ro,10)}const d=x=>h>0?x:Math.PI-x,v=x=>.252+.039*us(x,-5.95,-4.08)+.083*us(x,-3.65,-2.18),g=(x,z,S)=>nt(x,d(v(x)+z),S),y=[[-.455,-.038],[-.377,.034],[-.23,.079],[-.13,.083],[-.082,.079],[-.078,.076],[-.073,.083],[-.031,.078],[.004,.063],[.018,.038],[.025,.032],[.028,.021],[.04,.018],[.047,.008],[.049,-.014]],w=[Ie,Z1,Do,Do,G0,G0,Do,Do,ro,G0,Ie,ye,G0,ye],M=J0(62,x=>{const z=-6.087+x*5.088,S=y.map(([R,D])=>g(z,R,D));return h>0?S:S.reverse()});a.surface(M,(x,z)=>w[h>0?z:w.length-1-z],!1,!1,.982);for(let x=0;x<48;x++){const z=-5.657+x*.09,S=g(z,-.043,.081),R=j(h,.285,0).normalize();m(S,R,.0074)}const A=(x,z,S,R,D,E)=>{const P=J0(6,_=>{const B=x+(z-x)*_,L=J0(3,I=>g(B,S+(R-S)*I,D));return h>0?L:L.reverse()});a.surface(P,E,!1,!1)};A(-2.991,-2.763,-.182,-.098,.085,G0),A(-2.98,-2.774,-.176,-.104,.087,Ie),A(-2.95,-2.787,-.163,-.117,.091,ye),A(-2.942,-2.812,-.15,-.123,.095,13208630);const T=h<0?-3.508:-2.74,k=J0(12,x=>J0(5,z=>g(T+x*.49,-.181+.081*(h>0?z:1-z),.087)));f.surface(k,16777215,!1,!1,.9,(x,z)=>[h<0?x/12:1-x/12,h<0?1-z/5:z/5])}const c=J0(29,h=>J0(38,b=>{const d=1-2*b,v=1-d*d,g=-5.978+1.741*h+.097*(1-v)*h,y=.494+.247*h,w=.466+.605*h+h*v*.094-(1-v)*(.031+.206*h),M=.011*Math.sin(17*b+3*h)*Math.sin(38*b-7*h)+.008*Math.sin(61*b+1.73*h);return j(y*d,w+Math.sin(Math.PI*h)*(M-.053),g)}));a.surface(c,(h,b)=>h===3||b===5||b===32?4671040:2566185,!1,!1);for(let h of[6,31,19])a.hose(c.map(b=>b[h].toArray()),.009,ye,6,29);for(const h of[-1,1])a.at(.39*h,.866,-4.759,[-.304,.115*h,-.146*h],()=>{a.box(0,0,0,.219,.031,.319,G0),a.box(0,.019,0,.188,.011,.296,ye);for(let b=0;b<11;b++)a.box(0,.026,-.125+b*.025,.17,.007,.009,6710627,[-.259,0,0])});a.mesh(t,e.rubber),f.mesh(t,e.label(si(),!0),!1);const p=s.mesh(t,e.glass,!1);return p.renderOrder=80,{canopy:t,windshield:p}}function ri(o,e){const t=[],a=[],s=[],f=[],u=[],m=[],l=j(0,0,1);function r(h,b,d,v,g,y,w,M,A){const T=j(v,g,y).normalize(),k=new M0().setFromUnitVectors(l,T);o.at(h,b,d,k,()=>{o.barrel(0,0,[[-.19,.113],[-.071,.151],[-.022,.14],[.006,.116],[.006,.084],[-.041,.073]],z=>[8881012,5592150,10457974,3223858,1119516][z],14),o.tube(0,0,-.04,.078,.009,1513241,12)});const x=t.length/3;for(const[z,S]of[[-1,0],[1,0],[1,1],[-1,1]])t.push(h,b,d),a.push(...T.toArray()),s.push(z,S),u.push(0);f.push(x,x+1,x+2,x,x+2,x+3),m.push({kind:w,s:M,lever:A})}for(const h of[-1,1])r(8.87*h,-.293,2.77,.15*h,1,0,"lift",1,h),r(8.87*h,-.931,2.77,.15*h,-1,0,"lift",-1,h),r(9.181*h,-.562,3.197,h,0,.066,"yaw",h,1),r(h*1.323,.325,-5.96,h,.14,-.28,"yaw",h,-1),r(h*.576,.341,-6.381,0,1,-.043,"pitch",1,-1),r(h*.576,-.518,-6.381,0,-1,-.043,"pitch",-1,-1),r(h*3.458,.798,2.02,0,1,0,"pitch",1,1),r(h*3.458,-.658,2.02,0,-1,0,"pitch",-1,1),r(h*2.216,.824,-3.935,h*.53,.27,-1,"retro",h,0);const i=new Ve,n=new C0(u,1).setUsage(Re);i.setAttribute("position",new C0(t,3)),i.setAttribute("axis",new C0(a,3)),i.setAttribute("uv",new C0(s,2)),i.setAttribute("force",n),i.setIndex(f);const c=new k0({transparent:!0,depthWrite:!1,blending:_e,side:Et,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    attribute float force;
    attribute vec3 axis;
    varying vec2 st;
    varying float pressure;
    void main(){
      st=uv; pressure=force;
      vec3 a=mat3(modelViewMatrix)*axis;
      vec3 p=(modelViewMatrix*vec4(position,1.)).xyz;
      vec3 w=cross(p,a);
      vec3 crossjet=w*inversesqrt(dot(w,w)+.000001);
      float reach=uv.y*(.67+2.7*force);
      vec3 point=p+crossjet*uv.x*(.146+reach*.214)+a*(reach+.014);
      gl_Position=projectionMatrix*vec4(point,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying vec2 st;
    varying float pressure;
    void main(){
      #include <logdepthbuf_fragment>
      float glow=exp(-5.9*st.x*st.x-6.44*st.y)*(1.-st.y);
      vec3 hue=mix(vec3(.39,.628,1.),vec3(1.1,1.42,1.67),glow);
      gl_FragColor=vec4(hue,glow*pressure*2.1);
    }`}),p=new U0(i,c);return p.frustumCulled=!1,e.add(p),(h,b)=>{let d=!1;const v=h.angular,g=h.vector;for(let y=0;y<m.length;y++){const{kind:w,s:M,lever:A}=m[y],T=w==="lift"?-M*(g.y+v.z*A):w==="pitch"?-M*(g.y-v.x*A):w==="yaw"?-M*(g.x+v.y*A):g.z*2.3,k=n0.clamp(T-.041,0,1)*(.911+.086*Math.sin(61*b+y));k>.001&&(d=!0),n.array.fill(k,y*4,y*4+4)}p.visible=d,d&&(n.needsUpdate=!0)}}const Y0=15065039,Z0=11183774,w0=2632497,X0=1119516,x0=6382955,oe=11184284,ct=11940887,hs=14701092,$t=15114310,ii=10844232;function li(o){return ot(512,256,e=>{e.fillStyle="white",e.font="900 232px Helvetica Neue, Arial, sans-serif",e.fillText(o,5,209,370);for(let a=0;a<3;a++)e.fillRect(342+a*32,55,13,153);e.clearRect(0,112,470,9);const t=d0(6);for(let a=0;a<1600;a++)e.clearRect(t(0,512),t(0,240),t(1,5),t(1,4))})}const Aa=o=>-4.77+.963*(o-1.901)+.069*Math.pow(o-5.5,2),on=o=>2.675+.143*o+.38*Math.sin((o-1)*.58),ci=o=>-.096*(o-3)+.088*Math.max(0,o-7.2)**2;function mo(o,e,t=1){const a=n0.clamp((e-Aa(o))/(on(o)-Aa(o)),0,1),s=1.07-.072*o,f=(.026+1.56*Math.sqrt(a)*(1-a)+a*.052)*s;return ci(o)+.15*s*Math.sin(a*Math.PI)+f*t*.61-.213*s}function fi(o,e,t,a,s,f,u){const m=d0(417+o),l=(y,w,M=0)=>{const A=n(y,w);return[o*y,A+M,w]},r=Aa,i=on,n=mo,c=[0,.012,.055,.144,.3,.56,.76,.933,1],p=[1.356,1.99,2.79,3.18,3.76,4.3,4.95,5.112,5.26,5.98,6.44,6.51,6.7,7.22,7.89,8.31,8.82,9.015],h=[w0,Z0,Y0,Y0,Y0,Y0,Z0,Y0,ct,ct,Y0,hs,Y0,Y0,Y0,Z0,w0],b=p.map(y=>{const w=(k,x)=>{const z=n0.lerp(r(y),i(y),k);return j(o*y,n(y,z,x),z)},M=c.map(k=>w(k,1)),A=c.slice().reverse().map(k=>w(k,-1)),T=M.concat(A);return o>0?T:T.reverse()});e.surface(b,(y,w)=>{if(w<0||w===8||w===17)return X0;const M=Math.min(w,16-w);return M===0?w0:M===1?y%5===0?$t:x0:M===7&&y%3===0?x0:h[y]});const d=[3.61,4.55,5.23,6.51,7.71,8.68];for(let y=0;y<d.length-1;y++){const w=d[y]+.021,M=d[y+1]-.023,A=[w,w+.046,M-.068,M].map((x,z)=>{const S=i(x)+.038,R=n(x,S)-.046,D=.958-.071*(x-4)+(y===2?.26:0)+(z===3?-.12:0),E=[[0,.049],[.099,.117],[.28,.09],[.87,-.024],[1,-.066],[1,-.114],[.26,-.108],[0,-.031]];return(o<0?E.reverse():E).map(([P,_])=>j(o*x,R+_-.077*P,S+P*D))});e.surface(A,(x,z)=>z===4||z===-1?X0:x===1?y===2?ct:y===4?x0:Z0:w0);const T=w+.081,k=i(T);t.beam(l(T,k-.74,.062),l(T,k+.53,-.038),.127,X0,.086),t.beam(l(T,k-.54,.111),l(T,k+.193,.014),.088,oe,.07,8),t.beam(l(T,k-.48,.112),l(T,k-.12,.059),.121,x0,.08,8);for(let x=0;x<6;x++){const z=M-.15-.058*x;t.beam(l(z,i(z)-.213,.028),l(z,i(z)-.074,.024),.035,x===0?oe:X0,.027)}}for(let y=3;y<p.length-1;y++){const w=p[y],M=r(w);for(const x of[.064,.32,.778]){const z=n0.lerp(M,i(w),x);t.beam(l(w,z-.066,.02),l(w,z+.029,.024),.039,X0,.02)}if(p[y+1]-w<.21)continue;const A=p[y+1]-.01,T=x=>l(x,r(x)+.026*(i(x)-r(x)),.012);t.beam(T(w+.011),T(A),.067,y===9?hs:oe,.037);const k=T(w+.112);t.tube(k[0],k[1]+.021,k[2]+.012,.029,.032,X0,6,[Math.PI/2,0,0])}for(let y=0;y<2;y++){const w=3.815+y*.649,M=-.431+.45*y,A=n(w,M);be(t,e)(o*w,A,M,[.052,0,-o*.135],()=>{e.fair([[-1.21,.07,-.22,.017],[-.792,.282,-.184,.107],[.77,.28,-.178,.088],[1.25,.105,-.22,-.017]],X0,.55,12,1);for(let T=0;T<13;T++)t.box(0,.129-T*.003,-.645+.107*T,.477,.046,.054,T%4?x0:Z0,[.51,0,0]);for(const T of[-1,1])t.tube(T*.245,.079,0,.031,1.47,y===0?x0:oe,7)})}for(let y=0;y<3;y++){const w=4.87+y*.08,M=Array.from({length:7},(A,T)=>l(w,-.68+T*.61,.033));t.hose(M,y===1?.027:.034,y===1?$t:x0,6,7)}for(let y=0;y<24;y++){const w=m(3.56,8.4),M=n0.lerp(r(w),i(w),m(.19,.87));t.beam(l(w,M,.009),l(w,M+m(.061,.27),.012),m(.012,.067),m()>.51?w0:Z0,.013)}const v=8.85*o,g=n(8.85,2.67)-.086;e.fair([[-.091,.046,g-.111,g+.034,0,v-o*.16],[1.86,.219,g-.275,g+.193,0,v-o*.053],[2.735,.328,g-.312,g+.321,0,v],[3.541,.32,g-.252,g+.302,0,v],[4.286,.189,g-.078,g+.22,0,v],[4.494,.126,g-.04,g+.167,0,v]],(y,w)=>y===0?Z0:y===2&&w===2?ct:y===3?w0:x0,.86,20),t.tube(v-o*.141,g-.037,.422,.062,2.693,w0),t.tube(v-o*.141,g-.037,-.931,.079,.279,oe),t.tube(v-o*.141,g-.037,-1.52,.029,1.19,x0,8);for(let y=0;y<4;y++)t.tube(v,g+.065,4.018+y*.116,.224-y*.022,.074,X0,12);if(a.tube(v,g+.065,4.503,.066,.027,s0(o<0?16723211:4781505,5),12),a.box(v+o*.306,g+.08,3.063,.047,.044,.293,s0(o<0?16724231:5828294,3)),o>0){const y=new e0,w=6.798,M=1.46;for(let A=0;A<8;A++)for(let T=0;T<5;T++){const k=[[T/5,A/8],[(T+1)/5,A/8],[(T+1)/5,(A+1)/8],[T/5,(A+1)/8]];y.face(k.map(([x,z])=>j(...l(w+M*x,2.883-z*.767,.018))),X0,k)}y.mesh(s,f.label(u,!0),!1)}else for(let y=0;y<3;y++){const w=7.08+.294*y;for(let M=0;M<7;M++)t.beam(l(w+.042*M,1.99+.12*M,.012),l(w+.042*M+.042,2.115+.12*M,.012),.146,X0,.014)}e.fair([[-2.15,.079,-.03,.23,0,3.11*o],[-.139,.35,-.089,.69,0,3.25*o],[1.687,.385,-.194,.795,0,3.448*o],[3.752,.202,-.211,.57,0,3.69*o],[4.439,.078,-.178,.069,0,3.819*o]],(y,w)=>w===2?Z0:w===4?x0:Y0,.78,16),be(e,t,a)(3.411*o,.358,1.267,[0,0,-o*.578],()=>{const y=[[-.139,-1.406,3.93,.164],[.48,-.884,3.52,.151],[1.461,.378,2.712,.114],[1.558,.509,2.614,.109],[2.18,1.291,2.11,.081],[2.596,1.897,1.643,.074],[2.737,2.161,1.314,.061],[2.773,2.229,1.24,.049]],w=y.map(([M,A,T,k])=>[[0,0],[-.77,.036],[-1,.245],[-.871,.74],[-.16,1],[.16,1],[.871,.74],[1,.245],[.77,.036]].map(([x,z])=>j(x*k,M,A+z*T)));e.surface(w,(M,A)=>A===4||A===0||A===8?w0:A===3||A===5?x0:[x0,Y0,w0,ct,Y0,Z0,X0][M]);for(let M=0;M<y.length-1;M++)for(const A of[-1,1]){const T=([k,x,z,S])=>[A*S*.86,k,x+z*.731];t.beam(T(y[M]),T(y[M+1]),.029,w0)}t.tube(0,2.762,2.937,.055,1.28,x0,8),a.tube(0,2.762,3.598,.047,.062,s0(16731931,5),8)})}function di(o,e,t,a){const s=be(e,t,a);s(2.12*o,.322,0,[0,0,0],()=>{t.barrel(0,0,[[-5.75,.126],[-3.7,.64],[-2.53,.798],[1.84,.937],[3.97,.932]],w0,24),e.fair([[-6.61,.072,.01,.234,.27,-o*.75],[-4.07,.57,-.412,.618,.42,-o*.31],[-2.66,.821,-.622,.856,.32,-o*.103],[-1.8,.82,-.637,.91,.27,0]],(f,u)=>u===2?Y0:u===4||u===0?ct:Z0),t.barrel(0,0,[[-2.19,.86],[-1.67,.986],[.09,1.021]],(f,u)=>u%4===1?x0:w0,24);for(let f=0;f<12;f++){const u=f*Z/12;s(0,0,0,[0,0,u],()=>{t.tube(0,.981,-.907,.071,1.66,f%3?oe:x0,8),t.box(.17,.968,-.773,.083,.083,1.4,x0)})}for(let f=0;f<6;f++)t.barrel(0,0,[[-1.69+f*.292,1.044],[-1.631+f*.292,1.044]],f%2?x0:w0,24,!1);e.barrel(0,0,[[-.03,1.025],[.168,1.122],[.643,1.122],[.666,1.111],[.92,1.11],[.94,1.09],[2.254,1.08],[2.39,.987]],(f,u)=>f===1||f===3?ct:f<0||u<0?w0:u%6===0?Z0:Y0,24);for(let f=0;f<8;f++)s(0,0,0,[0,0,Z*f/8],()=>{t.box(0,1.087,1.522,.067,.043,1.43,x0),t.box(.166,1.054,1.986,.11,.078,.4,X0)});t.barrel(0,0,[[2.39,1],[2.48,1.095],[2.66,1.091],[2.752,.94],[3.29,.91],[3.66,.938],[3.81,1.053],[4.052,1.087],[4.174,1.046],[4.22,.918],[4.189,.799]],(f,u)=>[oe,x0,w0,X0,w0,x0,u%4?x0:Z0,oe,x0,X0][f],32);for(let f=0;f<20;f++)s(0,0,0,[0,0,Z*f/20],()=>{t.box(0,.971,3.219,.143,.147,1.173,f%3?w0:Z0,[0,0,-.1]),t.tube(.073,1.023,3.213,.036,1.103,f%4?oe:$t,7),t.box(.043,1.051,3.913,.167,.088,.34,f%4?x0:Y0),t.box(-.039,1.084,2.556,.087,.067,.142,oe),f%3===0&&t.hose([[-.02,1.05,2.611],[-.12,1.09,2.825],[-.17,1.025,3.371],[-.067,1.112,3.71],[0,1.056,3.87]],.039,f%2?9723951:x0,6,8),f%2===0&&a.box(.181,.946,3.521,.029,.034,.232,s0(16746300,2.31))});for(let f=0;f<3;f++)t.tube(0,0,2.934+f*.249,.973,.043,f===2?oe:x0,28)})}function ui(o,e,t){const a=new D0;a.position.set(2.12*t,.322,4.026),o.add(a);const s=new e0(2.89),f=new e0;s.barrel(0,0,[[-.13,.922],[.441,.948],[1.083,.804],[1.108,.739],[.746,.625]],w0,40);for(let u=0;u<20;u++){const m=u*Z/20;s.at(0,0,0,[0,0,m],()=>{const l=[[0,.987,.147],[.269,1.052,.161],[.582,.963,.144],[1.018,.861,.119],[1.14,.814,.09]].map(([r,i,n])=>[j(n,i-.054,r),j(n-.014,i,r),j(0,i+.026,r),j(-n+.014,i,r),j(-n,i-.054,r),j(-n,i-.114,r),j(n,i-.114,r)]);s.skin(l,(r,i)=>i===1||i===2?r===3?9995113:u%4?5066838:7763577:i===-1?oe:w0),s.box(.083,.995,.283,.055,.097,.172,oe),s.beam([-.02,1.035,.28],[-.02,.913,.918],.041,u%3?x0:12948830,.04,6)})}return M1(f,0,0,1.105,.756,.676,!0),s.mesh(a,e.bell),f.mesh(a,e.arc,!1),a}function hi(o,e,t,a,s,f){const u=ot(128,128,l=>{const r=l.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"white"),r.addColorStop(.24,"#ffffff90"),r.addColorStop(.52,"#ffffff24"),r.addColorStop(1,"#ffffff00"),l.fillStyle=r,l.fillRect(0,0,128,128)}),m=new nr(new rr({map:u,color:f,blending:_e,depthWrite:!1}));return m.position.set(e,t,a),m.scale.set(s,s,1),o.add(m),m}function pi(o,e){const t=new e0(6.4),a=new e0(4.3),s=new e0,f=li("07");t.fair([[-10.22,.18,-.29,-.083,.22],[-8.74,.54,-.398,.184],[-6.12,.986,-.586,.423],[-3.6,1.26,-.77,.628],[-1.63,1.366,-.872,.776],[1.19,1.34,-.957,.785],[3.396,1.24,-.767,.526],[4.67,.941,-.542,.305],[4.91,.74,-.41,.2]],(n,c)=>(n===2||n===3)&&c===2?null:n===0?w0:c===4||c===0?ct:c===2?Y0:c===6?x0:Z0),t.box(0,.118,-3.73,1.83,.176,4.67,X0);for(const n of[-1,1])t.fair([[-6.132,.067,.187,.449,0,n*.541],[-4.711,.185,.222,.61,0,n*.693],[-3.517,.223,.224,.662,0,n*.805],[-1.614,.298,.24,.782,0,n*.814]],Z0,.62,12);t.box(0,.449,-1.755,1.656,.577,.287,w0),t.fair([[-2.13,.829,.36,1.21],[-.36,.846,.532,1.314],[.76,.72,.511,1.01],[2.52,.588,.34,.844],[4.04,.476,.247,.53]],(n,c)=>c===2?Y0:c%2?Z0:w0),t.fair([[-9.31,.074,.067,.083],[-6.09,.162,.415,.488],[-5.5,.18,.453,.541]],ct);for(let n=0;n<14;n++){const c=n/14;a.box(0,1.063-.242*c,1.012+1.81*c,.73-.14*c,.058,.093,n%4?w0:x0,[.31,0,0])}const u=[],m=[];for(const n of[-1,1]){fi(n,t,a,s,o,e,f),di(n,t,a,s);const c=ui(o,e,n);m.push(c),u.push(hi(c,0,0,1.2,3.55,4954349));for(let p=0;p<7;p++){const h=2.69+p*.209,b=.826-(h-2.69)*.19;a.box(.512*n,b,h,.173,.066,.097,p%3===1?oe:w0,[.19,0,0]),a.box(.376*n,b+.018,h,.021,.059,.202,x0,[.19,0,0])}for(let p=0;p<4;p++){const h=(.664+.079*p)*n;a.beam([h,1.019,-1.32],[h,.843,2.93],.043,p===2?$t:w0,.052,7),a.beam([h,.843,2.93],[h,.337,4.01],.043,p===2?$t:x0,.052,7)}a.box(.414*n,-.14,4.731,.744,.453,.6,X0);for(let p=0;p<4;p++)s.box((.194+p*.147)*n,-.131,5.04,.078,.144,.024,s0(16761982,p===0?1.7:.52));for(let p=0;p<3;p++){const h=.82+p*.127;a.tube(h*n,.907-p*.083,1.522,.063,3.929,p===1?$t:x0,8);for(let b=0;b<5;b++)a.tube(h*n,.907-p*.083,.133+b*.687,.089,.153,w0,8)}a.tube(.954*n,.412,-5.05,.091,2.81,x0),a.tube(.954*n,.412,-6.73,.054,1.5,w0,8);for(let p=0;p<3;p++)a.box(n*.938,.52,-5.67+p*.22,.216,.12,.095,oe)}for(const n of[-1,1]){const c=n===1?0:.149;for(let p=0;p<(n===1?3:2);p++){const h=.029*p;a.hose([[n*.814,.756+h,-.026],[n*1.038,.944+h,.602],[n*1.072,1.046+h,1.161+c],[n*1.199,.901+h,1.981],[n*.946,.802+h,2.813],[n*.684,.678+h,3.274],[n*.516,.504+h,3.94]],.027,p===0?ii:p===1?w0:x0,6,15)}for(const p of[1.12,1.82,2.88,3.07])a.box(n*(p>2?.834:1.054),p>2?.86:1.04,p,.198,.08,.05,Z0,[.17,0,n*.17]);for(let p=0;p<4;p++){const h=1.16+p*.235,b=n*(2.21+p*.023);a.box(b,1.422-.009*p,h,.094,.037,.151,p===2?$t:X0,[0,0,-.11*n]),a.box(b,1.443-.009*p,h+.045,.06,.013,.036,oe)}}const{canopy:l,windshield:r}=ni(o,e),i=ri(a,o);return t.mesh(o,e.enamel),a.mesh(o,e.iron),s.mesh(o,e.lights,!1),{canopy:l,windshield:r,jets:u,outlets:m,verniers:i}}const mi=j();function vi(o){const e=new DataView(o),t=new Va,a={};let s=0;for(const f of $r()){const{type:u,side:m,fine:l}=f,r=Gr(f,t),i=e.getUint32(s,!0);if(i!==r.attributes.position.count)throw Error("Rebake defense lighting for "+u);s+=4,r.setAttribute("access",new Xt(new Uint8Array(o,s,i),1,!0)),s+=i,ka(u)&&(r.setAttribute("returnLight",new Xt(new Uint8Array(o,s,i*3),3,!0)),s+=3*i);const n=a[u+m]??={type:u,side:m};n[l?"near":"far"]=r,l&&ka(u)&&(n.shell=Kr(r))}return a}function xi(o,e,t,a,s,f,u,m){const l=Array.from({length:6},()=>new Jt),r=Math.min(a.shadowSize,2048),i=new Map,n=ha(r,3270,13900,s),c={...t.shared,bursts:{value:l},silhouette:{value:n.map},fleetLight:{value:new F0},pitch:{value:1/r},shadowPixel:{value:2.91}},p=In(e,s,o,u,c),h=a1(c,!0),b=a1(c),d=a1(c,!1,!0),v=new D0;o.add(v);const g=new e0(5);for(const N of[-1,1])Te(g,0,N*4.45,0,1.41,1.21);for(let N=0;N<g.p.length;N+=3){const $=Math.abs(g.p[N]),Q=g.p[N+2];g.p[N+1]+=mo($,Q)+.032,mi.set(-(mo($+.01,Q)-mo($-.01,Q))*50*Math.sign(g.p[N]),1,-(mo($,Q+.01)-mo($,Q-.01))*50).normalize().toArray(g.n,N)}const y=g.mesh(m,b,!1),w=new yo(Hr(b),b,6);w.frustumCulled=!1,w.instanceMatrix.setUsage(Re),v.add(w);const M=[w],A={};let T=0;for(const[N,$]of Object.entries(f)){if(ka($.type))continue;const Q=[],Y=["mount","battery"].includes($.type);for(const U of Y?[!0]:[!1,!0]){const W=U?$.near:$.far,J=new yo(W,Y||!U?b:d,156);U&&!Y&&(p.add(J),J.userData.tile=T++),J.instanceMatrix.setUsage(Re),J.frustumCulled=!1,v.add(J),Q.push(J),M.push(J)}A[N]=Q}const k=[],x=new F0,z=j(1,1,1),S=j(),R=j(),D=Bn(),E=On(o,t.noise.value,[]),P=Zr(o,t.noise.value,b),_=[];function B(N){const $=N.type+N.side,Q=f[$];let Y=h;if(N.giant){const W=$+(N.surface?"port":"orbit");let J=i.get(W);if(!J){const H=N.type==="carrier"?2750:713,K=N.type==="carrier"?r:Math.min(r,1536),G=ha(K,H,5*H,s),X=new U0(Q.near,h);X.castShadow=!0;const a0=new D0;a0.add(X),G.draw(e,a0,j(),u.clone().applyQuaternion(N.inv)),J={map:G,res:K,width:H},i.set(W,J)}const{map:o0,res:t0,width:q0}=J;Y=a1({...c,silhouette:{value:o0.map},fleetLight:{value:new F0},pitch:{value:1/t0},shadowPixel:{value:1.87*q0/t0}},!0),N.type==="carrier"&&(Y.defines.CARRIER_BAY=1),Y.userData.shadow=o0.matrix}const U=new U0(Q.near,Y);return U.quaternion.copy(N.q),U.castShadow=!0,U.userData.ref=N,v.add(U),_.push(U),U}function L(){for(const N of _)v.remove(N),N.material!==h&&N.material.dispose();_.length=0}const I=new D0,O=[];function C(N){let $=0;for(const Q of _){const Y=Q.userData.ref;if(Y.death||N.distanceToSquared(Y.p)>(Y.radius+5310)**2)continue;let U=O[$++];U||(U=new U0(Q.geometry,h),O.push(U),U.castShadow=!0,I.add(U)),U.geometry=f[Y.type+Y.side].far??Q.geometry,U.position.copy(Y.p),U.quaternion.copy(Y.q),U.visible=!0}for(;$<O.length;$++)O[$].visible=!1;n.draw(e,I,N,u)}const F=j(1e5,0,0);let q=-1;function V(N,$){y.visible=!0;const Q=N.pilot.p;for(;_.length<N.vessels.length;)B(N.vessels[_.length]);D.set($,o);for(const U of _){const W=U.userData.ref,J=Q.distanceTo(W.p);if(U.visible=(!W.death||W.breaking)&&J<21500,!U.visible)continue;const o0=f[W.type+W.side],t0=W.type==="carrier"?4050:W.type==="frigate"?2200:1550;U.geometry=J<t0?o0.near:o0.far??o0.near,U.position.copy(W.p),U.quaternion.copy(W.q),U.updateWorldMatrix(!0,!1),W.giant&&U.material.uniforms.fleetLight.value.copy(U.matrixWorld).invert().premultiply(U.material.userData.shadow)}(Math.abs(N.time-q)>.23||F.distanceToSquared(Q)>365**2)&&(q=N.time,C(F.copy(Q))),c.fleetLight.value.copy(o.matrixWorld).invert().premultiply(n.matrix);for(const U of M)U.count=0;p.begin();const Y=Math.min(542,148*$.projectionMatrix.elements[5])**2;for(const U of N.units){if(U===N.pilot||!m0(U)||!U.airborne&&U.type!=="battery")continue;const W=Q.distanceToSquared(U.p);if(W>10400**2)continue;const J=!!U.airborne&&W<Y&&D.visible(U.p),o0=A[U.type+U.side][Number(J)];if(J&&p.assign(U,o0.count,o0.userData.tile),o0.setMatrixAt(o0.count++,x.compose(U.p,U.q,z)),U.takeoff!=null&&W<1510**2){const t0=1-n0.smoothstep(N.time-U.takeoff,6.63,8.35);t0>0&&w.setMatrixAt(w.count++,x.compose(U.p,U.q,S.set(1,t0,1)))}}for(const U of N.guns){if(U.parent.death||Q.distanceToSquared(U.p)>5200**2)continue;const W=A["mount"+U.parent.side][0];W.setMatrixAt(W.count++,x.compose(U.p,U.q,S.setScalar(U.scale)))}for(const U of M)U.visible=U.count>0,U.count&&(U.instanceMatrix.clearUpdateRanges(),U.instanceMatrix.addUpdateRange(0,U.count*16),U.instanceMatrix.needsUpdate=!0);p.draw(),k.length=0;for(const U of N.blasts)U.live&&(U.energy=U.size*U.size*Math.exp(-4*U.age/U.ttl),U.power=U.energy/(100+U.p.distanceToSquared(Q)),k.push(U));k.sort((U,W)=>W.power-U.power);for(let U=0;U<6;U++){const W=k[U];if(!W){l[U].w=0;continue}R.copy(W.p).applyMatrix4(o.matrixWorld),l[U].set(R.x,R.y,R.z,W.energy*1.61)}t.shared.flashLight.value.copy(l[0]),t.shared.occlusion.value=Xr(N,u)?.052:1,R.set(N.fired%2?-5:5,.43,-3.11).applyQuaternion(N.pilot.q).applyQuaternion(o.quaternion),t.shared.ionLight.value.set(R.x,R.y,R.z,N.flash*136),E(N),P(N)}return{reset:L,update:V,badge:y}}const{sin:B0,cos:gt,min:Ft,max:ps,abs:Ut}=Math,{lerp:_o,clamp:J1,smoothstep:Ee}=n0,Xa=j(0,1,0),Vt=j(0,0,-1),bi=j(),Be=j(),j0=j(),we=j(),ea=j(),io=j(),yt=j(),he=j(),ms=j(),gi=new F0,wt=new M0,vs=new M0,lo=(o,e)=>o.setFromRotationMatrix(gi.lookAt(bi,e,Xa)),co=Qe.clone().multiply(new M0().setFromAxisAngle(Xa,Math.PI)),ta=ke(0,0,-5500),Eo=o=>o%3===2?"heavy":"interceptor",xs=o=>_o(218,319,Ee(o,1800,14e3));class yi extends oi{constructor(e,t,a,s){super(t),this.route=e,this.library=a,this.units=[],this.bySide=[[],[]],this.craft=[],this.vessels=[],this.wings=[],this.nodes=[],this.relays=[],this.carriers=[],this.guns=[],this.marker=j(),this.stage=0,this.phase="FLIGHT DECK",this.complete=!1,this.offset=0,this.transfer=0,this.entry=0,this.end=0,this.runwayLaunches=0,this.pilot=this.unit("player",0,j()),this.pilot.airborne=!0;for(const[f,u,m]of[[0,0,0],[-3140,420,-1940],[3480,-710,-2790]])this.carriers.push(this.unit("carrier",0,ke(f,u,m),Qe));this.home=this.carriers[0],this.enemyCarrier=this.unit("carrier",1,ke(-1760,420,-10500),co);for(const[f,u,m]of[[-1270,268,-3680],[1160,-181,-4020],[1870,830,-5100],[-4270,-690,-5100],[-560,940,-2820],[4590,174,-4610]])this.unit("frigate",0,ke(f,u,m),Qe);for(const[f,u,m]of[[-2410,117,-7210],[1810,460,-7130],[3280,-638,-7960],[-960,-580,-7410]])this.unit("frigate",1,ke(f,u,m),co);for(const[f,u,m]of[[-685,-105,-3390],[734,300,-3700]])this.unit("special",0,ke(f,u,m),Qe);for(const[f,u,m]of[[-250,98,-6310],[986,-298,-6770]])this.relays.push(this.unit("special",1,ke(f,u,m),co));for(let f=0;f<12;f++){const u=this.carriers[f%3],m=this.squad(0,!1);for(let l=0;l<5;l++){const r=(l%2?1:-1)*(l===0?0:Math.ceil(l/2)),i=f<3,n=i?u.p:ke((f%2?1:-1)*(480+(f-3)*227),B0(f*5)*451,-3320-f%4*359),c=j(r*(i?32:62),i?5+Ut(r)*4:this.rng(-54,54),i?l1-182+Ut(r)*55:l*63);f===0&&l===0&&(c.z-=79);const p=this.member(m,Eo(l+f),c.applyQuaternion(Qe).add(n),Qe);p.velocity.set(0,0,-(i?112:224)).applyQuaternion(Qe),i&&(p.launch=u,p.launchSpeed=112),f===0&&l>0&&(p.escort=l)}}for(let f=0;f<8;f++){const u=this.squad(1,!1),m=(f%2?1:-1)*(f*251+93);for(let l=0;l<5;l++){const r=ke(m+(l-2)*53,193*B0(f*2)+this.rng(-49,49),-5720-f%3*471-l*83);this.member(u,Eo(f+l+1),r,co).velocity.set(0,0,147).applyQuaternion(Qe)}}for(let f=0;f<2;f++){const u=this.squad(1,!1);for(let m=0;m<4;m++){const l=j((m-1.5)*31,3+5*(m%2),l1-m*31).applyQuaternion(co).add(this.enemyCarrier.p),r=this.member(u,Eo(m+f),l,co);r.launch=this.enemyCarrier,r.launchSpeed=138,r.release=5.5+f*7,r.waiting=!0}}this.launch(s),this.directives()}unit(e,t,a,s=new M0){const[f,u,m]=kr[e],r={id:this.units.length,type:e,side:t,p:a,q:s.clone(),inv:s.clone().invert(),velocity:j(),origin:a.clone(),radius:f,hp:u,maxHp:u,speed:m,name:Mr[e]?.[t]??"PILOT",death:0,grace:0,field:0,seed:this.rng(0,Z),next:this.rng(),nextTarget:0,ports:[],exhausts:O1(e,t)};r.giant=e==="carrier"||e==="frigate",r.shell=this.library?.[e+t]?.shell,(r.giant||e==="special"||e==="node")&&this.vessels.push(r);for(const i of Ga(e,t)){const n={parent:r,p:j(),q:s.clone(),offset:i,scale:e==="carrier"?2.55:e==="battery"?1.19:1,next:this.rng(.4,3.8),track:this.rng(),target:null};r.ports.push(n),this.guns.push(n)}return this.units.push(r),this.bySide[t].push(r),r}squad(e,t){const a={id:this.wings.length,side:e,surface:t,ships:[],target:null,goal:j(),at:this.rng(),phase:this.rng(0,Z)};return this.wings.push(a),a}member(e,t,a,s){const f=this.unit(t,e.side,a,s);return f.slot=e.ships.length,f.wing=e,f.surface=e.surface,f.airborne=!0,f.breakUntil=0,f.roll=0,f.evasion=0,f.nextRoll=this.rng(4,12),f.intent=j(0,0,-1).applyQuaternion(f.q),f.command=f.speed,f.rethink=this.rng(0,.147),e.ships.push(f),this.craft.push(f),f}setPose(e){e.spin.setScalar(0),e.vector.setScalar(0),e.bank=e.kick=e.boost=e.jolt=0,e.jet=e.airbrake=e.drifting=!1,e.throttle=.86,e.lever=1,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}launch(e){let t=this.stage>=2?this.forwardBase:null;m0(t)||(t=this.carriers.find(m0)),(!t||this.stage>=2&&!t.surface)&&(t=this.stage>=2?this.deployBase():this.unit("carrier",0,ke(0,920,1350),Qe),t.surface||this.carriers.push(t));const a=this.pilot;a.death=0,a.hp=100,a.grace=this.time+6,this.shield=100,this.lastHurt=-10,this.home=t,a.p.set(0,0,l1).applyQuaternion(t.q).add(t.p),a.q.copy(t.q),a.velocity.set(0,0,-63).applyQuaternion(a.q).add(t.velocity),this.respawn=0,this.target=null,this.damage=0,this.transfer=0,this.pullUp=!1,this.setPose(e)}deployBase(){const e=new M0().setFromEuler(new _a(-.127,-.143,0,"YXZ")),t=this.unit("carrier",0,j(-1180,1660,10100),e);return t.surface=!0,this.forwardBase=t,t}join(e){if(this.respawn||this.complete||this.inBay)return;const t=this.pilot;this.stage===0&&t.p.distanceTo(ta)>7400&&t.p.copy(ke(0,0,-3510)),this.stage===2&&t.p.distanceTo(re)>13e3&&t.p.copy(re),this.stage===1&&e.altitude<2800&&t.p.distanceTo(re)>19900&&t.p.copy(ke(0,0,-3510)),j0.subVectors(this.marker,t.p).normalize(),lo(t.q,j0),t.velocity.copy(j0).multiplyScalar(Ft(t.velocity.length(),xs(e.altitude))),this.setPose(e)}beginDrop(){this.stage=1,this.entry=this.time,this.marker.copy(re);for(const e of this.wings)if(!e.side&&e.id%3!==1){e.diving=!0,e.target=null;for(const t of e.ships)t.target=null,t.breakUntil=0}for(const[e,t,a]of Xs){const s=this.unit("node",1,j(t,vo(t,a)+118,a));s.name=e,s.surface=!0,this.nodes.push(s)}for(const[e,t]of Zs)this.unit("battery",1,j(e,vo(e,t)+25,t)).surface=!0}beginCity(){this.stage=2,this.arrival=this.time;const e=this.deployBase();for(let t=0;t<6;t++){const a=this.squad(1,!0),s=(t%2?1:-1)*(920+598*t);t<2&&(a.intercept=this.time+19+t*4);for(let f=0;f<5;f++){const u=t<2?j(s+(f-2)*74,2310+t*870+f*76,1530+f*188+433*t):j(s+(f-2)*72,this.rng(3600,4300)+t*600+f*95,-2750+603*t+this.rng(-111,111)),m=this.member(a,Eo(f+t),u,lo(wt,j0.subVectors(re,u)));m.velocity.set(0,0,-310).applyQuaternion(m.q)}}for(let t=0;t<6;t++){const a=this.squad(1,!0);for(let s=0;s<3;s++){const f=this.member(a,"jet",j($a+(s-1)*22,0,-1940+73*s),wt.setFromAxisAngle(Xa,Math.PI));f.takeoff=this.time+t*12.7+s*1.38,f.waiting=t>0,f.p.y=vo(f.p.x,f.p.z)+10.59}}for(let t=0;t<3;t++){const a=this.squad(0,!0);for(let s=0;s<4;s++){const f=j((s-1.5)*31,5+4*(s%2),l1-s*52).applyQuaternion(e.q).add(e.p),u=this.member(a,t===0?"jet":Eo(s),f,e.q);u.launch=e,u.launchSpeed=104,u.release=this.time+t*9,u.waiting=t>0}}}get enemies(){return this.bySide[1].filter(m0).length}directives(){this.stage===0&&this.intercepts>=16&&!this.relays.some(m0)&&this.beginDrop(),this.stage===1&&this.pilot.p.distanceTo(re)<13200&&this.beginCity();const e=this.pilot.p;he.subVectors(e,this.home.p).applyQuaternion(this.home.inv),this.inBay=he.z>Ma&&he.z<-1460&&Ut(he.x)<189&&Ut(he.y)<88;let t=null,a=1/0;if(this.stage!==1){let f=this.stage===0?this.relays:this.nodes;this.stage===0&&!f.some(m0)&&(f=this.craft);for(const u of f){if(!m0(u)||!u.side)continue;const m=e.distanceToSquared(u.p)*(this.priority===u?.69:1);m<a&&(t=u,a=m)}}this.priority=t,this.marker.copy(t?.p??re),t?.type==="node"&&(this.marker.y+=67),this.phase=this.inBay?"CARRIER LAUNCH":this.stage===0?"ORBITAL INTERCEPT":this.stage===1?"ATMOSPHERIC ENTRY":"HARBOR ASSAULT",this.stage===2&&!t&&(this.end||(this.end=this.time+3.85),this.phase="HARBOR SECURED",this.time>=this.end&&!this.respawn&&(this.complete=!0));const s=this.stage===0?e.distanceTo(ta)>7400:this.stage===2?e.distanceTo(re)>13e3:j0.subVectors(re,e).normalize().dot(yt.copy(Vt).applyQuaternion(this.pilot.q))<.88;this.offset=s&&!this.respawn?1e3:0}selectTarget(e,t=null,a=null){let s=null,f=1/0;const u=e.surface??!1,m=e.type==="battery",l=a?a.p:e.p;a&&yt.set(Math.sign(a.offset.x),0,0).applyQuaternion(e.q);for(const r of this.bySide[1-e.side]){if(!m0(r))continue;if(r===this.pilot){if(this.time<r.grace)continue;if(t){let c=0;for(const p of this.wings)p!==t&&p.target===r&&m0(p.leader)&&c++;if(c>=2)continue}}if(r!==this.pilot&&!!r.surface!==u)continue;j0.subVectors(r.p,l);const i=j0.length();if(!i||i>(a?m?2850:8400:11500)||a&&!m&&j0.dot(yt)<-.14*i||m&&j0.y<0||t&&r.giant&&i<1400)continue;const n=i*(r.giant?a?.84:2.6:r.type==="special"?1.3:r.type==="node"?4.6:1)*(r===this.pilot?a?1.38:.91:1)*this.rng(.75,1.29);n<f&&(f=n,s=r)}return s}controlWing(e){const t=e.ships.find(m0);if(!t)return;if(e.leader=t,e.diving&&t.p.distanceTo(re)<4200){e.diving=!1,e.surface=!0;for(const s of e.ships)s.surface=!0}if(e.diving)return;if(e.intercept&&this.time<e.intercept&&m0(this.pilot)){e.target=this.pilot,e.goal.copy(this.pilot.p);return}const a=this.time;if((!m0(e.target)||a>e.at)&&(e.target=this.selectTarget(t,e),e.at=a+this.rng(3.8,7.35)),m0(e.target))e.goal.copy(e.target.p);else{const s=.184*a+e.phase;e.goal.set(2110*gt(s),B0(s*2)*470,2310*B0(s)),e.surface?e.goal.add(ea.set(-580,820,-400)):e.goal.add(ta)}}decide(e){const t=e.wing,a=this.time,s=t.phase+a*.93-e.slot*.38,f=e.slot%2?1:-1,u=1+Ut(e.slot-1)*.52,m=t.leader;if(t.diving){const n=Ee(e.p.distanceTo(re),2500,10700);Be.copy(re).add(ea.set((t.id-5.5)*275+B0(s)*90,e.slot*61+270*B0(s*.41),-800+311*gt(t.phase))),e.command=_o(e.speed,3020,n)}else{t.intercept>a&&m0(this.pilot)?e.target=this.pilot:(!m0(e.target)||e.nextTarget<a)&&(e.target=m0(t.target)&&this.rng()<.71?t.target:this.selectTarget(e,t),e.nextTarget=a+this.rng(1.12,4.7));const n=e.target,c=m0(n)?n.p.distanceTo(e.p):8e3;c<(n?.giant?n.radius:n?.airborne?112:200)&&a>e.breakUntil+.45&&(e.breakUntil=a+this.rng(1.4,3.2),this.rng()<.42&&(e.nextRoll=a)),Be.copy(t.goal),m0(n)&&Be.copy(n.p).addScaledVector(n.velocity,Ft(1,c/1210));const p=u*Ee(c,150,1e3);Be.x+=p*(f*145+89*gt(s)),Be.y+=p*(121*B0(s)+65*gt(a*.69+e.seed)),Be.z+=p*113*B0(s*.74);const h=m0(m)&&m!==e?m.p.distanceTo(e.p):0;if(h>0){j0.set(f*(52+20*e.slot),27*B0(s)+f*21,47+39*e.slot).applyQuaternion(m.q).add(m.p),j0.addScaledVector(m.velocity,.74);const b=.18*Ee(c,380,1200)+.81*Ee(h,350,1320);Be.lerp(j0,b)}e.command=e.speed*(1+.22*Ee(h,380,980)+.05*B0(s*.66)),a<e.breakUntil&&(Be.set(f*330,170*B0(e.seed)+110,-427).applyQuaternion(e.q).add(e.p),e.command*=1.23)}const r=e.intent.subVectors(Be,e.p).normalize();we.copy(e.p).addScaledVector(e.velocity,.93);for(const n of this.vessels)if(n.giant&&m0(n)&&n.p.distanceToSquared(we)<(n.radius+480)**2){he.subVectors(we,n.p).applyQuaternion(n.inv);const c=n.type==="carrier";he.z-=J1(he.z,c?-2340:-456,c?2280:448),he.y*=c?1.86:2.1;const p=c?n.side?1230:942:n.side?398:315,h=he.length();h<p&&(he.y*=1.7,r.addScaledVector(he.normalize().applyQuaternion(n.q),2.62*(1-h/p)))}for(const n of this.craft){if(n===e||!m0(n)||Math.abs(e.p.x-n.p.x)>87)continue;const c=e.p.distanceToSquared(n.p);c<7200&&r.addScaledVector(ms.subVectors(e.p,n.p),27/(34+c))}if(e.surface||e.p.y<2300){const n=we.x<-4260?174:Ut(we.x)<2400&&we.z<-850?667:363;we.y<n&&(r.y+=J1((n-we.y)/150,0,2.7)),we.y>2290&&(r.y-=.57),we.z<-4340&&(r.z+=1.8),we.x>2840&&(r.x-=1.86),we.x<-5900&&(r.x+=1.75)}r.normalize();const i=yt.set(1,0,0).applyQuaternion(e.q);e.bank=J1(-r.dot(i)*2.1+.29*B0(s),-1.3,1.3),a>e.nextRoll&&(e.evasion=a,e.nextRoll=a+this.rng(9,21))}updateCraft(e,t){const a=this.time;if(e.launch)if(e.launch.death){if(e.launch=null,e.waiting){e.death=a;return}}else{if(e.release&&e.release>a)return;e.waiting&&(e.p.copy(e.origin).add(ms.subVectors(e.launch.p,e.launch.origin)),e.waiting=!1),e.launchSpeed=Ft(277,e.launchSpeed+t*98),e.velocity.set(0,0,-e.launchSpeed).applyQuaternion(e.q).add(e.launch.velocity),e.p.addScaledVector(e.velocity,t),he.subVectors(e.p,e.launch.p).applyQuaternion(e.launch.inv).z<Ma-265&&(e.launch=null,e.rethink=0);return}if(e.takeoff!=null){const m=a-e.takeoff;if(m<0)return;e.waiting=!1;const l=ps(0,m-6.32),r=Ft(8.42,m);e.velocity.set(0,Ft(121,l*35),r*24.2),e.p.z+=e.velocity.z*t,e.p.y=vo(e.p.x,e.p.z)+10.59+17.5*l*l,lo(e.q,j0.set(0,Ee(m,5.7,8.62)*.61,1)),m>9.68&&(e.takeoff=null,this.runwayLaunches++,e.rethink=0);return}if(a>=e.rethink&&(this.decide(e),e.rethink=a+this.rng(.089,.153)),e.escort&&m0(this.pilot)&&!this.inBay&&a>e.breakUntil){const m=this.pilot,l=e.escort>2?1.82:1,r=a*.59+e.escort*1.73,i=e.escort%2?1:-1,n=ea.set(i*(50+14*B0(r))*l,9+14*gt(r*.77)*l,-(80+31*B0(r*.59))*l);n.applyQuaternion(m.q).add(m.p),this.stage===2&&(e.surface=!0,n.y=Math.max(266,n.y));const c=Be.subVectors(n,e.p);if(c.length()<6400||e.wing.diving){const h=j0.copy(m.velocity).addScaledVector(c,1.66),b=Math.max(351,m.velocity.length()*1.36+135),d=Ze(this.stage===1?6.7:3.8,t);e.velocity.lerp(h.clampLength(70,b),d);const v=e.escort>2?.37*B0(r):.19*B0(r);lo(wt,e.velocity).multiply(vs.setFromAxisAngle(Vt,v)),e.q.slerp(wt,Ze(4.7,t)),e.p.addScaledVector(e.velocity,t),e.p.y<800&&this.plan.obstructed(e.p.x,e.p.y,e.p.z,5)&&this.destroy(e),this.fireCraft(e);return}}const s=e.evasion&&a<e.evasion+1.37?Z*Ee(a-e.evasion,0,1.37):0;e.roll+=((e.bank||0)-e.roll)*Ze(4.26,t),lo(wt,e.intent).multiply(vs.setFromAxisAngle(Vt,-(e.roll+s)));const f=e.type==="heavy"?1.06:e.type==="jet"?1.29:1.56;e.q.rotateTowards(wt,t*(s?5.71:f));const u=_o(e.velocity.length(),e.command,Ze(e.command>680?1.8:2.74,t));if(e.velocity.lerp(j0.copy(Vt).applyQuaternion(e.q).multiplyScalar(u),Ze(7.95,t)).setLength(u),e.p.addScaledVector(e.velocity,t),e.surface){const m=Ut(e.p.x)<2400&&e.p.z<-850?510:141;e.p.y<m&&e.velocity.y<0&&(e.velocity.y*=.71),e.p.y=ps(e.p.y,m)}this.fireCraft(e)}fireCraft(e){const t=this.time;t>=e.next&&m0(e.target)&&!e.wing.diving&&(j0.subVectors(e.target.p,e.p),j0.length()<(e.type==="heavy"?2400:1880)&&j0.normalize().dot(yt.copy(Vt).applyQuaternion(e.q))>.72?(io.copy(e.target.p),this.pulse(e,e.p,e.target,io,e.type==="heavy"&&e.target.giant),e.salvo=(e.salvo??0)+1,e.next=t+(e.salvo%4?this.rng(.173,.309):this.rng(.65,1.63))):e.next=t+.13)}shipMove(e,t){if(e.type==="node")return;const a=this.time;if(e.type==="special"){const s=a*.073+e.seed;if(e.side?e.velocity.set(gt(s)*44,B0(s*1.4)*19,gt(s*1.93)*23):e.velocity.set(25*gt(s),9*B0(2*s),-23*Math.exp(-a*.016)).applyQuaternion(e.q),a>e.next){e.next=a+.83;for(const f of this.craft)e.side!==f.side||!m0(f)||e.p.distanceToSquared(f.p)>=1310**2||(e.side?f.field=a+1.41:f.hp=Ft(f.maxHp,f.hp+2))}}else{const f=(e.surface?0:e.side?.16:1)*Math.exp(-a*(e.type==="carrier"?.016:.027));e.velocity.set(B0(e.seed)*2*f,0,-e.speed*f).applyQuaternion(e.q)}e.p.addScaledVector(e.velocity,t)}gunMove(e,t){const a=e.parent,s=this.time;if(!m0(a))return;e.p.copy(e.offset).applyQuaternion(a.q).add(a.p),s>e.track&&(e.target=this.selectTarget(a,null,e),e.track=s+this.rng(1.32,3.66));const f=e.target;m0(f)?(io.copy(f.p),f.giant||io.addScaledVector(f.velocity,Ft(1.34,e.p.distanceTo(io)/2190)),j0.subVectors(io,e.p).normalize()):j0.set(Math.sign(e.offset.x)*.84,.12,-1).applyQuaternion(a.q).normalize(),lo(wt,j0),e.q.rotateTowards(wt,t*(a.giant?.72:1.46)),m0(f)&&s>e.next&&yt.copy(Vt).applyQuaternion(e.q).dot(j0)>.956&&(bs.copy(e.p).addScaledVector(yt,e.scale*18),this.pulse(a,bs,f,f.p,a.giant&&(!f.airborne||this.rng()<.28)),e.next=s+this.rng(a.giant?1.35:.58,a.giant?3.7:1.43))}advance(e,t,a,s=null){if(this.complete)return;this.tick++,this.time+=t;const f=this.pilot;if(this.respawn)(this.respawn-=t)<1e-7&&this.launch(e);else{const u=f.p.distanceTo(re),m=this.stage>0?Ee(u,4200,11400)*Ee(e.altitude,1140,4650):0,l=j0.subVectors(re,f.p).normalize().dot(yt.copy(Vt).applyQuaternion(f.q)),r=this.transfer=this.inBay?0:m*Ee(l,.79,.96),i=_o(xs(e.altitude),2860,r);Hn(e,t,a,i,_o(1.96,1.34,r)),f.p.subVectors(e.position,this.route.origin).applyQuaternion(this.route.inverse),f.q.multiplyQuaternions(this.route.inverse,e.orientation),f.velocity.copy(e.velocity).applyQuaternion(this.route.inverse);for(const n of this.vessels)if(m0(n)){const c=Qr(n,f);c&&(this.hurt(f,c*115),this.toWorld(e),e.jolt=c)}this.plan.obstructed(f.p.x,f.p.y,f.p.z,5)&&this.destroy(f),this.pullUp=e.clearance<115+e.downrate*1.43&&e.downrate>51}this.directives();for(const u of this.vessels)m0(u)&&this.shipMove(u,t);if(this.tick%12===1)for(const u of this.wings)this.controlWing(u);for(const u of this.craft)u.death||this.updateCraft(u,t);if(this.tick%3===1)for(const u of this.guns)this.gunMove(u,3*t);this.fight(t,a,s)}}const bs=j();function wi(o,e,t,a,s,f,u,m,l,r,i,n){const c=new D0,p=yr(),h=new ir,b=j(),d=Wn(),v=new M0;let g,y,w,M,A,T;c.quaternion.copy(p.rotation);function k(){if(_s(f,wa),f.defense=f.battle=!0,!w){M=Cr(),w=vi(m);const R=f.light.clone().applyQuaternion(p.inverse);A=xi(c,e,t,a,s,w,R,l),T=qr(c,M,e,a,s,R,i),o.add(c)}A.reset(),y=new yi(p,M,w,f),g=null,c.visible=!0,r.gravity(p.rotation),document.body.classList.add("battle","defense")}function x(R,D){let E=null;g&&D.pointer&&(h.setFromCamera(D.pointer,g),E=h.ray,E.origin.applyQuaternion(p.inverse).add(y.pilot.p),E.direction.applyQuaternion(p.inverse));const P=y.fired,_=y.eliminations,B=y.damage,L=y.respawn,I=y.quake;y.advance(f,R,D,E),L&&!y.respawn&&(n(),g=null),y.fired!==P&&u.event("pulse"),(y.eliminations!==_||!L&&y.respawn||y.quake>I)&&u.event("break"),y.damage>B&&(f.jolt=.55,u.event("impact")),y.quake&&(f.jolt=Math.max(f.jolt,y.quake*.54))}function z(R){if(!f.battle){c.visible&&A&&(c.visible=!1,A.badge.visible=!1,r.gravity(null),document.body.classList.remove("battle","defense"),t.shared.flashLight.value.w=t.shared.ionLight.value.w=0,t.shared.occlusion.value=1,d(null));return}c.position.subVectors(p.origin,f.position),c.updateMatrixWorld(),b.copy(R.position).applyQuaternion(p.inverse).add(y.pilot.p),Yr(y,b),R.position.subVectors(b,y.pilot.p).applyQuaternion(c.quaternion),R.updateMatrixWorld(),g=R,A.update(y,R),T.update(y.pilot.p,y),d(y,c,R)}function S(){if(!f.battle)return{};const R=y;return b.copy(f.up).applyQuaternion(v.copy(f.orientation).invert()),{battle:{bank:Math.atan2(b.x,b.y),transfer:R.transfer,time:R.time,phase:R.phase,stage:R.stage,remaining:R.enemies,complete:R.complete,throttle:f.lever,jet:f.jet,drift:f.drifting,airbrake:f.airbrake,boost:f.boost,fired:R.fired,hits:R.streak,eliminations:R.eliminations,shield:R.shield,hull:R.pilot.hp,lost:R.lost,respawn:R.respawn,ships:R.vessels.filter(D=>!D.death).length,fighters:R.craft.filter(D=>!D.death&&!D.waiting).length,objective:R.priority?.name,intercepts:R.intercepts,relays:R.relays.map(D=>D.hp),runwayLaunches:R.runwayLaunches,nodes:R.nodes.map(D=>D.hp),buildings:M.buildings}}}return{start:k,step:x,update:z,stats:S,get readout(){return y},get mirror(){return f.battle?T?.mirror:null}}}const Mi=""+new URL("radiance-GXu-c02a.gz",import.meta.url).href;function ki(){const o=[],e=[],t=[];function f(m,l){const r=o.length/3;for(let i=0;i<=38;i++){const n=i/38,c=n*n;for(let p=0;p<=62;p++){const h=p/62,b=h*Math.PI*2;let d,v,g;if(m)if(m===1){const y=2.01+7.22*h,w=-5.31+.941*(y-1.91)+.068*(y-5.5)**2;d=l*(y+c*(.49+3.79*h)),v=-.63-.096*(y-4)+.05*Math.pow(Math.max(0,y-7.2),2),v+=Math.sqrt(c)*4.12+1.63*c,g=w+16.1*c}else{const y=.029+(1.24+c*.96)*Math.sqrt(c);d=l*(9.06+3.9*c)+Math.cos(b)*y,v=-.52+Math.sin(b)*y+.67*c,g=2.57+19.3*c}else{const y=Math.sqrt(c)*3.51+4.32*c;d=y*Math.cos(b)*(1+.43*c),v=-.153+y*Math.sin(b)*(.84-.14*c),g=-11.02+28.47*c}if(o.push(d,v,g),e.push(h,c,m),p<62&&i<38){const y=r+i*63+p;t.push(y,y+1,y+62+1,y+1,y+62+2,y+62+1)}}}}f(0,0);for(const m of[-1,1])f(1,m),f(2,m);const u=new Ve;return u.setAttribute("position",new C0(o,3)),u.setAttribute("flow",new C0(e,3)),u.setIndex(t),u.computeVertexNormals(),u}const Si=`
#include <common>
#include <logdepthbuf_pars_vertex>
uniform float time;
attribute vec3 flow;
varying vec3 coord,eye,n;
void main(){
  coord=flow;
  vec3 p=position;
  float f=flow.y;
  float spin=6.28319*flow.x;
  p.xy+=f*vec2(.21*sin(spin*3.+f*12.-time*11.),.29*cos(spin*4.-f*16.+time*15.));
  n=normalMatrix*normal;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  eye=-mv.xyz;
  gl_Position=projectionMatrix*mv;
  #include <logdepthbuf_vertex>
}`,zi=`
#include <logdepthbuf_pars_fragment>
uniform sampler2D noise;
uniform float heat,time,cabin;
varying vec3 coord,eye,n;
void main(){
  #include <logdepthbuf_fragment>
  float t=coord.y;
  float s=coord.x;
  float mu=abs(dot(normalize(n),normalize(eye)));
  float glancing=.22/(mu+.16);
  float phase=coord.z*.324;
  vec2 uv=vec2(s+phase+t*.013*sin(t*29.+time*24.+s*11.),t*.297-time*.843);
  vec3 coarse=texture2D(noise,uv).rgb;
  vec3 knots=texture2D(noise,vec2(uv.x*6.+coarse.g*.024,uv.y*1.65)).rgb;
  float wisp=texture2D(noise,vec2(uv.x*12.+.162*t,uv.y*.73)).a;
  float rate=.26+.96*coarse.b+1.07*knots.g+.84*wisp;
  float energy=smoothstep(.33,.86,rate*.329)*rate*.79;
  float fall=exp(-t*5.1)*(.31+.69*energy)*(1.-smoothstep(.72,1.,t));
  float band=exp(-t*54.)*1.46+exp(-t*4.)*.92;
  float core=1.-smoothstep(.18,.66,t);
  if(coord.z<.5){
    fall*=mix(1.,.23,smoothstep(.081,.331,t));
    fall*=.58+.76*abs(cos(6.283185*s));
  }else if(coord.z<1.5){
    fall*=smoothstep(0.,.21,s)*(1.-smoothstep(.91,1.,s));
    fall*=1.+.68*energy;
  }else{
    fall*=.69+.55*energy;
  }
  vec3 ember=vec3(2.7,.228,.031);
  vec3 plume=mix(vec3(.297,.076,.251),ember,core*.87+.13*coarse.g);
  vec3 color=plume*(band+.18*energy)+vec3(2.77,1.15,.462)*exp(-t*16.)*energy;
  float glow=glancing*heat*heat*fall*(.92-.34*cabin);
  gl_FragColor=vec4(color*glow,1.);
}`;function Ai(o){const e=new Ve,t=[],a=[],s=d0(672);for(let u=0;u<198;u++){const m=u%2?1:-1,l=s(2.76,9.3),r=s(.5,1.2),i=-4.6+(l-1.91)*.98,n=s(-.68,-.3);t.push(l*m,n,i,l*m,n,i);const c=s();for(let p=0;p<2;p++)a.push(c,r,p)}e.setAttribute("position",new C0(t,3)),e.setAttribute("spin",new C0(a,3));const f=new k0({uniforms:o,transparent:!0,depthWrite:!1,blending:_e,vertexShader:`
 #include <common>
 #include <logdepthbuf_pars_vertex>
 attribute vec3 spin;
 varying vec3 light;
 uniform float time,heat;
 void main(){
   float head=fract(time*(1.94+spin.y*1.64)+spin.x*13.1);
   float t=head+spin.z*(.009+.105*spin.x);
   vec3 velocity=vec3(.36*position.x,2.1+3.75*spin.x,17.9);
   vec3 p=position+t*velocity;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   #include <logdepthbuf_vertex>
   light=vec3(2.8,.48,.046)*(1.-spin.z)*smoothstep(.49,.95,heat)*pow(1.-head,2.)*(.046+pow(spin.x,6.));
 }`,fragmentShader:`
 #include <logdepthbuf_pars_fragment>
 varying vec3 light;
 void main(){
   #include <logdepthbuf_fragment>
   gl_FragColor=vec4(light,1.);
 }`});return new Hs(e,f)}function Ti(o,e){const t={noise:{value:e},time:{value:0},heat:{value:0},cabin:{value:0}},a=new k0({uniforms:t,vertexShader:Si,fragmentShader:zi,transparent:!0,side:Et,forceSinglePass:!0,blending:_e,depthWrite:!1}),s=new U0(ki(),a);return s.add(Ai(t)),o.add(s),s.visible=!1,function(u,m,l){s.visible=u.heat>.071,t.heat.value=u.heat,t.time.value=m,t.cabin.value=l}}const{smoothstep:oa}=n0,_t=j(),aa=j(),Ri=j(),sa=new M0,u1=[[10,$n-1940,-246],[31,89500,-1010],[85,38200,-920],[115,14900,-565],[144,5050,-202],[162,2120,-168],[180,112,0]];function Ci(o,e){for(let t=1;t<u1.length;t++){const[a,s,f]=u1[t-1],[u,m,l]=u1[t];if(o>u&&t!==u1.length-1)continue;const r=u-a,i=P0((o-a)/r,0,1);e.alt=s+(m-s)*i*i*(3-2*i)+r*i*(1-i)*((1-i)*f-i*l),e.slope=6*i*(1-i)*(m-s)/r+(1-4*i+3*i*i)*f+i*(3*i-2)*l;return}}const Ta={x:0,y:0,pitch:0,yaw:0,roll:0,thrust:0,brake:!1,boost:!1};function Di(o){const e=Go(),t=Go(),a={...Ta,boost:!0};function s(r){$o(r.position,e),r.altitude=e.height,r.elevation=e.height>6e3?0:Math.max(0,pa(o,e.x,e.y)),r.battle&&r.defense&&e.height<6e3&&(r.elevation=po(699500-e.y,-15600-e.x,r.elevation)),r.clearance=r.altitude-r.elevation,r.up.copy(e.up),r.downrate=-r.velocity.dot(e.up),r.air=Math.exp(-Math.max(0,r.altitude)/5900),r.range=r.position.length(),r.travel=r.battle?0:oa(r.range,4800,16e3)}function f(r,i,n){let c=0;for(let p=0;p<=16;p++){const h=p*.27*n;$o(Ri.copy(r.position).addScaledVector(i,h),t),c=Math.max(c,pa(o,t.x,t.y)-.245*h)}return c+oa(c,0,165)*58}function u(r,i,n){if(s(r),!r.guided)return i;const c=r.routeTime+=n;if(c<10)return{...Ta,boost:!0};const{up:p,ahead:h,right:b,height:d}=e,v=r.velocity.length();Ci(c,e);const g=P0((c-130)/44,0,1)*Math.PI*2,y=.228*Math.sin(g)*Math.sin(g*.5),w=.051*Math.sin(g)*Math.sin(g*.5);_t.copy(h).multiplyScalar(Math.cos(w)).addScaledVector(b,Math.sin(w));const M=d<5300?f(r,_t,v)+110:0,A=Math.max(e.slope+(e.alt-d)*.62,(M-d)*1.46),T=P0(A/Math.max(440,v),-.72,.65);return _t.multiplyScalar(Math.sqrt(1-T*T)).addScaledVector(p,T),sa.copy(r.orientation).invert(),_t.applyQuaternion(sa),aa.copy(p).applyQuaternion(sa),a.yaw=P0(-Math.atan2(_t.x,-_t.z)*3.1,-.66,.66),a.pitch=P0(Math.asin(P0(_t.y,-1,1))*3.1,-.67,.67),a.roll=P0((Math.atan2(-aa.x,aa.y)+y)*1.62,-.48,.48),a}function m(r,i){if(!r.travel)return;const n=r.velocity.length(),c=r.air,p=(r.guided?.00115:2875e-7)*c*n*n*r.travel;r.drag=p,n>.001&&r.velocity.multiplyScalar(1/(1+p*i/n));const h=Math.min(1,Math.sqrt(c)*Math.pow(n/3760,3)*6);if(r.heat+=(h-r.heat)*Ze(h>r.heat?1.65:.34,i),!r.assist&&!r.guided&&r.velocity.addScaledVector(r.up,-7.48*i*(Ue/(Ue+r.altitude))**2*r.travel),r.clearance<4200&&r.assist&&!r.guided){const b=-r.velocity.dot(r.up);if(b>0){const d=Math.sqrt(610*Math.max(0,r.clearance-35));b>d&&r.velocity.addScaledVector(r.up,Math.min(b-d,360*i))}}}function l(r){s(r);const i=r.lens?Math.max(r.minClearance,1+21*oa(r.velocity.length(),0,108)):22;if(r.clearance>=i)return;const n=-r.velocity.dot(r.up);r.position.addScaledVector(r.up,i-r.clearance),n>0&&r.velocity.addScaledVector(r.up,n*1.04),n>10&&(r.jolt=Math.min(1,n/110)),s(r)}return{drive:u,atmosphere:m,contact:l,survey:s,data:o}}function Ei(){const t=new Uint8Array(2304),a=new Float64Array(2304),s=new Uint8Array(2304),f=d0(21558),u=[];for(let n=-6;n<=6;n++)for(let c=-6;c<=6;c++)u.push([c+48,n+48,Math.exp(-(c*c+n*n)/(2*1.44*1.44))]);function m(n,c){t[n]=c;const p=n%48,h=Math.floor(n/48),b=c?1:-1;for(const[d,v,g]of u)a[(p+d)%48+48*((h+v)%48)]+=b*g}function l(n){let c=-1,p=-1/0;for(let h=0;h<2304;h++){if(t[h]!==n)continue;const b=n?a[h]:-a[h];b>p&&(p=b,c=h)}return c}const r=2304/8;for(let n=0;n<r;){const c=Math.floor(f(0,2304));t[c]||(m(c,1),n++)}for(let n=0;n<2304;n++){const c=l(1);m(c,0);const p=l(0);if(m(p,1),c===p)break}const i=t.slice();for(let n=r-1;n>=0;n--){const c=l(1);m(c,0),s[c]=Math.floor(256*n/2304)}for(let n=0;n<2304;n++)i[n]&&m(n,1);for(let n=r;n<2304;n++){const c=l(0);m(c,1),s[c]=Math.floor(256*n/2304)}return new q1(s,48,48,j1)}let fo;function Pi(){return fo||(fo=Ei(),fo.wrapS=fo.wrapT=So,fo.needsUpdate=!0),fo}function qi(){const e=new Float32Array(2097152),t=d0(91567);for(let l=4;l<=128;l*=2){const r=Float32Array.from({length:l**3},()=>t(-1,1)),i=new Int32Array(128),n=new Int32Array(128),c=new Float32Array(128);for(let b=0;b<128;b++){i[b]=Math.floor(b*l/128),n[b]=(i[b]+1)%l;const d=b*l/128-i[b];c[b]=d*d*(3-2*d)}let p=0;const h=.58*(4/l)**.59;for(let b=0;b<128;b++)for(let d=0;d<128;d++){const v=l*(l*i[b]+i[d]),g=l*(l*i[b]+n[d]),y=l*(l*n[b]+i[d]),w=l*(l*n[b]+n[d]);for(let M=0;M<128;M++){const A=i[M],T=n[M],k=c[M],x=r[v+A]+k*(r[v+T]-r[v+A]),z=r[g+A]+k*(r[g+T]-r[g+A]),S=r[y+A]+k*(r[y+T]-r[y+A]),R=r[w+A]+k*(r[w+T]-r[w+A]);e[p++]+=h*((x+c[d]*(z-x))*(1-c[b])+(S+c[d]*(R-S))*c[b])}}}const a=new Float32Array(e.length),s=128/8,f=127;for(let l=0;l<8;l++)for(let r=0;r<8;r++)for(let i=0;i<8;i++){const n=s*(i+t(.03,.97)),c=s*(r+t(.03,.97)),p=s*(l+t(.03,.97)),h=s*t(.635,.918),b=1/(h*h);for(let d=Math.ceil(p-h);d<=p+h;d++){const v=1-(p-d)*(p-d)*b;for(let g=Math.ceil(c-h);g<=c+h;g++){const y=v-(c-g)*(c-g)*b;if(y<=0)continue;const w=((d&f)*128+(g&f))*128;for(let M=Math.ceil(n-h);M<=n+h;M++){const A=w+(M&f);a[A]=Math.max(a[A],y-(n-M)*(n-M)*b)}}}}const u=new Uint8ClampedArray(2*e.length);for(let l=0,r=0;l<128;l++)for(let i=0;i<128;i++){const n=(l*7+21&f)*128*128+(3*i+2&f)*128;for(let c=0;c<128;c++,r++){const p=n+(3*c+35&f),h=Math.min(255,Math.max(0,128+244*e[p]));u[2*r]=Math.floor(128+244*e[r]),u[2*r+1]=255*(.383*a[r]+.411*a[p])+.206*h}}const m=new lr(new Uint8Array(u.buffer),128,128,128);return m.format=cr,m.wrapS=m.wrapT=m.wrapR=So,m.generateMipmaps=!0,m.minFilter=L1,m.magFilter=Na,m.needsUpdate=!0,m}const H1=`
uniform highp sampler3D cumulus;
float macro(vec2 xy,float lod){
  vec2 st=xy/vec2(786432.,393216.)+vec2(.278,.127);
  st.x+=st.y*.25;
  st.y=.52+.299*sin(5.86*st.y-.62*st.x);
  float k=textureLod(weather,st,lod).r;
  float m=textureLod(weather,st*2.67-vec2(.13,.22),lod+.1).r;
  float cover=clamp(.87*k+.32*m,0.,1.);
  float clearing=smoothstep(10000.,62000.,length(xy-vec2(0.,684000.)));
  return clamp(cover*clearing+climate.z,0.,1.);
}
// The orbit layer and its shadow on the sea share the same advected
// column. A height proxy supports directional shading and parallax.
vec3 cloudColumn(vec2 xy,float l,float lod){
  vec2 flow=textureLod(noise,xy/87142.,lod).gr-.5;
  vec2 eddies=textureLod(noise,xy/12647.,lod+1.2).rb-.5;
  vec2 w=xy+eddies*416.+flow*3421.;
  float sheet=textureLod(weather,w/vec2(117400.,70567.),lod+.48).r;
  float wisp=textureLod(weather,xy/vec2(154000.,76000.)+.014*flow,lod).r;
  float filament=textureLod(weather,xy/vec2(58000.,31800.)+flow*.0068,lod+.38).r;
  float broken=textureLod(weather,w/vec2(47743.,22217.),lod+.83).r;
  float cloud=l*.833+.588*sheet+.243*wisp+.236*filament+.303*broken-.284+.33*climate.z;
  // Turbulent cells under a moist inversion merge into a shallow,
  // contiguous deck. Long, wind-aligned breaks expose the sea below.
  float stratus=smoothstep(.33,.598,climate.z)*smoothstep(.153,.903,l+.42*climate.z);
  if(stratus>.001){
    vec2 air=mat2(.948,.318,-.318,.948)*w;
    float gap=textureLod(weather,air/vec2(145300.,224100.),lod+.15).g;
    float basin=textureLod(noise,air/vec2(233000.,433000.),lod+.28).g;
    float deck=smoothstep(.164,.576,gap*.611+sheet*.243+.488*basin+.11*wisp+.104*flow.x-.114);
    float water=.042+.744*deck+.228*sheet+.238*(climate.z-.617);
    cloud=mix(cloud,water,stratus);
  }
  return vec3(clamp(cloud,0.,1.),sheet,.44*(wisp-.35)+.327*flow.y+.54*(filament-.36)+.644*(broken-.28));
}
float deck(){return 1850.-smoothstep(.32,.94,climate.z)*1580.;}

// Low moisture favours wisps. Under a thick inversion, lifting
// stops near the condensation level and clouds merge into stratus.
// The same weather controls the ship, land and observer rays.
float convection(){
  float wind=smoothstep(.19,.73,climate.y)*(1.-smoothstep(1.54,2.34,climate.y));
  return wind*smoothstep(-.268,-.061,climate.z)*(1.-smoothstep(.24,.61,climate.z));
}
float cloudExtinction(){return mix(.00782,.044,convection());}
// Updrafts form broad columns over a common condensation level. Use
// rounded cells for the buoyant tops and turbulence to erode the sides.
// The shadow integrals use the same two largest scales as the view ray.
float billow(vec3 q,float band,float cover,float lod){
  float lift=convection();
  vec2 plume=textureLod(cumulus,q*vec3(1.,1.,1.-.49*lift),lod).rg;
  // A capped layer has broad bases with narrow convective towers.
  // Moist pockets condense lower, dry shear lifts the base. A single
  // horizontal condensation height made distant banks look sliced.
  float lifted=.123*max(.0,.76-cover)+.071*max(.0,.62-plume.r);
  band-=lifted*(1.-smoothstep(.14,.668,band));
  float thermal=.498*plume.r+.341*plume.g+.573*cover-.709;
  thermal-=.75*(1.-smoothstep(.009,.124,band))+.391*smoothstep(.261,1.018,band);
  if(lift>.999)return thermal;
  vec3 fold=q*3.47+vec3(.27,.01,.63)+vec3(-.049,.061,.072)*(plume.x-.5);
  float lobe=textureLod(cumulus,fold,lod+.29).r;
  float profile=smoothstep(-.028,.143,band)*(1.-smoothstep(.27,.968,band));
  float stable=mix(.331,.922,cover)+plume.r*.475+lobe*.234-.948-.628*(1.-profile);
  return mix(stable,thermal,lift);
}
float wetAir(vec3 q,float band,float cover,float lod){
  float base=billow(q,band,cover,lod);
  if(base<-.112)return 0.;
  float lift=convection();
  vec2 lace=textureLod(cumulus,q.zxy*14.137+vec3(.78,.12,.382),lod+.79-.51*lift).rg;
  float here=base+mix(.205*(lace.r-.591),.125*(lace.g-.509)+.062*(lace.r-.447),lift);
  if(abs(here)<.173 && lod<1.14){
    vec2 curl=textureLod(cumulus,q.xyz*44.53+vec3(.48,.62,.16)+.037*lace.r*lift,lod+.981-.717*lift).rg;
    here+=mix(curl.r-.51,.92*curl.g+.29*curl.r-.591,lift)*(.091*(1.-smoothstep(.41,1.14,lod)));
  }
  return max(.0,here);
}
vec3 bankCoord(vec2 uv,float h){
  // Wind shear tips the tops away from their bases.
  return vec3(uv+vec2(.23,-.14)*(h-deck()),h*1.01)/9070.;
}
`,ji=`
${at}
${H1}
uniform mat3 basis;
uniform vec3 from;
uniform vec2 slope,clipAB;
uniform ivec2 guard;
uniform float logRange,screenHeight,pixelStep,detailBudget;
uniform sampler2D depth,threshold;
#ifdef NEAR_MASK
uniform sampler2D openTiles;
uniform bool useMask;
#endif
varying vec2 st;
float viewDepth(float sampleDepth){
  #ifdef USE_REVERSED_DEPTH_BUFFER
    return clipAB.x/(sampleDepth+clipAB.y);
  #else
    return exp2(sampleDepth*logRange)-1.;
  #endif
}
// Ray intervals through spherical cloud layers. Use the first visible
// segment in front of the surface, looking both up and down.
vec2 shells(vec3 c,vec3 d,float floorM,float ceiling){
  float a=dot(c,d),b=a*a-dot(c,c);
  float hi=b+sq(R+ceiling),lo=b+sq(R+floorM);
  if(hi<0.)return vec2(0.);
  float y=sqrt(hi);
  float begin=max(0.,-a-y),end=-a+y;
  if(lo>0.){
    float x=sqrt(lo);
    if(-a-x>0.)end=-a-x;
    else begin=max(begin,-a+x);
  }
  return vec2(begin,end);
}
vec2 column(vec3 p){
  vec3 n=normalize(p);
  float a=cartesian.x/R;
  vec3 axis=mapEast*cos(a)+planetUp*sin(a);
  vec3 zero=planetUp*cos(a)-mapEast*sin(a);
  return vec2(asin(clamp(dot(axis,n),-1.,1.))*R,cartesian.y+atan(dot(n,mapNorth),dot(n,zero))*R);
}
// Resolve clouds that interrupt the thin illuminated limb. The height of
// a ray above a tangent plane increases by s²/2R on either side. Keeping
// the samples in planet coordinates lets the silhouette move with the
// observer, including when the solar disc disappears behind a tower.
float skyline(vec3 c,vec3 d,float impact,float footprint){
  vec3 nearest=c-d*dot(c,d);
  vec2 uv=column(nearest)+vec2(6.,-2.)*terrainTime;
  vec2 axis=column(nearest+1000.*d)-column(nearest);
  float peak=390.;
  for(int j=-3;j<=3;j++){
    float t=float(j)*5.14;
    vec2 p=uv+axis*t;
    vec2 head=textureLod(cumulus,vec3(p/19500.,.128),.48).rg;
    vec2 lobe=textureLod(cumulus,vec3(p/5460.,.319),.49).rg;
    float moisture=macro(p,.17);
    float tower=max(.0,head.r*.69+.18*lobe.r+.24*head.g+.14*lobe.g+.369*moisture-.49);
    peak=max(peak,466.+1286.*tower+152.*lobe.g-t*t*1.e6/(2.*R));
  }
  float width=max(footprint*.67,28.);
  return smoothstep(impact-width,impact+width,peak);
}
// Work along the diagonals of the interleaved grid. On a packed row
// the two adjacent texels are two pixels apart in the final image.
// Using their packed indices directly correlates the rays in columns.
vec2 samplePosition(){
  vec2 p=gl_FragCoord.xy;
  if(pixelStep>0.)p.x=p.x*2.-.5+mod(floor(p.y),2.);
  return p;
}
float stratum(){
  vec2 p=samplePosition();
  vec2 axes=.5*vec2(p.x+p.y,p.x-p.y);
  // Place each checker on a complementary diagonal sequence.
  vec2 tile=floor(axes)+fract(axes.x)*vec2(38.,22.);
  return textureLod(threshold,(tile+.5)/vec2(textureSize(threshold,0)),0.).r;
}
vec4 layer(vec3 c,vec3 d,vec2 seg,float cap){
  // A grazing ray sees two runs of cloud separated by clear air
  // under the deck. At tangency that gap shrinks continuously to zero.
  // Keep the second run while it can contribute inside the march radius.
  // The below-base skip in the density loop handles the intervening hole.
  float approach=-dot(c,d);
  float impact=length(cross(c,d))-R;
  if(approach>0.&&seg.y>seg.x&&seg.x<24500.&&seg.y<approach){
    float across=smoothstep(-1640.,-.0001,impact-deck())*(1.-smoothstep(6700.,24500.,seg.x));
    float top=deck()+2870.;
    float farExit=approach+sqrt(max(0.,(top-impact)*(2.*R+top+impact)));
    seg.y=mix(seg.y,farExit,across);
  }
  vec2 s=vec2(seg.x,min(seg.y,cap));
  if(s.y<=s.x)return vec4(0.);
  float mid=.5*(seg.x+seg.y);
  vec3 p=c+d*mid;
  vec2 xy=column(p)+vec2(6.,-2.)*terrainTime;
  float toward=max(0.,dot(d,solar));
  vec3 n=normalize(p);
  float day=dot(n,solar);
  float light=smoothstep(-.137,.075,day);
  // An eye inside a cloud must use the local volume even if the ray
  // exits the far side of the atmosphere a hundred kilometres away.
  float closeRay=1.-smoothstep(5400.,16800.,s.x);
  float farMix=smoothstep(23800.,76500.,mix(seg.x,mid,.71))*(1.-closeRay);
  // Keep near-horizon samples in the pilot's local frame. The far shell
  // midpoint can lie behind an intervening mountain.
  vec2 local=cartesian+vec2(dot(mapEast,from),dot(mapNorth,from))+vec2(6.,-2.)*terrainTime;
  float l=macro(xy,0.);
  light=mix(light,smoothstep(-.137,.075,dot(planetUp,solar)),closeRay);
  float shine=pow(toward,28.);
  vec3 ambient=mix(vec3(.04,.064,.091),vec3(.297,.406,.577),light);
  vec3 key=mix(vec3(.22,.232,.252),vec3(1.52,1.22,.85),light);
  key*=1.+shine*.98;
  vec3 farColor=vec3(0.);
  float mass=0.;
  if(farMix>.001){
    float elevation=dot(n,-d);
    float footprint=mid*slope.y*2./max(1.,screenHeight);
    float lod=clamp(log2(max(1.,footprint/205.))+.42*(1.-abs(elevation)),0.,3.);
    vec3 mainLayer=cloudColumn(xy,l,lod);
    vec2 dir=vec2(dot(solar,mapEast),dot(solar,mapNorth));
    vec2 displacement=dir*mix(1170.,390.,smoothstep(.05,.56,day));
    float rose=macro(xy+displacement,lod);
    vec3 litSide=cloudColumn(xy+displacement,rose,lod+.32);
    float height=mainLayer.x;
    float bright=clamp(.595+.94*(l-rose)+.73*(height-litSide.x)+.67*(mainLayer.y-litSide.y)+mainLayer.z,.152,1.);
    mass=smoothstep(.053,1.05,height);
    farColor=(ambient+key*bright)*(.278+.56*height);
    float ice=smoothstep(.215,.76,l);
    farColor*=.827+.28*ice+.139*height;
    // Near the limb the thin uppermost cirrus gradually runs out of
    // optical depth. Avoid painting a solid slab right to the last ray.
    float tangent=length(cross(c,d))-R;
    float capWeight=1.-smoothstep(deck()+620.,deck()+2870.,tangent);
    mass*=capWeight;
    // Warm light travels farther through the air than blue skylight.
    float path=1./sqrt(.023+sq(max(day,0.)));
    vec3 beam=exp(-vec3(.042,.122,.299)*path);
    float back=pow(toward,4.8);
    float sunlit=smoothstep(-.068,.161,day);
    farColor*=mix(vec3(1.),beam*vec3(1.57,1.32,1.11),back*sunlit);
    farColor+=key*beam*back*sunlit*(.46+.97*bright);
    // At low sun angles the upper cells see the disc first. The long
    // path through the boundary layer turns amber and smaller cells
    // fall into shadow behind the larger ones on the sunward side.
    float shallow=1.-smoothstep(.072,.323,day);
    float highEye=smoothstep(11900.,42100.,altitude);
    float twilight=shallow*highEye*smoothstep(-.185,-.027,day);
    if(twilight>.001){
      vec3 pole=mapEast*cos(cartesian.x/R)+planetUp*sin(cartesian.x/R);
      vec3 east=normalize(pole-dot(pole,n)*n);
      vec3 north=cross(n,east);
      vec2 lightSlope=vec2(dot(east,solar),dot(north,solar)/max(.34,length(cross(n,pole))));
      float H=max(0.,height+.11*mainLayer.z);
      float radius=mix(7800.,2240.,smoothstep(-.011,.245,day));
      vec2 p1=xy+lightSlope*radius*.34;
      vec2 p2=xy+lightSlope*radius;
      float inner=cloudColumn(p1,macro(p1,lod),lod+.56).r-H;
      float outer=cloudColumn(p2,macro(p2,lod),lod+.89).r-H;
      float reach=.00036*radius*max(0.,day);
      float screen=max(inner-.34*reach,outer-reach);
      float lit=1.-smoothstep(.028,.273,screen);
      float level=smoothstep(-.121,-.007,day+.031*H);
      float airMass=1./(.5*day+sqrt(sq(day*.5)+.0042));
      vec3 sunlight=exp(-vec3(.045,.089,.193)*airMass)*vec3(1.79,1.59,1.49);
      float glancing=pow(toward,5.);
      vec3 lightReturn=sunlight*level*(.253+.798*lit)*(.32+bright*.743);
      vec3 skyReturn=vec3(.046,.081,.153)*(.33+height)*(.5+.5*lit);
      vec3 tops=skyReturn+lightReturn*(.48+.69*H+.29*mainLayer.z);
      tops+=sunlight*glancing*lit*(.035+2.36*level*bright)*(.24+.76*shine);
      farColor=mix(farColor,tops,twilight*.757);
    }
    float stratus=smoothstep(.33,.598,climate.z)*smoothstep(.153,.903,l+.42*climate.z);
    if(stratus>.001){
      float relief=clamp(.56+1.04*(height-litSide.x)+.32*(mainLayer.y-litSide.y)+.34*mainLayer.z,.08,.965);
      vec3 bounced=vec3(.269,.312,.365)*(.71+.29*height);
      vec3 keyLight=vec3(.98,.857,.716)*beam*sunlit;
      vec3 overcast=(bounced+keyLight*(.34+.45*back)*relief)*(.522+.521*height);
      farColor=mix(farColor,overcast,stratus);
      mass=mix(mass,capWeight*smoothstep(.106,.81,height),stratus);
      // A moist column capped by high ice haze softens contrast between
      // the low clouds and the sea. Integrate the thin layer in radiance,
      // so no additional volume samples are needed during the descent.
      float inversion=smoothstep(.533,.826,climate.z)*stratus;
      vec2 highWind=xy/vec2(329000.,160000.)+vec2(.718,.415);
      float veil=textureLod(weather,highWind,lod+.73).r;
      float iceMass=capWeight*inversion*(.416+.536*veil);
      vec3 iceLight=vec3(.28,.377,.49)*(.419+.581*sunlit)*(.746+.45*veil);
      float total=mix(mass,1.,iceMass);
      farColor=mix(farColor*mass,iceLight,iceMass)/max(.001,total);
      mass=total;
    }
  }
  vec3 energy=vec3(0.);
  float alpha=0.,firstMoment=0.;
  if(farMix<.999){
    float len=min(43600.,s.y-s.x);
    // Stratify over nearby pixels. Low-frequency material noise made
    // a visible stack of sampling planes when crossing a cloud.
    float jitter=stratum();
    // Distant sightlines have larger ray footprints. Cap the number
    // of steps there and spend the remaining samples close to the eye.
    float high=smoothstep(4140.,8650.,altitude);
    // Reinvest part of the lattice savings in the integral along
    // each ray. Keep the smaller probe and compact screens inexpensive.
    float steps=60.-14.*high+10.*detailBudget;
    float dt=len/steps;
    vec2 proj=vec2(dot(mapEast,d),dot(mapNorth,d));
    vec2 altSun=vec2(dot(mapEast,solar),dot(mapNorth,solar));
    float mu=mix(day,dot(planetUp,solar),closeRay);
    vec3 raySun=vec3(altSun+vec2(.23,-.14)*mu,mu*1.01);
    vec2 origin=mix(xy-proj*mid,local,closeRay);
    float beam=.076/(.064+1.-toward);
    float phase=.821+.206*toward+beam;
    float lift=convection();
    key*=mix(vec3(1.),mix(vec3(.654,.281,.105),vec3(.885,.992,1.212),smoothstep(-.052,.381,mu)),lift);
    float soft=smoothstep(.38,.92,climate.z);
    // Increase diffuse sky return under a continuous deck. The absorption
    // length shortens as humid air fills gaps in the low cloud layer.
    float inversion=smoothstep(.27,.69,climate.z)*smoothstep(.65,1.42,climate.x);
    key*=mix(vec3(1.),vec3(.975,1.19,1.48),inversion);
    // Unequal steps keep detail at the windshield on long grazing rays.
    float split=closeRay*smoothstep(1800.,13400.,len)*.933;
    // More of the samples belong near the eye on a tangent path. Use
    // the same curve and its derivative for distance and optical weight.
    float focus=.38*split*smoothstep(10900.,32000.,len);
    for(float i=0.;i<steps;i+=1.){
      // A partial last interval avoids a one-frame jump in every sample when descending.
      float weight=min(1.,steps-i);
      // Keep the same stratification through the whole ray so every
      // layer sees uniformly distributed offsets across adjacent rays.
      float u=(i+weight*(.045+.91*jitter))/steps;
      float stepM=weight*dt*(1.+split*(2.*u-1.)+focus*u*(3.*u-2.));
      float t=s.x+len*u*(1.+(split+focus*u)*(u-1.));
      vec3 loc=c+t*d;
      float h=length(loc)-R;
      float band=(h-deck())/2870.;
      if(band<.002 || band>.99)continue;
      vec2 uv=origin+proj*t;
      float cover=macro(uv,.48);
      float lod=clamp(log2(stepM/355.),0.,1.56);
      vec3 q=bankCoord(uv,h);
      float rho=wetAir(q,band,cover,lod);
      if(rho>.001){
        float tau;
        if(lift>.005){
          tau=max(.0,billow(q+raySun*.008,band+mu*.0253,cover,lod+.14))*6.87;
          tau+=max(.0,billow(q+raySun*.029,band+mu*.0916,cover,lod+.38))*13.1;
          tau+=max(.0,billow(q+raySun*.087,band+mu*.275,cover,lod+.72))*23.37;
          tau+=max(.0,billow(q+raySun*.194,band+mu*.613,cover,lod+.98))*31.3;
          tau*=.21+lift*.79;
        }else{
          tau=max(.0,billow(q+raySun*.012,band+mu*.038,cover,lod+.17))*1.68;
          tau+=max(.0,billow(q+raySun*.049,band+mu*.155,cover,lod+.55))*4.74;
          tau+=max(.0,billow(q+raySun*.168,band+mu*.531,cover,lod+.93))*6.32;
        }
        // A single-scattering lobe lights the outer, sun-facing caustics.
        // Two broader orders carry light into the interior of the bank.
        float wrap=.22+.78*(1.-exp(-rho*26.));
        float upper=smoothstep(.071,.662,band);
        float scatter=wrap*(exp(-tau)*phase*1.27+.259*exp(-tau*.33)+.131*exp(-tau*.119))*mix(.386,1.07,upper);
        float edge=1.-smoothstep(.018,.119,rho);
        float rim=beam*.356*edge*(1.-smoothstep(.0,1.58,tau));
        float thickness=1.-exp(-rho*stepM*cloudExtinction());
        vec3 bounce=mix(vec3(.043,.039,.031),vec3(.008,.016,.023),band);
        vec3 color=ambient*(.196+.239*band)+key*(scatter+rim+.01*band)+bounce*.38;
        float cloudy=exp(-tau)*phase*(.71+.39*band)+.296*exp(-tau*.26);
        color=mix(ambient*(.326+.83*band)+key*(cloudy+rim+.128*band)+bounce,color,lift);
        color=mix(color,vec3(dot(color,vec3(.262,.632,.106)))*vec3(1.03,1.,.961),.63*soft);
        color=mix(color,color*vec3(.768,.83,.98)+ambient*vec3(.058,.11,.203),inversion);
        firstMoment+=t*thickness*(1.-alpha);
        energy+=color*thickness*(1.-alpha);
        alpha+=thickness*(1.-alpha);
        if(alpha>.994)break;
      }
    }
  }
  float opacity=mix(alpha,mass,farMix);
  float disc=dot(normalize(c),solar)+sqrt(max(0.,1.-sq(R/length(c))));
  float boundary=smoothstep(12500.,23400.,altitude)*(1.-smoothstep(-.006,.046,disc))*smoothstep(-.227,-.116,disc);
  float penumbra=smoothstep(-.084,-.012,disc);
  float litCloud=penumbra*smoothstep(.967,.999,toward);
  boundary*=smoothstep(.886,.962,toward)*smoothstep(-31600.,-3800.,impact);
  // Thick, wet banks block the last grazing rays. A thin veil can
  // transmit appreciable light right up to the onset of direct sun.
  float transmissionAtRim=1.-smoothstep(.072,.352,climate.z);
  boundary*=1.-transmissionAtRim*(1.-(1.-.387*litCloud)*(1.-smoothstep(-.019,.011,disc)));
  float edgeMask=0.;
  if(boundary>.001 && impact<2800.){
    float footprint=2.*slope.y*mid/max(1.,screenHeight);
    edgeMask=boundary*(impact<300.-footprint?1.:skyline(c,d,impact,footprint));
  }
  if(max(edgeMask,opacity)<.001)return vec4(0.);
  vec3 color=mix(energy,farColor*mass,farMix)/max(.001,opacity);
  float distanceM=mix(s.x,min(mid,s.y),mix(.38,.116,closeRay));
  distanceM=mix(distanceM,firstMoment/max(.001,alpha),closeRay);
  float mist=1.-exp(-.000034*distanceM*exp(-max(0.,altitude)/4890.));
  color=mix(color,vec3(.48,.667,.92)+vec3(1.,.826,.578)*shine*.45,mist*.89);
  float rim=smoothstep(.66,1.,1.-abs(dot(n,d)))*smoothstep(9600.,52000.,mix(mid,distanceM,closeRay));
  float flightLevel=smoothstep(2230.,8100.,altitude)*(1.-smoothstep(16800.,36400.,altitude));
  float veil=1.-exp(-.000033*max(distanceM-22300.,0.));
  color=mix(color,vec3(.482,.524,.582)*(.937+shine*.39),flightLevel*veil);
  color=mix(color,vec3(.218,.469,.815)+vec3(.99,.815,.69)*shine,rim*.56*(1.-flightLevel*.88));
  day=mix(day,dot(normalize(c+d*distanceM),solar),closeRay);
  float sunlight=smoothstep(-.089,.148,day);
  float nightFill=smoothstep(-.025,.019,disc);
  vec3 moonlight=mix(vec3(.009,.018,.037),vec3(.022,.048,.099),nightFill);

  float arc=disc;
  float grazing=1.-smoothstep(.03,.266,abs(dot(n,d)));
  float transmission=mix(.058,.811,smoothstep(-.026,.014,arc));
  // At local midnight it is still possible to see the cloud tops
  // under the companion's weak light on a long exposure.
  float deepNight=1.-smoothstep(-.33,-.125,arc);
  transmission+=.834*deepNight;
  // High cloud sees the illuminated limb for longer than the ocean.
  // Keep the bank relief in the blue light returning from the sky.
  float twilightBounce=nightFill*exp(-max(0.,-day-.057)*2.81);
  vec3 cold=color*(moonlight+vec3(.12,.192,.29)*twilightBounce);
  cold+=vec3(.019,.024,.035)*nightFill*mass*mass;
  float horizonGlow=exp(-abs(day+.056)*11.8)*smoothstep(-.041,.015,disc);
  cold+=vec3(.409,.221,.13)*horizonGlow*pow(toward,14.)*(.145+.855*mass);
  vec3 lunar=vec3(.037,.035,.031)*(.13+.87*dot(color,vec3(.252,.67,.078)));
  color=mix(mix(cold,lunar,deepNight),color,sunlight);
  // Through a long column of sunlit air, cloud contrast falls off
  // before the sky itself runs out. Use the angle at the cloud top,
  // not the angle under the camera, when integrating that path.
  float side=sideLight(day,toward)*smoothstep(15500.,41100.,altitude);
  if(side>.001){
    float secant=inversesqrt(.005+sq(dot(n,d)));
    vec3 returnPath=exp(-vec3(.121,.153,.206)*secant);
    color=mix(color,mix(vec3(.158,.237,.438),color*vec3(.85,.91,1.04),returnPath),side);
    opacity*=1.-side*smoothstep(98.,1280.,impact);
  }
  float dark=smoothstep(-.001,.236,-day);
  opacity*=mix(1.,transmission,smoothstep(12000.,39000.,altitude)*max(dark,grazing));

  float scatter=smoothstep(-.143,-.035,disc)*smoothstep(.89,1.,toward);
  vec3 silhouette=vec3(.0023,.0021,.0023)*(.76+.44*mass);
  silhouette+=vec3(.0101,.0047,.001)*scatter*(.63+.47*mass)*exp(-abs(impact*.000252));
  // Scattering on the observer side persists even where the solar
  // disc has set. A low ray traverses far more aerosol than a high one.
  float front=smoothstep(-.159,-.083,disc)*(1.-smoothstep(-.066,-.020,disc));
  float atten=exp(-abs(impact-422.)*.000322);
  float silver=smoothstep(.467,.92,mass);
  vec3 skyLight=vec3(.194,.097,.058)*(.046+.954*atten);
  silhouette+=skyLight*(.471+.517*silver)*front*pow(toward,92.);
  silhouette+=vec3(.096,.053,.026)*litCloud*transmissionAtRim*atten*pow(toward,42.);
  silhouette+=vec3(.002,.0014,.0006)*atten*(1.-front)*(.48+.72*mass);
  return mix(vec4(color*opacity,opacity),vec4(silhouette,1.),edgeMask);
}
// Shallow temperature inversions trap air between ridges. Use the
// terrain depth as the far end of the ray, so each tendril can disappear
// behind a spur and emerge in front of the next one.
vec4 inversion(vec3 c,vec3 d,float cap){
  float wet=smoothstep(.23,.77,climate.z);
  float humid=smoothstep(1.61,3.21,climate.x);
  float moisture=max(.138,max(wet,humid*.96));
  float level=mix(515.,1198.,smoothstep(.411,.738,climate.z));
  float span=156.+209.*max(humid,wet);
  vec2 s=shells(c,d,level-span*1.86,level+span*1.86);
  s.y=min(min(s.y,cap),13800.);
  if(s.y<=s.x)return vec4(0.);
  vec2 base=cartesian+vec2(dot(mapEast,from),dot(mapNorth,from))+terrainTime*vec2(-3.3,1.4);
  vec2 axis=vec2(dot(mapEast,d),dot(mapNorth,d));
  float jitter=.11+.78*textureLod(noise,samplePosition().yx/612.,.0).a;
  float stepM=(s.y-s.x)/24.;
  float t=s.x+jitter*stepM;
  float alpha=0.;
  float sun=pow(max(.0,dot(solar,d)),14.);
  vec3 fill=mix(vec3(.461,.571,.724),vec3(.499,.507,.51),wet);
  vec3 color=vec3(.693,.652,.59)+.28*vec3(1.,.841,.656)*sun;
  float sum=0.;
  for(int i=0;i<24;i++,t+=stepM){
    float h=length(c+t*d)-R;
    vec3 p=vec3(base+axis*t,h*.85);
    float drift=textureLod(cumulus,p/7639.,.0).r;
    float layer=abs(h-level+(drift-.5)*span*1.92)/span;
    if(layer>1.)continue;
    float grain=textureLod(cumulus,p/1808.,.0).r;
    float curl=textureLod(cumulus,p/539.+vec3(.176,.151,.21)*grain,.08).r;
    float baseCloud=.46*drift+.34*grain+.213*curl+.143*moisture-.344*layer;
    if(baseCloud<.413)continue;
    float veil=textureLod(cumulus,p.yxz/139.+vec3(.07,.04,-.063)*curl,.23).r;
    float density=smoothstep(.457,.96,baseCloud+.204*(veil-.5));
    float light=clamp(.57+.3*(h-level)/span+.42*layer-.54*density,.067,.99);
    float a=(1.-alpha)*(1.-exp(-stepM*density*(.000073+.001748*moisture*moisture)));
    alpha+=a;
    sum+=light*a;
    if(alpha>.992)break;
  }
  return vec4((fill*alpha+color*sum)*smoothstep(-.107,.23,dot(solar,planetUp)),alpha);
}
// Suspended ice above the convective layer. Project the ray onto the
// spherical shell and bend the streaks with a second, faster wind field.
vec4 cirrus(vec3 c,vec3 d,float reach){
  vec2 s=shells(c,d,7570.,8340.);
  if(s.y<=s.x||s.x>reach)return vec4(0.);
  float t=.5*(s.x+s.y);
  vec3 where=c+t*d;
  vec2 p=column(where)+terrainTime*vec2(19.,-7.);
  vec2 shear=textureLod(noise,p/37000.,1.).xy-.5;
  p+=shear*952.;
  vec2 wind=mat2(.917,-.399,.399,.917)*p;
  float l=clamp(log2(max(1.,t/26391.)),0.,4.);
  vec2 field=wind/vec2(76610.,43230.);
  float ice=textureLod(weather,field+vec2(.37,.56),l+.41).r;
  float line=textureLod(weather,field*vec2(1.43,2.01)+vec2(.78,.32),l+.79).r;
  float veil=smoothstep(.241,.93,.69*ice+.42*line+.132*shear.x);
  float mu=dot(normalize(where),solar);
  float align=max(0.,dot(solar,d));
  float visibility=(1.-smoothstep(25000.,98000.,t))*smoothstep(-.049,.175,mu);
  float alpha=visibility*veil*(.13+.175*line)*(1.-.76*smoothstep(3290.,6800.,altitude))*smoothstep(-.26,.21,climate.z)*smoothstep(s.x,s.y,reach);
  vec3 color=vec3(.92,1.02,1.186)+vec3(1.57,1.31,1.12)*pow(align,8.);
  return vec4(color*alpha,alpha);
}
void main(){
  // The flight lens can stagger adjacent rows on a diagonal lattice.
  // Use the resulting texel centre for both the ray and its depth query.
  vec2 uv=st+vec2((mod(floor(gl_FragCoord.y),2.)-.5)*pixelStep,0.);
  vec3 ray=basis*vec3((uv*2.-1.)*slope,-1.);
  float scale=length(ray);
  vec3 d=ray/scale;
  vec3 c=(R+altitude)*planetUp+from;
  float dist=viewDepth(texture2D(depth,uv).r)*scale;
  if(dist<90.){
    // A ray hidden at its centre may still contribute through the tent
    // filter. Reduce the *complete* footprint of that ray, so a one-pixel
    // gap in the canopy opens up every sample that can affect the gap.
    ivec2 size=textureSize(depth,0);
    ivec2 origin=ivec2(floor(uv*vec2(size)+.5));
    ivec2 low=max(ivec2(0),origin-guard);
    ivec2 high=min(size,origin+guard);
    #ifdef NEAR_MASK
      // Each red texel conservatively covers 4×4 full-resolution
      // depths. A zero across the enlarged rectangle proves this
      // ray is hidden. Mixed tiles still take the exact edge test.
      if(useMask){
        ivec2 a=low>>2, b=(high+3)>>2;
        float clear=0.;
        for(int y=a.y;y<b.y;y++){
          for(int x=a.x;x<b.x;x++){
            clear=max(clear,texelFetch(openTiles,ivec2(x,y),0).r);
          }
        }
        if(clear<.5){gl_FragColor=vec4(0.);return;}
      }
    #endif
    #ifdef USE_REVERSED_DEPTH_BUFFER
      float farZ=1.;
    #else
      float farZ=0.;
    #endif
    for(int j=low.y;j<high.y;j++){
      for(int i=low.x;i<high.x;i++){
        float raw=texelFetch(depth,ivec2(i,j),0).r;
        #ifdef USE_REVERSED_DEPTH_BUFFER
          farZ=min(farZ,raw);
        #else
          farZ=max(farZ,raw);
        #endif
      }
    }
    if(viewDepth(farZ)<85.){
      gl_FragColor=vec4(0.);
      return;
    }
    dist=2200000.;
  }
  vec2 seg=shells(c,d,deck(),deck()+2870.);
  float dryness=smoothstep(-.67,-.54,climate.z);
  vec4 clouds=dryness>0.?layer(c,d,seg,dist)*dryness:vec4(0.);
  if(altitude<20000.&&clouds.a<.993){
    vec4 ice=cirrus(c,d,dist)*(1.-smoothstep(10200.,20000.,altitude));
    clouds=altitude<7570.?clouds+ice*(1.-clouds.a):ice+clouds*(1.-ice.a);
  }
  if(altitude<4900.){
    vec4 fog=inversion(c,d,dist)*(1.-smoothstep(3240.,4900.,altitude));
    clouds=fog+clouds*(1.-fog.a);
  }
  gl_FragColor=clouds;
}
`;function an(o,e,t,a,s){const f={...o,depth:{value:e},threshold:{value:Pi()},logRange:a,clipAB:s,screenHeight:{value:512},pixelStep:{value:0},detailBudget:{value:0},guard:{value:new te},basis:{value:new fr},slope:{value:new te},from:{value:new W0}};return new k0({uniforms:f,vertexShader:t,fragmentShader:ji,depthTest:!1,depthWrite:!1})}const eo=`
uniform sampler2D heights,vegetation;
uniform highp sampler2DArray contours;
const vec2 extent=vec2(${dt}.,${ut}.);
const vec2 finer=vec2(${ce.width}.,${ce.height}.);
const float join=${je.blend}.;
vec2 alpineCoord(vec2 xy){return (xy-vec2(${je.west}.,${je.north}.))/vec2(${je.step}.,-${je.step}.);}
const vec2 ratio=vec2(${ce.scale});
vec2 insetCoord(vec2 address){
  vec2 p=1.-abs(fract(address*.5)*2.-1.);
  return ((p*extent-.5)-vec2(${ce.origin}))*ratio;
}
float marginOf(vec2 p){
  vec2 edge=min(p,finer-1.-p);
  return min(edge.x,edge.y);
}
float reliefAt(vec2 address,float lod){
  vec2 uv=insetCoord(address);
  float border=marginOf(uv);
  if(border<=.0||lod>5.)return textureLod(heights,address,lod).r;
  float h=textureLod(contours,vec3((uv+.5)/finer,0.),lod>0.?lod*1.31:0.).r;
  if(border>=116.&&lod<3.)return h;
  float blend=smoothstep(.0,116.,border)*(1.-smoothstep(3.,5.,lod));
  return mix(textureLod(heights,address,lod).r,h,blend);
}
const float span=${Ot}.;
vec4 mapPhase(vec2 a){
  float c=mix(${ma},a.x,${va});
  return vec4(.8125*a.y+1.68*c,1.32*c-.5*a.y,.25*a.y-.89*c,1.75*a.y+2.28*c);
}
// Transform slopes from image coordinates to the east/north tangent
// frame. The Jacobian is smooth enough to interpolate on the terrain grid.
vec4 mapGradient(vec2 p){
  vec2 a=(p+vec2(${xa}.,${ba}.))*(3.14159265359/span);
  vec4 k=cos(mapPhase(a))*vec4(.153,.113,.148,-.053)*3.14159265359;
  vec2 dx=vec2(1.,0.)+${va}*vec2(1.68*k.x+1.32*k.y,-.89*k.z+2.28*k.w);
  vec2 dy=vec2(0.,1.)+vec2(.8125*k.x-.5*k.y,.25*k.z+1.75*k.w);
  return vec4(dx,dy/max(.1,cos(p.x/R)));
}
vec3 mapping(vec2 p){
  p+=vec2(${xa}.,${ba}.);
  vec2 a=p*(3.14159265359/span);
  vec4 wave=sin(mapPhase(a))*vec4(.153,.113,.148,-.053);
  vec2 shift=vec2(wave.x+wave.y,wave.z+wave.w);
  float mass=.58*sin(.82*a.x+.6875*a.y)+.36*cos(1.12*a.x-.3125*a.y)+.24*cos(2.19*a.x+.5*a.y);
  float basin=1.-smoothstep(94000.,184000.,length(p));
  float cutoff=110.+3180.*basin+max(0.,mass)*1270.+smoothstep(625000.,742000.,abs(p.x))*3500.;
  vec2 addr=.5+p/span+vec2(${Ns}.0,${Is}.0)+shift;
  vec2 tile=floor(addr);
  addr=tile+(.5+fract(addr)*(extent-1.))/extent;
  return vec3(addr,cutoff);
}
// The surveyed inlet shares its exact registration with the topography.
// Outside it the same distortion is applied to both rasters.
vec3 coverAt(vec2 xy,vec2 addr,float level){
  vec2 relative=xy-vec2(0.,684000.);
  float r=length(relative);
  vec3 c=textureLod(vegetation,addr,level).rgb;
  if(r>21100.)return c;
  vec2 st=(vec2(970.8,2213.5)+relative/vec2(22.02,-30.86))/extent;
  return mix(textureLod(vegetation,st,level).rgb,c,smoothstep(16200.,21100.,r));
}
float density(vec3 fields){
  float chlorophyll=fields.g*2.-fields.r-fields.b;
  return smoothstep(.042,.159,chlorophyll)*(1.-smoothstep(.39,.65,fields.r));
}
float naturalHeight(vec2 xy,vec3 m,float level){
  vec2 sheet=alpineCoord(xy);
  float border=marginOf(sheet);
  if(border>0.){
    float sampleM=textureLod(contours,vec3((sheet+.5)/finer,1.),level).r;
    if(border>=join)return sampleM;
    return mix(1.28*(reliefAt(m.xy,level)-m.z),sampleM,smoothstep(0.,join,border));
  }
  vec2 relative=xy-vec2(0.,${ga}.);
  float r=length(relative);
  float h=r>16200.?1.28*(reliefAt(m.xy,level)-m.z):0.;
  if(r>21100.)return h;
  vec2 uv=(vec2(970.8,2213.5)+relative/vec2(22.02,-30.86))/extent;
  float measured=reliefAt(uv,level)-7.;
  if(r>490.)return mix(measured,h,smoothstep(16200.,21100.,r));
  // Remove roof and canopy returns in the river delta. Continue the
  // exposed gravel bar down under water along its measured bearing.
  vec2 shoal=vec2(dot(relative,vec2(-.642,.767)),dot(relative,vec2(.767,.642)));
  float inner=smoothstep(15.,53.,shoal.x);
  float beach=.54-.019*shoal.x+.123*sin(shoal.y*.394)+.079*cos(shoal.y*.81);
  measured=mix(mix(beach,-7.,inner),measured,smoothstep(32.,128.,r)*max(smoothstep(-160.,20.,-shoal.x),smoothstep(210.,490.,r)));
  return mix(measured,h,smoothstep(16200.,21100.,r));
}
${zr}
float fieldHeight(vec2 xy,vec3 m,float level){
  float height=naturalHeight(xy,m,level);
  return harborActive>.5?estuary(bayPoint(xy),height):height;
}
float heightAt(vec2 xy,float level){
  vec3 m=distance(xy,vec2(0.,${ga}.))>16200.&&marginOf(alpineCoord(xy))<join?mapping(xy):vec3(0.);
  return fieldHeight(xy,m,level);
}
// Both tree roots and the ground mesh sit on the same displaced DEM.
float ridgeHeight(vec2 coords,float h,float lod,float r){
  if(h<=68.||r<=94.||r>=34700.)return h;
  float ridge=clamp(h-heightAt(coords,lod+1.51),-72.,69.);
  float grain=textureLod(noise,coords/2271.,max(0.,lod-1.)).a;
  float bank=smoothstep(68.,1120.,h);
  float spine=textureLod(noise,coords/905.,max(0.,lod)).b;
  float knife=(.21-abs(spine-.5))*smoothstep(490.,1430.,h);
  float correction=.522*ridge+(grain-.5)*bank*25.+knife*29.;
  return h+correction*bank*smoothstep(94.,580.,r)*(1.-smoothstep(18500.,34700.,r));
}
vec3 surfacePoint(vec2 delta,float h){
  // Difference of unit vectors factored to retain centimetre precision
  // rather than subtracting two numbers of order a million.
  vec2 arc=delta/R;
  float cos0=cos(cartesian.x/R),sin0=sin(cartesian.x/R),c=cos((cartesian.x+delta.x)/R);
  float z=2.*sq(sin(arc.y*.5));
  float drop=2.*sq(sin(arc.x*.5))+c*cos0*z;
  vec3 offset=mapEast*(sin(arc.x)+sin0*c*z)+mapNorth*(sin(arc.y)*c);
  return terrainBase+offset*(R+h)+planetUp*((h-altitude)-(R+h)*drop);
}
vec2 skyMap(vec3 d){
  return cartesian+vec2(asin(clamp(dot(mapEast,d),-1.,1.)),atan(dot(d,mapNorth),dot(d,planetUp)))*R;
}
`;function Li(o){const e=new ne(1,1,{minFilter:wo,magFilter:wo,depthBuffer:!1}),t=new Xo,a=new U0(new Ia(2,2),new k0({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`
      void main(){gl_Position=vec4(position,1.);}
    `,fragmentShader:`
    ${at}
    ${eo}
    ${H1}
    void main(){
      vec2 track=vec2(dot(solar,mapEast),dot(solar,mapNorth));
      float mu=dot(planetUp,solar);
      float path=exp(-max(altitude,0.)/5190.)/max(.147,mu);
      vec3 direct=exp(-vec3(.057,.112,.215)*path);
      float ridge=-1.;
      float visibility=1.;
      if(altitude<5100. && mu<.94){
        // Trace a widening footprint beyond the aircraft. A partial
        // solar disc fades across ridge crests over a few frames.
        float t=15.;
        for(int i=0;i<19;i++){
          float terrain=heightAt(cartesian+t*track,max(0.,log2(t/1411.)));
          float incline=(terrain-altitude-2.7)/t-t/(2.*R);
          ridge=max(ridge,incline);
          t*=1.516;
        }
        visibility=smoothstep(-.036,.038,mu-ridge);
      }
      float cloud=0.;
      float floorM=deck();
      if(altitude<floorM+2870. && mu>-.09 && visibility>.0){
        float stepM=2870./(32.*max(.112,mu));
        float low=max(0.,(floorM-altitude)/max(.112,mu));
        for(int i=0;i<32;i++){
          float t=low+(float(i)+.5)*stepM;
          float h=altitude+mu*t+.5*(1.-mu*mu)*t*t/R;
          float band=(h-floorM)/2870.;
          if(band>1.)break;
          vec2 uv=cartesian+track*t+terrainTime*vec2(6.,-2.);
          float moisture=macro(uv,.5);
          cloud+=wetAir(bankCoord(uv,h),band,moisture,.217)*stepM;
        }
      }
      float transmission=exp(-cloud*.84*cloudExtinction());
      float diffuse=(.84+.16*transmission)*(.67+.33*visibility);
      gl_FragColor=vec4(direct*transmission*visibility,diffuse);
    }`}));return a.frustumCulled=!1,{texture:e.texture,read(s){const f=s.getRenderTarget();s.setRenderTarget(e),s.render(a,t),s.setRenderTarget(f)}}}const sn=`
float horizon(vec2 p,float h,float scale){
  vec3 dir=vec3(dot(solar,mapEast),dot(solar,mapNorth),dot(solar,planetUp));
  if(dir.z<-.23||scale>1800.)return 1.;
  float worst=-1.;
  float jump=max(27.,scale*.74);
  for(int i=0;i<12;i++){
    if(dir.z>0.&&h+(dir.z-.05)*jump>4220.)break;
    vec2 q=p+dir.xy*jump;
    float land=heightAt(q,max(0.,log2(jump/550.)));
    float diff=(land-h-2.7)/jump-jump/(2.*R);
    worst=max(diff,worst);
    // No farther point can restore the sun once its disc is fully
    // occluded. Especially useful for the high walls of the inlet.
    if(worst>=dir.z+.024)return 0.;
    #ifdef REFLECTION
      jump*=2.47;
    #else
      jump*=1.815;
    #endif
  }
  return smoothstep(-.024,.018,dir.z-worst);
}
`,nn=`
float weatherCover(vec2 xy,vec2 direction,float mu,float height,float dist){
  float cover=macro(xy+direction*max(3100.-height,0.),1.);
  float broad=smoothstep(.31,.923,cover);
  if(altitude>10500. && mu>.009){
    vec2 advect=xy+direction*max(deck()+1110.-height,0.)+terrainTime*vec2(6.,-2.);
    float lod=clamp(log2(max(1.,dist/158000.)),0.,2.4);
    vec3 col=cloudColumn(advect,macro(advect,lod),lod+.22);
    broad=mix(broad,smoothstep(.11,.97,col.x),smoothstep(10500.,28500.,altitude));
  }
  if(dist>49000.||mu<.036||height>deck()+2870.)return broad;
  float amount=0.;
  for(int i=0;i<3;i++){
    float band=.18+.247*float(i);
    float h=deck()+2870.*band;
    if(h<=height)continue;
    vec2 uv=xy+direction*(h-height)+terrainTime*vec2(6.,-2.);
    vec3 q=bankCoord(uv,h);
    amount+=max(.0,billow(q,band,cover,1.26));
  }
  float radius=1.-smoothstep(16700.,49000.,dist);
  return mix(broad,1.-exp(-amount*mix(6.13,20.13,convection())),radius*.77);
}
`;function Fi(o){const a=new W0,s=new Jt,f=new ne(256,256,{depthBuffer:!1}),u=new te;let m=-1/0;const l={standOrigin:{value:u},standMap:{value:f.texture}},r=new Xo,i=new U0(new Ia(2,2),new k0({uniforms:{...o,standOrigin:l.standOrigin},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
    void main(){ st=uv; gl_Position=vec4(position,1.); }`,fragmentShader:`
    ${at}
    ${eo}
    ${H1}
    ${sn}
    ${nn}
    varying vec2 st;
    uniform vec2 standOrigin;
    void main(){
      vec2 p=standOrigin+(st-.5)*4096.;
      float h=heightAt(p,0.);
      if(h<0.||h>1320.){gl_FragColor=vec4(1.,1.,1.,1.);return;}
      float mu=dot(planetUp,solar);
      vec2 shift=vec2(dot(solar,mapEast),dot(solar,mapNorth))/max(.117,mu);
      float lit=horizon(p,h+5.,16.);
      float shadow=weatherCover(p,shift,mu,h,0.);
      gl_FragColor=vec4(lit*(1.-.78*smoothstep(.24,.883,shadow)),lit,1.-shadow,1.);
    }`}));return i.frustumCulled=!1,{uniforms:l,refresh(n){const{cartesian:c,solar:p,climate:h,terrainTime:b}=o,d=b.value;if(m<=d&&d-m<1.4&&u.distanceToSquared(c.value)<320**2&&s.equals(h.value)&&a.distanceToSquared(p.value)<1e-6)return;u.copy(c.value).divideScalar(16).round().multiplyScalar(16),s.copy(h.value),a.copy(p.value),m=d;const v=n.getRenderTarget();n.setRenderTarget(f),n.render(i,r),n.setRenderTarget(v)}}}function Ui(o,e,t,a){const s=d0(18017),f=j(.014,.412,.031);o(j(-.024,-.171,-.03),j(.011,.23,-.013),.041,.024,7),o(j(.011,.222,-.013),f,.025,.022,7);function u(m,l,r){const i=s(0,Z);r=Math.round(r*1.466);for(let n=0;n<r;n++){const c=(n+s(.09,.89))/r,p=i+n*2.399963+s(-.138,.138),h=j(Math.cos(p),0,Math.sin(p)),b=j(-h.z,0,h.x),d=s(.04,.33)+c*1.31,v=.137+Math.pow(c,1.8)*2.32+s(0,.36),g=l*s(.73,1.25)*(1-.41*c*c),y=g*s(.023,.044),w=s(-.72,.68),M=m.clone().addScaledVector(h,.014);M.y-=c*.093;const A=2+c*.738+s(-.062,.062);for(let T=0;T<=4;T++){const k=T*.25,x=d+k*v,z=h.clone().multiplyScalar(Math.sin(x));if(z.y=Math.cos(x),T>0){const P=x-.125*v;M.addScaledVector(h,.25*g*Math.sin(P)),M.y+=.25*g*Math.cos(P),M.addScaledVector(b,w*k*g*.058)}const S=b.clone().applyAxisAngle(z,w*k),R=S.clone().cross(z),D=y*(1-.992*k*k),E=t.length/3;for(const P of[-1,1]){const _=M.clone().addScaledVector(S,P*D),B=R.clone().addScaledVector(S,P*.36).normalize();e(_,B,(P+1)*.5,k,A)}T>0&&a.push(E-2,E-1,E,E,E-1,E+1)}}}for(const[m,l,r,i,n]of[[-.156,.707,.134,.28,68],[.176,.764,-.023,.226,61],[-.017,.969,-.136,.293,93],[.088,.564,.136,.195,49]]){const c=j(m,l,r),p=j(m*.54,l*.58+.145,r*.86);o(f,p,.016,.021,6),o(p,c,.021,.014,6),u(c,i,n)}for(let m=0;m<7;m++){const l=m*2.4,r=j(.079*Math.sin(l),-.026,.079*Math.cos(l)),i=j(Math.sin(l)*s(.124,.238),s(.244,.517),Math.cos(l)*s(.126,.251)),n=i.clone().add(j(.086,s(.013,.079),-.029));o(r,i,.0011,817e-6,3),o(i,n,826e-6,51e-5,3);for(let c=0;c<19;c++){const p=i.clone().lerp(n,c/19),h=c*.737+m,b=p.clone().add(j(s(.017,.055),s(-.024,.035),Math.cos(h)*.029)),d=j(Math.sin(h)*.00293,.00216,Math.cos(h)*.00291),g=b.clone().sub(p).normalize().clone().cross(d).normalize(),y=t.length/3;for(let w of[-1,1])e(p.clone().addScaledVector(d,w*.32),g,.5*w+.5,.33,3.11),e(b.clone().addScaledVector(d,w),g,.5*w+.5,.95,3.11);a.push(y,y+1,y+2,y+2,y+1,y+3)}}for(let m=0;m<6;m++){const l=2.4*m;u(j(.147*Math.sin(l),.073,.16*Math.cos(l)),s(.133,.27),32)}}function Vi(){const o=document.createElement("canvas");o.width=o.height=1536;const e=o.getContext("2d");e.scale(2,2);const t=d0(6599);for(let s=0;s<4;s++){let u=function(m,l,r,i,n){const c=Math.sin(r),p=-Math.cos(r),h=c*i,b=p*i;e.lineWidth=.8+n*n*.21,e.strokeStyle=f(74,110,8),e.beginPath(),e.moveTo(m,l),e.quadraticCurveTo(m+h*.53+i*.042,l+b*.5,m+h,l+b),e.stroke();const d=n>1?6:n?5:9;for(let v=0;v<d;v++){const g=.15+.85*((v+t(.12,1))/d),y=v%2?1:-1,w=r+y*t(.32,1.26),M=m+h*g,A=l+b*g;if(n>0){if(n>1&&t()<.141)continue;u(M,A,w*.853,i*t(.44,.82)*(1.08-g*.54),n-1)}else{const T=t(.39,1.31)*(.71+.32*g),k=t(1.92,5.33)*(s===0?.66:1),x=t(48,228),z=t(121,249),S=t(.82,2.34),R=Math.sin(5.7*M)*.26*S;e.save(),e.translate(M,A),e.rotate(w-Math.PI*.5);for(let D of[-1,1]){const E=S*D*(1+.18*Math.cos(A+D));e.fillStyle=f(157*T*(1+D*.119),x*(1+D*.226),z),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.57*k,E*.87+R,1.26*k,E*1.29,2.21*k,R),e.quadraticCurveTo(k,R*.11,0,0),e.fill()}e.strokeStyle=f(199*T,x*1.25,z*.76),e.lineWidth=.43,e.beginPath(),e.moveTo(-.21,0),e.quadraticCurveTo(k,R*.11,2.19*k,R),e.stroke(),e.restore()}}};e.save(),e.translate(s%2*384,Math.floor(s/2)*384),e.beginPath(),e.rect(4,4,376,376),e.clip();const f=(m,l,r)=>"rgb("+[m,l,r].map(Math.floor).join(",")+")";u(192,382,t(-.074,.074),224,3),s===2&&u(192,378,(s%2?1:-1)*.61,170,3),e.restore()}const a=new F1(o);return a.anisotropy=4,a}function _i(o,e=!1,t=!1){const a=d0(95053),s=[],f=[],u=[],m=[],l=(h,b,d,v,g)=>{s.push(...h.toArray()),f.push(...b.toArray()),u.push(d,v,g)},r=j(0,1,0),i=d0(32145);function n(h,b,d,v,g=4){const y=b.clone().sub(h),w=y.length(),M=y.normalize(),A=j().crossVectors(M,Math.abs(M.z)<.8?j(0,0,1):r).normalize(),T=j().crossVectors(M,A).normalize(),k=g>5?7:g===5?5:d>=.005?2:1;let x=s.length/3;for(let z=0;z<=k;z++){const S=z/k,R=Math.sin(S*Math.PI),D=R*w,E=h.clone().lerp(b,S).addScaledVector(A,D*i(-.084,.084)).addScaledVector(T,D*i(-.067,.067)),P=(d+(v-d)*S)*(1+R*i(-.23,.22));for(let _=0;_<=g;_++){const B=Z*_/g,L=A.clone().multiplyScalar(Math.cos(B)).addScaledVector(T,Math.sin(B));if(l(E.clone().addScaledVector(L,P),L,_/g,S*w/Math.max(.03,6*d),-1),z&&_<g){let I=x+_;m.push(I-g-1,I,I-g,I-g,I,I+1)}}x+=g+1}}function c(h,b,d,v,g){const y=b.clone().cross(r).normalize().applyAxisAngle(b.clone().normalize(),v),w=y.clone().cross(b).normalize(),M=s.length/3,A=a(-.23,.27),T=.44+a(.11,.58);for(let k=0;k<=2;k++)for(let x=0;x<=2;x++){const z=x*.5-.5,S=k*.5,R=h.clone().addScaledVector(b,S).addScaledVector(y,z*d).addScaledVector(w,(z*z*A*2+.073*Math.sin(S*Math.PI))*d).addScaledVector(r,-.13*S*S*d),D=w.clone().addScaledVector(y,-4*z*A).addScaledVector(r,S*.24).normalize();if(l(R,D,(g%2+x*.5)/2,(Math.floor(g/2)+S)/2,T*(.82+.33*S)),x<2&&k<2){const E=M+k*3+x;m.push(E,E+1,E+3,E+3,E+1,E+4)}}}const p=h=>j(.025*Math.sin(10*h),h,.037*Math.sin(h*6.1));if(t)Ui(n,l,s,m);else{const h=[-.32,.028,.16,.31,.46,.62,.81,.98],b=[.041,.022,.017,.013,.011,.009,.006,.0018];if(e)for(let d=0;d<10;d++){const v=d*2.399,g=j(Math.cos(v),0,Math.sin(v)),y=j(-g.z,0,g.x),w=g.clone().multiplyScalar(a(.17,.62)).addScaledVector(r,a(.27,.74));n(j(0,-.08,0),w,.014,.004,3);for(let M=0;M<5;M++){const A=g.clone().multiplyScalar(a(.13,.39)).addScaledVector(r,a(.12,.54)).addScaledVector(y,a(-.29,.29));c(w.clone().multiplyScalar(.28+.18*M),A,a(.39,.78),a(0,Math.PI),M%4)}}else{const d=[],v=d0(2831);for(let w=0;w<7;w++){const M=Z*w/7+v(-.29,.23),A=p(v(.051,.098)),T=j(Math.cos(M),0,Math.sin(M)).multiplyScalar(v(.047,.086));T.y=v(.002,.023),n(A,T,v(.011,.021),.0092,7);for(let k of[-1,1]){const x=M+k*v(.2,.84),z=j(Math.cos(x),0,Math.sin(x)).multiplyScalar(v(.039,.086)).add(T);z.y=v(-.037,-.017),n(T,z,k>0?.009:.006,.0019,5)}}for(let w=0;w<19;w++){let M=(w+.47)/19;const A=w*2.399+a(-.204,.204),T=.251+M*.61+a(-.022,.022);d.push(T);const k=p(T),x=a(.18,.309)*Math.pow(Math.sin(Math.PI*M*.855+.364),.56),z=j(Math.sin(A),0,Math.cos(A)),S=j(z.z,0,-z.x),R=k.clone().addScaledVector(z,x*.48).addScaledVector(r,a(.029,.138)),D=R.clone().addScaledVector(z,x*.42).addScaledVector(S,a(-.039,.039)).addScaledVector(r,a(.036,.125));n(k,R,.0113*(1-.48*M),.0064*(1-.58*M),5);const E=R.clone().addScaledVector(S,(w%2?1:-1)*.078).addScaledVector(r,.116);n(R,E,.0037,.00143,3);for(let P=0;P<3;P++){const _=E.clone().addScaledVector(z,.067).addScaledVector(S,(P-1)*.087).addScaledVector(r,.078);n(E,_,.00151,36e-5,3),c(_,z.clone().multiplyScalar(.073).addScaledVector(S,(P-1)*.088).addScaledVector(r,.124),.183,w*2.64+P*1.214,w%4)}n(R,D,.0057*(1-.49*M),.002,3);for(let P=0;P<3;P++){let _=R.clone().lerp(D,P*.5);const B=z.clone().addScaledVector(S,(P-1)*a(.58,1.55)).normalize(),L=a(.099,.173),I=_.clone().addScaledVector(B,L*.68).addScaledVector(r,a(.021,.066));n(_,I,.0031,88e-5,3);const O=I.clone().addScaledVector(B,.077).addScaledVector(S,-.096+.087*P);n(I,O,.00172,29e-5,3);for(let C=0;C<3;C++){const F=I.clone().lerp(_,.91-C*.208),q=B.clone().multiplyScalar(a(.55,1.23)).addScaledVector(r,a(-.47,.92)).addScaledVector(S,a(-.91,.91)),V=a(.089,.175);c(F,q.normalize().multiplyScalar(V),V*a(.81,1.3),C*1.775+a(-.91,.91),Math.floor(a(0,4)))}}}const g=14,y=h.concat(d).sort((w,M)=>w-M);for(let w=0;w<y.length;w++){let M=y[w],A=p(M),T=Math.max(1,h.findIndex(x=>x>=M));const k=n0.lerp(b[T-1],b[T],(M-h[T-1])/(h[T]-h[T-1]));for(let x=0;x<=g;x++){let z=Z*x/g,S=j(Math.cos(z),0,Math.sin(z)),R=s.length/3;l(A.clone().addScaledVector(S,k*(1+.14*Math.sin(z*5+M*33)+.083*Math.sin(3*z-M*13))),S,x/g,M*6,-1),x<g&&w<y.length-1&&m.push(R,R+g+1,R+1,R+1,R+g+1,R+g+2)}}}}o.setAttribute("position",new C0(s,3)),o.setAttribute("normal",new C0(f,3)),o.setAttribute("growth",new C0(u,3)),o.setIndex(m)}const Jo=`
uniform mat4 groveVP;
uniform sampler2D shadeMap;
uniform float mapGain;
float sunlightAt(vec3 point) {
  if(mapGain<=.0)return 1.;
  vec3 clip=(groveVP*vec4(point,1.)).xyz;
  float edge=max(abs(clip.x),abs(clip.y));
  if(edge>=1.)return 1.;
  vec2 uv=.5*clip.xy+.5;
  vec2 d=vec2(.59/1024.,.26/1024.);
  vec4 heights=vec4(texture2D(shadeMap,uv+d).r,texture2D(shadeMap,uv-d).r,
    texture2D(shadeMap,uv+vec2(-d.y,d.x)).r,texture2D(shadeMap,uv+vec2(d.y,-d.x)).r);
  float occlusion=dot(smoothstep(vec4(.0012),vec4(.0047),clip.z-heights),vec4(.25));
  return 1.-occlusion*mapGain*(1.-smoothstep(.71,.995,edge));
}`;function Ni(o,e,t,a,s){const f=new Ba,u=new U0(a,t);u.frustumCulled=!1,f.add(u);const m=new U0(s.list.caster,s.caster);m.frustumCulled=!1,f.add(m);const l=new ne(1024,1024,{format:j1,type:zo,minFilter:wo,magFilter:wo}),r=new Xo(-35,35,35,-35,.05,160),i=new de,n=j(),c=j(),p=j(),h=new F0;let b=-1/0,d=!1,v=1/0;const g=j(),y=j(),w=new te;return function(A){const{solar:T,planetUp:k,terrainBase:x,cartesian:z,craftHeight:S,shadeMap:R,groveVP:D,mapGain:E,mapEast:P,mapNorth:_}=o;if(E.value=0,!e.visible||T.value.dot(k.value)<.025)return;const B=o.terrainTime.value;if(E.value=1-n0.smoothstep(S.value,58,89),B>=b&&B-b<1/30&&w.equals(z.value)&&y.equals(x.value)&&g.equals(T.value)&&v===o.altitude.value&&d===s.stand.visible)return;b=B,v=o.altitude.value,d=s.stand.visible,w.copy(z.value),g.copy(T.value),y.copy(x.value),r.up.copy(Math.abs(T.value.dot(k.value))>.95?_.value:k.value),c.crossVectors(r.up,T.value).normalize(),p.crossVectors(T.value,c);const L=n.copy(x.value).addScaledVector(k.value,-S.value+6);for(const C of[c,p]){const F=z.value.x*P.value.dot(C)+z.value.y*_.value.dot(C),q=70/1024;L.addScaledVector(C,Math.round(F/q)*q-F)}r.position.copy(L).addScaledVector(T.value,80),r.lookAt(L),r.updateMatrixWorld(),h.makeScale(1/35,1/35,-1/160),D.value.multiplyMatrices(h,r.matrixWorldInverse);const I=A.getClearAlpha(),O=A.getRenderTarget();A.getClearColor(i),A.setRenderTarget(l),A.setClearColor(16777215,1),A.clear(),m.visible=s.stand.visible,A.render(f,r),A.setRenderTarget(O),A.setClearColor(i,I),R.value=l.texture}}const rn=o=>.163*o-3.68*(1-Math.cos(.234*Math.max(0,o-4.7))),na=o=>16.21-.028*Math.max(0,-o-3)**2-.023*Math.max(0,o-15)**2;function ln(o){return .307*o+.391*Math.sin(1.24*o)+.216*Math.sin(2.769*o)}function cn(o,e,t){if(o<76||o>138||e<684016||e>684069)return!1;const a=o-112;if(a>-12&&a<25&&Math.abs(e-684056+rn(a))<(t?2.01:1.96))return!0;const s=o-108;return s<9&&s>-31&&Math.abs(e-684041+ln(s))<(t?2.19:1.87)}const Ii=`
float course(float x){
  return .307*x+.391*sin(1.24*x)+.216*sin(2.769*x);
}
// Colluvium, silt and water use the same bank contour as the sedges.
// Evaluate it on the local terrain triangles. The reflected ray crosses
// a canopy above the bed, allowing the openings to move with the viewer.
vec3 streamBed(vec2 q, vec3 eye, vec3 land,float lit) {
  if(q.x< -31.||q.x>8.||abs(q.y)>14.)return land;
  float side=abs(course(q.x)+q.y);
  if(side>2.62)return land;
  vec3 gravel=texture2D(river,q*.53).rgb;
  float edges=texture2D(moss,q*.827).b;
  float width=.659+.114*sin(q.x*4.41)+.217*sin(q.x*2.07)+.513*(gravel.g-.42);
  float depth=width-side+.449*(edges-.51);
  float ends=smoothstep(-31.,-26.,q.x)*(1.-smoothstep(5.,8.,q.x));
  vec3 soil=pow(gravel,vec3(2.14))*vec3(1.267,1.04,.209);
  vec3 bed=soil*(.281+1.44*lit)*(.42+.69*edges);
  vec3 turf=vec3(.046,.078,.017)*(.359+1.39*lit)*(.072+4.72*edges*edges);
  vec3 bank=mix(turf,bed,smoothstep(-.42,-.082,depth));
  vec2 flow=vec2(1.,-.32);
  vec2 uv=vec2(q.x,q.y+.353*q.x);
  float travel=terrainTime*.233;
  vec2 low=textureLod(pebbles,uv*vec2(.124,.211)+travel*flow*.19,3.6).rg-.5;
  vec2 high=textureLod(grain,uv*vec2(.317,.69)+travel*flow*.14+.027*low,3.15).rg-.5;
  vec2 ripple=low*.283+high*.124;
  vec3 N=normalize(planetUp+ripple.x*mapEast+ripple.y*mapNorth);
  vec3 R=reflect(-eye,N);
  float y=max(.01,dot(R,planetUp));
  vec2 hit=q+vec2(dot(R,mapEast),dot(R,mapNorth))*8.4/max(.46,y);
  float sky=textureLod(leafNormals,hit*.032,.58).b;
  float open=smoothstep(.693,1.041,sky+.348*(y-.31)-.21*smoothstep(0.,.85,side));
  vec3 reflected=mix(vec3(.023,.079,.017),vec3(1.37,1.57,1.81),open*open);
  float fresnel=.036+.963*pow(1.-max(.002,dot(eye,N)),5.);
  vec3 scatter=vec3(.084,.065,.003)*(.094+.467*lit);
  vec3 waterColor=bed*vec3(.861,.771,.262)*(.851-.39*max(.0,depth))+scatter;
  waterColor+=reflected*(fresnel+.121*open)*(.466+.534*smoothstep(.21,.78,edges))+1.64*lit*pow(max(0.,dot(solar,R)),226.);
  vec3 wet=mix(bank,waterColor,smoothstep(-.051,.037,depth));
  return mix(land,wet,ends*(1.-smoothstep(1.05,1.84,side)));
}`;function Bi(o,e){const t=new e0,a=d0(21995),s=4801856,f=8159864,u=5393986,m=(i,n,c)=>[i,na(i)+c,n+rn(i)];for(let i=-74;i<160;i++){const n=i*.15;t.box(...m(n+.075,0,-.046),.145,.092,2.39,s0(6903625,a(.58,1.173)),[0,0,Math.atan((na(n+.15)-na(n))/.15)]);for(const c of[-1,1])i%2===0&&t.tube(...m(n+.071,c*1.027,.002),.011,.004,8087893,7,[Math.PI/2,0,0])}for(let i=-7;i<16;i++){const n=1.5*i;t.box(...m(n,0,-.149),.134,.147,2.69,s);for(const c of[-1,1]){const p=1.164*c;for(let h=0;h<3;h++){const b=n+.5*h;for(const[d,v,g,y]of[[-.177,.153,s,.185],[.119,.059,u,.055],[1.041,.059,s,.062],[1.096,.049,f,.037]])t.beam(m(b,p,d),m(b+.5,p,d),v,g,y)}t.box(...m(n,p,-1.25),.129,2.58,.137,s0(3157029,.86)),t.box(...m(n,p,.501),.084,1.109,.104,s0(7623994,a(.68,1.06))),t.box(...m(n,p,1.035),.099,.058,.123,s),t.box(...m(n,p,.103),.086,.206,.136,u);for(const h of[.051,.162,.971])t.tube(...m(n,p-.053*c,h),.014,.038,f,7);for(let h=1;h<14;h++){const b=n+1.5*h/14;t.box(...m(b,p,.58),.011,.924,.011,s0(6182729,a(.68,1.09)))}}}const l=new k0({uniforms:e,side:Et,vertexColors:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      ${at}
      ${eo}
      varying vec3 p,axis,location,paint;
      void main(){
        vec2 start=vec2(112.,684056.)-cartesian;
        p=surfacePoint(start+position.xz*vec2(1.,-1.),position.y);
        axis=normal.x*mapEast+normal.y*planetUp-normal.z*mapNorth;
        location=position;
        paint=color;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      ${Jo}
      ${I1}
      uniform vec3 solar,planetUp;
      uniform sampler2D barkMap,moss,noise;
      varying vec3 p,axis,location,paint;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 n=normalize(axis), eye=normalize(cameraPosition-p);
        vec2 st=location.xz+vec2(.737,.538)*location.y;
        vec3 weather=texture2D(moss,st*vec2(.689,.531)).rgb;
        float grain=texture2D(barkMap,st*vec2(3.43,.74)).r;
        float rusty=texture2D(noise,st*.389).r;
        vec3 base=paint*(.252+1.38*weather.b+.63*grain);
        base=mix(base,base*vec3(.531,.734,.475),smoothstep(.57,.84,rusty+.184*weather.r));
        float facing=clamp(dot(n,planetUp),0.,1.);
        float light=sunlightAt(p)*smoothstep(-.03,.19,dot(planetUp,solar));
        float slat=abs(fract(location.x/.15)-.5);
        float trim=1.-smoothstep(.942,1.17,abs(location.z-.163*location.x));
        float wet=smoothstep(.131,.771,weather.b)*facing;
        float mu=max(0.,dot(n,solar));
        float edge=pow(1.-max(.0,dot(n,eye)),4.);
        float shine=pow(max(0.,dot(normalize(eye+solar),n)),36.);
        vec3 result=base*(vec3(.147,.184,.183)*(.48+.73*facing)+vec3(.841,.771,.587)*mu*light);
        result+=vec3(.096,.132,.156)*wet*edge+shine*light*(.19+.58*wet);
        if(facing>.98&&location.y<16.222){
          // Dimpled black anti-slip mat over the individual timber slats.
          vec2 coord=location.xz*vec2(53.33,58.);
          vec2 net=abs(fract(coord)-.5);
          float grip=smoothstep(.274,.414,max(net.x,net.y));
          grip=mix(grip,.48,smoothstep(.414,1.,length(fwidth(coord))));
          result*=.348+1.147*grip;
          result+=vec3(.239,.271,.313)*grip*edge*rusty;
          result+=vec3(.031,.046,.063)*wet*(.27+.73*trim)*smoothstep(.17,.71,rusty);
          result*=1.-.55*smoothstep(.361,.489,slat);
          result*=.72+.28*trim;
          if(weather.b+.737*grain>.901)result+=vec3(.16,.107,.027)*(.24+light);
        }
        gl_FragColor=vec4(result*groundLight(dot(planetUp,solar)),1.);
      }`}),r=t.mesh(o,l,!1);return r.frustumCulled=!1,i=>{const n=e.cartesian.value;r.visible=i.altitude<182&&Math.abs(n.x-112)<207&&Math.abs(n.y-684056)<202}}function Oi(o,e){const t=[],a=[],s=[],f=[],u=d0(321375);function m(c,p,h,b,d){t.push(c.x,c.y,c.z),a.push(p.x,p.y,p.z),s.push(h,b,d)}function l(c,p,h,b=1){const d=new Ct(c.map(([T,k,x])=>j(T,x,-k))),v=d.getLength(),g=Math.min(63,Math.ceil(v*(b===1?11:6))+2),y=d.computeFrenetFrames(g,!1),w=d.getSpacedPoints(g),M=b===1?17:9,A=u(0,11.8);for(let T=0;T<=g;T++){const k=T/g,x=y.normals[T],z=y.binormals[T];let S=t.length/3;const R=(p+(h-p)*k)*(.979+.099*Math.sin(29*k+A)+u(-.04,.04)),D=[];for(let E=0;E<=M;E++){const P=E/M*Z,_=x.clone().multiplyScalar(Math.cos(P)).addScaledVector(z,Math.sin(P)),B=.095*Math.sin(P*4+.81*T)+.104*Math.sin(P*7+k*8+A),L=w[T].clone().addScaledVector(_,R*(1+B));if(m(L,_,A+E/M,v*k/(.159+6*p),0),D.push({p:L,n:_}),T<g&&E<M){const I=S+E;f.push(I,I+M+1,I+1,I+1,I+M+1,I+M+2)}}w[T].knots=D}for(const T of w)for(const{p:k,n:x}of T.knots)if(!(x.y<-.18||u()>.51+.61*x.y))for(let z=0;z<(b===1?9:3);z++){const S=k.clone().addScaledVector(x,-.008);S.x+=u(-.033,.033),S.z+=u(-.041,.041);const R=u(.0015,.0076),D=S.clone().addScaledVector(x,u(.011,.068));D.y+=u(-.051,.021),D.x+=u(-.023,.027);const E=t.length/3,P=u(.313,1.19);m(S,x,A,0,P*.4),m(D,x,A,1,P),m(S.add(j(R,.001,-R*.71)),x,A,0,P*.451),f.push(E,E+1,E+2)}}l([[118.03,56.92,14.65],[117.831,56.903,16.59],[117.519,57.079,17.96],[117.211,57.512,19.2],[117.321,58.123,23.89],[118.61,59.024,25.36]],.276,.102),l([[117.39,57.26,18.38],[116.75,58.42,18.71],[115.71,58.67,18.955],[115.3,58.98,19.57]],.096,.008,2),l([[117.29,57.449,19.11],[118.59,56.72,19.63],[118.956,54.5,20.212],[119.8,53.9,20.741]],.163,.019,2),l([[121.5,53.11,14],[121.77,53.64,16.91],[121.72,53.174,19.34],[121.951,52.814,22.71],[120.66,52.56,26.24]],.322,.065),l([[145.45,85.51,14.421],[144.47,85.52,15.492],[143.55,85.54,15.754],[143.02,85.382,15.391],[142.52,85.63,15.248],[141.889,85.442,15.03],[141.06,85.82,14.683]],.17,.063),l([[143.41,85.509,15.624],[143.641,85.127,16.497],[143.47,84.84,17.05],[142.941,84.64,17.456],[142.79,84.021,18.279]],.078,.021),l([[143.477,84.84,17.05],[143.163,84.704,16.772],[142.875,84.506,16.677],[142.51,84.083,16.323]],.046,.009,2),l([[142.27,85.55,15.145],[141.934,85.12,15.27],[141.168,85.35,15.396],[140.83,85.98,15.149]],.044,.011,2),l([[104.102,45.52,11.87],[103.696,44.61,12.89],[103.522,43.337,12.659],[103.972,42.493,12.461],[103.471,41.74,11.99]],.181,.098),l([[103.51,43.471,12.69],[104.036,43.481,13.212],[104.05,44.271,13.63],[104.22,45.14,13.693],[104.642,45.16,13.41]],.103,.037),l([[103.521,43.337,12.659],[103.41,42.873,12.973],[102.811,42.06,13.142],[102.371,41.812,13.99]],.071,.011,2);const r=new Ve;r.setIndex(f);for(const[c,p]of[["position",t],["normal",a],["basis",s]])r.setAttribute(c,new C0(p,3));const i=new k0({uniforms:e,side:Et,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    ${at}
    ${eo}
    attribute vec3 basis;
    varying vec3 n,st,p;
    void main(){
      vec2 delta=vec2(position.x,-position.z)-vec2(cartesian.x,cartesian.y-684000.);
      p=surfacePoint(delta,position.y);
      n=normal.x*mapEast+normal.y*planetUp-normal.z*mapNorth;
      st=basis;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <common>
    #include <logdepthbuf_pars_fragment>
    ${Jo}
        ${I1}
    uniform vec3 solar,planetUp;
    uniform sampler2D moss,barkMap,barkNormal;
    varying vec3 n,st,p;
    void main(){
      #include <logdepthbuf_fragment>
      vec3 normal=normalize(n);
      float sun=sunlightAt(p)*smoothstep(-.031,.17,dot(solar,planetUp));
      float facing=dot(normal,planetUp);
      float leaf=st.z;
      vec3 color;
      if(leaf>.001){
        color=vec3(.154,.194,.037)*leaf*(.311+1.18*sun);
      }else{
        vec2 uv=st.xy*vec2(1.,1.737);
        vec3 base=texture2D(barkMap,uv).rgb;
        vec3 slope=texture2D(barkNormal,uv).rgb*2.-1.;
        vec3 a=normalize(cross(normal,planetUp)+vec3(.00001));
        vec3 b=cross(a,normal);
        normal=normalize(normal+.871*(a*slope.x+b*slope.y));
        float colony=texture2D(moss,uv*1.67).r;
        vec3 fleece=texture2D(moss,uv*9.68).rgb;
        float acc=.57*colony+.179*base.g+.25*fleece.b+.223*facing;
        float lichen=smoothstep(.52,.673,colony-.081*facing+.104*slope.y+.044*fleece.r)*smoothstep(-.74,.19,facing);
        float wet=smoothstep(.31,.587,acc);
        float velvet=smoothstep(.468,.642,acc);
        vec3 wood=base*base*vec3(.468,.392,.349);
        wood=mix(wood,vec3(.413,.526,.487)*base.g,lichen*clamp(.13+1.62*fleece.r,.17,1.));
        wood*=mix(vec3(1.),vec3(.448,.561,.225),wet);
        wood=mix(wood,vec3(.184,.236,.026)*(.23+3.89*fleece.g*fleece.g),velvet);
        float lit=max(0.,dot(normal,solar));
        vec3 fill=vec3(.142,.181,.171)*(.659+.367*facing);
        color=wood*(fill+vec3(1.914,1.827,1.64)*lit*sun)*(.414+.71*slope.b);
        color+=vec3(.075,.107,.073)*lichen*(1.-velvet)*fleece.g;
      }
      gl_FragColor=vec4(color*groundLight(dot(planetUp,solar)),1.);
    }`}),n=new U0(r,i);return n.frustumCulled=!1,o.add(n),c=>{const{x:p,y:h}=e.cartesian.value;n.visible=c.altitude<103&&Math.abs(p-119)<105&&Math.abs(h-684058)<105}}function Hi(){const o=document.createElement("canvas");o.width=1024,o.height=1024;const e=o.getContext("2d"),t=d0(8991);function a(f,u,m){return"rgb("+Math.floor(f)+","+Math.floor(u)+","+Math.floor(m)+")"}for(const f of[-1,1])for(let u=0;u<63;u++){const m=(u+t(.1,.85))/64,r=208*((.173+.827*Math.pow(Math.sin(Math.PI*m),.53))*(.78+.69*(1-m)))*t(.84,1.1),i=t(-18,12),n=24+68*m+t(-7,9),c=907-854*m,p=t(.64,1.05);for(let h=0;h<31;h++){const b=h/31,d=1-b,v=256+f*r*b,g=c-n*b+i*b*d*4;for(const y of[-1,1]){const w=(8.7+2.1*y)*Math.pow(d,.27)*t(.69,1.14),M=p*t(.79,1.16);e.beginPath(),e.moveTo(v,g+y),e.quadraticCurveTo(v+f*2,g+w*y*.753,v+f*w*1.52,g+w*y),e.quadraticCurveTo(v+f*9.46,g+y*w*.47,v+f*5,g-1),e.fillStyle=a((187-39*y)*M,128+f*y*61,156*M+46*b),e.fill()}}e.beginPath(),e.moveTo(256,c),e.quadraticCurveTo(256+f*r*.5,c-.5*n+2*i,256+f*r,c-n),e.strokeStyle=a(214*p,112,170),e.lineWidth=2.46,e.stroke()}e.fillStyle=a(187,129,211),e.beginPath(),e.moveTo(249,1023),e.lineTo(256,21),e.lineTo(263,1023),e.fill();for(let f=0;f<109;f++){const u=t(-166,166),m=768+u*.428,l=t(14,569),r=t(-71,71),i=t(.353,1.03),n=t(1.81,6.53);e.beginPath(),e.moveTo(m-n,1024),e.bezierCurveTo(m+r,589,747+u,l+138,768+u,l),e.bezierCurveTo(747+u+n,l+138,m+r+n*1.28,589,m+n,1024),e.fillStyle=a(196*i,t(23,221),t(51,231)),e.fill()}const s=new F1(o);return s.anisotropy=2,s}function Wi(o){const e=new U1,t=d0(o?719:463),a=[],s=[],f=[],u=o?9:15,m=o?4:10;for(let l=0;l<u;l++){const r=(l+.51)/u,i=l*2.39996+t(-.193,.193),n=(1-.87*r**3)*t(.821,1.221),c=o?.528:t(.153,.242)*(.79+.29*n),p=.91+.575*r,h=(1-r)*t(.914,1.22),b=t(-.61,.761),d=a.length/3;for(let v=0;v<=m;v++){const g=v/m,y=(.61*g*g+.42*g)*n,w=(o?-.16:.07)+g*p+Math.sin(g*Math.PI)*h*.54-h*g**3*.78,M=i+g*g*.179*b;for(let A=0;A<3;A++){const T=(A-1)*c,k=w+T*b+Math.abs(T)*(o?.37:-.27);if(a.push(Math.cos(M)*y-Math.sin(M)*T,k,Math.sin(M)*y+Math.cos(M)*T),s.push(.25*A+(o?.5:0),g,r),v<m&&A<2){const x=d+v*3+A;f.push(x,x+3,x+1,x+1,x+3,x+4)}}}}return e.setAttribute("position",new C0(a,3)),e.setAttribute("parts",new C0(s,3)),e.setIndex(f),e}const $i=`
#include <common>
#include <logdepthbuf_pars_vertex>
${at}
${eo}
attribute vec3 parts;
attribute vec4 plant;
varying vec3 vPart,p;
varying vec2 state;
void main(){
  vec2 delta=plant.xy-cartesian;
  gl_Position=vec4(2.,2.,2.,1.);
  float d=length(delta);
  if(d>20.)return;
  float h=heightAt(plant.xy,0.);
  if(h<1.36||h>860.)return;
  float angle=plant.w*6.28318;
  vec2 side=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*position.xz;
  float shrink=(1.-smoothstep(14.,20.,d))*smoothstep(.28,.77,d);
  float scale=plant.z*shrink;
  vec3 offset=mapEast*side.x-mapNorth*side.y;
  offset+=mapEast*.019*parts.y*parts.y*sin(terrainTime*1.83+angle+parts.z*6.41);
  p=surfacePoint(delta,h-.061)+scale*(planetUp*position.y+offset);
  vPart=parts;
  state=vec2(plant.w,clamp(scale,.28,1.));
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  #include <logdepthbuf_vertex>
}`,Gi=`
#include <common>
#include <logdepthbuf_pars_fragment>
${Jo}
    ${I1}
    uniform vec3 solar,planetUp;
uniform sampler2D blades;
varying vec3 vPart,p;
varying vec2 state;
void main(){
  #include <logdepthbuf_fragment>
  vec3 n=normalize(cross(dFdx(p),dFdy(p)));
  vec4 s=texture2D(blades,vPart.xy);
  if(s.a<.367)discard;
  vec3 eye=normalize(cameraPosition-p);
  n=normalize(n+cross(n,planetUp)*(.61*s.g-.36)+planetUp*(s.b-.54));
  float mu=abs(dot(n,solar));
  float age=vPart.z;
  float blade=vPart.y;
  float sun=sunlightAt(p)*smoothstep(-.064,.271,dot(planetUp,solar));
  float fold=smoothstep(.071,.94,blade);
  vec3 albedo=mix(vec3(.036,.083,.013),vec3(.201,.279,.046),age);
  #ifdef SEDGE
    albedo=mix(vec3(.263,.143,.021),vec3(.134,.238,.009),smoothstep(.14,.79,state.x*.28+s.b*.61+age*.41));
    albedo*=1.062+1.02*s.b;
  #endif
  float forward=pow(max(0.,dot(-eye,solar)),5.);
  float translucency=.128+.73*mu+.694*forward;
  vec3 fill=vec3(.19,.229,.182)*(.81+age*.43);
  vec3 front=vec3(2.14,2.06,1.68)*sun*translucency;
  float vis=(.21+.79*fold)*(.661+.45*age);
  float spec=pow(abs(dot(normalize(solar+eye),n)),31.);
  vec3 light=vis*albedo*(fill+front)*(.26+1.35*s.r)*(.47+.83*s.b);
  light*=.69+.47*state.y;
  #ifdef SEDGE
    light*=vec3(1.12,1.01,.69)*(.96+.231*blade);
  #endif
  light+=spec*sun*vec3(.153,.173,.171)*vis;
  gl_FragColor=vec4(light*groundLight(dot(planetUp,solar)),1.);
}`;function gs(o,e,t){const a=Wi(t),s=new go(new Float32Array(4*(t?681:212)),4);s.setUsage(Re),a.setAttribute("plant",s);const f=new k0({uniforms:e,vertexShader:$i,fragmentShader:Gi,defines:t?{SEDGE:1}:{},side:Et}),u=new U0(a,f);u.visible=u.frustumCulled=!1,u.renderOrder=49,o.add(u);let m=0;function l(i,n,c,p){m<s.count&&s.setXYZW(m++,i,n,c,p)}function r(){a.instanceCount=m,s.clearUpdateRanges(),m&&s.addUpdateRange(0,m*4),s.needsUpdate=!0,m=0}return{mesh:u,put:l,submit:r}}function Ki(o,e){const t={...e,blades:{value:Hi()}},a=gs(o,t,!1),s=gs(o,t,!0),f=d0(67315);for(let l=0;l<665;l++){const r=f(l<240?-9:-30,l<240?2:7),i=l%2?1:-1,c=.652+.14*Math.sin(4.41*r)+.204*Math.sin(r*2.07)+f(.159,1.37)**2*1.43;s.put(108+r,684041-ln(r)+i*c,f(.248,.657),f())}s.submit();let u,m;return l=>{const{x:r,y:i}=t.cartesian.value,n=l.altitude<863&&l.clearance<28;if(s.mesh.visible=n&&Math.abs(i-684041)<37&&Math.abs(r-101)<45,a.mesh.visible=n,!n)return;const c=Math.floor(r/3.59),p=Math.floor(i/3.59);if(u===c&&m===p)return;u=c,m=p;const h=(b,d,v,g)=>{Math.abs(b-r)<25&&Math.abs(d-i)<25&&a.put(b,d,v,g)};for(let b=c-6;b<=c+6;b++)for(let d=p-6;d<=p+6;d++){const v=d0(Math.imul(b,73856093)^Math.imul(d,19349663)),g=(b+v())*3.59,y=(d+v())*3.59;if(cn(g,y,!0))continue;const w=.217+.94*v()**2;h(g,y,w,v()),v()<.18&&h(g+.5,y-.64,w*.681,v())}h(141.69,684083.64,1.255,.119),h(144.41,684084.51,.777,.42),h(144.452,684085.724,.607,.521),h(141.413,684085.719,.327,.861),h(142.98,684082.31,1.09,.72),h(105.3,684039.24,1.34,.317),h(101.62,684041.02,1.49,.75),h(99.63,684045.45,1.313,.51),h(115.921,684058.2,.982,.212),h(104.37,684040.21,1.547,.696),h(102.231,684043.617,1.224,.94),a.submit()}}const fn=12,A1=8,Po=dt/A1,ys=ut/A1;function Qi(o){const e=new Int16Array(Po*ys);for(let s=0,f=0;s<ut;s++){const u=(s>>3)*Po;for(let m=0;m<dt;m+=A1){let l=0;for(let i=0;i<A1;i++)l=Math.max(l,o[f++]);const r=u+(m>>3);e[r]=Math.max(e[r],l)}}const t=new Uint16Array(ce.width);for(let s=0;s<t.length;s++)t[s]=ce.origin[0]+s/ce.scale[0]>>3;for(let s=0,f=dt*ut;s<ce.height;s++){const u=(ce.origin[1]+s/ce.scale[1]>>3)*Po;for(let m=0;m<t.length;m++){const l=u+t[m];e[l]=Math.max(e[l],o[f++])}}const a=s=>1-Math.abs(s-2*Math.floor(s*.5)-1);return function(f,u,m){if(f>=je.west-m&&f<=je.west+ce.width*je.step+m&&u<=je.north+m&&u>=je.north-ce.height*je.step-m||Math.abs(f)<21100+m&&Math.abs(u-ga)<21100+m)return!0;f+=xa,u+=ba;const l=f*Math.PI/Ot,r=u*Math.PI/Ot,i=ma+(l-ma)*va,n=a(.5+f/Ot+Ns+.153*Math.sin(.8125*r+1.68*i)+.113*Math.sin(i*1.32-r*.5))*(dt-1),c=a(.5+u/Ot+Is+.148*Math.sin(.25*r-.89*i)-.053*Math.sin(1.75*r+2.28*i))*(ut-1),p=m*2.09*dt/Ot+2,h=m*1.74*ut/Ot+2,b=Math.max(0,n-p>>3),d=Math.min(Po-1,n+p>>3),v=Math.max(0,c-h>>3),g=Math.min(ys-1,c+h>>3);for(let y=v;y<=g;y++)for(let w=b;w<=d;w++)if(e[y*Po+w]>=108)return!0;return!1}}function Yi(o,e,t,a,s,f){const u=fn,m=Math.ceil(t/u),l=u*u,r=new go(new Float32Array(2*m*m),2,!1,l);r.setUsage(Re),o.setAttribute("tileOrigin",r);let i=1/0,n=1/0;const c=e*(u*.5+1),p=Math.SQRT2*c;return function(b,d){const v=Math.floor(b/e),g=Math.floor(d/e);if(v===i&&g===n)return;i=v,n=g;let y=0;for(let w=0;w<m;w++)for(let M=0;M<m;M++){const A=M*u-(t>>1),T=w*u-(t>>1),k=e*Math.hypot(A+u*.5,T+u*.5);k>s+p||k<a*.72-p||f((v+A+u*.5)*e,(g+T+u*.5)*e,c)&&r.setXY(y++,A,T)}o.instanceCount=y*l,y&&(r.needsUpdate=!0)}}function Xi(o,e,t,a,s,f,u,m=!1){function l(A){const T=new go(new Float32Array(t*t*2),2);return T.setUsage(Re),A.setAttribute("trunkCell",T),T}const r=l(e),i=new U1;i.setIndex(e.index);for(const A of["normal","position","growth"])i.setAttribute(A,e.attributes[A]);const n=l(i),c=new V1,p=new F0,h=new W0,b=new Ws(h,m?7.89:f?5.7:20.5),d=(A,T,k)=>{A.instanceCount=k,T.clearUpdateRanges(),k&&T.addUpdateRange(0,2*k),T.needsUpdate=!0},v=new F0,g=new te,y=new W0;let w=1/0;function M(A){const T=o.cartesian.value,k=Math.cos(T.x/Ue),x=o.mapEast.value,z=o.mapNorth.value,S=o.planetUp.value;if(p.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),v.equals(p)&&g.equals(T)&&y.equals(o.terrainBase.value)&&w===o.altitude.value)return;v.copy(p),g.copy(T),y.copy(o.terrainBase.value),w=o.altitude.value;const R=Math.floor(T.x/a)-t/2,D=Math.floor(T.y/a)-t/2;let E=0,P=0;c.setFromProjectionMatrix(p);const _=(s+1.1)**2;for(let B=0;B<t;B++)for(let L=0;L<t;L++){const I=R+L,O=D+B,C=Math.imul(I,1597334677),F=Math.imul(O,3812015801),q=Math.imul(I+O,2246822519),V=Math.imul(F^C>>>16,3266489917),N=Math.imul(q^F>>>16,668265263),$=Math.imul(C^q>>>16,198491317),Q=(Math.imul(V^$>>>13,2246822519)>>>0)/4294967295,Y=(Math.imul(N^V>>>13,2246822519)>>>0)/4294967295,U=(I+Q)*a,W=(O+Y)*a,J=U-T.x,o0=W-T.y;if(J*J+o0*o0>_||cn(U,W,f||m))continue;const t0=pa(u,U,W);t0<-1.5||t0>(f?932:1217)||m&&(t0<-.54||t0>23.4||Q<.46)||(f||n.setXY(P++,I,O),h.copy(o.terrainBase.value).addScaledVector(x,J).addScaledVector(z,o0*k).addScaledVector(S,t0-o.altitude.value+(m?3.2:f?1.2:8)),c.intersectsSphere(b)&&r.setXY(E++,I,O))}d(e,r,E),f||d(i,n,P)}return{caster:i,select:M}}function Zi(){const o=document.createElement("canvas"),e=o.getContext("2d"),t=256;o.width=t*4,o.height=t*2;const a=d0(7133),s=(l,r,i)=>"rgb("+Math.round(l*255)+","+Math.round(r*255)+","+Math.round(i*255)+")";function f(l,r,i,n,c,p){e.strokeStyle=p,e.lineWidth=c,e.beginPath(),e.moveTo(l,r),e.lineTo(i,n),e.stroke()}function u(l,r,i,n,c,p){e.fillStyle=p,e.beginPath(),e.ellipse(l,r,i,n,c,0,Z),e.fill()}for(let l=0;l<8;l++){if(e.setTransform(1,0,0,1,l%4*t,Math.floor(l/4)*t),e.save(),e.beginPath(),e.rect(1,1,t-2,t-2),e.clip(),l<5){const r=l>1,i=a(-14,14),n=p=>128+i*(1-p/249)+Math.sin(p*.052)*2.12;for(let p=244;p>22;p-=4)f(n(p),p,n(p-5),p-5,.6+p*.022,s(.13,.26,.64));const c=[];for(let p=0;p<108;p++){const h=(p+.5)/108,b=p*2.399,d=21+h*(r?187:156),v=a(.44,1)*(r?86*h**.76:87*Math.sin(h*2.96)**.66),g=n(d)+v*Math.cos(b),y=v*Math.sin(b);f(n(d+28),d+28,g,d,a(1,2.5),s(.17,.32,.47)),c.push({x:g,y:d,z:y,r:v,a:b})}c.sort((p,h)=>p.z-h.z);for(const{x:p,y:h,z:b,a:d}of c){const v=a(.62,1.23)*(r?8:16),g=a(.58,.88)*(1-h*.0021)+b*.0014,y=Math.cos(d);u(p,h,v,v*.81,.12,s(.46*g,.5+.32*y,0));for(let w=0;w<115;w++){const M=a(0,Z),A=a(.06,1.45)*Math.cos(M),T=a(.03,1.27)*Math.sin(M),k=p+A*v*1.24,x=h+T*v+(r?A*y*3.8:0),z=a(.61,1.3)*g*(.89-.59*T);u(k,x,a(.7,4.4),a(.63,2.64),M,s(z,.5+y*.25+A*.21,a(0,.16)))}}}else for(let r=0;r<234;r++){const i=a(-1,1),n=128+a(-42,42),c=a(70,218)*(1-.35*Math.abs(i)),p=.47+r/421;let h=n,b=249;for(let d=1;d<=7;d++){const v=d/7,g=n+i*(24*v+65*v*v)+12*v,y=249-v*c+Math.abs(i)*v*v*a(9,26);f(h,b,g,y,a(1.5,4.4)*(1.07-v*.92),s(p*(.23+.82*v),.5+i*.35,.29+a(0,.32))),h=g,b=y}l>5&&r%10===0&&u(h,b,2,a(7,15),i*.41,s(.93,.53,.94))}e.restore()}const m=new F1(o);return m.anisotropy=2,m}const Ji=`
#include <common>
#include <logdepthbuf_pars_vertex>
${at}
${eo}
uniform vec4 belt;
uniform sampler2D standMap;
uniform vec2 standOrigin;
#if defined(FOREST)||defined(BANK)||defined(GRASS)
 attribute vec2 tileOrigin;
#endif
#ifdef GROVE
 attribute vec2 trunkCell;
 attribute vec3 growth;
 varying vec3 partNormal;
 varying float part;
 varying float scatter;
#endif
varying vec3 world;
varying vec2 card;
#ifdef STONE
  varying vec3 pebble,rounded;
  varying float base;
#endif
varying vec3 daylight,fill,tint,airlight;
varying float fade;
vec3 hashCell(ivec2 p){
  uvec3 q=uvec3(p.xy,p.x+p.y)*uvec3(1597334677u,3812015801u,2246822519u);
  q=(q.yzx^(q>>16u))*uvec3(3266489917u,668265263u,198491317u);
  q=(q^(q.zxy>>13u))*2246822519u;
  return vec3(q)*(1./4294967295.);
}
void main(){
  gl_Position=vec4(2.,2.,2.,1.);
  float spacing=belt.x;
  int count=int(belt.y);
  ivec2 center=ivec2(floor(cartesian/spacing));
  #if defined(FOREST)||defined(BANK)||defined(GRASS)
    const int batch=${fn};
    int item=gl_InstanceID%(batch*batch);
    ivec2 cell=center+ivec2(tileOrigin)+ivec2(item%batch,item/batch);
  #elif defined(GROVE)
    ivec2 cell=ivec2(trunkCell);
  #else
    ivec2 cell=center+ivec2(gl_InstanceID%count,gl_InstanceID/count)-count/2;
  #endif
  vec3 rnd=hashCell(cell);
  vec2 xy=(vec2(cell)+rnd.xy)*spacing;
  vec2 delta=xy-cartesian;
  float r=length(delta);
  if(r>belt.w||r<belt.z*.72)return;
  float gain=smoothstep(.72,1.,r/max(.001,belt.z))*(1.-smoothstep(.75,1.,r/belt.w));
  #ifdef FOREST
    // World-locked recruitment over a broad overlap. The previous alpha
    // cutoff culled almost all opaque crowns at the same radial boundary.
    float nearFade=belt.z>0.?smoothstep(.73,1.,r/belt.z):1.;
    float limit=belt.w<600.?1400.:(belt.w<1200.?2020.:2980.);
    float outer=belt.w>1200.?.532:.742;
    float farFade=(1.-smoothstep(outer,1.,r/belt.w))*(1.-smoothstep(limit*.71,limit,altitude));
    float randomEdge=fract(7.93*rnd.x+19.831*rnd.z);
    gain=smoothstep(.0,.199,nearFade*farFade*1.2-randomEdge);
    if(gain<.001)return;
  #endif
  float lod=clamp(log2(r/2976.),0.,3.);
  vec3 mapAddr=mapping(xy);
  float h=fieldHeight(xy,mapAddr,lod);
  vec3 seed=hashCell(cell+ivec2(51,-543));
  #if defined(GRASS)
    if(h<.066||h>963.)return;
    float field=textureLod(noise,xy*.0027,.19).r;
    float herbs=textureLod(noise,xy*.0124,0.).g;
    herbs+=.774*(field-.5);
    if(h>.64&&h<2.64&&field<.461)return;
    float bank=smoothstep(.61,1.85,h)*(1.-smoothstep(3.7,7.16,h));
    if(herbs<.574+.067*rnd.z-.22*(1.-smoothstep(.13,.401,h))-.119*bank
      || h>.459&&h<3.6&&rnd.z<.584-.347*bank)return;
    if(distance(xy,vec2(108.,684041.))<13.)return;
    float k=5.+floor(seed.x*3.);
    float height=(.167+seed.z*.66)*(.41+herbs*.78)*(1.+bank*.617);
    float widthM=height*1.18;
    tint=mix(vec3(.041,.052,.023),vec3(.174,.103,.054),rnd.z);
    tint=mix(tint,vec3(.047,.079,.027),clamp(seed.y*.72+.28*field+.24*bank,0.,1.));
    float embed=.064;
  #elif defined(STONE)
    float group=textureLod(noise,xy*.013,0.).r;
    if(h<-.062 || h>8.3 || seed.y>.134+.889*group)return;
    float height=(.026+.092*pow(rnd.z,3.))*(.69+group*.539)*gain;
    float widthM=height*(1.2+seed.x*1.32);
    float embed=height*(.053-.158*rnd.x);
    tint=mix(vec3(.059,.058,.05),vec3(.344,.314,.273),seed.z)*(.74+.46*group);
  #else
    #ifdef STRAND
      if(h<.423+seed.z*.54||h>20.26||rnd.x<.475)return;
    #elif defined(BANK)
      if(h<.71+.91*seed.z||h>43.)return;
      float moisture=textureLod(noise,xy*.0026,.0).g;
      if(moisture+rnd.x*.46<.431)return;
    #elif defined(SHRUB)
      if(h<.32+seed.z*.76||h>930.)return;
      float dry=textureLod(noise,xy*.0037,.0).g;
      if(dry+.49*rnd.x<.491 || (h<1.56&&dry<.55))return;
    #else
      // Salt-tolerant stands occupy the sheltered gravel bars. Keep
      // identical recruitment for the close trees and their far crowns.
      float shelter=smoothstep(.294,.654,textureLod(noise,xy*.0026,0.).g);
      if(h<1.76+seed.y*(4.11-2.54*shelter)||h>1215.-134.*seed.x)return;
    #endif
    vec3 flora=coverAt(xy,mapAddr.xy,0.);
    float forest=density(flora);
    vec2 offset=vec2(14.,0.);
    float drop=heightAt(xy+offset,0.)-h;
    float side=heightAt(xy+offset.yx,0.)-h;
    float slope=length(vec2(drop,side))/14.;
    if(slope>1.24-rnd.z*.6+forest*.514)return;
    float stand=textureLod(noise,xy*.000382,.8).r;
    float k=floor(4.98*seed.y);
    float height=(7.39+10.8*seed.z+stand*5.76-h*.005)*clamp(spacing/10.,.86,1.14);
    height*=.52+.48*smoothstep(2.8,12.,h);
    float age=smoothstep(.075,.456,rnd.y);
    height*=.39+.61*age;
    #ifdef SHRUB
      height=(.17+seed.y*1.66+seed.x*.68)*smoothstep(.23,4.2,h)+.438;
    #endif
    #ifdef BANK
      height=(.57+2.53*seed.y+.68*seed.x)*(.47+moisture*1.37)*smoothstep(.34,1.86,h);
      k=floor(1.98*seed.z);
    #endif
    #ifdef STRAND
      height=(2.61+seed.y*4.41)*(.71+.49*seed.x);
    #endif
    // Seedlings thrive together in sheltered folds. Exposure makes a
    // windward ridge stunted and narrow. Use the same field for the
    // near branch meshes and the more distant silhouettes.
    #if defined(FOREST)||(defined(GROVE)&&!defined(STRAND)&&!defined(SHRUB))
      float maturity=smoothstep(.024,.839,.69*shelter+.42*stand+.19*age-.226*slope);
      float alpine=smoothstep(470.,1170.,h+128.*(stand-.5));
      height*=mix(.61,1.13,maturity)*(1.-.38*alpine);
      float cone=clamp(.469+.292*(1.-maturity)+.27*alpine+.21*(.5-stand),.18,.91);
      k=seed.y<cone?2.+floor(2.99*seed.y/cone):floor(1.99*(seed.y-cone)/(1.-cone));
    #endif
    float widthM=height*(k<2.?.944:.66);
    #ifdef BANK
      widthM*=1.27+.44*seed.x;
    #endif
    #ifdef FOREST
      widthM*=.73+.451*seed.x+.034*maturity;
      height*=mix(.51,1.,gain);
    #endif
    float embed=height*(.113+.088*seed.x);
    tint=mix(vec3(.013,.031,.022),vec3(.064,.077,.032),stand*.68+rnd.z*.28);
    tint*=clamp(flora.g*3.81,.69,1.48);
    tint*=vec3(.84,1.02,.915)+vec3(.362,.317,.128)*seed.z;
    tint=mix(tint,vec3(.19,.055,.022),smoothstep(.719,.994,.75*stand+.25*seed.z));
    #if defined(FOREST)||(defined(GROVE)&&!defined(STRAND)&&!defined(SHRUB))
      // Blue-green needles and warmer broadleaf tips in separate stands.
      vec3 pigment=k>=2.?vec3(.784,.753,.758):vec3(1.137,.949,.784);
      tint*=pigment*mix(vec3(1.04,.886,.698),vec3(.868,1.,.951),maturity);
    #endif
  #endif
  #ifdef FOREST
    h=ridgeHeight(xy,h,lod,max(abs(delta.x),abs(delta.y)));
  #endif
  vec3 p=surfacePoint(delta,h);
  vec3 dir=p-cameraPosition;
  float dist=length(dir);
  dir/=max(1.,dist);
  #ifdef STONE
    // Each cobble is a solid, irregular polyhedron anchored in the
    // river bed. Use the same hash as the instance for its fractures.
    float angle=seed.z*6.283185;
    vec3 a=mapEast*cos(angle)-mapNorth*sin(angle);
    vec3 b=-mapEast*sin(angle)-mapNorth*cos(angle);
    vec3 shape=position;
    float crag=dot(shape,seed-.5);
    shape+=.092*sin(position.zxy*4.6+seed.yzx*5.3);
    shape.x+=.138*shape.y;
    shape.y+=clamp(.41*crag,-.2,.2);
    float c=.53+.47*seed.y;
    rounded=normalize(shape.x*a+shape.z*b/c+shape.y*planetUp*widthM/max(.001,height));
    vec3 pos=p+(a*shape.x+b*shape.z*c)*widthM*.53+planetUp*(shape.y*height*.48-embed);
    pebble=pos-cameraPosition;
    base=shape.y*.5+.49;
  #elif defined(GROVE)
    // Yield the nearest branches when the camera crosses the canopy.
    // This cylinder ends at the crown, so it cannot open a moving hole
    // in the forest below the ship. The shadow pass uses the same fade.
    float proximity=length(vec3(delta,altitude-clamp(altitude,h,h+height)));
    #ifdef STRAND
      gain*=smoothstep(1.91,2.63,proximity);
    #elif defined(SHRUB)
      gain*=smoothstep(.31,.842,proximity);
    #else
      gain*=smoothstep(.46,1.24,proximity);
    #endif
    if(gain<=.001)return;
    // Near crowns share roots, size, seed and sun with the next LOD.
    float a=seed.x*6.283185;
    vec3 x=mapEast*cos(a)-mapNorth*sin(a);
    vec3 z=-mapEast*sin(a)-mapNorth*cos(a);
    float t=position.y;
    float taper=k>=2.?1.07-.59*max(t,0.):.93;
    vec2 bend=vec2(.282,.219)*(seed.zy-.5)*t;
    bend+=.009*vec2(sin(t*35.+seed.z*6.),sin(t*46.+rnd.x*7.));
    vec2 torque=position.xz*mat2(cos(t*3.),sin(t*3.),-sin(t*3.),cos(t*3.));
    vec2 twist=torque*(seed.x-.5)*.58;
    vec2 wind=vec2(.006,.0036)*sq(max(.0,t))*sin(terrainTime*1.61+seed.z*26.9);
    vec2 spread=position.xz*vec2(1.,.91)*taper+bend+wind+twist;
    #ifdef STRAND
      float upper=smoothstep(.37,.62,t);
      mat2 lean=mat2(.96+.47*(seed.y-.5),.41*(rnd.z-.5),.33*(seed.x-.5),.89+.368*rnd.x);
      spread=lean*position.xz+bend*(.407+.38*rnd.z)+wind+twist*.533;
      t+=upper*(.259*position.x*(seed.y-.5)+.482*position.z*(rnd.y-.5));
      t*=.79+.45*seed.z;
    #endif
    vec3 pos=p+(spread.x*x+spread.y*z+planetUp*(t*.87))*height;
    card=growth.xy;part=growth.z;
    if(part<0.)card+=rnd.xy;
    partNormal=x*normal.x+planetUp*normal.y+z*normal.z;
    scatter=clamp(.63*t+.76*length(position.xz),.079,1.);
    if(part<.0)tint=mix(vec3(.063,.049,.039),vec3(.173,.135,.103),rnd.z);
    else tint*=mix(vec3(.42,.76,.66),vec3(2.36,1.89,1.32),t*t*.51+part*.438);
  #else
    vec3 across=normalize(cross(dir,planetUp));
    vec3 axis=normalize(mix(planetUp,normalize(cross(across,dir)),.76*smoothstep(.38,.98,-dot(dir,planetUp))));
    p+=planetUp*(.017*height*position.y*sin(terrainTime*1.48+seed.z*13.));
    #ifdef FOREST
      // Foreshorten a crown as the pilot passes overhead. Tilt within
      // the silhouette but keep the root anchored to the hillside.
      float overhead=smoothstep(.53,.97,-dot(dir,planetUp));
      float span=height-embed;
      float extent=mix(height,widthM*.88,overhead*.78);
      vec3 centre=p+.48*span*mix(axis,planetUp,overhead);
      float lean=fract(9.48*seed.z+1.63*rnd.y)*.204-.106;
      vec3 pos=centre+across*(position.x*widthM+position.y*lean*height)
                      +axis*(position.y-.59)*extent;
    #else
      vec3 pos=p+across*(position.x*widthM)+axis*(position.y*height-embed);
    #endif
  #endif
  world=pos;
  vec4 vpos=viewMatrix*vec4(pos,1.);
  gl_Position=projectionMatrix*vpos;
  #include <logdepthbuf_vertex>
  #ifdef CAST
    fade=gain;return;
  #endif
  #ifdef STONE
    card=position.xz*.18+seed.xy;
  #elif !defined(GROVE)
    float u=position.x;
    #ifdef FOREST
      if(rnd.z<.5)u=-u;
    #endif
    card=vec2(mod(k,4.)+u+.5,1.-floor(k*.25)+position.y)*vec2(.25,.5);
  #endif
  float mu=dot(normalize(planetUp*(R+altitude)+p-terrainBase),solar);
  float lit=smoothstep(-.042,.054,mu);
  float shade=1.;
  #ifndef STONE
  #ifndef GRASS
    vec2 L=vec2(dot(solar,mapEast),dot(solar,mapNorth));
    vec3 gradient=normalize(vec3(-drop,-side,14.));
    float facing=max(.0,dot(gradient,vec3(L,mu)));
    vec3 canopyLight=textureLod(standMap,(xy-standOrigin)/4096.+.5,0.).rgb;
    shade=canopyLight.r*(.142+.92*facing);
    tint*=mix(.842,1.,canopyLight.g);
    tint*=.62+.36*forest;
    #ifdef FOREST
      // Match the foliage colour on the terrain as real crowns become
      // subpixel. Preserve shade from the underlying slope and density.
      float distant=smoothstep(480.,1510.,r);
      vec3 understory=mix(vec3(.034,.048,.022),tint,.41);
      tint=mix(tint,understory,distant)*mix(1.,.664,distant);
      shade*=.674+.294*seed.y+.211*shelter;
    #endif
  #endif
  #endif
  // Use the same air column as the soil at this short range.
  float tau=exp(-dist*.000051*climate.x);
  daylight=vec3(2.23,2.06,1.91)*(tau*lit*shade*.67);
  fill=vec3(.132,.197,.244)*tau;
  float horizon=smoothstep(-.096,.101,mu);
  vec3 air=vec3(.385,.534,.772)*horizon;
  airlight=air*(1.-exp(-vec3(.000046,.000059,.000083)*dist*climate.x));
  #if defined(FOREST)||defined(GROVE)
    airlight*=clamp(.27+.58*flora.g/.331+.36*stand,.41,1.14);
  #endif
  fade=gain;
  #ifdef GROVE
    // Leaf area above a branch limits how much sky it can see.
    // Direct light travels through the canopy from the shadow pass.
    float openness=exp(-2.36*max(.0,.89-scatter));
    fill*=vec3(1.24,1.03,1.03)*(.981+1.17*openness);
    if(part>.0)tint*=mix(vec3(.56,.87,.79),vec3(1.27,1.08,1.28),seed.x);
    #ifdef SHRUB
      fill*=.877;
      tint*=vec3(.673,.824,.616);
    #endif
    daylight*=vec3(2.74,2.63,2.13)*(.91+.51*scatter);
    // Diffuse light scattered by moisture trapped between the crowns.
    float fog=smoothstep(.74,1.57,climate.x)*(1.-smoothstep(30.,238.,altitude));
    float veil=1.-exp(-.00019*fog*min(1800.,dist*dist));
    airlight+=vec3(.589,.676,.562)*veil*lit*(.083+1.53*scatter);
    daylight*=1.-.51*fog;
    fill*=mix(vec3(1.),vec3(.752,.861,.524),fog);
    // Under the canopy the sun and open sky are often blocked together.
    // The narrow vertical scattering path remains open near the tips.
    fill*=mix(.843,1.07,scatter);
  #endif
  #ifndef STONE
    daylight*=.52+.45*max(.05,mu);
    tint*=.8+.49*seed.z;
    fill+=vec3(.009,.008,.005);
  #endif
  vec3 earthshine=groundLight(mu);
  float twilight=1.-smoothstep(-.223,.03,mu);
  tint=mix(tint,vec3(dot(tint,vec3(.232,.697,.071))),.728*twilight);
  fill*=earthshine;
  daylight*=earthshine;
  airlight+=nightAir(mu)*(1.-exp(-vec3(.000046,.000059,.000083)*dist*climate.x));
}`,el=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D atlas;
varying vec3 world;
#ifndef CAST
  ${Jo}
#endif
#ifdef GROVE
  varying vec3 partNormal;
  varying float part,scatter;
  uniform sampler2D leafMap,barkMap,barkNormal,moss;
#endif
#ifdef STONE
  uniform sampler2D cliff;
#endif
uniform vec3 solar,planetUp,mapEast;
varying vec2 card;
#ifdef STONE
  varying vec3 pebble,rounded;
  varying float base;
#endif
varying vec3 daylight,fill,tint,airlight;
varying float fade;
void main(){
  #include <logdepthbuf_fragment>
  #ifdef GROVE
    vec4 leaf=texture2D(leafMap,card);
    float alive=part<.0?1.:leaf.a;
    #ifdef STRAND
      alive=1.;
    #endif
    float mask=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    #ifndef CAST
       if(length(world-cameraPosition)<(part<0.?.171:.521))discard;
    #endif
    if(alive<.495 || fade<mask)discard;
    #ifdef CAST
      gl_FragColor=vec4(-((viewMatrix*vec4(world,1.)).z)/160.);
      return;
    #else
      float lit=(.006+.994*sunlightAt(world))*smoothstep(-.035,.077,dot(planetUp,solar));
      vec3 bounce=fill*(.759+.28*lit+.231*scatter);
      float incidence=dot(normalize(partNormal),solar);
      vec3 c;
      if(part<.0){
        // Transport a scanned normal around the branch. The leaf normal
        // and wood tangent both stay in metre space as the camera banks.
        vec2 woodUV=card*vec2(1.,1.79);
        vec3 bark=texture2D(barkMap,woodUV).rgb;
        vec3 tangentN=texture2D(barkNormal,woodUV).rgb*2.-1.;
        vec3 normal=normalize(partNormal);
        vec3 x=normalize(cross(planetUp,normal)+vec3(.000001));
        vec3 y=cross(normal,x);
        vec3 woodN=normalize(normal+.857*(tangentN.x*x+tangentN.y*y));
        float relief=.31+.69*clamp(tangentN.z+.39*tangentN.y,.0,1.);
        vec3 lichen=texture2D(barkMap,woodUV*3.29+vec2(.391,.12)).rgb;
        // Water and microflora collect on the top faces of low limbs.
        // Break the edge of a colony at three independent frequencies.
        float up=dot(woodN,planetUp);
        vec3 colony=texture2D(moss,woodUV*vec2(1.4,.81)).rgb;
        float cushion=texture2D(moss,woodUV*vec2(13.7,9.31)+.193).g;
        float amount=.634*colony.r+.161*lichen.g+.223*cushion+.19*up+.141*(.46-scatter);
        float wet=smoothstep(.373,.548,amount);
        float mat=smoothstep(.552,.677,amount);
        vec3 pigment=pow(bark,vec3(2.23))*vec3(.409,.392,.348)*relief;
        pigment*=mix(vec3(1.02,.851,.789),vec3(.349,.548,.25),wet);
        vec3 velvet=mix(vec3(.043,.079,.006),vec3(.289,.332,.06),smoothstep(.27,.75,lichen.r+.14*up));
        pigment=mix(pigment,velvet*(.167+3.57*cushion*cushion)*relief,mat);
        float grazing=max(0.,dot(woodN,solar));
        c=pigment*(bounce*(.42+.425*relief)+daylight*lit*grazing*(.851-.31*mat));
        c+=vec3(.029,.028,.023)*pow(max(.0,dot(normalize(solar+normalize(cameraPosition-world)),woodN)),22.)*lit;
      }
      #ifdef STRAND
      else{
        float senescent=smoothstep(2.497,2.662,part+.083*card.y);
        float rib=exp(-abs(card.x-.5)*25.);
        vec3 leafColor=mix(vec3(.052,.091,.019),vec3(.23,.141,.062),senescent);
        if(part>3.){
          float taper=1.-smoothstep(.62,.976,card.y);
          if(abs(card.x-.5)>.47*taper)discard;
          leafColor=vec3(.431,.346,.169)*(.38+.981*leaf.r);
        }
        leafColor*=.68+.46*scatter;
        vec3 vein=texture2D(barkMap,vec2(card.x*1.7,card.y*.24+part*.55)).rgb;
        leafColor*=.69+.558*vein.g+.32*rib;
        float openTip=.218+.99*card.y;
        float shine=pow(abs(dot(normalize(partNormal),normalize(solar+normalize(cameraPosition-world)))),35.);
        float transmission=abs(incidence)*.66+.34*max(0.,-incidence);
        c=leafColor*openTip*(fill*1.28+daylight*(.12+transmission)*lit);
        c+=vec3(.119,.123,.089)*lit*shine*card.y;
      }
      #else
      else{
        // Coverage filtering includes transparent pixels. Remove their
        // black contribution before lighting the surviving fragments.
        leaf.rgb=min(vec3(1.),leaf.rgb/max(.51,leaf.a));
        float sunFall=abs(incidence);
        float edge=pow(max(.0,dot(normalize(world-cameraPosition),solar)),5.);
        float transmission=(.29+.88*edge)*leaf.b;
        float gain=clamp((.33+.97*leaf.r)*(sunFall*.93+.09)+transmission,.08,1.68);
        vec3 pigment=tint*(.315+leaf.r*1.48)*mix(vec3(.67,.445,.312),vec3(1.19,1.063,1.21),leaf.b);
        float dapple=clamp(.23+1.17*leaf.g+(leaf.b-.68)*.81,.29,1.42);
        c=pigment*dapple*(bounce*(.34+1.19*leaf.g)+daylight*gain*lit*(.49+.821*leaf.g));
        // A waxy cuticle returns a small white lobe. Use the blade
        // orientation stored in the two sides of each leaf.
        float closeView=1.-smoothstep(1.5,12.,length(world-cameraPosition));
        if(closeView>.0){
          vec3 tilted=normalize(partNormal+planetUp*(leaf.g-.5)*1.33+mapEast*(leaf.r-.5)*.79);
          vec3 halfV=normalize(solar+normalize(cameraPosition-world));
          float gleam=pow(abs(dot(tilted,halfV)),24.);
          c+=vec3(.109,.121,.082)*lit*gleam*closeView*leaf.b;
          c*=mix(1.,clamp(.59+.87*leaf.r,.52,1.39),closeView);
        }
        c+=vec3(.026,.028,.019)*lit*pow(leaf.g,5.)*(.1+scatter);
      }
      #endif
    #endif
  #elif defined(STONE)
    vec3 face=normalize(cross(dFdx(pebble),dFdy(pebble)));
    vec3 N=normalize(mix(face,rounded,.517));
    vec3 stone=texture2D(cliff,card).rgb;
    vec3 c=tint*(fill*1.13+daylight*max(.0,dot(solar,N)));
    c*=smoothstep(.212,.831,base)*.847+.118;
    c*=clamp(stone*2.17,.31,1.612);
  #else
    vec4 leaf=texture2D(atlas,card);
    if(leaf.a*fade<.32)discard;
    float sunSide=(mat3(viewMatrix)*solar).x;
    float exposure=clamp(leaf.r*1.45-.23+sunSide*(leaf.g-.5)*.96,0.,1.1);
    vec3 c=tint*(.58+leaf.r)*(fill+daylight*exposure*sunlightAt(world));
    #if defined(FOREST)||defined(BANK)
       // Differentiate crowns across a stand. Lower leaves lose
       // skylight where they intersect the understory.
       float canopyY=fract(card.y*2.);
       // Backlighting at the crown edge. Use the leaf texture's
       // azimuth coordinate to break up the smooth silhouette.
       float rim=smoothstep(.73,.978,canopyY)*max(.0,leaf.g-.26);
       c+=daylight*tint*rim*.46;
       c*=(.484+.97*leaf.r+.42*leaf.g)*(.514+.618*smoothstep(.091,.584,canopyY));
    #endif
    #ifdef GRASS
      c*=.38+leaf.b*1.57;
    #endif
  #endif
  #ifndef CAST
    gl_FragColor=vec4(airlight+c,1.);
  #endif
}`;function tl(o,e,t){const a=Fi(e),s=Qi(t),f=Bi(o,e),u=Oi(o,e),m=Ki(o,e),l={value:Zi()},r={value:Vi()},i=[];function n(A,T,k,x,z,S){const R=new U1,D=A==="SHRUB",E=A==="STRAND",P=A==="GROVE"||D||E;if(P)_i(R,D,E);else if(A==="STONE"){const C=new dr(1,0),F=C.attributes.position,q=[],V=[];for(let N=0;N<F.count;N++){const $=[F.getX(N),F.getY(N),F.getZ(N)];let Q=V.findIndex(Y=>Y.every((U,W)=>U===$[W]));Q<0&&(Q=V.push($)-1),q.push(Q)}R.setAttribute("position",new C0(V.flat(),3)),R.setIndex(q),C.dispose()}else R.setAttribute("position",new C0([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),R.setIndex([0,1,2,0,2,3]);R.instanceCount=k*k;const _={...e,...a.uniforms,atlas:l,leafMap:r,belt:{value:new Jt(T,k,x,z)}},B=new k0({uniforms:_,defines:E?{GROVE:1,STRAND:1}:D?{SHRUB:1,GROVE:1}:{[A]:1},side:P?Et:$s,vertexShader:Ji,fragmentShader:el}),L=new U0(R,B);L.frustumCulled=!1,L.renderOrder=50,o.add(L);const I=["FOREST","BANK","GRASS"].includes(A)?Yi(R,T,k,T<5?0:x,z,s):null,O=P?Xi(e,R,k,T,z,D,t,E):null;return i.push({stand:L,ceiling:S,type:A,submit:I,list:O}),{stand:L,list:O}}n("GRASS",.336,236,0,39,66),n("STONE",.142,164,0,11.44,24);const{stand:c}=n("BANK",1.741,152,19,128,138),{stand:p,list:h}=n("SHRUB",2.11,26,0,26,930),{stand:b,list:d}=n("GROVE",4.5,20,0,43,1350),v=({material:A})=>new k0({uniforms:A.uniforms,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:A.side,defines:{...A.defines,CAST:1}}),g=v(b),y=n("STRAND",5.61,20,0,49,75);y.caster=v(y.stand);const w=Ni(e,b,g,d.caster,y),{stand:M}=n("FOREST",4.5,238,44,523,1400);return n("FOREST",8.1,265,408,1052,2020),n("FOREST",12.5,251,855,1555,2980),{draw(A,T){i.some(({stand:k})=>k.visible)&&a.refresh(A),b.visible&&d.select(T),p.visible&&h.select(T),y.stand.visible&&y.list.select(T),w(A)},trees:i.filter(A=>A.type==="FOREST"||A.type==="BANK").map(A=>A.stand),update(A){f(A),u(A),m(A);for(const{stand:T,ceiling:k,submit:x}of i)T.visible=A.altitude<k,T.visible&&x&&(x(e.cartesian.value.x,e.cartesian.value.y),T.visible=T.geometry.instanceCount>0);c.visible&&=A.clearance<119,p.visible&&=A.clearance<52,y.stand.visible&&=A.clearance<67,b.visible&&=A.clearance<89,M.material.uniforms.belt.value.z=b.visible?41:0}}}const $e=18;function ws(o,e){const t=[];for(let a=-3;a<=12;a++){const s=4*2**a;let f=1;a>=3&&a<=5&&(f=2),e&&a===2&&(f=2),e&&a>=3&&a<=5&&(f=4),a===6&&(f=e?4:2),a===7&&e&&(f=2),o&&(f=Math.max(1,f/2));const u=s/f;t.push({step:u,extent:72*s,side:72*f/$e})}return t}function dn(o,e=!1){const t=ws(e,!1),a=ws(e,!0),s=new U1,f=[],u=[];for(let h=0;h<=$e;h++)for(let b=0;b<=$e;b++){const d=h*($e+1)+b;f.push(b,h,0),b<$e&&h<$e&&u.push(d,d+1,d+$e+1,d+$e+1,d+1,d+$e+2)}s.setAttribute("position",new C0(f,3)),s.setIndex(u);const m=a.reduce((h,b)=>h+4*b.side*b.side,0),l=new go(new Float32Array(m*4),4);l.setUsage(Re);const r=new go(new Float32Array(m),1);r.setUsage(Re),s.setAttribute("region",l),s.setAttribute("band",r),s.instanceCount=0;const i=new F0,n=new V1,c=Array.from({length:4},()=>new W0);function p(h){h.updateMatrixWorld();const b=h.fov<34?a:t;i.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),n.setFromProjectionMatrix(i);const d=o.altitude.value,v=o.terrainBase.value,g=o.cartesian.value,y=o.planetUp.value,w=Math.cos(g.x/Ue);for(let x=0;x<4;x++){const z=n.planes[x],S=z.normal,R=S.dot(y);c[x].set(S.dot(o.mapEast.value),S.dot(o.mapNorth.value)*w,z.distanceToPoint(v)-d*R+Math.max(0,R*4320))}const M=o.craftHeight.value,A=M>47400?10:M>6200?7:M>1020?5:M>150?3:0,T=Math.sqrt(2*Math.max(d,0)*51e4)+93e3;let k=0;for(let x=A;x<b.length;x++){const{step:z,extent:S,side:R}=b[x],D=$e*z,E=x===A?0:R/2,P=b[x+1]?.step??z,_=D*.72+P*1.56+S*.014+2.4*S*S/Ue;for(let B=-R;B<R;B++)for(let L=-R;L<R;L++){if(L>=-E&&L<E&&B>=-E&&B<E)continue;const I=(L+.5)*D,O=(B+.5)*D;let C=0;for(;C<4;C++){const F=c[C];if(F.x*I+F.y*O+F.z<-_)break}C<4||(l.setXYZW(k,L*D,B*D,z,P),r.setX(k++,S))}if(S>=T)break}s.instanceCount=k;for(const x of[l,r])x.clearUpdateRanges(),k&&x.addUpdateRange(0,k*x.itemSize),x.needsUpdate=!0}return{geometry:s,prepare:p}}function ol(o,e,t){const a=new Gs,s=new W0,f=new ne(1,1,{generateMipmaps:!0,minFilter:L1}),u=new de,m=new te,l=new Ba,r=new k0({vertexShader:e.material.vertexShader,fragmentShader:e.material.fragmentShader,defines:{REFLECTION:1},uniforms:o}),i=dn(o,!0),n=new U0(i.geometry,r);n.frustumCulled=!1,l.add(n);const c=t.map(w=>{const M=new U0(w.geometry,w.material);return M.frustumCulled=!1,M.renderOrder=w.renderOrder,l.add(M),M}),p=new F0,h=new F0,b=new te,d=new W0,v=new Jt;let g=-1/0,y;return function(M,A,T){const{planetUp:k,terrainBase:x,altitude:z,waterView:S,mirrorVP:R,mirrorGain:D}=o,E=k.value,P=z.value+s.subVectors(A.position,x.value).dot(E);if(D.value=1-n0.smoothstep(P,900,2650),!D.value||P<0)return;M.getDrawingBufferSize(m);const _=Math.min(.41,Math.sqrt(357e3/(m.x*m.y))),B=Math.ceil(m.x*_),L=Math.ceil(m.y*_),I=o.terrainTime.value;if(I>=g&&I-g<1/30&&B===f.width&&L===f.height&&y===P&&p.equals(A.matrixWorld)&&h.equals(A.projectionMatrix)&&b.equals(o.cartesian.value)&&d.equals(o.solar.value)&&v.equals(o.climate.value))return;g=I,y=P,p.copy(A.matrixWorld),h.copy(A.projectionMatrix),d.copy(o.solar.value),b.copy(o.cartesian.value),v.copy(o.climate.value),f.setSize(B,L),a.position.copy(A.position).addScaledVector(E,-2*P),a.up.set(0,1,0).applyQuaternion(A.quaternion).reflect(E),a.lookAt(A.getWorldDirection(s).reflect(E).add(a.position)),a.aspect=A.aspect,a.fov=2*Math.atan(Math.tan(A.fov*Math.PI/360)*1.14)*180/Math.PI,a.near=.5,a.far=A.far,a.updateProjectionMatrix(),a.updateMatrixWorld(),i.prepare(a),R.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),M.getClearColor(u);const O=M.getClearAlpha();M.setRenderTarget(f),M.setClearColor(0,0),M.clear();for(let C=0;C<c.length;C++)c[C].visible=P<444&&t[C].visible;T?.visible&&l.add(T),M.render(l,a),T?.visible&&l.remove(T),M.setRenderTarget(null),M.setClearColor(u,O),S.value=f.texture}}const al=`
// Directional gravity waves. Their phase velocity follows the deep
// water dispersion relation. Evaluate the same phases at both levels.
vec3 waves(vec2 delta,float t){
  vec4 kx=vec4(.061,-.091,.184,.336);
  vec4 ky=vec4(.114,.189,.235,.329);
  vec4 k=sqrt(kx*kx+ky*ky);
  vec4 start=mod(cartesian.x*kx+cartesian.y*ky,6.2831853);
  vec4 a=start+kx*delta.x+ky*delta.y-sqrt(9.4*k)*t;
  vec4 h=vec4(.146,.081,.057,.027);
  vec4 grad=-cos(a)*h;
  return vec3(dot(grad,kx),dot(grad,ky),dot(h,sin(a)))*clamp(climate.y,.026,2.3);
}
`,sl=`
#ifndef REFLECTION
uniform sampler2D waterView,seaSlope;
uniform mat4 mirrorVP;
uniform float mirrorGain;
vec3 ripples(float t,float dist){
  const mat2 turn=mat2(.861,.508,-.508,.861);
  vec3 wave=waves(patchXY,t);
  vec3 large=texture2D(seaSlope,fract(cartesian/763.)+patchXY/763.-vec2(.0031,.0078)*t).xyz-.5;
  vec2 mid=fract(turn*cartesian/201.)+turn*patchXY/201.;
  vec3 chop=texture2D(seaSlope,mid-vec2(.0047,.014)*t+.011*large.xy).xyz-.5;
  vec2 fine=fract(cartesian/31.)+patchXY/31.;
  vec3 detail=texture2D(seaSlope,fine-vec2(.019,.037)*t+.046*chop.xy).xyz-.5;
  vec2 grad=.286*large.xy+.316*(chop.xy*turn)+.296*detail.xy;
  grad*=sqrt(max(.005,climate.y))*(.91+.32*large.b);
  vec2 tilt=wave.xy*(1.-smoothstep(1130.,2640.,dist))+grad;
  return vec3(tilt,large.z+.46*chop.z+.073*wave.z);
}
// At orbital heights a pixel contains hundreds of metres of ocean.
// Integrate a distribution of wind wave slopes instead of sampling one
// facet. The ray tangent to a spherical world is different at every pixel.
vec3 farSea(vec2 xy,vec3 eye,vec3 light,vec3 up,float direct){
  float view=max(.011,dot(eye,up));
  float day=dot(light,up);
  float sun=max(.012,day);
  vec3 H=normalize(eye+light);
  float slope=max(.05,dot(H,up));
  float cosI=clamp(dot(eye,H),.0,1.);
  vec3 windlet=textureLod(noise,xy/237800.+terrainTime*vec2(.00004,-.00002),.61).rgb;
  float breeze=textureLod(noise,xy/42100.+.034*windlet.rg,1.15).a;
  float velocity=clamp((climate.y+.04)*(1.31+3.61*windlet.g+2.94*breeze),.16,14.);
  vec3 across=normalize(cross(up,mapNorth+.19*mapEast));
  vec3 along=cross(across,up);
  vec2 facet=vec2(dot(H,across),dot(H,along))/slope;
  vec2 variance=vec2(.0011+.00079*velocity,.0048*velocity+.002);
  // Two superimposed wave systems. The sky between the high ripples
  // retains a weak broad reflection from the longer gravity swell.
  float density=exp(-.5*dot(facet*facet,1./variance))/(6.283185*sqrt(variance.x*variance.y)*sq(sq(slope)));
  density=.78*density+.22*exp(-dot(facet,facet)*10.6)*3.374;
  float index=1.337;
  float cosT=sqrt(1.-(1.-cosI*cosI)/(index*index));
  float F=.5*(sq((cosI-index*cosT)/(cosI+index*cosT))+sq((index*cosI-cosT)/(index*cosI+cosT)));
  // Light lost between the sun and the water. The path back to the
  // camera is integrated separately with the rest of the atmosphere.
  vec3 incident=exp(-vec3(.095,.174,.328)/sqrt(.0049+sun*sun));
  float mask=1./(1.+.024/sun+.022/view);
  float glint=F*density*mask/(4.*view);
  vec3 spec=vec3(15.13,11.37,5.64)*glint*incident*direct*mix(.893,.948,smoothstep(.27,.63,sun))*smoothstep(-.009,.054,day);
  float grazing=pow(1.-view,4.);
  vec3 sea=vec3(.0046,.0179,.029)*(.31+.81*direct);
  sea+=vec3(.047,.122,.245)*(.12+grazing*.92)*smoothstep(-.14,.21,day);
  return sea+spec;
}
vec3 sea(vec2 xy,float h,vec3 eye,vec3 light,vec3 up,float dist,float direct){
  float unresolved=smoothstep(10500.,28500.,altitude);
  if(unresolved>=1.)return farSea(xy,eye,light,up,direct);
  vec3 tangent=ripples(terrainTime,dist);
  float wind=smoothstep(.87,2.7,climate.y);
  vec3 n=normalize(up+mapEast*tangent.x+mapNorth*tangent.y);
  float face=max(0.,dot(n,eye));
  vec3 r=reflect(-eye,n);
  float eta=clamp(dot(up,r),.018,1.);
  float toward=max(0.,dot(r,light));
  vec3 sky=mix(vec3(.248,.412,.702),vec3(.038,.171,.423),sqrt(eta));
  sky+=vec3(.41,.367,.348)*pow(toward,17.);
  float fresnel=.021+.892*pow(1.-face,5.);
  float shallows=exp(min(0.,h)*.043);
  vec3 deep=mix(vec3(.0016,.011,.028),vec3(.009,.066,.078),shallows);
  vec3 foam=texture2D(noise,xy*.004).rgb;
  float surf=(1.-smoothstep(0.,1.76,-h+foam.g*3.2))*(.117+.39*foam.r);
  float white=smoothstep(.389,.541,tangent.z+foam.g*.086)*(.074+.64*wind);
  if(harborActive>.5){
    float shoal=texture2D(noise,xy*.00035).g;
    deep+=vec3(.013,.063,.073)*(.27+.68*shoal)*(.72+.59*foam.b);
    sky=mix(sky,vec3(.56,.63,.71),.33);
    white*=.27+smoothstep(.48,.71,foam.r);
  }
  float rough=.00048+.00068*wind+smoothstep(200.,45000.,dist)*.0049;
  vec2 swell=textureLod(seaSlope,xy/3945.-terrainTime*vec2(.001,.002),clamp(log2(max(1.,dist*.000088)),0.,4.)).xy-.5;
  vec3 crest=normalize(n+(mapEast*swell.x+mapNorth*swell.y)*.176*smoothstep(661.,3544.,dist));
  float sunAngle=clamp(dot(normalize(eye+light),crest),0.,1.);
  float glitter=rough/max(.0000002,3.14159*sq(1.-sunAngle*sunAngle*(1.-rough)));
  float speckle=pow(max(0.,texture2D(noise,xy*.002+terrainTime*.012).a),9.)*smoothstep(.25,1.,climate.y);
  float spec=glitter*(.061+.267*pow(1.-max(0.,dot(eye,normalize(eye+light))),5.));
  spec+=speckle*4.*pow(toward,29.)*(1.-smoothstep(0.,3600.,dist));
  float chopFlash=smoothstep(.204,.33,tangent.z)*pow(max(0.,dot(-eye,light)),4.);
  spec+=6.2*wind*chopFlash*(1.-smoothstep(1600.,5200.,dist));
  vec3 reflected=sky*(.056+.89*smoothstep(-.21,.25,dot(light,up)));
  if(mirrorGain>.001){
    vec4 clip=mirrorVP*vec4(point,1.);
    vec2 uv=clip.xy/clip.w*.5+.5;
    vec3 change=mat3(viewMatrix)*(n-up);
    // The virtual image approaches the true shoreline as the
    // reflected object approaches the water plane.
    float bank=smoothstep(.1,34.,-h);
    float deflect=(.11+.89*bank)*mix(1.65,.462,smoothstep(130.,1640.,dist));
    vec2 undistorted=uv;
    uv+=vec2(change.x*.075,change.y*.079+(tangent.x+tangent.y)*.114)*deflect;
    float border=1.-smoothstep(.458,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
    float blur=.1+climate.y*.58+smoothstep(32.,1354.,dist)*.91;
    vec4 image=textureLod(waterView,uv,blur);
    vec4 local=textureLod(waterView,undistorted,blur+1.23);
    // Premultiplied coverage. A perturbation pointing into a nearby
    // bank still sees the foreground bank, even below its silhouette.
    vec3 miss=mix(reflected,local.rgb,local.a*(1.-.84*bank));
    vec3 sampleColor=image.rgb+miss*(1.-image.a);
    reflected=mix(reflected,sampleColor,mirrorGain*border);
  }
  reflected=mix(reflected,sky*.59,wind*.29);
  vec3 water=deep*(.24+direct*.88);
  water=mix(water,reflected,fresnel);
  water+=vec3(1.07,.963,.834)*spec*direct;
  water=mix(water,vec3(.64,.72,.76)*(.19+direct),max(white,surf));
  if(unresolved>.0)return mix(water,farSea(xy,eye,light,up,direct),unresolved);
  return water;
}
#endif
`,un=at+eo+al+`
varying vec3 point;
varying vec2 patchXY;
varying vec4 slopeJacobian;
varying float sunVis;
`,nl=`
#include <common>
#include <logdepthbuf_pars_vertex>
`+un+`
attribute vec4 region;
attribute float band;
${sn}
void main(){
  // Keep survey samples stationary in the world even as the aircraft
  // moves across the patch. The last rows converge on the adjacent grid.
  vec2 local=region.xy+position.xy*region.z;
  vec2 grid=floor(cartesian/region.z)*region.z+local;
  float morph=smoothstep(.72,1.,max(abs(local.x),abs(local.y))/band);
  vec2 coords=mix(grid,floor(grid/region.w)*region.w,morph);
  vec2 delta=coords-cartesian;
  float r=max(abs(delta.x),abs(delta.y));
  float stepM=max(4.,r/214.);
  slopeJacobian=mapGradient(coords);
  float lod=clamp(log2(stepM/51.),0.,6.);
  float floorZ=heightAt(coords,lod);
  float h=max(0.,floorZ);
  sunVis=horizon(coords,h,stepM);
  // Preserve sharp crests after mean filtering reduces DEM resolution.
  // Window the residual out at contact distance and near the tideline.
  h=ridgeHeight(coords,h,lod,r);
  if(floorZ<0.&&r<1200.)h+=waves(delta,terrainTime).z*smoothstep(.0,1.8,-floorZ)*(1.-smoothstep(350.,1200.,r));
  point=surfacePoint(delta,h);
  patchXY=delta;
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  #include <logdepthbuf_vertex>
}`,rl=`
#include <common>
#include <logdepthbuf_pars_fragment>
`+un+`
uniform sampler2D cliff,grain,moss,river,pebbles,ortho,leafNormals;
uniform vec3 planeDir;
uniform float craftHeight;
float heightTex(vec2 uv,float l){return reliefAt(uv,l)*1.28;}
${sl}
${Jo}
${H1}
${Ii}
${nn}

// Use high frequency survey detail without projecting the capture day's
// shadows onto the landscape. Remove broad illumination in log space.
// G is a local canopy estimate. R stores the ratio to the neighbourhood.
vec3 microrelief(vec2 chart,float dist,float h){
  bool west=chart.x<6700.;
  vec2 origin=west?vec2(-11000.,9400.):vec2(8400.,8050.);
  vec2 address=(chart-origin)/vec2(4.,-5.3)+.5;
  vec2 edge=min(address,vec2(4096.,2048.)-address);
  float influence=smoothstep(0.,122.,min(edge.x,edge.y))*smoothstep(14.,62.,h);
  influence*=1.-smoothstep(17000.,25500.,dist);
  if(influence<=.001)return vec3(1.,0.,0.);
  vec2 uv=(address+vec2(0.,west?0.:2048.))/vec2(4096.,6656.);
  // The ground footprint of a pixel shrinks through a long lens.
  float lod=clamp(log2(max(1.,dist*.000128)),0.,3.);
  vec3 c=textureLod(ortho,uv,lod).rgb;
  vec3 local=textureLod(ortho,uv,3.78).rgb;
  float f=smoothstep(.04,.23,(c.g-.61*c.r-.39*c.b)/(.14+c.g));
  float tone=clamp((c.g+.041)/(local.g+.041),.37,1.94);
  return vec3(tone,f,influence);
}
vec3 rockLand(vec2 xy,vec3 m,float h,float level,vec3 eye,vec3 up,float direct,float dist,out float foliage,out float snow){
  vec2 relative=xy-vec2(0.,684000.);
  bool inlet=length(relative)<21100.;
  vec2 highCoord=insetCoord(m.xy);
  vec2 chart=highCoord*vec2(9.,-9.)+vec2(-12000.,16384.);
  if(inlet)chart=mix(relative,chart,smoothstep(16200.,21100.,length(relative)));
  vec2 sheet=alpineCoord(xy);
  float alpine=smoothstep(0.,join,marginOf(sheet));
  vec3 survey=alpine>=1.?vec3(1.,0.,0.):microrelief(chart,dist,h);
  vec3 ice=vec3(0.);
  float glacier=0.,debris=0.;
  if(alpine>0.){
    vec2 uv=(sheet+vec2(.5,4096.5))/vec2(4096.,6656.);
    ice=textureLod(ortho,uv,level).rgb;
    vec3 avg=textureLod(ortho,uv,level+2.67).rgb;
    float reflectance=clamp((ice.g+.064)/(avg.g+.064),.317,1.858);
    float green=smoothstep(.035,.29,(ice.g-.58*ice.r-.42*ice.b)/(.14+ice.g));
    survey=mix(survey,vec3(reflectance,green,1.),alpine);
    // Shadows on the blue side of a glacier are far less red than the
    // exposed moraine. Use this to recover the extent of ice, discarding
    // the old solar direction from the survey.
    float iceValue=ice.b+.72*max(0.,ice.b-ice.r)+.166*(avg.g-.5);
    glacier=smoothstep(.558,.862,iceValue);
    debris=smoothstep(.154,.68,iceValue)*(1.-glacier);
  }
  float cell=exp2(level);
  vec2 slope;
  if(inlet||alpine>0.){
    float w=11.*cell;
    vec2 k=vec2(w,0.);
    slope=vec2(heightAt(xy+k,level)-heightAt(xy-k,level),heightAt(xy+k.yx,level)-heightAt(xy-k.yx,level))/(2.*w);
  }else{
    vec2 stride=mix(vec2(cell),cell/ratio,smoothstep(0.,116.,marginOf(highCoord)));
    vec2 dx=vec2(stride.x/extent.x,0.),dy=vec2(0.,stride.y/extent.y);
    vec2 dh=vec2(heightTex(m.xy+dx,level)-heightTex(m.xy-dx,level),
                 heightTex(m.xy+dy,level)-heightTex(m.xy-dy,level));
    slope=dh*extent/(2.*span*stride);
    slope=vec2(dot(slope,slopeJacobian.xy),dot(slope,slopeJacobian.zw));
  }
  float outcrop=clamp((h-heightAt(xy,level+1.54))/(cell*17.),-1.,1.);
  float basin=clamp((h-heightAt(xy,level+3.53))/(cell*106.),-1.,1.);
  vec3 n=normalize(up-mapEast*slope.x-mapNorth*slope.y);
  float cosine=clamp(dot(up,n),0.,1.);
  vec3 broad=texture2D(noise,xy*.000036).rgb;
  vec3 rough=texture2D(noise,xy*.000409).rgb;
  vec2 tile=xy*.0097+vec2(.41,-.63)*h*.016;
  vec3 stone=texture2D(cliff,tile).rgb;
  vec3 detail=texture2D(moss,xy*.0092).rgb;
  vec3 grit=texture2D(grain,tile).rgb*2.-1.;
  float low=1.-smoothstep(5200.,24000.,dist);
  
  vec3 strata=texture2D(cliff,xy*.00239+vec2(.00191,.00434)*h).rgb;
  vec3 scree=texture2D(moss,xy*.00132-vec2(.00124,.00322)*h).rgb;
  // Snow settles in concavities and is scoured off the shoulders of a
  // ridge. Break the snow line up with the same joints as the bedrock.
  float drift=(broad.r-.5)*386.+(rough.g-.5)*281.+(stone.g-.5)*481.+(strata.g-.49)*553.+(scree.g-.45)*366.;
  float bank=h-climate.w+drift+(cosine-.82)*1070.-outcrop*219.-basin*73.;
  snow=smoothstep(1540.,1730.,bank);
  vec3 colorMap=coverAt(xy,m.xy,level);
  colorMap=mix(colorMap,ice,alpine);
  float canopy=density(colorMap);
  float habitat=smoothstep(.343,.719,cosine+.237*(rough.r-.5))*(1.-smoothstep(775.,1312.,h+176.*broad.b));
  canopy=clamp(max(habitat*.8,canopy)*1.24,0.,1.);
  float stand=smoothstep(.09,.36,cosine)*survey.g*(1.-smoothstep(810.,1280.,h));
  canopy=mix(canopy,max(.64*canopy,stand),.87*survey.b);
  float snowCover=smoothstep(.636,.881,min(colorMap.g,colorMap.b)-climate.w*.00071+(rough.g-.5)*.072);
  snow=max(snow,snowCover*smoothstep(774.,1267.,h));
  float winter=smoothstep(1810.,2530.,h-climate.w);
  float seams=(strata.g-.464)*.37+(stone.g-.47)*.31+(survey.r-1.)*.23*survey.b;
  float hold=cosine+seams+.224*(scree.g-.48)-outcrop*.093-basin*.051+.073*winter;
  float adhesion=smoothstep(.626,.784,hold);
  canopy*=1.-winter*.956;
  snow*=adhesion*(1.-.816*canopy);
  // The survey was flown in winter. Use slope and relative height
  // to separate persistent valley ice from seasonal snow on the walls.
  float melt=smoothstep(-157.,943.,climate.w);
  float firn=smoothstep(2450.,3300.,h-climate.w);
  float plateau=smoothstep(.918,.994,cosine);
  float trough=plateau*(1.-smoothstep(1540.,2180.,h));
  float banked=hold-.149*melt+.157*firn;
  float retained=glacier*mix(smoothstep(.529,.798,banked),1.,plateau);
  float seasonal=smoothstep(1580.,2090.,bank+99.);
  retained*=mix(1.,max(seasonal,plateau),melt);
  float fresh=snow*smoothstep(.713,.866,banked);
  snow=mix(snow,max(retained,fresh),alpine);
  float blueIce=alpine*glacier*trough;
  vec3 granite=mix(vec3(.046,.046,.041),vec3(.299,.262,.22),stone.g);
  granite*=.34+stone.r*1.16;
  vec3 trees=mix(vec3(.008,.018,.012),vec3(.046,.058,.023),broad.r);
  trees=mix(trees,vec3(.193,.061,.023),smoothstep(.709,.979,.63*broad.g+.37*rough.r));
  trees*=.28+1.18*detail.g+.23*rough.r;

  vec2 uv2=xy*.00124+vec2(.000283,.000625)*h;
  vec3 cracks=texture2D(cliff,uv2).rgb;
  granite*=.136+1.42*cracks.g;
  float pit=clamp((strata.r-.435)*2.29+(scree.g-.51)*1.39+.38*rough.g+.827,.14,2.3);
  granite*=pit*pit;
  // Project the rock strata along the steeper plane too. The top-down
  // photograph alone draws long vertical streaks on nearly sheer faces.
  float wall=(1.-smoothstep(.26,.79,cosine))*low;
  if(wall>.002){
    vec2 weights=slope*slope;
    float side=weights.y/max(1.e-4,weights.x+weights.y);
    vec2 levelUV=vec2(rough.b,rough.g)*.174;
    vec3 a=texture2D(cliff,vec2(xy.x,h+xy.x*.172)/128.+levelUV).rgb;
    vec3 b=texture2D(cliff,vec2(xy.y,h+xy.y*.213)/157.+levelUV).rgb;
    vec3 face=mix(b,a,side);
    granite=mix(granite,face*face*vec3(.564,.527,.495),wall*.697);
    grit.xy=mix(grit.xy,face.rg*2.-1.,wall*.5);
  }
  trees*=.44+1.32*rough.b;
  vec3 crown=texture2D(moss,xy*.00274).rgb;
  float mottle=texture2D(noise,xy*.00186).a;
  float canopyAO=clamp(.22+.69*crown.g+.64*mottle,.22,1.59);
  trees*=canopyAO*canopyAO;
  // Use the image for chromaticity and differences from the local mean.
  // Remove broad illumination gradients so the moving sun owns the light.
  vec3 trend=coverAt(xy,m.xy,max(3.6,level+1.36));
  trend=mix(trend,ice,alpine);
  float value=clamp((colorMap.g+.04)/(trend.g+.04),.46,1.78);
  vec3 pigment=clamp(colorMap/(.071+colorMap.g),vec3(.35),vec3(1.38));
  trees=mix(trees,vec3(.036,.049,.021)*pigment,.51)*value*value;
  granite*=mix(vec3(1.),pigment,.33)*(.25+value*.74);
  vec3 leaves=mix(vec3(.026,.039,.017),vec3(.071,.082,.028),rough.g);
  trees=mix(trees,leaves*(.71+.37*crown.r+.21*value),survey.b*.84);
  granite=mix(granite,vec3(.109,.099,.084)*pit*(.4+1.18*stone.r),survey.b*.51);
  float rust=smoothstep(.016,.203,colorMap.r-colorMap.b)*.39;
  trees=mix(trees,trees*vec3(2.84,.76,.64),rust);
  
  // Exposed walls are wet where snow melts. Snow in the lee develops a
  // smooth crust that obscures high frequency changes in granite colour.
  float high=smoothstep(1230.,2100.,h-climate.w);
  granite*=1.-.529*high;
  vec3 base=mix(granite,trees,canopy);
  base*=.66+.39*broad.g+.25*rough.b;
  float orthoGain=mix(survey.r*survey.r,survey.r,canopy);
  base*=mix(1.,orthoGain,survey.b*(1.-canopy*.14));
  // A broad snowfield smooths the bedrock relief, but the ice surface
  // still carries fine wind crust, hollows and transverse crevasses.
  vec3 crust=vec3(.824,.865,.906)*(.947+rough.y*.1);
  if(alpine>0.){
    float erosion=clamp((survey.r-1.)*.394+(scree.g-.457)*.47+
      (strata.g-.455)*.46+(stone.g-.46)*.263,-.54,.37);
    crust*=1.+erosion*alpine;
    float lowSun=1.-smoothstep(.0,.291,dot(solar,up));
    crust*=mix(vec3(1.),vec3(.822,.895,1.13),alpine*lowSun);
    // Glacial till below the receding ice has less fine-scale contrast
    // than wet, exposed bedrock. Keep the low stripes of debris intact.
    base=mix(base,vec3(.106,.099,.083)*clamp(.77+.404*survey.r,.63,1.41),
      alpine*trough*(1.-glacier)*.733);
    float fractured=smoothstep(.022,.17,length(slope));
    float shear=smoothstep(.64,.907,cosine);
    if(shear>0. && dist<18100.){
      // Flow coordinates follow the main bends of the mapped glacier.
      // Smooth changes of slope through the elbow keep the longitudinal
      // streaks and medial moraines continuous and stationary in flight.
      vec2 p=xy-vec2(-18640.,459680.);
      float t=dot(p,vec2(.601,.799));
      float across=dot(p,vec2(.799,-.601));
      float bend=773.*smoothstep(720.,5510.,t)+982.*smoothstep(-6210.,-360.,-t);
      float stream=across-bend+(rough.r-.5)*78.+(broad.g-.5)*58.;
      float run=t-.00023*sq(clamp(stream,-830.,830.));
      vec2 course=vec2(stream,run);
      float trace=texture2D(noise,course*vec2(.0074,.00048)).a;
      float lateral=texture2D(noise,course*vec2(.0018,.000119)).r;
      vec2 crossIce=vec2(stream*.00122,run*.00498)+.081*rough.gb;
      vec4 joint=texture2D(noise,crossIce);
      float cleft=1.-smoothstep(.019,.066,abs(joint.a-.458));
      float lip=smoothstep(.566,.664,joint.a);
      float worn=(.196+1.28*fractured)*smoothstep(.34,.765,joint.g);
      float resolved=1.-smoothstep(4500.,18100.,dist);
      worn*=shear*resolved*alpine;
      float cut=cleft*worn*(1.-.64*firn);
      vec3 striae=mix(vec3(1.),vec3(.271,.496,.617),min(.84,cut));
      crust*=striae*(1.+.168*lip*worn);
      grit.xy+=worn*vec2(.619,.785)*(lip-cleft)*1.72;
      float moraine=clamp((1.-debris)*.084+debris*1.84,0.,1.);
      float veil=blueIce*(.06+smoothstep(.49,.816,lateral)*.33);
      crust*=mix(vec3(1.),vec3(.75,.88,.928),blueIce);
      crust*=1.+blueIce*resolved*(trace-.5)*.63;
      snow*=1.-resolved*trough*alpine*(veil+.631*debris*moraine*smoothstep(.24,.73,trace));
      base*=1.+resolved*trough*alpine*(trace-.5);
      base*=1.-.36*melt*(1.-smoothstep(.71,.96,cosine));
    }
  }
  base=mix(base,crust,snow);

  float beach=(1.-smoothstep(.74,2.57,h))*smoothstep(.77,.931,cosine);
  float beachAO=1.;
  if(beach>.001){
    vec2 shore=fract(cartesian*.192)+patchXY*.192;
    vec3 gravel=texture2D(river,shore).rgb;
    vec3 stones=texture2D(pebbles,shore).rgb*2.-1.;
    base=mix(base,pow(gravel,vec3(2.15))*vec3(1.22,1.36,1.55),beach);
    vec3 chips=texture2D(river,shore*3.).rgb;
    float scuff=clamp(.23+1.43*chips.g,.342,1.44);
    base*=mix(1.,scuff*scuff,beach);
    float wet=1.-smoothstep(.0,.46,h+.19*(gravel.r-.5));
    beachAO=mix(1.,clamp(.14+1.51*gravel.g+.21*(chips.r-.5),.21,1.42)*(1.-wet*.626),beach);
    base*=mix(vec3(1.),vec3(1.34,1.31,1.28)*beachAO,beach);
    grit=mix(grit,stones*3.63,beach);
  }
  // Leaf litter and shaded turf begin at the first bank above the
  // washed gravel. Use the recruitment field that spaces the trees.
  if(h>.41&&h<17.4&&dist<1554.){
    float growth=textureLod(noise,xy*.0026,.0).g;
    vec2 groundUV=fract(cartesian*.171)+patchXY*.171;
    float mulch=texture2D(moss,groundUV).g;
    float ooze=texture2D(moss,groundUV*.372).b;
    float forest=smoothstep(.281,.655,growth);
    float rise=h+.48*(mulch-.5)+.46*(ooze-.5);
    float place=smoothstep(1.74-.95*forest,2.97-1.33*forest,rise);
    float cover=place*(1.-smoothstep(11.,17.4,h))*(1.-smoothstep(513.,1554.,dist))*smoothstep(.62,.856,cosine);
    vec3 greens=mix(vec3(.089,.072,.034),vec3(.029,.069,.021),.48*forest+.47*ooze);
    float detail=texture2D(moss,groundUV*9.4).b;
    vec3 dirt=texture2D(river,groundUV*3.47).rgb;
    greens=mix(greens,dirt*dirt*vec3(.54,.49,.29),.46*smoothstep(.29,.613,mulch));
    base=mix(base,greens*(.118+1.94*mulch*mulch+.41*ooze)*(.29+2.76*detail*detail),.931*cover);
  }
  vec3 fissure=texture2D(grain,uv2).xyz*2.-1.;
  vec2 vein=vec2(.001067,.00196)*h;
  vec2 face=vec2(xy.x+.672*xy.y,xy.y-.672*xy.x)*.000723;
  vec3 scarp=texture2D(grain,face+vein).xyz*2.-1.;
  float fault=texture2D(cliff,face+vein).r;
  grit+=fissure*1.58+scarp*1.376;
  float split=clamp((fault-.461)*2.847+(strata.g-.419)*1.83,-.65,.843);
  float land=smoothstep(2.7,85.,h);
  float bed=clamp(1.+outcrop*.78+basin*.458,.21,1.8);
  foliage=canopy*land*(1.-snow);
  base*=mix(1.,bed*(1.+split*.57),land*(1.-.98*snow)*(1.-.49*foliage));
  vec3 bump=mapEast*grit.x+mapNorth*grit.y;
  vec3 groundN=n;
  n=normalize(n+bump*(.81-.684*snow)*low*(1.-.57*foliage));
  float incidence=max(0.,dot(n,solar));
  vec3 ambient=vec3(.187,.218,.228)*(.59+.48*cosine)*mix(beachAO,mix(1.,bed,.56),land);
  if(foliage>.01){
    vec2 grove=xy+.47*h*vec2(.723,-.54);
    vec3 tree=texture2D(leafNormals,grove/372.).rgb;
    vec3 bank=texture2D(leafNormals,mat2(.74,.67,-.67,.74)*xy/707.).rgb;
    vec2 tilt=tree.rg*2.-1.+.39*(bank.rg*2.-1.);
    vec3 branch=normalize(mix(groundN,up,.36)+mapEast*tilt.x+mapNorth*tilt.y);
    float light=max(.0,dot(solar,branch))*smoothstep(-.32,.21,dot(solar,groundN));
    // Broken light at the top of an unresolved stand. Limit the return
    // of the projected crown so it doesn't create white holes in the
    // physical crowns, which are still casting shade on the ground.
    float sky=clamp(.334+.826*tree.b+.36*(bank.b-.601),.21,1.188);
    float closeWood=(1.-smoothstep(340.,1570.,dist))*smoothstep(6.,45.,h);
    sky*=1.-.314*closeWood;
    incidence=mix(incidence,light*sky*sky,foliage);
    ambient=mix(ambient,vec3(.177,.196,.233)*sky*sky,foliage);
    base*=mix(vec3(1.),vec3(1.044,.978,.922)*sky,foliage);
  }
  vec3 key=vec3(2.41,2.143,1.84)*direct*incidence;
  float sunHeight=dot(up,solar);
  float grazing=1.-smoothstep(.019,.293,sunHeight);
  float path=exp(-max(h,0.)/5180.)/max(.075,sunHeight);
  key*=mix(vec3(1.),exp(-vec3(.026,.121,.276)*path),grazing*smoothstep(.19,.74,climate.x));
  // In the high mountains the sky adds a strong blue return to the
  // shadowed facets facing away from the sun.
  float alpineDay=high*smoothstep(.245,.53,sunHeight);
  key*=mix(vec3(1.),vec3(.891,1.031,1.246),alpineDay);
  // Solid angle of the open sky and a weak return from the bright snow
  // on opposing slopes. Keep that fill separate from the solar beam.
  float sky=clamp(.461+.562*cosine+.123*outcrop+.256*basin,.23,1.12);
  vec3 zenith=mix(vec3(.061,.156,.367),vec3(.126,.131,.206),grazing);
  float facing=dot(groundN,solar)-sunHeight*cosine;
  vec3 fill=zenith*sky*sky*(1.+.43*facing)+vec3(.029,.042,.069)*(.5-.46*basin);
  fill*=mix(vec3(1.),vec3(.72,1.41,2.127),alpineDay);
  // Ambient blue in an open cirque is weaker than on a steep shaded
  // wall below the snow line. Daylight reflected by nearby snow fills
  // the cavities. Warm rock remains visible below the melt line.
  fill*=mix(vec3(1.),vec3(1.67,1.18,.587),alpine*smoothstep(.078,.48,sunHeight));
  key*=mix(vec3(1.),vec3(1.11,.988,.822),alpine*alpineDay);
  ambient=mix(ambient,fill,max(high,snow));
  float ridges=mix(1.,clamp(.32+1.64*strata.g,.27,1.65),.48+.52*(1.-snow));
  ridges=mix(ridges,1.,.834*snow);
  float boulder=max(0.,dot(n,normalize(eye+solar)));
  float glints=pow(boulder,39.)*incidence*direct*(1.-canopy*.72)*(.032+.065*beach);
  return base*(key+ambient)*ridges+glints+vec3(.005,.007,.009)*pow(1.-max(0.,dot(n,eye)),4.);
}
void main(){
  #include <logdepthbuf_fragment>
  vec2 xy=cartesian+patchXY;
  vec3 ray=point-cameraPosition;
  float dist=length(ray);
  vec3 d=ray/dist;
  vec3 up=normalize(planetUp*(R+altitude)+point-terrainBase);
  vec3 m=mapping(xy);
  float level=clamp(log2(max(1.,dist*.00118/25.)),0.,6.);
  float h=fieldHeight(xy,m,level);
  #ifdef REFLECTION
    if(h<.22)discard;
  #endif
  float mu=dot(up,solar);
  float lit=smoothstep(-.042,.054,mu);
  vec2 shift=vec2(dot(solar,mapEast),dot(solar,mapNorth))/max(.117,mu);
  if(altitude>10500. && mu>.009){
    // Project the sun onto the local tangent of this texel, then
    // intersect the cloud base analytically even under grazing light.
    float a=cartesian.x/R;
    vec3 axis=mapEast*cos(a)+planetUp*sin(a);
    vec3 north=normalize(cross(axis,up));
    if(dot(north,mapNorth)<0.)north=-north;
    vec3 east=normalize(axis-up*dot(axis,up));
    float elevation=max(deck()+1110.-max(h,0.),0.)/R;
    float path=2./(mu+sqrt(mu*mu+2.*elevation));
    float longitudeScale=1./max(.2,length(cross(up,axis)));
    vec2 tangent=vec2(dot(solar,east),dot(solar,north)*longitudeScale);
    shift=mix(shift,tangent*path,smoothstep(10500.,28500.,altitude));
  }
  float direct=lit*sunVis;
  if(direct>0.){
    float shade=weatherCover(xy,shift,mu,max(h,0.),dist);
    direct*=1.-mix(.78,.963,smoothstep(10000.,29000.,altitude))*smoothstep(.24,.883,shade);
    direct*=sunlightAt(point);
  }
  float foliage=0.,snow=0.;
  vec3 c=
  #ifndef REFLECTION
    h<0.?sea(xy,h,-d,solar,up,dist,direct):
  #endif
    rockLand(xy,m,h,level,-d,up,direct,dist,foliage,snow);
  if(harborActive>.5 && h>.01){
    vec2 local=bayPoint(xy);
    float field=(1.-smoothstep(7400.,10100.,length(local)))*smoothstep(.28,5.,h);
    if(field>.001){
      float crown=texture2D(leafNormals,(xy+.24*h)/370.).g;
      float thicket=texture2D(moss,xy*.0073).r;
      float rock=texture2D(noise,xy*.00104).a;
      vec3 wood=mix(vec3(.041,.095,.048),vec3(.18,.197,.097),smoothstep(.41,.78,rock));
      vec3 ridgeN=normalize(cross(dFdx(point),dFdy(point)));
      wood*=(vec3(.18,.23,.37)+vec3(2.23,1.84,1.36)*direct*max(0.,dot(ridgeN,solar)));
      wood*=.087+.83*thicket+.61*crown;
      c=mix(c,wood,field*(1.-smoothstep(630.,1060.,h)));
    }
  }
  if(dist<120. && h>1. && h<21.){
    vec2 delta=(cartesian-vec2(108.,684041.))+patchXY;
    c=streamBed(delta,-d,c,direct);
  }
  if(craftHeight<340. && mu>.05){
    vec3 diff=point-terrainBase;
    vec3 path=diff-solar*dot(solar,diff);
    float umbra=length(path)+craftHeight*.003;
    c*=1.-.73*(1.-smoothstep(3.,8.,umbra))*direct*(1.-smoothstep(142.,314.,craftHeight));
  }
  vec3 litColor=aerial(c,cameraPosition-terrainBase,d,dist);
  if(h>1.&&dist<19000.){
    // Broken skylight in the thousands of hollows below the mesh scale.
    float roughness=texture2D(moss,xy*.0033+vec2(h*.0039,h*.0062)).r;
    float micro=texture2D(noise,xy*.00113).a;
    vec3 colorMap=coverAt(xy,m.xy,level);
    float textureAO=clamp(colorMap.g/.331,.46,1.17);
    float roughSky=clamp(.52+.49*textureAO+(roughness-.43)*1.13+(micro-.5)*.712,.38,1.47);
    // Angular occlusion from rock faces survives beyond the last
    // geometry level. Filter the detail at a pixel-sized footprint.
    vec2 grainShift=(texture2D(noise,xy*.000347).rg-.5)*.136;
    vec2 strata=xy*.00368+vec2(-.00483,.00228)*h+grainShift;
    float seam=texture2D(cliff,strata).r;
    float ridge=texture2D(grain,strata).g;
    float etched=clamp(1.+(seam-.458)*2.61+(ridge-.5)*1.33,.32,1.87);
    float grainAmount=.766*smoothstep(.45,1.,h*.0012)*(1.-.71*smoothstep(.28,.65,c.g));
    roughSky*=mix(1.,etched,grainAmount);
    // Keep the silvery tops and occluded hollows of individual trees
    // visible across ravines once the last 3D silhouettes have faded.
    float leafSky=texture2D(leafNormals,(xy+.36*h*vec2(.71,.25))/520.).b;
    float crown=clamp(.97+(leafSky-.642)*1.34,.48,1.48);
    roughSky*=mix(1.,crown,foliage*smoothstep(500.,1740.,dist));
    // Rock cannot occlude the path radiance in front of the mountain.
    // Only the reflected part of a distant pixel receives this occlusion.
    float surfaceFraction=clamp(c.g/(.0001+litColor.g),0.,1.);
    float amount=(1.-smoothstep(3690.,19000.,dist))*(1.-.25*foliage);
    litColor*=mix(1.,roughSky,surfaceFraction*amount*(1.-.967*snow));
  }
  gl_FragColor=vec4(litColor,1.);
}`;function il(o,e,t,a){const[s,f,u,m,l,r,i,n,c,p,h]=a;for(const R of a)R.wrapS=R.wrapT=So,R.anisotropy=R===m||R===l?4:2;r.wrapS=r.wrapT=as,r.flipY=!1,r.needsUpdate=!0,c.flipY=!1,c.needsUpdate=!0,h.flipY=!1,h.needsUpdate=!0;const b=new Uint16Array(t.length),d=new Uint16Array(4608);for(let R=0;R<d.length;R++)d[R]=ur.toHalfFloat(R-512);for(let R=0;R<t.length;R++)b[R]=d[t[R]+512];function v(R,D,E,P=1){const _=P===1?new q1(R,D,E):new hr(R,D,E,P);return _.format=j1,_.type=zo,_.wrapS=_.wrapT=as,_.generateMipmaps=!0,_.magFilter=Na,_.minFilter=L1,_.needsUpdate=!0,_}const g=v(b.subarray(0,dt*ut),dt,ut),y=v(b.subarray(dt*ut),ce.width,ce.height,2),w={...e,vegetation:{value:r},ortho:{value:c},leafNormals:{value:p},seaSlope:{value:h},cliff:{value:s},barkMap:{value:i},barkNormal:{value:n},grain:{value:f},moss:{value:u},heights:{value:g},contours:{value:y},river:{value:m},pebbles:{value:l},craftHeight:{value:0},groveVP:{value:new F0},mapGain:{value:0},shadeMap:{value:null},waterView:{value:null},mirrorVP:{value:new F0},mirrorGain:{value:0}},M=new k0({uniforms:w,vertexShader:nl,fragmentShader:rl}),A=dn(w),T=new U0(A.geometry,M);T.frustumCulled=!1,T.renderOrder=48,o.add(T);const k=tl(o,w,t);function x(R){k.update(R),w.craftHeight.value=R.clearance}const z=ol(w,T,k.trees);function S(R,D,E){A.prepare(D),k.draw(R,D),z(R,D,E)}return{update:x,uniforms:w,mesh:T,reflect:S}}const ll=""+new URL("rings-r9Yon9Wt.bin",import.meta.url).href,cl=""+new URL("ranges-DQtuyYQu.gz",import.meta.url).href,fl=""+new URL("irradiance-tKdsZq3A.gz",import.meta.url).href;function hn(o,e,t){const a=new Set,s=[],f=o.children.map(u=>[u]);f.push(e.children.filter(u=>u!==t),[t]);for(const u of f){const m=[];for(const l of u)l.traverse(r=>{!r.isMesh||!r.castShadow||a.has(r.geometry)||(a.add(r.geometry),m.push(r))});m.length&&s.push(m)}return s}function dl(o,e,t,a){const s=new Uint8Array(a),f=hn(o,e,t).flat().map(l=>l.geometry);if(f.reduce((l,r)=>l+r.attributes.position.count,0)!==s.length){console.warn("Geometry changed. Run npm run bake to update the baked visibility.");return}let m=0;for(const l of f){const r=new Uint8Array(l.attributes.position.count);for(let i=0;i<r.length;i++)r[i]=255-s[m++];l.setAttribute("cover",new Xt(r,1,!0))}}function ul(o,e,t,a){const s=hn(o,e,t).at(-1);if(s.reduce((m,l)=>m+l.geometry.attributes.position.count*4,0)!==a.byteLength)throw Error("Cockpit geometry changed. Run npm run bake.");let u=0;for(const{geometry:m}of s){const l=m.attributes.position.count*4;m.setAttribute("aperture",new Xt(new Uint8Array(a,u,l),4,!0)),u+=l}}function hl(o){const e=new Set,t=[];for(const a of o.children){const s=[];a.traverse(f=>{!f.isMesh||!f.castShadow||e.has(f.geometry)||(e.add(f.geometry),s.push(f))}),s.length&&t.push({root:a,meshes:s})}return t}function pl(o,e){const t=new Uint8Array(e);let a=0;const s=hl(o).flatMap(u=>u.meshes);if(s.reduce((u,m)=>u+m.geometry.attributes.position.count*3,0)!==t.length)throw Error("Rebuild the yard light field with npm run bake");for(const{geometry:u}of s){const m=a+u.attributes.position.count*3;u.setAttribute("electric",new Xt(t.subarray(a,m),3,!0)),a=m}}const ml=""+new URL("daylight-BkCtX89q.gz",import.meta.url).href,vl=""+new URL("visibility-BNDoXAyA.bin",import.meta.url).href,xl=""+new URL("visibility-VkALRdkW.gz",import.meta.url).href,bl=new Set(["battle","reset","takeover","camera","hud","help","pause","resume","close","escape","fullscreen","sound","finish","regroup"]),E0=o=>document.querySelector(o);function gl(o,e,t,a,s,f){const u=!!document.body.dataset.demo,m=E0(".brand div").firstChild,l=E0("#speed"),r=E0(".assist"),i=E0("#boost"),n=E0(".ruler i"),c=E0("#reticle"),p=E0("#panel"),h=E0("#hud"),b=E0("#regroup"),d=E0("#mode"),v=E0('[data-hold="ShiftLeft"]'),g=E0('[data-hold="Space"]'),y=j(),w=E0("#phase"),M=E0("#height"),A=E0("#trip"),T=E0(".assist b"),k=E0("#lever");let x=-1,z=-1,S=-1,R=-1,D=-1,E=0;function P(q){D=s1.indexOf(q),x=Ao.indexOf(q),z=i1.indexOf(q),S=r1.indexOf(q),R=n1.indexOf(q),_s(o,q),s(),e.reset(),L()}let _="",B=!1;function L(q=""){if(!q&&o.battle&&f.readout?.complete)return I("reset");a.reset(),_=q,p.hidden=!q,p.classList.toggle("pause",q==="pause"||q==="finish"),p.classList.toggle("finished",q==="finish"),E0("#headline").textContent=q==="finish"?f.readout.stage!=null?"Harbor secured":"Chase complete":q==="pause"?"Flight paused":"Flight controls",q==="finish"&&(E0("#result").textContent=f.readout.stage!=null?"Planetary Defense  ·  "+Math.floor(f.readout.time/60)+"m "+Math.floor(f.readout.time%60)+"s  ·  "+f.readout.eliminations+(f.readout.eliminations===1?" kill  ·  ":" kills  ·  ")+f.readout.lost+(f.readout.lost===1?" loss":" losses"):f.readout.eliminations+" personal kills  ·  "+f.readout.enemies+" escaped"),E0(".resume").firstChild.textContent=q==="finish"?"Fly again ":"Resume flight "}function I(q){if(u&&!bl.has(q))return;if(q==="regroup"&&o.battle&&!_){f.readout.join(o),a.reset(),s(),e.reset();return}if(q==="finish")return L("finish");if(_==="finish"&&["help","pause","resume","escape","close"].includes(q)&&(q="reset"),q==="battle"||q==="reset"&&o.battle){D=R=S=z=x=-1,f.start(),s(),e.reset(),L();return}if(q==="dock"&&(q="reset"),q==="survey"){e.survey();return}if(q==="dim"||q==="bright"){o.ev=Math.min(5,Math.max(-4,o.ev+(q==="bright"?.333:-.333)));return}if(q==="light"){E=(E+1)%3;return}if(q==="formation"){P(s1[(D+1)%s1.length]),e.crewView(D);return}if(q==="weather")return P(n1[(R+1)%n1.length]);if(q==="worksite")return P(r1[(S+1)%r1.length]);if(q==="trees")return P(i1[(z+1)%i1.length]);if(q==="previousView"||q==="nextView"){const N=q==="previousView"?-1:1,$=x<0?N>0?-1:0:x;return P(Ao[($+N+Ao.length)%Ao.length])}if(os[q])return P(os[q]);if(q==="takeover"&&!_){o.guided&&a.neutral(),o.guided=!1;return}if(q==="descent"&&o.guided){_&&L(),o.guided=!1,a.reset();return}const V={descent:0,fire:87,mountains:153,soundings:180}[q];if(V!==void 0){D=R=S=z=x=-1,o.reset(),o.guided=!0;for(let N=0;N<V*120;N++)o.step(1/120,Ta);s(),e.reset(),L();return}if(q==="sound"){const N=t.toggle();E0('.tools [data-do="sound"]').setAttribute("aria-pressed",String(N)),C(E0("#sound-state"),N?"On":"Off")}q==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})),q==="hud"&&(B=!B,h.hidden=B,C(E0("#hud-state"),B?"Off":"On")),q==="reset"&&(D=R=S=z=x=-1,o.reset(),s(),e.reset(),L()),q==="help"&&L(_==="help"?"":"help"),(q==="pause"||q==="escape")&&L(_?"":"pause"),(q==="resume"||q==="close")&&L(),_||(q==="camera"&&e.toggle(),q==="wrist"&&e.insertView(),q==="consoles"&&e.consoleView(),q==="wing"&&e.inspect(),q==="crew"&&(e.crewView(),s()),q==="assist"&&!o.battle&&(o.guided=!1,o.assist=!o.assist))}for(const q of document.querySelectorAll("[data-do]"))q.addEventListener("click",()=>{I(q.dataset.do),q.blur()});p.addEventListener("click",q=>{q.target===p&&L()}),document.fullscreenEnabled||(E0('[data-do="fullscreen"]').hidden=!0);const O={value:-1,mode:!1};function C(q,V){q&&q.textContent!==V&&(q.textContent=V)}function F(q,V){if(B)return;const N=Math.round(o.velocity.length());N!==O.value&&(l.textContent=String(N).padStart(3,"0"),O.value=N);const $=o.battle?o.lever:N/(Gn+4998*o.travel),Q=Math.max(0,Math.min(100,Math.round(100*$)))+"%";n.style.width!==Q&&(n.style.width=Q);const Y=o.altitude,U=o.clearance,W=o.guided;b.hidden=!o.battle||f.readout.offset<960;const J=o.battle&&f.readout.stage!=null;C(m,J?"Planetary Defense":"MERIDIAN"),C(b.lastChild,J?" Align to objective":" Rejoin squadron"),C(d,o.battle?o.jet?"JET":"SPACE":""),C(v,o.jet?"Airbrake":"Drift"),C(g,o.jet?"Burn":"Boost");const o0=o.battle?f.readout.phase:o.range<13e3?"ORBITAL SHIPYARD":Y>58500?"ORBITAL TRANSFER":o.heat>.22?"ATMOSPHERIC ENTRY":Y>6900?"UPPER ATMOSPHERE":Y>900?"ALPINE RANGE":"LOW ALTITUDE",t0=Math.max(0,Math.ceil(180-o.routeTime)),q0=Math.floor(t0/60)+"∶"+String(t0%60).padStart(2,"0");C(T,o.assist?"ON":"OFF"),r?.classList.toggle("free",!o.assist),C(k,o.battle?"THR  "+Math.round(o.lever*100)+"%":"");const H=D>=0?"FORMATION  "+(D+1)+" / "+s1.length:R>=0?"WEATHER  "+(R+1)+" / "+n1.length:S>=0?"LABORATORY  "+(S+1)+" / "+r1.length:z>=0?"WOODLAND  "+(z+1)+" / "+i1.length:"SURVEY  "+String(x+1).padStart(2,"0")+" / "+Ao.length;C(w,e.panel?.toUpperCase()||(o.lens?H:o0)),C(A,W?"Manual":"Descent"),document.body.classList.toggle("guided",W),M.hidden=!o.departed;const K=U>5e3?(Y/1e3).toFixed(1)+" KM ASL":Math.max(0,Math.round(U))+" M AGL";C(M,o.lens&&e.nose?Math.round(q.fov)+"°   "+(o.ev>=0?"+":"")+o.ev.toFixed(1)+" EV":W&&t0?q0+"  /  "+K:K),C(i,o.airbrake?"BRAKE":o.drifting?"DRIFT":o.boost>.1?o.jet?"BURN":"BOOST":o.heat>.25?"HOT":"BOOST");const G=V>.72;G!==O.mode&&(document.body.classList.toggle("cabin",G),O.mode=G),i.style.opacity=String(o.airbrake||o.drifting||o.heat>.25?1:Math.min(o.boost*1.6,1));const{pointer:X,orbit:a0}=a.look;let p0=0,N0=0,ae=!(J&&f.readout.respawn)&&!_&&!a0&&!e.wing&&!e.nose&&!e.panel;if(X&&!W)p0=X.x,N0=X.y;else if(o.departed||V>.01){y.set(0,0,-1).applyQuaternion(o.orientation).transformDirection(q.matrixWorldInverse),ae&&=y.z<-.1&&!G,y.applyMatrix4(q.projectionMatrix);const ue=Math.max(V,e.aligned)**3;p0=y.x*ue,N0=y.y*ue}c.style.visibility=ae?"visible":"hidden",ae&&(O.x!==p0||O.y!==N0)&&(c.style.transform=`translate3d(${p0*50}vw, ${-N0*50}dvh, 0) translate(-50%, -50%)`,O.x=p0,O.y=N0)}return{run:I,update:F,get reading(){return E===0?0:E===1?1:.24},get paused(){return!!_}}}const T1=j(0,-19.977,4),pn=new M0().setFromAxisAngle(j(.274,.288,.917).normalize(),-.246).multiply(new M0(-.236,-.012,.067,.969).normalize()),x1=j(0,-50,-15),R1=(o,e,t)=>j(o,e,t).sub(T1).applyQuaternion(pn).add(T1).add(x1),g0=14605523,c0=10922409,i0=5396314,ie=1513242,Ge=12025381,Se=Math.PI/2,le=[-1,1];function yl(o,e,t,a,s){const u=T1.clone().add(x1).clone().lerp(R1(0,-20.66,4),.5),m=x1.length();o(...T1.toArray(),new M0().setFromUnitVectors(j(0,0,1),x1.clone().normalize()),()=>{for(const r of[0,m])s.tube(0,0,r,1.267,.57,i0,20),t.tube(0,0,r+.28,1.405,.13,c0,24);for(let r=0;r<4;r++)o(0,0,0,[0,0,r*Se],()=>{t.tube(-.764,.764,m*.5,.089,m,c0,8),t.tube(-.512,.578,m*.5,.072,m,r%2?g0:Ge,6);for(let i=0;i<20;i++){const n=(i%2?1:-1)*.747,c=i*m/20;t.beam([n,.764,c],[-n,.764,c+m/20],.099,c0),t.box(0,.761,c,1.63,.12,.19,i%3?i0:c0),i%5===2&&a.box(.02,.772,c+.73,1.37,.45,1.39,r%3?g0:i0)}});s.tube(0,0,m/2,.427,m,i0,12)}),a.barrel(u.x,u.y,Array.from({length:15},(r,i)=>{const n=Math.PI*.97*(i/14-.5);return[u.z+1.76*Math.sin(n),1.76*Math.cos(n)]}),g0,32,!0);const l=R1(0,0,0);o(...l.toArray(),pn,()=>wl(o,e,t,a,s))}function wl(o,e,t,a,s){const f=d0(147038);function u(r,i){s.barrel(0,0,[[r-.51,i],[r-.421,i+.021],[r-.388,i+.021],[r-.305,i],[r-.092,i*.71],[r+.023,i*.63]],c0,48,!0);for(let n=0;n<12;n++)o(0,0,0,[0,0,Z*n/12],()=>{t.beam([0,i,r-.32],[0,.67*i,r+.046],.053,i0,.097);for(const c of[-.064,.043])t.tube(.123,.98*i,r-.28+c,.033,.33,Ge,6);t.box(0,.895*i,r-.184,.21,.193,.132,n%3?c0:ie,[-.35,0,0]),t.tube(0,.614*i,r+.057,.053,.115,i0,7)});s.barrel(0,0,[[r,.641*i],[r+.09,.639*i],[r+.18,.56*i],[r+.297,.56*i],[r+.301,.511*i],[r+.18,.518*i]],i0,40),t.tube(0,0,r+.114,.511*i,.105,c0,40),t.tube(0,0,r+.153,.48*i,.051,i0,40),s.tube(0,0,r+.163,.454*i,.063,c0,40);for(const n of le)t.box(n*.352*i,.06,r+.223,.1,.44,.087,Ge)}function m(r,i,n,c,p){for(let h=0;h<c;h++)o(0,0,0,[0,0,Z*h/c+Se],()=>{for(let b=0;b<n;b++){if((b+h+p)%4===1)continue;const d=(b+.5-n*.5)*i/n,v=.31*i/n;for(const g of le)t.box(0,r+.018,d+v*g,.104,.072,.091,i0);t.hose([[0,r+.036,d-v],[0,r+.107,d-v],[0,r+.139,d-v+.041],[0,r+.138,d+v-.056],[0,r+.117,d+v],[0,r+.042,d+v]],.026,(h+b)%5?Ge:g0,5,8)}})}o(0,-25.89,4,[Se,0,0],()=>{s.barrel(0,0,[[-5.96,1.05],[-5.49,1.48],[-5.13,1.89],[-4.89,2.12],[4.94,2.12],[5.18,2.03]],i0,48,!0),e.coat(()=>ya(e,2.151,-4.9,4.99,12238529,6),.5),m(2.158,9.8,6,8,1),u(5.471,2.15);for(let r=0;r<8;r++){const i=2.104*Math.cos(r*Z/8),n=2.104*Math.sin(r*Z/8);t.tube(i,n,5.071,.079,.267,c0,9)}for(let r=0;r<3;r++){const i=.81+r*.174;t.hose([[i,-1.21,-5.48],[i,-1.98,-4.66],[i,-2.089,-3.48],[i,-2.033,1.6],[i,-2.157,3.21],[i,-2.014,4.78],[.845,-1.23,5.43]],.076,r===1?Ge:i0,6,20)}for(let r=0;r<8;r++){const i=r*1.241-4.42;t.box(.991,-1.97,i,.69,.36,.112,c0,[0,0,.046]),s.box(-1.71,-1.39,i,.613,.416,1.16,r%4?i0:g0,[0,0,.673])}for(const r of le)o(r*2.14,0,-.614,[0,r*Se,0],()=>{t.tube(0,0,.027,.449,.176,i0,28),t.tube(0,0,.119,.338,.107,c0,24),t.tube(0,0,.166,.292,.049,ie,24);for(let i=0;i<8;i++)t.tube(.382*Math.cos(i*Z/8),.382*Math.sin(i*Z/8),.128,.03,.051,g0,8)})}),o(0,-28.339,8.362,[0,0,.025],()=>{s.barrel(0,0,[[-2.797,1.32],[-2.316,1.37],[-2.145,1.797],[-1.886,2.04],[1.613,2.04],[1.81,2.017]],i0,48,!0),e.coat(()=>ya(e,2.073,-1.729,1.713,12041926,2),.564);const i=[[-.016,0],[-.01,.012],[0,.014],[.01,.012],[.016,0]],n=(c,p,h)=>j(Math.cos(c)*(2.073+h),Math.sin(c)*(2.073+h),p);for(let c=0;c<16;c++){const p=Z*c/16,h=(c+12)%16;if(!(h===3||h===11))for(const b of le){const d=b*.839;for(const v of[-.625,-.448,.421,.627]){const g=i.map(([y,w])=>Array.from({length:7},(M,A)=>n(p+.027+A*.056,d+v+y,.0058+w)));t.surface(g,10398904,!1,!1)}for(const v of[.027,.187,.36]){const g=[-.67,-.625,0,.625,.67].map((y,w)=>i.map(([M,A])=>n(p+v+M/2.073,d+y,w===0||w===4?.003:.008+A)));t.surface(g,v===.187?11449791:8753564,!1,!1)}if(c%3!==2){const v=p+.25,g=n(v,d+b*.284,.012);t.box(...g.toArray(),.017,.154,.047,1514274,[0,0,v]);for(let y=0;y<5;y++){const w=n(v+.012*y-.024,d+b*.284,.022);t.box(...w.toArray(),.004,.013,y%2?.021:.013,11443068,[0,0,v])}}}}m(2.073,3.41,2,16,2);for(let c=0;c<16;c++)o(0,0,0,[0,0,Z*c/16],()=>{for(let p of le)s.box(0,2.073-.006,p*1.812,.801,.153,.215,c0),t.box(.205,2.073+.075,p*1.81,.142,.009,.061,ie),t.box(-.21,2.073+.067,p*1.811,.059,.037,.09,i0);if(t.box(.392,2.073-.011,1.972,.044,.065,.452,i0),c===7){for(const p of le)a.box(.006,2.073-.02,.984*p,.421,.164,.482,g0,[.07*p,-.061,.018]),t.box(-.192,2.073+.06,.976*p,.083,.036,.39,c0),t.tube(.077,2.073+.083,1.129*p,.042,.082,i0,8,[Se,0,0]);for(const p of[.074,.122])t.hose([[p,2.073+.049,-.98],[p+.053,2.073+.164,-.72],[p+.028,2.073+.191,-.44],[p,2.073+.18,.35],[p+.009,2.073+.148,.726],[p,2.073+.081,.96]],.019,i0,5)}else c%4===3&&(t.box(0,2.073+.027,0,.248,.136,.526,c0),o(0,2.073+.188,0,[-Se,0,0],()=>{t.tube(0,0,0,.277,.29,i0,20),t.tube(0,0,.158,.22,.068,ie,20),t.tube(0,0,.219,.071,.128,i0,12),t.box(0,.019,.287,.104,.043,.072,Ge,[.211,.013,.136]);for(let p=0;p<5;p++){const h=Z*p/5+.158;t.tube(Math.sin(h)*.251,Math.cos(h)*.251,.163,.021,.064,g0,6)}for(let p=0;p<5;p++)t.tube(.154*Math.sin(p*Z/5),.154*Math.cos(p*Z/5),.205,.02,.078,c0,6)}))});s.barrel(0,0,[[1.88,2.058],[2.395,2.096],[2.403,2.039],[1.883,2.027]],(c,p)=>p>=42&&p<=47||p===8||p===9?null:c===1?g0:c0,64);for(let c=0;c<40;c++)c>=26&&c<=30||o(0,0,0,[0,0,c*Z/40],()=>{t.tube(0,2.104,2.246,.019,.064,ie,6,[Se,0,0]),c%6===1&&t.box(.101,2.12,2.126,.071,.048,.202,i0)});for(let c of le){const p=c>0?1.51:-1.17;a.box(1.032,-1.866,p,.369,.266,.623,g0,[.132,-.271,.517]),t.hose([[.841,-1.89,p+.163],[.892,-2.156,p+.312],[1.179,-2.064,p+.273],[1.335,-1.749,p-.009],[1.414,-1.624,p-.214]],.037,c0)}s.barrel(0,0,[[1.781,2.052],[1.91,1.916],[2.195,1.36],[2.349,.854],[2.39,.667]],(c,p)=>p%4===0?i0:c0,36,!0);for(let c=0;c<16;c++){const p=c*Z/16;o(0,0,0,[0,0,p],()=>{t.beam([0,.786,2.407],[0,1.964,1.887],.05,i0,.074),!(c===0||c===4||c===9||c===12)&&(s.box(0,1.942,2.125,.621,.094,.467,i0),t.box(.376,1.928,2.1,.062,.124,.477,i0),t.box(.273,1.994,2.254,.127,.085,.056,Ge))})}for(const c of le)a.box(-1.48,c*.857,2.128,.421,.587,.514,g0,[.041,.167,c*.458]),t.box(.458,c*.442,2.453,.107,.229,.127,c0);t.tube(0,0,2.419,.688,.16,ie,36),a.tube(0,0,2.553,.527,.22,g0,28),t.tube(0,0,2.677,.482,.091,i0,26),t.tube(0,0,2.747,.314,.072,c0,22),t.box(0,0,2.812,.314,.108,.087,ie);for(let c=0;c<3;c++)t.hose([[-.376,.165,2.599],[-.97,.239+c*.081,2.442],[-1.068,.041,2.391],[-1.526,-.482,2.114]],.042,c===2?ie:c0);a.box(1.08,-.94,2.377,.617,.42,.614,g0,[.093,-.16,-.413]),t.tube(1.08,-.94,2.839,.178,.471,ie,15),t.tube(1.08,-.94,3.109,.266,.085,c0,21)}),s.box(0,-34.81,3.122,3.13,7.35,.422,i0);for(let r of le){s.box(r*1.642,-34.867,3.131,.184,7.335,.743,c0),t.tube(r*1.698,-34.972,3.379,.072,7.173,Ge,8,[Se,0,0]),t.beam([r*1.71,-37.82,3.08],[r*.93,-31.17,2.164],.112,c0);for(let i=0;i<5;i++){const n=-32.163-i*1.319,c=f(.57,1.16),p=r*.78;if(!(i===1&&r===-1)){a.box(p,n,3.222+.5*c,1.432,1.21,c,s0(g0,f(.48,1.01))),t.box(p,n,3.23+c,1.216,.982,.094,i0),t.tube(p-.194,n,3.302+c,.341,.157,c0,15),t.tube(p-.194,n,3.395+c,.251,.082,ie,14);for(let h=0;h<4;h++)t.box(p+.309+h*.078,n,3.337+c,.041,.783,.16,c0);t.hose([[p-.334,n+.331,c+3.27],[p-.384,n+.687,c+3.174],[p-.187,n+.702,3.574],[p+.361,n+.623,3.357]],.047,i%2?g0:i0)}}}o(.517,-20.416,5.759,[.226,.05,.012],()=>{for(const r of le){t.beam([1.26*r,1.291,-.672],[1.23*r,-.857,.54],.12,c0),t.beam([1.23*r,-.857,.54],[.42*r,.671,2.38],.094,c0);for(let i=0;i<5;i++){const n=.204*i;t.hose([[1.23*r,.88,-.191],[1.541*r,-.771,.444],[1.32*r,-.926,.81+n],[.42*r,.514,1.33+n],[.11*r,.434,2.056]],.041,i===1?Ge:i%3?g0:ie)}}s.box(-.067,-.071,.971,1.216,1.47,1.614,i0),a.box(.422,-.314,1.314,.918,1.113,1.82,g0,[.08,.031,-.426]);for(let r=0;r<4;r++)t.tube(-.331+r*.211,-.923,1.3,.077,.497,r%3?g0:Ge,11,[Se,0,0]);t.tube(0,.342,2.626,.187,1.294,c0,12),a.box(-.37,.191,2.388,.85,.719,.843,c0,[.215,-.013,.023]),t.box(.29,.032,2.612,.377,.639,.277,ie)});for(const r of le){for(let i=0;i<2;i++){const n=1.84+.137*i;t.hose([[1.21*r,-30.972,4.96],[n*r,-30.379,5.411],[n*r,-29.881,5.61],[n*r,-28.967,5.64],[n*r,-25.64,5.514],[n*r,-24.935,5.41],[1.17*r,-24.31,5.337]],.047,i===1?i0:c0),t.hose([[1.31*r,-31.286,4.37],[1.606*r,-31.114,4.638],[1.847*r,-30.839,4.273],[2.12*r,-30.68,3.916],[2.21*r,-30.423,3.579],[2.107*r,-29.76,3.46]],.058,i===0?c0:g0)}for(let i=0;i<6;i++)t.box(1.892*r,-29.83+i*.82,5.546,.319,.087,.162,i0);o(r*1.387,-31.041,4.938,[.448,r*.691,.137],()=>{a.box(0,0,0,.479,.295,.659,g0),t.box(0,-.17,.099,.336,.128,.32,i0),t.tube(0,-.247,.099,.109,.113,c0,12,[Se,0,0]);for(let i of le)t.beam([.22*i,-.29,.38],[.18*i,.41,-.677],.051,c0)});for(let i=0;i<4;i++){const n=-32.3-i*1.69;t.hose([[1.62*r,n+.32,3.39],[1.88*r,n+.29,3.61],[1.87*r,n-.294,3.58],[1.63*r,n-.324,3.4]],.041,i%2?i0:g0),t.box(1.56*r,n-.157,3.107,.36,.537,.254,f()>.5?c0:g0)}}const l=[[-.51,-30.687,5.25],[-.829,-31.371,5.618],[-.784,-31.95,6.024],[-.294,-31.886,9.89],[-.668,-33.654,5.624],[-.382,-33.812,5.069],[-.23,-33.644,4.211]];for(let r=0;r<l.length-1;r++){const i=j(...l[r]),n=j(...l[r+1]).sub(i),c=n.length(),p=new M0().setFromUnitVectors(j(0,0,1),n.normalize());o(...l[r],p,()=>{const h=r%2?[0,Se,0]:[Se,0,0];t.tube(0,0,0,.322,.687,i0,20,h);for(const b of le){const d=r%2?[.351*b,0,0]:[0,.351*b,0];a.tube(...d,.272,.135,g0,16,h),t.tube(...d,.184,.153,c0,16,h)}if(o(0,0,0,h,()=>{for(let d of le){t.tube(0,0,.411*d,.238,.036,i0,16),t.tube(0,0,.434*d,.162,.029,ie,14),t.tube(0,0,.455*d,.147,.035,r===3?i0:c0,14),t.box(-.023,0,.478*d,.154,.063,.034,i0),a.box(-.062,.119,.368*d,.331,.299,.241,10328453,[.295,.093,1.282]),t.hose([[-.281,.154,.157*d],[-.224,.259,.442*d],[.083,.267,.51*d],[.248,.077,.472*d],[.291,.145,.217*d]],.034,g0);for(let v=0;v<6;v++)t.tube(.201*Math.sin(v*Z/6),.201*Math.cos(v*Z/6),.438*d,.022,.033,g0,6)}const b=Array.from({length:6},(d,v)=>Array.from({length:16},(g,y)=>{const w=y*Z/16,M=f(.306,.389)-.053*Math.max(0,Math.abs(2.5-v)-1);return j(M*Math.cos(w),M*Math.sin(w),v*.128-.32+f(-.035,.035))}));a.surface(b,(d,v)=>v===11||v===12?null:11774104,!1),t.box(.192,-.261,.12,.219,.163,.246,c0,[.165,.21,-.643]),t.hose([[.03,.093,-.415],[.16,.246,-.428],[.31,.324,-.257],[.292,.365,.171],[.102,.367,.304],[0,.21,.461]],.036,g0,5,9)}),t.hose([[-.34,.051,-.21],[-.44,.182,.062],[-.441,.108,.371],[-.176,0,.561]],.036,r%2?i0:g0),t.tube(0,0,c*.5,.154,c,i0,12),c>2){t.tube(.113,.131,c*.5,.021,c-.401,c0,6),t.hose([[.161,.109,.386],[.207,.08,.647],[.119,.134,1.031],[.104,.149,c-.591],[.137,.227,c-.231]],.031,i0);for(let b=0;b<4;b++)t.box(.184,.007,.619+b*.076,.017,.148,.038,b===0?i0:g0);t.box(.181,.044,c-1.076,.046,.107,.293,c0),a.barrel(0,0,[[.235,.149],[.36,.183],[.478,.171],[c-.48,.162],[c-.31,.189],[c-.204,.14]],9933963,24);for(const b of[.367,.426,c-.376,c-.445])t.tube(0,0,b,.192,.054,c0,16);t.box(.201,0,c-.568,.115,.167,.239,ie)}else a.box(0,0,c*.5,.451,.388,c*.64,g0,[.051,.034,.178])})}}function Ml(o,e,t,a,s,f){const r=o.extensions.has("EXT_color_buffer_float")?zo:_1,i=new Wa(256,{type:r,generateMipmaps:!0,minFilter:N1,depthBuffer:!1}),n=new Oa(.35,22e5,i);n.coordinateSystem=o.coordinateSystem,n.updateCoordinateSystem();const c=new ne(256,256,{type:r,depthTexture:new Ks(256,256,f?Qs:Ys)}),p=new ne(256/2,256/2,{type:r,depthBuffer:!1}),h="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",b={value:Math.log2(2200001)},d={value:new te(.35*22e5/(22e5-.35),.35/(22e5-.35))},v=an(s,c.depthTexture,h,b,d),g=v.uniforms;g.screenHeight.value=p.height,g.slope.value.set(-1,-1),g.guard.value.set(2,2);const y=new k0({uniforms:{surface:{value:c.texture},cloud:{value:p.texture},depth:{value:c.depthTexture},cutoff:{value:f?d.value.x/90-d.value.y:Math.log2(91)/b.value}},vertexShader:h,fragmentShader:`
    varying vec2 st;
    uniform sampler2D surface,cloud,depth;
    uniform float cutoff;
    void main(){
      vec3 color=texture2D(surface,st).rgb;
      vec4 air=texture2D(cloud,st);
      float d=texture2D(depth,st).r;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        air*=1.-step(cutoff,d);
      #else
        air*=step(cutoff,d);
      #endif
      gl_FragColor=vec4(color*(1.-air.a)+air.rgb,1.);
    }`,depthTest:!1,depthWrite:!1}),w=new Xo,M=new U0(new Ia(2,2),v);M.frustumCulled=!1;const A=new ne(18,18,{type:r,depthBuffer:!1}),T=new k0({uniforms:{field:{value:i.texture}},vertexShader:h,depthWrite:!1,depthTest:!1,fragmentShader:`
      varying vec2 st;
      uniform samplerCube field;
      void main(){
        // A one-texel border continues each folded octahedral edge.
        vec2 p=(st*18.-1.)/8.-1.;
        vec3 n=vec3(p,1.-abs(p.x)-abs(p.y));
        n.xy-=clamp(-n.z,0.,1.)*(step(vec2(0.),n.xy)*2.-1.);
        n=normalize(n);
        vec3 E=vec3(0.);
        float weight=0.;
        for(int i=0;i<128;i++){
          float y=(float(i)+.5)/64.-1.;
          float r=sqrt(1.-y*y);
          float phi=2.39996323*float(i);
          vec3 L=vec3(r*cos(phi),y,r*sin(phi));
          float cosine=max(0.,dot(n,L));
          E+=min(vec3(2.25),textureLod(field,L,4.85).rgb)*cosine;
          weight+=cosine;
        }
        gl_FragColor=vec4(E/weight,1.);
      }
    `}),k=new W0,x=new W0,z=new Jt;a.setProbe(i.texture,A.texture);let S=0,R=-1/0;function D(P){const _=s.terrainTime.value,B=x.distanceToSquared(s.solar.value)>1e-6||!z.equals(s.climate.value),L=k.distanceToSquared(P);if(!S||B||L>4e3*4e3){const q=s.altitude.value,V=s.engagement.value*n0.smoothstep(q,6e3,18e3)*(1-n0.smoothstep(q,41e3,49e3)),N=160+V*Math.min(1740,.06*q),$=V>0?.65:q<24e3?1.2:18;if(!B&&L<N*N&&_>=R&&_-R<$)return;k.copy(P),z.copy(s.climate.value),x.copy(s.solar.value),R=_,S=6}const I=6-S,O=n.children[I],C=o.getRenderTarget(),F=t.visible;n.position.copy(t.position),n.updateMatrixWorld(!0),t.visible=!1,o.setRenderTarget(c),o.clear(),o.render(e,O),t.visible=F,g.basis.value.setFromMatrix4(O.matrixWorld),g.from.value.subVectors(n.position,s.terrainBase.value),M.material=v,o.setRenderTarget(p),o.render(M,w),M.material=y,i.texture.generateMipmaps=I===5,o.setRenderTarget(i,I),o.render(M,w),I===5&&(o.setRenderTarget(A),M.material=T,o.render(M,w)),o.setRenderTarget(C),S--}function E(){for(let P=0;P<6;P++)D(t.position)}return{init:E,take:D}}function kl(o,e,t,a,s,f){const u=t.localToWorld(R1(6.25,-28.7,9.61)),m=t.children.find(c=>c.material===f),{labEnvironment:l,reflected:r}=f.uniforms,i=new W0;let n;return function(p,h){const b=t.position.distanceTo(p);if(r.value=1-n0.smoothstep(b,305,450),b>=450||i.distanceToSquared(h)<1e-6)return;if(!n){const y=new Wa(128,{type:o.extensions.has("EXT_color_buffer_float")?zo:_1,minFilter:N1,generateMipmaps:!0});n=new Oa(.17,22e5,y),n.position.copy(u),l.value=y.texture}const d=[m,a,s],v=d.map(y=>y.visible),g=o.autoClear;try{o.autoClear=!0;for(const y of d)y.visible=!1;n.update(o,e),i.copy(h)}finally{o.autoClear=g,d.forEach((y,w)=>y.visible=v[w])}}}function Sl(o,e,t){const a=new Ua(2.34,2.34,1);a.translate(0,0,.5);const s={time:{value:0},power:{value:0},noise:{value:e}},f=new k0({uniforms:s,transparent:!0,side:$s,depthWrite:!1,blending:_e,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    uniform float power;
    varying vec3 entry,eye;
    void main(){
      entry=position*vec3(1.,1.,1.34+power*11.85);
      eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(entry,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    uniform float time,power;
    uniform sampler2D noise;
    varying vec3 entry,eye;
    void main(){
      #include <logdepthbuf_fragment>
      float len=1.34+power*11.85;
      vec3 ray=normalize(entry-eye);
      vec3 edge=vec3(1.17*sign(ray.xy),ray.z>0.?len:0.);
      vec3 t=(edge-entry)/(ray+vec3(.000001));
      float dt=max(.001,min(min(t.x,t.y),t.z))/14.;
      vec3 p=entry+ray*dt*.5;
      vec3 energy=vec3(0.);
      for(int i=0;i<14;i++){
        float z=clamp(p.z/len,0.,1.);
        float a=textureLod(noise,vec2(.394*p.x+.294*p.y,.115*p.z-1.83*time),.84).a;
        float radius=.471+.39*z+.052*sin(13.*z)+a*(.041+.217*z);
        float d=dot(p.xy,p.xy)/(radius*radius);
        float pulse=exp(-1.71*z)*(.75+.24*cos(z*14.+a*.34));
        float knots=smoothstep(.44,.93,pulse)*max(0.,1.-d);
        float emission=exp(-3.8*d)*pow(1.-z,1.91)*(.52+a)*pulse;
        vec3 hot=mix(vec3(.66,1.137,1.77),vec3(.026,.208,.944),smoothstep(.02,.67,d+1.6*z));
        energy+=hot*emission+vec3(1.37,1.665,1.89)*knots*knots;
        p+=dt*ray;
      }
      gl_FragColor=vec4(energy*dt*power*3.1,1.);
    }`});for(const u of o.outlets){const m=new U0(a,f);m.position.set(0,0,1.111),m.frustumCulled=!1,u.add(m)}return(u,m)=>{const l=.071+m.throttle*.45+m.boost*.53+m.kick*.25;s.time.value=u,s.power.value=l,t.power.value.set(u,l,m.boost);for(let r=0;r<2;r++){const i=o.outlets[r],n=o.jets[r],c=r===0?-1:1,p=.966+.071*l+.022*m.kick;i.scale.set(p,p,1-.063*m.boost),i.rotation.set(.083*m.spin.x-.03*m.spin.z*c+.04*m.vector.y,.08*m.spin.y-.04*m.vector.x,0),n.scale.setScalar(3.89+2.2*l+.69*m.kick),n.material.opacity=.249+.37*l+.024*Math.sin(41*u)}}}function zl(o,e,{home:t,helmet:a,panel:s},f,u,m){const r=new Wa(192,{type:o.extensions.has("EXT_color_buffer_float")?zo:_1,minFilter:N1,generateMipmaps:!0}),i=new Oa(.046,5,r),n=new W0(0,1.473,-3.291),c=new k0({uniforms:{cabin:{value:r.texture},center:{value:n},solar:{value:ve},pits:{value:u},weight:{value:0}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 point,axis;
      varying vec2 pane;
      void main(){
        point=position;
        axis=normal;
        pane=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      uniform mat4 modelMatrix;
      uniform vec3 center,solar;
      uniform samplerCube cabin;
      uniform sampler2D pits;
      uniform float weight;
      varying vec3 point,axis;
      varying vec2 pane;
      void main(){
        #include <logdepthbuf_fragment>
        mat3 reference=mat3(modelMatrix);
        vec3 eye=(cameraPosition-modelMatrix[3].xyz)*reference;
        vec3 ray=normalize(point-eye);
        vec3 n=normalize(axis);
        vec3 r=reflect(ray,n);
        // Intersect a shell enclosing the console and rails for off-axis
        // parallax. Reject rays leaving the canopy without meeting them.
        vec3 local=point-vec3(0.,1.213,-3.531);
        vec3 halfBox=vec3(.858,.806,1.23);
        vec3 exitT=(sign(r)*halfBox-local)/(r+vec3(.000001));
        float t=max(0.,min(min(exitT.x,exitT.y),exitT.z));
        vec3 reflected=point+t*r-center;
        vec3 dash=textureLod(cabin,reflected,1.26).rgb;
        vec3 back=textureLod(cabin,reflected+n*.026,2.07).rgb;
        float graze=1.-abs(dot(ray,n));
        float coat=.04+.38*pow(graze,4.);
        float aperture=smoothstep(.11,.75,t);
        float forward=max(.0,dot(solar,reference*ray));
        float marks=texture2D(pits,pane*1.864).r;
        vec3 dust=vec3(1.0,.904,.711)*marks*(.017+.81*pow(forward,29.));
        vec3 film=(min(dash,vec3(1.33))+.27*min(back,vec3(1.)))*aperture*coat;
        gl_FragColor=vec4((film*vec3(.91,.94,1.)+dust)*weight,1.);
      }`,side:pr,transparent:!0,depthWrite:!1,blending:_e}),p=new U0(f.geometry,c);p.renderOrder=82,p.visible=!1,e.add(p),s.uniforms.seat.value=n,m.uniforms.cabinFrame.value=e.matrixWorld,m.uniforms.scuffs.value=u;let h=-1,b=0;const d=new de;return function(g,y=!1){if(p.visible=g>.943,m.uniforms.surround.value=y?r.texture:null,!p.visible&&!y){h=-1;return}if(c.uniforms.weight.value=n0.smoothstep(g,.945,.998),h>=0&&++b%2)return;const w=o.getRenderTarget(),M=o.getClearAlpha();if(o.getClearColor(d),o.setClearColor(0,0),e.updateWorldMatrix(!0,!1),i.quaternion.copy(e.quaternion),i.position.copy(n).applyQuaternion(i.quaternion).add(e.position),i.updateMatrixWorld(!0),s.uniforms.inside.value=null,a.visible=!1,h<0){r.texture.generateMipmaps=!0;const A=o.autoClear;o.autoClear=!0,i.update(o,t),o.autoClear=A,h=0}else r.texture.generateMipmaps=h===5,o.setRenderTarget(r,h),o.clear(),o.render(t,i.children[h]),h=(h+1)%6;o.setRenderTarget(w),a.visible=!0,s.uniforms.inside.value=r.texture,o.setClearColor(d,M)}}function Al(){let o,e,t,a,s,f,u,m,l,r=!1,i=-1,n=!1,c=!1;function p(){const g=o=new AudioContext,y=(x,z=0)=>{const S=g.createGain();return S.gain.value=z,S.connect(x),S},w=(x,z,S,R)=>{const D=g.createBiquadFilter();return D.type=z,D.frequency.value=S,D.Q.value=R,D.connect(x),D},M=g.createDynamicsCompressor();M.threshold.value=-13,M.knee.value=9,M.ratio.value=7,M.attack.value=.003,M.release.value=.124,M.connect(g.destination),e=y(M),t=w(e,"lowpass",750,.59);const A=g.createBuffer(1,g.sampleRate*5,g.sampleRate),T=A.getChannelData(0);for(let x=0;x<T.length;x++)T[x]=Math.random()*2-1;const k=g.createBufferSource();k.buffer=A,k.loop=!0,s=y(w(t,"lowpass",112,3.1)),f=y(w(t,"bandpass",618,.75)),u=y(w(t,"highpass",950,1.8)),l=g.createStereoPanner(),l.connect(u),k.connect(s),k.connect(f),k.connect(l),k.start(),m=y(t),a=[29.37,29.92,43.7,58.4,87.6,116.9,175.3,350.1,354.2].map((x,z)=>{const S=g.createOscillator();S.type=z===2||z===4?"triangle":"sine",S.frequency.value=x;const R=g.createStereoPanner();return R.pan.value=z%2?-.39:.39,R.connect(m),S.connect(y(R,[.099,.096,.079,.068,.051,.031,.013,.006,.005][z])),S.start(),{oscillator:S,hz:x}})}function h(g,y,w,M,A,T=.011){const k=o.createOscillator(),x=o.createGain();k.type="triangle",k.frequency.setValueAtTime(y,g),k.frequency.exponentialRampToValueAtTime(w,g+A*.42),x.gain.setValueAtTime(1e-4,g),x.gain.exponentialRampToValueAtTime(M,g+T),x.gain.exponentialRampToValueAtTime(1e-4,g+A),k.connect(x).connect(t),k.start(g),k.stop(g+A),k.onended=()=>{k.disconnect(),x.disconnect()}}function b(){return o||p(),r=!r,r&&o.resume(),i=-1,r}function d(g,y,w){if(!o)return;const M=o.currentTime;if(!r||w){e.gain.setTargetAtTime(0,M,.04),i=-1;return}if(M-i<.021)return;const A=g.throttle,T=g.boost,k=Math.min(1.35,g.velocity.length()/Kn),x=Math.min(1,Math.abs(g.vector.x)+Math.abs(g.vector.y)+g.spin.length()*.59);T>.17&&!n&&(h(M,91,29,.64,1.08),h(M,171,55,.27,.52),h(M+.054,174,48,.21,.74),h(M+.102,354,921,.04,.72),n=!0),T<.068&&n&&(h(M,264,61,.123,.64),n=!1),g.jolt>.24&&!c&&h(M,129,28,.37,.57),c=g.jolt>.13;const z=(S,R,D)=>S.setTargetAtTime(R,M,D);i<0&&z(e.gain,.71,.071),z(t.frequency,(1240+A*890+840*T)*(1-.66*y),.13),z(s.gain,.28+.58*A+.59*T+.66*g.kick+.52*g.jolt,.041),z(f.gain,.041+.114*A+.113*T+.31*g.kick,.084),z(u.gain,.008+.039*k+.166*x+.19*g.jolt+.31*g.heat+.17*g.air*k+.077*Math.max(0,g.vector.z),.047),z(l.pan,g.vector.x*.53,.053),z(m.gain,.39+.44*A+.46*k+.21*T,.089);for(const{oscillator:S,hz:R}of a){const D=R>150?1+.45*A+.68*T+.23*k:1+.14*A+.12*T+.132*k;z(S.frequency,R*D,R>150?.257:.129)}i=M}function v(g){if(!o||!r)return;const y=o.currentTime;g==="pulse"?(h(y,680,126,.125,.084,.0019),h(y,186,46,.41,.134,.003),h(y+.005,85,33,.32,.201,.006)):(h(y,g==="impact"?123:81,27,.47,.91),h(y+.014,319,68,.108,.43),h(y+.087,89,29,.23,.68))}return{toggle:b,update:d,event:v}}function Tl(o){const e=new D0,t=new e0(5.65),a=new e0;t.fair([[-8,.175,-.09,.24],[-5,.62,-.45,.67],[-1,1.381,-.77,1.23],[2,1.6,-.92,1.45],[4.2,1.02,-.61,.9]],13421247,.694,12,1),t.fair([[-5,.22,.41,.75],[-1.44,.67,1,2.01],[.9,.654,1.23,1.67]],2239024,.85,12,1);for(const s of[-1,1])t.plate([[s,-4],[s*2.3,-2.7],[s*8.3,3.88],[s*8.1,4.8],[s*5.51,4.63],[s,2.3]],-.45,.012,8750464,.072),t.plate([[s*3.44,-1.1],[s*4.26,-.19],[s*4.26,3.85],[s*3.44,3.41]],.013,.026,10370337),t.tube(s*7.74,-.224,3,.188,4.24,3290168,8),t.barrel(s*1.82,.142,[[-3.63,.366],[-1.32,.814],[1.6,.903],[2.1,.866],[4.57,.744]],(f,u)=>f===1?11644840:u%2?4276809:2698289,10,!0),t.beam([s*1.76,.21,1.82],[s*3.24,2.634,4.58],.137,6645353,1.36),a.tube(s*1.82,.14,4.602,.524,.154,s0(6867967,9),10),a.box(7.74*s,-.22,5.11,.192,.148,.13,s0(16071697,8)),t.tube(s*1.82,.142,3.88,.836,.42,4869976,10),t.tube(s*1.82,.142,4.38,.796,.28,1448222,10),t.tube(s*3.672,.073,1.77,.164,3.63,7632250,7);return t.mesh(e,o.hull,!1),a.mesh(e,o.lights,!1),e}function Rl(o,e){const t=d0(1131),a=[];for(let c=0;c<13;c++){const p=new D0,h=new e0(6),b=new e0;o.add(p);const d=c<5?260:920;p.position.set(t(-.68,.68)*d,t(-.2,.26)*d,-d*t(.51,2.2));for(let v=0;v<29;v++){const g=t(-.56,.56)*d,y=t(-.45,.45)*d,w=t(-.57,.7)*d;let M=(.075+.88*t()**4)*d*.0035;v===0&&(M*=3);const A=s0(t()<.3?10260345:5328460,t(.44,1.26)),T=[t(0,6),t(0,6),t(0,6)];h.box(g,y,w,M*1.71,M*.43,M,A,T),v%4===0&&h.box(g+M*.56,y,w,M*.37,M*2.03,M*.32,3355190,T),v%10===0&&b.box(g,y,w,M*.21,M*.31,M*1.46,s0(16766364,1.13),T)}h.mesh(p,e.rail,!1),b.mesh(p,e.lights,!1),a.push(p)}const s=new Ve,f=[];for(let c=0;c<1820;c++)f.push(t(-125,125),t(-125,125),t(-125,125));s.setAttribute("position",new C0(f,3));const u=new k0({uniforms:{time:{value:0},intensity:{value:1}},vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    uniform float time,intensity;
    varying float mag;
    void main(){
      vec3 offset=position-cameraPosition+vec3(.72,.28,.54)*time;
      vec3 p=mod(offset+125.,250.)-125.;
      float d=length(p);
      gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
      #include <logdepthbuf_vertex>
      gl_PointSize=clamp(147./d,.8,3.9);
      float l=pow(max(0.,cos(time*1.76+position.x)),12.);
      mag=exp(-.00027*d*d)*smoothstep(1.,11.,d)*(.19+1.37*l)*intensity;
    }`,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    varying float mag;
    void main(){
      #include <logdepthbuf_fragment>
      gl_FragColor=vec4(.78,.848,1.,mag*(1.-smoothstep(.18,.47,length(gl_PointCoord-.5))));
    }`,depthWrite:!1,transparent:!0,blending:_e}),m=new Ha(s,u);m.frustumCulled=!1,o.add(m);const l=new Ve,r=new Float32Array(f.length*2);for(let c=0;c<f.length;c+=3){const p=f[c],h=f[c+1],b=f[c+2];r.set([p,h,b,p,h,b],c*2)}l.setAttribute("position",new C0(r,3));const i=new k0({uniforms:{time:u.uniforms.time,velocity:{value:j()}},transparent:!0,blending:_e,depthWrite:!1,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time;
      uniform vec3 velocity;
      varying float strength;
      void main(){
        vec3 p=mod(position-cameraPosition+vec3(.72,.28,.54)*time+125.,250.)-125.;
        float d=length(p);
        float q=float(gl_VertexID&1);
        float glint=pow(max(0.,cos(time*1.76+position.x)),12.);
        strength=(.028+.36*glint)*exp(-d*d*.000237)*smoothstep(3.,17.,d)*(.94-q*.79);
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(p+q*.005*velocity),1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying float strength;
      void main(){
        #include <logdepthbuf_fragment>
        gl_FragColor=vec4(.93,.92,1.,strength);
      }`}),n=new Hs(l,i);return n.frustumCulled=!1,o.add(n),(c,p,h)=>{n.visible=!!h&&p>16,n.visible&&i.uniforms.velocity.value.copy(h);for(let b=0;b<a.length;b++){const d=c*(.006+74e-5*b);a[b].rotation.set(-d*.416,d*(b%2?1:-1),d*.28)}u.uniforms.time.value=c,u.uniforms.intensity.value=.62+Math.min(.63,p*.0039)}}function Cl(o,e,t){const a=Tl(e),s=Rl(o,e),f=[],u=[{points:[[-131,53,-376],[-51,92,-483],[388,184,-907],[949,-90,-1589],[1812,-375,-2807],[1779,395,-3815],[102,439,-4357],[-91,-164,-2148],[-99,-83,-959]],speed:73,count:4,offset:.029,scale:1.32},{points:[[433,-31,-724],[176,26,-528],[-53,99,-841],[-123,32,-1653],[559,-207,-2495],[1542,286,-1673],[945,69,-857]],speed:58,count:3,offset:.051,scale:1.27},{points:[[-120,68,480],[13,34,45],[58,29,-245],[143,13,-580],[146,-270,-1483],[522,-621,-1027],[444,-172,580]],speed:101,count:3,offset:.985,scale:.94},{points:[[663,316,-2368],[-242,611,-2491],[-822,928,-1211],[144,572,100],[573,263,-654]],speed:93,count:5,offset:.01,scale:1.33},{points:[[-92,-56,-314],[-38,24,-796],[240,321,-2835],[2658,1285,-3561],[1825,280,1259],[-435,-258,842]],speed:126,count:3,offset:.225,scale:1.03}];for(const{points:w,speed:M,count:A,offset:T,scale:k}of u){const x=new Ct(w.map(S=>j(...S)),!0);x.arcLengthDivisions=640;const z=x.getLength();for(let S=0;S<A;S++){const R=new mr;R.scale.setScalar(k),R.isTraffic=!0,t.push(R);const D=Math.ceil(S/2),E=D*(S%2?-1:1);f.push({obj:R,curve:x,length:z,speed:M,offset:T-D*33/z,side:E})}}const m=f.length,l=a.children.map(({material:w,geometry:M})=>{const A=new yo(M,w,m);return A.instanceMatrix.setUsage(Re),A.frustumCulled=!1,o.add(A),A}),r=new C0(new Float32Array(m*6),3);r.setUsage(Re);const i=new Ve;i.setAttribute("position",r);const n=new Ha(i,new k0({transparent:!0,depthWrite:!1,blending:_e,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        #include <logdepthbuf_vertex>
        gl_PointSize=clamp(3240.*projectionMatrix[1][1]/(-p.z),1.,86.);
      }
    `,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      void main(){
        #include <logdepthbuf_fragment>
        vec2 m=gl_PointCoord-.5;
        gl_FragColor=vec4(.15,.42,.94,exp(-dot(m,m)*23.)*.84);
      }
    `}));n.frustumCulled=!1,o.add(n);const c=j(),p=j(),h=j(),b=j(),d=j(),v=j(0,1,0),g=j(),y=new F0;return(w,M,A)=>{let T=0;for(const k of f){const x=(1+k.offset+w*k.speed/k.length)%1;k.curve.getPointAt(x,p),k.curve.getTangentAt(x,h),k.curve.getTangentAt((x+.012)%1,d),b.crossVectors(h,v).normalize(),k.obj.position.copy(p).addScaledVector(b,k.side*29),k.obj.position.y+=k.side*8,y.lookAt(g,h,v),k.obj.quaternion.setFromRotationMatrix(y),k.obj.rotateZ(-.285-d.dot(b)*1.28+.078*k.side),k.obj.updateMatrix();for(const z of l)z.setMatrixAt(T,k.obj.matrix);for(let z=0;z<2;z++)c.set(z?1.82:-1.82,.14,4.828).applyMatrix4(k.obj.matrix),r.setXYZ(2*T+z,c.x,c.y,c.z);T++}for(const k of l)k.instanceMatrix.needsUpdate=!0;r.needsUpdate=!0,s(w,M,A)}}function Dl(o){const e=o.getContext(),t=e.getExtension("WEBGL_debug_renderer_info"),a=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):"",s=/swiftshader|llvmpipe|software/i.test(a),f=matchMedia("(pointer:coarse)").matches,u=s?72e4:f?154e4:372e4,m=Math.min(o.capabilities.maxTextureSize,s?1536:f?2048:4096),l=s?0:Math.min(o.capabilities.maxSamples,f?2:4);return{budget:u,shadowSize:m,samples:l}}function El(o,e,t,a){let s=1,f=0,u=0,m=0,l=0,r=1;function i(){const n=Math.max(1,innerWidth),c=Math.max(1,innerHeight),p=Math.min(devicePixelRatio,Math.sqrt(a.budget/(n*c)))*s;o.aspect=n/c,o.updateProjectionMatrix();const h=n*c*p*p>264e4?Math.min(2,a.samples):a.samples;e.resize(n*p,c*p,s<.7?0:h),t.setDensity(c*p),r=1.5}return window.addEventListener("resize",i),i(),n=>{if((r-=n)>0||n===0||document.hidden||(u+=n,f++,u<1.4))return;const c=f/u;f=0,u=0,m=c<48?m+1:0,l=c>58?l+1:0,m>=2&&s>.56?(s=Math.max(.56,s*(c<30?.72:.86)),i(),m=0):l>=6&&s<1&&(s=Math.min(1,s+.07),i(),l=0)}}const Pl=`
uniform vec3 singularity,polar;
vec3 diskEmission(float radius,vec2 az,float phase){
  vec2 st=az*.074+vec2(radius*.162,phase);
  vec4 n=texture2D(noise,st);
  vec4 n2=texture2D(noise,st*4.31+.036*n.xz+phase);
  float detail=.12+.46*n.x+.38*n2.g+.21*texture2D(noise,st*14.19+.05*n2.rb).y;
  float filaments=.5+.5*sin(radius*104.+n.g*8.+1.83*n2.r);
  float radial=smoothstep(1.06,1.37,radius)*(1.-smoothstep(2.42,5.4,radius));
  float doppler=clamp(.53+.47*az.x*inversesqrt(max(.81,radius)),0.,1.);
  float heat=radial*exp(-.8*max(0.,radius-1.2))*(.24+1.37*doppler*doppler);
  vec3 gas=mix(vec3(1.,.268,.055),vec3(1.,.818,.557),smoothstep(.09,.86,heat));
  gas=mix(gas,vec3(1.04,.966,.854),smoothstep(.53,1.,doppler)*.77);
  return gas*(.44+.47*filaments)*detail*detail*heat*3.94;
}
vec3 lens(vec3 d,vec3 sky,float px){
  float z=dot(singularity,d);
  if(z<.875||altitude<8400.)return sky;
  vec3 x=normalize(cross(singularity,polar)),y=cross(x,singularity);
  vec2 uv=vec2(dot(x,d),dot(y,d))/(z*.083);
  uv=mat2(.991,.134,-.134,.991)*uv;
  float r=max(.001,length(uv));
  float w=max(.002,px*12.);
  vec2 a=uv/r;
  float bend=min(2.6,.093/(max(.03,r-.79)));
  vec3 col=space(normalize(d-bend*(a.x*x+a.y*y)));
  float phase=mod(terrainTime,260.)*.00093;
  // Direct disk and the pair of lensed images. The near side crosses
  // in front of the event shadow while the inner rim is occulted.
  float front=-(uv.y-.049)*13.7;
  float d0=length(vec2(uv.x,front));
  vec3 primary=diskEmission(d0,vec2(uv.x,front)/max(.001,d0),phase)*smoothstep(-.43,.14,front);
  float upper=smoothstep(-.13,.13,uv.y);
  float curve=mix(.162,.364,upper);
  float b=(r-.982)/curve;
  float back=1.03+max(.0,b)*(.82+.33*abs(a.x));
  vec3 arc=diskEmission(back,vec2(a.x,-abs(a.y)),phase)*(.32+.76*upper);
  arc*=smoothstep(-.028,.08,b)*(.35+.65*smoothstep(.0,.32,abs(a.y)));
  float dr=abs(r-1.);
  float photon=exp(-dr/(w+.004))*.011/(w+.004)*3.1;
  vec3 warm=vec3(1.,.686,.377);
  col*=smoothstep(1.-w,1.+w,r);
  col+=primary+arc+warm*(photon+.071*exp(-dr*11.));
  col+=warm*exp(-abs(uv.y)*9.-abs(uv.x)*.65)*.152;
  col+=warm*.029*exp(-r*.48)*smoothstep(.84,1.63,r);
  return mix(sky,col,smoothstep(.889,.949,z)*smoothstep(8400.,23300.,altitude));
}`,Ms=j(.442,.503,-1).normalize(),ra=.044,b1=j(-.048,.325,-1).normalize(),mn=674e4,ql=b1.clone().multiplyScalar(mn/.111).sub(Fa),jl=j(0,1,0).projectOnPlane(b1).normalize().applyAxisAngle(b1,.27).multiplyScalar(Math.sqrt(1-.249**2)).addScaledVector(b1,.249),ks=j(4520688,624381,-12393461),Ss=85600,Ll=`
uniform sampler2D lunar,relief,giant;
uniform vec3 satellite;
uniform float lunarRadius;
uniform vec3 minorCenter;
uniform float minorRadius;

// LRO albedo and topography in the same planetographic coordinate system.
// Temper the Lambert cosine with a Lommel-Seeliger lunar scattering term.
vec3 rock(vec3 d, vec3 center,float radius, vec3 pole,vec3 toPlanet,float bounce) {
  vec3 q=d*dot(center,d)-center;
  float disc=radius*radius-dot(q,q);
  vec3 n=normalize(q-d*sqrt(max(0.,disc)));
  vec3 east=normalize(cross(pole,n));
  vec3 north=cross(n,east);
  vec3 basis=normalize(cross(pole,vec3(0.,0.,1.)));
  vec2 uv=vec2(.036+atan(dot(n,basis),dot(n,cross(basis,pole)))/(2.*PI),.5+asin(clamp(dot(n,pole),-1.,1.))/PI);
  vec2 h=vec2(1./1024.,1./512.);
  float lon=texture2D(relief,uv+vec2(h.x,0.)).r-texture2D(relief,uv-vec2(h.x,0.)).r;
  float lat=texture2D(relief,uv+vec2(0.,h.y)).r-texture2D(relief,uv-vec2(0.,h.y)).r;
  vec3 m=normalize(n-1.97*(east*lon+north*lat));
  vec3 rock=texture2D(lunar,uv,-.88).rgb;
  rock=pow(rock,vec3(2.12))*2.13;
  float a=max(0.,dot(m,sun)), b=max(.001,-dot(d,m));
  float day=(.47*a+.96*a/(a+b))*smoothstep(-.081,.034,dot(n,sun));
  vec3 shine=vec3(.115,.136,.157)*max(0.,dot(m,toPlanet));
  return rock*(vec3(2.54,2.3,2.08)*day+(shine+vec3(.004,.006,.009))*bounce);
}


// The cloud layer is flattened by rotation. Stretch along the pole to
// solve intersections on a unit sphere, then use the inverse transpose
// for the outward normal. The planet and its shadow use the same quadric.
vec3 ringWorld(vec3 d,vec3 bg,vec3 c,float pixel){
  vec3 dc=stretch(d),cc=stretch(c);
  float a=dot(dc,dc);
  float b=dot(dc,cc)/a;
  vec3 q=b*dc-cc;
  float r=length(q);
  float width=max(.00007,pixel*b);
  float t0=b-sqrt(max(0.,(1.-r*r)/a));
  float mu=dot(d,ringPole),mu0=dot(sun,ringPole);
  vec3 axis=normalize(c);
  float phase=length(axis-sun);
  float eclipse=1.-smoothstep(.08,.137,phase);
  float front=exp(-phase*phase*5.6);
  float onDisc=1.-smoothstep(1.-width*.52,1.+width*.52,r);
  if(onDisc>0.){
    vec3 p=t0*d-c;
    vec3 globe=normalize(stretch(p));
    vec3 n=normalize(stretch(globe));
    float lat=dot(globe,ringPole);
    vec3 east=normalize(cross(ringPole,vec3(0.,0.,-1.)));
    vec3 north=cross(east,ringPole);
    float s=atan(dot(globe,east),dot(globe,north))/(2.*PI);
    vec2 uv=vec2(.221+s,.5+asin(clamp(lat,-1.,1.))/2.723);
    float light=dot(n,sun);
    float view=max(.001,-dot(n,d));
    float lod=max(0.,log2(302.*width/sqrt(view+.09)));
    vec3 texel=textureLod(giant,uv,lod).rgb;
    vec3 albedo=mix(vec3(.716,.576,.361),texel*texel*vec3(1.56,1.68,1.65),.188);
    float tau=0.;
    if(abs(mu0)>.001){
      float t=-dot(p,ringPole)/mu0;
      // The finite angular extent of the source broadens ring shadows.
      if(t>0.)tau=2.5*ringSample(length(p+sun*t),max(width,t*.007)/abs(mu0)).r;
    }
    float gap=exp(-tau/max(.007,abs(mu0)));
    float shadows=smoothstep(-.052,.064,light);
    float day=pow(max(.001,light+.006),.94)*shadows;
    vec3 sunlight=vec3(2.11,2.03,1.86)*day*gap;
    float frost=smoothstep(.28,.81,lat)*(1.-gap);
    vec3 sky=vec3(.029,.087,.194)*frost*shadows;
    float ringlight=exp(-sq((abs(lat)-.404)/.186));
    vec3 indirect=vec3(.036,.031,.025)*ringlight*(.059+.902*eclipse+.21*shadows);
    vec3 lit=albedo*(sunlight+indirect+vec3(.006,.006,.009)*(.27+.72*(1.-front)));
    // Longer paths through the high hazes redden low sun and wash
    // out contrasts between the ammonia bands near the limb.
    float depth=1.-exp(-.078/(view+.036));
    lit=mix(lit,vec3(.94,.836,.669)*day*gap,depth)+sky;
    // Multiple scattering softens the terminator and lifts the polar night.
    vec3 blue=mix(vec3(.347,.528,.772),albedo,smoothstep(.046,.461,light));
    lit+=blue*(.157*exp(-abs(light)*4.53)*(1.-front*.968)+.006*(1.-front))*mix(.25,1.,gap);
    lit+=vec3(3.63,3.28,3.42)*front*exp(-view*18.)*smoothstep(-.019,.118,light);
    bg=mix(bg,lit,onDisc);
  }
  float slope=dot(normalize(stretch(q)),sun);
  float scale=sqrt(sq(.0066)+sq(width*.42));
  float rim=exp(-.5*sq((r-1.)/scale))*.0066/scale;
  bg+=vec3(.815,.828,1.21)*rim*(.53*eclipse+(.017+2.23*front)*smoothstep(-.031,.117,slope));
  if(abs(mu)>.0001){
    float t=dot(c,ringPole)/mu;
    vec3 l=t*d-c;
    float rad=length(l);
    if(t>0. && rad<7.6 && (t<t0||onDisc<1.)){
      float visible=t<t0?1.:1.-onDisc;
      float shadow=dot(l,sun)>0.?1.:smoothstep(.975,1.021,impact(-l,sun));
      float opening=abs(mu);
      if(rad<2.42){
        // The footprint grows only in the projected radial direction.
        // This resolves fine structure at the two ansae at a grazing angle.
        float along=dot(d,l)/max(.001,rad);
        float footprint=t*pixel*sqrt(1.+sq(along/mu));
        vec4 profile=ringSample(rad,footprint);
        float optical=2.5*profile.r;
        float trans=exp(-optical/opening);
        float through=exp(-optical/max(.015,abs(mu0)));
        float diffuse=abs(mu0)/(abs(mu0)+opening);
        float reflected=mu*mu0<0.?1.:0.;
        vec3 sand=mix(vec3(.96,.973,1.03),vec3(1.17,.952,.69),profile.b);
        float surface=.12+.88*profile.g;
        float lit=.514*surface*diffuse*reflected;
        // Forward scattering from the far face. The dense B ring
        // blocks low-angle light. Fresnel scatter survives in the gaps.
        float glancing=pow(1.-min(1.,abs(mu0)),2.);
        float unlit=front*(.034*surface+.151*sqrt(trans*through)+.043*through)+.0011;
        unlit+=glancing*(1.-eclipse)*front*(.106+.429*profile.a);
        unlit+=.161*eclipse*through;
        float bounce=.007*max(0.,-dot(normalize(l),sun));
        vec3 ice=sand*((lit+unlit)*shadow+bounce);
        ice+=vec3(.604,.56,.419)*profile.a*eclipse*shadow;
        bg=mix(bg,ice,(1.-trans)*visible);
      }
      // Dust just outside the massive rings scatters strongly forward
      // when the star is occulted. The distant torus is optically thin.
      if(eclipse>0. && rad>2.35){
        float dust=.041*exp(-sq((rad-2.814)/.042));
        bg+=vec3(.47,.652,1.14)*visible*dust*eclipse*shadow;
      }
    }
  }
  if(eclipse>0. && r<6.8){
    // Intersect the near and far halves of a broad dusty torus. A
    // vertical dispersion blurs its radial profile along oblique paths.
    vec3 u=d-mu*ringPole,v=c-ringPole*dot(c,ringPole);
    float uu=max(.001,dot(u,u));
    float mid=dot(u,v)/uu;
    float off=length(mid*u-v);
    float t=sqrt(max(0.,sq(4.23)-off*off)/uu);
    float sd=sqrt(.0063+sq(mu*.536));
    float v1=(mid-t)*mu-dot(c,ringPole);
    float v2=(mid+t)*mu-dot(c,ringPole);
    float amount=.32*exp(-.5*sq(v1/sd))+(1.-onDisc)*exp(-.5*sq(v2/sd));
    // A broad population of micron grains at intermediate radii.
    float belt=exp(-sq((r-3.54)/1.84))*exp(-sq((mid*mu-dot(c,ringPole))/1.05));
    float dust=amount*exp(-sq(max(0.,off-3.7)/1.53))*(.018+.085*exp(-sq(off/1.324)));
    // Small grains form a thin, bright core embedded in the diffuse
    // cloud. Project the vertical column along the ray and weight the
    // forward-scattered light by the angular distance to the star.
    float dense=0.;
    if(abs(mu)>.0001){
      float t=dot(c,ringPole)/mu;
      float rho=length(d*t-c);
      float radius=max(.001,abs(mu));
      float spread=sqrt(sq(.146)+sq(.033/radius));
      float forward=exp(-sq(length(d-sun)*4.38));
      float peak=exp(-sq((rho-3.46)/spread));
      float aureole=exp(-sq((rho-3.78)/1.39));
      dense=(forward*.147*peak+.018*aureole)*.34/radius;
      dense*=step(.0,t)*(t<t0?1.:1.-onDisc);
    }
    bg+=vec3(.476,.674,1.28)*(dust*1.96+.035*belt+dense)*eclipse;
  }
  return bg;
}
`,zs=`
uniform sampler2D ringProfile;
uniform vec3 giantCenter,ringPole;
uniform float giantRadius;
vec3 stretch(vec3 v){return v+ringPole*(dot(v,ringPole)*.10742);}
float impact(vec3 center,vec3 d){
  vec3 ray=normalize(stretch(d)),c=stretch(center);
  return dot(ray,c)>0.?length(ray*dot(ray,c)-c):99.;
}
vec4 ringSample(float rad,float footprint){
  return textureLod(ringProfile,vec2((rad-1.20)/1.17,.5),max(0.,log2(max(.01,2910.*footprint))));
}
`;function Fl(o,e,t,a,s){const f=new q1(new Uint8Array(s),4096,1,vr);f.generateMipmaps=!0,f.minFilter=L1,f.magFilter=Na,f.needsUpdate=!0;const u={singularity:{value:new W0},polar:{value:new W0(0,1,0)},ringProfile:{value:f},giantCenter:{value:ql},giantRadius:{value:mn},ringPole:{value:jl}};a.wrapS=e.wrapS=t.wrapS=So;const m=new Ve;m.setAttribute("position",new C0([-1,-1,0,3,-1,0,-1,3,0],3));const l=new k0({uniforms:{...o.params,giant:{value:a},lunar:{value:e},relief:{value:t},satellite:{value:Ms},minorCenter:{value:ks},minorRadius:{value:Ss},lunarRadius:{value:ra},...u,sun:{value:ve},planet:{value:Yn},limb:{value:Qn}},depthWrite:!1,vertexShader:`
    varying vec3 ray;
    void main() {
      ray=vec3(position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
      #ifdef USE_REVERSED_DEPTH_BUFFER
        gl_Position=vec4(position.xy,0.,1.);
      #else
        gl_Position=vec4(position.xy,1.,1.);
      #endif
    }`,fragmentShader:`
    #include <common>
    ${at}
    uniform vec3 sun,planet;
    uniform float limb;
    varying vec3 ray;
    ${zs}
    ${Ll}
    vec3 space(vec3 d) {
      // Tilted dust lanes in the far star field.
      float k=dot(d,normalize(vec3(-.29,.91,.30)));
      vec2 t=vec2(dot(d,vec3(.95,.29,.15)),k);
      vec4 a=texture2D(noise,t*1.2);
      vec4 b=texture2D(noise,t*3.+.044*a.zw);
      vec4 c=texture2D(noise,t*10.);
      float f=exp(-abs(k+.097*(a.y-.5))*6.)*pow(a.x*.46+b.z*.34+c.y*.2,2.);
      return vec3(.00025,.00033,.00041)+.047*f*mix(vec3(.014,.025,.049),vec3(.043,.036,.035),b.r);
    }
    ${Pl}
    void main() {
      vec3 d=normalize(ray);

      vec3 col=space(d);
      float sampleWidth=length(dFdy(d));
      col=lens(d,col,sampleWidth);
      vec3 observer=planetUp*(R+altitude)+(cameraPosition-terrainBase);
      vec3 ice=(giantCenter-observer)/giantRadius;
      vec3 axis=normalize(ice);
      // The Sun and its aureole are behind the occulting bodies. Lens
      // reflections subsequently use the measured, unblocked radiance.
      float side=length(d-sun);
      float occult=smoothstep(.88,1.12,impact(ice,sun));
      col+=vec3(.000192,.000135,.000091)*occult/(side*side+.00011);
      col+=vec3(128.,117.,94.)*(1.-smoothstep(.0067,.0076,side));
      if(dot(d,axis)>.70) col=ringWorld(d,col,ice,sampleWidth);
      if(dot(d,satellite)>sqrt(1.-lunarRadius*lunarRadius))
        col=rock(d,satellite,lunarRadius,normalize(vec3(.18,.94,-.29)),normalize(planet-satellite*.79),1.);
      vec3 offset=minorCenter-observer;
      float inverseRange=inversesqrt(dot(offset,offset));
      vec3 direction=offset*inverseRange;
      float size=minorRadius*inverseRange;
      float dist=length(d-direction);

      if(dist<size+sampleWidth){
        vec3 stone=rock(d,direction,size,normalize(vec3(-.37,-.11,.84)),-normalize(minorCenter),.012);
        col=mix(col,stone*1.43,1.-smoothstep(size-.55*sampleWidth,size+.55*sampleWidth,dist));
      }

      gl_FragColor=vec4(aerial(col,cameraPosition-terrainBase,d,1500000.),1.);
    }`}),r=new U0(m,l);r.frustumCulled=!1,r.renderOrder=999;const i=d0(1358),n=[],c=[],p=[];for(let g=0;g<44e3;g++){const y=i(0,Z),w=i(-1,1),M=Math.sqrt(1-w*w),A=M*Math.cos(y),T=M*Math.sin(y),k=new W0(A,w,T);if(k.dot(Ms)>Math.sqrt(1-ra*ra))continue;const x=Math.pow(i(),12),z=(.008+i(.005,.053)+.46*x*x)*Math.min(1,3*(1-k.dot(ve)));n.push(A,w,T),c.push(z*i(.61,1),z*.89,z*i(.76,1.4)),p.push(i(.45,1.1)+x*1.32)}const h=new Ve;h.setAttribute("position",new C0(n,3)),h.setAttribute("color",new C0(c,3)),h.setAttribute("size",new C0(p,1));const b=new k0({vertexColors:!0,transparent:!0,blending:_e,depthWrite:!1,uniforms:{...o.params,scale:{value:1},...u,minorCenter:{value:ks},minorRadius:{value:Ss}},vertexShader:`
    ${zs}
    uniform vec3 singularity;
    attribute float size; uniform float scale,altitude,minorRadius; uniform vec3 planetUp,minorCenter; varying vec3 tint;
    uniform vec3 terrainBase;
    void main(){
      vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      gl_Position=p.xyww;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        gl_Position.z=0.;
      #endif
      gl_PointSize=max(1.,size*scale*1.35);
      tint=color*min(1.,size*size)*smoothstep(14000.,65000.,altitude)*smoothstep(-.32,.13,dot(position,planetUp)+.63*altitude/108000.);
      tint*=1.-smoothstep(.99617,.99665,dot(position,singularity));
      vec3 offset=minorCenter-planetUp*(500658.1+altitude)-(cameraPosition-terrainBase);
      tint*=step(minorRadius,length(position*length(offset)-offset));
      vec3 ice=(giantCenter-minorCenter+offset)/giantRadius;
      if(dot(position,ice)>0.) {
        tint*=step(1.,impact(ice,position));
        float nd=dot(ringPole,position);
        if(abs(nd)>.0001){
          float t=dot(ringPole,ice)/nd;
          if(t>0.)tint*=exp(-2.5*ringSample(length(position*t-ice),.004).r/abs(nd));
        }
      }
    }`,fragmentShader:`
    varying vec3 tint;
    void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(tint*exp(-dot(q,q)*13.),1.);}`}),d=new Ha(h,b);d.frustumCulled=!1,r.add(d);let v=1;return d.onBeforeRender=(g,y,w)=>{b.uniforms.scale.value=w.fov<0?.25:v},r.gravity=g=>{const y=u.singularity.value;g?(y.set(.414,-.065,-1).normalize().applyQuaternion(g),u.polar.value.set(0,1,0).applyQuaternion(g)):y.setScalar(0)},r.setDensity=g=>{v=Math.min(1.9,g/960)},r}const Ul=`
varying vec2 st;
uniform sampler2D img,depth;
uniform vec2 clipAB,px;
uniform float logRange,focus,scale;
float radius(vec2 p) {
  float sampleDepth=texture2D(depth,p).r;
  #ifdef USE_REVERSED_DEPTH_BUFFER
    float diopter=(sampleDepth+clipAB.y)/clipAB.x;
  #else
    float diopter=1./max(.032,exp2(sampleDepth*logRange)-1.);
  #endif
  return clamp((diopter*focus-1.)*scale,-1.,1.);
}
void main() {
  vec2 d=px*.5;
  vec2 f=vec2(d.x,-d.y);
  vec4 r=vec4(radius(st-d),radius(st+d),radius(st+f),radius(st-f));
  float nearest=max(max(r.x,r.y),max(r.z,r.w));
  float farthest=min(min(r.x,r.y),min(r.z,r.w));
  float c=abs(nearest)>abs(farthest)?nearest:farthest;
  // Around the plane of focus favour the sharp layer.
  if(nearest>-.06&&farthest<.06)c=dot(r,vec4(.25));
  vec3 energy=texture2D(img,st).rgb;
  gl_FragColor=vec4(min(energy,vec3(6.)),.5+.5*c);
}`,Vl=`
varying vec2 st;
uniform sampler2D field;
uniform vec2 aspect;
uniform float feather;
void main(){
  vec4 middle=texture2D(field,st);
  float centre=2.*middle.a-1.;
  float radius=min(1.,abs(centre)+.12);
  // Integrate colour on a disk. Background rays may not pass through
  // a sharp silhouette. Foreground rays count only when their own disk
  // reaches this pixel. A stable interleaved angle hides the spiral.
  vec3 back=middle.rgb,front=vec3(0.);
  float background=1.,foreground=0.;
  float angle=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 dir=vec2(cos(angle),sin(angle));
  const mat2 turn=mat2(-.7373689,.6754903,-.6754903,-.7373689);
  for(int i=0;i<36;i++){
    float d=sqrt((float(i)+.5)/36.)*radius;
    vec4 tap=texture2D(field,st+dir*aspect*d);
    float r=2.*tap.a-1.;
    float nearWeight=smoothstep(d-feather,d+feather,r);
    float farWeight=smoothstep(d-feather,d+feather,min(-r,-centre));
    front+=tap.rgb*nearWeight;
    foreground+=nearWeight;
    back+=tap.rgb*farWeight;
    background+=farWeight;
    dir=turn*dir;
  }
  float coverage=clamp(foreground/34.,0.,1.);
  coverage=max(smoothstep(.0,.135,centre),coverage);
  vec3 result=mix(back/background,(front+.25*middle.rgb)/(.25+foreground),coverage);
  gl_FragColor=vec4(result,max(smoothstep(.35*feather,1.9*feather,abs(centre)),min(1.,foreground*.028)));
}`;function _l(o,e,t,a,s,f,u){const m=Array.from({length:2},()=>new ne(1,1,{type:u,depthBuffer:!1})),l=f.uniforms,r=o(Ul,{depth:s.depthTexture,img:s.texture,clipAB:l.clipAB.value,logRange:l.logRange.value,px:l.px.value,focus:1,scale:0}),i=o(Vl,{field:m[0].texture,aspect:new te,feather:0});return l.apertureImage={value:null},l.defocus={value:0},function(c,p){const h=p>.001&&c>.12;if(l.defocus.value=h?1:0,!h)return;const b=s.height,d=s.width/b,v=.012/l.slope.value.y,g=.026,y=p*.009*v/(.024*Math.max(.08,c-v)*g),w=Math.min(656,Math.max(1,b>>1)),M=Math.max(1,Math.round(w*d));for(const A of m)A.setSize(M,w);r.uniforms.img.value=l.img.value,r.uniforms.focus.value=c,r.uniforms.scale.value=y,i.uniforms.aspect.value.set(g/d,g),i.uniforms.feather.value=1/(w*g),t.material=r,e.setRenderTarget(m[0]),e.render(t,a),t.material=i,e.setRenderTarget(m[1]),e.render(t,a),l.apertureImage.value=m[1].texture}}function Nl(){const o=document.createElement("canvas"),e=1536,t=1024;o.width=e,o.height=t;const a=o.getContext("2d"),s=d0(4851);a.fillStyle="black",a.fillRect(0,0,e,t);for(let u=0;u<6700;u++){const m=s(0,e),l=s(0,t);a.strokeStyle="rgba(255,255,255,"+s(.04,.39)+")",a.lineWidth=s(.2,1.12),a.beginPath();const r=s(1,4);a.ellipse(m,l,r*.37,r,s(0,6),0,s(.5,5)),a.stroke()}for(let u=0;u<1520;u++){const m=s(0,e),l=s(0,t),r=s(0,6),i=s(4,41);a.strokeStyle="rgba(255,255,255,"+s(.016,.125)+")",a.lineWidth=s(.17,.94),a.beginPath(),a.moveTo(m,l),a.lineTo(m+i*Math.sin(r),l+i*Math.cos(r)),a.stroke()}const f=new F1(o);return f.wrapS=f.wrapT=So,f}const As=`
varying vec2 st;
void main(){st=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,Il=`
varying vec2 st;
uniform sampler2D img,weather,lensDepth;
uniform vec2 px;
uniform float ground,nearThreshold;
uniform float first;
void main(){
  vec2 d=px*.68;
  vec4 energy=texture2D(img,st+d)+texture2D(img,st-d);
  energy+=texture2D(img,st+vec2(d.x,-d.y))+texture2D(img,st+vec2(-d.x,d.y));
  energy*=.25;
  vec3 x=energy.rgb;
  // Map -7..2 stops to 0..1, including on the RGBA8 fallback.
  vec3 visible=x;
  if(first>.5){
    vec4 haze=texture2D(weather,st);
    float depth=texture2D(lensDepth,st).x;
    #ifdef USE_REVERSED_DEPTH_BUFFER
      float sky=1.-step(nearThreshold,depth);
    #else
      float sky=step(nearThreshold,depth);
    #endif
    // A hidden photosphere cannot contribute to the glare pyramid.
    // Keep exposure metering independent of a distant cloud silhouette.
    vec3 withClouds=x*(1.-haze.a)+haze.rgb;
    visible=mix(x,withClouds,sky*ground);
    x=mix(x,withClouds,sky);
  }
  float logLight=log2(.011+min(3.,dot(visible,vec3(.2126,.7152,.0722))));
  float meter=mix(energy.a,(logLight+7.)/9.,first);
  // Soft knee preserves the color of small practical lights.
  float b=max(max(x.r,x.g),x.b);
  x*=mix(1.,smoothstep(.58,2.5,b),first);
  gl_FragColor=vec4(min(x,vec3(34.)),meter);
}`,Bl=`
uniform sampler2D reduced,history,radiance,cover;
uniform vec3 sunCenter;
uniform vec2 slope;
// Sample the angular extent of the solar disc in scene radiance.
// The former bloom level covered a different solid angle on every
// display and would flicker when the source crossed the pixel grid.
float sunlight(){
  if(sunCenter.z<=0. || max(abs(sunCenter.x-.5),abs(sunCenter.y-.5))>.51)return 0.;
  vec2 radial=.00358*sqrt(vec2(1.)+pow(abs((2.*sunCenter.xy-1.)*slope),vec2(2.)))/(slope*max(.15,sunCenter.z));
  vec2 dir=vec2(.991,.134);
  mat2 turn=mat2(-.7373689,.6754903,-.6754903,-.7373689);
  float sum=0.;
  for(int i=0;i<37;i++){
    vec2 p=sunCenter.xy+radial*sqrt((float(i)+.5)/37.)*dir;
    float beam=texture2D(radiance,p).r;
    float clear=1.-texture2D(cover,p).a;
    sum+=smoothstep(2.8,96.,beam)*clear;
    dir=turn*dir;
  }
  return min(1.,sum*(1.079/37.));
}
uniform float delta,heightM;
void main(){
  float stops=0.;
  for(int i=0;i<5;i++)for(int j=0;j<4;j++){
    vec2 uv=vec2(.1+.2*float(i),.125+.25*float(j));
    stops+=(texture2D(reduced,uv).a*9.-7.)*.05;
  }
  float target=clamp(exp2((-.39-stops*.116)),.745,1.32);
  // The iris can open farther under a dense canopy. Base the change
  // on metered light so a bright cloud or water reflection closes it.
  float shadow=(1.-smoothstep(490.,1900.,heightM))*smoothstep(3.18,5.99,-stops);
  target*=1.+shadow*2.03;
  float prior=texture2D(history,vec2(.5)).r*4.;
  float rate=target<prior?4.2:1.24;
  float light=sunlight();
  float memory=texture2D(history,vec2(.5)).g;
  float response=delta<=0.?1.:1.-exp(-delta*68.);
  gl_FragColor=vec4(.25*(delta<0.?target:mix(prior,target,1.-exp(-rate*delta))),mix(memory,light,response),0.,1.);
}`,Ol=`
varying vec2 st;
uniform sampler2D apertureImage;
uniform float defocus;
uniform sampler2D img, depth, b0,b1,b2,b3,b4,b5;
uniform vec2 px;
uniform vec3 source;
uniform float time,logRange,exposure,cabin,shutter,engagement;
uniform vec2 head;
uniform sampler2D glass,iris;
uniform sampler2D clouds;
uniform float heightM,heat,throughGlass;
uniform mat4 previous;
uniform vec2 slope;
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
uniform vec2 clipAB;
float z(vec2 p){
  float sampleDepth=texture2D(depth,p).r;
  #ifdef USE_REVERSED_DEPTH_BUFFER
    return clipAB.x/(sampleDepth+clipAB.y);
  #else
    return exp2(sampleDepth*logRange)-1.;
  #endif
}
float horizon(vec2 p,float center,float r){
  float d=(center-z(p))/(r*center+.0001);
  return clamp(d,-.85,.85)*(1.-smoothstep(2.,7.,abs(d)));
}
float occlusion(float d){
  if(d>9000.)return 1.;
  vec2 u=vec2(.92388,.38268);
  float x=0.;
  const mat2 rot=mat2(.382683,.92388,-.92388,.382683);
  for(int i=0;i<6;i++){
    float r=(.0025+.00047*float(i*i));
    vec2 o=u*r*vec2(px.x/px.y,1.);
    x+=max(0.,horizon(st+o,d,r)+horizon(st-o,d,r)-.1);
    u=rot*u;
  }
  return max(.28,1.-.106*x*(1.-.892*(1.-smoothstep(4400.,16000.,heightM))*smoothstep(45.,160.,d)));
}
vec3 lens(vec2 p,vec2 star,float depthM){
  vec2 d=p-star;
  float r=length(d);
  // Wide-angle veiling glare and the narrow wings of a slightly worn iris.
  // Falloff is radial. Solar visibility comes from the current HDR buffer.
  vec3 fire=vec3(1.,.779,.541);
  float halo=.00112/(r*r+.0006)+.054*exp(-r*7.);
  float theta=atan(d.y,d.x)+.117;
  float rays=pow(abs(cos(theta*7.)),48.)*.119*exp(-r*23.);
  // Diffraction along the two stronger iris edges. Finite width
  // at the solar disk, then a narrow and rapidly fading streak.
  vec2 blade=vec2(.566,.824);
  float spike=abs(dot(blade,d));
  rays+=.79*exp(-r*12.-spike*204.);
  rays+=.093*exp(-r*8.-abs(d.y-.05*d.x)*163.);
  if(engagement>.5){
    // Solar veiling glare follows the measured fraction of the visible
    // disc. The amber halo narrows as the ship clears the atmosphere.
    float low=1.-smoothstep(2000.,17500.,heightM);
    fire=mix(vec3(1.38,.76,.328),vec3(1.67,.695,.185),low);
    halo+=.135*exp(-r*6.85)+.0016/(r*r+.0015);
  }
  vec3 result=fire*(halo+rays);
  float pits=texture2D(glass,(p+head*cabin)*vec2(.76,1.2)).r;
  result+=fire*pits*(.21+cabin*step(4.,depthM)*1.09)*exp(-r*5.9);
  // Faint coated lens reflections.
  vec2 g=p+star*.66;
  float u=length(g);
  result+=vec3(.013,.021,.024)*exp(-u*20.);
  result+=vec3(.003,.006,.007)*exp(-abs(u-.102)*139.);
  result+=vec3(.009,.006,.004)*(1.-smoothstep(.027,.04,length(p+star*.93)));
  return result;
}
vec3 tonemap(vec3 x) {
  // A soft toe and long shoulder. Compress intense chroma in the shoulder
  // before the film curve to roll blue arcs and red lamps toward white.
  x=max(x-vec3(.00158),0.);
  float peak=max(x.r,max(x.g,x.b));
  float light=dot(x,vec3(.252,.675,.073));
  x=mix(x,vec3(light),.12+.62*smoothstep(1.15,13.,peak));
  vec3 m=(x*(1.91*x+.055))/(x*(1.85*x+.662)+.163);
  return pow(clamp(m,0.,1.),vec3(.473));
}
void main(){
  vec2 ratio=vec2(px.y/px.x,1.);
  vec2 p=(st-.5)*ratio;
  float distanceZ=z(st);
  vec2 lensRay=st;
  if(heat>.12&&distanceZ>42.){
    float span=length((st-vec2(.5,.35))*ratio);
    float layer=exp(-abs(span-.194)*14.);
    vec2 distortion=vec2(sin(141.*p.y+time*43.)+sin(247.*p.x-time*71.),cos(205.*p.x+time*57.));
    lensRay+=distortion*heat*heat*layer*.00143;
  }
  vec3 base=texture2D(img,lensRay).rgb;
  // Rotated four-tap optical footprint. Limit the reach of very bright
  // unresolved highlights before the nonlinear camera response. The
  // long-range scatter is gathered from the unfiltered image separately.
  vec2 shift=p*(.27+.375*dot(p,p));
  vec2 a=px*(vec2(.352,.138)+shift*.416);
  vec2 b=px*vec2(-.138,.352);
  vec3 hi=texture2D(img,lensRay+a).rgb;
  vec3 lo=texture2D(img,lensRay-a).rgb;
  vec3 right=texture2D(img,lensRay+b).rgb;
  vec3 left=texture2D(img,lensRay-b).rgb;
  vec3 filteredLight=.25*(hi+lo+right+left);
  vec3 soft=mix(base,filteredLight,.71);
  // Retain the small lettering engraved on nearby instruments.
  float cabinFocus=cabin*(1.-smoothstep(1.31,2.44,distanceZ));
  base=mix(soft,base,.664*cabinFocus);
  base.rb=mix(base.rb,vec2(lo.r,hi.b),.24*min(1.,length(shift)*2.4));
  if(distanceZ>39. && shutter>.01){
    // Reproject the view ray into the previous shutter position. The near
    // fighter moves with the camera and is deliberately outside this pass.
    vec4 last=previous*vec4((st*2.-1.)*slope,-1.,1./max(.01,distanceZ));
    vec2 motion=((last.xy/max(.001,last.w)+1.)*.5-st)*shutter;
    motion=clamp(motion,-8.*px,8.*px);
    if(length(motion)>px.y*.47) {
      vec3 sum=base*2.;
      float samples=2.;
      for(int j=0;j<4;j++){
        vec2 uv=st+motion*(float(j)-1.5)*.53;
        float include=step(34.,z(uv));
        sum+=texture2D(img,uv).rgb*include;samples+=include;
      }
      base=sum/samples;
    }
  }
  vec3 bloom=.15*texture2D(b0,st).rgb+.16*texture2D(b1,st).rgb+
   .21*texture2D(b2,st).rgb+.25*texture2D(b3,st).rgb+.25*texture2D(b4,st).rgb+.22*texture2D(b5,st).rgb;
  vec3 c=base*occlusion(distanceZ)+.106*bloom;
  if(defocus>.5){
    vec4 disc=texture2D(apertureImage,st);
    // The sharp specular image at a grazing pane is much nearer than
    // the landscape visible through it. Preserve that edge in focus.
    float transparency=throughGlass>.5?texture2D(img,st).a:1.;
    c=mix(c,disc.rgb+.106*bloom,disc.a*transparency);
  }
  if(distanceZ>90.){
    vec4 cloud=texture2D(clouds,st);
    // Reconstruct the low-resolution optical integral with a tent filter
    // in air. Depth rejection keeps mist from spilling over the ridges.
    if(heightM<22100.){
      float radius=mix(1.,.56,smoothstep(2940.,6100.,heightM));
      vec2 u=vec2(2.29,1.18)*px*radius,v=vec2(-u.y,u.x);
      vec4 sum=cloud*1.67;
      float n=1.67;
      for(int j=0;j<4;j++){
        vec2 tap=st+(j==0?u:j==1?v:j==2?-u:-v);
        float other=z(tap);
        float ratio=abs(other-distanceZ)/max(291.,min(distanceZ,other));
        float weight=1.-smoothstep(.042,.48,ratio);
        sum+=texture2D(clouds,tap)*weight;
        n+=weight;
      }
      cloud=sum/n;
    }
    c=c*(1.-cloud.a)+cloud.rgb;
  }
  if(source.z>0. && max(abs(source.x-.5),abs(source.y-.5))<.5){
    float vis=texture2D(iris,vec2(.5)).g;
    c+=vis*lens(p,(source.xy-.5)*ratio,distanceZ);
  }
  if(cabin>.05){
    // Tiny forward scatter into the shadowed panel from a bright canopy.
    vec3 surround=texture2D(b5,vec2(st.x*.76+.12,st.y*.5+.42)).rgb;
    c+=min(vec3(.031),surround*.013)*cabin*(1.-smoothstep(1.,4.6,distanceZ));
    if(distanceZ>4.)c=mix(c,c*vec3(.951,.987,.971)+vec3(.0019,.0025,.0023),cabin);
  }
  float vignette=1.-.45*smoothstep(.1,1.08,length((st-.5)*vec2(1.45,1.28)));
  float metered=texture2D(iris,vec2(.5)).r*4.;
  // During an engagement even dim hulls catch light scattered by the
  // hot arcs. The widest mip gives local, time-dependent veiling glare.
  if(engagement>.5){
    vec3 field=texture2D(b5,st*.68+.16).rgb;
    c+=min(vec3(.044),field*.036)+vec3(.0041,.0042,.0076);
    c=mix(c,vec3(dot(c,vec3(.239,.674,.087))),.055)*vec3(1.045,1.,.989);
  }
  c=tonemap(c*exposure*metered*vignette);
  
  c=mix(vec3(dot(c,vec3(.27,.65,.08))),c,.969);
  c*=.91+.094*smoothstep(vec3(.05),vec3(.37),c);
  c+=vec3(.003,.004,.005)*(1.-c);
  float grain=hash(gl_FragCoord.xy+fract(time)*128.)-.5;
  gl_FragColor=vec4(c+grain*(.005+.014*c.g),1.);
}`;function Hl(o,e,t,a){const f=o.extensions.has("EXT_color_buffer_float")?zo:_1,u=new ne(1,1,{type:f,depthBuffer:!1}),m=new ne(1,1,{type:f,depthBuffer:!1});let l=!1;const r=new ne(1,1,{type:f,samples:4,depthTexture:new Ks(1,1,t?Qs:Ys)}),i=Array.from({length:6},()=>new ne(1,1,{type:f,depthBuffer:!1})),n=new Ve;n.setAttribute("position",new C0([-1,-1,0,3,-1,0,-1,3,0],3));const c=new Xo;function p(F,q){const V={};for(const[N,$]of Object.entries(q))V[N]={value:$};return new k0({uniforms:V,vertexShader:As,fragmentShader:F,depthTest:!1,depthWrite:!1})}const h=p(Il,{img:null,weather:u.texture,lensDepth:r.depthTexture,ground:0,nearThreshold:t?(e.near*e.far/90-e.near)/(e.far-e.near):Math.log2(91)/Math.log2(e.far+1),first:0,px:new te}),b=[0,1].map(()=>new ne(1,1,{type:f,depthBuffer:!1})),d=p(Bl,{radiance:r.texture,cover:u.texture,slope:new te,sunCenter:new W0,reduced:i.at(-1).texture,history:b[0].texture,delta:-1,heightM:0});let v=0;const g=p(Ol,{clouds:u.texture,heightM:0,heat:0,throughGlass:0,iris:b[0].texture,img:r.texture,depth:r.depthTexture,px:new te,source:new W0,previous:new F0,slope:new te,shutter:0,cabin:0,head:new te,glass:Nl(),clipAB:new te(e.near*e.far/(e.far-e.near),e.near/(e.far-e.near)),logRange:Math.log2(e.far+1),time:0,exposure:1.034,engagement:0});i.forEach((F,q)=>g.uniforms["b"+q]={value:F.texture});const y=an(a,r.depthTexture,As,g.uniforms.logRange,g.uniforms.clipAB),w=new ne(1,1,{depthBuffer:!1,format:j1,minFilter:wo,magFilter:wo}),M=p(`
    uniform sampler2D depth;
    uniform float cutoff;
    void main(){
      ivec2 at=ivec2(gl_FragCoord.xy)*4;
      ivec2 end=textureSize(depth,0)-1;
      float f=0.;
      for(int j=0;j<4;j++){
        for(int i=0;i<4;i++){
          float d=texelFetch(depth,min(at+ivec2(i,j),end),0).r;
          #ifdef USE_REVERSED_DEPTH_BUFFER
            f=max(f,1.-step(cutoff,d));
          #else
            f=max(f,step(cutoff,d));
          #endif
        }
      }
      gl_FragColor=vec4(f);
    }`,{depth:r.depthTexture,cutoff:t?g.uniforms.clipAB.value.x/84-g.uniforms.clipAB.value.y:Math.log2(85)/g.uniforms.logRange.value});y.defines.NEAR_MASK=1,y.uniforms.openTiles={value:w.texture},y.uniforms.useMask={value:!1};const A=p(`
    varying vec2 st;
    uniform sampler2D air, depth;
    uniform vec2 clipAB;
    uniform float logRange, dense;
    uniform int packedRows;
    float rangeAt(vec2 uv) {
      float z=texture2D(depth,uv).r;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        return clipAB.x/(z+clipAB.y);
      #else
        return exp2(z*logRange)-1.;
      #endif
    }
    vec4 ray(ivec2 at,ivec2 extent){
      return texelFetch(air,clamp(ivec2(at.x>>packedRows,at.y),ivec2(0),extent-1),0);
    }
    float support(float d, vec2 uv){
      float z=rangeAt(uv);
      // A sample under the cockpit also accounts for the open sky on
      // either side of its edge using the conservative guard in cloudPass.
      if(z<90.||d<90.)return 1.;
      return 1.-.99*smoothstep(.032,.34,abs(d-z)/max(269.,min(d,z)));
    }
    void main(){
      ivec2 p=ivec2(gl_FragCoord.xy);
      ivec2 n=textureSize(air,0);
      if(((p.x^p.y)&1)==0){gl_FragColor=ray(p,n);return;}
      vec2 h=1./vec2(n);
      ivec2 X=ivec2(1,0),Y=ivec2(0,1);
      vec4 a=ray(p-X,n),b=ray(p+X,n),c=ray(p-Y,n),d=ray(p+Y,n);
      vec2 gradient=abs(vec2(a.w-b.w,c.w-d.w));
      vec2 w=1./(.09+gradient);
      vec4 weights=w.xxyy;
      float z=rangeAt(st);
      weights*=vec4(support(z,st-h*vec2(1,0)),support(z,st+h*vec2(1,0)),
                    support(z,st-h*vec2(0,1)),support(z,st+h*vec2(0,1)));
      if(p.x==0)weights.x=0.;
      if(p.x==n.x-1)weights.y=0.;
      if(p.y==0)weights.z=0.;
      if(p.y==n.y-1)weights.w=0.;
      vec4 estimate=(a*weights.x+b*weights.y+c*weights.z+d*weights.w)/dot(weights,vec4(1.));
      gl_FragColor=mix(estimate,ray(p,n),dense);
    }`,{air:m.texture,dense:0,packedRows:1,depth:r.depthTexture,clipAB:g.uniforms.clipAB.value,logRange:g.uniforms.logRange.value}),T=new U0(n,g);T.frustumCulled=!1;const k=_l(p,o,T,c,r,g,f),x=new ne(1,1,{type:f,depthBuffer:!1}),z=p(`
    varying vec2 st;
    uniform sampler2D radiance,depth,weather;
    uniform float cutoff;
    void main(){
      vec3 base=texture2D(radiance,st).rgb;
      vec4 haze=texture2D(weather,st);
      #ifdef USE_REVERSED_DEPTH_BUFFER
        haze*=1.-step(cutoff,texture2D(depth,st).x);
      #else
        haze*=step(cutoff,texture2D(depth,st).x);
      #endif
      gl_FragColor=vec4(base*(1.-haze.a)+haze.rgb,1.);
    }`,{radiance:r.texture,depth:r.depthTexture,weather:u.texture,cutoff:h.uniforms.nearThreshold.value}),S=new q1(new Uint8Array(4),1,1);S.needsUpdate=!0;let R,D;function E(F){R=F;const q=F.material;q.uniforms.pitting.value=g.uniforms.glass.value,D=new k0({defines:{...q.defines,REFRACT:1},uniforms:{...q.uniforms,background:{value:r.texture},backDepth:{value:r.depthTexture},weatherLayer:{value:u.texture},pixel:g.uniforms.px,frustum:g.uniforms.slope,logRange:g.uniforms.logRange,clipAB:g.uniforms.clipAB},vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,vertexColors:!0,depthTest:!1,depthWrite:!1})}o.autoClear=!1;function P(F,q,V=4){F=Math.round(F),q=Math.round(q),r.samples!==V&&(r.dispose(),r.samples=V),o.setSize(F,q,!1),r.setSize(F,q),w.setSize(Math.ceil(F/4),Math.ceil(q/4)),l=F*q>=1228800;const N=Math.min(.753,Math.sqrt(518400/(F*q))),$=l?Math.max(2,2*Math.round(.5*F*N)):Math.max(1,Math.floor(F*N)),Q=Math.max(1,Math.floor(q*N));u.setSize($,Q),m.setSize(l?$:1,l?Q:1),y.uniforms.screenHeight.value=Q;const Y=l?2:1;y.uniforms.guard.value.set(Math.ceil(Y*F/$+Math.max(2.29,1.18*F/q)+.5),Math.ceil(Y*q/Q+Math.max(1.18,2.29*q/F)+.5)),g.uniforms.px.value.set(1/F,1/q);for(const U of i)F=Math.max(1,F>>1),q=Math.max(1,q>>1),U.setSize(F,q)}const _=new F0,B=new W0,L=new F0,I=new W0;let O=-1;function C(F,q,V,N,$,Q=0,Y=0){const U=g.uniforms;U.cabin.value=n0.smoothstep(V,.94,1),U.head.value.set(N.yaw*.5,N.pitch*.5);const W=q-O;U.shutter.value=W>0&&W<.065?Math.min(.79,.0048/W):0,O=q,I.setScalar(0),$&&I.copy($),I.sub(B),B.setScalar(0),$&&B.copy($),I.lengthSq()>24e4&&(U.shutter.value=0),L.makeTranslation(I).multiply(e.matrixWorld),U.previous.value.multiplyMatrices(_,L),U.slope.value.set(1/e.projectionMatrix.elements[0],1/e.projectionMatrix.elements[5]),_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);const J=!!R&&R.parent.visible&&R.parent.parent.visible&&e.fov<24&&V<.5;J&&(R.visible=!1),o.setRenderTarget(r),o.clear(),o.render(F,e),J&&(R.visible=!0),U.heat.value=a.heating.value,U.engagement.value=a.engagement.value,U.exposure.value=1.034*2**a.exposure.value,U.heightM.value=a.altitude.value;const o0=V>.75&&l;y.uniforms.useMask.value=o0,o0&&(o.setRenderTarget(w),T.material=M,o.render(T,c)),T.material=y,y.uniforms.basis.value.setFromMatrix4(e.matrixWorld),y.uniforms.slope.value.copy(U.slope.value),y.uniforms.from.value.subVectors(e.position,a.terrainBase.value);const t0=l&&U.heightM.value<26300,q0=n0.smoothstep(U.heightM.value,19700,26300),H=t0&&q0===0;if(y.uniforms.detailBudget.value=t0?1-q0:0,y.uniforms.pixelStep.value=H?1/u.width:0,t0&&(m.viewport.z=H?u.width/2:u.width,A.uniforms.packedRows.value=Number(H),A.uniforms.dense.value=q0),o.setRenderTarget(t0?m:u),o.render(T,c),t0&&(T.material=A,o.setRenderTarget(u),o.render(T,c)),J){x.setSize(r.width,r.height),o.setRenderTarget(x),T.material=z,o.render(T,c);const N0=R.material;R.material=D,o.render(R,e),R.material=N0}U.throughGlass.value=Number(J);const K=J?x:r;U.img.value=d.uniforms.radiance.value=K.texture,U.clouds.value=h.uniforms.weather.value=d.uniforms.cover.value=J?S:u.texture,T.material=h,h.uniforms.ground.value=1-n0.smoothstep(U.heightM.value,4200,19500);let G=K;for(const N0 of i)o.setRenderTarget(N0),h.uniforms.img.value=G.texture,h.uniforms.px.value.set(1/G.width,1/G.height),h.uniforms.first.value=G===K?1:0,h.uniformsNeedUpdate=!0,o.render(T,c),G=N0;T.material=d;const X=d.uniforms,a0=g.uniforms.source.value;a0.copy(ve).transformDirection(e.matrixWorldInverse);const p0=-a0.z;a0.applyMatrix4(e.projectionMatrix).multiplyScalar(.5).addScalar(.5),a0.z=p0,X.sunCenter.value.copy(a0),X.slope.value.copy(U.slope.value),X.history.value=b[v].texture,X.heightM.value=U.heightM.value,X.delta.value=W>.5?-1:W,v=1-v,o.setRenderTarget(b[v]),o.render(T,c),U.iris.value=b[v].texture,k(Q,Y),o.setRenderTarget(null),T.material=g,g.uniforms.time.value=q,o.render(T,c)}return{installPane:E,pits:g.uniforms.glass.value,render:C,resize:P,cut(){O=-1}}}const Wl=4e-4,vn=.903,g1=[{name:"Cabin services",x:-.668,z:-3.32,w:622,h:778},{name:"Data and video",x:.668,z:-3.32,w:622,h:778},{name:"Power distribution",x:.668,z:-3.033,w:778,h:622}],C1=o=>Wl*622/o.w,zt=1024,Ae=zt*2,Ra=1053209,Ts=1579035,xn=2500138,No=4737352,$l=15387218,bn=7542572,gn=9145733,Gl=[Ra,$l,bn,7282731],yn="#e8e6ce",wn=["2","3","5","7½","10","15","20","25"];function Kl(o,e,t,a,s){const{w:f,h:u}=t,m=a%2*zt+16,l=Math.floor(a/2)*zt+16,r=(zt-32)/Math.max(f,u);e.save(),e.translate(m,l),e.scale(r,r),e.textAlign="center",e.textBaseline="middle";const i=(x,z,S,R=9,D=yn)=>{e.font="500 "+R+"px Arial, Helvetica",e.fillStyle=D,e.fillText(x,z,S)},n=(x,z,S,R,D=1,E="#c8ccbe")=>{e.beginPath(),e.moveTo(x,z),e.lineTo(S,R),e.lineWidth=D,e.strokeStyle=E,e.stroke()},c=(x,z,S,R,D)=>{e.beginPath(),e.roundRect(x,z,S,R,Math.min(D,S/2,R/2))},p=(x,z,S,R)=>{e.beginPath(),e.arc(x,z,S,0,6.2832),e.fillStyle=R,e.fill()},h=(x,z,S,R,D,E,P)=>o.box(x,-z,D,S,R,E,P),b=(x,z,S,R,D,E,P,_,B)=>{o.coat(()=>o.face([j(x,-z-R,D),j(x+S,-z-R,D),j(x+S,-z,D),j(x,-z,D)],16777215,[[E/Ae,1-(P+B)/Ae],[(E+_)/Ae,1-(P+B)/Ae],[(E+_)/Ae,1-P/Ae],[E/Ae,1-P/Ae]]))};function d(x,z,S,R,D,E,P,_=5){const B=x+S/2,L=(I,O)=>[I,S/2-O,-z-R+O,-z-O,(_-O)*2/(S-2*O),B];o.hull([L(E,0),L(D-1.6,0),L(D,1.45)],P)}const v=(x,z,S,R,D,E,P=7)=>{d(x,z,S,R,D,-20,No,P),e.fillStyle=E,c(x,z,S,R,P),e.fill(),e.strokeStyle="rgba(221,222,207,.23)",e.lineWidth=1.2,e.stroke();const _=1.45;b(x+_,z+_,S-_*2,R-_*2,D+.17,m+(x+_)*r,l+(z+_)*r,(S-_*2)*r,(R-_*2)*r)};function g(x,z,S,R,D=9){const E=x.length*D*.323+6;if(i(x,z,S,D),!(E>R*.5))for(const P of[-1,1])n(z+P*E,S,z+P*R/2,S),n(z+P*R/2,S,z+P*R/2,S+5)}function y(x,z,S=0,R=5){p(x,z,R+1,"#12161c"),o.barrel(x,-z,[[S,R],[S+1.6,R*.94],[S+2.2,R*.71]],s0(gn,s(.45,1.22)),9,!0);const D=s(-1,1);for(const E of[D,D+1.571])o.box(x,-z,S+2.31,R*1.27,R*.32,.54,Ts,[0,0,E])}function w(x,z,S=0,R=15){p(x,z,R+2.2,"#0a0c10");for(const D of[-1,1])p(x,z+D*(R+3),R*.214,"#0d1015");o.barrel(x,-z,[[S-.12,R],[S+1.09,R],[S+2.12,R*.924]],s0(10131852,s(.71,1.11)),16,!0),s()<.11&&o.box(x,-z,S+2.35,R*1.54,1,.43,No,[0,0,s(-.58,.33)])}function M(x,z,S,R,D=8921911){d(x-R*1.8,z-R*1.45,R*3.6,R*2.9,S+31,S+24,D,4);for(const E of[-1,1])h(x,z+E*1.34*R,R*3.61,3.6,S+13,25,D);o.barrel(x,-z,[[S+30.8,R*.64],[S+32,R*.58],[S+32.5,R*.44]],xn,12,!0),h(x,z,R*.73,2,S+32.8,.71,Ra),h(x,z-R*1.34,R*3.54,1.13,S+31.2,.6,13926787)}function A(x,z,S=0,R=5,D=16,E=0,P=0){const _=S<0?2:S===4?30:D;if(x+=(f*.5-x)*_*C1(t)/.356,z+=(u*.5-z)*_*C1(t)/.356,S===-1)return w(x,z,P,D*.951);if(S===-2){p(x,z,D+3,"#30151a"),o.barrel(x,-z,[[P,D*1.22],[P+2,D*1.14],[P+2.1,D*.78]],bn,20),p(x,z,D,"#43403c"),n(x-D,z,x+D,z),n(x,z-D,x,z+D);return}const B=S===4;B&&(S=0);const L=s0(Gl[S],s(.74,1.18)),I=D/16,O=e.createRadialGradient(x,z,8*I,x+2,z+2,29*I);O.addColorStop(0,"#06070b"),O.addColorStop(1,"rgba(0,0,0,0)"),p(x+2,z+2,29*I,O),o.at(x,-z,P,[0,0,0],()=>{o.m.scale(j(I,I,I));const C=s0(4934473,s(.47,.94));E&&(o.hull([[0,19,-19,19,.24],[2.47,19,-19,19,.24],[3.82,18.14,-18,18,.29]],C),o.box(0,17.55,4.05,28.1,1.27,.97,No));const F=s0(6644835,s(.31,.91));o.barrel(0,0,[[0,17.41],[4.17,17.7],[5.39,16],[7.14,14.71]],N=>N===1?F:Ts,14),o.barrel(0,0,[[6.9,14.6],[13,14.25],[15.64,13.6],[16.36,9.45],[14.62,7.88]],L,16);const q=B?27:16.18;o.barrel(0,0,[[13.88,6.67],[q,6.86]],Ra,12,!0);const V=Math.max(0,wn.indexOf(String(R)));if(b(-5.26,-5.26,10.52,10.52,q+.23,zt+V*92+8,zt+35,79,79),E){const N=E<0?-1:1,$=E===2?[-1,1]:[N];for(const Q of $){const Y=20*Q;o.hose([[Y,-18,0],[Y,-17,21],[Y,-12,24],[Y,14,24],[Y,18,20],[Y,18,0]],3.57,C,8,8),o.box(Y,0,10.38,5.8,35,19,No)}}}),B&&M(x,z,P,D)}const T=(x,z,S)=>n(x,S,z,S,1.1,"#a3a697");function k(){e.fillStyle="rgba(196,186,160,.42)";for(let x=0;x<834;x++)e.fillRect(s(2,f-2),s(1,u-2),s(.16,1.69),s(.22,1.08));e.restore()}return{text:i,line:n,disk:p,rect:h,slab:d,plate:v,screw:y,plug:w,breaker:A,label:g,wire:T,finish:k}}function Ql(o){const{text:e,plate:t,line:a,wire:s,screw:f,label:u,breaker:m,rect:l}=o;t(-1,-2,625,782,-6,"#b7b8ae");const r=[134,221,308,422,509,599,704],i=[["SRC","TK A","H₂O","DUMP","PUMP","VENT"],["H₂O","INLET","VENT","VALVE","WASH","HEAT"],["LOOP A","LOOP B","MAIN","AUX","SUMP","RCS"],["VENT","PORT","FLUID","PUMP","STBD","CAB"],["MAP","SEAT","PORT","RIGHT","FLOOD","AIR"],["DECK","BUNK","CABIN","AIRLOCK","FAN","SW 2"],["OXY","TANK","MODULE","RES","H₂O","MON"]],n=[[0,0,1,0,-1,1],[2,0,1,1,1,1],[1,1,0,1,1,-1],[-1,4,2,2,2,-2],[1,0,0,0,-1,2],[0,1,1,1,0,0],[-1,-1,0,0,0,0]],c=[[-1,-1,1],[1,1,1],[1,-1,-1],[3,3,-1],[-1,-1,3],[1,4,3],[0,0,0]],p=[[0,0,1],[-1,-1,-1],[1,1,-1],[4,-1,4],[1,1,1],[1,1,1],[0,0,0]];for(let h=-1;h<=1;h++){const b=h*304,d=Math.max(0,168+b),v=Math.min(622,468+b),g=h===0?"#3c4152":"#404454";t(d,54,v-d,303,0,g,11),t(d,361,v-d,399,0,g,11),h||(u("MAIN  B",317,79,264,11),u("WATER   SUPPLY",296,91,161,8),u("EXTERNAL  HEATERS",307,259,244,8),u("CABIN  SERVICES",327,374,237,8),u("INSTRUMENT  LIGHTS",334,468,226,8),u("ESS  2  CA",319,642,263,10),s(183,457,631));for(let y=0;y<7;y++){const w=r[y];for(let M=0;M<6;M++){const A=196+M*48.65+b;if(A<11||A>614)continue;const T=(h<0?c[y][M-3]:h>0?p[y][M]:n[y][M])??0,k=T<0?0:(M+y)%3===1?2:(y+M)%2?-1:0;m(A,w,T,[3,5,3,5,10,20][(y+M)%6],14.05,k),T>=0&&(e(i[y][M],A,w-32,8.2),e(["1 / 2","VLV","PRI","2 / 3","AUX","HTR"][M],A,w-23,7,"#dbd8c6")),M===2&&T>0&&a(A-19,w-21,A-19,w-1)}}for(const y of[196,363,442])y+b>8&&y+b<615&&f(y+b,78,.1,5.72)}for(const h of[101,456]){l(h,47,26,95,9,15,1447462),l(h,40,32,12,14,9,5658728),l(h-37,743,32,77,8,18,2168882);for(let b=0;b<5;b++)l(h-37+(b-2)*5.3,743,1.74,74,17.8,1.8,3155780)}e("S6B",321,742,14)}function Yl(o){const{plate:e,label:t,text:a,line:s,screw:f,rect:u,breaker:m}=o;e(-1,-1,624,780,-6,"#565b5d"),t("MAIN   B",299,21,333,12);const l=[121,221,335,436,546,647],r=[[0,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,-1],[1,1,2,-2,-1,-1],[1,1,1,1,1,2],[0,-1,-1,1,1,1],[0,0,0,-1,-1,-1]],i=[["AUDIO","DECK","SPKR","SET","TALK","MAIN"],["INT","MIC","CONTROL","BUS","NAV","AUX"],["ELEC","ANT","CABLE","FEED","TRIM","LINK"],["CAM A","HEAT","CAM B","CTRL","MON 2","CCTV"],["FLOOD","LIGHT","AUX","CAM R","CAM L","SYNC"],["RIGHT","AUDIO","AUD CTR","NET","RES","TEST"]];for(const n of[-354,0,354]){const c=Math.max(0,126+n),p=Math.min(622,476+n);for(let h=0;h<3;h++){const b=36+218*h;e(c,b,p-c,216,1,h===2?"#525753":"#484e4f",13),u((c+p)/2,b+3,p-c-11,4.1,5.1,8.4,xn);for(const d of[c+4,p-4])u(d,b+108,7,198,6.1,9.8,3684923);for(const d of[c+16,p-16])f(d,b+12,1,4.3)}for(let h=0;h<6;h++){const b=l[h];for(let d=0;d<6;d++){const v=162+55.15*d+n;if(v<9||v>611)continue;const g=n<0?[[-1,-1],[-1,0],[-1,-1],[1,1],[1,1],[2,2]]:[[0,0,0],[0,0,0],[0,0,0],[1,1,1],[0,0,0],[0,0,0]],y=n?g[h][n<0?d-4:d]??-1:r[h][d];m(v,b,y,[3,5,10,"7½",3,5][d],15.93,(h+d)%4===0?1:-1,1),y>=0&&(a(i[h][d],v,b-38,9.4),a(["PANEL","HTR","P / T","UNIT","CH 1","AUX"][d],v,b-27,8.5))}}}t("KU",217,278,151,11),t("TV",314,372,314,11),t("ESS   2CA",294,577,298,10);for(const n of[167,596])f(326,n,1,6);s(159,723,450,723),a("R14",335,737,17);for(const n of[52,294,547])f(n,737,-5,8)}function Xl(o){const{plate:e,rect:t,breaker:a,label:s,line:f,text:u,screw:m}=o;e(-1,-1,780,625,-9,"#939799"),e(0,0,113,551,-3,"#343a3b"),e(661,0,117,551,-3,"#3c4243"),e(124,-1,528,557,-2,"#393e40",13),e(155,10,464,511,0,"#383d3e",11),e(125,562,520,121,-1,"#616768");const l=["FLIGHT  PROCESSORS","POWER  AND  ANNUNCIATORS","CABIN  PRESSURE","STEERING  AND  INSTRUMENTS"],r=[["FLT 3","DATA","BAY 1","BAY 2","ALT","PUMP","PRESS","CONTR","TIMER","SYNC","VOL"],["TACAN","HEAT","TEMP","FIRE","VOLT","RIGHT","CAB","FWD","AFT","LAMP","AUX"],["RAD 1","RAD 2","NOSE","CABIN","SUPPLY","OXY","VALVE","INLET","ECS","FAN","VENT"],["ALT","MLS","ADC","STAR","ACCEL","LEFT","RIGHT","LIGHT","DIM","CH 2","NAV"]];for(let i=0;i<4;i++){const n=[177,254,329,395][i];s(l[i],378,n-48,387,8),u("BCDE"[i],150,n,10),t(385,n+2,425,39,1.42,2.48,3487801);for(let c=0;c<11;c++){const p=194+38.1*c,h=c===10||c===8&&i===2||c===5&&i===3?-1:(i===1||i===3)&&c<2?3:0;a(p,n-(c-5)*.55,h,(i+c)%2?3:5,12.56,c%3===0?-1:1,3),h>=0&&(u(r[i][c],p,n-32,7.2),u(["A1","B2","AC","2 / 3","FWD","AUX"][c%6],p,n-24,7))}}for(const i of[82,476]){const n=i===82?5:8;for(let c=0;c<n;c++){const p=191+c*40;a(p,i,c===2||c===5?4:0,10,13,2,1),c!==2&&c!==5&&t(p,i,16,4,18,3,gn),u(["PUMP","H2O","NAV","CTRL","TRIM","GEN","DATA","AUX"][c],p,i-29,8.1)}}for(const i of[-1,1]){const n=388+i*290;for(const c of[91,450]){t(n,c,31,59,3,11,5527128);for(const p of[-1,1])m(n,c+p*12,8.58,5)}for(let c=0;c<5;c++)a(i<0?13:755,103+c*73,i<0?-1:0,3,12,1,-3);for(const c of[36,165,298,433,513])m(388+i*249,c,-1,5)}for(const i of[-1,1]){const n=388+i*143;t(n,532,80,36,3,9,No);for(const c of[-1,1])m(n+c*13,532,7.55,6);m(n,22,.2,5)}f(167,117,167,416),f(167,416,602,416),f(602,416,602,117),u("015",392,544,14)}function Zl(o,e){const t=[],a=d0(937927),s=new e0(214,74193),f=ot(Ae,Ae,m=>{m.fillStyle="#0a0b12",m.fillRect(0,0,Ae,Ae),m.textAlign="center",m.textBaseline="middle";for(const[l,r]of wn.entries())m.fillStyle=yn,m.font="bold 48px Arial",m.fillText(r,zt+47+92*l,zt+76);for(const[l,r]of g1.entries()){const i=s.idx.length,n=s.p.length;s.at(r.x,vn,r.z,[-Math.PI/2,0,0],()=>{const p=C1(r);s.m.scale(j(p,p,p)),s.at(-r.w/2,r.h/2,0,[0,0,0],()=>{const h=Kl(s,m,r,l,a);[Ql,Yl,Xl][l](h),h.finish()})});const c=new xr().setFromArray(s.p.slice(n));t.push({start:i,end:s.idx.length,bounds:c})}});e.inserts.uniforms&&(e.inserts.uniforms.legend={value:f});const u=s.mesh(o,e.inserts);return u.userData.slices=t,u}const At=j(0,.647,-3.602);function Mn(o){return-.184*o.x}function kn(o){return .084*o.z+.072*o.y}const ia=2500651,Io=8750465,uo=1381655,Ca=4736060;function Jl(o,e){const t=new e0(.128,95142);t.at(0,0,0,[-Math.PI/2,0,0],()=>{t.barrel(0,0,[[0,.023],[.048,.025],[.051,.034],[.056,.033],[.076,.028],[.087,.034],[.096,.035],[.103,.029],[.146,.025],[.181,.026],[.196,.031],[.223,.021]],ia,30,!0);for(const[s,f,u,m]of[[.043,.028,.009,Io],[.054,.034,.007,uo],[.068,.031,.006,Io],[.081,.036,.007,Ca]])t.barrel(0,0,[[s,f-.003],[s+.002,f],[s+u,f],[s+u+.001,f-.002]],m,32);for(let s=0;s<24;s++){let f=Z*s/24;t.tube(.033*Math.cos(f),.033*Math.sin(f),.055,.00141,.004,uo,5)}}),t.at(0,.0124,0,[0,0,-.048],()=>{t.fair([[-.038,.021,.186,.22],[-.03,.033,.183,.23],[-.014,.041,.177,.234],[.018,.042,.178,.233],[.027,.04,.18,.231],[.031,.037,.18,.227]],ia,.788,24),t.fair([[.026,.039,.18,.229],[.032,.039,.18,.23],[.0336,.037,.181,.228]],3487545,.65,24);for(const s of[-1,1])for(const f of[-1,1])t.tube(s*.031,.205+.017*f,.034,.0023,.002,Io,10),t.tube(s*.031,.205+.017*f,.035,.001,6e-4,ia,6);t.at(-.004,.223,.03,[-.377,.31,.194],()=>{t.barrel(0,0,[[0,.014],[.006,.015],[.008,.013],[.013,.009],[.014,.008]],Ca,24,!0),t.barrel(0,0,[[.011,.009],[.018,.007],[.023,.009],[.028,.01],[.03,.0098],[.03,.008],[.026,.0072]],uo,24),t.tube(0,0,.025,.0072,.002,1053203,22);for(let s=0;s<16;s++){const f=s*Z/16;t.tube(.0096*Math.cos(f),.0096*Math.sin(f),.027,63e-5,.004,3882305,5)}});for(const[s,f,u,m]of[[-.021,.195,1655103,.009],[.018,.199,14969903,.011],[-.002,.199,uo,.0063]]){t.tube(s,f,.034,m+.0026,.004,Io,12),t.barrel(s,f,[[.035,m+.001],[.039,m+9e-4],[.041,m]],1052948,20,!0),t.barrel(s,f,[[.039,m*.796],[.043,m*.811],[.045,m*.648],[.0455,m*.33]],u,20,!0);for(let l=-2;l<=2;l++)t.box(s,f+m*l*.213,.0455,m*1.05,68e-5,61e-5,u)}for(const s of[-1,1])t.at(.024*s,.219,.031,[-.38,.195*s,.17],()=>{t.tube(0,0,.003,.009,.009,9536356,8),t.tube(0,0,.009,.007,.005,uo,18),t.barrel(0,0,[[.01,.005],[.013,.006],[.018,.0046]],4472891,18,!0),t.box(0,0,.018,.006,.001,6e-4,uo)})});const a=t.mesh(o,e.trim);return a.position.copy(At),a}const Rs=7433576,Cs=4999487,Sn=3618616,e2=5723733;function t2(o,e,t){const a=new e0(.093,528),s=[[-.016,.143,.026,.038,.009],[-.004,.143,.028,.048,.014],[.008,.142,.027,.052,.021],[.017,.144,.027,.055,.028],[.033,.145,.022,.056,.036],[.045,.146,.023,.056,.037],[.055,.147,.027,.055,.036],[.067,.149,.036,.05,.036],[.079,.151,.04,.045,.033],[.094,.154,.05,.044,.035],[.111,.157,.062,.043,.038],[.124,.158,.07,.038,.036]],f=(l,r,i=0)=>{const[n,c,p,h,b]=s[l],d=r/40*Z,v=Math.cos(d),g=Math.sin(d),y=Math.min(1,Math.max(0,(l-5)*.17)),w=.008*(1-Math.abs(g))*(1+Math.abs(v))-.00298*Math.cos(15*v)*Math.max(0,1-l*.23),M=.00164*Math.sin(9*d+l*.68)*Math.cos(d*.5+l*.41)+43e-5*Math.cos(16*d+l);return j(n-(p-.021)*y*.07-(g*.013+v*.009)*y+w*(l<2?.37:l<5?1:.55),c+v*(h+i+M)-.004*(1-y),p+g*(b+i+M)*(1+.29*y)+.0015*Math.sin(12*v)*Math.max(0,1-l*.12))},u=(l,r,i)=>s.slice(l,r).map((n,c)=>Array.from({length:40},(p,h)=>f(l+c,h,i)));a.surface(u(0,12,0),Rs,!0,!0,-.05),a.coat(()=>a.surface(u(3,9,.00127),Sn,!1,!0,.05));for(const l of[3,8]){const r=Array.from({length:43},(i,n)=>f(l,n,.00164).toArray());a.hose(r,87e-5,e2,6,62);for(let i=0;i<37;i++){const n=(i+.5)*40/37;let c=f(l,n,.0021),p=f(l,n+.61,.0021);const h=l===3?.0016:-.0016;c.x+=h,p.x+=h,a.beam(c.toArray(),p.toArray(),44e-5,8880242,44e-5,5)}}for(let l=0;l<4;l++){const r=.101+l*.0235,i=[-.029,-.035,-.0375,-.034][l],n=r+.0011*l,c=[.0097,.0119,.01207,.0113][l],p=[[.034,r+.001,.037,.012,.011],[.012,r-.001,.041,c*1.07,c*1.06],[-.005,n,.039,c*.957,c*.943],[i*.62,n+71e-5,.033,c*.97,c*1.09],[i*.92,n+.003,.023,c*.928,c],[i,n+.003,.01,c*.961,c],[i,n+.002,-.006,c*.88,c*.914],[i*.81,n+.001,-.019,c*.861,c*.927],[i*.48,n+.001,-.03,c*.757,c*.828],[i*.34,n+.001,-.032,c*.44,c*.493],[i*.235,n+.001,-.032,.0017,.0016]],h=t(a,p,Rs,814+l*43,.00193,29,20),b=h[2].reduce((v,g,y,w)=>g.z+.46*g.y>w[v].z+.46*w[v].y?y:v,0),d=h.slice(0,24).map(v=>v[b].toArray());a.hose(d,464e-6,7958110,5,27)}const m=[[.089,.172,.049,.022,.018],[.077,.182,.051,.02,.02],[.064,.193,.047,.018,.019],[.054,.202,.05,.016,.018],[.048,.205,.055,.0158,.0162],[.04,.207,.06,.015,.0134],[.038,.206,.059,.013,.0131],[.034,.205,.057,.009,.0094],[.031,.204,.055,.004,.0044]];a.coat(()=>{const l=t(a,m,4275769,341,.00153,32,24),r=l[16].reduce((i,n,c,p)=>n.z>p[i].z?c:i,0);a.hose(l.map(i=>i[r].toArray()),76e-5,4406841,5,34);for(const i of[16,18]){const n=l[i];a.hose(Array.from({length:17},(c,p)=>n[(r+p+16)%24].toArray()),5e-4,4801081,6,21)}},.84),a.mesh(o,e.suit)}function o2(o,e,t,a){const s=new e0(.207,311),f=7629914;a(s,[[0,0,-.012,.027,.028],[0,0,.006,.034,.033],[0,0,.027,.039,.04],[0,0,.077,.049,.048],[0,0,.11,.064,.057],[0,0,.156,.065,.063],[0,0,.243,.072,.069],[0,0,.311,.08,.073],[0,.005,.392,.083,.077],[0,.002,.438,.064,.056]],4671547,416,.0118,86,38);const l=[[-.034,.025,.026],[-.027,.037,.042],[-.02,.042,.047],[-.012,.041,.045],[.008,.043,.046],[.016,.047,.047],[.024,.049,.047],[.031,.048,.044],[.046,.05,.047],[.052,.053,.051],[.057,.054,.052],[.062,.052,.05],[.074,.055,.055],[.082,.057,.055],[.084,.054,.053]].map(([d,v,g],y)=>Array.from({length:40},(w,M)=>{const A=Z*M/40,T=.00167*Math.sin(A*7+y*.368)+76e-5*Math.cos(9*A-1.1*y);return j((v+T)*Math.cos(A),(g+T)*Math.sin(A),d+.00139*Math.sin(4*A+y*.197)+.00237*Math.cos(2*A))}));s.surface(l,d=>d<3?9273452:d<7?f:d===9?Cs:5919560,!1,!0,.3);for(const d of[2,6,10,13]){const v=l[d].map(g=>g.clone().multiplyScalar(1.012).toArray());s.hose(v.concat(v.slice(0,2)),.00107,d===2?10262148:Cs,5,49)}s.coat(()=>s.surface(l.slice(3,6).map(d=>d.map(v=>j(v.x*1.044,v.y*1.044,v.z))),Sn,!1));const r=[[.024,.056,.103],[.026,.059,.166],[.031,.066,.237],[.031,.072,.309],[.024,.074,.337]],i=new Ct(r.map(d=>j(...d)));for(const d of[-1,1])s.hose(r.map(([v,g,y])=>[v+.007*d,g-.003*d,y]),.004,4933944),s.hose(r.map(([v,g,y])=>[v+.013*d,g-.005*d,y]),.00153,f);for(let d=0;d<48;d++){const v=i.getPointAt(d/48);s.box(v.x+.001*(d%2),v.y,v.z,.007,.0034,.0027,10525058,[0,0,-.38])}s.coat(()=>{s.box(.023,.058,.112,.015,.008,.023,Io,[.024,.02,-.347]),s.box(.022,.063,.139,.009,.004,.048,Ca,[-.042,0,-.38])});const n=s.mesh(o,t.suit),c=j(),p=j(),h=j(0,0,1);function b(){n.position.set(.111,.157,.063).applyQuaternion(e.quaternion).add(e.position),c.set(.326,.954,n.position.z),c.z+=Math.sqrt(Math.max(.01,.391**2-n.position.distanceToSquared(c))),p.subVectors(c,n.position),n.quaternion.setFromUnitVectors(h,p.normalize())}return b(),b}function a2(o,e){const r=[[-.181,.098,.121,.109,.013],[-.166,.129,.141,.139,.015],[-.145,.153,.165,.149,.01],[-.136,.161,.177,.156,.004],[-.131,.162,.178,.158,.004],[-.122,.164,.181,.163,.003],[-.096,.172,.186,.166,.001],[-.044,.183,.191,.173],[.016,.184,.194,.179],[.054,.181,.193,.177],[.082,.177,.188,.168],[.109,.169,.18,.16],[.134,.156,.163,.143],[.156,.14,.148,.129],[.174,.12,.129,.111],[.19,.098,.106,.091],[.202,.074,.082,.071],[.211,.049,.056,.046],[.216,.024,.026,.023],[.217,.008,.009,.008]].map(([d,v,g,y,w=0])=>Array.from({length:56},(M,A)=>{const T=Z*A/56;return j(v*Math.sin(T),d,w+Math.cos(T)*(Math.cos(T)>0?g:y))}));o.surface(r,(d,v)=>{if(d<5)return[2105115,4275767,1447447,7960169,1447447][d];if(v===0||v===55)return 9126693;const g=Math.min(v,55-v);return d<9&&g<11?9670787:g>=10&&g<=16&&d>=10&&d<15-(Math.abs(g-13)>2?1:0)?8750201:g===18&&d>12?13153940:12828333},!0,!0,.72);function i(d,v){const g=v*v,y=-.095+.032*g+.067*Math.exp(-24*g),w=.148-.039*g-.036*g*g,M=y+(w-y)*d,A=v*(1.445+.106*Math.sin(d*Math.PI)-.076*(1-d)),T=Math.sqrt(1-((M-.021)/.207)**2);return j(.215*Math.sin(A)*T,M,-.016-.224*Math.cos(A)*T)}const n=Array.from({length:20},(d,v)=>Array.from({length:45},(g,y)=>i(v/19,1-y/22)));e.surface(n,2169622,!1,!1);for(const d of[n[0],n.at(-1)])o.hose(d.map(v=>v.toArray()),d===n[0]?.0046:.0065,1447447,8,44);const c=n.at(-1),p=(d,v,g)=>c.map((y,w)=>{const M=Math.abs(w-22)/22;return j(y.x*d,y.y+v*(1+.23*M),y.z*d+g*(1-M))}),h=[p(1.006,.001,-.003),p(1.018,.006,-.006),p(1.033,.009,-.005),p(1.043,.013,-.006),p(1.04,.021,-.005),p(1.026,.038,.004),p(1.008,.051,.024),p(.961,.061,.047),p(.869,.069,.093),p(.684,.073,.129),p(.551,.071,.181)];o.surface(h,(d,v)=>d===0?1447447:d===1?12826531:d===2?4604728:v===12||v===31?11771511:d===6&&(v<8||v>35)?8812385:12828333,!1,!1,.968);for(let d=2;d<43;d+=4){const v=h[5][d],g=j(v.x,v.y*.48,v.z).normalize();o.beam(v.clone().addScaledVector(g,-.004).toArray(),v.clone().addScaledVector(g,.0024).toArray(),.007,4604728,.007,9),o.beam(v.toArray(),v.clone().addScaledVector(g,.0028).toArray(),.0046,12826531,.0046,7)}for(const d of[6,26,38]){const v=h[4][d],g=h[5][d],y=j(v.x,.071,v.z).normalize(),w=v.clone().lerp(g,.2).addScaledVector(y,72e-5),M=[.18,-d*.046+1,.02];o.box(...w.toArray(),.016,.006,.0013,d===6?6693138:7563600,M)}o.surface([c,c.map(d=>j(d.x*.99,d.y+.007,d.z+.002)),c.map(d=>j(d.x*.957,d.y+.009,d.z+.012)),c.map(d=>j(d.x*.77,d.y-.019,d.z*.66))],d=>d===0?4735544:d===1?3814960:1447447,!1,!1,.95);for(const d of[-1,1]){const v=(w,M,A)=>[w*d,M,A];o.hose(n.map(w=>w[d===1?0:44].toArray()),.0053,2828580,7,20),o.at(d*.207,.037,-.063,[.023,-.304*d,.076*d],()=>{o.fair([[-.072,.022,-.051,.043],[-.068,.028,-.062,.051],[-.061,.032,-.064,.056],[-.047,.035,-.066,.06],[-.026,.037,-.065,.064],[.014,.038,-.064,.067],[.047,.029,-.058,.053],[.075,.022,-.039,.023]],(w,M)=>w===0?7826009:w===1?1447447:w===6?4604728:M===5?11906971:14801605,.465,28,3);for(const w of[-.031,.027]){const M=w>0;o.barrel(0,w,[[-.0794,.0117],[-.0796,.0133],[-.0792,.0146],[-.078,.0152],[-.0777,.016],[-.0761,.0165],[-.0755,.0178],[-.0748,.0188],[-.0716,.0191],[-.068,.0181]],A=>[7566440,12826531,5393728,11836529,4604728,1447447,9013113,5461326,2828580][A],28,!1),o.barrel(0,w,[[-.0788,.004],[-.0786,.007],[-.0781,.0093],[-.0773,.0114],[-.076,.0127],[-.075,.0134]],A=>(M?[14871518,10333349,6452857,3160372,4671032]:[11511434,4670776,6381392,9406318,2697766])[Math.max(0,A)]??9209209,28,!0);for(let A=0;A<8;A++){const T=A*Z/8+.128,k=.0162;o.box(k*Math.cos(T),w+k*Math.sin(T),-.077,.0029,.0019,.0024,4604728,[0,0,T])}M||(o.tube(0,w,-.079,.0054,.0019,4604728,6),o.box(0,w,-.0803,.008,.0012,.001,1447447,[0,0,-d*.71]));for(const A of[-.018,.018]){const T=w*1.491;o.tube(A,T,-.072,.003,.003,4604728,12),o.tube(A,T,-.0736,.0022,.001,12826531,10),o.box(A,T,-.0744,.0036,8e-4,6e-4,2828580,[0,0,29*A])}}o.box(0,-.001,-.072,.027,.013,.002,2828580);for(let w=0;w<4;w++)o.box(0,.003-w*.0027,-.073,.024,94e-5,.0015,9603701,[-.254,0,0]);o.box(.024*d,0,-.071,.005,.035,.003,5064507),o.box(.024*d,.005,-.073,.003,.011,.002,11950633),o.box(.034*d,.011,-.012,.003,.031,.067,7498071);for(let w=0;w<8;w++)o.box(.036*d,.011,-.038+w*.0075,.001,.024,.003,2630943)});const y=[[.211,.028,-.069],[.215,.024,-.027],[.202,.022,.004],[.19,.018,.038],[.17,.009,.086],[.137,-.004,.139],[.079,-.021,.179],[0,-.026,.2]].map(([w,M,A],T)=>{const k=T<3?.023:.018;return[j(w*d,M-k,A),j(w*d,M+k,A)]});o.surface(d<0?y.slice().reverse():y,2236187,!1,!1);for(const w of[0,1])o.hose(y.map(M=>M[w].toArray()),.0025,2828580,5,17);o.hose([v(.154,-.102,.046),v(.136,-.109,.124),v(.091,-.104,.163),v(.067,-.083,.187),v(.044,-.053,.191)],.007,2368544,7,14),o.at(d*.185,0,0,[0,d*Math.PI/2,0],()=>{const w=(M,A,T,k,x)=>{o.barrel(-M*d,A,[[T-.004,k],[T,k],[T+.0016,k*.78]],x,10,!0),o.box(-M*d,A,T+.0016,k*1.26,k*.24,9e-4,2959907,[0,0,d*(M*9+A*3)])};o.barrel(.047*d,.026,[[.004,.031,.049],[.027,.033,.049],[.033,.032,.046],[.036,.027,.044]],2828580,18,!0),o.barrel(.047*d,.026,[[.034,.019],[.038,.018],[.04,.015]],1447447,18,!0),w(-.047,.026,.043,.011,4604728);for(const M of[-.006,.059])w(-.047,M,.038,.0046,6643794);for(const M of[.002,.014])o.box(-M*d,.018,.023,.007,.055,.011,5262659,[0,0,-d*.18]);for(let M=0;M<6;M++)o.box(-(.021+M*.004)*d,.017-M*6e-4,.016-M*.0013,.0018,.039,.002,4670008);o.at(.001*d,-.069,.003,[0,0,-.38*d],()=>{o.barrel(0,0,[[-.027,.097,.05],[.001,.093,.049],[.011,.085,.044],[.014,.073,.04]],9144443,24,!0),o.barrel(.006*d,0,[[.012,.072,.031],[.021,.07,.028],[.023,.068,.025]],6577485,18,!0),o.box(.012*d,0,.025,.119,.036,.01,12826531),o.box(.018*d,0,.031,.094,.023,.004,5393472),o.box(.034*d,0,.035,.08,.017,.008,12424272);for(let M=0;M<6;M++)o.tube((.052-M*.01)*d,.0145,.031,.0023,.0026,1447447,6);o.barrel(-.012*d,0,[[.028,.042,.022],[.037,.04,.021],[.042,.032,.017]],14077880,14,!0);for(let M=0;M<3;M++)o.box((.001-M*.009)*d,0,.0425,.004,.011,.0018,11092774,[0,0,.3]);for(const M of[-.06,.041])w(M,0,.035,.0064,9999239);w(.06,-.013,.014,.0043,12424272)})});for(const w of[-.009,.009]){const M=[v(.194,-.093+w,-.057),v(.183,-.101+w,-.103),v(.153,-.109+w,-.142),v(.102,-.117+w,-.185),v(.069,-.114+w,-.213)];o.hose(M,.012,1447447,8,11),o.hose(M.map(([A,T,k])=>[A+.009*d,T,k-.008]),.0019,6379852,5,11)}o.hose([v(.175,-.094,-.018),v(.181,-.126,-.052),v(.145,-.162,-.106),v(.091,-.176,-.113),v(.081,-.195,-.04)],.009,2828580,7,12),o.at(...v(.157,.126,.037),[0,d*1.39,-d*.545],()=>{o.barrel(0,0,[[-.014,.047,.024],[0,.045,.024],[.005,.041,.02]],5525316,16,!0),o.barrel(0,0,[[.003,.04,.02],[.01,.038,.018],[.012,.036,.014]],9933183,16,!0);for(const w of[-1,1])o.tube(.025*w,0,.012,.005,.003,5919815,9);for(let w=-2;w<=2;w++)o.box(.005*w,0,.013,.0016,.018,.002,12826531)})}const b=[[-.262,.024,-.139,-.081],[-.25,.054,-.157,-.057],[-.233,.074,-.168,-.025],[-.22,.083,-.169,-.014],[-.19,.093,-.172,-.037],[-.164,.104,-.164,-.064],[-.13,.108,-.15,-.067]];o.fair(b,2631461,.9,40,4),o.fair([[-.258,.025,-.131,-.088],[-.251,.041,-.139,-.057],[-.235,.062,-.136,-.021],[-.218,.077,-.134,-.009],[-.206,.081,-.147,-.017],[-.18,.09,-.158,-.061],[-.143,.089,-.159,-.083]],5197897,.91,36,4);for(const d of[-1,1])o.hose([[.002*d,-.016,-.229],[.044*d,-.044,-.229],[.069*d,-.068,-.225],[.079*d,-.09,-.212],[.091*d,-.105,-.192],[.088*d,-.136,-.183]],.0057,2828580,7,12),o.barrel(.053*d,-.117,[[-.263,.017],[-.26,.023],[-.248,.024],[-.23,.024]],1447447,14,!0),o.tube(.053*d,-.117,-.264,.01,.005,4604728,10),o.tube(.053*d,-.117,-.267,.003,.003,12424272,7);o.barrel(0,-.116,[[-.287,.029],[-.277,.04],[-.269,.041],[-.265,.05],[-.259,.052],[-.246,.053],[-.237,.049]],d=>d===2?4604728:1447447,20,!0),o.at(0,-.149,-.294,[Math.PI*.402,0,0],()=>{o.barrel(0,0,[[-.035,.029],[-.022,.035],[-.014,.037],[.008,.037],[.011,.04],[.015,.04],[.018,.033],[.028,.032]],d=>d===2?9999750:d===4?12826531:2828580,18,!0)})}function Gt(o,e,t,a,s=.007,f=58,u=32){const m=d0(a),l=[],r=[],i=[],n=e.map(d=>d.slice(0,3)),c=new Ct(n.map(d=>j(...d))),p=c.computeFrenetFrames(f,!1),h=c.getSpacedPoints(f),b=Array.from({length:12},(d,v)=>[m(.028,.994),m(0,Z),m(.013,.039),m(.37,1.43)]);for(let d=0;d<=f;d++){const v=d/f,g=c.getUtoTmapping(v)*(e.length-1),y=Math.min(e.length-2,Math.floor(g)),w=g-y,M=h[d],A=R=>n0.lerp(e[y][R],e[y+1][R],w),T=A(3),k=A(4),x=p.normals[d],z=p.binormals[d],S=[];for(let R=0;R<u;R++){const D=R*Z/u,E=Math.sin(D),P=Math.cos(D);let B=.23*Math.sin(D*7+2*v)+.28*Math.cos(D*4-4*v)+.142*Math.sin(104*v+8*E+a);for(const[I,O,C,F]of b){const q=(v-I+.047*Math.sin(D+O))/C;B+=F*(.44+.59*Math.cos(2*D+O))*(Math.exp(-q*q)-.82*Math.exp(-((q-1.09)**2)))}const L=s*B*Math.min(1,v*13,(1-v)*12);S.push(M.clone().addScaledVector(x,(T+L)*P).addScaledVector(z,(k+L)*E))}d%2===0&&(l.push(S[Math.floor(u*.53)].toArray()),r.push(S[Math.floor(u*.04)].toArray())),i.push(S)}if(o.surface(i,t,!0,!0,-.24),s>.004&&u>34)for(const d of[l,r])o.hose(d,.00196,4867385,6,39);return i}function s2(o,e,t,a){const s=new e0,f=ot(384,512,(u,m,l)=>{u.fillStyle="#d6d1bb",u.fillRect(0,0,m,l),u.fillStyle="#29312f",u.font="bold 22px Menlo, monospace",u.fillText("MERIDIAN   /   FLT 017",26,53),u.fillRect(21,66,341,3),u.font="bold 17px Menlo, monospace",u.fillText("DESCENT          TEST CARD 3",28,97),u.font="16px Menlo, monospace";const r=["TRANSFER      108 KM","ENTRY          38 KM","MAX HEAT       24 KM","SUBSONIC      INHIBIT","RANGE PASS    3100 M","FJORD          110 M","GO AROUND     MANUAL"];for(let i=0;i<r.length;i++){const n=128+i*36;u.fillRect(28,n+13,320,1),u.fillText(r[i],29,n),u.strokeStyle="#515249",u.strokeRect(308,n-13,16,16),(i===0||i===1)&&(u.strokeStyle="#194057",u.lineWidth=3,u.beginPath(),u.moveTo(307,n-9),u.lineTo(315,n+2),u.lineTo(337,n-18),u.stroke()),u.lineWidth=1}u.font="italic 21px Georgia, serif",u.fillStyle="#25415c",u.fillText("Check return pressure",36,402),u.fillText("before the bank",39,431),u.fillStyle="#262522";for(let i=0;i<35;i++)u.fillRect(32+i*3.17,464,1+i%2,21);u.font="13px Menlo, monospace",u.fillText("REV 02  •  17 041",204,483)});be(e,o,s)(-.213,.877,-3.431,[-1.44,-.124,-.091],()=>{e.box(0,0,-.009,.183,.252,.016,2565923),o.box(0,0,0,.169,.237,.006,9145992),o.box(-.002,0,.004,.151,.211,.003,12433318,[0,0,.034]),s.face([j(-.073,-.105,.006),j(.073,-.105,.006),j(.073,.105,.006),j(-.073,.105,.006)],16777215,[[0,0],[1,0],[1,1],[0,1]]),o.box(0,.105,.011,.084,.021,.011,3355181),o.box(0,.101,.017,.081,.007,.003,10066059),o.tube(.083,-.018,.014,.006,.181,3421749,10,[Math.PI/2,0,0]);for(const u of[.051,-.086])o.box(.083,u,.015,.018,.012,.019,7960949);for(const u of[-.031,.031])o.tube(u,.109,.018,.0035,.004,11775900,9)}),s.mesh(t,a.label(f,!0),!1)}function n2(o,e,t,a,s){const f=new e0(.293,9134),u=8484705,m=6643017,l=3749934,r=3157801;for(const i of[-1,1]){a.box(.235*i,.572,-3.924,.18,.077,.201,4540232,[-.29,0,0]);for(let v=0;v<6;v++)a.box(.235*i,.611+v*.0081,-3.857-.024*v,.165,.012,.013,1513752);t.box(.23*i,.568,-3.827,.154,.044,.248,r),Gt(f,[[.229*i,.59,-3.854,.058,.037],[.221*i,.62,-3.739,.079,.054],[.226*i,.68,-3.641,.09,.066],[.224*i,.731,-3.568,.101,.089],[.211*i,.739,-3.486,.105,.105],[.193*i,.732,-3.292,.123,.106],[.157*i,.704,-3.097,.139,.123],[.143*i,.696,-2.905,.141,.119]],u,1279+i*11,.009,83,42);for(const v of[-3.49,-3.333]){const g=i*(v<-3.4?.208:.197);f.barrel(g,.732,[[v-.023,.111,.112],[v-.019,.118,.117],[v+.019,.119,.117],[v+.023,.113,.114]],m,30),a.box(g+.099*i,.806,v,.033,.013,.049,9012342,[0,0,-i*.641]),a.box(g+.099*i,.812,v,.026,.009,.039,r,[0,0,-i*.641])}const n=[[i*.044,.774,-3.139],[i*.123,.844,-3.185],[i*.207,.858,-3.217],[i*.279,.831,-3.251],[i*.342,.77,-3.279],[i*.388,.638,-3.301]],c=new Ct(n.map(v=>j(...v))),p=[-.03,.03].map(v=>c.getSpacedPoints(24).map(g=>g.add(j(0,.003,v))));f.surface(i>0?p.slice().reverse():p,3816244,!1,!1,.49);for(const v of p)f.hose(v.map(g=>g.toArray()),.0023,6973266,6,27);a.at(i*.205,.866,-3.214,[0,i*.38,0],()=>{for(const v of[-1,1])a.box(.034*v,0,0,.008,.013,.079,10264214),a.box(0,.001,.035*v,.065,.013,.009,8619135);a.box(0,-.004,0,.011,.012,.066,12829615)});const h=[[-.073,-.162],[-.097,-.093],[-.102,.013],[-.079,.096]];for(let v=0;v<3;v++)f.hose(h.map(([g,y],w)=>[i*(.211-g+.002*v),.719+.01*v+(w-1)*.006,-3.461+y]),v===1?.00391:.00192,v===1?9799792:5852992,6,12);const b=new Ct([j(.488*i,.637,-3.75),j(.431*i,.747,-3.587),j(.39*i,.767,-3.38),j(.375*i,.704,-3.231),j(.331*i,.787,-3.067),j(.304*i,.971,-2.939)]);t.hose(b.points.map(v=>v.toArray()),.017,l,9,42);const d=j(0,0,1);for(let v=0;v<65;v++){const g=(v+.41)/65,y=b.getPointAt(g),w=new M0().setFromUnitVectors(d,b.getTangentAt(g));a.tube(...y.toArray(),v%25?.0198:.021,v%25?.007:.017,v%25?3487023:8420975,10,w)}}return s2(a,t,o,s),t2(e,s,Gt),f.mesh(o,s.suit),o2(o,e,s,Gt)}function r2(o,e){const t=new e0(.21,940),a=new e0(.19,23),s=new e0(.41,768),f=new e0(.3,38),u=new D0,m=new D0,l=1908768,r=3750970,i=9536099,n=13748917,c=6579279,p=11577495,h=11570260;o.add(u),u.add(m),m.position.set(0,1.462,-3.025);function b(x,z,S,R=28){const D=z.map(([E,P,_,B,L=0])=>Array.from({length:R},(I,O)=>{const C=O*Z/R;return j(P*Math.sin(C),E,L+Math.cos(C)*(Math.cos(C)>0?_:B))}));x.surface(D,S,!0,!0,.34)}b(t,[[.72,.199,.132,.12,-2.925],[.91,.23,.17,.167,-2.952],[1.093,.257,.191,.191,-2.94],[1.156,.26,.162,.17,-2.94],[1.207,.244,.144,.15,-2.945],[1.238,.195,.144,.122,-2.954],[1.275,.121,.12,.109,-2.965],[1.362,.116,.113,.109,-2.983]],n),b(t,[[1.151,.218,.182,.194,-2.959],[1.176,.244,.193,.201,-2.96],[1.205,.231,.196,.201,-2.969],[1.233,.221,.185,.196,-2.978],[1.256,.187,.172,.18,-2.983],[1.268,.174,.155,.159,-2.986]],(x,z)=>x===0||x===4?8420460:z===10&&x>1?10962727:n,44),b(a,[[1.234,.195,.168,.177,-2.978],[1.247,.201,.184,.184,-2.978],[1.252,.202,.185,.188,-2.978],[1.257,.202,.185,.188,-2.978],[1.263,.193,.175,.18,-2.978],[1.269,.196,.177,.18,-2.978],[1.278,.181,.167,.172,-2.978],[1.282,.172,.156,.15,-2.978]],x=>[r,p,11697220,6579812,l,9142893,r][x],48),b(a,[[1.252,.134,.127,.13,-2.964],[1.264,.148,.143,.149,-2.967],[1.294,.139,.133,.135,-2.978],[1.31,.127,.128,.131,-2.985],[1.374,.12,.117,.116,-2.99]],3487026);for(const x of[-1,1]){const z=(B,L,I)=>[B*x,L,I],S=x===1?[.392,.972,-3.015]:[-.356,.903,-2.995];Gt(t,[[...z(.169,1.176,-2.953),.088,.09],[...z(.216,1.17,-2.957),.109,.116],[...z(.252,1.149,-2.965),.126,.135],[...z(.298,1.104,-2.968),.125,.129],[...z(.324,1.054,-2.978),.118,.117],[...S,.094,.096],[S[0],S[1]-.04,S[2]-.03,.072,.073]],B=>B<31?n:B===31?9143927:B<37?x===1?10303523:6317156:B===37?9733232:12366751,942+83*x,.01,55,37);const R=[z(.144,.835,-3.138),z(.154,1.067,-3.146),z(.169,1.14,-3.158),z(.186,1.213,-3.137),z(.209,1.264,-3.058),z(.222,1.28,-2.967),z(.225,1.256,-2.875),z(.209,1.198,-2.71)],D=new Ct(R.map(B=>j(...B))),E=D.getSpacedPoints(39),P=(B,L,I)=>{const O=D.getTangentAt(B/39);return E[B].clone().add(j(L,O.z*I,-O.y*I))},_=E.map((B,L)=>[[-.037,0],[-.037,-.006],[.037,-.006],[.037,.002],[.034,.005],[.024,.005],[.022,.007],[-.022,.007],[-.024,.005],[-.034,.005]].map(([I,O])=>P(L,I,O)));t.surface(_,(B,L)=>L===3||L===9?11773063:B===20||B===21?5590590:i,!0,!0,.974);for(const B of[-1,1]){a.hose(E.map((L,I)=>P(I,.031*B,.005).toArray()),.0012,13419684,5,34);for(let L=13;L<26;L++)a.beam(P(L,.027*B,.006).toArray(),P(L,.027*B,.006).lerp(P(L+1,.027*B,.006),.52).toArray(),.0014,4472107)}Gt(t,[z(.195,.967,-3.091).concat([.084,.039]),z(.193,1.11,-3.106).concat([.087,.049]),z(.213,1.197,-3.068).concat([.077,.062]),z(.234,1.219,-2.977).concat([.066,.067])],4671803,29+x,.006,24,16),a.at(x*.174,1.161,-3.164,[-.29,0,-.168*x],()=>{for(const B of[-.044,.044])a.box(B,0,0,.009,.089,.021,p);for(const B of[-.043,.043])a.box(0,B,0,.089,.009,.019,p);a.tube(0,0,-.009,.011,.09,h,12,[0,Math.PI/2,0]),a.box(0,.016,-.018,.076,.026,.011,3683892)}),a.hose([z(.123,1.23,-2.973),z(.12,1.182,-3.101),z(.096,1.07,-3.153),z(.075,.92,-3.132)],.016,r,9,15)}Gt(t,[[-.351,.906,-3.004,.091,.099],[-.375,.924,-3.166,.09,.092],[-.411,.943,-3.308,.079,.076],[-.424,.962,-3.42,.056,.063]],c,915,.008,30,19),Gt(t,[[-.424,.963,-3.393,.062,.062],[-.427,.967,-3.486,.067,.068],[-.424,.917,-3.539,.049,.043]],l,111,.004,15,16),a.at(-.076,.987,-3.158,[-.276,0,.117],()=>{a.fair([[-.055,.042,-.057,.051],[-.046,.058,-.071,.059],[-.016,.062,-.078,.062],[.041,.071,-.079,.069]],3751739,.53,16),a.barrel(0,0,[[-.068,.031],[-.061,.038],[-.055,.039],[-.052,.046],[-.047,.046],[-.042,.043]],x=>x===1?h:x===3?p:l,20,!0);for(const x of[-1,1])for(const z of[-1,1])a.tube(.038*x,.042*z,-.057,.004,.01,p,9);a.box(.016,-.061,-.054,.05,.009,.009,13326383)}),a.at(.074,1.027,-3.119,[-.103,-.105,.074],()=>{t.fair([[-.04,.052,-.083,.051],[-.035,.065,-.087,.057],[.012,.069,-.093,.059]],12367523,.31,20,2);for(const x of[-.054,.054])a.box(x,-.011,-.042,.004,.127,.003,8681574);a.box(0,.031,-.043,.107,.021,.007,6512210);for(let x=0;x<23;x++)a.box(-.047+x*.0042,.031,-.046,.0025,.008,.002,p);a.box(.024,.018,-.053,.014,.035,.006,8746583,[.19,0,-.217]),a.box(-.01,-.018,-.043,.067,.028,.003,2705502);for(let x=0;x<4;x++)a.box(-.033+x*.009,-.018,-.045,.004,.018,.001,n,[0,0,.34]);a.box(.013,-.018,-.045,.009,.018,.001,12338726)}),t.mesh(u,e.suit),a.mesh(u,e.trim),a2(s,f);const d=new Ct([[0,-.124,-.268],[.002,-.149,-.298],[-.014,-.226,-.312],[-.053,-.308,-.312],[-.089,-.376,-.293],[-.092,-.441,-.253],[-.076,-.456,-.186]].map(x=>j(...x))),v=d.computeFrenetFrames(144,!1),g=d.getSpacedPoints(144),y=g.map((x,z)=>Array.from({length:18},(S,R)=>{const D=R*Z/18,E=[.025,.028,.028,.025][z%4];return x.clone().addScaledVector(v.normals[z],Math.cos(D)*E).addScaledVector(v.binormals[z],Math.sin(D)*E)})),w=s.p.length/3;s.surface(y,x=>x<14?r:x%4===1?5855574:3092783,!1,!0);const M=x=>g.filter((z,S)=>S%6===0).map((z,S)=>z.clone().addScaledVector(v.normals[S*6],x*.028).addScaledVector(v.binormals[S*6],-.006).toArray());s.hose(M(1),.0043,2302237,8,38);for(const x of[33,75,116]){const z=d.getTangentAt(x/144);s.tube(...g[x].toArray(),.0305,.012,x===75?8552564:2434853,18,new M0().setFromUnitVectors(j(0,0,1),z))}const A=s.mesh(m,e.helmet),T=i2(A.geometry,w);return f.mesh(m,e.visor),{helmet:m,animate:k};function k(x,z,S){if(u.visible=S<.888,!u.visible)return;m.position.y=1.462+.0035*Math.sin(z*1.573)-.011*x.vector.y;const R=Math.sin(z*.524+.55+.39*Math.sin(z*.183)),D=R*n0.smoothstep(Math.abs(R),.54,.963);m.rotation.set(-.057+.065*Math.cos(z*.685)+.117*x.spin.x,.231*D+.031*Math.sin(z*.75)+.28*x.spin.y,-.031*Math.cos(z*.437)+.047*x.spin.z,"YXZ"),T(m)}}function i2(o,e){const{position:t,normal:a}=o.attributes,s=new M0,f=j(),u=j(),m=t.array.slice(e*3),l=a.array.slice(e*3),r=new Float32Array(m.length/3);for(let i=0;i<r.length;i++)r[i]=n0.smoothstep(-m[i*3+1],.215,.413);for(const i of[t,a])i.setUsage(Re);return i=>{s.copy(i.quaternion).invert();const n=1.462-i.position.y;for(let c=0,p=0;c<r.length;c++,p+=3){const h=r[c];if(h){f.fromArray(m,p),f.y+=n,f.applyQuaternion(s),u.fromArray(l,p).applyQuaternion(s);for(let b=0;b<3;b++)t.array[3*e+p+b]=m[p+b]*(1-h)+f.getComponent(b)*h,a.array[3*e+p+b]=l[p+b]*(1-h)+u.getComponent(b)*h}}for(const c of[t,a])c.clearUpdateRanges(),c.addUpdateRange(3*e,m.length),c.needsUpdate=!0}}function l2(){const o=new e0,e=ot(2048,1024,()=>{}),t=e.image.getContext("2d");t.textAlign="center",t.textBaseline="middle";const a=d0(38012),s=new Map,f=(i,n,c,p,h,b,d,v,g,y)=>{const w=b/2048,M=1-(d+g)/1024,A=w+v/2048,T=M+g/1024;o.face([j(i-p/2,n-h/2,c),j(i+p/2,n-h/2,c),j(i+p/2,n+h/2,c),j(i-p/2,n+h/2,c)],new de(y,y,y),[[w,M],[A,M],[A,T],[w,T]])};function u(i,n,c,p,h,b,d="#f4f2dd",v=.41){const g=i+d;if(!s.has(g)){const M=s.size;if(M>=80)throw new Error("Instrument atlas is full");const A=M%10*204,T=Math.floor(M/10)*64;s.set(g,[A,T]),t.save(),t.translate(A+102,T+34),t.font="600 52px Helvetica Neue, Arial",t.fillStyle=d,t.scale(191/t.measureText(i).width,1),t.fillText(i,0,0),t.restore()}const[y,w]=s.get(g);f(n,c,p,h,b,y,w,204,64,v)}const m=["CABIN","FLOW","MAIN","ELECT"];for(const[i,n]of m.entries()){t.save(),t.translate(256+i*512,768);const c=t.createRadialGradient(-75,-146,18,0,0,239);c.addColorStop(0,"#35414a"),c.addColorStop(1,"#101416"),t.fillStyle=c,t.beginPath(),t.arc(0,0,252,0,Z),t.fill();const p=(h,b,d,v,g)=>{t.save(),t.rotate(h),t.fillStyle=v,t.fillRect(-g*.5,-d,g,d-b),t.restore()};for(let h=0;h<51;h++){const b=(h/50-.5)*4.93;p(b,h%5?199:180,220,h>=45?"#f1a952":"#d6e0d3",h%5?3.5:7),h%5===0&&(t.fillStyle="#e2e5d9",t.font="bold 33px Arial",t.fillText(String(h/5),Math.sin(b)*155,-Math.cos(b)*155))}t.font="bold 32px Helvetica",t.fillText(n,0,74),t.font="25px Menlo",t.fillText(["kPa","L/M","BAR","V DC"][i],0,114),t.fillStyle="#202522",t.fillRect(-87,145,174,41),t.font="bold 29px Menlo",t.fillStyle="#fed193",t.fillText(["101.3","006.2","8.92","28.53"][i],0,167),p([.68,-.51,1.24,-.16][i],-34,189,"#fff3c7",10),t.beginPath(),t.arc(0,0,24,0,Z),t.fillStyle="#787b76",t.fill(),t.beginPath(),t.arc(0,0,17,0,Z),t.fillStyle="#1b1e22",t.fill(),t.restore()}for(let i=0;i<1570;i++)t.clearRect(a(0,2048),a(512,1024),a(.51,3.88),a(.13,2.65));function l(i,n,c,p,h){f(i,n,c,p,p,h*512,512,512,512,.59)}function r(i){o.mesh(i,new Va({map:e,vertexColors:!0,alphaTest:.28,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),!1)}return{mark:u,dial:l,finish:r,cards:o}}function c2(o,e){return new k0({uniforms:{...e.reading?.uniforms,panel:{value:o},inside:{value:null},seat:{value:new W0},environment:e.probe,noise:e.noise},vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    varying vec2 st;
    varying vec3 sight,axis;
    varying vec3 mount;
    void main(){
      st=uv;
      vec4 p=modelMatrix*vec4(position,1.);
      sight=cameraPosition-p.xyz;
      axis=mat3(modelMatrix)*normal;
      mount=position;
      gl_Position=projectionMatrix*viewMatrix*p;
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    uniform sampler2D panel,noise;
    uniform float reading;
    uniform vec3 bulb;
    uniform samplerCube environment,inside;
    uniform vec3 seat;
    uniform mat4 modelMatrix;
    varying vec2 st;
    varying vec3 sight,axis,mount;
    void main(){
      #include <logdepthbuf_fragment>
      vec3 n=normalize(axis);
      vec3 eye=normalize(sight);
      if(st.x>1.5){
        // A spherical rear-view mirror with a 310 mm radius. Derive its
        // changing normal from the physical point on the port/starboard lens.
        vec3 center=vec3(sign(mount.x)*.575,1.598,-3.834);
        mat3 frame=mat3(modelMatrix);
        vec3 radial=frame*(mount-center);
        vec3 normal=normalize(.31*n+radial);
        vec3 ray=reflect(-eye,normal);
        vec3 local=ray*frame;
        vec3 box=vec3(.852,.79,1.17);
        vec3 bounds=(sign(local)*box+vec3(0.,1.213,-3.531)-mount)/(local+vec3(.000001));
        float hit=max(.0,min(min(bounds.x,bounds.y),bounds.z));
        vec4 bay=textureLod(inside,mount+hit*local-seat,.17);
        vec3 sky=textureLod(environment,ray,.41).rgb;
        vec2 uv=vec2(st.x-2.,st.y);
        vec2 border=min(uv,1.-uv)*vec2(2.26,1.);
        float edge=min(border.x,border.y);
        float oxidized=texture2D(noise,mount.xy*14.).g;
        float loss=smoothstep(.0,.065,edge+.02*oxidized);
        vec3 layer=mix(sky,bay.rgb,bay.a)*vec3(.66,.709,.734);
        gl_FragColor=vec4(layer*(.76+.24*loss)+vec3(.004,.005,.007)*oxidized,1.);
        return;
      }
      bool small=st.x>1.;
      vec2 panelUV=small?st-vec2(.25,0.):st;
      float mu=clamp(dot(eye,n),0.,1.);
      vec2 uv=vec2(fract(st.x*4.),st.y);
      if(small)uv.y=fract((uv.y*384.+3.)/48.);
      vec2 edge=min(uv,1.-uv);
      float gasket=smoothstep(0.,.042,min(edge.x,edge.y));
      vec3 img=texture2D(panel,panelUV).rgb*vec3(.566,.658,.532)*(.51+.49*mu)*(.59+.41*gasket);
      vec3 reflected=reflect(-eye,n);
      vec3 local=reflected*mat3(modelMatrix);
      vec2 offset=mount.xy+local.xy*1.54;
      float aperture=smoothstep(.91,1.18,offset.y+.77*abs(offset.x));
      float rail=1.-.88*exp(-53.*abs(abs(offset.x)-.58));
      vec4 dust=texture2D(noise,12.*mount.xy);
      vec3 sky=textureLod(environment,reflected,2.6+dust.b).rgb;
      // Parallax-correct the live seat capture at each screen. The
      // reflection slides across the image when the pilot turns or
      // leans into a bank, including shadows from the console sides.
      vec3 center=vec3(0.,1.213,-3.531);
      vec3 shell=vec3(.831,.803,1.19);
      vec3 bounds=(sign(local)*shell+center-mount)/(local+vec3(.000001));
      float hit=max(.0,min(min(bounds.x,bounds.y),bounds.z));
      vec3 direction=mount+local*hit-seat;
      vec3 cabin=textureLod(inside,direction,1.24+dust.g).rgb;
      float opening=aperture*rail;
      vec3 glint=mix(min(cabin,vec3(1.73)),min(sky,vec3(2.)),opening);
      // Anti-reflection coating at normal incidence. A pilot looking
      // across the glass still sees the daylight and cable reflections.
      glint+=vec3(.004,.007,.01)*(.12+.88*uv.y);
      float fresnel=.013+.96*pow(1.-mu,5.);
      // Weak secondary reflection inside a laminated display.
      vec3 echo=texture2D(panel,panelUV+vec2(.00036,.00234)).rgb;
      float smear=texture2D(noise,mount.xy*2.81).r;
      float edgeLight=pow(1.-abs(uv.x-.47),5.)*.44+uv.y*.71;
      img=img*(small?.814:.932)+echo*(small?.068:.027);
      float coat=fresnel+.012*(dust.g-.5)+smear*.007;
      img+=glint*coat*vec3(.883,1.068,1.143);
      if(reading>0.){
        // The small area source is fixed in the cabin, so the reflected
        // highlight walks across the glass when the pilot leans in.
        vec3 separation=bulb-mount;
        float inv2=1./(.012+dot(separation,separation));
        vec3 beam=normalize(separation);
        float angle=length(beam-local);
        float glare=exp(-angle*angle*690.)*3.2+exp(-angle*angle*24.)*.169;
        float av=dot(n,mat3(modelMatrix)*beam);
        img+=reading*vec3(1.,.861,.733)*max(av,0.)*inv2*(glare*coat+(.001+.006*dust.b*smear));
      }
      // The inner aluminium bevel returns a thin line through the
      // cover glass. Use the viewing direction to separate its ghost.
      float margin=min(edge.x,edge.y);
      float slope=distance(eye,n);
      float rim=exp(-abs(margin-.009-.0113*slope)*171.);
      img+=rim*(.009+.026*dust.g)*vec3(.79,.906,1.); 
      // Reflected blue from the anti-reflection coating broadens towards the lower bevel.
      float pane=1.-smoothstep(.0,.326,uv.y+.107*(uv.x-.5));
      img+=vec3(.0027,.0123,.0221)*pane*gasket*(.47+.74*smear+.3*dust.y);
      img+=vec3(.017,.023,.022)*exp(-abs(uv.y-.014)*191.)*gasket;
      img+=vec3(.00049,.00066,.00085)*gasket*edgeLight*(.57+smear);
      gl_FragColor=vec4(img,1.);
    }`})}function f2(o,e,t,a){const s=new e0,f=[[-.151,0],[.151,0],[.187,.041],[.201,.35],[.191,.389],[.153,.427],[-.153,.427],[-.191,.389],[-.201,.35],[-.187,.041]];s.face(f.map(([l,r])=>j(l,1.178+r,-4.18-.257*r)),16777215,f.map(([l,r])=>[.5+l/.407,r/.427]));const u=new k0({transparent:!0,depthWrite:!1,side:Et,uniforms:{flightData:{value:e},environment:t,noise:a},vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    varying vec2 st;
    varying vec3 ray;
    void main(){
      st=uv;
      // Interpolate incident rays in aircraft coordinates. The combiner
      // acts as a window onto a virtual image at optical infinity.
      ray=position-(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <logdepthbuf_pars_fragment>
    uniform mat4 modelMatrix;
    uniform sampler2D flightData,noise;
    uniform samplerCube environment;
    varying vec2 st;
    varying vec3 ray;
    void main(){
      #include <logdepthbuf_fragment>
      vec3 d=normalize(ray);
      vec2 q=vec2(abs(st.x-.5)*.407,st.y*.427);
      // Polished chamfers, a grey laminate and a green dielectric edge.
      float edge=min(.427-q.y,.187+.045*(q.y-.041)-q.x);
      edge=min(edge,(.58-q.y-q.x)*.707);
      float perimeter=1.-smoothstep(.001,.008,edge);
      float seam=1.-smoothstep(.00045,.0025,abs(edge-.006));
      float im=pow(max(.0,1.-st.y),2.);
      vec3 reflection=reflect(d,normalize(vec3(0.,.257,1.)));
      vec3 incoming=textureLod(environment,mat3(modelMatrix)*reflection,2.9).rgb;
      vec3 stain=texture2D(noise,st*vec2(1.8,1.7)).rgb;
      float glint=smoothstep(.33,.57,reflection.y);
      vec3 tint=vec3(.019,.084,.049)+im*vec3(.29,.18,.004);
      tint+=mix(vec3(.043,.038,.029),min(incoming,vec3(1.2)),glint)*(.21+.063*stain.g);
      tint=mix(tint,vec3(.034,.079,.057),perimeter)+seam*vec3(.12,.19,.124);
      float alpha=.275+.041*stain.b+.27*im+.42*perimeter;
      vec2 p=vec2(.5,1.-105./384.)+d.xy/max(.1,-d.z)*vec2(2.77,2.92);
      vec2 uv=vec2(.75+.25*p.x,p.y);
      float mark=texture2D(flightData,uv).a+.19*texture2D(flightData,uv+vec2(.0012,.005)).a;
      mark*=step(.408,p.y)*step(p.y,.999)*step(.006,p.x)*step(p.x,.994);
      mark*=smoothstep(.008,.027,edge)*smoothstep(.25,.68,-d.z);
      // Add emitted light. It cannot darken a sunlit cloud behind a symbol.
      gl_FragColor=vec4(tint+vec3(.186,1.237,.405)*mark/alpha,alpha);
    }`}),m=s.mesh(o,u,!1);m.renderOrder=8}const K0=1316891,b0=4343369,f0=658448,Ce=7829877,qo=12433571,Nt=10766101,Ds=s0(4057522,2.2),la=s0(16746019,1.7),d2=s0(11919341,1.5),Q0="#9ed6b0",V0="#dbf3dc",pe="#ffbd74",jo="#92eda0",Me="#739c85",S0=j(),It=new M0;function u2(){const o=ot(2048,384,()=>{});o.anisotropy=1,o.minFilter=N1,o.generateMipmaps=!0;const e=o.image.getContext("2d"),t=(l,r,i,n=24,c=Q0,p="left")=>{e.fillStyle=c,e.font="bold "+n+"px Menlo, monospace",e.textAlign=p,e.fillText(l,r,i)},a=(l,r,i,n,c=Me,p=2)=>{e.strokeStyle=c,e.lineWidth=p,e.beginPath(),e.moveTo(l,r),e.lineTo(i,n),e.stroke()},s=(l,r,i,n,c,p,h=2)=>{e.beginPath(),e.strokeStyle=p,e.lineWidth=h,e.arc(l,r,i,n,c),e.stroke()},f=(l,r,i,n,c)=>{e.fillStyle=c,e.fillRect(l,r,i,n)},u=Go();function m(l,r,i){It.copy(l.orientation).invert();const n=l.velocity.length(),c=l.throttle,p=S0.copy(l.up).negate().applyQuaternion(It),h=Math.atan2(p.x,-p.y),b=Math.asin(P0(p.z,-1,1));e.fillStyle="#020609",e.fillRect(0,0,1536,384);const d=l.boost>.16,{right:v,ahead:g}=$o(l.position,u);S0.set(0,0,-1).applyQuaternion(l.orientation);const y=(360+Math.atan2(S0.dot(v),S0.dot(g))*360/Z)%360,w=Math.round(y)%360,M=(L,I,O,C=23,F=Q0)=>t(L,I,O,C,F,"center"),A=(L,I,O,C,F,q=2)=>{e.lineWidth=q,e.strokeStyle=F,e.strokeRect(L,I,O,C)};for(const[L,I]of["ENG","FUEL","ELEC","HYD","ECS"].entries())M(I,76+L*90,30,20,L?Me:V0),L||A(42,8,68,28,Q0);const T=["N1 %","EGT K","FLOW","THR %"];for(let L=0;L<4;L++)M(T[L],256,145+54*L,21,Q0);for(let L=0;L<2;L++){const I=129+254*L,O=P0(.33+c*.48+.006*Math.sin(r*3+L*13),0,1),C=472+c*141+L*4,F=[(O*100).toFixed(1),C.toFixed(0),(c*7.31+.42+.03*L).toFixed(2),Math.round(100*P0(c,0,1))],q=-3.31,V=.169;s(I,142,76,q,V,Q0,2.2);for(let $=0;$<=20;$++){const Q=q+$*(V-q)/20,Y=Math.cos(Q),U=Math.sin(Q),W=$%5?80:88;a(I+70*Y,142+70*U,I+W*Y,142+W*U,$>=19?pe:V0,$%5?2:3)}const N=q+O*(V-q);a(I+43*Math.cos(N),142+43*Math.sin(N),I+86*Math.cos(N),142+86*Math.sin(N),V0,5),M(L?"R":"L",I+(L?103:-103),103,22);for(let $=0;$<4;$++){const Q=145+$*54;if(M(F[$],I,Q,$?29:35,$===3&&d?pe:V0),$>0){const Y=[0,C/760,(c*7.31+.42)/12,c/1.37][$],U=I+(L?65:-65);a(U,Q-31,U,Q+4,Me,3);const W=Q+3-33*Y;a(U-9,W,U+9,W,Q0,4)}}}a(23,329,489,329,Me,1.6),M(d?"AUG":"MIL",72,361,22,d?pe:jo),M("L   SYNC   R",256,361,22),M("TEST",437,361,20,Me),e.save(),e.translate(512,0),e.save(),e.beginPath(),e.arc(256,181,145,0,Z),e.clip(),e.translate(256,181),e.rotate(h),f(-320,-372,640,744,"#27526c");const k=b*177.62;f(-312,k,624,440,"#624636"),a(-248,k,248,k,V0,3);for(let L=-8;L<=8;L++){const I=L%2?25:47;if(L!==0){for(const O of[-1,1])a(O*14,k+L*31,O*(I+14),k+L*31,Q0,2);L%2===0&&t(Math.abs(L)*10,74,k+L*31+5,19,V0)}}e.restore(),s(256,181,145,0,Z,Me,2.3);for(let L=0;L<21;L++){const I=-2.52+L*.094;a(256+146*Math.cos(I),184+146*Math.sin(I),256+(L%5?155:164)*Math.cos(I),184+(L%5?155:164)*Math.sin(I),V0,3)}a(182,181,227,181,pe,6),a(285,181,330,181,pe,6),a(227,181,256,196,pe,5),a(285,181,256,196,pe,5),f(3,126,115,85,"#0b181e"),t(Math.round(n).toString().padStart(3,"0"),60,173,n>999?39:48,V0,"center"),t("M/S",60,200,20,Q0,"center"),t("VEL",15,40,23,Q0),t("ATT",494,40,23,Q0,"right"),t(Math.round(h*180/Math.PI)+"°",458,178,31,V0,"center"),t("BANK",458,203,18,Me,"center");const x=l.assist&&!l.drifting,z=l.airbrake?"BRAKE":l.drifting?"DRIFT":l.jet?"JET":"SPACE";if(t(l.battle?z:x?"ASSIST":"DRIFT",12,362,23,x&&!l.airbrake?jo:pe),t("INERTIAL",495,362,23,Me,"right"),e.restore(),e.save(),e.translate(1024,0),l.travel>.56){const L=l.clearance,I=L<9500?Math.round(L):(L*.001).toFixed(2);M("R ALT",83,33,21,L<60?pe:V0),M("V/S",248,33,22,V0),M(l.guided?"AUTO":"MAN",406,33,21,l.guided?jo:pe),e.save(),e.beginPath(),e.rect(7,52,238,261),e.clip();const O=L<500?10:L<9500?100:1e3;for(let q=-6;q<=6;q++){const V=(Math.floor(L/O)+q)*O;if(V<0)continue;const N=183+(L-V)/O*30;a(162,N,V%(O*2)?146:125,N,Q0,2),V%(O*2)||t(String(V/O*O),119,N+8,21,Q0,"right")}a(162,45,162,315,Q0,2),e.restore(),f(15,159,164,49,"#07110d"),A(15,159,164,49,V0,2.5),M(I,96,195,36,L<60?pe:V0),M(L<9500?"M":"KM",203,192,20,Q0);const C=l.downrate===0?10:10**Math.ceil(Math.log10(Math.max(10,Math.abs(l.downrate))));for(let q=-6;q<=6;q++)a(q%3?278:264,183+q*19,289,183+q*19,Q0,2.4);const F=183+Math.min(1,Math.max(-1,l.downrate/C))*114;a(289,69,289,297,Me,2.2),a(292,F,324,F,V0,4.3),M("+"+C,404,80,22),M(-C,404,305,22),M(Math.round(-l.downrate),405,182,36,V0),M("M/S",405,207,20),a(23,327,489,327,Me,1.7),M("DRAG "+Math.round(l.drag)+" M/S²",132,360,21),M("HEAT "+Math.round(l.heat*100)+"%",385,360,22,l.heat>.66?pe:Q0)}else{t(l.battle?"FLT   REL":"NAV   REL",16,37,23,V0),t(l.battle?"1.6 KM":"4.0 KM",492,37,22,Q0,"right"),a(16,54,492,54),e.translate(256,216),e.scale(1,.74);for(const L of[56,116,186])s(0,0,L,0,Z,"#628c73",2);for(let L=0;L<32;L++){let I=L*Z/32,O=L%4?177:136;a(O*Math.sin(I),O*Math.cos(I),188*Math.sin(I),188*Math.cos(I),Me,2)}if(a(-201,0,201,0),a(0,-206,0,206),l.battle){const L=i.pilot;It.copy(L.q).invert();for(const I of i.craft){if(I.death||(S0.copy(I.p).sub(L.p).applyQuaternion(It).multiplyScalar(.116),S0.length()>184))continue;const O=S0.z-.33*S0.y,C=I.side?pe:jo;I===i.target&&s(S0.x,O,12,0,Z,V0,2.9),I.side?(a(S0.x-4,O+4,S0.x,O-4,C,3),a(S0.x,O-4,S0.x+4,O+4,C,3)):f(S0.x-2.5,O-2.5,5,5,C)}It.copy(l.orientation).invert()}else for(const L of i){if(S0.copy(L.position).sub(l.position).applyQuaternion(It).multiplyScalar(.046),S0.length()>185)continue;const I=S0.z-S0.y*.42;a(S0.x,S0.z,S0.x,I,Me),f(S0.x-5,I-5,10,10,L.isTraffic?jo:V0)}a(-10,10,0,-13,V0,3),a(0,-13,10,10,V0,3),a(-10,10,10,10,V0,3)}e.restore();for(let L=0;L<384;L+=4)f(0,L,1536,1,"#01090742");e.save(),e.translate(1536,0),e.clearRect(0,0,512,384),e.globalAlpha=.89;const S="#9afdb6";t(String(Math.round(n)).padStart(3,"0"),76,177,25,S,"center"),t("M/S",76,198,16,S,"center"),t(l.battle?Math.ceil(i.shield)+"%":l.travel>.5?l.clearance>9999?(l.clearance/1e3).toFixed(1):Math.round(l.clearance):l.assist?"AUG":"MAN",433,177,22,S,"center"),l.battle?t("SHD",433,198,16,S,"center"):l.travel>.5&&t(l.clearance>9999?"KM":"AGL",433,198,16,S,"center");for(const L of[36,391])e.lineWidth=1.9,e.strokeStyle=S,e.strokeRect(L,147,84,42);const R=Math.floor(y/5)*5;for(let L=-2;L<=3;L++){const I=R+L*5,O=256+Math.tan((I-y)*Z/360)*1418.24;O<48||O>464||(a(O,32,O,I%10===0?50:42,S,2.25),I%10===0&&M(String((I+360)%360/10).padStart(2,"0"),O,26,21,S))}a(247,54,256,44,S,2),a(265,54,256,44,S,2),e.save(),e.beginPath(),e.rect(128,58,256,166),e.clip(),e.translate(256,105),e.scale(1418.24/1121.28,1),e.rotate(h);for(let L=-18;L<=18;L++){const I=b-L*Z/72;if(Math.abs(I)>.149)continue;const O=Math.tan(I)*1121.28,C=L===0?114:70;for(const F of[-1,1])L<0?(a(F*33,O,F*45,O,S,2.2),a(F*54,O,F*C,O,S,2.2)):a(F*33,O,F*C,O,S,2.2),L!==0&&(a(F*C,O,F*C,O+(L<0?-9:9),S,2.3),M(Math.abs(L*5),F*88,O+6,15,S))}e.restore(),S0.copy(l.velocity).applyQuaternion(It);const D=n>2?P0(1418.24*S0.x/Math.max(.1,-S0.z),-179,179):0,E=n>2?P0(-1121.28*S0.y/Math.max(.1,-S0.z),-33,88):0;e.translate(256+D,105+E),s(0,0,10,0,Z,S,2.5),a(-29,0,-10,0,S,2.45),a(29,0,10,0,S,2.45),a(0,-10,0,-19,S,2.45),e.restore();const P=l.battle?"MANUAL":l.guided?"GUIDE":x?"ASSIST":"INERT",_=l.altitude,B=["HDG "+String(w).padStart(3,"0")+"°",_<9999?"ALT "+Math.round(_)+"M":"ALT "+(_*.001).toFixed(1)+"K",P];for(let L=0;L<3;L++){const I=238+48*L;f(1540,I-3,504,48,"#091513"),e.save(),e.translate(2005,I+35),e.scale(1.481,1),t(B[L],0,0,43,L===2?"#82e7bd":"#b4ffd4","right"),e.restore();for(let O=0;O<4;O++)f(1553+O*13,I+9,8,21,O<=L?"#69b592":"#214639");for(let O=0;O<48;O+=3)f(1544,I-2+O,496,1,"#01181425")}o.needsUpdate=!0}return{tex:o,update:m}}function h2(o,e){const t=new D0;o.add(t);const a=new e0(1.85),s=new e0(1.12),f=new e0,u=new e0,m=Zl(t,e),l=l2(),r=be(a,s,f,u,l.cards),i=u2(),n=(C,F,q,V,N,$,Q)=>{u.face([j(C-V/2,F-N/2,q),j(C+V/2,F-N/2,q),j(C+V/2,F+N/2,q),j(C-V/2,F+N/2,q)],16777215,[[$,0],[Q,0],[Q,1],[$,1]])};function c(C,F,q,V=.006){s.barrel(C,F,[[q-.006,V*1.14],[q+.001,V*1.1],[q+.004,V*.84]],Ce,10,!0),s.box(C,F,q+.004,V*1.43,.0018,.001,f0,[0,0,Math.sin(273*C+135*F+267*q)*1.49])}const p=8948098,h=1645600,b=12170920,d=14661463,v=5593426,g="#f6d690";function y(C,F,q,V=.016,N=p,$=.44){s.barrel(C,F,[[q-.002,V*1.21],[q+.004,V*1.17],[q+.009,V*.91]],b0,14,!0),s.lathe(C,F,[[q+.005,V*.85],[q+.008,V],[q+.025,V],[q+.028,V*.851]],(Q,Y)=>Y%2?N:Ce,18),a.tube(C,F,q+.029,V*.79,.005,K0,18),s.box(C,F,q+.032,.003,V*1.26,.002,qo,[0,0,$])}function w(C,F,q,V,N){s.barrel(C,F,[[q-.023,V*1.08],[q+.003,V*1.1],[q+.012,V],[q+.014,V*.91],[q+.003,V*.892]],b0,26),a.tube(C,F,q,V*.887,.005,f0,28),l.dial(C,F,q+.004,V*1.81,N)}function M(C,F,q,V,N,$,Q){r(F,q,V,[C===1?-.372:-.237,N,0],()=>{const Y=$/2,U=Q/2;if(a.hull([[-.116,Y+.059,-U-.06,U+.062,.234],[.006,Y+.061,-U-.061,U+.061,.23],[.018,Y+.054,-U-.054,U+.054,.219]],C===2?3160380:K0),a.hull([[.017,Y+.016,-U-.015,U+.015,.106],[.032,Y+.01,-U-.01,U+.01,.09]],f0),n(0,0,.0327,$,Q,C/4,(C+1)/4),C===1)for(let W of[-1,1]){const J=W*(Y+.033);s.hull([[.016,.033,-U-.019,U+.017,.14,J],[.021,.031,-U-.015,U+.016,.143,J],[.023,.029,-U-.013,U+.015,.17,J]],W===1?12239038:10463913),a.hull([[.022,.022,-U+.01,U-.01,.28,J],[.027,.021,-U+.011,U-.011,.25,J]],h),s.hull([[.017,.045,U-.02,U+.045,.21,J-W*.009],[.024,.044,U-.017,U+.043,.235,J-W*.009]],W===1?13685961:11120554),s.beam([J+W*.029,U-.057,.026],[J-W*.039,U+.043,.026],.0064,8751235,.004);for(let o0 of[U+.024,-U-.001])c(J+W*.017,o0,.025,.0058);y(J-W*.016,U+.026,.031,.0128,p,.51*W),W===1&&l.mark("ADI",J-.038,U+.027,.0245,.026,.011,"#272e32",.71)}for(const W of[-1,1]){const J=C===1?9605514:6842728;s.box(0,W*(U+.0023),.03366,$+.006,.0036,.0038,J,[W*.231,0,0]),s.box(W*(Y+.0016),0,.03311,.0031,Q,.0031,J,[0,W*.249,0]);for(const o0 of[-1,1]){const t0=(Y+.0071)*W,q0=(U-.021)*o0;s.box(t0,q0,.0343,.0148,.023,.004,5000519,[0,W*.22,0]),s.box(t0-W*.006,q0,.0361,.0033,.019,.0031,9672591),c(t0+W*.0022,q0,.0352,.0034)}for(let o0=-2;o0<2;o0++)s.box(W*(Y+.0315),(o0+.5)*Q*.182,.0246,.024,.0023,.0098,5526611),s.box((o0+.5)*$*.176,W*(U+.033),.0247,.0024,.025,.0086,4343367)}for(const W of[-1,1]){for(let J=-2;J<=2;J++){const o0=(Y+.031)*W,t0=J*Q*.182;a.box(o0,t0,.025,.031,.032,.016,f0);const q0=C===1?[3158838,2369320,3421749,3027247,2172201]:[15263708,10463145,13288885,15526876,11977669],H=C===1?"#f4f2dd":"#1d2430";s.hull([[.032,.0139,t0-.014,t0+.014,.19,o0],[.041,.0131,t0-.0136,t0+.0136,.19,o0],[.043,.0117,t0-.0123,t0+.0123,.17,o0]],(X,a0)=>X===0&&a0!==-1?6776934:q0[(J+2+C)%5]),s.tube(o0,t0,.0431,.0063,8e-4,C===1?3949124:8554633,10),s.tube(o0,t0,.04348,.0055,31e-5,q0[(J+3+C)%5],10),l.mark(String(J+3),o0,t0,.04372,.0067,.0098,H,.52);const K=J*$*.176;a.box(K,(U+.033)*W,.024,.031,.032,.016,f0);const G=(U+.033)*W;s.hull([[.031,.0132,G-.013,G+.013,.25,K],[.041,.0128,G-.0125,G+.0125,.24,K],[.043,.011,G-.011,G+.011,.19,K]],(X,a0)=>X===0&&a0!==-1?7105893:q0[(2-J+C)%5]),l.mark(String(J+3),K,G,.04375,.0085,.013,H,.52),s.box(K,G+.009*W,.0438,.011,.0013,65e-5,A),J===0&&s.box(K,G-.009*W,.0438,.006,.001,65e-5,A)}for(const J of[-1,1])c((Y+.044)*W,(U+.006)*J,.024,.0048);C!==1&&(y(W*(Y+.014),-U-.033,.024,.014,Ce,W*.277),y(W*(Y+.006),U+.027,.021,.009,b,W*.8),l.mark(W<0?"BRT":"CONT",W*(Y-.006),-U-.011,.037,.043,.011),l.mark(W<0?"DAY":"AUTO",W*(Y-.002),U+.046,.036,.04,.011))}})}const A=3422003;a.box(0,.46,-3.61,1.68,.168,2.64,f0),a.box(0,.613,-4.217,1.09,.09,.312,h),a.box(0,.704,-4.414,1.504,.342,.438,b0),a.box(0,.921,-4.412,1.423,.246,.323,K0),a.fair([[-4.32,.221,.419,1.13],[-4.148,.212,.411,1.166],[-4.013,.208,.42,1.147],[-3.974,.189,.436,.877],[-3.912,.17,.438,.516]],2369835,.27,16,2),M(1,0,.75,-3.856,0,.246,.187),r(0,1.045,-3.917,[-.178,0,0],()=>{a.fair([[-.341,.212,-.108,.144],[-.236,.221,-.12,.147],[-.063,.219,-.132,.151],[.021,.218,-.138,.134],[.027,.208,-.135,.122]],2106146,.236,24);for(const C of[-1,1])a.box(.207*C,-.018,.026,.022,.249,.045,1382940),s.box(.204*C,-.022,.051,.009,.217,.008,6512466);a.hull([[-.29,.228,.118,.156,.109],[.019,.229,.115,.148,.137],[.067,.221,.111,.139,.175],[.078,.204,.116,.13,.233]],1052688),s.box(0,.123,.078,.384,.004,.003,6907744);for(const C of[.104,-.118]){s.box(0,C,.024,.381,.017,.01,5527890);for(let F=-5;F<=5;F++)a.box(.029*F,C,.032,.02,.009,.009,f0)}r(0,0,.035,[0,0,0],()=>{a.hull([[-.128,.196,-.091,.094,.098],[.004,.191,-.094,.092,.087]],h),s.box(0,0,.006,.369,.176,.012,12764343),a.box(0,0,.014,.354,.163,.012,K0);for(let C=0;C<2;C++){const F=.026-C*.052;s.box(-.009,F,.021,.273,.0031,.005,9013633),s.box(.141,F,.025,.032,.003,.008,p)}for(let C=0;C<3;C++){const F=.052-.052*C;for(let N=0;N<4;N++){const $=-.107+N*.034;a.box($,F,.021,.036,.043,.014,f0),s.hull([[.024,.015,F-.017,F+.017,.13,$],[.031,.0145,F-.016,F+.016,.17,$],[.037,.0121,F-.013,F+.013,.2,$]],C===1?3225142:4474949),l.mark(["1","2","3","N","4","5","6","E","7","8","9","0"][N+C*4],$,F,.038,.013,.021)}a.box(.082,F,.028,.14,.043,.021,f0),s.box(.082,F,.0392,.128,.0368,.0031,1909539);const q=1-(237+48*C+42)/384,V=q+42/384;u.face([j(.021,F-.013,.041),j(.143,F-.013,.041),j(.143,F+.013,.041),j(.021,F+.013,.041)],16777215,[[1.004,q],[1.246,q],[1.246,V],[1.004,V]]);for(const N of[-1,1])s.box(.082,F+.015*N,.042,.126,.0041,.007,N>0?h:4737606,[N*.26,0,0]),s.box(.082+.063*N,F,.042,.003,.033,.006,b0,[0,N*.31,0]);s.box(.082,F+.019,.045,.133,.0016,.019,f0,[-.22,0,0]);for(const N of[-1,1])c(.082+.059*N,F-.018,.043,.0016);y(-.15,F,.024,.016,C?v:p,C*.93-.71),c(.158,F,.034,.005)}for(const C of[-1,1])for(const F of[-1,1])c(.178*C,.078*F,.013,.0055);s.tube(0,.096,.028,.007,.343,b0,10,[0,Math.PI/2,0]);for(const C of[-1,1]){s.hull([[.005,.016,-.088,.085,.28,.186*C],[.026,.014,-.079,.081,.25,.186*C]],9147278);for(const F of[-.069,0,.068])s.tube(.186*C,F,.028,.0092,.006,4737346,12),c(.186*C,F,.031,.0061)}})});for(const C of[-1,1]){M(C<0?0:2,.413*C,C<0?.863:.852,-3.997,-C*.426,.254,.247),r(.418*C,.835,-4.102,[-.236,-C*.414,0],()=>{a.hull([[-.23,.209,-.293,.234,.057],[.053,.221,-.29,.245,.084],[.081,.207,-.267,.237,.077]],7502711),s.box(0,-.179,.094,.413,.048,.024,C<0?10132367:8554115)});const F=[[.104,1.214,-4.141],[.225,1.201,-4.096],[.349,1.169,-4.03],[.527,1.126,-3.963],[.64,1.092,-3.915],[.704,1.003,-3.873],[.751,.906,-3.847],[.786,.724,-3.824]],q=[[0,1.195,-3.819],[.136,1.191,-3.82],[.193,1.183,-3.83],[.216,1.175,-3.846],[.238,1.169,-3.901],[.336,1.162,-3.916],[.45,1.133,-3.871],[.557,1.104,-3.831],[.608,1.076,-3.808],[.646,1.021,-3.77],[.707,.935,-3.714],[.725,.821,-3.696]],V=q.map(([H,K,G])=>{const X=H<.212?.277:.261,a0=[[-X,.008],[-.09,.003],[-.035,0],[-.012,-.001],[0,-.007],[.006,-.016],[.005,-.026],[-.004,-.034],[-.015,-.036],[-.031,-.029],[-.104,-.02],[-X,-.031]];return(C>0?a0:a0.reverse()).map(([p0,N0])=>j(C*H,K+N0,G+p0))});a.surface(V,1644826),a.hose(q.map(([H,K,G])=>[C*H,K-.019,G+.006]),.0041,3749426,8,52);const N=F.map(([H,K,G])=>[C*H,K,G]),$=F.map(([H,K,G])=>{const X=[[0,0],[-.014,.012],[-.128,.02],[-.281,-.004],[-.406,-.063],[-.338,-.103],[-.162,-.066],[-.021,-.042],[.001,-.028]];return(C<0?X.reverse():X).map(([a0,p0])=>j(C*H,K+p0,G+a0))});a.surface($,h),a.box(C*.48,.989,-4.263,.48,.189,.223,h,[0,-C*.3,-C*.12]),a.hose(N,.014,2369065,10,31),s.hose(N.map(([H,K,G])=>[H,K-.014,G+.001]),.0036,b0,6,24);const Q=N.map(([H,K,G])=>[H,K+.018,G-.171]);a.hose(Q,.012,f0,8,24);for(let H=0;H<6;H++){const[K,G,X]=N[H];s.beam([K,G+.019,X-.157],[K,G+.02,X-.21],.019,b0,.021),c(K,G-.009,X+.01,.004)}r(C*.326,1.102,-3.994,[-.151,-C*.324,-C*.18],()=>{a.box(0,0,-.021,.178,.085,.054,f0);for(let H=0;H<4;H++)for(let K=0;K<2;K++){const G=(H-1.5)*.041,X=(K-.5)*.036;s.box(G,X,.009,.039,.032,.009,b0),a.box(G,X,.016,.035,.027,.008,H===1&&K===0?4795655:1580321);const a0=(C>0?["ANT","RCS","ALT","OIL","GEN","PWR","COM","LCK"]:["SYNC","BUS","LOX","AIR","CAB","FAN","RES","AUX"])[K*4+H];l.mark(a0,G,X,.0208,.03,.013,H===1&&K===0?g:"#babdb7",H===1&&K===0?1.24:.155)}}),r(.658*C,.797,-3.794,[-.302,-C*.68,0],()=>{a.hull([[-.081,.099,-.192,.169,.21],[.036,.095,-.189,.156,.26]],K0),s.box(0,0,.038,.172,.301,.012,C<0?6842722:10596532);for(let H=0;H<2;H++){const K=.069-H*.146,G=C>0?-.017:0,X=C>0?.046:.06;C<0?a.box(0,K,.044,.15,.135,.016,f0):s.box(G,K+.06,.045,.091,.016,.003,K0),w(G,K,.059,X,H+(C>0?2:0));for(let a0 of[-1,1])for(let p0 of[-1,1])c(G+X*a0,K+p0*X*.92,C<0?.052:.045,.0044);if(C>0){l.mark(H?"D.C.":"HYD",G,K+.06,.047,.037,.013),y(.057,K+.021,.047,.015,H?v:qo,H?.74:-.37),s.tube(.057,K-.022,.049,.013,.009,b0,14),s.tube(.057,K-.022,.057,.009,.013,H?6362115:12567227,16);for(const a0 of[-1,1])c(.07*a0,K-.061,.047,.004)}}}),C<0&&r(-.57,1.102,-3.987,[-.198,.438,.18],()=>{a.hull([[-.077,.089,-.055,.058,.21],[.002,.083,-.05,.045,.24]],K0),s.box(0,0,.003,.154,.085,.005,5857637),s.box(.027,0,.008,.083,.078,.007,f0),s.barrel(-.038,0,[[.003,.035],[.015,.036],[.019,.033],[.018,.026]],p,24),a.tube(-.038,0,.015,.026,.004,f0,24),s.barrel(-.038,0,[[.017,.023],[.021,.023],[.026,.018],[.028,.009]],13932054,20,!0),s.tube(-.04,.002,.028,.008,.002,16768880,16),y(.026,.004,.011,.021,qo,.65),l.mark("MAP",.028,-.027,.013,.029,.012);for(const H of[-1,1])for(const K of[-1,1])c(.071*H,.035*K,.008,.0036)});const Y=[[.805,.818,-3.563],[.802,.992,-3.649],[.772,1.09,-3.757],[.719,1.126,-3.92],[.584,1.117,-4.122]];for(let H=0;H<4;H++)a.hose(Y.map(([K,G,X])=>[C*(K+.014*H),G+.009*H,X-.018*H]),.0081,H===1?b0:f0,7,16);r(.727*C,1.005,-3.812,[.084,-C*.626,.022*C],()=>{a.box(0,0,-.036,.088,.185,.052,K0),s.hose([[-.027,-.069,-.02],[-.029,-.068,.026],[-.023,.039,.042],[0,.072,.033],[.025,.059,-.02]],.012,H=>C>0?H<8||H>30?v:h:H>=9&&H<=27&&H%4<2?f0:d,16,38);for(const H of[-1,1])s.tube(H*.026,H*.066,-.013,.019,.017,b0,16);l.mark(C>0?"SEAL":"PULL",0,-.05,-.008,.044,.014,g)}),a.box(.912*C,.867,-3.16,.19,.358,2.107,K0),s.box(.908*C,1.014,-3.24,.064,.053,1.61,b0),a.box(.688*C,.765,-3.087,.342,.235,1.211,b0),a.box(.665*C,.888,-3.12,.277,.019,1.167,f0);const U=C<0?["AIR","CAB","AUX","RCS","SYNC","RES","BUS","FAN","NAV  1","PWR"]:["COM","PWR","ANT","LCK","GEN","AIR","LOX","ALT","OIL","FAN"];for(let H=0;H<10;H++){const K=-3.641+H*.116-(H<2?.011:0);H>=2&&H<=(C<0?4:6)||(r(C*.677,.903,K,[-Math.PI/2,0,0],()=>{a.box(0,0,-.011,.259,.11,.022,H%4?K0:h);for(const G of[-1,1])c(G*.115,.035,.001,.004);if(l.mark(U[H],0,.039,.001,.067,.016,"#babdb7",.49),s.box(0,.026,.001,.211,.0016,.0012,Ce),(H+C+2)%4===0){y(-.058,-.009,.003,.027,Ce,H*.75),y(.064,-.009,.003,.022,p,-H*.34);for(let G=0;G<8;G++){const X=G*.571-.276;s.box(-.058+.036*Math.cos(X),-.009+.036*Math.sin(X),.001,.007,.0016,.0018,qo,[0,0,X])}return}for(let G=0;G<3;G++){const X=(G-1)*.078,a0=-.012;s.tube(X,a0,.004,.021,.008,v,6),s.barrel(X,a0,[[.008,.016],[.014,.014],[.017,.009]],b,12,!0);const p0=(G*7+H*3+C)%5<2?.33:-.31;s.at(X,a0,.016,[p0,0,.028*C],()=>{s.barrel(0,0,[[0,.005],[.023,.004],[.031,.006],[.042,.007],[.044,.005]],G===0&&H%3===0?Nt:p,10,!0)}),(H+G)%4===0&&f.tube(X,-.041,.002,.004,.004,H%3?Ds:la,8)}if(H===3||H===7)for(const G of[-1,1])s.hose([[.027*G,-.043,0],[.027*G,-.038,.047],[.027*G,-.011,.063],[.027*G,.018,.044],[.027*G,.022,0]],.003,Nt,6,10)}),s.box(.892*C,1.043,K,.036,.015,.078,H%4===0?Nt:p2(H)))}const W=(H,K,G)=>Array.from({length:18},(X,a0)=>{const p0=a0*Math.PI/34;return[C*H*Math.cos(p0),1.088+K*Math.sin(p0),G-.126*Math.sin(p0)]});a.hose(W(.841,.928,-3.813),.059,h,12,30),s.hose(W(.82,.9,-3.761),.036,b0,10,28),a.hose(W(.784,.861,-3.797),.016,f0,8,29),s.hose(W(.766,.845,-3.796),.005,b0,8,34),a.hose(W(.845,.932,-3.743),.015,f0,8,31);for(const[H,K,G]of W(.819,.901,-3.725))c(H,K,G,.0063);const J=W(.846,.912,-3.864);a.hose(J,.022,K0,10,31),s.hose(W(.833,.894,-3.862),.005,b0,8,32),a.hose([[C*.668,1.646,-3.882],[C*.623,1.732,-3.774],[C*.52,1.855,-3.39],[C*.406,1.938,-2.83],[C*.336,1.914,-2.285]],.022,f0),s.hose([[C*.828,1.14,-3.811],[C*.856,1.182,-3.41],[C*.886,1.166,-2.971],[C*.834,1.12,-2.329]],.015,p);const o0=C*.575,t0=1.598,q0=-3.834;s.hose([[C*.667,1.662,-3.82],[C*.661,1.675,-3.868],[C*.606,1.628,-3.891],[o0,t0,q0-.017]],.009,9210494,10,18),r(o0,t0,q0,[.229,-C*(C>0?.317:.291),-C*.741],()=>{s.hull([[-.043,.038,-.021,.024,.32],[-.026,.078,-.036,.035,.34],[-.007,.091,-.044,.045,.28],[.002,.09,-.044,.044,.32]],5790036),a.hull([[.001,.089,-.043,.043,.33],[.007,.087,-.041,.041,.33]],f0);const H=.082,K=.036,G=.011,X=[[-H+G,-K],[H-G,-K],[H,-K+G],[H,K-G],[H-G,K],[-H+G,K],[-H,K-G],[-H,-K+G]];u.face(X.map(([a0,p0])=>j(a0,p0,.0073)),16777215,X.map(([a0,p0])=>[2.5+.5*a0/H,.5+.5*p0/K]));for(let a0=0;a0<8;a0++){const p0=X[a0],N0=X[(a0+1)%8];s.beam([...p0,.0077],[...N0,.0077],.0019,a0===0?9670008:7829619,.002)}for(const a0 of[-1,1])c(a0*.081,.035,.004,.0034),s.tube(a0*.091,0,-.009,.008,.009,b0,12,[0,Math.PI/2,0])}),r(C*.665,1.672,-3.858,[-.16,-C*.24,C*.69],()=>{s.hull([[-.051,.046,-.068,.108,.312],[.031,.04,-.056,.072,.22]],v),a.box(0,.017,.032,.044,.087,.013,h);for(const H of[-.027,.047])c(0,H,.041,.009)});for(let H=0;H<2;H++){const K=W(.836+.008*H,.916+.012*H,-3.719);if(a.hose(K,.0064,H?f0:3746851,7,38),H===1)for(let G=1;G<17;G+=3){const[X,a0,p0]=K[G];s.box(X,a0,p0+.005,.023,.012,.014,G===4?v:b0,[0,0,C*G*Math.PI/34])}}r(C*.804,1.242,-3.734,[-.141,-.139*C,.213*C],()=>{s.box(0,0,0,.046,.124,.012,v),a.box(0,-.002,.008,.04,.095,.007,f0),c(0,.053,.009,.0039),c(0,-.056,.009,.0039);for(let H=0;H<11;H++){const K=.002+H%3*.0011;s.box(0,-.033+H*.005,.012,K*(H%4+3.76),.0017,9e-4,H===7?d:p)}l.mark(C<0?"SEAL":"LCK",0,.033,.012,.034,.012,"#babdb7",.31)});for(let H=0;H<11;H++)c(.78*C,1.012,-3.7+H*.123)}const T=ot(2048,128,(C,F,q)=>{C.fillStyle="#191b1a",C.fillRect(0,0,F,q),C.textAlign="center",["TRIM","RCS","SYNC","DOCK","COM 1","COM 2","PWR","AUX","NAV","CAB","OXY","BAT","GEN","BUS","FAN","AIR"].forEach((V,N)=>{C.fillStyle=N===3?"#ffad4e":"#bfc8af",C.font="bold 34px Menlo",C.fillText(V,64+128*N,49),C.fillRect(128*N+14,63,100,4),C.font="bold 26px Menlo",C.fillText(N%3===0?"AUTO":"ON",64+128*N,103)})}),k=new e0;for(const C of[-1,1]){be(a,s,f,k)(.413*C,.547,-3.901,[-.491,-C*.415,0],()=>{a.box(0,0,-.046,.436,.271,.108,K0),s.box(0,0,.013,.419,.241,.011,C<0?3423033:5724501),k.face([j(-.196,.03,.023),j(.196,.03,.023),j(.196,.097,.023),j(-.196,.097,.023)],16777215,[[C<0?0:.5,0],[C<0?.5:1,0],[C<0?.5:1,1],[C<0?0:.5,1]]);for(let q=0;q<8;q++){const V=(q-3.5)*.048;s.tube(V,-.028,.026,.024,.022,f0,10),s.tube(V,-.028,.04,.017,.019,Ce,10),s.tube(V,-.014,.068,.009,.06,qo,10,[-.61,0,0]),f.box(V,-.087,.024,.039,.008,.009,q%4?Ds:la),(q===3||q===4)&&s.box(V+C*.024,-.03,.062,.008,.078,.083,Nt)}for(let q of[-1,1])for(let V of[-1,1])c(.201*q,.105*V,.021)}),r(.753*C,1.057,-3.722,[-.19,-C*.681,-C*.056],()=>{s.hull([[-.072,.072,-.139,.146,.32],[-.024,.068,-.129,.119,.26]],b0),a.box(0,0,-.019,.106,.163,.013,f0),s.barrel(0,.036,[[-.017,.049],[.011,.047],[.023,.039]],p,32,!0),a.tube(0,.036,.023,.029,.012,f0,24),s.barrel(0,.036,[[.029,.022],[.032,.021],[.033,.017]],v,24,!0),s.lathe(0,.036,[[.032,.018],[.04,.018],[.043,.015]],Ce,6),a.tube(0,.036,.043,.008,.001,f0,6);for(let q=0;q<3;q++){const V=q*2.094+C*.44;c(.035*Math.cos(V),.036+.035*Math.sin(V),.023,.0034)}for(const q of[-1,1])c(.054*q,-.091,-.015,.007);C<0?(s.hose([[0,.033,.033],[-.01,-.013,.063],[-.008,-.193,.083],[0,-.213,.078]],.015,q=>q>=10&&q<34&&q%5<2?f0:d,18,44),s.box(0,-.179,.101,.069,.043,.018,Nt),l.mark("OPEN",0,-.179,.112,.052,.02)):(s.tube(0,-.041,.016,.024,.06,b0,10),s.box(.012,-.065,.048,.033,.08,.029,Ce,[.08,.1,.31]),l.mark("OXY",0,-.1,-.01,.052,.019,g))});const F=[[C*.729,.917,-3.856],[C*.81,1.003,-3.706],[C*.834,1.087,-3.594],[C*.843,1.052,-3.481],[C*.835,.876,-3.332]];a.hose(F,.022,f0,8,27),s.hose(F.map(([q,V,N])=>[q+.025*C,V,N-.018]),.008,C<0?v:10586468);for(let q=0;q<6;q++){let V=q*.108;s.box(.854*C,1.011,-3.697+V,.054,.037,.034,q%4===1?Nt:b0)}}k.mesh(t,new Va({map:T}),!1),a.tube(0,.54,At.z,.11,.122,f0,24,[Math.PI/2,0,0]);for(let C=0;C<5;C++)a.tube(0,.576+C*.011,At.z,.105-C*.013,.009,b0,19,[Math.PI/2,0,0]);const x=Jl(t,e);a.tube(0,At.y-.006,At.z,.031,.078,b0,18,[Math.PI/2,0,0]);const z=n2(t,x,a,s,e);a.hull([[-4.621,.139,1.101,1.212],[-4.337,.189,1.092,1.205],[-4.094,.174,1.112,1.182]],K0);for(const C of[-1,1]){const F=[[C*.171,1.147,-4.123],[C*.187,1.217,-4.181],[C*.195,1.329,-4.211],[C*.201,1.538,-4.274],[C*.194,1.57,-4.281]];s.hose(F,.008,5658186,10,24);const q=F.map(([V,N,$],Q)=>{const Y=[.025,.031,.024,.015,.007][Q],U=[[-Y,-.01],[Y,-.01],[Y,.018],[.58*Y,.026],[-.47*Y,.024],[-Y,.011],[-Y,-.01]];return(C===1?U.reverse():U).map(([W,J])=>j(V+C*(W+.01),N,$+J))});a.surface(q,2368803),s.box(.209*C,1.31,-4.183,.027,.178,.036,4475216,[-.237,0,-.045*C]);for(const V of[1.256,1.347,1.411,1.531])c(.21*C,V,-4.15-.25*(V-1.25),.0063);a.hose(F.map(([V,N,$])=>[V+C*.01,N,$-.008]),.012,f0,8,16),a.beam([.186*C,1.179,-4.167],[.204*C,1.4,-4.218],.026,K0,.056),s.beam([.133*C,1.186,-4.088],[.183*C,1.286,-4.199],.013,Ce,.014,8);for(let V=0;V<3;V++)c(C*(.184+V*.004),1.21+V*.061,-4.142-V*.019,.0051);s.box(.171*C,1.19,-4.135,.066,.041,.049,11909293,[-.08,0,-C*.129]),s.beam([.037*C,1.178,-4.075],[C*.169,1.187,-4.113],.023,12040366,.009);for(let V=0;V<3;V++)c(C*(.058+V*.033),1.181+.002*V,-4.075-.009*V,.0043);c(C*.161,1.193,-4.11,.0081)}r(0,1.195,-4.273,[Math.PI/2,0,0],()=>{s.barrel(0,0,[[-.027,.118],[-.015,.133],[.025,.14]],b0,36),a.tube(0,0,-.016,.115,.017,3425846,32),a.tube(0,0,-.023,.097,.006,5587228,32),s.barrel(0,0,[[-.025,.086],[-.035,.081],[-.036,.078]],10059842,48),a.barrel(0,0,[[-.054,.121],[-.048,.132],[-.018,.132]],h,42),s.barrel(0,0,[[-.022,.094],[-.049,.109],[-.054,.121]],f0,42);for(let C=0;C<5;C++){let F=.103+C*.005;a.barrel(0,0,[[-.024-.005*C,F],[-.026-.005*C,F-.002]],f0,40)}}),f2(t,i.tex,e.probe,e.noise),l.finish(t),a.box(0,1.991,-3.785,.433,.107,.222,K0),s.box(0,1.961,-3.667,.391,.073,.058,b0);for(let C=0;C<8;C++){const F=(C-3.5)*.044;a.box(F,1.966,-3.63,.037,.043,.027,f0),f.box(F,1.952,-3.621,.018,.016,.018,C%3?d2:la)}a.fair([[-2.356,.722,.437,1.208],[-2.317,.831,.399,1.288],[-2.128,.822,.391,1.272],[-2.014,.701,.443,1.184]],f0,.55,30),a.fair([[-2.681,.278,.596,1.299],[-2.643,.316,.569,1.421],[-2.474,.294,.608,1.415],[-2.374,.232,.698,1.299]],K0,.49,24),a.fair([[-2.824,.108,1.395,1.629],[-2.791,.176,1.332,1.664],[-2.723,.208,1.256,1.692],[-2.655,.211,1.244,1.68],[-2.631,.18,1.277,1.648]],3685173,.518,32,3),a.fair([[-2.692,.216,1.25,1.68],[-2.661,.226,1.238,1.709],[-2.548,.212,1.199,1.704],[-2.494,.186,1.148,1.657]],2434857,.56),a.fair([[-2.481,.293,.919,1.55],[-2.432,.32,.83,1.603],[-2.305,.269,.931,1.579],[-2.267,.228,1.079,1.523]],h,.457);for(let C=-2;C<=2;C++){const F=-2.425+C*.042;s.box(0,1.603,F,.357,.015,.024,C%2?f0:6907479)}for(const C of[-1,1]){const F=(V,N,$)=>[V*C,N,$];s.box(C*.206,1.079,-2.697,.103,.736,.049,6182211,[0,0,-.114*C]),s.box(C*.222,1.186,-2.723,.118,.078,.037,Ce),s.hose([F(.184,1.312,-2.748),F(.188,1.576,-2.748),F(.151,1.659,-2.751),F(.076,1.683,-2.751),F(0,1.689,-2.751)],.005,9012336,6,20),a.fair([[-2.761,.022,1.31,1.465,0,.248*C],[-2.682,.051,1.278,1.527,0,.236*C],[-2.573,.061,1.039,1.624,0,.225*C],[-2.423,.022,.882,1.553,0,.259*C]],4606277,.645,16);for(let[V,N]of[[1.406,-2.661],[1.518,-2.584],[1.344,-2.553]])s.tube(.282*C,V,N,.023,.023,f0,12,[0,Math.PI/2,0]),s.tube(.296*C,V,N,.013,.012,11116422,6,[0,Math.PI/2,0]);for(let V=0;V<4;V++){const N=.296+V*.033,$=[F(.159+V*.026,1.52,-2.601),F(N,1.61-.027*V,-2.536),F(N+.059,1.473,-2.404),F(.41+.038*V,1.374,-2.272),F(.43+.048*V,1.281,-2.193),F(.46+.048*V,1.156,-1.847)];s.hose($,.014,[7827555,4080449,2500392,9725761][V],8,23),s.beam($[2],F(N+.07,1.446,-2.38),.039,b0,.039,9)}const q=C*.292;a.fair([[-2.292,.154,1.068,1.41,0,q],[-2.17,.161,1.073,1.451,0,q],[-1.987,.148,1.078,1.418,0,q],[-1.84,.129,1.025,1.323,0,q]],3685181,.398,18);for(let V=0;V<9;V++)s.box(q,1.442-V*.004,-2.192+.026*V,.221,.016,.012,V%4===0?b0:f0,[.14,0,0]);for(let V=0;V<5;V++){const N=C*(.339+V*.073);s.tube(N,1.148,-2.371,.032,.075,V===2?Ce:K0,12),s.tube(N,1.148,-2.416,.023,.017,V===2?Nt:b0,9)}s.hose([F(.68,.978,-2.307),F(.691,1.203,-2.274),F(.57,1.264,-2.065),F(.49,1.186,-1.721)],.031,b0,9,16)}const S=[a.mesh(t,e.deck),s.mesh(t,e.trim)],R=S.map(({geometry:C})=>{const F=C.index.array,q=C.attributes.position,V=[],N=[];for(let $=0;$<F.length;$+=3)(Math.max(q.getY(F[$]),q.getY(F[$+1]),q.getY(F[$+2]))>.867?V:N).push(F[$],F[$+1],F[$+2]);return F.set(V),F.set(N,V.length),V.length});f.mesh(t,e.lights,!1);const D=c2(i.tex,e);u.mesh(t,D,!1);const E=t.children.filter(C=>!S.includes(C)),P=r2(t,e),_=new V1,B=new F0;function L(C){if(!m.visible)return;B.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse).multiply(t.matrixWorld),_.setFromProjectionMatrix(B,C.coordinateSystem,C.reversedDepth);let F=1/0,q=0;for(const V of m.userData.slices)_.intersectsBox(V.bounds)&&(F=Math.min(F,V.start),q=V.end);q===0?m.visible=!1:m.geometry.setDrawRange(F,q-F)}let I=-1;function O(C,F,q,V,N=!1){x.rotation.set(Mn(F.spin),0,kn(F.spin));const $=C>.43||N;for(let Q=0;Q<S.length;Q++)S[Q].geometry.setDrawRange(0,$?1/0:R[Q]);for(const Q of E)Q.visible=$;$&&m.geometry.setDrawRange(0,1/0),P.animate(F,q,C),$&&z(),$&&q-I>1/30&&(i.update(F,q,V),I=q)}return{home:t,show:O,panel:D,breakers:m,trimParts:S,selectRacks:L,helmet:P.helmet}}function p2(o){return o%3===0?8487815:3751231}function m2(o,e,t){const{place:a}=o,s=6580592,f=11645353;e.tube(79,-57,21,11.14,16.7,s,24,[0,1.571,0]);for(const u of[-1,1])e.beam([61,-57+u*26,-2],[85,-57+u*5,21],2.36,f),e.beam([59,-57+u*26,42],[85,-57+u*5,21],1.71,s);a(85,-57,21,[.034,1.386,.183],()=>zn(o,e,t))}function zn(o,e,t){const{place:a,film:s,cells:f}=o,u=15000280,m=11645353,l=2304048,r=6580592,i=13736786,n=d0(9643);function c(p){const b=p*32.6;e.beam([0,p*7.6,68],[0,b,68],.634,m,.634,8);for(const g of[-1,1])e.beam([g*3.6,p*8,66.7],[.43*g,b,68.3],.36,r),e.beam([g*1.7,p*9,67],[0,p*12.7,68],.27,i);e.tube(0,p*13.5,68,1.31,2.7,r,12,[1.571,0,0]);const d=t?-1.126:p<0?.104:-.036,v=t?0:p<0?-.173:.417;a(0,b,68,[v,d+p*.084,p*.129],()=>{const y=(w,M,A)=>j(M*Math.cos(w),M*Math.sin(w),A);for(let w=0;w<14;w++){const M=w*Z/14,A=(w+1)*Z/14,T=y(M,16.14,-.076);e.beam([0,0,.123],T.toArray(),.183,w%2?m:l,.239);for(let k=0;k<2;k++){const x=M+(A-M)*k/2+.002,z=x+(A-M)*.5-.004,S=k===0?-.073:.338,R=k===0?.338:-.073;for(let D=0;D<4;D++){const E=1.92+D*3.473,P=E+3.405,_=[y(x,E,S),y(x,P,S),y(z,P,R),y(z,E,R)],B=[[0,E/17.2],[0,P/17.2],[P/78,P/17.2],[E/78,E/17.2]];f.coat(()=>f.face(_,s0(k?10507024:6893833,n(.75,1.21)),B)),f.face(_.reverse(),s0(3421512,n(.575,1.19)),B.reverse())}}e.beam(T.toArray(),y(A,16.14,-.076).toArray(),.125,i)}e.tube(0,0,.18,2.021,.84,l,20),s.tube(0,0,.74,1.71,.375,m,16),e.tube(0,0,1,1.037,.34,r,12)})}e.barrel(0,0,[[-4,8.9],[1,9.64],[1.8,7.52],[5,7.48],[5.57,9.16],[6,9.16],[8,7.36]],r,28,!0);for(let p=0;p<12;p++)a(0,0,0,[0,0,p*Z/12],()=>{e.box(0,8.24,3.51,1.76,1.47,4.76,p%3?l:i)});e.tube(0,0,33.8,10.94,43.68,l,32),s.barrel(0,0,[[7,7.62],[9.34,10.4],[12.18,11.55],[12.75,11.73],[13.2,11.3]],m,36,!0);for(let p=0;p<6;p++){const h=12.93+p*7.051;s.coat(()=>{s.barrel(0,0,[[h,11.19],[h+.29,11.959],[h+1.43,12.11],[h+5.35,12.17],[h+6.29,12.01],[h+6.69,11.21]],(b,d)=>s0(b===0||b===4?r:d===12&&p<2?10504752:u,.946+.046*Math.cos(d*.74+p)),48)}),e.barrel(0,0,[[h+.52,12.09],[h+.667,12.09]],r,32)}for(let p=0;p<4;p++)a(0,0,0,[0,0,Z*p/4-.47],()=>{e.box(0,12.034,34,1.13,.62,42.5,r);for(const h of[-.43,.43]){e.tube(h,12.49,34,.166,41.9,m,7);for(let b=0;b<6;b++)e.box(h,12.531,16+b*7.05,.48,.33,.561,l)}s.box(0,12.77,38,1.58,.59,4.92,p%2?i:m),e.box(0,13.03,37.25,1.4,.31,.982,l)});s.barrel(0,0,[[54.9,11.56],[55.65,11.78],[58,10.47],[59.8,8.81],[60.11,7.26]],m,36,!0),e.tube(0,0,64.9,7.87,11.7,l,24);for(let p=0;p<12;p++)a(0,0,0,[0,0,p*Z/12+.09],()=>{const h=n(63,66.8);s.box(0,8.13,h,3.71,n(1.13,2.86),n(4.9,8.27),p%4?5915438:r,[.045,.038,.078]),e.box(0,9.5,h,2.49,.46,3.1,l,[.045,.038,.078]);for(const b of[-1,1])e.hose([[b*1.84,8.1,58.6],[b*.63,10.1,60.9],[b*1.8,10.66,h],[b*1.72,10.1,68.3],[b*.88,9.3,70.2]],b>0?.23:.165,b<0?m:l,5,8);e.beam([-1.81,9.08,57.8],[1.8,9.71,70.1],.287,m),p%3===0&&(e.box(0,9.64,65,2.43,2.44,4.28,r),e.tube(0,11,65,.831,1.65,l,10,[1.571,0,0]),t?.tube(0,11.92,65,.713,.28,s0(p%2?15161379:13956863,3.36),10,[1.571,0,0])),e.hose([[1.53,9.3,54.4],[.65,11.69,57.5],[1.92,11,61.24],[1.61,10.7,67.45],[.76,8.74,72]],.246,p%3?l:m,5,8)});e.barrel(0,0,[[68.9,7.04],[70.39,9.5],[71.61,9.5],[72,8.31],[72.46,6.21]],r,24,!0),s.tube(0,0,72.82,5.91,.82,i,24),e.tube(0,0,73.29,4.52,.21,l,24);for(let p=0;p<6;p++)a(0,0,0,[0,0,p*Z/6],()=>{e.barrel(0,3.5,[[73,1.31],[73.85,.91],[75.124,1.18],[76.1,1.46],[76.08,1.29],[74.1,.72]],r,14)});for(const p of[-1,1])c(p)}const v2=j(423,1576,1681),x2=new M0().setFromEuler(new _a(-.47,-.724,.124,"YXZ"));function b2(o,e){const t=new D0;t.position.copy(v2),t.quaternion.copy(x2),o.add(t);const a=new e0(3.7,3245),s=new e0(6.9,875),f=new e0(2.5),u=new e0(1.92,9299),m=new e0(1.26,838),l=be(a,s,f,u,m),r=d0(84521),i=14013385,n=10065808,c=7961986,p=3355194,h=11824163,b=1118745,d=[-1,1],v=Z*.25;for(const k of d)for(const x of d)a.box(0,k*1.55,x*1.53,126,.19,.17,n);for(let k=0;k<36;k++){const x=(k-17.5)*3.5;for(const S of d){const R=(k%2*2-1)*1.54;a.beam([x-1.75,R,1.53*S],[x+1.75,-R,1.53*S],.122,i),a.beam([x-1.75,1.55*S,R],[x+1.75,1.55*S,-R],.131,c),a.box(x-1.75,0,1.53*S,.17,3.23,.16,i),k%3===0&&a.box(x-1.69,S*1.55,0,.32,.23,3.44,i)}if(k<2||k>33)continue;const z=k%2?1:-1;s.box(x,.24*z,0,3.37,1.24,1.74,p),r()<.69&&(u.box(x-.19,.71*z,1.06,2.94,1.47,.96,r()>.25?i:c),a.box(x-.08,.56*z,1.573,1.04,.88,.17,n),a.box(x+.79,.56*z,1.65,.79,.66,.23,p)),a.hose([[x-1.68,1.63,.97],[x-1.13,2.17,1.4],[x+1.22,1.92,1.55],[x+1.71,1.63,1]],.082,k%6?i:h)}for(const k of d){for(const[x,z]of[42.5,59].entries())l(z*k,0,0,[.737,x?.4:1.468,k*.004],()=>{a.tube(0,0,0,1.54,5.9,p,16,[0,v,0]);for(const S of d){a.tube(0,S*2.45,0,1.18,1.83,i,20,[v,0,0]),a.tube(0,S*3.18,0,.86,.77,h,20,[v,0,0]),a.box(0,S*17.95,0,.162,28.9,.2,c);const R=x?k:-k;a.box(0,S*3.79,R*.56,1.84,.71,.54,p),u.box(-.393,S*3.78,R*.822,.93,.67,.18,n);for(const D of d)a.hose([[D*.29,S*1.74,R*.79],[D*.66,S*2.61,R*1.49],[D*.68,S*3.37,R*1.22],[D*.56,S*3.74,R*.724]],.083,D===k?h:b,6,10),a.box(D*.15,S*18.044,R*.114,.061,28.58,.054,D===k?h:c);for(let D=0;D<28;D++){const E=S*(4.04+D),P=D%2?1:-1;a.beam([.192*P,E,R*.069],[-.192*P,E+S,R*.069],.046,D%5?c:h,.049),D%4===0&&a.box(0,E,R*.106,.481,.102,.082,D%12?n:p)}for(const D of d)a.beam([.223*D,S*4,-.17],[.223*D,S*32.28,-.17],.058,i),a.beam([.223*D,S*4,-.17],[6.89*D,S*32.28,-.17],.018,p);a.box(0,S*32.43,0,13.7,.22,.32,i);for(const D of d){const E=D*3.72;s.box(E,S*3.947,0,6.52,.76,.72,s0(c,r(.78,1.17))),a.box(E+3.12*D,S*18.36,0,.062,28.1,.09,h),a.box(E+3.214*D,S*18.34,0,.048,28.11,.051,n);for(let P=0;P<14;P++){const _=(5.415+P*1.998)*S,B=Math.sin(P*.73)*.074+.023*(P%2);f.box(E,_,B,6.09,1.944,.032,s0(x?3483952:3683140,r(.7,1.19)),[Math.cos(P*.73)*.026,0,0]),a.box(E,_-.97*S,B,6.18,.046,.059,P%7?7555108:h),a.box(E+3.134*D,_-.81*S,B*.5,.244,.17,.116,P%4===0?n:h),a.box(E-3.031*D,_-.76*S,B,.117,.405,.061,P%3===0?c:h)}}}});for(let x=-1;x<=1;x++){const z=k*(22.4+5.14*x);a.tube(z,1.497,.34,.684,4.62,n,12,[0,v,0]);for(const S of d)a.tube(z+S*1.87,1.497,.34,.777,.394,c,12,[0,v,0]),a.hose([[z+1.91*S,.83,.34],[z+1.91*S,1.03,1.31],[z+1.81*S,2.88,1.47],[z+1.89*S,3.52,1.17]],.075,i);l(z,1.53,.37,[3.784+x*.014+k*.046,.21*k+.064*x,.049*k],()=>{a.box(0,-11.45,0,.16,22.73,.12,p);for(let S=0;S<7;S++){const R=-1.978-S*3.113,D=.042*Math.sin(S*1.41+k*.47)+.057*(S%2),E=(S%2?.03:-.037)+.0019*x;m.coat(()=>m.box(0,R,D,4.89,2.995,.077,s0(S%2?16185074:15922422,r(.987,1.024)),[E,0,0]));for(const P of d){a.box(P*2.384,R,D,.076,3.045,.14,i),a.box(P*2.23,R+1.535,D,.21,.13,.179,p),a.box(P*1.62,R+1.524,D,.38,.14,.129,c);for(let _=0;_<3;_++)a.box((.235+_*.934)*P,R,D-.074,.038,2.899,.06,n,[E,0,0])}a.box(0,R-1.4975,D,4.84,.061,.132,p)}})}for(let x=0;x<5;x++)a.tube(k*(33.4+x*.56),0,0,2.29-.39*(x%2),.47,x%2?p:n,18,[0,v,0]);for(let x=0;x<11;x++){const z=x*Z/11,S=2.12*Math.sin(z),R=2.12*Math.cos(z);u.box(k*34.54,S,R,1.79,.687,.493,x%4?c:i,[z,0,0]),a.hose([[k*32.63,S*.61,R*.61],[k*33.17,S,R],[k*35.83,S,R],[k*36.39,S*.71,R*.74]],.072,x%4?i:h,5,7)}}function g(k,x,z=!1){const S=k*.5,R=x;s.barrel(0,0,[[-S,x*.67],[-S+.4,x*.86],[-S+1,x],[S-1,x],[S-.41,x*.86],[S,x*.67]],z?n:i,28,!0);const D=Math.max(1,Math.round((k-2)/1.42));ya(m,R+.047,-S+1,S-1,z?12827313:12304323,D);for(const E of d){for(const[P,_,B,L]of[[.02,.67,.42,p],[.23,.76,.14,n],[.88,1.03,.217,c],[1.2,1.087,.086,i]])a.tube(0,0,(S-P)*E,_*x,B,L,24);a.tube(0,0,(S+.19)*E,.579*x,.221,n,24),a.tube(0,0,(S+.32)*E,.468*x,.086,b,24),a.tube(0,0,(S+.357)*E,.391*x,.11,c,24)}for(let E=0;E<12;E++){const P=E*Z/12;l(0,0,0,[0,0,P],()=>{const _=x+.118;a.box(0,_,0,E%4===0?.228:.061,.088,k-1.8,E%3?c:i);for(let B=0;B<3;B++){const L=r(-.65,.65)*(S-1);if(E%2===0){const I=r(.24,.59);s.box(.16,_+.12,L,.47,I,.72,B===0?n:i),a.box(.16,_+.11+I*.51,L,.264,.042,.4,B%2?h:p)}else a.hose([[-.27,_,L-.51],[-.27,_+.17,L-.43],[-.27,_+.17,L+.43],[-.27,_,L+.51]],.036,r()<.07?h:i,5,5)}})}}l(0,-1,4,[-v,0,0],()=>g(13,2.48)),l(0,12.36,4,[-v,0,0],()=>g(12.7,2.13,!0)),l(0,-14,4,[v,0,0],()=>g(11.865,2.15,!0)),l(0,-6.3,8.1,[0,0,0],()=>g(6.64,1.89)),l(-8.4,-6,4,[0,v,0],()=>g(12.4,2.09)),l(7.52,-6,4,[0,v,0],()=>g(10.88,1.99,!0)),l(0,8.1,-2.1,[0,0,0],()=>g(8.85,1.81));for(const k of d){for(let x=0;x<7;x++){const z=k*(2.2+x*1.89);u.box(z,1.99,.16,1.81,r(1.1,1.82),2.11,x===6?h:n),s.box(z-.41,3.08,.6,.688,.54,.862,p),a.beam([z,1.65,1.33],[z+.62,3.16,1.34],.123,i)}l(0,22.26,3.86,[0,0,.1],()=>{a.box(k*7.32,0,0,.12,3.81,.12,n);for(let x=0;x<5;x++)f.box((x*2.13+2.1)*k,0,0,2.071,3.76,.09,3687256)})}for(let k=0;k<27;k++){const x=-18+k*1.38,z=r(1.8,2.39),S=(k%2===0?1:-1)*z,R=r(.47,1.36);u.box(S,x,3.1,r(.71,1.17),R,r(1.18,2.41),k%7===0?h:n),s.box(S,x,1.89,.89,R*.82,.61,k%4===0?p:i),a.hose([[S-.2,x-.8,1.71],[S-.64,x,1.33],[S-.78,x+.96,1.48],[S-.38,x+1.37,1.89]],.045,k%4===0?h:c),k%3===0&&a.tube(S+.31,x,1.54,.372,.66,p,12)}for(const k of[-36,-22,-4,6,18,31]){s.box(k,.81,-2.2,2.32,2.47,1.244,i);for(let x=0;x<5;x++)a.tube(k-.92+x*.45,.82,-2.96,.18,.53,x%3===0?n:p,9);a.tube(k,1.96,-2.43,.45,1.24,p,14,[v,0,0]),a.tube(k,3.74,-2.43,.048,3.57,b,8,[v,0,0])}a.beam([2,2,3],[6,8,6],.39,i,.39,9),a.beam([6,8,6],[4,13,9],.39,i,.39,9);for(const k of[[2,2,3],[6,8,6],[4,13,9]])a.tube(...k,.48,.84,n,16);l(-15.7,-6,4,[0,-v,.17],()=>{s.barrel(0,0,[[-1.7,1.71],[-1.27,1.71],[-.56,.836],[.13,.89],[.55,1.87],[3.6,1.91],[4.73,1.54],[5.06,1.33]],p,24,!0),u.barrel(0,0,[[.38,1.81],[.79,1.936],[1.47,2.01],[2.9,2.09],[3.14,1.97]],i,26);for(let k=0;k<18;k++)l(0,0,0,[0,0,k*Z/18],()=>{const x=2.017+r(.012,.058);if(a.tube(0,x,1.91,.047,2.56,k%3?n:h,6),k%2===0&&(u.box(.41,x-.029,1.42,.62,.235,.486,k%3?i:c),a.tube(.385,x+.1,3.62,.147,1.09,n,10)),k===4||k===13){a.tube(0,2.179,1.991,.427,1.549,p,10,[v,0,0]),a.box(0,5.12,1.991,.087,6,.097,n);for(let z=0;z<7;z++)f.box(0,3.23+z*.831,1.95,3.18,.8,.098,3356994)}})});for(const[k,x,z]of[[-22.8,2.83,1.86],[18,3.21,-2.3],[31.8,-2.07,1.27],[-7,-2.91,-1.41]]){a.box(k,x,z,5.19,.24,4.21,c);for(const S of d){a.beam([k-2.35,x,z+1.97*S],[k-.58,0,1.31*S],.174,n),a.beam([k+2.41,x,z+1.97*S],[k+.58,0,1.31*S],.174,i);for(let R=0;R<5;R++){const D=k+R*.98-1.96,E=z+S*.92,P=r(.6,2.67);u.box(D,x+.094+P/2,E,.934,P,1.72,r()<.18?h:i),a.tube(D,x+P+.21,E,.37,.4,c,9,[v,0,0]),a.hose([[D-.24,x+P+.19,E],[D-.23,x+P+.58,E],[D+.187,x+P+.62,E],[D+.2,x+P+.11,E]],.056,i,5,6),R%3===0&&a.box(D,x+P,E+S,.54,.721,.295,p)}}}const y=[[-5,1.1,-1.51],[-7.4,5.1,-4.32],[-1.3,9.47,-4.89],[7,8.75,-2.14],[11,5.47,-.11]];for(let k=1;k<y.length;k++){const x=y[k-1],z=y[k];a.beam(x,z,.37,i,.37,10),a.tube(...z,.63,.71,c,16),a.tube(z[0],z[1],z[2]+.39,.43,.14,h,12),a.tube(z[0],z[1],z[2]-.41,.43,.141,p,12)}a.hose(y.map(([k,x,z])=>[k,x+.164,z+.214]),.071,c,6,28);for(let k=0;k<3;k++)l([11.5,-14,-8][k],[5,3.88,-9][k],3,[k*.216-.17,-.28+k*.39,0],()=>{a.box(0,-1.35,-1.23,.39,3.16,.51,p),s.barrel(0,0,[[-.415,.5],[-.29,.87],[.044,1.362],[.32,1.61]],i,22),u.barrel(0,0,[[.32,1.61],[.202,1.45],[.043,1.156],[-.218,.511],[-.277,.025]],n,22,!0),a.tube(0,0,.433,.041,1.46,i),a.tube(0,0,1.058,.16,.25,p)});l(0,21.82,4,[-v,0,0],()=>{s.barrel(0,0,[[-3.31,1.42],[-2.58,1.88],[-2.06,1.916],[-1.74,1.91],[-1.53,1.34],[.76,1.31],[1.49,1.78],[2.37,1.56],[2.73,.947]],c,28,!0);for(let k=0;k<8;k++){a.tube(0,0,-1.52+k*.301,1.43+.066*(k%2),.127,k%3?n:i,22);const x=Z*k/8;l(1.57*Math.cos(x),1.57*Math.sin(x),-.21,[0,0,x],()=>{u.barrel(0,0,[[-.912,.095],[-.82,.268],[-.59,.355],[.69,.351],[.925,.151]],k%3?i:p,9,!0),a.tube(.322,0,0,.058,2.977,k%4?n:h,6)})}}),l(0,29.412,4,[-v,0,.104],()=>{s.barrel(0,0,[[-5.036,.85],[-4.659,.949],[-3.41,.945],[-3.095,1.374],[-2.28,1.73],[1.19,1.754],[1.81,1.19],[2.83,1.146],[3.28,1.529],[5.831,1.51],[6.519,.824]],p,24,!0);for(let k=0;k<12;k++){const x=Z*k/12;l(0,0,0,[0,0,x],()=>{const z=k%7===0?h:k%5?i:n;u.box(0,1.74,-.591,.887,.21,3.472,z),a.box(-.386,1.895,-.591,.044,.089,3.57,c),a.hose([[-.31,1.026,-3.66],[-.27,1.943,-2.314],[-.23,1.964,1.11],[-.299,1.257,2.17]],.065,n,5,7),a.tube(0,1.49,4.736,.12,2.68,k%2?c:p,6),k%3===0&&a.tube(0,1.411,6.13,.184,.61,n,10)})}for(const k of d){a.box(k*5.11,0,-2.53,8.62,.13,.126,i);for(let x=0;x<5;x++)f.box(k*(2.5+x*1.57),0,-2.47,1.53,.092,2.617,3622755,[.18,0,0]);a.tube(k*1.157,0,4.43,.199,1.06,n,10,[0,v,0])}a.tube(0,0,6.49,.762,.514,p,20),a.tube(0,0,6.71,.587,.21,b,16)});for(let k=0;k<22;k++){const x=3.31*(k-10.34),z=k%5?n:i;if(Math.abs(x)<4.9||k===3||k===19)continue;const S=-1.76-r(0,.26),R=r(-.53,.22);u.box(x,R,S,3.11,1.83,.489,z);for(let D=0;D<3;D++){const E=x-1.058+D*.989;a.box(E,R,S-.263,.864,1.53,.092,k%4&&D?z:c),(k+D)%4===0&&s.box(E,R-.41,S-.29,.668,.58,.166,p),a.hose([[E-.31,R-.71,S-.25],[E-.296,R+.225,S-.461],[E+.236,R+.272,S-.47],[E+.269,R-1.113,S-.137]],.037,D===1?h:i,5,6)}for(let D=0;D<3;D++){const E=-1.247-.179*D;a.beam([x-1.68,E,-1.755],[x+1.68,E,-1.755],.104,D%2?i:c,.104,6)}k%3===0&&(a.tube(x,-2.11,-1.86,.373,1.34,i,13,[v,0,0]),a.tube(x,-2.87,-1.86,.44,.314,c,13,[v,0,0]),a.tube(x,-3.28,-1.86,.032,1.389,p,6,[v,0,0]))}for(const[k,x,z]of[[6.912,-5.828,1.373],[-11.62,-5.92,1.197],[1.57,1.1,1.46]]){s.barrel(k,x,[[-3.23,.76*z],[-2.98,.98*z],[-1.711,z],[-1.13,.79*z],[1.179,.774*z],[2.16,1.071*z],[3.68,z]],i,22,!0);for(let S=0;S<4;S++)a.tube(k,x,-2.913+S*.415,z+.07,.142,S===2?p:n,22);a.tube(k,x,-3.231,.71*z,.093,c,22),a.tube(k,x,-3.302,.489*z,.084,b,22);for(let S=0;S<6;S++){const R=Z*S/6;a.tube(k+Math.sin(R)*z,x+Math.cos(R)*z,.311,.093,4.31,n,8)}}for(const k of d){const x=[9*k,-2.82,-1.81],z=[14*k,-5.52,-3.51],S=[15.01*k,-10.1,-1.88];a.beam(x,z,.33,i,.33,9),a.beam(z,S,.27,i,.27,9);for(const R of[x,z,S])a.tube(...R,.458,.79,c,12),a.tube(R[0],R[1],R[2]-.44,.366,.13,n,12);a.hose([x,[11*k,-4.37,-2.53],[14.21*k,-5.581,-3.49],[14.81*k,-8.29,-2.87],S],.072,h)}for(const k of d){const x=k<0?.74:.39;for(let S=0;S<10;S++){const R=k*(4.4+3.16*S),D=-2.9+.103*Math.cos(S*3.14);if(!(S===7&&k<0)){u.box(R,x,D,3.052,1.364,.57,s0(i,r(.78,1.06)),[0,.02*k,.011]);for(const E of d){const P=x+.64*E;a.box(R,P,D-.304,3.065,.062,.095,S%4?n:c),a.box(R+1.29*E,x,D-.313,.046,1.392,.068,i),a.box(R+.62*E,P+.107*E,D-.313,.46,.19,.133,p)}if(S%3!==1&&a.hose([[R-1.21,x-.6,D-.34],[R-.92,x-.94,D-.71],[R-.49,x-1.2,D-.49],[R+.13,x-1.51,D+.24]],.062,S%2?n:h,6,7),S%4===2){s.box(R,x+.29,D-.434,1.04,.64,.36,c);for(let E=0;E<6;E++)a.box(R-.4+.16*E,x+.29,D-.626,.039,.48,.09,i)}}}const z=k*(k<0?11.71:8.82);l(z,-.19,-3.29,[0,k*.13,-k*.091],()=>{for(const S of d){const R=1.53*S;a.box(0,R,.262,3.78,.136,.24,n),a.beam([S*1.82,-1.52,.31],[S*1.82,1.52,.31],.16,c);const D=-.474;l(S*.86,0,D,[v,0,0],()=>{u.barrel(0,0,[[-1.5,.19],[-1.361,.443],[-1.2,.614],[-.921,.704],[.948,.704],[1.23,.6],[1.403,.37],[1.47,.21]],S<0?i:n,18,!0);for(const E of d)a.tube(0,0,E*.84,.729,.129,c,18),a.tube(0,0,E*1.556,.24,.236,p,12),a.tube(0,0,E*1.711,.162,.132,h,10)}),a.hose([[S*.86,1.7,D],[S*.86,2.08,D-.1],[S*1.34,2.21,D+.08],[S*2.12,1.98,.17],[S*2.73,1.52,.78]],.089,i,7,8)}})}for(const k of d){for(const[x,z]of[13.9,21.4,31.4,48.2].entries())l(z*k,1.34,1.76,[0,0,0],()=>{const S=r(.061,.416),R=x===2?13024942:i;a.box(0,0,-.076,4.51,.22,.46,c);for(const E of d)a.beam([E*1.95,-1.69,-.22],[E*1.95,.58,.33],.129,n),a.tube(E*1.71,-.48,.613,.076,1.97,p,7,[v,0,0]),a.box(E*1.72,-1.28,.586,.34,.29,.348,R);u.box(-.47,-.48,S,1.77,1.39,.63,R,[.033,-.061,.024]),s.box(.99,-.6,.123,1.04,1.23,.719,c);const D=x===3?.38:.463;s.tube(.86,D,.176,.422,1.41,p,16,[0,v,0]);for(let E=0;E<4;E++){const P=.336+.331*E;a.tube(P,D,.176,.454,.068,E===2?h:n,14,[0,v,0]),a.tube(P,-.77,.486,.107,.27,E===0?b:i,8)}for(let E=0;E<2;E++){const P=.194*E;a.hose([[.331+P,-.77,.61],[.236+P,-1.16,.931],[-.59,-1.29-P,1.04],[-1.27,-1.37-P,.839],[-1.611,-1.62,.366],[-2.12,-1.52,-.229]],.067,E?p:i,6,9),a.hose([[.61+P,.68,.23],[.34,.86+P,.37],[-.57,.628+P,.719],[-1.811,.113,.623],[-2.37,-.633-P,.873],[-2.566,-1.29-P,-.28]],.062,E?h:n,6,9)}k===1&&x===0||x===3||l(-.487,.36,S+.21,[.278,-.169,.049],()=>{a.tube(0,0,0,.138,1.862,p,12,[0,v,0]),u.box(0,.572,.117,1.65,1.061,.087,R);for(const E of d)a.box(E*.671,.572,.04,.087,1.061,.083,n);a.tube(.13,1.084,.084,.062,1.813,h,9,[0,v,0])})});for(let x=0;x<3;x++){const z=[];for(let S=0;S<16;S++)z.push([k*(5+S*2.14),-1.61-x*.148-(S%3===0?0:.29+.18*Math.sin(S*.76)),1.637+.125*Math.sin(S*.71+x)]);a.hose(z,.089,x===2?c:x?i:p,6,36);for(let S=0;S<=5;S++)a.box((5+6.42*S)*k,-1.778,1.68,.177,.616,.271,n)}}const w=[[30,-.38,1.62],[32,-7.21,6.11],[36.7,-15.23,10.18],[31,-19.6,15.6],[27.25,-21.64,17.68],[25.55,-23.33,17.89]];for(let k=1;k<w.length;k++){const x=j(...w[k-1]),z=j(...w[k]),S=z.clone().sub(x),R=S.length();S.normalize();const D=new M0().setFromUnitVectors(j(0,0,1),S);l(...x.toArray(),D,()=>{a.tube(0,0,R*.5,.256,R,p,14),u.barrel(0,0,[[.25,.277],[.48,.359],[R-.45,.361],[R-.24,.278]],i,14);for(const E of[.085,.143,.78,.924])a.tube(0,0,E*R,.37,.071,E>.8?b:n,16);for(const E of[-.35,.35])a.hose([[E,0,.32],[E*1.5,.05,.78],[E*1.27,0,R*.5],[E*1.21,.18,R-.85],[E,.19,R-.25]],.054,c,6,9)}),l(...z.toArray(),[.18,k*.371,.11],()=>{u.tube(0,0,0,.649,.931,i,16);for(const E of d)a.tube(0,0,E*.48,.552,.137,c,16),a.tube(0,0,E*.568,.377,.092,p,16),a.tube(0,0,E*.627,.254,.031,h,12),u.box(.47,.07,.21*E,.634,.643,.393,i);a.hose([[.24,.43,.36],[.36,.75,.51],[-.42,.567,.72],[-.64,.18,.36]],.075,b,6,9)})}a.tube(25.52,-23.88,17.88,.571,.84,p,16,[1.571,0,0]),u.tube(25.52,-24.22,17.88,.482,.48,i,16,[1.571,0,0]);const M=j(.068,-.762,.644).normalize(),A=j(1,0,0).projectOnPlane(M).normalize(),T=new M0().setFromRotationMatrix(new F0().makeBasis(A.clone().cross(M),A,M));l(25,-27,16,T,()=>{const k=j(.128,.128,.128);for(const x of[a,u,f])x.m.scale(k);zn({place:l,film:u,cells:f},a)}),yl(l,m,a,u,s);for(const[k,x]of[[s,e.hull],[a,e.rail],[f,e.cells],[u,e.foil],[m,e.shields??e.hull]])k.mesh(t,x);return t}const Lo=13947333,Es=16250346,Oe=3158068,He=11119012,Fo=14260298;function e1(o,e){const t=new e0(14),a=new e0(19.4),s=be(t,a,o,e);function f(l,r,i,n,c,p=[0,0,0],h=!1,b=1){const d=c*.5,v=b>1?32:b?16:10;s(l,r,i,p,()=>{t.barrel(0,0,[[-d,.47*n],[-d+.19*n,.797*n],[-d+.62*n,n],[d-.64*n,n],[d-.21*n,.806*n],[d,.46*n]],(g,y)=>g===2?h?Fo:Es:y%3?He:Lo,v,!0);for(const g of[-1,1]){const y=g*(d-.56*n);o.barrel(0,0,[[y-.069*n,n*1.012],[y+.069*n,1.012*n]],Oe,v),o.tube(0,0,g*d,n*.472,n*.224,He,v),o.tube(0,0,g*(d+.13*n),n*.379,.109*n,Oe,v)}if(b===2){const g=Math.sin(l*4.17+r*13.27+i*3.1),y=.196*g*d,w=(A,T,k)=>o.barrel(0,0,[[A-T,n*1.002],[A-T*.71,n*1.019],[A+T*.73,n*1.019],[A+T,n*1.002]],k,32);w(y,.022*n,He),w(y-.042*n,.009*n,Oe);const M=h?12158802:12500408;for(const[A,T]of[-1,1].entries()){const k=T*(d-n*.96);w(k,.04*n,Oe),w(k+T*.063*n,.019*n,M),o.tube(0,0,(d+.193*n)*T,.238*n,.025*n,Fo,16),o.tube(0,0,(d+.224*n)*T,.149*n,.051*n,Oe,16)}for(let A=0;A<3;A++){const T=g*.23+A*Z/3-.19;s(0,0,0,[0,0,T],()=>{o.box(-n*.134,n*1.059,0,n*.028,n*.041,2*d-n*1.76,Lo);for(const x of[-1,1]){const z=x*.061*n,S=d-.87*n;o.hose([[z,1.048*n,-S],[z,n*1.044,y],[z,n*1.053,S],[z+x*.058*n,1.007*n,d-.331*n],[z*2.51,.681*n,d-.047*n],[z*2.73,.355*n,d+.245*n],[z*1.35,.172*n,d+.213*n]],n*(x<0?.029:.019),x<0?He:Fo,6,11),o.box(0,n*1.037,x*S,n*.373,.116*n,.135*n,He),o.box(.034*n,n*1.101,x*S,n*.179,.06*n,.078*n,Oe)}if(A===2==g<.4)return;const k=y-.39*n;o.box(.16*n,n*1.039,k,n*.363,n*.239,n*.46,Oe),t.box(.181*n,n*1.173,k,n*.342,n*.157,n*.391,M,[.06,.025,.073]);for(let x=0;x<3;x++)o.tube(.106*n+x*.079*n,1.253*n,k,.028*n,.046*n,x===0?Fo:Oe,8,[Math.PI*.5,0,0])})}}if(b)for(let g=0;g<4;g++){const y=(g+.41)*Z/4;s(0,0,0,[0,0,y],()=>{o.box(0,.989*n,0,n*.061,n*.106,c-n*1.12,g===1?Fo:He),o.box(.159*n,1.036*n,0,.067*n,.043*n,c-n*1.206,Lo);for(const w of[-1,1])o.box(.132*n,1.006*n,w*d*.59,.226*n,.111*n,.077*n,Oe);g===1&&(o.box(0,n,0,n*.454,n*.22,n*.704,He),o.box(0,n*1.124,0,n*.337,n*.047,n*.51,Oe),e.box(0,n*1.171,-.1*n,.207*n,n*.043,.069*n,s0(16767417,1.63)))})}})}function u(l,r,i,n,c,p,h=!1){s(l,r,i,n,()=>{const b=c*.431;o.tube(0,0,0,.019*c,p*1.09,Lo,8,[Math.PI/2,0,0]);const d=h?5:8;for(const g of[-1,1]){const y=g*c*.268;for(let w=0;w<d;w++){const M=p*((w+.5)/d-.5);(h?o:a).box(y,M,0,b,p/d-.005*p,c*.008,h?w===2?He:Es:w%3?8469787:6634015),o.box(y,M-p/d*.5,0,b+.114*c,.009*c,.015*c,He)}for(const w of[-1,1])o.box(y+w*b*.5,0,0,c*.009,p,c*.017,Lo)}const v=-.56*p;o.tube(0,v,0,c*.049,c*.16,He,8,[Math.PI/2,0,0])})}function m(l,r){t.mesh(l,r.foil||r.rail),a.mesh(l,r.cells||r.hull)}return{vessel:f,array:u,finish:m,place:s,film:t,cells:a}}const z0=10263700,l0=6843761,y1=1514274,A0=4343372,Pe=2567734,Mt=12762800,it=10763802,Da=s0(8247807,4),qe=s0(16773589,4.6),Kt=s0(16744487,5),Ho=s0(16722437,7.5);function g2(o,e,{position:t,rotation:a,scale:s=1,seed:f=92,detail:u=1}){const m=new D0;m.position.set(...t),m.rotation.set(...a,"YXZ"),m.scale.setScalar(s),o.add(m);const l=new e0(66),r=new e0(42),i=new e0,n=new e0,c=e1(r,i),p=d0(f),h=be(l,r,i),b=()=>s0(z0,p(.57,1.24)),d=()=>s0(l0,p(.35,1.3)),v=(w,M,A,T,k,x,z)=>l.fair([[A-x/2,T/2,M,M+k,.16,w],[A+x/2,T/2,M,M+k,.16,w]],z);function g(w,M,A,T,k){r.box(w,M+T*.14*k,A,6,T*.28,6,l0),r.box(w,M+T*.6*k,A,1.55,T*.797,1.6,z0);for(let x=2;x<5;x++)r.box(w,M+k*x*T*.134,A,p(3,8),1.33,p(3,9),A0);i.box(w,M+k*T,A,2.25,2.17,2.22,Ho)}l.fair([[-1640,16,-16,14],[-1603,57,-30,22],[-1370,88,-36,34],[-981,107,-43,48],[-630,134,-55,59],[-358,153,-68,63],[-76,159,-68,63],[-12,120,-54,50]],Pe),l.fair([[-1636,31,-8,22],[-1590,62,-6,36],[-1273,91,-6,49],[-780,128,-6,73],[-394,162,-6,82],[-114,169,-6,74],[-59,127,-14,69]],(w,M)=>M===0||M===4?A0:z0),l.fair([[-1580,34,-34,-18],[-1262,79,-52,-16],[-817,124,-76,-16],[-397,149,-92,-16],[-103,156,-85,-16],[-38,114,-56,-19]],l0),l.fair([[-1344,22,-49,-34],[-704,68,-105,-49],[-402,87,-114,-41],[-264,76,-92,-50]],(w,M)=>M===6?A0:l0);const y=[[-1600,63,33],[-1438,81,41],[-1270,96,51],[-1115,108,55],[-985,119,64],[-841,129,70],[-677,142,80],[-515,155,86],[-375,169,90],[-238,174,84],[-104,172,82]];for(let w=1;w<y.length;w++){const[M,A,T]=y[w-1],[k,x,z]=y[w],S=k-M,R=(M+k)/2,D=(A+x)/2,E=(T+z)/2;l.fair([[M+3,A,-2,T,.25],[k-5,x,-2,z,.25]],(P,_)=>_===0||_===4?l0:w%3?z0:Mt,.431,20,1),l.fair([[M+9,A*.96,-T,-22,.33],[k-7,x*.96,-z,-22,.33]],(P,_)=>_===6?l0:w%3?z0:l0,.514,20,1);for(const P of[-1,1]){h(P*D,0,R,[0,P*Math.atan((x-A)/S),0],()=>{const _=w===8||w===3;for(let B=0;B<4;B++){let L=(B-1.5)*S*.25;if(r.box(3*P,E*.414,L,7,E*.51,S*.25-1.8,_&&B<2?it:b()),r.box(-.008*D*P,-E*.56-4,L,8,E*.31,S*.25-2.2,b()),r.box(6*P,8,L,6,10,S*.25-3,d()),r.box(7*P,17,L,3.3,4.5,S*.25-2,Pe),B%2===0&&(r.box(8*P,19,L,4,3.4,S*.19,A0),r.box(7*P,E*.41,L,8,10,9,l0)),u)for(let I=0;I<9;I++){let O=L+p(-1,1)*S*.118;r.box(P*p(-5,1),p(-18,-6),O,p(5,17),p(2,9),p(2,12),d()),p()<.53&&i.box(P*9,p(-18,-7),O,1.2,1.2,p(1.3,4.8),p()>.5?qe:Kt)}for(let I=0;I<6;I++)p()>.19&&i.box(P*8.6,16.51,L+(I-2.5)*3.8,.66,1.28,p(.9,2.61),p()>.23?qe:Da);B%2&&i.box(P*8.2,-25,L,1.43,1.38,16,Da)}for(const B of[-1,1])r.box(-2*P,B*E*.47-4,M-R+4,23,E*.65,7,A0),r.box(7*P,B*E*.47-4,M-R+4,6,E*.57,3,z0);if(w%2===1){r.box(6*P,-11,0,19,19,68,A0),r.box(15.7*P,-11,0,2,14.8,61,y1),i.box(17*P,-4.1,0,1.67,1.23,61,qe),i.box(17*P,-17.6,0,1.67,.97,61,Kt);for(let B=-3;B<=3;B++)i.box(P*17,-14,B*7,.72,.79,1.23,qe);for(const B of[-1,1])r.box(16*P,-11,B*31,3,14,2.54,l0)}i.box(P*8,5.2,S*.405,2.43,2.25,3.4,Ho)});for(let _=0;_<(u?21:6);_++){let B=p(.07,.7)*D*P,L=R+p(-.47,.47)*S;r.box(B,E+p(-1,4),L,p(5,24),p(4,12),p(9,47),b()),r.box(B,-E-p(-2,4),L,p(4,18),p(3,16),p(13,58),d())}for(const _ of[-1,1])for(let B=0;B<3;B++)r.box(P*(D*.49+B*6),_*(E+9),R,4,4,S-7,B%2?l0:A0);w%3===0&&g(P*D*.64,-E+1,R,p(24,58),-1)}}l.fair([[-1186,27,28,68],[-829,54,53,109],[-502,104,43,131],[-304,107,68,134],[-171,74,49,85]],l0);for(let w=0;w<5;w++){const M=183-22*w,A=333-44*w,T=104+w*15;v(-15,T,-421,M,18,A,w%2?l0:z0);for(const k of[-1,1]){r.box(k*(M/2+1)-15,T+6,-421,4,6,A-16,y1);for(let x=0;x<31;x++)p()<.85&&i.box(k*(M/2+3.15)-15,T+7,-421+(x-15)*((A-24)/31),.84,1.62,p(2,5),qe);for(let x=0;x<8;x++)r.box(k*M*.44-15,T+14,-421+p(-.42,.42)*A,19,p(5,19),p(12,45),d())}}v(-18,174,-414,106,19,81,l0),v(-18,192,-414,128,7,92,Mt),i.box(-18,190,-372,109,2.56,1.1,qe);for(let w=0;w<16;w++)g(p(-67,30),196,p(-444,-381),p(12,65),1);for(let w=0;w<13;w++)g(p(-31,31),94,-615-w*34,p(23,55),1);for(let w=0;w<12;w++){const M=-701-w*54;r.box(0,59,M,18,53,38,w===5?it:l0)}l.fair([[-214,159,-81,72],[-123,164,-94,81],[-37,150,-82,79],[-16,125,-66,62]],A0,.537,24,2),l.fair([[-87,49,17,72],[-37,59,8,79],[-15,42,21,73]],l0,.606,20,2),r.box(0,58,-13.6,79,24,3,l0);for(const w of[-1,1])for(let M=0;M<3;M++)r.hose([[w*(17+M*6),67,-114],[w*(31+M*6),82,-75],[w*(42+M*5),73,-27],[w*(62+M*5),51,-13],[w*(61+M*4),26,-24]],1.92,M===1?Mt:Pe,7,10),r.box(w*(39+M*3),37,-14,4.1,9,4,z0);for(let w=0;w<13;w++){let M=w*5-30;r.box(M,-57,-12,3.4,17,10,Pe),w%3!==0&&i.box(M,-51,-6.8,1.52,1.48,1.6,qe)}for(const w of[-1,1]){for(let M=0;M<31;M++){let A=w*p(5,146);r.box(A,p(-81,-70),-26,p(3,11),p(2,16),p(6,38),d()),M%3===0&&i.box(A,-74,-4,2.63,1.12,1.33,Kt)}for(let M=0;M<7;M++){let A=w*(116+6*M);r.beam([A,-76,-104],[A,-23,-25],3.13,M%3===0?Mt:l0,5,7),r.box(A,-7,-21,3.6,36,7.21,M%4?Pe:Ps(M))}}for(const w of[-1,1]){for(let A=0;A<3;A++){const T=w*(A<2?91:30),k=A===0?37:A===1?-41:-4,x=A===0?37:A===1?32:25;h(T,k,A===2?-11:A===1?9:0,[0,0,0],()=>{r.barrel(0,0,[[-127,x*1.3],[-47,x*1.28],[-28,x*1.18],[-19,x*.99],[6,x],[12,x*.85],[13,x*.704],[-4,x*.597]],(z,S)=>z===1||z===4?z0:S%4?A0:Ps(S),24,!1),M1(n,T,k,A===2?1:A===1?21:12,x*.718,A===2?13:19,!1,A===1?.52:A===0?.76:.31);for(let z=0;z<4;z++){let S=-23+6.2*z;r.barrel(0,0,[[S,x*1.03],[S+1,x*1.064],[S+2.4,x*1.067]],z===0?z0:z===1?Pe:l0,22)}r.barrel(0,0,[[11,x*.709],[14,x*.787],[12,x*.842]],(z,S)=>S%3?A0:l0,48,!1),r.barrel(0,0,[[11,x*.711],[14.2,x*.736],[15.1,x*.802]],Pe,48),r.barrel(0,0,[[5,x*.699],[8.89,x*.713],[9.84,x*.729]],z0,48);for(let z=0;z<12;z++){const S=Z*(z+.44)/12;h(0,0,0,[0,0,S],()=>{if(r.box(.827*x,0,11.6,3.7,.178*x,5.27,z%3?A0:l0,[0,-.217,0]),r.box(.821*x,0,14.11,1.93,.121*x,1.32,z%5?l0:z0),A===2)return;const R=x*1.12;r.box(R,0,-19.88,5.86,7.11,6.87,A0),r.tube(R,0,-8.31,1.19,19.77,z0,8),z%2===0&&r.hose([[x*.98,0,4],[x*1.148,0,-7],[R+3.7,.2,-22],[R+7.4,1.1,-42],[R+4.7,6.76,-57]],1.39,z%3?l0:it,6,8)})}for(let z=0;z<24;z++){const S=z*Z/24;r.box(Math.cos(S)*x,Math.sin(S)*x,-5,3.54,4.1,21,z%3===0?z0:l0,[0,0,S]),z%2===0&&r.beam([Math.cos(S)*x,Math.sin(S)*x,3],[Math.cos(S)*x*.795,Math.sin(S)*x*.795,13],2.3,A0,2.61,6)}})}const M=152*w;for(const A of[-1,1]){const T=A===1?46:-48;l.fair([[-718,8,T*.52-7,T*.52+10,0,M*.84],[-525,24,T-19,T+18,0,M*.97],[-418,36,T-32,T+27,0,M],[-238,43,T-36,T+39,0,M*1.036],[-165,45,T-31,T+34,0,M],[-74,34,T-29,T+25,0,M*.963],[-30,23,T-18,T+17,0,M*.934]],(x,z)=>x===3&&z===2?it:z===0||z===4?l0:x===5?A0:z0,.798,20,2);for(let x=0;x<8;x++){const z=-481+x*52.2,S=35+11*Math.sin(.14+.445*x),R=(152+4*Math.sin(x*.46))*w;r.barrel(R,T,[[z,S*.95,S*.763],[z+4,S*1.016,S*.851],[z+8,S*1.016,S*.851],[z+10,S*.941,S*.755]],x===4?it:x%3?A0:Mt,16),r.box(w*(S+149),T+A*3,z+4,7,18,7,x%2?Pe:l0),x%2&&i.box(w*(S+153),T+A*3,z+4,1.8,1.7,3.17,qe)}for(let x=0;x<3;x++){const z=A*(x*3+9);r.hose([[w*137,T,-567],[w*186,T+z,-416],[w*198,T+z,-254],[w*188,T+z,-112],[w*152,T+z,-45]],1.37,x===2?it:z0,6,13)}r.barrel(142*w,T,[[-75,19],[-32,20],[-19,18],[-9,16],[-7,13]],A0,18,!0),r.tube(142*w,T,-6,12.3,3,y1,18),r.barrel(142*w,T,[[-5.1,8.34],[-1.4,9.22],[-.78,8.78],[-.86,6.51],[-4.3,6.3]],l0,24),i.tube(142*w,T,-3.64,5.64,1.29,s0(16762524,2.04),24);for(let x=-2;x<=2;x++)r.box(142*w,T+x*2.127,-1.17,13,.781,1.79,A0,[.434,0,0]);const k=[[158,-499],[183,-408],[193,-310],[199,-236],[190,-165],[176,-98],[162,-47]];for(let x=1;x<k.length;x++){const[z,S]=k[x],[R,D]=k[x-1],E=T+A*23.7;for(let P=0;P<2;P++)r.beam([(R+P*2.37)*w,E+P*A*2.9,D],[(z+P*2.37)*w,E+P*A*2.9,S],P?.89:1.48,P?Mt:l0);r.beam([(z-13)*w,E-3*A,S],[(z+4)*w,E+3*A,S],3.76,l0),r.box((z+2.9)*w,E,S,4.97,8.37,6.84,x%2?Pe:l0);for(let P=0;P<3;P++)r.box((z+5.7)*w,E-2.14+2.14*P,S,1.3,.78,5.9,z0)}}for(let A=0;A<9;A++){const T=-497+A*46;r.box(161*w,0,T,38,17,41,Pe),r.beam([174*w,-36,T-16],[202*w,28,T+11],6,l0,7),r.beam([181*w,31,T-18],[202*w,-26,T+12],3,z0,4),A%2===0&&i.box(181*w,0,T,3,1.87,23,Kt);for(let k=0;k<4;k++)r.box(183*w,-6+k*3,T-13,4,1.3,7,l0)}c.vessel(184*w,0,-217,10.33,246,[0,0,0],!0,2),c.vessel(169*w,0,-67,13.29,98,[0,0,0],!1,2);for(let A=0;A<5;A++){const T=-1186+A*152,k=w*(106+A*10.7);c.vessel(k,33+A*5,T,10+A*1.27,114,[0,w*.105,0],A===2,A%2),c.vessel(k-w*14,-48-A*6,T+18,10,121,[0,w*.1,0],!1,0)}}if(u){const w=ot(512,192,(M,A,T)=>{M.font="bold 153px Helvetica Neue, Arial",M.fillStyle="white",M.fillText("A  61",4,151);for(let k=0;k<3;k++)M.fillRect(A-112+k*24,44,14,108);M.clearRect(0,94,512,4)});Bs(m,e,[0,58,-11.96],[73,0,0],[0,26,0],w,Mt)}return n.mesh(m,e.arc||e.lights,!1),c.finish(m,e),l.mesh(m,e.hull),r.mesh(m,e.rail),i.mesh(m,e.lights,!1),m}function Ps(o){return o%3===0?2435376:5789528}function y2(o,e,t,a,s=1,f=65){const u=new D0;o.add(u),u.position.set(...t),u.rotation.set(...a,"YXZ"),u.scale.setScalar(s);const m=new e0(76),l=new e0(48),r=new e0,i=new e0,n=d0(f),c=e1(l,r),p=be(m,l,r,c.film,c.cells),h=()=>s0(l0,n(.46,1.32));m.fair([[-487,37,-24,11],[-342,53,-55,51],[-122,72,-66,57],[222,106,-81,75],[477,89,-54,49],[535,62,-34,27]],A0),m.fair([[-341,37,-55,-33],[-92,43,-81,-41],[56,52,-111,-49],[169,58,-121,-68],[319,79,-70,-45]],l0),m.fair([[-521,20,3,36],[-131,55,24,63],[140,73,45,93],[334,65,36,88],[471,52,39,55]],z0);for(const b of[-1,1]){m.fair([[-737,11,-6,7,.23,24*b],[-675,23,-19,22,.3,34*b],[-448,33,-43,41,.47,39*b],[-287,43,-47,51,.39,56*b],[-182,36,-23,16,.2,58*b]],(v,g)=>g%2?z0:l0);for(let v=0;v<7;v++){let g=-666+v*45,y=b*(57+v*4);l.box(y,0,g,6,16,42,A0);for(let w=0;w<14;w++)n()<.56&&r.box(y+b*4,n(-5,4),g+3*w-20,1.8,1.8,n(1,3),n()<.6?Kt:qe);l.box(y-b*3,14,g,7,8,43,v===3?it:l0)}l.tube(b*28,-1,-750,1.42,137,z0,8),l.tube(b*41,-4,-711,3.16,96,Pe,8);const d=[[-378,69,32],[-281,91,43],[-232,98,55],[-79,113,67],[94,146,77],[164,161,82],[304,165,87],[379,141,72],[458,113,51]];for(let v=1;v<d.length;v++){const[g,y,w]=d[v-1],[M,A,T]=d[v],k=(g+M)/2,x=(y+A)/2,z=(w+T)/2,S=M-g;for(const R of[-1,1])m.fair([[g+2,y*.323,R<0?-w:8,R<0?-8:w,.27,y*.677*b],[M-2,A*.323,R<0?-T:10,R<0?-8:T,.28,A*.677*b]],(D,E)=>E===0||E===4?A0:v===2?it:E%2?z0:l0,.708,16,1);p(b*x,0,k,[0,b*Math.atan((A-y)/S),0],()=>{l.box(-6*b,0,0,15,22,S+5,y1),l.box(1*b,-9,0,4,4,S,l0);for(let R=0;R<Math.floor(S/3);R++)n()<.65&&r.box(2*b,n(-4,5),R*3-S/2,1.6,1.94,n(1.2,3.1),n()<.35?Kt:qe);for(let R=0;R<13;R++){let D=n(-39,-12)*b,E=n(.84,1.06)*z,P=n(-.46,.46)*S;l.box(D,E,P,n(4,14),n(6,19),n(6,32),h()),l.box(D,-E,P,n(4,16),n(2,13),n(6,32),h())}for(let R=0;R<4;R++){let D=(R-1.5)*S*.25;l.box(2*b,z*.39,D,9,n(9,25),S*.237,h()),l.box(2*b,-z*.42,D,8,n(7,15),S*.228,h()),n()<.42&&r.box(6.6*b,.38*z,D,1.4,2,S*.19,Da)}v%2&&r.box(5*b,-22,0,4.5,3.1,4.1,Ho)})}p(b*117,-4,348,[0,0,0],()=>{m.fair([[-253,18,-10,24],[-164,44,-35,48],[-87,52,-51,61],[102,53,-44,47],[168,36,-41,32]],(v,g)=>v===1?z0:g%2?l0:A0);for(let v=0;v<6;v++){const g=-102+v*41,y=3+Math.sin(v*.48)*3;l.barrel(0,y,[[g-19,49,45],[g-14,56,51],[g+13,56,51],[g+17,49,45]],v===2?it:v%4?z0:Mt,18)}l.barrel(0,0,[[130,44],[179,43],[196,51],[226,48],[231,38],[226,33],[182,31]],A0,24),M1(i,b*117,-4,578,36,36,!1,.82),c.vessel(b*44,30,-10,13,213,[0,0,0],!1),c.vessel(b*44,-23,-31,15,177,[0,0,0],!0);for(let v=0;v<14;v++)l.tube(39*Math.cos(v*.449),39*Math.sin(v*.449),151,6.2,96,h(),8)});for(let v=0;v<21;v++){const g=b*n(7,68),y=n(-323,397),w=n(56,88);l.box(g,w,y,n(4,19),n(7,26),n(10,54),h()),l.box(g,-w,y,n(2,15),n(6,17),n(7,38),h())}for(const v of[103,205,290,370,403,-120]){const g=n(49,97);l.box(36*b,-82-g*.48,v,2.8,g,3.2,A0),r.box(36*b,-82-g,v,2.8,2.9,3.1,Ho)}m.tube(b*35,3,493,37,98,A0,12),M1(i,b*35,3,565,31,20,!1,.4)}for(let b=0;b<7;b++){const d=169+b*11,v=359-b*46,g=96+b*12,y=72-b*7.5;m.fair([[d-v*.63,y*.37,g-11,g+2],[d-v*.4,y,g-12,g+8],[d+v*.41,y,g-11,g+8],[d+v*.52,y*.45,g-10,g+3]],b%2?A0:z0,.512,12,1);for(const w of[-1,1])for(let M=0;M<v/6;M++)n()<.52&&r.box(w*(73-b*7.5),97+b*12,d-v/2+M*6,1.31,1.84,n(1.8,4),b%3===0?Kt:qe)}m.box(0,182,234,108,14,70,l0),m.box(0,195,236,120,11,63,z0);for(let b=0;b<23;b++){let d=n(-36,36),v=n(15,91),g=n(214,267);l.box(d,199+v*.5,g,n(1.1,4.79),v,n(1,6),l0),b%5===0&&r.box(d,199+v,g,3,3,3,Ho)}for(const b of[-1,1]){m.fair([[-564,7,-34,-24,0,b*21],[-295,18,-72,-31,0,b*69],[-83,26,-97,-50,0,b*85],[91,19,-110,-46,0,b*96],[254,11,-82,-61,0,b*102]],z0,.74,16);for(let d=0;d<5;d++){const v=-198+83*d;c.vessel(b*(72+d*7),52+d*10,v,10.41,77,[0,b*.061,0],d===1,0),l.beam([b*67,69,v],[b*(87+d*8),70+d*9,v],6.3,l0)}l.hose([[b*81,-75,76],[b*131,-104,204],[b*154,-78,328],[b*141,-53,386]],4.17,l0,7,16)}return i.mesh(u,e.arc||e.lights,!1),c.finish(u,e),m.mesh(u,e.hull),l.mesh(u,e.rail),r.mesh(u,e.lights,!1),u}function w2(o){const e=new D0,t=new e0(69),a=new e0,s=d0(3491),f=2303275,u=4343627,m=8882310,l=12368041,r=9913643,i=s0(16723205,2.8),n=s0(10608895,4.7),c=s0(16761972,4),p=e1(t,a);for(const h of[-1,1]){t.box(h*112,0,0,57,133,2231,u);for(const b of[-1,1])t.box(h*156,b*58,0,13,13,2241,m),t.box(h*77,b*58,0,13,13,2241,m);for(let b=0;b<23;b++){const d=b*96-1056;t.box(h*116,0,d,113,159,35,b%3===0?r:u),t.box(h*160,0,d,33,61,65,f),a.box(h*177,0,d,3.4,5,46,b%5?n:c),t.beam([h*157,-58,d],[h*157,58,d+79],9,u,12);for(let v=0;v<8;v++)t.box(s(59,166)*h,80,s(-41,42)+d,s(5,22),s(6,49),s(22,46),b%4?m:u);if(b%3===0){const v=176+59*Math.sin(b*1.4+h),g=-68-v*.5,y=[0,9,18].includes(b)?2:b===6||b===15?1:3;t.beam([h*128,-39,d],[h*143,-57-v,d],11,u,18),t.beam([h*121,-63,d-71],[h*144,g-31,d],8,m);for(let w=0;w<y;w++){const M=h*(122+w*43),A=v-21*w;p.vessel(M,g+8*w,d,21.5,A,[Math.PI*.5,0,0],b%4===0&&w===0,0),t.tube(M,g+8*w-A/2-4,d,9,9,m,10,[Math.PI*.5,0,0]),w===0&&a.box(M,g-A/2-9,d,4.1,2.7,3.6,i),t.box(M,g+39,d,45,9,42,u),t.box(M,g-34,d,45,5.5,43,b===0?r:m)}if(b===0||b===9||b===18){const w=b===9?-1:1;p.array(h*146,-v-267,d+51*w,[.15,h*.471,3.22],187,309,b===9),t.beam([h*142,-v-27,d],[h*146,-v-108,d+51*w],10,l)}}(b===3||b===15||b===21)&&(p.vessel(197*h,47,d,29,212,[0,0,0],!1,1),t.beam([161*h,22,d],[202*h,48,d],12,m),t.hose([[165*h,51,d+46],[219*h,98,d+29],[236*h,61,d-46],[182*h,19,d-135]],4.61,u,6,11))}for(let b=0;b<4;b++){const d=-876+b*579;t.box(h*104,249,d,66,463,85,u),p.vessel(104*h,328,d-69,37,266,[1.571,0,0],b===1,0),p.vessel(h*151,150,d+43,23.4,174,[1.57,0,0],!1,0);for(const v of[-1,1]){const g=b%2===0?1:-1;(h===g||v>0)&&p.array(h*(321+v*89),344,d+49,[.87,.245*h,.175*h],142,185,b%2===0),t.beam([h*105,399,d],[h*218,266,d+v*17],8,u,11)}for(let v=0;v<11;v++)t.box(h*96,99+34*v,d,91,22,103,v%3?m:u),a.box(h*143,106+34*v,d,3,3,67,v%3?c:i);for(let v=0;v<8;v++){const g=s(34,177),y=h*s(83,142),w=d+s(-32,32);t.box(y,470+g/2,w,s(2,8),g,4,u),v%3===0&&a.box(y,470+g,w,4,4,4,i)}t.beam([h*139,88,d],[h*414,281,d],33,u),t.box(h*312,264,d,342,26,69,m);for(let v=0;v<5;v++){const g=h*(174+v*69);t.box(g,254,d,58,48,63,v%3?u:r),v%3&&a.box(g,226,d,25,3,18,v%2?c:n);for(const y of[-1,1])t.beam([h*129,436,d+y*21],[g,277,d+y*23],3,m)}}}t.box(0,0,0,179,89,2204,f);for(let h=0;h<4;h++){let b=h*554-864;t.box(0,212,b,89,77,245,u);for(let d=0;d<14;d++){const v=d*Z/14;t.tube(Math.sin(v)*62,219+Math.cos(v)*62,b,14,312,s0(l,s(.3,1)),8)}}return p.finish(e,o),t.mesh(e,o.hull),a.mesh(e,o.lights,!1),e}function M2(o,e,t,a){const s=w2(e);function f(u,m,l,r=1){const i=u.clone();return i.position.set(...m),i.rotation.set(...l,"YXZ"),i.scale.setScalar(r),o.add(i),i}f(s,[5960,1574,-5340],[.156,-.267,-.39]),f(t,[5677,1817,-5437],[.156,-.267,-.39],.62),f(t,[574,2509,-6961],[-.082,-1.45,-.14],.89),f(s,[788,683,1900],[-.034,.906,.242],.84),f(a,[-366,814,2553],[-.055,-2.285,.219],.73),f(t,[-2552,-572,269],[.045,.47,-.224],.93),f(s,[-2301,-1160,-974],[-.031,.219,-.42],.74)}const Xe=1579809,T0=3158841,h0=7369589,H0=10328977,kt=13222830,u0=5001559,me=12876578,ft=9978408,et=s0(16724228,6),Je=s0(16766617,5),Ko=s0(9887487,6),Qt=s0(16743195,4);function k2(o,e){const t=new D0;t.position.set(-1024,69,-1256),t.rotation.set(.08,-.12,-.13,"YXZ"),o.add(t);const a=new e0(51),s=new e0(28),f=new e0,u=be(a,s,f),m=d0(443),l=d0(217);for(const r of[-223,302]){a.box(0,r,-74,158,92,2466,T0);for(let i=0;i<39;i++){const n=1023-i*60;a.box(64,r,n,67,105,56,i%5?h0:ft);for(let c=0;c<3;c++)s.box(93,r-32+c*26,n,23,9,47,u0);f.box(106,r,n,2.85,3.3,39,i%4?Je:et)}}for(let r=0;r<6;r++){const i=804-r*381;u(0,0,i,[0,0,0],()=>{a.box(0,76,0,114,881,173,u0);for(let n=0;n<42;n++){const c=l(-241,465);s.box(l(41,62),c,l(-64,67),l(5,31),l(13,68),l(6,64),s0(u0,l(.46,1.37)))}for(let n=0;n<6;n++)s.box(62,44,63-n*24,9,746,9,n%4?h0:me),s.box(-32+n*13,44,87,8,708,10,u0);for(let n=0;n<11;n++){const c=61*n-261;s.box(30,c,0,94,22,190,T0),s.box(15,c,94,57,9,9,h0);for(let p=0;p<7;p++)f.box(p*7-2,c,99,3,1.36,2,p%3?Je:Ko);f.box(77,c,0,3.5,2.76,61,n%4?Je:Qt)}for(const n of[-1,1]){const c=n===-1?-278:498,p=m(409,631);for(const h of[-1,1]){const b=p+(h<0?-18:0);s.box(b/2,c-38,h*39,b,15,15,h0),s.box(b/2,c+38,h*39,b,14,14,H0);for(let d=0;d<12;d++){const v=d*b/12,g=v+b/12,y=d%2?1:-1;s.beam([v,c+36*y,h*39],[g,c-36*y,h*39],4.2,u0),d%2===0&&s.box(g,c,h*39,6,73,6,h0)}s.beam([20,c-n*146,h*36],[240,c,h*36],26,u0,37)}a.box(p*.48,c,0,p,32,49,T0);for(let h=0;h<13;h++){const b=(h+.5)*p/13;s.box(b,c+n*32,0,p/13-1.71,27,88,h%5===2?me:u0),f.box(b,c-n*46,0,9,3.4,44,h%5===3?Qt:Ko),s.box(b,c-n*44,0,29,5,83,h0)}u(p,c,0,[0,0,0],()=>{a.hull([[-59,18,-28,28,.33,-7],[-44,38,-52,53,.293,-9],[42,38,-52,53,.28,-9],[57,26,-41,44,.33,-7]],(b,d)=>d===-1?u0:d===2||d===6?T0:b%2?ft:h0);const h=45+r%3*16;s.box(3,-n*h,0,31,75,63,T0);for(let b=0;b<6;b++)s.box(9,-n*(h+27),b*10-25,29,9,8,h0),s.box(19,-n*h,b*9-24,4,42,4,b%3?u0:me);s.box(9,-n*(h+39),0,37,14,74,u0);for(const b of[-1,1]){f.box(23,-n*(h+43),b*36,4.3,4,4,et);for(let d=0;d<3;d++)s.box(-19+d*13,n*3,b*54,9,68,12,d%2?h0:T0),s.box(-19+d*13,n*12,b*61,7,18,3,u0),f.box(-19+d*13,n*16,b*62.5,4,.98,2,Je);s.box(-12,-n*28,60*b,47,12,9,h0),s.box(-12,-n*28,65*b,45,8,3,Xe);for(let d=0;d<12;d++)(d+r)%5&&f.box(d*3.29-30,-28*n,67*b,2.43,1.55,1.5,d%4?Je:Qt);for(let d=0;d<3;d++)s.box(27,n*(16*d-14),b*28,13,9,18,T0),s.box(34,n*(16*d-14),b*28,4,5,13,h0)}s.box(29,0,0,5,56,37,Xe);for(let b=0;b<9;b++)s.box(32,-24+b*6,0,6,3,36,u0,[0,0,.35]);s.box(-27,n*56,0,28,17,48,h0),s.box(-28,n*70,0,8,31,25,u0),s.box(-29,n*84,3,2,53,2,H0),f.box(-29,n*111,3,2.82,3,2.51,et)});for(let h=0;h<4;h++){const b=m(36,198),d=m(329,552);s.beam([0,c+n*m(127,182),h*17-24],[b+d*.34,c,h*17-24],2.2,u0)}}})}return a.mesh(t,e.hull),s.mesh(t,e.rail),f.mesh(t,e.lights,!1),t}function S2(o,e){const t=new D0;t.position.set(-376,-32,-429),t.rotation.set(.09,.326,.193,"YXZ"),o.add(t);const a=new e0(27),s=new e0(24),f=new e0,u=d0(174),m=be(a,s,f),l=e1(s,f);a.box(0,0,0,89,692,89,Xe);for(let i=0;i<9;i++){const n=-287+i*68;a.box(-17,n,5,92,65,99,i%3===2?u0:h0),a.box(36,n,-24,33,58,82,i===3||i===6?me:u0),a.box(24,n,42,26,63,37,i%4?T0:ft);for(let c=0;c<7;c++)s.box(30,n+4*c-15,60,12,1.8,6,h0),c===2&&f.box(32,n+4*c-15,63.31,5,.81,1,Je);for(let c=0;c<19;c++)s.box(46+u(-2,7),n+u(-27,27),u(-58,39),u(4,17),u(3,11),u(4,26),s0(u0,u(.43,1.66)));s.box(61,n-9,-27,8,48,56,Xe);for(let c=0;c<11;c++)s.box(66,n-26+c*3.8,-27,5,2.45,54,h0,[0,0,.39]);s.box(57,n+22,-12,23,11,83,i%3===0?me:u0),s.box(68.6,n+22,-15,.71,5,62,Xe);for(let c=0;c<13;c++)u()>.17&&f.box(69,n+22,-43+c*4.46,.94,1.53,u(.82,3.83),c%6?Je:Qt);for(const c of[43,50,55]){s.tube(c,n,34-(c-43)*.63,2.11,70,c===43?me:h0,9,[Math.PI/2,0,0]);for(const p of[-1,1])s.tube(c,n+29*p,34-(c-43)*.63,2.8,3,Xe,8,[Math.PI/2,0,0])}for(let c=0;c<12;c++){const p=u(-41,3),h=u(3,19);s.box(p,n+u(-30,30),u(53,57),h,u(5,21),5,u()>.5?u0:h0)}s.box(16,n-31,58,96,5.1,7.4,T0),s.box(44,n-31,60,26,3.2,8,Xe),f.box(44,n-31,64.21,18,1.43,.92,Ko),f.box(66,n-30,27,2.1,2,2,et)}a.box(24,-14,63,58,101,9.8,u0),a.box(26,-15,68,50,91,2.2,T0),a.box(47,-15,69,4,91,1.4,me);for(let i=0;i<9;i++)s.box(47,-54+9*i,70,4.4,1.6,.36,Xe,[0,0,.47]);const r=ot(512,768,i=>{i.fillStyle="white",i.font="bold 67px Arial",i.fillText("D O C K",21,103),i.font="900 422px Helvetica Neue, Arial",i.fillText("03",0,487,482),i.clearRect(2,307,490,12),i.fillRect(17,531,437,9),i.font="bold 32px monospace",i.fillText("M E R I D I A N",23,595);for(let n=0;n<12;n++)i.fillRect(20+n*18,672,8,38);for(let n=0;n<2200;n++)i.clearRect(u(0,512),u(0,768),u(.5,6),u(1,7))});Bs(t,e,[21,-14,69.43],[43,0,0],[0,68,0],r,kt);for(const i of[-6,18]){for(const n of[74,87])s.box(n,0,i,2.5,627,3,u0);for(let n=-12;n<12;n++)s.beam([75,n*25,i],[88,n*25+26,i],1.66,H0),s.box(81,n*25,i,16,2.1,3,T0),n%3===2&&f.box(88,n*25,i,1.4,1.52,1.27,et)}for(const i of[-159,147,255,-307])m(66,i,0,[0,0,-.11],()=>{a.box(24,0,0,51,41,79,u0),a.box(39,0,0,34,34,82,T0);for(let n=0;n<7;n++)s.box(40,n*4-12,41,22,2.1,3,h0);s.box(55,0,0,10,45,74,me);for(let n=0;n<7;n++)s.box(60,n*5-15,0,3,3,70,T0);for(const n of[-1,1])f.box(59,n*19,36,3.6,3,3.56,et)});m(126,250,44,[.42,.404,0],()=>{a.box(0,0,-2,24,34,6,T0);for(let i=0;i<5;i++)for(let n=0;n<3;n++)s.tube(7*(n-1),6*(i-2),2,3,4,h0,8),f.tube(7*(n-1),6*(i-2),4.3,2.31,.7,s0(12507903,18),12)});for(let i=0;i<6;i++){let n=u(54,76),c=u(13,36),p=u(42,97),h=u(127,223);for(let b=0;b<16;b++){const d=v=>[n+Math.sin(Math.PI*v/16)*p,h-v*19,c-4*Math.sin(v*.28)];s.beam(d(b),d(b+1),u(.41,1.05),T0)}}for(const[i,n]of[-244,-165,-91,40,109,187,276].entries()){const c=i%2?42:72;for(const b of[-1,1])s.box(c,n+b*14,84,28.7,1.28,21,u0),s.beam([c-8,n+b*14,96],[c+7,n+b*14,97],.82,H0);s.beam([28,n-26,52],[c,n-19,87],3.7,h0),s.beam([32,n+23,55],[c,n+26,83],3.5,u0);const p=[54,60,52,56,58,51,60][i];l.vessel(c,n,84,12.7,p,[1.571,0,0],i===2||i===5,2);const h=n+p*.5+6.54;s.box(c+4.3,h,78.7,36,1.24,21,T0);for(let b=0;b<9;b++)s.box(c-11.7+b*3.98,h-.71,84.2,.61,1.23,17,h0),b%2===0&&s.tube(c-11.7+b*3.98,h+2.6,90.8,.208,4.82,b===0?me:kt,6,[1.571,0,0]);for(const b of[2.4,4.76])s.tube(c+4.3,h+b,90.8,.191,32.41,H0,6,[0,1.571,0]);s.hose([[c-18,h-9,74],[c-16,h-5,96],[c-11,h-.32,99.4],[c-4,h+1,93],[c+3,h+2,83]],.534,i%2?me:ft,6,10),i%3!==1&&(s.box(c+7.31,h+2.93,83.2,8.54,5.21,7.13,H0),s.box(c+6.97,h+3.45,86.9,6.81,2.2,.92,T0),s.box(c+11.31,h+6.4,83.4,1.27,4.51,1.07,h0),f.box(c+11.31,h+8.81,83.4,.921,.511,.92,i===0?Je:et)),i%2===0&&l.vessel(c+14,n-8,88,7.7,34,[1.571,0,0],!1,0);for(let b=0;b<3;b++)s.hose([[c-9,n-24,87],[c+11,n-35,101+b*2],[c+24,n-23,87+b],[c+31,n+1,44+b],[53,n+8,26+b]],.68+b*.16,b===1?me:T0,6,10)}for(let i=0;i<3;i++)l.vessel(112,140+i*12,46,5,41,[0,1.571,0],i===1,0),l.vessel(108,-166+i*11,43,4.5,46,[0,1.571,0],!1,0);return m2(l,s,f),l.finish(t,e),a.mesh(t,e.hull),s.mesh(t,e.rail),f.mesh(t,e.lights,!1),t}function z2(o,e){const t=new D0;o.add(t),t.position.set(1640,562,-2610),t.rotation.set(-.21,.072,-.227,"YXZ");const a=new e0(62),s=new e0(41),f=new e0,u=e1(s,f),m=be(a,s,f,u.film,u.cells),l=d0(9127),r=56,i=603,n=Z/r;for(let c=0;c<r;c++)m(0,0,0,[0,0,c*n],()=>{const p=c%7===0;for(const d of[-1,1]){a.box(0,i,d*42,69.2,44,42,u0),a.box(0,i+13,d*52,68.69,13,36,c%3===0?ft:h0),s.box(0,i+21,d*65,69,6,14,H0),s.box(0,i-16,d*63,66.2,6,9,T0),s.box(0,i-22,d*40,65.4,14,42,c%7===2?me:h0),s.box(0,i-30,d*34,66,7,11,Xe),c%4!==0&&f.box(0,i-34,d*37,c%5===0?18:39,1.22,2.64,c%7?s0(13033196,3.3):Qt);for(let v=0;v<11;v++)l()<.72&&f.box(v*5.66-28,i-16.6,68.1*d,l(2,4.8),1.67,2,l()<.53?Je:Ko)}for(let d=0;d<4;d++)s.beam([-34+d*17,i-6,-32],[-17+d*17,i+5,32],3,h0),s.box(d*17-24,i+19,0,3,5,68,T0);for(let d=0;d<11;d++){const v=l(-32,32),g=l(-68,68),y=l(6,35);s.box(v,i+18+y*.5,g,l(3,18),y,l(12,49),l()>.42?u0:h0),d%4===0&&(s.box(v,i+19+y,g,3.6,27,4,T0),f.box(v,i+34+y,g,2.41,2.46,2.5,et))}for(let d=0;d<4;d++){const v=l(-28,28);s.box(v,i+1,65,l(3,17),l(12,32),l(8,17),l()>.14?u0:H0)}const h=Math.floor(c/7),b=c%7;if(!p&&b!==[5,2,3,5,0,4,2,4][h]&&!(h===4&&b>3)){const d=h===1||h===6?97:86,v=b===1||b===6?58:64.1,g=b===1||b===6?19:32,y=[14012861,12040889,8619908,12830659,9475222][(h+b)%5];if(a.hull([[63,v*.494,i-g,i+42,.102],[d-9,v*.5,i-g+2,i+36,.146],[d,v*.469,i-g+7,i+32,.16]],y),s.box(0,i+10,d+.6,v*.98,4.8,2.7,u0),s.box(0,i+26,d+1,v*.92,6,2.26,b===3?me:14606293),b===4||b===2){s.box(-6,i-4,d+1,31,14,3.01,T0);for(let w=0;w<4;w++)s.box(-18+w*8.3,i-4,d+3.72,4.69,11,2.7,H0)}s.beam([-25,i+50,35],[-26,i+29,d],4.2,kt),s.beam([25,i+50,35],[26,i+29,d],4.2,kt)}if(p){a.box(0,i+8,0,57,116,162,u0),a.box(0,i-12,0,48,89,182,h0),a.box(0,i+17,83,37,104,25,ft);for(let v=0;v<8;v++)s.box(0,i+v*8,96,42,3,5,T0);for(const v of[-1,1])s.beam([v*9,73,0],[v*15,i-38,0],10,u0,20),s.beam([v*8,101,107],[v*15,i-39,32],2.43,H0),s.beam([v*8,99,-115],[v*15,i-39,-36],3.18,h0),s.box(v*17,i/2,0,5,452,8,kt);for(let v=0;v<16;v++)s.beam([v%2?12:-12,105+v*28,0],[v%2?-12:12,133+v*28,0],3,h0),v%3===2&&f.box(0,105+v*28,10,4,4,4,Qt);u.place(0,i,0,[0,0,0],()=>{if(c===7||c===35||c===42||c===0){const v=c===0||c===35,g=v?236:341,y=v?97:123,w=v?126:44,M=v?117:134,A=v?-.237:.073,T=v?-.711:.27;for(const k of[-1,1]){s.beam([0,0,w*.43],[k*201,M,w],8.4,H0,7),s.beam([0,M-6,w-44],[k*218,M,w],6.24,h0),s.beam([0,M,w],[k*218,M,w],10,kt);const x=k*(v?145:179),z=g*.54,S=[x+Math.sin(T)*Math.sin(A)*z,M+Math.cos(A)*z,w+Math.cos(T)*Math.sin(A)*z];u.array(...S,[A,T+k*.05,0],y,g,v),s.tube(x,M,w,12,27,T0,10,[0,Math.PI/2,0]),s.tube(x+k*9,M,w,13,5,H0,10,[0,Math.PI/2,0])}}u.vessel(0,69,44,19,99,[1.57,0,0],c%3===0,1),u.vessel(9,21,101,14,71,[1.57,0,0],!1,0);for(const v of[-1,1])s.beam([0,96,-12],[v*86,108,-2],6.4,H0,5),s.beam([0,46,0],[v*72,106,0],2.8,h0),u.array(v*71,173,-4,[.49,v*.551,.01],46,115,c%3===0)});const d=c%14===0?1:-1;for(const[v,g]of[185,327,467].entries()){const y=d*(g*.105-5),w=[111,151,90][v];s.tube(0,g,y,18,w,v===1?9869713:12631732,12,[1.471*d,0,0]);for(const M of[-1,1])s.tube(0,g+M*w*.42,y+M*w*.042*d,19,4.4,u0,12,[1.471*d,0,0]);s.box(0,g,y+19*d,7,w*.66,8,v===1?ft:H0,[.099*d,0,0])}s.box(0,i+87,0,31,99,82,H0),s.box(0,i+137,0,14,122,31,u0),s.box(0,i+188,0,3,156,4,H0),f.box(0,i+268,0,4,5,5,et)}else c%2===0&&(s.box(0,i,0,16,63,149,u0),f.box(0,i-22,76,4,3,6,Qt))});a.barrel(0,0,[[-373,54],[-332,87],[-161,58],[-137,91],[-76,120],[82,117],[145,91],[173,61],[212,59],[249,31]],(c,p)=>c===2||c===7?ft:p%3?u0:h0,36,!0);for(let c=0;c<32;c++)m(0,0,0,[0,0,Z*c/32],()=>{s.box(0,118,0,16,12,130,c%5===0?ft:u0),s.box(0,77,135,8,12,61,h0),s.box(0,59,182,8,12,81,Xe),f.box(0,94,139,c%4===0?4:9,1.7,5,Je),f.box(0,124,24,8,2.2,23,Ko)});a.barrel(0,0,[[212,46],[225,62],[237,62],[246,47]],h0,32,!0),s.tube(0,0,278,16,100,u0,16),s.tube(0,0,351,4,127,H0,12),f.tube(0,0,416,4.32,7,et,12);for(let c=0;c<12;c++)u.place(0,0,0,[0,0,c*Z/12],()=>{u.vessel(0,117,27,14,125,[0,0,0],c===1||c===4,0),u.vessel(0,72,172,10,66,[0,0,0],!1,0)});for(const[c,p]of[[.53,3],[1.89,2],[3.35,3],[5.73,1]])m(0,0,0,[0,0,c],()=>{for(let h=0;h<p;h++){const b=(h-.5*(p-1))*38;s.box(b,121,43,34,29,146,H0),s.box(b,122,126,33,31,54,h===0?kt:h0),s.box(b,138,42,35,8,164,12238005),s.box(b,128,152,23,21,7,T0),s.tube(b,128,159,8,13,H0,9),s.beam([b,81,197],[b,136,98],4,kt)}});return u.finish(t,e),a.mesh(t,e.hull),s.mesh(t,e.rail),f.mesh(t,e.lights,!1),t}function A2(o,e){return{dock:k2(o,e),tower:S2(o,e),wheel:z2(o,e)}}function T2(o){const e=new D0,{dock:t,tower:a,wheel:s}=A2(e,o),f=g2(e,o,{position:[-479,194,-850],rotation:[-.011,-.231,-.099]}),u=y2(e,o,[1845,-639,-2710],[.201,1.13,-.083],1.04);M2(e,o,u,f);const m=b2(e,o);return e.updateMatrixWorld(!0),e.traverse(l=>{l.matrixAutoUpdate=!1,l.matrixWorldAutoUpdate=!1}),{station:e,dock:t,tower:a,wheel:s,docked:f,patrol:u,lab:m}}const h1=[[.016,1.846,-.011,.985,-4.143,21,4.355],[-.078,-1.81,.047,1.297,-3.515,21,1.9],[-1.201,3.141592653589793,0,1.153,-3.82,22,6.115],[-1.15,3.141592653589793,.035,1.132,-3.737,21,3.7],[.019,3.015,.182,1.393,-3.093,.707,.979],[-.043,3.257,-.037,1.475,-3.126,.676,.429]],R2=Xn.clone().invert(),O0=new _a(0,0,0,"YXZ"),De=new M0,Uo=new M0,ca=j(),We=j(),Bt=j(),p1=j(),C2=j(0,1.46,-3.15),qs=j(.176,.266,.508).add(At),Vo=j(),fa=new M0,js=new F0,D2=j(0,1,0),ho=o=>o*o*(3-2*o);function E2(o,e,t,a,s){const f=new M0,u=j(),m=j(),l=new M0;let r=!1,i=0,n=0,c=-1,p=0,h=0;const b=()=>{i=n=0,r=!1,c=-1,p=0};let d=!1,v=-1,g=!1,y=0,w=!1,M=0,A=0,T=1;const k=()=>t.battle?-.061+.082*n0.smoothstep(t.altitude,6500,23e3):-.136;function x(){b(),v=-1,g=!1,y=0,w=!!t.lens,w&&(d=!1),t.departed?f.copy(t.orientation).multiply(De.setFromEuler(O0.set(k(),0,0))):f.identity(),A=Number(t.departed),T=a.zoom=1,a.pitch=a.yaw=0,M=Number(d)}function z(){if(c>=0||r){r=!1,c=-1,a.pitch=a.yaw=0,a.zoom=1;return}v=-1,g=!1,w&&(M=1,t.lifting=!0),w=!1,d=!d,a.pitch=a.yaw=0,a.zoom=1}function S(R,D){a.inspection=!d&&!w,a.minZoom=v>=0?.42:void 0;const{position:E,orientation:P,velocity:_,boost:B,jolt:L,spin:I,kick:O,vector:C}=t,F=_.length(),q=92e-5+L*.024+B*.0027+.013*O+.009*t.heat,V=(Math.sin(D*.46)+Math.sin(D*.96)*.4)*.0065;e.position.copy(E),e.quaternion.copy(P),O0.set(V*.59,Math.cos(.61*D)*.003,V*1.47+I.y*.128-C.x*.047),e.quaternion.multiply(De.setFromEuler(O0)),M=P0(M+R*(d?1:-1)*1.32,0,1),A+=((t.departed?1:0)-A)*Ze(2.95,R),y=P0(y+R*(g?M<.21?.93:0:-1.41),0,1);const N=ho(y),$=g?n0.lerp(1,a.zoom,n0.smoothstep(y,.244,1)):a.zoom;T+=($-T)*Ze(9,R);const Q=ho(M);if(O0.set(k()+.029*O,0,-I.y*.074),De.setFromEuler(O0).slerp(R2,1-A).premultiply(P),t.bank){const X=t.battle?Math.sin(t.bank):t.bank;De.multiply(l.setFromAxisAngle(Bt.set(0,0,1),-X*(.59-.3*ho(M))))}f.slerp(De,Ze(t.battle?13:9,R)),o.quaternion.copy(f),N>0&&(O0.set(-.146,-1.73,0),o.quaternion.slerp(De.setFromEuler(O0).premultiply(e.quaternion),N)),O0.set(a.pitch,a.yaw,0),o.quaternion.multiply(De.setFromEuler(O0));const Y=Math.max(1,1.18/o.aspect),U=Math.min(1,T/.64),W=1-n0.smoothstep(U,.202,1);ca.set(-.69*C.x,6.04-.52*C.y+B*.28,29+B*1.02+O*5.85-.56*C.z).multiplyScalar(Math.max(T,.64)*Y).lerp(Bt.set(0,0,19.1*Y),W).applyQuaternion(o.quaternion),W>0&&ca.addScaledVector(Bt.set(0,1.395,-3.062).applyQuaternion(e.quaternion),W),o.position.copy(E).add(ca),t.range<2e4&&s(E,o.position),We.copy(C2);const J=P0(a.pitch,-.92,.85),o0=P0(a.yaw,-2.08,2.08),t0=J*.62,q0=.126*Math.cos(t0)-.11*Math.sin(t0);We.x-=Q*q0*Math.sin(o0),We.y+=Q*(.11*(Math.cos(t0)-1)+.126*Math.sin(t0)),We.z+=Q*(.126-q0*Math.cos(o0)),We.x-=.044*C.x+.021*I.y,We.y-=.031*C.y+.012*I.x,We.z+=.082*O-.042*C.z,We.applyQuaternion(e.quaternion).add(E),p1.set(0,1,0).applyQuaternion(e.quaternion),Bt.subVectors(o.position,We);const H=Bt.dot(p1);Bt.addScaledVector(p1,-H);const K=ho(P0((1-Q)/.22,0,1));o.position.copy(We).addScaledVector(Bt,(1-Q)*K).addScaledVector(p1,(1-Q)*H+Math.sin(Q*Math.PI)*1.72),O0.set(P0(a.pitch,-.92,.85)-.127+.019*O,P0(a.yaw,-2.08,2.08),0),Uo.setFromEuler(O0).premultiply(e.quaternion),o.quaternion.slerp(Uo,Q),O0.set(.35*q*Math.sin(42*D)+.002*Math.cos(.85*D),q*.29*Math.cos(36*D),q*.28*Math.cos(21*D)),o.quaternion.multiply(De.setFromEuler(O0));const G=n0.lerp(55,74*Math.sqrt(Math.max(.64,T)),Q);if(o.fov=P0(G+Math.min(8.8,F*.0085)+B*5.3+O*7.1,39,101),U<1&&(o.fov=n0.radToDeg(2*Math.atan(Math.tan(n0.degToRad(.5*o.fov))*n0.lerp(U,1,Q)))),w&&(o.position.copy(E),o.quaternion.copy(P).multiply(De.setFromEuler(O0.set(a.pitch,a.yaw,0))),o.fov=P0((t.lens||58)*T,5,110)),c>=0||p>0){const X=g1[c];if(X){const t1=X.h*C1(X);m.set(X.x,vn+.356,X.z),p===0&&(u.copy(m),h=t1);const xt=Ze(8.8,R);u.lerp(m,xt),h+=(t1-h)*xt}p=P0(p+R*(X?M>.84?1.85:0:-2.36),0,1);const a0=ho(p)*Q;m.copy(u),m.y+=.212*(1-n0.smoothstep(Math.abs(m.x),.05,.653));const p0=m.applyQuaternion(e.quaternion).add(E);o.position.lerp(p0,a0),l.setFromEuler(O0.set(-Math.PI/2+a.pitch,a.yaw,0)).premultiply(e.quaternion),o.quaternion.slerp(l,a0);const N0=Math.max(h,.2488/o.aspect),ae=n0.radToDeg(2*Math.atan(.5*T*N0/.356));o.fov=n0.lerp(o.fov,ae,a0)}if(i=P0(i+R*(r?M>.94&&p===0?1.72:0:-2.63),0,1),n=0,i>0){const X=ho(i)*Q;m.copy(qs),Vo.set(.068,.173,.017).add(At),js.lookAt(m,Vo,D2),l.setFromRotationMatrix(js).multiply(De.setFromEuler(O0.set(a.pitch,a.yaw,0))).premultiply(e.quaternion),m.y+=.12*(1-X),o.position.lerp(m.applyQuaternion(e.quaternion).add(E),X),o.quaternion.slerp(l,X),o.fov=n0.lerp(o.fov,n0.radToDeg(2*Math.atan(.312*T/Math.min(1,o.aspect/1.42))),X),fa.setFromEuler(O0.set(Mn(I),0,kn(I))),Vo.set(.017,.183,.044).applyQuaternion(fa).add(At),Vo.sub(qs).applyQuaternion(e.quaternion).applyQuaternion(fa.copy(o.quaternion).invert()),n=-Vo.z}if(v>=0){const[X,a0,p0,N0,ae,ue,t1]=h1[v],xt=ue<1,Pn=xt?ue:ue*Y;o.quaternion.copy(e.quaternion).multiply(De.setFromEuler(O0.set(X,a0,p0))),m.set(0,N0,ae).applyQuaternion(e.quaternion).add(E),Uo.setFromEuler(O0.set(a.pitch,a.yaw,0)),xt||o.quaternion.multiply(Uo),o.position.set(0,0,Pn).applyQuaternion(o.quaternion).add(m),xt?o.quaternion.multiply(Uo):t.range<2e4&&s(E,o.position);const qn=t1*P0(T,.42,1.75)*(xt?Y:1);o.fov=n0.radToDeg(2*Math.atan(.5*qn/ue)),n=xt?ue-.156:o.position.distanceTo(m)}else g&&y>.8&&(m.set(0,1.456,-3.025).applyQuaternion(e.quaternion).add(E),n=o.position.distanceTo(m));return o.updateProjectionMatrix(),o.updateMatrixWorld(),Q}return{reset:x,toggle:z,insertView(){d||z(),c=-1,r=!r,a.pitch=a.yaw=0,a.zoom=1},get focus(){return n},get aperture(){return v>=0?h1[v][5]<1?.152:3.6:g&&y>.8?n0.smoothstep(y,.8,1)*3.6:n0.smoothstep(i,.25,1)},consoleView(){r=!1,d||z(),c=c===g1.length-1?-1:c+1,a.pitch=a.yaw=0,a.zoom=1},get panel(){return v>=0?"Crew  "+(v+1)+" / "+h1.length:r?"Flight controls":g1[c]?.name},crewView(R){b(),w&&(t.lifting=!0),v=R??(v===h1.length-1?-1:v+1),w=d=g=!1,y=M=0,a.yaw=a.pitch=0,T=a.zoom=1},get portrait(){return v},inspect(){b(),v=-1,w&&(t.lifting=!0),w=d=!1,g=!g,a.yaw=a.pitch=0,a.zoom=g?.054:1},get wing(){return g||v>=0},survey(){b(),v=-1,g=!1,y=0,w=!w,w||(t.lifting=!0),d=!1,T=a.zoom=1,M=0},get nose(){return w},step:S,get cabin(){return d},get aligned(){return A}}}const Qo=document.querySelector("#space"),Za=Qo.getContext("webgl2",{powerPreference:"high-performance",alpha:!1});if(!Za)throw document.querySelector("#loading small").textContent="WebGL 2 is unavailable. Enable hardware acceleration and reload the demo.",new Error("WebGL 2 required");const Zt=!!Za.getExtension("EXT_clip_control"),L0=new gr({canvas:Qo,context:Za,reversedDepthBuffer:Zt,logarithmicDepthBuffer:!Zt,powerPreference:"high-performance"});L0.info.autoReset=!1;const $0=new Gs(55,1,.035,22e5),ge=new Ba,P2=new br;async function W1(o){const e=await(await fetch(o)).arrayBuffer(),t=new Uint8Array(e);return t[0]!==31||t[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const q2=W1(cl).then(Zn),j2=W1(fl),L2=fetch(ll).then(o=>o.arrayBuffer()),Ja=location.hash==="#chase"&&!document.body.dataset.demo,Ls=W1(Ja?xl:Mi),F2=W1(ml),U2=fetch(vl).then(o=>o.arrayBuffer()),V2=Promise.all(Array.from(document.querySelectorAll("[data-planet]"),o=>P2.loadAsync(o.href))),$1=Jn(),Yo=Dl(L0),Tt=await V2.catch(o=>{throw document.querySelector("#loading small").textContent="Planet textures could not load. Check the local files and reload the demo.",o}),R0=er($1,Yo.shadowSize,Zt,Tt[9],Tt[10]),An=await q2,Tn=Di(An),r0=new Os(Tn),Fe=Dr($1,Tt[0]);Fe.params.cumulus={value:qi()};const vt=Hl(L0,$0,Zt,Fe.params),es=Fl(Fe,Tt[1],Tt[2],Tt[11],await L2),Yt=il(ge,Fe.params,An,Tt.slice(3,9).concat(Tt.slice(12))),ts=Li(Yt.uniforms);R0.setMeter(ts.texture);ge.add(es);const{station:xe,lab:Wo}=T2(R0);ge.add(xe);const I0=new D0;ge.add(I0);const bo=pi(I0,R0);vt.installPane(bo.windshield);const Ne=h2(I0,R0);R0.railLight(L0,Ne.breakers);R0.reading.prepare(L0,Ne.trimParts,Ne.breakers);dl(xe,I0,Ne.home,await U2);ul(xe,I0,Ne.home,await F2);pl(xe,await j2);const Ea=zl(L0,I0,Ne,bo.windshield,vt.pits,R0.visor),Pa=Ti(I0,$1),_2=Sl(bo,$1,R0),Rn=ve.clone(),N2=j(0,0,-1e3),I2=Wo.localToWorld(R1(0,-29.5,6.2));function Cn(){Rn.copy(ve);const o=xe.visible;xe.visible=!0,R0.yard.draw(L0,xe,N2),xe.visible=o,R0.lab.draw(L0,Wo,Wo.position),R0.bench.draw(L0,Wo,I2)}Cn();Fe.update(r0,I0.position,0);Yt.update(r0);const Dn=Ml(L0,ge,I0,R0,Fe.params,Zt);Dn.init();const B2=L0.compileAsync(Ne.home,$0,ge),En=Vs(xe),Rt=xe.clone();Rt.traverse(o=>{o.matrixWorldAutoUpdate=!0});Rt.matrixAutoUpdate=!0;Rt.visible=!1;ge.add(Rt);const O2=j(),w1=j(),Fs=new V1,Us=new F0,da=new Ws(j(),10600);function H2(o){const e=Rt.position.copy(r0.position).negate();o&&e.add(o);const t=e.lengthSq();if(t<26e3**2)return!0;if(o&&(Us.multiplyMatrices($0.projectionMatrix,$0.matrixWorldInverse),Fs.setFromProjectionMatrix(Us,$0.coordinateSystem,$0.reversedDepth),da.center.copy(e),!Fs.intersectsSphere(da)))return!1;w1.subVectors(Fa,r0.position);const a=n0.clamp(e.dot(w1)/t,0,1);return O2.copy(e).multiplyScalar(a).distanceTo(w1)>Ue-da.radius}const ko=tr(Qo,o=>Ye.run(o),r0),ze=E2($0,I0,r0,ko.look,En.clip),D1=xe.children.slice(),G1=new D0;ge.add(G1);const W2=Cl(G1,R0,D1),$2=kl(L0,ge,Wo,I0,G1,R0.shields),E1=Al(),Ke=Ja?or(ge,L0,R0,Yo,Zt,r0,E1,await Ls,xe):wi(ge,L0,R0,Yo,Zt,r0,E1,await Ls,I0,es,Fe.params,()=>{ko.reset(),ze.reset(),vt.cut()}),Ye=gl(r0,ze,E1,ko,vt.cut,Ke);await B2;function G2(){const o=new Os(Tn);o.heat=1,o.altitude=o.clearance=12,Ne.show(1,o,0,D1),$0.position.set(0,1.4,-3),$0.updateMatrixWorld(),Pa(o,0,1),R0.project(L0,I0,!0),Ea(1),vt.resize(224,126,Yo.samples),Fe.params.cartesian.value.set(0,684e3),Yt.update(o),Fe.params.altitude.value=12,ts.read(L0),Yt.reflect(L0,$0),vt.render(ge,0,1,ko.look,null,.62,1),Ea(0),Ne.show(0,r0,0,D1),Pa(r0,0,0),Yt.update(r0),Fe.update(r0,I0.position,0),vt.cut()}G2();(Ja||location.hash==="#defense"||location.hash==="#battle"||document.body.dataset.start==="battle")&&Ye.run("battle");const K2=El($0,vt,es,Yo);let rt=0,ua=0,m1=0,qa=!1;const v1=1/120;window.addEventListener("resize",()=>{qa=!1});window.framesDrawn=0;function ja(o){const e=ua?Math.min(.0667,(o-ua)*.001):0;if(ua=o,Ye.paused||K2(e),Ye.paused&&qa){requestAnimationFrame(ja);return}qa=Ye.paused,L0.info.reset();const t=ko.read(e);if(!Ye.paused)for(rt+=e,m1+=e;m1>=v1;){if(r0.battle){if(Ke.step(v1,t),Ke.readout.complete){Ye.run("finish"),m1=0;break}}else r0.step(v1,t,En.contact);m1-=v1}const a=r0.range<26e3;G1.visible=xe.visible=a;const s=r0.battle?Ke.readout.route.yard:null;a&&W2(rt,r0.velocity.length(),r0.velocity);const f=ze.step(e,rt);if(a||($0.position.sub(r0.position),I0.position.set(0,0,0),$0.updateMatrixWorld()),Ke.update($0),Rt.visible=!a&&(!r0.battle||!!s)&&H2(s),Fe.update(r0,I0.position,rt),Yt.update(r0),(a||Rt.visible)&&Rn.distanceToSquared(ve)>1e-5&&Cn(),R0.setAir(r0),s&&Rt.visible){R0.shared.origin.value.sub(s),R0.shared.passage.value.x=n0.smoothstep(R0.shared.origin.value.length(),6900,7900);const m=w1.subVectors(s,Fa),l=Math.sqrt(1-Ue**2/m.lengthSq());R0.shared.yardSunlight.value=n0.smoothstep(ve.dot(m.normalize())+l,-.006,.006)}$2(r0.position,ve),R0.reading.follow(I0,Ye.reading);const u=$0.fov<33||ze.portrait>=0;ze.nose||Ne.show(f,r0,rt,r0.battle?Ke.readout:D1,u),R0.glass.uniforms.visibility.value=1-n0.smoothstep(f,.71,.93),bo.verniers(r0,rt),_2(rt,r0),Pa(r0,rt,f),I0.visible=!ze.nose&&!(r0.battle&&Ke.readout.respawn),I0.visible&&(Dn.take(r0.position),bo.canopy.visible=!0,R0.project(L0,I0,f>.43||u),bo.canopy.visible=f<.934,r0.altitude<24500&&ts.read(L0),Ea(f,u&&f<.888),Ne.selectRacks($0)),Yt.reflect(L0,$0,Ke.mirror),vt.render(ge,rt,f,ko.look,a?null:r0.position,ze.focus,ze.aperture),E1.update(r0,f,Ye.paused),Ye.update($0,f),window.framesDrawn||document.querySelector("#loading").remove(),window.framesDrawn++,(window.framesDrawn%16===1||r0.battle&&Ke.readout.complete)&&(window.stats={...Ke.stats(),draws:L0.info.render.calls,triangles:L0.info.render.triangles,speed:r0.velocity.length(),height:r0.altitude,clearance:r0.clearance,air:r0.air,heat:r0.heat,route:r0.routeTime,guided:r0.guided,orientation:r0.orientation.toArray(),position:r0.position.toArray(),resolution:[Qo.width,Qo.height],portrait:ze.portrait,camera:ze.cabin?"interior":ze.wing?"wing":ze.nose?"survey":"chase"}),requestAnimationFrame(ja)}requestAnimationFrame(ja);
