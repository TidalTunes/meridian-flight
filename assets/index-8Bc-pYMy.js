import{v as j,f as Xn,l as s1,a as n1,r as Ue,b as d0,s as Aa,m as Js,c as Zn,T as J,d as ke,P as t0,t as a0,h as Ga,e as Jn,g as er,i as tr,j as or,o as en,k as x1,n as ar,p as ut,q as Ae,u as L1,w as sr,x as v1,y as nr,z as rr,A as rt,B as ir,C as lr,D as tn,E as Ta,F as V0,G as cr,H as Se,I as wt,J as Mt,K as xe,L as Ge,M as so,N as Ra,O as Ca,Q as Da,R as Ea,S as on,U as an,V as Pa,W as fr,X as _o,Y as ms,Z as dr,_ as b1,$ as g1,a0 as y1,a1 as w1,a2 as qa,a3 as ur,a4 as Ka,a5 as hr,a6 as pr,a7 as sn,a8 as mr,a9 as xr,aa as vr,ab as br,ac as nn,ad as gr,ae as yr}from"./formation-BkdvRrwC.js";import{cg as k0,M as L0,cj as n0,V as po,K as S0,ci as D0,J as Qa,h as Te,co as Po,cm as qo,cx as rn,i as E0,C as ge,az as fo,k as B0,cq as wr,cy as Mr,cn as Ve,D as Wt,bH as Qe,cz as kr,cA as Sr,c5 as Ya,cu as ln,cp as Xa,ch as Za,ct as zr,cB as cn,ai as Uo,o as le,x as $1,aU as G1,c6 as Ar,y as Tr,L as K1,z as Ja,av as Rr,f as O0,a as fe,am as jo,O as f1,aM as es,cl as Q1,cC as ts,H as Vo,cf as Ot,cr as Y1,F as X1,d as fn,P as dn,ah as xs,cD as Cr,bI as Dr,U as Z1,ck as J1,X as os,g as un,aD as hn,u as pn,B as Er,cE as Pr,cF as as,q as qr,cG as jr}from"./three-core-DFUOLpSR.js";import{W as ss,a as Lr}from"./three-renderer-CjQAmfk1.js";import"./spatial-index-9FTtm3Wu.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const f of s)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&o(d)}).observe(document,{childList:!0,subtree:!0});function a(s){const f={};return s.integrity&&(f.integrity=s.integrity),s.referrerPolicy&&(f.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?f.credentials="include":s.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function o(s){if(s.ep)return;s.ep=!0;const f=a(s);fetch(s.href,f)}})();const ja=[-15600,699500,12,Math.PI/2,0,0,0,.19,.894,.183,.78,.75,-.265,0],Do=(t,e)=>-(t*t+e*e)/(2*Ue);function Fr(){const t=Xn(ja[0],ja[1],0),{up:e,right:a}=s1(t,n1()),o=new k0().setFromRotationMatrix(new L0().lookAt(j(),a,e)),s=o.clone().invert();return{origin:t,rotation:o,inverse:s,yard:null}}const Be=new k0().setFromAxisAngle(j(1,0,0),-.285),Ur=j(0,30200,47200),me=(t,e,a)=>j(t,e,a).applyQuaternion(Be).add(Ur),ue=j(0,1120,3500),ns=-5120,mn=[["BREAKWATER",1280,1780],["WEST RELAY",-3190,-650],["CROWN ARRAY",290,-2690]],xn=[[-2100,2020],[-4440,1540],[-3400,560],[2430,940],[170,-1450],[1400,-2340],[-2870,-2240],[-4660,-1850],[730,1140],[-790,240]],Vr={carrier:["Resolute","Tianhe"],frigate:["Kestrel","Haiyan"],interceptor:["Rook","Jade"],heavy:["Goshawk","Manta"],special:["Shepherd","Lantern"],jet:["Shrike","Petrel"],battery:["Sentry","Sentry"],node:["Relay","Relay"]},_r={carrier:[2750,16500,23],frigate:[670,1620,38],special:[108,720,72],interceptor:[9,52,263],heavy:[12,86,221],jet:[11,48,234],battery:[24,116,0],node:[101,680,0],player:[9,100,310]};function rs(t,e){const a=[];if(t==="battery")return[j(0,5,0)];for(const o of[-1,1])if(t==="frigate")(e?[308,335,335,319,282,214]:[112,131,155,201,202,184]).forEach((f,d)=>a.push(j(o*f,e?10:4,(d-2.5)*(e?99:140))));else if(t==="carrier")for(let s=0;s<8;s++)a.push(j(o*(e?676:575),e?64:45,s*390-1320));return a}const Oe=-2390,M1=-1810,{smoothstep:vo}=n0,{sin:Gt,cos:vs,abs:Ct,hypot:Ir,max:bo,min:Kt}=Math;function vt(t,e,a=-1e3){if(Ct(t)>11100||Ct(e)>11600)return a;const o=281*Gt(t*.00137+e*5e-4)+117*vs(e*.00313-t*.00349)+47*Gt(t*.0108+e*.006)+18*Gt(e*.0251+t*.022),s=t+.47*o,f=e+o,d=Kt(-f-3120,8660-Ct(s+840)),m=Kt(s-2020,4640-f,8960-s),l=Kt(-s-6010,1770-f,9820+s),r=1-Ir((s+1150)/3090,(f+1830)/3210),i=Kt(1100-Ct(t+190),e-493+.32*o),n=Kt(36+.012*(e+1150)-Ct(t+348),e+1280,990-e),c=Kt(bo(d,m,l,r*1710),-bo(i,n)),h=Gt(.00231*s+f*81e-5)+.62*Gt(f*.00369+s*.0016)+.25*Gt(.0098*s-.006*f)+.13*Gt(.021*s+.025*f),u=vo(-f,4550,8740)*vo(9580-Ct(t),0,3400),v=vo(s,2760,5850)*vo(6700-f,0,4800),p=bo(0,164+123*h+278*vs(s*74e-5+f*67e-5)),g=vo(c,-145,1470),y=Kt(6.1,c*.107)+g*bo(0,.51+.83*h+u*(240+p)+v*(169+.72*p));return bo(a,y-1400*vo(bo(Ct(t),Ct(e)),9250,11e3))}const Nr=`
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
  float strait=min(1100.-abs(x+190.),z-493.+.32*wave);
  float canal=min(36.+.012*(z+1150.)-abs(x+348.),min(z+1280.,990.-z));
  float land=min(max(max(head,arm),max(west,island*1710.)),-max(strait,canal));
  float rolling=sin(.00231*dx+dz*.00081)+.62*sin(dz*.00369+dx*.0016)+.25*sin(.0098*dx-.006*dz)+.13*sin(.021*dx+.025*dz);
  float ridge=smoothstep(4550.,8740.,-dz)*smoothstep(0.,3400.,9580.-abs(x));
  float side=smoothstep(2760.,5850.,dx)*smoothstep(0.,4800.,6700.-dz);
  float peak=max(0.,164.+123.*rolling+278.*cos(dx*.00074+dz*.00067));
  float grade=smoothstep(-145.,1470.,land);
  float h=min(6.1,land*.107)+grade*max(0.,.51+.83*rolling+ridge*(240.+peak)+side*(169.+.72*peak));
  return max(base,h-1400.*smoothstep(9250.,11000.,max(abs(x),abs(z))));
}
`,p0=8,Br=[[-180,-2520,3640,1920,.037,1],[-3080,-1780,1730,3130,.048,.56],[-1210,-475,1530,1710,-.08,.72],[648,-430,1840,1660,.038,.91],[2230,-1640,1e3,3540,.05,.45],[1280,1290,1510,1500,-.16,.58],[-1650,1490,1690,1730,-.139,.41],[-3230,987,1070,1710,-.021,.28],[2460,794,640,1020,.04,.22],[-4e3,-3940,2860,830,.022,.28],[-1170,-4180,2340,922,-.035,.31],[1070,-4020,1900,810,.03,.34],[-6030,-1730,720,2860,.029,.14],[-5320,2270,2020,780,.03,.21]],bs=[-270,-2310],Or=[ns,-170,1650,3870,0],gs=Math.PI,{sin:Z0,cos:ne}=Math;function Hr(){const t=d0(387237),e=d0(383938),a=new Map,o=new Map,s=(y,w)=>Math.floor(y/100)+Math.floor(w/100)*1e3;function f(y,w,b,M,A,R,z,x=0){const S=Math.cos(z),k=Math.sin(z),T=b/2,C=A/2,E=(Math.abs(b*S)+Math.abs(A*k))/2+9,q=(Math.abs(A*S)+Math.abs(b*k))/2+9,V={x:y,z:w,halfX:T,halfZ:C,c:S,s:k,grade:x,top:R+M/2,base:R-M/2};for(let U=Math.floor((y-E)/100);U<=Math.floor((y+E)/100);U++)for(let L=Math.floor((w-q)/100);L<=Math.floor((w+q)/100);L++){const _=U+1e3*L;o.has(_)||o.set(_,[]),o.get(_).push(V)}}function d(y,w,b,M=0){if(w>850||Math.abs(y)>9550||Math.abs(b)>9300)return!1;const A=o.get(s(y,b));if(!A)return!1;for(const R of A){const z=y-R.x,x=b-R.z,S=z*R.s+x*R.c,k=w-S*R.grade;if(!(k>R.top+M||k<R.base-M)&&Math.abs(z*R.c-x*R.s)<R.halfX+M&&Math.abs(S)<R.halfZ+M)return!0}return!1}let m=0;function l(y,w,b,M,A,R,z,x,S=1,k=0,T=!1,C=0){const E=Math.floor(y/1320)+Math.floor(w/1320)*100;a.has(E)||a.set(E,[[],[],[],[]]),x===7&&M>2&&(k=3);const q=Do(y,w)+M*.5+R;a.get(E)[k].push([y,q,w,b,M,A,z,x,S,t(),C]),T&&f(y,w,b,M,A,q,z,C)}const r=[[-590,-2130,78,526],[-255,-2620,91,684],[-78,-2490,75,463],[-1080,-2580,68,393],[414,-804,67,375],[-1150,-293,64,319],[-3394,-1450,56,267],[925,902,64,238]],i=[...r.map(([y,w,b])=>[y,w,b*1.33]),...mn.map(([,y,w])=>[y,w,145]),...xn.map(([y,w])=>[y,w,40])],n=(y,w,b,M)=>i.some(([A,R,z])=>Math.abs(A-y)<z+b/2&&Math.abs(R-w)<z+M/2);for(const[y,w,b,M,A,R]of Br){const z=Math.cos(A),x=Math.sin(A),S=w===1290||w===1490,k=(V,U,L,_,B,D,F,P=1,I=0,W=!1)=>l(y+z*V+x*U,w-x*V+z*U,L,_,B,D,A,F,P,I,W),T=Math.round(b/155),C=Math.round(M/144),E=b/T,q=M/C;for(let V=0;V<T;V++)for(let U=0;U<C;U++){const L=-b/2+(V+.5)*E,_=-M/2+(U+.5)*q,B=y+L*z+_*x,D=w-L*x+_*z;if(Math.hypot(L/b,_/M)>.575+.049*Math.sin(B*.0047+D*.0031)&&!n(B,D,E,q))continue;k(L,_,E+.13,29,q+.13,p0-29,4,t(.8,1.15));const P=V%5===0||V===T-1||U%7===0||U===C-1,I=E-(P?34:19),W=q-(P?34:19),O=R<.3&&U%4===1,K=S&&(w===1290?V===0||U===C-1:V===T-1||U===C-1)||t()<.061||Math.hypot(B+14,D+1540)<289;if(k(L,_,I,1.2,W,p0,K?7:9,t(.82,1.26)),P){k(L+E/2-4,_,1.7,.16,q*.996,p0+.14,7,.85,1);for(let Y=0;Y<4;Y++)k(L+E/2-9,_+Y*30-45,1.9,1.4,4.5,p0+.2,5,t(.44,2.2),2),k(L+E/2-4,_+Y*30-44,4,7,4,p0+.3,7,t(.82,1.29),2)}const $=Math.exp(-(((B-bs[0])/713)**2+((D-bs[1])/590)**2)),N=S||w===-475||w===-430,Z=N?Math.max(0,1-Math.abs(B+122)/2180)*(.68+.32*Z0(B*.007+D*.0029)):0,s0=.49*R+.68*$+.21*ne(B*.0037)*Z0(D*.0031)+Z*.36,o0=t(.8,1.6)*Math.max(.14,s0),x0=o0>.63||O?2:3,H=o0>.44?2:3;!K&&o0>.51&&!n(B,D,I,W)&&k(L,_,I*.96,10,W*.97,p0,0,t(.7,.92),0,!0);for(let Y=0;Y<x0;Y++)for(let Q=0;Q<H;Q++){const X=L+((Y+.5)/x0-.5)*I,e0=_+((Q+.5)/H-.5)*W,h0=y+X*z+e0*x,_0=w-X*x+e0*z,z0=I/x0*t(.55,.89),y0=W/H*t(.56,.94);if(n(h0,_0,z0,y0))continue;if(K||t()<.089){for(let $t=0;$t<4;$t++){const xo=t(5,13);k(X+t(-15,15),e0+t(-14,14),xo*1.39,xo*t(.64,1.52),xo*1.44,p0+1,7,t(.65,1.54),1)}continue}const Rt=N&&Y===(V+U)%x0&&Q===(U+1)%H&&e()<.32+.65*Z,F0=O?t(7,19):Rt?e(83,172)+Z*127:Math.min(480,9+o0*(21+163*Math.pow(t(),3))+$*139*t()),p1=O?2:F0>110?t()<.5?1:3:Math.floor(t(0,4)),m1=Rt?e(1.04,1.67):t(.54,1.43),Qn=F0>105;if(k(X,e0,z0,F0,y0,p0+.44,p1,m1,0,!0),m++,Qn){if(Rt||e()<.35){const xo=e()<.5?-1:1,Yn=e(.59,1.073);k(X+z0*.444*xo,e0-y0*.2,z0*.27,F0*Yn,y0*.54,p0,0,1.28,0,!0),k(X-z0*.482*xo,e0+y0*.22,z0*.108,F0*1.032,y0*.38,p0,9,1.72,1),k(X,e0+y0*.465,z0*.9,F0*.159,y0*.31,p0,3,1.14,1)}const $t=F0*t(.034,.24);k(X,e0,z0*.84,$t,y0*.8,p0+F0,p1,m1*.89,0,!0),k(X,e0,z0*.86,1.57,y0*.815,p0+F0+$t,5,1.7,1),k(X,e0,z0*.39,12,y0*.57,p0+F0+$t,5,.8,1),t()<.46&&k(X,e0,1.6,42,1.6,p0+F0+$t,5,1.15,1),k(X,e0,z0*1.02,1.52,y0*.9,p0+F0-.91,6,.42,1),k(X+z0*.48,e0,z0*.14,F0*.982,y0*.41,p0,5,1.8,1)}else k(X-z0*.135,e0+y0*.187,z0*.4,t(1.1,4.1),y0*.37,p0+F0,5,t(.91,1.64),1),k(X+z0*.29,e0,z0*.17,1.9,y0*.52,p0+F0,5,.9,2)}}for(const V of[-1,1]){for(let U=2;U<T-2;U++)k(-b/2+(U+.5)*E,V*(M/2-2.6),E,27,6,p0-26,9,.84);for(let U=2;U<C-2;U++)k(V*(b/2-2.7),-M/2+(U+.5)*q,6,28,q,p0-27,9,.84)}}for(let y=0;y<10;y++){const w=-3030+68*y,b=2055+32*Math.cos(y);l(w,b,64,28,466,-20,0,9,.86);for(let M=0;M<26;M++)l(w+t(-23,23),b+t(-170,98),5,t(4,13),17,9,0,M%2?8:2,t(.51,1.21),1);for(const M of[-1,1])l(w+13*M,b+152,5,71,8,7,0,8,.85,0,!0);l(w,b+211,11,8,175,66,0,8,1,0,!0),l(w,b+151,39,12,38,48,0,5,1.3,1)}const[c,h,u,v]=Or;for(let y=0;y<32;y++){const w=h+v*((y+.5)/32-.5);for(let b=0;b<4;b++)l(c+u*((b+.5)/4-.5),w,u/4+.19,30,v/32+.16,p0-30,0,10,.81);for(const b of[-1,1]){l(c+b*272,w,59,.17,v/32,p0,0,4,.71),y%4===0&&l(c+b*160,w,264,.23,37,p0,0,4,.72),l(c+b*48,w,2,.27,v/32,p0,0,4,.75,1),l(c+b*272,w,.4,.04,v/32,p0+.235,0,8,1.35,1),y%4===0&&l(c+b*162,w,220,.04,.55,p0+.241,0,8,1.31,1);for(let M=0;M<6;M++)l(c+b*52,w+M*20-51,.52,.55,.53,p0+.22,0,6,y===30?4:1.8,1);if(y>1&&y%2===0&&y<29){l(c+551*b,w,303,29,137,p0,0,3,.99,0,!0),l(c+524*b,w,234,43,83,p0,0,5,1.42,1);for(let M=-1;M<=1;M++){l(c+399*b,w+M*43,6.6,22,38,p0,0,5,.21,1),l(c+395*b,w+M*43,15,1.6,42,p0+22,0,9,1.26,1),l(c+387*b,w+M*43,1,.92,19,p0+21,0,6,.66,1);for(const A of[-1,1])l(c+355*b,w+M*43+A*14,79,.091,.39,p0,0,9,1.61,1)}}}l(c,w,94,.31,v/32+.11,p0,0,11,1)}l(c+380,502,28,94,25,p0,0,5,1.06,0,!0),l(c+380,502,43,16,39,102,0,1,.92,0,!0);const p=[[-5150,1850,-5150,2060],[-4490,-1340,-3810,-1340],[-2470,-1380,-1370,-1380],[-1760,-1770,-1760,-860],[-476,-480,-192,-480],[470,-1780,470,-980],[1180,-51,1180,780],[1322,-2130,1930,-2130],[-1600,119,-1600,820],[-3020,-468,-3020,401],[-3230,1510,-1800,1510],[-1230,1010,830,1010],[1130,-2970,1130,-3880],[-1730,-3170,-1730,-3880],[-830,-4060,-830,-8310],[1540,-4130,1540,-7800],[1970,-1290,2460,581]];for(const[y,w,b,M]of p){const A=Math.hypot(b-y,M-w),R=Math.atan2(b-y,M-w),z=Math.ceil(A/94),x=y===-1230,S=T=>10.5+Math.sin(T*gs)**2*Math.min(x?58:45,A*.055),k=(T,C)=>[y+ne(R)*T+Z0(R)*C,w-Z0(R)*T+ne(R)*C];if(x)for(const T of[.317,.683])for(const C of[-1,1]){const E=C*18.8,[q,V]=k(E,T*A),U=S(T)+143;if(l(q,V,10.8,U+12,17,-12,R,9,1.58,0,!0),l(q,V,16,32,25,0,R,5,.88),l(q,V,12,4,19,U-12,R,6,1.35),C===1){const[L,_]=k(0,T*A);l(L,_,37.8,8,14,U-35,R,9,1.25,0,!0)}for(const L of[-1,1])for(let _=1;_<=11;_++){const B=L*(46+27*_),[D,F]=k(E,T*A+B*.5),P=U-97+_*7.6,I=S(T+B/A)+3,W=(I-P)/B;l(D,F,1.43,1.85,Math.abs(B),(P+I)/2-.92,R,9,1.52,0,!1,W)}}for(let T=0;T<z;T++){const C=(T+.5)/z,E=y+(b-y)*C,q=w+(M-w)*C,V=S(T/z),U=S((T+1)/z),L=.5*(V+U),_=(U-V)*z/A;l(E,q,37,8,A/z+.14,L-6,R,4,.89,0,!0,_),(!x||C<.22||C>.78)&&l(E,q,9,L+15,13,-18,R,9,.85,0,!0),l(E,q,1.11,.8,A/z+.1,L+2,R,9,.87,1,!1,_);for(const B of[-1,1]){const D=E+B*18*Math.cos(R),F=q-B*18*Math.sin(R);l(D,F,1.4,3,A/z+.12,L+1,R,9,1.2,1,!1,_),l(D,F,1.1,6,1.1,L+1,R,5,1,1),l(D,F,1.8,1.4,3,L+7,R,6,.63,1)}}}for(const[y,w,b]of i){l(y,w,2*b,34,2*b,-24,0,9,.81),l(y,w,1.81*b,1.2,1.81*b,10,0,4,.9);for(const M of[-1,1])l(y+b*M*.89,w,2,1.7,1.4*b,10,0,6,.68,1),l(y,w+b*M*.89,1.4*b,1.7,2,10,0,6,.68,1)}for(let y=0;y<64;y++)for(let w=0;w<76;w++){const b=(w-47)*191+46*Z0(y*.5),M=(y-45)*184+53*ne(w*.61);if(b<2880&&b>-6400&&M>-4750&&M<3e3)continue;const A=vt(b,M),R=Math.hypot(vt(b+96,M)-A,vt(b,M+96)-A),z=.55+.19*Z0(b*.004+M*.0014)+.21*ne(.0026*M-8e-4*b);if(A<4.6||A>315||R>36||t()>z)continue;const x=.44*Z0(M*.00132)+.52*ne(b*.00171),S=2+Math.floor(t(0,4));for(let k=0;k<S;k++){const T=b+t(-64,64),C=M+t(-66,66),E=vt(T,C);if(E<4)continue;const q=t(17,36),V=t(19,46),U=t(12,38)+z**3*67;l(T,C,q,U+13,V,E-12,x,k%4,t(.68,1.31),0,!0),l(T,C,q*.38,3,V*.51,E+U+1,x,5,1.1,1),m++}}for(const[y,[w,b,M,A]]of r.entries()){let x=function(S,k,T,C,E,q,V=1,U=0,L=!1){l(w+S*M*ne(R),b-S*M*Z0(R),M*k,E,M*T,C,R,q,V,U,L)};const R=t(-.5,.5),z=A/10;if(l(w,b,M*1.84,32,M*2,10,R,3,1,0,!0),m++,y%3===0){for(const S of[-1,1]){const k=A*(S>0?.87:1);x(.53*S,.62,1.03,30,k,3,.94,0,!0),x(.83*S,.084,1.08,30,k+11,9,1.25);for(let T=1;T<=7;T++)x(.53*S,.661,1.05,27+k*T/7,3.8,5,1.52);x(.53*S,.41,.64,30+k,12,5),x(.83*S,.046,.09,41+k,2,6,2)}for(const S of[.29,.76])x(0,.5,.7,30+A*S,19,1,1.29,0,!0),x(0,.54,.74,47+A*S,4.2,9,1.3);continue}if(y%3===2){for(let S=0;S<4;S++){const k=A*(1-S*.135),T=(S-1.5)*.417;x(T,.425,1.36-S*.081,30,k,1,.77+S*.07,0,!0),x(T,.47,1.41-S*.081,30+k,3.5,9,1.1),x(T-.19,.046,1.39-S*.081,29,k+13,5,1.54),x(T,.28,.68,33+k,6,5)}continue}for(let S=0;S<10;S++){const k=S/10,T=1.49-.41*k-.51*k*k,C=30+z*S,E=R+k*(A>500?.53:.19);l(w,b,M*T,z+2,M*T*.94,C,E,1,.78,0,!0),l(w,b,M*(T+.03),2.5,M*(T+.03)*.94,C+z-3,E,5,1.3,0);for(const q of[-1,1]){const V=w+q*.454*M*T*ne(E),U=b-q*.454*M*T*Z0(E);l(V,U,7,z+3,M*T*.98,C,E,9,1.54,0),l(V,U,9,1.8,M*T,C+z-1,E,6,.38,1)}}l(w,b,M*.46,44,M*.51,29+A,R,5,.81,0,!0),l(w,b,4,A*.12,4,65+A,R,9,.94,0,!0),l(w,b,5.1,5.2,5.1,65+A*1.12,R,6,3.2,0)}for(let y=0;y<32;y++){const w=-3850+y*189;if(y%8<3)continue;const b=w<-2350?1930:w<-860?2350:w<500?550:2110;if(vt(w,b+95)>-1||Math.abs(w)<700)continue;const M=t(108,302);l(w,b,31,29,M,-22,.02,9,.97),l(w,b+M*.31,18,9,M*.21,7,.02,2,1.14,1)}for(let y=0;y<142;y++){const w=t(-7660,6810),b=t(500,6200);if(vt(w,b)>-4||b<2500&&w<2370)continue;const M=t(24,99),A=t(-2.6,1.8);l(w,b,M*.24,6,M,-2,A,5,.52),l(w,b,M*.21,1.47,M*.92,3.8,A,9,1.4),l(w+M*.23*Z0(A),b+M*.23*ne(A),M*.189,8,M*.34,5,A,3,1.36),l(w+M*.23*Z0(A),b+M*.23*ne(A),1.2,11,1.2,12,A,5,1,1)}for(const[y,w,b,M]of[[587,1251,26,-.16],[-902,1460,33,-.139],[1235,1955,31,1.41],[-1734,2245,39,1.43]])for(let A=-b;A<=b;A++){const R=e(8,17),z=A*17,x=e(-29,28),S=y+z*Z0(M)+x*ne(M),k=w+z*ne(M)-x*Z0(M);S<0&&k<1150||S>0&&k<1180||l(S,k,R,e(9,23),R*.94,9,M,7,e(.67,1.21))}function g(y,w,b,M,A){const R=b*e(.24,.34),z=b*.116;l(y,w,R,z+.36,b,-.36,M,12,e(.77,1.57),b<14?1:0),l(y-b*.112*Z0(M),w-b*.112*ne(M),R*.71,z*.77,b*.43,z-.06,M,5,1.86,1),l(y-b*.081*Z0(M),w-b*.081*ne(M),R*.76,.32,b*.38,z*1.71,M,9,1.95,1),A&&l(y,w,.23,b*.99,.23,z,M,9,1.86,1)}for(const[y,w,b,M]of[[520,1350,-1,-.16],[-926,1580,1,-.139],[-964,1960,1,-.139],[1130,2017,1,-1.73]]){let A=function(k,T){return[y+ne(M)*k+Z0(M)*T,w+ne(M)*T-Z0(M)*k]};const[R,z]=A(b*60,0);l(R,z,6,2.7,328,-1.32,M,9,1.3);const[x,S]=A(-b*67,0);l(x,S,256,3.3,9,2.4,M,9,1.43);for(let k=-2;k<6;k++){const[T,C]=A(-b*k*24,0);l(T,C,3,20,4,-16,M,5,.76)}for(let k=-3;k<=3;k++){const[T,C]=A(b*146,k*46);if(!(vt(T,C)>-2)){l(T,C,182,2.3,4,-1.15,M,5,1.8);for(let E=0;E<14;E++)for(const q of[-1,1]){if(e()<.31)continue;const V=e(9,19),[U,L]=A(b*(71+12*E),k*46+q*(3+V*.5));g(U,L,V,M+e(-.13,.13)+(q<0?gs:0),e()<.56)}}}}for(let y=0;y<95;y++){const w=e(-2120,2400),b=e(2290,4310);vt(w,b)<-4&&!(w<-775&&b<2490)&&g(w,b,e(10,33),e(-2.82,.4),y%4===1)}for(const y of[-1,1]){const w=y*.012;for(let M=0;M<24;M++){const A=-1220+M*75,R=31+.012*(A+1150),z=-348+y*(R+10);l(z,A,20,22,75.2,-14,w,9,.92,0,!0),l(z,A,15,.46,75.1,8,w,4,1.77,1),l(z-y*9,A,.83,1.18,75.09,8,w,9,1.39,1);for(let x=0;x<5;x++){const S=A+x*15-30;if(Math.abs(S+480)<25||Math.abs(S-184)<11||Math.abs(S+977)<11)continue;const k=e(7,13);l(z+y*6,S,k,e(11,21),k,8,w,7,e(.86,1.51)),M>10&&l(z+y*16,S,7,e(7,13),8,6,w,7,e(.68,1.09))}if((M+y)%3===1&&M!==10){l(z-y*12,A,5,1.5,61,-.5,w,5,1.66);for(let x=-1;x<=1;x++)g(z-y*19,A+x*19,e(10,16),w,e()>.5)}}const b=-348+y*170;l(b,489,206,25,105,-17,0,9,1.32,0,!0),l(b,486,192,1.29,73,8,0,4,.863),l(b+y*27,480,93,13,49,8,0,3,.846,0,!0),l(b+y*27,479,108,2.48,56,21,0,9,1.62);for(let M=0;M<5;M++){const A=b+y*(M*36-77);l(A,572,6,14,92,-10,0,9,.86),M%2&&g(A+10,583,41,.01,!1),l(A,524,2.1,12,2.1,8,0,5,.81),l(A,524,2.4,1.61,2.4,20,0,6,1.1)}}for(const y of[184,-977]){const w=2*(55+.012*(y+1150));l(-348,y,w,4,12,6,0,9,1.16,0,!0);for(const b of[-1,1])l(-348,y+b*5.68,w,1.37,.63,10,0,5,.98)}return{zones:a,buildings:m,obstructed:d}}const ys=`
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
 if(parcel.x==7.&&scale.y>2.){
   n=normalize(mat3(instanceMatrix)*(position+vec3(0.,.058,0.)));
   local+=instanceMatrix[1].xyz*(.059*sin(parcel.z*52.+dot(position,vec3(12.,11.,7.)))+.068);
 }
 if(parcel.x>11.5){
   float bow=1.-.8*step(.2,position.z);
   local-=instanceMatrix[0].xyz*position.x*(1.-bow);
 }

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
}`,Wr=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler2DShadow cityDepth;
uniform float pitch;
uniform vec4 departing[3];
uniform float runway;
uniform sampler2D noise;
uniform vec3 sun;
varying vec4 clip;
varying vec3 wp,N,building,lot,extent;
varying vec2 tex;
`+Js+Zn+`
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
 // Occlude the shade at the base of deep streets even when windows
 // have fallen below pixel size. Roof webs keep their full sun.
 float bodyShade=1.;
 vec3 albedo=vec3(.4,.368,.331);
 vec3 emission=vec3(0.);
 float gloss=.03,reflectivity=.02;
 float ao=.82;
 float floorHeight=mix(3.,4.8,u);
 vec2 cell=tex/vec2(1.56+1.82*u,floorHeight);
 vec2 aa=fwidth(cell);
 float grid=1.-smoothstep(.29,.95,max(aa.x,aa.y));
 float storeys=1.-smoothstep(.35,1.2,aa.y);
 float bays=1.-smoothstep(.26,.98,aa.x*.21);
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
      float panes=mix(office?.58:.28,reveal,grid);
      vec2 corners=min(lot.xz,extent.xz-lot.xz);
      float rim=max(corners.x,corners.y);
      float spine=1.-smoothstep(.83,1.52,rim);
      bool residence=extent.y>60. && (strata<2. || k>2.5);
      float floorEdge=smoothstep(.317,.468,b.y)*storeys;
      // Subpixel mullions merge before balcony edges. Filter floors
      // and groups of bays independently to retain the tower's depth.
      float bayAxis=abs(fract(cell.x*.214)-.5);
      float shaft=1.-smoothstep(.031,.115,bayAxis);
      float terrace=smoothstep(.09,.43,b.y)*storeys;
      panes=mix(panes,mix(office?.99:.71,.06,terrace),storeys*(1.-grid));
      float trim=max(shaft*bays,spine);
      panes*=1.-.73*trim;
      albedo+=vec3(.28,.237,.186)*trim;
      float sunVis=1.-.42*floorEdge;
      if(residence){
         // Pale concrete piers with inset glass and projecting balcony slabs.
         float pier=1.-smoothstep(.052,.104,abs(fract(cell.x*.24)-.5));
         float concrete=max(spine,max(.94*floorEdge,.82*pier*bays));
         panes*=1.-concrete;
         albedo=mix(albedo,vec3(.76,.69,.587),.31+.63*concrete);
         sunVis*=.27+.73*smoothstep(.0,.45,1.-fract(cell.y));
         sunVis=mix(1.,sunVis,storeys);
      }else{
         panes*=1.-.72*spine;
         albedo=mix(albedo,vec3(.414,.408,.382),spine*.6);
      }
      sunlit*=sunVis;
      float random=districtHash(floor(cell)+19.*u);
      float suite=districtHash(floor(cell*vec2(.19,1.))+u);
      float floorLight=smoothstep(.68,.84,suite+.14*random)*smoothstep(.49,.81,u+random*.5);
      float lobby=1.-smoothstep(3.,8.,lot.y);
      float rib=mix(.71,1.,smoothstep(.012,.038,abs(fract(cell.x*.17)-.5)));
      float footer=max(1.-smoothstep(.24,.33,b.y),office?.3:.05);
      albedo*=mix(1.,rib*(1.-.28*ledge),grid);
      vec3 glass=mix(vec3(.004,.014,.023),vec3(.039,.086,.098),u);
      float returnBand=.843+.29*sin(1.63*floor(cell.y)+u*42.)*storeys;
      float depth=mix(.75,1.08,districtHash(floor(cell*vec2(.188,.17))+u));
      float mullion=.77*floorEdge+.48*trim;
      albedo*=depth;
      albedo+=vec3(.316,.27,.218)*mullion;
      float recess=smoothstep(.0,.43,fract(cell.y));
      sunlit*=mix(1.,.29+.71*recess,storeys*(1.-floorEdge));
      float ribLight=.068*smoothstep(.35,.46,b.x)*grid;
      albedo=mix(albedo,glass*(.63+stain.r*.92),panes)*returnBand+ribLight;
      gloss=.035+.45*panes;
      reflectivity=panes*(office?.66:.29);
      vec3 interior=mix(vec3(.64,.78,.95),vec3(1.,.68,.34),smoothstep(.14,.47,suite));
      emission=interior*panes*mix(.009,(.018+.235*random)*floorLight*footer,grid)*(.5+.91*lobby);
      bodyShade=.43+.57*smoothstep(0.,95.,lot.y);
      float edge=1.-smoothstep(.6,2.,extent.y-lot.y);
      emission+=vec3(.285,.172,.061)*step(.959,random)*grid*panes;
      emission+=edge*step(.89,u)*vec3(.64,.341,.076);
      ao=.22+.69*smoothstep(.0,1.,lot.y/extent.y);
      ao*=.74+.26*smoothstep(0.,18.,lot.y);
    }else{
      albedo=mix(vec3(.14,.138,.128),vec3(.48,.465,.412),u);
      vec2 edge=min(lot.xz,extent.xz-lot.xz);
      float low=min(edge.x,edge.y);
      albedo*=.52+.48*smoothstep(.5,2.5,low);
      albedo+=.32*(1.-smoothstep(.54,1.39,low));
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
    albedo=mix(vec3(.031,.066,.033),vec3(.132,.168,.058),grain.b);
    if(extent.y>2.){
      float growth=clamp(lot.y/extent.y,0.,1.);
      albedo*=.29+.65*grain.g+.57*stain.g;
      albedo*=mix(vec3(.8,1.,.71),vec3(1.13,.98,.75),u);
      ao=.15+.64*growth;
      sunlit*=.42+.58*growth;
    }else {
      ao=.47;
      albedo*=.61+.28*stain.g;
      float walk=1.-smoothstep(.7,1.87,abs(lot.x-.53*extent.x+sin(lot.z*.058)*12.));
      albedo=mix(albedo,vec3(.301,.22,.14),walk);
    }
 }else if(k<8.5){
    albedo=vec3(.59,.136,.033);
 }else if(k<9.5){
    albedo=vec3(.299,.291,.279);
    ao=extent.y<2.?.52:.81;
 }else if(k>11.5){
    albedo=vec3(.68,.652,.58);gloss=.32;reflectivity=.27;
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
 float horizon=dot(r,planetUp);
 vec3 sky=mix(vec3(.017,.024,.032),vec3(.213,.363,.565),smoothstep(-.26,.095,horizon));
 sky*=.48+.53*smoothstep(0.,45.,lot.y);
 sky+=vec3(.61,.42,.21)*pow(max(0.,dot(r,sun)),19.)*.42;
 vec3 bounce=vec3(.158,.195,.246)*(.69+.31*roof);
 vec3 directLight=vec3(8.01,5.79,3.63)*sunlit;
 vec3 light=albedo*weathered*building.y*(ao*bounce+directLight)+emission;
 light+=sky*reflectivity*ao*(.28+.98*facing*facing);
 light+=vec3(3.6,2.66,1.64)*direct*glint*gloss;
 gl_FragColor=vec4(acrossBay(light*bodyShade,wp,V,dist,sun),1.);
}`,$r=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler2DShadow cityDepth;
uniform vec3 sun;
varying vec4 clip;
varying vec3 wp,N,building;
`+Js+`
void main(){
  #include <logdepthbuf_fragment>
  vec3 eye=cameraPosition-wp;
  float rangeM=length(eye);
  vec3 view=eye/max(.001,rangeM);
  vec3 uv=clip.xyz*.5+.5;
  #ifdef USE_REVERSED_DEPTH_BUFFER
    uv.z=clip.z;
  #endif
  float light=max(0.,dot(normalize(N),sun))*texture(cityDepth,uv);
  vec3 wall=mix(vec3(.228,.193,.161),vec3(.12,.15,.17),building.z);
  vec3 color=wall*building.y*(vec3(.17,.24,.31)+vec3(4.32,2.98,1.84)*light);
  gl_FragColor=vec4(acrossBay(color,wp,view,rangeM,sun),1.);
}`;function Gr(){const t=new rn(.612,0),e=t.attributes.position,a=new Map,o=[],s=[],f=j();for(let l=0;l<e.count;l++){f.fromBufferAttribute(e,l);const r=f.toArray().join(",");a.has(r)||(a.set(r,a.size),o.push(f.x,f.y,f.z)),s.push(a.get(r))}t.dispose();const d=new Te,m=new E0(o,3);return d.setIndex(s),d.setAttribute("position",m),d.setAttribute("normal",m),d}function Kr(t,e,a,o,s,f,d){const m=Math.min(o.shadowSize,3072),l=Aa(m,7310,28400,s),r=Array.from({length:3},()=>new po(0,0,1,0)),i=new S0({vertexShader:ys,fragmentShader:Wr,uniforms:{...d,cityDepth:{value:l.map},cityProjection:{value:l.matrix},pitch:{value:1/m},sun:d.solar,runway:{value:ns},departing:{value:r}}}),n=new S0({vertexShader:ys,fragmentShader:$r,uniforms:i.uniforms}),c=new D0,h=new D0,u=[],v=new Qa(1,1,1),p=Gr(),g=new L0,y=j(),w=new k0,b=j(0,1,0),M=j();for(const A of e.zones.values())for(let R=0;R<A.length;R++){const z=A[R],x=V=>Math.max(V[4]+Math.min(30,V[1]*.32),Math.min(V[3],V[5])*.23);if(R||z.sort((V,U)=>x(U)-x(V)),!z.length)continue;const S=new Te,k=R===3?p:v;k.index&&S.setIndex(k.index);for(const V of["position","normal"])S.setAttribute(V,k.attributes[V]);const T=new Po(new Float32Array(z.length*3),3);S.setAttribute("parcel",T);const C=new qo(S,i,z.length);let E=0;for(const[V,U,L,_,B,D,F,P,I,W,O]of z){if(g.compose(y.set(V,U,L),w.setFromAxisAngle(b,F),M.set(_,B,D)),P>=9||P===4||B<2&&P>=6){const G=g.elements;G[1]-=(V*G[0]+L*G[2])/Ue,G[9]-=(V*G[8]+L*G[10])/Ue}O&&(g.elements[9]+=O*D),C.setMatrixAt(E,g),T.setXYZ(E++,P,I,W)}C.computeBoundingSphere(),C.castShadow=R===0||R===3,C.renderOrder=16+R,c.add(C);const q={mesh:C,lod:R};if(u.push(q),!R){const V=new qo(S,n,0);V.instanceMatrix=C.instanceMatrix,V.count=C.count,V.boundingSphere=C.boundingSphere,h.add(V),q.proxy=V,q.heights=Float32Array.from(z,x)}}return l.draw(a,c,j(-1500,0,-900),f),t.add(c),h.matrixAutoUpdate=!1,{mirror:h,update(A,R){if(c.visible=A.lengthSq()<38e3**2,h.visible=c.visible&&A.y<2600,!c.visible)return;let z=0;if(A.y<4800)for(const x of R.craft){if(x.death||x.waiting||x.takeoff==null||z>=r.length)continue;const{x:S,y:k,z:T}=x.p,C=k-Do(S,T)-8.31,E=C/Math.max(.09,f.y);r[z++].set(S-f.x*E,T-f.z*E,.33+.052*C,1-n0.smoothstep(C,14,118))}for(;z<r.length;)r[z++].w=0;h.matrix.copy(t.matrixWorld),h.matrixWorldNeedsUpdate=!0;for(const{mesh:x,lod:S,proxy:k,heights:T}of u){const C=S===2?925:S===1?2290:S===3?2690:38e3,E=x.boundingSphere.distanceToPoint(A);if(x.visible=E<C,!k||!h.visible)continue;const q=Math.max(0,(E-330)*.013);let V=0,U=T.length;for(;V<U;){const L=V+U>>>1;T[L]<q?U=L:V=L+1}k.visible=V>0,k.count=V}}}}function ve(t,e,a,o,s,f,d=[0,0,0],m=!0){const l=f/(e?1.5:1.9),r=e?15934498:12854326,i=16774879;t.at(a,o,s,d,()=>{const n=(u,v,p)=>j(f*(u-.5),p*f*48e-5,l*(v-.5)),c=(u,v,p,g,y,w)=>t.face([n(u,v,w),n(u,g,w),n(p,g,w),n(p,v,w)],y);function h(u,v,p,g=0){const y=(w,b)=>n(u+Math.sin(w)*b*l/f,v-Math.cos(w)*b,3);for(let w=0;w<5;w++){const b=w*J/5+g;t.face([y(b,p),y(b-.2*Math.PI,.382*p),n(u,v,3),y(b+.2*Math.PI,.382*p)],e?16768834:i)}}if(c(0,0,1,1,r,0),e){h(1/6,.25,.15);for(const[u,v]of[[10,2],[12,4],[12,7],[10,9]])h(u/30,v/20,.05,Math.atan2(5-u,v-5))}else{for(let u=1;u<13;u+=2)c(0,u/13,1,(u+1)/13,i,1);c(0,0,.4,7/13,1124440,2);for(let u=0;u<9;u++)for(let v=0;v<6-u%2;v++){const p=(v+.5+.5*(u%2))*.4/6,g=(u+1)*.054;m?h(p,g,.026):c(p-.01,g-.017,p+.01,g+.017,i,3)}}})}const F1=[-1,1],He=15526882,U1=2105639,ie=4474442,We=11054257,Io=12223295,V1=1053724,Lt=[Math.PI/2,0,0];function Qr(t,e){const a=e?13351840:We,o=e?5522492:4276549,s=e?13515296:12683577;t.coat(()=>{t.barrel(0,0,[[-6.3,.91],[-6.1,1.18],[-5.6,1.18],[-5.16,1.74],[-4.53,2.02],[-3.14,2.09],[-2.07,1.81],[-1.99,1.59],[-1.85,1.79],[-.62,1.93],[.83,1.81],[1.24,1.7]],(f,d)=>f===6?V1:d%9?o:ie,28,!0),t.barrel(0,0,[[1.08,1.72],[1.34,1.86],[1.74,1.85],[2.04,1.77],[2.22,1.7]],(f,d)=>d%7===0?s:o,28)},ke.foil),t.coat(()=>{for(const[f,d,m]of[[-6.33,1.08,.15],[-5.8,1.26,.22],[-2.04,1.76,.12],[.92,1.84,.13],[1.86,1.86,.07],[2.27,1.85,.15],[3.72,1.94,.11],[4.81,2.06,.12]])t.tube(0,0,f,d,m,a,24);t.tube(0,0,3.38,1.66,3.55,ie,24),t.tube(0,0,5.14,1.25,.18,We,24),t.tube(0,0,5.26,.9,.14,V1,24)},ke.satin),t.coat(()=>{t.barrel(0,0,[[2.25,1.73],[2.42,1.92],[3.65,1.92],[3.97,2.09],[4.71,2.09],[4.95,1.93]],(f,d)=>f===2&&d%3===1?We:He,28)},ke.ceramic);for(let f=0;f<14;f++)t.at(0,0,0,[0,0,J*f/14],()=>{t.box(0,1.94,3.04,.048,.054,1.27,We),t.box(0,2.09,4.21,.18,.16,.22,f%3?ie:U1),t.coat(()=>{t.beam([0,1.93,-1.16],[0,1.85,.83],.046,f%2?We:Io),t.box(0,1.84,1.3,.31,.12,.48,f%4?ie:Io),t.box(.07,1.88,-1.62,.16,.18,.32,Io)},ke.satin),f%2===0&&t.tube(0,1.78,5.02,.156,.47,ie,8)});for(const f of F1){const d=(f<0?.19:-.32)+(e?.13:0);t.box(f*2,0,1.6,1.04,.56,.59,ie),t.at(2.23*f,0,1.61,[d,0,0],()=>{t.box(4.54*f,0,0,9.16,.085,e?1.47:1.28,We);const m=e?6:5,l=8.92/m;for(let r=0;r<m;r++){const i=f*(.12+l*(r+.5));t.coat(()=>t.box(i,0,0,l-.047,.113,e?1.41:1.22,r%3?2568266:3225678),ke.cells);for(let n=1;n<4;n++)t.box(i+f*l*(.25*n-.5),0,0,.014,.119,1.24,10132370);t.box(i-f*l*.5,0,0,.028,.14,1.27,Io)}for(const r of F1)t.box(f*4.53,0,r*(e?.73:.64),9.14,.11,.039,14407362)}),t.tube(1.21*f,1.21,-.37,.236,.91,U1,10,Lt),t.tube(1.21*f,1.72,-.37,.184,.11,Io,12,Lt),t.beam([f*1.4,.7,-2.72],[f*2.47,1.48,-2.27],.17,a),t.tube(f*2.47,1.48,-2.27,.32,.82,ie,10),t.box(f*1.91,.35,-.72,.095,.61,.86,s)}t.tube(0,1.89,.06,.54,.32,ie,18,Lt),t.tube(0,2.075,.06,.49,.13,We,18,Lt),t.coat(()=>t.tube(0,2.16,.06,.414,.076,He,18,Lt),ke.ceramic),t.box(0,1.922,3,.985,.053,.71,He),ve(t,e,0,1.95,3,.83,[0,0,0],!1),t.beam([-.82,1.94,-3.36],[-2.87,2.5,-4.12],.065,We),t.tube(-2.87,2.5,-4.12,.24,.7,6318667,10,[0,1.57,0])}function Yr(t,e){const a=e?12136737:4741491;t.coat(()=>{t.fair([[-15.24,.47,-.49,.52],[-14,1.5,-1.26,1.34],[-11.85,2.31,-1.8,2.05],[-9.44,2.57,-2.06,2.38],[-7.15,2.65,-2.14,2.49],[-6.3,2.68,-2.14,.24],[9,2.67,-2.01,.24],[10.12,2.67,-1.89,2.25],[12.48,2.33,-1.56,2.18]],(o,s)=>!o||s>=5?ie:He,.79,16,2);for(const o of F1){const s=e?8.6:10.75;t.plate([[1.7,-8.5],[4,-.93],[s,8.22],[s,10.69],[6.1,10.09],[1.78,10.55]].map(([f,d])=>[f*o,d]),-1.81,-1.2,U1,.052),t.plate([[1.85,-7.1],[3.82,-.4],[s-.23,8.45],[s-.23,10.27],[5.8,9.79],[1.8,10]].map(([f,d])=>[f*o,d]),-1.48,-.97,He,.055),t.fair([[6,.22,.03,.65,0,o*1.74],[9,1.12,.04,2.46,0,o*2.17],[13.1,1.04,.64,2.26,0,o*2.21]],(f,d)=>d===4?ie:He,.75,12)}},ke.ceramic),t.barrel(0,1.98,[[-11.74,.91,.39],[-10.56,1.79,.98],[-9.91,1.89,1.12],[-8,1.46,.78],[-7.19,.85,.46]],(o,s)=>o===0||o===1?V1:He,16,!0),t.box(0,2.63,-10.39,.14,1.04,1.12,He),t.box(0,.35,1.5,4.94,.48,15.93,U1);for(const o of F1)t.box(2.51*o,.68,1.52,.27,1.86,16.19,He),t.box(2.23*o,1.52,1.52,.32,.08,16.12,ie),t.at(3.54*o,.82,1.55,[0,0,-o*.39],()=>{t.box(0,0,0,2.16,.18,15.87,He);for(let s=0;s<7;s++)t.coat(()=>t.box(0,.105,-6.81+s*2.26,1.96,.08,2.2,s===2?We:13685971),ke.satin)}),t.beam([o*5.25,-.93,9.48],[o*9.08,-.93,9.81],.085,ie),t.tube(1.31*o,-.64,12.81,1,1.87,ie,12),t.tube(1.31*o,-.64,13.78,.86,.21,V1,12),t.box(2.75*o,1.44,10.19,.69,.39,1.33,a),t.at(o*(e?2.28:0),1.86,11.45,[0,0,e?o===1?1.18:Math.PI-1.18:Math.PI*.5],()=>{(e||o===1)&&t.plate([[0,-4.49],[5.57,-.21],[5.65,2.6],[.09,1.5]],-.26,.26,ie,.1)});ve(t,e,e?-5.9:-6.8,-.96,7.91,2.42,[0,0,0],!1),t.coat(()=>t.tube(0,1.08,3.1,1.44,9.63,We,20),ke.foil);for(const o of[-1.78,1.04,4.72,7.92])t.tube(0,1.08,o,1.49,.22,ie,20);t.tube(0,1.01,-4.09,1.93,1.95,We,16,Lt),t.tube(0,2.06,-4.09,1.64,.51,He,16,Lt),t.tube(0,2.37,-4.09,1.18,.13,ie,16,Lt)}const de=2304305,u0=4278609,I0=9474186,Ft=13224124,G0=6776930,Ut=14983485,it=new ge(2.2,2.45,2.7),lt=new ge(4.1,1.76,.38),k1=new ge(.52,3,6.8),r1=new ge(8,.19,.037),_t=[-1,1],uo=[Math.PI/2,0,0];function Xr(t,e,a){const o=e?14371369:14323765,s=e?6976107:8028548,f=Oe,d=920,m=f+d/2;t.box(0,-53,m,466,77,d,u0),t.box(0,115,m,452,78,d,u0),t.box(0,25,f+d,388,110,24,s),t.box(0,-14,m,365,1,d,6053211),t.box(0,73,m,370,9,d,de);for(const l of _t){t.box(196*l,27,m,42,108,d,u0),t.box(178*l,32,m,17,79,d,s),t.box(122*l,4,f,32,38,20,I0),t.box(131*l,15,f+2,26,83,20,s),t.box(l*112,-11,m,8,7,d,o);for(let r=0;r<12;r++){const i=f+38+76*r;if(t.box(l*123,23,i,92,4,72,u0),t.box(l*123,29,i,82,9,65,de),t.box(l*83,29,i,3,3,61,r%3?it:Ut),t.beam([l*147,16,i-34],[l*84,67,i-34],7,s,8),t.box(l*51,66,i,9,4,50,it),t.box(l*31,-13.26,i,1,.21,65,o),!!a){t.box(125*l,-9,i,55,11,52,3619905),t.box(l*158,1,i,17,33,61,de),t.box(l*120,18,i,92,3,63,6120288),t.box(l*115,15,i,81,1.3,53,s),t.box(l*101,13.8,i,8,1.6,31,r%4?lt:k1),t.box(l*77,19.7,i,2,4.5,72,o),t.box(l*80,21,i,1,1,28,lt),t.box(l*168,39,i,5,21,66,2106668);for(let n=0;n<6;n++)t.box(l*80,29,i-30+12*n,3,11,1.4,s),t.box(l*(83+n*5.5),54+n*2,i,4,4,71,u0);t.box(l*162,24,i-31,31,96,8,s),t.beam([l*144,-14,i-31],[l*114,34,i-31],6,I0,6),t.beam([l*121,23,i-29],[l*76,70,i-29],8,u0,8),t.beam([l*89,67,i-31],[l*39,61,i-31],7,I0,6);for(let n=0;n<3;n++)t.tube(l*(46+n*5),62,i,1.35,76,n===1?o:G0,8),t.box(l*(13+16*n),67,i,14,6,68,u0),t.box(l*(8+13*n),62,i-27,9,4,6,n===0?it:s),t.box(l*25,-13.25,i+23*n-24,1.05,.24,4,k1),t.box(l*70,-13.2,i+21*n-25,1,.4,3,lt);if(r%3===2){t.box(l*57,51,i,51,6,15,o);for(let n=0;n<5;n++)t.box(l*(39+5*n),48,i+2,2.3,2.3,11,u0,[0,0,.64]),t.box(l*(36+5*n),49,i-7.6,1.9,5,1,Ut,[0,0,.64]);t.box(l*36,50,i+8,6,2,1.6,lt),t.tube(l*71,45,i,1.35,12,I0,8,uo),t.box(l*71,38,i,14,4,7,G0),t.box(l*71,37,i+4,11,1,.5,it)}t.box(l*12,-13.38,i,6,.19,74,2041388),t.box(l*12,-13.23,i,.52,.23,71,I0),t.box(l*13.6,-13.23,i,.35,.23,71,I0),t.box(l*2.5,-13.36,i,.42,.23,70,Ft),t.box(l*34,-13.37,i,1.35,.24,67,Ft),t.box(l*48,-13.25,i-5,19,.35,1.7,Ft,[0,-l*.42,0]),t.box(l*42,-13.3,i+8,12,.3,2.6,o);for(let n=0;n<4;n++)t.box(l*18,-13.23,i+5*n-24,3.4,.21,.47,n===3?Ut:Ft),t.box(l*44,-13.21,i+4.3*n+13,8,.295,1.6,n%2?de:Ut,[0,-l*.46,0]);t.box(l*77,-12,i,4,4,61,de),t.box(l*69,-10,i,3.1,9,8,o),r%2===0&&(t.box(l*95,-6,i,12,14,34,G0),t.tube(l*95,-2,i,5,35,I0,10))}}for(let r=0;r<11;r++)t.box(l*(13+r*19),78,f-4,15,3,5,r%3?it:r1),t.box(l*(7+r*10),-13,f+12,4,1,19,Ft);t.box(l*110,30,f+3,2,65,3,k1),t.box(l*59,64,f,99,3,4,k1);for(let r=0;r<8;r++)t.box(l*151,3+8*r,f-5,9,5,9,r%2?r1:u0);a&&ve(t,e,l*82,29,f+34,15,[Math.PI/2,0,l*Math.PI/2])}if(a){for(let l=0;l<26;l++)t.box(0,-13.189,f+l*34+10,1.1,.38,17,Ut);for(let l=1;l<13;l++){const r=f+76*l-74;t.box(0,66,r,179,6,5,s),t.box(0,61,r,84,6,5,u0),t.box(0,59,r-3.3,43,1.3,1.2,lt)}}}function vn(t){const e=[];for(const a of _t){for(let o=0;o<3;o++)e.push([a*(72+o*139),0,t?2375:2520,o===2?48:60]);for(let o=0;o<2;o++)e.push([a*(125+o*112),-106,t?2300:2460,40]);e.push([a*(t?602:502),12,t?1770:2110,62])}return e}function Zr(t,e,a,o,s,f,d){const m=d?24:12;t.at(e,a,o,[0,0,0],()=>{t.coat(()=>t.lathe(0,0,[[-5*s,s],[-3*s,1.42*s],[-1.4*s,s],[-.7*s,.79*s],[0,s],[-.09*s,.79*s],[-.62*s,.61*s]],l=>l===2?u0:l>3?G0:I0,m,!1),ke.satin),t.tube(0,0,-.4*s,.7*s,.11*s,f?new ge(13,1.7,.48):new ge(3,9,22),m);for(let l=0;l<(d?7:2);l++)t.tube(0,0,-(1.24+l*.3)*s,s*(1+l*.08),s*.11,l===4?Ut:u0,m);if(d)for(let l=0;l<16;l++){const r=l*J/16;t.box(s*.944*Math.cos(r),s*.944*Math.sin(r),-s*.32,s*.141,s*.25,s*.63,G0,[0,0,r])}})}function ia(t,e,a,o,s,f,d){t.at(e,a,o,[0,0,0],()=>{t.fair([[-238,41,-78,7],[-88,59,-93,s*.63],[96,77,-99,s],[182,29,-73,67]],u0,.4,12,2);for(let m=0;m<6;m++){const l=73+13*(m%3),r=s*(.29+m*.121);if(t.hull([[-94+m*15,l*.74,r,r+22],[13,l,r,r+28],[149,l*.73,r-16,r+26]],m===4?d?8464672:2175569:Ft),t.box(0,r+7,-96+m*15,l*1.5,4,6,de),f)for(let i=0;i<16;i++)t.box((i-7.5)*l*.09,r+8,-100+m*15,l*.066,2.5,2,i%5?lt:u0)}for(const m of _t)if(t.box(m*80,s*.82,40,29,s*.44,41,I0),t.box(m*82,s*1.11,40,6,s*.27,8,u0),t.box(m*82,s*1.254,40,5,5,5,r1),t.tube(m*112,s*.811,47,22,49,I0,10,[0,Math.PI/2,0]),f)for(let l=0;l<7;l++)t.box(m*93,s*.65,35+l*11,8,61,6,l%2?de:G0);t.tube(0,s*1.09,51,15,.36*s,I0,10,uo),t.tube(0,s*1.247,51,34,11,u0,12,uo),t.box(0,s*1.36,51,4,.22*s,4,Ft),t.box(0,s*1.47,51,5,6,5,r1)})}function Jr(t,e,a,o,s,f,d){const m=d0(12569+a*608+o),l=a?38:17;for(let c=0;c<3;c++){const h=e[c],u=e[c+1],v=b=>b[5]+o*b[1]*(a?.91:.978),p=v(u)-v(h),g=Math.hypot(p,u[0]-h[0]),y=Math.atan2(p,u[0]-h[0]),w=Math.max(1,Math.round(g/(a?189:141)));t.at((v(h)+v(u))*.5,0,(h[0]+u[0])*.5,[0,y,0],()=>{if(!c){t.box(0,-12,0,l+30,47,g*.9,f),t.box((16+l*.5)*o,-12,0,6,6,g*.63,it);return}const b=a?74:83;t.box(-o*8,-3,0,2*l+47,b+8,g+3,de),t.box(o*l,-b*.44,0,61,17,g,u0),t.box(o*(l+6),b*.43,0,51,12,g,I0);const M=g/w;for(let A=0;A<w;A++){const R=M*(A+.5)-g*.5,z=M*m(.71,.97),x=l+m(9,19);t.box(o*x,6,R,24,42,z,u0),t.box(o*(x+12),9,R,4,10,z*.84,de),t.box(o*(x+15),10,R,4,3.7,z*.76,(c+A)%3?it:lt);const S=(A+o+c)%3===0;S&&(t.tube(o*(x+7),-2,R,37,47,I0,12,[0,Math.PI/2,0]),t.tube(o*(x+32),-2,R,28,9,f,12,[0,Math.PI/2,0]),t.tube(o*(x+37),-2,R,18,7,u0,10,[0,Math.PI/2,0]));for(const k of _t){const T=m(35,79);t.box((x-13)*o,k*(b/2+5),R,T,22,z,(A+3*c)%7===0?d:A%3?G0:I0),t.box((x-27)*o,k*66,R+12,T+5,m(18,34),z*.56,A%4?u0:f)}if(s){for(let k=-3;k<=3;k++){const T=R+k*z/7;t.box((x+17)*o,8,T,6,17,m(2,6),A%2?u0:G0),t.box((x-8)*o,57,T,49,m(4,19),m(7,12),m()>.46?I0:de),t.box((x+18)*o,-27,T,12,m(7,21),9,k%2===0?G0:de)}t.box((x+12)*o,37,R-M*.41,27,32,14,f),t.beam([(x+7)*o,-51,R-z*.49],[(x+20)*o,36,R-z*.214],7,I0,9),S||t.box((x+23)*o,-12,R,9,8,z*.54,G0)}}})}const r=e[1],i=r[5]+o*r[1]*.51;t.box(i,r[2]+8,r[0]+115,76,61,176,G0);const n=o===1?134:81;t.tube(i,r[2]-n*.5,r[0]+108,5,n,u0,7,uo),t.tube(i,r[2]-n,r[0]+108,6,7,r1,7,uo);for(let c=0;c<3;c++)t.box(i,r[2]-n*(.32+.178*c),r[0]+108,13,11,52-c*9,c===1?f:I0),t.box(i,r[2]-n*(.32+.178*c),r[0]+86+c*4,6,4,9,it)}function ei(t,e){const a=new t0(84,955+t),o=a.rand,s=t?12696742:12896454,f=t?9971485:2570323,d=t?Ut:11482917,m=(r,i)=>i===6?u0:i===2&&r%4===1?f:i===0||i===4?G0:s;if(a.fair([[-1500,234,-135,150],[-880,424,-202,223],[280,493,-261,231],[980,491,-243,238],[2020,450,-190,188],[2230,319,-158,113]],m,t?.62:.36,24,2),Xr(a,t,e),e){const r=a.tile;a.tile=5.4;for(const i of _t)a.beam([i*122,4,Oe],[i*99,4,Oe-36],3.1,u0,6),a.beam([i*122,-11,Oe],[i*99,3,Oe-35],1.4,I0,3.2),a.box(99*i,5,Oe-32,19,3,12,u0),a.box(99*i,6.6,Oe-32,21,.4,2,Ut);a.at(-99,11.9,Oe-32,uo,()=>Qr(a,t)),a.at(99,8.52,Oe-32,[0,-.23,0],()=>Yr(a,t)),a.tile=r}const l=[];for(const r of _t){const i=t?[[-2670,24,-28,14,.2,417],[-2380,120,-99,87,.2,379],[-1760,205,-127,111,.2,396],[-1160,278,-141,183,.2,455],[-230,293,-188,155,.2,477],[930,258,-141,171,.2,469],[1420,217,-110,122,.2,492],[1660,97,-74,94,.2,598]]:[[-2450,46,-73,19,.25,293],[-2300,130,-109,110,.3,343],[-1600,175,-117,129,.25,371],[-1040,224,-146,153,.2,380],[560,212,-164,163,.25,422],[1330,193,-127,144,.23,414],[1760,145,-117,132,.25,470],[2010,83,-78,97,.24,502]];for(const c of i)c[5]*=r;if(l.push([i,r]),a.fair(i,m,t?.64:.31,e?24:12,e?3:1),t){for(const c of[-1,1]){const h=(u,v)=>u===1||u===5?f:v===2?s:G0;a.fair([[-1830,21,0,19,0,463*r],[-1220,124,21,124,0,664*r],[-721,158,4,115,0,845*r],[-90,157,-31,72,0,926*r],[712,150,-82,62,0,858*r],[1380,111,-55,36,0,727*r],[1620,42,-26,28,0,599*r]].map(([u,v,p,g,y,w])=>[u,v,Math.min(c*g,c*p)+c*99,Math.max(c*g,c*p)+c*99,y,w]),h,.67,16,e?4:2)}for(let c=0;c<17;c++){const h=-1220+151*c,u=910-230*(h/1230)**2;a.beam([r*479,0,h],[r*u,95,h+179],32,c%5?u0:d,54),a.beam([r*u,95,h],[r*u,-105,h+60],32,u0,45),a.box(r*u,8,h,55,31,91,f)}}else{a.hull([[-1510,54,-25,42,.3,r*581],[-815,112,-87,4,.24,r*690],[1060,92,-88,17,.2,r*701],[1620,66,-32,19,.25,r*550]],f),a.box(r*621,-31,0,167,69,2270,de);for(let c=0;c<12;c++){const h=-1e3+c*181,u=r*(c%4===0?738:711);if(a.hull([[h,60,-112,12,.25,u],[h+28,90,-142,34,.2,u],[h+137,94,-147,33,.19,u],[h+161,72,-124,22,.26,u]],c%5===0?d:s),a.box(u,-56,h+165,171,72,21,G0),a.box(u+r*92,-41,h+75,4,15,122,f),a.box(u+r*95,-41,h+87,6,5,87,c%4?it:lt),e)for(let v=0;v<8;v++)a.box(u+r*91,-84,h+25+v*15,13,31,8,G0)}}const n=t?731:605;a.box(r*(n-60),12,110,154,107,2620,de);for(let c=0;c<20;c++){const h=-1270+c*136,u=(n+60*Math.sin(c/20*Math.PI))*r;if(a.box(u,37,h,86,19,131,c%6?I0:d),a.box(u,-27,h,114,26,132,c%3?u0:G0),a.box(u,5,h,58,58,132,u0),a.box(u+r*32,9,h,9,3,102,c%3?it:lt),e){for(let v=0;v<10;v++)a.box(u+r*38,-9,h+11*v-55,28,o(5,19),o(3,9),v%2?I0:u0),a.box(u+r*32,9,h+11*v-55,11,5,2,de);a.box(u+r*21,55,h,27,17,115,f),a.tube(u+r*20,65,h,6,147,u0,8)}}for(let c=0;c<17;c++){const h=-1440+c*181,u=r*(t?478:406),v=130+36*Math.sin((c+1)*.191);if(a.hull([[h,97,80,v,.31,u],[h+32,128,71,v+31,.18,u],[h+167,120,66,v+25,.22,u]],c%7===0?f:a0(s,o(.61,1.1))),a.box(u+r*56,v+27,h+96,27,9,112,c%4?f:d),e)for(let p=0;p<5;p++)a.box(u-r*51,v+31,h+44+23*p,o(61,114),o(5,21),18,p%3?G0:u0)}for(let c=0;c<5;c++)a.box(r*301,117,-2249+139*c,107,39,120,c===2?f:I0),a.box(r*280,138,-2249+139*c,31,5,128,d);a.coat(()=>a.tube(r*231,-177,464,75,3160,I0,12),ke.satin);for(let c=0;c<14;c++){const h=-864+203*c;if(a.box(r*220,-237,h,192,58,149,c%4===0?f:u0),a.box(r*220,-271,h,156,16,136,G0),a.box(r*217,-280,h,105,6,7,lt),e)for(let u=0;u<5;u++)a.box(r*217,-284,h+21*u-47,116,19,11,u0)}(t||r>0)&&ia(a,r*(t?484:339),175,t?210:780,t?220:355,e,t),!t&&r<0&&ia(a,-358,173,1190,166,e,t)}a.hull([[-2451,159,-139,-69],[-2201,230,-197,-68],[-1390,239,-221,-60],[1110,161,-358,-147],[2100,124,-217,-66]],(r,i)=>i===6?f:s),a.hull([[-2413,155,77,108],[-2250,221,82,180],[-1120,262,87,241],[116,233,158,257],[1600,259,175,275],[2040,201,93,145]],(r,i)=>i===2?f:s);for(let r=0;r<19;r++){const i=-2040+r*212,n=i<-1e3?190+(i+2040)*.052:i>1500?259-(i-1500)*.26:251+i*.015,c=161+o(-25,28);a.box(0,n-26,i,c*2,72,198,r===4||r===15?d:s),a.box(0,n+9,i,111,13,205,f);for(const h of _t)if(a.box(h*132,n+9,i,52,22,153,u0),a.box(h*132,n+22,i,33,5,117,G0),e)for(let u=0;u<8;u++){const v=o(3,23);a.box(h*o(88,157),n+25+v/2,i-80+21*u,o(22,65),v,o(6,21),o()>.5?I0:de)}}t&&ia(a,0,259,1020,318,e,t);for(const r of rs("carrier",t)){const{x:i,y:n,z:c}=r;a.box(i,n-17,c,120,39,101,u0),a.tube(i,n-5,c,34,21,Ft,12,uo)}a.box(0,144,-2393,181,56,28,f),ve(a,t,0,143,-2407.7,72,[-Math.PI/2,Math.PI,0],e),a.box(0,285,-655,233,24,149,G0),ve(a,t,0,298,-655,204,[0,0,0],e);for(const r of _t){const i=r*(t?975:787);a.box(i,0,0,64,173,318,f),ve(a,t,i+r*33,0,0,219,[Math.PI/2,0,-r*Math.PI/2],e),a.box(r*275,-4,2210,252,194,76,u0)}for(const[r,i,n,c]of vn(t))Zr(a,r,i,n,c,t,e);for(const[r,i]of l)Jr(a,r,t,i,e,f,d);return a}const e1=12040373,d1=14801866,W0=4344400,kt=1646373,be=8422282,Lo=12417592,Ht=12333862,ea=new ge(4,9,19),zt=new ge(15,1.5,.55),bn=new ge(2.3,1.65,.86),is=[Math.PI/2,0,0],dt=[-1,1];function ta(t,e){return t==="carrier"?vn(e):t==="frigate"?Jn[e].map(([a,o,s,f])=>[a,o*Ga(e),s,f]):t==="interceptor"?er[e]:t==="special"?dt.map(a=>e?[a*32,0,61,6]:[a*24,2,83,8]):t==="heavy"?e?[[-1.6,.08,4.4,.96],[1.6,.08,4.4,.96]]:[[-3,.1,7.8,.93],[3,.1,7.8,.93]]:t==="jet"?dt.map(a=>[a*.95,0,e?8.7:7.95,.595]):[]}function ls(t,e,a,o,s,f,d){t.at(e,a,o,[0,0,0],()=>{if(t.coat(()=>t.lathe(0,0,[[-4*s,s*.77],[-2.7*s,s*1.11],[-1.12*s,s],[-.78*s,s*.87],[-.59*s,s],[-.08*s,s*.85],[0,s*.8],[-.07*s,s*.61],[-.52*s,s*.58]],m=>m===0||m===3||m===6?be:W0,d?20:8,!1),ke.satin),t.tube(0,0,-.21*s,s*.665,.14*s,f?zt:ea,12),!!d){for(let m=0;m<14;m++){const l=m*J/14;t.box(s*.93*Math.cos(l),s*.93*Math.sin(l),-.44*s,s*.06,s*.16,s*.79,m%3?be:Lo,[0,0,l])}for(let m=0;m<4;m++)t.tube(0,0,(-1.41-m*.27)*s,1.117*s,.091*s,m===2?Lo:e1,16)}})}function gn(t,e,a){const o=[[-2,.04,.52,.65],[-1,.63,.51,1.34],[0,.756,.59,1.64],[1.3,.64,.4,1.42],[2.1,.05,.68,.89]];t.at(0,.12,e,[0,0,0],()=>{if(t.fair(o.map(([s,f,d,m])=>[s,f+.11,d-.45,m-.134]),kt,.86,a?16:8,1),t.coat(()=>t.fair(o,5654585,.95,a?24:8,a?3:1),ke.metal),a)for(const[s,f]of[[1,-1],[2,.37],[3,1.36]]){const d=o[s][3];t.lathe(0,.67,[[f-.027,o[s][1]+.025,d-.623],[f+.036,o[s][1]+.025,d-.623]],W0,20,!1)}})}function ti(t,e){const a=new t0(5.2,123+t),o=t?5792359:10660014,s=t?Ht:2440020,f=t?8.2:7.5;a.fair([[-10.9,.021,-.36,-.31],[-8.63,.56,-.62,.12],[-5.1,1.04,-.71,.86],[-2.4,1.67,-.86,1.01],[1.6,2.31,-.54,.84],[4.5,1.97,-.46,.77],[f-1,1.3,-.41,.43]],(d,m)=>d?m===6?W0:o:be,.58,e?20:8,e?3:1),gn(a,-4.37,e);for(const d of dt){const m=(l,r,i,n)=>a.plate(l.map(([c,h])=>[d*c,h]),r,i,n,.21);if(a.fair([[-4,.34,-.21,.14,0,1.42*d],[-3.13,.69,-.71,.51,0,1.43*d],[1,.88,-.97,.93,0,1.09*d],[f-1,.64,-.67,.72,0,.95*d]],(l,r)=>l===0&&r<1?kt:r===6?W0:o,.59,e?16:8,1),a.box(1.5*d,-.06,-3.61,.71,.65,.12,kt,[.26,d*.53,0]),m(t?[[1.5,-3],[7.08,4.34],[6.75,5.2],[1.48,5.86]]:[[1.23,-4],[7.6,2],[7.34,3.58],[1.43,5.48]],-.135,.19,o),m([[1.71,3.4],[4.4,6.55],[4.2,7.6],[1.54,7.1]],-.25,-.075,be),t&&m([[1.04,-5.2],[3.8,-2.57],[3.44,-1.9],[1.08,-2.38]],.11,.25,be),a.at(1.68*d,.35,3.22,[0,0,d*1.08],()=>{m([[0,-1.16],[2.98,2.4],[2.86,3.64],[.1,3.23]],-.114,.102,o),m([[2.54,2.12],[2.98,2.41],[2.87,3.64],[2.49,3.56]],-.118,.105,s)}),e){a.box(d*4.4,.17,t?5.25:4.21,4,.035,.06,kt,[0,d*(t?.11:.315),0]),a.box(d*3.06,.19,2,.04,.023,3.48,W0),ve(a,t,d*4.47,.208,t?3.55:2.68,1.61);for(let l=0;l<6;l++)a.box(d*1.79,.62,1.1+l*.181,.58,.169,.09,W0);a.tube(d*2.04,.33,6.19,.09,2,kt,6),a.box(d*(t?7:7.52),.11,t?4.55:2.21,.098,.093,.25,d<0?zt:ea)}}for(const d of ta("jet",t))ls(a,...d,t,e);return a}function oi(t,e){const a=new t0(5.1,1902+t),o=t?8598321:14538181,s=t?Lo:2175810,f=e?24:8;a.fair(t?[[-7,.28,-.09,.04],[-4,2,-.71,.87],[-1,3.11,-1.14,1.09],[2.4,2.35,-.97,.82],[3.7,1.49,-.7,.78]]:[[-9,.29,-.23,.11],[-6,.82,-.61,.52],[-2,1.62,-.94,1.15],[3.8,1.58,-1.13,.97],[6.38,.51,-.48,.53]],(d,m)=>m===6||m===4?W0:d===1?s:o,.56,f,e?2:1),gn(a,t?-1.91:-2.1,e);for(const d of dt)if(t?(a.fair([[-4,.14,-.06,.16,0,d*1.5],[-2,2.84,-.53,.54,0,d*4.2],[.2,3.97,-.81,.87,0,d*5.18],[2.65,2.4,-.33,.94,0,d*6.04],[5,.25,.56,1.42,0,d*7.64]],(m,l)=>l===0?Lo:l===2&&m===1?d1:m===2?s:o,.74,f,e?3:2),a.plate([[3*d,-2],[7*d,-1.44],[7*d,1.23],[4*d,2]],.26,.94,o,.31),a.tube(d*7.46,.67,2.72,.31,4.6,kt,f)):(a.plate([[1*d,-3],[9.8*d,3.3],[9.9*d,5.31],[1*d,3.7]],-.42,.24,o,.14),a.fair([[-7.8,.41,-.32,.09,0,d*3],[-4,1.03,-.76,.93,0,d*3],[-1,1.31,-1.02,1.21,0,d*3],[4,1.22,-1.21,1.47,0,d*3],[6,.86,-.97,1,0,d*3]],(m,l)=>m===1?Ht:l===2?o:s,.52,f,1),a.plate([[d*5,-.28],[d*6.65,.91],[d*6.8,4.75],[d*5,4.45]],.13,.32,Ht),a.at(d*3.27,.71,2.8,[0,0,d*.99],()=>a.plate([[0,-2],[3*d,1.92],[3.3*d,3.89],[0,2.5]],-.14,.14,s,.12)),a.tube(d*9.21,.02,3.32,.206,5.78,W0,f)),e){ve(a,t,t?d*5.3:d*5.76,t?.957:.337,t?.01:2.64,1.32);for(let m=0;m<6;m++)a.box(d*(t?4:3),t?.92:1.4,1.06+m*.191,.85,.15,.089,W0);a.box(d*(t?7.54:9.25),t?.68:.05,t?5.04:6.26,.17,.17,.16,d===1?zt:ea)}for(const d of ta("heavy",t))ls(a,...d,t,e);return a}function ai(t,e){const a=new t0(15,870+t),o=e?32:12,s=t?11837571:12763322,f=t?10036505:2572377;a.fair([[-83,6,-4,6],[-44,20,-15,14],[8,22,-15,19],[49,21,-14,17],[68,14,-7,11]],(d,m)=>m===2?f:s,.55,o,2);for(const d of dt){if(a.box(d*19,0,11,29,12,49,W0),t){for(const m of dt)a.at(0,0,-9,[0,0,d*m*.61],()=>{if(a.fair([[-48,2,-1,2,0,d*68],[-18,11,-5,7,0,d*61],[16,15,-6,9,0,d*43],[42,14,-7,7,0,d*27]],(l,r)=>l===2||r===6?f:s,.63,o,1),a.tube(d*66,0,-38,2,43,Lo,8),a.tube(d*66,0,-60,1.8,5,zt,8),e)for(let l=0;l<17;l++)a.box(d*(60-l*1.41),7,-19+2.7*l,15,1.9,1.35,W0,[0,-d*.43,0])});a.tube(d*32,0,25,10,49,f,12)}else{a.lathe(d*24,2,[[-69,4],[-42,11],[32,12],[66,9]],m=>m===1?be:f,o);for(let m=0;m<6;m++){const l=m*15-43;a.tube(24*d,2,l,12.64,4,s,o),a.box(32*d,-6,l,13,22,14,m===2?Ht:s),e&&a.box(39*d,-3,l,2,6,11,si)}a.box(d*16,-18,12,8,7,90,W0)}for(let m=0;m<9;m++)a.box(d*(9+m*.83),9,-56+m*5,3,3.5,2,bn)}if(t){a.tube(0,0,-73,19,11,zt,o);for(let d=0;d<3;d++)a.lathe(0,0,[[-62+18*d,29],[-58+18*d,31],[-56+18*d,24],[-63+18*d,23],[-62+18*d,29]],d===1?Lo:W0,o,!1)}else a.box(0,21,14,16,19,36,f),a.hull([[-23,12,24,28],[14,24,24,35],[41,10,21,32]],d1),a.box(0,30,-15,26,3,4,kt);a.box(0,20,-29,26,15,21,be),ve(a,t,0,27.6,-29,22,[0,0,0],e);for(const d of ta("special",t))ls(a,...d,t,e);return a}const si=new ge(.2,2,4);function ni(t,e){const a=new t0(8),o=t?Ht:3691125;a.tube(0,0,0,6,9,W0,10,is),a.hull([[-6,3,-2,5],[-2,6,-4,5],[5,5,-3,3]],o);for(const s of dt)a.tube(s*3,1,-7,1.52,13,e1,8),a.tube(s*3,1,-13,.94,8,W0,8),a.tube(s*3,1,-17,1.26,.9,t?zt:ea,8);return a}function ri(t,e){const a=or(t,e),o=Ga(t);for(const s of rs("frigate",t))a.beam([s.x*.49,0,s.z],[s.x,s.y/o-6,s.z],19,W0,31),a.tube(s.x,s.y/o-9,s.z,13,9,be,10,is),a.box(s.x,s.y/o-12,s.z,19,9,28,t?Ht:d1);if(e)for(const s of dt){const f=s*(t?244:138),d=t?-182:251;a.box(f,t?79:47,d,t?85:56,t?29:8,t?59:34,be),ve(a,t,f,t?94:51.4,d,t?73:48)}return a}function ii(t,e){const a=tr(t,e);return e&&ve(a,t,t?-2.87:-6.22,t?.36:.081,t?-1:2.93,1.58),a}function ws(t,e,a){const o=new t0(18),s=(f,d,m,l,r=16)=>o.tube(0,f,0,d,m,l,r,is);if(!a){s(-11,20,9,W0),s(-5,15,5,e1),s(0,9,6,kt);for(const f of dt)o.box(f*17,-7,0,7,16,17,f===1?be:Ht);return ve(o,t,17,1.1,0,6.8),o}s(-93,107,36,W0,12),s(-74,82,22,e1),s(-40,51,68,W0),s(0,41,79,zt),s(52,47,23,be),s(80,27,53,Ht),s(138,7,86,e1),s(182,5,6,zt);for(let f=0;f<6;f++){const d=J*f/6;o.at(0,0,0,[0,d,0],()=>{if(o.hull([[19,16,-77,131],[49,14,-80,98],[78,9,-92,-9]],f%2?d1:10104352),o.box(0,11,62,5,78,6,zt),f===0&&(o.box(0,-11,78,26,17,2,W0),ve(o,t,0,-11,79.15,22,[Math.PI/2,0,0])),e)for(let m=0;m<7;m++)o.box(0,-33+m*8,67,16,3,4,W0)}),s(57+f*9,47-f*2,3,f%3?be:bn)}return o}function li(t){const e=new t0(1.7);for(const o of[-1,0,1]){const s=o*1.86,f=o?2.18:-4.78,d=o?.419:.336,m=d-2.28;e.beam([s*.83,-.43,f-.37],[s,m,f],.166,d1,.166,8),e.beam([s*.78,-.53,f+.76],[s,m+.24,f],.114,be,.114,6);for(const l of dt)e.tube(s+l*.15,m,f,d,.19,kt,16,[0,Math.PI/2,0]),e.tube(s+l*.15,m,f,d*.47,.212,be,12,[0,Math.PI/2,0])}const a=e.mesh(new D0,t).geometry;return a.setAttribute("access",new fo(new Uint8Array(a.attributes.position.count).fill(150),1,!0)),a}const ci={carrier:ei,frigate:ri,interceptor:ii,heavy:oi,special:ai,jet:ti,battery:(t,e)=>ws(t,e,!1),node:(t,e)=>ws(t,e,!0),mount:ni},La=t=>["carrier","frigate","special","node"].includes(t);function*fi(){for(const[t,e]of Object.entries(ci))for(const a of["node","battery"].includes(t)?[1]:[0,1])for(const o of["mount","battery","node"].includes(t)?[!0]:[!1,!0])yield{type:t,side:a,fine:o,build:e}}function di(t,e){const{type:a,side:o,fine:s,build:f}=t,d=f(o,s).mesh(new D0,e).geometry;return a==="frigate"&&d.scale(1,Ga(o),1),d}const la=j(),No=j(),go=j(),yo=j(),_1=j(),t1=j(),ca=new wr,Dt={position:j(),velocity:j(),jolt:0};function ui(t){const e=new B0(t);return e.castShadow=!0,t.computeBoundingSphere(),en(e)}function Ms(t,e,a,o,s=0){No.subVectors(e,t.p),go.subVectors(a,t.velocity);const f=go.length();if(!f)return o;go.divideScalar(f);const d=-No.dot(go);if(d<-t.radius||d>f*o+t.radius||No.lengthSq()-d*d>t.radius**2)return o;No.applyQuaternion(t.inv),go.applyQuaternion(t.inv);const m=f*o,l=t.shell?.obstruction(No,go,m,s)??m;return l<m?l/f:o}function cs(t,e,a,o){if(Math.min(e.y,e.y+a.y*o)>850)return o;const s=6/Math.max(1,a.length());let f=a.y<0?Math.max(0,(850-e.y)/a.y):0;for(;f<o;f+=s){if(yo.copy(e).addScaledVector(a,f),yo.y<-97||t.obstructed(yo.x,yo.y,yo.z))return f;if(yo.y>850&&a.y>=0)break}return o}function hi(t,e){return!t.shell||e.p.distanceToSquared(t.p)>(t.radius+22)**2?0:(Dt.position.subVectors(e.p,t.p).applyQuaternion(t.inv),Dt.velocity.subVectors(e.velocity,t.velocity).applyQuaternion(t.inv),Dt.jolt=0,t.shell.contact(Dt),Dt.jolt&&(e.p.copy(Dt.position).applyQuaternion(t.q).add(t.p),e.velocity.copy(Dt.velocity).applyQuaternion(t.q).add(t.velocity)),Dt.jolt)}function pi(t,e){const a=t.pilot.p;for(const s of t.vessels)s.death||!s.shell||s.p.distanceToSquared(a)>(s.radius+180)**2||(_1.subVectors(a,s.p).applyQuaternion(s.inv),t1.subVectors(e,s.p).applyQuaternion(s.inv),s.shell.clip(_1,t1),e.copy(t1).applyQuaternion(s.q).add(s.p));la.subVectors(e,a);const o=cs(t.plan,a,la,1);o<1&&e.copy(a).addScaledVector(la,Math.max(.19,o-.09))}function mi(t,e){const a=t.pilot.p;ca.origin.copy(a),ca.direction.copy(e);for(const o of t.vessels)if(!(o.death||!o.shell||ca.distanceSqToPoint(o.p)>o.radius**2)&&(_1.subVectors(a,o.p).applyQuaternion(o.inv),t1.copy(e).applyQuaternion(o.inv),o.shell.obstruction(_1,t1,14e3)<14e3))return!0;return a.y<800&&cs(t.plan,a,e,4e3)<4e3}function xi(t,e,a){const o=new Mr(.48,1.055,192,12);o.rotateX(-Math.PI/2);const s=[];function f(){const v=new S0({transparent:!0,blending:Qe,side:Wt,depthWrite:!1,forceSinglePass:!0,uniforms:{age:{value:0},noise:{value:e}},vertexShader:`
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
      }`}),p=new B0(o,v);return p.renderOrder=5,t.add(p),s.push(p),p}const d=new qo(new Qa(1,.18,1.68),a,720),m=d.geometry,l=new Float32Array(3*m.attributes.position.count);for(let v=0;v<l.length;v++)l[v]=.287;m.setAttribute("color",new fo(l,3)),d.instanceMatrix.setUsage(Ve),d.frustumCulled=!1,t.add(d);const r=d0(845),i=Array.from({length:139},()=>({dir:j(r(-1,1),r(-1,1),r(-1,1)).normalize().multiplyScalar(r(.21,1.25)),axis:j(r(-1,1),r(-1,1),r(-1,1)).normalize(),r:r(.31,1.17)})),n=new L0,c=j(),h=new k0,u=j();return function(p){d.count=0;let g=0;for(const y of p.waves)if(y.live&&y.p.distanceToSquared(p.pilot.p)<2e4**2){const w=s[g++]??f();w.visible=!0;const b=y.age/y.ttl;w.position.copy(y.p),w.quaternion.copy(y.q),w.rotateZ(.42),w.rotateX(.28),w.scale.setScalar(y.size*(.03+.95*Math.pow(b,.67))),w.material.uniforms.age.value=b}for(;g<s.length;g++)s[g].visible=!1;for(const y of p.blasts){if(!y.live||y.kind||y.p.distanceToSquared(p.pilot.p)>vi(y.size)**2)continue;const w=y.age/y.ttl;for(let b=0;b<16&&d.count<720;b++){const M=i[(Math.floor(y.seed*17)+b)%i.length];c.copy(y.p).addScaledVector(M.dir,y.size*(.01+2.23*w)),h.setFromAxisAngle(M.axis,y.age*(M.r*4+1)+y.seed),u.setScalar(y.size*.048*M.r*(1-w*w)),d.setMatrixAt(d.count++,n.compose(c,h,u))}}d.visible=d.count>0,d.instanceMatrix.needsUpdate=d.visible}}const vi=t=>Math.min(12e3,1600+t*16),Qt=j(),ks=j(),Ss=j(),ht=j(),zs=j(),bi=j(),gi=j(),{min:Bo,max:wo}=Math,fa=t=>Array.from({length:t},()=>({live:!1,p:j(),velocity:j()})),b0=t=>t&&!t.death&&!t.waiting;class yi{constructor(e){this.plan=e,this.rng=d0(87341),this.time=this.tick=this.index=this.fx=this.fired=this.flash=this.hit=this.streak=this.damage=0,this.shield=100,this.next=this.respawn=this.lost=this.eliminations=this.intercepts=0,this.lastHurt=this.lastKill=-10,this.pulses=fa(620),this.blasts=fa(310),this.waves=fa(12),this.inheritMotion=!0,this.target=null,this.ruptures=[],this.quake=0}burst(e,a,o=0,s=null){const f=this.blasts[this.fx++%this.blasts.length];return f.live=!0,f.size=a,f.kind=o,f.seed=this.rng(0,76),f.p.copy(e),s?f.velocity.copy(s).multiplyScalar(.28):f.velocity.setScalar(0),f.age=0,f.ttl=o?.28:a>80?this.rng(2.5,4.2):this.rng(1.1,2),f}wave(e){const a=this.waves.find(o=>!o.live)??this.waves[0];a.live=!0,a.age=0,a.p.copy(e.p),a.q=e.q,a.ttl=e.type==="carrier"?8.4:e.type==="frigate"?4.6:2.8,a.size=e.type==="carrier"?7100:e.type==="frigate"?1760:613,e.p.distanceTo(this.pilot.p)<a.size*2.7&&(this.quake=1)}destroy(e,a=!1){if(!e.death)if(e.hp=0,e.death=this.time||.001,e===this.pilot?(this.lost++,this.respawn=5,this.flash=0,this.shield=0):(a&&(this.eliminations++,this.lastKill=this.time),e.side&&e.airborne&&!e.surface&&this.intercepts++),e.type==="carrier"||e.type==="frigate"||e.type==="node"||e.type==="special"){const o=e.type==="carrier";this.ruptures.push({a:e,age:0,next:0,delay:o?2.3:e.type==="frigate"?1.15:.4}),e.breaking=!0,this.burst(e.p,o?404:130)}else this.burst(e.p,e.type==="battery"?48:29,0,e.velocity)}explosions(e){this.quake=Math.max(0,this.quake-e*.63);for(const a of[this.blasts,this.waves])for(const o of a)o.live&&((o.age+=e)>o.ttl&&(o.live=!1),o.p.addScaledVector(o.velocity,e));for(let a=this.ruptures.length-1;a>=0;a--){const o=this.ruptures[a],s=o.a,f=s.type==="carrier",d=f?1:s.type==="frigate"?.24:.081;if(o.age+=e,o.age>o.delay){s.breaking=!1,this.wave(s);for(let m=0;m<(f?32:14);m++)ht.set(this.rng(-430,430),this.rng(-145,190),this.rng(-1920,1920)).multiplyScalar(d).applyQuaternion(s.q).add(s.p),this.burst(ht,d*this.rng(490,1060)).velocity.subVectors(ht,s.p).multiplyScalar(this.rng(.04,.37));this.burst(s.p,d*1740,1),this.ruptures.splice(a,1)}else o.age>=o.next&&(ht.set(this.rng(-490,490),this.rng(-213,260),3910*(o.age/o.delay-.5)).multiplyScalar(d).applyQuaternion(s.q).add(s.p),this.burst(ht,this.rng(210,630)*d),o.next+=.045)}}hurt(e,a,o=!1,s=e.p){if(!(!b0(e)||this.time<e.grace)){if(e===this.pilot){if(this.time-this.lastHurt<.29)return;this.lastHurt=this.time,this.damage=.65;const f=Bo(this.shield,a);this.shield-=f,a-=f}else o&&(this.hit=.22,this.streak++),e.side&&(e.type==="node"||e.type==="special")&&(o?e.breach=this.time+6:(!e.breach||this.time>e.breach)&&(a=Math.min(a*.16,Math.max(0,e.hp-e.maxHp*.55)))),e.airborne&&this.time<e.field&&(a*=.62),e.airborne&&this.rng()<.26&&(e.breakUntil=this.time+this.rng(.7,1.67));e.hp=wo(0,e.hp-a),e.hp<=0?this.destroy(e,o):e!==this.pilot&&this.burst(s,e.airborne?9:o?25:13,1)}}select(e){const a=this.pilot,o=e?.origin??a.p,s=e?.direction??zs.set(0,0,-1).applyQuaternion(a.q);let f=null,d=1/0;for(const m of this.units){if(!m.side||!b0(m))continue;Qt.subVectors(m.p,o);const l=Qt.dot(s);if(l<0||l>6900)continue;if(m.shell){if(!m.giant){const h=m.type==="node"?67:0;Qt.y+=h;const u=Qt.dot(s),v=m.radius*.5+Math.min(90,l*.031);if(Qt.lengthSq()-u*u<v*v&&l<4180&&l*.74<d){f=m,d=l*.74;continue}}const c=Ms(m,o,gi.copy(s).multiplyScalar(x1).add(m.velocity),1.65);c<1.65&&c*x1<d&&(f=m,d=c*x1);continue}const r=(m.airborne?12:m.radius*.62)+Bo(75,l*.038),i=(Qt.lengthSq()-l*l)/(r*r);if(i>1||l>3740)continue;const n=i*385+l*.72-(m===this.target?78:0);n<d&&(f=m,d=n)}this.target=f}pulse(e,a,o,s,f=!1){const d=this.pulses[this.index++%this.pulses.length],m=e===this.pilot,l=m?x1:f?1510:ar;d.live=!0,d.p.copy(a),d.side=e.side,d.owner=e,d.player=m,d.age=0,d.large=f,d.stop=null;const r=bi.copy(s);if(o&&!o.giant){ks.subVectors(o.velocity,e.velocity);for(let n=0;n<2;n++)r.copy(s).addScaledVector(ks,a.distanceTo(r)/l)}if(!m){const n=r.distanceTo(a)*(f?.037:e.airborne?.023:.027);r.add(Qt.set(this.rng(-n,n),this.rng(-n,n),this.rng(-n,n)))}d.velocity.subVectors(r,a).setLength(l).add(e.velocity),d.ttl=f?5.7:m?1.42:1.54;for(const n of this.vessels){if(n===e||!b0(n)||!n.shell)continue;const c=Ms(n,d.p,d.velocity,d.ttl);c<d.ttl&&(d.stop=n,d.ttl=c)}const i=cs(this.plan,d.p,d.velocity,d.ttl);return i<d.ttl&&(d.stop=null,d.ttl=i),d.force=m?22:f?16:e.airborne?4:6,d}release(e){const a=this.pilot,o=this.target;if(this.next=this.time+.172,Ss.set(this.fired++%2?5.07:-5.07,-.28,-2).applyQuaternion(a.q).add(a.p),o&&!o.giant)ht.copy(o.p),o.type==="node"&&(ht.y+=67);else{const s=e?.direction??zs.set(0,0,-1).applyQuaternion(a.q);ht.copy(e?.origin??a.p).addScaledVector(s,o?Math.max(24,o.p.distanceTo(a.p)-o.radius*.36):1630)}this.pulse(a,Ss,o,ht),this.flash=.068}travel(e,a){const o=Bo(e.ttl,a);let s=o,f=null;const d=this.bySide[1-e.side];for(let m=0;m<d.length;m++){const l=d[m];if(!b0(l)||l.shell)continue;const r=l.radius*(l.airborne?e.player?1.37:.93:1),i=l.p.x-e.p.x,n=l.p.y-e.p.y,c=l.p.z-e.p.z;if(Math.abs(i)>r+92||Math.abs(n)>r+92||Math.abs(c)>r+92)continue;const h=e.velocity.x-l.velocity.x,u=e.velocity.y-l.velocity.y,v=e.velocity.z-l.velocity.z,p=wo(0,Bo(s,(i*h+n*u+c*v)/wo(.1,h*h+u*u+v*v)));(i-p*h)**2+(n-p*u)**2+(c-p*v)**2<r*r&&(s=p,f=l)}if(e.p.addScaledVector(e.velocity,s),e.age+=s,e.ttl-=o,f||e.ttl<=0){e.live=!1;const m=f??e.stop;b0(m)&&m.side!==e.side?this.hurt(m,m===this.pilot?e.force*1.41:e.force,e.player,e.p):e.stop&&this.burst(e.p,10,1)}}fight(e,a,o){this.flash=wo(0,this.flash-e),this.hit=wo(0,this.hit-e),this.damage=wo(0,this.damage-e),this.respawn||(this.time-this.lastHurt>5&&(this.shield=Bo(100,this.shield+e*7)),(this.tick%4===0||a.firing&&this.time>=this.next)&&this.select(o),a.firing&&this.time>=this.next&&this.release(o));for(const s of this.pulses)s.live&&this.travel(s,e);this.explosions(e)}}const St=[[-6.15,.492,.389,.512],[-5.72,.716,.436,.851],[-5.19,.828,.491,1.277],[-4.63,.919,.531,1.703],[-4.2,.972,.571,1.949],[-3.88,.996,.591,2.067],[-3.46,1.018,.598,2.128],[-2.871,1.019,.625,2.141],[-2.341,.982,.648,2.049],[-1.849,.928,.671,1.862],[-1.26,.855,.674,1.545],[-.954,.749,.661,1.261]],Fa=St.length-1,Ua=t=>St[t+1][0]-St[t][0],S1=(t,e)=>(St[t+1][e]-St[t][e])/Ua(t);function As(t,e){if(!t)return S1(0,e);if(t===Fa)return S1(Fa-1,e);const a=S1(t-1,e),o=S1(t,e);return a*o<=0?0:2*a*o/(a+o)}function wi(t){let e=0;for(;e<Fa-1&&t>St[e+1][0];)e++;const a=(t-St[e][0])/Ua(e);return St[e].map((o,s)=>o+(St[e+1][s]-o)*a*a*(3-2*a)+a*(1-a)*Ua(e)*((1-a)*As(e,s)-a*As(e+1,s)))}const Ts=n0.smoothstep;function pt(t,e,a=0){const[,o,s,f]=wi(t),d=Math.cos(e),m=Math.sin(e);return j((o+a)*d*Math.pow(1.012/(d*d+.012),.053),s+(f-s+a)*m*Math.pow(1.024/(m*m+.024),.101),t)}const re=(t,e)=>Array.from({length:t+1},(a,o)=>e(o/t,o)),Ce=1842461,J0=3289907,Xe=7103318,da=10985104,Mo=8947323,Oo=13223093;function Mi(){return ut(1024,256,t=>{t.fillStyle="#272624",t.fillRect(8,16,98,225),t.fillStyle="#ebe4cf",t.font="bold 59px Helvetica Neue, Arial",t.fillText("7",38,117),t.fillRect(33,146,48,9),t.fillRect(33,163,48,9),t.fillStyle="#262626",t.font="600 56px Helvetica Neue, Arial",t.fillText("CANOPY   RELEASE",136,68),t.font="500 37px Helvetica Neue, Arial",t.fillText("PUSH   TO   UNLOCK",139,138),t.fillText("LIFT   HANDLE   FULLY",139,184),t.fillRect(137,218,572,6),t.beginPath(),t.moveTo(750,86);for(const[a,o]of[[893,86],[893,34],[1010,125],[893,217],[893,168],[750,168]])t.lineTo(a,o);t.closePath(),t.fill();const e=d0(147);for(let a=0;a<1470;a++)t.clearRect(e(0,1024),e(0,242),e(1,8),e(1,4))})}function ki(t,e){const a=new D0,o=new t0(4.8),s=new t0(2.3),f=new t0;t.add(a);const d=re(66,u=>re(64,v=>pt(-6.15+u*5.196,v*Math.PI)));s.surface(d,16777215,!1,!1);const m=(u,v,p)=>{const g=(y,w,b,M)=>o.beam(u.clone().addScaledVector(v,y).toArray(),u.clone().addScaledVector(v,w).toArray(),b,M,b,8);g(-.005,.0012,p,J0),g(.0011,.003,p*.76,Mo)};function l(u,v,p,g,y){const w=[-.013,.007,.012,.009,.014,p*.86,p,p,p*.81,.013,.009,.011,.006,-.014],b=[-1,-.985,-.928,-.839,-.8,-.715,-.64,.64,.715,.8,.84,.937,.987,1],M=[J0,Ce,Xe,Ce,Mo,g,g,g,da,Ce,Xe,Ce,J0],A=b.map((R,z)=>re(60,x=>{const S=x*Math.PI;return pt(u(S)+R*v,S,w[z])}));if(o.surface(A,R=>M[R],!1,!1,.975),y)for(let R=7;R<=53;R+=2){const z=R*Math.PI/60;for(const x of[-1,1]){const S=u(z)+x*v*.477,k=pt(S,z,p),T=k.clone().sub(pt(S,z,0)).normalize();m(k,T,.0092)}}}l(u=>-3.791-.121*Math.sin(u),.087,.029,3289910,!0),l(u=>-2.453+.21*Math.sin(u),.115,.047,7697258,!0),l(()=>-6.096,.052,.019,J0,!1),l(()=>-1.02,.06,.026,J0,!1);const r=re(18,(u,v)=>re(48,p=>{const g=p*Math.PI,y=-2.404+.21*Math.sin(g);return pt(n0.lerp(y,-.989,u),g,v===12?.018:.025)}));o.surface(r,(u,v)=>u===11?J0:u===12?Mo:v<9||v>38?Xe:v===9||v===38?J0:Oo,!1,!1);const i=re(40,u=>{const v=(1-u)*Math.PI;return pt(-2.453+.21*Math.sin(v),v,-.045)});o.surface([i,i.map(u=>u.clone().add(j(0,0,.065)))],J0,!1,!1);const n=[.046,.008,-.029,-.066].map((u,v)=>re(46,p=>{const g=(1-p)*Math.PI;return pt(-2.453+.21*Math.sin(g)-[.087,.102,.082,.054][v],g,u)}));o.surface(n,u=>[Xe,Ce,J0][u],!1,!1,.965),o.face(i.map(u=>u.clone().add(j(0,0,.061))),3618868);for(const[u,v,p]of[[-.036,.037,J0],[-.078,.014,Xe],[-.095,.007,Ce]])o.hose(re(27,g=>{const y=g*Math.PI;return pt(-2.474+.197*Math.sin(y),y,u).toArray()}),v,p,10,42);for(const u of[-1,1]){o.at(.331*u,1.925,-2.309,[.193,0,-.438*u],()=>{o.barrel(0,0,[[-.091,.037],[-.08,.047],[-.031,.049],[-.021,.066],[.081,.075]],x=>x===0?Xe:x===2?Ce:Mo,14,!0);for(const x of[-.054,.054])o.tube(x,0,-.024,.007,.014,da,8)});const v=re(12,x=>[u*(.49+.13*x),1.789-.111*x,-2.41+.141*x]);o.hose(v,.016,J0,8,14);for(let x=0;x<4;x++){const[S,k,T]=v[1+x*3];o.tube(S,k,T-.01,.011,.015,x===1?Xe:Mo,10)}const p=x=>u>0?x:Math.PI-x,g=x=>.252+.039*Ts(x,-5.95,-4.08)+.083*Ts(x,-3.65,-2.18),y=(x,S,k)=>pt(x,p(g(x)+S),k),w=[[-.455,-.038],[-.377,.034],[-.23,.079],[-.13,.083],[-.082,.079],[-.078,.076],[-.073,.083],[-.031,.078],[.004,.063],[.018,.038],[.025,.032],[.028,.021],[.04,.018],[.047,.008],[.049,-.014]],b=[Xe,da,Oo,Oo,J0,J0,Oo,Oo,Mo,J0,Xe,Ce,J0,Ce],M=re(62,x=>{const S=-6.087+x*5.088,k=w.map(([T,C])=>y(S,T,C));return u>0?k:k.reverse()});o.surface(M,(x,S)=>b[u>0?S:b.length-1-S],!1,!1,.982);for(let x=0;x<48;x++){const S=-5.657+x*.09,k=y(S,-.043,.081),T=j(u,.285,0).normalize();m(k,T,.0074)}const A=(x,S,k,T,C,E)=>{const q=re(6,V=>{const U=x+(S-x)*V,L=re(3,_=>y(U,k+(T-k)*_,C));return u>0?L:L.reverse()});o.surface(q,E,!1,!1)};A(-2.991,-2.763,-.182,-.098,.085,J0),A(-2.98,-2.774,-.176,-.104,.087,Xe),A(-2.95,-2.787,-.163,-.117,.091,Ce),A(-2.942,-2.812,-.15,-.123,.095,13208630);const R=u<0?-3.508:-2.74,z=re(12,x=>re(5,S=>y(R+x*.49,-.181+.081*(u>0?S:1-S),.087)));f.surface(z,16777215,!1,!1,.9,(x,S)=>[u<0?x/12:1-x/12,u<0?1-S/5:S/5])}const c=re(29,u=>re(38,v=>{const p=1-2*v,g=1-p*p,y=-5.978+1.741*u+.097*(1-g)*u,w=.494+.247*u,b=.466+.605*u+u*g*.094-(1-g)*(.031+.206*u),M=.011*Math.sin(17*v+3*u)*Math.sin(38*v-7*u)+.008*Math.sin(61*v+1.73*u);return j(w*p,b+Math.sin(Math.PI*u)*(M-.053),y)}));o.surface(c,(u,v)=>u===3||v===5||v===32?4671040:2566185,!1,!1);for(let u of[6,31,19])o.hose(c.map(v=>v[u].toArray()),.009,Ce,6,29);for(const u of[-1,1])o.at(.39*u,.866,-4.759,[-.304,.115*u,-.146*u],()=>{o.box(0,0,0,.219,.031,.319,J0),o.box(0,.019,0,.188,.011,.296,Ce);for(let v=0;v<11;v++)o.box(0,.026,-.125+v*.025,.17,.007,.009,6710627,[-.259,0,0])});o.mesh(a,e.rubber),f.mesh(a,e.label(Mi(),!0),!1);const h=s.mesh(a,e.glass,!1);return h.renderOrder=80,{canopy:a,windshield:h}}function Si(t,e){const a=[],o=[],s=[],f=[],d=[],m=[],l=j(0,0,1);function r(u,v,p,g,y,w,b,M,A){const R=j(g,y,w).normalize(),z=new k0().setFromUnitVectors(l,R);t.at(u,v,p,z,()=>{t.barrel(0,0,[[-.19,.113],[-.071,.151],[-.022,.14],[.006,.116],[.006,.084],[-.041,.073]],S=>[8881012,5592150,10457974,3223858,1119516][S],14),t.tube(0,0,-.04,.078,.009,1513241,12)});const x=a.length/3;for(const[S,k]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(u,v,p),o.push(...R.toArray()),s.push(S,k),d.push(0);f.push(x,x+1,x+2,x,x+2,x+3),m.push({kind:b,s:M,lever:A})}for(const u of[-1,1])r(8.87*u,-.293,2.77,.15*u,1,0,"lift",1,u),r(8.87*u,-.931,2.77,.15*u,-1,0,"lift",-1,u),r(9.181*u,-.562,3.197,u,0,.066,"yaw",u,1),r(u*1.323,.325,-5.96,u,.14,-.28,"yaw",u,-1),r(u*.576,.341,-6.381,0,1,-.043,"pitch",1,-1),r(u*.576,-.518,-6.381,0,-1,-.043,"pitch",-1,-1),r(u*3.458,.798,2.02,0,1,0,"pitch",1,1),r(u*3.458,-.658,2.02,0,-1,0,"pitch",-1,1),r(u*2.216,.824,-3.935,u*.53,.27,-1,"retro",u,0);const i=new Te,n=new E0(d,1).setUsage(Ve);i.setAttribute("position",new E0(a,3)),i.setAttribute("axis",new E0(o,3)),i.setAttribute("uv",new E0(s,2)),i.setAttribute("force",n),i.setIndex(f);const c=new S0({transparent:!0,depthWrite:!1,blending:Qe,side:Wt,vertexShader:`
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
    }`}),h=new B0(i,c);return h.frustumCulled=!1,e.add(h),(u,v)=>{let p=!1;const g=u.angular,y=u.vector;for(let w=0;w<m.length;w++){const{kind:b,s:M,lever:A}=m[w],R=b==="lift"?-M*(y.y+g.z*A):b==="pitch"?-M*(y.y-g.x*A):b==="yaw"?-M*(y.x+g.y*A):y.z*2.3,z=n0.clamp(R-.041,0,1)*(.911+.086*Math.sin(61*v+w));z>.001&&(p=!0),n.array.fill(z,w*4,w*4+4)}h.visible=p,p&&(n.needsUpdate=!0)}}const oe=15065039,se=11183774,A0=2632497,ae=1119516,g0=6382955,ce=11184284,gt=11940887,Rs=14701092,no=15114310,zi=10844232;function Ai(t){return ut(512,256,e=>{e.fillStyle="white",e.font="900 232px Helvetica Neue, Arial, sans-serif",e.fillText(t,5,209,370);for(let o=0;o<3;o++)e.fillRect(342+o*32,55,13,153);e.clearRect(0,112,470,9);const a=d0(6);for(let o=0;o<1600;o++)e.clearRect(a(0,512),a(0,240),a(1,5),a(1,4))})}const Va=t=>-4.77+.963*(t-1.901)+.069*Math.pow(t-5.5,2),yn=t=>2.675+.143*t+.38*Math.sin((t-1)*.58),Ti=t=>-.096*(t-3)+.088*Math.max(0,t-7.2)**2;function Ro(t,e,a=1){const o=n0.clamp((e-Va(t))/(yn(t)-Va(t)),0,1),s=1.07-.072*t,f=(.026+1.56*Math.sqrt(o)*(1-o)+o*.052)*s;return Ti(t)+.15*s*Math.sin(o*Math.PI)+f*a*.61-.213*s}function Ri(t,e,a,o,s,f,d){const m=d0(417+t),l=(w,b,M=0)=>{const A=n(w,b);return[t*w,A+M,b]},r=Va,i=yn,n=Ro,c=[0,.012,.055,.144,.3,.56,.76,.933,1],h=[1.356,1.99,2.79,3.18,3.76,4.3,4.95,5.112,5.26,5.98,6.44,6.51,6.7,7.22,7.89,8.31,8.82,9.015],u=[A0,se,oe,oe,oe,oe,se,oe,gt,gt,oe,Rs,oe,oe,oe,se,A0],v=h.map(w=>{const b=(z,x)=>{const S=n0.lerp(r(w),i(w),z);return j(t*w,n(w,S,x),S)},M=c.map(z=>b(z,1)),A=c.slice().reverse().map(z=>b(z,-1)),R=M.concat(A);return t>0?R:R.reverse()});e.surface(v,(w,b)=>{if(b<0||b===8||b===17)return ae;const M=Math.min(b,16-b);return M===0?A0:M===1?w%5===0?no:g0:M===7&&w%3===0?g0:u[w]});const p=[3.61,4.55,5.23,6.51,7.71,8.68];for(let w=0;w<p.length-1;w++){const b=p[w]+.021,M=p[w+1]-.023,A=[b,b+.046,M-.068,M].map((x,S)=>{const k=i(x)+.038,T=n(x,k)-.046,C=.958-.071*(x-4)+(w===2?.26:0)+(S===3?-.12:0),E=[[0,.049],[.099,.117],[.28,.09],[.87,-.024],[1,-.066],[1,-.114],[.26,-.108],[0,-.031]];return(t<0?E.reverse():E).map(([q,V])=>j(t*x,T+V-.077*q,k+q*C))});e.surface(A,(x,S)=>S===4||S===-1?ae:x===1?w===2?gt:w===4?g0:se:A0);const R=b+.081,z=i(R);a.beam(l(R,z-.74,.062),l(R,z+.53,-.038),.127,ae,.086),a.beam(l(R,z-.54,.111),l(R,z+.193,.014),.088,ce,.07,8),a.beam(l(R,z-.48,.112),l(R,z-.12,.059),.121,g0,.08,8);for(let x=0;x<6;x++){const S=M-.15-.058*x;a.beam(l(S,i(S)-.213,.028),l(S,i(S)-.074,.024),.035,x===0?ce:ae,.027)}}for(let w=3;w<h.length-1;w++){const b=h[w],M=r(b);for(const x of[.064,.32,.778]){const S=n0.lerp(M,i(b),x);a.beam(l(b,S-.066,.02),l(b,S+.029,.024),.039,ae,.02)}if(h[w+1]-b<.21)continue;const A=h[w+1]-.01,R=x=>l(x,r(x)+.026*(i(x)-r(x)),.012);a.beam(R(b+.011),R(A),.067,w===9?Rs:ce,.037);const z=R(b+.112);a.tube(z[0],z[1]+.021,z[2]+.012,.029,.032,ae,6,[Math.PI/2,0,0])}for(let w=0;w<2;w++){const b=3.815+w*.649,M=-.431+.45*w,A=n(b,M);Ae(a,e)(t*b,A,M,[.052,0,-t*.135],()=>{e.fair([[-1.21,.07,-.22,.017],[-.792,.282,-.184,.107],[.77,.28,-.178,.088],[1.25,.105,-.22,-.017]],ae,.55,12,1);for(let R=0;R<13;R++)a.box(0,.129-R*.003,-.645+.107*R,.477,.046,.054,R%4?g0:se,[.51,0,0]);for(const R of[-1,1])a.tube(R*.245,.079,0,.031,1.47,w===0?g0:ce,7)})}for(let w=0;w<3;w++){const b=4.87+w*.08,M=Array.from({length:7},(A,R)=>l(b,-.68+R*.61,.033));a.hose(M,w===1?.027:.034,w===1?no:g0,6,7)}for(let w=0;w<24;w++){const b=m(3.56,8.4),M=n0.lerp(r(b),i(b),m(.19,.87));a.beam(l(b,M,.009),l(b,M+m(.061,.27),.012),m(.012,.067),m()>.51?A0:se,.013)}const g=8.85*t,y=n(8.85,2.67)-.086;e.fair([[-.091,.046,y-.111,y+.034,0,g-t*.16],[1.86,.219,y-.275,y+.193,0,g-t*.053],[2.735,.328,y-.312,y+.321,0,g],[3.541,.32,y-.252,y+.302,0,g],[4.286,.189,y-.078,y+.22,0,g],[4.494,.126,y-.04,y+.167,0,g]],(w,b)=>w===0?se:w===2&&b===2?gt:w===3?A0:g0,.86,20),a.tube(g-t*.141,y-.037,.422,.062,2.693,A0),a.tube(g-t*.141,y-.037,-.931,.079,.279,ce),a.tube(g-t*.141,y-.037,-1.52,.029,1.19,g0,8);for(let w=0;w<4;w++)a.tube(g,y+.065,4.018+w*.116,.224-w*.022,.074,ae,12);if(o.tube(g,y+.065,4.503,.066,.027,a0(t<0?16723211:4781505,5),12),o.box(g+t*.306,y+.08,3.063,.047,.044,.293,a0(t<0?16724231:5828294,3)),t>0){const w=new t0,b=6.798,M=1.46;for(let A=0;A<8;A++)for(let R=0;R<5;R++){const z=[[R/5,A/8],[(R+1)/5,A/8],[(R+1)/5,(A+1)/8],[R/5,(A+1)/8]];w.face(z.map(([x,S])=>j(...l(b+M*x,2.883-S*.767,.018))),ae,z)}w.mesh(s,f.label(d,!0),!1)}else for(let w=0;w<3;w++){const b=7.08+.294*w;for(let M=0;M<7;M++)a.beam(l(b+.042*M,1.99+.12*M,.012),l(b+.042*M+.042,2.115+.12*M,.012),.146,ae,.014)}e.fair([[-2.15,.079,-.03,.23,0,3.11*t],[-.139,.35,-.089,.69,0,3.25*t],[1.687,.385,-.194,.795,0,3.448*t],[3.752,.202,-.211,.57,0,3.69*t],[4.439,.078,-.178,.069,0,3.819*t]],(w,b)=>b===2?se:b===4?g0:oe,.78,16),Ae(e,a,o)(3.411*t,.358,1.267,[0,0,-t*.578],()=>{const w=[[-.139,-1.406,3.93,.164],[.48,-.884,3.52,.151],[1.461,.378,2.712,.114],[1.558,.509,2.614,.109],[2.18,1.291,2.11,.081],[2.596,1.897,1.643,.074],[2.737,2.161,1.314,.061],[2.773,2.229,1.24,.049]],b=w.map(([M,A,R,z])=>[[0,0],[-.77,.036],[-1,.245],[-.871,.74],[-.16,1],[.16,1],[.871,.74],[1,.245],[.77,.036]].map(([x,S])=>j(x*z,M,A+S*R)));e.surface(b,(M,A)=>A===4||A===0||A===8?A0:A===3||A===5?g0:[g0,oe,A0,gt,oe,se,ae][M]);for(let M=0;M<w.length-1;M++)for(const A of[-1,1]){const R=([z,x,S,k])=>[A*k*.86,z,x+S*.731];a.beam(R(w[M]),R(w[M+1]),.029,A0)}a.tube(0,2.762,2.937,.055,1.28,g0,8),o.tube(0,2.762,3.598,.047,.062,a0(16731931,5),8)})}function Ci(t,e,a,o){const s=Ae(e,a,o);s(2.12*t,.322,0,[0,0,0],()=>{a.barrel(0,0,[[-5.75,.126],[-3.7,.64],[-2.53,.798],[1.84,.937],[3.97,.932]],A0,24),e.fair([[-6.61,.072,.01,.234,.27,-t*.75],[-4.07,.57,-.412,.618,.42,-t*.31],[-2.66,.821,-.622,.856,.32,-t*.103],[-1.8,.82,-.637,.91,.27,0]],(f,d)=>d===2?oe:d===4||d===0?gt:se),a.barrel(0,0,[[-2.19,.86],[-1.67,.986],[.09,1.021]],(f,d)=>d%4===1?g0:A0,24);for(let f=0;f<12;f++){const d=f*J/12;s(0,0,0,[0,0,d],()=>{a.tube(0,.981,-.907,.071,1.66,f%3?ce:g0,8),a.box(.17,.968,-.773,.083,.083,1.4,g0)})}for(let f=0;f<6;f++)a.barrel(0,0,[[-1.69+f*.292,1.044],[-1.631+f*.292,1.044]],f%2?g0:A0,24,!1);e.barrel(0,0,[[-.03,1.025],[.168,1.122],[.643,1.122],[.666,1.111],[.92,1.11],[.94,1.09],[2.254,1.08],[2.39,.987]],(f,d)=>f===1||f===3?gt:f<0||d<0?A0:d%6===0?se:oe,24);for(let f=0;f<8;f++)s(0,0,0,[0,0,J*f/8],()=>{a.box(0,1.087,1.522,.067,.043,1.43,g0),a.box(.166,1.054,1.986,.11,.078,.4,ae)});a.barrel(0,0,[[2.39,1],[2.48,1.095],[2.66,1.091],[2.752,.94],[3.29,.91],[3.66,.938],[3.81,1.053],[4.052,1.087],[4.174,1.046],[4.22,.918],[4.189,.799]],(f,d)=>[ce,g0,A0,ae,A0,g0,d%4?g0:se,ce,g0,ae][f],32);for(let f=0;f<20;f++)s(0,0,0,[0,0,J*f/20],()=>{a.box(0,.971,3.219,.143,.147,1.173,f%3?A0:se,[0,0,-.1]),a.tube(.073,1.023,3.213,.036,1.103,f%4?ce:no,7),a.box(.043,1.051,3.913,.167,.088,.34,f%4?g0:oe),a.box(-.039,1.084,2.556,.087,.067,.142,ce),f%3===0&&a.hose([[-.02,1.05,2.611],[-.12,1.09,2.825],[-.17,1.025,3.371],[-.067,1.112,3.71],[0,1.056,3.87]],.039,f%2?9723951:g0,6,8),f%2===0&&o.box(.181,.946,3.521,.029,.034,.232,a0(16746300,2.31))});for(let f=0;f<3;f++)a.tube(0,0,2.934+f*.249,.973,.043,f===2?ce:g0,28)})}function Di(t,e,a){const o=new D0;o.position.set(2.12*a,.322,4.026),t.add(o);const s=new t0(2.89),f=new t0;s.barrel(0,0,[[-.13,.922],[.441,.948],[1.083,.804],[1.108,.739],[.746,.625]],A0,40);for(let d=0;d<20;d++){const m=d*J/20;s.at(0,0,0,[0,0,m],()=>{const l=[[0,.987,.147],[.269,1.052,.161],[.582,.963,.144],[1.018,.861,.119],[1.14,.814,.09]].map(([r,i,n])=>[j(n,i-.054,r),j(n-.014,i,r),j(0,i+.026,r),j(-n+.014,i,r),j(-n,i-.054,r),j(-n,i-.114,r),j(n,i-.114,r)]);s.skin(l,(r,i)=>i===1||i===2?r===3?9995113:d%4?5066838:7763577:i===-1?ce:A0),s.box(.083,.995,.283,.055,.097,.172,ce),s.beam([-.02,1.035,.28],[-.02,.913,.918],.041,d%3?g0:12948830,.04,6)})}return L1(f,0,0,1.105,.756,.676,!0),s.mesh(o,e.bell),f.mesh(o,e.arc,!1),o}function Ei(t,e,a,o,s,f){const d=ut(128,128,l=>{const r=l.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"white"),r.addColorStop(.24,"#ffffff90"),r.addColorStop(.52,"#ffffff24"),r.addColorStop(1,"#ffffff00"),l.fillStyle=r,l.fillRect(0,0,128,128)}),m=new kr(new Sr({map:d,color:f,blending:Qe,depthWrite:!1}));return m.position.set(e,a,o),m.scale.set(s,s,1),t.add(m),m}function Pi(t,e){const a=new t0(6.4),o=new t0(4.3),s=new t0,f=Ai("07");a.fair([[-10.22,.18,-.29,-.083,.22],[-8.74,.54,-.398,.184],[-6.12,.986,-.586,.423],[-3.6,1.26,-.77,.628],[-1.63,1.366,-.872,.776],[1.19,1.34,-.957,.785],[3.396,1.24,-.767,.526],[4.67,.941,-.542,.305],[4.91,.74,-.41,.2]],(n,c)=>(n===2||n===3)&&c===2?null:n===0?A0:c===4||c===0?gt:c===2?oe:c===6?g0:se),a.box(0,.118,-3.73,1.83,.176,4.67,ae);for(const n of[-1,1])a.fair([[-6.132,.067,.187,.449,0,n*.541],[-4.711,.185,.222,.61,0,n*.693],[-3.517,.223,.224,.662,0,n*.805],[-1.614,.298,.24,.782,0,n*.814]],se,.62,12);a.box(0,.449,-1.755,1.656,.577,.287,A0),a.fair([[-2.13,.829,.36,1.21],[-.36,.846,.532,1.314],[.76,.72,.511,1.01],[2.52,.588,.34,.844],[4.04,.476,.247,.53]],(n,c)=>c===2?oe:c%2?se:A0),a.fair([[-9.31,.074,.067,.083],[-6.09,.162,.415,.488],[-5.5,.18,.453,.541]],gt);for(let n=0;n<14;n++){const c=n/14;o.box(0,1.063-.242*c,1.012+1.81*c,.73-.14*c,.058,.093,n%4?A0:g0,[.31,0,0])}const d=[],m=[];for(const n of[-1,1]){Ri(n,a,o,s,t,e,f),Ci(n,a,o,s);const c=Di(t,e,n);m.push(c),d.push(Ei(c,0,0,1.2,3.55,4954349));for(let h=0;h<7;h++){const u=2.69+h*.209,v=.826-(u-2.69)*.19;o.box(.512*n,v,u,.173,.066,.097,h%3===1?ce:A0,[.19,0,0]),o.box(.376*n,v+.018,u,.021,.059,.202,g0,[.19,0,0])}for(let h=0;h<4;h++){const u=(.664+.079*h)*n;o.beam([u,1.019,-1.32],[u,.843,2.93],.043,h===2?no:A0,.052,7),o.beam([u,.843,2.93],[u,.337,4.01],.043,h===2?no:g0,.052,7)}o.box(.414*n,-.14,4.731,.744,.453,.6,ae);for(let h=0;h<4;h++)s.box((.194+h*.147)*n,-.131,5.04,.078,.144,.024,a0(16761982,h===0?1.7:.52));for(let h=0;h<3;h++){const u=.82+h*.127;o.tube(u*n,.907-h*.083,1.522,.063,3.929,h===1?no:g0,8);for(let v=0;v<5;v++)o.tube(u*n,.907-h*.083,.133+v*.687,.089,.153,A0,8)}o.tube(.954*n,.412,-5.05,.091,2.81,g0),o.tube(.954*n,.412,-6.73,.054,1.5,A0,8);for(let h=0;h<3;h++)o.box(n*.938,.52,-5.67+h*.22,.216,.12,.095,ce)}for(const n of[-1,1]){const c=n===1?0:.149;for(let h=0;h<(n===1?3:2);h++){const u=.029*h;o.hose([[n*.814,.756+u,-.026],[n*1.038,.944+u,.602],[n*1.072,1.046+u,1.161+c],[n*1.199,.901+u,1.981],[n*.946,.802+u,2.813],[n*.684,.678+u,3.274],[n*.516,.504+u,3.94]],.027,h===0?zi:h===1?A0:g0,6,15)}for(const h of[1.12,1.82,2.88,3.07])o.box(n*(h>2?.834:1.054),h>2?.86:1.04,h,.198,.08,.05,se,[.17,0,n*.17]);for(let h=0;h<4;h++){const u=1.16+h*.235,v=n*(2.21+h*.023);o.box(v,1.422-.009*h,u,.094,.037,.151,h===2?no:ae,[0,0,-.11*n]),o.box(v,1.443-.009*h,u+.045,.06,.013,.036,ce)}}const{canopy:l,windshield:r}=ki(t,e),i=Si(o,t);return a.mesh(t,e.enamel),o.mesh(t,e.iron),s.mesh(t,e.lights,!1),{canopy:l,windshield:r,jets:d,outlets:m,verniers:i}}const qi=j();function ji(t){const e=t.getAttribute("position"),a=t.index.array,o=Array.from({length:9},()=>({bounds:new ln,indices:[]})),s=j();for(let f=0;f<a.length;f+=3){const d=a[f],m=a[f+1],l=a[f+2],r=e.getZ(d),i=e.getZ(m),n=e.getZ(l),h=Math.max(r,i,n)-Math.min(r,i,n)>530?8:Math.max(0,Math.min(7,Math.floor(((r+i+n)/3+2620)/655))),{bounds:u,indices:v}=o[h];v.push(d,m,l),u.expandByPoint(s.fromBufferAttribute(e,d)),u.expandByPoint(s.fromBufferAttribute(e,m)),u.expandByPoint(s.fromBufferAttribute(e,l))}return o.filter(f=>f.indices.length).map(({bounds:f,indices:d})=>{const m=new Te;for(const l of Object.keys(t.attributes))m.setAttribute(l,t.attributes[l]);return m.setIndex(d),m.boundingBox=f,m.boundingSphere=f.getBoundingSphere(new Xa),m})}function Li(t){const e=new DataView(t),a=new Ya,o={};let s=0;for(const f of fi()){const{type:d,side:m,fine:l}=f,r=di(f,a),i=e.getUint32(s,!0);if(i!==r.attributes.position.count)throw Error("Rebake defense lighting for "+d);s+=4,r.setAttribute("access",new fo(new Uint8Array(t,s,i),1,!0)),s+=i,La(d)&&(r.setAttribute("returnLight",new fo(new Uint8Array(t,s,i*3),3,!0)),s+=3*i);const n=o[d+m]??={type:d,side:m};n[l?"near":"far"]=r,l&&La(d)&&(n.shell=ui(r))}return o}function Fi(t,e,a,o,s,f,d,m,l){const r=Array.from({length:6},()=>new po),i=Math.min(o.shadowSize,2048),n=new Map,c=Aa(i,3270,13900,s),h={...a.shared,altitude:l.altitude,planetUp:l.planetUp,bursts:{value:r},silhouette:{value:c.map},fleetLight:{value:new L0},pitch:{value:1/i},shadowPixel:{value:2.91}},u=sr(e,s,t,d,h),v=v1(h,!0),p=v1(h),g=v1(h,!1,!0),y=new D0;t.add(y);const w=new t0(5);for(const O of[-1,1])ve(w,0,O*4.45,0,1.41,1.21);for(let O=0;O<w.p.length;O+=3){const G=Math.abs(w.p[O]),K=w.p[O+2];w.p[O+1]+=Ro(G,K)+.032,qi.set(-(Ro(G+.01,K)-Ro(G-.01,K))*50*Math.sign(w.p[O]),1,-(Ro(G,K+.01)-Ro(G,K-.01))*50).normalize().toArray(w.n,O)}const b=w.mesh(m,p,!1),M=new qo(li(p),p,6);M.frustumCulled=!1,M.instanceMatrix.setUsage(Ve),y.add(M);const A=[M],R={};let z=0;for(const[O,G]of Object.entries(f)){if(La(G.type))continue;const K=[],$=["mount","battery"].includes(G.type);for(const N of $?[!0]:[!1,!0]){const Z=N?G.near:G.far,s0=new qo(Z,$||!N?p:g,156);N&&!$&&(u.add(s0),s0.userData.tile=z++),s0.instanceMatrix.setUsage(Ve),s0.frustumCulled=!1,y.add(s0),K.push(s0),A.push(s0)}R[O]=K}const x=[],S=new L0,k=j(1,1,1),T=j(),C=j(),E=nr(),q=rr(t,a.noise.value,[]),V=xi(t,a.noise.value,p),U=[];function L(O){const G=O.type+O.side,K=f[G];let $=v;if(O.giant){const x0=G+(O.surface?"port":"orbit");let H=n.get(x0);if(!H){const e0=O.type==="carrier"?2750:713,h0=O.type==="carrier"?i:Math.min(i,1536),_0=Aa(h0,e0,5*e0,s),z0=new B0(K.near,v);z0.castShadow=!0;const y0=new D0;y0.add(z0),_0.draw(e,y0,j(),d.clone().applyQuaternion(O.inv)),H={map:_0,res:h0,width:e0},n.set(x0,H)}const{map:Y,res:Q,width:X}=H;$=v1({...h,silhouette:{value:Y.map},fleetLight:{value:new L0},pitch:{value:1/Q},shadowPixel:{value:1.87*X/Q}},!0),O.type==="carrier"&&($.defines.CARRIER_BAY=1),$.userData.shadow=Y.matrix}const N=new D0,Z=new D0,s0=O.type==="carrier"?K.sections??=ji(K.near):[K.near];for(const x0 of s0){const H=new B0(x0,$);H.castShadow=!0,Z.add(H)}const o0=new B0(K.far??K.near,$);o0.castShadow=!0,N.add(Z,o0),y.add(N),U.push({m:N,a:O,fine:Z,coarse:o0,material:$})}function _(){for(const{m:O,material:G}of U)y.remove(O),G!==v&&G.dispose();U.length=0}const B=new D0,D=[];function F(O){let G=0;for(const{a:K,coarse:$}of U){if(K.death||O.distanceToSquared(K.p)>(K.radius+5310)**2)continue;let N=D[G++];N||(N=new B0($.geometry,v),D.push(N),N.castShadow=!0,B.add(N)),N.geometry=$.geometry,N.position.copy(K.p),N.quaternion.copy(K.q),N.visible=!0}for(;G<D.length;G++)D[G].visible=!1;c.draw(e,B,O,d)}const P=j(1e5,0,0);let I=-1;function W(O,G){b.visible=!0;const K=O.pilot.p;for(;U.length<O.vessels.length;)L(O.vessels[U.length]);E.set(G,t);for(const{m:N,a:Z,fine:s0,coarse:o0,material:x0}of U){const H=K.distanceTo(Z.p);if(N.visible=(!Z.death||Z.breaking)&&H<21500,!N.visible)continue;const Y=Z.type==="carrier"?4050:Z.type==="frigate"?2200:1550;s0.visible=H<Y,o0.visible=!s0.visible,N.position.copy(Z.p),N.quaternion.copy(Z.q),N.updateWorldMatrix(!0,!1),Z.giant&&x0.uniforms.fleetLight.value.copy(N.matrixWorld).invert().premultiply(x0.userData.shadow)}(Math.abs(O.time-I)>.23||P.distanceToSquared(K)>365**2)&&(I=O.time,F(P.copy(K))),h.fleetLight.value.copy(t.matrixWorld).invert().premultiply(c.matrix);for(const N of A)N.count=0;u.begin();const $=Math.min(542,148*G.projectionMatrix.elements[5])**2;for(const N of O.units){if(N===O.pilot||!b0(N)||!N.airborne&&N.type!=="battery")continue;const Z=K.distanceToSquared(N.p);if(Z>10400**2)continue;const s0=!!N.airborne&&Z<$&&E.visible(N.p),o0=R[N.type+N.side][Number(s0)];if(s0&&u.assign(N,o0.count,o0.userData.tile),o0.setMatrixAt(o0.count++,S.compose(N.p,N.q,k)),N.takeoff!=null&&Z<1510**2){const x0=1-n0.smoothstep(O.time-N.takeoff,6.63,8.35);x0>0&&M.setMatrixAt(M.count++,S.compose(N.p,N.q,T.set(1,x0,1)))}}for(const N of O.guns){if(N.parent.death||K.distanceToSquared(N.p)>5200**2)continue;const Z=R["mount"+N.parent.side][0];Z.setMatrixAt(Z.count++,S.compose(N.p,N.q,T.setScalar(N.scale)))}for(const N of A)N.visible=N.count>0,N.count&&(N.instanceMatrix.clearUpdateRanges(),N.instanceMatrix.addUpdateRange(0,N.count*16),N.instanceMatrix.needsUpdate=!0);u.draw(),x.length=0;for(const N of O.blasts)N.live&&(N.energy=N.size*N.size*Math.exp(-4*N.age/N.ttl),N.power=N.energy/(100+N.p.distanceToSquared(K)),x.push(N));x.sort((N,Z)=>Z.power-N.power);for(let N=0;N<6;N++){const Z=x[N];if(!Z){r[N].w=0;continue}C.copy(Z.p).applyMatrix4(t.matrixWorld),r[N].set(C.x,C.y,C.z,Z.energy*1.61)}a.shared.flashLight.value.copy(r[0]),a.shared.occlusion.value=mi(O,d)?.052:1,C.set(O.fired%2?-5:5,.43,-3.11).applyQuaternion(O.pilot.q).applyQuaternion(t.quaternion),a.shared.ionLight.value.set(C.x,C.y,C.z,O.flash*136),q(O),V(O)}return{reset:_,update:W,badge:b}}const{sin:$0,cos:mt,min:Yt,max:Cs,abs:Xt}=Math,{lerp:Co,clamp:ua,smoothstep:qe}=n0,fs=j(0,1,0),Zt=j(0,0,-1),Ui=j(),De=j(),T0=j(),Ee=j(),ha=j(),ko=j(),Et=j(),ye=j(),Ds=j(),Vi=new L0,Pt=new k0,Es=new k0,Jt=(t,e)=>t.setFromRotationMatrix(Vi.lookAt(Ui,e,fs)),So=Be.clone().multiply(new k0().setFromAxisAngle(fs,Math.PI)),pa=me(0,0,-5500),Ho=t=>t%3===2?"heavy":"interceptor",Ps=t=>Co(218,319,qe(t,1800,14e3));class _i extends yi{constructor(e,a,o,s){super(a),this.route=e,this.library=o,this.units=[],this.bySide=[[],[]],this.craft=[],this.vessels=[],this.wings=[],this.nodes=[],this.relays=[],this.carriers=[],this.guns=[],this.marker=j(),this.stage=0,this.phase="FLIGHT DECK",this.complete=!1,this.offset=0,this.transfer=0,this.entry=0,this.end=0,this.runwayLaunches=0,this.pilot=this.unit("player",0,j()),this.pilot.airborne=!0;for(const[f,d,m]of[[0,0,0],[-2160,850,-4220],[2310,-810,-4340]])this.carriers.push(this.unit("carrier",0,me(f,d,m),Be));this.home=this.carriers[0],this.enemyCarrier=this.unit("carrier",1,me(-1530,473,-10500),So);for(const[f,d,m]of[[-1260,42,-4030],[1190,-148,-4270],[1870,830,-5100],[-4270,-690,-5100],[-560,940,-2820],[4590,174,-4610]])this.unit("frigate",0,me(f,d,m),Be);for(const[f,d,m]of[[-2410,117,-7210],[1810,460,-7130],[3280,-638,-7960],[-960,-580,-7410]])this.unit("frigate",1,me(f,d,m),So);for(const[f,d,m]of[[-685,-105,-3390],[734,300,-3700]])this.unit("special",0,me(f,d,m),Be);for(const[f,d,m]of[[-250,98,-6310],[986,-298,-6770]])this.relays.push(this.unit("special",1,me(f,d,m),So));for(let f=0;f<12;f++){const d=this.carriers[f%3],m=this.squad(0,!1);for(let l=0;l<5;l++){const r=(l%2?1:-1)*(l===0?0:Math.ceil(l/2)),i=f<3,n=i?d.p:me((f%2?1:-1)*(480+(f-3)*227),$0(f*5)*451,-3320-f%4*359),c=j(r*(i?32:62),i?5+Xt(r)*4:this.rng(-54,54),i?M1-182+Xt(r)*55:l*63);f===0&&l===0&&(c.z-=79);const h=this.member(m,Ho(l+f),c.applyQuaternion(Be).add(n),Be);if(h.velocity.set(0,0,-(i?112:224)).applyQuaternion(Be),i&&(h.launch=d,h.launchSpeed=112),f===0&&l>0&&(h.escort=l),f===3||f===4){const u=f===3?1:-1,v=r*43;h.p.copy(me(u*(756+v),u*(144+v*.53),-2930+51*l)),h.origin.copy(h.p),h.velocity.set(-u*103,-u*12,-211).applyQuaternion(Be),Jt(h.q,h.velocity),h.intent.copy(h.velocity).normalize(),h.crossing=me(-u*(525-v),u*(47+v*.92),-5260+45*l),h.clearAt=7.95+l*.27+u*.52}}}for(let f=0;f<8;f++){const d=this.squad(1,!1),m=(f%2?1:-1)*(f*251+93);for(let l=0;l<5;l++){const r=me(m+(l-2)*53,193*$0(f*2)+this.rng(-49,49),-5720-f%3*471-l*83);this.member(d,Ho(f+l+1),r,So).velocity.set(0,0,147).applyQuaternion(Be)}}for(let f=0;f<2;f++){const d=this.squad(1,!1);for(let m=0;m<4;m++){const l=j((m-1.5)*31,3+5*(m%2),M1-m*31).applyQuaternion(So).add(this.enemyCarrier.p),r=this.member(d,Ho(m+f),l,So);r.launch=this.enemyCarrier,r.launchSpeed=138,r.release=5.5+f*7,r.waiting=!0}}this.launch(s),this.directives()}unit(e,a,o,s=new k0){const[f,d,m]=_r[e],r={id:this.units.length,type:e,side:a,p:o,q:s.clone(),inv:s.clone().invert(),velocity:j(),origin:o.clone(),radius:f,hp:d,maxHp:d,speed:m,name:Vr[e]?.[a]??"PILOT",death:0,grace:0,field:0,seed:this.rng(0,J),next:this.rng(),nextTarget:0,ports:[],exhausts:ta(e,a)};r.giant=e==="carrier"||e==="frigate",r.shell=this.library?.[e+a]?.shell,(r.giant||e==="special"||e==="node")&&this.vessels.push(r);for(const i of rs(e,a)){const n={parent:r,p:j(),q:s.clone(),offset:i,scale:e==="carrier"?2.55:e==="battery"?1.19:1,next:this.rng(.4,3.8),track:this.rng(),target:null};r.ports.push(n),this.guns.push(n)}return this.units.push(r),this.bySide[a].push(r),r}squad(e,a){const o={id:this.wings.length,side:e,surface:a,ships:[],target:null,goal:j(),at:this.rng(),phase:this.rng(0,J)};return this.wings.push(o),o}member(e,a,o,s){const f=this.unit(a,e.side,o,s);return f.slot=e.ships.length,f.wing=e,f.surface=e.surface,f.airborne=!0,f.breakUntil=0,f.roll=0,f.evasion=0,f.nextRoll=this.rng(4,12),f.intent=j(0,0,-1).applyQuaternion(f.q),f.command=f.speed,f.rethink=this.rng(0,.147),e.ships.push(f),this.craft.push(f),f}setPose(e){e.spin.setScalar(0),e.vector.setScalar(0),e.bank=e.kick=e.boost=e.jolt=0,e.jet=e.airbrake=e.drifting=!1,e.throttle=.86,e.lever=1,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}launch(e){let a=this.stage>=2?this.forwardBase:null;b0(a)||(a=this.carriers.find(b0)),(!a||this.stage>=2&&!a.surface)&&(a=this.stage>=2?this.deployBase():this.unit("carrier",0,me(0,920,1350),Be),a.surface||this.carriers.push(a));const o=this.pilot;o.death=0,o.hp=100,o.grace=this.time+6,this.shield=100,this.lastHurt=-10,this.home=a,o.p.set(0,0,M1).applyQuaternion(a.q).add(a.p),o.q.copy(a.q),o.velocity.set(0,0,-63).applyQuaternion(o.q).add(a.velocity),this.respawn=0,this.target=null,this.damage=0,this.transfer=0,this.pullUp=!1,this.setPose(e)}deployBase(){const e=new k0().setFromEuler(new Za(-.127,-.143,0,"YXZ")),a=this.unit("carrier",0,j(-1180,1660,10100),e);return a.surface=!0,this.forwardBase=a,a}join(e){if(this.respawn||this.complete||this.inBay)return;const a=this.pilot;this.stage===0&&a.p.distanceTo(pa)>7400&&a.p.copy(me(0,0,-3510)),this.stage===2&&a.p.distanceTo(ue)>13e3&&a.p.copy(ue),this.stage===1&&e.altitude<2800&&a.p.distanceTo(ue)>19900&&a.p.copy(me(0,0,-3510)),T0.subVectors(this.marker,a.p).normalize(),Jt(a.q,T0),a.velocity.copy(T0).multiplyScalar(Yt(a.velocity.length(),Ps(e.altitude))),this.setPose(e)}beginDrop(){this.stage=1,this.entry=this.time,this.marker.copy(ue);for(const e of this.wings)if(!e.side&&e.id%3!==1){e.diving=!0,e.target=null;for(const a of e.ships)a.target=null,a.breakUntil=0}for(const[e,a,o]of mn){const s=this.unit("node",1,j(a,Do(a,o)+118,o));s.name=e,s.surface=!0,this.nodes.push(s)}for(const[e,a]of xn)this.unit("battery",1,j(e,Do(e,a)+25,a)).surface=!0}beginCity(){this.stage=2,this.arrival=this.time;const e=this.deployBase();for(let a=0;a<6;a++){const o=this.squad(1,!0),s=(a%2?1:-1)*(920+598*a);a<2&&(o.intercept=this.time+19+a*4);for(let f=0;f<5;f++){const d=a<2?j(s+(f-2)*74,2310+a*870+f*76,1530+f*188+433*a):j(s+(f-2)*72,this.rng(3600,4300)+a*600+f*95,-2750+603*a+this.rng(-111,111)),m=this.member(o,Ho(f+a),d,Jt(Pt,T0.subVectors(ue,d)));m.velocity.set(0,0,-310).applyQuaternion(m.q)}}for(let a=0;a<6;a++){const o=this.squad(1,!0);for(let s=0;s<3;s++){const f=this.member(o,"jet",j(ns+(s-1)*22,0,-1940+73*s),Pt.setFromAxisAngle(fs,Math.PI));f.takeoff=this.time+a*12.7+s*1.38,f.waiting=a>0,f.p.y=Do(f.p.x,f.p.z)+10.59}}for(let a=0;a<3;a++){const o=this.squad(0,!0);for(let s=0;s<4;s++){const f=j((s-1.5)*31,5+4*(s%2),M1-s*52).applyQuaternion(e.q).add(e.p),d=this.member(o,a===0?"jet":Ho(s),f,e.q);d.launch=e,d.launchSpeed=104,d.release=this.time+a*9,d.waiting=a>0}}}get enemies(){return this.bySide[1].filter(b0).length}directives(){this.stage===0&&this.intercepts>=16&&!this.relays.some(b0)&&this.beginDrop(),this.stage===1&&this.pilot.p.distanceTo(ue)<13200&&this.beginCity();const e=this.pilot.p;ye.subVectors(e,this.home.p).applyQuaternion(this.home.inv),this.inBay=ye.z>Oe&&ye.z<-1460&&Xt(ye.x)<189&&Xt(ye.y)<88;let a=null,o=1/0;if(this.stage!==1){let f=this.stage===0?this.relays:this.nodes;this.stage===0&&!f.some(b0)&&(f=this.craft);for(const d of f){if(!b0(d)||!d.side)continue;const m=e.distanceToSquared(d.p)*(this.priority===d?.69:1);m<o&&(a=d,o=m)}}this.priority=a,this.marker.copy(a?.p??ue),a?.type==="node"&&(this.marker.y+=67),this.phase=this.inBay?"CARRIER LAUNCH":this.stage===0?"ORBITAL INTERCEPT":this.stage===1?"ATMOSPHERIC ENTRY":"HARBOR ASSAULT",this.stage===2&&!a&&(this.end||(this.end=this.time+3.85),this.phase="HARBOR SECURED",this.time>=this.end&&!this.respawn&&(this.complete=!0));const s=this.stage===0?e.distanceTo(pa)>7400:this.stage===2?e.distanceTo(ue)>13e3:T0.subVectors(ue,e).normalize().dot(Et.copy(Zt).applyQuaternion(this.pilot.q))<.88;this.offset=s&&!this.respawn?1e3:0}selectTarget(e,a=null,o=null){let s=null,f=1/0;const d=e.surface??!1,m=e.type==="battery",l=o?o.p:e.p;o&&Et.set(Math.sign(o.offset.x),0,0).applyQuaternion(e.q);for(const r of this.bySide[1-e.side]){if(!b0(r))continue;if(r===this.pilot){if(this.time<r.grace)continue;if(a){let c=0;for(const h of this.wings)h!==a&&h.target===r&&b0(h.leader)&&c++;if(c>=2)continue}}if(r!==this.pilot&&!!r.surface!==d)continue;T0.subVectors(r.p,l);const i=T0.length();if(!i||i>(o?m?2850:8400:11500)||o&&!m&&T0.dot(Et)<-.14*i||m&&T0.y<0||a&&r.giant&&i<1400)continue;const n=i*(r.giant?o?.84:2.6:r.type==="special"?1.3:r.type==="node"?4.6:1)*(r===this.pilot?o?1.38:.91:1)*this.rng(.75,1.29);n<f&&(f=n,s=r)}return s}controlWing(e){const a=e.ships.find(b0);if(!a)return;if(e.leader=a,e.diving&&a.p.distanceTo(ue)<4200){e.diving=!1,e.surface=!0;for(const s of e.ships)s.surface=!0}if(e.diving)return;if(e.intercept&&this.time<e.intercept&&b0(this.pilot)){e.target=this.pilot,e.goal.copy(this.pilot.p);return}const o=this.time;if((!b0(e.target)||o>e.at)&&(e.target=this.selectTarget(a,e),e.at=o+this.rng(3.8,7.35)),b0(e.target))e.goal.copy(e.target.p);else{const s=.184*o+e.phase;e.goal.set(2110*mt(s),$0(s*2)*470,2310*$0(s)),e.surface?e.goal.add(ha.set(-580,820,-400)):e.goal.add(pa)}}decide(e){const a=e.wing,o=this.time,s=a.phase+o*.93-e.slot*.38,f=e.slot%2?1:-1,d=1+Xt(e.slot-1)*.52,m=a.leader;if(a.diving){const n=qe(e.p.distanceTo(ue),2500,10700);De.copy(ue).add(ha.set((a.id-5.5)*275+$0(s)*90,e.slot*61+270*$0(s*.41),-800+311*mt(a.phase))),e.command=Co(e.speed,3020,n)}else{a.intercept>o&&b0(this.pilot)?e.target=this.pilot:(!b0(e.target)||e.nextTarget<o)&&(e.target=b0(a.target)&&this.rng()<.71?a.target:this.selectTarget(e,a),e.nextTarget=o+this.rng(1.12,4.7));const n=e.target,c=b0(n)?n.p.distanceTo(e.p):8e3;c<(n?.giant?n.radius:n?.airborne?112:200)&&o>e.breakUntil+.45&&(e.breakUntil=o+this.rng(1.4,3.2),this.rng()<.42&&(e.nextRoll=o)),De.copy(a.goal),b0(n)&&De.copy(n.p).addScaledVector(n.velocity,Yt(1,c/1210));const h=d*qe(c,150,1e3);De.x+=h*(f*145+89*mt(s)),De.y+=h*(121*$0(s)+65*mt(o*.69+e.seed)),De.z+=h*113*$0(s*.74);const u=b0(m)&&m!==e?m.p.distanceTo(e.p):0;if(u>0){T0.set(f*(52+20*e.slot),27*$0(s)+f*21,47+39*e.slot).applyQuaternion(m.q).add(m.p),T0.addScaledVector(m.velocity,.74);const v=.18*qe(c,380,1200)+.81*qe(u,350,1320);De.lerp(T0,v)}e.command=e.speed*(1+.22*qe(u,380,980)+.05*$0(s*.66)),o<e.breakUntil&&(De.set(f*330,170*$0(e.seed)+110,-427).applyQuaternion(e.q).add(e.p),e.command*=1.23)}if(e.crossing&&o<e.clearAt&&!this.stage&&o>e.breakUntil){const n=qe(o,e.clearAt-1.57,e.clearAt);T0.copy(e.crossing),T0.y+=38*$0(s),De.sub(e.p).setLength(e.p.distanceTo(T0)).add(e.p),De.lerp(T0,1-n),e.command=Co(242+7*mt(s),e.command,n)}const r=e.intent.subVectors(De,e.p).normalize();Ee.copy(e.p).addScaledVector(e.velocity,.93);for(const n of this.vessels)if(n.giant&&b0(n)&&n.p.distanceToSquared(Ee)<(n.radius+480)**2){ye.subVectors(Ee,n.p).applyQuaternion(n.inv);const c=n.type==="carrier";ye.z-=ua(ye.z,c?-2340:-456,c?2280:448),ye.y*=c?1.86:2.1;const h=c?n.side?1230:942:n.side?398:315,u=ye.length();u<h&&(ye.y*=1.7,r.addScaledVector(ye.normalize().applyQuaternion(n.q),2.62*(1-u/h)))}for(const n of this.craft){if(n===e||!b0(n)||Math.abs(e.p.x-n.p.x)>87)continue;const c=e.p.distanceToSquared(n.p);c<7200&&r.addScaledVector(Ds.subVectors(e.p,n.p),27/(34+c))}if(e.surface||e.p.y<2300){const n=Ee.x<-4260?174:Xt(Ee.x)<2400&&Ee.z<-850?667:363;Ee.y<n&&(r.y+=ua((n-Ee.y)/150,0,2.7)),Ee.y>2290&&(r.y-=.57),Ee.z<-4340&&(r.z+=1.8),Ee.x>2840&&(r.x-=1.86),Ee.x<-5900&&(r.x+=1.75)}r.normalize();const i=Et.set(1,0,0).applyQuaternion(e.q);e.bank=ua(-r.dot(i)*2.1+.29*$0(s),-1.3,1.3),o>e.nextRoll&&(e.evasion=o,e.nextRoll=o+this.rng(9,21))}updateCraft(e,a){const o=this.time;if(e.launch)if(e.launch.death){if(e.launch=null,e.waiting){e.death=o;return}}else{if(e.release&&e.release>o)return;e.waiting&&(e.p.copy(e.origin).add(Ds.subVectors(e.launch.p,e.launch.origin)),e.waiting=!1),e.launchSpeed=Yt(277,e.launchSpeed+a*98),e.velocity.set(0,0,-e.launchSpeed).applyQuaternion(e.q).add(e.launch.velocity),e.p.addScaledVector(e.velocity,a),ye.subVectors(e.p,e.launch.p).applyQuaternion(e.launch.inv).z<Oe-265&&(e.launch=null,e.rethink=0);return}if(e.takeoff!=null){const m=o-e.takeoff;if(m<0)return;e.waiting=!1;const l=Cs(0,m-6.32),r=Yt(8.42,m);e.velocity.set(0,Yt(121,l*35),r*24.2),e.p.z+=e.velocity.z*a,e.p.y=Do(e.p.x,e.p.z)+10.59+17.5*l*l,Jt(e.q,T0.set(0,qe(m,5.7,8.62)*.61,1)),m>9.68&&(e.takeoff=null,this.runwayLaunches++,e.rethink=0);return}if(o>=e.rethink&&(this.decide(e),e.rethink=o+this.rng(.089,.153)),e.escort&&b0(this.pilot)&&!this.inBay&&o>e.breakUntil){const m=this.pilot,l=e.escort>2?1.98:1,r=o*.59+e.escort*1.73,i=e.escort%2?1:-1,n=ha.set(i*(38+11*$0(r))*l,11+13*mt(r*.77)*l+(e.escort>2?14:-2),-(63+18*$0(r*.59))*l);n.applyQuaternion(m.q).add(m.p),this.stage===2&&(e.surface=!0,n.y=Math.max(266,n.y));const c=De.subVectors(n,e.p);if(c.length()<6400||e.wing.diving){const u=T0.copy(m.velocity).addScaledVector(c,1.66),v=Math.max(351,m.velocity.length()*1.36+135),p=rt(this.stage===1?6.7:3.8,a);e.velocity.lerp(u.clampLength(70,v),p);const g=e.escort>2?.6*$0(r):.346*$0(r);Jt(Pt,e.velocity).multiply(Es.setFromAxisAngle(Zt,g)),e.q.slerp(Pt,rt(4.7,a)),e.p.addScaledVector(e.velocity,a),e.p.y<800&&this.plan.obstructed(e.p.x,e.p.y,e.p.z,5)&&this.destroy(e),this.fireCraft(e);return}}const s=e.evasion&&o<e.evasion+1.37?J*qe(o-e.evasion,0,1.37):0;e.roll+=((e.bank||0)-e.roll)*rt(4.26,a),Jt(Pt,e.intent).multiply(Es.setFromAxisAngle(Zt,-(e.roll+s)));const f=e.type==="heavy"?1.06:e.type==="jet"?1.29:1.56;e.q.rotateTowards(Pt,a*(s?5.71:f));const d=Co(e.velocity.length(),e.command,rt(e.command>680?1.8:2.74,a));if(e.velocity.lerp(T0.copy(Zt).applyQuaternion(e.q).multiplyScalar(d),rt(7.95,a)).setLength(d),e.p.addScaledVector(e.velocity,a),e.surface){const m=Xt(e.p.x)<2400&&e.p.z<-850?510:141;e.p.y<m&&e.velocity.y<0&&(e.velocity.y*=.71),e.p.y=Cs(e.p.y,m)}this.fireCraft(e)}fireCraft(e){const a=this.time;a>=e.next&&b0(e.target)&&!e.wing.diving&&(T0.subVectors(e.target.p,e.p),T0.length()<(e.type==="heavy"?2400:1880)&&T0.normalize().dot(Et.copy(Zt).applyQuaternion(e.q))>.72?(ko.copy(e.target.p),this.pulse(e,e.p,e.target,ko,e.type==="heavy"&&e.target.giant),e.salvo=(e.salvo??0)+1,e.next=a+(e.salvo%4?this.rng(.173,.309):this.rng(.65,1.63))):e.next=a+.13)}shipMove(e,a){if(e.type==="node")return;const o=this.time;if(e.type==="special"){const s=o*.073+e.seed;if(e.side?e.velocity.set(mt(s)*44,$0(s*1.4)*19,mt(s*1.93)*23):e.velocity.set(25*mt(s),9*$0(2*s),-23*Math.exp(-o*.016)).applyQuaternion(e.q),o>e.next){e.next=o+.83;for(const f of this.craft)e.side!==f.side||!b0(f)||e.p.distanceToSquared(f.p)>=1310**2||(e.side?f.field=o+1.41:f.hp=Yt(f.maxHp,f.hp+2))}}else{const f=(e.surface?0:e.side?.16:1)*Math.exp(-o*(e.type==="carrier"?.016:.027));e.velocity.set($0(e.seed)*2*f,0,-e.speed*f).applyQuaternion(e.q)}e.p.addScaledVector(e.velocity,a)}gunMove(e,a){const o=e.parent,s=this.time;if(!b0(o))return;e.p.copy(e.offset).applyQuaternion(o.q).add(o.p),s>e.track&&(e.target=this.selectTarget(o,null,e),e.track=s+this.rng(1.32,3.66));const f=e.target;b0(f)?(ko.copy(f.p),f.giant||ko.addScaledVector(f.velocity,Yt(1.34,e.p.distanceTo(ko)/2190)),T0.subVectors(ko,e.p).normalize()):T0.set(Math.sign(e.offset.x)*.84,.12,-1).applyQuaternion(o.q).normalize(),Jt(Pt,T0),e.q.rotateTowards(Pt,a*(o.giant?.72:1.46)),b0(f)&&s>e.next&&Et.copy(Zt).applyQuaternion(e.q).dot(T0)>.956&&(qs.copy(e.p).addScaledVector(Et,e.scale*18),this.pulse(o,qs,f,f.p,o.giant&&(!f.airborne||this.rng()<.28)),e.next=s+this.rng(o.giant?1.35:.58,o.giant?3.7:1.43))}advance(e,a,o,s=null){if(this.complete)return;this.tick++,this.time+=a;const f=this.pilot;if(this.respawn)(this.respawn-=a)<1e-7&&this.launch(e);else{const d=f.p.distanceTo(ue),m=this.stage>0?qe(d,4200,11400)*qe(e.altitude,1140,4650):0,l=T0.subVectors(ue,f.p).normalize().dot(Et.copy(Zt).applyQuaternion(f.q)),r=this.transfer=this.inBay?0:m*qe(l,.79,.96),i=Co(Ps(e.altitude),2860,r);ir(e,a,o,i,Co(1.96,1.34,r)),f.p.subVectors(e.position,this.route.origin).applyQuaternion(this.route.inverse),f.q.multiplyQuaternions(this.route.inverse,e.orientation),f.velocity.copy(e.velocity).applyQuaternion(this.route.inverse);for(const n of this.vessels)if(b0(n)){const c=hi(n,f);c&&(this.hurt(f,c*115),this.toWorld(e),e.jolt=c)}this.plan.obstructed(f.p.x,f.p.y,f.p.z,5)&&this.destroy(f),this.pullUp=e.clearance<115+e.downrate*1.43&&e.downrate>51}this.directives();for(const d of this.vessels)b0(d)&&this.shipMove(d,a);if(this.tick%12===1)for(const d of this.wings)this.controlWing(d);for(const d of this.craft)d.death||this.updateCraft(d,a);if(this.tick%3===1)for(const d of this.guns)this.gunMove(d,3*a);this.fight(a,o,s)}}const qs=j();function Ii(t,e,a,o,s,f,d,m,l,r,i,n){const c=new D0,h=Fr(),u=new zr,v=j(),p=lr(),g=new k0;let y,w,b,M,A,R;c.quaternion.copy(h.rotation);function z(){if(tn(f,ja),f.defense=f.battle=!0,!b){M=Hr(),b=Li(m);const T=f.light.clone().applyQuaternion(h.inverse);A=Fi(c,e,a,o,s,b,T,l,i),R=Kr(c,M,e,o,s,T,i),t.add(c)}A.reset(),w=new _i(h,M,b,f),y=null,c.visible=!0,r.gravity(h.rotation),document.body.classList.add("battle","defense")}function x(T,C){let E=null;y&&C.pointer&&(u.setFromCamera(C.pointer,y),E=u.ray,E.origin.applyQuaternion(h.inverse).add(w.pilot.p),E.direction.applyQuaternion(h.inverse));const q=w.fired,V=w.eliminations,U=w.damage,L=w.respawn,_=w.quake;w.advance(f,T,C,E),L&&!w.respawn&&(n(),y=null),w.fired!==q&&d.event("pulse"),(w.eliminations!==V||!L&&w.respawn||w.quake>_)&&d.event("break"),w.damage>U&&(f.jolt=.55,d.event("impact")),w.quake&&(f.jolt=Math.max(f.jolt,w.quake*.54))}function S(T){if(!f.battle){c.visible&&A&&(c.visible=!1,A.badge.visible=!1,r.gravity(null),document.body.classList.remove("battle","defense"),a.shared.flashLight.value.w=a.shared.ionLight.value.w=0,a.shared.occlusion.value=1,p(null));return}c.position.subVectors(h.origin,f.position),c.updateMatrixWorld(),v.copy(T.position).applyQuaternion(h.inverse).add(w.pilot.p),pi(w,v),T.position.subVectors(v,w.pilot.p).applyQuaternion(c.quaternion),T.updateMatrixWorld(),y=T,A.update(w,T),R.update(w.pilot.p,w),p(w,c,T)}function k(){if(!f.battle)return{};const T=w;return v.copy(f.up).applyQuaternion(g.copy(f.orientation).invert()),{battle:{bank:Math.atan2(v.x,v.y),transfer:T.transfer,time:T.time,phase:T.phase,stage:T.stage,remaining:T.enemies,complete:T.complete,throttle:f.lever,jet:f.jet,drift:f.drifting,airbrake:f.airbrake,boost:f.boost,fired:T.fired,hits:T.streak,eliminations:T.eliminations,shield:T.shield,hull:T.pilot.hp,lost:T.lost,respawn:T.respawn,ships:T.vessels.filter(C=>!C.death).length,fighters:T.craft.filter(C=>!C.death&&!C.waiting).length,objective:T.priority?.name,intercepts:T.intercepts,relays:T.relays.map(C=>C.hp),runwayLaunches:T.runwayLaunches,nodes:T.nodes.map(C=>C.hp),buildings:M.buildings}}}return{start:z,step:x,update:S,stats:k,get readout(){return w},get mirror(){return f.battle?R?.mirror:null}}}const Ni=""+new URL("radiance-DF_lJa1K.gz",import.meta.url).href;function Bi(){const t=[],e=[],a=[];function f(m,l){const r=t.length/3;for(let i=0;i<=38;i++){const n=i/38,c=n*n;for(let h=0;h<=62;h++){const u=h/62,v=u*Math.PI*2;let p,g,y;if(m)if(m===1){const w=2.01+7.22*u,b=-5.31+.941*(w-1.91)+.068*(w-5.5)**2;p=l*(w+c*(.49+3.79*u)),g=-.63-.096*(w-4)+.05*Math.pow(Math.max(0,w-7.2),2),g+=Math.sqrt(c)*4.12+1.63*c,y=b+16.1*c}else{const w=.029+(1.24+c*.96)*Math.sqrt(c);p=l*(9.06+3.9*c)+Math.cos(v)*w,g=-.52+Math.sin(v)*w+.67*c,y=2.57+19.3*c}else{const w=Math.sqrt(c)*3.51+4.32*c;p=w*Math.cos(v)*(1+.43*c),g=-.153+w*Math.sin(v)*(.84-.14*c),y=-11.02+28.47*c}if(t.push(p,g,y),e.push(u,c,m),h<62&&i<38){const w=r+i*63+h;a.push(w,w+1,w+62+1,w+1,w+62+2,w+62+1)}}}}f(0,0);for(const m of[-1,1])f(1,m),f(2,m);const d=new Te;return d.setAttribute("position",new E0(t,3)),d.setAttribute("flow",new E0(e,3)),d.setIndex(a),d.computeVertexNormals(),d}const Oi=`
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
}`,Hi=`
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
}`;function Wi(t){const e=new Te,a=[],o=[],s=d0(672);for(let d=0;d<198;d++){const m=d%2?1:-1,l=s(2.76,9.3),r=s(.5,1.2),i=-4.6+(l-1.91)*.98,n=s(-.68,-.3);a.push(l*m,n,i,l*m,n,i);const c=s();for(let h=0;h<2;h++)o.push(c,r,h)}e.setAttribute("position",new E0(a,3)),e.setAttribute("spin",new E0(o,3));const f=new S0({uniforms:t,transparent:!0,depthWrite:!1,blending:Qe,vertexShader:`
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
 }`});return new cn(e,f)}function $i(t,e){const a={noise:{value:e},time:{value:0},heat:{value:0},cabin:{value:0}},o=new S0({uniforms:a,vertexShader:Oi,fragmentShader:Hi,transparent:!0,side:Wt,forceSinglePass:!0,blending:Qe,depthWrite:!1}),s=new B0(Bi(),o);return s.add(Wi(a)),t.add(s),s.visible=!1,function(d,m,l){s.visible=d.heat>.071,a.heat.value=d.heat,a.time.value=m,a.cabin.value=l}}const{smoothstep:ma}=n0,eo=j(),xa=j(),Gi=j(),va=new k0,z1=[[10,cr-1940,-246],[31,89500,-1010],[85,38200,-920],[115,14900,-565],[144,5050,-202],[162,2120,-168],[180,112,0]];function Ki(t,e){for(let a=1;a<z1.length;a++){const[o,s,f]=z1[a-1],[d,m,l]=z1[a];if(t>d&&a!==z1.length-1)continue;const r=d-o,i=V0((t-o)/r,0,1);e.alt=s+(m-s)*i*i*(3-2*i)+r*i*(1-i)*((1-i)*f-i*l),e.slope=6*i*(1-i)*(m-s)/r+(1-4*i+3*i*i)*f+i*(3*i-2)*l;return}}const _a={x:0,y:0,pitch:0,yaw:0,roll:0,thrust:0,brake:!1,boost:!1};function Qi(t){const e=n1(),a=n1(),o={..._a,boost:!0};function s(r){s1(r.position,e),r.altitude=e.height,r.elevation=e.height>6e3?0:Math.max(0,Ta(t,e.x,e.y)),r.battle&&r.defense&&e.height<6e3&&(r.elevation=vt(699500-e.y,-15600-e.x,r.elevation)),r.clearance=r.altitude-r.elevation,r.up.copy(e.up),r.downrate=-r.velocity.dot(e.up),r.air=Math.exp(-Math.max(0,r.altitude)/5900),r.range=r.position.length(),r.travel=r.battle?0:ma(r.range,4800,16e3)}function f(r,i,n){let c=0;for(let h=0;h<=16;h++){const u=h*.27*n;s1(Gi.copy(r.position).addScaledVector(i,u),a),c=Math.max(c,Ta(t,a.x,a.y)-.245*u)}return c+ma(c,0,165)*58}function d(r,i,n){if(s(r),!r.guided)return i;const c=r.routeTime+=n;if(c<10)return{..._a,boost:!0};const{up:h,ahead:u,right:v,height:p}=e,g=r.velocity.length();Ki(c,e);const y=V0((c-130)/44,0,1)*Math.PI*2,w=.228*Math.sin(y)*Math.sin(y*.5),b=.051*Math.sin(y)*Math.sin(y*.5);eo.copy(u).multiplyScalar(Math.cos(b)).addScaledVector(v,Math.sin(b));const M=p<5300?f(r,eo,g)+110:0,A=Math.max(e.slope+(e.alt-p)*.62,(M-p)*1.46),R=V0(A/Math.max(440,g),-.72,.65);return eo.multiplyScalar(Math.sqrt(1-R*R)).addScaledVector(h,R),va.copy(r.orientation).invert(),eo.applyQuaternion(va),xa.copy(h).applyQuaternion(va),o.yaw=V0(-Math.atan2(eo.x,-eo.z)*3.1,-.66,.66),o.pitch=V0(Math.asin(V0(eo.y,-1,1))*3.1,-.67,.67),o.roll=V0((Math.atan2(-xa.x,xa.y)+w)*1.62,-.48,.48),o}function m(r,i){if(!r.travel)return;const n=r.velocity.length(),c=r.air,h=(r.guided?.00115:2875e-7)*c*n*n*r.travel;r.drag=h,n>.001&&r.velocity.multiplyScalar(1/(1+h*i/n));const u=Math.min(1,Math.sqrt(c)*Math.pow(n/3760,3)*6);if(r.heat+=(u-r.heat)*rt(u>r.heat?1.65:.34,i),!r.assist&&!r.guided&&r.velocity.addScaledVector(r.up,-7.48*i*(Ue/(Ue+r.altitude))**2*r.travel),r.clearance<4200&&r.assist&&!r.guided){const v=-r.velocity.dot(r.up);if(v>0){const p=Math.sqrt(610*Math.max(0,r.clearance-35));v>p&&r.velocity.addScaledVector(r.up,Math.min(v-p,360*i))}}}function l(r){s(r);const i=r.lens?Math.max(r.minClearance,1+21*ma(r.velocity.length(),0,108)):22;if(r.clearance>=i)return;const n=-r.velocity.dot(r.up);r.position.addScaledVector(r.up,i-r.clearance),n>0&&r.velocity.addScaledVector(r.up,n*1.04),n>10&&(r.jolt=Math.min(1,n/110)),s(r)}return{drive:d,atmosphere:m,contact:l,survey:s,data:t}}function Yi(t,e){const a=n1(),o=j();e.wrapS=e.wrapT=Uo;const s=Se.clone(),f={climate:{value:new po(1,1,0,0)},terrainBase:{value:o},planetUp:{value:a.up},mapEast:{value:a.right},mapNorth:{value:a.ahead},cartesian:{value:new le},terrainTime:{value:0},altitude:{value:0},noise:{value:t},solar:{value:Se},weather:{value:e},heating:{value:0},engagement:{value:0},harborActive:{value:0},exposure:{value:0}};function d(m,l,r){s1(m.position,a),o.copy(l),f.cartesian.value.set(a.x,a.y),f.altitude.value=a.height,f.terrainTime.value=r,f.heating.value=m.heat,f.engagement.value=+!!m.battle,f.harborActive.value=+!!(m.battle&&m.defense),f.exposure.value=m.ev+(f.harborActive.value?.51*(1-n0.smoothstep(a.height,3200,15600)):0),m.light?Se.copy(m.light):Se.copy(s),f.climate.value.fromArray(m.climate)}return{params:f,frame:a,update:d}}const oa=`
vec3 groundLight(float sourceHeight) {
  float twilight=smoothstep(-.232,.023,sourceHeight);
  return mix(vec3(.113,.139,.197),vec3(1.),twilight);
}
vec3 nightAir(float sourceHeight) {
  return vec3(.008,.013,.028)*(1.-smoothstep(-.205,.013,sourceHeight));
}
`,Tt=`
${oa}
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
    // Looking away from the solar disc the grazing beam is mostly
    // diffuse. Integrate the lower atmosphere across the sea/sky
    // boundary so it cannot become a dark seam between the two rays.
    float antisolar=1.-smoothstep(.05,.48,align);
    float lowArc=smoothstep(-.45,-.004,at)*smoothstep(.015,.28,depression);
    float lowerColumn=exp(-max(0.,hKm)*.74);
    float lowerSky=exp(min(0.,hKm)*.16)*lowerColumn;
    vec3 veil=vec3(.068,.109,.189)*lowerSky*lowArc;
    orbital=mix(orbital,max(veil,orbital*(.095+.905*lowerColumn)),antisolar*(1.-side)*smoothstep(-.19,.07,depression));
    col=mix(col,color*trans+orbital,orbit);
  }
  return mix(color,col,visible);
}
`;function Xi(){const a=new Uint8Array(2304),o=new Float64Array(2304),s=new Uint8Array(2304),f=d0(21558),d=[];for(let n=-6;n<=6;n++)for(let c=-6;c<=6;c++)d.push([c+48,n+48,Math.exp(-(c*c+n*n)/(2*1.44*1.44))]);function m(n,c){a[n]=c;const h=n%48,u=Math.floor(n/48),v=c?1:-1;for(const[p,g,y]of d)o[(h+p)%48+48*((u+g)%48)]+=v*y}function l(n){let c=-1,h=-1/0;for(let u=0;u<2304;u++){if(a[u]!==n)continue;const v=n?o[u]:-o[u];v>h&&(h=v,c=u)}return c}const r=2304/8;for(let n=0;n<r;){const c=Math.floor(f(0,2304));a[c]||(m(c,1),n++)}for(let n=0;n<2304;n++){const c=l(1);m(c,0);const h=l(0);if(m(h,1),c===h)break}const i=a.slice();for(let n=r-1;n>=0;n--){const c=l(1);m(c,0),s[c]=Math.floor(256*n/2304)}for(let n=0;n<2304;n++)i[n]&&m(n,1);for(let n=r;n<2304;n++){const c=l(0);m(c,1),s[c]=Math.floor(256*n/2304)}return new $1(s,48,48,G1)}let zo;function Zi(){return zo||(zo=Xi(),zo.wrapS=zo.wrapT=Uo,zo.needsUpdate=!0),zo}function Ji(){const e=new Float32Array(2097152),a=d0(91567);for(let l=4;l<=128;l*=2){const r=Float32Array.from({length:l**3},()=>a(-1,1)),i=new Int32Array(128),n=new Int32Array(128),c=new Float32Array(128);for(let v=0;v<128;v++){i[v]=Math.floor(v*l/128),n[v]=(i[v]+1)%l;const p=v*l/128-i[v];c[v]=p*p*(3-2*p)}let h=0;const u=.58*(4/l)**.59;for(let v=0;v<128;v++)for(let p=0;p<128;p++){const g=l*(l*i[v]+i[p]),y=l*(l*i[v]+n[p]),w=l*(l*n[v]+i[p]),b=l*(l*n[v]+n[p]);for(let M=0;M<128;M++){const A=i[M],R=n[M],z=c[M],x=r[g+A]+z*(r[g+R]-r[g+A]),S=r[y+A]+z*(r[y+R]-r[y+A]),k=r[w+A]+z*(r[w+R]-r[w+A]),T=r[b+A]+z*(r[b+R]-r[b+A]);e[h++]+=u*((x+c[p]*(S-x))*(1-c[v])+(k+c[p]*(T-k))*c[v])}}}const o=new Float32Array(e.length),s=128/8,f=127;for(let l=0;l<8;l++)for(let r=0;r<8;r++)for(let i=0;i<8;i++){const n=s*(i+a(.03,.97)),c=s*(r+a(.03,.97)),h=s*(l+a(.03,.97)),u=s*a(.635,.918),v=1/(u*u);for(let p=Math.ceil(h-u);p<=h+u;p++){const g=1-(h-p)*(h-p)*v;for(let y=Math.ceil(c-u);y<=c+u;y++){const w=g-(c-y)*(c-y)*v;if(w<=0)continue;const b=((p&f)*128+(y&f))*128;for(let M=Math.ceil(n-u);M<=n+u;M++){const A=b+(M&f);o[A]=Math.max(o[A],w-(n-M)*(n-M)*v)}}}}const d=new Uint8ClampedArray(2*e.length);for(let l=0,r=0;l<128;l++)for(let i=0;i<128;i++){const n=(l*7+21&f)*128*128+(3*i+2&f)*128;for(let c=0;c<128;c++,r++){const h=n+(3*c+35&f),u=Math.min(255,Math.max(0,128+244*e[h]));d[2*r]=Math.floor(128+244*e[r]),d[2*r+1]=255*(.383*o[r]+.411*o[h])+.206*u}}const m=new Ar(new Uint8Array(d.buffer),128,128,128);return m.format=Tr,m.wrapS=m.wrapT=m.wrapR=Uo,m.generateMipmaps=!0,m.minFilter=K1,m.magFilter=Ja,m.needsUpdate=!0,m}const aa=`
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
  // Thin, warm banks break up into small groups of cumulus. Advect
  // their porous edges with the same flow that casts the ocean shadow.
  float lift=smoothstep(.017,.231,cloud)*(1.-smoothstep(.504,.881,cloud))
            *smoothstep(-.41,-.16,climate.z)*(1.-smoothstep(.137,.33,climate.z));
  float cells=eddies.x*1.59+eddies.y*.68+broken*.42-.107;
  cloud+=lift*(cells*.91-.043);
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
`,el=`
${Tt}
${aa}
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
    // Long slanted, sun-averse paths mix the sea's blue return
    // through the cirrus. Do the integration in radiance.
    float highSlant=highEye*(1.-smoothstep(.19,.74,toward))*(1.-smoothstep(.42,.92,elevation));
    farColor=mix(farColor,farColor*vec3(.59,.68,.85)+vec3(.029,.049,.099),highSlant*sunlit);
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
`;function wn(t,e,a,o,s){const f={...t,depth:{value:e},threshold:{value:Zi()},logRange:o,clipAB:s,screenHeight:{value:512},pixelStep:{value:0},detailBudget:{value:0},guard:{value:new le},basis:{value:new Rr},slope:{value:new le},from:{value:new O0}};return new S0({uniforms:f,vertexShader:a,fragmentShader:el,depthTest:!1,depthWrite:!1})}const mo=`
uniform sampler2D heights,vegetation;
uniform highp sampler2DArray contours;
const vec2 extent=vec2(${wt}.,${Mt}.);
const vec2 finer=vec2(${xe.width}.,${xe.height}.);
const float join=${Ge.blend}.;
vec2 alpineCoord(vec2 xy){return (xy-vec2(${Ge.west}.,${Ge.north}.))/vec2(${Ge.step}.,-${Ge.step}.);}
const vec2 ratio=vec2(${xe.scale});
vec2 insetCoord(vec2 address){
  vec2 p=1.-abs(fract(address*.5)*2.-1.);
  return ((p*extent-.5)-vec2(${xe.origin}))*ratio;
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
const float span=${so}.;
vec4 mapPhase(vec2 a){
  float c=mix(${Ra},a.x,${Ca});
  return vec4(.8125*a.y+1.68*c,1.32*c-.5*a.y,.25*a.y-.89*c,1.75*a.y+2.28*c);
}
// Transform slopes from image coordinates to the east/north tangent
// frame. The Jacobian is smooth enough to interpolate on the terrain grid.
vec4 mapGradient(vec2 p){
  vec2 a=(p+vec2(${Da}.,${Ea}.))*(3.14159265359/span);
  vec4 k=cos(mapPhase(a))*vec4(.153,.113,.148,-.053)*3.14159265359;
  vec2 dx=vec2(1.,0.)+${Ca}*vec2(1.68*k.x+1.32*k.y,-.89*k.z+2.28*k.w);
  vec2 dy=vec2(0.,1.)+vec2(.8125*k.x-.5*k.y,.25*k.z+1.75*k.w);
  return vec4(dx,dy/max(.1,cos(p.x/R)));
}
vec3 mapping(vec2 p){
  p+=vec2(${Da}.,${Ea}.);
  vec2 a=p*(3.14159265359/span);
  vec4 wave=sin(mapPhase(a))*vec4(.153,.113,.148,-.053);
  vec2 shift=vec2(wave.x+wave.y,wave.z+wave.w);
  float mass=.58*sin(.82*a.x+.6875*a.y)+.36*cos(1.12*a.x-.3125*a.y)+.24*cos(2.19*a.x+.5*a.y);
  float basin=1.-smoothstep(94000.,184000.,length(p));
  float cutoff=110.+3180.*basin+max(0.,mass)*1270.+smoothstep(625000.,742000.,abs(p.x))*3500.;
  vec2 addr=.5+p/span+vec2(${on}.0,${an}.0)+shift;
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
  vec2 relative=xy-vec2(0.,${Pa}.);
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
${Nr}
float fieldHeight(vec2 xy,vec3 m,float level){
  float height=naturalHeight(xy,m,level);
  return harborActive>.5?estuary(bayPoint(xy),height):height;
}
float heightAt(vec2 xy,float level){
  vec3 m=distance(xy,vec2(0.,${Pa}.))>16200.&&marginOf(alpineCoord(xy))<join?mapping(xy):vec3(0.);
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
`;function tl(t){const e=new fe(1,1,{minFilter:jo,magFilter:jo,depthBuffer:!1}),a=new f1,o=new B0(new es(2,2),new S0({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:`
      void main(){gl_Position=vec4(position,1.);}
    `,fragmentShader:`
    ${Tt}
    ${mo}
    ${aa}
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
    }`}));return o.frustumCulled=!1,{texture:e.texture,read(s){const f=s.getRenderTarget();s.setRenderTarget(e),s.render(o,a),s.setRenderTarget(f)}}}const Mn=`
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
`,kn=`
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
`;function ol(t){const o=new O0,s=new po,f=new fe(256,256,{depthBuffer:!1}),d=new le;let m=-1/0;const l={standOrigin:{value:d},standMap:{value:f.texture}},r=new f1,i=new B0(new es(2,2),new S0({uniforms:{...t,standOrigin:l.standOrigin},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
    void main(){ st=uv; gl_Position=vec4(position,1.); }`,fragmentShader:`
    ${Tt}
    ${mo}
    ${aa}
    ${Mn}
    ${kn}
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
    }`}));return i.frustumCulled=!1,{uniforms:l,refresh(n){const{cartesian:c,solar:h,climate:u,terrainTime:v}=t,p=v.value;if(m<=p&&p-m<1.4&&d.distanceToSquared(c.value)<320**2&&s.equals(u.value)&&o.distanceToSquared(h.value)<1e-6)return;d.copy(c.value).divideScalar(16).round().multiplyScalar(16),s.copy(u.value),o.copy(h.value),m=p;const g=n.getRenderTarget();n.setRenderTarget(f),n.render(i,r),n.setRenderTarget(g)}}}function al(t,e,a,o){const s=d0(18017),f=j(.014,.412,.031);t(j(-.024,-.171,-.03),j(.011,.23,-.013),.041,.024,7),t(j(.011,.222,-.013),f,.025,.022,7);function d(m,l,r){const i=s(0,J);r=Math.round(r*1.466);for(let n=0;n<r;n++){const c=(n+s(.09,.89))/r,h=i+n*2.399963+s(-.138,.138),u=j(Math.cos(h),0,Math.sin(h)),v=j(-u.z,0,u.x),p=s(.04,.33)+c*1.31,g=.137+Math.pow(c,1.8)*2.32+s(0,.36),y=l*s(.73,1.25)*(1-.41*c*c),w=y*s(.023,.044),b=s(-.72,.68),M=m.clone().addScaledVector(u,.014);M.y-=c*.093;const A=2+c*.738+s(-.062,.062);for(let R=0;R<=4;R++){const z=R*.25,x=p+z*g,S=u.clone().multiplyScalar(Math.sin(x));if(S.y=Math.cos(x),R>0){const q=x-.125*g;M.addScaledVector(u,.25*y*Math.sin(q)),M.y+=.25*y*Math.cos(q),M.addScaledVector(v,b*z*y*.058)}const k=v.clone().applyAxisAngle(S,b*z),T=k.clone().cross(S),C=w*(1-.992*z*z),E=a.length/3;for(const q of[-1,1]){const V=M.clone().addScaledVector(k,q*C),U=T.clone().addScaledVector(k,q*.36).normalize();e(V,U,(q+1)*.5,z,A)}R>0&&o.push(E-2,E-1,E,E,E-1,E+1)}}}for(const[m,l,r,i,n]of[[-.156,.707,.134,.28,68],[.176,.764,-.023,.226,61],[-.017,.969,-.136,.293,93],[.088,.564,.136,.195,49]]){const c=j(m,l,r),h=j(m*.54,l*.58+.145,r*.86);t(f,h,.016,.021,6),t(h,c,.021,.014,6),d(c,i,n)}for(let m=0;m<7;m++){const l=m*2.4,r=j(.079*Math.sin(l),-.026,.079*Math.cos(l)),i=j(Math.sin(l)*s(.124,.238),s(.244,.517),Math.cos(l)*s(.126,.251)),n=i.clone().add(j(.086,s(.013,.079),-.029));t(r,i,.0011,817e-6,3),t(i,n,826e-6,51e-5,3);for(let c=0;c<19;c++){const h=i.clone().lerp(n,c/19),u=c*.737+m,v=h.clone().add(j(s(.017,.055),s(-.024,.035),Math.cos(u)*.029)),p=j(Math.sin(u)*.00293,.00216,Math.cos(u)*.00291),y=v.clone().sub(h).normalize().clone().cross(p).normalize(),w=a.length/3;for(let b of[-1,1])e(h.clone().addScaledVector(p,b*.32),y,.5*b+.5,.33,3.11),e(v.clone().addScaledVector(p,b),y,.5*b+.5,.95,3.11);o.push(w,w+1,w+2,w+2,w+1,w+3)}}for(let m=0;m<6;m++){const l=2.4*m;d(j(.147*Math.sin(l),.073,.16*Math.cos(l)),s(.133,.27),32)}}function sl(){const t=document.createElement("canvas");t.width=t.height=1536;const e=t.getContext("2d");e.scale(2,2);const a=d0(6599);for(let s=0;s<4;s++){let d=function(m,l,r,i,n){const c=Math.sin(r),h=-Math.cos(r),u=c*i,v=h*i;e.lineWidth=.8+n*n*.21,e.strokeStyle=f(74,110,8),e.beginPath(),e.moveTo(m,l),e.quadraticCurveTo(m+u*.53+i*.042,l+v*.5,m+u,l+v),e.stroke();const p=n>1?6:n?5:9;for(let g=0;g<p;g++){const y=.15+.85*((g+a(.12,1))/p),w=g%2?1:-1,b=r+w*a(.32,1.26),M=m+u*y,A=l+v*y;if(n>0){if(n>1&&a()<.141)continue;d(M,A,b*.853,i*a(.44,.82)*(1.08-y*.54),n-1)}else{const R=a(.39,1.31)*(.71+.32*y),z=a(1.92,5.33)*(s===0?.66:1),x=a(48,228),S=a(121,249),k=a(.82,2.34),T=Math.sin(5.7*M)*.26*k;e.save(),e.translate(M,A),e.rotate(b-Math.PI*.5);for(let C of[-1,1]){const E=k*C*(1+.18*Math.cos(A+C));e.fillStyle=f(157*R*(1+C*.119),x*(1+C*.226),S),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.57*z,E*.87+T,1.26*z,E*1.29,2.21*z,T),e.quadraticCurveTo(z,T*.11,0,0),e.fill()}e.strokeStyle=f(199*R,x*1.25,S*.76),e.lineWidth=.43,e.beginPath(),e.moveTo(-.21,0),e.quadraticCurveTo(z,T*.11,2.19*z,T),e.stroke(),e.restore()}}};e.save(),e.translate(s%2*384,Math.floor(s/2)*384),e.beginPath(),e.rect(4,4,376,376),e.clip();const f=(m,l,r)=>"rgb("+[m,l,r].map(Math.floor).join(",")+")";d(192,382,a(-.074,.074),224,3),s===2&&d(192,378,(s%2?1:-1)*.61,170,3),e.restore()}const o=new Q1(t);return o.anisotropy=4,o}function nl(t,e=!1,a=!1){const o=d0(95053),s=[],f=[],d=[],m=[],l=(u,v,p,g,y)=>{s.push(...u.toArray()),f.push(...v.toArray()),d.push(p,g,y)},r=j(0,1,0),i=d0(32145);function n(u,v,p,g,y=4){const w=v.clone().sub(u),b=w.length(),M=w.normalize(),A=j().crossVectors(M,Math.abs(M.z)<.8?j(0,0,1):r).normalize(),R=j().crossVectors(M,A).normalize(),z=y>5?7:y===5?5:p>=.005?2:1;let x=s.length/3;for(let S=0;S<=z;S++){const k=S/z,T=Math.sin(k*Math.PI),C=T*b,E=u.clone().lerp(v,k).addScaledVector(A,C*i(-.084,.084)).addScaledVector(R,C*i(-.067,.067)),q=(p+(g-p)*k)*(1+T*i(-.23,.22));for(let V=0;V<=y;V++){const U=J*V/y,L=A.clone().multiplyScalar(Math.cos(U)).addScaledVector(R,Math.sin(U));if(l(E.clone().addScaledVector(L,q),L,V/y,k*b/Math.max(.03,6*p),-1),S&&V<y){let _=x+V;m.push(_-y-1,_,_-y,_-y,_,_+1)}}x+=y+1}}function c(u,v,p,g,y){const w=v.clone().cross(r).normalize().applyAxisAngle(v.clone().normalize(),g),b=w.clone().cross(v).normalize(),M=s.length/3,A=o(-.23,.27),R=.44+o(.11,.58);for(let z=0;z<=2;z++)for(let x=0;x<=2;x++){const S=x*.5-.5,k=z*.5,T=u.clone().addScaledVector(v,k).addScaledVector(w,S*p).addScaledVector(b,(S*S*A*2+.073*Math.sin(k*Math.PI))*p).addScaledVector(r,-.13*k*k*p),C=b.clone().addScaledVector(w,-4*S*A).addScaledVector(r,k*.24).normalize();if(l(T,C,(y%2+x*.5)/2,(Math.floor(y/2)+k)/2,R*(.82+.33*k)),x<2&&z<2){const E=M+z*3+x;m.push(E,E+1,E+3,E+3,E+1,E+4)}}}const h=u=>j(.025*Math.sin(10*u),u,.037*Math.sin(u*6.1));if(a)al(n,l,s,m);else{const u=[-.32,.028,.16,.31,.46,.62,.81,.98],v=[.041,.022,.017,.013,.011,.009,.006,.0018];if(e)for(let p=0;p<10;p++){const g=p*2.399,y=j(Math.cos(g),0,Math.sin(g)),w=j(-y.z,0,y.x),b=y.clone().multiplyScalar(o(.17,.62)).addScaledVector(r,o(.27,.74));n(j(0,-.08,0),b,.014,.004,3);for(let M=0;M<5;M++){const A=y.clone().multiplyScalar(o(.13,.39)).addScaledVector(r,o(.12,.54)).addScaledVector(w,o(-.29,.29));c(b.clone().multiplyScalar(.28+.18*M),A,o(.39,.78),o(0,Math.PI),M%4)}}else{const p=[],g=d0(2831);for(let b=0;b<7;b++){const M=J*b/7+g(-.29,.23),A=h(g(.051,.098)),R=j(Math.cos(M),0,Math.sin(M)).multiplyScalar(g(.047,.086));R.y=g(.002,.023),n(A,R,g(.011,.021),.0092,7);for(let z of[-1,1]){const x=M+z*g(.2,.84),S=j(Math.cos(x),0,Math.sin(x)).multiplyScalar(g(.039,.086)).add(R);S.y=g(-.037,-.017),n(R,S,z>0?.009:.006,.0019,5)}}for(let b=0;b<19;b++){let M=(b+.47)/19;const A=b*2.399+o(-.204,.204),R=.251+M*.61+o(-.022,.022);p.push(R);const z=h(R),x=o(.18,.309)*Math.pow(Math.sin(Math.PI*M*.855+.364),.56),S=j(Math.sin(A),0,Math.cos(A)),k=j(S.z,0,-S.x),T=z.clone().addScaledVector(S,x*.48).addScaledVector(r,o(.029,.138)),C=T.clone().addScaledVector(S,x*.42).addScaledVector(k,o(-.039,.039)).addScaledVector(r,o(.036,.125));n(z,T,.0113*(1-.48*M),.0064*(1-.58*M),5);const E=T.clone().addScaledVector(k,(b%2?1:-1)*.078).addScaledVector(r,.116);n(T,E,.0037,.00143,3);for(let q=0;q<3;q++){const V=E.clone().addScaledVector(S,.067).addScaledVector(k,(q-1)*.087).addScaledVector(r,.078);n(E,V,.00151,36e-5,3),c(V,S.clone().multiplyScalar(.073).addScaledVector(k,(q-1)*.088).addScaledVector(r,.124),.183,b*2.64+q*1.214,b%4)}n(T,C,.0057*(1-.49*M),.002,3);for(let q=0;q<3;q++){let V=T.clone().lerp(C,q*.5);const U=S.clone().addScaledVector(k,(q-1)*o(.58,1.55)).normalize(),L=o(.099,.173),_=V.clone().addScaledVector(U,L*.68).addScaledVector(r,o(.021,.066));n(V,_,.0031,88e-5,3);const B=_.clone().addScaledVector(U,.077).addScaledVector(k,-.096+.087*q);n(_,B,.00172,29e-5,3);for(let D=0;D<3;D++){const F=_.clone().lerp(V,.91-D*.208),P=U.clone().multiplyScalar(o(.55,1.23)).addScaledVector(r,o(-.47,.92)).addScaledVector(k,o(-.91,.91)),I=o(.089,.175);c(F,P.normalize().multiplyScalar(I),I*o(.81,1.3),D*1.775+o(-.91,.91),Math.floor(o(0,4)))}}}const y=14,w=u.concat(p).sort((b,M)=>b-M);for(let b=0;b<w.length;b++){let M=w[b],A=h(M),R=Math.max(1,u.findIndex(x=>x>=M));const z=n0.lerp(v[R-1],v[R],(M-u[R-1])/(u[R]-u[R-1]));for(let x=0;x<=y;x++){let S=J*x/y,k=j(Math.cos(S),0,Math.sin(S)),T=s.length/3;l(A.clone().addScaledVector(k,z*(1+.14*Math.sin(S*5+M*33)+.083*Math.sin(3*S-M*13))),k,x/y,M*6,-1),x<y&&b<w.length-1&&m.push(T,T+y+1,T+1,T+1,T+y+1,T+y+2)}}}}t.setAttribute("position",new E0(s,3)),t.setAttribute("normal",new E0(f,3)),t.setAttribute("growth",new E0(d,3)),t.setIndex(m)}const u1=`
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
}`;function rl(t,e,a,o,s){const f=new ts,d=new B0(o,a);d.frustumCulled=!1,f.add(d);const m=new B0(s.list.caster,s.caster);m.frustumCulled=!1,f.add(m);const l=new fe(1024,1024,{format:G1,type:Vo,minFilter:jo,magFilter:jo}),r=new f1(-35,35,35,-35,.05,160),i=new ge,n=j(),c=j(),h=j(),u=new L0;let v=-1/0,p=!1,g=1/0;const y=j(),w=j(),b=new le;return function(A){const{solar:R,planetUp:z,terrainBase:x,cartesian:S,craftHeight:k,shadeMap:T,groveVP:C,mapGain:E,mapEast:q,mapNorth:V}=t;if(E.value=0,!e.visible||R.value.dot(z.value)<.025)return;const U=t.terrainTime.value;if(E.value=1-n0.smoothstep(k.value,58,89),U>=v&&U-v<1/30&&b.equals(S.value)&&w.equals(x.value)&&y.equals(R.value)&&g===t.altitude.value&&p===s.stand.visible)return;v=U,g=t.altitude.value,p=s.stand.visible,b.copy(S.value),y.copy(R.value),w.copy(x.value),r.up.copy(Math.abs(R.value.dot(z.value))>.95?V.value:z.value),c.crossVectors(r.up,R.value).normalize(),h.crossVectors(R.value,c);const L=n.copy(x.value).addScaledVector(z.value,-k.value+6);for(const D of[c,h]){const F=S.value.x*q.value.dot(D)+S.value.y*V.value.dot(D),P=70/1024;L.addScaledVector(D,Math.round(F/P)*P-F)}r.position.copy(L).addScaledVector(R.value,80),r.lookAt(L),r.updateMatrixWorld(),u.makeScale(1/35,1/35,-1/160),C.value.multiplyMatrices(u,r.matrixWorldInverse);const _=A.getClearAlpha(),B=A.getRenderTarget();A.getClearColor(i),A.setRenderTarget(l),A.setClearColor(16777215,1),A.clear(),m.visible=s.stand.visible,A.render(f,r),A.setRenderTarget(B),A.setClearColor(i,_),T.value=l.texture}}const Sn=t=>.163*t-3.68*(1-Math.cos(.234*Math.max(0,t-4.7))),ba=t=>16.21-.028*Math.max(0,-t-3)**2-.023*Math.max(0,t-15)**2;function zn(t){return .307*t+.391*Math.sin(1.24*t)+.216*Math.sin(2.769*t)}function An(t,e,a){if(t<76||t>138||e<684016||e>684069)return!1;const o=t-112;if(o>-12&&o<25&&Math.abs(e-684056+Sn(o))<(a?2.01:1.96))return!0;const s=t-108;return s<9&&s>-31&&Math.abs(e-684041+zn(s))<(a?2.19:1.87)}const il=`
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
}`;function ll(t,e){const a=new t0,o=d0(21995),s=4801856,f=8159864,d=5393986,m=(i,n,c)=>[i,ba(i)+c,n+Sn(i)];for(let i=-74;i<160;i++){const n=i*.15;a.box(...m(n+.075,0,-.046),.145,.092,2.39,a0(6903625,o(.58,1.173)),[0,0,Math.atan((ba(n+.15)-ba(n))/.15)]);for(const c of[-1,1])i%2===0&&a.tube(...m(n+.071,c*1.027,.002),.011,.004,8087893,7,[Math.PI/2,0,0])}for(let i=-7;i<16;i++){const n=1.5*i;a.box(...m(n,0,-.149),.134,.147,2.69,s);for(const c of[-1,1]){const h=1.164*c;for(let u=0;u<3;u++){const v=n+.5*u;for(const[p,g,y,w]of[[-.177,.153,s,.185],[.119,.059,d,.055],[1.041,.059,s,.062],[1.096,.049,f,.037]])a.beam(m(v,h,p),m(v+.5,h,p),g,y,w)}a.box(...m(n,h,-1.25),.129,2.58,.137,a0(3157029,.86)),a.box(...m(n,h,.501),.084,1.109,.104,a0(7623994,o(.68,1.06))),a.box(...m(n,h,1.035),.099,.058,.123,s),a.box(...m(n,h,.103),.086,.206,.136,d);for(const u of[.051,.162,.971])a.tube(...m(n,h-.053*c,u),.014,.038,f,7);for(let u=1;u<14;u++){const v=n+1.5*u/14;a.box(...m(v,h,.58),.011,.924,.011,a0(6182729,o(.68,1.09)))}}}const l=new S0({uniforms:e,side:Wt,vertexColors:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      ${Tt}
      ${mo}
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
      ${u1}
      ${oa}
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
      }`}),r=a.mesh(t,l,!1);return r.frustumCulled=!1,i=>{const n=e.cartesian.value;r.visible=i.altitude<182&&Math.abs(n.x-112)<207&&Math.abs(n.y-684056)<202}}function cl(t,e){const a=[],o=[],s=[],f=[],d=d0(321375);function m(c,h,u,v,p){a.push(c.x,c.y,c.z),o.push(h.x,h.y,h.z),s.push(u,v,p)}function l(c,h,u,v=1){const p=new Ot(c.map(([R,z,x])=>j(R,x,-z))),g=p.getLength(),y=Math.min(63,Math.ceil(g*(v===1?11:6))+2),w=p.computeFrenetFrames(y,!1),b=p.getSpacedPoints(y),M=v===1?17:9,A=d(0,11.8);for(let R=0;R<=y;R++){const z=R/y,x=w.normals[R],S=w.binormals[R];let k=a.length/3;const T=(h+(u-h)*z)*(.979+.099*Math.sin(29*z+A)+d(-.04,.04)),C=[];for(let E=0;E<=M;E++){const q=E/M*J,V=x.clone().multiplyScalar(Math.cos(q)).addScaledVector(S,Math.sin(q)),U=.095*Math.sin(q*4+.81*R)+.104*Math.sin(q*7+z*8+A),L=b[R].clone().addScaledVector(V,T*(1+U));if(m(L,V,A+E/M,g*z/(.159+6*h),0),C.push({p:L,n:V}),R<y&&E<M){const _=k+E;f.push(_,_+M+1,_+1,_+1,_+M+1,_+M+2)}}b[R].knots=C}for(const R of b)for(const{p:z,n:x}of R.knots)if(!(x.y<-.18||d()>.51+.61*x.y))for(let S=0;S<(v===1?9:3);S++){const k=z.clone().addScaledVector(x,-.008);k.x+=d(-.033,.033),k.z+=d(-.041,.041);const T=d(.0015,.0076),C=k.clone().addScaledVector(x,d(.011,.068));C.y+=d(-.051,.021),C.x+=d(-.023,.027);const E=a.length/3,q=d(.313,1.19);m(k,x,A,0,q*.4),m(C,x,A,1,q),m(k.add(j(T,.001,-T*.71)),x,A,0,q*.451),f.push(E,E+1,E+2)}}l([[118.03,56.92,14.65],[117.831,56.903,16.59],[117.519,57.079,17.96],[117.211,57.512,19.2],[117.321,58.123,23.89],[118.61,59.024,25.36]],.276,.102),l([[117.39,57.26,18.38],[116.75,58.42,18.71],[115.71,58.67,18.955],[115.3,58.98,19.57]],.096,.008,2),l([[117.29,57.449,19.11],[118.59,56.72,19.63],[118.956,54.5,20.212],[119.8,53.9,20.741]],.163,.019,2),l([[121.5,53.11,14],[121.77,53.64,16.91],[121.72,53.174,19.34],[121.951,52.814,22.71],[120.66,52.56,26.24]],.322,.065),l([[145.45,85.51,14.421],[144.47,85.52,15.492],[143.55,85.54,15.754],[143.02,85.382,15.391],[142.52,85.63,15.248],[141.889,85.442,15.03],[141.06,85.82,14.683]],.17,.063),l([[143.41,85.509,15.624],[143.641,85.127,16.497],[143.47,84.84,17.05],[142.941,84.64,17.456],[142.79,84.021,18.279]],.078,.021),l([[143.477,84.84,17.05],[143.163,84.704,16.772],[142.875,84.506,16.677],[142.51,84.083,16.323]],.046,.009,2),l([[142.27,85.55,15.145],[141.934,85.12,15.27],[141.168,85.35,15.396],[140.83,85.98,15.149]],.044,.011,2),l([[104.102,45.52,11.87],[103.696,44.61,12.89],[103.522,43.337,12.659],[103.972,42.493,12.461],[103.471,41.74,11.99]],.181,.098),l([[103.51,43.471,12.69],[104.036,43.481,13.212],[104.05,44.271,13.63],[104.22,45.14,13.693],[104.642,45.16,13.41]],.103,.037),l([[103.521,43.337,12.659],[103.41,42.873,12.973],[102.811,42.06,13.142],[102.371,41.812,13.99]],.071,.011,2);const r=new Te;r.setIndex(f);for(const[c,h]of[["position",a],["normal",o],["basis",s]])r.setAttribute(c,new E0(h,3));const i=new S0({uniforms:e,side:Wt,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    ${Tt}
    ${mo}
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
    ${u1}
        ${oa}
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
    }`}),n=new B0(r,i);return n.frustumCulled=!1,t.add(n),c=>{const{x:h,y:u}=e.cartesian.value;n.visible=c.altitude<103&&Math.abs(h-119)<105&&Math.abs(u-684058)<105}}function fl(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d"),a=d0(8991);function o(f,d,m){return"rgb("+Math.floor(f)+","+Math.floor(d)+","+Math.floor(m)+")"}for(const f of[-1,1])for(let d=0;d<63;d++){const m=(d+a(.1,.85))/64,r=208*((.173+.827*Math.pow(Math.sin(Math.PI*m),.53))*(.78+.69*(1-m)))*a(.84,1.1),i=a(-18,12),n=24+68*m+a(-7,9),c=907-854*m,h=a(.64,1.05);for(let u=0;u<31;u++){const v=u/31,p=1-v,g=256+f*r*v,y=c-n*v+i*v*p*4;for(const w of[-1,1]){const b=(8.7+2.1*w)*Math.pow(p,.27)*a(.69,1.14),M=h*a(.79,1.16);e.beginPath(),e.moveTo(g,y+w),e.quadraticCurveTo(g+f*2,y+b*w*.753,g+f*b*1.52,y+b*w),e.quadraticCurveTo(g+f*9.46,y+w*b*.47,g+f*5,y-1),e.fillStyle=o((187-39*w)*M,128+f*w*61,156*M+46*v),e.fill()}}e.beginPath(),e.moveTo(256,c),e.quadraticCurveTo(256+f*r*.5,c-.5*n+2*i,256+f*r,c-n),e.strokeStyle=o(214*h,112,170),e.lineWidth=2.46,e.stroke()}e.fillStyle=o(187,129,211),e.beginPath(),e.moveTo(249,1023),e.lineTo(256,21),e.lineTo(263,1023),e.fill();for(let f=0;f<109;f++){const d=a(-166,166),m=768+d*.428,l=a(14,569),r=a(-71,71),i=a(.353,1.03),n=a(1.81,6.53);e.beginPath(),e.moveTo(m-n,1024),e.bezierCurveTo(m+r,589,747+d,l+138,768+d,l),e.bezierCurveTo(747+d+n,l+138,m+r+n*1.28,589,m+n,1024),e.fillStyle=o(196*i,a(23,221),a(51,231)),e.fill()}const s=new Q1(t);return s.anisotropy=2,s}function dl(t){const e=new Y1,a=d0(t?719:463),o=[],s=[],f=[],d=t?9:15,m=t?4:10;for(let l=0;l<d;l++){const r=(l+.51)/d,i=l*2.39996+a(-.193,.193),n=(1-.87*r**3)*a(.821,1.221),c=t?.528:a(.153,.242)*(.79+.29*n),h=.91+.575*r,u=(1-r)*a(.914,1.22),v=a(-.61,.761),p=o.length/3;for(let g=0;g<=m;g++){const y=g/m,w=(.61*y*y+.42*y)*n,b=(t?-.16:.07)+y*h+Math.sin(y*Math.PI)*u*.54-u*y**3*.78,M=i+y*y*.179*v;for(let A=0;A<3;A++){const R=(A-1)*c,z=b+R*v+Math.abs(R)*(t?.37:-.27);if(o.push(Math.cos(M)*w-Math.sin(M)*R,z,Math.sin(M)*w+Math.cos(M)*R),s.push(.25*A+(t?.5:0),y,r),g<m&&A<2){const x=p+g*3+A;f.push(x,x+3,x+1,x+1,x+3,x+4)}}}}return e.setAttribute("position",new E0(o,3)),e.setAttribute("parts",new E0(s,3)),e.setIndex(f),e}const ul=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Tt}
${mo}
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
}`,hl=`
#include <common>
#include <logdepthbuf_pars_fragment>
${u1}
    ${oa}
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
}`;function js(t,e,a){const o=dl(a),s=new Po(new Float32Array(4*(a?681:212)),4);s.setUsage(Ve),o.setAttribute("plant",s);const f=new S0({uniforms:e,vertexShader:ul,fragmentShader:hl,defines:a?{SEDGE:1}:{},side:Wt}),d=new B0(o,f);d.visible=d.frustumCulled=!1,d.renderOrder=49,t.add(d);let m=0;function l(i,n,c,h){m<s.count&&s.setXYZW(m++,i,n,c,h)}function r(){o.instanceCount=m,s.clearUpdateRanges(),m&&s.addUpdateRange(0,m*4),s.needsUpdate=!0,m=0}return{mesh:d,put:l,submit:r}}function pl(t,e){const a={...e,blades:{value:fl()}},o=js(t,a,!1),s=js(t,a,!0),f=d0(67315);for(let l=0;l<665;l++){const r=f(l<240?-9:-30,l<240?2:7),i=l%2?1:-1,c=.652+.14*Math.sin(4.41*r)+.204*Math.sin(r*2.07)+f(.159,1.37)**2*1.43;s.put(108+r,684041-zn(r)+i*c,f(.248,.657),f())}s.submit();let d,m;return l=>{const{x:r,y:i}=a.cartesian.value,n=l.altitude<863&&l.clearance<28;if(s.mesh.visible=n&&Math.abs(i-684041)<37&&Math.abs(r-101)<45,o.mesh.visible=n,!n)return;const c=Math.floor(r/3.59),h=Math.floor(i/3.59);if(d===c&&m===h)return;d=c,m=h;const u=(v,p,g,y)=>{Math.abs(v-r)<25&&Math.abs(p-i)<25&&o.put(v,p,g,y)};for(let v=c-6;v<=c+6;v++)for(let p=h-6;p<=h+6;p++){const g=d0(Math.imul(v,73856093)^Math.imul(p,19349663)),y=(v+g())*3.59,w=(p+g())*3.59;if(An(y,w,!0))continue;const b=.217+.94*g()**2;u(y,w,b,g()),g()<.18&&u(y+.5,w-.64,b*.681,g())}u(141.69,684083.64,1.255,.119),u(144.41,684084.51,.777,.42),u(144.452,684085.724,.607,.521),u(141.413,684085.719,.327,.861),u(142.98,684082.31,1.09,.72),u(105.3,684039.24,1.34,.317),u(101.62,684041.02,1.49,.75),u(99.63,684045.45,1.313,.51),u(115.921,684058.2,.982,.212),u(104.37,684040.21,1.547,.696),u(102.231,684043.617,1.224,.94),o.submit()}}const Tn=12,I1=8,Wo=wt/I1,Ls=Mt/I1;function ml(t){const e=new Int16Array(Wo*Ls);for(let s=0,f=0;s<Mt;s++){const d=(s>>3)*Wo;for(let m=0;m<wt;m+=I1){let l=0;for(let i=0;i<I1;i++)l=Math.max(l,t[f++]);const r=d+(m>>3);e[r]=Math.max(e[r],l)}}const a=new Uint16Array(xe.width);for(let s=0;s<a.length;s++)a[s]=xe.origin[0]+s/xe.scale[0]>>3;for(let s=0,f=wt*Mt;s<xe.height;s++){const d=(xe.origin[1]+s/xe.scale[1]>>3)*Wo;for(let m=0;m<a.length;m++){const l=d+a[m];e[l]=Math.max(e[l],t[f++])}}const o=s=>1-Math.abs(s-2*Math.floor(s*.5)-1);return function(f,d,m){if(f>=Ge.west-m&&f<=Ge.west+xe.width*Ge.step+m&&d<=Ge.north+m&&d>=Ge.north-xe.height*Ge.step-m||Math.abs(f)<21100+m&&Math.abs(d-Pa)<21100+m)return!0;f+=Da,d+=Ea;const l=f*Math.PI/so,r=d*Math.PI/so,i=Ra+(l-Ra)*Ca,n=o(.5+f/so+on+.153*Math.sin(.8125*r+1.68*i)+.113*Math.sin(i*1.32-r*.5))*(wt-1),c=o(.5+d/so+an+.148*Math.sin(.25*r-.89*i)-.053*Math.sin(1.75*r+2.28*i))*(Mt-1),h=m*2.09*wt/so+2,u=m*1.74*Mt/so+2,v=Math.max(0,n-h>>3),p=Math.min(Wo-1,n+h>>3),g=Math.max(0,c-u>>3),y=Math.min(Ls-1,c+u>>3);for(let w=g;w<=y;w++)for(let b=v;b<=p;b++)if(e[w*Wo+b]>=108)return!0;return!1}}function xl(t,e,a,o,s,f){const d=Tn,m=Math.ceil(a/d),l=d*d,r=new Po(new Float32Array(2*m*m),2,!1,l);r.setUsage(Ve),t.setAttribute("tileOrigin",r);let i=1/0,n=1/0;const c=e*(d*.5+1),h=Math.SQRT2*c;return function(v,p){const g=Math.floor(v/e),y=Math.floor(p/e);if(g===i&&y===n)return;i=g,n=y;let w=0;for(let b=0;b<m;b++)for(let M=0;M<m;M++){const A=M*d-(a>>1),R=b*d-(a>>1),z=e*Math.hypot(A+d*.5,R+d*.5);z>s+h||z<o*.72-h||f((g+A+d*.5)*e,(y+R+d*.5)*e,c)&&r.setXY(w++,A,R)}t.instanceCount=w*l,w&&(r.needsUpdate=!0)}}function vl(t,e,a,o,s,f,d,m=!1){function l(A){const R=new Po(new Float32Array(a*a*2),2);return R.setUsage(Ve),A.setAttribute("trunkCell",R),R}const r=l(e),i=new Y1;i.setIndex(e.index);for(const A of["normal","position","growth"])i.setAttribute(A,e.attributes[A]);const n=l(i),c=new X1,h=new L0,u=new O0,v=new Xa(u,m?7.89:f?5.7:20.5),p=(A,R,z)=>{A.instanceCount=z,R.clearUpdateRanges(),z&&R.addUpdateRange(0,2*z),R.needsUpdate=!0},g=new L0,y=new le,w=new O0;let b=1/0;function M(A){const R=t.cartesian.value,z=Math.cos(R.x/Ue),x=t.mapEast.value,S=t.mapNorth.value,k=t.planetUp.value;if(h.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),g.equals(h)&&y.equals(R)&&w.equals(t.terrainBase.value)&&b===t.altitude.value)return;g.copy(h),y.copy(R),w.copy(t.terrainBase.value),b=t.altitude.value;const T=Math.floor(R.x/o)-a/2,C=Math.floor(R.y/o)-a/2;let E=0,q=0;c.setFromProjectionMatrix(h);const V=(s+1.1)**2;for(let U=0;U<a;U++)for(let L=0;L<a;L++){const _=T+L,B=C+U,D=Math.imul(_,1597334677),F=Math.imul(B,3812015801),P=Math.imul(_+B,2246822519),I=Math.imul(F^D>>>16,3266489917),W=Math.imul(P^F>>>16,668265263),O=Math.imul(D^P>>>16,198491317),G=(Math.imul(I^O>>>13,2246822519)>>>0)/4294967295,K=(Math.imul(W^I>>>13,2246822519)>>>0)/4294967295,$=(_+G)*o,N=(B+K)*o,Z=$-R.x,s0=N-R.y;if(Z*Z+s0*s0>V||An($,N,f||m))continue;const o0=Ta(d,$,N);o0<-1.5||o0>(f?932:1217)||m&&(o0<-.54||o0>23.4||G<.46)||(f||n.setXY(q++,_,B),u.copy(t.terrainBase.value).addScaledVector(x,Z).addScaledVector(S,s0*z).addScaledVector(k,o0-t.altitude.value+(m?3.2:f?1.2:8)),c.intersectsSphere(v)&&r.setXY(E++,_,B))}p(e,r,E),f||p(i,n,q)}return{caster:i,select:M}}function bl(){const t=document.createElement("canvas"),e=t.getContext("2d"),a=256;t.width=a*4,t.height=a*2;const o=d0(7133),s=(l,r,i)=>"rgb("+Math.round(l*255)+","+Math.round(r*255)+","+Math.round(i*255)+")";function f(l,r,i,n,c,h){e.strokeStyle=h,e.lineWidth=c,e.beginPath(),e.moveTo(l,r),e.lineTo(i,n),e.stroke()}function d(l,r,i,n,c,h){e.fillStyle=h,e.beginPath(),e.ellipse(l,r,i,n,c,0,J),e.fill()}for(let l=0;l<8;l++){if(e.setTransform(1,0,0,1,l%4*a,Math.floor(l/4)*a),e.save(),e.beginPath(),e.rect(1,1,a-2,a-2),e.clip(),l<5){const r=l>1,i=o(-14,14),n=h=>128+i*(1-h/249)+Math.sin(h*.052)*2.12;for(let h=244;h>22;h-=4)f(n(h),h,n(h-5),h-5,.6+h*.022,s(.13,.26,.64));const c=[];for(let h=0;h<108;h++){const u=(h+.5)/108,v=h*2.399,p=21+u*(r?187:156),g=o(.44,1)*(r?86*u**.76:87*Math.sin(u*2.96)**.66),y=n(p)+g*Math.cos(v),w=g*Math.sin(v);f(n(p+28),p+28,y,p,o(1,2.5),s(.17,.32,.47)),c.push({x:y,y:p,z:w,r:g,a:v})}c.sort((h,u)=>h.z-u.z);for(const{x:h,y:u,z:v,a:p}of c){const g=o(.62,1.23)*(r?8:16),y=o(.58,.88)*(1-u*.0021)+v*.0014,w=Math.cos(p);d(h,u,g,g*.81,.12,s(.46*y,.5+.32*w,0));for(let b=0;b<115;b++){const M=o(0,J),A=o(.06,1.45)*Math.cos(M),R=o(.03,1.27)*Math.sin(M),z=h+A*g*1.24,x=u+R*g+(r?A*w*3.8:0),S=o(.61,1.3)*y*(.89-.59*R);d(z,x,o(.7,4.4),o(.63,2.64),M,s(S,.5+w*.25+A*.21,o(0,.16)))}}}else for(let r=0;r<234;r++){const i=o(-1,1),n=128+o(-42,42),c=o(70,218)*(1-.35*Math.abs(i)),h=.47+r/421;let u=n,v=249;for(let p=1;p<=7;p++){const g=p/7,y=n+i*(24*g+65*g*g)+12*g,w=249-g*c+Math.abs(i)*g*g*o(9,26);f(u,v,y,w,o(1.5,4.4)*(1.07-g*.92),s(h*(.23+.82*g),.5+i*.35,.29+o(0,.32))),u=y,v=w}l>5&&r%10===0&&d(u,v,2,o(7,15),i*.41,s(.93,.53,.94))}e.restore()}const m=new Q1(t);return m.anisotropy=2,m}const gl=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Tt}
${mo}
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
    const int batch=${Tn};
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
}`,yl=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D atlas;
varying vec3 world;
#ifndef CAST
  ${u1}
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
}`;function wl(t,e,a){const o=ol(e),s=ml(a),f=ll(t,e),d=cl(t,e),m=pl(t,e),l={value:bl()},r={value:sl()},i=[];function n(A,R,z,x,S,k){const T=new Y1,C=A==="SHRUB",E=A==="STRAND",q=A==="GROVE"||C||E;if(q)nl(T,C,E);else if(A==="STONE"){const D=new rn(1,0),F=D.attributes.position,P=[],I=[];for(let W=0;W<F.count;W++){const O=[F.getX(W),F.getY(W),F.getZ(W)];let G=I.findIndex(K=>K.every(($,N)=>$===O[N]));G<0&&(G=I.push(O)-1),P.push(G)}T.setAttribute("position",new E0(I.flat(),3)),T.setIndex(P),D.dispose()}else T.setAttribute("position",new E0([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),T.setIndex([0,1,2,0,2,3]);T.instanceCount=z*z;const V={...e,...o.uniforms,atlas:l,leafMap:r,belt:{value:new po(R,z,x,S)}},U=new S0({uniforms:V,defines:E?{GROVE:1,STRAND:1}:C?{SHRUB:1,GROVE:1}:{[A]:1},side:q?Wt:fn,vertexShader:gl,fragmentShader:yl}),L=new B0(T,U);L.frustumCulled=!1,L.renderOrder=50,t.add(L);const _=["FOREST","BANK","GRASS"].includes(A)?xl(T,R,z,R<5?0:x,S,s):null,B=q?vl(e,T,z,R,S,C,a,E):null;return i.push({stand:L,ceiling:k,type:A,submit:_,list:B}),{stand:L,list:B}}n("GRASS",.336,236,0,39,66),n("STONE",.142,164,0,11.44,24);const{stand:c}=n("BANK",1.741,152,19,128,138),{stand:h,list:u}=n("SHRUB",2.11,26,0,26,930),{stand:v,list:p}=n("GROVE",4.5,20,0,43,1350),g=({material:A})=>new S0({uniforms:A.uniforms,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:A.side,defines:{...A.defines,CAST:1}}),y=g(v),w=n("STRAND",5.61,20,0,49,75);w.caster=g(w.stand);const b=rl(e,v,y,p.caster,w),{stand:M}=n("FOREST",4.5,238,44,523,1400);return n("FOREST",8.1,265,408,1052,2020),n("FOREST",12.5,251,855,1555,2980),{draw(A,R){i.some(({stand:z})=>z.visible)&&o.refresh(A),v.visible&&p.select(R),h.visible&&u.select(R),w.stand.visible&&w.list.select(R),b(A)},trees:i.filter(A=>A.type==="FOREST"||A.type==="BANK").map(A=>A.stand),update(A){f(A),d(A),m(A);for(const{stand:R,ceiling:z,submit:x}of i)R.visible=A.altitude<z,R.visible&&x&&(x(e.cartesian.value.x,e.cartesian.value.y),R.visible=R.geometry.instanceCount>0);c.visible&&=A.clearance<119,h.visible&&=A.clearance<52,w.stand.visible&&=A.clearance<67,v.visible&&=A.clearance<89,M.material.uniforms.belt.value.z=v.visible?41:0}}}const tt=18;function Fs(t,e){const a=[];for(let o=-3;o<=12;o++){const s=4*2**o;let f=1;o>=3&&o<=5&&(f=2),e&&o===2&&(f=2),e&&o>=3&&o<=5&&(f=4),o===6&&(f=e?4:2),o===7&&e&&(f=2),t&&(f=Math.max(1,f/2));const d=s/f;a.push({step:d,extent:72*s,side:72*f/tt})}return a}function Rn(t,e=!1){const a=Fs(e,!1),o=Fs(e,!0),s=new Y1,f=[],d=[];for(let u=0;u<=tt;u++)for(let v=0;v<=tt;v++){const p=u*(tt+1)+v;f.push(v,u,0),v<tt&&u<tt&&d.push(p,p+1,p+tt+1,p+tt+1,p+1,p+tt+2)}s.setAttribute("position",new E0(f,3)),s.setIndex(d);const m=o.reduce((u,v)=>u+4*v.side*v.side,0),l=new Po(new Float32Array(m*4),4);l.setUsage(Ve);const r=new Po(new Float32Array(m),1);r.setUsage(Ve),s.setAttribute("region",l),s.setAttribute("band",r),s.instanceCount=0;const i=new L0,n=new X1,c=Array.from({length:4},()=>new O0);function h(u){u.updateMatrixWorld();const v=u.fov<34?o:a;i.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),n.setFromProjectionMatrix(i);const p=t.altitude.value,g=t.terrainBase.value,y=t.cartesian.value,w=t.planetUp.value,b=Math.cos(y.x/Ue);for(let x=0;x<4;x++){const S=n.planes[x],k=S.normal,T=k.dot(w);c[x].set(k.dot(t.mapEast.value),k.dot(t.mapNorth.value)*b,S.distanceToPoint(g)-p*T+Math.max(0,T*4320))}const M=t.craftHeight.value,A=M>47400?10:M>6200?7:M>1020?5:M>150?3:0,R=Math.sqrt(2*Math.max(p,0)*51e4)+93e3;let z=0;for(let x=A;x<v.length;x++){const{step:S,extent:k,side:T}=v[x],C=tt*S,E=x===A?0:T/2,q=v[x+1]?.step??S,V=C*.72+q*1.56+k*.014+2.4*k*k/Ue;for(let U=-T;U<T;U++)for(let L=-T;L<T;L++){if(L>=-E&&L<E&&U>=-E&&U<E)continue;const _=(L+.5)*C,B=(U+.5)*C;let D=0;for(;D<4;D++){const F=c[D];if(F.x*_+F.y*B+F.z<-V)break}D<4||(l.setXYZW(z,L*C,U*C,S,q),r.setX(z++,k))}if(k>=R)break}s.instanceCount=z;for(const x of[l,r])x.clearUpdateRanges(),z&&x.addUpdateRange(0,z*x.itemSize),x.needsUpdate=!0}return{geometry:s,prepare:h}}function Ml(t,e,a){const o=new dn,s=new O0,f=new fe(1,1,{generateMipmaps:!0,minFilter:K1}),d=new ge,m=new le,l=new ts,r=new S0({vertexShader:e.material.vertexShader,fragmentShader:e.material.fragmentShader,defines:{REFLECTION:1},uniforms:t}),i=Rn(t,!0),n=new B0(i.geometry,r);n.frustumCulled=!1,l.add(n);const c=a.map(k=>{const T=new B0(k.geometry,k.material);return T.frustumCulled=!1,T.renderOrder=k.renderOrder,l.add(T),T}),h=new L0,u=new L0,v=new le,p=new O0,g=new po,y=new L0,w=new L0,b=new O0,M=new O0,A=new O0,R=new k0;let z=null,x=-1/0,S;return function(T,C,E){const{planetUp:q,terrainBase:V,altitude:U,waterView:L,mirrorVP:_,mirrorGain:B}=t,D=q.value,F=U.value+s.subVectors(C.position,V.value).dot(D);if(B.value=1-n0.smoothstep(F,900,2650),!B.value||F<0)return;T.getDrawingBufferSize(m);const P=Math.min(.41,Math.sqrt(357e3/(m.x*m.y))),I=Math.ceil(m.x*P),W=Math.ceil(m.y*P),O=t.terrainTime.value,G=E?.visible?E:null;if(G&&(b.copy(D).multiplyScalar(Ue+U.value).sub(V.value),A.subVectors(b,M),z===G&&F>90&&O>x&&O-x<.053&&I===f.width&&W===f.height&&A.length()<Math.min(19,.018*F)&&Math.abs(R.dot(C.quaternion))>.99975&&Math.abs(C.projectionMatrix.elements[5]-u.elements[5])<.06&&C.position.distanceToSquared(s.setFromMatrixPosition(h))<6.25&&p.equals(t.solar.value)&&g.equals(t.climate.value))){_.value.multiplyMatrices(y,w.makeTranslation(A.x,A.y,A.z));return}if(G===z&&O>=x&&O-x<1/30&&I===f.width&&W===f.height&&S===F&&h.equals(C.matrixWorld)&&u.equals(C.projectionMatrix)&&v.equals(t.cartesian.value)&&p.equals(t.solar.value)&&g.equals(t.climate.value)){_.value.copy(y);return}z=G,M.copy(b),R.copy(C.quaternion),x=O,S=F,h.copy(C.matrixWorld),u.copy(C.projectionMatrix),p.copy(t.solar.value),v.copy(t.cartesian.value),g.copy(t.climate.value),f.setSize(I,W),o.position.copy(C.position).addScaledVector(D,-2*F),o.up.set(0,1,0).applyQuaternion(C.quaternion).reflect(D),o.lookAt(C.getWorldDirection(s).reflect(D).add(o.position)),o.aspect=C.aspect,o.fov=2*Math.atan(Math.tan(C.fov*Math.PI/360)*1.14)*180/Math.PI,o.near=.5,o.far=C.far,o.updateProjectionMatrix(),o.updateMatrixWorld(),i.prepare(o),y.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),_.value.copy(y),T.getClearColor(d);const K=T.getClearAlpha();T.setRenderTarget(f),T.setClearColor(0,0),T.clear();for(let $=0;$<c.length;$++)c[$].visible=F<444&&a[$].visible;E?.visible&&l.add(E),T.render(l,o),E?.visible&&l.remove(E),T.setRenderTarget(null),T.setClearColor(d,K),L.value=f.texture}}const kl=`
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
`,Sl=`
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
`,Cn=Tt+mo+kl+`
varying vec3 point;
varying vec2 patchXY;
varying vec4 slopeJacobian;
varying float sunVis;
`,zl=`
#include <common>
#include <logdepthbuf_pars_vertex>
`+Cn+`
attribute vec4 region;
attribute float band;
${Mn}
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
}`,Al=`
#include <common>
#include <logdepthbuf_pars_fragment>
`+Cn+`
uniform sampler2D cliff,grain,moss,river,pebbles,ortho,leafNormals;
uniform vec3 planeDir;
uniform float craftHeight;
float heightTex(vec2 uv,float l){return reliefAt(uv,l)*1.28;}
${fr}
${Sl}
${u1}
${aa}
${il}
${kn}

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
  // The reclaimed land and the adjacent hillside need the same
  // optical depth as the buildings rooted there. Outside the bay,
  // smoothly hand off to the full spherical atmosphere.
  float localPath=harborActive*(1.-smoothstep(8900.,14900.,dist))*(1.-smoothstep(6800.,14000.,altitude));
  vec3 litColor=vec3(0.);
  if(localPath<1.)litColor=aerial(c,cameraPosition-terrainBase,d,dist);
  if(localPath>0.)litColor=mix(litColor,acrossBay(c,point-terrainBase,-d,dist,solar),localPath);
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
}`;function Tl(t,e,a,o){const[s,f,d,m,l,r,i,n,c,h,u]=o;for(const T of o)T.wrapS=T.wrapT=Uo,T.anisotropy=T===m||T===l?4:2;r.wrapS=r.wrapT=xs,r.flipY=!1,r.needsUpdate=!0,c.flipY=!1,c.needsUpdate=!0,u.flipY=!1,u.needsUpdate=!0;const v=new Uint16Array(a.length),p=new Uint16Array(4608);for(let T=0;T<p.length;T++)p[T]=Cr.toHalfFloat(T-512);for(let T=0;T<a.length;T++)v[T]=p[a[T]+512];function g(T,C,E,q=1){const V=q===1?new $1(T,C,E):new Dr(T,C,E,q);return V.format=G1,V.type=Vo,V.wrapS=V.wrapT=xs,V.generateMipmaps=!0,V.magFilter=Ja,V.minFilter=K1,V.needsUpdate=!0,V}const y=g(v.subarray(0,wt*Mt),wt,Mt),w=g(v.subarray(wt*Mt),xe.width,xe.height,2),b={...e,vegetation:{value:r},ortho:{value:c},leafNormals:{value:h},seaSlope:{value:u},cliff:{value:s},barkMap:{value:i},barkNormal:{value:n},grain:{value:f},moss:{value:d},heights:{value:y},contours:{value:w},river:{value:m},pebbles:{value:l},craftHeight:{value:0},groveVP:{value:new L0},mapGain:{value:0},shadeMap:{value:null},waterView:{value:null},mirrorVP:{value:new L0},mirrorGain:{value:0}},M=new S0({uniforms:b,vertexShader:zl,fragmentShader:Al}),A=Rn(b),R=new B0(A.geometry,M);R.frustumCulled=!1,R.renderOrder=48,t.add(R);const z=wl(t,b,a);function x(T){z.update(T),b.craftHeight.value=T.clearance}const S=Ml(b,R,z.trees);function k(T,C,E){A.prepare(C),z.draw(T,C),S(T,C,E)}return{update:x,uniforms:b,mesh:R,reflect:k}}const Rl=""+new URL("rings-r9Yon9Wt.bin",import.meta.url).href,Cl=""+new URL("ranges-DQtuyYQu.gz",import.meta.url).href,Dl=""+new URL("irradiance-tKdsZq3A.gz",import.meta.url).href;function Dn(t,e,a){const o=new Set,s=[],f=t.children.map(d=>[d]);f.push(e.children.filter(d=>d!==a),[a]);for(const d of f){const m=[];for(const l of d)l.traverse(r=>{!r.isMesh||!r.castShadow||o.has(r.geometry)||(o.add(r.geometry),m.push(r))});m.length&&s.push(m)}return s}function El(t,e,a,o){const s=new Uint8Array(o),f=Dn(t,e,a).flat().map(l=>l.geometry);if(f.reduce((l,r)=>l+r.attributes.position.count,0)!==s.length){console.warn("Geometry changed. Run npm run bake to update the baked visibility.");return}let m=0;for(const l of f){const r=new Uint8Array(l.attributes.position.count);for(let i=0;i<r.length;i++)r[i]=255-s[m++];l.setAttribute("cover",new fo(r,1,!0))}}function Pl(t,e,a,o){const s=Dn(t,e,a).at(-1);if(s.reduce((m,l)=>m+l.geometry.attributes.position.count*4,0)!==o.byteLength)throw Error("Cockpit geometry changed. Run npm run bake.");let d=0;for(const{geometry:m}of s){const l=m.attributes.position.count*4;m.setAttribute("aperture",new fo(new Uint8Array(o,d,l),4,!0)),d+=l}}function ql(t){const e=new Set,a=[];for(const o of t.children){const s=[];o.traverse(f=>{!f.isMesh||!f.castShadow||e.has(f.geometry)||(e.add(f.geometry),s.push(f))}),s.length&&a.push({root:o,meshes:s})}return a}function jl(t,e){const a=new Uint8Array(e);let o=0;const s=ql(t).flatMap(d=>d.meshes);if(s.reduce((d,m)=>d+m.geometry.attributes.position.count*3,0)!==a.length)throw Error("Rebuild the yard light field with npm run bake");for(const{geometry:d}of s){const m=o+d.attributes.position.count*3;d.setAttribute("electric",new fo(a.subarray(o,m),3,!0)),o=m}}const Ll=""+new URL("daylight-BkCtX89q.gz",import.meta.url).href,Fl=""+new URL("visibility-BNDoXAyA.bin",import.meta.url).href,Ul=""+new URL("visibility-VkALRdkW.gz",import.meta.url).href,Vl=new Set(["battle","reset","takeover","camera","hud","help","pause","resume","close","escape","fullscreen","sound","finish","regroup"]),U0=t=>document.querySelector(t);function _l(t,e,a,o,s,f){const d=!!document.body.dataset.demo,m=U0(".brand div").firstChild,l=U0("#speed"),r=U0(".assist"),i=U0("#boost"),n=U0(".ruler i"),c=U0("#reticle"),h=U0("#panel"),u=U0("#hud"),v=U0("#regroup"),p=U0("#mode"),g=U0('[data-hold="ShiftLeft"]'),y=U0('[data-hold="Space"]'),w=j(),b=U0("#phase"),M=U0("#height"),A=U0("#trip"),R=U0(".assist b"),z=U0("#lever");let x=-1,S=-1,k=-1,T=-1,C=-1,E=0;function q(P){C=b1.indexOf(P),x=_o.indexOf(P),S=w1.indexOf(P),k=y1.indexOf(P),T=g1.indexOf(P),tn(t,P),s(),e.reset(),L()}let V="",U=!1;function L(P=""){if(!P&&t.battle&&f.readout?.complete)return _("reset");o.reset(),V=P,h.hidden=!P,h.classList.toggle("pause",P==="pause"||P==="finish"),h.classList.toggle("finished",P==="finish"),U0("#headline").textContent=P==="finish"?f.readout.stage!=null?"Harbor secured":"Chase complete":P==="pause"?"Flight paused":"Flight controls",P==="finish"&&(U0("#result").textContent=f.readout.stage!=null?"Planetary Defense  ·  "+Math.floor(f.readout.time/60)+"m "+Math.floor(f.readout.time%60)+"s  ·  "+f.readout.eliminations+(f.readout.eliminations===1?" kill  ·  ":" kills  ·  ")+f.readout.lost+(f.readout.lost===1?" loss":" losses"):f.readout.eliminations+" personal kills  ·  "+f.readout.enemies+" escaped"),U0(".resume").firstChild.textContent=P==="finish"?"Fly again ":"Resume flight "}function _(P){if(d&&!Vl.has(P))return;if(P==="regroup"&&t.battle&&!V){f.readout.join(t),o.reset(),s(),e.reset();return}if(P==="finish")return L("finish");if(V==="finish"&&["help","pause","resume","escape","close"].includes(P)&&(P="reset"),P==="battle"||P==="reset"&&t.battle){C=T=k=S=x=-1,f.start(),s(),e.reset(),L();return}if(P==="dock"&&(P="reset"),P==="survey"){e.survey();return}if(P==="dim"||P==="bright"){t.ev=Math.min(5,Math.max(-4,t.ev+(P==="bright"?.333:-.333)));return}if(P==="light"){E=(E+1)%3;return}if(P==="formation"){q(b1[(C+1)%b1.length]),e.crewView(C);return}if(P==="weather")return q(g1[(T+1)%g1.length]);if(P==="worksite")return q(y1[(k+1)%y1.length]);if(P==="trees")return q(w1[(S+1)%w1.length]);if(P==="previousView"||P==="nextView"){const W=P==="previousView"?-1:1,O=x<0?W>0?-1:0:x;return q(_o[(O+W+_o.length)%_o.length])}if(ms[P])return q(ms[P]);if(P==="takeover"&&!V){t.guided&&o.neutral(),t.guided=!1;return}if(P==="descent"&&t.guided){V&&L(),t.guided=!1,o.reset();return}const I={descent:0,fire:87,mountains:153,soundings:180}[P];if(I!==void 0){C=T=k=S=x=-1,t.reset(),t.guided=!0;for(let W=0;W<I*120;W++)t.step(1/120,_a);s(),e.reset(),L();return}if(P==="sound"){const W=a.toggle();U0('.tools [data-do="sound"]').setAttribute("aria-pressed",String(W)),D(U0("#sound-state"),W?"On":"Off")}P==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})),P==="hud"&&(U=!U,u.hidden=U,D(U0("#hud-state"),U?"Off":"On")),P==="reset"&&(C=T=k=S=x=-1,t.reset(),s(),e.reset(),L()),P==="help"&&L(V==="help"?"":"help"),(P==="pause"||P==="escape")&&L(V?"":"pause"),(P==="resume"||P==="close")&&L(),V||(P==="camera"&&e.toggle(),P==="wrist"&&e.insertView(),P==="consoles"&&e.consoleView(),P==="wing"&&e.inspect(),P==="crew"&&(e.crewView(),s()),P==="assist"&&!t.battle&&(t.guided=!1,t.assist=!t.assist))}for(const P of document.querySelectorAll("[data-do]"))P.addEventListener("click",()=>{_(P.dataset.do),P.blur()});h.addEventListener("click",P=>{P.target===h&&L()}),document.fullscreenEnabled||(U0('[data-do="fullscreen"]').hidden=!0);const B={value:-1,mode:!1};function D(P,I){P&&P.textContent!==I&&(P.textContent=I)}function F(P,I){if(U)return;const W=Math.round(t.velocity.length());W!==B.value&&(l.textContent=String(W).padStart(3,"0"),B.value=W);const O=t.battle?t.lever:W/(dr+4998*t.travel),G=Math.max(0,Math.min(100,Math.round(100*O)))+"%";n.style.width!==G&&(n.style.width=G);const K=t.altitude,$=t.clearance,N=t.guided;v.hidden=!t.battle||f.readout.offset<960;const Z=t.battle&&f.readout.stage!=null;D(m,Z?"Planetary Defense":"MERIDIAN"),D(v.lastChild,Z?" Align to objective":" Rejoin squadron"),D(p,t.battle?t.jet?"JET":"SPACE":""),D(g,t.jet?"Airbrake":"Drift"),D(y,t.jet?"Burn":"Boost");const s0=t.battle?f.readout.phase:t.range<13e3?"ORBITAL SHIPYARD":K>58500?"ORBITAL TRANSFER":t.heat>.22?"ATMOSPHERIC ENTRY":K>6900?"UPPER ATMOSPHERE":K>900?"ALPINE RANGE":"LOW ALTITUDE",o0=Math.max(0,Math.ceil(180-t.routeTime)),x0=Math.floor(o0/60)+"∶"+String(o0%60).padStart(2,"0");D(R,t.assist?"ON":"OFF"),r?.classList.toggle("free",!t.assist),D(z,t.battle?"THR  "+Math.round(t.lever*100)+"%":"");const H=C>=0?"FORMATION  "+(C+1)+" / "+b1.length:T>=0?"WEATHER  "+(T+1)+" / "+g1.length:k>=0?"LABORATORY  "+(k+1)+" / "+y1.length:S>=0?"WOODLAND  "+(S+1)+" / "+w1.length:"SURVEY  "+String(x+1).padStart(2,"0")+" / "+_o.length;D(b,e.panel?.toUpperCase()||(t.lens?H:s0)),D(A,N?"Manual":"Descent"),document.body.classList.toggle("guided",N),M.hidden=!t.departed;const Y=$>5e3?(K/1e3).toFixed(1)+" KM ASL":Math.max(0,Math.round($))+" M AGL";D(M,t.lens&&e.nose?Math.round(P.fov)+"°   "+(t.ev>=0?"+":"")+t.ev.toFixed(1)+" EV":N&&o0?x0+"  /  "+Y:Y),D(i,t.airbrake?"BRAKE":t.drifting?"DRIFT":t.boost>.1?t.jet?"BURN":"BOOST":t.heat>.25?"HOT":"BOOST");const Q=I>.72;Q!==B.mode&&(document.body.classList.toggle("cabin",Q),B.mode=Q),i.style.opacity=String(t.airbrake||t.drifting||t.heat>.25?1:Math.min(t.boost*1.6,1));const{pointer:X,orbit:e0}=o.look;let h0=0,_0=0,z0=!(Z&&f.readout.respawn)&&!V&&!e0&&!e.wing&&!e.nose&&!e.panel;if(X&&!N)h0=X.x,_0=X.y;else if(t.departed||I>.01){w.set(0,0,-1).applyQuaternion(t.orientation).transformDirection(P.matrixWorldInverse),z0&&=w.z<-.1&&!Q,w.applyMatrix4(P.projectionMatrix);const y0=Math.max(I,e.aligned)**3;h0=w.x*y0,_0=w.y*y0}c.style.visibility=z0?"visible":"hidden",z0&&(B.x!==h0||B.y!==_0)&&(c.style.transform=`translate3d(${h0*50}vw, ${-_0*50}dvh, 0) translate(-50%, -50%)`,B.x=h0,B.y=_0)}return{run:_,update:F,get reading(){return E===0?0:E===1?1:.24},get paused(){return!!V}}}const N1=j(0,-19.977,4),En=new k0().setFromAxisAngle(j(.274,.288,.917).normalize(),-.246).multiply(new k0(-.236,-.012,.067,.969).normalize()),D1=j(0,-50,-15),B1=(t,e,a)=>j(t,e,a).sub(N1).applyQuaternion(En).add(N1).add(D1),M0=14605523,c0=10922409,i0=5396314,he=1513242,ot=12025381,je=Math.PI/2,pe=[-1,1];function Il(t,e,a,o,s){const d=N1.clone().add(D1).clone().lerp(B1(0,-20.66,4),.5),m=D1.length();t(...N1.toArray(),new k0().setFromUnitVectors(j(0,0,1),D1.clone().normalize()),()=>{for(const r of[0,m])s.tube(0,0,r,1.267,.57,i0,20),a.tube(0,0,r+.28,1.405,.13,c0,24);for(let r=0;r<4;r++)t(0,0,0,[0,0,r*je],()=>{a.tube(-.764,.764,m*.5,.089,m,c0,8),a.tube(-.512,.578,m*.5,.072,m,r%2?M0:ot,6);for(let i=0;i<20;i++){const n=(i%2?1:-1)*.747,c=i*m/20;a.beam([n,.764,c],[-n,.764,c+m/20],.099,c0),a.box(0,.761,c,1.63,.12,.19,i%3?i0:c0),i%5===2&&o.box(.02,.772,c+.73,1.37,.45,1.39,r%3?M0:i0)}});s.tube(0,0,m/2,.427,m,i0,12)}),o.barrel(d.x,d.y,Array.from({length:15},(r,i)=>{const n=Math.PI*.97*(i/14-.5);return[d.z+1.76*Math.sin(n),1.76*Math.cos(n)]}),M0,32,!0);const l=B1(0,0,0);t(...l.toArray(),En,()=>Nl(t,e,a,o,s))}function Nl(t,e,a,o,s){const f=d0(147038);function d(r,i){s.barrel(0,0,[[r-.51,i],[r-.421,i+.021],[r-.388,i+.021],[r-.305,i],[r-.092,i*.71],[r+.023,i*.63]],c0,48,!0);for(let n=0;n<12;n++)t(0,0,0,[0,0,J*n/12],()=>{a.beam([0,i,r-.32],[0,.67*i,r+.046],.053,i0,.097);for(const c of[-.064,.043])a.tube(.123,.98*i,r-.28+c,.033,.33,ot,6);a.box(0,.895*i,r-.184,.21,.193,.132,n%3?c0:he,[-.35,0,0]),a.tube(0,.614*i,r+.057,.053,.115,i0,7)});s.barrel(0,0,[[r,.641*i],[r+.09,.639*i],[r+.18,.56*i],[r+.297,.56*i],[r+.301,.511*i],[r+.18,.518*i]],i0,40),a.tube(0,0,r+.114,.511*i,.105,c0,40),a.tube(0,0,r+.153,.48*i,.051,i0,40),s.tube(0,0,r+.163,.454*i,.063,c0,40);for(const n of pe)a.box(n*.352*i,.06,r+.223,.1,.44,.087,ot)}function m(r,i,n,c,h){for(let u=0;u<c;u++)t(0,0,0,[0,0,J*u/c+je],()=>{for(let v=0;v<n;v++){if((v+u+h)%4===1)continue;const p=(v+.5-n*.5)*i/n,g=.31*i/n;for(const y of pe)a.box(0,r+.018,p+g*y,.104,.072,.091,i0);a.hose([[0,r+.036,p-g],[0,r+.107,p-g],[0,r+.139,p-g+.041],[0,r+.138,p+g-.056],[0,r+.117,p+g],[0,r+.042,p+g]],.026,(u+v)%5?ot:M0,5,8)}})}t(0,-25.89,4,[je,0,0],()=>{s.barrel(0,0,[[-5.96,1.05],[-5.49,1.48],[-5.13,1.89],[-4.89,2.12],[4.94,2.12],[5.18,2.03]],i0,48,!0),e.coat(()=>qa(e,2.151,-4.9,4.99,12238529,6),.5),m(2.158,9.8,6,8,1),d(5.471,2.15);for(let r=0;r<8;r++){const i=2.104*Math.cos(r*J/8),n=2.104*Math.sin(r*J/8);a.tube(i,n,5.071,.079,.267,c0,9)}for(let r=0;r<3;r++){const i=.81+r*.174;a.hose([[i,-1.21,-5.48],[i,-1.98,-4.66],[i,-2.089,-3.48],[i,-2.033,1.6],[i,-2.157,3.21],[i,-2.014,4.78],[.845,-1.23,5.43]],.076,r===1?ot:i0,6,20)}for(let r=0;r<8;r++){const i=r*1.241-4.42;a.box(.991,-1.97,i,.69,.36,.112,c0,[0,0,.046]),s.box(-1.71,-1.39,i,.613,.416,1.16,r%4?i0:M0,[0,0,.673])}for(const r of pe)t(r*2.14,0,-.614,[0,r*je,0],()=>{a.tube(0,0,.027,.449,.176,i0,28),a.tube(0,0,.119,.338,.107,c0,24),a.tube(0,0,.166,.292,.049,he,24);for(let i=0;i<8;i++)a.tube(.382*Math.cos(i*J/8),.382*Math.sin(i*J/8),.128,.03,.051,M0,8)})}),t(0,-28.339,8.362,[0,0,.025],()=>{s.barrel(0,0,[[-2.797,1.32],[-2.316,1.37],[-2.145,1.797],[-1.886,2.04],[1.613,2.04],[1.81,2.017]],i0,48,!0),e.coat(()=>qa(e,2.073,-1.729,1.713,12041926,2),.564);const i=[[-.016,0],[-.01,.012],[0,.014],[.01,.012],[.016,0]],n=(c,h,u)=>j(Math.cos(c)*(2.073+u),Math.sin(c)*(2.073+u),h);for(let c=0;c<16;c++){const h=J*c/16,u=(c+12)%16;if(!(u===3||u===11))for(const v of pe){const p=v*.839;for(const g of[-.625,-.448,.421,.627]){const y=i.map(([w,b])=>Array.from({length:7},(M,A)=>n(h+.027+A*.056,p+g+w,.0058+b)));a.surface(y,10398904,!1,!1)}for(const g of[.027,.187,.36]){const y=[-.67,-.625,0,.625,.67].map((w,b)=>i.map(([M,A])=>n(h+g+M/2.073,p+w,b===0||b===4?.003:.008+A)));a.surface(y,g===.187?11449791:8753564,!1,!1)}if(c%3!==2){const g=h+.25,y=n(g,p+v*.284,.012);a.box(...y.toArray(),.017,.154,.047,1514274,[0,0,g]);for(let w=0;w<5;w++){const b=n(g+.012*w-.024,p+v*.284,.022);a.box(...b.toArray(),.004,.013,w%2?.021:.013,11443068,[0,0,g])}}}}m(2.073,3.41,2,16,2);for(let c=0;c<16;c++)t(0,0,0,[0,0,J*c/16],()=>{for(let h of pe)s.box(0,2.073-.006,h*1.812,.801,.153,.215,c0),a.box(.205,2.073+.075,h*1.81,.142,.009,.061,he),a.box(-.21,2.073+.067,h*1.811,.059,.037,.09,i0);if(a.box(.392,2.073-.011,1.972,.044,.065,.452,i0),c===7){for(const h of pe)o.box(.006,2.073-.02,.984*h,.421,.164,.482,M0,[.07*h,-.061,.018]),a.box(-.192,2.073+.06,.976*h,.083,.036,.39,c0),a.tube(.077,2.073+.083,1.129*h,.042,.082,i0,8,[je,0,0]);for(const h of[.074,.122])a.hose([[h,2.073+.049,-.98],[h+.053,2.073+.164,-.72],[h+.028,2.073+.191,-.44],[h,2.073+.18,.35],[h+.009,2.073+.148,.726],[h,2.073+.081,.96]],.019,i0,5)}else c%4===3&&(a.box(0,2.073+.027,0,.248,.136,.526,c0),t(0,2.073+.188,0,[-je,0,0],()=>{a.tube(0,0,0,.277,.29,i0,20),a.tube(0,0,.158,.22,.068,he,20),a.tube(0,0,.219,.071,.128,i0,12),a.box(0,.019,.287,.104,.043,.072,ot,[.211,.013,.136]);for(let h=0;h<5;h++){const u=J*h/5+.158;a.tube(Math.sin(u)*.251,Math.cos(u)*.251,.163,.021,.064,M0,6)}for(let h=0;h<5;h++)a.tube(.154*Math.sin(h*J/5),.154*Math.cos(h*J/5),.205,.02,.078,c0,6)}))});s.barrel(0,0,[[1.88,2.058],[2.395,2.096],[2.403,2.039],[1.883,2.027]],(c,h)=>h>=42&&h<=47||h===8||h===9?null:c===1?M0:c0,64);for(let c=0;c<40;c++)c>=26&&c<=30||t(0,0,0,[0,0,c*J/40],()=>{a.tube(0,2.104,2.246,.019,.064,he,6,[je,0,0]),c%6===1&&a.box(.101,2.12,2.126,.071,.048,.202,i0)});for(let c of pe){const h=c>0?1.51:-1.17;o.box(1.032,-1.866,h,.369,.266,.623,M0,[.132,-.271,.517]),a.hose([[.841,-1.89,h+.163],[.892,-2.156,h+.312],[1.179,-2.064,h+.273],[1.335,-1.749,h-.009],[1.414,-1.624,h-.214]],.037,c0)}s.barrel(0,0,[[1.781,2.052],[1.91,1.916],[2.195,1.36],[2.349,.854],[2.39,.667]],(c,h)=>h%4===0?i0:c0,36,!0);for(let c=0;c<16;c++){const h=c*J/16;t(0,0,0,[0,0,h],()=>{a.beam([0,.786,2.407],[0,1.964,1.887],.05,i0,.074),!(c===0||c===4||c===9||c===12)&&(s.box(0,1.942,2.125,.621,.094,.467,i0),a.box(.376,1.928,2.1,.062,.124,.477,i0),a.box(.273,1.994,2.254,.127,.085,.056,ot))})}for(const c of pe)o.box(-1.48,c*.857,2.128,.421,.587,.514,M0,[.041,.167,c*.458]),a.box(.458,c*.442,2.453,.107,.229,.127,c0);a.tube(0,0,2.419,.688,.16,he,36),o.tube(0,0,2.553,.527,.22,M0,28),a.tube(0,0,2.677,.482,.091,i0,26),a.tube(0,0,2.747,.314,.072,c0,22),a.box(0,0,2.812,.314,.108,.087,he);for(let c=0;c<3;c++)a.hose([[-.376,.165,2.599],[-.97,.239+c*.081,2.442],[-1.068,.041,2.391],[-1.526,-.482,2.114]],.042,c===2?he:c0);o.box(1.08,-.94,2.377,.617,.42,.614,M0,[.093,-.16,-.413]),a.tube(1.08,-.94,2.839,.178,.471,he,15),a.tube(1.08,-.94,3.109,.266,.085,c0,21)}),s.box(0,-34.81,3.122,3.13,7.35,.422,i0);for(let r of pe){s.box(r*1.642,-34.867,3.131,.184,7.335,.743,c0),a.tube(r*1.698,-34.972,3.379,.072,7.173,ot,8,[je,0,0]),a.beam([r*1.71,-37.82,3.08],[r*.93,-31.17,2.164],.112,c0);for(let i=0;i<5;i++){const n=-32.163-i*1.319,c=f(.57,1.16),h=r*.78;if(!(i===1&&r===-1)){o.box(h,n,3.222+.5*c,1.432,1.21,c,a0(M0,f(.48,1.01))),a.box(h,n,3.23+c,1.216,.982,.094,i0),a.tube(h-.194,n,3.302+c,.341,.157,c0,15),a.tube(h-.194,n,3.395+c,.251,.082,he,14);for(let u=0;u<4;u++)a.box(h+.309+u*.078,n,3.337+c,.041,.783,.16,c0);a.hose([[h-.334,n+.331,c+3.27],[h-.384,n+.687,c+3.174],[h-.187,n+.702,3.574],[h+.361,n+.623,3.357]],.047,i%2?M0:i0)}}}t(.517,-20.416,5.759,[.226,.05,.012],()=>{for(const r of pe){a.beam([1.26*r,1.291,-.672],[1.23*r,-.857,.54],.12,c0),a.beam([1.23*r,-.857,.54],[.42*r,.671,2.38],.094,c0);for(let i=0;i<5;i++){const n=.204*i;a.hose([[1.23*r,.88,-.191],[1.541*r,-.771,.444],[1.32*r,-.926,.81+n],[.42*r,.514,1.33+n],[.11*r,.434,2.056]],.041,i===1?ot:i%3?M0:he)}}s.box(-.067,-.071,.971,1.216,1.47,1.614,i0),o.box(.422,-.314,1.314,.918,1.113,1.82,M0,[.08,.031,-.426]);for(let r=0;r<4;r++)a.tube(-.331+r*.211,-.923,1.3,.077,.497,r%3?M0:ot,11,[je,0,0]);a.tube(0,.342,2.626,.187,1.294,c0,12),o.box(-.37,.191,2.388,.85,.719,.843,c0,[.215,-.013,.023]),a.box(.29,.032,2.612,.377,.639,.277,he)});for(const r of pe){for(let i=0;i<2;i++){const n=1.84+.137*i;a.hose([[1.21*r,-30.972,4.96],[n*r,-30.379,5.411],[n*r,-29.881,5.61],[n*r,-28.967,5.64],[n*r,-25.64,5.514],[n*r,-24.935,5.41],[1.17*r,-24.31,5.337]],.047,i===1?i0:c0),a.hose([[1.31*r,-31.286,4.37],[1.606*r,-31.114,4.638],[1.847*r,-30.839,4.273],[2.12*r,-30.68,3.916],[2.21*r,-30.423,3.579],[2.107*r,-29.76,3.46]],.058,i===0?c0:M0)}for(let i=0;i<6;i++)a.box(1.892*r,-29.83+i*.82,5.546,.319,.087,.162,i0);t(r*1.387,-31.041,4.938,[.448,r*.691,.137],()=>{o.box(0,0,0,.479,.295,.659,M0),a.box(0,-.17,.099,.336,.128,.32,i0),a.tube(0,-.247,.099,.109,.113,c0,12,[je,0,0]);for(let i of pe)a.beam([.22*i,-.29,.38],[.18*i,.41,-.677],.051,c0)});for(let i=0;i<4;i++){const n=-32.3-i*1.69;a.hose([[1.62*r,n+.32,3.39],[1.88*r,n+.29,3.61],[1.87*r,n-.294,3.58],[1.63*r,n-.324,3.4]],.041,i%2?i0:M0),a.box(1.56*r,n-.157,3.107,.36,.537,.254,f()>.5?c0:M0)}}const l=[[-.51,-30.687,5.25],[-.829,-31.371,5.618],[-.784,-31.95,6.024],[-.294,-31.886,9.89],[-.668,-33.654,5.624],[-.382,-33.812,5.069],[-.23,-33.644,4.211]];for(let r=0;r<l.length-1;r++){const i=j(...l[r]),n=j(...l[r+1]).sub(i),c=n.length(),h=new k0().setFromUnitVectors(j(0,0,1),n.normalize());t(...l[r],h,()=>{const u=r%2?[0,je,0]:[je,0,0];a.tube(0,0,0,.322,.687,i0,20,u);for(const v of pe){const p=r%2?[.351*v,0,0]:[0,.351*v,0];o.tube(...p,.272,.135,M0,16,u),a.tube(...p,.184,.153,c0,16,u)}if(t(0,0,0,u,()=>{for(let p of pe){a.tube(0,0,.411*p,.238,.036,i0,16),a.tube(0,0,.434*p,.162,.029,he,14),a.tube(0,0,.455*p,.147,.035,r===3?i0:c0,14),a.box(-.023,0,.478*p,.154,.063,.034,i0),o.box(-.062,.119,.368*p,.331,.299,.241,10328453,[.295,.093,1.282]),a.hose([[-.281,.154,.157*p],[-.224,.259,.442*p],[.083,.267,.51*p],[.248,.077,.472*p],[.291,.145,.217*p]],.034,M0);for(let g=0;g<6;g++)a.tube(.201*Math.sin(g*J/6),.201*Math.cos(g*J/6),.438*p,.022,.033,M0,6)}const v=Array.from({length:6},(p,g)=>Array.from({length:16},(y,w)=>{const b=w*J/16,M=f(.306,.389)-.053*Math.max(0,Math.abs(2.5-g)-1);return j(M*Math.cos(b),M*Math.sin(b),g*.128-.32+f(-.035,.035))}));o.surface(v,(p,g)=>g===11||g===12?null:11774104,!1),a.box(.192,-.261,.12,.219,.163,.246,c0,[.165,.21,-.643]),a.hose([[.03,.093,-.415],[.16,.246,-.428],[.31,.324,-.257],[.292,.365,.171],[.102,.367,.304],[0,.21,.461]],.036,M0,5,9)}),a.hose([[-.34,.051,-.21],[-.44,.182,.062],[-.441,.108,.371],[-.176,0,.561]],.036,r%2?i0:M0),a.tube(0,0,c*.5,.154,c,i0,12),c>2){a.tube(.113,.131,c*.5,.021,c-.401,c0,6),a.hose([[.161,.109,.386],[.207,.08,.647],[.119,.134,1.031],[.104,.149,c-.591],[.137,.227,c-.231]],.031,i0);for(let v=0;v<4;v++)a.box(.184,.007,.619+v*.076,.017,.148,.038,v===0?i0:M0);a.box(.181,.044,c-1.076,.046,.107,.293,c0),o.barrel(0,0,[[.235,.149],[.36,.183],[.478,.171],[c-.48,.162],[c-.31,.189],[c-.204,.14]],9933963,24);for(const v of[.367,.426,c-.376,c-.445])a.tube(0,0,v,.192,.054,c0,16);a.box(.201,0,c-.568,.115,.167,.239,he)}else o.box(0,0,c*.5,.451,.388,c*.64,M0,[.051,.034,.178])})}}function Bl(t,e,a,o,s,f){const r=t.extensions.has("EXT_color_buffer_float")?Vo:Z1,i=new ss(256,{type:r,generateMipmaps:!0,minFilter:J1,depthBuffer:!1}),n=new os(.35,22e5,i);n.coordinateSystem=t.coordinateSystem,n.updateCoordinateSystem();const c=new fe(256,256,{type:r,depthTexture:new un(256,256,f?hn:pn)}),h=new fe(256/2,256/2,{type:r,depthBuffer:!1}),u="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",v={value:Math.log2(2200001)},p={value:new le(.35*22e5/(22e5-.35),.35/(22e5-.35))},g=wn(s,c.depthTexture,u,v,p),y=g.uniforms;y.screenHeight.value=h.height,y.slope.value.set(-1,-1),y.guard.value.set(2,2);const w=new S0({uniforms:{surface:{value:c.texture},cloud:{value:h.texture},depth:{value:c.depthTexture},cutoff:{value:f?p.value.x/90-p.value.y:Math.log2(91)/v.value}},vertexShader:u,fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),b=new f1,M=new B0(new es(2,2),g);M.frustumCulled=!1;const A=new fe(18,18,{type:r,depthBuffer:!1}),R=new S0({uniforms:{field:{value:i.texture}},vertexShader:u,depthWrite:!1,depthTest:!1,fragmentShader:`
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
    `}),z=new O0,x=new O0,S=new po;o.setProbe(i.texture,A.texture);let k=0,T=-1/0;function C(q){const V=s.terrainTime.value,U=x.distanceToSquared(s.solar.value)>1e-6||!S.equals(s.climate.value),L=z.distanceToSquared(q);if(!k||U||L>4e3*4e3){const P=s.altitude.value,I=s.engagement.value*n0.smoothstep(P,6e3,18e3)*(1-n0.smoothstep(P,41e3,49e3)),W=160+I*Math.min(1740,.06*P),O=I>0?.65:P<24e3?1.2:18;if(!U&&L<W*W&&V>=T&&V-T<O)return;z.copy(q),S.copy(s.climate.value),x.copy(s.solar.value),T=V,k=6}const _=6-k,B=n.children[_],D=t.getRenderTarget(),F=a.visible;n.position.copy(a.position),n.updateMatrixWorld(!0),a.visible=!1,t.setRenderTarget(c),t.clear(),t.render(e,B),a.visible=F,y.basis.value.setFromMatrix4(B.matrixWorld),y.from.value.subVectors(n.position,s.terrainBase.value),M.material=g,t.setRenderTarget(h),t.render(M,b),M.material=w,i.texture.generateMipmaps=_===5,t.setRenderTarget(i,_),t.render(M,b),_===5&&(t.setRenderTarget(A),M.material=R,t.render(M,b)),t.setRenderTarget(D),k--}function E(){for(let q=0;q<6;q++)C(a.position)}return{init:E,take:C}}function Ol(t,e,a,o,s,f){const d=a.localToWorld(B1(6.25,-28.7,9.61)),m=a.children.find(c=>c.material===f),{labEnvironment:l,reflected:r}=f.uniforms,i=new O0;let n;return function(h,u){const v=a.position.distanceTo(h);if(r.value=1-n0.smoothstep(v,305,450),v>=450||i.distanceToSquared(u)<1e-6)return;if(!n){const w=new ss(128,{type:t.extensions.has("EXT_color_buffer_float")?Vo:Z1,minFilter:J1,generateMipmaps:!0});n=new os(.17,22e5,w),n.position.copy(d),l.value=w.texture}const p=[m,o,s],g=p.map(w=>w.visible),y=t.autoClear;try{t.autoClear=!0;for(const w of p)w.visible=!1;n.update(t,e),i.copy(u)}finally{t.autoClear=y,p.forEach((w,b)=>w.visible=g[b])}}}function Hl(t,e,a){const o=new Qa(2.34,2.34,1);o.translate(0,0,.5);const s={time:{value:0},power:{value:0},noise:{value:e}},f=new S0({uniforms:s,transparent:!0,side:fn,depthWrite:!1,blending:Qe,vertexShader:`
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
    }`});for(const d of t.outlets){const m=new B0(o,f);m.position.set(0,0,1.111),m.frustumCulled=!1,d.add(m)}return(d,m)=>{const l=.071+m.throttle*.45+m.boost*.53+m.kick*.25;s.time.value=d,s.power.value=l,a.power.value.set(d,l,m.boost);for(let r=0;r<2;r++){const i=t.outlets[r],n=t.jets[r],c=r===0?-1:1,h=.966+.071*l+.022*m.kick;i.scale.set(h,h,1-.063*m.boost),i.rotation.set(.083*m.spin.x-.03*m.spin.z*c+.04*m.vector.y,.08*m.spin.y-.04*m.vector.x,0),n.scale.setScalar(3.89+2.2*l+.69*m.kick),n.material.opacity=.249+.37*l+.024*Math.sin(41*d)}}}function Wl(t,e,{home:a,helmet:o,panel:s},f,d,m){const r=new ss(192,{type:t.extensions.has("EXT_color_buffer_float")?Vo:Z1,minFilter:J1,generateMipmaps:!0}),i=new os(.046,5,r),n=new O0(0,1.473,-3.291),c=new S0({uniforms:{cabin:{value:r.texture},center:{value:n},solar:{value:Se},pits:{value:d},weight:{value:0}},vertexShader:`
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
      }`,side:Er,transparent:!0,depthWrite:!1,blending:Qe}),h=new B0(f.geometry,c);h.renderOrder=82,h.visible=!1,e.add(h),s.uniforms.seat.value=n,m.uniforms.cabinFrame.value=e.matrixWorld,m.uniforms.scuffs.value=d;let u=-1,v=0;const p=new ge;return function(y,w=!1){if(h.visible=y>.943,m.uniforms.surround.value=w?r.texture:null,!h.visible&&!w){u=-1;return}if(c.uniforms.weight.value=n0.smoothstep(y,.945,.998),u>=0&&++v%2)return;const b=t.getRenderTarget(),M=t.getClearAlpha();if(t.getClearColor(p),t.setClearColor(0,0),e.updateWorldMatrix(!0,!1),i.quaternion.copy(e.quaternion),i.position.copy(n).applyQuaternion(i.quaternion).add(e.position),i.updateMatrixWorld(!0),s.uniforms.inside.value=null,o.visible=!1,u<0){r.texture.generateMipmaps=!0;const A=t.autoClear;t.autoClear=!0,i.update(t,a),t.autoClear=A,u=0}else r.texture.generateMipmaps=u===5,t.setRenderTarget(r,u),t.clear(),t.render(a,i.children[u]),u=(u+1)%6;t.setRenderTarget(b),o.visible=!0,s.uniforms.inside.value=r.texture,t.setClearColor(p,M)}}function $l(){let t,e,a,o,s,f,d,m,l,r=!1,i=-1,n=!1,c=!1;function h(){const y=t=new AudioContext,w=(x,S=0)=>{const k=y.createGain();return k.gain.value=S,k.connect(x),k},b=(x,S,k,T)=>{const C=y.createBiquadFilter();return C.type=S,C.frequency.value=k,C.Q.value=T,C.connect(x),C},M=y.createDynamicsCompressor();M.threshold.value=-13,M.knee.value=9,M.ratio.value=7,M.attack.value=.003,M.release.value=.124,M.connect(y.destination),e=w(M),a=b(e,"lowpass",750,.59);const A=y.createBuffer(1,y.sampleRate*5,y.sampleRate),R=A.getChannelData(0);for(let x=0;x<R.length;x++)R[x]=Math.random()*2-1;const z=y.createBufferSource();z.buffer=A,z.loop=!0,s=w(b(a,"lowpass",112,3.1)),f=w(b(a,"bandpass",618,.75)),d=w(b(a,"highpass",950,1.8)),l=y.createStereoPanner(),l.connect(d),z.connect(s),z.connect(f),z.connect(l),z.start(),m=w(a),o=[29.37,29.92,43.7,58.4,87.6,116.9,175.3,350.1,354.2].map((x,S)=>{const k=y.createOscillator();k.type=S===2||S===4?"triangle":"sine",k.frequency.value=x;const T=y.createStereoPanner();return T.pan.value=S%2?-.39:.39,T.connect(m),k.connect(w(T,[.099,.096,.079,.068,.051,.031,.013,.006,.005][S])),k.start(),{oscillator:k,hz:x}})}function u(y,w,b,M,A,R=.011){const z=t.createOscillator(),x=t.createGain();z.type="triangle",z.frequency.setValueAtTime(w,y),z.frequency.exponentialRampToValueAtTime(b,y+A*.42),x.gain.setValueAtTime(1e-4,y),x.gain.exponentialRampToValueAtTime(M,y+R),x.gain.exponentialRampToValueAtTime(1e-4,y+A),z.connect(x).connect(a),z.start(y),z.stop(y+A),z.onended=()=>{z.disconnect(),x.disconnect()}}function v(){return t||h(),r=!r,r&&t.resume(),i=-1,r}function p(y,w,b){if(!t)return;const M=t.currentTime;if(!r||b){e.gain.setTargetAtTime(0,M,.04),i=-1;return}if(M-i<.021)return;const A=y.throttle,R=y.boost,z=Math.min(1.35,y.velocity.length()/ur),x=Math.min(1,Math.abs(y.vector.x)+Math.abs(y.vector.y)+y.spin.length()*.59);R>.17&&!n&&(u(M,91,29,.64,1.08),u(M,171,55,.27,.52),u(M+.054,174,48,.21,.74),u(M+.102,354,921,.04,.72),n=!0),R<.068&&n&&(u(M,264,61,.123,.64),n=!1),y.jolt>.24&&!c&&u(M,129,28,.37,.57),c=y.jolt>.13;const S=(k,T,C)=>k.setTargetAtTime(T,M,C);i<0&&S(e.gain,.71,.071),S(a.frequency,(1240+A*890+840*R)*(1-.66*w),.13),S(s.gain,.28+.58*A+.59*R+.66*y.kick+.52*y.jolt,.041),S(f.gain,.041+.114*A+.113*R+.31*y.kick,.084),S(d.gain,.008+.039*z+.166*x+.19*y.jolt+.31*y.heat+.17*y.air*z+.077*Math.max(0,y.vector.z),.047),S(l.pan,y.vector.x*.53,.053),S(m.gain,.39+.44*A+.46*z+.21*R,.089);for(const{oscillator:k,hz:T}of o){const C=T>150?1+.45*A+.68*R+.23*z:1+.14*A+.12*R+.132*z;S(k.frequency,T*C,T>150?.257:.129)}i=M}function g(y){if(!t||!r)return;const w=t.currentTime;y==="pulse"?(u(w,680,126,.125,.084,.0019),u(w,186,46,.41,.134,.003),u(w+.005,85,33,.32,.201,.006)):(u(w,y==="impact"?123:81,27,.47,.91),u(w+.014,319,68,.108,.43),u(w+.087,89,29,.23,.68))}return{toggle:v,update:p,event:g}}function Gl(t){const e=new D0,a=new t0(5.65),o=new t0;a.fair([[-8,.175,-.09,.24],[-5,.62,-.45,.67],[-1,1.381,-.77,1.23],[2,1.6,-.92,1.45],[4.2,1.02,-.61,.9]],13421247,.694,12,1),a.fair([[-5,.22,.41,.75],[-1.44,.67,1,2.01],[.9,.654,1.23,1.67]],2239024,.85,12,1);for(const s of[-1,1])a.plate([[s,-4],[s*2.3,-2.7],[s*8.3,3.88],[s*8.1,4.8],[s*5.51,4.63],[s,2.3]],-.45,.012,8750464,.072),a.plate([[s*3.44,-1.1],[s*4.26,-.19],[s*4.26,3.85],[s*3.44,3.41]],.013,.026,10370337),a.tube(s*7.74,-.224,3,.188,4.24,3290168,8),a.barrel(s*1.82,.142,[[-3.63,.366],[-1.32,.814],[1.6,.903],[2.1,.866],[4.57,.744]],(f,d)=>f===1?11644840:d%2?4276809:2698289,10,!0),a.beam([s*1.76,.21,1.82],[s*3.24,2.634,4.58],.137,6645353,1.36),o.tube(s*1.82,.14,4.602,.524,.154,a0(6867967,9),10),o.box(7.74*s,-.22,5.11,.192,.148,.13,a0(16071697,8)),a.tube(s*1.82,.142,3.88,.836,.42,4869976,10),a.tube(s*1.82,.142,4.38,.796,.28,1448222,10),a.tube(s*3.672,.073,1.77,.164,3.63,7632250,7);return a.mesh(e,t.hull,!1),o.mesh(e,t.lights,!1),e}function Kl(t,e){const a=d0(1131),o=[];for(let c=0;c<13;c++){const h=new D0,u=new t0(6),v=new t0;t.add(h);const p=c<5?260:920;h.position.set(a(-.68,.68)*p,a(-.2,.26)*p,-p*a(.51,2.2));for(let g=0;g<29;g++){const y=a(-.56,.56)*p,w=a(-.45,.45)*p,b=a(-.57,.7)*p;let M=(.075+.88*a()**4)*p*.0035;g===0&&(M*=3);const A=a0(a()<.3?10260345:5328460,a(.44,1.26)),R=[a(0,6),a(0,6),a(0,6)];u.box(y,w,b,M*1.71,M*.43,M,A,R),g%4===0&&u.box(y+M*.56,w,b,M*.37,M*2.03,M*.32,3355190,R),g%10===0&&v.box(y,w,b,M*.21,M*.31,M*1.46,a0(16766364,1.13),R)}u.mesh(h,e.rail,!1),v.mesh(h,e.lights,!1),o.push(h)}const s=new Te,f=[];for(let c=0;c<1820;c++)f.push(a(-125,125),a(-125,125),a(-125,125));s.setAttribute("position",new E0(f,3));const d=new S0({uniforms:{time:{value:0},intensity:{value:1}},vertexShader:`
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
    }`,depthWrite:!1,transparent:!0,blending:Qe}),m=new as(s,d);m.frustumCulled=!1,t.add(m);const l=new Te,r=new Float32Array(f.length*2);for(let c=0;c<f.length;c+=3){const h=f[c],u=f[c+1],v=f[c+2];r.set([h,u,v,h,u,v],c*2)}l.setAttribute("position",new E0(r,3));const i=new S0({uniforms:{time:d.uniforms.time,velocity:{value:j()}},transparent:!0,blending:Qe,depthWrite:!1,vertexShader:`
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
      }`}),n=new cn(l,i);return n.frustumCulled=!1,t.add(n),(c,h,u)=>{n.visible=!!u&&h>16,n.visible&&i.uniforms.velocity.value.copy(u);for(let v=0;v<o.length;v++){const p=c*(.006+74e-5*v);o[v].rotation.set(-p*.416,p*(v%2?1:-1),p*.28)}d.uniforms.time.value=c,d.uniforms.intensity.value=.62+Math.min(.63,h*.0039)}}function Ql(t,e,a){const o=Gl(e),s=Kl(t,e),f=[],d=[{points:[[-131,53,-376],[-51,92,-483],[388,184,-907],[949,-90,-1589],[1812,-375,-2807],[1779,395,-3815],[102,439,-4357],[-91,-164,-2148],[-99,-83,-959]],speed:73,count:4,offset:.029,scale:1.32},{points:[[433,-31,-724],[176,26,-528],[-53,99,-841],[-123,32,-1653],[559,-207,-2495],[1542,286,-1673],[945,69,-857]],speed:58,count:3,offset:.051,scale:1.27},{points:[[-120,68,480],[13,34,45],[58,29,-245],[143,13,-580],[146,-270,-1483],[522,-621,-1027],[444,-172,580]],speed:101,count:3,offset:.985,scale:.94},{points:[[663,316,-2368],[-242,611,-2491],[-822,928,-1211],[144,572,100],[573,263,-654]],speed:93,count:5,offset:.01,scale:1.33},{points:[[-92,-56,-314],[-38,24,-796],[240,321,-2835],[2658,1285,-3561],[1825,280,1259],[-435,-258,842]],speed:126,count:3,offset:.225,scale:1.03}];for(const{points:b,speed:M,count:A,offset:R,scale:z}of d){const x=new Ot(b.map(k=>j(...k)),!0);x.arcLengthDivisions=640;const S=x.getLength();for(let k=0;k<A;k++){const T=new Pr;T.scale.setScalar(z),T.isTraffic=!0,a.push(T);const C=Math.ceil(k/2),E=C*(k%2?-1:1);f.push({obj:T,curve:x,length:S,speed:M,offset:R-C*33/S,side:E})}}const m=f.length,l=o.children.map(({material:b,geometry:M})=>{const A=new qo(M,b,m);return A.instanceMatrix.setUsage(Ve),A.frustumCulled=!1,t.add(A),A}),r=new E0(new Float32Array(m*6),3);r.setUsage(Ve);const i=new Te;i.setAttribute("position",r);const n=new as(i,new S0({transparent:!0,depthWrite:!1,blending:Qe,vertexShader:`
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
    `}));n.frustumCulled=!1,t.add(n);const c=j(),h=j(),u=j(),v=j(),p=j(),g=j(0,1,0),y=j(),w=new L0;return(b,M,A)=>{let R=0;for(const z of f){const x=(1+z.offset+b*z.speed/z.length)%1;z.curve.getPointAt(x,h),z.curve.getTangentAt(x,u),z.curve.getTangentAt((x+.012)%1,p),v.crossVectors(u,g).normalize(),z.obj.position.copy(h).addScaledVector(v,z.side*29),z.obj.position.y+=z.side*8,w.lookAt(y,u,g),z.obj.quaternion.setFromRotationMatrix(w),z.obj.rotateZ(-.285-p.dot(v)*1.28+.078*z.side),z.obj.updateMatrix();for(const S of l)S.setMatrixAt(R,z.obj.matrix);for(let S=0;S<2;S++)c.set(S?1.82:-1.82,.14,4.828).applyMatrix4(z.obj.matrix),r.setXYZ(2*R+S,c.x,c.y,c.z);R++}for(const z of l)z.instanceMatrix.needsUpdate=!0;r.needsUpdate=!0,s(b,M,A)}}function Yl(t){const e=t.getContext(),a=e.getExtension("WEBGL_debug_renderer_info"),o=a?e.getParameter(a.UNMASKED_RENDERER_WEBGL):"",s=/swiftshader|llvmpipe|software/i.test(o),f=matchMedia("(pointer:coarse)").matches,d=s?72e4:f?154e4:372e4,m=Math.min(t.capabilities.maxTextureSize,s?1536:f?2048:4096),l=s?0:Math.min(t.capabilities.maxSamples,f?2:4);return{budget:d,shadowSize:m,samples:l}}function Xl(t,e,a,o){let s=1,f=0,d=0,m=0,l=0,r=1;function i(){const n=Math.max(1,innerWidth),c=Math.max(1,innerHeight),h=Math.min(devicePixelRatio,Math.sqrt(o.budget/(n*c)))*s;t.aspect=n/c,t.updateProjectionMatrix();const u=n*c*h*h>264e4?Math.min(2,o.samples):o.samples;e.resize(n*h,c*h,s<.7?0:u),a.setDensity(c*h),r=1.5}return window.addEventListener("resize",i),i(),n=>{if((r-=n)>0||n===0||document.hidden||(d+=n,f++,d<1.4))return;const c=f/d;f=0,d=0,m=c<48?m+1:0,l=c>58?l+1:0,m>=2&&s>.56?(s=Math.max(.56,s*(c<30?.72:.86)),i(),m=0):l>=6&&s<1&&(s=Math.min(1,s+.07),i(),l=0)}}const Zl=`
uniform vec3 singularity,polar;
vec3 diskEmission(float radius,vec2 az,float phase){
  // A filament is stretched by differential rotation. Sample a
  // continuous orbit so the texture has no seam at either ansa.
  float inv=inversesqrt(max(.97,radius));
  float shear=radius*.58-phase*inv*inv*inv;
  vec2 tangent=vec2(cos(shear),sin(shear));
  vec2 wind=mat2(tangent.x,tangent.y,-tangent.y,tangent.x)*az;
  vec2 st=vec2(.08,.32)*wind+vec2(radius*.19,phase*.11);
  vec4 n=texture2D(noise,st);
  vec4 n2=texture2D(noise,vec2(.41,.085)*wind+vec2(radius*.954,.027*n.g)+.029*n.xz);
  float stream=radius+.082*(n.g-.5)+.037*(n2.g-.5);
  float knots=texture2D(noise,vec2(stream*2.8,.072*wind.y)+wind*.142).x;
  float density=max(.02,.046+.63*n.x+.26*n2.g+.41*knots);
  float teeth=sin(stream*43.+n.r*6.2+wind.x*4.);
  float fine=sin(stream*109.+n.g*7.6+2.13*n2.r);
  // Integrate the two wavebands over a display pixel. The projected
  // edge-on disc is especially prone to shimmering during a roll.
  float footprint=length(vec2(dFdx(radius),dFdy(radius)));
  float broad=1.-smoothstep(.025,.092,footprint);
  float narrow=1.-smoothstep(.007,.034,footprint);
  float bands=.65+.19*teeth*broad+.167*fine*narrow;
  float radial=smoothstep(1.042,1.28,stream)*(1.-smoothstep(2.16,5.1,stream));
  float doppler=clamp(.53+.438*az.x*inv,0.,1.);
  float heat=radial*exp(-.93*max(0.,stream-1.2))*(.27+1.45*doppler*doppler);
  vec3 gas=mix(vec3(.94,.201,.041),vec3(1.,.78,.47),smoothstep(.05,.86,heat));
  gas=mix(gas,vec3(1.04,.972,.911),smoothstep(.47,.982,doppler)*.85);
  return gas*bands*density*density*heat*4.67;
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
  float phase=terrainTime*.0147;
  // Direct disk and the pair of lensed images. The near side crosses
  // in front of the event shadow while the inner rim is occulted.
  float front=-(uv.y-.047)*11.94;
  float d0=length(vec2(uv.x,front));
  vec3 primary=diskEmission(d0,vec2(uv.x,front)/max(.001,d0),phase)*smoothstep(-.43,.14,front);
  float upper=smoothstep(-.13,.13,uv.y);
  float curve=mix(.109,.382,upper)*(.55+.45*abs(a.y));
  float b=(r-.982)/curve;
  float back=1.03+max(.0,b)*(.82+.33*abs(a.x));
  vec3 arc=diskEmission(back,vec2(a.x,-abs(a.y)),phase)*(.32+.76*upper);
  arc*=smoothstep(-.028,.08,b)*(.35+.65*smoothstep(.0,.32,abs(a.y)));
  float dr=abs(r-1.);
  float photon=exp(-dr/(w+.004))*.011/(w+.004)*3.1;
  vec3 warm=vec3(1.,.686,.377);
  col*=smoothstep(1.-w,1.+w,r);
  col+=primary+arc+warm*(photon*.79+.067*exp(-dr*11.));
  col+=warm*exp(-abs(uv.y)*9.-abs(uv.x)*.65)*.152;
  col+=warm*.029*exp(-r*.48)*smoothstep(.84,1.63,r);
  return mix(sky,col,smoothstep(.889,.949,z)*smoothstep(8400.,23300.,altitude));
}`,Us=j(.442,.503,-1).normalize(),ga=.044,E1=j(-.048,.325,-1).normalize(),Pn=674e4,Jl=E1.clone().multiplyScalar(Pn/.111).sub(Ka),e2=j(0,1,0).projectOnPlane(E1).normalize().applyAxisAngle(E1,.27).multiplyScalar(Math.sqrt(1-.249**2)).addScaledVector(E1,.249),Vs=j(4520688,624381,-12393461),_s=85600,t2=`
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
`,Is=`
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
`;function o2(t,e,a,o,s){const f=new $1(new Uint8Array(s),4096,1,qr);f.generateMipmaps=!0,f.minFilter=K1,f.magFilter=Ja,f.needsUpdate=!0;const d={singularity:{value:new O0},polar:{value:new O0(0,1,0)},ringProfile:{value:f},giantCenter:{value:Jl},giantRadius:{value:Pn},ringPole:{value:e2}};o.wrapS=e.wrapS=a.wrapS=Uo;const m=new Te;m.setAttribute("position",new E0([-1,-1,0,3,-1,0,-1,3,0],3));const l=new S0({uniforms:{...t.params,giant:{value:o},lunar:{value:e},relief:{value:a},satellite:{value:Us},minorCenter:{value:Vs},minorRadius:{value:_s},lunarRadius:{value:ga},...d,sun:{value:Se},planet:{value:pr},limb:{value:hr}},depthWrite:!1,vertexShader:`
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
    ${Tt}
    uniform vec3 sun,planet;
    uniform float limb;
    varying vec3 ray;
    ${Is}
    ${t2}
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
    ${Zl}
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
    }`}),r=new B0(m,l);r.frustumCulled=!1,r.renderOrder=999;const i=d0(1358),n=[],c=[],h=[];for(let y=0;y<44e3;y++){const w=i(0,J),b=i(-1,1),M=Math.sqrt(1-b*b),A=M*Math.cos(w),R=M*Math.sin(w),z=new O0(A,b,R);if(z.dot(Us)>Math.sqrt(1-ga*ga))continue;const x=Math.pow(i(),12),S=(.008+i(.005,.053)+.46*x*x)*Math.min(1,3*(1-z.dot(Se)));n.push(A,b,R),c.push(S*i(.61,1),S*.89,S*i(.76,1.4)),h.push(i(.45,1.1)+x*1.32)}const u=new Te;u.setAttribute("position",new E0(n,3)),u.setAttribute("color",new E0(c,3)),u.setAttribute("size",new E0(h,1));const v=new S0({vertexColors:!0,transparent:!0,blending:Qe,depthWrite:!1,uniforms:{...t.params,scale:{value:1},...d,minorCenter:{value:Vs},minorRadius:{value:_s}},vertexShader:`
    ${Is}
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
    void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(tint*exp(-dot(q,q)*13.),1.);}`}),p=new as(u,v);p.frustumCulled=!1,r.add(p);let g=1;return p.onBeforeRender=(y,w,b)=>{v.uniforms.scale.value=b.fov<0?.25:g},r.gravity=y=>{const w=d.singularity.value;y?(w.set(.414,-.065,-1).normalize().applyQuaternion(y),d.polar.value.set(0,1,0).applyQuaternion(y)):w.setScalar(0)},r.setDensity=y=>{g=Math.min(1.9,y/960)},r}const a2=`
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
}`,s2=`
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
}`;function n2(t,e,a,o,s,f,d){const m=Array.from({length:2},()=>new fe(1,1,{type:d,depthBuffer:!1})),l=f.uniforms,r=t(a2,{depth:s.depthTexture,img:s.texture,clipAB:l.clipAB.value,logRange:l.logRange.value,px:l.px.value,focus:1,scale:0}),i=t(s2,{field:m[0].texture,aspect:new le,feather:0});return l.apertureImage={value:null},l.defocus={value:0},function(c,h){const u=h>.001&&c>.12;if(l.defocus.value=u?1:0,!u)return;const v=s.height,p=s.width/v,g=.012/l.slope.value.y,y=.026,w=h*.009*g/(.024*Math.max(.08,c-g)*y),b=Math.min(656,Math.max(1,v>>1)),M=Math.max(1,Math.round(b*p));for(const A of m)A.setSize(M,b);r.uniforms.img.value=l.img.value,r.uniforms.focus.value=c,r.uniforms.scale.value=w,i.uniforms.aspect.value.set(y/p,y),i.uniforms.feather.value=1/(b*y),a.material=r,e.setRenderTarget(m[0]),e.render(a,o),a.material=i,e.setRenderTarget(m[1]),e.render(a,o),l.apertureImage.value=m[1].texture}}function r2(){const t=document.createElement("canvas"),e=1536,a=1024;t.width=e,t.height=a;const o=t.getContext("2d"),s=d0(4851);o.fillStyle="black",o.fillRect(0,0,e,a);for(let d=0;d<6700;d++){const m=s(0,e),l=s(0,a);o.strokeStyle="rgba(255,255,255,"+s(.04,.39)+")",o.lineWidth=s(.2,1.12),o.beginPath();const r=s(1,4);o.ellipse(m,l,r*.37,r,s(0,6),0,s(.5,5)),o.stroke()}for(let d=0;d<1520;d++){const m=s(0,e),l=s(0,a),r=s(0,6),i=s(4,41);o.strokeStyle="rgba(255,255,255,"+s(.016,.125)+")",o.lineWidth=s(.17,.94),o.beginPath(),o.moveTo(m,l),o.lineTo(m+i*Math.sin(r),l+i*Math.cos(r)),o.stroke()}const f=new Q1(t);return f.wrapS=f.wrapT=Uo,f}const Ns=`
varying vec2 st;
void main(){st=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,i2=`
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
}`,l2=`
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
}`,c2=`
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
}`;function f2(t,e,a,o){const f=t.extensions.has("EXT_color_buffer_float")?Vo:Z1,d=new fe(1,1,{type:f,depthBuffer:!1}),m=new fe(1,1,{type:f,depthBuffer:!1});let l=!1;const r=new fe(1,1,{type:f,samples:4,depthTexture:new un(1,1,a?hn:pn)}),i=Array.from({length:6},()=>new fe(1,1,{type:f,depthBuffer:!1})),n=new Te;n.setAttribute("position",new E0([-1,-1,0,3,-1,0,-1,3,0],3));const c=new f1;function h(F,P){const I={};for(const[W,O]of Object.entries(P))I[W]={value:O};return new S0({uniforms:I,vertexShader:Ns,fragmentShader:F,depthTest:!1,depthWrite:!1})}const u=h(i2,{img:null,weather:d.texture,lensDepth:r.depthTexture,ground:0,nearThreshold:a?(e.near*e.far/90-e.near)/(e.far-e.near):Math.log2(91)/Math.log2(e.far+1),first:0,px:new le}),v=[0,1].map(()=>new fe(1,1,{type:f,depthBuffer:!1})),p=h(l2,{radiance:r.texture,cover:d.texture,slope:new le,sunCenter:new O0,reduced:i.at(-1).texture,history:v[0].texture,delta:-1,heightM:0});let g=0;const y=h(c2,{clouds:d.texture,heightM:0,heat:0,throughGlass:0,iris:v[0].texture,img:r.texture,depth:r.depthTexture,px:new le,source:new O0,previous:new L0,slope:new le,shutter:0,cabin:0,head:new le,glass:r2(),clipAB:new le(e.near*e.far/(e.far-e.near),e.near/(e.far-e.near)),logRange:Math.log2(e.far+1),time:0,exposure:1.034,engagement:0});i.forEach((F,P)=>y.uniforms["b"+P]={value:F.texture});const w=wn(o,r.depthTexture,Ns,y.uniforms.logRange,y.uniforms.clipAB),b=new fe(1,1,{depthBuffer:!1,format:G1,minFilter:jo,magFilter:jo}),M=h(`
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
    }`,{depth:r.depthTexture,cutoff:a?y.uniforms.clipAB.value.x/84-y.uniforms.clipAB.value.y:Math.log2(85)/y.uniforms.logRange.value});w.defines.NEAR_MASK=1,w.uniforms.openTiles={value:b.texture},w.uniforms.useMask={value:!1};const A=h(`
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
    }`,{air:m.texture,dense:0,packedRows:1,depth:r.depthTexture,clipAB:y.uniforms.clipAB.value,logRange:y.uniforms.logRange.value}),R=new B0(n,y);R.frustumCulled=!1;const z=n2(h,t,R,c,r,y,f),x=new fe(1,1,{type:f,depthBuffer:!1}),S=h(`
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
    }`,{radiance:r.texture,depth:r.depthTexture,weather:d.texture,cutoff:u.uniforms.nearThreshold.value}),k=new $1(new Uint8Array(4),1,1);k.needsUpdate=!0;let T,C;function E(F){T=F;const P=F.material;P.uniforms.pitting.value=y.uniforms.glass.value,C=new S0({defines:{...P.defines,REFRACT:1},uniforms:{...P.uniforms,background:{value:r.texture},backDepth:{value:r.depthTexture},weatherLayer:{value:d.texture},pixel:y.uniforms.px,frustum:y.uniforms.slope,logRange:y.uniforms.logRange,clipAB:y.uniforms.clipAB},vertexShader:P.vertexShader,fragmentShader:P.fragmentShader,vertexColors:!0,depthTest:!1,depthWrite:!1})}t.autoClear=!1;function q(F,P,I=4){F=Math.round(F),P=Math.round(P),r.samples!==I&&(r.dispose(),r.samples=I),t.setSize(F,P,!1),r.setSize(F,P),b.setSize(Math.ceil(F/4),Math.ceil(P/4)),l=F*P>=1228800;const W=Math.min(.753,Math.sqrt(518400/(F*P))),O=l?Math.max(2,2*Math.round(.5*F*W)):Math.max(1,Math.floor(F*W)),G=Math.max(1,Math.floor(P*W));d.setSize(O,G),m.setSize(l?O:1,l?G:1),w.uniforms.screenHeight.value=G;const K=l?2:1;w.uniforms.guard.value.set(Math.ceil(K*F/O+Math.max(2.29,1.18*F/P)+.5),Math.ceil(K*P/G+Math.max(1.18,2.29*P/F)+.5)),y.uniforms.px.value.set(1/F,1/P);for(const $ of i)F=Math.max(1,F>>1),P=Math.max(1,P>>1),$.setSize(F,P)}const V=new L0,U=new O0,L=new L0,_=new O0;let B=-1;function D(F,P,I,W,O,G=0,K=0){const $=y.uniforms;$.cabin.value=n0.smoothstep(I,.94,1),$.head.value.set(W.yaw*.5,W.pitch*.5);const N=P-B;$.shutter.value=N>0&&N<.065?Math.min(.79,.0048/N):0,B=P,_.setScalar(0),O&&_.copy(O),_.sub(U),U.setScalar(0),O&&U.copy(O),_.lengthSq()>24e4&&($.shutter.value=0),L.makeTranslation(_).multiply(e.matrixWorld),$.previous.value.multiplyMatrices(V,L),$.slope.value.set(1/e.projectionMatrix.elements[0],1/e.projectionMatrix.elements[5]),V.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);const Z=!!T&&T.parent.visible&&T.parent.parent.visible&&e.fov<24&&I<.5;Z&&(T.visible=!1),t.setRenderTarget(r),t.clear(),t.render(F,e),Z&&(T.visible=!0),$.heat.value=o.heating.value,$.engagement.value=o.engagement.value,$.exposure.value=1.034*2**o.exposure.value,$.heightM.value=o.altitude.value;const s0=I>.75&&l;w.uniforms.useMask.value=s0,s0&&(t.setRenderTarget(b),R.material=M,t.render(R,c)),R.material=w,w.uniforms.basis.value.setFromMatrix4(e.matrixWorld),w.uniforms.slope.value.copy($.slope.value),w.uniforms.from.value.subVectors(e.position,o.terrainBase.value);const o0=l&&$.heightM.value<26300,x0=n0.smoothstep($.heightM.value,19700,26300),H=o0&&x0===0;if(w.uniforms.detailBudget.value=o0?1-x0:0,w.uniforms.pixelStep.value=H?1/d.width:0,o0&&(m.viewport.z=H?d.width/2:d.width,A.uniforms.packedRows.value=Number(H),A.uniforms.dense.value=x0),t.setRenderTarget(o0?m:d),t.render(R,c),o0&&(R.material=A,t.setRenderTarget(d),t.render(R,c)),Z){x.setSize(r.width,r.height),t.setRenderTarget(x),R.material=S,t.render(R,c);const _0=T.material;T.material=C,t.render(T,e),T.material=_0}$.throughGlass.value=Number(Z);const Y=Z?x:r;$.img.value=p.uniforms.radiance.value=Y.texture,$.clouds.value=u.uniforms.weather.value=p.uniforms.cover.value=Z?k:d.texture,R.material=u,u.uniforms.ground.value=1-n0.smoothstep($.heightM.value,4200,19500);let Q=Y;for(const _0 of i)t.setRenderTarget(_0),u.uniforms.img.value=Q.texture,u.uniforms.px.value.set(1/Q.width,1/Q.height),u.uniforms.first.value=Q===Y?1:0,u.uniformsNeedUpdate=!0,t.render(R,c),Q=_0;R.material=p;const X=p.uniforms,e0=y.uniforms.source.value;e0.copy(Se).transformDirection(e.matrixWorldInverse);const h0=-e0.z;e0.applyMatrix4(e.projectionMatrix).multiplyScalar(.5).addScalar(.5),e0.z=h0,X.sunCenter.value.copy(e0),X.slope.value.copy($.slope.value),X.history.value=v[g].texture,X.heightM.value=$.heightM.value,X.delta.value=N>.5?-1:N,g=1-g,t.setRenderTarget(v[g]),t.render(R,c),$.iris.value=v[g].texture,z(G,K),t.setRenderTarget(null),R.material=y,y.uniforms.time.value=P,t.render(R,c)}return{installPane:E,pits:y.uniforms.glass.value,render:D,resize:q,cut(){B=-1}}}const d2=4e-4,qn=.903,P1=[{name:"Cabin services",x:-.668,z:-3.32,w:622,h:778},{name:"Data and video",x:.668,z:-3.32,w:622,h:778},{name:"Power distribution",x:.668,z:-3.033,w:778,h:622}],O1=t=>d2*622/t.w,Vt=1024,Fe=Vt*2,Ia=1053209,Bs=1579035,jn=2500138,Zo=4737352,u2=15387218,Ln=7542572,Fn=9145733,h2=[Ia,u2,Ln,7282731],Un="#e8e6ce",Vn=["2","3","5","7½","10","15","20","25"];function p2(t,e,a,o,s){const{w:f,h:d}=a,m=o%2*Vt+16,l=Math.floor(o/2)*Vt+16,r=(Vt-32)/Math.max(f,d);e.save(),e.translate(m,l),e.scale(r,r),e.textAlign="center",e.textBaseline="middle";const i=(x,S,k,T=9,C=Un)=>{e.font="500 "+T+"px Arial, Helvetica",e.fillStyle=C,e.fillText(x,S,k)},n=(x,S,k,T,C=1,E="#c8ccbe")=>{e.beginPath(),e.moveTo(x,S),e.lineTo(k,T),e.lineWidth=C,e.strokeStyle=E,e.stroke()},c=(x,S,k,T,C)=>{e.beginPath(),e.roundRect(x,S,k,T,Math.min(C,k/2,T/2))},h=(x,S,k,T)=>{e.beginPath(),e.arc(x,S,k,0,6.2832),e.fillStyle=T,e.fill()},u=(x,S,k,T,C,E,q)=>t.box(x,-S,C,k,T,E,q),v=(x,S,k,T,C,E,q,V,U)=>{t.coat(()=>t.face([j(x,-S-T,C),j(x+k,-S-T,C),j(x+k,-S,C),j(x,-S,C)],16777215,[[E/Fe,1-(q+U)/Fe],[(E+V)/Fe,1-(q+U)/Fe],[(E+V)/Fe,1-q/Fe],[E/Fe,1-q/Fe]]))};function p(x,S,k,T,C,E,q,V=5){const U=x+k/2,L=(_,B)=>[_,k/2-B,-S-T+B,-S-B,(V-B)*2/(k-2*B),U];t.hull([L(E,0),L(C-1.6,0),L(C,1.45)],q)}const g=(x,S,k,T,C,E,q=7)=>{p(x,S,k,T,C,-20,Zo,q),e.fillStyle=E,c(x,S,k,T,q),e.fill(),e.strokeStyle="rgba(221,222,207,.23)",e.lineWidth=1.2,e.stroke();const V=1.45;v(x+V,S+V,k-V*2,T-V*2,C+.17,m+(x+V)*r,l+(S+V)*r,(k-V*2)*r,(T-V*2)*r)};function y(x,S,k,T,C=9){const E=x.length*C*.323+6;if(i(x,S,k,C),!(E>T*.5))for(const q of[-1,1])n(S+q*E,k,S+q*T/2,k),n(S+q*T/2,k,S+q*T/2,k+5)}function w(x,S,k=0,T=5){h(x,S,T+1,"#12161c"),t.barrel(x,-S,[[k,T],[k+1.6,T*.94],[k+2.2,T*.71]],a0(Fn,s(.45,1.22)),9,!0);const C=s(-1,1);for(const E of[C,C+1.571])t.box(x,-S,k+2.31,T*1.27,T*.32,.54,Bs,[0,0,E])}function b(x,S,k=0,T=15){h(x,S,T+2.2,"#0a0c10");for(const C of[-1,1])h(x,S+C*(T+3),T*.214,"#0d1015");t.barrel(x,-S,[[k-.12,T],[k+1.09,T],[k+2.12,T*.924]],a0(10131852,s(.71,1.11)),16,!0),s()<.11&&t.box(x,-S,k+2.35,T*1.54,1,.43,Zo,[0,0,s(-.58,.33)])}function M(x,S,k,T,C=8921911){p(x-T*1.8,S-T*1.45,T*3.6,T*2.9,k+31,k+24,C,4);for(const E of[-1,1])u(x,S+E*1.34*T,T*3.61,3.6,k+13,25,C);t.barrel(x,-S,[[k+30.8,T*.64],[k+32,T*.58],[k+32.5,T*.44]],jn,12,!0),u(x,S,T*.73,2,k+32.8,.71,Ia),u(x,S-T*1.34,T*3.54,1.13,k+31.2,.6,13926787)}function A(x,S,k=0,T=5,C=16,E=0,q=0){const V=k<0?2:k===4?30:C;if(x+=(f*.5-x)*V*O1(a)/.356,S+=(d*.5-S)*V*O1(a)/.356,k===-1)return b(x,S,q,C*.951);if(k===-2){h(x,S,C+3,"#30151a"),t.barrel(x,-S,[[q,C*1.22],[q+2,C*1.14],[q+2.1,C*.78]],Ln,20),h(x,S,C,"#43403c"),n(x-C,S,x+C,S),n(x,S-C,x,S+C);return}const U=k===4;U&&(k=0);const L=a0(h2[k],s(.74,1.18)),_=C/16,B=e.createRadialGradient(x,S,8*_,x+2,S+2,29*_);B.addColorStop(0,"#06070b"),B.addColorStop(1,"rgba(0,0,0,0)"),h(x+2,S+2,29*_,B),t.at(x,-S,q,[0,0,0],()=>{t.m.scale(j(_,_,_));const D=a0(4934473,s(.47,.94));E&&(t.hull([[0,19,-19,19,.24],[2.47,19,-19,19,.24],[3.82,18.14,-18,18,.29]],D),t.box(0,17.55,4.05,28.1,1.27,.97,Zo));const F=a0(6644835,s(.31,.91));t.barrel(0,0,[[0,17.41],[4.17,17.7],[5.39,16],[7.14,14.71]],W=>W===1?F:Bs,14),t.barrel(0,0,[[6.9,14.6],[13,14.25],[15.64,13.6],[16.36,9.45],[14.62,7.88]],L,16);const P=U?27:16.18;t.barrel(0,0,[[13.88,6.67],[P,6.86]],Ia,12,!0);const I=Math.max(0,Vn.indexOf(String(T)));if(v(-5.26,-5.26,10.52,10.52,P+.23,Vt+I*92+8,Vt+35,79,79),E){const W=E<0?-1:1,O=E===2?[-1,1]:[W];for(const G of O){const K=20*G;t.hose([[K,-18,0],[K,-17,21],[K,-12,24],[K,14,24],[K,18,20],[K,18,0]],3.57,D,8,8),t.box(K,0,10.38,5.8,35,19,Zo)}}}),U&&M(x,S,q,C)}const R=(x,S,k)=>n(x,k,S,k,1.1,"#a3a697");function z(){e.fillStyle="rgba(196,186,160,.42)";for(let x=0;x<834;x++)e.fillRect(s(2,f-2),s(1,d-2),s(.16,1.69),s(.22,1.08));e.restore()}return{text:i,line:n,disk:h,rect:u,slab:p,plate:g,screw:w,plug:b,breaker:A,label:y,wire:R,finish:z}}function m2(t){const{text:e,plate:a,line:o,wire:s,screw:f,label:d,breaker:m,rect:l}=t;a(-1,-2,625,782,-6,"#b7b8ae");const r=[134,221,308,422,509,599,704],i=[["SRC","TK A","H₂O","DUMP","PUMP","VENT"],["H₂O","INLET","VENT","VALVE","WASH","HEAT"],["LOOP A","LOOP B","MAIN","AUX","SUMP","RCS"],["VENT","PORT","FLUID","PUMP","STBD","CAB"],["MAP","SEAT","PORT","RIGHT","FLOOD","AIR"],["DECK","BUNK","CABIN","AIRLOCK","FAN","SW 2"],["OXY","TANK","MODULE","RES","H₂O","MON"]],n=[[0,0,1,0,-1,1],[2,0,1,1,1,1],[1,1,0,1,1,-1],[-1,4,2,2,2,-2],[1,0,0,0,-1,2],[0,1,1,1,0,0],[-1,-1,0,0,0,0]],c=[[-1,-1,1],[1,1,1],[1,-1,-1],[3,3,-1],[-1,-1,3],[1,4,3],[0,0,0]],h=[[0,0,1],[-1,-1,-1],[1,1,-1],[4,-1,4],[1,1,1],[1,1,1],[0,0,0]];for(let u=-1;u<=1;u++){const v=u*304,p=Math.max(0,168+v),g=Math.min(622,468+v),y=u===0?"#3c4152":"#404454";a(p,54,g-p,303,0,y,11),a(p,361,g-p,399,0,y,11),u||(d("MAIN  B",317,79,264,11),d("WATER   SUPPLY",296,91,161,8),d("EXTERNAL  HEATERS",307,259,244,8),d("CABIN  SERVICES",327,374,237,8),d("INSTRUMENT  LIGHTS",334,468,226,8),d("ESS  2  CA",319,642,263,10),s(183,457,631));for(let w=0;w<7;w++){const b=r[w];for(let M=0;M<6;M++){const A=196+M*48.65+v;if(A<11||A>614)continue;const R=(u<0?c[w][M-3]:u>0?h[w][M]:n[w][M])??0,z=R<0?0:(M+w)%3===1?2:(w+M)%2?-1:0;m(A,b,R,[3,5,3,5,10,20][(w+M)%6],14.05,z),R>=0&&(e(i[w][M],A,b-32,8.2),e(["1 / 2","VLV","PRI","2 / 3","AUX","HTR"][M],A,b-23,7,"#dbd8c6")),M===2&&R>0&&o(A-19,b-21,A-19,b-1)}}for(const w of[196,363,442])w+v>8&&w+v<615&&f(w+v,78,.1,5.72)}for(const u of[101,456]){l(u,47,26,95,9,15,1447462),l(u,40,32,12,14,9,5658728),l(u-37,743,32,77,8,18,2168882);for(let v=0;v<5;v++)l(u-37+(v-2)*5.3,743,1.74,74,17.8,1.8,3155780)}e("S6B",321,742,14)}function x2(t){const{plate:e,label:a,text:o,line:s,screw:f,rect:d,breaker:m}=t;e(-1,-1,624,780,-6,"#565b5d"),a("MAIN   B",299,21,333,12);const l=[121,221,335,436,546,647],r=[[0,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,-1],[1,1,2,-2,-1,-1],[1,1,1,1,1,2],[0,-1,-1,1,1,1],[0,0,0,-1,-1,-1]],i=[["AUDIO","DECK","SPKR","SET","TALK","MAIN"],["INT","MIC","CONTROL","BUS","NAV","AUX"],["ELEC","ANT","CABLE","FEED","TRIM","LINK"],["CAM A","HEAT","CAM B","CTRL","MON 2","CCTV"],["FLOOD","LIGHT","AUX","CAM R","CAM L","SYNC"],["RIGHT","AUDIO","AUD CTR","NET","RES","TEST"]];for(const n of[-354,0,354]){const c=Math.max(0,126+n),h=Math.min(622,476+n);for(let u=0;u<3;u++){const v=36+218*u;e(c,v,h-c,216,1,u===2?"#525753":"#484e4f",13),d((c+h)/2,v+3,h-c-11,4.1,5.1,8.4,jn);for(const p of[c+4,h-4])d(p,v+108,7,198,6.1,9.8,3684923);for(const p of[c+16,h-16])f(p,v+12,1,4.3)}for(let u=0;u<6;u++){const v=l[u];for(let p=0;p<6;p++){const g=162+55.15*p+n;if(g<9||g>611)continue;const y=n<0?[[-1,-1],[-1,0],[-1,-1],[1,1],[1,1],[2,2]]:[[0,0,0],[0,0,0],[0,0,0],[1,1,1],[0,0,0],[0,0,0]],w=n?y[u][n<0?p-4:p]??-1:r[u][p];m(g,v,w,[3,5,10,"7½",3,5][p],15.93,(u+p)%4===0?1:-1,1),w>=0&&(o(i[u][p],g,v-38,9.4),o(["PANEL","HTR","P / T","UNIT","CH 1","AUX"][p],g,v-27,8.5))}}}a("KU",217,278,151,11),a("TV",314,372,314,11),a("ESS   2CA",294,577,298,10);for(const n of[167,596])f(326,n,1,6);s(159,723,450,723),o("R14",335,737,17);for(const n of[52,294,547])f(n,737,-5,8)}function v2(t){const{plate:e,rect:a,breaker:o,label:s,line:f,text:d,screw:m}=t;e(-1,-1,780,625,-9,"#939799"),e(0,0,113,551,-3,"#343a3b"),e(661,0,117,551,-3,"#3c4243"),e(124,-1,528,557,-2,"#393e40",13),e(155,10,464,511,0,"#383d3e",11),e(125,562,520,121,-1,"#616768");const l=["FLIGHT  PROCESSORS","POWER  AND  ANNUNCIATORS","CABIN  PRESSURE","STEERING  AND  INSTRUMENTS"],r=[["FLT 3","DATA","BAY 1","BAY 2","ALT","PUMP","PRESS","CONTR","TIMER","SYNC","VOL"],["TACAN","HEAT","TEMP","FIRE","VOLT","RIGHT","CAB","FWD","AFT","LAMP","AUX"],["RAD 1","RAD 2","NOSE","CABIN","SUPPLY","OXY","VALVE","INLET","ECS","FAN","VENT"],["ALT","MLS","ADC","STAR","ACCEL","LEFT","RIGHT","LIGHT","DIM","CH 2","NAV"]];for(let i=0;i<4;i++){const n=[177,254,329,395][i];s(l[i],378,n-48,387,8),d("BCDE"[i],150,n,10),a(385,n+2,425,39,1.42,2.48,3487801);for(let c=0;c<11;c++){const h=194+38.1*c,u=c===10||c===8&&i===2||c===5&&i===3?-1:(i===1||i===3)&&c<2?3:0;o(h,n-(c-5)*.55,u,(i+c)%2?3:5,12.56,c%3===0?-1:1,3),u>=0&&(d(r[i][c],h,n-32,7.2),d(["A1","B2","AC","2 / 3","FWD","AUX"][c%6],h,n-24,7))}}for(const i of[82,476]){const n=i===82?5:8;for(let c=0;c<n;c++){const h=191+c*40;o(h,i,c===2||c===5?4:0,10,13,2,1),c!==2&&c!==5&&a(h,i,16,4,18,3,Fn),d(["PUMP","H2O","NAV","CTRL","TRIM","GEN","DATA","AUX"][c],h,i-29,8.1)}}for(const i of[-1,1]){const n=388+i*290;for(const c of[91,450]){a(n,c,31,59,3,11,5527128);for(const h of[-1,1])m(n,c+h*12,8.58,5)}for(let c=0;c<5;c++)o(i<0?13:755,103+c*73,i<0?-1:0,3,12,1,-3);for(const c of[36,165,298,433,513])m(388+i*249,c,-1,5)}for(const i of[-1,1]){const n=388+i*143;a(n,532,80,36,3,9,Zo);for(const c of[-1,1])m(n+c*13,532,7.55,6);m(n,22,.2,5)}f(167,117,167,416),f(167,416,602,416),f(602,416,602,117),d("015",392,544,14)}function b2(t,e){const a=[],o=d0(937927),s=new t0(214,74193),f=ut(Fe,Fe,m=>{m.fillStyle="#0a0b12",m.fillRect(0,0,Fe,Fe),m.textAlign="center",m.textBaseline="middle";for(const[l,r]of Vn.entries())m.fillStyle=Un,m.font="bold 48px Arial",m.fillText(r,Vt+47+92*l,Vt+76);for(const[l,r]of P1.entries()){const i=s.idx.length,n=s.p.length;s.at(r.x,qn,r.z,[-Math.PI/2,0,0],()=>{const h=O1(r);s.m.scale(j(h,h,h)),s.at(-r.w/2,r.h/2,0,[0,0,0],()=>{const u=p2(s,m,r,l,o);[m2,x2,v2][l](u),u.finish()})});const c=new ln().setFromArray(s.p.slice(n));a.push({start:i,end:s.idx.length,bounds:c})}});e.inserts.uniforms&&(e.inserts.uniforms.legend={value:f});const d=s.mesh(t,e.inserts);return d.userData.slices=a,d}const It=j(0,.647,-3.602);function _n(t){return-.184*t.x}function In(t){return .084*t.z+.072*t.y}const ya=2500651,Jo=8750465,Ao=1381655,Na=4736060;function g2(t,e){const a=new t0(.128,95142);a.at(0,0,0,[-Math.PI/2,0,0],()=>{a.barrel(0,0,[[0,.023],[.048,.025],[.051,.034],[.056,.033],[.076,.028],[.087,.034],[.096,.035],[.103,.029],[.146,.025],[.181,.026],[.196,.031],[.223,.021]],ya,30,!0);for(const[s,f,d,m]of[[.043,.028,.009,Jo],[.054,.034,.007,Ao],[.068,.031,.006,Jo],[.081,.036,.007,Na]])a.barrel(0,0,[[s,f-.003],[s+.002,f],[s+d,f],[s+d+.001,f-.002]],m,32);for(let s=0;s<24;s++){let f=J*s/24;a.tube(.033*Math.cos(f),.033*Math.sin(f),.055,.00141,.004,Ao,5)}}),a.at(0,.0124,0,[0,0,-.048],()=>{a.fair([[-.038,.021,.186,.22],[-.03,.033,.183,.23],[-.014,.041,.177,.234],[.018,.042,.178,.233],[.027,.04,.18,.231],[.031,.037,.18,.227]],ya,.788,24),a.fair([[.026,.039,.18,.229],[.032,.039,.18,.23],[.0336,.037,.181,.228]],3487545,.65,24);for(const s of[-1,1])for(const f of[-1,1])a.tube(s*.031,.205+.017*f,.034,.0023,.002,Jo,10),a.tube(s*.031,.205+.017*f,.035,.001,6e-4,ya,6);a.at(-.004,.223,.03,[-.377,.31,.194],()=>{a.barrel(0,0,[[0,.014],[.006,.015],[.008,.013],[.013,.009],[.014,.008]],Na,24,!0),a.barrel(0,0,[[.011,.009],[.018,.007],[.023,.009],[.028,.01],[.03,.0098],[.03,.008],[.026,.0072]],Ao,24),a.tube(0,0,.025,.0072,.002,1053203,22);for(let s=0;s<16;s++){const f=s*J/16;a.tube(.0096*Math.cos(f),.0096*Math.sin(f),.027,63e-5,.004,3882305,5)}});for(const[s,f,d,m]of[[-.021,.195,1655103,.009],[.018,.199,14969903,.011],[-.002,.199,Ao,.0063]]){a.tube(s,f,.034,m+.0026,.004,Jo,12),a.barrel(s,f,[[.035,m+.001],[.039,m+9e-4],[.041,m]],1052948,20,!0),a.barrel(s,f,[[.039,m*.796],[.043,m*.811],[.045,m*.648],[.0455,m*.33]],d,20,!0);for(let l=-2;l<=2;l++)a.box(s,f+m*l*.213,.0455,m*1.05,68e-5,61e-5,d)}for(const s of[-1,1])a.at(.024*s,.219,.031,[-.38,.195*s,.17],()=>{a.tube(0,0,.003,.009,.009,9536356,8),a.tube(0,0,.009,.007,.005,Ao,18),a.barrel(0,0,[[.01,.005],[.013,.006],[.018,.0046]],4472891,18,!0),a.box(0,0,.018,.006,.001,6e-4,Ao)})});const o=a.mesh(t,e.trim);return o.position.copy(It),o}const Os=7433576,Hs=4999487,Nn=3618616,y2=5723733;function w2(t,e,a){const o=new t0(.093,528),s=[[-.016,.143,.026,.038,.009],[-.004,.143,.028,.048,.014],[.008,.142,.027,.052,.021],[.017,.144,.027,.055,.028],[.033,.145,.022,.056,.036],[.045,.146,.023,.056,.037],[.055,.147,.027,.055,.036],[.067,.149,.036,.05,.036],[.079,.151,.04,.045,.033],[.094,.154,.05,.044,.035],[.111,.157,.062,.043,.038],[.124,.158,.07,.038,.036]],f=(l,r,i=0)=>{const[n,c,h,u,v]=s[l],p=r/40*J,g=Math.cos(p),y=Math.sin(p),w=Math.min(1,Math.max(0,(l-5)*.17)),b=.008*(1-Math.abs(y))*(1+Math.abs(g))-.00298*Math.cos(15*g)*Math.max(0,1-l*.23),M=.00164*Math.sin(9*p+l*.68)*Math.cos(p*.5+l*.41)+43e-5*Math.cos(16*p+l);return j(n-(h-.021)*w*.07-(y*.013+g*.009)*w+b*(l<2?.37:l<5?1:.55),c+g*(u+i+M)-.004*(1-w),h+y*(v+i+M)*(1+.29*w)+.0015*Math.sin(12*g)*Math.max(0,1-l*.12))},d=(l,r,i)=>s.slice(l,r).map((n,c)=>Array.from({length:40},(h,u)=>f(l+c,u,i)));o.surface(d(0,12,0),Os,!0,!0,-.05),o.coat(()=>o.surface(d(3,9,.00127),Nn,!1,!0,.05));for(const l of[3,8]){const r=Array.from({length:43},(i,n)=>f(l,n,.00164).toArray());o.hose(r,87e-5,y2,6,62);for(let i=0;i<37;i++){const n=(i+.5)*40/37;let c=f(l,n,.0021),h=f(l,n+.61,.0021);const u=l===3?.0016:-.0016;c.x+=u,h.x+=u,o.beam(c.toArray(),h.toArray(),44e-5,8880242,44e-5,5)}}for(let l=0;l<4;l++){const r=.101+l*.0235,i=[-.029,-.035,-.0375,-.034][l],n=r+.0011*l,c=[.0097,.0119,.01207,.0113][l],h=[[.034,r+.001,.037,.012,.011],[.012,r-.001,.041,c*1.07,c*1.06],[-.005,n,.039,c*.957,c*.943],[i*.62,n+71e-5,.033,c*.97,c*1.09],[i*.92,n+.003,.023,c*.928,c],[i,n+.003,.01,c*.961,c],[i,n+.002,-.006,c*.88,c*.914],[i*.81,n+.001,-.019,c*.861,c*.927],[i*.48,n+.001,-.03,c*.757,c*.828],[i*.34,n+.001,-.032,c*.44,c*.493],[i*.235,n+.001,-.032,.0017,.0016]],u=a(o,h,Os,814+l*43,.00193,29,20),v=u[2].reduce((g,y,w,b)=>y.z+.46*y.y>b[g].z+.46*b[g].y?w:g,0),p=u.slice(0,24).map(g=>g[v].toArray());o.hose(p,464e-6,7958110,5,27)}const m=[[.089,.172,.049,.022,.018],[.077,.182,.051,.02,.02],[.064,.193,.047,.018,.019],[.054,.202,.05,.016,.018],[.048,.205,.055,.0158,.0162],[.04,.207,.06,.015,.0134],[.038,.206,.059,.013,.0131],[.034,.205,.057,.009,.0094],[.031,.204,.055,.004,.0044]];o.coat(()=>{const l=a(o,m,4275769,341,.00153,32,24),r=l[16].reduce((i,n,c,h)=>n.z>h[i].z?c:i,0);o.hose(l.map(i=>i[r].toArray()),76e-5,4406841,5,34);for(const i of[16,18]){const n=l[i];o.hose(Array.from({length:17},(c,h)=>n[(r+h+16)%24].toArray()),5e-4,4801081,6,21)}},.84),o.mesh(t,e.suit)}function M2(t,e,a,o){const s=new t0(.207,311),f=7629914;o(s,[[0,0,-.012,.027,.028],[0,0,.006,.034,.033],[0,0,.027,.039,.04],[0,0,.077,.049,.048],[0,0,.11,.064,.057],[0,0,.156,.065,.063],[0,0,.243,.072,.069],[0,0,.311,.08,.073],[0,.005,.392,.083,.077],[0,.002,.438,.064,.056]],4671547,416,.0118,86,38);const l=[[-.034,.025,.026],[-.027,.037,.042],[-.02,.042,.047],[-.012,.041,.045],[.008,.043,.046],[.016,.047,.047],[.024,.049,.047],[.031,.048,.044],[.046,.05,.047],[.052,.053,.051],[.057,.054,.052],[.062,.052,.05],[.074,.055,.055],[.082,.057,.055],[.084,.054,.053]].map(([p,g,y],w)=>Array.from({length:40},(b,M)=>{const A=J*M/40,R=.00167*Math.sin(A*7+w*.368)+76e-5*Math.cos(9*A-1.1*w);return j((g+R)*Math.cos(A),(y+R)*Math.sin(A),p+.00139*Math.sin(4*A+w*.197)+.00237*Math.cos(2*A))}));s.surface(l,p=>p<3?9273452:p<7?f:p===9?Hs:5919560,!1,!0,.3);for(const p of[2,6,10,13]){const g=l[p].map(y=>y.clone().multiplyScalar(1.012).toArray());s.hose(g.concat(g.slice(0,2)),.00107,p===2?10262148:Hs,5,49)}s.coat(()=>s.surface(l.slice(3,6).map(p=>p.map(g=>j(g.x*1.044,g.y*1.044,g.z))),Nn,!1));const r=[[.024,.056,.103],[.026,.059,.166],[.031,.066,.237],[.031,.072,.309],[.024,.074,.337]],i=new Ot(r.map(p=>j(...p)));for(const p of[-1,1])s.hose(r.map(([g,y,w])=>[g+.007*p,y-.003*p,w]),.004,4933944),s.hose(r.map(([g,y,w])=>[g+.013*p,y-.005*p,w]),.00153,f);for(let p=0;p<48;p++){const g=i.getPointAt(p/48);s.box(g.x+.001*(p%2),g.y,g.z,.007,.0034,.0027,10525058,[0,0,-.38])}s.coat(()=>{s.box(.023,.058,.112,.015,.008,.023,Jo,[.024,.02,-.347]),s.box(.022,.063,.139,.009,.004,.048,Na,[-.042,0,-.38])});const n=s.mesh(t,a.suit),c=j(),h=j(),u=j(0,0,1);function v(){n.position.set(.111,.157,.063).applyQuaternion(e.quaternion).add(e.position),c.set(.326,.954,n.position.z),c.z+=Math.sqrt(Math.max(.01,.391**2-n.position.distanceToSquared(c))),h.subVectors(c,n.position),n.quaternion.setFromUnitVectors(u,h.normalize())}return v(),v}function k2(t,e){const r=[[-.181,.098,.121,.109,.013],[-.166,.129,.141,.139,.015],[-.145,.153,.165,.149,.01],[-.136,.161,.177,.156,.004],[-.131,.162,.178,.158,.004],[-.122,.164,.181,.163,.003],[-.096,.172,.186,.166,.001],[-.044,.183,.191,.173],[.016,.184,.194,.179],[.054,.181,.193,.177],[.082,.177,.188,.168],[.109,.169,.18,.16],[.134,.156,.163,.143],[.156,.14,.148,.129],[.174,.12,.129,.111],[.19,.098,.106,.091],[.202,.074,.082,.071],[.211,.049,.056,.046],[.216,.024,.026,.023],[.217,.008,.009,.008]].map(([p,g,y,w,b=0])=>Array.from({length:56},(M,A)=>{const R=J*A/56;return j(g*Math.sin(R),p,b+Math.cos(R)*(Math.cos(R)>0?y:w))}));t.surface(r,(p,g)=>{if(p<5)return[2105115,4275767,1447447,7960169,1447447][p];if(g===0||g===55)return 9126693;const y=Math.min(g,55-g);return p<9&&y<11?9670787:y>=10&&y<=16&&p>=10&&p<15-(Math.abs(y-13)>2?1:0)?8750201:y===18&&p>12?13153940:12828333},!0,!0,.72);function i(p,g){const y=g*g,w=-.095+.032*y+.067*Math.exp(-24*y),b=.148-.039*y-.036*y*y,M=w+(b-w)*p,A=g*(1.445+.106*Math.sin(p*Math.PI)-.076*(1-p)),R=Math.sqrt(1-((M-.021)/.207)**2);return j(.215*Math.sin(A)*R,M,-.016-.224*Math.cos(A)*R)}const n=Array.from({length:20},(p,g)=>Array.from({length:45},(y,w)=>i(g/19,1-w/22)));e.surface(n,2169622,!1,!1);for(const p of[n[0],n.at(-1)])t.hose(p.map(g=>g.toArray()),p===n[0]?.0046:.0065,1447447,8,44);const c=n.at(-1),h=(p,g,y)=>c.map((w,b)=>{const M=Math.abs(b-22)/22;return j(w.x*p,w.y+g*(1+.23*M),w.z*p+y*(1-M))}),u=[h(1.006,.001,-.003),h(1.018,.006,-.006),h(1.033,.009,-.005),h(1.043,.013,-.006),h(1.04,.021,-.005),h(1.026,.038,.004),h(1.008,.051,.024),h(.961,.061,.047),h(.869,.069,.093),h(.684,.073,.129),h(.551,.071,.181)];t.surface(u,(p,g)=>p===0?1447447:p===1?12826531:p===2?4604728:g===12||g===31?11771511:p===6&&(g<8||g>35)?8812385:12828333,!1,!1,.968);for(let p=2;p<43;p+=4){const g=u[5][p],y=j(g.x,g.y*.48,g.z).normalize();t.beam(g.clone().addScaledVector(y,-.004).toArray(),g.clone().addScaledVector(y,.0024).toArray(),.007,4604728,.007,9),t.beam(g.toArray(),g.clone().addScaledVector(y,.0028).toArray(),.0046,12826531,.0046,7)}for(const p of[6,26,38]){const g=u[4][p],y=u[5][p],w=j(g.x,.071,g.z).normalize(),b=g.clone().lerp(y,.2).addScaledVector(w,72e-5),M=[.18,-p*.046+1,.02];t.box(...b.toArray(),.016,.006,.0013,p===6?6693138:7563600,M)}t.surface([c,c.map(p=>j(p.x*.99,p.y+.007,p.z+.002)),c.map(p=>j(p.x*.957,p.y+.009,p.z+.012)),c.map(p=>j(p.x*.77,p.y-.019,p.z*.66))],p=>p===0?4735544:p===1?3814960:1447447,!1,!1,.95);for(const p of[-1,1]){const g=(b,M,A)=>[b*p,M,A];t.hose(n.map(b=>b[p===1?0:44].toArray()),.0053,2828580,7,20),t.at(p*.207,.037,-.063,[.023,-.304*p,.076*p],()=>{t.fair([[-.072,.022,-.051,.043],[-.068,.028,-.062,.051],[-.061,.032,-.064,.056],[-.047,.035,-.066,.06],[-.026,.037,-.065,.064],[.014,.038,-.064,.067],[.047,.029,-.058,.053],[.075,.022,-.039,.023]],(b,M)=>b===0?7826009:b===1?1447447:b===6?4604728:M===5?11906971:14801605,.465,28,3);for(const b of[-.031,.027]){const M=b>0;t.barrel(0,b,[[-.0794,.0117],[-.0796,.0133],[-.0792,.0146],[-.078,.0152],[-.0777,.016],[-.0761,.0165],[-.0755,.0178],[-.0748,.0188],[-.0716,.0191],[-.068,.0181]],A=>[7566440,12826531,5393728,11836529,4604728,1447447,9013113,5461326,2828580][A],28,!1),t.barrel(0,b,[[-.0788,.004],[-.0786,.007],[-.0781,.0093],[-.0773,.0114],[-.076,.0127],[-.075,.0134]],A=>(M?[14871518,10333349,6452857,3160372,4671032]:[11511434,4670776,6381392,9406318,2697766])[Math.max(0,A)]??9209209,28,!0);for(let A=0;A<8;A++){const R=A*J/8+.128,z=.0162;t.box(z*Math.cos(R),b+z*Math.sin(R),-.077,.0029,.0019,.0024,4604728,[0,0,R])}M||(t.tube(0,b,-.079,.0054,.0019,4604728,6),t.box(0,b,-.0803,.008,.0012,.001,1447447,[0,0,-p*.71]));for(const A of[-.018,.018]){const R=b*1.491;t.tube(A,R,-.072,.003,.003,4604728,12),t.tube(A,R,-.0736,.0022,.001,12826531,10),t.box(A,R,-.0744,.0036,8e-4,6e-4,2828580,[0,0,29*A])}}t.box(0,-.001,-.072,.027,.013,.002,2828580);for(let b=0;b<4;b++)t.box(0,.003-b*.0027,-.073,.024,94e-5,.0015,9603701,[-.254,0,0]);t.box(.024*p,0,-.071,.005,.035,.003,5064507),t.box(.024*p,.005,-.073,.003,.011,.002,11950633),t.box(.034*p,.011,-.012,.003,.031,.067,7498071);for(let b=0;b<8;b++)t.box(.036*p,.011,-.038+b*.0075,.001,.024,.003,2630943)});const w=[[.211,.028,-.069],[.215,.024,-.027],[.202,.022,.004],[.19,.018,.038],[.17,.009,.086],[.137,-.004,.139],[.079,-.021,.179],[0,-.026,.2]].map(([b,M,A],R)=>{const z=R<3?.023:.018;return[j(b*p,M-z,A),j(b*p,M+z,A)]});t.surface(p<0?w.slice().reverse():w,2236187,!1,!1);for(const b of[0,1])t.hose(w.map(M=>M[b].toArray()),.0025,2828580,5,17);t.hose([g(.154,-.102,.046),g(.136,-.109,.124),g(.091,-.104,.163),g(.067,-.083,.187),g(.044,-.053,.191)],.007,2368544,7,14),t.at(p*.185,0,0,[0,p*Math.PI/2,0],()=>{const b=(M,A,R,z,x)=>{t.barrel(-M*p,A,[[R-.004,z],[R,z],[R+.0016,z*.78]],x,10,!0),t.box(-M*p,A,R+.0016,z*1.26,z*.24,9e-4,2959907,[0,0,p*(M*9+A*3)])};t.barrel(.047*p,.026,[[.004,.031,.049],[.027,.033,.049],[.033,.032,.046],[.036,.027,.044]],2828580,18,!0),t.barrel(.047*p,.026,[[.034,.019],[.038,.018],[.04,.015]],1447447,18,!0),b(-.047,.026,.043,.011,4604728);for(const M of[-.006,.059])b(-.047,M,.038,.0046,6643794);for(const M of[.002,.014])t.box(-M*p,.018,.023,.007,.055,.011,5262659,[0,0,-p*.18]);for(let M=0;M<6;M++)t.box(-(.021+M*.004)*p,.017-M*6e-4,.016-M*.0013,.0018,.039,.002,4670008);t.at(.001*p,-.069,.003,[0,0,-.38*p],()=>{t.barrel(0,0,[[-.027,.097,.05],[.001,.093,.049],[.011,.085,.044],[.014,.073,.04]],9144443,24,!0),t.barrel(.006*p,0,[[.012,.072,.031],[.021,.07,.028],[.023,.068,.025]],6577485,18,!0),t.box(.012*p,0,.025,.119,.036,.01,12826531),t.box(.018*p,0,.031,.094,.023,.004,5393472),t.box(.034*p,0,.035,.08,.017,.008,12424272);for(let M=0;M<6;M++)t.tube((.052-M*.01)*p,.0145,.031,.0023,.0026,1447447,6);t.barrel(-.012*p,0,[[.028,.042,.022],[.037,.04,.021],[.042,.032,.017]],14077880,14,!0);for(let M=0;M<3;M++)t.box((.001-M*.009)*p,0,.0425,.004,.011,.0018,11092774,[0,0,.3]);for(const M of[-.06,.041])b(M,0,.035,.0064,9999239);b(.06,-.013,.014,.0043,12424272)})});for(const b of[-.009,.009]){const M=[g(.194,-.093+b,-.057),g(.183,-.101+b,-.103),g(.153,-.109+b,-.142),g(.102,-.117+b,-.185),g(.069,-.114+b,-.213)];t.hose(M,.012,1447447,8,11),t.hose(M.map(([A,R,z])=>[A+.009*p,R,z-.008]),.0019,6379852,5,11)}t.hose([g(.175,-.094,-.018),g(.181,-.126,-.052),g(.145,-.162,-.106),g(.091,-.176,-.113),g(.081,-.195,-.04)],.009,2828580,7,12),t.at(...g(.157,.126,.037),[0,p*1.39,-p*.545],()=>{t.barrel(0,0,[[-.014,.047,.024],[0,.045,.024],[.005,.041,.02]],5525316,16,!0),t.barrel(0,0,[[.003,.04,.02],[.01,.038,.018],[.012,.036,.014]],9933183,16,!0);for(const b of[-1,1])t.tube(.025*b,0,.012,.005,.003,5919815,9);for(let b=-2;b<=2;b++)t.box(.005*b,0,.013,.0016,.018,.002,12826531)})}const v=[[-.262,.024,-.139,-.081],[-.25,.054,-.157,-.057],[-.233,.074,-.168,-.025],[-.22,.083,-.169,-.014],[-.19,.093,-.172,-.037],[-.164,.104,-.164,-.064],[-.13,.108,-.15,-.067]];t.fair(v,2631461,.9,40,4),t.fair([[-.258,.025,-.131,-.088],[-.251,.041,-.139,-.057],[-.235,.062,-.136,-.021],[-.218,.077,-.134,-.009],[-.206,.081,-.147,-.017],[-.18,.09,-.158,-.061],[-.143,.089,-.159,-.083]],5197897,.91,36,4);for(const p of[-1,1])t.hose([[.002*p,-.016,-.229],[.044*p,-.044,-.229],[.069*p,-.068,-.225],[.079*p,-.09,-.212],[.091*p,-.105,-.192],[.088*p,-.136,-.183]],.0057,2828580,7,12),t.barrel(.053*p,-.117,[[-.263,.017],[-.26,.023],[-.248,.024],[-.23,.024]],1447447,14,!0),t.tube(.053*p,-.117,-.264,.01,.005,4604728,10),t.tube(.053*p,-.117,-.267,.003,.003,12424272,7);t.barrel(0,-.116,[[-.287,.029],[-.277,.04],[-.269,.041],[-.265,.05],[-.259,.052],[-.246,.053],[-.237,.049]],p=>p===2?4604728:1447447,20,!0),t.at(0,-.149,-.294,[Math.PI*.402,0,0],()=>{t.barrel(0,0,[[-.035,.029],[-.022,.035],[-.014,.037],[.008,.037],[.011,.04],[.015,.04],[.018,.033],[.028,.032]],p=>p===2?9999750:p===4?12826531:2828580,18,!0)})}function ro(t,e,a,o,s=.007,f=58,d=32){const m=d0(o),l=[],r=[],i=[],n=e.map(p=>p.slice(0,3)),c=new Ot(n.map(p=>j(...p))),h=c.computeFrenetFrames(f,!1),u=c.getSpacedPoints(f),v=Array.from({length:12},(p,g)=>[m(.028,.994),m(0,J),m(.013,.039),m(.37,1.43)]);for(let p=0;p<=f;p++){const g=p/f,y=c.getUtoTmapping(g)*(e.length-1),w=Math.min(e.length-2,Math.floor(y)),b=y-w,M=u[p],A=T=>n0.lerp(e[w][T],e[w+1][T],b),R=A(3),z=A(4),x=h.normals[p],S=h.binormals[p],k=[];for(let T=0;T<d;T++){const C=T*J/d,E=Math.sin(C),q=Math.cos(C);let U=.23*Math.sin(C*7+2*g)+.28*Math.cos(C*4-4*g)+.142*Math.sin(104*g+8*E+o);for(const[_,B,D,F]of v){const P=(g-_+.047*Math.sin(C+B))/D;U+=F*(.44+.59*Math.cos(2*C+B))*(Math.exp(-P*P)-.82*Math.exp(-((P-1.09)**2)))}const L=s*U*Math.min(1,g*13,(1-g)*12);k.push(M.clone().addScaledVector(x,(R+L)*q).addScaledVector(S,(z+L)*E))}p%2===0&&(l.push(k[Math.floor(d*.53)].toArray()),r.push(k[Math.floor(d*.04)].toArray())),i.push(k)}if(t.surface(i,a,!0,!0,-.24),s>.004&&d>34)for(const p of[l,r])t.hose(p,.00196,4867385,6,39);return i}function S2(t,e,a,o){const s=new t0,f=ut(384,512,(d,m,l)=>{d.fillStyle="#d6d1bb",d.fillRect(0,0,m,l),d.fillStyle="#29312f",d.font="bold 22px Menlo, monospace",d.fillText("MERIDIAN   /   FLT 017",26,53),d.fillRect(21,66,341,3),d.font="bold 17px Menlo, monospace",d.fillText("DESCENT          TEST CARD 3",28,97),d.font="16px Menlo, monospace";const r=["TRANSFER      108 KM","ENTRY          38 KM","MAX HEAT       24 KM","SUBSONIC      INHIBIT","RANGE PASS    3100 M","FJORD          110 M","GO AROUND     MANUAL"];for(let i=0;i<r.length;i++){const n=128+i*36;d.fillRect(28,n+13,320,1),d.fillText(r[i],29,n),d.strokeStyle="#515249",d.strokeRect(308,n-13,16,16),(i===0||i===1)&&(d.strokeStyle="#194057",d.lineWidth=3,d.beginPath(),d.moveTo(307,n-9),d.lineTo(315,n+2),d.lineTo(337,n-18),d.stroke()),d.lineWidth=1}d.font="italic 21px Georgia, serif",d.fillStyle="#25415c",d.fillText("Check return pressure",36,402),d.fillText("before the bank",39,431),d.fillStyle="#262522";for(let i=0;i<35;i++)d.fillRect(32+i*3.17,464,1+i%2,21);d.font="13px Menlo, monospace",d.fillText("REV 02  •  17 041",204,483)});Ae(e,t,s)(-.213,.877,-3.431,[-1.44,-.124,-.091],()=>{e.box(0,0,-.009,.183,.252,.016,2565923),t.box(0,0,0,.169,.237,.006,9145992),t.box(-.002,0,.004,.151,.211,.003,12433318,[0,0,.034]),s.face([j(-.073,-.105,.006),j(.073,-.105,.006),j(.073,.105,.006),j(-.073,.105,.006)],16777215,[[0,0],[1,0],[1,1],[0,1]]),t.box(0,.105,.011,.084,.021,.011,3355181),t.box(0,.101,.017,.081,.007,.003,10066059),t.tube(.083,-.018,.014,.006,.181,3421749,10,[Math.PI/2,0,0]);for(const d of[.051,-.086])t.box(.083,d,.015,.018,.012,.019,7960949);for(const d of[-.031,.031])t.tube(d,.109,.018,.0035,.004,11775900,9)}),s.mesh(a,o.label(f,!0),!1)}function z2(t,e,a,o,s){const f=new t0(.293,9134),d=8484705,m=6643017,l=3749934,r=3157801;for(const i of[-1,1]){o.box(.235*i,.572,-3.924,.18,.077,.201,4540232,[-.29,0,0]);for(let g=0;g<6;g++)o.box(.235*i,.611+g*.0081,-3.857-.024*g,.165,.012,.013,1513752);a.box(.23*i,.568,-3.827,.154,.044,.248,r),ro(f,[[.229*i,.59,-3.854,.058,.037],[.221*i,.62,-3.739,.079,.054],[.226*i,.68,-3.641,.09,.066],[.224*i,.731,-3.568,.101,.089],[.211*i,.739,-3.486,.105,.105],[.193*i,.732,-3.292,.123,.106],[.157*i,.704,-3.097,.139,.123],[.143*i,.696,-2.905,.141,.119]],d,1279+i*11,.009,83,42);for(const g of[-3.49,-3.333]){const y=i*(g<-3.4?.208:.197);f.barrel(y,.732,[[g-.023,.111,.112],[g-.019,.118,.117],[g+.019,.119,.117],[g+.023,.113,.114]],m,30),o.box(y+.099*i,.806,g,.033,.013,.049,9012342,[0,0,-i*.641]),o.box(y+.099*i,.812,g,.026,.009,.039,r,[0,0,-i*.641])}const n=[[i*.044,.774,-3.139],[i*.123,.844,-3.185],[i*.207,.858,-3.217],[i*.279,.831,-3.251],[i*.342,.77,-3.279],[i*.388,.638,-3.301]],c=new Ot(n.map(g=>j(...g))),h=[-.03,.03].map(g=>c.getSpacedPoints(24).map(y=>y.add(j(0,.003,g))));f.surface(i>0?h.slice().reverse():h,3816244,!1,!1,.49);for(const g of h)f.hose(g.map(y=>y.toArray()),.0023,6973266,6,27);o.at(i*.205,.866,-3.214,[0,i*.38,0],()=>{for(const g of[-1,1])o.box(.034*g,0,0,.008,.013,.079,10264214),o.box(0,.001,.035*g,.065,.013,.009,8619135);o.box(0,-.004,0,.011,.012,.066,12829615)});const u=[[-.073,-.162],[-.097,-.093],[-.102,.013],[-.079,.096]];for(let g=0;g<3;g++)f.hose(u.map(([y,w],b)=>[i*(.211-y+.002*g),.719+.01*g+(b-1)*.006,-3.461+w]),g===1?.00391:.00192,g===1?9799792:5852992,6,12);const v=new Ot([j(.488*i,.637,-3.75),j(.431*i,.747,-3.587),j(.39*i,.767,-3.38),j(.375*i,.704,-3.231),j(.331*i,.787,-3.067),j(.304*i,.971,-2.939)]);a.hose(v.points.map(g=>g.toArray()),.017,l,9,42);const p=j(0,0,1);for(let g=0;g<65;g++){const y=(g+.41)/65,w=v.getPointAt(y),b=new k0().setFromUnitVectors(p,v.getTangentAt(y));o.tube(...w.toArray(),g%25?.0198:.021,g%25?.007:.017,g%25?3487023:8420975,10,b)}}return S2(o,a,t,s),w2(e,s,ro),f.mesh(t,s.suit),M2(t,e,s,ro)}function A2(t,e){const a=new t0(.21,940),o=new t0(.19,23),s=new t0(.41,768),f=new t0(.3,38),d=new D0,m=new D0,l=1908768,r=3750970,i=9536099,n=13748917,c=6579279,h=11577495,u=11570260;t.add(d),d.add(m),m.position.set(0,1.462,-3.025);function v(x,S,k,T=28){const C=S.map(([E,q,V,U,L=0])=>Array.from({length:T},(_,B)=>{const D=B*J/T;return j(q*Math.sin(D),E,L+Math.cos(D)*(Math.cos(D)>0?V:U))}));x.surface(C,k,!0,!0,.34)}v(a,[[.72,.199,.132,.12,-2.925],[.91,.23,.17,.167,-2.952],[1.093,.257,.191,.191,-2.94],[1.156,.26,.162,.17,-2.94],[1.207,.244,.144,.15,-2.945],[1.238,.195,.144,.122,-2.954],[1.275,.121,.12,.109,-2.965],[1.362,.116,.113,.109,-2.983]],n),v(a,[[1.151,.218,.182,.194,-2.959],[1.176,.244,.193,.201,-2.96],[1.205,.231,.196,.201,-2.969],[1.233,.221,.185,.196,-2.978],[1.256,.187,.172,.18,-2.983],[1.268,.174,.155,.159,-2.986]],(x,S)=>x===0||x===4?8420460:S===10&&x>1?10962727:n,44),v(o,[[1.234,.195,.168,.177,-2.978],[1.247,.201,.184,.184,-2.978],[1.252,.202,.185,.188,-2.978],[1.257,.202,.185,.188,-2.978],[1.263,.193,.175,.18,-2.978],[1.269,.196,.177,.18,-2.978],[1.278,.181,.167,.172,-2.978],[1.282,.172,.156,.15,-2.978]],x=>[r,h,11697220,6579812,l,9142893,r][x],48),v(o,[[1.252,.134,.127,.13,-2.964],[1.264,.148,.143,.149,-2.967],[1.294,.139,.133,.135,-2.978],[1.31,.127,.128,.131,-2.985],[1.374,.12,.117,.116,-2.99]],3487026);for(const x of[-1,1]){const S=(U,L,_)=>[U*x,L,_],k=x===1?[.392,.972,-3.015]:[-.356,.903,-2.995];ro(a,[[...S(.169,1.176,-2.953),.088,.09],[...S(.216,1.17,-2.957),.109,.116],[...S(.252,1.149,-2.965),.126,.135],[...S(.298,1.104,-2.968),.125,.129],[...S(.324,1.054,-2.978),.118,.117],[...k,.094,.096],[k[0],k[1]-.04,k[2]-.03,.072,.073]],U=>U<31?n:U===31?9143927:U<37?x===1?10303523:6317156:U===37?9733232:12366751,942+83*x,.01,55,37);const T=[S(.144,.835,-3.138),S(.154,1.067,-3.146),S(.169,1.14,-3.158),S(.186,1.213,-3.137),S(.209,1.264,-3.058),S(.222,1.28,-2.967),S(.225,1.256,-2.875),S(.209,1.198,-2.71)],C=new Ot(T.map(U=>j(...U))),E=C.getSpacedPoints(39),q=(U,L,_)=>{const B=C.getTangentAt(U/39);return E[U].clone().add(j(L,B.z*_,-B.y*_))},V=E.map((U,L)=>[[-.037,0],[-.037,-.006],[.037,-.006],[.037,.002],[.034,.005],[.024,.005],[.022,.007],[-.022,.007],[-.024,.005],[-.034,.005]].map(([_,B])=>q(L,_,B)));a.surface(V,(U,L)=>L===3||L===9?11773063:U===20||U===21?5590590:i,!0,!0,.974);for(const U of[-1,1]){o.hose(E.map((L,_)=>q(_,.031*U,.005).toArray()),.0012,13419684,5,34);for(let L=13;L<26;L++)o.beam(q(L,.027*U,.006).toArray(),q(L,.027*U,.006).lerp(q(L+1,.027*U,.006),.52).toArray(),.0014,4472107)}ro(a,[S(.195,.967,-3.091).concat([.084,.039]),S(.193,1.11,-3.106).concat([.087,.049]),S(.213,1.197,-3.068).concat([.077,.062]),S(.234,1.219,-2.977).concat([.066,.067])],4671803,29+x,.006,24,16),o.at(x*.174,1.161,-3.164,[-.29,0,-.168*x],()=>{for(const U of[-.044,.044])o.box(U,0,0,.009,.089,.021,h);for(const U of[-.043,.043])o.box(0,U,0,.089,.009,.019,h);o.tube(0,0,-.009,.011,.09,u,12,[0,Math.PI/2,0]),o.box(0,.016,-.018,.076,.026,.011,3683892)}),o.hose([S(.123,1.23,-2.973),S(.12,1.182,-3.101),S(.096,1.07,-3.153),S(.075,.92,-3.132)],.016,r,9,15)}ro(a,[[-.351,.906,-3.004,.091,.099],[-.375,.924,-3.166,.09,.092],[-.411,.943,-3.308,.079,.076],[-.424,.962,-3.42,.056,.063]],c,915,.008,30,19),ro(a,[[-.424,.963,-3.393,.062,.062],[-.427,.967,-3.486,.067,.068],[-.424,.917,-3.539,.049,.043]],l,111,.004,15,16),o.at(-.076,.987,-3.158,[-.276,0,.117],()=>{o.fair([[-.055,.042,-.057,.051],[-.046,.058,-.071,.059],[-.016,.062,-.078,.062],[.041,.071,-.079,.069]],3751739,.53,16),o.barrel(0,0,[[-.068,.031],[-.061,.038],[-.055,.039],[-.052,.046],[-.047,.046],[-.042,.043]],x=>x===1?u:x===3?h:l,20,!0);for(const x of[-1,1])for(const S of[-1,1])o.tube(.038*x,.042*S,-.057,.004,.01,h,9);o.box(.016,-.061,-.054,.05,.009,.009,13326383)}),o.at(.074,1.027,-3.119,[-.103,-.105,.074],()=>{a.fair([[-.04,.052,-.083,.051],[-.035,.065,-.087,.057],[.012,.069,-.093,.059]],12367523,.31,20,2);for(const x of[-.054,.054])o.box(x,-.011,-.042,.004,.127,.003,8681574);o.box(0,.031,-.043,.107,.021,.007,6512210);for(let x=0;x<23;x++)o.box(-.047+x*.0042,.031,-.046,.0025,.008,.002,h);o.box(.024,.018,-.053,.014,.035,.006,8746583,[.19,0,-.217]),o.box(-.01,-.018,-.043,.067,.028,.003,2705502);for(let x=0;x<4;x++)o.box(-.033+x*.009,-.018,-.045,.004,.018,.001,n,[0,0,.34]);o.box(.013,-.018,-.045,.009,.018,.001,12338726)}),a.mesh(d,e.suit),o.mesh(d,e.trim),k2(s,f);const p=new Ot([[0,-.124,-.268],[.002,-.149,-.298],[-.014,-.226,-.312],[-.053,-.308,-.312],[-.089,-.376,-.293],[-.092,-.441,-.253],[-.076,-.456,-.186]].map(x=>j(...x))),g=p.computeFrenetFrames(144,!1),y=p.getSpacedPoints(144),w=y.map((x,S)=>Array.from({length:18},(k,T)=>{const C=T*J/18,E=[.025,.028,.028,.025][S%4];return x.clone().addScaledVector(g.normals[S],Math.cos(C)*E).addScaledVector(g.binormals[S],Math.sin(C)*E)})),b=s.p.length/3;s.surface(w,x=>x<14?r:x%4===1?5855574:3092783,!1,!0);const M=x=>y.filter((S,k)=>k%6===0).map((S,k)=>S.clone().addScaledVector(g.normals[k*6],x*.028).addScaledVector(g.binormals[k*6],-.006).toArray());s.hose(M(1),.0043,2302237,8,38);for(const x of[33,75,116]){const S=p.getTangentAt(x/144);s.tube(...y[x].toArray(),.0305,.012,x===75?8552564:2434853,18,new k0().setFromUnitVectors(j(0,0,1),S))}const A=s.mesh(m,e.helmet),R=T2(A.geometry,b);return f.mesh(m,e.visor),{helmet:m,animate:z};function z(x,S,k){if(d.visible=k<.888,!d.visible)return;m.position.y=1.462+.0035*Math.sin(S*1.573)-.011*x.vector.y;const T=Math.sin(S*.524+.55+.39*Math.sin(S*.183)),C=T*n0.smoothstep(Math.abs(T),.54,.963);m.rotation.set(-.057+.065*Math.cos(S*.685)+.117*x.spin.x,.231*C+.031*Math.sin(S*.75)+.28*x.spin.y,-.031*Math.cos(S*.437)+.047*x.spin.z,"YXZ"),R(m)}}function T2(t,e){const{position:a,normal:o}=t.attributes,s=new k0,f=j(),d=j(),m=a.array.slice(e*3),l=o.array.slice(e*3),r=new Float32Array(m.length/3);for(let i=0;i<r.length;i++)r[i]=n0.smoothstep(-m[i*3+1],.215,.413);for(const i of[a,o])i.setUsage(Ve);return i=>{s.copy(i.quaternion).invert();const n=1.462-i.position.y;for(let c=0,h=0;c<r.length;c++,h+=3){const u=r[c];if(u){f.fromArray(m,h),f.y+=n,f.applyQuaternion(s),d.fromArray(l,h).applyQuaternion(s);for(let v=0;v<3;v++)a.array[3*e+h+v]=m[h+v]*(1-u)+f.getComponent(v)*u,o.array[3*e+h+v]=l[h+v]*(1-u)+d.getComponent(v)*u}}for(const c of[a,o])c.clearUpdateRanges(),c.addUpdateRange(3*e,m.length),c.needsUpdate=!0}}function R2(){const t=new t0,e=ut(2048,1024,()=>{}),a=e.image.getContext("2d");a.textAlign="center",a.textBaseline="middle";const o=d0(38012),s=new Map,f=(i,n,c,h,u,v,p,g,y,w)=>{const b=v/2048,M=1-(p+y)/1024,A=b+g/2048,R=M+y/1024;t.face([j(i-h/2,n-u/2,c),j(i+h/2,n-u/2,c),j(i+h/2,n+u/2,c),j(i-h/2,n+u/2,c)],new ge(w,w,w),[[b,M],[A,M],[A,R],[b,R]])};function d(i,n,c,h,u,v,p="#f4f2dd",g=.41){const y=i+p;if(!s.has(y)){const M=s.size;if(M>=80)throw new Error("Instrument atlas is full");const A=M%10*204,R=Math.floor(M/10)*64;s.set(y,[A,R]),a.save(),a.translate(A+102,R+34),a.font="600 52px Helvetica Neue, Arial",a.fillStyle=p,a.scale(191/a.measureText(i).width,1),a.fillText(i,0,0),a.restore()}const[w,b]=s.get(y);f(n,c,h,u,v,w,b,204,64,g)}const m=["CABIN","FLOW","MAIN","ELECT"];for(const[i,n]of m.entries()){a.save(),a.translate(256+i*512,768);const c=a.createRadialGradient(-75,-146,18,0,0,239);c.addColorStop(0,"#35414a"),c.addColorStop(1,"#101416"),a.fillStyle=c,a.beginPath(),a.arc(0,0,252,0,J),a.fill();const h=(u,v,p,g,y)=>{a.save(),a.rotate(u),a.fillStyle=g,a.fillRect(-y*.5,-p,y,p-v),a.restore()};for(let u=0;u<51;u++){const v=(u/50-.5)*4.93;h(v,u%5?199:180,220,u>=45?"#f1a952":"#d6e0d3",u%5?3.5:7),u%5===0&&(a.fillStyle="#e2e5d9",a.font="bold 33px Arial",a.fillText(String(u/5),Math.sin(v)*155,-Math.cos(v)*155))}a.font="bold 32px Helvetica",a.fillText(n,0,74),a.font="25px Menlo",a.fillText(["kPa","L/M","BAR","V DC"][i],0,114),a.fillStyle="#202522",a.fillRect(-87,145,174,41),a.font="bold 29px Menlo",a.fillStyle="#fed193",a.fillText(["101.3","006.2","8.92","28.53"][i],0,167),h([.68,-.51,1.24,-.16][i],-34,189,"#fff3c7",10),a.beginPath(),a.arc(0,0,24,0,J),a.fillStyle="#787b76",a.fill(),a.beginPath(),a.arc(0,0,17,0,J),a.fillStyle="#1b1e22",a.fill(),a.restore()}for(let i=0;i<1570;i++)a.clearRect(o(0,2048),o(512,1024),o(.51,3.88),o(.13,2.65));function l(i,n,c,h,u){f(i,n,c,h,h,u*512,512,512,512,.59)}function r(i){t.mesh(i,new Ya({map:e,vertexColors:!0,alphaTest:.28,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),!1)}return{mark:d,dial:l,finish:r,cards:t}}function C2(t,e){return new S0({uniforms:{...e.reading?.uniforms,panel:{value:t},inside:{value:null},seat:{value:new O0},environment:e.probe,noise:e.noise},vertexShader:`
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
    }`})}function D2(t,e,a,o){const s=new t0,f=[[-.151,0],[.151,0],[.187,.041],[.201,.35],[.191,.389],[.153,.427],[-.153,.427],[-.191,.389],[-.201,.35],[-.187,.041]];s.face(f.map(([l,r])=>j(l,1.178+r,-4.18-.257*r)),16777215,f.map(([l,r])=>[.5+l/.407,r/.427]));const d=new S0({transparent:!0,depthWrite:!1,side:Wt,uniforms:{flightData:{value:e},environment:a,noise:o},vertexShader:`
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
    }`}),m=s.mesh(t,d,!1);m.renderOrder=8}const ee=1316891,w0=4343369,f0=658448,_e=7829877,$o=12433571,to=10766101,Ws=a0(4057522,2.2),wa=a0(16746019,1.7),E2=a0(11919341,1.5),te="#9ed6b0",H0="#dbf3dc",we="#ffbd74",Go="#92eda0",Pe="#739c85",R0=j(),oo=new k0;function P2(){const t=ut(2048,384,()=>{});t.anisotropy=1,t.minFilter=J1,t.generateMipmaps=!0;const e=t.image.getContext("2d"),a=(l,r,i,n=24,c=te,h="left")=>{e.fillStyle=c,e.font="bold "+n+"px Menlo, monospace",e.textAlign=h,e.fillText(l,r,i)},o=(l,r,i,n,c=Pe,h=2)=>{e.strokeStyle=c,e.lineWidth=h,e.beginPath(),e.moveTo(l,r),e.lineTo(i,n),e.stroke()},s=(l,r,i,n,c,h,u=2)=>{e.beginPath(),e.strokeStyle=h,e.lineWidth=u,e.arc(l,r,i,n,c),e.stroke()},f=(l,r,i,n,c)=>{e.fillStyle=c,e.fillRect(l,r,i,n)},d=n1();function m(l,r,i){oo.copy(l.orientation).invert();const n=l.velocity.length(),c=l.throttle,h=R0.copy(l.up).negate().applyQuaternion(oo),u=Math.atan2(h.x,-h.y),v=Math.asin(V0(h.z,-1,1));e.fillStyle="#020609",e.fillRect(0,0,1536,384);const p=l.boost>.16,{right:g,ahead:y}=s1(l.position,d);R0.set(0,0,-1).applyQuaternion(l.orientation);const w=(360+Math.atan2(R0.dot(g),R0.dot(y))*360/J)%360,b=Math.round(w)%360,M=(L,_,B,D=23,F=te)=>a(L,_,B,D,F,"center"),A=(L,_,B,D,F,P=2)=>{e.lineWidth=P,e.strokeStyle=F,e.strokeRect(L,_,B,D)};for(const[L,_]of["ENG","FUEL","ELEC","HYD","ECS"].entries())M(_,76+L*90,30,20,L?Pe:H0),L||A(42,8,68,28,te);const R=["N1 %","EGT K","FLOW","THR %"];for(let L=0;L<4;L++)M(R[L],256,145+54*L,21,te);for(let L=0;L<2;L++){const _=129+254*L,B=V0(.33+c*.48+.006*Math.sin(r*3+L*13),0,1),D=472+c*141+L*4,F=[(B*100).toFixed(1),D.toFixed(0),(c*7.31+.42+.03*L).toFixed(2),Math.round(100*V0(c,0,1))],P=-3.31,I=.169;s(_,142,76,P,I,te,2.2);for(let O=0;O<=20;O++){const G=P+O*(I-P)/20,K=Math.cos(G),$=Math.sin(G),N=O%5?80:88;o(_+70*K,142+70*$,_+N*K,142+N*$,O>=19?we:H0,O%5?2:3)}const W=P+B*(I-P);o(_+43*Math.cos(W),142+43*Math.sin(W),_+86*Math.cos(W),142+86*Math.sin(W),H0,5),M(L?"R":"L",_+(L?103:-103),103,22);for(let O=0;O<4;O++){const G=145+O*54;if(M(F[O],_,G,O?29:35,O===3&&p?we:H0),O>0){const K=[0,D/760,(c*7.31+.42)/12,c/1.37][O],$=_+(L?65:-65);o($,G-31,$,G+4,Pe,3);const N=G+3-33*K;o($-9,N,$+9,N,te,4)}}}o(23,329,489,329,Pe,1.6),M(p?"AUG":"MIL",72,361,22,p?we:Go),M("L   SYNC   R",256,361,22),M("TEST",437,361,20,Pe),e.save(),e.translate(512,0),e.save(),e.beginPath(),e.arc(256,181,145,0,J),e.clip(),e.translate(256,181),e.rotate(u),f(-320,-372,640,744,"#27526c");const z=v*177.62;f(-312,z,624,440,"#624636"),o(-248,z,248,z,H0,3);for(let L=-8;L<=8;L++){const _=L%2?25:47;if(L!==0){for(const B of[-1,1])o(B*14,z+L*31,B*(_+14),z+L*31,te,2);L%2===0&&a(Math.abs(L)*10,74,z+L*31+5,19,H0)}}e.restore(),s(256,181,145,0,J,Pe,2.3);for(let L=0;L<21;L++){const _=-2.52+L*.094;o(256+146*Math.cos(_),184+146*Math.sin(_),256+(L%5?155:164)*Math.cos(_),184+(L%5?155:164)*Math.sin(_),H0,3)}o(182,181,227,181,we,6),o(285,181,330,181,we,6),o(227,181,256,196,we,5),o(285,181,256,196,we,5),f(3,126,115,85,"#0b181e"),a(Math.round(n).toString().padStart(3,"0"),60,173,n>999?39:48,H0,"center"),a("M/S",60,200,20,te,"center"),a("VEL",15,40,23,te),a("ATT",494,40,23,te,"right"),a(Math.round(u*180/Math.PI)+"°",458,178,31,H0,"center"),a("BANK",458,203,18,Pe,"center");const x=l.assist&&!l.drifting,S=l.airbrake?"BRAKE":l.drifting?"DRIFT":l.jet?"JET":"SPACE";if(a(l.battle?S:x?"ASSIST":"DRIFT",12,362,23,x&&!l.airbrake?Go:we),a("INERTIAL",495,362,23,Pe,"right"),e.restore(),e.save(),e.translate(1024,0),l.travel>.56){const L=l.clearance,_=L<9500?Math.round(L):(L*.001).toFixed(2);M("R ALT",83,33,21,L<60?we:H0),M("V/S",248,33,22,H0),M(l.guided?"AUTO":"MAN",406,33,21,l.guided?Go:we),e.save(),e.beginPath(),e.rect(7,52,238,261),e.clip();const B=L<500?10:L<9500?100:1e3;for(let P=-6;P<=6;P++){const I=(Math.floor(L/B)+P)*B;if(I<0)continue;const W=183+(L-I)/B*30;o(162,W,I%(B*2)?146:125,W,te,2),I%(B*2)||a(String(I/B*B),119,W+8,21,te,"right")}o(162,45,162,315,te,2),e.restore(),f(15,159,164,49,"#07110d"),A(15,159,164,49,H0,2.5),M(_,96,195,36,L<60?we:H0),M(L<9500?"M":"KM",203,192,20,te);const D=l.downrate===0?10:10**Math.ceil(Math.log10(Math.max(10,Math.abs(l.downrate))));for(let P=-6;P<=6;P++)o(P%3?278:264,183+P*19,289,183+P*19,te,2.4);const F=183+Math.min(1,Math.max(-1,l.downrate/D))*114;o(289,69,289,297,Pe,2.2),o(292,F,324,F,H0,4.3),M("+"+D,404,80,22),M(-D,404,305,22),M(Math.round(-l.downrate),405,182,36,H0),M("M/S",405,207,20),o(23,327,489,327,Pe,1.7),M("DRAG "+Math.round(l.drag)+" M/S²",132,360,21),M("HEAT "+Math.round(l.heat*100)+"%",385,360,22,l.heat>.66?we:te)}else{a(l.battle?"FLT   REL":"NAV   REL",16,37,23,H0),a(l.battle?"1.6 KM":"4.0 KM",492,37,22,te,"right"),o(16,54,492,54),e.translate(256,216),e.scale(1,.74);for(const L of[56,116,186])s(0,0,L,0,J,"#628c73",2);for(let L=0;L<32;L++){let _=L*J/32,B=L%4?177:136;o(B*Math.sin(_),B*Math.cos(_),188*Math.sin(_),188*Math.cos(_),Pe,2)}if(o(-201,0,201,0),o(0,-206,0,206),l.battle){const L=i.pilot;oo.copy(L.q).invert();for(const _ of i.craft){if(_.death||(R0.copy(_.p).sub(L.p).applyQuaternion(oo).multiplyScalar(.116),R0.length()>184))continue;const B=R0.z-.33*R0.y,D=_.side?we:Go;_===i.target&&s(R0.x,B,12,0,J,H0,2.9),_.side?(o(R0.x-4,B+4,R0.x,B-4,D,3),o(R0.x,B-4,R0.x+4,B+4,D,3)):f(R0.x-2.5,B-2.5,5,5,D)}oo.copy(l.orientation).invert()}else for(const L of i){if(R0.copy(L.position).sub(l.position).applyQuaternion(oo).multiplyScalar(.046),R0.length()>185)continue;const _=R0.z-R0.y*.42;o(R0.x,R0.z,R0.x,_,Pe),f(R0.x-5,_-5,10,10,L.isTraffic?Go:H0)}o(-10,10,0,-13,H0,3),o(0,-13,10,10,H0,3),o(-10,10,10,10,H0,3)}e.restore();for(let L=0;L<384;L+=4)f(0,L,1536,1,"#01090742");e.save(),e.translate(1536,0),e.clearRect(0,0,512,384),e.globalAlpha=.89;const k="#9afdb6";a(String(Math.round(n)).padStart(3,"0"),76,177,25,k,"center"),a("M/S",76,198,16,k,"center"),a(l.battle?Math.ceil(i.shield)+"%":l.travel>.5?l.clearance>9999?(l.clearance/1e3).toFixed(1):Math.round(l.clearance):l.assist?"AUG":"MAN",433,177,22,k,"center"),l.battle?a("SHD",433,198,16,k,"center"):l.travel>.5&&a(l.clearance>9999?"KM":"AGL",433,198,16,k,"center");for(const L of[36,391])e.lineWidth=1.9,e.strokeStyle=k,e.strokeRect(L,147,84,42);const T=Math.floor(w/5)*5;for(let L=-2;L<=3;L++){const _=T+L*5,B=256+Math.tan((_-w)*J/360)*1418.24;B<48||B>464||(o(B,32,B,_%10===0?50:42,k,2.25),_%10===0&&M(String((_+360)%360/10).padStart(2,"0"),B,26,21,k))}o(247,54,256,44,k,2),o(265,54,256,44,k,2),e.save(),e.beginPath(),e.rect(128,58,256,166),e.clip(),e.translate(256,105),e.scale(1418.24/1121.28,1),e.rotate(u);for(let L=-18;L<=18;L++){const _=v-L*J/72;if(Math.abs(_)>.149)continue;const B=Math.tan(_)*1121.28,D=L===0?114:70;for(const F of[-1,1])L<0?(o(F*33,B,F*45,B,k,2.2),o(F*54,B,F*D,B,k,2.2)):o(F*33,B,F*D,B,k,2.2),L!==0&&(o(F*D,B,F*D,B+(L<0?-9:9),k,2.3),M(Math.abs(L*5),F*88,B+6,15,k))}e.restore(),R0.copy(l.velocity).applyQuaternion(oo);const C=n>2?V0(1418.24*R0.x/Math.max(.1,-R0.z),-179,179):0,E=n>2?V0(-1121.28*R0.y/Math.max(.1,-R0.z),-33,88):0;e.translate(256+C,105+E),s(0,0,10,0,J,k,2.5),o(-29,0,-10,0,k,2.45),o(29,0,10,0,k,2.45),o(0,-10,0,-19,k,2.45),e.restore();const q=l.battle?"MANUAL":l.guided?"GUIDE":x?"ASSIST":"INERT",V=l.altitude,U=["HDG "+String(b).padStart(3,"0")+"°",V<9999?"ALT "+Math.round(V)+"M":"ALT "+(V*.001).toFixed(1)+"K",q];for(let L=0;L<3;L++){const _=238+48*L;f(1540,_-3,504,48,"#091513"),e.save(),e.translate(2005,_+35),e.scale(1.481,1),a(U[L],0,0,43,L===2?"#82e7bd":"#b4ffd4","right"),e.restore();for(let B=0;B<4;B++)f(1553+B*13,_+9,8,21,B<=L?"#69b592":"#214639");for(let B=0;B<48;B+=3)f(1544,_-2+B,496,1,"#01181425")}t.needsUpdate=!0}return{tex:t,update:m}}function q2(t,e){const a=new D0;t.add(a);const o=new t0(1.85),s=new t0(1.12),f=new t0,d=new t0,m=b2(a,e),l=R2(),r=Ae(o,s,f,d,l.cards),i=P2(),n=(D,F,P,I,W,O,G)=>{d.face([j(D-I/2,F-W/2,P),j(D+I/2,F-W/2,P),j(D+I/2,F+W/2,P),j(D-I/2,F+W/2,P)],16777215,[[O,0],[G,0],[G,1],[O,1]])};function c(D,F,P,I=.006){s.barrel(D,F,[[P-.006,I*1.14],[P+.001,I*1.1],[P+.004,I*.84]],_e,10,!0),s.box(D,F,P+.004,I*1.43,.0018,.001,f0,[0,0,Math.sin(273*D+135*F+267*P)*1.49])}const h=8948098,u=1645600,v=12170920,p=14661463,g=5593426,y="#f6d690";function w(D,F,P,I=.016,W=h,O=.44){s.barrel(D,F,[[P-.002,I*1.21],[P+.004,I*1.17],[P+.009,I*.91]],w0,14,!0),s.lathe(D,F,[[P+.005,I*.85],[P+.008,I],[P+.025,I],[P+.028,I*.851]],(G,K)=>K%2?W:_e,18),o.tube(D,F,P+.029,I*.79,.005,ee,18),s.box(D,F,P+.032,.003,I*1.26,.002,$o,[0,0,O])}function b(D,F,P,I,W){s.barrel(D,F,[[P-.023,I*1.08],[P+.003,I*1.1],[P+.012,I],[P+.014,I*.91],[P+.003,I*.892]],w0,26),o.tube(D,F,P,I*.887,.005,f0,28),l.dial(D,F,P+.004,I*1.81,W)}function M(D,F,P,I,W,O,G){r(F,P,I,[D===1?-.372:-.237,W,0],()=>{const K=O/2,$=G/2;if(o.hull([[-.116,K+.059,-$-.06,$+.062,.234],[.006,K+.061,-$-.061,$+.061,.23],[.018,K+.054,-$-.054,$+.054,.219]],D===2?3160380:ee),o.hull([[.017,K+.016,-$-.015,$+.015,.106],[.032,K+.01,-$-.01,$+.01,.09]],f0),n(0,0,.0327,O,G,D/4,(D+1)/4),D===1)for(let N of[-1,1]){const Z=N*(K+.033);s.hull([[.016,.033,-$-.019,$+.017,.14,Z],[.021,.031,-$-.015,$+.016,.143,Z],[.023,.029,-$-.013,$+.015,.17,Z]],N===1?12239038:10463913),o.hull([[.022,.022,-$+.01,$-.01,.28,Z],[.027,.021,-$+.011,$-.011,.25,Z]],u),s.hull([[.017,.045,$-.02,$+.045,.21,Z-N*.009],[.024,.044,$-.017,$+.043,.235,Z-N*.009]],N===1?13685961:11120554),s.beam([Z+N*.029,$-.057,.026],[Z-N*.039,$+.043,.026],.0064,8751235,.004);for(let s0 of[$+.024,-$-.001])c(Z+N*.017,s0,.025,.0058);w(Z-N*.016,$+.026,.031,.0128,h,.51*N),N===1&&l.mark("ADI",Z-.038,$+.027,.0245,.026,.011,"#272e32",.71)}for(const N of[-1,1]){const Z=D===1?9605514:6842728;s.box(0,N*($+.0023),.03366,O+.006,.0036,.0038,Z,[N*.231,0,0]),s.box(N*(K+.0016),0,.03311,.0031,G,.0031,Z,[0,N*.249,0]);for(const s0 of[-1,1]){const o0=(K+.0071)*N,x0=($-.021)*s0;s.box(o0,x0,.0343,.0148,.023,.004,5000519,[0,N*.22,0]),s.box(o0-N*.006,x0,.0361,.0033,.019,.0031,9672591),c(o0+N*.0022,x0,.0352,.0034)}for(let s0=-2;s0<2;s0++)s.box(N*(K+.0315),(s0+.5)*G*.182,.0246,.024,.0023,.0098,5526611),s.box((s0+.5)*O*.176,N*($+.033),.0247,.0024,.025,.0086,4343367)}for(const N of[-1,1]){for(let Z=-2;Z<=2;Z++){const s0=(K+.031)*N,o0=Z*G*.182;o.box(s0,o0,.025,.031,.032,.016,f0);const x0=D===1?[3158838,2369320,3421749,3027247,2172201]:[15263708,10463145,13288885,15526876,11977669],H=D===1?"#f4f2dd":"#1d2430";s.hull([[.032,.0139,o0-.014,o0+.014,.19,s0],[.041,.0131,o0-.0136,o0+.0136,.19,s0],[.043,.0117,o0-.0123,o0+.0123,.17,s0]],(X,e0)=>X===0&&e0!==-1?6776934:x0[(Z+2+D)%5]),s.tube(s0,o0,.0431,.0063,8e-4,D===1?3949124:8554633,10),s.tube(s0,o0,.04348,.0055,31e-5,x0[(Z+3+D)%5],10),l.mark(String(Z+3),s0,o0,.04372,.0067,.0098,H,.52);const Y=Z*O*.176;o.box(Y,($+.033)*N,.024,.031,.032,.016,f0);const Q=($+.033)*N;s.hull([[.031,.0132,Q-.013,Q+.013,.25,Y],[.041,.0128,Q-.0125,Q+.0125,.24,Y],[.043,.011,Q-.011,Q+.011,.19,Y]],(X,e0)=>X===0&&e0!==-1?7105893:x0[(2-Z+D)%5]),l.mark(String(Z+3),Y,Q,.04375,.0085,.013,H,.52),s.box(Y,Q+.009*N,.0438,.011,.0013,65e-5,A),Z===0&&s.box(Y,Q-.009*N,.0438,.006,.001,65e-5,A)}for(const Z of[-1,1])c((K+.044)*N,($+.006)*Z,.024,.0048);D!==1&&(w(N*(K+.014),-$-.033,.024,.014,_e,N*.277),w(N*(K+.006),$+.027,.021,.009,v,N*.8),l.mark(N<0?"BRT":"CONT",N*(K-.006),-$-.011,.037,.043,.011),l.mark(N<0?"DAY":"AUTO",N*(K-.002),$+.046,.036,.04,.011))}})}const A=3422003;o.box(0,.46,-3.61,1.68,.168,2.64,f0),o.box(0,.613,-4.217,1.09,.09,.312,u),o.box(0,.704,-4.414,1.504,.342,.438,w0),o.box(0,.921,-4.412,1.423,.246,.323,ee),o.fair([[-4.32,.221,.419,1.13],[-4.148,.212,.411,1.166],[-4.013,.208,.42,1.147],[-3.974,.189,.436,.877],[-3.912,.17,.438,.516]],2369835,.27,16,2),M(1,0,.75,-3.856,0,.246,.187),r(0,1.045,-3.917,[-.178,0,0],()=>{o.fair([[-.341,.212,-.108,.144],[-.236,.221,-.12,.147],[-.063,.219,-.132,.151],[.021,.218,-.138,.134],[.027,.208,-.135,.122]],2106146,.236,24);for(const D of[-1,1])o.box(.207*D,-.018,.026,.022,.249,.045,1382940),s.box(.204*D,-.022,.051,.009,.217,.008,6512466);o.hull([[-.29,.228,.118,.156,.109],[.019,.229,.115,.148,.137],[.067,.221,.111,.139,.175],[.078,.204,.116,.13,.233]],1052688),s.box(0,.123,.078,.384,.004,.003,6907744);for(const D of[.104,-.118]){s.box(0,D,.024,.381,.017,.01,5527890);for(let F=-5;F<=5;F++)o.box(.029*F,D,.032,.02,.009,.009,f0)}r(0,0,.035,[0,0,0],()=>{o.hull([[-.128,.196,-.091,.094,.098],[.004,.191,-.094,.092,.087]],u),s.box(0,0,.006,.369,.176,.012,12764343),o.box(0,0,.014,.354,.163,.012,ee);for(let D=0;D<2;D++){const F=.026-D*.052;s.box(-.009,F,.021,.273,.0031,.005,9013633),s.box(.141,F,.025,.032,.003,.008,h)}for(let D=0;D<3;D++){const F=.052-.052*D;for(let W=0;W<4;W++){const O=-.107+W*.034;o.box(O,F,.021,.036,.043,.014,f0),s.hull([[.024,.015,F-.017,F+.017,.13,O],[.031,.0145,F-.016,F+.016,.17,O],[.037,.0121,F-.013,F+.013,.2,O]],D===1?3225142:4474949),l.mark(["1","2","3","N","4","5","6","E","7","8","9","0"][W+D*4],O,F,.038,.013,.021)}o.box(.082,F,.028,.14,.043,.021,f0),s.box(.082,F,.0392,.128,.0368,.0031,1909539);const P=1-(237+48*D+42)/384,I=P+42/384;d.face([j(.021,F-.013,.041),j(.143,F-.013,.041),j(.143,F+.013,.041),j(.021,F+.013,.041)],16777215,[[1.004,P],[1.246,P],[1.246,I],[1.004,I]]);for(const W of[-1,1])s.box(.082,F+.015*W,.042,.126,.0041,.007,W>0?u:4737606,[W*.26,0,0]),s.box(.082+.063*W,F,.042,.003,.033,.006,w0,[0,W*.31,0]);s.box(.082,F+.019,.045,.133,.0016,.019,f0,[-.22,0,0]);for(const W of[-1,1])c(.082+.059*W,F-.018,.043,.0016);w(-.15,F,.024,.016,D?g:h,D*.93-.71),c(.158,F,.034,.005)}for(const D of[-1,1])for(const F of[-1,1])c(.178*D,.078*F,.013,.0055);s.tube(0,.096,.028,.007,.343,w0,10,[0,Math.PI/2,0]);for(const D of[-1,1]){s.hull([[.005,.016,-.088,.085,.28,.186*D],[.026,.014,-.079,.081,.25,.186*D]],9147278);for(const F of[-.069,0,.068])s.tube(.186*D,F,.028,.0092,.006,4737346,12),c(.186*D,F,.031,.0061)}})});for(const D of[-1,1]){M(D<0?0:2,.413*D,D<0?.863:.852,-3.997,-D*.426,.254,.247),r(.418*D,.835,-4.102,[-.236,-D*.414,0],()=>{o.hull([[-.23,.209,-.293,.234,.057],[.053,.221,-.29,.245,.084],[.081,.207,-.267,.237,.077]],7502711),s.box(0,-.179,.094,.413,.048,.024,D<0?10132367:8554115)});const F=[[.104,1.214,-4.141],[.225,1.201,-4.096],[.349,1.169,-4.03],[.527,1.126,-3.963],[.64,1.092,-3.915],[.704,1.003,-3.873],[.751,.906,-3.847],[.786,.724,-3.824]],P=[[0,1.195,-3.819],[.136,1.191,-3.82],[.193,1.183,-3.83],[.216,1.175,-3.846],[.238,1.169,-3.901],[.336,1.162,-3.916],[.45,1.133,-3.871],[.557,1.104,-3.831],[.608,1.076,-3.808],[.646,1.021,-3.77],[.707,.935,-3.714],[.725,.821,-3.696]],I=P.map(([H,Y,Q])=>{const X=H<.212?.277:.261,e0=[[-X,.008],[-.09,.003],[-.035,0],[-.012,-.001],[0,-.007],[.006,-.016],[.005,-.026],[-.004,-.034],[-.015,-.036],[-.031,-.029],[-.104,-.02],[-X,-.031]];return(D>0?e0:e0.reverse()).map(([h0,_0])=>j(D*H,Y+_0,Q+h0))});o.surface(I,1644826),o.hose(P.map(([H,Y,Q])=>[D*H,Y-.019,Q+.006]),.0041,3749426,8,52);const W=F.map(([H,Y,Q])=>[D*H,Y,Q]),O=F.map(([H,Y,Q])=>{const X=[[0,0],[-.014,.012],[-.128,.02],[-.281,-.004],[-.406,-.063],[-.338,-.103],[-.162,-.066],[-.021,-.042],[.001,-.028]];return(D<0?X.reverse():X).map(([e0,h0])=>j(D*H,Y+h0,Q+e0))});o.surface(O,u),o.box(D*.48,.989,-4.263,.48,.189,.223,u,[0,-D*.3,-D*.12]),o.hose(W,.014,2369065,10,31),s.hose(W.map(([H,Y,Q])=>[H,Y-.014,Q+.001]),.0036,w0,6,24);const G=W.map(([H,Y,Q])=>[H,Y+.018,Q-.171]);o.hose(G,.012,f0,8,24);for(let H=0;H<6;H++){const[Y,Q,X]=W[H];s.beam([Y,Q+.019,X-.157],[Y,Q+.02,X-.21],.019,w0,.021),c(Y,Q-.009,X+.01,.004)}r(D*.326,1.102,-3.994,[-.151,-D*.324,-D*.18],()=>{o.box(0,0,-.021,.178,.085,.054,f0);for(let H=0;H<4;H++)for(let Y=0;Y<2;Y++){const Q=(H-1.5)*.041,X=(Y-.5)*.036;s.box(Q,X,.009,.039,.032,.009,w0),o.box(Q,X,.016,.035,.027,.008,H===1&&Y===0?4795655:1580321);const e0=(D>0?["ANT","RCS","ALT","OIL","GEN","PWR","COM","LCK"]:["SYNC","BUS","LOX","AIR","CAB","FAN","RES","AUX"])[Y*4+H];l.mark(e0,Q,X,.0208,.03,.013,H===1&&Y===0?y:"#babdb7",H===1&&Y===0?1.24:.155)}}),r(.658*D,.797,-3.794,[-.302,-D*.68,0],()=>{o.hull([[-.081,.099,-.192,.169,.21],[.036,.095,-.189,.156,.26]],ee),s.box(0,0,.038,.172,.301,.012,D<0?6842722:10596532);for(let H=0;H<2;H++){const Y=.069-H*.146,Q=D>0?-.017:0,X=D>0?.046:.06;D<0?o.box(0,Y,.044,.15,.135,.016,f0):s.box(Q,Y+.06,.045,.091,.016,.003,ee),b(Q,Y,.059,X,H+(D>0?2:0));for(let e0 of[-1,1])for(let h0 of[-1,1])c(Q+X*e0,Y+h0*X*.92,D<0?.052:.045,.0044);if(D>0){l.mark(H?"D.C.":"HYD",Q,Y+.06,.047,.037,.013),w(.057,Y+.021,.047,.015,H?g:$o,H?.74:-.37),s.tube(.057,Y-.022,.049,.013,.009,w0,14),s.tube(.057,Y-.022,.057,.009,.013,H?6362115:12567227,16);for(const e0 of[-1,1])c(.07*e0,Y-.061,.047,.004)}}}),D<0&&r(-.57,1.102,-3.987,[-.198,.438,.18],()=>{o.hull([[-.077,.089,-.055,.058,.21],[.002,.083,-.05,.045,.24]],ee),s.box(0,0,.003,.154,.085,.005,5857637),s.box(.027,0,.008,.083,.078,.007,f0),s.barrel(-.038,0,[[.003,.035],[.015,.036],[.019,.033],[.018,.026]],h,24),o.tube(-.038,0,.015,.026,.004,f0,24),s.barrel(-.038,0,[[.017,.023],[.021,.023],[.026,.018],[.028,.009]],13932054,20,!0),s.tube(-.04,.002,.028,.008,.002,16768880,16),w(.026,.004,.011,.021,$o,.65),l.mark("MAP",.028,-.027,.013,.029,.012);for(const H of[-1,1])for(const Y of[-1,1])c(.071*H,.035*Y,.008,.0036)});const K=[[.805,.818,-3.563],[.802,.992,-3.649],[.772,1.09,-3.757],[.719,1.126,-3.92],[.584,1.117,-4.122]];for(let H=0;H<4;H++)o.hose(K.map(([Y,Q,X])=>[D*(Y+.014*H),Q+.009*H,X-.018*H]),.0081,H===1?w0:f0,7,16);r(.727*D,1.005,-3.812,[.084,-D*.626,.022*D],()=>{o.box(0,0,-.036,.088,.185,.052,ee),s.hose([[-.027,-.069,-.02],[-.029,-.068,.026],[-.023,.039,.042],[0,.072,.033],[.025,.059,-.02]],.012,H=>D>0?H<8||H>30?g:u:H>=9&&H<=27&&H%4<2?f0:p,16,38);for(const H of[-1,1])s.tube(H*.026,H*.066,-.013,.019,.017,w0,16);l.mark(D>0?"SEAL":"PULL",0,-.05,-.008,.044,.014,y)}),o.box(.912*D,.867,-3.16,.19,.358,2.107,ee),s.box(.908*D,1.014,-3.24,.064,.053,1.61,w0),o.box(.688*D,.765,-3.087,.342,.235,1.211,w0),o.box(.665*D,.888,-3.12,.277,.019,1.167,f0);const $=D<0?["AIR","CAB","AUX","RCS","SYNC","RES","BUS","FAN","NAV  1","PWR"]:["COM","PWR","ANT","LCK","GEN","AIR","LOX","ALT","OIL","FAN"];for(let H=0;H<10;H++){const Y=-3.641+H*.116-(H<2?.011:0);H>=2&&H<=(D<0?4:6)||(r(D*.677,.903,Y,[-Math.PI/2,0,0],()=>{o.box(0,0,-.011,.259,.11,.022,H%4?ee:u);for(const Q of[-1,1])c(Q*.115,.035,.001,.004);if(l.mark($[H],0,.039,.001,.067,.016,"#babdb7",.49),s.box(0,.026,.001,.211,.0016,.0012,_e),(H+D+2)%4===0){w(-.058,-.009,.003,.027,_e,H*.75),w(.064,-.009,.003,.022,h,-H*.34);for(let Q=0;Q<8;Q++){const X=Q*.571-.276;s.box(-.058+.036*Math.cos(X),-.009+.036*Math.sin(X),.001,.007,.0016,.0018,$o,[0,0,X])}return}for(let Q=0;Q<3;Q++){const X=(Q-1)*.078,e0=-.012;s.tube(X,e0,.004,.021,.008,g,6),s.barrel(X,e0,[[.008,.016],[.014,.014],[.017,.009]],v,12,!0);const h0=(Q*7+H*3+D)%5<2?.33:-.31;s.at(X,e0,.016,[h0,0,.028*D],()=>{s.barrel(0,0,[[0,.005],[.023,.004],[.031,.006],[.042,.007],[.044,.005]],Q===0&&H%3===0?to:h,10,!0)}),(H+Q)%4===0&&f.tube(X,-.041,.002,.004,.004,H%3?Ws:wa,8)}if(H===3||H===7)for(const Q of[-1,1])s.hose([[.027*Q,-.043,0],[.027*Q,-.038,.047],[.027*Q,-.011,.063],[.027*Q,.018,.044],[.027*Q,.022,0]],.003,to,6,10)}),s.box(.892*D,1.043,Y,.036,.015,.078,H%4===0?to:j2(H)))}const N=(H,Y,Q)=>Array.from({length:18},(X,e0)=>{const h0=e0*Math.PI/34;return[D*H*Math.cos(h0),1.088+Y*Math.sin(h0),Q-.126*Math.sin(h0)]});o.hose(N(.841,.928,-3.813),.059,u,12,30),s.hose(N(.82,.9,-3.761),.036,w0,10,28),o.hose(N(.784,.861,-3.797),.016,f0,8,29),s.hose(N(.766,.845,-3.796),.005,w0,8,34),o.hose(N(.845,.932,-3.743),.015,f0,8,31);for(const[H,Y,Q]of N(.819,.901,-3.725))c(H,Y,Q,.0063);const Z=N(.846,.912,-3.864);o.hose(Z,.022,ee,10,31),s.hose(N(.833,.894,-3.862),.005,w0,8,32),o.hose([[D*.668,1.646,-3.882],[D*.623,1.732,-3.774],[D*.52,1.855,-3.39],[D*.406,1.938,-2.83],[D*.336,1.914,-2.285]],.022,f0),s.hose([[D*.828,1.14,-3.811],[D*.856,1.182,-3.41],[D*.886,1.166,-2.971],[D*.834,1.12,-2.329]],.015,h);const s0=D*.575,o0=1.598,x0=-3.834;s.hose([[D*.667,1.662,-3.82],[D*.661,1.675,-3.868],[D*.606,1.628,-3.891],[s0,o0,x0-.017]],.009,9210494,10,18),r(s0,o0,x0,[.229,-D*(D>0?.317:.291),-D*.741],()=>{s.hull([[-.043,.038,-.021,.024,.32],[-.026,.078,-.036,.035,.34],[-.007,.091,-.044,.045,.28],[.002,.09,-.044,.044,.32]],5790036),o.hull([[.001,.089,-.043,.043,.33],[.007,.087,-.041,.041,.33]],f0);const H=.082,Y=.036,Q=.011,X=[[-H+Q,-Y],[H-Q,-Y],[H,-Y+Q],[H,Y-Q],[H-Q,Y],[-H+Q,Y],[-H,Y-Q],[-H,-Y+Q]];d.face(X.map(([e0,h0])=>j(e0,h0,.0073)),16777215,X.map(([e0,h0])=>[2.5+.5*e0/H,.5+.5*h0/Y]));for(let e0=0;e0<8;e0++){const h0=X[e0],_0=X[(e0+1)%8];s.beam([...h0,.0077],[..._0,.0077],.0019,e0===0?9670008:7829619,.002)}for(const e0 of[-1,1])c(e0*.081,.035,.004,.0034),s.tube(e0*.091,0,-.009,.008,.009,w0,12,[0,Math.PI/2,0])}),r(D*.665,1.672,-3.858,[-.16,-D*.24,D*.69],()=>{s.hull([[-.051,.046,-.068,.108,.312],[.031,.04,-.056,.072,.22]],g),o.box(0,.017,.032,.044,.087,.013,u);for(const H of[-.027,.047])c(0,H,.041,.009)});for(let H=0;H<2;H++){const Y=N(.836+.008*H,.916+.012*H,-3.719);if(o.hose(Y,.0064,H?f0:3746851,7,38),H===1)for(let Q=1;Q<17;Q+=3){const[X,e0,h0]=Y[Q];s.box(X,e0,h0+.005,.023,.012,.014,Q===4?g:w0,[0,0,D*Q*Math.PI/34])}}r(D*.804,1.242,-3.734,[-.141,-.139*D,.213*D],()=>{s.box(0,0,0,.046,.124,.012,g),o.box(0,-.002,.008,.04,.095,.007,f0),c(0,.053,.009,.0039),c(0,-.056,.009,.0039);for(let H=0;H<11;H++){const Y=.002+H%3*.0011;s.box(0,-.033+H*.005,.012,Y*(H%4+3.76),.0017,9e-4,H===7?p:h)}l.mark(D<0?"SEAL":"LCK",0,.033,.012,.034,.012,"#babdb7",.31)});for(let H=0;H<11;H++)c(.78*D,1.012,-3.7+H*.123)}const R=ut(2048,128,(D,F,P)=>{D.fillStyle="#191b1a",D.fillRect(0,0,F,P),D.textAlign="center",["TRIM","RCS","SYNC","DOCK","COM 1","COM 2","PWR","AUX","NAV","CAB","OXY","BAT","GEN","BUS","FAN","AIR"].forEach((I,W)=>{D.fillStyle=W===3?"#ffad4e":"#bfc8af",D.font="bold 34px Menlo",D.fillText(I,64+128*W,49),D.fillRect(128*W+14,63,100,4),D.font="bold 26px Menlo",D.fillText(W%3===0?"AUTO":"ON",64+128*W,103)})}),z=new t0;for(const D of[-1,1]){Ae(o,s,f,z)(.413*D,.547,-3.901,[-.491,-D*.415,0],()=>{o.box(0,0,-.046,.436,.271,.108,ee),s.box(0,0,.013,.419,.241,.011,D<0?3423033:5724501),z.face([j(-.196,.03,.023),j(.196,.03,.023),j(.196,.097,.023),j(-.196,.097,.023)],16777215,[[D<0?0:.5,0],[D<0?.5:1,0],[D<0?.5:1,1],[D<0?0:.5,1]]);for(let P=0;P<8;P++){const I=(P-3.5)*.048;s.tube(I,-.028,.026,.024,.022,f0,10),s.tube(I,-.028,.04,.017,.019,_e,10),s.tube(I,-.014,.068,.009,.06,$o,10,[-.61,0,0]),f.box(I,-.087,.024,.039,.008,.009,P%4?Ws:wa),(P===3||P===4)&&s.box(I+D*.024,-.03,.062,.008,.078,.083,to)}for(let P of[-1,1])for(let I of[-1,1])c(.201*P,.105*I,.021)}),r(.753*D,1.057,-3.722,[-.19,-D*.681,-D*.056],()=>{s.hull([[-.072,.072,-.139,.146,.32],[-.024,.068,-.129,.119,.26]],w0),o.box(0,0,-.019,.106,.163,.013,f0),s.barrel(0,.036,[[-.017,.049],[.011,.047],[.023,.039]],h,32,!0),o.tube(0,.036,.023,.029,.012,f0,24),s.barrel(0,.036,[[.029,.022],[.032,.021],[.033,.017]],g,24,!0),s.lathe(0,.036,[[.032,.018],[.04,.018],[.043,.015]],_e,6),o.tube(0,.036,.043,.008,.001,f0,6);for(let P=0;P<3;P++){const I=P*2.094+D*.44;c(.035*Math.cos(I),.036+.035*Math.sin(I),.023,.0034)}for(const P of[-1,1])c(.054*P,-.091,-.015,.007);D<0?(s.hose([[0,.033,.033],[-.01,-.013,.063],[-.008,-.193,.083],[0,-.213,.078]],.015,P=>P>=10&&P<34&&P%5<2?f0:p,18,44),s.box(0,-.179,.101,.069,.043,.018,to),l.mark("OPEN",0,-.179,.112,.052,.02)):(s.tube(0,-.041,.016,.024,.06,w0,10),s.box(.012,-.065,.048,.033,.08,.029,_e,[.08,.1,.31]),l.mark("OXY",0,-.1,-.01,.052,.019,y))});const F=[[D*.729,.917,-3.856],[D*.81,1.003,-3.706],[D*.834,1.087,-3.594],[D*.843,1.052,-3.481],[D*.835,.876,-3.332]];o.hose(F,.022,f0,8,27),s.hose(F.map(([P,I,W])=>[P+.025*D,I,W-.018]),.008,D<0?g:10586468);for(let P=0;P<6;P++){let I=P*.108;s.box(.854*D,1.011,-3.697+I,.054,.037,.034,P%4===1?to:w0)}}z.mesh(a,new Ya({map:R}),!1),o.tube(0,.54,It.z,.11,.122,f0,24,[Math.PI/2,0,0]);for(let D=0;D<5;D++)o.tube(0,.576+D*.011,It.z,.105-D*.013,.009,w0,19,[Math.PI/2,0,0]);const x=g2(a,e);o.tube(0,It.y-.006,It.z,.031,.078,w0,18,[Math.PI/2,0,0]);const S=z2(a,x,o,s,e);o.hull([[-4.621,.139,1.101,1.212],[-4.337,.189,1.092,1.205],[-4.094,.174,1.112,1.182]],ee);for(const D of[-1,1]){const F=[[D*.171,1.147,-4.123],[D*.187,1.217,-4.181],[D*.195,1.329,-4.211],[D*.201,1.538,-4.274],[D*.194,1.57,-4.281]];s.hose(F,.008,5658186,10,24);const P=F.map(([I,W,O],G)=>{const K=[.025,.031,.024,.015,.007][G],$=[[-K,-.01],[K,-.01],[K,.018],[.58*K,.026],[-.47*K,.024],[-K,.011],[-K,-.01]];return(D===1?$.reverse():$).map(([N,Z])=>j(I+D*(N+.01),W,O+Z))});o.surface(P,2368803),s.box(.209*D,1.31,-4.183,.027,.178,.036,4475216,[-.237,0,-.045*D]);for(const I of[1.256,1.347,1.411,1.531])c(.21*D,I,-4.15-.25*(I-1.25),.0063);o.hose(F.map(([I,W,O])=>[I+D*.01,W,O-.008]),.012,f0,8,16),o.beam([.186*D,1.179,-4.167],[.204*D,1.4,-4.218],.026,ee,.056),s.beam([.133*D,1.186,-4.088],[.183*D,1.286,-4.199],.013,_e,.014,8);for(let I=0;I<3;I++)c(D*(.184+I*.004),1.21+I*.061,-4.142-I*.019,.0051);s.box(.171*D,1.19,-4.135,.066,.041,.049,11909293,[-.08,0,-D*.129]),s.beam([.037*D,1.178,-4.075],[D*.169,1.187,-4.113],.023,12040366,.009);for(let I=0;I<3;I++)c(D*(.058+I*.033),1.181+.002*I,-4.075-.009*I,.0043);c(D*.161,1.193,-4.11,.0081)}r(0,1.195,-4.273,[Math.PI/2,0,0],()=>{s.barrel(0,0,[[-.027,.118],[-.015,.133],[.025,.14]],w0,36),o.tube(0,0,-.016,.115,.017,3425846,32),o.tube(0,0,-.023,.097,.006,5587228,32),s.barrel(0,0,[[-.025,.086],[-.035,.081],[-.036,.078]],10059842,48),o.barrel(0,0,[[-.054,.121],[-.048,.132],[-.018,.132]],u,42),s.barrel(0,0,[[-.022,.094],[-.049,.109],[-.054,.121]],f0,42);for(let D=0;D<5;D++){let F=.103+D*.005;o.barrel(0,0,[[-.024-.005*D,F],[-.026-.005*D,F-.002]],f0,40)}}),D2(a,i.tex,e.probe,e.noise),l.finish(a),o.box(0,1.991,-3.785,.433,.107,.222,ee),s.box(0,1.961,-3.667,.391,.073,.058,w0);for(let D=0;D<8;D++){const F=(D-3.5)*.044;o.box(F,1.966,-3.63,.037,.043,.027,f0),f.box(F,1.952,-3.621,.018,.016,.018,D%3?E2:wa)}o.fair([[-2.356,.722,.437,1.208],[-2.317,.831,.399,1.288],[-2.128,.822,.391,1.272],[-2.014,.701,.443,1.184]],f0,.55,30),o.fair([[-2.681,.278,.596,1.299],[-2.643,.316,.569,1.421],[-2.474,.294,.608,1.415],[-2.374,.232,.698,1.299]],ee,.49,24),o.fair([[-2.824,.108,1.395,1.629],[-2.791,.176,1.332,1.664],[-2.723,.208,1.256,1.692],[-2.655,.211,1.244,1.68],[-2.631,.18,1.277,1.648]],3685173,.518,32,3),o.fair([[-2.692,.216,1.25,1.68],[-2.661,.226,1.238,1.709],[-2.548,.212,1.199,1.704],[-2.494,.186,1.148,1.657]],2434857,.56),o.fair([[-2.481,.293,.919,1.55],[-2.432,.32,.83,1.603],[-2.305,.269,.931,1.579],[-2.267,.228,1.079,1.523]],u,.457);for(let D=-2;D<=2;D++){const F=-2.425+D*.042;s.box(0,1.603,F,.357,.015,.024,D%2?f0:6907479)}for(const D of[-1,1]){const F=(I,W,O)=>[I*D,W,O];s.box(D*.206,1.079,-2.697,.103,.736,.049,6182211,[0,0,-.114*D]),s.box(D*.222,1.186,-2.723,.118,.078,.037,_e),s.hose([F(.184,1.312,-2.748),F(.188,1.576,-2.748),F(.151,1.659,-2.751),F(.076,1.683,-2.751),F(0,1.689,-2.751)],.005,9012336,6,20),o.fair([[-2.761,.022,1.31,1.465,0,.248*D],[-2.682,.051,1.278,1.527,0,.236*D],[-2.573,.061,1.039,1.624,0,.225*D],[-2.423,.022,.882,1.553,0,.259*D]],4606277,.645,16);for(let[I,W]of[[1.406,-2.661],[1.518,-2.584],[1.344,-2.553]])s.tube(.282*D,I,W,.023,.023,f0,12,[0,Math.PI/2,0]),s.tube(.296*D,I,W,.013,.012,11116422,6,[0,Math.PI/2,0]);for(let I=0;I<4;I++){const W=.296+I*.033,O=[F(.159+I*.026,1.52,-2.601),F(W,1.61-.027*I,-2.536),F(W+.059,1.473,-2.404),F(.41+.038*I,1.374,-2.272),F(.43+.048*I,1.281,-2.193),F(.46+.048*I,1.156,-1.847)];s.hose(O,.014,[7827555,4080449,2500392,9725761][I],8,23),s.beam(O[2],F(W+.07,1.446,-2.38),.039,w0,.039,9)}const P=D*.292;o.fair([[-2.292,.154,1.068,1.41,0,P],[-2.17,.161,1.073,1.451,0,P],[-1.987,.148,1.078,1.418,0,P],[-1.84,.129,1.025,1.323,0,P]],3685181,.398,18);for(let I=0;I<9;I++)s.box(P,1.442-I*.004,-2.192+.026*I,.221,.016,.012,I%4===0?w0:f0,[.14,0,0]);for(let I=0;I<5;I++){const W=D*(.339+I*.073);s.tube(W,1.148,-2.371,.032,.075,I===2?_e:ee,12),s.tube(W,1.148,-2.416,.023,.017,I===2?to:w0,9)}s.hose([F(.68,.978,-2.307),F(.691,1.203,-2.274),F(.57,1.264,-2.065),F(.49,1.186,-1.721)],.031,w0,9,16)}const k=[o.mesh(a,e.deck),s.mesh(a,e.trim)],T=k.map(({geometry:D})=>{const F=D.index.array,P=D.attributes.position,I=[],W=[];for(let O=0;O<F.length;O+=3)(Math.max(P.getY(F[O]),P.getY(F[O+1]),P.getY(F[O+2]))>.867?I:W).push(F[O],F[O+1],F[O+2]);return F.set(I),F.set(W,I.length),I.length});f.mesh(a,e.lights,!1);const C=C2(i.tex,e);d.mesh(a,C,!1);const E=a.children.filter(D=>!k.includes(D)),q=A2(a,e),V=new X1,U=new L0;function L(D){if(!m.visible)return;U.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse).multiply(a.matrixWorld),V.setFromProjectionMatrix(U,D.coordinateSystem,D.reversedDepth);let F=1/0,P=0;for(const I of m.userData.slices)V.intersectsBox(I.bounds)&&(F=Math.min(F,I.start),P=I.end);P===0?m.visible=!1:m.geometry.setDrawRange(F,P-F)}let _=-1;function B(D,F,P,I,W=!1){x.rotation.set(_n(F.spin),0,In(F.spin));const O=D>.43||W;for(let G=0;G<k.length;G++)k[G].geometry.setDrawRange(0,O?1/0:T[G]);for(const G of E)G.visible=O;O&&m.geometry.setDrawRange(0,1/0),q.animate(F,P,D),O&&S(),O&&P-_>1/30&&(i.update(F,P,I),_=P)}return{home:a,show:B,panel:C,breakers:m,trimParts:k,selectRacks:L,helmet:q.helmet}}function j2(t){return t%3===0?8487815:3751231}function L2(t,e,a){const{place:o}=t,s=6580592,f=11645353;e.tube(79,-57,21,11.14,16.7,s,24,[0,1.571,0]);for(const d of[-1,1])e.beam([61,-57+d*26,-2],[85,-57+d*5,21],2.36,f),e.beam([59,-57+d*26,42],[85,-57+d*5,21],1.71,s);o(85,-57,21,[.034,1.386,.183],()=>Bn(t,e,a))}function Bn(t,e,a){const{place:o,film:s,cells:f}=t,d=15000280,m=11645353,l=2304048,r=6580592,i=13736786,n=d0(9643);function c(h){const v=h*32.6;e.beam([0,h*7.6,68],[0,v,68],.634,m,.634,8);for(const y of[-1,1])e.beam([y*3.6,h*8,66.7],[.43*y,v,68.3],.36,r),e.beam([y*1.7,h*9,67],[0,h*12.7,68],.27,i);e.tube(0,h*13.5,68,1.31,2.7,r,12,[1.571,0,0]);const p=a?-1.126:h<0?.104:-.036,g=a?0:h<0?-.173:.417;o(0,v,68,[g,p+h*.084,h*.129],()=>{const w=(b,M,A)=>j(M*Math.cos(b),M*Math.sin(b),A);for(let b=0;b<14;b++){const M=b*J/14,A=(b+1)*J/14,R=w(M,16.14,-.076);e.beam([0,0,.123],R.toArray(),.183,b%2?m:l,.239);for(let z=0;z<2;z++){const x=M+(A-M)*z/2+.002,S=x+(A-M)*.5-.004,k=z===0?-.073:.338,T=z===0?.338:-.073;for(let C=0;C<4;C++){const E=1.92+C*3.473,q=E+3.405,V=[w(x,E,k),w(x,q,k),w(S,q,T),w(S,E,T)],U=[[0,E/17.2],[0,q/17.2],[q/78,q/17.2],[E/78,E/17.2]];f.coat(()=>f.face(V,a0(z?10507024:6893833,n(.75,1.21)),U)),f.face(V.reverse(),a0(3421512,n(.575,1.19)),U.reverse())}}e.beam(R.toArray(),w(A,16.14,-.076).toArray(),.125,i)}e.tube(0,0,.18,2.021,.84,l,20),s.tube(0,0,.74,1.71,.375,m,16),e.tube(0,0,1,1.037,.34,r,12)})}e.barrel(0,0,[[-4,8.9],[1,9.64],[1.8,7.52],[5,7.48],[5.57,9.16],[6,9.16],[8,7.36]],r,28,!0);for(let h=0;h<12;h++)o(0,0,0,[0,0,h*J/12],()=>{e.box(0,8.24,3.51,1.76,1.47,4.76,h%3?l:i)});e.tube(0,0,33.8,10.94,43.68,l,32),s.barrel(0,0,[[7,7.62],[9.34,10.4],[12.18,11.55],[12.75,11.73],[13.2,11.3]],m,36,!0);for(let h=0;h<6;h++){const u=12.93+h*7.051;s.coat(()=>{s.barrel(0,0,[[u,11.19],[u+.29,11.959],[u+1.43,12.11],[u+5.35,12.17],[u+6.29,12.01],[u+6.69,11.21]],(v,p)=>a0(v===0||v===4?r:p===12&&h<2?10504752:d,.946+.046*Math.cos(p*.74+h)),48)}),e.barrel(0,0,[[u+.52,12.09],[u+.667,12.09]],r,32)}for(let h=0;h<4;h++)o(0,0,0,[0,0,J*h/4-.47],()=>{e.box(0,12.034,34,1.13,.62,42.5,r);for(const u of[-.43,.43]){e.tube(u,12.49,34,.166,41.9,m,7);for(let v=0;v<6;v++)e.box(u,12.531,16+v*7.05,.48,.33,.561,l)}s.box(0,12.77,38,1.58,.59,4.92,h%2?i:m),e.box(0,13.03,37.25,1.4,.31,.982,l)});s.barrel(0,0,[[54.9,11.56],[55.65,11.78],[58,10.47],[59.8,8.81],[60.11,7.26]],m,36,!0),e.tube(0,0,64.9,7.87,11.7,l,24);for(let h=0;h<12;h++)o(0,0,0,[0,0,h*J/12+.09],()=>{const u=n(63,66.8);s.box(0,8.13,u,3.71,n(1.13,2.86),n(4.9,8.27),h%4?5915438:r,[.045,.038,.078]),e.box(0,9.5,u,2.49,.46,3.1,l,[.045,.038,.078]);for(const v of[-1,1])e.hose([[v*1.84,8.1,58.6],[v*.63,10.1,60.9],[v*1.8,10.66,u],[v*1.72,10.1,68.3],[v*.88,9.3,70.2]],v>0?.23:.165,v<0?m:l,5,8);e.beam([-1.81,9.08,57.8],[1.8,9.71,70.1],.287,m),h%3===0&&(e.box(0,9.64,65,2.43,2.44,4.28,r),e.tube(0,11,65,.831,1.65,l,10,[1.571,0,0]),a?.tube(0,11.92,65,.713,.28,a0(h%2?15161379:13956863,3.36),10,[1.571,0,0])),e.hose([[1.53,9.3,54.4],[.65,11.69,57.5],[1.92,11,61.24],[1.61,10.7,67.45],[.76,8.74,72]],.246,h%3?l:m,5,8)});e.barrel(0,0,[[68.9,7.04],[70.39,9.5],[71.61,9.5],[72,8.31],[72.46,6.21]],r,24,!0),s.tube(0,0,72.82,5.91,.82,i,24),e.tube(0,0,73.29,4.52,.21,l,24);for(let h=0;h<6;h++)o(0,0,0,[0,0,h*J/6],()=>{e.barrel(0,3.5,[[73,1.31],[73.85,.91],[75.124,1.18],[76.1,1.46],[76.08,1.29],[74.1,.72]],r,14)});for(const h of[-1,1])c(h)}const F2=j(423,1576,1681),U2=new k0().setFromEuler(new Za(-.47,-.724,.124,"YXZ"));function V2(t,e){const a=new D0;a.position.copy(F2),a.quaternion.copy(U2),t.add(a);const o=new t0(3.7,3245),s=new t0(6.9,875),f=new t0(2.5),d=new t0(1.92,9299),m=new t0(1.26,838),l=Ae(o,s,f,d,m),r=d0(84521),i=14013385,n=10065808,c=7961986,h=3355194,u=11824163,v=1118745,p=[-1,1],g=J*.25;for(const z of p)for(const x of p)o.box(0,z*1.55,x*1.53,126,.19,.17,n);for(let z=0;z<36;z++){const x=(z-17.5)*3.5;for(const k of p){const T=(z%2*2-1)*1.54;o.beam([x-1.75,T,1.53*k],[x+1.75,-T,1.53*k],.122,i),o.beam([x-1.75,1.55*k,T],[x+1.75,1.55*k,-T],.131,c),o.box(x-1.75,0,1.53*k,.17,3.23,.16,i),z%3===0&&o.box(x-1.69,k*1.55,0,.32,.23,3.44,i)}if(z<2||z>33)continue;const S=z%2?1:-1;s.box(x,.24*S,0,3.37,1.24,1.74,h),r()<.69&&(d.box(x-.19,.71*S,1.06,2.94,1.47,.96,r()>.25?i:c),o.box(x-.08,.56*S,1.573,1.04,.88,.17,n),o.box(x+.79,.56*S,1.65,.79,.66,.23,h)),o.hose([[x-1.68,1.63,.97],[x-1.13,2.17,1.4],[x+1.22,1.92,1.55],[x+1.71,1.63,1]],.082,z%6?i:u)}for(const z of p){for(const[x,S]of[42.5,59].entries())l(S*z,0,0,[.737,x?.4:1.468,z*.004],()=>{o.tube(0,0,0,1.54,5.9,h,16,[0,g,0]);for(const k of p){o.tube(0,k*2.45,0,1.18,1.83,i,20,[g,0,0]),o.tube(0,k*3.18,0,.86,.77,u,20,[g,0,0]),o.box(0,k*17.95,0,.162,28.9,.2,c);const T=x?z:-z;o.box(0,k*3.79,T*.56,1.84,.71,.54,h),d.box(-.393,k*3.78,T*.822,.93,.67,.18,n);for(const C of p)o.hose([[C*.29,k*1.74,T*.79],[C*.66,k*2.61,T*1.49],[C*.68,k*3.37,T*1.22],[C*.56,k*3.74,T*.724]],.083,C===z?u:v,6,10),o.box(C*.15,k*18.044,T*.114,.061,28.58,.054,C===z?u:c);for(let C=0;C<28;C++){const E=k*(4.04+C),q=C%2?1:-1;o.beam([.192*q,E,T*.069],[-.192*q,E+k,T*.069],.046,C%5?c:u,.049),C%4===0&&o.box(0,E,T*.106,.481,.102,.082,C%12?n:h)}for(const C of p)o.beam([.223*C,k*4,-.17],[.223*C,k*32.28,-.17],.058,i),o.beam([.223*C,k*4,-.17],[6.89*C,k*32.28,-.17],.018,h);o.box(0,k*32.43,0,13.7,.22,.32,i);for(const C of p){const E=C*3.72;s.box(E,k*3.947,0,6.52,.76,.72,a0(c,r(.78,1.17))),o.box(E+3.12*C,k*18.36,0,.062,28.1,.09,u),o.box(E+3.214*C,k*18.34,0,.048,28.11,.051,n);for(let q=0;q<14;q++){const V=(5.415+q*1.998)*k,U=Math.sin(q*.73)*.074+.023*(q%2);f.box(E,V,U,6.09,1.944,.032,a0(x?3483952:3683140,r(.7,1.19)),[Math.cos(q*.73)*.026,0,0]),o.box(E,V-.97*k,U,6.18,.046,.059,q%7?7555108:u),o.box(E+3.134*C,V-.81*k,U*.5,.244,.17,.116,q%4===0?n:u),o.box(E-3.031*C,V-.76*k,U,.117,.405,.061,q%3===0?c:u)}}}});for(let x=-1;x<=1;x++){const S=z*(22.4+5.14*x);o.tube(S,1.497,.34,.684,4.62,n,12,[0,g,0]);for(const k of p)o.tube(S+k*1.87,1.497,.34,.777,.394,c,12,[0,g,0]),o.hose([[S+1.91*k,.83,.34],[S+1.91*k,1.03,1.31],[S+1.81*k,2.88,1.47],[S+1.89*k,3.52,1.17]],.075,i);l(S,1.53,.37,[3.784+x*.014+z*.046,.21*z+.064*x,.049*z],()=>{o.box(0,-11.45,0,.16,22.73,.12,h);for(let k=0;k<7;k++){const T=-1.978-k*3.113,C=.042*Math.sin(k*1.41+z*.47)+.057*(k%2),E=(k%2?.03:-.037)+.0019*x;m.coat(()=>m.box(0,T,C,4.89,2.995,.077,a0(k%2?16185074:15922422,r(.987,1.024)),[E,0,0]));for(const q of p){o.box(q*2.384,T,C,.076,3.045,.14,i),o.box(q*2.23,T+1.535,C,.21,.13,.179,h),o.box(q*1.62,T+1.524,C,.38,.14,.129,c);for(let V=0;V<3;V++)o.box((.235+V*.934)*q,T,C-.074,.038,2.899,.06,n,[E,0,0])}o.box(0,T-1.4975,C,4.84,.061,.132,h)}})}for(let x=0;x<5;x++)o.tube(z*(33.4+x*.56),0,0,2.29-.39*(x%2),.47,x%2?h:n,18,[0,g,0]);for(let x=0;x<11;x++){const S=x*J/11,k=2.12*Math.sin(S),T=2.12*Math.cos(S);d.box(z*34.54,k,T,1.79,.687,.493,x%4?c:i,[S,0,0]),o.hose([[z*32.63,k*.61,T*.61],[z*33.17,k,T],[z*35.83,k,T],[z*36.39,k*.71,T*.74]],.072,x%4?i:u,5,7)}}function y(z,x,S=!1){const k=z*.5,T=x;s.barrel(0,0,[[-k,x*.67],[-k+.4,x*.86],[-k+1,x],[k-1,x],[k-.41,x*.86],[k,x*.67]],S?n:i,28,!0);const C=Math.max(1,Math.round((z-2)/1.42));qa(m,T+.047,-k+1,k-1,S?12827313:12304323,C);for(const E of p){for(const[q,V,U,L]of[[.02,.67,.42,h],[.23,.76,.14,n],[.88,1.03,.217,c],[1.2,1.087,.086,i]])o.tube(0,0,(k-q)*E,V*x,U,L,24);o.tube(0,0,(k+.19)*E,.579*x,.221,n,24),o.tube(0,0,(k+.32)*E,.468*x,.086,v,24),o.tube(0,0,(k+.357)*E,.391*x,.11,c,24)}for(let E=0;E<12;E++){const q=E*J/12;l(0,0,0,[0,0,q],()=>{const V=x+.118;o.box(0,V,0,E%4===0?.228:.061,.088,z-1.8,E%3?c:i);for(let U=0;U<3;U++){const L=r(-.65,.65)*(k-1);if(E%2===0){const _=r(.24,.59);s.box(.16,V+.12,L,.47,_,.72,U===0?n:i),o.box(.16,V+.11+_*.51,L,.264,.042,.4,U%2?u:h)}else o.hose([[-.27,V,L-.51],[-.27,V+.17,L-.43],[-.27,V+.17,L+.43],[-.27,V,L+.51]],.036,r()<.07?u:i,5,5)}})}}l(0,-1,4,[-g,0,0],()=>y(13,2.48)),l(0,12.36,4,[-g,0,0],()=>y(12.7,2.13,!0)),l(0,-14,4,[g,0,0],()=>y(11.865,2.15,!0)),l(0,-6.3,8.1,[0,0,0],()=>y(6.64,1.89)),l(-8.4,-6,4,[0,g,0],()=>y(12.4,2.09)),l(7.52,-6,4,[0,g,0],()=>y(10.88,1.99,!0)),l(0,8.1,-2.1,[0,0,0],()=>y(8.85,1.81));for(const z of p){for(let x=0;x<7;x++){const S=z*(2.2+x*1.89);d.box(S,1.99,.16,1.81,r(1.1,1.82),2.11,x===6?u:n),s.box(S-.41,3.08,.6,.688,.54,.862,h),o.beam([S,1.65,1.33],[S+.62,3.16,1.34],.123,i)}l(0,22.26,3.86,[0,0,.1],()=>{o.box(z*7.32,0,0,.12,3.81,.12,n);for(let x=0;x<5;x++)f.box((x*2.13+2.1)*z,0,0,2.071,3.76,.09,3687256)})}for(let z=0;z<27;z++){const x=-18+z*1.38,S=r(1.8,2.39),k=(z%2===0?1:-1)*S,T=r(.47,1.36);d.box(k,x,3.1,r(.71,1.17),T,r(1.18,2.41),z%7===0?u:n),s.box(k,x,1.89,.89,T*.82,.61,z%4===0?h:i),o.hose([[k-.2,x-.8,1.71],[k-.64,x,1.33],[k-.78,x+.96,1.48],[k-.38,x+1.37,1.89]],.045,z%4===0?u:c),z%3===0&&o.tube(k+.31,x,1.54,.372,.66,h,12)}for(const z of[-36,-22,-4,6,18,31]){s.box(z,.81,-2.2,2.32,2.47,1.244,i);for(let x=0;x<5;x++)o.tube(z-.92+x*.45,.82,-2.96,.18,.53,x%3===0?n:h,9);o.tube(z,1.96,-2.43,.45,1.24,h,14,[g,0,0]),o.tube(z,3.74,-2.43,.048,3.57,v,8,[g,0,0])}o.beam([2,2,3],[6,8,6],.39,i,.39,9),o.beam([6,8,6],[4,13,9],.39,i,.39,9);for(const z of[[2,2,3],[6,8,6],[4,13,9]])o.tube(...z,.48,.84,n,16);l(-15.7,-6,4,[0,-g,.17],()=>{s.barrel(0,0,[[-1.7,1.71],[-1.27,1.71],[-.56,.836],[.13,.89],[.55,1.87],[3.6,1.91],[4.73,1.54],[5.06,1.33]],h,24,!0),d.barrel(0,0,[[.38,1.81],[.79,1.936],[1.47,2.01],[2.9,2.09],[3.14,1.97]],i,26);for(let z=0;z<18;z++)l(0,0,0,[0,0,z*J/18],()=>{const x=2.017+r(.012,.058);if(o.tube(0,x,1.91,.047,2.56,z%3?n:u,6),z%2===0&&(d.box(.41,x-.029,1.42,.62,.235,.486,z%3?i:c),o.tube(.385,x+.1,3.62,.147,1.09,n,10)),z===4||z===13){o.tube(0,2.179,1.991,.427,1.549,h,10,[g,0,0]),o.box(0,5.12,1.991,.087,6,.097,n);for(let S=0;S<7;S++)f.box(0,3.23+S*.831,1.95,3.18,.8,.098,3356994)}})});for(const[z,x,S]of[[-22.8,2.83,1.86],[18,3.21,-2.3],[31.8,-2.07,1.27],[-7,-2.91,-1.41]]){o.box(z,x,S,5.19,.24,4.21,c);for(const k of p){o.beam([z-2.35,x,S+1.97*k],[z-.58,0,1.31*k],.174,n),o.beam([z+2.41,x,S+1.97*k],[z+.58,0,1.31*k],.174,i);for(let T=0;T<5;T++){const C=z+T*.98-1.96,E=S+k*.92,q=r(.6,2.67);d.box(C,x+.094+q/2,E,.934,q,1.72,r()<.18?u:i),o.tube(C,x+q+.21,E,.37,.4,c,9,[g,0,0]),o.hose([[C-.24,x+q+.19,E],[C-.23,x+q+.58,E],[C+.187,x+q+.62,E],[C+.2,x+q+.11,E]],.056,i,5,6),T%3===0&&o.box(C,x+q,E+k,.54,.721,.295,h)}}}const w=[[-5,1.1,-1.51],[-7.4,5.1,-4.32],[-1.3,9.47,-4.89],[7,8.75,-2.14],[11,5.47,-.11]];for(let z=1;z<w.length;z++){const x=w[z-1],S=w[z];o.beam(x,S,.37,i,.37,10),o.tube(...S,.63,.71,c,16),o.tube(S[0],S[1],S[2]+.39,.43,.14,u,12),o.tube(S[0],S[1],S[2]-.41,.43,.141,h,12)}o.hose(w.map(([z,x,S])=>[z,x+.164,S+.214]),.071,c,6,28);for(let z=0;z<3;z++)l([11.5,-14,-8][z],[5,3.88,-9][z],3,[z*.216-.17,-.28+z*.39,0],()=>{o.box(0,-1.35,-1.23,.39,3.16,.51,h),s.barrel(0,0,[[-.415,.5],[-.29,.87],[.044,1.362],[.32,1.61]],i,22),d.barrel(0,0,[[.32,1.61],[.202,1.45],[.043,1.156],[-.218,.511],[-.277,.025]],n,22,!0),o.tube(0,0,.433,.041,1.46,i),o.tube(0,0,1.058,.16,.25,h)});l(0,21.82,4,[-g,0,0],()=>{s.barrel(0,0,[[-3.31,1.42],[-2.58,1.88],[-2.06,1.916],[-1.74,1.91],[-1.53,1.34],[.76,1.31],[1.49,1.78],[2.37,1.56],[2.73,.947]],c,28,!0);for(let z=0;z<8;z++){o.tube(0,0,-1.52+z*.301,1.43+.066*(z%2),.127,z%3?n:i,22);const x=J*z/8;l(1.57*Math.cos(x),1.57*Math.sin(x),-.21,[0,0,x],()=>{d.barrel(0,0,[[-.912,.095],[-.82,.268],[-.59,.355],[.69,.351],[.925,.151]],z%3?i:h,9,!0),o.tube(.322,0,0,.058,2.977,z%4?n:u,6)})}}),l(0,29.412,4,[-g,0,.104],()=>{s.barrel(0,0,[[-5.036,.85],[-4.659,.949],[-3.41,.945],[-3.095,1.374],[-2.28,1.73],[1.19,1.754],[1.81,1.19],[2.83,1.146],[3.28,1.529],[5.831,1.51],[6.519,.824]],h,24,!0);for(let z=0;z<12;z++){const x=J*z/12;l(0,0,0,[0,0,x],()=>{const S=z%7===0?u:z%5?i:n;d.box(0,1.74,-.591,.887,.21,3.472,S),o.box(-.386,1.895,-.591,.044,.089,3.57,c),o.hose([[-.31,1.026,-3.66],[-.27,1.943,-2.314],[-.23,1.964,1.11],[-.299,1.257,2.17]],.065,n,5,7),o.tube(0,1.49,4.736,.12,2.68,z%2?c:h,6),z%3===0&&o.tube(0,1.411,6.13,.184,.61,n,10)})}for(const z of p){o.box(z*5.11,0,-2.53,8.62,.13,.126,i);for(let x=0;x<5;x++)f.box(z*(2.5+x*1.57),0,-2.47,1.53,.092,2.617,3622755,[.18,0,0]);o.tube(z*1.157,0,4.43,.199,1.06,n,10,[0,g,0])}o.tube(0,0,6.49,.762,.514,h,20),o.tube(0,0,6.71,.587,.21,v,16)});for(let z=0;z<22;z++){const x=3.31*(z-10.34),S=z%5?n:i;if(Math.abs(x)<4.9||z===3||z===19)continue;const k=-1.76-r(0,.26),T=r(-.53,.22);d.box(x,T,k,3.11,1.83,.489,S);for(let C=0;C<3;C++){const E=x-1.058+C*.989;o.box(E,T,k-.263,.864,1.53,.092,z%4&&C?S:c),(z+C)%4===0&&s.box(E,T-.41,k-.29,.668,.58,.166,h),o.hose([[E-.31,T-.71,k-.25],[E-.296,T+.225,k-.461],[E+.236,T+.272,k-.47],[E+.269,T-1.113,k-.137]],.037,C===1?u:i,5,6)}for(let C=0;C<3;C++){const E=-1.247-.179*C;o.beam([x-1.68,E,-1.755],[x+1.68,E,-1.755],.104,C%2?i:c,.104,6)}z%3===0&&(o.tube(x,-2.11,-1.86,.373,1.34,i,13,[g,0,0]),o.tube(x,-2.87,-1.86,.44,.314,c,13,[g,0,0]),o.tube(x,-3.28,-1.86,.032,1.389,h,6,[g,0,0]))}for(const[z,x,S]of[[6.912,-5.828,1.373],[-11.62,-5.92,1.197],[1.57,1.1,1.46]]){s.barrel(z,x,[[-3.23,.76*S],[-2.98,.98*S],[-1.711,S],[-1.13,.79*S],[1.179,.774*S],[2.16,1.071*S],[3.68,S]],i,22,!0);for(let k=0;k<4;k++)o.tube(z,x,-2.913+k*.415,S+.07,.142,k===2?h:n,22);o.tube(z,x,-3.231,.71*S,.093,c,22),o.tube(z,x,-3.302,.489*S,.084,v,22);for(let k=0;k<6;k++){const T=J*k/6;o.tube(z+Math.sin(T)*S,x+Math.cos(T)*S,.311,.093,4.31,n,8)}}for(const z of p){const x=[9*z,-2.82,-1.81],S=[14*z,-5.52,-3.51],k=[15.01*z,-10.1,-1.88];o.beam(x,S,.33,i,.33,9),o.beam(S,k,.27,i,.27,9);for(const T of[x,S,k])o.tube(...T,.458,.79,c,12),o.tube(T[0],T[1],T[2]-.44,.366,.13,n,12);o.hose([x,[11*z,-4.37,-2.53],[14.21*z,-5.581,-3.49],[14.81*z,-8.29,-2.87],k],.072,u)}for(const z of p){const x=z<0?.74:.39;for(let k=0;k<10;k++){const T=z*(4.4+3.16*k),C=-2.9+.103*Math.cos(k*3.14);if(!(k===7&&z<0)){d.box(T,x,C,3.052,1.364,.57,a0(i,r(.78,1.06)),[0,.02*z,.011]);for(const E of p){const q=x+.64*E;o.box(T,q,C-.304,3.065,.062,.095,k%4?n:c),o.box(T+1.29*E,x,C-.313,.046,1.392,.068,i),o.box(T+.62*E,q+.107*E,C-.313,.46,.19,.133,h)}if(k%3!==1&&o.hose([[T-1.21,x-.6,C-.34],[T-.92,x-.94,C-.71],[T-.49,x-1.2,C-.49],[T+.13,x-1.51,C+.24]],.062,k%2?n:u,6,7),k%4===2){s.box(T,x+.29,C-.434,1.04,.64,.36,c);for(let E=0;E<6;E++)o.box(T-.4+.16*E,x+.29,C-.626,.039,.48,.09,i)}}}const S=z*(z<0?11.71:8.82);l(S,-.19,-3.29,[0,z*.13,-z*.091],()=>{for(const k of p){const T=1.53*k;o.box(0,T,.262,3.78,.136,.24,n),o.beam([k*1.82,-1.52,.31],[k*1.82,1.52,.31],.16,c);const C=-.474;l(k*.86,0,C,[g,0,0],()=>{d.barrel(0,0,[[-1.5,.19],[-1.361,.443],[-1.2,.614],[-.921,.704],[.948,.704],[1.23,.6],[1.403,.37],[1.47,.21]],k<0?i:n,18,!0);for(const E of p)o.tube(0,0,E*.84,.729,.129,c,18),o.tube(0,0,E*1.556,.24,.236,h,12),o.tube(0,0,E*1.711,.162,.132,u,10)}),o.hose([[k*.86,1.7,C],[k*.86,2.08,C-.1],[k*1.34,2.21,C+.08],[k*2.12,1.98,.17],[k*2.73,1.52,.78]],.089,i,7,8)}})}for(const z of p){for(const[x,S]of[13.9,21.4,31.4,48.2].entries())l(S*z,1.34,1.76,[0,0,0],()=>{const k=r(.061,.416),T=x===2?13024942:i;o.box(0,0,-.076,4.51,.22,.46,c);for(const E of p)o.beam([E*1.95,-1.69,-.22],[E*1.95,.58,.33],.129,n),o.tube(E*1.71,-.48,.613,.076,1.97,h,7,[g,0,0]),o.box(E*1.72,-1.28,.586,.34,.29,.348,T);d.box(-.47,-.48,k,1.77,1.39,.63,T,[.033,-.061,.024]),s.box(.99,-.6,.123,1.04,1.23,.719,c);const C=x===3?.38:.463;s.tube(.86,C,.176,.422,1.41,h,16,[0,g,0]);for(let E=0;E<4;E++){const q=.336+.331*E;o.tube(q,C,.176,.454,.068,E===2?u:n,14,[0,g,0]),o.tube(q,-.77,.486,.107,.27,E===0?v:i,8)}for(let E=0;E<2;E++){const q=.194*E;o.hose([[.331+q,-.77,.61],[.236+q,-1.16,.931],[-.59,-1.29-q,1.04],[-1.27,-1.37-q,.839],[-1.611,-1.62,.366],[-2.12,-1.52,-.229]],.067,E?h:i,6,9),o.hose([[.61+q,.68,.23],[.34,.86+q,.37],[-.57,.628+q,.719],[-1.811,.113,.623],[-2.37,-.633-q,.873],[-2.566,-1.29-q,-.28]],.062,E?u:n,6,9)}z===1&&x===0||x===3||l(-.487,.36,k+.21,[.278,-.169,.049],()=>{o.tube(0,0,0,.138,1.862,h,12,[0,g,0]),d.box(0,.572,.117,1.65,1.061,.087,T);for(const E of p)o.box(E*.671,.572,.04,.087,1.061,.083,n);o.tube(.13,1.084,.084,.062,1.813,u,9,[0,g,0])})});for(let x=0;x<3;x++){const S=[];for(let k=0;k<16;k++)S.push([z*(5+k*2.14),-1.61-x*.148-(k%3===0?0:.29+.18*Math.sin(k*.76)),1.637+.125*Math.sin(k*.71+x)]);o.hose(S,.089,x===2?c:x?i:h,6,36);for(let k=0;k<=5;k++)o.box((5+6.42*k)*z,-1.778,1.68,.177,.616,.271,n)}}const b=[[30,-.38,1.62],[32,-7.21,6.11],[36.7,-15.23,10.18],[31,-19.6,15.6],[27.25,-21.64,17.68],[25.55,-23.33,17.89]];for(let z=1;z<b.length;z++){const x=j(...b[z-1]),S=j(...b[z]),k=S.clone().sub(x),T=k.length();k.normalize();const C=new k0().setFromUnitVectors(j(0,0,1),k);l(...x.toArray(),C,()=>{o.tube(0,0,T*.5,.256,T,h,14),d.barrel(0,0,[[.25,.277],[.48,.359],[T-.45,.361],[T-.24,.278]],i,14);for(const E of[.085,.143,.78,.924])o.tube(0,0,E*T,.37,.071,E>.8?v:n,16);for(const E of[-.35,.35])o.hose([[E,0,.32],[E*1.5,.05,.78],[E*1.27,0,T*.5],[E*1.21,.18,T-.85],[E,.19,T-.25]],.054,c,6,9)}),l(...S.toArray(),[.18,z*.371,.11],()=>{d.tube(0,0,0,.649,.931,i,16);for(const E of p)o.tube(0,0,E*.48,.552,.137,c,16),o.tube(0,0,E*.568,.377,.092,h,16),o.tube(0,0,E*.627,.254,.031,u,12),d.box(.47,.07,.21*E,.634,.643,.393,i);o.hose([[.24,.43,.36],[.36,.75,.51],[-.42,.567,.72],[-.64,.18,.36]],.075,v,6,9)})}o.tube(25.52,-23.88,17.88,.571,.84,h,16,[1.571,0,0]),d.tube(25.52,-24.22,17.88,.482,.48,i,16,[1.571,0,0]);const M=j(.068,-.762,.644).normalize(),A=j(1,0,0).projectOnPlane(M).normalize(),R=new k0().setFromRotationMatrix(new L0().makeBasis(A.clone().cross(M),A,M));l(25,-27,16,R,()=>{const z=j(.128,.128,.128);for(const x of[o,d,f])x.m.scale(z);Bn({place:l,film:d,cells:f},o)}),Il(l,m,o,d,s);for(const[z,x]of[[s,e.hull],[o,e.rail],[f,e.cells],[d,e.foil],[m,e.shields??e.hull]])z.mesh(a,x);return a}const Ko=13947333,$s=16250346,Ze=3158068,Je=11119012,Qo=14260298;function h1(t,e){const a=new t0(14),o=new t0(19.4),s=Ae(a,o,t,e);function f(l,r,i,n,c,h=[0,0,0],u=!1,v=1){const p=c*.5,g=v>1?32:v?16:10;s(l,r,i,h,()=>{a.barrel(0,0,[[-p,.47*n],[-p+.19*n,.797*n],[-p+.62*n,n],[p-.64*n,n],[p-.21*n,.806*n],[p,.46*n]],(y,w)=>y===2?u?Qo:$s:w%3?Je:Ko,g,!0);for(const y of[-1,1]){const w=y*(p-.56*n);t.barrel(0,0,[[w-.069*n,n*1.012],[w+.069*n,1.012*n]],Ze,g),t.tube(0,0,y*p,n*.472,n*.224,Je,g),t.tube(0,0,y*(p+.13*n),n*.379,.109*n,Ze,g)}if(v===2){const y=Math.sin(l*4.17+r*13.27+i*3.1),w=.196*y*p,b=(A,R,z)=>t.barrel(0,0,[[A-R,n*1.002],[A-R*.71,n*1.019],[A+R*.73,n*1.019],[A+R,n*1.002]],z,32);b(w,.022*n,Je),b(w-.042*n,.009*n,Ze);const M=u?12158802:12500408;for(const[A,R]of[-1,1].entries()){const z=R*(p-n*.96);b(z,.04*n,Ze),b(z+R*.063*n,.019*n,M),t.tube(0,0,(p+.193*n)*R,.238*n,.025*n,Qo,16),t.tube(0,0,(p+.224*n)*R,.149*n,.051*n,Ze,16)}for(let A=0;A<3;A++){const R=y*.23+A*J/3-.19;s(0,0,0,[0,0,R],()=>{t.box(-n*.134,n*1.059,0,n*.028,n*.041,2*p-n*1.76,Ko);for(const x of[-1,1]){const S=x*.061*n,k=p-.87*n;t.hose([[S,1.048*n,-k],[S,n*1.044,w],[S,n*1.053,k],[S+x*.058*n,1.007*n,p-.331*n],[S*2.51,.681*n,p-.047*n],[S*2.73,.355*n,p+.245*n],[S*1.35,.172*n,p+.213*n]],n*(x<0?.029:.019),x<0?Je:Qo,6,11),t.box(0,n*1.037,x*k,n*.373,.116*n,.135*n,Je),t.box(.034*n,n*1.101,x*k,n*.179,.06*n,.078*n,Ze)}if(A===2==y<.4)return;const z=w-.39*n;t.box(.16*n,n*1.039,z,n*.363,n*.239,n*.46,Ze),a.box(.181*n,n*1.173,z,n*.342,n*.157,n*.391,M,[.06,.025,.073]);for(let x=0;x<3;x++)t.tube(.106*n+x*.079*n,1.253*n,z,.028*n,.046*n,x===0?Qo:Ze,8,[Math.PI*.5,0,0])})}}if(v)for(let y=0;y<4;y++){const w=(y+.41)*J/4;s(0,0,0,[0,0,w],()=>{t.box(0,.989*n,0,n*.061,n*.106,c-n*1.12,y===1?Qo:Je),t.box(.159*n,1.036*n,0,.067*n,.043*n,c-n*1.206,Ko);for(const b of[-1,1])t.box(.132*n,1.006*n,b*p*.59,.226*n,.111*n,.077*n,Ze);y===1&&(t.box(0,n,0,n*.454,n*.22,n*.704,Je),t.box(0,n*1.124,0,n*.337,n*.047,n*.51,Ze),e.box(0,n*1.171,-.1*n,.207*n,n*.043,.069*n,a0(16767417,1.63)))})}})}function d(l,r,i,n,c,h,u=!1){s(l,r,i,n,()=>{const v=c*.431;t.tube(0,0,0,.019*c,h*1.09,Ko,8,[Math.PI/2,0,0]);const p=u?5:8;for(const y of[-1,1]){const w=y*c*.268;for(let b=0;b<p;b++){const M=h*((b+.5)/p-.5);(u?t:o).box(w,M,0,v,h/p-.005*h,c*.008,u?b===2?Je:$s:b%3?8469787:6634015),t.box(w,M-h/p*.5,0,v+.114*c,.009*c,.015*c,Je)}for(const b of[-1,1])t.box(w+b*v*.5,0,0,c*.009,h,c*.017,Ko)}const g=-.56*h;t.tube(0,g,0,c*.049,c*.16,Je,8,[Math.PI/2,0,0])})}function m(l,r){a.mesh(l,r.foil||r.rail),o.mesh(l,r.cells||r.hull)}return{vessel:f,array:d,finish:m,place:s,film:a,cells:o}}const C0=10263700,l0=6843761,q1=1514274,P0=4343372,Ne=2567734,qt=12762800,bt=10763802,Ba=a0(8247807,4),$e=a0(16773589,4.6),io=a0(16744487,5),o1=a0(16722437,7.5);function _2(t,e,{position:a,rotation:o,scale:s=1,seed:f=92,detail:d=1}){const m=new D0;m.position.set(...a),m.rotation.set(...o,"YXZ"),m.scale.setScalar(s),t.add(m);const l=new t0(66),r=new t0(42),i=new t0,n=new t0,c=h1(r,i),h=d0(f),u=Ae(l,r,i),v=()=>a0(C0,h(.57,1.24)),p=()=>a0(l0,h(.35,1.3)),g=(b,M,A,R,z,x,S)=>l.fair([[A-x/2,R/2,M,M+z,.16,b],[A+x/2,R/2,M,M+z,.16,b]],S);function y(b,M,A,R,z){r.box(b,M+R*.14*z,A,6,R*.28,6,l0),r.box(b,M+R*.6*z,A,1.55,R*.797,1.6,C0);for(let x=2;x<5;x++)r.box(b,M+z*x*R*.134,A,h(3,8),1.33,h(3,9),P0);i.box(b,M+z*R,A,2.25,2.17,2.22,o1)}l.fair([[-1640,16,-16,14],[-1603,57,-30,22],[-1370,88,-36,34],[-981,107,-43,48],[-630,134,-55,59],[-358,153,-68,63],[-76,159,-68,63],[-12,120,-54,50]],Ne),l.fair([[-1636,31,-8,22],[-1590,62,-6,36],[-1273,91,-6,49],[-780,128,-6,73],[-394,162,-6,82],[-114,169,-6,74],[-59,127,-14,69]],(b,M)=>M===0||M===4?P0:C0),l.fair([[-1580,34,-34,-18],[-1262,79,-52,-16],[-817,124,-76,-16],[-397,149,-92,-16],[-103,156,-85,-16],[-38,114,-56,-19]],l0),l.fair([[-1344,22,-49,-34],[-704,68,-105,-49],[-402,87,-114,-41],[-264,76,-92,-50]],(b,M)=>M===6?P0:l0);const w=[[-1600,63,33],[-1438,81,41],[-1270,96,51],[-1115,108,55],[-985,119,64],[-841,129,70],[-677,142,80],[-515,155,86],[-375,169,90],[-238,174,84],[-104,172,82]];for(let b=1;b<w.length;b++){const[M,A,R]=w[b-1],[z,x,S]=w[b],k=z-M,T=(M+z)/2,C=(A+x)/2,E=(R+S)/2;l.fair([[M+3,A,-2,R,.25],[z-5,x,-2,S,.25]],(q,V)=>V===0||V===4?l0:b%3?C0:qt,.431,20,1),l.fair([[M+9,A*.96,-R,-22,.33],[z-7,x*.96,-S,-22,.33]],(q,V)=>V===6?l0:b%3?C0:l0,.514,20,1);for(const q of[-1,1]){u(q*C,0,T,[0,q*Math.atan((x-A)/k),0],()=>{const V=b===8||b===3;for(let U=0;U<4;U++){let L=(U-1.5)*k*.25;if(r.box(3*q,E*.414,L,7,E*.51,k*.25-1.8,V&&U<2?bt:v()),r.box(-.008*C*q,-E*.56-4,L,8,E*.31,k*.25-2.2,v()),r.box(6*q,8,L,6,10,k*.25-3,p()),r.box(7*q,17,L,3.3,4.5,k*.25-2,Ne),U%2===0&&(r.box(8*q,19,L,4,3.4,k*.19,P0),r.box(7*q,E*.41,L,8,10,9,l0)),d)for(let _=0;_<9;_++){let B=L+h(-1,1)*k*.118;r.box(q*h(-5,1),h(-18,-6),B,h(5,17),h(2,9),h(2,12),p()),h()<.53&&i.box(q*9,h(-18,-7),B,1.2,1.2,h(1.3,4.8),h()>.5?$e:io)}for(let _=0;_<6;_++)h()>.19&&i.box(q*8.6,16.51,L+(_-2.5)*3.8,.66,1.28,h(.9,2.61),h()>.23?$e:Ba);U%2&&i.box(q*8.2,-25,L,1.43,1.38,16,Ba)}for(const U of[-1,1])r.box(-2*q,U*E*.47-4,M-T+4,23,E*.65,7,P0),r.box(7*q,U*E*.47-4,M-T+4,6,E*.57,3,C0);if(b%2===1){r.box(6*q,-11,0,19,19,68,P0),r.box(15.7*q,-11,0,2,14.8,61,q1),i.box(17*q,-4.1,0,1.67,1.23,61,$e),i.box(17*q,-17.6,0,1.67,.97,61,io);for(let U=-3;U<=3;U++)i.box(q*17,-14,U*7,.72,.79,1.23,$e);for(const U of[-1,1])r.box(16*q,-11,U*31,3,14,2.54,l0)}i.box(q*8,5.2,k*.405,2.43,2.25,3.4,o1)});for(let V=0;V<(d?21:6);V++){let U=h(.07,.7)*C*q,L=T+h(-.47,.47)*k;r.box(U,E+h(-1,4),L,h(5,24),h(4,12),h(9,47),v()),r.box(U,-E-h(-2,4),L,h(4,18),h(3,16),h(13,58),p())}for(const V of[-1,1])for(let U=0;U<3;U++)r.box(q*(C*.49+U*6),V*(E+9),T,4,4,k-7,U%2?l0:P0);b%3===0&&y(q*C*.64,-E+1,T,h(24,58),-1)}}l.fair([[-1186,27,28,68],[-829,54,53,109],[-502,104,43,131],[-304,107,68,134],[-171,74,49,85]],l0);for(let b=0;b<5;b++){const M=183-22*b,A=333-44*b,R=104+b*15;g(-15,R,-421,M,18,A,b%2?l0:C0);for(const z of[-1,1]){r.box(z*(M/2+1)-15,R+6,-421,4,6,A-16,q1);for(let x=0;x<31;x++)h()<.85&&i.box(z*(M/2+3.15)-15,R+7,-421+(x-15)*((A-24)/31),.84,1.62,h(2,5),$e);for(let x=0;x<8;x++)r.box(z*M*.44-15,R+14,-421+h(-.42,.42)*A,19,h(5,19),h(12,45),p())}}g(-18,174,-414,106,19,81,l0),g(-18,192,-414,128,7,92,qt),i.box(-18,190,-372,109,2.56,1.1,$e);for(let b=0;b<16;b++)y(h(-67,30),196,h(-444,-381),h(12,65),1);for(let b=0;b<13;b++)y(h(-31,31),94,-615-b*34,h(23,55),1);for(let b=0;b<12;b++){const M=-701-b*54;r.box(0,59,M,18,53,38,b===5?bt:l0)}l.fair([[-214,159,-81,72],[-123,164,-94,81],[-37,150,-82,79],[-16,125,-66,62]],P0,.537,24,2),l.fair([[-87,49,17,72],[-37,59,8,79],[-15,42,21,73]],l0,.606,20,2),r.box(0,58,-13.6,79,24,3,l0);for(const b of[-1,1])for(let M=0;M<3;M++)r.hose([[b*(17+M*6),67,-114],[b*(31+M*6),82,-75],[b*(42+M*5),73,-27],[b*(62+M*5),51,-13],[b*(61+M*4),26,-24]],1.92,M===1?qt:Ne,7,10),r.box(b*(39+M*3),37,-14,4.1,9,4,C0);for(let b=0;b<13;b++){let M=b*5-30;r.box(M,-57,-12,3.4,17,10,Ne),b%3!==0&&i.box(M,-51,-6.8,1.52,1.48,1.6,$e)}for(const b of[-1,1]){for(let M=0;M<31;M++){let A=b*h(5,146);r.box(A,h(-81,-70),-26,h(3,11),h(2,16),h(6,38),p()),M%3===0&&i.box(A,-74,-4,2.63,1.12,1.33,io)}for(let M=0;M<7;M++){let A=b*(116+6*M);r.beam([A,-76,-104],[A,-23,-25],3.13,M%3===0?qt:l0,5,7),r.box(A,-7,-21,3.6,36,7.21,M%4?Ne:Gs(M))}}for(const b of[-1,1]){for(let A=0;A<3;A++){const R=b*(A<2?91:30),z=A===0?37:A===1?-41:-4,x=A===0?37:A===1?32:25;u(R,z,A===2?-11:A===1?9:0,[0,0,0],()=>{r.barrel(0,0,[[-127,x*1.3],[-47,x*1.28],[-28,x*1.18],[-19,x*.99],[6,x],[12,x*.85],[13,x*.704],[-4,x*.597]],(S,k)=>S===1||S===4?C0:k%4?P0:Gs(k),24,!1),L1(n,R,z,A===2?1:A===1?21:12,x*.718,A===2?13:19,!1,A===1?.52:A===0?.76:.31);for(let S=0;S<4;S++){let k=-23+6.2*S;r.barrel(0,0,[[k,x*1.03],[k+1,x*1.064],[k+2.4,x*1.067]],S===0?C0:S===1?Ne:l0,22)}r.barrel(0,0,[[11,x*.709],[14,x*.787],[12,x*.842]],(S,k)=>k%3?P0:l0,48,!1),r.barrel(0,0,[[11,x*.711],[14.2,x*.736],[15.1,x*.802]],Ne,48),r.barrel(0,0,[[5,x*.699],[8.89,x*.713],[9.84,x*.729]],C0,48);for(let S=0;S<12;S++){const k=J*(S+.44)/12;u(0,0,0,[0,0,k],()=>{if(r.box(.827*x,0,11.6,3.7,.178*x,5.27,S%3?P0:l0,[0,-.217,0]),r.box(.821*x,0,14.11,1.93,.121*x,1.32,S%5?l0:C0),A===2)return;const T=x*1.12;r.box(T,0,-19.88,5.86,7.11,6.87,P0),r.tube(T,0,-8.31,1.19,19.77,C0,8),S%2===0&&r.hose([[x*.98,0,4],[x*1.148,0,-7],[T+3.7,.2,-22],[T+7.4,1.1,-42],[T+4.7,6.76,-57]],1.39,S%3?l0:bt,6,8)})}for(let S=0;S<24;S++){const k=S*J/24;r.box(Math.cos(k)*x,Math.sin(k)*x,-5,3.54,4.1,21,S%3===0?C0:l0,[0,0,k]),S%2===0&&r.beam([Math.cos(k)*x,Math.sin(k)*x,3],[Math.cos(k)*x*.795,Math.sin(k)*x*.795,13],2.3,P0,2.61,6)}})}const M=152*b;for(const A of[-1,1]){const R=A===1?46:-48;l.fair([[-718,8,R*.52-7,R*.52+10,0,M*.84],[-525,24,R-19,R+18,0,M*.97],[-418,36,R-32,R+27,0,M],[-238,43,R-36,R+39,0,M*1.036],[-165,45,R-31,R+34,0,M],[-74,34,R-29,R+25,0,M*.963],[-30,23,R-18,R+17,0,M*.934]],(x,S)=>x===3&&S===2?bt:S===0||S===4?l0:x===5?P0:C0,.798,20,2);for(let x=0;x<8;x++){const S=-481+x*52.2,k=35+11*Math.sin(.14+.445*x),T=(152+4*Math.sin(x*.46))*b;r.barrel(T,R,[[S,k*.95,k*.763],[S+4,k*1.016,k*.851],[S+8,k*1.016,k*.851],[S+10,k*.941,k*.755]],x===4?bt:x%3?P0:qt,16),r.box(b*(k+149),R+A*3,S+4,7,18,7,x%2?Ne:l0),x%2&&i.box(b*(k+153),R+A*3,S+4,1.8,1.7,3.17,$e)}for(let x=0;x<3;x++){const S=A*(x*3+9);r.hose([[b*137,R,-567],[b*186,R+S,-416],[b*198,R+S,-254],[b*188,R+S,-112],[b*152,R+S,-45]],1.37,x===2?bt:C0,6,13)}r.barrel(142*b,R,[[-75,19],[-32,20],[-19,18],[-9,16],[-7,13]],P0,18,!0),r.tube(142*b,R,-6,12.3,3,q1,18),r.barrel(142*b,R,[[-5.1,8.34],[-1.4,9.22],[-.78,8.78],[-.86,6.51],[-4.3,6.3]],l0,24),i.tube(142*b,R,-3.64,5.64,1.29,a0(16762524,2.04),24);for(let x=-2;x<=2;x++)r.box(142*b,R+x*2.127,-1.17,13,.781,1.79,P0,[.434,0,0]);const z=[[158,-499],[183,-408],[193,-310],[199,-236],[190,-165],[176,-98],[162,-47]];for(let x=1;x<z.length;x++){const[S,k]=z[x],[T,C]=z[x-1],E=R+A*23.7;for(let q=0;q<2;q++)r.beam([(T+q*2.37)*b,E+q*A*2.9,C],[(S+q*2.37)*b,E+q*A*2.9,k],q?.89:1.48,q?qt:l0);r.beam([(S-13)*b,E-3*A,k],[(S+4)*b,E+3*A,k],3.76,l0),r.box((S+2.9)*b,E,k,4.97,8.37,6.84,x%2?Ne:l0);for(let q=0;q<3;q++)r.box((S+5.7)*b,E-2.14+2.14*q,k,1.3,.78,5.9,C0)}}for(let A=0;A<9;A++){const R=-497+A*46;r.box(161*b,0,R,38,17,41,Ne),r.beam([174*b,-36,R-16],[202*b,28,R+11],6,l0,7),r.beam([181*b,31,R-18],[202*b,-26,R+12],3,C0,4),A%2===0&&i.box(181*b,0,R,3,1.87,23,io);for(let z=0;z<4;z++)r.box(183*b,-6+z*3,R-13,4,1.3,7,l0)}c.vessel(184*b,0,-217,10.33,246,[0,0,0],!0,2),c.vessel(169*b,0,-67,13.29,98,[0,0,0],!1,2);for(let A=0;A<5;A++){const R=-1186+A*152,z=b*(106+A*10.7);c.vessel(z,33+A*5,R,10+A*1.27,114,[0,b*.105,0],A===2,A%2),c.vessel(z-b*14,-48-A*6,R+18,10,121,[0,b*.1,0],!1,0)}}if(d){const b=ut(512,192,(M,A,R)=>{M.font="bold 153px Helvetica Neue, Arial",M.fillStyle="white",M.fillText("A  61",4,151);for(let z=0;z<3;z++)M.fillRect(A-112+z*24,44,14,108);M.clearRect(0,94,512,4)});sn(m,e,[0,58,-11.96],[73,0,0],[0,26,0],b,qt)}return n.mesh(m,e.arc||e.lights,!1),c.finish(m,e),l.mesh(m,e.hull),r.mesh(m,e.rail),i.mesh(m,e.lights,!1),m}function Gs(t){return t%3===0?2435376:5789528}function I2(t,e,a,o,s=1,f=65){const d=new D0;t.add(d),d.position.set(...a),d.rotation.set(...o,"YXZ"),d.scale.setScalar(s);const m=new t0(76),l=new t0(48),r=new t0,i=new t0,n=d0(f),c=h1(l,r),h=Ae(m,l,r,c.film,c.cells),u=()=>a0(l0,n(.46,1.32));m.fair([[-487,37,-24,11],[-342,53,-55,51],[-122,72,-66,57],[222,106,-81,75],[477,89,-54,49],[535,62,-34,27]],P0),m.fair([[-341,37,-55,-33],[-92,43,-81,-41],[56,52,-111,-49],[169,58,-121,-68],[319,79,-70,-45]],l0),m.fair([[-521,20,3,36],[-131,55,24,63],[140,73,45,93],[334,65,36,88],[471,52,39,55]],C0);for(const v of[-1,1]){m.fair([[-737,11,-6,7,.23,24*v],[-675,23,-19,22,.3,34*v],[-448,33,-43,41,.47,39*v],[-287,43,-47,51,.39,56*v],[-182,36,-23,16,.2,58*v]],(g,y)=>y%2?C0:l0);for(let g=0;g<7;g++){let y=-666+g*45,w=v*(57+g*4);l.box(w,0,y,6,16,42,P0);for(let b=0;b<14;b++)n()<.56&&r.box(w+v*4,n(-5,4),y+3*b-20,1.8,1.8,n(1,3),n()<.6?io:$e);l.box(w-v*3,14,y,7,8,43,g===3?bt:l0)}l.tube(v*28,-1,-750,1.42,137,C0,8),l.tube(v*41,-4,-711,3.16,96,Ne,8);const p=[[-378,69,32],[-281,91,43],[-232,98,55],[-79,113,67],[94,146,77],[164,161,82],[304,165,87],[379,141,72],[458,113,51]];for(let g=1;g<p.length;g++){const[y,w,b]=p[g-1],[M,A,R]=p[g],z=(y+M)/2,x=(w+A)/2,S=(b+R)/2,k=M-y;for(const T of[-1,1])m.fair([[y+2,w*.323,T<0?-b:8,T<0?-8:b,.27,w*.677*v],[M-2,A*.323,T<0?-R:10,T<0?-8:R,.28,A*.677*v]],(C,E)=>E===0||E===4?P0:g===2?bt:E%2?C0:l0,.708,16,1);h(v*x,0,z,[0,v*Math.atan((A-w)/k),0],()=>{l.box(-6*v,0,0,15,22,k+5,q1),l.box(1*v,-9,0,4,4,k,l0);for(let T=0;T<Math.floor(k/3);T++)n()<.65&&r.box(2*v,n(-4,5),T*3-k/2,1.6,1.94,n(1.2,3.1),n()<.35?io:$e);for(let T=0;T<13;T++){let C=n(-39,-12)*v,E=n(.84,1.06)*S,q=n(-.46,.46)*k;l.box(C,E,q,n(4,14),n(6,19),n(6,32),u()),l.box(C,-E,q,n(4,16),n(2,13),n(6,32),u())}for(let T=0;T<4;T++){let C=(T-1.5)*k*.25;l.box(2*v,S*.39,C,9,n(9,25),k*.237,u()),l.box(2*v,-S*.42,C,8,n(7,15),k*.228,u()),n()<.42&&r.box(6.6*v,.38*S,C,1.4,2,k*.19,Ba)}g%2&&r.box(5*v,-22,0,4.5,3.1,4.1,o1)})}h(v*117,-4,348,[0,0,0],()=>{m.fair([[-253,18,-10,24],[-164,44,-35,48],[-87,52,-51,61],[102,53,-44,47],[168,36,-41,32]],(g,y)=>g===1?C0:y%2?l0:P0);for(let g=0;g<6;g++){const y=-102+g*41,w=3+Math.sin(g*.48)*3;l.barrel(0,w,[[y-19,49,45],[y-14,56,51],[y+13,56,51],[y+17,49,45]],g===2?bt:g%4?C0:qt,18)}l.barrel(0,0,[[130,44],[179,43],[196,51],[226,48],[231,38],[226,33],[182,31]],P0,24),L1(i,v*117,-4,578,36,36,!1,.82),c.vessel(v*44,30,-10,13,213,[0,0,0],!1),c.vessel(v*44,-23,-31,15,177,[0,0,0],!0);for(let g=0;g<14;g++)l.tube(39*Math.cos(g*.449),39*Math.sin(g*.449),151,6.2,96,u(),8)});for(let g=0;g<21;g++){const y=v*n(7,68),w=n(-323,397),b=n(56,88);l.box(y,b,w,n(4,19),n(7,26),n(10,54),u()),l.box(y,-b,w,n(2,15),n(6,17),n(7,38),u())}for(const g of[103,205,290,370,403,-120]){const y=n(49,97);l.box(36*v,-82-y*.48,g,2.8,y,3.2,P0),r.box(36*v,-82-y,g,2.8,2.9,3.1,o1)}m.tube(v*35,3,493,37,98,P0,12),L1(i,v*35,3,565,31,20,!1,.4)}for(let v=0;v<7;v++){const p=169+v*11,g=359-v*46,y=96+v*12,w=72-v*7.5;m.fair([[p-g*.63,w*.37,y-11,y+2],[p-g*.4,w,y-12,y+8],[p+g*.41,w,y-11,y+8],[p+g*.52,w*.45,y-10,y+3]],v%2?P0:C0,.512,12,1);for(const b of[-1,1])for(let M=0;M<g/6;M++)n()<.52&&r.box(b*(73-v*7.5),97+v*12,p-g/2+M*6,1.31,1.84,n(1.8,4),v%3===0?io:$e)}m.box(0,182,234,108,14,70,l0),m.box(0,195,236,120,11,63,C0);for(let v=0;v<23;v++){let p=n(-36,36),g=n(15,91),y=n(214,267);l.box(p,199+g*.5,y,n(1.1,4.79),g,n(1,6),l0),v%5===0&&r.box(p,199+g,y,3,3,3,o1)}for(const v of[-1,1]){m.fair([[-564,7,-34,-24,0,v*21],[-295,18,-72,-31,0,v*69],[-83,26,-97,-50,0,v*85],[91,19,-110,-46,0,v*96],[254,11,-82,-61,0,v*102]],C0,.74,16);for(let p=0;p<5;p++){const g=-198+83*p;c.vessel(v*(72+p*7),52+p*10,g,10.41,77,[0,v*.061,0],p===1,0),l.beam([v*67,69,g],[v*(87+p*8),70+p*9,g],6.3,l0)}l.hose([[v*81,-75,76],[v*131,-104,204],[v*154,-78,328],[v*141,-53,386]],4.17,l0,7,16)}return i.mesh(d,e.arc||e.lights,!1),c.finish(d,e),m.mesh(d,e.hull),l.mesh(d,e.rail),r.mesh(d,e.lights,!1),d}function N2(t){const e=new D0,a=new t0(69),o=new t0,s=d0(3491),f=2303275,d=4343627,m=8882310,l=12368041,r=9913643,i=a0(16723205,2.8),n=a0(10608895,4.7),c=a0(16761972,4),h=h1(a,o);for(const u of[-1,1]){a.box(u*112,0,0,57,133,2231,d);for(const v of[-1,1])a.box(u*156,v*58,0,13,13,2241,m),a.box(u*77,v*58,0,13,13,2241,m);for(let v=0;v<23;v++){const p=v*96-1056;a.box(u*116,0,p,113,159,35,v%3===0?r:d),a.box(u*160,0,p,33,61,65,f),o.box(u*177,0,p,3.4,5,46,v%5?n:c),a.beam([u*157,-58,p],[u*157,58,p+79],9,d,12);for(let g=0;g<8;g++)a.box(s(59,166)*u,80,s(-41,42)+p,s(5,22),s(6,49),s(22,46),v%4?m:d);if(v%3===0){const g=176+59*Math.sin(v*1.4+u),y=-68-g*.5,w=[0,9,18].includes(v)?2:v===6||v===15?1:3;a.beam([u*128,-39,p],[u*143,-57-g,p],11,d,18),a.beam([u*121,-63,p-71],[u*144,y-31,p],8,m);for(let b=0;b<w;b++){const M=u*(122+b*43),A=g-21*b;h.vessel(M,y+8*b,p,21.5,A,[Math.PI*.5,0,0],v%4===0&&b===0,0),a.tube(M,y+8*b-A/2-4,p,9,9,m,10,[Math.PI*.5,0,0]),b===0&&o.box(M,y-A/2-9,p,4.1,2.7,3.6,i),a.box(M,y+39,p,45,9,42,d),a.box(M,y-34,p,45,5.5,43,v===0?r:m)}if(v===0||v===9||v===18){const b=v===9?-1:1;h.array(u*146,-g-267,p+51*b,[.15,u*.471,3.22],187,309,v===9),a.beam([u*142,-g-27,p],[u*146,-g-108,p+51*b],10,l)}}(v===3||v===15||v===21)&&(h.vessel(197*u,47,p,29,212,[0,0,0],!1,1),a.beam([161*u,22,p],[202*u,48,p],12,m),a.hose([[165*u,51,p+46],[219*u,98,p+29],[236*u,61,p-46],[182*u,19,p-135]],4.61,d,6,11))}for(let v=0;v<4;v++){const p=-876+v*579;a.box(u*104,249,p,66,463,85,d),h.vessel(104*u,328,p-69,37,266,[1.571,0,0],v===1,0),h.vessel(u*151,150,p+43,23.4,174,[1.57,0,0],!1,0);for(const g of[-1,1]){const y=v%2===0?1:-1;(u===y||g>0)&&h.array(u*(321+g*89),344,p+49,[.87,.245*u,.175*u],142,185,v%2===0),a.beam([u*105,399,p],[u*218,266,p+g*17],8,d,11)}for(let g=0;g<11;g++)a.box(u*96,99+34*g,p,91,22,103,g%3?m:d),o.box(u*143,106+34*g,p,3,3,67,g%3?c:i);for(let g=0;g<8;g++){const y=s(34,177),w=u*s(83,142),b=p+s(-32,32);a.box(w,470+y/2,b,s(2,8),y,4,d),g%3===0&&o.box(w,470+y,b,4,4,4,i)}a.beam([u*139,88,p],[u*414,281,p],33,d),a.box(u*312,264,p,342,26,69,m);for(let g=0;g<5;g++){const y=u*(174+g*69);a.box(y,254,p,58,48,63,g%3?d:r),g%3&&o.box(y,226,p,25,3,18,g%2?c:n);for(const w of[-1,1])a.beam([u*129,436,p+w*21],[y,277,p+w*23],3,m)}}}a.box(0,0,0,179,89,2204,f);for(let u=0;u<4;u++){let v=u*554-864;a.box(0,212,v,89,77,245,d);for(let p=0;p<14;p++){const g=p*J/14;a.tube(Math.sin(g)*62,219+Math.cos(g)*62,v,14,312,a0(l,s(.3,1)),8)}}return h.finish(e,t),a.mesh(e,t.hull),o.mesh(e,t.lights,!1),e}function B2(t,e,a,o){const s=N2(e);function f(d,m,l,r=1){const i=d.clone();return i.position.set(...m),i.rotation.set(...l,"YXZ"),i.scale.setScalar(r),t.add(i),i}f(s,[5960,1574,-5340],[.156,-.267,-.39]),f(a,[5677,1817,-5437],[.156,-.267,-.39],.62),f(a,[574,2509,-6961],[-.082,-1.45,-.14],.89),f(s,[788,683,1900],[-.034,.906,.242],.84),f(o,[-366,814,2553],[-.055,-2.285,.219],.73),f(a,[-2552,-572,269],[.045,.47,-.224],.93),f(s,[-2301,-1160,-974],[-.031,.219,-.42],.74)}const nt=1579809,q0=3158841,v0=7369589,Y0=10328977,jt=13222830,m0=5001559,Me=12876578,yt=9978408,ft=a0(16724228,6),ct=a0(16766617,5),i1=a0(9887487,6),lo=a0(16743195,4);function O2(t,e){const a=new D0;a.position.set(-1024,69,-1256),a.rotation.set(.08,-.12,-.13,"YXZ"),t.add(a);const o=new t0(51),s=new t0(28),f=new t0,d=Ae(o,s,f),m=d0(443),l=d0(217);for(const r of[-223,302]){o.box(0,r,-74,158,92,2466,q0);for(let i=0;i<39;i++){const n=1023-i*60;o.box(64,r,n,67,105,56,i%5?v0:yt);for(let c=0;c<3;c++)s.box(93,r-32+c*26,n,23,9,47,m0);f.box(106,r,n,2.85,3.3,39,i%4?ct:ft)}}for(let r=0;r<6;r++){const i=804-r*381;d(0,0,i,[0,0,0],()=>{o.box(0,76,0,114,881,173,m0);for(let n=0;n<42;n++){const c=l(-241,465);s.box(l(41,62),c,l(-64,67),l(5,31),l(13,68),l(6,64),a0(m0,l(.46,1.37)))}for(let n=0;n<6;n++)s.box(62,44,63-n*24,9,746,9,n%4?v0:Me),s.box(-32+n*13,44,87,8,708,10,m0);for(let n=0;n<11;n++){const c=61*n-261;s.box(30,c,0,94,22,190,q0),s.box(15,c,94,57,9,9,v0);for(let h=0;h<7;h++)f.box(h*7-2,c,99,3,1.36,2,h%3?ct:i1);f.box(77,c,0,3.5,2.76,61,n%4?ct:lo)}for(const n of[-1,1]){const c=n===-1?-278:498,h=m(409,631);for(const u of[-1,1]){const v=h+(u<0?-18:0);s.box(v/2,c-38,u*39,v,15,15,v0),s.box(v/2,c+38,u*39,v,14,14,Y0);for(let p=0;p<12;p++){const g=p*v/12,y=g+v/12,w=p%2?1:-1;s.beam([g,c+36*w,u*39],[y,c-36*w,u*39],4.2,m0),p%2===0&&s.box(y,c,u*39,6,73,6,v0)}s.beam([20,c-n*146,u*36],[240,c,u*36],26,m0,37)}o.box(h*.48,c,0,h,32,49,q0);for(let u=0;u<13;u++){const v=(u+.5)*h/13;s.box(v,c+n*32,0,h/13-1.71,27,88,u%5===2?Me:m0),f.box(v,c-n*46,0,9,3.4,44,u%5===3?lo:i1),s.box(v,c-n*44,0,29,5,83,v0)}d(h,c,0,[0,0,0],()=>{o.hull([[-59,18,-28,28,.33,-7],[-44,38,-52,53,.293,-9],[42,38,-52,53,.28,-9],[57,26,-41,44,.33,-7]],(v,p)=>p===-1?m0:p===2||p===6?q0:v%2?yt:v0);const u=45+r%3*16;s.box(3,-n*u,0,31,75,63,q0);for(let v=0;v<6;v++)s.box(9,-n*(u+27),v*10-25,29,9,8,v0),s.box(19,-n*u,v*9-24,4,42,4,v%3?m0:Me);s.box(9,-n*(u+39),0,37,14,74,m0);for(const v of[-1,1]){f.box(23,-n*(u+43),v*36,4.3,4,4,ft);for(let p=0;p<3;p++)s.box(-19+p*13,n*3,v*54,9,68,12,p%2?v0:q0),s.box(-19+p*13,n*12,v*61,7,18,3,m0),f.box(-19+p*13,n*16,v*62.5,4,.98,2,ct);s.box(-12,-n*28,60*v,47,12,9,v0),s.box(-12,-n*28,65*v,45,8,3,nt);for(let p=0;p<12;p++)(p+r)%5&&f.box(p*3.29-30,-28*n,67*v,2.43,1.55,1.5,p%4?ct:lo);for(let p=0;p<3;p++)s.box(27,n*(16*p-14),v*28,13,9,18,q0),s.box(34,n*(16*p-14),v*28,4,5,13,v0)}s.box(29,0,0,5,56,37,nt);for(let v=0;v<9;v++)s.box(32,-24+v*6,0,6,3,36,m0,[0,0,.35]);s.box(-27,n*56,0,28,17,48,v0),s.box(-28,n*70,0,8,31,25,m0),s.box(-29,n*84,3,2,53,2,Y0),f.box(-29,n*111,3,2.82,3,2.51,ft)});for(let u=0;u<4;u++){const v=m(36,198),p=m(329,552);s.beam([0,c+n*m(127,182),u*17-24],[v+p*.34,c,u*17-24],2.2,m0)}}})}return o.mesh(a,e.hull),s.mesh(a,e.rail),f.mesh(a,e.lights,!1),a}function H2(t,e){const a=new D0;a.position.set(-376,-32,-429),a.rotation.set(.09,.326,.193,"YXZ"),t.add(a);const o=new t0(27),s=new t0(24),f=new t0,d=d0(174),m=Ae(o,s,f),l=h1(s,f);o.box(0,0,0,89,692,89,nt);for(let i=0;i<9;i++){const n=-287+i*68;o.box(-17,n,5,92,65,99,i%3===2?m0:v0),o.box(36,n,-24,33,58,82,i===3||i===6?Me:m0),o.box(24,n,42,26,63,37,i%4?q0:yt);for(let c=0;c<7;c++)s.box(30,n+4*c-15,60,12,1.8,6,v0),c===2&&f.box(32,n+4*c-15,63.31,5,.81,1,ct);for(let c=0;c<19;c++)s.box(46+d(-2,7),n+d(-27,27),d(-58,39),d(4,17),d(3,11),d(4,26),a0(m0,d(.43,1.66)));s.box(61,n-9,-27,8,48,56,nt);for(let c=0;c<11;c++)s.box(66,n-26+c*3.8,-27,5,2.45,54,v0,[0,0,.39]);s.box(57,n+22,-12,23,11,83,i%3===0?Me:m0),s.box(68.6,n+22,-15,.71,5,62,nt);for(let c=0;c<13;c++)d()>.17&&f.box(69,n+22,-43+c*4.46,.94,1.53,d(.82,3.83),c%6?ct:lo);for(const c of[43,50,55]){s.tube(c,n,34-(c-43)*.63,2.11,70,c===43?Me:v0,9,[Math.PI/2,0,0]);for(const h of[-1,1])s.tube(c,n+29*h,34-(c-43)*.63,2.8,3,nt,8,[Math.PI/2,0,0])}for(let c=0;c<12;c++){const h=d(-41,3),u=d(3,19);s.box(h,n+d(-30,30),d(53,57),u,d(5,21),5,d()>.5?m0:v0)}s.box(16,n-31,58,96,5.1,7.4,q0),s.box(44,n-31,60,26,3.2,8,nt),f.box(44,n-31,64.21,18,1.43,.92,i1),f.box(66,n-30,27,2.1,2,2,ft)}o.box(24,-14,63,58,101,9.8,m0),o.box(26,-15,68,50,91,2.2,q0),o.box(47,-15,69,4,91,1.4,Me);for(let i=0;i<9;i++)s.box(47,-54+9*i,70,4.4,1.6,.36,nt,[0,0,.47]);const r=ut(512,768,i=>{i.fillStyle="white",i.font="bold 67px Arial",i.fillText("D O C K",21,103),i.font="900 422px Helvetica Neue, Arial",i.fillText("03",0,487,482),i.clearRect(2,307,490,12),i.fillRect(17,531,437,9),i.font="bold 32px monospace",i.fillText("M E R I D I A N",23,595);for(let n=0;n<12;n++)i.fillRect(20+n*18,672,8,38);for(let n=0;n<2200;n++)i.clearRect(d(0,512),d(0,768),d(.5,6),d(1,7))});sn(a,e,[21,-14,69.43],[43,0,0],[0,68,0],r,jt);for(const i of[-6,18]){for(const n of[74,87])s.box(n,0,i,2.5,627,3,m0);for(let n=-12;n<12;n++)s.beam([75,n*25,i],[88,n*25+26,i],1.66,Y0),s.box(81,n*25,i,16,2.1,3,q0),n%3===2&&f.box(88,n*25,i,1.4,1.52,1.27,ft)}for(const i of[-159,147,255,-307])m(66,i,0,[0,0,-.11],()=>{o.box(24,0,0,51,41,79,m0),o.box(39,0,0,34,34,82,q0);for(let n=0;n<7;n++)s.box(40,n*4-12,41,22,2.1,3,v0);s.box(55,0,0,10,45,74,Me);for(let n=0;n<7;n++)s.box(60,n*5-15,0,3,3,70,q0);for(const n of[-1,1])f.box(59,n*19,36,3.6,3,3.56,ft)});m(126,250,44,[.42,.404,0],()=>{o.box(0,0,-2,24,34,6,q0);for(let i=0;i<5;i++)for(let n=0;n<3;n++)s.tube(7*(n-1),6*(i-2),2,3,4,v0,8),f.tube(7*(n-1),6*(i-2),4.3,2.31,.7,a0(12507903,18),12)});for(let i=0;i<6;i++){let n=d(54,76),c=d(13,36),h=d(42,97),u=d(127,223);for(let v=0;v<16;v++){const p=g=>[n+Math.sin(Math.PI*g/16)*h,u-g*19,c-4*Math.sin(g*.28)];s.beam(p(v),p(v+1),d(.41,1.05),q0)}}for(const[i,n]of[-244,-165,-91,40,109,187,276].entries()){const c=i%2?42:72;for(const v of[-1,1])s.box(c,n+v*14,84,28.7,1.28,21,m0),s.beam([c-8,n+v*14,96],[c+7,n+v*14,97],.82,Y0);s.beam([28,n-26,52],[c,n-19,87],3.7,v0),s.beam([32,n+23,55],[c,n+26,83],3.5,m0);const h=[54,60,52,56,58,51,60][i];l.vessel(c,n,84,12.7,h,[1.571,0,0],i===2||i===5,2);const u=n+h*.5+6.54;s.box(c+4.3,u,78.7,36,1.24,21,q0);for(let v=0;v<9;v++)s.box(c-11.7+v*3.98,u-.71,84.2,.61,1.23,17,v0),v%2===0&&s.tube(c-11.7+v*3.98,u+2.6,90.8,.208,4.82,v===0?Me:jt,6,[1.571,0,0]);for(const v of[2.4,4.76])s.tube(c+4.3,u+v,90.8,.191,32.41,Y0,6,[0,1.571,0]);s.hose([[c-18,u-9,74],[c-16,u-5,96],[c-11,u-.32,99.4],[c-4,u+1,93],[c+3,u+2,83]],.534,i%2?Me:yt,6,10),i%3!==1&&(s.box(c+7.31,u+2.93,83.2,8.54,5.21,7.13,Y0),s.box(c+6.97,u+3.45,86.9,6.81,2.2,.92,q0),s.box(c+11.31,u+6.4,83.4,1.27,4.51,1.07,v0),f.box(c+11.31,u+8.81,83.4,.921,.511,.92,i===0?ct:ft)),i%2===0&&l.vessel(c+14,n-8,88,7.7,34,[1.571,0,0],!1,0);for(let v=0;v<3;v++)s.hose([[c-9,n-24,87],[c+11,n-35,101+v*2],[c+24,n-23,87+v],[c+31,n+1,44+v],[53,n+8,26+v]],.68+v*.16,v===1?Me:q0,6,10)}for(let i=0;i<3;i++)l.vessel(112,140+i*12,46,5,41,[0,1.571,0],i===1,0),l.vessel(108,-166+i*11,43,4.5,46,[0,1.571,0],!1,0);return L2(l,s,f),l.finish(a,e),o.mesh(a,e.hull),s.mesh(a,e.rail),f.mesh(a,e.lights,!1),a}function W2(t,e){const a=new D0;t.add(a),a.position.set(1640,562,-2610),a.rotation.set(-.21,.072,-.227,"YXZ");const o=new t0(62),s=new t0(41),f=new t0,d=h1(s,f),m=Ae(o,s,f,d.film,d.cells),l=d0(9127),r=56,i=603,n=J/r;for(let c=0;c<r;c++)m(0,0,0,[0,0,c*n],()=>{const h=c%7===0;for(const p of[-1,1]){o.box(0,i,p*42,69.2,44,42,m0),o.box(0,i+13,p*52,68.69,13,36,c%3===0?yt:v0),s.box(0,i+21,p*65,69,6,14,Y0),s.box(0,i-16,p*63,66.2,6,9,q0),s.box(0,i-22,p*40,65.4,14,42,c%7===2?Me:v0),s.box(0,i-30,p*34,66,7,11,nt),c%4!==0&&f.box(0,i-34,p*37,c%5===0?18:39,1.22,2.64,c%7?a0(13033196,3.3):lo);for(let g=0;g<11;g++)l()<.72&&f.box(g*5.66-28,i-16.6,68.1*p,l(2,4.8),1.67,2,l()<.53?ct:i1)}for(let p=0;p<4;p++)s.beam([-34+p*17,i-6,-32],[-17+p*17,i+5,32],3,v0),s.box(p*17-24,i+19,0,3,5,68,q0);for(let p=0;p<11;p++){const g=l(-32,32),y=l(-68,68),w=l(6,35);s.box(g,i+18+w*.5,y,l(3,18),w,l(12,49),l()>.42?m0:v0),p%4===0&&(s.box(g,i+19+w,y,3.6,27,4,q0),f.box(g,i+34+w,y,2.41,2.46,2.5,ft))}for(let p=0;p<4;p++){const g=l(-28,28);s.box(g,i+1,65,l(3,17),l(12,32),l(8,17),l()>.14?m0:Y0)}const u=Math.floor(c/7),v=c%7;if(!h&&v!==[5,2,3,5,0,4,2,4][u]&&!(u===4&&v>3)){const p=u===1||u===6?97:86,g=v===1||v===6?58:64.1,y=v===1||v===6?19:32,w=[14012861,12040889,8619908,12830659,9475222][(u+v)%5];if(o.hull([[63,g*.494,i-y,i+42,.102],[p-9,g*.5,i-y+2,i+36,.146],[p,g*.469,i-y+7,i+32,.16]],w),s.box(0,i+10,p+.6,g*.98,4.8,2.7,m0),s.box(0,i+26,p+1,g*.92,6,2.26,v===3?Me:14606293),v===4||v===2){s.box(-6,i-4,p+1,31,14,3.01,q0);for(let b=0;b<4;b++)s.box(-18+b*8.3,i-4,p+3.72,4.69,11,2.7,Y0)}s.beam([-25,i+50,35],[-26,i+29,p],4.2,jt),s.beam([25,i+50,35],[26,i+29,p],4.2,jt)}if(h){o.box(0,i+8,0,57,116,162,m0),o.box(0,i-12,0,48,89,182,v0),o.box(0,i+17,83,37,104,25,yt);for(let g=0;g<8;g++)s.box(0,i+g*8,96,42,3,5,q0);for(const g of[-1,1])s.beam([g*9,73,0],[g*15,i-38,0],10,m0,20),s.beam([g*8,101,107],[g*15,i-39,32],2.43,Y0),s.beam([g*8,99,-115],[g*15,i-39,-36],3.18,v0),s.box(g*17,i/2,0,5,452,8,jt);for(let g=0;g<16;g++)s.beam([g%2?12:-12,105+g*28,0],[g%2?-12:12,133+g*28,0],3,v0),g%3===2&&f.box(0,105+g*28,10,4,4,4,lo);d.place(0,i,0,[0,0,0],()=>{if(c===7||c===35||c===42||c===0){const g=c===0||c===35,y=g?236:341,w=g?97:123,b=g?126:44,M=g?117:134,A=g?-.237:.073,R=g?-.711:.27;for(const z of[-1,1]){s.beam([0,0,b*.43],[z*201,M,b],8.4,Y0,7),s.beam([0,M-6,b-44],[z*218,M,b],6.24,v0),s.beam([0,M,b],[z*218,M,b],10,jt);const x=z*(g?145:179),S=y*.54,k=[x+Math.sin(R)*Math.sin(A)*S,M+Math.cos(A)*S,b+Math.cos(R)*Math.sin(A)*S];d.array(...k,[A,R+z*.05,0],w,y,g),s.tube(x,M,b,12,27,q0,10,[0,Math.PI/2,0]),s.tube(x+z*9,M,b,13,5,Y0,10,[0,Math.PI/2,0])}}d.vessel(0,69,44,19,99,[1.57,0,0],c%3===0,1),d.vessel(9,21,101,14,71,[1.57,0,0],!1,0);for(const g of[-1,1])s.beam([0,96,-12],[g*86,108,-2],6.4,Y0,5),s.beam([0,46,0],[g*72,106,0],2.8,v0),d.array(g*71,173,-4,[.49,g*.551,.01],46,115,c%3===0)});const p=c%14===0?1:-1;for(const[g,y]of[185,327,467].entries()){const w=p*(y*.105-5),b=[111,151,90][g];s.tube(0,y,w,18,b,g===1?9869713:12631732,12,[1.471*p,0,0]);for(const M of[-1,1])s.tube(0,y+M*b*.42,w+M*b*.042*p,19,4.4,m0,12,[1.471*p,0,0]);s.box(0,y,w+19*p,7,b*.66,8,g===1?yt:Y0,[.099*p,0,0])}s.box(0,i+87,0,31,99,82,Y0),s.box(0,i+137,0,14,122,31,m0),s.box(0,i+188,0,3,156,4,Y0),f.box(0,i+268,0,4,5,5,ft)}else c%2===0&&(s.box(0,i,0,16,63,149,m0),f.box(0,i-22,76,4,3,6,lo))});o.barrel(0,0,[[-373,54],[-332,87],[-161,58],[-137,91],[-76,120],[82,117],[145,91],[173,61],[212,59],[249,31]],(c,h)=>c===2||c===7?yt:h%3?m0:v0,36,!0);for(let c=0;c<32;c++)m(0,0,0,[0,0,J*c/32],()=>{s.box(0,118,0,16,12,130,c%5===0?yt:m0),s.box(0,77,135,8,12,61,v0),s.box(0,59,182,8,12,81,nt),f.box(0,94,139,c%4===0?4:9,1.7,5,ct),f.box(0,124,24,8,2.2,23,i1)});o.barrel(0,0,[[212,46],[225,62],[237,62],[246,47]],v0,32,!0),s.tube(0,0,278,16,100,m0,16),s.tube(0,0,351,4,127,Y0,12),f.tube(0,0,416,4.32,7,ft,12);for(let c=0;c<12;c++)d.place(0,0,0,[0,0,c*J/12],()=>{d.vessel(0,117,27,14,125,[0,0,0],c===1||c===4,0),d.vessel(0,72,172,10,66,[0,0,0],!1,0)});for(const[c,h]of[[.53,3],[1.89,2],[3.35,3],[5.73,1]])m(0,0,0,[0,0,c],()=>{for(let u=0;u<h;u++){const v=(u-.5*(h-1))*38;s.box(v,121,43,34,29,146,Y0),s.box(v,122,126,33,31,54,u===0?jt:v0),s.box(v,138,42,35,8,164,12238005),s.box(v,128,152,23,21,7,q0),s.tube(v,128,159,8,13,Y0,9),s.beam([v,81,197],[v,136,98],4,jt)}});return d.finish(a,e),o.mesh(a,e.hull),s.mesh(a,e.rail),f.mesh(a,e.lights,!1),a}function $2(t,e){return{dock:O2(t,e),tower:H2(t,e),wheel:W2(t,e)}}function G2(t){const e=new D0,{dock:a,tower:o,wheel:s}=$2(e,t),f=_2(e,t,{position:[-479,194,-850],rotation:[-.011,-.231,-.099]}),d=I2(e,t,[1845,-639,-2710],[.201,1.13,-.083],1.04);B2(e,t,d,f);const m=V2(e,t);return e.updateMatrixWorld(!0),e.traverse(l=>{l.matrixAutoUpdate=!1,l.matrixWorldAutoUpdate=!1}),{station:e,dock:a,tower:o,wheel:s,docked:f,patrol:d,lab:m}}const A1=[[.016,1.846,-.011,.985,-4.143,21,4.355],[-.078,-1.81,.047,1.297,-3.515,21,1.9],[-1.201,3.141592653589793,0,1.153,-3.82,22,6.115],[-1.15,3.141592653589793,.035,1.132,-3.737,21,3.7],[.019,3.015,.182,1.393,-3.093,.707,.979],[-.043,3.257,-.037,1.475,-3.126,.676,.429]],K2=mr.clone().invert(),Q0=new Za(0,0,0,"YXZ"),Ie=new k0,Yo=new k0,Ma=j(),et=j(),ao=j(),T1=j(),Q2=j(0,1.46,-3.15),Ks=j(.176,.266,.508).add(It),Xo=j(),ka=new k0,Qs=new L0,Y2=j(0,1,0),To=t=>t*t*(3-2*t);function X2(t,e,a,o,s){const f=new k0,d=j(),m=j(),l=new k0;let r=!1,i=0,n=0,c=-1,h=0,u=0;const v=()=>{i=n=0,r=!1,c=-1,h=0};let p=!1,g=-1,y=!1,w=0,b=!1,M=0,A=0,R=1;const z=()=>a.battle?-.061+.082*n0.smoothstep(a.altitude,6500,23e3):-.136;function x(){v(),g=-1,y=!1,w=0,b=!!a.lens,b&&(p=!1),a.departed?f.copy(a.orientation).multiply(Ie.setFromEuler(Q0.set(z(),0,0))):f.identity(),A=Number(a.departed),R=o.zoom=1,o.pitch=o.yaw=0,M=Number(p)}function S(){if(c>=0||r){r=!1,c=-1,o.pitch=o.yaw=0,o.zoom=1;return}g=-1,y=!1,b&&(M=1,a.lifting=!0),b=!1,p=!p,o.pitch=o.yaw=0,o.zoom=1}function k(T,C){o.inspection=!p&&!b,o.minZoom=g>=0?.42:void 0;const{position:E,orientation:q,velocity:V,boost:U,jolt:L,spin:_,kick:B,vector:D}=a,F=V.length(),P=92e-5+L*.024+U*.0027+.013*B+.009*a.heat,I=(Math.sin(C*.46)+Math.sin(C*.96)*.4)*.0065;e.position.copy(E),e.quaternion.copy(q),Q0.set(I*.59,Math.cos(.61*C)*.003,I*1.47+_.y*.128-D.x*.047),e.quaternion.multiply(Ie.setFromEuler(Q0)),M=V0(M+T*(p?1:-1)*1.32,0,1),A+=((a.departed?1:0)-A)*rt(2.95,T),w=V0(w+T*(y?M<.21?.93:0:-1.41),0,1);const W=To(w),O=y?n0.lerp(1,o.zoom,n0.smoothstep(w,.244,1)):o.zoom;R+=(O-R)*rt(9,T);const G=To(M);if(Q0.set(z()+.029*B,0,-_.y*.074),Ie.setFromEuler(Q0).slerp(K2,1-A).premultiply(q),a.bank){const X=a.battle?Math.sin(a.bank):a.bank;Ie.multiply(l.setFromAxisAngle(ao.set(0,0,1),-X*(.59-.3*To(M))))}f.slerp(Ie,rt(a.battle?13:9,T)),t.quaternion.copy(f),W>0&&(Q0.set(-.146,-1.73,0),t.quaternion.slerp(Ie.setFromEuler(Q0).premultiply(e.quaternion),W)),Q0.set(o.pitch,o.yaw,0),t.quaternion.multiply(Ie.setFromEuler(Q0));const K=Math.max(1,1.18/t.aspect),$=Math.min(1,R/.64),N=1-n0.smoothstep($,.202,1);Ma.set(-.69*D.x,6.04-.52*D.y+U*.28,29+U*1.02+B*5.85-.56*D.z).multiplyScalar(Math.max(R,.64)*K).lerp(ao.set(0,0,19.1*K),N).applyQuaternion(t.quaternion),N>0&&Ma.addScaledVector(ao.set(0,1.395,-3.062).applyQuaternion(e.quaternion),N),t.position.copy(E).add(Ma),a.range<2e4&&s(E,t.position),et.copy(Q2);const Z=V0(o.pitch,-.92,.85),s0=V0(o.yaw,-2.08,2.08),o0=Z*.62,x0=.126*Math.cos(o0)-.11*Math.sin(o0);et.x-=G*x0*Math.sin(s0),et.y+=G*(.11*(Math.cos(o0)-1)+.126*Math.sin(o0)),et.z+=G*(.126-x0*Math.cos(s0)),et.x-=.044*D.x+.021*_.y,et.y-=.031*D.y+.012*_.x,et.z+=.082*B-.042*D.z,et.applyQuaternion(e.quaternion).add(E),T1.set(0,1,0).applyQuaternion(e.quaternion),ao.subVectors(t.position,et);const H=ao.dot(T1);ao.addScaledVector(T1,-H);const Y=To(V0((1-G)/.22,0,1));t.position.copy(et).addScaledVector(ao,(1-G)*Y).addScaledVector(T1,(1-G)*H+Math.sin(G*Math.PI)*1.72),Q0.set(V0(o.pitch,-.92,.85)-.127+.019*B,V0(o.yaw,-2.08,2.08),0),Yo.setFromEuler(Q0).premultiply(e.quaternion),t.quaternion.slerp(Yo,G),Q0.set(.35*P*Math.sin(42*C)+.002*Math.cos(.85*C),P*.29*Math.cos(36*C),P*.28*Math.cos(21*C)),t.quaternion.multiply(Ie.setFromEuler(Q0));const Q=n0.lerp(55,74*Math.sqrt(Math.max(.64,R)),G);if(t.fov=V0(Q+Math.min(8.8,F*.0085)+U*5.3+B*7.1,39,101),$<1&&(t.fov=n0.radToDeg(2*Math.atan(Math.tan(n0.degToRad(.5*t.fov))*n0.lerp($,1,G)))),b&&(t.position.copy(E),t.quaternion.copy(q).multiply(Ie.setFromEuler(Q0.set(o.pitch,o.yaw,0))),t.fov=V0((a.lens||58)*R,5,110)),c>=0||h>0){const X=P1[c];if(X){const Rt=X.h*O1(X);m.set(X.x,qn+.356,X.z),h===0&&(d.copy(m),u=Rt);const F0=rt(8.8,T);d.lerp(m,F0),u+=(Rt-u)*F0}h=V0(h+T*(X?M>.84?1.85:0:-2.36),0,1);const e0=To(h)*G;m.copy(d),m.y+=.212*(1-n0.smoothstep(Math.abs(m.x),.05,.653));const h0=m.applyQuaternion(e.quaternion).add(E);t.position.lerp(h0,e0),l.setFromEuler(Q0.set(-Math.PI/2+o.pitch,o.yaw,0)).premultiply(e.quaternion),t.quaternion.slerp(l,e0);const _0=Math.max(u,.2488/t.aspect),z0=n0.radToDeg(2*Math.atan(.5*R*_0/.356));t.fov=n0.lerp(t.fov,z0,e0)}if(i=V0(i+T*(r?M>.94&&h===0?1.72:0:-2.63),0,1),n=0,i>0){const X=To(i)*G;m.copy(Ks),Xo.set(.068,.173,.017).add(It),Qs.lookAt(m,Xo,Y2),l.setFromRotationMatrix(Qs).multiply(Ie.setFromEuler(Q0.set(o.pitch,o.yaw,0))).premultiply(e.quaternion),m.y+=.12*(1-X),t.position.lerp(m.applyQuaternion(e.quaternion).add(E),X),t.quaternion.slerp(l,X),t.fov=n0.lerp(t.fov,n0.radToDeg(2*Math.atan(.312*R/Math.min(1,t.aspect/1.42))),X),ka.setFromEuler(Q0.set(_n(_),0,In(_))),Xo.set(.017,.183,.044).applyQuaternion(ka).add(It),Xo.sub(Ks).applyQuaternion(e.quaternion).applyQuaternion(ka.copy(t.quaternion).invert()),n=-Xo.z}if(g>=0){const[X,e0,h0,_0,z0,y0,Rt]=A1[g],F0=y0<1,p1=F0?y0:y0*K;t.quaternion.copy(e.quaternion).multiply(Ie.setFromEuler(Q0.set(X,e0,h0))),m.set(0,_0,z0).applyQuaternion(e.quaternion).add(E),Yo.setFromEuler(Q0.set(o.pitch,o.yaw,0)),F0||t.quaternion.multiply(Yo),t.position.set(0,0,p1).applyQuaternion(t.quaternion).add(m),F0?t.quaternion.multiply(Yo):a.range<2e4&&s(E,t.position);const m1=Rt*V0(R,.42,1.75)*(F0?K:1);t.fov=n0.radToDeg(2*Math.atan(.5*m1/y0)),n=F0?y0-.156:t.position.distanceTo(m)}else y&&w>.8&&(m.set(0,1.456,-3.025).applyQuaternion(e.quaternion).add(E),n=t.position.distanceTo(m));return t.updateProjectionMatrix(),t.updateMatrixWorld(),G}return{reset:x,toggle:S,insertView(){p||S(),c=-1,r=!r,o.pitch=o.yaw=0,o.zoom=1},get focus(){return n},get aperture(){return g>=0?A1[g][5]<1?.152:3.6:y&&w>.8?n0.smoothstep(w,.8,1)*3.6:n0.smoothstep(i,.25,1)},consoleView(){r=!1,p||S(),c=c===P1.length-1?-1:c+1,o.pitch=o.yaw=0,o.zoom=1},get panel(){return g>=0?"Crew  "+(g+1)+" / "+A1.length:r?"Flight controls":P1[c]?.name},crewView(T){v(),b&&(a.lifting=!0),g=T??(g===A1.length-1?-1:g+1),b=p=y=!1,w=M=0,o.yaw=o.pitch=0,R=o.zoom=1},get portrait(){return g},inspect(){v(),g=-1,b&&(a.lifting=!0),b=p=!1,y=!y,o.yaw=o.pitch=0,o.zoom=y?.054:1},get wing(){return y||g>=0},survey(){v(),g=-1,y=!1,w=0,b=!b,b||(a.lifting=!0),p=!1,R=o.zoom=1,M=0},get nose(){return b},step:k,get cabin(){return p},get aligned(){return A}}}const l1=document.querySelector("#space"),ds=l1.getContext("webgl2",{powerPreference:"high-performance",alpha:!1});if(!ds)throw document.querySelector("#loading small").textContent="WebGL 2 is unavailable. Enable hardware acceleration and reload the demo.",new Error("WebGL 2 required");const ho=!!ds.getExtension("EXT_clip_control"),N0=new Lr({canvas:l1,context:ds,reversedDepthBuffer:ho,logarithmicDepthBuffer:!ho,powerPreference:"high-performance"});N0.info.autoReset=!1;const X0=new dn(55,1,.035,22e5),Re=new ts,Z2=new jr;async function sa(t){const e=await(await fetch(t)).arrayBuffer(),a=new Uint8Array(e);return a[0]!==31||a[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const J2=sa(Cl).then(xr),ec=sa(Dl),tc=fetch(Rl).then(t=>t.arrayBuffer()),us=location.hash==="#chase"&&!document.body.dataset.demo,Ys=sa(us?Ul:Ni),oc=sa(Ll),ac=fetch(Fl).then(t=>t.arrayBuffer()),sc=Promise.all(Array.from(document.querySelectorAll("[data-planet]"),t=>Z2.loadAsync(t.href))),na=vr(),c1=Yl(N0),Nt=await sc.catch(t=>{throw document.querySelector("#loading small").textContent="Planet textures could not load. Check the local files and reload the demo.",t}),j0=br(na,c1.shadowSize,ho,Nt[9],Nt[10]),On=await J2,Hn=Qi(On),r0=new nn(Hn),Ke=Yi(na,Nt[0]);Ke.params.cumulus={value:Ji()};const At=f2(N0,X0,ho,Ke.params),hs=o2(Ke,Nt[1],Nt[2],Nt[11],await tc),co=Tl(Re,Ke.params,On,Nt.slice(3,9).concat(Nt.slice(12))),ps=tl(co.uniforms);j0.setMeter(ps.texture);Re.add(hs);const{station:ze,lab:a1}=G2(j0);Re.add(ze);const K0=new D0;Re.add(K0);const Eo=Pi(K0,j0);At.installPane(Eo.windshield);const Ye=q2(K0,j0);j0.railLight(N0,Ye.breakers);j0.reading.prepare(N0,Ye.trimParts,Ye.breakers);El(ze,K0,Ye.home,await ac);Pl(ze,K0,Ye.home,await oc);jl(ze,await ec);const Oa=Wl(N0,K0,Ye,Eo.windshield,At.pits,j0.visor),Ha=$i(K0,na),nc=Hl(Eo,na,j0),Wn=Se.clone(),rc=j(0,0,-1e3),ic=a1.localToWorld(B1(0,-29.5,6.2));function $n(){Wn.copy(Se);const t=ze.visible;ze.visible=!0,j0.yard.draw(N0,ze,rc),ze.visible=t,j0.lab.draw(N0,a1,a1.position),j0.bench.draw(N0,a1,ic)}$n();Ke.update(r0,K0.position,0);co.update(r0);const Gn=Bl(N0,Re,K0,j0,Ke.params,ho);Gn.init();const lc=N0.compileAsync(Ye.home,X0,Re),Kn=en(ze),Bt=ze.clone();Bt.traverse(t=>{t.matrixWorldAutoUpdate=!0});Bt.matrixAutoUpdate=!0;Bt.visible=!1;Re.add(Bt);const cc=j(),j1=j(),Xs=new X1,Zs=new L0,Sa=new Xa(j(),10600);function fc(t){const e=Bt.position.copy(r0.position).negate();t&&e.add(t);const a=e.lengthSq();if(a<26e3**2)return!0;if(t&&(Zs.multiplyMatrices(X0.projectionMatrix,X0.matrixWorldInverse),Xs.setFromProjectionMatrix(Zs,X0.coordinateSystem,X0.reversedDepth),Sa.center.copy(e),!Xs.intersectsSphere(Sa)))return!1;j1.subVectors(Ka,r0.position);const o=n0.clamp(e.dot(j1)/a,0,1);return cc.copy(e).multiplyScalar(o).distanceTo(j1)>Ue-Sa.radius}const Fo=gr(l1,t=>st.run(t),r0),Le=X2(X0,K0,r0,Fo.look,Kn.clip),H1=ze.children.slice(),ra=new D0;Re.add(ra);const dc=Ql(ra,j0,H1),uc=Ol(N0,Re,a1,K0,ra,j0.shields),W1=$l(),at=us?yr(Re,N0,j0,c1,ho,r0,W1,await Ys,ze):Ii(Re,N0,j0,c1,ho,r0,W1,await Ys,K0,hs,Ke.params,()=>{Fo.reset(),Le.reset(),At.cut()}),st=_l(r0,Le,W1,Fo,At.cut,at);await lc;function hc(){const t=new nn(Hn);t.heat=1,t.altitude=t.clearance=12,Ye.show(1,t,0,H1),X0.position.set(0,1.4,-3),X0.updateMatrixWorld(),Ha(t,0,1),j0.project(N0,K0,!0),Oa(1),At.resize(224,126,c1.samples),Ke.params.cartesian.value.set(0,684e3),co.update(t),Ke.params.altitude.value=12,ps.read(N0),co.reflect(N0,X0),At.render(Re,0,1,Fo.look,null,.62,1),Oa(0),Ye.show(0,r0,0,H1),Ha(r0,0,0),co.update(r0),Ke.update(r0,K0.position,0),At.cut()}hc();(us||location.hash==="#defense"||location.hash==="#battle"||document.body.dataset.start==="battle")&&st.run("battle");const pc=Xl(X0,At,hs,c1);let xt=0,za=0,R1=0,Wa=!1;const C1=1/120;window.addEventListener("resize",()=>{Wa=!1});window.framesDrawn=0;function $a(t){const e=za?Math.min(.0667,(t-za)*.001):0;if(za=t,st.paused||pc(e),st.paused&&Wa){requestAnimationFrame($a);return}Wa=st.paused,N0.info.reset();const a=Fo.read(e);if(!st.paused)for(xt+=e,R1+=e;R1>=C1;){if(r0.battle){if(at.step(C1,a),at.readout.complete){st.run("finish"),R1=0;break}}else r0.step(C1,a,Kn.contact);R1-=C1}const o=r0.range<26e3;ra.visible=ze.visible=o;const s=r0.battle?at.readout.route.yard:null;o&&dc(xt,r0.velocity.length(),r0.velocity);const f=Le.step(e,xt);if(o||(X0.position.sub(r0.position),K0.position.set(0,0,0),X0.updateMatrixWorld()),at.update(X0),Bt.visible=!o&&(!r0.battle||!!s)&&fc(s),Ke.update(r0,K0.position,xt),co.update(r0),(o||Bt.visible)&&Wn.distanceToSquared(Se)>1e-5&&$n(),j0.setAir(r0),s&&Bt.visible){j0.shared.origin.value.sub(s),j0.shared.passage.value.x=n0.smoothstep(j0.shared.origin.value.length(),6900,7900);const m=j1.subVectors(s,Ka),l=Math.sqrt(1-Ue**2/m.lengthSq());j0.shared.yardSunlight.value=n0.smoothstep(Se.dot(m.normalize())+l,-.006,.006)}uc(r0.position,Se),j0.reading.follow(K0,st.reading);const d=X0.fov<33||Le.portrait>=0;Le.nose||Ye.show(f,r0,xt,r0.battle?at.readout:H1,d),j0.glass.uniforms.visibility.value=1-n0.smoothstep(f,.71,.93),Eo.verniers(r0,xt),nc(xt,r0),Ha(r0,xt,f),K0.visible=!Le.nose&&!(r0.battle&&at.readout.respawn),K0.visible&&(Gn.take(r0.position),Eo.canopy.visible=!0,j0.project(N0,K0,f>.43||d),Eo.canopy.visible=f<.934,r0.altitude<24500&&ps.read(N0),Oa(f,d&&f<.888),Ye.selectRacks(X0)),co.reflect(N0,X0,at.mirror),At.render(Re,xt,f,Fo.look,o?null:r0.position,Le.focus,Le.aperture),W1.update(r0,f,st.paused),st.update(X0,f),window.framesDrawn||document.querySelector("#loading").remove(),window.framesDrawn++,(window.framesDrawn%16===1||r0.battle&&at.readout.complete)&&(window.stats={...at.stats(),draws:N0.info.render.calls,triangles:N0.info.render.triangles,speed:r0.velocity.length(),height:r0.altitude,clearance:r0.clearance,air:r0.air,heat:r0.heat,route:r0.routeTime,guided:r0.guided,orientation:r0.orientation.toArray(),position:r0.position.toArray(),resolution:[l1.width,l1.height],portrait:Le.portrait,camera:Le.cabin?"interior":Le.wing?"wing":Le.nose?"survey":"chase"}),requestAnimationFrame($a)}requestAnimationFrame($a);
