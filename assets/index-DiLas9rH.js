import{v as F,f as ml,l as ra,a as ia,r as z0,t as Qa,b as le,P as ae,T as Z,m as ps,s as an,c as xl,d as Me,e as ne,h as Pn,g as vl,i as bl,j as gl,k as yl,n as Nt,o as K0,p as Xa,q as wl,u as Ml,w as wa,x as kl,y as zl,z as xe,A as Sl,B as Al,C as O0,D as Tl,E as Rl,F as Cl,G as Pl,H as ei,I as _e,J as Dl,K as $0,L as Jt,M as eo,N as j0,O as pt,Q as Bo,R as sn,S as nn,U as rn,V as ln,W as ti,X as oi,Y as cn,Z as El,_ as F1,$ as cr,a0 as ql,a1 as Ma,a2 as ka,a3 as za,a4 as Sa,a5 as fn,a6 as jl,a7 as Dn,a8 as Fl,a9 as Ll,aa as ai,ab as Vl,ac as Il,ad as Ul,ae as _l,af as si,ag as Nl,ah as Bl,ai as Ol}from"./formation-nr7cQnkM.js";import{cg as pe,M as ke,cj as se,co as Eo,cn as T0,cm as Co,K as we,D as wt,h as R0,i as Ae,x as r1,aU as ua,L as ha,z as pa,V as i1,av as ni,ci as Ce,J as ri,cx as $l,cp as ms,k as Be,cy as ii,C as v0,az as T1,cz as Wl,bH as gt,q as En,aD as qn,cr as ma,cA as Hl,cB as Kl,cC as Gl,c5 as jn,f as Ve,cu as li,ch as E1,cD as ci,ai as q1,o as w0,c6 as Ql,y as Xl,a as S0,am as R1,O as xa,aM as Fn,cl as xs,cE as Ln,H as l1,cf as qo,F as vs,d as fi,P as di,ah as fr,cF as ui,bI as Yl,U as bs,ck as gs,X as Vn,g as hi,u as pi,B as Zl,cG as Jl,cH as In,cI as e2}from"./three-core-BIjbzjfI.js";import{W as Un,a as t2}from"./three-renderer-Bm35c4Sw.js";import"./spatial-index-DHWp5iJc.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const f of i.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&o(f)}).observe(document,{childList:!0,subtree:!0});function a(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=a(s);fetch(s.href,i)}})();const dn=[-15600,699500,12,Math.PI/2,0,0,0,.19,.894,.183,.78,.75,-.265,0],Qt=(e,t)=>-(e*e+t*t)/(2*z0);function o2(){const e=ml(dn[0],dn[1],0),{up:t,right:a}=ra(e,ia()),o=new pe().setFromRotationMatrix(new ke().lookAt(F(),a,t)),s=o.clone().invert();return{origin:e,rotation:o,inverse:s,yard:null}}const s0=new pe().setFromAxisAngle(F(1,0,0),-.285),_n=F(0,30200,47200),p0=(e,t,a)=>F(e,t,a).applyQuaternion(s0).add(_n),Ht=F(0,1120,3500),la=-5120,Nn=[["BREAKWATER",1280,1780],["WEST RELAY",-3190,-650],["CROWN ARRAY",290,-2690]],mi=[8,1,5],xi=[288,78,184],un=[[-2100,2020],[-4440,1540],[-3400,560],[2430,940],[170,-1450],[1400,-2340],[-2870,-2240],[-4660,-1850],[730,1140],[-790,240]],a2={carrier:["Resolute","Tianhe"],frigate:["Kestrel","Haiyan"],interceptor:["Rook","Jade"],heavy:["Goshawk","Manta"],special:["Shepherd","Lantern"],jet:["Shrike","Petrel"],battery:["Sentry","Sentry"],node:["Relay","Relay"]},s2={carrier:[2750,16500,23],frigate:[670,1620,38],special:[108,720,72],interceptor:[9,52,263],heavy:[12,86,221],jet:[11,48,234],battery:[24,116,0],node:[101,680,0],player:[9,100,310]};function Bn(e,t){const a=[];if(e==="battery")return[F(0,5,0)];for(const o of[-1,1])if(e==="frigate")(t?[308,335,335,319,282,214]:[112,131,155,201,202,184]).forEach((i,f)=>a.push(F(o*i,t?10:4,(f-2.5)*(t?99:140))));else if(e==="carrier")for(let s=0;s<8;s++)a.push(F(o*(t?676:575),t?64:45,s*390-1320));return a}const r0=-2390,Q1=-1810,{smoothstep:Bt}=se,{sin:Fo,cos:Aa,abs:Q0,hypot:n2,max:d1,min:Mt}=Math;function Wo(e,t,a=-1e3,o){if(Q0(e)>11100||Q0(t)>11600)return a;const s=281*Fo(e*.00137+t*5e-4)+117*Aa(t*.00313-e*.00349)+47*Fo(e*.0108+t*.006)+18*Fo(t*.0251+e*.022),i=e+.47*s,f=t+s,u=Mt(-f-3120,8660-Q0(i+840)),d=Mt(i-2020,4640-f,8960-i),c=i+8390+457*Fo(f*.0017)+346*Aa(i*.00185-f*.0032)+.61*s,l=Mt(-i-6010,1770-f,c),n=Mt(929-Q0(e+5120+.3*s),2070-Q0(t+170+.59*s)),r=1-n2((i+1150)/3090,(f+1830)/3210),p=Mt(1100-Q0(e+190),t-493+.32*s),h=Mt(36+.012*(t+1150)-Q0(e+348),t+1280,990-t),b=Mt(129+36*Aa(.004*e)-Q0(t-432-38*Fo(.0048*e)),e+3400,-1370-e),m=Mt(67+.021*(t+2820)-Q0(e+2089-47*Fo(t*.004)),t+2820,470-t),v=Mt(d1(u,d,l,n,r*1710),-d1(p,h,b,m)),w=320*Fo(.00131*e+t*75e-5)+146*Aa(.0026*t-e*.00175),k=Bt(-t+w,4580,8430)*Bt(9320-Q0(e),0,3150),z=Bt(e+.9*w,3090,7250)*Bt(6900-t,0,4600),S=Bt(-e+.37*w,6280,7890)*Bt(c,-115,672),T=d1(k,z,.79*S)*Bt(v,-95,1510),R=T>0&&o?Qa(o,-24900+1.47*e,458600-.803*t):1660,M=.72+.28*Bt(T,0,.67),x=Mt(6.1,v*.107)+T*M*(64+.397*d1(0,R-629)),y=d1(Q0(e+.79*s),Q0(t+.87*s));return d1(a,x-1400*Bt(y,9290,10800))}const r2=`
uniform float harborActive;
vec2 bayPoint(vec2 xy){return vec2(699500.-xy.y,-15600.-xy.x);}
float estuary(vec2 p,float base,float lod){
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
  float fold=320.*sin(.00131*x+z*.00075)+146.*cos(.0026*z-x*.00175);
  float ridge=smoothstep(4580.,8430.,-z+fold)*smoothstep(0.,3150.,9320.-abs(x));
  float side=smoothstep(3090.,7250.,x+.9*fold)*smoothstep(0.,4600.,6900.-z);
  float bluff=smoothstep(6280.,7890.,-x+.37*fold)*smoothstep(-115.,672.,margin);
  float rise=max(ridge,max(side,.79*bluff))*smoothstep(-95.,1510.,land);
  float h=min(6.1,land*.107);
  if(rise>0.){
    vec2 survey=alpineCoord(vec2(-24900.+1.47*x,458600.-.803*z));
    float peak=textureLod(contours,vec3((survey+.5)/finer,1.),lod).r;
    h+=rise*(.72+.28*smoothstep(0.,.67,rise))*(64.+.397*max(0.,peak-629.));
  }
  float edge=max(abs(x+.79*wave),abs(z+.87*wave));
  return max(base,h-1400.*smoothstep(9290.,10800.,edge));
}
`,{sin:On,cos:Ya,abs:i2,hypot:l2}=Math,{smoothstep:dr}=se,Ta=e=>247*On(.00124*e)-62*Ya(.00361*e),Ra=e=>161*Ya(.00166*e)+37*On(.00315*e),c2=(e,t,a)=>{const o=.57+.23*On(.00263*e+.00148*t)+.21*Ya(.00331*t-.00226*e)+.18*Ya(.00134*t+.0012*e);return dr(o,.18,.72)*(1-dr(a,49,175))};function f2(e,t){const a=(i,f)=>Wo(i,f,-1e3,t),o=le(938451);let s=0;for(let i=-55;i<=35;i++)for(let f=-48;f<=27;f++){const u=(i+.5)*154,d=(f+.5)*166,c=u+Ta(d),l=d+Ra(c);if(c<2910&&c>-6450&&l>-4770&&l<2980)continue;const n=a(c,l);if(n<5||n>284)continue;const r=c2(c,l,n);if(r<.1||o()>r*1.1)continue;const p=l2(a(c+62,l)-a(c-62,l),a(c,l+62)-a(c,l-62));if(p>31)continue;const h=r>.74&&p<17&&o()<.46,b=p<9&&n<50&&o()<.15,m=b?1:h?2:3,v=b?3:o()<.57?0:2,w=b?o(9,19):h?o(27,70):o(7,20),k=o(.52,1.07);for(let z=0;z<m;z++)for(const S of[-1,1]){if(!h&&!b&&o()>.38+.56*r)continue;const T=d+(z+.5-m*.5)*132/m+o(-4,4),R=u+S*(b?33:41)+Ta(T),M=T+Ra(R),x=a(R,M);if(x<5||i2(x-n)>14)continue;const y=o(.76,1)*(b?52:h?51:35),g=o(.75,1)*(b?111:h?31:23),A=-Math.atan((Ra(R+20)-Ra(R-20))*.025),C=b?.25*A+.75*Math.atan((Ta(T+32)-Ta(T-32))/64):A,D=x+1.32+p*.051,q=w*o(.78,1.25);e(R,M,y+5,14,g+5,D-14,C,9,.69,1),e(R,M,y,q+10,g,D-10,C,v,k*o(.8,1.16),0,!0),e(R,M,y*.38,o(1.5,4.2),g*.43,D+q,C,5,.83,1),s++}}return s}const vi=`
vec2 parcelPoint(vec2 p){
  float v=p.y-161.*cos(.00166*p.x)-37.*sin(.00315*p.x);
  return vec2(p.x-247.*sin(.00124*v)+62.*cos(.00361*v),v);
}
float village(vec2 p,float h){
  float valley=.57+.23*sin(.00263*p.x+.00148*p.y)+.21*cos(.00331*p.y-.00226*p.x)+.18*cos(.00134*p.y+.0012*p.x);
  float edge=max(max(p.x-2670.,-6190.-p.x),max(-4590.-p.y,p.y-2790.));
  return smoothstep(-40.,240.,edge)*smoothstep(.18,.72,valley)*(1.-smoothstep(49.,175.,h));
}
`,d2=`
${vi}
vec3 settle(vec3 base,vec2 p,float h,float width,float sunward,float crown){
  float density=village(p,h);
  if(density<.01)return base;
  vec2 uv=parcelPoint(p);
  vec2 span=vec2(154.,166.);
  vec2 block=floor(uv/span);
  vec2 q=uv-(block+.5)*span;
  vec2 left=span*.5-abs(q);
  vec2 major=abs(mod(uv+span*2.,span*4.)-span*2.);
  float road=min(min(major.x,major.y)-7.7,min(left.x,left.y)-3.83);
  float pixel=clamp(width,.45,20.);
  float paved=1.-smoothstep(-pixel,pixel,road);
  float kerb=1.-smoothstep(1.1-pixel,1.1+pixel,abs(road-1.05));
  float stripe=1.-smoothstep(0.,.32+pixel,min(major.x,major.y));
  vec3 r=textureLod(noise,(block+.5)*.0171,0.).rgb;
  float yard=smoothstep(.24,.82,density+.34*r.r-.21);
  vec2 lane=mod(q+vec2(33.,21.),vec2(69.,42.))-vec2(34.5,21.);
  float parcel=smoothstep(1.,5.,min(left.x,left.y)-6.);
  float house=1.-smoothstep(-pixel,pixel,max(abs(lane.x)-14.,abs(lane.y)-10.));
  float side=smoothstep(-6.,11.,lane.y)*smoothstep(-9.,7.,lane.x);
  vec3 roofs=mix(vec3(.15,.126,.093),vec3(.185,.172,.164),r.g)*(.53+.64*side);
  vec3 grass=vec3(.089,.096,.054)*(.75+.57*crown);
  vec3 estate=mix(grass,roofs,parcel*house*(.3+.7*smoothstep(1.,7.,pixel)));
  vec3 concrete=vec3(.144,.127,.111)*(.36+.71*r.b);
  estate=mix(estate,concrete,.29+.39*r.r);
  vec3 light=vec3(.18,.233,.39)+vec3(2.26,1.88,1.54)*sunward;
  vec3 seal=vec3(.051,.052,.054)+.036*kerb+.125*stripe/max(1.,pixel*2.);
  vec3 soil=mix(base,estate*light,yard*.95);
  return mix(soil,seal*light,paved*smoothstep(.028,.49,density));
}
`,{sin:$n,cos:Za,hypot:u2,PI:h2,atan2:p2}=Math,Zo=-2340,Jo=105,Wn=181,J1=146,qt={x:Zo,z:Jo,a:Wn,b:J1},ea=Qt(Zo,Jo),Ho=32,M1=.421,y1=(e,t)=>77+5*Za(2*e)-8*t+6.5*$n(t*h2)+(3.95-2.8*t)*Za(Ho*e),bi=e=>103+5*Za(2*e),C0=(e,t,a)=>F(Zo+Wn*t*$n(e),ea+a,Jo+J1*t*Za(e));function m2(e,t,a,o){const s=(e-Zo)/Wn,i=(a-Jo)/J1,f=t-ea,u=o/J1;if(Math.abs(s)>1.22+u||Math.abs(i)>1.22+u||f>109+o||f<9-o)return!1;const d=u2(s,i);if(d>1.22+u)return!1;if(f<12.2+o)return!0;if(d<M1-u)return!1;const c=p2(s,i);if(d<1.04+u){const l=Math.max(0,Math.min(1,(1.02-d)/(1.02-M1)));if(f<=y1(c,l)+o+1&&f>=y1(c,l)-o-5||f<71+o&&(d>=.82-u||f<14+o+(d+u-M1)*102))return!0}return f>13-o&&f<bi(c)+o&&Math.abs(d-1.025)<.05+u&&Math.abs($n(.5*Ho*c))<(o+2)*Ho/(2*J1)}function x2(e,t){const a=new ae(1,432),o=14211018,s=10922928,i=10314305,f=4539980,u=2171434,d=3691104,c=(m,v,w=96)=>Array.from({length:w},(k,z)=>{const S=z*Z/w;return C0(S,m,typeof v=="function"?v(S):v)});function l(m,v){a.surface(m.map(([w,k])=>c(w,k)),w=>v[w],!1)}l([[1.213,-7],[1.213,10.5],[1.14,10.5],[1.136,12],[.003,12]],[f,s,u,8617586]),l([[.931,11],[.942,20],[.974,20],[.979,24],[.949,25],[.969,35],[.99,36],[.99,38],[.965,38],[.997,52],[1.018,52],[1.018,55],[.997,55],[1.008,58],[1.013,66],[.988,68],[.833,68],[.815,56],[.782,55],[.666,41],[.673,39],[.663,36],[.554,28],[.555,26],[.435,14],[.435,11]],[d,f,s,u,d,f,o,f,d,f,o,f,i,11033913,o,u,f,7354670,o,u,11687232,f,8077366,u,f]);for(const[m,v,w]of[[.979,32,o],[1,48,s],[1.018,57,u],[1.018,61,s],[1.015,65,s],[.823,56,o],[.667,40,i]])l([[m,v],[m,v+1.2],[m-.02,v+1.2]],[w,w]);const n=[],r=Ho*6,p=(m,v)=>C0(m,1.02-(1.02-M1)*v,y1(m,v));for(let m=0;m<=7;m++)n.push(Array.from({length:r},(v,w)=>p(Z*w/r,m/7)));a.surface(n,(m,v)=>v%6===0?14473678:16118760,!1,!0,.33),a.surface([c(M1,m=>y1(m,1),r),c(M1,m=>y1(m,1)-4,r)],u,!1),a.surface([c(1.02,67,r),c(1.02,m=>y1(m,0),r)],3492181,!1);const h=(m,v,w,k)=>a.beam(m.toArray(),v.toArray(),w,k);for(let m=0;m<Ho;m++){const v=m*Z/Ho,w=Z/Ho,k=C0(v,1.054,bi(v)),z=C0(v,1.016,58);for(const S of[-1,1]){const T=C0(v+S*.29*w,1.109,12);h(T,z,2.42,s),h(z,C0(v+S*.46*w,1.019,67),1.83,o),h(T,k,.53,f),h(k,p(v+S*.37*w,.65),.58,o),h(z,C0(v+S*.5*w,1.021,58),1.16,f)}h(z,k,2.27,o),h(k,p(v,1),.88,f);for(let S=0;S<7;S++)h(p(v,S/7),p(v,(S+1)/7),1.27,s);for(let S=0;S<5;S++){const T=v+w*(S*.2);h(C0(T,.961,25),C0(T,.981,35),.88,f),h(C0(T,.976,38),C0(T,1.001,52),.95,s),h(C0(T,1.018,56),C0(T,1.021,68),.63,f)}if(m%4===0){const[S,T,R]=C0(v,1.055,12).toArray();a.box(S,T+4.2,R,26,8.4,18,d,[0,v,0]),a.box(S,T+8.9,R,35,1.2,32,o,[0,v,0])}}for(let m=-5;m<=5;m++)a.box(Zo+m*10,ea+12.06,Jo,10,.1,68,m%2?4350765:4811317);for(const m of[-1,0,1])a.box(Zo+m*52.5,ea+12.17,Jo,.45,.15,65,o);for(const m of[-1,1])a.box(Zo,ea+12.17,Jo+m*32.4,105,.15,.45,o);const b=a.mesh(e,t);return b.renderOrder=16,b}const{sin:Qe,cos:It,floor:gi,ceil:v2,min:Es,max:Na,abs:Oo,hypot:hn}=Math,Ba=-7168,Oa=8,Kt=1536,ta=e=>641+33*It(.004*e)+38*Qe(.0048*e),yi=`
uniform sampler2D cityRoof;
vec2 cityUV(vec2 p){return (p+${-Ba}.)/${Oa*Kt}.;}
`;function ur(){const e=new Uint8Array(Kt*Kt),t=s=>gi((s-Ba)/Oa);function a(s,i,f,u,d,c){const l=It(d),n=Qe(d),r=(Oo(f*l)+Oo(u*n))*.5,p=(Oo(u*l)+Oo(f*n))*.5,h=Es(Kt-1,t(s+r)),b=Es(Kt-1,t(i+p)),m=Na(0,t(s-r)),v=Na(0,t(i-p)),w=Na(1,Es(255,v2(c/3)));for(let k=v;k<=b;k++){const z=Ba+(k+.5)*Oa-i;for(let S=m;S<=h;S++){const T=Ba+(S+.5)*Oa-s;if(Oo(T*l-z*n)>f*.5||Oo(T*n+z*l)>u*.5)continue;const R=S+k*Kt;e[R]<w&&(e[R]=w)}}}function o(s,i,f,u){const d=t(i+u*.5),c=t(s+f*.5);for(let l=t(i-u*.5);l<=d;l++)for(let n=t(s-f*.5);n<=c;n++)if(e[n+l*Kt])return!1;return!0}return{levels:e,plot:a,vacant:o}}function b2(e){const t=le(4821);function a(i,f,u,d=!1){let[c,l,n]=i(0);for(let r=1;r<=f;r++){const[p,h,b]=i(r/f),m=Math.atan2(p-c,h-l),v=hn(p-c,h-l),w=(b-n)/v,k=(n+b)*.5,z=(S,T,R,M,x,y,g=0,A=!1)=>e((p+c)/2+S*It(m),(h+l)/2-S*Qe(m),T,R,v+2.8,k+M,m,x,y,g,A,w);z(0,u,3.6,-3.6,4,.7,0,!0),d&&z(0,u+38,26,-29.6,9,.86,0,!0),z(0,1.4,.54,.02,9,1.1,1),k>14&&r%2===0&&e(c,l,6,20+n,8,-23,m,9,1,0,!0);for(const S of[-1,1]){if(z(S*(u*.5-2.1),4.2,.78,0,9,.92),k<14){const T=S*(u*.5+3),R=t(5.4,12);e(c+T*It(m),l-T*Qe(m),R,R*t(.93,1.54),R,k-.58,m,7,t(.84,1.33))}t()<.7&&e(c+7*S*It(m),l-7*S*Qe(m),2.2,1.57,5,k+.13,m,5,t(.39,2),1)}c=p,l=h,n=b}}const{x:o,z:s}=qt;a(i=>[o+245*Qe(i*Z),s+200*It(i*Z),11.1],64,25,!0),a(i=>[-2198-30*Qe(i*8)-53*i,-2940+i*2860,11+27*Qe(Math.PI*i)**2],97,28),a(i=>[-3650+1500*i,120-253*Qe(Math.PI*i*.78),11.8+16*Qe(Math.PI*i)**4],55,31),a(i=>[-3800+6100*i,-3492-119*Qe(5.93*i),10.7+23*Qe(3*Math.PI*i)**4],102,34),a(i=>[-2190+4040*i,-1410-53*Qe(i*7.25),12+14*Qe(Math.PI*i*3)**4],80,29),a(i=>[-2663+48*Qe(5*i),-370+1240*i,12+39*Qe(Math.PI*i)**2],39,29),a(i=>{const f=-3230+1800*i;return[f,ta(f),11.7]},68,21,!0),a(i=>[-2340+59*Qe(5.1*i),ta(-2340)+628*i,11+8*Qe(Math.PI*i)**2],22,19)}function g2(e,t,a,o){const s=(c,l)=>Wo(c,l,-1e3,o),i=le(1946);let f=0;const{x:u,z:d}=qt;for(let c=0;c<55;c++){const l=-3214+c*32,n=ta(l),r=Math.atan2(32,ta(l+16)-ta(l-16));t(l,n-45,38,25,34,-17,r,9,.85),t(l,n-46,27,1.48,35,8,r,7,1.09),t(l,n-65,6,19,36,-13,r,9,1.23);for(let p=0;p<3;p++){const h=i(-16,16),b=i(9,16);t(l+h,n-43+h*It(r)+i(-7,7),b,b*i(.84,1.47),b,9,r,7,i(.8,1.63))}if(c%5===3&&(t(l,n-81,33,12,11,-7,r,9,1.17),t(l,n-98,5,11,47,-6,r,9,1)),!(l<-2570||l>-1910||!e.vacant(l,n+89,29,130))){t(l,n+89,139,25,38,-17,r,4,1.12),t(l,n+87,113,1.56,37,8.1,r,7,1.23);for(let p=0;p<6;p++){const h=i(8,19);t(l+i(-16,16),n+i(33,140),h,h*i(.68,1.26),h,9,r,7,i(.77,1.34))}}}for(let c=0;c<12;c++){const l=-3050+c*40;if(t(l,162,40.2,27,229,-17,0,9,.86),c%3===1&&t(l,312,8,15,i(69,145),-12,.03,9,.86),c%4!==2){const n=i(13,35);t(l,95,35,n,71,10,0,2,i(.8,1.36),0,!0),t(l,95,36,1.9,72,10+n,0,5,1.62,1),f++}}for(let c=0;c<72;c++){const n=-5560+c*94,r=-620-121*It(n*.002);for(let p=0;p<88;p++){const h=r+(p-44)*94;if(h<-4290||h>3360||Oo(h+348)<116&&n>-1290||a(h,n,94,94)||hn((h-u)/290,(n-d)/278)<1.21||n>480&&h>-2380&&h<1980)continue;const b=s(h,n);if(b<1||b>153||!e.vacant(h,n,75,75)||hn(s(h+42,n)-b,s(h,n+42)-b)>12)continue;const v=.231*Qe(.002*n),w=Na(9,b+1);if(i()<.14)continue;t(h,n,94*1.03,25+b,94*1.03,w-25-b,v,4,i(.67,1.31)),t(h,n,78,1.1,76,w,v,9,.88,1);const k=n<134&&n>-1560&&h<-1730,z=Qe(.005*h+n*.002)+It(.004*n-h*.001);for(const S of[-1,1]){const T=h+S*21*It(v),R=n-S*21*Qe(v),M=(k?38:8)+i(6,k?143:53)*(.76+.26*z),x=i(22,36),y=i(25,66);t(T,R,x,M,y,w,v,k?3:gi(i(0,4)),i(.64,1.37),0,!0),f++,t(T,R,x*.67,i(1,7),y*.57,w+M,v,5,i(.65,1.51),1)}}}for(let c=0;c<19;c++){const l=u+(c-9)*24;t(l,312,24.3,26,83,-18,0,9,1.09),t(l,328,24.25,.64,17,8,0,4,1.28,1);for(const n of[-6,6]){const r=i(10,20);t(l+n,346,10,r,r*.61,8,0,7,i(.52,1.12))}if(c%4===1){t(l,387,4,7,78,-4,0,9,1.34);for(let n=0;n<8;n++){const r=360+8*n;t(l+7,r,18,2.4,1.15,-1,0,5,1.46,1);const p=i(9,19);t(l+3+p/2,r+3.5,4.6,2.5,p,-.65,1.57,12,1.25),t(l+3+p/2,r+3.5,3.7,1.59,p*.55,1.78,1.57,1,1.19,1),n%3===1&&t(l+4+p/2,r+3.5,.33,p,.33,1.82,0,9,1.45,1)}}}return f}const ce=8,y2=[[-180,-2520,3640,1920,.037,1],[-3080,-1780,1730,3130,.048,.56],[-1210,-475,1530,1710,-.08,.72],[648,-430,1840,1660,.038,.91],[2230,-1640,1e3,3540,.05,.45],[1280,1290,1510,1500,-.16,.58],[-1650,1490,1690,1730,-.139,.41],[-3230,987,1070,1710,-.021,.28],[2460,794,640,1020,.04,.22],[-4e3,-3940,2860,830,.022,.28],[-1170,-4180,2340,922,-.035,.31],[1070,-4020,1900,810,.03,.34],[-6030,-1730,720,2860,.029,.14],[-5320,2270,2020,780,.03,.21]],hr=[-270,-2310],w2=[la,-170,1650,3870,0],[,pr,M2]=Nn[2];function k2(e,t,a){const o=t-M2;if(o<0||o>2800||e<pr-65-.18*o||e>pr+65+.023*o)return a;const s=115+.062*o;return a>s?s+7*Math.sin(e*.053+t*.069):a}const mr=Math.PI,{sin:P0,cos:I0}=Math;function z2(e){const t=ur(),a=le(387237),o=le(383938),s=le(9124),i=le(23841),f=new Map,u=new Map,d=(M,x)=>Math.floor(M/100)+Math.floor(x/100)*1e3;function c(M,x,y,g,A,C,D,q=0,U=!1){const L=Math.cos(D),j=Math.sin(D),N=y/2,B=A/2,P=(Math.abs(y*L)+Math.abs(A*j))/2+9,V=(Math.abs(A*L)+Math.abs(y*j))/2+9,E={x:M,z:x,halfX:N,halfZ:B,c:L,s:j,grade:q,round:U,top:C+g/2,base:C-g/2};for(let I=Math.floor((M-P)/100);I<=Math.floor((M+P)/100);I++)for(let O=Math.floor((x-V)/100);O<=Math.floor((x+V)/100);O++){const $=I+1e3*O;u.has($)||u.set($,[]),u.get($).push(E)}}function l(M,x,y,g=0){if(x>850||Math.abs(M)>9550||Math.abs(y)>9300)return!1;if(m2(M,x,y,g))return!0;const A=u.get(d(M,y));if(!A)return!1;for(const C of A){const D=M-C.x,q=y-C.z,U=D*C.s+q*C.c,L=x-U*C.grade;if(L>C.top+g||L<C.base-g)continue;const j=D*C.c-q*C.s;if(!(Math.abs(j)>=C.halfX+g||Math.abs(U)>=C.halfZ+g)&&(!C.round||(j/(C.halfX+g))**2+(U/(C.halfZ+g))**2<1))return!0}return!1}let n=1;function r(M,x,y,g,A,C,D,q,U=1,L=0,j=!1,N=0,B=a()){const P=L===4||Math.max(Math.abs(M),Math.abs(x))>5280,V=P?3960:1320,E=Math.floor(M/V)+Math.floor(x/V)*100+(P?1e4:0);f.has(E)||f.set(E,[[],[],[],[],[]]),q===7&&g>2&&(L=3);const I=Qt(M,x)+g*.5+C;(L===0||L===4)&&q!==6&&q<12&&t.plot(M,x,y,A,D,C+g),f.get(E)[L].push([M,I,x,y,g,A,D,q,U,B,N]),j&&c(M,x,y,g,A,I,D,N,L===4)}const p=[[-590,-2130,78,526],[-255,-2620,91,684],[-78,-2490,75,463],[-1080,-2580,68,393],[414,-804,67,375],[-1150,-293,64,319],[-3394,-1450,56,267],[925,902,64,238]],h=[...p.map(([M,x,y])=>[M,x,y*1.33]),...Nn.map(([,M,x])=>[M,x,145]),...un.map(([M,x])=>[M,x,40])],b=[[-5150,1850,-5150,2060],[-4377,-1340,-3650,-1340],[-4377,286,-3647,120],[-2470,-1380,-1370,-1380],[-1760,-1770,-1760,-860],[-476,-480,-192,-480],[470,-1780,470,-980],[1180,-51,1180,780],[1322,-2130,1930,-2130],[-1600,119,-1600,820],[-3020,-468,-3020,401],[-3230,1510,-1800,1510],[-1230,1010,830,1010],[1130,-2970,1130,-3880],[-1730,-3170,-1730,-3880],[-830,-4060,-830,-8310],[1540,-4130,1540,-7800],[1970,-1290,2460,581]],m=ur();b2((M,x,y,g,A,C,D,q,...U)=>{q===4&&m.plot(M,x,y+11,A+7,D,1),r(M,x,y,g,A,C,D,q,...U)});for(const[M,x,y,g]of b)m.plot((M+y)/2,(x+g)/2,49,Math.hypot(M-y,x-g)+9,Math.atan2(y-M,g-x),1);const v=(M,x,y,g)=>h.some(([A,C,D])=>Math.abs(A-M)<D+y/2&&Math.abs(C-x)<D+g/2);for(const[M,x,y,g,A,C]of y2){const D=Math.cos(A),q=Math.sin(A),U=x===1290||x===1490,L=(E,I,O,$,K,Y,Q,W=1,X=0,J=!1)=>r(M+D*E+q*I,x-q*E+D*I,O,$,K,Y,A,Q,W,X,J),j=Math.round(y/155),N=Math.round(g/144),B=y/j,P=g/N,V=new Uint8Array(j*N);for(let E=0;E<j;E++)for(let I=0;I<N;I++){const O=-y/2+(E+.5)*B,$=-g/2+(I+.5)*P,K=M+O*D+$*q,Y=x-O*q+$*D;if(Math.hypot(O/y,$/g)>.575+.049*Math.sin(K*.0047+Y*.0031)&&!v(K,Y,B,P))continue;V[E+I*j]=1,L(O,$,B+.13,29,P+.13,ce-29,4,a(.8,1.15));const W=E%5===0||E===j-1||I%7===0||I===N-1,X=B-(W?34:19),J=P-(W?34:19),oe=C<.3&&I%4===1,re=U&&(x===1290?E===0||I===N-1:E===j-1||I===N-1),_=!m.vacant(K,Y,X+4,J+4),H=re||a()<.061||Math.hypot(K+14,Y+1540)<289;if(L(O,$,X,1.2,J,ce,H||_?7:9,a(.82,1.26)),W){L(O+B/2-4,$,1.7,.16,P*.996,ce+.14,7,.85,1);for(let l0=0;l0<4;l0++)L(O+B/2-9,$+l0*30-45,1.9,1.4,4.5,ce+.2,5,a(.44,2.2),2),L(O+B/2-4,$+l0*30-44,4,7,4,ce+.3,7,a(.82,1.29),2)}const G=Math.exp(-(((K-hr[0])/713)**2+((Y-hr[1])/590)**2)),ee=U||x===-475||x===-430,te=ee?Math.max(0,1-Math.abs(K+122)/2180)*(.68+.32*P0(K*.007+Y*.0029)):0,ue=.49*C+.68*G+.21*I0(K*.0037)*P0(Y*.0031)+te*.36,Te=a(.8,1.6)*Math.max(.14,ue),Ze=Te>.63||oe?2:3,Je=Te>.44?2:3;!_&&!H&&Te>.51&&!v(K,Y,X,J)&&L(O,$,X*.96,10,J*.97,ce,0,a(.7,.92),0,!0);for(let l0=0;l0<Ze;l0++)for(let b0=0;b0<Je;b0++){let f1=function(L0,lo,V0,jo,ya,fl,dl,ul,hl=1,pl=!1){const ir=He+L0*Ee,lr=Ke+lo*Ie;r(M+D*ir+q*lr,x-q*ir+D*lr,V0,jo,ya,fl+ce,A,dl,ul,hl,pl,0,i())};const He=O+((l0+.5)/Ze-.5)*X,Ke=$+((b0+.5)/Je-.5)*J,Cs=M+He*D+Ke*q,Ps=x-He*q+Ke*D,Ee=X/Ze*a(.55,.89),Ie=J/Je*a(.56,.94);if(v(Cs,Ps,Ee,Ie)||_&&!m.vacant(Cs,Ps,Ee*1.28,Ie*1.2))continue;if(H||_&&i()<.38||a()<.089){for(let L0=0;L0<4;L0++){const lo=a(5,13);L(He+a(-15,15),Ke+a(-14,14),lo*1.39,lo*a(.64,1.52),lo*1.44,ce+1,7,a(.65,1.54),1)}continue}const Ds=ee&&l0===(E+I)%Ze&&b0===(I+1)%Je&&o()<.32+.65*te,cl=oe?a(7,19):Ds?o(83,172)+te*127:Math.min(480,9+Te*(21+163*Math.pow(a(),3))+G*139*a()),e0=k2(Cs,Ps,cl),ar=oe?2:e0>110?a()<.5?1:3:Math.floor(a(0,4)),sr=Ds?o(1.04,1.67):a(.54,1.43),nr=e0>105,rt=s(),j1=nr&&rt<.205,rr=j1?4:0,ga=rt>.63?Ee*.115:0;if(L(He,Ke,Ee,e0,Ie,ce+.44,ar,sr,rr,!0),n++,nr){if(Ds||o()<.35){const V0=o()<.5?-1:1,jo=o(.59,1.073);L(He+Ee*.444*V0,Ke-Ie*.2,Ee*.27,e0*jo,Ie*.54,ce,0,1.28,0,!0),L(He-Ee*.482*V0,Ke+Ie*.22,Ee*.108,e0*1.032,Ie*.38,ce,9,1.72,1),L(He,Ke+Ie*.465,Ee*.9,e0*.159,Ie*.31,ce,3,1.14,1)}const L0=e0*a(.034,.24),lo=rt>.63?.59:j1?.963:.844;if(L(He+ga,Ke,Ee*lo,L0,Ie*.84,ce+e0,ar,sr*.89,rr,!0),L(He+ga,Ke,Ee*(lo+.037),1.57,Ie*.87,ce+e0+L0,5,1.57,j1?4:1),L(He+ga,Ke,Ee*.39,3+rt*9,Ie*.57,ce+e0+L0,5,.8,1),a()<.46&&L(He+ga,Ke,1.6,11+rt*31,1.6,ce+e0+L0,5,1.15,1),L(He,Ke,Ee*1.02,1.52,Ie*.99,ce+e0-.91,5,1.8,j1?4:1),L(He+Ee*.48,Ke,Ee*.14,e0*.982,Ie*.41,ce,5,1.8,1),j1)for(let V0=1;V0<=4;V0++)f1(0,0,Ee+2.5,1.54,Ie+2.5,e0*V0*.2,9,1.47,4);else if(rt>.63){f1(-.334,.19,Ee*.23,e0+L0+7,Ie*.71,0,rt>.83?2:1,.84,0,!0);for(const V0 of[-1,1])f1(-.32,V0*.47,Ee*.36,e0+L0+3,Ie*.121,0,5,1.65)}else{const V0=rt<.44?1:-1;for(let jo=0;jo<6;jo++){const ya=(jo+.7)*e0/6;f1(.151*V0,.475,Ee*.672,1.56,Ie*.162,ya,9,1.64),f1(-.151*V0,-.475,Ee*.67,1.56,Ie*.16,ya,9,1.45)}}}else if(L(He-Ee*.135,Ke+Ie*.187,Ee*.4,a(1.1,4.1),Ie*.37,ce+e0,5,a(.91,1.64),1),L(He+Ee*.29,Ke,Ee*.17,1.9,Ie*.52,ce+e0,5,.9,2),rt<.32&&!oe){const L0=e0*(.76+rt*2.57);f1(.29,-.256,Ee*.507,L0,Ie*.61,0,rt<.13?2:0,1.12,0,!0)}}}for(const E of[-1,1]){for(let I=2;I<j-2;I++)V[I+(E<0?0:N-1)*j]&&L(-y/2+(I+.5)*B,E*(g/2-2.6),B,27,6,ce-26,9,.84);for(let I=2;I<N-2;I++)V[(E<0?0:j-1)+I*j]&&L(E*(y/2-2.7),-g/2+(I+.5)*P,6,28,P,ce-27,9,.84)}}for(let M=0;M<10;M++){const x=-3030+68*M,y=2055+32*Math.cos(M);r(x,y,64,28,466,-20,0,9,.86);for(let g=0;g<26;g++)r(x+a(-23,23),y+a(-170,98),5,a(4,13),17,9,0,g%2?8:2,a(.51,1.21),1);for(const g of[-1,1])r(x+13*g,y+152,5,71,8,7,0,8,.85,0,!0);r(x,y+211,11,8,175,66,0,8,1,0,!0),r(x,y+151,39,12,38,48,0,5,1.3,1)}const[w,k,z,S]=w2,T=le(1478);for(let M=0;M<32;M++){const x=k+S*((M+.5)/32-.5);for(let y=0;y<4;y++)r(w+z*((y+.5)/4-.5),x,z/4+.19,30,S/32+.16,ce-30,0,10,.81);for(const y of[-1,1]){r(w+y*272,x,59,.17,S/32,ce,0,4,.71),M%4===0&&r(w+y*160,x,264,.23,37,ce,0,4,.72),r(w+y*48,x,2,.27,S/32,ce,0,4,.75,1),r(w+y*272,x,.4,.04,S/32,ce+.235,0,8,1.35,1),M%4===0&&r(w+y*162,x,220,.04,.55,ce+.241,0,8,1.31,1);for(let g=0;g<6;g++)r(w+y*52,x+g*20-51,.52,.55,.53,ce+.22,0,6,M===30?4:1.8,1);if(M>1&&M%2===0&&M<29){const g=y<0||M>=24,A=g&&(M===8||M===18||M===26),C=A?86:g?T(136,241):T(194,275),D=A?62:g?T(126,182):T(58,116),q=g?T(15,31):T(19,24),U=w+(670-.5*C)*y,L=w+(670-C)*y;r(U,x,C,q,D,ce,0,g?0:1,T(.64,1.07),0,!0),n++,g||r(L,x,D*.94,q+2,D+9,ce,0,3,1.06,4,!0);const j=g?10:4;for(let N=0;N<6;N++){const B=N/6-.5,P=j*(1-4*B*B),V=j*(1-4*(B+1/6)**2);r(U,x+(B+1/12)*D,C+4,2.4,D/6+.32,ce+q-1+(P+V)*.5,0,5,N===2&&!g?.41:1.41,0,!0,(V-P)*6/D),g&&r(L,x+(B+1/12)*D,3,q*.83,D/6-.94,ce,0,5,.22,1)}for(const N of[-1,1])if(r(U,x+N*D*.473,C+6,3.2,4.6,ce+q,0,9,1.21,1),!g)for(let B=0;B<3;B++){const P=U+(B-1)*C*.26;r(P,x+N*(D*.5+14),7,6,36,ce+5,0,5,1.56),r(P,x+N*(D*.5+31),8,12,8,ce,0,3,.89,1)}}}r(w,x,94,.31,S/32+.11,ce,0,11,1)}r(w+380,502,28,94,25,ce,0,5,1.06,0,!0),r(w+380,502,43,16,39,102,0,1,.92,0,!0);for(const M of[-1,1]){const x=w+M*670;for(let y=0;y<13;y++){const g=k+(y-6)*242;r(x,g,68,18,242.2,ce,0,1,.79,0,!0),r(x,g,75,2.56,240,26,0,5,1.46),r(x,g,24,4.8,188,28.6,0,1,.835,1),r(x+73*M,g,48,.59,242.4,8,0,4,1.05);for(let C=0;C<9;C++){const D=g+(C-4)*23;r(x+M*i(66,86),D,3,2.8,i(8,14),8.63,0,5,i(.5,1.8),2),r(x+46*M,D,13,13,13,8,0,7,i(.6,1.16))}const A=i(10,25);r(x+128*M,g,49,A,i(94,176),ce,0,y%3?0:2,.77,0,!0),r(x+128*M,g,45,1.4,91,ce+A,0,5,1.19,1),n++}}for(const[M,x,y,g]of b){const A=Math.hypot(y-M,g-x),C=Math.atan2(y-M,g-x),D=Math.ceil(A/94),q=M===-1230,U=j=>10.5+Math.sin(j*mr)**2*Math.min(q?58:45,A*.055),L=(j,N)=>[M+I0(C)*j+P0(C)*N,x-P0(C)*j+I0(C)*N];if(q)for(const j of[.317,.683])for(const N of[-1,1]){const B=N*18.8,[P,V]=L(B,j*A),E=U(j)+143;if(r(P,V,10.8,E+12,17,-12,C,9,1.58,0,!0),r(P,V,16,32,25,0,C,5,.88),r(P,V,12,4,19,E-12,C,6,1.35),N===1){const[I,O]=L(0,j*A);r(I,O,37.8,8,14,E-35,C,9,1.25,0,!0)}for(const I of[-1,1])for(let O=1;O<=11;O++){const $=I*(46+27*O),[K,Y]=L(B,j*A+$*.5),Q=E-97+O*7.6,W=U(j+$/A)+3,X=(W-Q)/$;r(K,Y,1.43,1.85,Math.abs($),(Q+W)/2-.92,C,9,1.52,0,!1,X)}}for(let j=0;j<D;j++){const N=(j+.5)/D,B=M+(y-M)*N,P=x+(g-x)*N,V=U(j/D),E=U((j+1)/D),I=.5*(V+E),O=(E-V)*D/A;r(B,P,37,8,A/D+.14,I-6,C,4,.89,0,!0,O),(!q||N<.22||N>.78)&&r(B,P,9,I+15,13,-18,C,9,.85,0,!0),r(B,P,1.11,.8,A/D+.1,I+2,C,9,.87,1,!1,O);for(const $ of[-1,1]){const K=B+$*18*Math.cos(C),Y=P-$*18*Math.sin(C);r(K,Y,1.4,3,A/D+.12,I+1,C,9,1.2,1,!1,O),r(K,Y,1.1,6,1.1,I+1,C,5,1,1),r(K,Y,1.8,1.4,3,I+7,C,6,.63,1)}}}for(const[M,x,y]of h){r(M,x,2*y,34,2*y,-24,0,9,.81),r(M,x,1.81*y,1.2,1.81*y,10,0,4,.9);for(const g of[-1,1])r(M+y*g*.89,x,2,1.7,1.4*y,10,0,6,.68,1),r(M,x+y*g*.89,1.4*y,1.7,2,10,0,6,.68,1)}n+=f2(r,e);for(const[M,[x,y,g,A]]of p.entries()){let q=function(U,L,j,N,B,P,V=1,E=0,I=!1){r(x+U*g*I0(C),y-U*g*P0(C),g*L,B,g*j,N,C,P,V,E,I)};const C=a(-.5,.5),D=A/10;if(r(x,y,g*1.84,32,g*2,10,C,3,1,0,!0),n++,M%3===0){for(const U of[-1,1]){const L=A*(U>0?.87:1);q(.53*U,.62,1.03,30,L,3,.94,0,!0),q(.83*U,.084,1.08,30,L+11,9,1.25);for(let j=1;j<=7;j++)q(.53*U,.661,1.05,27+L*j/7,3.8,5,1.52);q(.53*U,.41,.64,30+L,12,5),q(.83*U,.046,.09,41+L,2,6,2)}for(const U of[.29,.76])q(0,.5,.7,30+A*U,19,1,1.29,0,!0),q(0,.54,.74,47+A*U,4.2,9,1.3);continue}if(M%3===2){for(let U=0;U<4;U++){const L=A*(1-U*.135),j=(U-1.5)*.417;q(j,.425,1.36-U*.081,30,L,1,.77+U*.07,0,!0),q(j,.47,1.41-U*.081,30+L,3.5,9,1.1),q(j-.19,.046,1.39-U*.081,29,L+13,5,1.54),q(j,.28,.68,33+L,6,5)}continue}for(let U=0;U<10;U++){const L=U/10,j=1.49-.41*L-.51*L*L,N=30+D*U,B=C+L*(A>500?.53:.19);r(x,y,g*j,D+2,g*j*.94,N,B,1,.78,0,!0),r(x,y,g*(j+.03),2.5,g*(j+.03)*.94,N+D-3,B,5,1.3,0);for(const P of[-1,1]){const V=x+P*.454*g*j*I0(B),E=y-P*.454*g*j*P0(B);r(V,E,7,D+3,g*j*.98,N,B,9,1.54,0),r(V,E,9,1.8,g*j,N+D-1,B,6,.38,1)}}r(x,y,g*.46,44,g*.51,29+A,C,5,.81,0,!0),r(x,y,4,A*.12,4,65+A,C,9,.94,0,!0),r(x,y,5.1,5.2,5.1,65+A*1.12,C,6,3.2,0)}for(let M=0;M<32;M++){const x=-3850+M*189;if(M%8<3)continue;const y=x<-2350?1930:x<-860?2350:x<500?550:2110;if(Wo(x,y+95)>-1||Math.abs(x)<700)continue;const g=a(108,302);r(x,y,31,29,g,-22,.02,9,.97),r(x,y+g*.31,18,9,g*.21,7,.02,2,1.14,1)}for(let M=0;M<142;M++){const x=a(-7660,6810),y=a(500,6200);if(Wo(x,y)>-4||y<2500&&x<2370)continue;const g=a(24,99),A=a(-2.6,1.8);r(x,y,g*.24,6,g,-2,A,5,.52),r(x,y,g*.21,1.47,g*.92,3.8,A,9,1.4),r(x+g*.23*P0(A),y+g*.23*I0(A),g*.189,8,g*.34,5,A,3,1.36),r(x+g*.23*P0(A),y+g*.23*I0(A),1.2,11,1.2,12,A,5,1,1)}for(const[M,x,y,g]of[[587,1251,26,-.16],[-902,1460,33,-.139],[1235,1955,31,1.41],[-1734,2245,39,1.43]])for(let A=-y;A<=y;A++){const C=o(8,17),D=A*17,q=o(-29,28),U=M+D*P0(g)+q*I0(g),L=x+D*I0(g)-q*P0(g);U<0&&L<1150||U>0&&L<1180||r(U,L,C,o(9,23),C*.94,9,g,7,o(.67,1.21))}function R(M,x,y,g,A){const C=y*o(.24,.34),D=y*.116;r(M,x,C,D+.36,y,-.36,g,12,o(.77,1.57),y<14?1:0),r(M-y*.112*P0(g),x-y*.112*I0(g),C*.71,D*.77,y*.43,D-.06,g,5,1.86,1),r(M-y*.081*P0(g),x-y*.081*I0(g),C*.76,.32,y*.38,D*1.71,g,9,1.95,1),A&&r(M,x,.23,y*.99,.23,D,g,9,1.86,1)}for(const[M,x,y,g]of[[520,1350,-1,-.16],[-926,1580,1,-.139],[-964,1960,1,-.139],[1130,2017,1,-1.73]]){let A=function(L,j){return[M+I0(g)*L+P0(g)*j,x+I0(g)*j-P0(g)*L]};const[C,D]=A(y*60,0);r(C,D,6,2.7,328,-1.32,g,9,1.3);const[q,U]=A(-y*67,0);r(q,U,256,3.3,9,2.4,g,9,1.43);for(let L=-2;L<6;L++){const[j,N]=A(-y*L*24,0);r(j,N,3,20,4,-16,g,5,.76)}for(let L=-3;L<=3;L++){const[j,N]=A(y*146,L*46);if(!(Wo(j,N)>-2)){r(j,N,182,2.3,4,-1.15,g,5,1.8);for(let B=0;B<14;B++)for(const P of[-1,1]){if(o()<.31)continue;const V=o(9,19),[E,I]=A(y*(71+12*B),L*46+P*(3+V*.5));R(E,I,V,g+o(-.13,.13)+(P<0?mr:0),o()<.56)}}}}for(let M=0;M<95;M++){const x=o(-2120,2400),y=o(2290,4310);Wo(x,y)<-4&&!(x<-775&&y<2490)&&R(x,y,o(10,33),o(-2.82,.4),M%4===1)}for(const M of[-1,1]){const x=M*.012;for(let g=0;g<24;g++){const A=-1220+g*75,C=31+.012*(A+1150),D=-348+M*(C+10);r(D,A,20,22,75.2,-14,x,9,.92,0,!0),r(D,A,15,.46,75.1,8,x,4,1.77,1),r(D-M*9,A,.83,1.18,75.09,8,x,9,1.39,1);for(let q=0;q<5;q++){const U=A+q*15-30;if(Math.abs(U+480)<25||Math.abs(U-184)<11||Math.abs(U+977)<11)continue;const L=o(7,13);r(D+M*6,U,L,o(11,21),L,8,x,7,o(.86,1.51)),g>10&&r(D+M*16,U,7,o(7,13),8,6,x,7,o(.68,1.09))}if((g+M)%3===1&&g!==10){r(D-M*12,A,5,1.5,61,-.5,x,5,1.66);for(let q=-1;q<=1;q++)R(D-M*19,A+q*19,o(10,16),x,o()>.5)}}const y=-348+M*170;r(y,489,206,25,105,-17,0,9,1.32,0,!0),r(y,486,192,1.29,73,8,0,4,.863),r(y+M*27,480,93,13,49,8,0,3,.846,0,!0),r(y+M*27,479,108,2.48,56,21,0,9,1.62);for(let g=0;g<5;g++){const A=y+M*(g*36-77);r(A,572,6,14,92,-10,0,9,.86),g%2&&R(A+10,583,41,.01,!1),r(A,524,2.1,12,2.1,8,0,5,.81),r(A,524,2.4,1.61,2.4,20,0,6,1.1)}}for(const M of[184,-977]){const x=2*(55+.012*(M+1150));r(-348,M,x,4,12,6,0,9,1.16,0,!0);for(const y of[-1,1])r(-348,M+y*5.68,x,1.37,.63,10,0,5,.98)}t.plot(qt.x,qt.z,2.36*qt.a,2.36*qt.b,0,11),t.plot(qt.x,qt.z,1.73*qt.a,1.73*qt.b,0,69),n+=g2(t,r,(M,x,y,g)=>v(M,x,y,g)||!m.vacant(M,x,y,g),e);for(const[M,x]of mi.entries()){const[y,g]=un[x],A=xi[M],C=(D,q,U,L,j)=>r(y,g,D,U,D,q+ce,0,L,j,4,!0,0,.31+.15*M);C(68,0,A*.24,3,1.04),C(57,A*.24,A*.53,1,.88),C(47,A*.77,A*.23,5,.64),C(63,A*.76,3.7,5,1.12),C(53,A-5,5,5,1.41);for(let D=0;D<8;D++){const q=D*Math.PI/4;r(y+28*Math.cos(q),g+28*Math.sin(q),3,A*.54,3,ce+A*.23,0,5,.87,1,!1,0,.49)}}return{zones:f,buildings:n,obstructed:l,levels:t.levels}}function S2(e,t,a,o,s){const i=F(0,-1e5,0),f=new ke;function u(n,r){const p=n.clone(),h=new Eo(new Float32Array(r*4),4).setUsage(T0);p.setAttribute("parcel",h);const b=new Co(p,t,r);return b.instanceMatrix.setUsage(T0),b.count=0,b.frustumCulled=!1,b.renderOrder=18,e.add(b),{mesh:b,parcel:h,count:r}}const d=u(o,6400),c=u(s,528);function l(n,r,p){const[h,b,m,v,w,k,z,S,T,R]=r;if(S>=3.5||w<12||v<8||k<8)return;const M=n.x-h,x=n.z-m,y=b-w*.5,g=b+w*.5,A=Math.hypot(M,x,Math.max(0,n.y-g,y-n.y));if(A>285+Math.max(v,k)*.5)return;const C=Math.sin(z),D=Math.cos(z),q=(E,I,O,$,K,Y,Q=1,W=0,X=d)=>{const{mesh:J,parcel:oe,count:re}=X;if(J.count===re)return;f.makeRotationY(z+W);const _=f.elements;_[0]*=$,_[2]*=$,_[5]=K,_[8]*=Y,_[10]*=Y,f.setPosition(h+E*D+I*C,O,m+I*D-E*C),J.setMatrixAt(J.count,f),oe.setXYZW(J.count++,5,Q,R,X===c?1:0)},U=3+1.8*R,L=1.56+1.82*R,j=Math.floor(w/U),N=M*D-x*C,B=x*D+M*C,P=(Math.floor(R*157)%5<2||S===3)&&w>60,V=P?.84:.25;if(p){for(let I=0;I<16;I++){const O=I*Z/16,$=Math.sin(O),K=Math.cos(O);N*$+B*K<-12||q(v*.5*$,k*.5*K,b,.19,w,.43,.91,Math.atan2($*k,K*v))}for(let I=1;I<=j;I++){const O=y+I*U;Math.abs(n.y-O)>137||q(0,0,O,v+V*2,P?.22:.145,k+V*2,1.49,0,c)}q(0,0,g+.12,v+.55,.32,k+.55,1.24,0,c)}else{for(const E of[-1,1]){const I=N*E>v*.5-2,O=B*E>k*.5-2;if(!I&&!O)continue;const $=R>.4?4:3;for(let K=$;K*L<Math.max(v,k)-.3;K+=$)O&&K*L<v-.3&&q(K*L-v*.5,E*(k*.5+.14),b,.26,w,.42,1.12),I&&K*L<k-.3&&q(E*(v*.5+.14),K*L-k*.5,b,.42,w,.26,1.12);if(A<185||P)for(let K=1;K<=j;K++){const Y=y+K*U;Math.abs(Y-n.y)>118||(O&&q(0,E*(k*.5+V*.39),Y,v+2*V,.19,V*1.22,1.25),I&&q(E*(v*.5+V*.39),0,Y,V*1.22,.19,k+2*V,1.25))}}if(n.y>g-50)for(const E of[-1,1])q((v*.5-.16)*E,0,g+.28,.32,.67,k,.82),q(0,(k*.5-.16)*E,g+.28,v,.67,.32,.82),q(v*.5*E,0,g+.64,.42,.08,k,1.5),q(0,k*.5*E,g+.64,v,.08,.42,1.5)}if(!(n.y<g-43||v<17||k<20||A>220)){for(let E=-1;E<=1;E++)q(v*.271,E*4.1,g+.86,3.84,1.81,3.82,.86),q(v*.271,E*4.1,g+1.98,3.47,.54,3.47,.35,0,c);for(const E of[-1,1])q(v*.168+E*.29,0,g+.38,.29,.53,12.1,.72)}}return n=>{if(!(n.distanceToSquared(i)<28**2)){if(i.copy(n),d.mesh.count=c.mesh.count=0,n.y<940){for(const r of a)if(!(!r.towers||r.mesh.boundingBox.distanceToPoint(n)>342))for(const p of r.towers)l(n,p,r.lod===4)}for(const{mesh:r,parcel:p}of[d,c])if(r.visible=!!r.count,!!r.count)for(const h of[r.instanceMatrix,p])h.clearUpdateRanges(),h.addUpdateRange(0,r.count*h.itemSize),h.needsUpdate=!0}}}function A2(){const e=[],t=[],a=[];for(let s=0;s<3;s++){const i=s*2.094,f=e.length/3,u=Math.sin(i),d=Math.cos(i);for(const[c,l]of[[0,0],[1,0],[0,1],[1,1]]){const n=(c-.5)*1.32,r=s===2?(l-.57)*1.08:0;e.push(u*n+d*r,s===2?.11+(l-.5)*.39:l-.5,d*n-u*r),a.push(c,l)}t.push(f,f+1,f+2,f+2,f+1,f+3)}const o=new R0;return o.setIndex(t),o.setAttribute("position",new Ae(e,3)),o.setAttribute("uv",new Ae(a,2)),o}function T2(e){return new we({side:wt,uniforms:e,vertexShader:`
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
    ${ps}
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
    }`})}const Ca=`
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
varying vec3 paneAxis;
varying vec2 tex;
varying vec3 address;
void main(){
 #ifdef CIVIC
 vec3 n=normal,local=position;
 building=vec3(13.,1.,.39);
 extent=vec3(1.);
 paneAxis=vec3(1.,0.,0.); lot=position; tex=uv; pigment=color;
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
 vec3 along=abs(normal.x)>.5?instanceMatrix[2].xyz:instanceMatrix[0].xyz;
 if(parcel.w>.5 && abs(normal.y)<.5) {
    tex.x=uv.x*1.5707963*(scale.x+scale.z);
    lot.x=scale.x*.5;
    along=normal.z*instanceMatrix[0].xyz-normal.x*instanceMatrix[2].xyz;
 }
 paneAxis=mat3(modelMatrix)*normalize(along);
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
}`,xr=`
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
varying vec3 paneAxis;
varying vec2 tex;
varying vec3 address;
`+ps+yi+xl+`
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
 vec2 aa=max(fwidth(cell),vec2(.00014));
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
      vec2 span=vec2(1.56+1.82*u,floorHeight);
      vec2 distEdge=(.5-b)*span;
      vec2 fw=.57*aa*span;
      // Resolve gasket, aluminium cap, dark shadow gap and floor spandrel
      // independently. Filter their real widths over the projected pixel.
      float frameWidth=office?.049:.145;
      float lintel=office?.24:.63;
      float post=1.-smoothstep(frameWidth-fw.x,frameWidth+fw.x,distEdge.x);
      float ledge=1.-smoothstep(lintel-fw.y,lintel+fw.y,distEdge.y);
      float reveal=1.-max(ledge,post);
      float panes=mix(office?.58:.28,reveal,grid);
      vec2 corners=min(lot.xz,extent.xz-lot.xz);
      float rim=max(corners.x,corners.y);
      float spine=1.-smoothstep(.83,1.52,rim);
      bool residence=extent.y>60. && (strata<2. || k>2.5);
      float floorEdge=(1.-smoothstep(.136-fw.y,.136+fw.y,distEdge.y))*storeys;
      // Subpixel mullions merge before balcony edges. Filter floors
      // and groups of bays independently to retain the tower's depth.
      float bayAxis=abs(fract(cell.x*.214)-.5);
      float shaft=1.-smoothstep(.027-aa.x*.11,.027+aa.x*.11,bayAxis);
      float terrace=smoothstep(.09,.43,b.y)*storeys;
      panes=mix(panes,mix(office?.99:.71,.06,terrace),storeys*(1.-grid));
      float trim=max(shaft*bays,spine);
      panes*=1.-.73*trim;
      albedo+=vec3(.28,.237,.186)*trim;
      float sunVis=1.-.42*floorEdge;
      if(residence){
         // Pale concrete piers with inset glass and projecting balcony slabs.
         float pier=1.-smoothstep(.043-aa.x*.13,.043+aa.x*.13,abs(fract(cell.x*.24)-.5));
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
      float ribLight=.037*post*grid;
      albedo=mix(albedo,glass*(.63+stain.r*.92),panes)*returnBand+ribLight;
      gloss=.025+.49*panes;
      reflectivity=panes*(office?.87:.362);
      glazingLight=mix(.47,1.37,random)*grid+1.-grid;
      vec3 interior=mix(vec3(.64,.78,.95),vec3(1.,.68,.34),smoothstep(.14,.47,suite));
      emission=interior*panes*mix(.006,(.008+.126*random)*floorLight*footer,grid)*(.5+.91*lobby);
      bodyShade=.43+.57*smoothstep(0.,95.,lot.y);
      float closeView=(1.-smoothstep(195.,500.,dist))*grid;
      if(closeView>.001){
        vec3 axis=normalize(paneAxis);
        vec2 ray=-vec2(dot(axis,V),dot(planetUp,V))/max(.07,dot(n,V));
        vec2 uv=fract(cell);
        // Intersect a view ray with the inside of a suite. Work in metres
        // so ceilings, jambs and partitions slide at the proper parallax.
        vec2 room=vec2(span.x*3.,span.y);
        vec2 opening=vec2(fract(cell.x/3.),uv.y);
        vec2 hit=room*abs(step(vec2(0.),ray)-opening)/max(abs(ray),vec2(.001));
        float depthToWall=min(4.8+.9*suite,min(hit.x,hit.y));
        vec2 wall=opening*room+ray*depthToWall;
        float ceiling=step(room.y-.015,wall.y);
        float sideWall=step(min(wall.x,room.x-wall.x),.018);
        float fan=1.-smoothstep(.04,.14,abs(mod(wall.x,2.2)-1.1));
        float fixture=ceiling*fan*step(.21,fract(depthToWall*.45));
        float curtain=smoothstep(.38,.7,suite)*step(1.-uv.y,.73*suite*suite+.1*random);
        float slats=.5+.5*cos(126.*cell.y)*(1.-smoothstep(.012,.056,aa.y));
        vec3 lining=mix(vec3(.038,.042,.041),interior,.25+.43*ceiling);
        vec3 roomColor=lining*(.036+.092*ceiling+.03*sideWall+.042*suite);
        roomColor=mix(roomColor,vec3(.113,.108,.095)*(.82+.32*slats),curtain);
        float pane=panes*closeView;
        albedo=mix(albedo,glass*.42+roomColor*.53,pane);
        emission=mix(emission,interior*floorLight*(.023+.255*fixture+.045*curtain+.044*ceiling)*panes,closeView);
        vec2 inside=distEdge-vec2(frameWidth,lintel);
        float gasket=min(smoothstep(.025-fw.x,.025+fw.x,inside.x),smoothstep(.022-fw.y,.022+fw.y,inside.y));
        vec2 frame=1.-smoothstep(vec2(.029,.049)-fw,vec2(.029,.049)+fw,distEdge);
        float cap=max(frame.x,frame.y);
        float seal=(1.-gasket)*(1.-cap);
        float lip=1.-smoothstep(.013-fw.y,.013+fw.y,abs(inside.y));
        float flashing=1.-smoothstep(.021-fw.y,.021+fw.y,abs(distEdge.y-.076));
        albedo=mix(albedo,vec3(.031,.042,.051),closeView*seal*(.44+.46*panes));
        albedo+=closeView*(vec3(.173,.162,.143)*(cap+.78*lip)+.06*flashing);
        vec2 incidence=vec2(dot(axis,sun),dot(planetUp,sun))/max(.12,dot(n,sun));
        vec2 gap=abs(step(vec2(0.),incidence)-uv)*span-vec2(frameWidth,lintel);
        vec2 shade=smoothstep(-fw,fw,gap-abs(incidence)*vec2(.15,.31));
        sunlit*=1.-.8*(1.-shade.x*shade.y)*pane;
        // Very small variations of the mounted panes break up skyline reflections.
        n=normalize(n+pane*(axis*((random-.5)*.031+.012*(uv.x-.5))+planetUp*((suite-.5)*.009+.006*(uv.y-.5))));
        reflectivity*=1.-closeView*(.66*seal+.31*curtain);
        glazingLight=mix(glazingLight,.79+.29*random,pane);
      }
      float edge=1.-smoothstep(.6,2.,extent.y-lot.y);
      emission+=vec3(.158,.109,.064)*step(.959,random)*grid*panes*mix(1.,.22,closeView);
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
    if(dist<970.){
      vec2 panel=tex/vec2(1.27,3.73);
      vec2 fw=max(fwidth(panel),vec2(.0001))*.53;
      vec2 gap=abs(fract(panel+.11)-.5);
      vec2 seam=1.-smoothstep(vec2(.008,.004)-fw,vec2(.008,.004)+fw,gap);
      float access=1.-smoothstep(480.,970.,dist);
      float id=districtHash(floor(panel+.11)+u);
      float joint=max(seam.x,seam.y);
      albedo*=1.+access*((id-.5)*.115-.72*joint);
      float thin=min(extent.x,extent.z);
      if(abs(roof)<.5 && extent.y>2.25){
        float end=extent.y-lot.y;
        float opening=step(.48,min(end,lot.y))*step(.14,abs(fract(panel.x*.26)-.5));
        if(extent.y>15.)opening*=step(2.13,mod(lot.y,3.73));
        float grille=(.5+.5*cos(41.*tex.y))*(1.-smoothstep(.015,.04,fw.y));
        albedo=mix(albedo,vec3(.025,.032,.039)+.066*grille,opening*access);
        albedo*=1.-.5*access*(1.-smoothstep(.12,.42,end));
        if(thin<2.)albedo*=mix(.38,.79,step(.18,fract(tex.y*.38)));
      }else if(roof>.5 && thin>3. && extent.y>2.){
        vec2 hub=fract(lot.xz/3.8)-.5;
        float d=length(hub);
        float blades=.5+.5*sin(14.*atan(hub.y,hub.x)+12.*d);
        albedo=mix(albedo,vec3(.044+.039*blades),access*step(.103,d)*step(d,.436));
      }
    }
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
   float block=0., ambient=0., nearest=0.;
   // Vary the reflected cloud cover with viewing direction. Mounting
   // tolerances break the image at the same joints as the mullions.
   float detailed=1.-smoothstep(185.,640.,dist);
   if(detailed>.001){
     vec2 cloudUV=ray.xz/(abs(ray.y)+.195);
     vec4 field=texture2D(noise,cloudUV*.087);
     float cover=smoothstep(.46,.75,.78*field.r+.22*texture2D(noise,cloudUV*.36).b);
     sky=mix(sky,vec3(.69,.724,.77),cover*smoothstep(-.025,.24,horizon)*detailed*.73);
   }
   float h=start.y+dot(start.xz,start.xz)*.000000999;
   for(int i=0;i<5;i++){
     float s=17.*exp2(1.126*float(i));
     float width=1.8+.067*s;
     float crest=textureLod(cityRoof,cityUV(start.xz+ray.xz*s),max(0.,float(i)*.73-.5)).r*765.;
     float gap=crest-h;
     float obstruction=smoothstep(-width,width,gap-s*ray.y);
     if(nearest==0.&&obstruction>.38)nearest=s;
     block=max(block,obstruction);
     ambient=max(ambient,smoothstep(0.,1.,gap/s));
   }
   float proximity=1.-smoothstep(1410.,2800.,dist);
   vec3 wallColor=vec3(.049,.063,.069)+vec3(.05,.032,.017)*sunlit;
   if(detailed>.001&&nearest>0.){
     vec3 point=start+ray*nearest;
     vec2 across=abs(ray.x)>abs(ray.z)?point.zy:point.xy;
     vec2 unit=across*vec2(.4,.264);
     vec2 cellEdge=abs(fract(unit)-.5);
     float edge=smoothstep(.371,.49,max(cellEdge.x,cellEdge.y));
     wallColor+=detailed*(vec3(.107,.119,.137)*edge+vec3(.16,.093,.046)*step(.92,districtHash(floor(unit))));
   }
   sky=mix(sky,wallColor,block*proximity);
   sky*=glazingLight*(1.-.39*ambient*proximity);
   ao*=1.-.41*ambient*proximity;
 }
 vec3 bounce=vec3(.223,.299,.371)*(.81+.19*roof);
 vec3 directLight=vec3(6.91,5.48,3.97)*sunlit;
 vec3 light=albedo*weathered*building.y*(ao*bounce+directLight)+emission;
 light+=sky*reflectivity*ao*(.28+.98*facing*facing);
 light+=vec3(3.6,2.66,1.64)*direct*glint*gloss;
 gl_FragColor=vec4(acrossBay(light*bodyShade,wp,V,dist,sun),1.);
}`,vr=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler2DShadow cityDepth;
uniform vec3 sun;
varying vec4 clip;
varying vec3 wp,N,building;
`+ps+`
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
}`;function R2(){const e=new ii(.612,0),t=e.attributes.position,a=new Map,o=[],s=[],i=F();for(let d=0;d<t.count;d++){i.fromBufferAttribute(t,d);const c=i.toArray().join(",");a.has(c)||(a.set(c,a.size),o.push(i.x,i.y,i.z)),s.push(a.get(c))}e.dispose();const f=new R0,u=new Ae(o,3);return f.setIndex(s),f.setAttribute("position",u),f.setAttribute("normal",u),f}function C2(e,t,a,o,s,i,f){const u=new r1(t.levels,Kt,Kt,ua);u.generateMipmaps=!0,u.minFilter=ha,u.magFilter=pa,u.needsUpdate=!0,f.cityRoof.value=u;const d=Math.min(o.shadowSize,3072),c=an(d,7310,28400,s),l=Array.from({length:3},()=>new i1(0,0,1,0)),n=new we({vertexShader:Ca,fragmentShader:xr,uniforms:{...f,cityDepth:{value:c.map},cityProjection:{value:c.matrix},pitch:{value:1/d},sun:f.solar,toCity:{value:new ni().setFromMatrix4(new ke().makeRotationFromQuaternion(e.quaternion)).transpose()},runway:{value:la},departing:{value:l}}}),r=new we({vertexShader:Ca,fragmentShader:vr,uniforms:n.uniforms}),p=new Ce,h=new Ce,b=[],m=new ri(1,1,1),v=new $l(.5,.5,1,32),w=R2(),k=new ke,z=F(),S=new pe,T=F(0,1,0),R=F();for(const C of t.zones.values())for(let D=0;D<C.length;D++){const q=C[D],U=$=>Math.max($[4]+Math.min(30,$[1]*.32),Math.min($[3],$[5])*.23),L=D===0||D===4,N=L?U:([,,,$,K,Y])=>Math.max(Math.min($,K),Math.min(K,Y),Math.min($,Y));if((L||D===1)&&q.sort(($,K)=>N(K)-N($)),!q.length)continue;const B=new R0,P=D===3?w:D===4?v:m;P.index&&B.setIndex(P.index);for(const $ of["position","normal"])B.setAttribute($,P.attributes[$]);P.attributes.uv&&B.setAttribute("uv",P.attributes.uv);const V=new Eo(new Float32Array(q.length*4),4);B.setAttribute("parcel",V);const E=new Co(B,n,q.length);let I=0;for(const[$,K,Y,Q,W,X,J,oe,re,_,H]of q){if(k.compose(z.set($,K,Y),S.setFromAxisAngle(T,J),R.set(Q,W,X)),oe>=9||oe===4||W<2&&oe>=6){const G=k.elements;G[1]-=($*G[0]+Y*G[2])/z0,G[9]-=($*G[8]+Y*G[10])/z0}H&&(k.elements[9]+=H*X),E.setMatrixAt(I,k),V.setXYZW(I++,oe,re,_,+(D===4))}E.computeBoundingBox(),D===3&&E.boundingBox.expandByScalar(20),E.boundingSphere=E.boundingBox.getBoundingSphere(new ms),E.castShadow=L||D===3,E.renderOrder=16+D,p.add(E);const O={mesh:E,lod:D,towers:L?q:null,heights:L||D===1?Float32Array.from(q,N):null};if(b.push(O),L){const $=new Co(B,r,0);$.instanceMatrix=E.instanceMatrix,$.count=E.count,$.boundingSphere=E.boundingSphere,h.add($),O.proxy=$}}const M=x2(p,new we({vertexShader:Ca,fragmentShader:xr,uniforms:n.uniforms,defines:{CIVIC:1},side:wt})),x=new Be(M.geometry,new we({vertexShader:Ca,fragmentShader:vr,uniforms:n.uniforms,defines:{CIVIC:1}}));h.add(x),c.draw(a,p,F(-1500,0,-900),i);const y=T2(n.uniforms),g=A2();for(const{mesh:C,lod:D}of b)if(D===3){C.material=y;const q=C.geometry;q.deleteAttribute("normal"),q.setAttribute("position",g.attributes.position),q.setAttribute("uv",g.attributes.uv),q.setIndex(g.index)}const A=S2(p,n,b,m,v);return e.add(p),h.matrixAutoUpdate=!1,{mirror:h,update(C,D){if(p.visible=C.lengthSq()<38e3**2,h.visible=p.visible&&C.y<2600,!p.visible)return;A(C),x.visible=M.geometry.boundingSphere.distanceToPoint(C)<2400;let q=0;if(C.y<4800)for(const U of D.craft){if(U.death||U.waiting||U.takeoff==null||q>=l.length)continue;const{x:L,y:j,z:N}=U.p,B=j-Qt(L,N)-8.31,P=B/Math.max(.09,i.y);l[q++].set(L-i.x*P,N-i.z*P,.33+.052*B,1-se.smoothstep(B,14,118))}for(;q<l.length;)l[q++].w=0;h.matrix.copy(e.matrixWorld),h.matrixWorldNeedsUpdate=!0;for(const{mesh:U,lod:L,proxy:j,heights:N}of b){const B=L===2?825:L===1?2370:L===3?2490:38e3,P=U.boundingBox.distanceToPoint(C);U.visible=P<B;const V=L===1?U:j;if(!V||!U.visible||j&&!h.visible)continue;const E=Math.max(0,(P-240)*(j?.015:.004));let I=0,O=N.length;for(;I<O;){const $=I+O>>>1;N[$]<E?O=$:I=$+1}V.visible=I>0,V.count=I}}}}function k0(e,t,a,o,s,i,f=[0,0,0],u=!0){const d=i/(t?1.5:1.9),c=t?15934498:12854326,l=16774879;e.at(a,o,s,f,()=>{const n=(h,b,m)=>F(i*(h-.5),m*i*48e-5,d*(b-.5)),r=(h,b,m,v,w,k)=>e.face([n(h,b,k),n(h,v,k),n(m,v,k),n(m,b,k)],w);function p(h,b,m,v=0){const w=(k,z)=>n(h+Math.sin(k)*z*d/i,b-Math.cos(k)*z,3);for(let k=0;k<5;k++){const z=k*Z/5+v;e.face([w(z,m),w(z-.2*Math.PI,.382*m),n(h,b,3),w(z+.2*Math.PI,.382*m)],t?16768834:l)}}if(r(0,0,1,1,c,0),t){p(1/6,.25,.15);for(const[h,b]of[[10,2],[12,4],[12,7],[10,9]])p(h/30,b/20,.05,Math.atan2(5-h,b-5))}else{for(let h=1;h<13;h+=2)r(0,h/13,1,(h+1)/13,l,1);r(0,0,.4,7/13,1124440,2);for(let h=0;h<9;h++)for(let b=0;b<6-h%2;b++){const m=(b+.5+.5*(h%2))*.4/6,v=(h+1)*.054;u?p(m,v,.026):r(m-.01,v-.017,m+.01,v+.017,l,3)}}})}const q0=4936794,wo=8819865,Mo=1515300,ko=2567217,pn=14719029,go=14539986,Ko=new v0(3.7,4.8,6.9),k1=new v0(6.1,2.3,.48),P2=new v0(10,.21,.03),Ao=[-1,1],D2=76,wi=e=>r0+D2*(e+.5),Mi=(e,t)=>(t+(e<0?1:0))%4!==3,E2=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgcde","abc","abcdefg","afgbcd"];function Ja(e,t,a,o){const s=String(t).padStart(2,"0"),i=a/10;function f(u,d,c,l){const n=u*i,r=d*i,p=c*.5*i,h=l*.5*i;e.face([F(n-p,r-h,0),F(n+p,r-h,0),F(n+p,r+h,0),F(n-p,r+h,0)],o)}for(let u=0;u<s.length;u++){const d=(u-.5*(s.length-1))*8.15;for(const c of E2[s[u]]){const l="abcdefg".indexOf(c);l===0||l===3||l===6?f(d,l===0?4.2:l===3?-4.2:0,5.15,1.6):f(d+(l<3?2.52:-2.52),l===1||l===5?2.13:-2.13,1.56,3.85)}}}function q2(e,t,a,o,s){const i=t?11155494:pn;e.at(a*148,0,s,[0,-a*Math.PI/2,0],()=>{e.box(0,6,0,75,39,5,ko);for(const f of Ao){e.hull([[-2,6,-13.5,25,.3,f*32],[9,5,-13.5,25,.32,f*32],[21,3,-13.5,17,.27,f*32]],q0),e.box(f*26,-.7,3,2,24,1.5,i),e.box(f*26,2,3.91,.32,13,.4,Ko),e.box(f*12.46,-2,2.9,24.42,22,.7,4277575);for(let u=0;u<6;u++)e.box(f*12.5,-11+3.74*u,3.44,24.32,.27,.39,Mo);e.box(f*12.5,-5,3.39,24.1,1.7,.22,t?9844010:11827764),e.box(f*13,10.2,3.95,17,.52,.39,k1)}e.box(0,16.95,4,53,11.8,3,Mo),e.at(0,17,5.58,[0,0,0],()=>Ja(e,o+1,8.7,go));for(const f of Ao)e.box(f*17,17,5.52,15,1.4,.18,i);e.hull([[3,34,22,38],[37,34,22,41],[47,28,24,39],[51,26,26,38]],q0),e.box(0,32,51.3,52,7.9,1.5,Mo),e.box(0,32,52.2,49,5.26,.3,1453628,[.16,0,0]);for(let f=-6;f<=6;f++){const u=f*3.92;e.box(u,32.18,52.6,.27,6.66,1,wo,[.16,0,0]),f!==6&&e.box(u+1.96,34.21,52.95,3.58,.32,.16,(f+o)%5?Ko:q0),(f+o)%3===0&&e.box(u+1.4,30.64,52.35,1.17,.39,.25,k1)}e.box(0,36.24,52.2,54,1.3,6.1,wo),e.box(0,27,53,55,2.3,9.4,ko),e.box(0,25.7,54,54.74,.58,6.6,i);for(let f=-6;f<=6;f++)e.box(f*4.38,28.91,57.42,.14,1.8,.14,go);for(const f of[28.94,29.76])e.box(0,f,57.45,53,.15,.16,i);for(const f of Ao)e.beam([f*22,22,43],[f*22,26,57],1.06,wo,1.2),e.box(f*13.7,23.42,45,15,.52,1.7,Ko),e.box(f*13.7,23.93,45,16,.67,2.31,Mo);e.plate([[-23,17],[23,17],[29,23],[29,53],[23,59],[-23,59],[-29,53],[-29,23]],-13.59,-13.42,Mo),e.plate([[-22.6,18],[22.6,18],[28,23],[28,53],[22.6,58],[-22.6,58],[-28,53],[-28,23]],-13.48,-13.35,q0);for(const f of Ao)e.box(25*f,-13.23,38,.63,.19,33,i),e.box(16*f,-13.25,58,13,.14,.55,k1),Mi(a,o)&&(e.hull([[25,4,-13.4,-12.4,.2,12*f],[33,5,-13.4,-11.5,.2,12*f],[43,5,-13.4,-11.5,.2,12*f],[49,4,-13.4,-12.4,.2,12*f]],ko),e.box(12*f,-11.3,37,3.8,.91,6.2,i))})}function j2(e,t,a){const o=e.tile,s=t?11483425:pn,i=r0+460;e.box(0,-53,i,466,77,920,q0),e.box(0,115,i,452,78,920,q0),e.box(0,25,i+460,388,110,24,q0),e.tile=29,e.box(0,-14,i,365,1,920,6580330),e.box(0,73,i,370,9,920,Mo);for(const f of Ao){if(e.box(194*f,27,i,46,108,920,q0),e.box(159*f,28,i,25,83,920,ko),e.box(113*f,48,i,103,21,920,Mo),a){for(let u=0;u<5;u++)e.tube(f*(53+u*2.9),63,i,u===1?1.27:1.04,918,u===1?s:wo,8),e.tube(f*(78+u*3.6),43+u*2,i,1.48,918,u===2?s:q0,8);for(const u of[10,31,67])e.box(f*u,62,i,3.55,10,920,q0),e.box(f*u,56.56,i,5.27,.76,920,wo);e.box(f*13,-13.44,i,6,.2,919,Mo),e.box(f*13,-13.29,i,3,.19,919,q0),e.box(f*3,-13.41,i,.53,.23,919,go),e.box(f*34,-13.41,i,.81,.23,919,go),e.box(f*70,-13.42,i,3.31,.21,919,ko);for(const u of Ao)e.box(f*(13+u*1.82),-13.2,i,.35,.24,919,wo),e.box(f*(70+u*1.94),-13.28,i,.4,.23,919,pn)}for(let u=0;u<12;u++){const d=wi(u),c=d-37;e.box(f*49,61,d,3,1.3,54,Ko),e.box(f*31,-13.29,d,1.03,.28,65,s);const l=[[119,-14],[110,4],[95,21],[72,30],[43,58],[0,61]];for(let n=1;n<l.length;n++){const[r,p]=l[n-1],[h,b]=l[n];if(e.beam([r*f,p,c],[h*f,b,c],4.92,q0,5.6),a)for(const m of Ao)e.beam([r*f,p,c+m*3],[h*f,b,c+m*3],1.9,wo,3.4)}if(a){if(e.tile=12,q2(e,t,f,u,d),e.tile=26,e.beam([f*108,-13.3,c],[f*99,10,c],3,s,3.25),e.box(f*104,-3,c,2.6,8.2,4.3,ko),e.box(f*102.6,-3,c,.46,6.1,2.83,k1),e.box(f*80,29,d,7,2.1,72,q0),e.box(f*79,27.63,d,3,.43,51,Ko),(u+(f<0?2:0))%3===1){e.hull([[d-7,27,51,55,.21,47*f],[d-5,31,47,56,.12,47*f],[d+5,31,47,56,.12,47*f],[d+7,27,51,55,.21,47*f]],s),e.box(50*f,46,d,51,1.8,6,ko),e.tube(66*f,44,d,3.26,11,q0,10);for(const n of Ao)e.tube(66*f,39,d+3*n,.23,9,wo,6,[Math.PI/2,0,0]);e.box(66*f,34,d,4,3,10,s),e.box(66*f,32,d,2,1,7,k1)}for(let n=0;n<3;n++){const r=d-25+n*25;e.box(f*24,-13.27,r,.72,.31,3,Ko),e.box(f*70,-13.13,r,.82,.22,4.45,k1),e.box(f*47,-13.32,r,16,.22,1.21,n?go:s,[0,-f*.54,0]),e.box(f*7,-13.27,r,5,.24,.71,go,[0,-f*.66,0])}u%4===0&&e.at(f*59,-13.28,d,[-Math.PI/2,0,0],()=>Ja(e,12-u,7.2,go))}}e.box(f*116,24,r0+2,21,86,11,ko),e.box(f*106,22,r0+7,2,56,2,Ko);for(let u=0;u<8;u++)e.box(f*118,-8+u*9,r0+8,11,4,1,u%2?P2:s);for(let u=0;u<10;u++)e.box(f*(6+10*u),-13.16,r0+12,3,.61,18,go);a&&k0(e,t,f*117,52,r0+8,14,[Math.PI/2,0,0])}if(a)for(let f=0;f<26;f++)e.box(0,-13.27,r0+f*34+11,.78,.27,17,s);e.tile=o}const Xe=4278614,Ne=12501182,es=15001051,mt=1448225,nt=15113017,xt=11297572,F2=9974044,ki=new v0(3.2,3.14,2.71),z1=new v0(9,.29,.084),vt=[-1,1],br=(e,t,a)=>F(e*Math.cos(t),e*Math.sin(t),a);function at(e,t,a,o,s,i){const f=Math.min(.38,o*.26);e.barrel(0,0,[[t-o*.5,a-1],[t-o*.5,a-f],[t-o*.5+f,a],[t+o*.5-f,a],[t+o*.5,a-f],[t+o*.5,a-1]],s,i)}function L2(e,t,a){const s=Z/16;if(e.at(53*a,0,43,[0,a*.038,a*.12],()=>{e.coat(()=>{for(let i=0;i<16;i++){const f=i*s;for(const u of vt){const d=(l,n)=>br(l,f+n*s,u*(.33+n*.31)+(n===.5?-.45:0)),c=(l,n,r,p,h,b=0)=>{const m=[d(l,r),d(n,r),d(n,p),d(l,p)];for(const v of m)v.z+=u*b;e.face(u===1?m:m.reverse(),h,[[0,0],[.91,0],[.91,.39],[0,.39]])};for(let l=0;l<(t?2:1);l++){const n=t?l*.5:0;c(2.6,28.6,n,n+(t?.5:1),ne(l===1?3349525:2693417,.65+.59*Math.sin(i*27)**2))}if(t)for(const l of[9,14,19,24,28.35])for(const n of[0,.5])c(l,l+.18,n,n+.5,nt,.08)}}},Me.cells),e.coat(()=>{for(let i=0;i<16;i++){const f=s*i;e.at(0,0,0,[0,0,f],()=>{if(e.box(15.15,0,0,27,.51,1.39,nt),t){e.box(6.2,0,0,8,1.17,1.78,nt);for(const u of vt)e.beam([5,0,.24],[24,u*2.26,.33],.39,nt,1.38);e.beam([28.52,0,0],br(28.52,s,0).toArray(),.35,xt,.59)}})}e.tube(0,0,0,4.18,3.5,nt,16),e.tube(0,0,.25,2.82,3.84,xt,16),t&&e.tube(0,0,.32,1.26,4.1,mt,16)},Me.foil)}),e.beam([a*14,0,36],[a*53,0,41.6],1.38,Xe,2.12),t)for(const i of vt)e.beam([a*16,i*4,28],[a*53,0,41.6],.58,Ne)}function zi(e,t,a,o,s,i,f){const u=Math.min(4.4,2.48*a/s);for(let d=0;d<s;d++)e.at(0,0,t,[0,0,Z*d/s],()=>{const c=f?d%4?nt:xt:d%3?9212572:13091506,l=a-u*.48;e.coat(()=>{e.barrel(l,0,[[-o*.48,u*.44],[-o*.39,u*.93],[-o*.32,u],[o*.29,u],[o*.44,u*.72],[o*.47,u*.41]],c,i?10:6,!0)},Me.foil),i&&(e.coat(()=>{for(const n of vt)e.tube(l,0,o*.21*n,u+.12,.57,Xe,10);e.beam([a+2.7,-u,-o*.5],[a+2.8,u,o*.5],.44,Ne,.48),e.tube(l,u+.35,0,.47,o,xt,6),d%2===0&&(e.box(a+2.1,0,o*.22,2.12,u*1.74,o*.24,Xe),e.box(a+3.16,.15,o*.21,.24,u*1.25,o*.18,c))},Me.satin),d%3===0&&e.box(a+3.3,-.16,o*.23,.19,u*.72,.56,d%2?z1:ki))})}function V2(e,t){const a=t?56:24;e.coat(()=>{e.barrel(0,0,[[-51,13],[-50.4,15],[-48.2,19.5],[-46,22],[-41,23.45],[-24,23.5],[-21,23.5],[-4,23.64],[8,23.55],[18,23.5],[20,22.7],[23,18],[24,14]],(o,s)=>o<3?11119011:o>8?8751764:s%7===0?13421252:15197919,a,!0)},Me.satin),e.coat(()=>{e.barrel(0,0,[[-55,12.6],[-54,13.6],[-49.8,13.6]],Ne,a),e.tube(0,0,-53.6,12.55,2.5,mt,a),e.tube(0,0,-55.19,9.4,.79,Xe,a),at(e,-51.9,14.61,1.71,14734486,a),at(e,-42,23.93,2.5,Ne,a);for(const o of[-30,-19,-7,4,14,19])at(e,o,24.1,1.18,o===19?Xe:Ne,a),t&&e.tube(0,0,o-.83,23.74,.328,6645878,a);e.barrel(0,0,[[19,17],[25,16],[43,16],[48,20],[51,20],[53,17]],Xe,a,!0),at(e,21,22.5,2.18,mt,a),at(e,48.17,20.78,1.6,Ne,a),e.tube(0,0,54,6.2,4,Ne,16),e.tube(0,0,56.11,4.71,.54,mt,16)},Me.metal);for(const o of vt)e.at(0,0,0,[0,0,o===1?0:Math.PI],()=>{if(e.coat(()=>e.box(0,23.33,-24.6,14,1.16,9.2,15197916),Me.ceramic),k0(e,0,0,23.97,-24.6,11.8,[0,0,0],t),e.box(0,23.53,-13.3,13.8,1.1,4.3,1518405),t)for(let s=0;s<16;s++)e.box(s*.74-5.42,24.16,-13.4,.43,.15,s%3?1.7:.94,es)}),L2(e,t,o);for(let o=0;o<4;o++)e.at(0,0,0,[0,0,Math.PI*.5*o+.74],()=>{e.box(0,23.61,-11.9,2.6,1.48,62.7,Xe),e.coat(()=>{if(e.box(0,24.4,-10.9,2.07,.54,60.2,Ne),!!t){for(const s of vt)e.tube(s*1.42,24.28,-10.98,.24,58.6,Ne,6),e.beam([0,23.4,18],[s*7,17,49],.62,Ne),e.beam([0,23.8,-41],[s*3,13,-52],.69,Xe);for(let s=0;s<9;s++)e.box(.06,24.71,-39+s*6.64,3.68,.82,1.71,s%3?Ne:Xe);e.box(4.32,23.57,-24.12,5.8,2.9,11,mt);for(let s=0;s<12;s++)e.box(4.3,25.1,s*.75-28.27,5.3,.29,.26,Ne)}},Me.satin),e.box(0,24.97,-36.4,1.74,.31,1.45,o%2?ki:z1)});if(zi(e,33.9,18.75,23.25,12,t,!1),!!t)for(let o=0;o<24;o++)e.at(0,0,0,[0,0,o*Z/24],()=>{e.box(0,13.9,-54.33,1.56,1.47,2.23,o%4?Ne:xt),e.box(0,19.77,49.4,1.94,2.21,3.74,Xe),o%2&&e.tube(0,22.32,20.8,.4,1.43,12367277,6),o%3===0&&e.hose([[0,21,19],[1,22,24],[3,21,29],[2.28,21.62,36],[0,19,47]],.385,9608881)})}function I2(e,t){const o=Math.PI/20,s=29.7;for(let i=0;i<20;i++){const f=.61+.37*Math.cos(i*Z*.29)**2,u=i*2*o;e.at(0,0,0,[0,0,u],()=>{e.coat(()=>{for(let d=0;d<4;d++){const c=1+d*14.12,l=Math.tan(o)*(s-.52)-.124,n=s-.13*(d%2),r=(h,b)=>F(n,h*l,c+b*6.89),p=i%5===2&&d===2?5513738:d===0&&i%4===0?3349019:1379850;e.face([r(-1,-1),r(1,-1),r(1,1),r(-1,1)],ne(p,f),[[0,0],[.196,0],[.196,.831],[0,.831]])}},Me.cells),t&&e.coat(()=>{e.box(29.6,4.624,22,.59,.29,56.13,i%4?xt:nt);for(let d=0;d<4;d++){const c=-5.9+d*14.12;e.box(29.71,0,c,.47,9.31,.235,i%4?xt:Ne);for(const l of vt)e.box(30,l*3.85,c+.58,.45,.72,.75,nt);(i+d)%3===0&&e.box(29.79,-3.47,c+6.8,.61,1.73,.85,Xe)}},Me.metal)})}}function U2(e,t){const a=[[24,-12,-10],[40,-23,-10],[46,-29,0],[73,-38,19],[84,-41,25]];for(let o=1;o<a.length;o++){const s=a[o-1],i=a[o];if(e.coat(()=>e.beam(s,i,o<3?6.14:4.6,o===2?Ne:es,5.14,t?12:6),o===2?Me.foil:Me.ceramic),t)for(const f of vt){const u=([d,c,l])=>[d,c+f*2.34,l+1.3];e.beam(u(s),u(i),.5,o===3?Xe:xt)}}for(const[o,s,i]of a.slice(1))e.coat(()=>{e.tube(o,s,i,4.06,6.5,Ne,t?16:8),e.tube(o,s,i,3.37,7.2,Xe,12),t&&e.tube(o,s,i,2.75,7.68,nt,12)},Me.satin),t&&e.tube(o,s,i,1.48,8.13,es,10);if(e.coat(()=>e.box(85,-42,26,10,6,11,F2),Me.foil),e.box(90.2,-42,25,.79,1.5,3,z1),t){e.hose([[35,-17,-13],[40,-19,-14],[46,-25,-12],[47,-27,-5],[50,-28,1],[61,-34,10]],.49,Xe),e.box(85,-42,19.49,6.78,5.6,2.2,mt);for(const o of vt)e.tube(84+o*2,-42,17.68,.93,3.56,Ne,10)}}function _2(e,t){const a=t?60:20;e.coat(()=>{e.barrel(0,0,[[-47,22],[-44,26],[-37,28.1],[-31,28.6],[-22,29.18],[-19,28.8],[-14,27.8],[-7,29.24],[-6,29.34],[50.74,29.31],[54,26.8],[55,20.2]],(o,s)=>o>=8?o===8?4269850:Xe:o===7?nt:s%8===0?12552777:s%11===2?11313533:Ne,a,!0),at(e,-35.7,28.9,1.85,14143157,a),at(e,-19.6,29.33,2.4,6045739,a),at(e,-7.25,30.1,3.45,nt,a),at(e,51,30.12,2.06,xt,a)},Me.foil),I2(e,t),e.coat(()=>{e.barrel(0,0,[[-49,4.4],[-48.8,12],[-48.3,18],[-47,22],[-45,23.65]],(o,s)=>s%10?14342350:Ne,a,!0)},Me.ceramic),e.coat(()=>{at(e,-45,25.6,2.4,Ne,a),at(e,-47,23.31,1.64,Xe,a),at(e,-49,5.11,1.29,Ne,24),e.tube(0,0,-49.85,4.23,1.12,mt,24),e.tube(0,0,55.8,18,5,Xe,a),e.tube(0,0,58.3,13,1.76,mt,24)},Me.satin),e.tube(0,0,-50.46,1.43,.31,z1,16),zi(e,-14,28.3,8.12,20,t,!0);for(let o=0;o<4;o++)e.at(0,0,0,[0,0,.43+Z*o/4],()=>{e.coat(()=>{if(e.barrel(18,0,[[-55,2.9],[-52,3.27],[-50,2.44],[-46.21,3.6]],s=>s===1?xt:Ne,14,!0),e.tube(18,0,-55.29,2.41,.91,mt,12),!!t){e.tube(18,0,-55.67,1.87,.54,857379,12),e.box(28.1,.5,-28,4.28,6.54,12.22,Xe),e.box(30,.5,-28,1.17,5.95,11.24,nt),e.box(30.67,0,-28,.45,3.9,8.8,2170651),e.tube(9,0,-49.27,1.51,2.8,Xe,12);for(const s of vt)e.hose([[17,0,-50],[13,s*3,-49.64],[7,s*8,-49.51],[3,s*10,-49.45]],.23,Ne,6,6),e.beam([20,s*6,-48],[9,s*2,-49],.29,Xe)}},Me.metal),t&&e.tube(9,0,-50.64,.95,.5,o%2?z1:mt,12)});for(const o of vt)e.at(0,0,0,[0,0,o>0?0:Math.PI],()=>{if(e.box(0,28.85,-27.8,14,2.55,10.9,14539468),k0(e,1,0,30.19,-27.82,12.8,[0,0,0],t),!!t)for(let s=0;s<10;s++)e.at(0,0,0,[0,0,.17+s*Z/20],()=>{e.box(24.7,0,-45.52,2.4,2.34,2.86,s%2?Ne:xt),e.box(26,0,-44.16,1.75,1.29,3.45,mt),s%3===0&&e.box(29.1,0,-26,2.39,1.78,8.99,es),e.tube(19,0,-48.5,.57,2.14,Xe,8),s%2===0&&e.box(29.6,0,51,1.51,1.72,1.31,z1)})});U2(e,t)}const ts=[-1,1],ft=15526882,os=2105639,y0=4474442,dt=11054257,L1=12223295,as=1053724,zo=[Math.PI/2,0,0];function N2(e,t){const a=t?13351840:dt,o=t?5522492:4276549,s=t?13515296:12683577;e.coat(()=>{e.barrel(0,0,[[-6.3,.91],[-6.1,1.18],[-5.6,1.18],[-5.16,1.74],[-4.53,2.02],[-3.14,2.09],[-2.07,1.81],[-1.99,1.59],[-1.85,1.79],[-.62,1.93],[.83,1.81],[1.24,1.7]],(i,f)=>i===6?as:f%9?o:y0,28,!0),e.barrel(0,0,[[1.08,1.72],[1.34,1.86],[1.74,1.85],[2.04,1.77],[2.22,1.7]],(i,f)=>f%7===0?s:o,28)},Me.foil),e.coat(()=>{for(const[i,f,u]of[[-6.33,1.08,.15],[-5.8,1.26,.22],[-2.04,1.76,.12],[.92,1.84,.13],[1.86,1.86,.07],[2.27,1.85,.15],[3.72,1.94,.11],[4.81,2.06,.12]])e.tube(0,0,i,f,u,a,24);e.tube(0,0,3.38,1.66,3.55,y0,24),e.tube(0,0,5.14,1.25,.18,dt,24),e.tube(0,0,5.26,.9,.14,as,24)},Me.satin),e.coat(()=>{e.barrel(0,0,[[2.25,1.73],[2.42,1.92],[3.65,1.92],[3.97,2.09],[4.71,2.09],[4.95,1.93]],(i,f)=>i===2&&f%3===1?dt:ft,28)},Me.ceramic);for(let i=0;i<14;i++)e.at(0,0,0,[0,0,Z*i/14],()=>{e.box(0,1.94,3.04,.048,.054,1.27,dt),e.box(0,2.09,4.21,.18,.16,.22,i%3?y0:os),e.coat(()=>{e.beam([0,1.93,-1.16],[0,1.85,.83],.046,i%2?dt:L1),e.box(0,1.84,1.3,.31,.12,.48,i%4?y0:L1),e.box(.07,1.88,-1.62,.16,.18,.32,L1)},Me.satin),i%2===0&&e.tube(0,1.78,5.02,.156,.47,y0,8)});for(const i of ts){const f=(i<0?.19:-.32)+(t?.13:0);e.box(i*2,0,1.6,1.04,.56,.59,y0),e.at(2.23*i,0,1.61,[f,0,0],()=>{e.box(4.54*i,0,0,9.16,.085,t?1.47:1.28,dt);const u=t?6:5,d=8.92/u;for(let c=0;c<u;c++){const l=i*(.12+d*(c+.5));e.coat(()=>e.box(l,0,0,d-.047,.113,t?1.41:1.22,c%3?2568266:3225678),Me.cells);for(let n=1;n<4;n++)e.box(l+i*d*(.25*n-.5),0,0,.014,.119,1.24,10132370);e.box(l-i*d*.5,0,0,.028,.14,1.27,L1)}for(const c of ts)e.box(i*4.53,0,c*(t?.73:.64),9.14,.11,.039,14407362)}),e.tube(1.21*i,1.21,-.37,.236,.91,os,10,zo),e.tube(1.21*i,1.72,-.37,.184,.11,L1,12,zo),e.beam([i*1.4,.7,-2.72],[i*2.47,1.48,-2.27],.17,a),e.tube(i*2.47,1.48,-2.27,.32,.82,y0,10),e.box(i*1.91,.35,-.72,.095,.61,.86,s)}e.tube(0,1.89,.06,.54,.32,y0,18,zo),e.tube(0,2.075,.06,.49,.13,dt,18,zo),e.coat(()=>e.tube(0,2.16,.06,.414,.076,ft,18,zo),Me.ceramic),e.box(0,1.922,3,.985,.053,.71,ft),k0(e,t,0,1.95,3,.83,[0,0,0],!1),e.beam([-.82,1.94,-3.36],[-2.87,2.5,-4.12],.065,dt),e.tube(-2.87,2.5,-4.12,.24,.7,6318667,10,[0,1.57,0])}function B2(e,t){const a=t?12136737:4741491;e.coat(()=>{e.fair([[-15.24,.47,-.49,.52],[-14,1.5,-1.26,1.34],[-11.85,2.31,-1.8,2.05],[-9.44,2.57,-2.06,2.38],[-7.15,2.65,-2.14,2.49],[-6.3,2.68,-2.14,.24],[9,2.67,-2.01,.24],[10.12,2.67,-1.89,2.25],[12.48,2.33,-1.56,2.18]],(o,s)=>!o||s>=5?y0:ft,.79,16,2);for(const o of ts){const s=t?8.6:10.75;e.plate([[1.7,-8.5],[4,-.93],[s,8.22],[s,10.69],[6.1,10.09],[1.78,10.55]].map(([i,f])=>[i*o,f]),-1.81,-1.2,os,.052),e.plate([[1.85,-7.1],[3.82,-.4],[s-.23,8.45],[s-.23,10.27],[5.8,9.79],[1.8,10]].map(([i,f])=>[i*o,f]),-1.48,-.97,ft,.055),e.fair([[6,.22,.03,.65,0,o*1.74],[9,1.12,.04,2.46,0,o*2.17],[13.1,1.04,.64,2.26,0,o*2.21]],(i,f)=>f===4?y0:ft,.75,12)}},Me.ceramic),e.barrel(0,1.98,[[-11.74,.91,.39],[-10.56,1.79,.98],[-9.91,1.89,1.12],[-8,1.46,.78],[-7.19,.85,.46]],(o,s)=>o===0||o===1?as:ft,16,!0),e.box(0,2.63,-10.39,.14,1.04,1.12,ft),e.box(0,.35,1.5,4.94,.48,15.93,os);for(const o of ts)e.box(2.51*o,.68,1.52,.27,1.86,16.19,ft),e.box(2.23*o,1.52,1.52,.32,.08,16.12,y0),e.at(3.54*o,.82,1.55,[0,0,-o*.39],()=>{e.box(0,0,0,2.16,.18,15.87,ft);for(let s=0;s<7;s++)e.coat(()=>e.box(0,.105,-6.81+s*2.26,1.96,.08,2.2,s===2?dt:13685971),Me.satin)}),e.beam([o*5.25,-.93,9.48],[o*9.08,-.93,9.81],.085,y0),e.tube(1.31*o,-.64,12.81,1,1.87,y0,12),e.tube(1.31*o,-.64,13.78,.86,.21,as,12),e.box(2.75*o,1.44,10.19,.69,.39,1.33,a),e.at(o*(t?2.28:0),1.86,11.45,[0,0,t?o===1?1.18:Math.PI-1.18:Math.PI*.5],()=>{(t||o===1)&&e.plate([[0,-4.49],[5.57,-.21],[5.65,2.6],[.09,1.5]],-.26,.26,y0,.1)});k0(e,t,t?-5.9:-6.8,-.96,7.91,2.42,[0,0,0],!1),e.coat(()=>e.tube(0,1.08,3.1,1.44,9.63,dt,20),Me.foil);for(const o of[-1.78,1.04,4.72,7.92])e.tube(0,1.08,o,1.49,.22,y0,20);e.tube(0,1.01,-4.09,1.93,1.95,dt,16,zo),e.tube(0,2.06,-4.09,1.64,.51,ft,16,zo),e.tube(0,2.37,-4.09,1.18,.13,y0,16,zo)}const A0=2304305,ge=4278609,We=9474186,st=13224124,n0=6776930,Xt=14983485,ao=new v0(2.2,2.45,2.7),_t=new v0(4.1,1.76,.38),mn=new v0(8,.19,.037),F0=[-1,1],C1=[Math.PI/2,0,0];function Si(e){const t=[];for(const a of F0){for(let o=0;o<3;o++)t.push([a*(72+o*139),0,e?2375:2520,o===2?48:60]);for(let o=0;o<2;o++)t.push([a*(125+o*112),-106,e?2300:2460,40]);t.push([a*(e?602:502),12,e?1770:2110,62])}return t}function O2(e,t,a,o,s,i,f){const u=f?24:12;e.at(t,a,o,[0,0,0],()=>{e.coat(()=>e.lathe(0,0,[[-5*s,s],[-3*s,1.42*s],[-1.4*s,s],[-.7*s,.79*s],[0,s],[-.09*s,.79*s],[-.62*s,.61*s]],d=>d===2?ge:d>3?n0:We,u,!1),Me.satin),e.tube(0,0,-.4*s,.7*s,.11*s,i?new v0(13,1.7,.48):new v0(3,9,22),u);for(let d=0;d<(f?7:2);d++)e.tube(0,0,-(1.24+d*.3)*s,s*(1+d*.08),s*.11,d===4?Xt:ge,u);if(f)for(let d=0;d<16;d++){const c=d*Z/16;e.box(s*.944*Math.cos(c),s*.944*Math.sin(c),-s*.32,s*.141,s*.25,s*.63,n0,[0,0,c])}})}function qs(e,t,a,o,s,i,f){e.at(t,a,o,[0,0,0],()=>{e.fair([[-238,41,-78,7],[-88,59,-93,s*.63],[96,77,-99,s],[182,29,-73,67]],ge,.4,12,2);for(let n=0;n<6;n++){const r=73+13*(n%3),p=s*(.29+n*.121);if(e.hull([[-94+n*15,r*.74,p,p+22],[13,r,p,p+28],[149,r*.73,p-16,p+26]],n===4?f?8464672:2175569:st),e.box(0,p+7,-96+n*15,r*1.5,4,6,A0),i)for(let h=0;h<16;h++)e.box((h-7.5)*r*.09,p+8,-100+n*15,r*.066,2.5,2,h%5?_t:ge)}for(const n of F0)if(e.box(n*80,s*.82,40,29,s*.44,41,We),e.box(n*82,s*1.11,40,6,s*.27,8,ge),e.box(n*82,s*1.254,40,5,5,5,mn),e.tube(n*112,s*.811,47,22,49,We,10,[0,Math.PI/2,0]),i)for(let r=0;r<7;r++)e.box(n*93,s*.65,35+r*11,8,61,6,r%2?A0:n0);const u=f?124:169,d=s*.93,c=[[-109,u*.66],[-52,u],[58,u*.87],[128,u*.46]],l=(n,r,p,h)=>e.fair(c.map(([b,m])=>[b,m+p,d+n,d+r]),h,.31,16,2);l(-20,11,0,ge),l(3,20,6,1122089),l(19,26,14,f?10301216:st),l(-1,4,9,We);for(const n of F0)if(e.beam([n*41,d-112,6],[n*(u-9),d,-24],17,We,27),e.beam([n*53,d-93,-13],[n*(u-9),d,-29],5,f?Xt:A0,14),i)for(let r=0;r<8;r++)e.box(n*(r+.5)*u*.078,d+12,-110,u*.06,3.2,3,r%4?ao:_t),e.box(n*u*(.64+r*.049),d+12,-110+r*7.2,5,5,4,r%2?_t:ao);e.tube(0,s*1.09,51,15,.36*s,We,10,C1),e.tube(0,s*1.247,51,34,11,ge,12,C1),e.box(0,s*1.36,51,4,.22*s,4,st),e.box(0,s*1.47,51,5,6,5,mn)})}function $2(e,t,a,o,s,i,f){const u=le(12569+a*608+o),d=a?38:17;for(let r=0;r<3;r++){const p=t[r],h=t[r+1],b=z=>z[5]+o*z[1]*(a?.91:.978),m=b(h)-b(p),v=Math.hypot(m,h[0]-p[0]),w=Math.atan2(m,h[0]-p[0]),k=Math.max(1,Math.round(v/(a?189:141)));e.at((b(p)+b(h))*.5,0,(p[0]+h[0])*.5,[0,w,0],()=>{if(!r){e.box(0,-12,0,d+30,47,v*.9,i),e.box((16+d*.5)*o,-12,0,6,6,v*.63,ao);return}const z=a?74:83;e.box(-o*8,-3,0,2*d+47,z+8,v+3,A0),e.box(o*d,-z*.44,0,61,17,v,ge),e.box(o*(d+6),z*.43,0,51,12,v,We);const S=v/k;for(let T=0;T<k;T++){const R=S*(T+.5)-v*.5,M=S*u(.71,.97),x=d+u(9,19);e.box(o*x,6,R,24,42,M,ge),e.box(o*(x+12),9,R,4,10,M*.84,A0),e.box(o*(x+15),10,R,4,3.7,M*.76,(r+T)%3?ao:_t);const y=(T+o+r)%3===0;y&&(e.tube(o*(x+7),-2,R,37,47,We,12,[0,Math.PI/2,0]),e.tube(o*(x+32),-2,R,28,9,i,12,[0,Math.PI/2,0]),e.tube(o*(x+37),-2,R,18,7,ge,10,[0,Math.PI/2,0]));for(const g of F0){const A=u(35,79);e.box((x-13)*o,g*(z/2+5),R,A,22,M,(T+3*r)%7===0?f:T%3?n0:We),e.box((x-27)*o,g*66,R+12,A+5,u(18,34),M*.56,T%4?ge:i)}if(s){for(let g=-3;g<=3;g++){const A=R+g*M/7;e.box((x+17)*o,8,A,6,17,u(2,6),T%2?ge:n0),e.box((x-8)*o,57,A,49,u(4,19),u(7,12),u()>.46?We:A0),e.box((x+18)*o,-27,A,12,u(7,21),9,g%2===0?n0:A0)}e.box((x+12)*o,37,R-S*.41,27,32,14,i),e.beam([(x+7)*o,-51,R-M*.49],[(x+20)*o,36,R-M*.214],7,We,9),y||e.box((x+23)*o,-12,R,9,8,M*.54,n0)}}})}const c=t[1],l=c[5]+o*c[1]*.51;e.box(l,c[2]+8,c[0]+115,76,61,176,n0);const n=o===1?134:81;e.tube(l,c[2]-n*.5,c[0]+108,5,n,ge,7,C1),e.tube(l,c[2]-n,c[0]+108,6,7,mn,7,C1);for(let r=0;r<3;r++)e.box(l,c[2]-n*(.32+.178*r),c[0]+108,13,11,52-r*9,r===1?i:We),e.box(l,c[2]-n*(.32+.178*r),c[0]+86+r*4,6,4,9,ao)}function W2(e,t){const a=new ae(84,955+e),o=e?12696742:12896454,s=e?9971485:2570323,i=e?Xt:11482917,f=(d,c)=>c===6?ge:c===2&&d%4===1?s:c===0||c===4?n0:o;if(a.fair([[-1500,234,-135,150],[-880,424,-202,223],[280,493,-261,231],[980,491,-243,238],[2020,450,-190,188],[2230,319,-158,113]],f,e?.62:.36,24,2),j2(a,e,t),t){const d=a.tile;a.tile=5.4;for(const c of F0)a.beam([c*122,4,r0],[c*99,4,r0-36],3.1,ge,6),a.beam([c*122,-11,r0],[c*99,3,r0-35],1.4,We,3.2),a.box(99*c,5,r0-32,19,3,12,ge),a.box(99*c,6.6,r0-32,21,.4,2,Xt);a.at(-99,11.9,r0-32,C1,()=>N2(a,e)),a.at(99,8.52,r0-32,[0,-.23,0],()=>B2(a,e)),a.tile=d}const u=[];for(const d of F0){const c=e?[[-2670,24,-28,14,.2,417],[-2380,120,-99,87,.2,379],[-1760,205,-127,111,.2,396],[-1160,278,-141,183,.2,455],[-230,293,-188,155,.2,477],[930,258,-141,171,.2,469],[1420,217,-110,122,.2,492],[1660,97,-74,94,.2,598]]:[[-2450,46,-73,19,.25,293],[-2300,130,-109,110,.3,343],[-1600,175,-117,129,.25,371],[-1040,224,-146,153,.2,380],[560,212,-164,163,.25,422],[1330,193,-127,144,.23,414],[1760,145,-117,132,.25,470],[2010,83,-78,97,.24,502]];for(const n of c)n[5]*=d;if(u.push([c,d]),a.fair(c,f,e?.64:.31,t?24:12,t?3:1),e){for(const n of[-1,1]){const r=(p,h)=>p===1||p===5?s:h===2?o:n0;a.fair([[-1830,21,0,19,0,463*d],[-1220,124,21,124,0,664*d],[-721,158,4,115,0,845*d],[-90,157,-31,72,0,926*d],[712,150,-82,62,0,858*d],[1380,111,-55,36,0,727*d],[1620,42,-26,28,0,599*d]].map(([p,h,b,m,v,w])=>[p,h,Math.min(n*m,n*b)+n*99,Math.max(n*m,n*b)+n*99,v,w]),r,.67,16,t?4:2)}for(let n=0;n<17;n++){const r=-1220+151*n,p=910-230*(r/1230)**2;a.beam([d*479,0,r],[d*p,95,r+179],32,n%5?ge:i,54),a.beam([d*p,95,r],[d*p,-105,r+60],32,ge,45),a.box(d*p,8,r,55,31,91,s)}}else{a.hull([[-1510,54,-25,42,.3,d*581],[-815,112,-87,4,.24,d*690],[1060,92,-88,17,.2,d*701],[1620,66,-32,19,.25,d*550]],s),a.box(d*621,-31,0,167,69,2270,A0);for(let n=0;n<12;n++){const r=-1e3+n*181,p=d*(n%4===0?738:711);if(a.hull([[r,60,-112,12,.25,p],[r+28,90,-142,34,.2,p],[r+137,94,-147,33,.19,p],[r+161,72,-124,22,.26,p]],n%5===0?i:o),a.box(p,-56,r+165,171,72,21,n0),a.box(p+d*92,-41,r+75,4,15,122,s),a.box(p+d*95,-41,r+87,6,5,87,n%4?ao:_t),t)for(let h=0;h<8;h++)a.box(p+d*91,-84,r+25+h*15,13,31,8,n0)}}const l=e?731:605;a.box(d*(l-60),12,110,154,107,2620,A0);for(let n=0;n<20;n++){const r=-1270+n*136,p=(l+60*Math.sin(n/20*Math.PI))*d;if(a.box(p,37,r,86,19,131,n%6?We:i),a.box(p,-27,r,114,26,132,n%3?ge:n0),a.box(p,5,r,58,58,132,ge),a.box(p+d*32,9,r,9,3,102,n%3?ao:_t),t){for(let h=0;h<10;h++)a.box(p+d*38,-9,r+11*h-55,28,16,4,h%2?We:ge),a.box(p+d*32,9,r+11*h-55,11,5,2,A0);a.box(p+d*21,55,r,27,17,115,s),a.tube(p+d*20,65,r,6,147,ge,8)}}H2(a,e,d,t,o,s,i),a.coat(()=>a.tube(d*231,-177,464,75,3160,We,12),Me.satin);for(let n=0;n<14;n++){const r=-864+203*n;if(a.box(d*220,-237,r,192,58,149,n%4===0?s:ge),a.box(d*220,-271,r,156,16,136,n0),a.box(d*217,-280,r,105,6,7,_t),t)for(let p=0;p<5;p++)a.box(d*217,-284,r+21*p-47,116,19,11,ge)}(e||d>0)&&qs(a,d*(e?484:339),175,e?210:780,e?220:355,t,e),!e&&d<0&&qs(a,-358,173,1190,166,t,e)}a.hull([[-2451,159,-139,-69],[-2201,230,-197,-68],[-1390,239,-221,-60],[1110,161,-358,-147],[2100,124,-217,-66]],(d,c)=>c===6?s:o),a.hull([[-2413,155,77,108],[-2250,221,82,180],[-1120,262,87,241],[116,233,158,257],[1600,259,175,259],[2040,201,93,145]],(d,c)=>c===2?s:o),e?G2(a,t,s,o,i):K2(a,t,s,o,i),e&&qs(a,0,296,1020,318,t,e);for(const d of Bn("carrier",e)){const{x:c,y:l,z:n}=d;a.box(c,l-17,n,120,39,101,ge),a.tube(c,l-5,n,34,21,st,12,C1)}a.box(0,144,-2393,181,56,28,s),k0(a,e,0,143,-2407.7,72,[-Math.PI/2,Math.PI,0],t),e?k0(a,e,0,211,-1980,85,[-.16,0,0],t):k0(a,e,0,272.84,220,92,[0,0,0],t);for(const d of F0){const c=d*(e?975:787);a.box(c,0,0,64,173,318,s),k0(a,e,c+d*33,0,0,219,[Math.PI/2,0,-d*Math.PI/2],t),a.box(d*275,-4,2210,252,194,76,ge)}for(const[d,c,l,n]of Si(e))O2(a,d,c,l,n,e,t);for(const[d,c]of u)$2(a,d,e,c,t,s,i);return a}function H2(e,t,a,o,s,i,f){const u=t?[[-2360,10,64,86,366],[-1880,88,66,146,382],[-1310,142,84,210,428],[-630,144,104,251,493],[20,126,103,245,508],[660,140,98,208,502],[1240,94,70,158,534],[1590,34,37,102,598]]:[[-2330,11,80,101,318],[-2100,75,73,134,327],[-1210,112,89,206,361],[-410,130,90,227,408],[577,126,95,222,424],[1070,102,71,197,434],[1670,77,38,143,466],[1918,11,10,74,493]],d=(l,n,r,p)=>u.map(([h,b,m,v,w])=>[h,n*b,m+p,v+r,0,a*(w+b*l)]),c=o?24:12;e.fair(d(0,1.04,-8,0),(l,n)=>n===2?A0:ge,.45,c,2);for(const l of F0)e.fair(d(.62*l,.42,12,5),(n,r)=>n===1||n===5?i:r===2||r===1||r===3?s:We,t?.73:.41,c,2),o&&e.fair(d(.29*l,.041,14,21),n=>n===1||n===5?f:n0,.52,8,3);for(let l=1;l<u.length-2;l++){const[n,r,,p,h]=u[l],[b,m,,v,w]=u[l+1],k=o?Math.ceil((b-n)/39):4;for(let z=0;z<k;z++){const S=(z+.5)/k,T=n+S*(b-n),R=(h+S*(w-h))*a,M=p+S*(v-p)+3.5,x=(r+S*(m-r))*.25;e.beam([R-x,M-3,T-a*6],[R+x,M+1,T+a*6],(b-n)*.57/k,t?10314562:We,13)}}for(const l of[2,3,4,5,6]){const[n,r,p,h,b]=u[l],m=l===4?156:57;if(e.fair([[-.66,7],[-.49,23],[.46,23],[.73,9]].map(([v,w])=>[n+v*m,r*1.11,p,h+w,0,a*b]),(v,w)=>v!==1?ge:l===4?i:w===2?s:We,.42,c,1),!!o){for(let v=-3;v<=3;v++)e.box(a*b+v*r*.196,h+23,n,5,1.9,m*.63,l===4?st:n0);for(const v of F0)e.box(a*b+v*r*.64,h+19,n+m*.57,26,2.2,3.8,_t)}}for(const l of t?[1,2,5]:[1,5]){const[n,r,p,h,b]=u[l],[m,v,,w,k]=u[l+1];e.fair([[n-68,r*.74,p,h+7,0,a*b],[n,r*1.04,p,h+22,0,a*b],[n+(m-n)*.27,r*1.01,p,h+(w-h)*.26+27,0,a*(b+.27*(k-b))],[n+(m-n)*.34,r*.82,p,h+(w-h)*.34+10,0,a*(b+.35*(k-b))]],(z,S)=>z===1?i:z===0?f:ge,.56,c,2)}}function K2(e,t,a,o,s){e.hull([[-2230,114,146,233,.16],[-1990,201,167,264,.08],[-1020,239,178,267,.09],[1130,244,179,267,.09],[1730,216,142,267,.09],[2020,139,92,166,.08]],(f,u)=>u===2?ge:a);const i=[[-1960,176],[-1100,201],[960,210],[1710,183]];e.plate([...i.map(([f,u])=>[u,f]),...i.slice().reverse().map(([f,u])=>[-u,f])],260,270,4739161,.01);for(const f of F0)if(e.fair([[-2251,8,137,196,0,f*134],[-1930,36,196,273,0,f*203],[-1130,38,188,292,0,f*232],[930,45,192,287,0,f*244],[1670,38,182,281,0,f*209],[1970,9,132,192,0,f*145]],(u,d)=>u===1||u===4?s:d===2?o:n0,.46,14,t?3:1),e.box(f*75,270.4,-706,27,1.1,2449,A0),e.box(f*75,271.1,-706,6,1.21,2444,We),e.box(f*164,270.71,-130,3,2,3590,st),e.box(f*155,270.69,-132,2.6,2,3580,Xt),e.box(f*2,270.6,-791,2,1.9,2143,st),!!t){for(const u of F0)e.box(f*75+u*11,271.75,-706,1.6,1.6,2440,ge);for(let u=0;u<29;u++){const d=-1899+u*124;if(e.box(f*172,272,d,2.73,2.7,20,u%5?ao:_t),e.box(f*143,271,d,13,1.3,3.6,Xt),u<19){for(const c of F0)e.box(f*75+c*23,271.42,d,1.89,2.6,83,st);if(u%6===1)for(let c=0;c<3;c++)e.box(f*39,271.51,d+c*24,31,2.5,6,st,[0,-f*.58,0])}}for(const u of[531,997,1463]){for(let d=0;d<14;d++){const c=d*Math.PI/14,l=(d+1)*Math.PI/14;e.beam([f*107*Math.sin(c),271,u+107*Math.cos(c)],[f*107*Math.sin(l),271,u+107*Math.cos(l)],3.8,gr,1.5)}e.box(f*36,271.5,u,7,1.4,85,st),e.box(f*17,271.56,u,35,1.4,7,Xt)}}for(const f of F0)for(const[u,d]of[-1230,-530,810,1260].entries())e.at(216*f,272,d,[0,0,0],()=>{const c=[[-66,-112],[48,-112],[86,-74],[86,94],[67,112],[-66,112]];if(e.plate(c.map(([l,n])=>[f*l,n]),-53,23,a,.055),e.plate(c.map(([l,n])=>[f*l*.948,n*.96]),22,25,A0),e.plate(c.map(([l,n])=>[f*l*.844,n*.92]),24,27,n0),!!t){for(const l of F0){e.box(57*l,28,0,3,1,180,Xt),e.box(52*l,28,0,1.6,1,180,st);for(let n=0;n<9;n++)e.box(45*l,28,n*18-72,9,1.6,5,Xt,[0,l*.45,0]),e.box(f*85,16,n*20-80,1.6,3,9,n%2?ao:A0)}e.at(0,29,0,[-Math.PI/2,0,0],()=>Ja(e,u+1,31,gr))}});e.at(0,273,-1700,[-Math.PI/2,0,0],()=>Ja(e,73,62,st))}const gr=12564133;function G2(e,t,a,o,s){e.fair([[-2320,113,92,184],[-1460,242,141,256],[-220,313,151,280],[720,313,156,271],[1920,139,91,175]],a,.56,24,3);for(const[i,f]of[-1450,-570,329,1190].entries()){const u=i===0?237:i===3?261:282,d=i===0?241:296;e.fair([[f-667,d*.58,120,u-76],[f-242,d,163,u+38],[f+64,d*.97,159,u+64],[f+319,d*.76,133,u+56],[f+432,d*.55,102,u+28]],(c,l)=>c===3?a:c===0?ge:l===2?o:We,.69,24,t?4:2),i!==3&&e.at(0,u+36,f+73,[-Math.PI/2,0,0],()=>{const c=t?56:24;if(e.lathe(0,0,[[0,178],[24,172],[40,156],[42,136],[24,128],[23,82],[52,77],[59,48]],l=>l===2||l===5?s:l===4?A0:l===0?a:ge,c),e.tube(0,0,55,43,12,We,c),t)for(let l=0;l<36;l++){const n=Z*l/36;e.at(0,0,0,[0,0,n],()=>{e.box(103,0,31,50,8,14,n0,[0,0,.23]),l%3===0&&e.box(143,0,42,9,18,2,_t)})}})}}const S1=12040373,ys=14801866,t0=4344400,to=1646373,H0=8422282,P1=12417592,so=12333862,ws=new v0(4,9,19),e1=new v0(15,1.5,.55),Ai=new v0(2.3,1.65,.86),Hn=[Math.PI/2,0,0],ro=[-1,1];function Ms(e,t){return e==="carrier"?Si(t):e==="frigate"?vl[t].map(([a,o,s,i])=>[a,o*Pn(t),s,i]):e==="interceptor"?bl[t]:e==="special"?ro.map(a=>t?[a*18.2,0,65,6.4]:[a*12.7,0,58,4.9]):e==="heavy"?t?[[-1.6,.08,4.4,.96],[1.6,.08,4.4,.96]]:[[-3,.1,7.8,.93],[3,.1,7.8,.93]]:e==="jet"?ro.map(a=>[a*.95,0,t?8.7:7.95,.595]):[]}function Kn(e,t,a,o,s,i,f){e.at(t,a,o,[0,0,0],()=>{if(e.coat(()=>e.lathe(0,0,[[-4*s,s*.77],[-2.7*s,s*1.11],[-1.12*s,s],[-.78*s,s*.87],[-.59*s,s],[-.08*s,s*.85],[0,s*.8],[-.07*s,s*.61],[-.52*s,s*.58]],u=>u===0||u===3||u===6?H0:t0,f?20:8,!1),Me.satin),e.tube(0,0,-.21*s,s*.665,.14*s,i?e1:ws,12),!!f){for(let u=0;u<14;u++){const d=u*Z/14;e.box(s*.93*Math.cos(d),s*.93*Math.sin(d),-.44*s,s*.06,s*.16,s*.79,u%3?H0:P1,[0,0,d])}for(let u=0;u<4;u++)e.tube(0,0,(-1.41-u*.27)*s,1.117*s,.091*s,u===2?P1:S1,16)}})}function Ti(e,t,a){const o=[[-2,.04,.52,.65],[-1,.63,.51,1.34],[0,.756,.59,1.64],[1.3,.64,.4,1.42],[2.1,.05,.68,.89]];e.at(0,.12,t,[0,0,0],()=>{if(e.fair(o.map(([s,i,f,u])=>[s,i+.11,f-.45,u-.134]),to,.86,a?16:8,1),e.coat(()=>e.fair(o,5654585,.95,a?24:8,a?3:1),Me.metal),a)for(const[s,i]of[[1,-1],[2,.37],[3,1.36]]){const f=o[s][3];e.lathe(0,.67,[[i-.027,o[s][1]+.025,f-.623],[i+.036,o[s][1]+.025,f-.623]],t0,20,!1)}})}function Q2(e,t){const a=new ae(5.2,123+e),o=e?6318446:14804455,s=e?so:2440020,i=e?8.2:7.5;a.fair([[-10.9,.021,-.36,-.31],[-8.63,.56,-.62,.12],[-5.1,1.04,-.71,.86],[-2.4,1.67,-.86,1.01],[1.6,2.31,-.54,.84],[4.5,1.97,-.46,.77],[i-1,1.3,-.41,.43]],(f,u)=>f?u===6?t0:o:H0,.58,t?20:8,t?3:1),Ti(a,-4.37,t);for(const f of ro){const u=(d,c,l,n)=>a.plate(d.map(([r,p])=>[f*r,p]),c,l,n,.21);if(a.fair([[-4,.34,-.21,.14,0,1.42*f],[-3.13,.69,-.71,.51,0,1.43*f],[1,.88,-.97,.93,0,1.09*f],[i-1,.64,-.67,.72,0,.95*f]],(d,c)=>d===0&&c<1?to:c===6?t0:o,.59,t?16:8,1),a.box(1.5*f,-.06,-3.61,.71,.65,.12,to,[.26,f*.53,0]),u(e?[[1.5,-3],[7.08,4.34],[6.75,5.2],[1.48,5.86]]:[[1.23,-4],[7.6,2],[7.34,3.58],[1.43,5.48]],-.135,.19,o),u([[1.71,3.4],[4.4,6.55],[4.2,7.6],[1.54,7.1]],-.25,-.075,H0),e&&u([[1.04,-5.2],[3.8,-2.57],[3.44,-1.9],[1.08,-2.38]],.11,.25,H0),a.at(1.68*f,.35,3.22,[0,0,f*1.08],()=>{u([[0,-1.16],[2.98,2.4],[2.86,3.64],[.1,3.23]],-.114,.102,o),u([[2.54,2.12],[2.98,2.41],[2.87,3.64],[2.49,3.56]],-.118,.105,s)}),t){a.box(f*4.4,.17,e?5.25:4.21,4,.035,.06,to,[0,f*(e?.11:.315),0]),a.box(f*3.06,.19,2,.04,.023,3.48,t0),k0(a,e,f*4.47,.208,e?3.55:2.68,1.61);for(let d=0;d<6;d++)a.box(f*1.79,.62,1.1+d*.181,.58,.169,.09,t0);a.tube(f*2.04,.33,6.19,.09,2,to,6),a.box(f*(e?7:7.52),.11,e?4.55:2.21,.098,.093,.25,f<0?e1:ws)}}for(const f of Ms("jet",e))Kn(a,...f,e,t);return a}function X2(e,t){const a=new ae(5.1,1902+e),o=e?8598321:14538181,s=e?P1:2175810,i=t?24:8;a.fair(e?[[-7,.28,-.09,.04],[-4,2,-.71,.87],[-1,3.11,-1.14,1.09],[2.4,2.35,-.97,.82],[3.7,1.49,-.7,.78]]:[[-9,.29,-.23,.11],[-6,.82,-.61,.52],[-2,1.62,-.94,1.15],[3.8,1.58,-1.13,.97],[6.38,.51,-.48,.53]],(f,u)=>u===6||u===4?t0:f===1?s:o,.56,i,t?2:1),Ti(a,e?-1.91:-2.1,t);for(const f of ro)if(e?(a.fair([[-4,.14,-.06,.16,0,f*1.5],[-2,2.84,-.53,.54,0,f*4.2],[.2,3.97,-.81,.87,0,f*5.18],[2.65,2.4,-.33,.94,0,f*6.04],[5,.25,.56,1.42,0,f*7.64]],(u,d)=>d===0?P1:d===2&&u===1?ys:u===2?s:o,.74,i,t?3:2),a.plate([[3*f,-2],[7*f,-1.44],[7*f,1.23],[4*f,2]],.26,.94,o,.31),a.tube(f*7.46,.67,2.72,.31,4.6,to,i)):(a.plate([[1*f,-3],[9.8*f,3.3],[9.9*f,5.31],[1*f,3.7]],-.42,.24,o,.14),a.fair([[-7.8,.41,-.32,.09,0,f*3],[-4,1.03,-.76,.93,0,f*3],[-1,1.31,-1.02,1.21,0,f*3],[4,1.22,-1.21,1.47,0,f*3],[6,.86,-.97,1,0,f*3]],(u,d)=>u===1?so:d===2?o:s,.52,i,1),a.plate([[f*5,-.28],[f*6.65,.91],[f*6.8,4.75],[f*5,4.45]],.13,.32,so),a.at(f*3.27,.71,2.8,[0,0,f*.99],()=>a.plate([[0,-2],[3*f,1.92],[3.3*f,3.89],[0,2.5]],-.14,.14,s,.12)),a.tube(f*9.21,.02,3.32,.206,5.78,t0,i)),t){k0(a,e,e?f*5.3:f*5.76,e?.957:.337,e?.01:2.64,1.32);for(let u=0;u<6;u++)a.box(f*(e?4:3),e?.92:1.4,1.06+u*.191,.85,.15,.089,t0);a.box(f*(e?7.54:9.25),e?.68:.05,e?5.04:6.26,.17,.17,.16,f===1?e1:ws)}for(const f of Ms("heavy",e))Kn(a,...f,e,t);return a}function Y2(e,t){const a=new ae(15,870+e);e?_2(a,t):V2(a,t);for(const o of Ms("special",e))Kn(a,...o,e,t);return a}function Z2(e,t){const a=new ae(8),o=e?so:3691125;a.tube(0,0,0,6,9,t0,10,Hn),a.hull([[-6,3,-2,5],[-2,6,-4,5],[5,5,-3,3]],o);for(const s of ro)a.tube(s*3,1,-7,1.52,13,S1,8),a.tube(s*3,1,-13,.94,8,t0,8),a.tube(s*3,1,-17,1.26,.9,e?e1:ws,8);return a}function J2(e,t){const a=yl(e,t),o=Pn(e),s=Bn("frigate",e);for(const i of ro){const f=s.filter(n=>Math.sign(n.x)===i),u=f.map(n=>[n.z,25,n.y/o-29,n.y/o-8,.21,n.x-i*9]),[d,c]=[u[0],u[5]];u.unshift([d[0]-85,7,-11,-2,.24,d[5]-i*46]),u.push([c[0]+89,8,-19,-4,.24,c[5]-i*51]),a.fair(u,(n,r)=>r===2?to:n===2?e?P1:so:H0,.37,12,2);for(let n=0;n<5;n++){const r=f[n],p=f[n+1],h=(b,m,v)=>[r.x+(p.x-r.x)*b+m*i,r.y/o+v,r.z+(p.z-r.z)*b];if(a.beam(h(0,16,-17),h(1,16,-17),2.84,n%2?Ai:P1,3.15),t){a.beam(h(0,9,-10),h(1,9,-10),3,t0,2);for(let b=1;b<9;b++){const m=b/9;a.beam(h(m,-9,-8),h(m+.035,15,-7),3.15,t0,2.7)}}}const l=e?[[-379,7,-29,-16,155],[-177,39,-129,-48,235],[-20,50,-140,-43,222],[211,29,-83,-34,141],[302,14,-40,-23,116]]:[[-563,6,-34,-19,37],[-280,36,-66,-15,71],[76,46,-98,-51,116],[288,56,-101,-43,123],[472,21,-59,-23,93]];a.fair(l.map(([n,r,p,h,b])=>[n,r,p,h,0,b*i]),(n,r)=>n===2?e?so:2505042:r===6?t0:S1,.48,16,t?3:1)}for(const i of s)a.beam([i.x*.49,0,i.z],[i.x,i.y/o-6,i.z],19,t0,31),a.tube(i.x,i.y/o-9,i.z,13,9,H0,10,Hn),a.box(i.x,i.y/o-12,i.z,19,9,28,e?so:ys);if(t)for(const i of ro){const f=i*(e?244:138),u=e?-182:251;a.box(f,e?79:47,u,e?85:56,e?29:8,e?59:34,H0),k0(a,e,f,e?94:51.4,u,e?73:48)}return a}function ec(e,t){const a=gl(e,t);return t&&k0(a,e,e?-2.87:-6.22,e?.36:.081,e?-1:2.93,1.58),a}function yr(e,t,a){const o=new ae(18),s=(i,f,u,d,c=16)=>o.tube(0,i,0,f,u,d,c,Hn);if(!a){s(-11,20,9,t0),s(-5,15,5,S1),s(0,9,6,to);for(const i of ro)o.box(i*17,-7,0,7,16,17,i===1?H0:so);return k0(o,e,17,1.1,0,6.8),o}s(-93,107,36,t0,12),s(-74,82,22,S1),s(-40,51,68,t0),s(0,41,79,e1),s(52,47,23,H0),s(80,27,53,so),s(138,7,86,S1),s(182,5,6,e1);for(let i=0;i<6;i++){const f=Z*i/6;o.at(0,0,0,[0,f,0],()=>{if(o.hull([[19,16,-77,131],[49,14,-80,98],[78,9,-92,-9]],i%2?ys:10104352),o.box(0,11,62,5,78,6,e1),i===0&&(o.box(0,-11,78,26,17,2,t0),k0(o,e,0,-11,79.15,22,[Math.PI/2,0,0])),t)for(let u=0;u<7;u++)o.box(0,-33+u*8,67,16,3,4,t0)}),s(57+i*9,47-i*2,3,i%3?H0:Ai)}return o}function tc(e){const t=new ae(1.7);for(const o of[-1,0,1]){const s=o*1.86,i=o?2.18:-4.78,f=o?.419:.336,u=f-2.28;t.beam([s*.83,-.43,i-.37],[s,u,i],.166,ys,.166,8),t.beam([s*.78,-.53,i+.76],[s,u+.24,i],.114,H0,.114,6);for(const d of ro)t.tube(s+d*.15,u,i,f,.19,to,16,[0,Math.PI/2,0]),t.tube(s+d*.15,u,i,f*.47,.212,H0,12,[0,Math.PI/2,0])}const a=t.mesh(new Ce,e).geometry;return a.setAttribute("access",new T1(new Uint8Array(a.attributes.position.count).fill(150),1,!0)),a}const oc={carrier:W2,frigate:J2,interceptor:ec,heavy:X2,special:Y2,jet:Q2,battery:(e,t)=>yr(e,t,!1),node:(e,t)=>yr(e,t,!0),mount:Z2},oa=e=>["carrier","frigate","special","node"].includes(e);function*ac(){for(const[e,t]of Object.entries(oc))for(const a of["node","battery"].includes(e)?[1]:[0,1])for(const o of["mount","battery","node"].includes(e)?[!0]:[!1,!0])yield{type:e,side:a,fine:o,build:t}}function sc(e,t){const{type:a,side:o,fine:s,build:i}=e,f=i(o,s).mesh(new Ce,t).geometry;return a==="frigate"&&f.scale(1,Pn(o),1),f}function nc(e,t,a){const o=new Wl(.53,1.14,224,10);o.rotateX(-Math.PI/2);const s=[];function i(){const m=new we({transparent:!0,blending:gt,side:wt,depthWrite:!1,forceSinglePass:!0,uniforms:{age:{value:0},noise:{value:t}},vertexShader:`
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
      }`}),v=new Be(o,m);return v.renderOrder=5,e.add(v),s.push(v),v}const f=new ae(.87);f.plate([[-.42,-.85],[.43,-.47],[.54,.08],[.13,.84],[-.37,.48]],-.07,.11,8026226),f.beam([-.31,.08,-.87],[-.18,.21,.88],.128,2369329,.22),f.coat(()=>f.beam([-.29,-.08,.14],[.57,-.21,.35],.28,12877888,.07),Me.foil);const u=new Co(f.mesh(new Ce,a).geometry,a,720);u.instanceMatrix.setUsage(T0),u.frustumCulled=!1,e.add(u);const d=le(845),c=Array.from({length:139},()=>({dir:F(d(-1,1),d(-1,1),d(-1,1)).normalize().multiplyScalar(d(.21,1.25)),axis:F(d(-1,1),d(-1,1),d(-1,1)).normalize(),r:d(.31,1.17),aspect:d(.36,1.31)})),l=new ke,n=F(),r=new pe,p=F(),h=i();h.scale.setScalar(0),h.frustumCulled=!1;let b=!0;return function(v){u.count=0;let w=0;for(const k of v.waves)if(k.live&&k.p.distanceToSquared(v.pilot.p)<2e4**2){const z=s[w++]??i();z.visible=!0;const S=k.age/k.ttl;z.position.copy(k.p),z.quaternion.copy(k.q),z.rotateZ(.42),z.rotateX(.28),z.scale.setScalar(k.size*(.03+.95*Math.pow(S,.67))),z.material.uniforms.age.value=S}for(b&&!w&&(w=1),b||(h.frustumCulled=!0),b=!1;w<s.length;w++)s[w].visible=!1;for(const k of v.blasts){if(!k.live||k.kind||k.p.distanceToSquared(v.pilot.p)>rc(k.size)**2)continue;const z=k.age/k.ttl;for(let S=0;S<16&&u.count<720;S++){const T=c[(Math.floor(k.seed*17)+S)%c.length];n.copy(k.p).addScaledVector(T.dir,k.size*(.01+2.23*z)),r.setFromAxisAngle(T.axis,k.age*(T.r*4+1)+k.seed);const R=k.size*.047*T.r*(1-z*z);p.set(R*T.aspect,R,R*(1.65-T.aspect*.54)),u.setMatrixAt(u.count++,l.compose(n,r,p))}}u.visible=u.count>0,u.instanceMatrix.needsUpdate=u.visible}}const rc=e=>Math.min(12e3,1600+e*16),{smoothstep:Lo}=se,{min:ic}=Math,Go=81,ss=192,wr=8,Mr=F(),kr=F(),js=F(),lc={interceptor:[[7.51,-.32,4.13],[5.44,.05,2.92]],heavy:[[9.56,-.1,5.22],[7.02,.67,2.91]],jet:[[7.21,-.11,3.57],[6.71,-.12,5.19]],player:[[9.04,-.52,3.51]]},cc=1/60;class fc{constructor(){this.data=new Float32Array(Go*ss*wr),this.tracks=[],this.paths=new WeakMap,this.last=-1}deposit(t,a){let o=this.paths.get(t);if(t.death||t.waiting||t.launch||t.takeoff!=null){o&&(o.cut=!0);return}const s=t.p.y-Qt(t.p.x,t.p.z);if(s>24500||s<35){o&&(o.cut=!0);return}const i=t.velocity.length();if(!o){if(i<105||this.tracks.length>=ss)return;o={row:this.tracks.length,source:t,previous:F(),last:F(),cut:!0,index:0,length:0,force:0,active:-1/0},this.paths.set(t,o),this.tracks.push(o)}const{row:f,previous:u,last:d}=o;(o.cut||d.distanceToSquared(t.p)>300**2)&&(o.cut=!1,o.length=0,o.force=0),js.copy(t.velocity).normalize();const c=o.length?js.distanceTo(u)*i*2:0;o.force+=.32*(Lo(c,.85,5.4)-o.force),u.copy(js),o.length=ic(Go,o.length+1),o.t=a;const l=Lo(s,3200,8100)*(1-Lo(s,10800,17900)),n=Lo(i,840,2140)*(1-Lo(s,15600,24200)),r=.5+.31*Math.sin(.0051*t.p.x+.0012*t.p.z+s*.0031)+.19*Math.sin(.009*t.p.y-.004*t.p.x),h=(o.force*(.25+.37*r)*(1-Lo(i,400,1210))+l*.193*r*r+n*(.027+.041*r)+(t.type==="jet"?.092+.199*l:0))*Lo(i,108,201);h>.019&&(o.active=a);const[b,m,v]=lc[t.type][t.side];Mr.set(0,m,v).applyQuaternion(t.q).add(t.p),kr.set(b,0,0).applyQuaternion(t.q),o.index=(o.index+1)%Go;const w=(Go*f+o.index)*wr,k=this.data;Mr.toArray(k,w),k[w+3]=h,kr.toArray(k,w+4),k[w+7]=n,d.copy(t.p)}sample(t){if(!(t.time-this.last<cc-1e-6)){this.last=t.time,this.deposit(t.pilot,t.time);for(const a of t.zone?.craft??t.craft)a.p.distanceToSquared(t.pilot.p)<7400**2&&this.deposit(a,t.time)}}}function dc(e,t){const a=new r1(null,2*Go,ss,En,qn),o=new ma,s=[],i=[];for(const l of[-1,1])for(let n=0;n<Go;n++){const r=s.length/3;s.push(-1,n,l,1,n,l),n>0&&i.push(r-2,r-1,r,r,r-1,r+1)}o.setIndex(i),o.setAttribute("position",new Ae(s,3));const f=new Eo(new Float32Array(ss*4),4).setUsage(Hl);o.setAttribute("path",f);let u;const d=new we({uniforms:{...t,historyMap:{value:a}},transparent:!0,depthWrite:!1,side:wt,forceSinglePass:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform highp sampler2D historyMap;
      uniform vec3 solar;
      ${ps}
      attribute vec4 path;
      varying vec4 density;
      varying vec3 light;
      varying vec2 phase;
      const int count=${Go};
      vec3 track(int row,int index,float side,out float strength,out float heat){
        int x=2*((int(path.w)+count-index)%count);
        vec4 c=texelFetch(historyMap,ivec2(x,row),0);
        vec4 a=texelFetch(historyMap,ivec2(x+1,row),0);
        strength=c.w;
        heat=a.w;
        return c.xyz+a.xyz*side;
      }
      void main(){
        int row=int(path.x),last=int(path.y)-1;
        float unused,unusedHeat,heat,amount;
        int i=min(int(position.y),last);
        float side=position.z;
        float age=path.z+float(i)/60.;
        vec3 p=track(row,i,side,amount,heat);
        vec3 front=track(row,max(0,i-1),side,unused,unusedHeat);
        vec3 back=track(row,min(last,i+1),side,unused,unusedHeat);
        vec3 dir=normalize(front-back+vec3(0.,0.,.00001));
        float wind=sin(p.x*.043+p.z*.017+side*1.27);
        float spin=wind+sin(p.y*.029+p.z*.061+2.12*side);
        // Extrapolate the live tip between samples. Previously shed
        // vortices stay fixed in space and spread with wind shear.
        if(i==0&&path.z<.018){
          p+=(p-back)*path.z*60.;
          age=0.;
        }
        float diffuse=smoothstep(.032,.91,age);
        p+=age*vec3(4.8+spin*.96,-2.4+wind,-.96+.38*spin);
        vec3 world=(modelMatrix*vec4(p,1.)).xyz;
        vec3 eye=world-cameraPosition;
        float rangeM=max(.01,length(eye));
        vec3 ray=eye/rangeM;
        vec3 normal=cross(mat3(modelMatrix)*dir,ray);
        float incidence=length(normal);
        float core=mix(.31,.91,heat)+age*mix(1.67,11.26,heat);
        float w=core*(1.+.111*spin);
        float extent=max(w,rangeM*.00157);
        vec3 pos=world+normal/max(.000001,incidence)*extent*position.x;
        float mu=max(0.,dot(ray,solar));
        vec3 li=mix(vec3(.61,.726,.843),vec3(1.04,.931,.806),mu)+pow(mu,12.)*vec3(1.53,1.18,.79);
        light=acrossBay(li,world,-ray,rangeM,solar);
        float end=mix(1.23,.064+.085*pow(abs(sin(p.z*.002+p.x*.001)),2.)+.16*amount,heat);
        float fade=1.-smoothstep(end*.09,end,age);
        float start=smoothstep(0.,mix(.087,.019,heat),age);
        // An end-on trail is denser. Keep a finite path through it.
        float opacity=amount*fade*start*min(2.1,1./max(.15,incidence))*w/extent;
        opacity*=smoothstep(18.,mix(42.,206.,heat),rangeM)*(1.-smoothstep(4100.,8400.,rangeM));
        opacity*=smoothstep(0.,2.,float(last-i));
        density=vec4(position.x,opacity,heat*exp(-age*46.),diffuse);
        phase=vec2(dot(p,vec3(.031,.018,.027))*.34,path.x*.127+side*.24);
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D noise;
      varying vec4 density;
      varying vec3 light;
      varying vec2 phase;
      void main(){
        #include <logdepthbuf_fragment>
        float x=density.x;
        vec2 uv=phase+vec2(0.,.26*x);
        vec2 a=texture2D(noise,uv*.48).rg;
        vec2 b=texture2D(noise,uv*1.78+.19*a).rg;
        float lane=x+(.28+.45*density.w)*(a.g-.5)+.17*(b.y-.5);
        float gas=(.32+.53*a.r+.37*b.g)*exp(-5.27*lane*lane);
        float absorb=1.-exp(-density.y*gas);
        vec3 color=light*(.78+.27*a.g+.14*b.x)+vec3(6.,1.16,.24)*density.z;
        gl_FragColor=vec4(color,absorb*(1.-smoothstep(.72,1.,abs(x))));
      }`}),c=new Be(o,d);return c.renderOrder=2,c.visible=c.frustumCulled=!1,e.add(c),l=>{const n=l.wake;if(c.visible=!1,!n)return;let r=0;for(const p of n.tracks){const h=p.source;if(p.length<3||!(l.time-p.active<1.36)||h.p.distanceToSquared(l.pilot.p)>12300**2)continue;const b=l.time-p.t;f.setXYZW(r++,p.row,p.length,b,p.index)}r&&(o.instanceCount=r,f.clearUpdateRanges(),f.addUpdateRange(0,r*4),f.needsUpdate=!0,(u!==n.last||a.image.data!==n.data)&&(u=n.last,a.image.data=n.data,a.needsUpdate=!0),c.visible=!0)}}const oo=[[-6.15,.492,.389,.512],[-5.72,.716,.436,.851],[-5.19,.828,.491,1.277],[-4.63,.919,.531,1.703],[-4.2,.972,.571,1.949],[-3.88,.996,.591,2.067],[-3.46,1.018,.598,2.128],[-2.871,1.019,.625,2.141],[-2.341,.982,.648,2.049],[-1.849,.928,.671,1.862],[-1.26,.855,.674,1.545],[-.954,.749,.661,1.261]],xn=oo.length-1,vn=e=>oo[e+1][0]-oo[e][0],Pa=(e,t)=>(oo[e+1][t]-oo[e][t])/vn(e);function zr(e,t){if(!e)return Pa(0,t);if(e===xn)return Pa(xn-1,t);const a=Pa(e-1,t),o=Pa(e,t);return a*o<=0?0:2*a*o/(a+o)}function uc(e){let t=0;for(;t<xn-1&&e>oo[t+1][0];)t++;const a=(e-oo[t][0])/vn(t);return oo[t].map((o,s)=>o+(oo[t+1][s]-o)*a*a*(3-2*a)+a*(1-a)*vn(t)*((1-a)*zr(t,s)-a*zr(t+1,s)))}const Sr=se.smoothstep;function Ot(e,t,a=0){const[,o,s,i]=uc(e),f=Math.cos(t),u=Math.sin(t);return F((o+a)*f*Math.pow(1.012/(f*f+.012),.053),s+(i-s+a)*u*Math.pow(1.024/(u*u+.024),.101),e)}const g0=(e,t)=>Array.from({length:e+1},(a,o)=>t(o/e,o)),X0=1842461,c0=3289907,kt=7103318,Fs=10985104,u1=8947323,V1=13223093;function hc(){return Nt(1024,256,e=>{e.fillStyle="#272624",e.fillRect(8,16,98,225),e.fillStyle="#ebe4cf",e.font="bold 59px Helvetica Neue, Arial",e.fillText("7",38,117),e.fillRect(33,146,48,9),e.fillRect(33,163,48,9),e.fillStyle="#262626",e.font="600 56px Helvetica Neue, Arial",e.fillText("CANOPY   RELEASE",136,68),e.font="500 37px Helvetica Neue, Arial",e.fillText("PUSH   TO   UNLOCK",139,138),e.fillText("LIFT   HANDLE   FULLY",139,184),e.fillRect(137,218,572,6),e.beginPath(),e.moveTo(750,86);for(const[a,o]of[[893,86],[893,34],[1010,125],[893,217],[893,168],[750,168]])e.lineTo(a,o);e.closePath(),e.fill();const t=le(147);for(let a=0;a<1470;a++)e.clearRect(t(0,1024),t(0,242),t(1,8),t(1,4))})}function pc(e,t){const a=new Ce,o=new ae(4.8),s=new ae(2.3),i=new ae;e.add(a);const f=g0(66,h=>g0(64,b=>Ot(-6.15+h*5.196,b*Math.PI)));s.surface(f,16777215,!1,!1);const u=(h,b,m)=>{const v=(w,k,z,S)=>o.beam(h.clone().addScaledVector(b,w).toArray(),h.clone().addScaledVector(b,k).toArray(),z,S,z,8);v(-.005,.0012,m,c0),v(.0011,.003,m*.76,u1)};function d(h,b,m,v,w){const k=[-.013,.007,.012,.009,.014,m*.86,m,m,m*.81,.013,.009,.011,.006,-.014],z=[-1,-.985,-.928,-.839,-.8,-.715,-.64,.64,.715,.8,.84,.937,.987,1],S=[c0,X0,kt,X0,u1,v,v,v,Fs,X0,kt,X0,c0],T=z.map((R,M)=>g0(60,x=>{const y=x*Math.PI;return Ot(h(y)+R*b,y,k[M])}));if(o.surface(T,R=>S[R],!1,!1,.975),w)for(let R=7;R<=53;R+=2){const M=R*Math.PI/60;for(const x of[-1,1]){const y=h(M)+x*b*.477,g=Ot(y,M,m),A=g.clone().sub(Ot(y,M,0)).normalize();u(g,A,.0092)}}}d(h=>-3.791-.121*Math.sin(h),.087,.029,3289910,!0),d(h=>-2.453+.21*Math.sin(h),.115,.047,7697258,!0),d(()=>-6.096,.052,.019,c0,!1),d(()=>-1.02,.06,.026,c0,!1);const c=g0(18,(h,b)=>g0(48,m=>{const v=m*Math.PI,w=-2.404+.21*Math.sin(v);return Ot(se.lerp(w,-.989,h),v,b===12?.018:.025)}));o.surface(c,(h,b)=>h===11?c0:h===12?u1:b<9||b>38?kt:b===9||b===38?c0:V1,!1,!1);const l=g0(40,h=>{const b=(1-h)*Math.PI;return Ot(-2.453+.21*Math.sin(b),b,-.045)});o.surface([l,l.map(h=>h.clone().add(F(0,0,.065)))],c0,!1,!1);const n=[.046,.008,-.029,-.066].map((h,b)=>g0(46,m=>{const v=(1-m)*Math.PI;return Ot(-2.453+.21*Math.sin(v)-[.087,.102,.082,.054][b],v,h)}));o.surface(n,h=>[kt,X0,c0][h],!1,!1,.965),o.face(l.map(h=>h.clone().add(F(0,0,.061))),3618868);for(const[h,b,m]of[[-.036,.037,c0],[-.078,.014,kt],[-.095,.007,X0]])o.hose(g0(27,v=>{const w=v*Math.PI;return Ot(-2.474+.197*Math.sin(w),w,h).toArray()}),b,m,10,42);for(const h of[-1,1]){o.at(.331*h,1.925,-2.309,[.193,0,-.438*h],()=>{o.barrel(0,0,[[-.091,.037],[-.08,.047],[-.031,.049],[-.021,.066],[.081,.075]],x=>x===0?kt:x===2?X0:u1,14,!0);for(const x of[-.054,.054])o.tube(x,0,-.024,.007,.014,Fs,8)});const b=g0(12,x=>[h*(.49+.13*x),1.789-.111*x,-2.41+.141*x]);o.hose(b,.016,c0,8,14);for(let x=0;x<4;x++){const[y,g,A]=b[1+x*3];o.tube(y,g,A-.01,.011,.015,x===1?kt:u1,10)}const m=x=>h>0?x:Math.PI-x,v=x=>.252+.039*Sr(x,-5.95,-4.08)+.083*Sr(x,-3.65,-2.18),w=(x,y,g)=>Ot(x,m(v(x)+y),g),k=[[-.455,-.038],[-.377,.034],[-.23,.079],[-.13,.083],[-.082,.079],[-.078,.076],[-.073,.083],[-.031,.078],[.004,.063],[.018,.038],[.025,.032],[.028,.021],[.04,.018],[.047,.008],[.049,-.014]],z=[kt,Fs,V1,V1,c0,c0,V1,V1,u1,c0,kt,X0,c0,X0],S=g0(62,x=>{const y=-6.087+x*5.088,g=k.map(([A,C])=>w(y,A,C));return h>0?g:g.reverse()});o.surface(S,(x,y)=>z[h>0?y:z.length-1-y],!1,!1,.982);for(let x=0;x<48;x++){const y=-5.657+x*.09,g=w(y,-.043,.081),A=F(h,.285,0).normalize();u(g,A,.0074)}const T=(x,y,g,A,C,D)=>{const q=g0(6,U=>{const L=x+(y-x)*U,j=g0(3,N=>w(L,g+(A-g)*N,C));return h>0?j:j.reverse()});o.surface(q,D,!1,!1)};T(-2.991,-2.763,-.182,-.098,.085,c0),T(-2.98,-2.774,-.176,-.104,.087,kt),T(-2.95,-2.787,-.163,-.117,.091,X0),T(-2.942,-2.812,-.15,-.123,.095,13208630);const R=h<0?-3.508:-2.74,M=g0(12,x=>g0(5,y=>w(R+x*.49,-.181+.081*(h>0?y:1-y),.087)));i.surface(M,16777215,!1,!1,.9,(x,y)=>[h<0?x/12:1-x/12,h<0?1-y/5:y/5])}const r=g0(29,h=>g0(38,b=>{const m=1-2*b,v=1-m*m,w=-5.978+1.741*h+.097*(1-v)*h,k=.494+.247*h,z=.466+.605*h+h*v*.094-(1-v)*(.031+.206*h),S=.011*Math.sin(17*b+3*h)*Math.sin(38*b-7*h)+.008*Math.sin(61*b+1.73*h);return F(k*m,z+Math.sin(Math.PI*h)*(S-.053),w)}));o.surface(r,(h,b)=>h===3||b===5||b===32?4671040:2566185,!1,!1);for(let h of[6,31,19])o.hose(r.map(b=>b[h].toArray()),.009,X0,6,29);for(const h of[-1,1])o.at(.39*h,.866,-4.759,[-.304,.115*h,-.146*h],()=>{o.box(0,0,0,.219,.031,.319,c0),o.box(0,.019,0,.188,.011,.296,X0);for(let b=0;b<11;b++)o.box(0,.026,-.125+b*.025,.17,.007,.009,6710627,[-.259,0,0])});o.mesh(a,t.rubber),i.mesh(a,t.label(hc(),!0),!1);const p=s.mesh(a,t.glass,!1);return p.renderOrder=80,{canopy:a,windshield:p}}function mc(e,t){const a=[],o=[],s=[],i=[],f=[],u=[],d=F(0,0,1);function c(h,b,m,v,w,k,z,S,T){const R=F(v,w,k).normalize(),M=new pe().setFromUnitVectors(d,R);e.at(h,b,m,M,()=>{e.barrel(0,0,[[-.19,.113],[-.071,.151],[-.022,.14],[.006,.116],[.006,.084],[-.041,.073]],y=>[8881012,5592150,10457974,3223858,1119516][y],14),e.tube(0,0,-.04,.078,.009,1513241,12)});const x=a.length/3;for(const[y,g]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(h,b,m),o.push(...R.toArray()),s.push(y,g),f.push(0);i.push(x,x+1,x+2,x,x+2,x+3),u.push({kind:z,s:S,lever:T})}for(const h of[-1,1])c(8.87*h,-.293,2.77,.15*h,1,0,"lift",1,h),c(8.87*h,-.931,2.77,.15*h,-1,0,"lift",-1,h),c(9.181*h,-.562,3.197,h,0,.066,"yaw",h,1),c(h*1.323,.325,-5.96,h,.14,-.28,"yaw",h,-1),c(h*.576,.341,-6.381,0,1,-.043,"pitch",1,-1),c(h*.576,-.518,-6.381,0,-1,-.043,"pitch",-1,-1),c(h*3.458,.798,2.02,0,1,0,"pitch",1,1),c(h*3.458,-.658,2.02,0,-1,0,"pitch",-1,1),c(h*2.216,.824,-3.935,h*.53,.27,-1,"retro",h,0);const l=new R0,n=new Ae(f,1).setUsage(T0);l.setAttribute("position",new Ae(a,3)),l.setAttribute("axis",new Ae(o,3)),l.setAttribute("uv",new Ae(s,2)),l.setAttribute("force",n),l.setIndex(i);const r=new we({transparent:!0,depthWrite:!1,blending:gt,side:wt,vertexShader:`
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
    }`}),p=new Be(l,r);return p.frustumCulled=!1,t.add(p),(h,b)=>{let m=!1;const v=h.angular,w=h.vector;for(let k=0;k<u.length;k++){const{kind:z,s:S,lever:T}=u[k],R=z==="lift"?-S*(w.y+v.z*T):z==="pitch"?-S*(w.y-v.x*T):z==="yaw"?-S*(w.x+v.y*T):w.z*2.3,M=se.clamp(R-.041,0,1)*(.911+.086*Math.sin(61*b+k));M>.001&&(m=!0),n.array.fill(M,k*4,k*4+4)}p.visible=m,m&&(n.needsUpdate=!0)}}const h0=15065039,x0=11183774,Re=2632497,m0=1119516,ye=6382955,M0=11184284,Yt=11940887,Ar=14701092,Qo=15114310,xc=10844232;function vc(e){return Nt(512,256,t=>{t.fillStyle="white",t.font="900 232px Helvetica Neue, Arial, sans-serif",t.fillText(e,5,209,370);for(let o=0;o<3;o++)t.fillRect(342+o*32,55,13,153);t.clearRect(0,112,470,9);const a=le(6);for(let o=0;o<1600;o++)t.clearRect(a(0,512),a(0,240),a(1,5),a(1,4))})}const bn=e=>-4.77+.963*(e-1.901)+.069*Math.pow(e-5.5,2),Ri=e=>2.675+.143*e+.38*Math.sin((e-1)*.58),bc=e=>-.096*(e-3)+.088*Math.max(0,e-7.2)**2;function g1(e,t,a=1){const o=se.clamp((t-bn(e))/(Ri(e)-bn(e)),0,1),s=1.07-.072*e,i=(.026+1.56*Math.sqrt(o)*(1-o)+o*.052)*s;return bc(e)+.15*s*Math.sin(o*Math.PI)+i*a*.61-.213*s}function gc(e,t,a,o,s,i,f){const u=le(417+e),d=(k,z,S=0)=>{const T=n(k,z);return[e*k,T+S,z]},c=bn,l=Ri,n=g1,r=[0,.012,.055,.144,.3,.56,.76,.933,1],p=[1.356,1.99,2.79,3.18,3.76,4.3,4.95,5.112,5.26,5.98,6.44,6.51,6.7,7.22,7.89,8.31,8.82,9.015],h=[Re,x0,h0,h0,h0,h0,x0,h0,Yt,Yt,h0,Ar,h0,h0,h0,x0,Re],b=p.map(k=>{const z=(M,x)=>{const y=se.lerp(c(k),l(k),M);return F(e*k,n(k,y,x),y)},S=r.map(M=>z(M,1)),T=r.slice().reverse().map(M=>z(M,-1)),R=S.concat(T);return e>0?R:R.reverse()});t.surface(b,(k,z)=>{if(z<0||z===8||z===17)return m0;const S=Math.min(z,16-z);return S===0?Re:S===1?k%5===0?Qo:ye:S===7&&k%3===0?ye:h[k]});const m=[3.61,4.55,5.23,6.51,7.71,8.68];for(let k=0;k<m.length-1;k++){const z=m[k]+.021,S=m[k+1]-.023,T=[z,z+.046,S-.068,S].map((x,y)=>{const g=l(x)+.038,A=n(x,g)-.046,C=.958-.071*(x-4)+(k===2?.26:0)+(y===3?-.12:0),D=[[0,.049],[.099,.117],[.28,.09],[.87,-.024],[1,-.066],[1,-.114],[.26,-.108],[0,-.031]];return(e<0?D.reverse():D).map(([q,U])=>F(e*x,A+U-.077*q,g+q*C))});t.surface(T,(x,y)=>y===4||y===-1?m0:x===1?k===2?Yt:k===4?ye:x0:Re);const R=z+.081,M=l(R);a.beam(d(R,M-.74,.062),d(R,M+.53,-.038),.127,m0,.086),a.beam(d(R,M-.54,.111),d(R,M+.193,.014),.088,M0,.07,8),a.beam(d(R,M-.48,.112),d(R,M-.12,.059),.121,ye,.08,8);for(let x=0;x<6;x++){const y=S-.15-.058*x;a.beam(d(y,l(y)-.213,.028),d(y,l(y)-.074,.024),.035,x===0?M0:m0,.027)}}for(let k=3;k<p.length-1;k++){const z=p[k],S=c(z);for(const x of[.064,.32,.778]){const y=se.lerp(S,l(z),x);a.beam(d(z,y-.066,.02),d(z,y+.029,.024),.039,m0,.02)}if(p[k+1]-z<.21)continue;const T=p[k+1]-.01,R=x=>d(x,c(x)+.026*(l(x)-c(x)),.012);a.beam(R(z+.011),R(T),.067,k===9?Ar:M0,.037);const M=R(z+.112);a.tube(M[0],M[1]+.021,M[2]+.012,.029,.032,m0,6,[Math.PI/2,0,0])}for(let k=0;k<2;k++){const z=3.815+k*.649,S=-.431+.45*k,T=n(z,S);K0(a,t)(e*z,T,S,[.052,0,-e*.135],()=>{t.fair([[-1.21,.07,-.22,.017],[-.792,.282,-.184,.107],[.77,.28,-.178,.088],[1.25,.105,-.22,-.017]],m0,.55,12,1);for(let R=0;R<13;R++)a.box(0,.129-R*.003,-.645+.107*R,.477,.046,.054,R%4?ye:x0,[.51,0,0]);for(const R of[-1,1])a.tube(R*.245,.079,0,.031,1.47,k===0?ye:M0,7)})}for(let k=0;k<3;k++){const z=4.87+k*.08,S=Array.from({length:7},(T,R)=>d(z,-.68+R*.61,.033));a.hose(S,k===1?.027:.034,k===1?Qo:ye,6,7)}for(let k=0;k<24;k++){const z=u(3.56,8.4),S=se.lerp(c(z),l(z),u(.19,.87));a.beam(d(z,S,.009),d(z,S+u(.061,.27),.012),u(.012,.067),u()>.51?Re:x0,.013)}const v=8.85*e,w=n(8.85,2.67)-.086;t.fair([[-.091,.046,w-.111,w+.034,0,v-e*.16],[1.86,.219,w-.275,w+.193,0,v-e*.053],[2.735,.328,w-.312,w+.321,0,v],[3.541,.32,w-.252,w+.302,0,v],[4.286,.189,w-.078,w+.22,0,v],[4.494,.126,w-.04,w+.167,0,v]],(k,z)=>k===0?x0:k===2&&z===2?Yt:k===3?Re:ye,.86,20),a.tube(v-e*.141,w-.037,.422,.062,2.693,Re),a.tube(v-e*.141,w-.037,-.931,.079,.279,M0),a.tube(v-e*.141,w-.037,-1.52,.029,1.19,ye,8);for(let k=0;k<4;k++)a.tube(v,w+.065,4.018+k*.116,.224-k*.022,.074,m0,12);if(o.tube(v,w+.065,4.503,.066,.027,ne(e<0?16723211:4781505,5),12),o.box(v+e*.306,w+.08,3.063,.047,.044,.293,ne(e<0?16724231:5828294,3)),e>0){const k=new ae,z=6.798,S=1.46;for(let T=0;T<8;T++)for(let R=0;R<5;R++){const M=[[R/5,T/8],[(R+1)/5,T/8],[(R+1)/5,(T+1)/8],[R/5,(T+1)/8]];k.face(M.map(([x,y])=>F(...d(z+S*x,2.883-y*.767,.018))),m0,M)}k.mesh(s,i.label(f,!0),!1)}else for(let k=0;k<3;k++){const z=7.08+.294*k;for(let S=0;S<7;S++)a.beam(d(z+.042*S,1.99+.12*S,.012),d(z+.042*S+.042,2.115+.12*S,.012),.146,m0,.014)}t.fair([[-2.15,.079,-.03,.23,0,3.11*e],[-.139,.35,-.089,.69,0,3.25*e],[1.687,.385,-.194,.795,0,3.448*e],[3.752,.202,-.211,.57,0,3.69*e],[4.439,.078,-.178,.069,0,3.819*e]],(k,z)=>z===2?x0:z===4?ye:h0,.78,16),K0(t,a,o)(3.411*e,.358,1.267,[0,0,-e*.578],()=>{const k=[[-.139,-1.406,3.93,.164],[.48,-.884,3.52,.151],[1.461,.378,2.712,.114],[1.558,.509,2.614,.109],[2.18,1.291,2.11,.081],[2.596,1.897,1.643,.074],[2.737,2.161,1.314,.061],[2.773,2.229,1.24,.049]],z=k.map(([S,T,R,M])=>[[0,0],[-.77,.036],[-1,.245],[-.871,.74],[-.16,1],[.16,1],[.871,.74],[1,.245],[.77,.036]].map(([x,y])=>F(x*M,S,T+y*R)));t.surface(z,(S,T)=>T===4||T===0||T===8?Re:T===3||T===5?ye:[ye,h0,Re,Yt,h0,x0,m0][S]);for(let S=0;S<k.length-1;S++)for(const T of[-1,1]){const R=([M,x,y,g])=>[T*g*.86,M,x+y*.731];a.beam(R(k[S]),R(k[S+1]),.029,Re)}a.tube(0,2.762,2.937,.055,1.28,ye,8),o.tube(0,2.762,3.598,.047,.062,ne(16731931,5),8)})}function yc(e,t,a,o){const s=K0(t,a,o);s(2.12*e,.322,0,[0,0,0],()=>{a.barrel(0,0,[[-5.75,.126],[-3.7,.64],[-2.53,.798],[1.84,.937],[3.97,.932]],Re,24),t.fair([[-6.61,.072,.01,.234,.27,-e*.75],[-4.07,.57,-.412,.618,.42,-e*.31],[-2.66,.821,-.622,.856,.32,-e*.103],[-1.8,.82,-.637,.91,.27,0]],(i,f)=>f===2?h0:f===4||f===0?Yt:x0),a.barrel(0,0,[[-2.19,.86],[-1.67,.986],[.09,1.021]],(i,f)=>f%4===1?ye:Re,24);for(let i=0;i<12;i++){const f=i*Z/12;s(0,0,0,[0,0,f],()=>{a.tube(0,.981,-.907,.071,1.66,i%3?M0:ye,8),a.box(.17,.968,-.773,.083,.083,1.4,ye)})}for(let i=0;i<6;i++)a.barrel(0,0,[[-1.69+i*.292,1.044],[-1.631+i*.292,1.044]],i%2?ye:Re,24,!1);t.barrel(0,0,[[-.03,1.025],[.168,1.122],[.643,1.122],[.666,1.111],[.92,1.11],[.94,1.09],[2.254,1.08],[2.39,.987]],(i,f)=>i===1||i===3?Yt:i<0||f<0?Re:f%6===0?x0:h0,24);for(let i=0;i<8;i++)s(0,0,0,[0,0,Z*i/8],()=>{a.box(0,1.087,1.522,.067,.043,1.43,ye),a.box(.166,1.054,1.986,.11,.078,.4,m0)});a.barrel(0,0,[[2.39,1],[2.48,1.095],[2.66,1.091],[2.752,.94],[3.29,.91],[3.66,.938],[3.81,1.053],[4.052,1.087],[4.174,1.046],[4.22,.918],[4.189,.799]],(i,f)=>[M0,ye,Re,m0,Re,ye,f%4?ye:x0,M0,ye,m0][i],32);for(let i=0;i<20;i++)s(0,0,0,[0,0,Z*i/20],()=>{a.box(0,.971,3.219,.143,.147,1.173,i%3?Re:x0,[0,0,-.1]),a.tube(.073,1.023,3.213,.036,1.103,i%4?M0:Qo,7),a.box(.043,1.051,3.913,.167,.088,.34,i%4?ye:h0),a.box(-.039,1.084,2.556,.087,.067,.142,M0),i%3===0&&a.hose([[-.02,1.05,2.611],[-.12,1.09,2.825],[-.17,1.025,3.371],[-.067,1.112,3.71],[0,1.056,3.87]],.039,i%2?9723951:ye,6,8),i%2===0&&o.box(.181,.946,3.521,.029,.034,.232,ne(16746300,2.31))});for(let i=0;i<3;i++)a.tube(0,0,2.934+i*.249,.973,.043,i===2?M0:ye,28)})}function wc(e,t,a){const o=new Ce;o.position.set(2.12*a,.322,4.026),e.add(o);const s=new ae(2.89),i=new ae;s.barrel(0,0,[[-.13,.922],[.441,.948],[1.083,.804],[1.108,.739],[.746,.625]],Re,40);for(let f=0;f<20;f++){const u=f*Z/20;s.at(0,0,0,[0,0,u],()=>{const d=[[0,.987,.147],[.269,1.052,.161],[.582,.963,.144],[1.018,.861,.119],[1.14,.814,.09]].map(([c,l,n])=>[F(n,l-.054,c),F(n-.014,l,c),F(0,l+.026,c),F(-n+.014,l,c),F(-n,l-.054,c),F(-n,l-.114,c),F(n,l-.114,c)]);s.skin(d,(c,l)=>l===1||l===2?c===3?9995113:f%4?5066838:7763577:l===-1?M0:Re),s.box(.083,.995,.283,.055,.097,.172,M0),s.beam([-.02,1.035,.28],[-.02,.913,.918],.041,f%3?ye:12948830,.04,6)})}return Xa(i,0,0,1.105,.756,.676,!0),s.mesh(o,t.bell),i.mesh(o,t.arc,!1),o}function Mc(e,t,a,o,s,i){const f=Nt(128,128,d=>{const c=d.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,"white"),c.addColorStop(.24,"#ffffff90"),c.addColorStop(.52,"#ffffff24"),c.addColorStop(1,"#ffffff00"),d.fillStyle=c,d.fillRect(0,0,128,128)}),u=new Kl(new Gl({map:f,color:i,blending:gt,depthWrite:!1}));return u.position.set(t,a,o),u.scale.set(s,s,1),e.add(u),u}function kc(e,t){const a=new ae(6.4),o=new ae(4.3),s=new ae,i=vc("07");a.fair([[-10.22,.18,-.29,-.083,.22],[-8.74,.54,-.398,.184],[-6.12,.986,-.586,.423],[-3.6,1.26,-.77,.628],[-1.63,1.366,-.872,.776],[1.19,1.34,-.957,.785],[3.396,1.24,-.767,.526],[4.67,.941,-.542,.305],[4.91,.74,-.41,.2]],(n,r)=>(n===2||n===3)&&r===2?null:n===0?Re:r===4||r===0?Yt:r===2?h0:r===6?ye:x0),a.box(0,.118,-3.73,1.83,.176,4.67,m0);for(const n of[-1,1])a.fair([[-6.132,.067,.187,.449,0,n*.541],[-4.711,.185,.222,.61,0,n*.693],[-3.517,.223,.224,.662,0,n*.805],[-1.614,.298,.24,.782,0,n*.814]],x0,.62,12);a.box(0,.449,-1.755,1.656,.577,.287,Re),a.fair([[-2.13,.829,.36,1.21],[-.36,.846,.532,1.314],[.76,.72,.511,1.01],[2.52,.588,.34,.844],[4.04,.476,.247,.53]],(n,r)=>r===2?h0:r%2?x0:Re),a.fair([[-9.31,.074,.067,.083],[-6.09,.162,.415,.488],[-5.5,.18,.453,.541]],Yt);for(let n=0;n<14;n++){const r=n/14;o.box(0,1.063-.242*r,1.012+1.81*r,.73-.14*r,.058,.093,n%4?Re:ye,[.31,0,0])}const f=[],u=[];for(const n of[-1,1]){gc(n,a,o,s,e,t,i),yc(n,a,o,s);const r=wc(e,t,n);u.push(r),f.push(Mc(r,0,0,1.2,3.55,4954349));for(let p=0;p<7;p++){const h=2.69+p*.209,b=.826-(h-2.69)*.19;o.box(.512*n,b,h,.173,.066,.097,p%3===1?M0:Re,[.19,0,0]),o.box(.376*n,b+.018,h,.021,.059,.202,ye,[.19,0,0])}for(let p=0;p<4;p++){const h=(.664+.079*p)*n;o.beam([h,1.019,-1.32],[h,.843,2.93],.043,p===2?Qo:Re,.052,7),o.beam([h,.843,2.93],[h,.337,4.01],.043,p===2?Qo:ye,.052,7)}o.box(.414*n,-.14,4.731,.744,.453,.6,m0);for(let p=0;p<4;p++)s.box((.194+p*.147)*n,-.131,5.04,.078,.144,.024,ne(16761982,p===0?1.7:.52));for(let p=0;p<3;p++){const h=.82+p*.127;o.tube(h*n,.907-p*.083,1.522,.063,3.929,p===1?Qo:ye,8);for(let b=0;b<5;b++)o.tube(h*n,.907-p*.083,.133+b*.687,.089,.153,Re,8)}o.tube(.954*n,.412,-5.05,.091,2.81,ye),o.tube(.954*n,.412,-6.73,.054,1.5,Re,8);for(let p=0;p<3;p++)o.box(n*.938,.52,-5.67+p*.22,.216,.12,.095,M0)}for(const n of[-1,1]){const r=n===1?0:.149;for(let p=0;p<(n===1?3:2);p++){const h=.029*p;o.hose([[n*.814,.756+h,-.026],[n*1.038,.944+h,.602],[n*1.072,1.046+h,1.161+r],[n*1.199,.901+h,1.981],[n*.946,.802+h,2.813],[n*.684,.678+h,3.274],[n*.516,.504+h,3.94]],.027,p===0?xc:p===1?Re:ye,6,15)}for(const p of[1.12,1.82,2.88,3.07])o.box(n*(p>2?.834:1.054),p>2?.86:1.04,p,.198,.08,.05,x0,[.17,0,n*.17]);for(let p=0;p<4;p++){const h=1.16+p*.235,b=n*(2.21+p*.023);o.box(b,1.422-.009*p,h,.094,.037,.151,p===2?Qo:m0,[0,0,-.11*n]),o.box(b,1.443-.009*p,h+.045,.06,.013,.036,M0)}}const{canopy:d,windshield:c}=pc(e,t),l=mc(o,e);return a.mesh(e,t.enamel),o.mesh(e,t.iron),s.mesh(e,t.lights,!1),{canopy:d,windshield:c,jets:f,outlets:u,verniers:l}}const zc=F();function Sc(e){const t=e.getAttribute("position"),a=e.index.array,o=Array.from({length:9},()=>({bounds:new li,indices:[]})),s=F();for(let i=0;i<a.length;i+=3){const f=a[i],u=a[i+1],d=a[i+2],c=t.getZ(f),l=t.getZ(u),n=t.getZ(d),p=Math.max(c,l,n)-Math.min(c,l,n)>530?8:Math.max(0,Math.min(7,Math.floor(((c+l+n)/3+2620)/655))),{bounds:h,indices:b}=o[p];b.push(f,u,d),h.expandByPoint(s.fromBufferAttribute(t,f)),h.expandByPoint(s.fromBufferAttribute(t,u)),h.expandByPoint(s.fromBufferAttribute(t,d))}return o.filter(i=>i.indices.length).map(({bounds:i,indices:f})=>{const u=new R0;for(const d of Object.keys(e.attributes))u.setAttribute(d,e.attributes[d]);return u.setIndex(f),u.boundingBox=i,u.boundingSphere=i.getBoundingSphere(new ms),u})}function Ac(e,t){const a=e.attributes.position,o=e.index.array,s=[],i=new Ve,f=new Ve,u=new Ve;for(let c=0;c<o.length;c+=3)i.fromBufferAttribute(a,o[c]),f.fromBufferAttribute(a,o[c+1]).sub(i),u.fromBufferAttribute(a,o[c+2]).sub(i),f.cross(u).lengthSq()>t*t*4&&s.push(o[c],o[c+1],o[c+2]);const d=new R0;for(const c of Object.keys(e.attributes))d.setAttribute(c,e.attributes[c]);return d.setIndex(s),d}function Tc(e){const t=new DataView(e),a=new jn,o={};let s=0;for(const i of ac()){const{type:f,side:u,fine:d}=i,c=sc(i,a),l=t.getUint32(s,!0);if(l!==c.attributes.position.count)throw Error("Rebake defense lighting for "+f);s+=4,c.setAttribute("access",new T1(new Uint8Array(e,s,l),1,!0)),s+=l,oa(f)&&(c.setAttribute("returnLight",new T1(new Uint8Array(e,s,l*3),3,!0)),s+=3*l);const n=o[f+u]??={type:f,side:u};n[d?"near":"far"]=c,d&&oa(f)&&(n.shell=wl(c))}return o}function Rc(e,t,a,o,s,i,f,u,d){const c=Array.from({length:6},()=>new i1),l=Math.min(o.shadowSize,2048),n=new Map,r=an(l,3270,13900,s),p={...a.shared,altitude:d.altitude,planetUp:d.planetUp,bursts:{value:c},silhouette:{value:r.map},fleetLight:{value:new ke},pitch:{value:1/l},shadowPixel:{value:2.91}},h=Ml(t,s,e,f,p),b=wa(p,!0),m=wa(p),v=wa(p,!1,!0),w=new Ce;e.add(w);const k=new ae(5);for(const W of[-1,1])k0(k,0,W*4.45,0,1.41,1.21);for(let W=0;W<k.p.length;W+=3){const X=Math.abs(k.p[W]),J=k.p[W+2];k.p[W+1]+=g1(X,J)+.032,zc.set(-(g1(X+.01,J)-g1(X-.01,J))*50*Math.sign(k.p[W]),1,-(g1(X,J+.01)-g1(X,J-.01))*50).normalize().toArray(k.n,W)}const z=k.mesh(u,m,!1),S=new Co(tc(m),m,6);S.frustumCulled=!1,S.instanceMatrix.setUsage(T0),w.add(S);const T=[S],R={},M={};for(const[W,X]of Object.entries(i)){const J={carrier:386,frigate:80,interceptor:.83,heavy:.83,jet:.83}[X.type];if(!J)continue;const oe=Ac(X.far,J),re=new Co(oe,oa(X.type)?b:m,oa(X.type)?48:768);re.frustumCulled=!1,re.instanceMatrix.setUsage(T0),M[W]=re,T.push(re),w.add(re)}let x=0;for(const[W,X]of Object.entries(i)){if(oa(X.type))continue;const J=[],oe=["mount","battery"].includes(X.type);for(const re of oe?[!0]:[!1,!0]){const _=re?X.near:X.far,H=new Co(_,oe||!re?m:v,512);re&&!oe&&(h.add(H),H.userData.tile=x++),H.instanceMatrix.setUsage(T0),H.frustumCulled=!1,w.add(H),J.push(H),T.push(H)}R[W]=J}const y=[];for(let W=0;W<12;W++)for(const X of[-1,1])if(Mi(X,W))for(const J of[-1,1])y.push(new ke().makeRotationY(X*1.41).setPosition(X*111,-9.35,wi(W)+J*12));const g=new ke,A=[],C=new ke,D=F(1,1,1),q=F(),U=F(),L=kl(),j=zl(e,a.noise.value,[],d.cumulus,t),N=nc(e,a.noise.value,m),B=dc(e,d),P=[];function V(W){const X=W.type+W.side,J=i[X];let oe=b;if(W.giant||W.type==="special"&&!W.convoy){const ee=X+":"+W.q.toArray().join(",");let te=n.get(ee);if(!te){const Je=W.type==="carrier"?2750:W.type==="frigate"?713:W.radius,l0=Math.min(l,W.type==="carrier"?2048:W.type==="frigate"?1536:1024),b0=an(l0,Je,5*Je,s),He=new Be(J.near,b);He.castShadow=!0;const Ke=new Ce;Ke.add(He),b0.draw(t,Ke,F(),f.clone().applyQuaternion(W.inv)),te={map:b0,res:l0,width:Je},n.set(ee,te)}const{map:ue,res:Te,width:Ze}=te;oe=wa({...p,silhouette:{value:ue.map},fleetLight:{value:new ke},formationDepth:p.silhouette,formationLight:p.fleetLight,formationPitch:p.pitch,pitch:{value:1/Te},shadowPixel:{value:1.87*Ze/Te}},!0),W.type==="carrier"&&(oe.defines.CARRIER_BAY=1),oe.defines.FORMATION=1,oe.userData.shadow=ue.matrix}const re=new Ce,_=new Ce,H=W.type==="carrier"?J.sections??=Sc(J.near):[J.near];for(const ee of H){const te=new Be(ee,oe);te.castShadow=!0,_.add(te)}const G=new Be(J.far??J.near,oe);G.castShadow=!0,re.add(_,G),w.add(re),P.push({m:re,a:W,fine:_,coarse:G,material:oe})}function E(){for(const{m:W,material:X}of P)w.remove(W),X!==b&&X.dispose();P.length=0}const I=new Ce,O=[];function $(W){let X=0;for(const{a:J,coarse:oe}of P){if(J.death||W.distanceToSquared(J.p)>(J.radius+5310)**2)continue;let re=O[X++];re||(re=new Be(oe.geometry,b),O.push(re),re.castShadow=!0,I.add(re)),re.geometry=oe.geometry,re.position.copy(J.p),re.quaternion.copy(J.q),re.visible=!0}for(;X<O.length;X++)O[X].visible=!1;r.draw(t,I,W,f)}const K=F(1e5,0,0);let Y=-1;function Q(W,X){z.visible=!0;const J=W.pilot.p;for(;P.length<W.vessels.length;)V(W.vessels[P.length]);L.set(X,e);for(const _ of T)_.count=0;const oe=Math.max(1,X.projectionMatrix.elements[5]*.44);for(const{m:_,a:H,fine:G,coarse:ee,material:te}of P){const ue=J.distanceTo(H.p);if(_.visible=(!H.death||H.breaking)&&ue<(H.giant?79e3:24e3),H.giant&&_.visible&&ue>(H.type==="carrier"?15400:9100)*oe){_.visible=!1;const Ze=M[H.type+H.side];L.visible(H.p,H.radius)&&Ze.setMatrixAt(Ze.count++,C.compose(H.p,H.q,D))}if(!_.visible)continue;const Te=H.type==="carrier"?4050:H.type==="frigate"?2200:1550;if(G.visible=ue<Te,ee.visible=!G.visible,_.position.copy(H.p),_.quaternion.copy(H.q),_.updateWorldMatrix(!0,!1),G.visible&&H.type==="carrier"&&ue<3200){const Ze=R["interceptor"+H.side][0];for(const Je of y)g.multiplyMatrices(_.matrix,Je),U.setFromMatrixPosition(g),J.distanceToSquared(U)<620**2&&L.visible(U,14)&&Ze.setMatrixAt(Ze.count++,g)}te.userData.shadow&&te.uniforms.fleetLight.value.copy(_.matrixWorld).invert().premultiply(te.userData.shadow)}(Math.abs(W.time-Y)>.23||K.distanceToSquared(J)>365**2)&&(Y=W.time,$(K.copy(J))),p.fleetLight.value.copy(e.matrixWorld).invert().premultiply(r.matrix),h.begin();const re=Math.min(542,148*X.projectionMatrix.elements[5])**2;for(const _ of W.units){if(_===W.pilot||!xe(_)||!_.airborne&&_.type!=="battery")continue;const H=J.distanceToSquared(_.p);if(H>12500**2||!L.visible(_.p,_.radius+3))continue;if(_.airborne&&H>(1790*oe)**2){const te=M[_.type+_.side];te.setMatrixAt(te.count++,C.compose(_.p,_.q,D));continue}const G=!!_.airborne&&H<re,ee=R[_.type+_.side][Number(G)];if(G&&h.assign(_,ee.count,ee.userData.tile),ee.setMatrixAt(ee.count++,C.compose(_.p,_.q,D)),_.takeoff!=null&&H<1510**2){const te=1-se.smoothstep(W.time-_.takeoff,6.63,8.35);te>0&&S.setMatrixAt(S.count++,C.compose(_.p,_.q,q.set(1,te,1)))}}for(const _ of W.guns){if(_.parent.death||J.distanceToSquared(_.p)>5200**2||!L.visible(_.p,65))continue;const H=R["mount"+_.parent.side][0];H.setMatrixAt(H.count++,C.compose(_.p,_.q,q.setScalar(_.scale)))}for(const _ of T)_.visible=_.count>0,_.count&&(_.instanceMatrix.clearUpdateRanges(),_.instanceMatrix.addUpdateRange(0,_.count*16),_.instanceMatrix.needsUpdate=!0);h.draw(),A.length=0;for(const _ of W.blasts)_.live&&(_.energy=_.size*_.size*Math.exp(-4*_.age/_.ttl),_.power=_.energy/(100+_.p.distanceToSquared(J)),A.push(_));A.sort((_,H)=>H.power-_.power);for(let _=0;_<6;_++){const H=A[_];if(!H){c[_].w=0;continue}U.copy(H.p).applyMatrix4(e.matrixWorld),c[_].set(U.x,U.y,U.z,H.energy*1.61)}a.shared.flashLight.value.copy(c[0]),a.shared.occlusion.value=Sl(W,f)?.052:1,U.set(W.fired%2?-5:5,.43,-3.11).applyQuaternion(W.pilot.q).applyQuaternion(e.quaternion),a.shared.ionLight.value.set(U.x,U.y,U.z,W.flash*136),j(W,X),B(W),N(W)}return{reset:E,update:Q,badge:z}}const{min:gn,max:To,cos:Gn,sin:Ci}=Math,{lerp:t1,smoothstep:o1,clamp:aa}=se,co=F(),Da=F(),Cc=F(),Pc=F(),Dc=F(),Ec=F(),yn=F(),qc=new pe,Tr=new pe,Ea=e=>Math.atan2(Ci(e),Gn(e));function Qn(e){const t=z0/(z0+Math.max(0,e));return 9.81*t*t}function ns(e,t=0){return t1(1,.29+.71*o1(e,46,154),t)*gn(.865,(113-t*24)/To(1,e))}function jc(e){return t1(212,318,o1(e,700,17200))}function Pi(e,t,a,o,s,i,f,u,d,c=0,l=1){const n=e.length(),r=Qn(o),p=e.dot(t),h=yn.copy(e);n>.5?h.divideScalar(n):h.copy(t);const b=aa(t.dot(h),-1,1),m=o1(n,50,154),v=u*t1(.965,m*To(0,Gn(c)),d),w=(121-22*d)*l,k=(27+19*f)*l,z=s*To(0,b)-n,S=f<0?74:36,T=Cc.copy(t).addScaledVector(h,-b);b<0&&T.lengthSq()<.001&&T.crossVectors(a,h),T.multiplyScalar(To(72,n)*t1(2.6,3.14,d)).clampLength(0,w);const R=Dc.copy(a).addScaledVector(h,-a.dot(h));T.addScaledVector(R,r*v).clampLength(0,w);const M=aa(z*.91,-S,k);s>0&&p<0&&n<2&&T.addScaledVector(t,18),e.addScaledVector(T,i).addScaledVector(h,M*i).addScaledVector(a,-r*i)}function Fc(e,t,a,o,s=0){e.multiplyScalar(1/(1+105e-6*s*e.length()*o)),e.addScaledVector(t,-Qn(a)*o)}function Lc(e,t,a){const{orientation:o,velocity:s,spin:i}=e,f=o1(e.air,.058,.28),u=s.length(),d=Al(e,a,t),c=Number(a.boost&&!e.airbrake&&!e.drifting&&!a.brake);e.jolt*=Math.exp(-5*t),e.kick=e.kick*Math.exp(-4.8*t)+To(0,c-e.boost)*t*4.5,e.boost+=(c-e.boost)*O0(c?2.5:3.5,t),co.copy(e.up).applyQuaternion(Tr.copy(o).invert());const l=o1(Math.hypot(co.x,co.y),.12,.63),n=Ea(e.bank+l*Ea(Math.atan2(co.x,co.y)-e.bank)),r=Gn(n),p=Ci(n),h=aa(a.yaw*1.46-a.x*.15,-1.26,1.26),b=ns(u,f),m=b*(a.mouse?1.32:1),v=a.pitch*m,w=(p*.9*o1(u,58,178)+a.yaw*.15)*b,k=e.drifting?.92:m,z=t1((r*a.pitch+p*a.yaw)*k,v+p*w,f),S=t1((r*a.yaw-p*a.pitch)*k,r*w-a.x*b*.39,f),T=a.roll?a.roll*1.95:aa(Ea(h-n)*3.6,-1.65,1.65),R=Math.hypot(z,S),M=e.drifting?.98:b,x=M/To(M,R);Da.set(z*x,S*x,T),e.angular.subVectors(Da,i).clampScalar(-1,1);const y=O0(Math.hypot(a.pitch,a.yaw)<.02?14.5:6.4,t);i.x+=(Da.x-i.x)*y,i.y+=(Da.y-i.y)*y,i.z+=(T-i.z)*O0(6.8,t);const g=i.length();g>1e-6&&o.multiply(qc.setFromAxisAngle(yn.copy(i).divideScalar(g),g*t)).normalize(),e.bank=Ea(n+i.z*t);const A=Pc.set(0,0,-1).applyQuaternion(o),C=jc(e.altitude),D=t1(d,1.5,e.boost),q=a.brake?0:e.airbrake?gn(d,.4)*C:D*C;e.drifting||!a.brake&&!e.airbrake&&D<=.001&&!a.x&&!a.y?Fc(s,e.up,e.altitude,t,f):(!e.jet&&(a.x||a.y)&&A.set(a.x*72,a.y*72,-To(q,20)).normalize().applyQuaternion(o),Pi(s,A,e.up,e.altitude,q,t,a.brake||e.airbrake?-1:e.boost,1,f,n)),e.position.addScaledVector(s,t),e.world.contact(e);const U=s.length();e.drag=To(0,(u-U)/t);const L=gn(1,Math.sqrt(e.air)*(U/434)**3*1.8);e.heat+=(L-e.heat)*O0(L>e.heat?1.65:.65,t);const j=e.drifting||e.airbrake?0:aa(.89*D+(U-u)/(t*125),0,1.23);e.throttle+=(j-e.throttle)*O0(5.8,t),co.copy(s).applyQuaternion(Tr.copy(o).invert()),e.vector.lerp(yn.set(co.x/110,co.y/96,(u-U)/(t*143)).clampScalar(-1,1),O0(8,t))}function Di(e){return Ec.set(e.x,e.y+z0,e.z).normalize()}function rs(e,t,a,o,s=0){const i=Di(e.p),f=e.p.y+(e.p.x*e.p.x+e.p.z*e.p.z)/(2*z0),u=1-o1(f,4700,17300);Pi(e.velocity,t,i,f,a,o,s,1,u,e.roll||0,e.type==="heavy"?.87:1),e.p.addScaledVector(e.velocity,o)}const Vc=new pe().setFromAxisAngle(F(0,1,0),Math.PI),Ls=s0.clone().multiply(Vc),Ic=F(),qa=F(),Vs=F(),{sin:w1,cos:Uc,min:_c}=Math;function Ei(e,t){return{id:e,center:t,sides:[[],[]],craft:[],wings:[],hulls:[],guns:[],bases:[[],[]],next:[12+e*.41,9+e*.37],clock:0,near:!e,period:2}}function Nc(e){const t=e.zone;for(const[a,o]of e.relays.entries()){o.guards=[];const s=e.squad(1,!1);s.screen=o;for(let i=0;i<3;i++){const f=o.p.clone().add(F((i-1)*166,65+a*93,1160+Math.abs(i-1)*130).applyQuaternion(s0)),u=e.member(s,i===1?"heavy":"interceptor",f,Ls);u.guard=o,u.name="Guard "+(1+a)+"–"+(i+1),u.velocity.set(0,0,-158).applyQuaternion(Ls),o.guards.push(u)}}for(let a=0;a<9;a++){const o=a%2?1:-1,s=7.7+3.71*a,i=-1460-308*s;for(const f of[1,0]){const u=e.squad(f,!1),d=F(-o*(f?158:151),-o*23,f?165:128).applyQuaternion(s0),c=new pe().setFromRotationMatrix(new ke().lookAt(F(),d,F(0,1,0)));for(let l=0;l<5;l++){const n=l%2?Math.ceil(l/2):-Math.ceil(l/2),r=Math.abs(n)*61,p=p0(o*(92+r+n*43),o*(67+n*28+46*Uc(a)),i+n*59-r);p.addScaledVector(d,-s-(f?0:1.7)-.082*l);const h=e.member(u,(l+a)%3?"interceptor":"heavy",p,c);h.velocity.copy(d),h.runIn={until:s+(f?.45:1.9)+.08*l,vector:d}}}}for(const a of[-1,1])for(let o=0;o<7;o++){const s=o>=4,i=s?o-4:o,f=a*((s?8600:11500)+i*(s?15800:12800)+2200*w1(o*17+a)),u=w1(o*11+a)*(s?7200:4200)+(s?-1600:0),d=(s?-38600:-14200)+w1(3*o+a)*4900,c=p0(f,u,d),l=Ei(e.zones.length,c);e.zones.push(l),e.zone=l;for(const n of[0,1]){const r=n?-1:1,p=n?Ls:s0,h=e.unit("carrier",n,p0(f+r*1480,u+r*475,d+r*(6640+370*i)),p),b=e.unit("frigate",n,p0(f-r*1880,u-r*383,d+r*2710),p);h.mate=b;for(let m=0;m<(n?7:8);m++){const v=e.squad(n,!1),w=m%2===0?1:-1;for(let k=0;k<5;k++){const z=k%2?Math.ceil(k/2):-Math.ceil(k/2),S=p0(f+w*(260+m*248)+z*62,u+w1(v.phase)*535+z*16,d+r*(690+206*m+Math.abs(z)*66)),T=e.member(v,(k+m)%3?"interceptor":"heavy",S,p);T.velocity.set(0,0,-T.speed*.84).applyQuaternion(p)}}}}e.zone=t,e.reinforcements=[0,0];for(const a of e.vessels)a.giant&&(a.vector=Ic.set(0,0,-1).applyQuaternion(a.q).clone(),a.run=a.type==="carrier"?a.side?1960:5440:a.side?1530:2850,!a.zone.id&&a.type==="frigate"&&(a.run=a.side?695:1510),a.velocity.copy(a.vector).multiplyScalar(a.side?17:35))}function Bc(e,t,a){if(t.surface||!t.vector)return;const o=e.time,s=Di(t.p),i=Qn(t.p.y),f=1-Math.exp(-o/(t.side?106:135)),u=(t.side?2850:4610)*(1-Math.exp(-o/198));qa.copy(t.origin).addScaledVector(t.vector,t.run*f),qa.y-=u,qa.x+=w1(t.seed+o*.008)*225-w1(t.seed)*225;const d=_c(1,t.hp/t.maxHp*4);Vs.subVectors(qa,t.p).multiplyScalar(.074).sub(t.velocity).multiplyScalar(.36),Vs.clampLength(0,t.type==="carrier"?3.2:5.7),t.velocity.addScaledVector(Vs,a).addScaledVector(s,-i*(1-d)*.22*a),t.p.addScaledVector(t.velocity,a)}function Oc(e,t){for(const a of[0,1]){if(t.next[a]>e.time||!t.id&&e.stage===2)continue;const o=t.bases[a].find(xe);if(!o)continue;let s=0;for(const i of t.craft)if(!(i.side!==a||!i.death||i.surface||i.guard||i.wing.diving||i.wing.raider||i.death+13>e.time)&&(i.death=0,i.hp=i.maxHp,i.grace=e.time+4,i.waiting=!0,i.heading=i.takeoff=null,i.launch=o,i.launchSpeed=96,i.release=e.time+.34*s,i.target=i.sweep=i.crossing=i.patrol=i.runIn=null,i.field=i.roll=i.evasion=i.breakUntil=0,i.nextRoll=e.time+13,i.origin.set((s-1.5)*35,4+4*(s%2),Q1).applyQuaternion(o.q).add(o.origin),i.q.copy(o.q),i.intent.set(0,0,-1).applyQuaternion(i.q),e.reinforcements[a]++,++s===4))break;t.next[a]=e.time+(s?a?12:14:3)}}function $c(e,t){const a=e.time;for(const o of e.zones){const s=o.period;if((e.tick+o.id*7)%s)continue;const i=a-o.clock;o.clock=a;const f=o.center.distanceToSquared(e.pilot.p);o.near=f<14e3**2,o.period=o.id===0||f<9200**2?2:f<18500**2?6:15,Oc(e,o);for(const u of o.hulls)xe(u)&&e.shipMove(u,i);if(a>=(o.orders??0)){o.orders=a+(o.period===2?.131:.37);for(const u of o.wings)e.controlWing(u)}for(const u of o.craft)u.death||e.updateCraft(u,i);if(a>=(o.maneuver??0)){const u=a-(o.last??0);o.last=a,o.maneuver=a+(o.period===2?.049:.23);for(const d of o.guns)e.gunMove(d,u)}}}const{sin:Wc,cos:Hc}=Math,qi=F(0,1,0),Kc=F(),ut=F(),Rr=F(),Gc=F(),zt=F(),Qc=new ke,Xn=new pe,Xc=new pe,Yn=(e,t)=>e.setFromRotationMatrix(Qc.lookAt(Kc.setScalar(0),t,qi)),Yc=e=>!!e?.guards?.some(xe);function Zc(e){e.convoys=[];const{origin:t,axis:a,right:o,vertical:s}=e.descent;for(let i=0;i<3;i++){const f=[-320,1670,-2130][i],u=t.clone().addScaledVector(a,5600+4320*i).addScaledVector(o,f).addScaledVector(s,(i-1)*330),d=e.unit("special",1,u,Yn(Xn,a));d.convoy=i+1,d.entrySpeed=185+i*13,d.hp=d.maxHp=420,d.name=["Cinder","Gale","Torrent"][i],d.velocity.copy(a).multiplyScalar(d.entrySpeed),d.dock=F(la+360-380*i,830+275*i,1820+870*i),e.convoys.push(d);for(const c of[-1,1]){const l=e.squad(1,!1);l.raider=d,l.flank=c;for(let n=0;n<5;n++){const r=u.clone().addScaledVector(o,c*(193+96*n)).addScaledVector(s,70*n-70).addScaledVector(a,75-103*n);e.member(l,n===0?"heavy":"interceptor",r,d.q).velocity.copy(d.velocity)}}}}function Jc(e,t,a){if(t.delivered||(ut.subVectors(t.dock,t.p),ut.lengthSq()<1030**2&&(t.delivered=!0,t.surface=!0,t.dock.copy(t.p),e.landed++,e.launchJets(2,e.time))),t.delivered){t.velocity.multiplyScalar(Math.exp(-a*1.7)),t.p.addScaledVector(t.velocity,a);return}const o=e.time*.107+t.seed;ut.normalize(),Rr.crossVectors(ut,qi).normalize(),ut.addScaledVector(Rr,.15*Hc(o)),ut.y+=.074*Wc(o*1.4),ut.normalize(),t.q.rotateTowards(Yn(Xn,ut),a*.152),t.inv.copy(t.q).invert(),rs(t,Gc.set(0,0,-1).applyQuaternion(t.q),t.entrySpeed,a)}function e3(e){const t=e.descent;if(e.time-e.entry<e.nextRaid||t.distance<2200)return;e.nextRaid+=32;const o=e.raids++%2?1:-1;for(let s=0;s<2;s++){const i=e.squad(1,!1);i.intercept=e.time+16;for(let f=0;f<5;f++){const u=t.origin.clone().addScaledVector(t.axis,4300+s*620+f*104).addScaledVector(t.right,o*(1180-1290*s+48*f)).addScaledVector(t.vertical,204+155*s+44*f),d=ut.subVectors(t.origin,u).normalize();e.member(i,f===0?"heavy":"interceptor",u,Yn(Xn,d)).velocity.copy(d).multiplyScalar(219)}}}function t3(e){const t=e.pilot.p;let a=null,o=1/0;const s=i=>{if(!xe(i)||i.delivered)return;const f=t.distanceToSquared(i.p)*(e.priority===i?.58:1);f<o&&(a=i,o=f)};if(e.stage===1)for(const i of e.convoys)ut.subVectors(i.p,t),ut.dot(e.descent.axis)>-2400&&s(i);else for(const i of e.stage===0?e.relays:e.nodes)if(xe(i))if(Yc(i))for(const f of i.guards)s(f);else s(i);return e.priority=a,e.marker.copy(a?.p??Ht),a?.type==="node"&&(e.marker.y+=62),a}function o3(e,t){if(!e.align)return t;if(e.time>e.align||t.roll||t.firing||t.drift||Math.hypot(t.yaw,t.pitch)>.045)return e.align=0,t;const a=e.pilot;zt.subVectors(e.waypoint,a.p).applyQuaternion(Xc.copy(a.q).invert());const o=zt.length();if(zt.normalize(),zt.z<-.994||o<415)return e.align=0,t;const s=Math.max(.001,Math.hypot(zt.x,zt.y)),i=zt.z>0?1:Math.min(1,s*3.85),f=zt.z>0&&s<.008?1:-zt.x/s;return Object.assign(e.input,t,{yaw:f*i,pitch:zt.y/s*i,mouse:!1})}const{sin:I1,cos:Is,abs:a3,max:Us}=Math,{smoothstep:U1,clamp:_1,lerp:Cr}=se,Pr=F(0,1,0),Dr=F(0,0,-1),s3=F(),n3=new ke,_s=new pe,r3=new pe,ja=F(),h1=F(),i3=F(),St=F(),Fa=F(),Ns=[[0,34,415],[-156,47,361],[169,-31,462],[-390,-97,866],[478,129,1054],[-237,152,1242],[156,-63,1531],[631,-152,1916]];class l3{constructor(t){this.axis=F().subVectors(Ht,t.p).normalize(),this.right=F().crossVectors(this.axis,Pr).normalize(),this.vertical=F().crossVectors(this.right,this.axis),this.origin=t.p.clone(),this.distance=t.p.distanceTo(Ht),this.speed=Us(146,t.velocity.dot(this.axis)),this.elapsed=0,this.flights=0,this.members=[]}join(t){const a=this.flights++,[o,s,i]=Ns[a%Ns.length],f=Math.floor(a/Ns.length);t.wave=[o+(a%2?1:-1)*750*f,s+310*f,i+280*f],t.diving=!0,t.target=null;for(const u of t.ships)u.target=null,u.breakUntil=0,u.slotPoint=F(),u.tracking=!1,u.avoid=F(),this.members.push(u)}advance(t,a){this.elapsed+=a;const o=t.velocity.dot(this.axis),s=St.subVectors(t.p,this.origin),i=s.dot(this.axis),f=s.addScaledVector(this.axis,-i).length(),u=Cr(205,296,U1(this.distance,2700,19200)),d=(1-U1(f,1650,4100))*(1-U1(a3(i),1950,4850))*U1(o/u,.4,.87);if(this.speed+=_1(Cr(u,_1(o+i*.37,186,474),d)-this.speed,-35*a,43*a),this.distance-=this.speed*a,this.origin.addScaledVector(this.axis,this.speed*a),this.elapsed<2.26)return;const c=this.members;for(const l of c)l.avoid.setScalar(0);for(let l=0;l<c.length;l++){const n=c[l];if(!(n.death||!n.wing.diving||n.launch))for(let r=-1;r<l;r++){const p=r<0?t:c[r];if(p.death||p.launch||r>=0&&!p.wing.diving||(St.subVectors(n.p,p.p),r<0&&St.addScaledVector(p.velocity,a),St.lengthSq()>690**2))continue;Fa.subVectors(n.velocity,p.velocity);const h=_1(-St.dot(Fa)/Us(1,Fa.lengthSq()),0,.54);St.addScaledVector(Fa,h);const b=r<0?94:51,m=St.length();if(m>=b)continue;const v=(b-m)/(Us(.1,m)*(.169+h*.54)),w=r>=0&&!n.escort&&!p.escort,k=v*(w?.64:1);n.avoid.addScaledVector(St,k),r>=0&&p.avoid.addScaledVector(St,-k)}}}steer(t,a){const{wing:o,slot:s}=t,[i,f,u]=o.wave,d=i<0?-1:1,c=Math.ceil(s/2),l=s%2?c:-c,n=this.elapsed*.52+o.phase-c*.19,r=1-U1(this.distance,2080,5510),h=(1+.64*r)*(i+l*44)+d*(98*I1(n)+51*Is(n*1.61)),b=f+61*Is(n*1.12)+l*(13+16*I1(n))+17*I1(n*2.04+t.seed),m=u*(1-.46*r)-c*62+46*I1(n*.81)+l*13;ja.copy(this.origin).addScaledVector(this.right,h).addScaledVector(this.vertical,b).addScaledVector(this.axis,m),t.tracking?h1.subVectors(ja,t.slotPoint).multiplyScalar(1/a):h1.copy(this.axis).multiplyScalar(this.speed),t.slotPoint.copy(ja),t.tracking=!0;const v=_1(this.speed*.5,105,194);h1.add(i3.subVectors(ja,t.p).multiplyScalar(1.24).clampLength(0,v)),h1.add(t.avoid),t.intent.copy(h1).normalize();const w=d*.59*Is(n)+.21*I1(n*1.61)+.09*l;t.roll+=(w-t.roll)*O0(3.1,a),_s.setFromRotationMatrix(n3.lookAt(s3,t.intent,Pr)),_s.multiply(r3.setFromAxisAngle(Dr,-t.roll)),t.q.rotateTowards(_s,ns(t.velocity.length())*a*1.1),t.heading=null,rs(t,St.copy(Dr).applyQuaternion(t.q),_1(h1.length(),130,478),a,1)}}const{sin:Oe,cos:N0,min:fo,max:p1,abs:uo}=Math,{lerp:Bs,clamp:Os,smoothstep:Ct}=se,is=F(0,1,0),Vo=F(0,0,-1),c3=F(),f0=F(),qe=F(),Y0=F(),ho=F(),m1=F(),po=F(),U0=F(),mo=F(),f3=new ke,xo=new pe,Er=new pe,vo=(e,t)=>e.setFromRotationMatrix(f3.lookAt(c3,t,is)),$o=s0.clone().multiply(new pe().setFromAxisAngle(is,Math.PI)),d3=s0.clone().multiply(new pe().setFromEuler(new E1(-.36,.67,.41))),u3=s0.clone().multiply(new pe().setFromEuler(new E1(.042,-.268,-.46))),h3=$o.clone().multiply(new pe().setFromEuler(new E1(-.083,.523,.37))),p3=p0(0,0,-5500),N1=e=>e%3===2?"heavy":"interceptor",qr=new Map([[0,6.76],[1,9.33],[4,11.97]]);function $s(e,t,a){const{hand:o,apex:s,offset:i,delay:f,phase:u}=e,d=t-s-f,c=.462*d+.051*i,l=1+.39*Ct(d,-1,.8);return a.set(o*(58+213*Oe(c)+i*29*l),o*(89*N0(c*1.41)+8+42*Oe(.76*d+u)+i*23*l),-1930-319*s+211*d-19*Math.abs(i)),a.applyQuaternion(s0).add(_n)}function Ws(e,t,a){const{hand:o,apex:s,lane:i,delay:f}=e,u=t-s-f,d=Math.sin(u*.67+i*.29);return a.set(o*(154-124*u+i*38),o*(88-68*d+i*14),-1878-s*273-205*u+Math.abs(i)*18).applyQuaternion(s0).add(_n)}class m3 extends Tl{constructor(t,a,o,s){super(a),this.route=t,this.zone=Ei(0,p3),this.zones=[this.zone],this.align=0,this.input={},this.waypoint=F(),this.raids=this.landed=0,this.nextRaid=12,this.convoys=[],this.jetClock=0,this.nextSortie=0,this.batteries=[],this.library=o,this.units=[],this.bySide=[[],[]],this.craft=[],this.vessels=[],this.wings=[],this.nodes=[],this.relays=[],this.carriers=[],this.guns=[],this.marker=F(),this.stage=0,this.phase="FLIGHT DECK",this.complete=!1,this.offset=0,this.entry=0,this.end=0,this.runwayLaunches=0,this.pilot=this.unit("player",0,F()),this.pilot.airborne=!0;for(const[i,f,u]of[[0,0,0],[-5320,1180,-4810],[4150,-1530,-5670]])this.carriers.push(this.unit("carrier",0,p0(i,f,u),s0));this.home=this.carriers[0],this.enemyCarrier=this.unit("carrier",1,p0(-2950,1530,-16800),$o);for(const[i,f,u,d=s0]of[[-1260,42,-4030],[1190,-148,-4270],[1870,830,-5100],[-4270,-690,-5100],[4590,174,-4610],[-183,295,-4050,u3]])this.unit("frigate",0,p0(i,f,u),d);for(const[i,f,u,d=$o]of[[-3370,350,-10060],[1130,395,-9190,h3],[5570,-630,-13440],[-960,-580,-7410]])this.unit("frigate",1,p0(i,f,u),d);for(const[i,f,u]of[[-480,179,-5490],[355,-102,-4050]])this.unit("special",0,p0(i,f,u),d3);for(const[i,f,u]of[[-1080,167,-8730],[2680,-588,-12220]])this.relays.push(this.unit("special",1,p0(i,f,u),$o));for(let i=0;i<12;i++){const f=this.carriers[i%3],u=this.squad(0,!1);for(let d=0;d<5;d++){const c=(d%2?1:-1)*(d===0?0:Math.ceil(d/2)),l=i<3,n=l?f.p:p0((i%2?1:-1)*(480+(i-3)*227),Oe(i*5)*451,-3320-i%4*359),r=F(c*(l?32:62),l?5+uo(c)*4:this.rng(-54,54),l?Q1-182+uo(c)*55:d*63);i===0&&d===0&&(r.z-=79);const p=this.member(u,N1(d+i),r.applyQuaternion(s0).add(n),s0);if(p.velocity.set(0,0,-(l?112:224)).applyQuaternion(s0),l&&(p.launch=f,p.launchSpeed=112),i===0&&d>0&&(p.escort=d),i===3||i===4){const h=i===3?1:-1,b=c*43;p.p.copy(p0(h*(756+b),h*(144+b*.53),-2300+35*d)),p.origin.copy(p.p),p.velocity.set(-h*103,-h*12,-211).applyQuaternion(s0),vo(p.q,p.velocity),p.intent.copy(p.velocity).normalize(),p.crossing=p0(-h*(525-b),h*(47+b*.92),-4550+45*d),p.clearAt=7.95+d*.27+h*.52}if(i===5||i===6){const h=i===5?4.81:10.04,b=p.sweep={hand:i===5?-1:1,apex:h,lane:c,delay:d*.134};Ws(b,0,p.p),p.origin.copy(p.p),p.velocity.subVectors(Ws(b,.1,qe),p.p).multiplyScalar(10),vo(p.q,p.velocity),p.intent.copy(p.velocity).normalize()}}}for(let i=0;i<8;i++){const f=this.squad(1,!1),u=(i%2?1:-1)*(i*251+93);for(let d=0;d<5;d++){const c=p0(u+(d-2)*53,193*Oe(i*2)+this.rng(-49,49),-5720-i%3*471-d*83),l=this.member(f,N1(i+d+1),c,$o);if(l.velocity.set(0,0,147).applyQuaternion(s0),qr.has(i)){const n=l.patrol={hand:i===1?-1:1,apex:qr.get(i)+.18*N0(f.phase),phase:f.phase,offset:d%2?(d+1)/2:-d/2,delay:d*.171};$s(n,0,l.p),l.origin.copy(l.p),$s(n,.1,l.velocity).sub(l.p).multiplyScalar(10),l.intent.copy(l.velocity).normalize(),vo(l.q,l.intent),l.inv.copy(l.q).invert()}}}for(let i=0;i<2;i++){const f=this.squad(1,!1);for(let u=0;u<4;u++){const d=F((u-1.5)*31,3+5*(u%2),Q1-u*31).applyQuaternion($o).add(this.enemyCarrier.p),c=this.member(f,N1(u+i),d,$o);c.launch=this.enemyCarrier,c.launchSpeed=138,c.release=5.5+i*7,c.waiting=!0}}Nc(this),this.launch(s),this.directives()}unit(t,a,o,s=new pe){const[i,f,u]=s2[t],c={id:this.units.length,zone:this.zone,type:t,side:a,p:o,q:s.clone(),inv:s.clone().invert(),velocity:F(),origin:o.clone(),radius:i,hp:f,maxHp:f,speed:u,name:a2[t]?.[a]??"PILOT",death:0,grace:0,field:0,seed:this.rng(0,Z),next:this.rng(),nextTarget:0,ports:[],exhausts:Ms(t,a)};c.giant=t==="carrier"||t==="frigate",c.shell=this.library?.[t+a]?.shell,(c.giant||t==="special"||t==="node")&&(this.vessels.push(c),this.zone.hulls.push(c)),t==="carrier"&&o.y>1e4&&this.zone.bases[a].push(c),this.zone.sides[a].push(c);for(const l of Bn(t,a)){const n={parent:c,p:F(),q:s.clone(),offset:l,scale:t==="carrier"?2.55:t==="battery"?1.19:1,next:this.rng(.4,3.8),track:this.rng(),target:null};c.ports.push(n),this.guns.push(n),this.zone.guns.push(n)}return this.units.push(c),this.bySide[a].push(c),c}squad(t,a){const o={id:this.wings.length,zone:this.zone,side:t,surface:a,ships:[],target:null,goal:F(),at:this.rng(),phase:this.rng(0,Z)};return this.wings.push(o),this.zone.wings.push(o),o}member(t,a,o,s){const i=this.unit(a,t.side,o,s);return i.slot=t.ships.length,i.wing=t,i.surface=t.surface,i.airborne=!0,i.breakUntil=0,i.roll=0,i.evasion=0,i.nextRoll=this.rng(4,12),i.intent=F(0,0,-1).applyQuaternion(i.q),i.command=i.speed,i.rethink=this.rng(0,.147),t.ships.push(i),this.craft.push(i),this.zone.craft.push(i),i}setPose(t){t.spin.setScalar(0),t.vector.setScalar(0),t.bank=t.kick=t.boost=t.jolt=0,t.jet=t.airbrake=t.drifting=!1,t.throttle=.86,t.lever=1,this.toWorld(t),this.offset=0}toWorld(t){t.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),t.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),t.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),t.world.survey(t)}launch(t){let a=this.stage>=1?this.forwardBase:null;xe(a)||(a=this.carriers.find(xe)),(!a||this.stage>=2&&!a.surface)&&(a=this.stage>=2?this.deployBase():this.unit("carrier",0,p0(0,920,1350),s0),a.surface||this.carriers.push(a));const o=this.pilot;o.death=0,o.hp=100,o.grace=this.time+6,this.shield=100,this.lastHurt=-10,this.home=a,o.p.set(0,0,Q1).applyQuaternion(a.q).add(a.p),o.q.copy(a.q),o.velocity.set(0,0,-63).applyQuaternion(o.q).add(a.velocity),this.respawn=0,this.align=0,this.target=null,this.damage=0,this.pullUp=!1,this.setPose(t)}deployBase(){const t=new pe().setFromEuler(new E1(-.127,-.143,0,"YXZ")),a=this.unit("carrier",0,F(-1180,1660,10100),t);return a.surface=!0,this.forwardBase=a,a}join(){this.respawn||this.complete||this.inBay||(this.align=this.align?0:this.time+15,this.waypoint.copy(this.marker))}beginDrop(){if(!this.stage){this.align=0,this.stage=1,this.entry=this.time,this.marker.copy(Ht),this.descent=new l3(this.pilot),this.wake=new fc;for(const t of this.zone.wings)!t.side&&t.id%3!==1&&this.descent.join(t);Zc(this);for(const[t,a,o]of Nn){const s=this.unit("node",1,F(a,Qt(a,o)+118,o));s.name=t,s.surface=!0,this.nodes.push(s)}for(const[t,a]of un){const o=this.unit("battery",1,F(t,Qt(t,a)+25,a));o.surface=!0,this.batteries.push(o)}for(const[t,a]of mi.entries()){const o=this.nodes[t],s=this.batteries[a];s.p.y+=xi[t],s.origin.copy(s.p),o.guards=[s],s.name=o.name+" · SENTRY",s.link=o}}}beginCity(){this.forwardBase||this.scramble(),this.stage=2,this.arrival=this.time}scramble(){const t=this.deployBase();for(let a=0;a<6;a++){const o=this.squad(1,!0),s=(a%2?1:-1)*(920+598*a);a<2&&(o.intercept=this.time+19+a*4);for(let i=0;i<5;i++){const f=a<2?F(s+(i-2)*74,2310+a*870+i*76,1530+i*188+433*a):F(s+(i-2)*72,this.rng(3600,4300)+a*600+i*95,-2750+603*a+this.rng(-111,111)),u=this.member(o,N1(i+a),f,vo(xo,qe.subVectors(Ht,f)));u.velocity.set(0,0,-310).applyQuaternion(u.q)}}this.launchJets(6,this.time);for(let a=0;a<3;a++){const o=this.squad(0,!0);for(let s=0;s<4;s++){const i=F((s-1.5)*31,5+4*(s%2),Q1-s*52).applyQuaternion(t.q).add(t.p),f=this.member(o,a===0?"jet":N1(s),i,t.q);f.launch=t,f.launchSpeed=104,f.release=this.time+a*9,f.waiting=a>0}}}launchJets(t,a){this.jetClock=p1(this.jetClock,a);for(let o=0;o<t;o++){const s=this.squad(1,!0);for(let i=0;i<3;i++){const f=this.member(s,"jet",F(la+(i-1)*22,0,-1940+73*i),xo.setFromAxisAngle(is,Math.PI));f.takeoff=this.jetClock+i*1.38,f.waiting=this.jetClock>this.time,f.p.y=Qt(f.p.x,f.p.z)+10.59}this.jetClock+=12.7}}reserveFlight(){if(this.time<this.nextSortie||this.time<this.jetClock||this.end)return;this.nextSortie=this.time+2;const t=this.nodes.filter(xe).length;if(!t)return;let a=0;for(const o of this.zone.craft)if(!(!o.side||o.type!=="jet"||!o.death||this.time<o.death+16)&&(o.death=0,o.hp=o.maxHp,o.waiting=!0,o.takeoff=this.time+a*1.38,o.p.set(la+(a-1)*22,0,-1940+73*a),o.p.y=Qt(o.p.x,o.p.z)+10.59,o.origin.copy(o.p),o.q.setFromAxisAngle(is,Math.PI),o.velocity.setScalar(0),o.heading=o.target=null,o.roll=o.evasion=o.field=o.breakUntil=0,o.intent.set(0,0,1),o.nextRoll=this.time+14,this.reinforcements[1]++,++a===3))break;a&&(this.jetClock=this.time+15+6*(3-t))}get enemies(){return this.bySide[1].filter(xe).length}directives(){if(this.stage===0&&!this.relays.some(xe)&&this.beginDrop(),this.stage===1){e3(this);const s=this.pilot.p.distanceTo(Ht);!this.forwardBase&&s<16300&&this.scramble();const{x:i,y:f,z:u}=this.pilot.p,d=f<2080&&u<3300&&u>-5250&&uo(i+1160)<5520;(s<1950||d)&&this.beginCity()}this.forwardBase&&this.reserveFlight();const t=this.pilot.p;U0.subVectors(t,this.home.p).applyQuaternion(this.home.inv),this.inBay=U0.z>r0&&U0.z<-1460&&uo(U0.x)<189&&uo(U0.y)<88;const a=t3(this);this.phase=this.inBay?"CARRIER LAUNCH":this.stage===0?"ORBITAL INTERCEPT":this.stage===1?a?"CONVOY INTERCEPT":"ATMOSPHERIC ENTRY":"HARBOR ASSAULT",this.stage===2&&!a&&(this.end||(this.end=this.time+3.85),this.phase="HARBOR SECURED",this.time>=this.end&&!this.respawn&&(this.complete=!0));const o=qe.subVectors(this.marker,t).normalize().dot(po.copy(Vo).applyQuaternion(this.pilot.q));this.offset=(o<.48||this.align)&&!this.inBay&&!this.respawn&&!this.end?1e3:0}selectTarget(t,a=null,o=null){let s=null,i=1/0;const f=t.surface??!1,u=t.zone.id&&t.side&&t.zone.near?1:0,d=t.type==="battery",c=o?o.p:t.p;o&&po.set(Math.sign(o.offset.x),0,0).applyQuaternion(t.q);const l=t.zone.sides[1-t.side];for(let n=0;n<l.length+u;n++){const r=l[n]??this.pilot;if(!xe(r))continue;if(r===this.pilot){if(this.time<r.grace)continue;if(a){let b=0;for(const m of t.zone.wings)m!==a&&m.target===r&&xe(m.leader)&&b++;if(b>=2)continue}}if(r!==this.pilot&&!!r.surface!==f||r.guards?.some(xe))continue;qe.subVectors(r.p,c);const p=qe.length();if(!p||p>(o?d?2850:9200:11500)||o&&!d&&qe.dot(po)<-.14*p||d&&qe.y<0||a&&r.giant&&p<1400)continue;const h=p*(r.giant?o?.84:2.6:r.type==="special"?1.3:r.type==="node"?4.6:1)*(r===this.pilot?o?1.38:.91:1)*this.rng(.75,1.29);h<i&&(i=h,s=r)}return s}controlWing(t){const a=t.ships.find(xe);if(!a)return;if(t.leader=a,t.diving&&(this.descent.distance<2550||a.p.distanceTo(Ht)<1790)){t.diving=!1,t.surface=!0;for(const s of t.ships)s.surface=!0}if(t.raider&&t.raider.delivered){t.surface=!0;for(const s of t.ships)s.surface=!0;t.raider=null}if(t.diving){if(t.goal.copy(Ht),t.id%3===2&&!t.committed&&this.descent.elapsed>12){const s=this.selectTarget(a,t);s?.airborne&&a.p.distanceToSquared(s.p)<2600**2&&(t.committed=this.time+10,t.target=s)}t.committed&&this.time>t.committed&&(t.committed=0);return}if(t.intercept&&this.time<t.intercept&&xe(this.pilot)){t.target=this.pilot,t.goal.copy(this.pilot.p);return}const o=this.time;if((!xe(t.target)||o>t.at)&&(t.target=this.selectTarget(a,t),t.at=o+this.rng(3.8,7.35)),xe(t.target))t.goal.copy(t.target.p);else{const s=.184*o+t.phase;t.goal.set(2110*N0(s),Oe(s*2)*470,2310*Oe(s)),t.surface?t.goal.add(ho.set(-580,820,-400)):t.goal.add(t.zone.center)}}decide(t){const a=t.wing,o=this.time,s=a.phase+o*.93-t.slot*.38,i=t.slot%2?1:-1,f=1+uo(t.slot-1)*.52,u=a.leader;if(a.diving&&!a.committed)t.target=null,f0.copy(Ht).add(ho.set((a.id-5.5)*275+Oe(s)*90,t.slot*61+270*Oe(s*.41),-800+311*N0(a.phase))),t.command=this.descent.speed;else{a.committed&&xe(a.target)?t.target=a.target:a.intercept>o&&xe(this.pilot)?t.target=this.pilot:(!xe(t.target)||t.nextTarget<o)&&(t.target=xe(a.target)&&this.rng()<.71?a.target:this.selectTarget(t,a),t.nextTarget=o+this.rng(1.12,4.7));const n=t.target,r=xe(n)?n.p.distanceTo(t.p):8e3;r<(n?.giant?n.radius:n?.airborne?112:200)&&o>t.breakUntil+.45&&(t.breakUntil=o+this.rng(1.4,3.2),this.rng()<.42&&(t.nextRoll=o)),f0.copy(a.goal),xe(n)&&f0.copy(n.p).addScaledVector(n.velocity,fo(1,r/1210));const p=f*Ct(r,150,1e3);f0.x+=p*(i*145+89*N0(s)),f0.y+=p*(121*Oe(s)+65*N0(o*.69+t.seed)),f0.z+=p*113*Oe(s*.74);const h=xe(u)&&u!==t?u.p.distanceTo(t.p):0;if(h>0){qe.set(i*(52+20*t.slot),27*Oe(s)+i*21,47+39*t.slot).applyQuaternion(u.q).add(u.p),qe.addScaledVector(u.velocity,.74);const b=.18*Ct(r,380,1200)+.81*Ct(h,350,1320);f0.lerp(qe,b)}t.command=t.speed*(1+.22*Ct(h,380,980)+.05*Oe(s*.66)),o<t.breakUntil&&(f0.set(i*330,170*Oe(t.seed)+110,-427).applyQuaternion(t.q).add(t.p),t.command*=1.23)}if(t.guard&&xe(t.guard)){const n=900+140*t.slot,r=o*.173+t.slot*.82+t.guard.seed;f0.set(Oe(r)*n,139+142*N0(.57*r+t.slot),N0(r)*n).add(t.guard.p),t.command=n*.174}if(xe(a.raider)&&!a.raider.delivered){const n=a.raider.p.distanceTo(this.pilot.p);n<1580&&a.flank>0&&xe(this.pilot)&&(t.target=this.pilot),(a.flank<0||n>1580)&&(f0.set(a.flank*(207+75*t.slot),65*Oe(s)+17*t.slot,142*t.slot-65).applyQuaternion(a.raider.q).add(a.raider.p).addScaledVector(a.raider.velocity,1.94),t.command=Math.min(321,a.raider.velocity.length()+.12*(f0.distanceTo(t.p)-408)))}if(t.crossing&&o<t.clearAt&&!this.stage&&o>t.breakUntil){const n=Ct(o,t.clearAt-1.57,t.clearAt);qe.copy(t.crossing),qe.y+=38*Oe(s),f0.sub(t.p).setLength(t.p.distanceTo(qe)).add(t.p),f0.lerp(qe,1-n),t.command=Bs(242+7*N0(s),t.command,n)}if((t.patrol||t.sweep)&&!this.stage){const n=t.patrol??t.sweep,r=t.patrol?$s:Ws,p=n.apex+n.delay+(t.patrol?.97:2.28);if(o<p){const h=1-Ct(o,p-1.31,p),b=r(n,o+.74,qe),m=r(n,o+.41,ho).distanceTo(r(n,o-.09,mo))*2;f0.sub(t.p).setLength(180).add(t.p).lerp(b,h),t.command=Bs(t.command,m,h)}}if(t.runIn&&o<t.runIn.until&&!this.stage){const n=1-Ct(o,t.runIn.until-1.45,t.runIn.until);f0.sub(t.p).setLength(430).add(t.p).lerp(qe.copy(t.p).addScaledVector(t.runIn.vector,2.2),n),t.command=Bs(t.command,t.runIn.vector.length(),n)}const c=t.intent.subVectors(f0,t.p).normalize();if((t.patrol||t.sweep)&&o<(t.patrol??t.sweep).apex+4.7&&!this.stage)for(const n of this.bySide[0]){if(n===t||!n.airborne||!xe(n)||t.p.distanceToSquared(n.p)>370**2)continue;mo.subVectors(t.p,n.p),ho.subVectors(t.velocity,n.velocity);const r=-mo.dot(ho)/p1(1,ho.lengthSq());if(r<0||r>(t.sweep?1.19:.67))continue;mo.addScaledVector(ho,r);const p=n===this.pilot?t.sweep?136:71:36,h=mo.length();h<p&&c.addScaledVector(mo,(t.sweep&&n===this.pilot?1.82:.61)*(1-h/p)/p1(1,h))}Y0.copy(t.p).addScaledVector(t.velocity,.93);for(const n of t.zone.hulls)if(n.giant&&xe(n)&&n.p.distanceToSquared(Y0)<(n.radius+480)**2){U0.subVectors(Y0,n.p).applyQuaternion(n.inv);const r=n.type==="carrier";U0.z-=Os(U0.z,r?-2340:-456,r?2280:448),U0.y*=r?1.86:2.1;const p=r?n.side?1230:942:n.side?398:315,h=U0.length();h<p&&(U0.y*=1.7,c.addScaledVector(U0.normalize().applyQuaternion(n.q),2.62*(1-h/p)))}for(const n of t.zone.craft){if(n===t||!xe(n)||Math.abs(t.p.x-n.p.x)>87)continue;const r=t.p.distanceToSquared(n.p);r<7200&&c.addScaledVector(mo.subVectors(t.p,n.p),27/(34+r))}if(t.surface||t.p.y<2300){const n=Y0.x<-4260?174:uo(Y0.x)<2400&&Y0.z<-850?667:363;Y0.y<n&&(c.y+=Os((n-Y0.y)/150,0,2.7)),Y0.y>2290&&(c.y-=.57),Y0.z<-4340&&(c.z+=1.8),Y0.x>2840&&(c.x-=1.86),Y0.x<-5900&&(c.x+=1.75)}c.normalize();const l=po.set(1,0,0).applyQuaternion(t.q);t.bank=Os(-c.dot(l)*2.1+.29*Oe(s),-1.3,1.3),o>t.nextRoll&&(t.evasion=o,t.nextRoll=o+this.rng(9,21))}updateCraft(t,a){const o=this.time;if(t.launch)if(t.launch.death){if(t.launch=null,t.waiting){t.death=o;return}}else{if(t.release&&t.release>o)return;t.waiting&&(t.p.copy(t.origin).add(mo.subVectors(t.launch.p,t.launch.origin)),t.waiting=!1,t.heading=null),t.launchSpeed=fo(277,t.launchSpeed+a*32),t.velocity.set(0,0,-t.launchSpeed).applyQuaternion(t.q).add(t.launch.velocity),t.p.addScaledVector(t.velocity,a),U0.subVectors(t.p,t.launch.p).applyQuaternion(t.launch.inv).z<r0-265&&(t.launch=null,t.rethink=0);return}if(t.takeoff!=null){const f=o-t.takeoff;if(f<0)return;t.waiting=!1;const u=p1(0,f-6.32),d=fo(8.42,f);t.velocity.set(0,fo(121,u*35),d*24.2),t.p.z+=t.velocity.z*a,t.p.y=Qt(t.p.x,t.p.z)+10.59+17.5*u*u,vo(t.q,qe.set(0,Ct(f,5.7,8.62)*.61,1)),f>9.68&&(t.takeoff=null,this.runwayLaunches++,t.rethink=0);return}if(t.wing.diving&&!t.wing.committed&&!t.escort&&this.descent.elapsed>2.26){this.descent.steer(t,a),o>t.nextTarget&&(t.target=this.selectTarget(t,t.wing),t.nextTarget=o+1.8),this.fireCraft(t);return}if(o>=t.rethink&&(this.decide(t),t.rethink=o+(t.zone.near?this.rng(.122,.199):this.rng(.31,.62))),t.escort&&xe(this.pilot)&&!this.inBay&&o>t.breakUntil){const f=this.pilot,u=t.escort>2?1.98:1,d=o*.59+t.escort*1.73,c=t.escort%2?1:-1,l=ho.set(c*(38+11*Oe(d))*u,11+13*N0(d*.77)*u+(t.escort>2?14:-2),-(63+18*Oe(d*.59))*u);l.applyQuaternion(f.q).add(f.p),this.stage===2&&(t.surface=!0,l.y=Math.max(266,l.y));const n=f0.subVectors(l,t.p);if(n.length()<6400||t.wing.diving){const p=qe.copy(f.velocity).addScaledVector(n,.98),h=fo(482,Math.max(344,f.velocity.length()*1.15+58)),b=fo(h,p1(65,p.length())),m=t.escort>2?.6*Oe(d):.346*Oe(d);vo(xo,p).multiply(Er.setFromAxisAngle(Vo,m)),t.q.rotateTowards(xo,a*ns(t.velocity.length())*1.25),t.heading=null,rs(t,po.copy(Vo).applyQuaternion(t.q),b,a,1),t.p.y<800&&this.plan.obstructed(t.p.x,t.p.y,t.p.z,5)&&this.destroy(t),this.fireCraft(t);return}}const s=t.evasion&&o<t.evasion+2.8?Z*Ct(o-t.evasion,0,2.8):0;t.roll+=((t.bank||0)-t.roll)*O0(2.61,a);const i=ns(t.velocity.length(),t.surface?1:0)*(t.type==="heavy"?.78:t.type==="jet"?.96:.9);if(t.heading??=t.q.clone(),vo(xo,t.intent),t.heading.rotateTowards(xo,a*i),t.q.copy(t.heading).multiply(Er.setFromAxisAngle(Vo,-(t.roll+s))),rs(t,qe.copy(Vo).applyQuaternion(t.q),t.command,a),t.surface){const f=uo(t.p.x)<2400&&t.p.z<-850?510:141;t.p.y<f&&t.velocity.y<0&&(t.velocity.y*=.71),t.p.y=p1(t.p.y,f)}this.fireCraft(t)}fireCraft(t){const a=this.time;a>=t.next&&xe(t.target)&&(qe.subVectors(t.target.p,t.p),qe.length()<(t.type==="heavy"?2400:1880)&&qe.normalize().dot(po.copy(Vo).applyQuaternion(t.q))>.93?(m1.copy(t.target.p),this.pulse(t,t.p,t.target,m1,t.type==="heavy"&&t.target.giant),t.salvo=(t.salvo??0)+1,t.next=a+(t.salvo%4?this.rng(.173,.309):this.rng(.65,1.63))):t.next=a+.13)}shipMove(t,a){if(t.type==="node")return;if(t.convoy)return Jc(this,t,a);if(t.giant)return Bc(this,t,a);const o=this.time;if(t.type==="special"){const s=o*.073+t.seed;if(t.side?t.velocity.set(N0(s)*44,Oe(s*1.4)*19,N0(s*1.93)*23):t.velocity.set(25*N0(s),9*Oe(2*s),-23*Math.exp(-o*.016)).applyQuaternion(s0),o>t.next){t.next=o+.83;for(const i of t.zone.craft)t.side!==i.side||!xe(i)||t.p.distanceToSquared(i.p)>=1310**2||(t.side?i.field=o+1.41:i.hp=fo(i.maxHp,i.hp+2))}}t.p.addScaledVector(t.velocity,a)}gunMove(t,a){const o=t.parent,s=this.time;if(!xe(o))return;t.p.copy(t.offset).applyQuaternion(o.q).add(o.p),s>t.track&&(t.target=this.selectTarget(o,null,t),t.track=s+this.rng(1.32,3.66));const i=t.target;xe(i)?(m1.copy(i.p),i.giant||m1.addScaledVector(i.velocity,fo(1.34,t.p.distanceTo(m1)/2190)),qe.subVectors(m1,t.p).normalize()):qe.set(Math.sign(t.offset.x)*.84,.12,-1).applyQuaternion(o.q).normalize(),vo(xo,qe),t.q.rotateTowards(xo,a*(o.giant?.72:1.46)),xe(i)&&s>t.next&&po.copy(Vo).applyQuaternion(t.q).dot(qe)>.956&&(jr.copy(t.p).addScaledVector(po,t.scale*18),this.pulse(o,jr,i,i.p,o.giant&&(!i.airborne||this.rng()<.28)),t.next=s+this.rng(o.giant?1.35:.58,o.giant?3.7:1.43))}advance(t,a,o){if(this.complete)return;this.tick++,this.time+=a;const s=this.pilot;if(this.respawn)(this.respawn-=a)<1e-7&&this.launch(t);else{Lc(t,a,o3(this,o)),s.p.subVectors(t.position,this.route.origin).applyQuaternion(this.route.inverse),s.q.multiplyQuaternions(this.route.inverse,t.orientation),s.velocity.copy(t.velocity).applyQuaternion(this.route.inverse);for(const i of this.vessels)if(xe(i)){const f=Rl(i,s);f&&(this.hurt(s,f*115),this.toWorld(t),t.jolt=f)}this.plan.obstructed(s.p.x,s.p.y,s.p.z,5)&&(this.end?this.end=this.time:this.destroy(s)),this.pullUp=t.clearance<115+t.downrate*1.43&&t.downrate>51}this.directives(),this.descent&&this.descent.distance>2e3&&this.tick%2===0&&this.descent.advance(s,a*2),$c(this),this.fight(a,o),this.wake?.sample(this)}}const jr=F();function x3(e,t,a,o,s,i,f,u,d,c,l,n){const r=new Ce,p=o2(),h=F(),b=Cl(),m=new pe;let v,w,k,z,S;r.quaternion.copy(p.rotation);function T(){if(ei(i,dn),i.defense=i.battle=!0,!w){k=z2(i.world.data),w=Tc(u);const y=i.light.clone().applyQuaternion(p.inverse);z=Rc(r,t,a,o,s,w,y,d,l),S=C2(r,k,t,o,s,y,l),e.add(r)}z.reset(),v=new m3(p,k,w,i),r.visible=!0,c.gravity(p.rotation),document.body.classList.add("battle","defense")}function R(y,g){const A=v.fired,C=v.eliminations,D=v.damage,q=v.respawn,U=v.quake;v.advance(i,y,g),q&&!v.respawn&&n(),v.fired!==A&&f.event("pulse"),(v.eliminations!==C||!q&&v.respawn||v.quake>U)&&f.event("break"),v.damage>D&&(i.jolt=.55,f.event("impact")),v.quake&&(i.jolt=Math.max(i.jolt,v.quake*.54))}function M(y){if(!i.battle){r.visible&&z&&(r.visible=!1,z.badge.visible=!1,c.gravity(null),document.body.classList.remove("battle","defense"),a.shared.flashLight.value.w=a.shared.ionLight.value.w=0,a.shared.occlusion.value=1,b(null));return}r.position.subVectors(p.origin,i.position),r.updateMatrixWorld(),h.copy(y.position).applyQuaternion(p.inverse).add(v.pilot.p),Pl(v,h),y.position.subVectors(h,v.pilot.p).applyQuaternion(r.quaternion),y.updateMatrixWorld(),z.update(v,y),S.update(v.pilot.p,v),b(v,r,y)}function x(){if(!i.battle)return{};const y=v;return h.copy(i.up).applyQuaternion(m.copy(i.orientation).invert()),{battle:{bank:Math.atan2(h.x,h.y),convoyLosses:y.convoys.filter(g=>g.death&&!g.delivered).length,landed:y.landed,reserveLaunches:y.reinforcements,turning:!!y.align,guards:y.relays.map(g=>g.guards.filter(A=>!A.death).length),time:y.time,phase:y.phase,stage:y.stage,remaining:y.enemies,complete:y.complete,throttle:i.lever,jet:i.jet,drift:i.drifting,airbrake:i.airbrake,boost:i.boost,fired:y.fired,hits:y.streak,eliminations:y.eliminations,shield:y.shield,hull:y.pilot.hp,lost:y.lost,respawn:y.respawn,ships:y.vessels.filter(g=>!g.death).length,fighters:y.craft.filter(g=>!g.death&&!g.waiting).length,objective:y.priority?.name,intercepts:y.intercepts,relays:y.relays.map(g=>g.hp),runwayLaunches:y.runwayLaunches,nodes:y.nodes.map(g=>g.hp),buildings:k.buildings}}}return{start:T,step:R,update:M,stats:x,get readout(){return v},get mirror(){return i.battle?S?.mirror:null}}}const v3=""+new URL("radiance-CuLys0W5.gz",import.meta.url).href;function b3(){const e=[],t=[],a=[];function i(u,d){const c=e.length/3;for(let l=0;l<=38;l++){const n=l/38,r=n*n;for(let p=0;p<=62;p++){const h=p/62,b=h*Math.PI*2;let m,v,w;if(u)if(u===1){const k=2.01+7.22*h,z=-5.31+.941*(k-1.91)+.068*(k-5.5)**2;m=d*(k+r*(.49+3.79*h)),v=-.63-.096*(k-4)+.05*Math.pow(Math.max(0,k-7.2),2),v+=Math.sqrt(r)*4.12+1.63*r,w=z+16.1*r}else{const k=.029+(1.24+r*.96)*Math.sqrt(r);m=d*(9.06+3.9*r)+Math.cos(b)*k,v=-.52+Math.sin(b)*k+.67*r,w=2.57+19.3*r}else{const k=Math.sqrt(r)*3.51+4.32*r;m=k*Math.cos(b)*(1+.43*r),v=-.153+k*Math.sin(b)*(.84-.14*r),w=-11.02+28.47*r}if(e.push(m,v,w),t.push(h,r,u),p<62&&l<38){const k=c+l*63+p;a.push(k,k+1,k+62+1,k+1,k+62+2,k+62+1)}}}}i(0,0);for(const u of[-1,1])i(1,u),i(2,u);const f=new R0;return f.setAttribute("position",new Ae(e,3)),f.setAttribute("flow",new Ae(t,3)),f.setIndex(a),f.computeVertexNormals(),f}const g3=`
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
}`,y3=`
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
}`;function w3(e){const t=new R0,a=[],o=[],s=le(672);for(let f=0;f<198;f++){const u=f%2?1:-1,d=s(2.76,9.3),c=s(.5,1.2),l=-4.6+(d-1.91)*.98,n=s(-.68,-.3);a.push(d*u,n,l,d*u,n,l);const r=s();for(let p=0;p<2;p++)o.push(r,c,p)}t.setAttribute("position",new Ae(a,3)),t.setAttribute("spin",new Ae(o,3));const i=new we({uniforms:e,transparent:!0,depthWrite:!1,blending:gt,vertexShader:`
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
 }`});return new ci(t,i)}function M3(e,t){const a={noise:{value:t},time:{value:0},heat:{value:0},cabin:{value:0}},o=new we({uniforms:a,vertexShader:g3,fragmentShader:y3,transparent:!0,side:wt,forceSinglePass:!0,blending:gt,depthWrite:!1}),s=new Be(b3(),o);return s.add(w3(a)),e.add(s),s.visible=!1,function(f,u,d){s.visible=f.heat>.071,a.heat.value=f.heat,a.time.value=u,a.cabin.value=d}}const{smoothstep:Hs}=se,Io=F(),Ks=F(),k3=F(),Gs=new pe,La=[[10,Dl-1940,-246],[31,89500,-1010],[85,38200,-920],[115,14900,-565],[144,5050,-202],[162,2120,-168],[180,112,0]];function z3(e,t){for(let a=1;a<La.length;a++){const[o,s,i]=La[a-1],[f,u,d]=La[a];if(e>f&&a!==La.length-1)continue;const c=f-o,l=_e((e-o)/c,0,1);t.alt=s+(u-s)*l*l*(3-2*l)+c*l*(1-l)*((1-l)*i-l*d),t.slope=6*l*(1-l)*(u-s)/c+(1-4*l+3*l*l)*i+l*(3*l-2)*d;return}}const wn={x:0,y:0,pitch:0,yaw:0,roll:0,thrust:0,brake:!1,boost:!1};function S3(e){const t=ia(),a=ia(),o={...wn,boost:!0};function s(c){ra(c.position,t),c.altitude=t.height,c.elevation=t.height>6e3?0:Math.max(0,Qa(e,t.x,t.y)),c.battle&&c.defense&&t.height<6e3&&(c.elevation=Wo(699500-t.y,-15600-t.x,c.elevation,e)),c.clearance=c.altitude-c.elevation,c.up.copy(t.up),c.downrate=-c.velocity.dot(t.up),c.air=Math.exp(-Math.max(0,c.altitude)/5900),c.range=c.position.length(),c.travel=c.battle?0:Hs(c.range,4800,16e3)}function i(c,l,n){let r=0;for(let p=0;p<=16;p++){const h=p*.27*n;ra(k3.copy(c.position).addScaledVector(l,h),a),r=Math.max(r,Qa(e,a.x,a.y)-.245*h)}return r+Hs(r,0,165)*58}function f(c,l,n){if(s(c),!c.guided)return l;const r=c.routeTime+=n;if(r<10)return{...wn,boost:!0};const{up:p,ahead:h,right:b,height:m}=t,v=c.velocity.length();z3(r,t);const w=_e((r-130)/44,0,1)*Math.PI*2,k=.228*Math.sin(w)*Math.sin(w*.5),z=.051*Math.sin(w)*Math.sin(w*.5);Io.copy(h).multiplyScalar(Math.cos(z)).addScaledVector(b,Math.sin(z));const S=m<5300?i(c,Io,v)+110:0,T=Math.max(t.slope+(t.alt-m)*.62,(S-m)*1.46),R=_e(T/Math.max(440,v),-.72,.65);return Io.multiplyScalar(Math.sqrt(1-R*R)).addScaledVector(p,R),Gs.copy(c.orientation).invert(),Io.applyQuaternion(Gs),Ks.copy(p).applyQuaternion(Gs),o.yaw=_e(-Math.atan2(Io.x,-Io.z)*3.1,-.66,.66),o.pitch=_e(Math.asin(_e(Io.y,-1,1))*3.1,-.67,.67),o.roll=_e((Math.atan2(-Ks.x,Ks.y)+k)*1.62,-.48,.48),o}function u(c,l){if(!c.travel)return;const n=c.velocity.length(),r=c.air,p=(c.guided?.00115:2875e-7)*r*n*n*c.travel;c.drag=p,n>.001&&c.velocity.multiplyScalar(1/(1+p*l/n));const h=Math.min(1,Math.sqrt(r)*Math.pow(n/3760,3)*6);if(c.heat+=(h-c.heat)*O0(h>c.heat?1.65:.34,l),!c.assist&&!c.guided&&c.velocity.addScaledVector(c.up,-7.48*l*(z0/(z0+c.altitude))**2*c.travel),c.clearance<4200&&c.assist&&!c.guided){const b=-c.velocity.dot(c.up);if(b>0){const m=Math.sqrt(610*Math.max(0,c.clearance-35));b>m&&c.velocity.addScaledVector(c.up,Math.min(b-m,360*l))}}}function d(c){s(c);const l=c.lens?Math.max(c.minClearance,1+21*Hs(c.velocity.length(),0,108)):22;if(c.clearance>=l)return;const n=-c.velocity.dot(c.up);c.position.addScaledVector(c.up,l-c.clearance),n>0&&c.velocity.addScaledVector(c.up,n*1.04),n>10&&(c.jolt=Math.min(1,n/110)),s(c)}return{drive:f,atmosphere:u,contact:d,survey:s,data:e}}function A3(e,t){const a=ia(),o=F();t.wrapS=t.wrapT=q1;const s=$0.clone(),i={climate:{value:new i1(1,1,0,0)},terrainBase:{value:o},planetUp:{value:a.up},mapEast:{value:a.right},mapNorth:{value:a.ahead},cartesian:{value:new w0},terrainTime:{value:0},altitude:{value:0},noise:{value:e},solar:{value:$0},weather:{value:t},heating:{value:0},engagement:{value:0},harborActive:{value:0},cityRoof:{value:null},streetAtlas:{value:null},exposure:{value:0}};function f(u,d,c){ra(u.position,a),o.copy(d),i.cartesian.value.set(a.x,a.y),i.altitude.value=a.height,i.terrainTime.value=c,i.heating.value=u.heat,i.engagement.value=+!!u.battle,i.harborActive.value=+!!(u.battle&&u.defense),i.exposure.value=u.ev+(i.harborActive.value?.51*(1-se.smoothstep(a.height,3200,15600)):0),u.light?$0.copy(u.light):$0.copy(s),i.climate.value.fromArray(u.climate)}return{params:i,frame:a,update:f}}const ks=`
vec3 groundLight(float sourceHeight) {
  float twilight=smoothstep(-.232,.023,sourceHeight);
  return mix(vec3(.113,.139,.197),vec3(1.),twilight);
}
vec3 nightAir(float sourceHeight) {
  return vec3(.008,.013,.028)*(1.-smoothstep(-.205,.013,sourceHeight));
}
`,io=`
${ks}
const float R=${z0.toFixed(5)};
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
        // A long column approaches a finite source radiance. Adding
        // haze to the whole return washes the glint and the shadows
        // out at the same rate.
        float veil=forwardMist*humidLayer*low*(.36+.61*shortPath);
        col=mix(col,vapor*(.46+.51*glitter),veil*.66);
      }
    }
    // At first contact the planet is still dark. The column tangent
    // to each ray, not the observer's height, sets which wavelengths
    // penetrate the lower layers. Scale heights here follow the ratio
    // of the simulated planet's radius to Earth's.
    float onset=smoothstep(-.059,-.018,depression)*(1.-smoothstep(.015,.098,depression));
    float transit=onset*smoothstep(.61,.92,align)*orbit;
    if(transit>.001){
      float km=max(hKm,0.);
      float molecular=exp(-km/.654);
      float suspended=exp(-km/.163);
      vec3 tau=vec3(6.2,15.17,38.46)*molecular+vec3(68.,96.,132.)*suspended;
      vec3 transmission=exp(-tau);
      float horizon=smoothstep(-.34,.38,hKm)*smoothstep(-.087,-.016,at);
      vec3 blue=vec3(.066,.664,2.45)*(1.-transmission)*exp(-tau*.231);
      vec3 ember=vec3(2.55,.744,.018)*exp(-abs(hKm-.79)*3.39);
      float glow=exp(-solarDisk*63.)*smoothstep(-.028,.001,depression);
      vec3 beam=vec3(15.4,3.94,.089)*exp(-abs(hKm-.64)*1.71)*glow;
      // The refracted image of the last part of the disc is compressed
      // against the low aerosol layer. It remains visible briefly
      // after the geometric centre of the sun has set.
      float refracted=length(d-solar-.0034*observer);
      float arc=1.-smoothstep(.0041,.0066,refracted);
      float diffuse=exp(-refracted*131.);
      vec3 glint=vec3(41.,9.5,.045)*(arc+.18*diffuse)*exp(-abs(hKm-.32)*1.53);
      vec3 scatter=(blue+ember+beam)*horizon+glint*smoothstep(-.023,-.006,depression);
      vec3 direct=skyRay?color*transmission:col*.085;
      col=mix(col,direct+scatter,transit);
    }
  }
  return mix(color,col,visible);
}
`;function T3(){const a=new Uint8Array(2304),o=new Float64Array(2304),s=new Uint8Array(2304),i=le(21558),f=[];for(let n=-6;n<=6;n++)for(let r=-6;r<=6;r++)f.push([r+48,n+48,Math.exp(-(r*r+n*n)/(2*1.44*1.44))]);function u(n,r){a[n]=r;const p=n%48,h=Math.floor(n/48),b=r?1:-1;for(const[m,v,w]of f)o[(p+m)%48+48*((h+v)%48)]+=b*w}function d(n){let r=-1,p=-1/0;for(let h=0;h<2304;h++){if(a[h]!==n)continue;const b=n?o[h]:-o[h];b>p&&(p=b,r=h)}return r}const c=2304/8;for(let n=0;n<c;){const r=Math.floor(i(0,2304));a[r]||(u(r,1),n++)}for(let n=0;n<2304;n++){const r=d(1);u(r,0);const p=d(0);if(u(p,1),r===p)break}const l=a.slice();for(let n=c-1;n>=0;n--){const r=d(1);u(r,0),s[r]=Math.floor(256*n/2304)}for(let n=0;n<2304;n++)l[n]&&u(n,1);for(let n=c;n<2304;n++){const r=d(0);u(r,1),s[r]=Math.floor(256*n/2304)}return new r1(s,48,48,ua)}let x1;function R3(){return x1||(x1=T3(),x1.wrapS=x1.wrapT=q1,x1.needsUpdate=!0),x1}function C3(){const t=new Float32Array(2097152),a=le(91567);for(let d=4;d<=128;d*=2){const c=Float32Array.from({length:d**3},()=>a(-1,1)),l=new Int32Array(128),n=new Int32Array(128),r=new Float32Array(128);for(let b=0;b<128;b++){l[b]=Math.floor(b*d/128),n[b]=(l[b]+1)%d;const m=b*d/128-l[b];r[b]=m*m*(3-2*m)}let p=0;const h=.58*(4/d)**.59;for(let b=0;b<128;b++)for(let m=0;m<128;m++){const v=d*(d*l[b]+l[m]),w=d*(d*l[b]+n[m]),k=d*(d*n[b]+l[m]),z=d*(d*n[b]+n[m]);for(let S=0;S<128;S++){const T=l[S],R=n[S],M=r[S],x=c[v+T]+M*(c[v+R]-c[v+T]),y=c[w+T]+M*(c[w+R]-c[w+T]),g=c[k+T]+M*(c[k+R]-c[k+T]),A=c[z+T]+M*(c[z+R]-c[z+T]);t[p++]+=h*((x+r[m]*(y-x))*(1-r[b])+(g+r[m]*(A-g))*r[b])}}}const o=new Float32Array(t.length),s=128/8,i=127;for(let d=0;d<8;d++)for(let c=0;c<8;c++)for(let l=0;l<8;l++){const n=s*(l+a(.03,.97)),r=s*(c+a(.03,.97)),p=s*(d+a(.03,.97)),h=s*a(.635,.918),b=1/(h*h);for(let m=Math.ceil(p-h);m<=p+h;m++){const v=1-(p-m)*(p-m)*b;for(let w=Math.ceil(r-h);w<=r+h;w++){const k=v-(r-w)*(r-w)*b;if(k<=0)continue;const z=((m&i)*128+(w&i))*128;for(let S=Math.ceil(n-h);S<=n+h;S++){const T=z+(S&i);o[T]=Math.max(o[T],k-(n-S)*(n-S)*b)}}}}const f=new Uint8ClampedArray(2*t.length);for(let d=0,c=0;d<128;d++)for(let l=0;l<128;l++){const n=(d*7+21&i)*128*128+(3*l+2&i)*128;for(let r=0;r<128;r++,c++){const p=n+(3*r+35&i),h=Math.min(255,Math.max(0,128+244*t[p]));f[2*c]=Math.floor(128+244*t[c]),f[2*c+1]=255*(.383*o[c]+.411*o[p])+.206*h}}const u=new Ql(new Uint8Array(f.buffer),128,128,128);return u.format=Xl,u.wrapS=u.wrapT=u.wrapR=q1,u.generateMipmaps=!0,u.minFilter=ha,u.magFilter=pa,u.needsUpdate=!0,u}const zs=`
uniform highp sampler3D cumulus;
float macro(vec2 xy,float lod){
  vec2 st=xy/vec2(786432.,393216.)+vec2(.278,.127);
  st.x+=st.y*.25;
  st.y=.52+.299*sin(5.86*st.y-.62*st.x);
  float k=textureLod(weather,st,lod).r;
  float m=textureLod(weather,st*2.67-vec2(.13,.22),lod+.1).r;
  float cover=clamp(.87*k+.32*m,0.,1.);
  float clearing=smoothstep(10000.,62000.,length(xy-vec2(0.,684000.)));
  float water=clamp(cover*clearing+climate.z,0.,1.);
  // Moist air lifts on both sides of the inlet. The valley drains
  // toward the water, leaving a gap in the broken banks offshore.
  if(harborActive>.5){
    vec2 p=vec2(699500.-xy.y,-15600.-xy.x);
    vec2 wind=vec2(.913*p.x+.408*p.y,.913*p.y-.408*p.x);
    float fetch=1.-smoothstep(10300.,31100.,length(wind*vec2(.86,1.13)-vec2(3110.,-2070.)));
    vec2 ridge=textureLod(weather,wind/vec2(31400.,57300.)+vec2(.241,.137),lod+.71).rg;
    float plume=p.x+.24*p.y+2910.*(ridge.g-.4);
    float rise=max(.81*smoothstep(4610.,13700.,-plume),smoothstep(2300.,8480.,plume));
    float offshore=smoothstep(7760.,14810.,wind.y+2430.*ridge.g);
    float lee=1.-.69*smoothstep(1800.,7350.,p.y)*smoothstep(-8000.,1800.,wind.x);
    float lift=max(max(rise*lee,offshore),.83*smoothstep(3380.,9130.,-wind.y));
    float air=.096+.281*ridge.r+.081*cover+.134*ridge.g;
    water=mix(water,.039+lift*air,fetch);
  }
  return water;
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
  return max(harborActive,wind*smoothstep(-.268,-.061,climate.z)*(1.-smoothstep(.24,.61,climate.z)));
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
// A shorter fetch between land and open water breaks the tops into
// smaller cells. Apply the same basis to both the view and solar rays.
vec3 cloudScale(){return vec3(1.)+harborActive*vec3(.21,.54,.48);}
vec3 bankCoord(vec2 uv,float h){
  // Wind shear tips the tops away from their bases.
  return cloudScale()*vec3(uv+vec2(.23,-.14)*(h-deck()),h*1.01)/9070.;
}
`,P3=`
${io}
uniform float harborActive;
${zs}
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
    vec3 raySun=cloudScale()*vec3(altSun+vec2(.23,-.14)*mu,mu*1.01);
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
  // Condensed water returns nearly neutral light. The longer lower
  // atmosphere path below the lit caps takes blue out of that return.
  float lowBeam=smoothstep(.71,.963,toward)*smoothstep(12900.,24600.,altitude);
  lowBeam*=smoothstep(.04,.307,disc)*(1.-smoothstep(.25,.575,day));
  float thickness=1.-smoothstep(.04,.67,abs(dot(n,d)));
  color*=mix(vec3(1.),vec3(1.09,.906,.621),lowBeam*(.48+.52*thickness));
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
  // Near first contact the backlit cloud shelf is seen in silhouette.
  // Use the exact angular dip here as the small-angle error at high
  // altitude is larger than the angular diameter of the sun.
  float depression=asin(clamp(dot(normalize(c),solar),-1.,1.))+acos(min(1.,R/length(c)));
  float behind=1.-smoothstep(-.11,.009,day);
  float eclipse=smoothstep(-.059,-.018,depression)*(1.-smoothstep(.015,.098,depression));
  result.rgb*=1.-.965*behind*eclipse*smoothstep(.61,.92,toward)*smoothstep(18900.,33800.,altitude);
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
  float alpha=visibility*veil*(.13+.175*line)*(1.-.76*smoothstep(3290.,6800.,altitude))*max(harborActive,smoothstep(-.26,.21,climate.z))*smoothstep(s.x,s.y,reach);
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
`;function ji(e,t,a,o,s){const i={...e,depth:{value:t},threshold:{value:R3()},logRange:o,clipAB:s,screenHeight:{value:512},pixelStep:{value:0},detailBudget:{value:0},guard:{value:new w0},basis:{value:new ni},slope:{value:new w0},from:{value:new Ve}};return new we({uniforms:i,vertexShader:a,fragmentShader:P3,depthTest:!1,depthWrite:!1})}const c1=`
uniform sampler2D heights,vegetation;
uniform highp sampler2DArray contours;
const vec2 extent=vec2(${Jt}.,${eo}.);
const vec2 finer=vec2(${j0.width}.,${j0.height}.);
const float join=${pt.blend}.;
vec2 alpineCoord(vec2 xy){return (xy-vec2(${pt.west}.,${pt.north}.))/vec2(${pt.step}.,-${pt.step}.);}
const vec2 ratio=vec2(${j0.scale});
vec2 insetCoord(vec2 address){
  vec2 p=1.-abs(fract(address*.5)*2.-1.);
  return ((p*extent-.5)-vec2(${j0.origin}))*ratio;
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
const float span=${Bo}.;
vec4 mapPhase(vec2 a){
  float c=mix(${sn},a.x,${nn});
  return vec4(.8125*a.y+1.68*c,1.32*c-.5*a.y,.25*a.y-.89*c,1.75*a.y+2.28*c);
}
// Transform slopes from image coordinates to the east/north tangent
// frame. The Jacobian is smooth enough to interpolate on the terrain grid.
vec4 mapGradient(vec2 p){
  vec2 a=(p+vec2(${rn}.,${ln}.))*(3.14159265359/span);
  vec4 k=cos(mapPhase(a))*vec4(.153,.113,.148,-.053)*3.14159265359;
  vec2 dx=vec2(1.,0.)+${nn}*vec2(1.68*k.x+1.32*k.y,-.89*k.z+2.28*k.w);
  vec2 dy=vec2(0.,1.)+vec2(.8125*k.x-.5*k.y,.25*k.z+1.75*k.w);
  return vec4(dx,dy/max(.1,cos(p.x/R)));
}
vec3 mapping(vec2 p){
  p+=vec2(${rn}.,${ln}.);
  vec2 a=p*(3.14159265359/span);
  vec4 wave=sin(mapPhase(a))*vec4(.153,.113,.148,-.053);
  vec2 shift=vec2(wave.x+wave.y,wave.z+wave.w);
  float mass=.58*sin(.82*a.x+.6875*a.y)+.36*cos(1.12*a.x-.3125*a.y)+.24*cos(2.19*a.x+.5*a.y);
  float basin=1.-smoothstep(94000.,184000.,length(p));
  float cutoff=110.+3180.*basin+max(0.,mass)*1270.+smoothstep(625000.,742000.,abs(p.x))*3500.;
  vec2 addr=.5+p/span+vec2(${ti}.0,${oi}.0)+shift;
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
  vec2 relative=xy-vec2(0.,${cn}.);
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
${r2}
float fieldHeight(vec2 xy,vec3 m,float level){
  float height=naturalHeight(xy,m,level);
  return harborActive>.5?estuary(bayPoint(xy),height,level):height;
}
float heightAt(vec2 xy,float level){
  vec3 m=distance(xy,vec2(0.,${cn}.))>16200.&&marginOf(alpineCoord(xy))<join?mapping(xy):vec3(0.);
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
`;function D3(e){const t=new S0(1,1,{minFilter:R1,magFilter:R1,depthBuffer:!1}),a=new xa,o=new Be(new Fn(2,2),new we({uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:`
      void main(){gl_Position=vec4(position,1.);}
    `,fragmentShader:`
    ${io}
    ${c1}
    ${zs}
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
    }`}));return o.frustumCulled=!1,{texture:t.texture,read(s){const i=s.getRenderTarget();s.setRenderTarget(t),s.render(o,a),s.setRenderTarget(i)}}}const Fi=`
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
`,Li=`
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
`;function E3(e){const o=new Ve,s=new i1,i=new S0(256,256,{depthBuffer:!1}),f=new w0;let u=-1/0;const d={standOrigin:{value:f},standMap:{value:i.texture}},c=new xa,l=new Be(new Fn(2,2),new we({uniforms:{...e,standOrigin:d.standOrigin},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
    void main(){ st=uv; gl_Position=vec4(position,1.); }`,fragmentShader:`
    ${io}
    ${c1}
    ${zs}
    ${Fi}
    ${Li}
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
    }`}));return l.frustumCulled=!1,{uniforms:d,refresh(n){const{cartesian:r,solar:p,climate:h,terrainTime:b}=e,m=b.value;if(u<=m&&m-u<1.4&&f.distanceToSquared(r.value)<320**2&&s.equals(h.value)&&o.distanceToSquared(p.value)<1e-6)return;f.copy(r.value).divideScalar(16).round().multiplyScalar(16),s.copy(h.value),o.copy(p.value),u=m;const v=n.getRenderTarget();n.setRenderTarget(i),n.render(l,c),n.setRenderTarget(v)}}}function q3(e,t,a,o){const s=le(18017),i=F(.014,.412,.031);e(F(-.024,-.171,-.03),F(.011,.23,-.013),.041,.024,7),e(F(.011,.222,-.013),i,.025,.022,7);function f(u,d,c){const l=s(0,Z);c=Math.round(c*1.466);for(let n=0;n<c;n++){const r=(n+s(.09,.89))/c,p=l+n*2.399963+s(-.138,.138),h=F(Math.cos(p),0,Math.sin(p)),b=F(-h.z,0,h.x),m=s(.04,.33)+r*1.31,v=.137+Math.pow(r,1.8)*2.32+s(0,.36),w=d*s(.73,1.25)*(1-.41*r*r),k=w*s(.023,.044),z=s(-.72,.68),S=u.clone().addScaledVector(h,.014);S.y-=r*.093;const T=2+r*.738+s(-.062,.062);for(let R=0;R<=4;R++){const M=R*.25,x=m+M*v,y=h.clone().multiplyScalar(Math.sin(x));if(y.y=Math.cos(x),R>0){const q=x-.125*v;S.addScaledVector(h,.25*w*Math.sin(q)),S.y+=.25*w*Math.cos(q),S.addScaledVector(b,z*M*w*.058)}const g=b.clone().applyAxisAngle(y,z*M),A=g.clone().cross(y),C=k*(1-.992*M*M),D=a.length/3;for(const q of[-1,1]){const U=S.clone().addScaledVector(g,q*C),L=A.clone().addScaledVector(g,q*.36).normalize();t(U,L,(q+1)*.5,M,T)}R>0&&o.push(D-2,D-1,D,D,D-1,D+1)}}}for(const[u,d,c,l,n]of[[-.156,.707,.134,.28,68],[.176,.764,-.023,.226,61],[-.017,.969,-.136,.293,93],[.088,.564,.136,.195,49]]){const r=F(u,d,c),p=F(u*.54,d*.58+.145,c*.86);e(i,p,.016,.021,6),e(p,r,.021,.014,6),f(r,l,n)}for(let u=0;u<7;u++){const d=u*2.4,c=F(.079*Math.sin(d),-.026,.079*Math.cos(d)),l=F(Math.sin(d)*s(.124,.238),s(.244,.517),Math.cos(d)*s(.126,.251)),n=l.clone().add(F(.086,s(.013,.079),-.029));e(c,l,.0011,817e-6,3),e(l,n,826e-6,51e-5,3);for(let r=0;r<19;r++){const p=l.clone().lerp(n,r/19),h=r*.737+u,b=p.clone().add(F(s(.017,.055),s(-.024,.035),Math.cos(h)*.029)),m=F(Math.sin(h)*.00293,.00216,Math.cos(h)*.00291),w=b.clone().sub(p).normalize().clone().cross(m).normalize(),k=a.length/3;for(let z of[-1,1])t(p.clone().addScaledVector(m,z*.32),w,.5*z+.5,.33,3.11),t(b.clone().addScaledVector(m,z),w,.5*z+.5,.95,3.11);o.push(k,k+1,k+2,k+2,k+1,k+3)}}for(let u=0;u<6;u++){const d=2.4*u;f(F(.147*Math.sin(d),.073,.16*Math.cos(d)),s(.133,.27),32)}}function j3(){const e=document.createElement("canvas");e.width=e.height=1536;const t=e.getContext("2d");t.scale(2,2);const a=le(6599);for(let s=0;s<4;s++){let f=function(u,d,c,l,n){const r=Math.sin(c),p=-Math.cos(c),h=r*l,b=p*l;t.lineWidth=.8+n*n*.21,t.strokeStyle=i(74,110,8),t.beginPath(),t.moveTo(u,d),t.quadraticCurveTo(u+h*.53+l*.042,d+b*.5,u+h,d+b),t.stroke();const m=n>1?6:n?5:9;for(let v=0;v<m;v++){const w=.15+.85*((v+a(.12,1))/m),k=v%2?1:-1,z=c+k*a(.32,1.26),S=u+h*w,T=d+b*w;if(n>0){if(n>1&&a()<.141)continue;f(S,T,z*.853,l*a(.44,.82)*(1.08-w*.54),n-1)}else{const R=a(.39,1.31)*(.71+.32*w),M=a(1.92,5.33)*(s===0?.66:1),x=a(48,228),y=a(121,249),g=a(.82,2.34),A=Math.sin(5.7*S)*.26*g;t.save(),t.translate(S,T),t.rotate(z-Math.PI*.5);for(let C of[-1,1]){const D=g*C*(1+.18*Math.cos(T+C));t.fillStyle=i(157*R*(1+C*.119),x*(1+C*.226),y),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(.57*M,D*.87+A,1.26*M,D*1.29,2.21*M,A),t.quadraticCurveTo(M,A*.11,0,0),t.fill()}t.strokeStyle=i(199*R,x*1.25,y*.76),t.lineWidth=.43,t.beginPath(),t.moveTo(-.21,0),t.quadraticCurveTo(M,A*.11,2.19*M,A),t.stroke(),t.restore()}}};t.save(),t.translate(s%2*384,Math.floor(s/2)*384),t.beginPath(),t.rect(4,4,376,376),t.clip();const i=(u,d,c)=>"rgb("+[u,d,c].map(Math.floor).join(",")+")";f(192,382,a(-.074,.074),224,3),s===2&&f(192,378,(s%2?1:-1)*.61,170,3),t.restore()}const o=new xs(e);return o.anisotropy=4,o}function F3(e,t=!1,a=!1){const o=le(95053),s=[],i=[],f=[],u=[],d=(h,b,m,v,w)=>{s.push(...h.toArray()),i.push(...b.toArray()),f.push(m,v,w)},c=F(0,1,0),l=le(32145);function n(h,b,m,v,w=4){const k=b.clone().sub(h),z=k.length(),S=k.normalize(),T=F().crossVectors(S,Math.abs(S.z)<.8?F(0,0,1):c).normalize(),R=F().crossVectors(S,T).normalize(),M=w>5?7:w===5?5:m>=.005?2:1;let x=s.length/3;for(let y=0;y<=M;y++){const g=y/M,A=Math.sin(g*Math.PI),C=A*z,D=h.clone().lerp(b,g).addScaledVector(T,C*l(-.084,.084)).addScaledVector(R,C*l(-.067,.067)),q=(m+(v-m)*g)*(1+A*l(-.23,.22));for(let U=0;U<=w;U++){const L=Z*U/w,j=T.clone().multiplyScalar(Math.cos(L)).addScaledVector(R,Math.sin(L));if(d(D.clone().addScaledVector(j,q),j,U/w,g*z/Math.max(.03,6*m),-1),y&&U<w){let N=x+U;u.push(N-w-1,N,N-w,N-w,N,N+1)}}x+=w+1}}function r(h,b,m,v,w){const k=b.clone().cross(c).normalize().applyAxisAngle(b.clone().normalize(),v),z=k.clone().cross(b).normalize(),S=s.length/3,T=o(-.23,.27),R=.44+o(.11,.58);for(let M=0;M<=2;M++)for(let x=0;x<=2;x++){const y=x*.5-.5,g=M*.5,A=h.clone().addScaledVector(b,g).addScaledVector(k,y*m).addScaledVector(z,(y*y*T*2+.073*Math.sin(g*Math.PI))*m).addScaledVector(c,-.13*g*g*m),C=z.clone().addScaledVector(k,-4*y*T).addScaledVector(c,g*.24).normalize();if(d(A,C,(w%2+x*.5)/2,(Math.floor(w/2)+g)/2,R*(.82+.33*g)),x<2&&M<2){const D=S+M*3+x;u.push(D,D+1,D+3,D+3,D+1,D+4)}}}const p=h=>F(.025*Math.sin(10*h),h,.037*Math.sin(h*6.1));if(a)q3(n,d,s,u);else{const h=[-.32,.028,.16,.31,.46,.62,.81,.98],b=[.041,.022,.017,.013,.011,.009,.006,.0018];if(t)for(let m=0;m<10;m++){const v=m*2.399,w=F(Math.cos(v),0,Math.sin(v)),k=F(-w.z,0,w.x),z=w.clone().multiplyScalar(o(.17,.62)).addScaledVector(c,o(.27,.74));n(F(0,-.08,0),z,.014,.004,3);for(let S=0;S<5;S++){const T=w.clone().multiplyScalar(o(.13,.39)).addScaledVector(c,o(.12,.54)).addScaledVector(k,o(-.29,.29));r(z.clone().multiplyScalar(.28+.18*S),T,o(.39,.78),o(0,Math.PI),S%4)}}else{const m=[],v=le(2831);for(let z=0;z<7;z++){const S=Z*z/7+v(-.29,.23),T=p(v(.051,.098)),R=F(Math.cos(S),0,Math.sin(S)).multiplyScalar(v(.047,.086));R.y=v(.002,.023),n(T,R,v(.011,.021),.0092,7);for(let M of[-1,1]){const x=S+M*v(.2,.84),y=F(Math.cos(x),0,Math.sin(x)).multiplyScalar(v(.039,.086)).add(R);y.y=v(-.037,-.017),n(R,y,M>0?.009:.006,.0019,5)}}for(let z=0;z<19;z++){let S=(z+.47)/19;const T=z*2.399+o(-.204,.204),R=.251+S*.61+o(-.022,.022);m.push(R);const M=p(R),x=o(.18,.309)*Math.pow(Math.sin(Math.PI*S*.855+.364),.56),y=F(Math.sin(T),0,Math.cos(T)),g=F(y.z,0,-y.x),A=M.clone().addScaledVector(y,x*.48).addScaledVector(c,o(.029,.138)),C=A.clone().addScaledVector(y,x*.42).addScaledVector(g,o(-.039,.039)).addScaledVector(c,o(.036,.125));n(M,A,.0113*(1-.48*S),.0064*(1-.58*S),5);const D=A.clone().addScaledVector(g,(z%2?1:-1)*.078).addScaledVector(c,.116);n(A,D,.0037,.00143,3);for(let q=0;q<3;q++){const U=D.clone().addScaledVector(y,.067).addScaledVector(g,(q-1)*.087).addScaledVector(c,.078);n(D,U,.00151,36e-5,3),r(U,y.clone().multiplyScalar(.073).addScaledVector(g,(q-1)*.088).addScaledVector(c,.124),.183,z*2.64+q*1.214,z%4)}n(A,C,.0057*(1-.49*S),.002,3);for(let q=0;q<3;q++){let U=A.clone().lerp(C,q*.5);const L=y.clone().addScaledVector(g,(q-1)*o(.58,1.55)).normalize(),j=o(.099,.173),N=U.clone().addScaledVector(L,j*.68).addScaledVector(c,o(.021,.066));n(U,N,.0031,88e-5,3);const B=N.clone().addScaledVector(L,.077).addScaledVector(g,-.096+.087*q);n(N,B,.00172,29e-5,3);for(let P=0;P<3;P++){const V=N.clone().lerp(U,.91-P*.208),E=L.clone().multiplyScalar(o(.55,1.23)).addScaledVector(c,o(-.47,.92)).addScaledVector(g,o(-.91,.91)),I=o(.089,.175);r(V,E.normalize().multiplyScalar(I),I*o(.81,1.3),P*1.775+o(-.91,.91),Math.floor(o(0,4)))}}}const w=14,k=h.concat(m).sort((z,S)=>z-S);for(let z=0;z<k.length;z++){let S=k[z],T=p(S),R=Math.max(1,h.findIndex(x=>x>=S));const M=se.lerp(b[R-1],b[R],(S-h[R-1])/(h[R]-h[R-1]));for(let x=0;x<=w;x++){let y=Z*x/w,g=F(Math.cos(y),0,Math.sin(y)),A=s.length/3;d(T.clone().addScaledVector(g,M*(1+.14*Math.sin(y*5+S*33)+.083*Math.sin(3*y-S*13))),g,x/w,S*6,-1),x<w&&z<k.length-1&&u.push(A,A+w+1,A+1,A+1,A+w+1,A+w+2)}}}}e.setAttribute("position",new Ae(s,3)),e.setAttribute("normal",new Ae(i,3)),e.setAttribute("growth",new Ae(f,3)),e.setIndex(u)}const va=`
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
}`;function L3(e,t,a,o,s){const i=new Ln,f=new Be(o,a);f.frustumCulled=!1,i.add(f);const u=new Be(s.list.caster,s.caster);u.frustumCulled=!1,i.add(u);const d=new S0(1024,1024,{format:ua,type:l1,minFilter:R1,magFilter:R1}),c=new xa(-35,35,35,-35,.05,160),l=new v0,n=F(),r=F(),p=F(),h=new ke;let b=-1/0,m=!1,v=1/0;const w=F(),k=F(),z=new w0;return function(T){const{solar:R,planetUp:M,terrainBase:x,cartesian:y,craftHeight:g,shadeMap:A,groveVP:C,mapGain:D,mapEast:q,mapNorth:U}=e;if(D.value=0,!t.visible||R.value.dot(M.value)<.025)return;const L=e.terrainTime.value;if(D.value=1-se.smoothstep(g.value,58,89),L>=b&&L-b<1/30&&z.equals(y.value)&&k.equals(x.value)&&w.equals(R.value)&&v===e.altitude.value&&m===s.stand.visible)return;b=L,v=e.altitude.value,m=s.stand.visible,z.copy(y.value),w.copy(R.value),k.copy(x.value),c.up.copy(Math.abs(R.value.dot(M.value))>.95?U.value:M.value),r.crossVectors(c.up,R.value).normalize(),p.crossVectors(R.value,r);const j=n.copy(x.value).addScaledVector(M.value,-g.value+6);for(const P of[r,p]){const V=y.value.x*q.value.dot(P)+y.value.y*U.value.dot(P),E=70/1024;j.addScaledVector(P,Math.round(V/E)*E-V)}c.position.copy(j).addScaledVector(R.value,80),c.lookAt(j),c.updateMatrixWorld(),h.makeScale(1/35,1/35,-1/160),C.value.multiplyMatrices(h,c.matrixWorldInverse);const N=T.getClearAlpha(),B=T.getRenderTarget();T.getClearColor(l),T.setRenderTarget(d),T.setClearColor(16777215,1),T.clear(),u.visible=s.stand.visible,T.render(i,c),T.setRenderTarget(B),T.setClearColor(l,N),A.value=d.texture}}const Vi=e=>.163*e-3.68*(1-Math.cos(.234*Math.max(0,e-4.7))),Qs=e=>16.21-.028*Math.max(0,-e-3)**2-.023*Math.max(0,e-15)**2;function Ii(e){return .307*e+.391*Math.sin(1.24*e)+.216*Math.sin(2.769*e)}function Ui(e,t,a){if(e<76||e>138||t<684016||t>684069)return!1;const o=e-112;if(o>-12&&o<25&&Math.abs(t-684056+Vi(o))<(a?2.01:1.96))return!0;const s=e-108;return s<9&&s>-31&&Math.abs(t-684041+Ii(s))<(a?2.19:1.87)}const V3=`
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
}`;function I3(e,t){const a=new ae,o=le(21995),s=4801856,i=8159864,f=5393986,u=(l,n,r)=>[l,Qs(l)+r,n+Vi(l)];for(let l=-74;l<160;l++){const n=l*.15;a.box(...u(n+.075,0,-.046),.145,.092,2.39,ne(6903625,o(.58,1.173)),[0,0,Math.atan((Qs(n+.15)-Qs(n))/.15)]);for(const r of[-1,1])l%2===0&&a.tube(...u(n+.071,r*1.027,.002),.011,.004,8087893,7,[Math.PI/2,0,0])}for(let l=-7;l<16;l++){const n=1.5*l;a.box(...u(n,0,-.149),.134,.147,2.69,s);for(const r of[-1,1]){const p=1.164*r;for(let h=0;h<3;h++){const b=n+.5*h;for(const[m,v,w,k]of[[-.177,.153,s,.185],[.119,.059,f,.055],[1.041,.059,s,.062],[1.096,.049,i,.037]])a.beam(u(b,p,m),u(b+.5,p,m),v,w,k)}a.box(...u(n,p,-1.25),.129,2.58,.137,ne(3157029,.86)),a.box(...u(n,p,.501),.084,1.109,.104,ne(7623994,o(.68,1.06))),a.box(...u(n,p,1.035),.099,.058,.123,s),a.box(...u(n,p,.103),.086,.206,.136,f);for(const h of[.051,.162,.971])a.tube(...u(n,p-.053*r,h),.014,.038,i,7);for(let h=1;h<14;h++){const b=n+1.5*h/14;a.box(...u(b,p,.58),.011,.924,.011,ne(6182729,o(.68,1.09)))}}}const d=new we({uniforms:t,side:wt,vertexColors:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      ${io}
      ${c1}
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
      ${va}
      ${ks}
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
      }`}),c=a.mesh(e,d,!1);return c.frustumCulled=!1,l=>{const n=t.cartesian.value;c.visible=l.altitude<182&&Math.abs(n.x-112)<207&&Math.abs(n.y-684056)<202}}function U3(e,t){const a=[],o=[],s=[],i=[],f=le(321375);function u(r,p,h,b,m){a.push(r.x,r.y,r.z),o.push(p.x,p.y,p.z),s.push(h,b,m)}function d(r,p,h,b=1){const m=new qo(r.map(([R,M,x])=>F(R,x,-M))),v=m.getLength(),w=Math.min(63,Math.ceil(v*(b===1?11:6))+2),k=m.computeFrenetFrames(w,!1),z=m.getSpacedPoints(w),S=b===1?17:9,T=f(0,11.8);for(let R=0;R<=w;R++){const M=R/w,x=k.normals[R],y=k.binormals[R];let g=a.length/3;const A=(p+(h-p)*M)*(.979+.099*Math.sin(29*M+T)+f(-.04,.04)),C=[];for(let D=0;D<=S;D++){const q=D/S*Z,U=x.clone().multiplyScalar(Math.cos(q)).addScaledVector(y,Math.sin(q)),L=.095*Math.sin(q*4+.81*R)+.104*Math.sin(q*7+M*8+T),j=z[R].clone().addScaledVector(U,A*(1+L));if(u(j,U,T+D/S,v*M/(.159+6*p),0),C.push({p:j,n:U}),R<w&&D<S){const N=g+D;i.push(N,N+S+1,N+1,N+1,N+S+1,N+S+2)}}z[R].knots=C}for(const R of z)for(const{p:M,n:x}of R.knots)if(!(x.y<-.18||f()>.51+.61*x.y))for(let y=0;y<(b===1?9:3);y++){const g=M.clone().addScaledVector(x,-.008);g.x+=f(-.033,.033),g.z+=f(-.041,.041);const A=f(.0015,.0076),C=g.clone().addScaledVector(x,f(.011,.068));C.y+=f(-.051,.021),C.x+=f(-.023,.027);const D=a.length/3,q=f(.313,1.19);u(g,x,T,0,q*.4),u(C,x,T,1,q),u(g.add(F(A,.001,-A*.71)),x,T,0,q*.451),i.push(D,D+1,D+2)}}d([[118.03,56.92,14.65],[117.831,56.903,16.59],[117.519,57.079,17.96],[117.211,57.512,19.2],[117.321,58.123,23.89],[118.61,59.024,25.36]],.276,.102),d([[117.39,57.26,18.38],[116.75,58.42,18.71],[115.71,58.67,18.955],[115.3,58.98,19.57]],.096,.008,2),d([[117.29,57.449,19.11],[118.59,56.72,19.63],[118.956,54.5,20.212],[119.8,53.9,20.741]],.163,.019,2),d([[121.5,53.11,14],[121.77,53.64,16.91],[121.72,53.174,19.34],[121.951,52.814,22.71],[120.66,52.56,26.24]],.322,.065),d([[145.45,85.51,14.421],[144.47,85.52,15.492],[143.55,85.54,15.754],[143.02,85.382,15.391],[142.52,85.63,15.248],[141.889,85.442,15.03],[141.06,85.82,14.683]],.17,.063),d([[143.41,85.509,15.624],[143.641,85.127,16.497],[143.47,84.84,17.05],[142.941,84.64,17.456],[142.79,84.021,18.279]],.078,.021),d([[143.477,84.84,17.05],[143.163,84.704,16.772],[142.875,84.506,16.677],[142.51,84.083,16.323]],.046,.009,2),d([[142.27,85.55,15.145],[141.934,85.12,15.27],[141.168,85.35,15.396],[140.83,85.98,15.149]],.044,.011,2),d([[104.102,45.52,11.87],[103.696,44.61,12.89],[103.522,43.337,12.659],[103.972,42.493,12.461],[103.471,41.74,11.99]],.181,.098),d([[103.51,43.471,12.69],[104.036,43.481,13.212],[104.05,44.271,13.63],[104.22,45.14,13.693],[104.642,45.16,13.41]],.103,.037),d([[103.521,43.337,12.659],[103.41,42.873,12.973],[102.811,42.06,13.142],[102.371,41.812,13.99]],.071,.011,2);const c=new R0;c.setIndex(i);for(const[r,p]of[["position",a],["normal",o],["basis",s]])c.setAttribute(r,new Ae(p,3));const l=new we({uniforms:t,side:wt,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    ${io}
    ${c1}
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
    ${va}
        ${ks}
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
    }`}),n=new Be(c,l);return n.frustumCulled=!1,e.add(n),r=>{const{x:p,y:h}=t.cartesian.value;n.visible=r.altitude<103&&Math.abs(p-119)<105&&Math.abs(h-684058)<105}}function _3(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const t=e.getContext("2d"),a=le(8991);function o(i,f,u){return"rgb("+Math.floor(i)+","+Math.floor(f)+","+Math.floor(u)+")"}for(const i of[-1,1])for(let f=0;f<63;f++){const u=(f+a(.1,.85))/64,c=208*((.173+.827*Math.pow(Math.sin(Math.PI*u),.53))*(.78+.69*(1-u)))*a(.84,1.1),l=a(-18,12),n=24+68*u+a(-7,9),r=907-854*u,p=a(.64,1.05);for(let h=0;h<31;h++){const b=h/31,m=1-b,v=256+i*c*b,w=r-n*b+l*b*m*4;for(const k of[-1,1]){const z=(8.7+2.1*k)*Math.pow(m,.27)*a(.69,1.14),S=p*a(.79,1.16);t.beginPath(),t.moveTo(v,w+k),t.quadraticCurveTo(v+i*2,w+z*k*.753,v+i*z*1.52,w+z*k),t.quadraticCurveTo(v+i*9.46,w+k*z*.47,v+i*5,w-1),t.fillStyle=o((187-39*k)*S,128+i*k*61,156*S+46*b),t.fill()}}t.beginPath(),t.moveTo(256,r),t.quadraticCurveTo(256+i*c*.5,r-.5*n+2*l,256+i*c,r-n),t.strokeStyle=o(214*p,112,170),t.lineWidth=2.46,t.stroke()}t.fillStyle=o(187,129,211),t.beginPath(),t.moveTo(249,1023),t.lineTo(256,21),t.lineTo(263,1023),t.fill();for(let i=0;i<109;i++){const f=a(-166,166),u=768+f*.428,d=a(14,569),c=a(-71,71),l=a(.353,1.03),n=a(1.81,6.53);t.beginPath(),t.moveTo(u-n,1024),t.bezierCurveTo(u+c,589,747+f,d+138,768+f,d),t.bezierCurveTo(747+f+n,d+138,u+c+n*1.28,589,u+n,1024),t.fillStyle=o(196*l,a(23,221),a(51,231)),t.fill()}const s=new xs(e);return s.anisotropy=2,s}function N3(e){const t=new ma,a=le(e?719:463),o=[],s=[],i=[],f=e?9:15,u=e?4:10;for(let d=0;d<f;d++){const c=(d+.51)/f,l=d*2.39996+a(-.193,.193),n=(1-.87*c**3)*a(.821,1.221),r=e?.528:a(.153,.242)*(.79+.29*n),p=.91+.575*c,h=(1-c)*a(.914,1.22),b=a(-.61,.761),m=o.length/3;for(let v=0;v<=u;v++){const w=v/u,k=(.61*w*w+.42*w)*n,z=(e?-.16:.07)+w*p+Math.sin(w*Math.PI)*h*.54-h*w**3*.78,S=l+w*w*.179*b;for(let T=0;T<3;T++){const R=(T-1)*r,M=z+R*b+Math.abs(R)*(e?.37:-.27);if(o.push(Math.cos(S)*k-Math.sin(S)*R,M,Math.sin(S)*k+Math.cos(S)*R),s.push(.25*T+(e?.5:0),w,c),v<u&&T<2){const x=m+v*3+T;i.push(x,x+3,x+1,x+1,x+3,x+4)}}}}return t.setAttribute("position",new Ae(o,3)),t.setAttribute("parts",new Ae(s,3)),t.setIndex(i),t}const B3=`
#include <common>
#include <logdepthbuf_pars_vertex>
${io}
${c1}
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
}`,O3=`
#include <common>
#include <logdepthbuf_pars_fragment>
${va}
    ${ks}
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
}`;function Fr(e,t,a){const o=N3(a),s=new Eo(new Float32Array(4*(a?681:212)),4);s.setUsage(T0),o.setAttribute("plant",s);const i=new we({uniforms:t,vertexShader:B3,fragmentShader:O3,defines:a?{SEDGE:1}:{},side:wt}),f=new Be(o,i);f.visible=f.frustumCulled=!1,f.renderOrder=49,e.add(f);let u=0;function d(l,n,r,p){u<s.count&&s.setXYZW(u++,l,n,r,p)}function c(){o.instanceCount=u,s.clearUpdateRanges(),u&&s.addUpdateRange(0,u*4),s.needsUpdate=!0,u=0}return{mesh:f,put:d,submit:c}}function $3(e,t){const a={...t,blades:{value:_3()}},o=Fr(e,a,!1),s=Fr(e,a,!0),i=le(67315);for(let d=0;d<665;d++){const c=i(d<240?-9:-30,d<240?2:7),l=d%2?1:-1,r=.652+.14*Math.sin(4.41*c)+.204*Math.sin(c*2.07)+i(.159,1.37)**2*1.43;s.put(108+c,684041-Ii(c)+l*r,i(.248,.657),i())}s.submit();let f,u;return d=>{const{x:c,y:l}=a.cartesian.value,n=d.altitude<863&&d.clearance<28;if(s.mesh.visible=n&&Math.abs(l-684041)<37&&Math.abs(c-101)<45,o.mesh.visible=n,!n)return;const r=Math.floor(c/3.59),p=Math.floor(l/3.59);if(f===r&&u===p)return;f=r,u=p;const h=(b,m,v,w)=>{Math.abs(b-c)<25&&Math.abs(m-l)<25&&o.put(b,m,v,w)};for(let b=r-6;b<=r+6;b++)for(let m=p-6;m<=p+6;m++){const v=le(Math.imul(b,73856093)^Math.imul(m,19349663)),w=(b+v())*3.59,k=(m+v())*3.59;if(Ui(w,k,!0))continue;const z=.217+.94*v()**2;h(w,k,z,v()),v()<.18&&h(w+.5,k-.64,z*.681,v())}h(141.69,684083.64,1.255,.119),h(144.41,684084.51,.777,.42),h(144.452,684085.724,.607,.521),h(141.413,684085.719,.327,.861),h(142.98,684082.31,1.09,.72),h(105.3,684039.24,1.34,.317),h(101.62,684041.02,1.49,.75),h(99.63,684045.45,1.313,.51),h(115.921,684058.2,.982,.212),h(104.37,684040.21,1.547,.696),h(102.231,684043.617,1.224,.94),o.submit()}}const _i=12,ls=8,B1=Jt/ls,Lr=eo/ls;function W3(e){const t=new Int16Array(B1*Lr);for(let s=0,i=0;s<eo;s++){const f=(s>>3)*B1;for(let u=0;u<Jt;u+=ls){let d=0;for(let l=0;l<ls;l++)d=Math.max(d,e[i++]);const c=f+(u>>3);t[c]=Math.max(t[c],d)}}const a=new Uint16Array(j0.width);for(let s=0;s<a.length;s++)a[s]=j0.origin[0]+s/j0.scale[0]>>3;for(let s=0,i=Jt*eo;s<j0.height;s++){const f=(j0.origin[1]+s/j0.scale[1]>>3)*B1;for(let u=0;u<a.length;u++){const d=f+a[u];t[d]=Math.max(t[d],e[i++])}}const o=s=>1-Math.abs(s-2*Math.floor(s*.5)-1);return function(i,f,u){if(i>=pt.west-u&&i<=pt.west+j0.width*pt.step+u&&f<=pt.north+u&&f>=pt.north-j0.height*pt.step-u||Math.abs(i)<21100+u&&Math.abs(f-cn)<21100+u)return!0;i+=rn,f+=ln;const d=i*Math.PI/Bo,c=f*Math.PI/Bo,l=sn+(d-sn)*nn,n=o(.5+i/Bo+ti+.153*Math.sin(.8125*c+1.68*l)+.113*Math.sin(l*1.32-c*.5))*(Jt-1),r=o(.5+f/Bo+oi+.148*Math.sin(.25*c-.89*l)-.053*Math.sin(1.75*c+2.28*l))*(eo-1),p=u*2.09*Jt/Bo+2,h=u*1.74*eo/Bo+2,b=Math.max(0,n-p>>3),m=Math.min(B1-1,n+p>>3),v=Math.max(0,r-h>>3),w=Math.min(Lr-1,r+h>>3);for(let k=v;k<=w;k++)for(let z=b;z<=m;z++)if(t[k*B1+z]>=108)return!0;return!1}}function H3(e,t,a,o,s,i){const f=_i,u=Math.ceil(a/f),d=f*f,c=new Eo(new Float32Array(2*u*u),2,!1,d);c.setUsage(T0),e.setAttribute("tileOrigin",c);let l=1/0,n=1/0;const r=t*(f*.5+1),p=Math.SQRT2*r;return function(b,m){const v=Math.floor(b/t),w=Math.floor(m/t);if(v===l&&w===n)return;l=v,n=w;let k=0;for(let z=0;z<u;z++)for(let S=0;S<u;S++){const T=S*f-(a>>1),R=z*f-(a>>1),M=t*Math.hypot(T+f*.5,R+f*.5);M>s+p||M<o*.72-p||i((v+T+f*.5)*t,(w+R+f*.5)*t,r)&&c.setXY(k++,T,R)}e.instanceCount=k*d,k&&(c.needsUpdate=!0)}}function K3(e,t,a,o,s,i,f,u=!1){function d(T){const R=new Eo(new Float32Array(a*a*2),2);return R.setUsage(T0),T.setAttribute("trunkCell",R),R}const c=d(t),l=new ma;l.setIndex(t.index);for(const T of["normal","position","growth"])l.setAttribute(T,t.attributes[T]);const n=d(l),r=new vs,p=new ke,h=new Ve,b=new ms(h,u?7.89:i?5.7:20.5),m=(T,R,M)=>{T.instanceCount=M,R.clearUpdateRanges(),M&&R.addUpdateRange(0,2*M),R.needsUpdate=!0},v=new ke,w=new w0,k=new Ve;let z=1/0;function S(T){const R=e.cartesian.value,M=Math.cos(R.x/z0),x=e.mapEast.value,y=e.mapNorth.value,g=e.planetUp.value;if(p.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),v.equals(p)&&w.equals(R)&&k.equals(e.terrainBase.value)&&z===e.altitude.value)return;v.copy(p),w.copy(R),k.copy(e.terrainBase.value),z=e.altitude.value;const A=Math.floor(R.x/o)-a/2,C=Math.floor(R.y/o)-a/2;let D=0,q=0;r.setFromProjectionMatrix(p);const U=(s+1.1)**2;for(let L=0;L<a;L++)for(let j=0;j<a;j++){const N=A+j,B=C+L,P=Math.imul(N,1597334677),V=Math.imul(B,3812015801),E=Math.imul(N+B,2246822519),I=Math.imul(V^P>>>16,3266489917),O=Math.imul(E^V>>>16,668265263),$=Math.imul(P^E>>>16,198491317),K=(Math.imul(I^$>>>13,2246822519)>>>0)/4294967295,Y=(Math.imul(O^I>>>13,2246822519)>>>0)/4294967295,Q=(N+K)*o,W=(B+Y)*o,X=Q-R.x,J=W-R.y;if(X*X+J*J>U||Ui(Q,W,i||u))continue;const oe=Qa(f,Q,W);oe<-1.5||oe>(i?932:1217)||u&&(oe<-.54||oe>23.4||K<.46)||(i||n.setXY(q++,N,B),h.copy(e.terrainBase.value).addScaledVector(x,X).addScaledVector(y,J*M).addScaledVector(g,oe-e.altitude.value+(u?3.2:i?1.2:8)),r.intersectsSphere(b)&&c.setXY(D++,N,B))}m(t,c,D),i||m(l,n,q)}return{caster:l,select:S}}function G3(){const e=document.createElement("canvas"),t=e.getContext("2d"),a=256;e.width=a*4,e.height=a*2;const o=le(7133),s=(d,c,l)=>"rgb("+Math.round(d*255)+","+Math.round(c*255)+","+Math.round(l*255)+")";function i(d,c,l,n,r,p){t.strokeStyle=p,t.lineWidth=r,t.beginPath(),t.moveTo(d,c),t.lineTo(l,n),t.stroke()}function f(d,c,l,n,r,p){t.fillStyle=p,t.beginPath(),t.ellipse(d,c,l,n,r,0,Z),t.fill()}for(let d=0;d<8;d++){if(t.setTransform(1,0,0,1,d%4*a,Math.floor(d/4)*a),t.save(),t.beginPath(),t.rect(1,1,a-2,a-2),t.clip(),d<5){const c=d>1,l=o(-14,14),n=p=>128+l*(1-p/249)+Math.sin(p*.052)*2.12;for(let p=244;p>22;p-=4)i(n(p),p,n(p-5),p-5,.6+p*.022,s(.13,.26,.64));const r=[];for(let p=0;p<108;p++){const h=(p+.5)/108,b=p*2.399,m=21+h*(c?187:156),v=o(.44,1)*(c?86*h**.76:87*Math.sin(h*2.96)**.66),w=n(m)+v*Math.cos(b),k=v*Math.sin(b);i(n(m+28),m+28,w,m,o(1,2.5),s(.17,.32,.47)),r.push({x:w,y:m,z:k,r:v,a:b})}r.sort((p,h)=>p.z-h.z);for(const{x:p,y:h,z:b,a:m}of r){const v=o(.62,1.23)*(c?8:16),w=o(.58,.88)*(1-h*.0021)+b*.0014,k=Math.cos(m);f(p,h,v,v*.81,.12,s(.46*w,.5+.32*k,0));for(let z=0;z<115;z++){const S=o(0,Z),T=o(.06,1.45)*Math.cos(S),R=o(.03,1.27)*Math.sin(S),M=p+T*v*1.24,x=h+R*v+(c?T*k*3.8:0),y=o(.61,1.3)*w*(.89-.59*R);f(M,x,o(.7,4.4),o(.63,2.64),S,s(y,.5+k*.25+T*.21,o(0,.16)))}}}else for(let c=0;c<234;c++){const l=o(-1,1),n=128+o(-42,42),r=o(70,218)*(1-.35*Math.abs(l)),p=.47+c/421;let h=n,b=249;for(let m=1;m<=7;m++){const v=m/7,w=n+l*(24*v+65*v*v)+12*v,k=249-v*r+Math.abs(l)*v*v*o(9,26);i(h,b,w,k,o(1.5,4.4)*(1.07-v*.92),s(p*(.23+.82*v),.5+l*.35,.29+o(0,.32))),h=w,b=k}d>5&&c%10===0&&f(h,b,2,o(7,15),l*.41,s(.93,.53,.94))}t.restore()}const u=new xs(e);return u.anisotropy=2,u}const Q3=`
#include <common>
#include <logdepthbuf_pars_vertex>
${io}
${c1}
${yi}
${vi}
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
    const int batch=${_i};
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
    vec2 place=bayPoint(xy);
    vec2 q=cityUV(place);
    if(village(place,0.)>.13&&rnd.z<.97){
      vec2 uv=parcelPoint(place);
      vec2 lane=abs(mod(uv+vec2(77.,83.),vec2(154.,166.))-vec2(77.,83.));
      if(min(lane.x,lane.y)<8.1||rnd.z<.48)return;
    }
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
}`,X3=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D atlas;
varying vec3 world;
#ifndef CAST
  ${va}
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
}`;function Y3(e,t,a){const o=E3(t),s=W3(a),i=I3(e,t),f=U3(e,t),u=$3(e,t),d=t.streetAtlas;d.value=G3();const c={value:j3()},l=[];function n(T,R,M,x,y,g){const A=new ma,C=T==="SHRUB",D=T==="STRAND",q=T==="GROVE"||C||D;if(q)F3(A,C,D);else if(T==="STONE"){const P=new ii(1,0),V=P.attributes.position,E=[],I=[];for(let O=0;O<V.count;O++){const $=[V.getX(O),V.getY(O),V.getZ(O)];let K=I.findIndex(Y=>Y.every((Q,W)=>Q===$[W]));K<0&&(K=I.push($)-1),E.push(K)}A.setAttribute("position",new Ae(I.flat(),3)),A.setIndex(E),P.dispose()}else A.setAttribute("position",new Ae([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),A.setIndex([0,1,2,0,2,3]);A.instanceCount=M*M;const U={...t,...o.uniforms,atlas:d,leafMap:c,belt:{value:new i1(R,M,x,y)}},L=new we({uniforms:U,defines:D?{GROVE:1,STRAND:1}:C?{SHRUB:1,GROVE:1}:{[T]:1},side:q?wt:fi,vertexShader:Q3,fragmentShader:X3}),j=new Be(A,L);j.frustumCulled=!1,j.renderOrder=50,e.add(j);const N=["FOREST","BANK","GRASS"].includes(T)?H3(A,R,M,R<5?0:x,y,s):null,B=q?K3(t,A,M,R,y,C,a,D):null;return l.push({stand:j,ceiling:g,type:T,submit:N,list:B}),{stand:j,list:B}}n("GRASS",.336,236,0,39,66),n("STONE",.142,164,0,11.44,24);const{stand:r}=n("BANK",1.741,152,19,128,138),{stand:p,list:h}=n("SHRUB",2.11,26,0,26,930),{stand:b,list:m}=n("GROVE",4.5,20,0,43,1350),v=({material:T})=>new we({uniforms:T.uniforms,vertexShader:T.vertexShader,fragmentShader:T.fragmentShader,side:T.side,defines:{...T.defines,CAST:1}}),w=v(b),k=n("STRAND",5.61,20,0,49,75);k.caster=v(k.stand);const z=L3(t,b,w,m.caster,k),{stand:S}=n("FOREST",4.5,238,44,523,1400);return n("FOREST",8.1,265,408,1052,2020),n("FOREST",12.5,251,855,1555,2980),{draw(T,R){l.some(({stand:M})=>M.visible)&&o.refresh(T),b.visible&&m.select(R),p.visible&&h.select(R),k.stand.visible&&k.list.select(R),z(T)},trees:l.filter(T=>T.type==="FOREST"||T.type==="BANK").map(T=>T.stand),update(T){i(T),f(T),u(T);for(const{stand:R,ceiling:M,submit:x}of l)R.visible=T.altitude<M,R.visible&&x&&(x(t.cartesian.value.x,t.cartesian.value.y),R.visible=R.geometry.instanceCount>0);r.visible&&=T.clearance<119,p.visible&&=T.clearance<52,k.stand.visible&&=T.clearance<67,b.visible&&=T.clearance<89,S.material.uniforms.belt.value.z=b.visible?41:0}}}const Pt=18;function Vr(e,t){const a=[];for(let o=-3;o<=12;o++){const s=4*2**o;let i=1;o>=3&&o<=5&&(i=2),t&&o===2&&(i=2),t&&o>=3&&o<=5&&(i=4),o===6&&(i=t?4:2),o===7&&t&&(i=2),e&&(i=Math.max(1,i/2));const f=s/i;a.push({step:f,extent:72*s,side:72*i/Pt})}return a}function Ni(e,t=!1){const a=Vr(t,!1),o=Vr(t,!0),s=new ma,i=[],f=[];for(let h=0;h<=Pt;h++)for(let b=0;b<=Pt;b++){const m=h*(Pt+1)+b;i.push(b,h,0),b<Pt&&h<Pt&&f.push(m,m+1,m+Pt+1,m+Pt+1,m+1,m+Pt+2)}s.setAttribute("position",new Ae(i,3)),s.setIndex(f);const u=o.reduce((h,b)=>h+4*b.side*b.side,0),d=new Eo(new Float32Array(u*4),4);d.setUsage(T0);const c=new Eo(new Float32Array(u),1);c.setUsage(T0),s.setAttribute("region",d),s.setAttribute("band",c),s.instanceCount=0;const l=new ke,n=new vs,r=Array.from({length:4},()=>new Ve);function p(h){h.updateMatrixWorld();const b=h.fov<34?o:a;l.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),n.setFromProjectionMatrix(l);const m=e.altitude.value,v=e.terrainBase.value,w=e.cartesian.value,k=e.planetUp.value,z=Math.cos(w.x/z0);for(let x=0;x<4;x++){const y=n.planes[x],g=y.normal,A=g.dot(k);r[x].set(g.dot(e.mapEast.value),g.dot(e.mapNorth.value)*z,y.distanceToPoint(v)-m*A+Math.max(0,A*4320))}const S=e.craftHeight.value,T=S>47400?10:S>6200?7:S>1020?5:S>150?3:0,R=Math.sqrt(2*Math.max(m,0)*51e4)+93e3;let M=0;for(let x=T;x<b.length;x++){const{step:y,extent:g,side:A}=b[x],C=Pt*y,D=x===T?0:A/2,q=b[x+1]?.step??y,U=C*.72+q*1.56+g*.014+2.4*g*g/z0;for(let L=-A;L<A;L++)for(let j=-A;j<A;j++){if(j>=-D&&j<D&&L>=-D&&L<D)continue;const N=(j+.5)*C,B=(L+.5)*C;let P=0;for(;P<4;P++){const V=r[P];if(V.x*N+V.y*B+V.z<-U)break}P<4||(d.setXYZW(M,j*C,L*C,y,q),c.setX(M++,g))}if(g>=R)break}s.instanceCount=M;for(const x of[d,c])x.clearUpdateRanges(),M&&x.addUpdateRange(0,M*x.itemSize),x.needsUpdate=!0}return{geometry:s,prepare:p}}function Z3(e,t,a){const o=new di,s=new Ve,i=new S0(1,1,{generateMipmaps:!0,minFilter:ha}),f=new v0,u=new w0,d=new Ln,c=new we({vertexShader:t.material.vertexShader,fragmentShader:t.material.fragmentShader,defines:{REFLECTION:1},uniforms:e}),l=Ni(e,!0),n=new Be(l.geometry,c);n.frustumCulled=!1,d.add(n);const r=a.map(g=>{const A=new Be(g.geometry,g.material);return A.frustumCulled=!1,A.renderOrder=g.renderOrder,d.add(A),A}),p=new ke,h=new ke,b=new w0,m=new Ve,v=new i1,w=new ke,k=new ke,z=new Ve,S=new Ve,T=new Ve,R=new pe;let M=null,x=-1/0,y;return function(A,C,D){const{planetUp:q,terrainBase:U,altitude:L,waterView:j,mirrorVP:N,mirrorGain:B}=e,P=q.value,V=L.value+s.subVectors(C.position,U.value).dot(P);if(B.value=1-se.smoothstep(V,900,2650),!B.value||V<0)return;A.getDrawingBufferSize(u);const E=Math.min(.41,Math.sqrt(357e3/(u.x*u.y))),I=Math.ceil(u.x*E),O=Math.ceil(u.y*E),$=e.terrainTime.value,K=D?.visible?D:null;if(K&&(z.copy(P).multiplyScalar(z0+L.value).sub(U.value),T.subVectors(z,S),M===K&&V>90&&$>x&&$-x<.053&&I===i.width&&O===i.height&&T.length()<Math.min(19,.018*V)&&Math.abs(R.dot(C.quaternion))>.99975&&Math.abs(C.projectionMatrix.elements[5]-h.elements[5])<.06&&C.position.distanceToSquared(s.setFromMatrixPosition(p))<6.25&&m.equals(e.solar.value)&&v.equals(e.climate.value))){N.value.multiplyMatrices(w,k.makeTranslation(T.x,T.y,T.z));return}if(K===M&&$>=x&&$-x<1/30&&I===i.width&&O===i.height&&y===V&&p.equals(C.matrixWorld)&&h.equals(C.projectionMatrix)&&b.equals(e.cartesian.value)&&m.equals(e.solar.value)&&v.equals(e.climate.value)){N.value.copy(w);return}M=K,S.copy(z),R.copy(C.quaternion),x=$,y=V,p.copy(C.matrixWorld),h.copy(C.projectionMatrix),m.copy(e.solar.value),b.copy(e.cartesian.value),v.copy(e.climate.value),i.setSize(I,O),o.position.copy(C.position).addScaledVector(P,-2*V),o.up.set(0,1,0).applyQuaternion(C.quaternion).reflect(P),o.lookAt(C.getWorldDirection(s).reflect(P).add(o.position)),o.aspect=C.aspect,o.fov=2*Math.atan(Math.tan(C.fov*Math.PI/360)*1.14)*180/Math.PI,o.near=.5,o.far=C.far,o.updateProjectionMatrix(),o.updateMatrixWorld(),l.prepare(o),w.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),N.value.copy(w),A.getClearColor(f);const Y=A.getClearAlpha();A.setRenderTarget(i),A.setClearColor(0,0),A.clear();for(let Q=0;Q<r.length;Q++)r[Q].visible=V<444&&a[Q].visible;D?.visible&&d.add(D),A.render(d,o),D?.visible&&d.remove(D),A.setRenderTarget(null),A.setClearColor(f,Y),j.value=i.texture}}const J3=`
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
`,e4=`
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
  // The same solar reflection widens as more capillaries fall
  // inside a pixel. A low sun catches the backs of the longer crests.
  float fetch=smoothstep(1150.,9400.,dist)*(1.-smoothstep(.178,.369,dot(up,light)));
  float rough=.00048+.00068*wind+smoothstep(200.,45000.,dist)*.0049+fetch*.00461;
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
  vec3 beam=mix(vec3(1.07,.963,.834),vec3(2.17,1.399,.54),fetch);
  water+=beam*spec*direct;
  water=mix(water,vec3(.64,.72,.76)*(.19+direct),max(white,surf));
  if(unresolved>.0)return mix(water,farSea(xy,eye,light,up,direct),unresolved);
  return water;
}
#endif
`,Bi=io+c1+J3+`
varying vec3 point;
varying vec2 patchXY;
varying vec4 slopeJacobian;
varying float sunVis;
`,t4=`
#include <common>
#include <logdepthbuf_pars_vertex>
`+Bi+`
attribute vec4 region;
attribute float band;
${Fi}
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
}`,o4=`
#include <common>
#include <logdepthbuf_pars_fragment>
`+Bi+`
uniform sampler2D cliff,grain,moss,river,pebbles,ortho,leafNormals;
uniform vec3 planeDir;
uniform float craftHeight;
float heightTex(vec2 uv,float l){return reliefAt(uv,l)*1.28;}
${El}
${d2}
${e4}
${va}
${zs}
${V3}
${Li}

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
      // Leave the steep faces exposed. Narrow terraces give way to
      // woodland before they reach the rock of the ridge above.
      float incline=length(cross(ridgeN,up));
      float face=smoothstep(.46,.79,incline+.26*rock)*smoothstep(113.,470.,h);
      vec3 blocks=settle(wood,local,h,dist*.00067,direct*max(0.,dot(ridgeN,solar)),crown);
      wood=mix(blocks,wood,smoothstep(.088,.26,incline));
      wood=mix(wood,c,face);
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
}`;function a4(e,t,a,o){const[s,i,f,u,d,c,l,n,r,p,h]=o;for(const A of o)A.wrapS=A.wrapT=q1,A.anisotropy=A===u||A===d?4:2;c.wrapS=c.wrapT=fr,c.flipY=!1,c.needsUpdate=!0,r.flipY=!1,r.needsUpdate=!0,h.flipY=!1,h.needsUpdate=!0;const b=new Uint16Array(a.length),m=new Uint16Array(4608);for(let A=0;A<m.length;A++)m[A]=ui.toHalfFloat(A-512);for(let A=0;A<a.length;A++)b[A]=m[a[A]+512];function v(A,C,D,q=1){const U=q===1?new r1(A,C,D):new Yl(A,C,D,q);return U.format=ua,U.type=l1,U.wrapS=U.wrapT=fr,U.generateMipmaps=!0,U.magFilter=pa,U.minFilter=ha,U.needsUpdate=!0,U}const w=v(b.subarray(0,Jt*eo),Jt,eo),k=v(b.subarray(Jt*eo),j0.width,j0.height,2),z={...t,vegetation:{value:c},ortho:{value:r},leafNormals:{value:p},seaSlope:{value:h},cliff:{value:s},barkMap:{value:l},barkNormal:{value:n},grain:{value:i},moss:{value:f},heights:{value:w},contours:{value:k},river:{value:u},pebbles:{value:d},craftHeight:{value:0},groveVP:{value:new ke},mapGain:{value:0},shadeMap:{value:null},waterView:{value:null},mirrorVP:{value:new ke},mirrorGain:{value:0}},S=new we({uniforms:z,vertexShader:t4,fragmentShader:o4}),T=Ni(z),R=new Be(T.geometry,S);R.frustumCulled=!1,R.renderOrder=48,e.add(R);const M=Y3(e,z,a);function x(A){M.update(A),z.craftHeight.value=A.clearance}const y=Z3(z,R,M.trees);function g(A,C,D){T.prepare(C),M.draw(A,C),y(A,C,D)}return{update:x,uniforms:z,mesh:R,reflect:g}}const s4=""+new URL("rings-r9Yon9Wt.bin",import.meta.url).href,n4=""+new URL("ranges-DQtuyYQu.gz",import.meta.url).href,r4=""+new URL("irradiance-tKdsZq3A.gz",import.meta.url).href;function Oi(e,t,a){const o=new Set,s=[],i=e.children.map(f=>[f]);i.push(t.children.filter(f=>f!==a),[a]);for(const f of i){const u=[];for(const d of f)d.traverse(c=>{!c.isMesh||!c.castShadow||o.has(c.geometry)||(o.add(c.geometry),u.push(c))});u.length&&s.push(u)}return s}function i4(e,t,a,o){const s=new Uint8Array(o),i=Oi(e,t,a).flat().map(d=>d.geometry);if(i.reduce((d,c)=>d+c.attributes.position.count,0)!==s.length){console.warn("Geometry changed. Run npm run bake to update the baked visibility.");return}let u=0;for(const d of i){const c=new Uint8Array(d.attributes.position.count);for(let l=0;l<c.length;l++)c[l]=255-s[u++];d.setAttribute("cover",new T1(c,1,!0))}}function l4(e,t,a,o){const s=Oi(e,t,a).at(-1);if(s.reduce((u,d)=>u+d.geometry.attributes.position.count*4,0)!==o.byteLength)throw Error("Cockpit geometry changed. Run npm run bake.");let f=0;for(const{geometry:u}of s){const d=u.attributes.position.count*4;u.setAttribute("aperture",new T1(new Uint8Array(o,f,d),4,!0)),f+=d}}function c4(e){const t=new Set,a=[];for(const o of e.children){const s=[];o.traverse(i=>{!i.isMesh||!i.castShadow||t.has(i.geometry)||(t.add(i.geometry),s.push(i))}),s.length&&a.push({root:o,meshes:s})}return a}function f4(e,t){const a=new Uint8Array(t);let o=0;const s=c4(e).flatMap(f=>f.meshes);if(s.reduce((f,u)=>f+u.geometry.attributes.position.count*3,0)!==a.length)throw Error("Rebuild the yard light field with npm run bake");for(const{geometry:f}of s){const u=o+f.attributes.position.count*3;f.setAttribute("electric",new T1(a.subarray(o,u),3,!0)),o=u}}const d4=""+new URL("daylight-BkCtX89q.gz",import.meta.url).href,u4=""+new URL("visibility-BNDoXAyA.bin",import.meta.url).href,h4=""+new URL("visibility-VkALRdkW.gz",import.meta.url).href,p4=new Set(["battle","reset","takeover","camera","hud","help","pause","resume","close","escape","fullscreen","sound","finish","regroup"]),Ue=e=>document.querySelector(e);function m4(e,t,a,o,s,i){const f=!!document.body.dataset.demo,u=Ue(".brand div").firstChild,d=Ue("#speed"),c=Ue(".assist"),l=Ue("#boost"),n=Ue(".ruler i"),r=Ue("#reticle"),p=Ue("#panel"),h=Ue("#hud"),b=Ue("#regroup"),m=Ue("#mode"),v=Ue('[data-hold="ShiftLeft"]'),w=Ue('[data-hold="Space"]'),k=F(),z=Ue("#phase"),S=Ue("#height"),T=Ue("#trip"),R=Ue(".assist b"),M=Ue("#lever");let x=-1,y=-1,g=-1,A=-1,C=-1,D=0;function q(E){C=Ma.indexOf(E),x=F1.indexOf(E),y=Sa.indexOf(E),g=za.indexOf(E),A=ka.indexOf(E),ei(e,E),s(),t.reset(),j()}let U="",L=!1;function j(E=""){if(!E&&e.battle&&i.readout?.complete)return N("reset");o.reset(),U=E,p.hidden=!E,p.classList.toggle("pause",E==="pause"||E==="finish"),p.classList.toggle("finished",E==="finish"),Ue("#headline").textContent=E==="finish"?i.readout.stage!=null?"Harbor secured":"Chase complete":E==="pause"?"Flight paused":"Flight controls",E==="finish"&&(Ue("#result").textContent=i.readout.stage!=null?"Planetary Defense  ·  "+Math.floor(i.readout.time/60)+"m "+Math.floor(i.readout.time%60)+"s  ·  "+i.readout.eliminations+(i.readout.eliminations===1?" kill  ·  ":" kills  ·  ")+i.readout.lost+(i.readout.lost===1?" loss":" losses"):i.readout.eliminations+" personal kills  ·  "+i.readout.enemies+" escaped"),Ue(".resume").firstChild.textContent=E==="finish"?"Fly again ":"Resume flight "}function N(E){if(f&&!p4.has(E))return;if(E==="regroup"&&e.battle&&!U){if(i.readout.join(e),i.readout.stage!=null)return o.neutral();o.reset(),s(),t.reset();return}if(E==="finish")return j("finish");if(U==="finish"&&["help","pause","resume","escape","close"].includes(E)&&(E="reset"),E==="battle"||E==="reset"&&e.battle){C=A=g=y=x=-1,i.start(),s(),t.reset(),j();return}if(E==="dock"&&(E="reset"),E==="survey"){t.survey();return}if(E==="dim"||E==="bright"){e.ev=Math.min(5,Math.max(-4,e.ev+(E==="bright"?.333:-.333)));return}if(E==="light"){D=(D+1)%3;return}if(E==="formation"){q(Ma[(C+1)%Ma.length]),t.crewView(C);return}if(E==="weather")return q(ka[(A+1)%ka.length]);if(E==="worksite")return q(za[(g+1)%za.length]);if(E==="trees")return q(Sa[(y+1)%Sa.length]);if(E==="previousView"||E==="nextView"){const O=E==="previousView"?-1:1,$=x<0?O>0?-1:0:x;return q(F1[($+O+F1.length)%F1.length])}if(cr[E])return q(cr[E]);if(E==="takeover"&&!U){e.guided&&o.neutral(),e.guided=!1;return}if(E==="descent"&&e.guided){U&&j(),e.guided=!1,o.reset();return}const I={descent:0,fire:87,mountains:153,soundings:180}[E];if(I!==void 0){C=A=g=y=x=-1,e.reset(),e.guided=!0;for(let O=0;O<I*120;O++)e.step(1/120,wn);s(),t.reset(),j();return}if(E==="sound"){const O=a.toggle();Ue('.tools [data-do="sound"]').setAttribute("aria-pressed",String(O)),P(Ue("#sound-state"),O?"On":"Off")}E==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})),E==="hud"&&(L=!L,h.hidden=L,P(Ue("#hud-state"),L?"Off":"On")),E==="reset"&&(C=A=g=y=x=-1,e.reset(),s(),t.reset(),j()),E==="help"&&j(U==="help"?"":"help"),(E==="pause"||E==="escape")&&j(U?"":"pause"),(E==="resume"||E==="close")&&j(),U||(E==="camera"&&t.toggle(),E==="wrist"&&t.insertView(),E==="consoles"&&t.consoleView(),E==="wing"&&t.inspect(),E==="crew"&&(t.crewView(),s()),E==="assist"&&!e.battle&&(e.guided=!1,e.assist=!e.assist))}for(const E of document.querySelectorAll("[data-do]"))E.addEventListener("click",()=>{N(E.dataset.do),E.blur()});p.addEventListener("click",E=>{E.target===p&&j()}),document.fullscreenEnabled||(Ue('[data-do="fullscreen"]').hidden=!0);const B={value:-1,mode:!1};function P(E,I){E&&E.textContent!==I&&(E.textContent=I)}function V(E,I){if(L)return;const O=Math.round(e.velocity.length());O!==B.value&&(d.textContent=String(O).padStart(3,"0"),B.value=O);const $=e.battle?e.lever:O/(ql+4998*e.travel),K=Math.max(0,Math.min(100,Math.round(100*$)))+"%";n.style.width!==K&&(n.style.width=K);const Y=e.altitude,Q=e.clearance,W=e.guided;b.hidden=!e.battle||i.readout.offset<960;const X=e.battle&&i.readout.stage!=null;P(u,X?"Planetary Defense":"MERIDIAN"),P(b.lastChild,X?i.readout.align?" Cancel turn":" Turn to bearing":" Rejoin squadron"),P(m,e.battle?e.jet?"JET":"SPACE":""),P(v,e.jet?"Airbrake":"Drift"),P(w,e.jet?"Burn":"Boost");const J=e.battle?i.readout.phase:e.range<13e3?"ORBITAL SHIPYARD":Y>58500?"ORBITAL TRANSFER":e.heat>.22?"ATMOSPHERIC ENTRY":Y>6900?"UPPER ATMOSPHERE":Y>900?"ALPINE RANGE":"LOW ALTITUDE",oe=Math.max(0,Math.ceil(180-e.routeTime)),re=Math.floor(oe/60)+"∶"+String(oe%60).padStart(2,"0");P(R,e.assist?"ON":"OFF"),c?.classList.toggle("free",!e.assist),P(M,e.battle?"THR  "+Math.round(e.lever*100)+"%":"");const _=C>=0?"FORMATION  "+(C+1)+" / "+Ma.length:A>=0?"WEATHER  "+(A+1)+" / "+ka.length:g>=0?"LABORATORY  "+(g+1)+" / "+za.length:y>=0?"WOODLAND  "+(y+1)+" / "+Sa.length:"SURVEY  "+String(x+1).padStart(2,"0")+" / "+F1.length;P(z,t.panel?.toUpperCase()||(e.lens?_:J)),P(T,W?"Manual":"Descent"),document.body.classList.toggle("guided",W),S.hidden=!e.departed;const H=Q>5e3?(Y/1e3).toFixed(1)+" KM ASL":Math.max(0,Math.round(Q))+" M AGL";P(S,e.lens&&t.nose?Math.round(E.fov)+"°   "+(e.ev>=0?"+":"")+e.ev.toFixed(1)+" EV":W&&oe?re+"  /  "+H:H),P(l,e.airbrake?"BRAKE":e.drifting?"DRIFT":e.boost>.1?e.jet?"BURN":"BOOST":e.heat>.25?"HOT":"BOOST");const G=I>.72;G!==B.mode&&(document.body.classList.toggle("cabin",G),B.mode=G),l.style.opacity=String(e.airbrake||e.drifting||e.heat>.25?1:Math.min(e.boost*1.6,1));const{pointer:ee,orbit:te}=o.look;let ue=0,Te=0,Ze=!(X&&i.readout.respawn)&&!U&&!te&&!t.wing&&!t.nose&&!t.panel;if(ee&&!W)ue=ee.x,Te=ee.y;else if(e.departed||I>.01){k.set(0,0,-1).applyQuaternion(e.orientation).transformDirection(E.matrixWorldInverse),Ze&&=k.z<-.1&&!G,k.applyMatrix4(E.projectionMatrix);const Je=Math.max(I,t.aligned)**3;ue=k.x*Je,Te=k.y*Je}r.style.visibility=Ze?"visible":"hidden",Ze&&(B.x!==ue||B.y!==Te)&&(r.style.transform=`translate3d(${ue*50}vw, ${-Te*50}dvh, 0) translate(-50%, -50%)`,B.x=ue,B.y=Te)}return{run:N,update:V,get reading(){return D===0?0:D===1?1:.24},get paused(){return!!U}}}const cs=F(0,-19.977,4),$i=new pe().setFromAxisAngle(F(.274,.288,.917).normalize(),-.246).multiply(new pe(-.236,-.012,.067,.969).normalize()),$a=F(0,-50,-15),fs=(e,t,a)=>F(e,t,a).sub(cs).applyQuaternion($i).add(cs).add($a),Se=14605523,he=10922409,fe=5396314,D0=1513242,Dt=12025381,J0=Math.PI/2,E0=[-1,1];function x4(e,t,a,o,s){const f=cs.clone().add($a).clone().lerp(fs(0,-20.66,4),.5),u=$a.length();e(...cs.toArray(),new pe().setFromUnitVectors(F(0,0,1),$a.clone().normalize()),()=>{for(const c of[0,u])s.tube(0,0,c,1.267,.57,fe,20),a.tube(0,0,c+.28,1.405,.13,he,24);for(let c=0;c<4;c++)e(0,0,0,[0,0,c*J0],()=>{a.tube(-.764,.764,u*.5,.089,u,he,8),a.tube(-.512,.578,u*.5,.072,u,c%2?Se:Dt,6);for(let l=0;l<20;l++){const n=(l%2?1:-1)*.747,r=l*u/20;a.beam([n,.764,r],[-n,.764,r+u/20],.099,he),a.box(0,.761,r,1.63,.12,.19,l%3?fe:he),l%5===2&&o.box(.02,.772,r+.73,1.37,.45,1.39,c%3?Se:fe)}});s.tube(0,0,u/2,.427,u,fe,12)}),o.barrel(f.x,f.y,Array.from({length:15},(c,l)=>{const n=Math.PI*.97*(l/14-.5);return[f.z+1.76*Math.sin(n),1.76*Math.cos(n)]}),Se,32,!0);const d=fs(0,0,0);e(...d.toArray(),$i,()=>v4(e,t,a,o,s))}function v4(e,t,a,o,s){const i=le(147038);function f(c,l){s.barrel(0,0,[[c-.51,l],[c-.421,l+.021],[c-.388,l+.021],[c-.305,l],[c-.092,l*.71],[c+.023,l*.63]],he,48,!0);for(let n=0;n<12;n++)e(0,0,0,[0,0,Z*n/12],()=>{a.beam([0,l,c-.32],[0,.67*l,c+.046],.053,fe,.097);for(const r of[-.064,.043])a.tube(.123,.98*l,c-.28+r,.033,.33,Dt,6);a.box(0,.895*l,c-.184,.21,.193,.132,n%3?he:D0,[-.35,0,0]),a.tube(0,.614*l,c+.057,.053,.115,fe,7)});s.barrel(0,0,[[c,.641*l],[c+.09,.639*l],[c+.18,.56*l],[c+.297,.56*l],[c+.301,.511*l],[c+.18,.518*l]],fe,40),a.tube(0,0,c+.114,.511*l,.105,he,40),a.tube(0,0,c+.153,.48*l,.051,fe,40),s.tube(0,0,c+.163,.454*l,.063,he,40);for(const n of E0)a.box(n*.352*l,.06,c+.223,.1,.44,.087,Dt)}function u(c,l,n,r,p){for(let h=0;h<r;h++)e(0,0,0,[0,0,Z*h/r+J0],()=>{for(let b=0;b<n;b++){if((b+h+p)%4===1)continue;const m=(b+.5-n*.5)*l/n,v=.31*l/n;for(const w of E0)a.box(0,c+.018,m+v*w,.104,.072,.091,fe);a.hose([[0,c+.036,m-v],[0,c+.107,m-v],[0,c+.139,m-v+.041],[0,c+.138,m+v-.056],[0,c+.117,m+v],[0,c+.042,m+v]],.026,(h+b)%5?Dt:Se,5,8)}})}e(0,-25.89,4,[J0,0,0],()=>{s.barrel(0,0,[[-5.96,1.05],[-5.49,1.48],[-5.13,1.89],[-4.89,2.12],[4.94,2.12],[5.18,2.03]],fe,48,!0),t.coat(()=>fn(t,2.151,-4.9,4.99,12238529,6),.5),u(2.158,9.8,6,8,1),f(5.471,2.15);for(let c=0;c<8;c++){const l=2.104*Math.cos(c*Z/8),n=2.104*Math.sin(c*Z/8);a.tube(l,n,5.071,.079,.267,he,9)}for(let c=0;c<3;c++){const l=.81+c*.174;a.hose([[l,-1.21,-5.48],[l,-1.98,-4.66],[l,-2.089,-3.48],[l,-2.033,1.6],[l,-2.157,3.21],[l,-2.014,4.78],[.845,-1.23,5.43]],.076,c===1?Dt:fe,6,20)}for(let c=0;c<8;c++){const l=c*1.241-4.42;a.box(.991,-1.97,l,.69,.36,.112,he,[0,0,.046]),s.box(-1.71,-1.39,l,.613,.416,1.16,c%4?fe:Se,[0,0,.673])}for(const c of E0)e(c*2.14,0,-.614,[0,c*J0,0],()=>{a.tube(0,0,.027,.449,.176,fe,28),a.tube(0,0,.119,.338,.107,he,24),a.tube(0,0,.166,.292,.049,D0,24);for(let l=0;l<8;l++)a.tube(.382*Math.cos(l*Z/8),.382*Math.sin(l*Z/8),.128,.03,.051,Se,8)})}),e(0,-28.339,8.362,[0,0,.025],()=>{s.barrel(0,0,[[-2.797,1.32],[-2.316,1.37],[-2.145,1.797],[-1.886,2.04],[1.613,2.04],[1.81,2.017]],fe,48,!0),t.coat(()=>fn(t,2.073,-1.729,1.713,12041926,2),.564);const l=[[-.016,0],[-.01,.012],[0,.014],[.01,.012],[.016,0]],n=(r,p,h)=>F(Math.cos(r)*(2.073+h),Math.sin(r)*(2.073+h),p);for(let r=0;r<16;r++){const p=Z*r/16,h=(r+12)%16;if(!(h===3||h===11))for(const b of E0){const m=b*.839;for(const v of[-.625,-.448,.421,.627]){const w=l.map(([k,z])=>Array.from({length:7},(S,T)=>n(p+.027+T*.056,m+v+k,.0058+z)));a.surface(w,10398904,!1,!1)}for(const v of[.027,.187,.36]){const w=[-.67,-.625,0,.625,.67].map((k,z)=>l.map(([S,T])=>n(p+v+S/2.073,m+k,z===0||z===4?.003:.008+T)));a.surface(w,v===.187?11449791:8753564,!1,!1)}if(r%3!==2){const v=p+.25,w=n(v,m+b*.284,.012);a.box(...w.toArray(),.017,.154,.047,1514274,[0,0,v]);for(let k=0;k<5;k++){const z=n(v+.012*k-.024,m+b*.284,.022);a.box(...z.toArray(),.004,.013,k%2?.021:.013,11443068,[0,0,v])}}}}u(2.073,3.41,2,16,2);for(let r=0;r<16;r++)e(0,0,0,[0,0,Z*r/16],()=>{for(let p of E0)s.box(0,2.073-.006,p*1.812,.801,.153,.215,he),a.box(.205,2.073+.075,p*1.81,.142,.009,.061,D0),a.box(-.21,2.073+.067,p*1.811,.059,.037,.09,fe);if(a.box(.392,2.073-.011,1.972,.044,.065,.452,fe),r===7){for(const p of E0)o.box(.006,2.073-.02,.984*p,.421,.164,.482,Se,[.07*p,-.061,.018]),a.box(-.192,2.073+.06,.976*p,.083,.036,.39,he),a.tube(.077,2.073+.083,1.129*p,.042,.082,fe,8,[J0,0,0]);for(const p of[.074,.122])a.hose([[p,2.073+.049,-.98],[p+.053,2.073+.164,-.72],[p+.028,2.073+.191,-.44],[p,2.073+.18,.35],[p+.009,2.073+.148,.726],[p,2.073+.081,.96]],.019,fe,5)}else r%4===3&&(a.box(0,2.073+.027,0,.248,.136,.526,he),e(0,2.073+.188,0,[-J0,0,0],()=>{a.tube(0,0,0,.277,.29,fe,20),a.tube(0,0,.158,.22,.068,D0,20),a.tube(0,0,.219,.071,.128,fe,12),a.box(0,.019,.287,.104,.043,.072,Dt,[.211,.013,.136]);for(let p=0;p<5;p++){const h=Z*p/5+.158;a.tube(Math.sin(h)*.251,Math.cos(h)*.251,.163,.021,.064,Se,6)}for(let p=0;p<5;p++)a.tube(.154*Math.sin(p*Z/5),.154*Math.cos(p*Z/5),.205,.02,.078,he,6)}))});s.barrel(0,0,[[1.88,2.058],[2.395,2.096],[2.403,2.039],[1.883,2.027]],(r,p)=>p>=42&&p<=47||p===8||p===9?null:r===1?Se:he,64);for(let r=0;r<40;r++)r>=26&&r<=30||e(0,0,0,[0,0,r*Z/40],()=>{a.tube(0,2.104,2.246,.019,.064,D0,6,[J0,0,0]),r%6===1&&a.box(.101,2.12,2.126,.071,.048,.202,fe)});for(let r of E0){const p=r>0?1.51:-1.17;o.box(1.032,-1.866,p,.369,.266,.623,Se,[.132,-.271,.517]),a.hose([[.841,-1.89,p+.163],[.892,-2.156,p+.312],[1.179,-2.064,p+.273],[1.335,-1.749,p-.009],[1.414,-1.624,p-.214]],.037,he)}s.barrel(0,0,[[1.781,2.052],[1.91,1.916],[2.195,1.36],[2.349,.854],[2.39,.667]],(r,p)=>p%4===0?fe:he,36,!0);for(let r=0;r<16;r++){const p=r*Z/16;e(0,0,0,[0,0,p],()=>{a.beam([0,.786,2.407],[0,1.964,1.887],.05,fe,.074),!(r===0||r===4||r===9||r===12)&&(s.box(0,1.942,2.125,.621,.094,.467,fe),a.box(.376,1.928,2.1,.062,.124,.477,fe),a.box(.273,1.994,2.254,.127,.085,.056,Dt))})}for(const r of E0)o.box(-1.48,r*.857,2.128,.421,.587,.514,Se,[.041,.167,r*.458]),a.box(.458,r*.442,2.453,.107,.229,.127,he);a.tube(0,0,2.419,.688,.16,D0,36),o.tube(0,0,2.553,.527,.22,Se,28),a.tube(0,0,2.677,.482,.091,fe,26),a.tube(0,0,2.747,.314,.072,he,22),a.box(0,0,2.812,.314,.108,.087,D0);for(let r=0;r<3;r++)a.hose([[-.376,.165,2.599],[-.97,.239+r*.081,2.442],[-1.068,.041,2.391],[-1.526,-.482,2.114]],.042,r===2?D0:he);o.box(1.08,-.94,2.377,.617,.42,.614,Se,[.093,-.16,-.413]),a.tube(1.08,-.94,2.839,.178,.471,D0,15),a.tube(1.08,-.94,3.109,.266,.085,he,21)}),s.box(0,-34.81,3.122,3.13,7.35,.422,fe);for(let c of E0){s.box(c*1.642,-34.867,3.131,.184,7.335,.743,he),a.tube(c*1.698,-34.972,3.379,.072,7.173,Dt,8,[J0,0,0]),a.beam([c*1.71,-37.82,3.08],[c*.93,-31.17,2.164],.112,he);for(let l=0;l<5;l++){const n=-32.163-l*1.319,r=i(.57,1.16),p=c*.78;if(!(l===1&&c===-1)){o.box(p,n,3.222+.5*r,1.432,1.21,r,ne(Se,i(.48,1.01))),a.box(p,n,3.23+r,1.216,.982,.094,fe),a.tube(p-.194,n,3.302+r,.341,.157,he,15),a.tube(p-.194,n,3.395+r,.251,.082,D0,14);for(let h=0;h<4;h++)a.box(p+.309+h*.078,n,3.337+r,.041,.783,.16,he);a.hose([[p-.334,n+.331,r+3.27],[p-.384,n+.687,r+3.174],[p-.187,n+.702,3.574],[p+.361,n+.623,3.357]],.047,l%2?Se:fe)}}}e(.517,-20.416,5.759,[.226,.05,.012],()=>{for(const c of E0){a.beam([1.26*c,1.291,-.672],[1.23*c,-.857,.54],.12,he),a.beam([1.23*c,-.857,.54],[.42*c,.671,2.38],.094,he);for(let l=0;l<5;l++){const n=.204*l;a.hose([[1.23*c,.88,-.191],[1.541*c,-.771,.444],[1.32*c,-.926,.81+n],[.42*c,.514,1.33+n],[.11*c,.434,2.056]],.041,l===1?Dt:l%3?Se:D0)}}s.box(-.067,-.071,.971,1.216,1.47,1.614,fe),o.box(.422,-.314,1.314,.918,1.113,1.82,Se,[.08,.031,-.426]);for(let c=0;c<4;c++)a.tube(-.331+c*.211,-.923,1.3,.077,.497,c%3?Se:Dt,11,[J0,0,0]);a.tube(0,.342,2.626,.187,1.294,he,12),o.box(-.37,.191,2.388,.85,.719,.843,he,[.215,-.013,.023]),a.box(.29,.032,2.612,.377,.639,.277,D0)});for(const c of E0){for(let l=0;l<2;l++){const n=1.84+.137*l;a.hose([[1.21*c,-30.972,4.96],[n*c,-30.379,5.411],[n*c,-29.881,5.61],[n*c,-28.967,5.64],[n*c,-25.64,5.514],[n*c,-24.935,5.41],[1.17*c,-24.31,5.337]],.047,l===1?fe:he),a.hose([[1.31*c,-31.286,4.37],[1.606*c,-31.114,4.638],[1.847*c,-30.839,4.273],[2.12*c,-30.68,3.916],[2.21*c,-30.423,3.579],[2.107*c,-29.76,3.46]],.058,l===0?he:Se)}for(let l=0;l<6;l++)a.box(1.892*c,-29.83+l*.82,5.546,.319,.087,.162,fe);e(c*1.387,-31.041,4.938,[.448,c*.691,.137],()=>{o.box(0,0,0,.479,.295,.659,Se),a.box(0,-.17,.099,.336,.128,.32,fe),a.tube(0,-.247,.099,.109,.113,he,12,[J0,0,0]);for(let l of E0)a.beam([.22*l,-.29,.38],[.18*l,.41,-.677],.051,he)});for(let l=0;l<4;l++){const n=-32.3-l*1.69;a.hose([[1.62*c,n+.32,3.39],[1.88*c,n+.29,3.61],[1.87*c,n-.294,3.58],[1.63*c,n-.324,3.4]],.041,l%2?fe:Se),a.box(1.56*c,n-.157,3.107,.36,.537,.254,i()>.5?he:Se)}}const d=[[-.51,-30.687,5.25],[-.829,-31.371,5.618],[-.784,-31.95,6.024],[-.294,-31.886,9.89],[-.668,-33.654,5.624],[-.382,-33.812,5.069],[-.23,-33.644,4.211]];for(let c=0;c<d.length-1;c++){const l=F(...d[c]),n=F(...d[c+1]).sub(l),r=n.length(),p=new pe().setFromUnitVectors(F(0,0,1),n.normalize());e(...d[c],p,()=>{const h=c%2?[0,J0,0]:[J0,0,0];a.tube(0,0,0,.322,.687,fe,20,h);for(const b of E0){const m=c%2?[.351*b,0,0]:[0,.351*b,0];o.tube(...m,.272,.135,Se,16,h),a.tube(...m,.184,.153,he,16,h)}if(e(0,0,0,h,()=>{for(let m of E0){a.tube(0,0,.411*m,.238,.036,fe,16),a.tube(0,0,.434*m,.162,.029,D0,14),a.tube(0,0,.455*m,.147,.035,c===3?fe:he,14),a.box(-.023,0,.478*m,.154,.063,.034,fe),o.box(-.062,.119,.368*m,.331,.299,.241,10328453,[.295,.093,1.282]),a.hose([[-.281,.154,.157*m],[-.224,.259,.442*m],[.083,.267,.51*m],[.248,.077,.472*m],[.291,.145,.217*m]],.034,Se);for(let v=0;v<6;v++)a.tube(.201*Math.sin(v*Z/6),.201*Math.cos(v*Z/6),.438*m,.022,.033,Se,6)}const b=Array.from({length:6},(m,v)=>Array.from({length:16},(w,k)=>{const z=k*Z/16,S=i(.306,.389)-.053*Math.max(0,Math.abs(2.5-v)-1);return F(S*Math.cos(z),S*Math.sin(z),v*.128-.32+i(-.035,.035))}));o.surface(b,(m,v)=>v===11||v===12?null:11774104,!1),a.box(.192,-.261,.12,.219,.163,.246,he,[.165,.21,-.643]),a.hose([[.03,.093,-.415],[.16,.246,-.428],[.31,.324,-.257],[.292,.365,.171],[.102,.367,.304],[0,.21,.461]],.036,Se,5,9)}),a.hose([[-.34,.051,-.21],[-.44,.182,.062],[-.441,.108,.371],[-.176,0,.561]],.036,c%2?fe:Se),a.tube(0,0,r*.5,.154,r,fe,12),r>2){a.tube(.113,.131,r*.5,.021,r-.401,he,6),a.hose([[.161,.109,.386],[.207,.08,.647],[.119,.134,1.031],[.104,.149,r-.591],[.137,.227,r-.231]],.031,fe);for(let b=0;b<4;b++)a.box(.184,.007,.619+b*.076,.017,.148,.038,b===0?fe:Se);a.box(.181,.044,r-1.076,.046,.107,.293,he),o.barrel(0,0,[[.235,.149],[.36,.183],[.478,.171],[r-.48,.162],[r-.31,.189],[r-.204,.14]],9933963,24);for(const b of[.367,.426,r-.376,r-.445])a.tube(0,0,b,.192,.054,he,16);a.box(.201,0,r-.568,.115,.167,.239,D0)}else o.box(0,0,r*.5,.451,.388,r*.64,Se,[.051,.034,.178])})}}function b4(e,t,a,o,s,i){const c=e.extensions.has("EXT_color_buffer_float")?l1:bs,l=new Un(256,{type:c,generateMipmaps:!0,minFilter:gs,depthBuffer:!1}),n=new Vn(.35,22e5,l);n.coordinateSystem=e.coordinateSystem,n.updateCoordinateSystem();const r=new S0(256,256,{type:c,depthTexture:new hi(256,256,i?qn:pi)}),p=new S0(256/2,256/2,{type:c,depthBuffer:!1}),h="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",b={value:Math.log2(2200001)},m={value:new w0(.35*22e5/(22e5-.35),.35/(22e5-.35))},v=ji(s,r.depthTexture,h,b,m),w=v.uniforms;w.screenHeight.value=p.height,w.slope.value.set(-1,-1),w.guard.value.set(2,2);const k=new we({uniforms:{surface:{value:r.texture},cloud:{value:p.texture},depth:{value:r.depthTexture},cutoff:{value:i?m.value.x/90-m.value.y:Math.log2(91)/b.value}},vertexShader:h,fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),z=new xa,S=new Be(new Fn(2,2),v);S.frustumCulled=!1;const T=new S0(18,18,{type:c,depthBuffer:!1}),R=new we({uniforms:{field:{value:l.texture}},vertexShader:h,depthWrite:!1,depthTest:!1,fragmentShader:`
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
    `}),M=new Ve,x=new Ve,y=new i1;o.setProbe(l.texture,T.texture);let g=0,A=-1/0;function C(q){const U=s.terrainTime.value,L=x.distanceToSquared(s.solar.value)>1e-6||!y.equals(s.climate.value),j=M.distanceToSquared(q);if(!g||L||j>4e3*4e3){const E=s.altitude.value,I=s.engagement.value*se.smoothstep(E,6e3,18e3)*(1-se.smoothstep(E,41e3,49e3)),O=160+I*Math.min(1740,.06*E),$=I>0?.65:E<24e3?1.2:18;if(!L&&j<O*O&&U>=A&&U-A<$)return;M.copy(q),y.copy(s.climate.value),x.copy(s.solar.value),A=U,g=6}const N=6-g,B=n.children[N],P=e.getRenderTarget(),V=a.visible;n.position.copy(a.position),n.updateMatrixWorld(!0),a.visible=!1,e.setRenderTarget(r),e.clear(),e.render(t,B),a.visible=V,w.basis.value.setFromMatrix4(B.matrixWorld),w.from.value.subVectors(n.position,s.terrainBase.value),S.material=v,e.setRenderTarget(p),e.render(S,z),S.material=k,l.texture.generateMipmaps=N===5,e.setRenderTarget(l,N),e.render(S,z),N===5&&(e.setRenderTarget(T),S.material=R,e.render(S,z)),e.setRenderTarget(P),g--}function D(){for(let q=0;q<6;q++)C(a.position)}return{init:D,take:C}}function g4(e,t,a,o,s,i){const f=a.localToWorld(fs(6.25,-28.7,9.61)),u=a.children.find(r=>r.material===i),{labEnvironment:d,reflected:c}=i.uniforms,l=new Ve;let n;return function(p,h){const b=a.position.distanceTo(p);if(c.value=1-se.smoothstep(b,305,450),b>=450||l.distanceToSquared(h)<1e-6)return;if(!n){const k=new Un(128,{type:e.extensions.has("EXT_color_buffer_float")?l1:bs,minFilter:gs,generateMipmaps:!0});n=new Vn(.17,22e5,k),n.position.copy(f),d.value=k.texture}const m=[u,o,s],v=m.map(k=>k.visible),w=e.autoClear;try{e.autoClear=!0;for(const k of m)k.visible=!1;n.update(e,t),l.copy(h)}finally{e.autoClear=w,m.forEach((k,z)=>k.visible=v[z])}}}function y4(e,t,a){const o=new ri(2.34,2.34,1);o.translate(0,0,.5);const s={time:{value:0},power:{value:0},noise:{value:t}},i=new we({uniforms:s,transparent:!0,side:fi,depthWrite:!1,blending:gt,vertexShader:`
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
    }`});for(const f of e.outlets){const u=new Be(o,i);u.position.set(0,0,1.111),u.frustumCulled=!1,f.add(u)}return(f,u)=>{const d=.071+u.throttle*.45+u.boost*.53+u.kick*.25;s.time.value=f,s.power.value=d,a.power.value.set(f,d,u.boost);for(let c=0;c<2;c++){const l=e.outlets[c],n=e.jets[c],r=c===0?-1:1,p=.966+.071*d+.022*u.kick;l.scale.set(p,p,1-.063*u.boost),l.rotation.set(.083*u.spin.x-.03*u.spin.z*r+.04*u.vector.y,.08*u.spin.y-.04*u.vector.x,0),n.scale.setScalar(3.89+2.2*d+.69*u.kick),n.material.opacity=.249+.37*d+.024*Math.sin(41*f)}}}function w4(e,t,{home:a,helmet:o,panel:s},i,f,u){const c=new Un(192,{type:e.extensions.has("EXT_color_buffer_float")?l1:bs,minFilter:gs,generateMipmaps:!0}),l=new Vn(.046,5,c),n=new Ve(0,1.473,-3.291),r=new we({uniforms:{cabin:{value:c.texture},center:{value:n},solar:{value:$0},pits:{value:f},weight:{value:0}},vertexShader:`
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
      }`,side:Zl,transparent:!0,depthWrite:!1,blending:gt}),p=new Be(i.geometry,r);p.renderOrder=82,p.visible=!1,t.add(p),s.uniforms.seat.value=n,u.uniforms.cabinFrame.value=t.matrixWorld,u.uniforms.scuffs.value=f;let h=-1,b=0;const m=new v0;return function(w,k=!1){if(p.visible=w>.943,u.uniforms.surround.value=k?c.texture:null,!p.visible&&!k){h=-1;return}if(r.uniforms.weight.value=se.smoothstep(w,.945,.998),h>=0&&++b%2)return;const z=e.getRenderTarget(),S=e.getClearAlpha();if(e.getClearColor(m),e.setClearColor(0,0),t.updateWorldMatrix(!0,!1),l.quaternion.copy(t.quaternion),l.position.copy(n).applyQuaternion(l.quaternion).add(t.position),l.updateMatrixWorld(!0),s.uniforms.inside.value=null,o.visible=!1,h<0){c.texture.generateMipmaps=!0;const T=e.autoClear;e.autoClear=!0,l.update(e,a),e.autoClear=T,h=0}else c.texture.generateMipmaps=h===5,e.setRenderTarget(c,h),e.clear(),e.render(a,l.children[h]),h=(h+1)%6;e.setRenderTarget(z),o.visible=!0,s.uniforms.inside.value=c.texture,e.setClearColor(m,S)}}function M4(){let e,t,a,o,s,i,f,u,d,c=!1,l=-1,n=!1,r=!1;function p(){const w=e=new AudioContext,k=(x,y=0)=>{const g=w.createGain();return g.gain.value=y,g.connect(x),g},z=(x,y,g,A)=>{const C=w.createBiquadFilter();return C.type=y,C.frequency.value=g,C.Q.value=A,C.connect(x),C},S=w.createDynamicsCompressor();S.threshold.value=-13,S.knee.value=9,S.ratio.value=7,S.attack.value=.003,S.release.value=.124,S.connect(w.destination),t=k(S),a=z(t,"lowpass",750,.59);const T=w.createBuffer(1,w.sampleRate*5,w.sampleRate),R=T.getChannelData(0);for(let x=0;x<R.length;x++)R[x]=Math.random()*2-1;const M=w.createBufferSource();M.buffer=T,M.loop=!0,s=k(z(a,"lowpass",112,3.1)),i=k(z(a,"bandpass",618,.75)),f=k(z(a,"highpass",950,1.8)),d=w.createStereoPanner(),d.connect(f),M.connect(s),M.connect(i),M.connect(d),M.start(),u=k(a),o=[29.37,29.92,43.7,58.4,87.6,116.9,175.3,350.1,354.2].map((x,y)=>{const g=w.createOscillator();g.type=y===2||y===4?"triangle":"sine",g.frequency.value=x;const A=w.createStereoPanner();return A.pan.value=y%2?-.39:.39,A.connect(u),g.connect(k(A,[.099,.096,.079,.068,.051,.031,.013,.006,.005][y])),g.start(),{oscillator:g,hz:x}})}function h(w,k,z,S,T,R=.011){const M=e.createOscillator(),x=e.createGain();M.type="triangle",M.frequency.setValueAtTime(k,w),M.frequency.exponentialRampToValueAtTime(z,w+T*.42),x.gain.setValueAtTime(1e-4,w),x.gain.exponentialRampToValueAtTime(S,w+R),x.gain.exponentialRampToValueAtTime(1e-4,w+T),M.connect(x).connect(a),M.start(w),M.stop(w+T),M.onended=()=>{M.disconnect(),x.disconnect()}}function b(){return e||p(),c=!c,c&&e.resume(),l=-1,c}function m(w,k,z){if(!e)return;const S=e.currentTime;if(!c||z){t.gain.setTargetAtTime(0,S,.04),l=-1;return}if(S-l<.021)return;const T=w.throttle,R=w.boost,M=Math.min(1.35,w.velocity.length()/jl),x=Math.min(1,Math.abs(w.vector.x)+Math.abs(w.vector.y)+w.spin.length()*.59);R>.17&&!n&&(h(S,91,29,.64,1.08),h(S,171,55,.27,.52),h(S+.054,174,48,.21,.74),h(S+.102,354,921,.04,.72),n=!0),R<.068&&n&&(h(S,264,61,.123,.64),n=!1),w.jolt>.24&&!r&&h(S,129,28,.37,.57),r=w.jolt>.13;const y=(g,A,C)=>g.setTargetAtTime(A,S,C);l<0&&y(t.gain,.71,.071),y(a.frequency,(1240+T*890+840*R)*(1-.66*k),.13),y(s.gain,.28+.58*T+.59*R+.66*w.kick+.52*w.jolt,.041),y(i.gain,.041+.114*T+.113*R+.31*w.kick,.084),y(f.gain,.008+.039*M+.166*x+.19*w.jolt+.31*w.heat+.17*w.air*M+.077*Math.max(0,w.vector.z),.047),y(d.pan,w.vector.x*.53,.053),y(u.gain,.39+.44*T+.46*M+.21*R,.089);for(const{oscillator:g,hz:A}of o){const C=A>150?1+.45*T+.68*R+.23*M:1+.14*T+.12*R+.132*M;y(g.frequency,A*C,A>150?.257:.129)}l=S}function v(w){if(!e||!c)return;const k=e.currentTime;w==="pulse"?(h(k,680,126,.125,.084,.0019),h(k,186,46,.41,.134,.003),h(k+.005,85,33,.32,.201,.006)):(h(k,w==="impact"?123:81,27,.47,.91),h(k+.014,319,68,.108,.43),h(k+.087,89,29,.23,.68))}return{toggle:b,update:m,event:v}}function k4(e){const t=new Ce,a=new ae(5.65),o=new ae;a.fair([[-8,.175,-.09,.24],[-5,.62,-.45,.67],[-1,1.381,-.77,1.23],[2,1.6,-.92,1.45],[4.2,1.02,-.61,.9]],13421247,.694,12,1),a.fair([[-5,.22,.41,.75],[-1.44,.67,1,2.01],[.9,.654,1.23,1.67]],2239024,.85,12,1);for(const s of[-1,1])a.plate([[s,-4],[s*2.3,-2.7],[s*8.3,3.88],[s*8.1,4.8],[s*5.51,4.63],[s,2.3]],-.45,.012,8750464,.072),a.plate([[s*3.44,-1.1],[s*4.26,-.19],[s*4.26,3.85],[s*3.44,3.41]],.013,.026,10370337),a.tube(s*7.74,-.224,3,.188,4.24,3290168,8),a.barrel(s*1.82,.142,[[-3.63,.366],[-1.32,.814],[1.6,.903],[2.1,.866],[4.57,.744]],(i,f)=>i===1?11644840:f%2?4276809:2698289,10,!0),a.beam([s*1.76,.21,1.82],[s*3.24,2.634,4.58],.137,6645353,1.36),o.tube(s*1.82,.14,4.602,.524,.154,ne(6867967,9),10),o.box(7.74*s,-.22,5.11,.192,.148,.13,ne(16071697,8)),a.tube(s*1.82,.142,3.88,.836,.42,4869976,10),a.tube(s*1.82,.142,4.38,.796,.28,1448222,10),a.tube(s*3.672,.073,1.77,.164,3.63,7632250,7);return a.mesh(t,e.hull,!1),o.mesh(t,e.lights,!1),t}function z4(e,t){const a=le(1131),o=[];for(let r=0;r<13;r++){const p=new Ce,h=new ae(6),b=new ae;e.add(p);const m=r<5?260:920;p.position.set(a(-.68,.68)*m,a(-.2,.26)*m,-m*a(.51,2.2));for(let v=0;v<29;v++){const w=a(-.56,.56)*m,k=a(-.45,.45)*m,z=a(-.57,.7)*m;let S=(.075+.88*a()**4)*m*.0035;v===0&&(S*=3);const T=ne(a()<.3?10260345:5328460,a(.44,1.26)),R=[a(0,6),a(0,6),a(0,6)];h.box(w,k,z,S*1.71,S*.43,S,T,R),v%4===0&&h.box(w+S*.56,k,z,S*.37,S*2.03,S*.32,3355190,R),v%10===0&&b.box(w,k,z,S*.21,S*.31,S*1.46,ne(16766364,1.13),R)}h.mesh(p,t.rail,!1),b.mesh(p,t.lights,!1),o.push(p)}const s=new R0,i=[];for(let r=0;r<1820;r++)i.push(a(-125,125),a(-125,125),a(-125,125));s.setAttribute("position",new Ae(i,3));const f=new we({uniforms:{time:{value:0},intensity:{value:1}},vertexShader:`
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
    }`,depthWrite:!1,transparent:!0,blending:gt}),u=new In(s,f);u.frustumCulled=!1,e.add(u);const d=new R0,c=new Float32Array(i.length*2);for(let r=0;r<i.length;r+=3){const p=i[r],h=i[r+1],b=i[r+2];c.set([p,h,b,p,h,b],r*2)}d.setAttribute("position",new Ae(c,3));const l=new we({uniforms:{time:f.uniforms.time,velocity:{value:F()}},transparent:!0,blending:gt,depthWrite:!1,vertexShader:`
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
      }`}),n=new ci(d,l);return n.frustumCulled=!1,e.add(n),(r,p,h)=>{n.visible=!!h&&p>16,n.visible&&l.uniforms.velocity.value.copy(h);for(let b=0;b<o.length;b++){const m=r*(.006+74e-5*b);o[b].rotation.set(-m*.416,m*(b%2?1:-1),m*.28)}f.uniforms.time.value=r,f.uniforms.intensity.value=.62+Math.min(.63,p*.0039)}}function S4(e,t,a){const o=k4(t),s=z4(e,t),i=[],f=[{points:[[-131,53,-376],[-51,92,-483],[388,184,-907],[949,-90,-1589],[1812,-375,-2807],[1779,395,-3815],[102,439,-4357],[-91,-164,-2148],[-99,-83,-959]],speed:73,count:4,offset:.029,scale:1.32},{points:[[433,-31,-724],[176,26,-528],[-53,99,-841],[-123,32,-1653],[559,-207,-2495],[1542,286,-1673],[945,69,-857]],speed:58,count:3,offset:.051,scale:1.27},{points:[[-120,68,480],[13,34,45],[58,29,-245],[143,13,-580],[146,-270,-1483],[522,-621,-1027],[444,-172,580]],speed:101,count:3,offset:.985,scale:.94},{points:[[663,316,-2368],[-242,611,-2491],[-822,928,-1211],[144,572,100],[573,263,-654]],speed:93,count:5,offset:.01,scale:1.33},{points:[[-92,-56,-314],[-38,24,-796],[240,321,-2835],[2658,1285,-3561],[1825,280,1259],[-435,-258,842]],speed:126,count:3,offset:.225,scale:1.03}];for(const{points:z,speed:S,count:T,offset:R,scale:M}of f){const x=new qo(z.map(g=>F(...g)),!0);x.arcLengthDivisions=640;const y=x.getLength();for(let g=0;g<T;g++){const A=new Jl;A.scale.setScalar(M),A.isTraffic=!0,a.push(A);const C=Math.ceil(g/2),D=C*(g%2?-1:1);i.push({obj:A,curve:x,length:y,speed:S,offset:R-C*33/y,side:D})}}const u=i.length,d=o.children.map(({material:z,geometry:S})=>{const T=new Co(S,z,u);return T.instanceMatrix.setUsage(T0),T.frustumCulled=!1,e.add(T),T}),c=new Ae(new Float32Array(u*6),3);c.setUsage(T0);const l=new R0;l.setAttribute("position",c);const n=new In(l,new we({transparent:!0,depthWrite:!1,blending:gt,vertexShader:`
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
    `}));n.frustumCulled=!1,e.add(n);const r=F(),p=F(),h=F(),b=F(),m=F(),v=F(0,1,0),w=F(),k=new ke;return(z,S,T)=>{let R=0;for(const M of i){const x=(1+M.offset+z*M.speed/M.length)%1;M.curve.getPointAt(x,p),M.curve.getTangentAt(x,h),M.curve.getTangentAt((x+.012)%1,m),b.crossVectors(h,v).normalize(),M.obj.position.copy(p).addScaledVector(b,M.side*29),M.obj.position.y+=M.side*8,k.lookAt(w,h,v),M.obj.quaternion.setFromRotationMatrix(k),M.obj.rotateZ(-.285-m.dot(b)*1.28+.078*M.side),M.obj.updateMatrix();for(const y of d)y.setMatrixAt(R,M.obj.matrix);for(let y=0;y<2;y++)r.set(y?1.82:-1.82,.14,4.828).applyMatrix4(M.obj.matrix),c.setXYZ(2*R+y,r.x,r.y,r.z);R++}for(const M of d)M.instanceMatrix.needsUpdate=!0;c.needsUpdate=!0,s(z,S,T)}}function A4(e){const t=e.getContext(),a=t.getExtension("WEBGL_debug_renderer_info"),o=a?t.getParameter(a.UNMASKED_RENDERER_WEBGL):"",s=/swiftshader|llvmpipe|software/i.test(o),i=matchMedia("(pointer:coarse)").matches,f=s?72e4:i?154e4:372e4,u=Math.min(e.capabilities.maxTextureSize,s?1536:i?2048:4096),d=s?0:Math.min(e.capabilities.maxSamples,i?2:4);return{budget:f,shadowSize:u,samples:d}}function T4(e,t,a,o){let s=1,i=0,f=0,u=0,d=0,c=1;function l(){const n=Math.max(1,innerWidth),r=Math.max(1,innerHeight),p=Math.min(devicePixelRatio,Math.sqrt(o.budget/(n*r)))*s;e.aspect=n/r,e.updateProjectionMatrix();const h=n*r*p*p>264e4?Math.min(2,o.samples):o.samples;t.resize(n*p,r*p,s<.7?0:h),a.setDensity(r*p),c=1.5}return window.addEventListener("resize",l),l(),n=>{if((c-=n)>0||n===0||document.hidden||(f+=n,i++,f<1.4))return;const r=i/f;i=0,f=0,u=r<48?u+1:0,d=r>58?d+1:0,u>=2&&s>.56?(s=Math.max(.56,s*(r<30?.72:.86)),l(),u=0):d>=6&&s<1&&(s=Math.min(1,s+.07),l(),d=0)}}const Zn=Math.sqrt(27)/2,Ss=.083;let Mn=Ss/Zn;for(let e=0;e<8;e++)Mn=Ss/(Zn*Math.sqrt(1-Mn));const et=768,Ft=256,X1=256,$t=Math.PI/(Ft*2);function R4(e,t){let a=Mn;const o=Math.max(e,1e-5)*Zn;let s=Math.sqrt(1/(o*o)-a*a*(1-a)),i=0;const f=4*Ft;let u=0;for(;u<Ft*12;u++){u<=f&&t&&!(u&1)&&(t[u/2]=a);const d=a*(1.5*a-1),c=3*a-1,l=s*c,n=3*s*s+c*d,r=a;if(a+=$t*(s+$t*(d*.5+$t*(l/6+$t*n/24))),s+=$t*(d+$t*(l*.5+$t*(n/6+$t*(9*s*d+c*l)/24))),a>=1||a<=0){a<=0&&(i=$t*(u+r/(r-a)));break}}return t&&u<f&&t.fill(i?0:1,(u>>1)+1),i}function C4(){const e=new Uint16Array(4*et*(Ft+2)),t=ui.toHalfFloat,a=new Float64Array(2*Ft+1),o=new Float64Array(et),s=new Float64Array(et);for(let u=0;u<et;u++){const d=u-X1,c=1+(d<0?-((d/X1)**2):5*(d/(et-1-X1))**2),l=R4(c,a);o[u]=Math.asin(c*Ss),s[u]=l?Math.PI-l:-10;const n=t(l?Math.sin(l):0),r=t(l?-Math.cos(l):0);for(let p=0;p<=Ft;p++){const h=4*(p*et+u);e[h]=t(a[p]),e[h+1]=t(a[p+Ft]),e[h+2]=n,e[h+3]=r}}let i=X1+1;for(let u=0;u<et;u++){const d=.56*u/(et-1);for(;i<et-1&&s[i]<d;)i++;const c=se.clamp((d-s[i-1])/(s[i]-s[i-1]),0,1),l=se.lerp(o[i-1],o[i],c);e[4*((Ft+1)*et+u)]=t(se.lerp(l,d,se.smoothstep(d,.245,.514)))}const f=new r1(e,et,Ft+2,En,l1);return f.minFilter=f.magFilter=pa,f.needsUpdate=!0,f}const Wi=`
uniform sampler2D rayPaths;
const float shadowAngle=${Ss};
const float rays=${et}.;
const float entries=${Ft}.;
const float criticalIndex=${X1}.;
`,P4=`
${Wi}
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
}`,Ir=F(.442,.503,-1).normalize(),Xs=.044,Wa=F(-.048,.325,-1).normalize(),Hi=674e4,D4=Wa.clone().multiplyScalar(Hi/.111).sub(Dn),E4=F(0,1,0).projectOnPlane(Wa).normalize().applyAxisAngle(Wa,.27).multiplyScalar(Math.sqrt(1-.249**2)).addScaledVector(Wa,.249),Ur=F(4520688,624381,-12393461),_r=85600,q4=`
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
`,Nr=`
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
`;function j4(e,t,a,o,s){const i=new r1(new Uint8Array(s),4096,1,En);i.generateMipmaps=!0,i.minFilter=ha,i.magFilter=pa,i.needsUpdate=!0;const f={rayPaths:{value:null},singularity:{value:new Ve},polar:{value:new Ve(0,1,0)},ringProfile:{value:i},giantCenter:{value:D4},giantRadius:{value:Hi},ringPole:{value:E4}};o.wrapS=t.wrapS=a.wrapS=q1;const u=new R0;u.setAttribute("position",new Ae([-1,-1,0,3,-1,0,-1,3,0],3));const d=new we({uniforms:{...e.params,giant:{value:o},lunar:{value:t},relief:{value:a},satellite:{value:Ir},minorCenter:{value:Ur},minorRadius:{value:_r},lunarRadius:{value:Xs},...f,sun:{value:$0},planet:{value:Ll},limb:{value:Fl}},depthWrite:!1,vertexShader:`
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
    ${io}
    uniform vec3 sun,planet;
    uniform float limb;
    varying vec3 ray;
    ${Nr}
    ${q4}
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
    ${P4}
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
    }`}),c=new Be(u,d);c.frustumCulled=!1,c.renderOrder=999;const l=le(1358),n=[],r=[],p=[];for(let w=0;w<44e3;w++){const k=l(0,Z),z=l(-1,1),S=Math.sqrt(1-z*z),T=S*Math.cos(k),R=S*Math.sin(k),M=new Ve(T,z,R);if(M.dot(Ir)>Math.sqrt(1-Xs*Xs))continue;const x=Math.pow(l(),12),y=(.008+l(.005,.053)+.46*x*x)*Math.min(1,3*(1-M.dot($0)));n.push(T,z,R),r.push(y*l(.61,1),y*.89,y*l(.76,1.4)),p.push(l(.45,1.1)+x*1.32)}const h=new R0;h.setAttribute("position",new Ae(n,3)),h.setAttribute("color",new Ae(r,3)),h.setAttribute("size",new Ae(p,1));const b=new we({vertexColors:!0,transparent:!0,blending:gt,depthWrite:!1,uniforms:{...e.params,scale:{value:1},...f,minorCenter:{value:Ur},minorRadius:{value:_r}},vertexShader:`
    ${Nr}
    ${Wi}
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
    void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(tint*exp(-dot(q,q)*13.),1.);}`}),m=new In(h,b);m.frustumCulled=!1,c.add(m);let v=1;return m.onBeforeRender=(w,k,z)=>{b.uniforms.scale.value=z.fov<0?.25:v},c.gravity=w=>{const k=f.singularity.value;w?(f.rayPaths.value??=C4(),k.set(.414,-.065,-1).normalize().applyQuaternion(w),f.polar.value.set(0,1,0).applyQuaternion(w)):k.setScalar(0)},c.setDensity=w=>{v=Math.min(1.9,w/960)},c}const F4=`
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
}`,L4=`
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
}`;function V4(e,t,a,o,s,i,f){const u=Array.from({length:2},()=>new S0(1,1,{type:f,depthBuffer:!1})),d=i.uniforms,c=e(F4,{depth:s.depthTexture,img:s.texture,clipAB:d.clipAB.value,logRange:d.logRange.value,px:d.px.value,focus:1,scale:0}),l=e(L4,{field:u[0].texture,aspect:new w0,feather:0});return d.apertureImage={value:null},d.defocus={value:0},function(r,p){const h=p>.001&&r>.12;if(d.defocus.value=h?1:0,!h)return;const b=s.height,m=s.width/b,v=.012/d.slope.value.y,w=.026,k=p*.009*v/(.024*Math.max(.08,r-v)*w),z=Math.min(656,Math.max(1,b>>1)),S=Math.max(1,Math.round(z*m));for(const T of u)T.setSize(S,z);c.uniforms.img.value=d.img.value,c.uniforms.focus.value=r,c.uniforms.scale.value=k,l.uniforms.aspect.value.set(w/m,w),l.uniforms.feather.value=1/(z*w),a.material=c,t.setRenderTarget(u[0]),t.render(a,o),a.material=l,t.setRenderTarget(u[1]),t.render(a,o),d.apertureImage.value=u[1].texture}}function I4(){const e=document.createElement("canvas"),t=1536,a=1024;e.width=t,e.height=a;const o=e.getContext("2d"),s=le(4851);o.fillStyle="black",o.fillRect(0,0,t,a);for(let f=0;f<6700;f++){const u=s(0,t),d=s(0,a);o.strokeStyle="rgba(255,255,255,"+s(.04,.39)+")",o.lineWidth=s(.2,1.12),o.beginPath();const c=s(1,4);o.ellipse(u,d,c*.37,c,s(0,6),0,s(.5,5)),o.stroke()}for(let f=0;f<1520;f++){const u=s(0,t),d=s(0,a),c=s(0,6),l=s(4,41);o.strokeStyle="rgba(255,255,255,"+s(.016,.125)+")",o.lineWidth=s(.17,.94),o.beginPath(),o.moveTo(u,d),o.lineTo(u+l*Math.sin(c),d+l*Math.cos(c)),o.stroke()}const i=new xs(e);return i.wrapS=i.wrapT=q1,i}const Br=`
varying vec2 st;
void main(){st=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,U4=`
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
}`,_4=`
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
}`,N4=`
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
}`;function B4(e,t,a,o){const i=e.extensions.has("EXT_color_buffer_float")?l1:bs,f=new S0(1,1,{type:i,depthBuffer:!1}),u=new S0(1,1,{type:i,depthBuffer:!1});let d=!1;const c=new S0(1,1,{type:i,samples:4,depthTexture:new hi(1,1,a?qn:pi)}),l=Array.from({length:6},()=>new S0(1,1,{type:i,depthBuffer:!1})),n=new R0;n.setAttribute("position",new Ae([-1,-1,0,3,-1,0,-1,3,0],3));const r=new xa;function p(V,E){const I={};for(const[O,$]of Object.entries(E))I[O]={value:$};return new we({uniforms:I,vertexShader:Br,fragmentShader:V,depthTest:!1,depthWrite:!1})}const h=p(U4,{img:null,weather:f.texture,lensDepth:c.depthTexture,ground:0,nearThreshold:a?(t.near*t.far/90-t.near)/(t.far-t.near):Math.log2(91)/Math.log2(t.far+1),first:0,px:new w0}),b=[0,1].map(()=>new S0(1,1,{type:i,depthBuffer:!1})),m=p(_4,{radiance:c.texture,cover:f.texture,slope:new w0,sunCenter:new Ve,reduced:l.at(-1).texture,history:b[0].texture,delta:-1,heightM:0});let v=0;const w=p(N4,{clouds:f.texture,heightM:0,heat:0,throughGlass:0,iris:b[0].texture,img:c.texture,depth:c.depthTexture,px:new w0,source:new Ve,previous:new ke,slope:new w0,shutter:0,cabin:0,head:new w0,glass:I4(),clipAB:new w0(t.near*t.far/(t.far-t.near),t.near/(t.far-t.near)),logRange:Math.log2(t.far+1),time:0,exposure:1.034,engagement:0});l.forEach((V,E)=>w.uniforms["b"+E]={value:V.texture});const k=ji(o,c.depthTexture,Br,w.uniforms.logRange,w.uniforms.clipAB),z=new S0(1,1,{depthBuffer:!1,format:ua,minFilter:R1,magFilter:R1}),S=p(`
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
    }`,{depth:c.depthTexture,cutoff:a?w.uniforms.clipAB.value.x/84-w.uniforms.clipAB.value.y:Math.log2(85)/w.uniforms.logRange.value});k.defines.NEAR_MASK=1,k.uniforms.openTiles={value:z.texture},k.uniforms.useMask={value:!1};const T=p(`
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
    }`,{air:u.texture,dense:0,packedRows:1,depth:c.depthTexture,clipAB:w.uniforms.clipAB.value,logRange:w.uniforms.logRange.value}),R=new Be(n,w);R.frustumCulled=!1;const M=V4(p,e,R,r,c,w,i),x=new S0(1,1,{type:i,depthBuffer:!1}),y=p(`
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
    }`,{radiance:c.texture,depth:c.depthTexture,weather:f.texture,cutoff:h.uniforms.nearThreshold.value}),g=new r1(new Uint8Array(4),1,1);g.needsUpdate=!0;let A,C;function D(V){A=V;const E=V.material;E.uniforms.pitting.value=w.uniforms.glass.value,C=new we({defines:{...E.defines,REFRACT:1},uniforms:{...E.uniforms,background:{value:c.texture},backDepth:{value:c.depthTexture},weatherLayer:{value:f.texture},pixel:w.uniforms.px,frustum:w.uniforms.slope,logRange:w.uniforms.logRange,clipAB:w.uniforms.clipAB},vertexShader:E.vertexShader,fragmentShader:E.fragmentShader,vertexColors:!0,depthTest:!1,depthWrite:!1})}e.autoClear=!1;function q(V,E,I=4){V=Math.round(V),E=Math.round(E),c.samples!==I&&(c.dispose(),c.samples=I),e.setSize(V,E,!1),c.setSize(V,E),z.setSize(Math.ceil(V/4),Math.ceil(E/4)),d=V*E>=1228800;const O=Math.min(.753,Math.sqrt(518400/(V*E))),$=d?Math.max(2,2*Math.round(.5*V*O)):Math.max(1,Math.floor(V*O)),K=Math.max(1,Math.floor(E*O));f.setSize($,K),u.setSize(d?$:1,d?K:1),k.uniforms.screenHeight.value=K;const Y=d?2:1;k.uniforms.guard.value.set(Math.ceil(Y*V/$+Math.max(2.29,1.18*V/E)+.5),Math.ceil(Y*E/K+Math.max(1.18,2.29*E/V)+.5)),w.uniforms.px.value.set(1/V,1/E);for(const Q of l)V=Math.max(1,V>>1),E=Math.max(1,E>>1),Q.setSize(V,E)}const U=new ke,L=new Ve,j=new ke,N=new Ve;let B=-1;function P(V,E,I,O,$,K=0,Y=0){const Q=w.uniforms;Q.cabin.value=se.smoothstep(I,.94,1),Q.head.value.set(O.yaw*.5,O.pitch*.5);const W=E-B;Q.shutter.value=W>0&&W<.065?Math.min(.79,.0048/W):0,B=E,N.setScalar(0),$&&N.copy($),N.sub(L),L.setScalar(0),$&&L.copy($),N.lengthSq()>24e4&&(Q.shutter.value=0),j.makeTranslation(N).multiply(t.matrixWorld),Q.previous.value.multiplyMatrices(U,j),Q.slope.value.set(1/t.projectionMatrix.elements[0],1/t.projectionMatrix.elements[5]),U.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);const X=!!A&&A.parent.visible&&A.parent.parent.visible&&t.fov<24&&I<.5;X&&(A.visible=!1),e.setRenderTarget(c),e.clear(),e.render(V,t),X&&(A.visible=!0),Q.heat.value=o.heating.value,Q.engagement.value=o.engagement.value,Q.exposure.value=1.034*2**o.exposure.value,Q.heightM.value=o.altitude.value;const J=I>.75&&d;k.uniforms.useMask.value=J,J&&(e.setRenderTarget(z),R.material=S,e.render(R,r)),R.material=k,k.uniforms.basis.value.setFromMatrix4(t.matrixWorld),k.uniforms.slope.value.copy(Q.slope.value),k.uniforms.from.value.subVectors(t.position,o.terrainBase.value);const oe=d&&Q.heightM.value<26300,re=se.smoothstep(Q.heightM.value,19700,26300),_=oe&&re===0;if(k.uniforms.detailBudget.value=oe?1-re:0,k.uniforms.pixelStep.value=_?1/f.width:0,oe&&(u.viewport.z=_?f.width/2:f.width,T.uniforms.packedRows.value=Number(_),T.uniforms.dense.value=re),e.setRenderTarget(oe?u:f),e.render(R,r),oe&&(R.material=T,e.setRenderTarget(f),e.render(R,r)),X){x.setSize(c.width,c.height),e.setRenderTarget(x),R.material=y,e.render(R,r);const Te=A.material;A.material=C,e.render(A,t),A.material=Te}Q.throughGlass.value=Number(X);const H=X?x:c;Q.img.value=m.uniforms.radiance.value=H.texture,Q.clouds.value=h.uniforms.weather.value=m.uniforms.cover.value=X?g:f.texture,R.material=h,h.uniforms.ground.value=1-se.smoothstep(Q.heightM.value,4200,19500);let G=H;for(const Te of l)e.setRenderTarget(Te),h.uniforms.img.value=G.texture,h.uniforms.px.value.set(1/G.width,1/G.height),h.uniforms.first.value=G===H?1:0,h.uniformsNeedUpdate=!0,e.render(R,r),G=Te;R.material=m;const ee=m.uniforms,te=w.uniforms.source.value;te.copy($0).transformDirection(t.matrixWorldInverse);const ue=-te.z;te.applyMatrix4(t.projectionMatrix).multiplyScalar(.5).addScalar(.5),te.z=ue,ee.sunCenter.value.copy(te),ee.slope.value.copy(Q.slope.value),ee.history.value=b[v].texture,ee.heightM.value=Q.heightM.value,ee.delta.value=W>.5?-1:W,v=1-v,e.setRenderTarget(b[v]),e.render(R,r),Q.iris.value=b[v].texture,M(K,Y),e.setRenderTarget(null),R.material=w,w.uniforms.time.value=E,e.render(R,r)}return{installPane:D,pits:w.uniforms.glass.value,render:P,resize:q,cut(){B=-1}}}const O4=4e-4,Ki=.903,Ha=[{name:"Cabin services",x:-.668,z:-3.32,w:622,h:778},{name:"Data and video",x:.668,z:-3.32,w:622,h:778},{name:"Power distribution",x:.668,z:-3.033,w:778,h:622}],ds=e=>O4*622/e.w,So=1024,ot=So*2,kn=1053209,Or=1579035,Gi=2500138,Y1=4737352,$4=15387218,Qi=7542572,Xi=9145733,W4=[kn,$4,Qi,7282731],Yi="#e8e6ce",Zi=["2","3","5","7½","10","15","20","25"];function H4(e,t,a,o,s){const{w:i,h:f}=a,u=o%2*So+16,d=Math.floor(o/2)*So+16,c=(So-32)/Math.max(i,f);t.save(),t.translate(u,d),t.scale(c,c),t.textAlign="center",t.textBaseline="middle";const l=(x,y,g,A=9,C=Yi)=>{t.font="500 "+A+"px Arial, Helvetica",t.fillStyle=C,t.fillText(x,y,g)},n=(x,y,g,A,C=1,D="#c8ccbe")=>{t.beginPath(),t.moveTo(x,y),t.lineTo(g,A),t.lineWidth=C,t.strokeStyle=D,t.stroke()},r=(x,y,g,A,C)=>{t.beginPath(),t.roundRect(x,y,g,A,Math.min(C,g/2,A/2))},p=(x,y,g,A)=>{t.beginPath(),t.arc(x,y,g,0,6.2832),t.fillStyle=A,t.fill()},h=(x,y,g,A,C,D,q)=>e.box(x,-y,C,g,A,D,q),b=(x,y,g,A,C,D,q,U,L)=>{e.coat(()=>e.face([F(x,-y-A,C),F(x+g,-y-A,C),F(x+g,-y,C),F(x,-y,C)],16777215,[[D/ot,1-(q+L)/ot],[(D+U)/ot,1-(q+L)/ot],[(D+U)/ot,1-q/ot],[D/ot,1-q/ot]]))};function m(x,y,g,A,C,D,q,U=5){const L=x+g/2,j=(N,B)=>[N,g/2-B,-y-A+B,-y-B,(U-B)*2/(g-2*B),L];e.hull([j(D,0),j(C-1.6,0),j(C,1.45)],q)}const v=(x,y,g,A,C,D,q=7)=>{m(x,y,g,A,C,-20,Y1,q),t.fillStyle=D,r(x,y,g,A,q),t.fill(),t.strokeStyle="rgba(221,222,207,.23)",t.lineWidth=1.2,t.stroke();const U=1.45;b(x+U,y+U,g-U*2,A-U*2,C+.17,u+(x+U)*c,d+(y+U)*c,(g-U*2)*c,(A-U*2)*c)};function w(x,y,g,A,C=9){const D=x.length*C*.323+6;if(l(x,y,g,C),!(D>A*.5))for(const q of[-1,1])n(y+q*D,g,y+q*A/2,g),n(y+q*A/2,g,y+q*A/2,g+5)}function k(x,y,g=0,A=5){p(x,y,A+1,"#12161c"),e.barrel(x,-y,[[g,A],[g+1.6,A*.94],[g+2.2,A*.71]],ne(Xi,s(.45,1.22)),9,!0);const C=s(-1,1);for(const D of[C,C+1.571])e.box(x,-y,g+2.31,A*1.27,A*.32,.54,Or,[0,0,D])}function z(x,y,g=0,A=15){p(x,y,A+2.2,"#0a0c10");for(const C of[-1,1])p(x,y+C*(A+3),A*.214,"#0d1015");e.barrel(x,-y,[[g-.12,A],[g+1.09,A],[g+2.12,A*.924]],ne(10131852,s(.71,1.11)),16,!0),s()<.11&&e.box(x,-y,g+2.35,A*1.54,1,.43,Y1,[0,0,s(-.58,.33)])}function S(x,y,g,A,C=8921911){m(x-A*1.8,y-A*1.45,A*3.6,A*2.9,g+31,g+24,C,4);for(const D of[-1,1])h(x,y+D*1.34*A,A*3.61,3.6,g+13,25,C);e.barrel(x,-y,[[g+30.8,A*.64],[g+32,A*.58],[g+32.5,A*.44]],Gi,12,!0),h(x,y,A*.73,2,g+32.8,.71,kn),h(x,y-A*1.34,A*3.54,1.13,g+31.2,.6,13926787)}function T(x,y,g=0,A=5,C=16,D=0,q=0){const U=g<0?2:g===4?30:C;if(x+=(i*.5-x)*U*ds(a)/.356,y+=(f*.5-y)*U*ds(a)/.356,g===-1)return z(x,y,q,C*.951);if(g===-2){p(x,y,C+3,"#30151a"),e.barrel(x,-y,[[q,C*1.22],[q+2,C*1.14],[q+2.1,C*.78]],Qi,20),p(x,y,C,"#43403c"),n(x-C,y,x+C,y),n(x,y-C,x,y+C);return}const L=g===4;L&&(g=0);const j=ne(W4[g],s(.74,1.18)),N=C/16,B=t.createRadialGradient(x,y,8*N,x+2,y+2,29*N);B.addColorStop(0,"#06070b"),B.addColorStop(1,"rgba(0,0,0,0)"),p(x+2,y+2,29*N,B),e.at(x,-y,q,[0,0,0],()=>{e.m.scale(F(N,N,N));const P=ne(4934473,s(.47,.94));D&&(e.hull([[0,19,-19,19,.24],[2.47,19,-19,19,.24],[3.82,18.14,-18,18,.29]],P),e.box(0,17.55,4.05,28.1,1.27,.97,Y1));const V=ne(6644835,s(.31,.91));e.barrel(0,0,[[0,17.41],[4.17,17.7],[5.39,16],[7.14,14.71]],O=>O===1?V:Or,14),e.barrel(0,0,[[6.9,14.6],[13,14.25],[15.64,13.6],[16.36,9.45],[14.62,7.88]],j,16);const E=L?27:16.18;e.barrel(0,0,[[13.88,6.67],[E,6.86]],kn,12,!0);const I=Math.max(0,Zi.indexOf(String(A)));if(b(-5.26,-5.26,10.52,10.52,E+.23,So+I*92+8,So+35,79,79),D){const O=D<0?-1:1,$=D===2?[-1,1]:[O];for(const K of $){const Y=20*K;e.hose([[Y,-18,0],[Y,-17,21],[Y,-12,24],[Y,14,24],[Y,18,20],[Y,18,0]],3.57,P,8,8),e.box(Y,0,10.38,5.8,35,19,Y1)}}}),L&&S(x,y,q,C)}const R=(x,y,g)=>n(x,g,y,g,1.1,"#a3a697");function M(){t.fillStyle="rgba(196,186,160,.42)";for(let x=0;x<834;x++)t.fillRect(s(2,i-2),s(1,f-2),s(.16,1.69),s(.22,1.08));t.restore()}return{text:l,line:n,disk:p,rect:h,slab:m,plate:v,screw:k,plug:z,breaker:T,label:w,wire:R,finish:M}}function K4(e){const{text:t,plate:a,line:o,wire:s,screw:i,label:f,breaker:u,rect:d}=e;a(-1,-2,625,782,-6,"#b7b8ae");const c=[134,221,308,422,509,599,704],l=[["SRC","TK A","H₂O","DUMP","PUMP","VENT"],["H₂O","INLET","VENT","VALVE","WASH","HEAT"],["LOOP A","LOOP B","MAIN","AUX","SUMP","RCS"],["VENT","PORT","FLUID","PUMP","STBD","CAB"],["MAP","SEAT","PORT","RIGHT","FLOOD","AIR"],["DECK","BUNK","CABIN","AIRLOCK","FAN","SW 2"],["OXY","TANK","MODULE","RES","H₂O","MON"]],n=[[0,0,1,0,-1,1],[2,0,1,1,1,1],[1,1,0,1,1,-1],[-1,4,2,2,2,-2],[1,0,0,0,-1,2],[0,1,1,1,0,0],[-1,-1,0,0,0,0]],r=[[-1,-1,1],[1,1,1],[1,-1,-1],[3,3,-1],[-1,-1,3],[1,4,3],[0,0,0]],p=[[0,0,1],[-1,-1,-1],[1,1,-1],[4,-1,4],[1,1,1],[1,1,1],[0,0,0]];for(let h=-1;h<=1;h++){const b=h*304,m=Math.max(0,168+b),v=Math.min(622,468+b),w=h===0?"#3c4152":"#404454";a(m,54,v-m,303,0,w,11),a(m,361,v-m,399,0,w,11),h||(f("MAIN  B",317,79,264,11),f("WATER   SUPPLY",296,91,161,8),f("EXTERNAL  HEATERS",307,259,244,8),f("CABIN  SERVICES",327,374,237,8),f("INSTRUMENT  LIGHTS",334,468,226,8),f("ESS  2  CA",319,642,263,10),s(183,457,631));for(let k=0;k<7;k++){const z=c[k];for(let S=0;S<6;S++){const T=196+S*48.65+b;if(T<11||T>614)continue;const R=(h<0?r[k][S-3]:h>0?p[k][S]:n[k][S])??0,M=R<0?0:(S+k)%3===1?2:(k+S)%2?-1:0;u(T,z,R,[3,5,3,5,10,20][(k+S)%6],14.05,M),R>=0&&(t(l[k][S],T,z-32,8.2),t(["1 / 2","VLV","PRI","2 / 3","AUX","HTR"][S],T,z-23,7,"#dbd8c6")),S===2&&R>0&&o(T-19,z-21,T-19,z-1)}}for(const k of[196,363,442])k+b>8&&k+b<615&&i(k+b,78,.1,5.72)}for(const h of[101,456]){d(h,47,26,95,9,15,1447462),d(h,40,32,12,14,9,5658728),d(h-37,743,32,77,8,18,2168882);for(let b=0;b<5;b++)d(h-37+(b-2)*5.3,743,1.74,74,17.8,1.8,3155780)}t("S6B",321,742,14)}function G4(e){const{plate:t,label:a,text:o,line:s,screw:i,rect:f,breaker:u}=e;t(-1,-1,624,780,-6,"#565b5d"),a("MAIN   B",299,21,333,12);const d=[121,221,335,436,546,647],c=[[0,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,-1],[1,1,2,-2,-1,-1],[1,1,1,1,1,2],[0,-1,-1,1,1,1],[0,0,0,-1,-1,-1]],l=[["AUDIO","DECK","SPKR","SET","TALK","MAIN"],["INT","MIC","CONTROL","BUS","NAV","AUX"],["ELEC","ANT","CABLE","FEED","TRIM","LINK"],["CAM A","HEAT","CAM B","CTRL","MON 2","CCTV"],["FLOOD","LIGHT","AUX","CAM R","CAM L","SYNC"],["RIGHT","AUDIO","AUD CTR","NET","RES","TEST"]];for(const n of[-354,0,354]){const r=Math.max(0,126+n),p=Math.min(622,476+n);for(let h=0;h<3;h++){const b=36+218*h;t(r,b,p-r,216,1,h===2?"#525753":"#484e4f",13),f((r+p)/2,b+3,p-r-11,4.1,5.1,8.4,Gi);for(const m of[r+4,p-4])f(m,b+108,7,198,6.1,9.8,3684923);for(const m of[r+16,p-16])i(m,b+12,1,4.3)}for(let h=0;h<6;h++){const b=d[h];for(let m=0;m<6;m++){const v=162+55.15*m+n;if(v<9||v>611)continue;const w=n<0?[[-1,-1],[-1,0],[-1,-1],[1,1],[1,1],[2,2]]:[[0,0,0],[0,0,0],[0,0,0],[1,1,1],[0,0,0],[0,0,0]],k=n?w[h][n<0?m-4:m]??-1:c[h][m];u(v,b,k,[3,5,10,"7½",3,5][m],15.93,(h+m)%4===0?1:-1,1),k>=0&&(o(l[h][m],v,b-38,9.4),o(["PANEL","HTR","P / T","UNIT","CH 1","AUX"][m],v,b-27,8.5))}}}a("KU",217,278,151,11),a("TV",314,372,314,11),a("ESS   2CA",294,577,298,10);for(const n of[167,596])i(326,n,1,6);s(159,723,450,723),o("R14",335,737,17);for(const n of[52,294,547])i(n,737,-5,8)}function Q4(e){const{plate:t,rect:a,breaker:o,label:s,line:i,text:f,screw:u}=e;t(-1,-1,780,625,-9,"#939799"),t(0,0,113,551,-3,"#343a3b"),t(661,0,117,551,-3,"#3c4243"),t(124,-1,528,557,-2,"#393e40",13),t(155,10,464,511,0,"#383d3e",11),t(125,562,520,121,-1,"#616768");const d=["FLIGHT  PROCESSORS","POWER  AND  ANNUNCIATORS","CABIN  PRESSURE","STEERING  AND  INSTRUMENTS"],c=[["FLT 3","DATA","BAY 1","BAY 2","ALT","PUMP","PRESS","CONTR","TIMER","SYNC","VOL"],["TACAN","HEAT","TEMP","FIRE","VOLT","RIGHT","CAB","FWD","AFT","LAMP","AUX"],["RAD 1","RAD 2","NOSE","CABIN","SUPPLY","OXY","VALVE","INLET","ECS","FAN","VENT"],["ALT","MLS","ADC","STAR","ACCEL","LEFT","RIGHT","LIGHT","DIM","CH 2","NAV"]];for(let l=0;l<4;l++){const n=[177,254,329,395][l];s(d[l],378,n-48,387,8),f("BCDE"[l],150,n,10),a(385,n+2,425,39,1.42,2.48,3487801);for(let r=0;r<11;r++){const p=194+38.1*r,h=r===10||r===8&&l===2||r===5&&l===3?-1:(l===1||l===3)&&r<2?3:0;o(p,n-(r-5)*.55,h,(l+r)%2?3:5,12.56,r%3===0?-1:1,3),h>=0&&(f(c[l][r],p,n-32,7.2),f(["A1","B2","AC","2 / 3","FWD","AUX"][r%6],p,n-24,7))}}for(const l of[82,476]){const n=l===82?5:8;for(let r=0;r<n;r++){const p=191+r*40;o(p,l,r===2||r===5?4:0,10,13,2,1),r!==2&&r!==5&&a(p,l,16,4,18,3,Xi),f(["PUMP","H2O","NAV","CTRL","TRIM","GEN","DATA","AUX"][r],p,l-29,8.1)}}for(const l of[-1,1]){const n=388+l*290;for(const r of[91,450]){a(n,r,31,59,3,11,5527128);for(const p of[-1,1])u(n,r+p*12,8.58,5)}for(let r=0;r<5;r++)o(l<0?13:755,103+r*73,l<0?-1:0,3,12,1,-3);for(const r of[36,165,298,433,513])u(388+l*249,r,-1,5)}for(const l of[-1,1]){const n=388+l*143;a(n,532,80,36,3,9,Y1);for(const r of[-1,1])u(n+r*13,532,7.55,6);u(n,22,.2,5)}i(167,117,167,416),i(167,416,602,416),i(602,416,602,117),f("015",392,544,14)}function X4(e,t){const a=[],o=le(937927),s=new ae(214,74193),i=Nt(ot,ot,u=>{u.fillStyle="#0a0b12",u.fillRect(0,0,ot,ot),u.textAlign="center",u.textBaseline="middle";for(const[d,c]of Zi.entries())u.fillStyle=Yi,u.font="bold 48px Arial",u.fillText(c,So+47+92*d,So+76);for(const[d,c]of Ha.entries()){const l=s.idx.length,n=s.p.length;s.at(c.x,Ki,c.z,[-Math.PI/2,0,0],()=>{const p=ds(c);s.m.scale(F(p,p,p)),s.at(-c.w/2,c.h/2,0,[0,0,0],()=>{const h=H4(s,u,c,d,o);[K4,G4,Q4][d](h),h.finish()})});const r=new li().setFromArray(s.p.slice(n));a.push({start:l,end:s.idx.length,bounds:r})}});t.inserts.uniforms&&(t.inserts.uniforms.legend={value:i});const f=s.mesh(e,t.inserts);return f.userData.slices=a,f}const Ro=F(0,.647,-3.602);function Ji(e){return-.184*e.x}function el(e){return .084*e.z+.072*e.y}const Ys=2500651,Z1=8750465,v1=1381655,zn=4736060;function Y4(e,t){const a=new ae(.128,95142);a.at(0,0,0,[-Math.PI/2,0,0],()=>{a.barrel(0,0,[[0,.023],[.048,.025],[.051,.034],[.056,.033],[.076,.028],[.087,.034],[.096,.035],[.103,.029],[.146,.025],[.181,.026],[.196,.031],[.223,.021]],Ys,30,!0);for(const[s,i,f,u]of[[.043,.028,.009,Z1],[.054,.034,.007,v1],[.068,.031,.006,Z1],[.081,.036,.007,zn]])a.barrel(0,0,[[s,i-.003],[s+.002,i],[s+f,i],[s+f+.001,i-.002]],u,32);for(let s=0;s<24;s++){let i=Z*s/24;a.tube(.033*Math.cos(i),.033*Math.sin(i),.055,.00141,.004,v1,5)}}),a.at(0,.0124,0,[0,0,-.048],()=>{a.fair([[-.038,.021,.186,.22],[-.03,.033,.183,.23],[-.014,.041,.177,.234],[.018,.042,.178,.233],[.027,.04,.18,.231],[.031,.037,.18,.227]],Ys,.788,24),a.fair([[.026,.039,.18,.229],[.032,.039,.18,.23],[.0336,.037,.181,.228]],3487545,.65,24);for(const s of[-1,1])for(const i of[-1,1])a.tube(s*.031,.205+.017*i,.034,.0023,.002,Z1,10),a.tube(s*.031,.205+.017*i,.035,.001,6e-4,Ys,6);a.at(-.004,.223,.03,[-.377,.31,.194],()=>{a.barrel(0,0,[[0,.014],[.006,.015],[.008,.013],[.013,.009],[.014,.008]],zn,24,!0),a.barrel(0,0,[[.011,.009],[.018,.007],[.023,.009],[.028,.01],[.03,.0098],[.03,.008],[.026,.0072]],v1,24),a.tube(0,0,.025,.0072,.002,1053203,22);for(let s=0;s<16;s++){const i=s*Z/16;a.tube(.0096*Math.cos(i),.0096*Math.sin(i),.027,63e-5,.004,3882305,5)}});for(const[s,i,f,u]of[[-.021,.195,1655103,.009],[.018,.199,14969903,.011],[-.002,.199,v1,.0063]]){a.tube(s,i,.034,u+.0026,.004,Z1,12),a.barrel(s,i,[[.035,u+.001],[.039,u+9e-4],[.041,u]],1052948,20,!0),a.barrel(s,i,[[.039,u*.796],[.043,u*.811],[.045,u*.648],[.0455,u*.33]],f,20,!0);for(let d=-2;d<=2;d++)a.box(s,i+u*d*.213,.0455,u*1.05,68e-5,61e-5,f)}for(const s of[-1,1])a.at(.024*s,.219,.031,[-.38,.195*s,.17],()=>{a.tube(0,0,.003,.009,.009,9536356,8),a.tube(0,0,.009,.007,.005,v1,18),a.barrel(0,0,[[.01,.005],[.013,.006],[.018,.0046]],4472891,18,!0),a.box(0,0,.018,.006,.001,6e-4,v1)})});const o=a.mesh(e,t.trim);return o.position.copy(Ro),o}const $r=7433576,Wr=4999487,tl=3618616,Z4=5723733;function J4(e,t,a){const o=new ae(.093,528),s=[[-.016,.143,.026,.038,.009],[-.004,.143,.028,.048,.014],[.008,.142,.027,.052,.021],[.017,.144,.027,.055,.028],[.033,.145,.022,.056,.036],[.045,.146,.023,.056,.037],[.055,.147,.027,.055,.036],[.067,.149,.036,.05,.036],[.079,.151,.04,.045,.033],[.094,.154,.05,.044,.035],[.111,.157,.062,.043,.038],[.124,.158,.07,.038,.036]],i=(d,c,l=0)=>{const[n,r,p,h,b]=s[d],m=c/40*Z,v=Math.cos(m),w=Math.sin(m),k=Math.min(1,Math.max(0,(d-5)*.17)),z=.008*(1-Math.abs(w))*(1+Math.abs(v))-.00298*Math.cos(15*v)*Math.max(0,1-d*.23),S=.00164*Math.sin(9*m+d*.68)*Math.cos(m*.5+d*.41)+43e-5*Math.cos(16*m+d);return F(n-(p-.021)*k*.07-(w*.013+v*.009)*k+z*(d<2?.37:d<5?1:.55),r+v*(h+l+S)-.004*(1-k),p+w*(b+l+S)*(1+.29*k)+.0015*Math.sin(12*v)*Math.max(0,1-d*.12))},f=(d,c,l)=>s.slice(d,c).map((n,r)=>Array.from({length:40},(p,h)=>i(d+r,h,l)));o.surface(f(0,12,0),$r,!0,!0,-.05),o.coat(()=>o.surface(f(3,9,.00127),tl,!1,!0,.05));for(const d of[3,8]){const c=Array.from({length:43},(l,n)=>i(d,n,.00164).toArray());o.hose(c,87e-5,Z4,6,62);for(let l=0;l<37;l++){const n=(l+.5)*40/37;let r=i(d,n,.0021),p=i(d,n+.61,.0021);const h=d===3?.0016:-.0016;r.x+=h,p.x+=h,o.beam(r.toArray(),p.toArray(),44e-5,8880242,44e-5,5)}}for(let d=0;d<4;d++){const c=.101+d*.0235,l=[-.029,-.035,-.0375,-.034][d],n=c+.0011*d,r=[.0097,.0119,.01207,.0113][d],p=[[.034,c+.001,.037,.012,.011],[.012,c-.001,.041,r*1.07,r*1.06],[-.005,n,.039,r*.957,r*.943],[l*.62,n+71e-5,.033,r*.97,r*1.09],[l*.92,n+.003,.023,r*.928,r],[l,n+.003,.01,r*.961,r],[l,n+.002,-.006,r*.88,r*.914],[l*.81,n+.001,-.019,r*.861,r*.927],[l*.48,n+.001,-.03,r*.757,r*.828],[l*.34,n+.001,-.032,r*.44,r*.493],[l*.235,n+.001,-.032,.0017,.0016]],h=a(o,p,$r,814+d*43,.00193,29,20),b=h[2].reduce((v,w,k,z)=>w.z+.46*w.y>z[v].z+.46*z[v].y?k:v,0),m=h.slice(0,24).map(v=>v[b].toArray());o.hose(m,464e-6,7958110,5,27)}const u=[[.089,.172,.049,.022,.018],[.077,.182,.051,.02,.02],[.064,.193,.047,.018,.019],[.054,.202,.05,.016,.018],[.048,.205,.055,.0158,.0162],[.04,.207,.06,.015,.0134],[.038,.206,.059,.013,.0131],[.034,.205,.057,.009,.0094],[.031,.204,.055,.004,.0044]];o.coat(()=>{const d=a(o,u,4275769,341,.00153,32,24),c=d[16].reduce((l,n,r,p)=>n.z>p[l].z?r:l,0);o.hose(d.map(l=>l[c].toArray()),76e-5,4406841,5,34);for(const l of[16,18]){const n=d[l];o.hose(Array.from({length:17},(r,p)=>n[(c+p+16)%24].toArray()),5e-4,4801081,6,21)}},.84),o.mesh(e,t.suit)}function ef(e,t,a,o){const s=new ae(.207,311),i=7629914;o(s,[[0,0,-.012,.027,.028],[0,0,.006,.034,.033],[0,0,.027,.039,.04],[0,0,.077,.049,.048],[0,0,.11,.064,.057],[0,0,.156,.065,.063],[0,0,.243,.072,.069],[0,0,.311,.08,.073],[0,.005,.392,.083,.077],[0,.002,.438,.064,.056]],4671547,416,.0118,86,38);const d=[[-.034,.025,.026],[-.027,.037,.042],[-.02,.042,.047],[-.012,.041,.045],[.008,.043,.046],[.016,.047,.047],[.024,.049,.047],[.031,.048,.044],[.046,.05,.047],[.052,.053,.051],[.057,.054,.052],[.062,.052,.05],[.074,.055,.055],[.082,.057,.055],[.084,.054,.053]].map(([m,v,w],k)=>Array.from({length:40},(z,S)=>{const T=Z*S/40,R=.00167*Math.sin(T*7+k*.368)+76e-5*Math.cos(9*T-1.1*k);return F((v+R)*Math.cos(T),(w+R)*Math.sin(T),m+.00139*Math.sin(4*T+k*.197)+.00237*Math.cos(2*T))}));s.surface(d,m=>m<3?9273452:m<7?i:m===9?Wr:5919560,!1,!0,.3);for(const m of[2,6,10,13]){const v=d[m].map(w=>w.clone().multiplyScalar(1.012).toArray());s.hose(v.concat(v.slice(0,2)),.00107,m===2?10262148:Wr,5,49)}s.coat(()=>s.surface(d.slice(3,6).map(m=>m.map(v=>F(v.x*1.044,v.y*1.044,v.z))),tl,!1));const c=[[.024,.056,.103],[.026,.059,.166],[.031,.066,.237],[.031,.072,.309],[.024,.074,.337]],l=new qo(c.map(m=>F(...m)));for(const m of[-1,1])s.hose(c.map(([v,w,k])=>[v+.007*m,w-.003*m,k]),.004,4933944),s.hose(c.map(([v,w,k])=>[v+.013*m,w-.005*m,k]),.00153,i);for(let m=0;m<48;m++){const v=l.getPointAt(m/48);s.box(v.x+.001*(m%2),v.y,v.z,.007,.0034,.0027,10525058,[0,0,-.38])}s.coat(()=>{s.box(.023,.058,.112,.015,.008,.023,Z1,[.024,.02,-.347]),s.box(.022,.063,.139,.009,.004,.048,zn,[-.042,0,-.38])});const n=s.mesh(e,a.suit),r=F(),p=F(),h=F(0,0,1);function b(){n.position.set(.111,.157,.063).applyQuaternion(t.quaternion).add(t.position),r.set(.326,.954,n.position.z),r.z+=Math.sqrt(Math.max(.01,.391**2-n.position.distanceToSquared(r))),p.subVectors(r,n.position),n.quaternion.setFromUnitVectors(h,p.normalize())}return b(),b}function tf(e,t){const c=[[-.181,.098,.121,.109,.013],[-.166,.129,.141,.139,.015],[-.145,.153,.165,.149,.01],[-.136,.161,.177,.156,.004],[-.131,.162,.178,.158,.004],[-.122,.164,.181,.163,.003],[-.096,.172,.186,.166,.001],[-.044,.183,.191,.173],[.016,.184,.194,.179],[.054,.181,.193,.177],[.082,.177,.188,.168],[.109,.169,.18,.16],[.134,.156,.163,.143],[.156,.14,.148,.129],[.174,.12,.129,.111],[.19,.098,.106,.091],[.202,.074,.082,.071],[.211,.049,.056,.046],[.216,.024,.026,.023],[.217,.008,.009,.008]].map(([m,v,w,k,z=0])=>Array.from({length:56},(S,T)=>{const R=Z*T/56;return F(v*Math.sin(R),m,z+Math.cos(R)*(Math.cos(R)>0?w:k))}));e.surface(c,(m,v)=>{if(m<5)return[2105115,4275767,1447447,7960169,1447447][m];if(v===0||v===55)return 9126693;const w=Math.min(v,55-v);return m<9&&w<11?9670787:w>=10&&w<=16&&m>=10&&m<15-(Math.abs(w-13)>2?1:0)?8750201:w===18&&m>12?13153940:12828333},!0,!0,.72);function l(m,v){const w=v*v,k=-.095+.032*w+.067*Math.exp(-24*w),z=.148-.039*w-.036*w*w,S=k+(z-k)*m,T=v*(1.445+.106*Math.sin(m*Math.PI)-.076*(1-m)),R=Math.sqrt(1-((S-.021)/.207)**2);return F(.215*Math.sin(T)*R,S,-.016-.224*Math.cos(T)*R)}const n=Array.from({length:20},(m,v)=>Array.from({length:45},(w,k)=>l(v/19,1-k/22)));t.surface(n,2169622,!1,!1);for(const m of[n[0],n.at(-1)])e.hose(m.map(v=>v.toArray()),m===n[0]?.0046:.0065,1447447,8,44);const r=n.at(-1),p=(m,v,w)=>r.map((k,z)=>{const S=Math.abs(z-22)/22;return F(k.x*m,k.y+v*(1+.23*S),k.z*m+w*(1-S))}),h=[p(1.006,.001,-.003),p(1.018,.006,-.006),p(1.033,.009,-.005),p(1.043,.013,-.006),p(1.04,.021,-.005),p(1.026,.038,.004),p(1.008,.051,.024),p(.961,.061,.047),p(.869,.069,.093),p(.684,.073,.129),p(.551,.071,.181)];e.surface(h,(m,v)=>m===0?1447447:m===1?12826531:m===2?4604728:v===12||v===31?11771511:m===6&&(v<8||v>35)?8812385:12828333,!1,!1,.968);for(let m=2;m<43;m+=4){const v=h[5][m],w=F(v.x,v.y*.48,v.z).normalize();e.beam(v.clone().addScaledVector(w,-.004).toArray(),v.clone().addScaledVector(w,.0024).toArray(),.007,4604728,.007,9),e.beam(v.toArray(),v.clone().addScaledVector(w,.0028).toArray(),.0046,12826531,.0046,7)}for(const m of[6,26,38]){const v=h[4][m],w=h[5][m],k=F(v.x,.071,v.z).normalize(),z=v.clone().lerp(w,.2).addScaledVector(k,72e-5),S=[.18,-m*.046+1,.02];e.box(...z.toArray(),.016,.006,.0013,m===6?6693138:7563600,S)}e.surface([r,r.map(m=>F(m.x*.99,m.y+.007,m.z+.002)),r.map(m=>F(m.x*.957,m.y+.009,m.z+.012)),r.map(m=>F(m.x*.77,m.y-.019,m.z*.66))],m=>m===0?4735544:m===1?3814960:1447447,!1,!1,.95);for(const m of[-1,1]){const v=(z,S,T)=>[z*m,S,T];e.hose(n.map(z=>z[m===1?0:44].toArray()),.0053,2828580,7,20),e.at(m*.207,.037,-.063,[.023,-.304*m,.076*m],()=>{e.fair([[-.072,.022,-.051,.043],[-.068,.028,-.062,.051],[-.061,.032,-.064,.056],[-.047,.035,-.066,.06],[-.026,.037,-.065,.064],[.014,.038,-.064,.067],[.047,.029,-.058,.053],[.075,.022,-.039,.023]],(z,S)=>z===0?7826009:z===1?1447447:z===6?4604728:S===5?11906971:14801605,.465,28,3);for(const z of[-.031,.027]){const S=z>0;e.barrel(0,z,[[-.0794,.0117],[-.0796,.0133],[-.0792,.0146],[-.078,.0152],[-.0777,.016],[-.0761,.0165],[-.0755,.0178],[-.0748,.0188],[-.0716,.0191],[-.068,.0181]],T=>[7566440,12826531,5393728,11836529,4604728,1447447,9013113,5461326,2828580][T],28,!1),e.barrel(0,z,[[-.0788,.004],[-.0786,.007],[-.0781,.0093],[-.0773,.0114],[-.076,.0127],[-.075,.0134]],T=>(S?[14871518,10333349,6452857,3160372,4671032]:[11511434,4670776,6381392,9406318,2697766])[Math.max(0,T)]??9209209,28,!0);for(let T=0;T<8;T++){const R=T*Z/8+.128,M=.0162;e.box(M*Math.cos(R),z+M*Math.sin(R),-.077,.0029,.0019,.0024,4604728,[0,0,R])}S||(e.tube(0,z,-.079,.0054,.0019,4604728,6),e.box(0,z,-.0803,.008,.0012,.001,1447447,[0,0,-m*.71]));for(const T of[-.018,.018]){const R=z*1.491;e.tube(T,R,-.072,.003,.003,4604728,12),e.tube(T,R,-.0736,.0022,.001,12826531,10),e.box(T,R,-.0744,.0036,8e-4,6e-4,2828580,[0,0,29*T])}}e.box(0,-.001,-.072,.027,.013,.002,2828580);for(let z=0;z<4;z++)e.box(0,.003-z*.0027,-.073,.024,94e-5,.0015,9603701,[-.254,0,0]);e.box(.024*m,0,-.071,.005,.035,.003,5064507),e.box(.024*m,.005,-.073,.003,.011,.002,11950633),e.box(.034*m,.011,-.012,.003,.031,.067,7498071);for(let z=0;z<8;z++)e.box(.036*m,.011,-.038+z*.0075,.001,.024,.003,2630943)});const k=[[.211,.028,-.069],[.215,.024,-.027],[.202,.022,.004],[.19,.018,.038],[.17,.009,.086],[.137,-.004,.139],[.079,-.021,.179],[0,-.026,.2]].map(([z,S,T],R)=>{const M=R<3?.023:.018;return[F(z*m,S-M,T),F(z*m,S+M,T)]});e.surface(m<0?k.slice().reverse():k,2236187,!1,!1);for(const z of[0,1])e.hose(k.map(S=>S[z].toArray()),.0025,2828580,5,17);e.hose([v(.154,-.102,.046),v(.136,-.109,.124),v(.091,-.104,.163),v(.067,-.083,.187),v(.044,-.053,.191)],.007,2368544,7,14),e.at(m*.185,0,0,[0,m*Math.PI/2,0],()=>{const z=(S,T,R,M,x)=>{e.barrel(-S*m,T,[[R-.004,M],[R,M],[R+.0016,M*.78]],x,10,!0),e.box(-S*m,T,R+.0016,M*1.26,M*.24,9e-4,2959907,[0,0,m*(S*9+T*3)])};e.barrel(.047*m,.026,[[.004,.031,.049],[.027,.033,.049],[.033,.032,.046],[.036,.027,.044]],2828580,18,!0),e.barrel(.047*m,.026,[[.034,.019],[.038,.018],[.04,.015]],1447447,18,!0),z(-.047,.026,.043,.011,4604728);for(const S of[-.006,.059])z(-.047,S,.038,.0046,6643794);for(const S of[.002,.014])e.box(-S*m,.018,.023,.007,.055,.011,5262659,[0,0,-m*.18]);for(let S=0;S<6;S++)e.box(-(.021+S*.004)*m,.017-S*6e-4,.016-S*.0013,.0018,.039,.002,4670008);e.at(.001*m,-.069,.003,[0,0,-.38*m],()=>{e.barrel(0,0,[[-.027,.097,.05],[.001,.093,.049],[.011,.085,.044],[.014,.073,.04]],9144443,24,!0),e.barrel(.006*m,0,[[.012,.072,.031],[.021,.07,.028],[.023,.068,.025]],6577485,18,!0),e.box(.012*m,0,.025,.119,.036,.01,12826531),e.box(.018*m,0,.031,.094,.023,.004,5393472),e.box(.034*m,0,.035,.08,.017,.008,12424272);for(let S=0;S<6;S++)e.tube((.052-S*.01)*m,.0145,.031,.0023,.0026,1447447,6);e.barrel(-.012*m,0,[[.028,.042,.022],[.037,.04,.021],[.042,.032,.017]],14077880,14,!0);for(let S=0;S<3;S++)e.box((.001-S*.009)*m,0,.0425,.004,.011,.0018,11092774,[0,0,.3]);for(const S of[-.06,.041])z(S,0,.035,.0064,9999239);z(.06,-.013,.014,.0043,12424272)})});for(const z of[-.009,.009]){const S=[v(.194,-.093+z,-.057),v(.183,-.101+z,-.103),v(.153,-.109+z,-.142),v(.102,-.117+z,-.185),v(.069,-.114+z,-.213)];e.hose(S,.012,1447447,8,11),e.hose(S.map(([T,R,M])=>[T+.009*m,R,M-.008]),.0019,6379852,5,11)}e.hose([v(.175,-.094,-.018),v(.181,-.126,-.052),v(.145,-.162,-.106),v(.091,-.176,-.113),v(.081,-.195,-.04)],.009,2828580,7,12),e.at(...v(.157,.126,.037),[0,m*1.39,-m*.545],()=>{e.barrel(0,0,[[-.014,.047,.024],[0,.045,.024],[.005,.041,.02]],5525316,16,!0),e.barrel(0,0,[[.003,.04,.02],[.01,.038,.018],[.012,.036,.014]],9933183,16,!0);for(const z of[-1,1])e.tube(.025*z,0,.012,.005,.003,5919815,9);for(let z=-2;z<=2;z++)e.box(.005*z,0,.013,.0016,.018,.002,12826531)})}const b=[[-.262,.024,-.139,-.081],[-.25,.054,-.157,-.057],[-.233,.074,-.168,-.025],[-.22,.083,-.169,-.014],[-.19,.093,-.172,-.037],[-.164,.104,-.164,-.064],[-.13,.108,-.15,-.067]];e.fair(b,2631461,.9,40,4),e.fair([[-.258,.025,-.131,-.088],[-.251,.041,-.139,-.057],[-.235,.062,-.136,-.021],[-.218,.077,-.134,-.009],[-.206,.081,-.147,-.017],[-.18,.09,-.158,-.061],[-.143,.089,-.159,-.083]],5197897,.91,36,4);for(const m of[-1,1])e.hose([[.002*m,-.016,-.229],[.044*m,-.044,-.229],[.069*m,-.068,-.225],[.079*m,-.09,-.212],[.091*m,-.105,-.192],[.088*m,-.136,-.183]],.0057,2828580,7,12),e.barrel(.053*m,-.117,[[-.263,.017],[-.26,.023],[-.248,.024],[-.23,.024]],1447447,14,!0),e.tube(.053*m,-.117,-.264,.01,.005,4604728,10),e.tube(.053*m,-.117,-.267,.003,.003,12424272,7);e.barrel(0,-.116,[[-.287,.029],[-.277,.04],[-.269,.041],[-.265,.05],[-.259,.052],[-.246,.053],[-.237,.049]],m=>m===2?4604728:1447447,20,!0),e.at(0,-.149,-.294,[Math.PI*.402,0,0],()=>{e.barrel(0,0,[[-.035,.029],[-.022,.035],[-.014,.037],[.008,.037],[.011,.04],[.015,.04],[.018,.033],[.028,.032]],m=>m===2?9999750:m===4?12826531:2828580,18,!0)})}function Xo(e,t,a,o,s=.007,i=58,f=32){const u=le(o),d=[],c=[],l=[],n=t.map(m=>m.slice(0,3)),r=new qo(n.map(m=>F(...m))),p=r.computeFrenetFrames(i,!1),h=r.getSpacedPoints(i),b=Array.from({length:12},(m,v)=>[u(.028,.994),u(0,Z),u(.013,.039),u(.37,1.43)]);for(let m=0;m<=i;m++){const v=m/i,w=r.getUtoTmapping(v)*(t.length-1),k=Math.min(t.length-2,Math.floor(w)),z=w-k,S=h[m],T=A=>se.lerp(t[k][A],t[k+1][A],z),R=T(3),M=T(4),x=p.normals[m],y=p.binormals[m],g=[];for(let A=0;A<f;A++){const C=A*Z/f,D=Math.sin(C),q=Math.cos(C);let L=.23*Math.sin(C*7+2*v)+.28*Math.cos(C*4-4*v)+.142*Math.sin(104*v+8*D+o);for(const[N,B,P,V]of b){const E=(v-N+.047*Math.sin(C+B))/P;L+=V*(.44+.59*Math.cos(2*C+B))*(Math.exp(-E*E)-.82*Math.exp(-((E-1.09)**2)))}const j=s*L*Math.min(1,v*13,(1-v)*12);g.push(S.clone().addScaledVector(x,(R+j)*q).addScaledVector(y,(M+j)*D))}m%2===0&&(d.push(g[Math.floor(f*.53)].toArray()),c.push(g[Math.floor(f*.04)].toArray())),l.push(g)}if(e.surface(l,a,!0,!0,-.24),s>.004&&f>34)for(const m of[d,c])e.hose(m,.00196,4867385,6,39);return l}function of(e,t,a,o){const s=new ae,i=Nt(384,512,(f,u,d)=>{f.fillStyle="#d6d1bb",f.fillRect(0,0,u,d),f.fillStyle="#29312f",f.font="bold 22px Menlo, monospace",f.fillText("MERIDIAN   /   FLT 017",26,53),f.fillRect(21,66,341,3),f.font="bold 17px Menlo, monospace",f.fillText("DESCENT          TEST CARD 3",28,97),f.font="16px Menlo, monospace";const c=["TRANSFER      108 KM","ENTRY          38 KM","MAX HEAT       24 KM","SUBSONIC      INHIBIT","RANGE PASS    3100 M","FJORD          110 M","GO AROUND     MANUAL"];for(let l=0;l<c.length;l++){const n=128+l*36;f.fillRect(28,n+13,320,1),f.fillText(c[l],29,n),f.strokeStyle="#515249",f.strokeRect(308,n-13,16,16),(l===0||l===1)&&(f.strokeStyle="#194057",f.lineWidth=3,f.beginPath(),f.moveTo(307,n-9),f.lineTo(315,n+2),f.lineTo(337,n-18),f.stroke()),f.lineWidth=1}f.font="italic 21px Georgia, serif",f.fillStyle="#25415c",f.fillText("Check return pressure",36,402),f.fillText("before the bank",39,431),f.fillStyle="#262522";for(let l=0;l<35;l++)f.fillRect(32+l*3.17,464,1+l%2,21);f.font="13px Menlo, monospace",f.fillText("REV 02  •  17 041",204,483)});K0(t,e,s)(-.213,.877,-3.431,[-1.44,-.124,-.091],()=>{t.box(0,0,-.009,.183,.252,.016,2565923),e.box(0,0,0,.169,.237,.006,9145992),e.box(-.002,0,.004,.151,.211,.003,12433318,[0,0,.034]),s.face([F(-.073,-.105,.006),F(.073,-.105,.006),F(.073,.105,.006),F(-.073,.105,.006)],16777215,[[0,0],[1,0],[1,1],[0,1]]),e.box(0,.105,.011,.084,.021,.011,3355181),e.box(0,.101,.017,.081,.007,.003,10066059),e.tube(.083,-.018,.014,.006,.181,3421749,10,[Math.PI/2,0,0]);for(const f of[.051,-.086])e.box(.083,f,.015,.018,.012,.019,7960949);for(const f of[-.031,.031])e.tube(f,.109,.018,.0035,.004,11775900,9)}),s.mesh(a,o.label(i,!0),!1)}function af(e,t,a,o,s){const i=new ae(.293,9134),f=8484705,u=6643017,d=3749934,c=3157801;for(const l of[-1,1]){o.box(.235*l,.572,-3.924,.18,.077,.201,4540232,[-.29,0,0]);for(let v=0;v<6;v++)o.box(.235*l,.611+v*.0081,-3.857-.024*v,.165,.012,.013,1513752);a.box(.23*l,.568,-3.827,.154,.044,.248,c),Xo(i,[[.229*l,.59,-3.854,.058,.037],[.221*l,.62,-3.739,.079,.054],[.226*l,.68,-3.641,.09,.066],[.224*l,.731,-3.568,.101,.089],[.211*l,.739,-3.486,.105,.105],[.193*l,.732,-3.292,.123,.106],[.157*l,.704,-3.097,.139,.123],[.143*l,.696,-2.905,.141,.119]],f,1279+l*11,.009,83,42);for(const v of[-3.49,-3.333]){const w=l*(v<-3.4?.208:.197);i.barrel(w,.732,[[v-.023,.111,.112],[v-.019,.118,.117],[v+.019,.119,.117],[v+.023,.113,.114]],u,30),o.box(w+.099*l,.806,v,.033,.013,.049,9012342,[0,0,-l*.641]),o.box(w+.099*l,.812,v,.026,.009,.039,c,[0,0,-l*.641])}const n=[[l*.044,.774,-3.139],[l*.123,.844,-3.185],[l*.207,.858,-3.217],[l*.279,.831,-3.251],[l*.342,.77,-3.279],[l*.388,.638,-3.301]],r=new qo(n.map(v=>F(...v))),p=[-.03,.03].map(v=>r.getSpacedPoints(24).map(w=>w.add(F(0,.003,v))));i.surface(l>0?p.slice().reverse():p,3816244,!1,!1,.49);for(const v of p)i.hose(v.map(w=>w.toArray()),.0023,6973266,6,27);o.at(l*.205,.866,-3.214,[0,l*.38,0],()=>{for(const v of[-1,1])o.box(.034*v,0,0,.008,.013,.079,10264214),o.box(0,.001,.035*v,.065,.013,.009,8619135);o.box(0,-.004,0,.011,.012,.066,12829615)});const h=[[-.073,-.162],[-.097,-.093],[-.102,.013],[-.079,.096]];for(let v=0;v<3;v++)i.hose(h.map(([w,k],z)=>[l*(.211-w+.002*v),.719+.01*v+(z-1)*.006,-3.461+k]),v===1?.00391:.00192,v===1?9799792:5852992,6,12);const b=new qo([F(.488*l,.637,-3.75),F(.431*l,.747,-3.587),F(.39*l,.767,-3.38),F(.375*l,.704,-3.231),F(.331*l,.787,-3.067),F(.304*l,.971,-2.939)]);a.hose(b.points.map(v=>v.toArray()),.017,d,9,42);const m=F(0,0,1);for(let v=0;v<65;v++){const w=(v+.41)/65,k=b.getPointAt(w),z=new pe().setFromUnitVectors(m,b.getTangentAt(w));o.tube(...k.toArray(),v%25?.0198:.021,v%25?.007:.017,v%25?3487023:8420975,10,z)}}return of(o,a,e,s),J4(t,s,Xo),i.mesh(e,s.suit),ef(e,t,s,Xo)}function sf(e,t){const a=new ae(.21,940),o=new ae(.19,23),s=new ae(.41,768),i=new ae(.3,38),f=new Ce,u=new Ce,d=1908768,c=3750970,l=9536099,n=13748917,r=6579279,p=11577495,h=11570260;e.add(f),f.add(u),u.position.set(0,1.462,-3.025);function b(x,y,g,A=28){const C=y.map(([D,q,U,L,j=0])=>Array.from({length:A},(N,B)=>{const P=B*Z/A;return F(q*Math.sin(P),D,j+Math.cos(P)*(Math.cos(P)>0?U:L))}));x.surface(C,g,!0,!0,.34)}b(a,[[.72,.199,.132,.12,-2.925],[.91,.23,.17,.167,-2.952],[1.093,.257,.191,.191,-2.94],[1.156,.26,.162,.17,-2.94],[1.207,.244,.144,.15,-2.945],[1.238,.195,.144,.122,-2.954],[1.275,.121,.12,.109,-2.965],[1.362,.116,.113,.109,-2.983]],n),b(a,[[1.151,.218,.182,.194,-2.959],[1.176,.244,.193,.201,-2.96],[1.205,.231,.196,.201,-2.969],[1.233,.221,.185,.196,-2.978],[1.256,.187,.172,.18,-2.983],[1.268,.174,.155,.159,-2.986]],(x,y)=>x===0||x===4?8420460:y===10&&x>1?10962727:n,44),b(o,[[1.234,.195,.168,.177,-2.978],[1.247,.201,.184,.184,-2.978],[1.252,.202,.185,.188,-2.978],[1.257,.202,.185,.188,-2.978],[1.263,.193,.175,.18,-2.978],[1.269,.196,.177,.18,-2.978],[1.278,.181,.167,.172,-2.978],[1.282,.172,.156,.15,-2.978]],x=>[c,p,11697220,6579812,d,9142893,c][x],48),b(o,[[1.252,.134,.127,.13,-2.964],[1.264,.148,.143,.149,-2.967],[1.294,.139,.133,.135,-2.978],[1.31,.127,.128,.131,-2.985],[1.374,.12,.117,.116,-2.99]],3487026);for(const x of[-1,1]){const y=(L,j,N)=>[L*x,j,N],g=x===1?[.392,.972,-3.015]:[-.356,.903,-2.995];Xo(a,[[...y(.169,1.176,-2.953),.088,.09],[...y(.216,1.17,-2.957),.109,.116],[...y(.252,1.149,-2.965),.126,.135],[...y(.298,1.104,-2.968),.125,.129],[...y(.324,1.054,-2.978),.118,.117],[...g,.094,.096],[g[0],g[1]-.04,g[2]-.03,.072,.073]],L=>L<31?n:L===31?9143927:L<37?x===1?10303523:6317156:L===37?9733232:12366751,942+83*x,.01,55,37);const A=[y(.144,.835,-3.138),y(.154,1.067,-3.146),y(.169,1.14,-3.158),y(.186,1.213,-3.137),y(.209,1.264,-3.058),y(.222,1.28,-2.967),y(.225,1.256,-2.875),y(.209,1.198,-2.71)],C=new qo(A.map(L=>F(...L))),D=C.getSpacedPoints(39),q=(L,j,N)=>{const B=C.getTangentAt(L/39);return D[L].clone().add(F(j,B.z*N,-B.y*N))},U=D.map((L,j)=>[[-.037,0],[-.037,-.006],[.037,-.006],[.037,.002],[.034,.005],[.024,.005],[.022,.007],[-.022,.007],[-.024,.005],[-.034,.005]].map(([N,B])=>q(j,N,B)));a.surface(U,(L,j)=>j===3||j===9?11773063:L===20||L===21?5590590:l,!0,!0,.974);for(const L of[-1,1]){o.hose(D.map((j,N)=>q(N,.031*L,.005).toArray()),.0012,13419684,5,34);for(let j=13;j<26;j++)o.beam(q(j,.027*L,.006).toArray(),q(j,.027*L,.006).lerp(q(j+1,.027*L,.006),.52).toArray(),.0014,4472107)}Xo(a,[y(.195,.967,-3.091).concat([.084,.039]),y(.193,1.11,-3.106).concat([.087,.049]),y(.213,1.197,-3.068).concat([.077,.062]),y(.234,1.219,-2.977).concat([.066,.067])],4671803,29+x,.006,24,16),o.at(x*.174,1.161,-3.164,[-.29,0,-.168*x],()=>{for(const L of[-.044,.044])o.box(L,0,0,.009,.089,.021,p);for(const L of[-.043,.043])o.box(0,L,0,.089,.009,.019,p);o.tube(0,0,-.009,.011,.09,h,12,[0,Math.PI/2,0]),o.box(0,.016,-.018,.076,.026,.011,3683892)}),o.hose([y(.123,1.23,-2.973),y(.12,1.182,-3.101),y(.096,1.07,-3.153),y(.075,.92,-3.132)],.016,c,9,15)}Xo(a,[[-.351,.906,-3.004,.091,.099],[-.375,.924,-3.166,.09,.092],[-.411,.943,-3.308,.079,.076],[-.424,.962,-3.42,.056,.063]],r,915,.008,30,19),Xo(a,[[-.424,.963,-3.393,.062,.062],[-.427,.967,-3.486,.067,.068],[-.424,.917,-3.539,.049,.043]],d,111,.004,15,16),o.at(-.076,.987,-3.158,[-.276,0,.117],()=>{o.fair([[-.055,.042,-.057,.051],[-.046,.058,-.071,.059],[-.016,.062,-.078,.062],[.041,.071,-.079,.069]],3751739,.53,16),o.barrel(0,0,[[-.068,.031],[-.061,.038],[-.055,.039],[-.052,.046],[-.047,.046],[-.042,.043]],x=>x===1?h:x===3?p:d,20,!0);for(const x of[-1,1])for(const y of[-1,1])o.tube(.038*x,.042*y,-.057,.004,.01,p,9);o.box(.016,-.061,-.054,.05,.009,.009,13326383)}),o.at(.074,1.027,-3.119,[-.103,-.105,.074],()=>{a.fair([[-.04,.052,-.083,.051],[-.035,.065,-.087,.057],[.012,.069,-.093,.059]],12367523,.31,20,2);for(const x of[-.054,.054])o.box(x,-.011,-.042,.004,.127,.003,8681574);o.box(0,.031,-.043,.107,.021,.007,6512210);for(let x=0;x<23;x++)o.box(-.047+x*.0042,.031,-.046,.0025,.008,.002,p);o.box(.024,.018,-.053,.014,.035,.006,8746583,[.19,0,-.217]),o.box(-.01,-.018,-.043,.067,.028,.003,2705502);for(let x=0;x<4;x++)o.box(-.033+x*.009,-.018,-.045,.004,.018,.001,n,[0,0,.34]);o.box(.013,-.018,-.045,.009,.018,.001,12338726)}),a.mesh(f,t.suit),o.mesh(f,t.trim),tf(s,i);const m=new qo([[0,-.124,-.268],[.002,-.149,-.298],[-.014,-.226,-.312],[-.053,-.308,-.312],[-.089,-.376,-.293],[-.092,-.441,-.253],[-.076,-.456,-.186]].map(x=>F(...x))),v=m.computeFrenetFrames(144,!1),w=m.getSpacedPoints(144),k=w.map((x,y)=>Array.from({length:18},(g,A)=>{const C=A*Z/18,D=[.025,.028,.028,.025][y%4];return x.clone().addScaledVector(v.normals[y],Math.cos(C)*D).addScaledVector(v.binormals[y],Math.sin(C)*D)})),z=s.p.length/3;s.surface(k,x=>x<14?c:x%4===1?5855574:3092783,!1,!0);const S=x=>w.filter((y,g)=>g%6===0).map((y,g)=>y.clone().addScaledVector(v.normals[g*6],x*.028).addScaledVector(v.binormals[g*6],-.006).toArray());s.hose(S(1),.0043,2302237,8,38);for(const x of[33,75,116]){const y=m.getTangentAt(x/144);s.tube(...w[x].toArray(),.0305,.012,x===75?8552564:2434853,18,new pe().setFromUnitVectors(F(0,0,1),y))}const T=s.mesh(u,t.helmet),R=nf(T.geometry,z);return i.mesh(u,t.visor),{helmet:u,animate:M};function M(x,y,g){if(f.visible=g<.888,!f.visible)return;u.position.y=1.462+.0035*Math.sin(y*1.573)-.011*x.vector.y;const A=Math.sin(y*.524+.55+.39*Math.sin(y*.183)),C=A*se.smoothstep(Math.abs(A),.54,.963);u.rotation.set(-.057+.065*Math.cos(y*.685)+.117*x.spin.x,.231*C+.031*Math.sin(y*.75)+.28*x.spin.y,-.031*Math.cos(y*.437)+.047*x.spin.z,"YXZ"),R(u)}}function nf(e,t){const{position:a,normal:o}=e.attributes,s=new pe,i=F(),f=F(),u=a.array.slice(t*3),d=o.array.slice(t*3),c=new Float32Array(u.length/3);for(let l=0;l<c.length;l++)c[l]=se.smoothstep(-u[l*3+1],.215,.413);for(const l of[a,o])l.setUsage(T0);return l=>{s.copy(l.quaternion).invert();const n=1.462-l.position.y;for(let r=0,p=0;r<c.length;r++,p+=3){const h=c[r];if(h){i.fromArray(u,p),i.y+=n,i.applyQuaternion(s),f.fromArray(d,p).applyQuaternion(s);for(let b=0;b<3;b++)a.array[3*t+p+b]=u[p+b]*(1-h)+i.getComponent(b)*h,o.array[3*t+p+b]=d[p+b]*(1-h)+f.getComponent(b)*h}}for(const r of[a,o])r.clearUpdateRanges(),r.addUpdateRange(3*t,u.length),r.needsUpdate=!0}}function rf(){const e=new ae,t=Nt(2048,1024,()=>{}),a=t.image.getContext("2d");a.textAlign="center",a.textBaseline="middle";const o=le(38012),s=new Map,i=(l,n,r,p,h,b,m,v,w,k)=>{const z=b/2048,S=1-(m+w)/1024,T=z+v/2048,R=S+w/1024;e.face([F(l-p/2,n-h/2,r),F(l+p/2,n-h/2,r),F(l+p/2,n+h/2,r),F(l-p/2,n+h/2,r)],new v0(k,k,k),[[z,S],[T,S],[T,R],[z,R]])};function f(l,n,r,p,h,b,m="#f4f2dd",v=.41){const w=l+m;if(!s.has(w)){const S=s.size;if(S>=80)throw new Error("Instrument atlas is full");const T=S%10*204,R=Math.floor(S/10)*64;s.set(w,[T,R]),a.save(),a.translate(T+102,R+34),a.font="600 52px Helvetica Neue, Arial",a.fillStyle=m,a.scale(191/a.measureText(l).width,1),a.fillText(l,0,0),a.restore()}const[k,z]=s.get(w);i(n,r,p,h,b,k,z,204,64,v)}const u=["CABIN","FLOW","MAIN","ELECT"];for(const[l,n]of u.entries()){a.save(),a.translate(256+l*512,768);const r=a.createRadialGradient(-75,-146,18,0,0,239);r.addColorStop(0,"#35414a"),r.addColorStop(1,"#101416"),a.fillStyle=r,a.beginPath(),a.arc(0,0,252,0,Z),a.fill();const p=(h,b,m,v,w)=>{a.save(),a.rotate(h),a.fillStyle=v,a.fillRect(-w*.5,-m,w,m-b),a.restore()};for(let h=0;h<51;h++){const b=(h/50-.5)*4.93;p(b,h%5?199:180,220,h>=45?"#f1a952":"#d6e0d3",h%5?3.5:7),h%5===0&&(a.fillStyle="#e2e5d9",a.font="bold 33px Arial",a.fillText(String(h/5),Math.sin(b)*155,-Math.cos(b)*155))}a.font="bold 32px Helvetica",a.fillText(n,0,74),a.font="25px Menlo",a.fillText(["kPa","L/M","BAR","V DC"][l],0,114),a.fillStyle="#202522",a.fillRect(-87,145,174,41),a.font="bold 29px Menlo",a.fillStyle="#fed193",a.fillText(["101.3","006.2","8.92","28.53"][l],0,167),p([.68,-.51,1.24,-.16][l],-34,189,"#fff3c7",10),a.beginPath(),a.arc(0,0,24,0,Z),a.fillStyle="#787b76",a.fill(),a.beginPath(),a.arc(0,0,17,0,Z),a.fillStyle="#1b1e22",a.fill(),a.restore()}for(let l=0;l<1570;l++)a.clearRect(o(0,2048),o(512,1024),o(.51,3.88),o(.13,2.65));function d(l,n,r,p,h){i(l,n,r,p,p,h*512,512,512,512,.59)}function c(l){e.mesh(l,new jn({map:t,vertexColors:!0,alphaTest:.28,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),!1)}return{mark:f,dial:d,finish:c,cards:e}}function lf(e,t){return new we({uniforms:{...t.reading?.uniforms,panel:{value:e},inside:{value:null},seat:{value:new Ve},environment:t.probe,noise:t.noise},vertexShader:`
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
    }`})}function cf(e,t,a,o){const s=new ae,i=[[-.151,0],[.151,0],[.187,.041],[.201,.35],[.191,.389],[.153,.427],[-.153,.427],[-.191,.389],[-.201,.35],[-.187,.041]];s.face(i.map(([d,c])=>F(d,1.178+c,-4.18-.257*c)),16777215,i.map(([d,c])=>[.5+d/.407,c/.427]));const f=new we({transparent:!0,depthWrite:!1,side:wt,uniforms:{flightData:{value:t},environment:a,noise:o},vertexShader:`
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
    }`}),u=s.mesh(e,f,!1);u.renderOrder=8}const d0=1316891,ze=4343369,me=658448,it=7829877,O1=12433571,Uo=10766101,Hr=ne(4057522,2.2),Zs=ne(16746019,1.7),ff=ne(11919341,1.5),u0="#9ed6b0",Ge="#dbf3dc",_0="#ffbd74",$1="#92eda0",Z0="#739c85",Pe=F(),_o=new pe;function df(){const e=Nt(2048,384,()=>{});e.anisotropy=1,e.minFilter=gs,e.generateMipmaps=!0;const t=e.image.getContext("2d"),a=(d,c,l,n=24,r=u0,p="left")=>{t.fillStyle=r,t.font="bold "+n+"px Menlo, monospace",t.textAlign=p,t.fillText(d,c,l)},o=(d,c,l,n,r=Z0,p=2)=>{t.strokeStyle=r,t.lineWidth=p,t.beginPath(),t.moveTo(d,c),t.lineTo(l,n),t.stroke()},s=(d,c,l,n,r,p,h=2)=>{t.beginPath(),t.strokeStyle=p,t.lineWidth=h,t.arc(d,c,l,n,r),t.stroke()},i=(d,c,l,n,r)=>{t.fillStyle=r,t.fillRect(d,c,l,n)},f=ia();function u(d,c,l){_o.copy(d.orientation).invert();const n=d.velocity.length(),r=d.throttle,p=Pe.copy(d.up).negate().applyQuaternion(_o),h=Math.atan2(p.x,-p.y),b=Math.asin(_e(p.z,-1,1));t.fillStyle="#020609",t.fillRect(0,0,1536,384);const m=d.boost>.16,{right:v,ahead:w}=ra(d.position,f);Pe.set(0,0,-1).applyQuaternion(d.orientation);const k=(360+Math.atan2(Pe.dot(v),Pe.dot(w))*360/Z)%360,z=Math.round(k)%360,S=(j,N,B,P=23,V=u0)=>a(j,N,B,P,V,"center"),T=(j,N,B,P,V,E=2)=>{t.lineWidth=E,t.strokeStyle=V,t.strokeRect(j,N,B,P)};for(const[j,N]of["ENG","FUEL","ELEC","HYD","ECS"].entries())S(N,76+j*90,30,20,j?Z0:Ge),j||T(42,8,68,28,u0);const R=["N1 %","EGT K","FLOW","THR %"];for(let j=0;j<4;j++)S(R[j],256,145+54*j,21,u0);for(let j=0;j<2;j++){const N=129+254*j,B=_e(.33+r*.48+.006*Math.sin(c*3+j*13),0,1),P=472+r*141+j*4,V=[(B*100).toFixed(1),P.toFixed(0),(r*7.31+.42+.03*j).toFixed(2),Math.round(100*_e(r,0,1))],E=-3.31,I=.169;s(N,142,76,E,I,u0,2.2);for(let $=0;$<=20;$++){const K=E+$*(I-E)/20,Y=Math.cos(K),Q=Math.sin(K),W=$%5?80:88;o(N+70*Y,142+70*Q,N+W*Y,142+W*Q,$>=19?_0:Ge,$%5?2:3)}const O=E+B*(I-E);o(N+43*Math.cos(O),142+43*Math.sin(O),N+86*Math.cos(O),142+86*Math.sin(O),Ge,5),S(j?"R":"L",N+(j?103:-103),103,22);for(let $=0;$<4;$++){const K=145+$*54;if(S(V[$],N,K,$?29:35,$===3&&m?_0:Ge),$>0){const Y=[0,P/760,(r*7.31+.42)/12,r/1.37][$],Q=N+(j?65:-65);o(Q,K-31,Q,K+4,Z0,3);const W=K+3-33*Y;o(Q-9,W,Q+9,W,u0,4)}}}o(23,329,489,329,Z0,1.6),S(m?"AUG":"MIL",72,361,22,m?_0:$1),S("L   SYNC   R",256,361,22),S("TEST",437,361,20,Z0),t.save(),t.translate(512,0),t.save(),t.beginPath(),t.arc(256,181,145,0,Z),t.clip(),t.translate(256,181),t.rotate(h),i(-320,-372,640,744,"#27526c");const M=b*177.62;i(-312,M,624,440,"#624636"),o(-248,M,248,M,Ge,3);for(let j=-8;j<=8;j++){const N=j%2?25:47;if(j!==0){for(const B of[-1,1])o(B*14,M+j*31,B*(N+14),M+j*31,u0,2);j%2===0&&a(Math.abs(j)*10,74,M+j*31+5,19,Ge)}}t.restore(),s(256,181,145,0,Z,Z0,2.3);for(let j=0;j<21;j++){const N=-2.52+j*.094;o(256+146*Math.cos(N),184+146*Math.sin(N),256+(j%5?155:164)*Math.cos(N),184+(j%5?155:164)*Math.sin(N),Ge,3)}o(182,181,227,181,_0,6),o(285,181,330,181,_0,6),o(227,181,256,196,_0,5),o(285,181,256,196,_0,5),i(3,126,115,85,"#0b181e"),a(Math.round(n).toString().padStart(3,"0"),60,173,n>999?39:48,Ge,"center"),a("M/S",60,200,20,u0,"center"),a("VEL",15,40,23,u0),a("ATT",494,40,23,u0,"right"),a(Math.round(h*180/Math.PI)+"°",458,178,31,Ge,"center"),a("BANK",458,203,18,Z0,"center");const x=d.assist&&!d.drifting,y=d.airbrake?"BRAKE":d.drifting?"DRIFT":d.jet?"JET":"SPACE";if(a(d.battle?y:x?"ASSIST":"DRIFT",12,362,23,x&&!d.airbrake?$1:_0),a("INERTIAL",495,362,23,Z0,"right"),t.restore(),t.save(),t.translate(1024,0),d.travel>.56){const j=d.clearance,N=j<9500?Math.round(j):(j*.001).toFixed(2);S("R ALT",83,33,21,j<60?_0:Ge),S("V/S",248,33,22,Ge),S(d.guided?"AUTO":"MAN",406,33,21,d.guided?$1:_0),t.save(),t.beginPath(),t.rect(7,52,238,261),t.clip();const B=j<500?10:j<9500?100:1e3;for(let E=-6;E<=6;E++){const I=(Math.floor(j/B)+E)*B;if(I<0)continue;const O=183+(j-I)/B*30;o(162,O,I%(B*2)?146:125,O,u0,2),I%(B*2)||a(String(I/B*B),119,O+8,21,u0,"right")}o(162,45,162,315,u0,2),t.restore(),i(15,159,164,49,"#07110d"),T(15,159,164,49,Ge,2.5),S(N,96,195,36,j<60?_0:Ge),S(j<9500?"M":"KM",203,192,20,u0);const P=d.downrate===0?10:10**Math.ceil(Math.log10(Math.max(10,Math.abs(d.downrate))));for(let E=-6;E<=6;E++)o(E%3?278:264,183+E*19,289,183+E*19,u0,2.4);const V=183+Math.min(1,Math.max(-1,d.downrate/P))*114;o(289,69,289,297,Z0,2.2),o(292,V,324,V,Ge,4.3),S("+"+P,404,80,22),S(-P,404,305,22),S(Math.round(-d.downrate),405,182,36,Ge),S("M/S",405,207,20),o(23,327,489,327,Z0,1.7),S("DRAG "+Math.round(d.drag)+" M/S²",132,360,21),S("HEAT "+Math.round(d.heat*100)+"%",385,360,22,d.heat>.66?_0:u0)}else{a(d.battle?"FLT   REL":"NAV   REL",16,37,23,Ge),a(d.battle?"1.6 KM":"4.0 KM",492,37,22,u0,"right"),o(16,54,492,54),t.translate(256,216),t.scale(1,.74);for(const j of[56,116,186])s(0,0,j,0,Z,"#628c73",2);for(let j=0;j<32;j++){let N=j*Z/32,B=j%4?177:136;o(B*Math.sin(N),B*Math.cos(N),188*Math.sin(N),188*Math.cos(N),Z0,2)}if(o(-201,0,201,0),o(0,-206,0,206),d.battle){const j=l.pilot;_o.copy(j.q).invert();for(const N of l.craft){if(N.death||(Pe.copy(N.p).sub(j.p).applyQuaternion(_o).multiplyScalar(.116),Pe.length()>184))continue;const B=Pe.z-.33*Pe.y,P=N.side?_0:$1;N===l.target&&s(Pe.x,B,12,0,Z,Ge,2.9),N.side?(o(Pe.x-4,B+4,Pe.x,B-4,P,3),o(Pe.x,B-4,Pe.x+4,B+4,P,3)):i(Pe.x-2.5,B-2.5,5,5,P)}_o.copy(d.orientation).invert()}else for(const j of l){if(Pe.copy(j.position).sub(d.position).applyQuaternion(_o).multiplyScalar(.046),Pe.length()>185)continue;const N=Pe.z-Pe.y*.42;o(Pe.x,Pe.z,Pe.x,N,Z0),i(Pe.x-5,N-5,10,10,j.isTraffic?$1:Ge)}o(-10,10,0,-13,Ge,3),o(0,-13,10,10,Ge,3),o(-10,10,10,10,Ge,3)}t.restore();for(let j=0;j<384;j+=4)i(0,j,1536,1,"#01090742");t.save(),t.translate(1536,0),t.clearRect(0,0,512,384),t.globalAlpha=.89;const g="#9afdb6";a(String(Math.round(n)).padStart(3,"0"),76,177,25,g,"center"),a("M/S",76,198,16,g,"center"),a(d.battle?Math.ceil(l.shield)+"%":d.travel>.5?d.clearance>9999?(d.clearance/1e3).toFixed(1):Math.round(d.clearance):d.assist?"AUG":"MAN",433,177,22,g,"center"),d.battle?a("SHD",433,198,16,g,"center"):d.travel>.5&&a(d.clearance>9999?"KM":"AGL",433,198,16,g,"center");for(const j of[36,391])t.lineWidth=1.9,t.strokeStyle=g,t.strokeRect(j,147,84,42);const A=Math.floor(k/5)*5;for(let j=-2;j<=3;j++){const N=A+j*5,B=256+Math.tan((N-k)*Z/360)*1418.24;B<48||B>464||(o(B,32,B,N%10===0?50:42,g,2.25),N%10===0&&S(String((N+360)%360/10).padStart(2,"0"),B,26,21,g))}o(247,54,256,44,g,2),o(265,54,256,44,g,2),t.save(),t.beginPath(),t.rect(128,58,256,166),t.clip(),t.translate(256,105),t.scale(1418.24/1121.28,1),t.rotate(h);for(let j=-18;j<=18;j++){const N=b-j*Z/72;if(Math.abs(N)>.149)continue;const B=Math.tan(N)*1121.28,P=j===0?114:70;for(const V of[-1,1])j<0?(o(V*33,B,V*45,B,g,2.2),o(V*54,B,V*P,B,g,2.2)):o(V*33,B,V*P,B,g,2.2),j!==0&&(o(V*P,B,V*P,B+(j<0?-9:9),g,2.3),S(Math.abs(j*5),V*88,B+6,15,g))}t.restore(),Pe.copy(d.velocity).applyQuaternion(_o);const C=n>2?_e(1418.24*Pe.x/Math.max(.1,-Pe.z),-179,179):0,D=n>2?_e(-1121.28*Pe.y/Math.max(.1,-Pe.z),-33,88):0;t.translate(256+C,105+D),s(0,0,10,0,Z,g,2.5),o(-29,0,-10,0,g,2.45),o(29,0,10,0,g,2.45),o(0,-10,0,-19,g,2.45),t.restore();const q=d.battle?"MANUAL":d.guided?"GUIDE":x?"ASSIST":"INERT",U=d.altitude,L=["HDG "+String(z).padStart(3,"0")+"°",U<9999?"ALT "+Math.round(U)+"M":"ALT "+(U*.001).toFixed(1)+"K",q];for(let j=0;j<3;j++){const N=238+48*j;i(1540,N-3,504,48,"#091513"),t.save(),t.translate(2005,N+35),t.scale(1.481,1),a(L[j],0,0,43,j===2?"#82e7bd":"#b4ffd4","right"),t.restore();for(let B=0;B<4;B++)i(1553+B*13,N+9,8,21,B<=j?"#69b592":"#214639");for(let B=0;B<48;B+=3)i(1544,N-2+B,496,1,"#01181425")}e.needsUpdate=!0}return{tex:e,update:u}}function uf(e,t){const a=new Ce;e.add(a);const o=new ae(1.85),s=new ae(1.12),i=new ae,f=new ae,u=X4(a,t),d=rf(),c=K0(o,s,i,f,d.cards),l=df(),n=(P,V,E,I,O,$,K)=>{f.face([F(P-I/2,V-O/2,E),F(P+I/2,V-O/2,E),F(P+I/2,V+O/2,E),F(P-I/2,V+O/2,E)],16777215,[[$,0],[K,0],[K,1],[$,1]])};function r(P,V,E,I=.006){s.barrel(P,V,[[E-.006,I*1.14],[E+.001,I*1.1],[E+.004,I*.84]],it,10,!0),s.box(P,V,E+.004,I*1.43,.0018,.001,me,[0,0,Math.sin(273*P+135*V+267*E)*1.49])}const p=8948098,h=1645600,b=12170920,m=14661463,v=5593426,w="#f6d690";function k(P,V,E,I=.016,O=p,$=.44){s.barrel(P,V,[[E-.002,I*1.21],[E+.004,I*1.17],[E+.009,I*.91]],ze,14,!0),s.lathe(P,V,[[E+.005,I*.85],[E+.008,I],[E+.025,I],[E+.028,I*.851]],(K,Y)=>Y%2?O:it,18),o.tube(P,V,E+.029,I*.79,.005,d0,18),s.box(P,V,E+.032,.003,I*1.26,.002,O1,[0,0,$])}function z(P,V,E,I,O){s.barrel(P,V,[[E-.023,I*1.08],[E+.003,I*1.1],[E+.012,I],[E+.014,I*.91],[E+.003,I*.892]],ze,26),o.tube(P,V,E,I*.887,.005,me,28),d.dial(P,V,E+.004,I*1.81,O)}function S(P,V,E,I,O,$,K){c(V,E,I,[P===1?-.372:-.237,O,0],()=>{const Y=$/2,Q=K/2;if(o.hull([[-.116,Y+.059,-Q-.06,Q+.062,.234],[.006,Y+.061,-Q-.061,Q+.061,.23],[.018,Y+.054,-Q-.054,Q+.054,.219]],P===2?3160380:d0),o.hull([[.017,Y+.016,-Q-.015,Q+.015,.106],[.032,Y+.01,-Q-.01,Q+.01,.09]],me),n(0,0,.0327,$,K,P/4,(P+1)/4),P===1)for(let W of[-1,1]){const X=W*(Y+.033);s.hull([[.016,.033,-Q-.019,Q+.017,.14,X],[.021,.031,-Q-.015,Q+.016,.143,X],[.023,.029,-Q-.013,Q+.015,.17,X]],W===1?12239038:10463913),o.hull([[.022,.022,-Q+.01,Q-.01,.28,X],[.027,.021,-Q+.011,Q-.011,.25,X]],h),s.hull([[.017,.045,Q-.02,Q+.045,.21,X-W*.009],[.024,.044,Q-.017,Q+.043,.235,X-W*.009]],W===1?13685961:11120554),s.beam([X+W*.029,Q-.057,.026],[X-W*.039,Q+.043,.026],.0064,8751235,.004);for(let J of[Q+.024,-Q-.001])r(X+W*.017,J,.025,.0058);k(X-W*.016,Q+.026,.031,.0128,p,.51*W),W===1&&d.mark("ADI",X-.038,Q+.027,.0245,.026,.011,"#272e32",.71)}for(const W of[-1,1]){const X=P===1?9605514:6842728;s.box(0,W*(Q+.0023),.03366,$+.006,.0036,.0038,X,[W*.231,0,0]),s.box(W*(Y+.0016),0,.03311,.0031,K,.0031,X,[0,W*.249,0]);for(const J of[-1,1]){const oe=(Y+.0071)*W,re=(Q-.021)*J;s.box(oe,re,.0343,.0148,.023,.004,5000519,[0,W*.22,0]),s.box(oe-W*.006,re,.0361,.0033,.019,.0031,9672591),r(oe+W*.0022,re,.0352,.0034)}for(let J=-2;J<2;J++)s.box(W*(Y+.0315),(J+.5)*K*.182,.0246,.024,.0023,.0098,5526611),s.box((J+.5)*$*.176,W*(Q+.033),.0247,.0024,.025,.0086,4343367)}for(const W of[-1,1]){for(let X=-2;X<=2;X++){const J=(Y+.031)*W,oe=X*K*.182;o.box(J,oe,.025,.031,.032,.016,me);const re=P===1?[3158838,2369320,3421749,3027247,2172201]:[15263708,10463145,13288885,15526876,11977669],_=P===1?"#f4f2dd":"#1d2430";s.hull([[.032,.0139,oe-.014,oe+.014,.19,J],[.041,.0131,oe-.0136,oe+.0136,.19,J],[.043,.0117,oe-.0123,oe+.0123,.17,J]],(ee,te)=>ee===0&&te!==-1?6776934:re[(X+2+P)%5]),s.tube(J,oe,.0431,.0063,8e-4,P===1?3949124:8554633,10),s.tube(J,oe,.04348,.0055,31e-5,re[(X+3+P)%5],10),d.mark(String(X+3),J,oe,.04372,.0067,.0098,_,.52);const H=X*$*.176;o.box(H,(Q+.033)*W,.024,.031,.032,.016,me);const G=(Q+.033)*W;s.hull([[.031,.0132,G-.013,G+.013,.25,H],[.041,.0128,G-.0125,G+.0125,.24,H],[.043,.011,G-.011,G+.011,.19,H]],(ee,te)=>ee===0&&te!==-1?7105893:re[(2-X+P)%5]),d.mark(String(X+3),H,G,.04375,.0085,.013,_,.52),s.box(H,G+.009*W,.0438,.011,.0013,65e-5,T),X===0&&s.box(H,G-.009*W,.0438,.006,.001,65e-5,T)}for(const X of[-1,1])r((Y+.044)*W,(Q+.006)*X,.024,.0048);P!==1&&(k(W*(Y+.014),-Q-.033,.024,.014,it,W*.277),k(W*(Y+.006),Q+.027,.021,.009,b,W*.8),d.mark(W<0?"BRT":"CONT",W*(Y-.006),-Q-.011,.037,.043,.011),d.mark(W<0?"DAY":"AUTO",W*(Y-.002),Q+.046,.036,.04,.011))}})}const T=3422003;o.box(0,.46,-3.61,1.68,.168,2.64,me),o.box(0,.613,-4.217,1.09,.09,.312,h),o.box(0,.704,-4.414,1.504,.342,.438,ze),o.box(0,.921,-4.412,1.423,.246,.323,d0),o.fair([[-4.32,.221,.419,1.13],[-4.148,.212,.411,1.166],[-4.013,.208,.42,1.147],[-3.974,.189,.436,.877],[-3.912,.17,.438,.516]],2369835,.27,16,2),S(1,0,.75,-3.856,0,.246,.187),c(0,1.045,-3.917,[-.178,0,0],()=>{o.fair([[-.341,.212,-.108,.144],[-.236,.221,-.12,.147],[-.063,.219,-.132,.151],[.021,.218,-.138,.134],[.027,.208,-.135,.122]],2106146,.236,24);for(const P of[-1,1])o.box(.207*P,-.018,.026,.022,.249,.045,1382940),s.box(.204*P,-.022,.051,.009,.217,.008,6512466);o.hull([[-.29,.228,.118,.156,.109],[.019,.229,.115,.148,.137],[.067,.221,.111,.139,.175],[.078,.204,.116,.13,.233]],1052688),s.box(0,.123,.078,.384,.004,.003,6907744);for(const P of[.104,-.118]){s.box(0,P,.024,.381,.017,.01,5527890);for(let V=-5;V<=5;V++)o.box(.029*V,P,.032,.02,.009,.009,me)}c(0,0,.035,[0,0,0],()=>{o.hull([[-.128,.196,-.091,.094,.098],[.004,.191,-.094,.092,.087]],h),s.box(0,0,.006,.369,.176,.012,12764343),o.box(0,0,.014,.354,.163,.012,d0);for(let P=0;P<2;P++){const V=.026-P*.052;s.box(-.009,V,.021,.273,.0031,.005,9013633),s.box(.141,V,.025,.032,.003,.008,p)}for(let P=0;P<3;P++){const V=.052-.052*P;for(let O=0;O<4;O++){const $=-.107+O*.034;o.box($,V,.021,.036,.043,.014,me),s.hull([[.024,.015,V-.017,V+.017,.13,$],[.031,.0145,V-.016,V+.016,.17,$],[.037,.0121,V-.013,V+.013,.2,$]],P===1?3225142:4474949),d.mark(["1","2","3","N","4","5","6","E","7","8","9","0"][O+P*4],$,V,.038,.013,.021)}o.box(.082,V,.028,.14,.043,.021,me),s.box(.082,V,.0392,.128,.0368,.0031,1909539);const E=1-(237+48*P+42)/384,I=E+42/384;f.face([F(.021,V-.013,.041),F(.143,V-.013,.041),F(.143,V+.013,.041),F(.021,V+.013,.041)],16777215,[[1.004,E],[1.246,E],[1.246,I],[1.004,I]]);for(const O of[-1,1])s.box(.082,V+.015*O,.042,.126,.0041,.007,O>0?h:4737606,[O*.26,0,0]),s.box(.082+.063*O,V,.042,.003,.033,.006,ze,[0,O*.31,0]);s.box(.082,V+.019,.045,.133,.0016,.019,me,[-.22,0,0]);for(const O of[-1,1])r(.082+.059*O,V-.018,.043,.0016);k(-.15,V,.024,.016,P?v:p,P*.93-.71),r(.158,V,.034,.005)}for(const P of[-1,1])for(const V of[-1,1])r(.178*P,.078*V,.013,.0055);s.tube(0,.096,.028,.007,.343,ze,10,[0,Math.PI/2,0]);for(const P of[-1,1]){s.hull([[.005,.016,-.088,.085,.28,.186*P],[.026,.014,-.079,.081,.25,.186*P]],9147278);for(const V of[-.069,0,.068])s.tube(.186*P,V,.028,.0092,.006,4737346,12),r(.186*P,V,.031,.0061)}})});for(const P of[-1,1]){S(P<0?0:2,.413*P,P<0?.863:.852,-3.997,-P*.426,.254,.247),c(.418*P,.835,-4.102,[-.236,-P*.414,0],()=>{o.hull([[-.23,.209,-.293,.234,.057],[.053,.221,-.29,.245,.084],[.081,.207,-.267,.237,.077]],7502711),s.box(0,-.179,.094,.413,.048,.024,P<0?10132367:8554115)});const V=[[.104,1.214,-4.141],[.225,1.201,-4.096],[.349,1.169,-4.03],[.527,1.126,-3.963],[.64,1.092,-3.915],[.704,1.003,-3.873],[.751,.906,-3.847],[.786,.724,-3.824]],E=[[0,1.195,-3.819],[.136,1.191,-3.82],[.193,1.183,-3.83],[.216,1.175,-3.846],[.238,1.169,-3.901],[.336,1.162,-3.916],[.45,1.133,-3.871],[.557,1.104,-3.831],[.608,1.076,-3.808],[.646,1.021,-3.77],[.707,.935,-3.714],[.725,.821,-3.696]],I=E.map(([_,H,G])=>{const ee=_<.212?.277:.261,te=[[-ee,.008],[-.09,.003],[-.035,0],[-.012,-.001],[0,-.007],[.006,-.016],[.005,-.026],[-.004,-.034],[-.015,-.036],[-.031,-.029],[-.104,-.02],[-ee,-.031]];return(P>0?te:te.reverse()).map(([ue,Te])=>F(P*_,H+Te,G+ue))});o.surface(I,1644826),o.hose(E.map(([_,H,G])=>[P*_,H-.019,G+.006]),.0041,3749426,8,52);const O=V.map(([_,H,G])=>[P*_,H,G]),$=V.map(([_,H,G])=>{const ee=[[0,0],[-.014,.012],[-.128,.02],[-.281,-.004],[-.406,-.063],[-.338,-.103],[-.162,-.066],[-.021,-.042],[.001,-.028]];return(P<0?ee.reverse():ee).map(([te,ue])=>F(P*_,H+ue,G+te))});o.surface($,h),o.box(P*.48,.989,-4.263,.48,.189,.223,h,[0,-P*.3,-P*.12]),o.hose(O,.014,2369065,10,31),s.hose(O.map(([_,H,G])=>[_,H-.014,G+.001]),.0036,ze,6,24);const K=O.map(([_,H,G])=>[_,H+.018,G-.171]);o.hose(K,.012,me,8,24);for(let _=0;_<6;_++){const[H,G,ee]=O[_];s.beam([H,G+.019,ee-.157],[H,G+.02,ee-.21],.019,ze,.021),r(H,G-.009,ee+.01,.004)}c(P*.326,1.102,-3.994,[-.151,-P*.324,-P*.18],()=>{o.box(0,0,-.021,.178,.085,.054,me);for(let _=0;_<4;_++)for(let H=0;H<2;H++){const G=(_-1.5)*.041,ee=(H-.5)*.036;s.box(G,ee,.009,.039,.032,.009,ze),o.box(G,ee,.016,.035,.027,.008,_===1&&H===0?4795655:1580321);const te=(P>0?["ANT","RCS","ALT","OIL","GEN","PWR","COM","LCK"]:["SYNC","BUS","LOX","AIR","CAB","FAN","RES","AUX"])[H*4+_];d.mark(te,G,ee,.0208,.03,.013,_===1&&H===0?w:"#babdb7",_===1&&H===0?1.24:.155)}}),c(.658*P,.797,-3.794,[-.302,-P*.68,0],()=>{o.hull([[-.081,.099,-.192,.169,.21],[.036,.095,-.189,.156,.26]],d0),s.box(0,0,.038,.172,.301,.012,P<0?6842722:10596532);for(let _=0;_<2;_++){const H=.069-_*.146,G=P>0?-.017:0,ee=P>0?.046:.06;P<0?o.box(0,H,.044,.15,.135,.016,me):s.box(G,H+.06,.045,.091,.016,.003,d0),z(G,H,.059,ee,_+(P>0?2:0));for(let te of[-1,1])for(let ue of[-1,1])r(G+ee*te,H+ue*ee*.92,P<0?.052:.045,.0044);if(P>0){d.mark(_?"D.C.":"HYD",G,H+.06,.047,.037,.013),k(.057,H+.021,.047,.015,_?v:O1,_?.74:-.37),s.tube(.057,H-.022,.049,.013,.009,ze,14),s.tube(.057,H-.022,.057,.009,.013,_?6362115:12567227,16);for(const te of[-1,1])r(.07*te,H-.061,.047,.004)}}}),P<0&&c(-.57,1.102,-3.987,[-.198,.438,.18],()=>{o.hull([[-.077,.089,-.055,.058,.21],[.002,.083,-.05,.045,.24]],d0),s.box(0,0,.003,.154,.085,.005,5857637),s.box(.027,0,.008,.083,.078,.007,me),s.barrel(-.038,0,[[.003,.035],[.015,.036],[.019,.033],[.018,.026]],p,24),o.tube(-.038,0,.015,.026,.004,me,24),s.barrel(-.038,0,[[.017,.023],[.021,.023],[.026,.018],[.028,.009]],13932054,20,!0),s.tube(-.04,.002,.028,.008,.002,16768880,16),k(.026,.004,.011,.021,O1,.65),d.mark("MAP",.028,-.027,.013,.029,.012);for(const _ of[-1,1])for(const H of[-1,1])r(.071*_,.035*H,.008,.0036)});const Y=[[.805,.818,-3.563],[.802,.992,-3.649],[.772,1.09,-3.757],[.719,1.126,-3.92],[.584,1.117,-4.122]];for(let _=0;_<4;_++)o.hose(Y.map(([H,G,ee])=>[P*(H+.014*_),G+.009*_,ee-.018*_]),.0081,_===1?ze:me,7,16);c(.727*P,1.005,-3.812,[.084,-P*.626,.022*P],()=>{o.box(0,0,-.036,.088,.185,.052,d0),s.hose([[-.027,-.069,-.02],[-.029,-.068,.026],[-.023,.039,.042],[0,.072,.033],[.025,.059,-.02]],.012,_=>P>0?_<8||_>30?v:h:_>=9&&_<=27&&_%4<2?me:m,16,38);for(const _ of[-1,1])s.tube(_*.026,_*.066,-.013,.019,.017,ze,16);d.mark(P>0?"SEAL":"PULL",0,-.05,-.008,.044,.014,w)}),o.box(.912*P,.867,-3.16,.19,.358,2.107,d0),s.box(.908*P,1.014,-3.24,.064,.053,1.61,ze),o.box(.688*P,.765,-3.087,.342,.235,1.211,ze),o.box(.665*P,.888,-3.12,.277,.019,1.167,me);const Q=P<0?["AIR","CAB","AUX","RCS","SYNC","RES","BUS","FAN","NAV  1","PWR"]:["COM","PWR","ANT","LCK","GEN","AIR","LOX","ALT","OIL","FAN"];for(let _=0;_<10;_++){const H=-3.641+_*.116-(_<2?.011:0);_>=2&&_<=(P<0?4:6)||(c(P*.677,.903,H,[-Math.PI/2,0,0],()=>{o.box(0,0,-.011,.259,.11,.022,_%4?d0:h);for(const G of[-1,1])r(G*.115,.035,.001,.004);if(d.mark(Q[_],0,.039,.001,.067,.016,"#babdb7",.49),s.box(0,.026,.001,.211,.0016,.0012,it),(_+P+2)%4===0){k(-.058,-.009,.003,.027,it,_*.75),k(.064,-.009,.003,.022,p,-_*.34);for(let G=0;G<8;G++){const ee=G*.571-.276;s.box(-.058+.036*Math.cos(ee),-.009+.036*Math.sin(ee),.001,.007,.0016,.0018,O1,[0,0,ee])}return}for(let G=0;G<3;G++){const ee=(G-1)*.078,te=-.012;s.tube(ee,te,.004,.021,.008,v,6),s.barrel(ee,te,[[.008,.016],[.014,.014],[.017,.009]],b,12,!0);const ue=(G*7+_*3+P)%5<2?.33:-.31;s.at(ee,te,.016,[ue,0,.028*P],()=>{s.barrel(0,0,[[0,.005],[.023,.004],[.031,.006],[.042,.007],[.044,.005]],G===0&&_%3===0?Uo:p,10,!0)}),(_+G)%4===0&&i.tube(ee,-.041,.002,.004,.004,_%3?Hr:Zs,8)}if(_===3||_===7)for(const G of[-1,1])s.hose([[.027*G,-.043,0],[.027*G,-.038,.047],[.027*G,-.011,.063],[.027*G,.018,.044],[.027*G,.022,0]],.003,Uo,6,10)}),s.box(.892*P,1.043,H,.036,.015,.078,_%4===0?Uo:hf(_)))}const W=(_,H,G)=>Array.from({length:18},(ee,te)=>{const ue=te*Math.PI/34;return[P*_*Math.cos(ue),1.088+H*Math.sin(ue),G-.126*Math.sin(ue)]});o.hose(W(.841,.928,-3.813),.059,h,12,30),s.hose(W(.82,.9,-3.761),.036,ze,10,28),o.hose(W(.784,.861,-3.797),.016,me,8,29),s.hose(W(.766,.845,-3.796),.005,ze,8,34),o.hose(W(.845,.932,-3.743),.015,me,8,31);for(const[_,H,G]of W(.819,.901,-3.725))r(_,H,G,.0063);const X=W(.846,.912,-3.864);o.hose(X,.022,d0,10,31),s.hose(W(.833,.894,-3.862),.005,ze,8,32),o.hose([[P*.668,1.646,-3.882],[P*.623,1.732,-3.774],[P*.52,1.855,-3.39],[P*.406,1.938,-2.83],[P*.336,1.914,-2.285]],.022,me),s.hose([[P*.828,1.14,-3.811],[P*.856,1.182,-3.41],[P*.886,1.166,-2.971],[P*.834,1.12,-2.329]],.015,p);const J=P*.575,oe=1.598,re=-3.834;s.hose([[P*.667,1.662,-3.82],[P*.661,1.675,-3.868],[P*.606,1.628,-3.891],[J,oe,re-.017]],.009,9210494,10,18),c(J,oe,re,[.229,-P*(P>0?.317:.291),-P*.741],()=>{s.hull([[-.043,.038,-.021,.024,.32],[-.026,.078,-.036,.035,.34],[-.007,.091,-.044,.045,.28],[.002,.09,-.044,.044,.32]],5790036),o.hull([[.001,.089,-.043,.043,.33],[.007,.087,-.041,.041,.33]],me);const _=.082,H=.036,G=.011,ee=[[-_+G,-H],[_-G,-H],[_,-H+G],[_,H-G],[_-G,H],[-_+G,H],[-_,H-G],[-_,-H+G]];f.face(ee.map(([te,ue])=>F(te,ue,.0073)),16777215,ee.map(([te,ue])=>[2.5+.5*te/_,.5+.5*ue/H]));for(let te=0;te<8;te++){const ue=ee[te],Te=ee[(te+1)%8];s.beam([...ue,.0077],[...Te,.0077],.0019,te===0?9670008:7829619,.002)}for(const te of[-1,1])r(te*.081,.035,.004,.0034),s.tube(te*.091,0,-.009,.008,.009,ze,12,[0,Math.PI/2,0])}),c(P*.665,1.672,-3.858,[-.16,-P*.24,P*.69],()=>{s.hull([[-.051,.046,-.068,.108,.312],[.031,.04,-.056,.072,.22]],v),o.box(0,.017,.032,.044,.087,.013,h);for(const _ of[-.027,.047])r(0,_,.041,.009)});for(let _=0;_<2;_++){const H=W(.836+.008*_,.916+.012*_,-3.719);if(o.hose(H,.0064,_?me:3746851,7,38),_===1)for(let G=1;G<17;G+=3){const[ee,te,ue]=H[G];s.box(ee,te,ue+.005,.023,.012,.014,G===4?v:ze,[0,0,P*G*Math.PI/34])}}c(P*.804,1.242,-3.734,[-.141,-.139*P,.213*P],()=>{s.box(0,0,0,.046,.124,.012,v),o.box(0,-.002,.008,.04,.095,.007,me),r(0,.053,.009,.0039),r(0,-.056,.009,.0039);for(let _=0;_<11;_++){const H=.002+_%3*.0011;s.box(0,-.033+_*.005,.012,H*(_%4+3.76),.0017,9e-4,_===7?m:p)}d.mark(P<0?"SEAL":"LCK",0,.033,.012,.034,.012,"#babdb7",.31)});for(let _=0;_<11;_++)r(.78*P,1.012,-3.7+_*.123)}const R=Nt(2048,128,(P,V,E)=>{P.fillStyle="#191b1a",P.fillRect(0,0,V,E),P.textAlign="center",["TRIM","RCS","SYNC","DOCK","COM 1","COM 2","PWR","AUX","NAV","CAB","OXY","BAT","GEN","BUS","FAN","AIR"].forEach((I,O)=>{P.fillStyle=O===3?"#ffad4e":"#bfc8af",P.font="bold 34px Menlo",P.fillText(I,64+128*O,49),P.fillRect(128*O+14,63,100,4),P.font="bold 26px Menlo",P.fillText(O%3===0?"AUTO":"ON",64+128*O,103)})}),M=new ae;for(const P of[-1,1]){K0(o,s,i,M)(.413*P,.547,-3.901,[-.491,-P*.415,0],()=>{o.box(0,0,-.046,.436,.271,.108,d0),s.box(0,0,.013,.419,.241,.011,P<0?3423033:5724501),M.face([F(-.196,.03,.023),F(.196,.03,.023),F(.196,.097,.023),F(-.196,.097,.023)],16777215,[[P<0?0:.5,0],[P<0?.5:1,0],[P<0?.5:1,1],[P<0?0:.5,1]]);for(let E=0;E<8;E++){const I=(E-3.5)*.048;s.tube(I,-.028,.026,.024,.022,me,10),s.tube(I,-.028,.04,.017,.019,it,10),s.tube(I,-.014,.068,.009,.06,O1,10,[-.61,0,0]),i.box(I,-.087,.024,.039,.008,.009,E%4?Hr:Zs),(E===3||E===4)&&s.box(I+P*.024,-.03,.062,.008,.078,.083,Uo)}for(let E of[-1,1])for(let I of[-1,1])r(.201*E,.105*I,.021)}),c(.753*P,1.057,-3.722,[-.19,-P*.681,-P*.056],()=>{s.hull([[-.072,.072,-.139,.146,.32],[-.024,.068,-.129,.119,.26]],ze),o.box(0,0,-.019,.106,.163,.013,me),s.barrel(0,.036,[[-.017,.049],[.011,.047],[.023,.039]],p,32,!0),o.tube(0,.036,.023,.029,.012,me,24),s.barrel(0,.036,[[.029,.022],[.032,.021],[.033,.017]],v,24,!0),s.lathe(0,.036,[[.032,.018],[.04,.018],[.043,.015]],it,6),o.tube(0,.036,.043,.008,.001,me,6);for(let E=0;E<3;E++){const I=E*2.094+P*.44;r(.035*Math.cos(I),.036+.035*Math.sin(I),.023,.0034)}for(const E of[-1,1])r(.054*E,-.091,-.015,.007);P<0?(s.hose([[0,.033,.033],[-.01,-.013,.063],[-.008,-.193,.083],[0,-.213,.078]],.015,E=>E>=10&&E<34&&E%5<2?me:m,18,44),s.box(0,-.179,.101,.069,.043,.018,Uo),d.mark("OPEN",0,-.179,.112,.052,.02)):(s.tube(0,-.041,.016,.024,.06,ze,10),s.box(.012,-.065,.048,.033,.08,.029,it,[.08,.1,.31]),d.mark("OXY",0,-.1,-.01,.052,.019,w))});const V=[[P*.729,.917,-3.856],[P*.81,1.003,-3.706],[P*.834,1.087,-3.594],[P*.843,1.052,-3.481],[P*.835,.876,-3.332]];o.hose(V,.022,me,8,27),s.hose(V.map(([E,I,O])=>[E+.025*P,I,O-.018]),.008,P<0?v:10586468);for(let E=0;E<6;E++){let I=E*.108;s.box(.854*P,1.011,-3.697+I,.054,.037,.034,E%4===1?Uo:ze)}}M.mesh(a,new jn({map:R}),!1),o.tube(0,.54,Ro.z,.11,.122,me,24,[Math.PI/2,0,0]);for(let P=0;P<5;P++)o.tube(0,.576+P*.011,Ro.z,.105-P*.013,.009,ze,19,[Math.PI/2,0,0]);const x=Y4(a,t);o.tube(0,Ro.y-.006,Ro.z,.031,.078,ze,18,[Math.PI/2,0,0]);const y=af(a,x,o,s,t);o.hull([[-4.621,.139,1.101,1.212],[-4.337,.189,1.092,1.205],[-4.094,.174,1.112,1.182]],d0);for(const P of[-1,1]){const V=[[P*.171,1.147,-4.123],[P*.187,1.217,-4.181],[P*.195,1.329,-4.211],[P*.201,1.538,-4.274],[P*.194,1.57,-4.281]];s.hose(V,.008,5658186,10,24);const E=V.map(([I,O,$],K)=>{const Y=[.025,.031,.024,.015,.007][K],Q=[[-Y,-.01],[Y,-.01],[Y,.018],[.58*Y,.026],[-.47*Y,.024],[-Y,.011],[-Y,-.01]];return(P===1?Q.reverse():Q).map(([W,X])=>F(I+P*(W+.01),O,$+X))});o.surface(E,2368803),s.box(.209*P,1.31,-4.183,.027,.178,.036,4475216,[-.237,0,-.045*P]);for(const I of[1.256,1.347,1.411,1.531])r(.21*P,I,-4.15-.25*(I-1.25),.0063);o.hose(V.map(([I,O,$])=>[I+P*.01,O,$-.008]),.012,me,8,16),o.beam([.186*P,1.179,-4.167],[.204*P,1.4,-4.218],.026,d0,.056),s.beam([.133*P,1.186,-4.088],[.183*P,1.286,-4.199],.013,it,.014,8);for(let I=0;I<3;I++)r(P*(.184+I*.004),1.21+I*.061,-4.142-I*.019,.0051);s.box(.171*P,1.19,-4.135,.066,.041,.049,11909293,[-.08,0,-P*.129]),s.beam([.037*P,1.178,-4.075],[P*.169,1.187,-4.113],.023,12040366,.009);for(let I=0;I<3;I++)r(P*(.058+I*.033),1.181+.002*I,-4.075-.009*I,.0043);r(P*.161,1.193,-4.11,.0081)}c(0,1.195,-4.273,[Math.PI/2,0,0],()=>{s.barrel(0,0,[[-.027,.118],[-.015,.133],[.025,.14]],ze,36),o.tube(0,0,-.016,.115,.017,3425846,32),o.tube(0,0,-.023,.097,.006,5587228,32),s.barrel(0,0,[[-.025,.086],[-.035,.081],[-.036,.078]],10059842,48),o.barrel(0,0,[[-.054,.121],[-.048,.132],[-.018,.132]],h,42),s.barrel(0,0,[[-.022,.094],[-.049,.109],[-.054,.121]],me,42);for(let P=0;P<5;P++){let V=.103+P*.005;o.barrel(0,0,[[-.024-.005*P,V],[-.026-.005*P,V-.002]],me,40)}}),cf(a,l.tex,t.probe,t.noise),d.finish(a),o.box(0,1.991,-3.785,.433,.107,.222,d0),s.box(0,1.961,-3.667,.391,.073,.058,ze);for(let P=0;P<8;P++){const V=(P-3.5)*.044;o.box(V,1.966,-3.63,.037,.043,.027,me),i.box(V,1.952,-3.621,.018,.016,.018,P%3?ff:Zs)}o.fair([[-2.356,.722,.437,1.208],[-2.317,.831,.399,1.288],[-2.128,.822,.391,1.272],[-2.014,.701,.443,1.184]],me,.55,30),o.fair([[-2.681,.278,.596,1.299],[-2.643,.316,.569,1.421],[-2.474,.294,.608,1.415],[-2.374,.232,.698,1.299]],d0,.49,24),o.fair([[-2.824,.108,1.395,1.629],[-2.791,.176,1.332,1.664],[-2.723,.208,1.256,1.692],[-2.655,.211,1.244,1.68],[-2.631,.18,1.277,1.648]],3685173,.518,32,3),o.fair([[-2.692,.216,1.25,1.68],[-2.661,.226,1.238,1.709],[-2.548,.212,1.199,1.704],[-2.494,.186,1.148,1.657]],2434857,.56),o.fair([[-2.481,.293,.919,1.55],[-2.432,.32,.83,1.603],[-2.305,.269,.931,1.579],[-2.267,.228,1.079,1.523]],h,.457);for(let P=-2;P<=2;P++){const V=-2.425+P*.042;s.box(0,1.603,V,.357,.015,.024,P%2?me:6907479)}for(const P of[-1,1]){const V=(I,O,$)=>[I*P,O,$];s.box(P*.206,1.079,-2.697,.103,.736,.049,6182211,[0,0,-.114*P]),s.box(P*.222,1.186,-2.723,.118,.078,.037,it),s.hose([V(.184,1.312,-2.748),V(.188,1.576,-2.748),V(.151,1.659,-2.751),V(.076,1.683,-2.751),V(0,1.689,-2.751)],.005,9012336,6,20),o.fair([[-2.761,.022,1.31,1.465,0,.248*P],[-2.682,.051,1.278,1.527,0,.236*P],[-2.573,.061,1.039,1.624,0,.225*P],[-2.423,.022,.882,1.553,0,.259*P]],4606277,.645,16);for(let[I,O]of[[1.406,-2.661],[1.518,-2.584],[1.344,-2.553]])s.tube(.282*P,I,O,.023,.023,me,12,[0,Math.PI/2,0]),s.tube(.296*P,I,O,.013,.012,11116422,6,[0,Math.PI/2,0]);for(let I=0;I<4;I++){const O=.296+I*.033,$=[V(.159+I*.026,1.52,-2.601),V(O,1.61-.027*I,-2.536),V(O+.059,1.473,-2.404),V(.41+.038*I,1.374,-2.272),V(.43+.048*I,1.281,-2.193),V(.46+.048*I,1.156,-1.847)];s.hose($,.014,[7827555,4080449,2500392,9725761][I],8,23),s.beam($[2],V(O+.07,1.446,-2.38),.039,ze,.039,9)}const E=P*.292;o.fair([[-2.292,.154,1.068,1.41,0,E],[-2.17,.161,1.073,1.451,0,E],[-1.987,.148,1.078,1.418,0,E],[-1.84,.129,1.025,1.323,0,E]],3685181,.398,18);for(let I=0;I<9;I++)s.box(E,1.442-I*.004,-2.192+.026*I,.221,.016,.012,I%4===0?ze:me,[.14,0,0]);for(let I=0;I<5;I++){const O=P*(.339+I*.073);s.tube(O,1.148,-2.371,.032,.075,I===2?it:d0,12),s.tube(O,1.148,-2.416,.023,.017,I===2?Uo:ze,9)}s.hose([V(.68,.978,-2.307),V(.691,1.203,-2.274),V(.57,1.264,-2.065),V(.49,1.186,-1.721)],.031,ze,9,16)}const g=[o.mesh(a,t.deck),s.mesh(a,t.trim)],A=g.map(({geometry:P})=>{const V=P.index.array,E=P.attributes.position,I=[],O=[];for(let $=0;$<V.length;$+=3)(Math.max(E.getY(V[$]),E.getY(V[$+1]),E.getY(V[$+2]))>.867?I:O).push(V[$],V[$+1],V[$+2]);return V.set(I),V.set(O,I.length),I.length});i.mesh(a,t.lights,!1);const C=lf(l.tex,t);f.mesh(a,C,!1);const D=a.children.filter(P=>!g.includes(P)),q=sf(a,t),U=new vs,L=new ke;function j(P){if(!u.visible)return;L.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse).multiply(a.matrixWorld),U.setFromProjectionMatrix(L,P.coordinateSystem,P.reversedDepth);let V=1/0,E=0;for(const I of u.userData.slices)U.intersectsBox(I.bounds)&&(V=Math.min(V,I.start),E=I.end);E===0?u.visible=!1:u.geometry.setDrawRange(V,E-V)}let N=-1;function B(P,V,E,I,O=!1){x.rotation.set(Ji(V.spin),0,el(V.spin));const $=P>.43||O;for(let K=0;K<g.length;K++)g[K].geometry.setDrawRange(0,$?1/0:A[K]);for(const K of D)K.visible=$;$&&u.geometry.setDrawRange(0,1/0),q.animate(V,E,P),$&&y(),$&&E-N>1/30&&(l.update(V,E,I),N=E)}return{home:a,show:B,panel:C,breakers:u,trimParts:g,selectRacks:j,helmet:q.helmet}}function hf(e){return e%3===0?8487815:3751231}function pf(e,t,a){const{place:o}=e,s=6580592,i=11645353;t.tube(79,-57,21,11.14,16.7,s,24,[0,1.571,0]);for(const f of[-1,1])t.beam([61,-57+f*26,-2],[85,-57+f*5,21],2.36,i),t.beam([59,-57+f*26,42],[85,-57+f*5,21],1.71,s);o(85,-57,21,[.034,1.386,.183],()=>ol(e,t,a))}function ol(e,t,a){const{place:o,film:s,cells:i}=e,f=15000280,u=11645353,d=2304048,c=6580592,l=13736786,n=le(9643);function r(p){const b=p*32.6;t.beam([0,p*7.6,68],[0,b,68],.634,u,.634,8);for(const w of[-1,1])t.beam([w*3.6,p*8,66.7],[.43*w,b,68.3],.36,c),t.beam([w*1.7,p*9,67],[0,p*12.7,68],.27,l);t.tube(0,p*13.5,68,1.31,2.7,c,12,[1.571,0,0]);const m=a?-1.126:p<0?.104:-.036,v=a?0:p<0?-.173:.417;o(0,b,68,[v,m+p*.084,p*.129],()=>{const k=(z,S,T)=>F(S*Math.cos(z),S*Math.sin(z),T);for(let z=0;z<14;z++){const S=z*Z/14,T=(z+1)*Z/14,R=k(S,16.14,-.076);t.beam([0,0,.123],R.toArray(),.183,z%2?u:d,.239);for(let M=0;M<2;M++){const x=S+(T-S)*M/2+.002,y=x+(T-S)*.5-.004,g=M===0?-.073:.338,A=M===0?.338:-.073;for(let C=0;C<4;C++){const D=1.92+C*3.473,q=D+3.405,U=[k(x,D,g),k(x,q,g),k(y,q,A),k(y,D,A)],L=[[0,D/17.2],[0,q/17.2],[q/78,q/17.2],[D/78,D/17.2]];i.coat(()=>i.face(U,ne(M?10507024:6893833,n(.75,1.21)),L)),i.face(U.reverse(),ne(3421512,n(.575,1.19)),L.reverse())}}t.beam(R.toArray(),k(T,16.14,-.076).toArray(),.125,l)}t.tube(0,0,.18,2.021,.84,d,20),s.tube(0,0,.74,1.71,.375,u,16),t.tube(0,0,1,1.037,.34,c,12)})}t.barrel(0,0,[[-4,8.9],[1,9.64],[1.8,7.52],[5,7.48],[5.57,9.16],[6,9.16],[8,7.36]],c,28,!0);for(let p=0;p<12;p++)o(0,0,0,[0,0,p*Z/12],()=>{t.box(0,8.24,3.51,1.76,1.47,4.76,p%3?d:l)});t.tube(0,0,33.8,10.94,43.68,d,32),s.barrel(0,0,[[7,7.62],[9.34,10.4],[12.18,11.55],[12.75,11.73],[13.2,11.3]],u,36,!0);for(let p=0;p<6;p++){const h=12.93+p*7.051;s.coat(()=>{s.barrel(0,0,[[h,11.19],[h+.29,11.959],[h+1.43,12.11],[h+5.35,12.17],[h+6.29,12.01],[h+6.69,11.21]],(b,m)=>ne(b===0||b===4?c:m===12&&p<2?10504752:f,.946+.046*Math.cos(m*.74+p)),48)}),t.barrel(0,0,[[h+.52,12.09],[h+.667,12.09]],c,32)}for(let p=0;p<4;p++)o(0,0,0,[0,0,Z*p/4-.47],()=>{t.box(0,12.034,34,1.13,.62,42.5,c);for(const h of[-.43,.43]){t.tube(h,12.49,34,.166,41.9,u,7);for(let b=0;b<6;b++)t.box(h,12.531,16+b*7.05,.48,.33,.561,d)}s.box(0,12.77,38,1.58,.59,4.92,p%2?l:u),t.box(0,13.03,37.25,1.4,.31,.982,d)});s.barrel(0,0,[[54.9,11.56],[55.65,11.78],[58,10.47],[59.8,8.81],[60.11,7.26]],u,36,!0),t.tube(0,0,64.9,7.87,11.7,d,24);for(let p=0;p<12;p++)o(0,0,0,[0,0,p*Z/12+.09],()=>{const h=n(63,66.8);s.box(0,8.13,h,3.71,n(1.13,2.86),n(4.9,8.27),p%4?5915438:c,[.045,.038,.078]),t.box(0,9.5,h,2.49,.46,3.1,d,[.045,.038,.078]);for(const b of[-1,1])t.hose([[b*1.84,8.1,58.6],[b*.63,10.1,60.9],[b*1.8,10.66,h],[b*1.72,10.1,68.3],[b*.88,9.3,70.2]],b>0?.23:.165,b<0?u:d,5,8);t.beam([-1.81,9.08,57.8],[1.8,9.71,70.1],.287,u),p%3===0&&(t.box(0,9.64,65,2.43,2.44,4.28,c),t.tube(0,11,65,.831,1.65,d,10,[1.571,0,0]),a?.tube(0,11.92,65,.713,.28,ne(p%2?15161379:13956863,3.36),10,[1.571,0,0])),t.hose([[1.53,9.3,54.4],[.65,11.69,57.5],[1.92,11,61.24],[1.61,10.7,67.45],[.76,8.74,72]],.246,p%3?d:u,5,8)});t.barrel(0,0,[[68.9,7.04],[70.39,9.5],[71.61,9.5],[72,8.31],[72.46,6.21]],c,24,!0),s.tube(0,0,72.82,5.91,.82,l,24),t.tube(0,0,73.29,4.52,.21,d,24);for(let p=0;p<6;p++)o(0,0,0,[0,0,p*Z/6],()=>{t.barrel(0,3.5,[[73,1.31],[73.85,.91],[75.124,1.18],[76.1,1.46],[76.08,1.29],[74.1,.72]],c,14)});for(const p of[-1,1])r(p)}const mf=F(423,1576,1681),xf=new pe().setFromEuler(new E1(-.47,-.724,.124,"YXZ"));function vf(e,t){const a=new Ce;a.position.copy(mf),a.quaternion.copy(xf),e.add(a);const o=new ae(3.7,3245),s=new ae(6.9,875),i=new ae(2.5),f=new ae(1.92,9299),u=new ae(1.26,838),d=K0(o,s,i,f,u),c=le(84521),l=14013385,n=10065808,r=7961986,p=3355194,h=11824163,b=1118745,m=[-1,1],v=Z*.25;for(const M of m)for(const x of m)o.box(0,M*1.55,x*1.53,126,.19,.17,n);for(let M=0;M<36;M++){const x=(M-17.5)*3.5;for(const g of m){const A=(M%2*2-1)*1.54;o.beam([x-1.75,A,1.53*g],[x+1.75,-A,1.53*g],.122,l),o.beam([x-1.75,1.55*g,A],[x+1.75,1.55*g,-A],.131,r),o.box(x-1.75,0,1.53*g,.17,3.23,.16,l),M%3===0&&o.box(x-1.69,g*1.55,0,.32,.23,3.44,l)}if(M<2||M>33)continue;const y=M%2?1:-1;s.box(x,.24*y,0,3.37,1.24,1.74,p),c()<.69&&(f.box(x-.19,.71*y,1.06,2.94,1.47,.96,c()>.25?l:r),o.box(x-.08,.56*y,1.573,1.04,.88,.17,n),o.box(x+.79,.56*y,1.65,.79,.66,.23,p)),o.hose([[x-1.68,1.63,.97],[x-1.13,2.17,1.4],[x+1.22,1.92,1.55],[x+1.71,1.63,1]],.082,M%6?l:h)}for(const M of m){for(const[x,y]of[42.5,59].entries())d(y*M,0,0,[.737,x?.4:1.468,M*.004],()=>{o.tube(0,0,0,1.54,5.9,p,16,[0,v,0]);for(const g of m){o.tube(0,g*2.45,0,1.18,1.83,l,20,[v,0,0]),o.tube(0,g*3.18,0,.86,.77,h,20,[v,0,0]),o.box(0,g*17.95,0,.162,28.9,.2,r);const A=x?M:-M;o.box(0,g*3.79,A*.56,1.84,.71,.54,p),f.box(-.393,g*3.78,A*.822,.93,.67,.18,n);for(const C of m)o.hose([[C*.29,g*1.74,A*.79],[C*.66,g*2.61,A*1.49],[C*.68,g*3.37,A*1.22],[C*.56,g*3.74,A*.724]],.083,C===M?h:b,6,10),o.box(C*.15,g*18.044,A*.114,.061,28.58,.054,C===M?h:r);for(let C=0;C<28;C++){const D=g*(4.04+C),q=C%2?1:-1;o.beam([.192*q,D,A*.069],[-.192*q,D+g,A*.069],.046,C%5?r:h,.049),C%4===0&&o.box(0,D,A*.106,.481,.102,.082,C%12?n:p)}for(const C of m)o.beam([.223*C,g*4,-.17],[.223*C,g*32.28,-.17],.058,l),o.beam([.223*C,g*4,-.17],[6.89*C,g*32.28,-.17],.018,p);o.box(0,g*32.43,0,13.7,.22,.32,l);for(const C of m){const D=C*3.72;s.box(D,g*3.947,0,6.52,.76,.72,ne(r,c(.78,1.17))),o.box(D+3.12*C,g*18.36,0,.062,28.1,.09,h),o.box(D+3.214*C,g*18.34,0,.048,28.11,.051,n);for(let q=0;q<14;q++){const U=(5.415+q*1.998)*g,L=Math.sin(q*.73)*.074+.023*(q%2);i.box(D,U,L,6.09,1.944,.032,ne(x?3483952:3683140,c(.7,1.19)),[Math.cos(q*.73)*.026,0,0]),o.box(D,U-.97*g,L,6.18,.046,.059,q%7?7555108:h),o.box(D+3.134*C,U-.81*g,L*.5,.244,.17,.116,q%4===0?n:h),o.box(D-3.031*C,U-.76*g,L,.117,.405,.061,q%3===0?r:h)}}}});for(let x=-1;x<=1;x++){const y=M*(22.4+5.14*x);o.tube(y,1.497,.34,.684,4.62,n,12,[0,v,0]);for(const g of m)o.tube(y+g*1.87,1.497,.34,.777,.394,r,12,[0,v,0]),o.hose([[y+1.91*g,.83,.34],[y+1.91*g,1.03,1.31],[y+1.81*g,2.88,1.47],[y+1.89*g,3.52,1.17]],.075,l);d(y,1.53,.37,[3.784+x*.014+M*.046,.21*M+.064*x,.049*M],()=>{o.box(0,-11.45,0,.16,22.73,.12,p);for(let g=0;g<7;g++){const A=-1.978-g*3.113,C=.042*Math.sin(g*1.41+M*.47)+.057*(g%2),D=(g%2?.03:-.037)+.0019*x;u.coat(()=>u.box(0,A,C,4.89,2.995,.077,ne(g%2?16185074:15922422,c(.987,1.024)),[D,0,0]));for(const q of m){o.box(q*2.384,A,C,.076,3.045,.14,l),o.box(q*2.23,A+1.535,C,.21,.13,.179,p),o.box(q*1.62,A+1.524,C,.38,.14,.129,r);for(let U=0;U<3;U++)o.box((.235+U*.934)*q,A,C-.074,.038,2.899,.06,n,[D,0,0])}o.box(0,A-1.4975,C,4.84,.061,.132,p)}})}for(let x=0;x<5;x++)o.tube(M*(33.4+x*.56),0,0,2.29-.39*(x%2),.47,x%2?p:n,18,[0,v,0]);for(let x=0;x<11;x++){const y=x*Z/11,g=2.12*Math.sin(y),A=2.12*Math.cos(y);f.box(M*34.54,g,A,1.79,.687,.493,x%4?r:l,[y,0,0]),o.hose([[M*32.63,g*.61,A*.61],[M*33.17,g,A],[M*35.83,g,A],[M*36.39,g*.71,A*.74]],.072,x%4?l:h,5,7)}}function w(M,x,y=!1){const g=M*.5,A=x;s.barrel(0,0,[[-g,x*.67],[-g+.4,x*.86],[-g+1,x],[g-1,x],[g-.41,x*.86],[g,x*.67]],y?n:l,28,!0);const C=Math.max(1,Math.round((M-2)/1.42));fn(u,A+.047,-g+1,g-1,y?12827313:12304323,C);for(const D of m){for(const[q,U,L,j]of[[.02,.67,.42,p],[.23,.76,.14,n],[.88,1.03,.217,r],[1.2,1.087,.086,l]])o.tube(0,0,(g-q)*D,U*x,L,j,24);o.tube(0,0,(g+.19)*D,.579*x,.221,n,24),o.tube(0,0,(g+.32)*D,.468*x,.086,b,24),o.tube(0,0,(g+.357)*D,.391*x,.11,r,24)}for(let D=0;D<12;D++){const q=D*Z/12;d(0,0,0,[0,0,q],()=>{const U=x+.118;o.box(0,U,0,D%4===0?.228:.061,.088,M-1.8,D%3?r:l);for(let L=0;L<3;L++){const j=c(-.65,.65)*(g-1);if(D%2===0){const N=c(.24,.59);s.box(.16,U+.12,j,.47,N,.72,L===0?n:l),o.box(.16,U+.11+N*.51,j,.264,.042,.4,L%2?h:p)}else o.hose([[-.27,U,j-.51],[-.27,U+.17,j-.43],[-.27,U+.17,j+.43],[-.27,U,j+.51]],.036,c()<.07?h:l,5,5)}})}}d(0,-1,4,[-v,0,0],()=>w(13,2.48)),d(0,12.36,4,[-v,0,0],()=>w(12.7,2.13,!0)),d(0,-14,4,[v,0,0],()=>w(11.865,2.15,!0)),d(0,-6.3,8.1,[0,0,0],()=>w(6.64,1.89)),d(-8.4,-6,4,[0,v,0],()=>w(12.4,2.09)),d(7.52,-6,4,[0,v,0],()=>w(10.88,1.99,!0)),d(0,8.1,-2.1,[0,0,0],()=>w(8.85,1.81));for(const M of m){for(let x=0;x<7;x++){const y=M*(2.2+x*1.89);f.box(y,1.99,.16,1.81,c(1.1,1.82),2.11,x===6?h:n),s.box(y-.41,3.08,.6,.688,.54,.862,p),o.beam([y,1.65,1.33],[y+.62,3.16,1.34],.123,l)}d(0,22.26,3.86,[0,0,.1],()=>{o.box(M*7.32,0,0,.12,3.81,.12,n);for(let x=0;x<5;x++)i.box((x*2.13+2.1)*M,0,0,2.071,3.76,.09,3687256)})}for(let M=0;M<27;M++){const x=-18+M*1.38,y=c(1.8,2.39),g=(M%2===0?1:-1)*y,A=c(.47,1.36);f.box(g,x,3.1,c(.71,1.17),A,c(1.18,2.41),M%7===0?h:n),s.box(g,x,1.89,.89,A*.82,.61,M%4===0?p:l),o.hose([[g-.2,x-.8,1.71],[g-.64,x,1.33],[g-.78,x+.96,1.48],[g-.38,x+1.37,1.89]],.045,M%4===0?h:r),M%3===0&&o.tube(g+.31,x,1.54,.372,.66,p,12)}for(const M of[-36,-22,-4,6,18,31]){s.box(M,.81,-2.2,2.32,2.47,1.244,l);for(let x=0;x<5;x++)o.tube(M-.92+x*.45,.82,-2.96,.18,.53,x%3===0?n:p,9);o.tube(M,1.96,-2.43,.45,1.24,p,14,[v,0,0]),o.tube(M,3.74,-2.43,.048,3.57,b,8,[v,0,0])}o.beam([2,2,3],[6,8,6],.39,l,.39,9),o.beam([6,8,6],[4,13,9],.39,l,.39,9);for(const M of[[2,2,3],[6,8,6],[4,13,9]])o.tube(...M,.48,.84,n,16);d(-15.7,-6,4,[0,-v,.17],()=>{s.barrel(0,0,[[-1.7,1.71],[-1.27,1.71],[-.56,.836],[.13,.89],[.55,1.87],[3.6,1.91],[4.73,1.54],[5.06,1.33]],p,24,!0),f.barrel(0,0,[[.38,1.81],[.79,1.936],[1.47,2.01],[2.9,2.09],[3.14,1.97]],l,26);for(let M=0;M<18;M++)d(0,0,0,[0,0,M*Z/18],()=>{const x=2.017+c(.012,.058);if(o.tube(0,x,1.91,.047,2.56,M%3?n:h,6),M%2===0&&(f.box(.41,x-.029,1.42,.62,.235,.486,M%3?l:r),o.tube(.385,x+.1,3.62,.147,1.09,n,10)),M===4||M===13){o.tube(0,2.179,1.991,.427,1.549,p,10,[v,0,0]),o.box(0,5.12,1.991,.087,6,.097,n);for(let y=0;y<7;y++)i.box(0,3.23+y*.831,1.95,3.18,.8,.098,3356994)}})});for(const[M,x,y]of[[-22.8,2.83,1.86],[18,3.21,-2.3],[31.8,-2.07,1.27],[-7,-2.91,-1.41]]){o.box(M,x,y,5.19,.24,4.21,r);for(const g of m){o.beam([M-2.35,x,y+1.97*g],[M-.58,0,1.31*g],.174,n),o.beam([M+2.41,x,y+1.97*g],[M+.58,0,1.31*g],.174,l);for(let A=0;A<5;A++){const C=M+A*.98-1.96,D=y+g*.92,q=c(.6,2.67);f.box(C,x+.094+q/2,D,.934,q,1.72,c()<.18?h:l),o.tube(C,x+q+.21,D,.37,.4,r,9,[v,0,0]),o.hose([[C-.24,x+q+.19,D],[C-.23,x+q+.58,D],[C+.187,x+q+.62,D],[C+.2,x+q+.11,D]],.056,l,5,6),A%3===0&&o.box(C,x+q,D+g,.54,.721,.295,p)}}}const k=[[-5,1.1,-1.51],[-7.4,5.1,-4.32],[-1.3,9.47,-4.89],[7,8.75,-2.14],[11,5.47,-.11]];for(let M=1;M<k.length;M++){const x=k[M-1],y=k[M];o.beam(x,y,.37,l,.37,10),o.tube(...y,.63,.71,r,16),o.tube(y[0],y[1],y[2]+.39,.43,.14,h,12),o.tube(y[0],y[1],y[2]-.41,.43,.141,p,12)}o.hose(k.map(([M,x,y])=>[M,x+.164,y+.214]),.071,r,6,28);for(let M=0;M<3;M++)d([11.5,-14,-8][M],[5,3.88,-9][M],3,[M*.216-.17,-.28+M*.39,0],()=>{o.box(0,-1.35,-1.23,.39,3.16,.51,p),s.barrel(0,0,[[-.415,.5],[-.29,.87],[.044,1.362],[.32,1.61]],l,22),f.barrel(0,0,[[.32,1.61],[.202,1.45],[.043,1.156],[-.218,.511],[-.277,.025]],n,22,!0),o.tube(0,0,.433,.041,1.46,l),o.tube(0,0,1.058,.16,.25,p)});d(0,21.82,4,[-v,0,0],()=>{s.barrel(0,0,[[-3.31,1.42],[-2.58,1.88],[-2.06,1.916],[-1.74,1.91],[-1.53,1.34],[.76,1.31],[1.49,1.78],[2.37,1.56],[2.73,.947]],r,28,!0);for(let M=0;M<8;M++){o.tube(0,0,-1.52+M*.301,1.43+.066*(M%2),.127,M%3?n:l,22);const x=Z*M/8;d(1.57*Math.cos(x),1.57*Math.sin(x),-.21,[0,0,x],()=>{f.barrel(0,0,[[-.912,.095],[-.82,.268],[-.59,.355],[.69,.351],[.925,.151]],M%3?l:p,9,!0),o.tube(.322,0,0,.058,2.977,M%4?n:h,6)})}}),d(0,29.412,4,[-v,0,.104],()=>{s.barrel(0,0,[[-5.036,.85],[-4.659,.949],[-3.41,.945],[-3.095,1.374],[-2.28,1.73],[1.19,1.754],[1.81,1.19],[2.83,1.146],[3.28,1.529],[5.831,1.51],[6.519,.824]],p,24,!0);for(let M=0;M<12;M++){const x=Z*M/12;d(0,0,0,[0,0,x],()=>{const y=M%7===0?h:M%5?l:n;f.box(0,1.74,-.591,.887,.21,3.472,y),o.box(-.386,1.895,-.591,.044,.089,3.57,r),o.hose([[-.31,1.026,-3.66],[-.27,1.943,-2.314],[-.23,1.964,1.11],[-.299,1.257,2.17]],.065,n,5,7),o.tube(0,1.49,4.736,.12,2.68,M%2?r:p,6),M%3===0&&o.tube(0,1.411,6.13,.184,.61,n,10)})}for(const M of m){o.box(M*5.11,0,-2.53,8.62,.13,.126,l);for(let x=0;x<5;x++)i.box(M*(2.5+x*1.57),0,-2.47,1.53,.092,2.617,3622755,[.18,0,0]);o.tube(M*1.157,0,4.43,.199,1.06,n,10,[0,v,0])}o.tube(0,0,6.49,.762,.514,p,20),o.tube(0,0,6.71,.587,.21,b,16)});for(let M=0;M<22;M++){const x=3.31*(M-10.34),y=M%5?n:l;if(Math.abs(x)<4.9||M===3||M===19)continue;const g=-1.76-c(0,.26),A=c(-.53,.22);f.box(x,A,g,3.11,1.83,.489,y);for(let C=0;C<3;C++){const D=x-1.058+C*.989;o.box(D,A,g-.263,.864,1.53,.092,M%4&&C?y:r),(M+C)%4===0&&s.box(D,A-.41,g-.29,.668,.58,.166,p),o.hose([[D-.31,A-.71,g-.25],[D-.296,A+.225,g-.461],[D+.236,A+.272,g-.47],[D+.269,A-1.113,g-.137]],.037,C===1?h:l,5,6)}for(let C=0;C<3;C++){const D=-1.247-.179*C;o.beam([x-1.68,D,-1.755],[x+1.68,D,-1.755],.104,C%2?l:r,.104,6)}M%3===0&&(o.tube(x,-2.11,-1.86,.373,1.34,l,13,[v,0,0]),o.tube(x,-2.87,-1.86,.44,.314,r,13,[v,0,0]),o.tube(x,-3.28,-1.86,.032,1.389,p,6,[v,0,0]))}for(const[M,x,y]of[[6.912,-5.828,1.373],[-11.62,-5.92,1.197],[1.57,1.1,1.46]]){s.barrel(M,x,[[-3.23,.76*y],[-2.98,.98*y],[-1.711,y],[-1.13,.79*y],[1.179,.774*y],[2.16,1.071*y],[3.68,y]],l,22,!0);for(let g=0;g<4;g++)o.tube(M,x,-2.913+g*.415,y+.07,.142,g===2?p:n,22);o.tube(M,x,-3.231,.71*y,.093,r,22),o.tube(M,x,-3.302,.489*y,.084,b,22);for(let g=0;g<6;g++){const A=Z*g/6;o.tube(M+Math.sin(A)*y,x+Math.cos(A)*y,.311,.093,4.31,n,8)}}for(const M of m){const x=[9*M,-2.82,-1.81],y=[14*M,-5.52,-3.51],g=[15.01*M,-10.1,-1.88];o.beam(x,y,.33,l,.33,9),o.beam(y,g,.27,l,.27,9);for(const A of[x,y,g])o.tube(...A,.458,.79,r,12),o.tube(A[0],A[1],A[2]-.44,.366,.13,n,12);o.hose([x,[11*M,-4.37,-2.53],[14.21*M,-5.581,-3.49],[14.81*M,-8.29,-2.87],g],.072,h)}for(const M of m){const x=M<0?.74:.39;for(let g=0;g<10;g++){const A=M*(4.4+3.16*g),C=-2.9+.103*Math.cos(g*3.14);if(!(g===7&&M<0)){f.box(A,x,C,3.052,1.364,.57,ne(l,c(.78,1.06)),[0,.02*M,.011]);for(const D of m){const q=x+.64*D;o.box(A,q,C-.304,3.065,.062,.095,g%4?n:r),o.box(A+1.29*D,x,C-.313,.046,1.392,.068,l),o.box(A+.62*D,q+.107*D,C-.313,.46,.19,.133,p)}if(g%3!==1&&o.hose([[A-1.21,x-.6,C-.34],[A-.92,x-.94,C-.71],[A-.49,x-1.2,C-.49],[A+.13,x-1.51,C+.24]],.062,g%2?n:h,6,7),g%4===2){s.box(A,x+.29,C-.434,1.04,.64,.36,r);for(let D=0;D<6;D++)o.box(A-.4+.16*D,x+.29,C-.626,.039,.48,.09,l)}}}const y=M*(M<0?11.71:8.82);d(y,-.19,-3.29,[0,M*.13,-M*.091],()=>{for(const g of m){const A=1.53*g;o.box(0,A,.262,3.78,.136,.24,n),o.beam([g*1.82,-1.52,.31],[g*1.82,1.52,.31],.16,r);const C=-.474;d(g*.86,0,C,[v,0,0],()=>{f.barrel(0,0,[[-1.5,.19],[-1.361,.443],[-1.2,.614],[-.921,.704],[.948,.704],[1.23,.6],[1.403,.37],[1.47,.21]],g<0?l:n,18,!0);for(const D of m)o.tube(0,0,D*.84,.729,.129,r,18),o.tube(0,0,D*1.556,.24,.236,p,12),o.tube(0,0,D*1.711,.162,.132,h,10)}),o.hose([[g*.86,1.7,C],[g*.86,2.08,C-.1],[g*1.34,2.21,C+.08],[g*2.12,1.98,.17],[g*2.73,1.52,.78]],.089,l,7,8)}})}for(const M of m){for(const[x,y]of[13.9,21.4,31.4,48.2].entries())d(y*M,1.34,1.76,[0,0,0],()=>{const g=c(.061,.416),A=x===2?13024942:l;o.box(0,0,-.076,4.51,.22,.46,r);for(const D of m)o.beam([D*1.95,-1.69,-.22],[D*1.95,.58,.33],.129,n),o.tube(D*1.71,-.48,.613,.076,1.97,p,7,[v,0,0]),o.box(D*1.72,-1.28,.586,.34,.29,.348,A);f.box(-.47,-.48,g,1.77,1.39,.63,A,[.033,-.061,.024]),s.box(.99,-.6,.123,1.04,1.23,.719,r);const C=x===3?.38:.463;s.tube(.86,C,.176,.422,1.41,p,16,[0,v,0]);for(let D=0;D<4;D++){const q=.336+.331*D;o.tube(q,C,.176,.454,.068,D===2?h:n,14,[0,v,0]),o.tube(q,-.77,.486,.107,.27,D===0?b:l,8)}for(let D=0;D<2;D++){const q=.194*D;o.hose([[.331+q,-.77,.61],[.236+q,-1.16,.931],[-.59,-1.29-q,1.04],[-1.27,-1.37-q,.839],[-1.611,-1.62,.366],[-2.12,-1.52,-.229]],.067,D?p:l,6,9),o.hose([[.61+q,.68,.23],[.34,.86+q,.37],[-.57,.628+q,.719],[-1.811,.113,.623],[-2.37,-.633-q,.873],[-2.566,-1.29-q,-.28]],.062,D?h:n,6,9)}M===1&&x===0||x===3||d(-.487,.36,g+.21,[.278,-.169,.049],()=>{o.tube(0,0,0,.138,1.862,p,12,[0,v,0]),f.box(0,.572,.117,1.65,1.061,.087,A);for(const D of m)o.box(D*.671,.572,.04,.087,1.061,.083,n);o.tube(.13,1.084,.084,.062,1.813,h,9,[0,v,0])})});for(let x=0;x<3;x++){const y=[];for(let g=0;g<16;g++)y.push([M*(5+g*2.14),-1.61-x*.148-(g%3===0?0:.29+.18*Math.sin(g*.76)),1.637+.125*Math.sin(g*.71+x)]);o.hose(y,.089,x===2?r:x?l:p,6,36);for(let g=0;g<=5;g++)o.box((5+6.42*g)*M,-1.778,1.68,.177,.616,.271,n)}}const z=[[30,-.38,1.62],[32,-7.21,6.11],[36.7,-15.23,10.18],[31,-19.6,15.6],[27.25,-21.64,17.68],[25.55,-23.33,17.89]];for(let M=1;M<z.length;M++){const x=F(...z[M-1]),y=F(...z[M]),g=y.clone().sub(x),A=g.length();g.normalize();const C=new pe().setFromUnitVectors(F(0,0,1),g);d(...x.toArray(),C,()=>{o.tube(0,0,A*.5,.256,A,p,14),f.barrel(0,0,[[.25,.277],[.48,.359],[A-.45,.361],[A-.24,.278]],l,14);for(const D of[.085,.143,.78,.924])o.tube(0,0,D*A,.37,.071,D>.8?b:n,16);for(const D of[-.35,.35])o.hose([[D,0,.32],[D*1.5,.05,.78],[D*1.27,0,A*.5],[D*1.21,.18,A-.85],[D,.19,A-.25]],.054,r,6,9)}),d(...y.toArray(),[.18,M*.371,.11],()=>{f.tube(0,0,0,.649,.931,l,16);for(const D of m)o.tube(0,0,D*.48,.552,.137,r,16),o.tube(0,0,D*.568,.377,.092,p,16),o.tube(0,0,D*.627,.254,.031,h,12),f.box(.47,.07,.21*D,.634,.643,.393,l);o.hose([[.24,.43,.36],[.36,.75,.51],[-.42,.567,.72],[-.64,.18,.36]],.075,b,6,9)})}o.tube(25.52,-23.88,17.88,.571,.84,p,16,[1.571,0,0]),f.tube(25.52,-24.22,17.88,.482,.48,l,16,[1.571,0,0]);const S=F(.068,-.762,.644).normalize(),T=F(1,0,0).projectOnPlane(S).normalize(),R=new pe().setFromRotationMatrix(new ke().makeBasis(T.clone().cross(S),T,S));d(25,-27,16,R,()=>{const M=F(.128,.128,.128);for(const x of[o,f,i])x.m.scale(M);ol({place:d,film:f,cells:i},o)}),x4(d,u,o,f,s);for(const[M,x]of[[s,t.hull],[o,t.rail],[i,t.cells],[f,t.foil],[u,t.shields??t.hull]])M.mesh(a,x);return a}const W1=13947333,Kr=16250346,At=3158068,Tt=11119012,H1=14260298;function ba(e,t){const a=new ae(14),o=new ae(19.4),s=K0(a,o,e,t);function i(d,c,l,n,r,p=[0,0,0],h=!1,b=1){const m=r*.5,v=b>1?32:b?16:10;s(d,c,l,p,()=>{a.barrel(0,0,[[-m,.47*n],[-m+.19*n,.797*n],[-m+.62*n,n],[m-.64*n,n],[m-.21*n,.806*n],[m,.46*n]],(w,k)=>w===2?h?H1:Kr:k%3?Tt:W1,v,!0);for(const w of[-1,1]){const k=w*(m-.56*n);e.barrel(0,0,[[k-.069*n,n*1.012],[k+.069*n,1.012*n]],At,v),e.tube(0,0,w*m,n*.472,n*.224,Tt,v),e.tube(0,0,w*(m+.13*n),n*.379,.109*n,At,v)}if(b===2){const w=Math.sin(d*4.17+c*13.27+l*3.1),k=.196*w*m,z=(T,R,M)=>e.barrel(0,0,[[T-R,n*1.002],[T-R*.71,n*1.019],[T+R*.73,n*1.019],[T+R,n*1.002]],M,32);z(k,.022*n,Tt),z(k-.042*n,.009*n,At);const S=h?12158802:12500408;for(const[T,R]of[-1,1].entries()){const M=R*(m-n*.96);z(M,.04*n,At),z(M+R*.063*n,.019*n,S),e.tube(0,0,(m+.193*n)*R,.238*n,.025*n,H1,16),e.tube(0,0,(m+.224*n)*R,.149*n,.051*n,At,16)}for(let T=0;T<3;T++){const R=w*.23+T*Z/3-.19;s(0,0,0,[0,0,R],()=>{e.box(-n*.134,n*1.059,0,n*.028,n*.041,2*m-n*1.76,W1);for(const x of[-1,1]){const y=x*.061*n,g=m-.87*n;e.hose([[y,1.048*n,-g],[y,n*1.044,k],[y,n*1.053,g],[y+x*.058*n,1.007*n,m-.331*n],[y*2.51,.681*n,m-.047*n],[y*2.73,.355*n,m+.245*n],[y*1.35,.172*n,m+.213*n]],n*(x<0?.029:.019),x<0?Tt:H1,6,11),e.box(0,n*1.037,x*g,n*.373,.116*n,.135*n,Tt),e.box(.034*n,n*1.101,x*g,n*.179,.06*n,.078*n,At)}if(T===2==w<.4)return;const M=k-.39*n;e.box(.16*n,n*1.039,M,n*.363,n*.239,n*.46,At),a.box(.181*n,n*1.173,M,n*.342,n*.157,n*.391,S,[.06,.025,.073]);for(let x=0;x<3;x++)e.tube(.106*n+x*.079*n,1.253*n,M,.028*n,.046*n,x===0?H1:At,8,[Math.PI*.5,0,0])})}}if(b)for(let w=0;w<4;w++){const k=(w+.41)*Z/4;s(0,0,0,[0,0,k],()=>{e.box(0,.989*n,0,n*.061,n*.106,r-n*1.12,w===1?H1:Tt),e.box(.159*n,1.036*n,0,.067*n,.043*n,r-n*1.206,W1);for(const z of[-1,1])e.box(.132*n,1.006*n,z*m*.59,.226*n,.111*n,.077*n,At);w===1&&(e.box(0,n,0,n*.454,n*.22,n*.704,Tt),e.box(0,n*1.124,0,n*.337,n*.047,n*.51,At),t.box(0,n*1.171,-.1*n,.207*n,n*.043,.069*n,ne(16767417,1.63)))})}})}function f(d,c,l,n,r,p,h=!1){s(d,c,l,n,()=>{const b=r*.431;e.tube(0,0,0,.019*r,p*1.09,W1,8,[Math.PI/2,0,0]);const m=h?5:8;for(const w of[-1,1]){const k=w*r*.268;for(let z=0;z<m;z++){const S=p*((z+.5)/m-.5);(h?e:o).box(k,S,0,b,p/m-.005*p,r*.008,h?z===2?Tt:Kr:z%3?8469787:6634015),e.box(k,S-p/m*.5,0,b+.114*r,.009*r,.015*r,Tt)}for(const z of[-1,1])e.box(k+z*b*.5,0,0,r*.009,p,r*.017,W1)}const v=-.56*p;e.tube(0,v,0,r*.049,r*.16,Tt,8,[Math.PI/2,0,0])})}function u(d,c){a.mesh(d,c.foil||c.rail),o.mesh(d,c.cells||c.hull)}return{vessel:i,array:f,finish:u,place:s,film:a,cells:o}}const De=10263700,de=6843761,Ka=1514274,je=4343372,ct=2567734,bo=12762800,Gt=10763802,Sn=ne(8247807,4),ht=ne(16773589,4.6),Yo=ne(16744487,5),sa=ne(16722437,7.5);function bf(e,t,{position:a,rotation:o,scale:s=1,seed:i=92,detail:f=1}){const u=new Ce;u.position.set(...a),u.rotation.set(...o,"YXZ"),u.scale.setScalar(s),e.add(u);const d=new ae(66),c=new ae(42),l=new ae,n=new ae,r=ba(c,l),p=le(i),h=K0(d,c,l),b=()=>ne(De,p(.57,1.24)),m=()=>ne(de,p(.35,1.3)),v=(z,S,T,R,M,x,y)=>d.fair([[T-x/2,R/2,S,S+M,.16,z],[T+x/2,R/2,S,S+M,.16,z]],y);function w(z,S,T,R,M){c.box(z,S+R*.14*M,T,6,R*.28,6,de),c.box(z,S+R*.6*M,T,1.55,R*.797,1.6,De);for(let x=2;x<5;x++)c.box(z,S+M*x*R*.134,T,p(3,8),1.33,p(3,9),je);l.box(z,S+M*R,T,2.25,2.17,2.22,sa)}d.fair([[-1640,16,-16,14],[-1603,57,-30,22],[-1370,88,-36,34],[-981,107,-43,48],[-630,134,-55,59],[-358,153,-68,63],[-76,159,-68,63],[-12,120,-54,50]],ct),d.fair([[-1636,31,-8,22],[-1590,62,-6,36],[-1273,91,-6,49],[-780,128,-6,73],[-394,162,-6,82],[-114,169,-6,74],[-59,127,-14,69]],(z,S)=>S===0||S===4?je:De),d.fair([[-1580,34,-34,-18],[-1262,79,-52,-16],[-817,124,-76,-16],[-397,149,-92,-16],[-103,156,-85,-16],[-38,114,-56,-19]],de),d.fair([[-1344,22,-49,-34],[-704,68,-105,-49],[-402,87,-114,-41],[-264,76,-92,-50]],(z,S)=>S===6?je:de);const k=[[-1600,63,33],[-1438,81,41],[-1270,96,51],[-1115,108,55],[-985,119,64],[-841,129,70],[-677,142,80],[-515,155,86],[-375,169,90],[-238,174,84],[-104,172,82]];for(let z=1;z<k.length;z++){const[S,T,R]=k[z-1],[M,x,y]=k[z],g=M-S,A=(S+M)/2,C=(T+x)/2,D=(R+y)/2;d.fair([[S+3,T,-2,R,.25],[M-5,x,-2,y,.25]],(q,U)=>U===0||U===4?de:z%3?De:bo,.431,20,1),d.fair([[S+9,T*.96,-R,-22,.33],[M-7,x*.96,-y,-22,.33]],(q,U)=>U===6?de:z%3?De:de,.514,20,1);for(const q of[-1,1]){h(q*C,0,A,[0,q*Math.atan((x-T)/g),0],()=>{const U=z===8||z===3;for(let L=0;L<4;L++){let j=(L-1.5)*g*.25;if(c.box(3*q,D*.414,j,7,D*.51,g*.25-1.8,U&&L<2?Gt:b()),c.box(-.008*C*q,-D*.56-4,j,8,D*.31,g*.25-2.2,b()),c.box(6*q,8,j,6,10,g*.25-3,m()),c.box(7*q,17,j,3.3,4.5,g*.25-2,ct),L%2===0&&(c.box(8*q,19,j,4,3.4,g*.19,je),c.box(7*q,D*.41,j,8,10,9,de)),f)for(let N=0;N<9;N++){let B=j+p(-1,1)*g*.118;c.box(q*p(-5,1),p(-18,-6),B,p(5,17),p(2,9),p(2,12),m()),p()<.53&&l.box(q*9,p(-18,-7),B,1.2,1.2,p(1.3,4.8),p()>.5?ht:Yo)}for(let N=0;N<6;N++)p()>.19&&l.box(q*8.6,16.51,j+(N-2.5)*3.8,.66,1.28,p(.9,2.61),p()>.23?ht:Sn);L%2&&l.box(q*8.2,-25,j,1.43,1.38,16,Sn)}for(const L of[-1,1])c.box(-2*q,L*D*.47-4,S-A+4,23,D*.65,7,je),c.box(7*q,L*D*.47-4,S-A+4,6,D*.57,3,De);if(z%2===1){c.box(6*q,-11,0,19,19,68,je),c.box(15.7*q,-11,0,2,14.8,61,Ka),l.box(17*q,-4.1,0,1.67,1.23,61,ht),l.box(17*q,-17.6,0,1.67,.97,61,Yo);for(let L=-3;L<=3;L++)l.box(q*17,-14,L*7,.72,.79,1.23,ht);for(const L of[-1,1])c.box(16*q,-11,L*31,3,14,2.54,de)}l.box(q*8,5.2,g*.405,2.43,2.25,3.4,sa)});for(let U=0;U<(f?21:6);U++){let L=p(.07,.7)*C*q,j=A+p(-.47,.47)*g;c.box(L,D+p(-1,4),j,p(5,24),p(4,12),p(9,47),b()),c.box(L,-D-p(-2,4),j,p(4,18),p(3,16),p(13,58),m())}for(const U of[-1,1])for(let L=0;L<3;L++)c.box(q*(C*.49+L*6),U*(D+9),A,4,4,g-7,L%2?de:je);z%3===0&&w(q*C*.64,-D+1,A,p(24,58),-1)}}d.fair([[-1186,27,28,68],[-829,54,53,109],[-502,104,43,131],[-304,107,68,134],[-171,74,49,85]],de);for(let z=0;z<5;z++){const S=183-22*z,T=333-44*z,R=104+z*15;v(-15,R,-421,S,18,T,z%2?de:De);for(const M of[-1,1]){c.box(M*(S/2+1)-15,R+6,-421,4,6,T-16,Ka);for(let x=0;x<31;x++)p()<.85&&l.box(M*(S/2+3.15)-15,R+7,-421+(x-15)*((T-24)/31),.84,1.62,p(2,5),ht);for(let x=0;x<8;x++)c.box(M*S*.44-15,R+14,-421+p(-.42,.42)*T,19,p(5,19),p(12,45),m())}}v(-18,174,-414,106,19,81,de),v(-18,192,-414,128,7,92,bo),l.box(-18,190,-372,109,2.56,1.1,ht);for(let z=0;z<16;z++)w(p(-67,30),196,p(-444,-381),p(12,65),1);for(let z=0;z<13;z++)w(p(-31,31),94,-615-z*34,p(23,55),1);for(let z=0;z<12;z++){const S=-701-z*54;c.box(0,59,S,18,53,38,z===5?Gt:de)}d.fair([[-214,159,-81,72],[-123,164,-94,81],[-37,150,-82,79],[-16,125,-66,62]],je,.537,24,2),d.fair([[-87,49,17,72],[-37,59,8,79],[-15,42,21,73]],de,.606,20,2),c.box(0,58,-13.6,79,24,3,de);for(const z of[-1,1])for(let S=0;S<3;S++)c.hose([[z*(17+S*6),67,-114],[z*(31+S*6),82,-75],[z*(42+S*5),73,-27],[z*(62+S*5),51,-13],[z*(61+S*4),26,-24]],1.92,S===1?bo:ct,7,10),c.box(z*(39+S*3),37,-14,4.1,9,4,De);for(let z=0;z<13;z++){let S=z*5-30;c.box(S,-57,-12,3.4,17,10,ct),z%3!==0&&l.box(S,-51,-6.8,1.52,1.48,1.6,ht)}for(const z of[-1,1]){for(let S=0;S<31;S++){let T=z*p(5,146);c.box(T,p(-81,-70),-26,p(3,11),p(2,16),p(6,38),m()),S%3===0&&l.box(T,-74,-4,2.63,1.12,1.33,Yo)}for(let S=0;S<7;S++){let T=z*(116+6*S);c.beam([T,-76,-104],[T,-23,-25],3.13,S%3===0?bo:de,5,7),c.box(T,-7,-21,3.6,36,7.21,S%4?ct:Gr(S))}}for(const z of[-1,1]){for(let T=0;T<3;T++){const R=z*(T<2?91:30),M=T===0?37:T===1?-41:-4,x=T===0?37:T===1?32:25;h(R,M,T===2?-11:T===1?9:0,[0,0,0],()=>{c.barrel(0,0,[[-127,x*1.3],[-47,x*1.28],[-28,x*1.18],[-19,x*.99],[6,x],[12,x*.85],[13,x*.704],[-4,x*.597]],(y,g)=>y===1||y===4?De:g%4?je:Gr(g),24,!1),Xa(n,R,M,T===2?1:T===1?21:12,x*.718,T===2?13:19,!1,T===1?.52:T===0?.76:.31);for(let y=0;y<4;y++){let g=-23+6.2*y;c.barrel(0,0,[[g,x*1.03],[g+1,x*1.064],[g+2.4,x*1.067]],y===0?De:y===1?ct:de,22)}c.barrel(0,0,[[11,x*.709],[14,x*.787],[12,x*.842]],(y,g)=>g%3?je:de,48,!1),c.barrel(0,0,[[11,x*.711],[14.2,x*.736],[15.1,x*.802]],ct,48),c.barrel(0,0,[[5,x*.699],[8.89,x*.713],[9.84,x*.729]],De,48);for(let y=0;y<12;y++){const g=Z*(y+.44)/12;h(0,0,0,[0,0,g],()=>{if(c.box(.827*x,0,11.6,3.7,.178*x,5.27,y%3?je:de,[0,-.217,0]),c.box(.821*x,0,14.11,1.93,.121*x,1.32,y%5?de:De),T===2)return;const A=x*1.12;c.box(A,0,-19.88,5.86,7.11,6.87,je),c.tube(A,0,-8.31,1.19,19.77,De,8),y%2===0&&c.hose([[x*.98,0,4],[x*1.148,0,-7],[A+3.7,.2,-22],[A+7.4,1.1,-42],[A+4.7,6.76,-57]],1.39,y%3?de:Gt,6,8)})}for(let y=0;y<24;y++){const g=y*Z/24;c.box(Math.cos(g)*x,Math.sin(g)*x,-5,3.54,4.1,21,y%3===0?De:de,[0,0,g]),y%2===0&&c.beam([Math.cos(g)*x,Math.sin(g)*x,3],[Math.cos(g)*x*.795,Math.sin(g)*x*.795,13],2.3,je,2.61,6)}})}const S=152*z;for(const T of[-1,1]){const R=T===1?46:-48;d.fair([[-718,8,R*.52-7,R*.52+10,0,S*.84],[-525,24,R-19,R+18,0,S*.97],[-418,36,R-32,R+27,0,S],[-238,43,R-36,R+39,0,S*1.036],[-165,45,R-31,R+34,0,S],[-74,34,R-29,R+25,0,S*.963],[-30,23,R-18,R+17,0,S*.934]],(x,y)=>x===3&&y===2?Gt:y===0||y===4?de:x===5?je:De,.798,20,2);for(let x=0;x<8;x++){const y=-481+x*52.2,g=35+11*Math.sin(.14+.445*x),A=(152+4*Math.sin(x*.46))*z;c.barrel(A,R,[[y,g*.95,g*.763],[y+4,g*1.016,g*.851],[y+8,g*1.016,g*.851],[y+10,g*.941,g*.755]],x===4?Gt:x%3?je:bo,16),c.box(z*(g+149),R+T*3,y+4,7,18,7,x%2?ct:de),x%2&&l.box(z*(g+153),R+T*3,y+4,1.8,1.7,3.17,ht)}for(let x=0;x<3;x++){const y=T*(x*3+9);c.hose([[z*137,R,-567],[z*186,R+y,-416],[z*198,R+y,-254],[z*188,R+y,-112],[z*152,R+y,-45]],1.37,x===2?Gt:De,6,13)}c.barrel(142*z,R,[[-75,19],[-32,20],[-19,18],[-9,16],[-7,13]],je,18,!0),c.tube(142*z,R,-6,12.3,3,Ka,18),c.barrel(142*z,R,[[-5.1,8.34],[-1.4,9.22],[-.78,8.78],[-.86,6.51],[-4.3,6.3]],de,24),l.tube(142*z,R,-3.64,5.64,1.29,ne(16762524,2.04),24);for(let x=-2;x<=2;x++)c.box(142*z,R+x*2.127,-1.17,13,.781,1.79,je,[.434,0,0]);const M=[[158,-499],[183,-408],[193,-310],[199,-236],[190,-165],[176,-98],[162,-47]];for(let x=1;x<M.length;x++){const[y,g]=M[x],[A,C]=M[x-1],D=R+T*23.7;for(let q=0;q<2;q++)c.beam([(A+q*2.37)*z,D+q*T*2.9,C],[(y+q*2.37)*z,D+q*T*2.9,g],q?.89:1.48,q?bo:de);c.beam([(y-13)*z,D-3*T,g],[(y+4)*z,D+3*T,g],3.76,de),c.box((y+2.9)*z,D,g,4.97,8.37,6.84,x%2?ct:de);for(let q=0;q<3;q++)c.box((y+5.7)*z,D-2.14+2.14*q,g,1.3,.78,5.9,De)}}for(let T=0;T<9;T++){const R=-497+T*46;c.box(161*z,0,R,38,17,41,ct),c.beam([174*z,-36,R-16],[202*z,28,R+11],6,de,7),c.beam([181*z,31,R-18],[202*z,-26,R+12],3,De,4),T%2===0&&l.box(181*z,0,R,3,1.87,23,Yo);for(let M=0;M<4;M++)c.box(183*z,-6+M*3,R-13,4,1.3,7,de)}r.vessel(184*z,0,-217,10.33,246,[0,0,0],!0,2),r.vessel(169*z,0,-67,13.29,98,[0,0,0],!1,2);for(let T=0;T<5;T++){const R=-1186+T*152,M=z*(106+T*10.7);r.vessel(M,33+T*5,R,10+T*1.27,114,[0,z*.105,0],T===2,T%2),r.vessel(M-z*14,-48-T*6,R+18,10,121,[0,z*.1,0],!1,0)}}if(f){const z=Nt(512,192,(S,T,R)=>{S.font="bold 153px Helvetica Neue, Arial",S.fillStyle="white",S.fillText("A  61",4,151);for(let M=0;M<3;M++)S.fillRect(T-112+M*24,44,14,108);S.clearRect(0,94,512,4)});ai(u,t,[0,58,-11.96],[73,0,0],[0,26,0],z,bo)}return n.mesh(u,t.arc||t.lights,!1),r.finish(u,t),d.mesh(u,t.hull),c.mesh(u,t.rail),l.mesh(u,t.lights,!1),u}function Gr(e){return e%3===0?2435376:5789528}function gf(e,t,a,o,s=1,i=65){const f=new Ce;e.add(f),f.position.set(...a),f.rotation.set(...o,"YXZ"),f.scale.setScalar(s);const u=new ae(76),d=new ae(48),c=new ae,l=new ae,n=le(i),r=ba(d,c),p=K0(u,d,c,r.film,r.cells),h=()=>ne(de,n(.46,1.32));u.fair([[-487,37,-24,11],[-342,53,-55,51],[-122,72,-66,57],[222,106,-81,75],[477,89,-54,49],[535,62,-34,27]],je),u.fair([[-341,37,-55,-33],[-92,43,-81,-41],[56,52,-111,-49],[169,58,-121,-68],[319,79,-70,-45]],de),u.fair([[-521,20,3,36],[-131,55,24,63],[140,73,45,93],[334,65,36,88],[471,52,39,55]],De);for(const b of[-1,1]){u.fair([[-737,11,-6,7,.23,24*b],[-675,23,-19,22,.3,34*b],[-448,33,-43,41,.47,39*b],[-287,43,-47,51,.39,56*b],[-182,36,-23,16,.2,58*b]],(v,w)=>w%2?De:de);for(let v=0;v<7;v++){let w=-666+v*45,k=b*(57+v*4);d.box(k,0,w,6,16,42,je);for(let z=0;z<14;z++)n()<.56&&c.box(k+b*4,n(-5,4),w+3*z-20,1.8,1.8,n(1,3),n()<.6?Yo:ht);d.box(k-b*3,14,w,7,8,43,v===3?Gt:de)}d.tube(b*28,-1,-750,1.42,137,De,8),d.tube(b*41,-4,-711,3.16,96,ct,8);const m=[[-378,69,32],[-281,91,43],[-232,98,55],[-79,113,67],[94,146,77],[164,161,82],[304,165,87],[379,141,72],[458,113,51]];for(let v=1;v<m.length;v++){const[w,k,z]=m[v-1],[S,T,R]=m[v],M=(w+S)/2,x=(k+T)/2,y=(z+R)/2,g=S-w;for(const A of[-1,1])u.fair([[w+2,k*.323,A<0?-z:8,A<0?-8:z,.27,k*.677*b],[S-2,T*.323,A<0?-R:10,A<0?-8:R,.28,T*.677*b]],(C,D)=>D===0||D===4?je:v===2?Gt:D%2?De:de,.708,16,1);p(b*x,0,M,[0,b*Math.atan((T-k)/g),0],()=>{d.box(-6*b,0,0,15,22,g+5,Ka),d.box(1*b,-9,0,4,4,g,de);for(let A=0;A<Math.floor(g/3);A++)n()<.65&&c.box(2*b,n(-4,5),A*3-g/2,1.6,1.94,n(1.2,3.1),n()<.35?Yo:ht);for(let A=0;A<13;A++){let C=n(-39,-12)*b,D=n(.84,1.06)*y,q=n(-.46,.46)*g;d.box(C,D,q,n(4,14),n(6,19),n(6,32),h()),d.box(C,-D,q,n(4,16),n(2,13),n(6,32),h())}for(let A=0;A<4;A++){let C=(A-1.5)*g*.25;d.box(2*b,y*.39,C,9,n(9,25),g*.237,h()),d.box(2*b,-y*.42,C,8,n(7,15),g*.228,h()),n()<.42&&c.box(6.6*b,.38*y,C,1.4,2,g*.19,Sn)}v%2&&c.box(5*b,-22,0,4.5,3.1,4.1,sa)})}p(b*117,-4,348,[0,0,0],()=>{u.fair([[-253,18,-10,24],[-164,44,-35,48],[-87,52,-51,61],[102,53,-44,47],[168,36,-41,32]],(v,w)=>v===1?De:w%2?de:je);for(let v=0;v<6;v++){const w=-102+v*41,k=3+Math.sin(v*.48)*3;d.barrel(0,k,[[w-19,49,45],[w-14,56,51],[w+13,56,51],[w+17,49,45]],v===2?Gt:v%4?De:bo,18)}d.barrel(0,0,[[130,44],[179,43],[196,51],[226,48],[231,38],[226,33],[182,31]],je,24),Xa(l,b*117,-4,578,36,36,!1,.82),r.vessel(b*44,30,-10,13,213,[0,0,0],!1),r.vessel(b*44,-23,-31,15,177,[0,0,0],!0);for(let v=0;v<14;v++)d.tube(39*Math.cos(v*.449),39*Math.sin(v*.449),151,6.2,96,h(),8)});for(let v=0;v<21;v++){const w=b*n(7,68),k=n(-323,397),z=n(56,88);d.box(w,z,k,n(4,19),n(7,26),n(10,54),h()),d.box(w,-z,k,n(2,15),n(6,17),n(7,38),h())}for(const v of[103,205,290,370,403,-120]){const w=n(49,97);d.box(36*b,-82-w*.48,v,2.8,w,3.2,je),c.box(36*b,-82-w,v,2.8,2.9,3.1,sa)}u.tube(b*35,3,493,37,98,je,12),Xa(l,b*35,3,565,31,20,!1,.4)}for(let b=0;b<7;b++){const m=169+b*11,v=359-b*46,w=96+b*12,k=72-b*7.5;u.fair([[m-v*.63,k*.37,w-11,w+2],[m-v*.4,k,w-12,w+8],[m+v*.41,k,w-11,w+8],[m+v*.52,k*.45,w-10,w+3]],b%2?je:De,.512,12,1);for(const z of[-1,1])for(let S=0;S<v/6;S++)n()<.52&&c.box(z*(73-b*7.5),97+b*12,m-v/2+S*6,1.31,1.84,n(1.8,4),b%3===0?Yo:ht)}u.box(0,182,234,108,14,70,de),u.box(0,195,236,120,11,63,De);for(let b=0;b<23;b++){let m=n(-36,36),v=n(15,91),w=n(214,267);d.box(m,199+v*.5,w,n(1.1,4.79),v,n(1,6),de),b%5===0&&c.box(m,199+v,w,3,3,3,sa)}for(const b of[-1,1]){u.fair([[-564,7,-34,-24,0,b*21],[-295,18,-72,-31,0,b*69],[-83,26,-97,-50,0,b*85],[91,19,-110,-46,0,b*96],[254,11,-82,-61,0,b*102]],De,.74,16);for(let m=0;m<5;m++){const v=-198+83*m;r.vessel(b*(72+m*7),52+m*10,v,10.41,77,[0,b*.061,0],m===1,0),d.beam([b*67,69,v],[b*(87+m*8),70+m*9,v],6.3,de)}d.hose([[b*81,-75,76],[b*131,-104,204],[b*154,-78,328],[b*141,-53,386]],4.17,de,7,16)}return l.mesh(f,t.arc||t.lights,!1),r.finish(f,t),u.mesh(f,t.hull),d.mesh(f,t.rail),c.mesh(f,t.lights,!1),f}function yf(e){const t=new Ce,a=new ae(69),o=new ae,s=le(3491),i=2303275,f=4343627,u=8882310,d=12368041,c=9913643,l=ne(16723205,2.8),n=ne(10608895,4.7),r=ne(16761972,4),p=ba(a,o);for(const h of[-1,1]){a.box(h*112,0,0,57,133,2231,f);for(const b of[-1,1])a.box(h*156,b*58,0,13,13,2241,u),a.box(h*77,b*58,0,13,13,2241,u);for(let b=0;b<23;b++){const m=b*96-1056;a.box(h*116,0,m,113,159,35,b%3===0?c:f),a.box(h*160,0,m,33,61,65,i),o.box(h*177,0,m,3.4,5,46,b%5?n:r),a.beam([h*157,-58,m],[h*157,58,m+79],9,f,12);for(let v=0;v<8;v++)a.box(s(59,166)*h,80,s(-41,42)+m,s(5,22),s(6,49),s(22,46),b%4?u:f);if(b%3===0){const v=176+59*Math.sin(b*1.4+h),w=-68-v*.5,k=[0,9,18].includes(b)?2:b===6||b===15?1:3;a.beam([h*128,-39,m],[h*143,-57-v,m],11,f,18),a.beam([h*121,-63,m-71],[h*144,w-31,m],8,u);for(let z=0;z<k;z++){const S=h*(122+z*43),T=v-21*z;p.vessel(S,w+8*z,m,21.5,T,[Math.PI*.5,0,0],b%4===0&&z===0,0),a.tube(S,w+8*z-T/2-4,m,9,9,u,10,[Math.PI*.5,0,0]),z===0&&o.box(S,w-T/2-9,m,4.1,2.7,3.6,l),a.box(S,w+39,m,45,9,42,f),a.box(S,w-34,m,45,5.5,43,b===0?c:u)}if(b===0||b===9||b===18){const z=b===9?-1:1;p.array(h*146,-v-267,m+51*z,[.15,h*.471,3.22],187,309,b===9),a.beam([h*142,-v-27,m],[h*146,-v-108,m+51*z],10,d)}}(b===3||b===15||b===21)&&(p.vessel(197*h,47,m,29,212,[0,0,0],!1,1),a.beam([161*h,22,m],[202*h,48,m],12,u),a.hose([[165*h,51,m+46],[219*h,98,m+29],[236*h,61,m-46],[182*h,19,m-135]],4.61,f,6,11))}for(let b=0;b<4;b++){const m=-876+b*579;a.box(h*104,249,m,66,463,85,f),p.vessel(104*h,328,m-69,37,266,[1.571,0,0],b===1,0),p.vessel(h*151,150,m+43,23.4,174,[1.57,0,0],!1,0);for(const v of[-1,1]){const w=b%2===0?1:-1;(h===w||v>0)&&p.array(h*(321+v*89),344,m+49,[.87,.245*h,.175*h],142,185,b%2===0),a.beam([h*105,399,m],[h*218,266,m+v*17],8,f,11)}for(let v=0;v<11;v++)a.box(h*96,99+34*v,m,91,22,103,v%3?u:f),o.box(h*143,106+34*v,m,3,3,67,v%3?r:l);for(let v=0;v<8;v++){const w=s(34,177),k=h*s(83,142),z=m+s(-32,32);a.box(k,470+w/2,z,s(2,8),w,4,f),v%3===0&&o.box(k,470+w,z,4,4,4,l)}a.beam([h*139,88,m],[h*414,281,m],33,f),a.box(h*312,264,m,342,26,69,u);for(let v=0;v<5;v++){const w=h*(174+v*69);a.box(w,254,m,58,48,63,v%3?f:c),v%3&&o.box(w,226,m,25,3,18,v%2?r:n);for(const k of[-1,1])a.beam([h*129,436,m+k*21],[w,277,m+k*23],3,u)}}}a.box(0,0,0,179,89,2204,i);for(let h=0;h<4;h++){let b=h*554-864;a.box(0,212,b,89,77,245,f);for(let m=0;m<14;m++){const v=m*Z/14;a.tube(Math.sin(v)*62,219+Math.cos(v)*62,b,14,312,ne(d,s(.3,1)),8)}}return p.finish(t,e),a.mesh(t,e.hull),o.mesh(t,e.lights,!1),t}function wf(e,t,a,o){const s=yf(t);function i(f,u,d,c=1){const l=f.clone();return l.position.set(...u),l.rotation.set(...d,"YXZ"),l.scale.setScalar(c),e.add(l),l}i(s,[5960,1574,-5340],[.156,-.267,-.39]),i(a,[5677,1817,-5437],[.156,-.267,-.39],.62),i(a,[574,2509,-6961],[-.082,-1.45,-.14],.89),i(s,[788,683,1900],[-.034,.906,.242],.84),i(o,[-366,814,2553],[-.055,-2.285,.219],.73),i(a,[-2552,-572,269],[.045,.47,-.224],.93),i(s,[-2301,-1160,-974],[-.031,.219,-.42],.74)}const Lt=1579809,Fe=3158841,be=7369589,a0=10328977,yo=13222830,ve=5001559,B0=12876578,Zt=9978408,Ut=ne(16724228,6),Vt=ne(16766617,5),ca=ne(9887487,6),a1=ne(16743195,4);function Mf(e,t){const a=new Ce;a.position.set(-1024,69,-1256),a.rotation.set(.08,-.12,-.13,"YXZ"),e.add(a);const o=new ae(51),s=new ae(28),i=new ae,f=K0(o,s,i),u=le(443),d=le(217);for(const c of[-223,302]){o.box(0,c,-74,158,92,2466,Fe);for(let l=0;l<39;l++){const n=1023-l*60;o.box(64,c,n,67,105,56,l%5?be:Zt);for(let r=0;r<3;r++)s.box(93,c-32+r*26,n,23,9,47,ve);i.box(106,c,n,2.85,3.3,39,l%4?Vt:Ut)}}for(let c=0;c<6;c++){const l=804-c*381;f(0,0,l,[0,0,0],()=>{o.box(0,76,0,114,881,173,ve);for(let n=0;n<42;n++){const r=d(-241,465);s.box(d(41,62),r,d(-64,67),d(5,31),d(13,68),d(6,64),ne(ve,d(.46,1.37)))}for(let n=0;n<6;n++)s.box(62,44,63-n*24,9,746,9,n%4?be:B0),s.box(-32+n*13,44,87,8,708,10,ve);for(let n=0;n<11;n++){const r=61*n-261;s.box(30,r,0,94,22,190,Fe),s.box(15,r,94,57,9,9,be);for(let p=0;p<7;p++)i.box(p*7-2,r,99,3,1.36,2,p%3?Vt:ca);i.box(77,r,0,3.5,2.76,61,n%4?Vt:a1)}for(const n of[-1,1]){const r=n===-1?-278:498,p=u(409,631);for(const h of[-1,1]){const b=p+(h<0?-18:0);s.box(b/2,r-38,h*39,b,15,15,be),s.box(b/2,r+38,h*39,b,14,14,a0);for(let m=0;m<12;m++){const v=m*b/12,w=v+b/12,k=m%2?1:-1;s.beam([v,r+36*k,h*39],[w,r-36*k,h*39],4.2,ve),m%2===0&&s.box(w,r,h*39,6,73,6,be)}s.beam([20,r-n*146,h*36],[240,r,h*36],26,ve,37)}o.box(p*.48,r,0,p,32,49,Fe);for(let h=0;h<13;h++){const b=(h+.5)*p/13;s.box(b,r+n*32,0,p/13-1.71,27,88,h%5===2?B0:ve),i.box(b,r-n*46,0,9,3.4,44,h%5===3?a1:ca),s.box(b,r-n*44,0,29,5,83,be)}f(p,r,0,[0,0,0],()=>{o.hull([[-59,18,-28,28,.33,-7],[-44,38,-52,53,.293,-9],[42,38,-52,53,.28,-9],[57,26,-41,44,.33,-7]],(b,m)=>m===-1?ve:m===2||m===6?Fe:b%2?Zt:be);const h=45+c%3*16;s.box(3,-n*h,0,31,75,63,Fe);for(let b=0;b<6;b++)s.box(9,-n*(h+27),b*10-25,29,9,8,be),s.box(19,-n*h,b*9-24,4,42,4,b%3?ve:B0);s.box(9,-n*(h+39),0,37,14,74,ve);for(const b of[-1,1]){i.box(23,-n*(h+43),b*36,4.3,4,4,Ut);for(let m=0;m<3;m++)s.box(-19+m*13,n*3,b*54,9,68,12,m%2?be:Fe),s.box(-19+m*13,n*12,b*61,7,18,3,ve),i.box(-19+m*13,n*16,b*62.5,4,.98,2,Vt);s.box(-12,-n*28,60*b,47,12,9,be),s.box(-12,-n*28,65*b,45,8,3,Lt);for(let m=0;m<12;m++)(m+c)%5&&i.box(m*3.29-30,-28*n,67*b,2.43,1.55,1.5,m%4?Vt:a1);for(let m=0;m<3;m++)s.box(27,n*(16*m-14),b*28,13,9,18,Fe),s.box(34,n*(16*m-14),b*28,4,5,13,be)}s.box(29,0,0,5,56,37,Lt);for(let b=0;b<9;b++)s.box(32,-24+b*6,0,6,3,36,ve,[0,0,.35]);s.box(-27,n*56,0,28,17,48,be),s.box(-28,n*70,0,8,31,25,ve),s.box(-29,n*84,3,2,53,2,a0),i.box(-29,n*111,3,2.82,3,2.51,Ut)});for(let h=0;h<4;h++){const b=u(36,198),m=u(329,552);s.beam([0,r+n*u(127,182),h*17-24],[b+m*.34,r,h*17-24],2.2,ve)}}})}return o.mesh(a,t.hull),s.mesh(a,t.rail),i.mesh(a,t.lights,!1),a}function kf(e,t){const a=new Ce;a.position.set(-376,-32,-429),a.rotation.set(.09,.326,.193,"YXZ"),e.add(a);const o=new ae(27),s=new ae(24),i=new ae,f=le(174),u=K0(o,s,i),d=ba(s,i);o.box(0,0,0,89,692,89,Lt);for(let l=0;l<9;l++){const n=-287+l*68;o.box(-17,n,5,92,65,99,l%3===2?ve:be),o.box(36,n,-24,33,58,82,l===3||l===6?B0:ve),o.box(24,n,42,26,63,37,l%4?Fe:Zt);for(let r=0;r<7;r++)s.box(30,n+4*r-15,60,12,1.8,6,be),r===2&&i.box(32,n+4*r-15,63.31,5,.81,1,Vt);for(let r=0;r<19;r++)s.box(46+f(-2,7),n+f(-27,27),f(-58,39),f(4,17),f(3,11),f(4,26),ne(ve,f(.43,1.66)));s.box(61,n-9,-27,8,48,56,Lt);for(let r=0;r<11;r++)s.box(66,n-26+r*3.8,-27,5,2.45,54,be,[0,0,.39]);s.box(57,n+22,-12,23,11,83,l%3===0?B0:ve),s.box(68.6,n+22,-15,.71,5,62,Lt);for(let r=0;r<13;r++)f()>.17&&i.box(69,n+22,-43+r*4.46,.94,1.53,f(.82,3.83),r%6?Vt:a1);for(const r of[43,50,55]){s.tube(r,n,34-(r-43)*.63,2.11,70,r===43?B0:be,9,[Math.PI/2,0,0]);for(const p of[-1,1])s.tube(r,n+29*p,34-(r-43)*.63,2.8,3,Lt,8,[Math.PI/2,0,0])}for(let r=0;r<12;r++){const p=f(-41,3),h=f(3,19);s.box(p,n+f(-30,30),f(53,57),h,f(5,21),5,f()>.5?ve:be)}s.box(16,n-31,58,96,5.1,7.4,Fe),s.box(44,n-31,60,26,3.2,8,Lt),i.box(44,n-31,64.21,18,1.43,.92,ca),i.box(66,n-30,27,2.1,2,2,Ut)}o.box(24,-14,63,58,101,9.8,ve),o.box(26,-15,68,50,91,2.2,Fe),o.box(47,-15,69,4,91,1.4,B0);for(let l=0;l<9;l++)s.box(47,-54+9*l,70,4.4,1.6,.36,Lt,[0,0,.47]);const c=Nt(512,768,l=>{l.fillStyle="white",l.font="bold 67px Arial",l.fillText("D O C K",21,103),l.font="900 422px Helvetica Neue, Arial",l.fillText("03",0,487,482),l.clearRect(2,307,490,12),l.fillRect(17,531,437,9),l.font="bold 32px monospace",l.fillText("M E R I D I A N",23,595);for(let n=0;n<12;n++)l.fillRect(20+n*18,672,8,38);for(let n=0;n<2200;n++)l.clearRect(f(0,512),f(0,768),f(.5,6),f(1,7))});ai(a,t,[21,-14,69.43],[43,0,0],[0,68,0],c,yo);for(const l of[-6,18]){for(const n of[74,87])s.box(n,0,l,2.5,627,3,ve);for(let n=-12;n<12;n++)s.beam([75,n*25,l],[88,n*25+26,l],1.66,a0),s.box(81,n*25,l,16,2.1,3,Fe),n%3===2&&i.box(88,n*25,l,1.4,1.52,1.27,Ut)}for(const l of[-159,147,255,-307])u(66,l,0,[0,0,-.11],()=>{o.box(24,0,0,51,41,79,ve),o.box(39,0,0,34,34,82,Fe);for(let n=0;n<7;n++)s.box(40,n*4-12,41,22,2.1,3,be);s.box(55,0,0,10,45,74,B0);for(let n=0;n<7;n++)s.box(60,n*5-15,0,3,3,70,Fe);for(const n of[-1,1])i.box(59,n*19,36,3.6,3,3.56,Ut)});u(126,250,44,[.42,.404,0],()=>{o.box(0,0,-2,24,34,6,Fe);for(let l=0;l<5;l++)for(let n=0;n<3;n++)s.tube(7*(n-1),6*(l-2),2,3,4,be,8),i.tube(7*(n-1),6*(l-2),4.3,2.31,.7,ne(12507903,18),12)});for(let l=0;l<6;l++){let n=f(54,76),r=f(13,36),p=f(42,97),h=f(127,223);for(let b=0;b<16;b++){const m=v=>[n+Math.sin(Math.PI*v/16)*p,h-v*19,r-4*Math.sin(v*.28)];s.beam(m(b),m(b+1),f(.41,1.05),Fe)}}for(const[l,n]of[-244,-165,-91,40,109,187,276].entries()){const r=l%2?42:72;for(const b of[-1,1])s.box(r,n+b*14,84,28.7,1.28,21,ve),s.beam([r-8,n+b*14,96],[r+7,n+b*14,97],.82,a0);s.beam([28,n-26,52],[r,n-19,87],3.7,be),s.beam([32,n+23,55],[r,n+26,83],3.5,ve);const p=[54,60,52,56,58,51,60][l];d.vessel(r,n,84,12.7,p,[1.571,0,0],l===2||l===5,2);const h=n+p*.5+6.54;s.box(r+4.3,h,78.7,36,1.24,21,Fe);for(let b=0;b<9;b++)s.box(r-11.7+b*3.98,h-.71,84.2,.61,1.23,17,be),b%2===0&&s.tube(r-11.7+b*3.98,h+2.6,90.8,.208,4.82,b===0?B0:yo,6,[1.571,0,0]);for(const b of[2.4,4.76])s.tube(r+4.3,h+b,90.8,.191,32.41,a0,6,[0,1.571,0]);s.hose([[r-18,h-9,74],[r-16,h-5,96],[r-11,h-.32,99.4],[r-4,h+1,93],[r+3,h+2,83]],.534,l%2?B0:Zt,6,10),l%3!==1&&(s.box(r+7.31,h+2.93,83.2,8.54,5.21,7.13,a0),s.box(r+6.97,h+3.45,86.9,6.81,2.2,.92,Fe),s.box(r+11.31,h+6.4,83.4,1.27,4.51,1.07,be),i.box(r+11.31,h+8.81,83.4,.921,.511,.92,l===0?Vt:Ut)),l%2===0&&d.vessel(r+14,n-8,88,7.7,34,[1.571,0,0],!1,0);for(let b=0;b<3;b++)s.hose([[r-9,n-24,87],[r+11,n-35,101+b*2],[r+24,n-23,87+b],[r+31,n+1,44+b],[53,n+8,26+b]],.68+b*.16,b===1?B0:Fe,6,10)}for(let l=0;l<3;l++)d.vessel(112,140+l*12,46,5,41,[0,1.571,0],l===1,0),d.vessel(108,-166+l*11,43,4.5,46,[0,1.571,0],!1,0);return pf(d,s,i),d.finish(a,t),o.mesh(a,t.hull),s.mesh(a,t.rail),i.mesh(a,t.lights,!1),a}function zf(e,t){const a=new Ce;e.add(a),a.position.set(1640,562,-2610),a.rotation.set(-.21,.072,-.227,"YXZ");const o=new ae(62),s=new ae(41),i=new ae,f=ba(s,i),u=K0(o,s,i,f.film,f.cells),d=le(9127),c=56,l=603,n=Z/c;for(let r=0;r<c;r++)u(0,0,0,[0,0,r*n],()=>{const p=r%7===0;for(const m of[-1,1]){o.box(0,l,m*42,69.2,44,42,ve),o.box(0,l+13,m*52,68.69,13,36,r%3===0?Zt:be),s.box(0,l+21,m*65,69,6,14,a0),s.box(0,l-16,m*63,66.2,6,9,Fe),s.box(0,l-22,m*40,65.4,14,42,r%7===2?B0:be),s.box(0,l-30,m*34,66,7,11,Lt),r%4!==0&&i.box(0,l-34,m*37,r%5===0?18:39,1.22,2.64,r%7?ne(13033196,3.3):a1);for(let v=0;v<11;v++)d()<.72&&i.box(v*5.66-28,l-16.6,68.1*m,d(2,4.8),1.67,2,d()<.53?Vt:ca)}for(let m=0;m<4;m++)s.beam([-34+m*17,l-6,-32],[-17+m*17,l+5,32],3,be),s.box(m*17-24,l+19,0,3,5,68,Fe);for(let m=0;m<11;m++){const v=d(-32,32),w=d(-68,68),k=d(6,35);s.box(v,l+18+k*.5,w,d(3,18),k,d(12,49),d()>.42?ve:be),m%4===0&&(s.box(v,l+19+k,w,3.6,27,4,Fe),i.box(v,l+34+k,w,2.41,2.46,2.5,Ut))}for(let m=0;m<4;m++){const v=d(-28,28);s.box(v,l+1,65,d(3,17),d(12,32),d(8,17),d()>.14?ve:a0)}const h=Math.floor(r/7),b=r%7;if(!p&&b!==[5,2,3,5,0,4,2,4][h]&&!(h===4&&b>3)){const m=h===1||h===6?97:86,v=b===1||b===6?58:64.1,w=b===1||b===6?19:32,k=[14012861,12040889,8619908,12830659,9475222][(h+b)%5];if(o.hull([[63,v*.494,l-w,l+42,.102],[m-9,v*.5,l-w+2,l+36,.146],[m,v*.469,l-w+7,l+32,.16]],k),s.box(0,l+10,m+.6,v*.98,4.8,2.7,ve),s.box(0,l+26,m+1,v*.92,6,2.26,b===3?B0:14606293),b===4||b===2){s.box(-6,l-4,m+1,31,14,3.01,Fe);for(let z=0;z<4;z++)s.box(-18+z*8.3,l-4,m+3.72,4.69,11,2.7,a0)}s.beam([-25,l+50,35],[-26,l+29,m],4.2,yo),s.beam([25,l+50,35],[26,l+29,m],4.2,yo)}if(p){o.box(0,l+8,0,57,116,162,ve),o.box(0,l-12,0,48,89,182,be),o.box(0,l+17,83,37,104,25,Zt);for(let v=0;v<8;v++)s.box(0,l+v*8,96,42,3,5,Fe);for(const v of[-1,1])s.beam([v*9,73,0],[v*15,l-38,0],10,ve,20),s.beam([v*8,101,107],[v*15,l-39,32],2.43,a0),s.beam([v*8,99,-115],[v*15,l-39,-36],3.18,be),s.box(v*17,l/2,0,5,452,8,yo);for(let v=0;v<16;v++)s.beam([v%2?12:-12,105+v*28,0],[v%2?-12:12,133+v*28,0],3,be),v%3===2&&i.box(0,105+v*28,10,4,4,4,a1);f.place(0,l,0,[0,0,0],()=>{if(r===7||r===35||r===42||r===0){const v=r===0||r===35,w=v?236:341,k=v?97:123,z=v?126:44,S=v?117:134,T=v?-.237:.073,R=v?-.711:.27;for(const M of[-1,1]){s.beam([0,0,z*.43],[M*201,S,z],8.4,a0,7),s.beam([0,S-6,z-44],[M*218,S,z],6.24,be),s.beam([0,S,z],[M*218,S,z],10,yo);const x=M*(v?145:179),y=w*.54,g=[x+Math.sin(R)*Math.sin(T)*y,S+Math.cos(T)*y,z+Math.cos(R)*Math.sin(T)*y];f.array(...g,[T,R+M*.05,0],k,w,v),s.tube(x,S,z,12,27,Fe,10,[0,Math.PI/2,0]),s.tube(x+M*9,S,z,13,5,a0,10,[0,Math.PI/2,0])}}f.vessel(0,69,44,19,99,[1.57,0,0],r%3===0,1),f.vessel(9,21,101,14,71,[1.57,0,0],!1,0);for(const v of[-1,1])s.beam([0,96,-12],[v*86,108,-2],6.4,a0,5),s.beam([0,46,0],[v*72,106,0],2.8,be),f.array(v*71,173,-4,[.49,v*.551,.01],46,115,r%3===0)});const m=r%14===0?1:-1;for(const[v,w]of[185,327,467].entries()){const k=m*(w*.105-5),z=[111,151,90][v];s.tube(0,w,k,18,z,v===1?9869713:12631732,12,[1.471*m,0,0]);for(const S of[-1,1])s.tube(0,w+S*z*.42,k+S*z*.042*m,19,4.4,ve,12,[1.471*m,0,0]);s.box(0,w,k+19*m,7,z*.66,8,v===1?Zt:a0,[.099*m,0,0])}s.box(0,l+87,0,31,99,82,a0),s.box(0,l+137,0,14,122,31,ve),s.box(0,l+188,0,3,156,4,a0),i.box(0,l+268,0,4,5,5,Ut)}else r%2===0&&(s.box(0,l,0,16,63,149,ve),i.box(0,l-22,76,4,3,6,a1))});o.barrel(0,0,[[-373,54],[-332,87],[-161,58],[-137,91],[-76,120],[82,117],[145,91],[173,61],[212,59],[249,31]],(r,p)=>r===2||r===7?Zt:p%3?ve:be,36,!0);for(let r=0;r<32;r++)u(0,0,0,[0,0,Z*r/32],()=>{s.box(0,118,0,16,12,130,r%5===0?Zt:ve),s.box(0,77,135,8,12,61,be),s.box(0,59,182,8,12,81,Lt),i.box(0,94,139,r%4===0?4:9,1.7,5,Vt),i.box(0,124,24,8,2.2,23,ca)});o.barrel(0,0,[[212,46],[225,62],[237,62],[246,47]],be,32,!0),s.tube(0,0,278,16,100,ve,16),s.tube(0,0,351,4,127,a0,12),i.tube(0,0,416,4.32,7,Ut,12);for(let r=0;r<12;r++)f.place(0,0,0,[0,0,r*Z/12],()=>{f.vessel(0,117,27,14,125,[0,0,0],r===1||r===4,0),f.vessel(0,72,172,10,66,[0,0,0],!1,0)});for(const[r,p]of[[.53,3],[1.89,2],[3.35,3],[5.73,1]])u(0,0,0,[0,0,r],()=>{for(let h=0;h<p;h++){const b=(h-.5*(p-1))*38;s.box(b,121,43,34,29,146,a0),s.box(b,122,126,33,31,54,h===0?yo:be),s.box(b,138,42,35,8,164,12238005),s.box(b,128,152,23,21,7,Fe),s.tube(b,128,159,8,13,a0,9),s.beam([b,81,197],[b,136,98],4,yo)}});return f.finish(a,t),o.mesh(a,t.hull),s.mesh(a,t.rail),i.mesh(a,t.lights,!1),a}function Sf(e,t){return{dock:Mf(e,t),tower:kf(e,t),wheel:zf(e,t)}}function Af(e){const t=new Ce,{dock:a,tower:o,wheel:s}=Sf(t,e),i=bf(t,e,{position:[-479,194,-850],rotation:[-.011,-.231,-.099]}),f=gf(t,e,[1845,-639,-2710],[.201,1.13,-.083],1.04);wf(t,e,f,i);const u=vf(t,e);return t.updateMatrixWorld(!0),t.traverse(d=>{d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1}),{station:t,dock:a,tower:o,wheel:s,docked:i,patrol:f,lab:u}}const Va=[[.016,1.846,-.011,.985,-4.143,21,4.355],[-.078,-1.81,.047,1.297,-3.515,21,1.9],[-1.201,3.141592653589793,0,1.153,-3.82,22,6.115],[-1.15,3.141592653589793,.035,1.132,-3.737,21,3.7],[.019,3.015,.182,1.393,-3.093,.707,.979],[-.043,3.257,-.037,1.475,-3.126,.676,.429]],Tf=Vl.clone().invert(),o0=new E1(0,0,0,"YXZ"),lt=new pe,K1=new pe,Js=F(),Rt=F(),No=F(),Ia=F(),Rf=F(0,1.46,-3.15),Qr=F(.176,.266,.508).add(Ro),G1=F(),en=new pe,Xr=new ke,Cf=F(0,1,0),b1=e=>e*e*(3-2*e);function Pf(e,t,a,o,s){const i=new pe,f=F(),u=F(),d=new pe;let c=!1,l=0,n=0,r=-1,p=0,h=0;const b=()=>{l=n=0,c=!1,r=-1,p=0};let m=!1,v=-1,w=!1,k=0,z=!1,S=0,T=0,R=1;const M=()=>a.battle?-.061+.082*se.smoothstep(a.altitude,6500,23e3):-.136;function x(){b(),v=-1,w=!1,k=0,z=!!a.lens,z&&(m=!1),a.departed?i.copy(a.orientation).multiply(lt.setFromEuler(o0.set(M(),0,0))):i.identity(),T=Number(a.departed),R=o.zoom=1,o.pitch=o.yaw=0,S=Number(m)}function y(){if(r>=0||c){c=!1,r=-1,o.pitch=o.yaw=0,o.zoom=1;return}v=-1,w=!1,z&&(S=1,a.lifting=!0),z=!1,m=!m,o.pitch=o.yaw=0,o.zoom=1}function g(A,C){o.inspection=!m&&!z,o.minZoom=v>=0?.42:void 0;const{position:D,orientation:q,velocity:U,boost:L,jolt:j,spin:N,kick:B,vector:P}=a,V=U.length(),E=92e-5+j*.024+L*.0027+.013*B+.009*a.heat,I=(Math.sin(C*.46)+Math.sin(C*.96)*.4)*.0065;t.position.copy(D),t.quaternion.copy(q),o0.set(I*.59,Math.cos(.61*C)*.003,I*1.47+N.y*.128-P.x*.047),t.quaternion.multiply(lt.setFromEuler(o0)),S=_e(S+A*(m?1:-1)*1.32,0,1),T+=((a.departed?1:0)-T)*O0(2.95,A),k=_e(k+A*(w?S<.21?.93:0:-1.41),0,1);const O=b1(k),$=w?se.lerp(1,o.zoom,se.smoothstep(k,.244,1)):o.zoom;R+=($-R)*O0(9,A);const K=b1(S);if(o0.set(M()+.029*B,0,-N.y*.074),lt.setFromEuler(o0).slerp(Tf,1-T).premultiply(q),a.bank){const ee=a.battle?Math.sin(a.bank):a.bank;lt.multiply(d.setFromAxisAngle(No.set(0,0,1),-ee*(.59-.3*b1(S))))}i.slerp(lt,O0(a.battle?13:9,A)),e.quaternion.copy(i),O>0&&(o0.set(-.146,-1.73,0),e.quaternion.slerp(lt.setFromEuler(o0).premultiply(t.quaternion),O)),o0.set(o.pitch,o.yaw,0),e.quaternion.multiply(lt.setFromEuler(o0));const Y=Math.max(1,1.18/e.aspect),Q=Math.min(1,R/.64),W=1-se.smoothstep(Q,.202,1);Js.set(-.69*P.x,6.04-.52*P.y+L*.28,29+L*1.02+B*5.85-.56*P.z).multiplyScalar(Math.max(R,.64)*Y).lerp(No.set(0,0,19.1*Y),W).applyQuaternion(e.quaternion),W>0&&Js.addScaledVector(No.set(0,1.395,-3.062).applyQuaternion(t.quaternion),W),e.position.copy(D).add(Js),a.range<2e4&&s(D,e.position),Rt.copy(Rf);const X=_e(o.pitch,-.92,.85),J=_e(o.yaw,-2.08,2.08),oe=X*.62,re=.126*Math.cos(oe)-.11*Math.sin(oe);Rt.x-=K*re*Math.sin(J),Rt.y+=K*(.11*(Math.cos(oe)-1)+.126*Math.sin(oe)),Rt.z+=K*(.126-re*Math.cos(J)),Rt.x-=.044*P.x+.021*N.y,Rt.y-=.031*P.y+.012*N.x,Rt.z+=.082*B-.042*P.z,Rt.applyQuaternion(t.quaternion).add(D),Ia.set(0,1,0).applyQuaternion(t.quaternion),No.subVectors(e.position,Rt);const _=No.dot(Ia);No.addScaledVector(Ia,-_);const H=b1(_e((1-K)/.22,0,1));e.position.copy(Rt).addScaledVector(No,(1-K)*H).addScaledVector(Ia,(1-K)*_+Math.sin(K*Math.PI)*1.72),o0.set(_e(o.pitch,-.92,.85)-.127+.019*B,_e(o.yaw,-2.08,2.08),0),K1.setFromEuler(o0).premultiply(t.quaternion),e.quaternion.slerp(K1,K),o0.set(.35*E*Math.sin(42*C)+.002*Math.cos(.85*C),E*.29*Math.cos(36*C),E*.28*Math.cos(21*C)),e.quaternion.multiply(lt.setFromEuler(o0));const G=se.lerp(55,74*Math.sqrt(Math.max(.64,R)),K);if(e.fov=_e(G+Math.min(8.8,V*.0085)+L*5.3+B*7.1,39,101),Q<1&&(e.fov=se.radToDeg(2*Math.atan(Math.tan(se.degToRad(.5*e.fov))*se.lerp(Q,1,K)))),z&&(e.position.copy(D),e.quaternion.copy(q).multiply(lt.setFromEuler(o0.set(o.pitch,o.yaw,0))),e.fov=_e((a.lens||58)*R,5,110)),r>=0||p>0){const ee=Ha[r];if(ee){const l0=ee.h*ds(ee);u.set(ee.x,Ki+.356,ee.z),p===0&&(f.copy(u),h=l0);const b0=O0(8.8,A);f.lerp(u,b0),h+=(l0-h)*b0}p=_e(p+A*(ee?S>.84?1.85:0:-2.36),0,1);const te=b1(p)*K;u.copy(f),u.y+=.212*(1-se.smoothstep(Math.abs(u.x),.05,.653));const ue=u.applyQuaternion(t.quaternion).add(D);e.position.lerp(ue,te),d.setFromEuler(o0.set(-Math.PI/2+o.pitch,o.yaw,0)).premultiply(t.quaternion),e.quaternion.slerp(d,te);const Te=Math.max(h,.2488/e.aspect),Ze=se.radToDeg(2*Math.atan(.5*R*Te/.356));e.fov=se.lerp(e.fov,Ze,te)}if(l=_e(l+A*(c?S>.94&&p===0?1.72:0:-2.63),0,1),n=0,l>0){const ee=b1(l)*K;u.copy(Qr),G1.set(.068,.173,.017).add(Ro),Xr.lookAt(u,G1,Cf),d.setFromRotationMatrix(Xr).multiply(lt.setFromEuler(o0.set(o.pitch,o.yaw,0))).premultiply(t.quaternion),u.y+=.12*(1-ee),e.position.lerp(u.applyQuaternion(t.quaternion).add(D),ee),e.quaternion.slerp(d,ee),e.fov=se.lerp(e.fov,se.radToDeg(2*Math.atan(.312*R/Math.min(1,e.aspect/1.42))),ee),en.setFromEuler(o0.set(Ji(N),0,el(N))),G1.set(.017,.183,.044).applyQuaternion(en).add(Ro),G1.sub(Qr).applyQuaternion(t.quaternion).applyQuaternion(en.copy(e.quaternion).invert()),n=-G1.z}if(v>=0){const[ee,te,ue,Te,Ze,Je,l0]=Va[v],b0=Je<1,He=b0?Je:Je*Y;e.quaternion.copy(t.quaternion).multiply(lt.setFromEuler(o0.set(ee,te,ue))),u.set(0,Te,Ze).applyQuaternion(t.quaternion).add(D),K1.setFromEuler(o0.set(o.pitch,o.yaw,0)),b0||e.quaternion.multiply(K1),e.position.set(0,0,He).applyQuaternion(e.quaternion).add(u),b0?e.quaternion.multiply(K1):a.range<2e4&&s(D,e.position);const Ke=l0*_e(R,.42,1.75)*(b0?Y:1);e.fov=se.radToDeg(2*Math.atan(.5*Ke/Je)),n=b0?Je-.156:e.position.distanceTo(u)}else w&&k>.8&&(u.set(0,1.456,-3.025).applyQuaternion(t.quaternion).add(D),n=e.position.distanceTo(u));return e.updateProjectionMatrix(),e.updateMatrixWorld(),K}return{reset:x,toggle:y,insertView(){m||y(),r=-1,c=!c,o.pitch=o.yaw=0,o.zoom=1},get focus(){return n},get aperture(){return v>=0?Va[v][5]<1?.152:3.6:w&&k>.8?se.smoothstep(k,.8,1)*3.6:se.smoothstep(l,.25,1)},consoleView(){c=!1,m||y(),r=r===Ha.length-1?-1:r+1,o.pitch=o.yaw=0,o.zoom=1},get panel(){return v>=0?"Crew  "+(v+1)+" / "+Va.length:c?"Flight controls":Ha[r]?.name},crewView(A){b(),z&&(a.lifting=!0),v=A??(v===Va.length-1?-1:v+1),z=m=w=!1,k=S=0,o.yaw=o.pitch=0,R=o.zoom=1},get portrait(){return v},inspect(){b(),v=-1,z&&(a.lifting=!0),z=m=!1,w=!w,o.yaw=o.pitch=0,o.zoom=w?.054:1},get wing(){return w||v>=0},survey(){b(),v=-1,w=!1,k=0,z=!z,z||(a.lifting=!0),m=!1,R=o.zoom=1,S=0},get nose(){return z},step:g,get cabin(){return m},get aligned(){return T}}}const fa=document.querySelector("#space"),Jn=fa.getContext("webgl2",{powerPreference:"high-performance",alpha:!1});if(!Jn)throw document.querySelector("#loading small").textContent="WebGL 2 is unavailable. Enable hardware acceleration and reload the demo.",new Error("WebGL 2 required");const n1=!!Jn.getExtension("EXT_clip_control"),$e=new t2({canvas:fa,context:Jn,reversedDepthBuffer:n1,logarithmicDepthBuffer:!n1,powerPreference:"high-performance"});$e.info.autoReset=!1;const i0=new di(55,1,.035,22e5),G0=new Ln,Df=new e2;async function As(e){const t=await(await fetch(e)).arrayBuffer(),a=new Uint8Array(t);return a[0]!==31||a[1]!==139?t:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const Ef=As(n4).then(Il),qf=As(r4),jf=fetch(s4).then(e=>e.arrayBuffer()),er=location.hash==="#chase"&&!document.body.dataset.demo,Yr=As(er?h4:v3),Ff=As(d4),Lf=fetch(u4).then(e=>e.arrayBuffer()),Vf=Promise.all(Array.from(document.querySelectorAll("[data-planet]"),e=>Df.loadAsync(e.href))),Ts=Ul(),da=A4($e),Po=await Vf.catch(e=>{throw document.querySelector("#loading small").textContent="Planet textures could not load. Check the local files and reload the demo.",e}),Le=_l(Ts,da.shadowSize,n1,Po[9],Po[10]),al=await Ef,sl=S3(al),ie=new si(sl),bt=A3(Ts,Po[0]);bt.params.cumulus={value:C3()};const no=B4($e,i0,n1,bt.params),tr=j4(bt,Po[1],Po[2],Po[11],await jf),s1=a4(G0,bt.params,al,Po.slice(3,9).concat(Po.slice(12))),or=D3(s1.uniforms);Le.setMeter(or.texture);G0.add(tr);const{station:W0,lab:na}=Af(Le);G0.add(W0);const Ye=new Ce;G0.add(Ye);const A1=kc(Ye,Le);no.installPane(A1.windshield);const yt=uf(Ye,Le);Le.railLight($e,yt.breakers);Le.reading.prepare($e,yt.trimParts,yt.breakers);i4(W0,Ye,yt.home,await Lf);l4(W0,Ye,yt.home,await Ff);f4(W0,await qf);const An=w4($e,Ye,yt,A1.windshield,no.pits,Le.visor),Tn=M3(Ye,Ts),If=y4(A1,Ts,Le),nl=$0.clone(),Uf=F(0,0,-1e3),_f=na.localToWorld(fs(0,-29.5,6.2));function rl(){nl.copy($0);const e=W0.visible;W0.visible=!0,Le.yard.draw($e,W0,Uf),W0.visible=e,Le.lab.draw($e,na,na.position),Le.bench.draw($e,na,_f)}rl();bt.update(ie,Ye.position,0);s1.update(ie);const il=b4($e,G0,Ye,Le,bt.params,n1);il.init();const Nf=$e.compileAsync(yt.home,i0,G0),ll=Nl(W0),Do=W0.clone();Do.traverse(e=>{e.matrixWorldAutoUpdate=!0});Do.matrixAutoUpdate=!0;Do.visible=!1;G0.add(Do);const Bf=F(),Ga=F(),Zr=new vs,Jr=new ke,tn=new ms(F(),10600);function Of(e){const t=Do.position.copy(ie.position).negate();e&&t.add(e);const a=t.lengthSq();if(a<26e3**2)return!0;if(e&&(Jr.multiplyMatrices(i0.projectionMatrix,i0.matrixWorldInverse),Zr.setFromProjectionMatrix(Jr,i0.coordinateSystem,i0.reversedDepth),tn.center.copy(t),!Zr.intersectsSphere(tn)))return!1;Ga.subVectors(Dn,ie.position);const o=se.clamp(t.dot(Ga)/a,0,1);return Bf.copy(t).multiplyScalar(o).distanceTo(Ga)>z0-tn.radius}const D1=Bl(fa,e=>jt.run(e),ie),tt=Pf(i0,Ye,ie,D1.look,ll.clip),us=W0.children.slice(),Rs=new Ce;G0.add(Rs);const $f=S4(Rs,Le,us),Wf=g4($e,G0,na,Ye,Rs,Le.shields),hs=M4(),Et=er?Ol(G0,$e,Le,da,n1,ie,hs,await Yr,W0):x3(G0,$e,Le,da,n1,ie,hs,await Yr,Ye,tr,bt.params,()=>{D1.reset(),tt.reset(),no.cut()}),jt=m4(ie,tt,hs,D1,no.cut,Et);await Nf;function Hf(){const e=new si(sl);e.heat=1,e.altitude=e.clearance=12,yt.show(1,e,0,us),i0.position.set(0,1.4,-3),i0.updateMatrixWorld(),Tn(e,0,1),Le.project($e,Ye,!0),An(1),no.resize(224,126,da.samples),bt.params.cartesian.value.set(0,684e3),s1.update(e),bt.params.altitude.value=12,or.read($e),s1.reflect($e,i0),no.render(G0,0,1,D1.look,null,.62,1),An(0),yt.show(0,ie,0,us),Tn(ie,0,0),s1.update(ie),bt.update(ie,Ye.position,0),no.cut()}Hf();(er||location.hash==="#defense"||location.hash==="#battle"||document.body.dataset.start==="battle")&&jt.run("battle");const Kf=T4(i0,no,tr,da);let Wt=0,on=0,Ua=0,Rn=!1;const _a=1/120;window.addEventListener("resize",()=>{Rn=!1});window.framesDrawn=0;function Cn(e){const t=on?Math.min(.0667,(e-on)*.001):0;if(on=e,jt.paused||Kf(t),jt.paused&&Rn){requestAnimationFrame(Cn);return}Rn=jt.paused,$e.info.reset();const a=D1.read(t);if(!jt.paused)for(Wt+=t,Ua+=t;Ua>=_a;){if(ie.battle){if(Et.step(_a,a),Et.readout.complete){jt.run("finish"),Ua=0;break}}else ie.step(_a,a,ll.contact);Ua-=_a}const o=ie.range<26e3;Rs.visible=W0.visible=o;const s=ie.battle?Et.readout.route.yard:null;o&&$f(Wt,ie.velocity.length(),ie.velocity);const i=tt.step(t,Wt);if(o||(i0.position.sub(ie.position),Ye.position.set(0,0,0),i0.updateMatrixWorld()),Et.update(i0),Do.visible=!o&&(!ie.battle||!!s)&&Of(s),bt.update(ie,Ye.position,Wt),s1.update(ie),(o||Do.visible)&&nl.distanceToSquared($0)>1e-5&&rl(),Le.setAir(ie),s&&Do.visible){Le.shared.origin.value.sub(s),Le.shared.passage.value.x=se.smoothstep(Le.shared.origin.value.length(),6900,7900);const u=Ga.subVectors(s,Dn),d=Math.sqrt(1-z0**2/u.lengthSq());Le.shared.yardSunlight.value=se.smoothstep($0.dot(u.normalize())+d,-.006,.006)}Wf(ie.position,$0),Le.reading.follow(Ye,jt.reading);const f=i0.fov<33||tt.portrait>=0;tt.nose||yt.show(i,ie,Wt,ie.battle?Et.readout:us,f),Le.glass.uniforms.visibility.value=1-se.smoothstep(i,.71,.93),A1.verniers(ie,Wt),If(Wt,ie),Tn(ie,Wt,i),Ye.visible=!tt.nose&&!(ie.battle&&Et.readout.respawn),(Ye.visible||ie.battle)&&ie.altitude<24500&&or.read($e),Ye.visible&&(il.take(ie.position),A1.canopy.visible=!0,Le.project($e,Ye,i>.43||f),A1.canopy.visible=i<.934,An(i,f&&i<.888),yt.selectRacks(i0)),s1.reflect($e,i0,Et.mirror),no.render(G0,Wt,i,D1.look,o?null:ie.position,tt.focus,tt.aperture),hs.update(ie,i,jt.paused),jt.update(i0,i),window.framesDrawn||document.querySelector("#loading").remove(),window.framesDrawn++,(window.framesDrawn%16===1||ie.battle&&Et.readout.complete)&&(window.stats={...Et.stats(),draws:$e.info.render.calls,triangles:$e.info.render.triangles,speed:ie.velocity.length(),height:ie.altitude,clearance:ie.clearance,air:ie.air,heat:ie.heat,route:ie.routeTime,guided:ie.guided,orientation:ie.orientation.toArray(),position:ie.position.toArray(),resolution:[fa.width,fa.height],portrait:tt.portrait,camera:tt.cabin?"interior":tt.wing?"wing":tt.nose?"survey":"chase"}),requestAnimationFrame(Cn)}requestAnimationFrame(Cn);
