import{v as L,f as li,l as L1,a as U1,r as Qe,P as e0,T as Z,b as i0,m as Vs,s as ms,c as ci,d as je,t as s0,h as Is,e as fi,g as di,i as ui,j as hi,o as tr,k as Y1,n as pi,p as Pt,q as Ue,u as Ma,w as mi,x as Z1,y as xi,z as vi,A as kt,B as bi,C as gi,D as or,E as xs,F as I0,G as yi,H as Fe,I as Nt,J as Bt,K as ke,L as rt,M as zo,N as vs,O as bs,Q as gs,R as ys,S as ar,U as sr,V as ws,W as wi,X as u1,Y as xn,Z as Mi,_ as J1,$ as ea,a0 as ta,a1 as oa,a2 as Ms,a3 as ki,a4 as _s,a5 as zi,a6 as Si,a7 as nr,a8 as Ai,a9 as Ti,aa as Ri,ab as Ci,ac as rr,ad as Pi,ae as Di}from"./formation-Bh0lrckX.js";import{cg as k0,M as E0,cj as n0,K as y0,D as Dt,h as Ae,i as A0,x as l1,aU as B1,L as O1,z as $1,V as Io,av as ir,ci as C0,J as Ns,cx as Ei,co as a1,cm as s1,cp as ja,k as _0,cy as lr,C as Te,az as Lo,cq as qi,cz as ji,cn as Xe,bH as lt,cA as Fi,cB as Li,c5 as Bs,cu as cr,ch as Os,ct as Ui,cC as fr,ai as c1,o as ue,c6 as Vi,y as Ii,f as H0,a as me,am as n1,O as H1,aM as $s,cl as Fa,cD as Hs,H as _o,cf as ho,cr as La,F as Ua,d as dr,P as ur,ah as vn,cE as hr,bI as _i,U as Va,ck as Ia,X as Ws,g as pr,aD as mr,u as xr,B as Ni,cF as Bi,cG as Ks,q as vr,cH as Oi}from"./three-core-DhTEVmrE.js";import{W as Gs,a as $i}from"./three-renderer-BXIDYgAx.js";import"./spatial-index-BCH8_BsR.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))t(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&t(d)}).observe(document,{childList:!0,subtree:!0});function o(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function t(s){if(s.ep)return;s.ep=!0;const l=o(s);fetch(s.href,l)}})();const ks=[-15600,699500,12,Math.PI/2,0,0,0,.19,.894,.183,.78,.75,-.265,0],To=(a,e)=>-(a*a+e*e)/(2*Qe);function Hi(){const a=li(ks[0],ks[1],0),{up:e,right:o}=L1(a,U1()),t=new k0().setFromRotationMatrix(new E0().lookAt(L(),o,e)),s=t.clone().invert();return{origin:a,rotation:t,inverse:s,yard:null}}const We=new k0().setFromAxisAngle(L(1,0,0),-.285),br=L(0,30200,47200),we=(a,e,o)=>L(a,e,o).applyQuaternion(We).add(br),ve=L(0,1120,3500),Qs=-5120,Xs=[["BREAKWATER",1280,1780],["WEST RELAY",-3190,-650],["CROWN ARRAY",290,-2690]],gr=[[-2100,2020],[-4440,1540],[-3400,560],[2430,940],[170,-1450],[1400,-2340],[-2870,-2240],[-4660,-1850],[730,1140],[-790,240]],Wi={carrier:["Resolute","Tianhe"],frigate:["Kestrel","Haiyan"],interceptor:["Rook","Jade"],heavy:["Goshawk","Manta"],special:["Shepherd","Lantern"],jet:["Shrike","Petrel"],battery:["Sentry","Sentry"],node:["Relay","Relay"]},Ki={carrier:[2750,16500,23],frigate:[670,1620,38],special:[108,720,72],interceptor:[9,52,263],heavy:[12,86,221],jet:[11,48,234],battery:[24,116,0],node:[101,680,0],player:[9,100,310]};function Ys(a,e){const o=[];if(a==="battery")return[L(0,5,0)];for(const t of[-1,1])if(a==="frigate")(e?[308,335,335,319,282,214]:[112,131,155,201,202,184]).forEach((l,d)=>o.push(L(t*l,e?10:4,(d-2.5)*(e?99:140))));else if(a==="carrier")for(let s=0;s<8;s++)o.push(L(t*(e?676:575),e?64:45,s*390-1320));return o}const ot=-2390,aa=-1810,{smoothstep:Qt}=n0,{sin:ft,cos:sa,abs:Ie,hypot:Gi,max:Oo,min:dt}=Math;function Ke(a,e,o=-1e3){if(Ie(a)>11100||Ie(e)>11600)return o;const t=281*ft(a*.00137+e*5e-4)+117*sa(e*.00313-a*.00349)+47*ft(a*.0108+e*.006)+18*ft(e*.0251+a*.022),s=a+.47*t,l=e+t,d=dt(-l-3120,8660-Ie(s+840)),p=dt(s-2020,4640-l,8960-s),f=s+8390+457*ft(l*.0017)+346*sa(s*.00185-l*.0032)+.61*t,r=dt(-s-6010,1770-l,f),i=dt(929-Ie(a+5120+.3*t),2070-Ie(e+170+.59*t)),n=1-Gi((s+1150)/3090,(l+1830)/3210),c=dt(1100-Ie(a+190),e-493+.32*t),h=dt(36+.012*(e+1150)-Ie(a+348),e+1280,990-e),u=dt(129+36*sa(.004*a)-Ie(e-432-38*ft(.0048*a)),a+3400,-1370-a),b=dt(67+.021*(e+2820)-Ie(a+2089-47*ft(e*.004)),e+2820,470-e),m=dt(Oo(d,p,r,i,n*1710),-Oo(c,h,u,b)),v=ft(.00231*s+l*81e-5)+.62*ft(l*.00369+s*.0016)+.25*ft(.0098*s-.006*l)+.13*ft(.021*s+.025*l),w=Qt(-l,4550,8740)*Qt(9580-Ie(a),0,3400),z=Qt(s,2760,5850)*Qt(6700-l,0,4800),k=Oo(0,164+123*v+278*sa(s*74e-5+l*67e-5)),A=Qt(m,-145,1470),R=Qt(-s,6320,8060)*Qt(f,-115,621)*(194+93*v+.81*k),S=dt(6.1,m*.107)+A*Oo(0,.51+.83*v+w*(240+k)+z*(169+.72*k)+R),y=Oo(Ie(a+.79*t),Ie(e+.87*t));return Oo(o,S-1400*Qt(y,9290,10800))}const Qi=`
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
`,{sin:Zs,cos:ka,hypot:Xi,PI:Yi,atan2:Zi}=Math,Eo=-2340,qo=105,Js=181,C1=146,gt={x:Eo,z:qo,a:Js,b:C1},P1=To(Eo,qo),Ro=32,t1=.421,e1=(a,e)=>77+5*ka(2*a)-8*e+6.5*Zs(e*Yi)+(3.95-2.8*e)*ka(Ro*a),yr=a=>103+5*ka(2*a),be=(a,e,o)=>L(Eo+Js*e*Zs(a),P1+o,qo+C1*e*ka(a));function Ji(a,e,o,t){const s=(a-Eo)/Js,l=(o-qo)/C1,d=e-P1,p=t/C1;if(Math.abs(s)>1.22+p||Math.abs(l)>1.22+p||d>109+t||d<9-t)return!1;const f=Xi(s,l);if(f>1.22+p)return!1;if(d<12.2+t)return!0;if(f<t1-p)return!1;const r=Zi(s,l);if(f<1.04+p){const i=Math.max(0,Math.min(1,(1.02-f)/(1.02-t1)));if(d<=e1(r,i)+t+1&&d>=e1(r,i)-t-5||d<71+t&&(f>=.82-p||d<14+t+(f+p-t1)*102))return!0}return d>13-t&&d<yr(r)+t&&Math.abs(f-1.025)<.05+p&&Math.abs(Zs(.5*Ro*r))<(t+2)*Ro/(2*C1)}function el(a,e){const o=new e0(1,432),t=14211018,s=10922928,l=10314305,d=4539980,p=2171434,f=3691104,r=(m,v,w=96)=>Array.from({length:w},(z,k)=>{const A=k*Z/w;return be(A,m,typeof v=="function"?v(A):v)});function i(m,v){o.surface(m.map(([w,z])=>r(w,z)),w=>v[w],!1)}i([[1.213,-7],[1.213,10.5],[1.14,10.5],[1.136,12],[.003,12]],[d,s,p,8617586]),i([[.931,11],[.942,20],[.974,20],[.979,24],[.949,25],[.969,35],[.99,36],[.99,38],[.965,38],[.997,52],[1.018,52],[1.018,55],[.997,55],[1.008,58],[1.013,66],[.988,68],[.833,68],[.815,56],[.782,55],[.666,41],[.673,39],[.663,36],[.554,28],[.555,26],[.435,14],[.435,11]],[f,d,s,p,f,d,t,d,f,d,t,d,l,11033913,t,p,d,7354670,t,p,11687232,d,8077366,p,d]);for(const[m,v,w]of[[.979,32,t],[1,48,s],[1.018,57,p],[1.018,61,s],[1.015,65,s],[.823,56,t],[.667,40,l]])i([[m,v],[m,v+1.2],[m-.02,v+1.2]],[w,w]);const n=[],c=Ro*6,h=(m,v)=>be(m,1.02-(1.02-t1)*v,e1(m,v));for(let m=0;m<=7;m++)n.push(Array.from({length:c},(v,w)=>h(Z*w/c,m/7)));o.surface(n,(m,v)=>v%6===0?14473678:16118760,!1,!0,.33),o.surface([r(t1,m=>e1(m,1),c),r(t1,m=>e1(m,1)-4,c)],p,!1),o.surface([r(1.02,67,c),r(1.02,m=>e1(m,0),c)],3492181,!1);const u=(m,v,w,z)=>o.beam(m.toArray(),v.toArray(),w,z);for(let m=0;m<Ro;m++){const v=m*Z/Ro,w=Z/Ro,z=be(v,1.054,yr(v)),k=be(v,1.016,58);for(const A of[-1,1]){const R=be(v+A*.29*w,1.109,12);u(R,k,2.42,s),u(k,be(v+A*.46*w,1.019,67),1.83,t),u(R,z,.53,d),u(z,h(v+A*.37*w,.65),.58,t),u(k,be(v+A*.5*w,1.021,58),1.16,d)}u(k,z,2.27,t),u(z,h(v,1),.88,d);for(let A=0;A<7;A++)u(h(v,A/7),h(v,(A+1)/7),1.27,s);for(let A=0;A<5;A++){const R=v+w*(A*.2);u(be(R,.961,25),be(R,.981,35),.88,d),u(be(R,.976,38),be(R,1.001,52),.95,s),u(be(R,1.018,56),be(R,1.021,68),.63,d)}if(m%4===0){const[A,R,S]=be(v,1.055,12).toArray();o.box(A,R+4.2,S,26,8.4,18,f,[0,v,0]),o.box(A,R+8.9,S,35,1.2,32,t,[0,v,0])}}for(let m=-5;m<=5;m++)o.box(Eo+m*10,P1+12.06,qo,10,.1,68,m%2?4350765:4811317);for(const m of[-1,0,1])o.box(Eo+m*52.5,P1+12.17,qo,.45,.15,65,t);for(const m of[-1,1])o.box(Eo,P1+12.17,qo+m*32.4,105,.15,.45,t);const b=o.mesh(a,e);return b.renderOrder=16,b}const{sin:K0,cos:Tt,floor:wr,ceil:tl,min:Xa,max:pa,abs:So,hypot:zs}=Math,ma=-7168,xa=8,Ut=1536,D1=a=>641+33*Tt(.004*a)+38*K0(.0048*a),Mr=`
uniform sampler2D cityRoof;
vec2 cityUV(vec2 p){return (p+${-ma}.)/${xa*Ut}.;}
`;function bn(){const a=new Uint8Array(Ut*Ut),e=s=>wr((s-ma)/xa);function o(s,l,d,p,f,r){const i=Tt(f),n=K0(f),c=(So(d*i)+So(p*n))*.5,h=(So(p*i)+So(d*n))*.5,u=Xa(Ut-1,e(s+c)),b=Xa(Ut-1,e(l+h)),m=pa(0,e(s-c)),v=pa(0,e(l-h)),w=pa(1,Xa(255,tl(r/3)));for(let z=v;z<=b;z++){const k=ma+(z+.5)*xa-l;for(let A=m;A<=u;A++){const R=ma+(A+.5)*xa-s;if(So(R*i-k*n)>d*.5||So(R*n+k*i)>p*.5)continue;const S=A+z*Ut;a[S]<w&&(a[S]=w)}}}function t(s,l,d,p){const f=e(l+p*.5),r=e(s+d*.5);for(let i=e(l-p*.5);i<=f;i++)for(let n=e(s-d*.5);n<=r;n++)if(a[n+i*Ut])return!1;return!0}return{levels:a,plot:o,vacant:t}}function ol(a){const e=i0(4821);function o(l,d,p,f=!1){let[r,i,n]=l(0);for(let c=1;c<=d;c++){const[h,u,b]=l(c/d),m=Math.atan2(h-r,u-i),v=zs(h-r,u-i),w=(b-n)/v,z=(n+b)*.5,k=(A,R,S,y,x,g,M=0,T=!1)=>a((h+r)/2+A*Tt(m),(u+i)/2-A*K0(m),R,S,v+2.8,z+y,m,x,g,M,T,w);k(0,p,3.6,-3.6,4,.7,0,!0),f&&k(0,p+38,26,-29.6,9,.86,0,!0),k(0,1.4,.54,.02,9,1.1,1),z>14&&c%2===0&&a(r,i,6,20+n,8,-23,m,9,1,0,!0);for(const A of[-1,1]){if(k(A*(p*.5-2.1),4.2,.78,0,9,.92),z<14){const R=A*(p*.5+3),S=e(5.4,12);a(r+R*Tt(m),i-R*K0(m),S,S*e(.93,1.54),S,z-.58,m,7,e(.84,1.33))}e()<.7&&a(r+7*A*Tt(m),i-7*A*K0(m),2.2,1.57,5,z+.13,m,5,e(.39,2),1)}r=h,i=u,n=b}}const{x:t,z:s}=gt;o(l=>[t+245*K0(l*Z),s+200*Tt(l*Z),11.1],64,25,!0),o(l=>[-2198-30*K0(l*8)-53*l,-2940+l*2860,11+27*K0(Math.PI*l)**2],97,28),o(l=>[-3650+1500*l,120-253*K0(Math.PI*l*.78),11.8+16*K0(Math.PI*l)**4],55,31),o(l=>[-3800+6100*l,-3492-119*K0(5.93*l),10.7+23*K0(3*Math.PI*l)**4],102,34),o(l=>[-2190+4040*l,-1410-53*K0(l*7.25),12+14*K0(Math.PI*l*3)**4],80,29),o(l=>[-2663+48*K0(5*l),-370+1240*l,12+39*K0(Math.PI*l)**2],39,29),o(l=>{const d=-3230+1800*l;return[d,D1(d),11.7]},68,21,!0),o(l=>[-2340+59*K0(5.1*l),D1(-2340)+628*l,11+8*K0(Math.PI*l)**2],22,19)}function al(a,e,o){const t=i0(1946);let s=0;const{x:l,z:d}=gt;for(let p=0;p<55;p++){const f=-3214+p*32,r=D1(f),i=Math.atan2(32,D1(f+16)-D1(f-16));e(f,r-45,38,25,34,-17,i,9,.85),e(f,r-46,27,1.48,35,8,i,7,1.09),e(f,r-65,6,19,36,-13,i,9,1.23);for(let n=0;n<3;n++){const c=t(-16,16),h=t(9,16);e(f+c,r-43+c*Tt(i)+t(-7,7),h,h*t(.84,1.47),h,9,i,7,t(.8,1.63))}if(p%5===3&&(e(f,r-81,33,12,11,-7,i,9,1.17),e(f,r-98,5,11,47,-6,i,9,1)),!(f<-2570||f>-1910||!a.vacant(f,r+89,29,130))){e(f,r+89,139,25,38,-17,i,4,1.12),e(f,r+87,113,1.56,37,8.1,i,7,1.23);for(let n=0;n<6;n++){const c=t(8,19);e(f+t(-16,16),r+t(33,140),c,c*t(.68,1.26),c,9,i,7,t(.77,1.34))}}}for(let p=0;p<12;p++){const f=-3050+p*40;if(e(f,162,40.2,27,229,-17,0,9,.86),p%3===1&&e(f,312,8,15,t(69,145),-12,.03,9,.86),p%4!==2){const r=t(13,35);e(f,95,35,r,71,10,0,2,t(.8,1.36),0,!0),e(f,95,36,1.9,72,10+r,0,5,1.62,1),s++}}for(let p=0;p<72;p++){const r=-5560+p*94,i=-620-121*Tt(r*.002);for(let n=0;n<88;n++){const c=i+(n-44)*94;if(c<-4290||c>3360||So(c+348)<116&&r>-1290||o(c,r,94,94)||zs((c-l)/290,(r-d)/278)<1.21||r>480&&c>-2380&&c<1980)continue;const h=Ke(c,r);if(h<1||h>153||!a.vacant(c,r,75,75)||zs(Ke(c+42,r)-h,Ke(c,r+42)-h)>12)continue;const b=.231*K0(.002*r),m=pa(9,h+1);if(t()<.14)continue;e(c,r,94*1.03,25+h,94*1.03,m-25-h,b,4,t(.67,1.31)),e(c,r,78,1.1,76,m,b,9,.88,1);const v=r<134&&r>-1560&&c<-1730,w=K0(.005*c+r*.002)+Tt(.004*r-c*.001);for(const z of[-1,1]){const k=c+z*21*Tt(b),A=r-z*21*K0(b),R=(v?38:8)+t(6,v?143:53)*(.76+.26*w),S=t(22,36),y=t(25,66);e(k,A,S,R,y,m,b,v?3:wr(t(0,4)),t(.64,1.37),0,!0),s++,e(k,A,S*.67,t(1,7),y*.57,m+R,b,5,t(.65,1.51),1)}}}for(let p=0;p<19;p++){const f=l+(p-9)*24;e(f,312,24.3,26,83,-18,0,9,1.09),e(f,328,24.25,.64,17,8,0,4,1.28,1);for(const r of[-6,6]){const i=t(10,20);e(f+r,346,10,i,i*.61,8,0,7,t(.52,1.12))}if(p%4===1){e(f,387,4,7,78,-4,0,9,1.34);for(let r=0;r<8;r++){const i=360+8*r;e(f+7,i,18,2.4,1.15,-1,0,5,1.46,1);const n=t(9,19);e(f+3+n/2,i+3.5,4.6,2.5,n,-.65,1.57,12,1.25),e(f+3+n/2,i+3.5,3.7,1.59,n*.55,1.78,1.57,1,1.19,1),r%3===1&&e(f+4+n/2,i+3.5,.33,n,.33,1.82,0,9,1.45,1)}}}return s}const f0=8,sl=[[-180,-2520,3640,1920,.037,1],[-3080,-1780,1730,3130,.048,.56],[-1210,-475,1530,1710,-.08,.72],[648,-430,1840,1660,.038,.91],[2230,-1640,1e3,3540,.05,.45],[1280,1290,1510,1500,-.16,.58],[-1650,1490,1690,1730,-.139,.41],[-3230,987,1070,1710,-.021,.28],[2460,794,640,1020,.04,.22],[-4e3,-3940,2860,830,.022,.28],[-1170,-4180,2340,922,-.035,.31],[1070,-4020,1900,810,.03,.34],[-6030,-1730,720,2860,.029,.14],[-5320,2270,2020,780,.03,.21]],gn=[-270,-2310],nl=[Qs,-170,1650,3870,0],[,yn,rl]=Xs[2];function il(a,e,o){const t=e-rl;if(t<0||t>2800||a<yn-65-.18*t||a>yn+65+.023*t)return o;const s=115+.062*t;return o>s?s+7*Math.sin(a*.053+e*.069):o}const wn=Math.PI,{sin:oe,cos:ce}=Math;function ll(){const a=bn(),e=i0(387237),o=i0(383938),t=i0(9124),s=i0(23841),l=new Map,d=new Map,p=(S,y)=>Math.floor(S/100)+Math.floor(y/100)*1e3;function f(S,y,x,g,M,T,C,D=0,q=!1){const U=Math.cos(C),V=Math.sin(C),j=x/2,I=M/2,N=(Math.abs(x*U)+Math.abs(M*V))/2+9,P=(Math.abs(M*U)+Math.abs(x*V))/2+9,F={x:S,z:y,halfX:j,halfZ:I,c:U,s:V,grade:D,round:q,top:T+g/2,base:T-g/2};for(let E=Math.floor((S-N)/100);E<=Math.floor((S+N)/100);E++)for(let _=Math.floor((y-P)/100);_<=Math.floor((y+P)/100);_++){const O=E+1e3*_;d.has(O)||d.set(O,[]),d.get(O).push(F)}}function r(S,y,x,g=0){if(y>850||Math.abs(S)>9550||Math.abs(x)>9300)return!1;if(Ji(S,y,x,g))return!0;const M=d.get(p(S,x));if(!M)return!1;for(const T of M){const C=S-T.x,D=x-T.z,q=C*T.s+D*T.c,U=y-q*T.grade;if(U>T.top+g||U<T.base-g)continue;const V=C*T.c-D*T.s;if(!(Math.abs(V)>=T.halfX+g||Math.abs(q)>=T.halfZ+g)&&(!T.round||(V/(T.halfX+g))**2+(q/(T.halfZ+g))**2<1))return!0}return!1}let i=1;function n(S,y,x,g,M,T,C,D,q=1,U=0,V=!1,j=0,I=e()){const N=U===4||Math.max(Math.abs(S),Math.abs(y))>5280,P=N?3960:1320,F=Math.floor(S/P)+Math.floor(y/P)*100+(N?1e4:0);l.has(F)||l.set(F,[[],[],[],[],[]]),D===7&&g>2&&(U=3);const E=To(S,y)+g*.5+T;(U===0||U===4)&&D!==6&&D<12&&a.plot(S,y,x,M,C,T+g),l.get(F)[U].push([S,E,y,x,g,M,C,D,q,I,j]),V&&f(S,y,x,g,M,E,C,j,U===4)}const c=[[-590,-2130,78,526],[-255,-2620,91,684],[-78,-2490,75,463],[-1080,-2580,68,393],[414,-804,67,375],[-1150,-293,64,319],[-3394,-1450,56,267],[925,902,64,238]],h=[...c.map(([S,y,x])=>[S,y,x*1.33]),...Xs.map(([,S,y])=>[S,y,145]),...gr.map(([S,y])=>[S,y,40])],u=[[-5150,1850,-5150,2060],[-4377,-1340,-3650,-1340],[-4377,286,-3647,120],[-2470,-1380,-1370,-1380],[-1760,-1770,-1760,-860],[-476,-480,-192,-480],[470,-1780,470,-980],[1180,-51,1180,780],[1322,-2130,1930,-2130],[-1600,119,-1600,820],[-3020,-468,-3020,401],[-3230,1510,-1800,1510],[-1230,1010,830,1010],[1130,-2970,1130,-3880],[-1730,-3170,-1730,-3880],[-830,-4060,-830,-8310],[1540,-4130,1540,-7800],[1970,-1290,2460,581]],b=bn();ol((S,y,x,g,M,T,C,D,...q)=>{D===4&&b.plot(S,y,x+11,M+7,C,1),n(S,y,x,g,M,T,C,D,...q)});for(const[S,y,x,g]of u)b.plot((S+x)/2,(y+g)/2,49,Math.hypot(S-x,y-g)+9,Math.atan2(x-S,g-y),1);const m=(S,y,x,g)=>h.some(([M,T,C])=>Math.abs(M-S)<C+x/2&&Math.abs(T-y)<C+g/2);for(const[S,y,x,g,M,T]of sl){const C=Math.cos(M),D=Math.sin(M),q=y===1290||y===1490,U=(F,E,_,O,$,K,G,W=1,B=0,Y=!1)=>n(S+C*F+D*E,y-D*F+C*E,_,O,$,K,M,G,W,B,Y),V=Math.round(x/155),j=Math.round(g/144),I=x/V,N=g/j,P=new Uint8Array(V*j);for(let F=0;F<V;F++)for(let E=0;E<j;E++){const _=-x/2+(F+.5)*I,O=-g/2+(E+.5)*N,$=S+_*C+O*D,K=y-_*D+O*C;if(Math.hypot(_/x,O/g)>.575+.049*Math.sin($*.0047+K*.0031)&&!m($,K,I,N))continue;P[F+E*V]=1,U(_,O,I+.13,29,N+.13,f0-29,4,e(.8,1.15));const W=F%5===0||F===V-1||E%7===0||E===j-1,B=I-(W?34:19),Y=N-(W?34:19),t0=T<.3&&E%4===1,a0=q&&(y===1290?F===0||E===j-1:F===V-1||E===j-1),p0=!b.vacant($,K,B+4,Y+4),H=a0||e()<.061||Math.hypot($+14,K+1540)<289;if(U(_,O,B,1.2,Y,f0,H||p0?7:9,e(.82,1.26)),W){U(_+I/2-4,O,1.7,.16,N*.996,f0+.14,7,.85,1);for(let O0=0;O0<4;O0++)U(_+I/2-9,O+O0*30-45,1.9,1.4,4.5,f0+.2,5,e(.44,2.2),2),U(_+I/2-4,O+O0*30-44,4,7,4,f0+.3,7,e(.82,1.29),2)}const X=Math.exp(-((($-gn[0])/713)**2+((K-gn[1])/590)**2)),Q=q||y===-475||y===-430,J=Q?Math.max(0,1-Math.abs($+122)/2180)*(.68+.32*oe($*.007+K*.0029)):0,o0=.49*T+.68*X+.21*ce($*.0037)*oe(K*.0031)+J*.36,u0=e(.8,1.6)*Math.max(.14,o0),P0=u0>.63||t0?2:3,pe=u0>.44?2:3;!p0&&!H&&u0>.51&&!m($,K,B,Y)&&U(_,O,B*.96,10,Y*.97,f0,0,e(.7,.92),0,!0);for(let O0=0;O0<P0;O0++)for(let Et=0;Et<pe;Et++){let Bo=function(Re,Gt,Ce,mo,X1,ai,si,ni,ri=1,ii=!1){const pn=q0+Re*D0,mn=ee+Gt*U0;n(S+C*pn+D*mn,y-D*pn+C*mn,Ce,mo,X1,ai+f0,M,si,ni,ri,ii,0,s())};const q0=_+((O0+.5)/P0-.5)*B,ee=O+((Et+.5)/pe-.5)*Y,f1=S+q0*C+ee*D,Ga=y-q0*D+ee*C,D0=B/P0*e(.55,.89),U0=Y/pe*e(.56,.94);if(m(f1,Ga,D0,U0)||p0&&!b.vacant(f1,Ga,D0*1.28,U0*1.2))continue;if(H||p0&&s()<.38||e()<.089){for(let Re=0;Re<4;Re++){const Gt=e(5,13);U(q0+e(-15,15),ee+e(-14,14),Gt*1.39,Gt*e(.64,1.52),Gt*1.44,f0+1,7,e(.65,1.54),1)}continue}const Qa=Q&&O0===(F+E)%P0&&Et===(E+1)%pe&&o()<.32+.65*J,oi=t0?e(7,19):Qa?o(83,172)+J*127:Math.min(480,9+u0*(21+163*Math.pow(e(),3))+X*139*e()),Q0=il(f1,Ga,oi),fn=t0?2:Q0>110?e()<.5?1:3:Math.floor(e(0,4)),dn=Qa?o(1.04,1.67):e(.54,1.43),un=Q0>105,Ye=t(),d1=un&&Ye<.205,hn=d1?4:0,Q1=Ye>.63?D0*.115:0;if(U(q0,ee,D0,Q0,U0,f0+.44,fn,dn,hn,!0),i++,un){if(Qa||o()<.35){const Ce=o()<.5?-1:1,mo=o(.59,1.073);U(q0+D0*.444*Ce,ee-U0*.2,D0*.27,Q0*mo,U0*.54,f0,0,1.28,0,!0),U(q0-D0*.482*Ce,ee+U0*.22,D0*.108,Q0*1.032,U0*.38,f0,9,1.72,1),U(q0,ee+U0*.465,D0*.9,Q0*.159,U0*.31,f0,3,1.14,1)}const Re=Q0*e(.034,.24),Gt=Ye>.63?.59:d1?.963:.844;if(U(q0+Q1,ee,D0*Gt,Re,U0*.84,f0+Q0,fn,dn*.89,hn,!0),U(q0+Q1,ee,D0*(Gt+.037),1.57,U0*.87,f0+Q0+Re,5,1.57,d1?4:1),U(q0+Q1,ee,D0*.39,3+Ye*9,U0*.57,f0+Q0+Re,5,.8,1),e()<.46&&U(q0+Q1,ee,1.6,11+Ye*31,1.6,f0+Q0+Re,5,1.15,1),U(q0,ee,D0*1.02,1.52,U0*.99,f0+Q0-.91,5,1.8,d1?4:1),U(q0+D0*.48,ee,D0*.14,Q0*.982,U0*.41,f0,5,1.8,1),d1)for(let Ce=1;Ce<=4;Ce++)Bo(0,0,D0+2.5,1.54,U0+2.5,Q0*Ce*.2,9,1.47,4);else if(Ye>.63){Bo(-.334,.19,D0*.23,Q0+Re+7,U0*.71,0,Ye>.83?2:1,.84,0,!0);for(const Ce of[-1,1])Bo(-.32,Ce*.47,D0*.36,Q0+Re+3,U0*.121,0,5,1.65)}else{const Ce=Ye<.44?1:-1;for(let mo=0;mo<6;mo++){const X1=(mo+.7)*Q0/6;Bo(.151*Ce,.475,D0*.672,1.56,U0*.162,X1,9,1.64),Bo(-.151*Ce,-.475,D0*.67,1.56,U0*.16,X1,9,1.45)}}}else if(U(q0-D0*.135,ee+U0*.187,D0*.4,e(1.1,4.1),U0*.37,f0+Q0,5,e(.91,1.64),1),U(q0+D0*.29,ee,D0*.17,1.9,U0*.52,f0+Q0,5,.9,2),Ye<.32&&!t0){const Re=Q0*(.76+Ye*2.57);Bo(.29,-.256,D0*.507,Re,U0*.61,0,Ye<.13?2:0,1.12,0,!0)}}}for(const F of[-1,1]){for(let E=2;E<V-2;E++)P[E+(F<0?0:j-1)*V]&&U(-x/2+(E+.5)*I,F*(g/2-2.6),I,27,6,f0-26,9,.84);for(let E=2;E<j-2;E++)P[(F<0?0:V-1)+E*V]&&U(F*(x/2-2.7),-g/2+(E+.5)*N,6,28,N,f0-27,9,.84)}}for(let S=0;S<10;S++){const y=-3030+68*S,x=2055+32*Math.cos(S);n(y,x,64,28,466,-20,0,9,.86);for(let g=0;g<26;g++)n(y+e(-23,23),x+e(-170,98),5,e(4,13),17,9,0,g%2?8:2,e(.51,1.21),1);for(const g of[-1,1])n(y+13*g,x+152,5,71,8,7,0,8,.85,0,!0);n(y,x+211,11,8,175,66,0,8,1,0,!0),n(y,x+151,39,12,38,48,0,5,1.3,1)}const[v,w,z,k]=nl,A=i0(1478);for(let S=0;S<32;S++){const y=w+k*((S+.5)/32-.5);for(let x=0;x<4;x++)n(v+z*((x+.5)/4-.5),y,z/4+.19,30,k/32+.16,f0-30,0,10,.81);for(const x of[-1,1]){n(v+x*272,y,59,.17,k/32,f0,0,4,.71),S%4===0&&n(v+x*160,y,264,.23,37,f0,0,4,.72),n(v+x*48,y,2,.27,k/32,f0,0,4,.75,1),n(v+x*272,y,.4,.04,k/32,f0+.235,0,8,1.35,1),S%4===0&&n(v+x*162,y,220,.04,.55,f0+.241,0,8,1.31,1);for(let g=0;g<6;g++)n(v+x*52,y+g*20-51,.52,.55,.53,f0+.22,0,6,S===30?4:1.8,1);if(S>1&&S%2===0&&S<29){const g=x<0||S>=24,M=g&&(S===8||S===18||S===26),T=M?86:g?A(136,241):A(194,275),C=M?62:g?A(126,182):A(58,116),D=g?A(15,31):A(19,24),q=v+(670-.5*T)*x,U=v+(670-T)*x;n(q,y,T,D,C,f0,0,g?0:1,A(.64,1.07),0,!0),i++,g||n(U,y,C*.94,D+2,C+9,f0,0,3,1.06,4,!0);const V=g?10:4;for(let j=0;j<6;j++){const I=j/6-.5,N=V*(1-4*I*I),P=V*(1-4*(I+1/6)**2);n(q,y+(I+1/12)*C,T+4,2.4,C/6+.32,f0+D-1+(N+P)*.5,0,5,j===2&&!g?.41:1.41,0,!0,(P-N)*6/C),g&&n(U,y+(I+1/12)*C,3,D*.83,C/6-.94,f0,0,5,.22,1)}for(const j of[-1,1])if(n(q,y+j*C*.473,T+6,3.2,4.6,f0+D,0,9,1.21,1),!g)for(let I=0;I<3;I++){const N=q+(I-1)*T*.26;n(N,y+j*(C*.5+14),7,6,36,f0+5,0,5,1.56),n(N,y+j*(C*.5+31),8,12,8,f0,0,3,.89,1)}}}n(v,y,94,.31,k/32+.11,f0,0,11,1)}n(v+380,502,28,94,25,f0,0,5,1.06,0,!0),n(v+380,502,43,16,39,102,0,1,.92,0,!0);for(const S of[-1,1]){const y=v+S*670;for(let x=0;x<13;x++){const g=w+(x-6)*242;n(y,g,68,18,242.2,f0,0,1,.79,0,!0),n(y,g,75,2.56,240,26,0,5,1.46),n(y,g,24,4.8,188,28.6,0,1,.835,1),n(y+73*S,g,48,.59,242.4,8,0,4,1.05);for(let T=0;T<9;T++){const C=g+(T-4)*23;n(y+S*s(66,86),C,3,2.8,s(8,14),8.63,0,5,s(.5,1.8),2),n(y+46*S,C,13,13,13,8,0,7,s(.6,1.16))}const M=s(10,25);n(y+128*S,g,49,M,s(94,176),f0,0,x%3?0:2,.77,0,!0),n(y+128*S,g,45,1.4,91,f0+M,0,5,1.19,1),i++}}for(const[S,y,x,g]of u){const M=Math.hypot(x-S,g-y),T=Math.atan2(x-S,g-y),C=Math.ceil(M/94),D=S===-1230,q=V=>10.5+Math.sin(V*wn)**2*Math.min(D?58:45,M*.055),U=(V,j)=>[S+ce(T)*V+oe(T)*j,y-oe(T)*V+ce(T)*j];if(D)for(const V of[.317,.683])for(const j of[-1,1]){const I=j*18.8,[N,P]=U(I,V*M),F=q(V)+143;if(n(N,P,10.8,F+12,17,-12,T,9,1.58,0,!0),n(N,P,16,32,25,0,T,5,.88),n(N,P,12,4,19,F-12,T,6,1.35),j===1){const[E,_]=U(0,V*M);n(E,_,37.8,8,14,F-35,T,9,1.25,0,!0)}for(const E of[-1,1])for(let _=1;_<=11;_++){const O=E*(46+27*_),[$,K]=U(I,V*M+O*.5),G=F-97+_*7.6,W=q(V+O/M)+3,B=(W-G)/O;n($,K,1.43,1.85,Math.abs(O),(G+W)/2-.92,T,9,1.52,0,!1,B)}}for(let V=0;V<C;V++){const j=(V+.5)/C,I=S+(x-S)*j,N=y+(g-y)*j,P=q(V/C),F=q((V+1)/C),E=.5*(P+F),_=(F-P)*C/M;n(I,N,37,8,M/C+.14,E-6,T,4,.89,0,!0,_),(!D||j<.22||j>.78)&&n(I,N,9,E+15,13,-18,T,9,.85,0,!0),n(I,N,1.11,.8,M/C+.1,E+2,T,9,.87,1,!1,_);for(const O of[-1,1]){const $=I+O*18*Math.cos(T),K=N-O*18*Math.sin(T);n($,K,1.4,3,M/C+.12,E+1,T,9,1.2,1,!1,_),n($,K,1.1,6,1.1,E+1,T,5,1,1),n($,K,1.8,1.4,3,E+7,T,6,.63,1)}}}for(const[S,y,x]of h){n(S,y,2*x,34,2*x,-24,0,9,.81),n(S,y,1.81*x,1.2,1.81*x,10,0,4,.9);for(const g of[-1,1])n(S+x*g*.89,y,2,1.7,1.4*x,10,0,6,.68,1),n(S,y+x*g*.89,1.4*x,1.7,2,10,0,6,.68,1)}for(let S=0;S<64;S++)for(let y=0;y<76;y++){const x=(y-47)*191+46*oe(S*.5),g=(S-45)*184+53*ce(y*.61);if(x<2880&&x>-6400&&g>-4750&&g<3e3)continue;const M=Ke(x,g),T=Math.hypot(Ke(x+96,g)-M,Ke(x,g+96)-M),C=.55+.19*oe(x*.004+g*.0014)+.21*ce(.0026*g-8e-4*x);if(M<4.6||M>315||T>36||e()>C)continue;const D=.44*oe(g*.00132)+.52*ce(x*.00171),q=2+Math.floor(e(0,4));for(let U=0;U<q;U++){const V=x+e(-64,64),j=g+e(-66,66),I=Ke(V,j);if(I<4)continue;const N=e(17,36),P=e(19,46),F=e(12,38)+C**3*67;n(V,j,N,F+13,P,I-12,D,U%4,e(.68,1.31),0,!0),n(V,j,N*.38,3,P*.51,I+F+1,D,5,1.1,1),i++}}for(const[S,[y,x,g,M]]of c.entries()){let D=function(q,U,V,j,I,N,P=1,F=0,E=!1){n(y+q*g*ce(T),x-q*g*oe(T),g*U,I,g*V,j,T,N,P,F,E)};const T=e(-.5,.5),C=M/10;if(n(y,x,g*1.84,32,g*2,10,T,3,1,0,!0),i++,S%3===0){for(const q of[-1,1]){const U=M*(q>0?.87:1);D(.53*q,.62,1.03,30,U,3,.94,0,!0),D(.83*q,.084,1.08,30,U+11,9,1.25);for(let V=1;V<=7;V++)D(.53*q,.661,1.05,27+U*V/7,3.8,5,1.52);D(.53*q,.41,.64,30+U,12,5),D(.83*q,.046,.09,41+U,2,6,2)}for(const q of[.29,.76])D(0,.5,.7,30+M*q,19,1,1.29,0,!0),D(0,.54,.74,47+M*q,4.2,9,1.3);continue}if(S%3===2){for(let q=0;q<4;q++){const U=M*(1-q*.135),V=(q-1.5)*.417;D(V,.425,1.36-q*.081,30,U,1,.77+q*.07,0,!0),D(V,.47,1.41-q*.081,30+U,3.5,9,1.1),D(V-.19,.046,1.39-q*.081,29,U+13,5,1.54),D(V,.28,.68,33+U,6,5)}continue}for(let q=0;q<10;q++){const U=q/10,V=1.49-.41*U-.51*U*U,j=30+C*q,I=T+U*(M>500?.53:.19);n(y,x,g*V,C+2,g*V*.94,j,I,1,.78,0,!0),n(y,x,g*(V+.03),2.5,g*(V+.03)*.94,j+C-3,I,5,1.3,0);for(const N of[-1,1]){const P=y+N*.454*g*V*ce(I),F=x-N*.454*g*V*oe(I);n(P,F,7,C+3,g*V*.98,j,I,9,1.54,0),n(P,F,9,1.8,g*V,j+C-1,I,6,.38,1)}}n(y,x,g*.46,44,g*.51,29+M,T,5,.81,0,!0),n(y,x,4,M*.12,4,65+M,T,9,.94,0,!0),n(y,x,5.1,5.2,5.1,65+M*1.12,T,6,3.2,0)}for(let S=0;S<32;S++){const y=-3850+S*189;if(S%8<3)continue;const x=y<-2350?1930:y<-860?2350:y<500?550:2110;if(Ke(y,x+95)>-1||Math.abs(y)<700)continue;const g=e(108,302);n(y,x,31,29,g,-22,.02,9,.97),n(y,x+g*.31,18,9,g*.21,7,.02,2,1.14,1)}for(let S=0;S<142;S++){const y=e(-7660,6810),x=e(500,6200);if(Ke(y,x)>-4||x<2500&&y<2370)continue;const g=e(24,99),M=e(-2.6,1.8);n(y,x,g*.24,6,g,-2,M,5,.52),n(y,x,g*.21,1.47,g*.92,3.8,M,9,1.4),n(y+g*.23*oe(M),x+g*.23*ce(M),g*.189,8,g*.34,5,M,3,1.36),n(y+g*.23*oe(M),x+g*.23*ce(M),1.2,11,1.2,12,M,5,1,1)}for(const[S,y,x,g]of[[587,1251,26,-.16],[-902,1460,33,-.139],[1235,1955,31,1.41],[-1734,2245,39,1.43]])for(let M=-x;M<=x;M++){const T=o(8,17),C=M*17,D=o(-29,28),q=S+C*oe(g)+D*ce(g),U=y+C*ce(g)-D*oe(g);q<0&&U<1150||q>0&&U<1180||n(q,U,T,o(9,23),T*.94,9,g,7,o(.67,1.21))}function R(S,y,x,g,M){const T=x*o(.24,.34),C=x*.116;n(S,y,T,C+.36,x,-.36,g,12,o(.77,1.57),x<14?1:0),n(S-x*.112*oe(g),y-x*.112*ce(g),T*.71,C*.77,x*.43,C-.06,g,5,1.86,1),n(S-x*.081*oe(g),y-x*.081*ce(g),T*.76,.32,x*.38,C*1.71,g,9,1.95,1),M&&n(S,y,.23,x*.99,.23,C,g,9,1.86,1)}for(const[S,y,x,g]of[[520,1350,-1,-.16],[-926,1580,1,-.139],[-964,1960,1,-.139],[1130,2017,1,-1.73]]){let M=function(U,V){return[S+ce(g)*U+oe(g)*V,y+ce(g)*V-oe(g)*U]};const[T,C]=M(x*60,0);n(T,C,6,2.7,328,-1.32,g,9,1.3);const[D,q]=M(-x*67,0);n(D,q,256,3.3,9,2.4,g,9,1.43);for(let U=-2;U<6;U++){const[V,j]=M(-x*U*24,0);n(V,j,3,20,4,-16,g,5,.76)}for(let U=-3;U<=3;U++){const[V,j]=M(x*146,U*46);if(!(Ke(V,j)>-2)){n(V,j,182,2.3,4,-1.15,g,5,1.8);for(let I=0;I<14;I++)for(const N of[-1,1]){if(o()<.31)continue;const P=o(9,19),[F,E]=M(x*(71+12*I),U*46+N*(3+P*.5));R(F,E,P,g+o(-.13,.13)+(N<0?wn:0),o()<.56)}}}}for(let S=0;S<95;S++){const y=o(-2120,2400),x=o(2290,4310);Ke(y,x)<-4&&!(y<-775&&x<2490)&&R(y,x,o(10,33),o(-2.82,.4),S%4===1)}for(const S of[-1,1]){const y=S*.012;for(let g=0;g<24;g++){const M=-1220+g*75,T=31+.012*(M+1150),C=-348+S*(T+10);n(C,M,20,22,75.2,-14,y,9,.92,0,!0),n(C,M,15,.46,75.1,8,y,4,1.77,1),n(C-S*9,M,.83,1.18,75.09,8,y,9,1.39,1);for(let D=0;D<5;D++){const q=M+D*15-30;if(Math.abs(q+480)<25||Math.abs(q-184)<11||Math.abs(q+977)<11)continue;const U=o(7,13);n(C+S*6,q,U,o(11,21),U,8,y,7,o(.86,1.51)),g>10&&n(C+S*16,q,7,o(7,13),8,6,y,7,o(.68,1.09))}if((g+S)%3===1&&g!==10){n(C-S*12,M,5,1.5,61,-.5,y,5,1.66);for(let D=-1;D<=1;D++)R(C-S*19,M+D*19,o(10,16),y,o()>.5)}}const x=-348+S*170;n(x,489,206,25,105,-17,0,9,1.32,0,!0),n(x,486,192,1.29,73,8,0,4,.863),n(x+S*27,480,93,13,49,8,0,3,.846,0,!0),n(x+S*27,479,108,2.48,56,21,0,9,1.62);for(let g=0;g<5;g++){const M=x+S*(g*36-77);n(M,572,6,14,92,-10,0,9,.86),g%2&&R(M+10,583,41,.01,!1),n(M,524,2.1,12,2.1,8,0,5,.81),n(M,524,2.4,1.61,2.4,20,0,6,1.1)}}for(const S of[184,-977]){const y=2*(55+.012*(S+1150));n(-348,S,y,4,12,6,0,9,1.16,0,!0);for(const x of[-1,1])n(-348,S+x*5.68,y,1.37,.63,10,0,5,.98)}return a.plot(gt.x,gt.z,2.36*gt.a,2.36*gt.b,0,11),a.plot(gt.x,gt.z,1.73*gt.a,1.73*gt.b,0,69),i+=al(a,n,(S,y,x,g)=>m(S,y,x,g)||!b.vacant(S,y,x,g)),{zones:l,buildings:i,obstructed:r,levels:a.levels}}function cl(){const a=[],e=[],o=[];for(let s=0;s<3;s++){const l=s*2.094,d=a.length/3,p=Math.sin(l),f=Math.cos(l);for(const[r,i]of[[0,0],[1,0],[0,1],[1,1]]){const n=(r-.5)*1.32,c=s===2?(i-.57)*1.08:0;a.push(p*n+f*c,s===2?.11+(i-.5)*.39:i-.5,f*n-p*c),o.push(r,i)}e.push(d,d+1,d+2,d+2,d+1,d+3)}const t=new Ae;return t.setIndex(e),t.setAttribute("position",new A0(a,3)),t.setAttribute("uv",new A0(o,2)),t}function fl(a){return new y0({side:Dt,uniforms:a,vertexShader:`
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
    ${Vs}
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
    }`})}const na=`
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
}`,Mn=`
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
`+Vs+Mr+ci+`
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
}`,kn=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler2DShadow cityDepth;
uniform vec3 sun;
varying vec4 clip;
varying vec3 wp,N,building;
`+Vs+`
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
}`;function dl(){const a=new lr(.612,0),e=a.attributes.position,o=new Map,t=[],s=[],l=L();for(let f=0;f<e.count;f++){l.fromBufferAttribute(e,f);const r=l.toArray().join(",");o.has(r)||(o.set(r,o.size),t.push(l.x,l.y,l.z)),s.push(o.get(r))}a.dispose();const d=new Ae,p=new A0(t,3);return d.setIndex(s),d.setAttribute("position",p),d.setAttribute("normal",p),d}function ul(a,e,o,t,s,l,d){const p=new l1(e.levels,Ut,Ut,B1);p.generateMipmaps=!0,p.minFilter=O1,p.magFilter=$1,p.needsUpdate=!0,d.cityRoof.value=p;const f=Math.min(t.shadowSize,3072),r=ms(f,7310,28400,s),i=Array.from({length:3},()=>new Io(0,0,1,0)),n=new y0({vertexShader:na,fragmentShader:Mn,uniforms:{...d,cityDepth:{value:r.map},cityProjection:{value:r.matrix},pitch:{value:1/f},sun:d.solar,toCity:{value:new ir().setFromMatrix4(new E0().makeRotationFromQuaternion(a.quaternion)).transpose()},runway:{value:Qs},departing:{value:i}}}),c=new y0({vertexShader:na,fragmentShader:kn,uniforms:n.uniforms}),h=new C0,u=new C0,b=[],m=new Ns(1,1,1),v=new Ei(.5,.5,1,16),w=dl(),z=new E0,k=L(),A=new k0,R=L(0,1,0),S=L();for(const T of e.zones.values())for(let C=0;C<T.length;C++){const D=T[C],q=O=>Math.max(O[4]+Math.min(30,O[1]*.32),Math.min(O[3],O[5])*.23),U=C===0||C===4,j=U?q:([,,,O,$,K])=>Math.max(Math.min(O,$),Math.min($,K),Math.min(O,K));if((U||C===1)&&D.sort((O,$)=>j($)-j(O)),!D.length)continue;const I=new Ae,N=C===3?w:C===4?v:m;N.index&&I.setIndex(N.index);for(const O of["position","normal"])I.setAttribute(O,N.attributes[O]);N.attributes.uv&&I.setAttribute("uv",N.attributes.uv);const P=new a1(new Float32Array(D.length*4),4);I.setAttribute("parcel",P);const F=new s1(I,n,D.length);let E=0;for(const[O,$,K,G,W,B,Y,t0,a0,p0,H]of D){if(z.compose(k.set(O,$,K),A.setFromAxisAngle(R,Y),S.set(G,W,B)),t0>=9||t0===4||W<2&&t0>=6){const X=z.elements;X[1]-=(O*X[0]+K*X[2])/Qe,X[9]-=(O*X[8]+K*X[10])/Qe}H&&(z.elements[9]+=H*B),F.setMatrixAt(E,z),P.setXYZW(E++,t0,a0,p0,+(C===4))}F.computeBoundingBox(),C===3&&F.boundingBox.expandByScalar(20),F.boundingSphere=F.boundingBox.getBoundingSphere(new ja),F.castShadow=U||C===3,F.renderOrder=16+C,h.add(F);const _={mesh:F,lod:C,heights:U||C===1?Float32Array.from(D,j):null};if(b.push(_),U){const O=new s1(I,c,0);O.instanceMatrix=F.instanceMatrix,O.count=F.count,O.boundingSphere=F.boundingSphere,u.add(O),_.proxy=O}}const y=el(h,new y0({vertexShader:na,fragmentShader:Mn,uniforms:n.uniforms,defines:{CIVIC:1},side:Dt})),x=new _0(y.geometry,new y0({vertexShader:na,fragmentShader:kn,uniforms:n.uniforms,defines:{CIVIC:1}}));u.add(x),r.draw(o,h,L(-1500,0,-900),l);const g=fl(n.uniforms),M=cl();for(const{mesh:T,lod:C}of b)if(C===3){T.material=g;const D=T.geometry;D.deleteAttribute("normal"),D.setAttribute("position",M.attributes.position),D.setAttribute("uv",M.attributes.uv),D.setIndex(M.index)}return a.add(h),u.matrixAutoUpdate=!1,{mirror:u,update(T,C){if(h.visible=T.lengthSq()<38e3**2,u.visible=h.visible&&T.y<2600,!h.visible)return;x.visible=y.geometry.boundingSphere.distanceToPoint(T)<2400;let D=0;if(T.y<4800)for(const q of C.craft){if(q.death||q.waiting||q.takeoff==null||D>=i.length)continue;const{x:U,y:V,z:j}=q.p,I=V-To(U,j)-8.31,N=I/Math.max(.09,l.y);i[D++].set(U-l.x*N,j-l.z*N,.33+.052*I,1-n0.smoothstep(I,14,118))}for(;D<i.length;)i[D++].w=0;u.matrix.copy(a.matrixWorld),u.matrixWorldNeedsUpdate=!0;for(const{mesh:q,lod:U,proxy:V,heights:j}of b){const I=U===2?825:U===1?2370:U===3?2490:38e3,N=q.boundingBox.distanceToPoint(T);q.visible=N<I;const P=U===1?q:V;if(!P||!q.visible||V&&!u.visible)continue;const F=Math.max(0,(N-240)*(V?.015:.004));let E=0,_=j.length;for(;E<_;){const O=E+_>>>1;j[O]<F?_=O:E=O+1}P.visible=E>0,P.count=E}}}}function ze(a,e,o,t,s,l,d=[0,0,0],p=!0){const f=l/(e?1.5:1.9),r=e?15934498:12854326,i=16774879;a.at(o,t,s,d,()=>{const n=(u,b,m)=>L(l*(u-.5),m*l*48e-5,f*(b-.5)),c=(u,b,m,v,w,z)=>a.face([n(u,b,z),n(u,v,z),n(m,v,z),n(m,b,z)],w);function h(u,b,m,v=0){const w=(z,k)=>n(u+Math.sin(z)*k*f/l,b-Math.cos(z)*k,3);for(let z=0;z<5;z++){const k=z*Z/5+v;a.face([w(k,m),w(k-.2*Math.PI,.382*m),n(u,b,3),w(k+.2*Math.PI,.382*m)],e?16768834:i)}}if(c(0,0,1,1,r,0),e){h(1/6,.25,.15);for(const[u,b]of[[10,2],[12,4],[12,7],[10,9]])h(u/30,b/20,.05,Math.atan2(5-u,b-5))}else{for(let u=1;u<13;u+=2)c(0,u/13,1,(u+1)/13,i,1);c(0,0,.4,7/13,1124440,2);for(let u=0;u<9;u++)for(let b=0;b<6-u%2;b++){const m=(b+.5+.5*(u%2))*.4/6,v=(u+1)*.054;p?h(m,v,.026):c(m-.01,v-.017,m+.01,v+.017,i,3)}}})}const za=[-1,1],at=15526882,Sa=2105639,de=4474442,st=11054257,h1=12223295,Aa=1053724,so=[Math.PI/2,0,0];function hl(a,e){const o=e?13351840:st,t=e?5522492:4276549,s=e?13515296:12683577;a.coat(()=>{a.barrel(0,0,[[-6.3,.91],[-6.1,1.18],[-5.6,1.18],[-5.16,1.74],[-4.53,2.02],[-3.14,2.09],[-2.07,1.81],[-1.99,1.59],[-1.85,1.79],[-.62,1.93],[.83,1.81],[1.24,1.7]],(l,d)=>l===6?Aa:d%9?t:de,28,!0),a.barrel(0,0,[[1.08,1.72],[1.34,1.86],[1.74,1.85],[2.04,1.77],[2.22,1.7]],(l,d)=>d%7===0?s:t,28)},je.foil),a.coat(()=>{for(const[l,d,p]of[[-6.33,1.08,.15],[-5.8,1.26,.22],[-2.04,1.76,.12],[.92,1.84,.13],[1.86,1.86,.07],[2.27,1.85,.15],[3.72,1.94,.11],[4.81,2.06,.12]])a.tube(0,0,l,d,p,o,24);a.tube(0,0,3.38,1.66,3.55,de,24),a.tube(0,0,5.14,1.25,.18,st,24),a.tube(0,0,5.26,.9,.14,Aa,24)},je.satin),a.coat(()=>{a.barrel(0,0,[[2.25,1.73],[2.42,1.92],[3.65,1.92],[3.97,2.09],[4.71,2.09],[4.95,1.93]],(l,d)=>l===2&&d%3===1?st:at,28)},je.ceramic);for(let l=0;l<14;l++)a.at(0,0,0,[0,0,Z*l/14],()=>{a.box(0,1.94,3.04,.048,.054,1.27,st),a.box(0,2.09,4.21,.18,.16,.22,l%3?de:Sa),a.coat(()=>{a.beam([0,1.93,-1.16],[0,1.85,.83],.046,l%2?st:h1),a.box(0,1.84,1.3,.31,.12,.48,l%4?de:h1),a.box(.07,1.88,-1.62,.16,.18,.32,h1)},je.satin),l%2===0&&a.tube(0,1.78,5.02,.156,.47,de,8)});for(const l of za){const d=(l<0?.19:-.32)+(e?.13:0);a.box(l*2,0,1.6,1.04,.56,.59,de),a.at(2.23*l,0,1.61,[d,0,0],()=>{a.box(4.54*l,0,0,9.16,.085,e?1.47:1.28,st);const p=e?6:5,f=8.92/p;for(let r=0;r<p;r++){const i=l*(.12+f*(r+.5));a.coat(()=>a.box(i,0,0,f-.047,.113,e?1.41:1.22,r%3?2568266:3225678),je.cells);for(let n=1;n<4;n++)a.box(i+l*f*(.25*n-.5),0,0,.014,.119,1.24,10132370);a.box(i-l*f*.5,0,0,.028,.14,1.27,h1)}for(const r of za)a.box(l*4.53,0,r*(e?.73:.64),9.14,.11,.039,14407362)}),a.tube(1.21*l,1.21,-.37,.236,.91,Sa,10,so),a.tube(1.21*l,1.72,-.37,.184,.11,h1,12,so),a.beam([l*1.4,.7,-2.72],[l*2.47,1.48,-2.27],.17,o),a.tube(l*2.47,1.48,-2.27,.32,.82,de,10),a.box(l*1.91,.35,-.72,.095,.61,.86,s)}a.tube(0,1.89,.06,.54,.32,de,18,so),a.tube(0,2.075,.06,.49,.13,st,18,so),a.coat(()=>a.tube(0,2.16,.06,.414,.076,at,18,so),je.ceramic),a.box(0,1.922,3,.985,.053,.71,at),ze(a,e,0,1.95,3,.83,[0,0,0],!1),a.beam([-.82,1.94,-3.36],[-2.87,2.5,-4.12],.065,st),a.tube(-2.87,2.5,-4.12,.24,.7,6318667,10,[0,1.57,0])}function pl(a,e){const o=e?12136737:4741491;a.coat(()=>{a.fair([[-15.24,.47,-.49,.52],[-14,1.5,-1.26,1.34],[-11.85,2.31,-1.8,2.05],[-9.44,2.57,-2.06,2.38],[-7.15,2.65,-2.14,2.49],[-6.3,2.68,-2.14,.24],[9,2.67,-2.01,.24],[10.12,2.67,-1.89,2.25],[12.48,2.33,-1.56,2.18]],(t,s)=>!t||s>=5?de:at,.79,16,2);for(const t of za){const s=e?8.6:10.75;a.plate([[1.7,-8.5],[4,-.93],[s,8.22],[s,10.69],[6.1,10.09],[1.78,10.55]].map(([l,d])=>[l*t,d]),-1.81,-1.2,Sa,.052),a.plate([[1.85,-7.1],[3.82,-.4],[s-.23,8.45],[s-.23,10.27],[5.8,9.79],[1.8,10]].map(([l,d])=>[l*t,d]),-1.48,-.97,at,.055),a.fair([[6,.22,.03,.65,0,t*1.74],[9,1.12,.04,2.46,0,t*2.17],[13.1,1.04,.64,2.26,0,t*2.21]],(l,d)=>d===4?de:at,.75,12)}},je.ceramic),a.barrel(0,1.98,[[-11.74,.91,.39],[-10.56,1.79,.98],[-9.91,1.89,1.12],[-8,1.46,.78],[-7.19,.85,.46]],(t,s)=>t===0||t===1?Aa:at,16,!0),a.box(0,2.63,-10.39,.14,1.04,1.12,at),a.box(0,.35,1.5,4.94,.48,15.93,Sa);for(const t of za)a.box(2.51*t,.68,1.52,.27,1.86,16.19,at),a.box(2.23*t,1.52,1.52,.32,.08,16.12,de),a.at(3.54*t,.82,1.55,[0,0,-t*.39],()=>{a.box(0,0,0,2.16,.18,15.87,at);for(let s=0;s<7;s++)a.coat(()=>a.box(0,.105,-6.81+s*2.26,1.96,.08,2.2,s===2?st:13685971),je.satin)}),a.beam([t*5.25,-.93,9.48],[t*9.08,-.93,9.81],.085,de),a.tube(1.31*t,-.64,12.81,1,1.87,de,12),a.tube(1.31*t,-.64,13.78,.86,.21,Aa,12),a.box(2.75*t,1.44,10.19,.69,.39,1.33,o),a.at(t*(e?2.28:0),1.86,11.45,[0,0,e?t===1?1.18:Math.PI-1.18:Math.PI*.5],()=>{(e||t===1)&&a.plate([[0,-4.49],[5.57,-.21],[5.65,2.6],[.09,1.5]],-.26,.26,de,.1)});ze(a,e,e?-5.9:-6.8,-.96,7.91,2.42,[0,0,0],!1),a.coat(()=>a.tube(0,1.08,3.1,1.44,9.63,st,20),je.foil);for(const t of[-1.78,1.04,4.72,7.92])a.tube(0,1.08,t,1.49,.22,de,20);a.tube(0,1.01,-4.09,1.93,1.95,st,16,so),a.tube(0,2.06,-4.09,1.64,.51,at,16,so),a.tube(0,2.37,-4.09,1.18,.13,de,16,so)}const xe=2304305,m0=4278609,N0=9474186,no=13224124,X0=6776930,ro=14983485,zt=new Te(2.2,2.45,2.7),St=new Te(4.1,1.76,.38),ra=new Te(.52,3,6.8),V1=new Te(8,.19,.037),lo=[-1,1],Uo=[Math.PI/2,0,0];function ml(a,e,o){const t=e?14371369:14323765,s=e?6976107:8028548,l=ot,d=920,p=l+d/2;a.box(0,-53,p,466,77,d,m0),a.box(0,115,p,452,78,d,m0),a.box(0,25,l+d,388,110,24,s),a.box(0,-14,p,365,1,d,6053211),a.box(0,73,p,370,9,d,xe);for(const f of lo){a.box(196*f,27,p,42,108,d,m0),a.box(178*f,32,p,17,79,d,s),a.box(122*f,4,l,32,38,20,N0),a.box(131*f,15,l+2,26,83,20,s),a.box(f*112,-11,p,8,7,d,t);for(let r=0;r<12;r++){const i=l+38+76*r;if(a.box(f*123,23,i,92,4,72,m0),a.box(f*123,29,i,82,9,65,xe),a.box(f*83,29,i,3,3,61,r%3?zt:ro),a.beam([f*147,16,i-34],[f*84,67,i-34],7,s,8),a.box(f*51,66,i,9,4,50,zt),a.box(f*31,-13.26,i,1,.21,65,t),!!o){a.box(125*f,-9,i,55,11,52,3619905),a.box(f*158,1,i,17,33,61,xe),a.box(f*120,18,i,92,3,63,6120288),a.box(f*115,15,i,81,1.3,53,s),a.box(f*101,13.8,i,8,1.6,31,r%4?St:ra),a.box(f*77,19.7,i,2,4.5,72,t),a.box(f*80,21,i,1,1,28,St),a.box(f*168,39,i,5,21,66,2106668);for(let n=0;n<6;n++)a.box(f*80,29,i-30+12*n,3,11,1.4,s),a.box(f*(83+n*5.5),54+n*2,i,4,4,71,m0);a.box(f*162,24,i-31,31,96,8,s),a.beam([f*144,-14,i-31],[f*114,34,i-31],6,N0,6),a.beam([f*121,23,i-29],[f*76,70,i-29],8,m0,8),a.beam([f*89,67,i-31],[f*39,61,i-31],7,N0,6);for(let n=0;n<3;n++)a.tube(f*(46+n*5),62,i,1.35,76,n===1?t:X0,8),a.box(f*(13+16*n),67,i,14,6,68,m0),a.box(f*(8+13*n),62,i-27,9,4,6,n===0?zt:s),a.box(f*25,-13.25,i+23*n-24,1.05,.24,4,ra),a.box(f*70,-13.2,i+21*n-25,1,.4,3,St);if(r%3===2){a.box(f*57,51,i,51,6,15,t);for(let n=0;n<5;n++)a.box(f*(39+5*n),48,i+2,2.3,2.3,11,m0,[0,0,.64]),a.box(f*(36+5*n),49,i-7.6,1.9,5,1,ro,[0,0,.64]);a.box(f*36,50,i+8,6,2,1.6,St),a.tube(f*71,45,i,1.35,12,N0,8,Uo),a.box(f*71,38,i,14,4,7,X0),a.box(f*71,37,i+4,11,1,.5,zt)}a.box(f*12,-13.38,i,6,.19,74,2041388),a.box(f*12,-13.23,i,.52,.23,71,N0),a.box(f*13.6,-13.23,i,.35,.23,71,N0),a.box(f*2.5,-13.36,i,.42,.23,70,no),a.box(f*34,-13.37,i,1.35,.24,67,no),a.box(f*48,-13.25,i-5,19,.35,1.7,no,[0,-f*.42,0]),a.box(f*42,-13.3,i+8,12,.3,2.6,t);for(let n=0;n<4;n++)a.box(f*18,-13.23,i+5*n-24,3.4,.21,.47,n===3?ro:no),a.box(f*44,-13.21,i+4.3*n+13,8,.295,1.6,n%2?xe:ro,[0,-f*.46,0]);a.box(f*77,-12,i,4,4,61,xe),a.box(f*69,-10,i,3.1,9,8,t),r%2===0&&(a.box(f*95,-6,i,12,14,34,X0),a.tube(f*95,-2,i,5,35,N0,10))}}for(let r=0;r<11;r++)a.box(f*(13+r*19),78,l-4,15,3,5,r%3?zt:V1),a.box(f*(7+r*10),-13,l+12,4,1,19,no);a.box(f*110,30,l+3,2,65,3,ra),a.box(f*59,64,l,99,3,4,ra);for(let r=0;r<8;r++)a.box(f*151,3+8*r,l-5,9,5,9,r%2?V1:m0);o&&ze(a,e,f*82,29,l+34,15,[Math.PI/2,0,f*Math.PI/2])}if(o){for(let f=0;f<26;f++)a.box(0,-13.189,l+f*34+10,1.1,.38,17,ro);for(let f=1;f<13;f++){const r=l+76*f-74;a.box(0,66,r,179,6,5,s),a.box(0,61,r,84,6,5,m0),a.box(0,59,r-3.3,43,1.3,1.2,St)}}}function kr(a){const e=[];for(const o of lo){for(let t=0;t<3;t++)e.push([o*(72+t*139),0,a?2375:2520,t===2?48:60]);for(let t=0;t<2;t++)e.push([o*(125+t*112),-106,a?2300:2460,40]);e.push([o*(a?602:502),12,a?1770:2110,62])}return e}function xl(a,e,o,t,s,l,d){const p=d?24:12;a.at(e,o,t,[0,0,0],()=>{a.coat(()=>a.lathe(0,0,[[-5*s,s],[-3*s,1.42*s],[-1.4*s,s],[-.7*s,.79*s],[0,s],[-.09*s,.79*s],[-.62*s,.61*s]],f=>f===2?m0:f>3?X0:N0,p,!1),je.satin),a.tube(0,0,-.4*s,.7*s,.11*s,l?new Te(13,1.7,.48):new Te(3,9,22),p);for(let f=0;f<(d?7:2);f++)a.tube(0,0,-(1.24+f*.3)*s,s*(1+f*.08),s*.11,f===4?ro:m0,p);if(d)for(let f=0;f<16;f++){const r=f*Z/16;a.box(s*.944*Math.cos(r),s*.944*Math.sin(r),-s*.32,s*.141,s*.25,s*.63,X0,[0,0,r])}})}function Ya(a,e,o,t,s,l,d){a.at(e,o,t,[0,0,0],()=>{a.fair([[-238,41,-78,7],[-88,59,-93,s*.63],[96,77,-99,s],[182,29,-73,67]],m0,.4,12,2);for(let p=0;p<6;p++){const f=73+13*(p%3),r=s*(.29+p*.121);if(a.hull([[-94+p*15,f*.74,r,r+22],[13,f,r,r+28],[149,f*.73,r-16,r+26]],p===4?d?8464672:2175569:no),a.box(0,r+7,-96+p*15,f*1.5,4,6,xe),l)for(let i=0;i<16;i++)a.box((i-7.5)*f*.09,r+8,-100+p*15,f*.066,2.5,2,i%5?St:m0)}for(const p of lo)if(a.box(p*80,s*.82,40,29,s*.44,41,N0),a.box(p*82,s*1.11,40,6,s*.27,8,m0),a.box(p*82,s*1.254,40,5,5,5,V1),a.tube(p*112,s*.811,47,22,49,N0,10,[0,Math.PI/2,0]),l)for(let f=0;f<7;f++)a.box(p*93,s*.65,35+f*11,8,61,6,f%2?xe:X0);a.tube(0,s*1.09,51,15,.36*s,N0,10,Uo),a.tube(0,s*1.247,51,34,11,m0,12,Uo),a.box(0,s*1.36,51,4,.22*s,4,no),a.box(0,s*1.47,51,5,6,5,V1)})}function vl(a,e,o,t,s,l,d){const p=i0(12569+o*608+t),f=o?38:17;for(let c=0;c<3;c++){const h=e[c],u=e[c+1],b=k=>k[5]+t*k[1]*(o?.91:.978),m=b(u)-b(h),v=Math.hypot(m,u[0]-h[0]),w=Math.atan2(m,u[0]-h[0]),z=Math.max(1,Math.round(v/(o?189:141)));a.at((b(h)+b(u))*.5,0,(h[0]+u[0])*.5,[0,w,0],()=>{if(!c){a.box(0,-12,0,f+30,47,v*.9,l),a.box((16+f*.5)*t,-12,0,6,6,v*.63,zt);return}const k=o?74:83;a.box(-t*8,-3,0,2*f+47,k+8,v+3,xe),a.box(t*f,-k*.44,0,61,17,v,m0),a.box(t*(f+6),k*.43,0,51,12,v,N0);const A=v/z;for(let R=0;R<z;R++){const S=A*(R+.5)-v*.5,y=A*p(.71,.97),x=f+p(9,19);a.box(t*x,6,S,24,42,y,m0),a.box(t*(x+12),9,S,4,10,y*.84,xe),a.box(t*(x+15),10,S,4,3.7,y*.76,(c+R)%3?zt:St);const g=(R+t+c)%3===0;g&&(a.tube(t*(x+7),-2,S,37,47,N0,12,[0,Math.PI/2,0]),a.tube(t*(x+32),-2,S,28,9,l,12,[0,Math.PI/2,0]),a.tube(t*(x+37),-2,S,18,7,m0,10,[0,Math.PI/2,0]));for(const M of lo){const T=p(35,79);a.box((x-13)*t,M*(k/2+5),S,T,22,y,(R+3*c)%7===0?d:R%3?X0:N0),a.box((x-27)*t,M*66,S+12,T+5,p(18,34),y*.56,R%4?m0:l)}if(s){for(let M=-3;M<=3;M++){const T=S+M*y/7;a.box((x+17)*t,8,T,6,17,p(2,6),R%2?m0:X0),a.box((x-8)*t,57,T,49,p(4,19),p(7,12),p()>.46?N0:xe),a.box((x+18)*t,-27,T,12,p(7,21),9,M%2===0?X0:xe)}a.box((x+12)*t,37,S-A*.41,27,32,14,l),a.beam([(x+7)*t,-51,S-y*.49],[(x+20)*t,36,S-y*.214],7,N0,9),g||a.box((x+23)*t,-12,S,9,8,y*.54,X0)}}})}const r=e[1],i=r[5]+t*r[1]*.51;a.box(i,r[2]+8,r[0]+115,76,61,176,X0);const n=t===1?134:81;a.tube(i,r[2]-n*.5,r[0]+108,5,n,m0,7,Uo),a.tube(i,r[2]-n,r[0]+108,6,7,V1,7,Uo);for(let c=0;c<3;c++)a.box(i,r[2]-n*(.32+.178*c),r[0]+108,13,11,52-c*9,c===1?l:N0),a.box(i,r[2]-n*(.32+.178*c),r[0]+86+c*4,6,4,9,zt)}function bl(a,e){const o=new e0(84,955+a),t=o.rand,s=a?12696742:12896454,l=a?9971485:2570323,d=a?ro:11482917,p=(r,i)=>i===6?m0:i===2&&r%4===1?l:i===0||i===4?X0:s;if(o.fair([[-1500,234,-135,150],[-880,424,-202,223],[280,493,-261,231],[980,491,-243,238],[2020,450,-190,188],[2230,319,-158,113]],p,a?.62:.36,24,2),ml(o,a,e),e){const r=o.tile;o.tile=5.4;for(const i of lo)o.beam([i*122,4,ot],[i*99,4,ot-36],3.1,m0,6),o.beam([i*122,-11,ot],[i*99,3,ot-35],1.4,N0,3.2),o.box(99*i,5,ot-32,19,3,12,m0),o.box(99*i,6.6,ot-32,21,.4,2,ro);o.at(-99,11.9,ot-32,Uo,()=>hl(o,a)),o.at(99,8.52,ot-32,[0,-.23,0],()=>pl(o,a)),o.tile=r}const f=[];for(const r of lo){const i=a?[[-2670,24,-28,14,.2,417],[-2380,120,-99,87,.2,379],[-1760,205,-127,111,.2,396],[-1160,278,-141,183,.2,455],[-230,293,-188,155,.2,477],[930,258,-141,171,.2,469],[1420,217,-110,122,.2,492],[1660,97,-74,94,.2,598]]:[[-2450,46,-73,19,.25,293],[-2300,130,-109,110,.3,343],[-1600,175,-117,129,.25,371],[-1040,224,-146,153,.2,380],[560,212,-164,163,.25,422],[1330,193,-127,144,.23,414],[1760,145,-117,132,.25,470],[2010,83,-78,97,.24,502]];for(const c of i)c[5]*=r;if(f.push([i,r]),o.fair(i,p,a?.64:.31,e?24:12,e?3:1),a){for(const c of[-1,1]){const h=(u,b)=>u===1||u===5?l:b===2?s:X0;o.fair([[-1830,21,0,19,0,463*r],[-1220,124,21,124,0,664*r],[-721,158,4,115,0,845*r],[-90,157,-31,72,0,926*r],[712,150,-82,62,0,858*r],[1380,111,-55,36,0,727*r],[1620,42,-26,28,0,599*r]].map(([u,b,m,v,w,z])=>[u,b,Math.min(c*v,c*m)+c*99,Math.max(c*v,c*m)+c*99,w,z]),h,.67,16,e?4:2)}for(let c=0;c<17;c++){const h=-1220+151*c,u=910-230*(h/1230)**2;o.beam([r*479,0,h],[r*u,95,h+179],32,c%5?m0:d,54),o.beam([r*u,95,h],[r*u,-105,h+60],32,m0,45),o.box(r*u,8,h,55,31,91,l)}}else{o.hull([[-1510,54,-25,42,.3,r*581],[-815,112,-87,4,.24,r*690],[1060,92,-88,17,.2,r*701],[1620,66,-32,19,.25,r*550]],l),o.box(r*621,-31,0,167,69,2270,xe);for(let c=0;c<12;c++){const h=-1e3+c*181,u=r*(c%4===0?738:711);if(o.hull([[h,60,-112,12,.25,u],[h+28,90,-142,34,.2,u],[h+137,94,-147,33,.19,u],[h+161,72,-124,22,.26,u]],c%5===0?d:s),o.box(u,-56,h+165,171,72,21,X0),o.box(u+r*92,-41,h+75,4,15,122,l),o.box(u+r*95,-41,h+87,6,5,87,c%4?zt:St),e)for(let b=0;b<8;b++)o.box(u+r*91,-84,h+25+b*15,13,31,8,X0)}}const n=a?731:605;o.box(r*(n-60),12,110,154,107,2620,xe);for(let c=0;c<20;c++){const h=-1270+c*136,u=(n+60*Math.sin(c/20*Math.PI))*r;if(o.box(u,37,h,86,19,131,c%6?N0:d),o.box(u,-27,h,114,26,132,c%3?m0:X0),o.box(u,5,h,58,58,132,m0),o.box(u+r*32,9,h,9,3,102,c%3?zt:St),e){for(let b=0;b<10;b++)o.box(u+r*38,-9,h+11*b-55,28,t(5,19),t(3,9),b%2?N0:m0),o.box(u+r*32,9,h+11*b-55,11,5,2,xe);o.box(u+r*21,55,h,27,17,115,l),o.tube(u+r*20,65,h,6,147,m0,8)}}for(let c=0;c<17;c++){const h=-1440+c*181,u=r*(a?478:406),b=130+36*Math.sin((c+1)*.191);if(o.hull([[h,97,80,b,.31,u],[h+32,128,71,b+31,.18,u],[h+167,120,66,b+25,.22,u]],c%7===0?l:s0(s,t(.61,1.1))),o.box(u+r*56,b+27,h+96,27,9,112,c%4?l:d),e)for(let m=0;m<5;m++)o.box(u-r*51,b+31,h+44+23*m,t(61,114),t(5,21),18,m%3?X0:m0)}for(let c=0;c<5;c++)o.box(r*301,117,-2249+139*c,107,39,120,c===2?l:N0),o.box(r*280,138,-2249+139*c,31,5,128,d);o.coat(()=>o.tube(r*231,-177,464,75,3160,N0,12),je.satin);for(let c=0;c<14;c++){const h=-864+203*c;if(o.box(r*220,-237,h,192,58,149,c%4===0?l:m0),o.box(r*220,-271,h,156,16,136,X0),o.box(r*217,-280,h,105,6,7,St),e)for(let u=0;u<5;u++)o.box(r*217,-284,h+21*u-47,116,19,11,m0)}(a||r>0)&&Ya(o,r*(a?484:339),175,a?210:780,a?220:355,e,a),!a&&r<0&&Ya(o,-358,173,1190,166,e,a)}o.hull([[-2451,159,-139,-69],[-2201,230,-197,-68],[-1390,239,-221,-60],[1110,161,-358,-147],[2100,124,-217,-66]],(r,i)=>i===6?l:s),o.hull([[-2413,155,77,108],[-2250,221,82,180],[-1120,262,87,241],[116,233,158,257],[1600,259,175,275],[2040,201,93,145]],(r,i)=>i===2?l:s);for(let r=0;r<19;r++){const i=-2040+r*212,n=i<-1e3?190+(i+2040)*.052:i>1500?259-(i-1500)*.26:251+i*.015,c=161+t(-25,28);o.box(0,n-26,i,c*2,72,198,r===4||r===15?d:s),o.box(0,n+9,i,111,13,205,l);for(const h of lo)if(o.box(h*132,n+9,i,52,22,153,m0),o.box(h*132,n+22,i,33,5,117,X0),e)for(let u=0;u<8;u++){const b=t(3,23);o.box(h*t(88,157),n+25+b/2,i-80+21*u,t(22,65),b,t(6,21),t()>.5?N0:xe)}}a&&Ya(o,0,259,1020,318,e,a);for(const r of Ys("carrier",a)){const{x:i,y:n,z:c}=r;o.box(i,n-17,c,120,39,101,m0),o.tube(i,n-5,c,34,21,no,12,Uo)}o.box(0,144,-2393,181,56,28,l),ze(o,a,0,143,-2407.7,72,[-Math.PI/2,Math.PI,0],e),o.box(0,285,-655,233,24,149,X0),ze(o,a,0,298,-655,204,[0,0,0],e);for(const r of lo){const i=r*(a?975:787);o.box(i,0,0,64,173,318,l),ze(o,a,i+r*33,0,0,219,[Math.PI/2,0,-r*Math.PI/2],e),o.box(r*275,-4,2210,252,194,76,m0)}for(const[r,i,n,c]of kr(a))xl(o,r,i,n,c,a,e);for(const[r,i]of f)vl(o,r,a,i,e,l,d);return o}const E1=12040373,W1=14801866,G0=4344400,Ot=1646373,Se=8422282,r1=12417592,po=12333862,_a=new Te(4,9,19),Ht=new Te(15,1.5,.55),zr=new Te(2.3,1.65,.86),en=[Math.PI/2,0,0],Ct=[-1,1];function Na(a,e){return a==="carrier"?kr(e):a==="frigate"?fi[e].map(([o,t,s,l])=>[o,t*Is(e),s,l]):a==="interceptor"?di[e]:a==="special"?Ct.map(o=>e?[o*32,0,61,6]:[o*24,2,83,8]):a==="heavy"?e?[[-1.6,.08,4.4,.96],[1.6,.08,4.4,.96]]:[[-3,.1,7.8,.93],[3,.1,7.8,.93]]:a==="jet"?Ct.map(o=>[o*.95,0,e?8.7:7.95,.595]):[]}function tn(a,e,o,t,s,l,d){a.at(e,o,t,[0,0,0],()=>{if(a.coat(()=>a.lathe(0,0,[[-4*s,s*.77],[-2.7*s,s*1.11],[-1.12*s,s],[-.78*s,s*.87],[-.59*s,s],[-.08*s,s*.85],[0,s*.8],[-.07*s,s*.61],[-.52*s,s*.58]],p=>p===0||p===3||p===6?Se:G0,d?20:8,!1),je.satin),a.tube(0,0,-.21*s,s*.665,.14*s,l?Ht:_a,12),!!d){for(let p=0;p<14;p++){const f=p*Z/14;a.box(s*.93*Math.cos(f),s*.93*Math.sin(f),-.44*s,s*.06,s*.16,s*.79,p%3?Se:r1,[0,0,f])}for(let p=0;p<4;p++)a.tube(0,0,(-1.41-p*.27)*s,1.117*s,.091*s,p===2?r1:E1,16)}})}function Sr(a,e,o){const t=[[-2,.04,.52,.65],[-1,.63,.51,1.34],[0,.756,.59,1.64],[1.3,.64,.4,1.42],[2.1,.05,.68,.89]];a.at(0,.12,e,[0,0,0],()=>{if(a.fair(t.map(([s,l,d,p])=>[s,l+.11,d-.45,p-.134]),Ot,.86,o?16:8,1),a.coat(()=>a.fair(t,5654585,.95,o?24:8,o?3:1),je.metal),o)for(const[s,l]of[[1,-1],[2,.37],[3,1.36]]){const d=t[s][3];a.lathe(0,.67,[[l-.027,t[s][1]+.025,d-.623],[l+.036,t[s][1]+.025,d-.623]],G0,20,!1)}})}function gl(a,e){const o=new e0(5.2,123+a),t=a?5792359:10660014,s=a?po:2440020,l=a?8.2:7.5;o.fair([[-10.9,.021,-.36,-.31],[-8.63,.56,-.62,.12],[-5.1,1.04,-.71,.86],[-2.4,1.67,-.86,1.01],[1.6,2.31,-.54,.84],[4.5,1.97,-.46,.77],[l-1,1.3,-.41,.43]],(d,p)=>d?p===6?G0:t:Se,.58,e?20:8,e?3:1),Sr(o,-4.37,e);for(const d of Ct){const p=(f,r,i,n)=>o.plate(f.map(([c,h])=>[d*c,h]),r,i,n,.21);if(o.fair([[-4,.34,-.21,.14,0,1.42*d],[-3.13,.69,-.71,.51,0,1.43*d],[1,.88,-.97,.93,0,1.09*d],[l-1,.64,-.67,.72,0,.95*d]],(f,r)=>f===0&&r<1?Ot:r===6?G0:t,.59,e?16:8,1),o.box(1.5*d,-.06,-3.61,.71,.65,.12,Ot,[.26,d*.53,0]),p(a?[[1.5,-3],[7.08,4.34],[6.75,5.2],[1.48,5.86]]:[[1.23,-4],[7.6,2],[7.34,3.58],[1.43,5.48]],-.135,.19,t),p([[1.71,3.4],[4.4,6.55],[4.2,7.6],[1.54,7.1]],-.25,-.075,Se),a&&p([[1.04,-5.2],[3.8,-2.57],[3.44,-1.9],[1.08,-2.38]],.11,.25,Se),o.at(1.68*d,.35,3.22,[0,0,d*1.08],()=>{p([[0,-1.16],[2.98,2.4],[2.86,3.64],[.1,3.23]],-.114,.102,t),p([[2.54,2.12],[2.98,2.41],[2.87,3.64],[2.49,3.56]],-.118,.105,s)}),e){o.box(d*4.4,.17,a?5.25:4.21,4,.035,.06,Ot,[0,d*(a?.11:.315),0]),o.box(d*3.06,.19,2,.04,.023,3.48,G0),ze(o,a,d*4.47,.208,a?3.55:2.68,1.61);for(let f=0;f<6;f++)o.box(d*1.79,.62,1.1+f*.181,.58,.169,.09,G0);o.tube(d*2.04,.33,6.19,.09,2,Ot,6),o.box(d*(a?7:7.52),.11,a?4.55:2.21,.098,.093,.25,d<0?Ht:_a)}}for(const d of Na("jet",a))tn(o,...d,a,e);return o}function yl(a,e){const o=new e0(5.1,1902+a),t=a?8598321:14538181,s=a?r1:2175810,l=e?24:8;o.fair(a?[[-7,.28,-.09,.04],[-4,2,-.71,.87],[-1,3.11,-1.14,1.09],[2.4,2.35,-.97,.82],[3.7,1.49,-.7,.78]]:[[-9,.29,-.23,.11],[-6,.82,-.61,.52],[-2,1.62,-.94,1.15],[3.8,1.58,-1.13,.97],[6.38,.51,-.48,.53]],(d,p)=>p===6||p===4?G0:d===1?s:t,.56,l,e?2:1),Sr(o,a?-1.91:-2.1,e);for(const d of Ct)if(a?(o.fair([[-4,.14,-.06,.16,0,d*1.5],[-2,2.84,-.53,.54,0,d*4.2],[.2,3.97,-.81,.87,0,d*5.18],[2.65,2.4,-.33,.94,0,d*6.04],[5,.25,.56,1.42,0,d*7.64]],(p,f)=>f===0?r1:f===2&&p===1?W1:p===2?s:t,.74,l,e?3:2),o.plate([[3*d,-2],[7*d,-1.44],[7*d,1.23],[4*d,2]],.26,.94,t,.31),o.tube(d*7.46,.67,2.72,.31,4.6,Ot,l)):(o.plate([[1*d,-3],[9.8*d,3.3],[9.9*d,5.31],[1*d,3.7]],-.42,.24,t,.14),o.fair([[-7.8,.41,-.32,.09,0,d*3],[-4,1.03,-.76,.93,0,d*3],[-1,1.31,-1.02,1.21,0,d*3],[4,1.22,-1.21,1.47,0,d*3],[6,.86,-.97,1,0,d*3]],(p,f)=>p===1?po:f===2?t:s,.52,l,1),o.plate([[d*5,-.28],[d*6.65,.91],[d*6.8,4.75],[d*5,4.45]],.13,.32,po),o.at(d*3.27,.71,2.8,[0,0,d*.99],()=>o.plate([[0,-2],[3*d,1.92],[3.3*d,3.89],[0,2.5]],-.14,.14,s,.12)),o.tube(d*9.21,.02,3.32,.206,5.78,G0,l)),e){ze(o,a,a?d*5.3:d*5.76,a?.957:.337,a?.01:2.64,1.32);for(let p=0;p<6;p++)o.box(d*(a?4:3),a?.92:1.4,1.06+p*.191,.85,.15,.089,G0);o.box(d*(a?7.54:9.25),a?.68:.05,a?5.04:6.26,.17,.17,.16,d===1?Ht:_a)}for(const d of Na("heavy",a))tn(o,...d,a,e);return o}function wl(a,e){const o=new e0(15,870+a),t=e?32:12,s=a?11837571:12763322,l=a?10036505:2572377;o.fair([[-83,6,-4,6],[-44,20,-15,14],[8,22,-15,19],[49,21,-14,17],[68,14,-7,11]],(d,p)=>p===2?l:s,.55,t,2);for(const d of Ct){if(o.box(d*19,0,11,29,12,49,G0),a){for(const p of Ct)o.at(0,0,-9,[0,0,d*p*.61],()=>{if(o.fair([[-48,2,-1,2,0,d*68],[-18,11,-5,7,0,d*61],[16,15,-6,9,0,d*43],[42,14,-7,7,0,d*27]],(f,r)=>f===2||r===6?l:s,.63,t,1),o.tube(d*66,0,-38,2,43,r1,8),o.tube(d*66,0,-60,1.8,5,Ht,8),e)for(let f=0;f<17;f++)o.box(d*(60-f*1.41),7,-19+2.7*f,15,1.9,1.35,G0,[0,-d*.43,0])});o.tube(d*32,0,25,10,49,l,12)}else{o.lathe(d*24,2,[[-69,4],[-42,11],[32,12],[66,9]],p=>p===1?Se:l,t);for(let p=0;p<6;p++){const f=p*15-43;o.tube(24*d,2,f,12.64,4,s,t),o.box(32*d,-6,f,13,22,14,p===2?po:s),e&&o.box(39*d,-3,f,2,6,11,Ml)}o.box(d*16,-18,12,8,7,90,G0)}for(let p=0;p<9;p++)o.box(d*(9+p*.83),9,-56+p*5,3,3.5,2,zr)}if(a){o.tube(0,0,-73,19,11,Ht,t);for(let d=0;d<3;d++)o.lathe(0,0,[[-62+18*d,29],[-58+18*d,31],[-56+18*d,24],[-63+18*d,23],[-62+18*d,29]],d===1?r1:G0,t,!1)}else o.box(0,21,14,16,19,36,l),o.hull([[-23,12,24,28],[14,24,24,35],[41,10,21,32]],W1),o.box(0,30,-15,26,3,4,Ot);o.box(0,20,-29,26,15,21,Se),ze(o,a,0,27.6,-29,22,[0,0,0],e);for(const d of Na("special",a))tn(o,...d,a,e);return o}const Ml=new Te(.2,2,4);function kl(a,e){const o=new e0(8),t=a?po:3691125;o.tube(0,0,0,6,9,G0,10,en),o.hull([[-6,3,-2,5],[-2,6,-4,5],[5,5,-3,3]],t);for(const s of Ct)o.tube(s*3,1,-7,1.52,13,E1,8),o.tube(s*3,1,-13,.94,8,G0,8),o.tube(s*3,1,-17,1.26,.9,a?Ht:_a,8);return o}function zl(a,e){const o=hi(a,e),t=Is(a);for(const s of Ys("frigate",a))o.beam([s.x*.49,0,s.z],[s.x,s.y/t-6,s.z],19,G0,31),o.tube(s.x,s.y/t-9,s.z,13,9,Se,10,en),o.box(s.x,s.y/t-12,s.z,19,9,28,a?po:W1);if(e)for(const s of Ct){const l=s*(a?244:138),d=a?-182:251;o.box(l,a?79:47,d,a?85:56,a?29:8,a?59:34,Se),ze(o,a,l,a?94:51.4,d,a?73:48)}return o}function Sl(a,e){const o=ui(a,e);return e&&ze(o,a,a?-2.87:-6.22,a?.36:.081,a?-1:2.93,1.58),o}function zn(a,e,o){const t=new e0(18),s=(l,d,p,f,r=16)=>t.tube(0,l,0,d,p,f,r,en);if(!o){s(-11,20,9,G0),s(-5,15,5,E1),s(0,9,6,Ot);for(const l of Ct)t.box(l*17,-7,0,7,16,17,l===1?Se:po);return ze(t,a,17,1.1,0,6.8),t}s(-93,107,36,G0,12),s(-74,82,22,E1),s(-40,51,68,G0),s(0,41,79,Ht),s(52,47,23,Se),s(80,27,53,po),s(138,7,86,E1),s(182,5,6,Ht);for(let l=0;l<6;l++){const d=Z*l/6;t.at(0,0,0,[0,d,0],()=>{if(t.hull([[19,16,-77,131],[49,14,-80,98],[78,9,-92,-9]],l%2?W1:10104352),t.box(0,11,62,5,78,6,Ht),l===0&&(t.box(0,-11,78,26,17,2,G0),ze(t,a,0,-11,79.15,22,[Math.PI/2,0,0])),e)for(let p=0;p<7;p++)t.box(0,-33+p*8,67,16,3,4,G0)}),s(57+l*9,47-l*2,3,l%3?Se:zr)}return t}function Al(a){const e=new e0(1.7);for(const t of[-1,0,1]){const s=t*1.86,l=t?2.18:-4.78,d=t?.419:.336,p=d-2.28;e.beam([s*.83,-.43,l-.37],[s,p,l],.166,W1,.166,8),e.beam([s*.78,-.53,l+.76],[s,p+.24,l],.114,Se,.114,6);for(const f of Ct)e.tube(s+f*.15,p,l,d,.19,Ot,16,[0,Math.PI/2,0]),e.tube(s+f*.15,p,l,d*.47,.212,Se,12,[0,Math.PI/2,0])}const o=e.mesh(new C0,a).geometry;return o.setAttribute("access",new Lo(new Uint8Array(o.attributes.position.count).fill(150),1,!0)),o}const Tl={carrier:bl,frigate:zl,interceptor:Sl,heavy:yl,special:wl,jet:gl,battery:(a,e)=>zn(a,e,!1),node:(a,e)=>zn(a,e,!0),mount:kl},Ss=a=>["carrier","frigate","special","node"].includes(a);function*Rl(){for(const[a,e]of Object.entries(Tl))for(const o of["node","battery"].includes(a)?[1]:[0,1])for(const t of["mount","battery","node"].includes(a)?[!0]:[!1,!0])yield{type:a,side:o,fine:t,build:e}}function Cl(a,e){const{type:o,side:t,fine:s,build:l}=a,d=l(t,s).mesh(new C0,e).geometry;return o==="frigate"&&d.scale(1,Is(t),1),d}const Za=L(),p1=L(),$o=L(),Ho=L(),Ta=L(),q1=L(),Ja=new qi,Xt={position:L(),velocity:L(),jolt:0};function Pl(a){const e=new _0(a);return e.castShadow=!0,a.computeBoundingSphere(),tr(e)}function Sn(a,e,o,t,s=0){p1.subVectors(e,a.p),$o.subVectors(o,a.velocity);const l=$o.length();if(!l)return t;$o.divideScalar(l);const d=-p1.dot($o);if(d<-a.radius||d>l*t+a.radius||p1.lengthSq()-d*d>a.radius**2)return t;p1.applyQuaternion(a.inv),$o.applyQuaternion(a.inv);const p=l*t,f=a.shell?.obstruction(p1,$o,p,s)??p;return f<p?f/l:t}function on(a,e,o,t){if(Math.min(e.y,e.y+o.y*t)>850)return t;const s=6/Math.max(1,o.length());let l=o.y<0?Math.max(0,(850-e.y)/o.y):0;for(;l<t;l+=s){if(Ho.copy(e).addScaledVector(o,l),Ho.y<-97||a.obstructed(Ho.x,Ho.y,Ho.z))return l;if(Ho.y>850&&o.y>=0)break}return t}function Dl(a,e){return!a.shell||e.p.distanceToSquared(a.p)>(a.radius+22)**2?0:(Xt.position.subVectors(e.p,a.p).applyQuaternion(a.inv),Xt.velocity.subVectors(e.velocity,a.velocity).applyQuaternion(a.inv),Xt.jolt=0,a.shell.contact(Xt),Xt.jolt&&(e.p.copy(Xt.position).applyQuaternion(a.q).add(a.p),e.velocity.copy(Xt.velocity).applyQuaternion(a.q).add(a.velocity)),Xt.jolt)}function El(a,e){const o=a.pilot.p;for(const s of a.vessels)s.death||!s.shell||s.p.distanceToSquared(o)>(s.radius+180)**2||(Ta.subVectors(o,s.p).applyQuaternion(s.inv),q1.subVectors(e,s.p).applyQuaternion(s.inv),s.shell.clip(Ta,q1),e.copy(q1).applyQuaternion(s.q).add(s.p));Za.subVectors(e,o);const t=on(a.plan,o,Za,1);t<1&&e.copy(o).addScaledVector(Za,Math.max(.19,t-.09))}function ql(a,e){const o=a.pilot.p;Ja.origin.copy(o),Ja.direction.copy(e);for(const t of a.vessels)if(!(t.death||!t.shell||Ja.distanceSqToPoint(t.p)>t.radius**2)&&(Ta.subVectors(o,t.p).applyQuaternion(t.inv),q1.copy(e).applyQuaternion(t.inv),t.shell.obstruction(Ta,q1,14e3)<14e3))return!0;return o.y<800&&on(a.plan,o,e,4e3)<4e3}function jl(a,e,o){const t=new ji(.48,1.055,192,12);t.rotateX(-Math.PI/2);const s=[];function l(){const b=new y0({transparent:!0,blending:lt,side:Dt,depthWrite:!1,forceSinglePass:!0,uniforms:{age:{value:0},noise:{value:e}},vertexShader:`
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
      }`}),m=new _0(t,b);return m.renderOrder=5,a.add(m),s.push(m),m}const d=new s1(new Ns(1,.18,1.68),o,720),p=d.geometry,f=new Float32Array(3*p.attributes.position.count);for(let b=0;b<f.length;b++)f[b]=.287;p.setAttribute("color",new Lo(f,3)),d.instanceMatrix.setUsage(Xe),d.frustumCulled=!1,a.add(d);const r=i0(845),i=Array.from({length:139},()=>({dir:L(r(-1,1),r(-1,1),r(-1,1)).normalize().multiplyScalar(r(.21,1.25)),axis:L(r(-1,1),r(-1,1),r(-1,1)).normalize(),r:r(.31,1.17)})),n=new E0,c=L(),h=new k0,u=L();return function(m){d.count=0;let v=0;for(const w of m.waves)if(w.live&&w.p.distanceToSquared(m.pilot.p)<2e4**2){const z=s[v++]??l();z.visible=!0;const k=w.age/w.ttl;z.position.copy(w.p),z.quaternion.copy(w.q),z.rotateZ(.42),z.rotateX(.28),z.scale.setScalar(w.size*(.03+.95*Math.pow(k,.67))),z.material.uniforms.age.value=k}for(;v<s.length;v++)s[v].visible=!1;for(const w of m.blasts){if(!w.live||w.kind||w.p.distanceToSquared(m.pilot.p)>Fl(w.size)**2)continue;const z=w.age/w.ttl;for(let k=0;k<16&&d.count<720;k++){const A=i[(Math.floor(w.seed*17)+k)%i.length];c.copy(w.p).addScaledVector(A.dir,w.size*(.01+2.23*z)),h.setFromAxisAngle(A.axis,w.age*(A.r*4+1)+w.seed),u.setScalar(w.size*.048*A.r*(1-z*z)),d.setMatrixAt(d.count++,n.compose(c,h,u))}}d.visible=d.count>0,d.instanceMatrix.needsUpdate=d.visible}}const Fl=a=>Math.min(12e3,1600+a*16),xo=L(),An=L(),Tn=L(),qt=L(),Rn=L(),Ll=L(),Ul=L(),{min:m1,max:Wo}=Math,es=a=>Array.from({length:a},()=>({live:!1,p:L(),velocity:L()})),v0=a=>a&&!a.death&&!a.waiting;class Vl{constructor(e){this.plan=e,this.rng=i0(87341),this.time=this.tick=this.index=this.fx=this.fired=this.flash=this.hit=this.streak=this.damage=0,this.shield=100,this.next=this.respawn=this.lost=this.eliminations=this.intercepts=0,this.lastHurt=this.lastKill=-10,this.pulses=es(620),this.blasts=es(310),this.waves=es(12),this.inheritMotion=!0,this.target=null,this.ruptures=[],this.quake=0}burst(e,o,t=0,s=null){const l=this.blasts[this.fx++%this.blasts.length];return l.live=!0,l.size=o,l.kind=t,l.seed=this.rng(0,76),l.p.copy(e),s?l.velocity.copy(s).multiplyScalar(.28):l.velocity.setScalar(0),l.age=0,l.ttl=t?.28:o>80?this.rng(2.5,4.2):this.rng(1.1,2),l}wave(e){const o=this.waves.find(t=>!t.live)??this.waves[0];o.live=!0,o.age=0,o.p.copy(e.p),o.q=e.q,o.ttl=e.type==="carrier"?8.4:e.type==="frigate"?4.6:2.8,o.size=e.type==="carrier"?7100:e.type==="frigate"?1760:613,e.p.distanceTo(this.pilot.p)<o.size*2.7&&(this.quake=1)}destroy(e,o=!1){if(!e.death)if(e.hp=0,e.death=this.time||.001,e===this.pilot?(this.lost++,this.respawn=5,this.flash=0,this.shield=0):(o&&(this.eliminations++,this.lastKill=this.time),e.side&&e.airborne&&!e.surface&&this.intercepts++),e.type==="carrier"||e.type==="frigate"||e.type==="node"||e.type==="special"){const t=e.type==="carrier";this.ruptures.push({a:e,age:0,next:0,delay:t?2.3:e.type==="frigate"?1.15:.4}),e.breaking=!0,this.burst(e.p,t?404:130)}else this.burst(e.p,e.type==="battery"?48:29,0,e.velocity)}explosions(e){this.quake=Math.max(0,this.quake-e*.63);for(const o of[this.blasts,this.waves])for(const t of o)t.live&&((t.age+=e)>t.ttl&&(t.live=!1),t.p.addScaledVector(t.velocity,e));for(let o=this.ruptures.length-1;o>=0;o--){const t=this.ruptures[o],s=t.a,l=s.type==="carrier",d=l?1:s.type==="frigate"?.24:.081;if(t.age+=e,t.age>t.delay){s.breaking=!1,this.wave(s);for(let p=0;p<(l?32:14);p++)qt.set(this.rng(-430,430),this.rng(-145,190),this.rng(-1920,1920)).multiplyScalar(d).applyQuaternion(s.q).add(s.p),this.burst(qt,d*this.rng(490,1060)).velocity.subVectors(qt,s.p).multiplyScalar(this.rng(.04,.37));this.burst(s.p,d*1740,1),this.ruptures.splice(o,1)}else t.age>=t.next&&(qt.set(this.rng(-490,490),this.rng(-213,260),3910*(t.age/t.delay-.5)).multiplyScalar(d).applyQuaternion(s.q).add(s.p),this.burst(qt,this.rng(210,630)*d),t.next+=.045)}}hurt(e,o,t=!1,s=e.p){if(!(!v0(e)||this.time<e.grace)){if(e===this.pilot){if(this.time-this.lastHurt<.29)return;this.lastHurt=this.time,this.damage=.65;const l=m1(this.shield,o);this.shield-=l,o-=l}else t&&(this.hit=.22,this.streak++),e.side&&(e.type==="node"||e.type==="special")&&(t?e.breach=this.time+6:(!e.breach||this.time>e.breach)&&(o=Math.min(o*.16,Math.max(0,e.hp-e.maxHp*.55)))),e.airborne&&this.time<e.field&&(o*=.62),e.airborne&&this.rng()<.26&&(e.breakUntil=this.time+this.rng(.7,1.67));e.hp=Wo(0,e.hp-o),e.hp<=0?this.destroy(e,t):e!==this.pilot&&this.burst(s,e.airborne?9:t?25:13,1)}}select(e){const o=this.pilot,t=e?.origin??o.p,s=e?.direction??Rn.set(0,0,-1).applyQuaternion(o.q);let l=null,d=1/0;for(const p of this.units){if(!p.side||!v0(p))continue;xo.subVectors(p.p,t);const f=xo.dot(s);if(f<0||f>6900)continue;if(p.shell){if(!p.giant){const h=p.type==="node"?67:0;xo.y+=h;const u=xo.dot(s),b=p.radius*.5+Math.min(90,f*.031);if(xo.lengthSq()-u*u<b*b&&f<4180&&f*.74<d){l=p,d=f*.74;continue}}const c=Sn(p,t,Ul.copy(s).multiplyScalar(Y1).add(p.velocity),1.65);c<1.65&&c*Y1<d&&(l=p,d=c*Y1);continue}const r=(p.airborne?12:p.radius*.62)+m1(75,f*.038),i=(xo.lengthSq()-f*f)/(r*r);if(i>1||f>3740)continue;const n=i*385+f*.72-(p===this.target?78:0);n<d&&(l=p,d=n)}this.target=l}pulse(e,o,t,s,l=!1){const d=this.pulses[this.index++%this.pulses.length],p=e===this.pilot,f=p?Y1:l?1510:pi;d.live=!0,d.p.copy(o),d.side=e.side,d.owner=e,d.player=p,d.age=0,d.large=l,d.stop=null;const r=Ll.copy(s);if(t&&!t.giant){An.subVectors(t.velocity,e.velocity);for(let n=0;n<2;n++)r.copy(s).addScaledVector(An,o.distanceTo(r)/f)}if(!p){const n=r.distanceTo(o)*(l?.037:e.airborne?.023:.027);r.add(xo.set(this.rng(-n,n),this.rng(-n,n),this.rng(-n,n)))}d.velocity.subVectors(r,o).setLength(f).add(e.velocity),d.ttl=l?5.7:p?1.42:1.54;for(const n of this.vessels){if(n===e||!v0(n)||!n.shell)continue;const c=Sn(n,d.p,d.velocity,d.ttl);c<d.ttl&&(d.stop=n,d.ttl=c)}const i=on(this.plan,d.p,d.velocity,d.ttl);return i<d.ttl&&(d.stop=null,d.ttl=i),d.force=p?22:l?16:e.airborne?4:6,d}release(e){const o=this.pilot,t=this.target;if(this.next=this.time+.172,Tn.set(this.fired++%2?5.07:-5.07,-.28,-2).applyQuaternion(o.q).add(o.p),t&&!t.giant)qt.copy(t.p),t.type==="node"&&(qt.y+=67);else{const s=e?.direction??Rn.set(0,0,-1).applyQuaternion(o.q);qt.copy(e?.origin??o.p).addScaledVector(s,t?Math.max(24,t.p.distanceTo(o.p)-t.radius*.36):1630)}this.pulse(o,Tn,t,qt),this.flash=.068}travel(e,o){const t=m1(e.ttl,o);let s=t,l=null;const d=this.bySide[1-e.side];for(let p=0;p<d.length;p++){const f=d[p];if(!v0(f)||f.shell)continue;const r=f.radius*(f.airborne?e.player?1.37:.93:1),i=f.p.x-e.p.x,n=f.p.y-e.p.y,c=f.p.z-e.p.z;if(Math.abs(i)>r+92||Math.abs(n)>r+92||Math.abs(c)>r+92)continue;const h=e.velocity.x-f.velocity.x,u=e.velocity.y-f.velocity.y,b=e.velocity.z-f.velocity.z,m=Wo(0,m1(s,(i*h+n*u+c*b)/Wo(.1,h*h+u*u+b*b)));(i-m*h)**2+(n-m*u)**2+(c-m*b)**2<r*r&&(s=m,l=f)}if(e.p.addScaledVector(e.velocity,s),e.age+=s,e.ttl-=t,l||e.ttl<=0){e.live=!1;const p=l??e.stop;v0(p)&&p.side!==e.side?this.hurt(p,p===this.pilot?e.force*1.41:e.force,e.player,e.p):e.stop&&this.burst(e.p,10,1)}}fight(e,o,t){this.flash=Wo(0,this.flash-e),this.hit=Wo(0,this.hit-e),this.damage=Wo(0,this.damage-e),this.respawn||(this.time-this.lastHurt>5&&(this.shield=m1(100,this.shield+e*7)),(this.tick%4===0||o.firing&&this.time>=this.next)&&this.select(t),o.firing&&this.time>=this.next&&this.release(t));for(const s of this.pulses)s.live&&this.travel(s,e);this.explosions(e)}}const $t=[[-6.15,.492,.389,.512],[-5.72,.716,.436,.851],[-5.19,.828,.491,1.277],[-4.63,.919,.531,1.703],[-4.2,.972,.571,1.949],[-3.88,.996,.591,2.067],[-3.46,1.018,.598,2.128],[-2.871,1.019,.625,2.141],[-2.341,.982,.648,2.049],[-1.849,.928,.671,1.862],[-1.26,.855,.674,1.545],[-.954,.749,.661,1.261]],As=$t.length-1,Ts=a=>$t[a+1][0]-$t[a][0],ia=(a,e)=>($t[a+1][e]-$t[a][e])/Ts(a);function Cn(a,e){if(!a)return ia(0,e);if(a===As)return ia(As-1,e);const o=ia(a-1,e),t=ia(a,e);return o*t<=0?0:2*o*t/(o+t)}function Il(a){let e=0;for(;e<As-1&&a>$t[e+1][0];)e++;const o=(a-$t[e][0])/Ts(e);return $t[e].map((t,s)=>t+($t[e+1][s]-t)*o*o*(3-2*o)+o*(1-o)*Ts(e)*((1-o)*Cn(e,s)-o*Cn(e+1,s)))}const Pn=n0.smoothstep;function jt(a,e,o=0){const[,t,s,l]=Il(a),d=Math.cos(e),p=Math.sin(e);return L((t+o)*d*Math.pow(1.012/(d*d+.012),.053),s+(l-s+o)*p*Math.pow(1.024/(p*p+.024),.101),a)}const fe=(a,e)=>Array.from({length:a+1},(o,t)=>e(t/a,t)),_e=1842461,ae=3289907,ut=7103318,ts=10985104,Ko=8947323,x1=13223093;function _l(){return Pt(1024,256,a=>{a.fillStyle="#272624",a.fillRect(8,16,98,225),a.fillStyle="#ebe4cf",a.font="bold 59px Helvetica Neue, Arial",a.fillText("7",38,117),a.fillRect(33,146,48,9),a.fillRect(33,163,48,9),a.fillStyle="#262626",a.font="600 56px Helvetica Neue, Arial",a.fillText("CANOPY   RELEASE",136,68),a.font="500 37px Helvetica Neue, Arial",a.fillText("PUSH   TO   UNLOCK",139,138),a.fillText("LIFT   HANDLE   FULLY",139,184),a.fillRect(137,218,572,6),a.beginPath(),a.moveTo(750,86);for(const[o,t]of[[893,86],[893,34],[1010,125],[893,217],[893,168],[750,168]])a.lineTo(o,t);a.closePath(),a.fill();const e=i0(147);for(let o=0;o<1470;o++)a.clearRect(e(0,1024),e(0,242),e(1,8),e(1,4))})}function Nl(a,e){const o=new C0,t=new e0(4.8),s=new e0(2.3),l=new e0;a.add(o);const d=fe(66,u=>fe(64,b=>jt(-6.15+u*5.196,b*Math.PI)));s.surface(d,16777215,!1,!1);const p=(u,b,m)=>{const v=(w,z,k,A)=>t.beam(u.clone().addScaledVector(b,w).toArray(),u.clone().addScaledVector(b,z).toArray(),k,A,k,8);v(-.005,.0012,m,ae),v(.0011,.003,m*.76,Ko)};function f(u,b,m,v,w){const z=[-.013,.007,.012,.009,.014,m*.86,m,m,m*.81,.013,.009,.011,.006,-.014],k=[-1,-.985,-.928,-.839,-.8,-.715,-.64,.64,.715,.8,.84,.937,.987,1],A=[ae,_e,ut,_e,Ko,v,v,v,ts,_e,ut,_e,ae],R=k.map((S,y)=>fe(60,x=>{const g=x*Math.PI;return jt(u(g)+S*b,g,z[y])}));if(t.surface(R,S=>A[S],!1,!1,.975),w)for(let S=7;S<=53;S+=2){const y=S*Math.PI/60;for(const x of[-1,1]){const g=u(y)+x*b*.477,M=jt(g,y,m),T=M.clone().sub(jt(g,y,0)).normalize();p(M,T,.0092)}}}f(u=>-3.791-.121*Math.sin(u),.087,.029,3289910,!0),f(u=>-2.453+.21*Math.sin(u),.115,.047,7697258,!0),f(()=>-6.096,.052,.019,ae,!1),f(()=>-1.02,.06,.026,ae,!1);const r=fe(18,(u,b)=>fe(48,m=>{const v=m*Math.PI,w=-2.404+.21*Math.sin(v);return jt(n0.lerp(w,-.989,u),v,b===12?.018:.025)}));t.surface(r,(u,b)=>u===11?ae:u===12?Ko:b<9||b>38?ut:b===9||b===38?ae:x1,!1,!1);const i=fe(40,u=>{const b=(1-u)*Math.PI;return jt(-2.453+.21*Math.sin(b),b,-.045)});t.surface([i,i.map(u=>u.clone().add(L(0,0,.065)))],ae,!1,!1);const n=[.046,.008,-.029,-.066].map((u,b)=>fe(46,m=>{const v=(1-m)*Math.PI;return jt(-2.453+.21*Math.sin(v)-[.087,.102,.082,.054][b],v,u)}));t.surface(n,u=>[ut,_e,ae][u],!1,!1,.965),t.face(i.map(u=>u.clone().add(L(0,0,.061))),3618868);for(const[u,b,m]of[[-.036,.037,ae],[-.078,.014,ut],[-.095,.007,_e]])t.hose(fe(27,v=>{const w=v*Math.PI;return jt(-2.474+.197*Math.sin(w),w,u).toArray()}),b,m,10,42);for(const u of[-1,1]){t.at(.331*u,1.925,-2.309,[.193,0,-.438*u],()=>{t.barrel(0,0,[[-.091,.037],[-.08,.047],[-.031,.049],[-.021,.066],[.081,.075]],x=>x===0?ut:x===2?_e:Ko,14,!0);for(const x of[-.054,.054])t.tube(x,0,-.024,.007,.014,ts,8)});const b=fe(12,x=>[u*(.49+.13*x),1.789-.111*x,-2.41+.141*x]);t.hose(b,.016,ae,8,14);for(let x=0;x<4;x++){const[g,M,T]=b[1+x*3];t.tube(g,M,T-.01,.011,.015,x===1?ut:Ko,10)}const m=x=>u>0?x:Math.PI-x,v=x=>.252+.039*Pn(x,-5.95,-4.08)+.083*Pn(x,-3.65,-2.18),w=(x,g,M)=>jt(x,m(v(x)+g),M),z=[[-.455,-.038],[-.377,.034],[-.23,.079],[-.13,.083],[-.082,.079],[-.078,.076],[-.073,.083],[-.031,.078],[.004,.063],[.018,.038],[.025,.032],[.028,.021],[.04,.018],[.047,.008],[.049,-.014]],k=[ut,ts,x1,x1,ae,ae,x1,x1,Ko,ae,ut,_e,ae,_e],A=fe(62,x=>{const g=-6.087+x*5.088,M=z.map(([T,C])=>w(g,T,C));return u>0?M:M.reverse()});t.surface(A,(x,g)=>k[u>0?g:k.length-1-g],!1,!1,.982);for(let x=0;x<48;x++){const g=-5.657+x*.09,M=w(g,-.043,.081),T=L(u,.285,0).normalize();p(M,T,.0074)}const R=(x,g,M,T,C,D)=>{const q=fe(6,U=>{const V=x+(g-x)*U,j=fe(3,I=>w(V,M+(T-M)*I,C));return u>0?j:j.reverse()});t.surface(q,D,!1,!1)};R(-2.991,-2.763,-.182,-.098,.085,ae),R(-2.98,-2.774,-.176,-.104,.087,ut),R(-2.95,-2.787,-.163,-.117,.091,_e),R(-2.942,-2.812,-.15,-.123,.095,13208630);const S=u<0?-3.508:-2.74,y=fe(12,x=>fe(5,g=>w(S+x*.49,-.181+.081*(u>0?g:1-g),.087)));l.surface(y,16777215,!1,!1,.9,(x,g)=>[u<0?x/12:1-x/12,u<0?1-g/5:g/5])}const c=fe(29,u=>fe(38,b=>{const m=1-2*b,v=1-m*m,w=-5.978+1.741*u+.097*(1-v)*u,z=.494+.247*u,k=.466+.605*u+u*v*.094-(1-v)*(.031+.206*u),A=.011*Math.sin(17*b+3*u)*Math.sin(38*b-7*u)+.008*Math.sin(61*b+1.73*u);return L(z*m,k+Math.sin(Math.PI*u)*(A-.053),w)}));t.surface(c,(u,b)=>u===3||b===5||b===32?4671040:2566185,!1,!1);for(let u of[6,31,19])t.hose(c.map(b=>b[u].toArray()),.009,_e,6,29);for(const u of[-1,1])t.at(.39*u,.866,-4.759,[-.304,.115*u,-.146*u],()=>{t.box(0,0,0,.219,.031,.319,ae),t.box(0,.019,0,.188,.011,.296,_e);for(let b=0;b<11;b++)t.box(0,.026,-.125+b*.025,.17,.007,.009,6710627,[-.259,0,0])});t.mesh(o,e.rubber),l.mesh(o,e.label(_l(),!0),!1);const h=s.mesh(o,e.glass,!1);return h.renderOrder=80,{canopy:o,windshield:h}}function Bl(a,e){const o=[],t=[],s=[],l=[],d=[],p=[],f=L(0,0,1);function r(u,b,m,v,w,z,k,A,R){const S=L(v,w,z).normalize(),y=new k0().setFromUnitVectors(f,S);a.at(u,b,m,y,()=>{a.barrel(0,0,[[-.19,.113],[-.071,.151],[-.022,.14],[.006,.116],[.006,.084],[-.041,.073]],g=>[8881012,5592150,10457974,3223858,1119516][g],14),a.tube(0,0,-.04,.078,.009,1513241,12)});const x=o.length/3;for(const[g,M]of[[-1,0],[1,0],[1,1],[-1,1]])o.push(u,b,m),t.push(...S.toArray()),s.push(g,M),d.push(0);l.push(x,x+1,x+2,x,x+2,x+3),p.push({kind:k,s:A,lever:R})}for(const u of[-1,1])r(8.87*u,-.293,2.77,.15*u,1,0,"lift",1,u),r(8.87*u,-.931,2.77,.15*u,-1,0,"lift",-1,u),r(9.181*u,-.562,3.197,u,0,.066,"yaw",u,1),r(u*1.323,.325,-5.96,u,.14,-.28,"yaw",u,-1),r(u*.576,.341,-6.381,0,1,-.043,"pitch",1,-1),r(u*.576,-.518,-6.381,0,-1,-.043,"pitch",-1,-1),r(u*3.458,.798,2.02,0,1,0,"pitch",1,1),r(u*3.458,-.658,2.02,0,-1,0,"pitch",-1,1),r(u*2.216,.824,-3.935,u*.53,.27,-1,"retro",u,0);const i=new Ae,n=new A0(d,1).setUsage(Xe);i.setAttribute("position",new A0(o,3)),i.setAttribute("axis",new A0(t,3)),i.setAttribute("uv",new A0(s,2)),i.setAttribute("force",n),i.setIndex(l);const c=new y0({transparent:!0,depthWrite:!1,blending:lt,side:Dt,vertexShader:`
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
    }`}),h=new _0(i,c);return h.frustumCulled=!1,e.add(h),(u,b)=>{let m=!1;const v=u.angular,w=u.vector;for(let z=0;z<p.length;z++){const{kind:k,s:A,lever:R}=p[z],S=k==="lift"?-A*(w.y+v.z*R):k==="pitch"?-A*(w.y-v.x*R):k==="yaw"?-A*(w.x+v.y*R):w.z*2.3,y=n0.clamp(S-.041,0,1)*(.911+.086*Math.sin(61*b+z));y>.001&&(m=!0),n.array.fill(y,z*4,z*4+4)}h.visible=m,m&&(n.needsUpdate=!0)}}const re=15065039,le=11183774,S0=2632497,ie=1119516,g0=6382955,he=11184284,It=11940887,Dn=14701092,Co=15114310,Ol=10844232;function $l(a){return Pt(512,256,e=>{e.fillStyle="white",e.font="900 232px Helvetica Neue, Arial, sans-serif",e.fillText(a,5,209,370);for(let t=0;t<3;t++)e.fillRect(342+t*32,55,13,153);e.clearRect(0,112,470,9);const o=i0(6);for(let t=0;t<1600;t++)e.clearRect(o(0,512),o(0,240),o(1,5),o(1,4))})}const Rs=a=>-4.77+.963*(a-1.901)+.069*Math.pow(a-5.5,2),Ar=a=>2.675+.143*a+.38*Math.sin((a-1)*.58),Hl=a=>-.096*(a-3)+.088*Math.max(0,a-7.2)**2;function Jo(a,e,o=1){const t=n0.clamp((e-Rs(a))/(Ar(a)-Rs(a)),0,1),s=1.07-.072*a,l=(.026+1.56*Math.sqrt(t)*(1-t)+t*.052)*s;return Hl(a)+.15*s*Math.sin(t*Math.PI)+l*o*.61-.213*s}function Wl(a,e,o,t,s,l,d){const p=i0(417+a),f=(z,k,A=0)=>{const R=n(z,k);return[a*z,R+A,k]},r=Rs,i=Ar,n=Jo,c=[0,.012,.055,.144,.3,.56,.76,.933,1],h=[1.356,1.99,2.79,3.18,3.76,4.3,4.95,5.112,5.26,5.98,6.44,6.51,6.7,7.22,7.89,8.31,8.82,9.015],u=[S0,le,re,re,re,re,le,re,It,It,re,Dn,re,re,re,le,S0],b=h.map(z=>{const k=(y,x)=>{const g=n0.lerp(r(z),i(z),y);return L(a*z,n(z,g,x),g)},A=c.map(y=>k(y,1)),R=c.slice().reverse().map(y=>k(y,-1)),S=A.concat(R);return a>0?S:S.reverse()});e.surface(b,(z,k)=>{if(k<0||k===8||k===17)return ie;const A=Math.min(k,16-k);return A===0?S0:A===1?z%5===0?Co:g0:A===7&&z%3===0?g0:u[z]});const m=[3.61,4.55,5.23,6.51,7.71,8.68];for(let z=0;z<m.length-1;z++){const k=m[z]+.021,A=m[z+1]-.023,R=[k,k+.046,A-.068,A].map((x,g)=>{const M=i(x)+.038,T=n(x,M)-.046,C=.958-.071*(x-4)+(z===2?.26:0)+(g===3?-.12:0),D=[[0,.049],[.099,.117],[.28,.09],[.87,-.024],[1,-.066],[1,-.114],[.26,-.108],[0,-.031]];return(a<0?D.reverse():D).map(([q,U])=>L(a*x,T+U-.077*q,M+q*C))});e.surface(R,(x,g)=>g===4||g===-1?ie:x===1?z===2?It:z===4?g0:le:S0);const S=k+.081,y=i(S);o.beam(f(S,y-.74,.062),f(S,y+.53,-.038),.127,ie,.086),o.beam(f(S,y-.54,.111),f(S,y+.193,.014),.088,he,.07,8),o.beam(f(S,y-.48,.112),f(S,y-.12,.059),.121,g0,.08,8);for(let x=0;x<6;x++){const g=A-.15-.058*x;o.beam(f(g,i(g)-.213,.028),f(g,i(g)-.074,.024),.035,x===0?he:ie,.027)}}for(let z=3;z<h.length-1;z++){const k=h[z],A=r(k);for(const x of[.064,.32,.778]){const g=n0.lerp(A,i(k),x);o.beam(f(k,g-.066,.02),f(k,g+.029,.024),.039,ie,.02)}if(h[z+1]-k<.21)continue;const R=h[z+1]-.01,S=x=>f(x,r(x)+.026*(i(x)-r(x)),.012);o.beam(S(k+.011),S(R),.067,z===9?Dn:he,.037);const y=S(k+.112);o.tube(y[0],y[1]+.021,y[2]+.012,.029,.032,ie,6,[Math.PI/2,0,0])}for(let z=0;z<2;z++){const k=3.815+z*.649,A=-.431+.45*z,R=n(k,A);Ue(o,e)(a*k,R,A,[.052,0,-a*.135],()=>{e.fair([[-1.21,.07,-.22,.017],[-.792,.282,-.184,.107],[.77,.28,-.178,.088],[1.25,.105,-.22,-.017]],ie,.55,12,1);for(let S=0;S<13;S++)o.box(0,.129-S*.003,-.645+.107*S,.477,.046,.054,S%4?g0:le,[.51,0,0]);for(const S of[-1,1])o.tube(S*.245,.079,0,.031,1.47,z===0?g0:he,7)})}for(let z=0;z<3;z++){const k=4.87+z*.08,A=Array.from({length:7},(R,S)=>f(k,-.68+S*.61,.033));o.hose(A,z===1?.027:.034,z===1?Co:g0,6,7)}for(let z=0;z<24;z++){const k=p(3.56,8.4),A=n0.lerp(r(k),i(k),p(.19,.87));o.beam(f(k,A,.009),f(k,A+p(.061,.27),.012),p(.012,.067),p()>.51?S0:le,.013)}const v=8.85*a,w=n(8.85,2.67)-.086;e.fair([[-.091,.046,w-.111,w+.034,0,v-a*.16],[1.86,.219,w-.275,w+.193,0,v-a*.053],[2.735,.328,w-.312,w+.321,0,v],[3.541,.32,w-.252,w+.302,0,v],[4.286,.189,w-.078,w+.22,0,v],[4.494,.126,w-.04,w+.167,0,v]],(z,k)=>z===0?le:z===2&&k===2?It:z===3?S0:g0,.86,20),o.tube(v-a*.141,w-.037,.422,.062,2.693,S0),o.tube(v-a*.141,w-.037,-.931,.079,.279,he),o.tube(v-a*.141,w-.037,-1.52,.029,1.19,g0,8);for(let z=0;z<4;z++)o.tube(v,w+.065,4.018+z*.116,.224-z*.022,.074,ie,12);if(t.tube(v,w+.065,4.503,.066,.027,s0(a<0?16723211:4781505,5),12),t.box(v+a*.306,w+.08,3.063,.047,.044,.293,s0(a<0?16724231:5828294,3)),a>0){const z=new e0,k=6.798,A=1.46;for(let R=0;R<8;R++)for(let S=0;S<5;S++){const y=[[S/5,R/8],[(S+1)/5,R/8],[(S+1)/5,(R+1)/8],[S/5,(R+1)/8]];z.face(y.map(([x,g])=>L(...f(k+A*x,2.883-g*.767,.018))),ie,y)}z.mesh(s,l.label(d,!0),!1)}else for(let z=0;z<3;z++){const k=7.08+.294*z;for(let A=0;A<7;A++)o.beam(f(k+.042*A,1.99+.12*A,.012),f(k+.042*A+.042,2.115+.12*A,.012),.146,ie,.014)}e.fair([[-2.15,.079,-.03,.23,0,3.11*a],[-.139,.35,-.089,.69,0,3.25*a],[1.687,.385,-.194,.795,0,3.448*a],[3.752,.202,-.211,.57,0,3.69*a],[4.439,.078,-.178,.069,0,3.819*a]],(z,k)=>k===2?le:k===4?g0:re,.78,16),Ue(e,o,t)(3.411*a,.358,1.267,[0,0,-a*.578],()=>{const z=[[-.139,-1.406,3.93,.164],[.48,-.884,3.52,.151],[1.461,.378,2.712,.114],[1.558,.509,2.614,.109],[2.18,1.291,2.11,.081],[2.596,1.897,1.643,.074],[2.737,2.161,1.314,.061],[2.773,2.229,1.24,.049]],k=z.map(([A,R,S,y])=>[[0,0],[-.77,.036],[-1,.245],[-.871,.74],[-.16,1],[.16,1],[.871,.74],[1,.245],[.77,.036]].map(([x,g])=>L(x*y,A,R+g*S)));e.surface(k,(A,R)=>R===4||R===0||R===8?S0:R===3||R===5?g0:[g0,re,S0,It,re,le,ie][A]);for(let A=0;A<z.length-1;A++)for(const R of[-1,1]){const S=([y,x,g,M])=>[R*M*.86,y,x+g*.731];o.beam(S(z[A]),S(z[A+1]),.029,S0)}o.tube(0,2.762,2.937,.055,1.28,g0,8),t.tube(0,2.762,3.598,.047,.062,s0(16731931,5),8)})}function Kl(a,e,o,t){const s=Ue(e,o,t);s(2.12*a,.322,0,[0,0,0],()=>{o.barrel(0,0,[[-5.75,.126],[-3.7,.64],[-2.53,.798],[1.84,.937],[3.97,.932]],S0,24),e.fair([[-6.61,.072,.01,.234,.27,-a*.75],[-4.07,.57,-.412,.618,.42,-a*.31],[-2.66,.821,-.622,.856,.32,-a*.103],[-1.8,.82,-.637,.91,.27,0]],(l,d)=>d===2?re:d===4||d===0?It:le),o.barrel(0,0,[[-2.19,.86],[-1.67,.986],[.09,1.021]],(l,d)=>d%4===1?g0:S0,24);for(let l=0;l<12;l++){const d=l*Z/12;s(0,0,0,[0,0,d],()=>{o.tube(0,.981,-.907,.071,1.66,l%3?he:g0,8),o.box(.17,.968,-.773,.083,.083,1.4,g0)})}for(let l=0;l<6;l++)o.barrel(0,0,[[-1.69+l*.292,1.044],[-1.631+l*.292,1.044]],l%2?g0:S0,24,!1);e.barrel(0,0,[[-.03,1.025],[.168,1.122],[.643,1.122],[.666,1.111],[.92,1.11],[.94,1.09],[2.254,1.08],[2.39,.987]],(l,d)=>l===1||l===3?It:l<0||d<0?S0:d%6===0?le:re,24);for(let l=0;l<8;l++)s(0,0,0,[0,0,Z*l/8],()=>{o.box(0,1.087,1.522,.067,.043,1.43,g0),o.box(.166,1.054,1.986,.11,.078,.4,ie)});o.barrel(0,0,[[2.39,1],[2.48,1.095],[2.66,1.091],[2.752,.94],[3.29,.91],[3.66,.938],[3.81,1.053],[4.052,1.087],[4.174,1.046],[4.22,.918],[4.189,.799]],(l,d)=>[he,g0,S0,ie,S0,g0,d%4?g0:le,he,g0,ie][l],32);for(let l=0;l<20;l++)s(0,0,0,[0,0,Z*l/20],()=>{o.box(0,.971,3.219,.143,.147,1.173,l%3?S0:le,[0,0,-.1]),o.tube(.073,1.023,3.213,.036,1.103,l%4?he:Co,7),o.box(.043,1.051,3.913,.167,.088,.34,l%4?g0:re),o.box(-.039,1.084,2.556,.087,.067,.142,he),l%3===0&&o.hose([[-.02,1.05,2.611],[-.12,1.09,2.825],[-.17,1.025,3.371],[-.067,1.112,3.71],[0,1.056,3.87]],.039,l%2?9723951:g0,6,8),l%2===0&&t.box(.181,.946,3.521,.029,.034,.232,s0(16746300,2.31))});for(let l=0;l<3;l++)o.tube(0,0,2.934+l*.249,.973,.043,l===2?he:g0,28)})}function Gl(a,e,o){const t=new C0;t.position.set(2.12*o,.322,4.026),a.add(t);const s=new e0(2.89),l=new e0;s.barrel(0,0,[[-.13,.922],[.441,.948],[1.083,.804],[1.108,.739],[.746,.625]],S0,40);for(let d=0;d<20;d++){const p=d*Z/20;s.at(0,0,0,[0,0,p],()=>{const f=[[0,.987,.147],[.269,1.052,.161],[.582,.963,.144],[1.018,.861,.119],[1.14,.814,.09]].map(([r,i,n])=>[L(n,i-.054,r),L(n-.014,i,r),L(0,i+.026,r),L(-n+.014,i,r),L(-n,i-.054,r),L(-n,i-.114,r),L(n,i-.114,r)]);s.skin(f,(r,i)=>i===1||i===2?r===3?9995113:d%4?5066838:7763577:i===-1?he:S0),s.box(.083,.995,.283,.055,.097,.172,he),s.beam([-.02,1.035,.28],[-.02,.913,.918],.041,d%3?g0:12948830,.04,6)})}return Ma(l,0,0,1.105,.756,.676,!0),s.mesh(t,e.bell),l.mesh(t,e.arc,!1),t}function Ql(a,e,o,t,s,l){const d=Pt(128,128,f=>{const r=f.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"white"),r.addColorStop(.24,"#ffffff90"),r.addColorStop(.52,"#ffffff24"),r.addColorStop(1,"#ffffff00"),f.fillStyle=r,f.fillRect(0,0,128,128)}),p=new Fi(new Li({map:d,color:l,blending:lt,depthWrite:!1}));return p.position.set(e,o,t),p.scale.set(s,s,1),a.add(p),p}function Xl(a,e){const o=new e0(6.4),t=new e0(4.3),s=new e0,l=$l("07");o.fair([[-10.22,.18,-.29,-.083,.22],[-8.74,.54,-.398,.184],[-6.12,.986,-.586,.423],[-3.6,1.26,-.77,.628],[-1.63,1.366,-.872,.776],[1.19,1.34,-.957,.785],[3.396,1.24,-.767,.526],[4.67,.941,-.542,.305],[4.91,.74,-.41,.2]],(n,c)=>(n===2||n===3)&&c===2?null:n===0?S0:c===4||c===0?It:c===2?re:c===6?g0:le),o.box(0,.118,-3.73,1.83,.176,4.67,ie);for(const n of[-1,1])o.fair([[-6.132,.067,.187,.449,0,n*.541],[-4.711,.185,.222,.61,0,n*.693],[-3.517,.223,.224,.662,0,n*.805],[-1.614,.298,.24,.782,0,n*.814]],le,.62,12);o.box(0,.449,-1.755,1.656,.577,.287,S0),o.fair([[-2.13,.829,.36,1.21],[-.36,.846,.532,1.314],[.76,.72,.511,1.01],[2.52,.588,.34,.844],[4.04,.476,.247,.53]],(n,c)=>c===2?re:c%2?le:S0),o.fair([[-9.31,.074,.067,.083],[-6.09,.162,.415,.488],[-5.5,.18,.453,.541]],It);for(let n=0;n<14;n++){const c=n/14;t.box(0,1.063-.242*c,1.012+1.81*c,.73-.14*c,.058,.093,n%4?S0:g0,[.31,0,0])}const d=[],p=[];for(const n of[-1,1]){Wl(n,o,t,s,a,e,l),Kl(n,o,t,s);const c=Gl(a,e,n);p.push(c),d.push(Ql(c,0,0,1.2,3.55,4954349));for(let h=0;h<7;h++){const u=2.69+h*.209,b=.826-(u-2.69)*.19;t.box(.512*n,b,u,.173,.066,.097,h%3===1?he:S0,[.19,0,0]),t.box(.376*n,b+.018,u,.021,.059,.202,g0,[.19,0,0])}for(let h=0;h<4;h++){const u=(.664+.079*h)*n;t.beam([u,1.019,-1.32],[u,.843,2.93],.043,h===2?Co:S0,.052,7),t.beam([u,.843,2.93],[u,.337,4.01],.043,h===2?Co:g0,.052,7)}t.box(.414*n,-.14,4.731,.744,.453,.6,ie);for(let h=0;h<4;h++)s.box((.194+h*.147)*n,-.131,5.04,.078,.144,.024,s0(16761982,h===0?1.7:.52));for(let h=0;h<3;h++){const u=.82+h*.127;t.tube(u*n,.907-h*.083,1.522,.063,3.929,h===1?Co:g0,8);for(let b=0;b<5;b++)t.tube(u*n,.907-h*.083,.133+b*.687,.089,.153,S0,8)}t.tube(.954*n,.412,-5.05,.091,2.81,g0),t.tube(.954*n,.412,-6.73,.054,1.5,S0,8);for(let h=0;h<3;h++)t.box(n*.938,.52,-5.67+h*.22,.216,.12,.095,he)}for(const n of[-1,1]){const c=n===1?0:.149;for(let h=0;h<(n===1?3:2);h++){const u=.029*h;t.hose([[n*.814,.756+u,-.026],[n*1.038,.944+u,.602],[n*1.072,1.046+u,1.161+c],[n*1.199,.901+u,1.981],[n*.946,.802+u,2.813],[n*.684,.678+u,3.274],[n*.516,.504+u,3.94]],.027,h===0?Ol:h===1?S0:g0,6,15)}for(const h of[1.12,1.82,2.88,3.07])t.box(n*(h>2?.834:1.054),h>2?.86:1.04,h,.198,.08,.05,le,[.17,0,n*.17]);for(let h=0;h<4;h++){const u=1.16+h*.235,b=n*(2.21+h*.023);t.box(b,1.422-.009*h,u,.094,.037,.151,h===2?Co:ie,[0,0,-.11*n]),t.box(b,1.443-.009*h,u+.045,.06,.013,.036,he)}}const{canopy:f,windshield:r}=Nl(a,e),i=Bl(t,a);return o.mesh(a,e.enamel),t.mesh(a,e.iron),s.mesh(a,e.lights,!1),{canopy:f,windshield:r,jets:d,outlets:p,verniers:i}}const Yl=L();function Zl(a){const e=a.getAttribute("position"),o=a.index.array,t=Array.from({length:9},()=>({bounds:new cr,indices:[]})),s=L();for(let l=0;l<o.length;l+=3){const d=o[l],p=o[l+1],f=o[l+2],r=e.getZ(d),i=e.getZ(p),n=e.getZ(f),h=Math.max(r,i,n)-Math.min(r,i,n)>530?8:Math.max(0,Math.min(7,Math.floor(((r+i+n)/3+2620)/655))),{bounds:u,indices:b}=t[h];b.push(d,p,f),u.expandByPoint(s.fromBufferAttribute(e,d)),u.expandByPoint(s.fromBufferAttribute(e,p)),u.expandByPoint(s.fromBufferAttribute(e,f))}return t.filter(l=>l.indices.length).map(({bounds:l,indices:d})=>{const p=new Ae;for(const f of Object.keys(a.attributes))p.setAttribute(f,a.attributes[f]);return p.setIndex(d),p.boundingBox=l,p.boundingSphere=l.getBoundingSphere(new ja),p})}function Jl(a){const e=new DataView(a),o=new Bs,t={};let s=0;for(const l of Rl()){const{type:d,side:p,fine:f}=l,r=Cl(l,o),i=e.getUint32(s,!0);if(i!==r.attributes.position.count)throw Error("Rebake defense lighting for "+d);s+=4,r.setAttribute("access",new Lo(new Uint8Array(a,s,i),1,!0)),s+=i,Ss(d)&&(r.setAttribute("returnLight",new Lo(new Uint8Array(a,s,i*3),3,!0)),s+=3*i);const n=t[d+p]??={type:d,side:p};n[f?"near":"far"]=r,f&&Ss(d)&&(n.shell=Pl(r))}return t}function e2(a,e,o,t,s,l,d,p,f){const r=Array.from({length:6},()=>new Io),i=Math.min(t.shadowSize,2048),n=new Map,c=ms(i,3270,13900,s),h={...o.shared,altitude:f.altitude,planetUp:f.planetUp,bursts:{value:r},silhouette:{value:c.map},fleetLight:{value:new E0},pitch:{value:1/i},shadowPixel:{value:2.91}},u=mi(e,s,a,d,h),b=Z1(h,!0),m=Z1(h),v=Z1(h,!1,!0),w=new C0;a.add(w);const z=new e0(5);for(const $ of[-1,1])ze(z,0,$*4.45,0,1.41,1.21);for(let $=0;$<z.p.length;$+=3){const K=Math.abs(z.p[$]),G=z.p[$+2];z.p[$+1]+=Jo(K,G)+.032,Yl.set(-(Jo(K+.01,G)-Jo(K-.01,G))*50*Math.sign(z.p[$]),1,-(Jo(K,G+.01)-Jo(K,G-.01))*50).normalize().toArray(z.n,$)}const k=z.mesh(p,m,!1),A=new s1(Al(m),m,6);A.frustumCulled=!1,A.instanceMatrix.setUsage(Xe),w.add(A);const R=[A],S={};let y=0;for(const[$,K]of Object.entries(l)){if(Ss(K.type))continue;const G=[],W=["mount","battery"].includes(K.type);for(const B of W?[!0]:[!1,!0]){const Y=B?K.near:K.far,t0=new s1(Y,W||!B?m:v,156);B&&!W&&(u.add(t0),t0.userData.tile=y++),t0.instanceMatrix.setUsage(Xe),t0.frustumCulled=!1,w.add(t0),G.push(t0),R.push(t0)}S[$]=G}const x=[],g=new E0,M=L(1,1,1),T=L(),C=L(),D=xi(),q=vi(a,o.noise.value,[]),U=jl(a,o.noise.value,m),V=[];function j($){const K=$.type+$.side,G=l[K];let W=b;if($.giant){const p0=K+($.surface?"port":"orbit");let H=n.get(p0);if(!H){const o0=$.type==="carrier"?2750:713,u0=$.type==="carrier"?i:Math.min(i,1536),P0=ms(u0,o0,5*o0,s),pe=new _0(G.near,b);pe.castShadow=!0;const O0=new C0;O0.add(pe),P0.draw(e,O0,L(),d.clone().applyQuaternion($.inv)),H={map:P0,res:u0,width:o0},n.set(p0,H)}const{map:X,res:Q,width:J}=H;W=Z1({...h,silhouette:{value:X.map},fleetLight:{value:new E0},pitch:{value:1/Q},shadowPixel:{value:1.87*J/Q}},!0),$.type==="carrier"&&(W.defines.CARRIER_BAY=1),W.userData.shadow=X.matrix}const B=new C0,Y=new C0,t0=$.type==="carrier"?G.sections??=Zl(G.near):[G.near];for(const p0 of t0){const H=new _0(p0,W);H.castShadow=!0,Y.add(H)}const a0=new _0(G.far??G.near,W);a0.castShadow=!0,B.add(Y,a0),w.add(B),V.push({m:B,a:$,fine:Y,coarse:a0,material:W})}function I(){for(const{m:$,material:K}of V)w.remove($),K!==b&&K.dispose();V.length=0}const N=new C0,P=[];function F($){let K=0;for(const{a:G,coarse:W}of V){if(G.death||$.distanceToSquared(G.p)>(G.radius+5310)**2)continue;let B=P[K++];B||(B=new _0(W.geometry,b),P.push(B),B.castShadow=!0,N.add(B)),B.geometry=W.geometry,B.position.copy(G.p),B.quaternion.copy(G.q),B.visible=!0}for(;K<P.length;K++)P[K].visible=!1;c.draw(e,N,$,d)}const E=L(1e5,0,0);let _=-1;function O($,K){k.visible=!0;const G=$.pilot.p;for(;V.length<$.vessels.length;)j($.vessels[V.length]);D.set(K,a);for(const{m:B,a:Y,fine:t0,coarse:a0,material:p0}of V){const H=G.distanceTo(Y.p);if(B.visible=(!Y.death||Y.breaking)&&H<21500,!B.visible)continue;const X=Y.type==="carrier"?4050:Y.type==="frigate"?2200:1550;t0.visible=H<X,a0.visible=!t0.visible,B.position.copy(Y.p),B.quaternion.copy(Y.q),B.updateWorldMatrix(!0,!1),Y.giant&&p0.uniforms.fleetLight.value.copy(B.matrixWorld).invert().premultiply(p0.userData.shadow)}(Math.abs($.time-_)>.23||E.distanceToSquared(G)>365**2)&&(_=$.time,F(E.copy(G))),h.fleetLight.value.copy(a.matrixWorld).invert().premultiply(c.matrix);for(const B of R)B.count=0;u.begin();const W=Math.min(542,148*K.projectionMatrix.elements[5])**2;for(const B of $.units){if(B===$.pilot||!v0(B)||!B.airborne&&B.type!=="battery")continue;const Y=G.distanceToSquared(B.p);if(Y>10400**2)continue;const t0=!!B.airborne&&Y<W&&D.visible(B.p),a0=S[B.type+B.side][Number(t0)];if(t0&&u.assign(B,a0.count,a0.userData.tile),a0.setMatrixAt(a0.count++,g.compose(B.p,B.q,M)),B.takeoff!=null&&Y<1510**2){const p0=1-n0.smoothstep($.time-B.takeoff,6.63,8.35);p0>0&&A.setMatrixAt(A.count++,g.compose(B.p,B.q,T.set(1,p0,1)))}}for(const B of $.guns){if(B.parent.death||G.distanceToSquared(B.p)>5200**2)continue;const Y=S["mount"+B.parent.side][0];Y.setMatrixAt(Y.count++,g.compose(B.p,B.q,T.setScalar(B.scale)))}for(const B of R)B.visible=B.count>0,B.count&&(B.instanceMatrix.clearUpdateRanges(),B.instanceMatrix.addUpdateRange(0,B.count*16),B.instanceMatrix.needsUpdate=!0);u.draw(),x.length=0;for(const B of $.blasts)B.live&&(B.energy=B.size*B.size*Math.exp(-4*B.age/B.ttl),B.power=B.energy/(100+B.p.distanceToSquared(G)),x.push(B));x.sort((B,Y)=>Y.power-B.power);for(let B=0;B<6;B++){const Y=x[B];if(!Y){r[B].w=0;continue}C.copy(Y.p).applyMatrix4(a.matrixWorld),r[B].set(C.x,C.y,C.z,Y.energy*1.61)}o.shared.flashLight.value.copy(r[0]),o.shared.occlusion.value=ql($,d)?.052:1,C.set($.fired%2?-5:5,.43,-3.11).applyQuaternion($.pilot.q).applyQuaternion(a.quaternion),o.shared.ionLight.value.set(C.x,C.y,C.z,$.flash*136),q($),U($)}return{reset:I,update:O,badge:k}}const{sin:$0,cos:et,min:vo,max:la,abs:bo}=Math,{lerp:Ao,clamp:os,smoothstep:Me}=n0,an=L(0,1,0),go=L(0,0,-1),t2=L(),Pe=L(),z0=L(),Ne=L(),Yt=L(),Go=L(),Zt=L(),De=L(),Jt=L(),o2=new E0,eo=new k0,En=new k0,to=(a,e)=>a.setFromRotationMatrix(o2.lookAt(t2,e,an)),Qo=We.clone().multiply(new k0().setFromAxisAngle(an,Math.PI)),as=we(0,0,-5500),v1=a=>a%3===2?"heavy":"interceptor",qn=a=>Ao(218,319,Me(a,1800,14e3)),jn=new Map([[0,6.76],[1,9.33],[4,11.97]]);function b1(a,e,o){const{hand:t,apex:s,offset:l,delay:d,phase:p}=a,f=e-s-d,r=.462*f+.051*l,i=1+.39*Me(f,-1,.8);return o.set(t*(58+213*$0(r)+l*29*i),t*(89*et(r*1.41)+8+42*$0(.76*f+p)+l*23*i),-1930-319*s+211*f-19*Math.abs(l)),o.applyQuaternion(We).add(br)}class a2 extends Vl{constructor(e,o,t,s){super(o),this.route=e,this.library=t,this.units=[],this.bySide=[[],[]],this.craft=[],this.vessels=[],this.wings=[],this.nodes=[],this.relays=[],this.carriers=[],this.guns=[],this.marker=L(),this.stage=0,this.phase="FLIGHT DECK",this.complete=!1,this.offset=0,this.transfer=0,this.entry=0,this.end=0,this.runwayLaunches=0,this.pilot=this.unit("player",0,L()),this.pilot.airborne=!0;for(const[l,d,p]of[[0,0,0],[-2160,850,-4220],[2310,-810,-4340]])this.carriers.push(this.unit("carrier",0,we(l,d,p),We));this.home=this.carriers[0],this.enemyCarrier=this.unit("carrier",1,we(-1530,473,-10500),Qo);for(const[l,d,p]of[[-1260,42,-4030],[1190,-148,-4270],[1870,830,-5100],[-4270,-690,-5100],[-560,940,-2820],[4590,174,-4610]])this.unit("frigate",0,we(l,d,p),We);for(const[l,d,p]of[[-2410,117,-7210],[1810,460,-7130],[3280,-638,-7960],[-960,-580,-7410]])this.unit("frigate",1,we(l,d,p),Qo);for(const[l,d,p]of[[-685,-105,-3390],[734,300,-3700]])this.unit("special",0,we(l,d,p),We);for(const[l,d,p]of[[-250,98,-6310],[986,-298,-6770]])this.relays.push(this.unit("special",1,we(l,d,p),Qo));for(let l=0;l<12;l++){const d=this.carriers[l%3],p=this.squad(0,!1);for(let f=0;f<5;f++){const r=(f%2?1:-1)*(f===0?0:Math.ceil(f/2)),i=l<3,n=i?d.p:we((l%2?1:-1)*(480+(l-3)*227),$0(l*5)*451,-3320-l%4*359),c=L(r*(i?32:62),i?5+bo(r)*4:this.rng(-54,54),i?aa-182+bo(r)*55:f*63);l===0&&f===0&&(c.z-=79);const h=this.member(p,v1(f+l),c.applyQuaternion(We).add(n),We);if(h.velocity.set(0,0,-(i?112:224)).applyQuaternion(We),i&&(h.launch=d,h.launchSpeed=112),l===0&&f>0&&(h.escort=f),l===3||l===4){const u=l===3?1:-1,b=r*43;h.p.copy(we(u*(756+b),u*(144+b*.53),-2930+51*f)),h.origin.copy(h.p),h.velocity.set(-u*103,-u*12,-211).applyQuaternion(We),to(h.q,h.velocity),h.intent.copy(h.velocity).normalize(),h.crossing=we(-u*(525-b),u*(47+b*.92),-5260+45*f),h.clearAt=7.95+f*.27+u*.52}}}for(let l=0;l<8;l++){const d=this.squad(1,!1),p=(l%2?1:-1)*(l*251+93);for(let f=0;f<5;f++){const r=we(p+(f-2)*53,193*$0(l*2)+this.rng(-49,49),-5720-l%3*471-f*83),i=this.member(d,v1(l+f+1),r,Qo);if(i.velocity.set(0,0,147).applyQuaternion(We),jn.has(l)){const n=i.patrol={hand:l===1?-1:1,apex:jn.get(l)+.18*et(d.phase),phase:d.phase,offset:f%2?(f+1)/2:-f/2,delay:f*.171};b1(n,0,i.p),i.origin.copy(i.p),b1(n,.1,i.velocity).sub(i.p).multiplyScalar(10),i.intent.copy(i.velocity).normalize(),to(i.q,i.intent),i.inv.copy(i.q).invert()}}}for(let l=0;l<2;l++){const d=this.squad(1,!1);for(let p=0;p<4;p++){const f=L((p-1.5)*31,3+5*(p%2),aa-p*31).applyQuaternion(Qo).add(this.enemyCarrier.p),r=this.member(d,v1(p+l),f,Qo);r.launch=this.enemyCarrier,r.launchSpeed=138,r.release=5.5+l*7,r.waiting=!0}}this.launch(s),this.directives()}unit(e,o,t,s=new k0){const[l,d,p]=Ki[e],r={id:this.units.length,type:e,side:o,p:t,q:s.clone(),inv:s.clone().invert(),velocity:L(),origin:t.clone(),radius:l,hp:d,maxHp:d,speed:p,name:Wi[e]?.[o]??"PILOT",death:0,grace:0,field:0,seed:this.rng(0,Z),next:this.rng(),nextTarget:0,ports:[],exhausts:Na(e,o)};r.giant=e==="carrier"||e==="frigate",r.shell=this.library?.[e+o]?.shell,(r.giant||e==="special"||e==="node")&&this.vessels.push(r);for(const i of Ys(e,o)){const n={parent:r,p:L(),q:s.clone(),offset:i,scale:e==="carrier"?2.55:e==="battery"?1.19:1,next:this.rng(.4,3.8),track:this.rng(),target:null};r.ports.push(n),this.guns.push(n)}return this.units.push(r),this.bySide[o].push(r),r}squad(e,o){const t={id:this.wings.length,side:e,surface:o,ships:[],target:null,goal:L(),at:this.rng(),phase:this.rng(0,Z)};return this.wings.push(t),t}member(e,o,t,s){const l=this.unit(o,e.side,t,s);return l.slot=e.ships.length,l.wing=e,l.surface=e.surface,l.airborne=!0,l.breakUntil=0,l.roll=0,l.evasion=0,l.nextRoll=this.rng(4,12),l.intent=L(0,0,-1).applyQuaternion(l.q),l.command=l.speed,l.rethink=this.rng(0,.147),e.ships.push(l),this.craft.push(l),l}setPose(e){e.spin.setScalar(0),e.vector.setScalar(0),e.bank=e.kick=e.boost=e.jolt=0,e.jet=e.airbrake=e.drifting=!1,e.throttle=.86,e.lever=1,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}launch(e){let o=this.stage>=2?this.forwardBase:null;v0(o)||(o=this.carriers.find(v0)),(!o||this.stage>=2&&!o.surface)&&(o=this.stage>=2?this.deployBase():this.unit("carrier",0,we(0,920,1350),We),o.surface||this.carriers.push(o));const t=this.pilot;t.death=0,t.hp=100,t.grace=this.time+6,this.shield=100,this.lastHurt=-10,this.home=o,t.p.set(0,0,aa).applyQuaternion(o.q).add(o.p),t.q.copy(o.q),t.velocity.set(0,0,-63).applyQuaternion(t.q).add(o.velocity),this.respawn=0,this.target=null,this.damage=0,this.transfer=0,this.pullUp=!1,this.setPose(e)}deployBase(){const e=new k0().setFromEuler(new Os(-.127,-.143,0,"YXZ")),o=this.unit("carrier",0,L(-1180,1660,10100),e);return o.surface=!0,this.forwardBase=o,o}join(e){if(this.respawn||this.complete||this.inBay)return;const o=this.pilot;this.stage===0&&o.p.distanceTo(as)>7400&&o.p.copy(we(0,0,-3510)),this.stage===2&&o.p.distanceTo(ve)>13e3&&o.p.copy(ve),this.stage===1&&e.altitude<2800&&o.p.distanceTo(ve)>19900&&o.p.copy(we(0,0,-3510)),z0.subVectors(this.marker,o.p).normalize(),to(o.q,z0),o.velocity.copy(z0).multiplyScalar(vo(o.velocity.length(),qn(e.altitude))),this.setPose(e)}beginDrop(){this.stage=1,this.entry=this.time,this.marker.copy(ve);for(const e of this.wings)if(!e.side&&e.id%3!==1){e.diving=!0,e.target=null;for(const o of e.ships)o.target=null,o.breakUntil=0}for(const[e,o,t]of Xs){const s=this.unit("node",1,L(o,To(o,t)+118,t));s.name=e,s.surface=!0,this.nodes.push(s)}for(const[e,o]of gr)this.unit("battery",1,L(e,To(e,o)+25,o)).surface=!0}beginCity(){this.stage=2,this.arrival=this.time;const e=this.deployBase();for(let o=0;o<6;o++){const t=this.squad(1,!0),s=(o%2?1:-1)*(920+598*o);o<2&&(t.intercept=this.time+19+o*4);for(let l=0;l<5;l++){const d=o<2?L(s+(l-2)*74,2310+o*870+l*76,1530+l*188+433*o):L(s+(l-2)*72,this.rng(3600,4300)+o*600+l*95,-2750+603*o+this.rng(-111,111)),p=this.member(t,v1(l+o),d,to(eo,z0.subVectors(ve,d)));p.velocity.set(0,0,-310).applyQuaternion(p.q)}}for(let o=0;o<6;o++){const t=this.squad(1,!0);for(let s=0;s<3;s++){const l=this.member(t,"jet",L(Qs+(s-1)*22,0,-1940+73*s),eo.setFromAxisAngle(an,Math.PI));l.takeoff=this.time+o*12.7+s*1.38,l.waiting=o>0,l.p.y=To(l.p.x,l.p.z)+10.59}}for(let o=0;o<3;o++){const t=this.squad(0,!0);for(let s=0;s<4;s++){const l=L((s-1.5)*31,5+4*(s%2),aa-s*52).applyQuaternion(e.q).add(e.p),d=this.member(t,o===0?"jet":v1(s),l,e.q);d.launch=e,d.launchSpeed=104,d.release=this.time+o*9,d.waiting=o>0}}}get enemies(){return this.bySide[1].filter(v0).length}directives(){this.stage===0&&this.intercepts>=16&&!this.relays.some(v0)&&this.beginDrop(),this.stage===1&&this.pilot.p.distanceTo(ve)<13200&&this.beginCity();const e=this.pilot.p;De.subVectors(e,this.home.p).applyQuaternion(this.home.inv),this.inBay=De.z>ot&&De.z<-1460&&bo(De.x)<189&&bo(De.y)<88;let o=null,t=1/0;if(this.stage!==1){let l=this.stage===0?this.relays:this.nodes;this.stage===0&&!l.some(v0)&&(l=this.craft);for(const d of l){if(!v0(d)||!d.side)continue;const p=e.distanceToSquared(d.p)*(this.priority===d?.69:1);p<t&&(o=d,t=p)}}this.priority=o,this.marker.copy(o?.p??ve),o?.type==="node"&&(this.marker.y+=67),this.phase=this.inBay?"CARRIER LAUNCH":this.stage===0?"ORBITAL INTERCEPT":this.stage===1?"ATMOSPHERIC ENTRY":"HARBOR ASSAULT",this.stage===2&&!o&&(this.end||(this.end=this.time+3.85),this.phase="HARBOR SECURED",this.time>=this.end&&!this.respawn&&(this.complete=!0));const s=this.stage===0?e.distanceTo(as)>7400:this.stage===2?e.distanceTo(ve)>13e3:z0.subVectors(ve,e).normalize().dot(Zt.copy(go).applyQuaternion(this.pilot.q))<.88;this.offset=s&&!this.respawn?1e3:0}selectTarget(e,o=null,t=null){let s=null,l=1/0;const d=e.surface??!1,p=e.type==="battery",f=t?t.p:e.p;t&&Zt.set(Math.sign(t.offset.x),0,0).applyQuaternion(e.q);for(const r of this.bySide[1-e.side]){if(!v0(r))continue;if(r===this.pilot){if(this.time<r.grace)continue;if(o){let c=0;for(const h of this.wings)h!==o&&h.target===r&&v0(h.leader)&&c++;if(c>=2)continue}}if(r!==this.pilot&&!!r.surface!==d)continue;z0.subVectors(r.p,f);const i=z0.length();if(!i||i>(t?p?2850:8400:11500)||t&&!p&&z0.dot(Zt)<-.14*i||p&&z0.y<0||o&&r.giant&&i<1400)continue;const n=i*(r.giant?t?.84:2.6:r.type==="special"?1.3:r.type==="node"?4.6:1)*(r===this.pilot?t?1.38:.91:1)*this.rng(.75,1.29);n<l&&(l=n,s=r)}return s}controlWing(e){const o=e.ships.find(v0);if(!o)return;if(e.leader=o,e.diving&&o.p.distanceTo(ve)<4200){e.diving=!1,e.surface=!0;for(const s of e.ships)s.surface=!0}if(e.diving)return;if(e.intercept&&this.time<e.intercept&&v0(this.pilot)){e.target=this.pilot,e.goal.copy(this.pilot.p);return}const t=this.time;if((!v0(e.target)||t>e.at)&&(e.target=this.selectTarget(o,e),e.at=t+this.rng(3.8,7.35)),v0(e.target))e.goal.copy(e.target.p);else{const s=.184*t+e.phase;e.goal.set(2110*et(s),$0(s*2)*470,2310*$0(s)),e.surface?e.goal.add(Yt.set(-580,820,-400)):e.goal.add(as)}}decide(e){const o=e.wing,t=this.time,s=o.phase+t*.93-e.slot*.38,l=e.slot%2?1:-1,d=1+bo(e.slot-1)*.52,p=o.leader;if(o.diving){const n=Me(e.p.distanceTo(ve),2500,10700);Pe.copy(ve).add(Yt.set((o.id-5.5)*275+$0(s)*90,e.slot*61+270*$0(s*.41),-800+311*et(o.phase))),e.command=Ao(e.speed,3020,n)}else{o.intercept>t&&v0(this.pilot)?e.target=this.pilot:(!v0(e.target)||e.nextTarget<t)&&(e.target=v0(o.target)&&this.rng()<.71?o.target:this.selectTarget(e,o),e.nextTarget=t+this.rng(1.12,4.7));const n=e.target,c=v0(n)?n.p.distanceTo(e.p):8e3;c<(n?.giant?n.radius:n?.airborne?112:200)&&t>e.breakUntil+.45&&(e.breakUntil=t+this.rng(1.4,3.2),this.rng()<.42&&(e.nextRoll=t)),Pe.copy(o.goal),v0(n)&&Pe.copy(n.p).addScaledVector(n.velocity,vo(1,c/1210));const h=d*Me(c,150,1e3);Pe.x+=h*(l*145+89*et(s)),Pe.y+=h*(121*$0(s)+65*et(t*.69+e.seed)),Pe.z+=h*113*$0(s*.74);const u=v0(p)&&p!==e?p.p.distanceTo(e.p):0;if(u>0){z0.set(l*(52+20*e.slot),27*$0(s)+l*21,47+39*e.slot).applyQuaternion(p.q).add(p.p),z0.addScaledVector(p.velocity,.74);const b=.18*Me(c,380,1200)+.81*Me(u,350,1320);Pe.lerp(z0,b)}e.command=e.speed*(1+.22*Me(u,380,980)+.05*$0(s*.66)),t<e.breakUntil&&(Pe.set(l*330,170*$0(e.seed)+110,-427).applyQuaternion(e.q).add(e.p),e.command*=1.23)}if(e.crossing&&t<e.clearAt&&!this.stage&&t>e.breakUntil){const n=Me(t,e.clearAt-1.57,e.clearAt);z0.copy(e.crossing),z0.y+=38*$0(s),Pe.sub(e.p).setLength(e.p.distanceTo(z0)).add(e.p),Pe.lerp(z0,1-n),e.command=Ao(242+7*et(s),e.command,n)}if(e.patrol&&!this.stage){const n=e.patrol,c=n.apex+n.delay+.97;if(t<c){const h=1-Me(t,c-1.31,c),u=b1(n,t+.74,z0),b=b1(n,t+.41,Yt).distanceTo(b1(n,t-.09,Jt))*2;Pe.sub(e.p).setLength(180).add(e.p).lerp(u,h),e.command=Ao(e.command,b,h)}}const r=e.intent.subVectors(Pe,e.p).normalize();if(e.patrol&&t<e.patrol.apex+2&&!this.stage)for(const n of this.bySide[0]){if(!n.airborne||!v0(n)||e.p.distanceToSquared(n.p)>370**2)continue;Jt.subVectors(e.p,n.p),Yt.subVectors(e.velocity,n.velocity);const c=-Jt.dot(Yt)/la(1,Yt.lengthSq());if(c<0||c>.67)continue;Jt.addScaledVector(Yt,c);const h=n===this.pilot?51:36,u=Jt.length();u<h&&r.addScaledVector(Jt,.61*(1-u/h)/la(1,u))}Ne.copy(e.p).addScaledVector(e.velocity,.93);for(const n of this.vessels)if(n.giant&&v0(n)&&n.p.distanceToSquared(Ne)<(n.radius+480)**2){De.subVectors(Ne,n.p).applyQuaternion(n.inv);const c=n.type==="carrier";De.z-=os(De.z,c?-2340:-456,c?2280:448),De.y*=c?1.86:2.1;const h=c?n.side?1230:942:n.side?398:315,u=De.length();u<h&&(De.y*=1.7,r.addScaledVector(De.normalize().applyQuaternion(n.q),2.62*(1-u/h)))}for(const n of this.craft){if(n===e||!v0(n)||Math.abs(e.p.x-n.p.x)>87)continue;const c=e.p.distanceToSquared(n.p);c<7200&&r.addScaledVector(Jt.subVectors(e.p,n.p),27/(34+c))}if(e.surface||e.p.y<2300){const n=Ne.x<-4260?174:bo(Ne.x)<2400&&Ne.z<-850?667:363;Ne.y<n&&(r.y+=os((n-Ne.y)/150,0,2.7)),Ne.y>2290&&(r.y-=.57),Ne.z<-4340&&(r.z+=1.8),Ne.x>2840&&(r.x-=1.86),Ne.x<-5900&&(r.x+=1.75)}r.normalize();const i=Zt.set(1,0,0).applyQuaternion(e.q);e.bank=os(-r.dot(i)*2.1+.29*$0(s),-1.3,1.3),t>e.nextRoll&&(e.evasion=t,e.nextRoll=t+this.rng(9,21))}updateCraft(e,o){const t=this.time;if(e.launch)if(e.launch.death){if(e.launch=null,e.waiting){e.death=t;return}}else{if(e.release&&e.release>t)return;e.waiting&&(e.p.copy(e.origin).add(Jt.subVectors(e.launch.p,e.launch.origin)),e.waiting=!1),e.launchSpeed=vo(277,e.launchSpeed+o*98),e.velocity.set(0,0,-e.launchSpeed).applyQuaternion(e.q).add(e.launch.velocity),e.p.addScaledVector(e.velocity,o),De.subVectors(e.p,e.launch.p).applyQuaternion(e.launch.inv).z<ot-265&&(e.launch=null,e.rethink=0);return}if(e.takeoff!=null){const p=t-e.takeoff;if(p<0)return;e.waiting=!1;const f=la(0,p-6.32),r=vo(8.42,p);e.velocity.set(0,vo(121,f*35),r*24.2),e.p.z+=e.velocity.z*o,e.p.y=To(e.p.x,e.p.z)+10.59+17.5*f*f,to(e.q,z0.set(0,Me(p,5.7,8.62)*.61,1)),p>9.68&&(e.takeoff=null,this.runwayLaunches++,e.rethink=0);return}if(t>=e.rethink&&(this.decide(e),e.rethink=t+this.rng(.089,.153)),e.escort&&v0(this.pilot)&&!this.inBay&&t>e.breakUntil){const p=this.pilot,f=e.escort>2?1.98:1,r=t*.59+e.escort*1.73,i=e.escort%2?1:-1,n=Yt.set(i*(38+11*$0(r))*f,11+13*et(r*.77)*f+(e.escort>2?14:-2),-(63+18*$0(r*.59))*f);n.applyQuaternion(p.q).add(p.p),this.stage===2&&(e.surface=!0,n.y=Math.max(266,n.y));const c=Pe.subVectors(n,e.p);if(c.length()<6400||e.wing.diving){const u=z0.copy(p.velocity).addScaledVector(c,1.66),b=Math.max(351,p.velocity.length()*1.36+135),m=kt(this.stage===1?6.7:3.8,o);e.velocity.lerp(u.clampLength(70,b),m);const v=e.escort>2?.6*$0(r):.346*$0(r);to(eo,e.velocity).multiply(En.setFromAxisAngle(go,v)),e.q.slerp(eo,kt(4.7,o)),e.p.addScaledVector(e.velocity,o),e.p.y<800&&this.plan.obstructed(e.p.x,e.p.y,e.p.z,5)&&this.destroy(e),this.fireCraft(e);return}}const s=e.evasion&&t<e.evasion+1.37?Z*Me(t-e.evasion,0,1.37):0;e.roll+=((e.bank||0)-e.roll)*kt(4.26,o),to(eo,e.intent).multiply(En.setFromAxisAngle(go,-(e.roll+s)));const l=e.type==="heavy"?1.06:e.type==="jet"?1.29:1.56;e.q.rotateTowards(eo,o*(s?5.71:l));const d=Ao(e.velocity.length(),e.command,kt(e.command>680?1.8:2.74,o));if(e.velocity.lerp(z0.copy(go).applyQuaternion(e.q).multiplyScalar(d),kt(7.95,o)).setLength(d),e.p.addScaledVector(e.velocity,o),e.surface){const p=bo(e.p.x)<2400&&e.p.z<-850?510:141;e.p.y<p&&e.velocity.y<0&&(e.velocity.y*=.71),e.p.y=la(e.p.y,p)}this.fireCraft(e)}fireCraft(e){const o=this.time;o>=e.next&&v0(e.target)&&!e.wing.diving&&(z0.subVectors(e.target.p,e.p),z0.length()<(e.type==="heavy"?2400:1880)&&z0.normalize().dot(Zt.copy(go).applyQuaternion(e.q))>.72?(Go.copy(e.target.p),this.pulse(e,e.p,e.target,Go,e.type==="heavy"&&e.target.giant),e.salvo=(e.salvo??0)+1,e.next=o+(e.salvo%4?this.rng(.173,.309):this.rng(.65,1.63))):e.next=o+.13)}shipMove(e,o){if(e.type==="node")return;const t=this.time;if(e.type==="special"){const s=t*.073+e.seed;if(e.side?e.velocity.set(et(s)*44,$0(s*1.4)*19,et(s*1.93)*23):e.velocity.set(25*et(s),9*$0(2*s),-23*Math.exp(-t*.016)).applyQuaternion(e.q),t>e.next){e.next=t+.83;for(const l of this.craft)e.side!==l.side||!v0(l)||e.p.distanceToSquared(l.p)>=1310**2||(e.side?l.field=t+1.41:l.hp=vo(l.maxHp,l.hp+2))}}else{const l=(e.surface?0:e.side?.16:1)*Math.exp(-t*(e.type==="carrier"?.016:.027));e.velocity.set($0(e.seed)*2*l,0,-e.speed*l).applyQuaternion(e.q)}e.p.addScaledVector(e.velocity,o)}gunMove(e,o){const t=e.parent,s=this.time;if(!v0(t))return;e.p.copy(e.offset).applyQuaternion(t.q).add(t.p),s>e.track&&(e.target=this.selectTarget(t,null,e),e.track=s+this.rng(1.32,3.66));const l=e.target;v0(l)?(Go.copy(l.p),l.giant||Go.addScaledVector(l.velocity,vo(1.34,e.p.distanceTo(Go)/2190)),z0.subVectors(Go,e.p).normalize()):z0.set(Math.sign(e.offset.x)*.84,.12,-1).applyQuaternion(t.q).normalize(),to(eo,z0),e.q.rotateTowards(eo,o*(t.giant?.72:1.46)),v0(l)&&s>e.next&&Zt.copy(go).applyQuaternion(e.q).dot(z0)>.956&&(Fn.copy(e.p).addScaledVector(Zt,e.scale*18),this.pulse(t,Fn,l,l.p,t.giant&&(!l.airborne||this.rng()<.28)),e.next=s+this.rng(t.giant?1.35:.58,t.giant?3.7:1.43))}advance(e,o,t,s=null){if(this.complete)return;this.tick++,this.time+=o;const l=this.pilot;if(this.respawn)(this.respawn-=o)<1e-7&&this.launch(e);else{const d=l.p.distanceTo(ve),p=this.stage>0?Me(d,4200,11400)*Me(e.altitude,1140,4650):0,f=z0.subVectors(ve,l.p).normalize().dot(Zt.copy(go).applyQuaternion(l.q)),r=this.transfer=this.inBay?0:p*Me(f,.79,.96),i=Ao(qn(e.altitude),2860,r);bi(e,o,t,i,Ao(1.96,1.34,r)),l.p.subVectors(e.position,this.route.origin).applyQuaternion(this.route.inverse),l.q.multiplyQuaternions(this.route.inverse,e.orientation),l.velocity.copy(e.velocity).applyQuaternion(this.route.inverse);for(const n of this.vessels)if(v0(n)){const c=Dl(n,l);c&&(this.hurt(l,c*115),this.toWorld(e),e.jolt=c)}this.plan.obstructed(l.p.x,l.p.y,l.p.z,5)&&this.destroy(l),this.pullUp=e.clearance<115+e.downrate*1.43&&e.downrate>51}this.directives();for(const d of this.vessels)v0(d)&&this.shipMove(d,o);if(this.tick%12===1)for(const d of this.wings)this.controlWing(d);for(const d of this.craft)d.death||this.updateCraft(d,o);if(this.tick%3===1)for(const d of this.guns)this.gunMove(d,3*o);this.fight(o,t,s)}}const Fn=L();function s2(a,e,o,t,s,l,d,p,f,r,i,n){const c=new C0,h=Hi(),u=new Ui,b=L(),m=gi(),v=new k0;let w,z,k,A,R,S;c.quaternion.copy(h.rotation);function y(){if(or(l,ks),l.defense=l.battle=!0,!k){A=ll(),k=Jl(p);const T=l.light.clone().applyQuaternion(h.inverse);R=e2(c,e,o,t,s,k,T,f,i),S=ul(c,A,e,t,s,T,i),a.add(c)}R.reset(),z=new a2(h,A,k,l),w=null,c.visible=!0,r.gravity(h.rotation),document.body.classList.add("battle","defense")}function x(T,C){let D=null;w&&C.pointer&&(u.setFromCamera(C.pointer,w),D=u.ray,D.origin.applyQuaternion(h.inverse).add(z.pilot.p),D.direction.applyQuaternion(h.inverse));const q=z.fired,U=z.eliminations,V=z.damage,j=z.respawn,I=z.quake;z.advance(l,T,C,D),j&&!z.respawn&&(n(),w=null),z.fired!==q&&d.event("pulse"),(z.eliminations!==U||!j&&z.respawn||z.quake>I)&&d.event("break"),z.damage>V&&(l.jolt=.55,d.event("impact")),z.quake&&(l.jolt=Math.max(l.jolt,z.quake*.54))}function g(T){if(!l.battle){c.visible&&R&&(c.visible=!1,R.badge.visible=!1,r.gravity(null),document.body.classList.remove("battle","defense"),o.shared.flashLight.value.w=o.shared.ionLight.value.w=0,o.shared.occlusion.value=1,m(null));return}c.position.subVectors(h.origin,l.position),c.updateMatrixWorld(),b.copy(T.position).applyQuaternion(h.inverse).add(z.pilot.p),El(z,b),T.position.subVectors(b,z.pilot.p).applyQuaternion(c.quaternion),T.updateMatrixWorld(),w=T,R.update(z,T),S.update(z.pilot.p,z),m(z,c,T)}function M(){if(!l.battle)return{};const T=z;return b.copy(l.up).applyQuaternion(v.copy(l.orientation).invert()),{battle:{bank:Math.atan2(b.x,b.y),transfer:T.transfer,time:T.time,phase:T.phase,stage:T.stage,remaining:T.enemies,complete:T.complete,throttle:l.lever,jet:l.jet,drift:l.drifting,airbrake:l.airbrake,boost:l.boost,fired:T.fired,hits:T.streak,eliminations:T.eliminations,shield:T.shield,hull:T.pilot.hp,lost:T.lost,respawn:T.respawn,ships:T.vessels.filter(C=>!C.death).length,fighters:T.craft.filter(C=>!C.death&&!C.waiting).length,objective:T.priority?.name,intercepts:T.intercepts,relays:T.relays.map(C=>C.hp),runwayLaunches:T.runwayLaunches,nodes:T.nodes.map(C=>C.hp),buildings:A.buildings}}}return{start:y,step:x,update:g,stats:M,get readout(){return z},get mirror(){return l.battle?S?.mirror:null}}}const n2=""+new URL("radiance-DF_lJa1K.gz",import.meta.url).href;function r2(){const a=[],e=[],o=[];function l(p,f){const r=a.length/3;for(let i=0;i<=38;i++){const n=i/38,c=n*n;for(let h=0;h<=62;h++){const u=h/62,b=u*Math.PI*2;let m,v,w;if(p)if(p===1){const z=2.01+7.22*u,k=-5.31+.941*(z-1.91)+.068*(z-5.5)**2;m=f*(z+c*(.49+3.79*u)),v=-.63-.096*(z-4)+.05*Math.pow(Math.max(0,z-7.2),2),v+=Math.sqrt(c)*4.12+1.63*c,w=k+16.1*c}else{const z=.029+(1.24+c*.96)*Math.sqrt(c);m=f*(9.06+3.9*c)+Math.cos(b)*z,v=-.52+Math.sin(b)*z+.67*c,w=2.57+19.3*c}else{const z=Math.sqrt(c)*3.51+4.32*c;m=z*Math.cos(b)*(1+.43*c),v=-.153+z*Math.sin(b)*(.84-.14*c),w=-11.02+28.47*c}if(a.push(m,v,w),e.push(u,c,p),h<62&&i<38){const z=r+i*63+h;o.push(z,z+1,z+62+1,z+1,z+62+2,z+62+1)}}}}l(0,0);for(const p of[-1,1])l(1,p),l(2,p);const d=new Ae;return d.setAttribute("position",new A0(a,3)),d.setAttribute("flow",new A0(e,3)),d.setIndex(o),d.computeVertexNormals(),d}const i2=`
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
}`,l2=`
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
}`;function c2(a){const e=new Ae,o=[],t=[],s=i0(672);for(let d=0;d<198;d++){const p=d%2?1:-1,f=s(2.76,9.3),r=s(.5,1.2),i=-4.6+(f-1.91)*.98,n=s(-.68,-.3);o.push(f*p,n,i,f*p,n,i);const c=s();for(let h=0;h<2;h++)t.push(c,r,h)}e.setAttribute("position",new A0(o,3)),e.setAttribute("spin",new A0(t,3));const l=new y0({uniforms:a,transparent:!0,depthWrite:!1,blending:lt,vertexShader:`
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
 }`});return new fr(e,l)}function f2(a,e){const o={noise:{value:e},time:{value:0},heat:{value:0},cabin:{value:0}},t=new y0({uniforms:o,vertexShader:i2,fragmentShader:l2,transparent:!0,side:Dt,forceSinglePass:!0,blending:lt,depthWrite:!1}),s=new _0(r2(),t);return s.add(c2(o)),a.add(s),s.visible=!1,function(d,p,f){s.visible=d.heat>.071,o.heat.value=d.heat,o.time.value=p,o.cabin.value=f}}const{smoothstep:ss}=n0,yo=L(),ns=L(),d2=L(),rs=new k0,ca=[[10,yi-1940,-246],[31,89500,-1010],[85,38200,-920],[115,14900,-565],[144,5050,-202],[162,2120,-168],[180,112,0]];function u2(a,e){for(let o=1;o<ca.length;o++){const[t,s,l]=ca[o-1],[d,p,f]=ca[o];if(a>d&&o!==ca.length-1)continue;const r=d-t,i=I0((a-t)/r,0,1);e.alt=s+(p-s)*i*i*(3-2*i)+r*i*(1-i)*((1-i)*l-i*f),e.slope=6*i*(1-i)*(p-s)/r+(1-4*i+3*i*i)*l+i*(3*i-2)*f;return}}const Cs={x:0,y:0,pitch:0,yaw:0,roll:0,thrust:0,brake:!1,boost:!1};function h2(a){const e=U1(),o=U1(),t={...Cs,boost:!0};function s(r){L1(r.position,e),r.altitude=e.height,r.elevation=e.height>6e3?0:Math.max(0,xs(a,e.x,e.y)),r.battle&&r.defense&&e.height<6e3&&(r.elevation=Ke(699500-e.y,-15600-e.x,r.elevation)),r.clearance=r.altitude-r.elevation,r.up.copy(e.up),r.downrate=-r.velocity.dot(e.up),r.air=Math.exp(-Math.max(0,r.altitude)/5900),r.range=r.position.length(),r.travel=r.battle?0:ss(r.range,4800,16e3)}function l(r,i,n){let c=0;for(let h=0;h<=16;h++){const u=h*.27*n;L1(d2.copy(r.position).addScaledVector(i,u),o),c=Math.max(c,xs(a,o.x,o.y)-.245*u)}return c+ss(c,0,165)*58}function d(r,i,n){if(s(r),!r.guided)return i;const c=r.routeTime+=n;if(c<10)return{...Cs,boost:!0};const{up:h,ahead:u,right:b,height:m}=e,v=r.velocity.length();u2(c,e);const w=I0((c-130)/44,0,1)*Math.PI*2,z=.228*Math.sin(w)*Math.sin(w*.5),k=.051*Math.sin(w)*Math.sin(w*.5);yo.copy(u).multiplyScalar(Math.cos(k)).addScaledVector(b,Math.sin(k));const A=m<5300?l(r,yo,v)+110:0,R=Math.max(e.slope+(e.alt-m)*.62,(A-m)*1.46),S=I0(R/Math.max(440,v),-.72,.65);return yo.multiplyScalar(Math.sqrt(1-S*S)).addScaledVector(h,S),rs.copy(r.orientation).invert(),yo.applyQuaternion(rs),ns.copy(h).applyQuaternion(rs),t.yaw=I0(-Math.atan2(yo.x,-yo.z)*3.1,-.66,.66),t.pitch=I0(Math.asin(I0(yo.y,-1,1))*3.1,-.67,.67),t.roll=I0((Math.atan2(-ns.x,ns.y)+z)*1.62,-.48,.48),t}function p(r,i){if(!r.travel)return;const n=r.velocity.length(),c=r.air,h=(r.guided?.00115:2875e-7)*c*n*n*r.travel;r.drag=h,n>.001&&r.velocity.multiplyScalar(1/(1+h*i/n));const u=Math.min(1,Math.sqrt(c)*Math.pow(n/3760,3)*6);if(r.heat+=(u-r.heat)*kt(u>r.heat?1.65:.34,i),!r.assist&&!r.guided&&r.velocity.addScaledVector(r.up,-7.48*i*(Qe/(Qe+r.altitude))**2*r.travel),r.clearance<4200&&r.assist&&!r.guided){const b=-r.velocity.dot(r.up);if(b>0){const m=Math.sqrt(610*Math.max(0,r.clearance-35));b>m&&r.velocity.addScaledVector(r.up,Math.min(b-m,360*i))}}}function f(r){s(r);const i=r.lens?Math.max(r.minClearance,1+21*ss(r.velocity.length(),0,108)):22;if(r.clearance>=i)return;const n=-r.velocity.dot(r.up);r.position.addScaledVector(r.up,i-r.clearance),n>0&&r.velocity.addScaledVector(r.up,n*1.04),n>10&&(r.jolt=Math.min(1,n/110)),s(r)}return{drive:d,atmosphere:p,contact:f,survey:s,data:a}}function p2(a,e){const o=U1(),t=L();e.wrapS=e.wrapT=c1;const s=Fe.clone(),l={climate:{value:new Io(1,1,0,0)},terrainBase:{value:t},planetUp:{value:o.up},mapEast:{value:o.right},mapNorth:{value:o.ahead},cartesian:{value:new ue},terrainTime:{value:0},altitude:{value:0},noise:{value:a},solar:{value:Fe},weather:{value:e},heating:{value:0},engagement:{value:0},harborActive:{value:0},cityRoof:{value:null},streetAtlas:{value:null},exposure:{value:0}};function d(p,f,r){L1(p.position,o),t.copy(f),l.cartesian.value.set(o.x,o.y),l.altitude.value=o.height,l.terrainTime.value=r,l.heating.value=p.heat,l.engagement.value=+!!p.battle,l.harborActive.value=+!!(p.battle&&p.defense),l.exposure.value=p.ev+(l.harborActive.value?.51*(1-n0.smoothstep(o.height,3200,15600)):0),p.light?Fe.copy(p.light):Fe.copy(s),l.climate.value.fromArray(p.climate)}return{params:l,frame:o,update:d}}const Ba=`
vec3 groundLight(float sourceHeight) {
  float twilight=smoothstep(-.232,.023,sourceHeight);
  return mix(vec3(.113,.139,.197),vec3(1.),twilight);
}
vec3 nightAir(float sourceHeight) {
  return vec3(.008,.013,.028)*(1.-smoothstep(-.205,.013,sourceHeight));
}
`,Kt=`
${Ba}
const float R=${Qe.toFixed(5)};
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
`;function m2(){const o=new Uint8Array(2304),t=new Float64Array(2304),s=new Uint8Array(2304),l=i0(21558),d=[];for(let n=-6;n<=6;n++)for(let c=-6;c<=6;c++)d.push([c+48,n+48,Math.exp(-(c*c+n*n)/(2*1.44*1.44))]);function p(n,c){o[n]=c;const h=n%48,u=Math.floor(n/48),b=c?1:-1;for(const[m,v,w]of d)t[(h+m)%48+48*((u+v)%48)]+=b*w}function f(n){let c=-1,h=-1/0;for(let u=0;u<2304;u++){if(o[u]!==n)continue;const b=n?t[u]:-t[u];b>h&&(h=b,c=u)}return c}const r=2304/8;for(let n=0;n<r;){const c=Math.floor(l(0,2304));o[c]||(p(c,1),n++)}for(let n=0;n<2304;n++){const c=f(1);p(c,0);const h=f(0);if(p(h,1),c===h)break}const i=o.slice();for(let n=r-1;n>=0;n--){const c=f(1);p(c,0),s[c]=Math.floor(256*n/2304)}for(let n=0;n<2304;n++)i[n]&&p(n,1);for(let n=r;n<2304;n++){const c=f(0);p(c,1),s[c]=Math.floor(256*n/2304)}return new l1(s,48,48,B1)}let Xo;function x2(){return Xo||(Xo=m2(),Xo.wrapS=Xo.wrapT=c1,Xo.needsUpdate=!0),Xo}function v2(){const e=new Float32Array(2097152),o=i0(91567);for(let f=4;f<=128;f*=2){const r=Float32Array.from({length:f**3},()=>o(-1,1)),i=new Int32Array(128),n=new Int32Array(128),c=new Float32Array(128);for(let b=0;b<128;b++){i[b]=Math.floor(b*f/128),n[b]=(i[b]+1)%f;const m=b*f/128-i[b];c[b]=m*m*(3-2*m)}let h=0;const u=.58*(4/f)**.59;for(let b=0;b<128;b++)for(let m=0;m<128;m++){const v=f*(f*i[b]+i[m]),w=f*(f*i[b]+n[m]),z=f*(f*n[b]+i[m]),k=f*(f*n[b]+n[m]);for(let A=0;A<128;A++){const R=i[A],S=n[A],y=c[A],x=r[v+R]+y*(r[v+S]-r[v+R]),g=r[w+R]+y*(r[w+S]-r[w+R]),M=r[z+R]+y*(r[z+S]-r[z+R]),T=r[k+R]+y*(r[k+S]-r[k+R]);e[h++]+=u*((x+c[m]*(g-x))*(1-c[b])+(M+c[m]*(T-M))*c[b])}}}const t=new Float32Array(e.length),s=128/8,l=127;for(let f=0;f<8;f++)for(let r=0;r<8;r++)for(let i=0;i<8;i++){const n=s*(i+o(.03,.97)),c=s*(r+o(.03,.97)),h=s*(f+o(.03,.97)),u=s*o(.635,.918),b=1/(u*u);for(let m=Math.ceil(h-u);m<=h+u;m++){const v=1-(h-m)*(h-m)*b;for(let w=Math.ceil(c-u);w<=c+u;w++){const z=v-(c-w)*(c-w)*b;if(z<=0)continue;const k=((m&l)*128+(w&l))*128;for(let A=Math.ceil(n-u);A<=n+u;A++){const R=k+(A&l);t[R]=Math.max(t[R],z-(n-A)*(n-A)*b)}}}}const d=new Uint8ClampedArray(2*e.length);for(let f=0,r=0;f<128;f++)for(let i=0;i<128;i++){const n=(f*7+21&l)*128*128+(3*i+2&l)*128;for(let c=0;c<128;c++,r++){const h=n+(3*c+35&l),u=Math.min(255,Math.max(0,128+244*e[h]));d[2*r]=Math.floor(128+244*e[r]),d[2*r+1]=255*(.383*t[r]+.411*t[h])+.206*u}}const p=new Vi(new Uint8Array(d.buffer),128,128,128);return p.format=Ii,p.wrapS=p.wrapT=p.wrapR=c1,p.generateMipmaps=!0,p.minFilter=O1,p.magFilter=$1,p.needsUpdate=!0,p}const Oa=`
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
`,b2=`
${Kt}
${Oa}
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
`;function Tr(a,e,o,t,s){const l={...a,depth:{value:e},threshold:{value:x2()},logRange:t,clipAB:s,screenHeight:{value:512},pixelStep:{value:0},detailBudget:{value:0},guard:{value:new ue},basis:{value:new ir},slope:{value:new ue},from:{value:new H0}};return new y0({uniforms:l,vertexShader:o,fragmentShader:b2,depthTest:!1,depthWrite:!1})}const No=`
uniform sampler2D heights,vegetation;
uniform highp sampler2DArray contours;
const vec2 extent=vec2(${Nt}.,${Bt}.);
const vec2 finer=vec2(${ke.width}.,${ke.height}.);
const float join=${rt.blend}.;
vec2 alpineCoord(vec2 xy){return (xy-vec2(${rt.west}.,${rt.north}.))/vec2(${rt.step}.,-${rt.step}.);}
const vec2 ratio=vec2(${ke.scale});
vec2 insetCoord(vec2 address){
  vec2 p=1.-abs(fract(address*.5)*2.-1.);
  return ((p*extent-.5)-vec2(${ke.origin}))*ratio;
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
const float span=${zo}.;
vec4 mapPhase(vec2 a){
  float c=mix(${vs},a.x,${bs});
  return vec4(.8125*a.y+1.68*c,1.32*c-.5*a.y,.25*a.y-.89*c,1.75*a.y+2.28*c);
}
// Transform slopes from image coordinates to the east/north tangent
// frame. The Jacobian is smooth enough to interpolate on the terrain grid.
vec4 mapGradient(vec2 p){
  vec2 a=(p+vec2(${gs}.,${ys}.))*(3.14159265359/span);
  vec4 k=cos(mapPhase(a))*vec4(.153,.113,.148,-.053)*3.14159265359;
  vec2 dx=vec2(1.,0.)+${bs}*vec2(1.68*k.x+1.32*k.y,-.89*k.z+2.28*k.w);
  vec2 dy=vec2(0.,1.)+vec2(.8125*k.x-.5*k.y,.25*k.z+1.75*k.w);
  return vec4(dx,dy/max(.1,cos(p.x/R)));
}
vec3 mapping(vec2 p){
  p+=vec2(${gs}.,${ys}.);
  vec2 a=p*(3.14159265359/span);
  vec4 wave=sin(mapPhase(a))*vec4(.153,.113,.148,-.053);
  vec2 shift=vec2(wave.x+wave.y,wave.z+wave.w);
  float mass=.58*sin(.82*a.x+.6875*a.y)+.36*cos(1.12*a.x-.3125*a.y)+.24*cos(2.19*a.x+.5*a.y);
  float basin=1.-smoothstep(94000.,184000.,length(p));
  float cutoff=110.+3180.*basin+max(0.,mass)*1270.+smoothstep(625000.,742000.,abs(p.x))*3500.;
  vec2 addr=.5+p/span+vec2(${ar}.0,${sr}.0)+shift;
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
  vec2 relative=xy-vec2(0.,${ws}.);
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
${Qi}
float fieldHeight(vec2 xy,vec3 m,float level){
  float height=naturalHeight(xy,m,level);
  return harborActive>.5?estuary(bayPoint(xy),height):height;
}
float heightAt(vec2 xy,float level){
  vec3 m=distance(xy,vec2(0.,${ws}.))>16200.&&marginOf(alpineCoord(xy))<join?mapping(xy):vec3(0.);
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
`;function g2(a){const e=new me(1,1,{minFilter:n1,magFilter:n1,depthBuffer:!1}),o=new H1,t=new _0(new $s(2,2),new y0({uniforms:a,depthTest:!1,depthWrite:!1,vertexShader:`
      void main(){gl_Position=vec4(position,1.);}
    `,fragmentShader:`
    ${Kt}
    ${No}
    ${Oa}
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
    }`}));return t.frustumCulled=!1,{texture:e.texture,read(s){const l=s.getRenderTarget();s.setRenderTarget(e),s.render(t,o),s.setRenderTarget(l)}}}const Rr=`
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
`,Cr=`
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
`;function y2(a){const t=new H0,s=new Io,l=new me(256,256,{depthBuffer:!1}),d=new ue;let p=-1/0;const f={standOrigin:{value:d},standMap:{value:l.texture}},r=new H1,i=new _0(new $s(2,2),new y0({uniforms:{...a,standOrigin:f.standOrigin},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
    void main(){ st=uv; gl_Position=vec4(position,1.); }`,fragmentShader:`
    ${Kt}
    ${No}
    ${Oa}
    ${Rr}
    ${Cr}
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
    }`}));return i.frustumCulled=!1,{uniforms:f,refresh(n){const{cartesian:c,solar:h,climate:u,terrainTime:b}=a,m=b.value;if(p<=m&&m-p<1.4&&d.distanceToSquared(c.value)<320**2&&s.equals(u.value)&&t.distanceToSquared(h.value)<1e-6)return;d.copy(c.value).divideScalar(16).round().multiplyScalar(16),s.copy(u.value),t.copy(h.value),p=m;const v=n.getRenderTarget();n.setRenderTarget(l),n.render(i,r),n.setRenderTarget(v)}}}function w2(a,e,o,t){const s=i0(18017),l=L(.014,.412,.031);a(L(-.024,-.171,-.03),L(.011,.23,-.013),.041,.024,7),a(L(.011,.222,-.013),l,.025,.022,7);function d(p,f,r){const i=s(0,Z);r=Math.round(r*1.466);for(let n=0;n<r;n++){const c=(n+s(.09,.89))/r,h=i+n*2.399963+s(-.138,.138),u=L(Math.cos(h),0,Math.sin(h)),b=L(-u.z,0,u.x),m=s(.04,.33)+c*1.31,v=.137+Math.pow(c,1.8)*2.32+s(0,.36),w=f*s(.73,1.25)*(1-.41*c*c),z=w*s(.023,.044),k=s(-.72,.68),A=p.clone().addScaledVector(u,.014);A.y-=c*.093;const R=2+c*.738+s(-.062,.062);for(let S=0;S<=4;S++){const y=S*.25,x=m+y*v,g=u.clone().multiplyScalar(Math.sin(x));if(g.y=Math.cos(x),S>0){const q=x-.125*v;A.addScaledVector(u,.25*w*Math.sin(q)),A.y+=.25*w*Math.cos(q),A.addScaledVector(b,k*y*w*.058)}const M=b.clone().applyAxisAngle(g,k*y),T=M.clone().cross(g),C=z*(1-.992*y*y),D=o.length/3;for(const q of[-1,1]){const U=A.clone().addScaledVector(M,q*C),V=T.clone().addScaledVector(M,q*.36).normalize();e(U,V,(q+1)*.5,y,R)}S>0&&t.push(D-2,D-1,D,D,D-1,D+1)}}}for(const[p,f,r,i,n]of[[-.156,.707,.134,.28,68],[.176,.764,-.023,.226,61],[-.017,.969,-.136,.293,93],[.088,.564,.136,.195,49]]){const c=L(p,f,r),h=L(p*.54,f*.58+.145,r*.86);a(l,h,.016,.021,6),a(h,c,.021,.014,6),d(c,i,n)}for(let p=0;p<7;p++){const f=p*2.4,r=L(.079*Math.sin(f),-.026,.079*Math.cos(f)),i=L(Math.sin(f)*s(.124,.238),s(.244,.517),Math.cos(f)*s(.126,.251)),n=i.clone().add(L(.086,s(.013,.079),-.029));a(r,i,.0011,817e-6,3),a(i,n,826e-6,51e-5,3);for(let c=0;c<19;c++){const h=i.clone().lerp(n,c/19),u=c*.737+p,b=h.clone().add(L(s(.017,.055),s(-.024,.035),Math.cos(u)*.029)),m=L(Math.sin(u)*.00293,.00216,Math.cos(u)*.00291),w=b.clone().sub(h).normalize().clone().cross(m).normalize(),z=o.length/3;for(let k of[-1,1])e(h.clone().addScaledVector(m,k*.32),w,.5*k+.5,.33,3.11),e(b.clone().addScaledVector(m,k),w,.5*k+.5,.95,3.11);t.push(z,z+1,z+2,z+2,z+1,z+3)}}for(let p=0;p<6;p++){const f=2.4*p;d(L(.147*Math.sin(f),.073,.16*Math.cos(f)),s(.133,.27),32)}}function M2(){const a=document.createElement("canvas");a.width=a.height=1536;const e=a.getContext("2d");e.scale(2,2);const o=i0(6599);for(let s=0;s<4;s++){let d=function(p,f,r,i,n){const c=Math.sin(r),h=-Math.cos(r),u=c*i,b=h*i;e.lineWidth=.8+n*n*.21,e.strokeStyle=l(74,110,8),e.beginPath(),e.moveTo(p,f),e.quadraticCurveTo(p+u*.53+i*.042,f+b*.5,p+u,f+b),e.stroke();const m=n>1?6:n?5:9;for(let v=0;v<m;v++){const w=.15+.85*((v+o(.12,1))/m),z=v%2?1:-1,k=r+z*o(.32,1.26),A=p+u*w,R=f+b*w;if(n>0){if(n>1&&o()<.141)continue;d(A,R,k*.853,i*o(.44,.82)*(1.08-w*.54),n-1)}else{const S=o(.39,1.31)*(.71+.32*w),y=o(1.92,5.33)*(s===0?.66:1),x=o(48,228),g=o(121,249),M=o(.82,2.34),T=Math.sin(5.7*A)*.26*M;e.save(),e.translate(A,R),e.rotate(k-Math.PI*.5);for(let C of[-1,1]){const D=M*C*(1+.18*Math.cos(R+C));e.fillStyle=l(157*S*(1+C*.119),x*(1+C*.226),g),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.57*y,D*.87+T,1.26*y,D*1.29,2.21*y,T),e.quadraticCurveTo(y,T*.11,0,0),e.fill()}e.strokeStyle=l(199*S,x*1.25,g*.76),e.lineWidth=.43,e.beginPath(),e.moveTo(-.21,0),e.quadraticCurveTo(y,T*.11,2.19*y,T),e.stroke(),e.restore()}}};e.save(),e.translate(s%2*384,Math.floor(s/2)*384),e.beginPath(),e.rect(4,4,376,376),e.clip();const l=(p,f,r)=>"rgb("+[p,f,r].map(Math.floor).join(",")+")";d(192,382,o(-.074,.074),224,3),s===2&&d(192,378,(s%2?1:-1)*.61,170,3),e.restore()}const t=new Fa(a);return t.anisotropy=4,t}function k2(a,e=!1,o=!1){const t=i0(95053),s=[],l=[],d=[],p=[],f=(u,b,m,v,w)=>{s.push(...u.toArray()),l.push(...b.toArray()),d.push(m,v,w)},r=L(0,1,0),i=i0(32145);function n(u,b,m,v,w=4){const z=b.clone().sub(u),k=z.length(),A=z.normalize(),R=L().crossVectors(A,Math.abs(A.z)<.8?L(0,0,1):r).normalize(),S=L().crossVectors(A,R).normalize(),y=w>5?7:w===5?5:m>=.005?2:1;let x=s.length/3;for(let g=0;g<=y;g++){const M=g/y,T=Math.sin(M*Math.PI),C=T*k,D=u.clone().lerp(b,M).addScaledVector(R,C*i(-.084,.084)).addScaledVector(S,C*i(-.067,.067)),q=(m+(v-m)*M)*(1+T*i(-.23,.22));for(let U=0;U<=w;U++){const V=Z*U/w,j=R.clone().multiplyScalar(Math.cos(V)).addScaledVector(S,Math.sin(V));if(f(D.clone().addScaledVector(j,q),j,U/w,M*k/Math.max(.03,6*m),-1),g&&U<w){let I=x+U;p.push(I-w-1,I,I-w,I-w,I,I+1)}}x+=w+1}}function c(u,b,m,v,w){const z=b.clone().cross(r).normalize().applyAxisAngle(b.clone().normalize(),v),k=z.clone().cross(b).normalize(),A=s.length/3,R=t(-.23,.27),S=.44+t(.11,.58);for(let y=0;y<=2;y++)for(let x=0;x<=2;x++){const g=x*.5-.5,M=y*.5,T=u.clone().addScaledVector(b,M).addScaledVector(z,g*m).addScaledVector(k,(g*g*R*2+.073*Math.sin(M*Math.PI))*m).addScaledVector(r,-.13*M*M*m),C=k.clone().addScaledVector(z,-4*g*R).addScaledVector(r,M*.24).normalize();if(f(T,C,(w%2+x*.5)/2,(Math.floor(w/2)+M)/2,S*(.82+.33*M)),x<2&&y<2){const D=A+y*3+x;p.push(D,D+1,D+3,D+3,D+1,D+4)}}}const h=u=>L(.025*Math.sin(10*u),u,.037*Math.sin(u*6.1));if(o)w2(n,f,s,p);else{const u=[-.32,.028,.16,.31,.46,.62,.81,.98],b=[.041,.022,.017,.013,.011,.009,.006,.0018];if(e)for(let m=0;m<10;m++){const v=m*2.399,w=L(Math.cos(v),0,Math.sin(v)),z=L(-w.z,0,w.x),k=w.clone().multiplyScalar(t(.17,.62)).addScaledVector(r,t(.27,.74));n(L(0,-.08,0),k,.014,.004,3);for(let A=0;A<5;A++){const R=w.clone().multiplyScalar(t(.13,.39)).addScaledVector(r,t(.12,.54)).addScaledVector(z,t(-.29,.29));c(k.clone().multiplyScalar(.28+.18*A),R,t(.39,.78),t(0,Math.PI),A%4)}}else{const m=[],v=i0(2831);for(let k=0;k<7;k++){const A=Z*k/7+v(-.29,.23),R=h(v(.051,.098)),S=L(Math.cos(A),0,Math.sin(A)).multiplyScalar(v(.047,.086));S.y=v(.002,.023),n(R,S,v(.011,.021),.0092,7);for(let y of[-1,1]){const x=A+y*v(.2,.84),g=L(Math.cos(x),0,Math.sin(x)).multiplyScalar(v(.039,.086)).add(S);g.y=v(-.037,-.017),n(S,g,y>0?.009:.006,.0019,5)}}for(let k=0;k<19;k++){let A=(k+.47)/19;const R=k*2.399+t(-.204,.204),S=.251+A*.61+t(-.022,.022);m.push(S);const y=h(S),x=t(.18,.309)*Math.pow(Math.sin(Math.PI*A*.855+.364),.56),g=L(Math.sin(R),0,Math.cos(R)),M=L(g.z,0,-g.x),T=y.clone().addScaledVector(g,x*.48).addScaledVector(r,t(.029,.138)),C=T.clone().addScaledVector(g,x*.42).addScaledVector(M,t(-.039,.039)).addScaledVector(r,t(.036,.125));n(y,T,.0113*(1-.48*A),.0064*(1-.58*A),5);const D=T.clone().addScaledVector(M,(k%2?1:-1)*.078).addScaledVector(r,.116);n(T,D,.0037,.00143,3);for(let q=0;q<3;q++){const U=D.clone().addScaledVector(g,.067).addScaledVector(M,(q-1)*.087).addScaledVector(r,.078);n(D,U,.00151,36e-5,3),c(U,g.clone().multiplyScalar(.073).addScaledVector(M,(q-1)*.088).addScaledVector(r,.124),.183,k*2.64+q*1.214,k%4)}n(T,C,.0057*(1-.49*A),.002,3);for(let q=0;q<3;q++){let U=T.clone().lerp(C,q*.5);const V=g.clone().addScaledVector(M,(q-1)*t(.58,1.55)).normalize(),j=t(.099,.173),I=U.clone().addScaledVector(V,j*.68).addScaledVector(r,t(.021,.066));n(U,I,.0031,88e-5,3);const N=I.clone().addScaledVector(V,.077).addScaledVector(M,-.096+.087*q);n(I,N,.00172,29e-5,3);for(let P=0;P<3;P++){const F=I.clone().lerp(U,.91-P*.208),E=V.clone().multiplyScalar(t(.55,1.23)).addScaledVector(r,t(-.47,.92)).addScaledVector(M,t(-.91,.91)),_=t(.089,.175);c(F,E.normalize().multiplyScalar(_),_*t(.81,1.3),P*1.775+t(-.91,.91),Math.floor(t(0,4)))}}}const w=14,z=u.concat(m).sort((k,A)=>k-A);for(let k=0;k<z.length;k++){let A=z[k],R=h(A),S=Math.max(1,u.findIndex(x=>x>=A));const y=n0.lerp(b[S-1],b[S],(A-u[S-1])/(u[S]-u[S-1]));for(let x=0;x<=w;x++){let g=Z*x/w,M=L(Math.cos(g),0,Math.sin(g)),T=s.length/3;f(R.clone().addScaledVector(M,y*(1+.14*Math.sin(g*5+A*33)+.083*Math.sin(3*g-A*13))),M,x/w,A*6,-1),x<w&&k<z.length-1&&p.push(T,T+w+1,T+1,T+1,T+w+1,T+w+2)}}}}a.setAttribute("position",new A0(s,3)),a.setAttribute("normal",new A0(l,3)),a.setAttribute("growth",new A0(d,3)),a.setIndex(p)}const K1=`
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
}`;function z2(a,e,o,t,s){const l=new Hs,d=new _0(t,o);d.frustumCulled=!1,l.add(d);const p=new _0(s.list.caster,s.caster);p.frustumCulled=!1,l.add(p);const f=new me(1024,1024,{format:B1,type:_o,minFilter:n1,magFilter:n1}),r=new H1(-35,35,35,-35,.05,160),i=new Te,n=L(),c=L(),h=L(),u=new E0;let b=-1/0,m=!1,v=1/0;const w=L(),z=L(),k=new ue;return function(R){const{solar:S,planetUp:y,terrainBase:x,cartesian:g,craftHeight:M,shadeMap:T,groveVP:C,mapGain:D,mapEast:q,mapNorth:U}=a;if(D.value=0,!e.visible||S.value.dot(y.value)<.025)return;const V=a.terrainTime.value;if(D.value=1-n0.smoothstep(M.value,58,89),V>=b&&V-b<1/30&&k.equals(g.value)&&z.equals(x.value)&&w.equals(S.value)&&v===a.altitude.value&&m===s.stand.visible)return;b=V,v=a.altitude.value,m=s.stand.visible,k.copy(g.value),w.copy(S.value),z.copy(x.value),r.up.copy(Math.abs(S.value.dot(y.value))>.95?U.value:y.value),c.crossVectors(r.up,S.value).normalize(),h.crossVectors(S.value,c);const j=n.copy(x.value).addScaledVector(y.value,-M.value+6);for(const P of[c,h]){const F=g.value.x*q.value.dot(P)+g.value.y*U.value.dot(P),E=70/1024;j.addScaledVector(P,Math.round(F/E)*E-F)}r.position.copy(j).addScaledVector(S.value,80),r.lookAt(j),r.updateMatrixWorld(),u.makeScale(1/35,1/35,-1/160),C.value.multiplyMatrices(u,r.matrixWorldInverse);const I=R.getClearAlpha(),N=R.getRenderTarget();R.getClearColor(i),R.setRenderTarget(f),R.setClearColor(16777215,1),R.clear(),p.visible=s.stand.visible,R.render(l,r),R.setRenderTarget(N),R.setClearColor(i,I),T.value=f.texture}}const Pr=a=>.163*a-3.68*(1-Math.cos(.234*Math.max(0,a-4.7))),is=a=>16.21-.028*Math.max(0,-a-3)**2-.023*Math.max(0,a-15)**2;function Dr(a){return .307*a+.391*Math.sin(1.24*a)+.216*Math.sin(2.769*a)}function Er(a,e,o){if(a<76||a>138||e<684016||e>684069)return!1;const t=a-112;if(t>-12&&t<25&&Math.abs(e-684056+Pr(t))<(o?2.01:1.96))return!0;const s=a-108;return s<9&&s>-31&&Math.abs(e-684041+Dr(s))<(o?2.19:1.87)}const S2=`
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
}`;function A2(a,e){const o=new e0,t=i0(21995),s=4801856,l=8159864,d=5393986,p=(i,n,c)=>[i,is(i)+c,n+Pr(i)];for(let i=-74;i<160;i++){const n=i*.15;o.box(...p(n+.075,0,-.046),.145,.092,2.39,s0(6903625,t(.58,1.173)),[0,0,Math.atan((is(n+.15)-is(n))/.15)]);for(const c of[-1,1])i%2===0&&o.tube(...p(n+.071,c*1.027,.002),.011,.004,8087893,7,[Math.PI/2,0,0])}for(let i=-7;i<16;i++){const n=1.5*i;o.box(...p(n,0,-.149),.134,.147,2.69,s);for(const c of[-1,1]){const h=1.164*c;for(let u=0;u<3;u++){const b=n+.5*u;for(const[m,v,w,z]of[[-.177,.153,s,.185],[.119,.059,d,.055],[1.041,.059,s,.062],[1.096,.049,l,.037]])o.beam(p(b,h,m),p(b+.5,h,m),v,w,z)}o.box(...p(n,h,-1.25),.129,2.58,.137,s0(3157029,.86)),o.box(...p(n,h,.501),.084,1.109,.104,s0(7623994,t(.68,1.06))),o.box(...p(n,h,1.035),.099,.058,.123,s),o.box(...p(n,h,.103),.086,.206,.136,d);for(const u of[.051,.162,.971])o.tube(...p(n,h-.053*c,u),.014,.038,l,7);for(let u=1;u<14;u++){const b=n+1.5*u/14;o.box(...p(b,h,.58),.011,.924,.011,s0(6182729,t(.68,1.09)))}}}const f=new y0({uniforms:e,side:Dt,vertexColors:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      ${Kt}
      ${No}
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
      ${K1}
      ${Ba}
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
      }`}),r=o.mesh(a,f,!1);return r.frustumCulled=!1,i=>{const n=e.cartesian.value;r.visible=i.altitude<182&&Math.abs(n.x-112)<207&&Math.abs(n.y-684056)<202}}function T2(a,e){const o=[],t=[],s=[],l=[],d=i0(321375);function p(c,h,u,b,m){o.push(c.x,c.y,c.z),t.push(h.x,h.y,h.z),s.push(u,b,m)}function f(c,h,u,b=1){const m=new ho(c.map(([S,y,x])=>L(S,x,-y))),v=m.getLength(),w=Math.min(63,Math.ceil(v*(b===1?11:6))+2),z=m.computeFrenetFrames(w,!1),k=m.getSpacedPoints(w),A=b===1?17:9,R=d(0,11.8);for(let S=0;S<=w;S++){const y=S/w,x=z.normals[S],g=z.binormals[S];let M=o.length/3;const T=(h+(u-h)*y)*(.979+.099*Math.sin(29*y+R)+d(-.04,.04)),C=[];for(let D=0;D<=A;D++){const q=D/A*Z,U=x.clone().multiplyScalar(Math.cos(q)).addScaledVector(g,Math.sin(q)),V=.095*Math.sin(q*4+.81*S)+.104*Math.sin(q*7+y*8+R),j=k[S].clone().addScaledVector(U,T*(1+V));if(p(j,U,R+D/A,v*y/(.159+6*h),0),C.push({p:j,n:U}),S<w&&D<A){const I=M+D;l.push(I,I+A+1,I+1,I+1,I+A+1,I+A+2)}}k[S].knots=C}for(const S of k)for(const{p:y,n:x}of S.knots)if(!(x.y<-.18||d()>.51+.61*x.y))for(let g=0;g<(b===1?9:3);g++){const M=y.clone().addScaledVector(x,-.008);M.x+=d(-.033,.033),M.z+=d(-.041,.041);const T=d(.0015,.0076),C=M.clone().addScaledVector(x,d(.011,.068));C.y+=d(-.051,.021),C.x+=d(-.023,.027);const D=o.length/3,q=d(.313,1.19);p(M,x,R,0,q*.4),p(C,x,R,1,q),p(M.add(L(T,.001,-T*.71)),x,R,0,q*.451),l.push(D,D+1,D+2)}}f([[118.03,56.92,14.65],[117.831,56.903,16.59],[117.519,57.079,17.96],[117.211,57.512,19.2],[117.321,58.123,23.89],[118.61,59.024,25.36]],.276,.102),f([[117.39,57.26,18.38],[116.75,58.42,18.71],[115.71,58.67,18.955],[115.3,58.98,19.57]],.096,.008,2),f([[117.29,57.449,19.11],[118.59,56.72,19.63],[118.956,54.5,20.212],[119.8,53.9,20.741]],.163,.019,2),f([[121.5,53.11,14],[121.77,53.64,16.91],[121.72,53.174,19.34],[121.951,52.814,22.71],[120.66,52.56,26.24]],.322,.065),f([[145.45,85.51,14.421],[144.47,85.52,15.492],[143.55,85.54,15.754],[143.02,85.382,15.391],[142.52,85.63,15.248],[141.889,85.442,15.03],[141.06,85.82,14.683]],.17,.063),f([[143.41,85.509,15.624],[143.641,85.127,16.497],[143.47,84.84,17.05],[142.941,84.64,17.456],[142.79,84.021,18.279]],.078,.021),f([[143.477,84.84,17.05],[143.163,84.704,16.772],[142.875,84.506,16.677],[142.51,84.083,16.323]],.046,.009,2),f([[142.27,85.55,15.145],[141.934,85.12,15.27],[141.168,85.35,15.396],[140.83,85.98,15.149]],.044,.011,2),f([[104.102,45.52,11.87],[103.696,44.61,12.89],[103.522,43.337,12.659],[103.972,42.493,12.461],[103.471,41.74,11.99]],.181,.098),f([[103.51,43.471,12.69],[104.036,43.481,13.212],[104.05,44.271,13.63],[104.22,45.14,13.693],[104.642,45.16,13.41]],.103,.037),f([[103.521,43.337,12.659],[103.41,42.873,12.973],[102.811,42.06,13.142],[102.371,41.812,13.99]],.071,.011,2);const r=new Ae;r.setIndex(l);for(const[c,h]of[["position",o],["normal",t],["basis",s]])r.setAttribute(c,new A0(h,3));const i=new y0({uniforms:e,side:Dt,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    ${Kt}
    ${No}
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
    ${K1}
        ${Ba}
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
    }`}),n=new _0(r,i);return n.frustumCulled=!1,a.add(n),c=>{const{x:h,y:u}=e.cartesian.value;n.visible=c.altitude<103&&Math.abs(h-119)<105&&Math.abs(u-684058)<105}}function R2(){const a=document.createElement("canvas");a.width=1024,a.height=1024;const e=a.getContext("2d"),o=i0(8991);function t(l,d,p){return"rgb("+Math.floor(l)+","+Math.floor(d)+","+Math.floor(p)+")"}for(const l of[-1,1])for(let d=0;d<63;d++){const p=(d+o(.1,.85))/64,r=208*((.173+.827*Math.pow(Math.sin(Math.PI*p),.53))*(.78+.69*(1-p)))*o(.84,1.1),i=o(-18,12),n=24+68*p+o(-7,9),c=907-854*p,h=o(.64,1.05);for(let u=0;u<31;u++){const b=u/31,m=1-b,v=256+l*r*b,w=c-n*b+i*b*m*4;for(const z of[-1,1]){const k=(8.7+2.1*z)*Math.pow(m,.27)*o(.69,1.14),A=h*o(.79,1.16);e.beginPath(),e.moveTo(v,w+z),e.quadraticCurveTo(v+l*2,w+k*z*.753,v+l*k*1.52,w+k*z),e.quadraticCurveTo(v+l*9.46,w+z*k*.47,v+l*5,w-1),e.fillStyle=t((187-39*z)*A,128+l*z*61,156*A+46*b),e.fill()}}e.beginPath(),e.moveTo(256,c),e.quadraticCurveTo(256+l*r*.5,c-.5*n+2*i,256+l*r,c-n),e.strokeStyle=t(214*h,112,170),e.lineWidth=2.46,e.stroke()}e.fillStyle=t(187,129,211),e.beginPath(),e.moveTo(249,1023),e.lineTo(256,21),e.lineTo(263,1023),e.fill();for(let l=0;l<109;l++){const d=o(-166,166),p=768+d*.428,f=o(14,569),r=o(-71,71),i=o(.353,1.03),n=o(1.81,6.53);e.beginPath(),e.moveTo(p-n,1024),e.bezierCurveTo(p+r,589,747+d,f+138,768+d,f),e.bezierCurveTo(747+d+n,f+138,p+r+n*1.28,589,p+n,1024),e.fillStyle=t(196*i,o(23,221),o(51,231)),e.fill()}const s=new Fa(a);return s.anisotropy=2,s}function C2(a){const e=new La,o=i0(a?719:463),t=[],s=[],l=[],d=a?9:15,p=a?4:10;for(let f=0;f<d;f++){const r=(f+.51)/d,i=f*2.39996+o(-.193,.193),n=(1-.87*r**3)*o(.821,1.221),c=a?.528:o(.153,.242)*(.79+.29*n),h=.91+.575*r,u=(1-r)*o(.914,1.22),b=o(-.61,.761),m=t.length/3;for(let v=0;v<=p;v++){const w=v/p,z=(.61*w*w+.42*w)*n,k=(a?-.16:.07)+w*h+Math.sin(w*Math.PI)*u*.54-u*w**3*.78,A=i+w*w*.179*b;for(let R=0;R<3;R++){const S=(R-1)*c,y=k+S*b+Math.abs(S)*(a?.37:-.27);if(t.push(Math.cos(A)*z-Math.sin(A)*S,y,Math.sin(A)*z+Math.cos(A)*S),s.push(.25*R+(a?.5:0),w,r),v<p&&R<2){const x=m+v*3+R;l.push(x,x+3,x+1,x+1,x+3,x+4)}}}}return e.setAttribute("position",new A0(t,3)),e.setAttribute("parts",new A0(s,3)),e.setIndex(l),e}const P2=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Kt}
${No}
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
}`,D2=`
#include <common>
#include <logdepthbuf_pars_fragment>
${K1}
    ${Ba}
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
}`;function Ln(a,e,o){const t=C2(o),s=new a1(new Float32Array(4*(o?681:212)),4);s.setUsage(Xe),t.setAttribute("plant",s);const l=new y0({uniforms:e,vertexShader:P2,fragmentShader:D2,defines:o?{SEDGE:1}:{},side:Dt}),d=new _0(t,l);d.visible=d.frustumCulled=!1,d.renderOrder=49,a.add(d);let p=0;function f(i,n,c,h){p<s.count&&s.setXYZW(p++,i,n,c,h)}function r(){t.instanceCount=p,s.clearUpdateRanges(),p&&s.addUpdateRange(0,p*4),s.needsUpdate=!0,p=0}return{mesh:d,put:f,submit:r}}function E2(a,e){const o={...e,blades:{value:R2()}},t=Ln(a,o,!1),s=Ln(a,o,!0),l=i0(67315);for(let f=0;f<665;f++){const r=l(f<240?-9:-30,f<240?2:7),i=f%2?1:-1,c=.652+.14*Math.sin(4.41*r)+.204*Math.sin(r*2.07)+l(.159,1.37)**2*1.43;s.put(108+r,684041-Dr(r)+i*c,l(.248,.657),l())}s.submit();let d,p;return f=>{const{x:r,y:i}=o.cartesian.value,n=f.altitude<863&&f.clearance<28;if(s.mesh.visible=n&&Math.abs(i-684041)<37&&Math.abs(r-101)<45,t.mesh.visible=n,!n)return;const c=Math.floor(r/3.59),h=Math.floor(i/3.59);if(d===c&&p===h)return;d=c,p=h;const u=(b,m,v,w)=>{Math.abs(b-r)<25&&Math.abs(m-i)<25&&t.put(b,m,v,w)};for(let b=c-6;b<=c+6;b++)for(let m=h-6;m<=h+6;m++){const v=i0(Math.imul(b,73856093)^Math.imul(m,19349663)),w=(b+v())*3.59,z=(m+v())*3.59;if(Er(w,z,!0))continue;const k=.217+.94*v()**2;u(w,z,k,v()),v()<.18&&u(w+.5,z-.64,k*.681,v())}u(141.69,684083.64,1.255,.119),u(144.41,684084.51,.777,.42),u(144.452,684085.724,.607,.521),u(141.413,684085.719,.327,.861),u(142.98,684082.31,1.09,.72),u(105.3,684039.24,1.34,.317),u(101.62,684041.02,1.49,.75),u(99.63,684045.45,1.313,.51),u(115.921,684058.2,.982,.212),u(104.37,684040.21,1.547,.696),u(102.231,684043.617,1.224,.94),t.submit()}}const qr=12,Ra=8,g1=Nt/Ra,Un=Bt/Ra;function q2(a){const e=new Int16Array(g1*Un);for(let s=0,l=0;s<Bt;s++){const d=(s>>3)*g1;for(let p=0;p<Nt;p+=Ra){let f=0;for(let i=0;i<Ra;i++)f=Math.max(f,a[l++]);const r=d+(p>>3);e[r]=Math.max(e[r],f)}}const o=new Uint16Array(ke.width);for(let s=0;s<o.length;s++)o[s]=ke.origin[0]+s/ke.scale[0]>>3;for(let s=0,l=Nt*Bt;s<ke.height;s++){const d=(ke.origin[1]+s/ke.scale[1]>>3)*g1;for(let p=0;p<o.length;p++){const f=d+o[p];e[f]=Math.max(e[f],a[l++])}}const t=s=>1-Math.abs(s-2*Math.floor(s*.5)-1);return function(l,d,p){if(l>=rt.west-p&&l<=rt.west+ke.width*rt.step+p&&d<=rt.north+p&&d>=rt.north-ke.height*rt.step-p||Math.abs(l)<21100+p&&Math.abs(d-ws)<21100+p)return!0;l+=gs,d+=ys;const f=l*Math.PI/zo,r=d*Math.PI/zo,i=vs+(f-vs)*bs,n=t(.5+l/zo+ar+.153*Math.sin(.8125*r+1.68*i)+.113*Math.sin(i*1.32-r*.5))*(Nt-1),c=t(.5+d/zo+sr+.148*Math.sin(.25*r-.89*i)-.053*Math.sin(1.75*r+2.28*i))*(Bt-1),h=p*2.09*Nt/zo+2,u=p*1.74*Bt/zo+2,b=Math.max(0,n-h>>3),m=Math.min(g1-1,n+h>>3),v=Math.max(0,c-u>>3),w=Math.min(Un-1,c+u>>3);for(let z=v;z<=w;z++)for(let k=b;k<=m;k++)if(e[z*g1+k]>=108)return!0;return!1}}function j2(a,e,o,t,s,l){const d=qr,p=Math.ceil(o/d),f=d*d,r=new a1(new Float32Array(2*p*p),2,!1,f);r.setUsage(Xe),a.setAttribute("tileOrigin",r);let i=1/0,n=1/0;const c=e*(d*.5+1),h=Math.SQRT2*c;return function(b,m){const v=Math.floor(b/e),w=Math.floor(m/e);if(v===i&&w===n)return;i=v,n=w;let z=0;for(let k=0;k<p;k++)for(let A=0;A<p;A++){const R=A*d-(o>>1),S=k*d-(o>>1),y=e*Math.hypot(R+d*.5,S+d*.5);y>s+h||y<t*.72-h||l((v+R+d*.5)*e,(w+S+d*.5)*e,c)&&r.setXY(z++,R,S)}a.instanceCount=z*f,z&&(r.needsUpdate=!0)}}function F2(a,e,o,t,s,l,d,p=!1){function f(R){const S=new a1(new Float32Array(o*o*2),2);return S.setUsage(Xe),R.setAttribute("trunkCell",S),S}const r=f(e),i=new La;i.setIndex(e.index);for(const R of["normal","position","growth"])i.setAttribute(R,e.attributes[R]);const n=f(i),c=new Ua,h=new E0,u=new H0,b=new ja(u,p?7.89:l?5.7:20.5),m=(R,S,y)=>{R.instanceCount=y,S.clearUpdateRanges(),y&&S.addUpdateRange(0,2*y),S.needsUpdate=!0},v=new E0,w=new ue,z=new H0;let k=1/0;function A(R){const S=a.cartesian.value,y=Math.cos(S.x/Qe),x=a.mapEast.value,g=a.mapNorth.value,M=a.planetUp.value;if(h.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),v.equals(h)&&w.equals(S)&&z.equals(a.terrainBase.value)&&k===a.altitude.value)return;v.copy(h),w.copy(S),z.copy(a.terrainBase.value),k=a.altitude.value;const T=Math.floor(S.x/t)-o/2,C=Math.floor(S.y/t)-o/2;let D=0,q=0;c.setFromProjectionMatrix(h);const U=(s+1.1)**2;for(let V=0;V<o;V++)for(let j=0;j<o;j++){const I=T+j,N=C+V,P=Math.imul(I,1597334677),F=Math.imul(N,3812015801),E=Math.imul(I+N,2246822519),_=Math.imul(F^P>>>16,3266489917),O=Math.imul(E^F>>>16,668265263),$=Math.imul(P^E>>>16,198491317),K=(Math.imul(_^$>>>13,2246822519)>>>0)/4294967295,G=(Math.imul(O^_>>>13,2246822519)>>>0)/4294967295,W=(I+K)*t,B=(N+G)*t,Y=W-S.x,t0=B-S.y;if(Y*Y+t0*t0>U||Er(W,B,l||p))continue;const a0=xs(d,W,B);a0<-1.5||a0>(l?932:1217)||p&&(a0<-.54||a0>23.4||K<.46)||(l||n.setXY(q++,I,N),u.copy(a.terrainBase.value).addScaledVector(x,Y).addScaledVector(g,t0*y).addScaledVector(M,a0-a.altitude.value+(p?3.2:l?1.2:8)),c.intersectsSphere(b)&&r.setXY(D++,I,N))}m(e,r,D),l||m(i,n,q)}return{caster:i,select:A}}function L2(){const a=document.createElement("canvas"),e=a.getContext("2d"),o=256;a.width=o*4,a.height=o*2;const t=i0(7133),s=(f,r,i)=>"rgb("+Math.round(f*255)+","+Math.round(r*255)+","+Math.round(i*255)+")";function l(f,r,i,n,c,h){e.strokeStyle=h,e.lineWidth=c,e.beginPath(),e.moveTo(f,r),e.lineTo(i,n),e.stroke()}function d(f,r,i,n,c,h){e.fillStyle=h,e.beginPath(),e.ellipse(f,r,i,n,c,0,Z),e.fill()}for(let f=0;f<8;f++){if(e.setTransform(1,0,0,1,f%4*o,Math.floor(f/4)*o),e.save(),e.beginPath(),e.rect(1,1,o-2,o-2),e.clip(),f<5){const r=f>1,i=t(-14,14),n=h=>128+i*(1-h/249)+Math.sin(h*.052)*2.12;for(let h=244;h>22;h-=4)l(n(h),h,n(h-5),h-5,.6+h*.022,s(.13,.26,.64));const c=[];for(let h=0;h<108;h++){const u=(h+.5)/108,b=h*2.399,m=21+u*(r?187:156),v=t(.44,1)*(r?86*u**.76:87*Math.sin(u*2.96)**.66),w=n(m)+v*Math.cos(b),z=v*Math.sin(b);l(n(m+28),m+28,w,m,t(1,2.5),s(.17,.32,.47)),c.push({x:w,y:m,z,r:v,a:b})}c.sort((h,u)=>h.z-u.z);for(const{x:h,y:u,z:b,a:m}of c){const v=t(.62,1.23)*(r?8:16),w=t(.58,.88)*(1-u*.0021)+b*.0014,z=Math.cos(m);d(h,u,v,v*.81,.12,s(.46*w,.5+.32*z,0));for(let k=0;k<115;k++){const A=t(0,Z),R=t(.06,1.45)*Math.cos(A),S=t(.03,1.27)*Math.sin(A),y=h+R*v*1.24,x=u+S*v+(r?R*z*3.8:0),g=t(.61,1.3)*w*(.89-.59*S);d(y,x,t(.7,4.4),t(.63,2.64),A,s(g,.5+z*.25+R*.21,t(0,.16)))}}}else for(let r=0;r<234;r++){const i=t(-1,1),n=128+t(-42,42),c=t(70,218)*(1-.35*Math.abs(i)),h=.47+r/421;let u=n,b=249;for(let m=1;m<=7;m++){const v=m/7,w=n+i*(24*v+65*v*v)+12*v,z=249-v*c+Math.abs(i)*v*v*t(9,26);l(u,b,w,z,t(1.5,4.4)*(1.07-v*.92),s(h*(.23+.82*v),.5+i*.35,.29+t(0,.32))),u=w,b=z}f>5&&r%10===0&&d(u,b,2,t(7,15),i*.41,s(.93,.53,.94))}e.restore()}const p=new Fa(a);return p.anisotropy=2,p}const U2=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Kt}
${No}
${Mr}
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
    const int batch=${qr};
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
}`,V2=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D atlas;
varying vec3 world;
#ifndef CAST
  ${K1}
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
}`;function I2(a,e,o){const t=y2(e),s=q2(o),l=A2(a,e),d=T2(a,e),p=E2(a,e),f=e.streetAtlas;f.value=L2();const r={value:M2()},i=[];function n(R,S,y,x,g,M){const T=new La,C=R==="SHRUB",D=R==="STRAND",q=R==="GROVE"||C||D;if(q)k2(T,C,D);else if(R==="STONE"){const P=new lr(1,0),F=P.attributes.position,E=[],_=[];for(let O=0;O<F.count;O++){const $=[F.getX(O),F.getY(O),F.getZ(O)];let K=_.findIndex(G=>G.every((W,B)=>W===$[B]));K<0&&(K=_.push($)-1),E.push(K)}T.setAttribute("position",new A0(_.flat(),3)),T.setIndex(E),P.dispose()}else T.setAttribute("position",new A0([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),T.setIndex([0,1,2,0,2,3]);T.instanceCount=y*y;const U={...e,...t.uniforms,atlas:f,leafMap:r,belt:{value:new Io(S,y,x,g)}},V=new y0({uniforms:U,defines:D?{GROVE:1,STRAND:1}:C?{SHRUB:1,GROVE:1}:{[R]:1},side:q?Dt:dr,vertexShader:U2,fragmentShader:V2}),j=new _0(T,V);j.frustumCulled=!1,j.renderOrder=50,a.add(j);const I=["FOREST","BANK","GRASS"].includes(R)?j2(T,S,y,S<5?0:x,g,s):null,N=q?F2(e,T,y,S,g,C,o,D):null;return i.push({stand:j,ceiling:M,type:R,submit:I,list:N}),{stand:j,list:N}}n("GRASS",.336,236,0,39,66),n("STONE",.142,164,0,11.44,24);const{stand:c}=n("BANK",1.741,152,19,128,138),{stand:h,list:u}=n("SHRUB",2.11,26,0,26,930),{stand:b,list:m}=n("GROVE",4.5,20,0,43,1350),v=({material:R})=>new y0({uniforms:R.uniforms,vertexShader:R.vertexShader,fragmentShader:R.fragmentShader,side:R.side,defines:{...R.defines,CAST:1}}),w=v(b),z=n("STRAND",5.61,20,0,49,75);z.caster=v(z.stand);const k=z2(e,b,w,m.caster,z),{stand:A}=n("FOREST",4.5,238,44,523,1400);return n("FOREST",8.1,265,408,1052,2020),n("FOREST",12.5,251,855,1555,2980),{draw(R,S){i.some(({stand:y})=>y.visible)&&t.refresh(R),b.visible&&m.select(S),h.visible&&u.select(S),z.stand.visible&&z.list.select(S),k(R)},trees:i.filter(R=>R.type==="FOREST"||R.type==="BANK").map(R=>R.stand),update(R){l(R),d(R),p(R);for(const{stand:S,ceiling:y,submit:x}of i)S.visible=R.altitude<y,S.visible&&x&&(x(e.cartesian.value.x,e.cartesian.value.y),S.visible=S.geometry.instanceCount>0);c.visible&&=R.clearance<119,h.visible&&=R.clearance<52,z.stand.visible&&=R.clearance<67,b.visible&&=R.clearance<89,A.material.uniforms.belt.value.z=b.visible?41:0}}}const xt=18;function Vn(a,e){const o=[];for(let t=-3;t<=12;t++){const s=4*2**t;let l=1;t>=3&&t<=5&&(l=2),e&&t===2&&(l=2),e&&t>=3&&t<=5&&(l=4),t===6&&(l=e?4:2),t===7&&e&&(l=2),a&&(l=Math.max(1,l/2));const d=s/l;o.push({step:d,extent:72*s,side:72*l/xt})}return o}function jr(a,e=!1){const o=Vn(e,!1),t=Vn(e,!0),s=new La,l=[],d=[];for(let u=0;u<=xt;u++)for(let b=0;b<=xt;b++){const m=u*(xt+1)+b;l.push(b,u,0),b<xt&&u<xt&&d.push(m,m+1,m+xt+1,m+xt+1,m+1,m+xt+2)}s.setAttribute("position",new A0(l,3)),s.setIndex(d);const p=t.reduce((u,b)=>u+4*b.side*b.side,0),f=new a1(new Float32Array(p*4),4);f.setUsage(Xe);const r=new a1(new Float32Array(p),1);r.setUsage(Xe),s.setAttribute("region",f),s.setAttribute("band",r),s.instanceCount=0;const i=new E0,n=new Ua,c=Array.from({length:4},()=>new H0);function h(u){u.updateMatrixWorld();const b=u.fov<34?t:o;i.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),n.setFromProjectionMatrix(i);const m=a.altitude.value,v=a.terrainBase.value,w=a.cartesian.value,z=a.planetUp.value,k=Math.cos(w.x/Qe);for(let x=0;x<4;x++){const g=n.planes[x],M=g.normal,T=M.dot(z);c[x].set(M.dot(a.mapEast.value),M.dot(a.mapNorth.value)*k,g.distanceToPoint(v)-m*T+Math.max(0,T*4320))}const A=a.craftHeight.value,R=A>47400?10:A>6200?7:A>1020?5:A>150?3:0,S=Math.sqrt(2*Math.max(m,0)*51e4)+93e3;let y=0;for(let x=R;x<b.length;x++){const{step:g,extent:M,side:T}=b[x],C=xt*g,D=x===R?0:T/2,q=b[x+1]?.step??g,U=C*.72+q*1.56+M*.014+2.4*M*M/Qe;for(let V=-T;V<T;V++)for(let j=-T;j<T;j++){if(j>=-D&&j<D&&V>=-D&&V<D)continue;const I=(j+.5)*C,N=(V+.5)*C;let P=0;for(;P<4;P++){const F=c[P];if(F.x*I+F.y*N+F.z<-U)break}P<4||(f.setXYZW(y,j*C,V*C,g,q),r.setX(y++,M))}if(M>=S)break}s.instanceCount=y;for(const x of[f,r])x.clearUpdateRanges(),y&&x.addUpdateRange(0,y*x.itemSize),x.needsUpdate=!0}return{geometry:s,prepare:h}}function _2(a,e,o){const t=new ur,s=new H0,l=new me(1,1,{generateMipmaps:!0,minFilter:O1}),d=new Te,p=new ue,f=new Hs,r=new y0({vertexShader:e.material.vertexShader,fragmentShader:e.material.fragmentShader,defines:{REFLECTION:1},uniforms:a}),i=jr(a,!0),n=new _0(i.geometry,r);n.frustumCulled=!1,f.add(n);const c=o.map(M=>{const T=new _0(M.geometry,M.material);return T.frustumCulled=!1,T.renderOrder=M.renderOrder,f.add(T),T}),h=new E0,u=new E0,b=new ue,m=new H0,v=new Io,w=new E0,z=new E0,k=new H0,A=new H0,R=new H0,S=new k0;let y=null,x=-1/0,g;return function(T,C,D){const{planetUp:q,terrainBase:U,altitude:V,waterView:j,mirrorVP:I,mirrorGain:N}=a,P=q.value,F=V.value+s.subVectors(C.position,U.value).dot(P);if(N.value=1-n0.smoothstep(F,900,2650),!N.value||F<0)return;T.getDrawingBufferSize(p);const E=Math.min(.41,Math.sqrt(357e3/(p.x*p.y))),_=Math.ceil(p.x*E),O=Math.ceil(p.y*E),$=a.terrainTime.value,K=D?.visible?D:null;if(K&&(k.copy(P).multiplyScalar(Qe+V.value).sub(U.value),R.subVectors(k,A),y===K&&F>90&&$>x&&$-x<.053&&_===l.width&&O===l.height&&R.length()<Math.min(19,.018*F)&&Math.abs(S.dot(C.quaternion))>.99975&&Math.abs(C.projectionMatrix.elements[5]-u.elements[5])<.06&&C.position.distanceToSquared(s.setFromMatrixPosition(h))<6.25&&m.equals(a.solar.value)&&v.equals(a.climate.value))){I.value.multiplyMatrices(w,z.makeTranslation(R.x,R.y,R.z));return}if(K===y&&$>=x&&$-x<1/30&&_===l.width&&O===l.height&&g===F&&h.equals(C.matrixWorld)&&u.equals(C.projectionMatrix)&&b.equals(a.cartesian.value)&&m.equals(a.solar.value)&&v.equals(a.climate.value)){I.value.copy(w);return}y=K,A.copy(k),S.copy(C.quaternion),x=$,g=F,h.copy(C.matrixWorld),u.copy(C.projectionMatrix),m.copy(a.solar.value),b.copy(a.cartesian.value),v.copy(a.climate.value),l.setSize(_,O),t.position.copy(C.position).addScaledVector(P,-2*F),t.up.set(0,1,0).applyQuaternion(C.quaternion).reflect(P),t.lookAt(C.getWorldDirection(s).reflect(P).add(t.position)),t.aspect=C.aspect,t.fov=2*Math.atan(Math.tan(C.fov*Math.PI/360)*1.14)*180/Math.PI,t.near=.5,t.far=C.far,t.updateProjectionMatrix(),t.updateMatrixWorld(),i.prepare(t),w.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),I.value.copy(w),T.getClearColor(d);const G=T.getClearAlpha();T.setRenderTarget(l),T.setClearColor(0,0),T.clear();for(let W=0;W<c.length;W++)c[W].visible=F<444&&o[W].visible;D?.visible&&f.add(D),T.render(f,t),D?.visible&&f.remove(D),T.setRenderTarget(null),T.setClearColor(d,G),j.value=l.texture}}const N2=`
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
`,B2=`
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
`,Fr=Kt+No+N2+`
varying vec3 point;
varying vec2 patchXY;
varying vec4 slopeJacobian;
varying float sunVis;
`,O2=`
#include <common>
#include <logdepthbuf_pars_vertex>
`+Fr+`
attribute vec4 region;
attribute float band;
${Rr}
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
}`,$2=`
#include <common>
#include <logdepthbuf_pars_fragment>
`+Fr+`
uniform sampler2D cliff,grain,moss,river,pebbles,ortho,leafNormals;
uniform vec3 planeDir;
uniform float craftHeight;
float heightTex(vec2 uv,float l){return reliefAt(uv,l)*1.28;}
${wi}
${B2}
${K1}
${Oa}
${S2}
${Cr}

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
}`;function H2(a,e,o,t){const[s,l,d,p,f,r,i,n,c,h,u]=t;for(const T of t)T.wrapS=T.wrapT=c1,T.anisotropy=T===p||T===f?4:2;r.wrapS=r.wrapT=vn,r.flipY=!1,r.needsUpdate=!0,c.flipY=!1,c.needsUpdate=!0,u.flipY=!1,u.needsUpdate=!0;const b=new Uint16Array(o.length),m=new Uint16Array(4608);for(let T=0;T<m.length;T++)m[T]=hr.toHalfFloat(T-512);for(let T=0;T<o.length;T++)b[T]=m[o[T]+512];function v(T,C,D,q=1){const U=q===1?new l1(T,C,D):new _i(T,C,D,q);return U.format=B1,U.type=_o,U.wrapS=U.wrapT=vn,U.generateMipmaps=!0,U.magFilter=$1,U.minFilter=O1,U.needsUpdate=!0,U}const w=v(b.subarray(0,Nt*Bt),Nt,Bt),z=v(b.subarray(Nt*Bt),ke.width,ke.height,2),k={...e,vegetation:{value:r},ortho:{value:c},leafNormals:{value:h},seaSlope:{value:u},cliff:{value:s},barkMap:{value:i},barkNormal:{value:n},grain:{value:l},moss:{value:d},heights:{value:w},contours:{value:z},river:{value:p},pebbles:{value:f},craftHeight:{value:0},groveVP:{value:new E0},mapGain:{value:0},shadeMap:{value:null},waterView:{value:null},mirrorVP:{value:new E0},mirrorGain:{value:0}},A=new y0({uniforms:k,vertexShader:O2,fragmentShader:$2}),R=jr(k),S=new _0(R.geometry,A);S.frustumCulled=!1,S.renderOrder=48,a.add(S);const y=I2(a,k,o);function x(T){y.update(T),k.craftHeight.value=T.clearance}const g=_2(k,S,y.trees);function M(T,C,D){R.prepare(C),y.draw(T,C),g(T,C,D)}return{update:x,uniforms:k,mesh:S,reflect:M}}const W2=""+new URL("rings-r9Yon9Wt.bin",import.meta.url).href,K2=""+new URL("ranges-DQtuyYQu.gz",import.meta.url).href,G2=""+new URL("irradiance-tKdsZq3A.gz",import.meta.url).href;function Lr(a,e,o){const t=new Set,s=[],l=a.children.map(d=>[d]);l.push(e.children.filter(d=>d!==o),[o]);for(const d of l){const p=[];for(const f of d)f.traverse(r=>{!r.isMesh||!r.castShadow||t.has(r.geometry)||(t.add(r.geometry),p.push(r))});p.length&&s.push(p)}return s}function Q2(a,e,o,t){const s=new Uint8Array(t),l=Lr(a,e,o).flat().map(f=>f.geometry);if(l.reduce((f,r)=>f+r.attributes.position.count,0)!==s.length){console.warn("Geometry changed. Run npm run bake to update the baked visibility.");return}let p=0;for(const f of l){const r=new Uint8Array(f.attributes.position.count);for(let i=0;i<r.length;i++)r[i]=255-s[p++];f.setAttribute("cover",new Lo(r,1,!0))}}function X2(a,e,o,t){const s=Lr(a,e,o).at(-1);if(s.reduce((p,f)=>p+f.geometry.attributes.position.count*4,0)!==t.byteLength)throw Error("Cockpit geometry changed. Run npm run bake.");let d=0;for(const{geometry:p}of s){const f=p.attributes.position.count*4;p.setAttribute("aperture",new Lo(new Uint8Array(t,d,f),4,!0)),d+=f}}function Y2(a){const e=new Set,o=[];for(const t of a.children){const s=[];t.traverse(l=>{!l.isMesh||!l.castShadow||e.has(l.geometry)||(e.add(l.geometry),s.push(l))}),s.length&&o.push({root:t,meshes:s})}return o}function Z2(a,e){const o=new Uint8Array(e);let t=0;const s=Y2(a).flatMap(d=>d.meshes);if(s.reduce((d,p)=>d+p.geometry.attributes.position.count*3,0)!==o.length)throw Error("Rebuild the yard light field with npm run bake");for(const{geometry:d}of s){const p=t+d.attributes.position.count*3;d.setAttribute("electric",new Lo(o.subarray(t,p),3,!0)),t=p}}const J2=""+new URL("daylight-BkCtX89q.gz",import.meta.url).href,ec=""+new URL("visibility-BNDoXAyA.bin",import.meta.url).href,tc=""+new URL("visibility-VkALRdkW.gz",import.meta.url).href,oc=new Set(["battle","reset","takeover","camera","hud","help","pause","resume","close","escape","fullscreen","sound","finish","regroup"]),V0=a=>document.querySelector(a);function ac(a,e,o,t,s,l){const d=!!document.body.dataset.demo,p=V0(".brand div").firstChild,f=V0("#speed"),r=V0(".assist"),i=V0("#boost"),n=V0(".ruler i"),c=V0("#reticle"),h=V0("#panel"),u=V0("#hud"),b=V0("#regroup"),m=V0("#mode"),v=V0('[data-hold="ShiftLeft"]'),w=V0('[data-hold="Space"]'),z=L(),k=V0("#phase"),A=V0("#height"),R=V0("#trip"),S=V0(".assist b"),y=V0("#lever");let x=-1,g=-1,M=-1,T=-1,C=-1,D=0;function q(E){C=J1.indexOf(E),x=u1.indexOf(E),g=oa.indexOf(E),M=ta.indexOf(E),T=ea.indexOf(E),or(a,E),s(),e.reset(),j()}let U="",V=!1;function j(E=""){if(!E&&a.battle&&l.readout?.complete)return I("reset");t.reset(),U=E,h.hidden=!E,h.classList.toggle("pause",E==="pause"||E==="finish"),h.classList.toggle("finished",E==="finish"),V0("#headline").textContent=E==="finish"?l.readout.stage!=null?"Harbor secured":"Chase complete":E==="pause"?"Flight paused":"Flight controls",E==="finish"&&(V0("#result").textContent=l.readout.stage!=null?"Planetary Defense  ·  "+Math.floor(l.readout.time/60)+"m "+Math.floor(l.readout.time%60)+"s  ·  "+l.readout.eliminations+(l.readout.eliminations===1?" kill  ·  ":" kills  ·  ")+l.readout.lost+(l.readout.lost===1?" loss":" losses"):l.readout.eliminations+" personal kills  ·  "+l.readout.enemies+" escaped"),V0(".resume").firstChild.textContent=E==="finish"?"Fly again ":"Resume flight "}function I(E){if(d&&!oc.has(E))return;if(E==="regroup"&&a.battle&&!U){l.readout.join(a),t.reset(),s(),e.reset();return}if(E==="finish")return j("finish");if(U==="finish"&&["help","pause","resume","escape","close"].includes(E)&&(E="reset"),E==="battle"||E==="reset"&&a.battle){C=T=M=g=x=-1,l.start(),s(),e.reset(),j();return}if(E==="dock"&&(E="reset"),E==="survey"){e.survey();return}if(E==="dim"||E==="bright"){a.ev=Math.min(5,Math.max(-4,a.ev+(E==="bright"?.333:-.333)));return}if(E==="light"){D=(D+1)%3;return}if(E==="formation"){q(J1[(C+1)%J1.length]),e.crewView(C);return}if(E==="weather")return q(ea[(T+1)%ea.length]);if(E==="worksite")return q(ta[(M+1)%ta.length]);if(E==="trees")return q(oa[(g+1)%oa.length]);if(E==="previousView"||E==="nextView"){const O=E==="previousView"?-1:1,$=x<0?O>0?-1:0:x;return q(u1[($+O+u1.length)%u1.length])}if(xn[E])return q(xn[E]);if(E==="takeover"&&!U){a.guided&&t.neutral(),a.guided=!1;return}if(E==="descent"&&a.guided){U&&j(),a.guided=!1,t.reset();return}const _={descent:0,fire:87,mountains:153,soundings:180}[E];if(_!==void 0){C=T=M=g=x=-1,a.reset(),a.guided=!0;for(let O=0;O<_*120;O++)a.step(1/120,Cs);s(),e.reset(),j();return}if(E==="sound"){const O=o.toggle();V0('.tools [data-do="sound"]').setAttribute("aria-pressed",String(O)),P(V0("#sound-state"),O?"On":"Off")}E==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})),E==="hud"&&(V=!V,u.hidden=V,P(V0("#hud-state"),V?"Off":"On")),E==="reset"&&(C=T=M=g=x=-1,a.reset(),s(),e.reset(),j()),E==="help"&&j(U==="help"?"":"help"),(E==="pause"||E==="escape")&&j(U?"":"pause"),(E==="resume"||E==="close")&&j(),U||(E==="camera"&&e.toggle(),E==="wrist"&&e.insertView(),E==="consoles"&&e.consoleView(),E==="wing"&&e.inspect(),E==="crew"&&(e.crewView(),s()),E==="assist"&&!a.battle&&(a.guided=!1,a.assist=!a.assist))}for(const E of document.querySelectorAll("[data-do]"))E.addEventListener("click",()=>{I(E.dataset.do),E.blur()});h.addEventListener("click",E=>{E.target===h&&j()}),document.fullscreenEnabled||(V0('[data-do="fullscreen"]').hidden=!0);const N={value:-1,mode:!1};function P(E,_){E&&E.textContent!==_&&(E.textContent=_)}function F(E,_){if(V)return;const O=Math.round(a.velocity.length());O!==N.value&&(f.textContent=String(O).padStart(3,"0"),N.value=O);const $=a.battle?a.lever:O/(Mi+4998*a.travel),K=Math.max(0,Math.min(100,Math.round(100*$)))+"%";n.style.width!==K&&(n.style.width=K);const G=a.altitude,W=a.clearance,B=a.guided;b.hidden=!a.battle||l.readout.offset<960;const Y=a.battle&&l.readout.stage!=null;P(p,Y?"Planetary Defense":"MERIDIAN"),P(b.lastChild,Y?" Align to objective":" Rejoin squadron"),P(m,a.battle?a.jet?"JET":"SPACE":""),P(v,a.jet?"Airbrake":"Drift"),P(w,a.jet?"Burn":"Boost");const t0=a.battle?l.readout.phase:a.range<13e3?"ORBITAL SHIPYARD":G>58500?"ORBITAL TRANSFER":a.heat>.22?"ATMOSPHERIC ENTRY":G>6900?"UPPER ATMOSPHERE":G>900?"ALPINE RANGE":"LOW ALTITUDE",a0=Math.max(0,Math.ceil(180-a.routeTime)),p0=Math.floor(a0/60)+"∶"+String(a0%60).padStart(2,"0");P(S,a.assist?"ON":"OFF"),r?.classList.toggle("free",!a.assist),P(y,a.battle?"THR  "+Math.round(a.lever*100)+"%":"");const H=C>=0?"FORMATION  "+(C+1)+" / "+J1.length:T>=0?"WEATHER  "+(T+1)+" / "+ea.length:M>=0?"LABORATORY  "+(M+1)+" / "+ta.length:g>=0?"WOODLAND  "+(g+1)+" / "+oa.length:"SURVEY  "+String(x+1).padStart(2,"0")+" / "+u1.length;P(k,e.panel?.toUpperCase()||(a.lens?H:t0)),P(R,B?"Manual":"Descent"),document.body.classList.toggle("guided",B),A.hidden=!a.departed;const X=W>5e3?(G/1e3).toFixed(1)+" KM ASL":Math.max(0,Math.round(W))+" M AGL";P(A,a.lens&&e.nose?Math.round(E.fov)+"°   "+(a.ev>=0?"+":"")+a.ev.toFixed(1)+" EV":B&&a0?p0+"  /  "+X:X),P(i,a.airbrake?"BRAKE":a.drifting?"DRIFT":a.boost>.1?a.jet?"BURN":"BOOST":a.heat>.25?"HOT":"BOOST");const Q=_>.72;Q!==N.mode&&(document.body.classList.toggle("cabin",Q),N.mode=Q),i.style.opacity=String(a.airbrake||a.drifting||a.heat>.25?1:Math.min(a.boost*1.6,1));const{pointer:J,orbit:o0}=t.look;let u0=0,P0=0,pe=!(Y&&l.readout.respawn)&&!U&&!o0&&!e.wing&&!e.nose&&!e.panel;if(J&&!B)u0=J.x,P0=J.y;else if(a.departed||_>.01){z.set(0,0,-1).applyQuaternion(a.orientation).transformDirection(E.matrixWorldInverse),pe&&=z.z<-.1&&!Q,z.applyMatrix4(E.projectionMatrix);const O0=Math.max(_,e.aligned)**3;u0=z.x*O0,P0=z.y*O0}c.style.visibility=pe?"visible":"hidden",pe&&(N.x!==u0||N.y!==P0)&&(c.style.transform=`translate3d(${u0*50}vw, ${-P0*50}dvh, 0) translate(-50%, -50%)`,N.x=u0,N.y=P0)}return{run:I,update:F,get reading(){return D===0?0:D===1?1:.24},get paused(){return!!U}}}const Ca=L(0,-19.977,4),Ur=new k0().setFromAxisAngle(L(.274,.288,.917).normalize(),-.246).multiply(new k0(-.236,-.012,.067,.969).normalize()),va=L(0,-50,-15),Pa=(a,e,o)=>L(a,e,o).sub(Ca).applyQuaternion(Ur).add(Ca).add(va),M0=14605523,d0=10922409,l0=5396314,ge=1513242,vt=12025381,Oe=Math.PI/2,ye=[-1,1];function sc(a,e,o,t,s){const d=Ca.clone().add(va).clone().lerp(Pa(0,-20.66,4),.5),p=va.length();a(...Ca.toArray(),new k0().setFromUnitVectors(L(0,0,1),va.clone().normalize()),()=>{for(const r of[0,p])s.tube(0,0,r,1.267,.57,l0,20),o.tube(0,0,r+.28,1.405,.13,d0,24);for(let r=0;r<4;r++)a(0,0,0,[0,0,r*Oe],()=>{o.tube(-.764,.764,p*.5,.089,p,d0,8),o.tube(-.512,.578,p*.5,.072,p,r%2?M0:vt,6);for(let i=0;i<20;i++){const n=(i%2?1:-1)*.747,c=i*p/20;o.beam([n,.764,c],[-n,.764,c+p/20],.099,d0),o.box(0,.761,c,1.63,.12,.19,i%3?l0:d0),i%5===2&&t.box(.02,.772,c+.73,1.37,.45,1.39,r%3?M0:l0)}});s.tube(0,0,p/2,.427,p,l0,12)}),t.barrel(d.x,d.y,Array.from({length:15},(r,i)=>{const n=Math.PI*.97*(i/14-.5);return[d.z+1.76*Math.sin(n),1.76*Math.cos(n)]}),M0,32,!0);const f=Pa(0,0,0);a(...f.toArray(),Ur,()=>nc(a,e,o,t,s))}function nc(a,e,o,t,s){const l=i0(147038);function d(r,i){s.barrel(0,0,[[r-.51,i],[r-.421,i+.021],[r-.388,i+.021],[r-.305,i],[r-.092,i*.71],[r+.023,i*.63]],d0,48,!0);for(let n=0;n<12;n++)a(0,0,0,[0,0,Z*n/12],()=>{o.beam([0,i,r-.32],[0,.67*i,r+.046],.053,l0,.097);for(const c of[-.064,.043])o.tube(.123,.98*i,r-.28+c,.033,.33,vt,6);o.box(0,.895*i,r-.184,.21,.193,.132,n%3?d0:ge,[-.35,0,0]),o.tube(0,.614*i,r+.057,.053,.115,l0,7)});s.barrel(0,0,[[r,.641*i],[r+.09,.639*i],[r+.18,.56*i],[r+.297,.56*i],[r+.301,.511*i],[r+.18,.518*i]],l0,40),o.tube(0,0,r+.114,.511*i,.105,d0,40),o.tube(0,0,r+.153,.48*i,.051,l0,40),s.tube(0,0,r+.163,.454*i,.063,d0,40);for(const n of ye)o.box(n*.352*i,.06,r+.223,.1,.44,.087,vt)}function p(r,i,n,c,h){for(let u=0;u<c;u++)a(0,0,0,[0,0,Z*u/c+Oe],()=>{for(let b=0;b<n;b++){if((b+u+h)%4===1)continue;const m=(b+.5-n*.5)*i/n,v=.31*i/n;for(const w of ye)o.box(0,r+.018,m+v*w,.104,.072,.091,l0);o.hose([[0,r+.036,m-v],[0,r+.107,m-v],[0,r+.139,m-v+.041],[0,r+.138,m+v-.056],[0,r+.117,m+v],[0,r+.042,m+v]],.026,(u+b)%5?vt:M0,5,8)}})}a(0,-25.89,4,[Oe,0,0],()=>{s.barrel(0,0,[[-5.96,1.05],[-5.49,1.48],[-5.13,1.89],[-4.89,2.12],[4.94,2.12],[5.18,2.03]],l0,48,!0),e.coat(()=>Ms(e,2.151,-4.9,4.99,12238529,6),.5),p(2.158,9.8,6,8,1),d(5.471,2.15);for(let r=0;r<8;r++){const i=2.104*Math.cos(r*Z/8),n=2.104*Math.sin(r*Z/8);o.tube(i,n,5.071,.079,.267,d0,9)}for(let r=0;r<3;r++){const i=.81+r*.174;o.hose([[i,-1.21,-5.48],[i,-1.98,-4.66],[i,-2.089,-3.48],[i,-2.033,1.6],[i,-2.157,3.21],[i,-2.014,4.78],[.845,-1.23,5.43]],.076,r===1?vt:l0,6,20)}for(let r=0;r<8;r++){const i=r*1.241-4.42;o.box(.991,-1.97,i,.69,.36,.112,d0,[0,0,.046]),s.box(-1.71,-1.39,i,.613,.416,1.16,r%4?l0:M0,[0,0,.673])}for(const r of ye)a(r*2.14,0,-.614,[0,r*Oe,0],()=>{o.tube(0,0,.027,.449,.176,l0,28),o.tube(0,0,.119,.338,.107,d0,24),o.tube(0,0,.166,.292,.049,ge,24);for(let i=0;i<8;i++)o.tube(.382*Math.cos(i*Z/8),.382*Math.sin(i*Z/8),.128,.03,.051,M0,8)})}),a(0,-28.339,8.362,[0,0,.025],()=>{s.barrel(0,0,[[-2.797,1.32],[-2.316,1.37],[-2.145,1.797],[-1.886,2.04],[1.613,2.04],[1.81,2.017]],l0,48,!0),e.coat(()=>Ms(e,2.073,-1.729,1.713,12041926,2),.564);const i=[[-.016,0],[-.01,.012],[0,.014],[.01,.012],[.016,0]],n=(c,h,u)=>L(Math.cos(c)*(2.073+u),Math.sin(c)*(2.073+u),h);for(let c=0;c<16;c++){const h=Z*c/16,u=(c+12)%16;if(!(u===3||u===11))for(const b of ye){const m=b*.839;for(const v of[-.625,-.448,.421,.627]){const w=i.map(([z,k])=>Array.from({length:7},(A,R)=>n(h+.027+R*.056,m+v+z,.0058+k)));o.surface(w,10398904,!1,!1)}for(const v of[.027,.187,.36]){const w=[-.67,-.625,0,.625,.67].map((z,k)=>i.map(([A,R])=>n(h+v+A/2.073,m+z,k===0||k===4?.003:.008+R)));o.surface(w,v===.187?11449791:8753564,!1,!1)}if(c%3!==2){const v=h+.25,w=n(v,m+b*.284,.012);o.box(...w.toArray(),.017,.154,.047,1514274,[0,0,v]);for(let z=0;z<5;z++){const k=n(v+.012*z-.024,m+b*.284,.022);o.box(...k.toArray(),.004,.013,z%2?.021:.013,11443068,[0,0,v])}}}}p(2.073,3.41,2,16,2);for(let c=0;c<16;c++)a(0,0,0,[0,0,Z*c/16],()=>{for(let h of ye)s.box(0,2.073-.006,h*1.812,.801,.153,.215,d0),o.box(.205,2.073+.075,h*1.81,.142,.009,.061,ge),o.box(-.21,2.073+.067,h*1.811,.059,.037,.09,l0);if(o.box(.392,2.073-.011,1.972,.044,.065,.452,l0),c===7){for(const h of ye)t.box(.006,2.073-.02,.984*h,.421,.164,.482,M0,[.07*h,-.061,.018]),o.box(-.192,2.073+.06,.976*h,.083,.036,.39,d0),o.tube(.077,2.073+.083,1.129*h,.042,.082,l0,8,[Oe,0,0]);for(const h of[.074,.122])o.hose([[h,2.073+.049,-.98],[h+.053,2.073+.164,-.72],[h+.028,2.073+.191,-.44],[h,2.073+.18,.35],[h+.009,2.073+.148,.726],[h,2.073+.081,.96]],.019,l0,5)}else c%4===3&&(o.box(0,2.073+.027,0,.248,.136,.526,d0),a(0,2.073+.188,0,[-Oe,0,0],()=>{o.tube(0,0,0,.277,.29,l0,20),o.tube(0,0,.158,.22,.068,ge,20),o.tube(0,0,.219,.071,.128,l0,12),o.box(0,.019,.287,.104,.043,.072,vt,[.211,.013,.136]);for(let h=0;h<5;h++){const u=Z*h/5+.158;o.tube(Math.sin(u)*.251,Math.cos(u)*.251,.163,.021,.064,M0,6)}for(let h=0;h<5;h++)o.tube(.154*Math.sin(h*Z/5),.154*Math.cos(h*Z/5),.205,.02,.078,d0,6)}))});s.barrel(0,0,[[1.88,2.058],[2.395,2.096],[2.403,2.039],[1.883,2.027]],(c,h)=>h>=42&&h<=47||h===8||h===9?null:c===1?M0:d0,64);for(let c=0;c<40;c++)c>=26&&c<=30||a(0,0,0,[0,0,c*Z/40],()=>{o.tube(0,2.104,2.246,.019,.064,ge,6,[Oe,0,0]),c%6===1&&o.box(.101,2.12,2.126,.071,.048,.202,l0)});for(let c of ye){const h=c>0?1.51:-1.17;t.box(1.032,-1.866,h,.369,.266,.623,M0,[.132,-.271,.517]),o.hose([[.841,-1.89,h+.163],[.892,-2.156,h+.312],[1.179,-2.064,h+.273],[1.335,-1.749,h-.009],[1.414,-1.624,h-.214]],.037,d0)}s.barrel(0,0,[[1.781,2.052],[1.91,1.916],[2.195,1.36],[2.349,.854],[2.39,.667]],(c,h)=>h%4===0?l0:d0,36,!0);for(let c=0;c<16;c++){const h=c*Z/16;a(0,0,0,[0,0,h],()=>{o.beam([0,.786,2.407],[0,1.964,1.887],.05,l0,.074),!(c===0||c===4||c===9||c===12)&&(s.box(0,1.942,2.125,.621,.094,.467,l0),o.box(.376,1.928,2.1,.062,.124,.477,l0),o.box(.273,1.994,2.254,.127,.085,.056,vt))})}for(const c of ye)t.box(-1.48,c*.857,2.128,.421,.587,.514,M0,[.041,.167,c*.458]),o.box(.458,c*.442,2.453,.107,.229,.127,d0);o.tube(0,0,2.419,.688,.16,ge,36),t.tube(0,0,2.553,.527,.22,M0,28),o.tube(0,0,2.677,.482,.091,l0,26),o.tube(0,0,2.747,.314,.072,d0,22),o.box(0,0,2.812,.314,.108,.087,ge);for(let c=0;c<3;c++)o.hose([[-.376,.165,2.599],[-.97,.239+c*.081,2.442],[-1.068,.041,2.391],[-1.526,-.482,2.114]],.042,c===2?ge:d0);t.box(1.08,-.94,2.377,.617,.42,.614,M0,[.093,-.16,-.413]),o.tube(1.08,-.94,2.839,.178,.471,ge,15),o.tube(1.08,-.94,3.109,.266,.085,d0,21)}),s.box(0,-34.81,3.122,3.13,7.35,.422,l0);for(let r of ye){s.box(r*1.642,-34.867,3.131,.184,7.335,.743,d0),o.tube(r*1.698,-34.972,3.379,.072,7.173,vt,8,[Oe,0,0]),o.beam([r*1.71,-37.82,3.08],[r*.93,-31.17,2.164],.112,d0);for(let i=0;i<5;i++){const n=-32.163-i*1.319,c=l(.57,1.16),h=r*.78;if(!(i===1&&r===-1)){t.box(h,n,3.222+.5*c,1.432,1.21,c,s0(M0,l(.48,1.01))),o.box(h,n,3.23+c,1.216,.982,.094,l0),o.tube(h-.194,n,3.302+c,.341,.157,d0,15),o.tube(h-.194,n,3.395+c,.251,.082,ge,14);for(let u=0;u<4;u++)o.box(h+.309+u*.078,n,3.337+c,.041,.783,.16,d0);o.hose([[h-.334,n+.331,c+3.27],[h-.384,n+.687,c+3.174],[h-.187,n+.702,3.574],[h+.361,n+.623,3.357]],.047,i%2?M0:l0)}}}a(.517,-20.416,5.759,[.226,.05,.012],()=>{for(const r of ye){o.beam([1.26*r,1.291,-.672],[1.23*r,-.857,.54],.12,d0),o.beam([1.23*r,-.857,.54],[.42*r,.671,2.38],.094,d0);for(let i=0;i<5;i++){const n=.204*i;o.hose([[1.23*r,.88,-.191],[1.541*r,-.771,.444],[1.32*r,-.926,.81+n],[.42*r,.514,1.33+n],[.11*r,.434,2.056]],.041,i===1?vt:i%3?M0:ge)}}s.box(-.067,-.071,.971,1.216,1.47,1.614,l0),t.box(.422,-.314,1.314,.918,1.113,1.82,M0,[.08,.031,-.426]);for(let r=0;r<4;r++)o.tube(-.331+r*.211,-.923,1.3,.077,.497,r%3?M0:vt,11,[Oe,0,0]);o.tube(0,.342,2.626,.187,1.294,d0,12),t.box(-.37,.191,2.388,.85,.719,.843,d0,[.215,-.013,.023]),o.box(.29,.032,2.612,.377,.639,.277,ge)});for(const r of ye){for(let i=0;i<2;i++){const n=1.84+.137*i;o.hose([[1.21*r,-30.972,4.96],[n*r,-30.379,5.411],[n*r,-29.881,5.61],[n*r,-28.967,5.64],[n*r,-25.64,5.514],[n*r,-24.935,5.41],[1.17*r,-24.31,5.337]],.047,i===1?l0:d0),o.hose([[1.31*r,-31.286,4.37],[1.606*r,-31.114,4.638],[1.847*r,-30.839,4.273],[2.12*r,-30.68,3.916],[2.21*r,-30.423,3.579],[2.107*r,-29.76,3.46]],.058,i===0?d0:M0)}for(let i=0;i<6;i++)o.box(1.892*r,-29.83+i*.82,5.546,.319,.087,.162,l0);a(r*1.387,-31.041,4.938,[.448,r*.691,.137],()=>{t.box(0,0,0,.479,.295,.659,M0),o.box(0,-.17,.099,.336,.128,.32,l0),o.tube(0,-.247,.099,.109,.113,d0,12,[Oe,0,0]);for(let i of ye)o.beam([.22*i,-.29,.38],[.18*i,.41,-.677],.051,d0)});for(let i=0;i<4;i++){const n=-32.3-i*1.69;o.hose([[1.62*r,n+.32,3.39],[1.88*r,n+.29,3.61],[1.87*r,n-.294,3.58],[1.63*r,n-.324,3.4]],.041,i%2?l0:M0),o.box(1.56*r,n-.157,3.107,.36,.537,.254,l()>.5?d0:M0)}}const f=[[-.51,-30.687,5.25],[-.829,-31.371,5.618],[-.784,-31.95,6.024],[-.294,-31.886,9.89],[-.668,-33.654,5.624],[-.382,-33.812,5.069],[-.23,-33.644,4.211]];for(let r=0;r<f.length-1;r++){const i=L(...f[r]),n=L(...f[r+1]).sub(i),c=n.length(),h=new k0().setFromUnitVectors(L(0,0,1),n.normalize());a(...f[r],h,()=>{const u=r%2?[0,Oe,0]:[Oe,0,0];o.tube(0,0,0,.322,.687,l0,20,u);for(const b of ye){const m=r%2?[.351*b,0,0]:[0,.351*b,0];t.tube(...m,.272,.135,M0,16,u),o.tube(...m,.184,.153,d0,16,u)}if(a(0,0,0,u,()=>{for(let m of ye){o.tube(0,0,.411*m,.238,.036,l0,16),o.tube(0,0,.434*m,.162,.029,ge,14),o.tube(0,0,.455*m,.147,.035,r===3?l0:d0,14),o.box(-.023,0,.478*m,.154,.063,.034,l0),t.box(-.062,.119,.368*m,.331,.299,.241,10328453,[.295,.093,1.282]),o.hose([[-.281,.154,.157*m],[-.224,.259,.442*m],[.083,.267,.51*m],[.248,.077,.472*m],[.291,.145,.217*m]],.034,M0);for(let v=0;v<6;v++)o.tube(.201*Math.sin(v*Z/6),.201*Math.cos(v*Z/6),.438*m,.022,.033,M0,6)}const b=Array.from({length:6},(m,v)=>Array.from({length:16},(w,z)=>{const k=z*Z/16,A=l(.306,.389)-.053*Math.max(0,Math.abs(2.5-v)-1);return L(A*Math.cos(k),A*Math.sin(k),v*.128-.32+l(-.035,.035))}));t.surface(b,(m,v)=>v===11||v===12?null:11774104,!1),o.box(.192,-.261,.12,.219,.163,.246,d0,[.165,.21,-.643]),o.hose([[.03,.093,-.415],[.16,.246,-.428],[.31,.324,-.257],[.292,.365,.171],[.102,.367,.304],[0,.21,.461]],.036,M0,5,9)}),o.hose([[-.34,.051,-.21],[-.44,.182,.062],[-.441,.108,.371],[-.176,0,.561]],.036,r%2?l0:M0),o.tube(0,0,c*.5,.154,c,l0,12),c>2){o.tube(.113,.131,c*.5,.021,c-.401,d0,6),o.hose([[.161,.109,.386],[.207,.08,.647],[.119,.134,1.031],[.104,.149,c-.591],[.137,.227,c-.231]],.031,l0);for(let b=0;b<4;b++)o.box(.184,.007,.619+b*.076,.017,.148,.038,b===0?l0:M0);o.box(.181,.044,c-1.076,.046,.107,.293,d0),t.barrel(0,0,[[.235,.149],[.36,.183],[.478,.171],[c-.48,.162],[c-.31,.189],[c-.204,.14]],9933963,24);for(const b of[.367,.426,c-.376,c-.445])o.tube(0,0,b,.192,.054,d0,16);o.box(.201,0,c-.568,.115,.167,.239,ge)}else t.box(0,0,c*.5,.451,.388,c*.64,M0,[.051,.034,.178])})}}function rc(a,e,o,t,s,l){const r=a.extensions.has("EXT_color_buffer_float")?_o:Va,i=new Gs(256,{type:r,generateMipmaps:!0,minFilter:Ia,depthBuffer:!1}),n=new Ws(.35,22e5,i);n.coordinateSystem=a.coordinateSystem,n.updateCoordinateSystem();const c=new me(256,256,{type:r,depthTexture:new pr(256,256,l?mr:xr)}),h=new me(256/2,256/2,{type:r,depthBuffer:!1}),u="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",b={value:Math.log2(2200001)},m={value:new ue(.35*22e5/(22e5-.35),.35/(22e5-.35))},v=Tr(s,c.depthTexture,u,b,m),w=v.uniforms;w.screenHeight.value=h.height,w.slope.value.set(-1,-1),w.guard.value.set(2,2);const z=new y0({uniforms:{surface:{value:c.texture},cloud:{value:h.texture},depth:{value:c.depthTexture},cutoff:{value:l?m.value.x/90-m.value.y:Math.log2(91)/b.value}},vertexShader:u,fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),k=new H1,A=new _0(new $s(2,2),v);A.frustumCulled=!1;const R=new me(18,18,{type:r,depthBuffer:!1}),S=new y0({uniforms:{field:{value:i.texture}},vertexShader:u,depthWrite:!1,depthTest:!1,fragmentShader:`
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
    `}),y=new H0,x=new H0,g=new Io;t.setProbe(i.texture,R.texture);let M=0,T=-1/0;function C(q){const U=s.terrainTime.value,V=x.distanceToSquared(s.solar.value)>1e-6||!g.equals(s.climate.value),j=y.distanceToSquared(q);if(!M||V||j>4e3*4e3){const E=s.altitude.value,_=s.engagement.value*n0.smoothstep(E,6e3,18e3)*(1-n0.smoothstep(E,41e3,49e3)),O=160+_*Math.min(1740,.06*E),$=_>0?.65:E<24e3?1.2:18;if(!V&&j<O*O&&U>=T&&U-T<$)return;y.copy(q),g.copy(s.climate.value),x.copy(s.solar.value),T=U,M=6}const I=6-M,N=n.children[I],P=a.getRenderTarget(),F=o.visible;n.position.copy(o.position),n.updateMatrixWorld(!0),o.visible=!1,a.setRenderTarget(c),a.clear(),a.render(e,N),o.visible=F,w.basis.value.setFromMatrix4(N.matrixWorld),w.from.value.subVectors(n.position,s.terrainBase.value),A.material=v,a.setRenderTarget(h),a.render(A,k),A.material=z,i.texture.generateMipmaps=I===5,a.setRenderTarget(i,I),a.render(A,k),I===5&&(a.setRenderTarget(R),A.material=S,a.render(A,k)),a.setRenderTarget(P),M--}function D(){for(let q=0;q<6;q++)C(o.position)}return{init:D,take:C}}function ic(a,e,o,t,s,l){const d=o.localToWorld(Pa(6.25,-28.7,9.61)),p=o.children.find(c=>c.material===l),{labEnvironment:f,reflected:r}=l.uniforms,i=new H0;let n;return function(h,u){const b=o.position.distanceTo(h);if(r.value=1-n0.smoothstep(b,305,450),b>=450||i.distanceToSquared(u)<1e-6)return;if(!n){const z=new Gs(128,{type:a.extensions.has("EXT_color_buffer_float")?_o:Va,minFilter:Ia,generateMipmaps:!0});n=new Ws(.17,22e5,z),n.position.copy(d),f.value=z.texture}const m=[p,t,s],v=m.map(z=>z.visible),w=a.autoClear;try{a.autoClear=!0;for(const z of m)z.visible=!1;n.update(a,e),i.copy(u)}finally{a.autoClear=w,m.forEach((z,k)=>z.visible=v[k])}}}function lc(a,e,o){const t=new Ns(2.34,2.34,1);t.translate(0,0,.5);const s={time:{value:0},power:{value:0},noise:{value:e}},l=new y0({uniforms:s,transparent:!0,side:dr,depthWrite:!1,blending:lt,vertexShader:`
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
    }`});for(const d of a.outlets){const p=new _0(t,l);p.position.set(0,0,1.111),p.frustumCulled=!1,d.add(p)}return(d,p)=>{const f=.071+p.throttle*.45+p.boost*.53+p.kick*.25;s.time.value=d,s.power.value=f,o.power.value.set(d,f,p.boost);for(let r=0;r<2;r++){const i=a.outlets[r],n=a.jets[r],c=r===0?-1:1,h=.966+.071*f+.022*p.kick;i.scale.set(h,h,1-.063*p.boost),i.rotation.set(.083*p.spin.x-.03*p.spin.z*c+.04*p.vector.y,.08*p.spin.y-.04*p.vector.x,0),n.scale.setScalar(3.89+2.2*f+.69*p.kick),n.material.opacity=.249+.37*f+.024*Math.sin(41*d)}}}function cc(a,e,{home:o,helmet:t,panel:s},l,d,p){const r=new Gs(192,{type:a.extensions.has("EXT_color_buffer_float")?_o:Va,minFilter:Ia,generateMipmaps:!0}),i=new Ws(.046,5,r),n=new H0(0,1.473,-3.291),c=new y0({uniforms:{cabin:{value:r.texture},center:{value:n},solar:{value:Fe},pits:{value:d},weight:{value:0}},vertexShader:`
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
      }`,side:Ni,transparent:!0,depthWrite:!1,blending:lt}),h=new _0(l.geometry,c);h.renderOrder=82,h.visible=!1,e.add(h),s.uniforms.seat.value=n,p.uniforms.cabinFrame.value=e.matrixWorld,p.uniforms.scuffs.value=d;let u=-1,b=0;const m=new Te;return function(w,z=!1){if(h.visible=w>.943,p.uniforms.surround.value=z?r.texture:null,!h.visible&&!z){u=-1;return}if(c.uniforms.weight.value=n0.smoothstep(w,.945,.998),u>=0&&++b%2)return;const k=a.getRenderTarget(),A=a.getClearAlpha();if(a.getClearColor(m),a.setClearColor(0,0),e.updateWorldMatrix(!0,!1),i.quaternion.copy(e.quaternion),i.position.copy(n).applyQuaternion(i.quaternion).add(e.position),i.updateMatrixWorld(!0),s.uniforms.inside.value=null,t.visible=!1,u<0){r.texture.generateMipmaps=!0;const R=a.autoClear;a.autoClear=!0,i.update(a,o),a.autoClear=R,u=0}else r.texture.generateMipmaps=u===5,a.setRenderTarget(r,u),a.clear(),a.render(o,i.children[u]),u=(u+1)%6;a.setRenderTarget(k),t.visible=!0,s.uniforms.inside.value=r.texture,a.setClearColor(m,A)}}function fc(){let a,e,o,t,s,l,d,p,f,r=!1,i=-1,n=!1,c=!1;function h(){const w=a=new AudioContext,z=(x,g=0)=>{const M=w.createGain();return M.gain.value=g,M.connect(x),M},k=(x,g,M,T)=>{const C=w.createBiquadFilter();return C.type=g,C.frequency.value=M,C.Q.value=T,C.connect(x),C},A=w.createDynamicsCompressor();A.threshold.value=-13,A.knee.value=9,A.ratio.value=7,A.attack.value=.003,A.release.value=.124,A.connect(w.destination),e=z(A),o=k(e,"lowpass",750,.59);const R=w.createBuffer(1,w.sampleRate*5,w.sampleRate),S=R.getChannelData(0);for(let x=0;x<S.length;x++)S[x]=Math.random()*2-1;const y=w.createBufferSource();y.buffer=R,y.loop=!0,s=z(k(o,"lowpass",112,3.1)),l=z(k(o,"bandpass",618,.75)),d=z(k(o,"highpass",950,1.8)),f=w.createStereoPanner(),f.connect(d),y.connect(s),y.connect(l),y.connect(f),y.start(),p=z(o),t=[29.37,29.92,43.7,58.4,87.6,116.9,175.3,350.1,354.2].map((x,g)=>{const M=w.createOscillator();M.type=g===2||g===4?"triangle":"sine",M.frequency.value=x;const T=w.createStereoPanner();return T.pan.value=g%2?-.39:.39,T.connect(p),M.connect(z(T,[.099,.096,.079,.068,.051,.031,.013,.006,.005][g])),M.start(),{oscillator:M,hz:x}})}function u(w,z,k,A,R,S=.011){const y=a.createOscillator(),x=a.createGain();y.type="triangle",y.frequency.setValueAtTime(z,w),y.frequency.exponentialRampToValueAtTime(k,w+R*.42),x.gain.setValueAtTime(1e-4,w),x.gain.exponentialRampToValueAtTime(A,w+S),x.gain.exponentialRampToValueAtTime(1e-4,w+R),y.connect(x).connect(o),y.start(w),y.stop(w+R),y.onended=()=>{y.disconnect(),x.disconnect()}}function b(){return a||h(),r=!r,r&&a.resume(),i=-1,r}function m(w,z,k){if(!a)return;const A=a.currentTime;if(!r||k){e.gain.setTargetAtTime(0,A,.04),i=-1;return}if(A-i<.021)return;const R=w.throttle,S=w.boost,y=Math.min(1.35,w.velocity.length()/ki),x=Math.min(1,Math.abs(w.vector.x)+Math.abs(w.vector.y)+w.spin.length()*.59);S>.17&&!n&&(u(A,91,29,.64,1.08),u(A,171,55,.27,.52),u(A+.054,174,48,.21,.74),u(A+.102,354,921,.04,.72),n=!0),S<.068&&n&&(u(A,264,61,.123,.64),n=!1),w.jolt>.24&&!c&&u(A,129,28,.37,.57),c=w.jolt>.13;const g=(M,T,C)=>M.setTargetAtTime(T,A,C);i<0&&g(e.gain,.71,.071),g(o.frequency,(1240+R*890+840*S)*(1-.66*z),.13),g(s.gain,.28+.58*R+.59*S+.66*w.kick+.52*w.jolt,.041),g(l.gain,.041+.114*R+.113*S+.31*w.kick,.084),g(d.gain,.008+.039*y+.166*x+.19*w.jolt+.31*w.heat+.17*w.air*y+.077*Math.max(0,w.vector.z),.047),g(f.pan,w.vector.x*.53,.053),g(p.gain,.39+.44*R+.46*y+.21*S,.089);for(const{oscillator:M,hz:T}of t){const C=T>150?1+.45*R+.68*S+.23*y:1+.14*R+.12*S+.132*y;g(M.frequency,T*C,T>150?.257:.129)}i=A}function v(w){if(!a||!r)return;const z=a.currentTime;w==="pulse"?(u(z,680,126,.125,.084,.0019),u(z,186,46,.41,.134,.003),u(z+.005,85,33,.32,.201,.006)):(u(z,w==="impact"?123:81,27,.47,.91),u(z+.014,319,68,.108,.43),u(z+.087,89,29,.23,.68))}return{toggle:b,update:m,event:v}}function dc(a){const e=new C0,o=new e0(5.65),t=new e0;o.fair([[-8,.175,-.09,.24],[-5,.62,-.45,.67],[-1,1.381,-.77,1.23],[2,1.6,-.92,1.45],[4.2,1.02,-.61,.9]],13421247,.694,12,1),o.fair([[-5,.22,.41,.75],[-1.44,.67,1,2.01],[.9,.654,1.23,1.67]],2239024,.85,12,1);for(const s of[-1,1])o.plate([[s,-4],[s*2.3,-2.7],[s*8.3,3.88],[s*8.1,4.8],[s*5.51,4.63],[s,2.3]],-.45,.012,8750464,.072),o.plate([[s*3.44,-1.1],[s*4.26,-.19],[s*4.26,3.85],[s*3.44,3.41]],.013,.026,10370337),o.tube(s*7.74,-.224,3,.188,4.24,3290168,8),o.barrel(s*1.82,.142,[[-3.63,.366],[-1.32,.814],[1.6,.903],[2.1,.866],[4.57,.744]],(l,d)=>l===1?11644840:d%2?4276809:2698289,10,!0),o.beam([s*1.76,.21,1.82],[s*3.24,2.634,4.58],.137,6645353,1.36),t.tube(s*1.82,.14,4.602,.524,.154,s0(6867967,9),10),t.box(7.74*s,-.22,5.11,.192,.148,.13,s0(16071697,8)),o.tube(s*1.82,.142,3.88,.836,.42,4869976,10),o.tube(s*1.82,.142,4.38,.796,.28,1448222,10),o.tube(s*3.672,.073,1.77,.164,3.63,7632250,7);return o.mesh(e,a.hull,!1),t.mesh(e,a.lights,!1),e}function uc(a,e){const o=i0(1131),t=[];for(let c=0;c<13;c++){const h=new C0,u=new e0(6),b=new e0;a.add(h);const m=c<5?260:920;h.position.set(o(-.68,.68)*m,o(-.2,.26)*m,-m*o(.51,2.2));for(let v=0;v<29;v++){const w=o(-.56,.56)*m,z=o(-.45,.45)*m,k=o(-.57,.7)*m;let A=(.075+.88*o()**4)*m*.0035;v===0&&(A*=3);const R=s0(o()<.3?10260345:5328460,o(.44,1.26)),S=[o(0,6),o(0,6),o(0,6)];u.box(w,z,k,A*1.71,A*.43,A,R,S),v%4===0&&u.box(w+A*.56,z,k,A*.37,A*2.03,A*.32,3355190,S),v%10===0&&b.box(w,z,k,A*.21,A*.31,A*1.46,s0(16766364,1.13),S)}u.mesh(h,e.rail,!1),b.mesh(h,e.lights,!1),t.push(h)}const s=new Ae,l=[];for(let c=0;c<1820;c++)l.push(o(-125,125),o(-125,125),o(-125,125));s.setAttribute("position",new A0(l,3));const d=new y0({uniforms:{time:{value:0},intensity:{value:1}},vertexShader:`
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
    }`,depthWrite:!1,transparent:!0,blending:lt}),p=new Ks(s,d);p.frustumCulled=!1,a.add(p);const f=new Ae,r=new Float32Array(l.length*2);for(let c=0;c<l.length;c+=3){const h=l[c],u=l[c+1],b=l[c+2];r.set([h,u,b,h,u,b],c*2)}f.setAttribute("position",new A0(r,3));const i=new y0({uniforms:{time:d.uniforms.time,velocity:{value:L()}},transparent:!0,blending:lt,depthWrite:!1,vertexShader:`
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
      }`}),n=new fr(f,i);return n.frustumCulled=!1,a.add(n),(c,h,u)=>{n.visible=!!u&&h>16,n.visible&&i.uniforms.velocity.value.copy(u);for(let b=0;b<t.length;b++){const m=c*(.006+74e-5*b);t[b].rotation.set(-m*.416,m*(b%2?1:-1),m*.28)}d.uniforms.time.value=c,d.uniforms.intensity.value=.62+Math.min(.63,h*.0039)}}function hc(a,e,o){const t=dc(e),s=uc(a,e),l=[],d=[{points:[[-131,53,-376],[-51,92,-483],[388,184,-907],[949,-90,-1589],[1812,-375,-2807],[1779,395,-3815],[102,439,-4357],[-91,-164,-2148],[-99,-83,-959]],speed:73,count:4,offset:.029,scale:1.32},{points:[[433,-31,-724],[176,26,-528],[-53,99,-841],[-123,32,-1653],[559,-207,-2495],[1542,286,-1673],[945,69,-857]],speed:58,count:3,offset:.051,scale:1.27},{points:[[-120,68,480],[13,34,45],[58,29,-245],[143,13,-580],[146,-270,-1483],[522,-621,-1027],[444,-172,580]],speed:101,count:3,offset:.985,scale:.94},{points:[[663,316,-2368],[-242,611,-2491],[-822,928,-1211],[144,572,100],[573,263,-654]],speed:93,count:5,offset:.01,scale:1.33},{points:[[-92,-56,-314],[-38,24,-796],[240,321,-2835],[2658,1285,-3561],[1825,280,1259],[-435,-258,842]],speed:126,count:3,offset:.225,scale:1.03}];for(const{points:k,speed:A,count:R,offset:S,scale:y}of d){const x=new ho(k.map(M=>L(...M)),!0);x.arcLengthDivisions=640;const g=x.getLength();for(let M=0;M<R;M++){const T=new Bi;T.scale.setScalar(y),T.isTraffic=!0,o.push(T);const C=Math.ceil(M/2),D=C*(M%2?-1:1);l.push({obj:T,curve:x,length:g,speed:A,offset:S-C*33/g,side:D})}}const p=l.length,f=t.children.map(({material:k,geometry:A})=>{const R=new s1(A,k,p);return R.instanceMatrix.setUsage(Xe),R.frustumCulled=!1,a.add(R),R}),r=new A0(new Float32Array(p*6),3);r.setUsage(Xe);const i=new Ae;i.setAttribute("position",r);const n=new Ks(i,new y0({transparent:!0,depthWrite:!1,blending:lt,vertexShader:`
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
    `}));n.frustumCulled=!1,a.add(n);const c=L(),h=L(),u=L(),b=L(),m=L(),v=L(0,1,0),w=L(),z=new E0;return(k,A,R)=>{let S=0;for(const y of l){const x=(1+y.offset+k*y.speed/y.length)%1;y.curve.getPointAt(x,h),y.curve.getTangentAt(x,u),y.curve.getTangentAt((x+.012)%1,m),b.crossVectors(u,v).normalize(),y.obj.position.copy(h).addScaledVector(b,y.side*29),y.obj.position.y+=y.side*8,z.lookAt(w,u,v),y.obj.quaternion.setFromRotationMatrix(z),y.obj.rotateZ(-.285-m.dot(b)*1.28+.078*y.side),y.obj.updateMatrix();for(const g of f)g.setMatrixAt(S,y.obj.matrix);for(let g=0;g<2;g++)c.set(g?1.82:-1.82,.14,4.828).applyMatrix4(y.obj.matrix),r.setXYZ(2*S+g,c.x,c.y,c.z);S++}for(const y of f)y.instanceMatrix.needsUpdate=!0;r.needsUpdate=!0,s(k,A,R)}}function pc(a){const e=a.getContext(),o=e.getExtension("WEBGL_debug_renderer_info"),t=o?e.getParameter(o.UNMASKED_RENDERER_WEBGL):"",s=/swiftshader|llvmpipe|software/i.test(t),l=matchMedia("(pointer:coarse)").matches,d=s?72e4:l?154e4:372e4,p=Math.min(a.capabilities.maxTextureSize,s?1536:l?2048:4096),f=s?0:Math.min(a.capabilities.maxSamples,l?2:4);return{budget:d,shadowSize:p,samples:f}}function mc(a,e,o,t){let s=1,l=0,d=0,p=0,f=0,r=1;function i(){const n=Math.max(1,innerWidth),c=Math.max(1,innerHeight),h=Math.min(devicePixelRatio,Math.sqrt(t.budget/(n*c)))*s;a.aspect=n/c,a.updateProjectionMatrix();const u=n*c*h*h>264e4?Math.min(2,t.samples):t.samples;e.resize(n*h,c*h,s<.7?0:u),o.setDensity(c*h),r=1.5}return window.addEventListener("resize",i),i(),n=>{if((r-=n)>0||n===0||document.hidden||(d+=n,l++,d<1.4))return;const c=l/d;l=0,d=0,p=c<48?p+1:0,f=c>58?f+1:0,p>=2&&s>.56?(s=Math.max(.56,s*(c<30?.72:.86)),i(),p=0):f>=6&&s<1&&(s=Math.min(1,s+.07),i(),f=0)}}const sn=Math.sqrt(27)/2,$a=.083;let Ps=$a/sn;for(let a=0;a<8;a++)Ps=$a/(sn*Math.sqrt(1-Ps));const $e=768,wt=256,A1=256,Ft=Math.PI/(wt*2);function xc(a,e){let o=Ps;const t=Math.max(a,1e-5)*sn;let s=Math.sqrt(1/(t*t)-o*o*(1-o)),l=0;const d=4*wt;let p=0;for(;p<wt*12;p++){p<=d&&e&&!(p&1)&&(e[p/2]=o);const f=o*(1.5*o-1),r=3*o-1,i=s*r,n=3*s*s+r*f,c=o;if(o+=Ft*(s+Ft*(f*.5+Ft*(i/6+Ft*n/24))),s+=Ft*(f+Ft*(i*.5+Ft*(n/6+Ft*(9*s*f+r*i)/24))),o>=1||o<=0){o<=0&&(l=Ft*(p+c/(c-o)));break}}return e&&p<d&&e.fill(l?0:1,(p>>1)+1),l}function vc(){const a=new Uint16Array(4*$e*(wt+2)),e=hr.toHalfFloat,o=new Float64Array(2*wt+1),t=new Float64Array($e),s=new Float64Array($e);for(let p=0;p<$e;p++){const f=p-A1,r=1+(f<0?-((f/A1)**2):5*(f/($e-1-A1))**2),i=xc(r,o);t[p]=Math.asin(r*$a),s[p]=i?Math.PI-i:-10;const n=e(i?Math.sin(i):0),c=e(i?-Math.cos(i):0);for(let h=0;h<=wt;h++){const u=4*(h*$e+p);a[u]=e(o[h]),a[u+1]=e(o[h+wt]),a[u+2]=n,a[u+3]=c}}let l=A1+1;for(let p=0;p<$e;p++){const f=.56*p/($e-1);for(;l<$e-1&&s[l]<f;)l++;const r=n0.clamp((f-s[l-1])/(s[l]-s[l-1]),0,1),i=n0.lerp(t[l-1],t[l],r);a[4*((wt+1)*$e+p)]=e(n0.lerp(i,f,n0.smoothstep(f,.245,.514)))}const d=new l1(a,$e,wt+2,vr,_o);return d.minFilter=d.magFilter=$1,d.needsUpdate=!0,d}const Vr=`
uniform sampler2D rayPaths;
const float shadowAngle=${$a};
const float rays=${$e}.;
const float entries=${wt}.;
const float criticalIndex=${A1}.;
`,bc=`
${Vr}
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
}`,In=L(.442,.503,-1).normalize(),ls=.044,ba=L(-.048,.325,-1).normalize(),Ir=674e4,gc=ba.clone().multiplyScalar(Ir/.111).sub(_s),yc=L(0,1,0).projectOnPlane(ba).normalize().applyAxisAngle(ba,.27).multiplyScalar(Math.sqrt(1-.249**2)).addScaledVector(ba,.249),_n=L(4520688,624381,-12393461),Nn=85600,wc=`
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
`,Bn=`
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
`;function Mc(a,e,o,t,s){const l=new l1(new Uint8Array(s),4096,1,vr);l.generateMipmaps=!0,l.minFilter=O1,l.magFilter=$1,l.needsUpdate=!0;const d={rayPaths:{value:null},singularity:{value:new H0},polar:{value:new H0(0,1,0)},ringProfile:{value:l},giantCenter:{value:gc},giantRadius:{value:Ir},ringPole:{value:yc}};t.wrapS=e.wrapS=o.wrapS=c1;const p=new Ae;p.setAttribute("position",new A0([-1,-1,0,3,-1,0,-1,3,0],3));const f=new y0({uniforms:{...a.params,giant:{value:t},lunar:{value:e},relief:{value:o},satellite:{value:In},minorCenter:{value:_n},minorRadius:{value:Nn},lunarRadius:{value:ls},...d,sun:{value:Fe},planet:{value:Si},limb:{value:zi}},depthWrite:!1,vertexShader:`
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
    ${Kt}
    uniform vec3 sun,planet;
    uniform float limb;
    varying vec3 ray;
    ${Bn}
    ${wc}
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
    ${bc}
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
    }`}),r=new _0(p,f);r.frustumCulled=!1,r.renderOrder=999;const i=i0(1358),n=[],c=[],h=[];for(let w=0;w<44e3;w++){const z=i(0,Z),k=i(-1,1),A=Math.sqrt(1-k*k),R=A*Math.cos(z),S=A*Math.sin(z),y=new H0(R,k,S);if(y.dot(In)>Math.sqrt(1-ls*ls))continue;const x=Math.pow(i(),12),g=(.008+i(.005,.053)+.46*x*x)*Math.min(1,3*(1-y.dot(Fe)));n.push(R,k,S),c.push(g*i(.61,1),g*.89,g*i(.76,1.4)),h.push(i(.45,1.1)+x*1.32)}const u=new Ae;u.setAttribute("position",new A0(n,3)),u.setAttribute("color",new A0(c,3)),u.setAttribute("size",new A0(h,1));const b=new y0({vertexColors:!0,transparent:!0,blending:lt,depthWrite:!1,uniforms:{...a.params,scale:{value:1},...d,minorCenter:{value:_n},minorRadius:{value:Nn}},vertexShader:`
    ${Bn}
    ${Vr}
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
    void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(tint*exp(-dot(q,q)*13.),1.);}`}),m=new Ks(u,b);m.frustumCulled=!1,r.add(m);let v=1;return m.onBeforeRender=(w,z,k)=>{b.uniforms.scale.value=k.fov<0?.25:v},r.gravity=w=>{const z=d.singularity.value;w?(d.rayPaths.value??=vc(),z.set(.414,-.065,-1).normalize().applyQuaternion(w),d.polar.value.set(0,1,0).applyQuaternion(w)):z.setScalar(0)},r.setDensity=w=>{v=Math.min(1.9,w/960)},r}const kc=`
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
}`,zc=`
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
}`;function Sc(a,e,o,t,s,l,d){const p=Array.from({length:2},()=>new me(1,1,{type:d,depthBuffer:!1})),f=l.uniforms,r=a(kc,{depth:s.depthTexture,img:s.texture,clipAB:f.clipAB.value,logRange:f.logRange.value,px:f.px.value,focus:1,scale:0}),i=a(zc,{field:p[0].texture,aspect:new ue,feather:0});return f.apertureImage={value:null},f.defocus={value:0},function(c,h){const u=h>.001&&c>.12;if(f.defocus.value=u?1:0,!u)return;const b=s.height,m=s.width/b,v=.012/f.slope.value.y,w=.026,z=h*.009*v/(.024*Math.max(.08,c-v)*w),k=Math.min(656,Math.max(1,b>>1)),A=Math.max(1,Math.round(k*m));for(const R of p)R.setSize(A,k);r.uniforms.img.value=f.img.value,r.uniforms.focus.value=c,r.uniforms.scale.value=z,i.uniforms.aspect.value.set(w/m,w),i.uniforms.feather.value=1/(k*w),o.material=r,e.setRenderTarget(p[0]),e.render(o,t),o.material=i,e.setRenderTarget(p[1]),e.render(o,t),f.apertureImage.value=p[1].texture}}function Ac(){const a=document.createElement("canvas"),e=1536,o=1024;a.width=e,a.height=o;const t=a.getContext("2d"),s=i0(4851);t.fillStyle="black",t.fillRect(0,0,e,o);for(let d=0;d<6700;d++){const p=s(0,e),f=s(0,o);t.strokeStyle="rgba(255,255,255,"+s(.04,.39)+")",t.lineWidth=s(.2,1.12),t.beginPath();const r=s(1,4);t.ellipse(p,f,r*.37,r,s(0,6),0,s(.5,5)),t.stroke()}for(let d=0;d<1520;d++){const p=s(0,e),f=s(0,o),r=s(0,6),i=s(4,41);t.strokeStyle="rgba(255,255,255,"+s(.016,.125)+")",t.lineWidth=s(.17,.94),t.beginPath(),t.moveTo(p,f),t.lineTo(p+i*Math.sin(r),f+i*Math.cos(r)),t.stroke()}const l=new Fa(a);return l.wrapS=l.wrapT=c1,l}const On=`
varying vec2 st;
void main(){st=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,Tc=`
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
}`,Rc=`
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
}`,Cc=`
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
}`;function Pc(a,e,o,t){const l=a.extensions.has("EXT_color_buffer_float")?_o:Va,d=new me(1,1,{type:l,depthBuffer:!1}),p=new me(1,1,{type:l,depthBuffer:!1});let f=!1;const r=new me(1,1,{type:l,samples:4,depthTexture:new pr(1,1,o?mr:xr)}),i=Array.from({length:6},()=>new me(1,1,{type:l,depthBuffer:!1})),n=new Ae;n.setAttribute("position",new A0([-1,-1,0,3,-1,0,-1,3,0],3));const c=new H1;function h(F,E){const _={};for(const[O,$]of Object.entries(E))_[O]={value:$};return new y0({uniforms:_,vertexShader:On,fragmentShader:F,depthTest:!1,depthWrite:!1})}const u=h(Tc,{img:null,weather:d.texture,lensDepth:r.depthTexture,ground:0,nearThreshold:o?(e.near*e.far/90-e.near)/(e.far-e.near):Math.log2(91)/Math.log2(e.far+1),first:0,px:new ue}),b=[0,1].map(()=>new me(1,1,{type:l,depthBuffer:!1})),m=h(Rc,{radiance:r.texture,cover:d.texture,slope:new ue,sunCenter:new H0,reduced:i.at(-1).texture,history:b[0].texture,delta:-1,heightM:0});let v=0;const w=h(Cc,{clouds:d.texture,heightM:0,heat:0,throughGlass:0,iris:b[0].texture,img:r.texture,depth:r.depthTexture,px:new ue,source:new H0,previous:new E0,slope:new ue,shutter:0,cabin:0,head:new ue,glass:Ac(),clipAB:new ue(e.near*e.far/(e.far-e.near),e.near/(e.far-e.near)),logRange:Math.log2(e.far+1),time:0,exposure:1.034,engagement:0});i.forEach((F,E)=>w.uniforms["b"+E]={value:F.texture});const z=Tr(t,r.depthTexture,On,w.uniforms.logRange,w.uniforms.clipAB),k=new me(1,1,{depthBuffer:!1,format:B1,minFilter:n1,magFilter:n1}),A=h(`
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
    }`,{depth:r.depthTexture,cutoff:o?w.uniforms.clipAB.value.x/84-w.uniforms.clipAB.value.y:Math.log2(85)/w.uniforms.logRange.value});z.defines.NEAR_MASK=1,z.uniforms.openTiles={value:k.texture},z.uniforms.useMask={value:!1};const R=h(`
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
    }`,{air:p.texture,dense:0,packedRows:1,depth:r.depthTexture,clipAB:w.uniforms.clipAB.value,logRange:w.uniforms.logRange.value}),S=new _0(n,w);S.frustumCulled=!1;const y=Sc(h,a,S,c,r,w,l),x=new me(1,1,{type:l,depthBuffer:!1}),g=h(`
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
    }`,{radiance:r.texture,depth:r.depthTexture,weather:d.texture,cutoff:u.uniforms.nearThreshold.value}),M=new l1(new Uint8Array(4),1,1);M.needsUpdate=!0;let T,C;function D(F){T=F;const E=F.material;E.uniforms.pitting.value=w.uniforms.glass.value,C=new y0({defines:{...E.defines,REFRACT:1},uniforms:{...E.uniforms,background:{value:r.texture},backDepth:{value:r.depthTexture},weatherLayer:{value:d.texture},pixel:w.uniforms.px,frustum:w.uniforms.slope,logRange:w.uniforms.logRange,clipAB:w.uniforms.clipAB},vertexShader:E.vertexShader,fragmentShader:E.fragmentShader,vertexColors:!0,depthTest:!1,depthWrite:!1})}a.autoClear=!1;function q(F,E,_=4){F=Math.round(F),E=Math.round(E),r.samples!==_&&(r.dispose(),r.samples=_),a.setSize(F,E,!1),r.setSize(F,E),k.setSize(Math.ceil(F/4),Math.ceil(E/4)),f=F*E>=1228800;const O=Math.min(.753,Math.sqrt(518400/(F*E))),$=f?Math.max(2,2*Math.round(.5*F*O)):Math.max(1,Math.floor(F*O)),K=Math.max(1,Math.floor(E*O));d.setSize($,K),p.setSize(f?$:1,f?K:1),z.uniforms.screenHeight.value=K;const G=f?2:1;z.uniforms.guard.value.set(Math.ceil(G*F/$+Math.max(2.29,1.18*F/E)+.5),Math.ceil(G*E/K+Math.max(1.18,2.29*E/F)+.5)),w.uniforms.px.value.set(1/F,1/E);for(const W of i)F=Math.max(1,F>>1),E=Math.max(1,E>>1),W.setSize(F,E)}const U=new E0,V=new H0,j=new E0,I=new H0;let N=-1;function P(F,E,_,O,$,K=0,G=0){const W=w.uniforms;W.cabin.value=n0.smoothstep(_,.94,1),W.head.value.set(O.yaw*.5,O.pitch*.5);const B=E-N;W.shutter.value=B>0&&B<.065?Math.min(.79,.0048/B):0,N=E,I.setScalar(0),$&&I.copy($),I.sub(V),V.setScalar(0),$&&V.copy($),I.lengthSq()>24e4&&(W.shutter.value=0),j.makeTranslation(I).multiply(e.matrixWorld),W.previous.value.multiplyMatrices(U,j),W.slope.value.set(1/e.projectionMatrix.elements[0],1/e.projectionMatrix.elements[5]),U.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);const Y=!!T&&T.parent.visible&&T.parent.parent.visible&&e.fov<24&&_<.5;Y&&(T.visible=!1),a.setRenderTarget(r),a.clear(),a.render(F,e),Y&&(T.visible=!0),W.heat.value=t.heating.value,W.engagement.value=t.engagement.value,W.exposure.value=1.034*2**t.exposure.value,W.heightM.value=t.altitude.value;const t0=_>.75&&f;z.uniforms.useMask.value=t0,t0&&(a.setRenderTarget(k),S.material=A,a.render(S,c)),S.material=z,z.uniforms.basis.value.setFromMatrix4(e.matrixWorld),z.uniforms.slope.value.copy(W.slope.value),z.uniforms.from.value.subVectors(e.position,t.terrainBase.value);const a0=f&&W.heightM.value<26300,p0=n0.smoothstep(W.heightM.value,19700,26300),H=a0&&p0===0;if(z.uniforms.detailBudget.value=a0?1-p0:0,z.uniforms.pixelStep.value=H?1/d.width:0,a0&&(p.viewport.z=H?d.width/2:d.width,R.uniforms.packedRows.value=Number(H),R.uniforms.dense.value=p0),a.setRenderTarget(a0?p:d),a.render(S,c),a0&&(S.material=R,a.setRenderTarget(d),a.render(S,c)),Y){x.setSize(r.width,r.height),a.setRenderTarget(x),S.material=g,a.render(S,c);const P0=T.material;T.material=C,a.render(T,e),T.material=P0}W.throughGlass.value=Number(Y);const X=Y?x:r;W.img.value=m.uniforms.radiance.value=X.texture,W.clouds.value=u.uniforms.weather.value=m.uniforms.cover.value=Y?M:d.texture,S.material=u,u.uniforms.ground.value=1-n0.smoothstep(W.heightM.value,4200,19500);let Q=X;for(const P0 of i)a.setRenderTarget(P0),u.uniforms.img.value=Q.texture,u.uniforms.px.value.set(1/Q.width,1/Q.height),u.uniforms.first.value=Q===X?1:0,u.uniformsNeedUpdate=!0,a.render(S,c),Q=P0;S.material=m;const J=m.uniforms,o0=w.uniforms.source.value;o0.copy(Fe).transformDirection(e.matrixWorldInverse);const u0=-o0.z;o0.applyMatrix4(e.projectionMatrix).multiplyScalar(.5).addScalar(.5),o0.z=u0,J.sunCenter.value.copy(o0),J.slope.value.copy(W.slope.value),J.history.value=b[v].texture,J.heightM.value=W.heightM.value,J.delta.value=B>.5?-1:B,v=1-v,a.setRenderTarget(b[v]),a.render(S,c),W.iris.value=b[v].texture,y(K,G),a.setRenderTarget(null),S.material=w,w.uniforms.time.value=E,a.render(S,c)}return{installPane:D,pits:w.uniforms.glass.value,render:P,resize:q,cut(){N=-1}}}const Dc=4e-4,_r=.903,ga=[{name:"Cabin services",x:-.668,z:-3.32,w:622,h:778},{name:"Data and video",x:.668,z:-3.32,w:622,h:778},{name:"Power distribution",x:.668,z:-3.033,w:778,h:622}],Da=a=>Dc*622/a.w,io=1024,Ge=io*2,Ds=1053209,$n=1579035,Nr=2500138,T1=4737352,Ec=15387218,Br=7542572,Or=9145733,qc=[Ds,Ec,Br,7282731],$r="#e8e6ce",Hr=["2","3","5","7½","10","15","20","25"];function jc(a,e,o,t,s){const{w:l,h:d}=o,p=t%2*io+16,f=Math.floor(t/2)*io+16,r=(io-32)/Math.max(l,d);e.save(),e.translate(p,f),e.scale(r,r),e.textAlign="center",e.textBaseline="middle";const i=(x,g,M,T=9,C=$r)=>{e.font="500 "+T+"px Arial, Helvetica",e.fillStyle=C,e.fillText(x,g,M)},n=(x,g,M,T,C=1,D="#c8ccbe")=>{e.beginPath(),e.moveTo(x,g),e.lineTo(M,T),e.lineWidth=C,e.strokeStyle=D,e.stroke()},c=(x,g,M,T,C)=>{e.beginPath(),e.roundRect(x,g,M,T,Math.min(C,M/2,T/2))},h=(x,g,M,T)=>{e.beginPath(),e.arc(x,g,M,0,6.2832),e.fillStyle=T,e.fill()},u=(x,g,M,T,C,D,q)=>a.box(x,-g,C,M,T,D,q),b=(x,g,M,T,C,D,q,U,V)=>{a.coat(()=>a.face([L(x,-g-T,C),L(x+M,-g-T,C),L(x+M,-g,C),L(x,-g,C)],16777215,[[D/Ge,1-(q+V)/Ge],[(D+U)/Ge,1-(q+V)/Ge],[(D+U)/Ge,1-q/Ge],[D/Ge,1-q/Ge]]))};function m(x,g,M,T,C,D,q,U=5){const V=x+M/2,j=(I,N)=>[I,M/2-N,-g-T+N,-g-N,(U-N)*2/(M-2*N),V];a.hull([j(D,0),j(C-1.6,0),j(C,1.45)],q)}const v=(x,g,M,T,C,D,q=7)=>{m(x,g,M,T,C,-20,T1,q),e.fillStyle=D,c(x,g,M,T,q),e.fill(),e.strokeStyle="rgba(221,222,207,.23)",e.lineWidth=1.2,e.stroke();const U=1.45;b(x+U,g+U,M-U*2,T-U*2,C+.17,p+(x+U)*r,f+(g+U)*r,(M-U*2)*r,(T-U*2)*r)};function w(x,g,M,T,C=9){const D=x.length*C*.323+6;if(i(x,g,M,C),!(D>T*.5))for(const q of[-1,1])n(g+q*D,M,g+q*T/2,M),n(g+q*T/2,M,g+q*T/2,M+5)}function z(x,g,M=0,T=5){h(x,g,T+1,"#12161c"),a.barrel(x,-g,[[M,T],[M+1.6,T*.94],[M+2.2,T*.71]],s0(Or,s(.45,1.22)),9,!0);const C=s(-1,1);for(const D of[C,C+1.571])a.box(x,-g,M+2.31,T*1.27,T*.32,.54,$n,[0,0,D])}function k(x,g,M=0,T=15){h(x,g,T+2.2,"#0a0c10");for(const C of[-1,1])h(x,g+C*(T+3),T*.214,"#0d1015");a.barrel(x,-g,[[M-.12,T],[M+1.09,T],[M+2.12,T*.924]],s0(10131852,s(.71,1.11)),16,!0),s()<.11&&a.box(x,-g,M+2.35,T*1.54,1,.43,T1,[0,0,s(-.58,.33)])}function A(x,g,M,T,C=8921911){m(x-T*1.8,g-T*1.45,T*3.6,T*2.9,M+31,M+24,C,4);for(const D of[-1,1])u(x,g+D*1.34*T,T*3.61,3.6,M+13,25,C);a.barrel(x,-g,[[M+30.8,T*.64],[M+32,T*.58],[M+32.5,T*.44]],Nr,12,!0),u(x,g,T*.73,2,M+32.8,.71,Ds),u(x,g-T*1.34,T*3.54,1.13,M+31.2,.6,13926787)}function R(x,g,M=0,T=5,C=16,D=0,q=0){const U=M<0?2:M===4?30:C;if(x+=(l*.5-x)*U*Da(o)/.356,g+=(d*.5-g)*U*Da(o)/.356,M===-1)return k(x,g,q,C*.951);if(M===-2){h(x,g,C+3,"#30151a"),a.barrel(x,-g,[[q,C*1.22],[q+2,C*1.14],[q+2.1,C*.78]],Br,20),h(x,g,C,"#43403c"),n(x-C,g,x+C,g),n(x,g-C,x,g+C);return}const V=M===4;V&&(M=0);const j=s0(qc[M],s(.74,1.18)),I=C/16,N=e.createRadialGradient(x,g,8*I,x+2,g+2,29*I);N.addColorStop(0,"#06070b"),N.addColorStop(1,"rgba(0,0,0,0)"),h(x+2,g+2,29*I,N),a.at(x,-g,q,[0,0,0],()=>{a.m.scale(L(I,I,I));const P=s0(4934473,s(.47,.94));D&&(a.hull([[0,19,-19,19,.24],[2.47,19,-19,19,.24],[3.82,18.14,-18,18,.29]],P),a.box(0,17.55,4.05,28.1,1.27,.97,T1));const F=s0(6644835,s(.31,.91));a.barrel(0,0,[[0,17.41],[4.17,17.7],[5.39,16],[7.14,14.71]],O=>O===1?F:$n,14),a.barrel(0,0,[[6.9,14.6],[13,14.25],[15.64,13.6],[16.36,9.45],[14.62,7.88]],j,16);const E=V?27:16.18;a.barrel(0,0,[[13.88,6.67],[E,6.86]],Ds,12,!0);const _=Math.max(0,Hr.indexOf(String(T)));if(b(-5.26,-5.26,10.52,10.52,E+.23,io+_*92+8,io+35,79,79),D){const O=D<0?-1:1,$=D===2?[-1,1]:[O];for(const K of $){const G=20*K;a.hose([[G,-18,0],[G,-17,21],[G,-12,24],[G,14,24],[G,18,20],[G,18,0]],3.57,P,8,8),a.box(G,0,10.38,5.8,35,19,T1)}}}),V&&A(x,g,q,C)}const S=(x,g,M)=>n(x,M,g,M,1.1,"#a3a697");function y(){e.fillStyle="rgba(196,186,160,.42)";for(let x=0;x<834;x++)e.fillRect(s(2,l-2),s(1,d-2),s(.16,1.69),s(.22,1.08));e.restore()}return{text:i,line:n,disk:h,rect:u,slab:m,plate:v,screw:z,plug:k,breaker:R,label:w,wire:S,finish:y}}function Fc(a){const{text:e,plate:o,line:t,wire:s,screw:l,label:d,breaker:p,rect:f}=a;o(-1,-2,625,782,-6,"#b7b8ae");const r=[134,221,308,422,509,599,704],i=[["SRC","TK A","H₂O","DUMP","PUMP","VENT"],["H₂O","INLET","VENT","VALVE","WASH","HEAT"],["LOOP A","LOOP B","MAIN","AUX","SUMP","RCS"],["VENT","PORT","FLUID","PUMP","STBD","CAB"],["MAP","SEAT","PORT","RIGHT","FLOOD","AIR"],["DECK","BUNK","CABIN","AIRLOCK","FAN","SW 2"],["OXY","TANK","MODULE","RES","H₂O","MON"]],n=[[0,0,1,0,-1,1],[2,0,1,1,1,1],[1,1,0,1,1,-1],[-1,4,2,2,2,-2],[1,0,0,0,-1,2],[0,1,1,1,0,0],[-1,-1,0,0,0,0]],c=[[-1,-1,1],[1,1,1],[1,-1,-1],[3,3,-1],[-1,-1,3],[1,4,3],[0,0,0]],h=[[0,0,1],[-1,-1,-1],[1,1,-1],[4,-1,4],[1,1,1],[1,1,1],[0,0,0]];for(let u=-1;u<=1;u++){const b=u*304,m=Math.max(0,168+b),v=Math.min(622,468+b),w=u===0?"#3c4152":"#404454";o(m,54,v-m,303,0,w,11),o(m,361,v-m,399,0,w,11),u||(d("MAIN  B",317,79,264,11),d("WATER   SUPPLY",296,91,161,8),d("EXTERNAL  HEATERS",307,259,244,8),d("CABIN  SERVICES",327,374,237,8),d("INSTRUMENT  LIGHTS",334,468,226,8),d("ESS  2  CA",319,642,263,10),s(183,457,631));for(let z=0;z<7;z++){const k=r[z];for(let A=0;A<6;A++){const R=196+A*48.65+b;if(R<11||R>614)continue;const S=(u<0?c[z][A-3]:u>0?h[z][A]:n[z][A])??0,y=S<0?0:(A+z)%3===1?2:(z+A)%2?-1:0;p(R,k,S,[3,5,3,5,10,20][(z+A)%6],14.05,y),S>=0&&(e(i[z][A],R,k-32,8.2),e(["1 / 2","VLV","PRI","2 / 3","AUX","HTR"][A],R,k-23,7,"#dbd8c6")),A===2&&S>0&&t(R-19,k-21,R-19,k-1)}}for(const z of[196,363,442])z+b>8&&z+b<615&&l(z+b,78,.1,5.72)}for(const u of[101,456]){f(u,47,26,95,9,15,1447462),f(u,40,32,12,14,9,5658728),f(u-37,743,32,77,8,18,2168882);for(let b=0;b<5;b++)f(u-37+(b-2)*5.3,743,1.74,74,17.8,1.8,3155780)}e("S6B",321,742,14)}function Lc(a){const{plate:e,label:o,text:t,line:s,screw:l,rect:d,breaker:p}=a;e(-1,-1,624,780,-6,"#565b5d"),o("MAIN   B",299,21,333,12);const f=[121,221,335,436,546,647],r=[[0,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,-1],[1,1,2,-2,-1,-1],[1,1,1,1,1,2],[0,-1,-1,1,1,1],[0,0,0,-1,-1,-1]],i=[["AUDIO","DECK","SPKR","SET","TALK","MAIN"],["INT","MIC","CONTROL","BUS","NAV","AUX"],["ELEC","ANT","CABLE","FEED","TRIM","LINK"],["CAM A","HEAT","CAM B","CTRL","MON 2","CCTV"],["FLOOD","LIGHT","AUX","CAM R","CAM L","SYNC"],["RIGHT","AUDIO","AUD CTR","NET","RES","TEST"]];for(const n of[-354,0,354]){const c=Math.max(0,126+n),h=Math.min(622,476+n);for(let u=0;u<3;u++){const b=36+218*u;e(c,b,h-c,216,1,u===2?"#525753":"#484e4f",13),d((c+h)/2,b+3,h-c-11,4.1,5.1,8.4,Nr);for(const m of[c+4,h-4])d(m,b+108,7,198,6.1,9.8,3684923);for(const m of[c+16,h-16])l(m,b+12,1,4.3)}for(let u=0;u<6;u++){const b=f[u];for(let m=0;m<6;m++){const v=162+55.15*m+n;if(v<9||v>611)continue;const w=n<0?[[-1,-1],[-1,0],[-1,-1],[1,1],[1,1],[2,2]]:[[0,0,0],[0,0,0],[0,0,0],[1,1,1],[0,0,0],[0,0,0]],z=n?w[u][n<0?m-4:m]??-1:r[u][m];p(v,b,z,[3,5,10,"7½",3,5][m],15.93,(u+m)%4===0?1:-1,1),z>=0&&(t(i[u][m],v,b-38,9.4),t(["PANEL","HTR","P / T","UNIT","CH 1","AUX"][m],v,b-27,8.5))}}}o("KU",217,278,151,11),o("TV",314,372,314,11),o("ESS   2CA",294,577,298,10);for(const n of[167,596])l(326,n,1,6);s(159,723,450,723),t("R14",335,737,17);for(const n of[52,294,547])l(n,737,-5,8)}function Uc(a){const{plate:e,rect:o,breaker:t,label:s,line:l,text:d,screw:p}=a;e(-1,-1,780,625,-9,"#939799"),e(0,0,113,551,-3,"#343a3b"),e(661,0,117,551,-3,"#3c4243"),e(124,-1,528,557,-2,"#393e40",13),e(155,10,464,511,0,"#383d3e",11),e(125,562,520,121,-1,"#616768");const f=["FLIGHT  PROCESSORS","POWER  AND  ANNUNCIATORS","CABIN  PRESSURE","STEERING  AND  INSTRUMENTS"],r=[["FLT 3","DATA","BAY 1","BAY 2","ALT","PUMP","PRESS","CONTR","TIMER","SYNC","VOL"],["TACAN","HEAT","TEMP","FIRE","VOLT","RIGHT","CAB","FWD","AFT","LAMP","AUX"],["RAD 1","RAD 2","NOSE","CABIN","SUPPLY","OXY","VALVE","INLET","ECS","FAN","VENT"],["ALT","MLS","ADC","STAR","ACCEL","LEFT","RIGHT","LIGHT","DIM","CH 2","NAV"]];for(let i=0;i<4;i++){const n=[177,254,329,395][i];s(f[i],378,n-48,387,8),d("BCDE"[i],150,n,10),o(385,n+2,425,39,1.42,2.48,3487801);for(let c=0;c<11;c++){const h=194+38.1*c,u=c===10||c===8&&i===2||c===5&&i===3?-1:(i===1||i===3)&&c<2?3:0;t(h,n-(c-5)*.55,u,(i+c)%2?3:5,12.56,c%3===0?-1:1,3),u>=0&&(d(r[i][c],h,n-32,7.2),d(["A1","B2","AC","2 / 3","FWD","AUX"][c%6],h,n-24,7))}}for(const i of[82,476]){const n=i===82?5:8;for(let c=0;c<n;c++){const h=191+c*40;t(h,i,c===2||c===5?4:0,10,13,2,1),c!==2&&c!==5&&o(h,i,16,4,18,3,Or),d(["PUMP","H2O","NAV","CTRL","TRIM","GEN","DATA","AUX"][c],h,i-29,8.1)}}for(const i of[-1,1]){const n=388+i*290;for(const c of[91,450]){o(n,c,31,59,3,11,5527128);for(const h of[-1,1])p(n,c+h*12,8.58,5)}for(let c=0;c<5;c++)t(i<0?13:755,103+c*73,i<0?-1:0,3,12,1,-3);for(const c of[36,165,298,433,513])p(388+i*249,c,-1,5)}for(const i of[-1,1]){const n=388+i*143;o(n,532,80,36,3,9,T1);for(const c of[-1,1])p(n+c*13,532,7.55,6);p(n,22,.2,5)}l(167,117,167,416),l(167,416,602,416),l(602,416,602,117),d("015",392,544,14)}function Vc(a,e){const o=[],t=i0(937927),s=new e0(214,74193),l=Pt(Ge,Ge,p=>{p.fillStyle="#0a0b12",p.fillRect(0,0,Ge,Ge),p.textAlign="center",p.textBaseline="middle";for(const[f,r]of Hr.entries())p.fillStyle=$r,p.font="bold 48px Arial",p.fillText(r,io+47+92*f,io+76);for(const[f,r]of ga.entries()){const i=s.idx.length,n=s.p.length;s.at(r.x,_r,r.z,[-Math.PI/2,0,0],()=>{const h=Da(r);s.m.scale(L(h,h,h)),s.at(-r.w/2,r.h/2,0,[0,0,0],()=>{const u=jc(s,p,r,f,t);[Fc,Lc,Uc][f](u),u.finish()})});const c=new cr().setFromArray(s.p.slice(n));o.push({start:i,end:s.idx.length,bounds:c})}});e.inserts.uniforms&&(e.inserts.uniforms.legend={value:l});const d=s.mesh(a,e.inserts);return d.userData.slices=o,d}const co=L(0,.647,-3.602);function Wr(a){return-.184*a.x}function Kr(a){return .084*a.z+.072*a.y}const cs=2500651,R1=8750465,Yo=1381655,Es=4736060;function Ic(a,e){const o=new e0(.128,95142);o.at(0,0,0,[-Math.PI/2,0,0],()=>{o.barrel(0,0,[[0,.023],[.048,.025],[.051,.034],[.056,.033],[.076,.028],[.087,.034],[.096,.035],[.103,.029],[.146,.025],[.181,.026],[.196,.031],[.223,.021]],cs,30,!0);for(const[s,l,d,p]of[[.043,.028,.009,R1],[.054,.034,.007,Yo],[.068,.031,.006,R1],[.081,.036,.007,Es]])o.barrel(0,0,[[s,l-.003],[s+.002,l],[s+d,l],[s+d+.001,l-.002]],p,32);for(let s=0;s<24;s++){let l=Z*s/24;o.tube(.033*Math.cos(l),.033*Math.sin(l),.055,.00141,.004,Yo,5)}}),o.at(0,.0124,0,[0,0,-.048],()=>{o.fair([[-.038,.021,.186,.22],[-.03,.033,.183,.23],[-.014,.041,.177,.234],[.018,.042,.178,.233],[.027,.04,.18,.231],[.031,.037,.18,.227]],cs,.788,24),o.fair([[.026,.039,.18,.229],[.032,.039,.18,.23],[.0336,.037,.181,.228]],3487545,.65,24);for(const s of[-1,1])for(const l of[-1,1])o.tube(s*.031,.205+.017*l,.034,.0023,.002,R1,10),o.tube(s*.031,.205+.017*l,.035,.001,6e-4,cs,6);o.at(-.004,.223,.03,[-.377,.31,.194],()=>{o.barrel(0,0,[[0,.014],[.006,.015],[.008,.013],[.013,.009],[.014,.008]],Es,24,!0),o.barrel(0,0,[[.011,.009],[.018,.007],[.023,.009],[.028,.01],[.03,.0098],[.03,.008],[.026,.0072]],Yo,24),o.tube(0,0,.025,.0072,.002,1053203,22);for(let s=0;s<16;s++){const l=s*Z/16;o.tube(.0096*Math.cos(l),.0096*Math.sin(l),.027,63e-5,.004,3882305,5)}});for(const[s,l,d,p]of[[-.021,.195,1655103,.009],[.018,.199,14969903,.011],[-.002,.199,Yo,.0063]]){o.tube(s,l,.034,p+.0026,.004,R1,12),o.barrel(s,l,[[.035,p+.001],[.039,p+9e-4],[.041,p]],1052948,20,!0),o.barrel(s,l,[[.039,p*.796],[.043,p*.811],[.045,p*.648],[.0455,p*.33]],d,20,!0);for(let f=-2;f<=2;f++)o.box(s,l+p*f*.213,.0455,p*1.05,68e-5,61e-5,d)}for(const s of[-1,1])o.at(.024*s,.219,.031,[-.38,.195*s,.17],()=>{o.tube(0,0,.003,.009,.009,9536356,8),o.tube(0,0,.009,.007,.005,Yo,18),o.barrel(0,0,[[.01,.005],[.013,.006],[.018,.0046]],4472891,18,!0),o.box(0,0,.018,.006,.001,6e-4,Yo)})});const t=o.mesh(a,e.trim);return t.position.copy(co),t}const Hn=7433576,Wn=4999487,Gr=3618616,_c=5723733;function Nc(a,e,o){const t=new e0(.093,528),s=[[-.016,.143,.026,.038,.009],[-.004,.143,.028,.048,.014],[.008,.142,.027,.052,.021],[.017,.144,.027,.055,.028],[.033,.145,.022,.056,.036],[.045,.146,.023,.056,.037],[.055,.147,.027,.055,.036],[.067,.149,.036,.05,.036],[.079,.151,.04,.045,.033],[.094,.154,.05,.044,.035],[.111,.157,.062,.043,.038],[.124,.158,.07,.038,.036]],l=(f,r,i=0)=>{const[n,c,h,u,b]=s[f],m=r/40*Z,v=Math.cos(m),w=Math.sin(m),z=Math.min(1,Math.max(0,(f-5)*.17)),k=.008*(1-Math.abs(w))*(1+Math.abs(v))-.00298*Math.cos(15*v)*Math.max(0,1-f*.23),A=.00164*Math.sin(9*m+f*.68)*Math.cos(m*.5+f*.41)+43e-5*Math.cos(16*m+f);return L(n-(h-.021)*z*.07-(w*.013+v*.009)*z+k*(f<2?.37:f<5?1:.55),c+v*(u+i+A)-.004*(1-z),h+w*(b+i+A)*(1+.29*z)+.0015*Math.sin(12*v)*Math.max(0,1-f*.12))},d=(f,r,i)=>s.slice(f,r).map((n,c)=>Array.from({length:40},(h,u)=>l(f+c,u,i)));t.surface(d(0,12,0),Hn,!0,!0,-.05),t.coat(()=>t.surface(d(3,9,.00127),Gr,!1,!0,.05));for(const f of[3,8]){const r=Array.from({length:43},(i,n)=>l(f,n,.00164).toArray());t.hose(r,87e-5,_c,6,62);for(let i=0;i<37;i++){const n=(i+.5)*40/37;let c=l(f,n,.0021),h=l(f,n+.61,.0021);const u=f===3?.0016:-.0016;c.x+=u,h.x+=u,t.beam(c.toArray(),h.toArray(),44e-5,8880242,44e-5,5)}}for(let f=0;f<4;f++){const r=.101+f*.0235,i=[-.029,-.035,-.0375,-.034][f],n=r+.0011*f,c=[.0097,.0119,.01207,.0113][f],h=[[.034,r+.001,.037,.012,.011],[.012,r-.001,.041,c*1.07,c*1.06],[-.005,n,.039,c*.957,c*.943],[i*.62,n+71e-5,.033,c*.97,c*1.09],[i*.92,n+.003,.023,c*.928,c],[i,n+.003,.01,c*.961,c],[i,n+.002,-.006,c*.88,c*.914],[i*.81,n+.001,-.019,c*.861,c*.927],[i*.48,n+.001,-.03,c*.757,c*.828],[i*.34,n+.001,-.032,c*.44,c*.493],[i*.235,n+.001,-.032,.0017,.0016]],u=o(t,h,Hn,814+f*43,.00193,29,20),b=u[2].reduce((v,w,z,k)=>w.z+.46*w.y>k[v].z+.46*k[v].y?z:v,0),m=u.slice(0,24).map(v=>v[b].toArray());t.hose(m,464e-6,7958110,5,27)}const p=[[.089,.172,.049,.022,.018],[.077,.182,.051,.02,.02],[.064,.193,.047,.018,.019],[.054,.202,.05,.016,.018],[.048,.205,.055,.0158,.0162],[.04,.207,.06,.015,.0134],[.038,.206,.059,.013,.0131],[.034,.205,.057,.009,.0094],[.031,.204,.055,.004,.0044]];t.coat(()=>{const f=o(t,p,4275769,341,.00153,32,24),r=f[16].reduce((i,n,c,h)=>n.z>h[i].z?c:i,0);t.hose(f.map(i=>i[r].toArray()),76e-5,4406841,5,34);for(const i of[16,18]){const n=f[i];t.hose(Array.from({length:17},(c,h)=>n[(r+h+16)%24].toArray()),5e-4,4801081,6,21)}},.84),t.mesh(a,e.suit)}function Bc(a,e,o,t){const s=new e0(.207,311),l=7629914;t(s,[[0,0,-.012,.027,.028],[0,0,.006,.034,.033],[0,0,.027,.039,.04],[0,0,.077,.049,.048],[0,0,.11,.064,.057],[0,0,.156,.065,.063],[0,0,.243,.072,.069],[0,0,.311,.08,.073],[0,.005,.392,.083,.077],[0,.002,.438,.064,.056]],4671547,416,.0118,86,38);const f=[[-.034,.025,.026],[-.027,.037,.042],[-.02,.042,.047],[-.012,.041,.045],[.008,.043,.046],[.016,.047,.047],[.024,.049,.047],[.031,.048,.044],[.046,.05,.047],[.052,.053,.051],[.057,.054,.052],[.062,.052,.05],[.074,.055,.055],[.082,.057,.055],[.084,.054,.053]].map(([m,v,w],z)=>Array.from({length:40},(k,A)=>{const R=Z*A/40,S=.00167*Math.sin(R*7+z*.368)+76e-5*Math.cos(9*R-1.1*z);return L((v+S)*Math.cos(R),(w+S)*Math.sin(R),m+.00139*Math.sin(4*R+z*.197)+.00237*Math.cos(2*R))}));s.surface(f,m=>m<3?9273452:m<7?l:m===9?Wn:5919560,!1,!0,.3);for(const m of[2,6,10,13]){const v=f[m].map(w=>w.clone().multiplyScalar(1.012).toArray());s.hose(v.concat(v.slice(0,2)),.00107,m===2?10262148:Wn,5,49)}s.coat(()=>s.surface(f.slice(3,6).map(m=>m.map(v=>L(v.x*1.044,v.y*1.044,v.z))),Gr,!1));const r=[[.024,.056,.103],[.026,.059,.166],[.031,.066,.237],[.031,.072,.309],[.024,.074,.337]],i=new ho(r.map(m=>L(...m)));for(const m of[-1,1])s.hose(r.map(([v,w,z])=>[v+.007*m,w-.003*m,z]),.004,4933944),s.hose(r.map(([v,w,z])=>[v+.013*m,w-.005*m,z]),.00153,l);for(let m=0;m<48;m++){const v=i.getPointAt(m/48);s.box(v.x+.001*(m%2),v.y,v.z,.007,.0034,.0027,10525058,[0,0,-.38])}s.coat(()=>{s.box(.023,.058,.112,.015,.008,.023,R1,[.024,.02,-.347]),s.box(.022,.063,.139,.009,.004,.048,Es,[-.042,0,-.38])});const n=s.mesh(a,o.suit),c=L(),h=L(),u=L(0,0,1);function b(){n.position.set(.111,.157,.063).applyQuaternion(e.quaternion).add(e.position),c.set(.326,.954,n.position.z),c.z+=Math.sqrt(Math.max(.01,.391**2-n.position.distanceToSquared(c))),h.subVectors(c,n.position),n.quaternion.setFromUnitVectors(u,h.normalize())}return b(),b}function Oc(a,e){const r=[[-.181,.098,.121,.109,.013],[-.166,.129,.141,.139,.015],[-.145,.153,.165,.149,.01],[-.136,.161,.177,.156,.004],[-.131,.162,.178,.158,.004],[-.122,.164,.181,.163,.003],[-.096,.172,.186,.166,.001],[-.044,.183,.191,.173],[.016,.184,.194,.179],[.054,.181,.193,.177],[.082,.177,.188,.168],[.109,.169,.18,.16],[.134,.156,.163,.143],[.156,.14,.148,.129],[.174,.12,.129,.111],[.19,.098,.106,.091],[.202,.074,.082,.071],[.211,.049,.056,.046],[.216,.024,.026,.023],[.217,.008,.009,.008]].map(([m,v,w,z,k=0])=>Array.from({length:56},(A,R)=>{const S=Z*R/56;return L(v*Math.sin(S),m,k+Math.cos(S)*(Math.cos(S)>0?w:z))}));a.surface(r,(m,v)=>{if(m<5)return[2105115,4275767,1447447,7960169,1447447][m];if(v===0||v===55)return 9126693;const w=Math.min(v,55-v);return m<9&&w<11?9670787:w>=10&&w<=16&&m>=10&&m<15-(Math.abs(w-13)>2?1:0)?8750201:w===18&&m>12?13153940:12828333},!0,!0,.72);function i(m,v){const w=v*v,z=-.095+.032*w+.067*Math.exp(-24*w),k=.148-.039*w-.036*w*w,A=z+(k-z)*m,R=v*(1.445+.106*Math.sin(m*Math.PI)-.076*(1-m)),S=Math.sqrt(1-((A-.021)/.207)**2);return L(.215*Math.sin(R)*S,A,-.016-.224*Math.cos(R)*S)}const n=Array.from({length:20},(m,v)=>Array.from({length:45},(w,z)=>i(v/19,1-z/22)));e.surface(n,2169622,!1,!1);for(const m of[n[0],n.at(-1)])a.hose(m.map(v=>v.toArray()),m===n[0]?.0046:.0065,1447447,8,44);const c=n.at(-1),h=(m,v,w)=>c.map((z,k)=>{const A=Math.abs(k-22)/22;return L(z.x*m,z.y+v*(1+.23*A),z.z*m+w*(1-A))}),u=[h(1.006,.001,-.003),h(1.018,.006,-.006),h(1.033,.009,-.005),h(1.043,.013,-.006),h(1.04,.021,-.005),h(1.026,.038,.004),h(1.008,.051,.024),h(.961,.061,.047),h(.869,.069,.093),h(.684,.073,.129),h(.551,.071,.181)];a.surface(u,(m,v)=>m===0?1447447:m===1?12826531:m===2?4604728:v===12||v===31?11771511:m===6&&(v<8||v>35)?8812385:12828333,!1,!1,.968);for(let m=2;m<43;m+=4){const v=u[5][m],w=L(v.x,v.y*.48,v.z).normalize();a.beam(v.clone().addScaledVector(w,-.004).toArray(),v.clone().addScaledVector(w,.0024).toArray(),.007,4604728,.007,9),a.beam(v.toArray(),v.clone().addScaledVector(w,.0028).toArray(),.0046,12826531,.0046,7)}for(const m of[6,26,38]){const v=u[4][m],w=u[5][m],z=L(v.x,.071,v.z).normalize(),k=v.clone().lerp(w,.2).addScaledVector(z,72e-5),A=[.18,-m*.046+1,.02];a.box(...k.toArray(),.016,.006,.0013,m===6?6693138:7563600,A)}a.surface([c,c.map(m=>L(m.x*.99,m.y+.007,m.z+.002)),c.map(m=>L(m.x*.957,m.y+.009,m.z+.012)),c.map(m=>L(m.x*.77,m.y-.019,m.z*.66))],m=>m===0?4735544:m===1?3814960:1447447,!1,!1,.95);for(const m of[-1,1]){const v=(k,A,R)=>[k*m,A,R];a.hose(n.map(k=>k[m===1?0:44].toArray()),.0053,2828580,7,20),a.at(m*.207,.037,-.063,[.023,-.304*m,.076*m],()=>{a.fair([[-.072,.022,-.051,.043],[-.068,.028,-.062,.051],[-.061,.032,-.064,.056],[-.047,.035,-.066,.06],[-.026,.037,-.065,.064],[.014,.038,-.064,.067],[.047,.029,-.058,.053],[.075,.022,-.039,.023]],(k,A)=>k===0?7826009:k===1?1447447:k===6?4604728:A===5?11906971:14801605,.465,28,3);for(const k of[-.031,.027]){const A=k>0;a.barrel(0,k,[[-.0794,.0117],[-.0796,.0133],[-.0792,.0146],[-.078,.0152],[-.0777,.016],[-.0761,.0165],[-.0755,.0178],[-.0748,.0188],[-.0716,.0191],[-.068,.0181]],R=>[7566440,12826531,5393728,11836529,4604728,1447447,9013113,5461326,2828580][R],28,!1),a.barrel(0,k,[[-.0788,.004],[-.0786,.007],[-.0781,.0093],[-.0773,.0114],[-.076,.0127],[-.075,.0134]],R=>(A?[14871518,10333349,6452857,3160372,4671032]:[11511434,4670776,6381392,9406318,2697766])[Math.max(0,R)]??9209209,28,!0);for(let R=0;R<8;R++){const S=R*Z/8+.128,y=.0162;a.box(y*Math.cos(S),k+y*Math.sin(S),-.077,.0029,.0019,.0024,4604728,[0,0,S])}A||(a.tube(0,k,-.079,.0054,.0019,4604728,6),a.box(0,k,-.0803,.008,.0012,.001,1447447,[0,0,-m*.71]));for(const R of[-.018,.018]){const S=k*1.491;a.tube(R,S,-.072,.003,.003,4604728,12),a.tube(R,S,-.0736,.0022,.001,12826531,10),a.box(R,S,-.0744,.0036,8e-4,6e-4,2828580,[0,0,29*R])}}a.box(0,-.001,-.072,.027,.013,.002,2828580);for(let k=0;k<4;k++)a.box(0,.003-k*.0027,-.073,.024,94e-5,.0015,9603701,[-.254,0,0]);a.box(.024*m,0,-.071,.005,.035,.003,5064507),a.box(.024*m,.005,-.073,.003,.011,.002,11950633),a.box(.034*m,.011,-.012,.003,.031,.067,7498071);for(let k=0;k<8;k++)a.box(.036*m,.011,-.038+k*.0075,.001,.024,.003,2630943)});const z=[[.211,.028,-.069],[.215,.024,-.027],[.202,.022,.004],[.19,.018,.038],[.17,.009,.086],[.137,-.004,.139],[.079,-.021,.179],[0,-.026,.2]].map(([k,A,R],S)=>{const y=S<3?.023:.018;return[L(k*m,A-y,R),L(k*m,A+y,R)]});a.surface(m<0?z.slice().reverse():z,2236187,!1,!1);for(const k of[0,1])a.hose(z.map(A=>A[k].toArray()),.0025,2828580,5,17);a.hose([v(.154,-.102,.046),v(.136,-.109,.124),v(.091,-.104,.163),v(.067,-.083,.187),v(.044,-.053,.191)],.007,2368544,7,14),a.at(m*.185,0,0,[0,m*Math.PI/2,0],()=>{const k=(A,R,S,y,x)=>{a.barrel(-A*m,R,[[S-.004,y],[S,y],[S+.0016,y*.78]],x,10,!0),a.box(-A*m,R,S+.0016,y*1.26,y*.24,9e-4,2959907,[0,0,m*(A*9+R*3)])};a.barrel(.047*m,.026,[[.004,.031,.049],[.027,.033,.049],[.033,.032,.046],[.036,.027,.044]],2828580,18,!0),a.barrel(.047*m,.026,[[.034,.019],[.038,.018],[.04,.015]],1447447,18,!0),k(-.047,.026,.043,.011,4604728);for(const A of[-.006,.059])k(-.047,A,.038,.0046,6643794);for(const A of[.002,.014])a.box(-A*m,.018,.023,.007,.055,.011,5262659,[0,0,-m*.18]);for(let A=0;A<6;A++)a.box(-(.021+A*.004)*m,.017-A*6e-4,.016-A*.0013,.0018,.039,.002,4670008);a.at(.001*m,-.069,.003,[0,0,-.38*m],()=>{a.barrel(0,0,[[-.027,.097,.05],[.001,.093,.049],[.011,.085,.044],[.014,.073,.04]],9144443,24,!0),a.barrel(.006*m,0,[[.012,.072,.031],[.021,.07,.028],[.023,.068,.025]],6577485,18,!0),a.box(.012*m,0,.025,.119,.036,.01,12826531),a.box(.018*m,0,.031,.094,.023,.004,5393472),a.box(.034*m,0,.035,.08,.017,.008,12424272);for(let A=0;A<6;A++)a.tube((.052-A*.01)*m,.0145,.031,.0023,.0026,1447447,6);a.barrel(-.012*m,0,[[.028,.042,.022],[.037,.04,.021],[.042,.032,.017]],14077880,14,!0);for(let A=0;A<3;A++)a.box((.001-A*.009)*m,0,.0425,.004,.011,.0018,11092774,[0,0,.3]);for(const A of[-.06,.041])k(A,0,.035,.0064,9999239);k(.06,-.013,.014,.0043,12424272)})});for(const k of[-.009,.009]){const A=[v(.194,-.093+k,-.057),v(.183,-.101+k,-.103),v(.153,-.109+k,-.142),v(.102,-.117+k,-.185),v(.069,-.114+k,-.213)];a.hose(A,.012,1447447,8,11),a.hose(A.map(([R,S,y])=>[R+.009*m,S,y-.008]),.0019,6379852,5,11)}a.hose([v(.175,-.094,-.018),v(.181,-.126,-.052),v(.145,-.162,-.106),v(.091,-.176,-.113),v(.081,-.195,-.04)],.009,2828580,7,12),a.at(...v(.157,.126,.037),[0,m*1.39,-m*.545],()=>{a.barrel(0,0,[[-.014,.047,.024],[0,.045,.024],[.005,.041,.02]],5525316,16,!0),a.barrel(0,0,[[.003,.04,.02],[.01,.038,.018],[.012,.036,.014]],9933183,16,!0);for(const k of[-1,1])a.tube(.025*k,0,.012,.005,.003,5919815,9);for(let k=-2;k<=2;k++)a.box(.005*k,0,.013,.0016,.018,.002,12826531)})}const b=[[-.262,.024,-.139,-.081],[-.25,.054,-.157,-.057],[-.233,.074,-.168,-.025],[-.22,.083,-.169,-.014],[-.19,.093,-.172,-.037],[-.164,.104,-.164,-.064],[-.13,.108,-.15,-.067]];a.fair(b,2631461,.9,40,4),a.fair([[-.258,.025,-.131,-.088],[-.251,.041,-.139,-.057],[-.235,.062,-.136,-.021],[-.218,.077,-.134,-.009],[-.206,.081,-.147,-.017],[-.18,.09,-.158,-.061],[-.143,.089,-.159,-.083]],5197897,.91,36,4);for(const m of[-1,1])a.hose([[.002*m,-.016,-.229],[.044*m,-.044,-.229],[.069*m,-.068,-.225],[.079*m,-.09,-.212],[.091*m,-.105,-.192],[.088*m,-.136,-.183]],.0057,2828580,7,12),a.barrel(.053*m,-.117,[[-.263,.017],[-.26,.023],[-.248,.024],[-.23,.024]],1447447,14,!0),a.tube(.053*m,-.117,-.264,.01,.005,4604728,10),a.tube(.053*m,-.117,-.267,.003,.003,12424272,7);a.barrel(0,-.116,[[-.287,.029],[-.277,.04],[-.269,.041],[-.265,.05],[-.259,.052],[-.246,.053],[-.237,.049]],m=>m===2?4604728:1447447,20,!0),a.at(0,-.149,-.294,[Math.PI*.402,0,0],()=>{a.barrel(0,0,[[-.035,.029],[-.022,.035],[-.014,.037],[.008,.037],[.011,.04],[.015,.04],[.018,.033],[.028,.032]],m=>m===2?9999750:m===4?12826531:2828580,18,!0)})}function Po(a,e,o,t,s=.007,l=58,d=32){const p=i0(t),f=[],r=[],i=[],n=e.map(m=>m.slice(0,3)),c=new ho(n.map(m=>L(...m))),h=c.computeFrenetFrames(l,!1),u=c.getSpacedPoints(l),b=Array.from({length:12},(m,v)=>[p(.028,.994),p(0,Z),p(.013,.039),p(.37,1.43)]);for(let m=0;m<=l;m++){const v=m/l,w=c.getUtoTmapping(v)*(e.length-1),z=Math.min(e.length-2,Math.floor(w)),k=w-z,A=u[m],R=T=>n0.lerp(e[z][T],e[z+1][T],k),S=R(3),y=R(4),x=h.normals[m],g=h.binormals[m],M=[];for(let T=0;T<d;T++){const C=T*Z/d,D=Math.sin(C),q=Math.cos(C);let V=.23*Math.sin(C*7+2*v)+.28*Math.cos(C*4-4*v)+.142*Math.sin(104*v+8*D+t);for(const[I,N,P,F]of b){const E=(v-I+.047*Math.sin(C+N))/P;V+=F*(.44+.59*Math.cos(2*C+N))*(Math.exp(-E*E)-.82*Math.exp(-((E-1.09)**2)))}const j=s*V*Math.min(1,v*13,(1-v)*12);M.push(A.clone().addScaledVector(x,(S+j)*q).addScaledVector(g,(y+j)*D))}m%2===0&&(f.push(M[Math.floor(d*.53)].toArray()),r.push(M[Math.floor(d*.04)].toArray())),i.push(M)}if(a.surface(i,o,!0,!0,-.24),s>.004&&d>34)for(const m of[f,r])a.hose(m,.00196,4867385,6,39);return i}function $c(a,e,o,t){const s=new e0,l=Pt(384,512,(d,p,f)=>{d.fillStyle="#d6d1bb",d.fillRect(0,0,p,f),d.fillStyle="#29312f",d.font="bold 22px Menlo, monospace",d.fillText("MERIDIAN   /   FLT 017",26,53),d.fillRect(21,66,341,3),d.font="bold 17px Menlo, monospace",d.fillText("DESCENT          TEST CARD 3",28,97),d.font="16px Menlo, monospace";const r=["TRANSFER      108 KM","ENTRY          38 KM","MAX HEAT       24 KM","SUBSONIC      INHIBIT","RANGE PASS    3100 M","FJORD          110 M","GO AROUND     MANUAL"];for(let i=0;i<r.length;i++){const n=128+i*36;d.fillRect(28,n+13,320,1),d.fillText(r[i],29,n),d.strokeStyle="#515249",d.strokeRect(308,n-13,16,16),(i===0||i===1)&&(d.strokeStyle="#194057",d.lineWidth=3,d.beginPath(),d.moveTo(307,n-9),d.lineTo(315,n+2),d.lineTo(337,n-18),d.stroke()),d.lineWidth=1}d.font="italic 21px Georgia, serif",d.fillStyle="#25415c",d.fillText("Check return pressure",36,402),d.fillText("before the bank",39,431),d.fillStyle="#262522";for(let i=0;i<35;i++)d.fillRect(32+i*3.17,464,1+i%2,21);d.font="13px Menlo, monospace",d.fillText("REV 02  •  17 041",204,483)});Ue(e,a,s)(-.213,.877,-3.431,[-1.44,-.124,-.091],()=>{e.box(0,0,-.009,.183,.252,.016,2565923),a.box(0,0,0,.169,.237,.006,9145992),a.box(-.002,0,.004,.151,.211,.003,12433318,[0,0,.034]),s.face([L(-.073,-.105,.006),L(.073,-.105,.006),L(.073,.105,.006),L(-.073,.105,.006)],16777215,[[0,0],[1,0],[1,1],[0,1]]),a.box(0,.105,.011,.084,.021,.011,3355181),a.box(0,.101,.017,.081,.007,.003,10066059),a.tube(.083,-.018,.014,.006,.181,3421749,10,[Math.PI/2,0,0]);for(const d of[.051,-.086])a.box(.083,d,.015,.018,.012,.019,7960949);for(const d of[-.031,.031])a.tube(d,.109,.018,.0035,.004,11775900,9)}),s.mesh(o,t.label(l,!0),!1)}function Hc(a,e,o,t,s){const l=new e0(.293,9134),d=8484705,p=6643017,f=3749934,r=3157801;for(const i of[-1,1]){t.box(.235*i,.572,-3.924,.18,.077,.201,4540232,[-.29,0,0]);for(let v=0;v<6;v++)t.box(.235*i,.611+v*.0081,-3.857-.024*v,.165,.012,.013,1513752);o.box(.23*i,.568,-3.827,.154,.044,.248,r),Po(l,[[.229*i,.59,-3.854,.058,.037],[.221*i,.62,-3.739,.079,.054],[.226*i,.68,-3.641,.09,.066],[.224*i,.731,-3.568,.101,.089],[.211*i,.739,-3.486,.105,.105],[.193*i,.732,-3.292,.123,.106],[.157*i,.704,-3.097,.139,.123],[.143*i,.696,-2.905,.141,.119]],d,1279+i*11,.009,83,42);for(const v of[-3.49,-3.333]){const w=i*(v<-3.4?.208:.197);l.barrel(w,.732,[[v-.023,.111,.112],[v-.019,.118,.117],[v+.019,.119,.117],[v+.023,.113,.114]],p,30),t.box(w+.099*i,.806,v,.033,.013,.049,9012342,[0,0,-i*.641]),t.box(w+.099*i,.812,v,.026,.009,.039,r,[0,0,-i*.641])}const n=[[i*.044,.774,-3.139],[i*.123,.844,-3.185],[i*.207,.858,-3.217],[i*.279,.831,-3.251],[i*.342,.77,-3.279],[i*.388,.638,-3.301]],c=new ho(n.map(v=>L(...v))),h=[-.03,.03].map(v=>c.getSpacedPoints(24).map(w=>w.add(L(0,.003,v))));l.surface(i>0?h.slice().reverse():h,3816244,!1,!1,.49);for(const v of h)l.hose(v.map(w=>w.toArray()),.0023,6973266,6,27);t.at(i*.205,.866,-3.214,[0,i*.38,0],()=>{for(const v of[-1,1])t.box(.034*v,0,0,.008,.013,.079,10264214),t.box(0,.001,.035*v,.065,.013,.009,8619135);t.box(0,-.004,0,.011,.012,.066,12829615)});const u=[[-.073,-.162],[-.097,-.093],[-.102,.013],[-.079,.096]];for(let v=0;v<3;v++)l.hose(u.map(([w,z],k)=>[i*(.211-w+.002*v),.719+.01*v+(k-1)*.006,-3.461+z]),v===1?.00391:.00192,v===1?9799792:5852992,6,12);const b=new ho([L(.488*i,.637,-3.75),L(.431*i,.747,-3.587),L(.39*i,.767,-3.38),L(.375*i,.704,-3.231),L(.331*i,.787,-3.067),L(.304*i,.971,-2.939)]);o.hose(b.points.map(v=>v.toArray()),.017,f,9,42);const m=L(0,0,1);for(let v=0;v<65;v++){const w=(v+.41)/65,z=b.getPointAt(w),k=new k0().setFromUnitVectors(m,b.getTangentAt(w));t.tube(...z.toArray(),v%25?.0198:.021,v%25?.007:.017,v%25?3487023:8420975,10,k)}}return $c(t,o,a,s),Nc(e,s,Po),l.mesh(a,s.suit),Bc(a,e,s,Po)}function Wc(a,e){const o=new e0(.21,940),t=new e0(.19,23),s=new e0(.41,768),l=new e0(.3,38),d=new C0,p=new C0,f=1908768,r=3750970,i=9536099,n=13748917,c=6579279,h=11577495,u=11570260;a.add(d),d.add(p),p.position.set(0,1.462,-3.025);function b(x,g,M,T=28){const C=g.map(([D,q,U,V,j=0])=>Array.from({length:T},(I,N)=>{const P=N*Z/T;return L(q*Math.sin(P),D,j+Math.cos(P)*(Math.cos(P)>0?U:V))}));x.surface(C,M,!0,!0,.34)}b(o,[[.72,.199,.132,.12,-2.925],[.91,.23,.17,.167,-2.952],[1.093,.257,.191,.191,-2.94],[1.156,.26,.162,.17,-2.94],[1.207,.244,.144,.15,-2.945],[1.238,.195,.144,.122,-2.954],[1.275,.121,.12,.109,-2.965],[1.362,.116,.113,.109,-2.983]],n),b(o,[[1.151,.218,.182,.194,-2.959],[1.176,.244,.193,.201,-2.96],[1.205,.231,.196,.201,-2.969],[1.233,.221,.185,.196,-2.978],[1.256,.187,.172,.18,-2.983],[1.268,.174,.155,.159,-2.986]],(x,g)=>x===0||x===4?8420460:g===10&&x>1?10962727:n,44),b(t,[[1.234,.195,.168,.177,-2.978],[1.247,.201,.184,.184,-2.978],[1.252,.202,.185,.188,-2.978],[1.257,.202,.185,.188,-2.978],[1.263,.193,.175,.18,-2.978],[1.269,.196,.177,.18,-2.978],[1.278,.181,.167,.172,-2.978],[1.282,.172,.156,.15,-2.978]],x=>[r,h,11697220,6579812,f,9142893,r][x],48),b(t,[[1.252,.134,.127,.13,-2.964],[1.264,.148,.143,.149,-2.967],[1.294,.139,.133,.135,-2.978],[1.31,.127,.128,.131,-2.985],[1.374,.12,.117,.116,-2.99]],3487026);for(const x of[-1,1]){const g=(V,j,I)=>[V*x,j,I],M=x===1?[.392,.972,-3.015]:[-.356,.903,-2.995];Po(o,[[...g(.169,1.176,-2.953),.088,.09],[...g(.216,1.17,-2.957),.109,.116],[...g(.252,1.149,-2.965),.126,.135],[...g(.298,1.104,-2.968),.125,.129],[...g(.324,1.054,-2.978),.118,.117],[...M,.094,.096],[M[0],M[1]-.04,M[2]-.03,.072,.073]],V=>V<31?n:V===31?9143927:V<37?x===1?10303523:6317156:V===37?9733232:12366751,942+83*x,.01,55,37);const T=[g(.144,.835,-3.138),g(.154,1.067,-3.146),g(.169,1.14,-3.158),g(.186,1.213,-3.137),g(.209,1.264,-3.058),g(.222,1.28,-2.967),g(.225,1.256,-2.875),g(.209,1.198,-2.71)],C=new ho(T.map(V=>L(...V))),D=C.getSpacedPoints(39),q=(V,j,I)=>{const N=C.getTangentAt(V/39);return D[V].clone().add(L(j,N.z*I,-N.y*I))},U=D.map((V,j)=>[[-.037,0],[-.037,-.006],[.037,-.006],[.037,.002],[.034,.005],[.024,.005],[.022,.007],[-.022,.007],[-.024,.005],[-.034,.005]].map(([I,N])=>q(j,I,N)));o.surface(U,(V,j)=>j===3||j===9?11773063:V===20||V===21?5590590:i,!0,!0,.974);for(const V of[-1,1]){t.hose(D.map((j,I)=>q(I,.031*V,.005).toArray()),.0012,13419684,5,34);for(let j=13;j<26;j++)t.beam(q(j,.027*V,.006).toArray(),q(j,.027*V,.006).lerp(q(j+1,.027*V,.006),.52).toArray(),.0014,4472107)}Po(o,[g(.195,.967,-3.091).concat([.084,.039]),g(.193,1.11,-3.106).concat([.087,.049]),g(.213,1.197,-3.068).concat([.077,.062]),g(.234,1.219,-2.977).concat([.066,.067])],4671803,29+x,.006,24,16),t.at(x*.174,1.161,-3.164,[-.29,0,-.168*x],()=>{for(const V of[-.044,.044])t.box(V,0,0,.009,.089,.021,h);for(const V of[-.043,.043])t.box(0,V,0,.089,.009,.019,h);t.tube(0,0,-.009,.011,.09,u,12,[0,Math.PI/2,0]),t.box(0,.016,-.018,.076,.026,.011,3683892)}),t.hose([g(.123,1.23,-2.973),g(.12,1.182,-3.101),g(.096,1.07,-3.153),g(.075,.92,-3.132)],.016,r,9,15)}Po(o,[[-.351,.906,-3.004,.091,.099],[-.375,.924,-3.166,.09,.092],[-.411,.943,-3.308,.079,.076],[-.424,.962,-3.42,.056,.063]],c,915,.008,30,19),Po(o,[[-.424,.963,-3.393,.062,.062],[-.427,.967,-3.486,.067,.068],[-.424,.917,-3.539,.049,.043]],f,111,.004,15,16),t.at(-.076,.987,-3.158,[-.276,0,.117],()=>{t.fair([[-.055,.042,-.057,.051],[-.046,.058,-.071,.059],[-.016,.062,-.078,.062],[.041,.071,-.079,.069]],3751739,.53,16),t.barrel(0,0,[[-.068,.031],[-.061,.038],[-.055,.039],[-.052,.046],[-.047,.046],[-.042,.043]],x=>x===1?u:x===3?h:f,20,!0);for(const x of[-1,1])for(const g of[-1,1])t.tube(.038*x,.042*g,-.057,.004,.01,h,9);t.box(.016,-.061,-.054,.05,.009,.009,13326383)}),t.at(.074,1.027,-3.119,[-.103,-.105,.074],()=>{o.fair([[-.04,.052,-.083,.051],[-.035,.065,-.087,.057],[.012,.069,-.093,.059]],12367523,.31,20,2);for(const x of[-.054,.054])t.box(x,-.011,-.042,.004,.127,.003,8681574);t.box(0,.031,-.043,.107,.021,.007,6512210);for(let x=0;x<23;x++)t.box(-.047+x*.0042,.031,-.046,.0025,.008,.002,h);t.box(.024,.018,-.053,.014,.035,.006,8746583,[.19,0,-.217]),t.box(-.01,-.018,-.043,.067,.028,.003,2705502);for(let x=0;x<4;x++)t.box(-.033+x*.009,-.018,-.045,.004,.018,.001,n,[0,0,.34]);t.box(.013,-.018,-.045,.009,.018,.001,12338726)}),o.mesh(d,e.suit),t.mesh(d,e.trim),Oc(s,l);const m=new ho([[0,-.124,-.268],[.002,-.149,-.298],[-.014,-.226,-.312],[-.053,-.308,-.312],[-.089,-.376,-.293],[-.092,-.441,-.253],[-.076,-.456,-.186]].map(x=>L(...x))),v=m.computeFrenetFrames(144,!1),w=m.getSpacedPoints(144),z=w.map((x,g)=>Array.from({length:18},(M,T)=>{const C=T*Z/18,D=[.025,.028,.028,.025][g%4];return x.clone().addScaledVector(v.normals[g],Math.cos(C)*D).addScaledVector(v.binormals[g],Math.sin(C)*D)})),k=s.p.length/3;s.surface(z,x=>x<14?r:x%4===1?5855574:3092783,!1,!0);const A=x=>w.filter((g,M)=>M%6===0).map((g,M)=>g.clone().addScaledVector(v.normals[M*6],x*.028).addScaledVector(v.binormals[M*6],-.006).toArray());s.hose(A(1),.0043,2302237,8,38);for(const x of[33,75,116]){const g=m.getTangentAt(x/144);s.tube(...w[x].toArray(),.0305,.012,x===75?8552564:2434853,18,new k0().setFromUnitVectors(L(0,0,1),g))}const R=s.mesh(p,e.helmet),S=Kc(R.geometry,k);return l.mesh(p,e.visor),{helmet:p,animate:y};function y(x,g,M){if(d.visible=M<.888,!d.visible)return;p.position.y=1.462+.0035*Math.sin(g*1.573)-.011*x.vector.y;const T=Math.sin(g*.524+.55+.39*Math.sin(g*.183)),C=T*n0.smoothstep(Math.abs(T),.54,.963);p.rotation.set(-.057+.065*Math.cos(g*.685)+.117*x.spin.x,.231*C+.031*Math.sin(g*.75)+.28*x.spin.y,-.031*Math.cos(g*.437)+.047*x.spin.z,"YXZ"),S(p)}}function Kc(a,e){const{position:o,normal:t}=a.attributes,s=new k0,l=L(),d=L(),p=o.array.slice(e*3),f=t.array.slice(e*3),r=new Float32Array(p.length/3);for(let i=0;i<r.length;i++)r[i]=n0.smoothstep(-p[i*3+1],.215,.413);for(const i of[o,t])i.setUsage(Xe);return i=>{s.copy(i.quaternion).invert();const n=1.462-i.position.y;for(let c=0,h=0;c<r.length;c++,h+=3){const u=r[c];if(u){l.fromArray(p,h),l.y+=n,l.applyQuaternion(s),d.fromArray(f,h).applyQuaternion(s);for(let b=0;b<3;b++)o.array[3*e+h+b]=p[h+b]*(1-u)+l.getComponent(b)*u,t.array[3*e+h+b]=f[h+b]*(1-u)+d.getComponent(b)*u}}for(const c of[o,t])c.clearUpdateRanges(),c.addUpdateRange(3*e,p.length),c.needsUpdate=!0}}function Gc(){const a=new e0,e=Pt(2048,1024,()=>{}),o=e.image.getContext("2d");o.textAlign="center",o.textBaseline="middle";const t=i0(38012),s=new Map,l=(i,n,c,h,u,b,m,v,w,z)=>{const k=b/2048,A=1-(m+w)/1024,R=k+v/2048,S=A+w/1024;a.face([L(i-h/2,n-u/2,c),L(i+h/2,n-u/2,c),L(i+h/2,n+u/2,c),L(i-h/2,n+u/2,c)],new Te(z,z,z),[[k,A],[R,A],[R,S],[k,S]])};function d(i,n,c,h,u,b,m="#f4f2dd",v=.41){const w=i+m;if(!s.has(w)){const A=s.size;if(A>=80)throw new Error("Instrument atlas is full");const R=A%10*204,S=Math.floor(A/10)*64;s.set(w,[R,S]),o.save(),o.translate(R+102,S+34),o.font="600 52px Helvetica Neue, Arial",o.fillStyle=m,o.scale(191/o.measureText(i).width,1),o.fillText(i,0,0),o.restore()}const[z,k]=s.get(w);l(n,c,h,u,b,z,k,204,64,v)}const p=["CABIN","FLOW","MAIN","ELECT"];for(const[i,n]of p.entries()){o.save(),o.translate(256+i*512,768);const c=o.createRadialGradient(-75,-146,18,0,0,239);c.addColorStop(0,"#35414a"),c.addColorStop(1,"#101416"),o.fillStyle=c,o.beginPath(),o.arc(0,0,252,0,Z),o.fill();const h=(u,b,m,v,w)=>{o.save(),o.rotate(u),o.fillStyle=v,o.fillRect(-w*.5,-m,w,m-b),o.restore()};for(let u=0;u<51;u++){const b=(u/50-.5)*4.93;h(b,u%5?199:180,220,u>=45?"#f1a952":"#d6e0d3",u%5?3.5:7),u%5===0&&(o.fillStyle="#e2e5d9",o.font="bold 33px Arial",o.fillText(String(u/5),Math.sin(b)*155,-Math.cos(b)*155))}o.font="bold 32px Helvetica",o.fillText(n,0,74),o.font="25px Menlo",o.fillText(["kPa","L/M","BAR","V DC"][i],0,114),o.fillStyle="#202522",o.fillRect(-87,145,174,41),o.font="bold 29px Menlo",o.fillStyle="#fed193",o.fillText(["101.3","006.2","8.92","28.53"][i],0,167),h([.68,-.51,1.24,-.16][i],-34,189,"#fff3c7",10),o.beginPath(),o.arc(0,0,24,0,Z),o.fillStyle="#787b76",o.fill(),o.beginPath(),o.arc(0,0,17,0,Z),o.fillStyle="#1b1e22",o.fill(),o.restore()}for(let i=0;i<1570;i++)o.clearRect(t(0,2048),t(512,1024),t(.51,3.88),t(.13,2.65));function f(i,n,c,h,u){l(i,n,c,h,h,u*512,512,512,512,.59)}function r(i){a.mesh(i,new Bs({map:e,vertexColors:!0,alphaTest:.28,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),!1)}return{mark:d,dial:f,finish:r,cards:a}}function Qc(a,e){return new y0({uniforms:{...e.reading?.uniforms,panel:{value:a},inside:{value:null},seat:{value:new H0},environment:e.probe,noise:e.noise},vertexShader:`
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
    }`})}function Xc(a,e,o,t){const s=new e0,l=[[-.151,0],[.151,0],[.187,.041],[.201,.35],[.191,.389],[.153,.427],[-.153,.427],[-.191,.389],[-.201,.35],[-.187,.041]];s.face(l.map(([f,r])=>L(f,1.178+r,-4.18-.257*r)),16777215,l.map(([f,r])=>[.5+f/.407,r/.427]));const d=new y0({transparent:!0,depthWrite:!1,side:Dt,uniforms:{flightData:{value:e},environment:o,noise:t},vertexShader:`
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
    }`}),p=s.mesh(a,d,!1);p.renderOrder=8}const se=1316891,w0=4343369,h0=658448,Ze=7829877,y1=12433571,wo=10766101,Kn=s0(4057522,2.2),fs=s0(16746019,1.7),Yc=s0(11919341,1.5),ne="#9ed6b0",W0="#dbf3dc",Ee="#ffbd74",w1="#92eda0",Be="#739c85",T0=L(),Mo=new k0;function Zc(){const a=Pt(2048,384,()=>{});a.anisotropy=1,a.minFilter=Ia,a.generateMipmaps=!0;const e=a.image.getContext("2d"),o=(f,r,i,n=24,c=ne,h="left")=>{e.fillStyle=c,e.font="bold "+n+"px Menlo, monospace",e.textAlign=h,e.fillText(f,r,i)},t=(f,r,i,n,c=Be,h=2)=>{e.strokeStyle=c,e.lineWidth=h,e.beginPath(),e.moveTo(f,r),e.lineTo(i,n),e.stroke()},s=(f,r,i,n,c,h,u=2)=>{e.beginPath(),e.strokeStyle=h,e.lineWidth=u,e.arc(f,r,i,n,c),e.stroke()},l=(f,r,i,n,c)=>{e.fillStyle=c,e.fillRect(f,r,i,n)},d=U1();function p(f,r,i){Mo.copy(f.orientation).invert();const n=f.velocity.length(),c=f.throttle,h=T0.copy(f.up).negate().applyQuaternion(Mo),u=Math.atan2(h.x,-h.y),b=Math.asin(I0(h.z,-1,1));e.fillStyle="#020609",e.fillRect(0,0,1536,384);const m=f.boost>.16,{right:v,ahead:w}=L1(f.position,d);T0.set(0,0,-1).applyQuaternion(f.orientation);const z=(360+Math.atan2(T0.dot(v),T0.dot(w))*360/Z)%360,k=Math.round(z)%360,A=(j,I,N,P=23,F=ne)=>o(j,I,N,P,F,"center"),R=(j,I,N,P,F,E=2)=>{e.lineWidth=E,e.strokeStyle=F,e.strokeRect(j,I,N,P)};for(const[j,I]of["ENG","FUEL","ELEC","HYD","ECS"].entries())A(I,76+j*90,30,20,j?Be:W0),j||R(42,8,68,28,ne);const S=["N1 %","EGT K","FLOW","THR %"];for(let j=0;j<4;j++)A(S[j],256,145+54*j,21,ne);for(let j=0;j<2;j++){const I=129+254*j,N=I0(.33+c*.48+.006*Math.sin(r*3+j*13),0,1),P=472+c*141+j*4,F=[(N*100).toFixed(1),P.toFixed(0),(c*7.31+.42+.03*j).toFixed(2),Math.round(100*I0(c,0,1))],E=-3.31,_=.169;s(I,142,76,E,_,ne,2.2);for(let $=0;$<=20;$++){const K=E+$*(_-E)/20,G=Math.cos(K),W=Math.sin(K),B=$%5?80:88;t(I+70*G,142+70*W,I+B*G,142+B*W,$>=19?Ee:W0,$%5?2:3)}const O=E+N*(_-E);t(I+43*Math.cos(O),142+43*Math.sin(O),I+86*Math.cos(O),142+86*Math.sin(O),W0,5),A(j?"R":"L",I+(j?103:-103),103,22);for(let $=0;$<4;$++){const K=145+$*54;if(A(F[$],I,K,$?29:35,$===3&&m?Ee:W0),$>0){const G=[0,P/760,(c*7.31+.42)/12,c/1.37][$],W=I+(j?65:-65);t(W,K-31,W,K+4,Be,3);const B=K+3-33*G;t(W-9,B,W+9,B,ne,4)}}}t(23,329,489,329,Be,1.6),A(m?"AUG":"MIL",72,361,22,m?Ee:w1),A("L   SYNC   R",256,361,22),A("TEST",437,361,20,Be),e.save(),e.translate(512,0),e.save(),e.beginPath(),e.arc(256,181,145,0,Z),e.clip(),e.translate(256,181),e.rotate(u),l(-320,-372,640,744,"#27526c");const y=b*177.62;l(-312,y,624,440,"#624636"),t(-248,y,248,y,W0,3);for(let j=-8;j<=8;j++){const I=j%2?25:47;if(j!==0){for(const N of[-1,1])t(N*14,y+j*31,N*(I+14),y+j*31,ne,2);j%2===0&&o(Math.abs(j)*10,74,y+j*31+5,19,W0)}}e.restore(),s(256,181,145,0,Z,Be,2.3);for(let j=0;j<21;j++){const I=-2.52+j*.094;t(256+146*Math.cos(I),184+146*Math.sin(I),256+(j%5?155:164)*Math.cos(I),184+(j%5?155:164)*Math.sin(I),W0,3)}t(182,181,227,181,Ee,6),t(285,181,330,181,Ee,6),t(227,181,256,196,Ee,5),t(285,181,256,196,Ee,5),l(3,126,115,85,"#0b181e"),o(Math.round(n).toString().padStart(3,"0"),60,173,n>999?39:48,W0,"center"),o("M/S",60,200,20,ne,"center"),o("VEL",15,40,23,ne),o("ATT",494,40,23,ne,"right"),o(Math.round(u*180/Math.PI)+"°",458,178,31,W0,"center"),o("BANK",458,203,18,Be,"center");const x=f.assist&&!f.drifting,g=f.airbrake?"BRAKE":f.drifting?"DRIFT":f.jet?"JET":"SPACE";if(o(f.battle?g:x?"ASSIST":"DRIFT",12,362,23,x&&!f.airbrake?w1:Ee),o("INERTIAL",495,362,23,Be,"right"),e.restore(),e.save(),e.translate(1024,0),f.travel>.56){const j=f.clearance,I=j<9500?Math.round(j):(j*.001).toFixed(2);A("R ALT",83,33,21,j<60?Ee:W0),A("V/S",248,33,22,W0),A(f.guided?"AUTO":"MAN",406,33,21,f.guided?w1:Ee),e.save(),e.beginPath(),e.rect(7,52,238,261),e.clip();const N=j<500?10:j<9500?100:1e3;for(let E=-6;E<=6;E++){const _=(Math.floor(j/N)+E)*N;if(_<0)continue;const O=183+(j-_)/N*30;t(162,O,_%(N*2)?146:125,O,ne,2),_%(N*2)||o(String(_/N*N),119,O+8,21,ne,"right")}t(162,45,162,315,ne,2),e.restore(),l(15,159,164,49,"#07110d"),R(15,159,164,49,W0,2.5),A(I,96,195,36,j<60?Ee:W0),A(j<9500?"M":"KM",203,192,20,ne);const P=f.downrate===0?10:10**Math.ceil(Math.log10(Math.max(10,Math.abs(f.downrate))));for(let E=-6;E<=6;E++)t(E%3?278:264,183+E*19,289,183+E*19,ne,2.4);const F=183+Math.min(1,Math.max(-1,f.downrate/P))*114;t(289,69,289,297,Be,2.2),t(292,F,324,F,W0,4.3),A("+"+P,404,80,22),A(-P,404,305,22),A(Math.round(-f.downrate),405,182,36,W0),A("M/S",405,207,20),t(23,327,489,327,Be,1.7),A("DRAG "+Math.round(f.drag)+" M/S²",132,360,21),A("HEAT "+Math.round(f.heat*100)+"%",385,360,22,f.heat>.66?Ee:ne)}else{o(f.battle?"FLT   REL":"NAV   REL",16,37,23,W0),o(f.battle?"1.6 KM":"4.0 KM",492,37,22,ne,"right"),t(16,54,492,54),e.translate(256,216),e.scale(1,.74);for(const j of[56,116,186])s(0,0,j,0,Z,"#628c73",2);for(let j=0;j<32;j++){let I=j*Z/32,N=j%4?177:136;t(N*Math.sin(I),N*Math.cos(I),188*Math.sin(I),188*Math.cos(I),Be,2)}if(t(-201,0,201,0),t(0,-206,0,206),f.battle){const j=i.pilot;Mo.copy(j.q).invert();for(const I of i.craft){if(I.death||(T0.copy(I.p).sub(j.p).applyQuaternion(Mo).multiplyScalar(.116),T0.length()>184))continue;const N=T0.z-.33*T0.y,P=I.side?Ee:w1;I===i.target&&s(T0.x,N,12,0,Z,W0,2.9),I.side?(t(T0.x-4,N+4,T0.x,N-4,P,3),t(T0.x,N-4,T0.x+4,N+4,P,3)):l(T0.x-2.5,N-2.5,5,5,P)}Mo.copy(f.orientation).invert()}else for(const j of i){if(T0.copy(j.position).sub(f.position).applyQuaternion(Mo).multiplyScalar(.046),T0.length()>185)continue;const I=T0.z-T0.y*.42;t(T0.x,T0.z,T0.x,I,Be),l(T0.x-5,I-5,10,10,j.isTraffic?w1:W0)}t(-10,10,0,-13,W0,3),t(0,-13,10,10,W0,3),t(-10,10,10,10,W0,3)}e.restore();for(let j=0;j<384;j+=4)l(0,j,1536,1,"#01090742");e.save(),e.translate(1536,0),e.clearRect(0,0,512,384),e.globalAlpha=.89;const M="#9afdb6";o(String(Math.round(n)).padStart(3,"0"),76,177,25,M,"center"),o("M/S",76,198,16,M,"center"),o(f.battle?Math.ceil(i.shield)+"%":f.travel>.5?f.clearance>9999?(f.clearance/1e3).toFixed(1):Math.round(f.clearance):f.assist?"AUG":"MAN",433,177,22,M,"center"),f.battle?o("SHD",433,198,16,M,"center"):f.travel>.5&&o(f.clearance>9999?"KM":"AGL",433,198,16,M,"center");for(const j of[36,391])e.lineWidth=1.9,e.strokeStyle=M,e.strokeRect(j,147,84,42);const T=Math.floor(z/5)*5;for(let j=-2;j<=3;j++){const I=T+j*5,N=256+Math.tan((I-z)*Z/360)*1418.24;N<48||N>464||(t(N,32,N,I%10===0?50:42,M,2.25),I%10===0&&A(String((I+360)%360/10).padStart(2,"0"),N,26,21,M))}t(247,54,256,44,M,2),t(265,54,256,44,M,2),e.save(),e.beginPath(),e.rect(128,58,256,166),e.clip(),e.translate(256,105),e.scale(1418.24/1121.28,1),e.rotate(u);for(let j=-18;j<=18;j++){const I=b-j*Z/72;if(Math.abs(I)>.149)continue;const N=Math.tan(I)*1121.28,P=j===0?114:70;for(const F of[-1,1])j<0?(t(F*33,N,F*45,N,M,2.2),t(F*54,N,F*P,N,M,2.2)):t(F*33,N,F*P,N,M,2.2),j!==0&&(t(F*P,N,F*P,N+(j<0?-9:9),M,2.3),A(Math.abs(j*5),F*88,N+6,15,M))}e.restore(),T0.copy(f.velocity).applyQuaternion(Mo);const C=n>2?I0(1418.24*T0.x/Math.max(.1,-T0.z),-179,179):0,D=n>2?I0(-1121.28*T0.y/Math.max(.1,-T0.z),-33,88):0;e.translate(256+C,105+D),s(0,0,10,0,Z,M,2.5),t(-29,0,-10,0,M,2.45),t(29,0,10,0,M,2.45),t(0,-10,0,-19,M,2.45),e.restore();const q=f.battle?"MANUAL":f.guided?"GUIDE":x?"ASSIST":"INERT",U=f.altitude,V=["HDG "+String(k).padStart(3,"0")+"°",U<9999?"ALT "+Math.round(U)+"M":"ALT "+(U*.001).toFixed(1)+"K",q];for(let j=0;j<3;j++){const I=238+48*j;l(1540,I-3,504,48,"#091513"),e.save(),e.translate(2005,I+35),e.scale(1.481,1),o(V[j],0,0,43,j===2?"#82e7bd":"#b4ffd4","right"),e.restore();for(let N=0;N<4;N++)l(1553+N*13,I+9,8,21,N<=j?"#69b592":"#214639");for(let N=0;N<48;N+=3)l(1544,I-2+N,496,1,"#01181425")}a.needsUpdate=!0}return{tex:a,update:p}}function Jc(a,e){const o=new C0;a.add(o);const t=new e0(1.85),s=new e0(1.12),l=new e0,d=new e0,p=Vc(o,e),f=Gc(),r=Ue(t,s,l,d,f.cards),i=Zc(),n=(P,F,E,_,O,$,K)=>{d.face([L(P-_/2,F-O/2,E),L(P+_/2,F-O/2,E),L(P+_/2,F+O/2,E),L(P-_/2,F+O/2,E)],16777215,[[$,0],[K,0],[K,1],[$,1]])};function c(P,F,E,_=.006){s.barrel(P,F,[[E-.006,_*1.14],[E+.001,_*1.1],[E+.004,_*.84]],Ze,10,!0),s.box(P,F,E+.004,_*1.43,.0018,.001,h0,[0,0,Math.sin(273*P+135*F+267*E)*1.49])}const h=8948098,u=1645600,b=12170920,m=14661463,v=5593426,w="#f6d690";function z(P,F,E,_=.016,O=h,$=.44){s.barrel(P,F,[[E-.002,_*1.21],[E+.004,_*1.17],[E+.009,_*.91]],w0,14,!0),s.lathe(P,F,[[E+.005,_*.85],[E+.008,_],[E+.025,_],[E+.028,_*.851]],(K,G)=>G%2?O:Ze,18),t.tube(P,F,E+.029,_*.79,.005,se,18),s.box(P,F,E+.032,.003,_*1.26,.002,y1,[0,0,$])}function k(P,F,E,_,O){s.barrel(P,F,[[E-.023,_*1.08],[E+.003,_*1.1],[E+.012,_],[E+.014,_*.91],[E+.003,_*.892]],w0,26),t.tube(P,F,E,_*.887,.005,h0,28),f.dial(P,F,E+.004,_*1.81,O)}function A(P,F,E,_,O,$,K){r(F,E,_,[P===1?-.372:-.237,O,0],()=>{const G=$/2,W=K/2;if(t.hull([[-.116,G+.059,-W-.06,W+.062,.234],[.006,G+.061,-W-.061,W+.061,.23],[.018,G+.054,-W-.054,W+.054,.219]],P===2?3160380:se),t.hull([[.017,G+.016,-W-.015,W+.015,.106],[.032,G+.01,-W-.01,W+.01,.09]],h0),n(0,0,.0327,$,K,P/4,(P+1)/4),P===1)for(let B of[-1,1]){const Y=B*(G+.033);s.hull([[.016,.033,-W-.019,W+.017,.14,Y],[.021,.031,-W-.015,W+.016,.143,Y],[.023,.029,-W-.013,W+.015,.17,Y]],B===1?12239038:10463913),t.hull([[.022,.022,-W+.01,W-.01,.28,Y],[.027,.021,-W+.011,W-.011,.25,Y]],u),s.hull([[.017,.045,W-.02,W+.045,.21,Y-B*.009],[.024,.044,W-.017,W+.043,.235,Y-B*.009]],B===1?13685961:11120554),s.beam([Y+B*.029,W-.057,.026],[Y-B*.039,W+.043,.026],.0064,8751235,.004);for(let t0 of[W+.024,-W-.001])c(Y+B*.017,t0,.025,.0058);z(Y-B*.016,W+.026,.031,.0128,h,.51*B),B===1&&f.mark("ADI",Y-.038,W+.027,.0245,.026,.011,"#272e32",.71)}for(const B of[-1,1]){const Y=P===1?9605514:6842728;s.box(0,B*(W+.0023),.03366,$+.006,.0036,.0038,Y,[B*.231,0,0]),s.box(B*(G+.0016),0,.03311,.0031,K,.0031,Y,[0,B*.249,0]);for(const t0 of[-1,1]){const a0=(G+.0071)*B,p0=(W-.021)*t0;s.box(a0,p0,.0343,.0148,.023,.004,5000519,[0,B*.22,0]),s.box(a0-B*.006,p0,.0361,.0033,.019,.0031,9672591),c(a0+B*.0022,p0,.0352,.0034)}for(let t0=-2;t0<2;t0++)s.box(B*(G+.0315),(t0+.5)*K*.182,.0246,.024,.0023,.0098,5526611),s.box((t0+.5)*$*.176,B*(W+.033),.0247,.0024,.025,.0086,4343367)}for(const B of[-1,1]){for(let Y=-2;Y<=2;Y++){const t0=(G+.031)*B,a0=Y*K*.182;t.box(t0,a0,.025,.031,.032,.016,h0);const p0=P===1?[3158838,2369320,3421749,3027247,2172201]:[15263708,10463145,13288885,15526876,11977669],H=P===1?"#f4f2dd":"#1d2430";s.hull([[.032,.0139,a0-.014,a0+.014,.19,t0],[.041,.0131,a0-.0136,a0+.0136,.19,t0],[.043,.0117,a0-.0123,a0+.0123,.17,t0]],(J,o0)=>J===0&&o0!==-1?6776934:p0[(Y+2+P)%5]),s.tube(t0,a0,.0431,.0063,8e-4,P===1?3949124:8554633,10),s.tube(t0,a0,.04348,.0055,31e-5,p0[(Y+3+P)%5],10),f.mark(String(Y+3),t0,a0,.04372,.0067,.0098,H,.52);const X=Y*$*.176;t.box(X,(W+.033)*B,.024,.031,.032,.016,h0);const Q=(W+.033)*B;s.hull([[.031,.0132,Q-.013,Q+.013,.25,X],[.041,.0128,Q-.0125,Q+.0125,.24,X],[.043,.011,Q-.011,Q+.011,.19,X]],(J,o0)=>J===0&&o0!==-1?7105893:p0[(2-Y+P)%5]),f.mark(String(Y+3),X,Q,.04375,.0085,.013,H,.52),s.box(X,Q+.009*B,.0438,.011,.0013,65e-5,R),Y===0&&s.box(X,Q-.009*B,.0438,.006,.001,65e-5,R)}for(const Y of[-1,1])c((G+.044)*B,(W+.006)*Y,.024,.0048);P!==1&&(z(B*(G+.014),-W-.033,.024,.014,Ze,B*.277),z(B*(G+.006),W+.027,.021,.009,b,B*.8),f.mark(B<0?"BRT":"CONT",B*(G-.006),-W-.011,.037,.043,.011),f.mark(B<0?"DAY":"AUTO",B*(G-.002),W+.046,.036,.04,.011))}})}const R=3422003;t.box(0,.46,-3.61,1.68,.168,2.64,h0),t.box(0,.613,-4.217,1.09,.09,.312,u),t.box(0,.704,-4.414,1.504,.342,.438,w0),t.box(0,.921,-4.412,1.423,.246,.323,se),t.fair([[-4.32,.221,.419,1.13],[-4.148,.212,.411,1.166],[-4.013,.208,.42,1.147],[-3.974,.189,.436,.877],[-3.912,.17,.438,.516]],2369835,.27,16,2),A(1,0,.75,-3.856,0,.246,.187),r(0,1.045,-3.917,[-.178,0,0],()=>{t.fair([[-.341,.212,-.108,.144],[-.236,.221,-.12,.147],[-.063,.219,-.132,.151],[.021,.218,-.138,.134],[.027,.208,-.135,.122]],2106146,.236,24);for(const P of[-1,1])t.box(.207*P,-.018,.026,.022,.249,.045,1382940),s.box(.204*P,-.022,.051,.009,.217,.008,6512466);t.hull([[-.29,.228,.118,.156,.109],[.019,.229,.115,.148,.137],[.067,.221,.111,.139,.175],[.078,.204,.116,.13,.233]],1052688),s.box(0,.123,.078,.384,.004,.003,6907744);for(const P of[.104,-.118]){s.box(0,P,.024,.381,.017,.01,5527890);for(let F=-5;F<=5;F++)t.box(.029*F,P,.032,.02,.009,.009,h0)}r(0,0,.035,[0,0,0],()=>{t.hull([[-.128,.196,-.091,.094,.098],[.004,.191,-.094,.092,.087]],u),s.box(0,0,.006,.369,.176,.012,12764343),t.box(0,0,.014,.354,.163,.012,se);for(let P=0;P<2;P++){const F=.026-P*.052;s.box(-.009,F,.021,.273,.0031,.005,9013633),s.box(.141,F,.025,.032,.003,.008,h)}for(let P=0;P<3;P++){const F=.052-.052*P;for(let O=0;O<4;O++){const $=-.107+O*.034;t.box($,F,.021,.036,.043,.014,h0),s.hull([[.024,.015,F-.017,F+.017,.13,$],[.031,.0145,F-.016,F+.016,.17,$],[.037,.0121,F-.013,F+.013,.2,$]],P===1?3225142:4474949),f.mark(["1","2","3","N","4","5","6","E","7","8","9","0"][O+P*4],$,F,.038,.013,.021)}t.box(.082,F,.028,.14,.043,.021,h0),s.box(.082,F,.0392,.128,.0368,.0031,1909539);const E=1-(237+48*P+42)/384,_=E+42/384;d.face([L(.021,F-.013,.041),L(.143,F-.013,.041),L(.143,F+.013,.041),L(.021,F+.013,.041)],16777215,[[1.004,E],[1.246,E],[1.246,_],[1.004,_]]);for(const O of[-1,1])s.box(.082,F+.015*O,.042,.126,.0041,.007,O>0?u:4737606,[O*.26,0,0]),s.box(.082+.063*O,F,.042,.003,.033,.006,w0,[0,O*.31,0]);s.box(.082,F+.019,.045,.133,.0016,.019,h0,[-.22,0,0]);for(const O of[-1,1])c(.082+.059*O,F-.018,.043,.0016);z(-.15,F,.024,.016,P?v:h,P*.93-.71),c(.158,F,.034,.005)}for(const P of[-1,1])for(const F of[-1,1])c(.178*P,.078*F,.013,.0055);s.tube(0,.096,.028,.007,.343,w0,10,[0,Math.PI/2,0]);for(const P of[-1,1]){s.hull([[.005,.016,-.088,.085,.28,.186*P],[.026,.014,-.079,.081,.25,.186*P]],9147278);for(const F of[-.069,0,.068])s.tube(.186*P,F,.028,.0092,.006,4737346,12),c(.186*P,F,.031,.0061)}})});for(const P of[-1,1]){A(P<0?0:2,.413*P,P<0?.863:.852,-3.997,-P*.426,.254,.247),r(.418*P,.835,-4.102,[-.236,-P*.414,0],()=>{t.hull([[-.23,.209,-.293,.234,.057],[.053,.221,-.29,.245,.084],[.081,.207,-.267,.237,.077]],7502711),s.box(0,-.179,.094,.413,.048,.024,P<0?10132367:8554115)});const F=[[.104,1.214,-4.141],[.225,1.201,-4.096],[.349,1.169,-4.03],[.527,1.126,-3.963],[.64,1.092,-3.915],[.704,1.003,-3.873],[.751,.906,-3.847],[.786,.724,-3.824]],E=[[0,1.195,-3.819],[.136,1.191,-3.82],[.193,1.183,-3.83],[.216,1.175,-3.846],[.238,1.169,-3.901],[.336,1.162,-3.916],[.45,1.133,-3.871],[.557,1.104,-3.831],[.608,1.076,-3.808],[.646,1.021,-3.77],[.707,.935,-3.714],[.725,.821,-3.696]],_=E.map(([H,X,Q])=>{const J=H<.212?.277:.261,o0=[[-J,.008],[-.09,.003],[-.035,0],[-.012,-.001],[0,-.007],[.006,-.016],[.005,-.026],[-.004,-.034],[-.015,-.036],[-.031,-.029],[-.104,-.02],[-J,-.031]];return(P>0?o0:o0.reverse()).map(([u0,P0])=>L(P*H,X+P0,Q+u0))});t.surface(_,1644826),t.hose(E.map(([H,X,Q])=>[P*H,X-.019,Q+.006]),.0041,3749426,8,52);const O=F.map(([H,X,Q])=>[P*H,X,Q]),$=F.map(([H,X,Q])=>{const J=[[0,0],[-.014,.012],[-.128,.02],[-.281,-.004],[-.406,-.063],[-.338,-.103],[-.162,-.066],[-.021,-.042],[.001,-.028]];return(P<0?J.reverse():J).map(([o0,u0])=>L(P*H,X+u0,Q+o0))});t.surface($,u),t.box(P*.48,.989,-4.263,.48,.189,.223,u,[0,-P*.3,-P*.12]),t.hose(O,.014,2369065,10,31),s.hose(O.map(([H,X,Q])=>[H,X-.014,Q+.001]),.0036,w0,6,24);const K=O.map(([H,X,Q])=>[H,X+.018,Q-.171]);t.hose(K,.012,h0,8,24);for(let H=0;H<6;H++){const[X,Q,J]=O[H];s.beam([X,Q+.019,J-.157],[X,Q+.02,J-.21],.019,w0,.021),c(X,Q-.009,J+.01,.004)}r(P*.326,1.102,-3.994,[-.151,-P*.324,-P*.18],()=>{t.box(0,0,-.021,.178,.085,.054,h0);for(let H=0;H<4;H++)for(let X=0;X<2;X++){const Q=(H-1.5)*.041,J=(X-.5)*.036;s.box(Q,J,.009,.039,.032,.009,w0),t.box(Q,J,.016,.035,.027,.008,H===1&&X===0?4795655:1580321);const o0=(P>0?["ANT","RCS","ALT","OIL","GEN","PWR","COM","LCK"]:["SYNC","BUS","LOX","AIR","CAB","FAN","RES","AUX"])[X*4+H];f.mark(o0,Q,J,.0208,.03,.013,H===1&&X===0?w:"#babdb7",H===1&&X===0?1.24:.155)}}),r(.658*P,.797,-3.794,[-.302,-P*.68,0],()=>{t.hull([[-.081,.099,-.192,.169,.21],[.036,.095,-.189,.156,.26]],se),s.box(0,0,.038,.172,.301,.012,P<0?6842722:10596532);for(let H=0;H<2;H++){const X=.069-H*.146,Q=P>0?-.017:0,J=P>0?.046:.06;P<0?t.box(0,X,.044,.15,.135,.016,h0):s.box(Q,X+.06,.045,.091,.016,.003,se),k(Q,X,.059,J,H+(P>0?2:0));for(let o0 of[-1,1])for(let u0 of[-1,1])c(Q+J*o0,X+u0*J*.92,P<0?.052:.045,.0044);if(P>0){f.mark(H?"D.C.":"HYD",Q,X+.06,.047,.037,.013),z(.057,X+.021,.047,.015,H?v:y1,H?.74:-.37),s.tube(.057,X-.022,.049,.013,.009,w0,14),s.tube(.057,X-.022,.057,.009,.013,H?6362115:12567227,16);for(const o0 of[-1,1])c(.07*o0,X-.061,.047,.004)}}}),P<0&&r(-.57,1.102,-3.987,[-.198,.438,.18],()=>{t.hull([[-.077,.089,-.055,.058,.21],[.002,.083,-.05,.045,.24]],se),s.box(0,0,.003,.154,.085,.005,5857637),s.box(.027,0,.008,.083,.078,.007,h0),s.barrel(-.038,0,[[.003,.035],[.015,.036],[.019,.033],[.018,.026]],h,24),t.tube(-.038,0,.015,.026,.004,h0,24),s.barrel(-.038,0,[[.017,.023],[.021,.023],[.026,.018],[.028,.009]],13932054,20,!0),s.tube(-.04,.002,.028,.008,.002,16768880,16),z(.026,.004,.011,.021,y1,.65),f.mark("MAP",.028,-.027,.013,.029,.012);for(const H of[-1,1])for(const X of[-1,1])c(.071*H,.035*X,.008,.0036)});const G=[[.805,.818,-3.563],[.802,.992,-3.649],[.772,1.09,-3.757],[.719,1.126,-3.92],[.584,1.117,-4.122]];for(let H=0;H<4;H++)t.hose(G.map(([X,Q,J])=>[P*(X+.014*H),Q+.009*H,J-.018*H]),.0081,H===1?w0:h0,7,16);r(.727*P,1.005,-3.812,[.084,-P*.626,.022*P],()=>{t.box(0,0,-.036,.088,.185,.052,se),s.hose([[-.027,-.069,-.02],[-.029,-.068,.026],[-.023,.039,.042],[0,.072,.033],[.025,.059,-.02]],.012,H=>P>0?H<8||H>30?v:u:H>=9&&H<=27&&H%4<2?h0:m,16,38);for(const H of[-1,1])s.tube(H*.026,H*.066,-.013,.019,.017,w0,16);f.mark(P>0?"SEAL":"PULL",0,-.05,-.008,.044,.014,w)}),t.box(.912*P,.867,-3.16,.19,.358,2.107,se),s.box(.908*P,1.014,-3.24,.064,.053,1.61,w0),t.box(.688*P,.765,-3.087,.342,.235,1.211,w0),t.box(.665*P,.888,-3.12,.277,.019,1.167,h0);const W=P<0?["AIR","CAB","AUX","RCS","SYNC","RES","BUS","FAN","NAV  1","PWR"]:["COM","PWR","ANT","LCK","GEN","AIR","LOX","ALT","OIL","FAN"];for(let H=0;H<10;H++){const X=-3.641+H*.116-(H<2?.011:0);H>=2&&H<=(P<0?4:6)||(r(P*.677,.903,X,[-Math.PI/2,0,0],()=>{t.box(0,0,-.011,.259,.11,.022,H%4?se:u);for(const Q of[-1,1])c(Q*.115,.035,.001,.004);if(f.mark(W[H],0,.039,.001,.067,.016,"#babdb7",.49),s.box(0,.026,.001,.211,.0016,.0012,Ze),(H+P+2)%4===0){z(-.058,-.009,.003,.027,Ze,H*.75),z(.064,-.009,.003,.022,h,-H*.34);for(let Q=0;Q<8;Q++){const J=Q*.571-.276;s.box(-.058+.036*Math.cos(J),-.009+.036*Math.sin(J),.001,.007,.0016,.0018,y1,[0,0,J])}return}for(let Q=0;Q<3;Q++){const J=(Q-1)*.078,o0=-.012;s.tube(J,o0,.004,.021,.008,v,6),s.barrel(J,o0,[[.008,.016],[.014,.014],[.017,.009]],b,12,!0);const u0=(Q*7+H*3+P)%5<2?.33:-.31;s.at(J,o0,.016,[u0,0,.028*P],()=>{s.barrel(0,0,[[0,.005],[.023,.004],[.031,.006],[.042,.007],[.044,.005]],Q===0&&H%3===0?wo:h,10,!0)}),(H+Q)%4===0&&l.tube(J,-.041,.002,.004,.004,H%3?Kn:fs,8)}if(H===3||H===7)for(const Q of[-1,1])s.hose([[.027*Q,-.043,0],[.027*Q,-.038,.047],[.027*Q,-.011,.063],[.027*Q,.018,.044],[.027*Q,.022,0]],.003,wo,6,10)}),s.box(.892*P,1.043,X,.036,.015,.078,H%4===0?wo:e3(H)))}const B=(H,X,Q)=>Array.from({length:18},(J,o0)=>{const u0=o0*Math.PI/34;return[P*H*Math.cos(u0),1.088+X*Math.sin(u0),Q-.126*Math.sin(u0)]});t.hose(B(.841,.928,-3.813),.059,u,12,30),s.hose(B(.82,.9,-3.761),.036,w0,10,28),t.hose(B(.784,.861,-3.797),.016,h0,8,29),s.hose(B(.766,.845,-3.796),.005,w0,8,34),t.hose(B(.845,.932,-3.743),.015,h0,8,31);for(const[H,X,Q]of B(.819,.901,-3.725))c(H,X,Q,.0063);const Y=B(.846,.912,-3.864);t.hose(Y,.022,se,10,31),s.hose(B(.833,.894,-3.862),.005,w0,8,32),t.hose([[P*.668,1.646,-3.882],[P*.623,1.732,-3.774],[P*.52,1.855,-3.39],[P*.406,1.938,-2.83],[P*.336,1.914,-2.285]],.022,h0),s.hose([[P*.828,1.14,-3.811],[P*.856,1.182,-3.41],[P*.886,1.166,-2.971],[P*.834,1.12,-2.329]],.015,h);const t0=P*.575,a0=1.598,p0=-3.834;s.hose([[P*.667,1.662,-3.82],[P*.661,1.675,-3.868],[P*.606,1.628,-3.891],[t0,a0,p0-.017]],.009,9210494,10,18),r(t0,a0,p0,[.229,-P*(P>0?.317:.291),-P*.741],()=>{s.hull([[-.043,.038,-.021,.024,.32],[-.026,.078,-.036,.035,.34],[-.007,.091,-.044,.045,.28],[.002,.09,-.044,.044,.32]],5790036),t.hull([[.001,.089,-.043,.043,.33],[.007,.087,-.041,.041,.33]],h0);const H=.082,X=.036,Q=.011,J=[[-H+Q,-X],[H-Q,-X],[H,-X+Q],[H,X-Q],[H-Q,X],[-H+Q,X],[-H,X-Q],[-H,-X+Q]];d.face(J.map(([o0,u0])=>L(o0,u0,.0073)),16777215,J.map(([o0,u0])=>[2.5+.5*o0/H,.5+.5*u0/X]));for(let o0=0;o0<8;o0++){const u0=J[o0],P0=J[(o0+1)%8];s.beam([...u0,.0077],[...P0,.0077],.0019,o0===0?9670008:7829619,.002)}for(const o0 of[-1,1])c(o0*.081,.035,.004,.0034),s.tube(o0*.091,0,-.009,.008,.009,w0,12,[0,Math.PI/2,0])}),r(P*.665,1.672,-3.858,[-.16,-P*.24,P*.69],()=>{s.hull([[-.051,.046,-.068,.108,.312],[.031,.04,-.056,.072,.22]],v),t.box(0,.017,.032,.044,.087,.013,u);for(const H of[-.027,.047])c(0,H,.041,.009)});for(let H=0;H<2;H++){const X=B(.836+.008*H,.916+.012*H,-3.719);if(t.hose(X,.0064,H?h0:3746851,7,38),H===1)for(let Q=1;Q<17;Q+=3){const[J,o0,u0]=X[Q];s.box(J,o0,u0+.005,.023,.012,.014,Q===4?v:w0,[0,0,P*Q*Math.PI/34])}}r(P*.804,1.242,-3.734,[-.141,-.139*P,.213*P],()=>{s.box(0,0,0,.046,.124,.012,v),t.box(0,-.002,.008,.04,.095,.007,h0),c(0,.053,.009,.0039),c(0,-.056,.009,.0039);for(let H=0;H<11;H++){const X=.002+H%3*.0011;s.box(0,-.033+H*.005,.012,X*(H%4+3.76),.0017,9e-4,H===7?m:h)}f.mark(P<0?"SEAL":"LCK",0,.033,.012,.034,.012,"#babdb7",.31)});for(let H=0;H<11;H++)c(.78*P,1.012,-3.7+H*.123)}const S=Pt(2048,128,(P,F,E)=>{P.fillStyle="#191b1a",P.fillRect(0,0,F,E),P.textAlign="center",["TRIM","RCS","SYNC","DOCK","COM 1","COM 2","PWR","AUX","NAV","CAB","OXY","BAT","GEN","BUS","FAN","AIR"].forEach((_,O)=>{P.fillStyle=O===3?"#ffad4e":"#bfc8af",P.font="bold 34px Menlo",P.fillText(_,64+128*O,49),P.fillRect(128*O+14,63,100,4),P.font="bold 26px Menlo",P.fillText(O%3===0?"AUTO":"ON",64+128*O,103)})}),y=new e0;for(const P of[-1,1]){Ue(t,s,l,y)(.413*P,.547,-3.901,[-.491,-P*.415,0],()=>{t.box(0,0,-.046,.436,.271,.108,se),s.box(0,0,.013,.419,.241,.011,P<0?3423033:5724501),y.face([L(-.196,.03,.023),L(.196,.03,.023),L(.196,.097,.023),L(-.196,.097,.023)],16777215,[[P<0?0:.5,0],[P<0?.5:1,0],[P<0?.5:1,1],[P<0?0:.5,1]]);for(let E=0;E<8;E++){const _=(E-3.5)*.048;s.tube(_,-.028,.026,.024,.022,h0,10),s.tube(_,-.028,.04,.017,.019,Ze,10),s.tube(_,-.014,.068,.009,.06,y1,10,[-.61,0,0]),l.box(_,-.087,.024,.039,.008,.009,E%4?Kn:fs),(E===3||E===4)&&s.box(_+P*.024,-.03,.062,.008,.078,.083,wo)}for(let E of[-1,1])for(let _ of[-1,1])c(.201*E,.105*_,.021)}),r(.753*P,1.057,-3.722,[-.19,-P*.681,-P*.056],()=>{s.hull([[-.072,.072,-.139,.146,.32],[-.024,.068,-.129,.119,.26]],w0),t.box(0,0,-.019,.106,.163,.013,h0),s.barrel(0,.036,[[-.017,.049],[.011,.047],[.023,.039]],h,32,!0),t.tube(0,.036,.023,.029,.012,h0,24),s.barrel(0,.036,[[.029,.022],[.032,.021],[.033,.017]],v,24,!0),s.lathe(0,.036,[[.032,.018],[.04,.018],[.043,.015]],Ze,6),t.tube(0,.036,.043,.008,.001,h0,6);for(let E=0;E<3;E++){const _=E*2.094+P*.44;c(.035*Math.cos(_),.036+.035*Math.sin(_),.023,.0034)}for(const E of[-1,1])c(.054*E,-.091,-.015,.007);P<0?(s.hose([[0,.033,.033],[-.01,-.013,.063],[-.008,-.193,.083],[0,-.213,.078]],.015,E=>E>=10&&E<34&&E%5<2?h0:m,18,44),s.box(0,-.179,.101,.069,.043,.018,wo),f.mark("OPEN",0,-.179,.112,.052,.02)):(s.tube(0,-.041,.016,.024,.06,w0,10),s.box(.012,-.065,.048,.033,.08,.029,Ze,[.08,.1,.31]),f.mark("OXY",0,-.1,-.01,.052,.019,w))});const F=[[P*.729,.917,-3.856],[P*.81,1.003,-3.706],[P*.834,1.087,-3.594],[P*.843,1.052,-3.481],[P*.835,.876,-3.332]];t.hose(F,.022,h0,8,27),s.hose(F.map(([E,_,O])=>[E+.025*P,_,O-.018]),.008,P<0?v:10586468);for(let E=0;E<6;E++){let _=E*.108;s.box(.854*P,1.011,-3.697+_,.054,.037,.034,E%4===1?wo:w0)}}y.mesh(o,new Bs({map:S}),!1),t.tube(0,.54,co.z,.11,.122,h0,24,[Math.PI/2,0,0]);for(let P=0;P<5;P++)t.tube(0,.576+P*.011,co.z,.105-P*.013,.009,w0,19,[Math.PI/2,0,0]);const x=Ic(o,e);t.tube(0,co.y-.006,co.z,.031,.078,w0,18,[Math.PI/2,0,0]);const g=Hc(o,x,t,s,e);t.hull([[-4.621,.139,1.101,1.212],[-4.337,.189,1.092,1.205],[-4.094,.174,1.112,1.182]],se);for(const P of[-1,1]){const F=[[P*.171,1.147,-4.123],[P*.187,1.217,-4.181],[P*.195,1.329,-4.211],[P*.201,1.538,-4.274],[P*.194,1.57,-4.281]];s.hose(F,.008,5658186,10,24);const E=F.map(([_,O,$],K)=>{const G=[.025,.031,.024,.015,.007][K],W=[[-G,-.01],[G,-.01],[G,.018],[.58*G,.026],[-.47*G,.024],[-G,.011],[-G,-.01]];return(P===1?W.reverse():W).map(([B,Y])=>L(_+P*(B+.01),O,$+Y))});t.surface(E,2368803),s.box(.209*P,1.31,-4.183,.027,.178,.036,4475216,[-.237,0,-.045*P]);for(const _ of[1.256,1.347,1.411,1.531])c(.21*P,_,-4.15-.25*(_-1.25),.0063);t.hose(F.map(([_,O,$])=>[_+P*.01,O,$-.008]),.012,h0,8,16),t.beam([.186*P,1.179,-4.167],[.204*P,1.4,-4.218],.026,se,.056),s.beam([.133*P,1.186,-4.088],[.183*P,1.286,-4.199],.013,Ze,.014,8);for(let _=0;_<3;_++)c(P*(.184+_*.004),1.21+_*.061,-4.142-_*.019,.0051);s.box(.171*P,1.19,-4.135,.066,.041,.049,11909293,[-.08,0,-P*.129]),s.beam([.037*P,1.178,-4.075],[P*.169,1.187,-4.113],.023,12040366,.009);for(let _=0;_<3;_++)c(P*(.058+_*.033),1.181+.002*_,-4.075-.009*_,.0043);c(P*.161,1.193,-4.11,.0081)}r(0,1.195,-4.273,[Math.PI/2,0,0],()=>{s.barrel(0,0,[[-.027,.118],[-.015,.133],[.025,.14]],w0,36),t.tube(0,0,-.016,.115,.017,3425846,32),t.tube(0,0,-.023,.097,.006,5587228,32),s.barrel(0,0,[[-.025,.086],[-.035,.081],[-.036,.078]],10059842,48),t.barrel(0,0,[[-.054,.121],[-.048,.132],[-.018,.132]],u,42),s.barrel(0,0,[[-.022,.094],[-.049,.109],[-.054,.121]],h0,42);for(let P=0;P<5;P++){let F=.103+P*.005;t.barrel(0,0,[[-.024-.005*P,F],[-.026-.005*P,F-.002]],h0,40)}}),Xc(o,i.tex,e.probe,e.noise),f.finish(o),t.box(0,1.991,-3.785,.433,.107,.222,se),s.box(0,1.961,-3.667,.391,.073,.058,w0);for(let P=0;P<8;P++){const F=(P-3.5)*.044;t.box(F,1.966,-3.63,.037,.043,.027,h0),l.box(F,1.952,-3.621,.018,.016,.018,P%3?Yc:fs)}t.fair([[-2.356,.722,.437,1.208],[-2.317,.831,.399,1.288],[-2.128,.822,.391,1.272],[-2.014,.701,.443,1.184]],h0,.55,30),t.fair([[-2.681,.278,.596,1.299],[-2.643,.316,.569,1.421],[-2.474,.294,.608,1.415],[-2.374,.232,.698,1.299]],se,.49,24),t.fair([[-2.824,.108,1.395,1.629],[-2.791,.176,1.332,1.664],[-2.723,.208,1.256,1.692],[-2.655,.211,1.244,1.68],[-2.631,.18,1.277,1.648]],3685173,.518,32,3),t.fair([[-2.692,.216,1.25,1.68],[-2.661,.226,1.238,1.709],[-2.548,.212,1.199,1.704],[-2.494,.186,1.148,1.657]],2434857,.56),t.fair([[-2.481,.293,.919,1.55],[-2.432,.32,.83,1.603],[-2.305,.269,.931,1.579],[-2.267,.228,1.079,1.523]],u,.457);for(let P=-2;P<=2;P++){const F=-2.425+P*.042;s.box(0,1.603,F,.357,.015,.024,P%2?h0:6907479)}for(const P of[-1,1]){const F=(_,O,$)=>[_*P,O,$];s.box(P*.206,1.079,-2.697,.103,.736,.049,6182211,[0,0,-.114*P]),s.box(P*.222,1.186,-2.723,.118,.078,.037,Ze),s.hose([F(.184,1.312,-2.748),F(.188,1.576,-2.748),F(.151,1.659,-2.751),F(.076,1.683,-2.751),F(0,1.689,-2.751)],.005,9012336,6,20),t.fair([[-2.761,.022,1.31,1.465,0,.248*P],[-2.682,.051,1.278,1.527,0,.236*P],[-2.573,.061,1.039,1.624,0,.225*P],[-2.423,.022,.882,1.553,0,.259*P]],4606277,.645,16);for(let[_,O]of[[1.406,-2.661],[1.518,-2.584],[1.344,-2.553]])s.tube(.282*P,_,O,.023,.023,h0,12,[0,Math.PI/2,0]),s.tube(.296*P,_,O,.013,.012,11116422,6,[0,Math.PI/2,0]);for(let _=0;_<4;_++){const O=.296+_*.033,$=[F(.159+_*.026,1.52,-2.601),F(O,1.61-.027*_,-2.536),F(O+.059,1.473,-2.404),F(.41+.038*_,1.374,-2.272),F(.43+.048*_,1.281,-2.193),F(.46+.048*_,1.156,-1.847)];s.hose($,.014,[7827555,4080449,2500392,9725761][_],8,23),s.beam($[2],F(O+.07,1.446,-2.38),.039,w0,.039,9)}const E=P*.292;t.fair([[-2.292,.154,1.068,1.41,0,E],[-2.17,.161,1.073,1.451,0,E],[-1.987,.148,1.078,1.418,0,E],[-1.84,.129,1.025,1.323,0,E]],3685181,.398,18);for(let _=0;_<9;_++)s.box(E,1.442-_*.004,-2.192+.026*_,.221,.016,.012,_%4===0?w0:h0,[.14,0,0]);for(let _=0;_<5;_++){const O=P*(.339+_*.073);s.tube(O,1.148,-2.371,.032,.075,_===2?Ze:se,12),s.tube(O,1.148,-2.416,.023,.017,_===2?wo:w0,9)}s.hose([F(.68,.978,-2.307),F(.691,1.203,-2.274),F(.57,1.264,-2.065),F(.49,1.186,-1.721)],.031,w0,9,16)}const M=[t.mesh(o,e.deck),s.mesh(o,e.trim)],T=M.map(({geometry:P})=>{const F=P.index.array,E=P.attributes.position,_=[],O=[];for(let $=0;$<F.length;$+=3)(Math.max(E.getY(F[$]),E.getY(F[$+1]),E.getY(F[$+2]))>.867?_:O).push(F[$],F[$+1],F[$+2]);return F.set(_),F.set(O,_.length),_.length});l.mesh(o,e.lights,!1);const C=Qc(i.tex,e);d.mesh(o,C,!1);const D=o.children.filter(P=>!M.includes(P)),q=Wc(o,e),U=new Ua,V=new E0;function j(P){if(!p.visible)return;V.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse).multiply(o.matrixWorld),U.setFromProjectionMatrix(V,P.coordinateSystem,P.reversedDepth);let F=1/0,E=0;for(const _ of p.userData.slices)U.intersectsBox(_.bounds)&&(F=Math.min(F,_.start),E=_.end);E===0?p.visible=!1:p.geometry.setDrawRange(F,E-F)}let I=-1;function N(P,F,E,_,O=!1){x.rotation.set(Wr(F.spin),0,Kr(F.spin));const $=P>.43||O;for(let K=0;K<M.length;K++)M[K].geometry.setDrawRange(0,$?1/0:T[K]);for(const K of D)K.visible=$;$&&p.geometry.setDrawRange(0,1/0),q.animate(F,E,P),$&&g(),$&&E-I>1/30&&(i.update(F,E,_),I=E)}return{home:o,show:N,panel:C,breakers:p,trimParts:M,selectRacks:j,helmet:q.helmet}}function e3(a){return a%3===0?8487815:3751231}function t3(a,e,o){const{place:t}=a,s=6580592,l=11645353;e.tube(79,-57,21,11.14,16.7,s,24,[0,1.571,0]);for(const d of[-1,1])e.beam([61,-57+d*26,-2],[85,-57+d*5,21],2.36,l),e.beam([59,-57+d*26,42],[85,-57+d*5,21],1.71,s);t(85,-57,21,[.034,1.386,.183],()=>Qr(a,e,o))}function Qr(a,e,o){const{place:t,film:s,cells:l}=a,d=15000280,p=11645353,f=2304048,r=6580592,i=13736786,n=i0(9643);function c(h){const b=h*32.6;e.beam([0,h*7.6,68],[0,b,68],.634,p,.634,8);for(const w of[-1,1])e.beam([w*3.6,h*8,66.7],[.43*w,b,68.3],.36,r),e.beam([w*1.7,h*9,67],[0,h*12.7,68],.27,i);e.tube(0,h*13.5,68,1.31,2.7,r,12,[1.571,0,0]);const m=o?-1.126:h<0?.104:-.036,v=o?0:h<0?-.173:.417;t(0,b,68,[v,m+h*.084,h*.129],()=>{const z=(k,A,R)=>L(A*Math.cos(k),A*Math.sin(k),R);for(let k=0;k<14;k++){const A=k*Z/14,R=(k+1)*Z/14,S=z(A,16.14,-.076);e.beam([0,0,.123],S.toArray(),.183,k%2?p:f,.239);for(let y=0;y<2;y++){const x=A+(R-A)*y/2+.002,g=x+(R-A)*.5-.004,M=y===0?-.073:.338,T=y===0?.338:-.073;for(let C=0;C<4;C++){const D=1.92+C*3.473,q=D+3.405,U=[z(x,D,M),z(x,q,M),z(g,q,T),z(g,D,T)],V=[[0,D/17.2],[0,q/17.2],[q/78,q/17.2],[D/78,D/17.2]];l.coat(()=>l.face(U,s0(y?10507024:6893833,n(.75,1.21)),V)),l.face(U.reverse(),s0(3421512,n(.575,1.19)),V.reverse())}}e.beam(S.toArray(),z(R,16.14,-.076).toArray(),.125,i)}e.tube(0,0,.18,2.021,.84,f,20),s.tube(0,0,.74,1.71,.375,p,16),e.tube(0,0,1,1.037,.34,r,12)})}e.barrel(0,0,[[-4,8.9],[1,9.64],[1.8,7.52],[5,7.48],[5.57,9.16],[6,9.16],[8,7.36]],r,28,!0);for(let h=0;h<12;h++)t(0,0,0,[0,0,h*Z/12],()=>{e.box(0,8.24,3.51,1.76,1.47,4.76,h%3?f:i)});e.tube(0,0,33.8,10.94,43.68,f,32),s.barrel(0,0,[[7,7.62],[9.34,10.4],[12.18,11.55],[12.75,11.73],[13.2,11.3]],p,36,!0);for(let h=0;h<6;h++){const u=12.93+h*7.051;s.coat(()=>{s.barrel(0,0,[[u,11.19],[u+.29,11.959],[u+1.43,12.11],[u+5.35,12.17],[u+6.29,12.01],[u+6.69,11.21]],(b,m)=>s0(b===0||b===4?r:m===12&&h<2?10504752:d,.946+.046*Math.cos(m*.74+h)),48)}),e.barrel(0,0,[[u+.52,12.09],[u+.667,12.09]],r,32)}for(let h=0;h<4;h++)t(0,0,0,[0,0,Z*h/4-.47],()=>{e.box(0,12.034,34,1.13,.62,42.5,r);for(const u of[-.43,.43]){e.tube(u,12.49,34,.166,41.9,p,7);for(let b=0;b<6;b++)e.box(u,12.531,16+b*7.05,.48,.33,.561,f)}s.box(0,12.77,38,1.58,.59,4.92,h%2?i:p),e.box(0,13.03,37.25,1.4,.31,.982,f)});s.barrel(0,0,[[54.9,11.56],[55.65,11.78],[58,10.47],[59.8,8.81],[60.11,7.26]],p,36,!0),e.tube(0,0,64.9,7.87,11.7,f,24);for(let h=0;h<12;h++)t(0,0,0,[0,0,h*Z/12+.09],()=>{const u=n(63,66.8);s.box(0,8.13,u,3.71,n(1.13,2.86),n(4.9,8.27),h%4?5915438:r,[.045,.038,.078]),e.box(0,9.5,u,2.49,.46,3.1,f,[.045,.038,.078]);for(const b of[-1,1])e.hose([[b*1.84,8.1,58.6],[b*.63,10.1,60.9],[b*1.8,10.66,u],[b*1.72,10.1,68.3],[b*.88,9.3,70.2]],b>0?.23:.165,b<0?p:f,5,8);e.beam([-1.81,9.08,57.8],[1.8,9.71,70.1],.287,p),h%3===0&&(e.box(0,9.64,65,2.43,2.44,4.28,r),e.tube(0,11,65,.831,1.65,f,10,[1.571,0,0]),o?.tube(0,11.92,65,.713,.28,s0(h%2?15161379:13956863,3.36),10,[1.571,0,0])),e.hose([[1.53,9.3,54.4],[.65,11.69,57.5],[1.92,11,61.24],[1.61,10.7,67.45],[.76,8.74,72]],.246,h%3?f:p,5,8)});e.barrel(0,0,[[68.9,7.04],[70.39,9.5],[71.61,9.5],[72,8.31],[72.46,6.21]],r,24,!0),s.tube(0,0,72.82,5.91,.82,i,24),e.tube(0,0,73.29,4.52,.21,f,24);for(let h=0;h<6;h++)t(0,0,0,[0,0,h*Z/6],()=>{e.barrel(0,3.5,[[73,1.31],[73.85,.91],[75.124,1.18],[76.1,1.46],[76.08,1.29],[74.1,.72]],r,14)});for(const h of[-1,1])c(h)}const o3=L(423,1576,1681),a3=new k0().setFromEuler(new Os(-.47,-.724,.124,"YXZ"));function s3(a,e){const o=new C0;o.position.copy(o3),o.quaternion.copy(a3),a.add(o);const t=new e0(3.7,3245),s=new e0(6.9,875),l=new e0(2.5),d=new e0(1.92,9299),p=new e0(1.26,838),f=Ue(t,s,l,d,p),r=i0(84521),i=14013385,n=10065808,c=7961986,h=3355194,u=11824163,b=1118745,m=[-1,1],v=Z*.25;for(const y of m)for(const x of m)t.box(0,y*1.55,x*1.53,126,.19,.17,n);for(let y=0;y<36;y++){const x=(y-17.5)*3.5;for(const M of m){const T=(y%2*2-1)*1.54;t.beam([x-1.75,T,1.53*M],[x+1.75,-T,1.53*M],.122,i),t.beam([x-1.75,1.55*M,T],[x+1.75,1.55*M,-T],.131,c),t.box(x-1.75,0,1.53*M,.17,3.23,.16,i),y%3===0&&t.box(x-1.69,M*1.55,0,.32,.23,3.44,i)}if(y<2||y>33)continue;const g=y%2?1:-1;s.box(x,.24*g,0,3.37,1.24,1.74,h),r()<.69&&(d.box(x-.19,.71*g,1.06,2.94,1.47,.96,r()>.25?i:c),t.box(x-.08,.56*g,1.573,1.04,.88,.17,n),t.box(x+.79,.56*g,1.65,.79,.66,.23,h)),t.hose([[x-1.68,1.63,.97],[x-1.13,2.17,1.4],[x+1.22,1.92,1.55],[x+1.71,1.63,1]],.082,y%6?i:u)}for(const y of m){for(const[x,g]of[42.5,59].entries())f(g*y,0,0,[.737,x?.4:1.468,y*.004],()=>{t.tube(0,0,0,1.54,5.9,h,16,[0,v,0]);for(const M of m){t.tube(0,M*2.45,0,1.18,1.83,i,20,[v,0,0]),t.tube(0,M*3.18,0,.86,.77,u,20,[v,0,0]),t.box(0,M*17.95,0,.162,28.9,.2,c);const T=x?y:-y;t.box(0,M*3.79,T*.56,1.84,.71,.54,h),d.box(-.393,M*3.78,T*.822,.93,.67,.18,n);for(const C of m)t.hose([[C*.29,M*1.74,T*.79],[C*.66,M*2.61,T*1.49],[C*.68,M*3.37,T*1.22],[C*.56,M*3.74,T*.724]],.083,C===y?u:b,6,10),t.box(C*.15,M*18.044,T*.114,.061,28.58,.054,C===y?u:c);for(let C=0;C<28;C++){const D=M*(4.04+C),q=C%2?1:-1;t.beam([.192*q,D,T*.069],[-.192*q,D+M,T*.069],.046,C%5?c:u,.049),C%4===0&&t.box(0,D,T*.106,.481,.102,.082,C%12?n:h)}for(const C of m)t.beam([.223*C,M*4,-.17],[.223*C,M*32.28,-.17],.058,i),t.beam([.223*C,M*4,-.17],[6.89*C,M*32.28,-.17],.018,h);t.box(0,M*32.43,0,13.7,.22,.32,i);for(const C of m){const D=C*3.72;s.box(D,M*3.947,0,6.52,.76,.72,s0(c,r(.78,1.17))),t.box(D+3.12*C,M*18.36,0,.062,28.1,.09,u),t.box(D+3.214*C,M*18.34,0,.048,28.11,.051,n);for(let q=0;q<14;q++){const U=(5.415+q*1.998)*M,V=Math.sin(q*.73)*.074+.023*(q%2);l.box(D,U,V,6.09,1.944,.032,s0(x?3483952:3683140,r(.7,1.19)),[Math.cos(q*.73)*.026,0,0]),t.box(D,U-.97*M,V,6.18,.046,.059,q%7?7555108:u),t.box(D+3.134*C,U-.81*M,V*.5,.244,.17,.116,q%4===0?n:u),t.box(D-3.031*C,U-.76*M,V,.117,.405,.061,q%3===0?c:u)}}}});for(let x=-1;x<=1;x++){const g=y*(22.4+5.14*x);t.tube(g,1.497,.34,.684,4.62,n,12,[0,v,0]);for(const M of m)t.tube(g+M*1.87,1.497,.34,.777,.394,c,12,[0,v,0]),t.hose([[g+1.91*M,.83,.34],[g+1.91*M,1.03,1.31],[g+1.81*M,2.88,1.47],[g+1.89*M,3.52,1.17]],.075,i);f(g,1.53,.37,[3.784+x*.014+y*.046,.21*y+.064*x,.049*y],()=>{t.box(0,-11.45,0,.16,22.73,.12,h);for(let M=0;M<7;M++){const T=-1.978-M*3.113,C=.042*Math.sin(M*1.41+y*.47)+.057*(M%2),D=(M%2?.03:-.037)+.0019*x;p.coat(()=>p.box(0,T,C,4.89,2.995,.077,s0(M%2?16185074:15922422,r(.987,1.024)),[D,0,0]));for(const q of m){t.box(q*2.384,T,C,.076,3.045,.14,i),t.box(q*2.23,T+1.535,C,.21,.13,.179,h),t.box(q*1.62,T+1.524,C,.38,.14,.129,c);for(let U=0;U<3;U++)t.box((.235+U*.934)*q,T,C-.074,.038,2.899,.06,n,[D,0,0])}t.box(0,T-1.4975,C,4.84,.061,.132,h)}})}for(let x=0;x<5;x++)t.tube(y*(33.4+x*.56),0,0,2.29-.39*(x%2),.47,x%2?h:n,18,[0,v,0]);for(let x=0;x<11;x++){const g=x*Z/11,M=2.12*Math.sin(g),T=2.12*Math.cos(g);d.box(y*34.54,M,T,1.79,.687,.493,x%4?c:i,[g,0,0]),t.hose([[y*32.63,M*.61,T*.61],[y*33.17,M,T],[y*35.83,M,T],[y*36.39,M*.71,T*.74]],.072,x%4?i:u,5,7)}}function w(y,x,g=!1){const M=y*.5,T=x;s.barrel(0,0,[[-M,x*.67],[-M+.4,x*.86],[-M+1,x],[M-1,x],[M-.41,x*.86],[M,x*.67]],g?n:i,28,!0);const C=Math.max(1,Math.round((y-2)/1.42));Ms(p,T+.047,-M+1,M-1,g?12827313:12304323,C);for(const D of m){for(const[q,U,V,j]of[[.02,.67,.42,h],[.23,.76,.14,n],[.88,1.03,.217,c],[1.2,1.087,.086,i]])t.tube(0,0,(M-q)*D,U*x,V,j,24);t.tube(0,0,(M+.19)*D,.579*x,.221,n,24),t.tube(0,0,(M+.32)*D,.468*x,.086,b,24),t.tube(0,0,(M+.357)*D,.391*x,.11,c,24)}for(let D=0;D<12;D++){const q=D*Z/12;f(0,0,0,[0,0,q],()=>{const U=x+.118;t.box(0,U,0,D%4===0?.228:.061,.088,y-1.8,D%3?c:i);for(let V=0;V<3;V++){const j=r(-.65,.65)*(M-1);if(D%2===0){const I=r(.24,.59);s.box(.16,U+.12,j,.47,I,.72,V===0?n:i),t.box(.16,U+.11+I*.51,j,.264,.042,.4,V%2?u:h)}else t.hose([[-.27,U,j-.51],[-.27,U+.17,j-.43],[-.27,U+.17,j+.43],[-.27,U,j+.51]],.036,r()<.07?u:i,5,5)}})}}f(0,-1,4,[-v,0,0],()=>w(13,2.48)),f(0,12.36,4,[-v,0,0],()=>w(12.7,2.13,!0)),f(0,-14,4,[v,0,0],()=>w(11.865,2.15,!0)),f(0,-6.3,8.1,[0,0,0],()=>w(6.64,1.89)),f(-8.4,-6,4,[0,v,0],()=>w(12.4,2.09)),f(7.52,-6,4,[0,v,0],()=>w(10.88,1.99,!0)),f(0,8.1,-2.1,[0,0,0],()=>w(8.85,1.81));for(const y of m){for(let x=0;x<7;x++){const g=y*(2.2+x*1.89);d.box(g,1.99,.16,1.81,r(1.1,1.82),2.11,x===6?u:n),s.box(g-.41,3.08,.6,.688,.54,.862,h),t.beam([g,1.65,1.33],[g+.62,3.16,1.34],.123,i)}f(0,22.26,3.86,[0,0,.1],()=>{t.box(y*7.32,0,0,.12,3.81,.12,n);for(let x=0;x<5;x++)l.box((x*2.13+2.1)*y,0,0,2.071,3.76,.09,3687256)})}for(let y=0;y<27;y++){const x=-18+y*1.38,g=r(1.8,2.39),M=(y%2===0?1:-1)*g,T=r(.47,1.36);d.box(M,x,3.1,r(.71,1.17),T,r(1.18,2.41),y%7===0?u:n),s.box(M,x,1.89,.89,T*.82,.61,y%4===0?h:i),t.hose([[M-.2,x-.8,1.71],[M-.64,x,1.33],[M-.78,x+.96,1.48],[M-.38,x+1.37,1.89]],.045,y%4===0?u:c),y%3===0&&t.tube(M+.31,x,1.54,.372,.66,h,12)}for(const y of[-36,-22,-4,6,18,31]){s.box(y,.81,-2.2,2.32,2.47,1.244,i);for(let x=0;x<5;x++)t.tube(y-.92+x*.45,.82,-2.96,.18,.53,x%3===0?n:h,9);t.tube(y,1.96,-2.43,.45,1.24,h,14,[v,0,0]),t.tube(y,3.74,-2.43,.048,3.57,b,8,[v,0,0])}t.beam([2,2,3],[6,8,6],.39,i,.39,9),t.beam([6,8,6],[4,13,9],.39,i,.39,9);for(const y of[[2,2,3],[6,8,6],[4,13,9]])t.tube(...y,.48,.84,n,16);f(-15.7,-6,4,[0,-v,.17],()=>{s.barrel(0,0,[[-1.7,1.71],[-1.27,1.71],[-.56,.836],[.13,.89],[.55,1.87],[3.6,1.91],[4.73,1.54],[5.06,1.33]],h,24,!0),d.barrel(0,0,[[.38,1.81],[.79,1.936],[1.47,2.01],[2.9,2.09],[3.14,1.97]],i,26);for(let y=0;y<18;y++)f(0,0,0,[0,0,y*Z/18],()=>{const x=2.017+r(.012,.058);if(t.tube(0,x,1.91,.047,2.56,y%3?n:u,6),y%2===0&&(d.box(.41,x-.029,1.42,.62,.235,.486,y%3?i:c),t.tube(.385,x+.1,3.62,.147,1.09,n,10)),y===4||y===13){t.tube(0,2.179,1.991,.427,1.549,h,10,[v,0,0]),t.box(0,5.12,1.991,.087,6,.097,n);for(let g=0;g<7;g++)l.box(0,3.23+g*.831,1.95,3.18,.8,.098,3356994)}})});for(const[y,x,g]of[[-22.8,2.83,1.86],[18,3.21,-2.3],[31.8,-2.07,1.27],[-7,-2.91,-1.41]]){t.box(y,x,g,5.19,.24,4.21,c);for(const M of m){t.beam([y-2.35,x,g+1.97*M],[y-.58,0,1.31*M],.174,n),t.beam([y+2.41,x,g+1.97*M],[y+.58,0,1.31*M],.174,i);for(let T=0;T<5;T++){const C=y+T*.98-1.96,D=g+M*.92,q=r(.6,2.67);d.box(C,x+.094+q/2,D,.934,q,1.72,r()<.18?u:i),t.tube(C,x+q+.21,D,.37,.4,c,9,[v,0,0]),t.hose([[C-.24,x+q+.19,D],[C-.23,x+q+.58,D],[C+.187,x+q+.62,D],[C+.2,x+q+.11,D]],.056,i,5,6),T%3===0&&t.box(C,x+q,D+M,.54,.721,.295,h)}}}const z=[[-5,1.1,-1.51],[-7.4,5.1,-4.32],[-1.3,9.47,-4.89],[7,8.75,-2.14],[11,5.47,-.11]];for(let y=1;y<z.length;y++){const x=z[y-1],g=z[y];t.beam(x,g,.37,i,.37,10),t.tube(...g,.63,.71,c,16),t.tube(g[0],g[1],g[2]+.39,.43,.14,u,12),t.tube(g[0],g[1],g[2]-.41,.43,.141,h,12)}t.hose(z.map(([y,x,g])=>[y,x+.164,g+.214]),.071,c,6,28);for(let y=0;y<3;y++)f([11.5,-14,-8][y],[5,3.88,-9][y],3,[y*.216-.17,-.28+y*.39,0],()=>{t.box(0,-1.35,-1.23,.39,3.16,.51,h),s.barrel(0,0,[[-.415,.5],[-.29,.87],[.044,1.362],[.32,1.61]],i,22),d.barrel(0,0,[[.32,1.61],[.202,1.45],[.043,1.156],[-.218,.511],[-.277,.025]],n,22,!0),t.tube(0,0,.433,.041,1.46,i),t.tube(0,0,1.058,.16,.25,h)});f(0,21.82,4,[-v,0,0],()=>{s.barrel(0,0,[[-3.31,1.42],[-2.58,1.88],[-2.06,1.916],[-1.74,1.91],[-1.53,1.34],[.76,1.31],[1.49,1.78],[2.37,1.56],[2.73,.947]],c,28,!0);for(let y=0;y<8;y++){t.tube(0,0,-1.52+y*.301,1.43+.066*(y%2),.127,y%3?n:i,22);const x=Z*y/8;f(1.57*Math.cos(x),1.57*Math.sin(x),-.21,[0,0,x],()=>{d.barrel(0,0,[[-.912,.095],[-.82,.268],[-.59,.355],[.69,.351],[.925,.151]],y%3?i:h,9,!0),t.tube(.322,0,0,.058,2.977,y%4?n:u,6)})}}),f(0,29.412,4,[-v,0,.104],()=>{s.barrel(0,0,[[-5.036,.85],[-4.659,.949],[-3.41,.945],[-3.095,1.374],[-2.28,1.73],[1.19,1.754],[1.81,1.19],[2.83,1.146],[3.28,1.529],[5.831,1.51],[6.519,.824]],h,24,!0);for(let y=0;y<12;y++){const x=Z*y/12;f(0,0,0,[0,0,x],()=>{const g=y%7===0?u:y%5?i:n;d.box(0,1.74,-.591,.887,.21,3.472,g),t.box(-.386,1.895,-.591,.044,.089,3.57,c),t.hose([[-.31,1.026,-3.66],[-.27,1.943,-2.314],[-.23,1.964,1.11],[-.299,1.257,2.17]],.065,n,5,7),t.tube(0,1.49,4.736,.12,2.68,y%2?c:h,6),y%3===0&&t.tube(0,1.411,6.13,.184,.61,n,10)})}for(const y of m){t.box(y*5.11,0,-2.53,8.62,.13,.126,i);for(let x=0;x<5;x++)l.box(y*(2.5+x*1.57),0,-2.47,1.53,.092,2.617,3622755,[.18,0,0]);t.tube(y*1.157,0,4.43,.199,1.06,n,10,[0,v,0])}t.tube(0,0,6.49,.762,.514,h,20),t.tube(0,0,6.71,.587,.21,b,16)});for(let y=0;y<22;y++){const x=3.31*(y-10.34),g=y%5?n:i;if(Math.abs(x)<4.9||y===3||y===19)continue;const M=-1.76-r(0,.26),T=r(-.53,.22);d.box(x,T,M,3.11,1.83,.489,g);for(let C=0;C<3;C++){const D=x-1.058+C*.989;t.box(D,T,M-.263,.864,1.53,.092,y%4&&C?g:c),(y+C)%4===0&&s.box(D,T-.41,M-.29,.668,.58,.166,h),t.hose([[D-.31,T-.71,M-.25],[D-.296,T+.225,M-.461],[D+.236,T+.272,M-.47],[D+.269,T-1.113,M-.137]],.037,C===1?u:i,5,6)}for(let C=0;C<3;C++){const D=-1.247-.179*C;t.beam([x-1.68,D,-1.755],[x+1.68,D,-1.755],.104,C%2?i:c,.104,6)}y%3===0&&(t.tube(x,-2.11,-1.86,.373,1.34,i,13,[v,0,0]),t.tube(x,-2.87,-1.86,.44,.314,c,13,[v,0,0]),t.tube(x,-3.28,-1.86,.032,1.389,h,6,[v,0,0]))}for(const[y,x,g]of[[6.912,-5.828,1.373],[-11.62,-5.92,1.197],[1.57,1.1,1.46]]){s.barrel(y,x,[[-3.23,.76*g],[-2.98,.98*g],[-1.711,g],[-1.13,.79*g],[1.179,.774*g],[2.16,1.071*g],[3.68,g]],i,22,!0);for(let M=0;M<4;M++)t.tube(y,x,-2.913+M*.415,g+.07,.142,M===2?h:n,22);t.tube(y,x,-3.231,.71*g,.093,c,22),t.tube(y,x,-3.302,.489*g,.084,b,22);for(let M=0;M<6;M++){const T=Z*M/6;t.tube(y+Math.sin(T)*g,x+Math.cos(T)*g,.311,.093,4.31,n,8)}}for(const y of m){const x=[9*y,-2.82,-1.81],g=[14*y,-5.52,-3.51],M=[15.01*y,-10.1,-1.88];t.beam(x,g,.33,i,.33,9),t.beam(g,M,.27,i,.27,9);for(const T of[x,g,M])t.tube(...T,.458,.79,c,12),t.tube(T[0],T[1],T[2]-.44,.366,.13,n,12);t.hose([x,[11*y,-4.37,-2.53],[14.21*y,-5.581,-3.49],[14.81*y,-8.29,-2.87],M],.072,u)}for(const y of m){const x=y<0?.74:.39;for(let M=0;M<10;M++){const T=y*(4.4+3.16*M),C=-2.9+.103*Math.cos(M*3.14);if(!(M===7&&y<0)){d.box(T,x,C,3.052,1.364,.57,s0(i,r(.78,1.06)),[0,.02*y,.011]);for(const D of m){const q=x+.64*D;t.box(T,q,C-.304,3.065,.062,.095,M%4?n:c),t.box(T+1.29*D,x,C-.313,.046,1.392,.068,i),t.box(T+.62*D,q+.107*D,C-.313,.46,.19,.133,h)}if(M%3!==1&&t.hose([[T-1.21,x-.6,C-.34],[T-.92,x-.94,C-.71],[T-.49,x-1.2,C-.49],[T+.13,x-1.51,C+.24]],.062,M%2?n:u,6,7),M%4===2){s.box(T,x+.29,C-.434,1.04,.64,.36,c);for(let D=0;D<6;D++)t.box(T-.4+.16*D,x+.29,C-.626,.039,.48,.09,i)}}}const g=y*(y<0?11.71:8.82);f(g,-.19,-3.29,[0,y*.13,-y*.091],()=>{for(const M of m){const T=1.53*M;t.box(0,T,.262,3.78,.136,.24,n),t.beam([M*1.82,-1.52,.31],[M*1.82,1.52,.31],.16,c);const C=-.474;f(M*.86,0,C,[v,0,0],()=>{d.barrel(0,0,[[-1.5,.19],[-1.361,.443],[-1.2,.614],[-.921,.704],[.948,.704],[1.23,.6],[1.403,.37],[1.47,.21]],M<0?i:n,18,!0);for(const D of m)t.tube(0,0,D*.84,.729,.129,c,18),t.tube(0,0,D*1.556,.24,.236,h,12),t.tube(0,0,D*1.711,.162,.132,u,10)}),t.hose([[M*.86,1.7,C],[M*.86,2.08,C-.1],[M*1.34,2.21,C+.08],[M*2.12,1.98,.17],[M*2.73,1.52,.78]],.089,i,7,8)}})}for(const y of m){for(const[x,g]of[13.9,21.4,31.4,48.2].entries())f(g*y,1.34,1.76,[0,0,0],()=>{const M=r(.061,.416),T=x===2?13024942:i;t.box(0,0,-.076,4.51,.22,.46,c);for(const D of m)t.beam([D*1.95,-1.69,-.22],[D*1.95,.58,.33],.129,n),t.tube(D*1.71,-.48,.613,.076,1.97,h,7,[v,0,0]),t.box(D*1.72,-1.28,.586,.34,.29,.348,T);d.box(-.47,-.48,M,1.77,1.39,.63,T,[.033,-.061,.024]),s.box(.99,-.6,.123,1.04,1.23,.719,c);const C=x===3?.38:.463;s.tube(.86,C,.176,.422,1.41,h,16,[0,v,0]);for(let D=0;D<4;D++){const q=.336+.331*D;t.tube(q,C,.176,.454,.068,D===2?u:n,14,[0,v,0]),t.tube(q,-.77,.486,.107,.27,D===0?b:i,8)}for(let D=0;D<2;D++){const q=.194*D;t.hose([[.331+q,-.77,.61],[.236+q,-1.16,.931],[-.59,-1.29-q,1.04],[-1.27,-1.37-q,.839],[-1.611,-1.62,.366],[-2.12,-1.52,-.229]],.067,D?h:i,6,9),t.hose([[.61+q,.68,.23],[.34,.86+q,.37],[-.57,.628+q,.719],[-1.811,.113,.623],[-2.37,-.633-q,.873],[-2.566,-1.29-q,-.28]],.062,D?u:n,6,9)}y===1&&x===0||x===3||f(-.487,.36,M+.21,[.278,-.169,.049],()=>{t.tube(0,0,0,.138,1.862,h,12,[0,v,0]),d.box(0,.572,.117,1.65,1.061,.087,T);for(const D of m)t.box(D*.671,.572,.04,.087,1.061,.083,n);t.tube(.13,1.084,.084,.062,1.813,u,9,[0,v,0])})});for(let x=0;x<3;x++){const g=[];for(let M=0;M<16;M++)g.push([y*(5+M*2.14),-1.61-x*.148-(M%3===0?0:.29+.18*Math.sin(M*.76)),1.637+.125*Math.sin(M*.71+x)]);t.hose(g,.089,x===2?c:x?i:h,6,36);for(let M=0;M<=5;M++)t.box((5+6.42*M)*y,-1.778,1.68,.177,.616,.271,n)}}const k=[[30,-.38,1.62],[32,-7.21,6.11],[36.7,-15.23,10.18],[31,-19.6,15.6],[27.25,-21.64,17.68],[25.55,-23.33,17.89]];for(let y=1;y<k.length;y++){const x=L(...k[y-1]),g=L(...k[y]),M=g.clone().sub(x),T=M.length();M.normalize();const C=new k0().setFromUnitVectors(L(0,0,1),M);f(...x.toArray(),C,()=>{t.tube(0,0,T*.5,.256,T,h,14),d.barrel(0,0,[[.25,.277],[.48,.359],[T-.45,.361],[T-.24,.278]],i,14);for(const D of[.085,.143,.78,.924])t.tube(0,0,D*T,.37,.071,D>.8?b:n,16);for(const D of[-.35,.35])t.hose([[D,0,.32],[D*1.5,.05,.78],[D*1.27,0,T*.5],[D*1.21,.18,T-.85],[D,.19,T-.25]],.054,c,6,9)}),f(...g.toArray(),[.18,y*.371,.11],()=>{d.tube(0,0,0,.649,.931,i,16);for(const D of m)t.tube(0,0,D*.48,.552,.137,c,16),t.tube(0,0,D*.568,.377,.092,h,16),t.tube(0,0,D*.627,.254,.031,u,12),d.box(.47,.07,.21*D,.634,.643,.393,i);t.hose([[.24,.43,.36],[.36,.75,.51],[-.42,.567,.72],[-.64,.18,.36]],.075,b,6,9)})}t.tube(25.52,-23.88,17.88,.571,.84,h,16,[1.571,0,0]),d.tube(25.52,-24.22,17.88,.482,.48,i,16,[1.571,0,0]);const A=L(.068,-.762,.644).normalize(),R=L(1,0,0).projectOnPlane(A).normalize(),S=new k0().setFromRotationMatrix(new E0().makeBasis(R.clone().cross(A),R,A));f(25,-27,16,S,()=>{const y=L(.128,.128,.128);for(const x of[t,d,l])x.m.scale(y);Qr({place:f,film:d,cells:l},t)}),sc(f,p,t,d,s);for(const[y,x]of[[s,e.hull],[t,e.rail],[l,e.cells],[d,e.foil],[p,e.shields??e.hull]])y.mesh(o,x);return o}const M1=13947333,Gn=16250346,ht=3158068,pt=11119012,k1=14260298;function G1(a,e){const o=new e0(14),t=new e0(19.4),s=Ue(o,t,a,e);function l(f,r,i,n,c,h=[0,0,0],u=!1,b=1){const m=c*.5,v=b>1?32:b?16:10;s(f,r,i,h,()=>{o.barrel(0,0,[[-m,.47*n],[-m+.19*n,.797*n],[-m+.62*n,n],[m-.64*n,n],[m-.21*n,.806*n],[m,.46*n]],(w,z)=>w===2?u?k1:Gn:z%3?pt:M1,v,!0);for(const w of[-1,1]){const z=w*(m-.56*n);a.barrel(0,0,[[z-.069*n,n*1.012],[z+.069*n,1.012*n]],ht,v),a.tube(0,0,w*m,n*.472,n*.224,pt,v),a.tube(0,0,w*(m+.13*n),n*.379,.109*n,ht,v)}if(b===2){const w=Math.sin(f*4.17+r*13.27+i*3.1),z=.196*w*m,k=(R,S,y)=>a.barrel(0,0,[[R-S,n*1.002],[R-S*.71,n*1.019],[R+S*.73,n*1.019],[R+S,n*1.002]],y,32);k(z,.022*n,pt),k(z-.042*n,.009*n,ht);const A=u?12158802:12500408;for(const[R,S]of[-1,1].entries()){const y=S*(m-n*.96);k(y,.04*n,ht),k(y+S*.063*n,.019*n,A),a.tube(0,0,(m+.193*n)*S,.238*n,.025*n,k1,16),a.tube(0,0,(m+.224*n)*S,.149*n,.051*n,ht,16)}for(let R=0;R<3;R++){const S=w*.23+R*Z/3-.19;s(0,0,0,[0,0,S],()=>{a.box(-n*.134,n*1.059,0,n*.028,n*.041,2*m-n*1.76,M1);for(const x of[-1,1]){const g=x*.061*n,M=m-.87*n;a.hose([[g,1.048*n,-M],[g,n*1.044,z],[g,n*1.053,M],[g+x*.058*n,1.007*n,m-.331*n],[g*2.51,.681*n,m-.047*n],[g*2.73,.355*n,m+.245*n],[g*1.35,.172*n,m+.213*n]],n*(x<0?.029:.019),x<0?pt:k1,6,11),a.box(0,n*1.037,x*M,n*.373,.116*n,.135*n,pt),a.box(.034*n,n*1.101,x*M,n*.179,.06*n,.078*n,ht)}if(R===2==w<.4)return;const y=z-.39*n;a.box(.16*n,n*1.039,y,n*.363,n*.239,n*.46,ht),o.box(.181*n,n*1.173,y,n*.342,n*.157,n*.391,A,[.06,.025,.073]);for(let x=0;x<3;x++)a.tube(.106*n+x*.079*n,1.253*n,y,.028*n,.046*n,x===0?k1:ht,8,[Math.PI*.5,0,0])})}}if(b)for(let w=0;w<4;w++){const z=(w+.41)*Z/4;s(0,0,0,[0,0,z],()=>{a.box(0,.989*n,0,n*.061,n*.106,c-n*1.12,w===1?k1:pt),a.box(.159*n,1.036*n,0,.067*n,.043*n,c-n*1.206,M1);for(const k of[-1,1])a.box(.132*n,1.006*n,k*m*.59,.226*n,.111*n,.077*n,ht);w===1&&(a.box(0,n,0,n*.454,n*.22,n*.704,pt),a.box(0,n*1.124,0,n*.337,n*.047,n*.51,ht),e.box(0,n*1.171,-.1*n,.207*n,n*.043,.069*n,s0(16767417,1.63)))})}})}function d(f,r,i,n,c,h,u=!1){s(f,r,i,n,()=>{const b=c*.431;a.tube(0,0,0,.019*c,h*1.09,M1,8,[Math.PI/2,0,0]);const m=u?5:8;for(const w of[-1,1]){const z=w*c*.268;for(let k=0;k<m;k++){const A=h*((k+.5)/m-.5);(u?a:t).box(z,A,0,b,h/m-.005*h,c*.008,u?k===2?pt:Gn:k%3?8469787:6634015),a.box(z,A-h/m*.5,0,b+.114*c,.009*c,.015*c,pt)}for(const k of[-1,1])a.box(z+k*b*.5,0,0,c*.009,h,c*.017,M1)}const v=-.56*h;a.tube(0,v,0,c*.049,c*.16,pt,8,[Math.PI/2,0,0])})}function p(f,r){o.mesh(f,r.foil||r.rail),t.mesh(f,r.cells||r.hull)}return{vessel:l,array:d,finish:p,place:s,film:o,cells:t}}const R0=10263700,c0=6843761,ya=1514274,j0=4343372,tt=2567734,oo=12762800,Vt=10763802,qs=s0(8247807,4),nt=s0(16773589,4.6),Do=s0(16744487,5),j1=s0(16722437,7.5);function n3(a,e,{position:o,rotation:t,scale:s=1,seed:l=92,detail:d=1}){const p=new C0;p.position.set(...o),p.rotation.set(...t,"YXZ"),p.scale.setScalar(s),a.add(p);const f=new e0(66),r=new e0(42),i=new e0,n=new e0,c=G1(r,i),h=i0(l),u=Ue(f,r,i),b=()=>s0(R0,h(.57,1.24)),m=()=>s0(c0,h(.35,1.3)),v=(k,A,R,S,y,x,g)=>f.fair([[R-x/2,S/2,A,A+y,.16,k],[R+x/2,S/2,A,A+y,.16,k]],g);function w(k,A,R,S,y){r.box(k,A+S*.14*y,R,6,S*.28,6,c0),r.box(k,A+S*.6*y,R,1.55,S*.797,1.6,R0);for(let x=2;x<5;x++)r.box(k,A+y*x*S*.134,R,h(3,8),1.33,h(3,9),j0);i.box(k,A+y*S,R,2.25,2.17,2.22,j1)}f.fair([[-1640,16,-16,14],[-1603,57,-30,22],[-1370,88,-36,34],[-981,107,-43,48],[-630,134,-55,59],[-358,153,-68,63],[-76,159,-68,63],[-12,120,-54,50]],tt),f.fair([[-1636,31,-8,22],[-1590,62,-6,36],[-1273,91,-6,49],[-780,128,-6,73],[-394,162,-6,82],[-114,169,-6,74],[-59,127,-14,69]],(k,A)=>A===0||A===4?j0:R0),f.fair([[-1580,34,-34,-18],[-1262,79,-52,-16],[-817,124,-76,-16],[-397,149,-92,-16],[-103,156,-85,-16],[-38,114,-56,-19]],c0),f.fair([[-1344,22,-49,-34],[-704,68,-105,-49],[-402,87,-114,-41],[-264,76,-92,-50]],(k,A)=>A===6?j0:c0);const z=[[-1600,63,33],[-1438,81,41],[-1270,96,51],[-1115,108,55],[-985,119,64],[-841,129,70],[-677,142,80],[-515,155,86],[-375,169,90],[-238,174,84],[-104,172,82]];for(let k=1;k<z.length;k++){const[A,R,S]=z[k-1],[y,x,g]=z[k],M=y-A,T=(A+y)/2,C=(R+x)/2,D=(S+g)/2;f.fair([[A+3,R,-2,S,.25],[y-5,x,-2,g,.25]],(q,U)=>U===0||U===4?c0:k%3?R0:oo,.431,20,1),f.fair([[A+9,R*.96,-S,-22,.33],[y-7,x*.96,-g,-22,.33]],(q,U)=>U===6?c0:k%3?R0:c0,.514,20,1);for(const q of[-1,1]){u(q*C,0,T,[0,q*Math.atan((x-R)/M),0],()=>{const U=k===8||k===3;for(let V=0;V<4;V++){let j=(V-1.5)*M*.25;if(r.box(3*q,D*.414,j,7,D*.51,M*.25-1.8,U&&V<2?Vt:b()),r.box(-.008*C*q,-D*.56-4,j,8,D*.31,M*.25-2.2,b()),r.box(6*q,8,j,6,10,M*.25-3,m()),r.box(7*q,17,j,3.3,4.5,M*.25-2,tt),V%2===0&&(r.box(8*q,19,j,4,3.4,M*.19,j0),r.box(7*q,D*.41,j,8,10,9,c0)),d)for(let I=0;I<9;I++){let N=j+h(-1,1)*M*.118;r.box(q*h(-5,1),h(-18,-6),N,h(5,17),h(2,9),h(2,12),m()),h()<.53&&i.box(q*9,h(-18,-7),N,1.2,1.2,h(1.3,4.8),h()>.5?nt:Do)}for(let I=0;I<6;I++)h()>.19&&i.box(q*8.6,16.51,j+(I-2.5)*3.8,.66,1.28,h(.9,2.61),h()>.23?nt:qs);V%2&&i.box(q*8.2,-25,j,1.43,1.38,16,qs)}for(const V of[-1,1])r.box(-2*q,V*D*.47-4,A-T+4,23,D*.65,7,j0),r.box(7*q,V*D*.47-4,A-T+4,6,D*.57,3,R0);if(k%2===1){r.box(6*q,-11,0,19,19,68,j0),r.box(15.7*q,-11,0,2,14.8,61,ya),i.box(17*q,-4.1,0,1.67,1.23,61,nt),i.box(17*q,-17.6,0,1.67,.97,61,Do);for(let V=-3;V<=3;V++)i.box(q*17,-14,V*7,.72,.79,1.23,nt);for(const V of[-1,1])r.box(16*q,-11,V*31,3,14,2.54,c0)}i.box(q*8,5.2,M*.405,2.43,2.25,3.4,j1)});for(let U=0;U<(d?21:6);U++){let V=h(.07,.7)*C*q,j=T+h(-.47,.47)*M;r.box(V,D+h(-1,4),j,h(5,24),h(4,12),h(9,47),b()),r.box(V,-D-h(-2,4),j,h(4,18),h(3,16),h(13,58),m())}for(const U of[-1,1])for(let V=0;V<3;V++)r.box(q*(C*.49+V*6),U*(D+9),T,4,4,M-7,V%2?c0:j0);k%3===0&&w(q*C*.64,-D+1,T,h(24,58),-1)}}f.fair([[-1186,27,28,68],[-829,54,53,109],[-502,104,43,131],[-304,107,68,134],[-171,74,49,85]],c0);for(let k=0;k<5;k++){const A=183-22*k,R=333-44*k,S=104+k*15;v(-15,S,-421,A,18,R,k%2?c0:R0);for(const y of[-1,1]){r.box(y*(A/2+1)-15,S+6,-421,4,6,R-16,ya);for(let x=0;x<31;x++)h()<.85&&i.box(y*(A/2+3.15)-15,S+7,-421+(x-15)*((R-24)/31),.84,1.62,h(2,5),nt);for(let x=0;x<8;x++)r.box(y*A*.44-15,S+14,-421+h(-.42,.42)*R,19,h(5,19),h(12,45),m())}}v(-18,174,-414,106,19,81,c0),v(-18,192,-414,128,7,92,oo),i.box(-18,190,-372,109,2.56,1.1,nt);for(let k=0;k<16;k++)w(h(-67,30),196,h(-444,-381),h(12,65),1);for(let k=0;k<13;k++)w(h(-31,31),94,-615-k*34,h(23,55),1);for(let k=0;k<12;k++){const A=-701-k*54;r.box(0,59,A,18,53,38,k===5?Vt:c0)}f.fair([[-214,159,-81,72],[-123,164,-94,81],[-37,150,-82,79],[-16,125,-66,62]],j0,.537,24,2),f.fair([[-87,49,17,72],[-37,59,8,79],[-15,42,21,73]],c0,.606,20,2),r.box(0,58,-13.6,79,24,3,c0);for(const k of[-1,1])for(let A=0;A<3;A++)r.hose([[k*(17+A*6),67,-114],[k*(31+A*6),82,-75],[k*(42+A*5),73,-27],[k*(62+A*5),51,-13],[k*(61+A*4),26,-24]],1.92,A===1?oo:tt,7,10),r.box(k*(39+A*3),37,-14,4.1,9,4,R0);for(let k=0;k<13;k++){let A=k*5-30;r.box(A,-57,-12,3.4,17,10,tt),k%3!==0&&i.box(A,-51,-6.8,1.52,1.48,1.6,nt)}for(const k of[-1,1]){for(let A=0;A<31;A++){let R=k*h(5,146);r.box(R,h(-81,-70),-26,h(3,11),h(2,16),h(6,38),m()),A%3===0&&i.box(R,-74,-4,2.63,1.12,1.33,Do)}for(let A=0;A<7;A++){let R=k*(116+6*A);r.beam([R,-76,-104],[R,-23,-25],3.13,A%3===0?oo:c0,5,7),r.box(R,-7,-21,3.6,36,7.21,A%4?tt:Qn(A))}}for(const k of[-1,1]){for(let R=0;R<3;R++){const S=k*(R<2?91:30),y=R===0?37:R===1?-41:-4,x=R===0?37:R===1?32:25;u(S,y,R===2?-11:R===1?9:0,[0,0,0],()=>{r.barrel(0,0,[[-127,x*1.3],[-47,x*1.28],[-28,x*1.18],[-19,x*.99],[6,x],[12,x*.85],[13,x*.704],[-4,x*.597]],(g,M)=>g===1||g===4?R0:M%4?j0:Qn(M),24,!1),Ma(n,S,y,R===2?1:R===1?21:12,x*.718,R===2?13:19,!1,R===1?.52:R===0?.76:.31);for(let g=0;g<4;g++){let M=-23+6.2*g;r.barrel(0,0,[[M,x*1.03],[M+1,x*1.064],[M+2.4,x*1.067]],g===0?R0:g===1?tt:c0,22)}r.barrel(0,0,[[11,x*.709],[14,x*.787],[12,x*.842]],(g,M)=>M%3?j0:c0,48,!1),r.barrel(0,0,[[11,x*.711],[14.2,x*.736],[15.1,x*.802]],tt,48),r.barrel(0,0,[[5,x*.699],[8.89,x*.713],[9.84,x*.729]],R0,48);for(let g=0;g<12;g++){const M=Z*(g+.44)/12;u(0,0,0,[0,0,M],()=>{if(r.box(.827*x,0,11.6,3.7,.178*x,5.27,g%3?j0:c0,[0,-.217,0]),r.box(.821*x,0,14.11,1.93,.121*x,1.32,g%5?c0:R0),R===2)return;const T=x*1.12;r.box(T,0,-19.88,5.86,7.11,6.87,j0),r.tube(T,0,-8.31,1.19,19.77,R0,8),g%2===0&&r.hose([[x*.98,0,4],[x*1.148,0,-7],[T+3.7,.2,-22],[T+7.4,1.1,-42],[T+4.7,6.76,-57]],1.39,g%3?c0:Vt,6,8)})}for(let g=0;g<24;g++){const M=g*Z/24;r.box(Math.cos(M)*x,Math.sin(M)*x,-5,3.54,4.1,21,g%3===0?R0:c0,[0,0,M]),g%2===0&&r.beam([Math.cos(M)*x,Math.sin(M)*x,3],[Math.cos(M)*x*.795,Math.sin(M)*x*.795,13],2.3,j0,2.61,6)}})}const A=152*k;for(const R of[-1,1]){const S=R===1?46:-48;f.fair([[-718,8,S*.52-7,S*.52+10,0,A*.84],[-525,24,S-19,S+18,0,A*.97],[-418,36,S-32,S+27,0,A],[-238,43,S-36,S+39,0,A*1.036],[-165,45,S-31,S+34,0,A],[-74,34,S-29,S+25,0,A*.963],[-30,23,S-18,S+17,0,A*.934]],(x,g)=>x===3&&g===2?Vt:g===0||g===4?c0:x===5?j0:R0,.798,20,2);for(let x=0;x<8;x++){const g=-481+x*52.2,M=35+11*Math.sin(.14+.445*x),T=(152+4*Math.sin(x*.46))*k;r.barrel(T,S,[[g,M*.95,M*.763],[g+4,M*1.016,M*.851],[g+8,M*1.016,M*.851],[g+10,M*.941,M*.755]],x===4?Vt:x%3?j0:oo,16),r.box(k*(M+149),S+R*3,g+4,7,18,7,x%2?tt:c0),x%2&&i.box(k*(M+153),S+R*3,g+4,1.8,1.7,3.17,nt)}for(let x=0;x<3;x++){const g=R*(x*3+9);r.hose([[k*137,S,-567],[k*186,S+g,-416],[k*198,S+g,-254],[k*188,S+g,-112],[k*152,S+g,-45]],1.37,x===2?Vt:R0,6,13)}r.barrel(142*k,S,[[-75,19],[-32,20],[-19,18],[-9,16],[-7,13]],j0,18,!0),r.tube(142*k,S,-6,12.3,3,ya,18),r.barrel(142*k,S,[[-5.1,8.34],[-1.4,9.22],[-.78,8.78],[-.86,6.51],[-4.3,6.3]],c0,24),i.tube(142*k,S,-3.64,5.64,1.29,s0(16762524,2.04),24);for(let x=-2;x<=2;x++)r.box(142*k,S+x*2.127,-1.17,13,.781,1.79,j0,[.434,0,0]);const y=[[158,-499],[183,-408],[193,-310],[199,-236],[190,-165],[176,-98],[162,-47]];for(let x=1;x<y.length;x++){const[g,M]=y[x],[T,C]=y[x-1],D=S+R*23.7;for(let q=0;q<2;q++)r.beam([(T+q*2.37)*k,D+q*R*2.9,C],[(g+q*2.37)*k,D+q*R*2.9,M],q?.89:1.48,q?oo:c0);r.beam([(g-13)*k,D-3*R,M],[(g+4)*k,D+3*R,M],3.76,c0),r.box((g+2.9)*k,D,M,4.97,8.37,6.84,x%2?tt:c0);for(let q=0;q<3;q++)r.box((g+5.7)*k,D-2.14+2.14*q,M,1.3,.78,5.9,R0)}}for(let R=0;R<9;R++){const S=-497+R*46;r.box(161*k,0,S,38,17,41,tt),r.beam([174*k,-36,S-16],[202*k,28,S+11],6,c0,7),r.beam([181*k,31,S-18],[202*k,-26,S+12],3,R0,4),R%2===0&&i.box(181*k,0,S,3,1.87,23,Do);for(let y=0;y<4;y++)r.box(183*k,-6+y*3,S-13,4,1.3,7,c0)}c.vessel(184*k,0,-217,10.33,246,[0,0,0],!0,2),c.vessel(169*k,0,-67,13.29,98,[0,0,0],!1,2);for(let R=0;R<5;R++){const S=-1186+R*152,y=k*(106+R*10.7);c.vessel(y,33+R*5,S,10+R*1.27,114,[0,k*.105,0],R===2,R%2),c.vessel(y-k*14,-48-R*6,S+18,10,121,[0,k*.1,0],!1,0)}}if(d){const k=Pt(512,192,(A,R,S)=>{A.font="bold 153px Helvetica Neue, Arial",A.fillStyle="white",A.fillText("A  61",4,151);for(let y=0;y<3;y++)A.fillRect(R-112+y*24,44,14,108);A.clearRect(0,94,512,4)});nr(p,e,[0,58,-11.96],[73,0,0],[0,26,0],k,oo)}return n.mesh(p,e.arc||e.lights,!1),c.finish(p,e),f.mesh(p,e.hull),r.mesh(p,e.rail),i.mesh(p,e.lights,!1),p}function Qn(a){return a%3===0?2435376:5789528}function r3(a,e,o,t,s=1,l=65){const d=new C0;a.add(d),d.position.set(...o),d.rotation.set(...t,"YXZ"),d.scale.setScalar(s);const p=new e0(76),f=new e0(48),r=new e0,i=new e0,n=i0(l),c=G1(f,r),h=Ue(p,f,r,c.film,c.cells),u=()=>s0(c0,n(.46,1.32));p.fair([[-487,37,-24,11],[-342,53,-55,51],[-122,72,-66,57],[222,106,-81,75],[477,89,-54,49],[535,62,-34,27]],j0),p.fair([[-341,37,-55,-33],[-92,43,-81,-41],[56,52,-111,-49],[169,58,-121,-68],[319,79,-70,-45]],c0),p.fair([[-521,20,3,36],[-131,55,24,63],[140,73,45,93],[334,65,36,88],[471,52,39,55]],R0);for(const b of[-1,1]){p.fair([[-737,11,-6,7,.23,24*b],[-675,23,-19,22,.3,34*b],[-448,33,-43,41,.47,39*b],[-287,43,-47,51,.39,56*b],[-182,36,-23,16,.2,58*b]],(v,w)=>w%2?R0:c0);for(let v=0;v<7;v++){let w=-666+v*45,z=b*(57+v*4);f.box(z,0,w,6,16,42,j0);for(let k=0;k<14;k++)n()<.56&&r.box(z+b*4,n(-5,4),w+3*k-20,1.8,1.8,n(1,3),n()<.6?Do:nt);f.box(z-b*3,14,w,7,8,43,v===3?Vt:c0)}f.tube(b*28,-1,-750,1.42,137,R0,8),f.tube(b*41,-4,-711,3.16,96,tt,8);const m=[[-378,69,32],[-281,91,43],[-232,98,55],[-79,113,67],[94,146,77],[164,161,82],[304,165,87],[379,141,72],[458,113,51]];for(let v=1;v<m.length;v++){const[w,z,k]=m[v-1],[A,R,S]=m[v],y=(w+A)/2,x=(z+R)/2,g=(k+S)/2,M=A-w;for(const T of[-1,1])p.fair([[w+2,z*.323,T<0?-k:8,T<0?-8:k,.27,z*.677*b],[A-2,R*.323,T<0?-S:10,T<0?-8:S,.28,R*.677*b]],(C,D)=>D===0||D===4?j0:v===2?Vt:D%2?R0:c0,.708,16,1);h(b*x,0,y,[0,b*Math.atan((R-z)/M),0],()=>{f.box(-6*b,0,0,15,22,M+5,ya),f.box(1*b,-9,0,4,4,M,c0);for(let T=0;T<Math.floor(M/3);T++)n()<.65&&r.box(2*b,n(-4,5),T*3-M/2,1.6,1.94,n(1.2,3.1),n()<.35?Do:nt);for(let T=0;T<13;T++){let C=n(-39,-12)*b,D=n(.84,1.06)*g,q=n(-.46,.46)*M;f.box(C,D,q,n(4,14),n(6,19),n(6,32),u()),f.box(C,-D,q,n(4,16),n(2,13),n(6,32),u())}for(let T=0;T<4;T++){let C=(T-1.5)*M*.25;f.box(2*b,g*.39,C,9,n(9,25),M*.237,u()),f.box(2*b,-g*.42,C,8,n(7,15),M*.228,u()),n()<.42&&r.box(6.6*b,.38*g,C,1.4,2,M*.19,qs)}v%2&&r.box(5*b,-22,0,4.5,3.1,4.1,j1)})}h(b*117,-4,348,[0,0,0],()=>{p.fair([[-253,18,-10,24],[-164,44,-35,48],[-87,52,-51,61],[102,53,-44,47],[168,36,-41,32]],(v,w)=>v===1?R0:w%2?c0:j0);for(let v=0;v<6;v++){const w=-102+v*41,z=3+Math.sin(v*.48)*3;f.barrel(0,z,[[w-19,49,45],[w-14,56,51],[w+13,56,51],[w+17,49,45]],v===2?Vt:v%4?R0:oo,18)}f.barrel(0,0,[[130,44],[179,43],[196,51],[226,48],[231,38],[226,33],[182,31]],j0,24),Ma(i,b*117,-4,578,36,36,!1,.82),c.vessel(b*44,30,-10,13,213,[0,0,0],!1),c.vessel(b*44,-23,-31,15,177,[0,0,0],!0);for(let v=0;v<14;v++)f.tube(39*Math.cos(v*.449),39*Math.sin(v*.449),151,6.2,96,u(),8)});for(let v=0;v<21;v++){const w=b*n(7,68),z=n(-323,397),k=n(56,88);f.box(w,k,z,n(4,19),n(7,26),n(10,54),u()),f.box(w,-k,z,n(2,15),n(6,17),n(7,38),u())}for(const v of[103,205,290,370,403,-120]){const w=n(49,97);f.box(36*b,-82-w*.48,v,2.8,w,3.2,j0),r.box(36*b,-82-w,v,2.8,2.9,3.1,j1)}p.tube(b*35,3,493,37,98,j0,12),Ma(i,b*35,3,565,31,20,!1,.4)}for(let b=0;b<7;b++){const m=169+b*11,v=359-b*46,w=96+b*12,z=72-b*7.5;p.fair([[m-v*.63,z*.37,w-11,w+2],[m-v*.4,z,w-12,w+8],[m+v*.41,z,w-11,w+8],[m+v*.52,z*.45,w-10,w+3]],b%2?j0:R0,.512,12,1);for(const k of[-1,1])for(let A=0;A<v/6;A++)n()<.52&&r.box(k*(73-b*7.5),97+b*12,m-v/2+A*6,1.31,1.84,n(1.8,4),b%3===0?Do:nt)}p.box(0,182,234,108,14,70,c0),p.box(0,195,236,120,11,63,R0);for(let b=0;b<23;b++){let m=n(-36,36),v=n(15,91),w=n(214,267);f.box(m,199+v*.5,w,n(1.1,4.79),v,n(1,6),c0),b%5===0&&r.box(m,199+v,w,3,3,3,j1)}for(const b of[-1,1]){p.fair([[-564,7,-34,-24,0,b*21],[-295,18,-72,-31,0,b*69],[-83,26,-97,-50,0,b*85],[91,19,-110,-46,0,b*96],[254,11,-82,-61,0,b*102]],R0,.74,16);for(let m=0;m<5;m++){const v=-198+83*m;c.vessel(b*(72+m*7),52+m*10,v,10.41,77,[0,b*.061,0],m===1,0),f.beam([b*67,69,v],[b*(87+m*8),70+m*9,v],6.3,c0)}f.hose([[b*81,-75,76],[b*131,-104,204],[b*154,-78,328],[b*141,-53,386]],4.17,c0,7,16)}return i.mesh(d,e.arc||e.lights,!1),c.finish(d,e),p.mesh(d,e.hull),f.mesh(d,e.rail),r.mesh(d,e.lights,!1),d}function i3(a){const e=new C0,o=new e0(69),t=new e0,s=i0(3491),l=2303275,d=4343627,p=8882310,f=12368041,r=9913643,i=s0(16723205,2.8),n=s0(10608895,4.7),c=s0(16761972,4),h=G1(o,t);for(const u of[-1,1]){o.box(u*112,0,0,57,133,2231,d);for(const b of[-1,1])o.box(u*156,b*58,0,13,13,2241,p),o.box(u*77,b*58,0,13,13,2241,p);for(let b=0;b<23;b++){const m=b*96-1056;o.box(u*116,0,m,113,159,35,b%3===0?r:d),o.box(u*160,0,m,33,61,65,l),t.box(u*177,0,m,3.4,5,46,b%5?n:c),o.beam([u*157,-58,m],[u*157,58,m+79],9,d,12);for(let v=0;v<8;v++)o.box(s(59,166)*u,80,s(-41,42)+m,s(5,22),s(6,49),s(22,46),b%4?p:d);if(b%3===0){const v=176+59*Math.sin(b*1.4+u),w=-68-v*.5,z=[0,9,18].includes(b)?2:b===6||b===15?1:3;o.beam([u*128,-39,m],[u*143,-57-v,m],11,d,18),o.beam([u*121,-63,m-71],[u*144,w-31,m],8,p);for(let k=0;k<z;k++){const A=u*(122+k*43),R=v-21*k;h.vessel(A,w+8*k,m,21.5,R,[Math.PI*.5,0,0],b%4===0&&k===0,0),o.tube(A,w+8*k-R/2-4,m,9,9,p,10,[Math.PI*.5,0,0]),k===0&&t.box(A,w-R/2-9,m,4.1,2.7,3.6,i),o.box(A,w+39,m,45,9,42,d),o.box(A,w-34,m,45,5.5,43,b===0?r:p)}if(b===0||b===9||b===18){const k=b===9?-1:1;h.array(u*146,-v-267,m+51*k,[.15,u*.471,3.22],187,309,b===9),o.beam([u*142,-v-27,m],[u*146,-v-108,m+51*k],10,f)}}(b===3||b===15||b===21)&&(h.vessel(197*u,47,m,29,212,[0,0,0],!1,1),o.beam([161*u,22,m],[202*u,48,m],12,p),o.hose([[165*u,51,m+46],[219*u,98,m+29],[236*u,61,m-46],[182*u,19,m-135]],4.61,d,6,11))}for(let b=0;b<4;b++){const m=-876+b*579;o.box(u*104,249,m,66,463,85,d),h.vessel(104*u,328,m-69,37,266,[1.571,0,0],b===1,0),h.vessel(u*151,150,m+43,23.4,174,[1.57,0,0],!1,0);for(const v of[-1,1]){const w=b%2===0?1:-1;(u===w||v>0)&&h.array(u*(321+v*89),344,m+49,[.87,.245*u,.175*u],142,185,b%2===0),o.beam([u*105,399,m],[u*218,266,m+v*17],8,d,11)}for(let v=0;v<11;v++)o.box(u*96,99+34*v,m,91,22,103,v%3?p:d),t.box(u*143,106+34*v,m,3,3,67,v%3?c:i);for(let v=0;v<8;v++){const w=s(34,177),z=u*s(83,142),k=m+s(-32,32);o.box(z,470+w/2,k,s(2,8),w,4,d),v%3===0&&t.box(z,470+w,k,4,4,4,i)}o.beam([u*139,88,m],[u*414,281,m],33,d),o.box(u*312,264,m,342,26,69,p);for(let v=0;v<5;v++){const w=u*(174+v*69);o.box(w,254,m,58,48,63,v%3?d:r),v%3&&t.box(w,226,m,25,3,18,v%2?c:n);for(const z of[-1,1])o.beam([u*129,436,m+z*21],[w,277,m+z*23],3,p)}}}o.box(0,0,0,179,89,2204,l);for(let u=0;u<4;u++){let b=u*554-864;o.box(0,212,b,89,77,245,d);for(let m=0;m<14;m++){const v=m*Z/14;o.tube(Math.sin(v)*62,219+Math.cos(v)*62,b,14,312,s0(f,s(.3,1)),8)}}return h.finish(e,a),o.mesh(e,a.hull),t.mesh(e,a.lights,!1),e}function l3(a,e,o,t){const s=i3(e);function l(d,p,f,r=1){const i=d.clone();return i.position.set(...p),i.rotation.set(...f,"YXZ"),i.scale.setScalar(r),a.add(i),i}l(s,[5960,1574,-5340],[.156,-.267,-.39]),l(o,[5677,1817,-5437],[.156,-.267,-.39],.62),l(o,[574,2509,-6961],[-.082,-1.45,-.14],.89),l(s,[788,683,1900],[-.034,.906,.242],.84),l(t,[-366,814,2553],[-.055,-2.285,.219],.73),l(o,[-2552,-572,269],[.045,.47,-.224],.93),l(s,[-2301,-1160,-974],[-.031,.219,-.42],.74)}const Mt=1579809,F0=3158841,b0=7369589,J0=10328977,ao=13222830,x0=5001559,qe=12876578,_t=9978408,Rt=s0(16724228,6),At=s0(16766617,5),I1=s0(9887487,6),jo=s0(16743195,4);function c3(a,e){const o=new C0;o.position.set(-1024,69,-1256),o.rotation.set(.08,-.12,-.13,"YXZ"),a.add(o);const t=new e0(51),s=new e0(28),l=new e0,d=Ue(t,s,l),p=i0(443),f=i0(217);for(const r of[-223,302]){t.box(0,r,-74,158,92,2466,F0);for(let i=0;i<39;i++){const n=1023-i*60;t.box(64,r,n,67,105,56,i%5?b0:_t);for(let c=0;c<3;c++)s.box(93,r-32+c*26,n,23,9,47,x0);l.box(106,r,n,2.85,3.3,39,i%4?At:Rt)}}for(let r=0;r<6;r++){const i=804-r*381;d(0,0,i,[0,0,0],()=>{t.box(0,76,0,114,881,173,x0);for(let n=0;n<42;n++){const c=f(-241,465);s.box(f(41,62),c,f(-64,67),f(5,31),f(13,68),f(6,64),s0(x0,f(.46,1.37)))}for(let n=0;n<6;n++)s.box(62,44,63-n*24,9,746,9,n%4?b0:qe),s.box(-32+n*13,44,87,8,708,10,x0);for(let n=0;n<11;n++){const c=61*n-261;s.box(30,c,0,94,22,190,F0),s.box(15,c,94,57,9,9,b0);for(let h=0;h<7;h++)l.box(h*7-2,c,99,3,1.36,2,h%3?At:I1);l.box(77,c,0,3.5,2.76,61,n%4?At:jo)}for(const n of[-1,1]){const c=n===-1?-278:498,h=p(409,631);for(const u of[-1,1]){const b=h+(u<0?-18:0);s.box(b/2,c-38,u*39,b,15,15,b0),s.box(b/2,c+38,u*39,b,14,14,J0);for(let m=0;m<12;m++){const v=m*b/12,w=v+b/12,z=m%2?1:-1;s.beam([v,c+36*z,u*39],[w,c-36*z,u*39],4.2,x0),m%2===0&&s.box(w,c,u*39,6,73,6,b0)}s.beam([20,c-n*146,u*36],[240,c,u*36],26,x0,37)}t.box(h*.48,c,0,h,32,49,F0);for(let u=0;u<13;u++){const b=(u+.5)*h/13;s.box(b,c+n*32,0,h/13-1.71,27,88,u%5===2?qe:x0),l.box(b,c-n*46,0,9,3.4,44,u%5===3?jo:I1),s.box(b,c-n*44,0,29,5,83,b0)}d(h,c,0,[0,0,0],()=>{t.hull([[-59,18,-28,28,.33,-7],[-44,38,-52,53,.293,-9],[42,38,-52,53,.28,-9],[57,26,-41,44,.33,-7]],(b,m)=>m===-1?x0:m===2||m===6?F0:b%2?_t:b0);const u=45+r%3*16;s.box(3,-n*u,0,31,75,63,F0);for(let b=0;b<6;b++)s.box(9,-n*(u+27),b*10-25,29,9,8,b0),s.box(19,-n*u,b*9-24,4,42,4,b%3?x0:qe);s.box(9,-n*(u+39),0,37,14,74,x0);for(const b of[-1,1]){l.box(23,-n*(u+43),b*36,4.3,4,4,Rt);for(let m=0;m<3;m++)s.box(-19+m*13,n*3,b*54,9,68,12,m%2?b0:F0),s.box(-19+m*13,n*12,b*61,7,18,3,x0),l.box(-19+m*13,n*16,b*62.5,4,.98,2,At);s.box(-12,-n*28,60*b,47,12,9,b0),s.box(-12,-n*28,65*b,45,8,3,Mt);for(let m=0;m<12;m++)(m+r)%5&&l.box(m*3.29-30,-28*n,67*b,2.43,1.55,1.5,m%4?At:jo);for(let m=0;m<3;m++)s.box(27,n*(16*m-14),b*28,13,9,18,F0),s.box(34,n*(16*m-14),b*28,4,5,13,b0)}s.box(29,0,0,5,56,37,Mt);for(let b=0;b<9;b++)s.box(32,-24+b*6,0,6,3,36,x0,[0,0,.35]);s.box(-27,n*56,0,28,17,48,b0),s.box(-28,n*70,0,8,31,25,x0),s.box(-29,n*84,3,2,53,2,J0),l.box(-29,n*111,3,2.82,3,2.51,Rt)});for(let u=0;u<4;u++){const b=p(36,198),m=p(329,552);s.beam([0,c+n*p(127,182),u*17-24],[b+m*.34,c,u*17-24],2.2,x0)}}})}return t.mesh(o,e.hull),s.mesh(o,e.rail),l.mesh(o,e.lights,!1),o}function f3(a,e){const o=new C0;o.position.set(-376,-32,-429),o.rotation.set(.09,.326,.193,"YXZ"),a.add(o);const t=new e0(27),s=new e0(24),l=new e0,d=i0(174),p=Ue(t,s,l),f=G1(s,l);t.box(0,0,0,89,692,89,Mt);for(let i=0;i<9;i++){const n=-287+i*68;t.box(-17,n,5,92,65,99,i%3===2?x0:b0),t.box(36,n,-24,33,58,82,i===3||i===6?qe:x0),t.box(24,n,42,26,63,37,i%4?F0:_t);for(let c=0;c<7;c++)s.box(30,n+4*c-15,60,12,1.8,6,b0),c===2&&l.box(32,n+4*c-15,63.31,5,.81,1,At);for(let c=0;c<19;c++)s.box(46+d(-2,7),n+d(-27,27),d(-58,39),d(4,17),d(3,11),d(4,26),s0(x0,d(.43,1.66)));s.box(61,n-9,-27,8,48,56,Mt);for(let c=0;c<11;c++)s.box(66,n-26+c*3.8,-27,5,2.45,54,b0,[0,0,.39]);s.box(57,n+22,-12,23,11,83,i%3===0?qe:x0),s.box(68.6,n+22,-15,.71,5,62,Mt);for(let c=0;c<13;c++)d()>.17&&l.box(69,n+22,-43+c*4.46,.94,1.53,d(.82,3.83),c%6?At:jo);for(const c of[43,50,55]){s.tube(c,n,34-(c-43)*.63,2.11,70,c===43?qe:b0,9,[Math.PI/2,0,0]);for(const h of[-1,1])s.tube(c,n+29*h,34-(c-43)*.63,2.8,3,Mt,8,[Math.PI/2,0,0])}for(let c=0;c<12;c++){const h=d(-41,3),u=d(3,19);s.box(h,n+d(-30,30),d(53,57),u,d(5,21),5,d()>.5?x0:b0)}s.box(16,n-31,58,96,5.1,7.4,F0),s.box(44,n-31,60,26,3.2,8,Mt),l.box(44,n-31,64.21,18,1.43,.92,I1),l.box(66,n-30,27,2.1,2,2,Rt)}t.box(24,-14,63,58,101,9.8,x0),t.box(26,-15,68,50,91,2.2,F0),t.box(47,-15,69,4,91,1.4,qe);for(let i=0;i<9;i++)s.box(47,-54+9*i,70,4.4,1.6,.36,Mt,[0,0,.47]);const r=Pt(512,768,i=>{i.fillStyle="white",i.font="bold 67px Arial",i.fillText("D O C K",21,103),i.font="900 422px Helvetica Neue, Arial",i.fillText("03",0,487,482),i.clearRect(2,307,490,12),i.fillRect(17,531,437,9),i.font="bold 32px monospace",i.fillText("M E R I D I A N",23,595);for(let n=0;n<12;n++)i.fillRect(20+n*18,672,8,38);for(let n=0;n<2200;n++)i.clearRect(d(0,512),d(0,768),d(.5,6),d(1,7))});nr(o,e,[21,-14,69.43],[43,0,0],[0,68,0],r,ao);for(const i of[-6,18]){for(const n of[74,87])s.box(n,0,i,2.5,627,3,x0);for(let n=-12;n<12;n++)s.beam([75,n*25,i],[88,n*25+26,i],1.66,J0),s.box(81,n*25,i,16,2.1,3,F0),n%3===2&&l.box(88,n*25,i,1.4,1.52,1.27,Rt)}for(const i of[-159,147,255,-307])p(66,i,0,[0,0,-.11],()=>{t.box(24,0,0,51,41,79,x0),t.box(39,0,0,34,34,82,F0);for(let n=0;n<7;n++)s.box(40,n*4-12,41,22,2.1,3,b0);s.box(55,0,0,10,45,74,qe);for(let n=0;n<7;n++)s.box(60,n*5-15,0,3,3,70,F0);for(const n of[-1,1])l.box(59,n*19,36,3.6,3,3.56,Rt)});p(126,250,44,[.42,.404,0],()=>{t.box(0,0,-2,24,34,6,F0);for(let i=0;i<5;i++)for(let n=0;n<3;n++)s.tube(7*(n-1),6*(i-2),2,3,4,b0,8),l.tube(7*(n-1),6*(i-2),4.3,2.31,.7,s0(12507903,18),12)});for(let i=0;i<6;i++){let n=d(54,76),c=d(13,36),h=d(42,97),u=d(127,223);for(let b=0;b<16;b++){const m=v=>[n+Math.sin(Math.PI*v/16)*h,u-v*19,c-4*Math.sin(v*.28)];s.beam(m(b),m(b+1),d(.41,1.05),F0)}}for(const[i,n]of[-244,-165,-91,40,109,187,276].entries()){const c=i%2?42:72;for(const b of[-1,1])s.box(c,n+b*14,84,28.7,1.28,21,x0),s.beam([c-8,n+b*14,96],[c+7,n+b*14,97],.82,J0);s.beam([28,n-26,52],[c,n-19,87],3.7,b0),s.beam([32,n+23,55],[c,n+26,83],3.5,x0);const h=[54,60,52,56,58,51,60][i];f.vessel(c,n,84,12.7,h,[1.571,0,0],i===2||i===5,2);const u=n+h*.5+6.54;s.box(c+4.3,u,78.7,36,1.24,21,F0);for(let b=0;b<9;b++)s.box(c-11.7+b*3.98,u-.71,84.2,.61,1.23,17,b0),b%2===0&&s.tube(c-11.7+b*3.98,u+2.6,90.8,.208,4.82,b===0?qe:ao,6,[1.571,0,0]);for(const b of[2.4,4.76])s.tube(c+4.3,u+b,90.8,.191,32.41,J0,6,[0,1.571,0]);s.hose([[c-18,u-9,74],[c-16,u-5,96],[c-11,u-.32,99.4],[c-4,u+1,93],[c+3,u+2,83]],.534,i%2?qe:_t,6,10),i%3!==1&&(s.box(c+7.31,u+2.93,83.2,8.54,5.21,7.13,J0),s.box(c+6.97,u+3.45,86.9,6.81,2.2,.92,F0),s.box(c+11.31,u+6.4,83.4,1.27,4.51,1.07,b0),l.box(c+11.31,u+8.81,83.4,.921,.511,.92,i===0?At:Rt)),i%2===0&&f.vessel(c+14,n-8,88,7.7,34,[1.571,0,0],!1,0);for(let b=0;b<3;b++)s.hose([[c-9,n-24,87],[c+11,n-35,101+b*2],[c+24,n-23,87+b],[c+31,n+1,44+b],[53,n+8,26+b]],.68+b*.16,b===1?qe:F0,6,10)}for(let i=0;i<3;i++)f.vessel(112,140+i*12,46,5,41,[0,1.571,0],i===1,0),f.vessel(108,-166+i*11,43,4.5,46,[0,1.571,0],!1,0);return t3(f,s,l),f.finish(o,e),t.mesh(o,e.hull),s.mesh(o,e.rail),l.mesh(o,e.lights,!1),o}function d3(a,e){const o=new C0;a.add(o),o.position.set(1640,562,-2610),o.rotation.set(-.21,.072,-.227,"YXZ");const t=new e0(62),s=new e0(41),l=new e0,d=G1(s,l),p=Ue(t,s,l,d.film,d.cells),f=i0(9127),r=56,i=603,n=Z/r;for(let c=0;c<r;c++)p(0,0,0,[0,0,c*n],()=>{const h=c%7===0;for(const m of[-1,1]){t.box(0,i,m*42,69.2,44,42,x0),t.box(0,i+13,m*52,68.69,13,36,c%3===0?_t:b0),s.box(0,i+21,m*65,69,6,14,J0),s.box(0,i-16,m*63,66.2,6,9,F0),s.box(0,i-22,m*40,65.4,14,42,c%7===2?qe:b0),s.box(0,i-30,m*34,66,7,11,Mt),c%4!==0&&l.box(0,i-34,m*37,c%5===0?18:39,1.22,2.64,c%7?s0(13033196,3.3):jo);for(let v=0;v<11;v++)f()<.72&&l.box(v*5.66-28,i-16.6,68.1*m,f(2,4.8),1.67,2,f()<.53?At:I1)}for(let m=0;m<4;m++)s.beam([-34+m*17,i-6,-32],[-17+m*17,i+5,32],3,b0),s.box(m*17-24,i+19,0,3,5,68,F0);for(let m=0;m<11;m++){const v=f(-32,32),w=f(-68,68),z=f(6,35);s.box(v,i+18+z*.5,w,f(3,18),z,f(12,49),f()>.42?x0:b0),m%4===0&&(s.box(v,i+19+z,w,3.6,27,4,F0),l.box(v,i+34+z,w,2.41,2.46,2.5,Rt))}for(let m=0;m<4;m++){const v=f(-28,28);s.box(v,i+1,65,f(3,17),f(12,32),f(8,17),f()>.14?x0:J0)}const u=Math.floor(c/7),b=c%7;if(!h&&b!==[5,2,3,5,0,4,2,4][u]&&!(u===4&&b>3)){const m=u===1||u===6?97:86,v=b===1||b===6?58:64.1,w=b===1||b===6?19:32,z=[14012861,12040889,8619908,12830659,9475222][(u+b)%5];if(t.hull([[63,v*.494,i-w,i+42,.102],[m-9,v*.5,i-w+2,i+36,.146],[m,v*.469,i-w+7,i+32,.16]],z),s.box(0,i+10,m+.6,v*.98,4.8,2.7,x0),s.box(0,i+26,m+1,v*.92,6,2.26,b===3?qe:14606293),b===4||b===2){s.box(-6,i-4,m+1,31,14,3.01,F0);for(let k=0;k<4;k++)s.box(-18+k*8.3,i-4,m+3.72,4.69,11,2.7,J0)}s.beam([-25,i+50,35],[-26,i+29,m],4.2,ao),s.beam([25,i+50,35],[26,i+29,m],4.2,ao)}if(h){t.box(0,i+8,0,57,116,162,x0),t.box(0,i-12,0,48,89,182,b0),t.box(0,i+17,83,37,104,25,_t);for(let v=0;v<8;v++)s.box(0,i+v*8,96,42,3,5,F0);for(const v of[-1,1])s.beam([v*9,73,0],[v*15,i-38,0],10,x0,20),s.beam([v*8,101,107],[v*15,i-39,32],2.43,J0),s.beam([v*8,99,-115],[v*15,i-39,-36],3.18,b0),s.box(v*17,i/2,0,5,452,8,ao);for(let v=0;v<16;v++)s.beam([v%2?12:-12,105+v*28,0],[v%2?-12:12,133+v*28,0],3,b0),v%3===2&&l.box(0,105+v*28,10,4,4,4,jo);d.place(0,i,0,[0,0,0],()=>{if(c===7||c===35||c===42||c===0){const v=c===0||c===35,w=v?236:341,z=v?97:123,k=v?126:44,A=v?117:134,R=v?-.237:.073,S=v?-.711:.27;for(const y of[-1,1]){s.beam([0,0,k*.43],[y*201,A,k],8.4,J0,7),s.beam([0,A-6,k-44],[y*218,A,k],6.24,b0),s.beam([0,A,k],[y*218,A,k],10,ao);const x=y*(v?145:179),g=w*.54,M=[x+Math.sin(S)*Math.sin(R)*g,A+Math.cos(R)*g,k+Math.cos(S)*Math.sin(R)*g];d.array(...M,[R,S+y*.05,0],z,w,v),s.tube(x,A,k,12,27,F0,10,[0,Math.PI/2,0]),s.tube(x+y*9,A,k,13,5,J0,10,[0,Math.PI/2,0])}}d.vessel(0,69,44,19,99,[1.57,0,0],c%3===0,1),d.vessel(9,21,101,14,71,[1.57,0,0],!1,0);for(const v of[-1,1])s.beam([0,96,-12],[v*86,108,-2],6.4,J0,5),s.beam([0,46,0],[v*72,106,0],2.8,b0),d.array(v*71,173,-4,[.49,v*.551,.01],46,115,c%3===0)});const m=c%14===0?1:-1;for(const[v,w]of[185,327,467].entries()){const z=m*(w*.105-5),k=[111,151,90][v];s.tube(0,w,z,18,k,v===1?9869713:12631732,12,[1.471*m,0,0]);for(const A of[-1,1])s.tube(0,w+A*k*.42,z+A*k*.042*m,19,4.4,x0,12,[1.471*m,0,0]);s.box(0,w,z+19*m,7,k*.66,8,v===1?_t:J0,[.099*m,0,0])}s.box(0,i+87,0,31,99,82,J0),s.box(0,i+137,0,14,122,31,x0),s.box(0,i+188,0,3,156,4,J0),l.box(0,i+268,0,4,5,5,Rt)}else c%2===0&&(s.box(0,i,0,16,63,149,x0),l.box(0,i-22,76,4,3,6,jo))});t.barrel(0,0,[[-373,54],[-332,87],[-161,58],[-137,91],[-76,120],[82,117],[145,91],[173,61],[212,59],[249,31]],(c,h)=>c===2||c===7?_t:h%3?x0:b0,36,!0);for(let c=0;c<32;c++)p(0,0,0,[0,0,Z*c/32],()=>{s.box(0,118,0,16,12,130,c%5===0?_t:x0),s.box(0,77,135,8,12,61,b0),s.box(0,59,182,8,12,81,Mt),l.box(0,94,139,c%4===0?4:9,1.7,5,At),l.box(0,124,24,8,2.2,23,I1)});t.barrel(0,0,[[212,46],[225,62],[237,62],[246,47]],b0,32,!0),s.tube(0,0,278,16,100,x0,16),s.tube(0,0,351,4,127,J0,12),l.tube(0,0,416,4.32,7,Rt,12);for(let c=0;c<12;c++)d.place(0,0,0,[0,0,c*Z/12],()=>{d.vessel(0,117,27,14,125,[0,0,0],c===1||c===4,0),d.vessel(0,72,172,10,66,[0,0,0],!1,0)});for(const[c,h]of[[.53,3],[1.89,2],[3.35,3],[5.73,1]])p(0,0,0,[0,0,c],()=>{for(let u=0;u<h;u++){const b=(u-.5*(h-1))*38;s.box(b,121,43,34,29,146,J0),s.box(b,122,126,33,31,54,u===0?ao:b0),s.box(b,138,42,35,8,164,12238005),s.box(b,128,152,23,21,7,F0),s.tube(b,128,159,8,13,J0,9),s.beam([b,81,197],[b,136,98],4,ao)}});return d.finish(o,e),t.mesh(o,e.hull),s.mesh(o,e.rail),l.mesh(o,e.lights,!1),o}function u3(a,e){return{dock:c3(a,e),tower:f3(a,e),wheel:d3(a,e)}}function h3(a){const e=new C0,{dock:o,tower:t,wheel:s}=u3(e,a),l=n3(e,a,{position:[-479,194,-850],rotation:[-.011,-.231,-.099]}),d=r3(e,a,[1845,-639,-2710],[.201,1.13,-.083],1.04);l3(e,a,d,l);const p=s3(e,a);return e.updateMatrixWorld(!0),e.traverse(f=>{f.matrixAutoUpdate=!1,f.matrixWorldAutoUpdate=!1}),{station:e,dock:o,tower:t,wheel:s,docked:l,patrol:d,lab:p}}const fa=[[.016,1.846,-.011,.985,-4.143,21,4.355],[-.078,-1.81,.047,1.297,-3.515,21,1.9],[-1.201,3.141592653589793,0,1.153,-3.82,22,6.115],[-1.15,3.141592653589793,.035,1.132,-3.737,21,3.7],[.019,3.015,.182,1.393,-3.093,.707,.979],[-.043,3.257,-.037,1.475,-3.126,.676,.429]],p3=Ai.clone().invert(),Z0=new Os(0,0,0,"YXZ"),Je=new k0,z1=new k0,ds=L(),mt=L(),ko=L(),da=L(),m3=L(0,1.46,-3.15),Xn=L(.176,.266,.508).add(co),S1=L(),us=new k0,Yn=new E0,x3=L(0,1,0),Zo=a=>a*a*(3-2*a);function v3(a,e,o,t,s){const l=new k0,d=L(),p=L(),f=new k0;let r=!1,i=0,n=0,c=-1,h=0,u=0;const b=()=>{i=n=0,r=!1,c=-1,h=0};let m=!1,v=-1,w=!1,z=0,k=!1,A=0,R=0,S=1;const y=()=>o.battle?-.061+.082*n0.smoothstep(o.altitude,6500,23e3):-.136;function x(){b(),v=-1,w=!1,z=0,k=!!o.lens,k&&(m=!1),o.departed?l.copy(o.orientation).multiply(Je.setFromEuler(Z0.set(y(),0,0))):l.identity(),R=Number(o.departed),S=t.zoom=1,t.pitch=t.yaw=0,A=Number(m)}function g(){if(c>=0||r){r=!1,c=-1,t.pitch=t.yaw=0,t.zoom=1;return}v=-1,w=!1,k&&(A=1,o.lifting=!0),k=!1,m=!m,t.pitch=t.yaw=0,t.zoom=1}function M(T,C){t.inspection=!m&&!k,t.minZoom=v>=0?.42:void 0;const{position:D,orientation:q,velocity:U,boost:V,jolt:j,spin:I,kick:N,vector:P}=o,F=U.length(),E=92e-5+j*.024+V*.0027+.013*N+.009*o.heat,_=(Math.sin(C*.46)+Math.sin(C*.96)*.4)*.0065;e.position.copy(D),e.quaternion.copy(q),Z0.set(_*.59,Math.cos(.61*C)*.003,_*1.47+I.y*.128-P.x*.047),e.quaternion.multiply(Je.setFromEuler(Z0)),A=I0(A+T*(m?1:-1)*1.32,0,1),R+=((o.departed?1:0)-R)*kt(2.95,T),z=I0(z+T*(w?A<.21?.93:0:-1.41),0,1);const O=Zo(z),$=w?n0.lerp(1,t.zoom,n0.smoothstep(z,.244,1)):t.zoom;S+=($-S)*kt(9,T);const K=Zo(A);if(Z0.set(y()+.029*N,0,-I.y*.074),Je.setFromEuler(Z0).slerp(p3,1-R).premultiply(q),o.bank){const J=o.battle?Math.sin(o.bank):o.bank;Je.multiply(f.setFromAxisAngle(ko.set(0,0,1),-J*(.59-.3*Zo(A))))}l.slerp(Je,kt(o.battle?13:9,T)),a.quaternion.copy(l),O>0&&(Z0.set(-.146,-1.73,0),a.quaternion.slerp(Je.setFromEuler(Z0).premultiply(e.quaternion),O)),Z0.set(t.pitch,t.yaw,0),a.quaternion.multiply(Je.setFromEuler(Z0));const G=Math.max(1,1.18/a.aspect),W=Math.min(1,S/.64),B=1-n0.smoothstep(W,.202,1);ds.set(-.69*P.x,6.04-.52*P.y+V*.28,29+V*1.02+N*5.85-.56*P.z).multiplyScalar(Math.max(S,.64)*G).lerp(ko.set(0,0,19.1*G),B).applyQuaternion(a.quaternion),B>0&&ds.addScaledVector(ko.set(0,1.395,-3.062).applyQuaternion(e.quaternion),B),a.position.copy(D).add(ds),o.range<2e4&&s(D,a.position),mt.copy(m3);const Y=I0(t.pitch,-.92,.85),t0=I0(t.yaw,-2.08,2.08),a0=Y*.62,p0=.126*Math.cos(a0)-.11*Math.sin(a0);mt.x-=K*p0*Math.sin(t0),mt.y+=K*(.11*(Math.cos(a0)-1)+.126*Math.sin(a0)),mt.z+=K*(.126-p0*Math.cos(t0)),mt.x-=.044*P.x+.021*I.y,mt.y-=.031*P.y+.012*I.x,mt.z+=.082*N-.042*P.z,mt.applyQuaternion(e.quaternion).add(D),da.set(0,1,0).applyQuaternion(e.quaternion),ko.subVectors(a.position,mt);const H=ko.dot(da);ko.addScaledVector(da,-H);const X=Zo(I0((1-K)/.22,0,1));a.position.copy(mt).addScaledVector(ko,(1-K)*X).addScaledVector(da,(1-K)*H+Math.sin(K*Math.PI)*1.72),Z0.set(I0(t.pitch,-.92,.85)-.127+.019*N,I0(t.yaw,-2.08,2.08),0),z1.setFromEuler(Z0).premultiply(e.quaternion),a.quaternion.slerp(z1,K),Z0.set(.35*E*Math.sin(42*C)+.002*Math.cos(.85*C),E*.29*Math.cos(36*C),E*.28*Math.cos(21*C)),a.quaternion.multiply(Je.setFromEuler(Z0));const Q=n0.lerp(55,74*Math.sqrt(Math.max(.64,S)),K);if(a.fov=I0(Q+Math.min(8.8,F*.0085)+V*5.3+N*7.1,39,101),W<1&&(a.fov=n0.radToDeg(2*Math.atan(Math.tan(n0.degToRad(.5*a.fov))*n0.lerp(W,1,K)))),k&&(a.position.copy(D),a.quaternion.copy(q).multiply(Je.setFromEuler(Z0.set(t.pitch,t.yaw,0))),a.fov=I0((o.lens||58)*S,5,110)),c>=0||h>0){const J=ga[c];if(J){const Et=J.h*Da(J);p.set(J.x,_r+.356,J.z),h===0&&(d.copy(p),u=Et);const q0=kt(8.8,T);d.lerp(p,q0),u+=(Et-u)*q0}h=I0(h+T*(J?A>.84?1.85:0:-2.36),0,1);const o0=Zo(h)*K;p.copy(d),p.y+=.212*(1-n0.smoothstep(Math.abs(p.x),.05,.653));const u0=p.applyQuaternion(e.quaternion).add(D);a.position.lerp(u0,o0),f.setFromEuler(Z0.set(-Math.PI/2+t.pitch,t.yaw,0)).premultiply(e.quaternion),a.quaternion.slerp(f,o0);const P0=Math.max(u,.2488/a.aspect),pe=n0.radToDeg(2*Math.atan(.5*S*P0/.356));a.fov=n0.lerp(a.fov,pe,o0)}if(i=I0(i+T*(r?A>.94&&h===0?1.72:0:-2.63),0,1),n=0,i>0){const J=Zo(i)*K;p.copy(Xn),S1.set(.068,.173,.017).add(co),Yn.lookAt(p,S1,x3),f.setFromRotationMatrix(Yn).multiply(Je.setFromEuler(Z0.set(t.pitch,t.yaw,0))).premultiply(e.quaternion),p.y+=.12*(1-J),a.position.lerp(p.applyQuaternion(e.quaternion).add(D),J),a.quaternion.slerp(f,J),a.fov=n0.lerp(a.fov,n0.radToDeg(2*Math.atan(.312*S/Math.min(1,a.aspect/1.42))),J),us.setFromEuler(Z0.set(Wr(I),0,Kr(I))),S1.set(.017,.183,.044).applyQuaternion(us).add(co),S1.sub(Xn).applyQuaternion(e.quaternion).applyQuaternion(us.copy(a.quaternion).invert()),n=-S1.z}if(v>=0){const[J,o0,u0,P0,pe,O0,Et]=fa[v],q0=O0<1,ee=q0?O0:O0*G;a.quaternion.copy(e.quaternion).multiply(Je.setFromEuler(Z0.set(J,o0,u0))),p.set(0,P0,pe).applyQuaternion(e.quaternion).add(D),z1.setFromEuler(Z0.set(t.pitch,t.yaw,0)),q0||a.quaternion.multiply(z1),a.position.set(0,0,ee).applyQuaternion(a.quaternion).add(p),q0?a.quaternion.multiply(z1):o.range<2e4&&s(D,a.position);const f1=Et*I0(S,.42,1.75)*(q0?G:1);a.fov=n0.radToDeg(2*Math.atan(.5*f1/O0)),n=q0?O0-.156:a.position.distanceTo(p)}else w&&z>.8&&(p.set(0,1.456,-3.025).applyQuaternion(e.quaternion).add(D),n=a.position.distanceTo(p));return a.updateProjectionMatrix(),a.updateMatrixWorld(),K}return{reset:x,toggle:g,insertView(){m||g(),c=-1,r=!r,t.pitch=t.yaw=0,t.zoom=1},get focus(){return n},get aperture(){return v>=0?fa[v][5]<1?.152:3.6:w&&z>.8?n0.smoothstep(z,.8,1)*3.6:n0.smoothstep(i,.25,1)},consoleView(){r=!1,m||g(),c=c===ga.length-1?-1:c+1,t.pitch=t.yaw=0,t.zoom=1},get panel(){return v>=0?"Crew  "+(v+1)+" / "+fa.length:r?"Flight controls":ga[c]?.name},crewView(T){b(),k&&(o.lifting=!0),v=T??(v===fa.length-1?-1:v+1),k=m=w=!1,z=A=0,t.yaw=t.pitch=0,S=t.zoom=1},get portrait(){return v},inspect(){b(),v=-1,k&&(o.lifting=!0),k=m=!1,w=!w,t.yaw=t.pitch=0,t.zoom=w?.054:1},get wing(){return w||v>=0},survey(){b(),v=-1,w=!1,z=0,k=!k,k||(o.lifting=!0),m=!1,S=t.zoom=1,A=0},get nose(){return k},step:M,get cabin(){return m},get aligned(){return R}}}const _1=document.querySelector("#space"),nn=_1.getContext("webgl2",{powerPreference:"high-performance",alpha:!1});if(!nn)throw document.querySelector("#loading small").textContent="WebGL 2 is unavailable. Enable hardware acceleration and reload the demo.",new Error("WebGL 2 required");const Vo=!!nn.getExtension("EXT_clip_control"),B0=new $i({canvas:_1,context:nn,reversedDepthBuffer:Vo,logarithmicDepthBuffer:!Vo,powerPreference:"high-performance"});B0.info.autoReset=!1;const te=new ur(55,1,.035,22e5),Ve=new Hs,b3=new Oi;async function Ha(a){const e=await(await fetch(a)).arrayBuffer(),o=new Uint8Array(e);return o[0]!==31||o[1]!==139?e:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const g3=Ha(K2).then(Ti),y3=Ha(G2),w3=fetch(W2).then(a=>a.arrayBuffer()),rn=location.hash==="#chase"&&!document.body.dataset.demo,Zn=Ha(rn?tc:n2),M3=Ha(J2),k3=fetch(ec).then(a=>a.arrayBuffer()),z3=Promise.all(Array.from(document.querySelectorAll("[data-planet]"),a=>b3.loadAsync(a.href))),Wa=Ri(),N1=pc(B0),fo=await z3.catch(a=>{throw document.querySelector("#loading small").textContent="Planet textures could not load. Check the local files and reload the demo.",a}),L0=Ci(Wa,N1.shadowSize,Vo,fo[9],fo[10]),Xr=await g3,Yr=h2(Xr),r0=new rr(Yr),it=p2(Wa,fo[0]);it.params.cumulus={value:v2()};const Wt=Pc(B0,te,Vo,it.params),ln=Mc(it,fo[1],fo[2],fo[11],await w3),Fo=H2(Ve,it.params,Xr,fo.slice(3,9).concat(fo.slice(12))),cn=g2(Fo.uniforms);L0.setMeter(cn.texture);Ve.add(ln);const{station:Le,lab:F1}=h3(L0);Ve.add(Le);const Y0=new C0;Ve.add(Y0);const o1=Xl(Y0,L0);Wt.installPane(o1.windshield);const ct=Jc(Y0,L0);L0.railLight(B0,ct.breakers);L0.reading.prepare(B0,ct.trimParts,ct.breakers);Q2(Le,Y0,ct.home,await k3);X2(Le,Y0,ct.home,await M3);Z2(Le,await y3);const js=cc(B0,Y0,ct,o1.windshield,Wt.pits,L0.visor),Fs=f2(Y0,Wa),S3=lc(o1,Wa,L0),Zr=Fe.clone(),A3=L(0,0,-1e3),T3=F1.localToWorld(Pa(0,-29.5,6.2));function Jr(){Zr.copy(Fe);const a=Le.visible;Le.visible=!0,L0.yard.draw(B0,Le,A3),Le.visible=a,L0.lab.draw(B0,F1,F1.position),L0.bench.draw(B0,F1,T3)}Jr();it.update(r0,Y0.position,0);Fo.update(r0);const ei=rc(B0,Ve,Y0,L0,it.params,Vo);ei.init();const R3=B0.compileAsync(ct.home,te,Ve),ti=tr(Le),uo=Le.clone();uo.traverse(a=>{a.matrixWorldAutoUpdate=!0});uo.matrixAutoUpdate=!0;uo.visible=!1;Ve.add(uo);const C3=L(),wa=L(),Jn=new Ua,er=new E0,hs=new ja(L(),10600);function P3(a){const e=uo.position.copy(r0.position).negate();a&&e.add(a);const o=e.lengthSq();if(o<26e3**2)return!0;if(a&&(er.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Jn.setFromProjectionMatrix(er,te.coordinateSystem,te.reversedDepth),hs.center.copy(e),!Jn.intersectsSphere(hs)))return!1;wa.subVectors(_s,r0.position);const t=n0.clamp(e.dot(wa)/o,0,1);return C3.copy(e).multiplyScalar(t).distanceTo(wa)>Qe-hs.radius}const i1=Pi(_1,a=>yt.run(a),r0),He=v3(te,Y0,r0,i1.look,ti.clip),Ea=Le.children.slice(),Ka=new C0;Ve.add(Ka);const D3=hc(Ka,L0,Ea),E3=ic(B0,Ve,F1,Y0,Ka,L0.shields),qa=fc(),bt=rn?Di(Ve,B0,L0,N1,Vo,r0,qa,await Zn,Le):s2(Ve,B0,L0,N1,Vo,r0,qa,await Zn,Y0,ln,it.params,()=>{i1.reset(),He.reset(),Wt.cut()}),yt=ac(r0,He,qa,i1,Wt.cut,bt);await R3;function q3(){const a=new rr(Yr);a.heat=1,a.altitude=a.clearance=12,ct.show(1,a,0,Ea),te.position.set(0,1.4,-3),te.updateMatrixWorld(),Fs(a,0,1),L0.project(B0,Y0,!0),js(1),Wt.resize(224,126,N1.samples),it.params.cartesian.value.set(0,684e3),Fo.update(a),it.params.altitude.value=12,cn.read(B0),Fo.reflect(B0,te),Wt.render(Ve,0,1,i1.look,null,.62,1),js(0),ct.show(0,r0,0,Ea),Fs(r0,0,0),Fo.update(r0),it.update(r0,Y0.position,0),Wt.cut()}q3();(rn||location.hash==="#defense"||location.hash==="#battle"||document.body.dataset.start==="battle")&&yt.run("battle");const j3=mc(te,Wt,ln,N1);let Lt=0,ps=0,ua=0,Ls=!1;const ha=1/120;window.addEventListener("resize",()=>{Ls=!1});window.framesDrawn=0;function Us(a){const e=ps?Math.min(.0667,(a-ps)*.001):0;if(ps=a,yt.paused||j3(e),yt.paused&&Ls){requestAnimationFrame(Us);return}Ls=yt.paused,B0.info.reset();const o=i1.read(e);if(!yt.paused)for(Lt+=e,ua+=e;ua>=ha;){if(r0.battle){if(bt.step(ha,o),bt.readout.complete){yt.run("finish"),ua=0;break}}else r0.step(ha,o,ti.contact);ua-=ha}const t=r0.range<26e3;Ka.visible=Le.visible=t;const s=r0.battle?bt.readout.route.yard:null;t&&D3(Lt,r0.velocity.length(),r0.velocity);const l=He.step(e,Lt);if(t||(te.position.sub(r0.position),Y0.position.set(0,0,0),te.updateMatrixWorld()),bt.update(te),uo.visible=!t&&(!r0.battle||!!s)&&P3(s),it.update(r0,Y0.position,Lt),Fo.update(r0),(t||uo.visible)&&Zr.distanceToSquared(Fe)>1e-5&&Jr(),L0.setAir(r0),s&&uo.visible){L0.shared.origin.value.sub(s),L0.shared.passage.value.x=n0.smoothstep(L0.shared.origin.value.length(),6900,7900);const p=wa.subVectors(s,_s),f=Math.sqrt(1-Qe**2/p.lengthSq());L0.shared.yardSunlight.value=n0.smoothstep(Fe.dot(p.normalize())+f,-.006,.006)}E3(r0.position,Fe),L0.reading.follow(Y0,yt.reading);const d=te.fov<33||He.portrait>=0;He.nose||ct.show(l,r0,Lt,r0.battle?bt.readout:Ea,d),L0.glass.uniforms.visibility.value=1-n0.smoothstep(l,.71,.93),o1.verniers(r0,Lt),S3(Lt,r0),Fs(r0,Lt,l),Y0.visible=!He.nose&&!(r0.battle&&bt.readout.respawn),Y0.visible&&(ei.take(r0.position),o1.canopy.visible=!0,L0.project(B0,Y0,l>.43||d),o1.canopy.visible=l<.934,r0.altitude<24500&&cn.read(B0),js(l,d&&l<.888),ct.selectRacks(te)),Fo.reflect(B0,te,bt.mirror),Wt.render(Ve,Lt,l,i1.look,t?null:r0.position,He.focus,He.aperture),qa.update(r0,l,yt.paused),yt.update(te,l),window.framesDrawn||document.querySelector("#loading").remove(),window.framesDrawn++,(window.framesDrawn%16===1||r0.battle&&bt.readout.complete)&&(window.stats={...bt.stats(),draws:B0.info.render.calls,triangles:B0.info.render.triangles,speed:r0.velocity.length(),height:r0.altitude,clearance:r0.clearance,air:r0.air,heat:r0.heat,route:r0.routeTime,guided:r0.guided,orientation:r0.orientation.toArray(),position:r0.position.toArray(),resolution:[_1.width,_1.height],portrait:He.portrait,camera:He.cabin?"interior":He.wing?"wing":He.nose?"survey":"chase"}),requestAnimationFrame(Us)}requestAnimationFrame(Us);
