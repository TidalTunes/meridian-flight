import{v as L,f as Ki,l as Q1,a as X1,r as tt,t as _a,b as ie,P as te,T as Z,m as as,s as Ws,c as Gi,d as Me,e as se,h as vn,g as Qi,i as Xi,j as Yi,k as Zi,o as _r,n as fa,p as Ji,q as Vt,u as B0,w as Na,x as el,y as da,z as tl,A as ol,B as C0,C as al,D as sl,E as Nr,F as _e,G as nl,H as _0,I as Xt,J as Yt,K as R0,L as ut,M as qo,N as Ks,O as Gs,Q as Qs,R as Xs,S as Br,U as Or,V as Ys,W as rl,X as k1,Y as Gn,Z as il,_ as ua,$ as ha,a0 as pa,a1 as ma,a2 as Zs,a3 as ll,a4 as xn,a5 as cl,a6 as fl,a7 as $r,a8 as dl,a9 as ul,aa as hl,ab as pl,ac as Hr,ad as ml,ae as vl}from"./formation-CljBWiZr.js";import{cg as ge,M as De,cj as ne,K as we,D as gt,h as P0,i as Ae,x as Yo,aU as ta,L as oa,z as aa,V as Zo,av as Wr,ci as Re,J as Kr,cx as xl,co as Ko,cm as v1,cp as ss,k as Ve,cy as Gr,C as M0,az as x1,cq as bl,cz as gl,cn as ot,bH as xt,q as bn,aD as gn,cr as sa,cA as yl,cB as wl,cC as Ml,c5 as yn,cu as Qr,ch as y1,ct as kl,cD as Xr,ai as w1,o as m0,c6 as zl,y as Sl,f as He,a as g0,am as b1,O as na,aM as wn,cl as ns,cE as Mn,H as Jo,cf as Mo,F as rs,d as Yr,P as Zr,ah as Qn,cF as Jr,bI as Al,U as is,ck as ls,X as kn,g as ei,u as ti,B as Tl,cG as Rl,cH as zn,cI as Cl}from"./three-core-BIjbzjfI.js";import{W as Sn,a as Pl}from"./three-renderer-Bm35c4Sw.js";import"./spatial-index-DHWp5iJc.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const c of s)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&o(u)}).observe(document,{childList:!0,subtree:!0});function a(s){const c={};return s.integrity&&(c.integrity=s.integrity),s.referrerPolicy&&(c.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?c.credentials="include":s.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function o(s){if(s.ep)return;s.ep=!0;const c=a(s);fetch(s.href,c)}})();const Js=[-15600,699500,12,Math.PI/2,0,0,0,.19,.894,.183,.78,.75,-.265,0],vo=(t,e)=>-(t*t+e*e)/(2*tt);function Dl(){const t=Ki(Js[0],Js[1],0),{up:e,right:a}=Q1(t,X1()),o=new ge().setFromRotationMatrix(new De().lookAt(L(),a,e)),s=o.clone().invert();return{origin:t,rotation:o,inverse:s,yard:null}}const b0=new ge().setFromAxisAngle(L(1,0,0),-.285),An=L(0,30200,47200),T0=(t,e,a)=>L(t,e,a).applyQuaternion(b0).add(An),h0=L(0,1120,3500),Tn=-5120,Rn=[["BREAKWATER",1280,1780],["WEST RELAY",-3190,-650],["CROWN ARRAY",290,-2690]],oi=[[-2100,2020],[-4440,1540],[-3400,560],[2430,940],[170,-1450],[1400,-2340],[-2870,-2240],[-4660,-1850],[730,1140],[-790,240]],El={carrier:["Resolute","Tianhe"],frigate:["Kestrel","Haiyan"],interceptor:["Rook","Jade"],heavy:["Goshawk","Manta"],special:["Shepherd","Lantern"],jet:["Shrike","Petrel"],battery:["Sentry","Sentry"],node:["Relay","Relay"]},ql={carrier:[2750,16500,23],frigate:[670,1620,38],special:[108,720,72],interceptor:[9,52,263],heavy:[12,86,221],jet:[11,48,234],battery:[24,116,0],node:[101,680,0],player:[9,100,310]};function Cn(t,e){const a=[];if(t==="battery")return[L(0,5,0)];for(const o of[-1,1])if(t==="frigate")(e?[308,335,335,319,282,214]:[112,131,155,201,202,184]).forEach((c,u)=>a.push(L(o*c,e?10:4,(u-2.5)*(e?99:140))));else if(t==="carrier")for(let s=0;s<8;s++)a.push(L(o*(e?676:575),e?64:45,s*390-1320));return a}const lt=-2390,va=-1810,{smoothstep:Ut}=ne,{sin:So,cos:xa,abs:$0,hypot:jl,max:o1,min:yt}=Math;function Fo(t,e,a=-1e3,o){if($0(t)>11100||$0(e)>11600)return a;const s=281*So(t*.00137+e*5e-4)+117*xa(e*.00313-t*.00349)+47*So(t*.0108+e*.006)+18*So(e*.0251+t*.022),c=t+.47*s,u=e+s,p=yt(-u-3120,8660-$0(c+840)),f=yt(c-2020,4640-u,8960-c),r=c+8390+457*So(u*.0017)+346*xa(c*.00185-u*.0032)+.61*s,i=yt(-c-6010,1770-u,r),n=yt(929-$0(t+5120+.3*s),2070-$0(e+170+.59*s)),l=1-jl((c+1150)/3090,(u+1830)/3210),h=yt(1100-$0(t+190),e-493+.32*s),d=yt(36+.012*(e+1150)-$0(t+348),e+1280,990-e),b=yt(129+36*xa(.004*t)-$0(e-432-38*So(.0048*t)),t+3400,-1370-t),v=yt(67+.021*(e+2820)-$0(t+2089-47*So(e*.004)),e+2820,470-e),x=yt(o1(p,f,i,n,l*1710),-o1(h,d,b,v)),M=320*So(.00131*t+e*75e-5)+146*xa(.0026*e-t*.00175),k=Ut(-e+M,4580,8430)*Ut(9320-$0(t),0,3150),z=Ut(t+.9*M,3090,7250)*Ut(6900-e,0,4600),S=Ut(-t+.37*M,6280,7890)*Ut(r,-115,672),T=o1(k,z,.79*S)*Ut(x,-95,1510),R=T>0&&o?_a(o,-24900+1.47*t,458600-.803*e):1660,w=.72+.28*Ut(T,0,.67),m=yt(6.1,x*.107)+T*w*(64+.397*o1(0,R-629)),y=o1($0(t+.79*s),$0(e+.87*s));return o1(a,m-1400*Ut(y,9290,10800))}const Ll=`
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
`,{sin:Pn,cos:Ba,abs:Fl,hypot:Vl}=Math,{smoothstep:Xn}=ne,ba=t=>247*Pn(.00124*t)-62*Ba(.00361*t),ga=t=>161*Ba(.00166*t)+37*Pn(.00315*t),Ul=(t,e,a)=>{const o=.57+.23*Pn(.00263*t+.00148*e)+.21*Ba(.00331*e-.00226*t)+.18*Ba(.00134*e+.0012*t);return Xn(o,.18,.72)*(1-Xn(a,49,175))};function Il(t,e){const a=(c,u)=>Fo(c,u,-1e3,e),o=ie(938451);let s=0;for(let c=-55;c<=35;c++)for(let u=-48;u<=27;u++){const p=(c+.5)*154,f=(u+.5)*166,r=p+ba(f),i=f+ga(r);if(r<2910&&r>-6450&&i>-4770&&i<2980)continue;const n=a(r,i);if(n<5||n>284)continue;const l=Ul(r,i,n);if(l<.1||o()>l*1.1)continue;const h=Vl(a(r+62,i)-a(r-62,i),a(r,i+62)-a(r,i-62));if(h>31)continue;const d=l>.74&&h<17&&o()<.46,b=h<9&&n<50&&o()<.15,v=b?1:d?2:3,x=b?3:o()<.57?0:2,M=b?o(9,19):d?o(27,70):o(7,20),k=o(.52,1.07);for(let z=0;z<v;z++)for(const S of[-1,1]){if(!d&&!b&&o()>.38+.56*l)continue;const T=f+(z+.5-v*.5)*132/v+o(-4,4),R=p+S*(b?33:41)+ba(T),w=T+ga(R),m=a(R,w);if(m<5||Fl(m-n)>14)continue;const y=o(.76,1)*(b?52:d?51:35),g=o(.75,1)*(b?111:d?31:23),A=-Math.atan((ga(R+20)-ga(R-20))*.025),C=b?.25*A+.75*Math.atan((ba(T+32)-ba(T-32))/64):A,D=m+1.32+h*.051,q=M*o(.78,1.25);t(R,w,y+5,14,g+5,D-14,C,9,.69,1),t(R,w,y,q+10,g,D-10,C,x,k*o(.8,1.16),0,!0),t(R,w,y*.38,o(1.5,4.2),g*.43,D+q,C,5,.83,1),s++}}return s}const ai=`
vec2 parcelPoint(vec2 p){
  float v=p.y-161.*cos(.00166*p.x)-37.*sin(.00315*p.x);
  return vec2(p.x-247.*sin(.00124*v)+62.*cos(.00361*v),v);
}
float village(vec2 p,float h){
  float valley=.57+.23*sin(.00263*p.x+.00148*p.y)+.21*cos(.00331*p.y-.00226*p.x)+.18*cos(.00134*p.y+.0012*p.x);
  float edge=max(max(p.x-2670.,-6190.-p.x),max(-4590.-p.y,p.y-2790.));
  return smoothstep(-40.,240.,edge)*smoothstep(.18,.72,valley)*(1.-smoothstep(49.,175.,h));
}
`,_l=`
${ai}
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
`,{sin:Dn,cos:Oa,hypot:Nl,PI:Bl,atan2:Ol}=Math,Bo=-2340,Oo=105,En=181,B1=146,Rt={x:Bo,z:Oo,a:En,b:B1},O1=vo(Bo,Oo),Vo=32,h1=.421,u1=(t,e)=>77+5*Oa(2*t)-8*e+6.5*Dn(e*Bl)+(3.95-2.8*e)*Oa(Vo*t),si=t=>103+5*Oa(2*t),k0=(t,e,a)=>L(Bo+En*e*Dn(t),O1+a,Oo+B1*e*Oa(t));function $l(t,e,a,o){const s=(t-Bo)/En,c=(a-Oo)/B1,u=e-O1,p=o/B1;if(Math.abs(s)>1.22+p||Math.abs(c)>1.22+p||u>109+o||u<9-o)return!1;const f=Nl(s,c);if(f>1.22+p)return!1;if(u<12.2+o)return!0;if(f<h1-p)return!1;const r=Ol(s,c);if(f<1.04+p){const i=Math.max(0,Math.min(1,(1.02-f)/(1.02-h1)));if(u<=u1(r,i)+o+1&&u>=u1(r,i)-o-5||u<71+o&&(f>=.82-p||u<14+o+(f+p-h1)*102))return!0}return u>13-o&&u<si(r)+o&&Math.abs(f-1.025)<.05+p&&Math.abs(Dn(.5*Vo*r))<(o+2)*Vo/(2*B1)}function Hl(t,e){const a=new te(1,432),o=14211018,s=10922928,c=10314305,u=4539980,p=2171434,f=3691104,r=(v,x,M=96)=>Array.from({length:M},(k,z)=>{const S=z*Z/M;return k0(S,v,typeof x=="function"?x(S):x)});function i(v,x){a.surface(v.map(([M,k])=>r(M,k)),M=>x[M],!1)}i([[1.213,-7],[1.213,10.5],[1.14,10.5],[1.136,12],[.003,12]],[u,s,p,8617586]),i([[.931,11],[.942,20],[.974,20],[.979,24],[.949,25],[.969,35],[.99,36],[.99,38],[.965,38],[.997,52],[1.018,52],[1.018,55],[.997,55],[1.008,58],[1.013,66],[.988,68],[.833,68],[.815,56],[.782,55],[.666,41],[.673,39],[.663,36],[.554,28],[.555,26],[.435,14],[.435,11]],[f,u,s,p,f,u,o,u,f,u,o,u,c,11033913,o,p,u,7354670,o,p,11687232,u,8077366,p,u]);for(const[v,x,M]of[[.979,32,o],[1,48,s],[1.018,57,p],[1.018,61,s],[1.015,65,s],[.823,56,o],[.667,40,c]])i([[v,x],[v,x+1.2],[v-.02,x+1.2]],[M,M]);const n=[],l=Vo*6,h=(v,x)=>k0(v,1.02-(1.02-h1)*x,u1(v,x));for(let v=0;v<=7;v++)n.push(Array.from({length:l},(x,M)=>h(Z*M/l,v/7)));a.surface(n,(v,x)=>x%6===0?14473678:16118760,!1,!0,.33),a.surface([r(h1,v=>u1(v,1),l),r(h1,v=>u1(v,1)-4,l)],p,!1),a.surface([r(1.02,67,l),r(1.02,v=>u1(v,0),l)],3492181,!1);const d=(v,x,M,k)=>a.beam(v.toArray(),x.toArray(),M,k);for(let v=0;v<Vo;v++){const x=v*Z/Vo,M=Z/Vo,k=k0(x,1.054,si(x)),z=k0(x,1.016,58);for(const S of[-1,1]){const T=k0(x+S*.29*M,1.109,12);d(T,z,2.42,s),d(z,k0(x+S*.46*M,1.019,67),1.83,o),d(T,k,.53,u),d(k,h(x+S*.37*M,.65),.58,o),d(z,k0(x+S*.5*M,1.021,58),1.16,u)}d(z,k,2.27,o),d(k,h(x,1),.88,u);for(let S=0;S<7;S++)d(h(x,S/7),h(x,(S+1)/7),1.27,s);for(let S=0;S<5;S++){const T=x+M*(S*.2);d(k0(T,.961,25),k0(T,.981,35),.88,u),d(k0(T,.976,38),k0(T,1.001,52),.95,s),d(k0(T,1.018,56),k0(T,1.021,68),.63,u)}if(v%4===0){const[S,T,R]=k0(x,1.055,12).toArray();a.box(S,T+4.2,R,26,8.4,18,f,[0,x,0]),a.box(S,T+8.9,R,35,1.2,32,o,[0,x,0])}}for(let v=-5;v<=5;v++)a.box(Bo+v*10,O1+12.06,Oo,10,.1,68,v%2?4350765:4811317);for(const v of[-1,0,1])a.box(Bo+v*52.5,O1+12.17,Oo,.45,.15,65,o);for(const v of[-1,1])a.box(Bo,O1+12.17,Oo+v*32.4,105,.15,.45,o);const b=a.mesh(t,e);return b.renderOrder=16,b}const{sin:Ke,cos:Lt,floor:ni,ceil:Wl,min:ws,max:Ea,abs:jo,hypot:en}=Math,qa=-7168,ja=8,Wt=1536,$1=t=>641+33*Lt(.004*t)+38*Ke(.0048*t),ri=`
uniform sampler2D cityRoof;
vec2 cityUV(vec2 p){return (p+${-qa}.)/${ja*Wt}.;}
`;function Yn(){const t=new Uint8Array(Wt*Wt),e=s=>ni((s-qa)/ja);function a(s,c,u,p,f,r){const i=Lt(f),n=Ke(f),l=(jo(u*i)+jo(p*n))*.5,h=(jo(p*i)+jo(u*n))*.5,d=ws(Wt-1,e(s+l)),b=ws(Wt-1,e(c+h)),v=Ea(0,e(s-l)),x=Ea(0,e(c-h)),M=Ea(1,ws(255,Wl(r/3)));for(let k=x;k<=b;k++){const z=qa+(k+.5)*ja-c;for(let S=v;S<=d;S++){const T=qa+(S+.5)*ja-s;if(jo(T*i-z*n)>u*.5||jo(T*n+z*i)>p*.5)continue;const R=S+k*Wt;t[R]<M&&(t[R]=M)}}}function o(s,c,u,p){const f=e(c+p*.5),r=e(s+u*.5);for(let i=e(c-p*.5);i<=f;i++)for(let n=e(s-u*.5);n<=r;n++)if(t[n+i*Wt])return!1;return!0}return{levels:t,plot:a,vacant:o}}function Kl(t){const e=ie(4821);function a(c,u,p,f=!1){let[r,i,n]=c(0);for(let l=1;l<=u;l++){const[h,d,b]=c(l/u),v=Math.atan2(h-r,d-i),x=en(h-r,d-i),M=(b-n)/x,k=(n+b)*.5,z=(S,T,R,w,m,y,g=0,A=!1)=>t((h+r)/2+S*Lt(v),(d+i)/2-S*Ke(v),T,R,x+2.8,k+w,v,m,y,g,A,M);z(0,p,3.6,-3.6,4,.7,0,!0),f&&z(0,p+38,26,-29.6,9,.86,0,!0),z(0,1.4,.54,.02,9,1.1,1),k>14&&l%2===0&&t(r,i,6,20+n,8,-23,v,9,1,0,!0);for(const S of[-1,1]){if(z(S*(p*.5-2.1),4.2,.78,0,9,.92),k<14){const T=S*(p*.5+3),R=e(5.4,12);t(r+T*Lt(v),i-T*Ke(v),R,R*e(.93,1.54),R,k-.58,v,7,e(.84,1.33))}e()<.7&&t(r+7*S*Lt(v),i-7*S*Ke(v),2.2,1.57,5,k+.13,v,5,e(.39,2),1)}r=h,i=d,n=b}}const{x:o,z:s}=Rt;a(c=>[o+245*Ke(c*Z),s+200*Lt(c*Z),11.1],64,25,!0),a(c=>[-2198-30*Ke(c*8)-53*c,-2940+c*2860,11+27*Ke(Math.PI*c)**2],97,28),a(c=>[-3650+1500*c,120-253*Ke(Math.PI*c*.78),11.8+16*Ke(Math.PI*c)**4],55,31),a(c=>[-3800+6100*c,-3492-119*Ke(5.93*c),10.7+23*Ke(3*Math.PI*c)**4],102,34),a(c=>[-2190+4040*c,-1410-53*Ke(c*7.25),12+14*Ke(Math.PI*c*3)**4],80,29),a(c=>[-2663+48*Ke(5*c),-370+1240*c,12+39*Ke(Math.PI*c)**2],39,29),a(c=>{const u=-3230+1800*c;return[u,$1(u),11.7]},68,21,!0),a(c=>[-2340+59*Ke(5.1*c),$1(-2340)+628*c,11+8*Ke(Math.PI*c)**2],22,19)}function Gl(t,e,a,o){const s=(r,i)=>Fo(r,i,-1e3,o),c=ie(1946);let u=0;const{x:p,z:f}=Rt;for(let r=0;r<55;r++){const i=-3214+r*32,n=$1(i),l=Math.atan2(32,$1(i+16)-$1(i-16));e(i,n-45,38,25,34,-17,l,9,.85),e(i,n-46,27,1.48,35,8,l,7,1.09),e(i,n-65,6,19,36,-13,l,9,1.23);for(let h=0;h<3;h++){const d=c(-16,16),b=c(9,16);e(i+d,n-43+d*Lt(l)+c(-7,7),b,b*c(.84,1.47),b,9,l,7,c(.8,1.63))}if(r%5===3&&(e(i,n-81,33,12,11,-7,l,9,1.17),e(i,n-98,5,11,47,-6,l,9,1)),!(i<-2570||i>-1910||!t.vacant(i,n+89,29,130))){e(i,n+89,139,25,38,-17,l,4,1.12),e(i,n+87,113,1.56,37,8.1,l,7,1.23);for(let h=0;h<6;h++){const d=c(8,19);e(i+c(-16,16),n+c(33,140),d,d*c(.68,1.26),d,9,l,7,c(.77,1.34))}}}for(let r=0;r<12;r++){const i=-3050+r*40;if(e(i,162,40.2,27,229,-17,0,9,.86),r%3===1&&e(i,312,8,15,c(69,145),-12,.03,9,.86),r%4!==2){const n=c(13,35);e(i,95,35,n,71,10,0,2,c(.8,1.36),0,!0),e(i,95,36,1.9,72,10+n,0,5,1.62,1),u++}}for(let r=0;r<72;r++){const n=-5560+r*94,l=-620-121*Lt(n*.002);for(let h=0;h<88;h++){const d=l+(h-44)*94;if(d<-4290||d>3360||jo(d+348)<116&&n>-1290||a(d,n,94,94)||en((d-p)/290,(n-f)/278)<1.21||n>480&&d>-2380&&d<1980)continue;const b=s(d,n);if(b<1||b>153||!t.vacant(d,n,75,75)||en(s(d+42,n)-b,s(d,n+42)-b)>12)continue;const x=.231*Ke(.002*n),M=Ea(9,b+1);if(c()<.14)continue;e(d,n,94*1.03,25+b,94*1.03,M-25-b,x,4,c(.67,1.31)),e(d,n,78,1.1,76,M,x,9,.88,1);const k=n<134&&n>-1560&&d<-1730,z=Ke(.005*d+n*.002)+Lt(.004*n-d*.001);for(const S of[-1,1]){const T=d+S*21*Lt(x),R=n-S*21*Ke(x),w=(k?38:8)+c(6,k?143:53)*(.76+.26*z),m=c(22,36),y=c(25,66);e(T,R,m,w,y,M,x,k?3:ni(c(0,4)),c(.64,1.37),0,!0),u++,e(T,R,m*.67,c(1,7),y*.57,M+w,x,5,c(.65,1.51),1)}}}for(let r=0;r<19;r++){const i=p+(r-9)*24;e(i,312,24.3,26,83,-18,0,9,1.09),e(i,328,24.25,.64,17,8,0,4,1.28,1);for(const n of[-6,6]){const l=c(10,20);e(i+n,346,10,l,l*.61,8,0,7,c(.52,1.12))}if(r%4===1){e(i,387,4,7,78,-4,0,9,1.34);for(let n=0;n<8;n++){const l=360+8*n;e(i+7,l,18,2.4,1.15,-1,0,5,1.46,1);const h=c(9,19);e(i+3+h/2,l+3.5,4.6,2.5,h,-.65,1.57,12,1.25),e(i+3+h/2,l+3.5,3.7,1.59,h*.55,1.78,1.57,1,1.19,1),n%3===1&&e(i+4+h/2,l+3.5,.33,h,.33,1.82,0,9,1.45,1)}}}return u}const fe=8,Ql=[[-180,-2520,3640,1920,.037,1],[-3080,-1780,1730,3130,.048,.56],[-1210,-475,1530,1710,-.08,.72],[648,-430,1840,1660,.038,.91],[2230,-1640,1e3,3540,.05,.45],[1280,1290,1510,1500,-.16,.58],[-1650,1490,1690,1730,-.139,.41],[-3230,987,1070,1710,-.021,.28],[2460,794,640,1020,.04,.22],[-4e3,-3940,2860,830,.022,.28],[-1170,-4180,2340,922,-.035,.31],[1070,-4020,1900,810,.03,.34],[-6030,-1730,720,2860,.029,.14],[-5320,2270,2020,780,.03,.21]],Zn=[-270,-2310],Xl=[Tn,-170,1650,3870,0],[,Jn,Yl]=Rn[2];function Zl(t,e,a){const o=e-Yl;if(o<0||o>2800||t<Jn-65-.18*o||t>Jn+65+.023*o)return a;const s=115+.062*o;return a>s?s+7*Math.sin(t*.053+e*.069):a}const er=Math.PI,{sin:z0,cos:j0}=Math;function Jl(t){const e=Yn(),a=ie(387237),o=ie(383938),s=ie(9124),c=ie(23841),u=new Map,p=new Map,f=(w,m)=>Math.floor(w/100)+Math.floor(m/100)*1e3;function r(w,m,y,g,A,C,D,q=0,I=!1){const V=Math.cos(D),j=Math.sin(D),_=y/2,N=A/2,P=(Math.abs(y*V)+Math.abs(A*j))/2+9,F=(Math.abs(A*V)+Math.abs(y*j))/2+9,E={x:w,z:m,halfX:_,halfZ:N,c:V,s:j,grade:q,round:I,top:C+g/2,base:C-g/2};for(let U=Math.floor((w-P)/100);U<=Math.floor((w+P)/100);U++)for(let B=Math.floor((m-F)/100);B<=Math.floor((m+F)/100);B++){const K=U+1e3*B;p.has(K)||p.set(K,[]),p.get(K).push(E)}}function i(w,m,y,g=0){if(m>850||Math.abs(w)>9550||Math.abs(y)>9300)return!1;if($l(w,m,y,g))return!0;const A=p.get(f(w,y));if(!A)return!1;for(const C of A){const D=w-C.x,q=y-C.z,I=D*C.s+q*C.c,V=m-I*C.grade;if(V>C.top+g||V<C.base-g)continue;const j=D*C.c-q*C.s;if(!(Math.abs(j)>=C.halfX+g||Math.abs(I)>=C.halfZ+g)&&(!C.round||(j/(C.halfX+g))**2+(I/(C.halfZ+g))**2<1))return!0}return!1}let n=1;function l(w,m,y,g,A,C,D,q,I=1,V=0,j=!1,_=0,N=a()){const P=V===4||Math.max(Math.abs(w),Math.abs(m))>5280,F=P?3960:1320,E=Math.floor(w/F)+Math.floor(m/F)*100+(P?1e4:0);u.has(E)||u.set(E,[[],[],[],[],[]]),q===7&&g>2&&(V=3);const U=vo(w,m)+g*.5+C;(V===0||V===4)&&q!==6&&q<12&&e.plot(w,m,y,A,D,C+g),u.get(E)[V].push([w,U,m,y,g,A,D,q,I,N,_]),j&&r(w,m,y,g,A,U,D,_,V===4)}const h=[[-590,-2130,78,526],[-255,-2620,91,684],[-78,-2490,75,463],[-1080,-2580,68,393],[414,-804,67,375],[-1150,-293,64,319],[-3394,-1450,56,267],[925,902,64,238]],d=[...h.map(([w,m,y])=>[w,m,y*1.33]),...Rn.map(([,w,m])=>[w,m,145]),...oi.map(([w,m])=>[w,m,40])],b=[[-5150,1850,-5150,2060],[-4377,-1340,-3650,-1340],[-4377,286,-3647,120],[-2470,-1380,-1370,-1380],[-1760,-1770,-1760,-860],[-476,-480,-192,-480],[470,-1780,470,-980],[1180,-51,1180,780],[1322,-2130,1930,-2130],[-1600,119,-1600,820],[-3020,-468,-3020,401],[-3230,1510,-1800,1510],[-1230,1010,830,1010],[1130,-2970,1130,-3880],[-1730,-3170,-1730,-3880],[-830,-4060,-830,-8310],[1540,-4130,1540,-7800],[1970,-1290,2460,581]],v=Yn();Kl((w,m,y,g,A,C,D,q,...I)=>{q===4&&v.plot(w,m,y+11,A+7,D,1),l(w,m,y,g,A,C,D,q,...I)});for(const[w,m,y,g]of b)v.plot((w+y)/2,(m+g)/2,49,Math.hypot(w-y,m-g)+9,Math.atan2(y-w,g-m),1);const x=(w,m,y,g)=>d.some(([A,C,D])=>Math.abs(A-w)<D+y/2&&Math.abs(C-m)<D+g/2);for(const[w,m,y,g,A,C]of Ql){const D=Math.cos(A),q=Math.sin(A),I=m===1290||m===1490,V=(E,U,B,K,O,G,W,Q=1,$=0,J=!1)=>l(w+D*E+q*U,m-q*E+D*U,B,K,O,G,A,W,Q,$,J),j=Math.round(y/155),_=Math.round(g/144),N=y/j,P=g/_,F=new Uint8Array(j*_);for(let E=0;E<j;E++)for(let U=0;U<_;U++){const B=-y/2+(E+.5)*N,K=-g/2+(U+.5)*P,O=w+B*D+K*q,G=m-B*q+K*D;if(Math.hypot(B/y,K/g)>.575+.049*Math.sin(O*.0047+G*.0031)&&!x(O,G,N,P))continue;F[E+U*j]=1,V(B,K,N+.13,29,P+.13,fe-29,4,a(.8,1.15));const Q=E%5===0||E===j-1||U%7===0||U===_-1,$=N-(Q?34:19),J=P-(Q?34:19),oe=C<.3&&U%4===1,be=I&&(m===1290?E===0||U===_-1:E===j-1||U===_-1),H=!v.vacant(O,G,$+4,J+4),X=be||a()<.061||Math.hypot(O+14,G+1540)<289;if(V(B,K,$,1.2,J,fe,X||H?7:9,a(.82,1.26)),Q){V(B+N/2-4,K,1.7,.16,P*.996,fe+.14,7,.85,1);for(let s0=0;s0<4;s0++)V(B+N/2-9,K+s0*30-45,1.9,1.4,4.5,fe+.2,5,a(.44,2.2),2),V(B+N/2-4,K+s0*30-44,4,7,4,fe+.3,7,a(.82,1.29),2)}const Y=Math.exp(-(((O-Zn[0])/713)**2+((G-Zn[1])/590)**2)),ee=I||m===-475||m===-430,ae=ee?Math.max(0,1-Math.abs(O+122)/2180)*(.68+.32*z0(O*.007+G*.0029)):0,he=.49*C+.68*Y+.21*j0(O*.0037)*z0(G*.0031)+ae*.36,Ee=a(.8,1.6)*Math.max(.14,he),x0=Ee>.63||oe?2:3,a0=Ee>.44?2:3;!H&&!X&&Ee>.51&&!x(O,G,$,J)&&V(B,K,$*.96,10,J*.97,fe,0,a(.7,.92),0,!0);for(let s0=0;s0<x0;s0++)for(let D0=0;D0<a0;D0++){let t1=function(E0,to,q0,zo,ca,Bi,Oi,$i,Hi=1,Wi=!1){const Wn=e0+E0*qe,Kn=t0+to*Ue;l(w+D*Wn+q*Kn,m-q*Wn+D*Kn,q0,zo,ca,Bi+fe,A,Oi,$i,Hi,Wi,0,c())};const e0=B+((s0+.5)/x0-.5)*$,t0=K+((D0+.5)/a0-.5)*J,bs=w+e0*D+t0*q,gs=m-e0*q+t0*D,qe=$/x0*a(.55,.89),Ue=J/a0*a(.56,.94);if(x(bs,gs,qe,Ue)||H&&!v.vacant(bs,gs,qe*1.28,Ue*1.2))continue;if(X||H&&c()<.38||a()<.089){for(let E0=0;E0<4;E0++){const to=a(5,13);V(e0+a(-15,15),t0+a(-14,14),to*1.39,to*a(.64,1.52),to*1.44,fe+1,7,a(.65,1.54),1)}continue}const ys=ee&&s0===(E+U)%x0&&D0===(U+1)%a0&&o()<.32+.65*ae,Ni=oe?a(7,19):ys?o(83,172)+ae*127:Math.min(480,9+Ee*(21+163*Math.pow(a(),3))+Y*139*a()),Xe=Zl(bs,gs,Ni),Bn=oe?2:Xe>110?a()<.5?1:3:Math.floor(a(0,4)),On=ys?o(1.04,1.67):a(.54,1.43),$n=Xe>105,at=s(),M1=$n&&at<.205,Hn=M1?4:0,la=at>.63?qe*.115:0;if(V(e0,t0,qe,Xe,Ue,fe+.44,Bn,On,Hn,!0),n++,$n){if(ys||o()<.35){const q0=o()<.5?-1:1,zo=o(.59,1.073);V(e0+qe*.444*q0,t0-Ue*.2,qe*.27,Xe*zo,Ue*.54,fe,0,1.28,0,!0),V(e0-qe*.482*q0,t0+Ue*.22,qe*.108,Xe*1.032,Ue*.38,fe,9,1.72,1),V(e0,t0+Ue*.465,qe*.9,Xe*.159,Ue*.31,fe,3,1.14,1)}const E0=Xe*a(.034,.24),to=at>.63?.59:M1?.963:.844;if(V(e0+la,t0,qe*to,E0,Ue*.84,fe+Xe,Bn,On*.89,Hn,!0),V(e0+la,t0,qe*(to+.037),1.57,Ue*.87,fe+Xe+E0,5,1.57,M1?4:1),V(e0+la,t0,qe*.39,3+at*9,Ue*.57,fe+Xe+E0,5,.8,1),a()<.46&&V(e0+la,t0,1.6,11+at*31,1.6,fe+Xe+E0,5,1.15,1),V(e0,t0,qe*1.02,1.52,Ue*.99,fe+Xe-.91,5,1.8,M1?4:1),V(e0+qe*.48,t0,qe*.14,Xe*.982,Ue*.41,fe,5,1.8,1),M1)for(let q0=1;q0<=4;q0++)t1(0,0,qe+2.5,1.54,Ue+2.5,Xe*q0*.2,9,1.47,4);else if(at>.63){t1(-.334,.19,qe*.23,Xe+E0+7,Ue*.71,0,at>.83?2:1,.84,0,!0);for(const q0 of[-1,1])t1(-.32,q0*.47,qe*.36,Xe+E0+3,Ue*.121,0,5,1.65)}else{const q0=at<.44?1:-1;for(let zo=0;zo<6;zo++){const ca=(zo+.7)*Xe/6;t1(.151*q0,.475,qe*.672,1.56,Ue*.162,ca,9,1.64),t1(-.151*q0,-.475,qe*.67,1.56,Ue*.16,ca,9,1.45)}}}else if(V(e0-qe*.135,t0+Ue*.187,qe*.4,a(1.1,4.1),Ue*.37,fe+Xe,5,a(.91,1.64),1),V(e0+qe*.29,t0,qe*.17,1.9,Ue*.52,fe+Xe,5,.9,2),at<.32&&!oe){const E0=Xe*(.76+at*2.57);t1(.29,-.256,qe*.507,E0,Ue*.61,0,at<.13?2:0,1.12,0,!0)}}}for(const E of[-1,1]){for(let U=2;U<j-2;U++)F[U+(E<0?0:_-1)*j]&&V(-y/2+(U+.5)*N,E*(g/2-2.6),N,27,6,fe-26,9,.84);for(let U=2;U<_-2;U++)F[(E<0?0:j-1)+U*j]&&V(E*(y/2-2.7),-g/2+(U+.5)*P,6,28,P,fe-27,9,.84)}}for(let w=0;w<10;w++){const m=-3030+68*w,y=2055+32*Math.cos(w);l(m,y,64,28,466,-20,0,9,.86);for(let g=0;g<26;g++)l(m+a(-23,23),y+a(-170,98),5,a(4,13),17,9,0,g%2?8:2,a(.51,1.21),1);for(const g of[-1,1])l(m+13*g,y+152,5,71,8,7,0,8,.85,0,!0);l(m,y+211,11,8,175,66,0,8,1,0,!0),l(m,y+151,39,12,38,48,0,5,1.3,1)}const[M,k,z,S]=Xl,T=ie(1478);for(let w=0;w<32;w++){const m=k+S*((w+.5)/32-.5);for(let y=0;y<4;y++)l(M+z*((y+.5)/4-.5),m,z/4+.19,30,S/32+.16,fe-30,0,10,.81);for(const y of[-1,1]){l(M+y*272,m,59,.17,S/32,fe,0,4,.71),w%4===0&&l(M+y*160,m,264,.23,37,fe,0,4,.72),l(M+y*48,m,2,.27,S/32,fe,0,4,.75,1),l(M+y*272,m,.4,.04,S/32,fe+.235,0,8,1.35,1),w%4===0&&l(M+y*162,m,220,.04,.55,fe+.241,0,8,1.31,1);for(let g=0;g<6;g++)l(M+y*52,m+g*20-51,.52,.55,.53,fe+.22,0,6,w===30?4:1.8,1);if(w>1&&w%2===0&&w<29){const g=y<0||w>=24,A=g&&(w===8||w===18||w===26),C=A?86:g?T(136,241):T(194,275),D=A?62:g?T(126,182):T(58,116),q=g?T(15,31):T(19,24),I=M+(670-.5*C)*y,V=M+(670-C)*y;l(I,m,C,q,D,fe,0,g?0:1,T(.64,1.07),0,!0),n++,g||l(V,m,D*.94,q+2,D+9,fe,0,3,1.06,4,!0);const j=g?10:4;for(let _=0;_<6;_++){const N=_/6-.5,P=j*(1-4*N*N),F=j*(1-4*(N+1/6)**2);l(I,m+(N+1/12)*D,C+4,2.4,D/6+.32,fe+q-1+(P+F)*.5,0,5,_===2&&!g?.41:1.41,0,!0,(F-P)*6/D),g&&l(V,m+(N+1/12)*D,3,q*.83,D/6-.94,fe,0,5,.22,1)}for(const _ of[-1,1])if(l(I,m+_*D*.473,C+6,3.2,4.6,fe+q,0,9,1.21,1),!g)for(let N=0;N<3;N++){const P=I+(N-1)*C*.26;l(P,m+_*(D*.5+14),7,6,36,fe+5,0,5,1.56),l(P,m+_*(D*.5+31),8,12,8,fe,0,3,.89,1)}}}l(M,m,94,.31,S/32+.11,fe,0,11,1)}l(M+380,502,28,94,25,fe,0,5,1.06,0,!0),l(M+380,502,43,16,39,102,0,1,.92,0,!0);for(const w of[-1,1]){const m=M+w*670;for(let y=0;y<13;y++){const g=k+(y-6)*242;l(m,g,68,18,242.2,fe,0,1,.79,0,!0),l(m,g,75,2.56,240,26,0,5,1.46),l(m,g,24,4.8,188,28.6,0,1,.835,1),l(m+73*w,g,48,.59,242.4,8,0,4,1.05);for(let C=0;C<9;C++){const D=g+(C-4)*23;l(m+w*c(66,86),D,3,2.8,c(8,14),8.63,0,5,c(.5,1.8),2),l(m+46*w,D,13,13,13,8,0,7,c(.6,1.16))}const A=c(10,25);l(m+128*w,g,49,A,c(94,176),fe,0,y%3?0:2,.77,0,!0),l(m+128*w,g,45,1.4,91,fe+A,0,5,1.19,1),n++}}for(const[w,m,y,g]of b){const A=Math.hypot(y-w,g-m),C=Math.atan2(y-w,g-m),D=Math.ceil(A/94),q=w===-1230,I=j=>10.5+Math.sin(j*er)**2*Math.min(q?58:45,A*.055),V=(j,_)=>[w+j0(C)*j+z0(C)*_,m-z0(C)*j+j0(C)*_];if(q)for(const j of[.317,.683])for(const _ of[-1,1]){const N=_*18.8,[P,F]=V(N,j*A),E=I(j)+143;if(l(P,F,10.8,E+12,17,-12,C,9,1.58,0,!0),l(P,F,16,32,25,0,C,5,.88),l(P,F,12,4,19,E-12,C,6,1.35),_===1){const[U,B]=V(0,j*A);l(U,B,37.8,8,14,E-35,C,9,1.25,0,!0)}for(const U of[-1,1])for(let B=1;B<=11;B++){const K=U*(46+27*B),[O,G]=V(N,j*A+K*.5),W=E-97+B*7.6,Q=I(j+K/A)+3,$=(Q-W)/K;l(O,G,1.43,1.85,Math.abs(K),(W+Q)/2-.92,C,9,1.52,0,!1,$)}}for(let j=0;j<D;j++){const _=(j+.5)/D,N=w+(y-w)*_,P=m+(g-m)*_,F=I(j/D),E=I((j+1)/D),U=.5*(F+E),B=(E-F)*D/A;l(N,P,37,8,A/D+.14,U-6,C,4,.89,0,!0,B),(!q||_<.22||_>.78)&&l(N,P,9,U+15,13,-18,C,9,.85,0,!0),l(N,P,1.11,.8,A/D+.1,U+2,C,9,.87,1,!1,B);for(const K of[-1,1]){const O=N+K*18*Math.cos(C),G=P-K*18*Math.sin(C);l(O,G,1.4,3,A/D+.12,U+1,C,9,1.2,1,!1,B),l(O,G,1.1,6,1.1,U+1,C,5,1,1),l(O,G,1.8,1.4,3,U+7,C,6,.63,1)}}}for(const[w,m,y]of d){l(w,m,2*y,34,2*y,-24,0,9,.81),l(w,m,1.81*y,1.2,1.81*y,10,0,4,.9);for(const g of[-1,1])l(w+y*g*.89,m,2,1.7,1.4*y,10,0,6,.68,1),l(w,m+y*g*.89,1.4*y,1.7,2,10,0,6,.68,1)}n+=Il(l,t);for(const[w,[m,y,g,A]]of h.entries()){let q=function(I,V,j,_,N,P,F=1,E=0,U=!1){l(m+I*g*j0(C),y-I*g*z0(C),g*V,N,g*j,_,C,P,F,E,U)};const C=a(-.5,.5),D=A/10;if(l(m,y,g*1.84,32,g*2,10,C,3,1,0,!0),n++,w%3===0){for(const I of[-1,1]){const V=A*(I>0?.87:1);q(.53*I,.62,1.03,30,V,3,.94,0,!0),q(.83*I,.084,1.08,30,V+11,9,1.25);for(let j=1;j<=7;j++)q(.53*I,.661,1.05,27+V*j/7,3.8,5,1.52);q(.53*I,.41,.64,30+V,12,5),q(.83*I,.046,.09,41+V,2,6,2)}for(const I of[.29,.76])q(0,.5,.7,30+A*I,19,1,1.29,0,!0),q(0,.54,.74,47+A*I,4.2,9,1.3);continue}if(w%3===2){for(let I=0;I<4;I++){const V=A*(1-I*.135),j=(I-1.5)*.417;q(j,.425,1.36-I*.081,30,V,1,.77+I*.07,0,!0),q(j,.47,1.41-I*.081,30+V,3.5,9,1.1),q(j-.19,.046,1.39-I*.081,29,V+13,5,1.54),q(j,.28,.68,33+V,6,5)}continue}for(let I=0;I<10;I++){const V=I/10,j=1.49-.41*V-.51*V*V,_=30+D*I,N=C+V*(A>500?.53:.19);l(m,y,g*j,D+2,g*j*.94,_,N,1,.78,0,!0),l(m,y,g*(j+.03),2.5,g*(j+.03)*.94,_+D-3,N,5,1.3,0);for(const P of[-1,1]){const F=m+P*.454*g*j*j0(N),E=y-P*.454*g*j*z0(N);l(F,E,7,D+3,g*j*.98,_,N,9,1.54,0),l(F,E,9,1.8,g*j,_+D-1,N,6,.38,1)}}l(m,y,g*.46,44,g*.51,29+A,C,5,.81,0,!0),l(m,y,4,A*.12,4,65+A,C,9,.94,0,!0),l(m,y,5.1,5.2,5.1,65+A*1.12,C,6,3.2,0)}for(let w=0;w<32;w++){const m=-3850+w*189;if(w%8<3)continue;const y=m<-2350?1930:m<-860?2350:m<500?550:2110;if(Fo(m,y+95)>-1||Math.abs(m)<700)continue;const g=a(108,302);l(m,y,31,29,g,-22,.02,9,.97),l(m,y+g*.31,18,9,g*.21,7,.02,2,1.14,1)}for(let w=0;w<142;w++){const m=a(-7660,6810),y=a(500,6200);if(Fo(m,y)>-4||y<2500&&m<2370)continue;const g=a(24,99),A=a(-2.6,1.8);l(m,y,g*.24,6,g,-2,A,5,.52),l(m,y,g*.21,1.47,g*.92,3.8,A,9,1.4),l(m+g*.23*z0(A),y+g*.23*j0(A),g*.189,8,g*.34,5,A,3,1.36),l(m+g*.23*z0(A),y+g*.23*j0(A),1.2,11,1.2,12,A,5,1,1)}for(const[w,m,y,g]of[[587,1251,26,-.16],[-902,1460,33,-.139],[1235,1955,31,1.41],[-1734,2245,39,1.43]])for(let A=-y;A<=y;A++){const C=o(8,17),D=A*17,q=o(-29,28),I=w+D*z0(g)+q*j0(g),V=m+D*j0(g)-q*z0(g);I<0&&V<1150||I>0&&V<1180||l(I,V,C,o(9,23),C*.94,9,g,7,o(.67,1.21))}function R(w,m,y,g,A){const C=y*o(.24,.34),D=y*.116;l(w,m,C,D+.36,y,-.36,g,12,o(.77,1.57),y<14?1:0),l(w-y*.112*z0(g),m-y*.112*j0(g),C*.71,D*.77,y*.43,D-.06,g,5,1.86,1),l(w-y*.081*z0(g),m-y*.081*j0(g),C*.76,.32,y*.38,D*1.71,g,9,1.95,1),A&&l(w,m,.23,y*.99,.23,D,g,9,1.86,1)}for(const[w,m,y,g]of[[520,1350,-1,-.16],[-926,1580,1,-.139],[-964,1960,1,-.139],[1130,2017,1,-1.73]]){let A=function(V,j){return[w+j0(g)*V+z0(g)*j,m+j0(g)*j-z0(g)*V]};const[C,D]=A(y*60,0);l(C,D,6,2.7,328,-1.32,g,9,1.3);const[q,I]=A(-y*67,0);l(q,I,256,3.3,9,2.4,g,9,1.43);for(let V=-2;V<6;V++){const[j,_]=A(-y*V*24,0);l(j,_,3,20,4,-16,g,5,.76)}for(let V=-3;V<=3;V++){const[j,_]=A(y*146,V*46);if(!(Fo(j,_)>-2)){l(j,_,182,2.3,4,-1.15,g,5,1.8);for(let N=0;N<14;N++)for(const P of[-1,1]){if(o()<.31)continue;const F=o(9,19),[E,U]=A(y*(71+12*N),V*46+P*(3+F*.5));R(E,U,F,g+o(-.13,.13)+(P<0?er:0),o()<.56)}}}}for(let w=0;w<95;w++){const m=o(-2120,2400),y=o(2290,4310);Fo(m,y)<-4&&!(m<-775&&y<2490)&&R(m,y,o(10,33),o(-2.82,.4),w%4===1)}for(const w of[-1,1]){const m=w*.012;for(let g=0;g<24;g++){const A=-1220+g*75,C=31+.012*(A+1150),D=-348+w*(C+10);l(D,A,20,22,75.2,-14,m,9,.92,0,!0),l(D,A,15,.46,75.1,8,m,4,1.77,1),l(D-w*9,A,.83,1.18,75.09,8,m,9,1.39,1);for(let q=0;q<5;q++){const I=A+q*15-30;if(Math.abs(I+480)<25||Math.abs(I-184)<11||Math.abs(I+977)<11)continue;const V=o(7,13);l(D+w*6,I,V,o(11,21),V,8,m,7,o(.86,1.51)),g>10&&l(D+w*16,I,7,o(7,13),8,6,m,7,o(.68,1.09))}if((g+w)%3===1&&g!==10){l(D-w*12,A,5,1.5,61,-.5,m,5,1.66);for(let q=-1;q<=1;q++)R(D-w*19,A+q*19,o(10,16),m,o()>.5)}}const y=-348+w*170;l(y,489,206,25,105,-17,0,9,1.32,0,!0),l(y,486,192,1.29,73,8,0,4,.863),l(y+w*27,480,93,13,49,8,0,3,.846,0,!0),l(y+w*27,479,108,2.48,56,21,0,9,1.62);for(let g=0;g<5;g++){const A=y+w*(g*36-77);l(A,572,6,14,92,-10,0,9,.86),g%2&&R(A+10,583,41,.01,!1),l(A,524,2.1,12,2.1,8,0,5,.81),l(A,524,2.4,1.61,2.4,20,0,6,1.1)}}for(const w of[184,-977]){const m=2*(55+.012*(w+1150));l(-348,w,m,4,12,6,0,9,1.16,0,!0);for(const y of[-1,1])l(-348,w+y*5.68,m,1.37,.63,10,0,5,.98)}return e.plot(Rt.x,Rt.z,2.36*Rt.a,2.36*Rt.b,0,11),e.plot(Rt.x,Rt.z,1.73*Rt.a,1.73*Rt.b,0,69),n+=Gl(e,l,(w,m,y,g)=>x(w,m,y,g)||!v.vacant(w,m,y,g),t),{zones:u,buildings:n,obstructed:i,levels:e.levels}}function e2(){const t=[],e=[],a=[];for(let s=0;s<3;s++){const c=s*2.094,u=t.length/3,p=Math.sin(c),f=Math.cos(c);for(const[r,i]of[[0,0],[1,0],[0,1],[1,1]]){const n=(r-.5)*1.32,l=s===2?(i-.57)*1.08:0;t.push(p*n+f*l,s===2?.11+(i-.5)*.39:i-.5,f*n-p*l),a.push(r,i)}e.push(u,u+1,u+2,u+2,u+1,u+3)}const o=new P0;return o.setIndex(e),o.setAttribute("position",new Ae(t,3)),o.setAttribute("uv",new Ae(a,2)),o}function t2(t){return new we({side:gt,uniforms:t,vertexShader:`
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
    ${as}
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
    }`})}const ya=`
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
}`,tr=`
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
`+as+ri+Gi+`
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
}`,or=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler2DShadow cityDepth;
uniform vec3 sun;
varying vec4 clip;
varying vec3 wp,N,building;
`+as+`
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
}`;function o2(){const t=new Gr(.612,0),e=t.attributes.position,a=new Map,o=[],s=[],c=L();for(let f=0;f<e.count;f++){c.fromBufferAttribute(e,f);const r=c.toArray().join(",");a.has(r)||(a.set(r,a.size),o.push(c.x,c.y,c.z)),s.push(a.get(r))}t.dispose();const u=new P0,p=new Ae(o,3);return u.setIndex(s),u.setAttribute("position",p),u.setAttribute("normal",p),u}function a2(t,e,a,o,s,c,u){const p=new Yo(e.levels,Wt,Wt,ta);p.generateMipmaps=!0,p.minFilter=oa,p.magFilter=aa,p.needsUpdate=!0,u.cityRoof.value=p;const f=Math.min(o.shadowSize,3072),r=Ws(f,7310,28400,s),i=Array.from({length:3},()=>new Zo(0,0,1,0)),n=new we({vertexShader:ya,fragmentShader:tr,uniforms:{...u,cityDepth:{value:r.map},cityProjection:{value:r.matrix},pitch:{value:1/f},sun:u.solar,toCity:{value:new Wr().setFromMatrix4(new De().makeRotationFromQuaternion(t.quaternion)).transpose()},runway:{value:Tn},departing:{value:i}}}),l=new we({vertexShader:ya,fragmentShader:or,uniforms:n.uniforms}),h=new Re,d=new Re,b=[],v=new Kr(1,1,1),x=new xl(.5,.5,1,16),M=o2(),k=new De,z=L(),S=new ge,T=L(0,1,0),R=L();for(const A of e.zones.values())for(let C=0;C<A.length;C++){const D=A[C],q=B=>Math.max(B[4]+Math.min(30,B[1]*.32),Math.min(B[3],B[5])*.23),I=C===0||C===4,j=I?q:([,,,B,K,O])=>Math.max(Math.min(B,K),Math.min(K,O),Math.min(B,O));if((I||C===1)&&D.sort((B,K)=>j(K)-j(B)),!D.length)continue;const _=new P0,N=C===3?M:C===4?x:v;N.index&&_.setIndex(N.index);for(const B of["position","normal"])_.setAttribute(B,N.attributes[B]);N.attributes.uv&&_.setAttribute("uv",N.attributes.uv);const P=new Ko(new Float32Array(D.length*4),4);_.setAttribute("parcel",P);const F=new v1(_,n,D.length);let E=0;for(const[B,K,O,G,W,Q,$,J,oe,be,H]of D){if(k.compose(z.set(B,K,O),S.setFromAxisAngle(T,$),R.set(G,W,Q)),J>=9||J===4||W<2&&J>=6){const X=k.elements;X[1]-=(B*X[0]+O*X[2])/tt,X[9]-=(B*X[8]+O*X[10])/tt}H&&(k.elements[9]+=H*Q),F.setMatrixAt(E,k),P.setXYZW(E++,J,oe,be,+(C===4))}F.computeBoundingBox(),C===3&&F.boundingBox.expandByScalar(20),F.boundingSphere=F.boundingBox.getBoundingSphere(new ss),F.castShadow=I||C===3,F.renderOrder=16+C,h.add(F);const U={mesh:F,lod:C,heights:I||C===1?Float32Array.from(D,j):null};if(b.push(U),I){const B=new v1(_,l,0);B.instanceMatrix=F.instanceMatrix,B.count=F.count,B.boundingSphere=F.boundingSphere,d.add(B),U.proxy=B}}const w=Hl(h,new we({vertexShader:ya,fragmentShader:tr,uniforms:n.uniforms,defines:{CIVIC:1},side:gt})),m=new Ve(w.geometry,new we({vertexShader:ya,fragmentShader:or,uniforms:n.uniforms,defines:{CIVIC:1}}));d.add(m),r.draw(a,h,L(-1500,0,-900),c);const y=t2(n.uniforms),g=e2();for(const{mesh:A,lod:C}of b)if(C===3){A.material=y;const D=A.geometry;D.deleteAttribute("normal"),D.setAttribute("position",g.attributes.position),D.setAttribute("uv",g.attributes.uv),D.setIndex(g.index)}return t.add(h),d.matrixAutoUpdate=!1,{mirror:d,update(A,C){if(h.visible=A.lengthSq()<38e3**2,d.visible=h.visible&&A.y<2600,!h.visible)return;m.visible=w.geometry.boundingSphere.distanceToPoint(A)<2400;let D=0;if(A.y<4800)for(const q of C.craft){if(q.death||q.waiting||q.takeoff==null||D>=i.length)continue;const{x:I,y:V,z:j}=q.p,_=V-vo(I,j)-8.31,N=_/Math.max(.09,c.y);i[D++].set(I-c.x*N,j-c.z*N,.33+.052*_,1-ne.smoothstep(_,14,118))}for(;D<i.length;)i[D++].w=0;d.matrix.copy(t.matrixWorld),d.matrixWorldNeedsUpdate=!0;for(const{mesh:q,lod:I,proxy:V,heights:j}of b){const _=I===2?825:I===1?2370:I===3?2490:38e3,N=q.boundingBox.distanceToPoint(A);q.visible=N<_;const P=I===1?q:V;if(!P||!q.visible||V&&!d.visible)continue;const F=Math.max(0,(N-240)*(V?.015:.004));let E=0,U=j.length;for(;E<U;){const B=E+U>>>1;j[B]<F?U=B:E=B+1}P.visible=E>0,P.count=E}}}}function w0(t,e,a,o,s,c,u=[0,0,0],p=!0){const f=c/(e?1.5:1.9),r=e?15934498:12854326,i=16774879;t.at(a,o,s,u,()=>{const n=(d,b,v)=>L(c*(d-.5),v*c*48e-5,f*(b-.5)),l=(d,b,v,x,M,k)=>t.face([n(d,b,k),n(d,x,k),n(v,x,k),n(v,b,k)],M);function h(d,b,v,x=0){const M=(k,z)=>n(d+Math.sin(k)*z*f/c,b-Math.cos(k)*z,3);for(let k=0;k<5;k++){const z=k*Z/5+x;t.face([M(z,v),M(z-.2*Math.PI,.382*v),n(d,b,3),M(z+.2*Math.PI,.382*v)],e?16768834:i)}}if(l(0,0,1,1,r,0),e){h(1/6,.25,.15);for(const[d,b]of[[10,2],[12,4],[12,7],[10,9]])h(d/30,b/20,.05,Math.atan2(5-d,b-5))}else{for(let d=1;d<13;d+=2)l(0,d/13,1,(d+1)/13,i,1);l(0,0,.4,7/13,1124440,2);for(let d=0;d<9;d++)for(let b=0;b<6-d%2;b++){const v=(b+.5+.5*(d%2))*.4/6,x=(d+1)*.054;p?h(v,x,.026):l(v-.01,x-.017,v+.01,x+.017,i,3)}}})}const Ge=4278614,Ne=12501182,$a=15001051,ht=1448225,J0=15113017,pt=11297572,s2=9974044,ii=new M0(3.2,3.14,2.71),p1=new M0(9,.29,.084),mt=[-1,1],ar=(t,e,a)=>L(t*Math.cos(e),t*Math.sin(e),a);function Z0(t,e,a,o,s,c){const u=Math.min(.38,o*.26);t.barrel(0,0,[[e-o*.5,a-1],[e-o*.5,a-u],[e-o*.5+u,a],[e+o*.5-u,a],[e+o*.5,a-u],[e+o*.5,a-1]],s,c)}function n2(t,e,a){const s=Z/16;if(t.at(53*a,0,43,[0,a*.038,a*.12],()=>{t.coat(()=>{for(let c=0;c<16;c++){const u=c*s;for(const p of mt){const f=(i,n)=>ar(i,u+n*s,p*(.33+n*.31)+(n===.5?-.45:0)),r=(i,n,l,h,d,b=0)=>{const v=[f(i,l),f(n,l),f(n,h),f(i,h)];for(const x of v)x.z+=p*b;t.face(p===1?v:v.reverse(),d,[[0,0],[.91,0],[.91,.39],[0,.39]])};for(let i=0;i<(e?2:1);i++){const n=e?i*.5:0;r(2.6,28.6,n,n+(e?.5:1),se(i===1?3349525:2693417,.65+.59*Math.sin(c*27)**2))}if(e)for(const i of[9,14,19,24,28.35])for(const n of[0,.5])r(i,i+.18,n,n+.5,J0,.08)}}},Me.cells),t.coat(()=>{for(let c=0;c<16;c++){const u=s*c;t.at(0,0,0,[0,0,u],()=>{if(t.box(15.15,0,0,27,.51,1.39,J0),e){t.box(6.2,0,0,8,1.17,1.78,J0);for(const p of mt)t.beam([5,0,.24],[24,p*2.26,.33],.39,J0,1.38);t.beam([28.52,0,0],ar(28.52,s,0).toArray(),.35,pt,.59)}})}t.tube(0,0,0,4.18,3.5,J0,16),t.tube(0,0,.25,2.82,3.84,pt,16),e&&t.tube(0,0,.32,1.26,4.1,ht,16)},Me.foil)}),t.beam([a*14,0,36],[a*53,0,41.6],1.38,Ge,2.12),e)for(const c of mt)t.beam([a*16,c*4,28],[a*53,0,41.6],.58,Ne)}function li(t,e,a,o,s,c,u){const p=Math.min(4.4,2.48*a/s);for(let f=0;f<s;f++)t.at(0,0,e,[0,0,Z*f/s],()=>{const r=u?f%4?J0:pt:f%3?9212572:13091506,i=a-p*.48;t.coat(()=>{t.barrel(i,0,[[-o*.48,p*.44],[-o*.39,p*.93],[-o*.32,p],[o*.29,p],[o*.44,p*.72],[o*.47,p*.41]],r,c?10:6,!0)},Me.foil),c&&(t.coat(()=>{for(const n of mt)t.tube(i,0,o*.21*n,p+.12,.57,Ge,10);t.beam([a+2.7,-p,-o*.5],[a+2.8,p,o*.5],.44,Ne,.48),t.tube(i,p+.35,0,.47,o,pt,6),f%2===0&&(t.box(a+2.1,0,o*.22,2.12,p*1.74,o*.24,Ge),t.box(a+3.16,.15,o*.21,.24,p*1.25,o*.18,r))},Me.satin),f%3===0&&t.box(a+3.3,-.16,o*.23,.19,p*.72,.56,f%2?p1:ii))})}function r2(t,e){const a=e?56:24;t.coat(()=>{t.barrel(0,0,[[-51,13],[-50.4,15],[-48.2,19.5],[-46,22],[-41,23.45],[-24,23.5],[-21,23.5],[-4,23.64],[8,23.55],[18,23.5],[20,22.7],[23,18],[24,14]],(o,s)=>o<3?11119011:o>8?8751764:s%7===0?13421252:15197919,a,!0)},Me.satin),t.coat(()=>{t.barrel(0,0,[[-55,12.6],[-54,13.6],[-49.8,13.6]],Ne,a),t.tube(0,0,-53.6,12.55,2.5,ht,a),t.tube(0,0,-55.19,9.4,.79,Ge,a),Z0(t,-51.9,14.61,1.71,14734486,a),Z0(t,-42,23.93,2.5,Ne,a);for(const o of[-30,-19,-7,4,14,19])Z0(t,o,24.1,1.18,o===19?Ge:Ne,a),e&&t.tube(0,0,o-.83,23.74,.328,6645878,a);t.barrel(0,0,[[19,17],[25,16],[43,16],[48,20],[51,20],[53,17]],Ge,a,!0),Z0(t,21,22.5,2.18,ht,a),Z0(t,48.17,20.78,1.6,Ne,a),t.tube(0,0,54,6.2,4,Ne,16),t.tube(0,0,56.11,4.71,.54,ht,16)},Me.metal);for(const o of mt)t.at(0,0,0,[0,0,o===1?0:Math.PI],()=>{if(t.coat(()=>t.box(0,23.33,-24.6,14,1.16,9.2,15197916),Me.ceramic),w0(t,0,0,23.97,-24.6,11.8,[0,0,0],e),t.box(0,23.53,-13.3,13.8,1.1,4.3,1518405),e)for(let s=0;s<16;s++)t.box(s*.74-5.42,24.16,-13.4,.43,.15,s%3?1.7:.94,$a)}),n2(t,e,o);for(let o=0;o<4;o++)t.at(0,0,0,[0,0,Math.PI*.5*o+.74],()=>{t.box(0,23.61,-11.9,2.6,1.48,62.7,Ge),t.coat(()=>{if(t.box(0,24.4,-10.9,2.07,.54,60.2,Ne),!!e){for(const s of mt)t.tube(s*1.42,24.28,-10.98,.24,58.6,Ne,6),t.beam([0,23.4,18],[s*7,17,49],.62,Ne),t.beam([0,23.8,-41],[s*3,13,-52],.69,Ge);for(let s=0;s<9;s++)t.box(.06,24.71,-39+s*6.64,3.68,.82,1.71,s%3?Ne:Ge);t.box(4.32,23.57,-24.12,5.8,2.9,11,ht);for(let s=0;s<12;s++)t.box(4.3,25.1,s*.75-28.27,5.3,.29,.26,Ne)}},Me.satin),t.box(0,24.97,-36.4,1.74,.31,1.45,o%2?ii:p1)});if(li(t,33.9,18.75,23.25,12,e,!1),!!e)for(let o=0;o<24;o++)t.at(0,0,0,[0,0,o*Z/24],()=>{t.box(0,13.9,-54.33,1.56,1.47,2.23,o%4?Ne:pt),t.box(0,19.77,49.4,1.94,2.21,3.74,Ge),o%2&&t.tube(0,22.32,20.8,.4,1.43,12367277,6),o%3===0&&t.hose([[0,21,19],[1,22,24],[3,21,29],[2.28,21.62,36],[0,19,47]],.385,9608881)})}function i2(t,e){const o=Math.PI/20,s=29.7;for(let c=0;c<20;c++){const u=.61+.37*Math.cos(c*Z*.29)**2,p=c*2*o;t.at(0,0,0,[0,0,p],()=>{t.coat(()=>{for(let f=0;f<4;f++){const r=1+f*14.12,i=Math.tan(o)*(s-.52)-.124,n=s-.13*(f%2),l=(d,b)=>L(n,d*i,r+b*6.89),h=c%5===2&&f===2?5513738:f===0&&c%4===0?3349019:1379850;t.face([l(-1,-1),l(1,-1),l(1,1),l(-1,1)],se(h,u),[[0,0],[.196,0],[.196,.831],[0,.831]])}},Me.cells),e&&t.coat(()=>{t.box(29.6,4.624,22,.59,.29,56.13,c%4?pt:J0);for(let f=0;f<4;f++){const r=-5.9+f*14.12;t.box(29.71,0,r,.47,9.31,.235,c%4?pt:Ne);for(const i of mt)t.box(30,i*3.85,r+.58,.45,.72,.75,J0);(c+f)%3===0&&t.box(29.79,-3.47,r+6.8,.61,1.73,.85,Ge)}},Me.metal)})}}function l2(t,e){const a=[[24,-12,-10],[40,-23,-10],[46,-29,0],[73,-38,19],[84,-41,25]];for(let o=1;o<a.length;o++){const s=a[o-1],c=a[o];if(t.coat(()=>t.beam(s,c,o<3?6.14:4.6,o===2?Ne:$a,5.14,e?12:6),o===2?Me.foil:Me.ceramic),e)for(const u of mt){const p=([f,r,i])=>[f,r+u*2.34,i+1.3];t.beam(p(s),p(c),.5,o===3?Ge:pt)}}for(const[o,s,c]of a.slice(1))t.coat(()=>{t.tube(o,s,c,4.06,6.5,Ne,e?16:8),t.tube(o,s,c,3.37,7.2,Ge,12),e&&t.tube(o,s,c,2.75,7.68,J0,12)},Me.satin),e&&t.tube(o,s,c,1.48,8.13,$a,10);if(t.coat(()=>t.box(85,-42,26,10,6,11,s2),Me.foil),t.box(90.2,-42,25,.79,1.5,3,p1),e){t.hose([[35,-17,-13],[40,-19,-14],[46,-25,-12],[47,-27,-5],[50,-28,1],[61,-34,10]],.49,Ge),t.box(85,-42,19.49,6.78,5.6,2.2,ht);for(const o of mt)t.tube(84+o*2,-42,17.68,.93,3.56,Ne,10)}}function c2(t,e){const a=e?60:20;t.coat(()=>{t.barrel(0,0,[[-47,22],[-44,26],[-37,28.1],[-31,28.6],[-22,29.18],[-19,28.8],[-14,27.8],[-7,29.24],[-6,29.34],[50.74,29.31],[54,26.8],[55,20.2]],(o,s)=>o>=8?o===8?4269850:Ge:o===7?J0:s%8===0?12552777:s%11===2?11313533:Ne,a,!0),Z0(t,-35.7,28.9,1.85,14143157,a),Z0(t,-19.6,29.33,2.4,6045739,a),Z0(t,-7.25,30.1,3.45,J0,a),Z0(t,51,30.12,2.06,pt,a)},Me.foil),i2(t,e),t.coat(()=>{t.barrel(0,0,[[-49,4.4],[-48.8,12],[-48.3,18],[-47,22],[-45,23.65]],(o,s)=>s%10?14342350:Ne,a,!0)},Me.ceramic),t.coat(()=>{Z0(t,-45,25.6,2.4,Ne,a),Z0(t,-47,23.31,1.64,Ge,a),Z0(t,-49,5.11,1.29,Ne,24),t.tube(0,0,-49.85,4.23,1.12,ht,24),t.tube(0,0,55.8,18,5,Ge,a),t.tube(0,0,58.3,13,1.76,ht,24)},Me.satin),t.tube(0,0,-50.46,1.43,.31,p1,16),li(t,-14,28.3,8.12,20,e,!0);for(let o=0;o<4;o++)t.at(0,0,0,[0,0,.43+Z*o/4],()=>{t.coat(()=>{if(t.barrel(18,0,[[-55,2.9],[-52,3.27],[-50,2.44],[-46.21,3.6]],s=>s===1?pt:Ne,14,!0),t.tube(18,0,-55.29,2.41,.91,ht,12),!!e){t.tube(18,0,-55.67,1.87,.54,857379,12),t.box(28.1,.5,-28,4.28,6.54,12.22,Ge),t.box(30,.5,-28,1.17,5.95,11.24,J0),t.box(30.67,0,-28,.45,3.9,8.8,2170651),t.tube(9,0,-49.27,1.51,2.8,Ge,12);for(const s of mt)t.hose([[17,0,-50],[13,s*3,-49.64],[7,s*8,-49.51],[3,s*10,-49.45]],.23,Ne,6,6),t.beam([20,s*6,-48],[9,s*2,-49],.29,Ge)}},Me.metal),e&&t.tube(9,0,-50.64,.95,.5,o%2?p1:ht,12)});for(const o of mt)t.at(0,0,0,[0,0,o>0?0:Math.PI],()=>{if(t.box(0,28.85,-27.8,14,2.55,10.9,14539468),w0(t,1,0,30.19,-27.82,12.8,[0,0,0],e),!!e)for(let s=0;s<10;s++)t.at(0,0,0,[0,0,.17+s*Z/20],()=>{t.box(24.7,0,-45.52,2.4,2.34,2.86,s%2?Ne:pt),t.box(26,0,-44.16,1.75,1.29,3.45,ht),s%3===0&&t.box(29.1,0,-26,2.39,1.78,8.99,$a),t.tube(19,0,-48.5,.57,2.14,Ge,8),s%2===0&&t.box(29.6,0,51,1.51,1.72,1.31,p1)})});l2(t,e)}const Ha=[-1,1],ct=15526882,Wa=2105639,p0=4474442,ft=11054257,z1=12223295,Ka=1053724,uo=[Math.PI/2,0,0];function f2(t,e){const a=e?13351840:ft,o=e?5522492:4276549,s=e?13515296:12683577;t.coat(()=>{t.barrel(0,0,[[-6.3,.91],[-6.1,1.18],[-5.6,1.18],[-5.16,1.74],[-4.53,2.02],[-3.14,2.09],[-2.07,1.81],[-1.99,1.59],[-1.85,1.79],[-.62,1.93],[.83,1.81],[1.24,1.7]],(c,u)=>c===6?Ka:u%9?o:p0,28,!0),t.barrel(0,0,[[1.08,1.72],[1.34,1.86],[1.74,1.85],[2.04,1.77],[2.22,1.7]],(c,u)=>u%7===0?s:o,28)},Me.foil),t.coat(()=>{for(const[c,u,p]of[[-6.33,1.08,.15],[-5.8,1.26,.22],[-2.04,1.76,.12],[.92,1.84,.13],[1.86,1.86,.07],[2.27,1.85,.15],[3.72,1.94,.11],[4.81,2.06,.12]])t.tube(0,0,c,u,p,a,24);t.tube(0,0,3.38,1.66,3.55,p0,24),t.tube(0,0,5.14,1.25,.18,ft,24),t.tube(0,0,5.26,.9,.14,Ka,24)},Me.satin),t.coat(()=>{t.barrel(0,0,[[2.25,1.73],[2.42,1.92],[3.65,1.92],[3.97,2.09],[4.71,2.09],[4.95,1.93]],(c,u)=>c===2&&u%3===1?ft:ct,28)},Me.ceramic);for(let c=0;c<14;c++)t.at(0,0,0,[0,0,Z*c/14],()=>{t.box(0,1.94,3.04,.048,.054,1.27,ft),t.box(0,2.09,4.21,.18,.16,.22,c%3?p0:Wa),t.coat(()=>{t.beam([0,1.93,-1.16],[0,1.85,.83],.046,c%2?ft:z1),t.box(0,1.84,1.3,.31,.12,.48,c%4?p0:z1),t.box(.07,1.88,-1.62,.16,.18,.32,z1)},Me.satin),c%2===0&&t.tube(0,1.78,5.02,.156,.47,p0,8)});for(const c of Ha){const u=(c<0?.19:-.32)+(e?.13:0);t.box(c*2,0,1.6,1.04,.56,.59,p0),t.at(2.23*c,0,1.61,[u,0,0],()=>{t.box(4.54*c,0,0,9.16,.085,e?1.47:1.28,ft);const p=e?6:5,f=8.92/p;for(let r=0;r<p;r++){const i=c*(.12+f*(r+.5));t.coat(()=>t.box(i,0,0,f-.047,.113,e?1.41:1.22,r%3?2568266:3225678),Me.cells);for(let n=1;n<4;n++)t.box(i+c*f*(.25*n-.5),0,0,.014,.119,1.24,10132370);t.box(i-c*f*.5,0,0,.028,.14,1.27,z1)}for(const r of Ha)t.box(c*4.53,0,r*(e?.73:.64),9.14,.11,.039,14407362)}),t.tube(1.21*c,1.21,-.37,.236,.91,Wa,10,uo),t.tube(1.21*c,1.72,-.37,.184,.11,z1,12,uo),t.beam([c*1.4,.7,-2.72],[c*2.47,1.48,-2.27],.17,a),t.tube(c*2.47,1.48,-2.27,.32,.82,p0,10),t.box(c*1.91,.35,-.72,.095,.61,.86,s)}t.tube(0,1.89,.06,.54,.32,p0,18,uo),t.tube(0,2.075,.06,.49,.13,ft,18,uo),t.coat(()=>t.tube(0,2.16,.06,.414,.076,ct,18,uo),Me.ceramic),t.box(0,1.922,3,.985,.053,.71,ct),w0(t,e,0,1.95,3,.83,[0,0,0],!1),t.beam([-.82,1.94,-3.36],[-2.87,2.5,-4.12],.065,ft),t.tube(-2.87,2.5,-4.12,.24,.7,6318667,10,[0,1.57,0])}function d2(t,e){const a=e?12136737:4741491;t.coat(()=>{t.fair([[-15.24,.47,-.49,.52],[-14,1.5,-1.26,1.34],[-11.85,2.31,-1.8,2.05],[-9.44,2.57,-2.06,2.38],[-7.15,2.65,-2.14,2.49],[-6.3,2.68,-2.14,.24],[9,2.67,-2.01,.24],[10.12,2.67,-1.89,2.25],[12.48,2.33,-1.56,2.18]],(o,s)=>!o||s>=5?p0:ct,.79,16,2);for(const o of Ha){const s=e?8.6:10.75;t.plate([[1.7,-8.5],[4,-.93],[s,8.22],[s,10.69],[6.1,10.09],[1.78,10.55]].map(([c,u])=>[c*o,u]),-1.81,-1.2,Wa,.052),t.plate([[1.85,-7.1],[3.82,-.4],[s-.23,8.45],[s-.23,10.27],[5.8,9.79],[1.8,10]].map(([c,u])=>[c*o,u]),-1.48,-.97,ct,.055),t.fair([[6,.22,.03,.65,0,o*1.74],[9,1.12,.04,2.46,0,o*2.17],[13.1,1.04,.64,2.26,0,o*2.21]],(c,u)=>u===4?p0:ct,.75,12)}},Me.ceramic),t.barrel(0,1.98,[[-11.74,.91,.39],[-10.56,1.79,.98],[-9.91,1.89,1.12],[-8,1.46,.78],[-7.19,.85,.46]],(o,s)=>o===0||o===1?Ka:ct,16,!0),t.box(0,2.63,-10.39,.14,1.04,1.12,ct),t.box(0,.35,1.5,4.94,.48,15.93,Wa);for(const o of Ha)t.box(2.51*o,.68,1.52,.27,1.86,16.19,ct),t.box(2.23*o,1.52,1.52,.32,.08,16.12,p0),t.at(3.54*o,.82,1.55,[0,0,-o*.39],()=>{t.box(0,0,0,2.16,.18,15.87,ct);for(let s=0;s<7;s++)t.coat(()=>t.box(0,.105,-6.81+s*2.26,1.96,.08,2.2,s===2?ft:13685971),Me.satin)}),t.beam([o*5.25,-.93,9.48],[o*9.08,-.93,9.81],.085,p0),t.tube(1.31*o,-.64,12.81,1,1.87,p0,12),t.tube(1.31*o,-.64,13.78,.86,.21,Ka,12),t.box(2.75*o,1.44,10.19,.69,.39,1.33,a),t.at(o*(e?2.28:0),1.86,11.45,[0,0,e?o===1?1.18:Math.PI-1.18:Math.PI*.5],()=>{(e||o===1)&&t.plate([[0,-4.49],[5.57,-.21],[5.65,2.6],[.09,1.5]],-.26,.26,p0,.1)});w0(t,e,e?-5.9:-6.8,-.96,7.91,2.42,[0,0,0],!1),t.coat(()=>t.tube(0,1.08,3.1,1.44,9.63,ft,20),Me.foil);for(const o of[-1.78,1.04,4.72,7.92])t.tube(0,1.08,o,1.49,.22,p0,20);t.tube(0,1.01,-4.09,1.93,1.95,ft,16,uo),t.tube(0,2.06,-4.09,1.64,.51,ct,16,uo),t.tube(0,2.37,-4.09,1.18,.13,p0,16,uo)}const y0=2304305,pe=4278609,Be=9474186,ho=13224124,Ye=6776930,po=14983485,Et=new M0(2.2,2.45,2.7),qt=new M0(4.1,1.76,.38),wa=new M0(.52,3,6.8),Y1=new M0(8,.19,.037),xo=[-1,1],Go=[Math.PI/2,0,0];function u2(t,e,a){const o=e?14371369:14323765,s=e?6976107:8028548,c=lt,u=920,p=c+u/2;t.box(0,-53,p,466,77,u,pe),t.box(0,115,p,452,78,u,pe),t.box(0,25,c+u,388,110,24,s),t.box(0,-14,p,365,1,u,6053211),t.box(0,73,p,370,9,u,y0);for(const f of xo){t.box(196*f,27,p,42,108,u,pe),t.box(178*f,32,p,17,79,u,s),t.box(122*f,4,c,32,38,20,Be),t.box(131*f,15,c+2,26,83,20,s),t.box(f*112,-11,p,8,7,u,o);for(let r=0;r<12;r++){const i=c+38+76*r;if(t.box(f*123,23,i,92,4,72,pe),t.box(f*123,29,i,82,9,65,y0),t.box(f*83,29,i,3,3,61,r%3?Et:po),t.beam([f*147,16,i-34],[f*84,67,i-34],7,s,8),t.box(f*51,66,i,9,4,50,Et),t.box(f*31,-13.26,i,1,.21,65,o),!!a){t.box(125*f,-9,i,55,11,52,3619905),t.box(f*158,1,i,17,33,61,y0),t.box(f*120,18,i,92,3,63,6120288),t.box(f*115,15,i,81,1.3,53,s),t.box(f*101,13.8,i,8,1.6,31,r%4?qt:wa),t.box(f*77,19.7,i,2,4.5,72,o),t.box(f*80,21,i,1,1,28,qt),t.box(f*168,39,i,5,21,66,2106668);for(let n=0;n<6;n++)t.box(f*80,29,i-30+12*n,3,11,1.4,s),t.box(f*(83+n*5.5),54+n*2,i,4,4,71,pe);t.box(f*162,24,i-31,31,96,8,s),t.beam([f*144,-14,i-31],[f*114,34,i-31],6,Be,6),t.beam([f*121,23,i-29],[f*76,70,i-29],8,pe,8),t.beam([f*89,67,i-31],[f*39,61,i-31],7,Be,6);for(let n=0;n<3;n++)t.tube(f*(46+n*5),62,i,1.35,76,n===1?o:Ye,8),t.box(f*(13+16*n),67,i,14,6,68,pe),t.box(f*(8+13*n),62,i-27,9,4,6,n===0?Et:s),t.box(f*25,-13.25,i+23*n-24,1.05,.24,4,wa),t.box(f*70,-13.2,i+21*n-25,1,.4,3,qt);if(r%3===2){t.box(f*57,51,i,51,6,15,o);for(let n=0;n<5;n++)t.box(f*(39+5*n),48,i+2,2.3,2.3,11,pe,[0,0,.64]),t.box(f*(36+5*n),49,i-7.6,1.9,5,1,po,[0,0,.64]);t.box(f*36,50,i+8,6,2,1.6,qt),t.tube(f*71,45,i,1.35,12,Be,8,Go),t.box(f*71,38,i,14,4,7,Ye),t.box(f*71,37,i+4,11,1,.5,Et)}t.box(f*12,-13.38,i,6,.19,74,2041388),t.box(f*12,-13.23,i,.52,.23,71,Be),t.box(f*13.6,-13.23,i,.35,.23,71,Be),t.box(f*2.5,-13.36,i,.42,.23,70,ho),t.box(f*34,-13.37,i,1.35,.24,67,ho),t.box(f*48,-13.25,i-5,19,.35,1.7,ho,[0,-f*.42,0]),t.box(f*42,-13.3,i+8,12,.3,2.6,o);for(let n=0;n<4;n++)t.box(f*18,-13.23,i+5*n-24,3.4,.21,.47,n===3?po:ho),t.box(f*44,-13.21,i+4.3*n+13,8,.295,1.6,n%2?y0:po,[0,-f*.46,0]);t.box(f*77,-12,i,4,4,61,y0),t.box(f*69,-10,i,3.1,9,8,o),r%2===0&&(t.box(f*95,-6,i,12,14,34,Ye),t.tube(f*95,-2,i,5,35,Be,10))}}for(let r=0;r<11;r++)t.box(f*(13+r*19),78,c-4,15,3,5,r%3?Et:Y1),t.box(f*(7+r*10),-13,c+12,4,1,19,ho);t.box(f*110,30,c+3,2,65,3,wa),t.box(f*59,64,c,99,3,4,wa);for(let r=0;r<8;r++)t.box(f*151,3+8*r,c-5,9,5,9,r%2?Y1:pe);a&&w0(t,e,f*82,29,c+34,15,[Math.PI/2,0,f*Math.PI/2])}if(a){for(let f=0;f<26;f++)t.box(0,-13.189,c+f*34+10,1.1,.38,17,po);for(let f=1;f<13;f++){const r=c+76*f-74;t.box(0,66,r,179,6,5,s),t.box(0,61,r,84,6,5,pe),t.box(0,59,r-3.3,43,1.3,1.2,qt)}}}function ci(t){const e=[];for(const a of xo){for(let o=0;o<3;o++)e.push([a*(72+o*139),0,t?2375:2520,o===2?48:60]);for(let o=0;o<2;o++)e.push([a*(125+o*112),-106,t?2300:2460,40]);e.push([a*(t?602:502),12,t?1770:2110,62])}return e}function h2(t,e,a,o,s,c,u){const p=u?24:12;t.at(e,a,o,[0,0,0],()=>{t.coat(()=>t.lathe(0,0,[[-5*s,s],[-3*s,1.42*s],[-1.4*s,s],[-.7*s,.79*s],[0,s],[-.09*s,.79*s],[-.62*s,.61*s]],f=>f===2?pe:f>3?Ye:Be,p,!1),Me.satin),t.tube(0,0,-.4*s,.7*s,.11*s,c?new M0(13,1.7,.48):new M0(3,9,22),p);for(let f=0;f<(u?7:2);f++)t.tube(0,0,-(1.24+f*.3)*s,s*(1+f*.08),s*.11,f===4?po:pe,p);if(u)for(let f=0;f<16;f++){const r=f*Z/16;t.box(s*.944*Math.cos(r),s*.944*Math.sin(r),-s*.32,s*.141,s*.25,s*.63,Ye,[0,0,r])}})}function Ms(t,e,a,o,s,c,u){t.at(e,a,o,[0,0,0],()=>{t.fair([[-238,41,-78,7],[-88,59,-93,s*.63],[96,77,-99,s],[182,29,-73,67]],pe,.4,12,2);for(let p=0;p<6;p++){const f=73+13*(p%3),r=s*(.29+p*.121);if(t.hull([[-94+p*15,f*.74,r,r+22],[13,f,r,r+28],[149,f*.73,r-16,r+26]],p===4?u?8464672:2175569:ho),t.box(0,r+7,-96+p*15,f*1.5,4,6,y0),c)for(let i=0;i<16;i++)t.box((i-7.5)*f*.09,r+8,-100+p*15,f*.066,2.5,2,i%5?qt:pe)}for(const p of xo)if(t.box(p*80,s*.82,40,29,s*.44,41,Be),t.box(p*82,s*1.11,40,6,s*.27,8,pe),t.box(p*82,s*1.254,40,5,5,5,Y1),t.tube(p*112,s*.811,47,22,49,Be,10,[0,Math.PI/2,0]),c)for(let f=0;f<7;f++)t.box(p*93,s*.65,35+f*11,8,61,6,f%2?y0:Ye);t.tube(0,s*1.09,51,15,.36*s,Be,10,Go),t.tube(0,s*1.247,51,34,11,pe,12,Go),t.box(0,s*1.36,51,4,.22*s,4,ho),t.box(0,s*1.47,51,5,6,5,Y1)})}function p2(t,e,a,o,s,c,u){const p=ie(12569+a*608+o),f=a?38:17;for(let l=0;l<3;l++){const h=e[l],d=e[l+1],b=z=>z[5]+o*z[1]*(a?.91:.978),v=b(d)-b(h),x=Math.hypot(v,d[0]-h[0]),M=Math.atan2(v,d[0]-h[0]),k=Math.max(1,Math.round(x/(a?189:141)));t.at((b(h)+b(d))*.5,0,(h[0]+d[0])*.5,[0,M,0],()=>{if(!l){t.box(0,-12,0,f+30,47,x*.9,c),t.box((16+f*.5)*o,-12,0,6,6,x*.63,Et);return}const z=a?74:83;t.box(-o*8,-3,0,2*f+47,z+8,x+3,y0),t.box(o*f,-z*.44,0,61,17,x,pe),t.box(o*(f+6),z*.43,0,51,12,x,Be);const S=x/k;for(let T=0;T<k;T++){const R=S*(T+.5)-x*.5,w=S*p(.71,.97),m=f+p(9,19);t.box(o*m,6,R,24,42,w,pe),t.box(o*(m+12),9,R,4,10,w*.84,y0),t.box(o*(m+15),10,R,4,3.7,w*.76,(l+T)%3?Et:qt);const y=(T+o+l)%3===0;y&&(t.tube(o*(m+7),-2,R,37,47,Be,12,[0,Math.PI/2,0]),t.tube(o*(m+32),-2,R,28,9,c,12,[0,Math.PI/2,0]),t.tube(o*(m+37),-2,R,18,7,pe,10,[0,Math.PI/2,0]));for(const g of xo){const A=p(35,79);t.box((m-13)*o,g*(z/2+5),R,A,22,w,(T+3*l)%7===0?u:T%3?Ye:Be),t.box((m-27)*o,g*66,R+12,A+5,p(18,34),w*.56,T%4?pe:c)}if(s){for(let g=-3;g<=3;g++){const A=R+g*w/7;t.box((m+17)*o,8,A,6,17,p(2,6),T%2?pe:Ye),t.box((m-8)*o,57,A,49,p(4,19),p(7,12),p()>.46?Be:y0),t.box((m+18)*o,-27,A,12,p(7,21),9,g%2===0?Ye:y0)}t.box((m+12)*o,37,R-S*.41,27,32,14,c),t.beam([(m+7)*o,-51,R-w*.49],[(m+20)*o,36,R-w*.214],7,Be,9),y||t.box((m+23)*o,-12,R,9,8,w*.54,Ye)}}})}const r=e[1],i=r[5]+o*r[1]*.51;t.box(i,r[2]+8,r[0]+115,76,61,176,Ye);const n=o===1?134:81;t.tube(i,r[2]-n*.5,r[0]+108,5,n,pe,7,Go),t.tube(i,r[2]-n,r[0]+108,6,7,Y1,7,Go);for(let l=0;l<3;l++)t.box(i,r[2]-n*(.32+.178*l),r[0]+108,13,11,52-l*9,l===1?c:Be),t.box(i,r[2]-n*(.32+.178*l),r[0]+86+l*4,6,4,9,Et)}function m2(t,e){const a=new te(84,955+t),o=a.rand,s=t?12696742:12896454,c=t?9971485:2570323,u=t?po:11482917,p=(r,i)=>i===6?pe:i===2&&r%4===1?c:i===0||i===4?Ye:s;if(a.fair([[-1500,234,-135,150],[-880,424,-202,223],[280,493,-261,231],[980,491,-243,238],[2020,450,-190,188],[2230,319,-158,113]],p,t?.62:.36,24,2),u2(a,t,e),e){const r=a.tile;a.tile=5.4;for(const i of xo)a.beam([i*122,4,lt],[i*99,4,lt-36],3.1,pe,6),a.beam([i*122,-11,lt],[i*99,3,lt-35],1.4,Be,3.2),a.box(99*i,5,lt-32,19,3,12,pe),a.box(99*i,6.6,lt-32,21,.4,2,po);a.at(-99,11.9,lt-32,Go,()=>f2(a,t)),a.at(99,8.52,lt-32,[0,-.23,0],()=>d2(a,t)),a.tile=r}const f=[];for(const r of xo){const i=t?[[-2670,24,-28,14,.2,417],[-2380,120,-99,87,.2,379],[-1760,205,-127,111,.2,396],[-1160,278,-141,183,.2,455],[-230,293,-188,155,.2,477],[930,258,-141,171,.2,469],[1420,217,-110,122,.2,492],[1660,97,-74,94,.2,598]]:[[-2450,46,-73,19,.25,293],[-2300,130,-109,110,.3,343],[-1600,175,-117,129,.25,371],[-1040,224,-146,153,.2,380],[560,212,-164,163,.25,422],[1330,193,-127,144,.23,414],[1760,145,-117,132,.25,470],[2010,83,-78,97,.24,502]];for(const l of i)l[5]*=r;if(f.push([i,r]),a.fair(i,p,t?.64:.31,e?24:12,e?3:1),t){for(const l of[-1,1]){const h=(d,b)=>d===1||d===5?c:b===2?s:Ye;a.fair([[-1830,21,0,19,0,463*r],[-1220,124,21,124,0,664*r],[-721,158,4,115,0,845*r],[-90,157,-31,72,0,926*r],[712,150,-82,62,0,858*r],[1380,111,-55,36,0,727*r],[1620,42,-26,28,0,599*r]].map(([d,b,v,x,M,k])=>[d,b,Math.min(l*x,l*v)+l*99,Math.max(l*x,l*v)+l*99,M,k]),h,.67,16,e?4:2)}for(let l=0;l<17;l++){const h=-1220+151*l,d=910-230*(h/1230)**2;a.beam([r*479,0,h],[r*d,95,h+179],32,l%5?pe:u,54),a.beam([r*d,95,h],[r*d,-105,h+60],32,pe,45),a.box(r*d,8,h,55,31,91,c)}}else{a.hull([[-1510,54,-25,42,.3,r*581],[-815,112,-87,4,.24,r*690],[1060,92,-88,17,.2,r*701],[1620,66,-32,19,.25,r*550]],c),a.box(r*621,-31,0,167,69,2270,y0);for(let l=0;l<12;l++){const h=-1e3+l*181,d=r*(l%4===0?738:711);if(a.hull([[h,60,-112,12,.25,d],[h+28,90,-142,34,.2,d],[h+137,94,-147,33,.19,d],[h+161,72,-124,22,.26,d]],l%5===0?u:s),a.box(d,-56,h+165,171,72,21,Ye),a.box(d+r*92,-41,h+75,4,15,122,c),a.box(d+r*95,-41,h+87,6,5,87,l%4?Et:qt),e)for(let b=0;b<8;b++)a.box(d+r*91,-84,h+25+b*15,13,31,8,Ye)}}const n=t?731:605;a.box(r*(n-60),12,110,154,107,2620,y0);for(let l=0;l<20;l++){const h=-1270+l*136,d=(n+60*Math.sin(l/20*Math.PI))*r;if(a.box(d,37,h,86,19,131,l%6?Be:u),a.box(d,-27,h,114,26,132,l%3?pe:Ye),a.box(d,5,h,58,58,132,pe),a.box(d+r*32,9,h,9,3,102,l%3?Et:qt),e){for(let b=0;b<10;b++)a.box(d+r*38,-9,h+11*b-55,28,o(5,19),o(3,9),b%2?Be:pe),a.box(d+r*32,9,h+11*b-55,11,5,2,y0);a.box(d+r*21,55,h,27,17,115,c),a.tube(d+r*20,65,h,6,147,pe,8)}}for(let l=0;l<17;l++){const h=-1440+l*181,d=r*(t?478:406),b=130+36*Math.sin((l+1)*.191);if(a.hull([[h,97,80,b,.31,d],[h+32,128,71,b+31,.18,d],[h+167,120,66,b+25,.22,d]],l%7===0?c:se(s,o(.61,1.1))),a.box(d+r*56,b+27,h+96,27,9,112,l%4?c:u),e)for(let v=0;v<5;v++)a.box(d-r*51,b+31,h+44+23*v,o(61,114),o(5,21),18,v%3?Ye:pe)}for(let l=0;l<5;l++)a.box(r*301,117,-2249+139*l,107,39,120,l===2?c:Be),a.box(r*280,138,-2249+139*l,31,5,128,u);a.coat(()=>a.tube(r*231,-177,464,75,3160,Be,12),Me.satin);for(let l=0;l<14;l++){const h=-864+203*l;if(a.box(r*220,-237,h,192,58,149,l%4===0?c:pe),a.box(r*220,-271,h,156,16,136,Ye),a.box(r*217,-280,h,105,6,7,qt),e)for(let d=0;d<5;d++)a.box(r*217,-284,h+21*d-47,116,19,11,pe)}(t||r>0)&&Ms(a,r*(t?484:339),175,t?210:780,t?220:355,e,t),!t&&r<0&&Ms(a,-358,173,1190,166,e,t)}a.hull([[-2451,159,-139,-69],[-2201,230,-197,-68],[-1390,239,-221,-60],[1110,161,-358,-147],[2100,124,-217,-66]],(r,i)=>i===6?c:s),a.hull([[-2413,155,77,108],[-2250,221,82,180],[-1120,262,87,241],[116,233,158,257],[1600,259,175,275],[2040,201,93,145]],(r,i)=>i===2?c:s);for(let r=0;r<19;r++){const i=-2040+r*212,n=i<-1e3?190+(i+2040)*.052:i>1500?259-(i-1500)*.26:251+i*.015,l=161+o(-25,28);a.box(0,n-26,i,l*2,72,198,r===4||r===15?u:s),a.box(0,n+9,i,111,13,205,c);for(const h of xo)if(a.box(h*132,n+9,i,52,22,153,pe),a.box(h*132,n+22,i,33,5,117,Ye),e)for(let d=0;d<8;d++){const b=o(3,23);a.box(h*o(88,157),n+25+b/2,i-80+21*d,o(22,65),b,o(6,21),o()>.5?Be:y0)}}t&&Ms(a,0,259,1020,318,e,t);for(const r of Cn("carrier",t)){const{x:i,y:n,z:l}=r;a.box(i,n-17,l,120,39,101,pe),a.tube(i,n-5,l,34,21,ho,12,Go)}a.box(0,144,-2393,181,56,28,c),w0(a,t,0,143,-2407.7,72,[-Math.PI/2,Math.PI,0],e),a.box(0,285,-655,233,24,149,Ye),w0(a,t,0,298,-655,204,[0,0,0],e);for(const r of xo){const i=r*(t?975:787);a.box(i,0,0,64,173,318,c),w0(a,t,i+r*33,0,0,219,[Math.PI/2,0,-r*Math.PI/2],e),a.box(r*275,-4,2210,252,194,76,pe)}for(const[r,i,n,l]of ci(t))h2(a,r,i,n,l,t,e);for(const[r,i]of f)p2(a,r,t,i,e,c,u);return a}const H1=12040373,cs=14801866,d0=4344400,bo=1646373,et=8422282,Ga=12417592,Qo=12333862,fs=new M0(4,9,19),$o=new M0(15,1.5,.55),v2=new M0(2.3,1.65,.86),qn=[Math.PI/2,0,0],ko=[-1,1];function ds(t,e){return t==="carrier"?ci(e):t==="frigate"?Qi[e].map(([a,o,s,c])=>[a,o*vn(e),s,c]):t==="interceptor"?Xi[e]:t==="special"?ko.map(a=>e?[a*18.2,0,65,6.4]:[a*12.7,0,58,4.9]):t==="heavy"?e?[[-1.6,.08,4.4,.96],[1.6,.08,4.4,.96]]:[[-3,.1,7.8,.93],[3,.1,7.8,.93]]:t==="jet"?ko.map(a=>[a*.95,0,e?8.7:7.95,.595]):[]}function jn(t,e,a,o,s,c,u){t.at(e,a,o,[0,0,0],()=>{if(t.coat(()=>t.lathe(0,0,[[-4*s,s*.77],[-2.7*s,s*1.11],[-1.12*s,s],[-.78*s,s*.87],[-.59*s,s],[-.08*s,s*.85],[0,s*.8],[-.07*s,s*.61],[-.52*s,s*.58]],p=>p===0||p===3||p===6?et:d0,u?20:8,!1),Me.satin),t.tube(0,0,-.21*s,s*.665,.14*s,c?$o:fs,12),!!u){for(let p=0;p<14;p++){const f=p*Z/14;t.box(s*.93*Math.cos(f),s*.93*Math.sin(f),-.44*s,s*.06,s*.16,s*.79,p%3?et:Ga,[0,0,f])}for(let p=0;p<4;p++)t.tube(0,0,(-1.41-p*.27)*s,1.117*s,.091*s,p===2?Ga:H1,16)}})}function fi(t,e,a){const o=[[-2,.04,.52,.65],[-1,.63,.51,1.34],[0,.756,.59,1.64],[1.3,.64,.4,1.42],[2.1,.05,.68,.89]];t.at(0,.12,e,[0,0,0],()=>{if(t.fair(o.map(([s,c,u,p])=>[s,c+.11,u-.45,p-.134]),bo,.86,a?16:8,1),t.coat(()=>t.fair(o,5654585,.95,a?24:8,a?3:1),Me.metal),a)for(const[s,c]of[[1,-1],[2,.37],[3,1.36]]){const u=o[s][3];t.lathe(0,.67,[[c-.027,o[s][1]+.025,u-.623],[c+.036,o[s][1]+.025,u-.623]],d0,20,!1)}})}function x2(t,e){const a=new te(5.2,123+t),o=t?6318446:14804455,s=t?Qo:2440020,c=t?8.2:7.5;a.fair([[-10.9,.021,-.36,-.31],[-8.63,.56,-.62,.12],[-5.1,1.04,-.71,.86],[-2.4,1.67,-.86,1.01],[1.6,2.31,-.54,.84],[4.5,1.97,-.46,.77],[c-1,1.3,-.41,.43]],(u,p)=>u?p===6?d0:o:et,.58,e?20:8,e?3:1),fi(a,-4.37,e);for(const u of ko){const p=(f,r,i,n)=>a.plate(f.map(([l,h])=>[u*l,h]),r,i,n,.21);if(a.fair([[-4,.34,-.21,.14,0,1.42*u],[-3.13,.69,-.71,.51,0,1.43*u],[1,.88,-.97,.93,0,1.09*u],[c-1,.64,-.67,.72,0,.95*u]],(f,r)=>f===0&&r<1?bo:r===6?d0:o,.59,e?16:8,1),a.box(1.5*u,-.06,-3.61,.71,.65,.12,bo,[.26,u*.53,0]),p(t?[[1.5,-3],[7.08,4.34],[6.75,5.2],[1.48,5.86]]:[[1.23,-4],[7.6,2],[7.34,3.58],[1.43,5.48]],-.135,.19,o),p([[1.71,3.4],[4.4,6.55],[4.2,7.6],[1.54,7.1]],-.25,-.075,et),t&&p([[1.04,-5.2],[3.8,-2.57],[3.44,-1.9],[1.08,-2.38]],.11,.25,et),a.at(1.68*u,.35,3.22,[0,0,u*1.08],()=>{p([[0,-1.16],[2.98,2.4],[2.86,3.64],[.1,3.23]],-.114,.102,o),p([[2.54,2.12],[2.98,2.41],[2.87,3.64],[2.49,3.56]],-.118,.105,s)}),e){a.box(u*4.4,.17,t?5.25:4.21,4,.035,.06,bo,[0,u*(t?.11:.315),0]),a.box(u*3.06,.19,2,.04,.023,3.48,d0),w0(a,t,u*4.47,.208,t?3.55:2.68,1.61);for(let f=0;f<6;f++)a.box(u*1.79,.62,1.1+f*.181,.58,.169,.09,d0);a.tube(u*2.04,.33,6.19,.09,2,bo,6),a.box(u*(t?7:7.52),.11,t?4.55:2.21,.098,.093,.25,u<0?$o:fs)}}for(const u of ds("jet",t))jn(a,...u,t,e);return a}function b2(t,e){const a=new te(5.1,1902+t),o=t?8598321:14538181,s=t?Ga:2175810,c=e?24:8;a.fair(t?[[-7,.28,-.09,.04],[-4,2,-.71,.87],[-1,3.11,-1.14,1.09],[2.4,2.35,-.97,.82],[3.7,1.49,-.7,.78]]:[[-9,.29,-.23,.11],[-6,.82,-.61,.52],[-2,1.62,-.94,1.15],[3.8,1.58,-1.13,.97],[6.38,.51,-.48,.53]],(u,p)=>p===6||p===4?d0:u===1?s:o,.56,c,e?2:1),fi(a,t?-1.91:-2.1,e);for(const u of ko)if(t?(a.fair([[-4,.14,-.06,.16,0,u*1.5],[-2,2.84,-.53,.54,0,u*4.2],[.2,3.97,-.81,.87,0,u*5.18],[2.65,2.4,-.33,.94,0,u*6.04],[5,.25,.56,1.42,0,u*7.64]],(p,f)=>f===0?Ga:f===2&&p===1?cs:p===2?s:o,.74,c,e?3:2),a.plate([[3*u,-2],[7*u,-1.44],[7*u,1.23],[4*u,2]],.26,.94,o,.31),a.tube(u*7.46,.67,2.72,.31,4.6,bo,c)):(a.plate([[1*u,-3],[9.8*u,3.3],[9.9*u,5.31],[1*u,3.7]],-.42,.24,o,.14),a.fair([[-7.8,.41,-.32,.09,0,u*3],[-4,1.03,-.76,.93,0,u*3],[-1,1.31,-1.02,1.21,0,u*3],[4,1.22,-1.21,1.47,0,u*3],[6,.86,-.97,1,0,u*3]],(p,f)=>p===1?Qo:f===2?o:s,.52,c,1),a.plate([[u*5,-.28],[u*6.65,.91],[u*6.8,4.75],[u*5,4.45]],.13,.32,Qo),a.at(u*3.27,.71,2.8,[0,0,u*.99],()=>a.plate([[0,-2],[3*u,1.92],[3.3*u,3.89],[0,2.5]],-.14,.14,s,.12)),a.tube(u*9.21,.02,3.32,.206,5.78,d0,c)),e){w0(a,t,t?u*5.3:u*5.76,t?.957:.337,t?.01:2.64,1.32);for(let p=0;p<6;p++)a.box(u*(t?4:3),t?.92:1.4,1.06+p*.191,.85,.15,.089,d0);a.box(u*(t?7.54:9.25),t?.68:.05,t?5.04:6.26,.17,.17,.16,u===1?$o:fs)}for(const u of ds("heavy",t))jn(a,...u,t,e);return a}function g2(t,e){const a=new te(15,870+t);t?c2(a,e):r2(a,e);for(const o of ds("special",t))jn(a,...o,t,e);return a}function y2(t,e){const a=new te(8),o=t?Qo:3691125;a.tube(0,0,0,6,9,d0,10,qn),a.hull([[-6,3,-2,5],[-2,6,-4,5],[5,5,-3,3]],o);for(const s of ko)a.tube(s*3,1,-7,1.52,13,H1,8),a.tube(s*3,1,-13,.94,8,d0,8),a.tube(s*3,1,-17,1.26,.9,t?$o:fs,8);return a}function w2(t,e){const a=Zi(t,e),o=vn(t);for(const s of Cn("frigate",t))a.beam([s.x*.49,0,s.z],[s.x,s.y/o-6,s.z],19,d0,31),a.tube(s.x,s.y/o-9,s.z,13,9,et,10,qn),a.box(s.x,s.y/o-12,s.z,19,9,28,t?Qo:cs);if(e)for(const s of ko){const c=s*(t?244:138),u=t?-182:251;a.box(c,t?79:47,u,t?85:56,t?29:8,t?59:34,et),w0(a,t,c,t?94:51.4,u,t?73:48)}return a}function M2(t,e){const a=Yi(t,e);return e&&w0(a,t,t?-2.87:-6.22,t?.36:.081,t?-1:2.93,1.58),a}function sr(t,e,a){const o=new te(18),s=(c,u,p,f,r=16)=>o.tube(0,c,0,u,p,f,r,qn);if(!a){s(-11,20,9,d0),s(-5,15,5,H1),s(0,9,6,bo);for(const c of ko)o.box(c*17,-7,0,7,16,17,c===1?et:Qo);return w0(o,t,17,1.1,0,6.8),o}s(-93,107,36,d0,12),s(-74,82,22,H1),s(-40,51,68,d0),s(0,41,79,$o),s(52,47,23,et),s(80,27,53,Qo),s(138,7,86,H1),s(182,5,6,$o);for(let c=0;c<6;c++){const u=Z*c/6;o.at(0,0,0,[0,u,0],()=>{if(o.hull([[19,16,-77,131],[49,14,-80,98],[78,9,-92,-9]],c%2?cs:10104352),o.box(0,11,62,5,78,6,$o),c===0&&(o.box(0,-11,78,26,17,2,d0),w0(o,t,0,-11,79.15,22,[Math.PI/2,0,0])),e)for(let p=0;p<7;p++)o.box(0,-33+p*8,67,16,3,4,d0)}),s(57+c*9,47-c*2,3,c%3?et:v2)}return o}function k2(t){const e=new te(1.7);for(const o of[-1,0,1]){const s=o*1.86,c=o?2.18:-4.78,u=o?.419:.336,p=u-2.28;e.beam([s*.83,-.43,c-.37],[s,p,c],.166,cs,.166,8),e.beam([s*.78,-.53,c+.76],[s,p+.24,c],.114,et,.114,6);for(const f of ko)e.tube(s+f*.15,p,c,u,.19,bo,16,[0,Math.PI/2,0]),e.tube(s+f*.15,p,c,u*.47,.212,et,12,[0,Math.PI/2,0])}const a=e.mesh(new Re,t).geometry;return a.setAttribute("access",new x1(new Uint8Array(a.attributes.position.count).fill(150),1,!0)),a}const z2={carrier:m2,frigate:w2,interceptor:M2,heavy:b2,special:g2,jet:x2,battery:(t,e)=>sr(t,e,!1),node:(t,e)=>sr(t,e,!0),mount:y2},tn=t=>["carrier","frigate","special","node"].includes(t);function*S2(){for(const[t,e]of Object.entries(z2))for(const a of["node","battery"].includes(t)?[1]:[0,1])for(const o of["mount","battery","node"].includes(t)?[!0]:[!1,!0])yield{type:t,side:a,fine:o,build:e}}function A2(t,e){const{type:a,side:o,fine:s,build:c}=t,u=c(o,s).mesh(new Re,e).geometry;return a==="frigate"&&u.scale(1,vn(o),1),u}const ks=L(),S1=L(),a1=L(),s1=L(),Qa=L(),W1=L(),zs=new bl,oo={position:L(),velocity:L(),jolt:0};function T2(t){const e=new Ve(t);return e.castShadow=!0,t.computeBoundingSphere(),_r(e)}function nr(t,e,a,o,s=0){S1.subVectors(e,t.p),a1.subVectors(a,t.velocity);const c=a1.length();if(!c)return o;a1.divideScalar(c);const u=-S1.dot(a1);if(u<-t.radius||u>c*o+t.radius||S1.lengthSq()-u*u>t.radius**2)return o;S1.applyQuaternion(t.inv),a1.applyQuaternion(t.inv);const p=c*o,f=t.shell?.obstruction(S1,a1,p,s)??p;return f<p?f/c:o}function Ln(t,e,a,o){if(Math.min(e.y,e.y+a.y*o)>850)return o;const s=6/Math.max(1,a.length());let c=a.y<0?Math.max(0,(850-e.y)/a.y):0;for(;c<o;c+=s){if(s1.copy(e).addScaledVector(a,c),s1.y<-97||t.obstructed(s1.x,s1.y,s1.z))return c;if(s1.y>850&&a.y>=0)break}return o}function R2(t,e){return!t.shell||e.p.distanceToSquared(t.p)>(t.radius+22)**2?0:(oo.position.subVectors(e.p,t.p).applyQuaternion(t.inv),oo.velocity.subVectors(e.velocity,t.velocity).applyQuaternion(t.inv),oo.jolt=0,t.shell.contact(oo),oo.jolt&&(e.p.copy(oo.position).applyQuaternion(t.q).add(t.p),e.velocity.copy(oo.velocity).applyQuaternion(t.q).add(t.velocity)),oo.jolt)}function C2(t,e){const a=t.pilot.p;for(const s of t.vessels)s.death||!s.shell||s.p.distanceToSquared(a)>(s.radius+180)**2||(Qa.subVectors(a,s.p).applyQuaternion(s.inv),W1.subVectors(e,s.p).applyQuaternion(s.inv),s.shell.clip(Qa,W1),e.copy(W1).applyQuaternion(s.q).add(s.p));ks.subVectors(e,a);const o=Ln(t.plan,a,ks,1);o<1&&e.copy(a).addScaledVector(ks,Math.max(.19,o-.09))}function P2(t,e){const a=t.pilot.p;zs.origin.copy(a),zs.direction.copy(e);for(const o of t.vessels)if(!(o.death||!o.shell||zs.distanceSqToPoint(o.p)>o.radius**2)&&(Qa.subVectors(a,o.p).applyQuaternion(o.inv),W1.copy(e).applyQuaternion(o.inv),o.shell.obstruction(Qa,W1,14e3)<14e3))return!0;return a.y<800&&Ln(t.plan,a,e,4e3)<4e3}function D2(t,e,a){const o=new gl(.53,1.14,224,10);o.rotateX(-Math.PI/2);const s=[];function c(){const v=new we({transparent:!0,blending:xt,side:gt,depthWrite:!1,forceSinglePass:!0,uniforms:{age:{value:0},noise:{value:e}},vertexShader:`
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
      }`}),x=new Ve(o,v);return x.renderOrder=5,t.add(x),s.push(x),x}const u=new te(.87);u.plate([[-.42,-.85],[.43,-.47],[.54,.08],[.13,.84],[-.37,.48]],-.07,.11,8026226),u.beam([-.31,.08,-.87],[-.18,.21,.88],.128,2369329,.22),u.coat(()=>u.beam([-.29,-.08,.14],[.57,-.21,.35],.28,12877888,.07),Me.foil);const p=new v1(u.mesh(new Re,a).geometry,a,720);p.instanceMatrix.setUsage(ot),p.frustumCulled=!1,t.add(p);const f=ie(845),r=Array.from({length:139},()=>({dir:L(f(-1,1),f(-1,1),f(-1,1)).normalize().multiplyScalar(f(.21,1.25)),axis:L(f(-1,1),f(-1,1),f(-1,1)).normalize(),r:f(.31,1.17),aspect:f(.36,1.31)})),i=new De,n=L(),l=new ge,h=L(),d=c();d.scale.setScalar(0),d.frustumCulled=!1;let b=!0;return function(x){p.count=0;let M=0;for(const k of x.waves)if(k.live&&k.p.distanceToSquared(x.pilot.p)<2e4**2){const z=s[M++]??c();z.visible=!0;const S=k.age/k.ttl;z.position.copy(k.p),z.quaternion.copy(k.q),z.rotateZ(.42),z.rotateX(.28),z.scale.setScalar(k.size*(.03+.95*Math.pow(S,.67))),z.material.uniforms.age.value=S}for(b&&!M&&(M=1),b||(d.frustumCulled=!0),b=!1;M<s.length;M++)s[M].visible=!1;for(const k of x.blasts){if(!k.live||k.kind||k.p.distanceToSquared(x.pilot.p)>E2(k.size)**2)continue;const z=k.age/k.ttl;for(let S=0;S<16&&p.count<720;S++){const T=r[(Math.floor(k.seed*17)+S)%r.length];n.copy(k.p).addScaledVector(T.dir,k.size*(.01+2.23*z)),l.setFromAxisAngle(T.axis,k.age*(T.r*4+1)+k.seed);const R=k.size*.047*T.r*(1-z*z);h.set(R*T.aspect,R,R*(1.65-T.aspect*.54)),p.setMatrixAt(p.count++,i.compose(n,l,h))}}p.visible=p.count>0,p.instanceMatrix.needsUpdate=p.visible}}const E2=t=>Math.min(12e3,1600+t*16),{smoothstep:Ao}=ne,{min:q2}=Math,Uo=81,Xa=192,rr=8,ir=L(),lr=L(),Ss=L(),j2={interceptor:[[7.51,-.32,4.13],[5.44,.05,2.92]],heavy:[[9.56,-.1,5.22],[7.02,.67,2.91]],jet:[[7.21,-.11,3.57],[6.71,-.12,5.19]],player:[[9.04,-.52,3.51]]},L2=1/60;class F2{constructor(){this.data=new Float32Array(Uo*Xa*rr),this.tracks=[],this.paths=new WeakMap,this.last=-1}deposit(e,a){let o=this.paths.get(e);if(e.death||e.waiting||e.launch||e.takeoff!=null){o&&(o.cut=!0);return}const s=e.p.y-vo(e.p.x,e.p.z);if(s>24500||s<35){o&&(o.cut=!0);return}const c=e.velocity.length();if(!o){if(c<105||this.tracks.length>=Xa)return;o={row:this.tracks.length,source:e,previous:L(),last:L(),cut:!0,index:0,length:0,force:0,active:-1/0},this.paths.set(e,o),this.tracks.push(o)}const{row:u,previous:p,last:f}=o;(o.cut||f.distanceToSquared(e.p)>300**2)&&(o.cut=!1,o.length=0,o.force=0),Ss.copy(e.velocity).normalize();const r=o.length?Ss.distanceTo(p)*c*2:0;o.force+=.32*(Ao(r,.85,5.4)-o.force),p.copy(Ss),o.length=q2(Uo,o.length+1),o.t=a;const i=Ao(s,3200,8100)*(1-Ao(s,10800,17900)),n=Ao(c,840,2140)*(1-Ao(s,15600,24200)),l=.5+.31*Math.sin(.0051*e.p.x+.0012*e.p.z+s*.0031)+.19*Math.sin(.009*e.p.y-.004*e.p.x),d=(o.force*(.25+.37*l)*(1-Ao(c,400,1210))+i*.193*l*l+n*(.027+.041*l)+(e.type==="jet"?.092+.199*i:0))*Ao(c,108,201);d>.019&&(o.active=a);const[b,v,x]=j2[e.type][e.side];ir.set(0,v,x).applyQuaternion(e.q).add(e.p),lr.set(b,0,0).applyQuaternion(e.q),o.index=(o.index+1)%Uo;const M=(Uo*u+o.index)*rr,k=this.data;ir.toArray(k,M),k[M+3]=d,lr.toArray(k,M+4),k[M+7]=n,f.copy(e.p)}sample(e){if(!(e.time-this.last<L2-1e-6)){this.last=e.time;for(const a of e.craft)this.deposit(a,e.time);this.deposit(e.pilot,e.time)}}}function V2(t,e){const a=new Yo(null,2*Uo,Xa,bn,gn),o=new sa,s=[],c=[];for(const i of[-1,1])for(let n=0;n<Uo;n++){const l=s.length/3;s.push(-1,n,i,1,n,i),n>0&&c.push(l-2,l-1,l,l,l-1,l+1)}o.setIndex(c),o.setAttribute("position",new Ae(s,3));const u=new Ko(new Float32Array(Xa*4),4).setUsage(yl);o.setAttribute("path",u);let p;const f=new we({uniforms:{...e,historyMap:{value:a}},transparent:!0,depthWrite:!1,side:gt,forceSinglePass:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform highp sampler2D historyMap;
      uniform vec3 solar;
      ${as}
      attribute vec4 path;
      varying vec4 density;
      varying vec3 light;
      varying vec2 phase;
      const int count=${Uo};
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
      }`}),r=new Ve(o,f);return r.renderOrder=2,r.visible=r.frustumCulled=!1,t.add(r),i=>{const n=i.wake;if(r.visible=!1,!n)return;let l=0;for(const h of n.tracks){const d=h.source;if(h.length<3||!(i.time-h.active<1.36)||d.p.distanceToSquared(i.pilot.p)>12300**2)continue;const b=i.time-h.t;u.setXYZW(l++,h.row,h.length,b,h.index)}l&&(o.instanceCount=l,u.clearUpdateRanges(),u.addUpdateRange(0,l*4),u.needsUpdate=!0,(p!==n.last||a.image.data!==n.data)&&(p=n.last,a.image.data=n.data,a.needsUpdate=!0),r.visible=!0)}}const To=L(),cr=L(),fr=L(),It=L(),dr=L(),U2=L(),I2=L(),{min:A1,max:n1}=Math,As=t=>Array.from({length:t},()=>({live:!1,p:L(),velocity:L()})),me=t=>t&&!t.death&&!t.waiting;class _2{constructor(e){this.plan=e,this.rng=ie(87341),this.time=this.tick=this.index=this.fx=this.fired=this.flash=this.hit=this.streak=this.damage=0,this.shield=100,this.next=this.respawn=this.lost=this.eliminations=this.intercepts=0,this.lastHurt=this.lastKill=-10,this.pulses=As(620),this.blasts=As(310),this.waves=As(12),this.inheritMotion=!0,this.target=null,this.ruptures=[],this.quake=0}burst(e,a,o=0,s=null){const c=this.blasts[this.fx++%this.blasts.length];return c.live=!0,c.size=a,c.kind=o,c.seed=this.rng(0,76),c.p.copy(e),s?c.velocity.copy(s).multiplyScalar(.28):c.velocity.setScalar(0),c.age=0,c.ttl=o?.28:a>80?this.rng(2.5,4.2):this.rng(1.1,2),c}wave(e){const a=this.waves.find(o=>!o.live)??this.waves[0];a.live=!0,a.age=0,a.p.copy(e.p),a.q=e.q,a.ttl=e.type==="carrier"?8.4:e.type==="frigate"?4.6:2.8,a.size=e.type==="carrier"?7100:e.type==="frigate"?1760:613,e.p.distanceTo(this.pilot.p)<a.size*2.7&&(this.quake=1)}destroy(e,a=!1){if(!e.death)if(e.hp=0,e.death=this.time||.001,e===this.pilot?(this.lost++,this.respawn=5,this.flash=0,this.shield=0):(e.type==="node"&&this.stage===2&&!this.nodes.some(me)&&(this.end=this.time+3.85),a&&(this.eliminations++,this.lastKill=this.time),e.side&&e.airborne&&!e.surface&&this.intercepts++),e.type==="carrier"||e.type==="frigate"||e.type==="node"||e.type==="special"){const o=e.type==="carrier";this.ruptures.push({a:e,age:0,next:0,delay:o?2.3:e.type==="frigate"?1.15:.4}),e.breaking=!0,this.burst(e.p,o?404:130)}else this.burst(e.p,e.type==="battery"?48:29,0,e.velocity)}explosions(e){this.quake=Math.max(0,this.quake-e*.63);for(const a of[this.blasts,this.waves])for(const o of a)o.live&&((o.age+=e)>o.ttl&&(o.live=!1),o.p.addScaledVector(o.velocity,e));for(let a=this.ruptures.length-1;a>=0;a--){const o=this.ruptures[a],s=o.a,c=s.type==="carrier",u=c?1:s.type==="frigate"?.24:.081;if(o.age+=e,o.age>o.delay){s.breaking=!1,this.wave(s);const p=c?10:14;for(let f=0;f<p;f++){const r=this.rng(-430,430),i=this.rng(-145,190),n=c?((f+this.rng(.14,.86))/p-.5)*3910:this.rng(-1920,1920);It.set(r,i,n).multiplyScalar(u).applyQuaternion(s.q).add(s.p),this.burst(It,u*this.rng(c?640:490,1060)).velocity.subVectors(It,s.p).multiplyScalar(this.rng(.04,.37))}this.burst(s.p,u*1740,1),this.ruptures.splice(a,1)}else o.age>=o.next&&(It.set(this.rng(-490,490),this.rng(-213,260),3910*(o.age/o.delay-.5)).multiplyScalar(u).applyQuaternion(s.q).add(s.p),this.burst(It,this.rng(210,630)*u),o.next+=c?.158:.045)}}hurt(e,a,o=!1,s=e.p){if(!(!me(e)||this.time<e.grace)){if(e===this.pilot){if(this.end||this.time-this.lastHurt<.29)return;this.lastHurt=this.time,this.damage=.65;const c=A1(this.shield,a);this.shield-=c,a-=c}else o&&(this.hit=.22,this.streak++),e.side&&(e.type==="node"||e.type==="special")&&(o?e.breach=this.time+6:(!e.breach||this.time>e.breach)&&(a=Math.min(a*.16,Math.max(0,e.hp-e.maxHp*.55)))),e.airborne&&this.time<e.field&&(a*=.62),e.airborne&&this.rng()<.26&&(e.breakUntil=this.time+this.rng(.7,1.67));e.hp=n1(0,e.hp-a),e.hp<=0?this.destroy(e,o):e!==this.pilot&&this.burst(s,e.airborne?9:o?25:13,1)}}select(e){const a=this.pilot,o=e?.origin??a.p,s=e?.direction??dr.set(0,0,-1).applyQuaternion(a.q);let c=null,u=1/0;for(const p of this.units){if(!p.side||!me(p))continue;To.subVectors(p.p,o);const f=To.dot(s);if(f<0||f>6900)continue;if(p.shell){if(!p.giant){const h=p.type==="node"?67:0;To.y+=h;const d=To.dot(s),b=p.radius*.5+Math.min(90,f*.031);if(To.lengthSq()-d*d<b*b&&f<4180&&f*.74<u){c=p,u=f*.74;continue}}const l=nr(p,o,I2.copy(s).multiplyScalar(fa).add(p.velocity),1.65);l<1.65&&l*fa<u&&(c=p,u=l*fa);continue}const r=(p.airborne?12:p.radius*.62)+A1(75,f*.038),i=(To.lengthSq()-f*f)/(r*r);if(i>1||f>3740)continue;const n=i*385+f*.72-(p===this.target?78:0);n<u&&(c=p,u=n)}this.target=c}pulse(e,a,o,s,c=!1){const u=this.pulses[this.index++%this.pulses.length],p=e===this.pilot,f=p?fa:c?1510:Ji;u.live=!0,u.p.copy(a),u.side=e.side,u.owner=e,u.player=p,u.age=0,u.large=c,u.stop=null;const r=U2.copy(s);if(o&&!o.giant){cr.subVectors(o.velocity,e.velocity);for(let n=0;n<2;n++)r.copy(s).addScaledVector(cr,a.distanceTo(r)/f)}if(!p){const n=r.distanceTo(a)*(c?.037:e.airborne?.023:.027);r.add(To.set(this.rng(-n,n),this.rng(-n,n),this.rng(-n,n)))}u.velocity.subVectors(r,a).setLength(f).add(e.velocity),u.ttl=c?5.7:p?1.42:1.54;for(const n of this.vessels){if(n===e||!me(n)||!n.shell)continue;const l=nr(n,u.p,u.velocity,u.ttl);l<u.ttl&&(u.stop=n,u.ttl=l)}const i=Ln(this.plan,u.p,u.velocity,u.ttl);return i<u.ttl&&(u.stop=null,u.ttl=i),u.force=p?22:c?16:e.airborne?4:6,u}release(e){const a=this.pilot,o=this.target;if(this.next=this.time+.172,fr.set(this.fired++%2?5.07:-5.07,-.28,-2).applyQuaternion(a.q).add(a.p),o&&!o.giant)It.copy(o.p),o.type==="node"&&(It.y+=67);else{const s=e?.direction??dr.set(0,0,-1).applyQuaternion(a.q);It.copy(e?.origin??a.p).addScaledVector(s,o?Math.max(24,o.p.distanceTo(a.p)-o.radius*.36):1630)}this.pulse(a,fr,o,It),this.flash=.068}travel(e,a){const o=A1(e.ttl,a);let s=o,c=null;const u=this.bySide[1-e.side];for(let p=0;p<u.length;p++){const f=u[p];if(!me(f)||f.shell)continue;const r=f.radius*(f.airborne?e.player?1.37:.93:1),i=f.p.x-e.p.x,n=f.p.y-e.p.y,l=f.p.z-e.p.z;if(Math.abs(i)>r+92||Math.abs(n)>r+92||Math.abs(l)>r+92)continue;const h=e.velocity.x-f.velocity.x,d=e.velocity.y-f.velocity.y,b=e.velocity.z-f.velocity.z,v=n1(0,A1(s,(i*h+n*d+l*b)/n1(.1,h*h+d*d+b*b)));(i-v*h)**2+(n-v*d)**2+(l-v*b)**2<r*r&&(s=v,c=f)}if(e.p.addScaledVector(e.velocity,s),e.age+=s,e.ttl-=o,c||e.ttl<=0){e.live=!1;const p=c??e.stop;me(p)&&p.side!==e.side?this.hurt(p,p===this.pilot?e.force*1.41:e.force,e.player,e.p):e.stop&&this.burst(e.p,10,1)}}fight(e,a,o){this.flash=n1(0,this.flash-e),this.hit=n1(0,this.hit-e),this.damage=n1(0,this.damage-e),this.respawn||(this.time-this.lastHurt>5&&(this.shield=A1(100,this.shield+e*7)),(this.tick%4===0||a.firing&&this.time>=this.next)&&this.select(o),a.firing&&this.time>=this.next&&this.release(o));for(const s of this.pulses)s.live&&this.travel(s,e);this.explosions(e)}}const Zt=[[-6.15,.492,.389,.512],[-5.72,.716,.436,.851],[-5.19,.828,.491,1.277],[-4.63,.919,.531,1.703],[-4.2,.972,.571,1.949],[-3.88,.996,.591,2.067],[-3.46,1.018,.598,2.128],[-2.871,1.019,.625,2.141],[-2.341,.982,.648,2.049],[-1.849,.928,.671,1.862],[-1.26,.855,.674,1.545],[-.954,.749,.661,1.261]],on=Zt.length-1,an=t=>Zt[t+1][0]-Zt[t][0],Ma=(t,e)=>(Zt[t+1][e]-Zt[t][e])/an(t);function ur(t,e){if(!t)return Ma(0,e);if(t===on)return Ma(on-1,e);const a=Ma(t-1,e),o=Ma(t,e);return a*o<=0?0:2*a*o/(a+o)}function N2(t){let e=0;for(;e<on-1&&t>Zt[e+1][0];)e++;const a=(t-Zt[e][0])/an(e);return Zt[e].map((o,s)=>o+(Zt[e+1][s]-o)*a*a*(3-2*a)+a*(1-a)*an(e)*((1-a)*ur(e,s)-a*ur(e+1,s)))}const hr=ne.smoothstep;function _t(t,e,a=0){const[,o,s,c]=N2(t),u=Math.cos(e),p=Math.sin(e);return L((o+a)*u*Math.pow(1.012/(u*u+.012),.053),s+(c-s+a)*p*Math.pow(1.024/(p*p+.024),.101),t)}const u0=(t,e)=>Array.from({length:t+1},(a,o)=>e(o/t,o)),H0=1842461,n0=3289907,wt=7103318,Ts=10985104,r1=8947323,T1=13223093;function B2(){return Vt(1024,256,t=>{t.fillStyle="#272624",t.fillRect(8,16,98,225),t.fillStyle="#ebe4cf",t.font="bold 59px Helvetica Neue, Arial",t.fillText("7",38,117),t.fillRect(33,146,48,9),t.fillRect(33,163,48,9),t.fillStyle="#262626",t.font="600 56px Helvetica Neue, Arial",t.fillText("CANOPY   RELEASE",136,68),t.font="500 37px Helvetica Neue, Arial",t.fillText("PUSH   TO   UNLOCK",139,138),t.fillText("LIFT   HANDLE   FULLY",139,184),t.fillRect(137,218,572,6),t.beginPath(),t.moveTo(750,86);for(const[a,o]of[[893,86],[893,34],[1010,125],[893,217],[893,168],[750,168]])t.lineTo(a,o);t.closePath(),t.fill();const e=ie(147);for(let a=0;a<1470;a++)t.clearRect(e(0,1024),e(0,242),e(1,8),e(1,4))})}function O2(t,e){const a=new Re,o=new te(4.8),s=new te(2.3),c=new te;t.add(a);const u=u0(66,d=>u0(64,b=>_t(-6.15+d*5.196,b*Math.PI)));s.surface(u,16777215,!1,!1);const p=(d,b,v)=>{const x=(M,k,z,S)=>o.beam(d.clone().addScaledVector(b,M).toArray(),d.clone().addScaledVector(b,k).toArray(),z,S,z,8);x(-.005,.0012,v,n0),x(.0011,.003,v*.76,r1)};function f(d,b,v,x,M){const k=[-.013,.007,.012,.009,.014,v*.86,v,v,v*.81,.013,.009,.011,.006,-.014],z=[-1,-.985,-.928,-.839,-.8,-.715,-.64,.64,.715,.8,.84,.937,.987,1],S=[n0,H0,wt,H0,r1,x,x,x,Ts,H0,wt,H0,n0],T=z.map((R,w)=>u0(60,m=>{const y=m*Math.PI;return _t(d(y)+R*b,y,k[w])}));if(o.surface(T,R=>S[R],!1,!1,.975),M)for(let R=7;R<=53;R+=2){const w=R*Math.PI/60;for(const m of[-1,1]){const y=d(w)+m*b*.477,g=_t(y,w,v),A=g.clone().sub(_t(y,w,0)).normalize();p(g,A,.0092)}}}f(d=>-3.791-.121*Math.sin(d),.087,.029,3289910,!0),f(d=>-2.453+.21*Math.sin(d),.115,.047,7697258,!0),f(()=>-6.096,.052,.019,n0,!1),f(()=>-1.02,.06,.026,n0,!1);const r=u0(18,(d,b)=>u0(48,v=>{const x=v*Math.PI,M=-2.404+.21*Math.sin(x);return _t(ne.lerp(M,-.989,d),x,b===12?.018:.025)}));o.surface(r,(d,b)=>d===11?n0:d===12?r1:b<9||b>38?wt:b===9||b===38?n0:T1,!1,!1);const i=u0(40,d=>{const b=(1-d)*Math.PI;return _t(-2.453+.21*Math.sin(b),b,-.045)});o.surface([i,i.map(d=>d.clone().add(L(0,0,.065)))],n0,!1,!1);const n=[.046,.008,-.029,-.066].map((d,b)=>u0(46,v=>{const x=(1-v)*Math.PI;return _t(-2.453+.21*Math.sin(x)-[.087,.102,.082,.054][b],x,d)}));o.surface(n,d=>[wt,H0,n0][d],!1,!1,.965),o.face(i.map(d=>d.clone().add(L(0,0,.061))),3618868);for(const[d,b,v]of[[-.036,.037,n0],[-.078,.014,wt],[-.095,.007,H0]])o.hose(u0(27,x=>{const M=x*Math.PI;return _t(-2.474+.197*Math.sin(M),M,d).toArray()}),b,v,10,42);for(const d of[-1,1]){o.at(.331*d,1.925,-2.309,[.193,0,-.438*d],()=>{o.barrel(0,0,[[-.091,.037],[-.08,.047],[-.031,.049],[-.021,.066],[.081,.075]],m=>m===0?wt:m===2?H0:r1,14,!0);for(const m of[-.054,.054])o.tube(m,0,-.024,.007,.014,Ts,8)});const b=u0(12,m=>[d*(.49+.13*m),1.789-.111*m,-2.41+.141*m]);o.hose(b,.016,n0,8,14);for(let m=0;m<4;m++){const[y,g,A]=b[1+m*3];o.tube(y,g,A-.01,.011,.015,m===1?wt:r1,10)}const v=m=>d>0?m:Math.PI-m,x=m=>.252+.039*hr(m,-5.95,-4.08)+.083*hr(m,-3.65,-2.18),M=(m,y,g)=>_t(m,v(x(m)+y),g),k=[[-.455,-.038],[-.377,.034],[-.23,.079],[-.13,.083],[-.082,.079],[-.078,.076],[-.073,.083],[-.031,.078],[.004,.063],[.018,.038],[.025,.032],[.028,.021],[.04,.018],[.047,.008],[.049,-.014]],z=[wt,Ts,T1,T1,n0,n0,T1,T1,r1,n0,wt,H0,n0,H0],S=u0(62,m=>{const y=-6.087+m*5.088,g=k.map(([A,C])=>M(y,A,C));return d>0?g:g.reverse()});o.surface(S,(m,y)=>z[d>0?y:z.length-1-y],!1,!1,.982);for(let m=0;m<48;m++){const y=-5.657+m*.09,g=M(y,-.043,.081),A=L(d,.285,0).normalize();p(g,A,.0074)}const T=(m,y,g,A,C,D)=>{const q=u0(6,I=>{const V=m+(y-m)*I,j=u0(3,_=>M(V,g+(A-g)*_,C));return d>0?j:j.reverse()});o.surface(q,D,!1,!1)};T(-2.991,-2.763,-.182,-.098,.085,n0),T(-2.98,-2.774,-.176,-.104,.087,wt),T(-2.95,-2.787,-.163,-.117,.091,H0),T(-2.942,-2.812,-.15,-.123,.095,13208630);const R=d<0?-3.508:-2.74,w=u0(12,m=>u0(5,y=>M(R+m*.49,-.181+.081*(d>0?y:1-y),.087)));c.surface(w,16777215,!1,!1,.9,(m,y)=>[d<0?m/12:1-m/12,d<0?1-y/5:y/5])}const l=u0(29,d=>u0(38,b=>{const v=1-2*b,x=1-v*v,M=-5.978+1.741*d+.097*(1-x)*d,k=.494+.247*d,z=.466+.605*d+d*x*.094-(1-x)*(.031+.206*d),S=.011*Math.sin(17*b+3*d)*Math.sin(38*b-7*d)+.008*Math.sin(61*b+1.73*d);return L(k*v,z+Math.sin(Math.PI*d)*(S-.053),M)}));o.surface(l,(d,b)=>d===3||b===5||b===32?4671040:2566185,!1,!1);for(let d of[6,31,19])o.hose(l.map(b=>b[d].toArray()),.009,H0,6,29);for(const d of[-1,1])o.at(.39*d,.866,-4.759,[-.304,.115*d,-.146*d],()=>{o.box(0,0,0,.219,.031,.319,n0),o.box(0,.019,0,.188,.011,.296,H0);for(let b=0;b<11;b++)o.box(0,.026,-.125+b*.025,.17,.007,.009,6710627,[-.259,0,0])});o.mesh(a,e.rubber),c.mesh(a,e.label(B2(),!0),!1);const h=s.mesh(a,e.glass,!1);return h.renderOrder=80,{canopy:a,windshield:h}}function $2(t,e){const a=[],o=[],s=[],c=[],u=[],p=[],f=L(0,0,1);function r(d,b,v,x,M,k,z,S,T){const R=L(x,M,k).normalize(),w=new ge().setFromUnitVectors(f,R);t.at(d,b,v,w,()=>{t.barrel(0,0,[[-.19,.113],[-.071,.151],[-.022,.14],[.006,.116],[.006,.084],[-.041,.073]],y=>[8881012,5592150,10457974,3223858,1119516][y],14),t.tube(0,0,-.04,.078,.009,1513241,12)});const m=a.length/3;for(const[y,g]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(d,b,v),o.push(...R.toArray()),s.push(y,g),u.push(0);c.push(m,m+1,m+2,m,m+2,m+3),p.push({kind:z,s:S,lever:T})}for(const d of[-1,1])r(8.87*d,-.293,2.77,.15*d,1,0,"lift",1,d),r(8.87*d,-.931,2.77,.15*d,-1,0,"lift",-1,d),r(9.181*d,-.562,3.197,d,0,.066,"yaw",d,1),r(d*1.323,.325,-5.96,d,.14,-.28,"yaw",d,-1),r(d*.576,.341,-6.381,0,1,-.043,"pitch",1,-1),r(d*.576,-.518,-6.381,0,-1,-.043,"pitch",-1,-1),r(d*3.458,.798,2.02,0,1,0,"pitch",1,1),r(d*3.458,-.658,2.02,0,-1,0,"pitch",-1,1),r(d*2.216,.824,-3.935,d*.53,.27,-1,"retro",d,0);const i=new P0,n=new Ae(u,1).setUsage(ot);i.setAttribute("position",new Ae(a,3)),i.setAttribute("axis",new Ae(o,3)),i.setAttribute("uv",new Ae(s,2)),i.setAttribute("force",n),i.setIndex(c);const l=new we({transparent:!0,depthWrite:!1,blending:xt,side:gt,vertexShader:`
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
    }`}),h=new Ve(i,l);return h.frustumCulled=!1,e.add(h),(d,b)=>{let v=!1;const x=d.angular,M=d.vector;for(let k=0;k<p.length;k++){const{kind:z,s:S,lever:T}=p[k],R=z==="lift"?-S*(M.y+x.z*T):z==="pitch"?-S*(M.y-x.x*T):z==="yaw"?-S*(M.x+x.y*T):M.z*2.3,w=ne.clamp(R-.041,0,1)*(.911+.086*Math.sin(61*b+k));w>.001&&(v=!0),n.array.fill(w,k*4,k*4+4)}h.visible=v,v&&(n.needsUpdate=!0)}}const l0=15065039,f0=11183774,Te=2632497,c0=1119516,ye=6382955,v0=11184284,Gt=11940887,pr=14701092,Io=15114310,H2=10844232;function W2(t){return Vt(512,256,e=>{e.fillStyle="white",e.font="900 232px Helvetica Neue, Arial, sans-serif",e.fillText(t,5,209,370);for(let o=0;o<3;o++)e.fillRect(342+o*32,55,13,153);e.clearRect(0,112,470,9);const a=ie(6);for(let o=0;o<1600;o++)e.clearRect(a(0,512),a(0,240),a(1,5),a(1,4))})}const sn=t=>-4.77+.963*(t-1.901)+.069*Math.pow(t-5.5,2),di=t=>2.675+.143*t+.38*Math.sin((t-1)*.58),K2=t=>-.096*(t-3)+.088*Math.max(0,t-7.2)**2;function d1(t,e,a=1){const o=ne.clamp((e-sn(t))/(di(t)-sn(t)),0,1),s=1.07-.072*t,c=(.026+1.56*Math.sqrt(o)*(1-o)+o*.052)*s;return K2(t)+.15*s*Math.sin(o*Math.PI)+c*a*.61-.213*s}function G2(t,e,a,o,s,c,u){const p=ie(417+t),f=(k,z,S=0)=>{const T=n(k,z);return[t*k,T+S,z]},r=sn,i=di,n=d1,l=[0,.012,.055,.144,.3,.56,.76,.933,1],h=[1.356,1.99,2.79,3.18,3.76,4.3,4.95,5.112,5.26,5.98,6.44,6.51,6.7,7.22,7.89,8.31,8.82,9.015],d=[Te,f0,l0,l0,l0,l0,f0,l0,Gt,Gt,l0,pr,l0,l0,l0,f0,Te],b=h.map(k=>{const z=(w,m)=>{const y=ne.lerp(r(k),i(k),w);return L(t*k,n(k,y,m),y)},S=l.map(w=>z(w,1)),T=l.slice().reverse().map(w=>z(w,-1)),R=S.concat(T);return t>0?R:R.reverse()});e.surface(b,(k,z)=>{if(z<0||z===8||z===17)return c0;const S=Math.min(z,16-z);return S===0?Te:S===1?k%5===0?Io:ye:S===7&&k%3===0?ye:d[k]});const v=[3.61,4.55,5.23,6.51,7.71,8.68];for(let k=0;k<v.length-1;k++){const z=v[k]+.021,S=v[k+1]-.023,T=[z,z+.046,S-.068,S].map((m,y)=>{const g=i(m)+.038,A=n(m,g)-.046,C=.958-.071*(m-4)+(k===2?.26:0)+(y===3?-.12:0),D=[[0,.049],[.099,.117],[.28,.09],[.87,-.024],[1,-.066],[1,-.114],[.26,-.108],[0,-.031]];return(t<0?D.reverse():D).map(([q,I])=>L(t*m,A+I-.077*q,g+q*C))});e.surface(T,(m,y)=>y===4||y===-1?c0:m===1?k===2?Gt:k===4?ye:f0:Te);const R=z+.081,w=i(R);a.beam(f(R,w-.74,.062),f(R,w+.53,-.038),.127,c0,.086),a.beam(f(R,w-.54,.111),f(R,w+.193,.014),.088,v0,.07,8),a.beam(f(R,w-.48,.112),f(R,w-.12,.059),.121,ye,.08,8);for(let m=0;m<6;m++){const y=S-.15-.058*m;a.beam(f(y,i(y)-.213,.028),f(y,i(y)-.074,.024),.035,m===0?v0:c0,.027)}}for(let k=3;k<h.length-1;k++){const z=h[k],S=r(z);for(const m of[.064,.32,.778]){const y=ne.lerp(S,i(z),m);a.beam(f(z,y-.066,.02),f(z,y+.029,.024),.039,c0,.02)}if(h[k+1]-z<.21)continue;const T=h[k+1]-.01,R=m=>f(m,r(m)+.026*(i(m)-r(m)),.012);a.beam(R(z+.011),R(T),.067,k===9?pr:v0,.037);const w=R(z+.112);a.tube(w[0],w[1]+.021,w[2]+.012,.029,.032,c0,6,[Math.PI/2,0,0])}for(let k=0;k<2;k++){const z=3.815+k*.649,S=-.431+.45*k,T=n(z,S);B0(a,e)(t*z,T,S,[.052,0,-t*.135],()=>{e.fair([[-1.21,.07,-.22,.017],[-.792,.282,-.184,.107],[.77,.28,-.178,.088],[1.25,.105,-.22,-.017]],c0,.55,12,1);for(let R=0;R<13;R++)a.box(0,.129-R*.003,-.645+.107*R,.477,.046,.054,R%4?ye:f0,[.51,0,0]);for(const R of[-1,1])a.tube(R*.245,.079,0,.031,1.47,k===0?ye:v0,7)})}for(let k=0;k<3;k++){const z=4.87+k*.08,S=Array.from({length:7},(T,R)=>f(z,-.68+R*.61,.033));a.hose(S,k===1?.027:.034,k===1?Io:ye,6,7)}for(let k=0;k<24;k++){const z=p(3.56,8.4),S=ne.lerp(r(z),i(z),p(.19,.87));a.beam(f(z,S,.009),f(z,S+p(.061,.27),.012),p(.012,.067),p()>.51?Te:f0,.013)}const x=8.85*t,M=n(8.85,2.67)-.086;e.fair([[-.091,.046,M-.111,M+.034,0,x-t*.16],[1.86,.219,M-.275,M+.193,0,x-t*.053],[2.735,.328,M-.312,M+.321,0,x],[3.541,.32,M-.252,M+.302,0,x],[4.286,.189,M-.078,M+.22,0,x],[4.494,.126,M-.04,M+.167,0,x]],(k,z)=>k===0?f0:k===2&&z===2?Gt:k===3?Te:ye,.86,20),a.tube(x-t*.141,M-.037,.422,.062,2.693,Te),a.tube(x-t*.141,M-.037,-.931,.079,.279,v0),a.tube(x-t*.141,M-.037,-1.52,.029,1.19,ye,8);for(let k=0;k<4;k++)a.tube(x,M+.065,4.018+k*.116,.224-k*.022,.074,c0,12);if(o.tube(x,M+.065,4.503,.066,.027,se(t<0?16723211:4781505,5),12),o.box(x+t*.306,M+.08,3.063,.047,.044,.293,se(t<0?16724231:5828294,3)),t>0){const k=new te,z=6.798,S=1.46;for(let T=0;T<8;T++)for(let R=0;R<5;R++){const w=[[R/5,T/8],[(R+1)/5,T/8],[(R+1)/5,(T+1)/8],[R/5,(T+1)/8]];k.face(w.map(([m,y])=>L(...f(z+S*m,2.883-y*.767,.018))),c0,w)}k.mesh(s,c.label(u,!0),!1)}else for(let k=0;k<3;k++){const z=7.08+.294*k;for(let S=0;S<7;S++)a.beam(f(z+.042*S,1.99+.12*S,.012),f(z+.042*S+.042,2.115+.12*S,.012),.146,c0,.014)}e.fair([[-2.15,.079,-.03,.23,0,3.11*t],[-.139,.35,-.089,.69,0,3.25*t],[1.687,.385,-.194,.795,0,3.448*t],[3.752,.202,-.211,.57,0,3.69*t],[4.439,.078,-.178,.069,0,3.819*t]],(k,z)=>z===2?f0:z===4?ye:l0,.78,16),B0(e,a,o)(3.411*t,.358,1.267,[0,0,-t*.578],()=>{const k=[[-.139,-1.406,3.93,.164],[.48,-.884,3.52,.151],[1.461,.378,2.712,.114],[1.558,.509,2.614,.109],[2.18,1.291,2.11,.081],[2.596,1.897,1.643,.074],[2.737,2.161,1.314,.061],[2.773,2.229,1.24,.049]],z=k.map(([S,T,R,w])=>[[0,0],[-.77,.036],[-1,.245],[-.871,.74],[-.16,1],[.16,1],[.871,.74],[1,.245],[.77,.036]].map(([m,y])=>L(m*w,S,T+y*R)));e.surface(z,(S,T)=>T===4||T===0||T===8?Te:T===3||T===5?ye:[ye,l0,Te,Gt,l0,f0,c0][S]);for(let S=0;S<k.length-1;S++)for(const T of[-1,1]){const R=([w,m,y,g])=>[T*g*.86,w,m+y*.731];a.beam(R(k[S]),R(k[S+1]),.029,Te)}a.tube(0,2.762,2.937,.055,1.28,ye,8),o.tube(0,2.762,3.598,.047,.062,se(16731931,5),8)})}function Q2(t,e,a,o){const s=B0(e,a,o);s(2.12*t,.322,0,[0,0,0],()=>{a.barrel(0,0,[[-5.75,.126],[-3.7,.64],[-2.53,.798],[1.84,.937],[3.97,.932]],Te,24),e.fair([[-6.61,.072,.01,.234,.27,-t*.75],[-4.07,.57,-.412,.618,.42,-t*.31],[-2.66,.821,-.622,.856,.32,-t*.103],[-1.8,.82,-.637,.91,.27,0]],(c,u)=>u===2?l0:u===4||u===0?Gt:f0),a.barrel(0,0,[[-2.19,.86],[-1.67,.986],[.09,1.021]],(c,u)=>u%4===1?ye:Te,24);for(let c=0;c<12;c++){const u=c*Z/12;s(0,0,0,[0,0,u],()=>{a.tube(0,.981,-.907,.071,1.66,c%3?v0:ye,8),a.box(.17,.968,-.773,.083,.083,1.4,ye)})}for(let c=0;c<6;c++)a.barrel(0,0,[[-1.69+c*.292,1.044],[-1.631+c*.292,1.044]],c%2?ye:Te,24,!1);e.barrel(0,0,[[-.03,1.025],[.168,1.122],[.643,1.122],[.666,1.111],[.92,1.11],[.94,1.09],[2.254,1.08],[2.39,.987]],(c,u)=>c===1||c===3?Gt:c<0||u<0?Te:u%6===0?f0:l0,24);for(let c=0;c<8;c++)s(0,0,0,[0,0,Z*c/8],()=>{a.box(0,1.087,1.522,.067,.043,1.43,ye),a.box(.166,1.054,1.986,.11,.078,.4,c0)});a.barrel(0,0,[[2.39,1],[2.48,1.095],[2.66,1.091],[2.752,.94],[3.29,.91],[3.66,.938],[3.81,1.053],[4.052,1.087],[4.174,1.046],[4.22,.918],[4.189,.799]],(c,u)=>[v0,ye,Te,c0,Te,ye,u%4?ye:f0,v0,ye,c0][c],32);for(let c=0;c<20;c++)s(0,0,0,[0,0,Z*c/20],()=>{a.box(0,.971,3.219,.143,.147,1.173,c%3?Te:f0,[0,0,-.1]),a.tube(.073,1.023,3.213,.036,1.103,c%4?v0:Io,7),a.box(.043,1.051,3.913,.167,.088,.34,c%4?ye:l0),a.box(-.039,1.084,2.556,.087,.067,.142,v0),c%3===0&&a.hose([[-.02,1.05,2.611],[-.12,1.09,2.825],[-.17,1.025,3.371],[-.067,1.112,3.71],[0,1.056,3.87]],.039,c%2?9723951:ye,6,8),c%2===0&&o.box(.181,.946,3.521,.029,.034,.232,se(16746300,2.31))});for(let c=0;c<3;c++)a.tube(0,0,2.934+c*.249,.973,.043,c===2?v0:ye,28)})}function X2(t,e,a){const o=new Re;o.position.set(2.12*a,.322,4.026),t.add(o);const s=new te(2.89),c=new te;s.barrel(0,0,[[-.13,.922],[.441,.948],[1.083,.804],[1.108,.739],[.746,.625]],Te,40);for(let u=0;u<20;u++){const p=u*Z/20;s.at(0,0,0,[0,0,p],()=>{const f=[[0,.987,.147],[.269,1.052,.161],[.582,.963,.144],[1.018,.861,.119],[1.14,.814,.09]].map(([r,i,n])=>[L(n,i-.054,r),L(n-.014,i,r),L(0,i+.026,r),L(-n+.014,i,r),L(-n,i-.054,r),L(-n,i-.114,r),L(n,i-.114,r)]);s.skin(f,(r,i)=>i===1||i===2?r===3?9995113:u%4?5066838:7763577:i===-1?v0:Te),s.box(.083,.995,.283,.055,.097,.172,v0),s.beam([-.02,1.035,.28],[-.02,.913,.918],.041,u%3?ye:12948830,.04,6)})}return Na(c,0,0,1.105,.756,.676,!0),s.mesh(o,e.bell),c.mesh(o,e.arc,!1),o}function Y2(t,e,a,o,s,c){const u=Vt(128,128,f=>{const r=f.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"white"),r.addColorStop(.24,"#ffffff90"),r.addColorStop(.52,"#ffffff24"),r.addColorStop(1,"#ffffff00"),f.fillStyle=r,f.fillRect(0,0,128,128)}),p=new wl(new Ml({map:u,color:c,blending:xt,depthWrite:!1}));return p.position.set(e,a,o),p.scale.set(s,s,1),t.add(p),p}function Z2(t,e){const a=new te(6.4),o=new te(4.3),s=new te,c=W2("07");a.fair([[-10.22,.18,-.29,-.083,.22],[-8.74,.54,-.398,.184],[-6.12,.986,-.586,.423],[-3.6,1.26,-.77,.628],[-1.63,1.366,-.872,.776],[1.19,1.34,-.957,.785],[3.396,1.24,-.767,.526],[4.67,.941,-.542,.305],[4.91,.74,-.41,.2]],(n,l)=>(n===2||n===3)&&l===2?null:n===0?Te:l===4||l===0?Gt:l===2?l0:l===6?ye:f0),a.box(0,.118,-3.73,1.83,.176,4.67,c0);for(const n of[-1,1])a.fair([[-6.132,.067,.187,.449,0,n*.541],[-4.711,.185,.222,.61,0,n*.693],[-3.517,.223,.224,.662,0,n*.805],[-1.614,.298,.24,.782,0,n*.814]],f0,.62,12);a.box(0,.449,-1.755,1.656,.577,.287,Te),a.fair([[-2.13,.829,.36,1.21],[-.36,.846,.532,1.314],[.76,.72,.511,1.01],[2.52,.588,.34,.844],[4.04,.476,.247,.53]],(n,l)=>l===2?l0:l%2?f0:Te),a.fair([[-9.31,.074,.067,.083],[-6.09,.162,.415,.488],[-5.5,.18,.453,.541]],Gt);for(let n=0;n<14;n++){const l=n/14;o.box(0,1.063-.242*l,1.012+1.81*l,.73-.14*l,.058,.093,n%4?Te:ye,[.31,0,0])}const u=[],p=[];for(const n of[-1,1]){G2(n,a,o,s,t,e,c),Q2(n,a,o,s);const l=X2(t,e,n);p.push(l),u.push(Y2(l,0,0,1.2,3.55,4954349));for(let h=0;h<7;h++){const d=2.69+h*.209,b=.826-(d-2.69)*.19;o.box(.512*n,b,d,.173,.066,.097,h%3===1?v0:Te,[.19,0,0]),o.box(.376*n,b+.018,d,.021,.059,.202,ye,[.19,0,0])}for(let h=0;h<4;h++){const d=(.664+.079*h)*n;o.beam([d,1.019,-1.32],[d,.843,2.93],.043,h===2?Io:Te,.052,7),o.beam([d,.843,2.93],[d,.337,4.01],.043,h===2?Io:ye,.052,7)}o.box(.414*n,-.14,4.731,.744,.453,.6,c0);for(let h=0;h<4;h++)s.box((.194+h*.147)*n,-.131,5.04,.078,.144,.024,se(16761982,h===0?1.7:.52));for(let h=0;h<3;h++){const d=.82+h*.127;o.tube(d*n,.907-h*.083,1.522,.063,3.929,h===1?Io:ye,8);for(let b=0;b<5;b++)o.tube(d*n,.907-h*.083,.133+b*.687,.089,.153,Te,8)}o.tube(.954*n,.412,-5.05,.091,2.81,ye),o.tube(.954*n,.412,-6.73,.054,1.5,Te,8);for(let h=0;h<3;h++)o.box(n*.938,.52,-5.67+h*.22,.216,.12,.095,v0)}for(const n of[-1,1]){const l=n===1?0:.149;for(let h=0;h<(n===1?3:2);h++){const d=.029*h;o.hose([[n*.814,.756+d,-.026],[n*1.038,.944+d,.602],[n*1.072,1.046+d,1.161+l],[n*1.199,.901+d,1.981],[n*.946,.802+d,2.813],[n*.684,.678+d,3.274],[n*.516,.504+d,3.94]],.027,h===0?H2:h===1?Te:ye,6,15)}for(const h of[1.12,1.82,2.88,3.07])o.box(n*(h>2?.834:1.054),h>2?.86:1.04,h,.198,.08,.05,f0,[.17,0,n*.17]);for(let h=0;h<4;h++){const d=1.16+h*.235,b=n*(2.21+h*.023);o.box(b,1.422-.009*h,d,.094,.037,.151,h===2?Io:c0,[0,0,-.11*n]),o.box(b,1.443-.009*h,d+.045,.06,.013,.036,v0)}}const{canopy:f,windshield:r}=O2(t,e),i=$2(o,t);return a.mesh(t,e.enamel),o.mesh(t,e.iron),s.mesh(t,e.lights,!1),{canopy:f,windshield:r,jets:u,outlets:p,verniers:i}}const J2=L();function ec(t){const e=t.getAttribute("position"),a=t.index.array,o=Array.from({length:9},()=>({bounds:new Qr,indices:[]})),s=L();for(let c=0;c<a.length;c+=3){const u=a[c],p=a[c+1],f=a[c+2],r=e.getZ(u),i=e.getZ(p),n=e.getZ(f),h=Math.max(r,i,n)-Math.min(r,i,n)>530?8:Math.max(0,Math.min(7,Math.floor(((r+i+n)/3+2620)/655))),{bounds:d,indices:b}=o[h];b.push(u,p,f),d.expandByPoint(s.fromBufferAttribute(e,u)),d.expandByPoint(s.fromBufferAttribute(e,p)),d.expandByPoint(s.fromBufferAttribute(e,f))}return o.filter(c=>c.indices.length).map(({bounds:c,indices:u})=>{const p=new P0;for(const f of Object.keys(t.attributes))p.setAttribute(f,t.attributes[f]);return p.setIndex(u),p.boundingBox=c,p.boundingSphere=c.getBoundingSphere(new ss),p})}function tc(t){const e=new DataView(t),a=new yn,o={};let s=0;for(const c of S2()){const{type:u,side:p,fine:f}=c,r=A2(c,a),i=e.getUint32(s,!0);if(i!==r.attributes.position.count)throw Error("Rebake defense lighting for "+u);s+=4,r.setAttribute("access",new x1(new Uint8Array(t,s,i),1,!0)),s+=i,tn(u)&&(r.setAttribute("returnLight",new x1(new Uint8Array(t,s,i*3),3,!0)),s+=3*i);const n=o[u+p]??={type:u,side:p};n[f?"near":"far"]=r,f&&tn(u)&&(n.shell=T2(r))}return o}function oc(t,e,a,o,s,c,u,p,f){const r=Array.from({length:6},()=>new Zo),i=Math.min(o.shadowSize,2048),n=new Map,l=Ws(i,3270,13900,s),h={...a.shared,altitude:f.altitude,planetUp:f.planetUp,bursts:{value:r},silhouette:{value:l.map},fleetLight:{value:new De},pitch:{value:1/i},shadowPixel:{value:2.91}},d=el(e,s,t,u,h),b=da(h,!0),v=da(h),x=da(h,!1,!0),M=new Re;t.add(M);const k=new te(5);for(const O of[-1,1])w0(k,0,O*4.45,0,1.41,1.21);for(let O=0;O<k.p.length;O+=3){const G=Math.abs(k.p[O]),W=k.p[O+2];k.p[O+1]+=d1(G,W)+.032,J2.set(-(d1(G+.01,W)-d1(G-.01,W))*50*Math.sign(k.p[O]),1,-(d1(G,W+.01)-d1(G,W-.01))*50).normalize().toArray(k.n,O)}const z=k.mesh(p,v,!1),S=new v1(k2(v),v,6);S.frustumCulled=!1,S.instanceMatrix.setUsage(ot),M.add(S);const T=[S],R={};let w=0;for(const[O,G]of Object.entries(c)){if(tn(G.type))continue;const W=[],Q=["mount","battery"].includes(G.type);for(const $ of Q?[!0]:[!1,!0]){const J=$?G.near:G.far,oe=new v1(J,Q||!$?v:x,156);$&&!Q&&(d.add(oe),oe.userData.tile=w++),oe.instanceMatrix.setUsage(ot),oe.frustumCulled=!1,M.add(oe),W.push(oe),T.push(oe)}R[O]=W}const m=[],y=new De,g=L(1,1,1),A=L(),C=L(),D=tl(),q=ol(t,a.noise.value,[],f.cumulus,e),I=D2(t,a.noise.value,v),V=V2(t,f),j=[];function _(O){const G=O.type+O.side,W=c[G];let Q=b;if(O.giant||O.type==="special"){const H=G+":"+O.q.toArray().join(",");let X=n.get(H);if(!X){const he=O.type==="carrier"?2750:O.type==="frigate"?713:O.radius,Ee=Math.min(i,O.type==="carrier"?2048:O.type==="frigate"?1536:1024),x0=Ws(Ee,he,5*he,s),a0=new Ve(W.near,b);a0.castShadow=!0;const s0=new Re;s0.add(a0),x0.draw(e,s0,L(),u.clone().applyQuaternion(O.inv)),X={map:x0,res:Ee,width:he},n.set(H,X)}const{map:Y,res:ee,width:ae}=X;Q=da({...h,silhouette:{value:Y.map},fleetLight:{value:new De},formationDepth:h.silhouette,formationLight:h.fleetLight,formationPitch:h.pitch,pitch:{value:1/ee},shadowPixel:{value:1.87*ae/ee}},!0),O.type==="carrier"&&(Q.defines.CARRIER_BAY=1),Q.defines.FORMATION=1,Q.userData.shadow=Y.matrix}const $=new Re,J=new Re,oe=O.type==="carrier"?W.sections??=ec(W.near):[W.near];for(const H of oe){const X=new Ve(H,Q);X.castShadow=!0,J.add(X)}const be=new Ve(W.far??W.near,Q);be.castShadow=!0,$.add(J,be),M.add($),j.push({m:$,a:O,fine:J,coarse:be,material:Q})}function N(){for(const{m:O,material:G}of j)M.remove(O),G!==b&&G.dispose();j.length=0}const P=new Re,F=[];function E(O){let G=0;for(const{a:W,coarse:Q}of j){if(W.death||O.distanceToSquared(W.p)>(W.radius+5310)**2)continue;let $=F[G++];$||($=new Ve(Q.geometry,b),F.push($),$.castShadow=!0,P.add($)),$.geometry=Q.geometry,$.position.copy(W.p),$.quaternion.copy(W.q),$.visible=!0}for(;G<F.length;G++)F[G].visible=!1;l.draw(e,P,O,u)}const U=L(1e5,0,0);let B=-1;function K(O,G){z.visible=!0;const W=O.pilot.p;for(;j.length<O.vessels.length;)_(O.vessels[j.length]);D.set(G,t);for(const{m:$,a:J,fine:oe,coarse:be,material:H}of j){const X=W.distanceTo(J.p);if($.visible=(!J.death||J.breaking)&&X<21500,!$.visible)continue;const Y=J.type==="carrier"?4050:J.type==="frigate"?2200:1550;oe.visible=X<Y,be.visible=!oe.visible,$.position.copy(J.p),$.quaternion.copy(J.q),$.updateWorldMatrix(!0,!1),H.userData.shadow&&H.uniforms.fleetLight.value.copy($.matrixWorld).invert().premultiply(H.userData.shadow)}(Math.abs(O.time-B)>.23||U.distanceToSquared(W)>365**2)&&(B=O.time,E(U.copy(W))),h.fleetLight.value.copy(t.matrixWorld).invert().premultiply(l.matrix);for(const $ of T)$.count=0;d.begin();const Q=Math.min(542,148*G.projectionMatrix.elements[5])**2;for(const $ of O.units){if($===O.pilot||!me($)||!$.airborne&&$.type!=="battery")continue;const J=W.distanceToSquared($.p);if(J>10400**2)continue;const oe=!!$.airborne&&J<Q&&D.visible($.p),be=R[$.type+$.side][Number(oe)];if(oe&&d.assign($,be.count,be.userData.tile),be.setMatrixAt(be.count++,y.compose($.p,$.q,g)),$.takeoff!=null&&J<1510**2){const H=1-ne.smoothstep(O.time-$.takeoff,6.63,8.35);H>0&&S.setMatrixAt(S.count++,y.compose($.p,$.q,A.set(1,H,1)))}}for(const $ of O.guns){if($.parent.death||W.distanceToSquared($.p)>5200**2)continue;const J=R["mount"+$.parent.side][0];J.setMatrixAt(J.count++,y.compose($.p,$.q,A.setScalar($.scale)))}for(const $ of T)$.visible=$.count>0,$.count&&($.instanceMatrix.clearUpdateRanges(),$.instanceMatrix.addUpdateRange(0,$.count*16),$.instanceMatrix.needsUpdate=!0);d.draw(),m.length=0;for(const $ of O.blasts)$.live&&($.energy=$.size*$.size*Math.exp(-4*$.age/$.ttl),$.power=$.energy/(100+$.p.distanceToSquared(W)),m.push($));m.sort(($,J)=>J.power-$.power);for(let $=0;$<6;$++){const J=m[$];if(!J){r[$].w=0;continue}C.copy(J.p).applyMatrix4(t.matrixWorld),r[$].set(C.x,C.y,C.z,J.energy*1.61)}a.shared.flashLight.value.copy(r[0]),a.shared.occlusion.value=P2(O,u)?.052:1,C.set(O.fired%2?-5:5,.43,-3.11).applyQuaternion(O.pilot.q).applyQuaternion(t.quaternion),a.shared.ionLight.value.set(C.x,C.y,C.z,O.flash*136),q(O,G),V(O),I(O)}return{reset:N,update:K,badge:z}}const{sin:R1,cos:Rs,abs:ac,max:Cs}=Math,{smoothstep:U1,clamp:mr,lerp:ka}=ne,vr=L(0,1,0),sc=L(0,0,-1),nc=L(),rc=new De,Ps=new ge,ic=new ge,za=L(),C1=L(),lc=L(),Nt=L(),Sa=L(),nn=t=>U1(t,1560,6280),cc=[[0,34,415],[-156,47,361],[169,-31,462],[-390,-97,866],[478,129,1054],[-237,152,1242],[156,-63,1531],[631,-152,1916]];class fc{constructor(e){this.axis=L().subVectors(h0,e.p).normalize(),this.right=L().crossVectors(this.axis,vr).normalize(),this.vertical=L().crossVectors(this.right,this.axis),this.origin=e.p.clone(),this.distance=e.p.distanceTo(h0),this.speed=Cs(0,e.velocity.dot(this.axis)),this.elapsed=0,this.flights=0,this.members=[]}join(e){e.wave=cc[this.flights++],e.diving=!0,e.target=null;for(const a of e.ships)a.target=null,a.breakUntil=0,a.slotPoint=L(),a.tracking=!1,a.avoid=L(),this.members.push(a)}advance(e,a){this.elapsed+=a;const o=e.velocity.dot(this.axis),s=Nt.subVectors(e.p,this.origin),c=s.dot(this.axis),u=s.addScaledVector(this.axis,-c).length(),p=ka(220,2860,nn(this.distance)),f=(1-U1(u,260,1380))*(1-U1(ac(c),490,2650))*U1(o/p,.4,.87);if(this.speed=ka(this.speed,ka(p,o+c*1.48,f),C0(ka(2.28,12,f),a)),this.distance-=this.speed*a,this.origin.addScaledVector(this.axis,this.speed*a),this.elapsed<2.26)return;const r=this.members;for(const i of r)i.avoid.setScalar(0);for(let i=0;i<r.length;i++){const n=r[i];if(!(n.death||!n.wing.diving||n.launch))for(let l=-1;l<i;l++){const h=l<0?e:r[l];if(h.death||h.launch||l>=0&&!h.wing.diving||(Nt.subVectors(n.p,h.p),l<0&&Nt.addScaledVector(h.velocity,a),Nt.lengthSq()>690**2))continue;Sa.subVectors(n.velocity,h.velocity);const d=mr(-Nt.dot(Sa)/Cs(1,Sa.lengthSq()),0,.54);Nt.addScaledVector(Sa,d);const b=l<0?94:51,v=Nt.length();if(v>=b)continue;const x=(b-v)/(Cs(.1,v)*(.169+d*.54)),M=l>=0&&!n.escort&&!h.escort,k=x*(M?.64:1);n.avoid.addScaledVector(Nt,k),l>=0&&h.avoid.addScaledVector(Nt,-k)}}}steer(e,a){const{wing:o,slot:s}=e,[c,u,p]=o.wave,f=c<0?-1:1,r=Math.ceil(s/2),i=s%2?r:-r,n=this.elapsed*.52+o.phase-r*.19,l=1-U1(this.distance,2080,5510),d=(1+.64*l)*(c+i*44)+f*(98*R1(n)+51*Rs(n*1.61)),b=u+61*Rs(n*1.12)+i*(13+16*R1(n))+17*R1(n*2.04+e.seed),v=p*(1-.46*l)-r*62+46*R1(n*.81)+i*13;za.copy(this.origin).addScaledVector(this.right,d).addScaledVector(this.vertical,b).addScaledVector(this.axis,v),e.tracking?C1.subVectors(za,e.slotPoint).multiplyScalar(1/a):C1.copy(this.axis).multiplyScalar(this.speed),e.slotPoint.copy(za),e.tracking=!0;const x=mr(this.speed*.67,340,1580);C1.add(lc.subVectors(za,e.p).multiplyScalar(1.24).clampLength(0,x)),C1.add(e.avoid),e.velocity.lerp(C1,C0(8.3,a)),e.intent.copy(e.velocity).normalize();const M=f*.59*Rs(n)+.21*R1(n*1.61)+.09*i;e.roll+=(M-e.roll)*C0(3.1,a),Ps.setFromRotationMatrix(rc.lookAt(nc,e.intent,vr)),Ps.multiply(ic.setFromAxisAngle(sc,-e.roll)),e.q.slerp(Ps,C0(6,a)),e.p.addScaledVector(e.velocity,a)}}const{sin:$e,cos:rt,min:Ro,max:Aa,abs:ao}=Math,{lerp:lo,clamp:Ds,smoothstep:U0}=ne,Fn=L(0,1,0),so=L(0,0,-1),dc=L(),L0=L(),ke=L(),W0=L(),no=L(),i1=L(),Bt=L(),F0=L(),ro=L(),uc=new De,io=new ge,xr=new ge,Ot=(t,e)=>t.setFromRotationMatrix(uc.lookAt(dc,e,Fn)),Lo=b0.clone().multiply(new ge().setFromAxisAngle(Fn,Math.PI)),hc=b0.clone().multiply(new ge().setFromEuler(new y1(-.36,.67,.41))),pc=b0.clone().multiply(new ge().setFromEuler(new y1(.042,-.268,-.46))),mc=Lo.clone().multiply(new ge().setFromEuler(new y1(-.083,.523,.37))),Es=T0(0,0,-5500),P1=t=>t%3===2?"heavy":"interceptor",br=t=>lo(218,319,U0(t,1800,14e3)),gr=new Map([[0,6.76],[1,9.33],[4,11.97]]);function qs(t,e,a){const{hand:o,apex:s,offset:c,delay:u,phase:p}=t,f=e-s-u,r=.462*f+.051*c,i=1+.39*U0(f,-1,.8);return a.set(o*(58+213*$e(r)+c*29*i),o*(89*rt(r*1.41)+8+42*$e(.76*f+p)+c*23*i),-1930-319*s+211*f-19*Math.abs(c)),a.applyQuaternion(b0).add(An)}function js(t,e,a){const{hand:o,apex:s,lane:c,delay:u}=t,p=e-s-u,f=Math.sin(p*.67+c*.29);return a.set(o*(154-124*p+c*38),o*(74-78*f+c*14),-2250-s*319-205*p+Math.abs(c)*18).applyQuaternion(b0).add(An)}class vc extends _2{constructor(e,a,o,s){super(a),this.route=e,this.library=o,this.units=[],this.bySide=[[],[]],this.craft=[],this.vessels=[],this.wings=[],this.nodes=[],this.relays=[],this.carriers=[],this.guns=[],this.marker=L(),this.stage=0,this.phase="FLIGHT DECK",this.complete=!1,this.offset=0,this.transfer=0,this.entry=0,this.end=0,this.runwayLaunches=0,this.pilot=this.unit("player",0,L()),this.pilot.airborne=!0;for(const[c,u,p]of[[0,0,0],[-2160,850,-4220],[1650,-941,-5560]])this.carriers.push(this.unit("carrier",0,T0(c,u,p),b0));this.home=this.carriers[0],this.enemyCarrier=this.unit("carrier",1,T0(-1530,473,-10500),Lo);for(const[c,u,p,f=b0]of[[-1260,42,-4030],[1190,-148,-4270],[1870,830,-5100],[-4270,-690,-5100],[4590,174,-4610],[-183,295,-4050,pc]])this.unit("frigate",0,T0(c,u,p),f);for(const[c,u,p,f=Lo]of[[-2410,117,-7210],[1140,161,-7140,mc],[3280,-638,-7960],[-960,-580,-7410]])this.unit("frigate",1,T0(c,u,p),f);for(const[c,u,p]of[[-349,129,-4650],[83,-37,-3780]])this.unit("special",0,T0(c,u,p),hc);for(const[c,u,p]of[[-250,98,-6310],[986,-298,-6770]])this.relays.push(this.unit("special",1,T0(c,u,p),Lo));for(let c=0;c<12;c++){const u=this.carriers[c%3],p=this.squad(0,!1);for(let f=0;f<5;f++){const r=(f%2?1:-1)*(f===0?0:Math.ceil(f/2)),i=c<3,n=i?u.p:T0((c%2?1:-1)*(480+(c-3)*227),$e(c*5)*451,-3320-c%4*359),l=L(r*(i?32:62),i?5+ao(r)*4:this.rng(-54,54),i?va-182+ao(r)*55:f*63);c===0&&f===0&&(l.z-=79);const h=this.member(p,P1(f+c),l.applyQuaternion(b0).add(n),b0);if(h.velocity.set(0,0,-(i?112:224)).applyQuaternion(b0),i&&(h.launch=u,h.launchSpeed=112),c===0&&f>0&&(h.escort=f),c===3||c===4){const d=c===3?1:-1,b=r*43;h.p.copy(T0(d*(756+b),d*(144+b*.53),-2930+51*f)),h.origin.copy(h.p),h.velocity.set(-d*103,-d*12,-211).applyQuaternion(b0),Ot(h.q,h.velocity),h.intent.copy(h.velocity).normalize(),h.crossing=T0(-d*(525-b),d*(47+b*.92),-5260+45*f),h.clearAt=7.95+f*.27+d*.52}if(c===5||c===6){const d=c===5?4.81:10.04,b=h.sweep={hand:c===5?-1:1,apex:d,lane:r,delay:f*.134};js(b,0,h.p),h.origin.copy(h.p),h.velocity.subVectors(js(b,.1,ke),h.p).multiplyScalar(10),Ot(h.q,h.velocity),h.intent.copy(h.velocity).normalize()}}}for(let c=0;c<8;c++){const u=this.squad(1,!1),p=(c%2?1:-1)*(c*251+93);for(let f=0;f<5;f++){const r=T0(p+(f-2)*53,193*$e(c*2)+this.rng(-49,49),-5720-c%3*471-f*83),i=this.member(u,P1(c+f+1),r,Lo);if(i.velocity.set(0,0,147).applyQuaternion(b0),gr.has(c)){const n=i.patrol={hand:c===1?-1:1,apex:gr.get(c)+.18*rt(u.phase),phase:u.phase,offset:f%2?(f+1)/2:-f/2,delay:f*.171};qs(n,0,i.p),i.origin.copy(i.p),qs(n,.1,i.velocity).sub(i.p).multiplyScalar(10),i.intent.copy(i.velocity).normalize(),Ot(i.q,i.intent),i.inv.copy(i.q).invert()}}}for(let c=0;c<2;c++){const u=this.squad(1,!1);for(let p=0;p<4;p++){const f=L((p-1.5)*31,3+5*(p%2),va-p*31).applyQuaternion(Lo).add(this.enemyCarrier.p),r=this.member(u,P1(p+c),f,Lo);r.launch=this.enemyCarrier,r.launchSpeed=138,r.release=5.5+c*7,r.waiting=!0}}this.launch(s),this.directives()}unit(e,a,o,s=new ge){const[c,u,p]=ql[e],r={id:this.units.length,type:e,side:a,p:o,q:s.clone(),inv:s.clone().invert(),velocity:L(),origin:o.clone(),radius:c,hp:u,maxHp:u,speed:p,name:El[e]?.[a]??"PILOT",death:0,grace:0,field:0,seed:this.rng(0,Z),next:this.rng(),nextTarget:0,ports:[],exhausts:ds(e,a)};r.giant=e==="carrier"||e==="frigate",r.shell=this.library?.[e+a]?.shell,(r.giant||e==="special"||e==="node")&&this.vessels.push(r);for(const i of Cn(e,a)){const n={parent:r,p:L(),q:s.clone(),offset:i,scale:e==="carrier"?2.55:e==="battery"?1.19:1,next:this.rng(.4,3.8),track:this.rng(),target:null};r.ports.push(n),this.guns.push(n)}return this.units.push(r),this.bySide[a].push(r),r}squad(e,a){const o={id:this.wings.length,side:e,surface:a,ships:[],target:null,goal:L(),at:this.rng(),phase:this.rng(0,Z)};return this.wings.push(o),o}member(e,a,o,s){const c=this.unit(a,e.side,o,s);return c.slot=e.ships.length,c.wing=e,c.surface=e.surface,c.airborne=!0,c.breakUntil=0,c.roll=0,c.evasion=0,c.nextRoll=this.rng(4,12),c.intent=L(0,0,-1).applyQuaternion(c.q),c.command=c.speed,c.rethink=this.rng(0,.147),e.ships.push(c),this.craft.push(c),c}setPose(e){e.spin.setScalar(0),e.vector.setScalar(0),e.bank=e.kick=e.boost=e.jolt=0,e.jet=e.airbrake=e.drifting=!1,e.throttle=.86,e.lever=1,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}launch(e){let a=this.stage>=2?this.forwardBase:null;me(a)||(a=this.carriers.find(me)),(!a||this.stage>=2&&!a.surface)&&(a=this.stage>=2?this.deployBase():this.unit("carrier",0,T0(0,920,1350),b0),a.surface||this.carriers.push(a));const o=this.pilot;o.death=0,o.hp=100,o.grace=this.time+6,this.shield=100,this.lastHurt=-10,this.home=a,o.p.set(0,0,va).applyQuaternion(a.q).add(a.p),o.q.copy(a.q),o.velocity.set(0,0,-63).applyQuaternion(o.q).add(a.velocity),this.respawn=0,this.target=null,this.damage=0,this.transfer=0,this.pullUp=!1,this.setPose(e)}deployBase(){const e=new ge().setFromEuler(new y1(-.127,-.143,0,"YXZ")),a=this.unit("carrier",0,L(-1180,1660,10100),e);return a.surface=!0,this.forwardBase=a,a}join(e){if(this.respawn||this.complete||this.inBay)return;const a=this.pilot;this.stage===0&&a.p.distanceTo(Es)>7400&&a.p.copy(T0(0,0,-3510)),this.stage===2&&a.p.distanceTo(h0)>13e3&&a.p.copy(h0),this.stage===1&&e.altitude<2800&&a.p.distanceTo(h0)>19900&&a.p.copy(T0(0,0,-3510)),ke.subVectors(this.marker,a.p).normalize(),Ot(a.q,ke),a.velocity.copy(ke).multiplyScalar(Ro(a.velocity.length(),br(e.altitude))),this.setPose(e)}beginDrop(){this.stage=1,this.entry=this.time,this.marker.copy(h0),this.descent=new fc(this.pilot),this.wake=new F2;for(const e of this.wings)!e.side&&e.id%3!==1&&this.descent.join(e);for(const[e,a,o]of Rn){const s=this.unit("node",1,L(a,vo(a,o)+118,o));s.name=e,s.surface=!0,this.nodes.push(s)}for(const[e,a]of oi)this.unit("battery",1,L(e,vo(e,a)+25,a)).surface=!0}beginCity(){this.forwardBase||this.scramble(),this.stage=2,this.arrival=this.time}scramble(){const e=this.deployBase();for(let a=0;a<6;a++){const o=this.squad(1,!0),s=(a%2?1:-1)*(920+598*a);a<2&&(o.intercept=this.time+19+a*4);for(let c=0;c<5;c++){const u=a<2?L(s+(c-2)*74,2310+a*870+c*76,1530+c*188+433*a):L(s+(c-2)*72,this.rng(3600,4300)+a*600+c*95,-2750+603*a+this.rng(-111,111)),p=this.member(o,P1(c+a),u,Ot(io,ke.subVectors(h0,u)));p.velocity.set(0,0,-310).applyQuaternion(p.q)}}for(let a=0;a<6;a++){const o=this.squad(1,!0);for(let s=0;s<3;s++){const c=this.member(o,"jet",L(Tn+(s-1)*22,0,-1940+73*s),io.setFromAxisAngle(Fn,Math.PI));c.takeoff=this.time+a*12.7+s*1.38,c.waiting=a>0,c.p.y=vo(c.p.x,c.p.z)+10.59}}for(let a=0;a<3;a++){const o=this.squad(0,!0);for(let s=0;s<4;s++){const c=L((s-1.5)*31,5+4*(s%2),va-s*52).applyQuaternion(e.q).add(e.p),u=this.member(o,a===0?"jet":P1(s),c,e.q);u.launch=e,u.launchSpeed=104,u.release=this.time+a*9,u.waiting=a>0}}}get enemies(){return this.bySide[1].filter(me).length}directives(){if(this.stage===0&&this.intercepts>=16&&!this.relays.some(me)&&this.beginDrop(),this.stage===1){const c=this.pilot.p.distanceTo(h0);!this.forwardBase&&c<16300&&this.scramble();const{x:u,y:p,z:f}=this.pilot.p,r=p<2080&&f<3300&&f>-5250&&ao(u+1160)<5520;(c<1950||r)&&this.beginCity()}const e=this.pilot.p;F0.subVectors(e,this.home.p).applyQuaternion(this.home.inv),this.inBay=F0.z>lt&&F0.z<-1460&&ao(F0.x)<189&&ao(F0.y)<88;let a=null,o=1/0;if(this.stage!==1){let c=this.stage===0?this.relays:this.nodes;this.stage===0&&!c.some(me)&&(c=this.craft);for(const u of c){if(!me(u)||!u.side)continue;const p=e.distanceToSquared(u.p)*(this.priority===u?.69:1);p<o&&(a=u,o=p)}}this.priority=a,this.marker.copy(a?.p??h0),a?.type==="node"&&(this.marker.y+=67),this.phase=this.inBay?"CARRIER LAUNCH":this.stage===0?"ORBITAL INTERCEPT":this.stage===1?"ATMOSPHERIC ENTRY":"HARBOR ASSAULT",this.stage===2&&!a&&(this.end||(this.end=this.time+3.85),this.phase="HARBOR SECURED",this.time>=this.end&&!this.respawn&&(this.complete=!0));const s=this.stage===0?e.distanceTo(Es)>7400:this.stage===2?e.distanceTo(h0)>13e3:ke.subVectors(h0,e).normalize().dot(Bt.copy(so).applyQuaternion(this.pilot.q))<.88;this.offset=s&&!this.respawn?1e3:0}selectTarget(e,a=null,o=null){let s=null,c=1/0;const u=e.surface??!1,p=e.type==="battery",f=o?o.p:e.p;o&&Bt.set(Math.sign(o.offset.x),0,0).applyQuaternion(e.q);for(const r of this.bySide[1-e.side]){if(!me(r))continue;if(r===this.pilot){if(this.time<r.grace)continue;if(a){let l=0;for(const h of this.wings)h!==a&&h.target===r&&me(h.leader)&&l++;if(l>=2)continue}}if(r!==this.pilot&&!!r.surface!==u)continue;ke.subVectors(r.p,f);const i=ke.length();if(!i||i>(o?p?2850:8400:11500)||o&&!p&&ke.dot(Bt)<-.14*i||p&&ke.y<0||a&&r.giant&&i<1400)continue;const n=i*(r.giant?o?.84:2.6:r.type==="special"?1.3:r.type==="node"?4.6:1)*(r===this.pilot?o?1.38:.91:1)*this.rng(.75,1.29);n<c&&(c=n,s=r)}return s}controlWing(e){const a=e.ships.find(me);if(!a)return;if(e.leader=a,e.diving&&(this.descent.distance<2550||a.p.distanceTo(h0)<1790)){e.diving=!1,e.surface=!0;for(const s of e.ships)s.surface=!0}if(e.diving)return;if(e.intercept&&this.time<e.intercept&&me(this.pilot)){e.target=this.pilot,e.goal.copy(this.pilot.p);return}const o=this.time;if((!me(e.target)||o>e.at)&&(e.target=this.selectTarget(a,e),e.at=o+this.rng(3.8,7.35)),me(e.target))e.goal.copy(e.target.p);else{const s=.184*o+e.phase;e.goal.set(2110*rt(s),$e(s*2)*470,2310*$e(s)),e.surface?e.goal.add(no.set(-580,820,-400)):e.goal.add(Es)}}decide(e){const a=e.wing,o=this.time,s=a.phase+o*.93-e.slot*.38,c=e.slot%2?1:-1,u=1+ao(e.slot-1)*.52,p=a.leader,f=a.diving;if(f){const n=nn(e.p.distanceTo(h0));L0.copy(h0).add(no.set((a.id-5.5)*275+$e(s)*90,e.slot*61+270*$e(s*.41),-800+311*rt(a.phase))),e.command=lo(e.speed,3020,n)}else{a.intercept>o&&me(this.pilot)?e.target=this.pilot:(!me(e.target)||e.nextTarget<o)&&(e.target=me(a.target)&&this.rng()<.71?a.target:this.selectTarget(e,a),e.nextTarget=o+this.rng(1.12,4.7));const n=e.target,l=me(n)?n.p.distanceTo(e.p):8e3;l<(n?.giant?n.radius:n?.airborne?112:200)&&o>e.breakUntil+.45&&(e.breakUntil=o+this.rng(1.4,3.2),this.rng()<.42&&(e.nextRoll=o)),L0.copy(a.goal),me(n)&&L0.copy(n.p).addScaledVector(n.velocity,Ro(1,l/1210));const h=u*U0(l,150,1e3);L0.x+=h*(c*145+89*rt(s)),L0.y+=h*(121*$e(s)+65*rt(o*.69+e.seed)),L0.z+=h*113*$e(s*.74);const d=me(p)&&p!==e?p.p.distanceTo(e.p):0;if(d>0){ke.set(c*(52+20*e.slot),27*$e(s)+c*21,47+39*e.slot).applyQuaternion(p.q).add(p.p),ke.addScaledVector(p.velocity,.74);const b=.18*U0(l,380,1200)+.81*U0(d,350,1320);L0.lerp(ke,b)}e.command=e.speed*(1+.22*U0(d,380,980)+.05*$e(s*.66)),o<e.breakUntil&&(L0.set(c*330,170*$e(e.seed)+110,-427).applyQuaternion(e.q).add(e.p),e.command*=1.23)}if(e.crossing&&o<e.clearAt&&!this.stage&&o>e.breakUntil){const n=U0(o,e.clearAt-1.57,e.clearAt);ke.copy(e.crossing),ke.y+=38*$e(s),L0.sub(e.p).setLength(e.p.distanceTo(ke)).add(e.p),L0.lerp(ke,1-n),e.command=lo(242+7*rt(s),e.command,n)}if((e.patrol||e.sweep)&&!this.stage){const n=e.patrol??e.sweep,l=e.patrol?qs:js,h=n.apex+n.delay+(e.patrol?.97:2.28);if(o<h){const d=1-U0(o,h-1.31,h),b=l(n,o+.74,ke),v=l(n,o+.41,no).distanceTo(l(n,o-.09,ro))*2;L0.sub(e.p).setLength(180).add(e.p).lerp(b,d),e.command=lo(e.command,v,d)}}const r=e.intent.subVectors(L0,e.p).normalize();if(f){const n=Bt.copy(so).applyQuaternion(e.q).dot(r);e.command=lo(e.speed,e.command,U0(n,.61,.964))}if(e.patrol&&o<e.patrol.apex+2&&!this.stage)for(const n of this.bySide[0]){if(!n.airborne||!me(n)||e.p.distanceToSquared(n.p)>370**2)continue;ro.subVectors(e.p,n.p),no.subVectors(e.velocity,n.velocity);const l=-ro.dot(no)/Aa(1,no.lengthSq());if(l<0||l>.67)continue;ro.addScaledVector(no,l);const h=n===this.pilot?51:36,d=ro.length();d<h&&r.addScaledVector(ro,.61*(1-d/h)/Aa(1,d))}W0.copy(e.p).addScaledVector(e.velocity,.93);for(const n of this.vessels)if(n.giant&&me(n)&&n.p.distanceToSquared(W0)<(n.radius+480)**2){F0.subVectors(W0,n.p).applyQuaternion(n.inv);const l=n.type==="carrier";F0.z-=Ds(F0.z,l?-2340:-456,l?2280:448),F0.y*=l?1.86:2.1;const h=l?n.side?1230:942:n.side?398:315,d=F0.length();d<h&&(F0.y*=1.7,r.addScaledVector(F0.normalize().applyQuaternion(n.q),2.62*(1-d/h)))}for(const n of this.craft){if(n===e||!me(n)||Math.abs(e.p.x-n.p.x)>87)continue;const l=e.p.distanceToSquared(n.p);l<7200&&r.addScaledVector(ro.subVectors(e.p,n.p),27/(34+l))}if(e.surface||e.p.y<2300){const n=W0.x<-4260?174:ao(W0.x)<2400&&W0.z<-850?667:363;W0.y<n&&(r.y+=Ds((n-W0.y)/150,0,2.7)),W0.y>2290&&(r.y-=.57),W0.z<-4340&&(r.z+=1.8),W0.x>2840&&(r.x-=1.86),W0.x<-5900&&(r.x+=1.75)}r.normalize();const i=Bt.set(1,0,0).applyQuaternion(e.q);e.bank=Ds(-r.dot(i)*2.1+.29*$e(s),-1.3,1.3),o>e.nextRoll&&(e.evasion=o,e.nextRoll=o+this.rng(9,21))}updateCraft(e,a){const o=this.time;if(e.launch)if(e.launch.death){if(e.launch=null,e.waiting){e.death=o;return}}else{if(e.release&&e.release>o)return;e.waiting&&(e.p.copy(e.origin).add(ro.subVectors(e.launch.p,e.launch.origin)),e.waiting=!1),e.launchSpeed=Ro(277,e.launchSpeed+a*98),e.velocity.set(0,0,-e.launchSpeed).applyQuaternion(e.q).add(e.launch.velocity),e.p.addScaledVector(e.velocity,a),F0.subVectors(e.p,e.launch.p).applyQuaternion(e.launch.inv).z<lt-265&&(e.launch=null,e.rethink=0);return}if(e.takeoff!=null){const p=o-e.takeoff;if(p<0)return;e.waiting=!1;const f=Aa(0,p-6.32),r=Ro(8.42,p);e.velocity.set(0,Ro(121,f*35),r*24.2),e.p.z+=e.velocity.z*a,e.p.y=vo(e.p.x,e.p.z)+10.59+17.5*f*f,Ot(e.q,ke.set(0,U0(p,5.7,8.62)*.61,1)),p>9.68&&(e.takeoff=null,this.runwayLaunches++,e.rethink=0);return}if(e.wing.diving&&!e.escort&&this.descent.elapsed>2.26){this.descent.steer(e,a);return}if(o>=e.rethink&&(this.decide(e),e.rethink=o+this.rng(.089,.153)),e.escort&&me(this.pilot)&&!this.inBay&&o>e.breakUntil){const p=this.pilot,f=e.escort>2?1.98:1,r=o*.59+e.escort*1.73,i=e.escort%2?1:-1,n=no.set(i*(38+11*$e(r))*f,11+13*rt(r*.77)*f+(e.escort>2?14:-2),-(63+18*$e(r*.59))*f);n.applyQuaternion(p.q).add(p.p),this.stage===2&&(e.surface=!0,n.y=Math.max(266,n.y));const l=L0.subVectors(n,e.p);if(l.length()<6400||e.wing.diving){const d=ke.copy(p.velocity).addScaledVector(l,1.66),b=Math.max(351,p.velocity.length()*1.36+135),v=C0(this.stage===1?6.7:3.8,a);e.velocity.lerp(d.clampLength(70,b),v);const x=e.escort>2?.6*$e(r):.346*$e(r);Ot(io,e.velocity).multiply(xr.setFromAxisAngle(so,x)),e.q.slerp(io,C0(4.7,a)),e.p.addScaledVector(e.velocity,a),e.p.y<800&&this.plan.obstructed(e.p.x,e.p.y,e.p.z,5)&&this.destroy(e),this.fireCraft(e);return}}const s=e.evasion&&o<e.evasion+1.37?Z*U0(o-e.evasion,0,1.37):0;e.roll+=((e.bank||0)-e.roll)*C0(4.26,a),Ot(io,e.intent).multiply(xr.setFromAxisAngle(so,-(e.roll+s)));const c=e.type==="heavy"?1.06:e.type==="jet"?1.29:1.56;e.q.rotateTowards(io,a*(s?5.71:c));const u=lo(e.velocity.length(),e.command,C0(e.command>680?1.8:2.74,a));if(e.velocity.lerp(ke.copy(so).applyQuaternion(e.q).multiplyScalar(u),C0(7.95,a)).setLength(u),e.p.addScaledVector(e.velocity,a),e.surface){const p=ao(e.p.x)<2400&&e.p.z<-850?510:141;e.p.y<p&&e.velocity.y<0&&(e.velocity.y*=.71),e.p.y=Aa(e.p.y,p)}this.fireCraft(e)}fireCraft(e){const a=this.time;a>=e.next&&me(e.target)&&!e.wing.diving&&(ke.subVectors(e.target.p,e.p),ke.length()<(e.type==="heavy"?2400:1880)&&ke.normalize().dot(Bt.copy(so).applyQuaternion(e.q))>.72?(i1.copy(e.target.p),this.pulse(e,e.p,e.target,i1,e.type==="heavy"&&e.target.giant),e.salvo=(e.salvo??0)+1,e.next=a+(e.salvo%4?this.rng(.173,.309):this.rng(.65,1.63))):e.next=a+.13)}shipMove(e,a){if(e.type==="node")return;const o=this.time;if(e.type==="special"){const s=o*.073+e.seed;if(e.side?e.velocity.set(rt(s)*44,$e(s*1.4)*19,rt(s*1.93)*23):e.velocity.set(25*rt(s),9*$e(2*s),-23*Math.exp(-o*.016)).applyQuaternion(b0),o>e.next){e.next=o+.83;for(const c of this.craft)e.side!==c.side||!me(c)||e.p.distanceToSquared(c.p)>=1310**2||(e.side?c.field=o+1.41:c.hp=Ro(c.maxHp,c.hp+2))}}else{const c=(e.surface?0:e.side?.16:1)*Math.exp(-o*(e.type==="carrier"?.016:.027));e.velocity.set($e(e.seed)*2*c,0,-e.speed*c).applyQuaternion(e.q)}e.p.addScaledVector(e.velocity,a)}gunMove(e,a){const o=e.parent,s=this.time;if(!me(o))return;e.p.copy(e.offset).applyQuaternion(o.q).add(o.p),s>e.track&&(e.target=this.selectTarget(o,null,e),e.track=s+this.rng(1.32,3.66));const c=e.target;me(c)?(i1.copy(c.p),c.giant||i1.addScaledVector(c.velocity,Ro(1.34,e.p.distanceTo(i1)/2190)),ke.subVectors(i1,e.p).normalize()):ke.set(Math.sign(e.offset.x)*.84,.12,-1).applyQuaternion(o.q).normalize(),Ot(io,ke),e.q.rotateTowards(io,a*(o.giant?.72:1.46)),me(c)&&s>e.next&&Bt.copy(so).applyQuaternion(e.q).dot(ke)>.956&&(yr.copy(e.p).addScaledVector(Bt,e.scale*18),this.pulse(o,yr,c,c.p,o.giant&&(!c.airborne||this.rng()<.28)),e.next=s+this.rng(o.giant?1.35:.58,o.giant?3.7:1.43))}advance(e,a,o,s=null){if(this.complete)return;this.tick++,this.time+=a;const c=this.pilot;if(this.respawn)(this.respawn-=a)<1e-7&&this.launch(e);else{const u=c.p.distanceTo(h0),p=this.stage===1?nn(u)*U0(e.altitude,1140,3600):0,f=ke.subVectors(h0,c.p).normalize().dot(Bt.copy(so).applyQuaternion(c.q)),r=this.transfer=this.inBay?0:p*U0(f,.79,.96),i=lo(br(e.altitude),2860,r);al(e,a,o,i,lo(1.96,1.34,r)),c.p.subVectors(e.position,this.route.origin).applyQuaternion(this.route.inverse),c.q.multiplyQuaternions(this.route.inverse,e.orientation),c.velocity.copy(e.velocity).applyQuaternion(this.route.inverse);for(const n of this.vessels)if(me(n)){const l=R2(n,c);l&&(this.hurt(c,l*115),this.toWorld(e),e.jolt=l)}this.plan.obstructed(c.p.x,c.p.y,c.p.z,5)&&(this.end?this.end=this.time:this.destroy(c)),this.pullUp=e.clearance<115+e.downrate*1.43&&e.downrate>51}this.directives(),this.descent&&this.descent.distance>2e3&&this.descent.advance(c,a);for(const u of this.vessels)me(u)&&this.shipMove(u,a);if(this.tick%12===1)for(const u of this.wings)this.controlWing(u);for(const u of this.craft)u.death||this.updateCraft(u,a);if(this.tick%3===1)for(const u of this.guns)this.gunMove(u,3*a);this.fight(a,o,s),this.wake?.sample(this)}}const yr=L();function xc(t,e,a,o,s,c,u,p,f,r,i,n){const l=new Re,h=Dl(),d=new kl,b=L(),v=sl(),x=new ge;let M,k,z,S,T,R;l.quaternion.copy(h.rotation);function w(){if(Nr(c,Js),c.defense=c.battle=!0,!z){S=Jl(c.world.data),z=tc(p);const A=c.light.clone().applyQuaternion(h.inverse);T=oc(l,e,a,o,s,z,A,f,i),R=a2(l,S,e,o,s,A,i),t.add(l)}T.reset(),k=new vc(h,S,z,c),M=null,l.visible=!0,r.gravity(h.rotation),document.body.classList.add("battle","defense")}function m(A,C){let D=null;M&&C.pointer&&(d.setFromCamera(C.pointer,M),D=d.ray,D.origin.applyQuaternion(h.inverse).add(k.pilot.p),D.direction.applyQuaternion(h.inverse));const q=k.fired,I=k.eliminations,V=k.damage,j=k.respawn,_=k.quake;k.advance(c,A,C,D),j&&!k.respawn&&(n(),M=null),k.fired!==q&&u.event("pulse"),(k.eliminations!==I||!j&&k.respawn||k.quake>_)&&u.event("break"),k.damage>V&&(c.jolt=.55,u.event("impact")),k.quake&&(c.jolt=Math.max(c.jolt,k.quake*.54))}function y(A){if(!c.battle){l.visible&&T&&(l.visible=!1,T.badge.visible=!1,r.gravity(null),document.body.classList.remove("battle","defense"),a.shared.flashLight.value.w=a.shared.ionLight.value.w=0,a.shared.occlusion.value=1,v(null));return}l.position.subVectors(h.origin,c.position),l.updateMatrixWorld(),b.copy(A.position).applyQuaternion(h.inverse).add(k.pilot.p),C2(k,b),A.position.subVectors(b,k.pilot.p).applyQuaternion(l.quaternion),A.updateMatrixWorld(),M=A,T.update(k,A),R.update(k.pilot.p,k),v(k,l,A)}function g(){if(!c.battle)return{};const A=k;return b.copy(c.up).applyQuaternion(x.copy(c.orientation).invert()),{battle:{bank:Math.atan2(b.x,b.y),transfer:A.transfer,time:A.time,phase:A.phase,stage:A.stage,remaining:A.enemies,complete:A.complete,throttle:c.lever,jet:c.jet,drift:c.drifting,airbrake:c.airbrake,boost:c.boost,fired:A.fired,hits:A.streak,eliminations:A.eliminations,shield:A.shield,hull:A.pilot.hp,lost:A.lost,respawn:A.respawn,ships:A.vessels.filter(C=>!C.death).length,fighters:A.craft.filter(C=>!C.death&&!C.waiting).length,objective:A.priority?.name,intercepts:A.intercepts,relays:A.relays.map(C=>C.hp),runwayLaunches:A.runwayLaunches,nodes:A.nodes.map(C=>C.hp),buildings:S.buildings}}}return{start:w,step:m,update:y,stats:g,get readout(){return k},get mirror(){return c.battle?R?.mirror:null}}}const bc=""+new URL("radiance-DHphAL4I.gz",import.meta.url).href;function gc(){const t=[],e=[],a=[];function c(p,f){const r=t.length/3;for(let i=0;i<=38;i++){const n=i/38,l=n*n;for(let h=0;h<=62;h++){const d=h/62,b=d*Math.PI*2;let v,x,M;if(p)if(p===1){const k=2.01+7.22*d,z=-5.31+.941*(k-1.91)+.068*(k-5.5)**2;v=f*(k+l*(.49+3.79*d)),x=-.63-.096*(k-4)+.05*Math.pow(Math.max(0,k-7.2),2),x+=Math.sqrt(l)*4.12+1.63*l,M=z+16.1*l}else{const k=.029+(1.24+l*.96)*Math.sqrt(l);v=f*(9.06+3.9*l)+Math.cos(b)*k,x=-.52+Math.sin(b)*k+.67*l,M=2.57+19.3*l}else{const k=Math.sqrt(l)*3.51+4.32*l;v=k*Math.cos(b)*(1+.43*l),x=-.153+k*Math.sin(b)*(.84-.14*l),M=-11.02+28.47*l}if(t.push(v,x,M),e.push(d,l,p),h<62&&i<38){const k=r+i*63+h;a.push(k,k+1,k+62+1,k+1,k+62+2,k+62+1)}}}}c(0,0);for(const p of[-1,1])c(1,p),c(2,p);const u=new P0;return u.setAttribute("position",new Ae(t,3)),u.setAttribute("flow",new Ae(e,3)),u.setIndex(a),u.computeVertexNormals(),u}const yc=`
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
}`,wc=`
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
}`;function Mc(t){const e=new P0,a=[],o=[],s=ie(672);for(let u=0;u<198;u++){const p=u%2?1:-1,f=s(2.76,9.3),r=s(.5,1.2),i=-4.6+(f-1.91)*.98,n=s(-.68,-.3);a.push(f*p,n,i,f*p,n,i);const l=s();for(let h=0;h<2;h++)o.push(l,r,h)}e.setAttribute("position",new Ae(a,3)),e.setAttribute("spin",new Ae(o,3));const c=new we({uniforms:t,transparent:!0,depthWrite:!1,blending:xt,vertexShader:`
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
 }`});return new Xr(e,c)}function kc(t,e){const a={noise:{value:e},time:{value:0},heat:{value:0},cabin:{value:0}},o=new we({uniforms:a,vertexShader:yc,fragmentShader:wc,transparent:!0,side:gt,forceSinglePass:!0,blending:xt,depthWrite:!1}),s=new Ve(gc(),o);return s.add(Mc(a)),t.add(s),s.visible=!1,function(u,p,f){s.visible=u.heat>.071,a.heat.value=u.heat,a.time.value=p,a.cabin.value=f}}const{smoothstep:Ls}=ne,Co=L(),Fs=L(),zc=L(),Vs=new ge,Ta=[[10,nl-1940,-246],[31,89500,-1010],[85,38200,-920],[115,14900,-565],[144,5050,-202],[162,2120,-168],[180,112,0]];function Sc(t,e){for(let a=1;a<Ta.length;a++){const[o,s,c]=Ta[a-1],[u,p,f]=Ta[a];if(t>u&&a!==Ta.length-1)continue;const r=u-o,i=_e((t-o)/r,0,1);e.alt=s+(p-s)*i*i*(3-2*i)+r*i*(1-i)*((1-i)*c-i*f),e.slope=6*i*(1-i)*(p-s)/r+(1-4*i+3*i*i)*c+i*(3*i-2)*f;return}}const rn={x:0,y:0,pitch:0,yaw:0,roll:0,thrust:0,brake:!1,boost:!1};function Ac(t){const e=X1(),a=X1(),o={...rn,boost:!0};function s(r){Q1(r.position,e),r.altitude=e.height,r.elevation=e.height>6e3?0:Math.max(0,_a(t,e.x,e.y)),r.battle&&r.defense&&e.height<6e3&&(r.elevation=Fo(699500-e.y,-15600-e.x,r.elevation,t)),r.clearance=r.altitude-r.elevation,r.up.copy(e.up),r.downrate=-r.velocity.dot(e.up),r.air=Math.exp(-Math.max(0,r.altitude)/5900),r.range=r.position.length(),r.travel=r.battle?0:Ls(r.range,4800,16e3)}function c(r,i,n){let l=0;for(let h=0;h<=16;h++){const d=h*.27*n;Q1(zc.copy(r.position).addScaledVector(i,d),a),l=Math.max(l,_a(t,a.x,a.y)-.245*d)}return l+Ls(l,0,165)*58}function u(r,i,n){if(s(r),!r.guided)return i;const l=r.routeTime+=n;if(l<10)return{...rn,boost:!0};const{up:h,ahead:d,right:b,height:v}=e,x=r.velocity.length();Sc(l,e);const M=_e((l-130)/44,0,1)*Math.PI*2,k=.228*Math.sin(M)*Math.sin(M*.5),z=.051*Math.sin(M)*Math.sin(M*.5);Co.copy(d).multiplyScalar(Math.cos(z)).addScaledVector(b,Math.sin(z));const S=v<5300?c(r,Co,x)+110:0,T=Math.max(e.slope+(e.alt-v)*.62,(S-v)*1.46),R=_e(T/Math.max(440,x),-.72,.65);return Co.multiplyScalar(Math.sqrt(1-R*R)).addScaledVector(h,R),Vs.copy(r.orientation).invert(),Co.applyQuaternion(Vs),Fs.copy(h).applyQuaternion(Vs),o.yaw=_e(-Math.atan2(Co.x,-Co.z)*3.1,-.66,.66),o.pitch=_e(Math.asin(_e(Co.y,-1,1))*3.1,-.67,.67),o.roll=_e((Math.atan2(-Fs.x,Fs.y)+k)*1.62,-.48,.48),o}function p(r,i){if(!r.travel)return;const n=r.velocity.length(),l=r.air,h=(r.guided?.00115:2875e-7)*l*n*n*r.travel;r.drag=h,n>.001&&r.velocity.multiplyScalar(1/(1+h*i/n));const d=Math.min(1,Math.sqrt(l)*Math.pow(n/3760,3)*6);if(r.heat+=(d-r.heat)*C0(d>r.heat?1.65:.34,i),!r.assist&&!r.guided&&r.velocity.addScaledVector(r.up,-7.48*i*(tt/(tt+r.altitude))**2*r.travel),r.clearance<4200&&r.assist&&!r.guided){const b=-r.velocity.dot(r.up);if(b>0){const v=Math.sqrt(610*Math.max(0,r.clearance-35));b>v&&r.velocity.addScaledVector(r.up,Math.min(b-v,360*i))}}}function f(r){s(r);const i=r.lens?Math.max(r.minClearance,1+21*Ls(r.velocity.length(),0,108)):22;if(r.clearance>=i)return;const n=-r.velocity.dot(r.up);r.position.addScaledVector(r.up,i-r.clearance),n>0&&r.velocity.addScaledVector(r.up,n*1.04),n>10&&(r.jolt=Math.min(1,n/110)),s(r)}return{drive:u,atmosphere:p,contact:f,survey:s,data:t}}function Tc(t,e){const a=X1(),o=L();e.wrapS=e.wrapT=w1;const s=_0.clone(),c={climate:{value:new Zo(1,1,0,0)},terrainBase:{value:o},planetUp:{value:a.up},mapEast:{value:a.right},mapNorth:{value:a.ahead},cartesian:{value:new m0},terrainTime:{value:0},altitude:{value:0},noise:{value:t},solar:{value:_0},weather:{value:e},heating:{value:0},engagement:{value:0},harborActive:{value:0},cityRoof:{value:null},streetAtlas:{value:null},exposure:{value:0}};function u(p,f,r){Q1(p.position,a),o.copy(f),c.cartesian.value.set(a.x,a.y),c.altitude.value=a.height,c.terrainTime.value=r,c.heating.value=p.heat,c.engagement.value=+!!p.battle,c.harborActive.value=+!!(p.battle&&p.defense),c.exposure.value=p.ev+(c.harborActive.value?.51*(1-ne.smoothstep(a.height,3200,15600)):0),p.light?_0.copy(p.light):_0.copy(s),c.climate.value.fromArray(p.climate)}return{params:c,frame:a,update:u}}const us=`
vec3 groundLight(float sourceHeight) {
  float twilight=smoothstep(-.232,.023,sourceHeight);
  return mix(vec3(.113,.139,.197),vec3(1.),twilight);
}
vec3 nightAir(float sourceHeight) {
  return vec3(.008,.013,.028)*(1.-smoothstep(-.205,.013,sourceHeight));
}
`,eo=`
${us}
const float R=${tt.toFixed(5)};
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
`;function Rc(){const a=new Uint8Array(2304),o=new Float64Array(2304),s=new Uint8Array(2304),c=ie(21558),u=[];for(let n=-6;n<=6;n++)for(let l=-6;l<=6;l++)u.push([l+48,n+48,Math.exp(-(l*l+n*n)/(2*1.44*1.44))]);function p(n,l){a[n]=l;const h=n%48,d=Math.floor(n/48),b=l?1:-1;for(const[v,x,M]of u)o[(h+v)%48+48*((d+x)%48)]+=b*M}function f(n){let l=-1,h=-1/0;for(let d=0;d<2304;d++){if(a[d]!==n)continue;const b=n?o[d]:-o[d];b>h&&(h=b,l=d)}return l}const r=2304/8;for(let n=0;n<r;){const l=Math.floor(c(0,2304));a[l]||(p(l,1),n++)}for(let n=0;n<2304;n++){const l=f(1);p(l,0);const h=f(0);if(p(h,1),l===h)break}const i=a.slice();for(let n=r-1;n>=0;n--){const l=f(1);p(l,0),s[l]=Math.floor(256*n/2304)}for(let n=0;n<2304;n++)i[n]&&p(n,1);for(let n=r;n<2304;n++){const l=f(0);p(l,1),s[l]=Math.floor(256*n/2304)}return new Yo(s,48,48,ta)}let l1;function Cc(){return l1||(l1=Rc(),l1.wrapS=l1.wrapT=w1,l1.needsUpdate=!0),l1}function Pc(){const e=new Float32Array(2097152),a=ie(91567);for(let f=4;f<=128;f*=2){const r=Float32Array.from({length:f**3},()=>a(-1,1)),i=new Int32Array(128),n=new Int32Array(128),l=new Float32Array(128);for(let b=0;b<128;b++){i[b]=Math.floor(b*f/128),n[b]=(i[b]+1)%f;const v=b*f/128-i[b];l[b]=v*v*(3-2*v)}let h=0;const d=.58*(4/f)**.59;for(let b=0;b<128;b++)for(let v=0;v<128;v++){const x=f*(f*i[b]+i[v]),M=f*(f*i[b]+n[v]),k=f*(f*n[b]+i[v]),z=f*(f*n[b]+n[v]);for(let S=0;S<128;S++){const T=i[S],R=n[S],w=l[S],m=r[x+T]+w*(r[x+R]-r[x+T]),y=r[M+T]+w*(r[M+R]-r[M+T]),g=r[k+T]+w*(r[k+R]-r[k+T]),A=r[z+T]+w*(r[z+R]-r[z+T]);e[h++]+=d*((m+l[v]*(y-m))*(1-l[b])+(g+l[v]*(A-g))*l[b])}}}const o=new Float32Array(e.length),s=128/8,c=127;for(let f=0;f<8;f++)for(let r=0;r<8;r++)for(let i=0;i<8;i++){const n=s*(i+a(.03,.97)),l=s*(r+a(.03,.97)),h=s*(f+a(.03,.97)),d=s*a(.635,.918),b=1/(d*d);for(let v=Math.ceil(h-d);v<=h+d;v++){const x=1-(h-v)*(h-v)*b;for(let M=Math.ceil(l-d);M<=l+d;M++){const k=x-(l-M)*(l-M)*b;if(k<=0)continue;const z=((v&c)*128+(M&c))*128;for(let S=Math.ceil(n-d);S<=n+d;S++){const T=z+(S&c);o[T]=Math.max(o[T],k-(n-S)*(n-S)*b)}}}}const u=new Uint8ClampedArray(2*e.length);for(let f=0,r=0;f<128;f++)for(let i=0;i<128;i++){const n=(f*7+21&c)*128*128+(3*i+2&c)*128;for(let l=0;l<128;l++,r++){const h=n+(3*l+35&c),d=Math.min(255,Math.max(0,128+244*e[h]));u[2*r]=Math.floor(128+244*e[r]),u[2*r+1]=255*(.383*o[r]+.411*o[h])+.206*d}}const p=new zl(new Uint8Array(u.buffer),128,128,128);return p.format=Sl,p.wrapS=p.wrapT=p.wrapR=w1,p.generateMipmaps=!0,p.minFilter=oa,p.magFilter=aa,p.needsUpdate=!0,p}const hs=`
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
`,Dc=`
${eo}
uniform float harborActive;
${hs}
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
`;function ui(t,e,a,o,s){const c={...t,depth:{value:e},threshold:{value:Cc()},logRange:o,clipAB:s,screenHeight:{value:512},pixelStep:{value:0},detailBudget:{value:0},guard:{value:new m0},basis:{value:new Wr},slope:{value:new m0},from:{value:new He}};return new we({uniforms:c,vertexShader:a,fragmentShader:Dc,depthTest:!1,depthWrite:!1})}const e1=`
uniform sampler2D heights,vegetation;
uniform highp sampler2DArray contours;
const vec2 extent=vec2(${Xt}.,${Yt}.);
const vec2 finer=vec2(${R0.width}.,${R0.height}.);
const float join=${ut.blend}.;
vec2 alpineCoord(vec2 xy){return (xy-vec2(${ut.west}.,${ut.north}.))/vec2(${ut.step}.,-${ut.step}.);}
const vec2 ratio=vec2(${R0.scale});
vec2 insetCoord(vec2 address){
  vec2 p=1.-abs(fract(address*.5)*2.-1.);
  return ((p*extent-.5)-vec2(${R0.origin}))*ratio;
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
const float span=${qo}.;
vec4 mapPhase(vec2 a){
  float c=mix(${Ks},a.x,${Gs});
  return vec4(.8125*a.y+1.68*c,1.32*c-.5*a.y,.25*a.y-.89*c,1.75*a.y+2.28*c);
}
// Transform slopes from image coordinates to the east/north tangent
// frame. The Jacobian is smooth enough to interpolate on the terrain grid.
vec4 mapGradient(vec2 p){
  vec2 a=(p+vec2(${Qs}.,${Xs}.))*(3.14159265359/span);
  vec4 k=cos(mapPhase(a))*vec4(.153,.113,.148,-.053)*3.14159265359;
  vec2 dx=vec2(1.,0.)+${Gs}*vec2(1.68*k.x+1.32*k.y,-.89*k.z+2.28*k.w);
  vec2 dy=vec2(0.,1.)+vec2(.8125*k.x-.5*k.y,.25*k.z+1.75*k.w);
  return vec4(dx,dy/max(.1,cos(p.x/R)));
}
vec3 mapping(vec2 p){
  p+=vec2(${Qs}.,${Xs}.);
  vec2 a=p*(3.14159265359/span);
  vec4 wave=sin(mapPhase(a))*vec4(.153,.113,.148,-.053);
  vec2 shift=vec2(wave.x+wave.y,wave.z+wave.w);
  float mass=.58*sin(.82*a.x+.6875*a.y)+.36*cos(1.12*a.x-.3125*a.y)+.24*cos(2.19*a.x+.5*a.y);
  float basin=1.-smoothstep(94000.,184000.,length(p));
  float cutoff=110.+3180.*basin+max(0.,mass)*1270.+smoothstep(625000.,742000.,abs(p.x))*3500.;
  vec2 addr=.5+p/span+vec2(${Br}.0,${Or}.0)+shift;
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
  vec2 relative=xy-vec2(0.,${Ys}.);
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
${Ll}
float fieldHeight(vec2 xy,vec3 m,float level){
  float height=naturalHeight(xy,m,level);
  return harborActive>.5?estuary(bayPoint(xy),height,level):height;
}
float heightAt(vec2 xy,float level){
  vec3 m=distance(xy,vec2(0.,${Ys}.))>16200.&&marginOf(alpineCoord(xy))<join?mapping(xy):vec3(0.);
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
`;function Ec(t){const e=new g0(1,1,{minFilter:b1,magFilter:b1,depthBuffer:!1}),a=new na,o=new Ve(new wn(2,2),new we({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:`
      void main(){gl_Position=vec4(position,1.);}
    `,fragmentShader:`
    ${eo}
    ${e1}
    ${hs}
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
    }`}));return o.frustumCulled=!1,{texture:e.texture,read(s){const c=s.getRenderTarget();s.setRenderTarget(e),s.render(o,a),s.setRenderTarget(c)}}}const hi=`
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
`,pi=`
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
`;function qc(t){const o=new He,s=new Zo,c=new g0(256,256,{depthBuffer:!1}),u=new m0;let p=-1/0;const f={standOrigin:{value:u},standMap:{value:c.texture}},r=new na,i=new Ve(new wn(2,2),new we({uniforms:{...t,standOrigin:f.standOrigin},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
    void main(){ st=uv; gl_Position=vec4(position,1.); }`,fragmentShader:`
    ${eo}
    ${e1}
    ${hs}
    ${hi}
    ${pi}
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
    }`}));return i.frustumCulled=!1,{uniforms:f,refresh(n){const{cartesian:l,solar:h,climate:d,terrainTime:b}=t,v=b.value;if(p<=v&&v-p<1.4&&u.distanceToSquared(l.value)<320**2&&s.equals(d.value)&&o.distanceToSquared(h.value)<1e-6)return;u.copy(l.value).divideScalar(16).round().multiplyScalar(16),s.copy(d.value),o.copy(h.value),p=v;const x=n.getRenderTarget();n.setRenderTarget(c),n.render(i,r),n.setRenderTarget(x)}}}function jc(t,e,a,o){const s=ie(18017),c=L(.014,.412,.031);t(L(-.024,-.171,-.03),L(.011,.23,-.013),.041,.024,7),t(L(.011,.222,-.013),c,.025,.022,7);function u(p,f,r){const i=s(0,Z);r=Math.round(r*1.466);for(let n=0;n<r;n++){const l=(n+s(.09,.89))/r,h=i+n*2.399963+s(-.138,.138),d=L(Math.cos(h),0,Math.sin(h)),b=L(-d.z,0,d.x),v=s(.04,.33)+l*1.31,x=.137+Math.pow(l,1.8)*2.32+s(0,.36),M=f*s(.73,1.25)*(1-.41*l*l),k=M*s(.023,.044),z=s(-.72,.68),S=p.clone().addScaledVector(d,.014);S.y-=l*.093;const T=2+l*.738+s(-.062,.062);for(let R=0;R<=4;R++){const w=R*.25,m=v+w*x,y=d.clone().multiplyScalar(Math.sin(m));if(y.y=Math.cos(m),R>0){const q=m-.125*x;S.addScaledVector(d,.25*M*Math.sin(q)),S.y+=.25*M*Math.cos(q),S.addScaledVector(b,z*w*M*.058)}const g=b.clone().applyAxisAngle(y,z*w),A=g.clone().cross(y),C=k*(1-.992*w*w),D=a.length/3;for(const q of[-1,1]){const I=S.clone().addScaledVector(g,q*C),V=A.clone().addScaledVector(g,q*.36).normalize();e(I,V,(q+1)*.5,w,T)}R>0&&o.push(D-2,D-1,D,D,D-1,D+1)}}}for(const[p,f,r,i,n]of[[-.156,.707,.134,.28,68],[.176,.764,-.023,.226,61],[-.017,.969,-.136,.293,93],[.088,.564,.136,.195,49]]){const l=L(p,f,r),h=L(p*.54,f*.58+.145,r*.86);t(c,h,.016,.021,6),t(h,l,.021,.014,6),u(l,i,n)}for(let p=0;p<7;p++){const f=p*2.4,r=L(.079*Math.sin(f),-.026,.079*Math.cos(f)),i=L(Math.sin(f)*s(.124,.238),s(.244,.517),Math.cos(f)*s(.126,.251)),n=i.clone().add(L(.086,s(.013,.079),-.029));t(r,i,.0011,817e-6,3),t(i,n,826e-6,51e-5,3);for(let l=0;l<19;l++){const h=i.clone().lerp(n,l/19),d=l*.737+p,b=h.clone().add(L(s(.017,.055),s(-.024,.035),Math.cos(d)*.029)),v=L(Math.sin(d)*.00293,.00216,Math.cos(d)*.00291),M=b.clone().sub(h).normalize().clone().cross(v).normalize(),k=a.length/3;for(let z of[-1,1])e(h.clone().addScaledVector(v,z*.32),M,.5*z+.5,.33,3.11),e(b.clone().addScaledVector(v,z),M,.5*z+.5,.95,3.11);o.push(k,k+1,k+2,k+2,k+1,k+3)}}for(let p=0;p<6;p++){const f=2.4*p;u(L(.147*Math.sin(f),.073,.16*Math.cos(f)),s(.133,.27),32)}}function Lc(){const t=document.createElement("canvas");t.width=t.height=1536;const e=t.getContext("2d");e.scale(2,2);const a=ie(6599);for(let s=0;s<4;s++){let u=function(p,f,r,i,n){const l=Math.sin(r),h=-Math.cos(r),d=l*i,b=h*i;e.lineWidth=.8+n*n*.21,e.strokeStyle=c(74,110,8),e.beginPath(),e.moveTo(p,f),e.quadraticCurveTo(p+d*.53+i*.042,f+b*.5,p+d,f+b),e.stroke();const v=n>1?6:n?5:9;for(let x=0;x<v;x++){const M=.15+.85*((x+a(.12,1))/v),k=x%2?1:-1,z=r+k*a(.32,1.26),S=p+d*M,T=f+b*M;if(n>0){if(n>1&&a()<.141)continue;u(S,T,z*.853,i*a(.44,.82)*(1.08-M*.54),n-1)}else{const R=a(.39,1.31)*(.71+.32*M),w=a(1.92,5.33)*(s===0?.66:1),m=a(48,228),y=a(121,249),g=a(.82,2.34),A=Math.sin(5.7*S)*.26*g;e.save(),e.translate(S,T),e.rotate(z-Math.PI*.5);for(let C of[-1,1]){const D=g*C*(1+.18*Math.cos(T+C));e.fillStyle=c(157*R*(1+C*.119),m*(1+C*.226),y),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.57*w,D*.87+A,1.26*w,D*1.29,2.21*w,A),e.quadraticCurveTo(w,A*.11,0,0),e.fill()}e.strokeStyle=c(199*R,m*1.25,y*.76),e.lineWidth=.43,e.beginPath(),e.moveTo(-.21,0),e.quadraticCurveTo(w,A*.11,2.19*w,A),e.stroke(),e.restore()}}};e.save(),e.translate(s%2*384,Math.floor(s/2)*384),e.beginPath(),e.rect(4,4,376,376),e.clip();const c=(p,f,r)=>"rgb("+[p,f,r].map(Math.floor).join(",")+")";u(192,382,a(-.074,.074),224,3),s===2&&u(192,378,(s%2?1:-1)*.61,170,3),e.restore()}const o=new ns(t);return o.anisotropy=4,o}function Fc(t,e=!1,a=!1){const o=ie(95053),s=[],c=[],u=[],p=[],f=(d,b,v,x,M)=>{s.push(...d.toArray()),c.push(...b.toArray()),u.push(v,x,M)},r=L(0,1,0),i=ie(32145);function n(d,b,v,x,M=4){const k=b.clone().sub(d),z=k.length(),S=k.normalize(),T=L().crossVectors(S,Math.abs(S.z)<.8?L(0,0,1):r).normalize(),R=L().crossVectors(S,T).normalize(),w=M>5?7:M===5?5:v>=.005?2:1;let m=s.length/3;for(let y=0;y<=w;y++){const g=y/w,A=Math.sin(g*Math.PI),C=A*z,D=d.clone().lerp(b,g).addScaledVector(T,C*i(-.084,.084)).addScaledVector(R,C*i(-.067,.067)),q=(v+(x-v)*g)*(1+A*i(-.23,.22));for(let I=0;I<=M;I++){const V=Z*I/M,j=T.clone().multiplyScalar(Math.cos(V)).addScaledVector(R,Math.sin(V));if(f(D.clone().addScaledVector(j,q),j,I/M,g*z/Math.max(.03,6*v),-1),y&&I<M){let _=m+I;p.push(_-M-1,_,_-M,_-M,_,_+1)}}m+=M+1}}function l(d,b,v,x,M){const k=b.clone().cross(r).normalize().applyAxisAngle(b.clone().normalize(),x),z=k.clone().cross(b).normalize(),S=s.length/3,T=o(-.23,.27),R=.44+o(.11,.58);for(let w=0;w<=2;w++)for(let m=0;m<=2;m++){const y=m*.5-.5,g=w*.5,A=d.clone().addScaledVector(b,g).addScaledVector(k,y*v).addScaledVector(z,(y*y*T*2+.073*Math.sin(g*Math.PI))*v).addScaledVector(r,-.13*g*g*v),C=z.clone().addScaledVector(k,-4*y*T).addScaledVector(r,g*.24).normalize();if(f(A,C,(M%2+m*.5)/2,(Math.floor(M/2)+g)/2,R*(.82+.33*g)),m<2&&w<2){const D=S+w*3+m;p.push(D,D+1,D+3,D+3,D+1,D+4)}}}const h=d=>L(.025*Math.sin(10*d),d,.037*Math.sin(d*6.1));if(a)jc(n,f,s,p);else{const d=[-.32,.028,.16,.31,.46,.62,.81,.98],b=[.041,.022,.017,.013,.011,.009,.006,.0018];if(e)for(let v=0;v<10;v++){const x=v*2.399,M=L(Math.cos(x),0,Math.sin(x)),k=L(-M.z,0,M.x),z=M.clone().multiplyScalar(o(.17,.62)).addScaledVector(r,o(.27,.74));n(L(0,-.08,0),z,.014,.004,3);for(let S=0;S<5;S++){const T=M.clone().multiplyScalar(o(.13,.39)).addScaledVector(r,o(.12,.54)).addScaledVector(k,o(-.29,.29));l(z.clone().multiplyScalar(.28+.18*S),T,o(.39,.78),o(0,Math.PI),S%4)}}else{const v=[],x=ie(2831);for(let z=0;z<7;z++){const S=Z*z/7+x(-.29,.23),T=h(x(.051,.098)),R=L(Math.cos(S),0,Math.sin(S)).multiplyScalar(x(.047,.086));R.y=x(.002,.023),n(T,R,x(.011,.021),.0092,7);for(let w of[-1,1]){const m=S+w*x(.2,.84),y=L(Math.cos(m),0,Math.sin(m)).multiplyScalar(x(.039,.086)).add(R);y.y=x(-.037,-.017),n(R,y,w>0?.009:.006,.0019,5)}}for(let z=0;z<19;z++){let S=(z+.47)/19;const T=z*2.399+o(-.204,.204),R=.251+S*.61+o(-.022,.022);v.push(R);const w=h(R),m=o(.18,.309)*Math.pow(Math.sin(Math.PI*S*.855+.364),.56),y=L(Math.sin(T),0,Math.cos(T)),g=L(y.z,0,-y.x),A=w.clone().addScaledVector(y,m*.48).addScaledVector(r,o(.029,.138)),C=A.clone().addScaledVector(y,m*.42).addScaledVector(g,o(-.039,.039)).addScaledVector(r,o(.036,.125));n(w,A,.0113*(1-.48*S),.0064*(1-.58*S),5);const D=A.clone().addScaledVector(g,(z%2?1:-1)*.078).addScaledVector(r,.116);n(A,D,.0037,.00143,3);for(let q=0;q<3;q++){const I=D.clone().addScaledVector(y,.067).addScaledVector(g,(q-1)*.087).addScaledVector(r,.078);n(D,I,.00151,36e-5,3),l(I,y.clone().multiplyScalar(.073).addScaledVector(g,(q-1)*.088).addScaledVector(r,.124),.183,z*2.64+q*1.214,z%4)}n(A,C,.0057*(1-.49*S),.002,3);for(let q=0;q<3;q++){let I=A.clone().lerp(C,q*.5);const V=y.clone().addScaledVector(g,(q-1)*o(.58,1.55)).normalize(),j=o(.099,.173),_=I.clone().addScaledVector(V,j*.68).addScaledVector(r,o(.021,.066));n(I,_,.0031,88e-5,3);const N=_.clone().addScaledVector(V,.077).addScaledVector(g,-.096+.087*q);n(_,N,.00172,29e-5,3);for(let P=0;P<3;P++){const F=_.clone().lerp(I,.91-P*.208),E=V.clone().multiplyScalar(o(.55,1.23)).addScaledVector(r,o(-.47,.92)).addScaledVector(g,o(-.91,.91)),U=o(.089,.175);l(F,E.normalize().multiplyScalar(U),U*o(.81,1.3),P*1.775+o(-.91,.91),Math.floor(o(0,4)))}}}const M=14,k=d.concat(v).sort((z,S)=>z-S);for(let z=0;z<k.length;z++){let S=k[z],T=h(S),R=Math.max(1,d.findIndex(m=>m>=S));const w=ne.lerp(b[R-1],b[R],(S-d[R-1])/(d[R]-d[R-1]));for(let m=0;m<=M;m++){let y=Z*m/M,g=L(Math.cos(y),0,Math.sin(y)),A=s.length/3;f(T.clone().addScaledVector(g,w*(1+.14*Math.sin(y*5+S*33)+.083*Math.sin(3*y-S*13))),g,m/M,S*6,-1),m<M&&z<k.length-1&&p.push(A,A+M+1,A+1,A+1,A+M+1,A+M+2)}}}}t.setAttribute("position",new Ae(s,3)),t.setAttribute("normal",new Ae(c,3)),t.setAttribute("growth",new Ae(u,3)),t.setIndex(p)}const ra=`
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
}`;function Vc(t,e,a,o,s){const c=new Mn,u=new Ve(o,a);u.frustumCulled=!1,c.add(u);const p=new Ve(s.list.caster,s.caster);p.frustumCulled=!1,c.add(p);const f=new g0(1024,1024,{format:ta,type:Jo,minFilter:b1,magFilter:b1}),r=new na(-35,35,35,-35,.05,160),i=new M0,n=L(),l=L(),h=L(),d=new De;let b=-1/0,v=!1,x=1/0;const M=L(),k=L(),z=new m0;return function(T){const{solar:R,planetUp:w,terrainBase:m,cartesian:y,craftHeight:g,shadeMap:A,groveVP:C,mapGain:D,mapEast:q,mapNorth:I}=t;if(D.value=0,!e.visible||R.value.dot(w.value)<.025)return;const V=t.terrainTime.value;if(D.value=1-ne.smoothstep(g.value,58,89),V>=b&&V-b<1/30&&z.equals(y.value)&&k.equals(m.value)&&M.equals(R.value)&&x===t.altitude.value&&v===s.stand.visible)return;b=V,x=t.altitude.value,v=s.stand.visible,z.copy(y.value),M.copy(R.value),k.copy(m.value),r.up.copy(Math.abs(R.value.dot(w.value))>.95?I.value:w.value),l.crossVectors(r.up,R.value).normalize(),h.crossVectors(R.value,l);const j=n.copy(m.value).addScaledVector(w.value,-g.value+6);for(const P of[l,h]){const F=y.value.x*q.value.dot(P)+y.value.y*I.value.dot(P),E=70/1024;j.addScaledVector(P,Math.round(F/E)*E-F)}r.position.copy(j).addScaledVector(R.value,80),r.lookAt(j),r.updateMatrixWorld(),d.makeScale(1/35,1/35,-1/160),C.value.multiplyMatrices(d,r.matrixWorldInverse);const _=T.getClearAlpha(),N=T.getRenderTarget();T.getClearColor(i),T.setRenderTarget(f),T.setClearColor(16777215,1),T.clear(),p.visible=s.stand.visible,T.render(c,r),T.setRenderTarget(N),T.setClearColor(i,_),A.value=f.texture}}const mi=t=>.163*t-3.68*(1-Math.cos(.234*Math.max(0,t-4.7))),Us=t=>16.21-.028*Math.max(0,-t-3)**2-.023*Math.max(0,t-15)**2;function vi(t){return .307*t+.391*Math.sin(1.24*t)+.216*Math.sin(2.769*t)}function xi(t,e,a){if(t<76||t>138||e<684016||e>684069)return!1;const o=t-112;if(o>-12&&o<25&&Math.abs(e-684056+mi(o))<(a?2.01:1.96))return!0;const s=t-108;return s<9&&s>-31&&Math.abs(e-684041+vi(s))<(a?2.19:1.87)}const Uc=`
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
}`;function Ic(t,e){const a=new te,o=ie(21995),s=4801856,c=8159864,u=5393986,p=(i,n,l)=>[i,Us(i)+l,n+mi(i)];for(let i=-74;i<160;i++){const n=i*.15;a.box(...p(n+.075,0,-.046),.145,.092,2.39,se(6903625,o(.58,1.173)),[0,0,Math.atan((Us(n+.15)-Us(n))/.15)]);for(const l of[-1,1])i%2===0&&a.tube(...p(n+.071,l*1.027,.002),.011,.004,8087893,7,[Math.PI/2,0,0])}for(let i=-7;i<16;i++){const n=1.5*i;a.box(...p(n,0,-.149),.134,.147,2.69,s);for(const l of[-1,1]){const h=1.164*l;for(let d=0;d<3;d++){const b=n+.5*d;for(const[v,x,M,k]of[[-.177,.153,s,.185],[.119,.059,u,.055],[1.041,.059,s,.062],[1.096,.049,c,.037]])a.beam(p(b,h,v),p(b+.5,h,v),x,M,k)}a.box(...p(n,h,-1.25),.129,2.58,.137,se(3157029,.86)),a.box(...p(n,h,.501),.084,1.109,.104,se(7623994,o(.68,1.06))),a.box(...p(n,h,1.035),.099,.058,.123,s),a.box(...p(n,h,.103),.086,.206,.136,u);for(const d of[.051,.162,.971])a.tube(...p(n,h-.053*l,d),.014,.038,c,7);for(let d=1;d<14;d++){const b=n+1.5*d/14;a.box(...p(b,h,.58),.011,.924,.011,se(6182729,o(.68,1.09)))}}}const f=new we({uniforms:e,side:gt,vertexColors:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      ${eo}
      ${e1}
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
      ${ra}
      ${us}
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
      }`}),r=a.mesh(t,f,!1);return r.frustumCulled=!1,i=>{const n=e.cartesian.value;r.visible=i.altitude<182&&Math.abs(n.x-112)<207&&Math.abs(n.y-684056)<202}}function _c(t,e){const a=[],o=[],s=[],c=[],u=ie(321375);function p(l,h,d,b,v){a.push(l.x,l.y,l.z),o.push(h.x,h.y,h.z),s.push(d,b,v)}function f(l,h,d,b=1){const v=new Mo(l.map(([R,w,m])=>L(R,m,-w))),x=v.getLength(),M=Math.min(63,Math.ceil(x*(b===1?11:6))+2),k=v.computeFrenetFrames(M,!1),z=v.getSpacedPoints(M),S=b===1?17:9,T=u(0,11.8);for(let R=0;R<=M;R++){const w=R/M,m=k.normals[R],y=k.binormals[R];let g=a.length/3;const A=(h+(d-h)*w)*(.979+.099*Math.sin(29*w+T)+u(-.04,.04)),C=[];for(let D=0;D<=S;D++){const q=D/S*Z,I=m.clone().multiplyScalar(Math.cos(q)).addScaledVector(y,Math.sin(q)),V=.095*Math.sin(q*4+.81*R)+.104*Math.sin(q*7+w*8+T),j=z[R].clone().addScaledVector(I,A*(1+V));if(p(j,I,T+D/S,x*w/(.159+6*h),0),C.push({p:j,n:I}),R<M&&D<S){const _=g+D;c.push(_,_+S+1,_+1,_+1,_+S+1,_+S+2)}}z[R].knots=C}for(const R of z)for(const{p:w,n:m}of R.knots)if(!(m.y<-.18||u()>.51+.61*m.y))for(let y=0;y<(b===1?9:3);y++){const g=w.clone().addScaledVector(m,-.008);g.x+=u(-.033,.033),g.z+=u(-.041,.041);const A=u(.0015,.0076),C=g.clone().addScaledVector(m,u(.011,.068));C.y+=u(-.051,.021),C.x+=u(-.023,.027);const D=a.length/3,q=u(.313,1.19);p(g,m,T,0,q*.4),p(C,m,T,1,q),p(g.add(L(A,.001,-A*.71)),m,T,0,q*.451),c.push(D,D+1,D+2)}}f([[118.03,56.92,14.65],[117.831,56.903,16.59],[117.519,57.079,17.96],[117.211,57.512,19.2],[117.321,58.123,23.89],[118.61,59.024,25.36]],.276,.102),f([[117.39,57.26,18.38],[116.75,58.42,18.71],[115.71,58.67,18.955],[115.3,58.98,19.57]],.096,.008,2),f([[117.29,57.449,19.11],[118.59,56.72,19.63],[118.956,54.5,20.212],[119.8,53.9,20.741]],.163,.019,2),f([[121.5,53.11,14],[121.77,53.64,16.91],[121.72,53.174,19.34],[121.951,52.814,22.71],[120.66,52.56,26.24]],.322,.065),f([[145.45,85.51,14.421],[144.47,85.52,15.492],[143.55,85.54,15.754],[143.02,85.382,15.391],[142.52,85.63,15.248],[141.889,85.442,15.03],[141.06,85.82,14.683]],.17,.063),f([[143.41,85.509,15.624],[143.641,85.127,16.497],[143.47,84.84,17.05],[142.941,84.64,17.456],[142.79,84.021,18.279]],.078,.021),f([[143.477,84.84,17.05],[143.163,84.704,16.772],[142.875,84.506,16.677],[142.51,84.083,16.323]],.046,.009,2),f([[142.27,85.55,15.145],[141.934,85.12,15.27],[141.168,85.35,15.396],[140.83,85.98,15.149]],.044,.011,2),f([[104.102,45.52,11.87],[103.696,44.61,12.89],[103.522,43.337,12.659],[103.972,42.493,12.461],[103.471,41.74,11.99]],.181,.098),f([[103.51,43.471,12.69],[104.036,43.481,13.212],[104.05,44.271,13.63],[104.22,45.14,13.693],[104.642,45.16,13.41]],.103,.037),f([[103.521,43.337,12.659],[103.41,42.873,12.973],[102.811,42.06,13.142],[102.371,41.812,13.99]],.071,.011,2);const r=new P0;r.setIndex(c);for(const[l,h]of[["position",a],["normal",o],["basis",s]])r.setAttribute(l,new Ae(h,3));const i=new we({uniforms:e,side:gt,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    ${eo}
    ${e1}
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
    ${ra}
        ${us}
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
    }`}),n=new Ve(r,i);return n.frustumCulled=!1,t.add(n),l=>{const{x:h,y:d}=e.cartesian.value;n.visible=l.altitude<103&&Math.abs(h-119)<105&&Math.abs(d-684058)<105}}function Nc(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d"),a=ie(8991);function o(c,u,p){return"rgb("+Math.floor(c)+","+Math.floor(u)+","+Math.floor(p)+")"}for(const c of[-1,1])for(let u=0;u<63;u++){const p=(u+a(.1,.85))/64,r=208*((.173+.827*Math.pow(Math.sin(Math.PI*p),.53))*(.78+.69*(1-p)))*a(.84,1.1),i=a(-18,12),n=24+68*p+a(-7,9),l=907-854*p,h=a(.64,1.05);for(let d=0;d<31;d++){const b=d/31,v=1-b,x=256+c*r*b,M=l-n*b+i*b*v*4;for(const k of[-1,1]){const z=(8.7+2.1*k)*Math.pow(v,.27)*a(.69,1.14),S=h*a(.79,1.16);e.beginPath(),e.moveTo(x,M+k),e.quadraticCurveTo(x+c*2,M+z*k*.753,x+c*z*1.52,M+z*k),e.quadraticCurveTo(x+c*9.46,M+k*z*.47,x+c*5,M-1),e.fillStyle=o((187-39*k)*S,128+c*k*61,156*S+46*b),e.fill()}}e.beginPath(),e.moveTo(256,l),e.quadraticCurveTo(256+c*r*.5,l-.5*n+2*i,256+c*r,l-n),e.strokeStyle=o(214*h,112,170),e.lineWidth=2.46,e.stroke()}e.fillStyle=o(187,129,211),e.beginPath(),e.moveTo(249,1023),e.lineTo(256,21),e.lineTo(263,1023),e.fill();for(let c=0;c<109;c++){const u=a(-166,166),p=768+u*.428,f=a(14,569),r=a(-71,71),i=a(.353,1.03),n=a(1.81,6.53);e.beginPath(),e.moveTo(p-n,1024),e.bezierCurveTo(p+r,589,747+u,f+138,768+u,f),e.bezierCurveTo(747+u+n,f+138,p+r+n*1.28,589,p+n,1024),e.fillStyle=o(196*i,a(23,221),a(51,231)),e.fill()}const s=new ns(t);return s.anisotropy=2,s}function Bc(t){const e=new sa,a=ie(t?719:463),o=[],s=[],c=[],u=t?9:15,p=t?4:10;for(let f=0;f<u;f++){const r=(f+.51)/u,i=f*2.39996+a(-.193,.193),n=(1-.87*r**3)*a(.821,1.221),l=t?.528:a(.153,.242)*(.79+.29*n),h=.91+.575*r,d=(1-r)*a(.914,1.22),b=a(-.61,.761),v=o.length/3;for(let x=0;x<=p;x++){const M=x/p,k=(.61*M*M+.42*M)*n,z=(t?-.16:.07)+M*h+Math.sin(M*Math.PI)*d*.54-d*M**3*.78,S=i+M*M*.179*b;for(let T=0;T<3;T++){const R=(T-1)*l,w=z+R*b+Math.abs(R)*(t?.37:-.27);if(o.push(Math.cos(S)*k-Math.sin(S)*R,w,Math.sin(S)*k+Math.cos(S)*R),s.push(.25*T+(t?.5:0),M,r),x<p&&T<2){const m=v+x*3+T;c.push(m,m+3,m+1,m+1,m+3,m+4)}}}}return e.setAttribute("position",new Ae(o,3)),e.setAttribute("parts",new Ae(s,3)),e.setIndex(c),e}const Oc=`
#include <common>
#include <logdepthbuf_pars_vertex>
${eo}
${e1}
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
}`,$c=`
#include <common>
#include <logdepthbuf_pars_fragment>
${ra}
    ${us}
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
}`;function wr(t,e,a){const o=Bc(a),s=new Ko(new Float32Array(4*(a?681:212)),4);s.setUsage(ot),o.setAttribute("plant",s);const c=new we({uniforms:e,vertexShader:Oc,fragmentShader:$c,defines:a?{SEDGE:1}:{},side:gt}),u=new Ve(o,c);u.visible=u.frustumCulled=!1,u.renderOrder=49,t.add(u);let p=0;function f(i,n,l,h){p<s.count&&s.setXYZW(p++,i,n,l,h)}function r(){o.instanceCount=p,s.clearUpdateRanges(),p&&s.addUpdateRange(0,p*4),s.needsUpdate=!0,p=0}return{mesh:u,put:f,submit:r}}function Hc(t,e){const a={...e,blades:{value:Nc()}},o=wr(t,a,!1),s=wr(t,a,!0),c=ie(67315);for(let f=0;f<665;f++){const r=c(f<240?-9:-30,f<240?2:7),i=f%2?1:-1,l=.652+.14*Math.sin(4.41*r)+.204*Math.sin(r*2.07)+c(.159,1.37)**2*1.43;s.put(108+r,684041-vi(r)+i*l,c(.248,.657),c())}s.submit();let u,p;return f=>{const{x:r,y:i}=a.cartesian.value,n=f.altitude<863&&f.clearance<28;if(s.mesh.visible=n&&Math.abs(i-684041)<37&&Math.abs(r-101)<45,o.mesh.visible=n,!n)return;const l=Math.floor(r/3.59),h=Math.floor(i/3.59);if(u===l&&p===h)return;u=l,p=h;const d=(b,v,x,M)=>{Math.abs(b-r)<25&&Math.abs(v-i)<25&&o.put(b,v,x,M)};for(let b=l-6;b<=l+6;b++)for(let v=h-6;v<=h+6;v++){const x=ie(Math.imul(b,73856093)^Math.imul(v,19349663)),M=(b+x())*3.59,k=(v+x())*3.59;if(xi(M,k,!0))continue;const z=.217+.94*x()**2;d(M,k,z,x()),x()<.18&&d(M+.5,k-.64,z*.681,x())}d(141.69,684083.64,1.255,.119),d(144.41,684084.51,.777,.42),d(144.452,684085.724,.607,.521),d(141.413,684085.719,.327,.861),d(142.98,684082.31,1.09,.72),d(105.3,684039.24,1.34,.317),d(101.62,684041.02,1.49,.75),d(99.63,684045.45,1.313,.51),d(115.921,684058.2,.982,.212),d(104.37,684040.21,1.547,.696),d(102.231,684043.617,1.224,.94),o.submit()}}const bi=12,Ya=8,D1=Xt/Ya,Mr=Yt/Ya;function Wc(t){const e=new Int16Array(D1*Mr);for(let s=0,c=0;s<Yt;s++){const u=(s>>3)*D1;for(let p=0;p<Xt;p+=Ya){let f=0;for(let i=0;i<Ya;i++)f=Math.max(f,t[c++]);const r=u+(p>>3);e[r]=Math.max(e[r],f)}}const a=new Uint16Array(R0.width);for(let s=0;s<a.length;s++)a[s]=R0.origin[0]+s/R0.scale[0]>>3;for(let s=0,c=Xt*Yt;s<R0.height;s++){const u=(R0.origin[1]+s/R0.scale[1]>>3)*D1;for(let p=0;p<a.length;p++){const f=u+a[p];e[f]=Math.max(e[f],t[c++])}}const o=s=>1-Math.abs(s-2*Math.floor(s*.5)-1);return function(c,u,p){if(c>=ut.west-p&&c<=ut.west+R0.width*ut.step+p&&u<=ut.north+p&&u>=ut.north-R0.height*ut.step-p||Math.abs(c)<21100+p&&Math.abs(u-Ys)<21100+p)return!0;c+=Qs,u+=Xs;const f=c*Math.PI/qo,r=u*Math.PI/qo,i=Ks+(f-Ks)*Gs,n=o(.5+c/qo+Br+.153*Math.sin(.8125*r+1.68*i)+.113*Math.sin(i*1.32-r*.5))*(Xt-1),l=o(.5+u/qo+Or+.148*Math.sin(.25*r-.89*i)-.053*Math.sin(1.75*r+2.28*i))*(Yt-1),h=p*2.09*Xt/qo+2,d=p*1.74*Yt/qo+2,b=Math.max(0,n-h>>3),v=Math.min(D1-1,n+h>>3),x=Math.max(0,l-d>>3),M=Math.min(Mr-1,l+d>>3);for(let k=x;k<=M;k++)for(let z=b;z<=v;z++)if(e[k*D1+z]>=108)return!0;return!1}}function Kc(t,e,a,o,s,c){const u=bi,p=Math.ceil(a/u),f=u*u,r=new Ko(new Float32Array(2*p*p),2,!1,f);r.setUsage(ot),t.setAttribute("tileOrigin",r);let i=1/0,n=1/0;const l=e*(u*.5+1),h=Math.SQRT2*l;return function(b,v){const x=Math.floor(b/e),M=Math.floor(v/e);if(x===i&&M===n)return;i=x,n=M;let k=0;for(let z=0;z<p;z++)for(let S=0;S<p;S++){const T=S*u-(a>>1),R=z*u-(a>>1),w=e*Math.hypot(T+u*.5,R+u*.5);w>s+h||w<o*.72-h||c((x+T+u*.5)*e,(M+R+u*.5)*e,l)&&r.setXY(k++,T,R)}t.instanceCount=k*f,k&&(r.needsUpdate=!0)}}function Gc(t,e,a,o,s,c,u,p=!1){function f(T){const R=new Ko(new Float32Array(a*a*2),2);return R.setUsage(ot),T.setAttribute("trunkCell",R),R}const r=f(e),i=new sa;i.setIndex(e.index);for(const T of["normal","position","growth"])i.setAttribute(T,e.attributes[T]);const n=f(i),l=new rs,h=new De,d=new He,b=new ss(d,p?7.89:c?5.7:20.5),v=(T,R,w)=>{T.instanceCount=w,R.clearUpdateRanges(),w&&R.addUpdateRange(0,2*w),R.needsUpdate=!0},x=new De,M=new m0,k=new He;let z=1/0;function S(T){const R=t.cartesian.value,w=Math.cos(R.x/tt),m=t.mapEast.value,y=t.mapNorth.value,g=t.planetUp.value;if(h.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),x.equals(h)&&M.equals(R)&&k.equals(t.terrainBase.value)&&z===t.altitude.value)return;x.copy(h),M.copy(R),k.copy(t.terrainBase.value),z=t.altitude.value;const A=Math.floor(R.x/o)-a/2,C=Math.floor(R.y/o)-a/2;let D=0,q=0;l.setFromProjectionMatrix(h);const I=(s+1.1)**2;for(let V=0;V<a;V++)for(let j=0;j<a;j++){const _=A+j,N=C+V,P=Math.imul(_,1597334677),F=Math.imul(N,3812015801),E=Math.imul(_+N,2246822519),U=Math.imul(F^P>>>16,3266489917),B=Math.imul(E^F>>>16,668265263),K=Math.imul(P^E>>>16,198491317),O=(Math.imul(U^K>>>13,2246822519)>>>0)/4294967295,G=(Math.imul(B^U>>>13,2246822519)>>>0)/4294967295,W=(_+O)*o,Q=(N+G)*o,$=W-R.x,J=Q-R.y;if($*$+J*J>I||xi(W,Q,c||p))continue;const oe=_a(u,W,Q);oe<-1.5||oe>(c?932:1217)||p&&(oe<-.54||oe>23.4||O<.46)||(c||n.setXY(q++,_,N),d.copy(t.terrainBase.value).addScaledVector(m,$).addScaledVector(y,J*w).addScaledVector(g,oe-t.altitude.value+(p?3.2:c?1.2:8)),l.intersectsSphere(b)&&r.setXY(D++,_,N))}v(e,r,D),c||v(i,n,q)}return{caster:i,select:S}}function Qc(){const t=document.createElement("canvas"),e=t.getContext("2d"),a=256;t.width=a*4,t.height=a*2;const o=ie(7133),s=(f,r,i)=>"rgb("+Math.round(f*255)+","+Math.round(r*255)+","+Math.round(i*255)+")";function c(f,r,i,n,l,h){e.strokeStyle=h,e.lineWidth=l,e.beginPath(),e.moveTo(f,r),e.lineTo(i,n),e.stroke()}function u(f,r,i,n,l,h){e.fillStyle=h,e.beginPath(),e.ellipse(f,r,i,n,l,0,Z),e.fill()}for(let f=0;f<8;f++){if(e.setTransform(1,0,0,1,f%4*a,Math.floor(f/4)*a),e.save(),e.beginPath(),e.rect(1,1,a-2,a-2),e.clip(),f<5){const r=f>1,i=o(-14,14),n=h=>128+i*(1-h/249)+Math.sin(h*.052)*2.12;for(let h=244;h>22;h-=4)c(n(h),h,n(h-5),h-5,.6+h*.022,s(.13,.26,.64));const l=[];for(let h=0;h<108;h++){const d=(h+.5)/108,b=h*2.399,v=21+d*(r?187:156),x=o(.44,1)*(r?86*d**.76:87*Math.sin(d*2.96)**.66),M=n(v)+x*Math.cos(b),k=x*Math.sin(b);c(n(v+28),v+28,M,v,o(1,2.5),s(.17,.32,.47)),l.push({x:M,y:v,z:k,r:x,a:b})}l.sort((h,d)=>h.z-d.z);for(const{x:h,y:d,z:b,a:v}of l){const x=o(.62,1.23)*(r?8:16),M=o(.58,.88)*(1-d*.0021)+b*.0014,k=Math.cos(v);u(h,d,x,x*.81,.12,s(.46*M,.5+.32*k,0));for(let z=0;z<115;z++){const S=o(0,Z),T=o(.06,1.45)*Math.cos(S),R=o(.03,1.27)*Math.sin(S),w=h+T*x*1.24,m=d+R*x+(r?T*k*3.8:0),y=o(.61,1.3)*M*(.89-.59*R);u(w,m,o(.7,4.4),o(.63,2.64),S,s(y,.5+k*.25+T*.21,o(0,.16)))}}}else for(let r=0;r<234;r++){const i=o(-1,1),n=128+o(-42,42),l=o(70,218)*(1-.35*Math.abs(i)),h=.47+r/421;let d=n,b=249;for(let v=1;v<=7;v++){const x=v/7,M=n+i*(24*x+65*x*x)+12*x,k=249-x*l+Math.abs(i)*x*x*o(9,26);c(d,b,M,k,o(1.5,4.4)*(1.07-x*.92),s(h*(.23+.82*x),.5+i*.35,.29+o(0,.32))),d=M,b=k}f>5&&r%10===0&&u(d,b,2,o(7,15),i*.41,s(.93,.53,.94))}e.restore()}const p=new ns(t);return p.anisotropy=2,p}const Xc=`
#include <common>
#include <logdepthbuf_pars_vertex>
${eo}
${e1}
${ri}
${ai}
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
    const int batch=${bi};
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
}`,Yc=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D atlas;
varying vec3 world;
#ifndef CAST
  ${ra}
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
}`;function Zc(t,e,a){const o=qc(e),s=Wc(a),c=Ic(t,e),u=_c(t,e),p=Hc(t,e),f=e.streetAtlas;f.value=Qc();const r={value:Lc()},i=[];function n(T,R,w,m,y,g){const A=new sa,C=T==="SHRUB",D=T==="STRAND",q=T==="GROVE"||C||D;if(q)Fc(A,C,D);else if(T==="STONE"){const P=new Gr(1,0),F=P.attributes.position,E=[],U=[];for(let B=0;B<F.count;B++){const K=[F.getX(B),F.getY(B),F.getZ(B)];let O=U.findIndex(G=>G.every((W,Q)=>W===K[Q]));O<0&&(O=U.push(K)-1),E.push(O)}A.setAttribute("position",new Ae(U.flat(),3)),A.setIndex(E),P.dispose()}else A.setAttribute("position",new Ae([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),A.setIndex([0,1,2,0,2,3]);A.instanceCount=w*w;const I={...e,...o.uniforms,atlas:f,leafMap:r,belt:{value:new Zo(R,w,m,y)}},V=new we({uniforms:I,defines:D?{GROVE:1,STRAND:1}:C?{SHRUB:1,GROVE:1}:{[T]:1},side:q?gt:Yr,vertexShader:Xc,fragmentShader:Yc}),j=new Ve(A,V);j.frustumCulled=!1,j.renderOrder=50,t.add(j);const _=["FOREST","BANK","GRASS"].includes(T)?Kc(A,R,w,R<5?0:m,y,s):null,N=q?Gc(e,A,w,R,y,C,a,D):null;return i.push({stand:j,ceiling:g,type:T,submit:_,list:N}),{stand:j,list:N}}n("GRASS",.336,236,0,39,66),n("STONE",.142,164,0,11.44,24);const{stand:l}=n("BANK",1.741,152,19,128,138),{stand:h,list:d}=n("SHRUB",2.11,26,0,26,930),{stand:b,list:v}=n("GROVE",4.5,20,0,43,1350),x=({material:T})=>new we({uniforms:T.uniforms,vertexShader:T.vertexShader,fragmentShader:T.fragmentShader,side:T.side,defines:{...T.defines,CAST:1}}),M=x(b),k=n("STRAND",5.61,20,0,49,75);k.caster=x(k.stand);const z=Vc(e,b,M,v.caster,k),{stand:S}=n("FOREST",4.5,238,44,523,1400);return n("FOREST",8.1,265,408,1052,2020),n("FOREST",12.5,251,855,1555,2980),{draw(T,R){i.some(({stand:w})=>w.visible)&&o.refresh(T),b.visible&&v.select(R),h.visible&&d.select(R),k.stand.visible&&k.list.select(R),z(T)},trees:i.filter(T=>T.type==="FOREST"||T.type==="BANK").map(T=>T.stand),update(T){c(T),u(T),p(T);for(const{stand:R,ceiling:w,submit:m}of i)R.visible=T.altitude<w,R.visible&&m&&(m(e.cartesian.value.x,e.cartesian.value.y),R.visible=R.geometry.instanceCount>0);l.visible&&=T.clearance<119,h.visible&&=T.clearance<52,k.stand.visible&&=T.clearance<67,b.visible&&=T.clearance<89,S.material.uniforms.belt.value.z=b.visible?41:0}}}const St=18;function kr(t,e){const a=[];for(let o=-3;o<=12;o++){const s=4*2**o;let c=1;o>=3&&o<=5&&(c=2),e&&o===2&&(c=2),e&&o>=3&&o<=5&&(c=4),o===6&&(c=e?4:2),o===7&&e&&(c=2),t&&(c=Math.max(1,c/2));const u=s/c;a.push({step:u,extent:72*s,side:72*c/St})}return a}function gi(t,e=!1){const a=kr(e,!1),o=kr(e,!0),s=new sa,c=[],u=[];for(let d=0;d<=St;d++)for(let b=0;b<=St;b++){const v=d*(St+1)+b;c.push(b,d,0),b<St&&d<St&&u.push(v,v+1,v+St+1,v+St+1,v+1,v+St+2)}s.setAttribute("position",new Ae(c,3)),s.setIndex(u);const p=o.reduce((d,b)=>d+4*b.side*b.side,0),f=new Ko(new Float32Array(p*4),4);f.setUsage(ot);const r=new Ko(new Float32Array(p),1);r.setUsage(ot),s.setAttribute("region",f),s.setAttribute("band",r),s.instanceCount=0;const i=new De,n=new rs,l=Array.from({length:4},()=>new He);function h(d){d.updateMatrixWorld();const b=d.fov<34?o:a;i.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),n.setFromProjectionMatrix(i);const v=t.altitude.value,x=t.terrainBase.value,M=t.cartesian.value,k=t.planetUp.value,z=Math.cos(M.x/tt);for(let m=0;m<4;m++){const y=n.planes[m],g=y.normal,A=g.dot(k);l[m].set(g.dot(t.mapEast.value),g.dot(t.mapNorth.value)*z,y.distanceToPoint(x)-v*A+Math.max(0,A*4320))}const S=t.craftHeight.value,T=S>47400?10:S>6200?7:S>1020?5:S>150?3:0,R=Math.sqrt(2*Math.max(v,0)*51e4)+93e3;let w=0;for(let m=T;m<b.length;m++){const{step:y,extent:g,side:A}=b[m],C=St*y,D=m===T?0:A/2,q=b[m+1]?.step??y,I=C*.72+q*1.56+g*.014+2.4*g*g/tt;for(let V=-A;V<A;V++)for(let j=-A;j<A;j++){if(j>=-D&&j<D&&V>=-D&&V<D)continue;const _=(j+.5)*C,N=(V+.5)*C;let P=0;for(;P<4;P++){const F=l[P];if(F.x*_+F.y*N+F.z<-I)break}P<4||(f.setXYZW(w,j*C,V*C,y,q),r.setX(w++,g))}if(g>=R)break}s.instanceCount=w;for(const m of[f,r])m.clearUpdateRanges(),w&&m.addUpdateRange(0,w*m.itemSize),m.needsUpdate=!0}return{geometry:s,prepare:h}}function Jc(t,e,a){const o=new Zr,s=new He,c=new g0(1,1,{generateMipmaps:!0,minFilter:oa}),u=new M0,p=new m0,f=new Mn,r=new we({vertexShader:e.material.vertexShader,fragmentShader:e.material.fragmentShader,defines:{REFLECTION:1},uniforms:t}),i=gi(t,!0),n=new Ve(i.geometry,r);n.frustumCulled=!1,f.add(n);const l=a.map(g=>{const A=new Ve(g.geometry,g.material);return A.frustumCulled=!1,A.renderOrder=g.renderOrder,f.add(A),A}),h=new De,d=new De,b=new m0,v=new He,x=new Zo,M=new De,k=new De,z=new He,S=new He,T=new He,R=new ge;let w=null,m=-1/0,y;return function(A,C,D){const{planetUp:q,terrainBase:I,altitude:V,waterView:j,mirrorVP:_,mirrorGain:N}=t,P=q.value,F=V.value+s.subVectors(C.position,I.value).dot(P);if(N.value=1-ne.smoothstep(F,900,2650),!N.value||F<0)return;A.getDrawingBufferSize(p);const E=Math.min(.41,Math.sqrt(357e3/(p.x*p.y))),U=Math.ceil(p.x*E),B=Math.ceil(p.y*E),K=t.terrainTime.value,O=D?.visible?D:null;if(O&&(z.copy(P).multiplyScalar(tt+V.value).sub(I.value),T.subVectors(z,S),w===O&&F>90&&K>m&&K-m<.053&&U===c.width&&B===c.height&&T.length()<Math.min(19,.018*F)&&Math.abs(R.dot(C.quaternion))>.99975&&Math.abs(C.projectionMatrix.elements[5]-d.elements[5])<.06&&C.position.distanceToSquared(s.setFromMatrixPosition(h))<6.25&&v.equals(t.solar.value)&&x.equals(t.climate.value))){_.value.multiplyMatrices(M,k.makeTranslation(T.x,T.y,T.z));return}if(O===w&&K>=m&&K-m<1/30&&U===c.width&&B===c.height&&y===F&&h.equals(C.matrixWorld)&&d.equals(C.projectionMatrix)&&b.equals(t.cartesian.value)&&v.equals(t.solar.value)&&x.equals(t.climate.value)){_.value.copy(M);return}w=O,S.copy(z),R.copy(C.quaternion),m=K,y=F,h.copy(C.matrixWorld),d.copy(C.projectionMatrix),v.copy(t.solar.value),b.copy(t.cartesian.value),x.copy(t.climate.value),c.setSize(U,B),o.position.copy(C.position).addScaledVector(P,-2*F),o.up.set(0,1,0).applyQuaternion(C.quaternion).reflect(P),o.lookAt(C.getWorldDirection(s).reflect(P).add(o.position)),o.aspect=C.aspect,o.fov=2*Math.atan(Math.tan(C.fov*Math.PI/360)*1.14)*180/Math.PI,o.near=.5,o.far=C.far,o.updateProjectionMatrix(),o.updateMatrixWorld(),i.prepare(o),M.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),_.value.copy(M),A.getClearColor(u);const G=A.getClearAlpha();A.setRenderTarget(c),A.setClearColor(0,0),A.clear();for(let W=0;W<l.length;W++)l[W].visible=F<444&&a[W].visible;D?.visible&&f.add(D),A.render(f,o),D?.visible&&f.remove(D),A.setRenderTarget(null),A.setClearColor(u,G),j.value=c.texture}}const e3=`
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
`,t3=`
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
`,yi=eo+e1+e3+`
varying vec3 point;
varying vec2 patchXY;
varying vec4 slopeJacobian;
varying float sunVis;
`,o3=`
#include <common>
#include <logdepthbuf_pars_vertex>
`+yi+`
attribute vec4 region;
attribute float band;
${hi}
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
}`,a3=`
#include <common>
#include <logdepthbuf_pars_fragment>
`+yi+`
uniform sampler2D cliff,grain,moss,river,pebbles,ortho,leafNormals;
uniform vec3 planeDir;
uniform float craftHeight;
float heightTex(vec2 uv,float l){return reliefAt(uv,l)*1.28;}
${rl}
${_l}
${t3}
${ra}
${hs}
${Uc}
${pi}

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
}`;function s3(t,e,a,o){const[s,c,u,p,f,r,i,n,l,h,d]=o;for(const A of o)A.wrapS=A.wrapT=w1,A.anisotropy=A===p||A===f?4:2;r.wrapS=r.wrapT=Qn,r.flipY=!1,r.needsUpdate=!0,l.flipY=!1,l.needsUpdate=!0,d.flipY=!1,d.needsUpdate=!0;const b=new Uint16Array(a.length),v=new Uint16Array(4608);for(let A=0;A<v.length;A++)v[A]=Jr.toHalfFloat(A-512);for(let A=0;A<a.length;A++)b[A]=v[a[A]+512];function x(A,C,D,q=1){const I=q===1?new Yo(A,C,D):new Al(A,C,D,q);return I.format=ta,I.type=Jo,I.wrapS=I.wrapT=Qn,I.generateMipmaps=!0,I.magFilter=aa,I.minFilter=oa,I.needsUpdate=!0,I}const M=x(b.subarray(0,Xt*Yt),Xt,Yt),k=x(b.subarray(Xt*Yt),R0.width,R0.height,2),z={...e,vegetation:{value:r},ortho:{value:l},leafNormals:{value:h},seaSlope:{value:d},cliff:{value:s},barkMap:{value:i},barkNormal:{value:n},grain:{value:c},moss:{value:u},heights:{value:M},contours:{value:k},river:{value:p},pebbles:{value:f},craftHeight:{value:0},groveVP:{value:new De},mapGain:{value:0},shadeMap:{value:null},waterView:{value:null},mirrorVP:{value:new De},mirrorGain:{value:0}},S=new we({uniforms:z,vertexShader:o3,fragmentShader:a3}),T=gi(z),R=new Ve(T.geometry,S);R.frustumCulled=!1,R.renderOrder=48,t.add(R);const w=Zc(t,z,a);function m(A){w.update(A),z.craftHeight.value=A.clearance}const y=Jc(z,R,w.trees);function g(A,C,D){T.prepare(C),w.draw(A,C),y(A,C,D)}return{update:m,uniforms:z,mesh:R,reflect:g}}const n3=""+new URL("rings-r9Yon9Wt.bin",import.meta.url).href,r3=""+new URL("ranges-DQtuyYQu.gz",import.meta.url).href,i3=""+new URL("irradiance-tKdsZq3A.gz",import.meta.url).href;function wi(t,e,a){const o=new Set,s=[],c=t.children.map(u=>[u]);c.push(e.children.filter(u=>u!==a),[a]);for(const u of c){const p=[];for(const f of u)f.traverse(r=>{!r.isMesh||!r.castShadow||o.has(r.geometry)||(o.add(r.geometry),p.push(r))});p.length&&s.push(p)}return s}function l3(t,e,a,o){const s=new Uint8Array(o),c=wi(t,e,a).flat().map(f=>f.geometry);if(c.reduce((f,r)=>f+r.attributes.position.count,0)!==s.length){console.warn("Geometry changed. Run npm run bake to update the baked visibility.");return}let p=0;for(const f of c){const r=new Uint8Array(f.attributes.position.count);for(let i=0;i<r.length;i++)r[i]=255-s[p++];f.setAttribute("cover",new x1(r,1,!0))}}function c3(t,e,a,o){const s=wi(t,e,a).at(-1);if(s.reduce((p,f)=>p+f.geometry.attributes.position.count*4,0)!==o.byteLength)throw Error("Cockpit geometry changed. Run npm run bake.");let u=0;for(const{geometry:p}of s){const f=p.attributes.position.count*4;p.setAttribute("aperture",new x1(new Uint8Array(o,u,f),4,!0)),u+=f}}function f3(t){const e=new Set,a=[];for(const o of t.children){const s=[];o.traverse(c=>{!c.isMesh||!c.castShadow||e.has(c.geometry)||(e.add(c.geometry),s.push(c))}),s.length&&a.push({root:o,meshes:s})}return a}function d3(t,e){const a=new Uint8Array(e);let o=0;const s=f3(t).flatMap(u=>u.meshes);if(s.reduce((u,p)=>u+p.geometry.attributes.position.count*3,0)!==a.length)throw Error("Rebuild the yard light field with npm run bake");for(const{geometry:u}of s){const p=o+u.attributes.position.count*3;u.setAttribute("electric",new x1(a.subarray(o,p),3,!0)),o=p}}const u3=""+new URL("daylight-BkCtX89q.gz",import.meta.url).href,h3=""+new URL("visibility-BNDoXAyA.bin",import.meta.url).href,p3=""+new URL("visibility-VkALRdkW.gz",import.meta.url).href,m3=new Set(["battle","reset","takeover","camera","hud","help","pause","resume","close","escape","fullscreen","sound","finish","regroup"]),Ie=t=>document.querySelector(t);function v3(t,e,a,o,s,c){const u=!!document.body.dataset.demo,p=Ie(".brand div").firstChild,f=Ie("#speed"),r=Ie(".assist"),i=Ie("#boost"),n=Ie(".ruler i"),l=Ie("#reticle"),h=Ie("#panel"),d=Ie("#hud"),b=Ie("#regroup"),v=Ie("#mode"),x=Ie('[data-hold="ShiftLeft"]'),M=Ie('[data-hold="Space"]'),k=L(),z=Ie("#phase"),S=Ie("#height"),T=Ie("#trip"),R=Ie(".assist b"),w=Ie("#lever");let m=-1,y=-1,g=-1,A=-1,C=-1,D=0;function q(E){C=ua.indexOf(E),m=k1.indexOf(E),y=ma.indexOf(E),g=pa.indexOf(E),A=ha.indexOf(E),Nr(t,E),s(),e.reset(),j()}let I="",V=!1;function j(E=""){if(!E&&t.battle&&c.readout?.complete)return _("reset");o.reset(),I=E,h.hidden=!E,h.classList.toggle("pause",E==="pause"||E==="finish"),h.classList.toggle("finished",E==="finish"),Ie("#headline").textContent=E==="finish"?c.readout.stage!=null?"Harbor secured":"Chase complete":E==="pause"?"Flight paused":"Flight controls",E==="finish"&&(Ie("#result").textContent=c.readout.stage!=null?"Planetary Defense  ·  "+Math.floor(c.readout.time/60)+"m "+Math.floor(c.readout.time%60)+"s  ·  "+c.readout.eliminations+(c.readout.eliminations===1?" kill  ·  ":" kills  ·  ")+c.readout.lost+(c.readout.lost===1?" loss":" losses"):c.readout.eliminations+" personal kills  ·  "+c.readout.enemies+" escaped"),Ie(".resume").firstChild.textContent=E==="finish"?"Fly again ":"Resume flight "}function _(E){if(u&&!m3.has(E))return;if(E==="regroup"&&t.battle&&!I){c.readout.join(t),o.reset(),s(),e.reset();return}if(E==="finish")return j("finish");if(I==="finish"&&["help","pause","resume","escape","close"].includes(E)&&(E="reset"),E==="battle"||E==="reset"&&t.battle){C=A=g=y=m=-1,c.start(),s(),e.reset(),j();return}if(E==="dock"&&(E="reset"),E==="survey"){e.survey();return}if(E==="dim"||E==="bright"){t.ev=Math.min(5,Math.max(-4,t.ev+(E==="bright"?.333:-.333)));return}if(E==="light"){D=(D+1)%3;return}if(E==="formation"){q(ua[(C+1)%ua.length]),e.crewView(C);return}if(E==="weather")return q(ha[(A+1)%ha.length]);if(E==="worksite")return q(pa[(g+1)%pa.length]);if(E==="trees")return q(ma[(y+1)%ma.length]);if(E==="previousView"||E==="nextView"){const B=E==="previousView"?-1:1,K=m<0?B>0?-1:0:m;return q(k1[(K+B+k1.length)%k1.length])}if(Gn[E])return q(Gn[E]);if(E==="takeover"&&!I){t.guided&&o.neutral(),t.guided=!1;return}if(E==="descent"&&t.guided){I&&j(),t.guided=!1,o.reset();return}const U={descent:0,fire:87,mountains:153,soundings:180}[E];if(U!==void 0){C=A=g=y=m=-1,t.reset(),t.guided=!0;for(let B=0;B<U*120;B++)t.step(1/120,rn);s(),e.reset(),j();return}if(E==="sound"){const B=a.toggle();Ie('.tools [data-do="sound"]').setAttribute("aria-pressed",String(B)),P(Ie("#sound-state"),B?"On":"Off")}E==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})),E==="hud"&&(V=!V,d.hidden=V,P(Ie("#hud-state"),V?"Off":"On")),E==="reset"&&(C=A=g=y=m=-1,t.reset(),s(),e.reset(),j()),E==="help"&&j(I==="help"?"":"help"),(E==="pause"||E==="escape")&&j(I?"":"pause"),(E==="resume"||E==="close")&&j(),I||(E==="camera"&&e.toggle(),E==="wrist"&&e.insertView(),E==="consoles"&&e.consoleView(),E==="wing"&&e.inspect(),E==="crew"&&(e.crewView(),s()),E==="assist"&&!t.battle&&(t.guided=!1,t.assist=!t.assist))}for(const E of document.querySelectorAll("[data-do]"))E.addEventListener("click",()=>{_(E.dataset.do),E.blur()});h.addEventListener("click",E=>{E.target===h&&j()}),document.fullscreenEnabled||(Ie('[data-do="fullscreen"]').hidden=!0);const N={value:-1,mode:!1};function P(E,U){E&&E.textContent!==U&&(E.textContent=U)}function F(E,U){if(V)return;const B=Math.round(t.velocity.length());B!==N.value&&(f.textContent=String(B).padStart(3,"0"),N.value=B);const K=t.battle?t.lever:B/(il+4998*t.travel),O=Math.max(0,Math.min(100,Math.round(100*K)))+"%";n.style.width!==O&&(n.style.width=O);const G=t.altitude,W=t.clearance,Q=t.guided;b.hidden=!t.battle||c.readout.offset<960;const $=t.battle&&c.readout.stage!=null;P(p,$?"Planetary Defense":"MERIDIAN"),P(b.lastChild,$?" Align to objective":" Rejoin squadron"),P(v,t.battle?t.jet?"JET":"SPACE":""),P(x,t.jet?"Airbrake":"Drift"),P(M,t.jet?"Burn":"Boost");const J=t.battle?c.readout.phase:t.range<13e3?"ORBITAL SHIPYARD":G>58500?"ORBITAL TRANSFER":t.heat>.22?"ATMOSPHERIC ENTRY":G>6900?"UPPER ATMOSPHERE":G>900?"ALPINE RANGE":"LOW ALTITUDE",oe=Math.max(0,Math.ceil(180-t.routeTime)),be=Math.floor(oe/60)+"∶"+String(oe%60).padStart(2,"0");P(R,t.assist?"ON":"OFF"),r?.classList.toggle("free",!t.assist),P(w,t.battle?"THR  "+Math.round(t.lever*100)+"%":"");const H=C>=0?"FORMATION  "+(C+1)+" / "+ua.length:A>=0?"WEATHER  "+(A+1)+" / "+ha.length:g>=0?"LABORATORY  "+(g+1)+" / "+pa.length:y>=0?"WOODLAND  "+(y+1)+" / "+ma.length:"SURVEY  "+String(m+1).padStart(2,"0")+" / "+k1.length;P(z,e.panel?.toUpperCase()||(t.lens?H:J)),P(T,Q?"Manual":"Descent"),document.body.classList.toggle("guided",Q),S.hidden=!t.departed;const X=W>5e3?(G/1e3).toFixed(1)+" KM ASL":Math.max(0,Math.round(W))+" M AGL";P(S,t.lens&&e.nose?Math.round(E.fov)+"°   "+(t.ev>=0?"+":"")+t.ev.toFixed(1)+" EV":Q&&oe?be+"  /  "+X:X),P(i,t.airbrake?"BRAKE":t.drifting?"DRIFT":t.boost>.1?t.jet?"BURN":"BOOST":t.heat>.25?"HOT":"BOOST");const Y=U>.72;Y!==N.mode&&(document.body.classList.toggle("cabin",Y),N.mode=Y),i.style.opacity=String(t.airbrake||t.drifting||t.heat>.25?1:Math.min(t.boost*1.6,1));const{pointer:ee,orbit:ae}=o.look;let he=0,Ee=0,x0=!($&&c.readout.respawn)&&!I&&!ae&&!e.wing&&!e.nose&&!e.panel;if(ee&&!Q)he=ee.x,Ee=ee.y;else if(t.departed||U>.01){k.set(0,0,-1).applyQuaternion(t.orientation).transformDirection(E.matrixWorldInverse),x0&&=k.z<-.1&&!Y,k.applyMatrix4(E.projectionMatrix);const a0=Math.max(U,e.aligned)**3;he=k.x*a0,Ee=k.y*a0}l.style.visibility=x0?"visible":"hidden",x0&&(N.x!==he||N.y!==Ee)&&(l.style.transform=`translate3d(${he*50}vw, ${-Ee*50}dvh, 0) translate(-50%, -50%)`,N.x=he,N.y=Ee)}return{run:_,update:F,get reading(){return D===0?0:D===1?1:.24},get paused(){return!!I}}}const Za=L(0,-19.977,4),Mi=new ge().setFromAxisAngle(L(.274,.288,.917).normalize(),-.246).multiply(new ge(-.236,-.012,.067,.969).normalize()),La=L(0,-50,-15),Ja=(t,e,a)=>L(t,e,a).sub(Za).applyQuaternion(Mi).add(Za).add(La),Se=14605523,de=10922409,le=5396314,S0=1513242,At=12025381,G0=Math.PI/2,A0=[-1,1];function x3(t,e,a,o,s){const u=Za.clone().add(La).clone().lerp(Ja(0,-20.66,4),.5),p=La.length();t(...Za.toArray(),new ge().setFromUnitVectors(L(0,0,1),La.clone().normalize()),()=>{for(const r of[0,p])s.tube(0,0,r,1.267,.57,le,20),a.tube(0,0,r+.28,1.405,.13,de,24);for(let r=0;r<4;r++)t(0,0,0,[0,0,r*G0],()=>{a.tube(-.764,.764,p*.5,.089,p,de,8),a.tube(-.512,.578,p*.5,.072,p,r%2?Se:At,6);for(let i=0;i<20;i++){const n=(i%2?1:-1)*.747,l=i*p/20;a.beam([n,.764,l],[-n,.764,l+p/20],.099,de),a.box(0,.761,l,1.63,.12,.19,i%3?le:de),i%5===2&&o.box(.02,.772,l+.73,1.37,.45,1.39,r%3?Se:le)}});s.tube(0,0,p/2,.427,p,le,12)}),o.barrel(u.x,u.y,Array.from({length:15},(r,i)=>{const n=Math.PI*.97*(i/14-.5);return[u.z+1.76*Math.sin(n),1.76*Math.cos(n)]}),Se,32,!0);const f=Ja(0,0,0);t(...f.toArray(),Mi,()=>b3(t,e,a,o,s))}function b3(t,e,a,o,s){const c=ie(147038);function u(r,i){s.barrel(0,0,[[r-.51,i],[r-.421,i+.021],[r-.388,i+.021],[r-.305,i],[r-.092,i*.71],[r+.023,i*.63]],de,48,!0);for(let n=0;n<12;n++)t(0,0,0,[0,0,Z*n/12],()=>{a.beam([0,i,r-.32],[0,.67*i,r+.046],.053,le,.097);for(const l of[-.064,.043])a.tube(.123,.98*i,r-.28+l,.033,.33,At,6);a.box(0,.895*i,r-.184,.21,.193,.132,n%3?de:S0,[-.35,0,0]),a.tube(0,.614*i,r+.057,.053,.115,le,7)});s.barrel(0,0,[[r,.641*i],[r+.09,.639*i],[r+.18,.56*i],[r+.297,.56*i],[r+.301,.511*i],[r+.18,.518*i]],le,40),a.tube(0,0,r+.114,.511*i,.105,de,40),a.tube(0,0,r+.153,.48*i,.051,le,40),s.tube(0,0,r+.163,.454*i,.063,de,40);for(const n of A0)a.box(n*.352*i,.06,r+.223,.1,.44,.087,At)}function p(r,i,n,l,h){for(let d=0;d<l;d++)t(0,0,0,[0,0,Z*d/l+G0],()=>{for(let b=0;b<n;b++){if((b+d+h)%4===1)continue;const v=(b+.5-n*.5)*i/n,x=.31*i/n;for(const M of A0)a.box(0,r+.018,v+x*M,.104,.072,.091,le);a.hose([[0,r+.036,v-x],[0,r+.107,v-x],[0,r+.139,v-x+.041],[0,r+.138,v+x-.056],[0,r+.117,v+x],[0,r+.042,v+x]],.026,(d+b)%5?At:Se,5,8)}})}t(0,-25.89,4,[G0,0,0],()=>{s.barrel(0,0,[[-5.96,1.05],[-5.49,1.48],[-5.13,1.89],[-4.89,2.12],[4.94,2.12],[5.18,2.03]],le,48,!0),e.coat(()=>Zs(e,2.151,-4.9,4.99,12238529,6),.5),p(2.158,9.8,6,8,1),u(5.471,2.15);for(let r=0;r<8;r++){const i=2.104*Math.cos(r*Z/8),n=2.104*Math.sin(r*Z/8);a.tube(i,n,5.071,.079,.267,de,9)}for(let r=0;r<3;r++){const i=.81+r*.174;a.hose([[i,-1.21,-5.48],[i,-1.98,-4.66],[i,-2.089,-3.48],[i,-2.033,1.6],[i,-2.157,3.21],[i,-2.014,4.78],[.845,-1.23,5.43]],.076,r===1?At:le,6,20)}for(let r=0;r<8;r++){const i=r*1.241-4.42;a.box(.991,-1.97,i,.69,.36,.112,de,[0,0,.046]),s.box(-1.71,-1.39,i,.613,.416,1.16,r%4?le:Se,[0,0,.673])}for(const r of A0)t(r*2.14,0,-.614,[0,r*G0,0],()=>{a.tube(0,0,.027,.449,.176,le,28),a.tube(0,0,.119,.338,.107,de,24),a.tube(0,0,.166,.292,.049,S0,24);for(let i=0;i<8;i++)a.tube(.382*Math.cos(i*Z/8),.382*Math.sin(i*Z/8),.128,.03,.051,Se,8)})}),t(0,-28.339,8.362,[0,0,.025],()=>{s.barrel(0,0,[[-2.797,1.32],[-2.316,1.37],[-2.145,1.797],[-1.886,2.04],[1.613,2.04],[1.81,2.017]],le,48,!0),e.coat(()=>Zs(e,2.073,-1.729,1.713,12041926,2),.564);const i=[[-.016,0],[-.01,.012],[0,.014],[.01,.012],[.016,0]],n=(l,h,d)=>L(Math.cos(l)*(2.073+d),Math.sin(l)*(2.073+d),h);for(let l=0;l<16;l++){const h=Z*l/16,d=(l+12)%16;if(!(d===3||d===11))for(const b of A0){const v=b*.839;for(const x of[-.625,-.448,.421,.627]){const M=i.map(([k,z])=>Array.from({length:7},(S,T)=>n(h+.027+T*.056,v+x+k,.0058+z)));a.surface(M,10398904,!1,!1)}for(const x of[.027,.187,.36]){const M=[-.67,-.625,0,.625,.67].map((k,z)=>i.map(([S,T])=>n(h+x+S/2.073,v+k,z===0||z===4?.003:.008+T)));a.surface(M,x===.187?11449791:8753564,!1,!1)}if(l%3!==2){const x=h+.25,M=n(x,v+b*.284,.012);a.box(...M.toArray(),.017,.154,.047,1514274,[0,0,x]);for(let k=0;k<5;k++){const z=n(x+.012*k-.024,v+b*.284,.022);a.box(...z.toArray(),.004,.013,k%2?.021:.013,11443068,[0,0,x])}}}}p(2.073,3.41,2,16,2);for(let l=0;l<16;l++)t(0,0,0,[0,0,Z*l/16],()=>{for(let h of A0)s.box(0,2.073-.006,h*1.812,.801,.153,.215,de),a.box(.205,2.073+.075,h*1.81,.142,.009,.061,S0),a.box(-.21,2.073+.067,h*1.811,.059,.037,.09,le);if(a.box(.392,2.073-.011,1.972,.044,.065,.452,le),l===7){for(const h of A0)o.box(.006,2.073-.02,.984*h,.421,.164,.482,Se,[.07*h,-.061,.018]),a.box(-.192,2.073+.06,.976*h,.083,.036,.39,de),a.tube(.077,2.073+.083,1.129*h,.042,.082,le,8,[G0,0,0]);for(const h of[.074,.122])a.hose([[h,2.073+.049,-.98],[h+.053,2.073+.164,-.72],[h+.028,2.073+.191,-.44],[h,2.073+.18,.35],[h+.009,2.073+.148,.726],[h,2.073+.081,.96]],.019,le,5)}else l%4===3&&(a.box(0,2.073+.027,0,.248,.136,.526,de),t(0,2.073+.188,0,[-G0,0,0],()=>{a.tube(0,0,0,.277,.29,le,20),a.tube(0,0,.158,.22,.068,S0,20),a.tube(0,0,.219,.071,.128,le,12),a.box(0,.019,.287,.104,.043,.072,At,[.211,.013,.136]);for(let h=0;h<5;h++){const d=Z*h/5+.158;a.tube(Math.sin(d)*.251,Math.cos(d)*.251,.163,.021,.064,Se,6)}for(let h=0;h<5;h++)a.tube(.154*Math.sin(h*Z/5),.154*Math.cos(h*Z/5),.205,.02,.078,de,6)}))});s.barrel(0,0,[[1.88,2.058],[2.395,2.096],[2.403,2.039],[1.883,2.027]],(l,h)=>h>=42&&h<=47||h===8||h===9?null:l===1?Se:de,64);for(let l=0;l<40;l++)l>=26&&l<=30||t(0,0,0,[0,0,l*Z/40],()=>{a.tube(0,2.104,2.246,.019,.064,S0,6,[G0,0,0]),l%6===1&&a.box(.101,2.12,2.126,.071,.048,.202,le)});for(let l of A0){const h=l>0?1.51:-1.17;o.box(1.032,-1.866,h,.369,.266,.623,Se,[.132,-.271,.517]),a.hose([[.841,-1.89,h+.163],[.892,-2.156,h+.312],[1.179,-2.064,h+.273],[1.335,-1.749,h-.009],[1.414,-1.624,h-.214]],.037,de)}s.barrel(0,0,[[1.781,2.052],[1.91,1.916],[2.195,1.36],[2.349,.854],[2.39,.667]],(l,h)=>h%4===0?le:de,36,!0);for(let l=0;l<16;l++){const h=l*Z/16;t(0,0,0,[0,0,h],()=>{a.beam([0,.786,2.407],[0,1.964,1.887],.05,le,.074),!(l===0||l===4||l===9||l===12)&&(s.box(0,1.942,2.125,.621,.094,.467,le),a.box(.376,1.928,2.1,.062,.124,.477,le),a.box(.273,1.994,2.254,.127,.085,.056,At))})}for(const l of A0)o.box(-1.48,l*.857,2.128,.421,.587,.514,Se,[.041,.167,l*.458]),a.box(.458,l*.442,2.453,.107,.229,.127,de);a.tube(0,0,2.419,.688,.16,S0,36),o.tube(0,0,2.553,.527,.22,Se,28),a.tube(0,0,2.677,.482,.091,le,26),a.tube(0,0,2.747,.314,.072,de,22),a.box(0,0,2.812,.314,.108,.087,S0);for(let l=0;l<3;l++)a.hose([[-.376,.165,2.599],[-.97,.239+l*.081,2.442],[-1.068,.041,2.391],[-1.526,-.482,2.114]],.042,l===2?S0:de);o.box(1.08,-.94,2.377,.617,.42,.614,Se,[.093,-.16,-.413]),a.tube(1.08,-.94,2.839,.178,.471,S0,15),a.tube(1.08,-.94,3.109,.266,.085,de,21)}),s.box(0,-34.81,3.122,3.13,7.35,.422,le);for(let r of A0){s.box(r*1.642,-34.867,3.131,.184,7.335,.743,de),a.tube(r*1.698,-34.972,3.379,.072,7.173,At,8,[G0,0,0]),a.beam([r*1.71,-37.82,3.08],[r*.93,-31.17,2.164],.112,de);for(let i=0;i<5;i++){const n=-32.163-i*1.319,l=c(.57,1.16),h=r*.78;if(!(i===1&&r===-1)){o.box(h,n,3.222+.5*l,1.432,1.21,l,se(Se,c(.48,1.01))),a.box(h,n,3.23+l,1.216,.982,.094,le),a.tube(h-.194,n,3.302+l,.341,.157,de,15),a.tube(h-.194,n,3.395+l,.251,.082,S0,14);for(let d=0;d<4;d++)a.box(h+.309+d*.078,n,3.337+l,.041,.783,.16,de);a.hose([[h-.334,n+.331,l+3.27],[h-.384,n+.687,l+3.174],[h-.187,n+.702,3.574],[h+.361,n+.623,3.357]],.047,i%2?Se:le)}}}t(.517,-20.416,5.759,[.226,.05,.012],()=>{for(const r of A0){a.beam([1.26*r,1.291,-.672],[1.23*r,-.857,.54],.12,de),a.beam([1.23*r,-.857,.54],[.42*r,.671,2.38],.094,de);for(let i=0;i<5;i++){const n=.204*i;a.hose([[1.23*r,.88,-.191],[1.541*r,-.771,.444],[1.32*r,-.926,.81+n],[.42*r,.514,1.33+n],[.11*r,.434,2.056]],.041,i===1?At:i%3?Se:S0)}}s.box(-.067,-.071,.971,1.216,1.47,1.614,le),o.box(.422,-.314,1.314,.918,1.113,1.82,Se,[.08,.031,-.426]);for(let r=0;r<4;r++)a.tube(-.331+r*.211,-.923,1.3,.077,.497,r%3?Se:At,11,[G0,0,0]);a.tube(0,.342,2.626,.187,1.294,de,12),o.box(-.37,.191,2.388,.85,.719,.843,de,[.215,-.013,.023]),a.box(.29,.032,2.612,.377,.639,.277,S0)});for(const r of A0){for(let i=0;i<2;i++){const n=1.84+.137*i;a.hose([[1.21*r,-30.972,4.96],[n*r,-30.379,5.411],[n*r,-29.881,5.61],[n*r,-28.967,5.64],[n*r,-25.64,5.514],[n*r,-24.935,5.41],[1.17*r,-24.31,5.337]],.047,i===1?le:de),a.hose([[1.31*r,-31.286,4.37],[1.606*r,-31.114,4.638],[1.847*r,-30.839,4.273],[2.12*r,-30.68,3.916],[2.21*r,-30.423,3.579],[2.107*r,-29.76,3.46]],.058,i===0?de:Se)}for(let i=0;i<6;i++)a.box(1.892*r,-29.83+i*.82,5.546,.319,.087,.162,le);t(r*1.387,-31.041,4.938,[.448,r*.691,.137],()=>{o.box(0,0,0,.479,.295,.659,Se),a.box(0,-.17,.099,.336,.128,.32,le),a.tube(0,-.247,.099,.109,.113,de,12,[G0,0,0]);for(let i of A0)a.beam([.22*i,-.29,.38],[.18*i,.41,-.677],.051,de)});for(let i=0;i<4;i++){const n=-32.3-i*1.69;a.hose([[1.62*r,n+.32,3.39],[1.88*r,n+.29,3.61],[1.87*r,n-.294,3.58],[1.63*r,n-.324,3.4]],.041,i%2?le:Se),a.box(1.56*r,n-.157,3.107,.36,.537,.254,c()>.5?de:Se)}}const f=[[-.51,-30.687,5.25],[-.829,-31.371,5.618],[-.784,-31.95,6.024],[-.294,-31.886,9.89],[-.668,-33.654,5.624],[-.382,-33.812,5.069],[-.23,-33.644,4.211]];for(let r=0;r<f.length-1;r++){const i=L(...f[r]),n=L(...f[r+1]).sub(i),l=n.length(),h=new ge().setFromUnitVectors(L(0,0,1),n.normalize());t(...f[r],h,()=>{const d=r%2?[0,G0,0]:[G0,0,0];a.tube(0,0,0,.322,.687,le,20,d);for(const b of A0){const v=r%2?[.351*b,0,0]:[0,.351*b,0];o.tube(...v,.272,.135,Se,16,d),a.tube(...v,.184,.153,de,16,d)}if(t(0,0,0,d,()=>{for(let v of A0){a.tube(0,0,.411*v,.238,.036,le,16),a.tube(0,0,.434*v,.162,.029,S0,14),a.tube(0,0,.455*v,.147,.035,r===3?le:de,14),a.box(-.023,0,.478*v,.154,.063,.034,le),o.box(-.062,.119,.368*v,.331,.299,.241,10328453,[.295,.093,1.282]),a.hose([[-.281,.154,.157*v],[-.224,.259,.442*v],[.083,.267,.51*v],[.248,.077,.472*v],[.291,.145,.217*v]],.034,Se);for(let x=0;x<6;x++)a.tube(.201*Math.sin(x*Z/6),.201*Math.cos(x*Z/6),.438*v,.022,.033,Se,6)}const b=Array.from({length:6},(v,x)=>Array.from({length:16},(M,k)=>{const z=k*Z/16,S=c(.306,.389)-.053*Math.max(0,Math.abs(2.5-x)-1);return L(S*Math.cos(z),S*Math.sin(z),x*.128-.32+c(-.035,.035))}));o.surface(b,(v,x)=>x===11||x===12?null:11774104,!1),a.box(.192,-.261,.12,.219,.163,.246,de,[.165,.21,-.643]),a.hose([[.03,.093,-.415],[.16,.246,-.428],[.31,.324,-.257],[.292,.365,.171],[.102,.367,.304],[0,.21,.461]],.036,Se,5,9)}),a.hose([[-.34,.051,-.21],[-.44,.182,.062],[-.441,.108,.371],[-.176,0,.561]],.036,r%2?le:Se),a.tube(0,0,l*.5,.154,l,le,12),l>2){a.tube(.113,.131,l*.5,.021,l-.401,de,6),a.hose([[.161,.109,.386],[.207,.08,.647],[.119,.134,1.031],[.104,.149,l-.591],[.137,.227,l-.231]],.031,le);for(let b=0;b<4;b++)a.box(.184,.007,.619+b*.076,.017,.148,.038,b===0?le:Se);a.box(.181,.044,l-1.076,.046,.107,.293,de),o.barrel(0,0,[[.235,.149],[.36,.183],[.478,.171],[l-.48,.162],[l-.31,.189],[l-.204,.14]],9933963,24);for(const b of[.367,.426,l-.376,l-.445])a.tube(0,0,b,.192,.054,de,16);a.box(.201,0,l-.568,.115,.167,.239,S0)}else o.box(0,0,l*.5,.451,.388,l*.64,Se,[.051,.034,.178])})}}function g3(t,e,a,o,s,c){const r=t.extensions.has("EXT_color_buffer_float")?Jo:is,i=new Sn(256,{type:r,generateMipmaps:!0,minFilter:ls,depthBuffer:!1}),n=new kn(.35,22e5,i);n.coordinateSystem=t.coordinateSystem,n.updateCoordinateSystem();const l=new g0(256,256,{type:r,depthTexture:new ei(256,256,c?gn:ti)}),h=new g0(256/2,256/2,{type:r,depthBuffer:!1}),d="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",b={value:Math.log2(2200001)},v={value:new m0(.35*22e5/(22e5-.35),.35/(22e5-.35))},x=ui(s,l.depthTexture,d,b,v),M=x.uniforms;M.screenHeight.value=h.height,M.slope.value.set(-1,-1),M.guard.value.set(2,2);const k=new we({uniforms:{surface:{value:l.texture},cloud:{value:h.texture},depth:{value:l.depthTexture},cutoff:{value:c?v.value.x/90-v.value.y:Math.log2(91)/b.value}},vertexShader:d,fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),z=new na,S=new Ve(new wn(2,2),x);S.frustumCulled=!1;const T=new g0(18,18,{type:r,depthBuffer:!1}),R=new we({uniforms:{field:{value:i.texture}},vertexShader:d,depthWrite:!1,depthTest:!1,fragmentShader:`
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
    `}),w=new He,m=new He,y=new Zo;o.setProbe(i.texture,T.texture);let g=0,A=-1/0;function C(q){const I=s.terrainTime.value,V=m.distanceToSquared(s.solar.value)>1e-6||!y.equals(s.climate.value),j=w.distanceToSquared(q);if(!g||V||j>4e3*4e3){const E=s.altitude.value,U=s.engagement.value*ne.smoothstep(E,6e3,18e3)*(1-ne.smoothstep(E,41e3,49e3)),B=160+U*Math.min(1740,.06*E),K=U>0?.65:E<24e3?1.2:18;if(!V&&j<B*B&&I>=A&&I-A<K)return;w.copy(q),y.copy(s.climate.value),m.copy(s.solar.value),A=I,g=6}const _=6-g,N=n.children[_],P=t.getRenderTarget(),F=a.visible;n.position.copy(a.position),n.updateMatrixWorld(!0),a.visible=!1,t.setRenderTarget(l),t.clear(),t.render(e,N),a.visible=F,M.basis.value.setFromMatrix4(N.matrixWorld),M.from.value.subVectors(n.position,s.terrainBase.value),S.material=x,t.setRenderTarget(h),t.render(S,z),S.material=k,i.texture.generateMipmaps=_===5,t.setRenderTarget(i,_),t.render(S,z),_===5&&(t.setRenderTarget(T),S.material=R,t.render(S,z)),t.setRenderTarget(P),g--}function D(){for(let q=0;q<6;q++)C(a.position)}return{init:D,take:C}}function y3(t,e,a,o,s,c){const u=a.localToWorld(Ja(6.25,-28.7,9.61)),p=a.children.find(l=>l.material===c),{labEnvironment:f,reflected:r}=c.uniforms,i=new He;let n;return function(h,d){const b=a.position.distanceTo(h);if(r.value=1-ne.smoothstep(b,305,450),b>=450||i.distanceToSquared(d)<1e-6)return;if(!n){const k=new Sn(128,{type:t.extensions.has("EXT_color_buffer_float")?Jo:is,minFilter:ls,generateMipmaps:!0});n=new kn(.17,22e5,k),n.position.copy(u),f.value=k.texture}const v=[p,o,s],x=v.map(k=>k.visible),M=t.autoClear;try{t.autoClear=!0;for(const k of v)k.visible=!1;n.update(t,e),i.copy(d)}finally{t.autoClear=M,v.forEach((k,z)=>k.visible=x[z])}}}function w3(t,e,a){const o=new Kr(2.34,2.34,1);o.translate(0,0,.5);const s={time:{value:0},power:{value:0},noise:{value:e}},c=new we({uniforms:s,transparent:!0,side:Yr,depthWrite:!1,blending:xt,vertexShader:`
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
    }`});for(const u of t.outlets){const p=new Ve(o,c);p.position.set(0,0,1.111),p.frustumCulled=!1,u.add(p)}return(u,p)=>{const f=.071+p.throttle*.45+p.boost*.53+p.kick*.25;s.time.value=u,s.power.value=f,a.power.value.set(u,f,p.boost);for(let r=0;r<2;r++){const i=t.outlets[r],n=t.jets[r],l=r===0?-1:1,h=.966+.071*f+.022*p.kick;i.scale.set(h,h,1-.063*p.boost),i.rotation.set(.083*p.spin.x-.03*p.spin.z*l+.04*p.vector.y,.08*p.spin.y-.04*p.vector.x,0),n.scale.setScalar(3.89+2.2*f+.69*p.kick),n.material.opacity=.249+.37*f+.024*Math.sin(41*u)}}}function M3(t,e,{home:a,helmet:o,panel:s},c,u,p){const r=new Sn(192,{type:t.extensions.has("EXT_color_buffer_float")?Jo:is,minFilter:ls,generateMipmaps:!0}),i=new kn(.046,5,r),n=new He(0,1.473,-3.291),l=new we({uniforms:{cabin:{value:r.texture},center:{value:n},solar:{value:_0},pits:{value:u},weight:{value:0}},vertexShader:`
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
      }`,side:Tl,transparent:!0,depthWrite:!1,blending:xt}),h=new Ve(c.geometry,l);h.renderOrder=82,h.visible=!1,e.add(h),s.uniforms.seat.value=n,p.uniforms.cabinFrame.value=e.matrixWorld,p.uniforms.scuffs.value=u;let d=-1,b=0;const v=new M0;return function(M,k=!1){if(h.visible=M>.943,p.uniforms.surround.value=k?r.texture:null,!h.visible&&!k){d=-1;return}if(l.uniforms.weight.value=ne.smoothstep(M,.945,.998),d>=0&&++b%2)return;const z=t.getRenderTarget(),S=t.getClearAlpha();if(t.getClearColor(v),t.setClearColor(0,0),e.updateWorldMatrix(!0,!1),i.quaternion.copy(e.quaternion),i.position.copy(n).applyQuaternion(i.quaternion).add(e.position),i.updateMatrixWorld(!0),s.uniforms.inside.value=null,o.visible=!1,d<0){r.texture.generateMipmaps=!0;const T=t.autoClear;t.autoClear=!0,i.update(t,a),t.autoClear=T,d=0}else r.texture.generateMipmaps=d===5,t.setRenderTarget(r,d),t.clear(),t.render(a,i.children[d]),d=(d+1)%6;t.setRenderTarget(z),o.visible=!0,s.uniforms.inside.value=r.texture,t.setClearColor(v,S)}}function k3(){let t,e,a,o,s,c,u,p,f,r=!1,i=-1,n=!1,l=!1;function h(){const M=t=new AudioContext,k=(m,y=0)=>{const g=M.createGain();return g.gain.value=y,g.connect(m),g},z=(m,y,g,A)=>{const C=M.createBiquadFilter();return C.type=y,C.frequency.value=g,C.Q.value=A,C.connect(m),C},S=M.createDynamicsCompressor();S.threshold.value=-13,S.knee.value=9,S.ratio.value=7,S.attack.value=.003,S.release.value=.124,S.connect(M.destination),e=k(S),a=z(e,"lowpass",750,.59);const T=M.createBuffer(1,M.sampleRate*5,M.sampleRate),R=T.getChannelData(0);for(let m=0;m<R.length;m++)R[m]=Math.random()*2-1;const w=M.createBufferSource();w.buffer=T,w.loop=!0,s=k(z(a,"lowpass",112,3.1)),c=k(z(a,"bandpass",618,.75)),u=k(z(a,"highpass",950,1.8)),f=M.createStereoPanner(),f.connect(u),w.connect(s),w.connect(c),w.connect(f),w.start(),p=k(a),o=[29.37,29.92,43.7,58.4,87.6,116.9,175.3,350.1,354.2].map((m,y)=>{const g=M.createOscillator();g.type=y===2||y===4?"triangle":"sine",g.frequency.value=m;const A=M.createStereoPanner();return A.pan.value=y%2?-.39:.39,A.connect(p),g.connect(k(A,[.099,.096,.079,.068,.051,.031,.013,.006,.005][y])),g.start(),{oscillator:g,hz:m}})}function d(M,k,z,S,T,R=.011){const w=t.createOscillator(),m=t.createGain();w.type="triangle",w.frequency.setValueAtTime(k,M),w.frequency.exponentialRampToValueAtTime(z,M+T*.42),m.gain.setValueAtTime(1e-4,M),m.gain.exponentialRampToValueAtTime(S,M+R),m.gain.exponentialRampToValueAtTime(1e-4,M+T),w.connect(m).connect(a),w.start(M),w.stop(M+T),w.onended=()=>{w.disconnect(),m.disconnect()}}function b(){return t||h(),r=!r,r&&t.resume(),i=-1,r}function v(M,k,z){if(!t)return;const S=t.currentTime;if(!r||z){e.gain.setTargetAtTime(0,S,.04),i=-1;return}if(S-i<.021)return;const T=M.throttle,R=M.boost,w=Math.min(1.35,M.velocity.length()/ll),m=Math.min(1,Math.abs(M.vector.x)+Math.abs(M.vector.y)+M.spin.length()*.59);R>.17&&!n&&(d(S,91,29,.64,1.08),d(S,171,55,.27,.52),d(S+.054,174,48,.21,.74),d(S+.102,354,921,.04,.72),n=!0),R<.068&&n&&(d(S,264,61,.123,.64),n=!1),M.jolt>.24&&!l&&d(S,129,28,.37,.57),l=M.jolt>.13;const y=(g,A,C)=>g.setTargetAtTime(A,S,C);i<0&&y(e.gain,.71,.071),y(a.frequency,(1240+T*890+840*R)*(1-.66*k),.13),y(s.gain,.28+.58*T+.59*R+.66*M.kick+.52*M.jolt,.041),y(c.gain,.041+.114*T+.113*R+.31*M.kick,.084),y(u.gain,.008+.039*w+.166*m+.19*M.jolt+.31*M.heat+.17*M.air*w+.077*Math.max(0,M.vector.z),.047),y(f.pan,M.vector.x*.53,.053),y(p.gain,.39+.44*T+.46*w+.21*R,.089);for(const{oscillator:g,hz:A}of o){const C=A>150?1+.45*T+.68*R+.23*w:1+.14*T+.12*R+.132*w;y(g.frequency,A*C,A>150?.257:.129)}i=S}function x(M){if(!t||!r)return;const k=t.currentTime;M==="pulse"?(d(k,680,126,.125,.084,.0019),d(k,186,46,.41,.134,.003),d(k+.005,85,33,.32,.201,.006)):(d(k,M==="impact"?123:81,27,.47,.91),d(k+.014,319,68,.108,.43),d(k+.087,89,29,.23,.68))}return{toggle:b,update:v,event:x}}function z3(t){const e=new Re,a=new te(5.65),o=new te;a.fair([[-8,.175,-.09,.24],[-5,.62,-.45,.67],[-1,1.381,-.77,1.23],[2,1.6,-.92,1.45],[4.2,1.02,-.61,.9]],13421247,.694,12,1),a.fair([[-5,.22,.41,.75],[-1.44,.67,1,2.01],[.9,.654,1.23,1.67]],2239024,.85,12,1);for(const s of[-1,1])a.plate([[s,-4],[s*2.3,-2.7],[s*8.3,3.88],[s*8.1,4.8],[s*5.51,4.63],[s,2.3]],-.45,.012,8750464,.072),a.plate([[s*3.44,-1.1],[s*4.26,-.19],[s*4.26,3.85],[s*3.44,3.41]],.013,.026,10370337),a.tube(s*7.74,-.224,3,.188,4.24,3290168,8),a.barrel(s*1.82,.142,[[-3.63,.366],[-1.32,.814],[1.6,.903],[2.1,.866],[4.57,.744]],(c,u)=>c===1?11644840:u%2?4276809:2698289,10,!0),a.beam([s*1.76,.21,1.82],[s*3.24,2.634,4.58],.137,6645353,1.36),o.tube(s*1.82,.14,4.602,.524,.154,se(6867967,9),10),o.box(7.74*s,-.22,5.11,.192,.148,.13,se(16071697,8)),a.tube(s*1.82,.142,3.88,.836,.42,4869976,10),a.tube(s*1.82,.142,4.38,.796,.28,1448222,10),a.tube(s*3.672,.073,1.77,.164,3.63,7632250,7);return a.mesh(e,t.hull,!1),o.mesh(e,t.lights,!1),e}function S3(t,e){const a=ie(1131),o=[];for(let l=0;l<13;l++){const h=new Re,d=new te(6),b=new te;t.add(h);const v=l<5?260:920;h.position.set(a(-.68,.68)*v,a(-.2,.26)*v,-v*a(.51,2.2));for(let x=0;x<29;x++){const M=a(-.56,.56)*v,k=a(-.45,.45)*v,z=a(-.57,.7)*v;let S=(.075+.88*a()**4)*v*.0035;x===0&&(S*=3);const T=se(a()<.3?10260345:5328460,a(.44,1.26)),R=[a(0,6),a(0,6),a(0,6)];d.box(M,k,z,S*1.71,S*.43,S,T,R),x%4===0&&d.box(M+S*.56,k,z,S*.37,S*2.03,S*.32,3355190,R),x%10===0&&b.box(M,k,z,S*.21,S*.31,S*1.46,se(16766364,1.13),R)}d.mesh(h,e.rail,!1),b.mesh(h,e.lights,!1),o.push(h)}const s=new P0,c=[];for(let l=0;l<1820;l++)c.push(a(-125,125),a(-125,125),a(-125,125));s.setAttribute("position",new Ae(c,3));const u=new we({uniforms:{time:{value:0},intensity:{value:1}},vertexShader:`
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
    }`,depthWrite:!1,transparent:!0,blending:xt}),p=new zn(s,u);p.frustumCulled=!1,t.add(p);const f=new P0,r=new Float32Array(c.length*2);for(let l=0;l<c.length;l+=3){const h=c[l],d=c[l+1],b=c[l+2];r.set([h,d,b,h,d,b],l*2)}f.setAttribute("position",new Ae(r,3));const i=new we({uniforms:{time:u.uniforms.time,velocity:{value:L()}},transparent:!0,blending:xt,depthWrite:!1,vertexShader:`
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
      }`}),n=new Xr(f,i);return n.frustumCulled=!1,t.add(n),(l,h,d)=>{n.visible=!!d&&h>16,n.visible&&i.uniforms.velocity.value.copy(d);for(let b=0;b<o.length;b++){const v=l*(.006+74e-5*b);o[b].rotation.set(-v*.416,v*(b%2?1:-1),v*.28)}u.uniforms.time.value=l,u.uniforms.intensity.value=.62+Math.min(.63,h*.0039)}}function A3(t,e,a){const o=z3(e),s=S3(t,e),c=[],u=[{points:[[-131,53,-376],[-51,92,-483],[388,184,-907],[949,-90,-1589],[1812,-375,-2807],[1779,395,-3815],[102,439,-4357],[-91,-164,-2148],[-99,-83,-959]],speed:73,count:4,offset:.029,scale:1.32},{points:[[433,-31,-724],[176,26,-528],[-53,99,-841],[-123,32,-1653],[559,-207,-2495],[1542,286,-1673],[945,69,-857]],speed:58,count:3,offset:.051,scale:1.27},{points:[[-120,68,480],[13,34,45],[58,29,-245],[143,13,-580],[146,-270,-1483],[522,-621,-1027],[444,-172,580]],speed:101,count:3,offset:.985,scale:.94},{points:[[663,316,-2368],[-242,611,-2491],[-822,928,-1211],[144,572,100],[573,263,-654]],speed:93,count:5,offset:.01,scale:1.33},{points:[[-92,-56,-314],[-38,24,-796],[240,321,-2835],[2658,1285,-3561],[1825,280,1259],[-435,-258,842]],speed:126,count:3,offset:.225,scale:1.03}];for(const{points:z,speed:S,count:T,offset:R,scale:w}of u){const m=new Mo(z.map(g=>L(...g)),!0);m.arcLengthDivisions=640;const y=m.getLength();for(let g=0;g<T;g++){const A=new Rl;A.scale.setScalar(w),A.isTraffic=!0,a.push(A);const C=Math.ceil(g/2),D=C*(g%2?-1:1);c.push({obj:A,curve:m,length:y,speed:S,offset:R-C*33/y,side:D})}}const p=c.length,f=o.children.map(({material:z,geometry:S})=>{const T=new v1(S,z,p);return T.instanceMatrix.setUsage(ot),T.frustumCulled=!1,t.add(T),T}),r=new Ae(new Float32Array(p*6),3);r.setUsage(ot);const i=new P0;i.setAttribute("position",r);const n=new zn(i,new we({transparent:!0,depthWrite:!1,blending:xt,vertexShader:`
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
    `}));n.frustumCulled=!1,t.add(n);const l=L(),h=L(),d=L(),b=L(),v=L(),x=L(0,1,0),M=L(),k=new De;return(z,S,T)=>{let R=0;for(const w of c){const m=(1+w.offset+z*w.speed/w.length)%1;w.curve.getPointAt(m,h),w.curve.getTangentAt(m,d),w.curve.getTangentAt((m+.012)%1,v),b.crossVectors(d,x).normalize(),w.obj.position.copy(h).addScaledVector(b,w.side*29),w.obj.position.y+=w.side*8,k.lookAt(M,d,x),w.obj.quaternion.setFromRotationMatrix(k),w.obj.rotateZ(-.285-v.dot(b)*1.28+.078*w.side),w.obj.updateMatrix();for(const y of f)y.setMatrixAt(R,w.obj.matrix);for(let y=0;y<2;y++)l.set(y?1.82:-1.82,.14,4.828).applyMatrix4(w.obj.matrix),r.setXYZ(2*R+y,l.x,l.y,l.z);R++}for(const w of f)w.instanceMatrix.needsUpdate=!0;r.needsUpdate=!0,s(z,S,T)}}function T3(t){const e=t.getContext(),a=e.getExtension("WEBGL_debug_renderer_info"),o=a?e.getParameter(a.UNMASKED_RENDERER_WEBGL):"",s=/swiftshader|llvmpipe|software/i.test(o),c=matchMedia("(pointer:coarse)").matches,u=s?72e4:c?154e4:372e4,p=Math.min(t.capabilities.maxTextureSize,s?1536:c?2048:4096),f=s?0:Math.min(t.capabilities.maxSamples,c?2:4);return{budget:u,shadowSize:p,samples:f}}function R3(t,e,a,o){let s=1,c=0,u=0,p=0,f=0,r=1;function i(){const n=Math.max(1,innerWidth),l=Math.max(1,innerHeight),h=Math.min(devicePixelRatio,Math.sqrt(o.budget/(n*l)))*s;t.aspect=n/l,t.updateProjectionMatrix();const d=n*l*h*h>264e4?Math.min(2,o.samples):o.samples;e.resize(n*h,l*h,s<.7?0:d),a.setDensity(l*h),r=1.5}return window.addEventListener("resize",i),i(),n=>{if((r-=n)>0||n===0||document.hidden||(u+=n,c++,u<1.4))return;const l=c/u;c=0,u=0,p=l<48?p+1:0,f=l>58?f+1:0,p>=2&&s>.56?(s=Math.max(.56,s*(l<30?.72:.86)),i(),p=0):f>=6&&s<1&&(s=Math.min(1,s+.07),i(),f=0)}}const Vn=Math.sqrt(27)/2,ps=.083;let ln=ps/Vn;for(let t=0;t<8;t++)ln=ps/(Vn*Math.sqrt(1-ln));const Q0=768,Pt=256,I1=256,$t=Math.PI/(Pt*2);function C3(t,e){let a=ln;const o=Math.max(t,1e-5)*Vn;let s=Math.sqrt(1/(o*o)-a*a*(1-a)),c=0;const u=4*Pt;let p=0;for(;p<Pt*12;p++){p<=u&&e&&!(p&1)&&(e[p/2]=a);const f=a*(1.5*a-1),r=3*a-1,i=s*r,n=3*s*s+r*f,l=a;if(a+=$t*(s+$t*(f*.5+$t*(i/6+$t*n/24))),s+=$t*(f+$t*(i*.5+$t*(n/6+$t*(9*s*f+r*i)/24))),a>=1||a<=0){a<=0&&(c=$t*(p+l/(l-a)));break}}return e&&p<u&&e.fill(c?0:1,(p>>1)+1),c}function P3(){const t=new Uint16Array(4*Q0*(Pt+2)),e=Jr.toHalfFloat,a=new Float64Array(2*Pt+1),o=new Float64Array(Q0),s=new Float64Array(Q0);for(let p=0;p<Q0;p++){const f=p-I1,r=1+(f<0?-((f/I1)**2):5*(f/(Q0-1-I1))**2),i=C3(r,a);o[p]=Math.asin(r*ps),s[p]=i?Math.PI-i:-10;const n=e(i?Math.sin(i):0),l=e(i?-Math.cos(i):0);for(let h=0;h<=Pt;h++){const d=4*(h*Q0+p);t[d]=e(a[h]),t[d+1]=e(a[h+Pt]),t[d+2]=n,t[d+3]=l}}let c=I1+1;for(let p=0;p<Q0;p++){const f=.56*p/(Q0-1);for(;c<Q0-1&&s[c]<f;)c++;const r=ne.clamp((f-s[c-1])/(s[c]-s[c-1]),0,1),i=ne.lerp(o[c-1],o[c],r);t[4*((Pt+1)*Q0+p)]=e(ne.lerp(i,f,ne.smoothstep(f,.245,.514)))}const u=new Yo(t,Q0,Pt+2,bn,Jo);return u.minFilter=u.magFilter=aa,u.needsUpdate=!0,u}const ki=`
uniform sampler2D rayPaths;
const float shadowAngle=${ps};
const float rays=${Q0}.;
const float entries=${Pt}.;
const float criticalIndex=${I1}.;
`,D3=`
${ki}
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
}`,zr=L(.442,.503,-1).normalize(),Is=.044,Fa=L(-.048,.325,-1).normalize(),zi=674e4,E3=Fa.clone().multiplyScalar(zi/.111).sub(xn),q3=L(0,1,0).projectOnPlane(Fa).normalize().applyAxisAngle(Fa,.27).multiplyScalar(Math.sqrt(1-.249**2)).addScaledVector(Fa,.249),Sr=L(4520688,624381,-12393461),Ar=85600,j3=`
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
`,Tr=`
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
`;function L3(t,e,a,o,s){const c=new Yo(new Uint8Array(s),4096,1,bn);c.generateMipmaps=!0,c.minFilter=oa,c.magFilter=aa,c.needsUpdate=!0;const u={rayPaths:{value:null},singularity:{value:new He},polar:{value:new He(0,1,0)},ringProfile:{value:c},giantCenter:{value:E3},giantRadius:{value:zi},ringPole:{value:q3}};o.wrapS=e.wrapS=a.wrapS=w1;const p=new P0;p.setAttribute("position",new Ae([-1,-1,0,3,-1,0,-1,3,0],3));const f=new we({uniforms:{...t.params,giant:{value:o},lunar:{value:e},relief:{value:a},satellite:{value:zr},minorCenter:{value:Sr},minorRadius:{value:Ar},lunarRadius:{value:Is},...u,sun:{value:_0},planet:{value:fl},limb:{value:cl}},depthWrite:!1,vertexShader:`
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
    ${eo}
    uniform vec3 sun,planet;
    uniform float limb;
    varying vec3 ray;
    ${Tr}
    ${j3}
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
    ${D3}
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
    }`}),r=new Ve(p,f);r.frustumCulled=!1,r.renderOrder=999;const i=ie(1358),n=[],l=[],h=[];for(let M=0;M<44e3;M++){const k=i(0,Z),z=i(-1,1),S=Math.sqrt(1-z*z),T=S*Math.cos(k),R=S*Math.sin(k),w=new He(T,z,R);if(w.dot(zr)>Math.sqrt(1-Is*Is))continue;const m=Math.pow(i(),12),y=(.008+i(.005,.053)+.46*m*m)*Math.min(1,3*(1-w.dot(_0)));n.push(T,z,R),l.push(y*i(.61,1),y*.89,y*i(.76,1.4)),h.push(i(.45,1.1)+m*1.32)}const d=new P0;d.setAttribute("position",new Ae(n,3)),d.setAttribute("color",new Ae(l,3)),d.setAttribute("size",new Ae(h,1));const b=new we({vertexColors:!0,transparent:!0,blending:xt,depthWrite:!1,uniforms:{...t.params,scale:{value:1},...u,minorCenter:{value:Sr},minorRadius:{value:Ar}},vertexShader:`
    ${Tr}
    ${ki}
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
    void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(tint*exp(-dot(q,q)*13.),1.);}`}),v=new zn(d,b);v.frustumCulled=!1,r.add(v);let x=1;return v.onBeforeRender=(M,k,z)=>{b.uniforms.scale.value=z.fov<0?.25:x},r.gravity=M=>{const k=u.singularity.value;M?(u.rayPaths.value??=P3(),k.set(.414,-.065,-1).normalize().applyQuaternion(M),u.polar.value.set(0,1,0).applyQuaternion(M)):k.setScalar(0)},r.setDensity=M=>{x=Math.min(1.9,M/960)},r}const F3=`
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
}`,V3=`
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
}`;function U3(t,e,a,o,s,c,u){const p=Array.from({length:2},()=>new g0(1,1,{type:u,depthBuffer:!1})),f=c.uniforms,r=t(F3,{depth:s.depthTexture,img:s.texture,clipAB:f.clipAB.value,logRange:f.logRange.value,px:f.px.value,focus:1,scale:0}),i=t(V3,{field:p[0].texture,aspect:new m0,feather:0});return f.apertureImage={value:null},f.defocus={value:0},function(l,h){const d=h>.001&&l>.12;if(f.defocus.value=d?1:0,!d)return;const b=s.height,v=s.width/b,x=.012/f.slope.value.y,M=.026,k=h*.009*x/(.024*Math.max(.08,l-x)*M),z=Math.min(656,Math.max(1,b>>1)),S=Math.max(1,Math.round(z*v));for(const T of p)T.setSize(S,z);r.uniforms.img.value=f.img.value,r.uniforms.focus.value=l,r.uniforms.scale.value=k,i.uniforms.aspect.value.set(M/v,M),i.uniforms.feather.value=1/(z*M),a.material=r,e.setRenderTarget(p[0]),e.render(a,o),a.material=i,e.setRenderTarget(p[1]),e.render(a,o),f.apertureImage.value=p[1].texture}}function I3(){const t=document.createElement("canvas"),e=1536,a=1024;t.width=e,t.height=a;const o=t.getContext("2d"),s=ie(4851);o.fillStyle="black",o.fillRect(0,0,e,a);for(let u=0;u<6700;u++){const p=s(0,e),f=s(0,a);o.strokeStyle="rgba(255,255,255,"+s(.04,.39)+")",o.lineWidth=s(.2,1.12),o.beginPath();const r=s(1,4);o.ellipse(p,f,r*.37,r,s(0,6),0,s(.5,5)),o.stroke()}for(let u=0;u<1520;u++){const p=s(0,e),f=s(0,a),r=s(0,6),i=s(4,41);o.strokeStyle="rgba(255,255,255,"+s(.016,.125)+")",o.lineWidth=s(.17,.94),o.beginPath(),o.moveTo(p,f),o.lineTo(p+i*Math.sin(r),f+i*Math.cos(r)),o.stroke()}const c=new ns(t);return c.wrapS=c.wrapT=w1,c}const Rr=`
varying vec2 st;
void main(){st=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,_3=`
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
}`,N3=`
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
}`,B3=`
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
}`;function O3(t,e,a,o){const c=t.extensions.has("EXT_color_buffer_float")?Jo:is,u=new g0(1,1,{type:c,depthBuffer:!1}),p=new g0(1,1,{type:c,depthBuffer:!1});let f=!1;const r=new g0(1,1,{type:c,samples:4,depthTexture:new ei(1,1,a?gn:ti)}),i=Array.from({length:6},()=>new g0(1,1,{type:c,depthBuffer:!1})),n=new P0;n.setAttribute("position",new Ae([-1,-1,0,3,-1,0,-1,3,0],3));const l=new na;function h(F,E){const U={};for(const[B,K]of Object.entries(E))U[B]={value:K};return new we({uniforms:U,vertexShader:Rr,fragmentShader:F,depthTest:!1,depthWrite:!1})}const d=h(_3,{img:null,weather:u.texture,lensDepth:r.depthTexture,ground:0,nearThreshold:a?(e.near*e.far/90-e.near)/(e.far-e.near):Math.log2(91)/Math.log2(e.far+1),first:0,px:new m0}),b=[0,1].map(()=>new g0(1,1,{type:c,depthBuffer:!1})),v=h(N3,{radiance:r.texture,cover:u.texture,slope:new m0,sunCenter:new He,reduced:i.at(-1).texture,history:b[0].texture,delta:-1,heightM:0});let x=0;const M=h(B3,{clouds:u.texture,heightM:0,heat:0,throughGlass:0,iris:b[0].texture,img:r.texture,depth:r.depthTexture,px:new m0,source:new He,previous:new De,slope:new m0,shutter:0,cabin:0,head:new m0,glass:I3(),clipAB:new m0(e.near*e.far/(e.far-e.near),e.near/(e.far-e.near)),logRange:Math.log2(e.far+1),time:0,exposure:1.034,engagement:0});i.forEach((F,E)=>M.uniforms["b"+E]={value:F.texture});const k=ui(o,r.depthTexture,Rr,M.uniforms.logRange,M.uniforms.clipAB),z=new g0(1,1,{depthBuffer:!1,format:ta,minFilter:b1,magFilter:b1}),S=h(`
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
    }`,{depth:r.depthTexture,cutoff:a?M.uniforms.clipAB.value.x/84-M.uniforms.clipAB.value.y:Math.log2(85)/M.uniforms.logRange.value});k.defines.NEAR_MASK=1,k.uniforms.openTiles={value:z.texture},k.uniforms.useMask={value:!1};const T=h(`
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
    }`,{air:p.texture,dense:0,packedRows:1,depth:r.depthTexture,clipAB:M.uniforms.clipAB.value,logRange:M.uniforms.logRange.value}),R=new Ve(n,M);R.frustumCulled=!1;const w=U3(h,t,R,l,r,M,c),m=new g0(1,1,{type:c,depthBuffer:!1}),y=h(`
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
    }`,{radiance:r.texture,depth:r.depthTexture,weather:u.texture,cutoff:d.uniforms.nearThreshold.value}),g=new Yo(new Uint8Array(4),1,1);g.needsUpdate=!0;let A,C;function D(F){A=F;const E=F.material;E.uniforms.pitting.value=M.uniforms.glass.value,C=new we({defines:{...E.defines,REFRACT:1},uniforms:{...E.uniforms,background:{value:r.texture},backDepth:{value:r.depthTexture},weatherLayer:{value:u.texture},pixel:M.uniforms.px,frustum:M.uniforms.slope,logRange:M.uniforms.logRange,clipAB:M.uniforms.clipAB},vertexShader:E.vertexShader,fragmentShader:E.fragmentShader,vertexColors:!0,depthTest:!1,depthWrite:!1})}t.autoClear=!1;function q(F,E,U=4){F=Math.round(F),E=Math.round(E),r.samples!==U&&(r.dispose(),r.samples=U),t.setSize(F,E,!1),r.setSize(F,E),z.setSize(Math.ceil(F/4),Math.ceil(E/4)),f=F*E>=1228800;const B=Math.min(.753,Math.sqrt(518400/(F*E))),K=f?Math.max(2,2*Math.round(.5*F*B)):Math.max(1,Math.floor(F*B)),O=Math.max(1,Math.floor(E*B));u.setSize(K,O),p.setSize(f?K:1,f?O:1),k.uniforms.screenHeight.value=O;const G=f?2:1;k.uniforms.guard.value.set(Math.ceil(G*F/K+Math.max(2.29,1.18*F/E)+.5),Math.ceil(G*E/O+Math.max(1.18,2.29*E/F)+.5)),M.uniforms.px.value.set(1/F,1/E);for(const W of i)F=Math.max(1,F>>1),E=Math.max(1,E>>1),W.setSize(F,E)}const I=new De,V=new He,j=new De,_=new He;let N=-1;function P(F,E,U,B,K,O=0,G=0){const W=M.uniforms;W.cabin.value=ne.smoothstep(U,.94,1),W.head.value.set(B.yaw*.5,B.pitch*.5);const Q=E-N;W.shutter.value=Q>0&&Q<.065?Math.min(.79,.0048/Q):0,N=E,_.setScalar(0),K&&_.copy(K),_.sub(V),V.setScalar(0),K&&V.copy(K),_.lengthSq()>24e4&&(W.shutter.value=0),j.makeTranslation(_).multiply(e.matrixWorld),W.previous.value.multiplyMatrices(I,j),W.slope.value.set(1/e.projectionMatrix.elements[0],1/e.projectionMatrix.elements[5]),I.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);const $=!!A&&A.parent.visible&&A.parent.parent.visible&&e.fov<24&&U<.5;$&&(A.visible=!1),t.setRenderTarget(r),t.clear(),t.render(F,e),$&&(A.visible=!0),W.heat.value=o.heating.value,W.engagement.value=o.engagement.value,W.exposure.value=1.034*2**o.exposure.value,W.heightM.value=o.altitude.value;const J=U>.75&&f;k.uniforms.useMask.value=J,J&&(t.setRenderTarget(z),R.material=S,t.render(R,l)),R.material=k,k.uniforms.basis.value.setFromMatrix4(e.matrixWorld),k.uniforms.slope.value.copy(W.slope.value),k.uniforms.from.value.subVectors(e.position,o.terrainBase.value);const oe=f&&W.heightM.value<26300,be=ne.smoothstep(W.heightM.value,19700,26300),H=oe&&be===0;if(k.uniforms.detailBudget.value=oe?1-be:0,k.uniforms.pixelStep.value=H?1/u.width:0,oe&&(p.viewport.z=H?u.width/2:u.width,T.uniforms.packedRows.value=Number(H),T.uniforms.dense.value=be),t.setRenderTarget(oe?p:u),t.render(R,l),oe&&(R.material=T,t.setRenderTarget(u),t.render(R,l)),$){m.setSize(r.width,r.height),t.setRenderTarget(m),R.material=y,t.render(R,l);const Ee=A.material;A.material=C,t.render(A,e),A.material=Ee}W.throughGlass.value=Number($);const X=$?m:r;W.img.value=v.uniforms.radiance.value=X.texture,W.clouds.value=d.uniforms.weather.value=v.uniforms.cover.value=$?g:u.texture,R.material=d,d.uniforms.ground.value=1-ne.smoothstep(W.heightM.value,4200,19500);let Y=X;for(const Ee of i)t.setRenderTarget(Ee),d.uniforms.img.value=Y.texture,d.uniforms.px.value.set(1/Y.width,1/Y.height),d.uniforms.first.value=Y===X?1:0,d.uniformsNeedUpdate=!0,t.render(R,l),Y=Ee;R.material=v;const ee=v.uniforms,ae=M.uniforms.source.value;ae.copy(_0).transformDirection(e.matrixWorldInverse);const he=-ae.z;ae.applyMatrix4(e.projectionMatrix).multiplyScalar(.5).addScalar(.5),ae.z=he,ee.sunCenter.value.copy(ae),ee.slope.value.copy(W.slope.value),ee.history.value=b[x].texture,ee.heightM.value=W.heightM.value,ee.delta.value=Q>.5?-1:Q,x=1-x,t.setRenderTarget(b[x]),t.render(R,l),W.iris.value=b[x].texture,w(O,G),t.setRenderTarget(null),R.material=M,M.uniforms.time.value=E,t.render(R,l)}return{installPane:D,pits:M.uniforms.glass.value,render:P,resize:q,cut(){N=-1}}}const $3=4e-4,Si=.903,Va=[{name:"Cabin services",x:-.668,z:-3.32,w:622,h:778},{name:"Data and video",x:.668,z:-3.32,w:622,h:778},{name:"Power distribution",x:.668,z:-3.033,w:778,h:622}],es=t=>$3*622/t.w,mo=1024,Y0=mo*2,cn=1053209,Cr=1579035,Ai=2500138,_1=4737352,H3=15387218,Ti=7542572,Ri=9145733,W3=[cn,H3,Ti,7282731],Ci="#e8e6ce",Pi=["2","3","5","7½","10","15","20","25"];function K3(t,e,a,o,s){const{w:c,h:u}=a,p=o%2*mo+16,f=Math.floor(o/2)*mo+16,r=(mo-32)/Math.max(c,u);e.save(),e.translate(p,f),e.scale(r,r),e.textAlign="center",e.textBaseline="middle";const i=(m,y,g,A=9,C=Ci)=>{e.font="500 "+A+"px Arial, Helvetica",e.fillStyle=C,e.fillText(m,y,g)},n=(m,y,g,A,C=1,D="#c8ccbe")=>{e.beginPath(),e.moveTo(m,y),e.lineTo(g,A),e.lineWidth=C,e.strokeStyle=D,e.stroke()},l=(m,y,g,A,C)=>{e.beginPath(),e.roundRect(m,y,g,A,Math.min(C,g/2,A/2))},h=(m,y,g,A)=>{e.beginPath(),e.arc(m,y,g,0,6.2832),e.fillStyle=A,e.fill()},d=(m,y,g,A,C,D,q)=>t.box(m,-y,C,g,A,D,q),b=(m,y,g,A,C,D,q,I,V)=>{t.coat(()=>t.face([L(m,-y-A,C),L(m+g,-y-A,C),L(m+g,-y,C),L(m,-y,C)],16777215,[[D/Y0,1-(q+V)/Y0],[(D+I)/Y0,1-(q+V)/Y0],[(D+I)/Y0,1-q/Y0],[D/Y0,1-q/Y0]]))};function v(m,y,g,A,C,D,q,I=5){const V=m+g/2,j=(_,N)=>[_,g/2-N,-y-A+N,-y-N,(I-N)*2/(g-2*N),V];t.hull([j(D,0),j(C-1.6,0),j(C,1.45)],q)}const x=(m,y,g,A,C,D,q=7)=>{v(m,y,g,A,C,-20,_1,q),e.fillStyle=D,l(m,y,g,A,q),e.fill(),e.strokeStyle="rgba(221,222,207,.23)",e.lineWidth=1.2,e.stroke();const I=1.45;b(m+I,y+I,g-I*2,A-I*2,C+.17,p+(m+I)*r,f+(y+I)*r,(g-I*2)*r,(A-I*2)*r)};function M(m,y,g,A,C=9){const D=m.length*C*.323+6;if(i(m,y,g,C),!(D>A*.5))for(const q of[-1,1])n(y+q*D,g,y+q*A/2,g),n(y+q*A/2,g,y+q*A/2,g+5)}function k(m,y,g=0,A=5){h(m,y,A+1,"#12161c"),t.barrel(m,-y,[[g,A],[g+1.6,A*.94],[g+2.2,A*.71]],se(Ri,s(.45,1.22)),9,!0);const C=s(-1,1);for(const D of[C,C+1.571])t.box(m,-y,g+2.31,A*1.27,A*.32,.54,Cr,[0,0,D])}function z(m,y,g=0,A=15){h(m,y,A+2.2,"#0a0c10");for(const C of[-1,1])h(m,y+C*(A+3),A*.214,"#0d1015");t.barrel(m,-y,[[g-.12,A],[g+1.09,A],[g+2.12,A*.924]],se(10131852,s(.71,1.11)),16,!0),s()<.11&&t.box(m,-y,g+2.35,A*1.54,1,.43,_1,[0,0,s(-.58,.33)])}function S(m,y,g,A,C=8921911){v(m-A*1.8,y-A*1.45,A*3.6,A*2.9,g+31,g+24,C,4);for(const D of[-1,1])d(m,y+D*1.34*A,A*3.61,3.6,g+13,25,C);t.barrel(m,-y,[[g+30.8,A*.64],[g+32,A*.58],[g+32.5,A*.44]],Ai,12,!0),d(m,y,A*.73,2,g+32.8,.71,cn),d(m,y-A*1.34,A*3.54,1.13,g+31.2,.6,13926787)}function T(m,y,g=0,A=5,C=16,D=0,q=0){const I=g<0?2:g===4?30:C;if(m+=(c*.5-m)*I*es(a)/.356,y+=(u*.5-y)*I*es(a)/.356,g===-1)return z(m,y,q,C*.951);if(g===-2){h(m,y,C+3,"#30151a"),t.barrel(m,-y,[[q,C*1.22],[q+2,C*1.14],[q+2.1,C*.78]],Ti,20),h(m,y,C,"#43403c"),n(m-C,y,m+C,y),n(m,y-C,m,y+C);return}const V=g===4;V&&(g=0);const j=se(W3[g],s(.74,1.18)),_=C/16,N=e.createRadialGradient(m,y,8*_,m+2,y+2,29*_);N.addColorStop(0,"#06070b"),N.addColorStop(1,"rgba(0,0,0,0)"),h(m+2,y+2,29*_,N),t.at(m,-y,q,[0,0,0],()=>{t.m.scale(L(_,_,_));const P=se(4934473,s(.47,.94));D&&(t.hull([[0,19,-19,19,.24],[2.47,19,-19,19,.24],[3.82,18.14,-18,18,.29]],P),t.box(0,17.55,4.05,28.1,1.27,.97,_1));const F=se(6644835,s(.31,.91));t.barrel(0,0,[[0,17.41],[4.17,17.7],[5.39,16],[7.14,14.71]],B=>B===1?F:Cr,14),t.barrel(0,0,[[6.9,14.6],[13,14.25],[15.64,13.6],[16.36,9.45],[14.62,7.88]],j,16);const E=V?27:16.18;t.barrel(0,0,[[13.88,6.67],[E,6.86]],cn,12,!0);const U=Math.max(0,Pi.indexOf(String(A)));if(b(-5.26,-5.26,10.52,10.52,E+.23,mo+U*92+8,mo+35,79,79),D){const B=D<0?-1:1,K=D===2?[-1,1]:[B];for(const O of K){const G=20*O;t.hose([[G,-18,0],[G,-17,21],[G,-12,24],[G,14,24],[G,18,20],[G,18,0]],3.57,P,8,8),t.box(G,0,10.38,5.8,35,19,_1)}}}),V&&S(m,y,q,C)}const R=(m,y,g)=>n(m,g,y,g,1.1,"#a3a697");function w(){e.fillStyle="rgba(196,186,160,.42)";for(let m=0;m<834;m++)e.fillRect(s(2,c-2),s(1,u-2),s(.16,1.69),s(.22,1.08));e.restore()}return{text:i,line:n,disk:h,rect:d,slab:v,plate:x,screw:k,plug:z,breaker:T,label:M,wire:R,finish:w}}function G3(t){const{text:e,plate:a,line:o,wire:s,screw:c,label:u,breaker:p,rect:f}=t;a(-1,-2,625,782,-6,"#b7b8ae");const r=[134,221,308,422,509,599,704],i=[["SRC","TK A","H₂O","DUMP","PUMP","VENT"],["H₂O","INLET","VENT","VALVE","WASH","HEAT"],["LOOP A","LOOP B","MAIN","AUX","SUMP","RCS"],["VENT","PORT","FLUID","PUMP","STBD","CAB"],["MAP","SEAT","PORT","RIGHT","FLOOD","AIR"],["DECK","BUNK","CABIN","AIRLOCK","FAN","SW 2"],["OXY","TANK","MODULE","RES","H₂O","MON"]],n=[[0,0,1,0,-1,1],[2,0,1,1,1,1],[1,1,0,1,1,-1],[-1,4,2,2,2,-2],[1,0,0,0,-1,2],[0,1,1,1,0,0],[-1,-1,0,0,0,0]],l=[[-1,-1,1],[1,1,1],[1,-1,-1],[3,3,-1],[-1,-1,3],[1,4,3],[0,0,0]],h=[[0,0,1],[-1,-1,-1],[1,1,-1],[4,-1,4],[1,1,1],[1,1,1],[0,0,0]];for(let d=-1;d<=1;d++){const b=d*304,v=Math.max(0,168+b),x=Math.min(622,468+b),M=d===0?"#3c4152":"#404454";a(v,54,x-v,303,0,M,11),a(v,361,x-v,399,0,M,11),d||(u("MAIN  B",317,79,264,11),u("WATER   SUPPLY",296,91,161,8),u("EXTERNAL  HEATERS",307,259,244,8),u("CABIN  SERVICES",327,374,237,8),u("INSTRUMENT  LIGHTS",334,468,226,8),u("ESS  2  CA",319,642,263,10),s(183,457,631));for(let k=0;k<7;k++){const z=r[k];for(let S=0;S<6;S++){const T=196+S*48.65+b;if(T<11||T>614)continue;const R=(d<0?l[k][S-3]:d>0?h[k][S]:n[k][S])??0,w=R<0?0:(S+k)%3===1?2:(k+S)%2?-1:0;p(T,z,R,[3,5,3,5,10,20][(k+S)%6],14.05,w),R>=0&&(e(i[k][S],T,z-32,8.2),e(["1 / 2","VLV","PRI","2 / 3","AUX","HTR"][S],T,z-23,7,"#dbd8c6")),S===2&&R>0&&o(T-19,z-21,T-19,z-1)}}for(const k of[196,363,442])k+b>8&&k+b<615&&c(k+b,78,.1,5.72)}for(const d of[101,456]){f(d,47,26,95,9,15,1447462),f(d,40,32,12,14,9,5658728),f(d-37,743,32,77,8,18,2168882);for(let b=0;b<5;b++)f(d-37+(b-2)*5.3,743,1.74,74,17.8,1.8,3155780)}e("S6B",321,742,14)}function Q3(t){const{plate:e,label:a,text:o,line:s,screw:c,rect:u,breaker:p}=t;e(-1,-1,624,780,-6,"#565b5d"),a("MAIN   B",299,21,333,12);const f=[121,221,335,436,546,647],r=[[0,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,-1],[1,1,2,-2,-1,-1],[1,1,1,1,1,2],[0,-1,-1,1,1,1],[0,0,0,-1,-1,-1]],i=[["AUDIO","DECK","SPKR","SET","TALK","MAIN"],["INT","MIC","CONTROL","BUS","NAV","AUX"],["ELEC","ANT","CABLE","FEED","TRIM","LINK"],["CAM A","HEAT","CAM B","CTRL","MON 2","CCTV"],["FLOOD","LIGHT","AUX","CAM R","CAM L","SYNC"],["RIGHT","AUDIO","AUD CTR","NET","RES","TEST"]];for(const n of[-354,0,354]){const l=Math.max(0,126+n),h=Math.min(622,476+n);for(let d=0;d<3;d++){const b=36+218*d;e(l,b,h-l,216,1,d===2?"#525753":"#484e4f",13),u((l+h)/2,b+3,h-l-11,4.1,5.1,8.4,Ai);for(const v of[l+4,h-4])u(v,b+108,7,198,6.1,9.8,3684923);for(const v of[l+16,h-16])c(v,b+12,1,4.3)}for(let d=0;d<6;d++){const b=f[d];for(let v=0;v<6;v++){const x=162+55.15*v+n;if(x<9||x>611)continue;const M=n<0?[[-1,-1],[-1,0],[-1,-1],[1,1],[1,1],[2,2]]:[[0,0,0],[0,0,0],[0,0,0],[1,1,1],[0,0,0],[0,0,0]],k=n?M[d][n<0?v-4:v]??-1:r[d][v];p(x,b,k,[3,5,10,"7½",3,5][v],15.93,(d+v)%4===0?1:-1,1),k>=0&&(o(i[d][v],x,b-38,9.4),o(["PANEL","HTR","P / T","UNIT","CH 1","AUX"][v],x,b-27,8.5))}}}a("KU",217,278,151,11),a("TV",314,372,314,11),a("ESS   2CA",294,577,298,10);for(const n of[167,596])c(326,n,1,6);s(159,723,450,723),o("R14",335,737,17);for(const n of[52,294,547])c(n,737,-5,8)}function X3(t){const{plate:e,rect:a,breaker:o,label:s,line:c,text:u,screw:p}=t;e(-1,-1,780,625,-9,"#939799"),e(0,0,113,551,-3,"#343a3b"),e(661,0,117,551,-3,"#3c4243"),e(124,-1,528,557,-2,"#393e40",13),e(155,10,464,511,0,"#383d3e",11),e(125,562,520,121,-1,"#616768");const f=["FLIGHT  PROCESSORS","POWER  AND  ANNUNCIATORS","CABIN  PRESSURE","STEERING  AND  INSTRUMENTS"],r=[["FLT 3","DATA","BAY 1","BAY 2","ALT","PUMP","PRESS","CONTR","TIMER","SYNC","VOL"],["TACAN","HEAT","TEMP","FIRE","VOLT","RIGHT","CAB","FWD","AFT","LAMP","AUX"],["RAD 1","RAD 2","NOSE","CABIN","SUPPLY","OXY","VALVE","INLET","ECS","FAN","VENT"],["ALT","MLS","ADC","STAR","ACCEL","LEFT","RIGHT","LIGHT","DIM","CH 2","NAV"]];for(let i=0;i<4;i++){const n=[177,254,329,395][i];s(f[i],378,n-48,387,8),u("BCDE"[i],150,n,10),a(385,n+2,425,39,1.42,2.48,3487801);for(let l=0;l<11;l++){const h=194+38.1*l,d=l===10||l===8&&i===2||l===5&&i===3?-1:(i===1||i===3)&&l<2?3:0;o(h,n-(l-5)*.55,d,(i+l)%2?3:5,12.56,l%3===0?-1:1,3),d>=0&&(u(r[i][l],h,n-32,7.2),u(["A1","B2","AC","2 / 3","FWD","AUX"][l%6],h,n-24,7))}}for(const i of[82,476]){const n=i===82?5:8;for(let l=0;l<n;l++){const h=191+l*40;o(h,i,l===2||l===5?4:0,10,13,2,1),l!==2&&l!==5&&a(h,i,16,4,18,3,Ri),u(["PUMP","H2O","NAV","CTRL","TRIM","GEN","DATA","AUX"][l],h,i-29,8.1)}}for(const i of[-1,1]){const n=388+i*290;for(const l of[91,450]){a(n,l,31,59,3,11,5527128);for(const h of[-1,1])p(n,l+h*12,8.58,5)}for(let l=0;l<5;l++)o(i<0?13:755,103+l*73,i<0?-1:0,3,12,1,-3);for(const l of[36,165,298,433,513])p(388+i*249,l,-1,5)}for(const i of[-1,1]){const n=388+i*143;a(n,532,80,36,3,9,_1);for(const l of[-1,1])p(n+l*13,532,7.55,6);p(n,22,.2,5)}c(167,117,167,416),c(167,416,602,416),c(602,416,602,117),u("015",392,544,14)}function Y3(t,e){const a=[],o=ie(937927),s=new te(214,74193),c=Vt(Y0,Y0,p=>{p.fillStyle="#0a0b12",p.fillRect(0,0,Y0,Y0),p.textAlign="center",p.textBaseline="middle";for(const[f,r]of Pi.entries())p.fillStyle=Ci,p.font="bold 48px Arial",p.fillText(r,mo+47+92*f,mo+76);for(const[f,r]of Va.entries()){const i=s.idx.length,n=s.p.length;s.at(r.x,Si,r.z,[-Math.PI/2,0,0],()=>{const h=es(r);s.m.scale(L(h,h,h)),s.at(-r.w/2,r.h/2,0,[0,0,0],()=>{const d=K3(s,p,r,f,o);[G3,Q3,X3][f](d),d.finish()})});const l=new Qr().setFromArray(s.p.slice(n));a.push({start:i,end:s.idx.length,bounds:l})}});e.inserts.uniforms&&(e.inserts.uniforms.legend={value:c});const u=s.mesh(t,e.inserts);return u.userData.slices=a,u}const go=L(0,.647,-3.602);function Di(t){return-.184*t.x}function Ei(t){return .084*t.z+.072*t.y}const _s=2500651,N1=8750465,c1=1381655,fn=4736060;function Z3(t,e){const a=new te(.128,95142);a.at(0,0,0,[-Math.PI/2,0,0],()=>{a.barrel(0,0,[[0,.023],[.048,.025],[.051,.034],[.056,.033],[.076,.028],[.087,.034],[.096,.035],[.103,.029],[.146,.025],[.181,.026],[.196,.031],[.223,.021]],_s,30,!0);for(const[s,c,u,p]of[[.043,.028,.009,N1],[.054,.034,.007,c1],[.068,.031,.006,N1],[.081,.036,.007,fn]])a.barrel(0,0,[[s,c-.003],[s+.002,c],[s+u,c],[s+u+.001,c-.002]],p,32);for(let s=0;s<24;s++){let c=Z*s/24;a.tube(.033*Math.cos(c),.033*Math.sin(c),.055,.00141,.004,c1,5)}}),a.at(0,.0124,0,[0,0,-.048],()=>{a.fair([[-.038,.021,.186,.22],[-.03,.033,.183,.23],[-.014,.041,.177,.234],[.018,.042,.178,.233],[.027,.04,.18,.231],[.031,.037,.18,.227]],_s,.788,24),a.fair([[.026,.039,.18,.229],[.032,.039,.18,.23],[.0336,.037,.181,.228]],3487545,.65,24);for(const s of[-1,1])for(const c of[-1,1])a.tube(s*.031,.205+.017*c,.034,.0023,.002,N1,10),a.tube(s*.031,.205+.017*c,.035,.001,6e-4,_s,6);a.at(-.004,.223,.03,[-.377,.31,.194],()=>{a.barrel(0,0,[[0,.014],[.006,.015],[.008,.013],[.013,.009],[.014,.008]],fn,24,!0),a.barrel(0,0,[[.011,.009],[.018,.007],[.023,.009],[.028,.01],[.03,.0098],[.03,.008],[.026,.0072]],c1,24),a.tube(0,0,.025,.0072,.002,1053203,22);for(let s=0;s<16;s++){const c=s*Z/16;a.tube(.0096*Math.cos(c),.0096*Math.sin(c),.027,63e-5,.004,3882305,5)}});for(const[s,c,u,p]of[[-.021,.195,1655103,.009],[.018,.199,14969903,.011],[-.002,.199,c1,.0063]]){a.tube(s,c,.034,p+.0026,.004,N1,12),a.barrel(s,c,[[.035,p+.001],[.039,p+9e-4],[.041,p]],1052948,20,!0),a.barrel(s,c,[[.039,p*.796],[.043,p*.811],[.045,p*.648],[.0455,p*.33]],u,20,!0);for(let f=-2;f<=2;f++)a.box(s,c+p*f*.213,.0455,p*1.05,68e-5,61e-5,u)}for(const s of[-1,1])a.at(.024*s,.219,.031,[-.38,.195*s,.17],()=>{a.tube(0,0,.003,.009,.009,9536356,8),a.tube(0,0,.009,.007,.005,c1,18),a.barrel(0,0,[[.01,.005],[.013,.006],[.018,.0046]],4472891,18,!0),a.box(0,0,.018,.006,.001,6e-4,c1)})});const o=a.mesh(t,e.trim);return o.position.copy(go),o}const Pr=7433576,Dr=4999487,qi=3618616,J3=5723733;function e4(t,e,a){const o=new te(.093,528),s=[[-.016,.143,.026,.038,.009],[-.004,.143,.028,.048,.014],[.008,.142,.027,.052,.021],[.017,.144,.027,.055,.028],[.033,.145,.022,.056,.036],[.045,.146,.023,.056,.037],[.055,.147,.027,.055,.036],[.067,.149,.036,.05,.036],[.079,.151,.04,.045,.033],[.094,.154,.05,.044,.035],[.111,.157,.062,.043,.038],[.124,.158,.07,.038,.036]],c=(f,r,i=0)=>{const[n,l,h,d,b]=s[f],v=r/40*Z,x=Math.cos(v),M=Math.sin(v),k=Math.min(1,Math.max(0,(f-5)*.17)),z=.008*(1-Math.abs(M))*(1+Math.abs(x))-.00298*Math.cos(15*x)*Math.max(0,1-f*.23),S=.00164*Math.sin(9*v+f*.68)*Math.cos(v*.5+f*.41)+43e-5*Math.cos(16*v+f);return L(n-(h-.021)*k*.07-(M*.013+x*.009)*k+z*(f<2?.37:f<5?1:.55),l+x*(d+i+S)-.004*(1-k),h+M*(b+i+S)*(1+.29*k)+.0015*Math.sin(12*x)*Math.max(0,1-f*.12))},u=(f,r,i)=>s.slice(f,r).map((n,l)=>Array.from({length:40},(h,d)=>c(f+l,d,i)));o.surface(u(0,12,0),Pr,!0,!0,-.05),o.coat(()=>o.surface(u(3,9,.00127),qi,!1,!0,.05));for(const f of[3,8]){const r=Array.from({length:43},(i,n)=>c(f,n,.00164).toArray());o.hose(r,87e-5,J3,6,62);for(let i=0;i<37;i++){const n=(i+.5)*40/37;let l=c(f,n,.0021),h=c(f,n+.61,.0021);const d=f===3?.0016:-.0016;l.x+=d,h.x+=d,o.beam(l.toArray(),h.toArray(),44e-5,8880242,44e-5,5)}}for(let f=0;f<4;f++){const r=.101+f*.0235,i=[-.029,-.035,-.0375,-.034][f],n=r+.0011*f,l=[.0097,.0119,.01207,.0113][f],h=[[.034,r+.001,.037,.012,.011],[.012,r-.001,.041,l*1.07,l*1.06],[-.005,n,.039,l*.957,l*.943],[i*.62,n+71e-5,.033,l*.97,l*1.09],[i*.92,n+.003,.023,l*.928,l],[i,n+.003,.01,l*.961,l],[i,n+.002,-.006,l*.88,l*.914],[i*.81,n+.001,-.019,l*.861,l*.927],[i*.48,n+.001,-.03,l*.757,l*.828],[i*.34,n+.001,-.032,l*.44,l*.493],[i*.235,n+.001,-.032,.0017,.0016]],d=a(o,h,Pr,814+f*43,.00193,29,20),b=d[2].reduce((x,M,k,z)=>M.z+.46*M.y>z[x].z+.46*z[x].y?k:x,0),v=d.slice(0,24).map(x=>x[b].toArray());o.hose(v,464e-6,7958110,5,27)}const p=[[.089,.172,.049,.022,.018],[.077,.182,.051,.02,.02],[.064,.193,.047,.018,.019],[.054,.202,.05,.016,.018],[.048,.205,.055,.0158,.0162],[.04,.207,.06,.015,.0134],[.038,.206,.059,.013,.0131],[.034,.205,.057,.009,.0094],[.031,.204,.055,.004,.0044]];o.coat(()=>{const f=a(o,p,4275769,341,.00153,32,24),r=f[16].reduce((i,n,l,h)=>n.z>h[i].z?l:i,0);o.hose(f.map(i=>i[r].toArray()),76e-5,4406841,5,34);for(const i of[16,18]){const n=f[i];o.hose(Array.from({length:17},(l,h)=>n[(r+h+16)%24].toArray()),5e-4,4801081,6,21)}},.84),o.mesh(t,e.suit)}function t4(t,e,a,o){const s=new te(.207,311),c=7629914;o(s,[[0,0,-.012,.027,.028],[0,0,.006,.034,.033],[0,0,.027,.039,.04],[0,0,.077,.049,.048],[0,0,.11,.064,.057],[0,0,.156,.065,.063],[0,0,.243,.072,.069],[0,0,.311,.08,.073],[0,.005,.392,.083,.077],[0,.002,.438,.064,.056]],4671547,416,.0118,86,38);const f=[[-.034,.025,.026],[-.027,.037,.042],[-.02,.042,.047],[-.012,.041,.045],[.008,.043,.046],[.016,.047,.047],[.024,.049,.047],[.031,.048,.044],[.046,.05,.047],[.052,.053,.051],[.057,.054,.052],[.062,.052,.05],[.074,.055,.055],[.082,.057,.055],[.084,.054,.053]].map(([v,x,M],k)=>Array.from({length:40},(z,S)=>{const T=Z*S/40,R=.00167*Math.sin(T*7+k*.368)+76e-5*Math.cos(9*T-1.1*k);return L((x+R)*Math.cos(T),(M+R)*Math.sin(T),v+.00139*Math.sin(4*T+k*.197)+.00237*Math.cos(2*T))}));s.surface(f,v=>v<3?9273452:v<7?c:v===9?Dr:5919560,!1,!0,.3);for(const v of[2,6,10,13]){const x=f[v].map(M=>M.clone().multiplyScalar(1.012).toArray());s.hose(x.concat(x.slice(0,2)),.00107,v===2?10262148:Dr,5,49)}s.coat(()=>s.surface(f.slice(3,6).map(v=>v.map(x=>L(x.x*1.044,x.y*1.044,x.z))),qi,!1));const r=[[.024,.056,.103],[.026,.059,.166],[.031,.066,.237],[.031,.072,.309],[.024,.074,.337]],i=new Mo(r.map(v=>L(...v)));for(const v of[-1,1])s.hose(r.map(([x,M,k])=>[x+.007*v,M-.003*v,k]),.004,4933944),s.hose(r.map(([x,M,k])=>[x+.013*v,M-.005*v,k]),.00153,c);for(let v=0;v<48;v++){const x=i.getPointAt(v/48);s.box(x.x+.001*(v%2),x.y,x.z,.007,.0034,.0027,10525058,[0,0,-.38])}s.coat(()=>{s.box(.023,.058,.112,.015,.008,.023,N1,[.024,.02,-.347]),s.box(.022,.063,.139,.009,.004,.048,fn,[-.042,0,-.38])});const n=s.mesh(t,a.suit),l=L(),h=L(),d=L(0,0,1);function b(){n.position.set(.111,.157,.063).applyQuaternion(e.quaternion).add(e.position),l.set(.326,.954,n.position.z),l.z+=Math.sqrt(Math.max(.01,.391**2-n.position.distanceToSquared(l))),h.subVectors(l,n.position),n.quaternion.setFromUnitVectors(d,h.normalize())}return b(),b}function o4(t,e){const r=[[-.181,.098,.121,.109,.013],[-.166,.129,.141,.139,.015],[-.145,.153,.165,.149,.01],[-.136,.161,.177,.156,.004],[-.131,.162,.178,.158,.004],[-.122,.164,.181,.163,.003],[-.096,.172,.186,.166,.001],[-.044,.183,.191,.173],[.016,.184,.194,.179],[.054,.181,.193,.177],[.082,.177,.188,.168],[.109,.169,.18,.16],[.134,.156,.163,.143],[.156,.14,.148,.129],[.174,.12,.129,.111],[.19,.098,.106,.091],[.202,.074,.082,.071],[.211,.049,.056,.046],[.216,.024,.026,.023],[.217,.008,.009,.008]].map(([v,x,M,k,z=0])=>Array.from({length:56},(S,T)=>{const R=Z*T/56;return L(x*Math.sin(R),v,z+Math.cos(R)*(Math.cos(R)>0?M:k))}));t.surface(r,(v,x)=>{if(v<5)return[2105115,4275767,1447447,7960169,1447447][v];if(x===0||x===55)return 9126693;const M=Math.min(x,55-x);return v<9&&M<11?9670787:M>=10&&M<=16&&v>=10&&v<15-(Math.abs(M-13)>2?1:0)?8750201:M===18&&v>12?13153940:12828333},!0,!0,.72);function i(v,x){const M=x*x,k=-.095+.032*M+.067*Math.exp(-24*M),z=.148-.039*M-.036*M*M,S=k+(z-k)*v,T=x*(1.445+.106*Math.sin(v*Math.PI)-.076*(1-v)),R=Math.sqrt(1-((S-.021)/.207)**2);return L(.215*Math.sin(T)*R,S,-.016-.224*Math.cos(T)*R)}const n=Array.from({length:20},(v,x)=>Array.from({length:45},(M,k)=>i(x/19,1-k/22)));e.surface(n,2169622,!1,!1);for(const v of[n[0],n.at(-1)])t.hose(v.map(x=>x.toArray()),v===n[0]?.0046:.0065,1447447,8,44);const l=n.at(-1),h=(v,x,M)=>l.map((k,z)=>{const S=Math.abs(z-22)/22;return L(k.x*v,k.y+x*(1+.23*S),k.z*v+M*(1-S))}),d=[h(1.006,.001,-.003),h(1.018,.006,-.006),h(1.033,.009,-.005),h(1.043,.013,-.006),h(1.04,.021,-.005),h(1.026,.038,.004),h(1.008,.051,.024),h(.961,.061,.047),h(.869,.069,.093),h(.684,.073,.129),h(.551,.071,.181)];t.surface(d,(v,x)=>v===0?1447447:v===1?12826531:v===2?4604728:x===12||x===31?11771511:v===6&&(x<8||x>35)?8812385:12828333,!1,!1,.968);for(let v=2;v<43;v+=4){const x=d[5][v],M=L(x.x,x.y*.48,x.z).normalize();t.beam(x.clone().addScaledVector(M,-.004).toArray(),x.clone().addScaledVector(M,.0024).toArray(),.007,4604728,.007,9),t.beam(x.toArray(),x.clone().addScaledVector(M,.0028).toArray(),.0046,12826531,.0046,7)}for(const v of[6,26,38]){const x=d[4][v],M=d[5][v],k=L(x.x,.071,x.z).normalize(),z=x.clone().lerp(M,.2).addScaledVector(k,72e-5),S=[.18,-v*.046+1,.02];t.box(...z.toArray(),.016,.006,.0013,v===6?6693138:7563600,S)}t.surface([l,l.map(v=>L(v.x*.99,v.y+.007,v.z+.002)),l.map(v=>L(v.x*.957,v.y+.009,v.z+.012)),l.map(v=>L(v.x*.77,v.y-.019,v.z*.66))],v=>v===0?4735544:v===1?3814960:1447447,!1,!1,.95);for(const v of[-1,1]){const x=(z,S,T)=>[z*v,S,T];t.hose(n.map(z=>z[v===1?0:44].toArray()),.0053,2828580,7,20),t.at(v*.207,.037,-.063,[.023,-.304*v,.076*v],()=>{t.fair([[-.072,.022,-.051,.043],[-.068,.028,-.062,.051],[-.061,.032,-.064,.056],[-.047,.035,-.066,.06],[-.026,.037,-.065,.064],[.014,.038,-.064,.067],[.047,.029,-.058,.053],[.075,.022,-.039,.023]],(z,S)=>z===0?7826009:z===1?1447447:z===6?4604728:S===5?11906971:14801605,.465,28,3);for(const z of[-.031,.027]){const S=z>0;t.barrel(0,z,[[-.0794,.0117],[-.0796,.0133],[-.0792,.0146],[-.078,.0152],[-.0777,.016],[-.0761,.0165],[-.0755,.0178],[-.0748,.0188],[-.0716,.0191],[-.068,.0181]],T=>[7566440,12826531,5393728,11836529,4604728,1447447,9013113,5461326,2828580][T],28,!1),t.barrel(0,z,[[-.0788,.004],[-.0786,.007],[-.0781,.0093],[-.0773,.0114],[-.076,.0127],[-.075,.0134]],T=>(S?[14871518,10333349,6452857,3160372,4671032]:[11511434,4670776,6381392,9406318,2697766])[Math.max(0,T)]??9209209,28,!0);for(let T=0;T<8;T++){const R=T*Z/8+.128,w=.0162;t.box(w*Math.cos(R),z+w*Math.sin(R),-.077,.0029,.0019,.0024,4604728,[0,0,R])}S||(t.tube(0,z,-.079,.0054,.0019,4604728,6),t.box(0,z,-.0803,.008,.0012,.001,1447447,[0,0,-v*.71]));for(const T of[-.018,.018]){const R=z*1.491;t.tube(T,R,-.072,.003,.003,4604728,12),t.tube(T,R,-.0736,.0022,.001,12826531,10),t.box(T,R,-.0744,.0036,8e-4,6e-4,2828580,[0,0,29*T])}}t.box(0,-.001,-.072,.027,.013,.002,2828580);for(let z=0;z<4;z++)t.box(0,.003-z*.0027,-.073,.024,94e-5,.0015,9603701,[-.254,0,0]);t.box(.024*v,0,-.071,.005,.035,.003,5064507),t.box(.024*v,.005,-.073,.003,.011,.002,11950633),t.box(.034*v,.011,-.012,.003,.031,.067,7498071);for(let z=0;z<8;z++)t.box(.036*v,.011,-.038+z*.0075,.001,.024,.003,2630943)});const k=[[.211,.028,-.069],[.215,.024,-.027],[.202,.022,.004],[.19,.018,.038],[.17,.009,.086],[.137,-.004,.139],[.079,-.021,.179],[0,-.026,.2]].map(([z,S,T],R)=>{const w=R<3?.023:.018;return[L(z*v,S-w,T),L(z*v,S+w,T)]});t.surface(v<0?k.slice().reverse():k,2236187,!1,!1);for(const z of[0,1])t.hose(k.map(S=>S[z].toArray()),.0025,2828580,5,17);t.hose([x(.154,-.102,.046),x(.136,-.109,.124),x(.091,-.104,.163),x(.067,-.083,.187),x(.044,-.053,.191)],.007,2368544,7,14),t.at(v*.185,0,0,[0,v*Math.PI/2,0],()=>{const z=(S,T,R,w,m)=>{t.barrel(-S*v,T,[[R-.004,w],[R,w],[R+.0016,w*.78]],m,10,!0),t.box(-S*v,T,R+.0016,w*1.26,w*.24,9e-4,2959907,[0,0,v*(S*9+T*3)])};t.barrel(.047*v,.026,[[.004,.031,.049],[.027,.033,.049],[.033,.032,.046],[.036,.027,.044]],2828580,18,!0),t.barrel(.047*v,.026,[[.034,.019],[.038,.018],[.04,.015]],1447447,18,!0),z(-.047,.026,.043,.011,4604728);for(const S of[-.006,.059])z(-.047,S,.038,.0046,6643794);for(const S of[.002,.014])t.box(-S*v,.018,.023,.007,.055,.011,5262659,[0,0,-v*.18]);for(let S=0;S<6;S++)t.box(-(.021+S*.004)*v,.017-S*6e-4,.016-S*.0013,.0018,.039,.002,4670008);t.at(.001*v,-.069,.003,[0,0,-.38*v],()=>{t.barrel(0,0,[[-.027,.097,.05],[.001,.093,.049],[.011,.085,.044],[.014,.073,.04]],9144443,24,!0),t.barrel(.006*v,0,[[.012,.072,.031],[.021,.07,.028],[.023,.068,.025]],6577485,18,!0),t.box(.012*v,0,.025,.119,.036,.01,12826531),t.box(.018*v,0,.031,.094,.023,.004,5393472),t.box(.034*v,0,.035,.08,.017,.008,12424272);for(let S=0;S<6;S++)t.tube((.052-S*.01)*v,.0145,.031,.0023,.0026,1447447,6);t.barrel(-.012*v,0,[[.028,.042,.022],[.037,.04,.021],[.042,.032,.017]],14077880,14,!0);for(let S=0;S<3;S++)t.box((.001-S*.009)*v,0,.0425,.004,.011,.0018,11092774,[0,0,.3]);for(const S of[-.06,.041])z(S,0,.035,.0064,9999239);z(.06,-.013,.014,.0043,12424272)})});for(const z of[-.009,.009]){const S=[x(.194,-.093+z,-.057),x(.183,-.101+z,-.103),x(.153,-.109+z,-.142),x(.102,-.117+z,-.185),x(.069,-.114+z,-.213)];t.hose(S,.012,1447447,8,11),t.hose(S.map(([T,R,w])=>[T+.009*v,R,w-.008]),.0019,6379852,5,11)}t.hose([x(.175,-.094,-.018),x(.181,-.126,-.052),x(.145,-.162,-.106),x(.091,-.176,-.113),x(.081,-.195,-.04)],.009,2828580,7,12),t.at(...x(.157,.126,.037),[0,v*1.39,-v*.545],()=>{t.barrel(0,0,[[-.014,.047,.024],[0,.045,.024],[.005,.041,.02]],5525316,16,!0),t.barrel(0,0,[[.003,.04,.02],[.01,.038,.018],[.012,.036,.014]],9933183,16,!0);for(const z of[-1,1])t.tube(.025*z,0,.012,.005,.003,5919815,9);for(let z=-2;z<=2;z++)t.box(.005*z,0,.013,.0016,.018,.002,12826531)})}const b=[[-.262,.024,-.139,-.081],[-.25,.054,-.157,-.057],[-.233,.074,-.168,-.025],[-.22,.083,-.169,-.014],[-.19,.093,-.172,-.037],[-.164,.104,-.164,-.064],[-.13,.108,-.15,-.067]];t.fair(b,2631461,.9,40,4),t.fair([[-.258,.025,-.131,-.088],[-.251,.041,-.139,-.057],[-.235,.062,-.136,-.021],[-.218,.077,-.134,-.009],[-.206,.081,-.147,-.017],[-.18,.09,-.158,-.061],[-.143,.089,-.159,-.083]],5197897,.91,36,4);for(const v of[-1,1])t.hose([[.002*v,-.016,-.229],[.044*v,-.044,-.229],[.069*v,-.068,-.225],[.079*v,-.09,-.212],[.091*v,-.105,-.192],[.088*v,-.136,-.183]],.0057,2828580,7,12),t.barrel(.053*v,-.117,[[-.263,.017],[-.26,.023],[-.248,.024],[-.23,.024]],1447447,14,!0),t.tube(.053*v,-.117,-.264,.01,.005,4604728,10),t.tube(.053*v,-.117,-.267,.003,.003,12424272,7);t.barrel(0,-.116,[[-.287,.029],[-.277,.04],[-.269,.041],[-.265,.05],[-.259,.052],[-.246,.053],[-.237,.049]],v=>v===2?4604728:1447447,20,!0),t.at(0,-.149,-.294,[Math.PI*.402,0,0],()=>{t.barrel(0,0,[[-.035,.029],[-.022,.035],[-.014,.037],[.008,.037],[.011,.04],[.015,.04],[.018,.033],[.028,.032]],v=>v===2?9999750:v===4?12826531:2828580,18,!0)})}function _o(t,e,a,o,s=.007,c=58,u=32){const p=ie(o),f=[],r=[],i=[],n=e.map(v=>v.slice(0,3)),l=new Mo(n.map(v=>L(...v))),h=l.computeFrenetFrames(c,!1),d=l.getSpacedPoints(c),b=Array.from({length:12},(v,x)=>[p(.028,.994),p(0,Z),p(.013,.039),p(.37,1.43)]);for(let v=0;v<=c;v++){const x=v/c,M=l.getUtoTmapping(x)*(e.length-1),k=Math.min(e.length-2,Math.floor(M)),z=M-k,S=d[v],T=A=>ne.lerp(e[k][A],e[k+1][A],z),R=T(3),w=T(4),m=h.normals[v],y=h.binormals[v],g=[];for(let A=0;A<u;A++){const C=A*Z/u,D=Math.sin(C),q=Math.cos(C);let V=.23*Math.sin(C*7+2*x)+.28*Math.cos(C*4-4*x)+.142*Math.sin(104*x+8*D+o);for(const[_,N,P,F]of b){const E=(x-_+.047*Math.sin(C+N))/P;V+=F*(.44+.59*Math.cos(2*C+N))*(Math.exp(-E*E)-.82*Math.exp(-((E-1.09)**2)))}const j=s*V*Math.min(1,x*13,(1-x)*12);g.push(S.clone().addScaledVector(m,(R+j)*q).addScaledVector(y,(w+j)*D))}v%2===0&&(f.push(g[Math.floor(u*.53)].toArray()),r.push(g[Math.floor(u*.04)].toArray())),i.push(g)}if(t.surface(i,a,!0,!0,-.24),s>.004&&u>34)for(const v of[f,r])t.hose(v,.00196,4867385,6,39);return i}function a4(t,e,a,o){const s=new te,c=Vt(384,512,(u,p,f)=>{u.fillStyle="#d6d1bb",u.fillRect(0,0,p,f),u.fillStyle="#29312f",u.font="bold 22px Menlo, monospace",u.fillText("MERIDIAN   /   FLT 017",26,53),u.fillRect(21,66,341,3),u.font="bold 17px Menlo, monospace",u.fillText("DESCENT          TEST CARD 3",28,97),u.font="16px Menlo, monospace";const r=["TRANSFER      108 KM","ENTRY          38 KM","MAX HEAT       24 KM","SUBSONIC      INHIBIT","RANGE PASS    3100 M","FJORD          110 M","GO AROUND     MANUAL"];for(let i=0;i<r.length;i++){const n=128+i*36;u.fillRect(28,n+13,320,1),u.fillText(r[i],29,n),u.strokeStyle="#515249",u.strokeRect(308,n-13,16,16),(i===0||i===1)&&(u.strokeStyle="#194057",u.lineWidth=3,u.beginPath(),u.moveTo(307,n-9),u.lineTo(315,n+2),u.lineTo(337,n-18),u.stroke()),u.lineWidth=1}u.font="italic 21px Georgia, serif",u.fillStyle="#25415c",u.fillText("Check return pressure",36,402),u.fillText("before the bank",39,431),u.fillStyle="#262522";for(let i=0;i<35;i++)u.fillRect(32+i*3.17,464,1+i%2,21);u.font="13px Menlo, monospace",u.fillText("REV 02  •  17 041",204,483)});B0(e,t,s)(-.213,.877,-3.431,[-1.44,-.124,-.091],()=>{e.box(0,0,-.009,.183,.252,.016,2565923),t.box(0,0,0,.169,.237,.006,9145992),t.box(-.002,0,.004,.151,.211,.003,12433318,[0,0,.034]),s.face([L(-.073,-.105,.006),L(.073,-.105,.006),L(.073,.105,.006),L(-.073,.105,.006)],16777215,[[0,0],[1,0],[1,1],[0,1]]),t.box(0,.105,.011,.084,.021,.011,3355181),t.box(0,.101,.017,.081,.007,.003,10066059),t.tube(.083,-.018,.014,.006,.181,3421749,10,[Math.PI/2,0,0]);for(const u of[.051,-.086])t.box(.083,u,.015,.018,.012,.019,7960949);for(const u of[-.031,.031])t.tube(u,.109,.018,.0035,.004,11775900,9)}),s.mesh(a,o.label(c,!0),!1)}function s4(t,e,a,o,s){const c=new te(.293,9134),u=8484705,p=6643017,f=3749934,r=3157801;for(const i of[-1,1]){o.box(.235*i,.572,-3.924,.18,.077,.201,4540232,[-.29,0,0]);for(let x=0;x<6;x++)o.box(.235*i,.611+x*.0081,-3.857-.024*x,.165,.012,.013,1513752);a.box(.23*i,.568,-3.827,.154,.044,.248,r),_o(c,[[.229*i,.59,-3.854,.058,.037],[.221*i,.62,-3.739,.079,.054],[.226*i,.68,-3.641,.09,.066],[.224*i,.731,-3.568,.101,.089],[.211*i,.739,-3.486,.105,.105],[.193*i,.732,-3.292,.123,.106],[.157*i,.704,-3.097,.139,.123],[.143*i,.696,-2.905,.141,.119]],u,1279+i*11,.009,83,42);for(const x of[-3.49,-3.333]){const M=i*(x<-3.4?.208:.197);c.barrel(M,.732,[[x-.023,.111,.112],[x-.019,.118,.117],[x+.019,.119,.117],[x+.023,.113,.114]],p,30),o.box(M+.099*i,.806,x,.033,.013,.049,9012342,[0,0,-i*.641]),o.box(M+.099*i,.812,x,.026,.009,.039,r,[0,0,-i*.641])}const n=[[i*.044,.774,-3.139],[i*.123,.844,-3.185],[i*.207,.858,-3.217],[i*.279,.831,-3.251],[i*.342,.77,-3.279],[i*.388,.638,-3.301]],l=new Mo(n.map(x=>L(...x))),h=[-.03,.03].map(x=>l.getSpacedPoints(24).map(M=>M.add(L(0,.003,x))));c.surface(i>0?h.slice().reverse():h,3816244,!1,!1,.49);for(const x of h)c.hose(x.map(M=>M.toArray()),.0023,6973266,6,27);o.at(i*.205,.866,-3.214,[0,i*.38,0],()=>{for(const x of[-1,1])o.box(.034*x,0,0,.008,.013,.079,10264214),o.box(0,.001,.035*x,.065,.013,.009,8619135);o.box(0,-.004,0,.011,.012,.066,12829615)});const d=[[-.073,-.162],[-.097,-.093],[-.102,.013],[-.079,.096]];for(let x=0;x<3;x++)c.hose(d.map(([M,k],z)=>[i*(.211-M+.002*x),.719+.01*x+(z-1)*.006,-3.461+k]),x===1?.00391:.00192,x===1?9799792:5852992,6,12);const b=new Mo([L(.488*i,.637,-3.75),L(.431*i,.747,-3.587),L(.39*i,.767,-3.38),L(.375*i,.704,-3.231),L(.331*i,.787,-3.067),L(.304*i,.971,-2.939)]);a.hose(b.points.map(x=>x.toArray()),.017,f,9,42);const v=L(0,0,1);for(let x=0;x<65;x++){const M=(x+.41)/65,k=b.getPointAt(M),z=new ge().setFromUnitVectors(v,b.getTangentAt(M));o.tube(...k.toArray(),x%25?.0198:.021,x%25?.007:.017,x%25?3487023:8420975,10,z)}}return a4(o,a,t,s),e4(e,s,_o),c.mesh(t,s.suit),t4(t,e,s,_o)}function n4(t,e){const a=new te(.21,940),o=new te(.19,23),s=new te(.41,768),c=new te(.3,38),u=new Re,p=new Re,f=1908768,r=3750970,i=9536099,n=13748917,l=6579279,h=11577495,d=11570260;t.add(u),u.add(p),p.position.set(0,1.462,-3.025);function b(m,y,g,A=28){const C=y.map(([D,q,I,V,j=0])=>Array.from({length:A},(_,N)=>{const P=N*Z/A;return L(q*Math.sin(P),D,j+Math.cos(P)*(Math.cos(P)>0?I:V))}));m.surface(C,g,!0,!0,.34)}b(a,[[.72,.199,.132,.12,-2.925],[.91,.23,.17,.167,-2.952],[1.093,.257,.191,.191,-2.94],[1.156,.26,.162,.17,-2.94],[1.207,.244,.144,.15,-2.945],[1.238,.195,.144,.122,-2.954],[1.275,.121,.12,.109,-2.965],[1.362,.116,.113,.109,-2.983]],n),b(a,[[1.151,.218,.182,.194,-2.959],[1.176,.244,.193,.201,-2.96],[1.205,.231,.196,.201,-2.969],[1.233,.221,.185,.196,-2.978],[1.256,.187,.172,.18,-2.983],[1.268,.174,.155,.159,-2.986]],(m,y)=>m===0||m===4?8420460:y===10&&m>1?10962727:n,44),b(o,[[1.234,.195,.168,.177,-2.978],[1.247,.201,.184,.184,-2.978],[1.252,.202,.185,.188,-2.978],[1.257,.202,.185,.188,-2.978],[1.263,.193,.175,.18,-2.978],[1.269,.196,.177,.18,-2.978],[1.278,.181,.167,.172,-2.978],[1.282,.172,.156,.15,-2.978]],m=>[r,h,11697220,6579812,f,9142893,r][m],48),b(o,[[1.252,.134,.127,.13,-2.964],[1.264,.148,.143,.149,-2.967],[1.294,.139,.133,.135,-2.978],[1.31,.127,.128,.131,-2.985],[1.374,.12,.117,.116,-2.99]],3487026);for(const m of[-1,1]){const y=(V,j,_)=>[V*m,j,_],g=m===1?[.392,.972,-3.015]:[-.356,.903,-2.995];_o(a,[[...y(.169,1.176,-2.953),.088,.09],[...y(.216,1.17,-2.957),.109,.116],[...y(.252,1.149,-2.965),.126,.135],[...y(.298,1.104,-2.968),.125,.129],[...y(.324,1.054,-2.978),.118,.117],[...g,.094,.096],[g[0],g[1]-.04,g[2]-.03,.072,.073]],V=>V<31?n:V===31?9143927:V<37?m===1?10303523:6317156:V===37?9733232:12366751,942+83*m,.01,55,37);const A=[y(.144,.835,-3.138),y(.154,1.067,-3.146),y(.169,1.14,-3.158),y(.186,1.213,-3.137),y(.209,1.264,-3.058),y(.222,1.28,-2.967),y(.225,1.256,-2.875),y(.209,1.198,-2.71)],C=new Mo(A.map(V=>L(...V))),D=C.getSpacedPoints(39),q=(V,j,_)=>{const N=C.getTangentAt(V/39);return D[V].clone().add(L(j,N.z*_,-N.y*_))},I=D.map((V,j)=>[[-.037,0],[-.037,-.006],[.037,-.006],[.037,.002],[.034,.005],[.024,.005],[.022,.007],[-.022,.007],[-.024,.005],[-.034,.005]].map(([_,N])=>q(j,_,N)));a.surface(I,(V,j)=>j===3||j===9?11773063:V===20||V===21?5590590:i,!0,!0,.974);for(const V of[-1,1]){o.hose(D.map((j,_)=>q(_,.031*V,.005).toArray()),.0012,13419684,5,34);for(let j=13;j<26;j++)o.beam(q(j,.027*V,.006).toArray(),q(j,.027*V,.006).lerp(q(j+1,.027*V,.006),.52).toArray(),.0014,4472107)}_o(a,[y(.195,.967,-3.091).concat([.084,.039]),y(.193,1.11,-3.106).concat([.087,.049]),y(.213,1.197,-3.068).concat([.077,.062]),y(.234,1.219,-2.977).concat([.066,.067])],4671803,29+m,.006,24,16),o.at(m*.174,1.161,-3.164,[-.29,0,-.168*m],()=>{for(const V of[-.044,.044])o.box(V,0,0,.009,.089,.021,h);for(const V of[-.043,.043])o.box(0,V,0,.089,.009,.019,h);o.tube(0,0,-.009,.011,.09,d,12,[0,Math.PI/2,0]),o.box(0,.016,-.018,.076,.026,.011,3683892)}),o.hose([y(.123,1.23,-2.973),y(.12,1.182,-3.101),y(.096,1.07,-3.153),y(.075,.92,-3.132)],.016,r,9,15)}_o(a,[[-.351,.906,-3.004,.091,.099],[-.375,.924,-3.166,.09,.092],[-.411,.943,-3.308,.079,.076],[-.424,.962,-3.42,.056,.063]],l,915,.008,30,19),_o(a,[[-.424,.963,-3.393,.062,.062],[-.427,.967,-3.486,.067,.068],[-.424,.917,-3.539,.049,.043]],f,111,.004,15,16),o.at(-.076,.987,-3.158,[-.276,0,.117],()=>{o.fair([[-.055,.042,-.057,.051],[-.046,.058,-.071,.059],[-.016,.062,-.078,.062],[.041,.071,-.079,.069]],3751739,.53,16),o.barrel(0,0,[[-.068,.031],[-.061,.038],[-.055,.039],[-.052,.046],[-.047,.046],[-.042,.043]],m=>m===1?d:m===3?h:f,20,!0);for(const m of[-1,1])for(const y of[-1,1])o.tube(.038*m,.042*y,-.057,.004,.01,h,9);o.box(.016,-.061,-.054,.05,.009,.009,13326383)}),o.at(.074,1.027,-3.119,[-.103,-.105,.074],()=>{a.fair([[-.04,.052,-.083,.051],[-.035,.065,-.087,.057],[.012,.069,-.093,.059]],12367523,.31,20,2);for(const m of[-.054,.054])o.box(m,-.011,-.042,.004,.127,.003,8681574);o.box(0,.031,-.043,.107,.021,.007,6512210);for(let m=0;m<23;m++)o.box(-.047+m*.0042,.031,-.046,.0025,.008,.002,h);o.box(.024,.018,-.053,.014,.035,.006,8746583,[.19,0,-.217]),o.box(-.01,-.018,-.043,.067,.028,.003,2705502);for(let m=0;m<4;m++)o.box(-.033+m*.009,-.018,-.045,.004,.018,.001,n,[0,0,.34]);o.box(.013,-.018,-.045,.009,.018,.001,12338726)}),a.mesh(u,e.suit),o.mesh(u,e.trim),o4(s,c);const v=new Mo([[0,-.124,-.268],[.002,-.149,-.298],[-.014,-.226,-.312],[-.053,-.308,-.312],[-.089,-.376,-.293],[-.092,-.441,-.253],[-.076,-.456,-.186]].map(m=>L(...m))),x=v.computeFrenetFrames(144,!1),M=v.getSpacedPoints(144),k=M.map((m,y)=>Array.from({length:18},(g,A)=>{const C=A*Z/18,D=[.025,.028,.028,.025][y%4];return m.clone().addScaledVector(x.normals[y],Math.cos(C)*D).addScaledVector(x.binormals[y],Math.sin(C)*D)})),z=s.p.length/3;s.surface(k,m=>m<14?r:m%4===1?5855574:3092783,!1,!0);const S=m=>M.filter((y,g)=>g%6===0).map((y,g)=>y.clone().addScaledVector(x.normals[g*6],m*.028).addScaledVector(x.binormals[g*6],-.006).toArray());s.hose(S(1),.0043,2302237,8,38);for(const m of[33,75,116]){const y=v.getTangentAt(m/144);s.tube(...M[m].toArray(),.0305,.012,m===75?8552564:2434853,18,new ge().setFromUnitVectors(L(0,0,1),y))}const T=s.mesh(p,e.helmet),R=r4(T.geometry,z);return c.mesh(p,e.visor),{helmet:p,animate:w};function w(m,y,g){if(u.visible=g<.888,!u.visible)return;p.position.y=1.462+.0035*Math.sin(y*1.573)-.011*m.vector.y;const A=Math.sin(y*.524+.55+.39*Math.sin(y*.183)),C=A*ne.smoothstep(Math.abs(A),.54,.963);p.rotation.set(-.057+.065*Math.cos(y*.685)+.117*m.spin.x,.231*C+.031*Math.sin(y*.75)+.28*m.spin.y,-.031*Math.cos(y*.437)+.047*m.spin.z,"YXZ"),R(p)}}function r4(t,e){const{position:a,normal:o}=t.attributes,s=new ge,c=L(),u=L(),p=a.array.slice(e*3),f=o.array.slice(e*3),r=new Float32Array(p.length/3);for(let i=0;i<r.length;i++)r[i]=ne.smoothstep(-p[i*3+1],.215,.413);for(const i of[a,o])i.setUsage(ot);return i=>{s.copy(i.quaternion).invert();const n=1.462-i.position.y;for(let l=0,h=0;l<r.length;l++,h+=3){const d=r[l];if(d){c.fromArray(p,h),c.y+=n,c.applyQuaternion(s),u.fromArray(f,h).applyQuaternion(s);for(let b=0;b<3;b++)a.array[3*e+h+b]=p[h+b]*(1-d)+c.getComponent(b)*d,o.array[3*e+h+b]=f[h+b]*(1-d)+u.getComponent(b)*d}}for(const l of[a,o])l.clearUpdateRanges(),l.addUpdateRange(3*e,p.length),l.needsUpdate=!0}}function i4(){const t=new te,e=Vt(2048,1024,()=>{}),a=e.image.getContext("2d");a.textAlign="center",a.textBaseline="middle";const o=ie(38012),s=new Map,c=(i,n,l,h,d,b,v,x,M,k)=>{const z=b/2048,S=1-(v+M)/1024,T=z+x/2048,R=S+M/1024;t.face([L(i-h/2,n-d/2,l),L(i+h/2,n-d/2,l),L(i+h/2,n+d/2,l),L(i-h/2,n+d/2,l)],new M0(k,k,k),[[z,S],[T,S],[T,R],[z,R]])};function u(i,n,l,h,d,b,v="#f4f2dd",x=.41){const M=i+v;if(!s.has(M)){const S=s.size;if(S>=80)throw new Error("Instrument atlas is full");const T=S%10*204,R=Math.floor(S/10)*64;s.set(M,[T,R]),a.save(),a.translate(T+102,R+34),a.font="600 52px Helvetica Neue, Arial",a.fillStyle=v,a.scale(191/a.measureText(i).width,1),a.fillText(i,0,0),a.restore()}const[k,z]=s.get(M);c(n,l,h,d,b,k,z,204,64,x)}const p=["CABIN","FLOW","MAIN","ELECT"];for(const[i,n]of p.entries()){a.save(),a.translate(256+i*512,768);const l=a.createRadialGradient(-75,-146,18,0,0,239);l.addColorStop(0,"#35414a"),l.addColorStop(1,"#101416"),a.fillStyle=l,a.beginPath(),a.arc(0,0,252,0,Z),a.fill();const h=(d,b,v,x,M)=>{a.save(),a.rotate(d),a.fillStyle=x,a.fillRect(-M*.5,-v,M,v-b),a.restore()};for(let d=0;d<51;d++){const b=(d/50-.5)*4.93;h(b,d%5?199:180,220,d>=45?"#f1a952":"#d6e0d3",d%5?3.5:7),d%5===0&&(a.fillStyle="#e2e5d9",a.font="bold 33px Arial",a.fillText(String(d/5),Math.sin(b)*155,-Math.cos(b)*155))}a.font="bold 32px Helvetica",a.fillText(n,0,74),a.font="25px Menlo",a.fillText(["kPa","L/M","BAR","V DC"][i],0,114),a.fillStyle="#202522",a.fillRect(-87,145,174,41),a.font="bold 29px Menlo",a.fillStyle="#fed193",a.fillText(["101.3","006.2","8.92","28.53"][i],0,167),h([.68,-.51,1.24,-.16][i],-34,189,"#fff3c7",10),a.beginPath(),a.arc(0,0,24,0,Z),a.fillStyle="#787b76",a.fill(),a.beginPath(),a.arc(0,0,17,0,Z),a.fillStyle="#1b1e22",a.fill(),a.restore()}for(let i=0;i<1570;i++)a.clearRect(o(0,2048),o(512,1024),o(.51,3.88),o(.13,2.65));function f(i,n,l,h,d){c(i,n,l,h,h,d*512,512,512,512,.59)}function r(i){t.mesh(i,new yn({map:e,vertexColors:!0,alphaTest:.28,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),!1)}return{mark:u,dial:f,finish:r,cards:t}}function l4(t,e){return new we({uniforms:{...e.reading?.uniforms,panel:{value:t},inside:{value:null},seat:{value:new He},environment:e.probe,noise:e.noise},vertexShader:`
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
    }`})}function c4(t,e,a,o){const s=new te,c=[[-.151,0],[.151,0],[.187,.041],[.201,.35],[.191,.389],[.153,.427],[-.153,.427],[-.191,.389],[-.201,.35],[-.187,.041]];s.face(c.map(([f,r])=>L(f,1.178+r,-4.18-.257*r)),16777215,c.map(([f,r])=>[.5+f/.407,r/.427]));const u=new we({transparent:!0,depthWrite:!1,side:gt,uniforms:{flightData:{value:e},environment:a,noise:o},vertexShader:`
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
    }`}),p=s.mesh(t,u,!1);p.renderOrder=8}const r0=1316891,ze=4343369,ue=658448,st=7829877,E1=12433571,Po=10766101,Er=se(4057522,2.2),Ns=se(16746019,1.7),f4=se(11919341,1.5),i0="#9ed6b0",We="#dbf3dc",V0="#ffbd74",q1="#92eda0",K0="#739c85",Ce=L(),Do=new ge;function d4(){const t=Vt(2048,384,()=>{});t.anisotropy=1,t.minFilter=ls,t.generateMipmaps=!0;const e=t.image.getContext("2d"),a=(f,r,i,n=24,l=i0,h="left")=>{e.fillStyle=l,e.font="bold "+n+"px Menlo, monospace",e.textAlign=h,e.fillText(f,r,i)},o=(f,r,i,n,l=K0,h=2)=>{e.strokeStyle=l,e.lineWidth=h,e.beginPath(),e.moveTo(f,r),e.lineTo(i,n),e.stroke()},s=(f,r,i,n,l,h,d=2)=>{e.beginPath(),e.strokeStyle=h,e.lineWidth=d,e.arc(f,r,i,n,l),e.stroke()},c=(f,r,i,n,l)=>{e.fillStyle=l,e.fillRect(f,r,i,n)},u=X1();function p(f,r,i){Do.copy(f.orientation).invert();const n=f.velocity.length(),l=f.throttle,h=Ce.copy(f.up).negate().applyQuaternion(Do),d=Math.atan2(h.x,-h.y),b=Math.asin(_e(h.z,-1,1));e.fillStyle="#020609",e.fillRect(0,0,1536,384);const v=f.boost>.16,{right:x,ahead:M}=Q1(f.position,u);Ce.set(0,0,-1).applyQuaternion(f.orientation);const k=(360+Math.atan2(Ce.dot(x),Ce.dot(M))*360/Z)%360,z=Math.round(k)%360,S=(j,_,N,P=23,F=i0)=>a(j,_,N,P,F,"center"),T=(j,_,N,P,F,E=2)=>{e.lineWidth=E,e.strokeStyle=F,e.strokeRect(j,_,N,P)};for(const[j,_]of["ENG","FUEL","ELEC","HYD","ECS"].entries())S(_,76+j*90,30,20,j?K0:We),j||T(42,8,68,28,i0);const R=["N1 %","EGT K","FLOW","THR %"];for(let j=0;j<4;j++)S(R[j],256,145+54*j,21,i0);for(let j=0;j<2;j++){const _=129+254*j,N=_e(.33+l*.48+.006*Math.sin(r*3+j*13),0,1),P=472+l*141+j*4,F=[(N*100).toFixed(1),P.toFixed(0),(l*7.31+.42+.03*j).toFixed(2),Math.round(100*_e(l,0,1))],E=-3.31,U=.169;s(_,142,76,E,U,i0,2.2);for(let K=0;K<=20;K++){const O=E+K*(U-E)/20,G=Math.cos(O),W=Math.sin(O),Q=K%5?80:88;o(_+70*G,142+70*W,_+Q*G,142+Q*W,K>=19?V0:We,K%5?2:3)}const B=E+N*(U-E);o(_+43*Math.cos(B),142+43*Math.sin(B),_+86*Math.cos(B),142+86*Math.sin(B),We,5),S(j?"R":"L",_+(j?103:-103),103,22);for(let K=0;K<4;K++){const O=145+K*54;if(S(F[K],_,O,K?29:35,K===3&&v?V0:We),K>0){const G=[0,P/760,(l*7.31+.42)/12,l/1.37][K],W=_+(j?65:-65);o(W,O-31,W,O+4,K0,3);const Q=O+3-33*G;o(W-9,Q,W+9,Q,i0,4)}}}o(23,329,489,329,K0,1.6),S(v?"AUG":"MIL",72,361,22,v?V0:q1),S("L   SYNC   R",256,361,22),S("TEST",437,361,20,K0),e.save(),e.translate(512,0),e.save(),e.beginPath(),e.arc(256,181,145,0,Z),e.clip(),e.translate(256,181),e.rotate(d),c(-320,-372,640,744,"#27526c");const w=b*177.62;c(-312,w,624,440,"#624636"),o(-248,w,248,w,We,3);for(let j=-8;j<=8;j++){const _=j%2?25:47;if(j!==0){for(const N of[-1,1])o(N*14,w+j*31,N*(_+14),w+j*31,i0,2);j%2===0&&a(Math.abs(j)*10,74,w+j*31+5,19,We)}}e.restore(),s(256,181,145,0,Z,K0,2.3);for(let j=0;j<21;j++){const _=-2.52+j*.094;o(256+146*Math.cos(_),184+146*Math.sin(_),256+(j%5?155:164)*Math.cos(_),184+(j%5?155:164)*Math.sin(_),We,3)}o(182,181,227,181,V0,6),o(285,181,330,181,V0,6),o(227,181,256,196,V0,5),o(285,181,256,196,V0,5),c(3,126,115,85,"#0b181e"),a(Math.round(n).toString().padStart(3,"0"),60,173,n>999?39:48,We,"center"),a("M/S",60,200,20,i0,"center"),a("VEL",15,40,23,i0),a("ATT",494,40,23,i0,"right"),a(Math.round(d*180/Math.PI)+"°",458,178,31,We,"center"),a("BANK",458,203,18,K0,"center");const m=f.assist&&!f.drifting,y=f.airbrake?"BRAKE":f.drifting?"DRIFT":f.jet?"JET":"SPACE";if(a(f.battle?y:m?"ASSIST":"DRIFT",12,362,23,m&&!f.airbrake?q1:V0),a("INERTIAL",495,362,23,K0,"right"),e.restore(),e.save(),e.translate(1024,0),f.travel>.56){const j=f.clearance,_=j<9500?Math.round(j):(j*.001).toFixed(2);S("R ALT",83,33,21,j<60?V0:We),S("V/S",248,33,22,We),S(f.guided?"AUTO":"MAN",406,33,21,f.guided?q1:V0),e.save(),e.beginPath(),e.rect(7,52,238,261),e.clip();const N=j<500?10:j<9500?100:1e3;for(let E=-6;E<=6;E++){const U=(Math.floor(j/N)+E)*N;if(U<0)continue;const B=183+(j-U)/N*30;o(162,B,U%(N*2)?146:125,B,i0,2),U%(N*2)||a(String(U/N*N),119,B+8,21,i0,"right")}o(162,45,162,315,i0,2),e.restore(),c(15,159,164,49,"#07110d"),T(15,159,164,49,We,2.5),S(_,96,195,36,j<60?V0:We),S(j<9500?"M":"KM",203,192,20,i0);const P=f.downrate===0?10:10**Math.ceil(Math.log10(Math.max(10,Math.abs(f.downrate))));for(let E=-6;E<=6;E++)o(E%3?278:264,183+E*19,289,183+E*19,i0,2.4);const F=183+Math.min(1,Math.max(-1,f.downrate/P))*114;o(289,69,289,297,K0,2.2),o(292,F,324,F,We,4.3),S("+"+P,404,80,22),S(-P,404,305,22),S(Math.round(-f.downrate),405,182,36,We),S("M/S",405,207,20),o(23,327,489,327,K0,1.7),S("DRAG "+Math.round(f.drag)+" M/S²",132,360,21),S("HEAT "+Math.round(f.heat*100)+"%",385,360,22,f.heat>.66?V0:i0)}else{a(f.battle?"FLT   REL":"NAV   REL",16,37,23,We),a(f.battle?"1.6 KM":"4.0 KM",492,37,22,i0,"right"),o(16,54,492,54),e.translate(256,216),e.scale(1,.74);for(const j of[56,116,186])s(0,0,j,0,Z,"#628c73",2);for(let j=0;j<32;j++){let _=j*Z/32,N=j%4?177:136;o(N*Math.sin(_),N*Math.cos(_),188*Math.sin(_),188*Math.cos(_),K0,2)}if(o(-201,0,201,0),o(0,-206,0,206),f.battle){const j=i.pilot;Do.copy(j.q).invert();for(const _ of i.craft){if(_.death||(Ce.copy(_.p).sub(j.p).applyQuaternion(Do).multiplyScalar(.116),Ce.length()>184))continue;const N=Ce.z-.33*Ce.y,P=_.side?V0:q1;_===i.target&&s(Ce.x,N,12,0,Z,We,2.9),_.side?(o(Ce.x-4,N+4,Ce.x,N-4,P,3),o(Ce.x,N-4,Ce.x+4,N+4,P,3)):c(Ce.x-2.5,N-2.5,5,5,P)}Do.copy(f.orientation).invert()}else for(const j of i){if(Ce.copy(j.position).sub(f.position).applyQuaternion(Do).multiplyScalar(.046),Ce.length()>185)continue;const _=Ce.z-Ce.y*.42;o(Ce.x,Ce.z,Ce.x,_,K0),c(Ce.x-5,_-5,10,10,j.isTraffic?q1:We)}o(-10,10,0,-13,We,3),o(0,-13,10,10,We,3),o(-10,10,10,10,We,3)}e.restore();for(let j=0;j<384;j+=4)c(0,j,1536,1,"#01090742");e.save(),e.translate(1536,0),e.clearRect(0,0,512,384),e.globalAlpha=.89;const g="#9afdb6";a(String(Math.round(n)).padStart(3,"0"),76,177,25,g,"center"),a("M/S",76,198,16,g,"center"),a(f.battle?Math.ceil(i.shield)+"%":f.travel>.5?f.clearance>9999?(f.clearance/1e3).toFixed(1):Math.round(f.clearance):f.assist?"AUG":"MAN",433,177,22,g,"center"),f.battle?a("SHD",433,198,16,g,"center"):f.travel>.5&&a(f.clearance>9999?"KM":"AGL",433,198,16,g,"center");for(const j of[36,391])e.lineWidth=1.9,e.strokeStyle=g,e.strokeRect(j,147,84,42);const A=Math.floor(k/5)*5;for(let j=-2;j<=3;j++){const _=A+j*5,N=256+Math.tan((_-k)*Z/360)*1418.24;N<48||N>464||(o(N,32,N,_%10===0?50:42,g,2.25),_%10===0&&S(String((_+360)%360/10).padStart(2,"0"),N,26,21,g))}o(247,54,256,44,g,2),o(265,54,256,44,g,2),e.save(),e.beginPath(),e.rect(128,58,256,166),e.clip(),e.translate(256,105),e.scale(1418.24/1121.28,1),e.rotate(d);for(let j=-18;j<=18;j++){const _=b-j*Z/72;if(Math.abs(_)>.149)continue;const N=Math.tan(_)*1121.28,P=j===0?114:70;for(const F of[-1,1])j<0?(o(F*33,N,F*45,N,g,2.2),o(F*54,N,F*P,N,g,2.2)):o(F*33,N,F*P,N,g,2.2),j!==0&&(o(F*P,N,F*P,N+(j<0?-9:9),g,2.3),S(Math.abs(j*5),F*88,N+6,15,g))}e.restore(),Ce.copy(f.velocity).applyQuaternion(Do);const C=n>2?_e(1418.24*Ce.x/Math.max(.1,-Ce.z),-179,179):0,D=n>2?_e(-1121.28*Ce.y/Math.max(.1,-Ce.z),-33,88):0;e.translate(256+C,105+D),s(0,0,10,0,Z,g,2.5),o(-29,0,-10,0,g,2.45),o(29,0,10,0,g,2.45),o(0,-10,0,-19,g,2.45),e.restore();const q=f.battle?"MANUAL":f.guided?"GUIDE":m?"ASSIST":"INERT",I=f.altitude,V=["HDG "+String(z).padStart(3,"0")+"°",I<9999?"ALT "+Math.round(I)+"M":"ALT "+(I*.001).toFixed(1)+"K",q];for(let j=0;j<3;j++){const _=238+48*j;c(1540,_-3,504,48,"#091513"),e.save(),e.translate(2005,_+35),e.scale(1.481,1),a(V[j],0,0,43,j===2?"#82e7bd":"#b4ffd4","right"),e.restore();for(let N=0;N<4;N++)c(1553+N*13,_+9,8,21,N<=j?"#69b592":"#214639");for(let N=0;N<48;N+=3)c(1544,_-2+N,496,1,"#01181425")}t.needsUpdate=!0}return{tex:t,update:p}}function u4(t,e){const a=new Re;t.add(a);const o=new te(1.85),s=new te(1.12),c=new te,u=new te,p=Y3(a,e),f=i4(),r=B0(o,s,c,u,f.cards),i=d4(),n=(P,F,E,U,B,K,O)=>{u.face([L(P-U/2,F-B/2,E),L(P+U/2,F-B/2,E),L(P+U/2,F+B/2,E),L(P-U/2,F+B/2,E)],16777215,[[K,0],[O,0],[O,1],[K,1]])};function l(P,F,E,U=.006){s.barrel(P,F,[[E-.006,U*1.14],[E+.001,U*1.1],[E+.004,U*.84]],st,10,!0),s.box(P,F,E+.004,U*1.43,.0018,.001,ue,[0,0,Math.sin(273*P+135*F+267*E)*1.49])}const h=8948098,d=1645600,b=12170920,v=14661463,x=5593426,M="#f6d690";function k(P,F,E,U=.016,B=h,K=.44){s.barrel(P,F,[[E-.002,U*1.21],[E+.004,U*1.17],[E+.009,U*.91]],ze,14,!0),s.lathe(P,F,[[E+.005,U*.85],[E+.008,U],[E+.025,U],[E+.028,U*.851]],(O,G)=>G%2?B:st,18),o.tube(P,F,E+.029,U*.79,.005,r0,18),s.box(P,F,E+.032,.003,U*1.26,.002,E1,[0,0,K])}function z(P,F,E,U,B){s.barrel(P,F,[[E-.023,U*1.08],[E+.003,U*1.1],[E+.012,U],[E+.014,U*.91],[E+.003,U*.892]],ze,26),o.tube(P,F,E,U*.887,.005,ue,28),f.dial(P,F,E+.004,U*1.81,B)}function S(P,F,E,U,B,K,O){r(F,E,U,[P===1?-.372:-.237,B,0],()=>{const G=K/2,W=O/2;if(o.hull([[-.116,G+.059,-W-.06,W+.062,.234],[.006,G+.061,-W-.061,W+.061,.23],[.018,G+.054,-W-.054,W+.054,.219]],P===2?3160380:r0),o.hull([[.017,G+.016,-W-.015,W+.015,.106],[.032,G+.01,-W-.01,W+.01,.09]],ue),n(0,0,.0327,K,O,P/4,(P+1)/4),P===1)for(let Q of[-1,1]){const $=Q*(G+.033);s.hull([[.016,.033,-W-.019,W+.017,.14,$],[.021,.031,-W-.015,W+.016,.143,$],[.023,.029,-W-.013,W+.015,.17,$]],Q===1?12239038:10463913),o.hull([[.022,.022,-W+.01,W-.01,.28,$],[.027,.021,-W+.011,W-.011,.25,$]],d),s.hull([[.017,.045,W-.02,W+.045,.21,$-Q*.009],[.024,.044,W-.017,W+.043,.235,$-Q*.009]],Q===1?13685961:11120554),s.beam([$+Q*.029,W-.057,.026],[$-Q*.039,W+.043,.026],.0064,8751235,.004);for(let J of[W+.024,-W-.001])l($+Q*.017,J,.025,.0058);k($-Q*.016,W+.026,.031,.0128,h,.51*Q),Q===1&&f.mark("ADI",$-.038,W+.027,.0245,.026,.011,"#272e32",.71)}for(const Q of[-1,1]){const $=P===1?9605514:6842728;s.box(0,Q*(W+.0023),.03366,K+.006,.0036,.0038,$,[Q*.231,0,0]),s.box(Q*(G+.0016),0,.03311,.0031,O,.0031,$,[0,Q*.249,0]);for(const J of[-1,1]){const oe=(G+.0071)*Q,be=(W-.021)*J;s.box(oe,be,.0343,.0148,.023,.004,5000519,[0,Q*.22,0]),s.box(oe-Q*.006,be,.0361,.0033,.019,.0031,9672591),l(oe+Q*.0022,be,.0352,.0034)}for(let J=-2;J<2;J++)s.box(Q*(G+.0315),(J+.5)*O*.182,.0246,.024,.0023,.0098,5526611),s.box((J+.5)*K*.176,Q*(W+.033),.0247,.0024,.025,.0086,4343367)}for(const Q of[-1,1]){for(let $=-2;$<=2;$++){const J=(G+.031)*Q,oe=$*O*.182;o.box(J,oe,.025,.031,.032,.016,ue);const be=P===1?[3158838,2369320,3421749,3027247,2172201]:[15263708,10463145,13288885,15526876,11977669],H=P===1?"#f4f2dd":"#1d2430";s.hull([[.032,.0139,oe-.014,oe+.014,.19,J],[.041,.0131,oe-.0136,oe+.0136,.19,J],[.043,.0117,oe-.0123,oe+.0123,.17,J]],(ee,ae)=>ee===0&&ae!==-1?6776934:be[($+2+P)%5]),s.tube(J,oe,.0431,.0063,8e-4,P===1?3949124:8554633,10),s.tube(J,oe,.04348,.0055,31e-5,be[($+3+P)%5],10),f.mark(String($+3),J,oe,.04372,.0067,.0098,H,.52);const X=$*K*.176;o.box(X,(W+.033)*Q,.024,.031,.032,.016,ue);const Y=(W+.033)*Q;s.hull([[.031,.0132,Y-.013,Y+.013,.25,X],[.041,.0128,Y-.0125,Y+.0125,.24,X],[.043,.011,Y-.011,Y+.011,.19,X]],(ee,ae)=>ee===0&&ae!==-1?7105893:be[(2-$+P)%5]),f.mark(String($+3),X,Y,.04375,.0085,.013,H,.52),s.box(X,Y+.009*Q,.0438,.011,.0013,65e-5,T),$===0&&s.box(X,Y-.009*Q,.0438,.006,.001,65e-5,T)}for(const $ of[-1,1])l((G+.044)*Q,(W+.006)*$,.024,.0048);P!==1&&(k(Q*(G+.014),-W-.033,.024,.014,st,Q*.277),k(Q*(G+.006),W+.027,.021,.009,b,Q*.8),f.mark(Q<0?"BRT":"CONT",Q*(G-.006),-W-.011,.037,.043,.011),f.mark(Q<0?"DAY":"AUTO",Q*(G-.002),W+.046,.036,.04,.011))}})}const T=3422003;o.box(0,.46,-3.61,1.68,.168,2.64,ue),o.box(0,.613,-4.217,1.09,.09,.312,d),o.box(0,.704,-4.414,1.504,.342,.438,ze),o.box(0,.921,-4.412,1.423,.246,.323,r0),o.fair([[-4.32,.221,.419,1.13],[-4.148,.212,.411,1.166],[-4.013,.208,.42,1.147],[-3.974,.189,.436,.877],[-3.912,.17,.438,.516]],2369835,.27,16,2),S(1,0,.75,-3.856,0,.246,.187),r(0,1.045,-3.917,[-.178,0,0],()=>{o.fair([[-.341,.212,-.108,.144],[-.236,.221,-.12,.147],[-.063,.219,-.132,.151],[.021,.218,-.138,.134],[.027,.208,-.135,.122]],2106146,.236,24);for(const P of[-1,1])o.box(.207*P,-.018,.026,.022,.249,.045,1382940),s.box(.204*P,-.022,.051,.009,.217,.008,6512466);o.hull([[-.29,.228,.118,.156,.109],[.019,.229,.115,.148,.137],[.067,.221,.111,.139,.175],[.078,.204,.116,.13,.233]],1052688),s.box(0,.123,.078,.384,.004,.003,6907744);for(const P of[.104,-.118]){s.box(0,P,.024,.381,.017,.01,5527890);for(let F=-5;F<=5;F++)o.box(.029*F,P,.032,.02,.009,.009,ue)}r(0,0,.035,[0,0,0],()=>{o.hull([[-.128,.196,-.091,.094,.098],[.004,.191,-.094,.092,.087]],d),s.box(0,0,.006,.369,.176,.012,12764343),o.box(0,0,.014,.354,.163,.012,r0);for(let P=0;P<2;P++){const F=.026-P*.052;s.box(-.009,F,.021,.273,.0031,.005,9013633),s.box(.141,F,.025,.032,.003,.008,h)}for(let P=0;P<3;P++){const F=.052-.052*P;for(let B=0;B<4;B++){const K=-.107+B*.034;o.box(K,F,.021,.036,.043,.014,ue),s.hull([[.024,.015,F-.017,F+.017,.13,K],[.031,.0145,F-.016,F+.016,.17,K],[.037,.0121,F-.013,F+.013,.2,K]],P===1?3225142:4474949),f.mark(["1","2","3","N","4","5","6","E","7","8","9","0"][B+P*4],K,F,.038,.013,.021)}o.box(.082,F,.028,.14,.043,.021,ue),s.box(.082,F,.0392,.128,.0368,.0031,1909539);const E=1-(237+48*P+42)/384,U=E+42/384;u.face([L(.021,F-.013,.041),L(.143,F-.013,.041),L(.143,F+.013,.041),L(.021,F+.013,.041)],16777215,[[1.004,E],[1.246,E],[1.246,U],[1.004,U]]);for(const B of[-1,1])s.box(.082,F+.015*B,.042,.126,.0041,.007,B>0?d:4737606,[B*.26,0,0]),s.box(.082+.063*B,F,.042,.003,.033,.006,ze,[0,B*.31,0]);s.box(.082,F+.019,.045,.133,.0016,.019,ue,[-.22,0,0]);for(const B of[-1,1])l(.082+.059*B,F-.018,.043,.0016);k(-.15,F,.024,.016,P?x:h,P*.93-.71),l(.158,F,.034,.005)}for(const P of[-1,1])for(const F of[-1,1])l(.178*P,.078*F,.013,.0055);s.tube(0,.096,.028,.007,.343,ze,10,[0,Math.PI/2,0]);for(const P of[-1,1]){s.hull([[.005,.016,-.088,.085,.28,.186*P],[.026,.014,-.079,.081,.25,.186*P]],9147278);for(const F of[-.069,0,.068])s.tube(.186*P,F,.028,.0092,.006,4737346,12),l(.186*P,F,.031,.0061)}})});for(const P of[-1,1]){S(P<0?0:2,.413*P,P<0?.863:.852,-3.997,-P*.426,.254,.247),r(.418*P,.835,-4.102,[-.236,-P*.414,0],()=>{o.hull([[-.23,.209,-.293,.234,.057],[.053,.221,-.29,.245,.084],[.081,.207,-.267,.237,.077]],7502711),s.box(0,-.179,.094,.413,.048,.024,P<0?10132367:8554115)});const F=[[.104,1.214,-4.141],[.225,1.201,-4.096],[.349,1.169,-4.03],[.527,1.126,-3.963],[.64,1.092,-3.915],[.704,1.003,-3.873],[.751,.906,-3.847],[.786,.724,-3.824]],E=[[0,1.195,-3.819],[.136,1.191,-3.82],[.193,1.183,-3.83],[.216,1.175,-3.846],[.238,1.169,-3.901],[.336,1.162,-3.916],[.45,1.133,-3.871],[.557,1.104,-3.831],[.608,1.076,-3.808],[.646,1.021,-3.77],[.707,.935,-3.714],[.725,.821,-3.696]],U=E.map(([H,X,Y])=>{const ee=H<.212?.277:.261,ae=[[-ee,.008],[-.09,.003],[-.035,0],[-.012,-.001],[0,-.007],[.006,-.016],[.005,-.026],[-.004,-.034],[-.015,-.036],[-.031,-.029],[-.104,-.02],[-ee,-.031]];return(P>0?ae:ae.reverse()).map(([he,Ee])=>L(P*H,X+Ee,Y+he))});o.surface(U,1644826),o.hose(E.map(([H,X,Y])=>[P*H,X-.019,Y+.006]),.0041,3749426,8,52);const B=F.map(([H,X,Y])=>[P*H,X,Y]),K=F.map(([H,X,Y])=>{const ee=[[0,0],[-.014,.012],[-.128,.02],[-.281,-.004],[-.406,-.063],[-.338,-.103],[-.162,-.066],[-.021,-.042],[.001,-.028]];return(P<0?ee.reverse():ee).map(([ae,he])=>L(P*H,X+he,Y+ae))});o.surface(K,d),o.box(P*.48,.989,-4.263,.48,.189,.223,d,[0,-P*.3,-P*.12]),o.hose(B,.014,2369065,10,31),s.hose(B.map(([H,X,Y])=>[H,X-.014,Y+.001]),.0036,ze,6,24);const O=B.map(([H,X,Y])=>[H,X+.018,Y-.171]);o.hose(O,.012,ue,8,24);for(let H=0;H<6;H++){const[X,Y,ee]=B[H];s.beam([X,Y+.019,ee-.157],[X,Y+.02,ee-.21],.019,ze,.021),l(X,Y-.009,ee+.01,.004)}r(P*.326,1.102,-3.994,[-.151,-P*.324,-P*.18],()=>{o.box(0,0,-.021,.178,.085,.054,ue);for(let H=0;H<4;H++)for(let X=0;X<2;X++){const Y=(H-1.5)*.041,ee=(X-.5)*.036;s.box(Y,ee,.009,.039,.032,.009,ze),o.box(Y,ee,.016,.035,.027,.008,H===1&&X===0?4795655:1580321);const ae=(P>0?["ANT","RCS","ALT","OIL","GEN","PWR","COM","LCK"]:["SYNC","BUS","LOX","AIR","CAB","FAN","RES","AUX"])[X*4+H];f.mark(ae,Y,ee,.0208,.03,.013,H===1&&X===0?M:"#babdb7",H===1&&X===0?1.24:.155)}}),r(.658*P,.797,-3.794,[-.302,-P*.68,0],()=>{o.hull([[-.081,.099,-.192,.169,.21],[.036,.095,-.189,.156,.26]],r0),s.box(0,0,.038,.172,.301,.012,P<0?6842722:10596532);for(let H=0;H<2;H++){const X=.069-H*.146,Y=P>0?-.017:0,ee=P>0?.046:.06;P<0?o.box(0,X,.044,.15,.135,.016,ue):s.box(Y,X+.06,.045,.091,.016,.003,r0),z(Y,X,.059,ee,H+(P>0?2:0));for(let ae of[-1,1])for(let he of[-1,1])l(Y+ee*ae,X+he*ee*.92,P<0?.052:.045,.0044);if(P>0){f.mark(H?"D.C.":"HYD",Y,X+.06,.047,.037,.013),k(.057,X+.021,.047,.015,H?x:E1,H?.74:-.37),s.tube(.057,X-.022,.049,.013,.009,ze,14),s.tube(.057,X-.022,.057,.009,.013,H?6362115:12567227,16);for(const ae of[-1,1])l(.07*ae,X-.061,.047,.004)}}}),P<0&&r(-.57,1.102,-3.987,[-.198,.438,.18],()=>{o.hull([[-.077,.089,-.055,.058,.21],[.002,.083,-.05,.045,.24]],r0),s.box(0,0,.003,.154,.085,.005,5857637),s.box(.027,0,.008,.083,.078,.007,ue),s.barrel(-.038,0,[[.003,.035],[.015,.036],[.019,.033],[.018,.026]],h,24),o.tube(-.038,0,.015,.026,.004,ue,24),s.barrel(-.038,0,[[.017,.023],[.021,.023],[.026,.018],[.028,.009]],13932054,20,!0),s.tube(-.04,.002,.028,.008,.002,16768880,16),k(.026,.004,.011,.021,E1,.65),f.mark("MAP",.028,-.027,.013,.029,.012);for(const H of[-1,1])for(const X of[-1,1])l(.071*H,.035*X,.008,.0036)});const G=[[.805,.818,-3.563],[.802,.992,-3.649],[.772,1.09,-3.757],[.719,1.126,-3.92],[.584,1.117,-4.122]];for(let H=0;H<4;H++)o.hose(G.map(([X,Y,ee])=>[P*(X+.014*H),Y+.009*H,ee-.018*H]),.0081,H===1?ze:ue,7,16);r(.727*P,1.005,-3.812,[.084,-P*.626,.022*P],()=>{o.box(0,0,-.036,.088,.185,.052,r0),s.hose([[-.027,-.069,-.02],[-.029,-.068,.026],[-.023,.039,.042],[0,.072,.033],[.025,.059,-.02]],.012,H=>P>0?H<8||H>30?x:d:H>=9&&H<=27&&H%4<2?ue:v,16,38);for(const H of[-1,1])s.tube(H*.026,H*.066,-.013,.019,.017,ze,16);f.mark(P>0?"SEAL":"PULL",0,-.05,-.008,.044,.014,M)}),o.box(.912*P,.867,-3.16,.19,.358,2.107,r0),s.box(.908*P,1.014,-3.24,.064,.053,1.61,ze),o.box(.688*P,.765,-3.087,.342,.235,1.211,ze),o.box(.665*P,.888,-3.12,.277,.019,1.167,ue);const W=P<0?["AIR","CAB","AUX","RCS","SYNC","RES","BUS","FAN","NAV  1","PWR"]:["COM","PWR","ANT","LCK","GEN","AIR","LOX","ALT","OIL","FAN"];for(let H=0;H<10;H++){const X=-3.641+H*.116-(H<2?.011:0);H>=2&&H<=(P<0?4:6)||(r(P*.677,.903,X,[-Math.PI/2,0,0],()=>{o.box(0,0,-.011,.259,.11,.022,H%4?r0:d);for(const Y of[-1,1])l(Y*.115,.035,.001,.004);if(f.mark(W[H],0,.039,.001,.067,.016,"#babdb7",.49),s.box(0,.026,.001,.211,.0016,.0012,st),(H+P+2)%4===0){k(-.058,-.009,.003,.027,st,H*.75),k(.064,-.009,.003,.022,h,-H*.34);for(let Y=0;Y<8;Y++){const ee=Y*.571-.276;s.box(-.058+.036*Math.cos(ee),-.009+.036*Math.sin(ee),.001,.007,.0016,.0018,E1,[0,0,ee])}return}for(let Y=0;Y<3;Y++){const ee=(Y-1)*.078,ae=-.012;s.tube(ee,ae,.004,.021,.008,x,6),s.barrel(ee,ae,[[.008,.016],[.014,.014],[.017,.009]],b,12,!0);const he=(Y*7+H*3+P)%5<2?.33:-.31;s.at(ee,ae,.016,[he,0,.028*P],()=>{s.barrel(0,0,[[0,.005],[.023,.004],[.031,.006],[.042,.007],[.044,.005]],Y===0&&H%3===0?Po:h,10,!0)}),(H+Y)%4===0&&c.tube(ee,-.041,.002,.004,.004,H%3?Er:Ns,8)}if(H===3||H===7)for(const Y of[-1,1])s.hose([[.027*Y,-.043,0],[.027*Y,-.038,.047],[.027*Y,-.011,.063],[.027*Y,.018,.044],[.027*Y,.022,0]],.003,Po,6,10)}),s.box(.892*P,1.043,X,.036,.015,.078,H%4===0?Po:h4(H)))}const Q=(H,X,Y)=>Array.from({length:18},(ee,ae)=>{const he=ae*Math.PI/34;return[P*H*Math.cos(he),1.088+X*Math.sin(he),Y-.126*Math.sin(he)]});o.hose(Q(.841,.928,-3.813),.059,d,12,30),s.hose(Q(.82,.9,-3.761),.036,ze,10,28),o.hose(Q(.784,.861,-3.797),.016,ue,8,29),s.hose(Q(.766,.845,-3.796),.005,ze,8,34),o.hose(Q(.845,.932,-3.743),.015,ue,8,31);for(const[H,X,Y]of Q(.819,.901,-3.725))l(H,X,Y,.0063);const $=Q(.846,.912,-3.864);o.hose($,.022,r0,10,31),s.hose(Q(.833,.894,-3.862),.005,ze,8,32),o.hose([[P*.668,1.646,-3.882],[P*.623,1.732,-3.774],[P*.52,1.855,-3.39],[P*.406,1.938,-2.83],[P*.336,1.914,-2.285]],.022,ue),s.hose([[P*.828,1.14,-3.811],[P*.856,1.182,-3.41],[P*.886,1.166,-2.971],[P*.834,1.12,-2.329]],.015,h);const J=P*.575,oe=1.598,be=-3.834;s.hose([[P*.667,1.662,-3.82],[P*.661,1.675,-3.868],[P*.606,1.628,-3.891],[J,oe,be-.017]],.009,9210494,10,18),r(J,oe,be,[.229,-P*(P>0?.317:.291),-P*.741],()=>{s.hull([[-.043,.038,-.021,.024,.32],[-.026,.078,-.036,.035,.34],[-.007,.091,-.044,.045,.28],[.002,.09,-.044,.044,.32]],5790036),o.hull([[.001,.089,-.043,.043,.33],[.007,.087,-.041,.041,.33]],ue);const H=.082,X=.036,Y=.011,ee=[[-H+Y,-X],[H-Y,-X],[H,-X+Y],[H,X-Y],[H-Y,X],[-H+Y,X],[-H,X-Y],[-H,-X+Y]];u.face(ee.map(([ae,he])=>L(ae,he,.0073)),16777215,ee.map(([ae,he])=>[2.5+.5*ae/H,.5+.5*he/X]));for(let ae=0;ae<8;ae++){const he=ee[ae],Ee=ee[(ae+1)%8];s.beam([...he,.0077],[...Ee,.0077],.0019,ae===0?9670008:7829619,.002)}for(const ae of[-1,1])l(ae*.081,.035,.004,.0034),s.tube(ae*.091,0,-.009,.008,.009,ze,12,[0,Math.PI/2,0])}),r(P*.665,1.672,-3.858,[-.16,-P*.24,P*.69],()=>{s.hull([[-.051,.046,-.068,.108,.312],[.031,.04,-.056,.072,.22]],x),o.box(0,.017,.032,.044,.087,.013,d);for(const H of[-.027,.047])l(0,H,.041,.009)});for(let H=0;H<2;H++){const X=Q(.836+.008*H,.916+.012*H,-3.719);if(o.hose(X,.0064,H?ue:3746851,7,38),H===1)for(let Y=1;Y<17;Y+=3){const[ee,ae,he]=X[Y];s.box(ee,ae,he+.005,.023,.012,.014,Y===4?x:ze,[0,0,P*Y*Math.PI/34])}}r(P*.804,1.242,-3.734,[-.141,-.139*P,.213*P],()=>{s.box(0,0,0,.046,.124,.012,x),o.box(0,-.002,.008,.04,.095,.007,ue),l(0,.053,.009,.0039),l(0,-.056,.009,.0039);for(let H=0;H<11;H++){const X=.002+H%3*.0011;s.box(0,-.033+H*.005,.012,X*(H%4+3.76),.0017,9e-4,H===7?v:h)}f.mark(P<0?"SEAL":"LCK",0,.033,.012,.034,.012,"#babdb7",.31)});for(let H=0;H<11;H++)l(.78*P,1.012,-3.7+H*.123)}const R=Vt(2048,128,(P,F,E)=>{P.fillStyle="#191b1a",P.fillRect(0,0,F,E),P.textAlign="center",["TRIM","RCS","SYNC","DOCK","COM 1","COM 2","PWR","AUX","NAV","CAB","OXY","BAT","GEN","BUS","FAN","AIR"].forEach((U,B)=>{P.fillStyle=B===3?"#ffad4e":"#bfc8af",P.font="bold 34px Menlo",P.fillText(U,64+128*B,49),P.fillRect(128*B+14,63,100,4),P.font="bold 26px Menlo",P.fillText(B%3===0?"AUTO":"ON",64+128*B,103)})}),w=new te;for(const P of[-1,1]){B0(o,s,c,w)(.413*P,.547,-3.901,[-.491,-P*.415,0],()=>{o.box(0,0,-.046,.436,.271,.108,r0),s.box(0,0,.013,.419,.241,.011,P<0?3423033:5724501),w.face([L(-.196,.03,.023),L(.196,.03,.023),L(.196,.097,.023),L(-.196,.097,.023)],16777215,[[P<0?0:.5,0],[P<0?.5:1,0],[P<0?.5:1,1],[P<0?0:.5,1]]);for(let E=0;E<8;E++){const U=(E-3.5)*.048;s.tube(U,-.028,.026,.024,.022,ue,10),s.tube(U,-.028,.04,.017,.019,st,10),s.tube(U,-.014,.068,.009,.06,E1,10,[-.61,0,0]),c.box(U,-.087,.024,.039,.008,.009,E%4?Er:Ns),(E===3||E===4)&&s.box(U+P*.024,-.03,.062,.008,.078,.083,Po)}for(let E of[-1,1])for(let U of[-1,1])l(.201*E,.105*U,.021)}),r(.753*P,1.057,-3.722,[-.19,-P*.681,-P*.056],()=>{s.hull([[-.072,.072,-.139,.146,.32],[-.024,.068,-.129,.119,.26]],ze),o.box(0,0,-.019,.106,.163,.013,ue),s.barrel(0,.036,[[-.017,.049],[.011,.047],[.023,.039]],h,32,!0),o.tube(0,.036,.023,.029,.012,ue,24),s.barrel(0,.036,[[.029,.022],[.032,.021],[.033,.017]],x,24,!0),s.lathe(0,.036,[[.032,.018],[.04,.018],[.043,.015]],st,6),o.tube(0,.036,.043,.008,.001,ue,6);for(let E=0;E<3;E++){const U=E*2.094+P*.44;l(.035*Math.cos(U),.036+.035*Math.sin(U),.023,.0034)}for(const E of[-1,1])l(.054*E,-.091,-.015,.007);P<0?(s.hose([[0,.033,.033],[-.01,-.013,.063],[-.008,-.193,.083],[0,-.213,.078]],.015,E=>E>=10&&E<34&&E%5<2?ue:v,18,44),s.box(0,-.179,.101,.069,.043,.018,Po),f.mark("OPEN",0,-.179,.112,.052,.02)):(s.tube(0,-.041,.016,.024,.06,ze,10),s.box(.012,-.065,.048,.033,.08,.029,st,[.08,.1,.31]),f.mark("OXY",0,-.1,-.01,.052,.019,M))});const F=[[P*.729,.917,-3.856],[P*.81,1.003,-3.706],[P*.834,1.087,-3.594],[P*.843,1.052,-3.481],[P*.835,.876,-3.332]];o.hose(F,.022,ue,8,27),s.hose(F.map(([E,U,B])=>[E+.025*P,U,B-.018]),.008,P<0?x:10586468);for(let E=0;E<6;E++){let U=E*.108;s.box(.854*P,1.011,-3.697+U,.054,.037,.034,E%4===1?Po:ze)}}w.mesh(a,new yn({map:R}),!1),o.tube(0,.54,go.z,.11,.122,ue,24,[Math.PI/2,0,0]);for(let P=0;P<5;P++)o.tube(0,.576+P*.011,go.z,.105-P*.013,.009,ze,19,[Math.PI/2,0,0]);const m=Z3(a,e);o.tube(0,go.y-.006,go.z,.031,.078,ze,18,[Math.PI/2,0,0]);const y=s4(a,m,o,s,e);o.hull([[-4.621,.139,1.101,1.212],[-4.337,.189,1.092,1.205],[-4.094,.174,1.112,1.182]],r0);for(const P of[-1,1]){const F=[[P*.171,1.147,-4.123],[P*.187,1.217,-4.181],[P*.195,1.329,-4.211],[P*.201,1.538,-4.274],[P*.194,1.57,-4.281]];s.hose(F,.008,5658186,10,24);const E=F.map(([U,B,K],O)=>{const G=[.025,.031,.024,.015,.007][O],W=[[-G,-.01],[G,-.01],[G,.018],[.58*G,.026],[-.47*G,.024],[-G,.011],[-G,-.01]];return(P===1?W.reverse():W).map(([Q,$])=>L(U+P*(Q+.01),B,K+$))});o.surface(E,2368803),s.box(.209*P,1.31,-4.183,.027,.178,.036,4475216,[-.237,0,-.045*P]);for(const U of[1.256,1.347,1.411,1.531])l(.21*P,U,-4.15-.25*(U-1.25),.0063);o.hose(F.map(([U,B,K])=>[U+P*.01,B,K-.008]),.012,ue,8,16),o.beam([.186*P,1.179,-4.167],[.204*P,1.4,-4.218],.026,r0,.056),s.beam([.133*P,1.186,-4.088],[.183*P,1.286,-4.199],.013,st,.014,8);for(let U=0;U<3;U++)l(P*(.184+U*.004),1.21+U*.061,-4.142-U*.019,.0051);s.box(.171*P,1.19,-4.135,.066,.041,.049,11909293,[-.08,0,-P*.129]),s.beam([.037*P,1.178,-4.075],[P*.169,1.187,-4.113],.023,12040366,.009);for(let U=0;U<3;U++)l(P*(.058+U*.033),1.181+.002*U,-4.075-.009*U,.0043);l(P*.161,1.193,-4.11,.0081)}r(0,1.195,-4.273,[Math.PI/2,0,0],()=>{s.barrel(0,0,[[-.027,.118],[-.015,.133],[.025,.14]],ze,36),o.tube(0,0,-.016,.115,.017,3425846,32),o.tube(0,0,-.023,.097,.006,5587228,32),s.barrel(0,0,[[-.025,.086],[-.035,.081],[-.036,.078]],10059842,48),o.barrel(0,0,[[-.054,.121],[-.048,.132],[-.018,.132]],d,42),s.barrel(0,0,[[-.022,.094],[-.049,.109],[-.054,.121]],ue,42);for(let P=0;P<5;P++){let F=.103+P*.005;o.barrel(0,0,[[-.024-.005*P,F],[-.026-.005*P,F-.002]],ue,40)}}),c4(a,i.tex,e.probe,e.noise),f.finish(a),o.box(0,1.991,-3.785,.433,.107,.222,r0),s.box(0,1.961,-3.667,.391,.073,.058,ze);for(let P=0;P<8;P++){const F=(P-3.5)*.044;o.box(F,1.966,-3.63,.037,.043,.027,ue),c.box(F,1.952,-3.621,.018,.016,.018,P%3?f4:Ns)}o.fair([[-2.356,.722,.437,1.208],[-2.317,.831,.399,1.288],[-2.128,.822,.391,1.272],[-2.014,.701,.443,1.184]],ue,.55,30),o.fair([[-2.681,.278,.596,1.299],[-2.643,.316,.569,1.421],[-2.474,.294,.608,1.415],[-2.374,.232,.698,1.299]],r0,.49,24),o.fair([[-2.824,.108,1.395,1.629],[-2.791,.176,1.332,1.664],[-2.723,.208,1.256,1.692],[-2.655,.211,1.244,1.68],[-2.631,.18,1.277,1.648]],3685173,.518,32,3),o.fair([[-2.692,.216,1.25,1.68],[-2.661,.226,1.238,1.709],[-2.548,.212,1.199,1.704],[-2.494,.186,1.148,1.657]],2434857,.56),o.fair([[-2.481,.293,.919,1.55],[-2.432,.32,.83,1.603],[-2.305,.269,.931,1.579],[-2.267,.228,1.079,1.523]],d,.457);for(let P=-2;P<=2;P++){const F=-2.425+P*.042;s.box(0,1.603,F,.357,.015,.024,P%2?ue:6907479)}for(const P of[-1,1]){const F=(U,B,K)=>[U*P,B,K];s.box(P*.206,1.079,-2.697,.103,.736,.049,6182211,[0,0,-.114*P]),s.box(P*.222,1.186,-2.723,.118,.078,.037,st),s.hose([F(.184,1.312,-2.748),F(.188,1.576,-2.748),F(.151,1.659,-2.751),F(.076,1.683,-2.751),F(0,1.689,-2.751)],.005,9012336,6,20),o.fair([[-2.761,.022,1.31,1.465,0,.248*P],[-2.682,.051,1.278,1.527,0,.236*P],[-2.573,.061,1.039,1.624,0,.225*P],[-2.423,.022,.882,1.553,0,.259*P]],4606277,.645,16);for(let[U,B]of[[1.406,-2.661],[1.518,-2.584],[1.344,-2.553]])s.tube(.282*P,U,B,.023,.023,ue,12,[0,Math.PI/2,0]),s.tube(.296*P,U,B,.013,.012,11116422,6,[0,Math.PI/2,0]);for(let U=0;U<4;U++){const B=.296+U*.033,K=[F(.159+U*.026,1.52,-2.601),F(B,1.61-.027*U,-2.536),F(B+.059,1.473,-2.404),F(.41+.038*U,1.374,-2.272),F(.43+.048*U,1.281,-2.193),F(.46+.048*U,1.156,-1.847)];s.hose(K,.014,[7827555,4080449,2500392,9725761][U],8,23),s.beam(K[2],F(B+.07,1.446,-2.38),.039,ze,.039,9)}const E=P*.292;o.fair([[-2.292,.154,1.068,1.41,0,E],[-2.17,.161,1.073,1.451,0,E],[-1.987,.148,1.078,1.418,0,E],[-1.84,.129,1.025,1.323,0,E]],3685181,.398,18);for(let U=0;U<9;U++)s.box(E,1.442-U*.004,-2.192+.026*U,.221,.016,.012,U%4===0?ze:ue,[.14,0,0]);for(let U=0;U<5;U++){const B=P*(.339+U*.073);s.tube(B,1.148,-2.371,.032,.075,U===2?st:r0,12),s.tube(B,1.148,-2.416,.023,.017,U===2?Po:ze,9)}s.hose([F(.68,.978,-2.307),F(.691,1.203,-2.274),F(.57,1.264,-2.065),F(.49,1.186,-1.721)],.031,ze,9,16)}const g=[o.mesh(a,e.deck),s.mesh(a,e.trim)],A=g.map(({geometry:P})=>{const F=P.index.array,E=P.attributes.position,U=[],B=[];for(let K=0;K<F.length;K+=3)(Math.max(E.getY(F[K]),E.getY(F[K+1]),E.getY(F[K+2]))>.867?U:B).push(F[K],F[K+1],F[K+2]);return F.set(U),F.set(B,U.length),U.length});c.mesh(a,e.lights,!1);const C=l4(i.tex,e);u.mesh(a,C,!1);const D=a.children.filter(P=>!g.includes(P)),q=n4(a,e),I=new rs,V=new De;function j(P){if(!p.visible)return;V.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse).multiply(a.matrixWorld),I.setFromProjectionMatrix(V,P.coordinateSystem,P.reversedDepth);let F=1/0,E=0;for(const U of p.userData.slices)I.intersectsBox(U.bounds)&&(F=Math.min(F,U.start),E=U.end);E===0?p.visible=!1:p.geometry.setDrawRange(F,E-F)}let _=-1;function N(P,F,E,U,B=!1){m.rotation.set(Di(F.spin),0,Ei(F.spin));const K=P>.43||B;for(let O=0;O<g.length;O++)g[O].geometry.setDrawRange(0,K?1/0:A[O]);for(const O of D)O.visible=K;K&&p.geometry.setDrawRange(0,1/0),q.animate(F,E,P),K&&y(),K&&E-_>1/30&&(i.update(F,E,U),_=E)}return{home:a,show:N,panel:C,breakers:p,trimParts:g,selectRacks:j,helmet:q.helmet}}function h4(t){return t%3===0?8487815:3751231}function p4(t,e,a){const{place:o}=t,s=6580592,c=11645353;e.tube(79,-57,21,11.14,16.7,s,24,[0,1.571,0]);for(const u of[-1,1])e.beam([61,-57+u*26,-2],[85,-57+u*5,21],2.36,c),e.beam([59,-57+u*26,42],[85,-57+u*5,21],1.71,s);o(85,-57,21,[.034,1.386,.183],()=>ji(t,e,a))}function ji(t,e,a){const{place:o,film:s,cells:c}=t,u=15000280,p=11645353,f=2304048,r=6580592,i=13736786,n=ie(9643);function l(h){const b=h*32.6;e.beam([0,h*7.6,68],[0,b,68],.634,p,.634,8);for(const M of[-1,1])e.beam([M*3.6,h*8,66.7],[.43*M,b,68.3],.36,r),e.beam([M*1.7,h*9,67],[0,h*12.7,68],.27,i);e.tube(0,h*13.5,68,1.31,2.7,r,12,[1.571,0,0]);const v=a?-1.126:h<0?.104:-.036,x=a?0:h<0?-.173:.417;o(0,b,68,[x,v+h*.084,h*.129],()=>{const k=(z,S,T)=>L(S*Math.cos(z),S*Math.sin(z),T);for(let z=0;z<14;z++){const S=z*Z/14,T=(z+1)*Z/14,R=k(S,16.14,-.076);e.beam([0,0,.123],R.toArray(),.183,z%2?p:f,.239);for(let w=0;w<2;w++){const m=S+(T-S)*w/2+.002,y=m+(T-S)*.5-.004,g=w===0?-.073:.338,A=w===0?.338:-.073;for(let C=0;C<4;C++){const D=1.92+C*3.473,q=D+3.405,I=[k(m,D,g),k(m,q,g),k(y,q,A),k(y,D,A)],V=[[0,D/17.2],[0,q/17.2],[q/78,q/17.2],[D/78,D/17.2]];c.coat(()=>c.face(I,se(w?10507024:6893833,n(.75,1.21)),V)),c.face(I.reverse(),se(3421512,n(.575,1.19)),V.reverse())}}e.beam(R.toArray(),k(T,16.14,-.076).toArray(),.125,i)}e.tube(0,0,.18,2.021,.84,f,20),s.tube(0,0,.74,1.71,.375,p,16),e.tube(0,0,1,1.037,.34,r,12)})}e.barrel(0,0,[[-4,8.9],[1,9.64],[1.8,7.52],[5,7.48],[5.57,9.16],[6,9.16],[8,7.36]],r,28,!0);for(let h=0;h<12;h++)o(0,0,0,[0,0,h*Z/12],()=>{e.box(0,8.24,3.51,1.76,1.47,4.76,h%3?f:i)});e.tube(0,0,33.8,10.94,43.68,f,32),s.barrel(0,0,[[7,7.62],[9.34,10.4],[12.18,11.55],[12.75,11.73],[13.2,11.3]],p,36,!0);for(let h=0;h<6;h++){const d=12.93+h*7.051;s.coat(()=>{s.barrel(0,0,[[d,11.19],[d+.29,11.959],[d+1.43,12.11],[d+5.35,12.17],[d+6.29,12.01],[d+6.69,11.21]],(b,v)=>se(b===0||b===4?r:v===12&&h<2?10504752:u,.946+.046*Math.cos(v*.74+h)),48)}),e.barrel(0,0,[[d+.52,12.09],[d+.667,12.09]],r,32)}for(let h=0;h<4;h++)o(0,0,0,[0,0,Z*h/4-.47],()=>{e.box(0,12.034,34,1.13,.62,42.5,r);for(const d of[-.43,.43]){e.tube(d,12.49,34,.166,41.9,p,7);for(let b=0;b<6;b++)e.box(d,12.531,16+b*7.05,.48,.33,.561,f)}s.box(0,12.77,38,1.58,.59,4.92,h%2?i:p),e.box(0,13.03,37.25,1.4,.31,.982,f)});s.barrel(0,0,[[54.9,11.56],[55.65,11.78],[58,10.47],[59.8,8.81],[60.11,7.26]],p,36,!0),e.tube(0,0,64.9,7.87,11.7,f,24);for(let h=0;h<12;h++)o(0,0,0,[0,0,h*Z/12+.09],()=>{const d=n(63,66.8);s.box(0,8.13,d,3.71,n(1.13,2.86),n(4.9,8.27),h%4?5915438:r,[.045,.038,.078]),e.box(0,9.5,d,2.49,.46,3.1,f,[.045,.038,.078]);for(const b of[-1,1])e.hose([[b*1.84,8.1,58.6],[b*.63,10.1,60.9],[b*1.8,10.66,d],[b*1.72,10.1,68.3],[b*.88,9.3,70.2]],b>0?.23:.165,b<0?p:f,5,8);e.beam([-1.81,9.08,57.8],[1.8,9.71,70.1],.287,p),h%3===0&&(e.box(0,9.64,65,2.43,2.44,4.28,r),e.tube(0,11,65,.831,1.65,f,10,[1.571,0,0]),a?.tube(0,11.92,65,.713,.28,se(h%2?15161379:13956863,3.36),10,[1.571,0,0])),e.hose([[1.53,9.3,54.4],[.65,11.69,57.5],[1.92,11,61.24],[1.61,10.7,67.45],[.76,8.74,72]],.246,h%3?f:p,5,8)});e.barrel(0,0,[[68.9,7.04],[70.39,9.5],[71.61,9.5],[72,8.31],[72.46,6.21]],r,24,!0),s.tube(0,0,72.82,5.91,.82,i,24),e.tube(0,0,73.29,4.52,.21,f,24);for(let h=0;h<6;h++)o(0,0,0,[0,0,h*Z/6],()=>{e.barrel(0,3.5,[[73,1.31],[73.85,.91],[75.124,1.18],[76.1,1.46],[76.08,1.29],[74.1,.72]],r,14)});for(const h of[-1,1])l(h)}const m4=L(423,1576,1681),v4=new ge().setFromEuler(new y1(-.47,-.724,.124,"YXZ"));function x4(t,e){const a=new Re;a.position.copy(m4),a.quaternion.copy(v4),t.add(a);const o=new te(3.7,3245),s=new te(6.9,875),c=new te(2.5),u=new te(1.92,9299),p=new te(1.26,838),f=B0(o,s,c,u,p),r=ie(84521),i=14013385,n=10065808,l=7961986,h=3355194,d=11824163,b=1118745,v=[-1,1],x=Z*.25;for(const w of v)for(const m of v)o.box(0,w*1.55,m*1.53,126,.19,.17,n);for(let w=0;w<36;w++){const m=(w-17.5)*3.5;for(const g of v){const A=(w%2*2-1)*1.54;o.beam([m-1.75,A,1.53*g],[m+1.75,-A,1.53*g],.122,i),o.beam([m-1.75,1.55*g,A],[m+1.75,1.55*g,-A],.131,l),o.box(m-1.75,0,1.53*g,.17,3.23,.16,i),w%3===0&&o.box(m-1.69,g*1.55,0,.32,.23,3.44,i)}if(w<2||w>33)continue;const y=w%2?1:-1;s.box(m,.24*y,0,3.37,1.24,1.74,h),r()<.69&&(u.box(m-.19,.71*y,1.06,2.94,1.47,.96,r()>.25?i:l),o.box(m-.08,.56*y,1.573,1.04,.88,.17,n),o.box(m+.79,.56*y,1.65,.79,.66,.23,h)),o.hose([[m-1.68,1.63,.97],[m-1.13,2.17,1.4],[m+1.22,1.92,1.55],[m+1.71,1.63,1]],.082,w%6?i:d)}for(const w of v){for(const[m,y]of[42.5,59].entries())f(y*w,0,0,[.737,m?.4:1.468,w*.004],()=>{o.tube(0,0,0,1.54,5.9,h,16,[0,x,0]);for(const g of v){o.tube(0,g*2.45,0,1.18,1.83,i,20,[x,0,0]),o.tube(0,g*3.18,0,.86,.77,d,20,[x,0,0]),o.box(0,g*17.95,0,.162,28.9,.2,l);const A=m?w:-w;o.box(0,g*3.79,A*.56,1.84,.71,.54,h),u.box(-.393,g*3.78,A*.822,.93,.67,.18,n);for(const C of v)o.hose([[C*.29,g*1.74,A*.79],[C*.66,g*2.61,A*1.49],[C*.68,g*3.37,A*1.22],[C*.56,g*3.74,A*.724]],.083,C===w?d:b,6,10),o.box(C*.15,g*18.044,A*.114,.061,28.58,.054,C===w?d:l);for(let C=0;C<28;C++){const D=g*(4.04+C),q=C%2?1:-1;o.beam([.192*q,D,A*.069],[-.192*q,D+g,A*.069],.046,C%5?l:d,.049),C%4===0&&o.box(0,D,A*.106,.481,.102,.082,C%12?n:h)}for(const C of v)o.beam([.223*C,g*4,-.17],[.223*C,g*32.28,-.17],.058,i),o.beam([.223*C,g*4,-.17],[6.89*C,g*32.28,-.17],.018,h);o.box(0,g*32.43,0,13.7,.22,.32,i);for(const C of v){const D=C*3.72;s.box(D,g*3.947,0,6.52,.76,.72,se(l,r(.78,1.17))),o.box(D+3.12*C,g*18.36,0,.062,28.1,.09,d),o.box(D+3.214*C,g*18.34,0,.048,28.11,.051,n);for(let q=0;q<14;q++){const I=(5.415+q*1.998)*g,V=Math.sin(q*.73)*.074+.023*(q%2);c.box(D,I,V,6.09,1.944,.032,se(m?3483952:3683140,r(.7,1.19)),[Math.cos(q*.73)*.026,0,0]),o.box(D,I-.97*g,V,6.18,.046,.059,q%7?7555108:d),o.box(D+3.134*C,I-.81*g,V*.5,.244,.17,.116,q%4===0?n:d),o.box(D-3.031*C,I-.76*g,V,.117,.405,.061,q%3===0?l:d)}}}});for(let m=-1;m<=1;m++){const y=w*(22.4+5.14*m);o.tube(y,1.497,.34,.684,4.62,n,12,[0,x,0]);for(const g of v)o.tube(y+g*1.87,1.497,.34,.777,.394,l,12,[0,x,0]),o.hose([[y+1.91*g,.83,.34],[y+1.91*g,1.03,1.31],[y+1.81*g,2.88,1.47],[y+1.89*g,3.52,1.17]],.075,i);f(y,1.53,.37,[3.784+m*.014+w*.046,.21*w+.064*m,.049*w],()=>{o.box(0,-11.45,0,.16,22.73,.12,h);for(let g=0;g<7;g++){const A=-1.978-g*3.113,C=.042*Math.sin(g*1.41+w*.47)+.057*(g%2),D=(g%2?.03:-.037)+.0019*m;p.coat(()=>p.box(0,A,C,4.89,2.995,.077,se(g%2?16185074:15922422,r(.987,1.024)),[D,0,0]));for(const q of v){o.box(q*2.384,A,C,.076,3.045,.14,i),o.box(q*2.23,A+1.535,C,.21,.13,.179,h),o.box(q*1.62,A+1.524,C,.38,.14,.129,l);for(let I=0;I<3;I++)o.box((.235+I*.934)*q,A,C-.074,.038,2.899,.06,n,[D,0,0])}o.box(0,A-1.4975,C,4.84,.061,.132,h)}})}for(let m=0;m<5;m++)o.tube(w*(33.4+m*.56),0,0,2.29-.39*(m%2),.47,m%2?h:n,18,[0,x,0]);for(let m=0;m<11;m++){const y=m*Z/11,g=2.12*Math.sin(y),A=2.12*Math.cos(y);u.box(w*34.54,g,A,1.79,.687,.493,m%4?l:i,[y,0,0]),o.hose([[w*32.63,g*.61,A*.61],[w*33.17,g,A],[w*35.83,g,A],[w*36.39,g*.71,A*.74]],.072,m%4?i:d,5,7)}}function M(w,m,y=!1){const g=w*.5,A=m;s.barrel(0,0,[[-g,m*.67],[-g+.4,m*.86],[-g+1,m],[g-1,m],[g-.41,m*.86],[g,m*.67]],y?n:i,28,!0);const C=Math.max(1,Math.round((w-2)/1.42));Zs(p,A+.047,-g+1,g-1,y?12827313:12304323,C);for(const D of v){for(const[q,I,V,j]of[[.02,.67,.42,h],[.23,.76,.14,n],[.88,1.03,.217,l],[1.2,1.087,.086,i]])o.tube(0,0,(g-q)*D,I*m,V,j,24);o.tube(0,0,(g+.19)*D,.579*m,.221,n,24),o.tube(0,0,(g+.32)*D,.468*m,.086,b,24),o.tube(0,0,(g+.357)*D,.391*m,.11,l,24)}for(let D=0;D<12;D++){const q=D*Z/12;f(0,0,0,[0,0,q],()=>{const I=m+.118;o.box(0,I,0,D%4===0?.228:.061,.088,w-1.8,D%3?l:i);for(let V=0;V<3;V++){const j=r(-.65,.65)*(g-1);if(D%2===0){const _=r(.24,.59);s.box(.16,I+.12,j,.47,_,.72,V===0?n:i),o.box(.16,I+.11+_*.51,j,.264,.042,.4,V%2?d:h)}else o.hose([[-.27,I,j-.51],[-.27,I+.17,j-.43],[-.27,I+.17,j+.43],[-.27,I,j+.51]],.036,r()<.07?d:i,5,5)}})}}f(0,-1,4,[-x,0,0],()=>M(13,2.48)),f(0,12.36,4,[-x,0,0],()=>M(12.7,2.13,!0)),f(0,-14,4,[x,0,0],()=>M(11.865,2.15,!0)),f(0,-6.3,8.1,[0,0,0],()=>M(6.64,1.89)),f(-8.4,-6,4,[0,x,0],()=>M(12.4,2.09)),f(7.52,-6,4,[0,x,0],()=>M(10.88,1.99,!0)),f(0,8.1,-2.1,[0,0,0],()=>M(8.85,1.81));for(const w of v){for(let m=0;m<7;m++){const y=w*(2.2+m*1.89);u.box(y,1.99,.16,1.81,r(1.1,1.82),2.11,m===6?d:n),s.box(y-.41,3.08,.6,.688,.54,.862,h),o.beam([y,1.65,1.33],[y+.62,3.16,1.34],.123,i)}f(0,22.26,3.86,[0,0,.1],()=>{o.box(w*7.32,0,0,.12,3.81,.12,n);for(let m=0;m<5;m++)c.box((m*2.13+2.1)*w,0,0,2.071,3.76,.09,3687256)})}for(let w=0;w<27;w++){const m=-18+w*1.38,y=r(1.8,2.39),g=(w%2===0?1:-1)*y,A=r(.47,1.36);u.box(g,m,3.1,r(.71,1.17),A,r(1.18,2.41),w%7===0?d:n),s.box(g,m,1.89,.89,A*.82,.61,w%4===0?h:i),o.hose([[g-.2,m-.8,1.71],[g-.64,m,1.33],[g-.78,m+.96,1.48],[g-.38,m+1.37,1.89]],.045,w%4===0?d:l),w%3===0&&o.tube(g+.31,m,1.54,.372,.66,h,12)}for(const w of[-36,-22,-4,6,18,31]){s.box(w,.81,-2.2,2.32,2.47,1.244,i);for(let m=0;m<5;m++)o.tube(w-.92+m*.45,.82,-2.96,.18,.53,m%3===0?n:h,9);o.tube(w,1.96,-2.43,.45,1.24,h,14,[x,0,0]),o.tube(w,3.74,-2.43,.048,3.57,b,8,[x,0,0])}o.beam([2,2,3],[6,8,6],.39,i,.39,9),o.beam([6,8,6],[4,13,9],.39,i,.39,9);for(const w of[[2,2,3],[6,8,6],[4,13,9]])o.tube(...w,.48,.84,n,16);f(-15.7,-6,4,[0,-x,.17],()=>{s.barrel(0,0,[[-1.7,1.71],[-1.27,1.71],[-.56,.836],[.13,.89],[.55,1.87],[3.6,1.91],[4.73,1.54],[5.06,1.33]],h,24,!0),u.barrel(0,0,[[.38,1.81],[.79,1.936],[1.47,2.01],[2.9,2.09],[3.14,1.97]],i,26);for(let w=0;w<18;w++)f(0,0,0,[0,0,w*Z/18],()=>{const m=2.017+r(.012,.058);if(o.tube(0,m,1.91,.047,2.56,w%3?n:d,6),w%2===0&&(u.box(.41,m-.029,1.42,.62,.235,.486,w%3?i:l),o.tube(.385,m+.1,3.62,.147,1.09,n,10)),w===4||w===13){o.tube(0,2.179,1.991,.427,1.549,h,10,[x,0,0]),o.box(0,5.12,1.991,.087,6,.097,n);for(let y=0;y<7;y++)c.box(0,3.23+y*.831,1.95,3.18,.8,.098,3356994)}})});for(const[w,m,y]of[[-22.8,2.83,1.86],[18,3.21,-2.3],[31.8,-2.07,1.27],[-7,-2.91,-1.41]]){o.box(w,m,y,5.19,.24,4.21,l);for(const g of v){o.beam([w-2.35,m,y+1.97*g],[w-.58,0,1.31*g],.174,n),o.beam([w+2.41,m,y+1.97*g],[w+.58,0,1.31*g],.174,i);for(let A=0;A<5;A++){const C=w+A*.98-1.96,D=y+g*.92,q=r(.6,2.67);u.box(C,m+.094+q/2,D,.934,q,1.72,r()<.18?d:i),o.tube(C,m+q+.21,D,.37,.4,l,9,[x,0,0]),o.hose([[C-.24,m+q+.19,D],[C-.23,m+q+.58,D],[C+.187,m+q+.62,D],[C+.2,m+q+.11,D]],.056,i,5,6),A%3===0&&o.box(C,m+q,D+g,.54,.721,.295,h)}}}const k=[[-5,1.1,-1.51],[-7.4,5.1,-4.32],[-1.3,9.47,-4.89],[7,8.75,-2.14],[11,5.47,-.11]];for(let w=1;w<k.length;w++){const m=k[w-1],y=k[w];o.beam(m,y,.37,i,.37,10),o.tube(...y,.63,.71,l,16),o.tube(y[0],y[1],y[2]+.39,.43,.14,d,12),o.tube(y[0],y[1],y[2]-.41,.43,.141,h,12)}o.hose(k.map(([w,m,y])=>[w,m+.164,y+.214]),.071,l,6,28);for(let w=0;w<3;w++)f([11.5,-14,-8][w],[5,3.88,-9][w],3,[w*.216-.17,-.28+w*.39,0],()=>{o.box(0,-1.35,-1.23,.39,3.16,.51,h),s.barrel(0,0,[[-.415,.5],[-.29,.87],[.044,1.362],[.32,1.61]],i,22),u.barrel(0,0,[[.32,1.61],[.202,1.45],[.043,1.156],[-.218,.511],[-.277,.025]],n,22,!0),o.tube(0,0,.433,.041,1.46,i),o.tube(0,0,1.058,.16,.25,h)});f(0,21.82,4,[-x,0,0],()=>{s.barrel(0,0,[[-3.31,1.42],[-2.58,1.88],[-2.06,1.916],[-1.74,1.91],[-1.53,1.34],[.76,1.31],[1.49,1.78],[2.37,1.56],[2.73,.947]],l,28,!0);for(let w=0;w<8;w++){o.tube(0,0,-1.52+w*.301,1.43+.066*(w%2),.127,w%3?n:i,22);const m=Z*w/8;f(1.57*Math.cos(m),1.57*Math.sin(m),-.21,[0,0,m],()=>{u.barrel(0,0,[[-.912,.095],[-.82,.268],[-.59,.355],[.69,.351],[.925,.151]],w%3?i:h,9,!0),o.tube(.322,0,0,.058,2.977,w%4?n:d,6)})}}),f(0,29.412,4,[-x,0,.104],()=>{s.barrel(0,0,[[-5.036,.85],[-4.659,.949],[-3.41,.945],[-3.095,1.374],[-2.28,1.73],[1.19,1.754],[1.81,1.19],[2.83,1.146],[3.28,1.529],[5.831,1.51],[6.519,.824]],h,24,!0);for(let w=0;w<12;w++){const m=Z*w/12;f(0,0,0,[0,0,m],()=>{const y=w%7===0?d:w%5?i:n;u.box(0,1.74,-.591,.887,.21,3.472,y),o.box(-.386,1.895,-.591,.044,.089,3.57,l),o.hose([[-.31,1.026,-3.66],[-.27,1.943,-2.314],[-.23,1.964,1.11],[-.299,1.257,2.17]],.065,n,5,7),o.tube(0,1.49,4.736,.12,2.68,w%2?l:h,6),w%3===0&&o.tube(0,1.411,6.13,.184,.61,n,10)})}for(const w of v){o.box(w*5.11,0,-2.53,8.62,.13,.126,i);for(let m=0;m<5;m++)c.box(w*(2.5+m*1.57),0,-2.47,1.53,.092,2.617,3622755,[.18,0,0]);o.tube(w*1.157,0,4.43,.199,1.06,n,10,[0,x,0])}o.tube(0,0,6.49,.762,.514,h,20),o.tube(0,0,6.71,.587,.21,b,16)});for(let w=0;w<22;w++){const m=3.31*(w-10.34),y=w%5?n:i;if(Math.abs(m)<4.9||w===3||w===19)continue;const g=-1.76-r(0,.26),A=r(-.53,.22);u.box(m,A,g,3.11,1.83,.489,y);for(let C=0;C<3;C++){const D=m-1.058+C*.989;o.box(D,A,g-.263,.864,1.53,.092,w%4&&C?y:l),(w+C)%4===0&&s.box(D,A-.41,g-.29,.668,.58,.166,h),o.hose([[D-.31,A-.71,g-.25],[D-.296,A+.225,g-.461],[D+.236,A+.272,g-.47],[D+.269,A-1.113,g-.137]],.037,C===1?d:i,5,6)}for(let C=0;C<3;C++){const D=-1.247-.179*C;o.beam([m-1.68,D,-1.755],[m+1.68,D,-1.755],.104,C%2?i:l,.104,6)}w%3===0&&(o.tube(m,-2.11,-1.86,.373,1.34,i,13,[x,0,0]),o.tube(m,-2.87,-1.86,.44,.314,l,13,[x,0,0]),o.tube(m,-3.28,-1.86,.032,1.389,h,6,[x,0,0]))}for(const[w,m,y]of[[6.912,-5.828,1.373],[-11.62,-5.92,1.197],[1.57,1.1,1.46]]){s.barrel(w,m,[[-3.23,.76*y],[-2.98,.98*y],[-1.711,y],[-1.13,.79*y],[1.179,.774*y],[2.16,1.071*y],[3.68,y]],i,22,!0);for(let g=0;g<4;g++)o.tube(w,m,-2.913+g*.415,y+.07,.142,g===2?h:n,22);o.tube(w,m,-3.231,.71*y,.093,l,22),o.tube(w,m,-3.302,.489*y,.084,b,22);for(let g=0;g<6;g++){const A=Z*g/6;o.tube(w+Math.sin(A)*y,m+Math.cos(A)*y,.311,.093,4.31,n,8)}}for(const w of v){const m=[9*w,-2.82,-1.81],y=[14*w,-5.52,-3.51],g=[15.01*w,-10.1,-1.88];o.beam(m,y,.33,i,.33,9),o.beam(y,g,.27,i,.27,9);for(const A of[m,y,g])o.tube(...A,.458,.79,l,12),o.tube(A[0],A[1],A[2]-.44,.366,.13,n,12);o.hose([m,[11*w,-4.37,-2.53],[14.21*w,-5.581,-3.49],[14.81*w,-8.29,-2.87],g],.072,d)}for(const w of v){const m=w<0?.74:.39;for(let g=0;g<10;g++){const A=w*(4.4+3.16*g),C=-2.9+.103*Math.cos(g*3.14);if(!(g===7&&w<0)){u.box(A,m,C,3.052,1.364,.57,se(i,r(.78,1.06)),[0,.02*w,.011]);for(const D of v){const q=m+.64*D;o.box(A,q,C-.304,3.065,.062,.095,g%4?n:l),o.box(A+1.29*D,m,C-.313,.046,1.392,.068,i),o.box(A+.62*D,q+.107*D,C-.313,.46,.19,.133,h)}if(g%3!==1&&o.hose([[A-1.21,m-.6,C-.34],[A-.92,m-.94,C-.71],[A-.49,m-1.2,C-.49],[A+.13,m-1.51,C+.24]],.062,g%2?n:d,6,7),g%4===2){s.box(A,m+.29,C-.434,1.04,.64,.36,l);for(let D=0;D<6;D++)o.box(A-.4+.16*D,m+.29,C-.626,.039,.48,.09,i)}}}const y=w*(w<0?11.71:8.82);f(y,-.19,-3.29,[0,w*.13,-w*.091],()=>{for(const g of v){const A=1.53*g;o.box(0,A,.262,3.78,.136,.24,n),o.beam([g*1.82,-1.52,.31],[g*1.82,1.52,.31],.16,l);const C=-.474;f(g*.86,0,C,[x,0,0],()=>{u.barrel(0,0,[[-1.5,.19],[-1.361,.443],[-1.2,.614],[-.921,.704],[.948,.704],[1.23,.6],[1.403,.37],[1.47,.21]],g<0?i:n,18,!0);for(const D of v)o.tube(0,0,D*.84,.729,.129,l,18),o.tube(0,0,D*1.556,.24,.236,h,12),o.tube(0,0,D*1.711,.162,.132,d,10)}),o.hose([[g*.86,1.7,C],[g*.86,2.08,C-.1],[g*1.34,2.21,C+.08],[g*2.12,1.98,.17],[g*2.73,1.52,.78]],.089,i,7,8)}})}for(const w of v){for(const[m,y]of[13.9,21.4,31.4,48.2].entries())f(y*w,1.34,1.76,[0,0,0],()=>{const g=r(.061,.416),A=m===2?13024942:i;o.box(0,0,-.076,4.51,.22,.46,l);for(const D of v)o.beam([D*1.95,-1.69,-.22],[D*1.95,.58,.33],.129,n),o.tube(D*1.71,-.48,.613,.076,1.97,h,7,[x,0,0]),o.box(D*1.72,-1.28,.586,.34,.29,.348,A);u.box(-.47,-.48,g,1.77,1.39,.63,A,[.033,-.061,.024]),s.box(.99,-.6,.123,1.04,1.23,.719,l);const C=m===3?.38:.463;s.tube(.86,C,.176,.422,1.41,h,16,[0,x,0]);for(let D=0;D<4;D++){const q=.336+.331*D;o.tube(q,C,.176,.454,.068,D===2?d:n,14,[0,x,0]),o.tube(q,-.77,.486,.107,.27,D===0?b:i,8)}for(let D=0;D<2;D++){const q=.194*D;o.hose([[.331+q,-.77,.61],[.236+q,-1.16,.931],[-.59,-1.29-q,1.04],[-1.27,-1.37-q,.839],[-1.611,-1.62,.366],[-2.12,-1.52,-.229]],.067,D?h:i,6,9),o.hose([[.61+q,.68,.23],[.34,.86+q,.37],[-.57,.628+q,.719],[-1.811,.113,.623],[-2.37,-.633-q,.873],[-2.566,-1.29-q,-.28]],.062,D?d:n,6,9)}w===1&&m===0||m===3||f(-.487,.36,g+.21,[.278,-.169,.049],()=>{o.tube(0,0,0,.138,1.862,h,12,[0,x,0]),u.box(0,.572,.117,1.65,1.061,.087,A);for(const D of v)o.box(D*.671,.572,.04,.087,1.061,.083,n);o.tube(.13,1.084,.084,.062,1.813,d,9,[0,x,0])})});for(let m=0;m<3;m++){const y=[];for(let g=0;g<16;g++)y.push([w*(5+g*2.14),-1.61-m*.148-(g%3===0?0:.29+.18*Math.sin(g*.76)),1.637+.125*Math.sin(g*.71+m)]);o.hose(y,.089,m===2?l:m?i:h,6,36);for(let g=0;g<=5;g++)o.box((5+6.42*g)*w,-1.778,1.68,.177,.616,.271,n)}}const z=[[30,-.38,1.62],[32,-7.21,6.11],[36.7,-15.23,10.18],[31,-19.6,15.6],[27.25,-21.64,17.68],[25.55,-23.33,17.89]];for(let w=1;w<z.length;w++){const m=L(...z[w-1]),y=L(...z[w]),g=y.clone().sub(m),A=g.length();g.normalize();const C=new ge().setFromUnitVectors(L(0,0,1),g);f(...m.toArray(),C,()=>{o.tube(0,0,A*.5,.256,A,h,14),u.barrel(0,0,[[.25,.277],[.48,.359],[A-.45,.361],[A-.24,.278]],i,14);for(const D of[.085,.143,.78,.924])o.tube(0,0,D*A,.37,.071,D>.8?b:n,16);for(const D of[-.35,.35])o.hose([[D,0,.32],[D*1.5,.05,.78],[D*1.27,0,A*.5],[D*1.21,.18,A-.85],[D,.19,A-.25]],.054,l,6,9)}),f(...y.toArray(),[.18,w*.371,.11],()=>{u.tube(0,0,0,.649,.931,i,16);for(const D of v)o.tube(0,0,D*.48,.552,.137,l,16),o.tube(0,0,D*.568,.377,.092,h,16),o.tube(0,0,D*.627,.254,.031,d,12),u.box(.47,.07,.21*D,.634,.643,.393,i);o.hose([[.24,.43,.36],[.36,.75,.51],[-.42,.567,.72],[-.64,.18,.36]],.075,b,6,9)})}o.tube(25.52,-23.88,17.88,.571,.84,h,16,[1.571,0,0]),u.tube(25.52,-24.22,17.88,.482,.48,i,16,[1.571,0,0]);const S=L(.068,-.762,.644).normalize(),T=L(1,0,0).projectOnPlane(S).normalize(),R=new ge().setFromRotationMatrix(new De().makeBasis(T.clone().cross(S),T,S));f(25,-27,16,R,()=>{const w=L(.128,.128,.128);for(const m of[o,u,c])m.m.scale(w);ji({place:f,film:u,cells:c},o)}),x3(f,p,o,u,s);for(const[w,m]of[[s,e.hull],[o,e.rail],[c,e.cells],[u,e.foil],[p,e.shields??e.hull]])w.mesh(a,m);return a}const j1=13947333,qr=16250346,Mt=3158068,kt=11119012,L1=14260298;function ia(t,e){const a=new te(14),o=new te(19.4),s=B0(a,o,t,e);function c(f,r,i,n,l,h=[0,0,0],d=!1,b=1){const v=l*.5,x=b>1?32:b?16:10;s(f,r,i,h,()=>{a.barrel(0,0,[[-v,.47*n],[-v+.19*n,.797*n],[-v+.62*n,n],[v-.64*n,n],[v-.21*n,.806*n],[v,.46*n]],(M,k)=>M===2?d?L1:qr:k%3?kt:j1,x,!0);for(const M of[-1,1]){const k=M*(v-.56*n);t.barrel(0,0,[[k-.069*n,n*1.012],[k+.069*n,1.012*n]],Mt,x),t.tube(0,0,M*v,n*.472,n*.224,kt,x),t.tube(0,0,M*(v+.13*n),n*.379,.109*n,Mt,x)}if(b===2){const M=Math.sin(f*4.17+r*13.27+i*3.1),k=.196*M*v,z=(T,R,w)=>t.barrel(0,0,[[T-R,n*1.002],[T-R*.71,n*1.019],[T+R*.73,n*1.019],[T+R,n*1.002]],w,32);z(k,.022*n,kt),z(k-.042*n,.009*n,Mt);const S=d?12158802:12500408;for(const[T,R]of[-1,1].entries()){const w=R*(v-n*.96);z(w,.04*n,Mt),z(w+R*.063*n,.019*n,S),t.tube(0,0,(v+.193*n)*R,.238*n,.025*n,L1,16),t.tube(0,0,(v+.224*n)*R,.149*n,.051*n,Mt,16)}for(let T=0;T<3;T++){const R=M*.23+T*Z/3-.19;s(0,0,0,[0,0,R],()=>{t.box(-n*.134,n*1.059,0,n*.028,n*.041,2*v-n*1.76,j1);for(const m of[-1,1]){const y=m*.061*n,g=v-.87*n;t.hose([[y,1.048*n,-g],[y,n*1.044,k],[y,n*1.053,g],[y+m*.058*n,1.007*n,v-.331*n],[y*2.51,.681*n,v-.047*n],[y*2.73,.355*n,v+.245*n],[y*1.35,.172*n,v+.213*n]],n*(m<0?.029:.019),m<0?kt:L1,6,11),t.box(0,n*1.037,m*g,n*.373,.116*n,.135*n,kt),t.box(.034*n,n*1.101,m*g,n*.179,.06*n,.078*n,Mt)}if(T===2==M<.4)return;const w=k-.39*n;t.box(.16*n,n*1.039,w,n*.363,n*.239,n*.46,Mt),a.box(.181*n,n*1.173,w,n*.342,n*.157,n*.391,S,[.06,.025,.073]);for(let m=0;m<3;m++)t.tube(.106*n+m*.079*n,1.253*n,w,.028*n,.046*n,m===0?L1:Mt,8,[Math.PI*.5,0,0])})}}if(b)for(let M=0;M<4;M++){const k=(M+.41)*Z/4;s(0,0,0,[0,0,k],()=>{t.box(0,.989*n,0,n*.061,n*.106,l-n*1.12,M===1?L1:kt),t.box(.159*n,1.036*n,0,.067*n,.043*n,l-n*1.206,j1);for(const z of[-1,1])t.box(.132*n,1.006*n,z*v*.59,.226*n,.111*n,.077*n,Mt);M===1&&(t.box(0,n,0,n*.454,n*.22,n*.704,kt),t.box(0,n*1.124,0,n*.337,n*.047,n*.51,Mt),e.box(0,n*1.171,-.1*n,.207*n,n*.043,.069*n,se(16767417,1.63)))})}})}function u(f,r,i,n,l,h,d=!1){s(f,r,i,n,()=>{const b=l*.431;t.tube(0,0,0,.019*l,h*1.09,j1,8,[Math.PI/2,0,0]);const v=d?5:8;for(const M of[-1,1]){const k=M*l*.268;for(let z=0;z<v;z++){const S=h*((z+.5)/v-.5);(d?t:o).box(k,S,0,b,h/v-.005*h,l*.008,d?z===2?kt:qr:z%3?8469787:6634015),t.box(k,S-h/v*.5,0,b+.114*l,.009*l,.015*l,kt)}for(const z of[-1,1])t.box(k+z*b*.5,0,0,l*.009,h,l*.017,j1)}const x=-.56*h;t.tube(0,x,0,l*.049,l*.16,kt,8,[Math.PI/2,0,0])})}function p(f,r){a.mesh(f,r.foil||r.rail),o.mesh(f,r.cells||r.hull)}return{vessel:c,array:u,finish:p,place:s,film:a,cells:o}}const Pe=10263700,ce=6843761,Ua=1514274,je=4343372,it=2567734,co=12762800,Kt=10763802,dn=se(8247807,4),dt=se(16773589,4.6),No=se(16744487,5),K1=se(16722437,7.5);function b4(t,e,{position:a,rotation:o,scale:s=1,seed:c=92,detail:u=1}){const p=new Re;p.position.set(...a),p.rotation.set(...o,"YXZ"),p.scale.setScalar(s),t.add(p);const f=new te(66),r=new te(42),i=new te,n=new te,l=ia(r,i),h=ie(c),d=B0(f,r,i),b=()=>se(Pe,h(.57,1.24)),v=()=>se(ce,h(.35,1.3)),x=(z,S,T,R,w,m,y)=>f.fair([[T-m/2,R/2,S,S+w,.16,z],[T+m/2,R/2,S,S+w,.16,z]],y);function M(z,S,T,R,w){r.box(z,S+R*.14*w,T,6,R*.28,6,ce),r.box(z,S+R*.6*w,T,1.55,R*.797,1.6,Pe);for(let m=2;m<5;m++)r.box(z,S+w*m*R*.134,T,h(3,8),1.33,h(3,9),je);i.box(z,S+w*R,T,2.25,2.17,2.22,K1)}f.fair([[-1640,16,-16,14],[-1603,57,-30,22],[-1370,88,-36,34],[-981,107,-43,48],[-630,134,-55,59],[-358,153,-68,63],[-76,159,-68,63],[-12,120,-54,50]],it),f.fair([[-1636,31,-8,22],[-1590,62,-6,36],[-1273,91,-6,49],[-780,128,-6,73],[-394,162,-6,82],[-114,169,-6,74],[-59,127,-14,69]],(z,S)=>S===0||S===4?je:Pe),f.fair([[-1580,34,-34,-18],[-1262,79,-52,-16],[-817,124,-76,-16],[-397,149,-92,-16],[-103,156,-85,-16],[-38,114,-56,-19]],ce),f.fair([[-1344,22,-49,-34],[-704,68,-105,-49],[-402,87,-114,-41],[-264,76,-92,-50]],(z,S)=>S===6?je:ce);const k=[[-1600,63,33],[-1438,81,41],[-1270,96,51],[-1115,108,55],[-985,119,64],[-841,129,70],[-677,142,80],[-515,155,86],[-375,169,90],[-238,174,84],[-104,172,82]];for(let z=1;z<k.length;z++){const[S,T,R]=k[z-1],[w,m,y]=k[z],g=w-S,A=(S+w)/2,C=(T+m)/2,D=(R+y)/2;f.fair([[S+3,T,-2,R,.25],[w-5,m,-2,y,.25]],(q,I)=>I===0||I===4?ce:z%3?Pe:co,.431,20,1),f.fair([[S+9,T*.96,-R,-22,.33],[w-7,m*.96,-y,-22,.33]],(q,I)=>I===6?ce:z%3?Pe:ce,.514,20,1);for(const q of[-1,1]){d(q*C,0,A,[0,q*Math.atan((m-T)/g),0],()=>{const I=z===8||z===3;for(let V=0;V<4;V++){let j=(V-1.5)*g*.25;if(r.box(3*q,D*.414,j,7,D*.51,g*.25-1.8,I&&V<2?Kt:b()),r.box(-.008*C*q,-D*.56-4,j,8,D*.31,g*.25-2.2,b()),r.box(6*q,8,j,6,10,g*.25-3,v()),r.box(7*q,17,j,3.3,4.5,g*.25-2,it),V%2===0&&(r.box(8*q,19,j,4,3.4,g*.19,je),r.box(7*q,D*.41,j,8,10,9,ce)),u)for(let _=0;_<9;_++){let N=j+h(-1,1)*g*.118;r.box(q*h(-5,1),h(-18,-6),N,h(5,17),h(2,9),h(2,12),v()),h()<.53&&i.box(q*9,h(-18,-7),N,1.2,1.2,h(1.3,4.8),h()>.5?dt:No)}for(let _=0;_<6;_++)h()>.19&&i.box(q*8.6,16.51,j+(_-2.5)*3.8,.66,1.28,h(.9,2.61),h()>.23?dt:dn);V%2&&i.box(q*8.2,-25,j,1.43,1.38,16,dn)}for(const V of[-1,1])r.box(-2*q,V*D*.47-4,S-A+4,23,D*.65,7,je),r.box(7*q,V*D*.47-4,S-A+4,6,D*.57,3,Pe);if(z%2===1){r.box(6*q,-11,0,19,19,68,je),r.box(15.7*q,-11,0,2,14.8,61,Ua),i.box(17*q,-4.1,0,1.67,1.23,61,dt),i.box(17*q,-17.6,0,1.67,.97,61,No);for(let V=-3;V<=3;V++)i.box(q*17,-14,V*7,.72,.79,1.23,dt);for(const V of[-1,1])r.box(16*q,-11,V*31,3,14,2.54,ce)}i.box(q*8,5.2,g*.405,2.43,2.25,3.4,K1)});for(let I=0;I<(u?21:6);I++){let V=h(.07,.7)*C*q,j=A+h(-.47,.47)*g;r.box(V,D+h(-1,4),j,h(5,24),h(4,12),h(9,47),b()),r.box(V,-D-h(-2,4),j,h(4,18),h(3,16),h(13,58),v())}for(const I of[-1,1])for(let V=0;V<3;V++)r.box(q*(C*.49+V*6),I*(D+9),A,4,4,g-7,V%2?ce:je);z%3===0&&M(q*C*.64,-D+1,A,h(24,58),-1)}}f.fair([[-1186,27,28,68],[-829,54,53,109],[-502,104,43,131],[-304,107,68,134],[-171,74,49,85]],ce);for(let z=0;z<5;z++){const S=183-22*z,T=333-44*z,R=104+z*15;x(-15,R,-421,S,18,T,z%2?ce:Pe);for(const w of[-1,1]){r.box(w*(S/2+1)-15,R+6,-421,4,6,T-16,Ua);for(let m=0;m<31;m++)h()<.85&&i.box(w*(S/2+3.15)-15,R+7,-421+(m-15)*((T-24)/31),.84,1.62,h(2,5),dt);for(let m=0;m<8;m++)r.box(w*S*.44-15,R+14,-421+h(-.42,.42)*T,19,h(5,19),h(12,45),v())}}x(-18,174,-414,106,19,81,ce),x(-18,192,-414,128,7,92,co),i.box(-18,190,-372,109,2.56,1.1,dt);for(let z=0;z<16;z++)M(h(-67,30),196,h(-444,-381),h(12,65),1);for(let z=0;z<13;z++)M(h(-31,31),94,-615-z*34,h(23,55),1);for(let z=0;z<12;z++){const S=-701-z*54;r.box(0,59,S,18,53,38,z===5?Kt:ce)}f.fair([[-214,159,-81,72],[-123,164,-94,81],[-37,150,-82,79],[-16,125,-66,62]],je,.537,24,2),f.fair([[-87,49,17,72],[-37,59,8,79],[-15,42,21,73]],ce,.606,20,2),r.box(0,58,-13.6,79,24,3,ce);for(const z of[-1,1])for(let S=0;S<3;S++)r.hose([[z*(17+S*6),67,-114],[z*(31+S*6),82,-75],[z*(42+S*5),73,-27],[z*(62+S*5),51,-13],[z*(61+S*4),26,-24]],1.92,S===1?co:it,7,10),r.box(z*(39+S*3),37,-14,4.1,9,4,Pe);for(let z=0;z<13;z++){let S=z*5-30;r.box(S,-57,-12,3.4,17,10,it),z%3!==0&&i.box(S,-51,-6.8,1.52,1.48,1.6,dt)}for(const z of[-1,1]){for(let S=0;S<31;S++){let T=z*h(5,146);r.box(T,h(-81,-70),-26,h(3,11),h(2,16),h(6,38),v()),S%3===0&&i.box(T,-74,-4,2.63,1.12,1.33,No)}for(let S=0;S<7;S++){let T=z*(116+6*S);r.beam([T,-76,-104],[T,-23,-25],3.13,S%3===0?co:ce,5,7),r.box(T,-7,-21,3.6,36,7.21,S%4?it:jr(S))}}for(const z of[-1,1]){for(let T=0;T<3;T++){const R=z*(T<2?91:30),w=T===0?37:T===1?-41:-4,m=T===0?37:T===1?32:25;d(R,w,T===2?-11:T===1?9:0,[0,0,0],()=>{r.barrel(0,0,[[-127,m*1.3],[-47,m*1.28],[-28,m*1.18],[-19,m*.99],[6,m],[12,m*.85],[13,m*.704],[-4,m*.597]],(y,g)=>y===1||y===4?Pe:g%4?je:jr(g),24,!1),Na(n,R,w,T===2?1:T===1?21:12,m*.718,T===2?13:19,!1,T===1?.52:T===0?.76:.31);for(let y=0;y<4;y++){let g=-23+6.2*y;r.barrel(0,0,[[g,m*1.03],[g+1,m*1.064],[g+2.4,m*1.067]],y===0?Pe:y===1?it:ce,22)}r.barrel(0,0,[[11,m*.709],[14,m*.787],[12,m*.842]],(y,g)=>g%3?je:ce,48,!1),r.barrel(0,0,[[11,m*.711],[14.2,m*.736],[15.1,m*.802]],it,48),r.barrel(0,0,[[5,m*.699],[8.89,m*.713],[9.84,m*.729]],Pe,48);for(let y=0;y<12;y++){const g=Z*(y+.44)/12;d(0,0,0,[0,0,g],()=>{if(r.box(.827*m,0,11.6,3.7,.178*m,5.27,y%3?je:ce,[0,-.217,0]),r.box(.821*m,0,14.11,1.93,.121*m,1.32,y%5?ce:Pe),T===2)return;const A=m*1.12;r.box(A,0,-19.88,5.86,7.11,6.87,je),r.tube(A,0,-8.31,1.19,19.77,Pe,8),y%2===0&&r.hose([[m*.98,0,4],[m*1.148,0,-7],[A+3.7,.2,-22],[A+7.4,1.1,-42],[A+4.7,6.76,-57]],1.39,y%3?ce:Kt,6,8)})}for(let y=0;y<24;y++){const g=y*Z/24;r.box(Math.cos(g)*m,Math.sin(g)*m,-5,3.54,4.1,21,y%3===0?Pe:ce,[0,0,g]),y%2===0&&r.beam([Math.cos(g)*m,Math.sin(g)*m,3],[Math.cos(g)*m*.795,Math.sin(g)*m*.795,13],2.3,je,2.61,6)}})}const S=152*z;for(const T of[-1,1]){const R=T===1?46:-48;f.fair([[-718,8,R*.52-7,R*.52+10,0,S*.84],[-525,24,R-19,R+18,0,S*.97],[-418,36,R-32,R+27,0,S],[-238,43,R-36,R+39,0,S*1.036],[-165,45,R-31,R+34,0,S],[-74,34,R-29,R+25,0,S*.963],[-30,23,R-18,R+17,0,S*.934]],(m,y)=>m===3&&y===2?Kt:y===0||y===4?ce:m===5?je:Pe,.798,20,2);for(let m=0;m<8;m++){const y=-481+m*52.2,g=35+11*Math.sin(.14+.445*m),A=(152+4*Math.sin(m*.46))*z;r.barrel(A,R,[[y,g*.95,g*.763],[y+4,g*1.016,g*.851],[y+8,g*1.016,g*.851],[y+10,g*.941,g*.755]],m===4?Kt:m%3?je:co,16),r.box(z*(g+149),R+T*3,y+4,7,18,7,m%2?it:ce),m%2&&i.box(z*(g+153),R+T*3,y+4,1.8,1.7,3.17,dt)}for(let m=0;m<3;m++){const y=T*(m*3+9);r.hose([[z*137,R,-567],[z*186,R+y,-416],[z*198,R+y,-254],[z*188,R+y,-112],[z*152,R+y,-45]],1.37,m===2?Kt:Pe,6,13)}r.barrel(142*z,R,[[-75,19],[-32,20],[-19,18],[-9,16],[-7,13]],je,18,!0),r.tube(142*z,R,-6,12.3,3,Ua,18),r.barrel(142*z,R,[[-5.1,8.34],[-1.4,9.22],[-.78,8.78],[-.86,6.51],[-4.3,6.3]],ce,24),i.tube(142*z,R,-3.64,5.64,1.29,se(16762524,2.04),24);for(let m=-2;m<=2;m++)r.box(142*z,R+m*2.127,-1.17,13,.781,1.79,je,[.434,0,0]);const w=[[158,-499],[183,-408],[193,-310],[199,-236],[190,-165],[176,-98],[162,-47]];for(let m=1;m<w.length;m++){const[y,g]=w[m],[A,C]=w[m-1],D=R+T*23.7;for(let q=0;q<2;q++)r.beam([(A+q*2.37)*z,D+q*T*2.9,C],[(y+q*2.37)*z,D+q*T*2.9,g],q?.89:1.48,q?co:ce);r.beam([(y-13)*z,D-3*T,g],[(y+4)*z,D+3*T,g],3.76,ce),r.box((y+2.9)*z,D,g,4.97,8.37,6.84,m%2?it:ce);for(let q=0;q<3;q++)r.box((y+5.7)*z,D-2.14+2.14*q,g,1.3,.78,5.9,Pe)}}for(let T=0;T<9;T++){const R=-497+T*46;r.box(161*z,0,R,38,17,41,it),r.beam([174*z,-36,R-16],[202*z,28,R+11],6,ce,7),r.beam([181*z,31,R-18],[202*z,-26,R+12],3,Pe,4),T%2===0&&i.box(181*z,0,R,3,1.87,23,No);for(let w=0;w<4;w++)r.box(183*z,-6+w*3,R-13,4,1.3,7,ce)}l.vessel(184*z,0,-217,10.33,246,[0,0,0],!0,2),l.vessel(169*z,0,-67,13.29,98,[0,0,0],!1,2);for(let T=0;T<5;T++){const R=-1186+T*152,w=z*(106+T*10.7);l.vessel(w,33+T*5,R,10+T*1.27,114,[0,z*.105,0],T===2,T%2),l.vessel(w-z*14,-48-T*6,R+18,10,121,[0,z*.1,0],!1,0)}}if(u){const z=Vt(512,192,(S,T,R)=>{S.font="bold 153px Helvetica Neue, Arial",S.fillStyle="white",S.fillText("A  61",4,151);for(let w=0;w<3;w++)S.fillRect(T-112+w*24,44,14,108);S.clearRect(0,94,512,4)});$r(p,e,[0,58,-11.96],[73,0,0],[0,26,0],z,co)}return n.mesh(p,e.arc||e.lights,!1),l.finish(p,e),f.mesh(p,e.hull),r.mesh(p,e.rail),i.mesh(p,e.lights,!1),p}function jr(t){return t%3===0?2435376:5789528}function g4(t,e,a,o,s=1,c=65){const u=new Re;t.add(u),u.position.set(...a),u.rotation.set(...o,"YXZ"),u.scale.setScalar(s);const p=new te(76),f=new te(48),r=new te,i=new te,n=ie(c),l=ia(f,r),h=B0(p,f,r,l.film,l.cells),d=()=>se(ce,n(.46,1.32));p.fair([[-487,37,-24,11],[-342,53,-55,51],[-122,72,-66,57],[222,106,-81,75],[477,89,-54,49],[535,62,-34,27]],je),p.fair([[-341,37,-55,-33],[-92,43,-81,-41],[56,52,-111,-49],[169,58,-121,-68],[319,79,-70,-45]],ce),p.fair([[-521,20,3,36],[-131,55,24,63],[140,73,45,93],[334,65,36,88],[471,52,39,55]],Pe);for(const b of[-1,1]){p.fair([[-737,11,-6,7,.23,24*b],[-675,23,-19,22,.3,34*b],[-448,33,-43,41,.47,39*b],[-287,43,-47,51,.39,56*b],[-182,36,-23,16,.2,58*b]],(x,M)=>M%2?Pe:ce);for(let x=0;x<7;x++){let M=-666+x*45,k=b*(57+x*4);f.box(k,0,M,6,16,42,je);for(let z=0;z<14;z++)n()<.56&&r.box(k+b*4,n(-5,4),M+3*z-20,1.8,1.8,n(1,3),n()<.6?No:dt);f.box(k-b*3,14,M,7,8,43,x===3?Kt:ce)}f.tube(b*28,-1,-750,1.42,137,Pe,8),f.tube(b*41,-4,-711,3.16,96,it,8);const v=[[-378,69,32],[-281,91,43],[-232,98,55],[-79,113,67],[94,146,77],[164,161,82],[304,165,87],[379,141,72],[458,113,51]];for(let x=1;x<v.length;x++){const[M,k,z]=v[x-1],[S,T,R]=v[x],w=(M+S)/2,m=(k+T)/2,y=(z+R)/2,g=S-M;for(const A of[-1,1])p.fair([[M+2,k*.323,A<0?-z:8,A<0?-8:z,.27,k*.677*b],[S-2,T*.323,A<0?-R:10,A<0?-8:R,.28,T*.677*b]],(C,D)=>D===0||D===4?je:x===2?Kt:D%2?Pe:ce,.708,16,1);h(b*m,0,w,[0,b*Math.atan((T-k)/g),0],()=>{f.box(-6*b,0,0,15,22,g+5,Ua),f.box(1*b,-9,0,4,4,g,ce);for(let A=0;A<Math.floor(g/3);A++)n()<.65&&r.box(2*b,n(-4,5),A*3-g/2,1.6,1.94,n(1.2,3.1),n()<.35?No:dt);for(let A=0;A<13;A++){let C=n(-39,-12)*b,D=n(.84,1.06)*y,q=n(-.46,.46)*g;f.box(C,D,q,n(4,14),n(6,19),n(6,32),d()),f.box(C,-D,q,n(4,16),n(2,13),n(6,32),d())}for(let A=0;A<4;A++){let C=(A-1.5)*g*.25;f.box(2*b,y*.39,C,9,n(9,25),g*.237,d()),f.box(2*b,-y*.42,C,8,n(7,15),g*.228,d()),n()<.42&&r.box(6.6*b,.38*y,C,1.4,2,g*.19,dn)}x%2&&r.box(5*b,-22,0,4.5,3.1,4.1,K1)})}h(b*117,-4,348,[0,0,0],()=>{p.fair([[-253,18,-10,24],[-164,44,-35,48],[-87,52,-51,61],[102,53,-44,47],[168,36,-41,32]],(x,M)=>x===1?Pe:M%2?ce:je);for(let x=0;x<6;x++){const M=-102+x*41,k=3+Math.sin(x*.48)*3;f.barrel(0,k,[[M-19,49,45],[M-14,56,51],[M+13,56,51],[M+17,49,45]],x===2?Kt:x%4?Pe:co,18)}f.barrel(0,0,[[130,44],[179,43],[196,51],[226,48],[231,38],[226,33],[182,31]],je,24),Na(i,b*117,-4,578,36,36,!1,.82),l.vessel(b*44,30,-10,13,213,[0,0,0],!1),l.vessel(b*44,-23,-31,15,177,[0,0,0],!0);for(let x=0;x<14;x++)f.tube(39*Math.cos(x*.449),39*Math.sin(x*.449),151,6.2,96,d(),8)});for(let x=0;x<21;x++){const M=b*n(7,68),k=n(-323,397),z=n(56,88);f.box(M,z,k,n(4,19),n(7,26),n(10,54),d()),f.box(M,-z,k,n(2,15),n(6,17),n(7,38),d())}for(const x of[103,205,290,370,403,-120]){const M=n(49,97);f.box(36*b,-82-M*.48,x,2.8,M,3.2,je),r.box(36*b,-82-M,x,2.8,2.9,3.1,K1)}p.tube(b*35,3,493,37,98,je,12),Na(i,b*35,3,565,31,20,!1,.4)}for(let b=0;b<7;b++){const v=169+b*11,x=359-b*46,M=96+b*12,k=72-b*7.5;p.fair([[v-x*.63,k*.37,M-11,M+2],[v-x*.4,k,M-12,M+8],[v+x*.41,k,M-11,M+8],[v+x*.52,k*.45,M-10,M+3]],b%2?je:Pe,.512,12,1);for(const z of[-1,1])for(let S=0;S<x/6;S++)n()<.52&&r.box(z*(73-b*7.5),97+b*12,v-x/2+S*6,1.31,1.84,n(1.8,4),b%3===0?No:dt)}p.box(0,182,234,108,14,70,ce),p.box(0,195,236,120,11,63,Pe);for(let b=0;b<23;b++){let v=n(-36,36),x=n(15,91),M=n(214,267);f.box(v,199+x*.5,M,n(1.1,4.79),x,n(1,6),ce),b%5===0&&r.box(v,199+x,M,3,3,3,K1)}for(const b of[-1,1]){p.fair([[-564,7,-34,-24,0,b*21],[-295,18,-72,-31,0,b*69],[-83,26,-97,-50,0,b*85],[91,19,-110,-46,0,b*96],[254,11,-82,-61,0,b*102]],Pe,.74,16);for(let v=0;v<5;v++){const x=-198+83*v;l.vessel(b*(72+v*7),52+v*10,x,10.41,77,[0,b*.061,0],v===1,0),f.beam([b*67,69,x],[b*(87+v*8),70+v*9,x],6.3,ce)}f.hose([[b*81,-75,76],[b*131,-104,204],[b*154,-78,328],[b*141,-53,386]],4.17,ce,7,16)}return i.mesh(u,e.arc||e.lights,!1),l.finish(u,e),p.mesh(u,e.hull),f.mesh(u,e.rail),r.mesh(u,e.lights,!1),u}function y4(t){const e=new Re,a=new te(69),o=new te,s=ie(3491),c=2303275,u=4343627,p=8882310,f=12368041,r=9913643,i=se(16723205,2.8),n=se(10608895,4.7),l=se(16761972,4),h=ia(a,o);for(const d of[-1,1]){a.box(d*112,0,0,57,133,2231,u);for(const b of[-1,1])a.box(d*156,b*58,0,13,13,2241,p),a.box(d*77,b*58,0,13,13,2241,p);for(let b=0;b<23;b++){const v=b*96-1056;a.box(d*116,0,v,113,159,35,b%3===0?r:u),a.box(d*160,0,v,33,61,65,c),o.box(d*177,0,v,3.4,5,46,b%5?n:l),a.beam([d*157,-58,v],[d*157,58,v+79],9,u,12);for(let x=0;x<8;x++)a.box(s(59,166)*d,80,s(-41,42)+v,s(5,22),s(6,49),s(22,46),b%4?p:u);if(b%3===0){const x=176+59*Math.sin(b*1.4+d),M=-68-x*.5,k=[0,9,18].includes(b)?2:b===6||b===15?1:3;a.beam([d*128,-39,v],[d*143,-57-x,v],11,u,18),a.beam([d*121,-63,v-71],[d*144,M-31,v],8,p);for(let z=0;z<k;z++){const S=d*(122+z*43),T=x-21*z;h.vessel(S,M+8*z,v,21.5,T,[Math.PI*.5,0,0],b%4===0&&z===0,0),a.tube(S,M+8*z-T/2-4,v,9,9,p,10,[Math.PI*.5,0,0]),z===0&&o.box(S,M-T/2-9,v,4.1,2.7,3.6,i),a.box(S,M+39,v,45,9,42,u),a.box(S,M-34,v,45,5.5,43,b===0?r:p)}if(b===0||b===9||b===18){const z=b===9?-1:1;h.array(d*146,-x-267,v+51*z,[.15,d*.471,3.22],187,309,b===9),a.beam([d*142,-x-27,v],[d*146,-x-108,v+51*z],10,f)}}(b===3||b===15||b===21)&&(h.vessel(197*d,47,v,29,212,[0,0,0],!1,1),a.beam([161*d,22,v],[202*d,48,v],12,p),a.hose([[165*d,51,v+46],[219*d,98,v+29],[236*d,61,v-46],[182*d,19,v-135]],4.61,u,6,11))}for(let b=0;b<4;b++){const v=-876+b*579;a.box(d*104,249,v,66,463,85,u),h.vessel(104*d,328,v-69,37,266,[1.571,0,0],b===1,0),h.vessel(d*151,150,v+43,23.4,174,[1.57,0,0],!1,0);for(const x of[-1,1]){const M=b%2===0?1:-1;(d===M||x>0)&&h.array(d*(321+x*89),344,v+49,[.87,.245*d,.175*d],142,185,b%2===0),a.beam([d*105,399,v],[d*218,266,v+x*17],8,u,11)}for(let x=0;x<11;x++)a.box(d*96,99+34*x,v,91,22,103,x%3?p:u),o.box(d*143,106+34*x,v,3,3,67,x%3?l:i);for(let x=0;x<8;x++){const M=s(34,177),k=d*s(83,142),z=v+s(-32,32);a.box(k,470+M/2,z,s(2,8),M,4,u),x%3===0&&o.box(k,470+M,z,4,4,4,i)}a.beam([d*139,88,v],[d*414,281,v],33,u),a.box(d*312,264,v,342,26,69,p);for(let x=0;x<5;x++){const M=d*(174+x*69);a.box(M,254,v,58,48,63,x%3?u:r),x%3&&o.box(M,226,v,25,3,18,x%2?l:n);for(const k of[-1,1])a.beam([d*129,436,v+k*21],[M,277,v+k*23],3,p)}}}a.box(0,0,0,179,89,2204,c);for(let d=0;d<4;d++){let b=d*554-864;a.box(0,212,b,89,77,245,u);for(let v=0;v<14;v++){const x=v*Z/14;a.tube(Math.sin(x)*62,219+Math.cos(x)*62,b,14,312,se(f,s(.3,1)),8)}}return h.finish(e,t),a.mesh(e,t.hull),o.mesh(e,t.lights,!1),e}function w4(t,e,a,o){const s=y4(e);function c(u,p,f,r=1){const i=u.clone();return i.position.set(...p),i.rotation.set(...f,"YXZ"),i.scale.setScalar(r),t.add(i),i}c(s,[5960,1574,-5340],[.156,-.267,-.39]),c(a,[5677,1817,-5437],[.156,-.267,-.39],.62),c(a,[574,2509,-6961],[-.082,-1.45,-.14],.89),c(s,[788,683,1900],[-.034,.906,.242],.84),c(o,[-366,814,2553],[-.055,-2.285,.219],.73),c(a,[-2552,-572,269],[.045,.47,-.224],.93),c(s,[-2301,-1160,-974],[-.031,.219,-.42],.74)}const Dt=1579809,Le=3158841,xe=7369589,Je=10328977,fo=13222830,ve=5001559,I0=12876578,Qt=9978408,Ft=se(16724228,6),jt=se(16766617,5),Z1=se(9887487,6),Ho=se(16743195,4);function M4(t,e){const a=new Re;a.position.set(-1024,69,-1256),a.rotation.set(.08,-.12,-.13,"YXZ"),t.add(a);const o=new te(51),s=new te(28),c=new te,u=B0(o,s,c),p=ie(443),f=ie(217);for(const r of[-223,302]){o.box(0,r,-74,158,92,2466,Le);for(let i=0;i<39;i++){const n=1023-i*60;o.box(64,r,n,67,105,56,i%5?xe:Qt);for(let l=0;l<3;l++)s.box(93,r-32+l*26,n,23,9,47,ve);c.box(106,r,n,2.85,3.3,39,i%4?jt:Ft)}}for(let r=0;r<6;r++){const i=804-r*381;u(0,0,i,[0,0,0],()=>{o.box(0,76,0,114,881,173,ve);for(let n=0;n<42;n++){const l=f(-241,465);s.box(f(41,62),l,f(-64,67),f(5,31),f(13,68),f(6,64),se(ve,f(.46,1.37)))}for(let n=0;n<6;n++)s.box(62,44,63-n*24,9,746,9,n%4?xe:I0),s.box(-32+n*13,44,87,8,708,10,ve);for(let n=0;n<11;n++){const l=61*n-261;s.box(30,l,0,94,22,190,Le),s.box(15,l,94,57,9,9,xe);for(let h=0;h<7;h++)c.box(h*7-2,l,99,3,1.36,2,h%3?jt:Z1);c.box(77,l,0,3.5,2.76,61,n%4?jt:Ho)}for(const n of[-1,1]){const l=n===-1?-278:498,h=p(409,631);for(const d of[-1,1]){const b=h+(d<0?-18:0);s.box(b/2,l-38,d*39,b,15,15,xe),s.box(b/2,l+38,d*39,b,14,14,Je);for(let v=0;v<12;v++){const x=v*b/12,M=x+b/12,k=v%2?1:-1;s.beam([x,l+36*k,d*39],[M,l-36*k,d*39],4.2,ve),v%2===0&&s.box(M,l,d*39,6,73,6,xe)}s.beam([20,l-n*146,d*36],[240,l,d*36],26,ve,37)}o.box(h*.48,l,0,h,32,49,Le);for(let d=0;d<13;d++){const b=(d+.5)*h/13;s.box(b,l+n*32,0,h/13-1.71,27,88,d%5===2?I0:ve),c.box(b,l-n*46,0,9,3.4,44,d%5===3?Ho:Z1),s.box(b,l-n*44,0,29,5,83,xe)}u(h,l,0,[0,0,0],()=>{o.hull([[-59,18,-28,28,.33,-7],[-44,38,-52,53,.293,-9],[42,38,-52,53,.28,-9],[57,26,-41,44,.33,-7]],(b,v)=>v===-1?ve:v===2||v===6?Le:b%2?Qt:xe);const d=45+r%3*16;s.box(3,-n*d,0,31,75,63,Le);for(let b=0;b<6;b++)s.box(9,-n*(d+27),b*10-25,29,9,8,xe),s.box(19,-n*d,b*9-24,4,42,4,b%3?ve:I0);s.box(9,-n*(d+39),0,37,14,74,ve);for(const b of[-1,1]){c.box(23,-n*(d+43),b*36,4.3,4,4,Ft);for(let v=0;v<3;v++)s.box(-19+v*13,n*3,b*54,9,68,12,v%2?xe:Le),s.box(-19+v*13,n*12,b*61,7,18,3,ve),c.box(-19+v*13,n*16,b*62.5,4,.98,2,jt);s.box(-12,-n*28,60*b,47,12,9,xe),s.box(-12,-n*28,65*b,45,8,3,Dt);for(let v=0;v<12;v++)(v+r)%5&&c.box(v*3.29-30,-28*n,67*b,2.43,1.55,1.5,v%4?jt:Ho);for(let v=0;v<3;v++)s.box(27,n*(16*v-14),b*28,13,9,18,Le),s.box(34,n*(16*v-14),b*28,4,5,13,xe)}s.box(29,0,0,5,56,37,Dt);for(let b=0;b<9;b++)s.box(32,-24+b*6,0,6,3,36,ve,[0,0,.35]);s.box(-27,n*56,0,28,17,48,xe),s.box(-28,n*70,0,8,31,25,ve),s.box(-29,n*84,3,2,53,2,Je),c.box(-29,n*111,3,2.82,3,2.51,Ft)});for(let d=0;d<4;d++){const b=p(36,198),v=p(329,552);s.beam([0,l+n*p(127,182),d*17-24],[b+v*.34,l,d*17-24],2.2,ve)}}})}return o.mesh(a,e.hull),s.mesh(a,e.rail),c.mesh(a,e.lights,!1),a}function k4(t,e){const a=new Re;a.position.set(-376,-32,-429),a.rotation.set(.09,.326,.193,"YXZ"),t.add(a);const o=new te(27),s=new te(24),c=new te,u=ie(174),p=B0(o,s,c),f=ia(s,c);o.box(0,0,0,89,692,89,Dt);for(let i=0;i<9;i++){const n=-287+i*68;o.box(-17,n,5,92,65,99,i%3===2?ve:xe),o.box(36,n,-24,33,58,82,i===3||i===6?I0:ve),o.box(24,n,42,26,63,37,i%4?Le:Qt);for(let l=0;l<7;l++)s.box(30,n+4*l-15,60,12,1.8,6,xe),l===2&&c.box(32,n+4*l-15,63.31,5,.81,1,jt);for(let l=0;l<19;l++)s.box(46+u(-2,7),n+u(-27,27),u(-58,39),u(4,17),u(3,11),u(4,26),se(ve,u(.43,1.66)));s.box(61,n-9,-27,8,48,56,Dt);for(let l=0;l<11;l++)s.box(66,n-26+l*3.8,-27,5,2.45,54,xe,[0,0,.39]);s.box(57,n+22,-12,23,11,83,i%3===0?I0:ve),s.box(68.6,n+22,-15,.71,5,62,Dt);for(let l=0;l<13;l++)u()>.17&&c.box(69,n+22,-43+l*4.46,.94,1.53,u(.82,3.83),l%6?jt:Ho);for(const l of[43,50,55]){s.tube(l,n,34-(l-43)*.63,2.11,70,l===43?I0:xe,9,[Math.PI/2,0,0]);for(const h of[-1,1])s.tube(l,n+29*h,34-(l-43)*.63,2.8,3,Dt,8,[Math.PI/2,0,0])}for(let l=0;l<12;l++){const h=u(-41,3),d=u(3,19);s.box(h,n+u(-30,30),u(53,57),d,u(5,21),5,u()>.5?ve:xe)}s.box(16,n-31,58,96,5.1,7.4,Le),s.box(44,n-31,60,26,3.2,8,Dt),c.box(44,n-31,64.21,18,1.43,.92,Z1),c.box(66,n-30,27,2.1,2,2,Ft)}o.box(24,-14,63,58,101,9.8,ve),o.box(26,-15,68,50,91,2.2,Le),o.box(47,-15,69,4,91,1.4,I0);for(let i=0;i<9;i++)s.box(47,-54+9*i,70,4.4,1.6,.36,Dt,[0,0,.47]);const r=Vt(512,768,i=>{i.fillStyle="white",i.font="bold 67px Arial",i.fillText("D O C K",21,103),i.font="900 422px Helvetica Neue, Arial",i.fillText("03",0,487,482),i.clearRect(2,307,490,12),i.fillRect(17,531,437,9),i.font="bold 32px monospace",i.fillText("M E R I D I A N",23,595);for(let n=0;n<12;n++)i.fillRect(20+n*18,672,8,38);for(let n=0;n<2200;n++)i.clearRect(u(0,512),u(0,768),u(.5,6),u(1,7))});$r(a,e,[21,-14,69.43],[43,0,0],[0,68,0],r,fo);for(const i of[-6,18]){for(const n of[74,87])s.box(n,0,i,2.5,627,3,ve);for(let n=-12;n<12;n++)s.beam([75,n*25,i],[88,n*25+26,i],1.66,Je),s.box(81,n*25,i,16,2.1,3,Le),n%3===2&&c.box(88,n*25,i,1.4,1.52,1.27,Ft)}for(const i of[-159,147,255,-307])p(66,i,0,[0,0,-.11],()=>{o.box(24,0,0,51,41,79,ve),o.box(39,0,0,34,34,82,Le);for(let n=0;n<7;n++)s.box(40,n*4-12,41,22,2.1,3,xe);s.box(55,0,0,10,45,74,I0);for(let n=0;n<7;n++)s.box(60,n*5-15,0,3,3,70,Le);for(const n of[-1,1])c.box(59,n*19,36,3.6,3,3.56,Ft)});p(126,250,44,[.42,.404,0],()=>{o.box(0,0,-2,24,34,6,Le);for(let i=0;i<5;i++)for(let n=0;n<3;n++)s.tube(7*(n-1),6*(i-2),2,3,4,xe,8),c.tube(7*(n-1),6*(i-2),4.3,2.31,.7,se(12507903,18),12)});for(let i=0;i<6;i++){let n=u(54,76),l=u(13,36),h=u(42,97),d=u(127,223);for(let b=0;b<16;b++){const v=x=>[n+Math.sin(Math.PI*x/16)*h,d-x*19,l-4*Math.sin(x*.28)];s.beam(v(b),v(b+1),u(.41,1.05),Le)}}for(const[i,n]of[-244,-165,-91,40,109,187,276].entries()){const l=i%2?42:72;for(const b of[-1,1])s.box(l,n+b*14,84,28.7,1.28,21,ve),s.beam([l-8,n+b*14,96],[l+7,n+b*14,97],.82,Je);s.beam([28,n-26,52],[l,n-19,87],3.7,xe),s.beam([32,n+23,55],[l,n+26,83],3.5,ve);const h=[54,60,52,56,58,51,60][i];f.vessel(l,n,84,12.7,h,[1.571,0,0],i===2||i===5,2);const d=n+h*.5+6.54;s.box(l+4.3,d,78.7,36,1.24,21,Le);for(let b=0;b<9;b++)s.box(l-11.7+b*3.98,d-.71,84.2,.61,1.23,17,xe),b%2===0&&s.tube(l-11.7+b*3.98,d+2.6,90.8,.208,4.82,b===0?I0:fo,6,[1.571,0,0]);for(const b of[2.4,4.76])s.tube(l+4.3,d+b,90.8,.191,32.41,Je,6,[0,1.571,0]);s.hose([[l-18,d-9,74],[l-16,d-5,96],[l-11,d-.32,99.4],[l-4,d+1,93],[l+3,d+2,83]],.534,i%2?I0:Qt,6,10),i%3!==1&&(s.box(l+7.31,d+2.93,83.2,8.54,5.21,7.13,Je),s.box(l+6.97,d+3.45,86.9,6.81,2.2,.92,Le),s.box(l+11.31,d+6.4,83.4,1.27,4.51,1.07,xe),c.box(l+11.31,d+8.81,83.4,.921,.511,.92,i===0?jt:Ft)),i%2===0&&f.vessel(l+14,n-8,88,7.7,34,[1.571,0,0],!1,0);for(let b=0;b<3;b++)s.hose([[l-9,n-24,87],[l+11,n-35,101+b*2],[l+24,n-23,87+b],[l+31,n+1,44+b],[53,n+8,26+b]],.68+b*.16,b===1?I0:Le,6,10)}for(let i=0;i<3;i++)f.vessel(112,140+i*12,46,5,41,[0,1.571,0],i===1,0),f.vessel(108,-166+i*11,43,4.5,46,[0,1.571,0],!1,0);return p4(f,s,c),f.finish(a,e),o.mesh(a,e.hull),s.mesh(a,e.rail),c.mesh(a,e.lights,!1),a}function z4(t,e){const a=new Re;t.add(a),a.position.set(1640,562,-2610),a.rotation.set(-.21,.072,-.227,"YXZ");const o=new te(62),s=new te(41),c=new te,u=ia(s,c),p=B0(o,s,c,u.film,u.cells),f=ie(9127),r=56,i=603,n=Z/r;for(let l=0;l<r;l++)p(0,0,0,[0,0,l*n],()=>{const h=l%7===0;for(const v of[-1,1]){o.box(0,i,v*42,69.2,44,42,ve),o.box(0,i+13,v*52,68.69,13,36,l%3===0?Qt:xe),s.box(0,i+21,v*65,69,6,14,Je),s.box(0,i-16,v*63,66.2,6,9,Le),s.box(0,i-22,v*40,65.4,14,42,l%7===2?I0:xe),s.box(0,i-30,v*34,66,7,11,Dt),l%4!==0&&c.box(0,i-34,v*37,l%5===0?18:39,1.22,2.64,l%7?se(13033196,3.3):Ho);for(let x=0;x<11;x++)f()<.72&&c.box(x*5.66-28,i-16.6,68.1*v,f(2,4.8),1.67,2,f()<.53?jt:Z1)}for(let v=0;v<4;v++)s.beam([-34+v*17,i-6,-32],[-17+v*17,i+5,32],3,xe),s.box(v*17-24,i+19,0,3,5,68,Le);for(let v=0;v<11;v++){const x=f(-32,32),M=f(-68,68),k=f(6,35);s.box(x,i+18+k*.5,M,f(3,18),k,f(12,49),f()>.42?ve:xe),v%4===0&&(s.box(x,i+19+k,M,3.6,27,4,Le),c.box(x,i+34+k,M,2.41,2.46,2.5,Ft))}for(let v=0;v<4;v++){const x=f(-28,28);s.box(x,i+1,65,f(3,17),f(12,32),f(8,17),f()>.14?ve:Je)}const d=Math.floor(l/7),b=l%7;if(!h&&b!==[5,2,3,5,0,4,2,4][d]&&!(d===4&&b>3)){const v=d===1||d===6?97:86,x=b===1||b===6?58:64.1,M=b===1||b===6?19:32,k=[14012861,12040889,8619908,12830659,9475222][(d+b)%5];if(o.hull([[63,x*.494,i-M,i+42,.102],[v-9,x*.5,i-M+2,i+36,.146],[v,x*.469,i-M+7,i+32,.16]],k),s.box(0,i+10,v+.6,x*.98,4.8,2.7,ve),s.box(0,i+26,v+1,x*.92,6,2.26,b===3?I0:14606293),b===4||b===2){s.box(-6,i-4,v+1,31,14,3.01,Le);for(let z=0;z<4;z++)s.box(-18+z*8.3,i-4,v+3.72,4.69,11,2.7,Je)}s.beam([-25,i+50,35],[-26,i+29,v],4.2,fo),s.beam([25,i+50,35],[26,i+29,v],4.2,fo)}if(h){o.box(0,i+8,0,57,116,162,ve),o.box(0,i-12,0,48,89,182,xe),o.box(0,i+17,83,37,104,25,Qt);for(let x=0;x<8;x++)s.box(0,i+x*8,96,42,3,5,Le);for(const x of[-1,1])s.beam([x*9,73,0],[x*15,i-38,0],10,ve,20),s.beam([x*8,101,107],[x*15,i-39,32],2.43,Je),s.beam([x*8,99,-115],[x*15,i-39,-36],3.18,xe),s.box(x*17,i/2,0,5,452,8,fo);for(let x=0;x<16;x++)s.beam([x%2?12:-12,105+x*28,0],[x%2?-12:12,133+x*28,0],3,xe),x%3===2&&c.box(0,105+x*28,10,4,4,4,Ho);u.place(0,i,0,[0,0,0],()=>{if(l===7||l===35||l===42||l===0){const x=l===0||l===35,M=x?236:341,k=x?97:123,z=x?126:44,S=x?117:134,T=x?-.237:.073,R=x?-.711:.27;for(const w of[-1,1]){s.beam([0,0,z*.43],[w*201,S,z],8.4,Je,7),s.beam([0,S-6,z-44],[w*218,S,z],6.24,xe),s.beam([0,S,z],[w*218,S,z],10,fo);const m=w*(x?145:179),y=M*.54,g=[m+Math.sin(R)*Math.sin(T)*y,S+Math.cos(T)*y,z+Math.cos(R)*Math.sin(T)*y];u.array(...g,[T,R+w*.05,0],k,M,x),s.tube(m,S,z,12,27,Le,10,[0,Math.PI/2,0]),s.tube(m+w*9,S,z,13,5,Je,10,[0,Math.PI/2,0])}}u.vessel(0,69,44,19,99,[1.57,0,0],l%3===0,1),u.vessel(9,21,101,14,71,[1.57,0,0],!1,0);for(const x of[-1,1])s.beam([0,96,-12],[x*86,108,-2],6.4,Je,5),s.beam([0,46,0],[x*72,106,0],2.8,xe),u.array(x*71,173,-4,[.49,x*.551,.01],46,115,l%3===0)});const v=l%14===0?1:-1;for(const[x,M]of[185,327,467].entries()){const k=v*(M*.105-5),z=[111,151,90][x];s.tube(0,M,k,18,z,x===1?9869713:12631732,12,[1.471*v,0,0]);for(const S of[-1,1])s.tube(0,M+S*z*.42,k+S*z*.042*v,19,4.4,ve,12,[1.471*v,0,0]);s.box(0,M,k+19*v,7,z*.66,8,x===1?Qt:Je,[.099*v,0,0])}s.box(0,i+87,0,31,99,82,Je),s.box(0,i+137,0,14,122,31,ve),s.box(0,i+188,0,3,156,4,Je),c.box(0,i+268,0,4,5,5,Ft)}else l%2===0&&(s.box(0,i,0,16,63,149,ve),c.box(0,i-22,76,4,3,6,Ho))});o.barrel(0,0,[[-373,54],[-332,87],[-161,58],[-137,91],[-76,120],[82,117],[145,91],[173,61],[212,59],[249,31]],(l,h)=>l===2||l===7?Qt:h%3?ve:xe,36,!0);for(let l=0;l<32;l++)p(0,0,0,[0,0,Z*l/32],()=>{s.box(0,118,0,16,12,130,l%5===0?Qt:ve),s.box(0,77,135,8,12,61,xe),s.box(0,59,182,8,12,81,Dt),c.box(0,94,139,l%4===0?4:9,1.7,5,jt),c.box(0,124,24,8,2.2,23,Z1)});o.barrel(0,0,[[212,46],[225,62],[237,62],[246,47]],xe,32,!0),s.tube(0,0,278,16,100,ve,16),s.tube(0,0,351,4,127,Je,12),c.tube(0,0,416,4.32,7,Ft,12);for(let l=0;l<12;l++)u.place(0,0,0,[0,0,l*Z/12],()=>{u.vessel(0,117,27,14,125,[0,0,0],l===1||l===4,0),u.vessel(0,72,172,10,66,[0,0,0],!1,0)});for(const[l,h]of[[.53,3],[1.89,2],[3.35,3],[5.73,1]])p(0,0,0,[0,0,l],()=>{for(let d=0;d<h;d++){const b=(d-.5*(h-1))*38;s.box(b,121,43,34,29,146,Je),s.box(b,122,126,33,31,54,d===0?fo:xe),s.box(b,138,42,35,8,164,12238005),s.box(b,128,152,23,21,7,Le),s.tube(b,128,159,8,13,Je,9),s.beam([b,81,197],[b,136,98],4,fo)}});return u.finish(a,e),o.mesh(a,e.hull),s.mesh(a,e.rail),c.mesh(a,e.lights,!1),a}function S4(t,e){return{dock:M4(t,e),tower:k4(t,e),wheel:z4(t,e)}}function A4(t){const e=new Re,{dock:a,tower:o,wheel:s}=S4(e,t),c=b4(e,t,{position:[-479,194,-850],rotation:[-.011,-.231,-.099]}),u=g4(e,t,[1845,-639,-2710],[.201,1.13,-.083],1.04);w4(e,t,u,c);const p=x4(e,t);return e.updateMatrixWorld(!0),e.traverse(f=>{f.matrixAutoUpdate=!1,f.matrixWorldAutoUpdate=!1}),{station:e,dock:a,tower:o,wheel:s,docked:c,patrol:u,lab:p}}const Ra=[[.016,1.846,-.011,.985,-4.143,21,4.355],[-.078,-1.81,.047,1.297,-3.515,21,1.9],[-1.201,3.141592653589793,0,1.153,-3.82,22,6.115],[-1.15,3.141592653589793,.035,1.132,-3.737,21,3.7],[.019,3.015,.182,1.393,-3.093,.707,.979],[-.043,3.257,-.037,1.475,-3.126,.676,.429]],T4=dl.clone().invert(),Ze=new y1(0,0,0,"YXZ"),nt=new ge,F1=new ge,Bs=L(),zt=L(),Eo=L(),Ca=L(),R4=L(0,1.46,-3.15),Lr=L(.176,.266,.508).add(go),V1=L(),Os=new ge,Fr=new De,C4=L(0,1,0),f1=t=>t*t*(3-2*t);function P4(t,e,a,o,s){const c=new ge,u=L(),p=L(),f=new ge;let r=!1,i=0,n=0,l=-1,h=0,d=0;const b=()=>{i=n=0,r=!1,l=-1,h=0};let v=!1,x=-1,M=!1,k=0,z=!1,S=0,T=0,R=1;const w=()=>a.battle?-.061+.082*ne.smoothstep(a.altitude,6500,23e3):-.136;function m(){b(),x=-1,M=!1,k=0,z=!!a.lens,z&&(v=!1),a.departed?c.copy(a.orientation).multiply(nt.setFromEuler(Ze.set(w(),0,0))):c.identity(),T=Number(a.departed),R=o.zoom=1,o.pitch=o.yaw=0,S=Number(v)}function y(){if(l>=0||r){r=!1,l=-1,o.pitch=o.yaw=0,o.zoom=1;return}x=-1,M=!1,z&&(S=1,a.lifting=!0),z=!1,v=!v,o.pitch=o.yaw=0,o.zoom=1}function g(A,C){o.inspection=!v&&!z,o.minZoom=x>=0?.42:void 0;const{position:D,orientation:q,velocity:I,boost:V,jolt:j,spin:_,kick:N,vector:P}=a,F=I.length(),E=92e-5+j*.024+V*.0027+.013*N+.009*a.heat,U=(Math.sin(C*.46)+Math.sin(C*.96)*.4)*.0065;e.position.copy(D),e.quaternion.copy(q),Ze.set(U*.59,Math.cos(.61*C)*.003,U*1.47+_.y*.128-P.x*.047),e.quaternion.multiply(nt.setFromEuler(Ze)),S=_e(S+A*(v?1:-1)*1.32,0,1),T+=((a.departed?1:0)-T)*C0(2.95,A),k=_e(k+A*(M?S<.21?.93:0:-1.41),0,1);const B=f1(k),K=M?ne.lerp(1,o.zoom,ne.smoothstep(k,.244,1)):o.zoom;R+=(K-R)*C0(9,A);const O=f1(S);if(Ze.set(w()+.029*N,0,-_.y*.074),nt.setFromEuler(Ze).slerp(T4,1-T).premultiply(q),a.bank){const ee=a.battle?Math.sin(a.bank):a.bank;nt.multiply(f.setFromAxisAngle(Eo.set(0,0,1),-ee*(.59-.3*f1(S))))}c.slerp(nt,C0(a.battle?13:9,A)),t.quaternion.copy(c),B>0&&(Ze.set(-.146,-1.73,0),t.quaternion.slerp(nt.setFromEuler(Ze).premultiply(e.quaternion),B)),Ze.set(o.pitch,o.yaw,0),t.quaternion.multiply(nt.setFromEuler(Ze));const G=Math.max(1,1.18/t.aspect),W=Math.min(1,R/.64),Q=1-ne.smoothstep(W,.202,1);Bs.set(-.69*P.x,6.04-.52*P.y+V*.28,29+V*1.02+N*5.85-.56*P.z).multiplyScalar(Math.max(R,.64)*G).lerp(Eo.set(0,0,19.1*G),Q).applyQuaternion(t.quaternion),Q>0&&Bs.addScaledVector(Eo.set(0,1.395,-3.062).applyQuaternion(e.quaternion),Q),t.position.copy(D).add(Bs),a.range<2e4&&s(D,t.position),zt.copy(R4);const $=_e(o.pitch,-.92,.85),J=_e(o.yaw,-2.08,2.08),oe=$*.62,be=.126*Math.cos(oe)-.11*Math.sin(oe);zt.x-=O*be*Math.sin(J),zt.y+=O*(.11*(Math.cos(oe)-1)+.126*Math.sin(oe)),zt.z+=O*(.126-be*Math.cos(J)),zt.x-=.044*P.x+.021*_.y,zt.y-=.031*P.y+.012*_.x,zt.z+=.082*N-.042*P.z,zt.applyQuaternion(e.quaternion).add(D),Ca.set(0,1,0).applyQuaternion(e.quaternion),Eo.subVectors(t.position,zt);const H=Eo.dot(Ca);Eo.addScaledVector(Ca,-H);const X=f1(_e((1-O)/.22,0,1));t.position.copy(zt).addScaledVector(Eo,(1-O)*X).addScaledVector(Ca,(1-O)*H+Math.sin(O*Math.PI)*1.72),Ze.set(_e(o.pitch,-.92,.85)-.127+.019*N,_e(o.yaw,-2.08,2.08),0),F1.setFromEuler(Ze).premultiply(e.quaternion),t.quaternion.slerp(F1,O),Ze.set(.35*E*Math.sin(42*C)+.002*Math.cos(.85*C),E*.29*Math.cos(36*C),E*.28*Math.cos(21*C)),t.quaternion.multiply(nt.setFromEuler(Ze));const Y=ne.lerp(55,74*Math.sqrt(Math.max(.64,R)),O);if(t.fov=_e(Y+Math.min(8.8,F*.0085)+V*5.3+N*7.1,39,101),W<1&&(t.fov=ne.radToDeg(2*Math.atan(Math.tan(ne.degToRad(.5*t.fov))*ne.lerp(W,1,O)))),z&&(t.position.copy(D),t.quaternion.copy(q).multiply(nt.setFromEuler(Ze.set(o.pitch,o.yaw,0))),t.fov=_e((a.lens||58)*R,5,110)),l>=0||h>0){const ee=Va[l];if(ee){const s0=ee.h*es(ee);p.set(ee.x,Si+.356,ee.z),h===0&&(u.copy(p),d=s0);const D0=C0(8.8,A);u.lerp(p,D0),d+=(s0-d)*D0}h=_e(h+A*(ee?S>.84?1.85:0:-2.36),0,1);const ae=f1(h)*O;p.copy(u),p.y+=.212*(1-ne.smoothstep(Math.abs(p.x),.05,.653));const he=p.applyQuaternion(e.quaternion).add(D);t.position.lerp(he,ae),f.setFromEuler(Ze.set(-Math.PI/2+o.pitch,o.yaw,0)).premultiply(e.quaternion),t.quaternion.slerp(f,ae);const Ee=Math.max(d,.2488/t.aspect),x0=ne.radToDeg(2*Math.atan(.5*R*Ee/.356));t.fov=ne.lerp(t.fov,x0,ae)}if(i=_e(i+A*(r?S>.94&&h===0?1.72:0:-2.63),0,1),n=0,i>0){const ee=f1(i)*O;p.copy(Lr),V1.set(.068,.173,.017).add(go),Fr.lookAt(p,V1,C4),f.setFromRotationMatrix(Fr).multiply(nt.setFromEuler(Ze.set(o.pitch,o.yaw,0))).premultiply(e.quaternion),p.y+=.12*(1-ee),t.position.lerp(p.applyQuaternion(e.quaternion).add(D),ee),t.quaternion.slerp(f,ee),t.fov=ne.lerp(t.fov,ne.radToDeg(2*Math.atan(.312*R/Math.min(1,t.aspect/1.42))),ee),Os.setFromEuler(Ze.set(Di(_),0,Ei(_))),V1.set(.017,.183,.044).applyQuaternion(Os).add(go),V1.sub(Lr).applyQuaternion(e.quaternion).applyQuaternion(Os.copy(t.quaternion).invert()),n=-V1.z}if(x>=0){const[ee,ae,he,Ee,x0,a0,s0]=Ra[x],D0=a0<1,e0=D0?a0:a0*G;t.quaternion.copy(e.quaternion).multiply(nt.setFromEuler(Ze.set(ee,ae,he))),p.set(0,Ee,x0).applyQuaternion(e.quaternion).add(D),F1.setFromEuler(Ze.set(o.pitch,o.yaw,0)),D0||t.quaternion.multiply(F1),t.position.set(0,0,e0).applyQuaternion(t.quaternion).add(p),D0?t.quaternion.multiply(F1):a.range<2e4&&s(D,t.position);const t0=s0*_e(R,.42,1.75)*(D0?G:1);t.fov=ne.radToDeg(2*Math.atan(.5*t0/a0)),n=D0?a0-.156:t.position.distanceTo(p)}else M&&k>.8&&(p.set(0,1.456,-3.025).applyQuaternion(e.quaternion).add(D),n=t.position.distanceTo(p));return t.updateProjectionMatrix(),t.updateMatrixWorld(),O}return{reset:m,toggle:y,insertView(){v||y(),l=-1,r=!r,o.pitch=o.yaw=0,o.zoom=1},get focus(){return n},get aperture(){return x>=0?Ra[x][5]<1?.152:3.6:M&&k>.8?ne.smoothstep(k,.8,1)*3.6:ne.smoothstep(i,.25,1)},consoleView(){r=!1,v||y(),l=l===Va.length-1?-1:l+1,o.pitch=o.yaw=0,o.zoom=1},get panel(){return x>=0?"Crew  "+(x+1)+" / "+Ra.length:r?"Flight controls":Va[l]?.name},crewView(A){b(),z&&(a.lifting=!0),x=A??(x===Ra.length-1?-1:x+1),z=v=M=!1,k=S=0,o.yaw=o.pitch=0,R=o.zoom=1},get portrait(){return x},inspect(){b(),x=-1,z&&(a.lifting=!0),z=v=!1,M=!M,o.yaw=o.pitch=0,o.zoom=M?.054:1},get wing(){return M||x>=0},survey(){b(),x=-1,M=!1,k=0,z=!z,z||(a.lifting=!0),v=!1,R=o.zoom=1,S=0},get nose(){return z},step:g,get cabin(){return v},get aligned(){return T}}}const J1=document.querySelector("#space"),Un=J1.getContext("webgl2",{powerPreference:"high-performance",alpha:!1});if(!Un)throw document.querySelector("#loading small").textContent="WebGL 2 is unavailable. Enable hardware acceleration and reload the demo.",new Error("WebGL 2 required");const Xo=!!Un.getExtension("EXT_clip_control"),Oe=new Pl({canvas:J1,context:Un,reversedDepthBuffer:Xo,logarithmicDepthBuffer:!Xo,powerPreference:"high-performance"});Oe.info.autoReset=!1;const o0=new Zr(55,1,.035,22e5),O0=new Mn,D4=new Cl;async function ms(t){const e=await(await fetch(t)).arrayBuffer(),a=new Uint8Array(e);return a[0]!==31||a[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const E4=ms(r3).then(ul),q4=ms(i3),j4=fetch(n3).then(t=>t.arrayBuffer()),In=location.hash==="#chase"&&!document.body.dataset.demo,Vr=ms(In?p3:bc),L4=ms(u3),F4=fetch(h3).then(t=>t.arrayBuffer()),V4=Promise.all(Array.from(document.querySelectorAll("[data-planet]"),t=>D4.loadAsync(t.href))),vs=hl(),ea=T3(Oe),yo=await V4.catch(t=>{throw document.querySelector("#loading small").textContent="Planet textures could not load. Check the local files and reload the demo.",t}),Fe=pl(vs,ea.shadowSize,Xo,yo[9],yo[10]),Li=await E4,Fi=Ac(Li),re=new Hr(Fi),vt=Tc(vs,yo[0]);vt.params.cumulus={value:Pc()};const Jt=O3(Oe,o0,Xo,vt.params),_n=L3(vt,yo[1],yo[2],yo[11],await j4),Wo=s3(O0,vt.params,Li,yo.slice(3,9).concat(yo.slice(12))),Nn=Ec(Wo.uniforms);Fe.setMeter(Nn.texture);O0.add(_n);const{station:N0,lab:G1}=A4(Fe);O0.add(N0);const Qe=new Re;O0.add(Qe);const m1=Z2(Qe,Fe);Jt.installPane(m1.windshield);const bt=u4(Qe,Fe);Fe.railLight(Oe,bt.breakers);Fe.reading.prepare(Oe,bt.trimParts,bt.breakers);l3(N0,Qe,bt.home,await F4);c3(N0,Qe,bt.home,await L4);d3(N0,await q4);const un=M3(Oe,Qe,bt,m1.windshield,Jt.pits,Fe.visor),hn=kc(Qe,vs),U4=w3(m1,vs,Fe),Vi=_0.clone(),I4=L(0,0,-1e3),_4=G1.localToWorld(Ja(0,-29.5,6.2));function Ui(){Vi.copy(_0);const t=N0.visible;N0.visible=!0,Fe.yard.draw(Oe,N0,I4),N0.visible=t,Fe.lab.draw(Oe,G1,G1.position),Fe.bench.draw(Oe,G1,_4)}Ui();vt.update(re,Qe.position,0);Wo.update(re);const Ii=g3(Oe,O0,Qe,Fe,vt.params,Xo);Ii.init();const N4=Oe.compileAsync(bt.home,o0,O0),_i=_r(N0),wo=N0.clone();wo.traverse(t=>{t.matrixWorldAutoUpdate=!0});wo.matrixAutoUpdate=!0;wo.visible=!1;O0.add(wo);const B4=L(),Ia=L(),Ur=new rs,Ir=new De,$s=new ss(L(),10600);function O4(t){const e=wo.position.copy(re.position).negate();t&&e.add(t);const a=e.lengthSq();if(a<26e3**2)return!0;if(t&&(Ir.multiplyMatrices(o0.projectionMatrix,o0.matrixWorldInverse),Ur.setFromProjectionMatrix(Ir,o0.coordinateSystem,o0.reversedDepth),$s.center.copy(e),!Ur.intersectsSphere($s)))return!1;Ia.subVectors(xn,re.position);const o=ne.clamp(e.dot(Ia)/a,0,1);return B4.copy(e).multiplyScalar(o).distanceTo(Ia)>tt-$s.radius}const g1=ml(J1,t=>Ct.run(t),re),X0=P4(o0,Qe,re,g1.look,_i.clip),ts=N0.children.slice(),xs=new Re;O0.add(xs);const $4=A3(xs,Fe,ts),H4=y3(Oe,O0,G1,Qe,xs,Fe.shields),os=k3(),Tt=In?vl(O0,Oe,Fe,ea,Xo,re,os,await Vr,N0):xc(O0,Oe,Fe,ea,Xo,re,os,await Vr,Qe,_n,vt.params,()=>{g1.reset(),X0.reset(),Jt.cut()}),Ct=v3(re,X0,os,g1,Jt.cut,Tt);await N4;function W4(){const t=new Hr(Fi);t.heat=1,t.altitude=t.clearance=12,bt.show(1,t,0,ts),o0.position.set(0,1.4,-3),o0.updateMatrixWorld(),hn(t,0,1),Fe.project(Oe,Qe,!0),un(1),Jt.resize(224,126,ea.samples),vt.params.cartesian.value.set(0,684e3),Wo.update(t),vt.params.altitude.value=12,Nn.read(Oe),Wo.reflect(Oe,o0),Jt.render(O0,0,1,g1.look,null,.62,1),un(0),bt.show(0,re,0,ts),hn(re,0,0),Wo.update(re),vt.update(re,Qe.position,0),Jt.cut()}W4();(In||location.hash==="#defense"||location.hash==="#battle"||document.body.dataset.start==="battle")&&Ct.run("battle");const K4=R3(o0,Jt,_n,ea);let Ht=0,Hs=0,Pa=0,pn=!1;const Da=1/120;window.addEventListener("resize",()=>{pn=!1});window.framesDrawn=0;function mn(t){const e=Hs?Math.min(.0667,(t-Hs)*.001):0;if(Hs=t,Ct.paused||K4(e),Ct.paused&&pn){requestAnimationFrame(mn);return}pn=Ct.paused,Oe.info.reset();const a=g1.read(e);if(!Ct.paused)for(Ht+=e,Pa+=e;Pa>=Da;){if(re.battle){if(Tt.step(Da,a),Tt.readout.complete){Ct.run("finish"),Pa=0;break}}else re.step(Da,a,_i.contact);Pa-=Da}const o=re.range<26e3;xs.visible=N0.visible=o;const s=re.battle?Tt.readout.route.yard:null;o&&$4(Ht,re.velocity.length(),re.velocity);const c=X0.step(e,Ht);if(o||(o0.position.sub(re.position),Qe.position.set(0,0,0),o0.updateMatrixWorld()),Tt.update(o0),wo.visible=!o&&(!re.battle||!!s)&&O4(s),vt.update(re,Qe.position,Ht),Wo.update(re),(o||wo.visible)&&Vi.distanceToSquared(_0)>1e-5&&Ui(),Fe.setAir(re),s&&wo.visible){Fe.shared.origin.value.sub(s),Fe.shared.passage.value.x=ne.smoothstep(Fe.shared.origin.value.length(),6900,7900);const p=Ia.subVectors(s,xn),f=Math.sqrt(1-tt**2/p.lengthSq());Fe.shared.yardSunlight.value=ne.smoothstep(_0.dot(p.normalize())+f,-.006,.006)}H4(re.position,_0),Fe.reading.follow(Qe,Ct.reading);const u=o0.fov<33||X0.portrait>=0;X0.nose||bt.show(c,re,Ht,re.battle?Tt.readout:ts,u),Fe.glass.uniforms.visibility.value=1-ne.smoothstep(c,.71,.93),m1.verniers(re,Ht),U4(Ht,re),hn(re,Ht,c),Qe.visible=!X0.nose&&!(re.battle&&Tt.readout.respawn),(Qe.visible||re.battle)&&re.altitude<24500&&Nn.read(Oe),Qe.visible&&(Ii.take(re.position),m1.canopy.visible=!0,Fe.project(Oe,Qe,c>.43||u),m1.canopy.visible=c<.934,un(c,u&&c<.888),bt.selectRacks(o0)),Wo.reflect(Oe,o0,Tt.mirror),Jt.render(O0,Ht,c,g1.look,o?null:re.position,X0.focus,X0.aperture),os.update(re,c,Ct.paused),Ct.update(o0,c),window.framesDrawn||document.querySelector("#loading").remove(),window.framesDrawn++,(window.framesDrawn%16===1||re.battle&&Tt.readout.complete)&&(window.stats={...Tt.stats(),draws:Oe.info.render.calls,triangles:Oe.info.render.triangles,speed:re.velocity.length(),height:re.altitude,clearance:re.clearance,air:re.air,heat:re.heat,route:re.routeTime,guided:re.guided,orientation:re.orientation.toArray(),position:re.position.toArray(),resolution:[J1.width,J1.height],portrait:X0.portrait,camera:X0.cabin?"interior":X0.wing?"wing":X0.nose?"survey":"chase"}),requestAnimationFrame(mn)}requestAnimationFrame(mn);
