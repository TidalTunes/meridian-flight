import{v as j,f as Pl,l as ha,a as pa,r as k0,t as as,b as ce,P as ae,T as Z,m as ws,s as mn,c as Dl,d as ke,e as ne,h as Bn,g as ql,i as El,j as jl,k as Vl,n as Gt,o as Y0,p as ss,q as Ll,u as Fl,w as Ca,x as Il,y as Ul,z as ie,A as _l,B as Nl,C as T0,D as fi,E as Bl,F as $l,G as Ol,H as Wl,I as Hl,J as di,K as Qe,L as Kl,M as K0,N as lo,O as co,Q as F0,R as Mt,S as Zo,U as xn,V as vn,W as bn,X as gn,Y as ui,Z as hi,_ as yn,$ as Ql,a0 as $1,a1 as gr,a2 as Gl,a3 as Pa,a4 as Da,a5 as qa,a6 as Ea,a7 as wn,a8 as Xl,a9 as $n,aa as Yl,ab as Zl,ac as pi,ad as Jl,ae as Ns,af as ec,ag as tc,ah as oc,ai as mi,aj as ac,ak as sc,al as nc}from"./formation-cvMCG3nk.js";import{cg as pe,M as ze,cj as se,co as No,cn as C0,cm as Io,K as Me,D as Ct,h as P0,i as Te,x as m1,aU as ya,L as wa,z as Ma,V as x1,av as xi,ci as Pe,J as vi,cx as rc,cp as Ms,k as We,cy as bi,C as v0,az as V1,cz as ic,bH as Tt,q as On,aD as Wn,cr as ka,cA as lc,cB as cc,cC as fc,c5 as Hn,f as Ie,cu as gi,ch as U1,cD as yi,ai as _1,o as y0,c6 as dc,y as uc,a as S0,am as L1,O as za,aM as Kn,cl as ks,cE as Qn,H as v1,cf as Bo,F as zs,d as wi,P as Mi,ah as yr,cF as ki,bI as hc,U as Ss,ck as As,X as Gn,g as zi,u as Si,B as pc,cG as mc,cH as Xn,cI as xc}from"./three-core-BIjbzjfI.js";import{W as Yn,a as vc}from"./three-renderer-Bm35c4Sw.js";import"./spatial-index-DHWp5iJc.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const f of r.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&o(f)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();const Mn=[-15600,699500,12,Math.PI/2,0,0,0,.19,.894,.183,.78,.75,-.265,0],so=(t,e)=>-(t*t+e*e)/(2*k0);function bc(){const t=Pl(Mn[0],Mn[1],0),{up:e,right:a}=ha(t,pa()),o=new pe().setFromRotationMatrix(new ze().lookAt(j(),a,e)),s=o.clone().invert();return{origin:t,rotation:o,inverse:s,yard:null}}const Oe=new pe().setFromAxisAngle(j(1,0,0),-.285),Zn=j(0,30200,47200),l0=(t,e,a)=>j(t,e,a).applyQuaternion(Oe).add(Zn),to=j(0,1120,3500),ma=-5120,Jn=[["BREAKWATER",1280,1780],["WEST RELAY",-3190,-650],["CROWN ARRAY",290,-2690]],Ai=[8,1,5],Ti=[288,78,184],kn=[[-2100,2020],[-4440,1540],[-3400,560],[2430,940],[170,-1450],[1400,-2340],[-2870,-2240],[-4660,-1850],[730,1140],[-790,240]],gc={carrier:["Resolute","Tianhe"],frigate:["Kestrel","Haiyan"],interceptor:["Rook","Jade"],heavy:["Goshawk","Manta"],special:["Shepherd","Lantern"],jet:["Shrike","Petrel"],battery:["Sentry","Sentry"],node:["Relay","Relay"]},yc={carrier:[2750,16500,23],frigate:[670,1620,38],special:[108,720,72],interceptor:[9,52,263],heavy:[12,86,221],jet:[11,48,234],battery:[24,116,0],node:[101,680,0],player:[9,100,310]};function er(t,e){const a=[];if(t==="battery")return[j(0,5,0)];for(const o of[-1,1])if(t==="frigate")(e?[308,335,335,319,282,214]:[112,131,155,201,202,184]).forEach((r,f)=>a.push(j(o*r,e?10:4,(f-2.5)*(e?99:140))));else if(t==="carrier")for(let s=0;s<8;s++)a.push(j(o*(e?676:575),e?64:45,s*390-1320));return a}const c0=-2390,oa=-1810,{smoothstep:Xt}=se,{sin:Oo,cos:ja,abs:et,hypot:wc,max:y1,min:Pt}=Math;function e1(t,e,a=-1e3,o){if(et(t)>11100||et(e)>11600)return a;const s=281*Oo(t*.00137+e*5e-4)+117*ja(e*.00313-t*.00349)+47*Oo(t*.0108+e*.006)+18*Oo(e*.0251+t*.022),r=t+.47*s,f=e+s,u=Pt(-f-3120,8660-et(r+840)),d=Pt(r-2020,4640-f,8960-r),c=r+8390+457*Oo(f*.0017)+346*ja(r*.00185-f*.0032)+.61*s,l=Pt(-r-6010,1770-f,c),n=Pt(929-et(t+5120+.3*s),2070-et(e+170+.59*s)),i=1-wc((r+1150)/3090,(f+1830)/3210),h=Pt(1100-et(t+190),e-493+.32*s),p=Pt(36+.012*(e+1150)-et(t+348),e+1280,990-e),b=Pt(129+36*ja(.004*t)-et(e-432-38*Oo(.0048*t)),t+3400,-1370-t),m=Pt(67+.021*(e+2820)-et(t+2089-47*Oo(e*.004)),e+2820,470-e),v=Pt(y1(u,d,l,n,i*1710),-y1(h,p,b,m)),w=320*Oo(.00131*t+e*75e-5)+146*ja(.0026*e-t*.00175),k=Xt(-e+w,4580,8430)*Xt(9320-et(t),0,3150),z=Xt(t+.9*w,3090,7250)*Xt(6900-e,0,4600),S=Xt(-t+.37*w,6280,7890)*Xt(c,-115,672),T=y1(k,z,.79*S)*Xt(v,-95,1510),R=T>0&&o?as(o,-24900+1.47*t,458600-.803*e):1660,M=.72+.28*Xt(T,0,.67),x=Pt(6.1,v*.107)+T*M*(64+.397*y1(0,R-629)),y=y1(et(t+.79*s),et(e+.87*s));return y1(a,x-1400*Xt(y,9290,10800))}const Mc=`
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
`,{sin:tr,cos:ns,abs:kc,hypot:zc}=Math,{smoothstep:wr}=se,Va=t=>247*tr(.00124*t)-62*ns(.00361*t),La=t=>161*ns(.00166*t)+37*tr(.00315*t),Sc=(t,e,a)=>{const o=.57+.23*tr(.00263*t+.00148*e)+.21*ns(.00331*e-.00226*t)+.18*ns(.00134*e+.0012*t);return wr(o,.18,.72)*(1-wr(a,49,175))};function Ac(t,e){const a=(r,f)=>e1(r,f,-1e3,e),o=ce(938451);let s=0;for(let r=-55;r<=35;r++)for(let f=-48;f<=27;f++){const u=(r+.5)*154,d=(f+.5)*166,c=u+Va(d),l=d+La(c);if(c<2910&&c>-6450&&l>-4770&&l<2980)continue;const n=a(c,l);if(n<5||n>284)continue;const i=Sc(c,l,n);if(i<.1||o()>i*1.1)continue;const h=zc(a(c+62,l)-a(c-62,l),a(c,l+62)-a(c,l-62));if(h>31)continue;const p=i>.74&&h<17&&o()<.46,b=h<9&&n<50&&o()<.15,m=b?1:p?2:3,v=b?3:o()<.57?0:2,w=b?o(9,19):p?o(27,70):o(7,20),k=o(.52,1.07);for(let z=0;z<m;z++)for(const S of[-1,1]){if(!p&&!b&&o()>.38+.56*i)continue;const T=d+(z+.5-m*.5)*132/m+o(-4,4),R=u+S*(b?33:41)+Va(T),M=T+La(R),x=a(R,M);if(x<5||kc(x-n)>14)continue;const y=o(.76,1)*(b?52:p?51:35),g=o(.75,1)*(b?111:p?31:23),A=-Math.atan((La(R+20)-La(R-20))*.025),C=b?.25*A+.75*Math.atan((Va(T+32)-Va(T-32))/64):A,D=x+1.32+h*.051,E=w*o(.78,1.25);t(R,M,y+5,14,g+5,D-14,C,9,.69,1),t(R,M,y,E+10,g,D-10,C,v,k*o(.8,1.16),0,!0),t(R,M,y*.38,o(1.5,4.2),g*.43,D+E,C,5,.83,1),s++}}return s}const Ri=`
vec2 parcelPoint(vec2 p){
  float v=p.y-161.*cos(.00166*p.x)-37.*sin(.00315*p.x);
  return vec2(p.x-247.*sin(.00124*v)+62.*cos(.00361*v),v);
}
float village(vec2 p,float h){
  float valley=.57+.23*sin(.00263*p.x+.00148*p.y)+.21*cos(.00331*p.y-.00226*p.x)+.18*cos(.00134*p.y+.0012*p.x);
  float edge=max(max(p.x-2670.,-6190.-p.x),max(-4590.-p.y,p.y-2790.));
  return smoothstep(-40.,240.,edge)*smoothstep(.18,.72,valley)*(1.-smoothstep(49.,175.,h));
}
`,Tc=`
${Ri}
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
`,{sin:or,cos:rs,hypot:Rc,PI:Cc,atan2:Pc}=Math,i1=-2340,l1=105,ar=181,ia=146,Nt={x:i1,z:l1,a:ar,b:ia},la=so(i1,l1),t1=32,P1=.421,R1=(t,e)=>77+5*rs(2*t)-8*e+6.5*or(e*Cc)+(3.95-2.8*e)*rs(t1*t),Ci=t=>103+5*rs(2*t),q0=(t,e,a)=>j(i1+ar*e*or(t),la+a,l1+ia*e*rs(t));function Dc(t,e,a,o){const s=(t-i1)/ar,r=(a-l1)/ia,f=e-la,u=o/ia;if(Math.abs(s)>1.22+u||Math.abs(r)>1.22+u||f>109+o||f<9-o)return!1;const d=Rc(s,r);if(d>1.22+u)return!1;if(f<12.2+o)return!0;if(d<P1-u)return!1;const c=Pc(s,r);if(d<1.04+u){const l=Math.max(0,Math.min(1,(1.02-d)/(1.02-P1)));if(f<=R1(c,l)+o+1&&f>=R1(c,l)-o-5||f<71+o&&(d>=.82-u||f<14+o+(d+u-P1)*102))return!0}return f>13-o&&f<Ci(c)+o&&Math.abs(d-1.025)<.05+u&&Math.abs(or(.5*t1*c))<(o+2)*t1/(2*ia)}function qc(t,e){const a=new ae(1,432),o=14211018,s=10922928,r=10314305,f=4539980,u=2171434,d=3691104,c=(m,v,w=96)=>Array.from({length:w},(k,z)=>{const S=z*Z/w;return q0(S,m,typeof v=="function"?v(S):v)});function l(m,v){a.surface(m.map(([w,k])=>c(w,k)),w=>v[w],!1)}l([[1.213,-7],[1.213,10.5],[1.14,10.5],[1.136,12],[.003,12]],[f,s,u,8617586]),l([[.931,11],[.942,20],[.974,20],[.979,24],[.949,25],[.969,35],[.99,36],[.99,38],[.965,38],[.997,52],[1.018,52],[1.018,55],[.997,55],[1.008,58],[1.013,66],[.988,68],[.833,68],[.815,56],[.782,55],[.666,41],[.673,39],[.663,36],[.554,28],[.555,26],[.435,14],[.435,11]],[d,f,s,u,d,f,o,f,d,f,o,f,r,11033913,o,u,f,7354670,o,u,11687232,f,8077366,u,f]);for(const[m,v,w]of[[.979,32,o],[1,48,s],[1.018,57,u],[1.018,61,s],[1.015,65,s],[.823,56,o],[.667,40,r]])l([[m,v],[m,v+1.2],[m-.02,v+1.2]],[w,w]);const n=[],i=t1*6,h=(m,v)=>q0(m,1.02-(1.02-P1)*v,R1(m,v));for(let m=0;m<=7;m++)n.push(Array.from({length:i},(v,w)=>h(Z*w/i,m/7)));a.surface(n,(m,v)=>v%6===0?14473678:16118760,!1,!0,.33),a.surface([c(P1,m=>R1(m,1),i),c(P1,m=>R1(m,1)-4,i)],u,!1),a.surface([c(1.02,67,i),c(1.02,m=>R1(m,0),i)],3492181,!1);const p=(m,v,w,k)=>a.beam(m.toArray(),v.toArray(),w,k);for(let m=0;m<t1;m++){const v=m*Z/t1,w=Z/t1,k=q0(v,1.054,Ci(v)),z=q0(v,1.016,58);for(const S of[-1,1]){const T=q0(v+S*.29*w,1.109,12);p(T,z,2.42,s),p(z,q0(v+S*.46*w,1.019,67),1.83,o),p(T,k,.53,f),p(k,h(v+S*.37*w,.65),.58,o),p(z,q0(v+S*.5*w,1.021,58),1.16,f)}p(z,k,2.27,o),p(k,h(v,1),.88,f);for(let S=0;S<7;S++)p(h(v,S/7),h(v,(S+1)/7),1.27,s);for(let S=0;S<5;S++){const T=v+w*(S*.2);p(q0(T,.961,25),q0(T,.981,35),.88,f),p(q0(T,.976,38),q0(T,1.001,52),.95,s),p(q0(T,1.018,56),q0(T,1.021,68),.63,f)}if(m%4===0){const[S,T,R]=q0(v,1.055,12).toArray();a.box(S,T+4.2,R,26,8.4,18,d,[0,v,0]),a.box(S,T+8.9,R,35,1.2,32,o,[0,v,0])}}for(let m=-5;m<=5;m++)a.box(i1+m*10,la+12.06,l1,10,.1,68,m%2?4350765:4811317);for(const m of[-1,0,1])a.box(i1+m*52.5,la+12.17,l1,.45,.15,65,o);for(const m of[-1,1])a.box(i1,la+12.17,l1+m*32.4,105,.15,.45,o);const b=a.mesh(t,e);return b.renderOrder=16,b}const{sin:Ze,cos:Ht,floor:Pi,ceil:Ec,min:Bs,max:Ga,abs:Jo,hypot:zn}=Math,Xa=-7168,Ya=8,oo=1536,ca=t=>641+33*Ht(.004*t)+38*Ze(.0048*t),Di=`
uniform sampler2D cityRoof;
vec2 cityUV(vec2 p){return (p+${-Xa}.)/${Ya*oo}.;}
`;function Mr(){const t=new Uint8Array(oo*oo),e=s=>Pi((s-Xa)/Ya);function a(s,r,f,u,d,c){const l=Ht(d),n=Ze(d),i=(Jo(f*l)+Jo(u*n))*.5,h=(Jo(u*l)+Jo(f*n))*.5,p=Bs(oo-1,e(s+i)),b=Bs(oo-1,e(r+h)),m=Ga(0,e(s-i)),v=Ga(0,e(r-h)),w=Ga(1,Bs(255,Ec(c/3)));for(let k=v;k<=b;k++){const z=Xa+(k+.5)*Ya-r;for(let S=m;S<=p;S++){const T=Xa+(S+.5)*Ya-s;if(Jo(T*l-z*n)>f*.5||Jo(T*n+z*l)>u*.5)continue;const R=S+k*oo;t[R]<w&&(t[R]=w)}}}function o(s,r,f,u){const d=e(r+u*.5),c=e(s+f*.5);for(let l=e(r-u*.5);l<=d;l++)for(let n=e(s-f*.5);n<=c;n++)if(t[n+l*oo])return!1;return!0}return{levels:t,plot:a,vacant:o}}function jc(t){const e=ce(4821);function a(r,f,u,d=!1){let[c,l,n]=r(0);for(let i=1;i<=f;i++){const[h,p,b]=r(i/f),m=Math.atan2(h-c,p-l),v=zn(h-c,p-l),w=(b-n)/v,k=(n+b)*.5,z=(S,T,R,M,x,y,g=0,A=!1)=>t((h+c)/2+S*Ht(m),(p+l)/2-S*Ze(m),T,R,v+2.8,k+M,m,x,y,g,A,w);z(0,u,3.6,-3.6,4,.7,0,!0),d&&z(0,u+38,26,-29.6,9,.86,0,!0),z(0,1.4,.54,.02,9,1.1,1),k>14&&i%2===0&&t(c,l,6,20+n,8,-23,m,9,1,0,!0);for(const S of[-1,1]){if(z(S*(u*.5-2.1),4.2,.78,0,9,.92),k<14){const T=S*(u*.5+3),R=e(5.4,12);t(c+T*Ht(m),l-T*Ze(m),R,R*e(.93,1.54),R,k-.58,m,7,e(.84,1.33))}e()<.7&&t(c+7*S*Ht(m),l-7*S*Ze(m),2.2,1.57,5,k+.13,m,5,e(.39,2),1)}c=h,l=p,n=b}}const{x:o,z:s}=Nt;a(r=>[o+245*Ze(r*Z),s+200*Ht(r*Z),11.1],64,25,!0),a(r=>[-2198-30*Ze(r*8)-53*r,-2940+r*2860,11+27*Ze(Math.PI*r)**2],97,28),a(r=>[-3650+1500*r,120-253*Ze(Math.PI*r*.78),11.8+16*Ze(Math.PI*r)**4],55,31),a(r=>[-3800+6100*r,-3492-119*Ze(5.93*r),10.7+23*Ze(3*Math.PI*r)**4],102,34),a(r=>[-2190+4040*r,-1410-53*Ze(r*7.25),12+14*Ze(Math.PI*r*3)**4],80,29),a(r=>[-2663+48*Ze(5*r),-370+1240*r,12+39*Ze(Math.PI*r)**2],39,29),a(r=>{const f=-3230+1800*r;return[f,ca(f),11.7]},68,21,!0),a(r=>[-2340+59*Ze(5.1*r),ca(-2340)+628*r,11+8*Ze(Math.PI*r)**2],22,19)}function Vc(t,e,a,o){const s=(c,l)=>e1(c,l,-1e3,o),r=ce(1946);let f=0;const{x:u,z:d}=Nt;for(let c=0;c<55;c++){const l=-3214+c*32,n=ca(l),i=Math.atan2(32,ca(l+16)-ca(l-16));e(l,n-45,38,25,34,-17,i,9,.85),e(l,n-46,27,1.48,35,8,i,7,1.09),e(l,n-65,6,19,36,-13,i,9,1.23);for(let h=0;h<3;h++){const p=r(-16,16),b=r(9,16);e(l+p,n-43+p*Ht(i)+r(-7,7),b,b*r(.84,1.47),b,9,i,7,r(.8,1.63))}if(c%5===3&&(e(l,n-81,33,12,11,-7,i,9,1.17),e(l,n-98,5,11,47,-6,i,9,1)),!(l<-2570||l>-1910||!t.vacant(l,n+89,29,130))){e(l,n+89,139,25,38,-17,i,4,1.12),e(l,n+87,113,1.56,37,8.1,i,7,1.23);for(let h=0;h<6;h++){const p=r(8,19);e(l+r(-16,16),n+r(33,140),p,p*r(.68,1.26),p,9,i,7,r(.77,1.34))}}}for(let c=0;c<12;c++){const l=-3050+c*40;if(e(l,162,40.2,27,229,-17,0,9,.86),c%3===1&&e(l,312,8,15,r(69,145),-12,.03,9,.86),c%4!==2){const n=r(13,35);e(l,95,35,n,71,10,0,2,r(.8,1.36),0,!0),e(l,95,36,1.9,72,10+n,0,5,1.62,1),f++}}for(let c=0;c<72;c++){const n=-5560+c*94,i=-620-121*Ht(n*.002);for(let h=0;h<88;h++){const p=i+(h-44)*94;if(p<-4290||p>3360||Jo(p+348)<116&&n>-1290||a(p,n,94,94)||zn((p-u)/290,(n-d)/278)<1.21||n>480&&p>-2380&&p<1980)continue;const b=s(p,n);if(b<1||b>153||!t.vacant(p,n,75,75)||zn(s(p+42,n)-b,s(p,n+42)-b)>12)continue;const v=.231*Ze(.002*n),w=Ga(9,b+1);if(r()<.14)continue;e(p,n,94*1.03,25+b,94*1.03,w-25-b,v,4,r(.67,1.31)),e(p,n,78,1.1,76,w,v,9,.88,1);const k=n<134&&n>-1560&&p<-1730,z=Ze(.005*p+n*.002)+Ht(.004*n-p*.001);for(const S of[-1,1]){const T=p+S*21*Ht(v),R=n-S*21*Ze(v),M=(k?38:8)+r(6,k?143:53)*(.76+.26*z),x=r(22,36),y=r(25,66);e(T,R,x,M,y,w,v,k?3:Pi(r(0,4)),r(.64,1.37),0,!0),f++,e(T,R,x*.67,r(1,7),y*.57,w+M,v,5,r(.65,1.51),1)}}}for(let c=0;c<19;c++){const l=u+(c-9)*24;e(l,312,24.3,26,83,-18,0,9,1.09),e(l,328,24.25,.64,17,8,0,4,1.28,1);for(const n of[-6,6]){const i=r(10,20);e(l+n,346,10,i,i*.61,8,0,7,r(.52,1.12))}if(c%4===1){e(l,387,4,7,78,-4,0,9,1.34);for(let n=0;n<8;n++){const i=360+8*n;e(l+7,i,18,2.4,1.15,-1,0,5,1.46,1);const h=r(9,19);e(l+3+h/2,i+3.5,4.6,2.5,h,-.65,1.57,12,1.25),e(l+3+h/2,i+3.5,3.7,1.59,h*.55,1.78,1.57,1,1.19,1),n%3===1&&e(l+4+h/2,i+3.5,.33,h,.33,1.82,0,9,1.45,1)}}}return f}const fe=8,Lc=[[-180,-2520,3640,1920,.037,1],[-3080,-1780,1730,3130,.048,.56],[-1210,-475,1530,1710,-.08,.72],[648,-430,1840,1660,.038,.91],[2230,-1640,1e3,3540,.05,.45],[1280,1290,1510,1500,-.16,.58],[-1650,1490,1690,1730,-.139,.41],[-3230,987,1070,1710,-.021,.28],[2460,794,640,1020,.04,.22],[-4e3,-3940,2860,830,.022,.28],[-1170,-4180,2340,922,-.035,.31],[1070,-4020,1900,810,.03,.34],[-6030,-1730,720,2860,.029,.14],[-5320,2270,2020,780,.03,.21]],kr=[-270,-2310],Fc=[ma,-170,1650,3870,0],[,zr,Ic]=Jn[2];function Uc(t,e,a){const o=e-Ic;if(o<0||o>2800||t<zr-65-.18*o||t>zr+65+.023*o)return a;const s=115+.062*o;return a>s?s+7*Math.sin(t*.053+e*.069):a}const Sr=Math.PI,{sin:E0,cos:N0}=Math;function _c(t){const e=Mr(),a=ce(387237),o=ce(383938),s=ce(9124),r=ce(23841),f=new Map,u=new Map,d=(M,x)=>Math.floor(M/100)+Math.floor(x/100)*1e3;function c(M,x,y,g,A,C,D,E=0,U=!1){const L=Math.cos(D),V=Math.sin(D),N=y/2,B=A/2,P=(Math.abs(y*L)+Math.abs(A*V))/2+9,F=(Math.abs(A*L)+Math.abs(y*V))/2+9,q={x:M,z:x,halfX:N,halfZ:B,c:L,s:V,grade:E,round:U,top:C+g/2,base:C-g/2};for(let I=Math.floor((M-P)/100);I<=Math.floor((M+P)/100);I++)for(let $=Math.floor((x-F)/100);$<=Math.floor((x+F)/100);$++){const O=I+1e3*$;u.has(O)||u.set(O,[]),u.get(O).push(q)}}function l(M,x,y,g=0){if(x>850||Math.abs(M)>9550||Math.abs(y)>9300)return!1;if(Dc(M,x,y,g))return!0;const A=u.get(d(M,y));if(!A)return!1;for(const C of A){const D=M-C.x,E=y-C.z,U=D*C.s+E*C.c,L=x-U*C.grade;if(L>C.top+g||L<C.base-g)continue;const V=D*C.c-E*C.s;if(!(Math.abs(V)>=C.halfX+g||Math.abs(U)>=C.halfZ+g)&&(!C.round||(V/(C.halfX+g))**2+(U/(C.halfZ+g))**2<1))return!0}return!1}let n=1;function i(M,x,y,g,A,C,D,E,U=1,L=0,V=!1,N=0,B=a()){const P=L===4||Math.max(Math.abs(M),Math.abs(x))>5280,F=P?3960:1320,q=Math.floor(M/F)+Math.floor(x/F)*100+(P?1e4:0);f.has(q)||f.set(q,[[],[],[],[],[]]),E===7&&g>2&&(L=3);const I=so(M,x)+g*.5+C;(L===0||L===4)&&E!==6&&E<12&&e.plot(M,x,y,A,D,C+g),f.get(q)[L].push([M,I,x,y,g,A,D,E,U,B,N]),V&&c(M,x,y,g,A,I,D,N,L===4)}const h=[[-590,-2130,78,526],[-255,-2620,91,684],[-78,-2490,75,463],[-1080,-2580,68,393],[414,-804,67,375],[-1150,-293,64,319],[-3394,-1450,56,267],[925,902,64,238]],p=[...h.map(([M,x,y])=>[M,x,y*1.33]),...Jn.map(([,M,x])=>[M,x,145]),...kn.map(([M,x])=>[M,x,40])],b=[[-5150,1850,-5150,2060],[-4377,-1340,-3650,-1340],[-4377,286,-3647,120],[-2470,-1380,-1370,-1380],[-1760,-1770,-1760,-860],[-476,-480,-192,-480],[470,-1780,470,-980],[1180,-51,1180,780],[1322,-2130,1930,-2130],[-1600,119,-1600,820],[-3020,-468,-3020,401],[-3230,1510,-1800,1510],[-1230,1010,830,1010],[1130,-2970,1130,-3880],[-1730,-3170,-1730,-3880],[-830,-4060,-830,-8310],[1540,-4130,1540,-7800],[1970,-1290,2460,581]],m=Mr();jc((M,x,y,g,A,C,D,E,...U)=>{E===4&&m.plot(M,x,y+11,A+7,D,1),i(M,x,y,g,A,C,D,E,...U)});for(const[M,x,y,g]of b)m.plot((M+y)/2,(x+g)/2,49,Math.hypot(M-y,x-g)+9,Math.atan2(y-M,g-x),1);const v=(M,x,y,g)=>p.some(([A,C,D])=>Math.abs(A-M)<D+y/2&&Math.abs(C-x)<D+g/2);for(const[M,x,y,g,A,C]of Lc){const D=Math.cos(A),E=Math.sin(A),U=x===1290||x===1490,L=(q,I,$,O,K,Y,Q,W=1,G=0,J=!1)=>i(M+D*q+E*I,x-E*q+D*I,$,O,K,Y,A,Q,W,G,J),V=Math.round(y/155),N=Math.round(g/144),B=y/V,P=g/N,F=new Uint8Array(V*N);for(let q=0;q<V;q++)for(let I=0;I<N;I++){const $=-y/2+(q+.5)*B,O=-g/2+(I+.5)*P,K=M+$*D+O*E,Y=x-$*E+O*D;if(Math.hypot($/y,O/g)>.575+.049*Math.sin(K*.0047+Y*.0031)&&!v(K,Y,B,P))continue;F[q+I*V]=1,L($,O,B+.13,29,P+.13,fe-29,4,a(.8,1.15));const W=q%5===0||q===V-1||I%7===0||I===N-1,G=B-(W?34:19),J=P-(W?34:19),ee=C<.3&&I%4===1,re=U&&(x===1290?q===0||I===N-1:q===V-1||I===N-1),_=!m.vacant(K,Y,G+4,J+4),H=re||a()<.061||Math.hypot(K+14,Y+1540)<289;if(L($,O,G,1.2,J,fe,H||_?7:9,a(.82,1.26)),W){L($+B/2-4,O,1.7,.16,P*.996,fe+.14,7,.85,1);for(let Xe=0;Xe<4;Xe++)L($+B/2-9,O+Xe*30-45,1.9,1.4,4.5,fe+.2,5,a(.44,2.2),2),L($+B/2-4,O+Xe*30-44,4,7,4,fe+.3,7,a(.82,1.29),2)}const X=Math.exp(-(((K-kr[0])/713)**2+((Y-kr[1])/590)**2)),te=U||x===-475||x===-430,oe=te?Math.max(0,1-Math.abs(K+122)/2180)*(.68+.32*E0(K*.007+Y*.0029)):0,be=.49*C+.68*X+.21*N0(K*.0037)*E0(Y*.0031)+oe*.36,xe=a(.8,1.6)*Math.max(.14,be),Ue=xe>.63||ee?2:3,t0=xe>.44?2:3;!_&&!H&&xe>.51&&!v(K,Y,G,J)&&L($,O,G*.96,10,J*.97,fe,0,a(.7,.92),0,!0);for(let Xe=0;Xe<Ue;Xe++)for(let D0=0;D0<t0;D0++){let g1=function(U0,go,_0,$o,Ra,Sl,Al,Tl,Rl=1,Cl=!1){const vr=je+U0*Re,br=_e+go*Ne;i(M+D*vr+E*br,x-E*vr+D*br,_0,$o,Ra,Sl+fe,A,Al,Tl,Rl,Cl,0,r())};const je=$+((Xe+.5)/Ue-.5)*G,_e=O+((D0+.5)/t0-.5)*J,J0=M+je*D+_e*E,N1=x-je*E+_e*D,Re=G/Ue*a(.55,.89),Ne=J/t0*a(.56,.94);if(v(J0,N1,Re,Ne)||_&&!m.vacant(J0,N1,Re*1.28,Ne*1.2))continue;if(H||_&&r()<.38||a()<.089){for(let U0=0;U0<4;U0++){const go=a(5,13);L(je+a(-15,15),_e+a(-14,14),go*1.39,go*a(.64,1.52),go*1.44,fe+1,7,a(.65,1.54),1)}continue}const _s=te&&Xe===(q+I)%Ue&&D0===(I+1)%t0&&o()<.32+.65*oe,zl=ee?a(7,19):_s?o(83,172)+oe*127:Math.min(480,9+xe*(21+163*Math.pow(a(),3))+X*139*a()),o0=Uc(J0,N1,zl),hr=ee?2:o0>110?a()<.5?1:3:Math.floor(a(0,4)),pr=_s?o(1.04,1.67):a(.54,1.43),mr=o0>105,pt=s(),B1=mr&&pt<.205,xr=B1?4:0,Ta=pt>.63?Re*.115:0;if(L(je,_e,Re,o0,Ne,fe+.44,hr,pr,xr,!0),n++,mr){if(_s||o()<.35){const _0=o()<.5?-1:1,$o=o(.59,1.073);L(je+Re*.444*_0,_e-Ne*.2,Re*.27,o0*$o,Ne*.54,fe,0,1.28,0,!0),L(je-Re*.482*_0,_e+Ne*.22,Re*.108,o0*1.032,Ne*.38,fe,9,1.72,1),L(je,_e+Ne*.465,Re*.9,o0*.159,Ne*.31,fe,3,1.14,1)}const U0=o0*a(.034,.24),go=pt>.63?.59:B1?.963:.844;if(L(je+Ta,_e,Re*go,U0,Ne*.84,fe+o0,hr,pr*.89,xr,!0),L(je+Ta,_e,Re*(go+.037),1.57,Ne*.87,fe+o0+U0,5,1.57,B1?4:1),L(je+Ta,_e,Re*.39,3+pt*9,Ne*.57,fe+o0+U0,5,.8,1),a()<.46&&L(je+Ta,_e,1.6,11+pt*31,1.6,fe+o0+U0,5,1.15,1),L(je,_e,Re*1.02,1.52,Ne*.99,fe+o0-.91,5,1.8,B1?4:1),L(je+Re*.48,_e,Re*.14,o0*.982,Ne*.41,fe,5,1.8,1),B1)for(let _0=1;_0<=4;_0++)g1(0,0,Re+2.5,1.54,Ne+2.5,o0*_0*.2,9,1.47,4);else if(pt>.63){g1(-.334,.19,Re*.23,o0+U0+7,Ne*.71,0,pt>.83?2:1,.84,0,!0);for(const _0 of[-1,1])g1(-.32,_0*.47,Re*.36,o0+U0+3,Ne*.121,0,5,1.65)}else{const _0=pt<.44?1:-1;for(let $o=0;$o<6;$o++){const Ra=($o+.7)*o0/6;g1(.151*_0,.475,Re*.672,1.56,Ne*.162,Ra,9,1.64),g1(-.151*_0,-.475,Re*.67,1.56,Ne*.16,Ra,9,1.45)}}}else if(L(je-Re*.135,_e+Ne*.187,Re*.4,a(1.1,4.1),Ne*.37,fe+o0,5,a(.91,1.64),1),L(je+Re*.29,_e,Re*.17,1.9,Ne*.52,fe+o0,5,.9,2),pt<.32&&!ee){const U0=o0*(.76+pt*2.57);g1(.29,-.256,Re*.507,U0,Ne*.61,0,pt<.13?2:0,1.12,0,!0)}}}for(const q of[-1,1]){for(let I=2;I<V-2;I++)F[I+(q<0?0:N-1)*V]&&L(-y/2+(I+.5)*B,q*(g/2-2.6),B,27,6,fe-26,9,.84);for(let I=2;I<N-2;I++)F[(q<0?0:V-1)+I*V]&&L(q*(y/2-2.7),-g/2+(I+.5)*P,6,28,P,fe-27,9,.84)}}for(let M=0;M<10;M++){const x=-3030+68*M,y=2055+32*Math.cos(M);i(x,y,64,28,466,-20,0,9,.86);for(let g=0;g<26;g++)i(x+a(-23,23),y+a(-170,98),5,a(4,13),17,9,0,g%2?8:2,a(.51,1.21),1);for(const g of[-1,1])i(x+13*g,y+152,5,71,8,7,0,8,.85,0,!0);i(x,y+211,11,8,175,66,0,8,1,0,!0),i(x,y+151,39,12,38,48,0,5,1.3,1)}const[w,k,z,S]=Fc,T=ce(1478);for(let M=0;M<32;M++){const x=k+S*((M+.5)/32-.5);for(let y=0;y<4;y++)i(w+z*((y+.5)/4-.5),x,z/4+.19,30,S/32+.16,fe-30,0,10,.81);for(const y of[-1,1]){i(w+y*272,x,59,.17,S/32,fe,0,4,.71),M%4===0&&i(w+y*160,x,264,.23,37,fe,0,4,.72),i(w+y*48,x,2,.27,S/32,fe,0,4,.75,1),i(w+y*272,x,.4,.04,S/32,fe+.235,0,8,1.35,1),M%4===0&&i(w+y*162,x,220,.04,.55,fe+.241,0,8,1.31,1);for(let g=0;g<6;g++)i(w+y*52,x+g*20-51,.52,.55,.53,fe+.22,0,6,M===30?4:1.8,1);if(M>1&&M%2===0&&M<29){const g=y<0||M>=24,A=g&&(M===8||M===18||M===26),C=A?86:g?T(136,241):T(194,275),D=A?62:g?T(126,182):T(58,116),E=g?T(15,31):T(19,24),U=w+(670-.5*C)*y,L=w+(670-C)*y;i(U,x,C,E,D,fe,0,g?0:1,T(.64,1.07),0,!0),n++,g||i(L,x,D*.94,E+2,D+9,fe,0,3,1.06,4,!0);const V=g?10:4;for(let N=0;N<6;N++){const B=N/6-.5,P=V*(1-4*B*B),F=V*(1-4*(B+1/6)**2);i(U,x+(B+1/12)*D,C+4,2.4,D/6+.32,fe+E-1+(P+F)*.5,0,5,N===2&&!g?.41:1.41,0,!0,(F-P)*6/D),g&&i(L,x+(B+1/12)*D,3,E*.83,D/6-.94,fe,0,5,.22,1)}for(const N of[-1,1])if(i(U,x+N*D*.473,C+6,3.2,4.6,fe+E,0,9,1.21,1),!g)for(let B=0;B<3;B++){const P=U+(B-1)*C*.26;i(P,x+N*(D*.5+14),7,6,36,fe+5,0,5,1.56),i(P,x+N*(D*.5+31),8,12,8,fe,0,3,.89,1)}}}i(w,x,94,.31,S/32+.11,fe,0,11,1)}i(w+380,502,28,94,25,fe,0,5,1.06,0,!0),i(w+380,502,43,16,39,102,0,1,.92,0,!0);for(const M of[-1,1]){const x=w+M*670;for(let y=0;y<13;y++){const g=k+(y-6)*242;i(x,g,68,18,242.2,fe,0,1,.79,0,!0),i(x,g,75,2.56,240,26,0,5,1.46),i(x,g,24,4.8,188,28.6,0,1,.835,1),i(x+73*M,g,48,.59,242.4,8,0,4,1.05);for(let C=0;C<9;C++){const D=g+(C-4)*23;i(x+M*r(66,86),D,3,2.8,r(8,14),8.63,0,5,r(.5,1.8),2),i(x+46*M,D,13,13,13,8,0,7,r(.6,1.16))}const A=r(10,25);i(x+128*M,g,49,A,r(94,176),fe,0,y%3?0:2,.77,0,!0),i(x+128*M,g,45,1.4,91,fe+A,0,5,1.19,1),n++}}for(const[M,x,y,g]of b){const A=Math.hypot(y-M,g-x),C=Math.atan2(y-M,g-x),D=Math.ceil(A/94),E=M===-1230,U=V=>10.5+Math.sin(V*Sr)**2*Math.min(E?58:45,A*.055),L=(V,N)=>[M+N0(C)*V+E0(C)*N,x-E0(C)*V+N0(C)*N];if(E)for(const V of[.317,.683])for(const N of[-1,1]){const B=N*18.8,[P,F]=L(B,V*A),q=U(V)+143;if(i(P,F,10.8,q+12,17,-12,C,9,1.58,0,!0),i(P,F,16,32,25,0,C,5,.88),i(P,F,12,4,19,q-12,C,6,1.35),N===1){const[I,$]=L(0,V*A);i(I,$,37.8,8,14,q-35,C,9,1.25,0,!0)}for(const I of[-1,1])for(let $=1;$<=11;$++){const O=I*(46+27*$),[K,Y]=L(B,V*A+O*.5),Q=q-97+$*7.6,W=U(V+O/A)+3,G=(W-Q)/O;i(K,Y,1.43,1.85,Math.abs(O),(Q+W)/2-.92,C,9,1.52,0,!1,G)}}for(let V=0;V<D;V++){const N=(V+.5)/D,B=M+(y-M)*N,P=x+(g-x)*N,F=U(V/D),q=U((V+1)/D),I=.5*(F+q),$=(q-F)*D/A;i(B,P,37,8,A/D+.14,I-6,C,4,.89,0,!0,$),(!E||N<.22||N>.78)&&i(B,P,9,I+15,13,-18,C,9,.85,0,!0),i(B,P,1.11,.8,A/D+.1,I+2,C,9,.87,1,!1,$);for(const O of[-1,1]){const K=B+O*18*Math.cos(C),Y=P-O*18*Math.sin(C);i(K,Y,1.4,3,A/D+.12,I+1,C,9,1.2,1,!1,$),i(K,Y,1.1,6,1.1,I+1,C,5,1,1),i(K,Y,1.8,1.4,3,I+7,C,6,.63,1)}}}for(const[M,x,y]of p){i(M,x,2*y,34,2*y,-24,0,9,.81),i(M,x,1.81*y,1.2,1.81*y,10,0,4,.9);for(const g of[-1,1])i(M+y*g*.89,x,2,1.7,1.4*y,10,0,6,.68,1),i(M,x+y*g*.89,1.4*y,1.7,2,10,0,6,.68,1)}n+=Ac(i,t);for(const[M,[x,y,g,A]]of h.entries()){let E=function(U,L,V,N,B,P,F=1,q=0,I=!1){i(x+U*g*N0(C),y-U*g*E0(C),g*L,B,g*V,N,C,P,F,q,I)};const C=a(-.5,.5),D=A/10;if(i(x,y,g*1.84,32,g*2,10,C,3,1,0,!0),n++,M%3===0){for(const U of[-1,1]){const L=A*(U>0?.87:1);E(.53*U,.62,1.03,30,L,3,.94,0,!0),E(.83*U,.084,1.08,30,L+11,9,1.25);for(let V=1;V<=7;V++)E(.53*U,.661,1.05,27+L*V/7,3.8,5,1.52);E(.53*U,.41,.64,30+L,12,5),E(.83*U,.046,.09,41+L,2,6,2)}for(const U of[.29,.76])E(0,.5,.7,30+A*U,19,1,1.29,0,!0),E(0,.54,.74,47+A*U,4.2,9,1.3);continue}if(M%3===2){for(let U=0;U<4;U++){const L=A*(1-U*.135),V=(U-1.5)*.417;E(V,.425,1.36-U*.081,30,L,1,.77+U*.07,0,!0),E(V,.47,1.41-U*.081,30+L,3.5,9,1.1),E(V-.19,.046,1.39-U*.081,29,L+13,5,1.54),E(V,.28,.68,33+L,6,5)}continue}for(let U=0;U<10;U++){const L=U/10,V=1.49-.41*L-.51*L*L,N=30+D*U,B=C+L*(A>500?.53:.19);i(x,y,g*V,D+2,g*V*.94,N,B,1,.78,0,!0),i(x,y,g*(V+.03),2.5,g*(V+.03)*.94,N+D-3,B,5,1.3,0);for(const P of[-1,1]){const F=x+P*.454*g*V*N0(B),q=y-P*.454*g*V*E0(B);i(F,q,7,D+3,g*V*.98,N,B,9,1.54,0),i(F,q,9,1.8,g*V,N+D-1,B,6,.38,1)}}i(x,y,g*.46,44,g*.51,29+A,C,5,.81,0,!0),i(x,y,4,A*.12,4,65+A,C,9,.94,0,!0),i(x,y,5.1,5.2,5.1,65+A*1.12,C,6,3.2,0)}for(let M=0;M<32;M++){const x=-3850+M*189;if(M%8<3)continue;const y=x<-2350?1930:x<-860?2350:x<500?550:2110;if(e1(x,y+95)>-1||Math.abs(x)<700)continue;const g=a(108,302);i(x,y,31,29,g,-22,.02,9,.97),i(x,y+g*.31,18,9,g*.21,7,.02,2,1.14,1)}for(let M=0;M<142;M++){const x=a(-7660,6810),y=a(500,6200);if(e1(x,y)>-4||y<2500&&x<2370)continue;const g=a(24,99),A=a(-2.6,1.8);i(x,y,g*.24,6,g,-2,A,5,.52),i(x,y,g*.21,1.47,g*.92,3.8,A,9,1.4),i(x+g*.23*E0(A),y+g*.23*N0(A),g*.189,8,g*.34,5,A,3,1.36),i(x+g*.23*E0(A),y+g*.23*N0(A),1.2,11,1.2,12,A,5,1,1)}for(const[M,x,y,g]of[[587,1251,26,-.16],[-902,1460,33,-.139],[1235,1955,31,1.41],[-1734,2245,39,1.43]])for(let A=-y;A<=y;A++){const C=o(8,17),D=A*17,E=o(-29,28),U=M+D*E0(g)+E*N0(g),L=x+D*N0(g)-E*E0(g);U<0&&L<1150||U>0&&L<1180||i(U,L,C,o(9,23),C*.94,9,g,7,o(.67,1.21))}function R(M,x,y,g,A){const C=y*o(.24,.34),D=y*.116;i(M,x,C,D+.36,y,-.36,g,12,o(.77,1.57),y<14?1:0),i(M-y*.112*E0(g),x-y*.112*N0(g),C*.71,D*.77,y*.43,D-.06,g,5,1.86,1),i(M-y*.081*E0(g),x-y*.081*N0(g),C*.76,.32,y*.38,D*1.71,g,9,1.95,1),A&&i(M,x,.23,y*.99,.23,D,g,9,1.86,1)}for(const[M,x,y,g]of[[520,1350,-1,-.16],[-926,1580,1,-.139],[-964,1960,1,-.139],[1130,2017,1,-1.73]]){let A=function(L,V){return[M+N0(g)*L+E0(g)*V,x+N0(g)*V-E0(g)*L]};const[C,D]=A(y*60,0);i(C,D,6,2.7,328,-1.32,g,9,1.3);const[E,U]=A(-y*67,0);i(E,U,256,3.3,9,2.4,g,9,1.43);for(let L=-2;L<6;L++){const[V,N]=A(-y*L*24,0);i(V,N,3,20,4,-16,g,5,.76)}for(let L=-3;L<=3;L++){const[V,N]=A(y*146,L*46);if(!(e1(V,N)>-2)){i(V,N,182,2.3,4,-1.15,g,5,1.8);for(let B=0;B<14;B++)for(const P of[-1,1]){if(o()<.31)continue;const F=o(9,19),[q,I]=A(y*(71+12*B),L*46+P*(3+F*.5));R(q,I,F,g+o(-.13,.13)+(P<0?Sr:0),o()<.56)}}}}for(let M=0;M<95;M++){const x=o(-2120,2400),y=o(2290,4310);e1(x,y)<-4&&!(x<-775&&y<2490)&&R(x,y,o(10,33),o(-2.82,.4),M%4===1)}for(const M of[-1,1]){const x=M*.012;for(let g=0;g<24;g++){const A=-1220+g*75,C=31+.012*(A+1150),D=-348+M*(C+10);i(D,A,20,22,75.2,-14,x,9,.92,0,!0),i(D,A,15,.46,75.1,8,x,4,1.77,1),i(D-M*9,A,.83,1.18,75.09,8,x,9,1.39,1);for(let E=0;E<5;E++){const U=A+E*15-30;if(Math.abs(U+480)<25||Math.abs(U-184)<11||Math.abs(U+977)<11)continue;const L=o(7,13);i(D+M*6,U,L,o(11,21),L,8,x,7,o(.86,1.51)),g>10&&i(D+M*16,U,7,o(7,13),8,6,x,7,o(.68,1.09))}if((g+M)%3===1&&g!==10){i(D-M*12,A,5,1.5,61,-.5,x,5,1.66);for(let E=-1;E<=1;E++)R(D-M*19,A+E*19,o(10,16),x,o()>.5)}}const y=-348+M*170;i(y,489,206,25,105,-17,0,9,1.32,0,!0),i(y,486,192,1.29,73,8,0,4,.863),i(y+M*27,480,93,13,49,8,0,3,.846,0,!0),i(y+M*27,479,108,2.48,56,21,0,9,1.62);for(let g=0;g<5;g++){const A=y+M*(g*36-77);i(A,572,6,14,92,-10,0,9,.86),g%2&&R(A+10,583,41,.01,!1),i(A,524,2.1,12,2.1,8,0,5,.81),i(A,524,2.4,1.61,2.4,20,0,6,1.1)}}for(const M of[184,-977]){const x=2*(55+.012*(M+1150));i(-348,M,x,4,12,6,0,9,1.16,0,!0);for(const y of[-1,1])i(-348,M+y*5.68,x,1.37,.63,10,0,5,.98)}e.plot(Nt.x,Nt.z,2.36*Nt.a,2.36*Nt.b,0,11),e.plot(Nt.x,Nt.z,1.73*Nt.a,1.73*Nt.b,0,69),n+=Vc(e,i,(M,x,y,g)=>v(M,x,y,g)||!m.vacant(M,x,y,g),t);for(const[M,x]of Ai.entries()){const[y,g]=kn[x],A=Ti[M],C=(D,E,U,L,V)=>i(y,g,D,U,D,E+fe,0,L,V,4,!0,0,.31+.15*M);C(68,0,A*.24,3,1.04),C(57,A*.24,A*.53,1,.88),C(47,A*.77,A*.23,5,.64),C(63,A*.76,3.7,5,1.12),C(53,A-5,5,5,1.41);for(let D=0;D<8;D++){const E=D*Math.PI/4;i(y+28*Math.cos(E),g+28*Math.sin(E),3,A*.54,3,fe+A*.23,0,5,.87,1,!1,0,.49)}}return{zones:f,buildings:n,obstructed:l,levels:e.levels}}function Nc(t,e,a,o,s){const r=j(0,-1e5,0),f=new ze;function u(n,i){const h=n.clone(),p=new No(new Float32Array(i*4),4).setUsage(C0);h.setAttribute("parcel",p);const b=new Io(h,e,i);return b.instanceMatrix.setUsage(C0),b.count=0,b.frustumCulled=!1,b.renderOrder=18,t.add(b),{mesh:b,parcel:p,count:i}}const d=u(o,6400),c=u(s,528);function l(n,i,h){const[p,b,m,v,w,k,z,S,T,R]=i;if(S>=3.5||w<12||v<8||k<8)return;const M=n.x-p,x=n.z-m,y=b-w*.5,g=b+w*.5,A=Math.hypot(M,x,Math.max(0,n.y-g,y-n.y));if(A>285+Math.max(v,k)*.5)return;const C=Math.sin(z),D=Math.cos(z),E=(q,I,$,O,K,Y,Q=1,W=0,G=d)=>{const{mesh:J,parcel:ee,count:re}=G;if(J.count===re)return;f.makeRotationY(z+W);const _=f.elements;_[0]*=O,_[2]*=O,_[5]=K,_[8]*=Y,_[10]*=Y,f.setPosition(p+q*D+I*C,$,m+I*D-q*C),J.setMatrixAt(J.count,f),ee.setXYZW(J.count++,5,Q,R,G===c?1:0)},U=3+1.8*R,L=1.56+1.82*R,V=Math.floor(w/U),N=M*D-x*C,B=x*D+M*C,P=(Math.floor(R*157)%5<2||S===3)&&w>60,F=P?.84:.25;if(h){for(let I=0;I<16;I++){const $=I*Z/16,O=Math.sin($),K=Math.cos($);N*O+B*K<-12||E(v*.5*O,k*.5*K,b,.19,w,.43,.91,Math.atan2(O*k,K*v))}for(let I=1;I<=V;I++){const $=y+I*U;Math.abs(n.y-$)>137||E(0,0,$,v+F*2,P?.22:.145,k+F*2,1.49,0,c)}E(0,0,g+.12,v+.55,.32,k+.55,1.24,0,c)}else{for(const q of[-1,1]){const I=N*q>v*.5-2,$=B*q>k*.5-2;if(!I&&!$)continue;const O=R>.4?4:3;for(let K=O;K*L<Math.max(v,k)-.3;K+=O)$&&K*L<v-.3&&E(K*L-v*.5,q*(k*.5+.14),b,.26,w,.42,1.12),I&&K*L<k-.3&&E(q*(v*.5+.14),K*L-k*.5,b,.42,w,.26,1.12);if(A<185||P)for(let K=1;K<=V;K++){const Y=y+K*U;Math.abs(Y-n.y)>118||($&&E(0,q*(k*.5+F*.39),Y,v+2*F,.19,F*1.22,1.25),I&&E(q*(v*.5+F*.39),0,Y,F*1.22,.19,k+2*F,1.25))}}if(n.y>g-50)for(const q of[-1,1])E((v*.5-.16)*q,0,g+.28,.32,.67,k,.82),E(0,(k*.5-.16)*q,g+.28,v,.67,.32,.82),E(v*.5*q,0,g+.64,.42,.08,k,1.5),E(0,k*.5*q,g+.64,v,.08,.42,1.5)}if(!(n.y<g-43||v<17||k<20||A>220)){for(let q=-1;q<=1;q++)E(v*.271,q*4.1,g+.86,3.84,1.81,3.82,.86),E(v*.271,q*4.1,g+1.98,3.47,.54,3.47,.35,0,c);for(const q of[-1,1])E(v*.168+q*.29,0,g+.38,.29,.53,12.1,.72)}}return n=>{if(!(n.distanceToSquared(r)<28**2)){if(r.copy(n),d.mesh.count=c.mesh.count=0,n.y<940){for(const i of a)if(!(!i.towers||i.mesh.boundingBox.distanceToPoint(n)>342))for(const h of i.towers)l(n,h,i.lod===4)}for(const{mesh:i,parcel:h}of[d,c])if(i.visible=!!i.count,!!i.count)for(const p of[i.instanceMatrix,h])p.clearUpdateRanges(),p.addUpdateRange(0,i.count*p.itemSize),p.needsUpdate=!0}}}function Bc(){const t=[],e=[],a=[];for(let s=0;s<3;s++){const r=s*2.094,f=t.length/3,u=Math.sin(r),d=Math.cos(r);for(const[c,l]of[[0,0],[1,0],[0,1],[1,1]]){const n=(c-.5)*1.32,i=s===2?(l-.57)*1.08:0;t.push(u*n+d*i,s===2?.11+(l-.5)*.39:l-.5,d*n-u*i),a.push(c,l)}e.push(f,f+1,f+2,f+2,f+1,f+3)}const o=new P0;return o.setIndex(e),o.setAttribute("position",new Te(t,3)),o.setAttribute("uv",new Te(a,2)),o}function $c(t){return new Me({side:Ct,uniforms:t,vertexShader:`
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
    ${ws}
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
    }`})}const Fa=`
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
}`,Ar=`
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
`+ws+Di+Dl+`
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
}`,Tr=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler2DShadow cityDepth;
uniform vec3 sun;
varying vec4 clip;
varying vec3 wp,N,building;
`+ws+`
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
}`;function Oc(){const t=new bi(.612,0),e=t.attributes.position,a=new Map,o=[],s=[],r=j();for(let d=0;d<e.count;d++){r.fromBufferAttribute(e,d);const c=r.toArray().join(",");a.has(c)||(a.set(c,a.size),o.push(r.x,r.y,r.z)),s.push(a.get(c))}t.dispose();const f=new P0,u=new Te(o,3);return f.setIndex(s),f.setAttribute("position",u),f.setAttribute("normal",u),f}function Wc(t,e,a,o,s,r,f){const u=new m1(e.levels,oo,oo,ya);u.generateMipmaps=!0,u.minFilter=wa,u.magFilter=Ma,u.needsUpdate=!0,f.cityRoof.value=u;const d=Math.min(o.shadowSize,3072),c=mn(d,7310,28400,s),l=Array.from({length:3},()=>new x1(0,0,1,0)),n=new Me({vertexShader:Fa,fragmentShader:Ar,uniforms:{...f,cityDepth:{value:c.map},cityProjection:{value:c.matrix},pitch:{value:1/d},sun:f.solar,toCity:{value:new xi().setFromMatrix4(new ze().makeRotationFromQuaternion(t.quaternion)).transpose()},runway:{value:ma},departing:{value:l}}}),i=new Me({vertexShader:Fa,fragmentShader:Tr,uniforms:n.uniforms}),h=new Pe,p=new Pe,b=[],m=new vi(1,1,1),v=new rc(.5,.5,1,32),w=Oc(),k=new ze,z=j(),S=new pe,T=j(0,1,0),R=j();for(const C of e.zones.values())for(let D=0;D<C.length;D++){const E=C[D],U=O=>Math.max(O[4]+Math.min(30,O[1]*.32),Math.min(O[3],O[5])*.23),L=D===0||D===4,N=L?U:([,,,O,K,Y])=>Math.max(Math.min(O,K),Math.min(K,Y),Math.min(O,Y));if((L||D===1)&&E.sort((O,K)=>N(K)-N(O)),!E.length)continue;const B=new P0,P=D===3?w:D===4?v:m;P.index&&B.setIndex(P.index);for(const O of["position","normal"])B.setAttribute(O,P.attributes[O]);P.attributes.uv&&B.setAttribute("uv",P.attributes.uv);const F=new No(new Float32Array(E.length*4),4);B.setAttribute("parcel",F);const q=new Io(B,n,E.length);let I=0;for(const[O,K,Y,Q,W,G,J,ee,re,_,H]of E){if(k.compose(z.set(O,K,Y),S.setFromAxisAngle(T,J),R.set(Q,W,G)),ee>=9||ee===4||W<2&&ee>=6){const X=k.elements;X[1]-=(O*X[0]+Y*X[2])/k0,X[9]-=(O*X[8]+Y*X[10])/k0}H&&(k.elements[9]+=H*G),q.setMatrixAt(I,k),F.setXYZW(I++,ee,re,_,+(D===4))}q.computeBoundingBox(),D===3&&q.boundingBox.expandByScalar(20),q.boundingSphere=q.boundingBox.getBoundingSphere(new Ms),q.castShadow=L||D===3,q.renderOrder=16+D,h.add(q);const $={mesh:q,lod:D,towers:L?E:null,heights:L||D===1?Float32Array.from(E,N):null};if(b.push($),L){const O=new Io(B,i,0);O.instanceMatrix=q.instanceMatrix,O.count=q.count,O.boundingSphere=q.boundingSphere,p.add(O),$.proxy=O}}const M=qc(h,new Me({vertexShader:Fa,fragmentShader:Ar,uniforms:n.uniforms,defines:{CIVIC:1},side:Ct})),x=new We(M.geometry,new Me({vertexShader:Fa,fragmentShader:Tr,uniforms:n.uniforms,defines:{CIVIC:1}}));p.add(x),c.draw(a,h,j(-1500,0,-900),r);const y=$c(n.uniforms),g=Bc();for(const{mesh:C,lod:D}of b)if(D===3){C.material=y;const E=C.geometry;E.deleteAttribute("normal"),E.setAttribute("position",g.attributes.position),E.setAttribute("uv",g.attributes.uv),E.setIndex(g.index)}const A=Nc(h,n,b,m,v);return t.add(h),p.matrixAutoUpdate=!1,{mirror:p,update(C,D){if(h.visible=C.lengthSq()<38e3**2,p.visible=h.visible&&C.y<2600,!h.visible)return;A(C),x.visible=M.geometry.boundingSphere.distanceToPoint(C)<2400;let E=0;if(C.y<4800)for(const U of D.craft){if(U.death||U.waiting||U.takeoff==null||E>=l.length)continue;const{x:L,y:V,z:N}=U.p,B=V-so(L,N)-8.31,P=B/Math.max(.09,r.y);l[E++].set(L-r.x*P,N-r.z*P,.33+.052*B,1-se.smoothstep(B,14,118))}for(;E<l.length;)l[E++].w=0;p.matrix.copy(t.matrixWorld),p.matrixWorldNeedsUpdate=!0;for(const{mesh:U,lod:L,proxy:V,heights:N}of b){const B=L===2?825:L===1?2370:L===3?2490:38e3,P=U.boundingBox.distanceToPoint(C);U.visible=P<B;const F=L===1?U:V;if(!F||!U.visible||V&&!p.visible)continue;const q=Math.max(0,(P-240)*(V?.015:.004));let I=0,$=N.length;for(;I<$;){const O=I+$>>>1;N[O]<q?$=O:I=O+1}F.visible=I>0,F.count=I}}}}function M0(t,e,a,o,s,r,f=[0,0,0],u=!0){const d=r/(e?1.5:1.9),c=e?15934498:12854326,l=16774879;t.at(a,o,s,f,()=>{const n=(p,b,m)=>j(r*(p-.5),m*r*48e-5,d*(b-.5)),i=(p,b,m,v,w,k)=>t.face([n(p,b,k),n(p,v,k),n(m,v,k),n(m,b,k)],w);function h(p,b,m,v=0){const w=(k,z)=>n(p+Math.sin(k)*z*d/r,b-Math.cos(k)*z,3);for(let k=0;k<5;k++){const z=k*Z/5+v;t.face([w(z,m),w(z-.2*Math.PI,.382*m),n(p,b,3),w(z+.2*Math.PI,.382*m)],e?16768834:l)}}if(i(0,0,1,1,c,0),e){h(1/6,.25,.15);for(const[p,b]of[[10,2],[12,4],[12,7],[10,9]])h(p/30,b/20,.05,Math.atan2(5-p,b-5))}else{for(let p=1;p<13;p+=2)i(0,p/13,1,(p+1)/13,l,1);i(0,0,.4,7/13,1124440,2);for(let p=0;p<9;p++)for(let b=0;b<6-p%2;b++){const m=(b+.5+.5*(p%2))*.4/6,v=(p+1)*.054;u?h(m,v,.026):i(m-.01,v-.017,m+.01,v+.017,l,3)}}})}const L0=4936794,Po=8819865,Do=1515300,qo=2567217,Sn=14719029,Ro=14539986,o1=new v0(3.7,4.8,6.9),D1=new v0(6.1,2.3,.48),Hc=new v0(10,.21,.03),Lo=[-1,1],Kc=76,qi=t=>c0+Kc*(t+.5),Ei=(t,e)=>(e+(t<0?1:0))%4!==3,Qc=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgcde","abc","abcdefg","afgbcd"];function is(t,e,a,o){const s=String(e).padStart(2,"0"),r=a/10;function f(u,d,c,l){const n=u*r,i=d*r,h=c*.5*r,p=l*.5*r;t.face([j(n-h,i-p,0),j(n+h,i-p,0),j(n+h,i+p,0),j(n-h,i+p,0)],o)}for(let u=0;u<s.length;u++){const d=(u-.5*(s.length-1))*8.15;for(const c of Qc[s[u]]){const l="abcdefg".indexOf(c);l===0||l===3||l===6?f(d,l===0?4.2:l===3?-4.2:0,5.15,1.6):f(d+(l<3?2.52:-2.52),l===1||l===5?2.13:-2.13,1.56,3.85)}}}function Gc(t,e,a,o,s){const r=e?11155494:Sn;t.at(a*148,0,s,[0,-a*Math.PI/2,0],()=>{t.box(0,6,0,75,39,5,qo);for(const f of Lo){t.hull([[-2,6,-13.5,25,.3,f*32],[9,5,-13.5,25,.32,f*32],[21,3,-13.5,17,.27,f*32]],L0),t.box(f*26,-.7,3,2,24,1.5,r),t.box(f*26,2,3.91,.32,13,.4,o1),t.box(f*12.46,-2,2.9,24.42,22,.7,4277575);for(let u=0;u<6;u++)t.box(f*12.5,-11+3.74*u,3.44,24.32,.27,.39,Do);t.box(f*12.5,-5,3.39,24.1,1.7,.22,e?9844010:11827764),t.box(f*13,10.2,3.95,17,.52,.39,D1)}t.box(0,16.95,4,53,11.8,3,Do),t.at(0,17,5.58,[0,0,0],()=>is(t,o+1,8.7,Ro));for(const f of Lo)t.box(f*17,17,5.52,15,1.4,.18,r);t.hull([[3,34,22,38],[37,34,22,41],[47,28,24,39],[51,26,26,38]],L0),t.box(0,32,51.3,52,7.9,1.5,Do),t.box(0,32,52.2,49,5.26,.3,1453628,[.16,0,0]);for(let f=-6;f<=6;f++){const u=f*3.92;t.box(u,32.18,52.6,.27,6.66,1,Po,[.16,0,0]),f!==6&&t.box(u+1.96,34.21,52.95,3.58,.32,.16,(f+o)%5?o1:L0),(f+o)%3===0&&t.box(u+1.4,30.64,52.35,1.17,.39,.25,D1)}t.box(0,36.24,52.2,54,1.3,6.1,Po),t.box(0,27,53,55,2.3,9.4,qo),t.box(0,25.7,54,54.74,.58,6.6,r);for(let f=-6;f<=6;f++)t.box(f*4.38,28.91,57.42,.14,1.8,.14,Ro);for(const f of[28.94,29.76])t.box(0,f,57.45,53,.15,.16,r);for(const f of Lo)t.beam([f*22,22,43],[f*22,26,57],1.06,Po,1.2),t.box(f*13.7,23.42,45,15,.52,1.7,o1),t.box(f*13.7,23.93,45,16,.67,2.31,Do);t.plate([[-23,17],[23,17],[29,23],[29,53],[23,59],[-23,59],[-29,53],[-29,23]],-13.59,-13.42,Do),t.plate([[-22.6,18],[22.6,18],[28,23],[28,53],[22.6,58],[-22.6,58],[-28,53],[-28,23]],-13.48,-13.35,L0);for(const f of Lo)t.box(25*f,-13.23,38,.63,.19,33,r),t.box(16*f,-13.25,58,13,.14,.55,D1),Ei(a,o)&&(t.hull([[25,4,-13.4,-12.4,.2,12*f],[33,5,-13.4,-11.5,.2,12*f],[43,5,-13.4,-11.5,.2,12*f],[49,4,-13.4,-12.4,.2,12*f]],qo),t.box(12*f,-11.3,37,3.8,.91,6.2,r))})}function Xc(t,e,a){const o=t.tile,s=e?11483425:Sn,r=c0+460;t.box(0,-53,r,466,77,920,L0),t.box(0,115,r,452,78,920,L0),t.box(0,25,r+460,388,110,24,L0),t.tile=29,t.box(0,-14,r,365,1,920,6580330),t.box(0,73,r,370,9,920,Do);for(const f of Lo){if(t.box(194*f,27,r,46,108,920,L0),t.box(159*f,28,r,25,83,920,qo),t.box(113*f,48,r,103,21,920,Do),a){for(let u=0;u<5;u++)t.tube(f*(53+u*2.9),63,r,u===1?1.27:1.04,918,u===1?s:Po,8),t.tube(f*(78+u*3.6),43+u*2,r,1.48,918,u===2?s:L0,8);for(const u of[10,31,67])t.box(f*u,62,r,3.55,10,920,L0),t.box(f*u,56.56,r,5.27,.76,920,Po);t.box(f*13,-13.44,r,6,.2,919,Do),t.box(f*13,-13.29,r,3,.19,919,L0),t.box(f*3,-13.41,r,.53,.23,919,Ro),t.box(f*34,-13.41,r,.81,.23,919,Ro),t.box(f*70,-13.42,r,3.31,.21,919,qo);for(const u of Lo)t.box(f*(13+u*1.82),-13.2,r,.35,.24,919,Po),t.box(f*(70+u*1.94),-13.28,r,.4,.23,919,Sn)}for(let u=0;u<12;u++){const d=qi(u),c=d-37;t.box(f*49,61,d,3,1.3,54,o1),t.box(f*31,-13.29,d,1.03,.28,65,s);const l=[[119,-14],[110,4],[95,21],[72,30],[43,58],[0,61]];for(let n=1;n<l.length;n++){const[i,h]=l[n-1],[p,b]=l[n];if(t.beam([i*f,h,c],[p*f,b,c],4.92,L0,5.6),a)for(const m of Lo)t.beam([i*f,h,c+m*3],[p*f,b,c+m*3],1.9,Po,3.4)}if(a){if(t.tile=12,Gc(t,e,f,u,d),t.tile=26,t.beam([f*108,-13.3,c],[f*99,10,c],3,s,3.25),t.box(f*104,-3,c,2.6,8.2,4.3,qo),t.box(f*102.6,-3,c,.46,6.1,2.83,D1),t.box(f*80,29,d,7,2.1,72,L0),t.box(f*79,27.63,d,3,.43,51,o1),(u+(f<0?2:0))%3===1){t.hull([[d-7,27,51,55,.21,47*f],[d-5,31,47,56,.12,47*f],[d+5,31,47,56,.12,47*f],[d+7,27,51,55,.21,47*f]],s),t.box(50*f,46,d,51,1.8,6,qo),t.tube(66*f,44,d,3.26,11,L0,10);for(const n of Lo)t.tube(66*f,39,d+3*n,.23,9,Po,6,[Math.PI/2,0,0]);t.box(66*f,34,d,4,3,10,s),t.box(66*f,32,d,2,1,7,D1)}for(let n=0;n<3;n++){const i=d-25+n*25;t.box(f*24,-13.27,i,.72,.31,3,o1),t.box(f*70,-13.13,i,.82,.22,4.45,D1),t.box(f*47,-13.32,i,16,.22,1.21,n?Ro:s,[0,-f*.54,0]),t.box(f*7,-13.27,i,5,.24,.71,Ro,[0,-f*.66,0])}u%4===0&&t.at(f*59,-13.28,d,[-Math.PI/2,0,0],()=>is(t,12-u,7.2,Ro))}}t.box(f*116,24,c0+2,21,86,11,qo),t.box(f*106,22,c0+7,2,56,2,o1);for(let u=0;u<8;u++)t.box(f*118,-8+u*9,c0+8,11,4,1,u%2?Hc:s);for(let u=0;u<10;u++)t.box(f*(6+10*u),-13.16,c0+12,3,.61,18,Ro);a&&M0(t,e,f*117,52,c0+8,14,[Math.PI/2,0,0])}if(a)for(let f=0;f<26;f++)t.box(0,-13.27,c0+f*34+11,.78,.27,17,s);t.tile=o}const Je=4278614,$e=12501182,ls=15001051,kt=1448225,ut=15113017,zt=11297572,Yc=9974044,ji=new v0(3.2,3.14,2.71),q1=new v0(9,.29,.084),St=[-1,1],Rr=(t,e,a)=>j(t*Math.cos(e),t*Math.sin(e),a);function ct(t,e,a,o,s,r){const f=Math.min(.38,o*.26);t.barrel(0,0,[[e-o*.5,a-1],[e-o*.5,a-f],[e-o*.5+f,a],[e+o*.5-f,a],[e+o*.5,a-f],[e+o*.5,a-1]],s,r)}function Zc(t,e,a){const s=Z/16;if(t.at(53*a,0,43,[0,a*.038,a*.12],()=>{t.coat(()=>{for(let r=0;r<16;r++){const f=r*s;for(const u of St){const d=(l,n)=>Rr(l,f+n*s,u*(.33+n*.31)+(n===.5?-.45:0)),c=(l,n,i,h,p,b=0)=>{const m=[d(l,i),d(n,i),d(n,h),d(l,h)];for(const v of m)v.z+=u*b;t.face(u===1?m:m.reverse(),p,[[0,0],[.91,0],[.91,.39],[0,.39]])};for(let l=0;l<(e?2:1);l++){const n=e?l*.5:0;c(2.6,28.6,n,n+(e?.5:1),ne(l===1?3349525:2693417,.65+.59*Math.sin(r*27)**2))}if(e)for(const l of[9,14,19,24,28.35])for(const n of[0,.5])c(l,l+.18,n,n+.5,ut,.08)}}},ke.cells),t.coat(()=>{for(let r=0;r<16;r++){const f=s*r;t.at(0,0,0,[0,0,f],()=>{if(t.box(15.15,0,0,27,.51,1.39,ut),e){t.box(6.2,0,0,8,1.17,1.78,ut);for(const u of St)t.beam([5,0,.24],[24,u*2.26,.33],.39,ut,1.38);t.beam([28.52,0,0],Rr(28.52,s,0).toArray(),.35,zt,.59)}})}t.tube(0,0,0,4.18,3.5,ut,16),t.tube(0,0,.25,2.82,3.84,zt,16),e&&t.tube(0,0,.32,1.26,4.1,kt,16)},ke.foil)}),t.beam([a*14,0,36],[a*53,0,41.6],1.38,Je,2.12),e)for(const r of St)t.beam([a*16,r*4,28],[a*53,0,41.6],.58,$e)}function Vi(t,e,a,o,s,r,f){const u=Math.min(4.4,2.48*a/s);for(let d=0;d<s;d++)t.at(0,0,e,[0,0,Z*d/s],()=>{const c=f?d%4?ut:zt:d%3?9212572:13091506,l=a-u*.48;t.coat(()=>{t.barrel(l,0,[[-o*.48,u*.44],[-o*.39,u*.93],[-o*.32,u],[o*.29,u],[o*.44,u*.72],[o*.47,u*.41]],c,r?10:6,!0)},ke.foil),r&&(t.coat(()=>{for(const n of St)t.tube(l,0,o*.21*n,u+.12,.57,Je,10);t.beam([a+2.7,-u,-o*.5],[a+2.8,u,o*.5],.44,$e,.48),t.tube(l,u+.35,0,.47,o,zt,6),d%2===0&&(t.box(a+2.1,0,o*.22,2.12,u*1.74,o*.24,Je),t.box(a+3.16,.15,o*.21,.24,u*1.25,o*.18,c))},ke.satin),d%3===0&&t.box(a+3.3,-.16,o*.23,.19,u*.72,.56,d%2?q1:ji))})}function Jc(t,e){const a=e?56:24;t.coat(()=>{t.barrel(0,0,[[-51,13],[-50.4,15],[-48.2,19.5],[-46,22],[-41,23.45],[-24,23.5],[-21,23.5],[-4,23.64],[8,23.55],[18,23.5],[20,22.7],[23,18],[24,14]],(o,s)=>o<3?11119011:o>8?8751764:s%7===0?13421252:15197919,a,!0)},ke.satin),t.coat(()=>{t.barrel(0,0,[[-55,12.6],[-54,13.6],[-49.8,13.6]],$e,a),t.tube(0,0,-53.6,12.55,2.5,kt,a),t.tube(0,0,-55.19,9.4,.79,Je,a),ct(t,-51.9,14.61,1.71,14734486,a),ct(t,-42,23.93,2.5,$e,a);for(const o of[-30,-19,-7,4,14,19])ct(t,o,24.1,1.18,o===19?Je:$e,a),e&&t.tube(0,0,o-.83,23.74,.328,6645878,a);t.barrel(0,0,[[19,17],[25,16],[43,16],[48,20],[51,20],[53,17]],Je,a,!0),ct(t,21,22.5,2.18,kt,a),ct(t,48.17,20.78,1.6,$e,a),t.tube(0,0,54,6.2,4,$e,16),t.tube(0,0,56.11,4.71,.54,kt,16)},ke.metal);for(const o of St)t.at(0,0,0,[0,0,o===1?0:Math.PI],()=>{if(t.coat(()=>t.box(0,23.33,-24.6,14,1.16,9.2,15197916),ke.ceramic),M0(t,0,0,23.97,-24.6,11.8,[0,0,0],e),t.box(0,23.53,-13.3,13.8,1.1,4.3,1518405),e)for(let s=0;s<16;s++)t.box(s*.74-5.42,24.16,-13.4,.43,.15,s%3?1.7:.94,ls)}),Zc(t,e,o);for(let o=0;o<4;o++)t.at(0,0,0,[0,0,Math.PI*.5*o+.74],()=>{t.box(0,23.61,-11.9,2.6,1.48,62.7,Je),t.coat(()=>{if(t.box(0,24.4,-10.9,2.07,.54,60.2,$e),!!e){for(const s of St)t.tube(s*1.42,24.28,-10.98,.24,58.6,$e,6),t.beam([0,23.4,18],[s*7,17,49],.62,$e),t.beam([0,23.8,-41],[s*3,13,-52],.69,Je);for(let s=0;s<9;s++)t.box(.06,24.71,-39+s*6.64,3.68,.82,1.71,s%3?$e:Je);t.box(4.32,23.57,-24.12,5.8,2.9,11,kt);for(let s=0;s<12;s++)t.box(4.3,25.1,s*.75-28.27,5.3,.29,.26,$e)}},ke.satin),t.box(0,24.97,-36.4,1.74,.31,1.45,o%2?ji:q1)});if(Vi(t,33.9,18.75,23.25,12,e,!1),!!e)for(let o=0;o<24;o++)t.at(0,0,0,[0,0,o*Z/24],()=>{t.box(0,13.9,-54.33,1.56,1.47,2.23,o%4?$e:zt),t.box(0,19.77,49.4,1.94,2.21,3.74,Je),o%2&&t.tube(0,22.32,20.8,.4,1.43,12367277,6),o%3===0&&t.hose([[0,21,19],[1,22,24],[3,21,29],[2.28,21.62,36],[0,19,47]],.385,9608881)})}function e2(t,e){const o=Math.PI/20,s=29.7;for(let r=0;r<20;r++){const f=.61+.37*Math.cos(r*Z*.29)**2,u=r*2*o;t.at(0,0,0,[0,0,u],()=>{t.coat(()=>{for(let d=0;d<4;d++){const c=1+d*14.12,l=Math.tan(o)*(s-.52)-.124,n=s-.13*(d%2),i=(p,b)=>j(n,p*l,c+b*6.89),h=r%5===2&&d===2?5513738:d===0&&r%4===0?3349019:1379850;t.face([i(-1,-1),i(1,-1),i(1,1),i(-1,1)],ne(h,f),[[0,0],[.196,0],[.196,.831],[0,.831]])}},ke.cells),e&&t.coat(()=>{t.box(29.6,4.624,22,.59,.29,56.13,r%4?zt:ut);for(let d=0;d<4;d++){const c=-5.9+d*14.12;t.box(29.71,0,c,.47,9.31,.235,r%4?zt:$e);for(const l of St)t.box(30,l*3.85,c+.58,.45,.72,.75,ut);(r+d)%3===0&&t.box(29.79,-3.47,c+6.8,.61,1.73,.85,Je)}},ke.metal)})}}function t2(t,e){const a=[[24,-12,-10],[40,-23,-10],[46,-29,0],[73,-38,19],[84,-41,25]];for(let o=1;o<a.length;o++){const s=a[o-1],r=a[o];if(t.coat(()=>t.beam(s,r,o<3?6.14:4.6,o===2?$e:ls,5.14,e?12:6),o===2?ke.foil:ke.ceramic),e)for(const f of St){const u=([d,c,l])=>[d,c+f*2.34,l+1.3];t.beam(u(s),u(r),.5,o===3?Je:zt)}}for(const[o,s,r]of a.slice(1))t.coat(()=>{t.tube(o,s,r,4.06,6.5,$e,e?16:8),t.tube(o,s,r,3.37,7.2,Je,12),e&&t.tube(o,s,r,2.75,7.68,ut,12)},ke.satin),e&&t.tube(o,s,r,1.48,8.13,ls,10);if(t.coat(()=>t.box(85,-42,26,10,6,11,Yc),ke.foil),t.box(90.2,-42,25,.79,1.5,3,q1),e){t.hose([[35,-17,-13],[40,-19,-14],[46,-25,-12],[47,-27,-5],[50,-28,1],[61,-34,10]],.49,Je),t.box(85,-42,19.49,6.78,5.6,2.2,kt);for(const o of St)t.tube(84+o*2,-42,17.68,.93,3.56,$e,10)}}function o2(t,e){const a=e?60:20;t.coat(()=>{t.barrel(0,0,[[-47,22],[-44,26],[-37,28.1],[-31,28.6],[-22,29.18],[-19,28.8],[-14,27.8],[-7,29.24],[-6,29.34],[50.74,29.31],[54,26.8],[55,20.2]],(o,s)=>o>=8?o===8?4269850:Je:o===7?ut:s%8===0?12552777:s%11===2?11313533:$e,a,!0),ct(t,-35.7,28.9,1.85,14143157,a),ct(t,-19.6,29.33,2.4,6045739,a),ct(t,-7.25,30.1,3.45,ut,a),ct(t,51,30.12,2.06,zt,a)},ke.foil),e2(t,e),t.coat(()=>{t.barrel(0,0,[[-49,4.4],[-48.8,12],[-48.3,18],[-47,22],[-45,23.65]],(o,s)=>s%10?14342350:$e,a,!0)},ke.ceramic),t.coat(()=>{ct(t,-45,25.6,2.4,$e,a),ct(t,-47,23.31,1.64,Je,a),ct(t,-49,5.11,1.29,$e,24),t.tube(0,0,-49.85,4.23,1.12,kt,24),t.tube(0,0,55.8,18,5,Je,a),t.tube(0,0,58.3,13,1.76,kt,24)},ke.satin),t.tube(0,0,-50.46,1.43,.31,q1,16),Vi(t,-14,28.3,8.12,20,e,!0);for(let o=0;o<4;o++)t.at(0,0,0,[0,0,.43+Z*o/4],()=>{t.coat(()=>{if(t.barrel(18,0,[[-55,2.9],[-52,3.27],[-50,2.44],[-46.21,3.6]],s=>s===1?zt:$e,14,!0),t.tube(18,0,-55.29,2.41,.91,kt,12),!!e){t.tube(18,0,-55.67,1.87,.54,857379,12),t.box(28.1,.5,-28,4.28,6.54,12.22,Je),t.box(30,.5,-28,1.17,5.95,11.24,ut),t.box(30.67,0,-28,.45,3.9,8.8,2170651),t.tube(9,0,-49.27,1.51,2.8,Je,12);for(const s of St)t.hose([[17,0,-50],[13,s*3,-49.64],[7,s*8,-49.51],[3,s*10,-49.45]],.23,$e,6,6),t.beam([20,s*6,-48],[9,s*2,-49],.29,Je)}},ke.metal),e&&t.tube(9,0,-50.64,.95,.5,o%2?q1:kt,12)});for(const o of St)t.at(0,0,0,[0,0,o>0?0:Math.PI],()=>{if(t.box(0,28.85,-27.8,14,2.55,10.9,14539468),M0(t,1,0,30.19,-27.82,12.8,[0,0,0],e),!!e)for(let s=0;s<10;s++)t.at(0,0,0,[0,0,.17+s*Z/20],()=>{t.box(24.7,0,-45.52,2.4,2.34,2.86,s%2?$e:zt),t.box(26,0,-44.16,1.75,1.29,3.45,kt),s%3===0&&t.box(29.1,0,-26,2.39,1.78,8.99,ls),t.tube(19,0,-48.5,.57,2.14,Je,8),s%2===0&&t.box(29.6,0,51,1.51,1.72,1.31,q1)})});t2(t,e)}const cs=[-1,1],gt=15526882,fs=2105639,g0=4474442,yt=11054257,O1=12223295,ds=1053724,Eo=[Math.PI/2,0,0];function a2(t,e){const a=e?13351840:yt,o=e?5522492:4276549,s=e?13515296:12683577;t.coat(()=>{t.barrel(0,0,[[-6.3,.91],[-6.1,1.18],[-5.6,1.18],[-5.16,1.74],[-4.53,2.02],[-3.14,2.09],[-2.07,1.81],[-1.99,1.59],[-1.85,1.79],[-.62,1.93],[.83,1.81],[1.24,1.7]],(r,f)=>r===6?ds:f%9?o:g0,28,!0),t.barrel(0,0,[[1.08,1.72],[1.34,1.86],[1.74,1.85],[2.04,1.77],[2.22,1.7]],(r,f)=>f%7===0?s:o,28)},ke.foil),t.coat(()=>{for(const[r,f,u]of[[-6.33,1.08,.15],[-5.8,1.26,.22],[-2.04,1.76,.12],[.92,1.84,.13],[1.86,1.86,.07],[2.27,1.85,.15],[3.72,1.94,.11],[4.81,2.06,.12]])t.tube(0,0,r,f,u,a,24);t.tube(0,0,3.38,1.66,3.55,g0,24),t.tube(0,0,5.14,1.25,.18,yt,24),t.tube(0,0,5.26,.9,.14,ds,24)},ke.satin),t.coat(()=>{t.barrel(0,0,[[2.25,1.73],[2.42,1.92],[3.65,1.92],[3.97,2.09],[4.71,2.09],[4.95,1.93]],(r,f)=>r===2&&f%3===1?yt:gt,28)},ke.ceramic);for(let r=0;r<14;r++)t.at(0,0,0,[0,0,Z*r/14],()=>{t.box(0,1.94,3.04,.048,.054,1.27,yt),t.box(0,2.09,4.21,.18,.16,.22,r%3?g0:fs),t.coat(()=>{t.beam([0,1.93,-1.16],[0,1.85,.83],.046,r%2?yt:O1),t.box(0,1.84,1.3,.31,.12,.48,r%4?g0:O1),t.box(.07,1.88,-1.62,.16,.18,.32,O1)},ke.satin),r%2===0&&t.tube(0,1.78,5.02,.156,.47,g0,8)});for(const r of cs){const f=(r<0?.19:-.32)+(e?.13:0);t.box(r*2,0,1.6,1.04,.56,.59,g0),t.at(2.23*r,0,1.61,[f,0,0],()=>{t.box(4.54*r,0,0,9.16,.085,e?1.47:1.28,yt);const u=e?6:5,d=8.92/u;for(let c=0;c<u;c++){const l=r*(.12+d*(c+.5));t.coat(()=>t.box(l,0,0,d-.047,.113,e?1.41:1.22,c%3?2568266:3225678),ke.cells);for(let n=1;n<4;n++)t.box(l+r*d*(.25*n-.5),0,0,.014,.119,1.24,10132370);t.box(l-r*d*.5,0,0,.028,.14,1.27,O1)}for(const c of cs)t.box(r*4.53,0,c*(e?.73:.64),9.14,.11,.039,14407362)}),t.tube(1.21*r,1.21,-.37,.236,.91,fs,10,Eo),t.tube(1.21*r,1.72,-.37,.184,.11,O1,12,Eo),t.beam([r*1.4,.7,-2.72],[r*2.47,1.48,-2.27],.17,a),t.tube(r*2.47,1.48,-2.27,.32,.82,g0,10),t.box(r*1.91,.35,-.72,.095,.61,.86,s)}t.tube(0,1.89,.06,.54,.32,g0,18,Eo),t.tube(0,2.075,.06,.49,.13,yt,18,Eo),t.coat(()=>t.tube(0,2.16,.06,.414,.076,gt,18,Eo),ke.ceramic),t.box(0,1.922,3,.985,.053,.71,gt),M0(t,e,0,1.95,3,.83,[0,0,0],!1),t.beam([-.82,1.94,-3.36],[-2.87,2.5,-4.12],.065,yt),t.tube(-2.87,2.5,-4.12,.24,.7,6318667,10,[0,1.57,0])}function s2(t,e){const a=e?12136737:4741491;t.coat(()=>{t.fair([[-15.24,.47,-.49,.52],[-14,1.5,-1.26,1.34],[-11.85,2.31,-1.8,2.05],[-9.44,2.57,-2.06,2.38],[-7.15,2.65,-2.14,2.49],[-6.3,2.68,-2.14,.24],[9,2.67,-2.01,.24],[10.12,2.67,-1.89,2.25],[12.48,2.33,-1.56,2.18]],(o,s)=>!o||s>=5?g0:gt,.79,16,2);for(const o of cs){const s=e?8.6:10.75;t.plate([[1.7,-8.5],[4,-.93],[s,8.22],[s,10.69],[6.1,10.09],[1.78,10.55]].map(([r,f])=>[r*o,f]),-1.81,-1.2,fs,.052),t.plate([[1.85,-7.1],[3.82,-.4],[s-.23,8.45],[s-.23,10.27],[5.8,9.79],[1.8,10]].map(([r,f])=>[r*o,f]),-1.48,-.97,gt,.055),t.fair([[6,.22,.03,.65,0,o*1.74],[9,1.12,.04,2.46,0,o*2.17],[13.1,1.04,.64,2.26,0,o*2.21]],(r,f)=>f===4?g0:gt,.75,12)}},ke.ceramic),t.barrel(0,1.98,[[-11.74,.91,.39],[-10.56,1.79,.98],[-9.91,1.89,1.12],[-8,1.46,.78],[-7.19,.85,.46]],(o,s)=>o===0||o===1?ds:gt,16,!0),t.box(0,2.63,-10.39,.14,1.04,1.12,gt),t.box(0,.35,1.5,4.94,.48,15.93,fs);for(const o of cs)t.box(2.51*o,.68,1.52,.27,1.86,16.19,gt),t.box(2.23*o,1.52,1.52,.32,.08,16.12,g0),t.at(3.54*o,.82,1.55,[0,0,-o*.39],()=>{t.box(0,0,0,2.16,.18,15.87,gt);for(let s=0;s<7;s++)t.coat(()=>t.box(0,.105,-6.81+s*2.26,1.96,.08,2.2,s===2?yt:13685971),ke.satin)}),t.beam([o*5.25,-.93,9.48],[o*9.08,-.93,9.81],.085,g0),t.tube(1.31*o,-.64,12.81,1,1.87,g0,12),t.tube(1.31*o,-.64,13.78,.86,.21,ds,12),t.box(2.75*o,1.44,10.19,.69,.39,1.33,a),t.at(o*(e?2.28:0),1.86,11.45,[0,0,e?o===1?1.18:Math.PI-1.18:Math.PI*.5],()=>{(e||o===1)&&t.plate([[0,-4.49],[5.57,-.21],[5.65,2.6],[.09,1.5]],-.26,.26,g0,.1)});M0(t,e,e?-5.9:-6.8,-.96,7.91,2.42,[0,0,0],!1),t.coat(()=>t.tube(0,1.08,3.1,1.44,9.63,yt,20),ke.foil);for(const o of[-1.78,1.04,4.72,7.92])t.tube(0,1.08,o,1.49,.22,g0,20);t.tube(0,1.01,-4.09,1.93,1.95,yt,16,Eo),t.tube(0,2.06,-4.09,1.64,.51,gt,16,Eo),t.tube(0,2.37,-4.09,1.18,.13,g0,16,Eo)}const R0=2304305,ye=4278609,Ge=9474186,ft=13224124,i0=6776930,no=14983485,ho=new v0(2.2,2.45,2.7),Qt=new v0(4.1,1.76,.38),An=new v0(8,.19,.037),I0=[-1,1],F1=[Math.PI/2,0,0];function Li(t){const e=[];for(const a of I0){for(let o=0;o<3;o++)e.push([a*(72+o*139),0,t?2375:2520,o===2?48:60]);for(let o=0;o<2;o++)e.push([a*(125+o*112),-106,t?2300:2460,40]);e.push([a*(t?602:502),12,t?1770:2110,62])}return e}function n2(t,e,a,o,s,r,f){const u=f?24:12;t.at(e,a,o,[0,0,0],()=>{t.coat(()=>t.lathe(0,0,[[-5*s,s],[-3*s,1.42*s],[-1.4*s,s],[-.7*s,.79*s],[0,s],[-.09*s,.79*s],[-.62*s,.61*s]],d=>d===2?ye:d>3?i0:Ge,u,!1),ke.satin),t.tube(0,0,-.4*s,.7*s,.11*s,r?new v0(13,1.7,.48):new v0(3,9,22),u);for(let d=0;d<(f?7:2);d++)t.tube(0,0,-(1.24+d*.3)*s,s*(1+d*.08),s*.11,d===4?no:ye,u);if(f)for(let d=0;d<16;d++){const c=d*Z/16;t.box(s*.944*Math.cos(c),s*.944*Math.sin(c),-s*.32,s*.141,s*.25,s*.63,i0,[0,0,c])}})}function $s(t,e,a,o,s,r,f){t.at(e,a,o,[0,0,0],()=>{t.fair([[-238,41,-78,7],[-88,59,-93,s*.63],[96,77,-99,s],[182,29,-73,67]],ye,.4,12,2);for(let n=0;n<6;n++){const i=73+13*(n%3),h=s*(.29+n*.121);if(t.hull([[-94+n*15,i*.74,h,h+22],[13,i,h,h+28],[149,i*.73,h-16,h+26]],n===4?f?8464672:2175569:ft),t.box(0,h+7,-96+n*15,i*1.5,4,6,R0),r)for(let p=0;p<16;p++)t.box((p-7.5)*i*.09,h+8,-100+n*15,i*.066,2.5,2,p%5?Qt:ye)}for(const n of I0)if(t.box(n*80,s*.82,40,29,s*.44,41,Ge),t.box(n*82,s*1.11,40,6,s*.27,8,ye),t.box(n*82,s*1.254,40,5,5,5,An),t.tube(n*112,s*.811,47,22,49,Ge,10,[0,Math.PI/2,0]),r)for(let i=0;i<7;i++)t.box(n*93,s*.65,35+i*11,8,61,6,i%2?R0:i0);const u=f?124:169,d=s*.93,c=[[-109,u*.66],[-52,u],[58,u*.87],[128,u*.46]],l=(n,i,h,p)=>t.fair(c.map(([b,m])=>[b,m+h,d+n,d+i]),p,.31,16,2);l(-20,11,0,ye),l(3,20,6,1122089),l(19,26,14,f?10301216:ft),l(-1,4,9,Ge);for(const n of I0)if(t.beam([n*41,d-112,6],[n*(u-9),d,-24],17,Ge,27),t.beam([n*53,d-93,-13],[n*(u-9),d,-29],5,f?no:R0,14),r)for(let i=0;i<8;i++)t.box(n*(i+.5)*u*.078,d+12,-110,u*.06,3.2,3,i%4?ho:Qt),t.box(n*u*(.64+i*.049),d+12,-110+i*7.2,5,5,4,i%2?Qt:ho);t.tube(0,s*1.09,51,15,.36*s,Ge,10,F1),t.tube(0,s*1.247,51,34,11,ye,12,F1),t.box(0,s*1.36,51,4,.22*s,4,ft),t.box(0,s*1.47,51,5,6,5,An)})}function r2(t,e,a,o,s,r,f){const u=ce(12569+a*608+o),d=a?38:17;for(let i=0;i<3;i++){const h=e[i],p=e[i+1],b=z=>z[5]+o*z[1]*(a?.91:.978),m=b(p)-b(h),v=Math.hypot(m,p[0]-h[0]),w=Math.atan2(m,p[0]-h[0]),k=Math.max(1,Math.round(v/(a?189:141)));t.at((b(h)+b(p))*.5,0,(h[0]+p[0])*.5,[0,w,0],()=>{if(!i){t.box(0,-12,0,d+30,47,v*.9,r),t.box((16+d*.5)*o,-12,0,6,6,v*.63,ho);return}const z=a?74:83;t.box(-o*8,-3,0,2*d+47,z+8,v+3,R0),t.box(o*d,-z*.44,0,61,17,v,ye),t.box(o*(d+6),z*.43,0,51,12,v,Ge);const S=v/k;for(let T=0;T<k;T++){const R=S*(T+.5)-v*.5,M=S*u(.71,.97),x=d+u(9,19);t.box(o*x,6,R,24,42,M,ye),t.box(o*(x+12),9,R,4,10,M*.84,R0),t.box(o*(x+15),10,R,4,3.7,M*.76,(i+T)%3?ho:Qt);const y=(T+o+i)%3===0;y&&(t.tube(o*(x+7),-2,R,37,47,Ge,12,[0,Math.PI/2,0]),t.tube(o*(x+32),-2,R,28,9,r,12,[0,Math.PI/2,0]),t.tube(o*(x+37),-2,R,18,7,ye,10,[0,Math.PI/2,0]));for(const g of I0){const A=u(35,79);t.box((x-13)*o,g*(z/2+5),R,A,22,M,(T+3*i)%7===0?f:T%3?i0:Ge),t.box((x-27)*o,g*66,R+12,A+5,u(18,34),M*.56,T%4?ye:r)}if(s){for(let g=-3;g<=3;g++){const A=R+g*M/7;t.box((x+17)*o,8,A,6,17,u(2,6),T%2?ye:i0),t.box((x-8)*o,57,A,49,u(4,19),u(7,12),u()>.46?Ge:R0),t.box((x+18)*o,-27,A,12,u(7,21),9,g%2===0?i0:R0)}t.box((x+12)*o,37,R-S*.41,27,32,14,r),t.beam([(x+7)*o,-51,R-M*.49],[(x+20)*o,36,R-M*.214],7,Ge,9),y||t.box((x+23)*o,-12,R,9,8,M*.54,i0)}}})}const c=e[1],l=c[5]+o*c[1]*.51;t.box(l,c[2]+8,c[0]+115,76,61,176,i0);const n=o===1?134:81;t.tube(l,c[2]-n*.5,c[0]+108,5,n,ye,7,F1),t.tube(l,c[2]-n,c[0]+108,6,7,An,7,F1);for(let i=0;i<3;i++)t.box(l,c[2]-n*(.32+.178*i),c[0]+108,13,11,52-i*9,i===1?r:Ge),t.box(l,c[2]-n*(.32+.178*i),c[0]+86+i*4,6,4,9,ho)}function i2(t,e){const a=new ae(84,955+t),o=t?12696742:12896454,s=t?9971485:2570323,r=t?no:11482917,f=(d,c)=>c===6?ye:c===2&&d%4===1?s:c===0||c===4?i0:o;if(a.fair([[-1500,234,-135,150],[-880,424,-202,223],[280,493,-261,231],[980,491,-243,238],[2020,450,-190,188],[2230,319,-158,113]],f,t?.62:.36,24,2),Xc(a,t,e),e){const d=a.tile;a.tile=5.4;for(const c of I0)a.beam([c*122,4,c0],[c*99,4,c0-36],3.1,ye,6),a.beam([c*122,-11,c0],[c*99,3,c0-35],1.4,Ge,3.2),a.box(99*c,5,c0-32,19,3,12,ye),a.box(99*c,6.6,c0-32,21,.4,2,no);a.at(-99,11.9,c0-32,F1,()=>a2(a,t)),a.at(99,8.52,c0-32,[0,-.23,0],()=>s2(a,t)),a.tile=d}const u=[];for(const d of I0){const c=t?[[-2670,24,-28,14,.2,417],[-2380,120,-99,87,.2,379],[-1760,205,-127,111,.2,396],[-1160,278,-141,183,.2,455],[-230,293,-188,155,.2,477],[930,258,-141,171,.2,469],[1420,217,-110,122,.2,492],[1660,97,-74,94,.2,598]]:[[-2450,46,-73,19,.25,293],[-2300,130,-109,110,.3,343],[-1600,175,-117,129,.25,371],[-1040,224,-146,153,.2,380],[560,212,-164,163,.25,422],[1330,193,-127,144,.23,414],[1760,145,-117,132,.25,470],[2010,83,-78,97,.24,502]];for(const n of c)n[5]*=d;if(u.push([c,d]),a.fair(c,f,t?.64:.31,e?24:12,e?3:1),t){for(const n of[-1,1]){const i=(h,p)=>h===1||h===5?s:p===2?o:i0;a.fair([[-1830,21,0,19,0,463*d],[-1220,124,21,124,0,664*d],[-721,158,4,115,0,845*d],[-90,157,-31,72,0,926*d],[712,150,-82,62,0,858*d],[1380,111,-55,36,0,727*d],[1620,42,-26,28,0,599*d]].map(([h,p,b,m,v,w])=>[h,p,Math.min(n*m,n*b)+n*99,Math.max(n*m,n*b)+n*99,v,w]),i,.67,16,e?4:2)}for(let n=0;n<17;n++){const i=-1220+151*n,h=910-230*(i/1230)**2;a.beam([d*479,0,i],[d*h,95,i+179],32,n%5?ye:r,54),a.beam([d*h,95,i],[d*h,-105,i+60],32,ye,45),a.box(d*h,8,i,55,31,91,s)}}else{a.hull([[-1510,54,-25,42,.3,d*581],[-815,112,-87,4,.24,d*690],[1060,92,-88,17,.2,d*701],[1620,66,-32,19,.25,d*550]],s),a.box(d*621,-31,0,167,69,2270,R0);for(let n=0;n<12;n++){const i=-1e3+n*181,h=d*(n%4===0?738:711);if(a.hull([[i,60,-112,12,.25,h],[i+28,90,-142,34,.2,h],[i+137,94,-147,33,.19,h],[i+161,72,-124,22,.26,h]],n%5===0?r:o),a.box(h,-56,i+165,171,72,21,i0),a.box(h+d*92,-41,i+75,4,15,122,s),a.box(h+d*95,-41,i+87,6,5,87,n%4?ho:Qt),e)for(let p=0;p<8;p++)a.box(h+d*91,-84,i+25+p*15,13,31,8,i0)}}const l=t?731:605;a.box(d*(l-60),12,110,154,107,2620,R0);for(let n=0;n<20;n++){const i=-1270+n*136,h=(l+60*Math.sin(n/20*Math.PI))*d;if(a.box(h,37,i,86,19,131,n%6?Ge:r),a.box(h,-27,i,114,26,132,n%3?ye:i0),a.box(h,5,i,58,58,132,ye),a.box(h+d*32,9,i,9,3,102,n%3?ho:Qt),e){for(let p=0;p<10;p++)a.box(h+d*38,-9,i+11*p-55,28,16,4,p%2?Ge:ye),a.box(h+d*32,9,i+11*p-55,11,5,2,R0);a.box(h+d*21,55,i,27,17,115,s),a.tube(h+d*20,65,i,6,147,ye,8)}}l2(a,t,d,e,o,s,r),a.coat(()=>a.tube(d*231,-177,464,75,3160,Ge,12),ke.satin);for(let n=0;n<14;n++){const i=-864+203*n;if(a.box(d*220,-237,i,192,58,149,n%4===0?s:ye),a.box(d*220,-271,i,156,16,136,i0),a.box(d*217,-280,i,105,6,7,Qt),e)for(let h=0;h<5;h++)a.box(d*217,-284,i+21*h-47,116,19,11,ye)}(t||d>0)&&$s(a,d*(t?484:339),175,t?210:780,t?220:355,e,t),!t&&d<0&&$s(a,-358,173,1190,166,e,t)}a.hull([[-2451,159,-139,-69],[-2201,230,-197,-68],[-1390,239,-221,-60],[1110,161,-358,-147],[2100,124,-217,-66]],(d,c)=>c===6?s:o),a.hull([[-2413,155,77,108],[-2250,221,82,180],[-1120,262,87,241],[116,233,158,257],[1600,259,175,259],[2040,201,93,145]],(d,c)=>c===2?s:o),t?f2(a,e,s,o,r):c2(a,e,s,o,r),t&&$s(a,0,296,1020,318,e,t);for(const d of er("carrier",t)){const{x:c,y:l,z:n}=d;a.box(c,l-17,n,120,39,101,ye),a.tube(c,l-5,n,34,21,ft,12,F1)}a.box(0,144,-2393,181,56,28,s),M0(a,t,0,143,-2407.7,72,[-Math.PI/2,Math.PI,0],e),t?M0(a,t,0,211,-1980,85,[-.16,0,0],e):M0(a,t,0,272.84,220,92,[0,0,0],e);for(const d of I0){const c=d*(t?975:787);a.box(c,0,0,64,173,318,s),M0(a,t,c+d*33,0,0,219,[Math.PI/2,0,-d*Math.PI/2],e),a.box(d*275,-4,2210,252,194,76,ye)}for(const[d,c,l,n]of Li(t))n2(a,d,c,l,n,t,e);for(const[d,c]of u)r2(a,d,t,c,e,s,r);return a}function l2(t,e,a,o,s,r,f){const u=e?[[-2360,10,64,86,366],[-1880,88,66,146,382],[-1310,142,84,210,428],[-630,144,104,251,493],[20,126,103,245,508],[660,140,98,208,502],[1240,94,70,158,534],[1590,34,37,102,598]]:[[-2330,11,80,101,318],[-2100,75,73,134,327],[-1210,112,89,206,361],[-410,130,90,227,408],[577,126,95,222,424],[1070,102,71,197,434],[1670,77,38,143,466],[1918,11,10,74,493]],d=(l,n,i,h)=>u.map(([p,b,m,v,w])=>[p,n*b,m+h,v+i,0,a*(w+b*l)]),c=o?24:12;t.fair(d(0,1.04,-8,0),(l,n)=>n===2?R0:ye,.45,c,2);for(const l of I0)t.fair(d(.62*l,.42,12,5),(n,i)=>n===1||n===5?r:i===2||i===1||i===3?s:Ge,e?.73:.41,c,2),o&&t.fair(d(.29*l,.041,14,21),n=>n===1||n===5?f:i0,.52,8,3);for(let l=1;l<u.length-2;l++){const[n,i,,h,p]=u[l],[b,m,,v,w]=u[l+1],k=o?Math.ceil((b-n)/39):4;for(let z=0;z<k;z++){const S=(z+.5)/k,T=n+S*(b-n),R=(p+S*(w-p))*a,M=h+S*(v-h)+3.5,x=(i+S*(m-i))*.25;t.beam([R-x,M-3,T-a*6],[R+x,M+1,T+a*6],(b-n)*.57/k,e?10314562:Ge,13)}}for(const l of[2,3,4,5,6]){const[n,i,h,p,b]=u[l],m=l===4?156:57;if(t.fair([[-.66,7],[-.49,23],[.46,23],[.73,9]].map(([v,w])=>[n+v*m,i*1.11,h,p+w,0,a*b]),(v,w)=>v!==1?ye:l===4?r:w===2?s:Ge,.42,c,1),!!o){for(let v=-3;v<=3;v++)t.box(a*b+v*i*.196,p+23,n,5,1.9,m*.63,l===4?ft:i0);for(const v of I0)t.box(a*b+v*i*.64,p+19,n+m*.57,26,2.2,3.8,Qt)}}for(const l of e?[1,2,5]:[1,5]){const[n,i,h,p,b]=u[l],[m,v,,w,k]=u[l+1];t.fair([[n-68,i*.74,h,p+7,0,a*b],[n,i*1.04,h,p+22,0,a*b],[n+(m-n)*.27,i*1.01,h,p+(w-p)*.26+27,0,a*(b+.27*(k-b))],[n+(m-n)*.34,i*.82,h,p+(w-p)*.34+10,0,a*(b+.35*(k-b))]],(z,S)=>z===1?r:z===0?f:ye,.56,c,2)}}function c2(t,e,a,o,s){t.hull([[-2230,114,146,233,.16],[-1990,201,167,264,.08],[-1020,239,178,267,.09],[1130,244,179,267,.09],[1730,216,142,267,.09],[2020,139,92,166,.08]],(f,u)=>u===2?ye:a);const r=[[-1960,176],[-1100,201],[960,210],[1710,183]];t.plate([...r.map(([f,u])=>[u,f]),...r.slice().reverse().map(([f,u])=>[-u,f])],260,270,4739161,.01);for(const f of I0)if(t.fair([[-2251,8,137,196,0,f*134],[-1930,36,196,273,0,f*203],[-1130,38,188,292,0,f*232],[930,45,192,287,0,f*244],[1670,38,182,281,0,f*209],[1970,9,132,192,0,f*145]],(u,d)=>u===1||u===4?s:d===2?o:i0,.46,14,e?3:1),t.box(f*75,270.4,-706,27,1.1,2449,R0),t.box(f*75,271.1,-706,6,1.21,2444,Ge),t.box(f*164,270.71,-130,3,2,3590,ft),t.box(f*155,270.69,-132,2.6,2,3580,no),t.box(f*2,270.6,-791,2,1.9,2143,ft),!!e){for(const u of I0)t.box(f*75+u*11,271.75,-706,1.6,1.6,2440,ye);for(let u=0;u<29;u++){const d=-1899+u*124;if(t.box(f*172,272,d,2.73,2.7,20,u%5?ho:Qt),t.box(f*143,271,d,13,1.3,3.6,no),u<19){for(const c of I0)t.box(f*75+c*23,271.42,d,1.89,2.6,83,ft);if(u%6===1)for(let c=0;c<3;c++)t.box(f*39,271.51,d+c*24,31,2.5,6,ft,[0,-f*.58,0])}}for(const u of[531,997,1463]){for(let d=0;d<14;d++){const c=d*Math.PI/14,l=(d+1)*Math.PI/14;t.beam([f*107*Math.sin(c),271,u+107*Math.cos(c)],[f*107*Math.sin(l),271,u+107*Math.cos(l)],3.8,Cr,1.5)}t.box(f*36,271.5,u,7,1.4,85,ft),t.box(f*17,271.56,u,35,1.4,7,no)}}for(const f of I0)for(const[u,d]of[-1230,-530,810,1260].entries())t.at(216*f,272,d,[0,0,0],()=>{const c=[[-66,-112],[48,-112],[86,-74],[86,94],[67,112],[-66,112]];if(t.plate(c.map(([l,n])=>[f*l,n]),-53,23,a,.055),t.plate(c.map(([l,n])=>[f*l*.948,n*.96]),22,25,R0),t.plate(c.map(([l,n])=>[f*l*.844,n*.92]),24,27,i0),!!e){for(const l of I0){t.box(57*l,28,0,3,1,180,no),t.box(52*l,28,0,1.6,1,180,ft);for(let n=0;n<9;n++)t.box(45*l,28,n*18-72,9,1.6,5,no,[0,l*.45,0]),t.box(f*85,16,n*20-80,1.6,3,9,n%2?ho:R0)}t.at(0,29,0,[-Math.PI/2,0,0],()=>is(t,u+1,31,Cr))}});t.at(0,273,-1700,[-Math.PI/2,0,0],()=>is(t,73,62,ft))}const Cr=12564133;function f2(t,e,a,o,s){t.fair([[-2320,113,92,184],[-1460,242,141,256],[-220,313,151,280],[720,313,156,271],[1920,139,91,175]],a,.56,24,3);for(const[r,f]of[-1450,-570,329,1190].entries()){const u=r===0?237:r===3?261:282,d=r===0?241:296;t.fair([[f-667,d*.58,120,u-76],[f-242,d,163,u+38],[f+64,d*.97,159,u+64],[f+319,d*.76,133,u+56],[f+432,d*.55,102,u+28]],(c,l)=>c===3?a:c===0?ye:l===2?o:Ge,.69,24,e?4:2),r!==3&&t.at(0,u+36,f+73,[-Math.PI/2,0,0],()=>{const c=e?56:24;if(t.lathe(0,0,[[0,178],[24,172],[40,156],[42,136],[24,128],[23,82],[52,77],[59,48]],l=>l===2||l===5?s:l===4?R0:l===0?a:ye,c),t.tube(0,0,55,43,12,Ge,c),e)for(let l=0;l<36;l++){const n=Z*l/36;t.at(0,0,0,[0,0,n],()=>{t.box(103,0,31,50,8,14,i0,[0,0,.23]),l%3===0&&t.box(143,0,42,9,18,2,Qt)})}})}}const E1=12040373,Ts=14801866,s0=4344400,fo=1646373,X0=8422282,I1=12417592,po=12333862,Rs=new v0(4,9,19),c1=new v0(15,1.5,.55),Fi=new v0(2.3,1.65,.86),sr=[Math.PI/2,0,0],xo=[-1,1];function Cs(t,e){return t==="carrier"?Li(e):t==="frigate"?ql[e].map(([a,o,s,r])=>[a,o*Bn(e),s,r]):t==="interceptor"?El[e]:t==="special"?xo.map(a=>e?[a*18.2,0,65,6.4]:[a*12.7,0,58,4.9]):t==="heavy"?e?[[-1.6,.08,4.4,.96],[1.6,.08,4.4,.96]]:[[-3,.1,7.8,.93],[3,.1,7.8,.93]]:t==="jet"?xo.map(a=>[a*.95,0,e?8.7:7.95,.595]):[]}function nr(t,e,a,o,s,r,f){t.at(e,a,o,[0,0,0],()=>{if(t.coat(()=>t.lathe(0,0,[[-4*s,s*.77],[-2.7*s,s*1.11],[-1.12*s,s],[-.78*s,s*.87],[-.59*s,s],[-.08*s,s*.85],[0,s*.8],[-.07*s,s*.61],[-.52*s,s*.58]],u=>u===0||u===3||u===6?X0:s0,f?20:8,!1),ke.satin),t.tube(0,0,-.21*s,s*.665,.14*s,r?c1:Rs,12),!!f){for(let u=0;u<14;u++){const d=u*Z/14;t.box(s*.93*Math.cos(d),s*.93*Math.sin(d),-.44*s,s*.06,s*.16,s*.79,u%3?X0:I1,[0,0,d])}for(let u=0;u<4;u++)t.tube(0,0,(-1.41-u*.27)*s,1.117*s,.091*s,u===2?I1:E1,16)}})}function Ii(t,e,a){const o=[[-2,.04,.52,.65],[-1,.63,.51,1.34],[0,.756,.59,1.64],[1.3,.64,.4,1.42],[2.1,.05,.68,.89]];t.at(0,.12,e,[0,0,0],()=>{if(t.fair(o.map(([s,r,f,u])=>[s,r+.11,f-.45,u-.134]),fo,.86,a?16:8,1),t.coat(()=>t.fair(o,5654585,.95,a?24:8,a?3:1),ke.metal),a)for(const[s,r]of[[1,-1],[2,.37],[3,1.36]]){const f=o[s][3];t.lathe(0,.67,[[r-.027,o[s][1]+.025,f-.623],[r+.036,o[s][1]+.025,f-.623]],s0,20,!1)}})}function d2(t,e){const a=new ae(5.2,123+t),o=t?6318446:14804455,s=t?po:2440020,r=t?8.2:7.5;a.fair([[-10.9,.021,-.36,-.31],[-8.63,.56,-.62,.12],[-5.1,1.04,-.71,.86],[-2.4,1.67,-.86,1.01],[1.6,2.31,-.54,.84],[4.5,1.97,-.46,.77],[r-1,1.3,-.41,.43]],(f,u)=>f?u===6?s0:o:X0,.58,e?20:8,e?3:1),Ii(a,-4.37,e);for(const f of xo){const u=(d,c,l,n)=>a.plate(d.map(([i,h])=>[f*i,h]),c,l,n,.21);if(a.fair([[-4,.34,-.21,.14,0,1.42*f],[-3.13,.69,-.71,.51,0,1.43*f],[1,.88,-.97,.93,0,1.09*f],[r-1,.64,-.67,.72,0,.95*f]],(d,c)=>d===0&&c<1?fo:c===6?s0:o,.59,e?16:8,1),a.box(1.5*f,-.06,-3.61,.71,.65,.12,fo,[.26,f*.53,0]),u(t?[[1.5,-3],[7.08,4.34],[6.75,5.2],[1.48,5.86]]:[[1.23,-4],[7.6,2],[7.34,3.58],[1.43,5.48]],-.135,.19,o),u([[1.71,3.4],[4.4,6.55],[4.2,7.6],[1.54,7.1]],-.25,-.075,X0),t&&u([[1.04,-5.2],[3.8,-2.57],[3.44,-1.9],[1.08,-2.38]],.11,.25,X0),a.at(1.68*f,.35,3.22,[0,0,f*1.08],()=>{u([[0,-1.16],[2.98,2.4],[2.86,3.64],[.1,3.23]],-.114,.102,o),u([[2.54,2.12],[2.98,2.41],[2.87,3.64],[2.49,3.56]],-.118,.105,s)}),e){a.box(f*4.4,.17,t?5.25:4.21,4,.035,.06,fo,[0,f*(t?.11:.315),0]),a.box(f*3.06,.19,2,.04,.023,3.48,s0),M0(a,t,f*4.47,.208,t?3.55:2.68,1.61);for(let d=0;d<6;d++)a.box(f*1.79,.62,1.1+d*.181,.58,.169,.09,s0);a.tube(f*2.04,.33,6.19,.09,2,fo,6),a.box(f*(t?7:7.52),.11,t?4.55:2.21,.098,.093,.25,f<0?c1:Rs)}}for(const f of Cs("jet",t))nr(a,...f,t,e);return a}function u2(t,e){const a=new ae(5.1,1902+t),o=t?8598321:14538181,s=t?I1:2175810,r=e?24:8;a.fair(t?[[-7,.28,-.09,.04],[-4,2,-.71,.87],[-1,3.11,-1.14,1.09],[2.4,2.35,-.97,.82],[3.7,1.49,-.7,.78]]:[[-9,.29,-.23,.11],[-6,.82,-.61,.52],[-2,1.62,-.94,1.15],[3.8,1.58,-1.13,.97],[6.38,.51,-.48,.53]],(f,u)=>u===6||u===4?s0:f===1?s:o,.56,r,e?2:1),Ii(a,t?-1.91:-2.1,e);for(const f of xo)if(t?(a.fair([[-4,.14,-.06,.16,0,f*1.5],[-2,2.84,-.53,.54,0,f*4.2],[.2,3.97,-.81,.87,0,f*5.18],[2.65,2.4,-.33,.94,0,f*6.04],[5,.25,.56,1.42,0,f*7.64]],(u,d)=>d===0?I1:d===2&&u===1?Ts:u===2?s:o,.74,r,e?3:2),a.plate([[3*f,-2],[7*f,-1.44],[7*f,1.23],[4*f,2]],.26,.94,o,.31),a.tube(f*7.46,.67,2.72,.31,4.6,fo,r)):(a.plate([[1*f,-3],[9.8*f,3.3],[9.9*f,5.31],[1*f,3.7]],-.42,.24,o,.14),a.fair([[-7.8,.41,-.32,.09,0,f*3],[-4,1.03,-.76,.93,0,f*3],[-1,1.31,-1.02,1.21,0,f*3],[4,1.22,-1.21,1.47,0,f*3],[6,.86,-.97,1,0,f*3]],(u,d)=>u===1?po:d===2?o:s,.52,r,1),a.plate([[f*5,-.28],[f*6.65,.91],[f*6.8,4.75],[f*5,4.45]],.13,.32,po),a.at(f*3.27,.71,2.8,[0,0,f*.99],()=>a.plate([[0,-2],[3*f,1.92],[3.3*f,3.89],[0,2.5]],-.14,.14,s,.12)),a.tube(f*9.21,.02,3.32,.206,5.78,s0,r)),e){M0(a,t,t?f*5.3:f*5.76,t?.957:.337,t?.01:2.64,1.32);for(let u=0;u<6;u++)a.box(f*(t?4:3),t?.92:1.4,1.06+u*.191,.85,.15,.089,s0);a.box(f*(t?7.54:9.25),t?.68:.05,t?5.04:6.26,.17,.17,.16,f===1?c1:Rs)}for(const f of Cs("heavy",t))nr(a,...f,t,e);return a}function h2(t,e){const a=new ae(15,870+t);t?o2(a,e):Jc(a,e);for(const o of Cs("special",t))nr(a,...o,t,e);return a}function p2(t,e){const a=new ae(8),o=t?po:3691125;a.tube(0,0,0,6,9,s0,10,sr),a.hull([[-6,3,-2,5],[-2,6,-4,5],[5,5,-3,3]],o);for(const s of xo)a.tube(s*3,1,-7,1.52,13,E1,8),a.tube(s*3,1,-13,.94,8,s0,8),a.tube(s*3,1,-17,1.26,.9,t?c1:Rs,8);return a}function m2(t,e){const a=Vl(t,e),o=Bn(t),s=er("frigate",t);for(const r of xo){const f=s.filter(n=>Math.sign(n.x)===r),u=f.map(n=>[n.z,25,n.y/o-29,n.y/o-8,.21,n.x-r*9]),[d,c]=[u[0],u[5]];u.unshift([d[0]-85,7,-11,-2,.24,d[5]-r*46]),u.push([c[0]+89,8,-19,-4,.24,c[5]-r*51]),a.fair(u,(n,i)=>i===2?fo:n===2?t?I1:po:X0,.37,12,2);for(let n=0;n<5;n++){const i=f[n],h=f[n+1],p=(b,m,v)=>[i.x+(h.x-i.x)*b+m*r,i.y/o+v,i.z+(h.z-i.z)*b];if(a.beam(p(0,16,-17),p(1,16,-17),2.84,n%2?Fi:I1,3.15),e){a.beam(p(0,9,-10),p(1,9,-10),3,s0,2);for(let b=1;b<9;b++){const m=b/9;a.beam(p(m,-9,-8),p(m+.035,15,-7),3.15,s0,2.7)}}}const l=t?[[-379,7,-29,-16,155],[-177,39,-129,-48,235],[-20,50,-140,-43,222],[211,29,-83,-34,141],[302,14,-40,-23,116]]:[[-563,6,-34,-19,37],[-280,36,-66,-15,71],[76,46,-98,-51,116],[288,56,-101,-43,123],[472,21,-59,-23,93]];a.fair(l.map(([n,i,h,p,b])=>[n,i,h,p,0,b*r]),(n,i)=>n===2?t?po:2505042:i===6?s0:E1,.48,16,e?3:1)}for(const r of s)a.beam([r.x*.49,0,r.z],[r.x,r.y/o-6,r.z],19,s0,31),a.tube(r.x,r.y/o-9,r.z,13,9,X0,10,sr),a.box(r.x,r.y/o-12,r.z,19,9,28,t?po:Ts);if(e)for(const r of xo){const f=r*(t?244:138),u=t?-182:251;a.box(f,t?79:47,u,t?85:56,t?29:8,t?59:34,X0),M0(a,t,f,t?94:51.4,u,t?73:48)}return a}function x2(t,e){const a=jl(t,e);return e&&M0(a,t,t?-2.87:-6.22,t?.36:.081,t?-1:2.93,1.58),a}function Pr(t,e,a){const o=new ae(18),s=(r,f,u,d,c=16)=>o.tube(0,r,0,f,u,d,c,sr);if(!a){s(-11,20,9,s0),s(-5,15,5,E1),s(0,9,6,fo);for(const r of xo)o.box(r*17,-7,0,7,16,17,r===1?X0:po);return M0(o,t,17,1.1,0,6.8),o}s(-93,107,36,s0,12),s(-74,82,22,E1),s(-40,51,68,s0),s(0,41,79,c1),s(52,47,23,X0),s(80,27,53,po),s(138,7,86,E1),s(182,5,6,c1);for(let r=0;r<6;r++){const f=Z*r/6;o.at(0,0,0,[0,f,0],()=>{if(o.hull([[19,16,-77,131],[49,14,-80,98],[78,9,-92,-9]],r%2?Ts:10104352),o.box(0,11,62,5,78,6,c1),r===0&&(o.box(0,-11,78,26,17,2,s0),M0(o,t,0,-11,79.15,22,[Math.PI/2,0,0])),e)for(let u=0;u<7;u++)o.box(0,-33+u*8,67,16,3,4,s0)}),s(57+r*9,47-r*2,3,r%3?X0:Fi)}return o}function v2(t){const e=new ae(1.7);for(const o of[-1,0,1]){const s=o*1.86,r=o?2.18:-4.78,f=o?.419:.336,u=f-2.28;e.beam([s*.83,-.43,r-.37],[s,u,r],.166,Ts,.166,8),e.beam([s*.78,-.53,r+.76],[s,u+.24,r],.114,X0,.114,6);for(const d of xo)e.tube(s+d*.15,u,r,f,.19,fo,16,[0,Math.PI/2,0]),e.tube(s+d*.15,u,r,f*.47,.212,X0,12,[0,Math.PI/2,0])}const a=e.mesh(new Pe,t).geometry;return a.setAttribute("access",new V1(new Uint8Array(a.attributes.position.count).fill(150),1,!0)),a}const b2={carrier:i2,frigate:m2,interceptor:x2,heavy:u2,special:h2,jet:d2,battery:(t,e)=>Pr(t,e,!1),node:(t,e)=>Pr(t,e,!0),mount:p2},fa=t=>["carrier","frigate","special","node"].includes(t);function*g2(){for(const[t,e]of Object.entries(b2))for(const a of["node","battery"].includes(t)?[1]:[0,1])for(const o of["mount","battery","node"].includes(t)?[!0]:[!1,!0])yield{type:t,side:a,fine:o,build:e}}function y2(t,e){const{type:a,side:o,fine:s,build:r}=t,f=r(o,s).mesh(new Pe,e).geometry;return a==="frigate"&&f.scale(1,Bn(o),1),f}function w2(t,e,a){const o=new ic(.53,1.14,224,10);o.rotateX(-Math.PI/2);const s=[];function r(){const m=new Me({transparent:!0,blending:Tt,side:Ct,depthWrite:!1,forceSinglePass:!0,uniforms:{age:{value:0},noise:{value:e}},vertexShader:`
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
      }`}),v=new We(o,m);return v.renderOrder=5,t.add(v),s.push(v),v}const f=new ae(.87);f.plate([[-.42,-.85],[.43,-.47],[.54,.08],[.13,.84],[-.37,.48]],-.07,.11,8026226),f.beam([-.31,.08,-.87],[-.18,.21,.88],.128,2369329,.22),f.coat(()=>f.beam([-.29,-.08,.14],[.57,-.21,.35],.28,12877888,.07),ke.foil);const u=new Io(f.mesh(new Pe,a).geometry,a,720);u.instanceMatrix.setUsage(C0),u.frustumCulled=!1,t.add(u);const d=ce(845),c=Array.from({length:139},()=>({dir:j(d(-1,1),d(-1,1),d(-1,1)).normalize().multiplyScalar(d(.21,1.25)),axis:j(d(-1,1),d(-1,1),d(-1,1)).normalize(),r:d(.31,1.17),aspect:d(.36,1.31)})),l=new ze,n=j(),i=new pe,h=j(),p=r();p.scale.setScalar(0),p.frustumCulled=!1;let b=!0;return function(v){u.count=0;let w=0;for(const k of v.waves)if(k.live&&k.p.distanceToSquared(v.pilot.p)<2e4**2){const z=s[w++]??r();z.visible=!0;const S=k.age/k.ttl;z.position.copy(k.p),z.quaternion.copy(k.q),z.rotateZ(.42),z.rotateX(.28),z.scale.setScalar(k.size*(.03+.95*Math.pow(S,.67))),z.material.uniforms.age.value=S}for(b&&!w&&(w=1),b||(p.frustumCulled=!0),b=!1;w<s.length;w++)s[w].visible=!1;for(const k of v.blasts){if(!k.live||k.kind||k.p.distanceToSquared(v.pilot.p)>M2(k.size)**2)continue;const z=k.age/k.ttl;for(let S=0;S<16&&u.count<720;S++){const T=c[(Math.floor(k.seed*17)+S)%c.length];n.copy(k.p).addScaledVector(T.dir,k.size*(.01+2.23*z)),i.setFromAxisAngle(T.axis,k.age*(T.r*4+1)+k.seed);const R=k.size*.047*T.r*(1-z*z);h.set(R*T.aspect,R,R*(1.65-T.aspect*.54)),u.setMatrixAt(u.count++,l.compose(n,i,h))}}u.visible=u.count>0,u.instanceMatrix.needsUpdate=u.visible}}const M2=t=>Math.min(12e3,1600+t*16),{smoothstep:Wo}=se,{min:k2}=Math,a1=81,us=192,Dr=8,qr=j(),Er=j(),Os=j(),z2={interceptor:[[7.51,-.32,4.13],[5.44,.05,2.92]],heavy:[[9.56,-.1,5.22],[7.02,.67,2.91]],jet:[[7.21,-.11,3.57],[6.71,-.12,5.19]],player:[[9.04,-.52,3.51]]},S2=1/60;class A2{constructor(){this.data=new Float32Array(a1*us*Dr),this.tracks=[],this.paths=new WeakMap,this.last=-1}deposit(e,a){let o=this.paths.get(e);if(e.death||e.waiting||e.launch||e.takeoff!=null){o&&(o.cut=!0);return}const s=e.p.y-so(e.p.x,e.p.z);if(s>24500||s<35){o&&(o.cut=!0);return}const r=e.velocity.length();if(!o){if(r<105||this.tracks.length>=us)return;o={row:this.tracks.length,source:e,previous:j(),last:j(),cut:!0,index:0,length:0,force:0,active:-1/0},this.paths.set(e,o),this.tracks.push(o)}const{row:f,previous:u,last:d}=o;(o.cut||d.distanceToSquared(e.p)>300**2)&&(o.cut=!1,o.length=0,o.force=0),Os.copy(e.velocity).normalize();const c=o.length?Os.distanceTo(u)*r*2:0;o.force+=.32*(Wo(c,.85,5.4)-o.force),u.copy(Os),o.length=k2(a1,o.length+1),o.t=a;const l=Wo(s,3200,8100)*(1-Wo(s,10800,17900)),n=Wo(r,840,2140)*(1-Wo(s,15600,24200)),i=.5+.31*Math.sin(.0051*e.p.x+.0012*e.p.z+s*.0031)+.19*Math.sin(.009*e.p.y-.004*e.p.x),p=(o.force*(.25+.37*i)*(1-Wo(r,400,1210))+l*.193*i*i+n*(.027+.041*i)+(e.type==="jet"?.092+.199*l:0))*Wo(r,108,201);p>.019&&(o.active=a);const[b,m,v]=z2[e.type][e.side];qr.set(0,m,v).applyQuaternion(e.q).add(e.p),Er.set(b,0,0).applyQuaternion(e.q),o.index=(o.index+1)%a1;const w=(a1*f+o.index)*Dr,k=this.data;qr.toArray(k,w),k[w+3]=p,Er.toArray(k,w+4),k[w+7]=n,d.copy(e.p)}sample(e){if(!(e.time-this.last<S2-1e-6)){this.last=e.time,this.deposit(e.pilot,e.time);for(const a of e.zone?.craft??e.craft)a.p.distanceToSquared(e.pilot.p)<7400**2&&this.deposit(a,e.time)}}}function T2(t,e){const a=new m1(null,2*a1,us,On,Wn),o=new ka,s=[],r=[];for(const l of[-1,1])for(let n=0;n<a1;n++){const i=s.length/3;s.push(-1,n,l,1,n,l),n>0&&r.push(i-2,i-1,i,i,i-1,i+1)}o.setIndex(r),o.setAttribute("position",new Te(s,3));const f=new No(new Float32Array(us*4),4).setUsage(lc);o.setAttribute("path",f);let u;const d=new Me({uniforms:{...e,historyMap:{value:a}},transparent:!0,depthWrite:!1,side:Ct,forceSinglePass:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform highp sampler2D historyMap;
      uniform vec3 solar;
      ${ws}
      attribute vec4 path;
      varying vec4 density;
      varying vec3 light;
      varying vec2 phase;
      const int count=${a1};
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
      }`}),c=new We(o,d);return c.renderOrder=2,c.visible=c.frustumCulled=!1,t.add(c),l=>{const n=l.wake;if(c.visible=!1,!n)return;let i=0;for(const h of n.tracks){const p=h.source;if(h.length<3||!(l.time-h.active<1.36)||p.p.distanceToSquared(l.pilot.p)>12300**2)continue;const b=l.time-h.t;f.setXYZW(i++,h.row,h.length,b,h.index)}i&&(o.instanceCount=i,f.clearUpdateRanges(),f.addUpdateRange(0,i*4),f.needsUpdate=!0,(u!==n.last||a.image.data!==n.data)&&(u=n.last,a.image.data=n.data,a.needsUpdate=!0),c.visible=!0)}}const uo=[[-6.15,.492,.389,.512],[-5.72,.716,.436,.851],[-5.19,.828,.491,1.277],[-4.63,.919,.531,1.703],[-4.2,.972,.571,1.949],[-3.88,.996,.591,2.067],[-3.46,1.018,.598,2.128],[-2.871,1.019,.625,2.141],[-2.341,.982,.648,2.049],[-1.849,.928,.671,1.862],[-1.26,.855,.674,1.545],[-.954,.749,.661,1.261]],Tn=uo.length-1,Rn=t=>uo[t+1][0]-uo[t][0],Ia=(t,e)=>(uo[t+1][e]-uo[t][e])/Rn(t);function jr(t,e){if(!t)return Ia(0,e);if(t===Tn)return Ia(Tn-1,e);const a=Ia(t-1,e),o=Ia(t,e);return a*o<=0?0:2*a*o/(a+o)}function R2(t){let e=0;for(;e<Tn-1&&t>uo[e+1][0];)e++;const a=(t-uo[e][0])/Rn(e);return uo[e].map((o,s)=>o+(uo[e+1][s]-o)*a*a*(3-2*a)+a*(1-a)*Rn(e)*((1-a)*jr(e,s)-a*jr(e+1,s)))}const Vr=se.smoothstep;function Yt(t,e,a=0){const[,o,s,r]=R2(t),f=Math.cos(e),u=Math.sin(e);return j((o+a)*f*Math.pow(1.012/(f*f+.012),.053),s+(r-s+a)*u*Math.pow(1.024/(u*u+.024),.101),t)}const b0=(t,e)=>Array.from({length:t+1},(a,o)=>e(o/t,o)),tt=1842461,f0=3289907,Dt=7103318,Ws=10985104,w1=8947323,W1=13223093;function C2(){return Gt(1024,256,t=>{t.fillStyle="#272624",t.fillRect(8,16,98,225),t.fillStyle="#ebe4cf",t.font="bold 59px Helvetica Neue, Arial",t.fillText("7",38,117),t.fillRect(33,146,48,9),t.fillRect(33,163,48,9),t.fillStyle="#262626",t.font="600 56px Helvetica Neue, Arial",t.fillText("CANOPY   RELEASE",136,68),t.font="500 37px Helvetica Neue, Arial",t.fillText("PUSH   TO   UNLOCK",139,138),t.fillText("LIFT   HANDLE   FULLY",139,184),t.fillRect(137,218,572,6),t.beginPath(),t.moveTo(750,86);for(const[a,o]of[[893,86],[893,34],[1010,125],[893,217],[893,168],[750,168]])t.lineTo(a,o);t.closePath(),t.fill();const e=ce(147);for(let a=0;a<1470;a++)t.clearRect(e(0,1024),e(0,242),e(1,8),e(1,4))})}function P2(t,e){const a=new Pe,o=new ae(4.8),s=new ae(2.3),r=new ae;t.add(a);const f=b0(66,p=>b0(64,b=>Yt(-6.15+p*5.196,b*Math.PI)));s.surface(f,16777215,!1,!1);const u=(p,b,m)=>{const v=(w,k,z,S)=>o.beam(p.clone().addScaledVector(b,w).toArray(),p.clone().addScaledVector(b,k).toArray(),z,S,z,8);v(-.005,.0012,m,f0),v(.0011,.003,m*.76,w1)};function d(p,b,m,v,w){const k=[-.013,.007,.012,.009,.014,m*.86,m,m,m*.81,.013,.009,.011,.006,-.014],z=[-1,-.985,-.928,-.839,-.8,-.715,-.64,.64,.715,.8,.84,.937,.987,1],S=[f0,tt,Dt,tt,w1,v,v,v,Ws,tt,Dt,tt,f0],T=z.map((R,M)=>b0(60,x=>{const y=x*Math.PI;return Yt(p(y)+R*b,y,k[M])}));if(o.surface(T,R=>S[R],!1,!1,.975),w)for(let R=7;R<=53;R+=2){const M=R*Math.PI/60;for(const x of[-1,1]){const y=p(M)+x*b*.477,g=Yt(y,M,m),A=g.clone().sub(Yt(y,M,0)).normalize();u(g,A,.0092)}}}d(p=>-3.791-.121*Math.sin(p),.087,.029,3289910,!0),d(p=>-2.453+.21*Math.sin(p),.115,.047,7697258,!0),d(()=>-6.096,.052,.019,f0,!1),d(()=>-1.02,.06,.026,f0,!1);const c=b0(18,(p,b)=>b0(48,m=>{const v=m*Math.PI,w=-2.404+.21*Math.sin(v);return Yt(se.lerp(w,-.989,p),v,b===12?.018:.025)}));o.surface(c,(p,b)=>p===11?f0:p===12?w1:b<9||b>38?Dt:b===9||b===38?f0:W1,!1,!1);const l=b0(40,p=>{const b=(1-p)*Math.PI;return Yt(-2.453+.21*Math.sin(b),b,-.045)});o.surface([l,l.map(p=>p.clone().add(j(0,0,.065)))],f0,!1,!1);const n=[.046,.008,-.029,-.066].map((p,b)=>b0(46,m=>{const v=(1-m)*Math.PI;return Yt(-2.453+.21*Math.sin(v)-[.087,.102,.082,.054][b],v,p)}));o.surface(n,p=>[Dt,tt,f0][p],!1,!1,.965),o.face(l.map(p=>p.clone().add(j(0,0,.061))),3618868);for(const[p,b,m]of[[-.036,.037,f0],[-.078,.014,Dt],[-.095,.007,tt]])o.hose(b0(27,v=>{const w=v*Math.PI;return Yt(-2.474+.197*Math.sin(w),w,p).toArray()}),b,m,10,42);for(const p of[-1,1]){o.at(.331*p,1.925,-2.309,[.193,0,-.438*p],()=>{o.barrel(0,0,[[-.091,.037],[-.08,.047],[-.031,.049],[-.021,.066],[.081,.075]],x=>x===0?Dt:x===2?tt:w1,14,!0);for(const x of[-.054,.054])o.tube(x,0,-.024,.007,.014,Ws,8)});const b=b0(12,x=>[p*(.49+.13*x),1.789-.111*x,-2.41+.141*x]);o.hose(b,.016,f0,8,14);for(let x=0;x<4;x++){const[y,g,A]=b[1+x*3];o.tube(y,g,A-.01,.011,.015,x===1?Dt:w1,10)}const m=x=>p>0?x:Math.PI-x,v=x=>.252+.039*Vr(x,-5.95,-4.08)+.083*Vr(x,-3.65,-2.18),w=(x,y,g)=>Yt(x,m(v(x)+y),g),k=[[-.455,-.038],[-.377,.034],[-.23,.079],[-.13,.083],[-.082,.079],[-.078,.076],[-.073,.083],[-.031,.078],[.004,.063],[.018,.038],[.025,.032],[.028,.021],[.04,.018],[.047,.008],[.049,-.014]],z=[Dt,Ws,W1,W1,f0,f0,W1,W1,w1,f0,Dt,tt,f0,tt],S=b0(62,x=>{const y=-6.087+x*5.088,g=k.map(([A,C])=>w(y,A,C));return p>0?g:g.reverse()});o.surface(S,(x,y)=>z[p>0?y:z.length-1-y],!1,!1,.982);for(let x=0;x<48;x++){const y=-5.657+x*.09,g=w(y,-.043,.081),A=j(p,.285,0).normalize();u(g,A,.0074)}const T=(x,y,g,A,C,D)=>{const E=b0(6,U=>{const L=x+(y-x)*U,V=b0(3,N=>w(L,g+(A-g)*N,C));return p>0?V:V.reverse()});o.surface(E,D,!1,!1)};T(-2.991,-2.763,-.182,-.098,.085,f0),T(-2.98,-2.774,-.176,-.104,.087,Dt),T(-2.95,-2.787,-.163,-.117,.091,tt),T(-2.942,-2.812,-.15,-.123,.095,13208630);const R=p<0?-3.508:-2.74,M=b0(12,x=>b0(5,y=>w(R+x*.49,-.181+.081*(p>0?y:1-y),.087)));r.surface(M,16777215,!1,!1,.9,(x,y)=>[p<0?x/12:1-x/12,p<0?1-y/5:y/5])}const i=b0(29,p=>b0(38,b=>{const m=1-2*b,v=1-m*m,w=-5.978+1.741*p+.097*(1-v)*p,k=.494+.247*p,z=.466+.605*p+p*v*.094-(1-v)*(.031+.206*p),S=.011*Math.sin(17*b+3*p)*Math.sin(38*b-7*p)+.008*Math.sin(61*b+1.73*p);return j(k*m,z+Math.sin(Math.PI*p)*(S-.053),w)}));o.surface(i,(p,b)=>p===3||b===5||b===32?4671040:2566185,!1,!1);for(let p of[6,31,19])o.hose(i.map(b=>b[p].toArray()),.009,tt,6,29);for(const p of[-1,1])o.at(.39*p,.866,-4.759,[-.304,.115*p,-.146*p],()=>{o.box(0,0,0,.219,.031,.319,f0),o.box(0,.019,0,.188,.011,.296,tt);for(let b=0;b<11;b++)o.box(0,.026,-.125+b*.025,.17,.007,.009,6710627,[-.259,0,0])});o.mesh(a,e.rubber),r.mesh(a,e.label(C2(),!0),!1);const h=s.mesh(a,e.glass,!1);return h.renderOrder=80,{canopy:a,windshield:h}}function D2(t,e){const a=[],o=[],s=[],r=[],f=[],u=[],d=j(0,0,1);function c(p,b,m,v,w,k,z,S,T){const R=j(v,w,k).normalize(),M=new pe().setFromUnitVectors(d,R);t.at(p,b,m,M,()=>{t.barrel(0,0,[[-.19,.113],[-.071,.151],[-.022,.14],[.006,.116],[.006,.084],[-.041,.073]],y=>[8881012,5592150,10457974,3223858,1119516][y],14),t.tube(0,0,-.04,.078,.009,1513241,12)});const x=a.length/3;for(const[y,g]of[[-1,0],[1,0],[1,1],[-1,1]])a.push(p,b,m),o.push(...R.toArray()),s.push(y,g),f.push(0);r.push(x,x+1,x+2,x,x+2,x+3),u.push({kind:z,s:S,lever:T})}for(const p of[-1,1])c(8.87*p,-.293,2.77,.15*p,1,0,"lift",1,p),c(8.87*p,-.931,2.77,.15*p,-1,0,"lift",-1,p),c(9.181*p,-.562,3.197,p,0,.066,"yaw",p,1),c(p*1.323,.325,-5.96,p,.14,-.28,"yaw",p,-1),c(p*.576,.341,-6.381,0,1,-.043,"pitch",1,-1),c(p*.576,-.518,-6.381,0,-1,-.043,"pitch",-1,-1),c(p*3.458,.798,2.02,0,1,0,"pitch",1,1),c(p*3.458,-.658,2.02,0,-1,0,"pitch",-1,1),c(p*2.216,.824,-3.935,p*.53,.27,-1,"retro",p,0);const l=new P0,n=new Te(f,1).setUsage(C0);l.setAttribute("position",new Te(a,3)),l.setAttribute("axis",new Te(o,3)),l.setAttribute("uv",new Te(s,2)),l.setAttribute("force",n),l.setIndex(r);const i=new Me({transparent:!0,depthWrite:!1,blending:Tt,side:Ct,vertexShader:`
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
    }`}),h=new We(l,i);return h.frustumCulled=!1,e.add(h),(p,b)=>{let m=!1;const v=p.angular,w=p.vector;for(let k=0;k<u.length;k++){const{kind:z,s:S,lever:T}=u[k],R=z==="lift"?-S*(w.y+v.z*T):z==="pitch"?-S*(w.y-v.x*T):z==="yaw"?-S*(w.x+v.y*T):w.z*2.3,M=se.clamp(R-.041,0,1)*(.911+.086*Math.sin(61*b+k));M>.001&&(m=!0),n.array.fill(M,k*4,k*4+4)}h.visible=m,m&&(n.needsUpdate=!0)}}const h0=15065039,m0=11183774,Ce=2632497,p0=1119516,we=6382955,w0=11184284,ro=11940887,Lr=14701092,s1=15114310,q2=10844232;function E2(t){return Gt(512,256,e=>{e.fillStyle="white",e.font="900 232px Helvetica Neue, Arial, sans-serif",e.fillText(t,5,209,370);for(let o=0;o<3;o++)e.fillRect(342+o*32,55,13,153);e.clearRect(0,112,470,9);const a=ce(6);for(let o=0;o<1600;o++)e.clearRect(a(0,512),a(0,240),a(1,5),a(1,4))})}const Cn=t=>-4.77+.963*(t-1.901)+.069*Math.pow(t-5.5,2),Ui=t=>2.675+.143*t+.38*Math.sin((t-1)*.58),j2=t=>-.096*(t-3)+.088*Math.max(0,t-7.2)**2;function T1(t,e,a=1){const o=se.clamp((e-Cn(t))/(Ui(t)-Cn(t)),0,1),s=1.07-.072*t,r=(.026+1.56*Math.sqrt(o)*(1-o)+o*.052)*s;return j2(t)+.15*s*Math.sin(o*Math.PI)+r*a*.61-.213*s}function V2(t,e,a,o,s,r,f){const u=ce(417+t),d=(k,z,S=0)=>{const T=n(k,z);return[t*k,T+S,z]},c=Cn,l=Ui,n=T1,i=[0,.012,.055,.144,.3,.56,.76,.933,1],h=[1.356,1.99,2.79,3.18,3.76,4.3,4.95,5.112,5.26,5.98,6.44,6.51,6.7,7.22,7.89,8.31,8.82,9.015],p=[Ce,m0,h0,h0,h0,h0,m0,h0,ro,ro,h0,Lr,h0,h0,h0,m0,Ce],b=h.map(k=>{const z=(M,x)=>{const y=se.lerp(c(k),l(k),M);return j(t*k,n(k,y,x),y)},S=i.map(M=>z(M,1)),T=i.slice().reverse().map(M=>z(M,-1)),R=S.concat(T);return t>0?R:R.reverse()});e.surface(b,(k,z)=>{if(z<0||z===8||z===17)return p0;const S=Math.min(z,16-z);return S===0?Ce:S===1?k%5===0?s1:we:S===7&&k%3===0?we:p[k]});const m=[3.61,4.55,5.23,6.51,7.71,8.68];for(let k=0;k<m.length-1;k++){const z=m[k]+.021,S=m[k+1]-.023,T=[z,z+.046,S-.068,S].map((x,y)=>{const g=l(x)+.038,A=n(x,g)-.046,C=.958-.071*(x-4)+(k===2?.26:0)+(y===3?-.12:0),D=[[0,.049],[.099,.117],[.28,.09],[.87,-.024],[1,-.066],[1,-.114],[.26,-.108],[0,-.031]];return(t<0?D.reverse():D).map(([E,U])=>j(t*x,A+U-.077*E,g+E*C))});e.surface(T,(x,y)=>y===4||y===-1?p0:x===1?k===2?ro:k===4?we:m0:Ce);const R=z+.081,M=l(R);a.beam(d(R,M-.74,.062),d(R,M+.53,-.038),.127,p0,.086),a.beam(d(R,M-.54,.111),d(R,M+.193,.014),.088,w0,.07,8),a.beam(d(R,M-.48,.112),d(R,M-.12,.059),.121,we,.08,8);for(let x=0;x<6;x++){const y=S-.15-.058*x;a.beam(d(y,l(y)-.213,.028),d(y,l(y)-.074,.024),.035,x===0?w0:p0,.027)}}for(let k=3;k<h.length-1;k++){const z=h[k],S=c(z);for(const x of[.064,.32,.778]){const y=se.lerp(S,l(z),x);a.beam(d(z,y-.066,.02),d(z,y+.029,.024),.039,p0,.02)}if(h[k+1]-z<.21)continue;const T=h[k+1]-.01,R=x=>d(x,c(x)+.026*(l(x)-c(x)),.012);a.beam(R(z+.011),R(T),.067,k===9?Lr:w0,.037);const M=R(z+.112);a.tube(M[0],M[1]+.021,M[2]+.012,.029,.032,p0,6,[Math.PI/2,0,0])}for(let k=0;k<2;k++){const z=3.815+k*.649,S=-.431+.45*k,T=n(z,S);Y0(a,e)(t*z,T,S,[.052,0,-t*.135],()=>{e.fair([[-1.21,.07,-.22,.017],[-.792,.282,-.184,.107],[.77,.28,-.178,.088],[1.25,.105,-.22,-.017]],p0,.55,12,1);for(let R=0;R<13;R++)a.box(0,.129-R*.003,-.645+.107*R,.477,.046,.054,R%4?we:m0,[.51,0,0]);for(const R of[-1,1])a.tube(R*.245,.079,0,.031,1.47,k===0?we:w0,7)})}for(let k=0;k<3;k++){const z=4.87+k*.08,S=Array.from({length:7},(T,R)=>d(z,-.68+R*.61,.033));a.hose(S,k===1?.027:.034,k===1?s1:we,6,7)}for(let k=0;k<24;k++){const z=u(3.56,8.4),S=se.lerp(c(z),l(z),u(.19,.87));a.beam(d(z,S,.009),d(z,S+u(.061,.27),.012),u(.012,.067),u()>.51?Ce:m0,.013)}const v=8.85*t,w=n(8.85,2.67)-.086;e.fair([[-.091,.046,w-.111,w+.034,0,v-t*.16],[1.86,.219,w-.275,w+.193,0,v-t*.053],[2.735,.328,w-.312,w+.321,0,v],[3.541,.32,w-.252,w+.302,0,v],[4.286,.189,w-.078,w+.22,0,v],[4.494,.126,w-.04,w+.167,0,v]],(k,z)=>k===0?m0:k===2&&z===2?ro:k===3?Ce:we,.86,20),a.tube(v-t*.141,w-.037,.422,.062,2.693,Ce),a.tube(v-t*.141,w-.037,-.931,.079,.279,w0),a.tube(v-t*.141,w-.037,-1.52,.029,1.19,we,8);for(let k=0;k<4;k++)a.tube(v,w+.065,4.018+k*.116,.224-k*.022,.074,p0,12);if(o.tube(v,w+.065,4.503,.066,.027,ne(t<0?16723211:4781505,5),12),o.box(v+t*.306,w+.08,3.063,.047,.044,.293,ne(t<0?16724231:5828294,3)),t>0){const k=new ae,z=6.798,S=1.46;for(let T=0;T<8;T++)for(let R=0;R<5;R++){const M=[[R/5,T/8],[(R+1)/5,T/8],[(R+1)/5,(T+1)/8],[R/5,(T+1)/8]];k.face(M.map(([x,y])=>j(...d(z+S*x,2.883-y*.767,.018))),p0,M)}k.mesh(s,r.label(f,!0),!1)}else for(let k=0;k<3;k++){const z=7.08+.294*k;for(let S=0;S<7;S++)a.beam(d(z+.042*S,1.99+.12*S,.012),d(z+.042*S+.042,2.115+.12*S,.012),.146,p0,.014)}e.fair([[-2.15,.079,-.03,.23,0,3.11*t],[-.139,.35,-.089,.69,0,3.25*t],[1.687,.385,-.194,.795,0,3.448*t],[3.752,.202,-.211,.57,0,3.69*t],[4.439,.078,-.178,.069,0,3.819*t]],(k,z)=>z===2?m0:z===4?we:h0,.78,16),Y0(e,a,o)(3.411*t,.358,1.267,[0,0,-t*.578],()=>{const k=[[-.139,-1.406,3.93,.164],[.48,-.884,3.52,.151],[1.461,.378,2.712,.114],[1.558,.509,2.614,.109],[2.18,1.291,2.11,.081],[2.596,1.897,1.643,.074],[2.737,2.161,1.314,.061],[2.773,2.229,1.24,.049]],z=k.map(([S,T,R,M])=>[[0,0],[-.77,.036],[-1,.245],[-.871,.74],[-.16,1],[.16,1],[.871,.74],[1,.245],[.77,.036]].map(([x,y])=>j(x*M,S,T+y*R)));e.surface(z,(S,T)=>T===4||T===0||T===8?Ce:T===3||T===5?we:[we,h0,Ce,ro,h0,m0,p0][S]);for(let S=0;S<k.length-1;S++)for(const T of[-1,1]){const R=([M,x,y,g])=>[T*g*.86,M,x+y*.731];a.beam(R(k[S]),R(k[S+1]),.029,Ce)}a.tube(0,2.762,2.937,.055,1.28,we,8),o.tube(0,2.762,3.598,.047,.062,ne(16731931,5),8)})}function L2(t,e,a,o){const s=Y0(e,a,o);s(2.12*t,.322,0,[0,0,0],()=>{a.barrel(0,0,[[-5.75,.126],[-3.7,.64],[-2.53,.798],[1.84,.937],[3.97,.932]],Ce,24),e.fair([[-6.61,.072,.01,.234,.27,-t*.75],[-4.07,.57,-.412,.618,.42,-t*.31],[-2.66,.821,-.622,.856,.32,-t*.103],[-1.8,.82,-.637,.91,.27,0]],(r,f)=>f===2?h0:f===4||f===0?ro:m0),a.barrel(0,0,[[-2.19,.86],[-1.67,.986],[.09,1.021]],(r,f)=>f%4===1?we:Ce,24);for(let r=0;r<12;r++){const f=r*Z/12;s(0,0,0,[0,0,f],()=>{a.tube(0,.981,-.907,.071,1.66,r%3?w0:we,8),a.box(.17,.968,-.773,.083,.083,1.4,we)})}for(let r=0;r<6;r++)a.barrel(0,0,[[-1.69+r*.292,1.044],[-1.631+r*.292,1.044]],r%2?we:Ce,24,!1);e.barrel(0,0,[[-.03,1.025],[.168,1.122],[.643,1.122],[.666,1.111],[.92,1.11],[.94,1.09],[2.254,1.08],[2.39,.987]],(r,f)=>r===1||r===3?ro:r<0||f<0?Ce:f%6===0?m0:h0,24);for(let r=0;r<8;r++)s(0,0,0,[0,0,Z*r/8],()=>{a.box(0,1.087,1.522,.067,.043,1.43,we),a.box(.166,1.054,1.986,.11,.078,.4,p0)});a.barrel(0,0,[[2.39,1],[2.48,1.095],[2.66,1.091],[2.752,.94],[3.29,.91],[3.66,.938],[3.81,1.053],[4.052,1.087],[4.174,1.046],[4.22,.918],[4.189,.799]],(r,f)=>[w0,we,Ce,p0,Ce,we,f%4?we:m0,w0,we,p0][r],32);for(let r=0;r<20;r++)s(0,0,0,[0,0,Z*r/20],()=>{a.box(0,.971,3.219,.143,.147,1.173,r%3?Ce:m0,[0,0,-.1]),a.tube(.073,1.023,3.213,.036,1.103,r%4?w0:s1,7),a.box(.043,1.051,3.913,.167,.088,.34,r%4?we:h0),a.box(-.039,1.084,2.556,.087,.067,.142,w0),r%3===0&&a.hose([[-.02,1.05,2.611],[-.12,1.09,2.825],[-.17,1.025,3.371],[-.067,1.112,3.71],[0,1.056,3.87]],.039,r%2?9723951:we,6,8),r%2===0&&o.box(.181,.946,3.521,.029,.034,.232,ne(16746300,2.31))});for(let r=0;r<3;r++)a.tube(0,0,2.934+r*.249,.973,.043,r===2?w0:we,28)})}function F2(t,e,a){const o=new Pe;o.position.set(2.12*a,.322,4.026),t.add(o);const s=new ae(2.89),r=new ae;s.barrel(0,0,[[-.13,.922],[.441,.948],[1.083,.804],[1.108,.739],[.746,.625]],Ce,40);for(let f=0;f<20;f++){const u=f*Z/20;s.at(0,0,0,[0,0,u],()=>{const d=[[0,.987,.147],[.269,1.052,.161],[.582,.963,.144],[1.018,.861,.119],[1.14,.814,.09]].map(([c,l,n])=>[j(n,l-.054,c),j(n-.014,l,c),j(0,l+.026,c),j(-n+.014,l,c),j(-n,l-.054,c),j(-n,l-.114,c),j(n,l-.114,c)]);s.skin(d,(c,l)=>l===1||l===2?c===3?9995113:f%4?5066838:7763577:l===-1?w0:Ce),s.box(.083,.995,.283,.055,.097,.172,w0),s.beam([-.02,1.035,.28],[-.02,.913,.918],.041,f%3?we:12948830,.04,6)})}return ss(r,0,0,1.105,.756,.676,!0),s.mesh(o,e.bell),r.mesh(o,e.arc,!1),o}function I2(t,e,a,o,s,r){const f=Gt(128,128,d=>{const c=d.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,"white"),c.addColorStop(.24,"#ffffff90"),c.addColorStop(.52,"#ffffff24"),c.addColorStop(1,"#ffffff00"),d.fillStyle=c,d.fillRect(0,0,128,128)}),u=new cc(new fc({map:f,color:r,blending:Tt,depthWrite:!1}));return u.position.set(e,a,o),u.scale.set(s,s,1),t.add(u),u}function U2(t,e){const a=new ae(6.4),o=new ae(4.3),s=new ae,r=E2("07");a.fair([[-10.22,.18,-.29,-.083,.22],[-8.74,.54,-.398,.184],[-6.12,.986,-.586,.423],[-3.6,1.26,-.77,.628],[-1.63,1.366,-.872,.776],[1.19,1.34,-.957,.785],[3.396,1.24,-.767,.526],[4.67,.941,-.542,.305],[4.91,.74,-.41,.2]],(n,i)=>(n===2||n===3)&&i===2?null:n===0?Ce:i===4||i===0?ro:i===2?h0:i===6?we:m0),a.box(0,.118,-3.73,1.83,.176,4.67,p0);for(const n of[-1,1])a.fair([[-6.132,.067,.187,.449,0,n*.541],[-4.711,.185,.222,.61,0,n*.693],[-3.517,.223,.224,.662,0,n*.805],[-1.614,.298,.24,.782,0,n*.814]],m0,.62,12);a.box(0,.449,-1.755,1.656,.577,.287,Ce),a.fair([[-2.13,.829,.36,1.21],[-.36,.846,.532,1.314],[.76,.72,.511,1.01],[2.52,.588,.34,.844],[4.04,.476,.247,.53]],(n,i)=>i===2?h0:i%2?m0:Ce),a.fair([[-9.31,.074,.067,.083],[-6.09,.162,.415,.488],[-5.5,.18,.453,.541]],ro);for(let n=0;n<14;n++){const i=n/14;o.box(0,1.063-.242*i,1.012+1.81*i,.73-.14*i,.058,.093,n%4?Ce:we,[.31,0,0])}const f=[],u=[];for(const n of[-1,1]){V2(n,a,o,s,t,e,r),L2(n,a,o,s);const i=F2(t,e,n);u.push(i),f.push(I2(i,0,0,1.2,3.55,4954349));for(let h=0;h<7;h++){const p=2.69+h*.209,b=.826-(p-2.69)*.19;o.box(.512*n,b,p,.173,.066,.097,h%3===1?w0:Ce,[.19,0,0]),o.box(.376*n,b+.018,p,.021,.059,.202,we,[.19,0,0])}for(let h=0;h<4;h++){const p=(.664+.079*h)*n;o.beam([p,1.019,-1.32],[p,.843,2.93],.043,h===2?s1:Ce,.052,7),o.beam([p,.843,2.93],[p,.337,4.01],.043,h===2?s1:we,.052,7)}o.box(.414*n,-.14,4.731,.744,.453,.6,p0);for(let h=0;h<4;h++)s.box((.194+h*.147)*n,-.131,5.04,.078,.144,.024,ne(16761982,h===0?1.7:.52));for(let h=0;h<3;h++){const p=.82+h*.127;o.tube(p*n,.907-h*.083,1.522,.063,3.929,h===1?s1:we,8);for(let b=0;b<5;b++)o.tube(p*n,.907-h*.083,.133+b*.687,.089,.153,Ce,8)}o.tube(.954*n,.412,-5.05,.091,2.81,we),o.tube(.954*n,.412,-6.73,.054,1.5,Ce,8);for(let h=0;h<3;h++)o.box(n*.938,.52,-5.67+h*.22,.216,.12,.095,w0)}for(const n of[-1,1]){const i=n===1?0:.149;for(let h=0;h<(n===1?3:2);h++){const p=.029*h;o.hose([[n*.814,.756+p,-.026],[n*1.038,.944+p,.602],[n*1.072,1.046+p,1.161+i],[n*1.199,.901+p,1.981],[n*.946,.802+p,2.813],[n*.684,.678+p,3.274],[n*.516,.504+p,3.94]],.027,h===0?q2:h===1?Ce:we,6,15)}for(const h of[1.12,1.82,2.88,3.07])o.box(n*(h>2?.834:1.054),h>2?.86:1.04,h,.198,.08,.05,m0,[.17,0,n*.17]);for(let h=0;h<4;h++){const p=1.16+h*.235,b=n*(2.21+h*.023);o.box(b,1.422-.009*h,p,.094,.037,.151,h===2?s1:p0,[0,0,-.11*n]),o.box(b,1.443-.009*h,p+.045,.06,.013,.036,w0)}}const{canopy:d,windshield:c}=P2(t,e),l=D2(o,t);return a.mesh(t,e.enamel),o.mesh(t,e.iron),s.mesh(t,e.lights,!1),{canopy:d,windshield:c,jets:f,outlets:u,verniers:l}}const _2=j();function N2(t){const e=t.getAttribute("position"),a=t.index.array,o=Array.from({length:9},()=>({bounds:new gi,indices:[]})),s=j();for(let r=0;r<a.length;r+=3){const f=a[r],u=a[r+1],d=a[r+2],c=e.getZ(f),l=e.getZ(u),n=e.getZ(d),h=Math.max(c,l,n)-Math.min(c,l,n)>530?8:Math.max(0,Math.min(7,Math.floor(((c+l+n)/3+2620)/655))),{bounds:p,indices:b}=o[h];b.push(f,u,d),p.expandByPoint(s.fromBufferAttribute(e,f)),p.expandByPoint(s.fromBufferAttribute(e,u)),p.expandByPoint(s.fromBufferAttribute(e,d))}return o.filter(r=>r.indices.length).map(({bounds:r,indices:f})=>{const u=new P0;for(const d of Object.keys(t.attributes))u.setAttribute(d,t.attributes[d]);return u.setIndex(f),u.boundingBox=r,u.boundingSphere=r.getBoundingSphere(new Ms),u})}function B2(t,e){const a=t.attributes.position,o=t.index.array,s=[],r=new Ie,f=new Ie,u=new Ie;for(let c=0;c<o.length;c+=3)r.fromBufferAttribute(a,o[c]),f.fromBufferAttribute(a,o[c+1]).sub(r),u.fromBufferAttribute(a,o[c+2]).sub(r),f.cross(u).lengthSq()>e*e*4&&s.push(o[c],o[c+1],o[c+2]);const d=new P0;for(const c of Object.keys(t.attributes))d.setAttribute(c,t.attributes[c]);return d.setIndex(s),d}function $2(t){const e=new DataView(t),a=new Hn,o={};let s=0;for(const r of g2()){const{type:f,side:u,fine:d}=r,c=y2(r,a),l=e.getUint32(s,!0);if(l!==c.attributes.position.count)throw Error("Rebake defense lighting for "+f);s+=4,c.setAttribute("access",new V1(new Uint8Array(t,s,l),1,!0)),s+=l,fa(f)&&(c.setAttribute("returnLight",new V1(new Uint8Array(t,s,l*3),3,!0)),s+=3*l);const n=o[f+u]??={type:f,side:u};n[d?"near":"far"]=c,d&&fa(f)&&(n.shell=Ll(c))}return o}function O2(t,e,a,o,s,r,f,u,d){const c=Array.from({length:6},()=>new x1),l=Math.min(o.shadowSize,2048),n=new Map,i=mn(l,3270,13900,s),h={...a.shared,altitude:d.altitude,planetUp:d.planetUp,bursts:{value:c},silhouette:{value:i.map},fleetLight:{value:new ze},pitch:{value:1/l},shadowPixel:{value:2.91}},p=Fl(e,s,t,f,h),b=Ca(h,!0),m=Ca(h),v=Ca(h,!1,!0),w=new Pe;t.add(w);const k=new ae(5);for(const W of[-1,1])M0(k,0,W*4.45,0,1.41,1.21);for(let W=0;W<k.p.length;W+=3){const G=Math.abs(k.p[W]),J=k.p[W+2];k.p[W+1]+=T1(G,J)+.032,_2.set(-(T1(G+.01,J)-T1(G-.01,J))*50*Math.sign(k.p[W]),1,-(T1(G,J+.01)-T1(G,J-.01))*50).normalize().toArray(k.n,W)}const z=k.mesh(u,m,!1),S=new Io(v2(m),m,6);S.frustumCulled=!1,S.instanceMatrix.setUsage(C0),w.add(S);const T=[S],R={},M={};for(const[W,G]of Object.entries(r)){const J={carrier:386,frigate:80,interceptor:.83,heavy:.83,jet:.83}[G.type];if(!J)continue;const ee=B2(G.far,J),re=new Io(ee,fa(G.type)?b:m,fa(G.type)?48:1536);re.frustumCulled=!1,re.instanceMatrix.setUsage(C0),M[W]=re,T.push(re),w.add(re)}let x=0;for(const[W,G]of Object.entries(r)){if(fa(G.type))continue;const J=[],ee=["mount","battery"].includes(G.type);for(const re of ee?[!0]:[!1,!0]){const _=re?G.near:G.far,H=new Io(_,ee||!re?m:v,512);re&&!ee&&(p.add(H),H.userData.tile=x++),H.instanceMatrix.setUsage(C0),H.frustumCulled=!1,w.add(H),J.push(H),T.push(H)}R[W]=J}const y=[];for(let W=0;W<12;W++)for(const G of[-1,1])if(Ei(G,W))for(const J of[-1,1])y.push(new ze().makeRotationY(G*1.41).setPosition(G*111,-9.35,qi(W)+J*12));const g=new ze,A=[],C=new ze,D=j(1,1,1),E=j(),U=j(),L=Il(),V=Ul(t,a.noise.value,[],d.cumulus,e),N=w2(t,a.noise.value,m),B=T2(t,d),P=[];function F(W){const G=W.type+W.side,J=r[G];let ee=b;if(W.giant||W.type==="special"&&!W.convoy){const te=G+":"+W.q.toArray().join(",");let oe=n.get(te);if(!oe){const t0=W.type==="carrier"?2750:W.type==="frigate"?713:W.radius,Xe=Math.min(l,W.type==="carrier"?2048:W.type==="frigate"?1536:1024),D0=mn(Xe,t0,5*t0,s),je=new We(J.near,b);je.castShadow=!0;const _e=new Pe;_e.add(je),D0.draw(e,_e,j(),f.clone().applyQuaternion(W.inv)),oe={map:D0,res:Xe,width:t0},n.set(te,oe)}const{map:be,res:xe,width:Ue}=oe;ee=Ca({...h,silhouette:{value:be.map},fleetLight:{value:new ze},formationDepth:h.silhouette,formationLight:h.fleetLight,formationPitch:h.pitch,pitch:{value:1/xe},shadowPixel:{value:1.87*Ue/xe}},!0),W.type==="carrier"&&(ee.defines.CARRIER_BAY=1),ee.defines.FORMATION=1,ee.userData.shadow=be.matrix}const re=new Pe,_=new Pe,H=W.type==="carrier"?J.sections??=N2(J.near):[J.near];for(const te of H){const oe=new We(te,ee);oe.castShadow=!0,_.add(oe)}const X=new We(J.far??J.near,ee);X.castShadow=!0,re.add(_,X),w.add(re),P.push({m:re,a:W,fine:_,coarse:X,material:ee})}function q(){for(const{m:W,material:G}of P)w.remove(W),G!==b&&G.dispose();P.length=0}const I=new Pe,$=[];function O(W){let G=0;for(const{a:J,coarse:ee}of P){if(J.death||W.distanceToSquared(J.p)>(J.radius+5310)**2)continue;let re=$[G++];re||(re=new We(ee.geometry,b),$.push(re),re.castShadow=!0,I.add(re)),re.geometry=ee.geometry,re.position.copy(J.p),re.quaternion.copy(J.q),re.visible=!0}for(;G<$.length;G++)$[G].visible=!1;i.draw(e,I,W,f)}const K=j(1e5,0,0);let Y=-1;function Q(W,G){z.visible=!0;const J=W.pilot.p;for(;P.length<W.vessels.length;)F(W.vessels[P.length]);L.set(G,t);for(const _ of T)_.count=0;const ee=Math.max(1,G.projectionMatrix.elements[5]*.44);for(const{m:_,a:H,fine:X,coarse:te,material:oe}of P){const be=J.distanceTo(H.p);if(_.visible=(!H.death||H.breaking)&&be<(H.giant?79e3:24e3),H.giant&&_.visible&&be>(H.type==="carrier"?15400:9100)*ee){_.visible=!1;const Ue=M[H.type+H.side];L.visible(H.p,H.radius)&&Ue.setMatrixAt(Ue.count++,C.compose(H.p,H.q,D))}if(!_.visible)continue;const xe=H.type==="carrier"?4050:H.type==="frigate"?2200:1550;if(X.visible=be<xe,te.visible=!X.visible,_.position.copy(H.p),_.quaternion.copy(H.q),_.updateWorldMatrix(!0,!1),X.visible&&H.type==="carrier"&&be<3200){const Ue=R["interceptor"+H.side][0];for(const t0 of y)g.multiplyMatrices(_.matrix,t0),U.setFromMatrixPosition(g),J.distanceToSquared(U)<620**2&&L.visible(U,14)&&Ue.setMatrixAt(Ue.count++,g)}oe.userData.shadow&&oe.uniforms.fleetLight.value.copy(_.matrixWorld).invert().premultiply(oe.userData.shadow)}(Math.abs(W.time-Y)>.23||K.distanceToSquared(J)>365**2)&&(Y=W.time,O(K.copy(J))),h.fleetLight.value.copy(t.matrixWorld).invert().premultiply(i.matrix),p.begin();const re=Math.min(542,148*G.projectionMatrix.elements[5])**2;for(const _ of W.units){if(_===W.pilot||!ie(_)||!_.airborne&&_.type!=="battery")continue;const H=J.distanceToSquared(_.p);if(H>12500**2||!L.visible(_.p,_.radius+3))continue;if(_.airborne&&H>(1790*ee)**2){const oe=M[_.type+_.side];oe.setMatrixAt(oe.count++,C.compose(_.p,_.q,D));continue}const X=!!_.airborne&&H<re,te=R[_.type+_.side][Number(X)];if(X&&p.assign(_,te.count,te.userData.tile),te.setMatrixAt(te.count++,C.compose(_.p,_.q,D)),_.takeoff!=null&&H<1510**2){const oe=1-se.smoothstep(W.time-_.takeoff,6.63,8.35);oe>0&&S.setMatrixAt(S.count++,C.compose(_.p,_.q,E.set(1,oe,1)))}}for(const _ of W.guns){if(_.parent.death||J.distanceToSquared(_.p)>5200**2||!L.visible(_.p,65))continue;const H=R["mount"+_.parent.side][0];H.setMatrixAt(H.count++,C.compose(_.p,_.q,E.setScalar(_.scale)))}for(const _ of T)_.visible=_.count>0,_.count&&(_.instanceMatrix.clearUpdateRanges(),_.instanceMatrix.addUpdateRange(0,_.count*16),_.instanceMatrix.needsUpdate=!0);p.draw(),A.length=0;for(const _ of W.blasts)_.live&&(_.energy=_.size*_.size*Math.exp(-4*_.age/_.ttl),_.power=_.energy/(100+_.p.distanceToSquared(J)),A.push(_));A.sort((_,H)=>H.power-_.power);for(let _=0;_<6;_++){const H=A[_];if(!H){c[_].w=0;continue}U.copy(H.p).applyMatrix4(t.matrixWorld),c[_].set(U.x,U.y,U.z,H.energy*1.61)}a.shared.flashLight.value.copy(c[0]),a.shared.occlusion.value=_l(W,f)?.052:1,U.set(W.fired%2?-5:5,.43,-3.11).applyQuaternion(W.pilot.q).applyQuaternion(t.quaternion),a.shared.ionLight.value.set(U.x,U.y,U.z,W.flash*136),V(W,G),B(W),N(W)}return{reset:q,update:Q,badge:z}}const{min:Ps,max:Q0,cos:Ds,sin:_i}=Math,{lerp:vo,smoothstep:ht,clamp:h1}=se,jo=j(),Ua=j(),Pn=j(),W2=j(),Ni=j(),H2=j(),qs=j(),K2=new pe,Bi=new pe,Fr=t=>Math.atan2(_i(t),Ds(t));function Es(t){const e=k0/(k0+Math.max(0,t));return 9.81*e*e}function Dn(t,e=0){return vo(1,.29+.71*ht(t,46,154),e)*Ps(.865,(113-e*24)/Q0(1,t))}function Q2(t){return vo(212,318,ht(t,700,17200))}function G2(t,e,a,o,s,r,f,u,d,c=0,l=1){const n=t.length(),i=Es(o),h=t.dot(e),p=qs.copy(t);n>.5?p.divideScalar(n):p.copy(e);const b=h1(e.dot(p),-1,1),m=ht(n,50,154),v=u*vo(.965,m*Q0(0,Ds(c)),d),w=(121-22*d)*l,k=(27+19*f)*l,z=s*Q0(0,b)-n,S=f<0?74:36,T=Pn.copy(e).addScaledVector(p,-b);b<0&&T.lengthSq()<.001&&T.crossVectors(a,p),T.multiplyScalar(Q0(72,n)*vo(2.6,3.14,d)).clampLength(0,w);const R=Ni.copy(a).addScaledVector(p,-a.dot(p));T.addScaledVector(R,i*v).clampLength(0,w);const M=h1(z*.91,-S,k);s>0&&h<0&&n<2&&T.addScaledVector(e,18),t.addScaledVector(T,r).addScaledVector(p,M*r).addScaledVector(a,-i*r)}function X2(t,e,a,o,s=0){t.multiplyScalar(1/(1+105e-6*s*t.length()*o)),t.addScaledVector(e,-Es(a)*o)}function Y2(t,e){return vo(1,.76+.24*ht(t,65,145),e)*Ps(1.36-.22*e,(320-99*e)/Q0(1,t))}function Z2(t,e,a,o,s,r,f){const{velocity:u,up:d,altitude:c}=t,l=u.length(),n=64+34*t.boost,i=f?208:142-26*o,h=Es(c);if(l<16){const T=Pn.copy(e).multiplyScalar(a).sub(u);u.add(T.clampLength(0,r*(a<l?i:n))),u.addScaledVector(d,-h*o*r);return}const p=qs.copy(u).divideScalar(l),b=h1(p.dot(e),-1,1),m=Pn.crossVectors(p,e),v=m.length();if(v>1e-6){const T=Math.atan2(v,b),R=Ps(T*T0(6.2-o,r),(368-o*106)*r/Q0(96,l));p.applyAxisAngle(m.divideScalar(v),R)}const w=a*Q0(0,b)-l,k=h1(w*T0(6,r),-i*r,n*r);u.copy(p).multiplyScalar(Q0(0,l+k));const z=vo(1,ht(l,46,125)*Q0(0,Ds(s)),o),S=Ni.copy(d).addScaledVector(p,-d.dot(p)*ht(l,0,65));u.addScaledVector(S,h*z*r).addScaledVector(d,-h*r)}function J2(t,e,a,o,s){const{orientation:r,spin:f}=t;jo.copy(t.up).applyQuaternion(Bi.copy(r).invert());const u=Math.hypot(jo.x,jo.y),d=ht(u,.04,.38),c=u>.001?Math.atan2(jo.x,jo.y):t.bank,l=Ds(c),n=_i(c),i=h1(e.yaw*(.93+.47*o)-e.x*.15,-1.2,1.2),h=e.yaw*.47-e.x*.46,p=e.roll?.84:.13+.41*ht(Math.abs(e.yaw),0,.54),b=(n*d*p+h)*a,m=e.pitch*a+o*n*b,v=vo(e.yaw*a,l*b,o),w=ht(Math.abs(e.pitch),.12,.5)*(1-ht(Math.abs(e.yaw),.12,.48)),k=o*d*(1-w),z=e.roll?e.roll*2.42:h1(Fr(i-c)*5.2,-2.28,2.28)*k,S=a/Q0(a,Math.hypot(m,v));Ua.set(m*S,v*S,z),t.angular.subVectors(Ua,f).clampScalar(-1,1);const T=T0(Math.hypot(e.pitch,e.yaw)<.02?20:10,s);f.x+=(Ua.x-f.x)*T,f.y+=(Ua.y-f.y)*T,f.z+=(z-f.z)*T0(e.roll?9.2:vo(25,9.2,o),s);const R=f.length();R>1e-6&&r.multiply(K2.setFromAxisAngle(qs.copy(f).divideScalar(R),R*s)).normalize(),t.bank=Fr(c+f.z*s)}function e3(t,e,a){const{orientation:o,velocity:s}=t,r=ht(t.air,.058,.28),f=s.length(),u=Nl(t,a,e),d=Number(a.boost&&a.thrust>=0&&!t.airbrake&&!t.drifting&&!a.brake);t.jolt*=Math.exp(-5*e),t.kick=t.kick*Math.exp(-4.8*e)+Q0(0,d-t.boost)*e*4.5,t.boost+=(d-t.boost)*T0(d?2.5:3.5,e);const c=t.drifting?1.62:Y2(f,r),l=fi(t.air);a.bearing?Bl(t,a.bearing,c,l,e,a.roll):J2(t,a,c,l,e);const n=W2.set(0,0,-1).applyQuaternion(o),i=Q2(t.altitude),h=a.brake||t.airbrake,p=h?0:vo(u,1.5,t.boost);if(t.drifting)X2(s,t.up,t.altitude,e,r);else{let w=Q0((h?62:86)*r,p*i);!t.jet&&(a.x||a.y)&&(n.set(a.x*79,a.y*79,-w),w=n.length(),n.normalize().applyQuaternion(o)),Z2(t,n,w,r,t.bank,e,h)}t.position.addScaledVector(s,e),t.world.contact(t);const b=s.length();t.drag=Q0(0,(f-b)/e);const m=Ps(1,Math.sqrt(t.air)*(b/434)**3*1.8);t.heat+=(m-t.heat)*T0(m>t.heat?1.65:.65,e);const v=t.drifting||t.airbrake?0:h1(.89*p+(b-f)/(e*125),0,1.23);t.throttle+=(v-t.throttle)*T0(5.8,e),jo.copy(s).applyQuaternion(Bi.copy(o).invert()),t.vector.lerp(qs.set(jo.x/110,jo.y/96,(f-b)/(e*143)).clampScalar(-1,1),T0(8,e))}function $i(t){return H2.set(t.x,t.y+k0,t.z).normalize()}function hs(t,e,a,o,s=0,r=1){const f=$i(t.p),u=t.p.y+(t.p.x*t.p.x+t.p.z*t.p.z)/(2*k0),d=1-ht(u,4700,17300);G2(t.velocity,e,f,u,a,o,s,1,d,t.roll||0,r*(t.type==="heavy"?.87:1)),t.p.addScaledVector(t.velocity,o)}const{clamp:Oi,smoothstep:Wi}=se,{sin:A0,cos:x0,min:Hi,max:Ir}=Math,aa=j(),t3=j(),W0=j(),qn=j(),dt=j();function xa(t,e,a){if(!e)return t.setScalar(0);const o=Math.floor((e-1)/4),s=e%2?1:-1,r=(e-1)%4>=2,f=s*(r?2:1),u=a-o*.69-(r?.36:0);return t.set(f*(53+8*x0(u))+17*A0(.9*u+o),f*(14+15*A0(u))+(o%2?40:-21)+9*A0(a+e),54+o*73+(r?35:0)+11*x0(u+e))}function o3(t){for(let e=0;e<6;e++)for(const a of[-1,1]){const o=t.squad(1,!1),s=a*(e===0?284:440+170*A0(e*1.9)),r=a*(e===0?66:171*x0(e*1.13))-63,f=-2980-e*746-(a>0?411:0),u=l0(s,r,f);o.retreat={hand:a,until:15+4.3*e+a*1.1,speed:258+11*x0(o.phase)};for(let d=0;d<11;d++){const c=xa(j(),d,o.phase).applyQuaternion(Oe).add(u);t.member(o,(d+e)%4?"interceptor":"heavy",c,Oe).velocity.set(0,0,-o.retreat.speed).applyQuaternion(Oe)}}}function Hs(t,e){const a=e.leader,o=e.phase+t.time*.43,s=A0(o)<0?-1:1;e.pass="peel",e.exit??=j(),e.exit.set(s*(1.14+.23*x0(o)),e.surface&&a.p.y<650?.52:.43*x0(e.phase+t.time),-1).normalize().applyQuaternion(a.heading??a.q),e.until=t.time+3.75+.64*x0(o),e.previous=e.target,e.target=null,e.at=0,a.rethink=0}function a3(t,e,a){const o=t.time,s=e.leader,r=e.retreat&&o<e.retreat.until||ie(e.screen)||ie(e.raider)&&!e.raider.delivered&&!a||!t.stage&&(o<s.runIn?.until||s.patrol&&o<s.patrol.apex+.97);if(dt.set(0,0,-1).applyQuaternion(s.q),e.lastDirection||(e.lastDirection=dt.clone(),e.turn=j()),e.turn.crossVectors(e.lastDirection,dt).multiplyScalar(1/Ir(.01,o-(e.sampleTime??o))).clampLength(0,.38),e.lastDirection.copy(dt),e.sampleTime=o,e.pass==="peel"&&o<e.until&&!r)return;if(e.pass==="attack"&&(!ie(e.target)||o>=e.until||e.volley>=2*e.ships.length)){if(!r)return Hs(t,e);e.pass="patrol",e.at=0}if(e.pass!=="attack"){e.pass=r?"patrol":"approach";const c=t.pilot;if(!a&&o>=t.nextChallenge&&ie(c)&&o>=c.grace&&!t.inBay){const l=W0.subVectors(c.p,s.p).lengthSq();l<1730**2&&l>720**2&&dt.dot(W0)>.946*Math.sqrt(l)&&(a=c,t.nextChallenge=o+8+1.6*x0(e.phase))}(a||e.target&&!ie(e.target)||o>=e.at)&&(e.target=a||t.selectTarget(s,e),e.at=o+(e.target?7.7+2.1*x0(e.phase+o):.78))}const f=e.target;if(!ie(f)){const c=.184*o+e.phase;e.goal.set(2110*x0(c),470*A0(c*2),2310*A0(c)),e.surface?e.goal.add(aa.set(-580,820,-400)):e.goal.add(e.zone.center);return}W0.subVectors(f.p,s.p);const u=W0.length(),d=dt.dot(W0)/Ir(1,u);if(e.pass==="attack"){if(u<350||d<.77||u>2300){if(!r)return Hs(t,e);e.pass="patrol",e.at=0}}else if(u>410&&u<1900&&d>.91)e.pass="attack",e.fireAt=o+.19+.065*A0(e.phase),e.until=e.fireAt+1.85+.41*x0(e.phase+o),e.volley=0,s.rethink=0;else if(!r&&u<(f.giant?f.radius+370:338))return Hs(t,e);e.goal.copy(f.p).addScaledVector(f.velocity,Hi(u/(e.pass==="attack"?1490:840),1.42))}function s3(t,e,a,o){const s=t.wing,r=a*.56+s.phase;xa(aa,t.slot,r).sub(xa(t3,e.slot,r)),aa.applyQuaternion(e.heading??e.q);const f=qn.copy(aa).add(e.p).sub(t.p),u=f.length(),d=e.velocity.length();dt.set(0,0,-d).applyQuaternion(e.q),W0.copy(e.velocity).lerp(dt,.94).add(f.multiplyScalar(.72).clampLength(0,112)),s.turn&&W0.addScaledVector(dt.crossVectors(s.turn,aa),.6);const c=(t.surface?255:313)+44*Wi(u,175,650);t.command=Oi(W0.length(),t.surface?134:159,c),t.velocity.dot(W0)<.82*t.velocity.length()*W0.length()&&(t.command=Hi(t.command,d*.81)),s.pass==="attack"&&ie(s.target)&&u<160&&(dt.subVectors(s.goal,t.p).setLength(d),dt.dot(W0)>0&&W0.lerp(dt,.21+.09*A0(s.phase+t.slot-a*3))),o.copy(t.p).add(W0)}function n3(t,e,a){const{wing:o}=e,{leader:s,target:r}=o,f=t.time,u=o.phase+f*.49;if(e.target=ie(r)?r:null,s&&s!==e&&ie(s)){s3(e,s,f,a);return}if(ie(o.screen)){const c=(f*.21+.5)*(o.id%2?-1:1);a.set(A0(c)*1030,132+142*A0(.73*c),x0(c)*1030).applyQuaternion(Oe).add(o.screen.p),e.command=218;return}if(o.retreat&&f<o.retreat.until){const{hand:c,speed:l,until:n,descent:i}=o.retreat,h=Wi(f,n-4.8,n),p=c*(.22*A0(u)-.054+1.62*h),b=.103*x0(.82*u)+c*.29*h;i?a.copy(i.axis).addScaledVector(i.right,p).addScaledVector(i.vertical,b):a.set(p,b,-1).applyQuaternion(Oe),a.multiplyScalar(600).add(e.p),e.command=l+10*A0(u);return}if(ie(o.raider)&&!o.raider.delivered){const c=t.pilot.p.distanceToSquared(o.raider.p)<2856100;if(o.flank<0||!c){a.set(o.flank*(288+58*A0(u)),51*x0(u),-104).applyQuaternion(o.raider.q).add(o.raider.p).addScaledVector(o.raider.velocity,1.61),e.command=Oi(o.raider.velocity.length()+.26*(a.distanceTo(e.p)-330),154,287);return}}const d=(e.surface?e.type==="jet"?214:203:e.type==="heavy"?257:271)+9*x0(u*.74);o.pass==="peel"?(a.copy(e.p).addScaledVector(o.exit,870),e.command=d*1.14):(a.copy(o.goal),e.command=d,o.pass!=="attack"&&(qn.set(78*A0(u),63*x0(u*.69),41*x0(u)),a.add(qn)))}const r3=new pe().setFromAxisAngle(j(0,1,0),Math.PI),Ks=Oe.clone().multiply(r3),i3=j(),_a=j(),Qs=j(),{sin:C1,cos:l3,min:c3}=Math;function Ki(t,e){return{id:t,center:e,sides:[[],[]],contacts:[],craft:[],wings:[],hulls:[],guns:[],bases:[[],[]],next:[12+t*.41,9+t*.37],clock:0,near:!t,period:2}}function f3(t){const e=t.zone;for(const[a,o]of t.relays.entries()){o.guards=[];const s=t.squad(1,!1);s.screen=o;for(let r=0;r<3;r++){const f=o.p.clone().add(j((r-1)*166,65+a*93,1160+Math.abs(r-1)*130).applyQuaternion(Oe)),u=t.member(s,r===1?"heavy":"interceptor",f,Ks);u.guard=o,u.name="Guard "+(1+a)+"–"+(r+1),u.velocity.set(0,0,-158).applyQuaternion(Ks),o.guards.push(u)}}for(let a=0;a<9;a++){const o=a%2?1:-1,s=7.7+3.71*a,r=-1460-308*s;for(const f of[1,0]){const u=t.squad(f,!1),d=j(-o*(f?185:151),-o*23,f?189:128).applyQuaternion(Oe),c=new pe().setFromRotationMatrix(new ze().lookAt(j(),d,j(0,1,0)));for(let l=0;l<5;l++){const n=l%2?Math.ceil(l/2):-Math.ceil(l/2),i=Math.abs(n)*61,h=l0(o*(92+i+n*43),o*(67+n*28+46*l3(a)),r+n*59-i);h.addScaledVector(d,-s-(f?0:1.7)-.082*l);const p=t.member(u,(l+a)%3?"interceptor":"heavy",h,c);p.velocity.copy(d),p.runIn={until:s+(f?.45:1.9)+.08*l,vector:d}}}}o3(t);for(const a of[-1,1])for(let o=0;o<7;o++){const s=o>=4,r=s?o-4:o,f=a*((s?8600:11500)+r*(s?15800:12800)+2200*C1(o*17+a)),u=C1(o*11+a)*(s?7200:4200)+(s?-1600:0),d=(s?-38600:-14200)+C1(3*o+a)*4900,c=l0(f,u,d),l=Ki(t.zones.length,c);t.zones.push(l),t.zone=l;for(const n of[0,1]){const i=n?-1:1,h=n?Ks:Oe,p=t.unit("carrier",n,l0(f+i*1480,u+i*475,d+i*(6640+370*r)),h),b=t.unit("frigate",n,l0(f-i*1880,u-i*383,d+i*2710),h);p.mate=b;for(let m=0;m<(n?7:8);m++){const v=t.squad(n,!1),w=m%2===0?1:-1;for(let k=0;k<(n?10:5);k++){const z=k%2?Math.ceil(k/2):-Math.ceil(k/2),S=l0(f+w*(260+m*248)+z*62,u+C1(v.phase)*535+z*16,d+i*(690+206*m+Math.abs(z)*66));n&&k&&xa(S,k,v.phase).applyQuaternion(h).add(v.ships[0].p);const T=t.member(v,(k+m)%3?"interceptor":"heavy",S,h);T.velocity.set(0,0,n?-253:-T.speed*.84).applyQuaternion(h)}}}}t.zone=e,t.reinforcements=[0,0];for(const a of t.vessels)a.giant&&(a.vector=i3.set(0,0,-1).applyQuaternion(a.q).clone(),a.run=a.type==="carrier"?a.side?1960:5440:a.side?1530:2850,!a.zone.id&&a.type==="frigate"&&(a.run=a.side?695:1510),a.velocity.copy(a.vector).multiplyScalar(a.side?17:35))}function d3(t,e,a){if(e.surface||!e.vector)return;const o=t.time,s=$i(e.p),r=Es(e.p.y),f=1-Math.exp(-o/(e.side?106:135)),u=(e.side?2850:4610)*(1-Math.exp(-o/198));_a.copy(e.origin).addScaledVector(e.vector,e.run*f),_a.y-=u,_a.x+=C1(e.seed+o*.008)*225-C1(e.seed)*225;const d=c3(1,e.hp/e.maxHp*4);Qs.subVectors(_a,e.p).multiplyScalar(.074).sub(e.velocity).multiplyScalar(.36),Qs.clampLength(0,e.type==="carrier"?3.2:5.7),e.velocity.addScaledVector(Qs,a).addScaledVector(s,-r*(1-d)*.22*a),e.p.addScaledVector(e.velocity,a)}function u3(t,e){for(const a of[0,1]){if(e.next[a]>t.time||!e.id&&t.stage===2)continue;const o=e.bases[a].find(ie);if(!o)continue;let s=0;for(const r of e.craft)if(!(r.side!==a||!r.death||r.surface||r.guard||r.wing.diving||r.wing.raider||r.death+13>t.time)&&(r.death=0,r.hp=r.maxHp,r.grace=t.time+4,r.waiting=!0,r.heading=r.takeoff=null,r.launch=o,r.launchSpeed=96,r.release=t.time+.34*s,r.target=r.sweep=r.crossing=r.patrol=r.runIn=null,r.field=r.roll=r.bank=r.evasion=r.breakUntil=0,r.nextRoll=t.time+13,r.origin.set((s%4-1.5)*35,4+4*(s%2),oa+(s>3?79:0)).applyQuaternion(o.q).add(o.origin),r.q.copy(o.q),r.intent.set(0,0,-1).applyQuaternion(r.q),t.reinforcements[a]++,++s===(a?8:4)))break;e.next[a]=t.time+(s?a?12:14:3)}}function h3(t,e){const a=t.time;for(const o of t.zones){const s=o.period;if((t.tick+o.id*7)%s)continue;const r=a-o.clock;o.clock=a;const f=o.center.distanceToSquared(t.pilot.p);o.near=f<14e3**2,o.period=o.id===0||f<9200**2?2:f<18500**2?6:15,u3(t,o);for(const u of o.hulls)ie(u)&&t.shipMove(u,r);if(a>=(o.orders??0)){o.orders=a+(o.period===2?.131:.37);for(const u of o.wings)t.controlWing(u)}for(const u of o.craft)u.death||t.updateCraft(u,r);if(a>=(o.maneuver??0)){const u=a-(o.last??0);o.last=a,o.maneuver=a+(o.period===2?.049:.23);for(const d of o.guns)t.gunMove(d,u)}}}const{sin:p3,cos:m3}=Math,Qi=j(0,1,0),x3=j(),it=j(),Ur=j(),v3=j(),qt=j(),b3=new ze,rr=new pe,g3=new pe,ir=(t,e)=>t.setFromRotationMatrix(b3.lookAt(x3.setScalar(0),e,Qi)),y3=t=>!!t?.guards?.some(ie);function w3(t){t.convoys=[];const{origin:e,axis:a,right:o,vertical:s}=t.descent;for(let r=0;r<3;r++){const f=[-320,1670,-2130][r],u=e.clone().addScaledVector(a,5600+4320*r).addScaledVector(o,f).addScaledVector(s,(r-1)*330),d=t.unit("special",1,u,ir(rr,a));d.convoy=r+1,d.entrySpeed=185+r*13,d.hp=d.maxHp=420,d.name=["Cinder","Gale","Torrent"][r],d.velocity.copy(a).multiplyScalar(d.entrySpeed),d.dock=j(ma+360-380*r,830+275*r,1820+870*r),t.convoys.push(d);for(const c of[-1,1]){const l=t.squad(1,!1);l.raider=d,l.flank=c;for(let n=0;n<10;n++){const i=u.clone().addScaledVector(o,c*(231+61*(n%4))).addScaledVector(s,29*(n%5)-44).addScaledVector(a,75-47*n);t.member(l,n===0?"heavy":"interceptor",i,d.q).velocity.copy(d.velocity)}}}}function M3(t,e,a){if(e.delivered||(it.subVectors(e.dock,e.p),it.lengthSq()<1030**2&&(e.delivered=!0,e.surface=!0,e.dock.copy(e.p),t.landed++,t.launchJets(2,t.time))),e.delivered){e.velocity.multiplyScalar(Math.exp(-a*1.7)),e.p.addScaledVector(e.velocity,a);return}const o=t.time*.107+e.seed;it.normalize(),Ur.crossVectors(it,Qi).normalize(),it.addScaledVector(Ur,.15*m3(o)),it.y+=.074*p3(o*1.4),it.normalize(),e.q.rotateTowards(ir(rr,it),a*.152),e.inv.copy(e.q).invert(),hs(e,v3.set(0,0,-1).applyQuaternion(e.q),e.entrySpeed,a)}function k3(t){const e=t.descent;if(t.time-t.entry<t.nextRaid||e.distance<2200)return;t.nextRaid+=32;const o=t.raids++%2?1:-1;for(let s=0;s<2;s++){const r=t.squad(1,!1);s||(r.intercept=t.time+16);for(let f=0;f<10;f++){const u=e.origin.clone().addScaledVector(e.axis,(s?1400:4300)+f*43).addScaledVector(e.right,o*(1080-1470*s+48*(f%5))).addScaledVector(e.vertical,204-317*s+28*f),d=s?it.copy(e.axis):it.subVectors(e.origin,u).normalize();s&&!f&&(r.retreat={hand:-o,speed:269,until:t.time+10,descent:e}),t.member(r,f===0?"heavy":"interceptor",u,ir(rr,d)).velocity.copy(d).multiplyScalar(255)}}}function z3(t){const e=t.pilot.p;let a=null,o=1/0;const s=r=>{if(!ie(r)||r.delivered)return;const f=e.distanceToSquared(r.p)*(t.priority===r?.58:1);f<o&&(a=r,o=f)};if(t.stage===1)for(const r of t.convoys)it.subVectors(r.p,e),it.dot(t.descent.axis)>-2400&&s(r);else for(const r of t.stage===0?t.relays:t.nodes)if(ie(r))if(y3(r))for(const f of r.guards)s(f);else s(r);return t.priority=a,t.marker.copy(a?.p??to),a?.type==="node"&&(t.marker.y+=62),a}function S3(t,e){if(!t.align)return e;if(t.time>t.align||e.bearing||e.roll||e.firing||e.drift||Math.hypot(e.yaw,e.pitch)>.045)return t.align=0,e;const a=t.pilot;qt.subVectors(t.waypoint,a.p).applyQuaternion(g3.copy(a.q).invert());const o=qt.length();if(qt.normalize(),qt.z<-.994||o<415)return t.align=0,e;const s=Math.max(.001,Math.hypot(qt.x,qt.y)),r=qt.z>0?1:Math.min(1,s*3.85),f=qt.z>0&&s<.008?1:-qt.x/s;return Object.assign(t.input,e,{yaw:f*r,pitch:qt.y/s*r,mouse:!1})}const{sin:H1,cos:Gs,abs:A3,max:Xs}=Math,{smoothstep:K1,clamp:Q1,lerp:_r}=se,Nr=j(0,1,0),Br=j(0,0,-1),T3=j(),R3=new ze,Ys=new pe,C3=new pe,Na=j(),M1=j(),P3=j(),Et=j(),Ba=j(),Zs=[[0,34,415],[-156,47,361],[169,-31,462],[-390,-97,866],[478,129,1054],[-237,152,1242],[156,-63,1531],[631,-152,1916]];class D3{constructor(e){this.axis=j().subVectors(to,e.p).normalize(),this.right=j().crossVectors(this.axis,Nr).normalize(),this.vertical=j().crossVectors(this.right,this.axis),this.origin=e.p.clone(),this.distance=e.p.distanceTo(to),this.speed=Xs(146,e.velocity.dot(this.axis)),this.elapsed=0,this.flights=0,this.members=[]}join(e){const a=this.flights++,[o,s,r]=Zs[a%Zs.length],f=Math.floor(a/Zs.length);e.wave=[o+(a%2?1:-1)*750*f,s+310*f,r+280*f],e.diving=!0,e.target=null;for(const u of e.ships)u.target=null,u.breakUntil=0,u.slotPoint=j(),u.tracking=!1,u.avoid=j(),this.members.push(u)}advance(e,a){this.elapsed+=a;const o=e.velocity.dot(this.axis),s=Et.subVectors(e.p,this.origin),r=s.dot(this.axis),f=s.addScaledVector(this.axis,-r).length(),u=_r(205,296,K1(this.distance,2700,19200)),d=(1-K1(f,1650,4100))*(1-K1(A3(r),1950,4850))*K1(o/u,.4,.87);if(this.speed+=Q1(_r(u,Q1(o+r*.37,186,474),d)-this.speed,-35*a,43*a),this.distance-=this.speed*a,this.origin.addScaledVector(this.axis,this.speed*a),this.elapsed<2.26)return;const c=this.members;for(const l of c)l.avoid.setScalar(0);for(let l=0;l<c.length;l++){const n=c[l];if(!(n.death||!n.wing.diving||n.launch))for(let i=-1;i<l;i++){const h=i<0?e:c[i];if(h.death||h.launch||i>=0&&!h.wing.diving||(Et.subVectors(n.p,h.p),i<0&&Et.addScaledVector(h.velocity,a),Et.lengthSq()>690**2))continue;Ba.subVectors(n.velocity,h.velocity);const p=Q1(-Et.dot(Ba)/Xs(1,Ba.lengthSq()),0,.54);Et.addScaledVector(Ba,p);const b=i<0?94:51,m=Et.length();if(m>=b)continue;const v=(b-m)/(Xs(.1,m)*(.169+p*.54)),w=i>=0&&!n.escort&&!h.escort,k=v*(w?.64:1);n.avoid.addScaledVector(Et,k),i>=0&&h.avoid.addScaledVector(Et,-k)}}}steer(e,a){const{wing:o,slot:s}=e,[r,f,u]=o.wave,d=r<0?-1:1,c=Math.ceil(s/2),l=s%2?c:-c,n=this.elapsed*.52+o.phase-c*.19,i=1-K1(this.distance,2080,5510),p=(1+.64*i)*(r+l*44)+d*(98*H1(n)+51*Gs(n*1.61)),b=f+61*Gs(n*1.12)+l*(13+16*H1(n))+17*H1(n*2.04+e.seed),m=u*(1-.46*i)-c*62+46*H1(n*.81)+l*13;Na.copy(this.origin).addScaledVector(this.right,p).addScaledVector(this.vertical,b).addScaledVector(this.axis,m),e.tracking?M1.subVectors(Na,e.slotPoint).multiplyScalar(1/a):M1.copy(this.axis).multiplyScalar(this.speed),e.slotPoint.copy(Na),e.tracking=!0;const v=Q1(this.speed*.5,105,194);M1.add(P3.subVectors(Na,e.p).multiplyScalar(1.24).clampLength(0,v)),M1.add(e.avoid),e.intent.copy(M1).normalize();const w=d*.59*Gs(n)+.21*H1(n*1.61)+.09*l;e.roll+=(w-e.roll)*T0(3.1,a),Ys.setFromRotationMatrix(R3.lookAt(T3,e.intent,Nr)),Ys.multiply(C3.setFromAxisAngle(Br,-e.roll)),e.q.rotateTowards(Ys,Dn(e.velocity.length())*a*1.1),e.heading=null,hs(e,Et.copy(Br).applyQuaternion(e.q),Q1(M1.length(),130,478),a,1)}}const{sin:Ke,cos:xt,min:Zt,max:Ho,abs:yo}=Math,{lerp:$a,clamp:Js,smoothstep:vt}=se,ps=j(0,1,0),wo=j(0,0,-1),q3=j(),z0=j(),De=j(),ot=j(),Mo=j(),k1=j(),jt=j(),B0=j(),ko=j(),E3=new ze,zo=new pe,$r=new pe,So=(t,e)=>t.setFromRotationMatrix(E3.lookAt(q3,e,ps)),Ao=Oe.clone().multiply(new pe().setFromAxisAngle(ps,Math.PI)),j3=Oe.clone().multiply(new pe().setFromEuler(new U1(-.36,.67,.41))),V3=Oe.clone().multiply(new pe().setFromEuler(new U1(.042,-.268,-.46))),L3=Ao.clone().multiply(new pe().setFromEuler(new U1(-.083,.523,.37))),F3=l0(0,0,-5500),G1=t=>t%3===2?"heavy":"interceptor",en=new Map([[0,6.76],[1,9.33],[4,11.97]]);function tn(t,e,a){const{hand:o,apex:s,offset:r,delay:f,phase:u}=t,d=e-s-f,c=.462*d+.051*r,l=1+.39*vt(d,-1,.8);return a.set(o*(58+213*Ke(c)+r*29*l),o*(89*xt(c*1.41)+8+42*Ke(.76*d+u)+r*23*l),-2360-319*s+211*d-19*Math.abs(r)),a.applyQuaternion(Oe).add(Zn)}function on(t,e,a){const{hand:o,apex:s,lane:r,delay:f}=t,u=e-s-f,d=Math.sin(u*.67+r*.29);return a.set(o*(154-124*u+r*38),o*(88-68*d+r*14),-2228-s*284-205*u+Math.abs(r)*18).applyQuaternion(Oe).add(Zn)}class I3 extends $l{constructor(e,a,o,s){super(a),this.route=e,this.zone=Ki(0,F3),this.zones=[this.zone],this.align=0,this.input={},this.waypoint=j(),this.raids=this.landed=0,this.nextRaid=12,this.nextChallenge=0,this.convoys=[],this.jetClock=0,this.nextSortie=0,this.batteries=[],this.library=o,this.units=[],this.bySide=[[],[]],this.craft=[],this.vessels=[],this.wings=[],this.nodes=[],this.relays=[],this.carriers=[],this.guns=[],this.marker=j(),this.stage=0,this.phase="FLIGHT DECK",this.complete=!1,this.offset=0,this.entry=0,this.end=0,this.runwayLaunches=0,this.pilot=this.unit("player",0,j()),this.pilot.airborne=!0;for(const[r,f,u]of[[0,0,0],[-5320,1180,-4810],[4150,-1530,-5670]])this.carriers.push(this.unit("carrier",0,l0(r,f,u),Oe));this.home=this.carriers[0],this.enemyCarrier=this.unit("carrier",1,l0(-2950,1530,-16800),Ao);for(const[r,f,u,d=Oe]of[[-1260,42,-4030],[1190,-148,-4270],[1870,830,-5100],[-4270,-690,-5100],[4590,174,-4610],[-183,295,-4050,V3]])this.unit("frigate",0,l0(r,f,u),d);for(const[r,f,u,d=Ao]of[[-3370,350,-10060],[1130,395,-9190,L3],[5570,-630,-13440],[-960,-580,-7410]])this.unit("frigate",1,l0(r,f,u),d);for(const[r,f,u]of[[-480,179,-5490],[726,-314,-4050]])this.unit("special",0,l0(r,f,u),j3);for(const[r,f,u]of[[-1080,167,-8730],[2680,-588,-12220]])this.relays.push(this.unit("special",1,l0(r,f,u),Ao));for(let r=0;r<12;r++){const f=this.carriers[r%3],u=this.squad(0,!1);for(let d=0;d<5;d++){const c=(d%2?1:-1)*(d===0?0:Math.ceil(d/2)),l=r<3,n=l?f.p:l0((r%2?1:-1)*(480+(r-3)*227),Ke(r*5)*451,-3320-r%4*359),i=j(c*(l?32:62),l?5+yo(c)*4:this.rng(-54,54),l?oa-182+yo(c)*55:d*63);r===0&&d===0&&(i.z-=79);const h=this.member(u,G1(d+r),i.applyQuaternion(Oe).add(n),Oe);if(h.velocity.set(0,0,-(l?112:224)).applyQuaternion(Oe),l&&(h.launch=f,h.launchSpeed=112),r===0&&d>0&&(h.escort=d),r===3||r===4){const p=r===3?1:-1,b=c*43;h.p.copy(l0(p*(756+b),p*(144+b*.53),-2725+35*d)),h.origin.copy(h.p),h.velocity.set(-p*103,-p*12,-211).applyQuaternion(Oe),So(h.q,h.velocity),h.intent.copy(h.velocity).normalize(),h.crossing=l0(-p*(525-b),p*(47+b*.92),-4975+45*d),h.clearAt=7.95+d*.27+p*.52}if(r===5||r===6){const p=r===5?4.81:10.04,b=h.sweep={hand:r===5?-1:1,apex:p,lane:c,delay:d*.134};on(b,0,h.p),h.origin.copy(h.p),h.velocity.subVectors(on(b,.1,De),h.p).multiplyScalar(10),So(h.q,h.velocity),h.intent.copy(h.velocity).normalize()}}}for(let r=0;r<8;r++){const f=this.squad(1,!1),u=(r%2?1:-1)*(r*251+93),d=l0(u-106,193*Ke(r*2),-5720-r%3*471);for(let c=0;c<(en.has(r)?5:9);c++){const l=xa(j(),c,f.phase).applyQuaternion(Ao).add(d);l.y+=this.rng(-4,4);const n=this.member(f,G1(r+c+1),l,Ao);if(n.velocity.set(0,0,225).applyQuaternion(Oe),en.has(r)){const i=n.patrol={hand:r===1?-1:1,apex:en.get(r)+.18*xt(f.phase),phase:f.phase,offset:c%2?(c+1)/2:-c/2,delay:c*.171};tn(i,0,n.p),n.origin.copy(n.p),tn(i,.1,n.velocity).sub(n.p).multiplyScalar(10),n.intent.copy(n.velocity).normalize(),So(n.q,n.intent),n.inv.copy(n.q).invert()}}}for(let r=0;r<2;r++){const f=this.squad(1,!1);for(let u=0;u<4;u++){const d=j((u-1.5)*31,3+5*(u%2),oa-u*31).applyQuaternion(Ao).add(this.enemyCarrier.p),c=this.member(f,G1(u+r),d,Ao);c.launch=this.enemyCarrier,c.launchSpeed=138,c.release=5.5+r*7,c.waiting=!0}}f3(this),this.launch(s),this.directives()}unit(e,a,o,s=new pe){const[r,f,u]=yc[e],c={id:this.units.length,zone:this.zone,type:e,side:a,p:o,q:s.clone(),inv:s.clone().invert(),velocity:j(),origin:o.clone(),radius:r,hp:f,maxHp:f,speed:u,name:gc[e]?.[a]??"PILOT",death:0,grace:0,field:0,seed:this.rng(0,Z),next:this.rng(),nextTarget:0,ports:[],exhausts:Cs(e,a)};c.giant=e==="carrier"||e==="frigate",c.shell=this.library?.[e+a]?.shell,(c.giant||e==="special"||e==="node")&&(this.vessels.push(c),this.zone.hulls.push(c)),e==="carrier"&&o.y>1e4&&this.zone.bases[a].push(c),this.zone.sides[a].push(c);for(const l of er(e,a)){const n={parent:c,p:j(),q:s.clone(),offset:l,scale:e==="carrier"?2.55:e==="battery"?1.19:1,next:this.rng(.4,3.8),track:this.rng(),target:null};c.ports.push(n),this.guns.push(n),this.zone.guns.push(n)}return this.units.push(c),this.bySide[a].push(c),c}squad(e,a){const o={id:this.wings.length,zone:this.zone,side:e,surface:a,ships:[],target:null,goal:j(),at:this.rng(),phase:this.rng(0,Z)};return this.wings.push(o),this.zone.wings.push(o),o}member(e,a,o,s){const r=this.unit(a,e.side,o,s);return r.slot=e.ships.length,r.wing=e,r.surface=e.surface,r.airborne=!0,r.breakUntil=0,r.roll=0,r.evasion=0,r.nextRoll=this.rng(4,12),r.intent=j(0,0,-1).applyQuaternion(r.q),r.command=r.speed,r.rethink=this.rng(0,.147),e.ships.push(r),this.craft.push(r),this.zone.craft.push(r),r}setPose(e){e.spin.setScalar(0),e.vector.setScalar(0),e.bank=e.kick=e.boost=e.jolt=0,e.jet=e.airbrake=e.drifting=!1,e.throttle=.86,e.lever=1,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}launch(e){let a=this.stage>=1?this.forwardBase:null;ie(a)||(a=this.carriers.find(ie)),(!a||this.stage>=2&&!a.surface)&&(a=this.stage>=2?this.deployBase():this.unit("carrier",0,l0(0,920,1350),Oe),a.surface||this.carriers.push(a));const o=this.pilot;o.death=0,o.hp=100,o.grace=this.time+6,this.shield=100,this.lastHurt=-10,this.home=a,o.p.set(0,0,oa).applyQuaternion(a.q).add(a.p),o.q.copy(a.q),o.velocity.set(0,0,-63).applyQuaternion(o.q).add(a.velocity),this.respawn=0,this.align=0,this.target=null,this.damage=0,this.pullUp=!1,this.setPose(e)}deployBase(){const e=new pe().setFromEuler(new U1(-.127,-.143,0,"YXZ")),a=this.unit("carrier",0,j(-1180,1660,10100),e);return a.surface=!0,this.forwardBase=a,a}join(){this.respawn||this.complete||this.inBay||(this.align=this.align?0:this.time+15,this.waypoint.copy(this.marker))}beginDrop(){if(!this.stage){this.align=0,this.stage=1,this.entry=this.time,this.marker.copy(to),this.descent=new D3(this.pilot),this.wake=new A2;for(const e of this.zone.wings)!e.side&&e.id%3!==1&&this.descent.join(e);w3(this);for(const[e,a,o]of Jn){const s=this.unit("node",1,j(a,so(a,o)+118,o));s.name=e,s.surface=!0,this.nodes.push(s)}for(const[e,a]of kn){const o=this.unit("battery",1,j(e,so(e,a)+25,a));o.surface=!0,this.batteries.push(o)}for(const[e,a]of Ai.entries()){const o=this.nodes[e],s=this.batteries[a];s.p.y+=Ti[e],s.origin.copy(s.p),o.guards=[s],s.name=o.name+" · SENTRY",s.link=o}}}beginCity(){this.forwardBase||this.scramble(),this.stage=2,this.arrival=this.time}scramble(){const e=this.deployBase();for(let a=0;a<6;a++){const o=this.squad(1,!0),s=(a%2?1:-1)*(920+598*a);a<2&&(o.intercept=this.time+19+a*4);for(let r=0;r<10;r++){const f=a<2?j(s+(r%5-2)*74,2310+a*870+r*30,1530+r*62+433*a):j(s+(r%5-2)*72,this.rng(3800,3870)+a*600+r*45,-2750+603*a+this.rng(-111,111)),u=this.member(o,G1(r+a),f,So(zo,De.subVectors(to,f)));u.velocity.set(0,0,-310).applyQuaternion(u.q)}}this.launchJets(6,this.time);for(let a=0;a<3;a++){const o=this.squad(0,!0);for(let s=0;s<4;s++){const r=j((s-1.5)*31,5+4*(s%2),oa-s*52).applyQuaternion(e.q).add(e.p),f=this.member(o,a===0?"jet":G1(s),r,e.q);f.launch=e,f.launchSpeed=104,f.release=this.time+a*9,f.waiting=a>0}}}launchJets(e,a){this.jetClock=Ho(this.jetClock,a);for(let o=0;o<e;o++){const s=this.squad(1,!0);for(let r=0;r<3;r++){const f=this.member(s,"jet",j(ma+(r-1)*22,0,-1940+73*r),zo.setFromAxisAngle(ps,Math.PI));f.takeoff=this.jetClock+r*1.38,f.waiting=this.jetClock>this.time,f.p.y=so(f.p.x,f.p.z)+10.59}this.jetClock+=12.7}}reserveFlight(){if(this.time<this.nextSortie||this.time<this.jetClock||this.end)return;this.nextSortie=this.time+2;const e=this.nodes.filter(ie).length;if(!e)return;let a=0;for(const o of this.zone.craft)if(!(!o.side||o.type!=="jet"||!o.death||this.time<o.death+16)&&(o.death=0,o.hp=o.maxHp,o.waiting=!0,o.takeoff=this.time+a*1.38,o.p.set(ma+(a-1)*22,0,-1940+73*a),o.p.y=so(o.p.x,o.p.z)+10.59,o.origin.copy(o.p),o.q.setFromAxisAngle(ps,Math.PI),o.velocity.setScalar(0),o.heading=o.target=null,o.roll=o.bank=o.evasion=o.field=o.breakUntil=0,o.intent.set(0,0,1),o.nextRoll=this.time+14,this.reinforcements[1]++,++a===3))break;a&&(this.jetClock=this.time+15+6*(3-e))}get enemies(){return this.bySide[1].filter(ie).length}directives(){if(this.stage===0&&!this.relays.some(ie)&&this.beginDrop(),this.stage===1){k3(this);const s=this.pilot.p.distanceTo(to);!this.forwardBase&&s<16300&&this.scramble();const{x:r,y:f,z:u}=this.pilot.p,d=f<2080&&u<3300&&u>-5250&&yo(r+1160)<5520;(s<1950||d)&&this.beginCity()}this.forwardBase&&this.reserveFlight();const e=this.pilot.p;B0.subVectors(e,this.home.p).applyQuaternion(this.home.inv),this.inBay=B0.z>c0&&B0.z<-1460&&yo(B0.x)<189&&yo(B0.y)<88;const a=z3(this);this.phase=this.inBay?"CARRIER LAUNCH":this.stage===0?"ORBITAL INTERCEPT":this.stage===1?a?"CONVOY INTERCEPT":"ATMOSPHERIC ENTRY":"HARBOR ASSAULT",this.stage===2&&!a&&(this.end||(this.end=this.time+3.85),this.phase="HARBOR SECURED",this.time>=this.end&&!this.respawn&&(this.complete=!0));const o=De.subVectors(this.marker,e).normalize().dot(jt.copy(wo).applyQuaternion(this.pilot.q));this.offset=(o<.48||this.align)&&!this.inBay&&!this.respawn&&!this.end?1e3:0}selectTarget(e,a=null,o=null){let s=null,r=1/0;const f=e.surface??!1,u=e.zone.id&&e.side&&e.zone.near?1:0,d=e.type==="battery",c=o?o.p:e.p,l=!o&&a?.side;o?jt.set(Math.sign(o.offset.x),0,0).applyQuaternion(e.q):l&&jt.copy(wo).applyQuaternion(e.q);const n=e.zone.sides[1-e.side];for(let i=0;i<n.length+u;i++){const h=n[i]??this.pilot;if(!ie(h))continue;if(h===this.pilot){if(this.time<h.grace)continue;if(a){let v=0;for(const w of e.zone.wings)w!==a&&w.target===h&&ie(w.leader)&&v++;if(v>=2)continue}}if(h!==this.pilot&&!!h.surface!==f||h.guards?.some(ie))continue;De.subVectors(h.p,c);const p=De.length();if(!p||p>(o?d?2850:9200:11500)||o&&!d&&De.dot(jt)<-.14*p||d&&De.y<0||a&&h.giant&&p<1400)continue;const b=l?(1.83-1.09*De.dot(jt)/p)*(h===a.previous?1.6:1):1,m=(l?Ho(p,680):p)*b*(h.giant?o?.84:2.6:h.type==="special"?1.3:h.type==="node"?4.6:1)*(h===this.pilot?o?1.38:.91:1)*this.rng(.75,1.29);m<r&&(r=m,s=h)}return s}controlWing(e){const a=e.side&&ie(e.leader)&&!e.leader.launch&&e.leader.takeoff==null?e.leader:e.ships.find(s=>ie(s)&&!s.launch&&s.takeoff==null);if(!a){e.leader=e.target=null,e.pass=null;return}if(a!==e.leader&&e.side&&(e.lastDirection=null,e.pass=null,e.at=0),e.leader=a,e.diving&&(this.descent.distance<2550||a.p.distanceTo(to)<1790)){e.diving=!1,e.surface=!0;for(const s of e.ships)s.surface=!0}if(e.raider&&e.raider.delivered){e.surface=!0;for(const s of e.ships)s.surface=!0;e.raider=null}if(e.diving){if(e.goal.copy(to),e.id%3===2&&!e.committed&&this.descent.elapsed>12){const s=this.selectTarget(a,e);s?.airborne&&a.p.distanceToSquared(s.p)<2600**2&&(e.committed=this.time+10,e.target=s)}e.committed&&this.time>e.committed&&(e.committed=0);return}if(e.side){const s=(e.intercept>this.time||ie(e.raider)&&e.flank>0&&e.raider.p.distanceToSquared(this.pilot.p)<2856100)&&ie(this.pilot)&&this.time>=this.pilot.grace;a3(this,e,s?this.pilot:null);return}const o=this.time;if((!ie(e.target)||o>e.at)&&(e.target=this.selectTarget(a,e),e.at=o+this.rng(3.8,7.35)),ie(e.target))e.goal.copy(e.target.p);else{const s=.184*o+e.phase;e.goal.set(2110*xt(s),Ke(s*2)*470,2310*Ke(s)),e.surface?e.goal.add(Mo.set(-580,820,-400)):e.goal.add(e.zone.center)}}decide(e,a){const o=e.wing,s=this.time,r=o.phase+s*.93-e.slot*.38,f=e.slot%2?1:-1,u=1+yo(e.slot-1)*.52,d=o.leader,c=o.diving&&!o.committed;if(o.side)n3(this,e,z0);else if(c)e.target=null,z0.copy(to).add(Mo.set((o.id-5.5)*275+Ke(r)*90,e.slot*61+270*Ke(r*.41),-800+311*xt(o.phase))),e.command=this.descent.speed;else{o.committed&&ie(o.target)?e.target=o.target:o.intercept>s&&ie(this.pilot)?e.target=this.pilot:(!ie(e.target)||e.nextTarget<s)&&(e.target=ie(o.target)&&this.rng()<.71?o.target:this.selectTarget(e,o),e.nextTarget=s+this.rng(1.12,4.7));const i=e.target,h=ie(i)?i.p.distanceTo(e.p):8e3;h<(i?.giant?i.radius:i?.airborne?112:200)&&s>e.breakUntil+.45&&(e.breakUntil=s+this.rng(1.4,3.2),this.rng()<.42&&(e.nextRoll=s)),z0.copy(o.goal),ie(i)&&z0.copy(i.p).addScaledVector(i.velocity,Zt(1,h/1210));const p=u*vt(h,150,1e3);z0.x+=p*(f*145+89*xt(r)),z0.y+=p*(121*Ke(r)+65*xt(s*.69+e.seed)),z0.z+=p*113*Ke(r*.74);const b=ie(d)&&d!==e?d.p.distanceTo(e.p):0;if(b>0){De.set(f*(52+20*e.slot),27*Ke(r)+f*21,47+39*e.slot).applyQuaternion(d.q).add(d.p),De.addScaledVector(d.velocity,.74);const m=.18*vt(h,380,1200)+.81*vt(b,350,1320);z0.lerp(De,m)}e.command=e.speed*(1+.22*vt(b,380,980)+.05*Ke(r*.66)),s<e.breakUntil&&(z0.set(f*330,170*Ke(e.seed)+110,-427).applyQuaternion(e.q).add(e.p),e.command*=1.23)}if(e.crossing&&s<e.clearAt&&!this.stage&&s>e.breakUntil){const i=vt(s,e.clearAt-1.57,e.clearAt);De.copy(e.crossing),De.y+=38*Ke(r),z0.sub(e.p).setLength(e.p.distanceTo(De)).add(e.p),z0.lerp(De,1-i),e.command=$a(242+7*xt(r),e.command,i)}if((e.patrol||e.sweep)&&!this.stage){const i=e.patrol??e.sweep,h=e.patrol?tn:on,p=i.apex+i.delay+(e.patrol?.97:2.28);if(s<p){const b=1-vt(s,p-1.31,p),m=h(i,s+.74,De),v=h(i,s+.41,Mo).distanceTo(h(i,s-.09,ko))*2;z0.sub(e.p).setLength(180).add(e.p).lerp(m,b),e.command=$a(e.command,v,b)}}if(e.runIn&&s<e.runIn.until&&!this.stage){const i=1-vt(s,e.runIn.until-1.45,e.runIn.until);z0.sub(e.p).setLength(430).add(e.p).lerp(De.copy(e.p).addScaledVector(e.runIn.vector,2.2),i),e.command=$a(e.command,e.runIn.vector.length(),i)}const l=e.intent.subVectors(z0,e.p).normalize();if((e.patrol||e.sweep)&&s<(e.patrol??e.sweep).apex+4.7&&!this.stage)for(const i of this.bySide[0]){if(i===e||!i.airborne||!ie(i)||e.p.distanceToSquared(i.p)>370**2)continue;ko.subVectors(e.p,i.p),Mo.subVectors(e.velocity,i.velocity);const h=-ko.dot(Mo)/Ho(1,Mo.lengthSq());if(h<0||h>(e.sweep?1.19:.67))continue;ko.addScaledVector(Mo,h);const p=i===this.pilot?e.sweep?136:102:36,b=ko.length();b<p&&l.addScaledVector(ko,(e.sweep&&i===this.pilot?1.82:.61)*(1-b/p)/Ho(1,b))}ot.copy(e.p).addScaledVector(e.velocity,.93);for(const i of e.zone.hulls)if(i.giant&&ie(i)&&i.p.distanceToSquared(ot)<(i.radius+480)**2){B0.subVectors(ot,i.p).applyQuaternion(i.inv);const h=i.type==="carrier";B0.z-=Js(B0.z,h?-2340:-456,h?2280:448),B0.y*=h?1.86:2.1;const p=h?i.side?1230:942:i.side?398:315,b=B0.length();b<p&&(B0.y*=1.7,l.addScaledVector(B0.normalize().applyQuaternion(i.q),2.62*(1-b/p)))}for(const i of a?e.zone.craft:o.ships){if(i===e||!ie(i)||Math.abs(e.p.x-i.p.x)>87)continue;const h=e.p.distanceToSquared(i.p);if(h<7200){const p=o.side&&i.wing===o?24*(1-vt(h,1024,3721)):27;l.addScaledVector(ko.subVectors(e.p,i.p),p/(34+h))}}if(e.surface||e.p.y<2300){const i=ot.x<-4260?174:yo(ot.x)<2400&&ot.z<-850?667:363;ot.y<i&&(l.y+=Js((i-ot.y)/150,0,2.7)),ot.y>2290&&(l.y-=.57),ot.z<-4340&&(l.z+=1.8),ot.x>2840&&(l.x-=1.86),ot.x<-5900&&(l.x+=1.75)}l.normalize();const n=jt.set(1,0,0).applyQuaternion(e.heading??e.q);e.bank=Js(-l.dot(n)*2.1+(o.side?.15:.29)*Ke(r),-1.3,1.3),s>e.nextRoll&&(!o.side||o.pass==="peel")&&((!o.side||e!==d&&this.rng()<.16)&&(e.evasion=s),e.nextRoll=s+this.rng(9,21))}updateCraft(e,a){const o=this.time;if(e.launch)if(e.launch.death){if(e.launch=null,e.waiting){e.death=o;return}}else{if(e.release&&e.release>o)return;e.waiting&&(e.p.copy(e.origin).add(ko.subVectors(e.launch.p,e.launch.origin)),e.waiting=!1,e.heading=null),e.launchSpeed=Zt(277,e.launchSpeed+a*32),e.velocity.set(0,0,-e.launchSpeed).applyQuaternion(e.q).add(e.launch.velocity),e.p.addScaledVector(e.velocity,a),B0.subVectors(e.p,e.launch.p).applyQuaternion(e.launch.inv).z<c0-265&&(e.launch=null,e.rethink=0);return}if(e.takeoff!=null){const l=o-e.takeoff;if(l<0)return;e.waiting=!1;const n=Ho(0,l-6.32),i=Zt(8.42,l);e.velocity.set(0,Zt(121,n*35),i*24.2),e.p.z+=e.velocity.z*a,e.p.y=so(e.p.x,e.p.z)+10.59+17.5*n*n,So(e.q,De.set(0,vt(l,5.7,8.62)*.61,1)),l>9.68&&(e.takeoff=null,this.runwayLaunches++,e.rethink=0);return}if(e.wing.diving&&!e.wing.committed&&!e.escort&&this.descent.elapsed>2.26){this.descent.steer(e,a),o>e.nextTarget&&(e.target=this.selectTarget(e,e.wing),e.nextTarget=o+1.8),this.fireCraft(e);return}if(o>=e.rethink){const l=e.zone.near||e.p.distanceToSquared(this.pilot.p)<4096e4;this.decide(e,l),e.rethink=o+(l?this.rng(.122,.199):this.rng(.31,.62))}if(e.escort&&ie(this.pilot)&&!this.inBay&&o>e.breakUntil){const l=this.pilot,n=e.escort>2?1.98:1,i=o*.59+e.escort*1.73,h=e.escort%2?1:-1,p=Mo.set(h*(38+11*Ke(i))*n,11+13*xt(i*.77)*n+(e.escort>2?14:-2),-(63+18*Ke(i*.59))*n);p.applyQuaternion(l.q).add(l.p),this.stage===2&&(e.surface=!0,p.y=Math.max(266,p.y));const b=z0.subVectors(p,e.p);if(b.length()<6400||e.wing.diving){const v=De.copy(l.velocity).addScaledVector(b,.98),w=Zt(482,Math.max(344,l.velocity.length()*1.15+58)),k=Zt(w,Ho(65,v.length())),z=e.escort>2?.6*Ke(i):.346*Ke(i);So(zo,v).multiply($r.setFromAxisAngle(wo,z)),e.q.rotateTowards(zo,a*Dn(e.velocity.length())*1.25),e.heading=null,hs(e,jt.copy(wo).applyQuaternion(e.q),k,a,1),e.p.y<800&&this.plan.obstructed(e.p.x,e.p.y,e.p.z,5)&&this.destroy(e),this.fireCraft(e);return}}const s=e.evasion&&o<e.evasion+2.8?Z*vt(o-e.evasion,0,2.8):0,r=e.side&&e.wing.leader!==e&&ie(e.wing.leader),f=e.bank??0,u=r?$a(f,e.wing.leader.bank??0,.87):f;e.roll+=(u-e.roll)*T0(r?2.28+.22*Ke(e.seed):2.61,a);const d=Dn(e.velocity.length(),e.surface?1:0),c=e.side?r?d*1.63:Zt(.34,d*.74):d*(e.type==="heavy"?.78:e.type==="jet"?.96:.9);if(e.heading??=e.q.clone(),So(zo,e.intent),e.heading.rotateTowards(zo,a*c),e.q.copy(e.heading).multiply($r.setFromAxisAngle(wo,-(e.roll+s))),hs(e,De.copy(wo).applyQuaternion(e.q),e.command,a,r?1:0,r?1.6:1),e.surface){const l=yo(e.p.x)<2400&&e.p.z<-850?510:141;e.p.y<l&&e.velocity.y<0&&(e.velocity.y*=.71),e.p.y=Ho(e.p.y,l)}this.fireCraft(e)}fireCraft(e){const a=this.time;if(e.side){const o=e.wing;if(o.pass!=="attack"||e.target!==o.target||a<o.fireAt||a>=o.until||e.launch||e.takeoff!=null)return;const s=Math.floor(e.slot/2)%3;if(o.ships.length>4&&Math.floor((a-o.fireAt)*1.7)%3!==s)return}a>=e.next&&ie(e.target)&&(De.subVectors(e.target.p,e.p),De.length()<(e.type==="heavy"?2400:1880)&&De.normalize().dot(jt.copy(wo).applyQuaternion(e.q))>.93?(k1.copy(e.target.p),this.pulse(e,e.p,e.target,k1,e.type==="heavy"&&e.target.giant),e.side&&e.wing.volley++,e.salvo=(e.salvo??0)+1,e.next=a+(e.salvo%4?this.rng(.173,.309):this.rng(.65,1.63))):e.next=a+.13)}shipMove(e,a){if(e.type==="node")return;if(e.convoy)return M3(this,e,a);if(e.giant)return d3(this,e,a);const o=this.time;if(e.type==="special"){const s=o*.073+e.seed;if(e.side?e.velocity.set(xt(s)*44,Ke(s*1.4)*19,xt(s*1.93)*23):e.velocity.set(25*xt(s),9*Ke(2*s),-23*Math.exp(-o*.016)).applyQuaternion(Oe),o>e.next){e.next=o+.83;for(const r of e.zone.craft)e.side!==r.side||!ie(r)||e.p.distanceToSquared(r.p)>=1310**2||(e.side?r.field=o+1.41:r.hp=Zt(r.maxHp,r.hp+2))}}e.p.addScaledVector(e.velocity,a)}gunMove(e,a){const o=e.parent,s=this.time;if(!ie(o))return;e.p.copy(e.offset).applyQuaternion(o.q).add(o.p),s>e.track&&(e.target=this.selectTarget(o,null,e),e.track=s+this.rng(1.32,3.66));const r=e.target;ie(r)?(k1.copy(r.p),r.giant||k1.addScaledVector(r.velocity,Zt(1.34,e.p.distanceTo(k1)/2190)),De.subVectors(k1,e.p).normalize()):De.set(Math.sign(e.offset.x)*.84,.12,-1).applyQuaternion(o.q).normalize(),So(zo,De),e.q.rotateTowards(zo,a*(o.giant?.72:1.46)),ie(r)&&s>e.next&&jt.copy(wo).applyQuaternion(e.q).dot(De)>.956&&(Or.copy(e.p).addScaledVector(jt,e.scale*18),this.pulse(o,Or,r,r.p,o.giant&&(!r.airborne||this.rng()<.28)),e.next=s+this.rng(o.giant?1.35:.58,o.giant?3.7:1.43))}advance(e,a,o){if(this.complete)return;this.tick++,this.time+=a;const s=this.pilot;if(this.respawn)(this.respawn-=a)<1e-7&&this.launch(e);else{e3(e,a,S3(this,o)),s.p.subVectors(e.position,this.route.origin).applyQuaternion(this.route.inverse),s.q.multiplyQuaternions(this.route.inverse,e.orientation),s.velocity.copy(e.velocity).applyQuaternion(this.route.inverse);for(const r of this.vessels)if(ie(r)){const f=Ol(r,s);f&&(this.hurt(s,f*115),this.toWorld(e),e.jolt=f)}this.plan.obstructed(s.p.x,s.p.y,s.p.z,5)&&(this.end?this.end=this.time:this.destroy(s)),this.pullUp=e.clearance<115+e.downrate*1.43&&e.downrate>51}this.directives(),this.descent&&this.descent.distance>2e3&&this.tick%2===0&&this.descent.advance(s,a*2),h3(this),this.fight(a,o),this.wake?.sample(this)}}const Or=j();function U3(t,e,a,o,s,r,f,u,d,c,l,n){const i=new Pe,h=bc(),p=j(),b=Wl(),m=new pe;let v,w,k,z,S;i.quaternion.copy(h.rotation);function T(){if(di(r,Mn),r.defense=r.battle=!0,!w){k=_c(r.world.data),w=$2(u);const y=r.light.clone().applyQuaternion(h.inverse);z=O2(i,e,a,o,s,w,y,d,l),S=Wc(i,k,e,o,s,y,l),t.add(i)}z.reset(),v=new I3(h,k,w,r),i.visible=!0,c.gravity(h.rotation),document.body.classList.add("battle","defense")}function R(y,g){const A=v.fired,C=v.eliminations,D=v.damage,E=v.respawn,U=v.quake;v.advance(r,y,g),E&&!v.respawn&&n(),v.fired!==A&&f.event("pulse"),(v.eliminations!==C||!E&&v.respawn||v.quake>U)&&f.event("break"),v.damage>D&&(r.jolt=.55,f.event("impact")),v.quake&&(r.jolt=Math.max(r.jolt,v.quake*.54))}function M(y){if(!r.battle){i.visible&&z&&(i.visible=!1,z.badge.visible=!1,c.gravity(null),document.body.classList.remove("battle","defense"),a.shared.flashLight.value.w=a.shared.ionLight.value.w=0,a.shared.occlusion.value=1,b(null));return}i.position.subVectors(h.origin,r.position),i.updateMatrixWorld(),p.copy(y.position).applyQuaternion(h.inverse).add(v.pilot.p),Hl(v,p),y.position.subVectors(p,v.pilot.p).applyQuaternion(i.quaternion),y.updateMatrixWorld(),z.update(v,y),S.update(v.pilot.p,v),b(v,i,y)}function x(){if(!r.battle)return{};const y=v;return p.copy(r.up).applyQuaternion(m.copy(r.orientation).invert()),{battle:{bank:Math.atan2(p.x,p.y),convoyLosses:y.convoys.filter(g=>g.death&&!g.delivered).length,landed:y.landed,reserveLaunches:y.reinforcements,turning:!!y.align,guards:y.relays.map(g=>g.guards.filter(A=>!A.death).length),time:y.time,phase:y.phase,stage:y.stage,remaining:y.enemies,complete:y.complete,throttle:r.lever,jet:r.jet,drift:r.drifting,airbrake:r.airbrake,boost:r.boost,fired:y.fired,hits:y.streak,eliminations:y.eliminations,shield:y.shield,hull:y.pilot.hp,lost:y.lost,respawn:y.respawn,ships:y.vessels.filter(g=>!g.death).length,fighters:y.craft.filter(g=>!g.death&&!g.waiting).length,hostileFighters:y.craft.filter(g=>g.side&&!g.death&&!g.waiting).length,objective:y.priority?.name,intercepts:y.intercepts,relays:y.relays.map(g=>g.hp),runwayLaunches:y.runwayLaunches,nodes:y.nodes.map(g=>g.hp),buildings:k.buildings}}}return{start:T,step:R,update:M,stats:x,get readout(){return v},get mirror(){return r.battle?S?.mirror:null}}}const _3=""+new URL("radiance-CuLys0W5.gz",import.meta.url).href;function N3(){const t=[],e=[],a=[];function r(u,d){const c=t.length/3;for(let l=0;l<=38;l++){const n=l/38,i=n*n;for(let h=0;h<=62;h++){const p=h/62,b=p*Math.PI*2;let m,v,w;if(u)if(u===1){const k=2.01+7.22*p,z=-5.31+.941*(k-1.91)+.068*(k-5.5)**2;m=d*(k+i*(.49+3.79*p)),v=-.63-.096*(k-4)+.05*Math.pow(Math.max(0,k-7.2),2),v+=Math.sqrt(i)*4.12+1.63*i,w=z+16.1*i}else{const k=.029+(1.24+i*.96)*Math.sqrt(i);m=d*(9.06+3.9*i)+Math.cos(b)*k,v=-.52+Math.sin(b)*k+.67*i,w=2.57+19.3*i}else{const k=Math.sqrt(i)*3.51+4.32*i;m=k*Math.cos(b)*(1+.43*i),v=-.153+k*Math.sin(b)*(.84-.14*i),w=-11.02+28.47*i}if(t.push(m,v,w),e.push(p,i,u),h<62&&l<38){const k=c+l*63+h;a.push(k,k+1,k+62+1,k+1,k+62+2,k+62+1)}}}}r(0,0);for(const u of[-1,1])r(1,u),r(2,u);const f=new P0;return f.setAttribute("position",new Te(t,3)),f.setAttribute("flow",new Te(e,3)),f.setIndex(a),f.computeVertexNormals(),f}const B3=`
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
}`,$3=`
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
}`;function O3(t){const e=new P0,a=[],o=[],s=ce(672);for(let f=0;f<198;f++){const u=f%2?1:-1,d=s(2.76,9.3),c=s(.5,1.2),l=-4.6+(d-1.91)*.98,n=s(-.68,-.3);a.push(d*u,n,l,d*u,n,l);const i=s();for(let h=0;h<2;h++)o.push(i,c,h)}e.setAttribute("position",new Te(a,3)),e.setAttribute("spin",new Te(o,3));const r=new Me({uniforms:t,transparent:!0,depthWrite:!1,blending:Tt,vertexShader:`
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
 }`});return new yi(e,r)}function W3(t,e){const a={noise:{value:e},time:{value:0},heat:{value:0},cabin:{value:0}},o=new Me({uniforms:a,vertexShader:B3,fragmentShader:$3,transparent:!0,side:Ct,forceSinglePass:!0,blending:Tt,depthWrite:!1}),s=new We(N3(),o);return s.add(O3(a)),t.add(s),s.visible=!1,function(f,u,d){s.visible=f.heat>.071,a.heat.value=f.heat,a.time.value=u,a.cabin.value=d}}const{smoothstep:an}=se,Ko=j(),sn=j(),H3=j(),nn=new pe,Oa=[[10,Kl-1940,-246],[31,89500,-1010],[85,38200,-920],[115,14900,-565],[144,5050,-202],[162,2120,-168],[180,112,0]];function K3(t,e){for(let a=1;a<Oa.length;a++){const[o,s,r]=Oa[a-1],[f,u,d]=Oa[a];if(t>f&&a!==Oa.length-1)continue;const c=f-o,l=Qe((t-o)/c,0,1);e.alt=s+(u-s)*l*l*(3-2*l)+c*l*(1-l)*((1-l)*r-l*d),e.slope=6*l*(1-l)*(u-s)/c+(1-4*l+3*l*l)*r+l*(3*l-2)*d;return}}const En={x:0,y:0,pitch:0,yaw:0,roll:0,thrust:0,brake:!1,boost:!1};function Q3(t){const e=pa(),a=pa(),o={...En,boost:!0};function s(c){ha(c.position,e),c.altitude=e.height,c.elevation=e.height>6e3?0:Math.max(0,as(t,e.x,e.y)),c.battle&&c.defense&&e.height<6e3&&(c.elevation=e1(699500-e.y,-15600-e.x,c.elevation,t)),c.clearance=c.altitude-c.elevation,c.up.copy(e.up),c.downrate=-c.velocity.dot(e.up),c.air=Math.exp(-Math.max(0,c.altitude)/5900),c.range=c.position.length(),c.travel=c.battle?0:an(c.range,4800,16e3)}function r(c,l,n){let i=0;for(let h=0;h<=16;h++){const p=h*.27*n;ha(H3.copy(c.position).addScaledVector(l,p),a),i=Math.max(i,as(t,a.x,a.y)-.245*p)}return i+an(i,0,165)*58}function f(c,l,n){if(s(c),!c.guided)return l;const i=c.routeTime+=n;if(i<10)return{...En,boost:!0};const{up:h,ahead:p,right:b,height:m}=e,v=c.velocity.length();K3(i,e);const w=Qe((i-130)/44,0,1)*Math.PI*2,k=.228*Math.sin(w)*Math.sin(w*.5),z=.051*Math.sin(w)*Math.sin(w*.5);Ko.copy(p).multiplyScalar(Math.cos(z)).addScaledVector(b,Math.sin(z));const S=m<5300?r(c,Ko,v)+110:0,T=Math.max(e.slope+(e.alt-m)*.62,(S-m)*1.46),R=Qe(T/Math.max(440,v),-.72,.65);return Ko.multiplyScalar(Math.sqrt(1-R*R)).addScaledVector(h,R),nn.copy(c.orientation).invert(),Ko.applyQuaternion(nn),sn.copy(h).applyQuaternion(nn),o.yaw=Qe(-Math.atan2(Ko.x,-Ko.z)*3.1,-.66,.66),o.pitch=Qe(Math.asin(Qe(Ko.y,-1,1))*3.1,-.67,.67),o.roll=Qe((Math.atan2(-sn.x,sn.y)+k)*1.62,-.48,.48),o}function u(c,l){if(!c.travel)return;const n=c.velocity.length(),i=c.air,h=(c.guided?.00115:2875e-7)*i*n*n*c.travel;c.drag=h,n>.001&&c.velocity.multiplyScalar(1/(1+h*l/n));const p=Math.min(1,Math.sqrt(i)*Math.pow(n/3760,3)*6);if(c.heat+=(p-c.heat)*T0(p>c.heat?1.65:.34,l),!c.assist&&!c.guided&&c.velocity.addScaledVector(c.up,-7.48*l*(k0/(k0+c.altitude))**2*c.travel),c.clearance<4200&&c.assist&&!c.guided){const b=-c.velocity.dot(c.up);if(b>0){const m=Math.sqrt(610*Math.max(0,c.clearance-35));b>m&&c.velocity.addScaledVector(c.up,Math.min(b-m,360*l))}}}function d(c){s(c);const l=c.lens?Math.max(c.minClearance,1+21*an(c.velocity.length(),0,108)):22;if(c.clearance>=l)return;const n=-c.velocity.dot(c.up);c.position.addScaledVector(c.up,l-c.clearance),n>0&&c.velocity.addScaledVector(c.up,n*1.04),n>10&&(c.jolt=Math.min(1,n/110)),s(c)}return{drive:f,atmosphere:u,contact:d,survey:s,data:t}}function G3(t,e){const a=pa(),o=j();e.wrapS=e.wrapT=_1;const s=K0.clone(),r={climate:{value:new x1(1,1,0,0)},terrainBase:{value:o},planetUp:{value:a.up},mapEast:{value:a.right},mapNorth:{value:a.ahead},cartesian:{value:new y0},terrainTime:{value:0},altitude:{value:0},noise:{value:t},solar:{value:K0},weather:{value:e},heating:{value:0},engagement:{value:0},harborActive:{value:0},cityRoof:{value:null},streetAtlas:{value:null},exposure:{value:0}};function f(u,d,c){ha(u.position,a),o.copy(d),r.cartesian.value.set(a.x,a.y),r.altitude.value=a.height,r.terrainTime.value=c,r.heating.value=u.heat,r.engagement.value=+!!u.battle,r.harborActive.value=+!!(u.battle&&u.defense),r.exposure.value=u.ev+(r.harborActive.value?.51*(1-se.smoothstep(a.height,3200,15600)):0),u.light?K0.copy(u.light):K0.copy(s),r.climate.value.fromArray(u.climate)}return{params:r,frame:a,update:f}}const js=`
vec3 groundLight(float sourceHeight) {
  float twilight=smoothstep(-.232,.023,sourceHeight);
  return mix(vec3(.113,.139,.197),vec3(1.),twilight);
}
vec3 nightAir(float sourceHeight) {
  return vec3(.008,.013,.028)*(1.-smoothstep(-.205,.013,sourceHeight));
}
`,bo=`
${js}
const float R=${k0.toFixed(5)};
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
`;function X3(){const a=new Uint8Array(2304),o=new Float64Array(2304),s=new Uint8Array(2304),r=ce(21558),f=[];for(let n=-6;n<=6;n++)for(let i=-6;i<=6;i++)f.push([i+48,n+48,Math.exp(-(i*i+n*n)/(2*1.44*1.44))]);function u(n,i){a[n]=i;const h=n%48,p=Math.floor(n/48),b=i?1:-1;for(const[m,v,w]of f)o[(h+m)%48+48*((p+v)%48)]+=b*w}function d(n){let i=-1,h=-1/0;for(let p=0;p<2304;p++){if(a[p]!==n)continue;const b=n?o[p]:-o[p];b>h&&(h=b,i=p)}return i}const c=2304/8;for(let n=0;n<c;){const i=Math.floor(r(0,2304));a[i]||(u(i,1),n++)}for(let n=0;n<2304;n++){const i=d(1);u(i,0);const h=d(0);if(u(h,1),i===h)break}const l=a.slice();for(let n=c-1;n>=0;n--){const i=d(1);u(i,0),s[i]=Math.floor(256*n/2304)}for(let n=0;n<2304;n++)l[n]&&u(n,1);for(let n=c;n<2304;n++){const i=d(0);u(i,1),s[i]=Math.floor(256*n/2304)}return new m1(s,48,48,ya)}let z1;function Y3(){return z1||(z1=X3(),z1.wrapS=z1.wrapT=_1,z1.needsUpdate=!0),z1}function Z3(){const e=new Float32Array(2097152),a=ce(91567);for(let d=4;d<=128;d*=2){const c=Float32Array.from({length:d**3},()=>a(-1,1)),l=new Int32Array(128),n=new Int32Array(128),i=new Float32Array(128);for(let b=0;b<128;b++){l[b]=Math.floor(b*d/128),n[b]=(l[b]+1)%d;const m=b*d/128-l[b];i[b]=m*m*(3-2*m)}let h=0;const p=.58*(4/d)**.59;for(let b=0;b<128;b++)for(let m=0;m<128;m++){const v=d*(d*l[b]+l[m]),w=d*(d*l[b]+n[m]),k=d*(d*n[b]+l[m]),z=d*(d*n[b]+n[m]);for(let S=0;S<128;S++){const T=l[S],R=n[S],M=i[S],x=c[v+T]+M*(c[v+R]-c[v+T]),y=c[w+T]+M*(c[w+R]-c[w+T]),g=c[k+T]+M*(c[k+R]-c[k+T]),A=c[z+T]+M*(c[z+R]-c[z+T]);e[h++]+=p*((x+i[m]*(y-x))*(1-i[b])+(g+i[m]*(A-g))*i[b])}}}const o=new Float32Array(e.length),s=128/8,r=127;for(let d=0;d<8;d++)for(let c=0;c<8;c++)for(let l=0;l<8;l++){const n=s*(l+a(.03,.97)),i=s*(c+a(.03,.97)),h=s*(d+a(.03,.97)),p=s*a(.635,.918),b=1/(p*p);for(let m=Math.ceil(h-p);m<=h+p;m++){const v=1-(h-m)*(h-m)*b;for(let w=Math.ceil(i-p);w<=i+p;w++){const k=v-(i-w)*(i-w)*b;if(k<=0)continue;const z=((m&r)*128+(w&r))*128;for(let S=Math.ceil(n-p);S<=n+p;S++){const T=z+(S&r);o[T]=Math.max(o[T],k-(n-S)*(n-S)*b)}}}}const f=new Uint8ClampedArray(2*e.length);for(let d=0,c=0;d<128;d++)for(let l=0;l<128;l++){const n=(d*7+21&r)*128*128+(3*l+2&r)*128;for(let i=0;i<128;i++,c++){const h=n+(3*i+35&r),p=Math.min(255,Math.max(0,128+244*e[h]));f[2*c]=Math.floor(128+244*e[c]),f[2*c+1]=255*(.383*o[c]+.411*o[h])+.206*p}}const u=new dc(new Uint8Array(f.buffer),128,128,128);return u.format=uc,u.wrapS=u.wrapT=u.wrapR=_1,u.generateMipmaps=!0,u.minFilter=wa,u.magFilter=Ma,u.needsUpdate=!0,u}const Vs=`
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
`,J3=`
${bo}
uniform float harborActive;
${Vs}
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
`;function Gi(t,e,a,o,s){const r={...t,depth:{value:e},threshold:{value:Y3()},logRange:o,clipAB:s,screenHeight:{value:512},pixelStep:{value:0},detailBudget:{value:0},guard:{value:new y0},basis:{value:new xi},slope:{value:new y0},from:{value:new Ie}};return new Me({uniforms:r,vertexShader:a,fragmentShader:J3,depthTest:!1,depthWrite:!1})}const b1=`
uniform sampler2D heights,vegetation;
uniform highp sampler2DArray contours;
const vec2 extent=vec2(${lo}.,${co}.);
const vec2 finer=vec2(${F0.width}.,${F0.height}.);
const float join=${Mt.blend}.;
vec2 alpineCoord(vec2 xy){return (xy-vec2(${Mt.west}.,${Mt.north}.))/vec2(${Mt.step}.,-${Mt.step}.);}
const vec2 ratio=vec2(${F0.scale});
vec2 insetCoord(vec2 address){
  vec2 p=1.-abs(fract(address*.5)*2.-1.);
  return ((p*extent-.5)-vec2(${F0.origin}))*ratio;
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
const float span=${Zo}.;
vec4 mapPhase(vec2 a){
  float c=mix(${xn},a.x,${vn});
  return vec4(.8125*a.y+1.68*c,1.32*c-.5*a.y,.25*a.y-.89*c,1.75*a.y+2.28*c);
}
// Transform slopes from image coordinates to the east/north tangent
// frame. The Jacobian is smooth enough to interpolate on the terrain grid.
vec4 mapGradient(vec2 p){
  vec2 a=(p+vec2(${bn}.,${gn}.))*(3.14159265359/span);
  vec4 k=cos(mapPhase(a))*vec4(.153,.113,.148,-.053)*3.14159265359;
  vec2 dx=vec2(1.,0.)+${vn}*vec2(1.68*k.x+1.32*k.y,-.89*k.z+2.28*k.w);
  vec2 dy=vec2(0.,1.)+vec2(.8125*k.x-.5*k.y,.25*k.z+1.75*k.w);
  return vec4(dx,dy/max(.1,cos(p.x/R)));
}
vec3 mapping(vec2 p){
  p+=vec2(${bn}.,${gn}.);
  vec2 a=p*(3.14159265359/span);
  vec4 wave=sin(mapPhase(a))*vec4(.153,.113,.148,-.053);
  vec2 shift=vec2(wave.x+wave.y,wave.z+wave.w);
  float mass=.58*sin(.82*a.x+.6875*a.y)+.36*cos(1.12*a.x-.3125*a.y)+.24*cos(2.19*a.x+.5*a.y);
  float basin=1.-smoothstep(94000.,184000.,length(p));
  float cutoff=110.+3180.*basin+max(0.,mass)*1270.+smoothstep(625000.,742000.,abs(p.x))*3500.;
  vec2 addr=.5+p/span+vec2(${ui}.0,${hi}.0)+shift;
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
  vec2 relative=xy-vec2(0.,${yn}.);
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
${Mc}
float fieldHeight(vec2 xy,vec3 m,float level){
  float height=naturalHeight(xy,m,level);
  return harborActive>.5?estuary(bayPoint(xy),height,level):height;
}
float heightAt(vec2 xy,float level){
  vec3 m=distance(xy,vec2(0.,${yn}.))>16200.&&marginOf(alpineCoord(xy))<join?mapping(xy):vec3(0.);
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
`;function e4(t){const e=new S0(1,1,{minFilter:L1,magFilter:L1,depthBuffer:!1}),a=new za,o=new We(new Kn(2,2),new Me({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:`
      void main(){gl_Position=vec4(position,1.);}
    `,fragmentShader:`
    ${bo}
    ${b1}
    ${Vs}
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
    }`}));return o.frustumCulled=!1,{texture:e.texture,read(s){const r=s.getRenderTarget();s.setRenderTarget(e),s.render(o,a),s.setRenderTarget(r)}}}const Xi=`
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
`,Yi=`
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
`;function t4(t){const o=new Ie,s=new x1,r=new S0(256,256,{depthBuffer:!1}),f=new y0;let u=-1/0;const d={standOrigin:{value:f},standMap:{value:r.texture}},c=new za,l=new We(new Kn(2,2),new Me({uniforms:{...t,standOrigin:d.standOrigin},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
    void main(){ st=uv; gl_Position=vec4(position,1.); }`,fragmentShader:`
    ${bo}
    ${b1}
    ${Vs}
    ${Xi}
    ${Yi}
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
    }`}));return l.frustumCulled=!1,{uniforms:d,refresh(n){const{cartesian:i,solar:h,climate:p,terrainTime:b}=t,m=b.value;if(u<=m&&m-u<1.4&&f.distanceToSquared(i.value)<320**2&&s.equals(p.value)&&o.distanceToSquared(h.value)<1e-6)return;f.copy(i.value).divideScalar(16).round().multiplyScalar(16),s.copy(p.value),o.copy(h.value),u=m;const v=n.getRenderTarget();n.setRenderTarget(r),n.render(l,c),n.setRenderTarget(v)}}}function o4(t,e,a,o){const s=ce(18017),r=j(.014,.412,.031);t(j(-.024,-.171,-.03),j(.011,.23,-.013),.041,.024,7),t(j(.011,.222,-.013),r,.025,.022,7);function f(u,d,c){const l=s(0,Z);c=Math.round(c*1.466);for(let n=0;n<c;n++){const i=(n+s(.09,.89))/c,h=l+n*2.399963+s(-.138,.138),p=j(Math.cos(h),0,Math.sin(h)),b=j(-p.z,0,p.x),m=s(.04,.33)+i*1.31,v=.137+Math.pow(i,1.8)*2.32+s(0,.36),w=d*s(.73,1.25)*(1-.41*i*i),k=w*s(.023,.044),z=s(-.72,.68),S=u.clone().addScaledVector(p,.014);S.y-=i*.093;const T=2+i*.738+s(-.062,.062);for(let R=0;R<=4;R++){const M=R*.25,x=m+M*v,y=p.clone().multiplyScalar(Math.sin(x));if(y.y=Math.cos(x),R>0){const E=x-.125*v;S.addScaledVector(p,.25*w*Math.sin(E)),S.y+=.25*w*Math.cos(E),S.addScaledVector(b,z*M*w*.058)}const g=b.clone().applyAxisAngle(y,z*M),A=g.clone().cross(y),C=k*(1-.992*M*M),D=a.length/3;for(const E of[-1,1]){const U=S.clone().addScaledVector(g,E*C),L=A.clone().addScaledVector(g,E*.36).normalize();e(U,L,(E+1)*.5,M,T)}R>0&&o.push(D-2,D-1,D,D,D-1,D+1)}}}for(const[u,d,c,l,n]of[[-.156,.707,.134,.28,68],[.176,.764,-.023,.226,61],[-.017,.969,-.136,.293,93],[.088,.564,.136,.195,49]]){const i=j(u,d,c),h=j(u*.54,d*.58+.145,c*.86);t(r,h,.016,.021,6),t(h,i,.021,.014,6),f(i,l,n)}for(let u=0;u<7;u++){const d=u*2.4,c=j(.079*Math.sin(d),-.026,.079*Math.cos(d)),l=j(Math.sin(d)*s(.124,.238),s(.244,.517),Math.cos(d)*s(.126,.251)),n=l.clone().add(j(.086,s(.013,.079),-.029));t(c,l,.0011,817e-6,3),t(l,n,826e-6,51e-5,3);for(let i=0;i<19;i++){const h=l.clone().lerp(n,i/19),p=i*.737+u,b=h.clone().add(j(s(.017,.055),s(-.024,.035),Math.cos(p)*.029)),m=j(Math.sin(p)*.00293,.00216,Math.cos(p)*.00291),w=b.clone().sub(h).normalize().clone().cross(m).normalize(),k=a.length/3;for(let z of[-1,1])e(h.clone().addScaledVector(m,z*.32),w,.5*z+.5,.33,3.11),e(b.clone().addScaledVector(m,z),w,.5*z+.5,.95,3.11);o.push(k,k+1,k+2,k+2,k+1,k+3)}}for(let u=0;u<6;u++){const d=2.4*u;f(j(.147*Math.sin(d),.073,.16*Math.cos(d)),s(.133,.27),32)}}function a4(){const t=document.createElement("canvas");t.width=t.height=1536;const e=t.getContext("2d");e.scale(2,2);const a=ce(6599);for(let s=0;s<4;s++){let f=function(u,d,c,l,n){const i=Math.sin(c),h=-Math.cos(c),p=i*l,b=h*l;e.lineWidth=.8+n*n*.21,e.strokeStyle=r(74,110,8),e.beginPath(),e.moveTo(u,d),e.quadraticCurveTo(u+p*.53+l*.042,d+b*.5,u+p,d+b),e.stroke();const m=n>1?6:n?5:9;for(let v=0;v<m;v++){const w=.15+.85*((v+a(.12,1))/m),k=v%2?1:-1,z=c+k*a(.32,1.26),S=u+p*w,T=d+b*w;if(n>0){if(n>1&&a()<.141)continue;f(S,T,z*.853,l*a(.44,.82)*(1.08-w*.54),n-1)}else{const R=a(.39,1.31)*(.71+.32*w),M=a(1.92,5.33)*(s===0?.66:1),x=a(48,228),y=a(121,249),g=a(.82,2.34),A=Math.sin(5.7*S)*.26*g;e.save(),e.translate(S,T),e.rotate(z-Math.PI*.5);for(let C of[-1,1]){const D=g*C*(1+.18*Math.cos(T+C));e.fillStyle=r(157*R*(1+C*.119),x*(1+C*.226),y),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.57*M,D*.87+A,1.26*M,D*1.29,2.21*M,A),e.quadraticCurveTo(M,A*.11,0,0),e.fill()}e.strokeStyle=r(199*R,x*1.25,y*.76),e.lineWidth=.43,e.beginPath(),e.moveTo(-.21,0),e.quadraticCurveTo(M,A*.11,2.19*M,A),e.stroke(),e.restore()}}};e.save(),e.translate(s%2*384,Math.floor(s/2)*384),e.beginPath(),e.rect(4,4,376,376),e.clip();const r=(u,d,c)=>"rgb("+[u,d,c].map(Math.floor).join(",")+")";f(192,382,a(-.074,.074),224,3),s===2&&f(192,378,(s%2?1:-1)*.61,170,3),e.restore()}const o=new ks(t);return o.anisotropy=4,o}function s4(t,e=!1,a=!1){const o=ce(95053),s=[],r=[],f=[],u=[],d=(p,b,m,v,w)=>{s.push(...p.toArray()),r.push(...b.toArray()),f.push(m,v,w)},c=j(0,1,0),l=ce(32145);function n(p,b,m,v,w=4){const k=b.clone().sub(p),z=k.length(),S=k.normalize(),T=j().crossVectors(S,Math.abs(S.z)<.8?j(0,0,1):c).normalize(),R=j().crossVectors(S,T).normalize(),M=w>5?7:w===5?5:m>=.005?2:1;let x=s.length/3;for(let y=0;y<=M;y++){const g=y/M,A=Math.sin(g*Math.PI),C=A*z,D=p.clone().lerp(b,g).addScaledVector(T,C*l(-.084,.084)).addScaledVector(R,C*l(-.067,.067)),E=(m+(v-m)*g)*(1+A*l(-.23,.22));for(let U=0;U<=w;U++){const L=Z*U/w,V=T.clone().multiplyScalar(Math.cos(L)).addScaledVector(R,Math.sin(L));if(d(D.clone().addScaledVector(V,E),V,U/w,g*z/Math.max(.03,6*m),-1),y&&U<w){let N=x+U;u.push(N-w-1,N,N-w,N-w,N,N+1)}}x+=w+1}}function i(p,b,m,v,w){const k=b.clone().cross(c).normalize().applyAxisAngle(b.clone().normalize(),v),z=k.clone().cross(b).normalize(),S=s.length/3,T=o(-.23,.27),R=.44+o(.11,.58);for(let M=0;M<=2;M++)for(let x=0;x<=2;x++){const y=x*.5-.5,g=M*.5,A=p.clone().addScaledVector(b,g).addScaledVector(k,y*m).addScaledVector(z,(y*y*T*2+.073*Math.sin(g*Math.PI))*m).addScaledVector(c,-.13*g*g*m),C=z.clone().addScaledVector(k,-4*y*T).addScaledVector(c,g*.24).normalize();if(d(A,C,(w%2+x*.5)/2,(Math.floor(w/2)+g)/2,R*(.82+.33*g)),x<2&&M<2){const D=S+M*3+x;u.push(D,D+1,D+3,D+3,D+1,D+4)}}}const h=p=>j(.025*Math.sin(10*p),p,.037*Math.sin(p*6.1));if(a)o4(n,d,s,u);else{const p=[-.32,.028,.16,.31,.46,.62,.81,.98],b=[.041,.022,.017,.013,.011,.009,.006,.0018];if(e)for(let m=0;m<10;m++){const v=m*2.399,w=j(Math.cos(v),0,Math.sin(v)),k=j(-w.z,0,w.x),z=w.clone().multiplyScalar(o(.17,.62)).addScaledVector(c,o(.27,.74));n(j(0,-.08,0),z,.014,.004,3);for(let S=0;S<5;S++){const T=w.clone().multiplyScalar(o(.13,.39)).addScaledVector(c,o(.12,.54)).addScaledVector(k,o(-.29,.29));i(z.clone().multiplyScalar(.28+.18*S),T,o(.39,.78),o(0,Math.PI),S%4)}}else{const m=[],v=ce(2831);for(let z=0;z<7;z++){const S=Z*z/7+v(-.29,.23),T=h(v(.051,.098)),R=j(Math.cos(S),0,Math.sin(S)).multiplyScalar(v(.047,.086));R.y=v(.002,.023),n(T,R,v(.011,.021),.0092,7);for(let M of[-1,1]){const x=S+M*v(.2,.84),y=j(Math.cos(x),0,Math.sin(x)).multiplyScalar(v(.039,.086)).add(R);y.y=v(-.037,-.017),n(R,y,M>0?.009:.006,.0019,5)}}for(let z=0;z<19;z++){let S=(z+.47)/19;const T=z*2.399+o(-.204,.204),R=.251+S*.61+o(-.022,.022);m.push(R);const M=h(R),x=o(.18,.309)*Math.pow(Math.sin(Math.PI*S*.855+.364),.56),y=j(Math.sin(T),0,Math.cos(T)),g=j(y.z,0,-y.x),A=M.clone().addScaledVector(y,x*.48).addScaledVector(c,o(.029,.138)),C=A.clone().addScaledVector(y,x*.42).addScaledVector(g,o(-.039,.039)).addScaledVector(c,o(.036,.125));n(M,A,.0113*(1-.48*S),.0064*(1-.58*S),5);const D=A.clone().addScaledVector(g,(z%2?1:-1)*.078).addScaledVector(c,.116);n(A,D,.0037,.00143,3);for(let E=0;E<3;E++){const U=D.clone().addScaledVector(y,.067).addScaledVector(g,(E-1)*.087).addScaledVector(c,.078);n(D,U,.00151,36e-5,3),i(U,y.clone().multiplyScalar(.073).addScaledVector(g,(E-1)*.088).addScaledVector(c,.124),.183,z*2.64+E*1.214,z%4)}n(A,C,.0057*(1-.49*S),.002,3);for(let E=0;E<3;E++){let U=A.clone().lerp(C,E*.5);const L=y.clone().addScaledVector(g,(E-1)*o(.58,1.55)).normalize(),V=o(.099,.173),N=U.clone().addScaledVector(L,V*.68).addScaledVector(c,o(.021,.066));n(U,N,.0031,88e-5,3);const B=N.clone().addScaledVector(L,.077).addScaledVector(g,-.096+.087*E);n(N,B,.00172,29e-5,3);for(let P=0;P<3;P++){const F=N.clone().lerp(U,.91-P*.208),q=L.clone().multiplyScalar(o(.55,1.23)).addScaledVector(c,o(-.47,.92)).addScaledVector(g,o(-.91,.91)),I=o(.089,.175);i(F,q.normalize().multiplyScalar(I),I*o(.81,1.3),P*1.775+o(-.91,.91),Math.floor(o(0,4)))}}}const w=14,k=p.concat(m).sort((z,S)=>z-S);for(let z=0;z<k.length;z++){let S=k[z],T=h(S),R=Math.max(1,p.findIndex(x=>x>=S));const M=se.lerp(b[R-1],b[R],(S-p[R-1])/(p[R]-p[R-1]));for(let x=0;x<=w;x++){let y=Z*x/w,g=j(Math.cos(y),0,Math.sin(y)),A=s.length/3;d(T.clone().addScaledVector(g,M*(1+.14*Math.sin(y*5+S*33)+.083*Math.sin(3*y-S*13))),g,x/w,S*6,-1),x<w&&z<k.length-1&&u.push(A,A+w+1,A+1,A+1,A+w+1,A+w+2)}}}}t.setAttribute("position",new Te(s,3)),t.setAttribute("normal",new Te(r,3)),t.setAttribute("growth",new Te(f,3)),t.setIndex(u)}const Sa=`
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
}`;function n4(t,e,a,o,s){const r=new Qn,f=new We(o,a);f.frustumCulled=!1,r.add(f);const u=new We(s.list.caster,s.caster);u.frustumCulled=!1,r.add(u);const d=new S0(1024,1024,{format:ya,type:v1,minFilter:L1,magFilter:L1}),c=new za(-35,35,35,-35,.05,160),l=new v0,n=j(),i=j(),h=j(),p=new ze;let b=-1/0,m=!1,v=1/0;const w=j(),k=j(),z=new y0;return function(T){const{solar:R,planetUp:M,terrainBase:x,cartesian:y,craftHeight:g,shadeMap:A,groveVP:C,mapGain:D,mapEast:E,mapNorth:U}=t;if(D.value=0,!e.visible||R.value.dot(M.value)<.025)return;const L=t.terrainTime.value;if(D.value=1-se.smoothstep(g.value,58,89),L>=b&&L-b<1/30&&z.equals(y.value)&&k.equals(x.value)&&w.equals(R.value)&&v===t.altitude.value&&m===s.stand.visible)return;b=L,v=t.altitude.value,m=s.stand.visible,z.copy(y.value),w.copy(R.value),k.copy(x.value),c.up.copy(Math.abs(R.value.dot(M.value))>.95?U.value:M.value),i.crossVectors(c.up,R.value).normalize(),h.crossVectors(R.value,i);const V=n.copy(x.value).addScaledVector(M.value,-g.value+6);for(const P of[i,h]){const F=y.value.x*E.value.dot(P)+y.value.y*U.value.dot(P),q=70/1024;V.addScaledVector(P,Math.round(F/q)*q-F)}c.position.copy(V).addScaledVector(R.value,80),c.lookAt(V),c.updateMatrixWorld(),p.makeScale(1/35,1/35,-1/160),C.value.multiplyMatrices(p,c.matrixWorldInverse);const N=T.getClearAlpha(),B=T.getRenderTarget();T.getClearColor(l),T.setRenderTarget(d),T.setClearColor(16777215,1),T.clear(),u.visible=s.stand.visible,T.render(r,c),T.setRenderTarget(B),T.setClearColor(l,N),A.value=d.texture}}const Zi=t=>.163*t-3.68*(1-Math.cos(.234*Math.max(0,t-4.7))),rn=t=>16.21-.028*Math.max(0,-t-3)**2-.023*Math.max(0,t-15)**2;function Ji(t){return .307*t+.391*Math.sin(1.24*t)+.216*Math.sin(2.769*t)}function el(t,e,a){if(t<76||t>138||e<684016||e>684069)return!1;const o=t-112;if(o>-12&&o<25&&Math.abs(e-684056+Zi(o))<(a?2.01:1.96))return!0;const s=t-108;return s<9&&s>-31&&Math.abs(e-684041+Ji(s))<(a?2.19:1.87)}const r4=`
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
}`;function i4(t,e){const a=new ae,o=ce(21995),s=4801856,r=8159864,f=5393986,u=(l,n,i)=>[l,rn(l)+i,n+Zi(l)];for(let l=-74;l<160;l++){const n=l*.15;a.box(...u(n+.075,0,-.046),.145,.092,2.39,ne(6903625,o(.58,1.173)),[0,0,Math.atan((rn(n+.15)-rn(n))/.15)]);for(const i of[-1,1])l%2===0&&a.tube(...u(n+.071,i*1.027,.002),.011,.004,8087893,7,[Math.PI/2,0,0])}for(let l=-7;l<16;l++){const n=1.5*l;a.box(...u(n,0,-.149),.134,.147,2.69,s);for(const i of[-1,1]){const h=1.164*i;for(let p=0;p<3;p++){const b=n+.5*p;for(const[m,v,w,k]of[[-.177,.153,s,.185],[.119,.059,f,.055],[1.041,.059,s,.062],[1.096,.049,r,.037]])a.beam(u(b,h,m),u(b+.5,h,m),v,w,k)}a.box(...u(n,h,-1.25),.129,2.58,.137,ne(3157029,.86)),a.box(...u(n,h,.501),.084,1.109,.104,ne(7623994,o(.68,1.06))),a.box(...u(n,h,1.035),.099,.058,.123,s),a.box(...u(n,h,.103),.086,.206,.136,f);for(const p of[.051,.162,.971])a.tube(...u(n,h-.053*i,p),.014,.038,r,7);for(let p=1;p<14;p++){const b=n+1.5*p/14;a.box(...u(b,h,.58),.011,.924,.011,ne(6182729,o(.68,1.09)))}}}const d=new Me({uniforms:e,side:Ct,vertexColors:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      ${bo}
      ${b1}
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
      ${Sa}
      ${js}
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
      }`}),c=a.mesh(t,d,!1);return c.frustumCulled=!1,l=>{const n=e.cartesian.value;c.visible=l.altitude<182&&Math.abs(n.x-112)<207&&Math.abs(n.y-684056)<202}}function l4(t,e){const a=[],o=[],s=[],r=[],f=ce(321375);function u(i,h,p,b,m){a.push(i.x,i.y,i.z),o.push(h.x,h.y,h.z),s.push(p,b,m)}function d(i,h,p,b=1){const m=new Bo(i.map(([R,M,x])=>j(R,x,-M))),v=m.getLength(),w=Math.min(63,Math.ceil(v*(b===1?11:6))+2),k=m.computeFrenetFrames(w,!1),z=m.getSpacedPoints(w),S=b===1?17:9,T=f(0,11.8);for(let R=0;R<=w;R++){const M=R/w,x=k.normals[R],y=k.binormals[R];let g=a.length/3;const A=(h+(p-h)*M)*(.979+.099*Math.sin(29*M+T)+f(-.04,.04)),C=[];for(let D=0;D<=S;D++){const E=D/S*Z,U=x.clone().multiplyScalar(Math.cos(E)).addScaledVector(y,Math.sin(E)),L=.095*Math.sin(E*4+.81*R)+.104*Math.sin(E*7+M*8+T),V=z[R].clone().addScaledVector(U,A*(1+L));if(u(V,U,T+D/S,v*M/(.159+6*h),0),C.push({p:V,n:U}),R<w&&D<S){const N=g+D;r.push(N,N+S+1,N+1,N+1,N+S+1,N+S+2)}}z[R].knots=C}for(const R of z)for(const{p:M,n:x}of R.knots)if(!(x.y<-.18||f()>.51+.61*x.y))for(let y=0;y<(b===1?9:3);y++){const g=M.clone().addScaledVector(x,-.008);g.x+=f(-.033,.033),g.z+=f(-.041,.041);const A=f(.0015,.0076),C=g.clone().addScaledVector(x,f(.011,.068));C.y+=f(-.051,.021),C.x+=f(-.023,.027);const D=a.length/3,E=f(.313,1.19);u(g,x,T,0,E*.4),u(C,x,T,1,E),u(g.add(j(A,.001,-A*.71)),x,T,0,E*.451),r.push(D,D+1,D+2)}}d([[118.03,56.92,14.65],[117.831,56.903,16.59],[117.519,57.079,17.96],[117.211,57.512,19.2],[117.321,58.123,23.89],[118.61,59.024,25.36]],.276,.102),d([[117.39,57.26,18.38],[116.75,58.42,18.71],[115.71,58.67,18.955],[115.3,58.98,19.57]],.096,.008,2),d([[117.29,57.449,19.11],[118.59,56.72,19.63],[118.956,54.5,20.212],[119.8,53.9,20.741]],.163,.019,2),d([[121.5,53.11,14],[121.77,53.64,16.91],[121.72,53.174,19.34],[121.951,52.814,22.71],[120.66,52.56,26.24]],.322,.065),d([[145.45,85.51,14.421],[144.47,85.52,15.492],[143.55,85.54,15.754],[143.02,85.382,15.391],[142.52,85.63,15.248],[141.889,85.442,15.03],[141.06,85.82,14.683]],.17,.063),d([[143.41,85.509,15.624],[143.641,85.127,16.497],[143.47,84.84,17.05],[142.941,84.64,17.456],[142.79,84.021,18.279]],.078,.021),d([[143.477,84.84,17.05],[143.163,84.704,16.772],[142.875,84.506,16.677],[142.51,84.083,16.323]],.046,.009,2),d([[142.27,85.55,15.145],[141.934,85.12,15.27],[141.168,85.35,15.396],[140.83,85.98,15.149]],.044,.011,2),d([[104.102,45.52,11.87],[103.696,44.61,12.89],[103.522,43.337,12.659],[103.972,42.493,12.461],[103.471,41.74,11.99]],.181,.098),d([[103.51,43.471,12.69],[104.036,43.481,13.212],[104.05,44.271,13.63],[104.22,45.14,13.693],[104.642,45.16,13.41]],.103,.037),d([[103.521,43.337,12.659],[103.41,42.873,12.973],[102.811,42.06,13.142],[102.371,41.812,13.99]],.071,.011,2);const c=new P0;c.setIndex(r);for(const[i,h]of[["position",a],["normal",o],["basis",s]])c.setAttribute(i,new Te(h,3));const l=new Me({uniforms:e,side:Ct,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    ${bo}
    ${b1}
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
    ${Sa}
        ${js}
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
    }`}),n=new We(c,l);return n.frustumCulled=!1,t.add(n),i=>{const{x:h,y:p}=e.cartesian.value;n.visible=i.altitude<103&&Math.abs(h-119)<105&&Math.abs(p-684058)<105}}function c4(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d"),a=ce(8991);function o(r,f,u){return"rgb("+Math.floor(r)+","+Math.floor(f)+","+Math.floor(u)+")"}for(const r of[-1,1])for(let f=0;f<63;f++){const u=(f+a(.1,.85))/64,c=208*((.173+.827*Math.pow(Math.sin(Math.PI*u),.53))*(.78+.69*(1-u)))*a(.84,1.1),l=a(-18,12),n=24+68*u+a(-7,9),i=907-854*u,h=a(.64,1.05);for(let p=0;p<31;p++){const b=p/31,m=1-b,v=256+r*c*b,w=i-n*b+l*b*m*4;for(const k of[-1,1]){const z=(8.7+2.1*k)*Math.pow(m,.27)*a(.69,1.14),S=h*a(.79,1.16);e.beginPath(),e.moveTo(v,w+k),e.quadraticCurveTo(v+r*2,w+z*k*.753,v+r*z*1.52,w+z*k),e.quadraticCurveTo(v+r*9.46,w+k*z*.47,v+r*5,w-1),e.fillStyle=o((187-39*k)*S,128+r*k*61,156*S+46*b),e.fill()}}e.beginPath(),e.moveTo(256,i),e.quadraticCurveTo(256+r*c*.5,i-.5*n+2*l,256+r*c,i-n),e.strokeStyle=o(214*h,112,170),e.lineWidth=2.46,e.stroke()}e.fillStyle=o(187,129,211),e.beginPath(),e.moveTo(249,1023),e.lineTo(256,21),e.lineTo(263,1023),e.fill();for(let r=0;r<109;r++){const f=a(-166,166),u=768+f*.428,d=a(14,569),c=a(-71,71),l=a(.353,1.03),n=a(1.81,6.53);e.beginPath(),e.moveTo(u-n,1024),e.bezierCurveTo(u+c,589,747+f,d+138,768+f,d),e.bezierCurveTo(747+f+n,d+138,u+c+n*1.28,589,u+n,1024),e.fillStyle=o(196*l,a(23,221),a(51,231)),e.fill()}const s=new ks(t);return s.anisotropy=2,s}function f4(t){const e=new ka,a=ce(t?719:463),o=[],s=[],r=[],f=t?9:15,u=t?4:10;for(let d=0;d<f;d++){const c=(d+.51)/f,l=d*2.39996+a(-.193,.193),n=(1-.87*c**3)*a(.821,1.221),i=t?.528:a(.153,.242)*(.79+.29*n),h=.91+.575*c,p=(1-c)*a(.914,1.22),b=a(-.61,.761),m=o.length/3;for(let v=0;v<=u;v++){const w=v/u,k=(.61*w*w+.42*w)*n,z=(t?-.16:.07)+w*h+Math.sin(w*Math.PI)*p*.54-p*w**3*.78,S=l+w*w*.179*b;for(let T=0;T<3;T++){const R=(T-1)*i,M=z+R*b+Math.abs(R)*(t?.37:-.27);if(o.push(Math.cos(S)*k-Math.sin(S)*R,M,Math.sin(S)*k+Math.cos(S)*R),s.push(.25*T+(t?.5:0),w,c),v<u&&T<2){const x=m+v*3+T;r.push(x,x+3,x+1,x+1,x+3,x+4)}}}}return e.setAttribute("position",new Te(o,3)),e.setAttribute("parts",new Te(s,3)),e.setIndex(r),e}const d4=`
#include <common>
#include <logdepthbuf_pars_vertex>
${bo}
${b1}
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
}`,u4=`
#include <common>
#include <logdepthbuf_pars_fragment>
${Sa}
    ${js}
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
}`;function Wr(t,e,a){const o=f4(a),s=new No(new Float32Array(4*(a?681:212)),4);s.setUsage(C0),o.setAttribute("plant",s);const r=new Me({uniforms:e,vertexShader:d4,fragmentShader:u4,defines:a?{SEDGE:1}:{},side:Ct}),f=new We(o,r);f.visible=f.frustumCulled=!1,f.renderOrder=49,t.add(f);let u=0;function d(l,n,i,h){u<s.count&&s.setXYZW(u++,l,n,i,h)}function c(){o.instanceCount=u,s.clearUpdateRanges(),u&&s.addUpdateRange(0,u*4),s.needsUpdate=!0,u=0}return{mesh:f,put:d,submit:c}}function h4(t,e){const a={...e,blades:{value:c4()}},o=Wr(t,a,!1),s=Wr(t,a,!0),r=ce(67315);for(let d=0;d<665;d++){const c=r(d<240?-9:-30,d<240?2:7),l=d%2?1:-1,i=.652+.14*Math.sin(4.41*c)+.204*Math.sin(c*2.07)+r(.159,1.37)**2*1.43;s.put(108+c,684041-Ji(c)+l*i,r(.248,.657),r())}s.submit();let f,u;return d=>{const{x:c,y:l}=a.cartesian.value,n=d.altitude<863&&d.clearance<28;if(s.mesh.visible=n&&Math.abs(l-684041)<37&&Math.abs(c-101)<45,o.mesh.visible=n,!n)return;const i=Math.floor(c/3.59),h=Math.floor(l/3.59);if(f===i&&u===h)return;f=i,u=h;const p=(b,m,v,w)=>{Math.abs(b-c)<25&&Math.abs(m-l)<25&&o.put(b,m,v,w)};for(let b=i-6;b<=i+6;b++)for(let m=h-6;m<=h+6;m++){const v=ce(Math.imul(b,73856093)^Math.imul(m,19349663)),w=(b+v())*3.59,k=(m+v())*3.59;if(el(w,k,!0))continue;const z=.217+.94*v()**2;p(w,k,z,v()),v()<.18&&p(w+.5,k-.64,z*.681,v())}p(141.69,684083.64,1.255,.119),p(144.41,684084.51,.777,.42),p(144.452,684085.724,.607,.521),p(141.413,684085.719,.327,.861),p(142.98,684082.31,1.09,.72),p(105.3,684039.24,1.34,.317),p(101.62,684041.02,1.49,.75),p(99.63,684045.45,1.313,.51),p(115.921,684058.2,.982,.212),p(104.37,684040.21,1.547,.696),p(102.231,684043.617,1.224,.94),o.submit()}}const tl=12,ms=8,X1=lo/ms,Hr=co/ms;function p4(t){const e=new Int16Array(X1*Hr);for(let s=0,r=0;s<co;s++){const f=(s>>3)*X1;for(let u=0;u<lo;u+=ms){let d=0;for(let l=0;l<ms;l++)d=Math.max(d,t[r++]);const c=f+(u>>3);e[c]=Math.max(e[c],d)}}const a=new Uint16Array(F0.width);for(let s=0;s<a.length;s++)a[s]=F0.origin[0]+s/F0.scale[0]>>3;for(let s=0,r=lo*co;s<F0.height;s++){const f=(F0.origin[1]+s/F0.scale[1]>>3)*X1;for(let u=0;u<a.length;u++){const d=f+a[u];e[d]=Math.max(e[d],t[r++])}}const o=s=>1-Math.abs(s-2*Math.floor(s*.5)-1);return function(r,f,u){if(r>=Mt.west-u&&r<=Mt.west+F0.width*Mt.step+u&&f<=Mt.north+u&&f>=Mt.north-F0.height*Mt.step-u||Math.abs(r)<21100+u&&Math.abs(f-yn)<21100+u)return!0;r+=bn,f+=gn;const d=r*Math.PI/Zo,c=f*Math.PI/Zo,l=xn+(d-xn)*vn,n=o(.5+r/Zo+ui+.153*Math.sin(.8125*c+1.68*l)+.113*Math.sin(l*1.32-c*.5))*(lo-1),i=o(.5+f/Zo+hi+.148*Math.sin(.25*c-.89*l)-.053*Math.sin(1.75*c+2.28*l))*(co-1),h=u*2.09*lo/Zo+2,p=u*1.74*co/Zo+2,b=Math.max(0,n-h>>3),m=Math.min(X1-1,n+h>>3),v=Math.max(0,i-p>>3),w=Math.min(Hr-1,i+p>>3);for(let k=v;k<=w;k++)for(let z=b;z<=m;z++)if(e[k*X1+z]>=108)return!0;return!1}}function m4(t,e,a,o,s,r){const f=tl,u=Math.ceil(a/f),d=f*f,c=new No(new Float32Array(2*u*u),2,!1,d);c.setUsage(C0),t.setAttribute("tileOrigin",c);let l=1/0,n=1/0;const i=e*(f*.5+1),h=Math.SQRT2*i;return function(b,m){const v=Math.floor(b/e),w=Math.floor(m/e);if(v===l&&w===n)return;l=v,n=w;let k=0;for(let z=0;z<u;z++)for(let S=0;S<u;S++){const T=S*f-(a>>1),R=z*f-(a>>1),M=e*Math.hypot(T+f*.5,R+f*.5);M>s+h||M<o*.72-h||r((v+T+f*.5)*e,(w+R+f*.5)*e,i)&&c.setXY(k++,T,R)}t.instanceCount=k*d,k&&(c.needsUpdate=!0)}}function x4(t,e,a,o,s,r,f,u=!1){function d(T){const R=new No(new Float32Array(a*a*2),2);return R.setUsage(C0),T.setAttribute("trunkCell",R),R}const c=d(e),l=new ka;l.setIndex(e.index);for(const T of["normal","position","growth"])l.setAttribute(T,e.attributes[T]);const n=d(l),i=new zs,h=new ze,p=new Ie,b=new Ms(p,u?7.89:r?5.7:20.5),m=(T,R,M)=>{T.instanceCount=M,R.clearUpdateRanges(),M&&R.addUpdateRange(0,2*M),R.needsUpdate=!0},v=new ze,w=new y0,k=new Ie;let z=1/0;function S(T){const R=t.cartesian.value,M=Math.cos(R.x/k0),x=t.mapEast.value,y=t.mapNorth.value,g=t.planetUp.value;if(h.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),v.equals(h)&&w.equals(R)&&k.equals(t.terrainBase.value)&&z===t.altitude.value)return;v.copy(h),w.copy(R),k.copy(t.terrainBase.value),z=t.altitude.value;const A=Math.floor(R.x/o)-a/2,C=Math.floor(R.y/o)-a/2;let D=0,E=0;i.setFromProjectionMatrix(h);const U=(s+1.1)**2;for(let L=0;L<a;L++)for(let V=0;V<a;V++){const N=A+V,B=C+L,P=Math.imul(N,1597334677),F=Math.imul(B,3812015801),q=Math.imul(N+B,2246822519),I=Math.imul(F^P>>>16,3266489917),$=Math.imul(q^F>>>16,668265263),O=Math.imul(P^q>>>16,198491317),K=(Math.imul(I^O>>>13,2246822519)>>>0)/4294967295,Y=(Math.imul($^I>>>13,2246822519)>>>0)/4294967295,Q=(N+K)*o,W=(B+Y)*o,G=Q-R.x,J=W-R.y;if(G*G+J*J>U||el(Q,W,r||u))continue;const ee=as(f,Q,W);ee<-1.5||ee>(r?932:1217)||u&&(ee<-.54||ee>23.4||K<.46)||(r||n.setXY(E++,N,B),p.copy(t.terrainBase.value).addScaledVector(x,G).addScaledVector(y,J*M).addScaledVector(g,ee-t.altitude.value+(u?3.2:r?1.2:8)),i.intersectsSphere(b)&&c.setXY(D++,N,B))}m(e,c,D),r||m(l,n,E)}return{caster:l,select:S}}function v4(){const t=document.createElement("canvas"),e=t.getContext("2d"),a=256;t.width=a*4,t.height=a*2;const o=ce(7133),s=(d,c,l)=>"rgb("+Math.round(d*255)+","+Math.round(c*255)+","+Math.round(l*255)+")";function r(d,c,l,n,i,h){e.strokeStyle=h,e.lineWidth=i,e.beginPath(),e.moveTo(d,c),e.lineTo(l,n),e.stroke()}function f(d,c,l,n,i,h){e.fillStyle=h,e.beginPath(),e.ellipse(d,c,l,n,i,0,Z),e.fill()}for(let d=0;d<8;d++){if(e.setTransform(1,0,0,1,d%4*a,Math.floor(d/4)*a),e.save(),e.beginPath(),e.rect(1,1,a-2,a-2),e.clip(),d<5){const c=d>1,l=o(-14,14),n=h=>128+l*(1-h/249)+Math.sin(h*.052)*2.12;for(let h=244;h>22;h-=4)r(n(h),h,n(h-5),h-5,.6+h*.022,s(.13,.26,.64));const i=[];for(let h=0;h<108;h++){const p=(h+.5)/108,b=h*2.399,m=21+p*(c?187:156),v=o(.44,1)*(c?86*p**.76:87*Math.sin(p*2.96)**.66),w=n(m)+v*Math.cos(b),k=v*Math.sin(b);r(n(m+28),m+28,w,m,o(1,2.5),s(.17,.32,.47)),i.push({x:w,y:m,z:k,r:v,a:b})}i.sort((h,p)=>h.z-p.z);for(const{x:h,y:p,z:b,a:m}of i){const v=o(.62,1.23)*(c?8:16),w=o(.58,.88)*(1-p*.0021)+b*.0014,k=Math.cos(m);f(h,p,v,v*.81,.12,s(.46*w,.5+.32*k,0));for(let z=0;z<115;z++){const S=o(0,Z),T=o(.06,1.45)*Math.cos(S),R=o(.03,1.27)*Math.sin(S),M=h+T*v*1.24,x=p+R*v+(c?T*k*3.8:0),y=o(.61,1.3)*w*(.89-.59*R);f(M,x,o(.7,4.4),o(.63,2.64),S,s(y,.5+k*.25+T*.21,o(0,.16)))}}}else for(let c=0;c<234;c++){const l=o(-1,1),n=128+o(-42,42),i=o(70,218)*(1-.35*Math.abs(l)),h=.47+c/421;let p=n,b=249;for(let m=1;m<=7;m++){const v=m/7,w=n+l*(24*v+65*v*v)+12*v,k=249-v*i+Math.abs(l)*v*v*o(9,26);r(p,b,w,k,o(1.5,4.4)*(1.07-v*.92),s(h*(.23+.82*v),.5+l*.35,.29+o(0,.32))),p=w,b=k}d>5&&c%10===0&&f(p,b,2,o(7,15),l*.41,s(.93,.53,.94))}e.restore()}const u=new ks(t);return u.anisotropy=2,u}const b4=`
#include <common>
#include <logdepthbuf_pars_vertex>
${bo}
${b1}
${Di}
${Ri}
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
    const int batch=${tl};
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
}`,g4=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D atlas;
varying vec3 world;
#ifndef CAST
  ${Sa}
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
}`;function y4(t,e,a){const o=t4(e),s=p4(a),r=i4(t,e),f=l4(t,e),u=h4(t,e),d=e.streetAtlas;d.value=v4();const c={value:a4()},l=[];function n(T,R,M,x,y,g){const A=new ka,C=T==="SHRUB",D=T==="STRAND",E=T==="GROVE"||C||D;if(E)s4(A,C,D);else if(T==="STONE"){const P=new bi(1,0),F=P.attributes.position,q=[],I=[];for(let $=0;$<F.count;$++){const O=[F.getX($),F.getY($),F.getZ($)];let K=I.findIndex(Y=>Y.every((Q,W)=>Q===O[W]));K<0&&(K=I.push(O)-1),q.push(K)}A.setAttribute("position",new Te(I.flat(),3)),A.setIndex(q),P.dispose()}else A.setAttribute("position",new Te([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),A.setIndex([0,1,2,0,2,3]);A.instanceCount=M*M;const U={...e,...o.uniforms,atlas:d,leafMap:c,belt:{value:new x1(R,M,x,y)}},L=new Me({uniforms:U,defines:D?{GROVE:1,STRAND:1}:C?{SHRUB:1,GROVE:1}:{[T]:1},side:E?Ct:wi,vertexShader:b4,fragmentShader:g4}),V=new We(A,L);V.frustumCulled=!1,V.renderOrder=50,t.add(V);const N=["FOREST","BANK","GRASS"].includes(T)?m4(A,R,M,R<5?0:x,y,s):null,B=E?x4(e,A,M,R,y,C,a,D):null;return l.push({stand:V,ceiling:g,type:T,submit:N,list:B}),{stand:V,list:B}}n("GRASS",.336,236,0,39,66),n("STONE",.142,164,0,11.44,24);const{stand:i}=n("BANK",1.741,152,19,128,138),{stand:h,list:p}=n("SHRUB",2.11,26,0,26,930),{stand:b,list:m}=n("GROVE",4.5,20,0,43,1350),v=({material:T})=>new Me({uniforms:T.uniforms,vertexShader:T.vertexShader,fragmentShader:T.fragmentShader,side:T.side,defines:{...T.defines,CAST:1}}),w=v(b),k=n("STRAND",5.61,20,0,49,75);k.caster=v(k.stand);const z=n4(e,b,w,m.caster,k),{stand:S}=n("FOREST",4.5,238,44,523,1400);return n("FOREST",8.1,265,408,1052,2020),n("FOREST",12.5,251,855,1555,2980),{draw(T,R){l.some(({stand:M})=>M.visible)&&o.refresh(T),b.visible&&m.select(R),h.visible&&p.select(R),k.stand.visible&&k.list.select(R),z(T)},trees:l.filter(T=>T.type==="FOREST"||T.type==="BANK").map(T=>T.stand),update(T){r(T),f(T),u(T);for(const{stand:R,ceiling:M,submit:x}of l)R.visible=T.altitude<M,R.visible&&x&&(x(e.cartesian.value.x,e.cartesian.value.y),R.visible=R.geometry.instanceCount>0);i.visible&&=T.clearance<119,h.visible&&=T.clearance<52,k.stand.visible&&=T.clearance<67,b.visible&&=T.clearance<89,S.material.uniforms.belt.value.z=b.visible?41:0}}}const It=18;function Kr(t,e){const a=[];for(let o=-3;o<=12;o++){const s=4*2**o;let r=1;o>=3&&o<=5&&(r=2),e&&o===2&&(r=2),e&&o>=3&&o<=5&&(r=4),o===6&&(r=e?4:2),o===7&&e&&(r=2),t&&(r=Math.max(1,r/2));const f=s/r;a.push({step:f,extent:72*s,side:72*r/It})}return a}function ol(t,e=!1){const a=Kr(e,!1),o=Kr(e,!0),s=new ka,r=[],f=[];for(let p=0;p<=It;p++)for(let b=0;b<=It;b++){const m=p*(It+1)+b;r.push(b,p,0),b<It&&p<It&&f.push(m,m+1,m+It+1,m+It+1,m+1,m+It+2)}s.setAttribute("position",new Te(r,3)),s.setIndex(f);const u=o.reduce((p,b)=>p+4*b.side*b.side,0),d=new No(new Float32Array(u*4),4);d.setUsage(C0);const c=new No(new Float32Array(u),1);c.setUsage(C0),s.setAttribute("region",d),s.setAttribute("band",c),s.instanceCount=0;const l=new ze,n=new zs,i=Array.from({length:4},()=>new Ie);function h(p){p.updateMatrixWorld();const b=p.fov<34?o:a;l.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),n.setFromProjectionMatrix(l);const m=t.altitude.value,v=t.terrainBase.value,w=t.cartesian.value,k=t.planetUp.value,z=Math.cos(w.x/k0);for(let x=0;x<4;x++){const y=n.planes[x],g=y.normal,A=g.dot(k);i[x].set(g.dot(t.mapEast.value),g.dot(t.mapNorth.value)*z,y.distanceToPoint(v)-m*A+Math.max(0,A*4320))}const S=t.craftHeight.value,T=S>47400?10:S>6200?7:S>1020?5:S>150?3:0,R=Math.sqrt(2*Math.max(m,0)*51e4)+93e3;let M=0;for(let x=T;x<b.length;x++){const{step:y,extent:g,side:A}=b[x],C=It*y,D=x===T?0:A/2,E=b[x+1]?.step??y,U=C*.72+E*1.56+g*.014+2.4*g*g/k0;for(let L=-A;L<A;L++)for(let V=-A;V<A;V++){if(V>=-D&&V<D&&L>=-D&&L<D)continue;const N=(V+.5)*C,B=(L+.5)*C;let P=0;for(;P<4;P++){const F=i[P];if(F.x*N+F.y*B+F.z<-U)break}P<4||(d.setXYZW(M,V*C,L*C,y,E),c.setX(M++,g))}if(g>=R)break}s.instanceCount=M;for(const x of[d,c])x.clearUpdateRanges(),M&&x.addUpdateRange(0,M*x.itemSize),x.needsUpdate=!0}return{geometry:s,prepare:h}}function w4(t,e,a){const o=new Mi,s=new Ie,r=new S0(1,1,{generateMipmaps:!0,minFilter:wa}),f=new v0,u=new y0,d=new Qn,c=new Me({vertexShader:e.material.vertexShader,fragmentShader:e.material.fragmentShader,defines:{REFLECTION:1},uniforms:t}),l=ol(t,!0),n=new We(l.geometry,c);n.frustumCulled=!1,d.add(n);const i=a.map(g=>{const A=new We(g.geometry,g.material);return A.frustumCulled=!1,A.renderOrder=g.renderOrder,d.add(A),A}),h=new ze,p=new ze,b=new y0,m=new Ie,v=new x1,w=new ze,k=new ze,z=new Ie,S=new Ie,T=new Ie,R=new pe;let M=null,x=-1/0,y;return function(A,C,D){const{planetUp:E,terrainBase:U,altitude:L,waterView:V,mirrorVP:N,mirrorGain:B}=t,P=E.value,F=L.value+s.subVectors(C.position,U.value).dot(P);if(B.value=1-se.smoothstep(F,900,2650),!B.value||F<0)return;A.getDrawingBufferSize(u);const q=Math.min(.41,Math.sqrt(357e3/(u.x*u.y))),I=Math.ceil(u.x*q),$=Math.ceil(u.y*q),O=t.terrainTime.value,K=D?.visible?D:null;if(K&&(z.copy(P).multiplyScalar(k0+L.value).sub(U.value),T.subVectors(z,S),M===K&&F>90&&O>x&&O-x<.053&&I===r.width&&$===r.height&&T.length()<Math.min(19,.018*F)&&Math.abs(R.dot(C.quaternion))>.99975&&Math.abs(C.projectionMatrix.elements[5]-p.elements[5])<.06&&C.position.distanceToSquared(s.setFromMatrixPosition(h))<6.25&&m.equals(t.solar.value)&&v.equals(t.climate.value))){N.value.multiplyMatrices(w,k.makeTranslation(T.x,T.y,T.z));return}if(K===M&&O>=x&&O-x<1/30&&I===r.width&&$===r.height&&y===F&&h.equals(C.matrixWorld)&&p.equals(C.projectionMatrix)&&b.equals(t.cartesian.value)&&m.equals(t.solar.value)&&v.equals(t.climate.value)){N.value.copy(w);return}M=K,S.copy(z),R.copy(C.quaternion),x=O,y=F,h.copy(C.matrixWorld),p.copy(C.projectionMatrix),m.copy(t.solar.value),b.copy(t.cartesian.value),v.copy(t.climate.value),r.setSize(I,$),o.position.copy(C.position).addScaledVector(P,-2*F),o.up.set(0,1,0).applyQuaternion(C.quaternion).reflect(P),o.lookAt(C.getWorldDirection(s).reflect(P).add(o.position)),o.aspect=C.aspect,o.fov=2*Math.atan(Math.tan(C.fov*Math.PI/360)*1.14)*180/Math.PI,o.near=.5,o.far=C.far,o.updateProjectionMatrix(),o.updateMatrixWorld(),l.prepare(o),w.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),N.value.copy(w),A.getClearColor(f);const Y=A.getClearAlpha();A.setRenderTarget(r),A.setClearColor(0,0),A.clear();for(let Q=0;Q<i.length;Q++)i[Q].visible=F<444&&a[Q].visible;D?.visible&&d.add(D),A.render(d,o),D?.visible&&d.remove(D),A.setRenderTarget(null),A.setClearColor(f,Y),V.value=r.texture}}const M4=`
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
`,k4=`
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
`,al=bo+b1+M4+`
varying vec3 point;
varying vec2 patchXY;
varying vec4 slopeJacobian;
varying float sunVis;
`,z4=`
#include <common>
#include <logdepthbuf_pars_vertex>
`+al+`
attribute vec4 region;
attribute float band;
${Xi}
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
}`,S4=`
#include <common>
#include <logdepthbuf_pars_fragment>
`+al+`
uniform sampler2D cliff,grain,moss,river,pebbles,ortho,leafNormals;
uniform vec3 planeDir;
uniform float craftHeight;
float heightTex(vec2 uv,float l){return reliefAt(uv,l)*1.28;}
${Ql}
${Tc}
${k4}
${Sa}
${Vs}
${r4}
${Yi}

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
}`;function A4(t,e,a,o){const[s,r,f,u,d,c,l,n,i,h,p]=o;for(const A of o)A.wrapS=A.wrapT=_1,A.anisotropy=A===u||A===d?4:2;c.wrapS=c.wrapT=yr,c.flipY=!1,c.needsUpdate=!0,i.flipY=!1,i.needsUpdate=!0,p.flipY=!1,p.needsUpdate=!0;const b=new Uint16Array(a.length),m=new Uint16Array(4608);for(let A=0;A<m.length;A++)m[A]=ki.toHalfFloat(A-512);for(let A=0;A<a.length;A++)b[A]=m[a[A]+512];function v(A,C,D,E=1){const U=E===1?new m1(A,C,D):new hc(A,C,D,E);return U.format=ya,U.type=v1,U.wrapS=U.wrapT=yr,U.generateMipmaps=!0,U.magFilter=Ma,U.minFilter=wa,U.needsUpdate=!0,U}const w=v(b.subarray(0,lo*co),lo,co),k=v(b.subarray(lo*co),F0.width,F0.height,2),z={...e,vegetation:{value:c},ortho:{value:i},leafNormals:{value:h},seaSlope:{value:p},cliff:{value:s},barkMap:{value:l},barkNormal:{value:n},grain:{value:r},moss:{value:f},heights:{value:w},contours:{value:k},river:{value:u},pebbles:{value:d},craftHeight:{value:0},groveVP:{value:new ze},mapGain:{value:0},shadeMap:{value:null},waterView:{value:null},mirrorVP:{value:new ze},mirrorGain:{value:0}},S=new Me({uniforms:z,vertexShader:z4,fragmentShader:S4}),T=ol(z),R=new We(T.geometry,S);R.frustumCulled=!1,R.renderOrder=48,t.add(R);const M=y4(t,z,a);function x(A){M.update(A),z.craftHeight.value=A.clearance}const y=w4(z,R,M.trees);function g(A,C,D){T.prepare(C),M.draw(A,C),y(A,C,D)}return{update:x,uniforms:z,mesh:R,reflect:g}}const T4=""+new URL("rings-r9Yon9Wt.bin",import.meta.url).href,R4=""+new URL("ranges-DQtuyYQu.gz",import.meta.url).href,C4=""+new URL("irradiance-tKdsZq3A.gz",import.meta.url).href;function sl(t,e,a){const o=new Set,s=[],r=t.children.map(f=>[f]);r.push(e.children.filter(f=>f!==a),[a]);for(const f of r){const u=[];for(const d of f)d.traverse(c=>{!c.isMesh||!c.castShadow||o.has(c.geometry)||(o.add(c.geometry),u.push(c))});u.length&&s.push(u)}return s}function P4(t,e,a,o){const s=new Uint8Array(o),r=sl(t,e,a).flat().map(d=>d.geometry);if(r.reduce((d,c)=>d+c.attributes.position.count,0)!==s.length){console.warn("Geometry changed. Run npm run bake to update the baked visibility.");return}let u=0;for(const d of r){const c=new Uint8Array(d.attributes.position.count);for(let l=0;l<c.length;l++)c[l]=255-s[u++];d.setAttribute("cover",new V1(c,1,!0))}}function D4(t,e,a,o){const s=sl(t,e,a).at(-1);if(s.reduce((u,d)=>u+d.geometry.attributes.position.count*4,0)!==o.byteLength)throw Error("Cockpit geometry changed. Run npm run bake.");let f=0;for(const{geometry:u}of s){const d=u.attributes.position.count*4;u.setAttribute("aperture",new V1(new Uint8Array(o,f,d),4,!0)),f+=d}}function q4(t){const e=new Set,a=[];for(const o of t.children){const s=[];o.traverse(r=>{!r.isMesh||!r.castShadow||e.has(r.geometry)||(e.add(r.geometry),s.push(r))}),s.length&&a.push({root:o,meshes:s})}return a}function E4(t,e){const a=new Uint8Array(e);let o=0;const s=q4(t).flatMap(f=>f.meshes);if(s.reduce((f,u)=>f+u.geometry.attributes.position.count*3,0)!==a.length)throw Error("Rebuild the yard light field with npm run bake");for(const{geometry:f}of s){const u=o+f.attributes.position.count*3;f.setAttribute("electric",new V1(a.subarray(o,u),3,!0)),o=u}}const j4=""+new URL("daylight-BkCtX89q.gz",import.meta.url).href,V4=""+new URL("visibility-BNDoXAyA.bin",import.meta.url).href,L4=""+new URL("visibility-VkALRdkW.gz",import.meta.url).href,F4=new Set(["battle","reset","takeover","camera","hud","help","pause","resume","close","escape","fullscreen","sound","finish","regroup"]),Be=t=>document.querySelector(t);function I4(t,e,a,o,s,r){const f=!!document.body.dataset.demo,u=Be(".brand div").firstChild,d=Be("#speed"),c=Be(".assist"),l=Be("#boost"),n=Be(".ruler i"),i=Be("#reticle"),h=Be("#panel"),p=Be("#hud"),b=Be("#regroup"),m=Be("#mode"),v=Be('[data-hold="ShiftLeft"]'),w=Be('[data-hold="Space"]'),k=j(),z=Be("#phase"),S=Be("#height"),T=Be("#trip"),R=Be(".assist b"),M=Be("#lever");let x=-1,y=-1,g=-1,A=-1,C=-1,D=0;function E(q){C=Pa.indexOf(q),x=$1.indexOf(q),y=Ea.indexOf(q),g=qa.indexOf(q),A=Da.indexOf(q),di(t,q),s(),e.reset(),V()}let U="",L=!1;function V(q="",I=!1){if(!q&&t.battle&&r.readout?.complete)return N("reset");(q||!t.battle)&&o.release(),o.reset(I),U=q,h.hidden=!q,h.classList.toggle("pause",q==="pause"||q==="finish"),h.classList.toggle("finished",q==="finish"),Be("#headline").textContent=q==="finish"?r.readout.stage!=null?"Harbor secured":"Chase complete":q==="pause"?"Flight paused":"Flight controls",q==="finish"&&(Be("#result").textContent=r.readout.stage!=null?"Planetary Defense  ·  "+Math.floor(r.readout.time/60)+"m "+Math.floor(r.readout.time%60)+"s  ·  "+r.readout.eliminations+(r.readout.eliminations===1?" kill  ·  ":" kills  ·  ")+r.readout.lost+(r.readout.lost===1?" loss":" losses"):r.readout.eliminations+" personal kills  ·  "+r.readout.enemies+" escaped"),Be(".resume").firstChild.textContent=q==="finish"?"Fly again ":"Resume flight "}function N(q){if(f&&!F4.has(q))return;if(q==="regroup"&&t.battle&&!U){if(r.readout.join(t),r.readout.stage!=null)return o.neutral();o.reset(),s(),e.reset();return}if(q==="finish")return V("finish");if(U==="finish"&&["help","pause","resume","escape","close"].includes(q)&&(q="reset"),q==="battle"||q==="reset"&&t.battle){C=A=g=y=x=-1,r.start(),s(),e.reset(),V();return}if(q==="dock"&&(q="reset"),q==="survey"){e.survey();return}if(q==="dim"||q==="bright"){t.ev=Math.min(5,Math.max(-4,t.ev+(q==="bright"?.333:-.333)));return}if(q==="light"){D=(D+1)%3;return}if(q==="formation"){E(Pa[(C+1)%Pa.length]),e.crewView(C);return}if(q==="weather")return E(Da[(A+1)%Da.length]);if(q==="worksite")return E(qa[(g+1)%qa.length]);if(q==="trees")return E(Ea[(y+1)%Ea.length]);if(q==="previousView"||q==="nextView"){const $=q==="previousView"?-1:1,O=x<0?$>0?-1:0:x;return E($1[(O+$+$1.length)%$1.length])}if(gr[q])return E(gr[q]);if(q==="takeover"&&!U){t.guided&&o.neutral(),t.guided=!1;return}if(q==="descent"&&t.guided){U&&V(),t.guided=!1,o.reset();return}const I={descent:0,fire:87,mountains:153,soundings:180}[q];if(I!==void 0){C=A=g=y=x=-1,t.reset(),t.guided=!0;for(let $=0;$<I*120;$++)t.step(1/120,En);s(),e.reset(),V();return}if(q==="sound"){const $=a.toggle();Be('.tools [data-do="sound"]').setAttribute("aria-pressed",String($)),P(Be("#sound-state"),$?"On":"Off")}q==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})),q==="hud"&&(L=!L,p.hidden=L,P(Be("#hud-state"),L?"Off":"On")),q==="reset"&&(C=A=g=y=x=-1,t.reset(),s(),e.reset(),V()),q==="help"&&V(U==="help"?"":"help",!0),(q==="pause"||q==="escape")&&V(U?"":"pause",!0),(q==="resume"||q==="close")&&V("",!0),U||(q==="camera"&&e.toggle(),q==="wrist"&&e.insertView(),q==="consoles"&&e.consoleView(),q==="wing"&&e.inspect(),q==="crew"&&(e.crewView(),s()),q==="assist"&&!t.battle&&(t.guided=!1,t.assist=!t.assist))}for(const q of document.querySelectorAll("[data-do]"))q.addEventListener("click",()=>{N(q.dataset.do),q.blur()});h.addEventListener("click",q=>{q.target===h&&V("",!0)}),document.fullscreenEnabled||(Be('[data-do="fullscreen"]').hidden=!0);const B={value:-1,mode:!1};function P(q,I){q&&q.textContent!==I&&(q.textContent=I)}function F(q,I){if(L)return;const $=Math.round(t.velocity.length());$!==B.value&&(d.textContent=String($).padStart(3,"0"),B.value=$);const O=t.battle?t.lever:$/(Gl+4998*t.travel),K=Math.max(0,Math.min(100,Math.round(100*O)))+"%";n.style.width!==K&&(n.style.width=K);const Y=t.altitude,Q=t.clearance,W=t.guided;b.hidden=!t.battle||r.readout.offset<960;const G=t.battle&&r.readout.stage!=null;P(u,G?"Planetary Defense":"MERIDIAN"),P(b.lastChild,G?r.readout.align?" Cancel turn":" Turn to bearing":" Rejoin squadron"),P(m,t.battle?t.jet?"JET":"SPACE":""),P(v,t.jet?"Airbrake":"Drift"),P(w,t.jet?"Burn":"Boost");const J=t.battle?r.readout.phase:t.range<13e3?"ORBITAL SHIPYARD":Y>58500?"ORBITAL TRANSFER":t.heat>.22?"ATMOSPHERIC ENTRY":Y>6900?"UPPER ATMOSPHERE":Y>900?"ALPINE RANGE":"LOW ALTITUDE",ee=Math.max(0,Math.ceil(180-t.routeTime)),re=Math.floor(ee/60)+"∶"+String(ee%60).padStart(2,"0");P(R,t.assist?"ON":"OFF"),c?.classList.toggle("free",!t.assist),P(M,t.battle?"THR  "+Math.round(t.lever*100)+"%":"");const _=C>=0?"FORMATION  "+(C+1)+" / "+Pa.length:A>=0?"WEATHER  "+(A+1)+" / "+Da.length:g>=0?"LABORATORY  "+(g+1)+" / "+qa.length:y>=0?"WOODLAND  "+(y+1)+" / "+Ea.length:"SURVEY  "+String(x+1).padStart(2,"0")+" / "+$1.length;P(z,e.panel?.toUpperCase()||(t.lens?_:J)),P(T,W?"Manual":"Descent"),document.body.classList.toggle("guided",W),S.hidden=!t.departed;const H=Q>5e3?(Y/1e3).toFixed(1)+" KM ASL":Math.max(0,Math.round(Q))+" M AGL";P(S,t.lens&&e.nose?Math.round(q.fov)+"°   "+(t.ev>=0?"+":"")+t.ev.toFixed(1)+" EV":W&&ee?re+"  /  "+H:H);const X=t.airbrake||G&&!t.drifting&&t.drag>35;P(l,X?"BRAKE":t.drifting?"DRIFT":t.boost>.1?t.jet?"BURN":"BOOST":t.heat>.25?"HOT":"BOOST");const te=I>.72;te!==B.mode&&(document.body.classList.toggle("cabin",te),B.mode=te),l.style.opacity=String(X||t.drifting||t.heat>.25?1:Math.min(t.boost*1.6,1));const{pointer:oe,orbit:be,bearing:xe}=o.look;let Ue=0,t0=0,Xe=!(G&&r.readout.respawn)&&!U&&!be&&!e.wing&&!e.nose&&!e.panel;if(G||xe)Xe&&=Math.hypot(o.look.yaw,o.look.pitch)<.005;else if(oe&&!W&&!o.directional())Ue=oe.x,t0=oe.y;else if(t.departed||I>.01){k.set(0,0,-1).applyQuaternion(t.orientation).transformDirection(q.matrixWorldInverse),Xe&&=k.z<-.1&&!te,k.applyMatrix4(q.projectionMatrix);const D0=Math.max(I,e.aligned)**3;Ue=k.x*D0,t0=k.y*D0}i.style.visibility=Xe?"visible":"hidden",Xe&&(B.x!==Ue||B.y!==t0)&&(i.style.transform=`translate3d(${Ue*50}vw, ${-t0*50}dvh, 0) translate(-50%, -50%)`,B.x=Ue,B.y=t0)}return{run:N,update:F,get reading(){return D===0?0:D===1?1:.24},get paused(){return!!U}}}const xs=j(0,-19.977,4),nl=new pe().setFromAxisAngle(j(.274,.288,.917).normalize(),-.246).multiply(new pe(-.236,-.012,.067,.969).normalize()),Za=j(0,-50,-15),vs=(t,e,a)=>j(t,e,a).sub(xs).applyQuaternion(nl).add(xs).add(Za),Ae=14605523,he=10922409,de=5396314,j0=1513242,Ut=12025381,st=Math.PI/2,V0=[-1,1];function U4(t,e,a,o,s){const f=xs.clone().add(Za).clone().lerp(vs(0,-20.66,4),.5),u=Za.length();t(...xs.toArray(),new pe().setFromUnitVectors(j(0,0,1),Za.clone().normalize()),()=>{for(const c of[0,u])s.tube(0,0,c,1.267,.57,de,20),a.tube(0,0,c+.28,1.405,.13,he,24);for(let c=0;c<4;c++)t(0,0,0,[0,0,c*st],()=>{a.tube(-.764,.764,u*.5,.089,u,he,8),a.tube(-.512,.578,u*.5,.072,u,c%2?Ae:Ut,6);for(let l=0;l<20;l++){const n=(l%2?1:-1)*.747,i=l*u/20;a.beam([n,.764,i],[-n,.764,i+u/20],.099,he),a.box(0,.761,i,1.63,.12,.19,l%3?de:he),l%5===2&&o.box(.02,.772,i+.73,1.37,.45,1.39,c%3?Ae:de)}});s.tube(0,0,u/2,.427,u,de,12)}),o.barrel(f.x,f.y,Array.from({length:15},(c,l)=>{const n=Math.PI*.97*(l/14-.5);return[f.z+1.76*Math.sin(n),1.76*Math.cos(n)]}),Ae,32,!0);const d=vs(0,0,0);t(...d.toArray(),nl,()=>_4(t,e,a,o,s))}function _4(t,e,a,o,s){const r=ce(147038);function f(c,l){s.barrel(0,0,[[c-.51,l],[c-.421,l+.021],[c-.388,l+.021],[c-.305,l],[c-.092,l*.71],[c+.023,l*.63]],he,48,!0);for(let n=0;n<12;n++)t(0,0,0,[0,0,Z*n/12],()=>{a.beam([0,l,c-.32],[0,.67*l,c+.046],.053,de,.097);for(const i of[-.064,.043])a.tube(.123,.98*l,c-.28+i,.033,.33,Ut,6);a.box(0,.895*l,c-.184,.21,.193,.132,n%3?he:j0,[-.35,0,0]),a.tube(0,.614*l,c+.057,.053,.115,de,7)});s.barrel(0,0,[[c,.641*l],[c+.09,.639*l],[c+.18,.56*l],[c+.297,.56*l],[c+.301,.511*l],[c+.18,.518*l]],de,40),a.tube(0,0,c+.114,.511*l,.105,he,40),a.tube(0,0,c+.153,.48*l,.051,de,40),s.tube(0,0,c+.163,.454*l,.063,he,40);for(const n of V0)a.box(n*.352*l,.06,c+.223,.1,.44,.087,Ut)}function u(c,l,n,i,h){for(let p=0;p<i;p++)t(0,0,0,[0,0,Z*p/i+st],()=>{for(let b=0;b<n;b++){if((b+p+h)%4===1)continue;const m=(b+.5-n*.5)*l/n,v=.31*l/n;for(const w of V0)a.box(0,c+.018,m+v*w,.104,.072,.091,de);a.hose([[0,c+.036,m-v],[0,c+.107,m-v],[0,c+.139,m-v+.041],[0,c+.138,m+v-.056],[0,c+.117,m+v],[0,c+.042,m+v]],.026,(p+b)%5?Ut:Ae,5,8)}})}t(0,-25.89,4,[st,0,0],()=>{s.barrel(0,0,[[-5.96,1.05],[-5.49,1.48],[-5.13,1.89],[-4.89,2.12],[4.94,2.12],[5.18,2.03]],de,48,!0),e.coat(()=>wn(e,2.151,-4.9,4.99,12238529,6),.5),u(2.158,9.8,6,8,1),f(5.471,2.15);for(let c=0;c<8;c++){const l=2.104*Math.cos(c*Z/8),n=2.104*Math.sin(c*Z/8);a.tube(l,n,5.071,.079,.267,he,9)}for(let c=0;c<3;c++){const l=.81+c*.174;a.hose([[l,-1.21,-5.48],[l,-1.98,-4.66],[l,-2.089,-3.48],[l,-2.033,1.6],[l,-2.157,3.21],[l,-2.014,4.78],[.845,-1.23,5.43]],.076,c===1?Ut:de,6,20)}for(let c=0;c<8;c++){const l=c*1.241-4.42;a.box(.991,-1.97,l,.69,.36,.112,he,[0,0,.046]),s.box(-1.71,-1.39,l,.613,.416,1.16,c%4?de:Ae,[0,0,.673])}for(const c of V0)t(c*2.14,0,-.614,[0,c*st,0],()=>{a.tube(0,0,.027,.449,.176,de,28),a.tube(0,0,.119,.338,.107,he,24),a.tube(0,0,.166,.292,.049,j0,24);for(let l=0;l<8;l++)a.tube(.382*Math.cos(l*Z/8),.382*Math.sin(l*Z/8),.128,.03,.051,Ae,8)})}),t(0,-28.339,8.362,[0,0,.025],()=>{s.barrel(0,0,[[-2.797,1.32],[-2.316,1.37],[-2.145,1.797],[-1.886,2.04],[1.613,2.04],[1.81,2.017]],de,48,!0),e.coat(()=>wn(e,2.073,-1.729,1.713,12041926,2),.564);const l=[[-.016,0],[-.01,.012],[0,.014],[.01,.012],[.016,0]],n=(i,h,p)=>j(Math.cos(i)*(2.073+p),Math.sin(i)*(2.073+p),h);for(let i=0;i<16;i++){const h=Z*i/16,p=(i+12)%16;if(!(p===3||p===11))for(const b of V0){const m=b*.839;for(const v of[-.625,-.448,.421,.627]){const w=l.map(([k,z])=>Array.from({length:7},(S,T)=>n(h+.027+T*.056,m+v+k,.0058+z)));a.surface(w,10398904,!1,!1)}for(const v of[.027,.187,.36]){const w=[-.67,-.625,0,.625,.67].map((k,z)=>l.map(([S,T])=>n(h+v+S/2.073,m+k,z===0||z===4?.003:.008+T)));a.surface(w,v===.187?11449791:8753564,!1,!1)}if(i%3!==2){const v=h+.25,w=n(v,m+b*.284,.012);a.box(...w.toArray(),.017,.154,.047,1514274,[0,0,v]);for(let k=0;k<5;k++){const z=n(v+.012*k-.024,m+b*.284,.022);a.box(...z.toArray(),.004,.013,k%2?.021:.013,11443068,[0,0,v])}}}}u(2.073,3.41,2,16,2);for(let i=0;i<16;i++)t(0,0,0,[0,0,Z*i/16],()=>{for(let h of V0)s.box(0,2.073-.006,h*1.812,.801,.153,.215,he),a.box(.205,2.073+.075,h*1.81,.142,.009,.061,j0),a.box(-.21,2.073+.067,h*1.811,.059,.037,.09,de);if(a.box(.392,2.073-.011,1.972,.044,.065,.452,de),i===7){for(const h of V0)o.box(.006,2.073-.02,.984*h,.421,.164,.482,Ae,[.07*h,-.061,.018]),a.box(-.192,2.073+.06,.976*h,.083,.036,.39,he),a.tube(.077,2.073+.083,1.129*h,.042,.082,de,8,[st,0,0]);for(const h of[.074,.122])a.hose([[h,2.073+.049,-.98],[h+.053,2.073+.164,-.72],[h+.028,2.073+.191,-.44],[h,2.073+.18,.35],[h+.009,2.073+.148,.726],[h,2.073+.081,.96]],.019,de,5)}else i%4===3&&(a.box(0,2.073+.027,0,.248,.136,.526,he),t(0,2.073+.188,0,[-st,0,0],()=>{a.tube(0,0,0,.277,.29,de,20),a.tube(0,0,.158,.22,.068,j0,20),a.tube(0,0,.219,.071,.128,de,12),a.box(0,.019,.287,.104,.043,.072,Ut,[.211,.013,.136]);for(let h=0;h<5;h++){const p=Z*h/5+.158;a.tube(Math.sin(p)*.251,Math.cos(p)*.251,.163,.021,.064,Ae,6)}for(let h=0;h<5;h++)a.tube(.154*Math.sin(h*Z/5),.154*Math.cos(h*Z/5),.205,.02,.078,he,6)}))});s.barrel(0,0,[[1.88,2.058],[2.395,2.096],[2.403,2.039],[1.883,2.027]],(i,h)=>h>=42&&h<=47||h===8||h===9?null:i===1?Ae:he,64);for(let i=0;i<40;i++)i>=26&&i<=30||t(0,0,0,[0,0,i*Z/40],()=>{a.tube(0,2.104,2.246,.019,.064,j0,6,[st,0,0]),i%6===1&&a.box(.101,2.12,2.126,.071,.048,.202,de)});for(let i of V0){const h=i>0?1.51:-1.17;o.box(1.032,-1.866,h,.369,.266,.623,Ae,[.132,-.271,.517]),a.hose([[.841,-1.89,h+.163],[.892,-2.156,h+.312],[1.179,-2.064,h+.273],[1.335,-1.749,h-.009],[1.414,-1.624,h-.214]],.037,he)}s.barrel(0,0,[[1.781,2.052],[1.91,1.916],[2.195,1.36],[2.349,.854],[2.39,.667]],(i,h)=>h%4===0?de:he,36,!0);for(let i=0;i<16;i++){const h=i*Z/16;t(0,0,0,[0,0,h],()=>{a.beam([0,.786,2.407],[0,1.964,1.887],.05,de,.074),!(i===0||i===4||i===9||i===12)&&(s.box(0,1.942,2.125,.621,.094,.467,de),a.box(.376,1.928,2.1,.062,.124,.477,de),a.box(.273,1.994,2.254,.127,.085,.056,Ut))})}for(const i of V0)o.box(-1.48,i*.857,2.128,.421,.587,.514,Ae,[.041,.167,i*.458]),a.box(.458,i*.442,2.453,.107,.229,.127,he);a.tube(0,0,2.419,.688,.16,j0,36),o.tube(0,0,2.553,.527,.22,Ae,28),a.tube(0,0,2.677,.482,.091,de,26),a.tube(0,0,2.747,.314,.072,he,22),a.box(0,0,2.812,.314,.108,.087,j0);for(let i=0;i<3;i++)a.hose([[-.376,.165,2.599],[-.97,.239+i*.081,2.442],[-1.068,.041,2.391],[-1.526,-.482,2.114]],.042,i===2?j0:he);o.box(1.08,-.94,2.377,.617,.42,.614,Ae,[.093,-.16,-.413]),a.tube(1.08,-.94,2.839,.178,.471,j0,15),a.tube(1.08,-.94,3.109,.266,.085,he,21)}),s.box(0,-34.81,3.122,3.13,7.35,.422,de);for(let c of V0){s.box(c*1.642,-34.867,3.131,.184,7.335,.743,he),a.tube(c*1.698,-34.972,3.379,.072,7.173,Ut,8,[st,0,0]),a.beam([c*1.71,-37.82,3.08],[c*.93,-31.17,2.164],.112,he);for(let l=0;l<5;l++){const n=-32.163-l*1.319,i=r(.57,1.16),h=c*.78;if(!(l===1&&c===-1)){o.box(h,n,3.222+.5*i,1.432,1.21,i,ne(Ae,r(.48,1.01))),a.box(h,n,3.23+i,1.216,.982,.094,de),a.tube(h-.194,n,3.302+i,.341,.157,he,15),a.tube(h-.194,n,3.395+i,.251,.082,j0,14);for(let p=0;p<4;p++)a.box(h+.309+p*.078,n,3.337+i,.041,.783,.16,he);a.hose([[h-.334,n+.331,i+3.27],[h-.384,n+.687,i+3.174],[h-.187,n+.702,3.574],[h+.361,n+.623,3.357]],.047,l%2?Ae:de)}}}t(.517,-20.416,5.759,[.226,.05,.012],()=>{for(const c of V0){a.beam([1.26*c,1.291,-.672],[1.23*c,-.857,.54],.12,he),a.beam([1.23*c,-.857,.54],[.42*c,.671,2.38],.094,he);for(let l=0;l<5;l++){const n=.204*l;a.hose([[1.23*c,.88,-.191],[1.541*c,-.771,.444],[1.32*c,-.926,.81+n],[.42*c,.514,1.33+n],[.11*c,.434,2.056]],.041,l===1?Ut:l%3?Ae:j0)}}s.box(-.067,-.071,.971,1.216,1.47,1.614,de),o.box(.422,-.314,1.314,.918,1.113,1.82,Ae,[.08,.031,-.426]);for(let c=0;c<4;c++)a.tube(-.331+c*.211,-.923,1.3,.077,.497,c%3?Ae:Ut,11,[st,0,0]);a.tube(0,.342,2.626,.187,1.294,he,12),o.box(-.37,.191,2.388,.85,.719,.843,he,[.215,-.013,.023]),a.box(.29,.032,2.612,.377,.639,.277,j0)});for(const c of V0){for(let l=0;l<2;l++){const n=1.84+.137*l;a.hose([[1.21*c,-30.972,4.96],[n*c,-30.379,5.411],[n*c,-29.881,5.61],[n*c,-28.967,5.64],[n*c,-25.64,5.514],[n*c,-24.935,5.41],[1.17*c,-24.31,5.337]],.047,l===1?de:he),a.hose([[1.31*c,-31.286,4.37],[1.606*c,-31.114,4.638],[1.847*c,-30.839,4.273],[2.12*c,-30.68,3.916],[2.21*c,-30.423,3.579],[2.107*c,-29.76,3.46]],.058,l===0?he:Ae)}for(let l=0;l<6;l++)a.box(1.892*c,-29.83+l*.82,5.546,.319,.087,.162,de);t(c*1.387,-31.041,4.938,[.448,c*.691,.137],()=>{o.box(0,0,0,.479,.295,.659,Ae),a.box(0,-.17,.099,.336,.128,.32,de),a.tube(0,-.247,.099,.109,.113,he,12,[st,0,0]);for(let l of V0)a.beam([.22*l,-.29,.38],[.18*l,.41,-.677],.051,he)});for(let l=0;l<4;l++){const n=-32.3-l*1.69;a.hose([[1.62*c,n+.32,3.39],[1.88*c,n+.29,3.61],[1.87*c,n-.294,3.58],[1.63*c,n-.324,3.4]],.041,l%2?de:Ae),a.box(1.56*c,n-.157,3.107,.36,.537,.254,r()>.5?he:Ae)}}const d=[[-.51,-30.687,5.25],[-.829,-31.371,5.618],[-.784,-31.95,6.024],[-.294,-31.886,9.89],[-.668,-33.654,5.624],[-.382,-33.812,5.069],[-.23,-33.644,4.211]];for(let c=0;c<d.length-1;c++){const l=j(...d[c]),n=j(...d[c+1]).sub(l),i=n.length(),h=new pe().setFromUnitVectors(j(0,0,1),n.normalize());t(...d[c],h,()=>{const p=c%2?[0,st,0]:[st,0,0];a.tube(0,0,0,.322,.687,de,20,p);for(const b of V0){const m=c%2?[.351*b,0,0]:[0,.351*b,0];o.tube(...m,.272,.135,Ae,16,p),a.tube(...m,.184,.153,he,16,p)}if(t(0,0,0,p,()=>{for(let m of V0){a.tube(0,0,.411*m,.238,.036,de,16),a.tube(0,0,.434*m,.162,.029,j0,14),a.tube(0,0,.455*m,.147,.035,c===3?de:he,14),a.box(-.023,0,.478*m,.154,.063,.034,de),o.box(-.062,.119,.368*m,.331,.299,.241,10328453,[.295,.093,1.282]),a.hose([[-.281,.154,.157*m],[-.224,.259,.442*m],[.083,.267,.51*m],[.248,.077,.472*m],[.291,.145,.217*m]],.034,Ae);for(let v=0;v<6;v++)a.tube(.201*Math.sin(v*Z/6),.201*Math.cos(v*Z/6),.438*m,.022,.033,Ae,6)}const b=Array.from({length:6},(m,v)=>Array.from({length:16},(w,k)=>{const z=k*Z/16,S=r(.306,.389)-.053*Math.max(0,Math.abs(2.5-v)-1);return j(S*Math.cos(z),S*Math.sin(z),v*.128-.32+r(-.035,.035))}));o.surface(b,(m,v)=>v===11||v===12?null:11774104,!1),a.box(.192,-.261,.12,.219,.163,.246,he,[.165,.21,-.643]),a.hose([[.03,.093,-.415],[.16,.246,-.428],[.31,.324,-.257],[.292,.365,.171],[.102,.367,.304],[0,.21,.461]],.036,Ae,5,9)}),a.hose([[-.34,.051,-.21],[-.44,.182,.062],[-.441,.108,.371],[-.176,0,.561]],.036,c%2?de:Ae),a.tube(0,0,i*.5,.154,i,de,12),i>2){a.tube(.113,.131,i*.5,.021,i-.401,he,6),a.hose([[.161,.109,.386],[.207,.08,.647],[.119,.134,1.031],[.104,.149,i-.591],[.137,.227,i-.231]],.031,de);for(let b=0;b<4;b++)a.box(.184,.007,.619+b*.076,.017,.148,.038,b===0?de:Ae);a.box(.181,.044,i-1.076,.046,.107,.293,he),o.barrel(0,0,[[.235,.149],[.36,.183],[.478,.171],[i-.48,.162],[i-.31,.189],[i-.204,.14]],9933963,24);for(const b of[.367,.426,i-.376,i-.445])a.tube(0,0,b,.192,.054,he,16);a.box(.201,0,i-.568,.115,.167,.239,j0)}else o.box(0,0,i*.5,.451,.388,i*.64,Ae,[.051,.034,.178])})}}function N4(t,e,a,o,s,r){const c=t.extensions.has("EXT_color_buffer_float")?v1:Ss,l=new Yn(256,{type:c,generateMipmaps:!0,minFilter:As,depthBuffer:!1}),n=new Gn(.35,22e5,l);n.coordinateSystem=t.coordinateSystem,n.updateCoordinateSystem();const i=new S0(256,256,{type:c,depthTexture:new zi(256,256,r?Wn:Si)}),h=new S0(256/2,256/2,{type:c,depthBuffer:!1}),p="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",b={value:Math.log2(2200001)},m={value:new y0(.35*22e5/(22e5-.35),.35/(22e5-.35))},v=Gi(s,i.depthTexture,p,b,m),w=v.uniforms;w.screenHeight.value=h.height,w.slope.value.set(-1,-1),w.guard.value.set(2,2);const k=new Me({uniforms:{surface:{value:i.texture},cloud:{value:h.texture},depth:{value:i.depthTexture},cutoff:{value:r?m.value.x/90-m.value.y:Math.log2(91)/b.value}},vertexShader:p,fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),z=new za,S=new We(new Kn(2,2),v);S.frustumCulled=!1;const T=new S0(18,18,{type:c,depthBuffer:!1}),R=new Me({uniforms:{field:{value:l.texture}},vertexShader:p,depthWrite:!1,depthTest:!1,fragmentShader:`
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
    `}),M=new Ie,x=new Ie,y=new x1;o.setProbe(l.texture,T.texture);let g=0,A=-1/0;function C(E){const U=s.terrainTime.value,L=x.distanceToSquared(s.solar.value)>1e-6||!y.equals(s.climate.value),V=M.distanceToSquared(E);if(!g||L||V>4e3*4e3){const q=s.altitude.value,I=s.engagement.value*se.smoothstep(q,6e3,18e3)*(1-se.smoothstep(q,41e3,49e3)),$=160+I*Math.min(1740,.06*q),O=I>0?.65:q<24e3?1.2:18;if(!L&&V<$*$&&U>=A&&U-A<O)return;M.copy(E),y.copy(s.climate.value),x.copy(s.solar.value),A=U,g=6}const N=6-g,B=n.children[N],P=t.getRenderTarget(),F=a.visible;n.position.copy(a.position),n.updateMatrixWorld(!0),a.visible=!1,t.setRenderTarget(i),t.clear(),t.render(e,B),a.visible=F,w.basis.value.setFromMatrix4(B.matrixWorld),w.from.value.subVectors(n.position,s.terrainBase.value),S.material=v,t.setRenderTarget(h),t.render(S,z),S.material=k,l.texture.generateMipmaps=N===5,t.setRenderTarget(l,N),t.render(S,z),N===5&&(t.setRenderTarget(T),S.material=R,t.render(S,z)),t.setRenderTarget(P),g--}function D(){for(let E=0;E<6;E++)C(a.position)}return{init:D,take:C}}function B4(t,e,a,o,s,r){const f=a.localToWorld(vs(6.25,-28.7,9.61)),u=a.children.find(i=>i.material===r),{labEnvironment:d,reflected:c}=r.uniforms,l=new Ie;let n;return function(h,p){const b=a.position.distanceTo(h);if(c.value=1-se.smoothstep(b,305,450),b>=450||l.distanceToSquared(p)<1e-6)return;if(!n){const k=new Yn(128,{type:t.extensions.has("EXT_color_buffer_float")?v1:Ss,minFilter:As,generateMipmaps:!0});n=new Gn(.17,22e5,k),n.position.copy(f),d.value=k.texture}const m=[u,o,s],v=m.map(k=>k.visible),w=t.autoClear;try{t.autoClear=!0;for(const k of m)k.visible=!1;n.update(t,e),l.copy(p)}finally{t.autoClear=w,m.forEach((k,z)=>k.visible=v[z])}}}function $4(t,e,a){const o=new vi(2.34,2.34,1);o.translate(0,0,.5);const s={time:{value:0},power:{value:0},noise:{value:e}},r=new Me({uniforms:s,transparent:!0,side:wi,depthWrite:!1,blending:Tt,vertexShader:`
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
    }`});for(const f of t.outlets){const u=new We(o,r);u.position.set(0,0,1.111),u.frustumCulled=!1,f.add(u)}return(f,u)=>{const d=.071+u.throttle*.45+u.boost*.53+u.kick*.25;s.time.value=f,s.power.value=d,a.power.value.set(f,d,u.boost);for(let c=0;c<2;c++){const l=t.outlets[c],n=t.jets[c],i=c===0?-1:1,h=.966+.071*d+.022*u.kick;l.scale.set(h,h,1-.063*u.boost),l.rotation.set(.083*u.spin.x-.03*u.spin.z*i+.04*u.vector.y,.08*u.spin.y-.04*u.vector.x,0),n.scale.setScalar(3.89+2.2*d+.69*u.kick),n.material.opacity=.249+.37*d+.024*Math.sin(41*f)}}}function O4(t,e,{home:a,helmet:o,panel:s},r,f,u){const c=new Yn(192,{type:t.extensions.has("EXT_color_buffer_float")?v1:Ss,minFilter:As,generateMipmaps:!0}),l=new Gn(.046,5,c),n=new Ie(0,1.473,-3.291),i=new Me({uniforms:{cabin:{value:c.texture},center:{value:n},solar:{value:K0},pits:{value:f},weight:{value:0}},vertexShader:`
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
      }`,side:pc,transparent:!0,depthWrite:!1,blending:Tt}),h=new We(r.geometry,i);h.renderOrder=82,h.visible=!1,e.add(h),s.uniforms.seat.value=n,u.uniforms.cabinFrame.value=e.matrixWorld,u.uniforms.scuffs.value=f;let p=-1,b=0;const m=new v0;return function(w,k=!1){if(h.visible=w>.943,u.uniforms.surround.value=k?c.texture:null,!h.visible&&!k){p=-1;return}if(i.uniforms.weight.value=se.smoothstep(w,.945,.998),p>=0&&++b%2)return;const z=t.getRenderTarget(),S=t.getClearAlpha();if(t.getClearColor(m),t.setClearColor(0,0),e.updateWorldMatrix(!0,!1),l.quaternion.copy(e.quaternion),l.position.copy(n).applyQuaternion(l.quaternion).add(e.position),l.updateMatrixWorld(!0),s.uniforms.inside.value=null,o.visible=!1,p<0){c.texture.generateMipmaps=!0;const T=t.autoClear;t.autoClear=!0,l.update(t,a),t.autoClear=T,p=0}else c.texture.generateMipmaps=p===5,t.setRenderTarget(c,p),t.clear(),t.render(a,l.children[p]),p=(p+1)%6;t.setRenderTarget(z),o.visible=!0,s.uniforms.inside.value=c.texture,t.setClearColor(m,S)}}function W4(){let t,e,a,o,s,r,f,u,d,c=!1,l=-1,n=!1,i=!1;function h(){const w=t=new AudioContext,k=(x,y=0)=>{const g=w.createGain();return g.gain.value=y,g.connect(x),g},z=(x,y,g,A)=>{const C=w.createBiquadFilter();return C.type=y,C.frequency.value=g,C.Q.value=A,C.connect(x),C},S=w.createDynamicsCompressor();S.threshold.value=-13,S.knee.value=9,S.ratio.value=7,S.attack.value=.003,S.release.value=.124,S.connect(w.destination),e=k(S),a=z(e,"lowpass",750,.59);const T=w.createBuffer(1,w.sampleRate*5,w.sampleRate),R=T.getChannelData(0);for(let x=0;x<R.length;x++)R[x]=Math.random()*2-1;const M=w.createBufferSource();M.buffer=T,M.loop=!0,s=k(z(a,"lowpass",112,3.1)),r=k(z(a,"bandpass",618,.75)),f=k(z(a,"highpass",950,1.8)),d=w.createStereoPanner(),d.connect(f),M.connect(s),M.connect(r),M.connect(d),M.start(),u=k(a),o=[29.37,29.92,43.7,58.4,87.6,116.9,175.3,350.1,354.2].map((x,y)=>{const g=w.createOscillator();g.type=y===2||y===4?"triangle":"sine",g.frequency.value=x;const A=w.createStereoPanner();return A.pan.value=y%2?-.39:.39,A.connect(u),g.connect(k(A,[.099,.096,.079,.068,.051,.031,.013,.006,.005][y])),g.start(),{oscillator:g,hz:x}})}function p(w,k,z,S,T,R=.011){const M=t.createOscillator(),x=t.createGain();M.type="triangle",M.frequency.setValueAtTime(k,w),M.frequency.exponentialRampToValueAtTime(z,w+T*.42),x.gain.setValueAtTime(1e-4,w),x.gain.exponentialRampToValueAtTime(S,w+R),x.gain.exponentialRampToValueAtTime(1e-4,w+T),M.connect(x).connect(a),M.start(w),M.stop(w+T),M.onended=()=>{M.disconnect(),x.disconnect()}}function b(){return t||h(),c=!c,c&&t.resume(),l=-1,c}function m(w,k,z){if(!t)return;const S=t.currentTime;if(!c||z){e.gain.setTargetAtTime(0,S,.04),l=-1;return}if(S-l<.021)return;const T=w.throttle,R=w.boost,M=Math.min(1.35,w.velocity.length()/Xl),x=Math.min(1,Math.abs(w.vector.x)+Math.abs(w.vector.y)+w.spin.length()*.59);R>.17&&!n&&(p(S,91,29,.64,1.08),p(S,171,55,.27,.52),p(S+.054,174,48,.21,.74),p(S+.102,354,921,.04,.72),n=!0),R<.068&&n&&(p(S,264,61,.123,.64),n=!1),w.jolt>.24&&!i&&p(S,129,28,.37,.57),i=w.jolt>.13;const y=(g,A,C)=>g.setTargetAtTime(A,S,C);l<0&&y(e.gain,.71,.071),y(a.frequency,(1240+T*890+840*R)*(1-.66*k),.13),y(s.gain,.28+.58*T+.59*R+.66*w.kick+.52*w.jolt,.041),y(r.gain,.041+.114*T+.113*R+.31*w.kick,.084),y(f.gain,.008+.039*M+.166*x+.19*w.jolt+.31*w.heat+.17*w.air*M+.077*Math.max(0,w.vector.z),.047),y(d.pan,w.vector.x*.53,.053),y(u.gain,.39+.44*T+.46*M+.21*R,.089);for(const{oscillator:g,hz:A}of o){const C=A>150?1+.45*T+.68*R+.23*M:1+.14*T+.12*R+.132*M;y(g.frequency,A*C,A>150?.257:.129)}l=S}function v(w){if(!t||!c)return;const k=t.currentTime;w==="pulse"?(p(k,680,126,.125,.084,.0019),p(k,186,46,.41,.134,.003),p(k+.005,85,33,.32,.201,.006)):(p(k,w==="impact"?123:81,27,.47,.91),p(k+.014,319,68,.108,.43),p(k+.087,89,29,.23,.68))}return{toggle:b,update:m,event:v}}function H4(t){const e=new Pe,a=new ae(5.65),o=new ae;a.fair([[-8,.175,-.09,.24],[-5,.62,-.45,.67],[-1,1.381,-.77,1.23],[2,1.6,-.92,1.45],[4.2,1.02,-.61,.9]],13421247,.694,12,1),a.fair([[-5,.22,.41,.75],[-1.44,.67,1,2.01],[.9,.654,1.23,1.67]],2239024,.85,12,1);for(const s of[-1,1])a.plate([[s,-4],[s*2.3,-2.7],[s*8.3,3.88],[s*8.1,4.8],[s*5.51,4.63],[s,2.3]],-.45,.012,8750464,.072),a.plate([[s*3.44,-1.1],[s*4.26,-.19],[s*4.26,3.85],[s*3.44,3.41]],.013,.026,10370337),a.tube(s*7.74,-.224,3,.188,4.24,3290168,8),a.barrel(s*1.82,.142,[[-3.63,.366],[-1.32,.814],[1.6,.903],[2.1,.866],[4.57,.744]],(r,f)=>r===1?11644840:f%2?4276809:2698289,10,!0),a.beam([s*1.76,.21,1.82],[s*3.24,2.634,4.58],.137,6645353,1.36),o.tube(s*1.82,.14,4.602,.524,.154,ne(6867967,9),10),o.box(7.74*s,-.22,5.11,.192,.148,.13,ne(16071697,8)),a.tube(s*1.82,.142,3.88,.836,.42,4869976,10),a.tube(s*1.82,.142,4.38,.796,.28,1448222,10),a.tube(s*3.672,.073,1.77,.164,3.63,7632250,7);return a.mesh(e,t.hull,!1),o.mesh(e,t.lights,!1),e}function K4(t,e){const a=ce(1131),o=[];for(let i=0;i<13;i++){const h=new Pe,p=new ae(6),b=new ae;t.add(h);const m=i<5?260:920;h.position.set(a(-.68,.68)*m,a(-.2,.26)*m,-m*a(.51,2.2));for(let v=0;v<29;v++){const w=a(-.56,.56)*m,k=a(-.45,.45)*m,z=a(-.57,.7)*m;let S=(.075+.88*a()**4)*m*.0035;v===0&&(S*=3);const T=ne(a()<.3?10260345:5328460,a(.44,1.26)),R=[a(0,6),a(0,6),a(0,6)];p.box(w,k,z,S*1.71,S*.43,S,T,R),v%4===0&&p.box(w+S*.56,k,z,S*.37,S*2.03,S*.32,3355190,R),v%10===0&&b.box(w,k,z,S*.21,S*.31,S*1.46,ne(16766364,1.13),R)}p.mesh(h,e.rail,!1),b.mesh(h,e.lights,!1),o.push(h)}const s=new P0,r=[];for(let i=0;i<1820;i++)r.push(a(-125,125),a(-125,125),a(-125,125));s.setAttribute("position",new Te(r,3));const f=new Me({uniforms:{time:{value:0},intensity:{value:1}},vertexShader:`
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
    }`,depthWrite:!1,transparent:!0,blending:Tt}),u=new Xn(s,f);u.frustumCulled=!1,t.add(u);const d=new P0,c=new Float32Array(r.length*2);for(let i=0;i<r.length;i+=3){const h=r[i],p=r[i+1],b=r[i+2];c.set([h,p,b,h,p,b],i*2)}d.setAttribute("position",new Te(c,3));const l=new Me({uniforms:{time:f.uniforms.time,velocity:{value:j()}},transparent:!0,blending:Tt,depthWrite:!1,vertexShader:`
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
      }`}),n=new yi(d,l);return n.frustumCulled=!1,t.add(n),(i,h,p)=>{n.visible=!!p&&h>16,n.visible&&l.uniforms.velocity.value.copy(p);for(let b=0;b<o.length;b++){const m=i*(.006+74e-5*b);o[b].rotation.set(-m*.416,m*(b%2?1:-1),m*.28)}f.uniforms.time.value=i,f.uniforms.intensity.value=.62+Math.min(.63,h*.0039)}}function Q4(t,e,a){const o=H4(e),s=K4(t,e),r=[],f=[{points:[[-131,53,-376],[-51,92,-483],[388,184,-907],[949,-90,-1589],[1812,-375,-2807],[1779,395,-3815],[102,439,-4357],[-91,-164,-2148],[-99,-83,-959]],speed:73,count:4,offset:.029,scale:1.32},{points:[[433,-31,-724],[176,26,-528],[-53,99,-841],[-123,32,-1653],[559,-207,-2495],[1542,286,-1673],[945,69,-857]],speed:58,count:3,offset:.051,scale:1.27},{points:[[-120,68,480],[13,34,45],[58,29,-245],[143,13,-580],[146,-270,-1483],[522,-621,-1027],[444,-172,580]],speed:101,count:3,offset:.985,scale:.94},{points:[[663,316,-2368],[-242,611,-2491],[-822,928,-1211],[144,572,100],[573,263,-654]],speed:93,count:5,offset:.01,scale:1.33},{points:[[-92,-56,-314],[-38,24,-796],[240,321,-2835],[2658,1285,-3561],[1825,280,1259],[-435,-258,842]],speed:126,count:3,offset:.225,scale:1.03}];for(const{points:z,speed:S,count:T,offset:R,scale:M}of f){const x=new Bo(z.map(g=>j(...g)),!0);x.arcLengthDivisions=640;const y=x.getLength();for(let g=0;g<T;g++){const A=new mc;A.scale.setScalar(M),A.isTraffic=!0,a.push(A);const C=Math.ceil(g/2),D=C*(g%2?-1:1);r.push({obj:A,curve:x,length:y,speed:S,offset:R-C*33/y,side:D})}}const u=r.length,d=o.children.map(({material:z,geometry:S})=>{const T=new Io(S,z,u);return T.instanceMatrix.setUsage(C0),T.frustumCulled=!1,t.add(T),T}),c=new Te(new Float32Array(u*6),3);c.setUsage(C0);const l=new P0;l.setAttribute("position",c);const n=new Xn(l,new Me({transparent:!0,depthWrite:!1,blending:Tt,vertexShader:`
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
    `}));n.frustumCulled=!1,t.add(n);const i=j(),h=j(),p=j(),b=j(),m=j(),v=j(0,1,0),w=j(),k=new ze;return(z,S,T)=>{let R=0;for(const M of r){const x=(1+M.offset+z*M.speed/M.length)%1;M.curve.getPointAt(x,h),M.curve.getTangentAt(x,p),M.curve.getTangentAt((x+.012)%1,m),b.crossVectors(p,v).normalize(),M.obj.position.copy(h).addScaledVector(b,M.side*29),M.obj.position.y+=M.side*8,k.lookAt(w,p,v),M.obj.quaternion.setFromRotationMatrix(k),M.obj.rotateZ(-.285-m.dot(b)*1.28+.078*M.side),M.obj.updateMatrix();for(const y of d)y.setMatrixAt(R,M.obj.matrix);for(let y=0;y<2;y++)i.set(y?1.82:-1.82,.14,4.828).applyMatrix4(M.obj.matrix),c.setXYZ(2*R+y,i.x,i.y,i.z);R++}for(const M of d)M.instanceMatrix.needsUpdate=!0;c.needsUpdate=!0,s(z,S,T)}}function G4(t){const e=t.getContext(),a=e.getExtension("WEBGL_debug_renderer_info"),o=a?e.getParameter(a.UNMASKED_RENDERER_WEBGL):"",s=/swiftshader|llvmpipe|software/i.test(o),r=matchMedia("(pointer:coarse)").matches,f=s?72e4:r?154e4:372e4,u=Math.min(t.capabilities.maxTextureSize,s?1536:r?2048:4096),d=s?0:Math.min(t.capabilities.maxSamples,r?2:4);return{budget:f,shadowSize:u,samples:d}}function X4(t,e,a,o){let s=1,r=0,f=0,u=0,d=0,c=1;function l(){const n=Math.max(1,innerWidth),i=Math.max(1,innerHeight),h=Math.min(devicePixelRatio,Math.sqrt(o.budget/(n*i)))*s;t.aspect=n/i,t.updateProjectionMatrix();const p=n*i*h*h>264e4?Math.min(2,o.samples):o.samples;e.resize(n*h,i*h,s<.7?0:p),a.setDensity(i*h),c=1.5}return window.addEventListener("resize",l),l(),n=>{if((c-=n)>0||n===0||document.hidden||(f+=n,r++,f<1.4))return;const i=r/f;r=0,f=0,u=i<48?u+1:0,d=i>58?d+1:0,u>=2&&s>.56?(s=Math.max(.56,s*(i<30?.72:.86)),l(),u=0):d>=6&&s<1&&(s=Math.min(1,s+.07),l(),d=0)}}const lr=Math.sqrt(27)/2,Ls=.083;let jn=Ls/lr;for(let t=0;t<8;t++)jn=Ls/(lr*Math.sqrt(1-jn));const nt=768,$t=256,sa=256,Jt=Math.PI/($t*2);function Y4(t,e){let a=jn;const o=Math.max(t,1e-5)*lr;let s=Math.sqrt(1/(o*o)-a*a*(1-a)),r=0;const f=4*$t;let u=0;for(;u<$t*12;u++){u<=f&&e&&!(u&1)&&(e[u/2]=a);const d=a*(1.5*a-1),c=3*a-1,l=s*c,n=3*s*s+c*d,i=a;if(a+=Jt*(s+Jt*(d*.5+Jt*(l/6+Jt*n/24))),s+=Jt*(d+Jt*(l*.5+Jt*(n/6+Jt*(9*s*d+c*l)/24))),a>=1||a<=0){a<=0&&(r=Jt*(u+i/(i-a)));break}}return e&&u<f&&e.fill(r?0:1,(u>>1)+1),r}function Z4(){const t=new Uint16Array(4*nt*($t+2)),e=ki.toHalfFloat,a=new Float64Array(2*$t+1),o=new Float64Array(nt),s=new Float64Array(nt);for(let u=0;u<nt;u++){const d=u-sa,c=1+(d<0?-((d/sa)**2):5*(d/(nt-1-sa))**2),l=Y4(c,a);o[u]=Math.asin(c*Ls),s[u]=l?Math.PI-l:-10;const n=e(l?Math.sin(l):0),i=e(l?-Math.cos(l):0);for(let h=0;h<=$t;h++){const p=4*(h*nt+u);t[p]=e(a[h]),t[p+1]=e(a[h+$t]),t[p+2]=n,t[p+3]=i}}let r=sa+1;for(let u=0;u<nt;u++){const d=.56*u/(nt-1);for(;r<nt-1&&s[r]<d;)r++;const c=se.clamp((d-s[r-1])/(s[r]-s[r-1]),0,1),l=se.lerp(o[r-1],o[r],c);t[4*(($t+1)*nt+u)]=e(se.lerp(l,d,se.smoothstep(d,.245,.514)))}const f=new m1(t,nt,$t+2,On,v1);return f.minFilter=f.magFilter=Ma,f.needsUpdate=!0,f}const rl=`
uniform sampler2D rayPaths;
const float shadowAngle=${Ls};
const float rays=${nt}.;
const float entries=${$t}.;
const float criticalIndex=${sa}.;
`,J4=`
${rl}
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
}`,Qr=j(.442,.503,-1).normalize(),ln=.044,Ja=j(-.048,.325,-1).normalize(),il=674e4,ef=Ja.clone().multiplyScalar(il/.111).sub($n),tf=j(0,1,0).projectOnPlane(Ja).normalize().applyAxisAngle(Ja,.27).multiplyScalar(Math.sqrt(1-.249**2)).addScaledVector(Ja,.249),Gr=j(4520688,624381,-12393461),Xr=85600,of=`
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
`,Yr=`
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
`;function af(t,e,a,o,s){const r=new m1(new Uint8Array(s),4096,1,On);r.generateMipmaps=!0,r.minFilter=wa,r.magFilter=Ma,r.needsUpdate=!0;const f={rayPaths:{value:null},singularity:{value:new Ie},polar:{value:new Ie(0,1,0)},ringProfile:{value:r},giantCenter:{value:ef},giantRadius:{value:il},ringPole:{value:tf}};o.wrapS=e.wrapS=a.wrapS=_1;const u=new P0;u.setAttribute("position",new Te([-1,-1,0,3,-1,0,-1,3,0],3));const d=new Me({uniforms:{...t.params,giant:{value:o},lunar:{value:e},relief:{value:a},satellite:{value:Qr},minorCenter:{value:Gr},minorRadius:{value:Xr},lunarRadius:{value:ln},...f,sun:{value:K0},planet:{value:Zl},limb:{value:Yl}},depthWrite:!1,vertexShader:`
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
    ${bo}
    uniform vec3 sun,planet;
    uniform float limb;
    varying vec3 ray;
    ${Yr}
    ${of}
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
    ${J4}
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
    }`}),c=new We(u,d);c.frustumCulled=!1,c.renderOrder=999;const l=ce(1358),n=[],i=[],h=[];for(let w=0;w<44e3;w++){const k=l(0,Z),z=l(-1,1),S=Math.sqrt(1-z*z),T=S*Math.cos(k),R=S*Math.sin(k),M=new Ie(T,z,R);if(M.dot(Qr)>Math.sqrt(1-ln*ln))continue;const x=Math.pow(l(),12),y=(.008+l(.005,.053)+.46*x*x)*Math.min(1,3*(1-M.dot(K0)));n.push(T,z,R),i.push(y*l(.61,1),y*.89,y*l(.76,1.4)),h.push(l(.45,1.1)+x*1.32)}const p=new P0;p.setAttribute("position",new Te(n,3)),p.setAttribute("color",new Te(i,3)),p.setAttribute("size",new Te(h,1));const b=new Me({vertexColors:!0,transparent:!0,blending:Tt,depthWrite:!1,uniforms:{...t.params,scale:{value:1},...f,minorCenter:{value:Gr},minorRadius:{value:Xr}},vertexShader:`
    ${Yr}
    ${rl}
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
    void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(tint*exp(-dot(q,q)*13.),1.);}`}),m=new Xn(p,b);m.frustumCulled=!1,c.add(m);let v=1;return m.onBeforeRender=(w,k,z)=>{b.uniforms.scale.value=z.fov<0?.25:v},c.gravity=w=>{const k=f.singularity.value;w?(f.rayPaths.value??=Z4(),k.set(.414,-.065,-1).normalize().applyQuaternion(w),f.polar.value.set(0,1,0).applyQuaternion(w)):k.setScalar(0)},c.setDensity=w=>{v=Math.min(1.9,w/960)},c}const sf=`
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
}`,nf=`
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
}`;function rf(t,e,a,o,s,r,f){const u=Array.from({length:2},()=>new S0(1,1,{type:f,depthBuffer:!1})),d=r.uniforms,c=t(sf,{depth:s.depthTexture,img:s.texture,clipAB:d.clipAB.value,logRange:d.logRange.value,px:d.px.value,focus:1,scale:0}),l=t(nf,{field:u[0].texture,aspect:new y0,feather:0});return d.apertureImage={value:null},d.defocus={value:0},function(i,h){const p=h>.001&&i>.12;if(d.defocus.value=p?1:0,!p)return;const b=s.height,m=s.width/b,v=.012/d.slope.value.y,w=.026,k=h*.009*v/(.024*Math.max(.08,i-v)*w),z=Math.min(656,Math.max(1,b>>1)),S=Math.max(1,Math.round(z*m));for(const T of u)T.setSize(S,z);c.uniforms.img.value=d.img.value,c.uniforms.focus.value=i,c.uniforms.scale.value=k,l.uniforms.aspect.value.set(w/m,w),l.uniforms.feather.value=1/(z*w),a.material=c,e.setRenderTarget(u[0]),e.render(a,o),a.material=l,e.setRenderTarget(u[1]),e.render(a,o),d.apertureImage.value=u[1].texture}}function lf(){const t=document.createElement("canvas"),e=1536,a=1024;t.width=e,t.height=a;const o=t.getContext("2d"),s=ce(4851);o.fillStyle="black",o.fillRect(0,0,e,a);for(let f=0;f<6700;f++){const u=s(0,e),d=s(0,a);o.strokeStyle="rgba(255,255,255,"+s(.04,.39)+")",o.lineWidth=s(.2,1.12),o.beginPath();const c=s(1,4);o.ellipse(u,d,c*.37,c,s(0,6),0,s(.5,5)),o.stroke()}for(let f=0;f<1520;f++){const u=s(0,e),d=s(0,a),c=s(0,6),l=s(4,41);o.strokeStyle="rgba(255,255,255,"+s(.016,.125)+")",o.lineWidth=s(.17,.94),o.beginPath(),o.moveTo(u,d),o.lineTo(u+l*Math.sin(c),d+l*Math.cos(c)),o.stroke()}const r=new ks(t);return r.wrapS=r.wrapT=_1,r}const Zr=`
varying vec2 st;
void main(){st=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,cf=`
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
}`,ff=`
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
}`,df=`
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
}`;function uf(t,e,a,o){const r=t.extensions.has("EXT_color_buffer_float")?v1:Ss,f=new S0(1,1,{type:r,depthBuffer:!1}),u=new S0(1,1,{type:r,depthBuffer:!1});let d=!1;const c=new S0(1,1,{type:r,samples:4,depthTexture:new zi(1,1,a?Wn:Si)}),l=Array.from({length:6},()=>new S0(1,1,{type:r,depthBuffer:!1})),n=new P0;n.setAttribute("position",new Te([-1,-1,0,3,-1,0,-1,3,0],3));const i=new za;function h(F,q){const I={};for(const[$,O]of Object.entries(q))I[$]={value:O};return new Me({uniforms:I,vertexShader:Zr,fragmentShader:F,depthTest:!1,depthWrite:!1})}const p=h(cf,{img:null,weather:f.texture,lensDepth:c.depthTexture,ground:0,nearThreshold:a?(e.near*e.far/90-e.near)/(e.far-e.near):Math.log2(91)/Math.log2(e.far+1),first:0,px:new y0}),b=[0,1].map(()=>new S0(1,1,{type:r,depthBuffer:!1})),m=h(ff,{radiance:c.texture,cover:f.texture,slope:new y0,sunCenter:new Ie,reduced:l.at(-1).texture,history:b[0].texture,delta:-1,heightM:0});let v=0;const w=h(df,{clouds:f.texture,heightM:0,heat:0,throughGlass:0,iris:b[0].texture,img:c.texture,depth:c.depthTexture,px:new y0,source:new Ie,previous:new ze,slope:new y0,shutter:0,cabin:0,head:new y0,glass:lf(),clipAB:new y0(e.near*e.far/(e.far-e.near),e.near/(e.far-e.near)),logRange:Math.log2(e.far+1),time:0,exposure:1.034,engagement:0});l.forEach((F,q)=>w.uniforms["b"+q]={value:F.texture});const k=Gi(o,c.depthTexture,Zr,w.uniforms.logRange,w.uniforms.clipAB),z=new S0(1,1,{depthBuffer:!1,format:ya,minFilter:L1,magFilter:L1}),S=h(`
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
    }`,{depth:c.depthTexture,cutoff:a?w.uniforms.clipAB.value.x/84-w.uniforms.clipAB.value.y:Math.log2(85)/w.uniforms.logRange.value});k.defines.NEAR_MASK=1,k.uniforms.openTiles={value:z.texture},k.uniforms.useMask={value:!1};const T=h(`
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
    }`,{air:u.texture,dense:0,packedRows:1,depth:c.depthTexture,clipAB:w.uniforms.clipAB.value,logRange:w.uniforms.logRange.value}),R=new We(n,w);R.frustumCulled=!1;const M=rf(h,t,R,i,c,w,r),x=new S0(1,1,{type:r,depthBuffer:!1}),y=h(`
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
    }`,{radiance:c.texture,depth:c.depthTexture,weather:f.texture,cutoff:p.uniforms.nearThreshold.value}),g=new m1(new Uint8Array(4),1,1);g.needsUpdate=!0;let A,C;function D(F){A=F;const q=F.material;q.uniforms.pitting.value=w.uniforms.glass.value,C=new Me({defines:{...q.defines,REFRACT:1},uniforms:{...q.uniforms,background:{value:c.texture},backDepth:{value:c.depthTexture},weatherLayer:{value:f.texture},pixel:w.uniforms.px,frustum:w.uniforms.slope,logRange:w.uniforms.logRange,clipAB:w.uniforms.clipAB},vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,vertexColors:!0,depthTest:!1,depthWrite:!1})}t.autoClear=!1;function E(F,q,I=4){F=Math.round(F),q=Math.round(q),c.samples!==I&&(c.dispose(),c.samples=I),t.setSize(F,q,!1),c.setSize(F,q),z.setSize(Math.ceil(F/4),Math.ceil(q/4)),d=F*q>=1228800;const $=Math.min(.753,Math.sqrt(518400/(F*q))),O=d?Math.max(2,2*Math.round(.5*F*$)):Math.max(1,Math.floor(F*$)),K=Math.max(1,Math.floor(q*$));f.setSize(O,K),u.setSize(d?O:1,d?K:1),k.uniforms.screenHeight.value=K;const Y=d?2:1;k.uniforms.guard.value.set(Math.ceil(Y*F/O+Math.max(2.29,1.18*F/q)+.5),Math.ceil(Y*q/K+Math.max(1.18,2.29*q/F)+.5)),w.uniforms.px.value.set(1/F,1/q);for(const Q of l)F=Math.max(1,F>>1),q=Math.max(1,q>>1),Q.setSize(F,q)}const U=new ze,L=new Ie,V=new ze,N=new Ie;let B=-1;function P(F,q,I,$,O,K=0,Y=0){const Q=w.uniforms;Q.cabin.value=se.smoothstep(I,.94,1),Q.head.value.set($.yaw*.5,$.pitch*.5);const W=q-B;Q.shutter.value=W>0&&W<.065?Math.min(.79,.0048/W):0,B=q,N.setScalar(0),O&&N.copy(O),N.sub(L),L.setScalar(0),O&&L.copy(O),N.lengthSq()>24e4&&(Q.shutter.value=0),V.makeTranslation(N).multiply(e.matrixWorld),Q.previous.value.multiplyMatrices(U,V),Q.slope.value.set(1/e.projectionMatrix.elements[0],1/e.projectionMatrix.elements[5]),U.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);const G=!!A&&A.parent.visible&&A.parent.parent.visible&&e.fov<24&&I<.5;G&&(A.visible=!1),t.setRenderTarget(c),t.clear(),t.render(F,e),G&&(A.visible=!0),Q.heat.value=o.heating.value,Q.engagement.value=o.engagement.value,Q.exposure.value=1.034*2**o.exposure.value,Q.heightM.value=o.altitude.value;const J=I>.75&&d;k.uniforms.useMask.value=J,J&&(t.setRenderTarget(z),R.material=S,t.render(R,i)),R.material=k,k.uniforms.basis.value.setFromMatrix4(e.matrixWorld),k.uniforms.slope.value.copy(Q.slope.value),k.uniforms.from.value.subVectors(e.position,o.terrainBase.value);const ee=d&&Q.heightM.value<26300,re=se.smoothstep(Q.heightM.value,19700,26300),_=ee&&re===0;if(k.uniforms.detailBudget.value=ee?1-re:0,k.uniforms.pixelStep.value=_?1/f.width:0,ee&&(u.viewport.z=_?f.width/2:f.width,T.uniforms.packedRows.value=Number(_),T.uniforms.dense.value=re),t.setRenderTarget(ee?u:f),t.render(R,i),ee&&(R.material=T,t.setRenderTarget(f),t.render(R,i)),G){x.setSize(c.width,c.height),t.setRenderTarget(x),R.material=y,t.render(R,i);const xe=A.material;A.material=C,t.render(A,e),A.material=xe}Q.throughGlass.value=Number(G);const H=G?x:c;Q.img.value=m.uniforms.radiance.value=H.texture,Q.clouds.value=p.uniforms.weather.value=m.uniforms.cover.value=G?g:f.texture,R.material=p,p.uniforms.ground.value=1-se.smoothstep(Q.heightM.value,4200,19500);let X=H;for(const xe of l)t.setRenderTarget(xe),p.uniforms.img.value=X.texture,p.uniforms.px.value.set(1/X.width,1/X.height),p.uniforms.first.value=X===H?1:0,p.uniformsNeedUpdate=!0,t.render(R,i),X=xe;R.material=m;const te=m.uniforms,oe=w.uniforms.source.value;oe.copy(K0).transformDirection(e.matrixWorldInverse);const be=-oe.z;oe.applyMatrix4(e.projectionMatrix).multiplyScalar(.5).addScalar(.5),oe.z=be,te.sunCenter.value.copy(oe),te.slope.value.copy(Q.slope.value),te.history.value=b[v].texture,te.heightM.value=Q.heightM.value,te.delta.value=W>.5?-1:W,v=1-v,t.setRenderTarget(b[v]),t.render(R,i),Q.iris.value=b[v].texture,M(K,Y),t.setRenderTarget(null),R.material=w,w.uniforms.time.value=q,t.render(R,i)}return{installPane:D,pits:w.uniforms.glass.value,render:P,resize:E,cut(){B=-1}}}const hf=4e-4,ll=.903,es=[{name:"Cabin services",x:-.668,z:-3.32,w:622,h:778},{name:"Data and video",x:.668,z:-3.32,w:622,h:778},{name:"Power distribution",x:.668,z:-3.033,w:778,h:622}],bs=t=>hf*622/t.w,Vo=1024,lt=Vo*2,Vn=1053209,Jr=1579035,cl=2500138,na=4737352,pf=15387218,fl=7542572,dl=9145733,mf=[Vn,pf,fl,7282731],ul="#e8e6ce",hl=["2","3","5","7½","10","15","20","25"];function xf(t,e,a,o,s){const{w:r,h:f}=a,u=o%2*Vo+16,d=Math.floor(o/2)*Vo+16,c=(Vo-32)/Math.max(r,f);e.save(),e.translate(u,d),e.scale(c,c),e.textAlign="center",e.textBaseline="middle";const l=(x,y,g,A=9,C=ul)=>{e.font="500 "+A+"px Arial, Helvetica",e.fillStyle=C,e.fillText(x,y,g)},n=(x,y,g,A,C=1,D="#c8ccbe")=>{e.beginPath(),e.moveTo(x,y),e.lineTo(g,A),e.lineWidth=C,e.strokeStyle=D,e.stroke()},i=(x,y,g,A,C)=>{e.beginPath(),e.roundRect(x,y,g,A,Math.min(C,g/2,A/2))},h=(x,y,g,A)=>{e.beginPath(),e.arc(x,y,g,0,6.2832),e.fillStyle=A,e.fill()},p=(x,y,g,A,C,D,E)=>t.box(x,-y,C,g,A,D,E),b=(x,y,g,A,C,D,E,U,L)=>{t.coat(()=>t.face([j(x,-y-A,C),j(x+g,-y-A,C),j(x+g,-y,C),j(x,-y,C)],16777215,[[D/lt,1-(E+L)/lt],[(D+U)/lt,1-(E+L)/lt],[(D+U)/lt,1-E/lt],[D/lt,1-E/lt]]))};function m(x,y,g,A,C,D,E,U=5){const L=x+g/2,V=(N,B)=>[N,g/2-B,-y-A+B,-y-B,(U-B)*2/(g-2*B),L];t.hull([V(D,0),V(C-1.6,0),V(C,1.45)],E)}const v=(x,y,g,A,C,D,E=7)=>{m(x,y,g,A,C,-20,na,E),e.fillStyle=D,i(x,y,g,A,E),e.fill(),e.strokeStyle="rgba(221,222,207,.23)",e.lineWidth=1.2,e.stroke();const U=1.45;b(x+U,y+U,g-U*2,A-U*2,C+.17,u+(x+U)*c,d+(y+U)*c,(g-U*2)*c,(A-U*2)*c)};function w(x,y,g,A,C=9){const D=x.length*C*.323+6;if(l(x,y,g,C),!(D>A*.5))for(const E of[-1,1])n(y+E*D,g,y+E*A/2,g),n(y+E*A/2,g,y+E*A/2,g+5)}function k(x,y,g=0,A=5){h(x,y,A+1,"#12161c"),t.barrel(x,-y,[[g,A],[g+1.6,A*.94],[g+2.2,A*.71]],ne(dl,s(.45,1.22)),9,!0);const C=s(-1,1);for(const D of[C,C+1.571])t.box(x,-y,g+2.31,A*1.27,A*.32,.54,Jr,[0,0,D])}function z(x,y,g=0,A=15){h(x,y,A+2.2,"#0a0c10");for(const C of[-1,1])h(x,y+C*(A+3),A*.214,"#0d1015");t.barrel(x,-y,[[g-.12,A],[g+1.09,A],[g+2.12,A*.924]],ne(10131852,s(.71,1.11)),16,!0),s()<.11&&t.box(x,-y,g+2.35,A*1.54,1,.43,na,[0,0,s(-.58,.33)])}function S(x,y,g,A,C=8921911){m(x-A*1.8,y-A*1.45,A*3.6,A*2.9,g+31,g+24,C,4);for(const D of[-1,1])p(x,y+D*1.34*A,A*3.61,3.6,g+13,25,C);t.barrel(x,-y,[[g+30.8,A*.64],[g+32,A*.58],[g+32.5,A*.44]],cl,12,!0),p(x,y,A*.73,2,g+32.8,.71,Vn),p(x,y-A*1.34,A*3.54,1.13,g+31.2,.6,13926787)}function T(x,y,g=0,A=5,C=16,D=0,E=0){const U=g<0?2:g===4?30:C;if(x+=(r*.5-x)*U*bs(a)/.356,y+=(f*.5-y)*U*bs(a)/.356,g===-1)return z(x,y,E,C*.951);if(g===-2){h(x,y,C+3,"#30151a"),t.barrel(x,-y,[[E,C*1.22],[E+2,C*1.14],[E+2.1,C*.78]],fl,20),h(x,y,C,"#43403c"),n(x-C,y,x+C,y),n(x,y-C,x,y+C);return}const L=g===4;L&&(g=0);const V=ne(mf[g],s(.74,1.18)),N=C/16,B=e.createRadialGradient(x,y,8*N,x+2,y+2,29*N);B.addColorStop(0,"#06070b"),B.addColorStop(1,"rgba(0,0,0,0)"),h(x+2,y+2,29*N,B),t.at(x,-y,E,[0,0,0],()=>{t.m.scale(j(N,N,N));const P=ne(4934473,s(.47,.94));D&&(t.hull([[0,19,-19,19,.24],[2.47,19,-19,19,.24],[3.82,18.14,-18,18,.29]],P),t.box(0,17.55,4.05,28.1,1.27,.97,na));const F=ne(6644835,s(.31,.91));t.barrel(0,0,[[0,17.41],[4.17,17.7],[5.39,16],[7.14,14.71]],$=>$===1?F:Jr,14),t.barrel(0,0,[[6.9,14.6],[13,14.25],[15.64,13.6],[16.36,9.45],[14.62,7.88]],V,16);const q=L?27:16.18;t.barrel(0,0,[[13.88,6.67],[q,6.86]],Vn,12,!0);const I=Math.max(0,hl.indexOf(String(A)));if(b(-5.26,-5.26,10.52,10.52,q+.23,Vo+I*92+8,Vo+35,79,79),D){const $=D<0?-1:1,O=D===2?[-1,1]:[$];for(const K of O){const Y=20*K;t.hose([[Y,-18,0],[Y,-17,21],[Y,-12,24],[Y,14,24],[Y,18,20],[Y,18,0]],3.57,P,8,8),t.box(Y,0,10.38,5.8,35,19,na)}}}),L&&S(x,y,E,C)}const R=(x,y,g)=>n(x,g,y,g,1.1,"#a3a697");function M(){e.fillStyle="rgba(196,186,160,.42)";for(let x=0;x<834;x++)e.fillRect(s(2,r-2),s(1,f-2),s(.16,1.69),s(.22,1.08));e.restore()}return{text:l,line:n,disk:h,rect:p,slab:m,plate:v,screw:k,plug:z,breaker:T,label:w,wire:R,finish:M}}function vf(t){const{text:e,plate:a,line:o,wire:s,screw:r,label:f,breaker:u,rect:d}=t;a(-1,-2,625,782,-6,"#b7b8ae");const c=[134,221,308,422,509,599,704],l=[["SRC","TK A","H₂O","DUMP","PUMP","VENT"],["H₂O","INLET","VENT","VALVE","WASH","HEAT"],["LOOP A","LOOP B","MAIN","AUX","SUMP","RCS"],["VENT","PORT","FLUID","PUMP","STBD","CAB"],["MAP","SEAT","PORT","RIGHT","FLOOD","AIR"],["DECK","BUNK","CABIN","AIRLOCK","FAN","SW 2"],["OXY","TANK","MODULE","RES","H₂O","MON"]],n=[[0,0,1,0,-1,1],[2,0,1,1,1,1],[1,1,0,1,1,-1],[-1,4,2,2,2,-2],[1,0,0,0,-1,2],[0,1,1,1,0,0],[-1,-1,0,0,0,0]],i=[[-1,-1,1],[1,1,1],[1,-1,-1],[3,3,-1],[-1,-1,3],[1,4,3],[0,0,0]],h=[[0,0,1],[-1,-1,-1],[1,1,-1],[4,-1,4],[1,1,1],[1,1,1],[0,0,0]];for(let p=-1;p<=1;p++){const b=p*304,m=Math.max(0,168+b),v=Math.min(622,468+b),w=p===0?"#3c4152":"#404454";a(m,54,v-m,303,0,w,11),a(m,361,v-m,399,0,w,11),p||(f("MAIN  B",317,79,264,11),f("WATER   SUPPLY",296,91,161,8),f("EXTERNAL  HEATERS",307,259,244,8),f("CABIN  SERVICES",327,374,237,8),f("INSTRUMENT  LIGHTS",334,468,226,8),f("ESS  2  CA",319,642,263,10),s(183,457,631));for(let k=0;k<7;k++){const z=c[k];for(let S=0;S<6;S++){const T=196+S*48.65+b;if(T<11||T>614)continue;const R=(p<0?i[k][S-3]:p>0?h[k][S]:n[k][S])??0,M=R<0?0:(S+k)%3===1?2:(k+S)%2?-1:0;u(T,z,R,[3,5,3,5,10,20][(k+S)%6],14.05,M),R>=0&&(e(l[k][S],T,z-32,8.2),e(["1 / 2","VLV","PRI","2 / 3","AUX","HTR"][S],T,z-23,7,"#dbd8c6")),S===2&&R>0&&o(T-19,z-21,T-19,z-1)}}for(const k of[196,363,442])k+b>8&&k+b<615&&r(k+b,78,.1,5.72)}for(const p of[101,456]){d(p,47,26,95,9,15,1447462),d(p,40,32,12,14,9,5658728),d(p-37,743,32,77,8,18,2168882);for(let b=0;b<5;b++)d(p-37+(b-2)*5.3,743,1.74,74,17.8,1.8,3155780)}e("S6B",321,742,14)}function bf(t){const{plate:e,label:a,text:o,line:s,screw:r,rect:f,breaker:u}=t;e(-1,-1,624,780,-6,"#565b5d"),a("MAIN   B",299,21,333,12);const d=[121,221,335,436,546,647],c=[[0,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,-1],[1,1,2,-2,-1,-1],[1,1,1,1,1,2],[0,-1,-1,1,1,1],[0,0,0,-1,-1,-1]],l=[["AUDIO","DECK","SPKR","SET","TALK","MAIN"],["INT","MIC","CONTROL","BUS","NAV","AUX"],["ELEC","ANT","CABLE","FEED","TRIM","LINK"],["CAM A","HEAT","CAM B","CTRL","MON 2","CCTV"],["FLOOD","LIGHT","AUX","CAM R","CAM L","SYNC"],["RIGHT","AUDIO","AUD CTR","NET","RES","TEST"]];for(const n of[-354,0,354]){const i=Math.max(0,126+n),h=Math.min(622,476+n);for(let p=0;p<3;p++){const b=36+218*p;e(i,b,h-i,216,1,p===2?"#525753":"#484e4f",13),f((i+h)/2,b+3,h-i-11,4.1,5.1,8.4,cl);for(const m of[i+4,h-4])f(m,b+108,7,198,6.1,9.8,3684923);for(const m of[i+16,h-16])r(m,b+12,1,4.3)}for(let p=0;p<6;p++){const b=d[p];for(let m=0;m<6;m++){const v=162+55.15*m+n;if(v<9||v>611)continue;const w=n<0?[[-1,-1],[-1,0],[-1,-1],[1,1],[1,1],[2,2]]:[[0,0,0],[0,0,0],[0,0,0],[1,1,1],[0,0,0],[0,0,0]],k=n?w[p][n<0?m-4:m]??-1:c[p][m];u(v,b,k,[3,5,10,"7½",3,5][m],15.93,(p+m)%4===0?1:-1,1),k>=0&&(o(l[p][m],v,b-38,9.4),o(["PANEL","HTR","P / T","UNIT","CH 1","AUX"][m],v,b-27,8.5))}}}a("KU",217,278,151,11),a("TV",314,372,314,11),a("ESS   2CA",294,577,298,10);for(const n of[167,596])r(326,n,1,6);s(159,723,450,723),o("R14",335,737,17);for(const n of[52,294,547])r(n,737,-5,8)}function gf(t){const{plate:e,rect:a,breaker:o,label:s,line:r,text:f,screw:u}=t;e(-1,-1,780,625,-9,"#939799"),e(0,0,113,551,-3,"#343a3b"),e(661,0,117,551,-3,"#3c4243"),e(124,-1,528,557,-2,"#393e40",13),e(155,10,464,511,0,"#383d3e",11),e(125,562,520,121,-1,"#616768");const d=["FLIGHT  PROCESSORS","POWER  AND  ANNUNCIATORS","CABIN  PRESSURE","STEERING  AND  INSTRUMENTS"],c=[["FLT 3","DATA","BAY 1","BAY 2","ALT","PUMP","PRESS","CONTR","TIMER","SYNC","VOL"],["TACAN","HEAT","TEMP","FIRE","VOLT","RIGHT","CAB","FWD","AFT","LAMP","AUX"],["RAD 1","RAD 2","NOSE","CABIN","SUPPLY","OXY","VALVE","INLET","ECS","FAN","VENT"],["ALT","MLS","ADC","STAR","ACCEL","LEFT","RIGHT","LIGHT","DIM","CH 2","NAV"]];for(let l=0;l<4;l++){const n=[177,254,329,395][l];s(d[l],378,n-48,387,8),f("BCDE"[l],150,n,10),a(385,n+2,425,39,1.42,2.48,3487801);for(let i=0;i<11;i++){const h=194+38.1*i,p=i===10||i===8&&l===2||i===5&&l===3?-1:(l===1||l===3)&&i<2?3:0;o(h,n-(i-5)*.55,p,(l+i)%2?3:5,12.56,i%3===0?-1:1,3),p>=0&&(f(c[l][i],h,n-32,7.2),f(["A1","B2","AC","2 / 3","FWD","AUX"][i%6],h,n-24,7))}}for(const l of[82,476]){const n=l===82?5:8;for(let i=0;i<n;i++){const h=191+i*40;o(h,l,i===2||i===5?4:0,10,13,2,1),i!==2&&i!==5&&a(h,l,16,4,18,3,dl),f(["PUMP","H2O","NAV","CTRL","TRIM","GEN","DATA","AUX"][i],h,l-29,8.1)}}for(const l of[-1,1]){const n=388+l*290;for(const i of[91,450]){a(n,i,31,59,3,11,5527128);for(const h of[-1,1])u(n,i+h*12,8.58,5)}for(let i=0;i<5;i++)o(l<0?13:755,103+i*73,l<0?-1:0,3,12,1,-3);for(const i of[36,165,298,433,513])u(388+l*249,i,-1,5)}for(const l of[-1,1]){const n=388+l*143;a(n,532,80,36,3,9,na);for(const i of[-1,1])u(n+i*13,532,7.55,6);u(n,22,.2,5)}r(167,117,167,416),r(167,416,602,416),r(602,416,602,117),f("015",392,544,14)}function yf(t,e){const a=[],o=ce(937927),s=new ae(214,74193),r=Gt(lt,lt,u=>{u.fillStyle="#0a0b12",u.fillRect(0,0,lt,lt),u.textAlign="center",u.textBaseline="middle";for(const[d,c]of hl.entries())u.fillStyle=ul,u.font="bold 48px Arial",u.fillText(c,Vo+47+92*d,Vo+76);for(const[d,c]of es.entries()){const l=s.idx.length,n=s.p.length;s.at(c.x,ll,c.z,[-Math.PI/2,0,0],()=>{const h=bs(c);s.m.scale(j(h,h,h)),s.at(-c.w/2,c.h/2,0,[0,0,0],()=>{const p=xf(s,u,c,d,o);[vf,bf,gf][d](p),p.finish()})});const i=new gi().setFromArray(s.p.slice(n));a.push({start:l,end:s.idx.length,bounds:i})}});e.inserts.uniforms&&(e.inserts.uniforms.legend={value:r});const f=s.mesh(t,e.inserts);return f.userData.slices=a,f}const Fo=j(0,.647,-3.602);function pl(t){return-.184*t.x}function ml(t){return .084*t.z+.072*t.y}const cn=2500651,ra=8750465,S1=1381655,Ln=4736060;function wf(t,e){const a=new ae(.128,95142);a.at(0,0,0,[-Math.PI/2,0,0],()=>{a.barrel(0,0,[[0,.023],[.048,.025],[.051,.034],[.056,.033],[.076,.028],[.087,.034],[.096,.035],[.103,.029],[.146,.025],[.181,.026],[.196,.031],[.223,.021]],cn,30,!0);for(const[s,r,f,u]of[[.043,.028,.009,ra],[.054,.034,.007,S1],[.068,.031,.006,ra],[.081,.036,.007,Ln]])a.barrel(0,0,[[s,r-.003],[s+.002,r],[s+f,r],[s+f+.001,r-.002]],u,32);for(let s=0;s<24;s++){let r=Z*s/24;a.tube(.033*Math.cos(r),.033*Math.sin(r),.055,.00141,.004,S1,5)}}),a.at(0,.0124,0,[0,0,-.048],()=>{a.fair([[-.038,.021,.186,.22],[-.03,.033,.183,.23],[-.014,.041,.177,.234],[.018,.042,.178,.233],[.027,.04,.18,.231],[.031,.037,.18,.227]],cn,.788,24),a.fair([[.026,.039,.18,.229],[.032,.039,.18,.23],[.0336,.037,.181,.228]],3487545,.65,24);for(const s of[-1,1])for(const r of[-1,1])a.tube(s*.031,.205+.017*r,.034,.0023,.002,ra,10),a.tube(s*.031,.205+.017*r,.035,.001,6e-4,cn,6);a.at(-.004,.223,.03,[-.377,.31,.194],()=>{a.barrel(0,0,[[0,.014],[.006,.015],[.008,.013],[.013,.009],[.014,.008]],Ln,24,!0),a.barrel(0,0,[[.011,.009],[.018,.007],[.023,.009],[.028,.01],[.03,.0098],[.03,.008],[.026,.0072]],S1,24),a.tube(0,0,.025,.0072,.002,1053203,22);for(let s=0;s<16;s++){const r=s*Z/16;a.tube(.0096*Math.cos(r),.0096*Math.sin(r),.027,63e-5,.004,3882305,5)}});for(const[s,r,f,u]of[[-.021,.195,1655103,.009],[.018,.199,14969903,.011],[-.002,.199,S1,.0063]]){a.tube(s,r,.034,u+.0026,.004,ra,12),a.barrel(s,r,[[.035,u+.001],[.039,u+9e-4],[.041,u]],1052948,20,!0),a.barrel(s,r,[[.039,u*.796],[.043,u*.811],[.045,u*.648],[.0455,u*.33]],f,20,!0);for(let d=-2;d<=2;d++)a.box(s,r+u*d*.213,.0455,u*1.05,68e-5,61e-5,f)}for(const s of[-1,1])a.at(.024*s,.219,.031,[-.38,.195*s,.17],()=>{a.tube(0,0,.003,.009,.009,9536356,8),a.tube(0,0,.009,.007,.005,S1,18),a.barrel(0,0,[[.01,.005],[.013,.006],[.018,.0046]],4472891,18,!0),a.box(0,0,.018,.006,.001,6e-4,S1)})});const o=a.mesh(t,e.trim);return o.position.copy(Fo),o}const ei=7433576,ti=4999487,xl=3618616,Mf=5723733;function kf(t,e,a){const o=new ae(.093,528),s=[[-.016,.143,.026,.038,.009],[-.004,.143,.028,.048,.014],[.008,.142,.027,.052,.021],[.017,.144,.027,.055,.028],[.033,.145,.022,.056,.036],[.045,.146,.023,.056,.037],[.055,.147,.027,.055,.036],[.067,.149,.036,.05,.036],[.079,.151,.04,.045,.033],[.094,.154,.05,.044,.035],[.111,.157,.062,.043,.038],[.124,.158,.07,.038,.036]],r=(d,c,l=0)=>{const[n,i,h,p,b]=s[d],m=c/40*Z,v=Math.cos(m),w=Math.sin(m),k=Math.min(1,Math.max(0,(d-5)*.17)),z=.008*(1-Math.abs(w))*(1+Math.abs(v))-.00298*Math.cos(15*v)*Math.max(0,1-d*.23),S=.00164*Math.sin(9*m+d*.68)*Math.cos(m*.5+d*.41)+43e-5*Math.cos(16*m+d);return j(n-(h-.021)*k*.07-(w*.013+v*.009)*k+z*(d<2?.37:d<5?1:.55),i+v*(p+l+S)-.004*(1-k),h+w*(b+l+S)*(1+.29*k)+.0015*Math.sin(12*v)*Math.max(0,1-d*.12))},f=(d,c,l)=>s.slice(d,c).map((n,i)=>Array.from({length:40},(h,p)=>r(d+i,p,l)));o.surface(f(0,12,0),ei,!0,!0,-.05),o.coat(()=>o.surface(f(3,9,.00127),xl,!1,!0,.05));for(const d of[3,8]){const c=Array.from({length:43},(l,n)=>r(d,n,.00164).toArray());o.hose(c,87e-5,Mf,6,62);for(let l=0;l<37;l++){const n=(l+.5)*40/37;let i=r(d,n,.0021),h=r(d,n+.61,.0021);const p=d===3?.0016:-.0016;i.x+=p,h.x+=p,o.beam(i.toArray(),h.toArray(),44e-5,8880242,44e-5,5)}}for(let d=0;d<4;d++){const c=.101+d*.0235,l=[-.029,-.035,-.0375,-.034][d],n=c+.0011*d,i=[.0097,.0119,.01207,.0113][d],h=[[.034,c+.001,.037,.012,.011],[.012,c-.001,.041,i*1.07,i*1.06],[-.005,n,.039,i*.957,i*.943],[l*.62,n+71e-5,.033,i*.97,i*1.09],[l*.92,n+.003,.023,i*.928,i],[l,n+.003,.01,i*.961,i],[l,n+.002,-.006,i*.88,i*.914],[l*.81,n+.001,-.019,i*.861,i*.927],[l*.48,n+.001,-.03,i*.757,i*.828],[l*.34,n+.001,-.032,i*.44,i*.493],[l*.235,n+.001,-.032,.0017,.0016]],p=a(o,h,ei,814+d*43,.00193,29,20),b=p[2].reduce((v,w,k,z)=>w.z+.46*w.y>z[v].z+.46*z[v].y?k:v,0),m=p.slice(0,24).map(v=>v[b].toArray());o.hose(m,464e-6,7958110,5,27)}const u=[[.089,.172,.049,.022,.018],[.077,.182,.051,.02,.02],[.064,.193,.047,.018,.019],[.054,.202,.05,.016,.018],[.048,.205,.055,.0158,.0162],[.04,.207,.06,.015,.0134],[.038,.206,.059,.013,.0131],[.034,.205,.057,.009,.0094],[.031,.204,.055,.004,.0044]];o.coat(()=>{const d=a(o,u,4275769,341,.00153,32,24),c=d[16].reduce((l,n,i,h)=>n.z>h[l].z?i:l,0);o.hose(d.map(l=>l[c].toArray()),76e-5,4406841,5,34);for(const l of[16,18]){const n=d[l];o.hose(Array.from({length:17},(i,h)=>n[(c+h+16)%24].toArray()),5e-4,4801081,6,21)}},.84),o.mesh(t,e.suit)}function zf(t,e,a,o){const s=new ae(.207,311),r=7629914;o(s,[[0,0,-.012,.027,.028],[0,0,.006,.034,.033],[0,0,.027,.039,.04],[0,0,.077,.049,.048],[0,0,.11,.064,.057],[0,0,.156,.065,.063],[0,0,.243,.072,.069],[0,0,.311,.08,.073],[0,.005,.392,.083,.077],[0,.002,.438,.064,.056]],4671547,416,.0118,86,38);const d=[[-.034,.025,.026],[-.027,.037,.042],[-.02,.042,.047],[-.012,.041,.045],[.008,.043,.046],[.016,.047,.047],[.024,.049,.047],[.031,.048,.044],[.046,.05,.047],[.052,.053,.051],[.057,.054,.052],[.062,.052,.05],[.074,.055,.055],[.082,.057,.055],[.084,.054,.053]].map(([m,v,w],k)=>Array.from({length:40},(z,S)=>{const T=Z*S/40,R=.00167*Math.sin(T*7+k*.368)+76e-5*Math.cos(9*T-1.1*k);return j((v+R)*Math.cos(T),(w+R)*Math.sin(T),m+.00139*Math.sin(4*T+k*.197)+.00237*Math.cos(2*T))}));s.surface(d,m=>m<3?9273452:m<7?r:m===9?ti:5919560,!1,!0,.3);for(const m of[2,6,10,13]){const v=d[m].map(w=>w.clone().multiplyScalar(1.012).toArray());s.hose(v.concat(v.slice(0,2)),.00107,m===2?10262148:ti,5,49)}s.coat(()=>s.surface(d.slice(3,6).map(m=>m.map(v=>j(v.x*1.044,v.y*1.044,v.z))),xl,!1));const c=[[.024,.056,.103],[.026,.059,.166],[.031,.066,.237],[.031,.072,.309],[.024,.074,.337]],l=new Bo(c.map(m=>j(...m)));for(const m of[-1,1])s.hose(c.map(([v,w,k])=>[v+.007*m,w-.003*m,k]),.004,4933944),s.hose(c.map(([v,w,k])=>[v+.013*m,w-.005*m,k]),.00153,r);for(let m=0;m<48;m++){const v=l.getPointAt(m/48);s.box(v.x+.001*(m%2),v.y,v.z,.007,.0034,.0027,10525058,[0,0,-.38])}s.coat(()=>{s.box(.023,.058,.112,.015,.008,.023,ra,[.024,.02,-.347]),s.box(.022,.063,.139,.009,.004,.048,Ln,[-.042,0,-.38])});const n=s.mesh(t,a.suit),i=j(),h=j(),p=j(0,0,1);function b(){n.position.set(.111,.157,.063).applyQuaternion(e.quaternion).add(e.position),i.set(.326,.954,n.position.z),i.z+=Math.sqrt(Math.max(.01,.391**2-n.position.distanceToSquared(i))),h.subVectors(i,n.position),n.quaternion.setFromUnitVectors(p,h.normalize())}return b(),b}function Sf(t,e){const c=[[-.181,.098,.121,.109,.013],[-.166,.129,.141,.139,.015],[-.145,.153,.165,.149,.01],[-.136,.161,.177,.156,.004],[-.131,.162,.178,.158,.004],[-.122,.164,.181,.163,.003],[-.096,.172,.186,.166,.001],[-.044,.183,.191,.173],[.016,.184,.194,.179],[.054,.181,.193,.177],[.082,.177,.188,.168],[.109,.169,.18,.16],[.134,.156,.163,.143],[.156,.14,.148,.129],[.174,.12,.129,.111],[.19,.098,.106,.091],[.202,.074,.082,.071],[.211,.049,.056,.046],[.216,.024,.026,.023],[.217,.008,.009,.008]].map(([m,v,w,k,z=0])=>Array.from({length:56},(S,T)=>{const R=Z*T/56;return j(v*Math.sin(R),m,z+Math.cos(R)*(Math.cos(R)>0?w:k))}));t.surface(c,(m,v)=>{if(m<5)return[2105115,4275767,1447447,7960169,1447447][m];if(v===0||v===55)return 9126693;const w=Math.min(v,55-v);return m<9&&w<11?9670787:w>=10&&w<=16&&m>=10&&m<15-(Math.abs(w-13)>2?1:0)?8750201:w===18&&m>12?13153940:12828333},!0,!0,.72);function l(m,v){const w=v*v,k=-.095+.032*w+.067*Math.exp(-24*w),z=.148-.039*w-.036*w*w,S=k+(z-k)*m,T=v*(1.445+.106*Math.sin(m*Math.PI)-.076*(1-m)),R=Math.sqrt(1-((S-.021)/.207)**2);return j(.215*Math.sin(T)*R,S,-.016-.224*Math.cos(T)*R)}const n=Array.from({length:20},(m,v)=>Array.from({length:45},(w,k)=>l(v/19,1-k/22)));e.surface(n,2169622,!1,!1);for(const m of[n[0],n.at(-1)])t.hose(m.map(v=>v.toArray()),m===n[0]?.0046:.0065,1447447,8,44);const i=n.at(-1),h=(m,v,w)=>i.map((k,z)=>{const S=Math.abs(z-22)/22;return j(k.x*m,k.y+v*(1+.23*S),k.z*m+w*(1-S))}),p=[h(1.006,.001,-.003),h(1.018,.006,-.006),h(1.033,.009,-.005),h(1.043,.013,-.006),h(1.04,.021,-.005),h(1.026,.038,.004),h(1.008,.051,.024),h(.961,.061,.047),h(.869,.069,.093),h(.684,.073,.129),h(.551,.071,.181)];t.surface(p,(m,v)=>m===0?1447447:m===1?12826531:m===2?4604728:v===12||v===31?11771511:m===6&&(v<8||v>35)?8812385:12828333,!1,!1,.968);for(let m=2;m<43;m+=4){const v=p[5][m],w=j(v.x,v.y*.48,v.z).normalize();t.beam(v.clone().addScaledVector(w,-.004).toArray(),v.clone().addScaledVector(w,.0024).toArray(),.007,4604728,.007,9),t.beam(v.toArray(),v.clone().addScaledVector(w,.0028).toArray(),.0046,12826531,.0046,7)}for(const m of[6,26,38]){const v=p[4][m],w=p[5][m],k=j(v.x,.071,v.z).normalize(),z=v.clone().lerp(w,.2).addScaledVector(k,72e-5),S=[.18,-m*.046+1,.02];t.box(...z.toArray(),.016,.006,.0013,m===6?6693138:7563600,S)}t.surface([i,i.map(m=>j(m.x*.99,m.y+.007,m.z+.002)),i.map(m=>j(m.x*.957,m.y+.009,m.z+.012)),i.map(m=>j(m.x*.77,m.y-.019,m.z*.66))],m=>m===0?4735544:m===1?3814960:1447447,!1,!1,.95);for(const m of[-1,1]){const v=(z,S,T)=>[z*m,S,T];t.hose(n.map(z=>z[m===1?0:44].toArray()),.0053,2828580,7,20),t.at(m*.207,.037,-.063,[.023,-.304*m,.076*m],()=>{t.fair([[-.072,.022,-.051,.043],[-.068,.028,-.062,.051],[-.061,.032,-.064,.056],[-.047,.035,-.066,.06],[-.026,.037,-.065,.064],[.014,.038,-.064,.067],[.047,.029,-.058,.053],[.075,.022,-.039,.023]],(z,S)=>z===0?7826009:z===1?1447447:z===6?4604728:S===5?11906971:14801605,.465,28,3);for(const z of[-.031,.027]){const S=z>0;t.barrel(0,z,[[-.0794,.0117],[-.0796,.0133],[-.0792,.0146],[-.078,.0152],[-.0777,.016],[-.0761,.0165],[-.0755,.0178],[-.0748,.0188],[-.0716,.0191],[-.068,.0181]],T=>[7566440,12826531,5393728,11836529,4604728,1447447,9013113,5461326,2828580][T],28,!1),t.barrel(0,z,[[-.0788,.004],[-.0786,.007],[-.0781,.0093],[-.0773,.0114],[-.076,.0127],[-.075,.0134]],T=>(S?[14871518,10333349,6452857,3160372,4671032]:[11511434,4670776,6381392,9406318,2697766])[Math.max(0,T)]??9209209,28,!0);for(let T=0;T<8;T++){const R=T*Z/8+.128,M=.0162;t.box(M*Math.cos(R),z+M*Math.sin(R),-.077,.0029,.0019,.0024,4604728,[0,0,R])}S||(t.tube(0,z,-.079,.0054,.0019,4604728,6),t.box(0,z,-.0803,.008,.0012,.001,1447447,[0,0,-m*.71]));for(const T of[-.018,.018]){const R=z*1.491;t.tube(T,R,-.072,.003,.003,4604728,12),t.tube(T,R,-.0736,.0022,.001,12826531,10),t.box(T,R,-.0744,.0036,8e-4,6e-4,2828580,[0,0,29*T])}}t.box(0,-.001,-.072,.027,.013,.002,2828580);for(let z=0;z<4;z++)t.box(0,.003-z*.0027,-.073,.024,94e-5,.0015,9603701,[-.254,0,0]);t.box(.024*m,0,-.071,.005,.035,.003,5064507),t.box(.024*m,.005,-.073,.003,.011,.002,11950633),t.box(.034*m,.011,-.012,.003,.031,.067,7498071);for(let z=0;z<8;z++)t.box(.036*m,.011,-.038+z*.0075,.001,.024,.003,2630943)});const k=[[.211,.028,-.069],[.215,.024,-.027],[.202,.022,.004],[.19,.018,.038],[.17,.009,.086],[.137,-.004,.139],[.079,-.021,.179],[0,-.026,.2]].map(([z,S,T],R)=>{const M=R<3?.023:.018;return[j(z*m,S-M,T),j(z*m,S+M,T)]});t.surface(m<0?k.slice().reverse():k,2236187,!1,!1);for(const z of[0,1])t.hose(k.map(S=>S[z].toArray()),.0025,2828580,5,17);t.hose([v(.154,-.102,.046),v(.136,-.109,.124),v(.091,-.104,.163),v(.067,-.083,.187),v(.044,-.053,.191)],.007,2368544,7,14),t.at(m*.185,0,0,[0,m*Math.PI/2,0],()=>{const z=(S,T,R,M,x)=>{t.barrel(-S*m,T,[[R-.004,M],[R,M],[R+.0016,M*.78]],x,10,!0),t.box(-S*m,T,R+.0016,M*1.26,M*.24,9e-4,2959907,[0,0,m*(S*9+T*3)])};t.barrel(.047*m,.026,[[.004,.031,.049],[.027,.033,.049],[.033,.032,.046],[.036,.027,.044]],2828580,18,!0),t.barrel(.047*m,.026,[[.034,.019],[.038,.018],[.04,.015]],1447447,18,!0),z(-.047,.026,.043,.011,4604728);for(const S of[-.006,.059])z(-.047,S,.038,.0046,6643794);for(const S of[.002,.014])t.box(-S*m,.018,.023,.007,.055,.011,5262659,[0,0,-m*.18]);for(let S=0;S<6;S++)t.box(-(.021+S*.004)*m,.017-S*6e-4,.016-S*.0013,.0018,.039,.002,4670008);t.at(.001*m,-.069,.003,[0,0,-.38*m],()=>{t.barrel(0,0,[[-.027,.097,.05],[.001,.093,.049],[.011,.085,.044],[.014,.073,.04]],9144443,24,!0),t.barrel(.006*m,0,[[.012,.072,.031],[.021,.07,.028],[.023,.068,.025]],6577485,18,!0),t.box(.012*m,0,.025,.119,.036,.01,12826531),t.box(.018*m,0,.031,.094,.023,.004,5393472),t.box(.034*m,0,.035,.08,.017,.008,12424272);for(let S=0;S<6;S++)t.tube((.052-S*.01)*m,.0145,.031,.0023,.0026,1447447,6);t.barrel(-.012*m,0,[[.028,.042,.022],[.037,.04,.021],[.042,.032,.017]],14077880,14,!0);for(let S=0;S<3;S++)t.box((.001-S*.009)*m,0,.0425,.004,.011,.0018,11092774,[0,0,.3]);for(const S of[-.06,.041])z(S,0,.035,.0064,9999239);z(.06,-.013,.014,.0043,12424272)})});for(const z of[-.009,.009]){const S=[v(.194,-.093+z,-.057),v(.183,-.101+z,-.103),v(.153,-.109+z,-.142),v(.102,-.117+z,-.185),v(.069,-.114+z,-.213)];t.hose(S,.012,1447447,8,11),t.hose(S.map(([T,R,M])=>[T+.009*m,R,M-.008]),.0019,6379852,5,11)}t.hose([v(.175,-.094,-.018),v(.181,-.126,-.052),v(.145,-.162,-.106),v(.091,-.176,-.113),v(.081,-.195,-.04)],.009,2828580,7,12),t.at(...v(.157,.126,.037),[0,m*1.39,-m*.545],()=>{t.barrel(0,0,[[-.014,.047,.024],[0,.045,.024],[.005,.041,.02]],5525316,16,!0),t.barrel(0,0,[[.003,.04,.02],[.01,.038,.018],[.012,.036,.014]],9933183,16,!0);for(const z of[-1,1])t.tube(.025*z,0,.012,.005,.003,5919815,9);for(let z=-2;z<=2;z++)t.box(.005*z,0,.013,.0016,.018,.002,12826531)})}const b=[[-.262,.024,-.139,-.081],[-.25,.054,-.157,-.057],[-.233,.074,-.168,-.025],[-.22,.083,-.169,-.014],[-.19,.093,-.172,-.037],[-.164,.104,-.164,-.064],[-.13,.108,-.15,-.067]];t.fair(b,2631461,.9,40,4),t.fair([[-.258,.025,-.131,-.088],[-.251,.041,-.139,-.057],[-.235,.062,-.136,-.021],[-.218,.077,-.134,-.009],[-.206,.081,-.147,-.017],[-.18,.09,-.158,-.061],[-.143,.089,-.159,-.083]],5197897,.91,36,4);for(const m of[-1,1])t.hose([[.002*m,-.016,-.229],[.044*m,-.044,-.229],[.069*m,-.068,-.225],[.079*m,-.09,-.212],[.091*m,-.105,-.192],[.088*m,-.136,-.183]],.0057,2828580,7,12),t.barrel(.053*m,-.117,[[-.263,.017],[-.26,.023],[-.248,.024],[-.23,.024]],1447447,14,!0),t.tube(.053*m,-.117,-.264,.01,.005,4604728,10),t.tube(.053*m,-.117,-.267,.003,.003,12424272,7);t.barrel(0,-.116,[[-.287,.029],[-.277,.04],[-.269,.041],[-.265,.05],[-.259,.052],[-.246,.053],[-.237,.049]],m=>m===2?4604728:1447447,20,!0),t.at(0,-.149,-.294,[Math.PI*.402,0,0],()=>{t.barrel(0,0,[[-.035,.029],[-.022,.035],[-.014,.037],[.008,.037],[.011,.04],[.015,.04],[.018,.033],[.028,.032]],m=>m===2?9999750:m===4?12826531:2828580,18,!0)})}function n1(t,e,a,o,s=.007,r=58,f=32){const u=ce(o),d=[],c=[],l=[],n=e.map(m=>m.slice(0,3)),i=new Bo(n.map(m=>j(...m))),h=i.computeFrenetFrames(r,!1),p=i.getSpacedPoints(r),b=Array.from({length:12},(m,v)=>[u(.028,.994),u(0,Z),u(.013,.039),u(.37,1.43)]);for(let m=0;m<=r;m++){const v=m/r,w=i.getUtoTmapping(v)*(e.length-1),k=Math.min(e.length-2,Math.floor(w)),z=w-k,S=p[m],T=A=>se.lerp(e[k][A],e[k+1][A],z),R=T(3),M=T(4),x=h.normals[m],y=h.binormals[m],g=[];for(let A=0;A<f;A++){const C=A*Z/f,D=Math.sin(C),E=Math.cos(C);let L=.23*Math.sin(C*7+2*v)+.28*Math.cos(C*4-4*v)+.142*Math.sin(104*v+8*D+o);for(const[N,B,P,F]of b){const q=(v-N+.047*Math.sin(C+B))/P;L+=F*(.44+.59*Math.cos(2*C+B))*(Math.exp(-q*q)-.82*Math.exp(-((q-1.09)**2)))}const V=s*L*Math.min(1,v*13,(1-v)*12);g.push(S.clone().addScaledVector(x,(R+V)*E).addScaledVector(y,(M+V)*D))}m%2===0&&(d.push(g[Math.floor(f*.53)].toArray()),c.push(g[Math.floor(f*.04)].toArray())),l.push(g)}if(t.surface(l,a,!0,!0,-.24),s>.004&&f>34)for(const m of[d,c])t.hose(m,.00196,4867385,6,39);return l}function Af(t,e,a,o){const s=new ae,r=Gt(384,512,(f,u,d)=>{f.fillStyle="#d6d1bb",f.fillRect(0,0,u,d),f.fillStyle="#29312f",f.font="bold 22px Menlo, monospace",f.fillText("MERIDIAN   /   FLT 017",26,53),f.fillRect(21,66,341,3),f.font="bold 17px Menlo, monospace",f.fillText("DESCENT          TEST CARD 3",28,97),f.font="16px Menlo, monospace";const c=["TRANSFER      108 KM","ENTRY          38 KM","MAX HEAT       24 KM","SUBSONIC      INHIBIT","RANGE PASS    3100 M","FJORD          110 M","GO AROUND     MANUAL"];for(let l=0;l<c.length;l++){const n=128+l*36;f.fillRect(28,n+13,320,1),f.fillText(c[l],29,n),f.strokeStyle="#515249",f.strokeRect(308,n-13,16,16),(l===0||l===1)&&(f.strokeStyle="#194057",f.lineWidth=3,f.beginPath(),f.moveTo(307,n-9),f.lineTo(315,n+2),f.lineTo(337,n-18),f.stroke()),f.lineWidth=1}f.font="italic 21px Georgia, serif",f.fillStyle="#25415c",f.fillText("Check return pressure",36,402),f.fillText("before the bank",39,431),f.fillStyle="#262522";for(let l=0;l<35;l++)f.fillRect(32+l*3.17,464,1+l%2,21);f.font="13px Menlo, monospace",f.fillText("REV 02  •  17 041",204,483)});Y0(e,t,s)(-.213,.877,-3.431,[-1.44,-.124,-.091],()=>{e.box(0,0,-.009,.183,.252,.016,2565923),t.box(0,0,0,.169,.237,.006,9145992),t.box(-.002,0,.004,.151,.211,.003,12433318,[0,0,.034]),s.face([j(-.073,-.105,.006),j(.073,-.105,.006),j(.073,.105,.006),j(-.073,.105,.006)],16777215,[[0,0],[1,0],[1,1],[0,1]]),t.box(0,.105,.011,.084,.021,.011,3355181),t.box(0,.101,.017,.081,.007,.003,10066059),t.tube(.083,-.018,.014,.006,.181,3421749,10,[Math.PI/2,0,0]);for(const f of[.051,-.086])t.box(.083,f,.015,.018,.012,.019,7960949);for(const f of[-.031,.031])t.tube(f,.109,.018,.0035,.004,11775900,9)}),s.mesh(a,o.label(r,!0),!1)}function Tf(t,e,a,o,s){const r=new ae(.293,9134),f=8484705,u=6643017,d=3749934,c=3157801;for(const l of[-1,1]){o.box(.235*l,.572,-3.924,.18,.077,.201,4540232,[-.29,0,0]);for(let v=0;v<6;v++)o.box(.235*l,.611+v*.0081,-3.857-.024*v,.165,.012,.013,1513752);a.box(.23*l,.568,-3.827,.154,.044,.248,c),n1(r,[[.229*l,.59,-3.854,.058,.037],[.221*l,.62,-3.739,.079,.054],[.226*l,.68,-3.641,.09,.066],[.224*l,.731,-3.568,.101,.089],[.211*l,.739,-3.486,.105,.105],[.193*l,.732,-3.292,.123,.106],[.157*l,.704,-3.097,.139,.123],[.143*l,.696,-2.905,.141,.119]],f,1279+l*11,.009,83,42);for(const v of[-3.49,-3.333]){const w=l*(v<-3.4?.208:.197);r.barrel(w,.732,[[v-.023,.111,.112],[v-.019,.118,.117],[v+.019,.119,.117],[v+.023,.113,.114]],u,30),o.box(w+.099*l,.806,v,.033,.013,.049,9012342,[0,0,-l*.641]),o.box(w+.099*l,.812,v,.026,.009,.039,c,[0,0,-l*.641])}const n=[[l*.044,.774,-3.139],[l*.123,.844,-3.185],[l*.207,.858,-3.217],[l*.279,.831,-3.251],[l*.342,.77,-3.279],[l*.388,.638,-3.301]],i=new Bo(n.map(v=>j(...v))),h=[-.03,.03].map(v=>i.getSpacedPoints(24).map(w=>w.add(j(0,.003,v))));r.surface(l>0?h.slice().reverse():h,3816244,!1,!1,.49);for(const v of h)r.hose(v.map(w=>w.toArray()),.0023,6973266,6,27);o.at(l*.205,.866,-3.214,[0,l*.38,0],()=>{for(const v of[-1,1])o.box(.034*v,0,0,.008,.013,.079,10264214),o.box(0,.001,.035*v,.065,.013,.009,8619135);o.box(0,-.004,0,.011,.012,.066,12829615)});const p=[[-.073,-.162],[-.097,-.093],[-.102,.013],[-.079,.096]];for(let v=0;v<3;v++)r.hose(p.map(([w,k],z)=>[l*(.211-w+.002*v),.719+.01*v+(z-1)*.006,-3.461+k]),v===1?.00391:.00192,v===1?9799792:5852992,6,12);const b=new Bo([j(.488*l,.637,-3.75),j(.431*l,.747,-3.587),j(.39*l,.767,-3.38),j(.375*l,.704,-3.231),j(.331*l,.787,-3.067),j(.304*l,.971,-2.939)]);a.hose(b.points.map(v=>v.toArray()),.017,d,9,42);const m=j(0,0,1);for(let v=0;v<65;v++){const w=(v+.41)/65,k=b.getPointAt(w),z=new pe().setFromUnitVectors(m,b.getTangentAt(w));o.tube(...k.toArray(),v%25?.0198:.021,v%25?.007:.017,v%25?3487023:8420975,10,z)}}return Af(o,a,t,s),kf(e,s,n1),r.mesh(t,s.suit),zf(t,e,s,n1)}function Rf(t,e){const a=new ae(.21,940),o=new ae(.19,23),s=new ae(.41,768),r=new ae(.3,38),f=new Pe,u=new Pe,d=1908768,c=3750970,l=9536099,n=13748917,i=6579279,h=11577495,p=11570260;t.add(f),f.add(u),u.position.set(0,1.462,-3.025);function b(x,y,g,A=28){const C=y.map(([D,E,U,L,V=0])=>Array.from({length:A},(N,B)=>{const P=B*Z/A;return j(E*Math.sin(P),D,V+Math.cos(P)*(Math.cos(P)>0?U:L))}));x.surface(C,g,!0,!0,.34)}b(a,[[.72,.199,.132,.12,-2.925],[.91,.23,.17,.167,-2.952],[1.093,.257,.191,.191,-2.94],[1.156,.26,.162,.17,-2.94],[1.207,.244,.144,.15,-2.945],[1.238,.195,.144,.122,-2.954],[1.275,.121,.12,.109,-2.965],[1.362,.116,.113,.109,-2.983]],n),b(a,[[1.151,.218,.182,.194,-2.959],[1.176,.244,.193,.201,-2.96],[1.205,.231,.196,.201,-2.969],[1.233,.221,.185,.196,-2.978],[1.256,.187,.172,.18,-2.983],[1.268,.174,.155,.159,-2.986]],(x,y)=>x===0||x===4?8420460:y===10&&x>1?10962727:n,44),b(o,[[1.234,.195,.168,.177,-2.978],[1.247,.201,.184,.184,-2.978],[1.252,.202,.185,.188,-2.978],[1.257,.202,.185,.188,-2.978],[1.263,.193,.175,.18,-2.978],[1.269,.196,.177,.18,-2.978],[1.278,.181,.167,.172,-2.978],[1.282,.172,.156,.15,-2.978]],x=>[c,h,11697220,6579812,d,9142893,c][x],48),b(o,[[1.252,.134,.127,.13,-2.964],[1.264,.148,.143,.149,-2.967],[1.294,.139,.133,.135,-2.978],[1.31,.127,.128,.131,-2.985],[1.374,.12,.117,.116,-2.99]],3487026);for(const x of[-1,1]){const y=(L,V,N)=>[L*x,V,N],g=x===1?[.392,.972,-3.015]:[-.356,.903,-2.995];n1(a,[[...y(.169,1.176,-2.953),.088,.09],[...y(.216,1.17,-2.957),.109,.116],[...y(.252,1.149,-2.965),.126,.135],[...y(.298,1.104,-2.968),.125,.129],[...y(.324,1.054,-2.978),.118,.117],[...g,.094,.096],[g[0],g[1]-.04,g[2]-.03,.072,.073]],L=>L<31?n:L===31?9143927:L<37?x===1?10303523:6317156:L===37?9733232:12366751,942+83*x,.01,55,37);const A=[y(.144,.835,-3.138),y(.154,1.067,-3.146),y(.169,1.14,-3.158),y(.186,1.213,-3.137),y(.209,1.264,-3.058),y(.222,1.28,-2.967),y(.225,1.256,-2.875),y(.209,1.198,-2.71)],C=new Bo(A.map(L=>j(...L))),D=C.getSpacedPoints(39),E=(L,V,N)=>{const B=C.getTangentAt(L/39);return D[L].clone().add(j(V,B.z*N,-B.y*N))},U=D.map((L,V)=>[[-.037,0],[-.037,-.006],[.037,-.006],[.037,.002],[.034,.005],[.024,.005],[.022,.007],[-.022,.007],[-.024,.005],[-.034,.005]].map(([N,B])=>E(V,N,B)));a.surface(U,(L,V)=>V===3||V===9?11773063:L===20||L===21?5590590:l,!0,!0,.974);for(const L of[-1,1]){o.hose(D.map((V,N)=>E(N,.031*L,.005).toArray()),.0012,13419684,5,34);for(let V=13;V<26;V++)o.beam(E(V,.027*L,.006).toArray(),E(V,.027*L,.006).lerp(E(V+1,.027*L,.006),.52).toArray(),.0014,4472107)}n1(a,[y(.195,.967,-3.091).concat([.084,.039]),y(.193,1.11,-3.106).concat([.087,.049]),y(.213,1.197,-3.068).concat([.077,.062]),y(.234,1.219,-2.977).concat([.066,.067])],4671803,29+x,.006,24,16),o.at(x*.174,1.161,-3.164,[-.29,0,-.168*x],()=>{for(const L of[-.044,.044])o.box(L,0,0,.009,.089,.021,h);for(const L of[-.043,.043])o.box(0,L,0,.089,.009,.019,h);o.tube(0,0,-.009,.011,.09,p,12,[0,Math.PI/2,0]),o.box(0,.016,-.018,.076,.026,.011,3683892)}),o.hose([y(.123,1.23,-2.973),y(.12,1.182,-3.101),y(.096,1.07,-3.153),y(.075,.92,-3.132)],.016,c,9,15)}n1(a,[[-.351,.906,-3.004,.091,.099],[-.375,.924,-3.166,.09,.092],[-.411,.943,-3.308,.079,.076],[-.424,.962,-3.42,.056,.063]],i,915,.008,30,19),n1(a,[[-.424,.963,-3.393,.062,.062],[-.427,.967,-3.486,.067,.068],[-.424,.917,-3.539,.049,.043]],d,111,.004,15,16),o.at(-.076,.987,-3.158,[-.276,0,.117],()=>{o.fair([[-.055,.042,-.057,.051],[-.046,.058,-.071,.059],[-.016,.062,-.078,.062],[.041,.071,-.079,.069]],3751739,.53,16),o.barrel(0,0,[[-.068,.031],[-.061,.038],[-.055,.039],[-.052,.046],[-.047,.046],[-.042,.043]],x=>x===1?p:x===3?h:d,20,!0);for(const x of[-1,1])for(const y of[-1,1])o.tube(.038*x,.042*y,-.057,.004,.01,h,9);o.box(.016,-.061,-.054,.05,.009,.009,13326383)}),o.at(.074,1.027,-3.119,[-.103,-.105,.074],()=>{a.fair([[-.04,.052,-.083,.051],[-.035,.065,-.087,.057],[.012,.069,-.093,.059]],12367523,.31,20,2);for(const x of[-.054,.054])o.box(x,-.011,-.042,.004,.127,.003,8681574);o.box(0,.031,-.043,.107,.021,.007,6512210);for(let x=0;x<23;x++)o.box(-.047+x*.0042,.031,-.046,.0025,.008,.002,h);o.box(.024,.018,-.053,.014,.035,.006,8746583,[.19,0,-.217]),o.box(-.01,-.018,-.043,.067,.028,.003,2705502);for(let x=0;x<4;x++)o.box(-.033+x*.009,-.018,-.045,.004,.018,.001,n,[0,0,.34]);o.box(.013,-.018,-.045,.009,.018,.001,12338726)}),a.mesh(f,e.suit),o.mesh(f,e.trim),Sf(s,r);const m=new Bo([[0,-.124,-.268],[.002,-.149,-.298],[-.014,-.226,-.312],[-.053,-.308,-.312],[-.089,-.376,-.293],[-.092,-.441,-.253],[-.076,-.456,-.186]].map(x=>j(...x))),v=m.computeFrenetFrames(144,!1),w=m.getSpacedPoints(144),k=w.map((x,y)=>Array.from({length:18},(g,A)=>{const C=A*Z/18,D=[.025,.028,.028,.025][y%4];return x.clone().addScaledVector(v.normals[y],Math.cos(C)*D).addScaledVector(v.binormals[y],Math.sin(C)*D)})),z=s.p.length/3;s.surface(k,x=>x<14?c:x%4===1?5855574:3092783,!1,!0);const S=x=>w.filter((y,g)=>g%6===0).map((y,g)=>y.clone().addScaledVector(v.normals[g*6],x*.028).addScaledVector(v.binormals[g*6],-.006).toArray());s.hose(S(1),.0043,2302237,8,38);for(const x of[33,75,116]){const y=m.getTangentAt(x/144);s.tube(...w[x].toArray(),.0305,.012,x===75?8552564:2434853,18,new pe().setFromUnitVectors(j(0,0,1),y))}const T=s.mesh(u,e.helmet),R=Cf(T.geometry,z);return r.mesh(u,e.visor),{helmet:u,animate:M};function M(x,y,g){if(f.visible=g<.888,!f.visible)return;u.position.y=1.462+.0035*Math.sin(y*1.573)-.011*x.vector.y;const A=Math.sin(y*.524+.55+.39*Math.sin(y*.183)),C=A*se.smoothstep(Math.abs(A),.54,.963);u.rotation.set(-.057+.065*Math.cos(y*.685)+.117*x.spin.x,.231*C+.031*Math.sin(y*.75)+.28*x.spin.y,-.031*Math.cos(y*.437)+.047*x.spin.z,"YXZ"),R(u)}}function Cf(t,e){const{position:a,normal:o}=t.attributes,s=new pe,r=j(),f=j(),u=a.array.slice(e*3),d=o.array.slice(e*3),c=new Float32Array(u.length/3);for(let l=0;l<c.length;l++)c[l]=se.smoothstep(-u[l*3+1],.215,.413);for(const l of[a,o])l.setUsage(C0);return l=>{s.copy(l.quaternion).invert();const n=1.462-l.position.y;for(let i=0,h=0;i<c.length;i++,h+=3){const p=c[i];if(p){r.fromArray(u,h),r.y+=n,r.applyQuaternion(s),f.fromArray(d,h).applyQuaternion(s);for(let b=0;b<3;b++)a.array[3*e+h+b]=u[h+b]*(1-p)+r.getComponent(b)*p,o.array[3*e+h+b]=d[h+b]*(1-p)+f.getComponent(b)*p}}for(const i of[a,o])i.clearUpdateRanges(),i.addUpdateRange(3*e,u.length),i.needsUpdate=!0}}function Pf(){const t=new ae,e=Gt(2048,1024,()=>{}),a=e.image.getContext("2d");a.textAlign="center",a.textBaseline="middle";const o=ce(38012),s=new Map,r=(l,n,i,h,p,b,m,v,w,k)=>{const z=b/2048,S=1-(m+w)/1024,T=z+v/2048,R=S+w/1024;t.face([j(l-h/2,n-p/2,i),j(l+h/2,n-p/2,i),j(l+h/2,n+p/2,i),j(l-h/2,n+p/2,i)],new v0(k,k,k),[[z,S],[T,S],[T,R],[z,R]])};function f(l,n,i,h,p,b,m="#f4f2dd",v=.41){const w=l+m;if(!s.has(w)){const S=s.size;if(S>=80)throw new Error("Instrument atlas is full");const T=S%10*204,R=Math.floor(S/10)*64;s.set(w,[T,R]),a.save(),a.translate(T+102,R+34),a.font="600 52px Helvetica Neue, Arial",a.fillStyle=m,a.scale(191/a.measureText(l).width,1),a.fillText(l,0,0),a.restore()}const[k,z]=s.get(w);r(n,i,h,p,b,k,z,204,64,v)}const u=["CABIN","FLOW","MAIN","ELECT"];for(const[l,n]of u.entries()){a.save(),a.translate(256+l*512,768);const i=a.createRadialGradient(-75,-146,18,0,0,239);i.addColorStop(0,"#35414a"),i.addColorStop(1,"#101416"),a.fillStyle=i,a.beginPath(),a.arc(0,0,252,0,Z),a.fill();const h=(p,b,m,v,w)=>{a.save(),a.rotate(p),a.fillStyle=v,a.fillRect(-w*.5,-m,w,m-b),a.restore()};for(let p=0;p<51;p++){const b=(p/50-.5)*4.93;h(b,p%5?199:180,220,p>=45?"#f1a952":"#d6e0d3",p%5?3.5:7),p%5===0&&(a.fillStyle="#e2e5d9",a.font="bold 33px Arial",a.fillText(String(p/5),Math.sin(b)*155,-Math.cos(b)*155))}a.font="bold 32px Helvetica",a.fillText(n,0,74),a.font="25px Menlo",a.fillText(["kPa","L/M","BAR","V DC"][l],0,114),a.fillStyle="#202522",a.fillRect(-87,145,174,41),a.font="bold 29px Menlo",a.fillStyle="#fed193",a.fillText(["101.3","006.2","8.92","28.53"][l],0,167),h([.68,-.51,1.24,-.16][l],-34,189,"#fff3c7",10),a.beginPath(),a.arc(0,0,24,0,Z),a.fillStyle="#787b76",a.fill(),a.beginPath(),a.arc(0,0,17,0,Z),a.fillStyle="#1b1e22",a.fill(),a.restore()}for(let l=0;l<1570;l++)a.clearRect(o(0,2048),o(512,1024),o(.51,3.88),o(.13,2.65));function d(l,n,i,h,p){r(l,n,i,h,h,p*512,512,512,512,.59)}function c(l){t.mesh(l,new Hn({map:e,vertexColors:!0,alphaTest:.28,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),!1)}return{mark:f,dial:d,finish:c,cards:t}}function Df(t,e){return new Me({uniforms:{...e.reading?.uniforms,panel:{value:t},inside:{value:null},seat:{value:new Ie},environment:e.probe,noise:e.noise},vertexShader:`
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
    }`})}function qf(t,e,a,o){const s=new ae,r=[[-.151,0],[.151,0],[.187,.041],[.201,.35],[.191,.389],[.153,.427],[-.153,.427],[-.191,.389],[-.201,.35],[-.187,.041]];s.face(r.map(([d,c])=>j(d,1.178+c,-4.18-.257*c)),16777215,r.map(([d,c])=>[.5+d/.407,c/.427]));const f=new Me({transparent:!0,depthWrite:!1,side:Ct,uniforms:{flightData:{value:e},environment:a,noise:o},vertexShader:`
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
    }`}),u=s.mesh(t,f,!1);u.renderOrder=8}const d0=1316891,Se=4343369,me=658448,mt=7829877,Y1=12433571,Qo=10766101,oi=ne(4057522,2.2),fn=ne(16746019,1.7),Ef=ne(11919341,1.5),u0="#9ed6b0",Ye="#dbf3dc",$0="#ffbd74",Z1="#92eda0",at="#739c85",qe=j(),Go=new pe;function jf(){const t=Gt(2048,384,()=>{});t.anisotropy=1,t.minFilter=As,t.generateMipmaps=!0;const e=t.image.getContext("2d"),a=(d,c,l,n=24,i=u0,h="left")=>{e.fillStyle=i,e.font="bold "+n+"px Menlo, monospace",e.textAlign=h,e.fillText(d,c,l)},o=(d,c,l,n,i=at,h=2)=>{e.strokeStyle=i,e.lineWidth=h,e.beginPath(),e.moveTo(d,c),e.lineTo(l,n),e.stroke()},s=(d,c,l,n,i,h,p=2)=>{e.beginPath(),e.strokeStyle=h,e.lineWidth=p,e.arc(d,c,l,n,i),e.stroke()},r=(d,c,l,n,i)=>{e.fillStyle=i,e.fillRect(d,c,l,n)},f=pa();function u(d,c,l){Go.copy(d.orientation).invert();const n=d.velocity.length(),i=d.throttle,h=qe.copy(d.up).negate().applyQuaternion(Go),p=Math.atan2(h.x,-h.y),b=Math.asin(Qe(h.z,-1,1));e.fillStyle="#020609",e.fillRect(0,0,1536,384);const m=d.boost>.16,{right:v,ahead:w}=ha(d.position,f);qe.set(0,0,-1).applyQuaternion(d.orientation);const k=(360+Math.atan2(qe.dot(v),qe.dot(w))*360/Z)%360,z=Math.round(k)%360,S=(V,N,B,P=23,F=u0)=>a(V,N,B,P,F,"center"),T=(V,N,B,P,F,q=2)=>{e.lineWidth=q,e.strokeStyle=F,e.strokeRect(V,N,B,P)};for(const[V,N]of["ENG","FUEL","ELEC","HYD","ECS"].entries())S(N,76+V*90,30,20,V?at:Ye),V||T(42,8,68,28,u0);const R=["N1 %","EGT K","FLOW","THR %"];for(let V=0;V<4;V++)S(R[V],256,145+54*V,21,u0);for(let V=0;V<2;V++){const N=129+254*V,B=Qe(.33+i*.48+.006*Math.sin(c*3+V*13),0,1),P=472+i*141+V*4,F=[(B*100).toFixed(1),P.toFixed(0),(i*7.31+.42+.03*V).toFixed(2),Math.round(100*Qe(i,0,1))],q=-3.31,I=.169;s(N,142,76,q,I,u0,2.2);for(let O=0;O<=20;O++){const K=q+O*(I-q)/20,Y=Math.cos(K),Q=Math.sin(K),W=O%5?80:88;o(N+70*Y,142+70*Q,N+W*Y,142+W*Q,O>=19?$0:Ye,O%5?2:3)}const $=q+B*(I-q);o(N+43*Math.cos($),142+43*Math.sin($),N+86*Math.cos($),142+86*Math.sin($),Ye,5),S(V?"R":"L",N+(V?103:-103),103,22);for(let O=0;O<4;O++){const K=145+O*54;if(S(F[O],N,K,O?29:35,O===3&&m?$0:Ye),O>0){const Y=[0,P/760,(i*7.31+.42)/12,i/1.37][O],Q=N+(V?65:-65);o(Q,K-31,Q,K+4,at,3);const W=K+3-33*Y;o(Q-9,W,Q+9,W,u0,4)}}}o(23,329,489,329,at,1.6),S(m?"AUG":"MIL",72,361,22,m?$0:Z1),S("L   SYNC   R",256,361,22),S("TEST",437,361,20,at),e.save(),e.translate(512,0),e.save(),e.beginPath(),e.arc(256,181,145,0,Z),e.clip(),e.translate(256,181),e.rotate(p),r(-320,-372,640,744,"#27526c");const M=b*177.62;r(-312,M,624,440,"#624636"),o(-248,M,248,M,Ye,3);for(let V=-8;V<=8;V++){const N=V%2?25:47;if(V!==0){for(const B of[-1,1])o(B*14,M+V*31,B*(N+14),M+V*31,u0,2);V%2===0&&a(Math.abs(V)*10,74,M+V*31+5,19,Ye)}}e.restore(),s(256,181,145,0,Z,at,2.3);for(let V=0;V<21;V++){const N=-2.52+V*.094;o(256+146*Math.cos(N),184+146*Math.sin(N),256+(V%5?155:164)*Math.cos(N),184+(V%5?155:164)*Math.sin(N),Ye,3)}o(182,181,227,181,$0,6),o(285,181,330,181,$0,6),o(227,181,256,196,$0,5),o(285,181,256,196,$0,5),r(3,126,115,85,"#0b181e"),a(Math.round(n).toString().padStart(3,"0"),60,173,n>999?39:48,Ye,"center"),a("M/S",60,200,20,u0,"center"),a("VEL",15,40,23,u0),a("ATT",494,40,23,u0,"right"),a(Math.round(p*180/Math.PI)+"°",458,178,31,Ye,"center"),a("BANK",458,203,18,at,"center");const x=d.assist&&!d.drifting,y=d.airbrake?"BRAKE":d.drifting?"DRIFT":d.jet?"JET":"SPACE";if(a(d.battle?y:x?"ASSIST":"DRIFT",12,362,23,x&&!d.airbrake?Z1:$0),a("INERTIAL",495,362,23,at,"right"),e.restore(),e.save(),e.translate(1024,0),d.travel>.56){const V=d.clearance,N=V<9500?Math.round(V):(V*.001).toFixed(2);S("R ALT",83,33,21,V<60?$0:Ye),S("V/S",248,33,22,Ye),S(d.guided?"AUTO":"MAN",406,33,21,d.guided?Z1:$0),e.save(),e.beginPath(),e.rect(7,52,238,261),e.clip();const B=V<500?10:V<9500?100:1e3;for(let q=-6;q<=6;q++){const I=(Math.floor(V/B)+q)*B;if(I<0)continue;const $=183+(V-I)/B*30;o(162,$,I%(B*2)?146:125,$,u0,2),I%(B*2)||a(String(I/B*B),119,$+8,21,u0,"right")}o(162,45,162,315,u0,2),e.restore(),r(15,159,164,49,"#07110d"),T(15,159,164,49,Ye,2.5),S(N,96,195,36,V<60?$0:Ye),S(V<9500?"M":"KM",203,192,20,u0);const P=d.downrate===0?10:10**Math.ceil(Math.log10(Math.max(10,Math.abs(d.downrate))));for(let q=-6;q<=6;q++)o(q%3?278:264,183+q*19,289,183+q*19,u0,2.4);const F=183+Math.min(1,Math.max(-1,d.downrate/P))*114;o(289,69,289,297,at,2.2),o(292,F,324,F,Ye,4.3),S("+"+P,404,80,22),S(-P,404,305,22),S(Math.round(-d.downrate),405,182,36,Ye),S("M/S",405,207,20),o(23,327,489,327,at,1.7),S("DRAG "+Math.round(d.drag)+" M/S²",132,360,21),S("HEAT "+Math.round(d.heat*100)+"%",385,360,22,d.heat>.66?$0:u0)}else{a(d.battle?"FLT   REL":"NAV   REL",16,37,23,Ye),a(d.battle?"1.6 KM":"4.0 KM",492,37,22,u0,"right"),o(16,54,492,54),e.translate(256,216),e.scale(1,.74);for(const V of[56,116,186])s(0,0,V,0,Z,"#628c73",2);for(let V=0;V<32;V++){let N=V*Z/32,B=V%4?177:136;o(B*Math.sin(N),B*Math.cos(N),188*Math.sin(N),188*Math.cos(N),at,2)}if(o(-201,0,201,0),o(0,-206,0,206),d.battle){const V=l.pilot;Go.copy(V.q).invert();for(const N of l.craft){if(N.death||(qe.copy(N.p).sub(V.p).applyQuaternion(Go).multiplyScalar(.116),qe.length()>184))continue;const B=qe.z-.33*qe.y,P=N.side?$0:Z1;N===l.target&&s(qe.x,B,12,0,Z,Ye,2.9),N.side?(o(qe.x-4,B+4,qe.x,B-4,P,3),o(qe.x,B-4,qe.x+4,B+4,P,3)):r(qe.x-2.5,B-2.5,5,5,P)}Go.copy(d.orientation).invert()}else for(const V of l){if(qe.copy(V.position).sub(d.position).applyQuaternion(Go).multiplyScalar(.046),qe.length()>185)continue;const N=qe.z-qe.y*.42;o(qe.x,qe.z,qe.x,N,at),r(qe.x-5,N-5,10,10,V.isTraffic?Z1:Ye)}o(-10,10,0,-13,Ye,3),o(0,-13,10,10,Ye,3),o(-10,10,10,10,Ye,3)}e.restore();for(let V=0;V<384;V+=4)r(0,V,1536,1,"#01090742");e.save(),e.translate(1536,0),e.clearRect(0,0,512,384),e.globalAlpha=.89;const g="#9afdb6";a(String(Math.round(n)).padStart(3,"0"),76,177,25,g,"center"),a("M/S",76,198,16,g,"center"),a(d.battle?Math.ceil(l.shield)+"%":d.travel>.5?d.clearance>9999?(d.clearance/1e3).toFixed(1):Math.round(d.clearance):d.assist?"AUG":"MAN",433,177,22,g,"center"),d.battle?a("SHD",433,198,16,g,"center"):d.travel>.5&&a(d.clearance>9999?"KM":"AGL",433,198,16,g,"center");for(const V of[36,391])e.lineWidth=1.9,e.strokeStyle=g,e.strokeRect(V,147,84,42);const A=Math.floor(k/5)*5;for(let V=-2;V<=3;V++){const N=A+V*5,B=256+Math.tan((N-k)*Z/360)*1418.24;B<48||B>464||(o(B,32,B,N%10===0?50:42,g,2.25),N%10===0&&S(String((N+360)%360/10).padStart(2,"0"),B,26,21,g))}o(247,54,256,44,g,2),o(265,54,256,44,g,2),e.save(),e.beginPath(),e.rect(128,58,256,166),e.clip(),e.translate(256,105),e.scale(1418.24/1121.28,1),e.rotate(p);for(let V=-18;V<=18;V++){const N=b-V*Z/72;if(Math.abs(N)>.149)continue;const B=Math.tan(N)*1121.28,P=V===0?114:70;for(const F of[-1,1])V<0?(o(F*33,B,F*45,B,g,2.2),o(F*54,B,F*P,B,g,2.2)):o(F*33,B,F*P,B,g,2.2),V!==0&&(o(F*P,B,F*P,B+(V<0?-9:9),g,2.3),S(Math.abs(V*5),F*88,B+6,15,g))}e.restore(),qe.copy(d.velocity).applyQuaternion(Go);const C=n>2?Qe(1418.24*qe.x/Math.max(.1,-qe.z),-179,179):0,D=n>2?Qe(-1121.28*qe.y/Math.max(.1,-qe.z),-33,88):0;e.translate(256+C,105+D),s(0,0,10,0,Z,g,2.5),o(-29,0,-10,0,g,2.45),o(29,0,10,0,g,2.45),o(0,-10,0,-19,g,2.45),e.restore();const E=d.battle?"MANUAL":d.guided?"GUIDE":x?"ASSIST":"INERT",U=d.altitude,L=["HDG "+String(z).padStart(3,"0")+"°",U<9999?"ALT "+Math.round(U)+"M":"ALT "+(U*.001).toFixed(1)+"K",E];for(let V=0;V<3;V++){const N=238+48*V;r(1540,N-3,504,48,"#091513"),e.save(),e.translate(2005,N+35),e.scale(1.481,1),a(L[V],0,0,43,V===2?"#82e7bd":"#b4ffd4","right"),e.restore();for(let B=0;B<4;B++)r(1553+B*13,N+9,8,21,B<=V?"#69b592":"#214639");for(let B=0;B<48;B+=3)r(1544,N-2+B,496,1,"#01181425")}t.needsUpdate=!0}return{tex:t,update:u}}function Vf(t,e){const a=new Pe;t.add(a);const o=new ae(1.85),s=new ae(1.12),r=new ae,f=new ae,u=yf(a,e),d=Pf(),c=Y0(o,s,r,f,d.cards),l=jf(),n=(P,F,q,I,$,O,K)=>{f.face([j(P-I/2,F-$/2,q),j(P+I/2,F-$/2,q),j(P+I/2,F+$/2,q),j(P-I/2,F+$/2,q)],16777215,[[O,0],[K,0],[K,1],[O,1]])};function i(P,F,q,I=.006){s.barrel(P,F,[[q-.006,I*1.14],[q+.001,I*1.1],[q+.004,I*.84]],mt,10,!0),s.box(P,F,q+.004,I*1.43,.0018,.001,me,[0,0,Math.sin(273*P+135*F+267*q)*1.49])}const h=8948098,p=1645600,b=12170920,m=14661463,v=5593426,w="#f6d690";function k(P,F,q,I=.016,$=h,O=.44){s.barrel(P,F,[[q-.002,I*1.21],[q+.004,I*1.17],[q+.009,I*.91]],Se,14,!0),s.lathe(P,F,[[q+.005,I*.85],[q+.008,I],[q+.025,I],[q+.028,I*.851]],(K,Y)=>Y%2?$:mt,18),o.tube(P,F,q+.029,I*.79,.005,d0,18),s.box(P,F,q+.032,.003,I*1.26,.002,Y1,[0,0,O])}function z(P,F,q,I,$){s.barrel(P,F,[[q-.023,I*1.08],[q+.003,I*1.1],[q+.012,I],[q+.014,I*.91],[q+.003,I*.892]],Se,26),o.tube(P,F,q,I*.887,.005,me,28),d.dial(P,F,q+.004,I*1.81,$)}function S(P,F,q,I,$,O,K){c(F,q,I,[P===1?-.372:-.237,$,0],()=>{const Y=O/2,Q=K/2;if(o.hull([[-.116,Y+.059,-Q-.06,Q+.062,.234],[.006,Y+.061,-Q-.061,Q+.061,.23],[.018,Y+.054,-Q-.054,Q+.054,.219]],P===2?3160380:d0),o.hull([[.017,Y+.016,-Q-.015,Q+.015,.106],[.032,Y+.01,-Q-.01,Q+.01,.09]],me),n(0,0,.0327,O,K,P/4,(P+1)/4),P===1)for(let W of[-1,1]){const G=W*(Y+.033);s.hull([[.016,.033,-Q-.019,Q+.017,.14,G],[.021,.031,-Q-.015,Q+.016,.143,G],[.023,.029,-Q-.013,Q+.015,.17,G]],W===1?12239038:10463913),o.hull([[.022,.022,-Q+.01,Q-.01,.28,G],[.027,.021,-Q+.011,Q-.011,.25,G]],p),s.hull([[.017,.045,Q-.02,Q+.045,.21,G-W*.009],[.024,.044,Q-.017,Q+.043,.235,G-W*.009]],W===1?13685961:11120554),s.beam([G+W*.029,Q-.057,.026],[G-W*.039,Q+.043,.026],.0064,8751235,.004);for(let J of[Q+.024,-Q-.001])i(G+W*.017,J,.025,.0058);k(G-W*.016,Q+.026,.031,.0128,h,.51*W),W===1&&d.mark("ADI",G-.038,Q+.027,.0245,.026,.011,"#272e32",.71)}for(const W of[-1,1]){const G=P===1?9605514:6842728;s.box(0,W*(Q+.0023),.03366,O+.006,.0036,.0038,G,[W*.231,0,0]),s.box(W*(Y+.0016),0,.03311,.0031,K,.0031,G,[0,W*.249,0]);for(const J of[-1,1]){const ee=(Y+.0071)*W,re=(Q-.021)*J;s.box(ee,re,.0343,.0148,.023,.004,5000519,[0,W*.22,0]),s.box(ee-W*.006,re,.0361,.0033,.019,.0031,9672591),i(ee+W*.0022,re,.0352,.0034)}for(let J=-2;J<2;J++)s.box(W*(Y+.0315),(J+.5)*K*.182,.0246,.024,.0023,.0098,5526611),s.box((J+.5)*O*.176,W*(Q+.033),.0247,.0024,.025,.0086,4343367)}for(const W of[-1,1]){for(let G=-2;G<=2;G++){const J=(Y+.031)*W,ee=G*K*.182;o.box(J,ee,.025,.031,.032,.016,me);const re=P===1?[3158838,2369320,3421749,3027247,2172201]:[15263708,10463145,13288885,15526876,11977669],_=P===1?"#f4f2dd":"#1d2430";s.hull([[.032,.0139,ee-.014,ee+.014,.19,J],[.041,.0131,ee-.0136,ee+.0136,.19,J],[.043,.0117,ee-.0123,ee+.0123,.17,J]],(te,oe)=>te===0&&oe!==-1?6776934:re[(G+2+P)%5]),s.tube(J,ee,.0431,.0063,8e-4,P===1?3949124:8554633,10),s.tube(J,ee,.04348,.0055,31e-5,re[(G+3+P)%5],10),d.mark(String(G+3),J,ee,.04372,.0067,.0098,_,.52);const H=G*O*.176;o.box(H,(Q+.033)*W,.024,.031,.032,.016,me);const X=(Q+.033)*W;s.hull([[.031,.0132,X-.013,X+.013,.25,H],[.041,.0128,X-.0125,X+.0125,.24,H],[.043,.011,X-.011,X+.011,.19,H]],(te,oe)=>te===0&&oe!==-1?7105893:re[(2-G+P)%5]),d.mark(String(G+3),H,X,.04375,.0085,.013,_,.52),s.box(H,X+.009*W,.0438,.011,.0013,65e-5,T),G===0&&s.box(H,X-.009*W,.0438,.006,.001,65e-5,T)}for(const G of[-1,1])i((Y+.044)*W,(Q+.006)*G,.024,.0048);P!==1&&(k(W*(Y+.014),-Q-.033,.024,.014,mt,W*.277),k(W*(Y+.006),Q+.027,.021,.009,b,W*.8),d.mark(W<0?"BRT":"CONT",W*(Y-.006),-Q-.011,.037,.043,.011),d.mark(W<0?"DAY":"AUTO",W*(Y-.002),Q+.046,.036,.04,.011))}})}const T=3422003;o.box(0,.46,-3.61,1.68,.168,2.64,me),o.box(0,.613,-4.217,1.09,.09,.312,p),o.box(0,.704,-4.414,1.504,.342,.438,Se),o.box(0,.921,-4.412,1.423,.246,.323,d0),o.fair([[-4.32,.221,.419,1.13],[-4.148,.212,.411,1.166],[-4.013,.208,.42,1.147],[-3.974,.189,.436,.877],[-3.912,.17,.438,.516]],2369835,.27,16,2),S(1,0,.75,-3.856,0,.246,.187),c(0,1.045,-3.917,[-.178,0,0],()=>{o.fair([[-.341,.212,-.108,.144],[-.236,.221,-.12,.147],[-.063,.219,-.132,.151],[.021,.218,-.138,.134],[.027,.208,-.135,.122]],2106146,.236,24);for(const P of[-1,1])o.box(.207*P,-.018,.026,.022,.249,.045,1382940),s.box(.204*P,-.022,.051,.009,.217,.008,6512466);o.hull([[-.29,.228,.118,.156,.109],[.019,.229,.115,.148,.137],[.067,.221,.111,.139,.175],[.078,.204,.116,.13,.233]],1052688),s.box(0,.123,.078,.384,.004,.003,6907744);for(const P of[.104,-.118]){s.box(0,P,.024,.381,.017,.01,5527890);for(let F=-5;F<=5;F++)o.box(.029*F,P,.032,.02,.009,.009,me)}c(0,0,.035,[0,0,0],()=>{o.hull([[-.128,.196,-.091,.094,.098],[.004,.191,-.094,.092,.087]],p),s.box(0,0,.006,.369,.176,.012,12764343),o.box(0,0,.014,.354,.163,.012,d0);for(let P=0;P<2;P++){const F=.026-P*.052;s.box(-.009,F,.021,.273,.0031,.005,9013633),s.box(.141,F,.025,.032,.003,.008,h)}for(let P=0;P<3;P++){const F=.052-.052*P;for(let $=0;$<4;$++){const O=-.107+$*.034;o.box(O,F,.021,.036,.043,.014,me),s.hull([[.024,.015,F-.017,F+.017,.13,O],[.031,.0145,F-.016,F+.016,.17,O],[.037,.0121,F-.013,F+.013,.2,O]],P===1?3225142:4474949),d.mark(["1","2","3","N","4","5","6","E","7","8","9","0"][$+P*4],O,F,.038,.013,.021)}o.box(.082,F,.028,.14,.043,.021,me),s.box(.082,F,.0392,.128,.0368,.0031,1909539);const q=1-(237+48*P+42)/384,I=q+42/384;f.face([j(.021,F-.013,.041),j(.143,F-.013,.041),j(.143,F+.013,.041),j(.021,F+.013,.041)],16777215,[[1.004,q],[1.246,q],[1.246,I],[1.004,I]]);for(const $ of[-1,1])s.box(.082,F+.015*$,.042,.126,.0041,.007,$>0?p:4737606,[$*.26,0,0]),s.box(.082+.063*$,F,.042,.003,.033,.006,Se,[0,$*.31,0]);s.box(.082,F+.019,.045,.133,.0016,.019,me,[-.22,0,0]);for(const $ of[-1,1])i(.082+.059*$,F-.018,.043,.0016);k(-.15,F,.024,.016,P?v:h,P*.93-.71),i(.158,F,.034,.005)}for(const P of[-1,1])for(const F of[-1,1])i(.178*P,.078*F,.013,.0055);s.tube(0,.096,.028,.007,.343,Se,10,[0,Math.PI/2,0]);for(const P of[-1,1]){s.hull([[.005,.016,-.088,.085,.28,.186*P],[.026,.014,-.079,.081,.25,.186*P]],9147278);for(const F of[-.069,0,.068])s.tube(.186*P,F,.028,.0092,.006,4737346,12),i(.186*P,F,.031,.0061)}})});for(const P of[-1,1]){S(P<0?0:2,.413*P,P<0?.863:.852,-3.997,-P*.426,.254,.247),c(.418*P,.835,-4.102,[-.236,-P*.414,0],()=>{o.hull([[-.23,.209,-.293,.234,.057],[.053,.221,-.29,.245,.084],[.081,.207,-.267,.237,.077]],7502711),s.box(0,-.179,.094,.413,.048,.024,P<0?10132367:8554115)});const F=[[.104,1.214,-4.141],[.225,1.201,-4.096],[.349,1.169,-4.03],[.527,1.126,-3.963],[.64,1.092,-3.915],[.704,1.003,-3.873],[.751,.906,-3.847],[.786,.724,-3.824]],q=[[0,1.195,-3.819],[.136,1.191,-3.82],[.193,1.183,-3.83],[.216,1.175,-3.846],[.238,1.169,-3.901],[.336,1.162,-3.916],[.45,1.133,-3.871],[.557,1.104,-3.831],[.608,1.076,-3.808],[.646,1.021,-3.77],[.707,.935,-3.714],[.725,.821,-3.696]],I=q.map(([_,H,X])=>{const te=_<.212?.277:.261,oe=[[-te,.008],[-.09,.003],[-.035,0],[-.012,-.001],[0,-.007],[.006,-.016],[.005,-.026],[-.004,-.034],[-.015,-.036],[-.031,-.029],[-.104,-.02],[-te,-.031]];return(P>0?oe:oe.reverse()).map(([be,xe])=>j(P*_,H+xe,X+be))});o.surface(I,1644826),o.hose(q.map(([_,H,X])=>[P*_,H-.019,X+.006]),.0041,3749426,8,52);const $=F.map(([_,H,X])=>[P*_,H,X]),O=F.map(([_,H,X])=>{const te=[[0,0],[-.014,.012],[-.128,.02],[-.281,-.004],[-.406,-.063],[-.338,-.103],[-.162,-.066],[-.021,-.042],[.001,-.028]];return(P<0?te.reverse():te).map(([oe,be])=>j(P*_,H+be,X+oe))});o.surface(O,p),o.box(P*.48,.989,-4.263,.48,.189,.223,p,[0,-P*.3,-P*.12]),o.hose($,.014,2369065,10,31),s.hose($.map(([_,H,X])=>[_,H-.014,X+.001]),.0036,Se,6,24);const K=$.map(([_,H,X])=>[_,H+.018,X-.171]);o.hose(K,.012,me,8,24);for(let _=0;_<6;_++){const[H,X,te]=$[_];s.beam([H,X+.019,te-.157],[H,X+.02,te-.21],.019,Se,.021),i(H,X-.009,te+.01,.004)}c(P*.326,1.102,-3.994,[-.151,-P*.324,-P*.18],()=>{o.box(0,0,-.021,.178,.085,.054,me);for(let _=0;_<4;_++)for(let H=0;H<2;H++){const X=(_-1.5)*.041,te=(H-.5)*.036;s.box(X,te,.009,.039,.032,.009,Se),o.box(X,te,.016,.035,.027,.008,_===1&&H===0?4795655:1580321);const oe=(P>0?["ANT","RCS","ALT","OIL","GEN","PWR","COM","LCK"]:["SYNC","BUS","LOX","AIR","CAB","FAN","RES","AUX"])[H*4+_];d.mark(oe,X,te,.0208,.03,.013,_===1&&H===0?w:"#babdb7",_===1&&H===0?1.24:.155)}}),c(.658*P,.797,-3.794,[-.302,-P*.68,0],()=>{o.hull([[-.081,.099,-.192,.169,.21],[.036,.095,-.189,.156,.26]],d0),s.box(0,0,.038,.172,.301,.012,P<0?6842722:10596532);for(let _=0;_<2;_++){const H=.069-_*.146,X=P>0?-.017:0,te=P>0?.046:.06;P<0?o.box(0,H,.044,.15,.135,.016,me):s.box(X,H+.06,.045,.091,.016,.003,d0),z(X,H,.059,te,_+(P>0?2:0));for(let oe of[-1,1])for(let be of[-1,1])i(X+te*oe,H+be*te*.92,P<0?.052:.045,.0044);if(P>0){d.mark(_?"D.C.":"HYD",X,H+.06,.047,.037,.013),k(.057,H+.021,.047,.015,_?v:Y1,_?.74:-.37),s.tube(.057,H-.022,.049,.013,.009,Se,14),s.tube(.057,H-.022,.057,.009,.013,_?6362115:12567227,16);for(const oe of[-1,1])i(.07*oe,H-.061,.047,.004)}}}),P<0&&c(-.57,1.102,-3.987,[-.198,.438,.18],()=>{o.hull([[-.077,.089,-.055,.058,.21],[.002,.083,-.05,.045,.24]],d0),s.box(0,0,.003,.154,.085,.005,5857637),s.box(.027,0,.008,.083,.078,.007,me),s.barrel(-.038,0,[[.003,.035],[.015,.036],[.019,.033],[.018,.026]],h,24),o.tube(-.038,0,.015,.026,.004,me,24),s.barrel(-.038,0,[[.017,.023],[.021,.023],[.026,.018],[.028,.009]],13932054,20,!0),s.tube(-.04,.002,.028,.008,.002,16768880,16),k(.026,.004,.011,.021,Y1,.65),d.mark("MAP",.028,-.027,.013,.029,.012);for(const _ of[-1,1])for(const H of[-1,1])i(.071*_,.035*H,.008,.0036)});const Y=[[.805,.818,-3.563],[.802,.992,-3.649],[.772,1.09,-3.757],[.719,1.126,-3.92],[.584,1.117,-4.122]];for(let _=0;_<4;_++)o.hose(Y.map(([H,X,te])=>[P*(H+.014*_),X+.009*_,te-.018*_]),.0081,_===1?Se:me,7,16);c(.727*P,1.005,-3.812,[.084,-P*.626,.022*P],()=>{o.box(0,0,-.036,.088,.185,.052,d0),s.hose([[-.027,-.069,-.02],[-.029,-.068,.026],[-.023,.039,.042],[0,.072,.033],[.025,.059,-.02]],.012,_=>P>0?_<8||_>30?v:p:_>=9&&_<=27&&_%4<2?me:m,16,38);for(const _ of[-1,1])s.tube(_*.026,_*.066,-.013,.019,.017,Se,16);d.mark(P>0?"SEAL":"PULL",0,-.05,-.008,.044,.014,w)}),o.box(.912*P,.867,-3.16,.19,.358,2.107,d0),s.box(.908*P,1.014,-3.24,.064,.053,1.61,Se),o.box(.688*P,.765,-3.087,.342,.235,1.211,Se),o.box(.665*P,.888,-3.12,.277,.019,1.167,me);const Q=P<0?["AIR","CAB","AUX","RCS","SYNC","RES","BUS","FAN","NAV  1","PWR"]:["COM","PWR","ANT","LCK","GEN","AIR","LOX","ALT","OIL","FAN"];for(let _=0;_<10;_++){const H=-3.641+_*.116-(_<2?.011:0);_>=2&&_<=(P<0?4:6)||(c(P*.677,.903,H,[-Math.PI/2,0,0],()=>{o.box(0,0,-.011,.259,.11,.022,_%4?d0:p);for(const X of[-1,1])i(X*.115,.035,.001,.004);if(d.mark(Q[_],0,.039,.001,.067,.016,"#babdb7",.49),s.box(0,.026,.001,.211,.0016,.0012,mt),(_+P+2)%4===0){k(-.058,-.009,.003,.027,mt,_*.75),k(.064,-.009,.003,.022,h,-_*.34);for(let X=0;X<8;X++){const te=X*.571-.276;s.box(-.058+.036*Math.cos(te),-.009+.036*Math.sin(te),.001,.007,.0016,.0018,Y1,[0,0,te])}return}for(let X=0;X<3;X++){const te=(X-1)*.078,oe=-.012;s.tube(te,oe,.004,.021,.008,v,6),s.barrel(te,oe,[[.008,.016],[.014,.014],[.017,.009]],b,12,!0);const be=(X*7+_*3+P)%5<2?.33:-.31;s.at(te,oe,.016,[be,0,.028*P],()=>{s.barrel(0,0,[[0,.005],[.023,.004],[.031,.006],[.042,.007],[.044,.005]],X===0&&_%3===0?Qo:h,10,!0)}),(_+X)%4===0&&r.tube(te,-.041,.002,.004,.004,_%3?oi:fn,8)}if(_===3||_===7)for(const X of[-1,1])s.hose([[.027*X,-.043,0],[.027*X,-.038,.047],[.027*X,-.011,.063],[.027*X,.018,.044],[.027*X,.022,0]],.003,Qo,6,10)}),s.box(.892*P,1.043,H,.036,.015,.078,_%4===0?Qo:Lf(_)))}const W=(_,H,X)=>Array.from({length:18},(te,oe)=>{const be=oe*Math.PI/34;return[P*_*Math.cos(be),1.088+H*Math.sin(be),X-.126*Math.sin(be)]});o.hose(W(.841,.928,-3.813),.059,p,12,30),s.hose(W(.82,.9,-3.761),.036,Se,10,28),o.hose(W(.784,.861,-3.797),.016,me,8,29),s.hose(W(.766,.845,-3.796),.005,Se,8,34),o.hose(W(.845,.932,-3.743),.015,me,8,31);for(const[_,H,X]of W(.819,.901,-3.725))i(_,H,X,.0063);const G=W(.846,.912,-3.864);o.hose(G,.022,d0,10,31),s.hose(W(.833,.894,-3.862),.005,Se,8,32),o.hose([[P*.668,1.646,-3.882],[P*.623,1.732,-3.774],[P*.52,1.855,-3.39],[P*.406,1.938,-2.83],[P*.336,1.914,-2.285]],.022,me),s.hose([[P*.828,1.14,-3.811],[P*.856,1.182,-3.41],[P*.886,1.166,-2.971],[P*.834,1.12,-2.329]],.015,h);const J=P*.575,ee=1.598,re=-3.834;s.hose([[P*.667,1.662,-3.82],[P*.661,1.675,-3.868],[P*.606,1.628,-3.891],[J,ee,re-.017]],.009,9210494,10,18),c(J,ee,re,[.229,-P*(P>0?.317:.291),-P*.741],()=>{s.hull([[-.043,.038,-.021,.024,.32],[-.026,.078,-.036,.035,.34],[-.007,.091,-.044,.045,.28],[.002,.09,-.044,.044,.32]],5790036),o.hull([[.001,.089,-.043,.043,.33],[.007,.087,-.041,.041,.33]],me);const _=.082,H=.036,X=.011,te=[[-_+X,-H],[_-X,-H],[_,-H+X],[_,H-X],[_-X,H],[-_+X,H],[-_,H-X],[-_,-H+X]];f.face(te.map(([oe,be])=>j(oe,be,.0073)),16777215,te.map(([oe,be])=>[2.5+.5*oe/_,.5+.5*be/H]));for(let oe=0;oe<8;oe++){const be=te[oe],xe=te[(oe+1)%8];s.beam([...be,.0077],[...xe,.0077],.0019,oe===0?9670008:7829619,.002)}for(const oe of[-1,1])i(oe*.081,.035,.004,.0034),s.tube(oe*.091,0,-.009,.008,.009,Se,12,[0,Math.PI/2,0])}),c(P*.665,1.672,-3.858,[-.16,-P*.24,P*.69],()=>{s.hull([[-.051,.046,-.068,.108,.312],[.031,.04,-.056,.072,.22]],v),o.box(0,.017,.032,.044,.087,.013,p);for(const _ of[-.027,.047])i(0,_,.041,.009)});for(let _=0;_<2;_++){const H=W(.836+.008*_,.916+.012*_,-3.719);if(o.hose(H,.0064,_?me:3746851,7,38),_===1)for(let X=1;X<17;X+=3){const[te,oe,be]=H[X];s.box(te,oe,be+.005,.023,.012,.014,X===4?v:Se,[0,0,P*X*Math.PI/34])}}c(P*.804,1.242,-3.734,[-.141,-.139*P,.213*P],()=>{s.box(0,0,0,.046,.124,.012,v),o.box(0,-.002,.008,.04,.095,.007,me),i(0,.053,.009,.0039),i(0,-.056,.009,.0039);for(let _=0;_<11;_++){const H=.002+_%3*.0011;s.box(0,-.033+_*.005,.012,H*(_%4+3.76),.0017,9e-4,_===7?m:h)}d.mark(P<0?"SEAL":"LCK",0,.033,.012,.034,.012,"#babdb7",.31)});for(let _=0;_<11;_++)i(.78*P,1.012,-3.7+_*.123)}const R=Gt(2048,128,(P,F,q)=>{P.fillStyle="#191b1a",P.fillRect(0,0,F,q),P.textAlign="center",["TRIM","RCS","SYNC","DOCK","COM 1","COM 2","PWR","AUX","NAV","CAB","OXY","BAT","GEN","BUS","FAN","AIR"].forEach((I,$)=>{P.fillStyle=$===3?"#ffad4e":"#bfc8af",P.font="bold 34px Menlo",P.fillText(I,64+128*$,49),P.fillRect(128*$+14,63,100,4),P.font="bold 26px Menlo",P.fillText($%3===0?"AUTO":"ON",64+128*$,103)})}),M=new ae;for(const P of[-1,1]){Y0(o,s,r,M)(.413*P,.547,-3.901,[-.491,-P*.415,0],()=>{o.box(0,0,-.046,.436,.271,.108,d0),s.box(0,0,.013,.419,.241,.011,P<0?3423033:5724501),M.face([j(-.196,.03,.023),j(.196,.03,.023),j(.196,.097,.023),j(-.196,.097,.023)],16777215,[[P<0?0:.5,0],[P<0?.5:1,0],[P<0?.5:1,1],[P<0?0:.5,1]]);for(let q=0;q<8;q++){const I=(q-3.5)*.048;s.tube(I,-.028,.026,.024,.022,me,10),s.tube(I,-.028,.04,.017,.019,mt,10),s.tube(I,-.014,.068,.009,.06,Y1,10,[-.61,0,0]),r.box(I,-.087,.024,.039,.008,.009,q%4?oi:fn),(q===3||q===4)&&s.box(I+P*.024,-.03,.062,.008,.078,.083,Qo)}for(let q of[-1,1])for(let I of[-1,1])i(.201*q,.105*I,.021)}),c(.753*P,1.057,-3.722,[-.19,-P*.681,-P*.056],()=>{s.hull([[-.072,.072,-.139,.146,.32],[-.024,.068,-.129,.119,.26]],Se),o.box(0,0,-.019,.106,.163,.013,me),s.barrel(0,.036,[[-.017,.049],[.011,.047],[.023,.039]],h,32,!0),o.tube(0,.036,.023,.029,.012,me,24),s.barrel(0,.036,[[.029,.022],[.032,.021],[.033,.017]],v,24,!0),s.lathe(0,.036,[[.032,.018],[.04,.018],[.043,.015]],mt,6),o.tube(0,.036,.043,.008,.001,me,6);for(let q=0;q<3;q++){const I=q*2.094+P*.44;i(.035*Math.cos(I),.036+.035*Math.sin(I),.023,.0034)}for(const q of[-1,1])i(.054*q,-.091,-.015,.007);P<0?(s.hose([[0,.033,.033],[-.01,-.013,.063],[-.008,-.193,.083],[0,-.213,.078]],.015,q=>q>=10&&q<34&&q%5<2?me:m,18,44),s.box(0,-.179,.101,.069,.043,.018,Qo),d.mark("OPEN",0,-.179,.112,.052,.02)):(s.tube(0,-.041,.016,.024,.06,Se,10),s.box(.012,-.065,.048,.033,.08,.029,mt,[.08,.1,.31]),d.mark("OXY",0,-.1,-.01,.052,.019,w))});const F=[[P*.729,.917,-3.856],[P*.81,1.003,-3.706],[P*.834,1.087,-3.594],[P*.843,1.052,-3.481],[P*.835,.876,-3.332]];o.hose(F,.022,me,8,27),s.hose(F.map(([q,I,$])=>[q+.025*P,I,$-.018]),.008,P<0?v:10586468);for(let q=0;q<6;q++){let I=q*.108;s.box(.854*P,1.011,-3.697+I,.054,.037,.034,q%4===1?Qo:Se)}}M.mesh(a,new Hn({map:R}),!1),o.tube(0,.54,Fo.z,.11,.122,me,24,[Math.PI/2,0,0]);for(let P=0;P<5;P++)o.tube(0,.576+P*.011,Fo.z,.105-P*.013,.009,Se,19,[Math.PI/2,0,0]);const x=wf(a,e);o.tube(0,Fo.y-.006,Fo.z,.031,.078,Se,18,[Math.PI/2,0,0]);const y=Tf(a,x,o,s,e);o.hull([[-4.621,.139,1.101,1.212],[-4.337,.189,1.092,1.205],[-4.094,.174,1.112,1.182]],d0);for(const P of[-1,1]){const F=[[P*.171,1.147,-4.123],[P*.187,1.217,-4.181],[P*.195,1.329,-4.211],[P*.201,1.538,-4.274],[P*.194,1.57,-4.281]];s.hose(F,.008,5658186,10,24);const q=F.map(([I,$,O],K)=>{const Y=[.025,.031,.024,.015,.007][K],Q=[[-Y,-.01],[Y,-.01],[Y,.018],[.58*Y,.026],[-.47*Y,.024],[-Y,.011],[-Y,-.01]];return(P===1?Q.reverse():Q).map(([W,G])=>j(I+P*(W+.01),$,O+G))});o.surface(q,2368803),s.box(.209*P,1.31,-4.183,.027,.178,.036,4475216,[-.237,0,-.045*P]);for(const I of[1.256,1.347,1.411,1.531])i(.21*P,I,-4.15-.25*(I-1.25),.0063);o.hose(F.map(([I,$,O])=>[I+P*.01,$,O-.008]),.012,me,8,16),o.beam([.186*P,1.179,-4.167],[.204*P,1.4,-4.218],.026,d0,.056),s.beam([.133*P,1.186,-4.088],[.183*P,1.286,-4.199],.013,mt,.014,8);for(let I=0;I<3;I++)i(P*(.184+I*.004),1.21+I*.061,-4.142-I*.019,.0051);s.box(.171*P,1.19,-4.135,.066,.041,.049,11909293,[-.08,0,-P*.129]),s.beam([.037*P,1.178,-4.075],[P*.169,1.187,-4.113],.023,12040366,.009);for(let I=0;I<3;I++)i(P*(.058+I*.033),1.181+.002*I,-4.075-.009*I,.0043);i(P*.161,1.193,-4.11,.0081)}c(0,1.195,-4.273,[Math.PI/2,0,0],()=>{s.barrel(0,0,[[-.027,.118],[-.015,.133],[.025,.14]],Se,36),o.tube(0,0,-.016,.115,.017,3425846,32),o.tube(0,0,-.023,.097,.006,5587228,32),s.barrel(0,0,[[-.025,.086],[-.035,.081],[-.036,.078]],10059842,48),o.barrel(0,0,[[-.054,.121],[-.048,.132],[-.018,.132]],p,42),s.barrel(0,0,[[-.022,.094],[-.049,.109],[-.054,.121]],me,42);for(let P=0;P<5;P++){let F=.103+P*.005;o.barrel(0,0,[[-.024-.005*P,F],[-.026-.005*P,F-.002]],me,40)}}),qf(a,l.tex,e.probe,e.noise),d.finish(a),o.box(0,1.991,-3.785,.433,.107,.222,d0),s.box(0,1.961,-3.667,.391,.073,.058,Se);for(let P=0;P<8;P++){const F=(P-3.5)*.044;o.box(F,1.966,-3.63,.037,.043,.027,me),r.box(F,1.952,-3.621,.018,.016,.018,P%3?Ef:fn)}o.fair([[-2.356,.722,.437,1.208],[-2.317,.831,.399,1.288],[-2.128,.822,.391,1.272],[-2.014,.701,.443,1.184]],me,.55,30),o.fair([[-2.681,.278,.596,1.299],[-2.643,.316,.569,1.421],[-2.474,.294,.608,1.415],[-2.374,.232,.698,1.299]],d0,.49,24),o.fair([[-2.824,.108,1.395,1.629],[-2.791,.176,1.332,1.664],[-2.723,.208,1.256,1.692],[-2.655,.211,1.244,1.68],[-2.631,.18,1.277,1.648]],3685173,.518,32,3),o.fair([[-2.692,.216,1.25,1.68],[-2.661,.226,1.238,1.709],[-2.548,.212,1.199,1.704],[-2.494,.186,1.148,1.657]],2434857,.56),o.fair([[-2.481,.293,.919,1.55],[-2.432,.32,.83,1.603],[-2.305,.269,.931,1.579],[-2.267,.228,1.079,1.523]],p,.457);for(let P=-2;P<=2;P++){const F=-2.425+P*.042;s.box(0,1.603,F,.357,.015,.024,P%2?me:6907479)}for(const P of[-1,1]){const F=(I,$,O)=>[I*P,$,O];s.box(P*.206,1.079,-2.697,.103,.736,.049,6182211,[0,0,-.114*P]),s.box(P*.222,1.186,-2.723,.118,.078,.037,mt),s.hose([F(.184,1.312,-2.748),F(.188,1.576,-2.748),F(.151,1.659,-2.751),F(.076,1.683,-2.751),F(0,1.689,-2.751)],.005,9012336,6,20),o.fair([[-2.761,.022,1.31,1.465,0,.248*P],[-2.682,.051,1.278,1.527,0,.236*P],[-2.573,.061,1.039,1.624,0,.225*P],[-2.423,.022,.882,1.553,0,.259*P]],4606277,.645,16);for(let[I,$]of[[1.406,-2.661],[1.518,-2.584],[1.344,-2.553]])s.tube(.282*P,I,$,.023,.023,me,12,[0,Math.PI/2,0]),s.tube(.296*P,I,$,.013,.012,11116422,6,[0,Math.PI/2,0]);for(let I=0;I<4;I++){const $=.296+I*.033,O=[F(.159+I*.026,1.52,-2.601),F($,1.61-.027*I,-2.536),F($+.059,1.473,-2.404),F(.41+.038*I,1.374,-2.272),F(.43+.048*I,1.281,-2.193),F(.46+.048*I,1.156,-1.847)];s.hose(O,.014,[7827555,4080449,2500392,9725761][I],8,23),s.beam(O[2],F($+.07,1.446,-2.38),.039,Se,.039,9)}const q=P*.292;o.fair([[-2.292,.154,1.068,1.41,0,q],[-2.17,.161,1.073,1.451,0,q],[-1.987,.148,1.078,1.418,0,q],[-1.84,.129,1.025,1.323,0,q]],3685181,.398,18);for(let I=0;I<9;I++)s.box(q,1.442-I*.004,-2.192+.026*I,.221,.016,.012,I%4===0?Se:me,[.14,0,0]);for(let I=0;I<5;I++){const $=P*(.339+I*.073);s.tube($,1.148,-2.371,.032,.075,I===2?mt:d0,12),s.tube($,1.148,-2.416,.023,.017,I===2?Qo:Se,9)}s.hose([F(.68,.978,-2.307),F(.691,1.203,-2.274),F(.57,1.264,-2.065),F(.49,1.186,-1.721)],.031,Se,9,16)}const g=[o.mesh(a,e.deck),s.mesh(a,e.trim)],A=g.map(({geometry:P})=>{const F=P.index.array,q=P.attributes.position,I=[],$=[];for(let O=0;O<F.length;O+=3)(Math.max(q.getY(F[O]),q.getY(F[O+1]),q.getY(F[O+2]))>.867?I:$).push(F[O],F[O+1],F[O+2]);return F.set(I),F.set($,I.length),I.length});r.mesh(a,e.lights,!1);const C=Df(l.tex,e);f.mesh(a,C,!1);const D=a.children.filter(P=>!g.includes(P)),E=Rf(a,e),U=new zs,L=new ze;function V(P){if(!u.visible)return;L.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse).multiply(a.matrixWorld),U.setFromProjectionMatrix(L,P.coordinateSystem,P.reversedDepth);let F=1/0,q=0;for(const I of u.userData.slices)U.intersectsBox(I.bounds)&&(F=Math.min(F,I.start),q=I.end);q===0?u.visible=!1:u.geometry.setDrawRange(F,q-F)}let N=-1;function B(P,F,q,I,$=!1){x.rotation.set(pl(F.spin),0,ml(F.spin));const O=P>.43||$;for(let K=0;K<g.length;K++)g[K].geometry.setDrawRange(0,O?1/0:A[K]);for(const K of D)K.visible=O;O&&u.geometry.setDrawRange(0,1/0),E.animate(F,q,P),O&&y(),O&&q-N>1/30&&(l.update(F,q,I),N=q)}return{home:a,show:B,panel:C,breakers:u,trimParts:g,selectRacks:V,helmet:E.helmet}}function Lf(t){return t%3===0?8487815:3751231}function Ff(t,e,a){const{place:o}=t,s=6580592,r=11645353;e.tube(79,-57,21,11.14,16.7,s,24,[0,1.571,0]);for(const f of[-1,1])e.beam([61,-57+f*26,-2],[85,-57+f*5,21],2.36,r),e.beam([59,-57+f*26,42],[85,-57+f*5,21],1.71,s);o(85,-57,21,[.034,1.386,.183],()=>vl(t,e,a))}function vl(t,e,a){const{place:o,film:s,cells:r}=t,f=15000280,u=11645353,d=2304048,c=6580592,l=13736786,n=ce(9643);function i(h){const b=h*32.6;e.beam([0,h*7.6,68],[0,b,68],.634,u,.634,8);for(const w of[-1,1])e.beam([w*3.6,h*8,66.7],[.43*w,b,68.3],.36,c),e.beam([w*1.7,h*9,67],[0,h*12.7,68],.27,l);e.tube(0,h*13.5,68,1.31,2.7,c,12,[1.571,0,0]);const m=a?-1.126:h<0?.104:-.036,v=a?0:h<0?-.173:.417;o(0,b,68,[v,m+h*.084,h*.129],()=>{const k=(z,S,T)=>j(S*Math.cos(z),S*Math.sin(z),T);for(let z=0;z<14;z++){const S=z*Z/14,T=(z+1)*Z/14,R=k(S,16.14,-.076);e.beam([0,0,.123],R.toArray(),.183,z%2?u:d,.239);for(let M=0;M<2;M++){const x=S+(T-S)*M/2+.002,y=x+(T-S)*.5-.004,g=M===0?-.073:.338,A=M===0?.338:-.073;for(let C=0;C<4;C++){const D=1.92+C*3.473,E=D+3.405,U=[k(x,D,g),k(x,E,g),k(y,E,A),k(y,D,A)],L=[[0,D/17.2],[0,E/17.2],[E/78,E/17.2],[D/78,D/17.2]];r.coat(()=>r.face(U,ne(M?10507024:6893833,n(.75,1.21)),L)),r.face(U.reverse(),ne(3421512,n(.575,1.19)),L.reverse())}}e.beam(R.toArray(),k(T,16.14,-.076).toArray(),.125,l)}e.tube(0,0,.18,2.021,.84,d,20),s.tube(0,0,.74,1.71,.375,u,16),e.tube(0,0,1,1.037,.34,c,12)})}e.barrel(0,0,[[-4,8.9],[1,9.64],[1.8,7.52],[5,7.48],[5.57,9.16],[6,9.16],[8,7.36]],c,28,!0);for(let h=0;h<12;h++)o(0,0,0,[0,0,h*Z/12],()=>{e.box(0,8.24,3.51,1.76,1.47,4.76,h%3?d:l)});e.tube(0,0,33.8,10.94,43.68,d,32),s.barrel(0,0,[[7,7.62],[9.34,10.4],[12.18,11.55],[12.75,11.73],[13.2,11.3]],u,36,!0);for(let h=0;h<6;h++){const p=12.93+h*7.051;s.coat(()=>{s.barrel(0,0,[[p,11.19],[p+.29,11.959],[p+1.43,12.11],[p+5.35,12.17],[p+6.29,12.01],[p+6.69,11.21]],(b,m)=>ne(b===0||b===4?c:m===12&&h<2?10504752:f,.946+.046*Math.cos(m*.74+h)),48)}),e.barrel(0,0,[[p+.52,12.09],[p+.667,12.09]],c,32)}for(let h=0;h<4;h++)o(0,0,0,[0,0,Z*h/4-.47],()=>{e.box(0,12.034,34,1.13,.62,42.5,c);for(const p of[-.43,.43]){e.tube(p,12.49,34,.166,41.9,u,7);for(let b=0;b<6;b++)e.box(p,12.531,16+b*7.05,.48,.33,.561,d)}s.box(0,12.77,38,1.58,.59,4.92,h%2?l:u),e.box(0,13.03,37.25,1.4,.31,.982,d)});s.barrel(0,0,[[54.9,11.56],[55.65,11.78],[58,10.47],[59.8,8.81],[60.11,7.26]],u,36,!0),e.tube(0,0,64.9,7.87,11.7,d,24);for(let h=0;h<12;h++)o(0,0,0,[0,0,h*Z/12+.09],()=>{const p=n(63,66.8);s.box(0,8.13,p,3.71,n(1.13,2.86),n(4.9,8.27),h%4?5915438:c,[.045,.038,.078]),e.box(0,9.5,p,2.49,.46,3.1,d,[.045,.038,.078]);for(const b of[-1,1])e.hose([[b*1.84,8.1,58.6],[b*.63,10.1,60.9],[b*1.8,10.66,p],[b*1.72,10.1,68.3],[b*.88,9.3,70.2]],b>0?.23:.165,b<0?u:d,5,8);e.beam([-1.81,9.08,57.8],[1.8,9.71,70.1],.287,u),h%3===0&&(e.box(0,9.64,65,2.43,2.44,4.28,c),e.tube(0,11,65,.831,1.65,d,10,[1.571,0,0]),a?.tube(0,11.92,65,.713,.28,ne(h%2?15161379:13956863,3.36),10,[1.571,0,0])),e.hose([[1.53,9.3,54.4],[.65,11.69,57.5],[1.92,11,61.24],[1.61,10.7,67.45],[.76,8.74,72]],.246,h%3?d:u,5,8)});e.barrel(0,0,[[68.9,7.04],[70.39,9.5],[71.61,9.5],[72,8.31],[72.46,6.21]],c,24,!0),s.tube(0,0,72.82,5.91,.82,l,24),e.tube(0,0,73.29,4.52,.21,d,24);for(let h=0;h<6;h++)o(0,0,0,[0,0,h*Z/6],()=>{e.barrel(0,3.5,[[73,1.31],[73.85,.91],[75.124,1.18],[76.1,1.46],[76.08,1.29],[74.1,.72]],c,14)});for(const h of[-1,1])i(h)}const If=j(423,1576,1681),Uf=new pe().setFromEuler(new U1(-.47,-.724,.124,"YXZ"));function _f(t,e){const a=new Pe;a.position.copy(If),a.quaternion.copy(Uf),t.add(a);const o=new ae(3.7,3245),s=new ae(6.9,875),r=new ae(2.5),f=new ae(1.92,9299),u=new ae(1.26,838),d=Y0(o,s,r,f,u),c=ce(84521),l=14013385,n=10065808,i=7961986,h=3355194,p=11824163,b=1118745,m=[-1,1],v=Z*.25;for(const M of m)for(const x of m)o.box(0,M*1.55,x*1.53,126,.19,.17,n);for(let M=0;M<36;M++){const x=(M-17.5)*3.5;for(const g of m){const A=(M%2*2-1)*1.54;o.beam([x-1.75,A,1.53*g],[x+1.75,-A,1.53*g],.122,l),o.beam([x-1.75,1.55*g,A],[x+1.75,1.55*g,-A],.131,i),o.box(x-1.75,0,1.53*g,.17,3.23,.16,l),M%3===0&&o.box(x-1.69,g*1.55,0,.32,.23,3.44,l)}if(M<2||M>33)continue;const y=M%2?1:-1;s.box(x,.24*y,0,3.37,1.24,1.74,h),c()<.69&&(f.box(x-.19,.71*y,1.06,2.94,1.47,.96,c()>.25?l:i),o.box(x-.08,.56*y,1.573,1.04,.88,.17,n),o.box(x+.79,.56*y,1.65,.79,.66,.23,h)),o.hose([[x-1.68,1.63,.97],[x-1.13,2.17,1.4],[x+1.22,1.92,1.55],[x+1.71,1.63,1]],.082,M%6?l:p)}for(const M of m){for(const[x,y]of[42.5,59].entries())d(y*M,0,0,[.737,x?.4:1.468,M*.004],()=>{o.tube(0,0,0,1.54,5.9,h,16,[0,v,0]);for(const g of m){o.tube(0,g*2.45,0,1.18,1.83,l,20,[v,0,0]),o.tube(0,g*3.18,0,.86,.77,p,20,[v,0,0]),o.box(0,g*17.95,0,.162,28.9,.2,i);const A=x?M:-M;o.box(0,g*3.79,A*.56,1.84,.71,.54,h),f.box(-.393,g*3.78,A*.822,.93,.67,.18,n);for(const C of m)o.hose([[C*.29,g*1.74,A*.79],[C*.66,g*2.61,A*1.49],[C*.68,g*3.37,A*1.22],[C*.56,g*3.74,A*.724]],.083,C===M?p:b,6,10),o.box(C*.15,g*18.044,A*.114,.061,28.58,.054,C===M?p:i);for(let C=0;C<28;C++){const D=g*(4.04+C),E=C%2?1:-1;o.beam([.192*E,D,A*.069],[-.192*E,D+g,A*.069],.046,C%5?i:p,.049),C%4===0&&o.box(0,D,A*.106,.481,.102,.082,C%12?n:h)}for(const C of m)o.beam([.223*C,g*4,-.17],[.223*C,g*32.28,-.17],.058,l),o.beam([.223*C,g*4,-.17],[6.89*C,g*32.28,-.17],.018,h);o.box(0,g*32.43,0,13.7,.22,.32,l);for(const C of m){const D=C*3.72;s.box(D,g*3.947,0,6.52,.76,.72,ne(i,c(.78,1.17))),o.box(D+3.12*C,g*18.36,0,.062,28.1,.09,p),o.box(D+3.214*C,g*18.34,0,.048,28.11,.051,n);for(let E=0;E<14;E++){const U=(5.415+E*1.998)*g,L=Math.sin(E*.73)*.074+.023*(E%2);r.box(D,U,L,6.09,1.944,.032,ne(x?3483952:3683140,c(.7,1.19)),[Math.cos(E*.73)*.026,0,0]),o.box(D,U-.97*g,L,6.18,.046,.059,E%7?7555108:p),o.box(D+3.134*C,U-.81*g,L*.5,.244,.17,.116,E%4===0?n:p),o.box(D-3.031*C,U-.76*g,L,.117,.405,.061,E%3===0?i:p)}}}});for(let x=-1;x<=1;x++){const y=M*(22.4+5.14*x);o.tube(y,1.497,.34,.684,4.62,n,12,[0,v,0]);for(const g of m)o.tube(y+g*1.87,1.497,.34,.777,.394,i,12,[0,v,0]),o.hose([[y+1.91*g,.83,.34],[y+1.91*g,1.03,1.31],[y+1.81*g,2.88,1.47],[y+1.89*g,3.52,1.17]],.075,l);d(y,1.53,.37,[3.784+x*.014+M*.046,.21*M+.064*x,.049*M],()=>{o.box(0,-11.45,0,.16,22.73,.12,h);for(let g=0;g<7;g++){const A=-1.978-g*3.113,C=.042*Math.sin(g*1.41+M*.47)+.057*(g%2),D=(g%2?.03:-.037)+.0019*x;u.coat(()=>u.box(0,A,C,4.89,2.995,.077,ne(g%2?16185074:15922422,c(.987,1.024)),[D,0,0]));for(const E of m){o.box(E*2.384,A,C,.076,3.045,.14,l),o.box(E*2.23,A+1.535,C,.21,.13,.179,h),o.box(E*1.62,A+1.524,C,.38,.14,.129,i);for(let U=0;U<3;U++)o.box((.235+U*.934)*E,A,C-.074,.038,2.899,.06,n,[D,0,0])}o.box(0,A-1.4975,C,4.84,.061,.132,h)}})}for(let x=0;x<5;x++)o.tube(M*(33.4+x*.56),0,0,2.29-.39*(x%2),.47,x%2?h:n,18,[0,v,0]);for(let x=0;x<11;x++){const y=x*Z/11,g=2.12*Math.sin(y),A=2.12*Math.cos(y);f.box(M*34.54,g,A,1.79,.687,.493,x%4?i:l,[y,0,0]),o.hose([[M*32.63,g*.61,A*.61],[M*33.17,g,A],[M*35.83,g,A],[M*36.39,g*.71,A*.74]],.072,x%4?l:p,5,7)}}function w(M,x,y=!1){const g=M*.5,A=x;s.barrel(0,0,[[-g,x*.67],[-g+.4,x*.86],[-g+1,x],[g-1,x],[g-.41,x*.86],[g,x*.67]],y?n:l,28,!0);const C=Math.max(1,Math.round((M-2)/1.42));wn(u,A+.047,-g+1,g-1,y?12827313:12304323,C);for(const D of m){for(const[E,U,L,V]of[[.02,.67,.42,h],[.23,.76,.14,n],[.88,1.03,.217,i],[1.2,1.087,.086,l]])o.tube(0,0,(g-E)*D,U*x,L,V,24);o.tube(0,0,(g+.19)*D,.579*x,.221,n,24),o.tube(0,0,(g+.32)*D,.468*x,.086,b,24),o.tube(0,0,(g+.357)*D,.391*x,.11,i,24)}for(let D=0;D<12;D++){const E=D*Z/12;d(0,0,0,[0,0,E],()=>{const U=x+.118;o.box(0,U,0,D%4===0?.228:.061,.088,M-1.8,D%3?i:l);for(let L=0;L<3;L++){const V=c(-.65,.65)*(g-1);if(D%2===0){const N=c(.24,.59);s.box(.16,U+.12,V,.47,N,.72,L===0?n:l),o.box(.16,U+.11+N*.51,V,.264,.042,.4,L%2?p:h)}else o.hose([[-.27,U,V-.51],[-.27,U+.17,V-.43],[-.27,U+.17,V+.43],[-.27,U,V+.51]],.036,c()<.07?p:l,5,5)}})}}d(0,-1,4,[-v,0,0],()=>w(13,2.48)),d(0,12.36,4,[-v,0,0],()=>w(12.7,2.13,!0)),d(0,-14,4,[v,0,0],()=>w(11.865,2.15,!0)),d(0,-6.3,8.1,[0,0,0],()=>w(6.64,1.89)),d(-8.4,-6,4,[0,v,0],()=>w(12.4,2.09)),d(7.52,-6,4,[0,v,0],()=>w(10.88,1.99,!0)),d(0,8.1,-2.1,[0,0,0],()=>w(8.85,1.81));for(const M of m){for(let x=0;x<7;x++){const y=M*(2.2+x*1.89);f.box(y,1.99,.16,1.81,c(1.1,1.82),2.11,x===6?p:n),s.box(y-.41,3.08,.6,.688,.54,.862,h),o.beam([y,1.65,1.33],[y+.62,3.16,1.34],.123,l)}d(0,22.26,3.86,[0,0,.1],()=>{o.box(M*7.32,0,0,.12,3.81,.12,n);for(let x=0;x<5;x++)r.box((x*2.13+2.1)*M,0,0,2.071,3.76,.09,3687256)})}for(let M=0;M<27;M++){const x=-18+M*1.38,y=c(1.8,2.39),g=(M%2===0?1:-1)*y,A=c(.47,1.36);f.box(g,x,3.1,c(.71,1.17),A,c(1.18,2.41),M%7===0?p:n),s.box(g,x,1.89,.89,A*.82,.61,M%4===0?h:l),o.hose([[g-.2,x-.8,1.71],[g-.64,x,1.33],[g-.78,x+.96,1.48],[g-.38,x+1.37,1.89]],.045,M%4===0?p:i),M%3===0&&o.tube(g+.31,x,1.54,.372,.66,h,12)}for(const M of[-36,-22,-4,6,18,31]){s.box(M,.81,-2.2,2.32,2.47,1.244,l);for(let x=0;x<5;x++)o.tube(M-.92+x*.45,.82,-2.96,.18,.53,x%3===0?n:h,9);o.tube(M,1.96,-2.43,.45,1.24,h,14,[v,0,0]),o.tube(M,3.74,-2.43,.048,3.57,b,8,[v,0,0])}o.beam([2,2,3],[6,8,6],.39,l,.39,9),o.beam([6,8,6],[4,13,9],.39,l,.39,9);for(const M of[[2,2,3],[6,8,6],[4,13,9]])o.tube(...M,.48,.84,n,16);d(-15.7,-6,4,[0,-v,.17],()=>{s.barrel(0,0,[[-1.7,1.71],[-1.27,1.71],[-.56,.836],[.13,.89],[.55,1.87],[3.6,1.91],[4.73,1.54],[5.06,1.33]],h,24,!0),f.barrel(0,0,[[.38,1.81],[.79,1.936],[1.47,2.01],[2.9,2.09],[3.14,1.97]],l,26);for(let M=0;M<18;M++)d(0,0,0,[0,0,M*Z/18],()=>{const x=2.017+c(.012,.058);if(o.tube(0,x,1.91,.047,2.56,M%3?n:p,6),M%2===0&&(f.box(.41,x-.029,1.42,.62,.235,.486,M%3?l:i),o.tube(.385,x+.1,3.62,.147,1.09,n,10)),M===4||M===13){o.tube(0,2.179,1.991,.427,1.549,h,10,[v,0,0]),o.box(0,5.12,1.991,.087,6,.097,n);for(let y=0;y<7;y++)r.box(0,3.23+y*.831,1.95,3.18,.8,.098,3356994)}})});for(const[M,x,y]of[[-22.8,2.83,1.86],[18,3.21,-2.3],[31.8,-2.07,1.27],[-7,-2.91,-1.41]]){o.box(M,x,y,5.19,.24,4.21,i);for(const g of m){o.beam([M-2.35,x,y+1.97*g],[M-.58,0,1.31*g],.174,n),o.beam([M+2.41,x,y+1.97*g],[M+.58,0,1.31*g],.174,l);for(let A=0;A<5;A++){const C=M+A*.98-1.96,D=y+g*.92,E=c(.6,2.67);f.box(C,x+.094+E/2,D,.934,E,1.72,c()<.18?p:l),o.tube(C,x+E+.21,D,.37,.4,i,9,[v,0,0]),o.hose([[C-.24,x+E+.19,D],[C-.23,x+E+.58,D],[C+.187,x+E+.62,D],[C+.2,x+E+.11,D]],.056,l,5,6),A%3===0&&o.box(C,x+E,D+g,.54,.721,.295,h)}}}const k=[[-5,1.1,-1.51],[-7.4,5.1,-4.32],[-1.3,9.47,-4.89],[7,8.75,-2.14],[11,5.47,-.11]];for(let M=1;M<k.length;M++){const x=k[M-1],y=k[M];o.beam(x,y,.37,l,.37,10),o.tube(...y,.63,.71,i,16),o.tube(y[0],y[1],y[2]+.39,.43,.14,p,12),o.tube(y[0],y[1],y[2]-.41,.43,.141,h,12)}o.hose(k.map(([M,x,y])=>[M,x+.164,y+.214]),.071,i,6,28);for(let M=0;M<3;M++)d([11.5,-14,-8][M],[5,3.88,-9][M],3,[M*.216-.17,-.28+M*.39,0],()=>{o.box(0,-1.35,-1.23,.39,3.16,.51,h),s.barrel(0,0,[[-.415,.5],[-.29,.87],[.044,1.362],[.32,1.61]],l,22),f.barrel(0,0,[[.32,1.61],[.202,1.45],[.043,1.156],[-.218,.511],[-.277,.025]],n,22,!0),o.tube(0,0,.433,.041,1.46,l),o.tube(0,0,1.058,.16,.25,h)});d(0,21.82,4,[-v,0,0],()=>{s.barrel(0,0,[[-3.31,1.42],[-2.58,1.88],[-2.06,1.916],[-1.74,1.91],[-1.53,1.34],[.76,1.31],[1.49,1.78],[2.37,1.56],[2.73,.947]],i,28,!0);for(let M=0;M<8;M++){o.tube(0,0,-1.52+M*.301,1.43+.066*(M%2),.127,M%3?n:l,22);const x=Z*M/8;d(1.57*Math.cos(x),1.57*Math.sin(x),-.21,[0,0,x],()=>{f.barrel(0,0,[[-.912,.095],[-.82,.268],[-.59,.355],[.69,.351],[.925,.151]],M%3?l:h,9,!0),o.tube(.322,0,0,.058,2.977,M%4?n:p,6)})}}),d(0,29.412,4,[-v,0,.104],()=>{s.barrel(0,0,[[-5.036,.85],[-4.659,.949],[-3.41,.945],[-3.095,1.374],[-2.28,1.73],[1.19,1.754],[1.81,1.19],[2.83,1.146],[3.28,1.529],[5.831,1.51],[6.519,.824]],h,24,!0);for(let M=0;M<12;M++){const x=Z*M/12;d(0,0,0,[0,0,x],()=>{const y=M%7===0?p:M%5?l:n;f.box(0,1.74,-.591,.887,.21,3.472,y),o.box(-.386,1.895,-.591,.044,.089,3.57,i),o.hose([[-.31,1.026,-3.66],[-.27,1.943,-2.314],[-.23,1.964,1.11],[-.299,1.257,2.17]],.065,n,5,7),o.tube(0,1.49,4.736,.12,2.68,M%2?i:h,6),M%3===0&&o.tube(0,1.411,6.13,.184,.61,n,10)})}for(const M of m){o.box(M*5.11,0,-2.53,8.62,.13,.126,l);for(let x=0;x<5;x++)r.box(M*(2.5+x*1.57),0,-2.47,1.53,.092,2.617,3622755,[.18,0,0]);o.tube(M*1.157,0,4.43,.199,1.06,n,10,[0,v,0])}o.tube(0,0,6.49,.762,.514,h,20),o.tube(0,0,6.71,.587,.21,b,16)});for(let M=0;M<22;M++){const x=3.31*(M-10.34),y=M%5?n:l;if(Math.abs(x)<4.9||M===3||M===19)continue;const g=-1.76-c(0,.26),A=c(-.53,.22);f.box(x,A,g,3.11,1.83,.489,y);for(let C=0;C<3;C++){const D=x-1.058+C*.989;o.box(D,A,g-.263,.864,1.53,.092,M%4&&C?y:i),(M+C)%4===0&&s.box(D,A-.41,g-.29,.668,.58,.166,h),o.hose([[D-.31,A-.71,g-.25],[D-.296,A+.225,g-.461],[D+.236,A+.272,g-.47],[D+.269,A-1.113,g-.137]],.037,C===1?p:l,5,6)}for(let C=0;C<3;C++){const D=-1.247-.179*C;o.beam([x-1.68,D,-1.755],[x+1.68,D,-1.755],.104,C%2?l:i,.104,6)}M%3===0&&(o.tube(x,-2.11,-1.86,.373,1.34,l,13,[v,0,0]),o.tube(x,-2.87,-1.86,.44,.314,i,13,[v,0,0]),o.tube(x,-3.28,-1.86,.032,1.389,h,6,[v,0,0]))}for(const[M,x,y]of[[6.912,-5.828,1.373],[-11.62,-5.92,1.197],[1.57,1.1,1.46]]){s.barrel(M,x,[[-3.23,.76*y],[-2.98,.98*y],[-1.711,y],[-1.13,.79*y],[1.179,.774*y],[2.16,1.071*y],[3.68,y]],l,22,!0);for(let g=0;g<4;g++)o.tube(M,x,-2.913+g*.415,y+.07,.142,g===2?h:n,22);o.tube(M,x,-3.231,.71*y,.093,i,22),o.tube(M,x,-3.302,.489*y,.084,b,22);for(let g=0;g<6;g++){const A=Z*g/6;o.tube(M+Math.sin(A)*y,x+Math.cos(A)*y,.311,.093,4.31,n,8)}}for(const M of m){const x=[9*M,-2.82,-1.81],y=[14*M,-5.52,-3.51],g=[15.01*M,-10.1,-1.88];o.beam(x,y,.33,l,.33,9),o.beam(y,g,.27,l,.27,9);for(const A of[x,y,g])o.tube(...A,.458,.79,i,12),o.tube(A[0],A[1],A[2]-.44,.366,.13,n,12);o.hose([x,[11*M,-4.37,-2.53],[14.21*M,-5.581,-3.49],[14.81*M,-8.29,-2.87],g],.072,p)}for(const M of m){const x=M<0?.74:.39;for(let g=0;g<10;g++){const A=M*(4.4+3.16*g),C=-2.9+.103*Math.cos(g*3.14);if(!(g===7&&M<0)){f.box(A,x,C,3.052,1.364,.57,ne(l,c(.78,1.06)),[0,.02*M,.011]);for(const D of m){const E=x+.64*D;o.box(A,E,C-.304,3.065,.062,.095,g%4?n:i),o.box(A+1.29*D,x,C-.313,.046,1.392,.068,l),o.box(A+.62*D,E+.107*D,C-.313,.46,.19,.133,h)}if(g%3!==1&&o.hose([[A-1.21,x-.6,C-.34],[A-.92,x-.94,C-.71],[A-.49,x-1.2,C-.49],[A+.13,x-1.51,C+.24]],.062,g%2?n:p,6,7),g%4===2){s.box(A,x+.29,C-.434,1.04,.64,.36,i);for(let D=0;D<6;D++)o.box(A-.4+.16*D,x+.29,C-.626,.039,.48,.09,l)}}}const y=M*(M<0?11.71:8.82);d(y,-.19,-3.29,[0,M*.13,-M*.091],()=>{for(const g of m){const A=1.53*g;o.box(0,A,.262,3.78,.136,.24,n),o.beam([g*1.82,-1.52,.31],[g*1.82,1.52,.31],.16,i);const C=-.474;d(g*.86,0,C,[v,0,0],()=>{f.barrel(0,0,[[-1.5,.19],[-1.361,.443],[-1.2,.614],[-.921,.704],[.948,.704],[1.23,.6],[1.403,.37],[1.47,.21]],g<0?l:n,18,!0);for(const D of m)o.tube(0,0,D*.84,.729,.129,i,18),o.tube(0,0,D*1.556,.24,.236,h,12),o.tube(0,0,D*1.711,.162,.132,p,10)}),o.hose([[g*.86,1.7,C],[g*.86,2.08,C-.1],[g*1.34,2.21,C+.08],[g*2.12,1.98,.17],[g*2.73,1.52,.78]],.089,l,7,8)}})}for(const M of m){for(const[x,y]of[13.9,21.4,31.4,48.2].entries())d(y*M,1.34,1.76,[0,0,0],()=>{const g=c(.061,.416),A=x===2?13024942:l;o.box(0,0,-.076,4.51,.22,.46,i);for(const D of m)o.beam([D*1.95,-1.69,-.22],[D*1.95,.58,.33],.129,n),o.tube(D*1.71,-.48,.613,.076,1.97,h,7,[v,0,0]),o.box(D*1.72,-1.28,.586,.34,.29,.348,A);f.box(-.47,-.48,g,1.77,1.39,.63,A,[.033,-.061,.024]),s.box(.99,-.6,.123,1.04,1.23,.719,i);const C=x===3?.38:.463;s.tube(.86,C,.176,.422,1.41,h,16,[0,v,0]);for(let D=0;D<4;D++){const E=.336+.331*D;o.tube(E,C,.176,.454,.068,D===2?p:n,14,[0,v,0]),o.tube(E,-.77,.486,.107,.27,D===0?b:l,8)}for(let D=0;D<2;D++){const E=.194*D;o.hose([[.331+E,-.77,.61],[.236+E,-1.16,.931],[-.59,-1.29-E,1.04],[-1.27,-1.37-E,.839],[-1.611,-1.62,.366],[-2.12,-1.52,-.229]],.067,D?h:l,6,9),o.hose([[.61+E,.68,.23],[.34,.86+E,.37],[-.57,.628+E,.719],[-1.811,.113,.623],[-2.37,-.633-E,.873],[-2.566,-1.29-E,-.28]],.062,D?p:n,6,9)}M===1&&x===0||x===3||d(-.487,.36,g+.21,[.278,-.169,.049],()=>{o.tube(0,0,0,.138,1.862,h,12,[0,v,0]),f.box(0,.572,.117,1.65,1.061,.087,A);for(const D of m)o.box(D*.671,.572,.04,.087,1.061,.083,n);o.tube(.13,1.084,.084,.062,1.813,p,9,[0,v,0])})});for(let x=0;x<3;x++){const y=[];for(let g=0;g<16;g++)y.push([M*(5+g*2.14),-1.61-x*.148-(g%3===0?0:.29+.18*Math.sin(g*.76)),1.637+.125*Math.sin(g*.71+x)]);o.hose(y,.089,x===2?i:x?l:h,6,36);for(let g=0;g<=5;g++)o.box((5+6.42*g)*M,-1.778,1.68,.177,.616,.271,n)}}const z=[[30,-.38,1.62],[32,-7.21,6.11],[36.7,-15.23,10.18],[31,-19.6,15.6],[27.25,-21.64,17.68],[25.55,-23.33,17.89]];for(let M=1;M<z.length;M++){const x=j(...z[M-1]),y=j(...z[M]),g=y.clone().sub(x),A=g.length();g.normalize();const C=new pe().setFromUnitVectors(j(0,0,1),g);d(...x.toArray(),C,()=>{o.tube(0,0,A*.5,.256,A,h,14),f.barrel(0,0,[[.25,.277],[.48,.359],[A-.45,.361],[A-.24,.278]],l,14);for(const D of[.085,.143,.78,.924])o.tube(0,0,D*A,.37,.071,D>.8?b:n,16);for(const D of[-.35,.35])o.hose([[D,0,.32],[D*1.5,.05,.78],[D*1.27,0,A*.5],[D*1.21,.18,A-.85],[D,.19,A-.25]],.054,i,6,9)}),d(...y.toArray(),[.18,M*.371,.11],()=>{f.tube(0,0,0,.649,.931,l,16);for(const D of m)o.tube(0,0,D*.48,.552,.137,i,16),o.tube(0,0,D*.568,.377,.092,h,16),o.tube(0,0,D*.627,.254,.031,p,12),f.box(.47,.07,.21*D,.634,.643,.393,l);o.hose([[.24,.43,.36],[.36,.75,.51],[-.42,.567,.72],[-.64,.18,.36]],.075,b,6,9)})}o.tube(25.52,-23.88,17.88,.571,.84,h,16,[1.571,0,0]),f.tube(25.52,-24.22,17.88,.482,.48,l,16,[1.571,0,0]);const S=j(.068,-.762,.644).normalize(),T=j(1,0,0).projectOnPlane(S).normalize(),R=new pe().setFromRotationMatrix(new ze().makeBasis(T.clone().cross(S),T,S));d(25,-27,16,R,()=>{const M=j(.128,.128,.128);for(const x of[o,f,r])x.m.scale(M);vl({place:d,film:f,cells:r},o)}),U4(d,u,o,f,s);for(const[M,x]of[[s,e.hull],[o,e.rail],[r,e.cells],[f,e.foil],[u,e.shields??e.hull]])M.mesh(a,x);return a}const J1=13947333,ai=16250346,Vt=3158068,Lt=11119012,ea=14260298;function Aa(t,e){const a=new ae(14),o=new ae(19.4),s=Y0(a,o,t,e);function r(d,c,l,n,i,h=[0,0,0],p=!1,b=1){const m=i*.5,v=b>1?32:b?16:10;s(d,c,l,h,()=>{a.barrel(0,0,[[-m,.47*n],[-m+.19*n,.797*n],[-m+.62*n,n],[m-.64*n,n],[m-.21*n,.806*n],[m,.46*n]],(w,k)=>w===2?p?ea:ai:k%3?Lt:J1,v,!0);for(const w of[-1,1]){const k=w*(m-.56*n);t.barrel(0,0,[[k-.069*n,n*1.012],[k+.069*n,1.012*n]],Vt,v),t.tube(0,0,w*m,n*.472,n*.224,Lt,v),t.tube(0,0,w*(m+.13*n),n*.379,.109*n,Vt,v)}if(b===2){const w=Math.sin(d*4.17+c*13.27+l*3.1),k=.196*w*m,z=(T,R,M)=>t.barrel(0,0,[[T-R,n*1.002],[T-R*.71,n*1.019],[T+R*.73,n*1.019],[T+R,n*1.002]],M,32);z(k,.022*n,Lt),z(k-.042*n,.009*n,Vt);const S=p?12158802:12500408;for(const[T,R]of[-1,1].entries()){const M=R*(m-n*.96);z(M,.04*n,Vt),z(M+R*.063*n,.019*n,S),t.tube(0,0,(m+.193*n)*R,.238*n,.025*n,ea,16),t.tube(0,0,(m+.224*n)*R,.149*n,.051*n,Vt,16)}for(let T=0;T<3;T++){const R=w*.23+T*Z/3-.19;s(0,0,0,[0,0,R],()=>{t.box(-n*.134,n*1.059,0,n*.028,n*.041,2*m-n*1.76,J1);for(const x of[-1,1]){const y=x*.061*n,g=m-.87*n;t.hose([[y,1.048*n,-g],[y,n*1.044,k],[y,n*1.053,g],[y+x*.058*n,1.007*n,m-.331*n],[y*2.51,.681*n,m-.047*n],[y*2.73,.355*n,m+.245*n],[y*1.35,.172*n,m+.213*n]],n*(x<0?.029:.019),x<0?Lt:ea,6,11),t.box(0,n*1.037,x*g,n*.373,.116*n,.135*n,Lt),t.box(.034*n,n*1.101,x*g,n*.179,.06*n,.078*n,Vt)}if(T===2==w<.4)return;const M=k-.39*n;t.box(.16*n,n*1.039,M,n*.363,n*.239,n*.46,Vt),a.box(.181*n,n*1.173,M,n*.342,n*.157,n*.391,S,[.06,.025,.073]);for(let x=0;x<3;x++)t.tube(.106*n+x*.079*n,1.253*n,M,.028*n,.046*n,x===0?ea:Vt,8,[Math.PI*.5,0,0])})}}if(b)for(let w=0;w<4;w++){const k=(w+.41)*Z/4;s(0,0,0,[0,0,k],()=>{t.box(0,.989*n,0,n*.061,n*.106,i-n*1.12,w===1?ea:Lt),t.box(.159*n,1.036*n,0,.067*n,.043*n,i-n*1.206,J1);for(const z of[-1,1])t.box(.132*n,1.006*n,z*m*.59,.226*n,.111*n,.077*n,Vt);w===1&&(t.box(0,n,0,n*.454,n*.22,n*.704,Lt),t.box(0,n*1.124,0,n*.337,n*.047,n*.51,Vt),e.box(0,n*1.171,-.1*n,.207*n,n*.043,.069*n,ne(16767417,1.63)))})}})}function f(d,c,l,n,i,h,p=!1){s(d,c,l,n,()=>{const b=i*.431;t.tube(0,0,0,.019*i,h*1.09,J1,8,[Math.PI/2,0,0]);const m=p?5:8;for(const w of[-1,1]){const k=w*i*.268;for(let z=0;z<m;z++){const S=h*((z+.5)/m-.5);(p?t:o).box(k,S,0,b,h/m-.005*h,i*.008,p?z===2?Lt:ai:z%3?8469787:6634015),t.box(k,S-h/m*.5,0,b+.114*i,.009*i,.015*i,Lt)}for(const z of[-1,1])t.box(k+z*b*.5,0,0,i*.009,h,i*.017,J1)}const v=-.56*h;t.tube(0,v,0,i*.049,i*.16,Lt,8,[Math.PI/2,0,0])})}function u(d,c){a.mesh(d,c.foil||c.rail),o.mesh(d,c.cells||c.hull)}return{vessel:r,array:f,finish:u,place:s,film:a,cells:o}}const Ee=10263700,ue=6843761,ts=1514274,Ve=4343372,bt=2567734,To=12762800,ao=10763802,Fn=ne(8247807,4),wt=ne(16773589,4.6),r1=ne(16744487,5),da=ne(16722437,7.5);function Nf(t,e,{position:a,rotation:o,scale:s=1,seed:r=92,detail:f=1}){const u=new Pe;u.position.set(...a),u.rotation.set(...o,"YXZ"),u.scale.setScalar(s),t.add(u);const d=new ae(66),c=new ae(42),l=new ae,n=new ae,i=Aa(c,l),h=ce(r),p=Y0(d,c,l),b=()=>ne(Ee,h(.57,1.24)),m=()=>ne(ue,h(.35,1.3)),v=(z,S,T,R,M,x,y)=>d.fair([[T-x/2,R/2,S,S+M,.16,z],[T+x/2,R/2,S,S+M,.16,z]],y);function w(z,S,T,R,M){c.box(z,S+R*.14*M,T,6,R*.28,6,ue),c.box(z,S+R*.6*M,T,1.55,R*.797,1.6,Ee);for(let x=2;x<5;x++)c.box(z,S+M*x*R*.134,T,h(3,8),1.33,h(3,9),Ve);l.box(z,S+M*R,T,2.25,2.17,2.22,da)}d.fair([[-1640,16,-16,14],[-1603,57,-30,22],[-1370,88,-36,34],[-981,107,-43,48],[-630,134,-55,59],[-358,153,-68,63],[-76,159,-68,63],[-12,120,-54,50]],bt),d.fair([[-1636,31,-8,22],[-1590,62,-6,36],[-1273,91,-6,49],[-780,128,-6,73],[-394,162,-6,82],[-114,169,-6,74],[-59,127,-14,69]],(z,S)=>S===0||S===4?Ve:Ee),d.fair([[-1580,34,-34,-18],[-1262,79,-52,-16],[-817,124,-76,-16],[-397,149,-92,-16],[-103,156,-85,-16],[-38,114,-56,-19]],ue),d.fair([[-1344,22,-49,-34],[-704,68,-105,-49],[-402,87,-114,-41],[-264,76,-92,-50]],(z,S)=>S===6?Ve:ue);const k=[[-1600,63,33],[-1438,81,41],[-1270,96,51],[-1115,108,55],[-985,119,64],[-841,129,70],[-677,142,80],[-515,155,86],[-375,169,90],[-238,174,84],[-104,172,82]];for(let z=1;z<k.length;z++){const[S,T,R]=k[z-1],[M,x,y]=k[z],g=M-S,A=(S+M)/2,C=(T+x)/2,D=(R+y)/2;d.fair([[S+3,T,-2,R,.25],[M-5,x,-2,y,.25]],(E,U)=>U===0||U===4?ue:z%3?Ee:To,.431,20,1),d.fair([[S+9,T*.96,-R,-22,.33],[M-7,x*.96,-y,-22,.33]],(E,U)=>U===6?ue:z%3?Ee:ue,.514,20,1);for(const E of[-1,1]){p(E*C,0,A,[0,E*Math.atan((x-T)/g),0],()=>{const U=z===8||z===3;for(let L=0;L<4;L++){let V=(L-1.5)*g*.25;if(c.box(3*E,D*.414,V,7,D*.51,g*.25-1.8,U&&L<2?ao:b()),c.box(-.008*C*E,-D*.56-4,V,8,D*.31,g*.25-2.2,b()),c.box(6*E,8,V,6,10,g*.25-3,m()),c.box(7*E,17,V,3.3,4.5,g*.25-2,bt),L%2===0&&(c.box(8*E,19,V,4,3.4,g*.19,Ve),c.box(7*E,D*.41,V,8,10,9,ue)),f)for(let N=0;N<9;N++){let B=V+h(-1,1)*g*.118;c.box(E*h(-5,1),h(-18,-6),B,h(5,17),h(2,9),h(2,12),m()),h()<.53&&l.box(E*9,h(-18,-7),B,1.2,1.2,h(1.3,4.8),h()>.5?wt:r1)}for(let N=0;N<6;N++)h()>.19&&l.box(E*8.6,16.51,V+(N-2.5)*3.8,.66,1.28,h(.9,2.61),h()>.23?wt:Fn);L%2&&l.box(E*8.2,-25,V,1.43,1.38,16,Fn)}for(const L of[-1,1])c.box(-2*E,L*D*.47-4,S-A+4,23,D*.65,7,Ve),c.box(7*E,L*D*.47-4,S-A+4,6,D*.57,3,Ee);if(z%2===1){c.box(6*E,-11,0,19,19,68,Ve),c.box(15.7*E,-11,0,2,14.8,61,ts),l.box(17*E,-4.1,0,1.67,1.23,61,wt),l.box(17*E,-17.6,0,1.67,.97,61,r1);for(let L=-3;L<=3;L++)l.box(E*17,-14,L*7,.72,.79,1.23,wt);for(const L of[-1,1])c.box(16*E,-11,L*31,3,14,2.54,ue)}l.box(E*8,5.2,g*.405,2.43,2.25,3.4,da)});for(let U=0;U<(f?21:6);U++){let L=h(.07,.7)*C*E,V=A+h(-.47,.47)*g;c.box(L,D+h(-1,4),V,h(5,24),h(4,12),h(9,47),b()),c.box(L,-D-h(-2,4),V,h(4,18),h(3,16),h(13,58),m())}for(const U of[-1,1])for(let L=0;L<3;L++)c.box(E*(C*.49+L*6),U*(D+9),A,4,4,g-7,L%2?ue:Ve);z%3===0&&w(E*C*.64,-D+1,A,h(24,58),-1)}}d.fair([[-1186,27,28,68],[-829,54,53,109],[-502,104,43,131],[-304,107,68,134],[-171,74,49,85]],ue);for(let z=0;z<5;z++){const S=183-22*z,T=333-44*z,R=104+z*15;v(-15,R,-421,S,18,T,z%2?ue:Ee);for(const M of[-1,1]){c.box(M*(S/2+1)-15,R+6,-421,4,6,T-16,ts);for(let x=0;x<31;x++)h()<.85&&l.box(M*(S/2+3.15)-15,R+7,-421+(x-15)*((T-24)/31),.84,1.62,h(2,5),wt);for(let x=0;x<8;x++)c.box(M*S*.44-15,R+14,-421+h(-.42,.42)*T,19,h(5,19),h(12,45),m())}}v(-18,174,-414,106,19,81,ue),v(-18,192,-414,128,7,92,To),l.box(-18,190,-372,109,2.56,1.1,wt);for(let z=0;z<16;z++)w(h(-67,30),196,h(-444,-381),h(12,65),1);for(let z=0;z<13;z++)w(h(-31,31),94,-615-z*34,h(23,55),1);for(let z=0;z<12;z++){const S=-701-z*54;c.box(0,59,S,18,53,38,z===5?ao:ue)}d.fair([[-214,159,-81,72],[-123,164,-94,81],[-37,150,-82,79],[-16,125,-66,62]],Ve,.537,24,2),d.fair([[-87,49,17,72],[-37,59,8,79],[-15,42,21,73]],ue,.606,20,2),c.box(0,58,-13.6,79,24,3,ue);for(const z of[-1,1])for(let S=0;S<3;S++)c.hose([[z*(17+S*6),67,-114],[z*(31+S*6),82,-75],[z*(42+S*5),73,-27],[z*(62+S*5),51,-13],[z*(61+S*4),26,-24]],1.92,S===1?To:bt,7,10),c.box(z*(39+S*3),37,-14,4.1,9,4,Ee);for(let z=0;z<13;z++){let S=z*5-30;c.box(S,-57,-12,3.4,17,10,bt),z%3!==0&&l.box(S,-51,-6.8,1.52,1.48,1.6,wt)}for(const z of[-1,1]){for(let S=0;S<31;S++){let T=z*h(5,146);c.box(T,h(-81,-70),-26,h(3,11),h(2,16),h(6,38),m()),S%3===0&&l.box(T,-74,-4,2.63,1.12,1.33,r1)}for(let S=0;S<7;S++){let T=z*(116+6*S);c.beam([T,-76,-104],[T,-23,-25],3.13,S%3===0?To:ue,5,7),c.box(T,-7,-21,3.6,36,7.21,S%4?bt:si(S))}}for(const z of[-1,1]){for(let T=0;T<3;T++){const R=z*(T<2?91:30),M=T===0?37:T===1?-41:-4,x=T===0?37:T===1?32:25;p(R,M,T===2?-11:T===1?9:0,[0,0,0],()=>{c.barrel(0,0,[[-127,x*1.3],[-47,x*1.28],[-28,x*1.18],[-19,x*.99],[6,x],[12,x*.85],[13,x*.704],[-4,x*.597]],(y,g)=>y===1||y===4?Ee:g%4?Ve:si(g),24,!1),ss(n,R,M,T===2?1:T===1?21:12,x*.718,T===2?13:19,!1,T===1?.52:T===0?.76:.31);for(let y=0;y<4;y++){let g=-23+6.2*y;c.barrel(0,0,[[g,x*1.03],[g+1,x*1.064],[g+2.4,x*1.067]],y===0?Ee:y===1?bt:ue,22)}c.barrel(0,0,[[11,x*.709],[14,x*.787],[12,x*.842]],(y,g)=>g%3?Ve:ue,48,!1),c.barrel(0,0,[[11,x*.711],[14.2,x*.736],[15.1,x*.802]],bt,48),c.barrel(0,0,[[5,x*.699],[8.89,x*.713],[9.84,x*.729]],Ee,48);for(let y=0;y<12;y++){const g=Z*(y+.44)/12;p(0,0,0,[0,0,g],()=>{if(c.box(.827*x,0,11.6,3.7,.178*x,5.27,y%3?Ve:ue,[0,-.217,0]),c.box(.821*x,0,14.11,1.93,.121*x,1.32,y%5?ue:Ee),T===2)return;const A=x*1.12;c.box(A,0,-19.88,5.86,7.11,6.87,Ve),c.tube(A,0,-8.31,1.19,19.77,Ee,8),y%2===0&&c.hose([[x*.98,0,4],[x*1.148,0,-7],[A+3.7,.2,-22],[A+7.4,1.1,-42],[A+4.7,6.76,-57]],1.39,y%3?ue:ao,6,8)})}for(let y=0;y<24;y++){const g=y*Z/24;c.box(Math.cos(g)*x,Math.sin(g)*x,-5,3.54,4.1,21,y%3===0?Ee:ue,[0,0,g]),y%2===0&&c.beam([Math.cos(g)*x,Math.sin(g)*x,3],[Math.cos(g)*x*.795,Math.sin(g)*x*.795,13],2.3,Ve,2.61,6)}})}const S=152*z;for(const T of[-1,1]){const R=T===1?46:-48;d.fair([[-718,8,R*.52-7,R*.52+10,0,S*.84],[-525,24,R-19,R+18,0,S*.97],[-418,36,R-32,R+27,0,S],[-238,43,R-36,R+39,0,S*1.036],[-165,45,R-31,R+34,0,S],[-74,34,R-29,R+25,0,S*.963],[-30,23,R-18,R+17,0,S*.934]],(x,y)=>x===3&&y===2?ao:y===0||y===4?ue:x===5?Ve:Ee,.798,20,2);for(let x=0;x<8;x++){const y=-481+x*52.2,g=35+11*Math.sin(.14+.445*x),A=(152+4*Math.sin(x*.46))*z;c.barrel(A,R,[[y,g*.95,g*.763],[y+4,g*1.016,g*.851],[y+8,g*1.016,g*.851],[y+10,g*.941,g*.755]],x===4?ao:x%3?Ve:To,16),c.box(z*(g+149),R+T*3,y+4,7,18,7,x%2?bt:ue),x%2&&l.box(z*(g+153),R+T*3,y+4,1.8,1.7,3.17,wt)}for(let x=0;x<3;x++){const y=T*(x*3+9);c.hose([[z*137,R,-567],[z*186,R+y,-416],[z*198,R+y,-254],[z*188,R+y,-112],[z*152,R+y,-45]],1.37,x===2?ao:Ee,6,13)}c.barrel(142*z,R,[[-75,19],[-32,20],[-19,18],[-9,16],[-7,13]],Ve,18,!0),c.tube(142*z,R,-6,12.3,3,ts,18),c.barrel(142*z,R,[[-5.1,8.34],[-1.4,9.22],[-.78,8.78],[-.86,6.51],[-4.3,6.3]],ue,24),l.tube(142*z,R,-3.64,5.64,1.29,ne(16762524,2.04),24);for(let x=-2;x<=2;x++)c.box(142*z,R+x*2.127,-1.17,13,.781,1.79,Ve,[.434,0,0]);const M=[[158,-499],[183,-408],[193,-310],[199,-236],[190,-165],[176,-98],[162,-47]];for(let x=1;x<M.length;x++){const[y,g]=M[x],[A,C]=M[x-1],D=R+T*23.7;for(let E=0;E<2;E++)c.beam([(A+E*2.37)*z,D+E*T*2.9,C],[(y+E*2.37)*z,D+E*T*2.9,g],E?.89:1.48,E?To:ue);c.beam([(y-13)*z,D-3*T,g],[(y+4)*z,D+3*T,g],3.76,ue),c.box((y+2.9)*z,D,g,4.97,8.37,6.84,x%2?bt:ue);for(let E=0;E<3;E++)c.box((y+5.7)*z,D-2.14+2.14*E,g,1.3,.78,5.9,Ee)}}for(let T=0;T<9;T++){const R=-497+T*46;c.box(161*z,0,R,38,17,41,bt),c.beam([174*z,-36,R-16],[202*z,28,R+11],6,ue,7),c.beam([181*z,31,R-18],[202*z,-26,R+12],3,Ee,4),T%2===0&&l.box(181*z,0,R,3,1.87,23,r1);for(let M=0;M<4;M++)c.box(183*z,-6+M*3,R-13,4,1.3,7,ue)}i.vessel(184*z,0,-217,10.33,246,[0,0,0],!0,2),i.vessel(169*z,0,-67,13.29,98,[0,0,0],!1,2);for(let T=0;T<5;T++){const R=-1186+T*152,M=z*(106+T*10.7);i.vessel(M,33+T*5,R,10+T*1.27,114,[0,z*.105,0],T===2,T%2),i.vessel(M-z*14,-48-T*6,R+18,10,121,[0,z*.1,0],!1,0)}}if(f){const z=Gt(512,192,(S,T,R)=>{S.font="bold 153px Helvetica Neue, Arial",S.fillStyle="white",S.fillText("A  61",4,151);for(let M=0;M<3;M++)S.fillRect(T-112+M*24,44,14,108);S.clearRect(0,94,512,4)});pi(u,e,[0,58,-11.96],[73,0,0],[0,26,0],z,To)}return n.mesh(u,e.arc||e.lights,!1),i.finish(u,e),d.mesh(u,e.hull),c.mesh(u,e.rail),l.mesh(u,e.lights,!1),u}function si(t){return t%3===0?2435376:5789528}function Bf(t,e,a,o,s=1,r=65){const f=new Pe;t.add(f),f.position.set(...a),f.rotation.set(...o,"YXZ"),f.scale.setScalar(s);const u=new ae(76),d=new ae(48),c=new ae,l=new ae,n=ce(r),i=Aa(d,c),h=Y0(u,d,c,i.film,i.cells),p=()=>ne(ue,n(.46,1.32));u.fair([[-487,37,-24,11],[-342,53,-55,51],[-122,72,-66,57],[222,106,-81,75],[477,89,-54,49],[535,62,-34,27]],Ve),u.fair([[-341,37,-55,-33],[-92,43,-81,-41],[56,52,-111,-49],[169,58,-121,-68],[319,79,-70,-45]],ue),u.fair([[-521,20,3,36],[-131,55,24,63],[140,73,45,93],[334,65,36,88],[471,52,39,55]],Ee);for(const b of[-1,1]){u.fair([[-737,11,-6,7,.23,24*b],[-675,23,-19,22,.3,34*b],[-448,33,-43,41,.47,39*b],[-287,43,-47,51,.39,56*b],[-182,36,-23,16,.2,58*b]],(v,w)=>w%2?Ee:ue);for(let v=0;v<7;v++){let w=-666+v*45,k=b*(57+v*4);d.box(k,0,w,6,16,42,Ve);for(let z=0;z<14;z++)n()<.56&&c.box(k+b*4,n(-5,4),w+3*z-20,1.8,1.8,n(1,3),n()<.6?r1:wt);d.box(k-b*3,14,w,7,8,43,v===3?ao:ue)}d.tube(b*28,-1,-750,1.42,137,Ee,8),d.tube(b*41,-4,-711,3.16,96,bt,8);const m=[[-378,69,32],[-281,91,43],[-232,98,55],[-79,113,67],[94,146,77],[164,161,82],[304,165,87],[379,141,72],[458,113,51]];for(let v=1;v<m.length;v++){const[w,k,z]=m[v-1],[S,T,R]=m[v],M=(w+S)/2,x=(k+T)/2,y=(z+R)/2,g=S-w;for(const A of[-1,1])u.fair([[w+2,k*.323,A<0?-z:8,A<0?-8:z,.27,k*.677*b],[S-2,T*.323,A<0?-R:10,A<0?-8:R,.28,T*.677*b]],(C,D)=>D===0||D===4?Ve:v===2?ao:D%2?Ee:ue,.708,16,1);h(b*x,0,M,[0,b*Math.atan((T-k)/g),0],()=>{d.box(-6*b,0,0,15,22,g+5,ts),d.box(1*b,-9,0,4,4,g,ue);for(let A=0;A<Math.floor(g/3);A++)n()<.65&&c.box(2*b,n(-4,5),A*3-g/2,1.6,1.94,n(1.2,3.1),n()<.35?r1:wt);for(let A=0;A<13;A++){let C=n(-39,-12)*b,D=n(.84,1.06)*y,E=n(-.46,.46)*g;d.box(C,D,E,n(4,14),n(6,19),n(6,32),p()),d.box(C,-D,E,n(4,16),n(2,13),n(6,32),p())}for(let A=0;A<4;A++){let C=(A-1.5)*g*.25;d.box(2*b,y*.39,C,9,n(9,25),g*.237,p()),d.box(2*b,-y*.42,C,8,n(7,15),g*.228,p()),n()<.42&&c.box(6.6*b,.38*y,C,1.4,2,g*.19,Fn)}v%2&&c.box(5*b,-22,0,4.5,3.1,4.1,da)})}h(b*117,-4,348,[0,0,0],()=>{u.fair([[-253,18,-10,24],[-164,44,-35,48],[-87,52,-51,61],[102,53,-44,47],[168,36,-41,32]],(v,w)=>v===1?Ee:w%2?ue:Ve);for(let v=0;v<6;v++){const w=-102+v*41,k=3+Math.sin(v*.48)*3;d.barrel(0,k,[[w-19,49,45],[w-14,56,51],[w+13,56,51],[w+17,49,45]],v===2?ao:v%4?Ee:To,18)}d.barrel(0,0,[[130,44],[179,43],[196,51],[226,48],[231,38],[226,33],[182,31]],Ve,24),ss(l,b*117,-4,578,36,36,!1,.82),i.vessel(b*44,30,-10,13,213,[0,0,0],!1),i.vessel(b*44,-23,-31,15,177,[0,0,0],!0);for(let v=0;v<14;v++)d.tube(39*Math.cos(v*.449),39*Math.sin(v*.449),151,6.2,96,p(),8)});for(let v=0;v<21;v++){const w=b*n(7,68),k=n(-323,397),z=n(56,88);d.box(w,z,k,n(4,19),n(7,26),n(10,54),p()),d.box(w,-z,k,n(2,15),n(6,17),n(7,38),p())}for(const v of[103,205,290,370,403,-120]){const w=n(49,97);d.box(36*b,-82-w*.48,v,2.8,w,3.2,Ve),c.box(36*b,-82-w,v,2.8,2.9,3.1,da)}u.tube(b*35,3,493,37,98,Ve,12),ss(l,b*35,3,565,31,20,!1,.4)}for(let b=0;b<7;b++){const m=169+b*11,v=359-b*46,w=96+b*12,k=72-b*7.5;u.fair([[m-v*.63,k*.37,w-11,w+2],[m-v*.4,k,w-12,w+8],[m+v*.41,k,w-11,w+8],[m+v*.52,k*.45,w-10,w+3]],b%2?Ve:Ee,.512,12,1);for(const z of[-1,1])for(let S=0;S<v/6;S++)n()<.52&&c.box(z*(73-b*7.5),97+b*12,m-v/2+S*6,1.31,1.84,n(1.8,4),b%3===0?r1:wt)}u.box(0,182,234,108,14,70,ue),u.box(0,195,236,120,11,63,Ee);for(let b=0;b<23;b++){let m=n(-36,36),v=n(15,91),w=n(214,267);d.box(m,199+v*.5,w,n(1.1,4.79),v,n(1,6),ue),b%5===0&&c.box(m,199+v,w,3,3,3,da)}for(const b of[-1,1]){u.fair([[-564,7,-34,-24,0,b*21],[-295,18,-72,-31,0,b*69],[-83,26,-97,-50,0,b*85],[91,19,-110,-46,0,b*96],[254,11,-82,-61,0,b*102]],Ee,.74,16);for(let m=0;m<5;m++){const v=-198+83*m;i.vessel(b*(72+m*7),52+m*10,v,10.41,77,[0,b*.061,0],m===1,0),d.beam([b*67,69,v],[b*(87+m*8),70+m*9,v],6.3,ue)}d.hose([[b*81,-75,76],[b*131,-104,204],[b*154,-78,328],[b*141,-53,386]],4.17,ue,7,16)}return l.mesh(f,e.arc||e.lights,!1),i.finish(f,e),u.mesh(f,e.hull),d.mesh(f,e.rail),c.mesh(f,e.lights,!1),f}function $f(t){const e=new Pe,a=new ae(69),o=new ae,s=ce(3491),r=2303275,f=4343627,u=8882310,d=12368041,c=9913643,l=ne(16723205,2.8),n=ne(10608895,4.7),i=ne(16761972,4),h=Aa(a,o);for(const p of[-1,1]){a.box(p*112,0,0,57,133,2231,f);for(const b of[-1,1])a.box(p*156,b*58,0,13,13,2241,u),a.box(p*77,b*58,0,13,13,2241,u);for(let b=0;b<23;b++){const m=b*96-1056;a.box(p*116,0,m,113,159,35,b%3===0?c:f),a.box(p*160,0,m,33,61,65,r),o.box(p*177,0,m,3.4,5,46,b%5?n:i),a.beam([p*157,-58,m],[p*157,58,m+79],9,f,12);for(let v=0;v<8;v++)a.box(s(59,166)*p,80,s(-41,42)+m,s(5,22),s(6,49),s(22,46),b%4?u:f);if(b%3===0){const v=176+59*Math.sin(b*1.4+p),w=-68-v*.5,k=[0,9,18].includes(b)?2:b===6||b===15?1:3;a.beam([p*128,-39,m],[p*143,-57-v,m],11,f,18),a.beam([p*121,-63,m-71],[p*144,w-31,m],8,u);for(let z=0;z<k;z++){const S=p*(122+z*43),T=v-21*z;h.vessel(S,w+8*z,m,21.5,T,[Math.PI*.5,0,0],b%4===0&&z===0,0),a.tube(S,w+8*z-T/2-4,m,9,9,u,10,[Math.PI*.5,0,0]),z===0&&o.box(S,w-T/2-9,m,4.1,2.7,3.6,l),a.box(S,w+39,m,45,9,42,f),a.box(S,w-34,m,45,5.5,43,b===0?c:u)}if(b===0||b===9||b===18){const z=b===9?-1:1;h.array(p*146,-v-267,m+51*z,[.15,p*.471,3.22],187,309,b===9),a.beam([p*142,-v-27,m],[p*146,-v-108,m+51*z],10,d)}}(b===3||b===15||b===21)&&(h.vessel(197*p,47,m,29,212,[0,0,0],!1,1),a.beam([161*p,22,m],[202*p,48,m],12,u),a.hose([[165*p,51,m+46],[219*p,98,m+29],[236*p,61,m-46],[182*p,19,m-135]],4.61,f,6,11))}for(let b=0;b<4;b++){const m=-876+b*579;a.box(p*104,249,m,66,463,85,f),h.vessel(104*p,328,m-69,37,266,[1.571,0,0],b===1,0),h.vessel(p*151,150,m+43,23.4,174,[1.57,0,0],!1,0);for(const v of[-1,1]){const w=b%2===0?1:-1;(p===w||v>0)&&h.array(p*(321+v*89),344,m+49,[.87,.245*p,.175*p],142,185,b%2===0),a.beam([p*105,399,m],[p*218,266,m+v*17],8,f,11)}for(let v=0;v<11;v++)a.box(p*96,99+34*v,m,91,22,103,v%3?u:f),o.box(p*143,106+34*v,m,3,3,67,v%3?i:l);for(let v=0;v<8;v++){const w=s(34,177),k=p*s(83,142),z=m+s(-32,32);a.box(k,470+w/2,z,s(2,8),w,4,f),v%3===0&&o.box(k,470+w,z,4,4,4,l)}a.beam([p*139,88,m],[p*414,281,m],33,f),a.box(p*312,264,m,342,26,69,u);for(let v=0;v<5;v++){const w=p*(174+v*69);a.box(w,254,m,58,48,63,v%3?f:c),v%3&&o.box(w,226,m,25,3,18,v%2?i:n);for(const k of[-1,1])a.beam([p*129,436,m+k*21],[w,277,m+k*23],3,u)}}}a.box(0,0,0,179,89,2204,r);for(let p=0;p<4;p++){let b=p*554-864;a.box(0,212,b,89,77,245,f);for(let m=0;m<14;m++){const v=m*Z/14;a.tube(Math.sin(v)*62,219+Math.cos(v)*62,b,14,312,ne(d,s(.3,1)),8)}}return h.finish(e,t),a.mesh(e,t.hull),o.mesh(e,t.lights,!1),e}function Of(t,e,a,o){const s=$f(e);function r(f,u,d,c=1){const l=f.clone();return l.position.set(...u),l.rotation.set(...d,"YXZ"),l.scale.setScalar(c),t.add(l),l}r(s,[5960,1574,-5340],[.156,-.267,-.39]),r(a,[5677,1817,-5437],[.156,-.267,-.39],.62),r(a,[574,2509,-6961],[-.082,-1.45,-.14],.89),r(s,[788,683,1900],[-.034,.906,.242],.84),r(o,[-366,814,2553],[-.055,-2.285,.219],.73),r(a,[-2552,-572,269],[.045,.47,-.224],.93),r(s,[-2301,-1160,-974],[-.031,.219,-.42],.74)}const Ot=1579809,Le=3158841,ge=7369589,r0=10328977,Co=13222830,ve=5001559,H0=12876578,io=9978408,Kt=ne(16724228,6),Wt=ne(16766617,5),va=ne(9887487,6),f1=ne(16743195,4);function Wf(t,e){const a=new Pe;a.position.set(-1024,69,-1256),a.rotation.set(.08,-.12,-.13,"YXZ"),t.add(a);const o=new ae(51),s=new ae(28),r=new ae,f=Y0(o,s,r),u=ce(443),d=ce(217);for(const c of[-223,302]){o.box(0,c,-74,158,92,2466,Le);for(let l=0;l<39;l++){const n=1023-l*60;o.box(64,c,n,67,105,56,l%5?ge:io);for(let i=0;i<3;i++)s.box(93,c-32+i*26,n,23,9,47,ve);r.box(106,c,n,2.85,3.3,39,l%4?Wt:Kt)}}for(let c=0;c<6;c++){const l=804-c*381;f(0,0,l,[0,0,0],()=>{o.box(0,76,0,114,881,173,ve);for(let n=0;n<42;n++){const i=d(-241,465);s.box(d(41,62),i,d(-64,67),d(5,31),d(13,68),d(6,64),ne(ve,d(.46,1.37)))}for(let n=0;n<6;n++)s.box(62,44,63-n*24,9,746,9,n%4?ge:H0),s.box(-32+n*13,44,87,8,708,10,ve);for(let n=0;n<11;n++){const i=61*n-261;s.box(30,i,0,94,22,190,Le),s.box(15,i,94,57,9,9,ge);for(let h=0;h<7;h++)r.box(h*7-2,i,99,3,1.36,2,h%3?Wt:va);r.box(77,i,0,3.5,2.76,61,n%4?Wt:f1)}for(const n of[-1,1]){const i=n===-1?-278:498,h=u(409,631);for(const p of[-1,1]){const b=h+(p<0?-18:0);s.box(b/2,i-38,p*39,b,15,15,ge),s.box(b/2,i+38,p*39,b,14,14,r0);for(let m=0;m<12;m++){const v=m*b/12,w=v+b/12,k=m%2?1:-1;s.beam([v,i+36*k,p*39],[w,i-36*k,p*39],4.2,ve),m%2===0&&s.box(w,i,p*39,6,73,6,ge)}s.beam([20,i-n*146,p*36],[240,i,p*36],26,ve,37)}o.box(h*.48,i,0,h,32,49,Le);for(let p=0;p<13;p++){const b=(p+.5)*h/13;s.box(b,i+n*32,0,h/13-1.71,27,88,p%5===2?H0:ve),r.box(b,i-n*46,0,9,3.4,44,p%5===3?f1:va),s.box(b,i-n*44,0,29,5,83,ge)}f(h,i,0,[0,0,0],()=>{o.hull([[-59,18,-28,28,.33,-7],[-44,38,-52,53,.293,-9],[42,38,-52,53,.28,-9],[57,26,-41,44,.33,-7]],(b,m)=>m===-1?ve:m===2||m===6?Le:b%2?io:ge);const p=45+c%3*16;s.box(3,-n*p,0,31,75,63,Le);for(let b=0;b<6;b++)s.box(9,-n*(p+27),b*10-25,29,9,8,ge),s.box(19,-n*p,b*9-24,4,42,4,b%3?ve:H0);s.box(9,-n*(p+39),0,37,14,74,ve);for(const b of[-1,1]){r.box(23,-n*(p+43),b*36,4.3,4,4,Kt);for(let m=0;m<3;m++)s.box(-19+m*13,n*3,b*54,9,68,12,m%2?ge:Le),s.box(-19+m*13,n*12,b*61,7,18,3,ve),r.box(-19+m*13,n*16,b*62.5,4,.98,2,Wt);s.box(-12,-n*28,60*b,47,12,9,ge),s.box(-12,-n*28,65*b,45,8,3,Ot);for(let m=0;m<12;m++)(m+c)%5&&r.box(m*3.29-30,-28*n,67*b,2.43,1.55,1.5,m%4?Wt:f1);for(let m=0;m<3;m++)s.box(27,n*(16*m-14),b*28,13,9,18,Le),s.box(34,n*(16*m-14),b*28,4,5,13,ge)}s.box(29,0,0,5,56,37,Ot);for(let b=0;b<9;b++)s.box(32,-24+b*6,0,6,3,36,ve,[0,0,.35]);s.box(-27,n*56,0,28,17,48,ge),s.box(-28,n*70,0,8,31,25,ve),s.box(-29,n*84,3,2,53,2,r0),r.box(-29,n*111,3,2.82,3,2.51,Kt)});for(let p=0;p<4;p++){const b=u(36,198),m=u(329,552);s.beam([0,i+n*u(127,182),p*17-24],[b+m*.34,i,p*17-24],2.2,ve)}}})}return o.mesh(a,e.hull),s.mesh(a,e.rail),r.mesh(a,e.lights,!1),a}function Hf(t,e){const a=new Pe;a.position.set(-376,-32,-429),a.rotation.set(.09,.326,.193,"YXZ"),t.add(a);const o=new ae(27),s=new ae(24),r=new ae,f=ce(174),u=Y0(o,s,r),d=Aa(s,r);o.box(0,0,0,89,692,89,Ot);for(let l=0;l<9;l++){const n=-287+l*68;o.box(-17,n,5,92,65,99,l%3===2?ve:ge),o.box(36,n,-24,33,58,82,l===3||l===6?H0:ve),o.box(24,n,42,26,63,37,l%4?Le:io);for(let i=0;i<7;i++)s.box(30,n+4*i-15,60,12,1.8,6,ge),i===2&&r.box(32,n+4*i-15,63.31,5,.81,1,Wt);for(let i=0;i<19;i++)s.box(46+f(-2,7),n+f(-27,27),f(-58,39),f(4,17),f(3,11),f(4,26),ne(ve,f(.43,1.66)));s.box(61,n-9,-27,8,48,56,Ot);for(let i=0;i<11;i++)s.box(66,n-26+i*3.8,-27,5,2.45,54,ge,[0,0,.39]);s.box(57,n+22,-12,23,11,83,l%3===0?H0:ve),s.box(68.6,n+22,-15,.71,5,62,Ot);for(let i=0;i<13;i++)f()>.17&&r.box(69,n+22,-43+i*4.46,.94,1.53,f(.82,3.83),i%6?Wt:f1);for(const i of[43,50,55]){s.tube(i,n,34-(i-43)*.63,2.11,70,i===43?H0:ge,9,[Math.PI/2,0,0]);for(const h of[-1,1])s.tube(i,n+29*h,34-(i-43)*.63,2.8,3,Ot,8,[Math.PI/2,0,0])}for(let i=0;i<12;i++){const h=f(-41,3),p=f(3,19);s.box(h,n+f(-30,30),f(53,57),p,f(5,21),5,f()>.5?ve:ge)}s.box(16,n-31,58,96,5.1,7.4,Le),s.box(44,n-31,60,26,3.2,8,Ot),r.box(44,n-31,64.21,18,1.43,.92,va),r.box(66,n-30,27,2.1,2,2,Kt)}o.box(24,-14,63,58,101,9.8,ve),o.box(26,-15,68,50,91,2.2,Le),o.box(47,-15,69,4,91,1.4,H0);for(let l=0;l<9;l++)s.box(47,-54+9*l,70,4.4,1.6,.36,Ot,[0,0,.47]);const c=Gt(512,768,l=>{l.fillStyle="white",l.font="bold 67px Arial",l.fillText("D O C K",21,103),l.font="900 422px Helvetica Neue, Arial",l.fillText("03",0,487,482),l.clearRect(2,307,490,12),l.fillRect(17,531,437,9),l.font="bold 32px monospace",l.fillText("M E R I D I A N",23,595);for(let n=0;n<12;n++)l.fillRect(20+n*18,672,8,38);for(let n=0;n<2200;n++)l.clearRect(f(0,512),f(0,768),f(.5,6),f(1,7))});pi(a,e,[21,-14,69.43],[43,0,0],[0,68,0],c,Co);for(const l of[-6,18]){for(const n of[74,87])s.box(n,0,l,2.5,627,3,ve);for(let n=-12;n<12;n++)s.beam([75,n*25,l],[88,n*25+26,l],1.66,r0),s.box(81,n*25,l,16,2.1,3,Le),n%3===2&&r.box(88,n*25,l,1.4,1.52,1.27,Kt)}for(const l of[-159,147,255,-307])u(66,l,0,[0,0,-.11],()=>{o.box(24,0,0,51,41,79,ve),o.box(39,0,0,34,34,82,Le);for(let n=0;n<7;n++)s.box(40,n*4-12,41,22,2.1,3,ge);s.box(55,0,0,10,45,74,H0);for(let n=0;n<7;n++)s.box(60,n*5-15,0,3,3,70,Le);for(const n of[-1,1])r.box(59,n*19,36,3.6,3,3.56,Kt)});u(126,250,44,[.42,.404,0],()=>{o.box(0,0,-2,24,34,6,Le);for(let l=0;l<5;l++)for(let n=0;n<3;n++)s.tube(7*(n-1),6*(l-2),2,3,4,ge,8),r.tube(7*(n-1),6*(l-2),4.3,2.31,.7,ne(12507903,18),12)});for(let l=0;l<6;l++){let n=f(54,76),i=f(13,36),h=f(42,97),p=f(127,223);for(let b=0;b<16;b++){const m=v=>[n+Math.sin(Math.PI*v/16)*h,p-v*19,i-4*Math.sin(v*.28)];s.beam(m(b),m(b+1),f(.41,1.05),Le)}}for(const[l,n]of[-244,-165,-91,40,109,187,276].entries()){const i=l%2?42:72;for(const b of[-1,1])s.box(i,n+b*14,84,28.7,1.28,21,ve),s.beam([i-8,n+b*14,96],[i+7,n+b*14,97],.82,r0);s.beam([28,n-26,52],[i,n-19,87],3.7,ge),s.beam([32,n+23,55],[i,n+26,83],3.5,ve);const h=[54,60,52,56,58,51,60][l];d.vessel(i,n,84,12.7,h,[1.571,0,0],l===2||l===5,2);const p=n+h*.5+6.54;s.box(i+4.3,p,78.7,36,1.24,21,Le);for(let b=0;b<9;b++)s.box(i-11.7+b*3.98,p-.71,84.2,.61,1.23,17,ge),b%2===0&&s.tube(i-11.7+b*3.98,p+2.6,90.8,.208,4.82,b===0?H0:Co,6,[1.571,0,0]);for(const b of[2.4,4.76])s.tube(i+4.3,p+b,90.8,.191,32.41,r0,6,[0,1.571,0]);s.hose([[i-18,p-9,74],[i-16,p-5,96],[i-11,p-.32,99.4],[i-4,p+1,93],[i+3,p+2,83]],.534,l%2?H0:io,6,10),l%3!==1&&(s.box(i+7.31,p+2.93,83.2,8.54,5.21,7.13,r0),s.box(i+6.97,p+3.45,86.9,6.81,2.2,.92,Le),s.box(i+11.31,p+6.4,83.4,1.27,4.51,1.07,ge),r.box(i+11.31,p+8.81,83.4,.921,.511,.92,l===0?Wt:Kt)),l%2===0&&d.vessel(i+14,n-8,88,7.7,34,[1.571,0,0],!1,0);for(let b=0;b<3;b++)s.hose([[i-9,n-24,87],[i+11,n-35,101+b*2],[i+24,n-23,87+b],[i+31,n+1,44+b],[53,n+8,26+b]],.68+b*.16,b===1?H0:Le,6,10)}for(let l=0;l<3;l++)d.vessel(112,140+l*12,46,5,41,[0,1.571,0],l===1,0),d.vessel(108,-166+l*11,43,4.5,46,[0,1.571,0],!1,0);return Ff(d,s,r),d.finish(a,e),o.mesh(a,e.hull),s.mesh(a,e.rail),r.mesh(a,e.lights,!1),a}function Kf(t,e){const a=new Pe;t.add(a),a.position.set(1640,562,-2610),a.rotation.set(-.21,.072,-.227,"YXZ");const o=new ae(62),s=new ae(41),r=new ae,f=Aa(s,r),u=Y0(o,s,r,f.film,f.cells),d=ce(9127),c=56,l=603,n=Z/c;for(let i=0;i<c;i++)u(0,0,0,[0,0,i*n],()=>{const h=i%7===0;for(const m of[-1,1]){o.box(0,l,m*42,69.2,44,42,ve),o.box(0,l+13,m*52,68.69,13,36,i%3===0?io:ge),s.box(0,l+21,m*65,69,6,14,r0),s.box(0,l-16,m*63,66.2,6,9,Le),s.box(0,l-22,m*40,65.4,14,42,i%7===2?H0:ge),s.box(0,l-30,m*34,66,7,11,Ot),i%4!==0&&r.box(0,l-34,m*37,i%5===0?18:39,1.22,2.64,i%7?ne(13033196,3.3):f1);for(let v=0;v<11;v++)d()<.72&&r.box(v*5.66-28,l-16.6,68.1*m,d(2,4.8),1.67,2,d()<.53?Wt:va)}for(let m=0;m<4;m++)s.beam([-34+m*17,l-6,-32],[-17+m*17,l+5,32],3,ge),s.box(m*17-24,l+19,0,3,5,68,Le);for(let m=0;m<11;m++){const v=d(-32,32),w=d(-68,68),k=d(6,35);s.box(v,l+18+k*.5,w,d(3,18),k,d(12,49),d()>.42?ve:ge),m%4===0&&(s.box(v,l+19+k,w,3.6,27,4,Le),r.box(v,l+34+k,w,2.41,2.46,2.5,Kt))}for(let m=0;m<4;m++){const v=d(-28,28);s.box(v,l+1,65,d(3,17),d(12,32),d(8,17),d()>.14?ve:r0)}const p=Math.floor(i/7),b=i%7;if(!h&&b!==[5,2,3,5,0,4,2,4][p]&&!(p===4&&b>3)){const m=p===1||p===6?97:86,v=b===1||b===6?58:64.1,w=b===1||b===6?19:32,k=[14012861,12040889,8619908,12830659,9475222][(p+b)%5];if(o.hull([[63,v*.494,l-w,l+42,.102],[m-9,v*.5,l-w+2,l+36,.146],[m,v*.469,l-w+7,l+32,.16]],k),s.box(0,l+10,m+.6,v*.98,4.8,2.7,ve),s.box(0,l+26,m+1,v*.92,6,2.26,b===3?H0:14606293),b===4||b===2){s.box(-6,l-4,m+1,31,14,3.01,Le);for(let z=0;z<4;z++)s.box(-18+z*8.3,l-4,m+3.72,4.69,11,2.7,r0)}s.beam([-25,l+50,35],[-26,l+29,m],4.2,Co),s.beam([25,l+50,35],[26,l+29,m],4.2,Co)}if(h){o.box(0,l+8,0,57,116,162,ve),o.box(0,l-12,0,48,89,182,ge),o.box(0,l+17,83,37,104,25,io);for(let v=0;v<8;v++)s.box(0,l+v*8,96,42,3,5,Le);for(const v of[-1,1])s.beam([v*9,73,0],[v*15,l-38,0],10,ve,20),s.beam([v*8,101,107],[v*15,l-39,32],2.43,r0),s.beam([v*8,99,-115],[v*15,l-39,-36],3.18,ge),s.box(v*17,l/2,0,5,452,8,Co);for(let v=0;v<16;v++)s.beam([v%2?12:-12,105+v*28,0],[v%2?-12:12,133+v*28,0],3,ge),v%3===2&&r.box(0,105+v*28,10,4,4,4,f1);f.place(0,l,0,[0,0,0],()=>{if(i===7||i===35||i===42||i===0){const v=i===0||i===35,w=v?236:341,k=v?97:123,z=v?126:44,S=v?117:134,T=v?-.237:.073,R=v?-.711:.27;for(const M of[-1,1]){s.beam([0,0,z*.43],[M*201,S,z],8.4,r0,7),s.beam([0,S-6,z-44],[M*218,S,z],6.24,ge),s.beam([0,S,z],[M*218,S,z],10,Co);const x=M*(v?145:179),y=w*.54,g=[x+Math.sin(R)*Math.sin(T)*y,S+Math.cos(T)*y,z+Math.cos(R)*Math.sin(T)*y];f.array(...g,[T,R+M*.05,0],k,w,v),s.tube(x,S,z,12,27,Le,10,[0,Math.PI/2,0]),s.tube(x+M*9,S,z,13,5,r0,10,[0,Math.PI/2,0])}}f.vessel(0,69,44,19,99,[1.57,0,0],i%3===0,1),f.vessel(9,21,101,14,71,[1.57,0,0],!1,0);for(const v of[-1,1])s.beam([0,96,-12],[v*86,108,-2],6.4,r0,5),s.beam([0,46,0],[v*72,106,0],2.8,ge),f.array(v*71,173,-4,[.49,v*.551,.01],46,115,i%3===0)});const m=i%14===0?1:-1;for(const[v,w]of[185,327,467].entries()){const k=m*(w*.105-5),z=[111,151,90][v];s.tube(0,w,k,18,z,v===1?9869713:12631732,12,[1.471*m,0,0]);for(const S of[-1,1])s.tube(0,w+S*z*.42,k+S*z*.042*m,19,4.4,ve,12,[1.471*m,0,0]);s.box(0,w,k+19*m,7,z*.66,8,v===1?io:r0,[.099*m,0,0])}s.box(0,l+87,0,31,99,82,r0),s.box(0,l+137,0,14,122,31,ve),s.box(0,l+188,0,3,156,4,r0),r.box(0,l+268,0,4,5,5,Kt)}else i%2===0&&(s.box(0,l,0,16,63,149,ve),r.box(0,l-22,76,4,3,6,f1))});o.barrel(0,0,[[-373,54],[-332,87],[-161,58],[-137,91],[-76,120],[82,117],[145,91],[173,61],[212,59],[249,31]],(i,h)=>i===2||i===7?io:h%3?ve:ge,36,!0);for(let i=0;i<32;i++)u(0,0,0,[0,0,Z*i/32],()=>{s.box(0,118,0,16,12,130,i%5===0?io:ve),s.box(0,77,135,8,12,61,ge),s.box(0,59,182,8,12,81,Ot),r.box(0,94,139,i%4===0?4:9,1.7,5,Wt),r.box(0,124,24,8,2.2,23,va)});o.barrel(0,0,[[212,46],[225,62],[237,62],[246,47]],ge,32,!0),s.tube(0,0,278,16,100,ve,16),s.tube(0,0,351,4,127,r0,12),r.tube(0,0,416,4.32,7,Kt,12);for(let i=0;i<12;i++)f.place(0,0,0,[0,0,i*Z/12],()=>{f.vessel(0,117,27,14,125,[0,0,0],i===1||i===4,0),f.vessel(0,72,172,10,66,[0,0,0],!1,0)});for(const[i,h]of[[.53,3],[1.89,2],[3.35,3],[5.73,1]])u(0,0,0,[0,0,i],()=>{for(let p=0;p<h;p++){const b=(p-.5*(h-1))*38;s.box(b,121,43,34,29,146,r0),s.box(b,122,126,33,31,54,p===0?Co:ge),s.box(b,138,42,35,8,164,12238005),s.box(b,128,152,23,21,7,Le),s.tube(b,128,159,8,13,r0,9),s.beam([b,81,197],[b,136,98],4,Co)}});return f.finish(a,e),o.mesh(a,e.hull),s.mesh(a,e.rail),r.mesh(a,e.lights,!1),a}function Qf(t,e){return{dock:Wf(t,e),tower:Hf(t,e),wheel:Kf(t,e)}}function Gf(t){const e=new Pe,{dock:a,tower:o,wheel:s}=Qf(e,t),r=Nf(e,t,{position:[-479,194,-850],rotation:[-.011,-.231,-.099]}),f=Bf(e,t,[1845,-639,-2710],[.201,1.13,-.083],1.04);Of(e,t,f,r);const u=_f(e,t);return e.updateMatrixWorld(!0),e.traverse(d=>{d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1}),{station:e,dock:a,tower:o,wheel:s,docked:r,patrol:f,lab:u}}const Wa=[[.016,1.846,-.011,.985,-4.143,21,4.355],[-.078,-1.81,.047,1.297,-3.515,21,1.9],[-1.201,3.141592653589793,0,1.153,-3.82,22,6.115],[-1.15,3.141592653589793,.035,1.132,-3.737,21,3.7],[.019,3.015,.182,1.393,-3.093,.707,.979],[-.043,3.257,-.037,1.475,-3.126,.676,.429]],Xf=Jl.clone().invert(),n0=new U1(0,0,0,"YXZ"),O0=new pe,Xo=new pe,dn=j(),Ft=j(),Yo=j(),Ha=j(),Yf=j(0,1.46,-3.15),ni=j(.176,.266,.508).add(Fo),ta=j(),un=new pe,ri=new ze,Zf=j(0,1,0),A1=t=>t*t*(3-2*t);function Jf(t,e,a,o,s){const r=new pe,f=j(),u=j(),d=new pe;let c=!1,l=0,n=0,i=-1,h=0,p=0;const b=()=>{l=n=0,c=!1,i=-1,h=0};let m=!1,v=-1,w=!1,k=0,z=!1,S=0,T=0,R=1;const M=()=>a.defense?0:a.battle?-.061+.082*se.smoothstep(a.altitude,6500,23e3):-.136;function x(){b(),v=-1,w=!1,k=0,z=!!a.lens,z&&(m=!1),a.departed?r.copy(a.orientation).multiply(O0.setFromEuler(n0.set(M(),0,0))):r.identity(),T=Number(a.departed),R=o.zoom=1,o.pitch=o.yaw=0,S=Number(m)}function y(){if(i>=0||c){c=!1,i=-1,o.pitch=o.yaw=0,o.zoom=1;return}v=-1,w=!1,z&&(S=1,a.lifting=!0),z=!1,m=!m,o.pitch=o.yaw=0,o.zoom=1}function g(A,C){o.inspection=!m&&!z,o.minZoom=v>=0?.42:void 0;const{position:D,orientation:E,velocity:U,boost:L,jolt:V,spin:N,kick:B,vector:P}=a,F=U.length(),q=92e-5+V*.024+L*.0027+.013*B+.009*a.heat,I=(Math.sin(C*.46)+Math.sin(C*.96)*.4)*.0065;e.position.copy(D),e.quaternion.copy(E),n0.set(I*.59,Math.cos(.61*C)*.003,I*1.47+N.y*.128-P.x*.047),e.quaternion.multiply(O0.setFromEuler(n0)),S=Qe(S+A*(m?1:-1)*1.32,0,1),T+=((a.departed?1:0)-T)*T0(2.95,A),k=Qe(k+A*(w?S<.21?.93:0:-1.41),0,1);const $=A1(k),O=w?se.lerp(1,o.zoom,se.smoothstep(k,.244,1)):o.zoom;R+=(O-R)*T0(9,A);const K=A1(S),Y=o.bearing,Q=a.defense||!!Y;n0.set(M()+(Q?0:.029*B),0,-N.y*.074),O0.setFromEuler(n0).slerp(Xf,1-T).premultiply(E);const W=a.battle&&!a.defense?1:fi(a.air);if(a.bank&&W){const xe=a.battle?Math.sin(a.bank):a.bank;O0.multiply(d.setFromAxisAngle(Yo.set(0,0,1),-xe*W*(.59-.3*A1(S))))}r.slerp(O0,T0(a.defense?20:a.battle?13:9,A)),Y&&(!a.defense&&T<.999?r.slerp(Ns(O0.copy(r),Y),T):Ns(r,Y)),t.quaternion.copy(r),$>0&&(n0.set(-.146,-1.73,0),t.quaternion.slerp(O0.setFromEuler(n0).premultiply(e.quaternion),$)),n0.set(o.pitch,o.yaw,0),t.quaternion.multiply(O0.setFromEuler(n0));const G=Math.max(1,1.18/t.aspect),J=Math.min(1,R/.64),ee=1-se.smoothstep(J,.202,1);dn.set(-.69*P.x,6.04-.52*P.y+L*.28,29+L*1.02+B*5.85-.56*P.z).multiplyScalar(Math.max(R,.64)*G).lerp(Yo.set(0,0,19.1*G),ee).applyQuaternion(t.quaternion),ee>0&&dn.addScaledVector(Yo.set(0,1.395,-3.062).applyQuaternion(e.quaternion),ee),t.position.copy(D).add(dn),a.range<2e4&&s(D,t.position),Ft.copy(Yf);const re=Qe(o.pitch,-.92,.85),_=Qe(o.yaw,-2.08,2.08),H=re*.62,X=.126*Math.cos(H)-.11*Math.sin(H);Ft.x-=K*X*Math.sin(_),Ft.y+=K*(.11*(Math.cos(H)-1)+.126*Math.sin(H)),Ft.z+=K*(.126-X*Math.cos(_)),Ft.x-=.044*P.x+.021*N.y,Ft.y-=.031*P.y+.012*N.x,Ft.z+=.082*B-.042*P.z,Ft.applyQuaternion(e.quaternion).add(D),Ha.set(0,1,0).applyQuaternion(e.quaternion),Yo.subVectors(t.position,Ft);const te=Yo.dot(Ha);Yo.addScaledVector(Ha,-te);const oe=A1(Qe((1-K)/.22,0,1));t.position.copy(Ft).addScaledVector(Yo,(1-K)*oe).addScaledVector(Ha,(1-K)*te+Math.sin(K*Math.PI)*1.72),Xo.copy(Q?E:e.quaternion),Y&&Ns(Xo,Y),n0.set(re+(Q?0:-.127+.019*B),_,0),Xo.multiply(O0.setFromEuler(n0)),t.quaternion.slerp(Xo,K),n0.set(Q?0:.35*q*Math.sin(42*C)+.002*Math.cos(.85*C),Q?0:q*.29*Math.cos(36*C),q*.28*Math.cos(21*C)),t.quaternion.multiply(O0.setFromEuler(n0));const be=se.lerp(55,74*Math.sqrt(Math.max(.64,R)),K);if(t.fov=Qe(be+Math.min(8.8,F*.0085)+L*5.3+B*7.1,39,101),J<1&&(t.fov=se.radToDeg(2*Math.atan(Math.tan(se.degToRad(.5*t.fov))*se.lerp(J,1,K)))),z&&(t.position.copy(D),t.quaternion.copy(E).multiply(O0.setFromEuler(n0.set(o.pitch,o.yaw,0))),t.fov=Qe((a.lens||58)*R,5,110)),i>=0||h>0){const xe=es[i];if(xe){const _e=xe.h*bs(xe);u.set(xe.x,ll+.356,xe.z),h===0&&(f.copy(u),p=_e);const J0=T0(8.8,A);f.lerp(u,J0),p+=(_e-p)*J0}h=Qe(h+A*(xe?S>.84?1.85:0:-2.36),0,1);const Ue=A1(h)*K;u.copy(f),u.y+=.212*(1-se.smoothstep(Math.abs(u.x),.05,.653));const t0=u.applyQuaternion(e.quaternion).add(D);t.position.lerp(t0,Ue),d.setFromEuler(n0.set(-Math.PI/2+o.pitch,o.yaw,0)).premultiply(e.quaternion),t.quaternion.slerp(d,Ue);const Xe=Math.max(p,.2488/t.aspect),D0=se.radToDeg(2*Math.atan(.5*R*Xe/.356));t.fov=se.lerp(t.fov,D0,Ue)}if(l=Qe(l+A*(c?S>.94&&h===0?1.72:0:-2.63),0,1),n=0,l>0){const xe=A1(l)*K;u.copy(ni),ta.set(.068,.173,.017).add(Fo),ri.lookAt(u,ta,Zf),d.setFromRotationMatrix(ri).multiply(O0.setFromEuler(n0.set(o.pitch,o.yaw,0))).premultiply(e.quaternion),u.y+=.12*(1-xe),t.position.lerp(u.applyQuaternion(e.quaternion).add(D),xe),t.quaternion.slerp(d,xe),t.fov=se.lerp(t.fov,se.radToDeg(2*Math.atan(.312*R/Math.min(1,t.aspect/1.42))),xe),un.setFromEuler(n0.set(pl(N),0,ml(N))),ta.set(.017,.183,.044).applyQuaternion(un).add(Fo),ta.sub(ni).applyQuaternion(e.quaternion).applyQuaternion(un.copy(t.quaternion).invert()),n=-ta.z}if(v>=0){const[xe,Ue,t0,Xe,D0,je,_e]=Wa[v],J0=je<1,N1=J0?je:je*G;t.quaternion.copy(e.quaternion).multiply(O0.setFromEuler(n0.set(xe,Ue,t0))),u.set(0,Xe,D0).applyQuaternion(e.quaternion).add(D),Xo.setFromEuler(n0.set(o.pitch,o.yaw,0)),J0||t.quaternion.multiply(Xo),t.position.set(0,0,N1).applyQuaternion(t.quaternion).add(u),J0?t.quaternion.multiply(Xo):a.range<2e4&&s(D,t.position);const Re=_e*Qe(R,.42,1.75)*(J0?G:1);t.fov=se.radToDeg(2*Math.atan(.5*Re/je)),n=J0?je-.156:t.position.distanceTo(u)}else w&&k>.8&&(u.set(0,1.456,-3.025).applyQuaternion(e.quaternion).add(D),n=t.position.distanceTo(u));return t.updateProjectionMatrix(),t.updateMatrixWorld(),K}return{reset:x,toggle:y,insertView(){m||y(),i=-1,c=!c,o.pitch=o.yaw=0,o.zoom=1},get focus(){return n},get aperture(){return v>=0?Wa[v][5]<1?.152:3.6:w&&k>.8?se.smoothstep(k,.8,1)*3.6:se.smoothstep(l,.25,1)},consoleView(){c=!1,m||y(),i=i===es.length-1?-1:i+1,o.pitch=o.yaw=0,o.zoom=1},get panel(){return v>=0?"Crew  "+(v+1)+" / "+Wa.length:c?"Flight controls":es[i]?.name},crewView(A){b(),z&&(a.lifting=!0),v=A??(v===Wa.length-1?-1:v+1),z=m=w=!1,k=S=0,o.yaw=o.pitch=0,R=o.zoom=1},get portrait(){return v},inspect(){b(),v=-1,z&&(a.lifting=!0),z=m=!1,w=!w,o.yaw=o.pitch=0,o.zoom=w?.054:1},get wing(){return w||v>=0},survey(){b(),v=-1,w=!1,k=0,z=!z,z||(a.lifting=!0),m=!1,R=o.zoom=1,S=0},get nose(){return z},step:g,get cabin(){return m},get aligned(){return T}}}const ba=document.querySelector("#space"),cr=ba.getContext("webgl2",{powerPreference:"high-performance",alpha:!1});if(!cr)throw document.querySelector("#loading small").textContent="WebGL 2 is unavailable. Enable hardware acceleration and reload the demo.",new Error("WebGL 2 required");const p1=!!cr.getExtension("EXT_clip_control"),He=new vc({canvas:ba,context:cr,reversedDepthBuffer:p1,logarithmicDepthBuffer:!p1,powerPreference:"high-performance"});He.info.autoReset=!1;const a0=new Mi(55,1,.035,22e5),Z0=new Qn,ed=new xc;async function Fs(t){const e=await(await fetch(t)).arrayBuffer(),a=new Uint8Array(e);return a[0]!==31||a[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const td=Fs(R4).then(ec),od=Fs(C4),ad=fetch(T4).then(t=>t.arrayBuffer()),fr=location.hash==="#chase"&&!document.body.dataset.demo,ii=Fs(fr?L4:_3),sd=Fs(j4),nd=fetch(V4).then(t=>t.arrayBuffer()),rd=Promise.all(Array.from(document.querySelectorAll("[data-planet]"),t=>ed.loadAsync(t.href))),Is=tc(),ga=G4(He),Uo=await rd.catch(t=>{throw document.querySelector("#loading small").textContent="Planet textures could not load. Check the local files and reload the demo.",t}),Fe=oc(Is,ga.shadowSize,p1,Uo[9],Uo[10]),bl=await td,gl=Q3(bl),le=new mi(gl),At=G3(Is,Uo[0]);At.params.cumulus={value:Z3()};const mo=uf(He,a0,p1,At.params),dr=af(At,Uo[1],Uo[2],Uo[11],await ad),d1=A4(Z0,At.params,bl,Uo.slice(3,9).concat(Uo.slice(12))),ur=e4(d1.uniforms);Fe.setMeter(ur.texture);Z0.add(dr);const{station:G0,lab:ua}=Gf(Fe);Z0.add(G0);const e0=new Pe;Z0.add(e0);const j1=U2(e0,Fe);mo.installPane(j1.windshield);const Rt=Vf(e0,Fe);Fe.railLight(He,Rt.breakers);Fe.reading.prepare(He,Rt.trimParts,Rt.breakers);P4(G0,e0,Rt.home,await nd);D4(G0,e0,Rt.home,await sd);E4(G0,await od);const In=O4(He,e0,Rt,j1.windshield,mo.pits,Fe.visor),Un=W3(e0,Is),id=$4(j1,Is,Fe),yl=K0.clone(),ld=j(0,0,-1e3),cd=ua.localToWorld(vs(0,-29.5,6.2));function wl(){yl.copy(K0);const t=G0.visible;G0.visible=!0,Fe.yard.draw(He,G0,ld),G0.visible=t,Fe.lab.draw(He,ua,ua.position),Fe.bench.draw(He,ua,cd)}wl();At.update(le,e0.position,0);d1.update(le);const Ml=N4(He,Z0,e0,Fe,At.params,p1);Ml.init();const fd=He.compileAsync(Rt.home,a0,Z0),kl=ac(G0),_o=G0.clone();_o.traverse(t=>{t.matrixWorldAutoUpdate=!0});_o.matrixAutoUpdate=!0;_o.visible=!1;Z0.add(_o);const dd=j(),os=j(),li=new zs,ci=new ze,hn=new Ms(j(),10600);function ud(t){const e=_o.position.copy(le.position).negate();t&&e.add(t);const a=e.lengthSq();if(a<26e3**2)return!0;if(t&&(ci.multiplyMatrices(a0.projectionMatrix,a0.matrixWorldInverse),li.setFromProjectionMatrix(ci,a0.coordinateSystem,a0.reversedDepth),hn.center.copy(e),!li.intersectsSphere(hn)))return!1;os.subVectors($n,le.position);const o=se.clamp(e.dot(os)/a,0,1);return dd.copy(e).multiplyScalar(o).distanceTo(os)>k0-hn.radius}const u1=sc(ba,t=>Bt.run(t),le,a0),rt=Jf(a0,e0,le,u1.look,kl.clip),gs=G0.children.slice(),Us=new Pe;Z0.add(Us);const hd=Q4(Us,Fe,gs),pd=B4(He,Z0,ua,e0,Us,Fe.shields),ys=W4(),_t=fr?nc(Z0,He,Fe,ga,p1,le,ys,await ii,G0):U3(Z0,He,Fe,ga,p1,le,ys,await ii,e0,dr,At.params,()=>{u1.reset(),rt.reset(),mo.cut()}),Bt=I4(le,rt,ys,u1,mo.cut,_t);await fd;function md(){const t=new mi(gl);t.heat=1,t.altitude=t.clearance=12,Rt.show(1,t,0,gs),a0.position.set(0,1.4,-3),a0.updateMatrixWorld(),Un(t,0,1),Fe.project(He,e0,!0),In(1),mo.resize(224,126,ga.samples),At.params.cartesian.value.set(0,684e3),d1.update(t),At.params.altitude.value=12,ur.read(He),d1.reflect(He,a0),mo.render(Z0,0,1,u1.look,null,.62,1),In(0),Rt.show(0,le,0,gs),Un(le,0,0),d1.update(le),At.update(le,e0.position,0),mo.cut()}md();(fr||location.hash==="#defense"||location.hash==="#battle"||document.body.dataset.start==="battle")&&Bt.run("battle");const xd=X4(a0,mo,dr,ga);let eo=0,pn=0,Ka=0,_n=!1;const Qa=1/120;window.addEventListener("resize",()=>{_n=!1});window.framesDrawn=0;function Nn(t){const e=pn?Math.min(.0667,(t-pn)*.001):0;if(pn=t,Bt.paused||xd(e),Bt.paused&&_n){requestAnimationFrame(Nn);return}_n=Bt.paused,He.info.reset();const a=u1.read(e);if(!Bt.paused)for(eo+=e,Ka+=e;Ka>=Qa;){if(le.battle){if(_t.step(Qa,a),_t.readout.complete){Bt.run("finish"),Ka=0;break}}else le.step(Qa,a,kl.contact);Ka-=Qa}const o=le.range<26e3;Us.visible=G0.visible=o;const s=le.battle?_t.readout.route.yard:null;o&&hd(eo,le.velocity.length(),le.velocity);const r=rt.step(e,eo);if(o||(a0.position.sub(le.position),e0.position.set(0,0,0),a0.updateMatrixWorld()),_t.update(a0),_o.visible=!o&&(!le.battle||!!s)&&ud(s),At.update(le,e0.position,eo),d1.update(le),(o||_o.visible)&&yl.distanceToSquared(K0)>1e-5&&wl(),Fe.setAir(le),s&&_o.visible){Fe.shared.origin.value.sub(s),Fe.shared.passage.value.x=se.smoothstep(Fe.shared.origin.value.length(),6900,7900);const u=os.subVectors(s,$n),d=Math.sqrt(1-k0**2/u.lengthSq());Fe.shared.yardSunlight.value=se.smoothstep(K0.dot(u.normalize())+d,-.006,.006)}pd(le.position,K0),Fe.reading.follow(e0,Bt.reading);const f=a0.fov<33||rt.portrait>=0;rt.nose||Rt.show(r,le,eo,le.battle?_t.readout:gs,f),Fe.glass.uniforms.visibility.value=1-se.smoothstep(r,.71,.93),j1.verniers(le,eo),id(eo,le),Un(le,eo,r),e0.visible=!rt.nose&&!(le.battle&&_t.readout.respawn),(e0.visible||le.battle)&&le.altitude<24500&&ur.read(He),e0.visible&&(Ml.take(le.position),j1.canopy.visible=!0,Fe.project(He,e0,r>.43||f),j1.canopy.visible=r<.934,In(r,f&&r<.888),Rt.selectRacks(a0)),d1.reflect(He,a0,_t.mirror),mo.render(Z0,eo,r,u1.look,o?null:le.position,rt.focus,rt.aperture),ys.update(le,r,Bt.paused),Bt.update(a0,r),window.framesDrawn||document.querySelector("#loading").remove(),window.framesDrawn++,(window.framesDrawn%16===1||le.battle&&_t.readout.complete)&&(window.stats={..._t.stats(),draws:He.info.render.calls,triangles:He.info.render.triangles,speed:le.velocity.length(),height:le.altitude,clearance:le.clearance,air:le.air,heat:le.heat,route:le.routeTime,guided:le.guided,orientation:le.orientation.toArray(),viewOrientation:a0.quaternion.toArray(),requestedHeading:u1.look.bearing?.toArray(),position:le.position.toArray(),resolution:[ba.width,ba.height],portrait:rt.portrait,camera:rt.cabin?"interior":rt.wing?"wing":rt.nose?"survey":"chase"}),requestAnimationFrame(Nn)}requestAnimationFrame(Nn);
