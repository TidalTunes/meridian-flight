import{v as F,f as yi,l as O1,a as $1,r as Je,P as e0,T as Y,b as i0,m as Qs,s as As,c as wi,d as y0,t as a0,h as Xs,e as Mi,g as ki,i as zi,j as Si,o as ur,k as aa,n as Ai,p as Ft,q as Ve,u as Ra,w as Ti,x as sa,y as Ri,z as Ci,A as Dt,B as Di,C as Pi,D as hr,E as Ts,F as _0,G as Ei,H as Ie,I as Gt,J as Qt,K as Ce,L as ft,M as Co,N as Rs,O as Cs,Q as Ds,R as Ps,S as pr,U as mr,V as Es,W as qi,X as y1,Y as An,Z as ji,_ as na,$ as ra,a0 as ia,a1 as la,a2 as qs,a3 as Li,a4 as Ys,a5 as Fi,a6 as Ii,a7 as xr,a8 as Ui,a9 as Vi,aa as _i,ab as Ni,ac as vr,ad as Bi,ae as Oi}from"./formation-DE6YOU8f.js";import{cg as M0,M as q0,cj as n0,K as w0,D as It,h as De,i as R0,x as m1,aU as Q1,L as X1,z as Y1,V as Wo,av as br,ci as T0,J as gr,cx as $i,co as f1,cm as d1,cp as Ba,k as B0,cy as yr,C as Me,az as u1,cq as Hi,cz as Wi,cn as et,bH as mt,cA as Ki,cB as Gi,c5 as Zs,cu as wr,ch as x1,ct as Qi,cC as Mr,ai as v1,o as me,c6 as Xi,y as Yi,f as K0,a as ge,am as h1,O as Z1,aM as Js,cl as Oa,cD as en,H as Ko,cf as bo,cr as $a,F as Ha,d as kr,P as zr,ah as Tn,cE as Sr,bI as Zi,U as Wa,ck as Ka,X as tn,g as Ar,aD as Tr,u as Rr,B as Ji,cF as el,cG as on,q as Cr,cH as tl}from"./three-core-DhTEVmrE.js";import{W as an,a as ol}from"./three-renderer-BXIDYgAx.js";import"./spatial-index-BCH8_BsR.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&o(d)}).observe(document,{childList:!0,subtree:!0});function a(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(s){if(s.ep)return;s.ep=!0;const l=a(s);fetch(s.href,l)}})();const js=[-15600,699500,12,Math.PI/2,0,0,0,.19,.894,.183,.78,.75,-.265,0],qo=(t,e)=>-(t*t+e*e)/(2*Je);function al(){const t=yi(js[0],js[1],0),{up:e,right:a}=O1(t,$1()),o=new M0().setFromRotationMatrix(new q0().lookAt(F(),a,e)),s=o.clone().invert();return{origin:t,rotation:o,inverse:s,yard:null}}const be=new M0().setFromAxisAngle(F(1,0,0),-.285),sn=F(0,30200,47200),Te=(t,e,a)=>F(t,e,a).applyQuaternion(be).add(sn),ke=F(0,1120,3500),nn=-5120,rn=[["BREAKWATER",1280,1780],["WEST RELAY",-3190,-650],["CROWN ARRAY",290,-2690]],Dr=[[-2100,2020],[-4440,1540],[-3400,560],[2430,940],[170,-1450],[1400,-2340],[-2870,-2240],[-4660,-1850],[730,1140],[-790,240]],sl={carrier:["Resolute","Tianhe"],frigate:["Kestrel","Haiyan"],interceptor:["Rook","Jade"],heavy:["Goshawk","Manta"],special:["Shepherd","Lantern"],jet:["Shrike","Petrel"],battery:["Sentry","Sentry"],node:["Relay","Relay"]},nl={carrier:[2750,16500,23],frigate:[670,1620,38],special:[108,720,72],interceptor:[9,52,263],heavy:[12,86,221],jet:[11,48,234],battery:[24,116,0],node:[101,680,0],player:[9,100,310]};function ln(t,e){const a=[];if(t==="battery")return[F(0,5,0)];for(const o of[-1,1])if(t==="frigate")(e?[308,335,335,319,282,214]:[112,131,155,201,202,184]).forEach((l,d)=>a.push(F(o*l,e?10:4,(d-2.5)*(e?99:140))));else if(t==="carrier")for(let s=0;s<8;s++)a.push(F(o*(e?676:575),e?64:45,s*390-1320));return a}const rt=-2390,ca=-1810,{smoothstep:eo}=n0,{sin:vt,cos:fa,abs:Ne,hypot:rl,max:Xo,min:bt}=Math;function Ge(t,e,a=-1e3){if(Ne(t)>11100||Ne(e)>11600)return a;const o=281*vt(t*.00137+e*5e-4)+117*fa(e*.00313-t*.00349)+47*vt(t*.0108+e*.006)+18*vt(e*.0251+t*.022),s=t+.47*o,l=e+o,d=bt(-l-3120,8660-Ne(s+840)),p=bt(s-2020,4640-l,8960-s),c=s+8390+457*vt(l*.0017)+346*fa(s*.00185-l*.0032)+.61*o,r=bt(-s-6010,1770-l,c),i=bt(929-Ne(t+5120+.3*o),2070-Ne(e+170+.59*o)),n=1-rl((s+1150)/3090,(l+1830)/3210),f=bt(1100-Ne(t+190),e-493+.32*o),u=bt(36+.012*(e+1150)-Ne(t+348),e+1280,990-e),h=bt(129+36*fa(.004*t)-Ne(e-432-38*vt(.0048*t)),t+3400,-1370-t),b=bt(67+.021*(e+2820)-Ne(t+2089-47*vt(e*.004)),e+2820,470-e),x=bt(Xo(d,p,r,i,n*1710),-Xo(f,u,h,b)),v=vt(.00231*s+l*81e-5)+.62*vt(l*.00369+s*.0016)+.25*vt(.0098*s-.006*l)+.13*vt(.021*s+.025*l),z=eo(-l,4550,8740)*eo(9580-Ne(t),0,3400),k=eo(s,2760,5850)*eo(6700-l,0,4800),M=Xo(0,164+123*v+278*fa(s*74e-5+l*67e-5)),A=eo(x,-145,1470),R=eo(-s,6320,8060)*eo(c,-115,621)*(194+93*v+.81*M),S=bt(6.1,x*.107)+A*Xo(0,.51+.83*v+z*(240+M)+k*(169+.72*M)+R),y=Xo(Ne(t+.79*o),Ne(e+.87*o));return Xo(a,S-1400*eo(y,9290,10800))}const il=`
uniform float harborActive;
vec2 bayPoint(vec2 xy){return vec2(699500.-xy.y,-15600.-xy.x);}
float estuary(vec2 p,float base){
  float x=p.x,z=p.y;
  if(abs(x)>11100.||abs(z)>11600.)return base;
  float wave=281.*sin(x*.00137+z*.0005)+117.*cos(z*.00313-x*.00349)+47.*sin(x*.0108+z*.006)+18.*sin(z*.0251+x*.022);
  float dx=x+.47*wave,dz=z+wave;
  float head=min(-dz-3120.,8660.-abs(dx+840.));
  float arm=min(min(dx-2020.,4640.-dz),8960.-dx);
  float margin=dx+8390.+457.*sin(dz*.0017)+346.*cos(dx*.00185-dz*.0032)+.61*wave;
  float west=min(min(-dx-6010.,1770.-dz),margin);
  float spit=min(929.-abs(x+5120.+.3*wave),2070.-abs(z+170.+.59*wave));
  float island=1.-length((vec2(dx,dz)+vec2(1150.,1830.))/vec2(3090.,3210.));
  float strait=min(1100.-abs(x+190.),z-493.+.32*wave);
  float canal=min(36.+.012*(z+1150.)-abs(x+348.),min(z+1280.,990.-z));
  float creek=min(129.+36.*cos(.004*x)-abs(z-432.-38.*sin(.0048*x)),min(x+3400.,-1370.-x));
  float narrows=min(67.+.021*(z+2820.)-abs(x+2089.-47.*sin(z*.004)),min(z+2820.,470.-z));
  float land=min(max(max(head,arm),max(max(west,spit),island*1710.)),-max(max(strait,canal),max(creek,narrows)));
  float rolling=sin(.00231*dx+dz*.00081)+.62*sin(dz*.00369+dx*.0016)+.25*sin(.0098*dx-.006*dz)+.13*sin(.021*dx+.025*dz);
  float ridge=smoothstep(4550.,8740.,-dz)*smoothstep(0.,3400.,9580.-abs(x));
  float side=smoothstep(2760.,5850.,dx)*smoothstep(0.,4800.,6700.-dz);
  float peak=max(0.,164.+123.*rolling+278.*cos(dx*.00074+dz*.00067));
  float grade=smoothstep(-145.,1470.,land);
  float bluff=smoothstep(6320.,8060.,-dx)*smoothstep(-115.,621.,margin)*(194.+93.*rolling+.81*peak);
  float h=min(6.1,land*.107)+grade*max(0.,.51+.83*rolling+ridge*(240.+peak)+side*(169.+.72*peak)+bluff);
  float edge=max(abs(x+.79*wave),abs(z+.87*wave));
  return max(base,h-1400.*smoothstep(9290.,10800.,edge));
}
`,{sin:cn,cos:Ca,hypot:ll,PI:cl,atan2:fl}=Math,Uo=-2340,Vo=105,fn=181,F1=146,At={x:Uo,z:Vo,a:fn,b:F1},I1=qo(Uo,Vo),jo=32,i1=.421,r1=(t,e)=>77+5*Ca(2*t)-8*e+6.5*cn(e*cl)+(3.95-2.8*e)*Ca(jo*t),Pr=t=>103+5*Ca(2*t),ze=(t,e,a)=>F(Uo+fn*e*cn(t),I1+a,Vo+F1*e*Ca(t));function dl(t,e,a,o){const s=(t-Uo)/fn,l=(a-Vo)/F1,d=e-I1,p=o/F1;if(Math.abs(s)>1.22+p||Math.abs(l)>1.22+p||d>109+o||d<9-o)return!1;const c=ll(s,l);if(c>1.22+p)return!1;if(d<12.2+o)return!0;if(c<i1-p)return!1;const r=fl(s,l);if(c<1.04+p){const i=Math.max(0,Math.min(1,(1.02-c)/(1.02-i1)));if(d<=r1(r,i)+o+1&&d>=r1(r,i)-o-5||d<71+o&&(c>=.82-p||d<14+o+(c+p-i1)*102))return!0}return d>13-o&&d<Pr(r)+o&&Math.abs(c-1.025)<.05+p&&Math.abs(cn(.5*jo*r))<(o+2)*jo/(2*F1)}function ul(t,e){const a=new e0(1,432),o=14211018,s=10922928,l=10314305,d=4539980,p=2171434,c=3691104,r=(x,v,z=96)=>Array.from({length:z},(k,M)=>{const A=M*Y/z;return ze(A,x,typeof v=="function"?v(A):v)});function i(x,v){a.surface(x.map(([z,k])=>r(z,k)),z=>v[z],!1)}i([[1.213,-7],[1.213,10.5],[1.14,10.5],[1.136,12],[.003,12]],[d,s,p,8617586]),i([[.931,11],[.942,20],[.974,20],[.979,24],[.949,25],[.969,35],[.99,36],[.99,38],[.965,38],[.997,52],[1.018,52],[1.018,55],[.997,55],[1.008,58],[1.013,66],[.988,68],[.833,68],[.815,56],[.782,55],[.666,41],[.673,39],[.663,36],[.554,28],[.555,26],[.435,14],[.435,11]],[c,d,s,p,c,d,o,d,c,d,o,d,l,11033913,o,p,d,7354670,o,p,11687232,d,8077366,p,d]);for(const[x,v,z]of[[.979,32,o],[1,48,s],[1.018,57,p],[1.018,61,s],[1.015,65,s],[.823,56,o],[.667,40,l]])i([[x,v],[x,v+1.2],[x-.02,v+1.2]],[z,z]);const n=[],f=jo*6,u=(x,v)=>ze(x,1.02-(1.02-i1)*v,r1(x,v));for(let x=0;x<=7;x++)n.push(Array.from({length:f},(v,z)=>u(Y*z/f,x/7)));a.surface(n,(x,v)=>v%6===0?14473678:16118760,!1,!0,.33),a.surface([r(i1,x=>r1(x,1),f),r(i1,x=>r1(x,1)-4,f)],p,!1),a.surface([r(1.02,67,f),r(1.02,x=>r1(x,0),f)],3492181,!1);const h=(x,v,z,k)=>a.beam(x.toArray(),v.toArray(),z,k);for(let x=0;x<jo;x++){const v=x*Y/jo,z=Y/jo,k=ze(v,1.054,Pr(v)),M=ze(v,1.016,58);for(const A of[-1,1]){const R=ze(v+A*.29*z,1.109,12);h(R,M,2.42,s),h(M,ze(v+A*.46*z,1.019,67),1.83,o),h(R,k,.53,d),h(k,u(v+A*.37*z,.65),.58,o),h(M,ze(v+A*.5*z,1.021,58),1.16,d)}h(M,k,2.27,o),h(k,u(v,1),.88,d);for(let A=0;A<7;A++)h(u(v,A/7),u(v,(A+1)/7),1.27,s);for(let A=0;A<5;A++){const R=v+z*(A*.2);h(ze(R,.961,25),ze(R,.981,35),.88,d),h(ze(R,.976,38),ze(R,1.001,52),.95,s),h(ze(R,1.018,56),ze(R,1.021,68),.63,d)}if(x%4===0){const[A,R,S]=ze(v,1.055,12).toArray();a.box(A,R+4.2,S,26,8.4,18,c,[0,v,0]),a.box(A,R+8.9,S,35,1.2,32,o,[0,v,0])}}for(let x=-5;x<=5;x++)a.box(Uo+x*10,I1+12.06,Vo,10,.1,68,x%2?4350765:4811317);for(const x of[-1,0,1])a.box(Uo+x*52.5,I1+12.17,Vo,.45,.15,65,o);for(const x of[-1,1])a.box(Uo,I1+12.17,Vo+x*32.4,105,.15,.45,o);const b=a.mesh(t,e);return b.renderOrder=16,b}const{sin:Q0,cos:jt,floor:Er,ceil:hl,min:ns,max:ya,abs:Do,hypot:Ls}=Math,wa=-7168,Ma=8,$t=1536,U1=t=>641+33*jt(.004*t)+38*Q0(.0048*t),qr=`
uniform sampler2D cityRoof;
vec2 cityUV(vec2 p){return (p+${-wa}.)/${Ma*$t}.;}
`;function Rn(){const t=new Uint8Array($t*$t),e=s=>Er((s-wa)/Ma);function a(s,l,d,p,c,r){const i=jt(c),n=Q0(c),f=(Do(d*i)+Do(p*n))*.5,u=(Do(p*i)+Do(d*n))*.5,h=ns($t-1,e(s+f)),b=ns($t-1,e(l+u)),x=ya(0,e(s-f)),v=ya(0,e(l-u)),z=ya(1,ns(255,hl(r/3)));for(let k=v;k<=b;k++){const M=wa+(k+.5)*Ma-l;for(let A=x;A<=h;A++){const R=wa+(A+.5)*Ma-s;if(Do(R*i-M*n)>d*.5||Do(R*n+M*i)>p*.5)continue;const S=A+k*$t;t[S]<z&&(t[S]=z)}}}function o(s,l,d,p){const c=e(l+p*.5),r=e(s+d*.5);for(let i=e(l-p*.5);i<=c;i++)for(let n=e(s-d*.5);n<=r;n++)if(t[n+i*$t])return!1;return!0}return{levels:t,plot:a,vacant:o}}function pl(t){const e=i0(4821);function a(l,d,p,c=!1){let[r,i,n]=l(0);for(let f=1;f<=d;f++){const[u,h,b]=l(f/d),x=Math.atan2(u-r,h-i),v=Ls(u-r,h-i),z=(b-n)/v,k=(n+b)*.5,M=(A,R,S,y,m,g,w=0,T=!1)=>t((u+r)/2+A*jt(x),(h+i)/2-A*Q0(x),R,S,v+2.8,k+y,x,m,g,w,T,z);M(0,p,3.6,-3.6,4,.7,0,!0),c&&M(0,p+38,26,-29.6,9,.86,0,!0),M(0,1.4,.54,.02,9,1.1,1),k>14&&f%2===0&&t(r,i,6,20+n,8,-23,x,9,1,0,!0);for(const A of[-1,1]){if(M(A*(p*.5-2.1),4.2,.78,0,9,.92),k<14){const R=A*(p*.5+3),S=e(5.4,12);t(r+R*jt(x),i-R*Q0(x),S,S*e(.93,1.54),S,k-.58,x,7,e(.84,1.33))}e()<.7&&t(r+7*A*jt(x),i-7*A*Q0(x),2.2,1.57,5,k+.13,x,5,e(.39,2),1)}r=u,i=h,n=b}}const{x:o,z:s}=At;a(l=>[o+245*Q0(l*Y),s+200*jt(l*Y),11.1],64,25,!0),a(l=>[-2198-30*Q0(l*8)-53*l,-2940+l*2860,11+27*Q0(Math.PI*l)**2],97,28),a(l=>[-3650+1500*l,120-253*Q0(Math.PI*l*.78),11.8+16*Q0(Math.PI*l)**4],55,31),a(l=>[-3800+6100*l,-3492-119*Q0(5.93*l),10.7+23*Q0(3*Math.PI*l)**4],102,34),a(l=>[-2190+4040*l,-1410-53*Q0(l*7.25),12+14*Q0(Math.PI*l*3)**4],80,29),a(l=>[-2663+48*Q0(5*l),-370+1240*l,12+39*Q0(Math.PI*l)**2],39,29),a(l=>{const d=-3230+1800*l;return[d,U1(d),11.7]},68,21,!0),a(l=>[-2340+59*Q0(5.1*l),U1(-2340)+628*l,11+8*Q0(Math.PI*l)**2],22,19)}function ml(t,e,a){const o=i0(1946);let s=0;const{x:l,z:d}=At;for(let p=0;p<55;p++){const c=-3214+p*32,r=U1(c),i=Math.atan2(32,U1(c+16)-U1(c-16));e(c,r-45,38,25,34,-17,i,9,.85),e(c,r-46,27,1.48,35,8,i,7,1.09),e(c,r-65,6,19,36,-13,i,9,1.23);for(let n=0;n<3;n++){const f=o(-16,16),u=o(9,16);e(c+f,r-43+f*jt(i)+o(-7,7),u,u*o(.84,1.47),u,9,i,7,o(.8,1.63))}if(p%5===3&&(e(c,r-81,33,12,11,-7,i,9,1.17),e(c,r-98,5,11,47,-6,i,9,1)),!(c<-2570||c>-1910||!t.vacant(c,r+89,29,130))){e(c,r+89,139,25,38,-17,i,4,1.12),e(c,r+87,113,1.56,37,8.1,i,7,1.23);for(let n=0;n<6;n++){const f=o(8,19);e(c+o(-16,16),r+o(33,140),f,f*o(.68,1.26),f,9,i,7,o(.77,1.34))}}}for(let p=0;p<12;p++){const c=-3050+p*40;if(e(c,162,40.2,27,229,-17,0,9,.86),p%3===1&&e(c,312,8,15,o(69,145),-12,.03,9,.86),p%4!==2){const r=o(13,35);e(c,95,35,r,71,10,0,2,o(.8,1.36),0,!0),e(c,95,36,1.9,72,10+r,0,5,1.62,1),s++}}for(let p=0;p<72;p++){const r=-5560+p*94,i=-620-121*jt(r*.002);for(let n=0;n<88;n++){const f=i+(n-44)*94;if(f<-4290||f>3360||Do(f+348)<116&&r>-1290||a(f,r,94,94)||Ls((f-l)/290,(r-d)/278)<1.21||r>480&&f>-2380&&f<1980)continue;const u=Ge(f,r);if(u<1||u>153||!t.vacant(f,r,75,75)||Ls(Ge(f+42,r)-u,Ge(f,r+42)-u)>12)continue;const b=.231*Q0(.002*r),x=ya(9,u+1);if(o()<.14)continue;e(f,r,94*1.03,25+u,94*1.03,x-25-u,b,4,o(.67,1.31)),e(f,r,78,1.1,76,x,b,9,.88,1);const v=r<134&&r>-1560&&f<-1730,z=Q0(.005*f+r*.002)+jt(.004*r-f*.001);for(const k of[-1,1]){const M=f+k*21*jt(b),A=r-k*21*Q0(b),R=(v?38:8)+o(6,v?143:53)*(.76+.26*z),S=o(22,36),y=o(25,66);e(M,A,S,R,y,x,b,v?3:Er(o(0,4)),o(.64,1.37),0,!0),s++,e(M,A,S*.67,o(1,7),y*.57,x+R,b,5,o(.65,1.51),1)}}}for(let p=0;p<19;p++){const c=l+(p-9)*24;e(c,312,24.3,26,83,-18,0,9,1.09),e(c,328,24.25,.64,17,8,0,4,1.28,1);for(const r of[-6,6]){const i=o(10,20);e(c+r,346,10,i,i*.61,8,0,7,o(.52,1.12))}if(p%4===1){e(c,387,4,7,78,-4,0,9,1.34);for(let r=0;r<8;r++){const i=360+8*r;e(c+7,i,18,2.4,1.15,-1,0,5,1.46,1);const n=o(9,19);e(c+3+n/2,i+3.5,4.6,2.5,n,-.65,1.57,12,1.25),e(c+3+n/2,i+3.5,3.7,1.59,n*.55,1.78,1.57,1,1.19,1),r%3===1&&e(c+4+n/2,i+3.5,.33,n,.33,1.82,0,9,1.45,1)}}}return s}const f0=8,xl=[[-180,-2520,3640,1920,.037,1],[-3080,-1780,1730,3130,.048,.56],[-1210,-475,1530,1710,-.08,.72],[648,-430,1840,1660,.038,.91],[2230,-1640,1e3,3540,.05,.45],[1280,1290,1510,1500,-.16,.58],[-1650,1490,1690,1730,-.139,.41],[-3230,987,1070,1710,-.021,.28],[2460,794,640,1020,.04,.22],[-4e3,-3940,2860,830,.022,.28],[-1170,-4180,2340,922,-.035,.31],[1070,-4020,1900,810,.03,.34],[-6030,-1730,720,2860,.029,.14],[-5320,2270,2020,780,.03,.21]],Cn=[-270,-2310],vl=[nn,-170,1650,3870,0],[,Dn,bl]=rn[2];function gl(t,e,a){const o=e-bl;if(o<0||o>2800||t<Dn-65-.18*o||t>Dn+65+.023*o)return a;const s=115+.062*o;return a>s?s+7*Math.sin(t*.053+e*.069):a}const Pn=Math.PI,{sin:se,cos:ue}=Math;function yl(){const t=Rn(),e=i0(387237),a=i0(383938),o=i0(9124),s=i0(23841),l=new Map,d=new Map,p=(S,y)=>Math.floor(S/100)+Math.floor(y/100)*1e3;function c(S,y,m,g,w,T,C,P=0,q=!1){const I=Math.cos(C),U=Math.sin(C),j=m/2,V=w/2,N=(Math.abs(m*I)+Math.abs(w*U))/2+9,D=(Math.abs(w*I)+Math.abs(m*U))/2+9,L={x:S,z:y,halfX:j,halfZ:V,c:I,s:U,grade:P,round:q,top:T+g/2,base:T-g/2};for(let E=Math.floor((S-N)/100);E<=Math.floor((S+N)/100);E++)for(let _=Math.floor((y-D)/100);_<=Math.floor((y+D)/100);_++){const O=E+1e3*_;d.has(O)||d.set(O,[]),d.get(O).push(L)}}function r(S,y,m,g=0){if(y>850||Math.abs(S)>9550||Math.abs(m)>9300)return!1;if(dl(S,y,m,g))return!0;const w=d.get(p(S,m));if(!w)return!1;for(const T of w){const C=S-T.x,P=m-T.z,q=C*T.s+P*T.c,I=y-q*T.grade;if(I>T.top+g||I<T.base-g)continue;const U=C*T.c-P*T.s;if(!(Math.abs(U)>=T.halfX+g||Math.abs(q)>=T.halfZ+g)&&(!T.round||(U/(T.halfX+g))**2+(q/(T.halfZ+g))**2<1))return!0}return!1}let i=1;function n(S,y,m,g,w,T,C,P,q=1,I=0,U=!1,j=0,V=e()){const N=I===4||Math.max(Math.abs(S),Math.abs(y))>5280,D=N?3960:1320,L=Math.floor(S/D)+Math.floor(y/D)*100+(N?1e4:0);l.has(L)||l.set(L,[[],[],[],[],[]]),P===7&&g>2&&(I=3);const E=qo(S,y)+g*.5+T;(I===0||I===4)&&P!==6&&P<12&&t.plot(S,y,m,w,C,T+g),l.get(L)[I].push([S,E,y,m,g,w,C,P,q,V,j]),U&&c(S,y,m,g,w,E,C,j,I===4)}const f=[[-590,-2130,78,526],[-255,-2620,91,684],[-78,-2490,75,463],[-1080,-2580,68,393],[414,-804,67,375],[-1150,-293,64,319],[-3394,-1450,56,267],[925,902,64,238]],u=[...f.map(([S,y,m])=>[S,y,m*1.33]),...rn.map(([,S,y])=>[S,y,145]),...Dr.map(([S,y])=>[S,y,40])],h=[[-5150,1850,-5150,2060],[-4377,-1340,-3650,-1340],[-4377,286,-3647,120],[-2470,-1380,-1370,-1380],[-1760,-1770,-1760,-860],[-476,-480,-192,-480],[470,-1780,470,-980],[1180,-51,1180,780],[1322,-2130,1930,-2130],[-1600,119,-1600,820],[-3020,-468,-3020,401],[-3230,1510,-1800,1510],[-1230,1010,830,1010],[1130,-2970,1130,-3880],[-1730,-3170,-1730,-3880],[-830,-4060,-830,-8310],[1540,-4130,1540,-7800],[1970,-1290,2460,581]],b=Rn();pl((S,y,m,g,w,T,C,P,...q)=>{P===4&&b.plot(S,y,m+11,w+7,C,1),n(S,y,m,g,w,T,C,P,...q)});for(const[S,y,m,g]of h)b.plot((S+m)/2,(y+g)/2,49,Math.hypot(S-m,y-g)+9,Math.atan2(m-S,g-y),1);const x=(S,y,m,g)=>u.some(([w,T,C])=>Math.abs(w-S)<C+m/2&&Math.abs(T-y)<C+g/2);for(const[S,y,m,g,w,T]of xl){const C=Math.cos(w),P=Math.sin(w),q=y===1290||y===1490,I=(L,E,_,O,$,K,G,W=1,B=0,Z=!1)=>n(S+C*L+P*E,y-P*L+C*E,_,O,$,K,w,G,W,B,Z),U=Math.round(m/155),j=Math.round(g/144),V=m/U,N=g/j,D=new Uint8Array(U*j);for(let L=0;L<U;L++)for(let E=0;E<j;E++){const _=-m/2+(L+.5)*V,O=-g/2+(E+.5)*N,$=S+_*C+O*P,K=y-_*P+O*C;if(Math.hypot(_/m,O/g)>.575+.049*Math.sin($*.0047+K*.0031)&&!x($,K,V,N))continue;D[L+E*U]=1,I(_,O,V+.13,29,N+.13,f0-29,4,e(.8,1.15));const W=L%5===0||L===U-1||E%7===0||E===j-1,B=V-(W?34:19),Z=N-(W?34:19),t0=T<.3&&E%4===1,s0=q&&(y===1290?L===0||E===j-1:L===U-1||E===j-1),p0=!b.vacant($,K,B+4,Z+4),H=s0||e()<.061||Math.hypot($+14,K+1540)<289;if(I(_,O,B,1.2,Z,f0,H||p0?7:9,e(.82,1.26)),W){I(_+V/2-4,O,1.7,.16,N*.996,f0+.14,7,.85,1);for(let H0=0;H0<4;H0++)I(_+V/2-9,O+H0*30-45,1.9,1.4,4.5,f0+.2,5,e(.44,2.2),2),I(_+V/2-4,O+H0*30-44,4,7,4,f0+.3,7,e(.82,1.29),2)}const X=Math.exp(-((($-Cn[0])/713)**2+((K-Cn[1])/590)**2)),Q=q||y===-475||y===-430,J=Q?Math.max(0,1-Math.abs($+122)/2180)*(.68+.32*se($*.007+K*.0029)):0,o0=.49*T+.68*X+.21*ue($*.0037)*se(K*.0031)+J*.36,u0=e(.8,1.6)*Math.max(.14,o0),P0=u0>.63||t0?2:3,ve=u0>.44?2:3;!p0&&!H&&u0>.51&&!x($,K,B,Z)&&I(_,O,B*.96,10,Z*.97,f0,0,e(.7,.92),0,!0);for(let H0=0;H0<P0;H0++)for(let Ut=0;Ut<ve;Ut++){let Qo=function(Pe,Jt,Ee,yo,oa,mi,xi,vi,bi=1,gi=!1){const zn=j0+Pe*E0,Sn=oe+Jt*U0;n(S+C*zn+P*Sn,y-P*zn+C*Sn,Ee,yo,oa,mi+f0,w,xi,vi,bi,gi,0,s())};const j0=_+((H0+.5)/P0-.5)*B,oe=O+((Ut+.5)/ve-.5)*Z,b1=S+j0*C+oe*P,as=y-j0*P+oe*C,E0=B/P0*e(.55,.89),U0=Z/ve*e(.56,.94);if(x(b1,as,E0,U0)||p0&&!b.vacant(b1,as,E0*1.28,U0*1.2))continue;if(H||p0&&s()<.38||e()<.089){for(let Pe=0;Pe<4;Pe++){const Jt=e(5,13);I(j0+e(-15,15),oe+e(-14,14),Jt*1.39,Jt*e(.64,1.52),Jt*1.44,f0+1,7,e(.65,1.54),1)}continue}const ss=Q&&H0===(L+E)%P0&&Ut===(E+1)%ve&&a()<.32+.65*J,pi=t0?e(7,19):ss?a(83,172)+J*127:Math.min(480,9+u0*(21+163*Math.pow(e(),3))+X*139*e()),Y0=gl(b1,as,pi),yn=t0?2:Y0>110?e()<.5?1:3:Math.floor(e(0,4)),wn=ss?a(1.04,1.67):e(.54,1.43),Mn=Y0>105,tt=o(),g1=Mn&&tt<.205,kn=g1?4:0,ta=tt>.63?E0*.115:0;if(I(j0,oe,E0,Y0,U0,f0+.44,yn,wn,kn,!0),i++,Mn){if(ss||a()<.35){const Ee=a()<.5?-1:1,yo=a(.59,1.073);I(j0+E0*.444*Ee,oe-U0*.2,E0*.27,Y0*yo,U0*.54,f0,0,1.28,0,!0),I(j0-E0*.482*Ee,oe+U0*.22,E0*.108,Y0*1.032,U0*.38,f0,9,1.72,1),I(j0,oe+U0*.465,E0*.9,Y0*.159,U0*.31,f0,3,1.14,1)}const Pe=Y0*e(.034,.24),Jt=tt>.63?.59:g1?.963:.844;if(I(j0+ta,oe,E0*Jt,Pe,U0*.84,f0+Y0,yn,wn*.89,kn,!0),I(j0+ta,oe,E0*(Jt+.037),1.57,U0*.87,f0+Y0+Pe,5,1.57,g1?4:1),I(j0+ta,oe,E0*.39,3+tt*9,U0*.57,f0+Y0+Pe,5,.8,1),e()<.46&&I(j0+ta,oe,1.6,11+tt*31,1.6,f0+Y0+Pe,5,1.15,1),I(j0,oe,E0*1.02,1.52,U0*.99,f0+Y0-.91,5,1.8,g1?4:1),I(j0+E0*.48,oe,E0*.14,Y0*.982,U0*.41,f0,5,1.8,1),g1)for(let Ee=1;Ee<=4;Ee++)Qo(0,0,E0+2.5,1.54,U0+2.5,Y0*Ee*.2,9,1.47,4);else if(tt>.63){Qo(-.334,.19,E0*.23,Y0+Pe+7,U0*.71,0,tt>.83?2:1,.84,0,!0);for(const Ee of[-1,1])Qo(-.32,Ee*.47,E0*.36,Y0+Pe+3,U0*.121,0,5,1.65)}else{const Ee=tt<.44?1:-1;for(let yo=0;yo<6;yo++){const oa=(yo+.7)*Y0/6;Qo(.151*Ee,.475,E0*.672,1.56,U0*.162,oa,9,1.64),Qo(-.151*Ee,-.475,E0*.67,1.56,U0*.16,oa,9,1.45)}}}else if(I(j0-E0*.135,oe+U0*.187,E0*.4,e(1.1,4.1),U0*.37,f0+Y0,5,e(.91,1.64),1),I(j0+E0*.29,oe,E0*.17,1.9,U0*.52,f0+Y0,5,.9,2),tt<.32&&!t0){const Pe=Y0*(.76+tt*2.57);Qo(.29,-.256,E0*.507,Pe,U0*.61,0,tt<.13?2:0,1.12,0,!0)}}}for(const L of[-1,1]){for(let E=2;E<U-2;E++)D[E+(L<0?0:j-1)*U]&&I(-m/2+(E+.5)*V,L*(g/2-2.6),V,27,6,f0-26,9,.84);for(let E=2;E<j-2;E++)D[(L<0?0:U-1)+E*U]&&I(L*(m/2-2.7),-g/2+(E+.5)*N,6,28,N,f0-27,9,.84)}}for(let S=0;S<10;S++){const y=-3030+68*S,m=2055+32*Math.cos(S);n(y,m,64,28,466,-20,0,9,.86);for(let g=0;g<26;g++)n(y+e(-23,23),m+e(-170,98),5,e(4,13),17,9,0,g%2?8:2,e(.51,1.21),1);for(const g of[-1,1])n(y+13*g,m+152,5,71,8,7,0,8,.85,0,!0);n(y,m+211,11,8,175,66,0,8,1,0,!0),n(y,m+151,39,12,38,48,0,5,1.3,1)}const[v,z,k,M]=vl,A=i0(1478);for(let S=0;S<32;S++){const y=z+M*((S+.5)/32-.5);for(let m=0;m<4;m++)n(v+k*((m+.5)/4-.5),y,k/4+.19,30,M/32+.16,f0-30,0,10,.81);for(const m of[-1,1]){n(v+m*272,y,59,.17,M/32,f0,0,4,.71),S%4===0&&n(v+m*160,y,264,.23,37,f0,0,4,.72),n(v+m*48,y,2,.27,M/32,f0,0,4,.75,1),n(v+m*272,y,.4,.04,M/32,f0+.235,0,8,1.35,1),S%4===0&&n(v+m*162,y,220,.04,.55,f0+.241,0,8,1.31,1);for(let g=0;g<6;g++)n(v+m*52,y+g*20-51,.52,.55,.53,f0+.22,0,6,S===30?4:1.8,1);if(S>1&&S%2===0&&S<29){const g=m<0||S>=24,w=g&&(S===8||S===18||S===26),T=w?86:g?A(136,241):A(194,275),C=w?62:g?A(126,182):A(58,116),P=g?A(15,31):A(19,24),q=v+(670-.5*T)*m,I=v+(670-T)*m;n(q,y,T,P,C,f0,0,g?0:1,A(.64,1.07),0,!0),i++,g||n(I,y,C*.94,P+2,C+9,f0,0,3,1.06,4,!0);const U=g?10:4;for(let j=0;j<6;j++){const V=j/6-.5,N=U*(1-4*V*V),D=U*(1-4*(V+1/6)**2);n(q,y+(V+1/12)*C,T+4,2.4,C/6+.32,f0+P-1+(N+D)*.5,0,5,j===2&&!g?.41:1.41,0,!0,(D-N)*6/C),g&&n(I,y+(V+1/12)*C,3,P*.83,C/6-.94,f0,0,5,.22,1)}for(const j of[-1,1])if(n(q,y+j*C*.473,T+6,3.2,4.6,f0+P,0,9,1.21,1),!g)for(let V=0;V<3;V++){const N=q+(V-1)*T*.26;n(N,y+j*(C*.5+14),7,6,36,f0+5,0,5,1.56),n(N,y+j*(C*.5+31),8,12,8,f0,0,3,.89,1)}}}n(v,y,94,.31,M/32+.11,f0,0,11,1)}n(v+380,502,28,94,25,f0,0,5,1.06,0,!0),n(v+380,502,43,16,39,102,0,1,.92,0,!0);for(const S of[-1,1]){const y=v+S*670;for(let m=0;m<13;m++){const g=z+(m-6)*242;n(y,g,68,18,242.2,f0,0,1,.79,0,!0),n(y,g,75,2.56,240,26,0,5,1.46),n(y,g,24,4.8,188,28.6,0,1,.835,1),n(y+73*S,g,48,.59,242.4,8,0,4,1.05);for(let T=0;T<9;T++){const C=g+(T-4)*23;n(y+S*s(66,86),C,3,2.8,s(8,14),8.63,0,5,s(.5,1.8),2),n(y+46*S,C,13,13,13,8,0,7,s(.6,1.16))}const w=s(10,25);n(y+128*S,g,49,w,s(94,176),f0,0,m%3?0:2,.77,0,!0),n(y+128*S,g,45,1.4,91,f0+w,0,5,1.19,1),i++}}for(const[S,y,m,g]of h){const w=Math.hypot(m-S,g-y),T=Math.atan2(m-S,g-y),C=Math.ceil(w/94),P=S===-1230,q=U=>10.5+Math.sin(U*Pn)**2*Math.min(P?58:45,w*.055),I=(U,j)=>[S+ue(T)*U+se(T)*j,y-se(T)*U+ue(T)*j];if(P)for(const U of[.317,.683])for(const j of[-1,1]){const V=j*18.8,[N,D]=I(V,U*w),L=q(U)+143;if(n(N,D,10.8,L+12,17,-12,T,9,1.58,0,!0),n(N,D,16,32,25,0,T,5,.88),n(N,D,12,4,19,L-12,T,6,1.35),j===1){const[E,_]=I(0,U*w);n(E,_,37.8,8,14,L-35,T,9,1.25,0,!0)}for(const E of[-1,1])for(let _=1;_<=11;_++){const O=E*(46+27*_),[$,K]=I(V,U*w+O*.5),G=L-97+_*7.6,W=q(U+O/w)+3,B=(W-G)/O;n($,K,1.43,1.85,Math.abs(O),(G+W)/2-.92,T,9,1.52,0,!1,B)}}for(let U=0;U<C;U++){const j=(U+.5)/C,V=S+(m-S)*j,N=y+(g-y)*j,D=q(U/C),L=q((U+1)/C),E=.5*(D+L),_=(L-D)*C/w;n(V,N,37,8,w/C+.14,E-6,T,4,.89,0,!0,_),(!P||j<.22||j>.78)&&n(V,N,9,E+15,13,-18,T,9,.85,0,!0),n(V,N,1.11,.8,w/C+.1,E+2,T,9,.87,1,!1,_);for(const O of[-1,1]){const $=V+O*18*Math.cos(T),K=N-O*18*Math.sin(T);n($,K,1.4,3,w/C+.12,E+1,T,9,1.2,1,!1,_),n($,K,1.1,6,1.1,E+1,T,5,1,1),n($,K,1.8,1.4,3,E+7,T,6,.63,1)}}}for(const[S,y,m]of u){n(S,y,2*m,34,2*m,-24,0,9,.81),n(S,y,1.81*m,1.2,1.81*m,10,0,4,.9);for(const g of[-1,1])n(S+m*g*.89,y,2,1.7,1.4*m,10,0,6,.68,1),n(S,y+m*g*.89,1.4*m,1.7,2,10,0,6,.68,1)}for(let S=0;S<64;S++)for(let y=0;y<76;y++){const m=(y-47)*191+46*se(S*.5),g=(S-45)*184+53*ue(y*.61);if(m<2880&&m>-6400&&g>-4750&&g<3e3)continue;const w=Ge(m,g),T=Math.hypot(Ge(m+96,g)-w,Ge(m,g+96)-w),C=.55+.19*se(m*.004+g*.0014)+.21*ue(.0026*g-8e-4*m);if(w<4.6||w>315||T>36||e()>C)continue;const P=.44*se(g*.00132)+.52*ue(m*.00171),q=2+Math.floor(e(0,4));for(let I=0;I<q;I++){const U=m+e(-64,64),j=g+e(-66,66),V=Ge(U,j);if(V<4)continue;const N=e(17,36),D=e(19,46),L=e(12,38)+C**3*67;n(U,j,N,L+13,D,V-12,P,I%4,e(.68,1.31),0,!0),n(U,j,N*.38,3,D*.51,V+L+1,P,5,1.1,1),i++}}for(const[S,[y,m,g,w]]of f.entries()){let P=function(q,I,U,j,V,N,D=1,L=0,E=!1){n(y+q*g*ue(T),m-q*g*se(T),g*I,V,g*U,j,T,N,D,L,E)};const T=e(-.5,.5),C=w/10;if(n(y,m,g*1.84,32,g*2,10,T,3,1,0,!0),i++,S%3===0){for(const q of[-1,1]){const I=w*(q>0?.87:1);P(.53*q,.62,1.03,30,I,3,.94,0,!0),P(.83*q,.084,1.08,30,I+11,9,1.25);for(let U=1;U<=7;U++)P(.53*q,.661,1.05,27+I*U/7,3.8,5,1.52);P(.53*q,.41,.64,30+I,12,5),P(.83*q,.046,.09,41+I,2,6,2)}for(const q of[.29,.76])P(0,.5,.7,30+w*q,19,1,1.29,0,!0),P(0,.54,.74,47+w*q,4.2,9,1.3);continue}if(S%3===2){for(let q=0;q<4;q++){const I=w*(1-q*.135),U=(q-1.5)*.417;P(U,.425,1.36-q*.081,30,I,1,.77+q*.07,0,!0),P(U,.47,1.41-q*.081,30+I,3.5,9,1.1),P(U-.19,.046,1.39-q*.081,29,I+13,5,1.54),P(U,.28,.68,33+I,6,5)}continue}for(let q=0;q<10;q++){const I=q/10,U=1.49-.41*I-.51*I*I,j=30+C*q,V=T+I*(w>500?.53:.19);n(y,m,g*U,C+2,g*U*.94,j,V,1,.78,0,!0),n(y,m,g*(U+.03),2.5,g*(U+.03)*.94,j+C-3,V,5,1.3,0);for(const N of[-1,1]){const D=y+N*.454*g*U*ue(V),L=m-N*.454*g*U*se(V);n(D,L,7,C+3,g*U*.98,j,V,9,1.54,0),n(D,L,9,1.8,g*U,j+C-1,V,6,.38,1)}}n(y,m,g*.46,44,g*.51,29+w,T,5,.81,0,!0),n(y,m,4,w*.12,4,65+w,T,9,.94,0,!0),n(y,m,5.1,5.2,5.1,65+w*1.12,T,6,3.2,0)}for(let S=0;S<32;S++){const y=-3850+S*189;if(S%8<3)continue;const m=y<-2350?1930:y<-860?2350:y<500?550:2110;if(Ge(y,m+95)>-1||Math.abs(y)<700)continue;const g=e(108,302);n(y,m,31,29,g,-22,.02,9,.97),n(y,m+g*.31,18,9,g*.21,7,.02,2,1.14,1)}for(let S=0;S<142;S++){const y=e(-7660,6810),m=e(500,6200);if(Ge(y,m)>-4||m<2500&&y<2370)continue;const g=e(24,99),w=e(-2.6,1.8);n(y,m,g*.24,6,g,-2,w,5,.52),n(y,m,g*.21,1.47,g*.92,3.8,w,9,1.4),n(y+g*.23*se(w),m+g*.23*ue(w),g*.189,8,g*.34,5,w,3,1.36),n(y+g*.23*se(w),m+g*.23*ue(w),1.2,11,1.2,12,w,5,1,1)}for(const[S,y,m,g]of[[587,1251,26,-.16],[-902,1460,33,-.139],[1235,1955,31,1.41],[-1734,2245,39,1.43]])for(let w=-m;w<=m;w++){const T=a(8,17),C=w*17,P=a(-29,28),q=S+C*se(g)+P*ue(g),I=y+C*ue(g)-P*se(g);q<0&&I<1150||q>0&&I<1180||n(q,I,T,a(9,23),T*.94,9,g,7,a(.67,1.21))}function R(S,y,m,g,w){const T=m*a(.24,.34),C=m*.116;n(S,y,T,C+.36,m,-.36,g,12,a(.77,1.57),m<14?1:0),n(S-m*.112*se(g),y-m*.112*ue(g),T*.71,C*.77,m*.43,C-.06,g,5,1.86,1),n(S-m*.081*se(g),y-m*.081*ue(g),T*.76,.32,m*.38,C*1.71,g,9,1.95,1),w&&n(S,y,.23,m*.99,.23,C,g,9,1.86,1)}for(const[S,y,m,g]of[[520,1350,-1,-.16],[-926,1580,1,-.139],[-964,1960,1,-.139],[1130,2017,1,-1.73]]){let w=function(I,U){return[S+ue(g)*I+se(g)*U,y+ue(g)*U-se(g)*I]};const[T,C]=w(m*60,0);n(T,C,6,2.7,328,-1.32,g,9,1.3);const[P,q]=w(-m*67,0);n(P,q,256,3.3,9,2.4,g,9,1.43);for(let I=-2;I<6;I++){const[U,j]=w(-m*I*24,0);n(U,j,3,20,4,-16,g,5,.76)}for(let I=-3;I<=3;I++){const[U,j]=w(m*146,I*46);if(!(Ge(U,j)>-2)){n(U,j,182,2.3,4,-1.15,g,5,1.8);for(let V=0;V<14;V++)for(const N of[-1,1]){if(a()<.31)continue;const D=a(9,19),[L,E]=w(m*(71+12*V),I*46+N*(3+D*.5));R(L,E,D,g+a(-.13,.13)+(N<0?Pn:0),a()<.56)}}}}for(let S=0;S<95;S++){const y=a(-2120,2400),m=a(2290,4310);Ge(y,m)<-4&&!(y<-775&&m<2490)&&R(y,m,a(10,33),a(-2.82,.4),S%4===1)}for(const S of[-1,1]){const y=S*.012;for(let g=0;g<24;g++){const w=-1220+g*75,T=31+.012*(w+1150),C=-348+S*(T+10);n(C,w,20,22,75.2,-14,y,9,.92,0,!0),n(C,w,15,.46,75.1,8,y,4,1.77,1),n(C-S*9,w,.83,1.18,75.09,8,y,9,1.39,1);for(let P=0;P<5;P++){const q=w+P*15-30;if(Math.abs(q+480)<25||Math.abs(q-184)<11||Math.abs(q+977)<11)continue;const I=a(7,13);n(C+S*6,q,I,a(11,21),I,8,y,7,a(.86,1.51)),g>10&&n(C+S*16,q,7,a(7,13),8,6,y,7,a(.68,1.09))}if((g+S)%3===1&&g!==10){n(C-S*12,w,5,1.5,61,-.5,y,5,1.66);for(let P=-1;P<=1;P++)R(C-S*19,w+P*19,a(10,16),y,a()>.5)}}const m=-348+S*170;n(m,489,206,25,105,-17,0,9,1.32,0,!0),n(m,486,192,1.29,73,8,0,4,.863),n(m+S*27,480,93,13,49,8,0,3,.846,0,!0),n(m+S*27,479,108,2.48,56,21,0,9,1.62);for(let g=0;g<5;g++){const w=m+S*(g*36-77);n(w,572,6,14,92,-10,0,9,.86),g%2&&R(w+10,583,41,.01,!1),n(w,524,2.1,12,2.1,8,0,5,.81),n(w,524,2.4,1.61,2.4,20,0,6,1.1)}}for(const S of[184,-977]){const y=2*(55+.012*(S+1150));n(-348,S,y,4,12,6,0,9,1.16,0,!0);for(const m of[-1,1])n(-348,S+m*5.68,y,1.37,.63,10,0,5,.98)}return t.plot(At.x,At.z,2.36*At.a,2.36*At.b,0,11),t.plot(At.x,At.z,1.73*At.a,1.73*At.b,0,69),i+=ml(t,n,(S,y,m,g)=>x(S,y,m,g)||!b.vacant(S,y,m,g)),{zones:l,buildings:i,obstructed:r,levels:t.levels}}function wl(){const t=[],e=[],a=[];for(let s=0;s<3;s++){const l=s*2.094,d=t.length/3,p=Math.sin(l),c=Math.cos(l);for(const[r,i]of[[0,0],[1,0],[0,1],[1,1]]){const n=(r-.5)*1.32,f=s===2?(i-.57)*1.08:0;t.push(p*n+c*f,s===2?.11+(i-.5)*.39:i-.5,c*n-p*f),a.push(r,i)}e.push(d,d+1,d+2,d+2,d+1,d+3)}const o=new De;return o.setIndex(e),o.setAttribute("position",new R0(t,3)),o.setAttribute("uv",new R0(a,2)),o}function Ml(t){return new w0({side:It,uniforms:t,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    uniform mat4 cityProjection;
    attribute vec4 parcel;
    varying vec2 card;
    varying vec3 wp,shade,tint;
    varying float growth;
    void main(){
      float k=step(.49,parcel.z);
      float a=parcel.z*17.36;
      vec3 p=position;
      p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
      vec4 local=instanceMatrix*vec4(p,1.);
      wp=(modelMatrix*local).xyz;
      growth=uv.y;
      card=vec2(.25*(k+uv.x),.5*(1.+uv.y));
      tint=mix(vec3(.025,.061,.014),vec3(.103,.157,.037),parcel.z)*parcel.y;
      shade=(cityProjection*local).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <common>
    #include <logdepthbuf_pars_fragment>
    ${Qs}
    uniform highp sampler2DShadow cityDepth;
    uniform sampler2D streetAtlas;
    uniform vec3 sun;
    varying vec2 card;
    varying vec3 wp,shade,tint;
    varying float growth;
    void main(){
      vec4 leaf=texture2D(streetAtlas,card);
      if(leaf.a<.31)discard;
      #include <logdepthbuf_fragment>
      vec3 eye=cameraPosition-wp;
      vec3 s=shade*.5+.5;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        s.z=shade.z+.00021;
      #else
        s.z-=.00021;
      #endif
      float visibility=texture(cityDepth,s);
      float light=clamp(leaf.r*1.61+(leaf.g-.5)*(mat3(viewMatrix)*sun).x-.24,0.,1.25);
      vec3 c=tint*(.27+leaf.r*1.63)*(.23+.8*growth)*
        (vec3(.164,.217,.292)+vec3(2.99,2.49,1.53)*visibility*light);
      gl_FragColor=vec4(acrossBay(c,wp,normalize(eye),length(eye),sun),1.);
    }`})}const da=`
#include <common>
#include <logdepthbuf_pars_vertex>
#ifdef CIVIC
attribute vec3 color;
varying vec3 pigment;
#else
attribute vec4 parcel;
#endif
uniform mat4 cityProjection;
uniform float pitch;
varying vec4 clip;
varying vec3 wp,N,building,lot,extent;
varying vec2 tex;
varying vec3 address;
void main(){
 #ifdef CIVIC
 vec3 n=normal,local=position;
 building=vec3(13.,1.,.39);
 extent=vec3(1.);
 lot=position; tex=uv; pigment=color;
 #else
 vec3 scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec3 local=(instanceMatrix*vec4(position,1.)).xyz;
 vec3 n=normalize(mat3(instanceMatrix)*(normal/(scale*scale)));
 // Bridge grades and curved shed roofs shear the slab vertically.
 // Its normal must follow the tangents of the inclined deck.
 if(abs(normal.y)>.99)n=normal.y*normalize(cross(instanceMatrix[2].xyz,instanceMatrix[0].xyz));
 if(parcel.x>11.5){
   float bow=1.-.8*step(.2,position.z);
   local-=instanceMatrix[0].xyz*position.x*(1.-bow);
 }

 building=parcel.xyz;
 lot=(position+.5)*scale;
 extent=scale;
 tex=abs(normal.y)>.5?lot.xz:vec2(abs(normal.x)>.5?lot.z:lot.x,lot.y);
 if(parcel.w>.5 && abs(normal.y)<.5) {
    tex.x=uv.x*1.5707963*(scale.x+scale.z);
    lot.x=scale.x*.5;
 }
 if(building.x>9.5)tex=local.xz;
 #endif
 address=local;
 N=mat3(modelMatrix)*n;
 wp=(modelMatrix*vec4(local,1.)).xyz;
 // A shallow sun projects the PCF footprint over several metres of
 // pavement. Offset by that footprint in world units on horizontal faces.
 float lift=(n.y>.7?1.54:.64)*14620.*pitch;
 clip=cityProjection*vec4(local+n*lift,1.);
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 #include <logdepthbuf_vertex>
}`,En=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler2DShadow cityDepth;
#ifdef CIVIC
varying vec3 pigment;
#endif
uniform float pitch;
uniform vec4 departing[3];
uniform float runway;
uniform mat3 toCity;
uniform sampler2D noise;
uniform vec3 sun;
varying vec4 clip;
varying vec3 wp,N,building,lot,extent;
varying vec2 tex;
varying vec3 address;
`+Qs+qr+wi+`
float districtHash(vec2 a){
 vec3 x=fract(vec3(a.xyx)*vec3(.213,.377,.475));
 x+=dot(x,x.zxy+29.6);
 return fract((x.x+x.z)*x.y);
}
void main(){
 #include <logdepthbuf_fragment>
 vec3 n=normalize(N),eye=cameraPosition-wp;
 #ifdef CIVIC
 if(!gl_FrontFacing)n=-n;
 #endif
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
 float glazingLight=1.;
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
    if(office)albedo=mix(vec3(.059,.087,.103),vec3(.225,.268,.299),strata*.25);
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
      float floorEdge=smoothstep(.334,.469,b.y)*storeys;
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
         vec3 facing=mix(vec3(.33,.248,.179),vec3(.693,.684,.641),smoothstep(.093,.592,u));
         albedo=mix(albedo,facing,.21+.74*concrete);
         sunVis*=.27+.73*smoothstep(.0,.45,1.-fract(cell.y));
         sunVis=mix(1.,sunVis,storeys);
      }else{
         panes*=1.-.72*spine;
         albedo=mix(albedo,vec3(.414,.408,.382),spine*.6);
      }
      sunlit*=sunVis;
      float random=districtHash(floor(cell)+19.*u);
      float suite=districtHash(floor(cell*vec2(.19,1.))+u);
      // Large apartment stacks and continuous service cores remain
      // legible well after individual window frames merge on screen.
      float bay=floor(cell.x*.199+u);
      float shaftID=districtHash(vec2(bay,u));
      float liftwell=step(.83,shaftID)*bays;
      float blinds=smoothstep(.34,.79,suite)*grid;
      float band=mod(floor(cell.y),12.);
      float vent=step(10.99,band)*storeys*step(47.,extent.y);
      float ribShadow=1.-.54*step(.335,b.x)*step(.42,shaftID)*grid;
      sunlit*=ribShadow*(1.-.52*vent);
      panes*=1.-.87*liftwell;
      // Shadowed glazing stays darker than concrete, even when the
      // individual glass strips are smaller than a pixel.
      float glazed=office?.78:.455;
      panes=mix(glazed,panes,max(storeys,grid));
      vec3 coreTone=mix(vec3(.077,.093,.09),vec3(.557,.428,.295),u);
      albedo=mix(albedo,coreTone,liftwell*.86);
      albedo*=mix(1.,.56+.72*shaftID,bays*.76);
      albedo*=1.-.63*vent;
      float floorLight=smoothstep(.68,.84,suite+.14*random)*smoothstep(.49,.81,u+random*.5);
      float lobby=1.-smoothstep(3.,8.,lot.y);
      float rib=mix(.71,1.,smoothstep(.012,.038,abs(fract(cell.x*.17)-.5)));
      float footer=max(1.-smoothstep(.24,.33,b.y),office?.3:.05);
      albedo*=mix(1.,rib*(1.-.28*ledge),grid);
      vec3 glass=mix(vec3(.004,.013,.019),vec3(.019,.069,.084),u);
      glass=mix(glass,vec3(.073,.052,.032),.55*step(3.8,strata));
      glass+=blinds*vec3(.04,.036,.031);
      float returnBand=.843+.29*sin(1.63*floor(cell.y)+u*42.)*storeys;
      float depth=mix(.75,1.08,districtHash(floor(cell*vec2(.188,.17))+u));
      float mullion=.77*floorEdge+.48*trim;
      albedo*=depth;
      albedo+=vec3(.316,.27,.218)*mullion;
      float recess=smoothstep(.0,.43,fract(cell.y));
      sunlit*=mix(1.,.29+.71*recess,storeys*(1.-floorEdge));
      sunlit*=mix(.732,.85,storeys)*(1.-panes*.35);
      float ribLight=.068*smoothstep(.35,.46,b.x)*grid;
      albedo=mix(albedo,glass*(.63+stain.r*.92),panes)*returnBand+ribLight;
      gloss=.025+.49*panes;
      reflectivity=panes*(office?.87:.362);
      glazingLight=mix(.47,1.37,random)*grid+1.-grid;
      vec3 interior=mix(vec3(.64,.78,.95),vec3(1.,.68,.34),smoothstep(.14,.47,suite));
      emission=interior*panes*mix(.006,(.008+.126*random)*floorLight*footer,grid)*(.5+.91*lobby);
      bodyShade=.43+.57*smoothstep(0.,95.,lot.y);
      float edge=1.-smoothstep(.6,2.,extent.y-lot.y);
      emission+=vec3(.285,.172,.061)*step(.959,random)*grid*panes;
      emission+=edge*step(.89,u)*vec3(.64,.341,.076);
      ao=.38+.57*smoothstep(.0,1.,lot.y/extent.y);
      ao*=.74+.26*smoothstep(0.,18.,lot.y);
    }else{
      albedo=mix(vec3(.048,.054,.06),vec3(.45,.451,.432),u*u);
      if(strata<1. && extent.y<56.)albedo*=vec3(1.41,.8,.58);
      if(strata>3.6)albedo*=vec3(.49,.72,.86);
      vec2 edge=min(lot.xz,extent.xz-lot.xz);
      float low=min(edge.x,edge.y);
      albedo*=.52+.48*smoothstep(.5,2.5,low);
      albedo+=.32*(1.-smoothstep(.54,1.39,low));
      vec2 lines=abs(fract(tex/vec2(6.,10.))-.5);
      albedo*=1.-.27*grid*smoothstep(.46,.49,max(lines.x,lines.y));
      // Coherent roof plant and solar arrays. The edge flashing needs
      // to survive several metres per pixel without flickering.
      vec2 f=lot.xz/extent.xz;
      float rack=step(.25,u)*smoothstep(.6,1.8,low)*step(.51,f.y)*step(f.x,.31+.27*u);
      float slat=smoothstep(.32,.49,abs(fract(tex.y*.62)-.5))*storeys;
      albedo=mix(albedo,vec3(.021,.044,.061)+.12*slat,rack*.88);
      gloss+=.39*rack;
      albedo*=.71+.29*smoothstep(1.,4.,low);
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
    albedo=mix(vec3(.038,.088,.021),vec3(.137,.227,.058),grain.b);
    ao=.61;
    albedo*=.76+.39*stain.g;
    float walk=1.-smoothstep(.7,1.87,abs(lot.x-.53*extent.x+sin(lot.z*.058)*12.));
    albedo=mix(albedo,vec3(.301,.22,.14),walk);
 }else if(k<8.5){
    albedo=vec3(.59,.136,.033);
 }else if(k<9.5){
    albedo=vec3(.299,.291,.279);
    ao=extent.y<2.?.52:.81;
 #ifdef CIVIC
 }else if(k>12.5){
    float glazing=step(.036,pigment.b-pigment.r);
    albedo=pigment*(.82+.12*grain.r);
    reflectivity=.04+.51*glazing;
    gloss=.056+.46*glazing;
    float ribbon=smoothstep(.42,.489,abs(fract(tex.y*.32)-.5))*storeys;
    albedo*=1.-glazing*.48*ribbon;
    ao=.28+.55*smoothstep(7.,70.,lot.y);
    albedo+=vec3(.053,.042,.036)*smoothstep(.63,.91,pigment.r)*(1.-sunlit);
 #endif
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
     float apron=abs(tex.y+170.);
     float exit=abs(mod(apron+242.,484.)-242.);
     float shoulder=max(64.-lane,lane-232.);
     // Rounded grass islands between the runway and parallel taxiway.
     // Follow the fillets around each corner with worn edge markings.
     float curve=length(max(vec2(shoulder+44.,66.-exit),0.))-44.;
     float verge=(1.-smoothstep(-1.,.7,curve))*(1.-smoothstep(1670.,1770.,apron));
     float mown=sin((lane+tex.y*.09)*.43);
     vec3 turf=mix(vec3(.062,.133,.047),vec3(.184,.227,.077),stain.r)*(.96+.064*mown);
     float service=abs(mod(apron+121.,242.)-121.);
     float concrete=smoothstep(305.,366.,lane);
     albedo=mix(vec3(.132,.127,.112),vec3(.291,.278,.257),concrete)*(.77+.29*tile-.33*seam);
     float shoulderLine=abs(curve-5.);
     float safety=1.-smoothstep(.31,.79+foot,shoulderLine);
     float pad=1.-smoothstep(.19,.37+foot,min(abs(lane-734.),abs(service-101.)));
     albedo=mix(albedo,turf,verge);
     albedo=mix(albedo,vec3(.633,.417,.111),max(pad*concrete,safety*step(lane,266.))*.69);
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
 if(k<3.5 && abs(roof)<.5 && dist<2800.){
   // Trace the reflected cone through the district height field. The
   // silhouette moves with the observer, while the roofs stay fixed.
   vec3 ray=toCity*r;
   vec3 start=address+toCity*n*6.;
   float block=0., ambient=0.;
   float h=start.y+dot(start.xz,start.xz)*.000000999;
   for(int i=0;i<5;i++){
     float s=17.*exp2(1.126*float(i));
     float width=1.8+.067*s;
     float crest=textureLod(cityRoof,cityUV(start.xz+ray.xz*s),max(0.,float(i)*.73-.5)).r*765.;
     float gap=crest-h;
     block=max(block,smoothstep(-width,width,gap-s*ray.y));
     ambient=max(ambient,smoothstep(0.,1.,gap/s));
   }
   float proximity=1.-smoothstep(1410.,2800.,dist);
   sky=mix(sky,vec3(.049,.063,.069)+vec3(.05,.032,.017)*sunlit,block*proximity);
   sky*=glazingLight*(1.-.39*ambient*proximity);
   ao*=1.-.41*ambient*proximity;
 }
 vec3 bounce=vec3(.223,.299,.371)*(.81+.19*roof);
 vec3 directLight=vec3(6.91,5.48,3.97)*sunlit;
 vec3 light=albedo*weathered*building.y*(ao*bounce+directLight)+emission;
 light+=sky*reflectivity*ao*(.28+.98*facing*facing);
 light+=vec3(3.6,2.66,1.64)*direct*glint*gloss;
 gl_FragColor=vec4(acrossBay(light*bodyShade,wp,V,dist,sun),1.);
}`,qn=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler2DShadow cityDepth;
uniform vec3 sun;
varying vec4 clip;
varying vec3 wp,N,building;
`+Qs+`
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
}`;function kl(){const t=new yr(.612,0),e=t.attributes.position,a=new Map,o=[],s=[],l=F();for(let c=0;c<e.count;c++){l.fromBufferAttribute(e,c);const r=l.toArray().join(",");a.has(r)||(a.set(r,a.size),o.push(l.x,l.y,l.z)),s.push(a.get(r))}t.dispose();const d=new De,p=new R0(o,3);return d.setIndex(s),d.setAttribute("position",p),d.setAttribute("normal",p),d}function zl(t,e,a,o,s,l,d){const p=new m1(e.levels,$t,$t,Q1);p.generateMipmaps=!0,p.minFilter=X1,p.magFilter=Y1,p.needsUpdate=!0,d.cityRoof.value=p;const c=Math.min(o.shadowSize,3072),r=As(c,7310,28400,s),i=Array.from({length:3},()=>new Wo(0,0,1,0)),n=new w0({vertexShader:da,fragmentShader:En,uniforms:{...d,cityDepth:{value:r.map},cityProjection:{value:r.matrix},pitch:{value:1/c},sun:d.solar,toCity:{value:new br().setFromMatrix4(new q0().makeRotationFromQuaternion(t.quaternion)).transpose()},runway:{value:nn},departing:{value:i}}}),f=new w0({vertexShader:da,fragmentShader:qn,uniforms:n.uniforms}),u=new T0,h=new T0,b=[],x=new gr(1,1,1),v=new $i(.5,.5,1,16),z=kl(),k=new q0,M=F(),A=new M0,R=F(0,1,0),S=F();for(const T of e.zones.values())for(let C=0;C<T.length;C++){const P=T[C],q=O=>Math.max(O[4]+Math.min(30,O[1]*.32),Math.min(O[3],O[5])*.23),I=C===0||C===4,j=I?q:([,,,O,$,K])=>Math.max(Math.min(O,$),Math.min($,K),Math.min(O,K));if((I||C===1)&&P.sort((O,$)=>j($)-j(O)),!P.length)continue;const V=new De,N=C===3?z:C===4?v:x;N.index&&V.setIndex(N.index);for(const O of["position","normal"])V.setAttribute(O,N.attributes[O]);N.attributes.uv&&V.setAttribute("uv",N.attributes.uv);const D=new f1(new Float32Array(P.length*4),4);V.setAttribute("parcel",D);const L=new d1(V,n,P.length);let E=0;for(const[O,$,K,G,W,B,Z,t0,s0,p0,H]of P){if(k.compose(M.set(O,$,K),A.setFromAxisAngle(R,Z),S.set(G,W,B)),t0>=9||t0===4||W<2&&t0>=6){const X=k.elements;X[1]-=(O*X[0]+K*X[2])/Je,X[9]-=(O*X[8]+K*X[10])/Je}H&&(k.elements[9]+=H*B),L.setMatrixAt(E,k),D.setXYZW(E++,t0,s0,p0,+(C===4))}L.computeBoundingBox(),C===3&&L.boundingBox.expandByScalar(20),L.boundingSphere=L.boundingBox.getBoundingSphere(new Ba),L.castShadow=I||C===3,L.renderOrder=16+C,u.add(L);const _={mesh:L,lod:C,heights:I||C===1?Float32Array.from(P,j):null};if(b.push(_),I){const O=new d1(V,f,0);O.instanceMatrix=L.instanceMatrix,O.count=L.count,O.boundingSphere=L.boundingSphere,h.add(O),_.proxy=O}}const y=ul(u,new w0({vertexShader:da,fragmentShader:En,uniforms:n.uniforms,defines:{CIVIC:1},side:It})),m=new B0(y.geometry,new w0({vertexShader:da,fragmentShader:qn,uniforms:n.uniforms,defines:{CIVIC:1}}));h.add(m),r.draw(a,u,F(-1500,0,-900),l);const g=Ml(n.uniforms),w=wl();for(const{mesh:T,lod:C}of b)if(C===3){T.material=g;const P=T.geometry;P.deleteAttribute("normal"),P.setAttribute("position",w.attributes.position),P.setAttribute("uv",w.attributes.uv),P.setIndex(w.index)}return t.add(u),h.matrixAutoUpdate=!1,{mirror:h,update(T,C){if(u.visible=T.lengthSq()<38e3**2,h.visible=u.visible&&T.y<2600,!u.visible)return;m.visible=y.geometry.boundingSphere.distanceToPoint(T)<2400;let P=0;if(T.y<4800)for(const q of C.craft){if(q.death||q.waiting||q.takeoff==null||P>=i.length)continue;const{x:I,y:U,z:j}=q.p,V=U-qo(I,j)-8.31,N=V/Math.max(.09,l.y);i[P++].set(I-l.x*N,j-l.z*N,.33+.052*V,1-n0.smoothstep(V,14,118))}for(;P<i.length;)i[P++].w=0;h.matrix.copy(t.matrixWorld),h.matrixWorldNeedsUpdate=!0;for(const{mesh:q,lod:I,proxy:U,heights:j}of b){const V=I===2?825:I===1?2370:I===3?2490:38e3,N=q.boundingBox.distanceToPoint(T);q.visible=N<V;const D=I===1?q:U;if(!D||!q.visible||U&&!h.visible)continue;const L=Math.max(0,(N-240)*(U?.015:.004));let E=0,_=j.length;for(;E<_;){const O=E+_>>>1;j[O]<L?_=O:E=O+1}D.visible=E>0,D.count=E}}}}function we(t,e,a,o,s,l,d=[0,0,0],p=!0){const c=l/(e?1.5:1.9),r=e?15934498:12854326,i=16774879;t.at(a,o,s,d,()=>{const n=(h,b,x)=>F(l*(h-.5),x*l*48e-5,c*(b-.5)),f=(h,b,x,v,z,k)=>t.face([n(h,b,k),n(h,v,k),n(x,v,k),n(x,b,k)],z);function u(h,b,x,v=0){const z=(k,M)=>n(h+Math.sin(k)*M*c/l,b-Math.cos(k)*M,3);for(let k=0;k<5;k++){const M=k*Y/5+v;t.face([z(M,x),z(M-.2*Math.PI,.382*x),n(h,b,3),z(M+.2*Math.PI,.382*x)],e?16768834:i)}}if(f(0,0,1,1,r,0),e){u(1/6,.25,.15);for(const[h,b]of[[10,2],[12,4],[12,7],[10,9]])u(h/30,b/20,.05,Math.atan2(5-h,b-5))}else{for(let h=1;h<13;h+=2)f(0,h/13,1,(h+1)/13,i,1);f(0,0,.4,7/13,1124440,2);for(let h=0;h<9;h++)for(let b=0;b<6-h%2;b++){const x=(b+.5+.5*(h%2))*.4/6,v=(h+1)*.054;p?u(x,v,.026):f(x-.01,v-.017,x+.01,v+.017,i,3)}}})}const X0=4278614,N0=12501182,Da=15001051,dt=1448225,Ye=15113017,ut=11297572,Sl=9974044,jr=new Me(3.2,3.14,2.71),l1=new Me(9,.29,.084),ht=[-1,1],jn=(t,e,a)=>F(t*Math.cos(e),t*Math.sin(e),a);function Xe(t,e,a,o,s,l){const d=Math.min(.38,o*.26);t.barrel(0,0,[[e-o*.5,a-1],[e-o*.5,a-d],[e-o*.5+d,a],[e+o*.5-d,a],[e+o*.5,a-d],[e+o*.5,a-1]],s,l)}function Al(t,e,a){const s=Y/16;if(t.at(53*a,0,43,[0,a*.038,a*.12],()=>{t.coat(()=>{for(let l=0;l<16;l++){const d=l*s;for(const p of ht){const c=(i,n)=>jn(i,d+n*s,p*(.33+n*.31)+(n===.5?-.45:0)),r=(i,n,f,u,h,b=0)=>{const x=[c(i,f),c(n,f),c(n,u),c(i,u)];for(const v of x)v.z+=p*b;t.face(p===1?x:x.reverse(),h,[[0,0],[.91,0],[.91,.39],[0,.39]])};for(let i=0;i<(e?2:1);i++){const n=e?i*.5:0;r(2.6,28.6,n,n+(e?.5:1),a0(i===1?3349525:2693417,.65+.59*Math.sin(l*27)**2))}if(e)for(const i of[9,14,19,24,28.35])for(const n of[0,.5])r(i,i+.18,n,n+.5,Ye,.08)}}},y0.cells),t.coat(()=>{for(let l=0;l<16;l++){const d=s*l;t.at(0,0,0,[0,0,d],()=>{if(t.box(15.15,0,0,27,.51,1.39,Ye),e){t.box(6.2,0,0,8,1.17,1.78,Ye);for(const p of ht)t.beam([5,0,.24],[24,p*2.26,.33],.39,Ye,1.38);t.beam([28.52,0,0],jn(28.52,s,0).toArray(),.35,ut,.59)}})}t.tube(0,0,0,4.18,3.5,Ye,16),t.tube(0,0,.25,2.82,3.84,ut,16),e&&t.tube(0,0,.32,1.26,4.1,dt,16)},y0.foil)}),t.beam([a*14,0,36],[a*53,0,41.6],1.38,X0,2.12),e)for(const l of ht)t.beam([a*16,l*4,28],[a*53,0,41.6],.58,N0)}function Lr(t,e,a,o,s,l,d){const p=Math.min(4.4,2.48*a/s);for(let c=0;c<s;c++)t.at(0,0,e,[0,0,Y*c/s],()=>{const r=d?c%4?Ye:ut:c%3?9212572:13091506,i=a-p*.48;t.coat(()=>{t.barrel(i,0,[[-o*.48,p*.44],[-o*.39,p*.93],[-o*.32,p],[o*.29,p],[o*.44,p*.72],[o*.47,p*.41]],r,l?10:6,!0)},y0.foil),l&&(t.coat(()=>{for(const n of ht)t.tube(i,0,o*.21*n,p+.12,.57,X0,10);t.beam([a+2.7,-p,-o*.5],[a+2.8,p,o*.5],.44,N0,.48),t.tube(i,p+.35,0,.47,o,ut,6),c%2===0&&(t.box(a+2.1,0,o*.22,2.12,p*1.74,o*.24,X0),t.box(a+3.16,.15,o*.21,.24,p*1.25,o*.18,r))},y0.satin),c%3===0&&t.box(a+3.3,-.16,o*.23,.19,p*.72,.56,c%2?l1:jr))})}function Tl(t,e){const a=e?56:24;t.coat(()=>{t.barrel(0,0,[[-51,13],[-50.4,15],[-48.2,19.5],[-46,22],[-41,23.45],[-24,23.5],[-21,23.5],[-4,23.64],[8,23.55],[18,23.5],[20,22.7],[23,18],[24,14]],(o,s)=>o<3?11119011:o>8?8751764:s%7===0?13421252:15197919,a,!0)},y0.satin),t.coat(()=>{t.barrel(0,0,[[-55,12.6],[-54,13.6],[-49.8,13.6]],N0,a),t.tube(0,0,-53.6,12.55,2.5,dt,a),t.tube(0,0,-55.19,9.4,.79,X0,a),Xe(t,-51.9,14.61,1.71,14734486,a),Xe(t,-42,23.93,2.5,N0,a);for(const o of[-30,-19,-7,4,14,19])Xe(t,o,24.1,1.18,o===19?X0:N0,a),e&&t.tube(0,0,o-.83,23.74,.328,6645878,a);t.barrel(0,0,[[19,17],[25,16],[43,16],[48,20],[51,20],[53,17]],X0,a,!0),Xe(t,21,22.5,2.18,dt,a),Xe(t,48.17,20.78,1.6,N0,a),t.tube(0,0,54,6.2,4,N0,16),t.tube(0,0,56.11,4.71,.54,dt,16)},y0.metal);for(const o of ht)t.at(0,0,0,[0,0,o===1?0:Math.PI],()=>{if(t.coat(()=>t.box(0,23.33,-24.6,14,1.16,9.2,15197916),y0.ceramic),we(t,0,0,23.97,-24.6,11.8,[0,0,0],e),t.box(0,23.53,-13.3,13.8,1.1,4.3,1518405),e)for(let s=0;s<16;s++)t.box(s*.74-5.42,24.16,-13.4,.43,.15,s%3?1.7:.94,Da)}),Al(t,e,o);for(let o=0;o<4;o++)t.at(0,0,0,[0,0,Math.PI*.5*o+.74],()=>{t.box(0,23.61,-11.9,2.6,1.48,62.7,X0),t.coat(()=>{if(t.box(0,24.4,-10.9,2.07,.54,60.2,N0),!!e){for(const s of ht)t.tube(s*1.42,24.28,-10.98,.24,58.6,N0,6),t.beam([0,23.4,18],[s*7,17,49],.62,N0),t.beam([0,23.8,-41],[s*3,13,-52],.69,X0);for(let s=0;s<9;s++)t.box(.06,24.71,-39+s*6.64,3.68,.82,1.71,s%3?N0:X0);t.box(4.32,23.57,-24.12,5.8,2.9,11,dt);for(let s=0;s<12;s++)t.box(4.3,25.1,s*.75-28.27,5.3,.29,.26,N0)}},y0.satin),t.box(0,24.97,-36.4,1.74,.31,1.45,o%2?jr:l1)});if(Lr(t,33.9,18.75,23.25,12,e,!1),!!e)for(let o=0;o<24;o++)t.at(0,0,0,[0,0,o*Y/24],()=>{t.box(0,13.9,-54.33,1.56,1.47,2.23,o%4?N0:ut),t.box(0,19.77,49.4,1.94,2.21,3.74,X0),o%2&&t.tube(0,22.32,20.8,.4,1.43,12367277,6),o%3===0&&t.hose([[0,21,19],[1,22,24],[3,21,29],[2.28,21.62,36],[0,19,47]],.385,9608881)})}function Rl(t,e){const o=Math.PI/20,s=29.7;for(let l=0;l<20;l++){const d=.61+.37*Math.cos(l*Y*.29)**2,p=l*2*o;t.at(0,0,0,[0,0,p],()=>{t.coat(()=>{for(let c=0;c<4;c++){const r=1+c*14.12,i=Math.tan(o)*(s-.52)-.124,n=s-.13*(c%2),f=(h,b)=>F(n,h*i,r+b*6.89),u=l%5===2&&c===2?5513738:c===0&&l%4===0?3349019:1379850;t.face([f(-1,-1),f(1,-1),f(1,1),f(-1,1)],a0(u,d),[[0,0],[.196,0],[.196,.831],[0,.831]])}},y0.cells),e&&t.coat(()=>{t.box(29.6,4.624,22,.59,.29,56.13,l%4?ut:Ye);for(let c=0;c<4;c++){const r=-5.9+c*14.12;t.box(29.71,0,r,.47,9.31,.235,l%4?ut:N0);for(const i of ht)t.box(30,i*3.85,r+.58,.45,.72,.75,Ye);(l+c)%3===0&&t.box(29.79,-3.47,r+6.8,.61,1.73,.85,X0)}},y0.metal)})}}function Cl(t,e){const a=[[24,-12,-10],[40,-23,-10],[46,-29,0],[73,-38,19],[84,-41,25]];for(let o=1;o<a.length;o++){const s=a[o-1],l=a[o];if(t.coat(()=>t.beam(s,l,o<3?6.14:4.6,o===2?N0:Da,5.14,e?12:6),o===2?y0.foil:y0.ceramic),e)for(const d of ht){const p=([c,r,i])=>[c,r+d*2.34,i+1.3];t.beam(p(s),p(l),.5,o===3?X0:ut)}}for(const[o,s,l]of a.slice(1))t.coat(()=>{t.tube(o,s,l,4.06,6.5,N0,e?16:8),t.tube(o,s,l,3.37,7.2,X0,12),e&&t.tube(o,s,l,2.75,7.68,Ye,12)},y0.satin),e&&t.tube(o,s,l,1.48,8.13,Da,10);if(t.coat(()=>t.box(85,-42,26,10,6,11,Sl),y0.foil),t.box(90.2,-42,25,.79,1.5,3,l1),e){t.hose([[35,-17,-13],[40,-19,-14],[46,-25,-12],[47,-27,-5],[50,-28,1],[61,-34,10]],.49,X0),t.box(85,-42,19.49,6.78,5.6,2.2,dt);for(const o of ht)t.tube(84+o*2,-42,17.68,.93,3.56,N0,10)}}function Dl(t,e){const a=e?60:20;t.coat(()=>{t.barrel(0,0,[[-47,22],[-44,26],[-37,28.1],[-31,28.6],[-22,29.18],[-19,28.8],[-14,27.8],[-7,29.24],[-6,29.34],[50.74,29.31],[54,26.8],[55,20.2]],(o,s)=>o>=8?o===8?4269850:X0:o===7?Ye:s%8===0?12552777:s%11===2?11313533:N0,a,!0),Xe(t,-35.7,28.9,1.85,14143157,a),Xe(t,-19.6,29.33,2.4,6045739,a),Xe(t,-7.25,30.1,3.45,Ye,a),Xe(t,51,30.12,2.06,ut,a)},y0.foil),Rl(t,e),t.coat(()=>{t.barrel(0,0,[[-49,4.4],[-48.8,12],[-48.3,18],[-47,22],[-45,23.65]],(o,s)=>s%10?14342350:N0,a,!0)},y0.ceramic),t.coat(()=>{Xe(t,-45,25.6,2.4,N0,a),Xe(t,-47,23.31,1.64,X0,a),Xe(t,-49,5.11,1.29,N0,24),t.tube(0,0,-49.85,4.23,1.12,dt,24),t.tube(0,0,55.8,18,5,X0,a),t.tube(0,0,58.3,13,1.76,dt,24)},y0.satin),t.tube(0,0,-50.46,1.43,.31,l1,16),Lr(t,-14,28.3,8.12,20,e,!0);for(let o=0;o<4;o++)t.at(0,0,0,[0,0,.43+Y*o/4],()=>{t.coat(()=>{if(t.barrel(18,0,[[-55,2.9],[-52,3.27],[-50,2.44],[-46.21,3.6]],s=>s===1?ut:N0,14,!0),t.tube(18,0,-55.29,2.41,.91,dt,12),!!e){t.tube(18,0,-55.67,1.87,.54,857379,12),t.box(28.1,.5,-28,4.28,6.54,12.22,X0),t.box(30,.5,-28,1.17,5.95,11.24,Ye),t.box(30.67,0,-28,.45,3.9,8.8,2170651),t.tube(9,0,-49.27,1.51,2.8,X0,12);for(const s of ht)t.hose([[17,0,-50],[13,s*3,-49.64],[7,s*8,-49.51],[3,s*10,-49.45]],.23,N0,6,6),t.beam([20,s*6,-48],[9,s*2,-49],.29,X0)}},y0.metal),e&&t.tube(9,0,-50.64,.95,.5,o%2?l1:dt,12)});for(const o of ht)t.at(0,0,0,[0,0,o>0?0:Math.PI],()=>{if(t.box(0,28.85,-27.8,14,2.55,10.9,14539468),we(t,1,0,30.19,-27.82,12.8,[0,0,0],e),!!e)for(let s=0;s<10;s++)t.at(0,0,0,[0,0,.17+s*Y/20],()=>{t.box(24.7,0,-45.52,2.4,2.34,2.86,s%2?N0:ut),t.box(26,0,-44.16,1.75,1.29,3.45,dt),s%3===0&&t.box(29.1,0,-26,2.39,1.78,8.99,Da),t.tube(19,0,-48.5,.57,2.14,X0,8),s%2===0&&t.box(29.6,0,51,1.51,1.72,1.31,l1)})});Cl(t,e)}const Pa=[-1,1],it=15526882,Ea=2105639,pe=4474442,lt=11054257,w1=12223295,qa=1053724,lo=[Math.PI/2,0,0];function Pl(t,e){const a=e?13351840:lt,o=e?5522492:4276549,s=e?13515296:12683577;t.coat(()=>{t.barrel(0,0,[[-6.3,.91],[-6.1,1.18],[-5.6,1.18],[-5.16,1.74],[-4.53,2.02],[-3.14,2.09],[-2.07,1.81],[-1.99,1.59],[-1.85,1.79],[-.62,1.93],[.83,1.81],[1.24,1.7]],(l,d)=>l===6?qa:d%9?o:pe,28,!0),t.barrel(0,0,[[1.08,1.72],[1.34,1.86],[1.74,1.85],[2.04,1.77],[2.22,1.7]],(l,d)=>d%7===0?s:o,28)},y0.foil),t.coat(()=>{for(const[l,d,p]of[[-6.33,1.08,.15],[-5.8,1.26,.22],[-2.04,1.76,.12],[.92,1.84,.13],[1.86,1.86,.07],[2.27,1.85,.15],[3.72,1.94,.11],[4.81,2.06,.12]])t.tube(0,0,l,d,p,a,24);t.tube(0,0,3.38,1.66,3.55,pe,24),t.tube(0,0,5.14,1.25,.18,lt,24),t.tube(0,0,5.26,.9,.14,qa,24)},y0.satin),t.coat(()=>{t.barrel(0,0,[[2.25,1.73],[2.42,1.92],[3.65,1.92],[3.97,2.09],[4.71,2.09],[4.95,1.93]],(l,d)=>l===2&&d%3===1?lt:it,28)},y0.ceramic);for(let l=0;l<14;l++)t.at(0,0,0,[0,0,Y*l/14],()=>{t.box(0,1.94,3.04,.048,.054,1.27,lt),t.box(0,2.09,4.21,.18,.16,.22,l%3?pe:Ea),t.coat(()=>{t.beam([0,1.93,-1.16],[0,1.85,.83],.046,l%2?lt:w1),t.box(0,1.84,1.3,.31,.12,.48,l%4?pe:w1),t.box(.07,1.88,-1.62,.16,.18,.32,w1)},y0.satin),l%2===0&&t.tube(0,1.78,5.02,.156,.47,pe,8)});for(const l of Pa){const d=(l<0?.19:-.32)+(e?.13:0);t.box(l*2,0,1.6,1.04,.56,.59,pe),t.at(2.23*l,0,1.61,[d,0,0],()=>{t.box(4.54*l,0,0,9.16,.085,e?1.47:1.28,lt);const p=e?6:5,c=8.92/p;for(let r=0;r<p;r++){const i=l*(.12+c*(r+.5));t.coat(()=>t.box(i,0,0,c-.047,.113,e?1.41:1.22,r%3?2568266:3225678),y0.cells);for(let n=1;n<4;n++)t.box(i+l*c*(.25*n-.5),0,0,.014,.119,1.24,10132370);t.box(i-l*c*.5,0,0,.028,.14,1.27,w1)}for(const r of Pa)t.box(l*4.53,0,r*(e?.73:.64),9.14,.11,.039,14407362)}),t.tube(1.21*l,1.21,-.37,.236,.91,Ea,10,lo),t.tube(1.21*l,1.72,-.37,.184,.11,w1,12,lo),t.beam([l*1.4,.7,-2.72],[l*2.47,1.48,-2.27],.17,a),t.tube(l*2.47,1.48,-2.27,.32,.82,pe,10),t.box(l*1.91,.35,-.72,.095,.61,.86,s)}t.tube(0,1.89,.06,.54,.32,pe,18,lo),t.tube(0,2.075,.06,.49,.13,lt,18,lo),t.coat(()=>t.tube(0,2.16,.06,.414,.076,it,18,lo),y0.ceramic),t.box(0,1.922,3,.985,.053,.71,it),we(t,e,0,1.95,3,.83,[0,0,0],!1),t.beam([-.82,1.94,-3.36],[-2.87,2.5,-4.12],.065,lt),t.tube(-2.87,2.5,-4.12,.24,.7,6318667,10,[0,1.57,0])}function El(t,e){const a=e?12136737:4741491;t.coat(()=>{t.fair([[-15.24,.47,-.49,.52],[-14,1.5,-1.26,1.34],[-11.85,2.31,-1.8,2.05],[-9.44,2.57,-2.06,2.38],[-7.15,2.65,-2.14,2.49],[-6.3,2.68,-2.14,.24],[9,2.67,-2.01,.24],[10.12,2.67,-1.89,2.25],[12.48,2.33,-1.56,2.18]],(o,s)=>!o||s>=5?pe:it,.79,16,2);for(const o of Pa){const s=e?8.6:10.75;t.plate([[1.7,-8.5],[4,-.93],[s,8.22],[s,10.69],[6.1,10.09],[1.78,10.55]].map(([l,d])=>[l*o,d]),-1.81,-1.2,Ea,.052),t.plate([[1.85,-7.1],[3.82,-.4],[s-.23,8.45],[s-.23,10.27],[5.8,9.79],[1.8,10]].map(([l,d])=>[l*o,d]),-1.48,-.97,it,.055),t.fair([[6,.22,.03,.65,0,o*1.74],[9,1.12,.04,2.46,0,o*2.17],[13.1,1.04,.64,2.26,0,o*2.21]],(l,d)=>d===4?pe:it,.75,12)}},y0.ceramic),t.barrel(0,1.98,[[-11.74,.91,.39],[-10.56,1.79,.98],[-9.91,1.89,1.12],[-8,1.46,.78],[-7.19,.85,.46]],(o,s)=>o===0||o===1?qa:it,16,!0),t.box(0,2.63,-10.39,.14,1.04,1.12,it),t.box(0,.35,1.5,4.94,.48,15.93,Ea);for(const o of Pa)t.box(2.51*o,.68,1.52,.27,1.86,16.19,it),t.box(2.23*o,1.52,1.52,.32,.08,16.12,pe),t.at(3.54*o,.82,1.55,[0,0,-o*.39],()=>{t.box(0,0,0,2.16,.18,15.87,it);for(let s=0;s<7;s++)t.coat(()=>t.box(0,.105,-6.81+s*2.26,1.96,.08,2.2,s===2?lt:13685971),y0.satin)}),t.beam([o*5.25,-.93,9.48],[o*9.08,-.93,9.81],.085,pe),t.tube(1.31*o,-.64,12.81,1,1.87,pe,12),t.tube(1.31*o,-.64,13.78,.86,.21,qa,12),t.box(2.75*o,1.44,10.19,.69,.39,1.33,a),t.at(o*(e?2.28:0),1.86,11.45,[0,0,e?o===1?1.18:Math.PI-1.18:Math.PI*.5],()=>{(e||o===1)&&t.plate([[0,-4.49],[5.57,-.21],[5.65,2.6],[.09,1.5]],-.26,.26,pe,.1)});we(t,e,e?-5.9:-6.8,-.96,7.91,2.42,[0,0,0],!1),t.coat(()=>t.tube(0,1.08,3.1,1.44,9.63,lt,20),y0.foil);for(const o of[-1.78,1.04,4.72,7.92])t.tube(0,1.08,o,1.49,.22,pe,20);t.tube(0,1.01,-4.09,1.93,1.95,lt,16,lo),t.tube(0,2.06,-4.09,1.64,.51,it,16,lo),t.tube(0,2.37,-4.09,1.18,.13,pe,16,lo)}const ye=2304305,m0=4278609,O0=9474186,co=13224124,Z0=6776930,fo=14983485,Pt=new Me(2.2,2.45,2.7),Et=new Me(4.1,1.76,.38),ua=new Me(.52,3,6.8),H1=new Me(8,.19,.037),ho=[-1,1],Oo=[Math.PI/2,0,0];function ql(t,e,a){const o=e?14371369:14323765,s=e?6976107:8028548,l=rt,d=920,p=l+d/2;t.box(0,-53,p,466,77,d,m0),t.box(0,115,p,452,78,d,m0),t.box(0,25,l+d,388,110,24,s),t.box(0,-14,p,365,1,d,6053211),t.box(0,73,p,370,9,d,ye);for(const c of ho){t.box(196*c,27,p,42,108,d,m0),t.box(178*c,32,p,17,79,d,s),t.box(122*c,4,l,32,38,20,O0),t.box(131*c,15,l+2,26,83,20,s),t.box(c*112,-11,p,8,7,d,o);for(let r=0;r<12;r++){const i=l+38+76*r;if(t.box(c*123,23,i,92,4,72,m0),t.box(c*123,29,i,82,9,65,ye),t.box(c*83,29,i,3,3,61,r%3?Pt:fo),t.beam([c*147,16,i-34],[c*84,67,i-34],7,s,8),t.box(c*51,66,i,9,4,50,Pt),t.box(c*31,-13.26,i,1,.21,65,o),!!a){t.box(125*c,-9,i,55,11,52,3619905),t.box(c*158,1,i,17,33,61,ye),t.box(c*120,18,i,92,3,63,6120288),t.box(c*115,15,i,81,1.3,53,s),t.box(c*101,13.8,i,8,1.6,31,r%4?Et:ua),t.box(c*77,19.7,i,2,4.5,72,o),t.box(c*80,21,i,1,1,28,Et),t.box(c*168,39,i,5,21,66,2106668);for(let n=0;n<6;n++)t.box(c*80,29,i-30+12*n,3,11,1.4,s),t.box(c*(83+n*5.5),54+n*2,i,4,4,71,m0);t.box(c*162,24,i-31,31,96,8,s),t.beam([c*144,-14,i-31],[c*114,34,i-31],6,O0,6),t.beam([c*121,23,i-29],[c*76,70,i-29],8,m0,8),t.beam([c*89,67,i-31],[c*39,61,i-31],7,O0,6);for(let n=0;n<3;n++)t.tube(c*(46+n*5),62,i,1.35,76,n===1?o:Z0,8),t.box(c*(13+16*n),67,i,14,6,68,m0),t.box(c*(8+13*n),62,i-27,9,4,6,n===0?Pt:s),t.box(c*25,-13.25,i+23*n-24,1.05,.24,4,ua),t.box(c*70,-13.2,i+21*n-25,1,.4,3,Et);if(r%3===2){t.box(c*57,51,i,51,6,15,o);for(let n=0;n<5;n++)t.box(c*(39+5*n),48,i+2,2.3,2.3,11,m0,[0,0,.64]),t.box(c*(36+5*n),49,i-7.6,1.9,5,1,fo,[0,0,.64]);t.box(c*36,50,i+8,6,2,1.6,Et),t.tube(c*71,45,i,1.35,12,O0,8,Oo),t.box(c*71,38,i,14,4,7,Z0),t.box(c*71,37,i+4,11,1,.5,Pt)}t.box(c*12,-13.38,i,6,.19,74,2041388),t.box(c*12,-13.23,i,.52,.23,71,O0),t.box(c*13.6,-13.23,i,.35,.23,71,O0),t.box(c*2.5,-13.36,i,.42,.23,70,co),t.box(c*34,-13.37,i,1.35,.24,67,co),t.box(c*48,-13.25,i-5,19,.35,1.7,co,[0,-c*.42,0]),t.box(c*42,-13.3,i+8,12,.3,2.6,o);for(let n=0;n<4;n++)t.box(c*18,-13.23,i+5*n-24,3.4,.21,.47,n===3?fo:co),t.box(c*44,-13.21,i+4.3*n+13,8,.295,1.6,n%2?ye:fo,[0,-c*.46,0]);t.box(c*77,-12,i,4,4,61,ye),t.box(c*69,-10,i,3.1,9,8,o),r%2===0&&(t.box(c*95,-6,i,12,14,34,Z0),t.tube(c*95,-2,i,5,35,O0,10))}}for(let r=0;r<11;r++)t.box(c*(13+r*19),78,l-4,15,3,5,r%3?Pt:H1),t.box(c*(7+r*10),-13,l+12,4,1,19,co);t.box(c*110,30,l+3,2,65,3,ua),t.box(c*59,64,l,99,3,4,ua);for(let r=0;r<8;r++)t.box(c*151,3+8*r,l-5,9,5,9,r%2?H1:m0);a&&we(t,e,c*82,29,l+34,15,[Math.PI/2,0,c*Math.PI/2])}if(a){for(let c=0;c<26;c++)t.box(0,-13.189,l+c*34+10,1.1,.38,17,fo);for(let c=1;c<13;c++){const r=l+76*c-74;t.box(0,66,r,179,6,5,s),t.box(0,61,r,84,6,5,m0),t.box(0,59,r-3.3,43,1.3,1.2,Et)}}}function Fr(t){const e=[];for(const a of ho){for(let o=0;o<3;o++)e.push([a*(72+o*139),0,t?2375:2520,o===2?48:60]);for(let o=0;o<2;o++)e.push([a*(125+o*112),-106,t?2300:2460,40]);e.push([a*(t?602:502),12,t?1770:2110,62])}return e}function jl(t,e,a,o,s,l,d){const p=d?24:12;t.at(e,a,o,[0,0,0],()=>{t.coat(()=>t.lathe(0,0,[[-5*s,s],[-3*s,1.42*s],[-1.4*s,s],[-.7*s,.79*s],[0,s],[-.09*s,.79*s],[-.62*s,.61*s]],c=>c===2?m0:c>3?Z0:O0,p,!1),y0.satin),t.tube(0,0,-.4*s,.7*s,.11*s,l?new Me(13,1.7,.48):new Me(3,9,22),p);for(let c=0;c<(d?7:2);c++)t.tube(0,0,-(1.24+c*.3)*s,s*(1+c*.08),s*.11,c===4?fo:m0,p);if(d)for(let c=0;c<16;c++){const r=c*Y/16;t.box(s*.944*Math.cos(r),s*.944*Math.sin(r),-s*.32,s*.141,s*.25,s*.63,Z0,[0,0,r])}})}function rs(t,e,a,o,s,l,d){t.at(e,a,o,[0,0,0],()=>{t.fair([[-238,41,-78,7],[-88,59,-93,s*.63],[96,77,-99,s],[182,29,-73,67]],m0,.4,12,2);for(let p=0;p<6;p++){const c=73+13*(p%3),r=s*(.29+p*.121);if(t.hull([[-94+p*15,c*.74,r,r+22],[13,c,r,r+28],[149,c*.73,r-16,r+26]],p===4?d?8464672:2175569:co),t.box(0,r+7,-96+p*15,c*1.5,4,6,ye),l)for(let i=0;i<16;i++)t.box((i-7.5)*c*.09,r+8,-100+p*15,c*.066,2.5,2,i%5?Et:m0)}for(const p of ho)if(t.box(p*80,s*.82,40,29,s*.44,41,O0),t.box(p*82,s*1.11,40,6,s*.27,8,m0),t.box(p*82,s*1.254,40,5,5,5,H1),t.tube(p*112,s*.811,47,22,49,O0,10,[0,Math.PI/2,0]),l)for(let c=0;c<7;c++)t.box(p*93,s*.65,35+c*11,8,61,6,c%2?ye:Z0);t.tube(0,s*1.09,51,15,.36*s,O0,10,Oo),t.tube(0,s*1.247,51,34,11,m0,12,Oo),t.box(0,s*1.36,51,4,.22*s,4,co),t.box(0,s*1.47,51,5,6,5,H1)})}function Ll(t,e,a,o,s,l,d){const p=i0(12569+a*608+o),c=a?38:17;for(let f=0;f<3;f++){const u=e[f],h=e[f+1],b=M=>M[5]+o*M[1]*(a?.91:.978),x=b(h)-b(u),v=Math.hypot(x,h[0]-u[0]),z=Math.atan2(x,h[0]-u[0]),k=Math.max(1,Math.round(v/(a?189:141)));t.at((b(u)+b(h))*.5,0,(u[0]+h[0])*.5,[0,z,0],()=>{if(!f){t.box(0,-12,0,c+30,47,v*.9,l),t.box((16+c*.5)*o,-12,0,6,6,v*.63,Pt);return}const M=a?74:83;t.box(-o*8,-3,0,2*c+47,M+8,v+3,ye),t.box(o*c,-M*.44,0,61,17,v,m0),t.box(o*(c+6),M*.43,0,51,12,v,O0);const A=v/k;for(let R=0;R<k;R++){const S=A*(R+.5)-v*.5,y=A*p(.71,.97),m=c+p(9,19);t.box(o*m,6,S,24,42,y,m0),t.box(o*(m+12),9,S,4,10,y*.84,ye),t.box(o*(m+15),10,S,4,3.7,y*.76,(f+R)%3?Pt:Et);const g=(R+o+f)%3===0;g&&(t.tube(o*(m+7),-2,S,37,47,O0,12,[0,Math.PI/2,0]),t.tube(o*(m+32),-2,S,28,9,l,12,[0,Math.PI/2,0]),t.tube(o*(m+37),-2,S,18,7,m0,10,[0,Math.PI/2,0]));for(const w of ho){const T=p(35,79);t.box((m-13)*o,w*(M/2+5),S,T,22,y,(R+3*f)%7===0?d:R%3?Z0:O0),t.box((m-27)*o,w*66,S+12,T+5,p(18,34),y*.56,R%4?m0:l)}if(s){for(let w=-3;w<=3;w++){const T=S+w*y/7;t.box((m+17)*o,8,T,6,17,p(2,6),R%2?m0:Z0),t.box((m-8)*o,57,T,49,p(4,19),p(7,12),p()>.46?O0:ye),t.box((m+18)*o,-27,T,12,p(7,21),9,w%2===0?Z0:ye)}t.box((m+12)*o,37,S-A*.41,27,32,14,l),t.beam([(m+7)*o,-51,S-y*.49],[(m+20)*o,36,S-y*.214],7,O0,9),g||t.box((m+23)*o,-12,S,9,8,y*.54,Z0)}}})}const r=e[1],i=r[5]+o*r[1]*.51;t.box(i,r[2]+8,r[0]+115,76,61,176,Z0);const n=o===1?134:81;t.tube(i,r[2]-n*.5,r[0]+108,5,n,m0,7,Oo),t.tube(i,r[2]-n,r[0]+108,6,7,H1,7,Oo);for(let f=0;f<3;f++)t.box(i,r[2]-n*(.32+.178*f),r[0]+108,13,11,52-f*9,f===1?l:O0),t.box(i,r[2]-n*(.32+.178*f),r[0]+86+f*4,6,4,9,Pt)}function Fl(t,e){const a=new e0(84,955+t),o=a.rand,s=t?12696742:12896454,l=t?9971485:2570323,d=t?fo:11482917,p=(r,i)=>i===6?m0:i===2&&r%4===1?l:i===0||i===4?Z0:s;if(a.fair([[-1500,234,-135,150],[-880,424,-202,223],[280,493,-261,231],[980,491,-243,238],[2020,450,-190,188],[2230,319,-158,113]],p,t?.62:.36,24,2),ql(a,t,e),e){const r=a.tile;a.tile=5.4;for(const i of ho)a.beam([i*122,4,rt],[i*99,4,rt-36],3.1,m0,6),a.beam([i*122,-11,rt],[i*99,3,rt-35],1.4,O0,3.2),a.box(99*i,5,rt-32,19,3,12,m0),a.box(99*i,6.6,rt-32,21,.4,2,fo);a.at(-99,11.9,rt-32,Oo,()=>Pl(a,t)),a.at(99,8.52,rt-32,[0,-.23,0],()=>El(a,t)),a.tile=r}const c=[];for(const r of ho){const i=t?[[-2670,24,-28,14,.2,417],[-2380,120,-99,87,.2,379],[-1760,205,-127,111,.2,396],[-1160,278,-141,183,.2,455],[-230,293,-188,155,.2,477],[930,258,-141,171,.2,469],[1420,217,-110,122,.2,492],[1660,97,-74,94,.2,598]]:[[-2450,46,-73,19,.25,293],[-2300,130,-109,110,.3,343],[-1600,175,-117,129,.25,371],[-1040,224,-146,153,.2,380],[560,212,-164,163,.25,422],[1330,193,-127,144,.23,414],[1760,145,-117,132,.25,470],[2010,83,-78,97,.24,502]];for(const f of i)f[5]*=r;if(c.push([i,r]),a.fair(i,p,t?.64:.31,e?24:12,e?3:1),t){for(const f of[-1,1]){const u=(h,b)=>h===1||h===5?l:b===2?s:Z0;a.fair([[-1830,21,0,19,0,463*r],[-1220,124,21,124,0,664*r],[-721,158,4,115,0,845*r],[-90,157,-31,72,0,926*r],[712,150,-82,62,0,858*r],[1380,111,-55,36,0,727*r],[1620,42,-26,28,0,599*r]].map(([h,b,x,v,z,k])=>[h,b,Math.min(f*v,f*x)+f*99,Math.max(f*v,f*x)+f*99,z,k]),u,.67,16,e?4:2)}for(let f=0;f<17;f++){const u=-1220+151*f,h=910-230*(u/1230)**2;a.beam([r*479,0,u],[r*h,95,u+179],32,f%5?m0:d,54),a.beam([r*h,95,u],[r*h,-105,u+60],32,m0,45),a.box(r*h,8,u,55,31,91,l)}}else{a.hull([[-1510,54,-25,42,.3,r*581],[-815,112,-87,4,.24,r*690],[1060,92,-88,17,.2,r*701],[1620,66,-32,19,.25,r*550]],l),a.box(r*621,-31,0,167,69,2270,ye);for(let f=0;f<12;f++){const u=-1e3+f*181,h=r*(f%4===0?738:711);if(a.hull([[u,60,-112,12,.25,h],[u+28,90,-142,34,.2,h],[u+137,94,-147,33,.19,h],[u+161,72,-124,22,.26,h]],f%5===0?d:s),a.box(h,-56,u+165,171,72,21,Z0),a.box(h+r*92,-41,u+75,4,15,122,l),a.box(h+r*95,-41,u+87,6,5,87,f%4?Pt:Et),e)for(let b=0;b<8;b++)a.box(h+r*91,-84,u+25+b*15,13,31,8,Z0)}}const n=t?731:605;a.box(r*(n-60),12,110,154,107,2620,ye);for(let f=0;f<20;f++){const u=-1270+f*136,h=(n+60*Math.sin(f/20*Math.PI))*r;if(a.box(h,37,u,86,19,131,f%6?O0:d),a.box(h,-27,u,114,26,132,f%3?m0:Z0),a.box(h,5,u,58,58,132,m0),a.box(h+r*32,9,u,9,3,102,f%3?Pt:Et),e){for(let b=0;b<10;b++)a.box(h+r*38,-9,u+11*b-55,28,o(5,19),o(3,9),b%2?O0:m0),a.box(h+r*32,9,u+11*b-55,11,5,2,ye);a.box(h+r*21,55,u,27,17,115,l),a.tube(h+r*20,65,u,6,147,m0,8)}}for(let f=0;f<17;f++){const u=-1440+f*181,h=r*(t?478:406),b=130+36*Math.sin((f+1)*.191);if(a.hull([[u,97,80,b,.31,h],[u+32,128,71,b+31,.18,h],[u+167,120,66,b+25,.22,h]],f%7===0?l:a0(s,o(.61,1.1))),a.box(h+r*56,b+27,u+96,27,9,112,f%4?l:d),e)for(let x=0;x<5;x++)a.box(h-r*51,b+31,u+44+23*x,o(61,114),o(5,21),18,x%3?Z0:m0)}for(let f=0;f<5;f++)a.box(r*301,117,-2249+139*f,107,39,120,f===2?l:O0),a.box(r*280,138,-2249+139*f,31,5,128,d);a.coat(()=>a.tube(r*231,-177,464,75,3160,O0,12),y0.satin);for(let f=0;f<14;f++){const u=-864+203*f;if(a.box(r*220,-237,u,192,58,149,f%4===0?l:m0),a.box(r*220,-271,u,156,16,136,Z0),a.box(r*217,-280,u,105,6,7,Et),e)for(let h=0;h<5;h++)a.box(r*217,-284,u+21*h-47,116,19,11,m0)}(t||r>0)&&rs(a,r*(t?484:339),175,t?210:780,t?220:355,e,t),!t&&r<0&&rs(a,-358,173,1190,166,e,t)}a.hull([[-2451,159,-139,-69],[-2201,230,-197,-68],[-1390,239,-221,-60],[1110,161,-358,-147],[2100,124,-217,-66]],(r,i)=>i===6?l:s),a.hull([[-2413,155,77,108],[-2250,221,82,180],[-1120,262,87,241],[116,233,158,257],[1600,259,175,275],[2040,201,93,145]],(r,i)=>i===2?l:s);for(let r=0;r<19;r++){const i=-2040+r*212,n=i<-1e3?190+(i+2040)*.052:i>1500?259-(i-1500)*.26:251+i*.015,f=161+o(-25,28);a.box(0,n-26,i,f*2,72,198,r===4||r===15?d:s),a.box(0,n+9,i,111,13,205,l);for(const u of ho)if(a.box(u*132,n+9,i,52,22,153,m0),a.box(u*132,n+22,i,33,5,117,Z0),e)for(let h=0;h<8;h++){const b=o(3,23);a.box(u*o(88,157),n+25+b/2,i-80+21*h,o(22,65),b,o(6,21),o()>.5?O0:ye)}}t&&rs(a,0,259,1020,318,e,t);for(const r of ln("carrier",t)){const{x:i,y:n,z:f}=r;a.box(i,n-17,f,120,39,101,m0),a.tube(i,n-5,f,34,21,co,12,Oo)}a.box(0,144,-2393,181,56,28,l),we(a,t,0,143,-2407.7,72,[-Math.PI/2,Math.PI,0],e),a.box(0,285,-655,233,24,149,Z0),we(a,t,0,298,-655,204,[0,0,0],e);for(const r of ho){const i=r*(t?975:787);a.box(i,0,0,64,173,318,l),we(a,t,i+r*33,0,0,219,[Math.PI/2,0,-r*Math.PI/2],e),a.box(r*275,-4,2210,252,194,76,m0)}for(const[r,i,n,f]of Fr(t))jl(a,r,i,n,f,t,e);for(const[r,i]of c)Ll(a,r,t,i,e,l,d);return a}const V1=12040373,Ga=14801866,de=4344400,po=1646373,Ze=8422282,ja=12417592,$o=12333862,Qa=new Me(4,9,19),_o=new Me(15,1.5,.55),Il=new Me(2.3,1.65,.86),dn=[Math.PI/2,0,0],go=[-1,1];function Xa(t,e){return t==="carrier"?Fr(e):t==="frigate"?Mi[e].map(([a,o,s,l])=>[a,o*Xs(e),s,l]):t==="interceptor"?ki[e]:t==="special"?go.map(a=>e?[a*18.2,0,65,6.4]:[a*12.7,0,58,4.9]):t==="heavy"?e?[[-1.6,.08,4.4,.96],[1.6,.08,4.4,.96]]:[[-3,.1,7.8,.93],[3,.1,7.8,.93]]:t==="jet"?go.map(a=>[a*.95,0,e?8.7:7.95,.595]):[]}function un(t,e,a,o,s,l,d){t.at(e,a,o,[0,0,0],()=>{if(t.coat(()=>t.lathe(0,0,[[-4*s,s*.77],[-2.7*s,s*1.11],[-1.12*s,s],[-.78*s,s*.87],[-.59*s,s],[-.08*s,s*.85],[0,s*.8],[-.07*s,s*.61],[-.52*s,s*.58]],p=>p===0||p===3||p===6?Ze:de,d?20:8,!1),y0.satin),t.tube(0,0,-.21*s,s*.665,.14*s,l?_o:Qa,12),!!d){for(let p=0;p<14;p++){const c=p*Y/14;t.box(s*.93*Math.cos(c),s*.93*Math.sin(c),-.44*s,s*.06,s*.16,s*.79,p%3?Ze:ja,[0,0,c])}for(let p=0;p<4;p++)t.tube(0,0,(-1.41-p*.27)*s,1.117*s,.091*s,p===2?ja:V1,16)}})}function Ir(t,e,a){const o=[[-2,.04,.52,.65],[-1,.63,.51,1.34],[0,.756,.59,1.64],[1.3,.64,.4,1.42],[2.1,.05,.68,.89]];t.at(0,.12,e,[0,0,0],()=>{if(t.fair(o.map(([s,l,d,p])=>[s,l+.11,d-.45,p-.134]),po,.86,a?16:8,1),t.coat(()=>t.fair(o,5654585,.95,a?24:8,a?3:1),y0.metal),a)for(const[s,l]of[[1,-1],[2,.37],[3,1.36]]){const d=o[s][3];t.lathe(0,.67,[[l-.027,o[s][1]+.025,d-.623],[l+.036,o[s][1]+.025,d-.623]],de,20,!1)}})}function Ul(t,e){const a=new e0(5.2,123+t),o=t?5792359:10660014,s=t?$o:2440020,l=t?8.2:7.5;a.fair([[-10.9,.021,-.36,-.31],[-8.63,.56,-.62,.12],[-5.1,1.04,-.71,.86],[-2.4,1.67,-.86,1.01],[1.6,2.31,-.54,.84],[4.5,1.97,-.46,.77],[l-1,1.3,-.41,.43]],(d,p)=>d?p===6?de:o:Ze,.58,e?20:8,e?3:1),Ir(a,-4.37,e);for(const d of go){const p=(c,r,i,n)=>a.plate(c.map(([f,u])=>[d*f,u]),r,i,n,.21);if(a.fair([[-4,.34,-.21,.14,0,1.42*d],[-3.13,.69,-.71,.51,0,1.43*d],[1,.88,-.97,.93,0,1.09*d],[l-1,.64,-.67,.72,0,.95*d]],(c,r)=>c===0&&r<1?po:r===6?de:o,.59,e?16:8,1),a.box(1.5*d,-.06,-3.61,.71,.65,.12,po,[.26,d*.53,0]),p(t?[[1.5,-3],[7.08,4.34],[6.75,5.2],[1.48,5.86]]:[[1.23,-4],[7.6,2],[7.34,3.58],[1.43,5.48]],-.135,.19,o),p([[1.71,3.4],[4.4,6.55],[4.2,7.6],[1.54,7.1]],-.25,-.075,Ze),t&&p([[1.04,-5.2],[3.8,-2.57],[3.44,-1.9],[1.08,-2.38]],.11,.25,Ze),a.at(1.68*d,.35,3.22,[0,0,d*1.08],()=>{p([[0,-1.16],[2.98,2.4],[2.86,3.64],[.1,3.23]],-.114,.102,o),p([[2.54,2.12],[2.98,2.41],[2.87,3.64],[2.49,3.56]],-.118,.105,s)}),e){a.box(d*4.4,.17,t?5.25:4.21,4,.035,.06,po,[0,d*(t?.11:.315),0]),a.box(d*3.06,.19,2,.04,.023,3.48,de),we(a,t,d*4.47,.208,t?3.55:2.68,1.61);for(let c=0;c<6;c++)a.box(d*1.79,.62,1.1+c*.181,.58,.169,.09,de);a.tube(d*2.04,.33,6.19,.09,2,po,6),a.box(d*(t?7:7.52),.11,t?4.55:2.21,.098,.093,.25,d<0?_o:Qa)}}for(const d of Xa("jet",t))un(a,...d,t,e);return a}function Vl(t,e){const a=new e0(5.1,1902+t),o=t?8598321:14538181,s=t?ja:2175810,l=e?24:8;a.fair(t?[[-7,.28,-.09,.04],[-4,2,-.71,.87],[-1,3.11,-1.14,1.09],[2.4,2.35,-.97,.82],[3.7,1.49,-.7,.78]]:[[-9,.29,-.23,.11],[-6,.82,-.61,.52],[-2,1.62,-.94,1.15],[3.8,1.58,-1.13,.97],[6.38,.51,-.48,.53]],(d,p)=>p===6||p===4?de:d===1?s:o,.56,l,e?2:1),Ir(a,t?-1.91:-2.1,e);for(const d of go)if(t?(a.fair([[-4,.14,-.06,.16,0,d*1.5],[-2,2.84,-.53,.54,0,d*4.2],[.2,3.97,-.81,.87,0,d*5.18],[2.65,2.4,-.33,.94,0,d*6.04],[5,.25,.56,1.42,0,d*7.64]],(p,c)=>c===0?ja:c===2&&p===1?Ga:p===2?s:o,.74,l,e?3:2),a.plate([[3*d,-2],[7*d,-1.44],[7*d,1.23],[4*d,2]],.26,.94,o,.31),a.tube(d*7.46,.67,2.72,.31,4.6,po,l)):(a.plate([[1*d,-3],[9.8*d,3.3],[9.9*d,5.31],[1*d,3.7]],-.42,.24,o,.14),a.fair([[-7.8,.41,-.32,.09,0,d*3],[-4,1.03,-.76,.93,0,d*3],[-1,1.31,-1.02,1.21,0,d*3],[4,1.22,-1.21,1.47,0,d*3],[6,.86,-.97,1,0,d*3]],(p,c)=>p===1?$o:c===2?o:s,.52,l,1),a.plate([[d*5,-.28],[d*6.65,.91],[d*6.8,4.75],[d*5,4.45]],.13,.32,$o),a.at(d*3.27,.71,2.8,[0,0,d*.99],()=>a.plate([[0,-2],[3*d,1.92],[3.3*d,3.89],[0,2.5]],-.14,.14,s,.12)),a.tube(d*9.21,.02,3.32,.206,5.78,de,l)),e){we(a,t,t?d*5.3:d*5.76,t?.957:.337,t?.01:2.64,1.32);for(let p=0;p<6;p++)a.box(d*(t?4:3),t?.92:1.4,1.06+p*.191,.85,.15,.089,de);a.box(d*(t?7.54:9.25),t?.68:.05,t?5.04:6.26,.17,.17,.16,d===1?_o:Qa)}for(const d of Xa("heavy",t))un(a,...d,t,e);return a}function _l(t,e){const a=new e0(15,870+t);t?Dl(a,e):Tl(a,e);for(const o of Xa("special",t))un(a,...o,t,e);return a}function Nl(t,e){const a=new e0(8),o=t?$o:3691125;a.tube(0,0,0,6,9,de,10,dn),a.hull([[-6,3,-2,5],[-2,6,-4,5],[5,5,-3,3]],o);for(const s of go)a.tube(s*3,1,-7,1.52,13,V1,8),a.tube(s*3,1,-13,.94,8,de,8),a.tube(s*3,1,-17,1.26,.9,t?_o:Qa,8);return a}function Bl(t,e){const a=Si(t,e),o=Xs(t);for(const s of ln("frigate",t))a.beam([s.x*.49,0,s.z],[s.x,s.y/o-6,s.z],19,de,31),a.tube(s.x,s.y/o-9,s.z,13,9,Ze,10,dn),a.box(s.x,s.y/o-12,s.z,19,9,28,t?$o:Ga);if(e)for(const s of go){const l=s*(t?244:138),d=t?-182:251;a.box(l,t?79:47,d,t?85:56,t?29:8,t?59:34,Ze),we(a,t,l,t?94:51.4,d,t?73:48)}return a}function Ol(t,e){const a=zi(t,e);return e&&we(a,t,t?-2.87:-6.22,t?.36:.081,t?-1:2.93,1.58),a}function Ln(t,e,a){const o=new e0(18),s=(l,d,p,c,r=16)=>o.tube(0,l,0,d,p,c,r,dn);if(!a){s(-11,20,9,de),s(-5,15,5,V1),s(0,9,6,po);for(const l of go)o.box(l*17,-7,0,7,16,17,l===1?Ze:$o);return we(o,t,17,1.1,0,6.8),o}s(-93,107,36,de,12),s(-74,82,22,V1),s(-40,51,68,de),s(0,41,79,_o),s(52,47,23,Ze),s(80,27,53,$o),s(138,7,86,V1),s(182,5,6,_o);for(let l=0;l<6;l++){const d=Y*l/6;o.at(0,0,0,[0,d,0],()=>{if(o.hull([[19,16,-77,131],[49,14,-80,98],[78,9,-92,-9]],l%2?Ga:10104352),o.box(0,11,62,5,78,6,_o),l===0&&(o.box(0,-11,78,26,17,2,de),we(o,t,0,-11,79.15,22,[Math.PI/2,0,0])),e)for(let p=0;p<7;p++)o.box(0,-33+p*8,67,16,3,4,de)}),s(57+l*9,47-l*2,3,l%3?Ze:Il)}return o}function $l(t){const e=new e0(1.7);for(const o of[-1,0,1]){const s=o*1.86,l=o?2.18:-4.78,d=o?.419:.336,p=d-2.28;e.beam([s*.83,-.43,l-.37],[s,p,l],.166,Ga,.166,8),e.beam([s*.78,-.53,l+.76],[s,p+.24,l],.114,Ze,.114,6);for(const c of go)e.tube(s+c*.15,p,l,d,.19,po,16,[0,Math.PI/2,0]),e.tube(s+c*.15,p,l,d*.47,.212,Ze,12,[0,Math.PI/2,0])}const a=e.mesh(new T0,t).geometry;return a.setAttribute("access",new u1(new Uint8Array(a.attributes.position.count).fill(150),1,!0)),a}const Hl={carrier:Fl,frigate:Bl,interceptor:Ol,heavy:Vl,special:_l,jet:Ul,battery:(t,e)=>Ln(t,e,!1),node:(t,e)=>Ln(t,e,!0),mount:Nl},Fs=t=>["carrier","frigate","special","node"].includes(t);function*Wl(){for(const[t,e]of Object.entries(Hl))for(const a of["node","battery"].includes(t)?[1]:[0,1])for(const o of["mount","battery","node"].includes(t)?[!0]:[!1,!0])yield{type:t,side:a,fine:o,build:e}}function Kl(t,e){const{type:a,side:o,fine:s,build:l}=t,d=l(o,s).mesh(new T0,e).geometry;return a==="frigate"&&d.scale(1,Xs(o),1),d}const is=F(),M1=F(),Yo=F(),Zo=F(),La=F(),_1=F(),ls=new Hi,to={position:F(),velocity:F(),jolt:0};function Gl(t){const e=new B0(t);return e.castShadow=!0,t.computeBoundingSphere(),ur(e)}function Fn(t,e,a,o,s=0){M1.subVectors(e,t.p),Yo.subVectors(a,t.velocity);const l=Yo.length();if(!l)return o;Yo.divideScalar(l);const d=-M1.dot(Yo);if(d<-t.radius||d>l*o+t.radius||M1.lengthSq()-d*d>t.radius**2)return o;M1.applyQuaternion(t.inv),Yo.applyQuaternion(t.inv);const p=l*o,c=t.shell?.obstruction(M1,Yo,p,s)??p;return c<p?c/l:o}function hn(t,e,a,o){if(Math.min(e.y,e.y+a.y*o)>850)return o;const s=6/Math.max(1,a.length());let l=a.y<0?Math.max(0,(850-e.y)/a.y):0;for(;l<o;l+=s){if(Zo.copy(e).addScaledVector(a,l),Zo.y<-97||t.obstructed(Zo.x,Zo.y,Zo.z))return l;if(Zo.y>850&&a.y>=0)break}return o}function Ql(t,e){return!t.shell||e.p.distanceToSquared(t.p)>(t.radius+22)**2?0:(to.position.subVectors(e.p,t.p).applyQuaternion(t.inv),to.velocity.subVectors(e.velocity,t.velocity).applyQuaternion(t.inv),to.jolt=0,t.shell.contact(to),to.jolt&&(e.p.copy(to.position).applyQuaternion(t.q).add(t.p),e.velocity.copy(to.velocity).applyQuaternion(t.q).add(t.velocity)),to.jolt)}function Xl(t,e){const a=t.pilot.p;for(const s of t.vessels)s.death||!s.shell||s.p.distanceToSquared(a)>(s.radius+180)**2||(La.subVectors(a,s.p).applyQuaternion(s.inv),_1.subVectors(e,s.p).applyQuaternion(s.inv),s.shell.clip(La,_1),e.copy(_1).applyQuaternion(s.q).add(s.p));is.subVectors(e,a);const o=hn(t.plan,a,is,1);o<1&&e.copy(a).addScaledVector(is,Math.max(.19,o-.09))}function Yl(t,e){const a=t.pilot.p;ls.origin.copy(a),ls.direction.copy(e);for(const o of t.vessels)if(!(o.death||!o.shell||ls.distanceSqToPoint(o.p)>o.radius**2)&&(La.subVectors(a,o.p).applyQuaternion(o.inv),_1.copy(e).applyQuaternion(o.inv),o.shell.obstruction(La,_1,14e3)<14e3))return!0;return a.y<800&&hn(t.plan,a,e,4e3)<4e3}function Zl(t,e,a){const o=new Wi(.53,1.14,224,10);o.rotateX(-Math.PI/2);const s=[];function l(){const x=new w0({transparent:!0,blending:mt,side:It,depthWrite:!1,forceSinglePass:!0,uniforms:{age:{value:0},noise:{value:e}},vertexShader:`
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
        vec3 threads=texture2D(noise,t*.683+age*.047+.087*coord).rgb;
        float rim=r-1.+.006*flecks.x+.017*(threads.r-.5);
        // Integrate the fine leading edge over a pixel. The slower,
        // incandescent material separates into uneven radial strands.
        float dx=max(.0016,fwidth(r));
        float front=exp(-abs(rim)/dx)*min(1.,.0038/dx);
        float glow=exp(-abs(rim)*42.);
        float behind=max(.0,-rim);
        float trail=exp(-behind*(13.+11.*age))*smoothstep(.0,.026,-rim);
        float shell=abs(rim+.033+.053*age+.008*(eddy.b-.5));
        float striation=smoothstep(.27,.78,threads.z*.7+.58*flecks.r);
        float flare=pow(max(0.,.68*eddy.g+.51*flecks.g),4.);
        vec3 heat=vec3(.24,.713,1.72)*(glow+front*12.)*(.53+.76*striation)
          +vec3(.58,.77,1.23)*exp(-shell*171.)*(.18+striation)
          +vec3(4.49,1.11,.241)*trail*striation*(.37+flare*1.28);
        gl_FragColor=vec4(heat*pow(1.-age,1.43),1.);
      }`}),v=new B0(o,x);return v.renderOrder=5,t.add(v),s.push(v),v}const d=new e0(.87);d.plate([[-.42,-.85],[.43,-.47],[.54,.08],[.13,.84],[-.37,.48]],-.07,.11,8026226),d.beam([-.31,.08,-.87],[-.18,.21,.88],.128,2369329,.22),d.coat(()=>d.beam([-.29,-.08,.14],[.57,-.21,.35],.28,12877888,.07),y0.foil);const p=new d1(d.mesh(new T0,a).geometry,a,720);p.instanceMatrix.setUsage(et),p.frustumCulled=!1,t.add(p);const c=i0(845),r=Array.from({length:139},()=>({dir:F(c(-1,1),c(-1,1),c(-1,1)).normalize().multiplyScalar(c(.21,1.25)),axis:F(c(-1,1),c(-1,1),c(-1,1)).normalize(),r:c(.31,1.17),aspect:c(.36,1.31)})),i=new q0,n=F(),f=new M0,u=F(),h=l();h.scale.setScalar(0),h.frustumCulled=!1;let b=!0;return function(v){p.count=0;let z=0;for(const k of v.waves)if(k.live&&k.p.distanceToSquared(v.pilot.p)<2e4**2){const M=s[z++]??l();M.visible=!0;const A=k.age/k.ttl;M.position.copy(k.p),M.quaternion.copy(k.q),M.rotateZ(.42),M.rotateX(.28),M.scale.setScalar(k.size*(.03+.95*Math.pow(A,.67))),M.material.uniforms.age.value=A}for(b&&!z&&(z=1),b||(h.frustumCulled=!0),b=!1;z<s.length;z++)s[z].visible=!1;for(const k of v.blasts){if(!k.live||k.kind||k.p.distanceToSquared(v.pilot.p)>Jl(k.size)**2)continue;const M=k.age/k.ttl;for(let A=0;A<16&&p.count<720;A++){const R=r[(Math.floor(k.seed*17)+A)%r.length];n.copy(k.p).addScaledVector(R.dir,k.size*(.01+2.23*M)),f.setFromAxisAngle(R.axis,k.age*(R.r*4+1)+k.seed);const S=k.size*.047*R.r*(1-M*M);u.set(S*R.aspect,S,S*(1.65-R.aspect*.54)),p.setMatrixAt(p.count++,i.compose(n,f,u))}}p.visible=p.count>0,p.instanceMatrix.needsUpdate=p.visible}}const Jl=t=>Math.min(12e3,1600+t*16),wo=F(),In=F(),Un=F(),Vt=F(),Vn=F(),e2=F(),t2=F(),{min:k1,max:Jo}=Math,cs=t=>Array.from({length:t},()=>({live:!1,p:F(),velocity:F()})),v0=t=>t&&!t.death&&!t.waiting;class o2{constructor(e){this.plan=e,this.rng=i0(87341),this.time=this.tick=this.index=this.fx=this.fired=this.flash=this.hit=this.streak=this.damage=0,this.shield=100,this.next=this.respawn=this.lost=this.eliminations=this.intercepts=0,this.lastHurt=this.lastKill=-10,this.pulses=cs(620),this.blasts=cs(310),this.waves=cs(12),this.inheritMotion=!0,this.target=null,this.ruptures=[],this.quake=0}burst(e,a,o=0,s=null){const l=this.blasts[this.fx++%this.blasts.length];return l.live=!0,l.size=a,l.kind=o,l.seed=this.rng(0,76),l.p.copy(e),s?l.velocity.copy(s).multiplyScalar(.28):l.velocity.setScalar(0),l.age=0,l.ttl=o?.28:a>80?this.rng(2.5,4.2):this.rng(1.1,2),l}wave(e){const a=this.waves.find(o=>!o.live)??this.waves[0];a.live=!0,a.age=0,a.p.copy(e.p),a.q=e.q,a.ttl=e.type==="carrier"?8.4:e.type==="frigate"?4.6:2.8,a.size=e.type==="carrier"?7100:e.type==="frigate"?1760:613,e.p.distanceTo(this.pilot.p)<a.size*2.7&&(this.quake=1)}destroy(e,a=!1){if(!e.death)if(e.hp=0,e.death=this.time||.001,e===this.pilot?(this.lost++,this.respawn=5,this.flash=0,this.shield=0):(a&&(this.eliminations++,this.lastKill=this.time),e.side&&e.airborne&&!e.surface&&this.intercepts++),e.type==="carrier"||e.type==="frigate"||e.type==="node"||e.type==="special"){const o=e.type==="carrier";this.ruptures.push({a:e,age:0,next:0,delay:o?2.3:e.type==="frigate"?1.15:.4}),e.breaking=!0,this.burst(e.p,o?404:130)}else this.burst(e.p,e.type==="battery"?48:29,0,e.velocity)}explosions(e){this.quake=Math.max(0,this.quake-e*.63);for(const a of[this.blasts,this.waves])for(const o of a)o.live&&((o.age+=e)>o.ttl&&(o.live=!1),o.p.addScaledVector(o.velocity,e));for(let a=this.ruptures.length-1;a>=0;a--){const o=this.ruptures[a],s=o.a,l=s.type==="carrier",d=l?1:s.type==="frigate"?.24:.081;if(o.age+=e,o.age>o.delay){s.breaking=!1,this.wave(s);const p=l?10:14;for(let c=0;c<p;c++){const r=this.rng(-430,430),i=this.rng(-145,190),n=l?((c+this.rng(.14,.86))/p-.5)*3910:this.rng(-1920,1920);Vt.set(r,i,n).multiplyScalar(d).applyQuaternion(s.q).add(s.p),this.burst(Vt,d*this.rng(l?640:490,1060)).velocity.subVectors(Vt,s.p).multiplyScalar(this.rng(.04,.37))}this.burst(s.p,d*1740,1),this.ruptures.splice(a,1)}else o.age>=o.next&&(Vt.set(this.rng(-490,490),this.rng(-213,260),3910*(o.age/o.delay-.5)).multiplyScalar(d).applyQuaternion(s.q).add(s.p),this.burst(Vt,this.rng(210,630)*d),o.next+=l?.158:.045)}}hurt(e,a,o=!1,s=e.p){if(!(!v0(e)||this.time<e.grace)){if(e===this.pilot){if(this.time-this.lastHurt<.29)return;this.lastHurt=this.time,this.damage=.65;const l=k1(this.shield,a);this.shield-=l,a-=l}else o&&(this.hit=.22,this.streak++),e.side&&(e.type==="node"||e.type==="special")&&(o?e.breach=this.time+6:(!e.breach||this.time>e.breach)&&(a=Math.min(a*.16,Math.max(0,e.hp-e.maxHp*.55)))),e.airborne&&this.time<e.field&&(a*=.62),e.airborne&&this.rng()<.26&&(e.breakUntil=this.time+this.rng(.7,1.67));e.hp=Jo(0,e.hp-a),e.hp<=0?this.destroy(e,o):e!==this.pilot&&this.burst(s,e.airborne?9:o?25:13,1)}}select(e){const a=this.pilot,o=e?.origin??a.p,s=e?.direction??Vn.set(0,0,-1).applyQuaternion(a.q);let l=null,d=1/0;for(const p of this.units){if(!p.side||!v0(p))continue;wo.subVectors(p.p,o);const c=wo.dot(s);if(c<0||c>6900)continue;if(p.shell){if(!p.giant){const u=p.type==="node"?67:0;wo.y+=u;const h=wo.dot(s),b=p.radius*.5+Math.min(90,c*.031);if(wo.lengthSq()-h*h<b*b&&c<4180&&c*.74<d){l=p,d=c*.74;continue}}const f=Fn(p,o,t2.copy(s).multiplyScalar(aa).add(p.velocity),1.65);f<1.65&&f*aa<d&&(l=p,d=f*aa);continue}const r=(p.airborne?12:p.radius*.62)+k1(75,c*.038),i=(wo.lengthSq()-c*c)/(r*r);if(i>1||c>3740)continue;const n=i*385+c*.72-(p===this.target?78:0);n<d&&(l=p,d=n)}this.target=l}pulse(e,a,o,s,l=!1){const d=this.pulses[this.index++%this.pulses.length],p=e===this.pilot,c=p?aa:l?1510:Ai;d.live=!0,d.p.copy(a),d.side=e.side,d.owner=e,d.player=p,d.age=0,d.large=l,d.stop=null;const r=e2.copy(s);if(o&&!o.giant){In.subVectors(o.velocity,e.velocity);for(let n=0;n<2;n++)r.copy(s).addScaledVector(In,a.distanceTo(r)/c)}if(!p){const n=r.distanceTo(a)*(l?.037:e.airborne?.023:.027);r.add(wo.set(this.rng(-n,n),this.rng(-n,n),this.rng(-n,n)))}d.velocity.subVectors(r,a).setLength(c).add(e.velocity),d.ttl=l?5.7:p?1.42:1.54;for(const n of this.vessels){if(n===e||!v0(n)||!n.shell)continue;const f=Fn(n,d.p,d.velocity,d.ttl);f<d.ttl&&(d.stop=n,d.ttl=f)}const i=hn(this.plan,d.p,d.velocity,d.ttl);return i<d.ttl&&(d.stop=null,d.ttl=i),d.force=p?22:l?16:e.airborne?4:6,d}release(e){const a=this.pilot,o=this.target;if(this.next=this.time+.172,Un.set(this.fired++%2?5.07:-5.07,-.28,-2).applyQuaternion(a.q).add(a.p),o&&!o.giant)Vt.copy(o.p),o.type==="node"&&(Vt.y+=67);else{const s=e?.direction??Vn.set(0,0,-1).applyQuaternion(a.q);Vt.copy(e?.origin??a.p).addScaledVector(s,o?Math.max(24,o.p.distanceTo(a.p)-o.radius*.36):1630)}this.pulse(a,Un,o,Vt),this.flash=.068}travel(e,a){const o=k1(e.ttl,a);let s=o,l=null;const d=this.bySide[1-e.side];for(let p=0;p<d.length;p++){const c=d[p];if(!v0(c)||c.shell)continue;const r=c.radius*(c.airborne?e.player?1.37:.93:1),i=c.p.x-e.p.x,n=c.p.y-e.p.y,f=c.p.z-e.p.z;if(Math.abs(i)>r+92||Math.abs(n)>r+92||Math.abs(f)>r+92)continue;const u=e.velocity.x-c.velocity.x,h=e.velocity.y-c.velocity.y,b=e.velocity.z-c.velocity.z,x=Jo(0,k1(s,(i*u+n*h+f*b)/Jo(.1,u*u+h*h+b*b)));(i-x*u)**2+(n-x*h)**2+(f-x*b)**2<r*r&&(s=x,l=c)}if(e.p.addScaledVector(e.velocity,s),e.age+=s,e.ttl-=o,l||e.ttl<=0){e.live=!1;const p=l??e.stop;v0(p)&&p.side!==e.side?this.hurt(p,p===this.pilot?e.force*1.41:e.force,e.player,e.p):e.stop&&this.burst(e.p,10,1)}}fight(e,a,o){this.flash=Jo(0,this.flash-e),this.hit=Jo(0,this.hit-e),this.damage=Jo(0,this.damage-e),this.respawn||(this.time-this.lastHurt>5&&(this.shield=k1(100,this.shield+e*7)),(this.tick%4===0||a.firing&&this.time>=this.next)&&this.select(o),a.firing&&this.time>=this.next&&this.release(o));for(const s of this.pulses)s.live&&this.travel(s,e);this.explosions(e)}}const Xt=[[-6.15,.492,.389,.512],[-5.72,.716,.436,.851],[-5.19,.828,.491,1.277],[-4.63,.919,.531,1.703],[-4.2,.972,.571,1.949],[-3.88,.996,.591,2.067],[-3.46,1.018,.598,2.128],[-2.871,1.019,.625,2.141],[-2.341,.982,.648,2.049],[-1.849,.928,.671,1.862],[-1.26,.855,.674,1.545],[-.954,.749,.661,1.261]],Is=Xt.length-1,Us=t=>Xt[t+1][0]-Xt[t][0],ha=(t,e)=>(Xt[t+1][e]-Xt[t][e])/Us(t);function _n(t,e){if(!t)return ha(0,e);if(t===Is)return ha(Is-1,e);const a=ha(t-1,e),o=ha(t,e);return a*o<=0?0:2*a*o/(a+o)}function a2(t){let e=0;for(;e<Is-1&&t>Xt[e+1][0];)e++;const a=(t-Xt[e][0])/Us(e);return Xt[e].map((o,s)=>o+(Xt[e+1][s]-o)*a*a*(3-2*a)+a*(1-a)*Us(e)*((1-a)*_n(e,s)-a*_n(e+1,s)))}const Nn=n0.smoothstep;function _t(t,e,a=0){const[,o,s,l]=a2(t),d=Math.cos(e),p=Math.sin(e);return F((o+a)*d*Math.pow(1.012/(d*d+.012),.053),s+(l-s+a)*p*Math.pow(1.024/(p*p+.024),.101),t)}const he=(t,e)=>Array.from({length:t+1},(a,o)=>e(o/t,o)),Be=1842461,ne=3289907,gt=7103318,fs=10985104,e1=8947323,z1=13223093;function s2(){return Ft(1024,256,t=>{t.fillStyle="#272624",t.fillRect(8,16,98,225),t.fillStyle="#ebe4cf",t.font="bold 59px Helvetica Neue, Arial",t.fillText("7",38,117),t.fillRect(33,146,48,9),t.fillRect(33,163,48,9),t.fillStyle="#262626",t.font="600 56px Helvetica Neue, Arial",t.fillText("CANOPY   RELEASE",136,68),t.font="500 37px Helvetica Neue, Arial",t.fillText("PUSH   TO   UNLOCK",139,138),t.fillText("LIFT   HANDLE   FULLY",139,184),t.fillRect(137,218,572,6),t.beginPath(),t.moveTo(750,86);for(const[a,o]of[[893,86],[893,34],[1010,125],[893,217],[893,168],[750,168]])t.lineTo(a,o);t.closePath(),t.fill();const e=i0(147);for(let a=0;a<1470;a++)t.clearRect(e(0,1024),e(0,242),e(1,8),e(1,4))})}function n2(t,e){const a=new T0,o=new e0(4.8),s=new e0(2.3),l=new e0;t.add(a);const d=he(66,h=>he(64,b=>_t(-6.15+h*5.196,b*Math.PI)));s.surface(d,16777215,!1,!1);const p=(h,b,x)=>{const v=(z,k,M,A)=>o.beam(h.clone().addScaledVector(b,z).toArray(),h.clone().addScaledVector(b,k).toArray(),M,A,M,8);v(-.005,.0012,x,ne),v(.0011,.003,x*.76,e1)};function c(h,b,x,v,z){const k=[-.013,.007,.012,.009,.014,x*.86,x,x,x*.81,.013,.009,.011,.006,-.014],M=[-1,-.985,-.928,-.839,-.8,-.715,-.64,.64,.715,.8,.84,.937,.987,1],A=[ne,Be,gt,Be,e1,v,v,v,fs,Be,gt,Be,ne],R=M.map((S,y)=>he(60,m=>{const g=m*Math.PI;return _t(h(g)+S*b,g,k[y])}));if(o.surface(R,S=>A[S],!1,!1,.975),z)for(let S=7;S<=53;S+=2){const y=S*Math.PI/60;for(const m of[-1,1]){const g=h(y)+m*b*.477,w=_t(g,y,x),T=w.clone().sub(_t(g,y,0)).normalize();p(w,T,.0092)}}}c(h=>-3.791-.121*Math.sin(h),.087,.029,3289910,!0),c(h=>-2.453+.21*Math.sin(h),.115,.047,7697258,!0),c(()=>-6.096,.052,.019,ne,!1),c(()=>-1.02,.06,.026,ne,!1);const r=he(18,(h,b)=>he(48,x=>{const v=x*Math.PI,z=-2.404+.21*Math.sin(v);return _t(n0.lerp(z,-.989,h),v,b===12?.018:.025)}));o.surface(r,(h,b)=>h===11?ne:h===12?e1:b<9||b>38?gt:b===9||b===38?ne:z1,!1,!1);const i=he(40,h=>{const b=(1-h)*Math.PI;return _t(-2.453+.21*Math.sin(b),b,-.045)});o.surface([i,i.map(h=>h.clone().add(F(0,0,.065)))],ne,!1,!1);const n=[.046,.008,-.029,-.066].map((h,b)=>he(46,x=>{const v=(1-x)*Math.PI;return _t(-2.453+.21*Math.sin(v)-[.087,.102,.082,.054][b],v,h)}));o.surface(n,h=>[gt,Be,ne][h],!1,!1,.965),o.face(i.map(h=>h.clone().add(F(0,0,.061))),3618868);for(const[h,b,x]of[[-.036,.037,ne],[-.078,.014,gt],[-.095,.007,Be]])o.hose(he(27,v=>{const z=v*Math.PI;return _t(-2.474+.197*Math.sin(z),z,h).toArray()}),b,x,10,42);for(const h of[-1,1]){o.at(.331*h,1.925,-2.309,[.193,0,-.438*h],()=>{o.barrel(0,0,[[-.091,.037],[-.08,.047],[-.031,.049],[-.021,.066],[.081,.075]],m=>m===0?gt:m===2?Be:e1,14,!0);for(const m of[-.054,.054])o.tube(m,0,-.024,.007,.014,fs,8)});const b=he(12,m=>[h*(.49+.13*m),1.789-.111*m,-2.41+.141*m]);o.hose(b,.016,ne,8,14);for(let m=0;m<4;m++){const[g,w,T]=b[1+m*3];o.tube(g,w,T-.01,.011,.015,m===1?gt:e1,10)}const x=m=>h>0?m:Math.PI-m,v=m=>.252+.039*Nn(m,-5.95,-4.08)+.083*Nn(m,-3.65,-2.18),z=(m,g,w)=>_t(m,x(v(m)+g),w),k=[[-.455,-.038],[-.377,.034],[-.23,.079],[-.13,.083],[-.082,.079],[-.078,.076],[-.073,.083],[-.031,.078],[.004,.063],[.018,.038],[.025,.032],[.028,.021],[.04,.018],[.047,.008],[.049,-.014]],M=[gt,fs,z1,z1,ne,ne,z1,z1,e1,ne,gt,Be,ne,Be],A=he(62,m=>{const g=-6.087+m*5.088,w=k.map(([T,C])=>z(g,T,C));return h>0?w:w.reverse()});o.surface(A,(m,g)=>M[h>0?g:M.length-1-g],!1,!1,.982);for(let m=0;m<48;m++){const g=-5.657+m*.09,w=z(g,-.043,.081),T=F(h,.285,0).normalize();p(w,T,.0074)}const R=(m,g,w,T,C,P)=>{const q=he(6,I=>{const U=m+(g-m)*I,j=he(3,V=>z(U,w+(T-w)*V,C));return h>0?j:j.reverse()});o.surface(q,P,!1,!1)};R(-2.991,-2.763,-.182,-.098,.085,ne),R(-2.98,-2.774,-.176,-.104,.087,gt),R(-2.95,-2.787,-.163,-.117,.091,Be),R(-2.942,-2.812,-.15,-.123,.095,13208630);const S=h<0?-3.508:-2.74,y=he(12,m=>he(5,g=>z(S+m*.49,-.181+.081*(h>0?g:1-g),.087)));l.surface(y,16777215,!1,!1,.9,(m,g)=>[h<0?m/12:1-m/12,h<0?1-g/5:g/5])}const f=he(29,h=>he(38,b=>{const x=1-2*b,v=1-x*x,z=-5.978+1.741*h+.097*(1-v)*h,k=.494+.247*h,M=.466+.605*h+h*v*.094-(1-v)*(.031+.206*h),A=.011*Math.sin(17*b+3*h)*Math.sin(38*b-7*h)+.008*Math.sin(61*b+1.73*h);return F(k*x,M+Math.sin(Math.PI*h)*(A-.053),z)}));o.surface(f,(h,b)=>h===3||b===5||b===32?4671040:2566185,!1,!1);for(let h of[6,31,19])o.hose(f.map(b=>b[h].toArray()),.009,Be,6,29);for(const h of[-1,1])o.at(.39*h,.866,-4.759,[-.304,.115*h,-.146*h],()=>{o.box(0,0,0,.219,.031,.319,ne),o.box(0,.019,0,.188,.011,.296,Be);for(let b=0;b<11;b++)o.box(0,.026,-.125+b*.025,.17,.007,.009,6710627,[-.259,0,0])});o.mesh(a,e.rubber),l.mesh(a,e.label(s2(),!0),!1);const u=s.mesh(a,e.glass,!1);return u.renderOrder=80,{canopy:a,windshield:u}}function r2(t,e){const a=[],o=[],s=[],l=[],d=[],p=[],c=F(0,0,1);function r(h,b,x,v,z,k,M,A,R){const S=F(v,z,k).normalize(),y=new M0().setFromUnitVectors(c,S);t.at(h,b,x,y,()=>{t.barrel(0,0,[[-.19,.113],[-.071,.151],[-.022,.14],[.006,.116],[.006,.084],[-.041,.073]],g=>[8881012,5592150,10457974,3223858,1119516][g],14),t.tube(0,0,-.04,.078,.009,1513241,12)});const m=a.length/3;for(const[g,w]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(h,b,x),o.push(...S.toArray()),s.push(g,w),d.push(0);l.push(m,m+1,m+2,m,m+2,m+3),p.push({kind:M,s:A,lever:R})}for(const h of[-1,1])r(8.87*h,-.293,2.77,.15*h,1,0,"lift",1,h),r(8.87*h,-.931,2.77,.15*h,-1,0,"lift",-1,h),r(9.181*h,-.562,3.197,h,0,.066,"yaw",h,1),r(h*1.323,.325,-5.96,h,.14,-.28,"yaw",h,-1),r(h*.576,.341,-6.381,0,1,-.043,"pitch",1,-1),r(h*.576,-.518,-6.381,0,-1,-.043,"pitch",-1,-1),r(h*3.458,.798,2.02,0,1,0,"pitch",1,1),r(h*3.458,-.658,2.02,0,-1,0,"pitch",-1,1),r(h*2.216,.824,-3.935,h*.53,.27,-1,"retro",h,0);const i=new De,n=new R0(d,1).setUsage(et);i.setAttribute("position",new R0(a,3)),i.setAttribute("axis",new R0(o,3)),i.setAttribute("uv",new R0(s,2)),i.setAttribute("force",n),i.setIndex(l);const f=new w0({transparent:!0,depthWrite:!1,blending:mt,side:It,vertexShader:`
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
    }`}),u=new B0(i,f);return u.frustumCulled=!1,e.add(u),(h,b)=>{let x=!1;const v=h.angular,z=h.vector;for(let k=0;k<p.length;k++){const{kind:M,s:A,lever:R}=p[k],S=M==="lift"?-A*(z.y+v.z*R):M==="pitch"?-A*(z.y-v.x*R):M==="yaw"?-A*(z.x+v.y*R):z.z*2.3,y=n0.clamp(S-.041,0,1)*(.911+.086*Math.sin(61*b+k));y>.001&&(x=!0),n.array.fill(y,k*4,k*4+4)}u.visible=x,x&&(n.needsUpdate=!0)}}const le=15065039,fe=11183774,A0=2632497,ce=1119516,g0=6382955,xe=11184284,Wt=11940887,Bn=14701092,Lo=15114310,i2=10844232;function l2(t){return Ft(512,256,e=>{e.fillStyle="white",e.font="900 232px Helvetica Neue, Arial, sans-serif",e.fillText(t,5,209,370);for(let o=0;o<3;o++)e.fillRect(342+o*32,55,13,153);e.clearRect(0,112,470,9);const a=i0(6);for(let o=0;o<1600;o++)e.clearRect(a(0,512),a(0,240),a(1,5),a(1,4))})}const Vs=t=>-4.77+.963*(t-1.901)+.069*Math.pow(t-5.5,2),Ur=t=>2.675+.143*t+.38*Math.sin((t-1)*.58),c2=t=>-.096*(t-3)+.088*Math.max(0,t-7.2)**2;function n1(t,e,a=1){const o=n0.clamp((e-Vs(t))/(Ur(t)-Vs(t)),0,1),s=1.07-.072*t,l=(.026+1.56*Math.sqrt(o)*(1-o)+o*.052)*s;return c2(t)+.15*s*Math.sin(o*Math.PI)+l*a*.61-.213*s}function f2(t,e,a,o,s,l,d){const p=i0(417+t),c=(k,M,A=0)=>{const R=n(k,M);return[t*k,R+A,M]},r=Vs,i=Ur,n=n1,f=[0,.012,.055,.144,.3,.56,.76,.933,1],u=[1.356,1.99,2.79,3.18,3.76,4.3,4.95,5.112,5.26,5.98,6.44,6.51,6.7,7.22,7.89,8.31,8.82,9.015],h=[A0,fe,le,le,le,le,fe,le,Wt,Wt,le,Bn,le,le,le,fe,A0],b=u.map(k=>{const M=(y,m)=>{const g=n0.lerp(r(k),i(k),y);return F(t*k,n(k,g,m),g)},A=f.map(y=>M(y,1)),R=f.slice().reverse().map(y=>M(y,-1)),S=A.concat(R);return t>0?S:S.reverse()});e.surface(b,(k,M)=>{if(M<0||M===8||M===17)return ce;const A=Math.min(M,16-M);return A===0?A0:A===1?k%5===0?Lo:g0:A===7&&k%3===0?g0:h[k]});const x=[3.61,4.55,5.23,6.51,7.71,8.68];for(let k=0;k<x.length-1;k++){const M=x[k]+.021,A=x[k+1]-.023,R=[M,M+.046,A-.068,A].map((m,g)=>{const w=i(m)+.038,T=n(m,w)-.046,C=.958-.071*(m-4)+(k===2?.26:0)+(g===3?-.12:0),P=[[0,.049],[.099,.117],[.28,.09],[.87,-.024],[1,-.066],[1,-.114],[.26,-.108],[0,-.031]];return(t<0?P.reverse():P).map(([q,I])=>F(t*m,T+I-.077*q,w+q*C))});e.surface(R,(m,g)=>g===4||g===-1?ce:m===1?k===2?Wt:k===4?g0:fe:A0);const S=M+.081,y=i(S);a.beam(c(S,y-.74,.062),c(S,y+.53,-.038),.127,ce,.086),a.beam(c(S,y-.54,.111),c(S,y+.193,.014),.088,xe,.07,8),a.beam(c(S,y-.48,.112),c(S,y-.12,.059),.121,g0,.08,8);for(let m=0;m<6;m++){const g=A-.15-.058*m;a.beam(c(g,i(g)-.213,.028),c(g,i(g)-.074,.024),.035,m===0?xe:ce,.027)}}for(let k=3;k<u.length-1;k++){const M=u[k],A=r(M);for(const m of[.064,.32,.778]){const g=n0.lerp(A,i(M),m);a.beam(c(M,g-.066,.02),c(M,g+.029,.024),.039,ce,.02)}if(u[k+1]-M<.21)continue;const R=u[k+1]-.01,S=m=>c(m,r(m)+.026*(i(m)-r(m)),.012);a.beam(S(M+.011),S(R),.067,k===9?Bn:xe,.037);const y=S(M+.112);a.tube(y[0],y[1]+.021,y[2]+.012,.029,.032,ce,6,[Math.PI/2,0,0])}for(let k=0;k<2;k++){const M=3.815+k*.649,A=-.431+.45*k,R=n(M,A);Ve(a,e)(t*M,R,A,[.052,0,-t*.135],()=>{e.fair([[-1.21,.07,-.22,.017],[-.792,.282,-.184,.107],[.77,.28,-.178,.088],[1.25,.105,-.22,-.017]],ce,.55,12,1);for(let S=0;S<13;S++)a.box(0,.129-S*.003,-.645+.107*S,.477,.046,.054,S%4?g0:fe,[.51,0,0]);for(const S of[-1,1])a.tube(S*.245,.079,0,.031,1.47,k===0?g0:xe,7)})}for(let k=0;k<3;k++){const M=4.87+k*.08,A=Array.from({length:7},(R,S)=>c(M,-.68+S*.61,.033));a.hose(A,k===1?.027:.034,k===1?Lo:g0,6,7)}for(let k=0;k<24;k++){const M=p(3.56,8.4),A=n0.lerp(r(M),i(M),p(.19,.87));a.beam(c(M,A,.009),c(M,A+p(.061,.27),.012),p(.012,.067),p()>.51?A0:fe,.013)}const v=8.85*t,z=n(8.85,2.67)-.086;e.fair([[-.091,.046,z-.111,z+.034,0,v-t*.16],[1.86,.219,z-.275,z+.193,0,v-t*.053],[2.735,.328,z-.312,z+.321,0,v],[3.541,.32,z-.252,z+.302,0,v],[4.286,.189,z-.078,z+.22,0,v],[4.494,.126,z-.04,z+.167,0,v]],(k,M)=>k===0?fe:k===2&&M===2?Wt:k===3?A0:g0,.86,20),a.tube(v-t*.141,z-.037,.422,.062,2.693,A0),a.tube(v-t*.141,z-.037,-.931,.079,.279,xe),a.tube(v-t*.141,z-.037,-1.52,.029,1.19,g0,8);for(let k=0;k<4;k++)a.tube(v,z+.065,4.018+k*.116,.224-k*.022,.074,ce,12);if(o.tube(v,z+.065,4.503,.066,.027,a0(t<0?16723211:4781505,5),12),o.box(v+t*.306,z+.08,3.063,.047,.044,.293,a0(t<0?16724231:5828294,3)),t>0){const k=new e0,M=6.798,A=1.46;for(let R=0;R<8;R++)for(let S=0;S<5;S++){const y=[[S/5,R/8],[(S+1)/5,R/8],[(S+1)/5,(R+1)/8],[S/5,(R+1)/8]];k.face(y.map(([m,g])=>F(...c(M+A*m,2.883-g*.767,.018))),ce,y)}k.mesh(s,l.label(d,!0),!1)}else for(let k=0;k<3;k++){const M=7.08+.294*k;for(let A=0;A<7;A++)a.beam(c(M+.042*A,1.99+.12*A,.012),c(M+.042*A+.042,2.115+.12*A,.012),.146,ce,.014)}e.fair([[-2.15,.079,-.03,.23,0,3.11*t],[-.139,.35,-.089,.69,0,3.25*t],[1.687,.385,-.194,.795,0,3.448*t],[3.752,.202,-.211,.57,0,3.69*t],[4.439,.078,-.178,.069,0,3.819*t]],(k,M)=>M===2?fe:M===4?g0:le,.78,16),Ve(e,a,o)(3.411*t,.358,1.267,[0,0,-t*.578],()=>{const k=[[-.139,-1.406,3.93,.164],[.48,-.884,3.52,.151],[1.461,.378,2.712,.114],[1.558,.509,2.614,.109],[2.18,1.291,2.11,.081],[2.596,1.897,1.643,.074],[2.737,2.161,1.314,.061],[2.773,2.229,1.24,.049]],M=k.map(([A,R,S,y])=>[[0,0],[-.77,.036],[-1,.245],[-.871,.74],[-.16,1],[.16,1],[.871,.74],[1,.245],[.77,.036]].map(([m,g])=>F(m*y,A,R+g*S)));e.surface(M,(A,R)=>R===4||R===0||R===8?A0:R===3||R===5?g0:[g0,le,A0,Wt,le,fe,ce][A]);for(let A=0;A<k.length-1;A++)for(const R of[-1,1]){const S=([y,m,g,w])=>[R*w*.86,y,m+g*.731];a.beam(S(k[A]),S(k[A+1]),.029,A0)}a.tube(0,2.762,2.937,.055,1.28,g0,8),o.tube(0,2.762,3.598,.047,.062,a0(16731931,5),8)})}function d2(t,e,a,o){const s=Ve(e,a,o);s(2.12*t,.322,0,[0,0,0],()=>{a.barrel(0,0,[[-5.75,.126],[-3.7,.64],[-2.53,.798],[1.84,.937],[3.97,.932]],A0,24),e.fair([[-6.61,.072,.01,.234,.27,-t*.75],[-4.07,.57,-.412,.618,.42,-t*.31],[-2.66,.821,-.622,.856,.32,-t*.103],[-1.8,.82,-.637,.91,.27,0]],(l,d)=>d===2?le:d===4||d===0?Wt:fe),a.barrel(0,0,[[-2.19,.86],[-1.67,.986],[.09,1.021]],(l,d)=>d%4===1?g0:A0,24);for(let l=0;l<12;l++){const d=l*Y/12;s(0,0,0,[0,0,d],()=>{a.tube(0,.981,-.907,.071,1.66,l%3?xe:g0,8),a.box(.17,.968,-.773,.083,.083,1.4,g0)})}for(let l=0;l<6;l++)a.barrel(0,0,[[-1.69+l*.292,1.044],[-1.631+l*.292,1.044]],l%2?g0:A0,24,!1);e.barrel(0,0,[[-.03,1.025],[.168,1.122],[.643,1.122],[.666,1.111],[.92,1.11],[.94,1.09],[2.254,1.08],[2.39,.987]],(l,d)=>l===1||l===3?Wt:l<0||d<0?A0:d%6===0?fe:le,24);for(let l=0;l<8;l++)s(0,0,0,[0,0,Y*l/8],()=>{a.box(0,1.087,1.522,.067,.043,1.43,g0),a.box(.166,1.054,1.986,.11,.078,.4,ce)});a.barrel(0,0,[[2.39,1],[2.48,1.095],[2.66,1.091],[2.752,.94],[3.29,.91],[3.66,.938],[3.81,1.053],[4.052,1.087],[4.174,1.046],[4.22,.918],[4.189,.799]],(l,d)=>[xe,g0,A0,ce,A0,g0,d%4?g0:fe,xe,g0,ce][l],32);for(let l=0;l<20;l++)s(0,0,0,[0,0,Y*l/20],()=>{a.box(0,.971,3.219,.143,.147,1.173,l%3?A0:fe,[0,0,-.1]),a.tube(.073,1.023,3.213,.036,1.103,l%4?xe:Lo,7),a.box(.043,1.051,3.913,.167,.088,.34,l%4?g0:le),a.box(-.039,1.084,2.556,.087,.067,.142,xe),l%3===0&&a.hose([[-.02,1.05,2.611],[-.12,1.09,2.825],[-.17,1.025,3.371],[-.067,1.112,3.71],[0,1.056,3.87]],.039,l%2?9723951:g0,6,8),l%2===0&&o.box(.181,.946,3.521,.029,.034,.232,a0(16746300,2.31))});for(let l=0;l<3;l++)a.tube(0,0,2.934+l*.249,.973,.043,l===2?xe:g0,28)})}function u2(t,e,a){const o=new T0;o.position.set(2.12*a,.322,4.026),t.add(o);const s=new e0(2.89),l=new e0;s.barrel(0,0,[[-.13,.922],[.441,.948],[1.083,.804],[1.108,.739],[.746,.625]],A0,40);for(let d=0;d<20;d++){const p=d*Y/20;s.at(0,0,0,[0,0,p],()=>{const c=[[0,.987,.147],[.269,1.052,.161],[.582,.963,.144],[1.018,.861,.119],[1.14,.814,.09]].map(([r,i,n])=>[F(n,i-.054,r),F(n-.014,i,r),F(0,i+.026,r),F(-n+.014,i,r),F(-n,i-.054,r),F(-n,i-.114,r),F(n,i-.114,r)]);s.skin(c,(r,i)=>i===1||i===2?r===3?9995113:d%4?5066838:7763577:i===-1?xe:A0),s.box(.083,.995,.283,.055,.097,.172,xe),s.beam([-.02,1.035,.28],[-.02,.913,.918],.041,d%3?g0:12948830,.04,6)})}return Ra(l,0,0,1.105,.756,.676,!0),s.mesh(o,e.bell),l.mesh(o,e.arc,!1),o}function h2(t,e,a,o,s,l){const d=Ft(128,128,c=>{const r=c.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"white"),r.addColorStop(.24,"#ffffff90"),r.addColorStop(.52,"#ffffff24"),r.addColorStop(1,"#ffffff00"),c.fillStyle=r,c.fillRect(0,0,128,128)}),p=new Ki(new Gi({map:d,color:l,blending:mt,depthWrite:!1}));return p.position.set(e,a,o),p.scale.set(s,s,1),t.add(p),p}function p2(t,e){const a=new e0(6.4),o=new e0(4.3),s=new e0,l=l2("07");a.fair([[-10.22,.18,-.29,-.083,.22],[-8.74,.54,-.398,.184],[-6.12,.986,-.586,.423],[-3.6,1.26,-.77,.628],[-1.63,1.366,-.872,.776],[1.19,1.34,-.957,.785],[3.396,1.24,-.767,.526],[4.67,.941,-.542,.305],[4.91,.74,-.41,.2]],(n,f)=>(n===2||n===3)&&f===2?null:n===0?A0:f===4||f===0?Wt:f===2?le:f===6?g0:fe),a.box(0,.118,-3.73,1.83,.176,4.67,ce);for(const n of[-1,1])a.fair([[-6.132,.067,.187,.449,0,n*.541],[-4.711,.185,.222,.61,0,n*.693],[-3.517,.223,.224,.662,0,n*.805],[-1.614,.298,.24,.782,0,n*.814]],fe,.62,12);a.box(0,.449,-1.755,1.656,.577,.287,A0),a.fair([[-2.13,.829,.36,1.21],[-.36,.846,.532,1.314],[.76,.72,.511,1.01],[2.52,.588,.34,.844],[4.04,.476,.247,.53]],(n,f)=>f===2?le:f%2?fe:A0),a.fair([[-9.31,.074,.067,.083],[-6.09,.162,.415,.488],[-5.5,.18,.453,.541]],Wt);for(let n=0;n<14;n++){const f=n/14;o.box(0,1.063-.242*f,1.012+1.81*f,.73-.14*f,.058,.093,n%4?A0:g0,[.31,0,0])}const d=[],p=[];for(const n of[-1,1]){f2(n,a,o,s,t,e,l),d2(n,a,o,s);const f=u2(t,e,n);p.push(f),d.push(h2(f,0,0,1.2,3.55,4954349));for(let u=0;u<7;u++){const h=2.69+u*.209,b=.826-(h-2.69)*.19;o.box(.512*n,b,h,.173,.066,.097,u%3===1?xe:A0,[.19,0,0]),o.box(.376*n,b+.018,h,.021,.059,.202,g0,[.19,0,0])}for(let u=0;u<4;u++){const h=(.664+.079*u)*n;o.beam([h,1.019,-1.32],[h,.843,2.93],.043,u===2?Lo:A0,.052,7),o.beam([h,.843,2.93],[h,.337,4.01],.043,u===2?Lo:g0,.052,7)}o.box(.414*n,-.14,4.731,.744,.453,.6,ce);for(let u=0;u<4;u++)s.box((.194+u*.147)*n,-.131,5.04,.078,.144,.024,a0(16761982,u===0?1.7:.52));for(let u=0;u<3;u++){const h=.82+u*.127;o.tube(h*n,.907-u*.083,1.522,.063,3.929,u===1?Lo:g0,8);for(let b=0;b<5;b++)o.tube(h*n,.907-u*.083,.133+b*.687,.089,.153,A0,8)}o.tube(.954*n,.412,-5.05,.091,2.81,g0),o.tube(.954*n,.412,-6.73,.054,1.5,A0,8);for(let u=0;u<3;u++)o.box(n*.938,.52,-5.67+u*.22,.216,.12,.095,xe)}for(const n of[-1,1]){const f=n===1?0:.149;for(let u=0;u<(n===1?3:2);u++){const h=.029*u;o.hose([[n*.814,.756+h,-.026],[n*1.038,.944+h,.602],[n*1.072,1.046+h,1.161+f],[n*1.199,.901+h,1.981],[n*.946,.802+h,2.813],[n*.684,.678+h,3.274],[n*.516,.504+h,3.94]],.027,u===0?i2:u===1?A0:g0,6,15)}for(const u of[1.12,1.82,2.88,3.07])o.box(n*(u>2?.834:1.054),u>2?.86:1.04,u,.198,.08,.05,fe,[.17,0,n*.17]);for(let u=0;u<4;u++){const h=1.16+u*.235,b=n*(2.21+u*.023);o.box(b,1.422-.009*u,h,.094,.037,.151,u===2?Lo:ce,[0,0,-.11*n]),o.box(b,1.443-.009*u,h+.045,.06,.013,.036,xe)}}const{canopy:c,windshield:r}=n2(t,e),i=r2(o,t);return a.mesh(t,e.enamel),o.mesh(t,e.iron),s.mesh(t,e.lights,!1),{canopy:c,windshield:r,jets:d,outlets:p,verniers:i}}const m2=F();function x2(t){const e=t.getAttribute("position"),a=t.index.array,o=Array.from({length:9},()=>({bounds:new wr,indices:[]})),s=F();for(let l=0;l<a.length;l+=3){const d=a[l],p=a[l+1],c=a[l+2],r=e.getZ(d),i=e.getZ(p),n=e.getZ(c),u=Math.max(r,i,n)-Math.min(r,i,n)>530?8:Math.max(0,Math.min(7,Math.floor(((r+i+n)/3+2620)/655))),{bounds:h,indices:b}=o[u];b.push(d,p,c),h.expandByPoint(s.fromBufferAttribute(e,d)),h.expandByPoint(s.fromBufferAttribute(e,p)),h.expandByPoint(s.fromBufferAttribute(e,c))}return o.filter(l=>l.indices.length).map(({bounds:l,indices:d})=>{const p=new De;for(const c of Object.keys(t.attributes))p.setAttribute(c,t.attributes[c]);return p.setIndex(d),p.boundingBox=l,p.boundingSphere=l.getBoundingSphere(new Ba),p})}function v2(t){const e=new DataView(t),a=new Zs,o={};let s=0;for(const l of Wl()){const{type:d,side:p,fine:c}=l,r=Kl(l,a),i=e.getUint32(s,!0);if(i!==r.attributes.position.count)throw Error("Rebake defense lighting for "+d);s+=4,r.setAttribute("access",new u1(new Uint8Array(t,s,i),1,!0)),s+=i,Fs(d)&&(r.setAttribute("returnLight",new u1(new Uint8Array(t,s,i*3),3,!0)),s+=3*i);const n=o[d+p]??={type:d,side:p};n[c?"near":"far"]=r,c&&Fs(d)&&(n.shell=Gl(r))}return o}function b2(t,e,a,o,s,l,d,p,c){const r=Array.from({length:6},()=>new Wo),i=Math.min(o.shadowSize,2048),n=new Map,f=As(i,3270,13900,s),u={...a.shared,altitude:c.altitude,planetUp:c.planetUp,bursts:{value:r},silhouette:{value:f.map},fleetLight:{value:new q0},pitch:{value:1/i},shadowPixel:{value:2.91}},h=Ti(e,s,t,d,u),b=sa(u,!0),x=sa(u),v=sa(u,!1,!0),z=new T0;t.add(z);const k=new e0(5);for(const $ of[-1,1])we(k,0,$*4.45,0,1.41,1.21);for(let $=0;$<k.p.length;$+=3){const K=Math.abs(k.p[$]),G=k.p[$+2];k.p[$+1]+=n1(K,G)+.032,m2.set(-(n1(K+.01,G)-n1(K-.01,G))*50*Math.sign(k.p[$]),1,-(n1(K,G+.01)-n1(K,G-.01))*50).normalize().toArray(k.n,$)}const M=k.mesh(p,x,!1),A=new d1($l(x),x,6);A.frustumCulled=!1,A.instanceMatrix.setUsage(et),z.add(A);const R=[A],S={};let y=0;for(const[$,K]of Object.entries(l)){if(Fs(K.type))continue;const G=[],W=["mount","battery"].includes(K.type);for(const B of W?[!0]:[!1,!0]){const Z=B?K.near:K.far,t0=new d1(Z,W||!B?x:v,156);B&&!W&&(h.add(t0),t0.userData.tile=y++),t0.instanceMatrix.setUsage(et),t0.frustumCulled=!1,z.add(t0),G.push(t0),R.push(t0)}S[$]=G}const m=[],g=new q0,w=F(1,1,1),T=F(),C=F(),P=Ri(),q=Ci(t,a.noise.value,[],c.cumulus,e),I=Zl(t,a.noise.value,x),U=[];function j($){const K=$.type+$.side,G=l[K];let W=b;if($.giant||$.type==="special"){const p0=K+":"+$.q.toArray().join(",");let H=n.get(p0);if(!H){const o0=$.type==="carrier"?2750:$.type==="frigate"?713:$.radius,u0=Math.min(i,$.type==="carrier"?2048:$.type==="frigate"?1536:1024),P0=As(u0,o0,5*o0,s),ve=new B0(G.near,b);ve.castShadow=!0;const H0=new T0;H0.add(ve),P0.draw(e,H0,F(),d.clone().applyQuaternion($.inv)),H={map:P0,res:u0,width:o0},n.set(p0,H)}const{map:X,res:Q,width:J}=H;W=sa({...u,silhouette:{value:X.map},fleetLight:{value:new q0},formationDepth:u.silhouette,formationLight:u.fleetLight,formationPitch:u.pitch,pitch:{value:1/Q},shadowPixel:{value:1.87*J/Q}},!0),$.type==="carrier"&&(W.defines.CARRIER_BAY=1),W.defines.FORMATION=1,W.userData.shadow=X.matrix}const B=new T0,Z=new T0,t0=$.type==="carrier"?G.sections??=x2(G.near):[G.near];for(const p0 of t0){const H=new B0(p0,W);H.castShadow=!0,Z.add(H)}const s0=new B0(G.far??G.near,W);s0.castShadow=!0,B.add(Z,s0),z.add(B),U.push({m:B,a:$,fine:Z,coarse:s0,material:W})}function V(){for(const{m:$,material:K}of U)z.remove($),K!==b&&K.dispose();U.length=0}const N=new T0,D=[];function L($){let K=0;for(const{a:G,coarse:W}of U){if(G.death||$.distanceToSquared(G.p)>(G.radius+5310)**2)continue;let B=D[K++];B||(B=new B0(W.geometry,b),D.push(B),B.castShadow=!0,N.add(B)),B.geometry=W.geometry,B.position.copy(G.p),B.quaternion.copy(G.q),B.visible=!0}for(;K<D.length;K++)D[K].visible=!1;f.draw(e,N,$,d)}const E=F(1e5,0,0);let _=-1;function O($,K){M.visible=!0;const G=$.pilot.p;for(;U.length<$.vessels.length;)j($.vessels[U.length]);P.set(K,t);for(const{m:B,a:Z,fine:t0,coarse:s0,material:p0}of U){const H=G.distanceTo(Z.p);if(B.visible=(!Z.death||Z.breaking)&&H<21500,!B.visible)continue;const X=Z.type==="carrier"?4050:Z.type==="frigate"?2200:1550;t0.visible=H<X,s0.visible=!t0.visible,B.position.copy(Z.p),B.quaternion.copy(Z.q),B.updateWorldMatrix(!0,!1),p0.userData.shadow&&p0.uniforms.fleetLight.value.copy(B.matrixWorld).invert().premultiply(p0.userData.shadow)}(Math.abs($.time-_)>.23||E.distanceToSquared(G)>365**2)&&(_=$.time,L(E.copy(G))),u.fleetLight.value.copy(t.matrixWorld).invert().premultiply(f.matrix);for(const B of R)B.count=0;h.begin();const W=Math.min(542,148*K.projectionMatrix.elements[5])**2;for(const B of $.units){if(B===$.pilot||!v0(B)||!B.airborne&&B.type!=="battery")continue;const Z=G.distanceToSquared(B.p);if(Z>10400**2)continue;const t0=!!B.airborne&&Z<W&&P.visible(B.p),s0=S[B.type+B.side][Number(t0)];if(t0&&h.assign(B,s0.count,s0.userData.tile),s0.setMatrixAt(s0.count++,g.compose(B.p,B.q,w)),B.takeoff!=null&&Z<1510**2){const p0=1-n0.smoothstep($.time-B.takeoff,6.63,8.35);p0>0&&A.setMatrixAt(A.count++,g.compose(B.p,B.q,T.set(1,p0,1)))}}for(const B of $.guns){if(B.parent.death||G.distanceToSquared(B.p)>5200**2)continue;const Z=S["mount"+B.parent.side][0];Z.setMatrixAt(Z.count++,g.compose(B.p,B.q,T.setScalar(B.scale)))}for(const B of R)B.visible=B.count>0,B.count&&(B.instanceMatrix.clearUpdateRanges(),B.instanceMatrix.addUpdateRange(0,B.count*16),B.instanceMatrix.needsUpdate=!0);h.draw(),m.length=0;for(const B of $.blasts)B.live&&(B.energy=B.size*B.size*Math.exp(-4*B.age/B.ttl),B.power=B.energy/(100+B.p.distanceToSquared(G)),m.push(B));m.sort((B,Z)=>Z.power-B.power);for(let B=0;B<6;B++){const Z=m[B];if(!Z){r[B].w=0;continue}C.copy(Z.p).applyMatrix4(t.matrixWorld),r[B].set(C.x,C.y,C.z,Z.energy*1.61)}a.shared.flashLight.value.copy(r[0]),a.shared.occlusion.value=Yl($,d)?.052:1,C.set($.fired%2?-5:5,.43,-3.11).applyQuaternion($.pilot.q).applyQuaternion(t.quaternion),a.shared.ionLight.value.set(C.x,C.y,C.z,$.flash*136),q($,K),I($)}return{reset:V,update:O,badge:M}}const{sin:W0,cos:st,min:Mo,max:pa,abs:ko}=Math,{lerp:Po,clamp:ds,smoothstep:Re}=n0,pn=F(0,1,0),zo=F(0,0,-1),g2=F(),qe=F(),k0=F(),Oe=F(),oo=F(),t1=F(),ao=F(),je=F(),so=F(),y2=new q0,no=new M0,On=new M0,Nt=(t,e)=>t.setFromRotationMatrix(y2.lookAt(g2,e,pn)),Eo=be.clone().multiply(new M0().setFromAxisAngle(pn,Math.PI)),w2=be.clone().multiply(new M0().setFromEuler(new x1(-.36,.67,.41))),M2=be.clone().multiply(new M0().setFromEuler(new x1(.042,-.268,-.46))),k2=Eo.clone().multiply(new M0().setFromEuler(new x1(-.083,.523,.37))),us=Te(0,0,-5500),S1=t=>t%3===2?"heavy":"interceptor",$n=t=>Po(218,319,Re(t,1800,14e3)),Hn=new Map([[0,6.76],[1,9.33],[4,11.97]]);function hs(t,e,a){const{hand:o,apex:s,offset:l,delay:d,phase:p}=t,c=e-s-d,r=.462*c+.051*l,i=1+.39*Re(c,-1,.8);return a.set(o*(58+213*W0(r)+l*29*i),o*(89*st(r*1.41)+8+42*W0(.76*c+p)+l*23*i),-1930-319*s+211*c-19*Math.abs(l)),a.applyQuaternion(be).add(sn)}function ps(t,e,a){const{hand:o,apex:s,lane:l,delay:d}=t,p=e-s-d,c=Math.sin(p*.67+l*.29);return a.set(o*(154-124*p+l*38),o*(74-78*c+l*14),-2250-s*319-205*p+Math.abs(l)*18).applyQuaternion(be).add(sn)}class z2 extends o2{constructor(e,a,o,s){super(a),this.route=e,this.library=o,this.units=[],this.bySide=[[],[]],this.craft=[],this.vessels=[],this.wings=[],this.nodes=[],this.relays=[],this.carriers=[],this.guns=[],this.marker=F(),this.stage=0,this.phase="FLIGHT DECK",this.complete=!1,this.offset=0,this.transfer=0,this.entry=0,this.end=0,this.runwayLaunches=0,this.pilot=this.unit("player",0,F()),this.pilot.airborne=!0;for(const[l,d,p]of[[0,0,0],[-2160,850,-4220],[1650,-941,-5560]])this.carriers.push(this.unit("carrier",0,Te(l,d,p),be));this.home=this.carriers[0],this.enemyCarrier=this.unit("carrier",1,Te(-1530,473,-10500),Eo);for(const[l,d,p,c=be]of[[-1260,42,-4030],[1190,-148,-4270],[1870,830,-5100],[-4270,-690,-5100],[4590,174,-4610],[-183,295,-4050,M2]])this.unit("frigate",0,Te(l,d,p),c);for(const[l,d,p,c=Eo]of[[-2410,117,-7210],[1140,161,-7140,k2],[3280,-638,-7960],[-960,-580,-7410]])this.unit("frigate",1,Te(l,d,p),c);for(const[l,d,p]of[[-349,129,-4650],[83,-37,-3780]])this.unit("special",0,Te(l,d,p),w2);for(const[l,d,p]of[[-250,98,-6310],[986,-298,-6770]])this.relays.push(this.unit("special",1,Te(l,d,p),Eo));for(let l=0;l<12;l++){const d=this.carriers[l%3],p=this.squad(0,!1);for(let c=0;c<5;c++){const r=(c%2?1:-1)*(c===0?0:Math.ceil(c/2)),i=l<3,n=i?d.p:Te((l%2?1:-1)*(480+(l-3)*227),W0(l*5)*451,-3320-l%4*359),f=F(r*(i?32:62),i?5+ko(r)*4:this.rng(-54,54),i?ca-182+ko(r)*55:c*63);l===0&&c===0&&(f.z-=79);const u=this.member(p,S1(c+l),f.applyQuaternion(be).add(n),be);if(u.velocity.set(0,0,-(i?112:224)).applyQuaternion(be),i&&(u.launch=d,u.launchSpeed=112),l===0&&c>0&&(u.escort=c),l===3||l===4){const h=l===3?1:-1,b=r*43;u.p.copy(Te(h*(756+b),h*(144+b*.53),-2930+51*c)),u.origin.copy(u.p),u.velocity.set(-h*103,-h*12,-211).applyQuaternion(be),Nt(u.q,u.velocity),u.intent.copy(u.velocity).normalize(),u.crossing=Te(-h*(525-b),h*(47+b*.92),-5260+45*c),u.clearAt=7.95+c*.27+h*.52}if(l===5||l===6){const h=l===5?4.81:10.04,b=u.sweep={hand:l===5?-1:1,apex:h,lane:r,delay:c*.134};ps(b,0,u.p),u.origin.copy(u.p),u.velocity.subVectors(ps(b,.1,k0),u.p).multiplyScalar(10),Nt(u.q,u.velocity),u.intent.copy(u.velocity).normalize()}}}for(let l=0;l<8;l++){const d=this.squad(1,!1),p=(l%2?1:-1)*(l*251+93);for(let c=0;c<5;c++){const r=Te(p+(c-2)*53,193*W0(l*2)+this.rng(-49,49),-5720-l%3*471-c*83),i=this.member(d,S1(l+c+1),r,Eo);if(i.velocity.set(0,0,147).applyQuaternion(be),Hn.has(l)){const n=i.patrol={hand:l===1?-1:1,apex:Hn.get(l)+.18*st(d.phase),phase:d.phase,offset:c%2?(c+1)/2:-c/2,delay:c*.171};hs(n,0,i.p),i.origin.copy(i.p),hs(n,.1,i.velocity).sub(i.p).multiplyScalar(10),i.intent.copy(i.velocity).normalize(),Nt(i.q,i.intent),i.inv.copy(i.q).invert()}}}for(let l=0;l<2;l++){const d=this.squad(1,!1);for(let p=0;p<4;p++){const c=F((p-1.5)*31,3+5*(p%2),ca-p*31).applyQuaternion(Eo).add(this.enemyCarrier.p),r=this.member(d,S1(p+l),c,Eo);r.launch=this.enemyCarrier,r.launchSpeed=138,r.release=5.5+l*7,r.waiting=!0}}this.launch(s),this.directives()}unit(e,a,o,s=new M0){const[l,d,p]=nl[e],r={id:this.units.length,type:e,side:a,p:o,q:s.clone(),inv:s.clone().invert(),velocity:F(),origin:o.clone(),radius:l,hp:d,maxHp:d,speed:p,name:sl[e]?.[a]??"PILOT",death:0,grace:0,field:0,seed:this.rng(0,Y),next:this.rng(),nextTarget:0,ports:[],exhausts:Xa(e,a)};r.giant=e==="carrier"||e==="frigate",r.shell=this.library?.[e+a]?.shell,(r.giant||e==="special"||e==="node")&&this.vessels.push(r);for(const i of ln(e,a)){const n={parent:r,p:F(),q:s.clone(),offset:i,scale:e==="carrier"?2.55:e==="battery"?1.19:1,next:this.rng(.4,3.8),track:this.rng(),target:null};r.ports.push(n),this.guns.push(n)}return this.units.push(r),this.bySide[a].push(r),r}squad(e,a){const o={id:this.wings.length,side:e,surface:a,ships:[],target:null,goal:F(),at:this.rng(),phase:this.rng(0,Y)};return this.wings.push(o),o}member(e,a,o,s){const l=this.unit(a,e.side,o,s);return l.slot=e.ships.length,l.wing=e,l.surface=e.surface,l.airborne=!0,l.breakUntil=0,l.roll=0,l.evasion=0,l.nextRoll=this.rng(4,12),l.intent=F(0,0,-1).applyQuaternion(l.q),l.command=l.speed,l.rethink=this.rng(0,.147),e.ships.push(l),this.craft.push(l),l}setPose(e){e.spin.setScalar(0),e.vector.setScalar(0),e.bank=e.kick=e.boost=e.jolt=0,e.jet=e.airbrake=e.drifting=!1,e.throttle=.86,e.lever=1,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}launch(e){let a=this.stage>=2?this.forwardBase:null;v0(a)||(a=this.carriers.find(v0)),(!a||this.stage>=2&&!a.surface)&&(a=this.stage>=2?this.deployBase():this.unit("carrier",0,Te(0,920,1350),be),a.surface||this.carriers.push(a));const o=this.pilot;o.death=0,o.hp=100,o.grace=this.time+6,this.shield=100,this.lastHurt=-10,this.home=a,o.p.set(0,0,ca).applyQuaternion(a.q).add(a.p),o.q.copy(a.q),o.velocity.set(0,0,-63).applyQuaternion(o.q).add(a.velocity),this.respawn=0,this.target=null,this.damage=0,this.transfer=0,this.pullUp=!1,this.setPose(e)}deployBase(){const e=new M0().setFromEuler(new x1(-.127,-.143,0,"YXZ")),a=this.unit("carrier",0,F(-1180,1660,10100),e);return a.surface=!0,this.forwardBase=a,a}join(e){if(this.respawn||this.complete||this.inBay)return;const a=this.pilot;this.stage===0&&a.p.distanceTo(us)>7400&&a.p.copy(Te(0,0,-3510)),this.stage===2&&a.p.distanceTo(ke)>13e3&&a.p.copy(ke),this.stage===1&&e.altitude<2800&&a.p.distanceTo(ke)>19900&&a.p.copy(Te(0,0,-3510)),k0.subVectors(this.marker,a.p).normalize(),Nt(a.q,k0),a.velocity.copy(k0).multiplyScalar(Mo(a.velocity.length(),$n(e.altitude))),this.setPose(e)}beginDrop(){this.stage=1,this.entry=this.time,this.marker.copy(ke);for(const e of this.wings)if(!e.side&&e.id%3!==1){e.diving=!0,e.target=null;for(const a of e.ships)a.target=null,a.breakUntil=0}for(const[e,a,o]of rn){const s=this.unit("node",1,F(a,qo(a,o)+118,o));s.name=e,s.surface=!0,this.nodes.push(s)}for(const[e,a]of Dr)this.unit("battery",1,F(e,qo(e,a)+25,a)).surface=!0}beginCity(){this.stage=2,this.arrival=this.time;const e=this.deployBase();for(let a=0;a<6;a++){const o=this.squad(1,!0),s=(a%2?1:-1)*(920+598*a);a<2&&(o.intercept=this.time+19+a*4);for(let l=0;l<5;l++){const d=a<2?F(s+(l-2)*74,2310+a*870+l*76,1530+l*188+433*a):F(s+(l-2)*72,this.rng(3600,4300)+a*600+l*95,-2750+603*a+this.rng(-111,111)),p=this.member(o,S1(l+a),d,Nt(no,k0.subVectors(ke,d)));p.velocity.set(0,0,-310).applyQuaternion(p.q)}}for(let a=0;a<6;a++){const o=this.squad(1,!0);for(let s=0;s<3;s++){const l=this.member(o,"jet",F(nn+(s-1)*22,0,-1940+73*s),no.setFromAxisAngle(pn,Math.PI));l.takeoff=this.time+a*12.7+s*1.38,l.waiting=a>0,l.p.y=qo(l.p.x,l.p.z)+10.59}}for(let a=0;a<3;a++){const o=this.squad(0,!0);for(let s=0;s<4;s++){const l=F((s-1.5)*31,5+4*(s%2),ca-s*52).applyQuaternion(e.q).add(e.p),d=this.member(o,a===0?"jet":S1(s),l,e.q);d.launch=e,d.launchSpeed=104,d.release=this.time+a*9,d.waiting=a>0}}}get enemies(){return this.bySide[1].filter(v0).length}directives(){this.stage===0&&this.intercepts>=16&&!this.relays.some(v0)&&this.beginDrop(),this.stage===1&&this.pilot.p.distanceTo(ke)<13200&&this.beginCity();const e=this.pilot.p;je.subVectors(e,this.home.p).applyQuaternion(this.home.inv),this.inBay=je.z>rt&&je.z<-1460&&ko(je.x)<189&&ko(je.y)<88;let a=null,o=1/0;if(this.stage!==1){let l=this.stage===0?this.relays:this.nodes;this.stage===0&&!l.some(v0)&&(l=this.craft);for(const d of l){if(!v0(d)||!d.side)continue;const p=e.distanceToSquared(d.p)*(this.priority===d?.69:1);p<o&&(a=d,o=p)}}this.priority=a,this.marker.copy(a?.p??ke),a?.type==="node"&&(this.marker.y+=67),this.phase=this.inBay?"CARRIER LAUNCH":this.stage===0?"ORBITAL INTERCEPT":this.stage===1?"ATMOSPHERIC ENTRY":"HARBOR ASSAULT",this.stage===2&&!a&&(this.end||(this.end=this.time+3.85),this.phase="HARBOR SECURED",this.time>=this.end&&!this.respawn&&(this.complete=!0));const s=this.stage===0?e.distanceTo(us)>7400:this.stage===2?e.distanceTo(ke)>13e3:k0.subVectors(ke,e).normalize().dot(ao.copy(zo).applyQuaternion(this.pilot.q))<.88;this.offset=s&&!this.respawn?1e3:0}selectTarget(e,a=null,o=null){let s=null,l=1/0;const d=e.surface??!1,p=e.type==="battery",c=o?o.p:e.p;o&&ao.set(Math.sign(o.offset.x),0,0).applyQuaternion(e.q);for(const r of this.bySide[1-e.side]){if(!v0(r))continue;if(r===this.pilot){if(this.time<r.grace)continue;if(a){let f=0;for(const u of this.wings)u!==a&&u.target===r&&v0(u.leader)&&f++;if(f>=2)continue}}if(r!==this.pilot&&!!r.surface!==d)continue;k0.subVectors(r.p,c);const i=k0.length();if(!i||i>(o?p?2850:8400:11500)||o&&!p&&k0.dot(ao)<-.14*i||p&&k0.y<0||a&&r.giant&&i<1400)continue;const n=i*(r.giant?o?.84:2.6:r.type==="special"?1.3:r.type==="node"?4.6:1)*(r===this.pilot?o?1.38:.91:1)*this.rng(.75,1.29);n<l&&(l=n,s=r)}return s}controlWing(e){const a=e.ships.find(v0);if(!a)return;if(e.leader=a,e.diving&&a.p.distanceTo(ke)<4200){e.diving=!1,e.surface=!0;for(const s of e.ships)s.surface=!0}if(e.diving)return;if(e.intercept&&this.time<e.intercept&&v0(this.pilot)){e.target=this.pilot,e.goal.copy(this.pilot.p);return}const o=this.time;if((!v0(e.target)||o>e.at)&&(e.target=this.selectTarget(a,e),e.at=o+this.rng(3.8,7.35)),v0(e.target))e.goal.copy(e.target.p);else{const s=.184*o+e.phase;e.goal.set(2110*st(s),W0(s*2)*470,2310*W0(s)),e.surface?e.goal.add(oo.set(-580,820,-400)):e.goal.add(us)}}decide(e){const a=e.wing,o=this.time,s=a.phase+o*.93-e.slot*.38,l=e.slot%2?1:-1,d=1+ko(e.slot-1)*.52,p=a.leader;if(a.diving){const n=Re(e.p.distanceTo(ke),2500,10700);qe.copy(ke).add(oo.set((a.id-5.5)*275+W0(s)*90,e.slot*61+270*W0(s*.41),-800+311*st(a.phase))),e.command=Po(e.speed,3020,n)}else{a.intercept>o&&v0(this.pilot)?e.target=this.pilot:(!v0(e.target)||e.nextTarget<o)&&(e.target=v0(a.target)&&this.rng()<.71?a.target:this.selectTarget(e,a),e.nextTarget=o+this.rng(1.12,4.7));const n=e.target,f=v0(n)?n.p.distanceTo(e.p):8e3;f<(n?.giant?n.radius:n?.airborne?112:200)&&o>e.breakUntil+.45&&(e.breakUntil=o+this.rng(1.4,3.2),this.rng()<.42&&(e.nextRoll=o)),qe.copy(a.goal),v0(n)&&qe.copy(n.p).addScaledVector(n.velocity,Mo(1,f/1210));const u=d*Re(f,150,1e3);qe.x+=u*(l*145+89*st(s)),qe.y+=u*(121*W0(s)+65*st(o*.69+e.seed)),qe.z+=u*113*W0(s*.74);const h=v0(p)&&p!==e?p.p.distanceTo(e.p):0;if(h>0){k0.set(l*(52+20*e.slot),27*W0(s)+l*21,47+39*e.slot).applyQuaternion(p.q).add(p.p),k0.addScaledVector(p.velocity,.74);const b=.18*Re(f,380,1200)+.81*Re(h,350,1320);qe.lerp(k0,b)}e.command=e.speed*(1+.22*Re(h,380,980)+.05*W0(s*.66)),o<e.breakUntil&&(qe.set(l*330,170*W0(e.seed)+110,-427).applyQuaternion(e.q).add(e.p),e.command*=1.23)}if(e.crossing&&o<e.clearAt&&!this.stage&&o>e.breakUntil){const n=Re(o,e.clearAt-1.57,e.clearAt);k0.copy(e.crossing),k0.y+=38*W0(s),qe.sub(e.p).setLength(e.p.distanceTo(k0)).add(e.p),qe.lerp(k0,1-n),e.command=Po(242+7*st(s),e.command,n)}if((e.patrol||e.sweep)&&!this.stage){const n=e.patrol??e.sweep,f=e.patrol?hs:ps,u=n.apex+n.delay+(e.patrol?.97:2.28);if(o<u){const h=1-Re(o,u-1.31,u),b=f(n,o+.74,k0),x=f(n,o+.41,oo).distanceTo(f(n,o-.09,so))*2;qe.sub(e.p).setLength(180).add(e.p).lerp(b,h),e.command=Po(e.command,x,h)}}const r=e.intent.subVectors(qe,e.p).normalize();if(e.patrol&&o<e.patrol.apex+2&&!this.stage)for(const n of this.bySide[0]){if(!n.airborne||!v0(n)||e.p.distanceToSquared(n.p)>370**2)continue;so.subVectors(e.p,n.p),oo.subVectors(e.velocity,n.velocity);const f=-so.dot(oo)/pa(1,oo.lengthSq());if(f<0||f>.67)continue;so.addScaledVector(oo,f);const u=n===this.pilot?51:36,h=so.length();h<u&&r.addScaledVector(so,.61*(1-h/u)/pa(1,h))}Oe.copy(e.p).addScaledVector(e.velocity,.93);for(const n of this.vessels)if(n.giant&&v0(n)&&n.p.distanceToSquared(Oe)<(n.radius+480)**2){je.subVectors(Oe,n.p).applyQuaternion(n.inv);const f=n.type==="carrier";je.z-=ds(je.z,f?-2340:-456,f?2280:448),je.y*=f?1.86:2.1;const u=f?n.side?1230:942:n.side?398:315,h=je.length();h<u&&(je.y*=1.7,r.addScaledVector(je.normalize().applyQuaternion(n.q),2.62*(1-h/u)))}for(const n of this.craft){if(n===e||!v0(n)||Math.abs(e.p.x-n.p.x)>87)continue;const f=e.p.distanceToSquared(n.p);f<7200&&r.addScaledVector(so.subVectors(e.p,n.p),27/(34+f))}if(e.surface||e.p.y<2300){const n=Oe.x<-4260?174:ko(Oe.x)<2400&&Oe.z<-850?667:363;Oe.y<n&&(r.y+=ds((n-Oe.y)/150,0,2.7)),Oe.y>2290&&(r.y-=.57),Oe.z<-4340&&(r.z+=1.8),Oe.x>2840&&(r.x-=1.86),Oe.x<-5900&&(r.x+=1.75)}r.normalize();const i=ao.set(1,0,0).applyQuaternion(e.q);e.bank=ds(-r.dot(i)*2.1+.29*W0(s),-1.3,1.3),o>e.nextRoll&&(e.evasion=o,e.nextRoll=o+this.rng(9,21))}updateCraft(e,a){const o=this.time;if(e.launch)if(e.launch.death){if(e.launch=null,e.waiting){e.death=o;return}}else{if(e.release&&e.release>o)return;e.waiting&&(e.p.copy(e.origin).add(so.subVectors(e.launch.p,e.launch.origin)),e.waiting=!1),e.launchSpeed=Mo(277,e.launchSpeed+a*98),e.velocity.set(0,0,-e.launchSpeed).applyQuaternion(e.q).add(e.launch.velocity),e.p.addScaledVector(e.velocity,a),je.subVectors(e.p,e.launch.p).applyQuaternion(e.launch.inv).z<rt-265&&(e.launch=null,e.rethink=0);return}if(e.takeoff!=null){const p=o-e.takeoff;if(p<0)return;e.waiting=!1;const c=pa(0,p-6.32),r=Mo(8.42,p);e.velocity.set(0,Mo(121,c*35),r*24.2),e.p.z+=e.velocity.z*a,e.p.y=qo(e.p.x,e.p.z)+10.59+17.5*c*c,Nt(e.q,k0.set(0,Re(p,5.7,8.62)*.61,1)),p>9.68&&(e.takeoff=null,this.runwayLaunches++,e.rethink=0);return}if(o>=e.rethink&&(this.decide(e),e.rethink=o+this.rng(.089,.153)),e.escort&&v0(this.pilot)&&!this.inBay&&o>e.breakUntil){const p=this.pilot,c=e.escort>2?1.98:1,r=o*.59+e.escort*1.73,i=e.escort%2?1:-1,n=oo.set(i*(38+11*W0(r))*c,11+13*st(r*.77)*c+(e.escort>2?14:-2),-(63+18*W0(r*.59))*c);n.applyQuaternion(p.q).add(p.p),this.stage===2&&(e.surface=!0,n.y=Math.max(266,n.y));const f=qe.subVectors(n,e.p);if(f.length()<6400||e.wing.diving){const h=k0.copy(p.velocity).addScaledVector(f,1.66),b=Math.max(351,p.velocity.length()*1.36+135),x=Dt(this.stage===1?6.7:3.8,a);e.velocity.lerp(h.clampLength(70,b),x);const v=e.escort>2?.6*W0(r):.346*W0(r);Nt(no,e.velocity).multiply(On.setFromAxisAngle(zo,v)),e.q.slerp(no,Dt(4.7,a)),e.p.addScaledVector(e.velocity,a),e.p.y<800&&this.plan.obstructed(e.p.x,e.p.y,e.p.z,5)&&this.destroy(e),this.fireCraft(e);return}}const s=e.evasion&&o<e.evasion+1.37?Y*Re(o-e.evasion,0,1.37):0;e.roll+=((e.bank||0)-e.roll)*Dt(4.26,a),Nt(no,e.intent).multiply(On.setFromAxisAngle(zo,-(e.roll+s)));const l=e.type==="heavy"?1.06:e.type==="jet"?1.29:1.56;e.q.rotateTowards(no,a*(s?5.71:l));const d=Po(e.velocity.length(),e.command,Dt(e.command>680?1.8:2.74,a));if(e.velocity.lerp(k0.copy(zo).applyQuaternion(e.q).multiplyScalar(d),Dt(7.95,a)).setLength(d),e.p.addScaledVector(e.velocity,a),e.surface){const p=ko(e.p.x)<2400&&e.p.z<-850?510:141;e.p.y<p&&e.velocity.y<0&&(e.velocity.y*=.71),e.p.y=pa(e.p.y,p)}this.fireCraft(e)}fireCraft(e){const a=this.time;a>=e.next&&v0(e.target)&&!e.wing.diving&&(k0.subVectors(e.target.p,e.p),k0.length()<(e.type==="heavy"?2400:1880)&&k0.normalize().dot(ao.copy(zo).applyQuaternion(e.q))>.72?(t1.copy(e.target.p),this.pulse(e,e.p,e.target,t1,e.type==="heavy"&&e.target.giant),e.salvo=(e.salvo??0)+1,e.next=a+(e.salvo%4?this.rng(.173,.309):this.rng(.65,1.63))):e.next=a+.13)}shipMove(e,a){if(e.type==="node")return;const o=this.time;if(e.type==="special"){const s=o*.073+e.seed;if(e.side?e.velocity.set(st(s)*44,W0(s*1.4)*19,st(s*1.93)*23):e.velocity.set(25*st(s),9*W0(2*s),-23*Math.exp(-o*.016)).applyQuaternion(be),o>e.next){e.next=o+.83;for(const l of this.craft)e.side!==l.side||!v0(l)||e.p.distanceToSquared(l.p)>=1310**2||(e.side?l.field=o+1.41:l.hp=Mo(l.maxHp,l.hp+2))}}else{const l=(e.surface?0:e.side?.16:1)*Math.exp(-o*(e.type==="carrier"?.016:.027));e.velocity.set(W0(e.seed)*2*l,0,-e.speed*l).applyQuaternion(e.q)}e.p.addScaledVector(e.velocity,a)}gunMove(e,a){const o=e.parent,s=this.time;if(!v0(o))return;e.p.copy(e.offset).applyQuaternion(o.q).add(o.p),s>e.track&&(e.target=this.selectTarget(o,null,e),e.track=s+this.rng(1.32,3.66));const l=e.target;v0(l)?(t1.copy(l.p),l.giant||t1.addScaledVector(l.velocity,Mo(1.34,e.p.distanceTo(t1)/2190)),k0.subVectors(t1,e.p).normalize()):k0.set(Math.sign(e.offset.x)*.84,.12,-1).applyQuaternion(o.q).normalize(),Nt(no,k0),e.q.rotateTowards(no,a*(o.giant?.72:1.46)),v0(l)&&s>e.next&&ao.copy(zo).applyQuaternion(e.q).dot(k0)>.956&&(Wn.copy(e.p).addScaledVector(ao,e.scale*18),this.pulse(o,Wn,l,l.p,o.giant&&(!l.airborne||this.rng()<.28)),e.next=s+this.rng(o.giant?1.35:.58,o.giant?3.7:1.43))}advance(e,a,o,s=null){if(this.complete)return;this.tick++,this.time+=a;const l=this.pilot;if(this.respawn)(this.respawn-=a)<1e-7&&this.launch(e);else{const d=l.p.distanceTo(ke),p=this.stage>0?Re(d,4200,11400)*Re(e.altitude,1140,4650):0,c=k0.subVectors(ke,l.p).normalize().dot(ao.copy(zo).applyQuaternion(l.q)),r=this.transfer=this.inBay?0:p*Re(c,.79,.96),i=Po($n(e.altitude),2860,r);Di(e,a,o,i,Po(1.96,1.34,r)),l.p.subVectors(e.position,this.route.origin).applyQuaternion(this.route.inverse),l.q.multiplyQuaternions(this.route.inverse,e.orientation),l.velocity.copy(e.velocity).applyQuaternion(this.route.inverse);for(const n of this.vessels)if(v0(n)){const f=Ql(n,l);f&&(this.hurt(l,f*115),this.toWorld(e),e.jolt=f)}this.plan.obstructed(l.p.x,l.p.y,l.p.z,5)&&this.destroy(l),this.pullUp=e.clearance<115+e.downrate*1.43&&e.downrate>51}this.directives();for(const d of this.vessels)v0(d)&&this.shipMove(d,a);if(this.tick%12===1)for(const d of this.wings)this.controlWing(d);for(const d of this.craft)d.death||this.updateCraft(d,a);if(this.tick%3===1)for(const d of this.guns)this.gunMove(d,3*a);this.fight(a,o,s)}}const Wn=F();function S2(t,e,a,o,s,l,d,p,c,r,i,n){const f=new T0,u=al(),h=new Qi,b=F(),x=Pi(),v=new M0;let z,k,M,A,R,S;f.quaternion.copy(u.rotation);function y(){if(hr(l,js),l.defense=l.battle=!0,!M){A=yl(),M=v2(p);const T=l.light.clone().applyQuaternion(u.inverse);R=b2(f,e,a,o,s,M,T,c,i),S=zl(f,A,e,o,s,T,i),t.add(f)}R.reset(),k=new z2(u,A,M,l),z=null,f.visible=!0,r.gravity(u.rotation),document.body.classList.add("battle","defense")}function m(T,C){let P=null;z&&C.pointer&&(h.setFromCamera(C.pointer,z),P=h.ray,P.origin.applyQuaternion(u.inverse).add(k.pilot.p),P.direction.applyQuaternion(u.inverse));const q=k.fired,I=k.eliminations,U=k.damage,j=k.respawn,V=k.quake;k.advance(l,T,C,P),j&&!k.respawn&&(n(),z=null),k.fired!==q&&d.event("pulse"),(k.eliminations!==I||!j&&k.respawn||k.quake>V)&&d.event("break"),k.damage>U&&(l.jolt=.55,d.event("impact")),k.quake&&(l.jolt=Math.max(l.jolt,k.quake*.54))}function g(T){if(!l.battle){f.visible&&R&&(f.visible=!1,R.badge.visible=!1,r.gravity(null),document.body.classList.remove("battle","defense"),a.shared.flashLight.value.w=a.shared.ionLight.value.w=0,a.shared.occlusion.value=1,x(null));return}f.position.subVectors(u.origin,l.position),f.updateMatrixWorld(),b.copy(T.position).applyQuaternion(u.inverse).add(k.pilot.p),Xl(k,b),T.position.subVectors(b,k.pilot.p).applyQuaternion(f.quaternion),T.updateMatrixWorld(),z=T,R.update(k,T),S.update(k.pilot.p,k),x(k,f,T)}function w(){if(!l.battle)return{};const T=k;return b.copy(l.up).applyQuaternion(v.copy(l.orientation).invert()),{battle:{bank:Math.atan2(b.x,b.y),transfer:T.transfer,time:T.time,phase:T.phase,stage:T.stage,remaining:T.enemies,complete:T.complete,throttle:l.lever,jet:l.jet,drift:l.drifting,airbrake:l.airbrake,boost:l.boost,fired:T.fired,hits:T.streak,eliminations:T.eliminations,shield:T.shield,hull:T.pilot.hp,lost:T.lost,respawn:T.respawn,ships:T.vessels.filter(C=>!C.death).length,fighters:T.craft.filter(C=>!C.death&&!C.waiting).length,objective:T.priority?.name,intercepts:T.intercepts,relays:T.relays.map(C=>C.hp),runwayLaunches:T.runwayLaunches,nodes:T.nodes.map(C=>C.hp),buildings:A.buildings}}}return{start:y,step:m,update:g,stats:w,get readout(){return k},get mirror(){return l.battle?S?.mirror:null}}}const A2=""+new URL("radiance-DHphAL4I.gz",import.meta.url).href;function T2(){const t=[],e=[],a=[];function l(p,c){const r=t.length/3;for(let i=0;i<=38;i++){const n=i/38,f=n*n;for(let u=0;u<=62;u++){const h=u/62,b=h*Math.PI*2;let x,v,z;if(p)if(p===1){const k=2.01+7.22*h,M=-5.31+.941*(k-1.91)+.068*(k-5.5)**2;x=c*(k+f*(.49+3.79*h)),v=-.63-.096*(k-4)+.05*Math.pow(Math.max(0,k-7.2),2),v+=Math.sqrt(f)*4.12+1.63*f,z=M+16.1*f}else{const k=.029+(1.24+f*.96)*Math.sqrt(f);x=c*(9.06+3.9*f)+Math.cos(b)*k,v=-.52+Math.sin(b)*k+.67*f,z=2.57+19.3*f}else{const k=Math.sqrt(f)*3.51+4.32*f;x=k*Math.cos(b)*(1+.43*f),v=-.153+k*Math.sin(b)*(.84-.14*f),z=-11.02+28.47*f}if(t.push(x,v,z),e.push(h,f,p),u<62&&i<38){const k=r+i*63+u;a.push(k,k+1,k+62+1,k+1,k+62+2,k+62+1)}}}}l(0,0);for(const p of[-1,1])l(1,p),l(2,p);const d=new De;return d.setAttribute("position",new R0(t,3)),d.setAttribute("flow",new R0(e,3)),d.setIndex(a),d.computeVertexNormals(),d}const R2=`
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
}`,C2=`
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
}`;function D2(t){const e=new De,a=[],o=[],s=i0(672);for(let d=0;d<198;d++){const p=d%2?1:-1,c=s(2.76,9.3),r=s(.5,1.2),i=-4.6+(c-1.91)*.98,n=s(-.68,-.3);a.push(c*p,n,i,c*p,n,i);const f=s();for(let u=0;u<2;u++)o.push(f,r,u)}e.setAttribute("position",new R0(a,3)),e.setAttribute("spin",new R0(o,3));const l=new w0({uniforms:t,transparent:!0,depthWrite:!1,blending:mt,vertexShader:`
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
 }`});return new Mr(e,l)}function P2(t,e){const a={noise:{value:e},time:{value:0},heat:{value:0},cabin:{value:0}},o=new w0({uniforms:a,vertexShader:R2,fragmentShader:C2,transparent:!0,side:It,forceSinglePass:!0,blending:mt,depthWrite:!1}),s=new B0(T2(),o);return s.add(D2(a)),t.add(s),s.visible=!1,function(d,p,c){s.visible=d.heat>.071,a.heat.value=d.heat,a.time.value=p,a.cabin.value=c}}const{smoothstep:ms}=n0,So=F(),xs=F(),E2=F(),vs=new M0,ma=[[10,Ei-1940,-246],[31,89500,-1010],[85,38200,-920],[115,14900,-565],[144,5050,-202],[162,2120,-168],[180,112,0]];function q2(t,e){for(let a=1;a<ma.length;a++){const[o,s,l]=ma[a-1],[d,p,c]=ma[a];if(t>d&&a!==ma.length-1)continue;const r=d-o,i=_0((t-o)/r,0,1);e.alt=s+(p-s)*i*i*(3-2*i)+r*i*(1-i)*((1-i)*l-i*c),e.slope=6*i*(1-i)*(p-s)/r+(1-4*i+3*i*i)*l+i*(3*i-2)*c;return}}const _s={x:0,y:0,pitch:0,yaw:0,roll:0,thrust:0,brake:!1,boost:!1};function j2(t){const e=$1(),a=$1(),o={..._s,boost:!0};function s(r){O1(r.position,e),r.altitude=e.height,r.elevation=e.height>6e3?0:Math.max(0,Ts(t,e.x,e.y)),r.battle&&r.defense&&e.height<6e3&&(r.elevation=Ge(699500-e.y,-15600-e.x,r.elevation)),r.clearance=r.altitude-r.elevation,r.up.copy(e.up),r.downrate=-r.velocity.dot(e.up),r.air=Math.exp(-Math.max(0,r.altitude)/5900),r.range=r.position.length(),r.travel=r.battle?0:ms(r.range,4800,16e3)}function l(r,i,n){let f=0;for(let u=0;u<=16;u++){const h=u*.27*n;O1(E2.copy(r.position).addScaledVector(i,h),a),f=Math.max(f,Ts(t,a.x,a.y)-.245*h)}return f+ms(f,0,165)*58}function d(r,i,n){if(s(r),!r.guided)return i;const f=r.routeTime+=n;if(f<10)return{..._s,boost:!0};const{up:u,ahead:h,right:b,height:x}=e,v=r.velocity.length();q2(f,e);const z=_0((f-130)/44,0,1)*Math.PI*2,k=.228*Math.sin(z)*Math.sin(z*.5),M=.051*Math.sin(z)*Math.sin(z*.5);So.copy(h).multiplyScalar(Math.cos(M)).addScaledVector(b,Math.sin(M));const A=x<5300?l(r,So,v)+110:0,R=Math.max(e.slope+(e.alt-x)*.62,(A-x)*1.46),S=_0(R/Math.max(440,v),-.72,.65);return So.multiplyScalar(Math.sqrt(1-S*S)).addScaledVector(u,S),vs.copy(r.orientation).invert(),So.applyQuaternion(vs),xs.copy(u).applyQuaternion(vs),o.yaw=_0(-Math.atan2(So.x,-So.z)*3.1,-.66,.66),o.pitch=_0(Math.asin(_0(So.y,-1,1))*3.1,-.67,.67),o.roll=_0((Math.atan2(-xs.x,xs.y)+k)*1.62,-.48,.48),o}function p(r,i){if(!r.travel)return;const n=r.velocity.length(),f=r.air,u=(r.guided?.00115:2875e-7)*f*n*n*r.travel;r.drag=u,n>.001&&r.velocity.multiplyScalar(1/(1+u*i/n));const h=Math.min(1,Math.sqrt(f)*Math.pow(n/3760,3)*6);if(r.heat+=(h-r.heat)*Dt(h>r.heat?1.65:.34,i),!r.assist&&!r.guided&&r.velocity.addScaledVector(r.up,-7.48*i*(Je/(Je+r.altitude))**2*r.travel),r.clearance<4200&&r.assist&&!r.guided){const b=-r.velocity.dot(r.up);if(b>0){const x=Math.sqrt(610*Math.max(0,r.clearance-35));b>x&&r.velocity.addScaledVector(r.up,Math.min(b-x,360*i))}}}function c(r){s(r);const i=r.lens?Math.max(r.minClearance,1+21*ms(r.velocity.length(),0,108)):22;if(r.clearance>=i)return;const n=-r.velocity.dot(r.up);r.position.addScaledVector(r.up,i-r.clearance),n>0&&r.velocity.addScaledVector(r.up,n*1.04),n>10&&(r.jolt=Math.min(1,n/110)),s(r)}return{drive:d,atmosphere:p,contact:c,survey:s,data:t}}function L2(t,e){const a=$1(),o=F();e.wrapS=e.wrapT=v1;const s=Ie.clone(),l={climate:{value:new Wo(1,1,0,0)},terrainBase:{value:o},planetUp:{value:a.up},mapEast:{value:a.right},mapNorth:{value:a.ahead},cartesian:{value:new me},terrainTime:{value:0},altitude:{value:0},noise:{value:t},solar:{value:Ie},weather:{value:e},heating:{value:0},engagement:{value:0},harborActive:{value:0},cityRoof:{value:null},streetAtlas:{value:null},exposure:{value:0}};function d(p,c,r){O1(p.position,a),o.copy(c),l.cartesian.value.set(a.x,a.y),l.altitude.value=a.height,l.terrainTime.value=r,l.heating.value=p.heat,l.engagement.value=+!!p.battle,l.harborActive.value=+!!(p.battle&&p.defense),l.exposure.value=p.ev+(l.harborActive.value?.51*(1-n0.smoothstep(a.height,3200,15600)):0),p.light?Ie.copy(p.light):Ie.copy(s),l.climate.value.fromArray(p.climate)}return{params:l,frame:a,update:d}}const Ya=`
vec3 groundLight(float sourceHeight) {
  float twilight=smoothstep(-.232,.023,sourceHeight);
  return mix(vec3(.113,.139,.197),vec3(1.),twilight);
}
vec3 nightAir(float sourceHeight) {
  return vec3(.008,.013,.028)*(1.-smoothstep(-.205,.013,sourceHeight));
}
`,Zt=`
${Ya}
const float R=${Je.toFixed(5)};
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
// At the boundary of the planet's shadow, a ray skims the lit aerosol
// layer before crossing the cool cloud deck. Clouds, sea and terrain
// all receive the same shadow fill on the way back to the camera.
float twilightColumn(float eye,float path,float disc,float toward){
  float forward=smoothstep(.59,.87,toward)*(1.-smoothstep(.927,.999,toward));
  float rising=smoothstep(-.096,.0,disc)*(1.-smoothstep(.054,.204,disc));
  return smoothstep(9400.,19300.,eye)*smoothstep(29000.,87000.,path)*forward*rising;
}
vec3 shadowFill(float km){
  return vec3(.093,.125,.156)*(1.08-.18*smoothstep(-2.,3.,km));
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
    float twilightPath=twilightColumn(h0,distanceM,depression,align);
    if(twilightPath>.001){
      // The last direct beam reddens rapidly as the slant optical
      // depth grows. Higher up, the blue sky is still lit from below.
      float height=hKm+8.*min(0.,at);
      float air=exp(-max(0.,height-3.15)*.49);
      float glow=exp(-max(0.,height-3.03)*6.4-sq(max(0.,3.03-height)*.675));
      vec3 blue=vec3(.188,.338,.672)*air*smoothstep(2.85,3.33,height);
      vec3 beam=vec3(1.32,.566,.133)*glow*exp(-vec3(.044,.32,.66)*max(0.,2.73-height));
      vec3 column=shadowFill(height)+blue+beam;
      float depth=1.-smoothstep(7.6,16.,height);
      depth*=smoothstep(-58.,-9.,hKm);
      col=mix(col,column,depth*twilightPath*.979);
    }
    // Over the day side, a long path through moist air obscures cloud
    // shadows below the limb. The return drops at grazing incidence.
    float humid=smoothstep(.62,1.35,climate.x)*smoothstep(9150.,22500.,h0);
    float forwardMist=humid*smoothstep(.083,.248,depression)*smoothstep(.37,.86,align);
    if(forwardMist>.001){
      float layer=exp(-max(0.,hKm-.6)*.59);
      float low=1.-smoothstep(-6.,3.,hKm);
      float tangentView=exp(-abs(hKm-2.8)*.121);
      vec3 vapor=mix(vec3(.023,.168,.302),vec3(.264,.52,.387),pow(align,6.));
      col=mix(col,vapor*layer,forwardMist*tangentView*.94);
      if(!skyRay){
        float humidLayer=1.-smoothstep(385.,2370.,tangent);
        float shortPath=smoothstep(9.,43.,-hKm);
        col+=vapor*forwardMist*humidLayer*low*(.44+2.62*shortPath)*(.59+1.09*glitter);
      }
    }
  }
  return mix(color,col,visible);
}
`;function F2(){const a=new Uint8Array(2304),o=new Float64Array(2304),s=new Uint8Array(2304),l=i0(21558),d=[];for(let n=-6;n<=6;n++)for(let f=-6;f<=6;f++)d.push([f+48,n+48,Math.exp(-(f*f+n*n)/(2*1.44*1.44))]);function p(n,f){a[n]=f;const u=n%48,h=Math.floor(n/48),b=f?1:-1;for(const[x,v,z]of d)o[(u+x)%48+48*((h+v)%48)]+=b*z}function c(n){let f=-1,u=-1/0;for(let h=0;h<2304;h++){if(a[h]!==n)continue;const b=n?o[h]:-o[h];b>u&&(u=b,f=h)}return f}const r=2304/8;for(let n=0;n<r;){const f=Math.floor(l(0,2304));a[f]||(p(f,1),n++)}for(let n=0;n<2304;n++){const f=c(1);p(f,0);const u=c(0);if(p(u,1),f===u)break}const i=a.slice();for(let n=r-1;n>=0;n--){const f=c(1);p(f,0),s[f]=Math.floor(256*n/2304)}for(let n=0;n<2304;n++)i[n]&&p(n,1);for(let n=r;n<2304;n++){const f=c(0);p(f,1),s[f]=Math.floor(256*n/2304)}return new m1(s,48,48,Q1)}let o1;function I2(){return o1||(o1=F2(),o1.wrapS=o1.wrapT=v1,o1.needsUpdate=!0),o1}function U2(){const e=new Float32Array(2097152),a=i0(91567);for(let c=4;c<=128;c*=2){const r=Float32Array.from({length:c**3},()=>a(-1,1)),i=new Int32Array(128),n=new Int32Array(128),f=new Float32Array(128);for(let b=0;b<128;b++){i[b]=Math.floor(b*c/128),n[b]=(i[b]+1)%c;const x=b*c/128-i[b];f[b]=x*x*(3-2*x)}let u=0;const h=.58*(4/c)**.59;for(let b=0;b<128;b++)for(let x=0;x<128;x++){const v=c*(c*i[b]+i[x]),z=c*(c*i[b]+n[x]),k=c*(c*n[b]+i[x]),M=c*(c*n[b]+n[x]);for(let A=0;A<128;A++){const R=i[A],S=n[A],y=f[A],m=r[v+R]+y*(r[v+S]-r[v+R]),g=r[z+R]+y*(r[z+S]-r[z+R]),w=r[k+R]+y*(r[k+S]-r[k+R]),T=r[M+R]+y*(r[M+S]-r[M+R]);e[u++]+=h*((m+f[x]*(g-m))*(1-f[b])+(w+f[x]*(T-w))*f[b])}}}const o=new Float32Array(e.length),s=128/8,l=127;for(let c=0;c<8;c++)for(let r=0;r<8;r++)for(let i=0;i<8;i++){const n=s*(i+a(.03,.97)),f=s*(r+a(.03,.97)),u=s*(c+a(.03,.97)),h=s*a(.635,.918),b=1/(h*h);for(let x=Math.ceil(u-h);x<=u+h;x++){const v=1-(u-x)*(u-x)*b;for(let z=Math.ceil(f-h);z<=f+h;z++){const k=v-(f-z)*(f-z)*b;if(k<=0)continue;const M=((x&l)*128+(z&l))*128;for(let A=Math.ceil(n-h);A<=n+h;A++){const R=M+(A&l);o[R]=Math.max(o[R],k-(n-A)*(n-A)*b)}}}}const d=new Uint8ClampedArray(2*e.length);for(let c=0,r=0;c<128;c++)for(let i=0;i<128;i++){const n=(c*7+21&l)*128*128+(3*i+2&l)*128;for(let f=0;f<128;f++,r++){const u=n+(3*f+35&l),h=Math.min(255,Math.max(0,128+244*e[u]));d[2*r]=Math.floor(128+244*e[r]),d[2*r+1]=255*(.383*o[r]+.411*o[u])+.206*h}}const p=new Xi(new Uint8Array(d.buffer),128,128,128);return p.format=Yi,p.wrapS=p.wrapT=p.wrapR=v1,p.generateMipmaps=!0,p.minFilter=X1,p.magFilter=Y1,p.needsUpdate=!0,p}const Za=`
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

// Low moisture favours wisps. Under a thick inversion, lifting
// stops near the condensation level and clouds merge into stratus.
// The same weather controls the ship, land and observer rays.
float convection(){
  float wind=smoothstep(.19,.73,climate.y)*(1.-smoothstep(1.54,2.34,climate.y));
  return wind*smoothstep(-.268,-.061,climate.z)*(1.-smoothstep(.24,.61,climate.z));
}
// Moist ocean air condenses close to the surface. A low inversion
// traps the cloud tops and shortens both the viewing and lighting paths.
float marineLayer(){return smoothstep(1.09,1.53,climate.x)*convection();}
float deck(){return mix(1850.-smoothstep(.32,.94,climate.z)*1580.,584.,marineLayer());}
float cloudDepth(){return mix(2870.,1135.,marineLayer());}
float cloudExtinction(){return mix(.00782,.044,convection())*(1.+.59*marineLayer());}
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
  thermal-=.061*marineLayer()*smoothstep(.16,.56,band);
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
`,V2=`
${Zt}
${Za}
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
    float top=deck()+cloudDepth();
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
    float capWeight=1.-smoothstep(deck()+620.,deck()+cloudDepth(),tangent);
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
    float rise=mu*2870./cloudDepth();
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
      float band=(h-deck())/cloudDepth();
      if(band<.002 || band>.99)continue;
      vec2 uv=origin+proj*t;
      float cover=macro(uv,.48);
      float lod=clamp(log2(stepM/355.),0.,1.56);
      vec3 q=bankCoord(uv,h);
      float rho=wetAir(q,band,cover,lod);
      if(rho>.001){
        float tau;
        if(lift>.005){
          tau=max(.0,billow(q+raySun*.008,band+rise*.0253,cover,lod+.14))*6.87;
          tau+=max(.0,billow(q+raySun*.029,band+rise*.0916,cover,lod+.38))*13.1;
          tau+=max(.0,billow(q+raySun*.087,band+rise*.275,cover,lod+.72))*23.37;
          tau+=max(.0,billow(q+raySun*.194,band+rise*.613,cover,lod+.98))*31.3;
          tau*=.21+lift*.79;
        }else{
          tau=max(.0,billow(q+raySun*.012,band+rise*.038,cover,lod+.17))*1.68;
          tau+=max(.0,billow(q+raySun*.049,band+rise*.155,cover,lod+.55))*4.74;
          tau+=max(.0,billow(q+raySun*.168,band+rise*.531,cover,lod+.93))*6.32;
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
  float dim=twilightColumn(altitude,mid,disc,toward);
  boundary=max(boundary,dim*smoothstep(-58000.,-9000.,impact));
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
  vec4 result=mix(vec4(color*opacity,opacity),vec4(silhouette,1.),edgeMask);
  float dusk=dim*smoothstep(-58000.,-9000.,impact);
  float extinction=1.-dusk*smoothstep(570.,2950.,impact);
  result.rgb=mix(result.rgb,shadowFill(impact*.001)*result.a,dusk*.985);
  result*=max(edgeMask,extinction);
  return result;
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
  vec2 seg=shells(c,d,deck(),deck()+cloudDepth());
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
`;function Vr(t,e,a,o,s){const l={...t,depth:{value:e},threshold:{value:I2()},logRange:o,clipAB:s,screenHeight:{value:512},pixelStep:{value:0},detailBudget:{value:0},guard:{value:new me},basis:{value:new br},slope:{value:new me},from:{value:new K0}};return new w0({uniforms:l,vertexShader:a,fragmentShader:V2,depthTest:!1,depthWrite:!1})}const Go=`
uniform sampler2D heights,vegetation;
uniform highp sampler2DArray contours;
const vec2 extent=vec2(${Gt}.,${Qt}.);
const vec2 finer=vec2(${Ce.width}.,${Ce.height}.);
const float join=${ft.blend}.;
vec2 alpineCoord(vec2 xy){return (xy-vec2(${ft.west}.,${ft.north}.))/vec2(${ft.step}.,-${ft.step}.);}
const vec2 ratio=vec2(${Ce.scale});
vec2 insetCoord(vec2 address){
  vec2 p=1.-abs(fract(address*.5)*2.-1.);
  return ((p*extent-.5)-vec2(${Ce.origin}))*ratio;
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
const float span=${Co}.;
vec4 mapPhase(vec2 a){
  float c=mix(${Rs},a.x,${Cs});
  return vec4(.8125*a.y+1.68*c,1.32*c-.5*a.y,.25*a.y-.89*c,1.75*a.y+2.28*c);
}
// Transform slopes from image coordinates to the east/north tangent
// frame. The Jacobian is smooth enough to interpolate on the terrain grid.
vec4 mapGradient(vec2 p){
  vec2 a=(p+vec2(${Ds}.,${Ps}.))*(3.14159265359/span);
  vec4 k=cos(mapPhase(a))*vec4(.153,.113,.148,-.053)*3.14159265359;
  vec2 dx=vec2(1.,0.)+${Cs}*vec2(1.68*k.x+1.32*k.y,-.89*k.z+2.28*k.w);
  vec2 dy=vec2(0.,1.)+vec2(.8125*k.x-.5*k.y,.25*k.z+1.75*k.w);
  return vec4(dx,dy/max(.1,cos(p.x/R)));
}
vec3 mapping(vec2 p){
  p+=vec2(${Ds}.,${Ps}.);
  vec2 a=p*(3.14159265359/span);
  vec4 wave=sin(mapPhase(a))*vec4(.153,.113,.148,-.053);
  vec2 shift=vec2(wave.x+wave.y,wave.z+wave.w);
  float mass=.58*sin(.82*a.x+.6875*a.y)+.36*cos(1.12*a.x-.3125*a.y)+.24*cos(2.19*a.x+.5*a.y);
  float basin=1.-smoothstep(94000.,184000.,length(p));
  float cutoff=110.+3180.*basin+max(0.,mass)*1270.+smoothstep(625000.,742000.,abs(p.x))*3500.;
  vec2 addr=.5+p/span+vec2(${pr}.0,${mr}.0)+shift;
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
  vec2 relative=xy-vec2(0.,${Es}.);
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
${il}
float fieldHeight(vec2 xy,vec3 m,float level){
  float height=naturalHeight(xy,m,level);
  return harborActive>.5?estuary(bayPoint(xy),height):height;
}
float heightAt(vec2 xy,float level){
  vec3 m=distance(xy,vec2(0.,${Es}.))>16200.&&marginOf(alpineCoord(xy))<join?mapping(xy):vec3(0.);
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
`;function _2(t){const e=new ge(1,1,{minFilter:h1,magFilter:h1,depthBuffer:!1}),a=new Z1,o=new B0(new Js(2,2),new w0({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:`
      void main(){gl_Position=vec4(position,1.);}
    `,fragmentShader:`
    ${Zt}
    ${Go}
    ${Za}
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
    }`}));return o.frustumCulled=!1,{texture:e.texture,read(s){const l=s.getRenderTarget();s.setRenderTarget(e),s.render(o,a),s.setRenderTarget(l)}}}const _r=`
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
`,Nr=`
float weatherCover(vec2 xy,vec2 direction,float mu,float height,float dist){
  float cover=macro(xy+direction*max(3100.-height,0.),1.);
  float broad=smoothstep(.31,.923,cover);
  if(altitude>10500. && mu>.009){
    vec2 advect=xy+direction*max(deck()+cloudDepth()*.387-height,0.)+terrainTime*vec2(6.,-2.);
    float lod=clamp(log2(max(1.,dist/158000.)),0.,2.4);
    vec3 col=cloudColumn(advect,macro(advect,lod),lod+.22);
    broad=mix(broad,smoothstep(.11,.97,col.x),smoothstep(10500.,28500.,altitude));
  }
  if(dist>49000.||mu<.036||height>deck()+cloudDepth())return broad;
  // Short, dense towers over bright water have sharply defined
  // shadows. Use the cloud renderer's erosion along this portion
  // of the sun ray. Outside the layer the broad estimate suffices.
  float shallow=marineLayer()*(1.-smoothstep(26400.,45500.,dist));
  if(shallow>.002){
    float depth=0.;
    for(int i=0;i<6;i++){
      float band=.112+.124*float(i);
      float h=deck()+cloudDepth()*band;
      if(h<=height)continue;
      vec2 uv=xy+direction*(h-height)+terrainTime*vec2(6.,-2.);
      depth+=wetAir(bankCoord(uv,h),band,cover,.71);
    }
    float opacity=1.-exp(-depth*cloudDepth()*.124*cloudExtinction()/max(.19,mu));
    broad=mix(broad,opacity,shallow);
    if(shallow>.999)return broad;
  }
  float amount=0.;
  for(int i=0;i<3;i++){
    float band=.18+.247*float(i);
    float h=deck()+cloudDepth()*band;
    if(h<=height)continue;
    vec2 uv=xy+direction*(h-height)+terrainTime*vec2(6.,-2.);
    vec3 q=bankCoord(uv,h);
    amount+=max(.0,billow(q,band,cover,1.26));
  }
  float radius=1.-smoothstep(16700.,49000.,dist);
  return mix(broad,1.-exp(-amount*mix(6.13,20.13,convection())),radius*.77*(1.-shallow));
}
`;function N2(t){const o=new K0,s=new Wo,l=new ge(256,256,{depthBuffer:!1}),d=new me;let p=-1/0;const c={standOrigin:{value:d},standMap:{value:l.texture}},r=new Z1,i=new B0(new Js(2,2),new w0({uniforms:{...t,standOrigin:c.standOrigin},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
    void main(){ st=uv; gl_Position=vec4(position,1.); }`,fragmentShader:`
    ${Zt}
    ${Go}
    ${Za}
    ${_r}
    ${Nr}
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
    }`}));return i.frustumCulled=!1,{uniforms:c,refresh(n){const{cartesian:f,solar:u,climate:h,terrainTime:b}=t,x=b.value;if(p<=x&&x-p<1.4&&d.distanceToSquared(f.value)<320**2&&s.equals(h.value)&&o.distanceToSquared(u.value)<1e-6)return;d.copy(f.value).divideScalar(16).round().multiplyScalar(16),s.copy(h.value),o.copy(u.value),p=x;const v=n.getRenderTarget();n.setRenderTarget(l),n.render(i,r),n.setRenderTarget(v)}}}function B2(t,e,a,o){const s=i0(18017),l=F(.014,.412,.031);t(F(-.024,-.171,-.03),F(.011,.23,-.013),.041,.024,7),t(F(.011,.222,-.013),l,.025,.022,7);function d(p,c,r){const i=s(0,Y);r=Math.round(r*1.466);for(let n=0;n<r;n++){const f=(n+s(.09,.89))/r,u=i+n*2.399963+s(-.138,.138),h=F(Math.cos(u),0,Math.sin(u)),b=F(-h.z,0,h.x),x=s(.04,.33)+f*1.31,v=.137+Math.pow(f,1.8)*2.32+s(0,.36),z=c*s(.73,1.25)*(1-.41*f*f),k=z*s(.023,.044),M=s(-.72,.68),A=p.clone().addScaledVector(h,.014);A.y-=f*.093;const R=2+f*.738+s(-.062,.062);for(let S=0;S<=4;S++){const y=S*.25,m=x+y*v,g=h.clone().multiplyScalar(Math.sin(m));if(g.y=Math.cos(m),S>0){const q=m-.125*v;A.addScaledVector(h,.25*z*Math.sin(q)),A.y+=.25*z*Math.cos(q),A.addScaledVector(b,M*y*z*.058)}const w=b.clone().applyAxisAngle(g,M*y),T=w.clone().cross(g),C=k*(1-.992*y*y),P=a.length/3;for(const q of[-1,1]){const I=A.clone().addScaledVector(w,q*C),U=T.clone().addScaledVector(w,q*.36).normalize();e(I,U,(q+1)*.5,y,R)}S>0&&o.push(P-2,P-1,P,P,P-1,P+1)}}}for(const[p,c,r,i,n]of[[-.156,.707,.134,.28,68],[.176,.764,-.023,.226,61],[-.017,.969,-.136,.293,93],[.088,.564,.136,.195,49]]){const f=F(p,c,r),u=F(p*.54,c*.58+.145,r*.86);t(l,u,.016,.021,6),t(u,f,.021,.014,6),d(f,i,n)}for(let p=0;p<7;p++){const c=p*2.4,r=F(.079*Math.sin(c),-.026,.079*Math.cos(c)),i=F(Math.sin(c)*s(.124,.238),s(.244,.517),Math.cos(c)*s(.126,.251)),n=i.clone().add(F(.086,s(.013,.079),-.029));t(r,i,.0011,817e-6,3),t(i,n,826e-6,51e-5,3);for(let f=0;f<19;f++){const u=i.clone().lerp(n,f/19),h=f*.737+p,b=u.clone().add(F(s(.017,.055),s(-.024,.035),Math.cos(h)*.029)),x=F(Math.sin(h)*.00293,.00216,Math.cos(h)*.00291),z=b.clone().sub(u).normalize().clone().cross(x).normalize(),k=a.length/3;for(let M of[-1,1])e(u.clone().addScaledVector(x,M*.32),z,.5*M+.5,.33,3.11),e(b.clone().addScaledVector(x,M),z,.5*M+.5,.95,3.11);o.push(k,k+1,k+2,k+2,k+1,k+3)}}for(let p=0;p<6;p++){const c=2.4*p;d(F(.147*Math.sin(c),.073,.16*Math.cos(c)),s(.133,.27),32)}}function O2(){const t=document.createElement("canvas");t.width=t.height=1536;const e=t.getContext("2d");e.scale(2,2);const a=i0(6599);for(let s=0;s<4;s++){let d=function(p,c,r,i,n){const f=Math.sin(r),u=-Math.cos(r),h=f*i,b=u*i;e.lineWidth=.8+n*n*.21,e.strokeStyle=l(74,110,8),e.beginPath(),e.moveTo(p,c),e.quadraticCurveTo(p+h*.53+i*.042,c+b*.5,p+h,c+b),e.stroke();const x=n>1?6:n?5:9;for(let v=0;v<x;v++){const z=.15+.85*((v+a(.12,1))/x),k=v%2?1:-1,M=r+k*a(.32,1.26),A=p+h*z,R=c+b*z;if(n>0){if(n>1&&a()<.141)continue;d(A,R,M*.853,i*a(.44,.82)*(1.08-z*.54),n-1)}else{const S=a(.39,1.31)*(.71+.32*z),y=a(1.92,5.33)*(s===0?.66:1),m=a(48,228),g=a(121,249),w=a(.82,2.34),T=Math.sin(5.7*A)*.26*w;e.save(),e.translate(A,R),e.rotate(M-Math.PI*.5);for(let C of[-1,1]){const P=w*C*(1+.18*Math.cos(R+C));e.fillStyle=l(157*S*(1+C*.119),m*(1+C*.226),g),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.57*y,P*.87+T,1.26*y,P*1.29,2.21*y,T),e.quadraticCurveTo(y,T*.11,0,0),e.fill()}e.strokeStyle=l(199*S,m*1.25,g*.76),e.lineWidth=.43,e.beginPath(),e.moveTo(-.21,0),e.quadraticCurveTo(y,T*.11,2.19*y,T),e.stroke(),e.restore()}}};e.save(),e.translate(s%2*384,Math.floor(s/2)*384),e.beginPath(),e.rect(4,4,376,376),e.clip();const l=(p,c,r)=>"rgb("+[p,c,r].map(Math.floor).join(",")+")";d(192,382,a(-.074,.074),224,3),s===2&&d(192,378,(s%2?1:-1)*.61,170,3),e.restore()}const o=new Oa(t);return o.anisotropy=4,o}function $2(t,e=!1,a=!1){const o=i0(95053),s=[],l=[],d=[],p=[],c=(h,b,x,v,z)=>{s.push(...h.toArray()),l.push(...b.toArray()),d.push(x,v,z)},r=F(0,1,0),i=i0(32145);function n(h,b,x,v,z=4){const k=b.clone().sub(h),M=k.length(),A=k.normalize(),R=F().crossVectors(A,Math.abs(A.z)<.8?F(0,0,1):r).normalize(),S=F().crossVectors(A,R).normalize(),y=z>5?7:z===5?5:x>=.005?2:1;let m=s.length/3;for(let g=0;g<=y;g++){const w=g/y,T=Math.sin(w*Math.PI),C=T*M,P=h.clone().lerp(b,w).addScaledVector(R,C*i(-.084,.084)).addScaledVector(S,C*i(-.067,.067)),q=(x+(v-x)*w)*(1+T*i(-.23,.22));for(let I=0;I<=z;I++){const U=Y*I/z,j=R.clone().multiplyScalar(Math.cos(U)).addScaledVector(S,Math.sin(U));if(c(P.clone().addScaledVector(j,q),j,I/z,w*M/Math.max(.03,6*x),-1),g&&I<z){let V=m+I;p.push(V-z-1,V,V-z,V-z,V,V+1)}}m+=z+1}}function f(h,b,x,v,z){const k=b.clone().cross(r).normalize().applyAxisAngle(b.clone().normalize(),v),M=k.clone().cross(b).normalize(),A=s.length/3,R=o(-.23,.27),S=.44+o(.11,.58);for(let y=0;y<=2;y++)for(let m=0;m<=2;m++){const g=m*.5-.5,w=y*.5,T=h.clone().addScaledVector(b,w).addScaledVector(k,g*x).addScaledVector(M,(g*g*R*2+.073*Math.sin(w*Math.PI))*x).addScaledVector(r,-.13*w*w*x),C=M.clone().addScaledVector(k,-4*g*R).addScaledVector(r,w*.24).normalize();if(c(T,C,(z%2+m*.5)/2,(Math.floor(z/2)+w)/2,S*(.82+.33*w)),m<2&&y<2){const P=A+y*3+m;p.push(P,P+1,P+3,P+3,P+1,P+4)}}}const u=h=>F(.025*Math.sin(10*h),h,.037*Math.sin(h*6.1));if(a)B2(n,c,s,p);else{const h=[-.32,.028,.16,.31,.46,.62,.81,.98],b=[.041,.022,.017,.013,.011,.009,.006,.0018];if(e)for(let x=0;x<10;x++){const v=x*2.399,z=F(Math.cos(v),0,Math.sin(v)),k=F(-z.z,0,z.x),M=z.clone().multiplyScalar(o(.17,.62)).addScaledVector(r,o(.27,.74));n(F(0,-.08,0),M,.014,.004,3);for(let A=0;A<5;A++){const R=z.clone().multiplyScalar(o(.13,.39)).addScaledVector(r,o(.12,.54)).addScaledVector(k,o(-.29,.29));f(M.clone().multiplyScalar(.28+.18*A),R,o(.39,.78),o(0,Math.PI),A%4)}}else{const x=[],v=i0(2831);for(let M=0;M<7;M++){const A=Y*M/7+v(-.29,.23),R=u(v(.051,.098)),S=F(Math.cos(A),0,Math.sin(A)).multiplyScalar(v(.047,.086));S.y=v(.002,.023),n(R,S,v(.011,.021),.0092,7);for(let y of[-1,1]){const m=A+y*v(.2,.84),g=F(Math.cos(m),0,Math.sin(m)).multiplyScalar(v(.039,.086)).add(S);g.y=v(-.037,-.017),n(S,g,y>0?.009:.006,.0019,5)}}for(let M=0;M<19;M++){let A=(M+.47)/19;const R=M*2.399+o(-.204,.204),S=.251+A*.61+o(-.022,.022);x.push(S);const y=u(S),m=o(.18,.309)*Math.pow(Math.sin(Math.PI*A*.855+.364),.56),g=F(Math.sin(R),0,Math.cos(R)),w=F(g.z,0,-g.x),T=y.clone().addScaledVector(g,m*.48).addScaledVector(r,o(.029,.138)),C=T.clone().addScaledVector(g,m*.42).addScaledVector(w,o(-.039,.039)).addScaledVector(r,o(.036,.125));n(y,T,.0113*(1-.48*A),.0064*(1-.58*A),5);const P=T.clone().addScaledVector(w,(M%2?1:-1)*.078).addScaledVector(r,.116);n(T,P,.0037,.00143,3);for(let q=0;q<3;q++){const I=P.clone().addScaledVector(g,.067).addScaledVector(w,(q-1)*.087).addScaledVector(r,.078);n(P,I,.00151,36e-5,3),f(I,g.clone().multiplyScalar(.073).addScaledVector(w,(q-1)*.088).addScaledVector(r,.124),.183,M*2.64+q*1.214,M%4)}n(T,C,.0057*(1-.49*A),.002,3);for(let q=0;q<3;q++){let I=T.clone().lerp(C,q*.5);const U=g.clone().addScaledVector(w,(q-1)*o(.58,1.55)).normalize(),j=o(.099,.173),V=I.clone().addScaledVector(U,j*.68).addScaledVector(r,o(.021,.066));n(I,V,.0031,88e-5,3);const N=V.clone().addScaledVector(U,.077).addScaledVector(w,-.096+.087*q);n(V,N,.00172,29e-5,3);for(let D=0;D<3;D++){const L=V.clone().lerp(I,.91-D*.208),E=U.clone().multiplyScalar(o(.55,1.23)).addScaledVector(r,o(-.47,.92)).addScaledVector(w,o(-.91,.91)),_=o(.089,.175);f(L,E.normalize().multiplyScalar(_),_*o(.81,1.3),D*1.775+o(-.91,.91),Math.floor(o(0,4)))}}}const z=14,k=h.concat(x).sort((M,A)=>M-A);for(let M=0;M<k.length;M++){let A=k[M],R=u(A),S=Math.max(1,h.findIndex(m=>m>=A));const y=n0.lerp(b[S-1],b[S],(A-h[S-1])/(h[S]-h[S-1]));for(let m=0;m<=z;m++){let g=Y*m/z,w=F(Math.cos(g),0,Math.sin(g)),T=s.length/3;c(R.clone().addScaledVector(w,y*(1+.14*Math.sin(g*5+A*33)+.083*Math.sin(3*g-A*13))),w,m/z,A*6,-1),m<z&&M<k.length-1&&p.push(T,T+z+1,T+1,T+1,T+z+1,T+z+2)}}}}t.setAttribute("position",new R0(s,3)),t.setAttribute("normal",new R0(l,3)),t.setAttribute("growth",new R0(d,3)),t.setIndex(p)}const J1=`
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
}`;function H2(t,e,a,o,s){const l=new en,d=new B0(o,a);d.frustumCulled=!1,l.add(d);const p=new B0(s.list.caster,s.caster);p.frustumCulled=!1,l.add(p);const c=new ge(1024,1024,{format:Q1,type:Ko,minFilter:h1,magFilter:h1}),r=new Z1(-35,35,35,-35,.05,160),i=new Me,n=F(),f=F(),u=F(),h=new q0;let b=-1/0,x=!1,v=1/0;const z=F(),k=F(),M=new me;return function(R){const{solar:S,planetUp:y,terrainBase:m,cartesian:g,craftHeight:w,shadeMap:T,groveVP:C,mapGain:P,mapEast:q,mapNorth:I}=t;if(P.value=0,!e.visible||S.value.dot(y.value)<.025)return;const U=t.terrainTime.value;if(P.value=1-n0.smoothstep(w.value,58,89),U>=b&&U-b<1/30&&M.equals(g.value)&&k.equals(m.value)&&z.equals(S.value)&&v===t.altitude.value&&x===s.stand.visible)return;b=U,v=t.altitude.value,x=s.stand.visible,M.copy(g.value),z.copy(S.value),k.copy(m.value),r.up.copy(Math.abs(S.value.dot(y.value))>.95?I.value:y.value),f.crossVectors(r.up,S.value).normalize(),u.crossVectors(S.value,f);const j=n.copy(m.value).addScaledVector(y.value,-w.value+6);for(const D of[f,u]){const L=g.value.x*q.value.dot(D)+g.value.y*I.value.dot(D),E=70/1024;j.addScaledVector(D,Math.round(L/E)*E-L)}r.position.copy(j).addScaledVector(S.value,80),r.lookAt(j),r.updateMatrixWorld(),h.makeScale(1/35,1/35,-1/160),C.value.multiplyMatrices(h,r.matrixWorldInverse);const V=R.getClearAlpha(),N=R.getRenderTarget();R.getClearColor(i),R.setRenderTarget(c),R.setClearColor(16777215,1),R.clear(),p.visible=s.stand.visible,R.render(l,r),R.setRenderTarget(N),R.setClearColor(i,V),T.value=c.texture}}const Br=t=>.163*t-3.68*(1-Math.cos(.234*Math.max(0,t-4.7))),bs=t=>16.21-.028*Math.max(0,-t-3)**2-.023*Math.max(0,t-15)**2;function Or(t){return .307*t+.391*Math.sin(1.24*t)+.216*Math.sin(2.769*t)}function $r(t,e,a){if(t<76||t>138||e<684016||e>684069)return!1;const o=t-112;if(o>-12&&o<25&&Math.abs(e-684056+Br(o))<(a?2.01:1.96))return!0;const s=t-108;return s<9&&s>-31&&Math.abs(e-684041+Or(s))<(a?2.19:1.87)}const W2=`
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
}`;function K2(t,e){const a=new e0,o=i0(21995),s=4801856,l=8159864,d=5393986,p=(i,n,f)=>[i,bs(i)+f,n+Br(i)];for(let i=-74;i<160;i++){const n=i*.15;a.box(...p(n+.075,0,-.046),.145,.092,2.39,a0(6903625,o(.58,1.173)),[0,0,Math.atan((bs(n+.15)-bs(n))/.15)]);for(const f of[-1,1])i%2===0&&a.tube(...p(n+.071,f*1.027,.002),.011,.004,8087893,7,[Math.PI/2,0,0])}for(let i=-7;i<16;i++){const n=1.5*i;a.box(...p(n,0,-.149),.134,.147,2.69,s);for(const f of[-1,1]){const u=1.164*f;for(let h=0;h<3;h++){const b=n+.5*h;for(const[x,v,z,k]of[[-.177,.153,s,.185],[.119,.059,d,.055],[1.041,.059,s,.062],[1.096,.049,l,.037]])a.beam(p(b,u,x),p(b+.5,u,x),v,z,k)}a.box(...p(n,u,-1.25),.129,2.58,.137,a0(3157029,.86)),a.box(...p(n,u,.501),.084,1.109,.104,a0(7623994,o(.68,1.06))),a.box(...p(n,u,1.035),.099,.058,.123,s),a.box(...p(n,u,.103),.086,.206,.136,d);for(const h of[.051,.162,.971])a.tube(...p(n,u-.053*f,h),.014,.038,l,7);for(let h=1;h<14;h++){const b=n+1.5*h/14;a.box(...p(b,u,.58),.011,.924,.011,a0(6182729,o(.68,1.09)))}}}const c=new w0({uniforms:e,side:It,vertexColors:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      ${Zt}
      ${Go}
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
      ${J1}
      ${Ya}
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
      }`}),r=a.mesh(t,c,!1);return r.frustumCulled=!1,i=>{const n=e.cartesian.value;r.visible=i.altitude<182&&Math.abs(n.x-112)<207&&Math.abs(n.y-684056)<202}}function G2(t,e){const a=[],o=[],s=[],l=[],d=i0(321375);function p(f,u,h,b,x){a.push(f.x,f.y,f.z),o.push(u.x,u.y,u.z),s.push(h,b,x)}function c(f,u,h,b=1){const x=new bo(f.map(([S,y,m])=>F(S,m,-y))),v=x.getLength(),z=Math.min(63,Math.ceil(v*(b===1?11:6))+2),k=x.computeFrenetFrames(z,!1),M=x.getSpacedPoints(z),A=b===1?17:9,R=d(0,11.8);for(let S=0;S<=z;S++){const y=S/z,m=k.normals[S],g=k.binormals[S];let w=a.length/3;const T=(u+(h-u)*y)*(.979+.099*Math.sin(29*y+R)+d(-.04,.04)),C=[];for(let P=0;P<=A;P++){const q=P/A*Y,I=m.clone().multiplyScalar(Math.cos(q)).addScaledVector(g,Math.sin(q)),U=.095*Math.sin(q*4+.81*S)+.104*Math.sin(q*7+y*8+R),j=M[S].clone().addScaledVector(I,T*(1+U));if(p(j,I,R+P/A,v*y/(.159+6*u),0),C.push({p:j,n:I}),S<z&&P<A){const V=w+P;l.push(V,V+A+1,V+1,V+1,V+A+1,V+A+2)}}M[S].knots=C}for(const S of M)for(const{p:y,n:m}of S.knots)if(!(m.y<-.18||d()>.51+.61*m.y))for(let g=0;g<(b===1?9:3);g++){const w=y.clone().addScaledVector(m,-.008);w.x+=d(-.033,.033),w.z+=d(-.041,.041);const T=d(.0015,.0076),C=w.clone().addScaledVector(m,d(.011,.068));C.y+=d(-.051,.021),C.x+=d(-.023,.027);const P=a.length/3,q=d(.313,1.19);p(w,m,R,0,q*.4),p(C,m,R,1,q),p(w.add(F(T,.001,-T*.71)),m,R,0,q*.451),l.push(P,P+1,P+2)}}c([[118.03,56.92,14.65],[117.831,56.903,16.59],[117.519,57.079,17.96],[117.211,57.512,19.2],[117.321,58.123,23.89],[118.61,59.024,25.36]],.276,.102),c([[117.39,57.26,18.38],[116.75,58.42,18.71],[115.71,58.67,18.955],[115.3,58.98,19.57]],.096,.008,2),c([[117.29,57.449,19.11],[118.59,56.72,19.63],[118.956,54.5,20.212],[119.8,53.9,20.741]],.163,.019,2),c([[121.5,53.11,14],[121.77,53.64,16.91],[121.72,53.174,19.34],[121.951,52.814,22.71],[120.66,52.56,26.24]],.322,.065),c([[145.45,85.51,14.421],[144.47,85.52,15.492],[143.55,85.54,15.754],[143.02,85.382,15.391],[142.52,85.63,15.248],[141.889,85.442,15.03],[141.06,85.82,14.683]],.17,.063),c([[143.41,85.509,15.624],[143.641,85.127,16.497],[143.47,84.84,17.05],[142.941,84.64,17.456],[142.79,84.021,18.279]],.078,.021),c([[143.477,84.84,17.05],[143.163,84.704,16.772],[142.875,84.506,16.677],[142.51,84.083,16.323]],.046,.009,2),c([[142.27,85.55,15.145],[141.934,85.12,15.27],[141.168,85.35,15.396],[140.83,85.98,15.149]],.044,.011,2),c([[104.102,45.52,11.87],[103.696,44.61,12.89],[103.522,43.337,12.659],[103.972,42.493,12.461],[103.471,41.74,11.99]],.181,.098),c([[103.51,43.471,12.69],[104.036,43.481,13.212],[104.05,44.271,13.63],[104.22,45.14,13.693],[104.642,45.16,13.41]],.103,.037),c([[103.521,43.337,12.659],[103.41,42.873,12.973],[102.811,42.06,13.142],[102.371,41.812,13.99]],.071,.011,2);const r=new De;r.setIndex(l);for(const[f,u]of[["position",a],["normal",o],["basis",s]])r.setAttribute(f,new R0(u,3));const i=new w0({uniforms:e,side:It,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    ${Zt}
    ${Go}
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
    ${J1}
        ${Ya}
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
    }`}),n=new B0(r,i);return n.frustumCulled=!1,t.add(n),f=>{const{x:u,y:h}=e.cartesian.value;n.visible=f.altitude<103&&Math.abs(u-119)<105&&Math.abs(h-684058)<105}}function Q2(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d"),a=i0(8991);function o(l,d,p){return"rgb("+Math.floor(l)+","+Math.floor(d)+","+Math.floor(p)+")"}for(const l of[-1,1])for(let d=0;d<63;d++){const p=(d+a(.1,.85))/64,r=208*((.173+.827*Math.pow(Math.sin(Math.PI*p),.53))*(.78+.69*(1-p)))*a(.84,1.1),i=a(-18,12),n=24+68*p+a(-7,9),f=907-854*p,u=a(.64,1.05);for(let h=0;h<31;h++){const b=h/31,x=1-b,v=256+l*r*b,z=f-n*b+i*b*x*4;for(const k of[-1,1]){const M=(8.7+2.1*k)*Math.pow(x,.27)*a(.69,1.14),A=u*a(.79,1.16);e.beginPath(),e.moveTo(v,z+k),e.quadraticCurveTo(v+l*2,z+M*k*.753,v+l*M*1.52,z+M*k),e.quadraticCurveTo(v+l*9.46,z+k*M*.47,v+l*5,z-1),e.fillStyle=o((187-39*k)*A,128+l*k*61,156*A+46*b),e.fill()}}e.beginPath(),e.moveTo(256,f),e.quadraticCurveTo(256+l*r*.5,f-.5*n+2*i,256+l*r,f-n),e.strokeStyle=o(214*u,112,170),e.lineWidth=2.46,e.stroke()}e.fillStyle=o(187,129,211),e.beginPath(),e.moveTo(249,1023),e.lineTo(256,21),e.lineTo(263,1023),e.fill();for(let l=0;l<109;l++){const d=a(-166,166),p=768+d*.428,c=a(14,569),r=a(-71,71),i=a(.353,1.03),n=a(1.81,6.53);e.beginPath(),e.moveTo(p-n,1024),e.bezierCurveTo(p+r,589,747+d,c+138,768+d,c),e.bezierCurveTo(747+d+n,c+138,p+r+n*1.28,589,p+n,1024),e.fillStyle=o(196*i,a(23,221),a(51,231)),e.fill()}const s=new Oa(t);return s.anisotropy=2,s}function X2(t){const e=new $a,a=i0(t?719:463),o=[],s=[],l=[],d=t?9:15,p=t?4:10;for(let c=0;c<d;c++){const r=(c+.51)/d,i=c*2.39996+a(-.193,.193),n=(1-.87*r**3)*a(.821,1.221),f=t?.528:a(.153,.242)*(.79+.29*n),u=.91+.575*r,h=(1-r)*a(.914,1.22),b=a(-.61,.761),x=o.length/3;for(let v=0;v<=p;v++){const z=v/p,k=(.61*z*z+.42*z)*n,M=(t?-.16:.07)+z*u+Math.sin(z*Math.PI)*h*.54-h*z**3*.78,A=i+z*z*.179*b;for(let R=0;R<3;R++){const S=(R-1)*f,y=M+S*b+Math.abs(S)*(t?.37:-.27);if(o.push(Math.cos(A)*k-Math.sin(A)*S,y,Math.sin(A)*k+Math.cos(A)*S),s.push(.25*R+(t?.5:0),z,r),v<p&&R<2){const m=x+v*3+R;l.push(m,m+3,m+1,m+1,m+3,m+4)}}}}return e.setAttribute("position",new R0(o,3)),e.setAttribute("parts",new R0(s,3)),e.setIndex(l),e}const Y2=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Zt}
${Go}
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
}`,Z2=`
#include <common>
#include <logdepthbuf_pars_fragment>
${J1}
    ${Ya}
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
}`;function Kn(t,e,a){const o=X2(a),s=new f1(new Float32Array(4*(a?681:212)),4);s.setUsage(et),o.setAttribute("plant",s);const l=new w0({uniforms:e,vertexShader:Y2,fragmentShader:Z2,defines:a?{SEDGE:1}:{},side:It}),d=new B0(o,l);d.visible=d.frustumCulled=!1,d.renderOrder=49,t.add(d);let p=0;function c(i,n,f,u){p<s.count&&s.setXYZW(p++,i,n,f,u)}function r(){o.instanceCount=p,s.clearUpdateRanges(),p&&s.addUpdateRange(0,p*4),s.needsUpdate=!0,p=0}return{mesh:d,put:c,submit:r}}function J2(t,e){const a={...e,blades:{value:Q2()}},o=Kn(t,a,!1),s=Kn(t,a,!0),l=i0(67315);for(let c=0;c<665;c++){const r=l(c<240?-9:-30,c<240?2:7),i=c%2?1:-1,f=.652+.14*Math.sin(4.41*r)+.204*Math.sin(r*2.07)+l(.159,1.37)**2*1.43;s.put(108+r,684041-Or(r)+i*f,l(.248,.657),l())}s.submit();let d,p;return c=>{const{x:r,y:i}=a.cartesian.value,n=c.altitude<863&&c.clearance<28;if(s.mesh.visible=n&&Math.abs(i-684041)<37&&Math.abs(r-101)<45,o.mesh.visible=n,!n)return;const f=Math.floor(r/3.59),u=Math.floor(i/3.59);if(d===f&&p===u)return;d=f,p=u;const h=(b,x,v,z)=>{Math.abs(b-r)<25&&Math.abs(x-i)<25&&o.put(b,x,v,z)};for(let b=f-6;b<=f+6;b++)for(let x=u-6;x<=u+6;x++){const v=i0(Math.imul(b,73856093)^Math.imul(x,19349663)),z=(b+v())*3.59,k=(x+v())*3.59;if($r(z,k,!0))continue;const M=.217+.94*v()**2;h(z,k,M,v()),v()<.18&&h(z+.5,k-.64,M*.681,v())}h(141.69,684083.64,1.255,.119),h(144.41,684084.51,.777,.42),h(144.452,684085.724,.607,.521),h(141.413,684085.719,.327,.861),h(142.98,684082.31,1.09,.72),h(105.3,684039.24,1.34,.317),h(101.62,684041.02,1.49,.75),h(99.63,684045.45,1.313,.51),h(115.921,684058.2,.982,.212),h(104.37,684040.21,1.547,.696),h(102.231,684043.617,1.224,.94),o.submit()}}const Hr=12,Fa=8,A1=Gt/Fa,Gn=Qt/Fa;function ec(t){const e=new Int16Array(A1*Gn);for(let s=0,l=0;s<Qt;s++){const d=(s>>3)*A1;for(let p=0;p<Gt;p+=Fa){let c=0;for(let i=0;i<Fa;i++)c=Math.max(c,t[l++]);const r=d+(p>>3);e[r]=Math.max(e[r],c)}}const a=new Uint16Array(Ce.width);for(let s=0;s<a.length;s++)a[s]=Ce.origin[0]+s/Ce.scale[0]>>3;for(let s=0,l=Gt*Qt;s<Ce.height;s++){const d=(Ce.origin[1]+s/Ce.scale[1]>>3)*A1;for(let p=0;p<a.length;p++){const c=d+a[p];e[c]=Math.max(e[c],t[l++])}}const o=s=>1-Math.abs(s-2*Math.floor(s*.5)-1);return function(l,d,p){if(l>=ft.west-p&&l<=ft.west+Ce.width*ft.step+p&&d<=ft.north+p&&d>=ft.north-Ce.height*ft.step-p||Math.abs(l)<21100+p&&Math.abs(d-Es)<21100+p)return!0;l+=Ds,d+=Ps;const c=l*Math.PI/Co,r=d*Math.PI/Co,i=Rs+(c-Rs)*Cs,n=o(.5+l/Co+pr+.153*Math.sin(.8125*r+1.68*i)+.113*Math.sin(i*1.32-r*.5))*(Gt-1),f=o(.5+d/Co+mr+.148*Math.sin(.25*r-.89*i)-.053*Math.sin(1.75*r+2.28*i))*(Qt-1),u=p*2.09*Gt/Co+2,h=p*1.74*Qt/Co+2,b=Math.max(0,n-u>>3),x=Math.min(A1-1,n+u>>3),v=Math.max(0,f-h>>3),z=Math.min(Gn-1,f+h>>3);for(let k=v;k<=z;k++)for(let M=b;M<=x;M++)if(e[k*A1+M]>=108)return!0;return!1}}function tc(t,e,a,o,s,l){const d=Hr,p=Math.ceil(a/d),c=d*d,r=new f1(new Float32Array(2*p*p),2,!1,c);r.setUsage(et),t.setAttribute("tileOrigin",r);let i=1/0,n=1/0;const f=e*(d*.5+1),u=Math.SQRT2*f;return function(b,x){const v=Math.floor(b/e),z=Math.floor(x/e);if(v===i&&z===n)return;i=v,n=z;let k=0;for(let M=0;M<p;M++)for(let A=0;A<p;A++){const R=A*d-(a>>1),S=M*d-(a>>1),y=e*Math.hypot(R+d*.5,S+d*.5);y>s+u||y<o*.72-u||l((v+R+d*.5)*e,(z+S+d*.5)*e,f)&&r.setXY(k++,R,S)}t.instanceCount=k*c,k&&(r.needsUpdate=!0)}}function oc(t,e,a,o,s,l,d,p=!1){function c(R){const S=new f1(new Float32Array(a*a*2),2);return S.setUsage(et),R.setAttribute("trunkCell",S),S}const r=c(e),i=new $a;i.setIndex(e.index);for(const R of["normal","position","growth"])i.setAttribute(R,e.attributes[R]);const n=c(i),f=new Ha,u=new q0,h=new K0,b=new Ba(h,p?7.89:l?5.7:20.5),x=(R,S,y)=>{R.instanceCount=y,S.clearUpdateRanges(),y&&S.addUpdateRange(0,2*y),S.needsUpdate=!0},v=new q0,z=new me,k=new K0;let M=1/0;function A(R){const S=t.cartesian.value,y=Math.cos(S.x/Je),m=t.mapEast.value,g=t.mapNorth.value,w=t.planetUp.value;if(u.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),v.equals(u)&&z.equals(S)&&k.equals(t.terrainBase.value)&&M===t.altitude.value)return;v.copy(u),z.copy(S),k.copy(t.terrainBase.value),M=t.altitude.value;const T=Math.floor(S.x/o)-a/2,C=Math.floor(S.y/o)-a/2;let P=0,q=0;f.setFromProjectionMatrix(u);const I=(s+1.1)**2;for(let U=0;U<a;U++)for(let j=0;j<a;j++){const V=T+j,N=C+U,D=Math.imul(V,1597334677),L=Math.imul(N,3812015801),E=Math.imul(V+N,2246822519),_=Math.imul(L^D>>>16,3266489917),O=Math.imul(E^L>>>16,668265263),$=Math.imul(D^E>>>16,198491317),K=(Math.imul(_^$>>>13,2246822519)>>>0)/4294967295,G=(Math.imul(O^_>>>13,2246822519)>>>0)/4294967295,W=(V+K)*o,B=(N+G)*o,Z=W-S.x,t0=B-S.y;if(Z*Z+t0*t0>I||$r(W,B,l||p))continue;const s0=Ts(d,W,B);s0<-1.5||s0>(l?932:1217)||p&&(s0<-.54||s0>23.4||K<.46)||(l||n.setXY(q++,V,N),h.copy(t.terrainBase.value).addScaledVector(m,Z).addScaledVector(g,t0*y).addScaledVector(w,s0-t.altitude.value+(p?3.2:l?1.2:8)),f.intersectsSphere(b)&&r.setXY(P++,V,N))}x(e,r,P),l||x(i,n,q)}return{caster:i,select:A}}function ac(){const t=document.createElement("canvas"),e=t.getContext("2d"),a=256;t.width=a*4,t.height=a*2;const o=i0(7133),s=(c,r,i)=>"rgb("+Math.round(c*255)+","+Math.round(r*255)+","+Math.round(i*255)+")";function l(c,r,i,n,f,u){e.strokeStyle=u,e.lineWidth=f,e.beginPath(),e.moveTo(c,r),e.lineTo(i,n),e.stroke()}function d(c,r,i,n,f,u){e.fillStyle=u,e.beginPath(),e.ellipse(c,r,i,n,f,0,Y),e.fill()}for(let c=0;c<8;c++){if(e.setTransform(1,0,0,1,c%4*a,Math.floor(c/4)*a),e.save(),e.beginPath(),e.rect(1,1,a-2,a-2),e.clip(),c<5){const r=c>1,i=o(-14,14),n=u=>128+i*(1-u/249)+Math.sin(u*.052)*2.12;for(let u=244;u>22;u-=4)l(n(u),u,n(u-5),u-5,.6+u*.022,s(.13,.26,.64));const f=[];for(let u=0;u<108;u++){const h=(u+.5)/108,b=u*2.399,x=21+h*(r?187:156),v=o(.44,1)*(r?86*h**.76:87*Math.sin(h*2.96)**.66),z=n(x)+v*Math.cos(b),k=v*Math.sin(b);l(n(x+28),x+28,z,x,o(1,2.5),s(.17,.32,.47)),f.push({x:z,y:x,z:k,r:v,a:b})}f.sort((u,h)=>u.z-h.z);for(const{x:u,y:h,z:b,a:x}of f){const v=o(.62,1.23)*(r?8:16),z=o(.58,.88)*(1-h*.0021)+b*.0014,k=Math.cos(x);d(u,h,v,v*.81,.12,s(.46*z,.5+.32*k,0));for(let M=0;M<115;M++){const A=o(0,Y),R=o(.06,1.45)*Math.cos(A),S=o(.03,1.27)*Math.sin(A),y=u+R*v*1.24,m=h+S*v+(r?R*k*3.8:0),g=o(.61,1.3)*z*(.89-.59*S);d(y,m,o(.7,4.4),o(.63,2.64),A,s(g,.5+k*.25+R*.21,o(0,.16)))}}}else for(let r=0;r<234;r++){const i=o(-1,1),n=128+o(-42,42),f=o(70,218)*(1-.35*Math.abs(i)),u=.47+r/421;let h=n,b=249;for(let x=1;x<=7;x++){const v=x/7,z=n+i*(24*v+65*v*v)+12*v,k=249-v*f+Math.abs(i)*v*v*o(9,26);l(h,b,z,k,o(1.5,4.4)*(1.07-v*.92),s(u*(.23+.82*v),.5+i*.35,.29+o(0,.32))),h=z,b=k}c>5&&r%10===0&&d(h,b,2,o(7,15),i*.41,s(.93,.53,.94))}e.restore()}const p=new Oa(t);return p.anisotropy=2,p}const sc=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Zt}
${Go}
${qr}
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
    const int batch=${Hr};
    int item=gl_InstanceID%(batch*batch);
    ivec2 cell=center+ivec2(tileOrigin)+ivec2(item%batch,item/batch);
  #elif defined(GROVE)
    ivec2 cell=ivec2(trunkCell);
  #else
    ivec2 cell=center+ivec2(gl_InstanceID%count,gl_InstanceID/count)-count/2;
  #endif
  vec3 rnd=hashCell(cell);
  vec2 xy=(vec2(cell)+rnd.xy)*spacing;
  if(harborActive>.5){
    vec2 q=cityUV(bayPoint(xy));
    if(all(lessThan(abs(q-.5),vec2(.5)))&&textureLod(cityRoof,q,0.).r>.001)return;
  }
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
}`,nc=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D atlas;
varying vec3 world;
#ifndef CAST
  ${J1}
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
}`;function rc(t,e,a){const o=N2(e),s=ec(a),l=K2(t,e),d=G2(t,e),p=J2(t,e),c=e.streetAtlas;c.value=ac();const r={value:O2()},i=[];function n(R,S,y,m,g,w){const T=new $a,C=R==="SHRUB",P=R==="STRAND",q=R==="GROVE"||C||P;if(q)$2(T,C,P);else if(R==="STONE"){const D=new yr(1,0),L=D.attributes.position,E=[],_=[];for(let O=0;O<L.count;O++){const $=[L.getX(O),L.getY(O),L.getZ(O)];let K=_.findIndex(G=>G.every((W,B)=>W===$[B]));K<0&&(K=_.push($)-1),E.push(K)}T.setAttribute("position",new R0(_.flat(),3)),T.setIndex(E),D.dispose()}else T.setAttribute("position",new R0([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),T.setIndex([0,1,2,0,2,3]);T.instanceCount=y*y;const I={...e,...o.uniforms,atlas:c,leafMap:r,belt:{value:new Wo(S,y,m,g)}},U=new w0({uniforms:I,defines:P?{GROVE:1,STRAND:1}:C?{SHRUB:1,GROVE:1}:{[R]:1},side:q?It:kr,vertexShader:sc,fragmentShader:nc}),j=new B0(T,U);j.frustumCulled=!1,j.renderOrder=50,t.add(j);const V=["FOREST","BANK","GRASS"].includes(R)?tc(T,S,y,S<5?0:m,g,s):null,N=q?oc(e,T,y,S,g,C,a,P):null;return i.push({stand:j,ceiling:w,type:R,submit:V,list:N}),{stand:j,list:N}}n("GRASS",.336,236,0,39,66),n("STONE",.142,164,0,11.44,24);const{stand:f}=n("BANK",1.741,152,19,128,138),{stand:u,list:h}=n("SHRUB",2.11,26,0,26,930),{stand:b,list:x}=n("GROVE",4.5,20,0,43,1350),v=({material:R})=>new w0({uniforms:R.uniforms,vertexShader:R.vertexShader,fragmentShader:R.fragmentShader,side:R.side,defines:{...R.defines,CAST:1}}),z=v(b),k=n("STRAND",5.61,20,0,49,75);k.caster=v(k.stand);const M=H2(e,b,z,x.caster,k),{stand:A}=n("FOREST",4.5,238,44,523,1400);return n("FOREST",8.1,265,408,1052,2020),n("FOREST",12.5,251,855,1555,2980),{draw(R,S){i.some(({stand:y})=>y.visible)&&o.refresh(R),b.visible&&x.select(S),u.visible&&h.select(S),k.stand.visible&&k.list.select(S),M(R)},trees:i.filter(R=>R.type==="FOREST"||R.type==="BANK").map(R=>R.stand),update(R){l(R),d(R),p(R);for(const{stand:S,ceiling:y,submit:m}of i)S.visible=R.altitude<y,S.visible&&m&&(m(e.cartesian.value.x,e.cartesian.value.y),S.visible=S.geometry.instanceCount>0);f.visible&&=R.clearance<119,u.visible&&=R.clearance<52,k.stand.visible&&=R.clearance<67,b.visible&&=R.clearance<89,A.material.uniforms.belt.value.z=b.visible?41:0}}}const kt=18;function Qn(t,e){const a=[];for(let o=-3;o<=12;o++){const s=4*2**o;let l=1;o>=3&&o<=5&&(l=2),e&&o===2&&(l=2),e&&o>=3&&o<=5&&(l=4),o===6&&(l=e?4:2),o===7&&e&&(l=2),t&&(l=Math.max(1,l/2));const d=s/l;a.push({step:d,extent:72*s,side:72*l/kt})}return a}function Wr(t,e=!1){const a=Qn(e,!1),o=Qn(e,!0),s=new $a,l=[],d=[];for(let h=0;h<=kt;h++)for(let b=0;b<=kt;b++){const x=h*(kt+1)+b;l.push(b,h,0),b<kt&&h<kt&&d.push(x,x+1,x+kt+1,x+kt+1,x+1,x+kt+2)}s.setAttribute("position",new R0(l,3)),s.setIndex(d);const p=o.reduce((h,b)=>h+4*b.side*b.side,0),c=new f1(new Float32Array(p*4),4);c.setUsage(et);const r=new f1(new Float32Array(p),1);r.setUsage(et),s.setAttribute("region",c),s.setAttribute("band",r),s.instanceCount=0;const i=new q0,n=new Ha,f=Array.from({length:4},()=>new K0);function u(h){h.updateMatrixWorld();const b=h.fov<34?o:a;i.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),n.setFromProjectionMatrix(i);const x=t.altitude.value,v=t.terrainBase.value,z=t.cartesian.value,k=t.planetUp.value,M=Math.cos(z.x/Je);for(let m=0;m<4;m++){const g=n.planes[m],w=g.normal,T=w.dot(k);f[m].set(w.dot(t.mapEast.value),w.dot(t.mapNorth.value)*M,g.distanceToPoint(v)-x*T+Math.max(0,T*4320))}const A=t.craftHeight.value,R=A>47400?10:A>6200?7:A>1020?5:A>150?3:0,S=Math.sqrt(2*Math.max(x,0)*51e4)+93e3;let y=0;for(let m=R;m<b.length;m++){const{step:g,extent:w,side:T}=b[m],C=kt*g,P=m===R?0:T/2,q=b[m+1]?.step??g,I=C*.72+q*1.56+w*.014+2.4*w*w/Je;for(let U=-T;U<T;U++)for(let j=-T;j<T;j++){if(j>=-P&&j<P&&U>=-P&&U<P)continue;const V=(j+.5)*C,N=(U+.5)*C;let D=0;for(;D<4;D++){const L=f[D];if(L.x*V+L.y*N+L.z<-I)break}D<4||(c.setXYZW(y,j*C,U*C,g,q),r.setX(y++,w))}if(w>=S)break}s.instanceCount=y;for(const m of[c,r])m.clearUpdateRanges(),y&&m.addUpdateRange(0,y*m.itemSize),m.needsUpdate=!0}return{geometry:s,prepare:u}}function ic(t,e,a){const o=new zr,s=new K0,l=new ge(1,1,{generateMipmaps:!0,minFilter:X1}),d=new Me,p=new me,c=new en,r=new w0({vertexShader:e.material.vertexShader,fragmentShader:e.material.fragmentShader,defines:{REFLECTION:1},uniforms:t}),i=Wr(t,!0),n=new B0(i.geometry,r);n.frustumCulled=!1,c.add(n);const f=a.map(w=>{const T=new B0(w.geometry,w.material);return T.frustumCulled=!1,T.renderOrder=w.renderOrder,c.add(T),T}),u=new q0,h=new q0,b=new me,x=new K0,v=new Wo,z=new q0,k=new q0,M=new K0,A=new K0,R=new K0,S=new M0;let y=null,m=-1/0,g;return function(T,C,P){const{planetUp:q,terrainBase:I,altitude:U,waterView:j,mirrorVP:V,mirrorGain:N}=t,D=q.value,L=U.value+s.subVectors(C.position,I.value).dot(D);if(N.value=1-n0.smoothstep(L,900,2650),!N.value||L<0)return;T.getDrawingBufferSize(p);const E=Math.min(.41,Math.sqrt(357e3/(p.x*p.y))),_=Math.ceil(p.x*E),O=Math.ceil(p.y*E),$=t.terrainTime.value,K=P?.visible?P:null;if(K&&(M.copy(D).multiplyScalar(Je+U.value).sub(I.value),R.subVectors(M,A),y===K&&L>90&&$>m&&$-m<.053&&_===l.width&&O===l.height&&R.length()<Math.min(19,.018*L)&&Math.abs(S.dot(C.quaternion))>.99975&&Math.abs(C.projectionMatrix.elements[5]-h.elements[5])<.06&&C.position.distanceToSquared(s.setFromMatrixPosition(u))<6.25&&x.equals(t.solar.value)&&v.equals(t.climate.value))){V.value.multiplyMatrices(z,k.makeTranslation(R.x,R.y,R.z));return}if(K===y&&$>=m&&$-m<1/30&&_===l.width&&O===l.height&&g===L&&u.equals(C.matrixWorld)&&h.equals(C.projectionMatrix)&&b.equals(t.cartesian.value)&&x.equals(t.solar.value)&&v.equals(t.climate.value)){V.value.copy(z);return}y=K,A.copy(M),S.copy(C.quaternion),m=$,g=L,u.copy(C.matrixWorld),h.copy(C.projectionMatrix),x.copy(t.solar.value),b.copy(t.cartesian.value),v.copy(t.climate.value),l.setSize(_,O),o.position.copy(C.position).addScaledVector(D,-2*L),o.up.set(0,1,0).applyQuaternion(C.quaternion).reflect(D),o.lookAt(C.getWorldDirection(s).reflect(D).add(o.position)),o.aspect=C.aspect,o.fov=2*Math.atan(Math.tan(C.fov*Math.PI/360)*1.14)*180/Math.PI,o.near=.5,o.far=C.far,o.updateProjectionMatrix(),o.updateMatrixWorld(),i.prepare(o),z.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),V.value.copy(z),T.getClearColor(d);const G=T.getClearAlpha();T.setRenderTarget(l),T.setClearColor(0,0),T.clear();for(let W=0;W<f.length;W++)f[W].visible=L<444&&a[W].visible;P?.visible&&c.add(P),T.render(c,o),P?.visible&&c.remove(P),T.setRenderTarget(null),T.setClearColor(d,G),j.value=l.texture}}const lc=`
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
`,cc=`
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
  // At aircraft height a footprint covers many individual crests, but
  // the mean tilt still follows broad swell. Fade that residual tilt as
  // a pixel grows to cover several entire wave trains.
  float low=1.-smoothstep(7500.,21300.,altitude);
  if(low>.001){
    vec2 swell=textureLod(seaSlope,xy/3945.-terrainTime*vec2(.001,.002),1.3).rg-.5;
    facet-=low*vec2(swell.x,swell.y)*.054;
  }
  vec2 variance=vec2(.0011+.00079*velocity,.0048*velocity+.002);
  variance=mix(variance,vec2(.003+.00192*velocity,.003+.00316*velocity),low);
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
  vec3 irradiance=mix(vec3(15.13,11.37,5.64),vec3(14.1,13.85,13.45),low);
  vec3 spec=irradiance*glint*incident*direct*mix(.893,.948,smoothstep(.27,.63,sun))*smoothstep(-.009,.054,day);
  float grazing=pow(1.-view,4.);
  vec3 sea=vec3(.0046,.0179,.029)*(.31+.81*direct);
  sea+=vec3(.047,.122,.245)*(.12+grazing*.92)*smoothstep(-.14,.21,day);
  // The unbroken daytime sea also returns diffuse skylight through
  // suspended matter. It is visible between small clouds at high sun.
  sea+=vec3(.026,.074,.096)*smoothstep(.2,.61,day)*(.32+.68*direct);
  return sea+spec;
}
vec3 sea(vec2 xy,float h,vec3 eye,vec3 light,vec3 up,float dist,float direct){
  float unresolved=smoothstep(2020.,8180.,altitude)*smoothstep(3600.,8410.,dist);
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
    deep+=vec3(.008,.044,.058)*(.27+.68*shoal)*(.72+.59*foam.b);
    // Dredging extends through the tidal cuts. Keep the bright shallow
    // response on the banks and darken the sediment under the fairway.
    vec2 city=bayPoint(xy);
    float basin=1.-smoothstep(2030.,4800.,length(city-vec2(-910.,-180.)));
    deep*=mix(vec3(1.),vec3(.49,.405,.516),basin*smoothstep(1.,4.,-h));
    sky=mix(sky,vec3(.56,.63,.71),.23-.15*basin);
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
`,Kr=Zt+Go+lc+`
varying vec3 point;
varying vec2 patchXY;
varying vec4 slopeJacobian;
varying float sunVis;
`,fc=`
#include <common>
#include <logdepthbuf_pars_vertex>
`+Kr+`
attribute vec4 region;
attribute float band;
${_r}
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
}`,dc=`
#include <common>
#include <logdepthbuf_pars_fragment>
`+Kr+`
uniform sampler2D cliff,grain,moss,river,pebbles,ortho,leafNormals;
uniform vec3 planeDir;
uniform float craftHeight;
float heightTex(vec2 uv,float l){return reliefAt(uv,l)*1.28;}
${qi}
${cc}
${J1}
${Za}
${W2}
${Nr}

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
    float elevation=max(deck()+cloudDepth()*.387-max(h,0.),0.)/R;
    float path=2./(mu+sqrt(mu*mu+2.*elevation));
    float longitudeScale=1./max(.2,length(cross(up,axis)));
    vec2 tangent=vec2(dot(solar,east),dot(solar,north)*longitudeScale);
    shift=mix(shift,tangent*path,smoothstep(10500.,28500.,altitude));
  }
  float direct=lit*sunVis;
  if(direct>0.){
    float shade=weatherCover(xy,shift,mu,max(h,0.),dist);
    float opacity=mix(.78,.963,smoothstep(10000.,29000.,altitude))*smoothstep(.24,.883,shade);
    direct*=1.-mix(opacity,.951*shade,marineLayer());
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
}`;function uc(t,e,a,o){const[s,l,d,p,c,r,i,n,f,u,h]=o;for(const T of o)T.wrapS=T.wrapT=v1,T.anisotropy=T===p||T===c?4:2;r.wrapS=r.wrapT=Tn,r.flipY=!1,r.needsUpdate=!0,f.flipY=!1,f.needsUpdate=!0,h.flipY=!1,h.needsUpdate=!0;const b=new Uint16Array(a.length),x=new Uint16Array(4608);for(let T=0;T<x.length;T++)x[T]=Sr.toHalfFloat(T-512);for(let T=0;T<a.length;T++)b[T]=x[a[T]+512];function v(T,C,P,q=1){const I=q===1?new m1(T,C,P):new Zi(T,C,P,q);return I.format=Q1,I.type=Ko,I.wrapS=I.wrapT=Tn,I.generateMipmaps=!0,I.magFilter=Y1,I.minFilter=X1,I.needsUpdate=!0,I}const z=v(b.subarray(0,Gt*Qt),Gt,Qt),k=v(b.subarray(Gt*Qt),Ce.width,Ce.height,2),M={...e,vegetation:{value:r},ortho:{value:f},leafNormals:{value:u},seaSlope:{value:h},cliff:{value:s},barkMap:{value:i},barkNormal:{value:n},grain:{value:l},moss:{value:d},heights:{value:z},contours:{value:k},river:{value:p},pebbles:{value:c},craftHeight:{value:0},groveVP:{value:new q0},mapGain:{value:0},shadeMap:{value:null},waterView:{value:null},mirrorVP:{value:new q0},mirrorGain:{value:0}},A=new w0({uniforms:M,vertexShader:fc,fragmentShader:dc}),R=Wr(M),S=new B0(R.geometry,A);S.frustumCulled=!1,S.renderOrder=48,t.add(S);const y=rc(t,M,a);function m(T){y.update(T),M.craftHeight.value=T.clearance}const g=ic(M,S,y.trees);function w(T,C,P){R.prepare(C),y.draw(T,C),g(T,C,P)}return{update:m,uniforms:M,mesh:S,reflect:w}}const hc=""+new URL("rings-r9Yon9Wt.bin",import.meta.url).href,pc=""+new URL("ranges-DQtuyYQu.gz",import.meta.url).href,mc=""+new URL("irradiance-tKdsZq3A.gz",import.meta.url).href;function Gr(t,e,a){const o=new Set,s=[],l=t.children.map(d=>[d]);l.push(e.children.filter(d=>d!==a),[a]);for(const d of l){const p=[];for(const c of d)c.traverse(r=>{!r.isMesh||!r.castShadow||o.has(r.geometry)||(o.add(r.geometry),p.push(r))});p.length&&s.push(p)}return s}function xc(t,e,a,o){const s=new Uint8Array(o),l=Gr(t,e,a).flat().map(c=>c.geometry);if(l.reduce((c,r)=>c+r.attributes.position.count,0)!==s.length){console.warn("Geometry changed. Run npm run bake to update the baked visibility.");return}let p=0;for(const c of l){const r=new Uint8Array(c.attributes.position.count);for(let i=0;i<r.length;i++)r[i]=255-s[p++];c.setAttribute("cover",new u1(r,1,!0))}}function vc(t,e,a,o){const s=Gr(t,e,a).at(-1);if(s.reduce((p,c)=>p+c.geometry.attributes.position.count*4,0)!==o.byteLength)throw Error("Cockpit geometry changed. Run npm run bake.");let d=0;for(const{geometry:p}of s){const c=p.attributes.position.count*4;p.setAttribute("aperture",new u1(new Uint8Array(o,d,c),4,!0)),d+=c}}function bc(t){const e=new Set,a=[];for(const o of t.children){const s=[];o.traverse(l=>{!l.isMesh||!l.castShadow||e.has(l.geometry)||(e.add(l.geometry),s.push(l))}),s.length&&a.push({root:o,meshes:s})}return a}function gc(t,e){const a=new Uint8Array(e);let o=0;const s=bc(t).flatMap(d=>d.meshes);if(s.reduce((d,p)=>d+p.geometry.attributes.position.count*3,0)!==a.length)throw Error("Rebuild the yard light field with npm run bake");for(const{geometry:d}of s){const p=o+d.attributes.position.count*3;d.setAttribute("electric",new u1(a.subarray(o,p),3,!0)),o=p}}const yc=""+new URL("daylight-BkCtX89q.gz",import.meta.url).href,wc=""+new URL("visibility-BNDoXAyA.bin",import.meta.url).href,Mc=""+new URL("visibility-VkALRdkW.gz",import.meta.url).href,kc=new Set(["battle","reset","takeover","camera","hud","help","pause","resume","close","escape","fullscreen","sound","finish","regroup"]),V0=t=>document.querySelector(t);function zc(t,e,a,o,s,l){const d=!!document.body.dataset.demo,p=V0(".brand div").firstChild,c=V0("#speed"),r=V0(".assist"),i=V0("#boost"),n=V0(".ruler i"),f=V0("#reticle"),u=V0("#panel"),h=V0("#hud"),b=V0("#regroup"),x=V0("#mode"),v=V0('[data-hold="ShiftLeft"]'),z=V0('[data-hold="Space"]'),k=F(),M=V0("#phase"),A=V0("#height"),R=V0("#trip"),S=V0(".assist b"),y=V0("#lever");let m=-1,g=-1,w=-1,T=-1,C=-1,P=0;function q(E){C=na.indexOf(E),m=y1.indexOf(E),g=la.indexOf(E),w=ia.indexOf(E),T=ra.indexOf(E),hr(t,E),s(),e.reset(),j()}let I="",U=!1;function j(E=""){if(!E&&t.battle&&l.readout?.complete)return V("reset");o.reset(),I=E,u.hidden=!E,u.classList.toggle("pause",E==="pause"||E==="finish"),u.classList.toggle("finished",E==="finish"),V0("#headline").textContent=E==="finish"?l.readout.stage!=null?"Harbor secured":"Chase complete":E==="pause"?"Flight paused":"Flight controls",E==="finish"&&(V0("#result").textContent=l.readout.stage!=null?"Planetary Defense  ·  "+Math.floor(l.readout.time/60)+"m "+Math.floor(l.readout.time%60)+"s  ·  "+l.readout.eliminations+(l.readout.eliminations===1?" kill  ·  ":" kills  ·  ")+l.readout.lost+(l.readout.lost===1?" loss":" losses"):l.readout.eliminations+" personal kills  ·  "+l.readout.enemies+" escaped"),V0(".resume").firstChild.textContent=E==="finish"?"Fly again ":"Resume flight "}function V(E){if(d&&!kc.has(E))return;if(E==="regroup"&&t.battle&&!I){l.readout.join(t),o.reset(),s(),e.reset();return}if(E==="finish")return j("finish");if(I==="finish"&&["help","pause","resume","escape","close"].includes(E)&&(E="reset"),E==="battle"||E==="reset"&&t.battle){C=T=w=g=m=-1,l.start(),s(),e.reset(),j();return}if(E==="dock"&&(E="reset"),E==="survey"){e.survey();return}if(E==="dim"||E==="bright"){t.ev=Math.min(5,Math.max(-4,t.ev+(E==="bright"?.333:-.333)));return}if(E==="light"){P=(P+1)%3;return}if(E==="formation"){q(na[(C+1)%na.length]),e.crewView(C);return}if(E==="weather")return q(ra[(T+1)%ra.length]);if(E==="worksite")return q(ia[(w+1)%ia.length]);if(E==="trees")return q(la[(g+1)%la.length]);if(E==="previousView"||E==="nextView"){const O=E==="previousView"?-1:1,$=m<0?O>0?-1:0:m;return q(y1[($+O+y1.length)%y1.length])}if(An[E])return q(An[E]);if(E==="takeover"&&!I){t.guided&&o.neutral(),t.guided=!1;return}if(E==="descent"&&t.guided){I&&j(),t.guided=!1,o.reset();return}const _={descent:0,fire:87,mountains:153,soundings:180}[E];if(_!==void 0){C=T=w=g=m=-1,t.reset(),t.guided=!0;for(let O=0;O<_*120;O++)t.step(1/120,_s);s(),e.reset(),j();return}if(E==="sound"){const O=a.toggle();V0('.tools [data-do="sound"]').setAttribute("aria-pressed",String(O)),D(V0("#sound-state"),O?"On":"Off")}E==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})),E==="hud"&&(U=!U,h.hidden=U,D(V0("#hud-state"),U?"Off":"On")),E==="reset"&&(C=T=w=g=m=-1,t.reset(),s(),e.reset(),j()),E==="help"&&j(I==="help"?"":"help"),(E==="pause"||E==="escape")&&j(I?"":"pause"),(E==="resume"||E==="close")&&j(),I||(E==="camera"&&e.toggle(),E==="wrist"&&e.insertView(),E==="consoles"&&e.consoleView(),E==="wing"&&e.inspect(),E==="crew"&&(e.crewView(),s()),E==="assist"&&!t.battle&&(t.guided=!1,t.assist=!t.assist))}for(const E of document.querySelectorAll("[data-do]"))E.addEventListener("click",()=>{V(E.dataset.do),E.blur()});u.addEventListener("click",E=>{E.target===u&&j()}),document.fullscreenEnabled||(V0('[data-do="fullscreen"]').hidden=!0);const N={value:-1,mode:!1};function D(E,_){E&&E.textContent!==_&&(E.textContent=_)}function L(E,_){if(U)return;const O=Math.round(t.velocity.length());O!==N.value&&(c.textContent=String(O).padStart(3,"0"),N.value=O);const $=t.battle?t.lever:O/(ji+4998*t.travel),K=Math.max(0,Math.min(100,Math.round(100*$)))+"%";n.style.width!==K&&(n.style.width=K);const G=t.altitude,W=t.clearance,B=t.guided;b.hidden=!t.battle||l.readout.offset<960;const Z=t.battle&&l.readout.stage!=null;D(p,Z?"Planetary Defense":"MERIDIAN"),D(b.lastChild,Z?" Align to objective":" Rejoin squadron"),D(x,t.battle?t.jet?"JET":"SPACE":""),D(v,t.jet?"Airbrake":"Drift"),D(z,t.jet?"Burn":"Boost");const t0=t.battle?l.readout.phase:t.range<13e3?"ORBITAL SHIPYARD":G>58500?"ORBITAL TRANSFER":t.heat>.22?"ATMOSPHERIC ENTRY":G>6900?"UPPER ATMOSPHERE":G>900?"ALPINE RANGE":"LOW ALTITUDE",s0=Math.max(0,Math.ceil(180-t.routeTime)),p0=Math.floor(s0/60)+"∶"+String(s0%60).padStart(2,"0");D(S,t.assist?"ON":"OFF"),r?.classList.toggle("free",!t.assist),D(y,t.battle?"THR  "+Math.round(t.lever*100)+"%":"");const H=C>=0?"FORMATION  "+(C+1)+" / "+na.length:T>=0?"WEATHER  "+(T+1)+" / "+ra.length:w>=0?"LABORATORY  "+(w+1)+" / "+ia.length:g>=0?"WOODLAND  "+(g+1)+" / "+la.length:"SURVEY  "+String(m+1).padStart(2,"0")+" / "+y1.length;D(M,e.panel?.toUpperCase()||(t.lens?H:t0)),D(R,B?"Manual":"Descent"),document.body.classList.toggle("guided",B),A.hidden=!t.departed;const X=W>5e3?(G/1e3).toFixed(1)+" KM ASL":Math.max(0,Math.round(W))+" M AGL";D(A,t.lens&&e.nose?Math.round(E.fov)+"°   "+(t.ev>=0?"+":"")+t.ev.toFixed(1)+" EV":B&&s0?p0+"  /  "+X:X),D(i,t.airbrake?"BRAKE":t.drifting?"DRIFT":t.boost>.1?t.jet?"BURN":"BOOST":t.heat>.25?"HOT":"BOOST");const Q=_>.72;Q!==N.mode&&(document.body.classList.toggle("cabin",Q),N.mode=Q),i.style.opacity=String(t.airbrake||t.drifting||t.heat>.25?1:Math.min(t.boost*1.6,1));const{pointer:J,orbit:o0}=o.look;let u0=0,P0=0,ve=!(Z&&l.readout.respawn)&&!I&&!o0&&!e.wing&&!e.nose&&!e.panel;if(J&&!B)u0=J.x,P0=J.y;else if(t.departed||_>.01){k.set(0,0,-1).applyQuaternion(t.orientation).transformDirection(E.matrixWorldInverse),ve&&=k.z<-.1&&!Q,k.applyMatrix4(E.projectionMatrix);const H0=Math.max(_,e.aligned)**3;u0=k.x*H0,P0=k.y*H0}f.style.visibility=ve?"visible":"hidden",ve&&(N.x!==u0||N.y!==P0)&&(f.style.transform=`translate3d(${u0*50}vw, ${-P0*50}dvh, 0) translate(-50%, -50%)`,N.x=u0,N.y=P0)}return{run:V,update:L,get reading(){return P===0?0:P===1?1:.24},get paused(){return!!I}}}const Ia=F(0,-19.977,4),Qr=new M0().setFromAxisAngle(F(.274,.288,.917).normalize(),-.246).multiply(new M0(-.236,-.012,.067,.969).normalize()),ka=F(0,-50,-15),Ua=(t,e,a)=>F(t,e,a).sub(Ia).applyQuaternion(Qr).add(Ia).add(ka),S0=14605523,d0=10922409,l0=5396314,Se=1513242,zt=12025381,He=Math.PI/2,Ae=[-1,1];function Sc(t,e,a,o,s){const d=Ia.clone().add(ka).clone().lerp(Ua(0,-20.66,4),.5),p=ka.length();t(...Ia.toArray(),new M0().setFromUnitVectors(F(0,0,1),ka.clone().normalize()),()=>{for(const r of[0,p])s.tube(0,0,r,1.267,.57,l0,20),a.tube(0,0,r+.28,1.405,.13,d0,24);for(let r=0;r<4;r++)t(0,0,0,[0,0,r*He],()=>{a.tube(-.764,.764,p*.5,.089,p,d0,8),a.tube(-.512,.578,p*.5,.072,p,r%2?S0:zt,6);for(let i=0;i<20;i++){const n=(i%2?1:-1)*.747,f=i*p/20;a.beam([n,.764,f],[-n,.764,f+p/20],.099,d0),a.box(0,.761,f,1.63,.12,.19,i%3?l0:d0),i%5===2&&o.box(.02,.772,f+.73,1.37,.45,1.39,r%3?S0:l0)}});s.tube(0,0,p/2,.427,p,l0,12)}),o.barrel(d.x,d.y,Array.from({length:15},(r,i)=>{const n=Math.PI*.97*(i/14-.5);return[d.z+1.76*Math.sin(n),1.76*Math.cos(n)]}),S0,32,!0);const c=Ua(0,0,0);t(...c.toArray(),Qr,()=>Ac(t,e,a,o,s))}function Ac(t,e,a,o,s){const l=i0(147038);function d(r,i){s.barrel(0,0,[[r-.51,i],[r-.421,i+.021],[r-.388,i+.021],[r-.305,i],[r-.092,i*.71],[r+.023,i*.63]],d0,48,!0);for(let n=0;n<12;n++)t(0,0,0,[0,0,Y*n/12],()=>{a.beam([0,i,r-.32],[0,.67*i,r+.046],.053,l0,.097);for(const f of[-.064,.043])a.tube(.123,.98*i,r-.28+f,.033,.33,zt,6);a.box(0,.895*i,r-.184,.21,.193,.132,n%3?d0:Se,[-.35,0,0]),a.tube(0,.614*i,r+.057,.053,.115,l0,7)});s.barrel(0,0,[[r,.641*i],[r+.09,.639*i],[r+.18,.56*i],[r+.297,.56*i],[r+.301,.511*i],[r+.18,.518*i]],l0,40),a.tube(0,0,r+.114,.511*i,.105,d0,40),a.tube(0,0,r+.153,.48*i,.051,l0,40),s.tube(0,0,r+.163,.454*i,.063,d0,40);for(const n of Ae)a.box(n*.352*i,.06,r+.223,.1,.44,.087,zt)}function p(r,i,n,f,u){for(let h=0;h<f;h++)t(0,0,0,[0,0,Y*h/f+He],()=>{for(let b=0;b<n;b++){if((b+h+u)%4===1)continue;const x=(b+.5-n*.5)*i/n,v=.31*i/n;for(const z of Ae)a.box(0,r+.018,x+v*z,.104,.072,.091,l0);a.hose([[0,r+.036,x-v],[0,r+.107,x-v],[0,r+.139,x-v+.041],[0,r+.138,x+v-.056],[0,r+.117,x+v],[0,r+.042,x+v]],.026,(h+b)%5?zt:S0,5,8)}})}t(0,-25.89,4,[He,0,0],()=>{s.barrel(0,0,[[-5.96,1.05],[-5.49,1.48],[-5.13,1.89],[-4.89,2.12],[4.94,2.12],[5.18,2.03]],l0,48,!0),e.coat(()=>qs(e,2.151,-4.9,4.99,12238529,6),.5),p(2.158,9.8,6,8,1),d(5.471,2.15);for(let r=0;r<8;r++){const i=2.104*Math.cos(r*Y/8),n=2.104*Math.sin(r*Y/8);a.tube(i,n,5.071,.079,.267,d0,9)}for(let r=0;r<3;r++){const i=.81+r*.174;a.hose([[i,-1.21,-5.48],[i,-1.98,-4.66],[i,-2.089,-3.48],[i,-2.033,1.6],[i,-2.157,3.21],[i,-2.014,4.78],[.845,-1.23,5.43]],.076,r===1?zt:l0,6,20)}for(let r=0;r<8;r++){const i=r*1.241-4.42;a.box(.991,-1.97,i,.69,.36,.112,d0,[0,0,.046]),s.box(-1.71,-1.39,i,.613,.416,1.16,r%4?l0:S0,[0,0,.673])}for(const r of Ae)t(r*2.14,0,-.614,[0,r*He,0],()=>{a.tube(0,0,.027,.449,.176,l0,28),a.tube(0,0,.119,.338,.107,d0,24),a.tube(0,0,.166,.292,.049,Se,24);for(let i=0;i<8;i++)a.tube(.382*Math.cos(i*Y/8),.382*Math.sin(i*Y/8),.128,.03,.051,S0,8)})}),t(0,-28.339,8.362,[0,0,.025],()=>{s.barrel(0,0,[[-2.797,1.32],[-2.316,1.37],[-2.145,1.797],[-1.886,2.04],[1.613,2.04],[1.81,2.017]],l0,48,!0),e.coat(()=>qs(e,2.073,-1.729,1.713,12041926,2),.564);const i=[[-.016,0],[-.01,.012],[0,.014],[.01,.012],[.016,0]],n=(f,u,h)=>F(Math.cos(f)*(2.073+h),Math.sin(f)*(2.073+h),u);for(let f=0;f<16;f++){const u=Y*f/16,h=(f+12)%16;if(!(h===3||h===11))for(const b of Ae){const x=b*.839;for(const v of[-.625,-.448,.421,.627]){const z=i.map(([k,M])=>Array.from({length:7},(A,R)=>n(u+.027+R*.056,x+v+k,.0058+M)));a.surface(z,10398904,!1,!1)}for(const v of[.027,.187,.36]){const z=[-.67,-.625,0,.625,.67].map((k,M)=>i.map(([A,R])=>n(u+v+A/2.073,x+k,M===0||M===4?.003:.008+R)));a.surface(z,v===.187?11449791:8753564,!1,!1)}if(f%3!==2){const v=u+.25,z=n(v,x+b*.284,.012);a.box(...z.toArray(),.017,.154,.047,1514274,[0,0,v]);for(let k=0;k<5;k++){const M=n(v+.012*k-.024,x+b*.284,.022);a.box(...M.toArray(),.004,.013,k%2?.021:.013,11443068,[0,0,v])}}}}p(2.073,3.41,2,16,2);for(let f=0;f<16;f++)t(0,0,0,[0,0,Y*f/16],()=>{for(let u of Ae)s.box(0,2.073-.006,u*1.812,.801,.153,.215,d0),a.box(.205,2.073+.075,u*1.81,.142,.009,.061,Se),a.box(-.21,2.073+.067,u*1.811,.059,.037,.09,l0);if(a.box(.392,2.073-.011,1.972,.044,.065,.452,l0),f===7){for(const u of Ae)o.box(.006,2.073-.02,.984*u,.421,.164,.482,S0,[.07*u,-.061,.018]),a.box(-.192,2.073+.06,.976*u,.083,.036,.39,d0),a.tube(.077,2.073+.083,1.129*u,.042,.082,l0,8,[He,0,0]);for(const u of[.074,.122])a.hose([[u,2.073+.049,-.98],[u+.053,2.073+.164,-.72],[u+.028,2.073+.191,-.44],[u,2.073+.18,.35],[u+.009,2.073+.148,.726],[u,2.073+.081,.96]],.019,l0,5)}else f%4===3&&(a.box(0,2.073+.027,0,.248,.136,.526,d0),t(0,2.073+.188,0,[-He,0,0],()=>{a.tube(0,0,0,.277,.29,l0,20),a.tube(0,0,.158,.22,.068,Se,20),a.tube(0,0,.219,.071,.128,l0,12),a.box(0,.019,.287,.104,.043,.072,zt,[.211,.013,.136]);for(let u=0;u<5;u++){const h=Y*u/5+.158;a.tube(Math.sin(h)*.251,Math.cos(h)*.251,.163,.021,.064,S0,6)}for(let u=0;u<5;u++)a.tube(.154*Math.sin(u*Y/5),.154*Math.cos(u*Y/5),.205,.02,.078,d0,6)}))});s.barrel(0,0,[[1.88,2.058],[2.395,2.096],[2.403,2.039],[1.883,2.027]],(f,u)=>u>=42&&u<=47||u===8||u===9?null:f===1?S0:d0,64);for(let f=0;f<40;f++)f>=26&&f<=30||t(0,0,0,[0,0,f*Y/40],()=>{a.tube(0,2.104,2.246,.019,.064,Se,6,[He,0,0]),f%6===1&&a.box(.101,2.12,2.126,.071,.048,.202,l0)});for(let f of Ae){const u=f>0?1.51:-1.17;o.box(1.032,-1.866,u,.369,.266,.623,S0,[.132,-.271,.517]),a.hose([[.841,-1.89,u+.163],[.892,-2.156,u+.312],[1.179,-2.064,u+.273],[1.335,-1.749,u-.009],[1.414,-1.624,u-.214]],.037,d0)}s.barrel(0,0,[[1.781,2.052],[1.91,1.916],[2.195,1.36],[2.349,.854],[2.39,.667]],(f,u)=>u%4===0?l0:d0,36,!0);for(let f=0;f<16;f++){const u=f*Y/16;t(0,0,0,[0,0,u],()=>{a.beam([0,.786,2.407],[0,1.964,1.887],.05,l0,.074),!(f===0||f===4||f===9||f===12)&&(s.box(0,1.942,2.125,.621,.094,.467,l0),a.box(.376,1.928,2.1,.062,.124,.477,l0),a.box(.273,1.994,2.254,.127,.085,.056,zt))})}for(const f of Ae)o.box(-1.48,f*.857,2.128,.421,.587,.514,S0,[.041,.167,f*.458]),a.box(.458,f*.442,2.453,.107,.229,.127,d0);a.tube(0,0,2.419,.688,.16,Se,36),o.tube(0,0,2.553,.527,.22,S0,28),a.tube(0,0,2.677,.482,.091,l0,26),a.tube(0,0,2.747,.314,.072,d0,22),a.box(0,0,2.812,.314,.108,.087,Se);for(let f=0;f<3;f++)a.hose([[-.376,.165,2.599],[-.97,.239+f*.081,2.442],[-1.068,.041,2.391],[-1.526,-.482,2.114]],.042,f===2?Se:d0);o.box(1.08,-.94,2.377,.617,.42,.614,S0,[.093,-.16,-.413]),a.tube(1.08,-.94,2.839,.178,.471,Se,15),a.tube(1.08,-.94,3.109,.266,.085,d0,21)}),s.box(0,-34.81,3.122,3.13,7.35,.422,l0);for(let r of Ae){s.box(r*1.642,-34.867,3.131,.184,7.335,.743,d0),a.tube(r*1.698,-34.972,3.379,.072,7.173,zt,8,[He,0,0]),a.beam([r*1.71,-37.82,3.08],[r*.93,-31.17,2.164],.112,d0);for(let i=0;i<5;i++){const n=-32.163-i*1.319,f=l(.57,1.16),u=r*.78;if(!(i===1&&r===-1)){o.box(u,n,3.222+.5*f,1.432,1.21,f,a0(S0,l(.48,1.01))),a.box(u,n,3.23+f,1.216,.982,.094,l0),a.tube(u-.194,n,3.302+f,.341,.157,d0,15),a.tube(u-.194,n,3.395+f,.251,.082,Se,14);for(let h=0;h<4;h++)a.box(u+.309+h*.078,n,3.337+f,.041,.783,.16,d0);a.hose([[u-.334,n+.331,f+3.27],[u-.384,n+.687,f+3.174],[u-.187,n+.702,3.574],[u+.361,n+.623,3.357]],.047,i%2?S0:l0)}}}t(.517,-20.416,5.759,[.226,.05,.012],()=>{for(const r of Ae){a.beam([1.26*r,1.291,-.672],[1.23*r,-.857,.54],.12,d0),a.beam([1.23*r,-.857,.54],[.42*r,.671,2.38],.094,d0);for(let i=0;i<5;i++){const n=.204*i;a.hose([[1.23*r,.88,-.191],[1.541*r,-.771,.444],[1.32*r,-.926,.81+n],[.42*r,.514,1.33+n],[.11*r,.434,2.056]],.041,i===1?zt:i%3?S0:Se)}}s.box(-.067,-.071,.971,1.216,1.47,1.614,l0),o.box(.422,-.314,1.314,.918,1.113,1.82,S0,[.08,.031,-.426]);for(let r=0;r<4;r++)a.tube(-.331+r*.211,-.923,1.3,.077,.497,r%3?S0:zt,11,[He,0,0]);a.tube(0,.342,2.626,.187,1.294,d0,12),o.box(-.37,.191,2.388,.85,.719,.843,d0,[.215,-.013,.023]),a.box(.29,.032,2.612,.377,.639,.277,Se)});for(const r of Ae){for(let i=0;i<2;i++){const n=1.84+.137*i;a.hose([[1.21*r,-30.972,4.96],[n*r,-30.379,5.411],[n*r,-29.881,5.61],[n*r,-28.967,5.64],[n*r,-25.64,5.514],[n*r,-24.935,5.41],[1.17*r,-24.31,5.337]],.047,i===1?l0:d0),a.hose([[1.31*r,-31.286,4.37],[1.606*r,-31.114,4.638],[1.847*r,-30.839,4.273],[2.12*r,-30.68,3.916],[2.21*r,-30.423,3.579],[2.107*r,-29.76,3.46]],.058,i===0?d0:S0)}for(let i=0;i<6;i++)a.box(1.892*r,-29.83+i*.82,5.546,.319,.087,.162,l0);t(r*1.387,-31.041,4.938,[.448,r*.691,.137],()=>{o.box(0,0,0,.479,.295,.659,S0),a.box(0,-.17,.099,.336,.128,.32,l0),a.tube(0,-.247,.099,.109,.113,d0,12,[He,0,0]);for(let i of Ae)a.beam([.22*i,-.29,.38],[.18*i,.41,-.677],.051,d0)});for(let i=0;i<4;i++){const n=-32.3-i*1.69;a.hose([[1.62*r,n+.32,3.39],[1.88*r,n+.29,3.61],[1.87*r,n-.294,3.58],[1.63*r,n-.324,3.4]],.041,i%2?l0:S0),a.box(1.56*r,n-.157,3.107,.36,.537,.254,l()>.5?d0:S0)}}const c=[[-.51,-30.687,5.25],[-.829,-31.371,5.618],[-.784,-31.95,6.024],[-.294,-31.886,9.89],[-.668,-33.654,5.624],[-.382,-33.812,5.069],[-.23,-33.644,4.211]];for(let r=0;r<c.length-1;r++){const i=F(...c[r]),n=F(...c[r+1]).sub(i),f=n.length(),u=new M0().setFromUnitVectors(F(0,0,1),n.normalize());t(...c[r],u,()=>{const h=r%2?[0,He,0]:[He,0,0];a.tube(0,0,0,.322,.687,l0,20,h);for(const b of Ae){const x=r%2?[.351*b,0,0]:[0,.351*b,0];o.tube(...x,.272,.135,S0,16,h),a.tube(...x,.184,.153,d0,16,h)}if(t(0,0,0,h,()=>{for(let x of Ae){a.tube(0,0,.411*x,.238,.036,l0,16),a.tube(0,0,.434*x,.162,.029,Se,14),a.tube(0,0,.455*x,.147,.035,r===3?l0:d0,14),a.box(-.023,0,.478*x,.154,.063,.034,l0),o.box(-.062,.119,.368*x,.331,.299,.241,10328453,[.295,.093,1.282]),a.hose([[-.281,.154,.157*x],[-.224,.259,.442*x],[.083,.267,.51*x],[.248,.077,.472*x],[.291,.145,.217*x]],.034,S0);for(let v=0;v<6;v++)a.tube(.201*Math.sin(v*Y/6),.201*Math.cos(v*Y/6),.438*x,.022,.033,S0,6)}const b=Array.from({length:6},(x,v)=>Array.from({length:16},(z,k)=>{const M=k*Y/16,A=l(.306,.389)-.053*Math.max(0,Math.abs(2.5-v)-1);return F(A*Math.cos(M),A*Math.sin(M),v*.128-.32+l(-.035,.035))}));o.surface(b,(x,v)=>v===11||v===12?null:11774104,!1),a.box(.192,-.261,.12,.219,.163,.246,d0,[.165,.21,-.643]),a.hose([[.03,.093,-.415],[.16,.246,-.428],[.31,.324,-.257],[.292,.365,.171],[.102,.367,.304],[0,.21,.461]],.036,S0,5,9)}),a.hose([[-.34,.051,-.21],[-.44,.182,.062],[-.441,.108,.371],[-.176,0,.561]],.036,r%2?l0:S0),a.tube(0,0,f*.5,.154,f,l0,12),f>2){a.tube(.113,.131,f*.5,.021,f-.401,d0,6),a.hose([[.161,.109,.386],[.207,.08,.647],[.119,.134,1.031],[.104,.149,f-.591],[.137,.227,f-.231]],.031,l0);for(let b=0;b<4;b++)a.box(.184,.007,.619+b*.076,.017,.148,.038,b===0?l0:S0);a.box(.181,.044,f-1.076,.046,.107,.293,d0),o.barrel(0,0,[[.235,.149],[.36,.183],[.478,.171],[f-.48,.162],[f-.31,.189],[f-.204,.14]],9933963,24);for(const b of[.367,.426,f-.376,f-.445])a.tube(0,0,b,.192,.054,d0,16);a.box(.201,0,f-.568,.115,.167,.239,Se)}else o.box(0,0,f*.5,.451,.388,f*.64,S0,[.051,.034,.178])})}}function Tc(t,e,a,o,s,l){const r=t.extensions.has("EXT_color_buffer_float")?Ko:Wa,i=new an(256,{type:r,generateMipmaps:!0,minFilter:Ka,depthBuffer:!1}),n=new tn(.35,22e5,i);n.coordinateSystem=t.coordinateSystem,n.updateCoordinateSystem();const f=new ge(256,256,{type:r,depthTexture:new Ar(256,256,l?Tr:Rr)}),u=new ge(256/2,256/2,{type:r,depthBuffer:!1}),h="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",b={value:Math.log2(2200001)},x={value:new me(.35*22e5/(22e5-.35),.35/(22e5-.35))},v=Vr(s,f.depthTexture,h,b,x),z=v.uniforms;z.screenHeight.value=u.height,z.slope.value.set(-1,-1),z.guard.value.set(2,2);const k=new w0({uniforms:{surface:{value:f.texture},cloud:{value:u.texture},depth:{value:f.depthTexture},cutoff:{value:l?x.value.x/90-x.value.y:Math.log2(91)/b.value}},vertexShader:h,fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),M=new Z1,A=new B0(new Js(2,2),v);A.frustumCulled=!1;const R=new ge(18,18,{type:r,depthBuffer:!1}),S=new w0({uniforms:{field:{value:i.texture}},vertexShader:h,depthWrite:!1,depthTest:!1,fragmentShader:`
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
    `}),y=new K0,m=new K0,g=new Wo;o.setProbe(i.texture,R.texture);let w=0,T=-1/0;function C(q){const I=s.terrainTime.value,U=m.distanceToSquared(s.solar.value)>1e-6||!g.equals(s.climate.value),j=y.distanceToSquared(q);if(!w||U||j>4e3*4e3){const E=s.altitude.value,_=s.engagement.value*n0.smoothstep(E,6e3,18e3)*(1-n0.smoothstep(E,41e3,49e3)),O=160+_*Math.min(1740,.06*E),$=_>0?.65:E<24e3?1.2:18;if(!U&&j<O*O&&I>=T&&I-T<$)return;y.copy(q),g.copy(s.climate.value),m.copy(s.solar.value),T=I,w=6}const V=6-w,N=n.children[V],D=t.getRenderTarget(),L=a.visible;n.position.copy(a.position),n.updateMatrixWorld(!0),a.visible=!1,t.setRenderTarget(f),t.clear(),t.render(e,N),a.visible=L,z.basis.value.setFromMatrix4(N.matrixWorld),z.from.value.subVectors(n.position,s.terrainBase.value),A.material=v,t.setRenderTarget(u),t.render(A,M),A.material=k,i.texture.generateMipmaps=V===5,t.setRenderTarget(i,V),t.render(A,M),V===5&&(t.setRenderTarget(R),A.material=S,t.render(A,M)),t.setRenderTarget(D),w--}function P(){for(let q=0;q<6;q++)C(a.position)}return{init:P,take:C}}function Rc(t,e,a,o,s,l){const d=a.localToWorld(Ua(6.25,-28.7,9.61)),p=a.children.find(f=>f.material===l),{labEnvironment:c,reflected:r}=l.uniforms,i=new K0;let n;return function(u,h){const b=a.position.distanceTo(u);if(r.value=1-n0.smoothstep(b,305,450),b>=450||i.distanceToSquared(h)<1e-6)return;if(!n){const k=new an(128,{type:t.extensions.has("EXT_color_buffer_float")?Ko:Wa,minFilter:Ka,generateMipmaps:!0});n=new tn(.17,22e5,k),n.position.copy(d),c.value=k.texture}const x=[p,o,s],v=x.map(k=>k.visible),z=t.autoClear;try{t.autoClear=!0;for(const k of x)k.visible=!1;n.update(t,e),i.copy(h)}finally{t.autoClear=z,x.forEach((k,M)=>k.visible=v[M])}}}function Cc(t,e,a){const o=new gr(2.34,2.34,1);o.translate(0,0,.5);const s={time:{value:0},power:{value:0},noise:{value:e}},l=new w0({uniforms:s,transparent:!0,side:kr,depthWrite:!1,blending:mt,vertexShader:`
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
    }`});for(const d of t.outlets){const p=new B0(o,l);p.position.set(0,0,1.111),p.frustumCulled=!1,d.add(p)}return(d,p)=>{const c=.071+p.throttle*.45+p.boost*.53+p.kick*.25;s.time.value=d,s.power.value=c,a.power.value.set(d,c,p.boost);for(let r=0;r<2;r++){const i=t.outlets[r],n=t.jets[r],f=r===0?-1:1,u=.966+.071*c+.022*p.kick;i.scale.set(u,u,1-.063*p.boost),i.rotation.set(.083*p.spin.x-.03*p.spin.z*f+.04*p.vector.y,.08*p.spin.y-.04*p.vector.x,0),n.scale.setScalar(3.89+2.2*c+.69*p.kick),n.material.opacity=.249+.37*c+.024*Math.sin(41*d)}}}function Dc(t,e,{home:a,helmet:o,panel:s},l,d,p){const r=new an(192,{type:t.extensions.has("EXT_color_buffer_float")?Ko:Wa,minFilter:Ka,generateMipmaps:!0}),i=new tn(.046,5,r),n=new K0(0,1.473,-3.291),f=new w0({uniforms:{cabin:{value:r.texture},center:{value:n},solar:{value:Ie},pits:{value:d},weight:{value:0}},vertexShader:`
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
      }`,side:Ji,transparent:!0,depthWrite:!1,blending:mt}),u=new B0(l.geometry,f);u.renderOrder=82,u.visible=!1,e.add(u),s.uniforms.seat.value=n,p.uniforms.cabinFrame.value=e.matrixWorld,p.uniforms.scuffs.value=d;let h=-1,b=0;const x=new Me;return function(z,k=!1){if(u.visible=z>.943,p.uniforms.surround.value=k?r.texture:null,!u.visible&&!k){h=-1;return}if(f.uniforms.weight.value=n0.smoothstep(z,.945,.998),h>=0&&++b%2)return;const M=t.getRenderTarget(),A=t.getClearAlpha();if(t.getClearColor(x),t.setClearColor(0,0),e.updateWorldMatrix(!0,!1),i.quaternion.copy(e.quaternion),i.position.copy(n).applyQuaternion(i.quaternion).add(e.position),i.updateMatrixWorld(!0),s.uniforms.inside.value=null,o.visible=!1,h<0){r.texture.generateMipmaps=!0;const R=t.autoClear;t.autoClear=!0,i.update(t,a),t.autoClear=R,h=0}else r.texture.generateMipmaps=h===5,t.setRenderTarget(r,h),t.clear(),t.render(a,i.children[h]),h=(h+1)%6;t.setRenderTarget(M),o.visible=!0,s.uniforms.inside.value=r.texture,t.setClearColor(x,A)}}function Pc(){let t,e,a,o,s,l,d,p,c,r=!1,i=-1,n=!1,f=!1;function u(){const z=t=new AudioContext,k=(m,g=0)=>{const w=z.createGain();return w.gain.value=g,w.connect(m),w},M=(m,g,w,T)=>{const C=z.createBiquadFilter();return C.type=g,C.frequency.value=w,C.Q.value=T,C.connect(m),C},A=z.createDynamicsCompressor();A.threshold.value=-13,A.knee.value=9,A.ratio.value=7,A.attack.value=.003,A.release.value=.124,A.connect(z.destination),e=k(A),a=M(e,"lowpass",750,.59);const R=z.createBuffer(1,z.sampleRate*5,z.sampleRate),S=R.getChannelData(0);for(let m=0;m<S.length;m++)S[m]=Math.random()*2-1;const y=z.createBufferSource();y.buffer=R,y.loop=!0,s=k(M(a,"lowpass",112,3.1)),l=k(M(a,"bandpass",618,.75)),d=k(M(a,"highpass",950,1.8)),c=z.createStereoPanner(),c.connect(d),y.connect(s),y.connect(l),y.connect(c),y.start(),p=k(a),o=[29.37,29.92,43.7,58.4,87.6,116.9,175.3,350.1,354.2].map((m,g)=>{const w=z.createOscillator();w.type=g===2||g===4?"triangle":"sine",w.frequency.value=m;const T=z.createStereoPanner();return T.pan.value=g%2?-.39:.39,T.connect(p),w.connect(k(T,[.099,.096,.079,.068,.051,.031,.013,.006,.005][g])),w.start(),{oscillator:w,hz:m}})}function h(z,k,M,A,R,S=.011){const y=t.createOscillator(),m=t.createGain();y.type="triangle",y.frequency.setValueAtTime(k,z),y.frequency.exponentialRampToValueAtTime(M,z+R*.42),m.gain.setValueAtTime(1e-4,z),m.gain.exponentialRampToValueAtTime(A,z+S),m.gain.exponentialRampToValueAtTime(1e-4,z+R),y.connect(m).connect(a),y.start(z),y.stop(z+R),y.onended=()=>{y.disconnect(),m.disconnect()}}function b(){return t||u(),r=!r,r&&t.resume(),i=-1,r}function x(z,k,M){if(!t)return;const A=t.currentTime;if(!r||M){e.gain.setTargetAtTime(0,A,.04),i=-1;return}if(A-i<.021)return;const R=z.throttle,S=z.boost,y=Math.min(1.35,z.velocity.length()/Li),m=Math.min(1,Math.abs(z.vector.x)+Math.abs(z.vector.y)+z.spin.length()*.59);S>.17&&!n&&(h(A,91,29,.64,1.08),h(A,171,55,.27,.52),h(A+.054,174,48,.21,.74),h(A+.102,354,921,.04,.72),n=!0),S<.068&&n&&(h(A,264,61,.123,.64),n=!1),z.jolt>.24&&!f&&h(A,129,28,.37,.57),f=z.jolt>.13;const g=(w,T,C)=>w.setTargetAtTime(T,A,C);i<0&&g(e.gain,.71,.071),g(a.frequency,(1240+R*890+840*S)*(1-.66*k),.13),g(s.gain,.28+.58*R+.59*S+.66*z.kick+.52*z.jolt,.041),g(l.gain,.041+.114*R+.113*S+.31*z.kick,.084),g(d.gain,.008+.039*y+.166*m+.19*z.jolt+.31*z.heat+.17*z.air*y+.077*Math.max(0,z.vector.z),.047),g(c.pan,z.vector.x*.53,.053),g(p.gain,.39+.44*R+.46*y+.21*S,.089);for(const{oscillator:w,hz:T}of o){const C=T>150?1+.45*R+.68*S+.23*y:1+.14*R+.12*S+.132*y;g(w.frequency,T*C,T>150?.257:.129)}i=A}function v(z){if(!t||!r)return;const k=t.currentTime;z==="pulse"?(h(k,680,126,.125,.084,.0019),h(k,186,46,.41,.134,.003),h(k+.005,85,33,.32,.201,.006)):(h(k,z==="impact"?123:81,27,.47,.91),h(k+.014,319,68,.108,.43),h(k+.087,89,29,.23,.68))}return{toggle:b,update:x,event:v}}function Ec(t){const e=new T0,a=new e0(5.65),o=new e0;a.fair([[-8,.175,-.09,.24],[-5,.62,-.45,.67],[-1,1.381,-.77,1.23],[2,1.6,-.92,1.45],[4.2,1.02,-.61,.9]],13421247,.694,12,1),a.fair([[-5,.22,.41,.75],[-1.44,.67,1,2.01],[.9,.654,1.23,1.67]],2239024,.85,12,1);for(const s of[-1,1])a.plate([[s,-4],[s*2.3,-2.7],[s*8.3,3.88],[s*8.1,4.8],[s*5.51,4.63],[s,2.3]],-.45,.012,8750464,.072),a.plate([[s*3.44,-1.1],[s*4.26,-.19],[s*4.26,3.85],[s*3.44,3.41]],.013,.026,10370337),a.tube(s*7.74,-.224,3,.188,4.24,3290168,8),a.barrel(s*1.82,.142,[[-3.63,.366],[-1.32,.814],[1.6,.903],[2.1,.866],[4.57,.744]],(l,d)=>l===1?11644840:d%2?4276809:2698289,10,!0),a.beam([s*1.76,.21,1.82],[s*3.24,2.634,4.58],.137,6645353,1.36),o.tube(s*1.82,.14,4.602,.524,.154,a0(6867967,9),10),o.box(7.74*s,-.22,5.11,.192,.148,.13,a0(16071697,8)),a.tube(s*1.82,.142,3.88,.836,.42,4869976,10),a.tube(s*1.82,.142,4.38,.796,.28,1448222,10),a.tube(s*3.672,.073,1.77,.164,3.63,7632250,7);return a.mesh(e,t.hull,!1),o.mesh(e,t.lights,!1),e}function qc(t,e){const a=i0(1131),o=[];for(let f=0;f<13;f++){const u=new T0,h=new e0(6),b=new e0;t.add(u);const x=f<5?260:920;u.position.set(a(-.68,.68)*x,a(-.2,.26)*x,-x*a(.51,2.2));for(let v=0;v<29;v++){const z=a(-.56,.56)*x,k=a(-.45,.45)*x,M=a(-.57,.7)*x;let A=(.075+.88*a()**4)*x*.0035;v===0&&(A*=3);const R=a0(a()<.3?10260345:5328460,a(.44,1.26)),S=[a(0,6),a(0,6),a(0,6)];h.box(z,k,M,A*1.71,A*.43,A,R,S),v%4===0&&h.box(z+A*.56,k,M,A*.37,A*2.03,A*.32,3355190,S),v%10===0&&b.box(z,k,M,A*.21,A*.31,A*1.46,a0(16766364,1.13),S)}h.mesh(u,e.rail,!1),b.mesh(u,e.lights,!1),o.push(u)}const s=new De,l=[];for(let f=0;f<1820;f++)l.push(a(-125,125),a(-125,125),a(-125,125));s.setAttribute("position",new R0(l,3));const d=new w0({uniforms:{time:{value:0},intensity:{value:1}},vertexShader:`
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
    }`,depthWrite:!1,transparent:!0,blending:mt}),p=new on(s,d);p.frustumCulled=!1,t.add(p);const c=new De,r=new Float32Array(l.length*2);for(let f=0;f<l.length;f+=3){const u=l[f],h=l[f+1],b=l[f+2];r.set([u,h,b,u,h,b],f*2)}c.setAttribute("position",new R0(r,3));const i=new w0({uniforms:{time:d.uniforms.time,velocity:{value:F()}},transparent:!0,blending:mt,depthWrite:!1,vertexShader:`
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
      }`}),n=new Mr(c,i);return n.frustumCulled=!1,t.add(n),(f,u,h)=>{n.visible=!!h&&u>16,n.visible&&i.uniforms.velocity.value.copy(h);for(let b=0;b<o.length;b++){const x=f*(.006+74e-5*b);o[b].rotation.set(-x*.416,x*(b%2?1:-1),x*.28)}d.uniforms.time.value=f,d.uniforms.intensity.value=.62+Math.min(.63,u*.0039)}}function jc(t,e,a){const o=Ec(e),s=qc(t,e),l=[],d=[{points:[[-131,53,-376],[-51,92,-483],[388,184,-907],[949,-90,-1589],[1812,-375,-2807],[1779,395,-3815],[102,439,-4357],[-91,-164,-2148],[-99,-83,-959]],speed:73,count:4,offset:.029,scale:1.32},{points:[[433,-31,-724],[176,26,-528],[-53,99,-841],[-123,32,-1653],[559,-207,-2495],[1542,286,-1673],[945,69,-857]],speed:58,count:3,offset:.051,scale:1.27},{points:[[-120,68,480],[13,34,45],[58,29,-245],[143,13,-580],[146,-270,-1483],[522,-621,-1027],[444,-172,580]],speed:101,count:3,offset:.985,scale:.94},{points:[[663,316,-2368],[-242,611,-2491],[-822,928,-1211],[144,572,100],[573,263,-654]],speed:93,count:5,offset:.01,scale:1.33},{points:[[-92,-56,-314],[-38,24,-796],[240,321,-2835],[2658,1285,-3561],[1825,280,1259],[-435,-258,842]],speed:126,count:3,offset:.225,scale:1.03}];for(const{points:M,speed:A,count:R,offset:S,scale:y}of d){const m=new bo(M.map(w=>F(...w)),!0);m.arcLengthDivisions=640;const g=m.getLength();for(let w=0;w<R;w++){const T=new el;T.scale.setScalar(y),T.isTraffic=!0,a.push(T);const C=Math.ceil(w/2),P=C*(w%2?-1:1);l.push({obj:T,curve:m,length:g,speed:A,offset:S-C*33/g,side:P})}}const p=l.length,c=o.children.map(({material:M,geometry:A})=>{const R=new d1(A,M,p);return R.instanceMatrix.setUsage(et),R.frustumCulled=!1,t.add(R),R}),r=new R0(new Float32Array(p*6),3);r.setUsage(et);const i=new De;i.setAttribute("position",r);const n=new on(i,new w0({transparent:!0,depthWrite:!1,blending:mt,vertexShader:`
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
    `}));n.frustumCulled=!1,t.add(n);const f=F(),u=F(),h=F(),b=F(),x=F(),v=F(0,1,0),z=F(),k=new q0;return(M,A,R)=>{let S=0;for(const y of l){const m=(1+y.offset+M*y.speed/y.length)%1;y.curve.getPointAt(m,u),y.curve.getTangentAt(m,h),y.curve.getTangentAt((m+.012)%1,x),b.crossVectors(h,v).normalize(),y.obj.position.copy(u).addScaledVector(b,y.side*29),y.obj.position.y+=y.side*8,k.lookAt(z,h,v),y.obj.quaternion.setFromRotationMatrix(k),y.obj.rotateZ(-.285-x.dot(b)*1.28+.078*y.side),y.obj.updateMatrix();for(const g of c)g.setMatrixAt(S,y.obj.matrix);for(let g=0;g<2;g++)f.set(g?1.82:-1.82,.14,4.828).applyMatrix4(y.obj.matrix),r.setXYZ(2*S+g,f.x,f.y,f.z);S++}for(const y of c)y.instanceMatrix.needsUpdate=!0;r.needsUpdate=!0,s(M,A,R)}}function Lc(t){const e=t.getContext(),a=e.getExtension("WEBGL_debug_renderer_info"),o=a?e.getParameter(a.UNMASKED_RENDERER_WEBGL):"",s=/swiftshader|llvmpipe|software/i.test(o),l=matchMedia("(pointer:coarse)").matches,d=s?72e4:l?154e4:372e4,p=Math.min(t.capabilities.maxTextureSize,s?1536:l?2048:4096),c=s?0:Math.min(t.capabilities.maxSamples,l?2:4);return{budget:d,shadowSize:p,samples:c}}function Fc(t,e,a,o){let s=1,l=0,d=0,p=0,c=0,r=1;function i(){const n=Math.max(1,innerWidth),f=Math.max(1,innerHeight),u=Math.min(devicePixelRatio,Math.sqrt(o.budget/(n*f)))*s;t.aspect=n/f,t.updateProjectionMatrix();const h=n*f*u*u>264e4?Math.min(2,o.samples):o.samples;e.resize(n*u,f*u,s<.7?0:h),a.setDensity(f*u),r=1.5}return window.addEventListener("resize",i),i(),n=>{if((r-=n)>0||n===0||document.hidden||(d+=n,l++,d<1.4))return;const f=l/d;l=0,d=0,p=f<48?p+1:0,c=f>58?c+1:0,p>=2&&s>.56?(s=Math.max(.56,s*(f<30?.72:.86)),i(),p=0):c>=6&&s<1&&(s=Math.min(1,s+.07),i(),c=0)}}const mn=Math.sqrt(27)/2,Ja=.083;let Ns=Ja/mn;for(let t=0;t<8;t++)Ns=Ja/(mn*Math.sqrt(1-Ns));const We=768,Rt=256,q1=256,Bt=Math.PI/(Rt*2);function Ic(t,e){let a=Ns;const o=Math.max(t,1e-5)*mn;let s=Math.sqrt(1/(o*o)-a*a*(1-a)),l=0;const d=4*Rt;let p=0;for(;p<Rt*12;p++){p<=d&&e&&!(p&1)&&(e[p/2]=a);const c=a*(1.5*a-1),r=3*a-1,i=s*r,n=3*s*s+r*c,f=a;if(a+=Bt*(s+Bt*(c*.5+Bt*(i/6+Bt*n/24))),s+=Bt*(c+Bt*(i*.5+Bt*(n/6+Bt*(9*s*c+r*i)/24))),a>=1||a<=0){a<=0&&(l=Bt*(p+f/(f-a)));break}}return e&&p<d&&e.fill(l?0:1,(p>>1)+1),l}function Uc(){const t=new Uint16Array(4*We*(Rt+2)),e=Sr.toHalfFloat,a=new Float64Array(2*Rt+1),o=new Float64Array(We),s=new Float64Array(We);for(let p=0;p<We;p++){const c=p-q1,r=1+(c<0?-((c/q1)**2):5*(c/(We-1-q1))**2),i=Ic(r,a);o[p]=Math.asin(r*Ja),s[p]=i?Math.PI-i:-10;const n=e(i?Math.sin(i):0),f=e(i?-Math.cos(i):0);for(let u=0;u<=Rt;u++){const h=4*(u*We+p);t[h]=e(a[u]),t[h+1]=e(a[u+Rt]),t[h+2]=n,t[h+3]=f}}let l=q1+1;for(let p=0;p<We;p++){const c=.56*p/(We-1);for(;l<We-1&&s[l]<c;)l++;const r=n0.clamp((c-s[l-1])/(s[l]-s[l-1]),0,1),i=n0.lerp(o[l-1],o[l],r);t[4*((Rt+1)*We+p)]=e(n0.lerp(i,c,n0.smoothstep(c,.245,.514)))}const d=new m1(t,We,Rt+2,Cr,Ko);return d.minFilter=d.magFilter=Y1,d.needsUpdate=!0,d}const Xr=`
uniform sampler2D rayPaths;
const float shadowAngle=${Ja};
const float rays=${We}.;
const float entries=${Rt}.;
const float criticalIndex=${q1}.;
`,Vc=`
${Xr}
uniform vec3 singularity,polar;
vec4 diskEmission(float radius,vec2 az,float phase){
  float inv=inversesqrt(max(.94,radius));
  float shear=radius*.58-phase*inv*inv*inv;
  vec2 tangent=vec2(cos(shear),sin(shear));
  vec2 wind=mat2(tangent.x,tangent.y,-tangent.y,tangent.x)*az;
  vec2 st=vec2(.08,.32)*wind+vec2(radius*.19,phase*.11);
  vec4 n=texture2D(noise,st);
  vec4 n2=texture2D(noise,vec2(.41,.085)*wind+vec2(radius*.954,.027*n.g)+.029*n.xz);
  float stream=radius+.066*(n.g-.5)+.049*(n2.g-.5);
  float knots=texture2D(noise,vec2(stream*2.8,.072*wind.y)+wind*.142).x;
  float filaments=texture2D(noise,wind*vec2(.527,.375)+vec2(stream*.796+phase*.14,.13*phase)).g;
  float density=max(.035,.045+.663*n.x+.276*n2.g+.48*knots+.315*(filaments-.46));
  float teeth=sin(stream*43.+n.r*6.2+wind.x*4.);
  float fine=sin(stream*109.+n.g*7.6+2.13*n2.r);
  // Integrate narrow filaments over each pixel as a grazing ray
  // traverses many radial scales close to the photon orbit.
  float footprint=length(vec2(dFdx(radius),dFdy(radius)));
  float broad=1.-smoothstep(.025,.092,footprint);
  float narrow=1.-smoothstep(.007,.034,footprint);
  float bands=.68+.21*teeth*broad+.137*fine*narrow;
  float opacity=smoothstep(1.042,1.241,stream)*(1.-smoothstep(2.18,4.83,stream));
  float doppler=clamp(.52+.399*az.x*inv,0.,1.);
  float heat=exp(-1.23*max(0.,stream-1.19))*(.39+1.42*doppler*doppler);
  vec3 gas=mix(vec3(.88,.262,.086),vec3(1.,.806,.572),smoothstep(.029,.641,heat));
  gas=mix(gas,vec3(1.04,.969,.928),smoothstep(.24,.938,heat)*.69);
  float falloff=mix(.4,1.,1.-smoothstep(3.,4.2,footprint));
  return vec4(gas*bands*density*density*heat*opacity*falloff*5.06,opacity);
}

vec3 lens(vec3 d,vec3 sky,float px){
  float z=dot(singularity,d);
  if(z<.865||altitude<8400.)return sky;
  vec3 east=normalize(cross(singularity,polar)),north=cross(east,singularity);
  vec3 x=.991*east-.134*north,y=.134*east+.991*north;
  vec2 uv=vec2(dot(x,d),dot(y,d))/shadowAngle;
  float r=max(.00001,length(uv));
  vec2 a=r>.00001?uv/r:vec2(1.,0.);
  float width=max(.0005,px/shadowAngle);
  // Intersect the ray plane with the inclined equatorial plane.
  // A second encounter lies exactly pi radians further around the orbit.
  const float tilt=.071;
  float angle=atan(tilt,-a.y);
  float u=r<1.?criticalIndex*(1.-sqrt(max(0.,1.-r))):
     criticalIndex+(rays-1.-criticalIndex)*sqrt(max(0.,(r-1.)*.2));
  vec2 addr=vec2((u+.5)/rays,(angle*entries/PI+.5)/(entries+2.));
  vec4 hit=textureLod(rayPaths,addr,0.);
  vec2 rad=1./max(vec2(.076),2.58*hit.rg);
  vec2 az=normalize(vec2(a.x*sin(angle),-cos(angle)*sqrt(1.+tilt*tilt)));
  float clock=terrainTime*.031;
  vec4 first=diskEmission(rad.x,az,clock), second=diskEmission(rad.y,-az,clock);
  vec3 direction=hit.a*singularity+hit.b*(x*a.x+y*a.y);
  float black=smoothstep(1.-width,1.+width,r);
  vec3 col=space(direction)*black;
  float dr=abs(r-1.);
  float photon=exp(-dr/(width+.0027))*.018/(width+.0027);
  vec3 warm=vec3(1.,.796,.579);
  col+=first.rgb+(1.-.89*first.a)*(second.rgb*.58+warm*photon*.69);
  // Unresolved scattering and low frequency stray light. The render
  // pipeline handles the sharp highlights and the lens bloom.
  col+=warm*(.044*exp(-dr*7.1)+.084*exp(-abs(uv.y)*12.-abs(uv.x)*.67));
  col+=vec3(.029,.024,.023)*exp(-r*.65)*smoothstep(.75,1.51,r);
  return mix(sky,col,smoothstep(.869,.922,z)*smoothstep(8400.,23300.,altitude));
}`,Xn=F(.442,.503,-1).normalize(),gs=.044,za=F(-.048,.325,-1).normalize(),Yr=674e4,_c=za.clone().multiplyScalar(Yr/.111).sub(Ys),Nc=F(0,1,0).projectOnPlane(za).normalize().applyAxisAngle(za,.27).multiplyScalar(Math.sqrt(1-.249**2)).addScaledVector(za,.249),Yn=F(4520688,624381,-12393461),Zn=85600,Bc=`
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
`,Jn=`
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
`;function Oc(t,e,a,o,s){const l=new m1(new Uint8Array(s),4096,1,Cr);l.generateMipmaps=!0,l.minFilter=X1,l.magFilter=Y1,l.needsUpdate=!0;const d={rayPaths:{value:null},singularity:{value:new K0},polar:{value:new K0(0,1,0)},ringProfile:{value:l},giantCenter:{value:_c},giantRadius:{value:Yr},ringPole:{value:Nc}};o.wrapS=e.wrapS=a.wrapS=v1;const p=new De;p.setAttribute("position",new R0([-1,-1,0,3,-1,0,-1,3,0],3));const c=new w0({uniforms:{...t.params,giant:{value:o},lunar:{value:e},relief:{value:a},satellite:{value:Xn},minorCenter:{value:Yn},minorRadius:{value:Zn},lunarRadius:{value:gs},...d,sun:{value:Ie},planet:{value:Ii},limb:{value:Fi}},depthWrite:!1,vertexShader:`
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
    ${Zt}
    uniform vec3 sun,planet;
    uniform float limb;
    varying vec3 ray;
    ${Jn}
    ${Bc}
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
    ${Vc}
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
    }`}),r=new B0(p,c);r.frustumCulled=!1,r.renderOrder=999;const i=i0(1358),n=[],f=[],u=[];for(let z=0;z<44e3;z++){const k=i(0,Y),M=i(-1,1),A=Math.sqrt(1-M*M),R=A*Math.cos(k),S=A*Math.sin(k),y=new K0(R,M,S);if(y.dot(Xn)>Math.sqrt(1-gs*gs))continue;const m=Math.pow(i(),12),g=(.008+i(.005,.053)+.46*m*m)*Math.min(1,3*(1-y.dot(Ie)));n.push(R,M,S),f.push(g*i(.61,1),g*.89,g*i(.76,1.4)),u.push(i(.45,1.1)+m*1.32)}const h=new De;h.setAttribute("position",new R0(n,3)),h.setAttribute("color",new R0(f,3)),h.setAttribute("size",new R0(u,1));const b=new w0({vertexColors:!0,transparent:!0,blending:mt,depthWrite:!1,uniforms:{...t.params,scale:{value:1},...d,minorCenter:{value:Yn},minorRadius:{value:Zn}},vertexShader:`
    ${Jn}
    ${Xr}
    uniform vec3 singularity;
    attribute float size; uniform float scale,altitude,minorRadius; uniform vec3 planetUp,minorCenter; varying vec3 tint;
    uniform vec3 terrainBase;
    void main(){
      vec3 star=position;
      float ca=dot(star,singularity);
      if(ca>.85 && altitude>8400.){
        float a=acos(clamp(ca,0.,1.));
        float angle=textureLod(rayPaths,vec2((a/.56*(rays-1.)+.5)/rays,(entries+1.5)/(entries+2.)),0.).r;
        angle=mix(a,angle,smoothstep(8400.,23300.,altitude));
        vec3 tangent=position-ca*singularity;
        star=cos(angle)*singularity+sin(angle)*tangent/max(.000001,length(tangent));
      }
      vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*star,1.);
      gl_Position=p.xyww;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        gl_Position.z=0.;
      #endif
      gl_PointSize=max(1.,size*scale*1.35);
      tint=color*min(1.,size*size)*smoothstep(14000.,65000.,altitude)*smoothstep(-.32,.13,dot(position,planetUp)+.63*altitude/108000.);
      tint*=1.-smoothstep(.99617,.99665,dot(star,singularity));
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
    void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(tint*exp(-dot(q,q)*13.),1.);}`}),x=new on(h,b);x.frustumCulled=!1,r.add(x);let v=1;return x.onBeforeRender=(z,k,M)=>{b.uniforms.scale.value=M.fov<0?.25:v},r.gravity=z=>{const k=d.singularity.value;z?(d.rayPaths.value??=Uc(),k.set(.414,-.065,-1).normalize().applyQuaternion(z),d.polar.value.set(0,1,0).applyQuaternion(z)):k.setScalar(0)},r.setDensity=z=>{v=Math.min(1.9,z/960)},r}const $c=`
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
}`,Hc=`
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
}`;function Wc(t,e,a,o,s,l,d){const p=Array.from({length:2},()=>new ge(1,1,{type:d,depthBuffer:!1})),c=l.uniforms,r=t($c,{depth:s.depthTexture,img:s.texture,clipAB:c.clipAB.value,logRange:c.logRange.value,px:c.px.value,focus:1,scale:0}),i=t(Hc,{field:p[0].texture,aspect:new me,feather:0});return c.apertureImage={value:null},c.defocus={value:0},function(f,u){const h=u>.001&&f>.12;if(c.defocus.value=h?1:0,!h)return;const b=s.height,x=s.width/b,v=.012/c.slope.value.y,z=.026,k=u*.009*v/(.024*Math.max(.08,f-v)*z),M=Math.min(656,Math.max(1,b>>1)),A=Math.max(1,Math.round(M*x));for(const R of p)R.setSize(A,M);r.uniforms.img.value=c.img.value,r.uniforms.focus.value=f,r.uniforms.scale.value=k,i.uniforms.aspect.value.set(z/x,z),i.uniforms.feather.value=1/(M*z),a.material=r,e.setRenderTarget(p[0]),e.render(a,o),a.material=i,e.setRenderTarget(p[1]),e.render(a,o),c.apertureImage.value=p[1].texture}}function Kc(){const t=document.createElement("canvas"),e=1536,a=1024;t.width=e,t.height=a;const o=t.getContext("2d"),s=i0(4851);o.fillStyle="black",o.fillRect(0,0,e,a);for(let d=0;d<6700;d++){const p=s(0,e),c=s(0,a);o.strokeStyle="rgba(255,255,255,"+s(.04,.39)+")",o.lineWidth=s(.2,1.12),o.beginPath();const r=s(1,4);o.ellipse(p,c,r*.37,r,s(0,6),0,s(.5,5)),o.stroke()}for(let d=0;d<1520;d++){const p=s(0,e),c=s(0,a),r=s(0,6),i=s(4,41);o.strokeStyle="rgba(255,255,255,"+s(.016,.125)+")",o.lineWidth=s(.17,.94),o.beginPath(),o.moveTo(p,c),o.lineTo(p+i*Math.sin(r),c+i*Math.cos(r)),o.stroke()}const l=new Oa(t);return l.wrapS=l.wrapT=v1,l}const er=`
varying vec2 st;
void main(){st=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,Gc=`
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
}`,Qc=`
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
}`,Xc=`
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
}`;function Yc(t,e,a,o){const l=t.extensions.has("EXT_color_buffer_float")?Ko:Wa,d=new ge(1,1,{type:l,depthBuffer:!1}),p=new ge(1,1,{type:l,depthBuffer:!1});let c=!1;const r=new ge(1,1,{type:l,samples:4,depthTexture:new Ar(1,1,a?Tr:Rr)}),i=Array.from({length:6},()=>new ge(1,1,{type:l,depthBuffer:!1})),n=new De;n.setAttribute("position",new R0([-1,-1,0,3,-1,0,-1,3,0],3));const f=new Z1;function u(L,E){const _={};for(const[O,$]of Object.entries(E))_[O]={value:$};return new w0({uniforms:_,vertexShader:er,fragmentShader:L,depthTest:!1,depthWrite:!1})}const h=u(Gc,{img:null,weather:d.texture,lensDepth:r.depthTexture,ground:0,nearThreshold:a?(e.near*e.far/90-e.near)/(e.far-e.near):Math.log2(91)/Math.log2(e.far+1),first:0,px:new me}),b=[0,1].map(()=>new ge(1,1,{type:l,depthBuffer:!1})),x=u(Qc,{radiance:r.texture,cover:d.texture,slope:new me,sunCenter:new K0,reduced:i.at(-1).texture,history:b[0].texture,delta:-1,heightM:0});let v=0;const z=u(Xc,{clouds:d.texture,heightM:0,heat:0,throughGlass:0,iris:b[0].texture,img:r.texture,depth:r.depthTexture,px:new me,source:new K0,previous:new q0,slope:new me,shutter:0,cabin:0,head:new me,glass:Kc(),clipAB:new me(e.near*e.far/(e.far-e.near),e.near/(e.far-e.near)),logRange:Math.log2(e.far+1),time:0,exposure:1.034,engagement:0});i.forEach((L,E)=>z.uniforms["b"+E]={value:L.texture});const k=Vr(o,r.depthTexture,er,z.uniforms.logRange,z.uniforms.clipAB),M=new ge(1,1,{depthBuffer:!1,format:Q1,minFilter:h1,magFilter:h1}),A=u(`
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
    }`,{depth:r.depthTexture,cutoff:a?z.uniforms.clipAB.value.x/84-z.uniforms.clipAB.value.y:Math.log2(85)/z.uniforms.logRange.value});k.defines.NEAR_MASK=1,k.uniforms.openTiles={value:M.texture},k.uniforms.useMask={value:!1};const R=u(`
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
    }`,{air:p.texture,dense:0,packedRows:1,depth:r.depthTexture,clipAB:z.uniforms.clipAB.value,logRange:z.uniforms.logRange.value}),S=new B0(n,z);S.frustumCulled=!1;const y=Wc(u,t,S,f,r,z,l),m=new ge(1,1,{type:l,depthBuffer:!1}),g=u(`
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
    }`,{radiance:r.texture,depth:r.depthTexture,weather:d.texture,cutoff:h.uniforms.nearThreshold.value}),w=new m1(new Uint8Array(4),1,1);w.needsUpdate=!0;let T,C;function P(L){T=L;const E=L.material;E.uniforms.pitting.value=z.uniforms.glass.value,C=new w0({defines:{...E.defines,REFRACT:1},uniforms:{...E.uniforms,background:{value:r.texture},backDepth:{value:r.depthTexture},weatherLayer:{value:d.texture},pixel:z.uniforms.px,frustum:z.uniforms.slope,logRange:z.uniforms.logRange,clipAB:z.uniforms.clipAB},vertexShader:E.vertexShader,fragmentShader:E.fragmentShader,vertexColors:!0,depthTest:!1,depthWrite:!1})}t.autoClear=!1;function q(L,E,_=4){L=Math.round(L),E=Math.round(E),r.samples!==_&&(r.dispose(),r.samples=_),t.setSize(L,E,!1),r.setSize(L,E),M.setSize(Math.ceil(L/4),Math.ceil(E/4)),c=L*E>=1228800;const O=Math.min(.753,Math.sqrt(518400/(L*E))),$=c?Math.max(2,2*Math.round(.5*L*O)):Math.max(1,Math.floor(L*O)),K=Math.max(1,Math.floor(E*O));d.setSize($,K),p.setSize(c?$:1,c?K:1),k.uniforms.screenHeight.value=K;const G=c?2:1;k.uniforms.guard.value.set(Math.ceil(G*L/$+Math.max(2.29,1.18*L/E)+.5),Math.ceil(G*E/K+Math.max(1.18,2.29*E/L)+.5)),z.uniforms.px.value.set(1/L,1/E);for(const W of i)L=Math.max(1,L>>1),E=Math.max(1,E>>1),W.setSize(L,E)}const I=new q0,U=new K0,j=new q0,V=new K0;let N=-1;function D(L,E,_,O,$,K=0,G=0){const W=z.uniforms;W.cabin.value=n0.smoothstep(_,.94,1),W.head.value.set(O.yaw*.5,O.pitch*.5);const B=E-N;W.shutter.value=B>0&&B<.065?Math.min(.79,.0048/B):0,N=E,V.setScalar(0),$&&V.copy($),V.sub(U),U.setScalar(0),$&&U.copy($),V.lengthSq()>24e4&&(W.shutter.value=0),j.makeTranslation(V).multiply(e.matrixWorld),W.previous.value.multiplyMatrices(I,j),W.slope.value.set(1/e.projectionMatrix.elements[0],1/e.projectionMatrix.elements[5]),I.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);const Z=!!T&&T.parent.visible&&T.parent.parent.visible&&e.fov<24&&_<.5;Z&&(T.visible=!1),t.setRenderTarget(r),t.clear(),t.render(L,e),Z&&(T.visible=!0),W.heat.value=o.heating.value,W.engagement.value=o.engagement.value,W.exposure.value=1.034*2**o.exposure.value,W.heightM.value=o.altitude.value;const t0=_>.75&&c;k.uniforms.useMask.value=t0,t0&&(t.setRenderTarget(M),S.material=A,t.render(S,f)),S.material=k,k.uniforms.basis.value.setFromMatrix4(e.matrixWorld),k.uniforms.slope.value.copy(W.slope.value),k.uniforms.from.value.subVectors(e.position,o.terrainBase.value);const s0=c&&W.heightM.value<26300,p0=n0.smoothstep(W.heightM.value,19700,26300),H=s0&&p0===0;if(k.uniforms.detailBudget.value=s0?1-p0:0,k.uniforms.pixelStep.value=H?1/d.width:0,s0&&(p.viewport.z=H?d.width/2:d.width,R.uniforms.packedRows.value=Number(H),R.uniforms.dense.value=p0),t.setRenderTarget(s0?p:d),t.render(S,f),s0&&(S.material=R,t.setRenderTarget(d),t.render(S,f)),Z){m.setSize(r.width,r.height),t.setRenderTarget(m),S.material=g,t.render(S,f);const P0=T.material;T.material=C,t.render(T,e),T.material=P0}W.throughGlass.value=Number(Z);const X=Z?m:r;W.img.value=x.uniforms.radiance.value=X.texture,W.clouds.value=h.uniforms.weather.value=x.uniforms.cover.value=Z?w:d.texture,S.material=h,h.uniforms.ground.value=1-n0.smoothstep(W.heightM.value,4200,19500);let Q=X;for(const P0 of i)t.setRenderTarget(P0),h.uniforms.img.value=Q.texture,h.uniforms.px.value.set(1/Q.width,1/Q.height),h.uniforms.first.value=Q===X?1:0,h.uniformsNeedUpdate=!0,t.render(S,f),Q=P0;S.material=x;const J=x.uniforms,o0=z.uniforms.source.value;o0.copy(Ie).transformDirection(e.matrixWorldInverse);const u0=-o0.z;o0.applyMatrix4(e.projectionMatrix).multiplyScalar(.5).addScalar(.5),o0.z=u0,J.sunCenter.value.copy(o0),J.slope.value.copy(W.slope.value),J.history.value=b[v].texture,J.heightM.value=W.heightM.value,J.delta.value=B>.5?-1:B,v=1-v,t.setRenderTarget(b[v]),t.render(S,f),W.iris.value=b[v].texture,y(K,G),t.setRenderTarget(null),S.material=z,z.uniforms.time.value=E,t.render(S,f)}return{installPane:P,pits:z.uniforms.glass.value,render:D,resize:q,cut(){N=-1}}}const Zc=4e-4,Zr=.903,Sa=[{name:"Cabin services",x:-.668,z:-3.32,w:622,h:778},{name:"Data and video",x:.668,z:-3.32,w:622,h:778},{name:"Power distribution",x:.668,z:-3.033,w:778,h:622}],Va=t=>Zc*622/t.w,uo=1024,Qe=uo*2,Bs=1053209,tr=1579035,Jr=2500138,j1=4737352,Jc=15387218,ei=7542572,ti=9145733,e3=[Bs,Jc,ei,7282731],oi="#e8e6ce",ai=["2","3","5","7½","10","15","20","25"];function t3(t,e,a,o,s){const{w:l,h:d}=a,p=o%2*uo+16,c=Math.floor(o/2)*uo+16,r=(uo-32)/Math.max(l,d);e.save(),e.translate(p,c),e.scale(r,r),e.textAlign="center",e.textBaseline="middle";const i=(m,g,w,T=9,C=oi)=>{e.font="500 "+T+"px Arial, Helvetica",e.fillStyle=C,e.fillText(m,g,w)},n=(m,g,w,T,C=1,P="#c8ccbe")=>{e.beginPath(),e.moveTo(m,g),e.lineTo(w,T),e.lineWidth=C,e.strokeStyle=P,e.stroke()},f=(m,g,w,T,C)=>{e.beginPath(),e.roundRect(m,g,w,T,Math.min(C,w/2,T/2))},u=(m,g,w,T)=>{e.beginPath(),e.arc(m,g,w,0,6.2832),e.fillStyle=T,e.fill()},h=(m,g,w,T,C,P,q)=>t.box(m,-g,C,w,T,P,q),b=(m,g,w,T,C,P,q,I,U)=>{t.coat(()=>t.face([F(m,-g-T,C),F(m+w,-g-T,C),F(m+w,-g,C),F(m,-g,C)],16777215,[[P/Qe,1-(q+U)/Qe],[(P+I)/Qe,1-(q+U)/Qe],[(P+I)/Qe,1-q/Qe],[P/Qe,1-q/Qe]]))};function x(m,g,w,T,C,P,q,I=5){const U=m+w/2,j=(V,N)=>[V,w/2-N,-g-T+N,-g-N,(I-N)*2/(w-2*N),U];t.hull([j(P,0),j(C-1.6,0),j(C,1.45)],q)}const v=(m,g,w,T,C,P,q=7)=>{x(m,g,w,T,C,-20,j1,q),e.fillStyle=P,f(m,g,w,T,q),e.fill(),e.strokeStyle="rgba(221,222,207,.23)",e.lineWidth=1.2,e.stroke();const I=1.45;b(m+I,g+I,w-I*2,T-I*2,C+.17,p+(m+I)*r,c+(g+I)*r,(w-I*2)*r,(T-I*2)*r)};function z(m,g,w,T,C=9){const P=m.length*C*.323+6;if(i(m,g,w,C),!(P>T*.5))for(const q of[-1,1])n(g+q*P,w,g+q*T/2,w),n(g+q*T/2,w,g+q*T/2,w+5)}function k(m,g,w=0,T=5){u(m,g,T+1,"#12161c"),t.barrel(m,-g,[[w,T],[w+1.6,T*.94],[w+2.2,T*.71]],a0(ti,s(.45,1.22)),9,!0);const C=s(-1,1);for(const P of[C,C+1.571])t.box(m,-g,w+2.31,T*1.27,T*.32,.54,tr,[0,0,P])}function M(m,g,w=0,T=15){u(m,g,T+2.2,"#0a0c10");for(const C of[-1,1])u(m,g+C*(T+3),T*.214,"#0d1015");t.barrel(m,-g,[[w-.12,T],[w+1.09,T],[w+2.12,T*.924]],a0(10131852,s(.71,1.11)),16,!0),s()<.11&&t.box(m,-g,w+2.35,T*1.54,1,.43,j1,[0,0,s(-.58,.33)])}function A(m,g,w,T,C=8921911){x(m-T*1.8,g-T*1.45,T*3.6,T*2.9,w+31,w+24,C,4);for(const P of[-1,1])h(m,g+P*1.34*T,T*3.61,3.6,w+13,25,C);t.barrel(m,-g,[[w+30.8,T*.64],[w+32,T*.58],[w+32.5,T*.44]],Jr,12,!0),h(m,g,T*.73,2,w+32.8,.71,Bs),h(m,g-T*1.34,T*3.54,1.13,w+31.2,.6,13926787)}function R(m,g,w=0,T=5,C=16,P=0,q=0){const I=w<0?2:w===4?30:C;if(m+=(l*.5-m)*I*Va(a)/.356,g+=(d*.5-g)*I*Va(a)/.356,w===-1)return M(m,g,q,C*.951);if(w===-2){u(m,g,C+3,"#30151a"),t.barrel(m,-g,[[q,C*1.22],[q+2,C*1.14],[q+2.1,C*.78]],ei,20),u(m,g,C,"#43403c"),n(m-C,g,m+C,g),n(m,g-C,m,g+C);return}const U=w===4;U&&(w=0);const j=a0(e3[w],s(.74,1.18)),V=C/16,N=e.createRadialGradient(m,g,8*V,m+2,g+2,29*V);N.addColorStop(0,"#06070b"),N.addColorStop(1,"rgba(0,0,0,0)"),u(m+2,g+2,29*V,N),t.at(m,-g,q,[0,0,0],()=>{t.m.scale(F(V,V,V));const D=a0(4934473,s(.47,.94));P&&(t.hull([[0,19,-19,19,.24],[2.47,19,-19,19,.24],[3.82,18.14,-18,18,.29]],D),t.box(0,17.55,4.05,28.1,1.27,.97,j1));const L=a0(6644835,s(.31,.91));t.barrel(0,0,[[0,17.41],[4.17,17.7],[5.39,16],[7.14,14.71]],O=>O===1?L:tr,14),t.barrel(0,0,[[6.9,14.6],[13,14.25],[15.64,13.6],[16.36,9.45],[14.62,7.88]],j,16);const E=U?27:16.18;t.barrel(0,0,[[13.88,6.67],[E,6.86]],Bs,12,!0);const _=Math.max(0,ai.indexOf(String(T)));if(b(-5.26,-5.26,10.52,10.52,E+.23,uo+_*92+8,uo+35,79,79),P){const O=P<0?-1:1,$=P===2?[-1,1]:[O];for(const K of $){const G=20*K;t.hose([[G,-18,0],[G,-17,21],[G,-12,24],[G,14,24],[G,18,20],[G,18,0]],3.57,D,8,8),t.box(G,0,10.38,5.8,35,19,j1)}}}),U&&A(m,g,q,C)}const S=(m,g,w)=>n(m,w,g,w,1.1,"#a3a697");function y(){e.fillStyle="rgba(196,186,160,.42)";for(let m=0;m<834;m++)e.fillRect(s(2,l-2),s(1,d-2),s(.16,1.69),s(.22,1.08));e.restore()}return{text:i,line:n,disk:u,rect:h,slab:x,plate:v,screw:k,plug:M,breaker:R,label:z,wire:S,finish:y}}function o3(t){const{text:e,plate:a,line:o,wire:s,screw:l,label:d,breaker:p,rect:c}=t;a(-1,-2,625,782,-6,"#b7b8ae");const r=[134,221,308,422,509,599,704],i=[["SRC","TK A","H₂O","DUMP","PUMP","VENT"],["H₂O","INLET","VENT","VALVE","WASH","HEAT"],["LOOP A","LOOP B","MAIN","AUX","SUMP","RCS"],["VENT","PORT","FLUID","PUMP","STBD","CAB"],["MAP","SEAT","PORT","RIGHT","FLOOD","AIR"],["DECK","BUNK","CABIN","AIRLOCK","FAN","SW 2"],["OXY","TANK","MODULE","RES","H₂O","MON"]],n=[[0,0,1,0,-1,1],[2,0,1,1,1,1],[1,1,0,1,1,-1],[-1,4,2,2,2,-2],[1,0,0,0,-1,2],[0,1,1,1,0,0],[-1,-1,0,0,0,0]],f=[[-1,-1,1],[1,1,1],[1,-1,-1],[3,3,-1],[-1,-1,3],[1,4,3],[0,0,0]],u=[[0,0,1],[-1,-1,-1],[1,1,-1],[4,-1,4],[1,1,1],[1,1,1],[0,0,0]];for(let h=-1;h<=1;h++){const b=h*304,x=Math.max(0,168+b),v=Math.min(622,468+b),z=h===0?"#3c4152":"#404454";a(x,54,v-x,303,0,z,11),a(x,361,v-x,399,0,z,11),h||(d("MAIN  B",317,79,264,11),d("WATER   SUPPLY",296,91,161,8),d("EXTERNAL  HEATERS",307,259,244,8),d("CABIN  SERVICES",327,374,237,8),d("INSTRUMENT  LIGHTS",334,468,226,8),d("ESS  2  CA",319,642,263,10),s(183,457,631));for(let k=0;k<7;k++){const M=r[k];for(let A=0;A<6;A++){const R=196+A*48.65+b;if(R<11||R>614)continue;const S=(h<0?f[k][A-3]:h>0?u[k][A]:n[k][A])??0,y=S<0?0:(A+k)%3===1?2:(k+A)%2?-1:0;p(R,M,S,[3,5,3,5,10,20][(k+A)%6],14.05,y),S>=0&&(e(i[k][A],R,M-32,8.2),e(["1 / 2","VLV","PRI","2 / 3","AUX","HTR"][A],R,M-23,7,"#dbd8c6")),A===2&&S>0&&o(R-19,M-21,R-19,M-1)}}for(const k of[196,363,442])k+b>8&&k+b<615&&l(k+b,78,.1,5.72)}for(const h of[101,456]){c(h,47,26,95,9,15,1447462),c(h,40,32,12,14,9,5658728),c(h-37,743,32,77,8,18,2168882);for(let b=0;b<5;b++)c(h-37+(b-2)*5.3,743,1.74,74,17.8,1.8,3155780)}e("S6B",321,742,14)}function a3(t){const{plate:e,label:a,text:o,line:s,screw:l,rect:d,breaker:p}=t;e(-1,-1,624,780,-6,"#565b5d"),a("MAIN   B",299,21,333,12);const c=[121,221,335,436,546,647],r=[[0,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,-1],[1,1,2,-2,-1,-1],[1,1,1,1,1,2],[0,-1,-1,1,1,1],[0,0,0,-1,-1,-1]],i=[["AUDIO","DECK","SPKR","SET","TALK","MAIN"],["INT","MIC","CONTROL","BUS","NAV","AUX"],["ELEC","ANT","CABLE","FEED","TRIM","LINK"],["CAM A","HEAT","CAM B","CTRL","MON 2","CCTV"],["FLOOD","LIGHT","AUX","CAM R","CAM L","SYNC"],["RIGHT","AUDIO","AUD CTR","NET","RES","TEST"]];for(const n of[-354,0,354]){const f=Math.max(0,126+n),u=Math.min(622,476+n);for(let h=0;h<3;h++){const b=36+218*h;e(f,b,u-f,216,1,h===2?"#525753":"#484e4f",13),d((f+u)/2,b+3,u-f-11,4.1,5.1,8.4,Jr);for(const x of[f+4,u-4])d(x,b+108,7,198,6.1,9.8,3684923);for(const x of[f+16,u-16])l(x,b+12,1,4.3)}for(let h=0;h<6;h++){const b=c[h];for(let x=0;x<6;x++){const v=162+55.15*x+n;if(v<9||v>611)continue;const z=n<0?[[-1,-1],[-1,0],[-1,-1],[1,1],[1,1],[2,2]]:[[0,0,0],[0,0,0],[0,0,0],[1,1,1],[0,0,0],[0,0,0]],k=n?z[h][n<0?x-4:x]??-1:r[h][x];p(v,b,k,[3,5,10,"7½",3,5][x],15.93,(h+x)%4===0?1:-1,1),k>=0&&(o(i[h][x],v,b-38,9.4),o(["PANEL","HTR","P / T","UNIT","CH 1","AUX"][x],v,b-27,8.5))}}}a("KU",217,278,151,11),a("TV",314,372,314,11),a("ESS   2CA",294,577,298,10);for(const n of[167,596])l(326,n,1,6);s(159,723,450,723),o("R14",335,737,17);for(const n of[52,294,547])l(n,737,-5,8)}function s3(t){const{plate:e,rect:a,breaker:o,label:s,line:l,text:d,screw:p}=t;e(-1,-1,780,625,-9,"#939799"),e(0,0,113,551,-3,"#343a3b"),e(661,0,117,551,-3,"#3c4243"),e(124,-1,528,557,-2,"#393e40",13),e(155,10,464,511,0,"#383d3e",11),e(125,562,520,121,-1,"#616768");const c=["FLIGHT  PROCESSORS","POWER  AND  ANNUNCIATORS","CABIN  PRESSURE","STEERING  AND  INSTRUMENTS"],r=[["FLT 3","DATA","BAY 1","BAY 2","ALT","PUMP","PRESS","CONTR","TIMER","SYNC","VOL"],["TACAN","HEAT","TEMP","FIRE","VOLT","RIGHT","CAB","FWD","AFT","LAMP","AUX"],["RAD 1","RAD 2","NOSE","CABIN","SUPPLY","OXY","VALVE","INLET","ECS","FAN","VENT"],["ALT","MLS","ADC","STAR","ACCEL","LEFT","RIGHT","LIGHT","DIM","CH 2","NAV"]];for(let i=0;i<4;i++){const n=[177,254,329,395][i];s(c[i],378,n-48,387,8),d("BCDE"[i],150,n,10),a(385,n+2,425,39,1.42,2.48,3487801);for(let f=0;f<11;f++){const u=194+38.1*f,h=f===10||f===8&&i===2||f===5&&i===3?-1:(i===1||i===3)&&f<2?3:0;o(u,n-(f-5)*.55,h,(i+f)%2?3:5,12.56,f%3===0?-1:1,3),h>=0&&(d(r[i][f],u,n-32,7.2),d(["A1","B2","AC","2 / 3","FWD","AUX"][f%6],u,n-24,7))}}for(const i of[82,476]){const n=i===82?5:8;for(let f=0;f<n;f++){const u=191+f*40;o(u,i,f===2||f===5?4:0,10,13,2,1),f!==2&&f!==5&&a(u,i,16,4,18,3,ti),d(["PUMP","H2O","NAV","CTRL","TRIM","GEN","DATA","AUX"][f],u,i-29,8.1)}}for(const i of[-1,1]){const n=388+i*290;for(const f of[91,450]){a(n,f,31,59,3,11,5527128);for(const u of[-1,1])p(n,f+u*12,8.58,5)}for(let f=0;f<5;f++)o(i<0?13:755,103+f*73,i<0?-1:0,3,12,1,-3);for(const f of[36,165,298,433,513])p(388+i*249,f,-1,5)}for(const i of[-1,1]){const n=388+i*143;a(n,532,80,36,3,9,j1);for(const f of[-1,1])p(n+f*13,532,7.55,6);p(n,22,.2,5)}l(167,117,167,416),l(167,416,602,416),l(602,416,602,117),d("015",392,544,14)}function n3(t,e){const a=[],o=i0(937927),s=new e0(214,74193),l=Ft(Qe,Qe,p=>{p.fillStyle="#0a0b12",p.fillRect(0,0,Qe,Qe),p.textAlign="center",p.textBaseline="middle";for(const[c,r]of ai.entries())p.fillStyle=oi,p.font="bold 48px Arial",p.fillText(r,uo+47+92*c,uo+76);for(const[c,r]of Sa.entries()){const i=s.idx.length,n=s.p.length;s.at(r.x,Zr,r.z,[-Math.PI/2,0,0],()=>{const u=Va(r);s.m.scale(F(u,u,u)),s.at(-r.w/2,r.h/2,0,[0,0,0],()=>{const h=t3(s,p,r,c,o);[o3,a3,s3][c](h),h.finish()})});const f=new wr().setFromArray(s.p.slice(n));a.push({start:i,end:s.idx.length,bounds:f})}});e.inserts.uniforms&&(e.inserts.uniforms.legend={value:l});const d=s.mesh(t,e.inserts);return d.userData.slices=a,d}const mo=F(0,.647,-3.602);function si(t){return-.184*t.x}function ni(t){return .084*t.z+.072*t.y}const ys=2500651,L1=8750465,a1=1381655,Os=4736060;function r3(t,e){const a=new e0(.128,95142);a.at(0,0,0,[-Math.PI/2,0,0],()=>{a.barrel(0,0,[[0,.023],[.048,.025],[.051,.034],[.056,.033],[.076,.028],[.087,.034],[.096,.035],[.103,.029],[.146,.025],[.181,.026],[.196,.031],[.223,.021]],ys,30,!0);for(const[s,l,d,p]of[[.043,.028,.009,L1],[.054,.034,.007,a1],[.068,.031,.006,L1],[.081,.036,.007,Os]])a.barrel(0,0,[[s,l-.003],[s+.002,l],[s+d,l],[s+d+.001,l-.002]],p,32);for(let s=0;s<24;s++){let l=Y*s/24;a.tube(.033*Math.cos(l),.033*Math.sin(l),.055,.00141,.004,a1,5)}}),a.at(0,.0124,0,[0,0,-.048],()=>{a.fair([[-.038,.021,.186,.22],[-.03,.033,.183,.23],[-.014,.041,.177,.234],[.018,.042,.178,.233],[.027,.04,.18,.231],[.031,.037,.18,.227]],ys,.788,24),a.fair([[.026,.039,.18,.229],[.032,.039,.18,.23],[.0336,.037,.181,.228]],3487545,.65,24);for(const s of[-1,1])for(const l of[-1,1])a.tube(s*.031,.205+.017*l,.034,.0023,.002,L1,10),a.tube(s*.031,.205+.017*l,.035,.001,6e-4,ys,6);a.at(-.004,.223,.03,[-.377,.31,.194],()=>{a.barrel(0,0,[[0,.014],[.006,.015],[.008,.013],[.013,.009],[.014,.008]],Os,24,!0),a.barrel(0,0,[[.011,.009],[.018,.007],[.023,.009],[.028,.01],[.03,.0098],[.03,.008],[.026,.0072]],a1,24),a.tube(0,0,.025,.0072,.002,1053203,22);for(let s=0;s<16;s++){const l=s*Y/16;a.tube(.0096*Math.cos(l),.0096*Math.sin(l),.027,63e-5,.004,3882305,5)}});for(const[s,l,d,p]of[[-.021,.195,1655103,.009],[.018,.199,14969903,.011],[-.002,.199,a1,.0063]]){a.tube(s,l,.034,p+.0026,.004,L1,12),a.barrel(s,l,[[.035,p+.001],[.039,p+9e-4],[.041,p]],1052948,20,!0),a.barrel(s,l,[[.039,p*.796],[.043,p*.811],[.045,p*.648],[.0455,p*.33]],d,20,!0);for(let c=-2;c<=2;c++)a.box(s,l+p*c*.213,.0455,p*1.05,68e-5,61e-5,d)}for(const s of[-1,1])a.at(.024*s,.219,.031,[-.38,.195*s,.17],()=>{a.tube(0,0,.003,.009,.009,9536356,8),a.tube(0,0,.009,.007,.005,a1,18),a.barrel(0,0,[[.01,.005],[.013,.006],[.018,.0046]],4472891,18,!0),a.box(0,0,.018,.006,.001,6e-4,a1)})});const o=a.mesh(t,e.trim);return o.position.copy(mo),o}const or=7433576,ar=4999487,ri=3618616,i3=5723733;function l3(t,e,a){const o=new e0(.093,528),s=[[-.016,.143,.026,.038,.009],[-.004,.143,.028,.048,.014],[.008,.142,.027,.052,.021],[.017,.144,.027,.055,.028],[.033,.145,.022,.056,.036],[.045,.146,.023,.056,.037],[.055,.147,.027,.055,.036],[.067,.149,.036,.05,.036],[.079,.151,.04,.045,.033],[.094,.154,.05,.044,.035],[.111,.157,.062,.043,.038],[.124,.158,.07,.038,.036]],l=(c,r,i=0)=>{const[n,f,u,h,b]=s[c],x=r/40*Y,v=Math.cos(x),z=Math.sin(x),k=Math.min(1,Math.max(0,(c-5)*.17)),M=.008*(1-Math.abs(z))*(1+Math.abs(v))-.00298*Math.cos(15*v)*Math.max(0,1-c*.23),A=.00164*Math.sin(9*x+c*.68)*Math.cos(x*.5+c*.41)+43e-5*Math.cos(16*x+c);return F(n-(u-.021)*k*.07-(z*.013+v*.009)*k+M*(c<2?.37:c<5?1:.55),f+v*(h+i+A)-.004*(1-k),u+z*(b+i+A)*(1+.29*k)+.0015*Math.sin(12*v)*Math.max(0,1-c*.12))},d=(c,r,i)=>s.slice(c,r).map((n,f)=>Array.from({length:40},(u,h)=>l(c+f,h,i)));o.surface(d(0,12,0),or,!0,!0,-.05),o.coat(()=>o.surface(d(3,9,.00127),ri,!1,!0,.05));for(const c of[3,8]){const r=Array.from({length:43},(i,n)=>l(c,n,.00164).toArray());o.hose(r,87e-5,i3,6,62);for(let i=0;i<37;i++){const n=(i+.5)*40/37;let f=l(c,n,.0021),u=l(c,n+.61,.0021);const h=c===3?.0016:-.0016;f.x+=h,u.x+=h,o.beam(f.toArray(),u.toArray(),44e-5,8880242,44e-5,5)}}for(let c=0;c<4;c++){const r=.101+c*.0235,i=[-.029,-.035,-.0375,-.034][c],n=r+.0011*c,f=[.0097,.0119,.01207,.0113][c],u=[[.034,r+.001,.037,.012,.011],[.012,r-.001,.041,f*1.07,f*1.06],[-.005,n,.039,f*.957,f*.943],[i*.62,n+71e-5,.033,f*.97,f*1.09],[i*.92,n+.003,.023,f*.928,f],[i,n+.003,.01,f*.961,f],[i,n+.002,-.006,f*.88,f*.914],[i*.81,n+.001,-.019,f*.861,f*.927],[i*.48,n+.001,-.03,f*.757,f*.828],[i*.34,n+.001,-.032,f*.44,f*.493],[i*.235,n+.001,-.032,.0017,.0016]],h=a(o,u,or,814+c*43,.00193,29,20),b=h[2].reduce((v,z,k,M)=>z.z+.46*z.y>M[v].z+.46*M[v].y?k:v,0),x=h.slice(0,24).map(v=>v[b].toArray());o.hose(x,464e-6,7958110,5,27)}const p=[[.089,.172,.049,.022,.018],[.077,.182,.051,.02,.02],[.064,.193,.047,.018,.019],[.054,.202,.05,.016,.018],[.048,.205,.055,.0158,.0162],[.04,.207,.06,.015,.0134],[.038,.206,.059,.013,.0131],[.034,.205,.057,.009,.0094],[.031,.204,.055,.004,.0044]];o.coat(()=>{const c=a(o,p,4275769,341,.00153,32,24),r=c[16].reduce((i,n,f,u)=>n.z>u[i].z?f:i,0);o.hose(c.map(i=>i[r].toArray()),76e-5,4406841,5,34);for(const i of[16,18]){const n=c[i];o.hose(Array.from({length:17},(f,u)=>n[(r+u+16)%24].toArray()),5e-4,4801081,6,21)}},.84),o.mesh(t,e.suit)}function c3(t,e,a,o){const s=new e0(.207,311),l=7629914;o(s,[[0,0,-.012,.027,.028],[0,0,.006,.034,.033],[0,0,.027,.039,.04],[0,0,.077,.049,.048],[0,0,.11,.064,.057],[0,0,.156,.065,.063],[0,0,.243,.072,.069],[0,0,.311,.08,.073],[0,.005,.392,.083,.077],[0,.002,.438,.064,.056]],4671547,416,.0118,86,38);const c=[[-.034,.025,.026],[-.027,.037,.042],[-.02,.042,.047],[-.012,.041,.045],[.008,.043,.046],[.016,.047,.047],[.024,.049,.047],[.031,.048,.044],[.046,.05,.047],[.052,.053,.051],[.057,.054,.052],[.062,.052,.05],[.074,.055,.055],[.082,.057,.055],[.084,.054,.053]].map(([x,v,z],k)=>Array.from({length:40},(M,A)=>{const R=Y*A/40,S=.00167*Math.sin(R*7+k*.368)+76e-5*Math.cos(9*R-1.1*k);return F((v+S)*Math.cos(R),(z+S)*Math.sin(R),x+.00139*Math.sin(4*R+k*.197)+.00237*Math.cos(2*R))}));s.surface(c,x=>x<3?9273452:x<7?l:x===9?ar:5919560,!1,!0,.3);for(const x of[2,6,10,13]){const v=c[x].map(z=>z.clone().multiplyScalar(1.012).toArray());s.hose(v.concat(v.slice(0,2)),.00107,x===2?10262148:ar,5,49)}s.coat(()=>s.surface(c.slice(3,6).map(x=>x.map(v=>F(v.x*1.044,v.y*1.044,v.z))),ri,!1));const r=[[.024,.056,.103],[.026,.059,.166],[.031,.066,.237],[.031,.072,.309],[.024,.074,.337]],i=new bo(r.map(x=>F(...x)));for(const x of[-1,1])s.hose(r.map(([v,z,k])=>[v+.007*x,z-.003*x,k]),.004,4933944),s.hose(r.map(([v,z,k])=>[v+.013*x,z-.005*x,k]),.00153,l);for(let x=0;x<48;x++){const v=i.getPointAt(x/48);s.box(v.x+.001*(x%2),v.y,v.z,.007,.0034,.0027,10525058,[0,0,-.38])}s.coat(()=>{s.box(.023,.058,.112,.015,.008,.023,L1,[.024,.02,-.347]),s.box(.022,.063,.139,.009,.004,.048,Os,[-.042,0,-.38])});const n=s.mesh(t,a.suit),f=F(),u=F(),h=F(0,0,1);function b(){n.position.set(.111,.157,.063).applyQuaternion(e.quaternion).add(e.position),f.set(.326,.954,n.position.z),f.z+=Math.sqrt(Math.max(.01,.391**2-n.position.distanceToSquared(f))),u.subVectors(f,n.position),n.quaternion.setFromUnitVectors(h,u.normalize())}return b(),b}function f3(t,e){const r=[[-.181,.098,.121,.109,.013],[-.166,.129,.141,.139,.015],[-.145,.153,.165,.149,.01],[-.136,.161,.177,.156,.004],[-.131,.162,.178,.158,.004],[-.122,.164,.181,.163,.003],[-.096,.172,.186,.166,.001],[-.044,.183,.191,.173],[.016,.184,.194,.179],[.054,.181,.193,.177],[.082,.177,.188,.168],[.109,.169,.18,.16],[.134,.156,.163,.143],[.156,.14,.148,.129],[.174,.12,.129,.111],[.19,.098,.106,.091],[.202,.074,.082,.071],[.211,.049,.056,.046],[.216,.024,.026,.023],[.217,.008,.009,.008]].map(([x,v,z,k,M=0])=>Array.from({length:56},(A,R)=>{const S=Y*R/56;return F(v*Math.sin(S),x,M+Math.cos(S)*(Math.cos(S)>0?z:k))}));t.surface(r,(x,v)=>{if(x<5)return[2105115,4275767,1447447,7960169,1447447][x];if(v===0||v===55)return 9126693;const z=Math.min(v,55-v);return x<9&&z<11?9670787:z>=10&&z<=16&&x>=10&&x<15-(Math.abs(z-13)>2?1:0)?8750201:z===18&&x>12?13153940:12828333},!0,!0,.72);function i(x,v){const z=v*v,k=-.095+.032*z+.067*Math.exp(-24*z),M=.148-.039*z-.036*z*z,A=k+(M-k)*x,R=v*(1.445+.106*Math.sin(x*Math.PI)-.076*(1-x)),S=Math.sqrt(1-((A-.021)/.207)**2);return F(.215*Math.sin(R)*S,A,-.016-.224*Math.cos(R)*S)}const n=Array.from({length:20},(x,v)=>Array.from({length:45},(z,k)=>i(v/19,1-k/22)));e.surface(n,2169622,!1,!1);for(const x of[n[0],n.at(-1)])t.hose(x.map(v=>v.toArray()),x===n[0]?.0046:.0065,1447447,8,44);const f=n.at(-1),u=(x,v,z)=>f.map((k,M)=>{const A=Math.abs(M-22)/22;return F(k.x*x,k.y+v*(1+.23*A),k.z*x+z*(1-A))}),h=[u(1.006,.001,-.003),u(1.018,.006,-.006),u(1.033,.009,-.005),u(1.043,.013,-.006),u(1.04,.021,-.005),u(1.026,.038,.004),u(1.008,.051,.024),u(.961,.061,.047),u(.869,.069,.093),u(.684,.073,.129),u(.551,.071,.181)];t.surface(h,(x,v)=>x===0?1447447:x===1?12826531:x===2?4604728:v===12||v===31?11771511:x===6&&(v<8||v>35)?8812385:12828333,!1,!1,.968);for(let x=2;x<43;x+=4){const v=h[5][x],z=F(v.x,v.y*.48,v.z).normalize();t.beam(v.clone().addScaledVector(z,-.004).toArray(),v.clone().addScaledVector(z,.0024).toArray(),.007,4604728,.007,9),t.beam(v.toArray(),v.clone().addScaledVector(z,.0028).toArray(),.0046,12826531,.0046,7)}for(const x of[6,26,38]){const v=h[4][x],z=h[5][x],k=F(v.x,.071,v.z).normalize(),M=v.clone().lerp(z,.2).addScaledVector(k,72e-5),A=[.18,-x*.046+1,.02];t.box(...M.toArray(),.016,.006,.0013,x===6?6693138:7563600,A)}t.surface([f,f.map(x=>F(x.x*.99,x.y+.007,x.z+.002)),f.map(x=>F(x.x*.957,x.y+.009,x.z+.012)),f.map(x=>F(x.x*.77,x.y-.019,x.z*.66))],x=>x===0?4735544:x===1?3814960:1447447,!1,!1,.95);for(const x of[-1,1]){const v=(M,A,R)=>[M*x,A,R];t.hose(n.map(M=>M[x===1?0:44].toArray()),.0053,2828580,7,20),t.at(x*.207,.037,-.063,[.023,-.304*x,.076*x],()=>{t.fair([[-.072,.022,-.051,.043],[-.068,.028,-.062,.051],[-.061,.032,-.064,.056],[-.047,.035,-.066,.06],[-.026,.037,-.065,.064],[.014,.038,-.064,.067],[.047,.029,-.058,.053],[.075,.022,-.039,.023]],(M,A)=>M===0?7826009:M===1?1447447:M===6?4604728:A===5?11906971:14801605,.465,28,3);for(const M of[-.031,.027]){const A=M>0;t.barrel(0,M,[[-.0794,.0117],[-.0796,.0133],[-.0792,.0146],[-.078,.0152],[-.0777,.016],[-.0761,.0165],[-.0755,.0178],[-.0748,.0188],[-.0716,.0191],[-.068,.0181]],R=>[7566440,12826531,5393728,11836529,4604728,1447447,9013113,5461326,2828580][R],28,!1),t.barrel(0,M,[[-.0788,.004],[-.0786,.007],[-.0781,.0093],[-.0773,.0114],[-.076,.0127],[-.075,.0134]],R=>(A?[14871518,10333349,6452857,3160372,4671032]:[11511434,4670776,6381392,9406318,2697766])[Math.max(0,R)]??9209209,28,!0);for(let R=0;R<8;R++){const S=R*Y/8+.128,y=.0162;t.box(y*Math.cos(S),M+y*Math.sin(S),-.077,.0029,.0019,.0024,4604728,[0,0,S])}A||(t.tube(0,M,-.079,.0054,.0019,4604728,6),t.box(0,M,-.0803,.008,.0012,.001,1447447,[0,0,-x*.71]));for(const R of[-.018,.018]){const S=M*1.491;t.tube(R,S,-.072,.003,.003,4604728,12),t.tube(R,S,-.0736,.0022,.001,12826531,10),t.box(R,S,-.0744,.0036,8e-4,6e-4,2828580,[0,0,29*R])}}t.box(0,-.001,-.072,.027,.013,.002,2828580);for(let M=0;M<4;M++)t.box(0,.003-M*.0027,-.073,.024,94e-5,.0015,9603701,[-.254,0,0]);t.box(.024*x,0,-.071,.005,.035,.003,5064507),t.box(.024*x,.005,-.073,.003,.011,.002,11950633),t.box(.034*x,.011,-.012,.003,.031,.067,7498071);for(let M=0;M<8;M++)t.box(.036*x,.011,-.038+M*.0075,.001,.024,.003,2630943)});const k=[[.211,.028,-.069],[.215,.024,-.027],[.202,.022,.004],[.19,.018,.038],[.17,.009,.086],[.137,-.004,.139],[.079,-.021,.179],[0,-.026,.2]].map(([M,A,R],S)=>{const y=S<3?.023:.018;return[F(M*x,A-y,R),F(M*x,A+y,R)]});t.surface(x<0?k.slice().reverse():k,2236187,!1,!1);for(const M of[0,1])t.hose(k.map(A=>A[M].toArray()),.0025,2828580,5,17);t.hose([v(.154,-.102,.046),v(.136,-.109,.124),v(.091,-.104,.163),v(.067,-.083,.187),v(.044,-.053,.191)],.007,2368544,7,14),t.at(x*.185,0,0,[0,x*Math.PI/2,0],()=>{const M=(A,R,S,y,m)=>{t.barrel(-A*x,R,[[S-.004,y],[S,y],[S+.0016,y*.78]],m,10,!0),t.box(-A*x,R,S+.0016,y*1.26,y*.24,9e-4,2959907,[0,0,x*(A*9+R*3)])};t.barrel(.047*x,.026,[[.004,.031,.049],[.027,.033,.049],[.033,.032,.046],[.036,.027,.044]],2828580,18,!0),t.barrel(.047*x,.026,[[.034,.019],[.038,.018],[.04,.015]],1447447,18,!0),M(-.047,.026,.043,.011,4604728);for(const A of[-.006,.059])M(-.047,A,.038,.0046,6643794);for(const A of[.002,.014])t.box(-A*x,.018,.023,.007,.055,.011,5262659,[0,0,-x*.18]);for(let A=0;A<6;A++)t.box(-(.021+A*.004)*x,.017-A*6e-4,.016-A*.0013,.0018,.039,.002,4670008);t.at(.001*x,-.069,.003,[0,0,-.38*x],()=>{t.barrel(0,0,[[-.027,.097,.05],[.001,.093,.049],[.011,.085,.044],[.014,.073,.04]],9144443,24,!0),t.barrel(.006*x,0,[[.012,.072,.031],[.021,.07,.028],[.023,.068,.025]],6577485,18,!0),t.box(.012*x,0,.025,.119,.036,.01,12826531),t.box(.018*x,0,.031,.094,.023,.004,5393472),t.box(.034*x,0,.035,.08,.017,.008,12424272);for(let A=0;A<6;A++)t.tube((.052-A*.01)*x,.0145,.031,.0023,.0026,1447447,6);t.barrel(-.012*x,0,[[.028,.042,.022],[.037,.04,.021],[.042,.032,.017]],14077880,14,!0);for(let A=0;A<3;A++)t.box((.001-A*.009)*x,0,.0425,.004,.011,.0018,11092774,[0,0,.3]);for(const A of[-.06,.041])M(A,0,.035,.0064,9999239);M(.06,-.013,.014,.0043,12424272)})});for(const M of[-.009,.009]){const A=[v(.194,-.093+M,-.057),v(.183,-.101+M,-.103),v(.153,-.109+M,-.142),v(.102,-.117+M,-.185),v(.069,-.114+M,-.213)];t.hose(A,.012,1447447,8,11),t.hose(A.map(([R,S,y])=>[R+.009*x,S,y-.008]),.0019,6379852,5,11)}t.hose([v(.175,-.094,-.018),v(.181,-.126,-.052),v(.145,-.162,-.106),v(.091,-.176,-.113),v(.081,-.195,-.04)],.009,2828580,7,12),t.at(...v(.157,.126,.037),[0,x*1.39,-x*.545],()=>{t.barrel(0,0,[[-.014,.047,.024],[0,.045,.024],[.005,.041,.02]],5525316,16,!0),t.barrel(0,0,[[.003,.04,.02],[.01,.038,.018],[.012,.036,.014]],9933183,16,!0);for(const M of[-1,1])t.tube(.025*M,0,.012,.005,.003,5919815,9);for(let M=-2;M<=2;M++)t.box(.005*M,0,.013,.0016,.018,.002,12826531)})}const b=[[-.262,.024,-.139,-.081],[-.25,.054,-.157,-.057],[-.233,.074,-.168,-.025],[-.22,.083,-.169,-.014],[-.19,.093,-.172,-.037],[-.164,.104,-.164,-.064],[-.13,.108,-.15,-.067]];t.fair(b,2631461,.9,40,4),t.fair([[-.258,.025,-.131,-.088],[-.251,.041,-.139,-.057],[-.235,.062,-.136,-.021],[-.218,.077,-.134,-.009],[-.206,.081,-.147,-.017],[-.18,.09,-.158,-.061],[-.143,.089,-.159,-.083]],5197897,.91,36,4);for(const x of[-1,1])t.hose([[.002*x,-.016,-.229],[.044*x,-.044,-.229],[.069*x,-.068,-.225],[.079*x,-.09,-.212],[.091*x,-.105,-.192],[.088*x,-.136,-.183]],.0057,2828580,7,12),t.barrel(.053*x,-.117,[[-.263,.017],[-.26,.023],[-.248,.024],[-.23,.024]],1447447,14,!0),t.tube(.053*x,-.117,-.264,.01,.005,4604728,10),t.tube(.053*x,-.117,-.267,.003,.003,12424272,7);t.barrel(0,-.116,[[-.287,.029],[-.277,.04],[-.269,.041],[-.265,.05],[-.259,.052],[-.246,.053],[-.237,.049]],x=>x===2?4604728:1447447,20,!0),t.at(0,-.149,-.294,[Math.PI*.402,0,0],()=>{t.barrel(0,0,[[-.035,.029],[-.022,.035],[-.014,.037],[.008,.037],[.011,.04],[.015,.04],[.018,.033],[.028,.032]],x=>x===2?9999750:x===4?12826531:2828580,18,!0)})}function Fo(t,e,a,o,s=.007,l=58,d=32){const p=i0(o),c=[],r=[],i=[],n=e.map(x=>x.slice(0,3)),f=new bo(n.map(x=>F(...x))),u=f.computeFrenetFrames(l,!1),h=f.getSpacedPoints(l),b=Array.from({length:12},(x,v)=>[p(.028,.994),p(0,Y),p(.013,.039),p(.37,1.43)]);for(let x=0;x<=l;x++){const v=x/l,z=f.getUtoTmapping(v)*(e.length-1),k=Math.min(e.length-2,Math.floor(z)),M=z-k,A=h[x],R=T=>n0.lerp(e[k][T],e[k+1][T],M),S=R(3),y=R(4),m=u.normals[x],g=u.binormals[x],w=[];for(let T=0;T<d;T++){const C=T*Y/d,P=Math.sin(C),q=Math.cos(C);let U=.23*Math.sin(C*7+2*v)+.28*Math.cos(C*4-4*v)+.142*Math.sin(104*v+8*P+o);for(const[V,N,D,L]of b){const E=(v-V+.047*Math.sin(C+N))/D;U+=L*(.44+.59*Math.cos(2*C+N))*(Math.exp(-E*E)-.82*Math.exp(-((E-1.09)**2)))}const j=s*U*Math.min(1,v*13,(1-v)*12);w.push(A.clone().addScaledVector(m,(S+j)*q).addScaledVector(g,(y+j)*P))}x%2===0&&(c.push(w[Math.floor(d*.53)].toArray()),r.push(w[Math.floor(d*.04)].toArray())),i.push(w)}if(t.surface(i,a,!0,!0,-.24),s>.004&&d>34)for(const x of[c,r])t.hose(x,.00196,4867385,6,39);return i}function d3(t,e,a,o){const s=new e0,l=Ft(384,512,(d,p,c)=>{d.fillStyle="#d6d1bb",d.fillRect(0,0,p,c),d.fillStyle="#29312f",d.font="bold 22px Menlo, monospace",d.fillText("MERIDIAN   /   FLT 017",26,53),d.fillRect(21,66,341,3),d.font="bold 17px Menlo, monospace",d.fillText("DESCENT          TEST CARD 3",28,97),d.font="16px Menlo, monospace";const r=["TRANSFER      108 KM","ENTRY          38 KM","MAX HEAT       24 KM","SUBSONIC      INHIBIT","RANGE PASS    3100 M","FJORD          110 M","GO AROUND     MANUAL"];for(let i=0;i<r.length;i++){const n=128+i*36;d.fillRect(28,n+13,320,1),d.fillText(r[i],29,n),d.strokeStyle="#515249",d.strokeRect(308,n-13,16,16),(i===0||i===1)&&(d.strokeStyle="#194057",d.lineWidth=3,d.beginPath(),d.moveTo(307,n-9),d.lineTo(315,n+2),d.lineTo(337,n-18),d.stroke()),d.lineWidth=1}d.font="italic 21px Georgia, serif",d.fillStyle="#25415c",d.fillText("Check return pressure",36,402),d.fillText("before the bank",39,431),d.fillStyle="#262522";for(let i=0;i<35;i++)d.fillRect(32+i*3.17,464,1+i%2,21);d.font="13px Menlo, monospace",d.fillText("REV 02  •  17 041",204,483)});Ve(e,t,s)(-.213,.877,-3.431,[-1.44,-.124,-.091],()=>{e.box(0,0,-.009,.183,.252,.016,2565923),t.box(0,0,0,.169,.237,.006,9145992),t.box(-.002,0,.004,.151,.211,.003,12433318,[0,0,.034]),s.face([F(-.073,-.105,.006),F(.073,-.105,.006),F(.073,.105,.006),F(-.073,.105,.006)],16777215,[[0,0],[1,0],[1,1],[0,1]]),t.box(0,.105,.011,.084,.021,.011,3355181),t.box(0,.101,.017,.081,.007,.003,10066059),t.tube(.083,-.018,.014,.006,.181,3421749,10,[Math.PI/2,0,0]);for(const d of[.051,-.086])t.box(.083,d,.015,.018,.012,.019,7960949);for(const d of[-.031,.031])t.tube(d,.109,.018,.0035,.004,11775900,9)}),s.mesh(a,o.label(l,!0),!1)}function u3(t,e,a,o,s){const l=new e0(.293,9134),d=8484705,p=6643017,c=3749934,r=3157801;for(const i of[-1,1]){o.box(.235*i,.572,-3.924,.18,.077,.201,4540232,[-.29,0,0]);for(let v=0;v<6;v++)o.box(.235*i,.611+v*.0081,-3.857-.024*v,.165,.012,.013,1513752);a.box(.23*i,.568,-3.827,.154,.044,.248,r),Fo(l,[[.229*i,.59,-3.854,.058,.037],[.221*i,.62,-3.739,.079,.054],[.226*i,.68,-3.641,.09,.066],[.224*i,.731,-3.568,.101,.089],[.211*i,.739,-3.486,.105,.105],[.193*i,.732,-3.292,.123,.106],[.157*i,.704,-3.097,.139,.123],[.143*i,.696,-2.905,.141,.119]],d,1279+i*11,.009,83,42);for(const v of[-3.49,-3.333]){const z=i*(v<-3.4?.208:.197);l.barrel(z,.732,[[v-.023,.111,.112],[v-.019,.118,.117],[v+.019,.119,.117],[v+.023,.113,.114]],p,30),o.box(z+.099*i,.806,v,.033,.013,.049,9012342,[0,0,-i*.641]),o.box(z+.099*i,.812,v,.026,.009,.039,r,[0,0,-i*.641])}const n=[[i*.044,.774,-3.139],[i*.123,.844,-3.185],[i*.207,.858,-3.217],[i*.279,.831,-3.251],[i*.342,.77,-3.279],[i*.388,.638,-3.301]],f=new bo(n.map(v=>F(...v))),u=[-.03,.03].map(v=>f.getSpacedPoints(24).map(z=>z.add(F(0,.003,v))));l.surface(i>0?u.slice().reverse():u,3816244,!1,!1,.49);for(const v of u)l.hose(v.map(z=>z.toArray()),.0023,6973266,6,27);o.at(i*.205,.866,-3.214,[0,i*.38,0],()=>{for(const v of[-1,1])o.box(.034*v,0,0,.008,.013,.079,10264214),o.box(0,.001,.035*v,.065,.013,.009,8619135);o.box(0,-.004,0,.011,.012,.066,12829615)});const h=[[-.073,-.162],[-.097,-.093],[-.102,.013],[-.079,.096]];for(let v=0;v<3;v++)l.hose(h.map(([z,k],M)=>[i*(.211-z+.002*v),.719+.01*v+(M-1)*.006,-3.461+k]),v===1?.00391:.00192,v===1?9799792:5852992,6,12);const b=new bo([F(.488*i,.637,-3.75),F(.431*i,.747,-3.587),F(.39*i,.767,-3.38),F(.375*i,.704,-3.231),F(.331*i,.787,-3.067),F(.304*i,.971,-2.939)]);a.hose(b.points.map(v=>v.toArray()),.017,c,9,42);const x=F(0,0,1);for(let v=0;v<65;v++){const z=(v+.41)/65,k=b.getPointAt(z),M=new M0().setFromUnitVectors(x,b.getTangentAt(z));o.tube(...k.toArray(),v%25?.0198:.021,v%25?.007:.017,v%25?3487023:8420975,10,M)}}return d3(o,a,t,s),l3(e,s,Fo),l.mesh(t,s.suit),c3(t,e,s,Fo)}function h3(t,e){const a=new e0(.21,940),o=new e0(.19,23),s=new e0(.41,768),l=new e0(.3,38),d=new T0,p=new T0,c=1908768,r=3750970,i=9536099,n=13748917,f=6579279,u=11577495,h=11570260;t.add(d),d.add(p),p.position.set(0,1.462,-3.025);function b(m,g,w,T=28){const C=g.map(([P,q,I,U,j=0])=>Array.from({length:T},(V,N)=>{const D=N*Y/T;return F(q*Math.sin(D),P,j+Math.cos(D)*(Math.cos(D)>0?I:U))}));m.surface(C,w,!0,!0,.34)}b(a,[[.72,.199,.132,.12,-2.925],[.91,.23,.17,.167,-2.952],[1.093,.257,.191,.191,-2.94],[1.156,.26,.162,.17,-2.94],[1.207,.244,.144,.15,-2.945],[1.238,.195,.144,.122,-2.954],[1.275,.121,.12,.109,-2.965],[1.362,.116,.113,.109,-2.983]],n),b(a,[[1.151,.218,.182,.194,-2.959],[1.176,.244,.193,.201,-2.96],[1.205,.231,.196,.201,-2.969],[1.233,.221,.185,.196,-2.978],[1.256,.187,.172,.18,-2.983],[1.268,.174,.155,.159,-2.986]],(m,g)=>m===0||m===4?8420460:g===10&&m>1?10962727:n,44),b(o,[[1.234,.195,.168,.177,-2.978],[1.247,.201,.184,.184,-2.978],[1.252,.202,.185,.188,-2.978],[1.257,.202,.185,.188,-2.978],[1.263,.193,.175,.18,-2.978],[1.269,.196,.177,.18,-2.978],[1.278,.181,.167,.172,-2.978],[1.282,.172,.156,.15,-2.978]],m=>[r,u,11697220,6579812,c,9142893,r][m],48),b(o,[[1.252,.134,.127,.13,-2.964],[1.264,.148,.143,.149,-2.967],[1.294,.139,.133,.135,-2.978],[1.31,.127,.128,.131,-2.985],[1.374,.12,.117,.116,-2.99]],3487026);for(const m of[-1,1]){const g=(U,j,V)=>[U*m,j,V],w=m===1?[.392,.972,-3.015]:[-.356,.903,-2.995];Fo(a,[[...g(.169,1.176,-2.953),.088,.09],[...g(.216,1.17,-2.957),.109,.116],[...g(.252,1.149,-2.965),.126,.135],[...g(.298,1.104,-2.968),.125,.129],[...g(.324,1.054,-2.978),.118,.117],[...w,.094,.096],[w[0],w[1]-.04,w[2]-.03,.072,.073]],U=>U<31?n:U===31?9143927:U<37?m===1?10303523:6317156:U===37?9733232:12366751,942+83*m,.01,55,37);const T=[g(.144,.835,-3.138),g(.154,1.067,-3.146),g(.169,1.14,-3.158),g(.186,1.213,-3.137),g(.209,1.264,-3.058),g(.222,1.28,-2.967),g(.225,1.256,-2.875),g(.209,1.198,-2.71)],C=new bo(T.map(U=>F(...U))),P=C.getSpacedPoints(39),q=(U,j,V)=>{const N=C.getTangentAt(U/39);return P[U].clone().add(F(j,N.z*V,-N.y*V))},I=P.map((U,j)=>[[-.037,0],[-.037,-.006],[.037,-.006],[.037,.002],[.034,.005],[.024,.005],[.022,.007],[-.022,.007],[-.024,.005],[-.034,.005]].map(([V,N])=>q(j,V,N)));a.surface(I,(U,j)=>j===3||j===9?11773063:U===20||U===21?5590590:i,!0,!0,.974);for(const U of[-1,1]){o.hose(P.map((j,V)=>q(V,.031*U,.005).toArray()),.0012,13419684,5,34);for(let j=13;j<26;j++)o.beam(q(j,.027*U,.006).toArray(),q(j,.027*U,.006).lerp(q(j+1,.027*U,.006),.52).toArray(),.0014,4472107)}Fo(a,[g(.195,.967,-3.091).concat([.084,.039]),g(.193,1.11,-3.106).concat([.087,.049]),g(.213,1.197,-3.068).concat([.077,.062]),g(.234,1.219,-2.977).concat([.066,.067])],4671803,29+m,.006,24,16),o.at(m*.174,1.161,-3.164,[-.29,0,-.168*m],()=>{for(const U of[-.044,.044])o.box(U,0,0,.009,.089,.021,u);for(const U of[-.043,.043])o.box(0,U,0,.089,.009,.019,u);o.tube(0,0,-.009,.011,.09,h,12,[0,Math.PI/2,0]),o.box(0,.016,-.018,.076,.026,.011,3683892)}),o.hose([g(.123,1.23,-2.973),g(.12,1.182,-3.101),g(.096,1.07,-3.153),g(.075,.92,-3.132)],.016,r,9,15)}Fo(a,[[-.351,.906,-3.004,.091,.099],[-.375,.924,-3.166,.09,.092],[-.411,.943,-3.308,.079,.076],[-.424,.962,-3.42,.056,.063]],f,915,.008,30,19),Fo(a,[[-.424,.963,-3.393,.062,.062],[-.427,.967,-3.486,.067,.068],[-.424,.917,-3.539,.049,.043]],c,111,.004,15,16),o.at(-.076,.987,-3.158,[-.276,0,.117],()=>{o.fair([[-.055,.042,-.057,.051],[-.046,.058,-.071,.059],[-.016,.062,-.078,.062],[.041,.071,-.079,.069]],3751739,.53,16),o.barrel(0,0,[[-.068,.031],[-.061,.038],[-.055,.039],[-.052,.046],[-.047,.046],[-.042,.043]],m=>m===1?h:m===3?u:c,20,!0);for(const m of[-1,1])for(const g of[-1,1])o.tube(.038*m,.042*g,-.057,.004,.01,u,9);o.box(.016,-.061,-.054,.05,.009,.009,13326383)}),o.at(.074,1.027,-3.119,[-.103,-.105,.074],()=>{a.fair([[-.04,.052,-.083,.051],[-.035,.065,-.087,.057],[.012,.069,-.093,.059]],12367523,.31,20,2);for(const m of[-.054,.054])o.box(m,-.011,-.042,.004,.127,.003,8681574);o.box(0,.031,-.043,.107,.021,.007,6512210);for(let m=0;m<23;m++)o.box(-.047+m*.0042,.031,-.046,.0025,.008,.002,u);o.box(.024,.018,-.053,.014,.035,.006,8746583,[.19,0,-.217]),o.box(-.01,-.018,-.043,.067,.028,.003,2705502);for(let m=0;m<4;m++)o.box(-.033+m*.009,-.018,-.045,.004,.018,.001,n,[0,0,.34]);o.box(.013,-.018,-.045,.009,.018,.001,12338726)}),a.mesh(d,e.suit),o.mesh(d,e.trim),f3(s,l);const x=new bo([[0,-.124,-.268],[.002,-.149,-.298],[-.014,-.226,-.312],[-.053,-.308,-.312],[-.089,-.376,-.293],[-.092,-.441,-.253],[-.076,-.456,-.186]].map(m=>F(...m))),v=x.computeFrenetFrames(144,!1),z=x.getSpacedPoints(144),k=z.map((m,g)=>Array.from({length:18},(w,T)=>{const C=T*Y/18,P=[.025,.028,.028,.025][g%4];return m.clone().addScaledVector(v.normals[g],Math.cos(C)*P).addScaledVector(v.binormals[g],Math.sin(C)*P)})),M=s.p.length/3;s.surface(k,m=>m<14?r:m%4===1?5855574:3092783,!1,!0);const A=m=>z.filter((g,w)=>w%6===0).map((g,w)=>g.clone().addScaledVector(v.normals[w*6],m*.028).addScaledVector(v.binormals[w*6],-.006).toArray());s.hose(A(1),.0043,2302237,8,38);for(const m of[33,75,116]){const g=x.getTangentAt(m/144);s.tube(...z[m].toArray(),.0305,.012,m===75?8552564:2434853,18,new M0().setFromUnitVectors(F(0,0,1),g))}const R=s.mesh(p,e.helmet),S=p3(R.geometry,M);return l.mesh(p,e.visor),{helmet:p,animate:y};function y(m,g,w){if(d.visible=w<.888,!d.visible)return;p.position.y=1.462+.0035*Math.sin(g*1.573)-.011*m.vector.y;const T=Math.sin(g*.524+.55+.39*Math.sin(g*.183)),C=T*n0.smoothstep(Math.abs(T),.54,.963);p.rotation.set(-.057+.065*Math.cos(g*.685)+.117*m.spin.x,.231*C+.031*Math.sin(g*.75)+.28*m.spin.y,-.031*Math.cos(g*.437)+.047*m.spin.z,"YXZ"),S(p)}}function p3(t,e){const{position:a,normal:o}=t.attributes,s=new M0,l=F(),d=F(),p=a.array.slice(e*3),c=o.array.slice(e*3),r=new Float32Array(p.length/3);for(let i=0;i<r.length;i++)r[i]=n0.smoothstep(-p[i*3+1],.215,.413);for(const i of[a,o])i.setUsage(et);return i=>{s.copy(i.quaternion).invert();const n=1.462-i.position.y;for(let f=0,u=0;f<r.length;f++,u+=3){const h=r[f];if(h){l.fromArray(p,u),l.y+=n,l.applyQuaternion(s),d.fromArray(c,u).applyQuaternion(s);for(let b=0;b<3;b++)a.array[3*e+u+b]=p[u+b]*(1-h)+l.getComponent(b)*h,o.array[3*e+u+b]=c[u+b]*(1-h)+d.getComponent(b)*h}}for(const f of[a,o])f.clearUpdateRanges(),f.addUpdateRange(3*e,p.length),f.needsUpdate=!0}}function m3(){const t=new e0,e=Ft(2048,1024,()=>{}),a=e.image.getContext("2d");a.textAlign="center",a.textBaseline="middle";const o=i0(38012),s=new Map,l=(i,n,f,u,h,b,x,v,z,k)=>{const M=b/2048,A=1-(x+z)/1024,R=M+v/2048,S=A+z/1024;t.face([F(i-u/2,n-h/2,f),F(i+u/2,n-h/2,f),F(i+u/2,n+h/2,f),F(i-u/2,n+h/2,f)],new Me(k,k,k),[[M,A],[R,A],[R,S],[M,S]])};function d(i,n,f,u,h,b,x="#f4f2dd",v=.41){const z=i+x;if(!s.has(z)){const A=s.size;if(A>=80)throw new Error("Instrument atlas is full");const R=A%10*204,S=Math.floor(A/10)*64;s.set(z,[R,S]),a.save(),a.translate(R+102,S+34),a.font="600 52px Helvetica Neue, Arial",a.fillStyle=x,a.scale(191/a.measureText(i).width,1),a.fillText(i,0,0),a.restore()}const[k,M]=s.get(z);l(n,f,u,h,b,k,M,204,64,v)}const p=["CABIN","FLOW","MAIN","ELECT"];for(const[i,n]of p.entries()){a.save(),a.translate(256+i*512,768);const f=a.createRadialGradient(-75,-146,18,0,0,239);f.addColorStop(0,"#35414a"),f.addColorStop(1,"#101416"),a.fillStyle=f,a.beginPath(),a.arc(0,0,252,0,Y),a.fill();const u=(h,b,x,v,z)=>{a.save(),a.rotate(h),a.fillStyle=v,a.fillRect(-z*.5,-x,z,x-b),a.restore()};for(let h=0;h<51;h++){const b=(h/50-.5)*4.93;u(b,h%5?199:180,220,h>=45?"#f1a952":"#d6e0d3",h%5?3.5:7),h%5===0&&(a.fillStyle="#e2e5d9",a.font="bold 33px Arial",a.fillText(String(h/5),Math.sin(b)*155,-Math.cos(b)*155))}a.font="bold 32px Helvetica",a.fillText(n,0,74),a.font="25px Menlo",a.fillText(["kPa","L/M","BAR","V DC"][i],0,114),a.fillStyle="#202522",a.fillRect(-87,145,174,41),a.font="bold 29px Menlo",a.fillStyle="#fed193",a.fillText(["101.3","006.2","8.92","28.53"][i],0,167),u([.68,-.51,1.24,-.16][i],-34,189,"#fff3c7",10),a.beginPath(),a.arc(0,0,24,0,Y),a.fillStyle="#787b76",a.fill(),a.beginPath(),a.arc(0,0,17,0,Y),a.fillStyle="#1b1e22",a.fill(),a.restore()}for(let i=0;i<1570;i++)a.clearRect(o(0,2048),o(512,1024),o(.51,3.88),o(.13,2.65));function c(i,n,f,u,h){l(i,n,f,u,u,h*512,512,512,512,.59)}function r(i){t.mesh(i,new Zs({map:e,vertexColors:!0,alphaTest:.28,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),!1)}return{mark:d,dial:c,finish:r,cards:t}}function x3(t,e){return new w0({uniforms:{...e.reading?.uniforms,panel:{value:t},inside:{value:null},seat:{value:new K0},environment:e.probe,noise:e.noise},vertexShader:`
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
    }`})}function v3(t,e,a,o){const s=new e0,l=[[-.151,0],[.151,0],[.187,.041],[.201,.35],[.191,.389],[.153,.427],[-.153,.427],[-.191,.389],[-.201,.35],[-.187,.041]];s.face(l.map(([c,r])=>F(c,1.178+r,-4.18-.257*r)),16777215,l.map(([c,r])=>[.5+c/.407,r/.427]));const d=new w0({transparent:!0,depthWrite:!1,side:It,uniforms:{flightData:{value:e},environment:a,noise:o},vertexShader:`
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
    }`}),p=s.mesh(t,d,!1);p.renderOrder=8}const re=1316891,z0=4343369,h0=658448,ot=7829877,T1=12433571,Ao=10766101,sr=a0(4057522,2.2),ws=a0(16746019,1.7),b3=a0(11919341,1.5),ie="#9ed6b0",G0="#dbf3dc",Le="#ffbd74",R1="#92eda0",$e="#739c85",C0=F(),To=new M0;function g3(){const t=Ft(2048,384,()=>{});t.anisotropy=1,t.minFilter=Ka,t.generateMipmaps=!0;const e=t.image.getContext("2d"),a=(c,r,i,n=24,f=ie,u="left")=>{e.fillStyle=f,e.font="bold "+n+"px Menlo, monospace",e.textAlign=u,e.fillText(c,r,i)},o=(c,r,i,n,f=$e,u=2)=>{e.strokeStyle=f,e.lineWidth=u,e.beginPath(),e.moveTo(c,r),e.lineTo(i,n),e.stroke()},s=(c,r,i,n,f,u,h=2)=>{e.beginPath(),e.strokeStyle=u,e.lineWidth=h,e.arc(c,r,i,n,f),e.stroke()},l=(c,r,i,n,f)=>{e.fillStyle=f,e.fillRect(c,r,i,n)},d=$1();function p(c,r,i){To.copy(c.orientation).invert();const n=c.velocity.length(),f=c.throttle,u=C0.copy(c.up).negate().applyQuaternion(To),h=Math.atan2(u.x,-u.y),b=Math.asin(_0(u.z,-1,1));e.fillStyle="#020609",e.fillRect(0,0,1536,384);const x=c.boost>.16,{right:v,ahead:z}=O1(c.position,d);C0.set(0,0,-1).applyQuaternion(c.orientation);const k=(360+Math.atan2(C0.dot(v),C0.dot(z))*360/Y)%360,M=Math.round(k)%360,A=(j,V,N,D=23,L=ie)=>a(j,V,N,D,L,"center"),R=(j,V,N,D,L,E=2)=>{e.lineWidth=E,e.strokeStyle=L,e.strokeRect(j,V,N,D)};for(const[j,V]of["ENG","FUEL","ELEC","HYD","ECS"].entries())A(V,76+j*90,30,20,j?$e:G0),j||R(42,8,68,28,ie);const S=["N1 %","EGT K","FLOW","THR %"];for(let j=0;j<4;j++)A(S[j],256,145+54*j,21,ie);for(let j=0;j<2;j++){const V=129+254*j,N=_0(.33+f*.48+.006*Math.sin(r*3+j*13),0,1),D=472+f*141+j*4,L=[(N*100).toFixed(1),D.toFixed(0),(f*7.31+.42+.03*j).toFixed(2),Math.round(100*_0(f,0,1))],E=-3.31,_=.169;s(V,142,76,E,_,ie,2.2);for(let $=0;$<=20;$++){const K=E+$*(_-E)/20,G=Math.cos(K),W=Math.sin(K),B=$%5?80:88;o(V+70*G,142+70*W,V+B*G,142+B*W,$>=19?Le:G0,$%5?2:3)}const O=E+N*(_-E);o(V+43*Math.cos(O),142+43*Math.sin(O),V+86*Math.cos(O),142+86*Math.sin(O),G0,5),A(j?"R":"L",V+(j?103:-103),103,22);for(let $=0;$<4;$++){const K=145+$*54;if(A(L[$],V,K,$?29:35,$===3&&x?Le:G0),$>0){const G=[0,D/760,(f*7.31+.42)/12,f/1.37][$],W=V+(j?65:-65);o(W,K-31,W,K+4,$e,3);const B=K+3-33*G;o(W-9,B,W+9,B,ie,4)}}}o(23,329,489,329,$e,1.6),A(x?"AUG":"MIL",72,361,22,x?Le:R1),A("L   SYNC   R",256,361,22),A("TEST",437,361,20,$e),e.save(),e.translate(512,0),e.save(),e.beginPath(),e.arc(256,181,145,0,Y),e.clip(),e.translate(256,181),e.rotate(h),l(-320,-372,640,744,"#27526c");const y=b*177.62;l(-312,y,624,440,"#624636"),o(-248,y,248,y,G0,3);for(let j=-8;j<=8;j++){const V=j%2?25:47;if(j!==0){for(const N of[-1,1])o(N*14,y+j*31,N*(V+14),y+j*31,ie,2);j%2===0&&a(Math.abs(j)*10,74,y+j*31+5,19,G0)}}e.restore(),s(256,181,145,0,Y,$e,2.3);for(let j=0;j<21;j++){const V=-2.52+j*.094;o(256+146*Math.cos(V),184+146*Math.sin(V),256+(j%5?155:164)*Math.cos(V),184+(j%5?155:164)*Math.sin(V),G0,3)}o(182,181,227,181,Le,6),o(285,181,330,181,Le,6),o(227,181,256,196,Le,5),o(285,181,256,196,Le,5),l(3,126,115,85,"#0b181e"),a(Math.round(n).toString().padStart(3,"0"),60,173,n>999?39:48,G0,"center"),a("M/S",60,200,20,ie,"center"),a("VEL",15,40,23,ie),a("ATT",494,40,23,ie,"right"),a(Math.round(h*180/Math.PI)+"°",458,178,31,G0,"center"),a("BANK",458,203,18,$e,"center");const m=c.assist&&!c.drifting,g=c.airbrake?"BRAKE":c.drifting?"DRIFT":c.jet?"JET":"SPACE";if(a(c.battle?g:m?"ASSIST":"DRIFT",12,362,23,m&&!c.airbrake?R1:Le),a("INERTIAL",495,362,23,$e,"right"),e.restore(),e.save(),e.translate(1024,0),c.travel>.56){const j=c.clearance,V=j<9500?Math.round(j):(j*.001).toFixed(2);A("R ALT",83,33,21,j<60?Le:G0),A("V/S",248,33,22,G0),A(c.guided?"AUTO":"MAN",406,33,21,c.guided?R1:Le),e.save(),e.beginPath(),e.rect(7,52,238,261),e.clip();const N=j<500?10:j<9500?100:1e3;for(let E=-6;E<=6;E++){const _=(Math.floor(j/N)+E)*N;if(_<0)continue;const O=183+(j-_)/N*30;o(162,O,_%(N*2)?146:125,O,ie,2),_%(N*2)||a(String(_/N*N),119,O+8,21,ie,"right")}o(162,45,162,315,ie,2),e.restore(),l(15,159,164,49,"#07110d"),R(15,159,164,49,G0,2.5),A(V,96,195,36,j<60?Le:G0),A(j<9500?"M":"KM",203,192,20,ie);const D=c.downrate===0?10:10**Math.ceil(Math.log10(Math.max(10,Math.abs(c.downrate))));for(let E=-6;E<=6;E++)o(E%3?278:264,183+E*19,289,183+E*19,ie,2.4);const L=183+Math.min(1,Math.max(-1,c.downrate/D))*114;o(289,69,289,297,$e,2.2),o(292,L,324,L,G0,4.3),A("+"+D,404,80,22),A(-D,404,305,22),A(Math.round(-c.downrate),405,182,36,G0),A("M/S",405,207,20),o(23,327,489,327,$e,1.7),A("DRAG "+Math.round(c.drag)+" M/S²",132,360,21),A("HEAT "+Math.round(c.heat*100)+"%",385,360,22,c.heat>.66?Le:ie)}else{a(c.battle?"FLT   REL":"NAV   REL",16,37,23,G0),a(c.battle?"1.6 KM":"4.0 KM",492,37,22,ie,"right"),o(16,54,492,54),e.translate(256,216),e.scale(1,.74);for(const j of[56,116,186])s(0,0,j,0,Y,"#628c73",2);for(let j=0;j<32;j++){let V=j*Y/32,N=j%4?177:136;o(N*Math.sin(V),N*Math.cos(V),188*Math.sin(V),188*Math.cos(V),$e,2)}if(o(-201,0,201,0),o(0,-206,0,206),c.battle){const j=i.pilot;To.copy(j.q).invert();for(const V of i.craft){if(V.death||(C0.copy(V.p).sub(j.p).applyQuaternion(To).multiplyScalar(.116),C0.length()>184))continue;const N=C0.z-.33*C0.y,D=V.side?Le:R1;V===i.target&&s(C0.x,N,12,0,Y,G0,2.9),V.side?(o(C0.x-4,N+4,C0.x,N-4,D,3),o(C0.x,N-4,C0.x+4,N+4,D,3)):l(C0.x-2.5,N-2.5,5,5,D)}To.copy(c.orientation).invert()}else for(const j of i){if(C0.copy(j.position).sub(c.position).applyQuaternion(To).multiplyScalar(.046),C0.length()>185)continue;const V=C0.z-C0.y*.42;o(C0.x,C0.z,C0.x,V,$e),l(C0.x-5,V-5,10,10,j.isTraffic?R1:G0)}o(-10,10,0,-13,G0,3),o(0,-13,10,10,G0,3),o(-10,10,10,10,G0,3)}e.restore();for(let j=0;j<384;j+=4)l(0,j,1536,1,"#01090742");e.save(),e.translate(1536,0),e.clearRect(0,0,512,384),e.globalAlpha=.89;const w="#9afdb6";a(String(Math.round(n)).padStart(3,"0"),76,177,25,w,"center"),a("M/S",76,198,16,w,"center"),a(c.battle?Math.ceil(i.shield)+"%":c.travel>.5?c.clearance>9999?(c.clearance/1e3).toFixed(1):Math.round(c.clearance):c.assist?"AUG":"MAN",433,177,22,w,"center"),c.battle?a("SHD",433,198,16,w,"center"):c.travel>.5&&a(c.clearance>9999?"KM":"AGL",433,198,16,w,"center");for(const j of[36,391])e.lineWidth=1.9,e.strokeStyle=w,e.strokeRect(j,147,84,42);const T=Math.floor(k/5)*5;for(let j=-2;j<=3;j++){const V=T+j*5,N=256+Math.tan((V-k)*Y/360)*1418.24;N<48||N>464||(o(N,32,N,V%10===0?50:42,w,2.25),V%10===0&&A(String((V+360)%360/10).padStart(2,"0"),N,26,21,w))}o(247,54,256,44,w,2),o(265,54,256,44,w,2),e.save(),e.beginPath(),e.rect(128,58,256,166),e.clip(),e.translate(256,105),e.scale(1418.24/1121.28,1),e.rotate(h);for(let j=-18;j<=18;j++){const V=b-j*Y/72;if(Math.abs(V)>.149)continue;const N=Math.tan(V)*1121.28,D=j===0?114:70;for(const L of[-1,1])j<0?(o(L*33,N,L*45,N,w,2.2),o(L*54,N,L*D,N,w,2.2)):o(L*33,N,L*D,N,w,2.2),j!==0&&(o(L*D,N,L*D,N+(j<0?-9:9),w,2.3),A(Math.abs(j*5),L*88,N+6,15,w))}e.restore(),C0.copy(c.velocity).applyQuaternion(To);const C=n>2?_0(1418.24*C0.x/Math.max(.1,-C0.z),-179,179):0,P=n>2?_0(-1121.28*C0.y/Math.max(.1,-C0.z),-33,88):0;e.translate(256+C,105+P),s(0,0,10,0,Y,w,2.5),o(-29,0,-10,0,w,2.45),o(29,0,10,0,w,2.45),o(0,-10,0,-19,w,2.45),e.restore();const q=c.battle?"MANUAL":c.guided?"GUIDE":m?"ASSIST":"INERT",I=c.altitude,U=["HDG "+String(M).padStart(3,"0")+"°",I<9999?"ALT "+Math.round(I)+"M":"ALT "+(I*.001).toFixed(1)+"K",q];for(let j=0;j<3;j++){const V=238+48*j;l(1540,V-3,504,48,"#091513"),e.save(),e.translate(2005,V+35),e.scale(1.481,1),a(U[j],0,0,43,j===2?"#82e7bd":"#b4ffd4","right"),e.restore();for(let N=0;N<4;N++)l(1553+N*13,V+9,8,21,N<=j?"#69b592":"#214639");for(let N=0;N<48;N+=3)l(1544,V-2+N,496,1,"#01181425")}t.needsUpdate=!0}return{tex:t,update:p}}function y3(t,e){const a=new T0;t.add(a);const o=new e0(1.85),s=new e0(1.12),l=new e0,d=new e0,p=n3(a,e),c=m3(),r=Ve(o,s,l,d,c.cards),i=g3(),n=(D,L,E,_,O,$,K)=>{d.face([F(D-_/2,L-O/2,E),F(D+_/2,L-O/2,E),F(D+_/2,L+O/2,E),F(D-_/2,L+O/2,E)],16777215,[[$,0],[K,0],[K,1],[$,1]])};function f(D,L,E,_=.006){s.barrel(D,L,[[E-.006,_*1.14],[E+.001,_*1.1],[E+.004,_*.84]],ot,10,!0),s.box(D,L,E+.004,_*1.43,.0018,.001,h0,[0,0,Math.sin(273*D+135*L+267*E)*1.49])}const u=8948098,h=1645600,b=12170920,x=14661463,v=5593426,z="#f6d690";function k(D,L,E,_=.016,O=u,$=.44){s.barrel(D,L,[[E-.002,_*1.21],[E+.004,_*1.17],[E+.009,_*.91]],z0,14,!0),s.lathe(D,L,[[E+.005,_*.85],[E+.008,_],[E+.025,_],[E+.028,_*.851]],(K,G)=>G%2?O:ot,18),o.tube(D,L,E+.029,_*.79,.005,re,18),s.box(D,L,E+.032,.003,_*1.26,.002,T1,[0,0,$])}function M(D,L,E,_,O){s.barrel(D,L,[[E-.023,_*1.08],[E+.003,_*1.1],[E+.012,_],[E+.014,_*.91],[E+.003,_*.892]],z0,26),o.tube(D,L,E,_*.887,.005,h0,28),c.dial(D,L,E+.004,_*1.81,O)}function A(D,L,E,_,O,$,K){r(L,E,_,[D===1?-.372:-.237,O,0],()=>{const G=$/2,W=K/2;if(o.hull([[-.116,G+.059,-W-.06,W+.062,.234],[.006,G+.061,-W-.061,W+.061,.23],[.018,G+.054,-W-.054,W+.054,.219]],D===2?3160380:re),o.hull([[.017,G+.016,-W-.015,W+.015,.106],[.032,G+.01,-W-.01,W+.01,.09]],h0),n(0,0,.0327,$,K,D/4,(D+1)/4),D===1)for(let B of[-1,1]){const Z=B*(G+.033);s.hull([[.016,.033,-W-.019,W+.017,.14,Z],[.021,.031,-W-.015,W+.016,.143,Z],[.023,.029,-W-.013,W+.015,.17,Z]],B===1?12239038:10463913),o.hull([[.022,.022,-W+.01,W-.01,.28,Z],[.027,.021,-W+.011,W-.011,.25,Z]],h),s.hull([[.017,.045,W-.02,W+.045,.21,Z-B*.009],[.024,.044,W-.017,W+.043,.235,Z-B*.009]],B===1?13685961:11120554),s.beam([Z+B*.029,W-.057,.026],[Z-B*.039,W+.043,.026],.0064,8751235,.004);for(let t0 of[W+.024,-W-.001])f(Z+B*.017,t0,.025,.0058);k(Z-B*.016,W+.026,.031,.0128,u,.51*B),B===1&&c.mark("ADI",Z-.038,W+.027,.0245,.026,.011,"#272e32",.71)}for(const B of[-1,1]){const Z=D===1?9605514:6842728;s.box(0,B*(W+.0023),.03366,$+.006,.0036,.0038,Z,[B*.231,0,0]),s.box(B*(G+.0016),0,.03311,.0031,K,.0031,Z,[0,B*.249,0]);for(const t0 of[-1,1]){const s0=(G+.0071)*B,p0=(W-.021)*t0;s.box(s0,p0,.0343,.0148,.023,.004,5000519,[0,B*.22,0]),s.box(s0-B*.006,p0,.0361,.0033,.019,.0031,9672591),f(s0+B*.0022,p0,.0352,.0034)}for(let t0=-2;t0<2;t0++)s.box(B*(G+.0315),(t0+.5)*K*.182,.0246,.024,.0023,.0098,5526611),s.box((t0+.5)*$*.176,B*(W+.033),.0247,.0024,.025,.0086,4343367)}for(const B of[-1,1]){for(let Z=-2;Z<=2;Z++){const t0=(G+.031)*B,s0=Z*K*.182;o.box(t0,s0,.025,.031,.032,.016,h0);const p0=D===1?[3158838,2369320,3421749,3027247,2172201]:[15263708,10463145,13288885,15526876,11977669],H=D===1?"#f4f2dd":"#1d2430";s.hull([[.032,.0139,s0-.014,s0+.014,.19,t0],[.041,.0131,s0-.0136,s0+.0136,.19,t0],[.043,.0117,s0-.0123,s0+.0123,.17,t0]],(J,o0)=>J===0&&o0!==-1?6776934:p0[(Z+2+D)%5]),s.tube(t0,s0,.0431,.0063,8e-4,D===1?3949124:8554633,10),s.tube(t0,s0,.04348,.0055,31e-5,p0[(Z+3+D)%5],10),c.mark(String(Z+3),t0,s0,.04372,.0067,.0098,H,.52);const X=Z*$*.176;o.box(X,(W+.033)*B,.024,.031,.032,.016,h0);const Q=(W+.033)*B;s.hull([[.031,.0132,Q-.013,Q+.013,.25,X],[.041,.0128,Q-.0125,Q+.0125,.24,X],[.043,.011,Q-.011,Q+.011,.19,X]],(J,o0)=>J===0&&o0!==-1?7105893:p0[(2-Z+D)%5]),c.mark(String(Z+3),X,Q,.04375,.0085,.013,H,.52),s.box(X,Q+.009*B,.0438,.011,.0013,65e-5,R),Z===0&&s.box(X,Q-.009*B,.0438,.006,.001,65e-5,R)}for(const Z of[-1,1])f((G+.044)*B,(W+.006)*Z,.024,.0048);D!==1&&(k(B*(G+.014),-W-.033,.024,.014,ot,B*.277),k(B*(G+.006),W+.027,.021,.009,b,B*.8),c.mark(B<0?"BRT":"CONT",B*(G-.006),-W-.011,.037,.043,.011),c.mark(B<0?"DAY":"AUTO",B*(G-.002),W+.046,.036,.04,.011))}})}const R=3422003;o.box(0,.46,-3.61,1.68,.168,2.64,h0),o.box(0,.613,-4.217,1.09,.09,.312,h),o.box(0,.704,-4.414,1.504,.342,.438,z0),o.box(0,.921,-4.412,1.423,.246,.323,re),o.fair([[-4.32,.221,.419,1.13],[-4.148,.212,.411,1.166],[-4.013,.208,.42,1.147],[-3.974,.189,.436,.877],[-3.912,.17,.438,.516]],2369835,.27,16,2),A(1,0,.75,-3.856,0,.246,.187),r(0,1.045,-3.917,[-.178,0,0],()=>{o.fair([[-.341,.212,-.108,.144],[-.236,.221,-.12,.147],[-.063,.219,-.132,.151],[.021,.218,-.138,.134],[.027,.208,-.135,.122]],2106146,.236,24);for(const D of[-1,1])o.box(.207*D,-.018,.026,.022,.249,.045,1382940),s.box(.204*D,-.022,.051,.009,.217,.008,6512466);o.hull([[-.29,.228,.118,.156,.109],[.019,.229,.115,.148,.137],[.067,.221,.111,.139,.175],[.078,.204,.116,.13,.233]],1052688),s.box(0,.123,.078,.384,.004,.003,6907744);for(const D of[.104,-.118]){s.box(0,D,.024,.381,.017,.01,5527890);for(let L=-5;L<=5;L++)o.box(.029*L,D,.032,.02,.009,.009,h0)}r(0,0,.035,[0,0,0],()=>{o.hull([[-.128,.196,-.091,.094,.098],[.004,.191,-.094,.092,.087]],h),s.box(0,0,.006,.369,.176,.012,12764343),o.box(0,0,.014,.354,.163,.012,re);for(let D=0;D<2;D++){const L=.026-D*.052;s.box(-.009,L,.021,.273,.0031,.005,9013633),s.box(.141,L,.025,.032,.003,.008,u)}for(let D=0;D<3;D++){const L=.052-.052*D;for(let O=0;O<4;O++){const $=-.107+O*.034;o.box($,L,.021,.036,.043,.014,h0),s.hull([[.024,.015,L-.017,L+.017,.13,$],[.031,.0145,L-.016,L+.016,.17,$],[.037,.0121,L-.013,L+.013,.2,$]],D===1?3225142:4474949),c.mark(["1","2","3","N","4","5","6","E","7","8","9","0"][O+D*4],$,L,.038,.013,.021)}o.box(.082,L,.028,.14,.043,.021,h0),s.box(.082,L,.0392,.128,.0368,.0031,1909539);const E=1-(237+48*D+42)/384,_=E+42/384;d.face([F(.021,L-.013,.041),F(.143,L-.013,.041),F(.143,L+.013,.041),F(.021,L+.013,.041)],16777215,[[1.004,E],[1.246,E],[1.246,_],[1.004,_]]);for(const O of[-1,1])s.box(.082,L+.015*O,.042,.126,.0041,.007,O>0?h:4737606,[O*.26,0,0]),s.box(.082+.063*O,L,.042,.003,.033,.006,z0,[0,O*.31,0]);s.box(.082,L+.019,.045,.133,.0016,.019,h0,[-.22,0,0]);for(const O of[-1,1])f(.082+.059*O,L-.018,.043,.0016);k(-.15,L,.024,.016,D?v:u,D*.93-.71),f(.158,L,.034,.005)}for(const D of[-1,1])for(const L of[-1,1])f(.178*D,.078*L,.013,.0055);s.tube(0,.096,.028,.007,.343,z0,10,[0,Math.PI/2,0]);for(const D of[-1,1]){s.hull([[.005,.016,-.088,.085,.28,.186*D],[.026,.014,-.079,.081,.25,.186*D]],9147278);for(const L of[-.069,0,.068])s.tube(.186*D,L,.028,.0092,.006,4737346,12),f(.186*D,L,.031,.0061)}})});for(const D of[-1,1]){A(D<0?0:2,.413*D,D<0?.863:.852,-3.997,-D*.426,.254,.247),r(.418*D,.835,-4.102,[-.236,-D*.414,0],()=>{o.hull([[-.23,.209,-.293,.234,.057],[.053,.221,-.29,.245,.084],[.081,.207,-.267,.237,.077]],7502711),s.box(0,-.179,.094,.413,.048,.024,D<0?10132367:8554115)});const L=[[.104,1.214,-4.141],[.225,1.201,-4.096],[.349,1.169,-4.03],[.527,1.126,-3.963],[.64,1.092,-3.915],[.704,1.003,-3.873],[.751,.906,-3.847],[.786,.724,-3.824]],E=[[0,1.195,-3.819],[.136,1.191,-3.82],[.193,1.183,-3.83],[.216,1.175,-3.846],[.238,1.169,-3.901],[.336,1.162,-3.916],[.45,1.133,-3.871],[.557,1.104,-3.831],[.608,1.076,-3.808],[.646,1.021,-3.77],[.707,.935,-3.714],[.725,.821,-3.696]],_=E.map(([H,X,Q])=>{const J=H<.212?.277:.261,o0=[[-J,.008],[-.09,.003],[-.035,0],[-.012,-.001],[0,-.007],[.006,-.016],[.005,-.026],[-.004,-.034],[-.015,-.036],[-.031,-.029],[-.104,-.02],[-J,-.031]];return(D>0?o0:o0.reverse()).map(([u0,P0])=>F(D*H,X+P0,Q+u0))});o.surface(_,1644826),o.hose(E.map(([H,X,Q])=>[D*H,X-.019,Q+.006]),.0041,3749426,8,52);const O=L.map(([H,X,Q])=>[D*H,X,Q]),$=L.map(([H,X,Q])=>{const J=[[0,0],[-.014,.012],[-.128,.02],[-.281,-.004],[-.406,-.063],[-.338,-.103],[-.162,-.066],[-.021,-.042],[.001,-.028]];return(D<0?J.reverse():J).map(([o0,u0])=>F(D*H,X+u0,Q+o0))});o.surface($,h),o.box(D*.48,.989,-4.263,.48,.189,.223,h,[0,-D*.3,-D*.12]),o.hose(O,.014,2369065,10,31),s.hose(O.map(([H,X,Q])=>[H,X-.014,Q+.001]),.0036,z0,6,24);const K=O.map(([H,X,Q])=>[H,X+.018,Q-.171]);o.hose(K,.012,h0,8,24);for(let H=0;H<6;H++){const[X,Q,J]=O[H];s.beam([X,Q+.019,J-.157],[X,Q+.02,J-.21],.019,z0,.021),f(X,Q-.009,J+.01,.004)}r(D*.326,1.102,-3.994,[-.151,-D*.324,-D*.18],()=>{o.box(0,0,-.021,.178,.085,.054,h0);for(let H=0;H<4;H++)for(let X=0;X<2;X++){const Q=(H-1.5)*.041,J=(X-.5)*.036;s.box(Q,J,.009,.039,.032,.009,z0),o.box(Q,J,.016,.035,.027,.008,H===1&&X===0?4795655:1580321);const o0=(D>0?["ANT","RCS","ALT","OIL","GEN","PWR","COM","LCK"]:["SYNC","BUS","LOX","AIR","CAB","FAN","RES","AUX"])[X*4+H];c.mark(o0,Q,J,.0208,.03,.013,H===1&&X===0?z:"#babdb7",H===1&&X===0?1.24:.155)}}),r(.658*D,.797,-3.794,[-.302,-D*.68,0],()=>{o.hull([[-.081,.099,-.192,.169,.21],[.036,.095,-.189,.156,.26]],re),s.box(0,0,.038,.172,.301,.012,D<0?6842722:10596532);for(let H=0;H<2;H++){const X=.069-H*.146,Q=D>0?-.017:0,J=D>0?.046:.06;D<0?o.box(0,X,.044,.15,.135,.016,h0):s.box(Q,X+.06,.045,.091,.016,.003,re),M(Q,X,.059,J,H+(D>0?2:0));for(let o0 of[-1,1])for(let u0 of[-1,1])f(Q+J*o0,X+u0*J*.92,D<0?.052:.045,.0044);if(D>0){c.mark(H?"D.C.":"HYD",Q,X+.06,.047,.037,.013),k(.057,X+.021,.047,.015,H?v:T1,H?.74:-.37),s.tube(.057,X-.022,.049,.013,.009,z0,14),s.tube(.057,X-.022,.057,.009,.013,H?6362115:12567227,16);for(const o0 of[-1,1])f(.07*o0,X-.061,.047,.004)}}}),D<0&&r(-.57,1.102,-3.987,[-.198,.438,.18],()=>{o.hull([[-.077,.089,-.055,.058,.21],[.002,.083,-.05,.045,.24]],re),s.box(0,0,.003,.154,.085,.005,5857637),s.box(.027,0,.008,.083,.078,.007,h0),s.barrel(-.038,0,[[.003,.035],[.015,.036],[.019,.033],[.018,.026]],u,24),o.tube(-.038,0,.015,.026,.004,h0,24),s.barrel(-.038,0,[[.017,.023],[.021,.023],[.026,.018],[.028,.009]],13932054,20,!0),s.tube(-.04,.002,.028,.008,.002,16768880,16),k(.026,.004,.011,.021,T1,.65),c.mark("MAP",.028,-.027,.013,.029,.012);for(const H of[-1,1])for(const X of[-1,1])f(.071*H,.035*X,.008,.0036)});const G=[[.805,.818,-3.563],[.802,.992,-3.649],[.772,1.09,-3.757],[.719,1.126,-3.92],[.584,1.117,-4.122]];for(let H=0;H<4;H++)o.hose(G.map(([X,Q,J])=>[D*(X+.014*H),Q+.009*H,J-.018*H]),.0081,H===1?z0:h0,7,16);r(.727*D,1.005,-3.812,[.084,-D*.626,.022*D],()=>{o.box(0,0,-.036,.088,.185,.052,re),s.hose([[-.027,-.069,-.02],[-.029,-.068,.026],[-.023,.039,.042],[0,.072,.033],[.025,.059,-.02]],.012,H=>D>0?H<8||H>30?v:h:H>=9&&H<=27&&H%4<2?h0:x,16,38);for(const H of[-1,1])s.tube(H*.026,H*.066,-.013,.019,.017,z0,16);c.mark(D>0?"SEAL":"PULL",0,-.05,-.008,.044,.014,z)}),o.box(.912*D,.867,-3.16,.19,.358,2.107,re),s.box(.908*D,1.014,-3.24,.064,.053,1.61,z0),o.box(.688*D,.765,-3.087,.342,.235,1.211,z0),o.box(.665*D,.888,-3.12,.277,.019,1.167,h0);const W=D<0?["AIR","CAB","AUX","RCS","SYNC","RES","BUS","FAN","NAV  1","PWR"]:["COM","PWR","ANT","LCK","GEN","AIR","LOX","ALT","OIL","FAN"];for(let H=0;H<10;H++){const X=-3.641+H*.116-(H<2?.011:0);H>=2&&H<=(D<0?4:6)||(r(D*.677,.903,X,[-Math.PI/2,0,0],()=>{o.box(0,0,-.011,.259,.11,.022,H%4?re:h);for(const Q of[-1,1])f(Q*.115,.035,.001,.004);if(c.mark(W[H],0,.039,.001,.067,.016,"#babdb7",.49),s.box(0,.026,.001,.211,.0016,.0012,ot),(H+D+2)%4===0){k(-.058,-.009,.003,.027,ot,H*.75),k(.064,-.009,.003,.022,u,-H*.34);for(let Q=0;Q<8;Q++){const J=Q*.571-.276;s.box(-.058+.036*Math.cos(J),-.009+.036*Math.sin(J),.001,.007,.0016,.0018,T1,[0,0,J])}return}for(let Q=0;Q<3;Q++){const J=(Q-1)*.078,o0=-.012;s.tube(J,o0,.004,.021,.008,v,6),s.barrel(J,o0,[[.008,.016],[.014,.014],[.017,.009]],b,12,!0);const u0=(Q*7+H*3+D)%5<2?.33:-.31;s.at(J,o0,.016,[u0,0,.028*D],()=>{s.barrel(0,0,[[0,.005],[.023,.004],[.031,.006],[.042,.007],[.044,.005]],Q===0&&H%3===0?Ao:u,10,!0)}),(H+Q)%4===0&&l.tube(J,-.041,.002,.004,.004,H%3?sr:ws,8)}if(H===3||H===7)for(const Q of[-1,1])s.hose([[.027*Q,-.043,0],[.027*Q,-.038,.047],[.027*Q,-.011,.063],[.027*Q,.018,.044],[.027*Q,.022,0]],.003,Ao,6,10)}),s.box(.892*D,1.043,X,.036,.015,.078,H%4===0?Ao:w3(H)))}const B=(H,X,Q)=>Array.from({length:18},(J,o0)=>{const u0=o0*Math.PI/34;return[D*H*Math.cos(u0),1.088+X*Math.sin(u0),Q-.126*Math.sin(u0)]});o.hose(B(.841,.928,-3.813),.059,h,12,30),s.hose(B(.82,.9,-3.761),.036,z0,10,28),o.hose(B(.784,.861,-3.797),.016,h0,8,29),s.hose(B(.766,.845,-3.796),.005,z0,8,34),o.hose(B(.845,.932,-3.743),.015,h0,8,31);for(const[H,X,Q]of B(.819,.901,-3.725))f(H,X,Q,.0063);const Z=B(.846,.912,-3.864);o.hose(Z,.022,re,10,31),s.hose(B(.833,.894,-3.862),.005,z0,8,32),o.hose([[D*.668,1.646,-3.882],[D*.623,1.732,-3.774],[D*.52,1.855,-3.39],[D*.406,1.938,-2.83],[D*.336,1.914,-2.285]],.022,h0),s.hose([[D*.828,1.14,-3.811],[D*.856,1.182,-3.41],[D*.886,1.166,-2.971],[D*.834,1.12,-2.329]],.015,u);const t0=D*.575,s0=1.598,p0=-3.834;s.hose([[D*.667,1.662,-3.82],[D*.661,1.675,-3.868],[D*.606,1.628,-3.891],[t0,s0,p0-.017]],.009,9210494,10,18),r(t0,s0,p0,[.229,-D*(D>0?.317:.291),-D*.741],()=>{s.hull([[-.043,.038,-.021,.024,.32],[-.026,.078,-.036,.035,.34],[-.007,.091,-.044,.045,.28],[.002,.09,-.044,.044,.32]],5790036),o.hull([[.001,.089,-.043,.043,.33],[.007,.087,-.041,.041,.33]],h0);const H=.082,X=.036,Q=.011,J=[[-H+Q,-X],[H-Q,-X],[H,-X+Q],[H,X-Q],[H-Q,X],[-H+Q,X],[-H,X-Q],[-H,-X+Q]];d.face(J.map(([o0,u0])=>F(o0,u0,.0073)),16777215,J.map(([o0,u0])=>[2.5+.5*o0/H,.5+.5*u0/X]));for(let o0=0;o0<8;o0++){const u0=J[o0],P0=J[(o0+1)%8];s.beam([...u0,.0077],[...P0,.0077],.0019,o0===0?9670008:7829619,.002)}for(const o0 of[-1,1])f(o0*.081,.035,.004,.0034),s.tube(o0*.091,0,-.009,.008,.009,z0,12,[0,Math.PI/2,0])}),r(D*.665,1.672,-3.858,[-.16,-D*.24,D*.69],()=>{s.hull([[-.051,.046,-.068,.108,.312],[.031,.04,-.056,.072,.22]],v),o.box(0,.017,.032,.044,.087,.013,h);for(const H of[-.027,.047])f(0,H,.041,.009)});for(let H=0;H<2;H++){const X=B(.836+.008*H,.916+.012*H,-3.719);if(o.hose(X,.0064,H?h0:3746851,7,38),H===1)for(let Q=1;Q<17;Q+=3){const[J,o0,u0]=X[Q];s.box(J,o0,u0+.005,.023,.012,.014,Q===4?v:z0,[0,0,D*Q*Math.PI/34])}}r(D*.804,1.242,-3.734,[-.141,-.139*D,.213*D],()=>{s.box(0,0,0,.046,.124,.012,v),o.box(0,-.002,.008,.04,.095,.007,h0),f(0,.053,.009,.0039),f(0,-.056,.009,.0039);for(let H=0;H<11;H++){const X=.002+H%3*.0011;s.box(0,-.033+H*.005,.012,X*(H%4+3.76),.0017,9e-4,H===7?x:u)}c.mark(D<0?"SEAL":"LCK",0,.033,.012,.034,.012,"#babdb7",.31)});for(let H=0;H<11;H++)f(.78*D,1.012,-3.7+H*.123)}const S=Ft(2048,128,(D,L,E)=>{D.fillStyle="#191b1a",D.fillRect(0,0,L,E),D.textAlign="center",["TRIM","RCS","SYNC","DOCK","COM 1","COM 2","PWR","AUX","NAV","CAB","OXY","BAT","GEN","BUS","FAN","AIR"].forEach((_,O)=>{D.fillStyle=O===3?"#ffad4e":"#bfc8af",D.font="bold 34px Menlo",D.fillText(_,64+128*O,49),D.fillRect(128*O+14,63,100,4),D.font="bold 26px Menlo",D.fillText(O%3===0?"AUTO":"ON",64+128*O,103)})}),y=new e0;for(const D of[-1,1]){Ve(o,s,l,y)(.413*D,.547,-3.901,[-.491,-D*.415,0],()=>{o.box(0,0,-.046,.436,.271,.108,re),s.box(0,0,.013,.419,.241,.011,D<0?3423033:5724501),y.face([F(-.196,.03,.023),F(.196,.03,.023),F(.196,.097,.023),F(-.196,.097,.023)],16777215,[[D<0?0:.5,0],[D<0?.5:1,0],[D<0?.5:1,1],[D<0?0:.5,1]]);for(let E=0;E<8;E++){const _=(E-3.5)*.048;s.tube(_,-.028,.026,.024,.022,h0,10),s.tube(_,-.028,.04,.017,.019,ot,10),s.tube(_,-.014,.068,.009,.06,T1,10,[-.61,0,0]),l.box(_,-.087,.024,.039,.008,.009,E%4?sr:ws),(E===3||E===4)&&s.box(_+D*.024,-.03,.062,.008,.078,.083,Ao)}for(let E of[-1,1])for(let _ of[-1,1])f(.201*E,.105*_,.021)}),r(.753*D,1.057,-3.722,[-.19,-D*.681,-D*.056],()=>{s.hull([[-.072,.072,-.139,.146,.32],[-.024,.068,-.129,.119,.26]],z0),o.box(0,0,-.019,.106,.163,.013,h0),s.barrel(0,.036,[[-.017,.049],[.011,.047],[.023,.039]],u,32,!0),o.tube(0,.036,.023,.029,.012,h0,24),s.barrel(0,.036,[[.029,.022],[.032,.021],[.033,.017]],v,24,!0),s.lathe(0,.036,[[.032,.018],[.04,.018],[.043,.015]],ot,6),o.tube(0,.036,.043,.008,.001,h0,6);for(let E=0;E<3;E++){const _=E*2.094+D*.44;f(.035*Math.cos(_),.036+.035*Math.sin(_),.023,.0034)}for(const E of[-1,1])f(.054*E,-.091,-.015,.007);D<0?(s.hose([[0,.033,.033],[-.01,-.013,.063],[-.008,-.193,.083],[0,-.213,.078]],.015,E=>E>=10&&E<34&&E%5<2?h0:x,18,44),s.box(0,-.179,.101,.069,.043,.018,Ao),c.mark("OPEN",0,-.179,.112,.052,.02)):(s.tube(0,-.041,.016,.024,.06,z0,10),s.box(.012,-.065,.048,.033,.08,.029,ot,[.08,.1,.31]),c.mark("OXY",0,-.1,-.01,.052,.019,z))});const L=[[D*.729,.917,-3.856],[D*.81,1.003,-3.706],[D*.834,1.087,-3.594],[D*.843,1.052,-3.481],[D*.835,.876,-3.332]];o.hose(L,.022,h0,8,27),s.hose(L.map(([E,_,O])=>[E+.025*D,_,O-.018]),.008,D<0?v:10586468);for(let E=0;E<6;E++){let _=E*.108;s.box(.854*D,1.011,-3.697+_,.054,.037,.034,E%4===1?Ao:z0)}}y.mesh(a,new Zs({map:S}),!1),o.tube(0,.54,mo.z,.11,.122,h0,24,[Math.PI/2,0,0]);for(let D=0;D<5;D++)o.tube(0,.576+D*.011,mo.z,.105-D*.013,.009,z0,19,[Math.PI/2,0,0]);const m=r3(a,e);o.tube(0,mo.y-.006,mo.z,.031,.078,z0,18,[Math.PI/2,0,0]);const g=u3(a,m,o,s,e);o.hull([[-4.621,.139,1.101,1.212],[-4.337,.189,1.092,1.205],[-4.094,.174,1.112,1.182]],re);for(const D of[-1,1]){const L=[[D*.171,1.147,-4.123],[D*.187,1.217,-4.181],[D*.195,1.329,-4.211],[D*.201,1.538,-4.274],[D*.194,1.57,-4.281]];s.hose(L,.008,5658186,10,24);const E=L.map(([_,O,$],K)=>{const G=[.025,.031,.024,.015,.007][K],W=[[-G,-.01],[G,-.01],[G,.018],[.58*G,.026],[-.47*G,.024],[-G,.011],[-G,-.01]];return(D===1?W.reverse():W).map(([B,Z])=>F(_+D*(B+.01),O,$+Z))});o.surface(E,2368803),s.box(.209*D,1.31,-4.183,.027,.178,.036,4475216,[-.237,0,-.045*D]);for(const _ of[1.256,1.347,1.411,1.531])f(.21*D,_,-4.15-.25*(_-1.25),.0063);o.hose(L.map(([_,O,$])=>[_+D*.01,O,$-.008]),.012,h0,8,16),o.beam([.186*D,1.179,-4.167],[.204*D,1.4,-4.218],.026,re,.056),s.beam([.133*D,1.186,-4.088],[.183*D,1.286,-4.199],.013,ot,.014,8);for(let _=0;_<3;_++)f(D*(.184+_*.004),1.21+_*.061,-4.142-_*.019,.0051);s.box(.171*D,1.19,-4.135,.066,.041,.049,11909293,[-.08,0,-D*.129]),s.beam([.037*D,1.178,-4.075],[D*.169,1.187,-4.113],.023,12040366,.009);for(let _=0;_<3;_++)f(D*(.058+_*.033),1.181+.002*_,-4.075-.009*_,.0043);f(D*.161,1.193,-4.11,.0081)}r(0,1.195,-4.273,[Math.PI/2,0,0],()=>{s.barrel(0,0,[[-.027,.118],[-.015,.133],[.025,.14]],z0,36),o.tube(0,0,-.016,.115,.017,3425846,32),o.tube(0,0,-.023,.097,.006,5587228,32),s.barrel(0,0,[[-.025,.086],[-.035,.081],[-.036,.078]],10059842,48),o.barrel(0,0,[[-.054,.121],[-.048,.132],[-.018,.132]],h,42),s.barrel(0,0,[[-.022,.094],[-.049,.109],[-.054,.121]],h0,42);for(let D=0;D<5;D++){let L=.103+D*.005;o.barrel(0,0,[[-.024-.005*D,L],[-.026-.005*D,L-.002]],h0,40)}}),v3(a,i.tex,e.probe,e.noise),c.finish(a),o.box(0,1.991,-3.785,.433,.107,.222,re),s.box(0,1.961,-3.667,.391,.073,.058,z0);for(let D=0;D<8;D++){const L=(D-3.5)*.044;o.box(L,1.966,-3.63,.037,.043,.027,h0),l.box(L,1.952,-3.621,.018,.016,.018,D%3?b3:ws)}o.fair([[-2.356,.722,.437,1.208],[-2.317,.831,.399,1.288],[-2.128,.822,.391,1.272],[-2.014,.701,.443,1.184]],h0,.55,30),o.fair([[-2.681,.278,.596,1.299],[-2.643,.316,.569,1.421],[-2.474,.294,.608,1.415],[-2.374,.232,.698,1.299]],re,.49,24),o.fair([[-2.824,.108,1.395,1.629],[-2.791,.176,1.332,1.664],[-2.723,.208,1.256,1.692],[-2.655,.211,1.244,1.68],[-2.631,.18,1.277,1.648]],3685173,.518,32,3),o.fair([[-2.692,.216,1.25,1.68],[-2.661,.226,1.238,1.709],[-2.548,.212,1.199,1.704],[-2.494,.186,1.148,1.657]],2434857,.56),o.fair([[-2.481,.293,.919,1.55],[-2.432,.32,.83,1.603],[-2.305,.269,.931,1.579],[-2.267,.228,1.079,1.523]],h,.457);for(let D=-2;D<=2;D++){const L=-2.425+D*.042;s.box(0,1.603,L,.357,.015,.024,D%2?h0:6907479)}for(const D of[-1,1]){const L=(_,O,$)=>[_*D,O,$];s.box(D*.206,1.079,-2.697,.103,.736,.049,6182211,[0,0,-.114*D]),s.box(D*.222,1.186,-2.723,.118,.078,.037,ot),s.hose([L(.184,1.312,-2.748),L(.188,1.576,-2.748),L(.151,1.659,-2.751),L(.076,1.683,-2.751),L(0,1.689,-2.751)],.005,9012336,6,20),o.fair([[-2.761,.022,1.31,1.465,0,.248*D],[-2.682,.051,1.278,1.527,0,.236*D],[-2.573,.061,1.039,1.624,0,.225*D],[-2.423,.022,.882,1.553,0,.259*D]],4606277,.645,16);for(let[_,O]of[[1.406,-2.661],[1.518,-2.584],[1.344,-2.553]])s.tube(.282*D,_,O,.023,.023,h0,12,[0,Math.PI/2,0]),s.tube(.296*D,_,O,.013,.012,11116422,6,[0,Math.PI/2,0]);for(let _=0;_<4;_++){const O=.296+_*.033,$=[L(.159+_*.026,1.52,-2.601),L(O,1.61-.027*_,-2.536),L(O+.059,1.473,-2.404),L(.41+.038*_,1.374,-2.272),L(.43+.048*_,1.281,-2.193),L(.46+.048*_,1.156,-1.847)];s.hose($,.014,[7827555,4080449,2500392,9725761][_],8,23),s.beam($[2],L(O+.07,1.446,-2.38),.039,z0,.039,9)}const E=D*.292;o.fair([[-2.292,.154,1.068,1.41,0,E],[-2.17,.161,1.073,1.451,0,E],[-1.987,.148,1.078,1.418,0,E],[-1.84,.129,1.025,1.323,0,E]],3685181,.398,18);for(let _=0;_<9;_++)s.box(E,1.442-_*.004,-2.192+.026*_,.221,.016,.012,_%4===0?z0:h0,[.14,0,0]);for(let _=0;_<5;_++){const O=D*(.339+_*.073);s.tube(O,1.148,-2.371,.032,.075,_===2?ot:re,12),s.tube(O,1.148,-2.416,.023,.017,_===2?Ao:z0,9)}s.hose([L(.68,.978,-2.307),L(.691,1.203,-2.274),L(.57,1.264,-2.065),L(.49,1.186,-1.721)],.031,z0,9,16)}const w=[o.mesh(a,e.deck),s.mesh(a,e.trim)],T=w.map(({geometry:D})=>{const L=D.index.array,E=D.attributes.position,_=[],O=[];for(let $=0;$<L.length;$+=3)(Math.max(E.getY(L[$]),E.getY(L[$+1]),E.getY(L[$+2]))>.867?_:O).push(L[$],L[$+1],L[$+2]);return L.set(_),L.set(O,_.length),_.length});l.mesh(a,e.lights,!1);const C=x3(i.tex,e);d.mesh(a,C,!1);const P=a.children.filter(D=>!w.includes(D)),q=h3(a,e),I=new Ha,U=new q0;function j(D){if(!p.visible)return;U.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse).multiply(a.matrixWorld),I.setFromProjectionMatrix(U,D.coordinateSystem,D.reversedDepth);let L=1/0,E=0;for(const _ of p.userData.slices)I.intersectsBox(_.bounds)&&(L=Math.min(L,_.start),E=_.end);E===0?p.visible=!1:p.geometry.setDrawRange(L,E-L)}let V=-1;function N(D,L,E,_,O=!1){m.rotation.set(si(L.spin),0,ni(L.spin));const $=D>.43||O;for(let K=0;K<w.length;K++)w[K].geometry.setDrawRange(0,$?1/0:T[K]);for(const K of P)K.visible=$;$&&p.geometry.setDrawRange(0,1/0),q.animate(L,E,D),$&&g(),$&&E-V>1/30&&(i.update(L,E,_),V=E)}return{home:a,show:N,panel:C,breakers:p,trimParts:w,selectRacks:j,helmet:q.helmet}}function w3(t){return t%3===0?8487815:3751231}function M3(t,e,a){const{place:o}=t,s=6580592,l=11645353;e.tube(79,-57,21,11.14,16.7,s,24,[0,1.571,0]);for(const d of[-1,1])e.beam([61,-57+d*26,-2],[85,-57+d*5,21],2.36,l),e.beam([59,-57+d*26,42],[85,-57+d*5,21],1.71,s);o(85,-57,21,[.034,1.386,.183],()=>ii(t,e,a))}function ii(t,e,a){const{place:o,film:s,cells:l}=t,d=15000280,p=11645353,c=2304048,r=6580592,i=13736786,n=i0(9643);function f(u){const b=u*32.6;e.beam([0,u*7.6,68],[0,b,68],.634,p,.634,8);for(const z of[-1,1])e.beam([z*3.6,u*8,66.7],[.43*z,b,68.3],.36,r),e.beam([z*1.7,u*9,67],[0,u*12.7,68],.27,i);e.tube(0,u*13.5,68,1.31,2.7,r,12,[1.571,0,0]);const x=a?-1.126:u<0?.104:-.036,v=a?0:u<0?-.173:.417;o(0,b,68,[v,x+u*.084,u*.129],()=>{const k=(M,A,R)=>F(A*Math.cos(M),A*Math.sin(M),R);for(let M=0;M<14;M++){const A=M*Y/14,R=(M+1)*Y/14,S=k(A,16.14,-.076);e.beam([0,0,.123],S.toArray(),.183,M%2?p:c,.239);for(let y=0;y<2;y++){const m=A+(R-A)*y/2+.002,g=m+(R-A)*.5-.004,w=y===0?-.073:.338,T=y===0?.338:-.073;for(let C=0;C<4;C++){const P=1.92+C*3.473,q=P+3.405,I=[k(m,P,w),k(m,q,w),k(g,q,T),k(g,P,T)],U=[[0,P/17.2],[0,q/17.2],[q/78,q/17.2],[P/78,P/17.2]];l.coat(()=>l.face(I,a0(y?10507024:6893833,n(.75,1.21)),U)),l.face(I.reverse(),a0(3421512,n(.575,1.19)),U.reverse())}}e.beam(S.toArray(),k(R,16.14,-.076).toArray(),.125,i)}e.tube(0,0,.18,2.021,.84,c,20),s.tube(0,0,.74,1.71,.375,p,16),e.tube(0,0,1,1.037,.34,r,12)})}e.barrel(0,0,[[-4,8.9],[1,9.64],[1.8,7.52],[5,7.48],[5.57,9.16],[6,9.16],[8,7.36]],r,28,!0);for(let u=0;u<12;u++)o(0,0,0,[0,0,u*Y/12],()=>{e.box(0,8.24,3.51,1.76,1.47,4.76,u%3?c:i)});e.tube(0,0,33.8,10.94,43.68,c,32),s.barrel(0,0,[[7,7.62],[9.34,10.4],[12.18,11.55],[12.75,11.73],[13.2,11.3]],p,36,!0);for(let u=0;u<6;u++){const h=12.93+u*7.051;s.coat(()=>{s.barrel(0,0,[[h,11.19],[h+.29,11.959],[h+1.43,12.11],[h+5.35,12.17],[h+6.29,12.01],[h+6.69,11.21]],(b,x)=>a0(b===0||b===4?r:x===12&&u<2?10504752:d,.946+.046*Math.cos(x*.74+u)),48)}),e.barrel(0,0,[[h+.52,12.09],[h+.667,12.09]],r,32)}for(let u=0;u<4;u++)o(0,0,0,[0,0,Y*u/4-.47],()=>{e.box(0,12.034,34,1.13,.62,42.5,r);for(const h of[-.43,.43]){e.tube(h,12.49,34,.166,41.9,p,7);for(let b=0;b<6;b++)e.box(h,12.531,16+b*7.05,.48,.33,.561,c)}s.box(0,12.77,38,1.58,.59,4.92,u%2?i:p),e.box(0,13.03,37.25,1.4,.31,.982,c)});s.barrel(0,0,[[54.9,11.56],[55.65,11.78],[58,10.47],[59.8,8.81],[60.11,7.26]],p,36,!0),e.tube(0,0,64.9,7.87,11.7,c,24);for(let u=0;u<12;u++)o(0,0,0,[0,0,u*Y/12+.09],()=>{const h=n(63,66.8);s.box(0,8.13,h,3.71,n(1.13,2.86),n(4.9,8.27),u%4?5915438:r,[.045,.038,.078]),e.box(0,9.5,h,2.49,.46,3.1,c,[.045,.038,.078]);for(const b of[-1,1])e.hose([[b*1.84,8.1,58.6],[b*.63,10.1,60.9],[b*1.8,10.66,h],[b*1.72,10.1,68.3],[b*.88,9.3,70.2]],b>0?.23:.165,b<0?p:c,5,8);e.beam([-1.81,9.08,57.8],[1.8,9.71,70.1],.287,p),u%3===0&&(e.box(0,9.64,65,2.43,2.44,4.28,r),e.tube(0,11,65,.831,1.65,c,10,[1.571,0,0]),a?.tube(0,11.92,65,.713,.28,a0(u%2?15161379:13956863,3.36),10,[1.571,0,0])),e.hose([[1.53,9.3,54.4],[.65,11.69,57.5],[1.92,11,61.24],[1.61,10.7,67.45],[.76,8.74,72]],.246,u%3?c:p,5,8)});e.barrel(0,0,[[68.9,7.04],[70.39,9.5],[71.61,9.5],[72,8.31],[72.46,6.21]],r,24,!0),s.tube(0,0,72.82,5.91,.82,i,24),e.tube(0,0,73.29,4.52,.21,c,24);for(let u=0;u<6;u++)o(0,0,0,[0,0,u*Y/6],()=>{e.barrel(0,3.5,[[73,1.31],[73.85,.91],[75.124,1.18],[76.1,1.46],[76.08,1.29],[74.1,.72]],r,14)});for(const u of[-1,1])f(u)}const k3=F(423,1576,1681),z3=new M0().setFromEuler(new x1(-.47,-.724,.124,"YXZ"));function S3(t,e){const a=new T0;a.position.copy(k3),a.quaternion.copy(z3),t.add(a);const o=new e0(3.7,3245),s=new e0(6.9,875),l=new e0(2.5),d=new e0(1.92,9299),p=new e0(1.26,838),c=Ve(o,s,l,d,p),r=i0(84521),i=14013385,n=10065808,f=7961986,u=3355194,h=11824163,b=1118745,x=[-1,1],v=Y*.25;for(const y of x)for(const m of x)o.box(0,y*1.55,m*1.53,126,.19,.17,n);for(let y=0;y<36;y++){const m=(y-17.5)*3.5;for(const w of x){const T=(y%2*2-1)*1.54;o.beam([m-1.75,T,1.53*w],[m+1.75,-T,1.53*w],.122,i),o.beam([m-1.75,1.55*w,T],[m+1.75,1.55*w,-T],.131,f),o.box(m-1.75,0,1.53*w,.17,3.23,.16,i),y%3===0&&o.box(m-1.69,w*1.55,0,.32,.23,3.44,i)}if(y<2||y>33)continue;const g=y%2?1:-1;s.box(m,.24*g,0,3.37,1.24,1.74,u),r()<.69&&(d.box(m-.19,.71*g,1.06,2.94,1.47,.96,r()>.25?i:f),o.box(m-.08,.56*g,1.573,1.04,.88,.17,n),o.box(m+.79,.56*g,1.65,.79,.66,.23,u)),o.hose([[m-1.68,1.63,.97],[m-1.13,2.17,1.4],[m+1.22,1.92,1.55],[m+1.71,1.63,1]],.082,y%6?i:h)}for(const y of x){for(const[m,g]of[42.5,59].entries())c(g*y,0,0,[.737,m?.4:1.468,y*.004],()=>{o.tube(0,0,0,1.54,5.9,u,16,[0,v,0]);for(const w of x){o.tube(0,w*2.45,0,1.18,1.83,i,20,[v,0,0]),o.tube(0,w*3.18,0,.86,.77,h,20,[v,0,0]),o.box(0,w*17.95,0,.162,28.9,.2,f);const T=m?y:-y;o.box(0,w*3.79,T*.56,1.84,.71,.54,u),d.box(-.393,w*3.78,T*.822,.93,.67,.18,n);for(const C of x)o.hose([[C*.29,w*1.74,T*.79],[C*.66,w*2.61,T*1.49],[C*.68,w*3.37,T*1.22],[C*.56,w*3.74,T*.724]],.083,C===y?h:b,6,10),o.box(C*.15,w*18.044,T*.114,.061,28.58,.054,C===y?h:f);for(let C=0;C<28;C++){const P=w*(4.04+C),q=C%2?1:-1;o.beam([.192*q,P,T*.069],[-.192*q,P+w,T*.069],.046,C%5?f:h,.049),C%4===0&&o.box(0,P,T*.106,.481,.102,.082,C%12?n:u)}for(const C of x)o.beam([.223*C,w*4,-.17],[.223*C,w*32.28,-.17],.058,i),o.beam([.223*C,w*4,-.17],[6.89*C,w*32.28,-.17],.018,u);o.box(0,w*32.43,0,13.7,.22,.32,i);for(const C of x){const P=C*3.72;s.box(P,w*3.947,0,6.52,.76,.72,a0(f,r(.78,1.17))),o.box(P+3.12*C,w*18.36,0,.062,28.1,.09,h),o.box(P+3.214*C,w*18.34,0,.048,28.11,.051,n);for(let q=0;q<14;q++){const I=(5.415+q*1.998)*w,U=Math.sin(q*.73)*.074+.023*(q%2);l.box(P,I,U,6.09,1.944,.032,a0(m?3483952:3683140,r(.7,1.19)),[Math.cos(q*.73)*.026,0,0]),o.box(P,I-.97*w,U,6.18,.046,.059,q%7?7555108:h),o.box(P+3.134*C,I-.81*w,U*.5,.244,.17,.116,q%4===0?n:h),o.box(P-3.031*C,I-.76*w,U,.117,.405,.061,q%3===0?f:h)}}}});for(let m=-1;m<=1;m++){const g=y*(22.4+5.14*m);o.tube(g,1.497,.34,.684,4.62,n,12,[0,v,0]);for(const w of x)o.tube(g+w*1.87,1.497,.34,.777,.394,f,12,[0,v,0]),o.hose([[g+1.91*w,.83,.34],[g+1.91*w,1.03,1.31],[g+1.81*w,2.88,1.47],[g+1.89*w,3.52,1.17]],.075,i);c(g,1.53,.37,[3.784+m*.014+y*.046,.21*y+.064*m,.049*y],()=>{o.box(0,-11.45,0,.16,22.73,.12,u);for(let w=0;w<7;w++){const T=-1.978-w*3.113,C=.042*Math.sin(w*1.41+y*.47)+.057*(w%2),P=(w%2?.03:-.037)+.0019*m;p.coat(()=>p.box(0,T,C,4.89,2.995,.077,a0(w%2?16185074:15922422,r(.987,1.024)),[P,0,0]));for(const q of x){o.box(q*2.384,T,C,.076,3.045,.14,i),o.box(q*2.23,T+1.535,C,.21,.13,.179,u),o.box(q*1.62,T+1.524,C,.38,.14,.129,f);for(let I=0;I<3;I++)o.box((.235+I*.934)*q,T,C-.074,.038,2.899,.06,n,[P,0,0])}o.box(0,T-1.4975,C,4.84,.061,.132,u)}})}for(let m=0;m<5;m++)o.tube(y*(33.4+m*.56),0,0,2.29-.39*(m%2),.47,m%2?u:n,18,[0,v,0]);for(let m=0;m<11;m++){const g=m*Y/11,w=2.12*Math.sin(g),T=2.12*Math.cos(g);d.box(y*34.54,w,T,1.79,.687,.493,m%4?f:i,[g,0,0]),o.hose([[y*32.63,w*.61,T*.61],[y*33.17,w,T],[y*35.83,w,T],[y*36.39,w*.71,T*.74]],.072,m%4?i:h,5,7)}}function z(y,m,g=!1){const w=y*.5,T=m;s.barrel(0,0,[[-w,m*.67],[-w+.4,m*.86],[-w+1,m],[w-1,m],[w-.41,m*.86],[w,m*.67]],g?n:i,28,!0);const C=Math.max(1,Math.round((y-2)/1.42));qs(p,T+.047,-w+1,w-1,g?12827313:12304323,C);for(const P of x){for(const[q,I,U,j]of[[.02,.67,.42,u],[.23,.76,.14,n],[.88,1.03,.217,f],[1.2,1.087,.086,i]])o.tube(0,0,(w-q)*P,I*m,U,j,24);o.tube(0,0,(w+.19)*P,.579*m,.221,n,24),o.tube(0,0,(w+.32)*P,.468*m,.086,b,24),o.tube(0,0,(w+.357)*P,.391*m,.11,f,24)}for(let P=0;P<12;P++){const q=P*Y/12;c(0,0,0,[0,0,q],()=>{const I=m+.118;o.box(0,I,0,P%4===0?.228:.061,.088,y-1.8,P%3?f:i);for(let U=0;U<3;U++){const j=r(-.65,.65)*(w-1);if(P%2===0){const V=r(.24,.59);s.box(.16,I+.12,j,.47,V,.72,U===0?n:i),o.box(.16,I+.11+V*.51,j,.264,.042,.4,U%2?h:u)}else o.hose([[-.27,I,j-.51],[-.27,I+.17,j-.43],[-.27,I+.17,j+.43],[-.27,I,j+.51]],.036,r()<.07?h:i,5,5)}})}}c(0,-1,4,[-v,0,0],()=>z(13,2.48)),c(0,12.36,4,[-v,0,0],()=>z(12.7,2.13,!0)),c(0,-14,4,[v,0,0],()=>z(11.865,2.15,!0)),c(0,-6.3,8.1,[0,0,0],()=>z(6.64,1.89)),c(-8.4,-6,4,[0,v,0],()=>z(12.4,2.09)),c(7.52,-6,4,[0,v,0],()=>z(10.88,1.99,!0)),c(0,8.1,-2.1,[0,0,0],()=>z(8.85,1.81));for(const y of x){for(let m=0;m<7;m++){const g=y*(2.2+m*1.89);d.box(g,1.99,.16,1.81,r(1.1,1.82),2.11,m===6?h:n),s.box(g-.41,3.08,.6,.688,.54,.862,u),o.beam([g,1.65,1.33],[g+.62,3.16,1.34],.123,i)}c(0,22.26,3.86,[0,0,.1],()=>{o.box(y*7.32,0,0,.12,3.81,.12,n);for(let m=0;m<5;m++)l.box((m*2.13+2.1)*y,0,0,2.071,3.76,.09,3687256)})}for(let y=0;y<27;y++){const m=-18+y*1.38,g=r(1.8,2.39),w=(y%2===0?1:-1)*g,T=r(.47,1.36);d.box(w,m,3.1,r(.71,1.17),T,r(1.18,2.41),y%7===0?h:n),s.box(w,m,1.89,.89,T*.82,.61,y%4===0?u:i),o.hose([[w-.2,m-.8,1.71],[w-.64,m,1.33],[w-.78,m+.96,1.48],[w-.38,m+1.37,1.89]],.045,y%4===0?h:f),y%3===0&&o.tube(w+.31,m,1.54,.372,.66,u,12)}for(const y of[-36,-22,-4,6,18,31]){s.box(y,.81,-2.2,2.32,2.47,1.244,i);for(let m=0;m<5;m++)o.tube(y-.92+m*.45,.82,-2.96,.18,.53,m%3===0?n:u,9);o.tube(y,1.96,-2.43,.45,1.24,u,14,[v,0,0]),o.tube(y,3.74,-2.43,.048,3.57,b,8,[v,0,0])}o.beam([2,2,3],[6,8,6],.39,i,.39,9),o.beam([6,8,6],[4,13,9],.39,i,.39,9);for(const y of[[2,2,3],[6,8,6],[4,13,9]])o.tube(...y,.48,.84,n,16);c(-15.7,-6,4,[0,-v,.17],()=>{s.barrel(0,0,[[-1.7,1.71],[-1.27,1.71],[-.56,.836],[.13,.89],[.55,1.87],[3.6,1.91],[4.73,1.54],[5.06,1.33]],u,24,!0),d.barrel(0,0,[[.38,1.81],[.79,1.936],[1.47,2.01],[2.9,2.09],[3.14,1.97]],i,26);for(let y=0;y<18;y++)c(0,0,0,[0,0,y*Y/18],()=>{const m=2.017+r(.012,.058);if(o.tube(0,m,1.91,.047,2.56,y%3?n:h,6),y%2===0&&(d.box(.41,m-.029,1.42,.62,.235,.486,y%3?i:f),o.tube(.385,m+.1,3.62,.147,1.09,n,10)),y===4||y===13){o.tube(0,2.179,1.991,.427,1.549,u,10,[v,0,0]),o.box(0,5.12,1.991,.087,6,.097,n);for(let g=0;g<7;g++)l.box(0,3.23+g*.831,1.95,3.18,.8,.098,3356994)}})});for(const[y,m,g]of[[-22.8,2.83,1.86],[18,3.21,-2.3],[31.8,-2.07,1.27],[-7,-2.91,-1.41]]){o.box(y,m,g,5.19,.24,4.21,f);for(const w of x){o.beam([y-2.35,m,g+1.97*w],[y-.58,0,1.31*w],.174,n),o.beam([y+2.41,m,g+1.97*w],[y+.58,0,1.31*w],.174,i);for(let T=0;T<5;T++){const C=y+T*.98-1.96,P=g+w*.92,q=r(.6,2.67);d.box(C,m+.094+q/2,P,.934,q,1.72,r()<.18?h:i),o.tube(C,m+q+.21,P,.37,.4,f,9,[v,0,0]),o.hose([[C-.24,m+q+.19,P],[C-.23,m+q+.58,P],[C+.187,m+q+.62,P],[C+.2,m+q+.11,P]],.056,i,5,6),T%3===0&&o.box(C,m+q,P+w,.54,.721,.295,u)}}}const k=[[-5,1.1,-1.51],[-7.4,5.1,-4.32],[-1.3,9.47,-4.89],[7,8.75,-2.14],[11,5.47,-.11]];for(let y=1;y<k.length;y++){const m=k[y-1],g=k[y];o.beam(m,g,.37,i,.37,10),o.tube(...g,.63,.71,f,16),o.tube(g[0],g[1],g[2]+.39,.43,.14,h,12),o.tube(g[0],g[1],g[2]-.41,.43,.141,u,12)}o.hose(k.map(([y,m,g])=>[y,m+.164,g+.214]),.071,f,6,28);for(let y=0;y<3;y++)c([11.5,-14,-8][y],[5,3.88,-9][y],3,[y*.216-.17,-.28+y*.39,0],()=>{o.box(0,-1.35,-1.23,.39,3.16,.51,u),s.barrel(0,0,[[-.415,.5],[-.29,.87],[.044,1.362],[.32,1.61]],i,22),d.barrel(0,0,[[.32,1.61],[.202,1.45],[.043,1.156],[-.218,.511],[-.277,.025]],n,22,!0),o.tube(0,0,.433,.041,1.46,i),o.tube(0,0,1.058,.16,.25,u)});c(0,21.82,4,[-v,0,0],()=>{s.barrel(0,0,[[-3.31,1.42],[-2.58,1.88],[-2.06,1.916],[-1.74,1.91],[-1.53,1.34],[.76,1.31],[1.49,1.78],[2.37,1.56],[2.73,.947]],f,28,!0);for(let y=0;y<8;y++){o.tube(0,0,-1.52+y*.301,1.43+.066*(y%2),.127,y%3?n:i,22);const m=Y*y/8;c(1.57*Math.cos(m),1.57*Math.sin(m),-.21,[0,0,m],()=>{d.barrel(0,0,[[-.912,.095],[-.82,.268],[-.59,.355],[.69,.351],[.925,.151]],y%3?i:u,9,!0),o.tube(.322,0,0,.058,2.977,y%4?n:h,6)})}}),c(0,29.412,4,[-v,0,.104],()=>{s.barrel(0,0,[[-5.036,.85],[-4.659,.949],[-3.41,.945],[-3.095,1.374],[-2.28,1.73],[1.19,1.754],[1.81,1.19],[2.83,1.146],[3.28,1.529],[5.831,1.51],[6.519,.824]],u,24,!0);for(let y=0;y<12;y++){const m=Y*y/12;c(0,0,0,[0,0,m],()=>{const g=y%7===0?h:y%5?i:n;d.box(0,1.74,-.591,.887,.21,3.472,g),o.box(-.386,1.895,-.591,.044,.089,3.57,f),o.hose([[-.31,1.026,-3.66],[-.27,1.943,-2.314],[-.23,1.964,1.11],[-.299,1.257,2.17]],.065,n,5,7),o.tube(0,1.49,4.736,.12,2.68,y%2?f:u,6),y%3===0&&o.tube(0,1.411,6.13,.184,.61,n,10)})}for(const y of x){o.box(y*5.11,0,-2.53,8.62,.13,.126,i);for(let m=0;m<5;m++)l.box(y*(2.5+m*1.57),0,-2.47,1.53,.092,2.617,3622755,[.18,0,0]);o.tube(y*1.157,0,4.43,.199,1.06,n,10,[0,v,0])}o.tube(0,0,6.49,.762,.514,u,20),o.tube(0,0,6.71,.587,.21,b,16)});for(let y=0;y<22;y++){const m=3.31*(y-10.34),g=y%5?n:i;if(Math.abs(m)<4.9||y===3||y===19)continue;const w=-1.76-r(0,.26),T=r(-.53,.22);d.box(m,T,w,3.11,1.83,.489,g);for(let C=0;C<3;C++){const P=m-1.058+C*.989;o.box(P,T,w-.263,.864,1.53,.092,y%4&&C?g:f),(y+C)%4===0&&s.box(P,T-.41,w-.29,.668,.58,.166,u),o.hose([[P-.31,T-.71,w-.25],[P-.296,T+.225,w-.461],[P+.236,T+.272,w-.47],[P+.269,T-1.113,w-.137]],.037,C===1?h:i,5,6)}for(let C=0;C<3;C++){const P=-1.247-.179*C;o.beam([m-1.68,P,-1.755],[m+1.68,P,-1.755],.104,C%2?i:f,.104,6)}y%3===0&&(o.tube(m,-2.11,-1.86,.373,1.34,i,13,[v,0,0]),o.tube(m,-2.87,-1.86,.44,.314,f,13,[v,0,0]),o.tube(m,-3.28,-1.86,.032,1.389,u,6,[v,0,0]))}for(const[y,m,g]of[[6.912,-5.828,1.373],[-11.62,-5.92,1.197],[1.57,1.1,1.46]]){s.barrel(y,m,[[-3.23,.76*g],[-2.98,.98*g],[-1.711,g],[-1.13,.79*g],[1.179,.774*g],[2.16,1.071*g],[3.68,g]],i,22,!0);for(let w=0;w<4;w++)o.tube(y,m,-2.913+w*.415,g+.07,.142,w===2?u:n,22);o.tube(y,m,-3.231,.71*g,.093,f,22),o.tube(y,m,-3.302,.489*g,.084,b,22);for(let w=0;w<6;w++){const T=Y*w/6;o.tube(y+Math.sin(T)*g,m+Math.cos(T)*g,.311,.093,4.31,n,8)}}for(const y of x){const m=[9*y,-2.82,-1.81],g=[14*y,-5.52,-3.51],w=[15.01*y,-10.1,-1.88];o.beam(m,g,.33,i,.33,9),o.beam(g,w,.27,i,.27,9);for(const T of[m,g,w])o.tube(...T,.458,.79,f,12),o.tube(T[0],T[1],T[2]-.44,.366,.13,n,12);o.hose([m,[11*y,-4.37,-2.53],[14.21*y,-5.581,-3.49],[14.81*y,-8.29,-2.87],w],.072,h)}for(const y of x){const m=y<0?.74:.39;for(let w=0;w<10;w++){const T=y*(4.4+3.16*w),C=-2.9+.103*Math.cos(w*3.14);if(!(w===7&&y<0)){d.box(T,m,C,3.052,1.364,.57,a0(i,r(.78,1.06)),[0,.02*y,.011]);for(const P of x){const q=m+.64*P;o.box(T,q,C-.304,3.065,.062,.095,w%4?n:f),o.box(T+1.29*P,m,C-.313,.046,1.392,.068,i),o.box(T+.62*P,q+.107*P,C-.313,.46,.19,.133,u)}if(w%3!==1&&o.hose([[T-1.21,m-.6,C-.34],[T-.92,m-.94,C-.71],[T-.49,m-1.2,C-.49],[T+.13,m-1.51,C+.24]],.062,w%2?n:h,6,7),w%4===2){s.box(T,m+.29,C-.434,1.04,.64,.36,f);for(let P=0;P<6;P++)o.box(T-.4+.16*P,m+.29,C-.626,.039,.48,.09,i)}}}const g=y*(y<0?11.71:8.82);c(g,-.19,-3.29,[0,y*.13,-y*.091],()=>{for(const w of x){const T=1.53*w;o.box(0,T,.262,3.78,.136,.24,n),o.beam([w*1.82,-1.52,.31],[w*1.82,1.52,.31],.16,f);const C=-.474;c(w*.86,0,C,[v,0,0],()=>{d.barrel(0,0,[[-1.5,.19],[-1.361,.443],[-1.2,.614],[-.921,.704],[.948,.704],[1.23,.6],[1.403,.37],[1.47,.21]],w<0?i:n,18,!0);for(const P of x)o.tube(0,0,P*.84,.729,.129,f,18),o.tube(0,0,P*1.556,.24,.236,u,12),o.tube(0,0,P*1.711,.162,.132,h,10)}),o.hose([[w*.86,1.7,C],[w*.86,2.08,C-.1],[w*1.34,2.21,C+.08],[w*2.12,1.98,.17],[w*2.73,1.52,.78]],.089,i,7,8)}})}for(const y of x){for(const[m,g]of[13.9,21.4,31.4,48.2].entries())c(g*y,1.34,1.76,[0,0,0],()=>{const w=r(.061,.416),T=m===2?13024942:i;o.box(0,0,-.076,4.51,.22,.46,f);for(const P of x)o.beam([P*1.95,-1.69,-.22],[P*1.95,.58,.33],.129,n),o.tube(P*1.71,-.48,.613,.076,1.97,u,7,[v,0,0]),o.box(P*1.72,-1.28,.586,.34,.29,.348,T);d.box(-.47,-.48,w,1.77,1.39,.63,T,[.033,-.061,.024]),s.box(.99,-.6,.123,1.04,1.23,.719,f);const C=m===3?.38:.463;s.tube(.86,C,.176,.422,1.41,u,16,[0,v,0]);for(let P=0;P<4;P++){const q=.336+.331*P;o.tube(q,C,.176,.454,.068,P===2?h:n,14,[0,v,0]),o.tube(q,-.77,.486,.107,.27,P===0?b:i,8)}for(let P=0;P<2;P++){const q=.194*P;o.hose([[.331+q,-.77,.61],[.236+q,-1.16,.931],[-.59,-1.29-q,1.04],[-1.27,-1.37-q,.839],[-1.611,-1.62,.366],[-2.12,-1.52,-.229]],.067,P?u:i,6,9),o.hose([[.61+q,.68,.23],[.34,.86+q,.37],[-.57,.628+q,.719],[-1.811,.113,.623],[-2.37,-.633-q,.873],[-2.566,-1.29-q,-.28]],.062,P?h:n,6,9)}y===1&&m===0||m===3||c(-.487,.36,w+.21,[.278,-.169,.049],()=>{o.tube(0,0,0,.138,1.862,u,12,[0,v,0]),d.box(0,.572,.117,1.65,1.061,.087,T);for(const P of x)o.box(P*.671,.572,.04,.087,1.061,.083,n);o.tube(.13,1.084,.084,.062,1.813,h,9,[0,v,0])})});for(let m=0;m<3;m++){const g=[];for(let w=0;w<16;w++)g.push([y*(5+w*2.14),-1.61-m*.148-(w%3===0?0:.29+.18*Math.sin(w*.76)),1.637+.125*Math.sin(w*.71+m)]);o.hose(g,.089,m===2?f:m?i:u,6,36);for(let w=0;w<=5;w++)o.box((5+6.42*w)*y,-1.778,1.68,.177,.616,.271,n)}}const M=[[30,-.38,1.62],[32,-7.21,6.11],[36.7,-15.23,10.18],[31,-19.6,15.6],[27.25,-21.64,17.68],[25.55,-23.33,17.89]];for(let y=1;y<M.length;y++){const m=F(...M[y-1]),g=F(...M[y]),w=g.clone().sub(m),T=w.length();w.normalize();const C=new M0().setFromUnitVectors(F(0,0,1),w);c(...m.toArray(),C,()=>{o.tube(0,0,T*.5,.256,T,u,14),d.barrel(0,0,[[.25,.277],[.48,.359],[T-.45,.361],[T-.24,.278]],i,14);for(const P of[.085,.143,.78,.924])o.tube(0,0,P*T,.37,.071,P>.8?b:n,16);for(const P of[-.35,.35])o.hose([[P,0,.32],[P*1.5,.05,.78],[P*1.27,0,T*.5],[P*1.21,.18,T-.85],[P,.19,T-.25]],.054,f,6,9)}),c(...g.toArray(),[.18,y*.371,.11],()=>{d.tube(0,0,0,.649,.931,i,16);for(const P of x)o.tube(0,0,P*.48,.552,.137,f,16),o.tube(0,0,P*.568,.377,.092,u,16),o.tube(0,0,P*.627,.254,.031,h,12),d.box(.47,.07,.21*P,.634,.643,.393,i);o.hose([[.24,.43,.36],[.36,.75,.51],[-.42,.567,.72],[-.64,.18,.36]],.075,b,6,9)})}o.tube(25.52,-23.88,17.88,.571,.84,u,16,[1.571,0,0]),d.tube(25.52,-24.22,17.88,.482,.48,i,16,[1.571,0,0]);const A=F(.068,-.762,.644).normalize(),R=F(1,0,0).projectOnPlane(A).normalize(),S=new M0().setFromRotationMatrix(new q0().makeBasis(R.clone().cross(A),R,A));c(25,-27,16,S,()=>{const y=F(.128,.128,.128);for(const m of[o,d,l])m.m.scale(y);ii({place:c,film:d,cells:l},o)}),Sc(c,p,o,d,s);for(const[y,m]of[[s,e.hull],[o,e.rail],[l,e.cells],[d,e.foil],[p,e.shields??e.hull]])y.mesh(a,m);return a}const C1=13947333,nr=16250346,yt=3158068,wt=11119012,D1=14260298;function ea(t,e){const a=new e0(14),o=new e0(19.4),s=Ve(a,o,t,e);function l(c,r,i,n,f,u=[0,0,0],h=!1,b=1){const x=f*.5,v=b>1?32:b?16:10;s(c,r,i,u,()=>{a.barrel(0,0,[[-x,.47*n],[-x+.19*n,.797*n],[-x+.62*n,n],[x-.64*n,n],[x-.21*n,.806*n],[x,.46*n]],(z,k)=>z===2?h?D1:nr:k%3?wt:C1,v,!0);for(const z of[-1,1]){const k=z*(x-.56*n);t.barrel(0,0,[[k-.069*n,n*1.012],[k+.069*n,1.012*n]],yt,v),t.tube(0,0,z*x,n*.472,n*.224,wt,v),t.tube(0,0,z*(x+.13*n),n*.379,.109*n,yt,v)}if(b===2){const z=Math.sin(c*4.17+r*13.27+i*3.1),k=.196*z*x,M=(R,S,y)=>t.barrel(0,0,[[R-S,n*1.002],[R-S*.71,n*1.019],[R+S*.73,n*1.019],[R+S,n*1.002]],y,32);M(k,.022*n,wt),M(k-.042*n,.009*n,yt);const A=h?12158802:12500408;for(const[R,S]of[-1,1].entries()){const y=S*(x-n*.96);M(y,.04*n,yt),M(y+S*.063*n,.019*n,A),t.tube(0,0,(x+.193*n)*S,.238*n,.025*n,D1,16),t.tube(0,0,(x+.224*n)*S,.149*n,.051*n,yt,16)}for(let R=0;R<3;R++){const S=z*.23+R*Y/3-.19;s(0,0,0,[0,0,S],()=>{t.box(-n*.134,n*1.059,0,n*.028,n*.041,2*x-n*1.76,C1);for(const m of[-1,1]){const g=m*.061*n,w=x-.87*n;t.hose([[g,1.048*n,-w],[g,n*1.044,k],[g,n*1.053,w],[g+m*.058*n,1.007*n,x-.331*n],[g*2.51,.681*n,x-.047*n],[g*2.73,.355*n,x+.245*n],[g*1.35,.172*n,x+.213*n]],n*(m<0?.029:.019),m<0?wt:D1,6,11),t.box(0,n*1.037,m*w,n*.373,.116*n,.135*n,wt),t.box(.034*n,n*1.101,m*w,n*.179,.06*n,.078*n,yt)}if(R===2==z<.4)return;const y=k-.39*n;t.box(.16*n,n*1.039,y,n*.363,n*.239,n*.46,yt),a.box(.181*n,n*1.173,y,n*.342,n*.157,n*.391,A,[.06,.025,.073]);for(let m=0;m<3;m++)t.tube(.106*n+m*.079*n,1.253*n,y,.028*n,.046*n,m===0?D1:yt,8,[Math.PI*.5,0,0])})}}if(b)for(let z=0;z<4;z++){const k=(z+.41)*Y/4;s(0,0,0,[0,0,k],()=>{t.box(0,.989*n,0,n*.061,n*.106,f-n*1.12,z===1?D1:wt),t.box(.159*n,1.036*n,0,.067*n,.043*n,f-n*1.206,C1);for(const M of[-1,1])t.box(.132*n,1.006*n,M*x*.59,.226*n,.111*n,.077*n,yt);z===1&&(t.box(0,n,0,n*.454,n*.22,n*.704,wt),t.box(0,n*1.124,0,n*.337,n*.047,n*.51,yt),e.box(0,n*1.171,-.1*n,.207*n,n*.043,.069*n,a0(16767417,1.63)))})}})}function d(c,r,i,n,f,u,h=!1){s(c,r,i,n,()=>{const b=f*.431;t.tube(0,0,0,.019*f,u*1.09,C1,8,[Math.PI/2,0,0]);const x=h?5:8;for(const z of[-1,1]){const k=z*f*.268;for(let M=0;M<x;M++){const A=u*((M+.5)/x-.5);(h?t:o).box(k,A,0,b,u/x-.005*u,f*.008,h?M===2?wt:nr:M%3?8469787:6634015),t.box(k,A-u/x*.5,0,b+.114*f,.009*f,.015*f,wt)}for(const M of[-1,1])t.box(k+M*b*.5,0,0,f*.009,u,f*.017,C1)}const v=-.56*u;t.tube(0,v,0,f*.049,f*.16,wt,8,[Math.PI/2,0,0])})}function p(c,r){a.mesh(c,r.foil||r.rail),o.mesh(c,r.cells||r.hull)}return{vessel:l,array:d,finish:p,place:s,film:a,cells:o}}const D0=10263700,c0=6843761,Aa=1514274,L0=4343372,nt=2567734,ro=12762800,Ht=10763802,$s=a0(8247807,4),ct=a0(16773589,4.6),Io=a0(16744487,5),N1=a0(16722437,7.5);function A3(t,e,{position:a,rotation:o,scale:s=1,seed:l=92,detail:d=1}){const p=new T0;p.position.set(...a),p.rotation.set(...o,"YXZ"),p.scale.setScalar(s),t.add(p);const c=new e0(66),r=new e0(42),i=new e0,n=new e0,f=ea(r,i),u=i0(l),h=Ve(c,r,i),b=()=>a0(D0,u(.57,1.24)),x=()=>a0(c0,u(.35,1.3)),v=(M,A,R,S,y,m,g)=>c.fair([[R-m/2,S/2,A,A+y,.16,M],[R+m/2,S/2,A,A+y,.16,M]],g);function z(M,A,R,S,y){r.box(M,A+S*.14*y,R,6,S*.28,6,c0),r.box(M,A+S*.6*y,R,1.55,S*.797,1.6,D0);for(let m=2;m<5;m++)r.box(M,A+y*m*S*.134,R,u(3,8),1.33,u(3,9),L0);i.box(M,A+y*S,R,2.25,2.17,2.22,N1)}c.fair([[-1640,16,-16,14],[-1603,57,-30,22],[-1370,88,-36,34],[-981,107,-43,48],[-630,134,-55,59],[-358,153,-68,63],[-76,159,-68,63],[-12,120,-54,50]],nt),c.fair([[-1636,31,-8,22],[-1590,62,-6,36],[-1273,91,-6,49],[-780,128,-6,73],[-394,162,-6,82],[-114,169,-6,74],[-59,127,-14,69]],(M,A)=>A===0||A===4?L0:D0),c.fair([[-1580,34,-34,-18],[-1262,79,-52,-16],[-817,124,-76,-16],[-397,149,-92,-16],[-103,156,-85,-16],[-38,114,-56,-19]],c0),c.fair([[-1344,22,-49,-34],[-704,68,-105,-49],[-402,87,-114,-41],[-264,76,-92,-50]],(M,A)=>A===6?L0:c0);const k=[[-1600,63,33],[-1438,81,41],[-1270,96,51],[-1115,108,55],[-985,119,64],[-841,129,70],[-677,142,80],[-515,155,86],[-375,169,90],[-238,174,84],[-104,172,82]];for(let M=1;M<k.length;M++){const[A,R,S]=k[M-1],[y,m,g]=k[M],w=y-A,T=(A+y)/2,C=(R+m)/2,P=(S+g)/2;c.fair([[A+3,R,-2,S,.25],[y-5,m,-2,g,.25]],(q,I)=>I===0||I===4?c0:M%3?D0:ro,.431,20,1),c.fair([[A+9,R*.96,-S,-22,.33],[y-7,m*.96,-g,-22,.33]],(q,I)=>I===6?c0:M%3?D0:c0,.514,20,1);for(const q of[-1,1]){h(q*C,0,T,[0,q*Math.atan((m-R)/w),0],()=>{const I=M===8||M===3;for(let U=0;U<4;U++){let j=(U-1.5)*w*.25;if(r.box(3*q,P*.414,j,7,P*.51,w*.25-1.8,I&&U<2?Ht:b()),r.box(-.008*C*q,-P*.56-4,j,8,P*.31,w*.25-2.2,b()),r.box(6*q,8,j,6,10,w*.25-3,x()),r.box(7*q,17,j,3.3,4.5,w*.25-2,nt),U%2===0&&(r.box(8*q,19,j,4,3.4,w*.19,L0),r.box(7*q,P*.41,j,8,10,9,c0)),d)for(let V=0;V<9;V++){let N=j+u(-1,1)*w*.118;r.box(q*u(-5,1),u(-18,-6),N,u(5,17),u(2,9),u(2,12),x()),u()<.53&&i.box(q*9,u(-18,-7),N,1.2,1.2,u(1.3,4.8),u()>.5?ct:Io)}for(let V=0;V<6;V++)u()>.19&&i.box(q*8.6,16.51,j+(V-2.5)*3.8,.66,1.28,u(.9,2.61),u()>.23?ct:$s);U%2&&i.box(q*8.2,-25,j,1.43,1.38,16,$s)}for(const U of[-1,1])r.box(-2*q,U*P*.47-4,A-T+4,23,P*.65,7,L0),r.box(7*q,U*P*.47-4,A-T+4,6,P*.57,3,D0);if(M%2===1){r.box(6*q,-11,0,19,19,68,L0),r.box(15.7*q,-11,0,2,14.8,61,Aa),i.box(17*q,-4.1,0,1.67,1.23,61,ct),i.box(17*q,-17.6,0,1.67,.97,61,Io);for(let U=-3;U<=3;U++)i.box(q*17,-14,U*7,.72,.79,1.23,ct);for(const U of[-1,1])r.box(16*q,-11,U*31,3,14,2.54,c0)}i.box(q*8,5.2,w*.405,2.43,2.25,3.4,N1)});for(let I=0;I<(d?21:6);I++){let U=u(.07,.7)*C*q,j=T+u(-.47,.47)*w;r.box(U,P+u(-1,4),j,u(5,24),u(4,12),u(9,47),b()),r.box(U,-P-u(-2,4),j,u(4,18),u(3,16),u(13,58),x())}for(const I of[-1,1])for(let U=0;U<3;U++)r.box(q*(C*.49+U*6),I*(P+9),T,4,4,w-7,U%2?c0:L0);M%3===0&&z(q*C*.64,-P+1,T,u(24,58),-1)}}c.fair([[-1186,27,28,68],[-829,54,53,109],[-502,104,43,131],[-304,107,68,134],[-171,74,49,85]],c0);for(let M=0;M<5;M++){const A=183-22*M,R=333-44*M,S=104+M*15;v(-15,S,-421,A,18,R,M%2?c0:D0);for(const y of[-1,1]){r.box(y*(A/2+1)-15,S+6,-421,4,6,R-16,Aa);for(let m=0;m<31;m++)u()<.85&&i.box(y*(A/2+3.15)-15,S+7,-421+(m-15)*((R-24)/31),.84,1.62,u(2,5),ct);for(let m=0;m<8;m++)r.box(y*A*.44-15,S+14,-421+u(-.42,.42)*R,19,u(5,19),u(12,45),x())}}v(-18,174,-414,106,19,81,c0),v(-18,192,-414,128,7,92,ro),i.box(-18,190,-372,109,2.56,1.1,ct);for(let M=0;M<16;M++)z(u(-67,30),196,u(-444,-381),u(12,65),1);for(let M=0;M<13;M++)z(u(-31,31),94,-615-M*34,u(23,55),1);for(let M=0;M<12;M++){const A=-701-M*54;r.box(0,59,A,18,53,38,M===5?Ht:c0)}c.fair([[-214,159,-81,72],[-123,164,-94,81],[-37,150,-82,79],[-16,125,-66,62]],L0,.537,24,2),c.fair([[-87,49,17,72],[-37,59,8,79],[-15,42,21,73]],c0,.606,20,2),r.box(0,58,-13.6,79,24,3,c0);for(const M of[-1,1])for(let A=0;A<3;A++)r.hose([[M*(17+A*6),67,-114],[M*(31+A*6),82,-75],[M*(42+A*5),73,-27],[M*(62+A*5),51,-13],[M*(61+A*4),26,-24]],1.92,A===1?ro:nt,7,10),r.box(M*(39+A*3),37,-14,4.1,9,4,D0);for(let M=0;M<13;M++){let A=M*5-30;r.box(A,-57,-12,3.4,17,10,nt),M%3!==0&&i.box(A,-51,-6.8,1.52,1.48,1.6,ct)}for(const M of[-1,1]){for(let A=0;A<31;A++){let R=M*u(5,146);r.box(R,u(-81,-70),-26,u(3,11),u(2,16),u(6,38),x()),A%3===0&&i.box(R,-74,-4,2.63,1.12,1.33,Io)}for(let A=0;A<7;A++){let R=M*(116+6*A);r.beam([R,-76,-104],[R,-23,-25],3.13,A%3===0?ro:c0,5,7),r.box(R,-7,-21,3.6,36,7.21,A%4?nt:rr(A))}}for(const M of[-1,1]){for(let R=0;R<3;R++){const S=M*(R<2?91:30),y=R===0?37:R===1?-41:-4,m=R===0?37:R===1?32:25;h(S,y,R===2?-11:R===1?9:0,[0,0,0],()=>{r.barrel(0,0,[[-127,m*1.3],[-47,m*1.28],[-28,m*1.18],[-19,m*.99],[6,m],[12,m*.85],[13,m*.704],[-4,m*.597]],(g,w)=>g===1||g===4?D0:w%4?L0:rr(w),24,!1),Ra(n,S,y,R===2?1:R===1?21:12,m*.718,R===2?13:19,!1,R===1?.52:R===0?.76:.31);for(let g=0;g<4;g++){let w=-23+6.2*g;r.barrel(0,0,[[w,m*1.03],[w+1,m*1.064],[w+2.4,m*1.067]],g===0?D0:g===1?nt:c0,22)}r.barrel(0,0,[[11,m*.709],[14,m*.787],[12,m*.842]],(g,w)=>w%3?L0:c0,48,!1),r.barrel(0,0,[[11,m*.711],[14.2,m*.736],[15.1,m*.802]],nt,48),r.barrel(0,0,[[5,m*.699],[8.89,m*.713],[9.84,m*.729]],D0,48);for(let g=0;g<12;g++){const w=Y*(g+.44)/12;h(0,0,0,[0,0,w],()=>{if(r.box(.827*m,0,11.6,3.7,.178*m,5.27,g%3?L0:c0,[0,-.217,0]),r.box(.821*m,0,14.11,1.93,.121*m,1.32,g%5?c0:D0),R===2)return;const T=m*1.12;r.box(T,0,-19.88,5.86,7.11,6.87,L0),r.tube(T,0,-8.31,1.19,19.77,D0,8),g%2===0&&r.hose([[m*.98,0,4],[m*1.148,0,-7],[T+3.7,.2,-22],[T+7.4,1.1,-42],[T+4.7,6.76,-57]],1.39,g%3?c0:Ht,6,8)})}for(let g=0;g<24;g++){const w=g*Y/24;r.box(Math.cos(w)*m,Math.sin(w)*m,-5,3.54,4.1,21,g%3===0?D0:c0,[0,0,w]),g%2===0&&r.beam([Math.cos(w)*m,Math.sin(w)*m,3],[Math.cos(w)*m*.795,Math.sin(w)*m*.795,13],2.3,L0,2.61,6)}})}const A=152*M;for(const R of[-1,1]){const S=R===1?46:-48;c.fair([[-718,8,S*.52-7,S*.52+10,0,A*.84],[-525,24,S-19,S+18,0,A*.97],[-418,36,S-32,S+27,0,A],[-238,43,S-36,S+39,0,A*1.036],[-165,45,S-31,S+34,0,A],[-74,34,S-29,S+25,0,A*.963],[-30,23,S-18,S+17,0,A*.934]],(m,g)=>m===3&&g===2?Ht:g===0||g===4?c0:m===5?L0:D0,.798,20,2);for(let m=0;m<8;m++){const g=-481+m*52.2,w=35+11*Math.sin(.14+.445*m),T=(152+4*Math.sin(m*.46))*M;r.barrel(T,S,[[g,w*.95,w*.763],[g+4,w*1.016,w*.851],[g+8,w*1.016,w*.851],[g+10,w*.941,w*.755]],m===4?Ht:m%3?L0:ro,16),r.box(M*(w+149),S+R*3,g+4,7,18,7,m%2?nt:c0),m%2&&i.box(M*(w+153),S+R*3,g+4,1.8,1.7,3.17,ct)}for(let m=0;m<3;m++){const g=R*(m*3+9);r.hose([[M*137,S,-567],[M*186,S+g,-416],[M*198,S+g,-254],[M*188,S+g,-112],[M*152,S+g,-45]],1.37,m===2?Ht:D0,6,13)}r.barrel(142*M,S,[[-75,19],[-32,20],[-19,18],[-9,16],[-7,13]],L0,18,!0),r.tube(142*M,S,-6,12.3,3,Aa,18),r.barrel(142*M,S,[[-5.1,8.34],[-1.4,9.22],[-.78,8.78],[-.86,6.51],[-4.3,6.3]],c0,24),i.tube(142*M,S,-3.64,5.64,1.29,a0(16762524,2.04),24);for(let m=-2;m<=2;m++)r.box(142*M,S+m*2.127,-1.17,13,.781,1.79,L0,[.434,0,0]);const y=[[158,-499],[183,-408],[193,-310],[199,-236],[190,-165],[176,-98],[162,-47]];for(let m=1;m<y.length;m++){const[g,w]=y[m],[T,C]=y[m-1],P=S+R*23.7;for(let q=0;q<2;q++)r.beam([(T+q*2.37)*M,P+q*R*2.9,C],[(g+q*2.37)*M,P+q*R*2.9,w],q?.89:1.48,q?ro:c0);r.beam([(g-13)*M,P-3*R,w],[(g+4)*M,P+3*R,w],3.76,c0),r.box((g+2.9)*M,P,w,4.97,8.37,6.84,m%2?nt:c0);for(let q=0;q<3;q++)r.box((g+5.7)*M,P-2.14+2.14*q,w,1.3,.78,5.9,D0)}}for(let R=0;R<9;R++){const S=-497+R*46;r.box(161*M,0,S,38,17,41,nt),r.beam([174*M,-36,S-16],[202*M,28,S+11],6,c0,7),r.beam([181*M,31,S-18],[202*M,-26,S+12],3,D0,4),R%2===0&&i.box(181*M,0,S,3,1.87,23,Io);for(let y=0;y<4;y++)r.box(183*M,-6+y*3,S-13,4,1.3,7,c0)}f.vessel(184*M,0,-217,10.33,246,[0,0,0],!0,2),f.vessel(169*M,0,-67,13.29,98,[0,0,0],!1,2);for(let R=0;R<5;R++){const S=-1186+R*152,y=M*(106+R*10.7);f.vessel(y,33+R*5,S,10+R*1.27,114,[0,M*.105,0],R===2,R%2),f.vessel(y-M*14,-48-R*6,S+18,10,121,[0,M*.1,0],!1,0)}}if(d){const M=Ft(512,192,(A,R,S)=>{A.font="bold 153px Helvetica Neue, Arial",A.fillStyle="white",A.fillText("A  61",4,151);for(let y=0;y<3;y++)A.fillRect(R-112+y*24,44,14,108);A.clearRect(0,94,512,4)});xr(p,e,[0,58,-11.96],[73,0,0],[0,26,0],M,ro)}return n.mesh(p,e.arc||e.lights,!1),f.finish(p,e),c.mesh(p,e.hull),r.mesh(p,e.rail),i.mesh(p,e.lights,!1),p}function rr(t){return t%3===0?2435376:5789528}function T3(t,e,a,o,s=1,l=65){const d=new T0;t.add(d),d.position.set(...a),d.rotation.set(...o,"YXZ"),d.scale.setScalar(s);const p=new e0(76),c=new e0(48),r=new e0,i=new e0,n=i0(l),f=ea(c,r),u=Ve(p,c,r,f.film,f.cells),h=()=>a0(c0,n(.46,1.32));p.fair([[-487,37,-24,11],[-342,53,-55,51],[-122,72,-66,57],[222,106,-81,75],[477,89,-54,49],[535,62,-34,27]],L0),p.fair([[-341,37,-55,-33],[-92,43,-81,-41],[56,52,-111,-49],[169,58,-121,-68],[319,79,-70,-45]],c0),p.fair([[-521,20,3,36],[-131,55,24,63],[140,73,45,93],[334,65,36,88],[471,52,39,55]],D0);for(const b of[-1,1]){p.fair([[-737,11,-6,7,.23,24*b],[-675,23,-19,22,.3,34*b],[-448,33,-43,41,.47,39*b],[-287,43,-47,51,.39,56*b],[-182,36,-23,16,.2,58*b]],(v,z)=>z%2?D0:c0);for(let v=0;v<7;v++){let z=-666+v*45,k=b*(57+v*4);c.box(k,0,z,6,16,42,L0);for(let M=0;M<14;M++)n()<.56&&r.box(k+b*4,n(-5,4),z+3*M-20,1.8,1.8,n(1,3),n()<.6?Io:ct);c.box(k-b*3,14,z,7,8,43,v===3?Ht:c0)}c.tube(b*28,-1,-750,1.42,137,D0,8),c.tube(b*41,-4,-711,3.16,96,nt,8);const x=[[-378,69,32],[-281,91,43],[-232,98,55],[-79,113,67],[94,146,77],[164,161,82],[304,165,87],[379,141,72],[458,113,51]];for(let v=1;v<x.length;v++){const[z,k,M]=x[v-1],[A,R,S]=x[v],y=(z+A)/2,m=(k+R)/2,g=(M+S)/2,w=A-z;for(const T of[-1,1])p.fair([[z+2,k*.323,T<0?-M:8,T<0?-8:M,.27,k*.677*b],[A-2,R*.323,T<0?-S:10,T<0?-8:S,.28,R*.677*b]],(C,P)=>P===0||P===4?L0:v===2?Ht:P%2?D0:c0,.708,16,1);u(b*m,0,y,[0,b*Math.atan((R-k)/w),0],()=>{c.box(-6*b,0,0,15,22,w+5,Aa),c.box(1*b,-9,0,4,4,w,c0);for(let T=0;T<Math.floor(w/3);T++)n()<.65&&r.box(2*b,n(-4,5),T*3-w/2,1.6,1.94,n(1.2,3.1),n()<.35?Io:ct);for(let T=0;T<13;T++){let C=n(-39,-12)*b,P=n(.84,1.06)*g,q=n(-.46,.46)*w;c.box(C,P,q,n(4,14),n(6,19),n(6,32),h()),c.box(C,-P,q,n(4,16),n(2,13),n(6,32),h())}for(let T=0;T<4;T++){let C=(T-1.5)*w*.25;c.box(2*b,g*.39,C,9,n(9,25),w*.237,h()),c.box(2*b,-g*.42,C,8,n(7,15),w*.228,h()),n()<.42&&r.box(6.6*b,.38*g,C,1.4,2,w*.19,$s)}v%2&&r.box(5*b,-22,0,4.5,3.1,4.1,N1)})}u(b*117,-4,348,[0,0,0],()=>{p.fair([[-253,18,-10,24],[-164,44,-35,48],[-87,52,-51,61],[102,53,-44,47],[168,36,-41,32]],(v,z)=>v===1?D0:z%2?c0:L0);for(let v=0;v<6;v++){const z=-102+v*41,k=3+Math.sin(v*.48)*3;c.barrel(0,k,[[z-19,49,45],[z-14,56,51],[z+13,56,51],[z+17,49,45]],v===2?Ht:v%4?D0:ro,18)}c.barrel(0,0,[[130,44],[179,43],[196,51],[226,48],[231,38],[226,33],[182,31]],L0,24),Ra(i,b*117,-4,578,36,36,!1,.82),f.vessel(b*44,30,-10,13,213,[0,0,0],!1),f.vessel(b*44,-23,-31,15,177,[0,0,0],!0);for(let v=0;v<14;v++)c.tube(39*Math.cos(v*.449),39*Math.sin(v*.449),151,6.2,96,h(),8)});for(let v=0;v<21;v++){const z=b*n(7,68),k=n(-323,397),M=n(56,88);c.box(z,M,k,n(4,19),n(7,26),n(10,54),h()),c.box(z,-M,k,n(2,15),n(6,17),n(7,38),h())}for(const v of[103,205,290,370,403,-120]){const z=n(49,97);c.box(36*b,-82-z*.48,v,2.8,z,3.2,L0),r.box(36*b,-82-z,v,2.8,2.9,3.1,N1)}p.tube(b*35,3,493,37,98,L0,12),Ra(i,b*35,3,565,31,20,!1,.4)}for(let b=0;b<7;b++){const x=169+b*11,v=359-b*46,z=96+b*12,k=72-b*7.5;p.fair([[x-v*.63,k*.37,z-11,z+2],[x-v*.4,k,z-12,z+8],[x+v*.41,k,z-11,z+8],[x+v*.52,k*.45,z-10,z+3]],b%2?L0:D0,.512,12,1);for(const M of[-1,1])for(let A=0;A<v/6;A++)n()<.52&&r.box(M*(73-b*7.5),97+b*12,x-v/2+A*6,1.31,1.84,n(1.8,4),b%3===0?Io:ct)}p.box(0,182,234,108,14,70,c0),p.box(0,195,236,120,11,63,D0);for(let b=0;b<23;b++){let x=n(-36,36),v=n(15,91),z=n(214,267);c.box(x,199+v*.5,z,n(1.1,4.79),v,n(1,6),c0),b%5===0&&r.box(x,199+v,z,3,3,3,N1)}for(const b of[-1,1]){p.fair([[-564,7,-34,-24,0,b*21],[-295,18,-72,-31,0,b*69],[-83,26,-97,-50,0,b*85],[91,19,-110,-46,0,b*96],[254,11,-82,-61,0,b*102]],D0,.74,16);for(let x=0;x<5;x++){const v=-198+83*x;f.vessel(b*(72+x*7),52+x*10,v,10.41,77,[0,b*.061,0],x===1,0),c.beam([b*67,69,v],[b*(87+x*8),70+x*9,v],6.3,c0)}c.hose([[b*81,-75,76],[b*131,-104,204],[b*154,-78,328],[b*141,-53,386]],4.17,c0,7,16)}return i.mesh(d,e.arc||e.lights,!1),f.finish(d,e),p.mesh(d,e.hull),c.mesh(d,e.rail),r.mesh(d,e.lights,!1),d}function R3(t){const e=new T0,a=new e0(69),o=new e0,s=i0(3491),l=2303275,d=4343627,p=8882310,c=12368041,r=9913643,i=a0(16723205,2.8),n=a0(10608895,4.7),f=a0(16761972,4),u=ea(a,o);for(const h of[-1,1]){a.box(h*112,0,0,57,133,2231,d);for(const b of[-1,1])a.box(h*156,b*58,0,13,13,2241,p),a.box(h*77,b*58,0,13,13,2241,p);for(let b=0;b<23;b++){const x=b*96-1056;a.box(h*116,0,x,113,159,35,b%3===0?r:d),a.box(h*160,0,x,33,61,65,l),o.box(h*177,0,x,3.4,5,46,b%5?n:f),a.beam([h*157,-58,x],[h*157,58,x+79],9,d,12);for(let v=0;v<8;v++)a.box(s(59,166)*h,80,s(-41,42)+x,s(5,22),s(6,49),s(22,46),b%4?p:d);if(b%3===0){const v=176+59*Math.sin(b*1.4+h),z=-68-v*.5,k=[0,9,18].includes(b)?2:b===6||b===15?1:3;a.beam([h*128,-39,x],[h*143,-57-v,x],11,d,18),a.beam([h*121,-63,x-71],[h*144,z-31,x],8,p);for(let M=0;M<k;M++){const A=h*(122+M*43),R=v-21*M;u.vessel(A,z+8*M,x,21.5,R,[Math.PI*.5,0,0],b%4===0&&M===0,0),a.tube(A,z+8*M-R/2-4,x,9,9,p,10,[Math.PI*.5,0,0]),M===0&&o.box(A,z-R/2-9,x,4.1,2.7,3.6,i),a.box(A,z+39,x,45,9,42,d),a.box(A,z-34,x,45,5.5,43,b===0?r:p)}if(b===0||b===9||b===18){const M=b===9?-1:1;u.array(h*146,-v-267,x+51*M,[.15,h*.471,3.22],187,309,b===9),a.beam([h*142,-v-27,x],[h*146,-v-108,x+51*M],10,c)}}(b===3||b===15||b===21)&&(u.vessel(197*h,47,x,29,212,[0,0,0],!1,1),a.beam([161*h,22,x],[202*h,48,x],12,p),a.hose([[165*h,51,x+46],[219*h,98,x+29],[236*h,61,x-46],[182*h,19,x-135]],4.61,d,6,11))}for(let b=0;b<4;b++){const x=-876+b*579;a.box(h*104,249,x,66,463,85,d),u.vessel(104*h,328,x-69,37,266,[1.571,0,0],b===1,0),u.vessel(h*151,150,x+43,23.4,174,[1.57,0,0],!1,0);for(const v of[-1,1]){const z=b%2===0?1:-1;(h===z||v>0)&&u.array(h*(321+v*89),344,x+49,[.87,.245*h,.175*h],142,185,b%2===0),a.beam([h*105,399,x],[h*218,266,x+v*17],8,d,11)}for(let v=0;v<11;v++)a.box(h*96,99+34*v,x,91,22,103,v%3?p:d),o.box(h*143,106+34*v,x,3,3,67,v%3?f:i);for(let v=0;v<8;v++){const z=s(34,177),k=h*s(83,142),M=x+s(-32,32);a.box(k,470+z/2,M,s(2,8),z,4,d),v%3===0&&o.box(k,470+z,M,4,4,4,i)}a.beam([h*139,88,x],[h*414,281,x],33,d),a.box(h*312,264,x,342,26,69,p);for(let v=0;v<5;v++){const z=h*(174+v*69);a.box(z,254,x,58,48,63,v%3?d:r),v%3&&o.box(z,226,x,25,3,18,v%2?f:n);for(const k of[-1,1])a.beam([h*129,436,x+k*21],[z,277,x+k*23],3,p)}}}a.box(0,0,0,179,89,2204,l);for(let h=0;h<4;h++){let b=h*554-864;a.box(0,212,b,89,77,245,d);for(let x=0;x<14;x++){const v=x*Y/14;a.tube(Math.sin(v)*62,219+Math.cos(v)*62,b,14,312,a0(c,s(.3,1)),8)}}return u.finish(e,t),a.mesh(e,t.hull),o.mesh(e,t.lights,!1),e}function C3(t,e,a,o){const s=R3(e);function l(d,p,c,r=1){const i=d.clone();return i.position.set(...p),i.rotation.set(...c,"YXZ"),i.scale.setScalar(r),t.add(i),i}l(s,[5960,1574,-5340],[.156,-.267,-.39]),l(a,[5677,1817,-5437],[.156,-.267,-.39],.62),l(a,[574,2509,-6961],[-.082,-1.45,-.14],.89),l(s,[788,683,1900],[-.034,.906,.242],.84),l(o,[-366,814,2553],[-.055,-2.285,.219],.73),l(a,[-2552,-572,269],[.045,.47,-.224],.93),l(s,[-2301,-1160,-974],[-.031,.219,-.42],.74)}const Ct=1579809,F0=3158841,b0=7369589,te=10328977,io=13222830,x0=5001559,Fe=12876578,Kt=9978408,Lt=a0(16724228,6),qt=a0(16766617,5),W1=a0(9887487,6),No=a0(16743195,4);function D3(t,e){const a=new T0;a.position.set(-1024,69,-1256),a.rotation.set(.08,-.12,-.13,"YXZ"),t.add(a);const o=new e0(51),s=new e0(28),l=new e0,d=Ve(o,s,l),p=i0(443),c=i0(217);for(const r of[-223,302]){o.box(0,r,-74,158,92,2466,F0);for(let i=0;i<39;i++){const n=1023-i*60;o.box(64,r,n,67,105,56,i%5?b0:Kt);for(let f=0;f<3;f++)s.box(93,r-32+f*26,n,23,9,47,x0);l.box(106,r,n,2.85,3.3,39,i%4?qt:Lt)}}for(let r=0;r<6;r++){const i=804-r*381;d(0,0,i,[0,0,0],()=>{o.box(0,76,0,114,881,173,x0);for(let n=0;n<42;n++){const f=c(-241,465);s.box(c(41,62),f,c(-64,67),c(5,31),c(13,68),c(6,64),a0(x0,c(.46,1.37)))}for(let n=0;n<6;n++)s.box(62,44,63-n*24,9,746,9,n%4?b0:Fe),s.box(-32+n*13,44,87,8,708,10,x0);for(let n=0;n<11;n++){const f=61*n-261;s.box(30,f,0,94,22,190,F0),s.box(15,f,94,57,9,9,b0);for(let u=0;u<7;u++)l.box(u*7-2,f,99,3,1.36,2,u%3?qt:W1);l.box(77,f,0,3.5,2.76,61,n%4?qt:No)}for(const n of[-1,1]){const f=n===-1?-278:498,u=p(409,631);for(const h of[-1,1]){const b=u+(h<0?-18:0);s.box(b/2,f-38,h*39,b,15,15,b0),s.box(b/2,f+38,h*39,b,14,14,te);for(let x=0;x<12;x++){const v=x*b/12,z=v+b/12,k=x%2?1:-1;s.beam([v,f+36*k,h*39],[z,f-36*k,h*39],4.2,x0),x%2===0&&s.box(z,f,h*39,6,73,6,b0)}s.beam([20,f-n*146,h*36],[240,f,h*36],26,x0,37)}o.box(u*.48,f,0,u,32,49,F0);for(let h=0;h<13;h++){const b=(h+.5)*u/13;s.box(b,f+n*32,0,u/13-1.71,27,88,h%5===2?Fe:x0),l.box(b,f-n*46,0,9,3.4,44,h%5===3?No:W1),s.box(b,f-n*44,0,29,5,83,b0)}d(u,f,0,[0,0,0],()=>{o.hull([[-59,18,-28,28,.33,-7],[-44,38,-52,53,.293,-9],[42,38,-52,53,.28,-9],[57,26,-41,44,.33,-7]],(b,x)=>x===-1?x0:x===2||x===6?F0:b%2?Kt:b0);const h=45+r%3*16;s.box(3,-n*h,0,31,75,63,F0);for(let b=0;b<6;b++)s.box(9,-n*(h+27),b*10-25,29,9,8,b0),s.box(19,-n*h,b*9-24,4,42,4,b%3?x0:Fe);s.box(9,-n*(h+39),0,37,14,74,x0);for(const b of[-1,1]){l.box(23,-n*(h+43),b*36,4.3,4,4,Lt);for(let x=0;x<3;x++)s.box(-19+x*13,n*3,b*54,9,68,12,x%2?b0:F0),s.box(-19+x*13,n*12,b*61,7,18,3,x0),l.box(-19+x*13,n*16,b*62.5,4,.98,2,qt);s.box(-12,-n*28,60*b,47,12,9,b0),s.box(-12,-n*28,65*b,45,8,3,Ct);for(let x=0;x<12;x++)(x+r)%5&&l.box(x*3.29-30,-28*n,67*b,2.43,1.55,1.5,x%4?qt:No);for(let x=0;x<3;x++)s.box(27,n*(16*x-14),b*28,13,9,18,F0),s.box(34,n*(16*x-14),b*28,4,5,13,b0)}s.box(29,0,0,5,56,37,Ct);for(let b=0;b<9;b++)s.box(32,-24+b*6,0,6,3,36,x0,[0,0,.35]);s.box(-27,n*56,0,28,17,48,b0),s.box(-28,n*70,0,8,31,25,x0),s.box(-29,n*84,3,2,53,2,te),l.box(-29,n*111,3,2.82,3,2.51,Lt)});for(let h=0;h<4;h++){const b=p(36,198),x=p(329,552);s.beam([0,f+n*p(127,182),h*17-24],[b+x*.34,f,h*17-24],2.2,x0)}}})}return o.mesh(a,e.hull),s.mesh(a,e.rail),l.mesh(a,e.lights,!1),a}function P3(t,e){const a=new T0;a.position.set(-376,-32,-429),a.rotation.set(.09,.326,.193,"YXZ"),t.add(a);const o=new e0(27),s=new e0(24),l=new e0,d=i0(174),p=Ve(o,s,l),c=ea(s,l);o.box(0,0,0,89,692,89,Ct);for(let i=0;i<9;i++){const n=-287+i*68;o.box(-17,n,5,92,65,99,i%3===2?x0:b0),o.box(36,n,-24,33,58,82,i===3||i===6?Fe:x0),o.box(24,n,42,26,63,37,i%4?F0:Kt);for(let f=0;f<7;f++)s.box(30,n+4*f-15,60,12,1.8,6,b0),f===2&&l.box(32,n+4*f-15,63.31,5,.81,1,qt);for(let f=0;f<19;f++)s.box(46+d(-2,7),n+d(-27,27),d(-58,39),d(4,17),d(3,11),d(4,26),a0(x0,d(.43,1.66)));s.box(61,n-9,-27,8,48,56,Ct);for(let f=0;f<11;f++)s.box(66,n-26+f*3.8,-27,5,2.45,54,b0,[0,0,.39]);s.box(57,n+22,-12,23,11,83,i%3===0?Fe:x0),s.box(68.6,n+22,-15,.71,5,62,Ct);for(let f=0;f<13;f++)d()>.17&&l.box(69,n+22,-43+f*4.46,.94,1.53,d(.82,3.83),f%6?qt:No);for(const f of[43,50,55]){s.tube(f,n,34-(f-43)*.63,2.11,70,f===43?Fe:b0,9,[Math.PI/2,0,0]);for(const u of[-1,1])s.tube(f,n+29*u,34-(f-43)*.63,2.8,3,Ct,8,[Math.PI/2,0,0])}for(let f=0;f<12;f++){const u=d(-41,3),h=d(3,19);s.box(u,n+d(-30,30),d(53,57),h,d(5,21),5,d()>.5?x0:b0)}s.box(16,n-31,58,96,5.1,7.4,F0),s.box(44,n-31,60,26,3.2,8,Ct),l.box(44,n-31,64.21,18,1.43,.92,W1),l.box(66,n-30,27,2.1,2,2,Lt)}o.box(24,-14,63,58,101,9.8,x0),o.box(26,-15,68,50,91,2.2,F0),o.box(47,-15,69,4,91,1.4,Fe);for(let i=0;i<9;i++)s.box(47,-54+9*i,70,4.4,1.6,.36,Ct,[0,0,.47]);const r=Ft(512,768,i=>{i.fillStyle="white",i.font="bold 67px Arial",i.fillText("D O C K",21,103),i.font="900 422px Helvetica Neue, Arial",i.fillText("03",0,487,482),i.clearRect(2,307,490,12),i.fillRect(17,531,437,9),i.font="bold 32px monospace",i.fillText("M E R I D I A N",23,595);for(let n=0;n<12;n++)i.fillRect(20+n*18,672,8,38);for(let n=0;n<2200;n++)i.clearRect(d(0,512),d(0,768),d(.5,6),d(1,7))});xr(a,e,[21,-14,69.43],[43,0,0],[0,68,0],r,io);for(const i of[-6,18]){for(const n of[74,87])s.box(n,0,i,2.5,627,3,x0);for(let n=-12;n<12;n++)s.beam([75,n*25,i],[88,n*25+26,i],1.66,te),s.box(81,n*25,i,16,2.1,3,F0),n%3===2&&l.box(88,n*25,i,1.4,1.52,1.27,Lt)}for(const i of[-159,147,255,-307])p(66,i,0,[0,0,-.11],()=>{o.box(24,0,0,51,41,79,x0),o.box(39,0,0,34,34,82,F0);for(let n=0;n<7;n++)s.box(40,n*4-12,41,22,2.1,3,b0);s.box(55,0,0,10,45,74,Fe);for(let n=0;n<7;n++)s.box(60,n*5-15,0,3,3,70,F0);for(const n of[-1,1])l.box(59,n*19,36,3.6,3,3.56,Lt)});p(126,250,44,[.42,.404,0],()=>{o.box(0,0,-2,24,34,6,F0);for(let i=0;i<5;i++)for(let n=0;n<3;n++)s.tube(7*(n-1),6*(i-2),2,3,4,b0,8),l.tube(7*(n-1),6*(i-2),4.3,2.31,.7,a0(12507903,18),12)});for(let i=0;i<6;i++){let n=d(54,76),f=d(13,36),u=d(42,97),h=d(127,223);for(let b=0;b<16;b++){const x=v=>[n+Math.sin(Math.PI*v/16)*u,h-v*19,f-4*Math.sin(v*.28)];s.beam(x(b),x(b+1),d(.41,1.05),F0)}}for(const[i,n]of[-244,-165,-91,40,109,187,276].entries()){const f=i%2?42:72;for(const b of[-1,1])s.box(f,n+b*14,84,28.7,1.28,21,x0),s.beam([f-8,n+b*14,96],[f+7,n+b*14,97],.82,te);s.beam([28,n-26,52],[f,n-19,87],3.7,b0),s.beam([32,n+23,55],[f,n+26,83],3.5,x0);const u=[54,60,52,56,58,51,60][i];c.vessel(f,n,84,12.7,u,[1.571,0,0],i===2||i===5,2);const h=n+u*.5+6.54;s.box(f+4.3,h,78.7,36,1.24,21,F0);for(let b=0;b<9;b++)s.box(f-11.7+b*3.98,h-.71,84.2,.61,1.23,17,b0),b%2===0&&s.tube(f-11.7+b*3.98,h+2.6,90.8,.208,4.82,b===0?Fe:io,6,[1.571,0,0]);for(const b of[2.4,4.76])s.tube(f+4.3,h+b,90.8,.191,32.41,te,6,[0,1.571,0]);s.hose([[f-18,h-9,74],[f-16,h-5,96],[f-11,h-.32,99.4],[f-4,h+1,93],[f+3,h+2,83]],.534,i%2?Fe:Kt,6,10),i%3!==1&&(s.box(f+7.31,h+2.93,83.2,8.54,5.21,7.13,te),s.box(f+6.97,h+3.45,86.9,6.81,2.2,.92,F0),s.box(f+11.31,h+6.4,83.4,1.27,4.51,1.07,b0),l.box(f+11.31,h+8.81,83.4,.921,.511,.92,i===0?qt:Lt)),i%2===0&&c.vessel(f+14,n-8,88,7.7,34,[1.571,0,0],!1,0);for(let b=0;b<3;b++)s.hose([[f-9,n-24,87],[f+11,n-35,101+b*2],[f+24,n-23,87+b],[f+31,n+1,44+b],[53,n+8,26+b]],.68+b*.16,b===1?Fe:F0,6,10)}for(let i=0;i<3;i++)c.vessel(112,140+i*12,46,5,41,[0,1.571,0],i===1,0),c.vessel(108,-166+i*11,43,4.5,46,[0,1.571,0],!1,0);return M3(c,s,l),c.finish(a,e),o.mesh(a,e.hull),s.mesh(a,e.rail),l.mesh(a,e.lights,!1),a}function E3(t,e){const a=new T0;t.add(a),a.position.set(1640,562,-2610),a.rotation.set(-.21,.072,-.227,"YXZ");const o=new e0(62),s=new e0(41),l=new e0,d=ea(s,l),p=Ve(o,s,l,d.film,d.cells),c=i0(9127),r=56,i=603,n=Y/r;for(let f=0;f<r;f++)p(0,0,0,[0,0,f*n],()=>{const u=f%7===0;for(const x of[-1,1]){o.box(0,i,x*42,69.2,44,42,x0),o.box(0,i+13,x*52,68.69,13,36,f%3===0?Kt:b0),s.box(0,i+21,x*65,69,6,14,te),s.box(0,i-16,x*63,66.2,6,9,F0),s.box(0,i-22,x*40,65.4,14,42,f%7===2?Fe:b0),s.box(0,i-30,x*34,66,7,11,Ct),f%4!==0&&l.box(0,i-34,x*37,f%5===0?18:39,1.22,2.64,f%7?a0(13033196,3.3):No);for(let v=0;v<11;v++)c()<.72&&l.box(v*5.66-28,i-16.6,68.1*x,c(2,4.8),1.67,2,c()<.53?qt:W1)}for(let x=0;x<4;x++)s.beam([-34+x*17,i-6,-32],[-17+x*17,i+5,32],3,b0),s.box(x*17-24,i+19,0,3,5,68,F0);for(let x=0;x<11;x++){const v=c(-32,32),z=c(-68,68),k=c(6,35);s.box(v,i+18+k*.5,z,c(3,18),k,c(12,49),c()>.42?x0:b0),x%4===0&&(s.box(v,i+19+k,z,3.6,27,4,F0),l.box(v,i+34+k,z,2.41,2.46,2.5,Lt))}for(let x=0;x<4;x++){const v=c(-28,28);s.box(v,i+1,65,c(3,17),c(12,32),c(8,17),c()>.14?x0:te)}const h=Math.floor(f/7),b=f%7;if(!u&&b!==[5,2,3,5,0,4,2,4][h]&&!(h===4&&b>3)){const x=h===1||h===6?97:86,v=b===1||b===6?58:64.1,z=b===1||b===6?19:32,k=[14012861,12040889,8619908,12830659,9475222][(h+b)%5];if(o.hull([[63,v*.494,i-z,i+42,.102],[x-9,v*.5,i-z+2,i+36,.146],[x,v*.469,i-z+7,i+32,.16]],k),s.box(0,i+10,x+.6,v*.98,4.8,2.7,x0),s.box(0,i+26,x+1,v*.92,6,2.26,b===3?Fe:14606293),b===4||b===2){s.box(-6,i-4,x+1,31,14,3.01,F0);for(let M=0;M<4;M++)s.box(-18+M*8.3,i-4,x+3.72,4.69,11,2.7,te)}s.beam([-25,i+50,35],[-26,i+29,x],4.2,io),s.beam([25,i+50,35],[26,i+29,x],4.2,io)}if(u){o.box(0,i+8,0,57,116,162,x0),o.box(0,i-12,0,48,89,182,b0),o.box(0,i+17,83,37,104,25,Kt);for(let v=0;v<8;v++)s.box(0,i+v*8,96,42,3,5,F0);for(const v of[-1,1])s.beam([v*9,73,0],[v*15,i-38,0],10,x0,20),s.beam([v*8,101,107],[v*15,i-39,32],2.43,te),s.beam([v*8,99,-115],[v*15,i-39,-36],3.18,b0),s.box(v*17,i/2,0,5,452,8,io);for(let v=0;v<16;v++)s.beam([v%2?12:-12,105+v*28,0],[v%2?-12:12,133+v*28,0],3,b0),v%3===2&&l.box(0,105+v*28,10,4,4,4,No);d.place(0,i,0,[0,0,0],()=>{if(f===7||f===35||f===42||f===0){const v=f===0||f===35,z=v?236:341,k=v?97:123,M=v?126:44,A=v?117:134,R=v?-.237:.073,S=v?-.711:.27;for(const y of[-1,1]){s.beam([0,0,M*.43],[y*201,A,M],8.4,te,7),s.beam([0,A-6,M-44],[y*218,A,M],6.24,b0),s.beam([0,A,M],[y*218,A,M],10,io);const m=y*(v?145:179),g=z*.54,w=[m+Math.sin(S)*Math.sin(R)*g,A+Math.cos(R)*g,M+Math.cos(S)*Math.sin(R)*g];d.array(...w,[R,S+y*.05,0],k,z,v),s.tube(m,A,M,12,27,F0,10,[0,Math.PI/2,0]),s.tube(m+y*9,A,M,13,5,te,10,[0,Math.PI/2,0])}}d.vessel(0,69,44,19,99,[1.57,0,0],f%3===0,1),d.vessel(9,21,101,14,71,[1.57,0,0],!1,0);for(const v of[-1,1])s.beam([0,96,-12],[v*86,108,-2],6.4,te,5),s.beam([0,46,0],[v*72,106,0],2.8,b0),d.array(v*71,173,-4,[.49,v*.551,.01],46,115,f%3===0)});const x=f%14===0?1:-1;for(const[v,z]of[185,327,467].entries()){const k=x*(z*.105-5),M=[111,151,90][v];s.tube(0,z,k,18,M,v===1?9869713:12631732,12,[1.471*x,0,0]);for(const A of[-1,1])s.tube(0,z+A*M*.42,k+A*M*.042*x,19,4.4,x0,12,[1.471*x,0,0]);s.box(0,z,k+19*x,7,M*.66,8,v===1?Kt:te,[.099*x,0,0])}s.box(0,i+87,0,31,99,82,te),s.box(0,i+137,0,14,122,31,x0),s.box(0,i+188,0,3,156,4,te),l.box(0,i+268,0,4,5,5,Lt)}else f%2===0&&(s.box(0,i,0,16,63,149,x0),l.box(0,i-22,76,4,3,6,No))});o.barrel(0,0,[[-373,54],[-332,87],[-161,58],[-137,91],[-76,120],[82,117],[145,91],[173,61],[212,59],[249,31]],(f,u)=>f===2||f===7?Kt:u%3?x0:b0,36,!0);for(let f=0;f<32;f++)p(0,0,0,[0,0,Y*f/32],()=>{s.box(0,118,0,16,12,130,f%5===0?Kt:x0),s.box(0,77,135,8,12,61,b0),s.box(0,59,182,8,12,81,Ct),l.box(0,94,139,f%4===0?4:9,1.7,5,qt),l.box(0,124,24,8,2.2,23,W1)});o.barrel(0,0,[[212,46],[225,62],[237,62],[246,47]],b0,32,!0),s.tube(0,0,278,16,100,x0,16),s.tube(0,0,351,4,127,te,12),l.tube(0,0,416,4.32,7,Lt,12);for(let f=0;f<12;f++)d.place(0,0,0,[0,0,f*Y/12],()=>{d.vessel(0,117,27,14,125,[0,0,0],f===1||f===4,0),d.vessel(0,72,172,10,66,[0,0,0],!1,0)});for(const[f,u]of[[.53,3],[1.89,2],[3.35,3],[5.73,1]])p(0,0,0,[0,0,f],()=>{for(let h=0;h<u;h++){const b=(h-.5*(u-1))*38;s.box(b,121,43,34,29,146,te),s.box(b,122,126,33,31,54,h===0?io:b0),s.box(b,138,42,35,8,164,12238005),s.box(b,128,152,23,21,7,F0),s.tube(b,128,159,8,13,te,9),s.beam([b,81,197],[b,136,98],4,io)}});return d.finish(a,e),o.mesh(a,e.hull),s.mesh(a,e.rail),l.mesh(a,e.lights,!1),a}function q3(t,e){return{dock:D3(t,e),tower:P3(t,e),wheel:E3(t,e)}}function j3(t){const e=new T0,{dock:a,tower:o,wheel:s}=q3(e,t),l=A3(e,t,{position:[-479,194,-850],rotation:[-.011,-.231,-.099]}),d=T3(e,t,[1845,-639,-2710],[.201,1.13,-.083],1.04);C3(e,t,d,l);const p=S3(e,t);return e.updateMatrixWorld(!0),e.traverse(c=>{c.matrixAutoUpdate=!1,c.matrixWorldAutoUpdate=!1}),{station:e,dock:a,tower:o,wheel:s,docked:l,patrol:d,lab:p}}const xa=[[.016,1.846,-.011,.985,-4.143,21,4.355],[-.078,-1.81,.047,1.297,-3.515,21,1.9],[-1.201,3.141592653589793,0,1.153,-3.82,22,6.115],[-1.15,3.141592653589793,.035,1.132,-3.737,21,3.7],[.019,3.015,.182,1.393,-3.093,.707,.979],[-.043,3.257,-.037,1.475,-3.126,.676,.429]],L3=Ui.clone().invert(),ee=new x1(0,0,0,"YXZ"),at=new M0,P1=new M0,Ms=F(),Mt=F(),Ro=F(),va=F(),F3=F(0,1.46,-3.15),ir=F(.176,.266,.508).add(mo),E1=F(),ks=new M0,lr=new q0,I3=F(0,1,0),s1=t=>t*t*(3-2*t);function U3(t,e,a,o,s){const l=new M0,d=F(),p=F(),c=new M0;let r=!1,i=0,n=0,f=-1,u=0,h=0;const b=()=>{i=n=0,r=!1,f=-1,u=0};let x=!1,v=-1,z=!1,k=0,M=!1,A=0,R=0,S=1;const y=()=>a.battle?-.061+.082*n0.smoothstep(a.altitude,6500,23e3):-.136;function m(){b(),v=-1,z=!1,k=0,M=!!a.lens,M&&(x=!1),a.departed?l.copy(a.orientation).multiply(at.setFromEuler(ee.set(y(),0,0))):l.identity(),R=Number(a.departed),S=o.zoom=1,o.pitch=o.yaw=0,A=Number(x)}function g(){if(f>=0||r){r=!1,f=-1,o.pitch=o.yaw=0,o.zoom=1;return}v=-1,z=!1,M&&(A=1,a.lifting=!0),M=!1,x=!x,o.pitch=o.yaw=0,o.zoom=1}function w(T,C){o.inspection=!x&&!M,o.minZoom=v>=0?.42:void 0;const{position:P,orientation:q,velocity:I,boost:U,jolt:j,spin:V,kick:N,vector:D}=a,L=I.length(),E=92e-5+j*.024+U*.0027+.013*N+.009*a.heat,_=(Math.sin(C*.46)+Math.sin(C*.96)*.4)*.0065;e.position.copy(P),e.quaternion.copy(q),ee.set(_*.59,Math.cos(.61*C)*.003,_*1.47+V.y*.128-D.x*.047),e.quaternion.multiply(at.setFromEuler(ee)),A=_0(A+T*(x?1:-1)*1.32,0,1),R+=((a.departed?1:0)-R)*Dt(2.95,T),k=_0(k+T*(z?A<.21?.93:0:-1.41),0,1);const O=s1(k),$=z?n0.lerp(1,o.zoom,n0.smoothstep(k,.244,1)):o.zoom;S+=($-S)*Dt(9,T);const K=s1(A);if(ee.set(y()+.029*N,0,-V.y*.074),at.setFromEuler(ee).slerp(L3,1-R).premultiply(q),a.bank){const J=a.battle?Math.sin(a.bank):a.bank;at.multiply(c.setFromAxisAngle(Ro.set(0,0,1),-J*(.59-.3*s1(A))))}l.slerp(at,Dt(a.battle?13:9,T)),t.quaternion.copy(l),O>0&&(ee.set(-.146,-1.73,0),t.quaternion.slerp(at.setFromEuler(ee).premultiply(e.quaternion),O)),ee.set(o.pitch,o.yaw,0),t.quaternion.multiply(at.setFromEuler(ee));const G=Math.max(1,1.18/t.aspect),W=Math.min(1,S/.64),B=1-n0.smoothstep(W,.202,1);Ms.set(-.69*D.x,6.04-.52*D.y+U*.28,29+U*1.02+N*5.85-.56*D.z).multiplyScalar(Math.max(S,.64)*G).lerp(Ro.set(0,0,19.1*G),B).applyQuaternion(t.quaternion),B>0&&Ms.addScaledVector(Ro.set(0,1.395,-3.062).applyQuaternion(e.quaternion),B),t.position.copy(P).add(Ms),a.range<2e4&&s(P,t.position),Mt.copy(F3);const Z=_0(o.pitch,-.92,.85),t0=_0(o.yaw,-2.08,2.08),s0=Z*.62,p0=.126*Math.cos(s0)-.11*Math.sin(s0);Mt.x-=K*p0*Math.sin(t0),Mt.y+=K*(.11*(Math.cos(s0)-1)+.126*Math.sin(s0)),Mt.z+=K*(.126-p0*Math.cos(t0)),Mt.x-=.044*D.x+.021*V.y,Mt.y-=.031*D.y+.012*V.x,Mt.z+=.082*N-.042*D.z,Mt.applyQuaternion(e.quaternion).add(P),va.set(0,1,0).applyQuaternion(e.quaternion),Ro.subVectors(t.position,Mt);const H=Ro.dot(va);Ro.addScaledVector(va,-H);const X=s1(_0((1-K)/.22,0,1));t.position.copy(Mt).addScaledVector(Ro,(1-K)*X).addScaledVector(va,(1-K)*H+Math.sin(K*Math.PI)*1.72),ee.set(_0(o.pitch,-.92,.85)-.127+.019*N,_0(o.yaw,-2.08,2.08),0),P1.setFromEuler(ee).premultiply(e.quaternion),t.quaternion.slerp(P1,K),ee.set(.35*E*Math.sin(42*C)+.002*Math.cos(.85*C),E*.29*Math.cos(36*C),E*.28*Math.cos(21*C)),t.quaternion.multiply(at.setFromEuler(ee));const Q=n0.lerp(55,74*Math.sqrt(Math.max(.64,S)),K);if(t.fov=_0(Q+Math.min(8.8,L*.0085)+U*5.3+N*7.1,39,101),W<1&&(t.fov=n0.radToDeg(2*Math.atan(Math.tan(n0.degToRad(.5*t.fov))*n0.lerp(W,1,K)))),M&&(t.position.copy(P),t.quaternion.copy(q).multiply(at.setFromEuler(ee.set(o.pitch,o.yaw,0))),t.fov=_0((a.lens||58)*S,5,110)),f>=0||u>0){const J=Sa[f];if(J){const Ut=J.h*Va(J);p.set(J.x,Zr+.356,J.z),u===0&&(d.copy(p),h=Ut);const j0=Dt(8.8,T);d.lerp(p,j0),h+=(Ut-h)*j0}u=_0(u+T*(J?A>.84?1.85:0:-2.36),0,1);const o0=s1(u)*K;p.copy(d),p.y+=.212*(1-n0.smoothstep(Math.abs(p.x),.05,.653));const u0=p.applyQuaternion(e.quaternion).add(P);t.position.lerp(u0,o0),c.setFromEuler(ee.set(-Math.PI/2+o.pitch,o.yaw,0)).premultiply(e.quaternion),t.quaternion.slerp(c,o0);const P0=Math.max(h,.2488/t.aspect),ve=n0.radToDeg(2*Math.atan(.5*S*P0/.356));t.fov=n0.lerp(t.fov,ve,o0)}if(i=_0(i+T*(r?A>.94&&u===0?1.72:0:-2.63),0,1),n=0,i>0){const J=s1(i)*K;p.copy(ir),E1.set(.068,.173,.017).add(mo),lr.lookAt(p,E1,I3),c.setFromRotationMatrix(lr).multiply(at.setFromEuler(ee.set(o.pitch,o.yaw,0))).premultiply(e.quaternion),p.y+=.12*(1-J),t.position.lerp(p.applyQuaternion(e.quaternion).add(P),J),t.quaternion.slerp(c,J),t.fov=n0.lerp(t.fov,n0.radToDeg(2*Math.atan(.312*S/Math.min(1,t.aspect/1.42))),J),ks.setFromEuler(ee.set(si(V),0,ni(V))),E1.set(.017,.183,.044).applyQuaternion(ks).add(mo),E1.sub(ir).applyQuaternion(e.quaternion).applyQuaternion(ks.copy(t.quaternion).invert()),n=-E1.z}if(v>=0){const[J,o0,u0,P0,ve,H0,Ut]=xa[v],j0=H0<1,oe=j0?H0:H0*G;t.quaternion.copy(e.quaternion).multiply(at.setFromEuler(ee.set(J,o0,u0))),p.set(0,P0,ve).applyQuaternion(e.quaternion).add(P),P1.setFromEuler(ee.set(o.pitch,o.yaw,0)),j0||t.quaternion.multiply(P1),t.position.set(0,0,oe).applyQuaternion(t.quaternion).add(p),j0?t.quaternion.multiply(P1):a.range<2e4&&s(P,t.position);const b1=Ut*_0(S,.42,1.75)*(j0?G:1);t.fov=n0.radToDeg(2*Math.atan(.5*b1/H0)),n=j0?H0-.156:t.position.distanceTo(p)}else z&&k>.8&&(p.set(0,1.456,-3.025).applyQuaternion(e.quaternion).add(P),n=t.position.distanceTo(p));return t.updateProjectionMatrix(),t.updateMatrixWorld(),K}return{reset:m,toggle:g,insertView(){x||g(),f=-1,r=!r,o.pitch=o.yaw=0,o.zoom=1},get focus(){return n},get aperture(){return v>=0?xa[v][5]<1?.152:3.6:z&&k>.8?n0.smoothstep(k,.8,1)*3.6:n0.smoothstep(i,.25,1)},consoleView(){r=!1,x||g(),f=f===Sa.length-1?-1:f+1,o.pitch=o.yaw=0,o.zoom=1},get panel(){return v>=0?"Crew  "+(v+1)+" / "+xa.length:r?"Flight controls":Sa[f]?.name},crewView(T){b(),M&&(a.lifting=!0),v=T??(v===xa.length-1?-1:v+1),M=x=z=!1,k=A=0,o.yaw=o.pitch=0,S=o.zoom=1},get portrait(){return v},inspect(){b(),v=-1,M&&(a.lifting=!0),M=x=!1,z=!z,o.yaw=o.pitch=0,o.zoom=z?.054:1},get wing(){return z||v>=0},survey(){b(),v=-1,z=!1,k=0,M=!M,M||(a.lifting=!0),x=!1,S=o.zoom=1,A=0},get nose(){return M},step:w,get cabin(){return x},get aligned(){return R}}}const K1=document.querySelector("#space"),xn=K1.getContext("webgl2",{powerPreference:"high-performance",alpha:!1});if(!xn)throw document.querySelector("#loading small").textContent="WebGL 2 is unavailable. Enable hardware acceleration and reload the demo.",new Error("WebGL 2 required");const Ho=!!xn.getExtension("EXT_clip_control"),$0=new ol({canvas:K1,context:xn,reversedDepthBuffer:Ho,logarithmicDepthBuffer:!Ho,powerPreference:"high-performance"});$0.info.autoReset=!1;const ae=new zr(55,1,.035,22e5),_e=new en,V3=new tl;async function es(t){const e=await(await fetch(t)).arrayBuffer(),a=new Uint8Array(e);return a[0]!==31||a[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const _3=es(pc).then(Vi),N3=es(mc),B3=fetch(hc).then(t=>t.arrayBuffer()),vn=location.hash==="#chase"&&!document.body.dataset.demo,cr=es(vn?Mc:A2),O3=es(yc),$3=fetch(wc).then(t=>t.arrayBuffer()),H3=Promise.all(Array.from(document.querySelectorAll("[data-planet]"),t=>V3.loadAsync(t.href))),ts=_i(),G1=Lc($0),xo=await H3.catch(t=>{throw document.querySelector("#loading small").textContent="Planet textures could not load. Check the local files and reload the demo.",t}),I0=Ni(ts,G1.shadowSize,Ho,xo[9],xo[10]),li=await _3,ci=j2(li),r0=new vr(ci),pt=L2(ts,xo[0]);pt.params.cumulus={value:U2()};const Yt=Yc($0,ae,Ho,pt.params),bn=Oc(pt,xo[1],xo[2],xo[11],await B3),Bo=uc(_e,pt.params,li,xo.slice(3,9).concat(xo.slice(12))),gn=_2(Bo.uniforms);I0.setMeter(gn.texture);_e.add(bn);const{station:Ue,lab:B1}=j3(I0);_e.add(Ue);const J0=new T0;_e.add(J0);const c1=p2(J0,I0);Yt.installPane(c1.windshield);const xt=y3(J0,I0);I0.railLight($0,xt.breakers);I0.reading.prepare($0,xt.trimParts,xt.breakers);xc(Ue,J0,xt.home,await $3);vc(Ue,J0,xt.home,await O3);gc(Ue,await N3);const Hs=Dc($0,J0,xt,c1.windshield,Yt.pits,I0.visor),Ws=P2(J0,ts),W3=Cc(c1,ts,I0),fi=Ie.clone(),K3=F(0,0,-1e3),G3=B1.localToWorld(Ua(0,-29.5,6.2));function di(){fi.copy(Ie);const t=Ue.visible;Ue.visible=!0,I0.yard.draw($0,Ue,K3),Ue.visible=t,I0.lab.draw($0,B1,B1.position),I0.bench.draw($0,B1,G3)}di();pt.update(r0,J0.position,0);Bo.update(r0);const ui=Tc($0,_e,J0,I0,pt.params,Ho);ui.init();const Q3=$0.compileAsync(xt.home,ae,_e),hi=ur(Ue),vo=Ue.clone();vo.traverse(t=>{t.matrixWorldAutoUpdate=!0});vo.matrixAutoUpdate=!0;vo.visible=!1;_e.add(vo);const X3=F(),Ta=F(),fr=new Ha,dr=new q0,zs=new Ba(F(),10600);function Y3(t){const e=vo.position.copy(r0.position).negate();t&&e.add(t);const a=e.lengthSq();if(a<26e3**2)return!0;if(t&&(dr.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),fr.setFromProjectionMatrix(dr,ae.coordinateSystem,ae.reversedDepth),zs.center.copy(e),!fr.intersectsSphere(zs)))return!1;Ta.subVectors(Ys,r0.position);const o=n0.clamp(e.dot(Ta)/a,0,1);return X3.copy(e).multiplyScalar(o).distanceTo(Ta)>Je-zs.radius}const p1=Bi(K1,t=>Tt.run(t),r0),Ke=U3(ae,J0,r0,p1.look,hi.clip),_a=Ue.children.slice(),os=new T0;_e.add(os);const Z3=jc(os,I0,_a),J3=Rc($0,_e,B1,J0,os,I0.shields),Na=Pc(),St=vn?Oi(_e,$0,I0,G1,Ho,r0,Na,await cr,Ue):S2(_e,$0,I0,G1,Ho,r0,Na,await cr,J0,bn,pt.params,()=>{p1.reset(),Ke.reset(),Yt.cut()}),Tt=zc(r0,Ke,Na,p1,Yt.cut,St);await Q3;function e4(){const t=new vr(ci);t.heat=1,t.altitude=t.clearance=12,xt.show(1,t,0,_a),ae.position.set(0,1.4,-3),ae.updateMatrixWorld(),Ws(t,0,1),I0.project($0,J0,!0),Hs(1),Yt.resize(224,126,G1.samples),pt.params.cartesian.value.set(0,684e3),Bo.update(t),pt.params.altitude.value=12,gn.read($0),Bo.reflect($0,ae),Yt.render(_e,0,1,p1.look,null,.62,1),Hs(0),xt.show(0,r0,0,_a),Ws(r0,0,0),Bo.update(r0),pt.update(r0,J0.position,0),Yt.cut()}e4();(vn||location.hash==="#defense"||location.hash==="#battle"||document.body.dataset.start==="battle")&&Tt.run("battle");const t4=Fc(ae,Yt,bn,G1);let Ot=0,Ss=0,ba=0,Ks=!1;const ga=1/120;window.addEventListener("resize",()=>{Ks=!1});window.framesDrawn=0;function Gs(t){const e=Ss?Math.min(.0667,(t-Ss)*.001):0;if(Ss=t,Tt.paused||t4(e),Tt.paused&&Ks){requestAnimationFrame(Gs);return}Ks=Tt.paused,$0.info.reset();const a=p1.read(e);if(!Tt.paused)for(Ot+=e,ba+=e;ba>=ga;){if(r0.battle){if(St.step(ga,a),St.readout.complete){Tt.run("finish"),ba=0;break}}else r0.step(ga,a,hi.contact);ba-=ga}const o=r0.range<26e3;os.visible=Ue.visible=o;const s=r0.battle?St.readout.route.yard:null;o&&Z3(Ot,r0.velocity.length(),r0.velocity);const l=Ke.step(e,Ot);if(o||(ae.position.sub(r0.position),J0.position.set(0,0,0),ae.updateMatrixWorld()),St.update(ae),vo.visible=!o&&(!r0.battle||!!s)&&Y3(s),pt.update(r0,J0.position,Ot),Bo.update(r0),(o||vo.visible)&&fi.distanceToSquared(Ie)>1e-5&&di(),I0.setAir(r0),s&&vo.visible){I0.shared.origin.value.sub(s),I0.shared.passage.value.x=n0.smoothstep(I0.shared.origin.value.length(),6900,7900);const p=Ta.subVectors(s,Ys),c=Math.sqrt(1-Je**2/p.lengthSq());I0.shared.yardSunlight.value=n0.smoothstep(Ie.dot(p.normalize())+c,-.006,.006)}J3(r0.position,Ie),I0.reading.follow(J0,Tt.reading);const d=ae.fov<33||Ke.portrait>=0;Ke.nose||xt.show(l,r0,Ot,r0.battle?St.readout:_a,d),I0.glass.uniforms.visibility.value=1-n0.smoothstep(l,.71,.93),c1.verniers(r0,Ot),W3(Ot,r0),Ws(r0,Ot,l),J0.visible=!Ke.nose&&!(r0.battle&&St.readout.respawn),J0.visible&&(ui.take(r0.position),c1.canopy.visible=!0,I0.project($0,J0,l>.43||d),c1.canopy.visible=l<.934,r0.altitude<24500&&gn.read($0),Hs(l,d&&l<.888),xt.selectRacks(ae)),Bo.reflect($0,ae,St.mirror),Yt.render(_e,Ot,l,p1.look,o?null:r0.position,Ke.focus,Ke.aperture),Na.update(r0,l,Tt.paused),Tt.update(ae,l),window.framesDrawn||document.querySelector("#loading").remove(),window.framesDrawn++,(window.framesDrawn%16===1||r0.battle&&St.readout.complete)&&(window.stats={...St.stats(),draws:$0.info.render.calls,triangles:$0.info.render.triangles,speed:r0.velocity.length(),height:r0.altitude,clearance:r0.clearance,air:r0.air,heat:r0.heat,route:r0.routeTime,guided:r0.guided,orientation:r0.orientation.toArray(),position:r0.position.toArray(),resolution:[K1.width,K1.height],portrait:Ke.portrait,camera:Ke.cabin?"interior":Ke.wing?"wing":Ke.nose?"survey":"chase"}),requestAnimationFrame(Gs)}requestAnimationFrame(Gs);
