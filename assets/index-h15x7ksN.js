import{r as u0,v as q,l as ro,t as Oo,a as ft,b as io,d as P1,s as le,w as Ne,h as _e,i as Q0,c as me,e as at,m as Wo,f as Ho,o as Ko,g as Go,j as Va,k as Ba,n as $o,T as $,P as Z,p as e0,q as At,u as ga,x as Gt,y as $t,z as Yt,A as Xt,B as L1,C as Yo,D as Xo,E as F1,F as q1,G as Ce,H as oe,I as lo,J as Oa,K as U1,L as N1,M as _1,N as j1,O as I1}from"./formation-DvEMq5nc.js";import{K as w0,bH as Re,D as dt,k as B0,h as Ee,i as A0,cw as Wa,cg as T0,ch as ia,cj as i0,o as L0,ai as St,V as Bt,x as mo,aU as vo,c6 as V1,y as B1,L as xo,z as la,av as O1,f as V0,a as G0,am as wt,O as Ot,aM as ca,cl as bo,cx as fa,H as kt,C as go,M as $0,cf as Qe,co as _t,cn as Ve,cr as yo,F as da,cq as W1,cy as H1,d as Ha,P as Ka,ah as ya,cz as K1,bI as G1,az as ua,U as wo,ck as Mo,X as ha,g as Ga,aD as $a,u as Ya,J as $1,B as Y1,cA as X1,cm as Z1,cB as pa,ci as O0,q as Q1,cC as J1,cD as es,ct as ts,c5 as Xa,cE as os}from"./three-core-CIaRHrjG.js";import{W as ma,a as as}from"./three-renderer-CGFbzGMq.js";import"./spatial-index-C85vanq0.js";(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const w of o)if(w.type==="childList")for(const b of w.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&t(b)}).observe(document,{childList:!0,subtree:!0});function s(o){const w={};return o.integrity&&(w.integrity=o.integrity),o.referrerPolicy&&(w.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?w.credentials="include":o.crossOrigin==="anonymous"?w.credentials="omit":w.credentials="same-origin",w}function t(o){if(o.ep)return;o.ep=!0;const w=s(o);fetch(o.href,w)}})();function ss(){const i=[],l=[],s=[];function w(g,m){const n=i.length/3;for(let a=0;a<=38;a++){const e=a/38,r=e*e;for(let u=0;u<=62;u++){const f=u/62,p=f*Math.PI*2;let d,c,x;if(g)if(g===1){const z=2.01+7.22*f,v=-5.31+.941*(z-1.91)+.068*(z-5.5)**2;d=m*(z+r*(.49+3.79*f)),c=-.63-.096*(z-4)+.05*Math.pow(Math.max(0,z-7.2),2),c+=Math.sqrt(r)*4.12+1.63*r,x=v+16.1*r}else{const z=.029+(1.24+r*.96)*Math.sqrt(r);d=m*(9.06+3.9*r)+Math.cos(p)*z,c=-.52+Math.sin(p)*z+.67*r,x=2.57+19.3*r}else{const z=Math.sqrt(r)*3.51+4.32*r;d=z*Math.cos(p)*(1+.43*r),c=-.153+z*Math.sin(p)*(.84-.14*r),x=-11.02+28.47*r}if(i.push(d,c,x),l.push(f,r,g),u<62&&a<38){const z=n+a*63+u;s.push(z,z+1,z+62+1,z+1,z+62+2,z+62+1)}}}}w(0,0);for(const g of[-1,1])w(1,g),w(2,g);const b=new Ee;return b.setAttribute("position",new A0(i,3)),b.setAttribute("flow",new A0(l,3)),b.setIndex(s),b.computeVertexNormals(),b}const ns=`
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
}`,rs=`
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
}`;function is(i){const l=new Ee,s=[],t=[],o=u0(672);for(let b=0;b<198;b++){const g=b%2?1:-1,m=o(2.76,9.3),n=o(.5,1.2),a=-4.6+(m-1.91)*.98,e=o(-.68,-.3);s.push(m*g,e,a,m*g,e,a);const r=o();for(let u=0;u<2;u++)t.push(r,n,u)}l.setAttribute("position",new A0(s,3)),l.setAttribute("spin",new A0(t,3));const w=new w0({uniforms:i,transparent:!0,depthWrite:!1,blending:Re,vertexShader:`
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
 }`});return new Wa(l,w)}function ls(i,l){const s={noise:{value:l},time:{value:0},heat:{value:0},cabin:{value:0}},t=new w0({uniforms:s,vertexShader:ns,fragmentShader:rs,transparent:!0,side:dt,forceSinglePass:!0,blending:Re,depthWrite:!1}),o=new B0(ss(),t);return o.add(is(s)),i.add(o),o.visible=!1,function(b,g,m){o.visible=b.heat>.071,s.heat.value=b.heat,s.time.value=g,s.cabin.value=m}}const c0=i0.clamp,je=(i,l)=>1-Math.exp(-i*l),Za=new T0().setFromEuler(new ia(.274,-.455,.035,"YXZ")),wa=new T0,Eo=new T0,pt=q(),xe=q(),mt=q(),Y0=q(),Qa=482,Ja=524;function Co(i,l,s,t,o){const w=Math.min(t*.43,o*.413),b=Math.hypot(l,s),g=c0((b/w-.066)/.934,0,1),m=g*(.39+.61*g)/Math.max(.001,b);i.dx=l*m,i.dy=s*m}class e1{constructor(l){this.world=l,this.up=q(),this.position=q(),this.orientation=new T0,this.velocity=q(),this.spin=q(),this.vector=q(),this.angular=q(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(Za),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=0,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(l,s,t){this.world&&(s=this.world.drive(this,s,l));const{position:o,orientation:w,velocity:b,spin:g}=this,{pitch:m,yaw:n,roll:a,x:e,y:r,thrust:u,brake:f,boost:p}=s;(e||r||u||m||n||a||p)&&(this.departed=!0,this.lens&&(e||r||u||p)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+l*20)),this.jolt*=Math.exp(-5*l);const d=p&&!f?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*l)+Math.max(0,d-this.boost)*l*15),this.boost+=(d-this.boost)*je(d?7.1:4.8,l);const c=1/(1+Math.max(0,b.length()-445)*49e-5);pt.set(m*1.028*c,n*1.01*c,a*1.81*Math.sqrt(c));const x=s.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(x){const S=i0.smoothstep(this.air,.009,.37);mt.copy(this.up).applyQuaternion(Eo.copy(w).invert());const h=S*i0.smoothstep(Math.hypot(mt.x,mt.y),.12,.52),k=Math.atan2(mt.x,mt.y)-this.bank,M=this.bank+h*Math.atan2(Math.sin(k),Math.cos(k));!a&&h>0&&(this.bank=Math.atan2(Math.sin(M),Math.cos(M)));const R=(this.battle?1.45:1.1)*c*(1-.32*S),D=m*R+h*(1-i0.smoothstep(Math.abs(m),0,.21))*c0(mt.z*1.16,-.57,.57),P=n*R,C=c0(n*(1.57-.58*S)-e*(.47-.16*S),-1.49,1.49)-M,F=a?a*2.18:c0(Math.atan2(Math.sin(C),Math.cos(C))*4.56,-2.86,2.86);pt.set(Math.cos(this.bank)*D+Math.sin(this.bank)*P,Math.cos(this.bank)*P-Math.sin(this.bank)*D,F)}this.angular.subVectors(pt,g).clampScalar(-1,1),g.lerp(pt,je(f?13:8.85,l)),x&&!a?this.bank=c0(this.bank+g.z*l,-Math.PI,Math.PI):this.bank=0;const z=g.length();if(z>1e-5&&(wa.setFromAxisAngle(pt.copy(g).divideScalar(z),z*l),w.multiply(wa).normalize()),x){const S=Math.cos(g.z*l),h=Math.sin(g.z*l);g.set(S*g.x+h*g.y,S*g.y-h*g.x,g.z)}const v=p?1:u,y=this.battle?293:157;if(Eo.copy(w).invert(),xe.copy(b).applyQuaternion(Eo),Y0.set(e,r,-v).clampLength(0,1),f)Y0.copy(xe).multiplyScalar(-4.25).clampLength(0,179);else if(this.assist||this.guided){const S=this.battle?113+Math.min(490,1.29*Math.abs(xe.z)):65+Math.min(430,.62*Math.abs(xe.z)),h=(e*68-xe.x)*2.24+g.y*xe.z,k=(r*68-xe.y)*2.24-g.x*xe.z,M=Math.min(1,S/Math.max(.001,Math.hypot(h,k)));Y0.x=h*M,Y0.y=k*M,Y0.z=c0((Y0.z*(v<0?92:y+(Qa-y+5480*this.travel)*this.boost)-xe.z)*1.28,-(this.battle?149:76)-115*this.boost-74*this.kick,(this.battle?131:76)+154*this.travel)}else Y0.x*=48,Y0.y*=48,Y0.z*=61+125*this.boost+54*this.kick;this.vector.lerp(pt.set(Y0.x/57,Y0.y/57,Y0.z/180).clampScalar(-1,1),je(13,l));const A=c0(-Y0.z/103+Math.max(0,-xe.z)*.00182,0,1.24);this.throttle+=(A-this.throttle)*je(A>this.throttle?9.4:5.4,l),b.addScaledVector(Y0.applyQuaternion(w),l),this.world?.atmosphere(this,l);const T=Ja+5610*this.travel;b.lengthSq()>T*T&&b.setLength(T),b.lengthSq()<1e-4&&b.setScalar(0),o.addScaledVector(b,l),this.range<2e4&&t?.(this),this.world?.contact(this)}}function cs(i,l){const s=new Set,t={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},o={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0},w=new L0;let b=0,g=0;const m=new L0;let n=!1;const a=c=>Number(s.has(c)),e=()=>{s.clear(),n=!1,b=g=0,Object.assign(o,{drag:!1,orbit:!1,dx:0,dy:0}),i.style.cursor=""},r={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",c=>{c.ctrlKey||c.metaKey||c.altKey||c.target.tagName==="BUTTON"&&["Space","Enter"].includes(c.code)||((r[c.code]||c.code.startsWith("Arrow")||c.code==="Space")&&c.preventDefault(),!c.repeat&&(s.add(c.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","KeyF","Space","ShiftLeft","ShiftRight"].includes(c.code)||c.code.startsWith("Arrow"))&&l("takeover"),r[c.code]&&l(r[c.code])))}),window.addEventListener("keyup",c=>s.delete(c.code)),window.addEventListener("blur",e),i.addEventListener("contextmenu",c=>c.preventDefault());const u=()=>{o.dx=o.dy=0};i.addEventListener("pointerleave",()=>{o.drag||u()}),i.addEventListener("pointerenter",c=>{n=!!c.relatedTarget?.closest?.("button,#panel"),n&&(m.set(c.clientX,c.clientY),u())}),i.addEventListener("pointerdown",c=>{!c.isPrimary&&c.pointerType!=="touch"||(n=!1,i.setPointerCapture(c.pointerId),o.orbit=c.button!==0||c.altKey,o.orbit||(l("takeover"),c.pointerType!=="touch"&&(Co(o,c.clientX-innerWidth*.5,c.clientY-innerHeight*.5,innerWidth,innerHeight),s.add("Primary"))),o.orbit&&u(),o.drag=!0,w.set(c.clientX,c.clientY),i.style.cursor=o.orbit?"grabbing":"crosshair")}),i.addEventListener("pointermove",c=>{if(!o.drag&&c.pointerType==="touch"||o.drag&&!i.hasPointerCapture(c.pointerId))return;const x=c.clientX-w.x,z=c.clientY-w.y;if(o.orbit)o.yaw-=x*.0062,o.pitch=c0(o.pitch-z*.0062,-1.48,1.48),w.set(c.clientX,c.clientY);else if(c.pointerType==="touch")o.dx=c0(x/134,-1,1),o.dy=c0(z/134,-1,1);else{const v=c.clientX-innerWidth*.5,y=c.clientY-innerHeight*.5;if(n){const A=Math.hypot(c.clientX-m.x,c.clientY-m.y);if(A<64){const T=i0.smoothstep(A,7,64);Co(o,v*T,y*T,innerWidth,innerHeight);return}}n=!1,Co(o,v,y,innerWidth,innerHeight)}}),i.addEventListener("pointerup",()=>s.delete("Primary")),i.addEventListener("pointercancel",()=>s.delete("Primary")),i.addEventListener("lostpointercapture",c=>{s.delete("Primary"),(o.orbit||c.pointerType==="touch")&&u(),o.drag=o.orbit=!1,i.style.cursor=""}),i.addEventListener("wheel",c=>{c.preventDefault(),o.zoom=c0(o.zoom*Math.exp(c.deltaY*(o.zoom<.64?.00149:72e-5)),o.minZoom??(o.inspection?.035:.64),1.75)},{passive:!1});const f=document.querySelector("#pad"),p=c=>{const x=f.getBoundingClientRect();b=c0((c.clientX-x.left-x.width/2)/37,-1,1),g=c0((x.top+x.height/2-c.clientY)/37,-1,1),f.firstElementChild.style.transform="translate("+b*33+"px,"+-g*33+"px)"};f.addEventListener("pointerdown",c=>{l("takeover"),f.setPointerCapture(c.pointerId),p(c)}),f.addEventListener("pointermove",c=>{f.hasPointerCapture(c.pointerId)&&p(c)}),f.addEventListener("lostpointercapture",()=>{b=g=0,f.firstElementChild.style.transform="none"});for(const c of document.querySelectorAll("[data-hold]"))c.addEventListener("pointerdown",x=>{l("takeover"),c.setPointerCapture(x.pointerId),s.add(c.dataset.hold)}),c.addEventListener("lostpointercapture",()=>s.delete(c.dataset.hold));function d(c){const x=t;return x.coordinated=!0,x.firing=!!a("Primary"),x.x=b||a("KeyD")-a("KeyA"),x.y=a("Space")-a("KeyF"),x.thrust=g||a("KeyW")-a("KeyS"),x.roll=a("KeyQ")-a("KeyE"),x.pitch=a("ArrowUp")-a("ArrowDown")||-o.dy,x.yaw=a("ArrowLeft")-a("ArrowRight")||-o.dx,x.boost=!!(a("ShiftLeft")||a("ShiftRight")),x.brake=!!a("KeyX"),o.orbit||(o.yaw=Math.atan2(Math.sin(o.yaw),Math.cos(o.yaw))*Math.exp(-5*c),o.pitch*=Math.exp(-5*c)),x}return{read:d,look:o,reset:e,neutral:u}}const{smoothstep:Do}=i0,Je=q(),Po=q(),fs=q(),Lo=new T0,Zt=[[10,P1-1940,-246],[31,89500,-1010],[85,38200,-920],[115,14900,-565],[144,5050,-202],[162,2120,-168],[180,112,0]];function ds(i,l){for(let s=1;s<Zt.length;s++){const[t,o,w]=Zt[s-1],[b,g,m]=Zt[s];if(i>b&&s!==Zt.length-1)continue;const n=b-t,a=c0((i-t)/n,0,1);l.alt=o+(g-o)*a*a*(3-2*a)+n*a*(1-a)*((1-a)*w-a*m),l.slope=6*a*(1-a)*(g-o)/n+(1-4*a+3*a*a)*w+a*(3*a-2)*m;return}}const Zo={x:0,y:0,pitch:0,yaw:0,roll:0,thrust:0,brake:!1,boost:!1};function us(i){const l=io(),s=io(),t={...Zo,boost:!0};function o(n){ro(n.position,l),n.altitude=l.height,n.elevation=l.height>6e3?0:Math.max(0,Oo(i,l.x,l.y)),n.clearance=n.altitude-n.elevation,n.up.copy(l.up),n.downrate=-n.velocity.dot(l.up),n.air=Math.exp(-Math.max(0,n.altitude)/5900),n.range=n.position.length(),n.travel=n.battle?0:Do(n.range,4800,16e3)}function w(n,a,e){let r=0;for(let u=0;u<=16;u++){const f=u*.27*e;ro(fs.copy(n.position).addScaledVector(a,f),s),r=Math.max(r,Oo(i,s.x,s.y)-.245*f)}return r+Do(r,0,165)*58}function b(n,a,e){if(o(n),!n.guided)return a;const r=n.routeTime+=e;if(r<10)return{...Zo,boost:!0};const{up:u,ahead:f,right:p,height:d}=l,c=n.velocity.length();ds(r,l);const x=c0((r-130)/44,0,1)*Math.PI*2,z=.228*Math.sin(x)*Math.sin(x*.5),v=.051*Math.sin(x)*Math.sin(x*.5);Je.copy(f).multiplyScalar(Math.cos(v)).addScaledVector(p,Math.sin(v));const y=d<5300?w(n,Je,c)+110:0,A=Math.max(l.slope+(l.alt-d)*.62,(y-d)*1.46),T=c0(A/Math.max(440,c),-.72,.65);return Je.multiplyScalar(Math.sqrt(1-T*T)).addScaledVector(u,T),Lo.copy(n.orientation).invert(),Je.applyQuaternion(Lo),Po.copy(u).applyQuaternion(Lo),t.yaw=c0(-Math.atan2(Je.x,-Je.z)*3.1,-.66,.66),t.pitch=c0(Math.asin(c0(Je.y,-1,1))*3.1,-.67,.67),t.roll=c0((Math.atan2(-Po.x,Po.y)+z)*1.62,-.48,.48),t}function g(n,a){if(!n.travel)return;const e=n.velocity.length(),r=n.air,u=.00115*r*e*e*n.travel;n.drag=u,e>.001&&n.velocity.multiplyScalar(1/(1+u*a/e));const f=Math.min(1,Math.sqrt(r)*Math.pow(e/3760,3)*6);if(n.heat+=(f-n.heat)*je(f>n.heat?1.65:.34,a),!n.assist&&!n.guided&&n.velocity.addScaledVector(n.up,-7.48*a*(ft/(ft+n.altitude))**2*n.travel),n.clearance<4200&&n.assist&&!n.guided){const p=-n.velocity.dot(n.up);if(p>0){const d=Math.sqrt(610*Math.max(0,n.clearance-35));p>d&&n.velocity.addScaledVector(n.up,Math.min(p-d,360*a))}}}function m(n){o(n);const a=n.lens?Math.max(n.minClearance,1+21*Do(n.velocity.length(),0,54)):22;if(n.clearance>=a)return;const e=-n.velocity.dot(n.up);n.position.addScaledVector(n.up,a-n.clearance),e>0&&n.velocity.addScaledVector(n.up,e*1.04),e>10&&(n.jolt=Math.min(1,e/110)),o(n)}return{drive:b,atmosphere:g,contact:m,survey:o,data:i}}function hs(i,l){const s=io(),t=q();l.wrapS=l.wrapT=St;const o=le.clone(),w={climate:{value:new Bt(1,1,0,0)},terrainBase:{value:t},planetUp:{value:s.up},mapEast:{value:s.right},mapNorth:{value:s.ahead},cartesian:{value:new L0},terrainTime:{value:0},altitude:{value:0},noise:{value:i},solar:{value:le},weather:{value:l},heating:{value:0},engagement:{value:0},exposure:{value:0}};function b(g,m,n){ro(g.position,s),t.copy(m),w.cartesian.value.set(s.x,s.y),w.altitude.value=s.height,w.terrainTime.value=n,w.heating.value=g.heat,w.engagement.value=+!!g.battle,w.exposure.value=g.ev,g.light?le.copy(g.light):le.copy(o),w.climate.value.fromArray(g.climate)}return{params:w,frame:s,update:b}}const So=`
vec3 groundLight(float sourceHeight) {
  float twilight=smoothstep(-.232,.023,sourceHeight);
  return mix(vec3(.113,.139,.197),vec3(1.),twilight);
}
vec3 nightAir(float sourceHeight) {
  return vec3(.008,.013,.028)*(1.-smoothstep(-.205,.013,sourceHeight));
}
`,Be=`
${So}
const float R=${ft.toFixed(5)};
uniform vec4 climate;
uniform vec3 terrainBase,planetUp,mapEast,mapNorth,solar;
uniform vec2 cartesian;
uniform float terrainTime,altitude,heating;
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
    scatter=mix(scatter,mix(gradient,pale,horizon)+.274*hot,highFlight);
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
    col=mix(col,color*trans+orbital,orbit);
  }
  return mix(color,col,visible);
}
`;function ps(){const s=new Uint8Array(2304),t=new Float64Array(2304),o=new Uint8Array(2304),w=u0(21558),b=[];for(let e=-6;e<=6;e++)for(let r=-6;r<=6;r++)b.push([r+48,e+48,Math.exp(-(r*r+e*e)/(2*1.44*1.44))]);function g(e,r){s[e]=r;const u=e%48,f=Math.floor(e/48),p=r?1:-1;for(const[d,c,x]of b)t[(u+d)%48+48*((f+c)%48)]+=p*x}function m(e){let r=-1,u=-1/0;for(let f=0;f<2304;f++){if(s[f]!==e)continue;const p=e?t[f]:-t[f];p>u&&(u=p,r=f)}return r}const n=2304/8;for(let e=0;e<n;){const r=Math.floor(w(0,2304));s[r]||(g(r,1),e++)}for(let e=0;e<2304;e++){const r=m(1);g(r,0);const u=m(0);if(g(u,1),r===u)break}const a=s.slice();for(let e=n-1;e>=0;e--){const r=m(1);g(r,0),o[r]=Math.floor(256*e/2304)}for(let e=0;e<2304;e++)a[e]&&g(e,1);for(let e=n;e<2304;e++){const r=m(0);g(r,1),o[r]=Math.floor(256*e/2304)}return new mo(o,48,48,vo)}let vt;function ms(){return vt||(vt=ps(),vt.wrapS=vt.wrapT=St,vt.needsUpdate=!0),vt}function vs(){const l=new Float32Array(2097152),s=u0(91567);for(let m=4;m<=128;m*=2){const n=Float32Array.from({length:m**3},()=>s(-1,1)),a=new Int32Array(128),e=new Int32Array(128),r=new Float32Array(128);for(let p=0;p<128;p++){a[p]=Math.floor(p*m/128),e[p]=(a[p]+1)%m;const d=p*m/128-a[p];r[p]=d*d*(3-2*d)}let u=0;const f=.58*(4/m)**.59;for(let p=0;p<128;p++)for(let d=0;d<128;d++){const c=m*(m*a[p]+a[d]),x=m*(m*a[p]+e[d]),z=m*(m*e[p]+a[d]),v=m*(m*e[p]+e[d]);for(let y=0;y<128;y++){const A=a[y],T=e[y],S=r[y],h=n[c+A]+S*(n[c+T]-n[c+A]),k=n[x+A]+S*(n[x+T]-n[x+A]),M=n[z+A]+S*(n[z+T]-n[z+A]),R=n[v+A]+S*(n[v+T]-n[v+A]);l[u++]+=f*((h+r[d]*(k-h))*(1-r[p])+(M+r[d]*(R-M))*r[p])}}}const t=new Float32Array(l.length),o=128/8,w=127;for(let m=0;m<8;m++)for(let n=0;n<8;n++)for(let a=0;a<8;a++){const e=o*(a+s(.03,.97)),r=o*(n+s(.03,.97)),u=o*(m+s(.03,.97)),f=o*s(.635,.918),p=1/(f*f);for(let d=Math.ceil(u-f);d<=u+f;d++){const c=1-(u-d)*(u-d)*p;for(let x=Math.ceil(r-f);x<=r+f;x++){const z=c-(r-x)*(r-x)*p;if(z<=0)continue;const v=((d&w)*128+(x&w))*128;for(let y=Math.ceil(e-f);y<=e+f;y++){const A=v+(y&w);t[A]=Math.max(t[A],z-(e-y)*(e-y)*p)}}}}const b=new Uint8ClampedArray(2*l.length);for(let m=0,n=0;m<128;m++)for(let a=0;a<128;a++){const e=(m*7+21&w)*128*128+(3*a+2&w)*128;for(let r=0;r<128;r++,n++){const u=e+(3*r+35&w),f=Math.min(255,Math.max(0,128+244*l[u]));b[2*n]=Math.floor(128+244*l[n]),b[2*n+1]=255*(.383*t[n]+.411*t[u])+.206*f}}const g=new V1(new Uint8Array(b.buffer),128,128,128);return g.format=B1,g.wrapS=g.wrapT=g.wrapR=St,g.generateMipmaps=!0,g.minFilter=xo,g.magFilter=la,g.needsUpdate=!0,g}const ko=`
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
`,xs=`
${Be}
${ko}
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
`;function t1(i,l,s,t,o){const w={...i,depth:{value:l},threshold:{value:ms()},logRange:t,clipAB:o,screenHeight:{value:512},pixelStep:{value:0},detailBudget:{value:0},guard:{value:new L0},basis:{value:new O1},slope:{value:new L0},from:{value:new V0}};return new w0({uniforms:w,vertexShader:s,fragmentShader:xs,depthTest:!1,depthWrite:!1})}const ut=`
uniform sampler2D heights,vegetation;
uniform highp sampler2DArray contours;
const vec2 extent=vec2(${Ne}.,${_e}.);
const vec2 finer=vec2(${Q0.width}.,${Q0.height}.);
const float join=${me.blend}.;
vec2 alpineCoord(vec2 xy){return (xy-vec2(${me.west}.,${me.north}.))/vec2(${me.step}.,-${me.step}.);}
const vec2 ratio=vec2(${Q0.scale});
vec2 insetCoord(vec2 address){
  vec2 p=1.-abs(fract(address*.5)*2.-1.);
  return ((p*extent-.5)-vec2(${Q0.origin}))*ratio;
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
const float span=${at}.;
vec4 mapPhase(vec2 a){
  float c=mix(${Wo},a.x,${Ho});
  return vec4(.8125*a.y+1.68*c,1.32*c-.5*a.y,.25*a.y-.89*c,1.75*a.y+2.28*c);
}
// Transform slopes from image coordinates to the east/north tangent
// frame. The Jacobian is smooth enough to interpolate on the terrain grid.
vec4 mapGradient(vec2 p){
  vec2 a=(p+vec2(${Ko}.,${Go}.))*(3.14159265359/span);
  vec4 k=cos(mapPhase(a))*vec4(.153,.113,.148,-.053)*3.14159265359;
  vec2 dx=vec2(1.,0.)+${Ho}*vec2(1.68*k.x+1.32*k.y,-.89*k.z+2.28*k.w);
  vec2 dy=vec2(0.,1.)+vec2(.8125*k.x-.5*k.y,.25*k.z+1.75*k.w);
  return vec4(dx,dy/max(.1,cos(p.x/R)));
}
vec3 mapping(vec2 p){
  p+=vec2(${Ko}.,${Go}.);
  vec2 a=p*(3.14159265359/span);
  vec4 wave=sin(mapPhase(a))*vec4(.153,.113,.148,-.053);
  vec2 shift=vec2(wave.x+wave.y,wave.z+wave.w);
  float mass=.58*sin(.82*a.x+.6875*a.y)+.36*cos(1.12*a.x-.3125*a.y)+.24*cos(2.19*a.x+.5*a.y);
  float basin=1.-smoothstep(94000.,184000.,length(p));
  float cutoff=110.+3180.*basin+max(0.,mass)*1270.+smoothstep(625000.,742000.,abs(p.x))*3500.;
  vec2 addr=.5+p/span+vec2(${Va}.0,${Ba}.0)+shift;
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
float fieldHeight(vec2 xy,vec3 m,float level){
  vec2 sheet=alpineCoord(xy);
  float border=marginOf(sheet);
  if(border>0.){
    float sampleM=textureLod(contours,vec3((sheet+.5)/finer,1.),level).r;
    if(border>=join)return sampleM;
    return mix(1.28*(reliefAt(m.xy,level)-m.z),sampleM,smoothstep(0.,join,border));
  }
  vec2 relative=xy-vec2(0.,${$o}.);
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
float heightAt(vec2 xy,float level){
  vec3 m=distance(xy,vec2(0.,${$o}.))>16200.&&marginOf(alpineCoord(xy))<join?mapping(xy):vec3(0.);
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
`;function bs(i){const l=new G0(1,1,{minFilter:wt,magFilter:wt,depthBuffer:!1}),s=new Ot,t=new B0(new ca(2,2),new w0({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:`
      void main(){gl_Position=vec4(position,1.);}
    `,fragmentShader:`
    ${Be}
    ${ut}
    ${ko}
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
    }`}));return t.frustumCulled=!1,{texture:l.texture,read(o){const w=o.getRenderTarget();o.setRenderTarget(l),o.render(t,s),o.setRenderTarget(w)}}}const o1=`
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
`,a1=`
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
`;function gs(i){const t=new V0,o=new Bt,w=new G0(256,256,{depthBuffer:!1}),b=new L0;let g=-1/0;const m={standOrigin:{value:b},standMap:{value:w.texture}},n=new Ot,a=new B0(new ca(2,2),new w0({uniforms:{...i,standOrigin:m.standOrigin},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
    void main(){ st=uv; gl_Position=vec4(position,1.); }`,fragmentShader:`
    ${Be}
    ${ut}
    ${ko}
    ${o1}
    ${a1}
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
    }`}));return a.frustumCulled=!1,{uniforms:m,refresh(e){const{cartesian:r,solar:u,climate:f,terrainTime:p}=i,d=p.value;if(g<=d&&d-g<1.4&&b.distanceToSquared(r.value)<320**2&&o.equals(f.value)&&t.distanceToSquared(u.value)<1e-6)return;b.copy(r.value).divideScalar(16).round().multiplyScalar(16),o.copy(f.value),t.copy(u.value),g=d;const c=e.getRenderTarget();e.setRenderTarget(w),e.render(a,n),e.setRenderTarget(c)}}}function ys(i,l,s,t){const o=u0(18017),w=q(.014,.412,.031);i(q(-.024,-.171,-.03),q(.011,.23,-.013),.041,.024,7),i(q(.011,.222,-.013),w,.025,.022,7);function b(g,m,n){const a=o(0,$);n=Math.round(n*1.466);for(let e=0;e<n;e++){const r=(e+o(.09,.89))/n,u=a+e*2.399963+o(-.138,.138),f=q(Math.cos(u),0,Math.sin(u)),p=q(-f.z,0,f.x),d=o(.04,.33)+r*1.31,c=.137+Math.pow(r,1.8)*2.32+o(0,.36),x=m*o(.73,1.25)*(1-.41*r*r),z=x*o(.023,.044),v=o(-.72,.68),y=g.clone().addScaledVector(f,.014);y.y-=r*.093;const A=2+r*.738+o(-.062,.062);for(let T=0;T<=4;T++){const S=T*.25,h=d+S*c,k=f.clone().multiplyScalar(Math.sin(h));if(k.y=Math.cos(h),T>0){const L=h-.125*c;y.addScaledVector(f,.25*x*Math.sin(L)),y.y+=.25*x*Math.cos(L),y.addScaledVector(p,v*S*x*.058)}const M=p.clone().applyAxisAngle(k,v*S),R=M.clone().cross(k),D=z*(1-.992*S*S),P=s.length/3;for(const L of[-1,1]){const C=y.clone().addScaledVector(M,L*D),F=R.clone().addScaledVector(M,L*.36).normalize();l(C,F,(L+1)*.5,S,A)}T>0&&t.push(P-2,P-1,P,P,P-1,P+1)}}}for(const[g,m,n,a,e]of[[-.156,.707,.134,.28,68],[.176,.764,-.023,.226,61],[-.017,.969,-.136,.293,93],[.088,.564,.136,.195,49]]){const r=q(g,m,n),u=q(g*.54,m*.58+.145,n*.86);i(w,u,.016,.021,6),i(u,r,.021,.014,6),b(r,a,e)}for(let g=0;g<7;g++){const m=g*2.4,n=q(.079*Math.sin(m),-.026,.079*Math.cos(m)),a=q(Math.sin(m)*o(.124,.238),o(.244,.517),Math.cos(m)*o(.126,.251)),e=a.clone().add(q(.086,o(.013,.079),-.029));i(n,a,.0011,817e-6,3),i(a,e,826e-6,51e-5,3);for(let r=0;r<19;r++){const u=a.clone().lerp(e,r/19),f=r*.737+g,p=u.clone().add(q(o(.017,.055),o(-.024,.035),Math.cos(f)*.029)),d=q(Math.sin(f)*.00293,.00216,Math.cos(f)*.00291),x=p.clone().sub(u).normalize().clone().cross(d).normalize(),z=s.length/3;for(let v of[-1,1])l(u.clone().addScaledVector(d,v*.32),x,.5*v+.5,.33,3.11),l(p.clone().addScaledVector(d,v),x,.5*v+.5,.95,3.11);t.push(z,z+1,z+2,z+2,z+1,z+3)}}for(let g=0;g<6;g++){const m=2.4*g;b(q(.147*Math.sin(m),.073,.16*Math.cos(m)),o(.133,.27),32)}}function ws(){const i=document.createElement("canvas");i.width=i.height=1536;const l=i.getContext("2d");l.scale(2,2);const s=u0(6599);for(let o=0;o<4;o++){let b=function(g,m,n,a,e){const r=Math.sin(n),u=-Math.cos(n),f=r*a,p=u*a;l.lineWidth=.8+e*e*.21,l.strokeStyle=w(74,110,8),l.beginPath(),l.moveTo(g,m),l.quadraticCurveTo(g+f*.53+a*.042,m+p*.5,g+f,m+p),l.stroke();const d=e>1?6:e?5:9;for(let c=0;c<d;c++){const x=.15+.85*((c+s(.12,1))/d),z=c%2?1:-1,v=n+z*s(.32,1.26),y=g+f*x,A=m+p*x;if(e>0){if(e>1&&s()<.141)continue;b(y,A,v*.853,a*s(.44,.82)*(1.08-x*.54),e-1)}else{const T=s(.39,1.31)*(.71+.32*x),S=s(1.92,5.33)*(o===0?.66:1),h=s(48,228),k=s(121,249),M=s(.82,2.34),R=Math.sin(5.7*y)*.26*M;l.save(),l.translate(y,A),l.rotate(v-Math.PI*.5);for(let D of[-1,1]){const P=M*D*(1+.18*Math.cos(A+D));l.fillStyle=w(157*T*(1+D*.119),h*(1+D*.226),k),l.beginPath(),l.moveTo(0,0),l.bezierCurveTo(.57*S,P*.87+R,1.26*S,P*1.29,2.21*S,R),l.quadraticCurveTo(S,R*.11,0,0),l.fill()}l.strokeStyle=w(199*T,h*1.25,k*.76),l.lineWidth=.43,l.beginPath(),l.moveTo(-.21,0),l.quadraticCurveTo(S,R*.11,2.19*S,R),l.stroke(),l.restore()}}};l.save(),l.translate(o%2*384,Math.floor(o/2)*384),l.beginPath(),l.rect(4,4,376,376),l.clip();const w=(g,m,n)=>"rgb("+[g,m,n].map(Math.floor).join(",")+")";b(192,382,s(-.074,.074),224,3),o===2&&b(192,378,(o%2?1:-1)*.61,170,3),l.restore()}const t=new bo(i);return t.anisotropy=4,t}function Ms(i,l=!1,s=!1){const t=u0(95053),o=[],w=[],b=[],g=[],m=(f,p,d,c,x)=>{o.push(...f.toArray()),w.push(...p.toArray()),b.push(d,c,x)},n=q(0,1,0),a=u0(32145);function e(f,p,d,c,x=4){const z=p.clone().sub(f),v=z.length(),y=z.normalize(),A=q().crossVectors(y,Math.abs(y.z)<.8?q(0,0,1):n).normalize(),T=q().crossVectors(y,A).normalize(),S=x>5?7:x===5?5:d>=.005?2:1;let h=o.length/3;for(let k=0;k<=S;k++){const M=k/S,R=Math.sin(M*Math.PI),D=R*v,P=f.clone().lerp(p,M).addScaledVector(A,D*a(-.084,.084)).addScaledVector(T,D*a(-.067,.067)),L=(d+(c-d)*M)*(1+R*a(-.23,.22));for(let C=0;C<=x;C++){const F=$*C/x,N=A.clone().multiplyScalar(Math.cos(F)).addScaledVector(T,Math.sin(F));if(m(P.clone().addScaledVector(N,L),N,C/x,M*v/Math.max(.03,6*d),-1),k&&C<x){let V=h+C;g.push(V-x-1,V,V-x,V-x,V,V+1)}}h+=x+1}}function r(f,p,d,c,x){const z=p.clone().cross(n).normalize().applyAxisAngle(p.clone().normalize(),c),v=z.clone().cross(p).normalize(),y=o.length/3,A=t(-.23,.27),T=.44+t(.11,.58);for(let S=0;S<=2;S++)for(let h=0;h<=2;h++){const k=h*.5-.5,M=S*.5,R=f.clone().addScaledVector(p,M).addScaledVector(z,k*d).addScaledVector(v,(k*k*A*2+.073*Math.sin(M*Math.PI))*d).addScaledVector(n,-.13*M*M*d),D=v.clone().addScaledVector(z,-4*k*A).addScaledVector(n,M*.24).normalize();if(m(R,D,(x%2+h*.5)/2,(Math.floor(x/2)+M)/2,T*(.82+.33*M)),h<2&&S<2){const P=y+S*3+h;g.push(P,P+1,P+3,P+3,P+1,P+4)}}}const u=f=>q(.025*Math.sin(10*f),f,.037*Math.sin(f*6.1));if(s)ys(e,m,o,g);else{const f=[-.32,.028,.16,.31,.46,.62,.81,.98],p=[.041,.022,.017,.013,.011,.009,.006,.0018];if(l)for(let d=0;d<10;d++){const c=d*2.399,x=q(Math.cos(c),0,Math.sin(c)),z=q(-x.z,0,x.x),v=x.clone().multiplyScalar(t(.17,.62)).addScaledVector(n,t(.27,.74));e(q(0,-.08,0),v,.014,.004,3);for(let y=0;y<5;y++){const A=x.clone().multiplyScalar(t(.13,.39)).addScaledVector(n,t(.12,.54)).addScaledVector(z,t(-.29,.29));r(v.clone().multiplyScalar(.28+.18*y),A,t(.39,.78),t(0,Math.PI),y%4)}}else{const d=[],c=u0(2831);for(let v=0;v<7;v++){const y=$*v/7+c(-.29,.23),A=u(c(.051,.098)),T=q(Math.cos(y),0,Math.sin(y)).multiplyScalar(c(.047,.086));T.y=c(.002,.023),e(A,T,c(.011,.021),.0092,7);for(let S of[-1,1]){const h=y+S*c(.2,.84),k=q(Math.cos(h),0,Math.sin(h)).multiplyScalar(c(.039,.086)).add(T);k.y=c(-.037,-.017),e(T,k,S>0?.009:.006,.0019,5)}}for(let v=0;v<19;v++){let y=(v+.47)/19;const A=v*2.399+t(-.204,.204),T=.251+y*.61+t(-.022,.022);d.push(T);const S=u(T),h=t(.18,.309)*Math.pow(Math.sin(Math.PI*y*.855+.364),.56),k=q(Math.sin(A),0,Math.cos(A)),M=q(k.z,0,-k.x),R=S.clone().addScaledVector(k,h*.48).addScaledVector(n,t(.029,.138)),D=R.clone().addScaledVector(k,h*.42).addScaledVector(M,t(-.039,.039)).addScaledVector(n,t(.036,.125));e(S,R,.0113*(1-.48*y),.0064*(1-.58*y),5);const P=R.clone().addScaledVector(M,(v%2?1:-1)*.078).addScaledVector(n,.116);e(R,P,.0037,.00143,3);for(let L=0;L<3;L++){const C=P.clone().addScaledVector(k,.067).addScaledVector(M,(L-1)*.087).addScaledVector(n,.078);e(P,C,.00151,36e-5,3),r(C,k.clone().multiplyScalar(.073).addScaledVector(M,(L-1)*.088).addScaledVector(n,.124),.183,v*2.64+L*1.214,v%4)}e(R,D,.0057*(1-.49*y),.002,3);for(let L=0;L<3;L++){let C=R.clone().lerp(D,L*.5);const F=k.clone().addScaledVector(M,(L-1)*t(.58,1.55)).normalize(),N=t(.099,.173),V=C.clone().addScaledVector(F,N*.68).addScaledVector(n,t(.021,.066));e(C,V,.0031,88e-5,3);const H=V.clone().addScaledVector(F,.077).addScaledVector(M,-.096+.087*L);e(V,H,.00172,29e-5,3);for(let E=0;E<3;E++){const U=V.clone().lerp(C,.91-E*.208),j=F.clone().multiplyScalar(t(.55,1.23)).addScaledVector(n,t(-.47,.92)).addScaledVector(M,t(-.91,.91)),_=t(.089,.175);r(U,j.normalize().multiplyScalar(_),_*t(.81,1.3),E*1.775+t(-.91,.91),Math.floor(t(0,4)))}}}const x=14,z=f.concat(d).sort((v,y)=>v-y);for(let v=0;v<z.length;v++){let y=z[v],A=u(y),T=Math.max(1,f.findIndex(h=>h>=y));const S=i0.lerp(p[T-1],p[T],(y-f[T-1])/(f[T]-f[T-1]));for(let h=0;h<=x;h++){let k=$*h/x,M=q(Math.cos(k),0,Math.sin(k)),R=o.length/3;m(A.clone().addScaledVector(M,S*(1+.14*Math.sin(k*5+y*33)+.083*Math.sin(3*k-y*13))),M,h/x,y*6,-1),h<x&&v<z.length-1&&g.push(R,R+x+1,R+1,R+1,R+x+1,R+x+2)}}}}i.setAttribute("position",new A0(o,3)),i.setAttribute("normal",new A0(w,3)),i.setAttribute("growth",new A0(b,3)),i.setIndex(g)}const Wt=`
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
}`;function Ss(i,l,s,t,o){const w=new fa,b=new B0(t,s);b.frustumCulled=!1,w.add(b);const g=new B0(o.list.caster,o.caster);g.frustumCulled=!1,w.add(g);const m=new G0(1024,1024,{format:vo,type:kt,minFilter:wt,magFilter:wt}),n=new Ot(-35,35,35,-35,.05,160),a=new go,e=q(),r=q(),u=q(),f=new $0;let p=-1/0,d=!1,c=1/0;const x=q(),z=q(),v=new L0;return function(A){const{solar:T,planetUp:S,terrainBase:h,cartesian:k,craftHeight:M,shadeMap:R,groveVP:D,mapGain:P,mapEast:L,mapNorth:C}=i;if(P.value=0,!l.visible||T.value.dot(S.value)<.025)return;const F=i.terrainTime.value;if(P.value=1-i0.smoothstep(M.value,58,89),F>=p&&F-p<1/30&&v.equals(k.value)&&z.equals(h.value)&&x.equals(T.value)&&c===i.altitude.value&&d===o.stand.visible)return;p=F,c=i.altitude.value,d=o.stand.visible,v.copy(k.value),x.copy(T.value),z.copy(h.value),n.up.copy(Math.abs(T.value.dot(S.value))>.95?C.value:S.value),r.crossVectors(n.up,T.value).normalize(),u.crossVectors(T.value,r);const N=e.copy(h.value).addScaledVector(S.value,-M.value+6);for(const E of[r,u]){const U=k.value.x*L.value.dot(E)+k.value.y*C.value.dot(E),j=70/1024;N.addScaledVector(E,Math.round(U/j)*j-U)}n.position.copy(N).addScaledVector(T.value,80),n.lookAt(N),n.updateMatrixWorld(),f.makeScale(1/35,1/35,-1/160),D.value.multiplyMatrices(f,n.matrixWorldInverse);const V=A.getClearAlpha(),H=A.getRenderTarget();A.getClearColor(a),A.setRenderTarget(m),A.setClearColor(16777215,1),A.clear(),g.visible=o.stand.visible,A.render(w,n),A.setRenderTarget(H),A.setClearColor(a,V),R.value=m.texture}}const s1=i=>.163*i-3.68*(1-Math.cos(.234*Math.max(0,i-4.7))),Fo=i=>16.21-.028*Math.max(0,-i-3)**2-.023*Math.max(0,i-15)**2;function n1(i){return .307*i+.391*Math.sin(1.24*i)+.216*Math.sin(2.769*i)}function r1(i,l,s){if(i<76||i>138||l<684016||l>684069)return!1;const t=i-112;if(t>-12&&t<25&&Math.abs(l-684056+s1(t))<(s?2.01:1.96))return!0;const o=i-108;return o<9&&o>-31&&Math.abs(l-684041+n1(o))<(s?2.19:1.87)}const ks=`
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
}`;function As(i,l){const s=new Z,t=u0(21995),o=4801856,w=8159864,b=5393986,g=(a,e,r)=>[a,Fo(a)+r,e+s1(a)];for(let a=-74;a<160;a++){const e=a*.15;s.box(...g(e+.075,0,-.046),.145,.092,2.39,e0(6903625,t(.58,1.173)),[0,0,Math.atan((Fo(e+.15)-Fo(e))/.15)]);for(const r of[-1,1])a%2===0&&s.tube(...g(e+.071,r*1.027,.002),.011,.004,8087893,7,[Math.PI/2,0,0])}for(let a=-7;a<16;a++){const e=1.5*a;s.box(...g(e,0,-.149),.134,.147,2.69,o);for(const r of[-1,1]){const u=1.164*r;for(let f=0;f<3;f++){const p=e+.5*f;for(const[d,c,x,z]of[[-.177,.153,o,.185],[.119,.059,b,.055],[1.041,.059,o,.062],[1.096,.049,w,.037]])s.beam(g(p,u,d),g(p+.5,u,d),c,x,z)}s.box(...g(e,u,-1.25),.129,2.58,.137,e0(3157029,.86)),s.box(...g(e,u,.501),.084,1.109,.104,e0(7623994,t(.68,1.06))),s.box(...g(e,u,1.035),.099,.058,.123,o),s.box(...g(e,u,.103),.086,.206,.136,b);for(const f of[.051,.162,.971])s.tube(...g(e,u-.053*r,f),.014,.038,w,7);for(let f=1;f<14;f++){const p=e+1.5*f/14;s.box(...g(p,u,.58),.011,.924,.011,e0(6182729,t(.68,1.09)))}}}const m=new w0({uniforms:l,side:dt,vertexColors:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      ${Be}
      ${ut}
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
      ${Wt}
      ${So}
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
      }`}),n=s.mesh(i,m,!1);return n.frustumCulled=!1,a=>{const e=l.cartesian.value;n.visible=a.altitude<182&&Math.abs(e.x-112)<207&&Math.abs(e.y-684056)<202}}function zs(i,l){const s=[],t=[],o=[],w=[],b=u0(321375);function g(r,u,f,p,d){s.push(r.x,r.y,r.z),t.push(u.x,u.y,u.z),o.push(f,p,d)}function m(r,u,f,p=1){const d=new Qe(r.map(([T,S,h])=>q(T,h,-S))),c=d.getLength(),x=Math.min(63,Math.ceil(c*(p===1?11:6))+2),z=d.computeFrenetFrames(x,!1),v=d.getSpacedPoints(x),y=p===1?17:9,A=b(0,11.8);for(let T=0;T<=x;T++){const S=T/x,h=z.normals[T],k=z.binormals[T];let M=s.length/3;const R=(u+(f-u)*S)*(.979+.099*Math.sin(29*S+A)+b(-.04,.04)),D=[];for(let P=0;P<=y;P++){const L=P/y*$,C=h.clone().multiplyScalar(Math.cos(L)).addScaledVector(k,Math.sin(L)),F=.095*Math.sin(L*4+.81*T)+.104*Math.sin(L*7+S*8+A),N=v[T].clone().addScaledVector(C,R*(1+F));if(g(N,C,A+P/y,c*S/(.159+6*u),0),D.push({p:N,n:C}),T<x&&P<y){const V=M+P;w.push(V,V+y+1,V+1,V+1,V+y+1,V+y+2)}}v[T].knots=D}for(const T of v)for(const{p:S,n:h}of T.knots)if(!(h.y<-.18||b()>.51+.61*h.y))for(let k=0;k<(p===1?9:3);k++){const M=S.clone().addScaledVector(h,-.008);M.x+=b(-.033,.033),M.z+=b(-.041,.041);const R=b(.0015,.0076),D=M.clone().addScaledVector(h,b(.011,.068));D.y+=b(-.051,.021),D.x+=b(-.023,.027);const P=s.length/3,L=b(.313,1.19);g(M,h,A,0,L*.4),g(D,h,A,1,L),g(M.add(q(R,.001,-R*.71)),h,A,0,L*.451),w.push(P,P+1,P+2)}}m([[118.03,56.92,14.65],[117.831,56.903,16.59],[117.519,57.079,17.96],[117.211,57.512,19.2],[117.321,58.123,23.89],[118.61,59.024,25.36]],.276,.102),m([[117.39,57.26,18.38],[116.75,58.42,18.71],[115.71,58.67,18.955],[115.3,58.98,19.57]],.096,.008,2),m([[117.29,57.449,19.11],[118.59,56.72,19.63],[118.956,54.5,20.212],[119.8,53.9,20.741]],.163,.019,2),m([[121.5,53.11,14],[121.77,53.64,16.91],[121.72,53.174,19.34],[121.951,52.814,22.71],[120.66,52.56,26.24]],.322,.065),m([[145.45,85.51,14.421],[144.47,85.52,15.492],[143.55,85.54,15.754],[143.02,85.382,15.391],[142.52,85.63,15.248],[141.889,85.442,15.03],[141.06,85.82,14.683]],.17,.063),m([[143.41,85.509,15.624],[143.641,85.127,16.497],[143.47,84.84,17.05],[142.941,84.64,17.456],[142.79,84.021,18.279]],.078,.021),m([[143.477,84.84,17.05],[143.163,84.704,16.772],[142.875,84.506,16.677],[142.51,84.083,16.323]],.046,.009,2),m([[142.27,85.55,15.145],[141.934,85.12,15.27],[141.168,85.35,15.396],[140.83,85.98,15.149]],.044,.011,2),m([[104.102,45.52,11.87],[103.696,44.61,12.89],[103.522,43.337,12.659],[103.972,42.493,12.461],[103.471,41.74,11.99]],.181,.098),m([[103.51,43.471,12.69],[104.036,43.481,13.212],[104.05,44.271,13.63],[104.22,45.14,13.693],[104.642,45.16,13.41]],.103,.037),m([[103.521,43.337,12.659],[103.41,42.873,12.973],[102.811,42.06,13.142],[102.371,41.812,13.99]],.071,.011,2);const n=new Ee;n.setIndex(w);for(const[r,u]of[["position",s],["normal",t],["basis",o]])n.setAttribute(r,new A0(u,3));const a=new w0({uniforms:l,side:dt,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    ${Be}
    ${ut}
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
    ${Wt}
        ${So}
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
    }`}),e=new B0(n,a);return e.frustumCulled=!1,i.add(e),r=>{const{x:u,y:f}=l.cartesian.value;e.visible=r.altitude<103&&Math.abs(u-119)<105&&Math.abs(f-684058)<105}}function Ts(){const i=document.createElement("canvas");i.width=1024,i.height=1024;const l=i.getContext("2d"),s=u0(8991);function t(w,b,g){return"rgb("+Math.floor(w)+","+Math.floor(b)+","+Math.floor(g)+")"}for(const w of[-1,1])for(let b=0;b<63;b++){const g=(b+s(.1,.85))/64,n=208*((.173+.827*Math.pow(Math.sin(Math.PI*g),.53))*(.78+.69*(1-g)))*s(.84,1.1),a=s(-18,12),e=24+68*g+s(-7,9),r=907-854*g,u=s(.64,1.05);for(let f=0;f<31;f++){const p=f/31,d=1-p,c=256+w*n*p,x=r-e*p+a*p*d*4;for(const z of[-1,1]){const v=(8.7+2.1*z)*Math.pow(d,.27)*s(.69,1.14),y=u*s(.79,1.16);l.beginPath(),l.moveTo(c,x+z),l.quadraticCurveTo(c+w*2,x+v*z*.753,c+w*v*1.52,x+v*z),l.quadraticCurveTo(c+w*9.46,x+z*v*.47,c+w*5,x-1),l.fillStyle=t((187-39*z)*y,128+w*z*61,156*y+46*p),l.fill()}}l.beginPath(),l.moveTo(256,r),l.quadraticCurveTo(256+w*n*.5,r-.5*e+2*a,256+w*n,r-e),l.strokeStyle=t(214*u,112,170),l.lineWidth=2.46,l.stroke()}l.fillStyle=t(187,129,211),l.beginPath(),l.moveTo(249,1023),l.lineTo(256,21),l.lineTo(263,1023),l.fill();for(let w=0;w<109;w++){const b=s(-166,166),g=768+b*.428,m=s(14,569),n=s(-71,71),a=s(.353,1.03),e=s(1.81,6.53);l.beginPath(),l.moveTo(g-e,1024),l.bezierCurveTo(g+n,589,747+b,m+138,768+b,m),l.bezierCurveTo(747+b+e,m+138,g+n+e*1.28,589,g+e,1024),l.fillStyle=t(196*a,s(23,221),s(51,231)),l.fill()}const o=new bo(i);return o.anisotropy=2,o}function Rs(i){const l=new yo,s=u0(i?719:463),t=[],o=[],w=[],b=i?9:15,g=i?4:10;for(let m=0;m<b;m++){const n=(m+.51)/b,a=m*2.39996+s(-.193,.193),e=(1-.87*n**3)*s(.821,1.221),r=i?.528:s(.153,.242)*(.79+.29*e),u=.91+.575*n,f=(1-n)*s(.914,1.22),p=s(-.61,.761),d=t.length/3;for(let c=0;c<=g;c++){const x=c/g,z=(.61*x*x+.42*x)*e,v=(i?-.16:.07)+x*u+Math.sin(x*Math.PI)*f*.54-f*x**3*.78,y=a+x*x*.179*p;for(let A=0;A<3;A++){const T=(A-1)*r,S=v+T*p+Math.abs(T)*(i?.37:-.27);if(t.push(Math.cos(y)*z-Math.sin(y)*T,S,Math.sin(y)*z+Math.cos(y)*T),o.push(.25*A+(i?.5:0),x,n),c<g&&A<2){const h=d+c*3+A;w.push(h,h+3,h+1,h+1,h+3,h+4)}}}}return l.setAttribute("position",new A0(t,3)),l.setAttribute("parts",new A0(o,3)),l.setIndex(w),l}const Es=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Be}
${ut}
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
}`,Cs=`
#include <common>
#include <logdepthbuf_pars_fragment>
${Wt}
    ${So}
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
}`;function Ma(i,l,s){const t=Rs(s),o=new _t(new Float32Array(4*(s?681:212)),4);o.setUsage(Ve),t.setAttribute("plant",o);const w=new w0({uniforms:l,vertexShader:Es,fragmentShader:Cs,defines:s?{SEDGE:1}:{},side:dt}),b=new B0(t,w);b.visible=b.frustumCulled=!1,b.renderOrder=49,i.add(b);let g=0;function m(a,e,r,u){g<o.count&&o.setXYZW(g++,a,e,r,u)}function n(){t.instanceCount=g,o.clearUpdateRanges(),g&&o.addUpdateRange(0,g*4),o.needsUpdate=!0,g=0}return{mesh:b,put:m,submit:n}}function Ds(i,l){const s={...l,blades:{value:Ts()}},t=Ma(i,s,!1),o=Ma(i,s,!0),w=u0(67315);for(let m=0;m<665;m++){const n=w(m<240?-9:-30,m<240?2:7),a=m%2?1:-1,r=.652+.14*Math.sin(4.41*n)+.204*Math.sin(n*2.07)+w(.159,1.37)**2*1.43;o.put(108+n,684041-n1(n)+a*r,w(.248,.657),w())}o.submit();let b,g;return m=>{const{x:n,y:a}=s.cartesian.value,e=m.altitude<863&&m.clearance<28;if(o.mesh.visible=e&&Math.abs(a-684041)<37&&Math.abs(n-101)<45,t.mesh.visible=e,!e)return;const r=Math.floor(n/3.59),u=Math.floor(a/3.59);if(b===r&&g===u)return;b=r,g=u;const f=(p,d,c,x)=>{Math.abs(p-n)<25&&Math.abs(d-a)<25&&t.put(p,d,c,x)};for(let p=r-6;p<=r+6;p++)for(let d=u-6;d<=u+6;d++){const c=u0(Math.imul(p,73856093)^Math.imul(d,19349663)),x=(p+c())*3.59,z=(d+c())*3.59;if(r1(x,z,!0))continue;const v=.217+.94*c()**2;f(x,z,v,c()),c()<.18&&f(x+.5,z-.64,v*.681,c())}f(141.69,684083.64,1.255,.119),f(144.41,684084.51,.777,.42),f(144.452,684085.724,.607,.521),f(141.413,684085.719,.327,.861),f(142.98,684082.31,1.09,.72),f(105.3,684039.24,1.34,.317),f(101.62,684041.02,1.49,.75),f(99.63,684045.45,1.313,.51),f(115.921,684058.2,.982,.212),f(104.37,684040.21,1.547,.696),f(102.231,684043.617,1.224,.94),t.submit()}}const i1=12,co=8,zt=Ne/co,Sa=_e/co;function Ps(i){const l=new Int16Array(zt*Sa);for(let o=0,w=0;o<_e;o++){const b=(o>>3)*zt;for(let g=0;g<Ne;g+=co){let m=0;for(let a=0;a<co;a++)m=Math.max(m,i[w++]);const n=b+(g>>3);l[n]=Math.max(l[n],m)}}const s=new Uint16Array(Q0.width);for(let o=0;o<s.length;o++)s[o]=Q0.origin[0]+o/Q0.scale[0]>>3;for(let o=0,w=Ne*_e;o<Q0.height;o++){const b=(Q0.origin[1]+o/Q0.scale[1]>>3)*zt;for(let g=0;g<s.length;g++){const m=b+s[g];l[m]=Math.max(l[m],i[w++])}}const t=o=>1-Math.abs(o-2*Math.floor(o*.5)-1);return function(w,b,g){if(w>=me.west-g&&w<=me.west+Q0.width*me.step+g&&b<=me.north+g&&b>=me.north-Q0.height*me.step-g||Math.abs(w)<21100+g&&Math.abs(b-$o)<21100+g)return!0;w+=Ko,b+=Go;const m=w*Math.PI/at,n=b*Math.PI/at,a=Wo+(m-Wo)*Ho,e=t(.5+w/at+Va+.153*Math.sin(.8125*n+1.68*a)+.113*Math.sin(a*1.32-n*.5))*(Ne-1),r=t(.5+b/at+Ba+.148*Math.sin(.25*n-.89*a)-.053*Math.sin(1.75*n+2.28*a))*(_e-1),u=g*2.09*Ne/at+2,f=g*1.74*_e/at+2,p=Math.max(0,e-u>>3),d=Math.min(zt-1,e+u>>3),c=Math.max(0,r-f>>3),x=Math.min(Sa-1,r+f>>3);for(let z=c;z<=x;z++)for(let v=p;v<=d;v++)if(l[z*zt+v]>=108)return!0;return!1}}function Ls(i,l,s,t,o,w){const b=i1,g=Math.ceil(s/b),m=b*b,n=new _t(new Float32Array(2*g*g),2,!1,m);n.setUsage(Ve),i.setAttribute("tileOrigin",n);let a=1/0,e=1/0;const r=l*(b*.5+1),u=Math.SQRT2*r;return function(p,d){const c=Math.floor(p/l),x=Math.floor(d/l);if(c===a&&x===e)return;a=c,e=x;let z=0;for(let v=0;v<g;v++)for(let y=0;y<g;y++){const A=y*b-(s>>1),T=v*b-(s>>1),S=l*Math.hypot(A+b*.5,T+b*.5);S>o+u||S<t*.72-u||w((c+A+b*.5)*l,(x+T+b*.5)*l,r)&&n.setXY(z++,A,T)}i.instanceCount=z*m,z&&(n.needsUpdate=!0)}}function Fs(i,l,s,t,o,w,b,g=!1){function m(A){const T=new _t(new Float32Array(s*s*2),2);return T.setUsage(Ve),A.setAttribute("trunkCell",T),T}const n=m(l),a=new yo;a.setIndex(l.index);for(const A of["normal","position","growth"])a.setAttribute(A,l.attributes[A]);const e=m(a),r=new da,u=new $0,f=new V0,p=new W1(f,g?7.89:w?5.7:20.5),d=(A,T,S)=>{A.instanceCount=S,T.clearUpdateRanges(),S&&T.addUpdateRange(0,2*S),T.needsUpdate=!0},c=new $0,x=new L0,z=new V0;let v=1/0;function y(A){const T=i.cartesian.value,S=Math.cos(T.x/ft),h=i.mapEast.value,k=i.mapNorth.value,M=i.planetUp.value;if(u.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),c.equals(u)&&x.equals(T)&&z.equals(i.terrainBase.value)&&v===i.altitude.value)return;c.copy(u),x.copy(T),z.copy(i.terrainBase.value),v=i.altitude.value;const R=Math.floor(T.x/t)-s/2,D=Math.floor(T.y/t)-s/2;let P=0,L=0;r.setFromProjectionMatrix(u);const C=(o+1.1)**2;for(let F=0;F<s;F++)for(let N=0;N<s;N++){const V=R+N,H=D+F,E=Math.imul(V,1597334677),U=Math.imul(H,3812015801),j=Math.imul(V+H,2246822519),_=Math.imul(U^E>>>16,3266489917),O=Math.imul(j^U>>>16,668265263),K=Math.imul(E^j>>>16,198491317),Q=(Math.imul(_^K>>>13,2246822519)>>>0)/4294967295,X=(Math.imul(O^_>>>13,2246822519)>>>0)/4294967295,W=(V+Q)*t,Y=(H+X)*t,t0=W-T.x,m0=Y-T.y;if(t0*t0+m0*m0>C||r1(W,Y,w||g))continue;const p0=Oo(b,W,Y);p0<-1.5||p0>(w?932:1217)||g&&(p0<-.54||p0>23.4||Q<.46)||(w||e.setXY(L++,V,H),f.copy(i.terrainBase.value).addScaledVector(h,t0).addScaledVector(k,m0*S).addScaledVector(M,p0-i.altitude.value+(g?3.2:w?1.2:8)),r.intersectsSphere(p)&&n.setXY(P++,V,H))}d(l,n,P),w||d(a,e,L)}return{caster:a,select:y}}function qs(){const i=document.createElement("canvas"),l=i.getContext("2d"),s=256;i.width=s*4,i.height=s*2;const t=u0(7133),o=(m,n,a)=>"rgb("+Math.round(m*255)+","+Math.round(n*255)+","+Math.round(a*255)+")";function w(m,n,a,e,r,u){l.strokeStyle=u,l.lineWidth=r,l.beginPath(),l.moveTo(m,n),l.lineTo(a,e),l.stroke()}function b(m,n,a,e,r,u){l.fillStyle=u,l.beginPath(),l.ellipse(m,n,a,e,r,0,$),l.fill()}for(let m=0;m<8;m++){if(l.setTransform(1,0,0,1,m%4*s,Math.floor(m/4)*s),l.save(),l.beginPath(),l.rect(1,1,s-2,s-2),l.clip(),m<5){const n=m>1,a=t(-14,14),e=u=>128+a*(1-u/249)+Math.sin(u*.052)*2.12;for(let u=244;u>22;u-=4)w(e(u),u,e(u-5),u-5,.6+u*.022,o(.13,.26,.64));const r=[];for(let u=0;u<108;u++){const f=(u+.5)/108,p=u*2.399,d=21+f*(n?187:156),c=t(.44,1)*(n?86*f**.76:87*Math.sin(f*2.96)**.66),x=e(d)+c*Math.cos(p),z=c*Math.sin(p);w(e(d+28),d+28,x,d,t(1,2.5),o(.17,.32,.47)),r.push({x,y:d,z,r:c,a:p})}r.sort((u,f)=>u.z-f.z);for(const{x:u,y:f,z:p,a:d}of r){const c=t(.62,1.23)*(n?8:16),x=t(.58,.88)*(1-f*.0021)+p*.0014,z=Math.cos(d);b(u,f,c,c*.81,.12,o(.46*x,.5+.32*z,0));for(let v=0;v<115;v++){const y=t(0,$),A=t(.06,1.45)*Math.cos(y),T=t(.03,1.27)*Math.sin(y),S=u+A*c*1.24,h=f+T*c+(n?A*z*3.8:0),k=t(.61,1.3)*x*(.89-.59*T);b(S,h,t(.7,4.4),t(.63,2.64),y,o(k,.5+z*.25+A*.21,t(0,.16)))}}}else for(let n=0;n<234;n++){const a=t(-1,1),e=128+t(-42,42),r=t(70,218)*(1-.35*Math.abs(a)),u=.47+n/421;let f=e,p=249;for(let d=1;d<=7;d++){const c=d/7,x=e+a*(24*c+65*c*c)+12*c,z=249-c*r+Math.abs(a)*c*c*t(9,26);w(f,p,x,z,t(1.5,4.4)*(1.07-c*.92),o(u*(.23+.82*c),.5+a*.35,.29+t(0,.32))),f=x,p=z}m>5&&n%10===0&&b(f,p,2,t(7,15),a*.41,o(.93,.53,.94))}l.restore()}const g=new bo(i);return g.anisotropy=2,g}const Us=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Be}
${ut}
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
    const int batch=${i1};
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
}`,Ns=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D atlas;
varying vec3 world;
#ifndef CAST
  ${Wt}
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
}`;function _s(i,l,s){const t=gs(l),o=Ps(s),w=As(i,l),b=zs(i,l),g=Ds(i,l),m={value:qs()},n={value:ws()},a=[];function e(A,T,S,h,k,M){const R=new yo,D=A==="SHRUB",P=A==="STRAND",L=A==="GROVE"||D||P;if(L)Ms(R,D,P);else if(A==="STONE"){const E=new H1(1,0),U=E.attributes.position,j=[],_=[];for(let O=0;O<U.count;O++){const K=[U.getX(O),U.getY(O),U.getZ(O)];let Q=_.findIndex(X=>X.every((W,Y)=>W===K[Y]));Q<0&&(Q=_.push(K)-1),j.push(Q)}R.setAttribute("position",new A0(_.flat(),3)),R.setIndex(j),E.dispose()}else R.setAttribute("position",new A0([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),R.setIndex([0,1,2,0,2,3]);R.instanceCount=S*S;const C={...l,...t.uniforms,atlas:m,leafMap:n,belt:{value:new Bt(T,S,h,k)}},F=new w0({uniforms:C,defines:P?{GROVE:1,STRAND:1}:D?{SHRUB:1,GROVE:1}:{[A]:1},side:L?dt:Ha,vertexShader:Us,fragmentShader:Ns}),N=new B0(R,F);N.frustumCulled=!1,N.renderOrder=50,i.add(N);const V=["FOREST","BANK","GRASS"].includes(A)?Ls(R,T,S,T<5?0:h,k,o):null,H=L?Fs(l,R,S,T,k,D,s,P):null;return a.push({stand:N,ceiling:M,type:A,submit:V,list:H}),{stand:N,list:H}}e("GRASS",.336,236,0,39,66),e("STONE",.142,164,0,11.44,24);const{stand:r}=e("BANK",1.741,152,19,128,138),{stand:u,list:f}=e("SHRUB",2.11,26,0,26,930),{stand:p,list:d}=e("GROVE",4.5,20,0,43,1350),c=({material:A})=>new w0({uniforms:A.uniforms,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:A.side,defines:{...A.defines,CAST:1}}),x=c(p),z=e("STRAND",5.61,20,0,49,75);z.caster=c(z.stand);const v=Ss(l,p,x,d.caster,z),{stand:y}=e("FOREST",4.5,238,44,523,1400);return e("FOREST",8.1,265,408,1052,2020),e("FOREST",12.5,251,855,1555,2980),{draw(A,T){a.some(({stand:S})=>S.visible)&&t.refresh(A),p.visible&&d.select(T),u.visible&&f.select(T),z.stand.visible&&z.list.select(T),v(A)},trees:a.filter(A=>A.type==="FOREST"||A.type==="BANK").map(A=>A.stand),update(A){w(A),b(A),g(A);for(const{stand:T,ceiling:S,submit:h}of a)T.visible=A.altitude<S,T.visible&&h&&(h(l.cartesian.value.x,l.cartesian.value.y),T.visible=T.geometry.instanceCount>0);r.visible&&=A.clearance<119,u.visible&&=A.clearance<52,z.stand.visible&&=A.clearance<67,p.visible&&=A.clearance<89,y.material.uniforms.belt.value.z=p.visible?41:0}}}const Me=18;function ka(i,l){const s=[];for(let t=-3;t<=12;t++){const o=4*2**t;let w=1;t>=3&&t<=5&&(w=2),l&&t===2&&(w=2),l&&t>=3&&t<=5&&(w=4),t===6&&(w=l?4:2),t===7&&l&&(w=2),i&&(w=Math.max(1,w/2));const b=o/w;s.push({step:b,extent:72*o,side:72*w/Me})}return s}function l1(i,l=!1){const s=ka(l,!1),t=ka(l,!0),o=new yo,w=[],b=[];for(let f=0;f<=Me;f++)for(let p=0;p<=Me;p++){const d=f*(Me+1)+p;w.push(p,f,0),p<Me&&f<Me&&b.push(d,d+1,d+Me+1,d+Me+1,d+1,d+Me+2)}o.setAttribute("position",new A0(w,3)),o.setIndex(b);const g=t.reduce((f,p)=>f+4*p.side*p.side,0),m=new _t(new Float32Array(g*4),4);m.setUsage(Ve);const n=new _t(new Float32Array(g),1);n.setUsage(Ve),o.setAttribute("region",m),o.setAttribute("band",n),o.instanceCount=0;const a=new $0,e=new da,r=Array.from({length:4},()=>new V0);function u(f){f.updateMatrixWorld();const p=f.fov<34?t:s;a.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),e.setFromProjectionMatrix(a);const d=i.altitude.value,c=i.terrainBase.value,x=i.cartesian.value,z=i.planetUp.value,v=Math.cos(x.x/ft);for(let h=0;h<4;h++){const k=e.planes[h],M=k.normal,R=M.dot(z);r[h].set(M.dot(i.mapEast.value),M.dot(i.mapNorth.value)*v,k.distanceToPoint(c)-d*R+Math.max(0,R*4320))}const y=i.craftHeight.value,A=y>47400?10:y>6200?7:y>1020?5:y>150?3:0,T=Math.sqrt(2*Math.max(d,0)*51e4)+93e3;let S=0;for(let h=A;h<p.length;h++){const{step:k,extent:M,side:R}=p[h],D=Me*k,P=h===A?0:R/2,L=p[h+1]?.step??k,C=D*.72+L*1.56+M*.014+2.4*M*M/ft;for(let F=-R;F<R;F++)for(let N=-R;N<R;N++){if(N>=-P&&N<P&&F>=-P&&F<P)continue;const V=(N+.5)*D,H=(F+.5)*D;let E=0;for(;E<4;E++){const U=r[E];if(U.x*V+U.y*H+U.z<-C)break}E<4||(m.setXYZW(S,N*D,F*D,k,L),n.setX(S++,M))}if(M>=T)break}o.instanceCount=S;for(const h of[m,n])h.clearUpdateRanges(),S&&h.addUpdateRange(0,S*h.itemSize),h.needsUpdate=!0}return{geometry:o,prepare:u}}function js(i,l,s){const t=new Ka,o=new V0,w=new G0(1,1,{generateMipmaps:!0,minFilter:xo}),b=new go,g=new L0,m=new fa,n=new w0({vertexShader:l.material.vertexShader,fragmentShader:l.material.fragmentShader,defines:{REFLECTION:1},uniforms:i}),a=l1(i,!0),e=new B0(a.geometry,n);e.frustumCulled=!1,m.add(e);const r=s.map(v=>{const y=new B0(v.geometry,v.material);return y.frustumCulled=!1,y.renderOrder=v.renderOrder,m.add(y),y}),u=new $0,f=new $0,p=new L0,d=new V0,c=new Bt;let x=-1/0,z;return function(y,A){const{planetUp:T,terrainBase:S,altitude:h,waterView:k,mirrorVP:M,mirrorGain:R}=i,D=T.value,P=h.value+o.subVectors(A.position,S.value).dot(D);if(R.value=1-i0.smoothstep(P,900,2650),!R.value||P<0)return;y.getDrawingBufferSize(g);const L=Math.min(.41,Math.sqrt(357e3/(g.x*g.y))),C=Math.ceil(g.x*L),F=Math.ceil(g.y*L),N=i.terrainTime.value;if(N>=x&&N-x<1/30&&C===w.width&&F===w.height&&z===P&&u.equals(A.matrixWorld)&&f.equals(A.projectionMatrix)&&p.equals(i.cartesian.value)&&d.equals(i.solar.value)&&c.equals(i.climate.value))return;x=N,z=P,u.copy(A.matrixWorld),f.copy(A.projectionMatrix),d.copy(i.solar.value),p.copy(i.cartesian.value),c.copy(i.climate.value),w.setSize(C,F),t.position.copy(A.position).addScaledVector(D,-2*P),t.up.set(0,1,0).applyQuaternion(A.quaternion).reflect(D),t.lookAt(A.getWorldDirection(o).reflect(D).add(t.position)),t.aspect=A.aspect,t.fov=2*Math.atan(Math.tan(A.fov*Math.PI/360)*1.14)*180/Math.PI,t.near=.5,t.far=A.far,t.updateProjectionMatrix(),t.updateMatrixWorld(),a.prepare(t),M.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),y.getClearColor(b);const V=y.getClearAlpha();y.setRenderTarget(w),y.setClearColor(0,0),y.clear();for(let H=0;H<r.length;H++)r[H].visible=P<444&&s[H].visible;y.render(m,t),y.setRenderTarget(null),y.setClearColor(b,V),k.value=w.texture}}const Is=`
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
`,Vs=`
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
`,c1=Be+ut+Is+`
varying vec3 point;
varying vec2 patchXY;
varying vec4 slopeJacobian;
varying float sunVis;
`,Bs=`
#include <common>
#include <logdepthbuf_pars_vertex>
`+c1+`
attribute vec4 region;
attribute float band;
${o1}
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
}`,Os=`
#include <common>
#include <logdepthbuf_pars_fragment>
`+c1+`
uniform sampler2D cliff,grain,moss,river,pebbles,ortho,leafNormals;
uniform vec3 planeDir;
uniform float craftHeight;
float heightTex(vec2 uv,float l){return reliefAt(uv,l)*1.28;}
${Vs}
${Wt}
${ko}
${ks}
${a1}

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
}`;function Ws(i,l,s,t){const[o,w,b,g,m,n,a,e,r,u,f]=t;for(const R of t)R.wrapS=R.wrapT=St,R.anisotropy=R===g||R===m?4:2;n.wrapS=n.wrapT=ya,n.flipY=!1,n.needsUpdate=!0,r.flipY=!1,r.needsUpdate=!0,f.flipY=!1,f.needsUpdate=!0;const p=new Uint16Array(s.length),d=new Uint16Array(4608);for(let R=0;R<d.length;R++)d[R]=K1.toHalfFloat(R-512);for(let R=0;R<s.length;R++)p[R]=d[s[R]+512];function c(R,D,P,L=1){const C=L===1?new mo(R,D,P):new G1(R,D,P,L);return C.format=vo,C.type=kt,C.wrapS=C.wrapT=ya,C.generateMipmaps=!0,C.magFilter=la,C.minFilter=xo,C.needsUpdate=!0,C}const x=c(p.subarray(0,Ne*_e),Ne,_e),z=c(p.subarray(Ne*_e),Q0.width,Q0.height,2),v={...l,vegetation:{value:n},ortho:{value:r},leafNormals:{value:u},seaSlope:{value:f},cliff:{value:o},barkMap:{value:a},barkNormal:{value:e},grain:{value:w},moss:{value:b},heights:{value:x},contours:{value:z},river:{value:g},pebbles:{value:m},craftHeight:{value:0},groveVP:{value:new $0},mapGain:{value:0},shadeMap:{value:null},waterView:{value:null},mirrorVP:{value:new $0},mirrorGain:{value:0}},y=new w0({uniforms:v,vertexShader:Bs,fragmentShader:Os}),A=l1(v),T=new B0(A.geometry,y);T.frustumCulled=!1,T.renderOrder=48,i.add(T);const S=_s(i,v,s);function h(R){S.update(R),v.craftHeight.value=R.clearance}const k=js(v,T,S.trees);function M(R,D){A.prepare(D),S.draw(R,D),k(R,D)}return{update:h,uniforms:v,mesh:T,reflect:M}}const Hs=""+new URL("rings-r9Yon9Wt.bin",import.meta.url).href,Ks=""+new URL("ranges-DQtuyYQu.gz",import.meta.url).href,Gs=""+new URL("irradiance-tKdsZq3A.gz",import.meta.url).href;function f1(i,l,s){const t=new Set,o=[],w=i.children.map(b=>[b]);w.push(l.children.filter(b=>b!==s),[s]);for(const b of w){const g=[];for(const m of b)m.traverse(n=>{!n.isMesh||!n.castShadow||t.has(n.geometry)||(t.add(n.geometry),g.push(n))});g.length&&o.push(g)}return o}function $s(i,l,s,t){const o=new Uint8Array(t),w=f1(i,l,s).flat().map(m=>m.geometry);if(w.reduce((m,n)=>m+n.attributes.position.count,0)!==o.length){console.warn("Geometry changed. Run npm run bake to update the baked visibility.");return}let g=0;for(const m of w){const n=new Uint8Array(m.attributes.position.count);for(let a=0;a<n.length;a++)n[a]=255-o[g++];m.setAttribute("cover",new ua(n,1,!0))}}function Ys(i,l,s,t){const o=f1(i,l,s).at(-1);if(o.reduce((g,m)=>g+m.geometry.attributes.position.count*4,0)!==t.byteLength)throw Error("Cockpit geometry changed. Run npm run bake.");let b=0;for(const{geometry:g}of o){const m=g.attributes.position.count*4;g.setAttribute("aperture",new ua(new Uint8Array(t,b,m),4,!0)),b+=m}}function Xs(i){const l=new Set,s=[];for(const t of i.children){const o=[];t.traverse(w=>{!w.isMesh||!w.castShadow||l.has(w.geometry)||(l.add(w.geometry),o.push(w))}),o.length&&s.push({root:t,meshes:o})}return s}function Zs(i,l){const s=new Uint8Array(l);let t=0;const o=Xs(i).flatMap(b=>b.meshes);if(o.reduce((b,g)=>b+g.geometry.attributes.position.count*3,0)!==s.length)throw Error("Rebuild the yard light field with npm run bake");for(const{geometry:b}of o){const g=t+b.attributes.position.count*3;b.setAttribute("electric",new ua(s.subarray(t,g),3,!0)),t=g}}const Qs=""+new URL("daylight-BkCtX89q.gz",import.meta.url).href,Js=""+new URL("visibility-BNDoXAyA.bin",import.meta.url).href,en=""+new URL("visibility-Cw4Vw8kb.gz",import.meta.url).href,W0=i=>document.querySelector(i);function tn(i,l,s,t,o,w){const b=W0("#speed"),g=W0(".assist"),m=W0("#boost"),n=W0(".ruler i"),a=W0("#reticle"),e=W0("#panel"),r=W0("#hud"),u=q(),f=W0("#phase"),p=W0("#height"),d=W0("#trip"),c=W0(".assist b");let x=-1,z=-1,v=-1,y=-1,A=-1,T=0;function S(C){A=Gt.indexOf(C),x=At.indexOf(C),z=Xt.indexOf(C),v=Yt.indexOf(C),y=$t.indexOf(C),L1(i,C),o(),l.reset(),M()}let h="",k=!1;function M(C=""){t.reset(),h=C,e.hidden=!C,e.classList.toggle("pause",C==="pause"),W0("#headline").textContent=C==="pause"?"Flight paused":"Flight controls"}function R(C){if(C==="battle"||C==="reset"&&i.battle){A=y=v=z=x=-1,w.start(),o(),l.reset(),M();return}if(C==="dock"&&(C="reset"),C==="survey"){l.survey();return}if(C==="dim"||C==="bright"){i.ev=Math.min(5,Math.max(-4,i.ev+(C==="bright"?.333:-.333)));return}if(C==="light"){T=(T+1)%3;return}if(C==="formation"){S(Gt[(A+1)%Gt.length]),l.crewView(A);return}if(C==="weather")return S($t[(y+1)%$t.length]);if(C==="worksite")return S(Yt[(v+1)%Yt.length]);if(C==="trees")return S(Xt[(z+1)%Xt.length]);if(C==="previousView"||C==="nextView"){const N=C==="previousView"?-1:1,V=x<0?N>0?-1:0:x;return S(At[(V+N+At.length)%At.length])}if(ga[C])return S(ga[C]);if(C==="takeover"&&!h){i.guided&&t.neutral(),i.guided=!1;return}if(C==="descent"&&i.guided){h&&M(),i.guided=!1,t.reset();return}const F={descent:0,fire:87,mountains:153,soundings:180}[C];if(F!==void 0){A=y=v=z=x=-1,i.reset(),i.guided=!0;for(let N=0;N<F*120;N++)i.step(1/120,Zo);o(),l.reset(),M();return}if(C==="sound"){const N=s.toggle();W0('.tools [data-do="sound"]').setAttribute("aria-pressed",String(N)),W0("#sound-state").textContent=N?"On":"Off"}C==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})),C==="hud"&&(k=!k,r.hidden=k,W0("#hud-state").textContent=k?"Off":"On"),C==="reset"&&(A=y=v=z=x=-1,i.reset(),o(),l.reset(),M()),C==="help"&&M(h==="help"?"":"help"),(C==="pause"||C==="escape")&&M(h?"":"pause"),(C==="resume"||C==="close")&&M(),h||(C==="camera"&&l.toggle(),C==="wrist"&&l.insertView(),C==="consoles"&&l.consoleView(),C==="wing"&&l.inspect(),C==="crew"&&(l.crewView(),o()),C==="assist"&&(i.guided=!1,i.assist=!i.assist))}for(const C of document.querySelectorAll("[data-do]"))C.addEventListener("click",()=>{R(C.dataset.do),C.blur()});e.addEventListener("click",C=>{C.target===e&&M()}),document.fullscreenEnabled||(W0('[data-do="fullscreen"]').hidden=!0);const D={value:-1,mode:!1};function P(C,F){C.textContent!==F&&(C.textContent=F)}function L(C,F){if(k)return;const N=Math.round(i.velocity.length());N!==D.value&&(b.textContent=String(N).padStart(3,"0"),D.value=N);const V=Qa+5480*i.travel,H=Math.max(2,Math.min(100,Math.round(100*N/V)))+"%";n.style.width!==H&&(n.style.width=H);const E=i.altitude,U=i.clearance,j=i.guided,_=i.battle?"ORBITAL ENGAGEMENT":i.range<13e3?"ORBITAL SHIPYARD":E>58500?"ORBITAL TRANSFER":i.heat>.22?"ATMOSPHERIC ENTRY":E>6900?"UPPER ATMOSPHERE":E>900?"ALPINE RANGE":"LOW ALTITUDE",O=Math.max(0,Math.ceil(180-i.routeTime)),K=Math.floor(O/60)+"∶"+String(O%60).padStart(2,"0");P(c,i.assist?"ON":"OFF"),g.classList.toggle("free",!i.assist);const Q=A>=0?"FORMATION  "+(A+1)+" / "+Gt.length:y>=0?"WEATHER  "+(y+1)+" / "+$t.length:v>=0?"LABORATORY  "+(v+1)+" / "+Yt.length:z>=0?"WOODLAND  "+(z+1)+" / "+Xt.length:"SURVEY  "+String(x+1).padStart(2,"0")+" / "+At.length;P(f,l.panel?.toUpperCase()||(i.lens?Q:_)),P(d,j?"Manual":"Descent"),document.body.classList.toggle("guided",j),p.hidden=!i.departed;const X=U>5e3?(E/1e3).toFixed(1)+" KM ASL":Math.max(0,Math.round(U))+" M AGL";P(p,i.lens&&l.nose?Math.round(C.fov)+"°   "+(i.ev>=0?"+":"")+i.ev.toFixed(1)+" EV":j&&O?K+"  /  "+X:X),P(m,i.heat>.25?"HOT":"BOOST");const W=F>.72;if(W!==D.mode&&(document.body.classList.toggle("cabin",W),D.mode=W),m.style.opacity=String(Math.min(i.boost*1.6,1)),i.departed||F>.01){u.set(0,0,-1).applyQuaternion(i.orientation).transformDirection(C.matrixWorldInverse),a.style.visibility=u.z>-.1||t.look.orbit||W||l.nose||l.wing?"hidden":"visible",u.applyMatrix4(C.projectionMatrix);const Y=Math.max(F,l.aligned)**3;a.style.left=50+u.x*50*Y+"%",a.style.top=50-u.y*50*Y+"%"}else a.style.visibility=t.look.orbit||l.wing?"hidden":"visible",a.style.top=a.style.left="50%"}return{run:R,update:L,get reading(){return T===0?0:T===1?1:.24},get paused(){return!!h}}}const fo=q(0,-19.977,4),d1=new T0().setFromAxisAngle(q(.274,.288,.917).normalize(),-.246).multiply(new T0(-.236,-.012,.067,.969).normalize()),oo=q(0,-50,-15),uo=(i,l,s)=>q(i,l,s).sub(fo).applyQuaternion(d1).add(fo).add(oo),x0=14605523,r0=10922409,a0=5396314,X0=1513242,Se=12025381,re=Math.PI/2,Z0=[-1,1];function on(i,l,s,t,o){const b=fo.clone().add(oo).clone().lerp(uo(0,-20.66,4),.5),g=oo.length();i(...fo.toArray(),new T0().setFromUnitVectors(q(0,0,1),oo.clone().normalize()),()=>{for(const n of[0,g])o.tube(0,0,n,1.267,.57,a0,20),s.tube(0,0,n+.28,1.405,.13,r0,24);for(let n=0;n<4;n++)i(0,0,0,[0,0,n*re],()=>{s.tube(-.764,.764,g*.5,.089,g,r0,8),s.tube(-.512,.578,g*.5,.072,g,n%2?x0:Se,6);for(let a=0;a<20;a++){const e=(a%2?1:-1)*.747,r=a*g/20;s.beam([e,.764,r],[-e,.764,r+g/20],.099,r0),s.box(0,.761,r,1.63,.12,.19,a%3?a0:r0),a%5===2&&t.box(.02,.772,r+.73,1.37,.45,1.39,n%3?x0:a0)}});o.tube(0,0,g/2,.427,g,a0,12)}),t.barrel(b.x,b.y,Array.from({length:15},(n,a)=>{const e=Math.PI*.97*(a/14-.5);return[b.z+1.76*Math.sin(e),1.76*Math.cos(e)]}),x0,32,!0);const m=uo(0,0,0);i(...m.toArray(),d1,()=>an(i,l,s,t,o))}function an(i,l,s,t,o){const w=u0(147038);function b(n,a){o.barrel(0,0,[[n-.51,a],[n-.421,a+.021],[n-.388,a+.021],[n-.305,a],[n-.092,a*.71],[n+.023,a*.63]],r0,48,!0);for(let e=0;e<12;e++)i(0,0,0,[0,0,$*e/12],()=>{s.beam([0,a,n-.32],[0,.67*a,n+.046],.053,a0,.097);for(const r of[-.064,.043])s.tube(.123,.98*a,n-.28+r,.033,.33,Se,6);s.box(0,.895*a,n-.184,.21,.193,.132,e%3?r0:X0,[-.35,0,0]),s.tube(0,.614*a,n+.057,.053,.115,a0,7)});o.barrel(0,0,[[n,.641*a],[n+.09,.639*a],[n+.18,.56*a],[n+.297,.56*a],[n+.301,.511*a],[n+.18,.518*a]],a0,40),s.tube(0,0,n+.114,.511*a,.105,r0,40),s.tube(0,0,n+.153,.48*a,.051,a0,40),o.tube(0,0,n+.163,.454*a,.063,r0,40);for(const e of Z0)s.box(e*.352*a,.06,n+.223,.1,.44,.087,Se)}function g(n,a,e,r,u){for(let f=0;f<r;f++)i(0,0,0,[0,0,$*f/r+re],()=>{for(let p=0;p<e;p++){if((p+f+u)%4===1)continue;const d=(p+.5-e*.5)*a/e,c=.31*a/e;for(const x of Z0)s.box(0,n+.018,d+c*x,.104,.072,.091,a0);s.hose([[0,n+.036,d-c],[0,n+.107,d-c],[0,n+.139,d-c+.041],[0,n+.138,d+c-.056],[0,n+.117,d+c],[0,n+.042,d+c]],.026,(f+p)%5?Se:x0,5,8)}})}i(0,-25.89,4,[re,0,0],()=>{o.barrel(0,0,[[-5.96,1.05],[-5.49,1.48],[-5.13,1.89],[-4.89,2.12],[4.94,2.12],[5.18,2.03]],a0,48,!0),l.coat(()=>Yo(l,2.151,-4.9,4.99,12238529,6),.5),g(2.158,9.8,6,8,1),b(5.471,2.15);for(let n=0;n<8;n++){const a=2.104*Math.cos(n*$/8),e=2.104*Math.sin(n*$/8);s.tube(a,e,5.071,.079,.267,r0,9)}for(let n=0;n<3;n++){const a=.81+n*.174;s.hose([[a,-1.21,-5.48],[a,-1.98,-4.66],[a,-2.089,-3.48],[a,-2.033,1.6],[a,-2.157,3.21],[a,-2.014,4.78],[.845,-1.23,5.43]],.076,n===1?Se:a0,6,20)}for(let n=0;n<8;n++){const a=n*1.241-4.42;s.box(.991,-1.97,a,.69,.36,.112,r0,[0,0,.046]),o.box(-1.71,-1.39,a,.613,.416,1.16,n%4?a0:x0,[0,0,.673])}for(const n of Z0)i(n*2.14,0,-.614,[0,n*re,0],()=>{s.tube(0,0,.027,.449,.176,a0,28),s.tube(0,0,.119,.338,.107,r0,24),s.tube(0,0,.166,.292,.049,X0,24);for(let a=0;a<8;a++)s.tube(.382*Math.cos(a*$/8),.382*Math.sin(a*$/8),.128,.03,.051,x0,8)})}),i(0,-28.339,8.362,[0,0,.025],()=>{o.barrel(0,0,[[-2.797,1.32],[-2.316,1.37],[-2.145,1.797],[-1.886,2.04],[1.613,2.04],[1.81,2.017]],a0,48,!0),l.coat(()=>Yo(l,2.073,-1.729,1.713,12041926,2),.564);const a=[[-.016,0],[-.01,.012],[0,.014],[.01,.012],[.016,0]],e=(r,u,f)=>q(Math.cos(r)*(2.073+f),Math.sin(r)*(2.073+f),u);for(let r=0;r<16;r++){const u=$*r/16,f=(r+12)%16;if(!(f===3||f===11))for(const p of Z0){const d=p*.839;for(const c of[-.625,-.448,.421,.627]){const x=a.map(([z,v])=>Array.from({length:7},(y,A)=>e(u+.027+A*.056,d+c+z,.0058+v)));s.surface(x,10398904,!1,!1)}for(const c of[.027,.187,.36]){const x=[-.67,-.625,0,.625,.67].map((z,v)=>a.map(([y,A])=>e(u+c+y/2.073,d+z,v===0||v===4?.003:.008+A)));s.surface(x,c===.187?11449791:8753564,!1,!1)}if(r%3!==2){const c=u+.25,x=e(c,d+p*.284,.012);s.box(...x.toArray(),.017,.154,.047,1514274,[0,0,c]);for(let z=0;z<5;z++){const v=e(c+.012*z-.024,d+p*.284,.022);s.box(...v.toArray(),.004,.013,z%2?.021:.013,11443068,[0,0,c])}}}}g(2.073,3.41,2,16,2);for(let r=0;r<16;r++)i(0,0,0,[0,0,$*r/16],()=>{for(let u of Z0)o.box(0,2.073-.006,u*1.812,.801,.153,.215,r0),s.box(.205,2.073+.075,u*1.81,.142,.009,.061,X0),s.box(-.21,2.073+.067,u*1.811,.059,.037,.09,a0);if(s.box(.392,2.073-.011,1.972,.044,.065,.452,a0),r===7){for(const u of Z0)t.box(.006,2.073-.02,.984*u,.421,.164,.482,x0,[.07*u,-.061,.018]),s.box(-.192,2.073+.06,.976*u,.083,.036,.39,r0),s.tube(.077,2.073+.083,1.129*u,.042,.082,a0,8,[re,0,0]);for(const u of[.074,.122])s.hose([[u,2.073+.049,-.98],[u+.053,2.073+.164,-.72],[u+.028,2.073+.191,-.44],[u,2.073+.18,.35],[u+.009,2.073+.148,.726],[u,2.073+.081,.96]],.019,a0,5)}else r%4===3&&(s.box(0,2.073+.027,0,.248,.136,.526,r0),i(0,2.073+.188,0,[-re,0,0],()=>{s.tube(0,0,0,.277,.29,a0,20),s.tube(0,0,.158,.22,.068,X0,20),s.tube(0,0,.219,.071,.128,a0,12),s.box(0,.019,.287,.104,.043,.072,Se,[.211,.013,.136]);for(let u=0;u<5;u++){const f=$*u/5+.158;s.tube(Math.sin(f)*.251,Math.cos(f)*.251,.163,.021,.064,x0,6)}for(let u=0;u<5;u++)s.tube(.154*Math.sin(u*$/5),.154*Math.cos(u*$/5),.205,.02,.078,r0,6)}))});o.barrel(0,0,[[1.88,2.058],[2.395,2.096],[2.403,2.039],[1.883,2.027]],(r,u)=>u>=42&&u<=47||u===8||u===9?null:r===1?x0:r0,64);for(let r=0;r<40;r++)r>=26&&r<=30||i(0,0,0,[0,0,r*$/40],()=>{s.tube(0,2.104,2.246,.019,.064,X0,6,[re,0,0]),r%6===1&&s.box(.101,2.12,2.126,.071,.048,.202,a0)});for(let r of Z0){const u=r>0?1.51:-1.17;t.box(1.032,-1.866,u,.369,.266,.623,x0,[.132,-.271,.517]),s.hose([[.841,-1.89,u+.163],[.892,-2.156,u+.312],[1.179,-2.064,u+.273],[1.335,-1.749,u-.009],[1.414,-1.624,u-.214]],.037,r0)}o.barrel(0,0,[[1.781,2.052],[1.91,1.916],[2.195,1.36],[2.349,.854],[2.39,.667]],(r,u)=>u%4===0?a0:r0,36,!0);for(let r=0;r<16;r++){const u=r*$/16;i(0,0,0,[0,0,u],()=>{s.beam([0,.786,2.407],[0,1.964,1.887],.05,a0,.074),!(r===0||r===4||r===9||r===12)&&(o.box(0,1.942,2.125,.621,.094,.467,a0),s.box(.376,1.928,2.1,.062,.124,.477,a0),s.box(.273,1.994,2.254,.127,.085,.056,Se))})}for(const r of Z0)t.box(-1.48,r*.857,2.128,.421,.587,.514,x0,[.041,.167,r*.458]),s.box(.458,r*.442,2.453,.107,.229,.127,r0);s.tube(0,0,2.419,.688,.16,X0,36),t.tube(0,0,2.553,.527,.22,x0,28),s.tube(0,0,2.677,.482,.091,a0,26),s.tube(0,0,2.747,.314,.072,r0,22),s.box(0,0,2.812,.314,.108,.087,X0);for(let r=0;r<3;r++)s.hose([[-.376,.165,2.599],[-.97,.239+r*.081,2.442],[-1.068,.041,2.391],[-1.526,-.482,2.114]],.042,r===2?X0:r0);t.box(1.08,-.94,2.377,.617,.42,.614,x0,[.093,-.16,-.413]),s.tube(1.08,-.94,2.839,.178,.471,X0,15),s.tube(1.08,-.94,3.109,.266,.085,r0,21)}),o.box(0,-34.81,3.122,3.13,7.35,.422,a0);for(let n of Z0){o.box(n*1.642,-34.867,3.131,.184,7.335,.743,r0),s.tube(n*1.698,-34.972,3.379,.072,7.173,Se,8,[re,0,0]),s.beam([n*1.71,-37.82,3.08],[n*.93,-31.17,2.164],.112,r0);for(let a=0;a<5;a++){const e=-32.163-a*1.319,r=w(.57,1.16),u=n*.78;if(!(a===1&&n===-1)){t.box(u,e,3.222+.5*r,1.432,1.21,r,e0(x0,w(.48,1.01))),s.box(u,e,3.23+r,1.216,.982,.094,a0),s.tube(u-.194,e,3.302+r,.341,.157,r0,15),s.tube(u-.194,e,3.395+r,.251,.082,X0,14);for(let f=0;f<4;f++)s.box(u+.309+f*.078,e,3.337+r,.041,.783,.16,r0);s.hose([[u-.334,e+.331,r+3.27],[u-.384,e+.687,r+3.174],[u-.187,e+.702,3.574],[u+.361,e+.623,3.357]],.047,a%2?x0:a0)}}}i(.517,-20.416,5.759,[.226,.05,.012],()=>{for(const n of Z0){s.beam([1.26*n,1.291,-.672],[1.23*n,-.857,.54],.12,r0),s.beam([1.23*n,-.857,.54],[.42*n,.671,2.38],.094,r0);for(let a=0;a<5;a++){const e=.204*a;s.hose([[1.23*n,.88,-.191],[1.541*n,-.771,.444],[1.32*n,-.926,.81+e],[.42*n,.514,1.33+e],[.11*n,.434,2.056]],.041,a===1?Se:a%3?x0:X0)}}o.box(-.067,-.071,.971,1.216,1.47,1.614,a0),t.box(.422,-.314,1.314,.918,1.113,1.82,x0,[.08,.031,-.426]);for(let n=0;n<4;n++)s.tube(-.331+n*.211,-.923,1.3,.077,.497,n%3?x0:Se,11,[re,0,0]);s.tube(0,.342,2.626,.187,1.294,r0,12),t.box(-.37,.191,2.388,.85,.719,.843,r0,[.215,-.013,.023]),s.box(.29,.032,2.612,.377,.639,.277,X0)});for(const n of Z0){for(let a=0;a<2;a++){const e=1.84+.137*a;s.hose([[1.21*n,-30.972,4.96],[e*n,-30.379,5.411],[e*n,-29.881,5.61],[e*n,-28.967,5.64],[e*n,-25.64,5.514],[e*n,-24.935,5.41],[1.17*n,-24.31,5.337]],.047,a===1?a0:r0),s.hose([[1.31*n,-31.286,4.37],[1.606*n,-31.114,4.638],[1.847*n,-30.839,4.273],[2.12*n,-30.68,3.916],[2.21*n,-30.423,3.579],[2.107*n,-29.76,3.46]],.058,a===0?r0:x0)}for(let a=0;a<6;a++)s.box(1.892*n,-29.83+a*.82,5.546,.319,.087,.162,a0);i(n*1.387,-31.041,4.938,[.448,n*.691,.137],()=>{t.box(0,0,0,.479,.295,.659,x0),s.box(0,-.17,.099,.336,.128,.32,a0),s.tube(0,-.247,.099,.109,.113,r0,12,[re,0,0]);for(let a of Z0)s.beam([.22*a,-.29,.38],[.18*a,.41,-.677],.051,r0)});for(let a=0;a<4;a++){const e=-32.3-a*1.69;s.hose([[1.62*n,e+.32,3.39],[1.88*n,e+.29,3.61],[1.87*n,e-.294,3.58],[1.63*n,e-.324,3.4]],.041,a%2?a0:x0),s.box(1.56*n,e-.157,3.107,.36,.537,.254,w()>.5?r0:x0)}}const m=[[-.51,-30.687,5.25],[-.829,-31.371,5.618],[-.784,-31.95,6.024],[-.294,-31.886,9.89],[-.668,-33.654,5.624],[-.382,-33.812,5.069],[-.23,-33.644,4.211]];for(let n=0;n<m.length-1;n++){const a=q(...m[n]),e=q(...m[n+1]).sub(a),r=e.length(),u=new T0().setFromUnitVectors(q(0,0,1),e.normalize());i(...m[n],u,()=>{const f=n%2?[0,re,0]:[re,0,0];s.tube(0,0,0,.322,.687,a0,20,f);for(const p of Z0){const d=n%2?[.351*p,0,0]:[0,.351*p,0];t.tube(...d,.272,.135,x0,16,f),s.tube(...d,.184,.153,r0,16,f)}if(i(0,0,0,f,()=>{for(let d of Z0){s.tube(0,0,.411*d,.238,.036,a0,16),s.tube(0,0,.434*d,.162,.029,X0,14),s.tube(0,0,.455*d,.147,.035,n===3?a0:r0,14),s.box(-.023,0,.478*d,.154,.063,.034,a0),t.box(-.062,.119,.368*d,.331,.299,.241,10328453,[.295,.093,1.282]),s.hose([[-.281,.154,.157*d],[-.224,.259,.442*d],[.083,.267,.51*d],[.248,.077,.472*d],[.291,.145,.217*d]],.034,x0);for(let c=0;c<6;c++)s.tube(.201*Math.sin(c*$/6),.201*Math.cos(c*$/6),.438*d,.022,.033,x0,6)}const p=Array.from({length:6},(d,c)=>Array.from({length:16},(x,z)=>{const v=z*$/16,y=w(.306,.389)-.053*Math.max(0,Math.abs(2.5-c)-1);return q(y*Math.cos(v),y*Math.sin(v),c*.128-.32+w(-.035,.035))}));t.surface(p,(d,c)=>c===11||c===12?null:11774104,!1),s.box(.192,-.261,.12,.219,.163,.246,r0,[.165,.21,-.643]),s.hose([[.03,.093,-.415],[.16,.246,-.428],[.31,.324,-.257],[.292,.365,.171],[.102,.367,.304],[0,.21,.461]],.036,x0,5,9)}),s.hose([[-.34,.051,-.21],[-.44,.182,.062],[-.441,.108,.371],[-.176,0,.561]],.036,n%2?a0:x0),s.tube(0,0,r*.5,.154,r,a0,12),r>2){s.tube(.113,.131,r*.5,.021,r-.401,r0,6),s.hose([[.161,.109,.386],[.207,.08,.647],[.119,.134,1.031],[.104,.149,r-.591],[.137,.227,r-.231]],.031,a0);for(let p=0;p<4;p++)s.box(.184,.007,.619+p*.076,.017,.148,.038,p===0?a0:x0);s.box(.181,.044,r-1.076,.046,.107,.293,r0),t.barrel(0,0,[[.235,.149],[.36,.183],[.478,.171],[r-.48,.162],[r-.31,.189],[r-.204,.14]],9933963,24);for(const p of[.367,.426,r-.376,r-.445])s.tube(0,0,p,.192,.054,r0,16);s.box(.201,0,r-.568,.115,.167,.239,X0)}else t.box(0,0,r*.5,.451,.388,r*.64,x0,[.051,.034,.178])})}}function sn(i,l,s,t,o,w){const n=i.extensions.has("EXT_color_buffer_float")?kt:wo,a=new ma(256,{type:n,generateMipmaps:!0,minFilter:Mo,depthBuffer:!1}),e=new ha(.35,22e5,a);e.coordinateSystem=i.coordinateSystem,e.updateCoordinateSystem();const r=new G0(256,256,{type:n,depthTexture:new Ga(256,256,w?$a:Ya)}),u=new G0(256/2,256/2,{type:n,depthBuffer:!1}),f="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",p={value:Math.log2(2200001)},d={value:new L0(.35*22e5/(22e5-.35),.35/(22e5-.35))},c=t1(o,r.depthTexture,f,p,d),x=c.uniforms;x.screenHeight.value=u.height,x.slope.value.set(-1,-1),x.guard.value.set(2,2);const z=new w0({uniforms:{surface:{value:r.texture},cloud:{value:u.texture},depth:{value:r.depthTexture},cutoff:{value:w?d.value.x/90-d.value.y:Math.log2(91)/p.value}},vertexShader:f,fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),v=new Ot,y=new B0(new ca(2,2),c);y.frustumCulled=!1;const A=new G0(18,18,{type:n,depthBuffer:!1}),T=new w0({uniforms:{field:{value:a.texture}},vertexShader:f,depthWrite:!1,depthTest:!1,fragmentShader:`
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
    `}),S=new V0,h=new V0,k=new Bt;t.setProbe(a.texture,A.texture);let M=0,R=-1/0;function D(L){const C=o.terrainTime.value,F=h.distanceToSquared(o.solar.value)>1e-6||!k.equals(o.climate.value),N=S.distanceToSquared(L);if(!M||F||N>4e3*4e3){if(!F&&N<25600&&C>=R&&C-R<(o.altitude.value<24e3?1.2:18))return;S.copy(L),k.copy(o.climate.value),h.copy(o.solar.value),R=C,M=6}const V=6-M,H=e.children[V],E=i.getRenderTarget(),U=s.visible;e.position.copy(s.position),e.updateMatrixWorld(!0),s.visible=!1,i.setRenderTarget(r),i.clear(),i.render(l,H),s.visible=U,x.basis.value.setFromMatrix4(H.matrixWorld),x.from.value.subVectors(e.position,o.terrainBase.value),y.material=c,i.setRenderTarget(u),i.render(y,v),y.material=z,a.texture.generateMipmaps=V===5,i.setRenderTarget(a,V),i.render(y,v),V===5&&(i.setRenderTarget(A),y.material=T,i.render(y,v)),i.setRenderTarget(E),M--}function P(){for(let L=0;L<6;L++)D(s.position)}return{init:P,take:D}}function nn(i,l,s,t,o,w){const b=s.localToWorld(uo(6.25,-28.7,9.61)),g=s.children.find(r=>r.material===w),{labEnvironment:m,reflected:n}=w.uniforms,a=new V0;let e;return function(u,f){const p=s.position.distanceTo(u);if(n.value=1-i0.smoothstep(p,305,450),p>=450||a.distanceToSquared(f)<1e-6)return;if(!e){const z=new ma(128,{type:i.extensions.has("EXT_color_buffer_float")?kt:wo,minFilter:Mo,generateMipmaps:!0});e=new ha(.17,22e5,z),e.position.copy(b),m.value=z.texture}const d=[g,t,o],c=d.map(z=>z.visible),x=i.autoClear;try{i.autoClear=!0;for(const z of d)z.visible=!1;e.update(i,l),a.copy(f)}finally{i.autoClear=x,d.forEach((z,v)=>z.visible=c[v])}}}function rn(i,l,s){const t=new $1(2.34,2.34,1);t.translate(0,0,.5);const o={time:{value:0},power:{value:0},noise:{value:l}},w=new w0({uniforms:o,transparent:!0,side:Ha,depthWrite:!1,blending:Re,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    uniform float power;
    varying vec3 entry,eye;
    void main(){
      entry=position*vec3(1.,1.,1.34+power*8.9);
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
      float len=1.34+power*8.9;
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
    }`});for(const b of i.outlets){const g=new B0(t,w);g.position.set(0,0,1.111),g.frustumCulled=!1,b.add(g)}return(b,g)=>{const m=.071+g.throttle*.38+g.boost*.61+g.kick*.21;o.time.value=b,o.power.value=m,s.power.value.set(b,m,g.boost);for(let n=0;n<2;n++){const a=i.outlets[n],e=i.jets[n],r=n===0?-1:1,u=.966+.071*m+.022*g.kick;a.scale.set(u,u,1-.063*g.boost),a.rotation.set(.083*g.spin.x-.03*g.spin.z*r+.04*g.vector.y,.08*g.spin.y-.04*g.vector.x,0),e.scale.setScalar(3.89+1.93*m),e.material.opacity=.249+.37*m+.024*Math.sin(41*b)}}}function ln(i,l,{home:s,helmet:t,panel:o},w,b,g){const n=new ma(192,{type:i.extensions.has("EXT_color_buffer_float")?kt:wo,minFilter:Mo,generateMipmaps:!0}),a=new ha(.046,5,n),e=new V0(0,1.473,-3.291),r=new w0({uniforms:{cabin:{value:n.texture},center:{value:e},solar:{value:le},pits:{value:b},weight:{value:0}},vertexShader:`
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
      }`,side:Y1,transparent:!0,depthWrite:!1,blending:Re}),u=new B0(w.geometry,r);u.renderOrder=82,u.visible=!1,l.add(u),o.uniforms.seat.value=e,g.uniforms.cabinFrame.value=l.matrixWorld,g.uniforms.scuffs.value=b;let f=-1,p=0;const d=new go;return function(x,z=!1){if(u.visible=x>.943,g.uniforms.surround.value=z?n.texture:null,!u.visible&&!z){f=-1;return}if(r.uniforms.weight.value=i0.smoothstep(x,.945,.998),f>=0&&++p%2)return;const v=i.getRenderTarget(),y=i.getClearAlpha();if(i.getClearColor(d),i.setClearColor(0,0),l.updateWorldMatrix(!0,!1),a.quaternion.copy(l.quaternion),a.position.copy(e).applyQuaternion(a.quaternion).add(l.position),a.updateMatrixWorld(!0),o.uniforms.inside.value=null,t.visible=!1,f<0){n.texture.generateMipmaps=!0;const A=i.autoClear;i.autoClear=!0,a.update(i,s),i.autoClear=A,f=0}else n.texture.generateMipmaps=f===5,i.setRenderTarget(n,f),i.clear(),i.render(s,a.children[f]),f=(f+1)%6;i.setRenderTarget(v),t.visible=!0,o.uniforms.inside.value=n.texture,i.setClearColor(d,y)}}function cn(){let i,l,s,t,o,w,b,g,m,n=!1,a=-1,e=!1,r=!1;function u(){const x=i=new AudioContext,z=(h,k=0)=>{const M=x.createGain();return M.gain.value=k,M.connect(h),M},v=(h,k,M,R)=>{const D=x.createBiquadFilter();return D.type=k,D.frequency.value=M,D.Q.value=R,D.connect(h),D},y=x.createDynamicsCompressor();y.threshold.value=-12,y.ratio.value=4,y.attack.value=.005,y.release.value=.18,y.connect(x.destination),l=z(y),s=v(l,"lowpass",750,.59);const A=x.createBuffer(1,x.sampleRate*5,x.sampleRate),T=A.getChannelData(0);for(let h=0;h<T.length;h++)T[h]=Math.random()*2-1;const S=x.createBufferSource();S.buffer=A,S.loop=!0,o=z(v(s,"lowpass",112,3.1)),w=z(v(s,"bandpass",618,.75)),b=z(v(s,"highpass",950,1.8)),m=x.createStereoPanner(),m.connect(b),S.connect(o),S.connect(w),S.connect(m),S.start(),g=z(s),t=[32.68,33.073,49.13,65.4,98.6,131.1,263.1,521.4,527.59].map((h,k)=>{const M=x.createOscillator();M.type=k===2||k===4?"triangle":"sine",M.frequency.value=h;const R=x.createStereoPanner();return R.pan.value=k%2?-.39:.39,R.connect(g),M.connect(z(R,[.102,.101,.052,.042,.027,.019,.012,.008,.006][k])),M.start(),{oscillator:M,hz:h}})}function f(x,z,v,y,A){const T=i.createOscillator(),S=i.createGain();T.type="triangle",T.frequency.setValueAtTime(z,x),T.frequency.exponentialRampToValueAtTime(v,x+A*.67),S.gain.setValueAtTime(1e-4,x),S.gain.exponentialRampToValueAtTime(y,x+.019),S.gain.exponentialRampToValueAtTime(1e-4,x+A),T.connect(S).connect(s),T.start(x),T.stop(x+A),T.onended=()=>{T.disconnect(),S.disconnect()}}function p(){return i||u(),n=!n,n&&i.resume(),a=-1,n}function d(x,z,v){if(!i)return;const y=i.currentTime;if(!n||v){l.gain.setTargetAtTime(0,y,.04),a=-1;return}if(y-a<.021)return;const A=x.throttle,T=x.boost,S=Math.min(1.35,x.velocity.length()/Ja),h=Math.min(1,Math.abs(x.vector.x)+Math.abs(x.vector.y)+x.spin.length()*.59);T>.17&&!e&&(f(y,108,32,.54,.96),f(y+.054,174,48,.21,.74),f(y+.102,354,921,.04,.72),e=!0),T<.068&&e&&(f(y,264,61,.123,.64),e=!1),x.jolt>.24&&!r&&f(y,129,28,.37,.57),r=x.jolt>.13;const k=(M,R,D)=>M.setTargetAtTime(R,y,D);a<0&&k(l.gain,.71,.071),k(s.frequency,(1240+A*890+840*T)*(1-.66*z),.13),k(o.gain,.28+.58*A+.59*T+.66*x.kick+.52*x.jolt,.041),k(w.gain,.041+.114*A+.113*T+.31*x.kick,.084),k(b.gain,.008+.039*S+.166*h+.19*x.jolt+.31*x.heat+.17*x.air*S+.077*Math.max(0,x.vector.z),.047),k(m.pan,x.vector.x*.53,.053),k(g.gain,.33+.39*A+.51*S,.089);for(const{oscillator:M,hz:R}of t){const D=R>150?1+.45*A+.68*T+.23*S:1+.22*A+.16*T+.32*S;k(M.frequency,R*D,R>150?.257:.129)}a=y}function c(x){if(!i||!n)return;const z=i.currentTime;x==="pulse"?(f(z,964,141,.11,.144),f(z,153,49,.183,.156)):(f(z,x==="impact"?123:81,27,.47,.91),f(z+.014,319,68,.108,.43),f(z+.087,89,29,.23,.68))}return{toggle:p,update:d,event:c}}function fn(i){const l=new O0,s=new Z(5.65),t=new Z;s.fair([[-8,.175,-.09,.24],[-5,.62,-.45,.67],[-1,1.381,-.77,1.23],[2,1.6,-.92,1.45],[4.2,1.02,-.61,.9]],13421247,.694,12,1),s.fair([[-5,.22,.41,.75],[-1.44,.67,1,2.01],[.9,.654,1.23,1.67]],2239024,.85,12,1);for(const o of[-1,1])s.plate([[o,-4],[o*2.3,-2.7],[o*8.3,3.88],[o*8.1,4.8],[o*5.51,4.63],[o,2.3]],-.45,.012,8750464,.072),s.plate([[o*3.44,-1.1],[o*4.26,-.19],[o*4.26,3.85],[o*3.44,3.41]],.013,.026,10370337),s.tube(o*7.74,-.224,3,.188,4.24,3290168,8),s.barrel(o*1.82,.142,[[-3.63,.366],[-1.32,.814],[1.6,.903],[2.1,.866],[4.57,.744]],(w,b)=>w===1?11644840:b%2?4276809:2698289,10,!0),s.beam([o*1.76,.21,1.82],[o*3.24,2.634,4.58],.137,6645353,1.36),t.tube(o*1.82,.14,4.602,.524,.154,e0(6867967,9),10),t.box(7.74*o,-.22,5.11,.192,.148,.13,e0(16071697,8)),s.tube(o*1.82,.142,3.88,.836,.42,4869976,10),s.tube(o*1.82,.142,4.38,.796,.28,1448222,10),s.tube(o*3.672,.073,1.77,.164,3.63,7632250,7);return s.mesh(l,i.hull,!1),t.mesh(l,i.lights,!1),l}function dn(i,l){const s=u0(1131),t=[];for(let r=0;r<13;r++){const u=new O0,f=new Z(6),p=new Z;i.add(u);const d=r<5?260:920;u.position.set(s(-.68,.68)*d,s(-.2,.26)*d,-d*s(.51,2.2));for(let c=0;c<29;c++){const x=s(-.56,.56)*d,z=s(-.45,.45)*d,v=s(-.57,.7)*d;let y=(.075+.88*s()**4)*d*.0035;c===0&&(y*=3);const A=e0(s()<.3?10260345:5328460,s(.44,1.26)),T=[s(0,6),s(0,6),s(0,6)];f.box(x,z,v,y*1.71,y*.43,y,A,T),c%4===0&&f.box(x+y*.56,z,v,y*.37,y*2.03,y*.32,3355190,T),c%10===0&&p.box(x,z,v,y*.21,y*.31,y*1.46,e0(16766364,1.13),T)}f.mesh(u,l.rail,!1),p.mesh(u,l.lights,!1),t.push(u)}const o=new Ee,w=[];for(let r=0;r<1820;r++)w.push(s(-125,125),s(-125,125),s(-125,125));o.setAttribute("position",new A0(w,3));const b=new w0({uniforms:{time:{value:0},intensity:{value:1}},vertexShader:`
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
    }`,depthWrite:!1,transparent:!0,blending:Re}),g=new pa(o,b);g.frustumCulled=!1,i.add(g);const m=new Ee,n=new Float32Array(w.length*2);for(let r=0;r<w.length;r+=3){const u=w[r],f=w[r+1],p=w[r+2];n.set([u,f,p,u,f,p],r*2)}m.setAttribute("position",new A0(n,3));const a=new w0({uniforms:{time:b.uniforms.time,velocity:{value:q()}},transparent:!0,blending:Re,depthWrite:!1,vertexShader:`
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
      }`}),e=new Wa(m,a);return e.frustumCulled=!1,i.add(e),(r,u,f)=>{e.visible=!!f&&u>16,e.visible&&a.uniforms.velocity.value.copy(f);for(let p=0;p<t.length;p++){const d=r*(.006+74e-5*p);t[p].rotation.set(-d*.416,d*(p%2?1:-1),d*.28)}b.uniforms.time.value=r,b.uniforms.intensity.value=.62+Math.min(.63,u*.0039)}}function un(i,l,s){const t=fn(l),o=dn(i,l),w=[],b=[{points:[[-131,53,-376],[-51,92,-483],[388,184,-907],[949,-90,-1589],[1812,-375,-2807],[1779,395,-3815],[102,439,-4357],[-91,-164,-2148],[-99,-83,-959]],speed:73,count:4,offset:.029,scale:1.32},{points:[[433,-31,-724],[176,26,-528],[-53,99,-841],[-123,32,-1653],[559,-207,-2495],[1542,286,-1673],[945,69,-857]],speed:58,count:3,offset:.051,scale:1.27},{points:[[-120,68,480],[13,34,45],[58,29,-245],[143,13,-580],[146,-270,-1483],[522,-621,-1027],[444,-172,580]],speed:101,count:3,offset:.985,scale:.94},{points:[[663,316,-2368],[-242,611,-2491],[-822,928,-1211],[144,572,100],[573,263,-654]],speed:93,count:5,offset:.01,scale:1.33},{points:[[-92,-56,-314],[-38,24,-796],[240,321,-2835],[2658,1285,-3561],[1825,280,1259],[-435,-258,842]],speed:126,count:3,offset:.225,scale:1.03}];for(const{points:v,speed:y,count:A,offset:T,scale:S}of b){const h=new Qe(v.map(M=>q(...M)),!0);h.arcLengthDivisions=640;const k=h.getLength();for(let M=0;M<A;M++){const R=new X1;R.scale.setScalar(S),R.isTraffic=!0,s.push(R);const D=Math.ceil(M/2),P=D*(M%2?-1:1);w.push({obj:R,curve:h,length:k,speed:y,offset:T-D*33/k,side:P})}}const g=w.length,m=t.children.map(({material:v,geometry:y})=>{const A=new Z1(y,v,g);return A.instanceMatrix.setUsage(Ve),A.frustumCulled=!1,i.add(A),A}),n=new A0(new Float32Array(g*6),3);n.setUsage(Ve);const a=new Ee;a.setAttribute("position",n);const e=new pa(a,new w0({transparent:!0,depthWrite:!1,blending:Re,vertexShader:`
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
    `}));e.frustumCulled=!1,i.add(e);const r=q(),u=q(),f=q(),p=q(),d=q(),c=q(0,1,0),x=q(),z=new $0;return(v,y,A)=>{let T=0;for(const S of w){const h=(1+S.offset+v*S.speed/S.length)%1;S.curve.getPointAt(h,u),S.curve.getTangentAt(h,f),S.curve.getTangentAt((h+.012)%1,d),p.crossVectors(f,c).normalize(),S.obj.position.copy(u).addScaledVector(p,S.side*29),S.obj.position.y+=S.side*8,z.lookAt(x,f,c),S.obj.quaternion.setFromRotationMatrix(z),S.obj.rotateZ(-.285-d.dot(p)*1.28+.078*S.side),S.obj.updateMatrix();for(const k of m)k.setMatrixAt(T,S.obj.matrix);for(let k=0;k<2;k++)r.set(k?1.82:-1.82,.14,4.828).applyMatrix4(S.obj.matrix),n.setXYZ(2*T+k,r.x,r.y,r.z);T++}for(const S of m)S.instanceMatrix.needsUpdate=!0;n.needsUpdate=!0,o(v,y,A)}}function hn(i){const l=i.getContext(),s=l.getExtension("WEBGL_debug_renderer_info"),t=s?l.getParameter(s.UNMASKED_RENDERER_WEBGL):"",o=/swiftshader|llvmpipe|software/i.test(t),w=matchMedia("(pointer:coarse)").matches,b=o?72e4:w?154e4:372e4,g=Math.min(i.capabilities.maxTextureSize,o?1536:w?2048:4096),m=o?0:Math.min(i.capabilities.maxSamples,w?2:4);return{budget:b,shadowSize:g,samples:m}}function pn(i,l,s,t){let o=1,w=0,b=0,g=0,m=0,n=1;function a(){const e=Math.max(1,innerWidth),r=Math.max(1,innerHeight),u=Math.min(devicePixelRatio,Math.sqrt(t.budget/(e*r)))*o;i.aspect=e/r,i.updateProjectionMatrix();const f=e*r*u*u>264e4?Math.min(2,t.samples):t.samples;l.resize(e*u,r*u,o<.7?0:f),s.setDensity(r*u),n=1.5}return window.addEventListener("resize",a),a(),e=>{if((n-=e)>0||e===0||document.hidden||(b+=e,w++,b<1.4))return;const r=w/b;w=0,b=0,g=r<48?g+1:0,m=r>58?m+1:0,g>=2&&o>.56?(o=Math.max(.56,o*(r<30?.72:.86)),a(),g=0):m>=6&&o<1&&(o=Math.min(1,o+.07),a(),m=0)}}const Aa=q(.442,.503,-1).normalize(),qo=.044,ao=q(-.048,.325,-1).normalize(),u1=674e4,mn=ao.clone().multiplyScalar(u1/.111).sub(Xo),vn=q(0,1,0).projectOnPlane(ao).normalize().applyAxisAngle(ao,.27).multiplyScalar(Math.sqrt(1-.249**2)).addScaledVector(ao,.249),za=q(4520688,624381,-12393461),Ta=85600,xn=`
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
`,Ra=`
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
`;function bn(i,l,s,t,o){const w=new mo(new Uint8Array(o),4096,1,Q1);w.generateMipmaps=!0,w.minFilter=xo,w.magFilter=la,w.needsUpdate=!0;const b={ringProfile:{value:w},giantCenter:{value:mn},giantRadius:{value:u1},ringPole:{value:vn}};t.wrapS=l.wrapS=s.wrapS=St;const g=new Ee;g.setAttribute("position",new A0([-1,-1,0,3,-1,0,-1,3,0],3));const m=new w0({uniforms:{...i.params,giant:{value:t},lunar:{value:l},relief:{value:s},satellite:{value:Aa},minorCenter:{value:za},minorRadius:{value:Ta},lunarRadius:{value:qo},...b,sun:{value:le},planet:{value:q1},limb:{value:F1}},depthWrite:!1,vertexShader:`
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
    ${Be}
    uniform vec3 sun,planet;
    uniform float limb;
    varying vec3 ray;
    ${Ra}
    ${xn}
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
    void main() {
      vec3 d=normalize(ray);

      vec3 col=space(d);
      float sampleWidth=length(dFdy(d));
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
    }`}),n=new B0(g,m);n.frustumCulled=!1,n.renderOrder=999;const a=u0(1358),e=[],r=[],u=[];for(let x=0;x<44e3;x++){const z=a(0,$),v=a(-1,1),y=Math.sqrt(1-v*v),A=y*Math.cos(z),T=y*Math.sin(z),S=new V0(A,v,T);if(S.dot(Aa)>Math.sqrt(1-qo*qo))continue;const h=Math.pow(a(),12),k=(.008+a(.005,.053)+.46*h*h)*Math.min(1,3*(1-S.dot(le)));e.push(A,v,T),r.push(k*a(.61,1),k*.89,k*a(.76,1.4)),u.push(a(.45,1.1)+h*1.32)}const f=new Ee;f.setAttribute("position",new A0(e,3)),f.setAttribute("color",new A0(r,3)),f.setAttribute("size",new A0(u,1));const p=new w0({vertexColors:!0,transparent:!0,blending:Re,depthWrite:!1,uniforms:{...i.params,scale:{value:1},...b,minorCenter:{value:za},minorRadius:{value:Ta}},vertexShader:`
    ${Ra}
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
    void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(tint*exp(-dot(q,q)*13.),1.);}`}),d=new pa(f,p);d.frustumCulled=!1,n.add(d);let c=1;return d.onBeforeRender=(x,z,v)=>{p.uniforms.scale.value=v.fov<0?.25:c},n.setDensity=x=>{c=Math.min(1.9,x/960)},n}const gn=`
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
}`,yn=`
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
}`;function wn(i,l,s,t,o,w,b){const g=Array.from({length:2},()=>new G0(1,1,{type:b,depthBuffer:!1})),m=w.uniforms,n=i(gn,{depth:o.depthTexture,img:o.texture,clipAB:m.clipAB.value,logRange:m.logRange.value,px:m.px.value,focus:1,scale:0}),a=i(yn,{field:g[0].texture,aspect:new L0,feather:0});return m.apertureImage={value:null},m.defocus={value:0},function(r,u){const f=u>.001&&r>.12;if(m.defocus.value=f?1:0,!f)return;const p=o.height,d=o.width/p,c=.012/m.slope.value.y,x=.026,z=u*.009*c/(.024*Math.max(.08,r-c)*x),v=Math.min(656,Math.max(1,p>>1)),y=Math.max(1,Math.round(v*d));for(const A of g)A.setSize(y,v);n.uniforms.img.value=m.img.value,n.uniforms.focus.value=r,n.uniforms.scale.value=z,a.uniforms.aspect.value.set(x/d,x),a.uniforms.feather.value=1/(v*x),s.material=n,l.setRenderTarget(g[0]),l.render(s,t),s.material=a,l.setRenderTarget(g[1]),l.render(s,t),m.apertureImage.value=g[1].texture}}function Mn(){const i=document.createElement("canvas"),l=1536,s=1024;i.width=l,i.height=s;const t=i.getContext("2d"),o=u0(4851);t.fillStyle="black",t.fillRect(0,0,l,s);for(let b=0;b<6700;b++){const g=o(0,l),m=o(0,s);t.strokeStyle="rgba(255,255,255,"+o(.04,.39)+")",t.lineWidth=o(.2,1.12),t.beginPath();const n=o(1,4);t.ellipse(g,m,n*.37,n,o(0,6),0,o(.5,5)),t.stroke()}for(let b=0;b<1520;b++){const g=o(0,l),m=o(0,s),n=o(0,6),a=o(4,41);t.strokeStyle="rgba(255,255,255,"+o(.016,.125)+")",t.lineWidth=o(.17,.94),t.beginPath(),t.moveTo(g,m),t.lineTo(g+a*Math.sin(n),m+a*Math.cos(n)),t.stroke()}const w=new bo(i);return w.wrapS=w.wrapT=St,w}const Ea=`
varying vec2 st;
void main(){st=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,Sn=`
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
}`,kn=`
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
}`,An=`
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
    c=mix(c,vec3(dot(c,vec3(.239,.674,.087))),.092)*vec3(1.04,1.,.976);
  }
  c=tonemap(c*exposure*metered*vignette);
  
  c=mix(vec3(dot(c,vec3(.27,.65,.08))),c,.969);
  c*=.91+.094*smoothstep(vec3(.05),vec3(.37),c);
  c+=vec3(.003,.004,.005)*(1.-c);
  float grain=hash(gl_FragCoord.xy+fract(time)*128.)-.5;
  gl_FragColor=vec4(c+grain*(.005+.014*c.g),1.);
}`;function zn(i,l,s,t){const w=i.extensions.has("EXT_color_buffer_float")?kt:wo,b=new G0(1,1,{type:w,depthBuffer:!1}),g=new G0(1,1,{type:w,depthBuffer:!1});let m=!1;const n=new G0(1,1,{type:w,samples:4,depthTexture:new Ga(1,1,s?$a:Ya)}),a=Array.from({length:6},()=>new G0(1,1,{type:w,depthBuffer:!1})),e=new Ee;e.setAttribute("position",new A0([-1,-1,0,3,-1,0,-1,3,0],3));const r=new Ot;function u(U,j){const _={};for(const[O,K]of Object.entries(j))_[O]={value:K};return new w0({uniforms:_,vertexShader:Ea,fragmentShader:U,depthTest:!1,depthWrite:!1})}const f=u(Sn,{img:null,weather:b.texture,lensDepth:n.depthTexture,ground:0,nearThreshold:s?(l.near*l.far/90-l.near)/(l.far-l.near):Math.log2(91)/Math.log2(l.far+1),first:0,px:new L0}),p=[0,1].map(()=>new G0(1,1,{type:w,depthBuffer:!1})),d=u(kn,{radiance:n.texture,cover:b.texture,slope:new L0,sunCenter:new V0,reduced:a.at(-1).texture,history:p[0].texture,delta:-1,heightM:0});let c=0;const x=u(An,{clouds:b.texture,heightM:0,heat:0,throughGlass:0,iris:p[0].texture,img:n.texture,depth:n.depthTexture,px:new L0,source:new V0,previous:new $0,slope:new L0,shutter:0,cabin:0,head:new L0,glass:Mn(),clipAB:new L0(l.near*l.far/(l.far-l.near),l.near/(l.far-l.near)),logRange:Math.log2(l.far+1),time:0,exposure:1.034,engagement:0});a.forEach((U,j)=>x.uniforms["b"+j]={value:U.texture});const z=t1(t,n.depthTexture,Ea,x.uniforms.logRange,x.uniforms.clipAB),v=new G0(1,1,{depthBuffer:!1,format:vo,minFilter:wt,magFilter:wt}),y=u(`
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
    }`,{depth:n.depthTexture,cutoff:s?x.uniforms.clipAB.value.x/84-x.uniforms.clipAB.value.y:Math.log2(85)/x.uniforms.logRange.value});z.defines.NEAR_MASK=1,z.uniforms.openTiles={value:v.texture},z.uniforms.useMask={value:!1};const A=u(`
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
    }`,{air:g.texture,dense:0,packedRows:1,depth:n.depthTexture,clipAB:x.uniforms.clipAB.value,logRange:x.uniforms.logRange.value}),T=new B0(e,x);T.frustumCulled=!1;const S=wn(u,i,T,r,n,x,w),h=new G0(1,1,{type:w,depthBuffer:!1}),k=u(`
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
    }`,{radiance:n.texture,depth:n.depthTexture,weather:b.texture,cutoff:f.uniforms.nearThreshold.value}),M=new mo(new Uint8Array(4),1,1);M.needsUpdate=!0;let R,D;function P(U){R=U;const j=U.material;j.uniforms.pitting.value=x.uniforms.glass.value,D=new w0({defines:{...j.defines,REFRACT:1},uniforms:{...j.uniforms,background:{value:n.texture},backDepth:{value:n.depthTexture},weatherLayer:{value:b.texture},pixel:x.uniforms.px,frustum:x.uniforms.slope,logRange:x.uniforms.logRange,clipAB:x.uniforms.clipAB},vertexShader:j.vertexShader,fragmentShader:j.fragmentShader,vertexColors:!0,depthTest:!1,depthWrite:!1})}i.autoClear=!1;function L(U,j,_=4){U=Math.round(U),j=Math.round(j),n.samples!==_&&(n.dispose(),n.samples=_),i.setSize(U,j,!1),n.setSize(U,j),v.setSize(Math.ceil(U/4),Math.ceil(j/4)),m=U*j>=1228800;const O=Math.min(.753,Math.sqrt(518400/(U*j))),K=m?Math.max(2,2*Math.round(.5*U*O)):Math.max(1,Math.floor(U*O)),Q=Math.max(1,Math.floor(j*O));b.setSize(K,Q),g.setSize(m?K:1,m?Q:1),z.uniforms.screenHeight.value=Q;const X=m?2:1;z.uniforms.guard.value.set(Math.ceil(X*U/K+Math.max(2.29,1.18*U/j)+.5),Math.ceil(X*j/Q+Math.max(1.18,2.29*j/U)+.5)),x.uniforms.px.value.set(1/U,1/j);for(const W of a)U=Math.max(1,U>>1),j=Math.max(1,j>>1),W.setSize(U,j)}const C=new $0,F=new V0,N=new $0,V=new V0;let H=-1;function E(U,j,_,O,K,Q=0,X=0){const W=x.uniforms;W.cabin.value=i0.smoothstep(_,.94,1),W.head.value.set(O.yaw*.5,O.pitch*.5);const Y=j-H;W.shutter.value=Y>0&&Y<.065?Math.min(.79,.0048/Y):0,H=j,V.setScalar(0),K&&V.copy(K),V.sub(F),F.setScalar(0),K&&F.copy(K),V.lengthSq()>24e4&&(W.shutter.value=0),N.makeTranslation(V).multiply(l.matrixWorld),W.previous.value.multiplyMatrices(C,N),W.slope.value.set(1/l.projectionMatrix.elements[0],1/l.projectionMatrix.elements[5]),C.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);const t0=!!R&&R.parent.visible&&R.parent.parent.visible&&l.fov<24&&_<.5;t0&&(R.visible=!1),i.setRenderTarget(n),i.clear(),i.render(U,l),t0&&(R.visible=!0),W.heat.value=t.heating.value,W.engagement.value=t.engagement.value,W.exposure.value=1.034*2**t.exposure.value,W.heightM.value=t.altitude.value;const m0=_>.75&&m;z.uniforms.useMask.value=m0,m0&&(i.setRenderTarget(v),T.material=y,i.render(T,r)),T.material=z,z.uniforms.basis.value.setFromMatrix4(l.matrixWorld),z.uniforms.slope.value.copy(W.slope.value),z.uniforms.from.value.subVectors(l.position,t.terrainBase.value);const p0=m&&W.heightM.value<26300,F0=i0.smoothstep(W.heightM.value,19700,26300),I=p0&&F0===0;if(z.uniforms.detailBudget.value=p0?1-F0:0,z.uniforms.pixelStep.value=I?1/b.width:0,p0&&(g.viewport.z=I?b.width/2:b.width,A.uniforms.packedRows.value=Number(I),A.uniforms.dense.value=F0),i.setRenderTarget(p0?g:b),i.render(T,r),p0&&(T.material=A,i.setRenderTarget(b),i.render(T,r)),t0){h.setSize(n.width,n.height),i.setRenderTarget(h),T.material=k,i.render(T,r);const ae=R.material;R.material=D,i.render(R,l),R.material=ae}W.throughGlass.value=Number(t0);const G=t0?h:n;W.img.value=d.uniforms.radiance.value=G.texture,W.clouds.value=f.uniforms.weather.value=d.uniforms.cover.value=t0?M:b.texture,T.material=f,f.uniforms.ground.value=1-i0.smoothstep(W.heightM.value,4200,19500);let B=G;for(const ae of a)i.setRenderTarget(ae),f.uniforms.img.value=B.texture,f.uniforms.px.value.set(1/B.width,1/B.height),f.uniforms.first.value=B===G?1:0,f.uniformsNeedUpdate=!0,i.render(T,r),B=ae;T.material=d;const J=d.uniforms,o0=x.uniforms.source.value;o0.copy(le).transformDirection(l.matrixWorldInverse);const M0=-o0.z;o0.applyMatrix4(l.projectionMatrix).multiplyScalar(.5).addScalar(.5),o0.z=M0,J.sunCenter.value.copy(o0),J.slope.value.copy(W.slope.value),J.history.value=p[c].texture,J.heightM.value=W.heightM.value,J.delta.value=Y>.5?-1:Y,c=1-c,i.setRenderTarget(p[c]),i.render(T,r),W.iris.value=p[c].texture,S(Q,X),i.setRenderTarget(null),T.material=x,x.uniforms.time.value=j,i.render(T,r)}return{installPane:P,pits:x.uniforms.glass.value,render:E,resize:L,cut(){H=-1}}}const Ie=[[-6.15,.492,.389,.512],[-5.72,.716,.436,.851],[-5.19,.828,.491,1.277],[-4.63,.919,.531,1.703],[-4.2,.972,.571,1.949],[-3.88,.996,.591,2.067],[-3.46,1.018,.598,2.128],[-2.871,1.019,.625,2.141],[-2.341,.982,.648,2.049],[-1.849,.928,.671,1.862],[-1.26,.855,.674,1.545],[-.954,.749,.661,1.261]],Qo=Ie.length-1,Jo=i=>Ie[i+1][0]-Ie[i][0],Qt=(i,l)=>(Ie[i+1][l]-Ie[i][l])/Jo(i);function Ca(i,l){if(!i)return Qt(0,l);if(i===Qo)return Qt(Qo-1,l);const s=Qt(i-1,l),t=Qt(i,l);return s*t<=0?0:2*s*t/(s+t)}function Tn(i){let l=0;for(;l<Qo-1&&i>Ie[l+1][0];)l++;const s=(i-Ie[l][0])/Jo(l);return Ie[l].map((t,o)=>t+(Ie[l+1][o]-t)*s*s*(3-2*s)+s*(1-s)*Jo(l)*((1-s)*Ca(l,o)-s*Ca(l+1,o)))}const Da=i0.smoothstep;function De(i,l,s=0){const[,t,o,w]=Tn(i),b=Math.cos(l),g=Math.sin(l);return q((t+s)*b*Math.pow(1.012/(b*b+.012),.053),o+(w-o+s)*g*Math.pow(1.024/(g*g+.024),.101),i)}const H0=(i,l)=>Array.from({length:i+1},(s,t)=>l(t/i,t)),se=1842461,q0=3289907,be=7103318,Uo=10985104,xt=8947323,Tt=13223093;function Rn(){return Ce(1024,256,i=>{i.fillStyle="#272624",i.fillRect(8,16,98,225),i.fillStyle="#ebe4cf",i.font="bold 59px Helvetica Neue, Arial",i.fillText("7",38,117),i.fillRect(33,146,48,9),i.fillRect(33,163,48,9),i.fillStyle="#262626",i.font="600 56px Helvetica Neue, Arial",i.fillText("CANOPY   RELEASE",136,68),i.font="500 37px Helvetica Neue, Arial",i.fillText("PUSH   TO   UNLOCK",139,138),i.fillText("LIFT   HANDLE   FULLY",139,184),i.fillRect(137,218,572,6),i.beginPath(),i.moveTo(750,86);for(const[s,t]of[[893,86],[893,34],[1010,125],[893,217],[893,168],[750,168]])i.lineTo(s,t);i.closePath(),i.fill();const l=u0(147);for(let s=0;s<1470;s++)i.clearRect(l(0,1024),l(0,242),l(1,8),l(1,4))})}function En(i,l){const s=new O0,t=new Z(4.8),o=new Z(2.3),w=new Z;i.add(s);const b=H0(66,f=>H0(64,p=>De(-6.15+f*5.196,p*Math.PI)));o.surface(b,16777215,!1,!1);const g=(f,p,d)=>{const c=(x,z,v,y)=>t.beam(f.clone().addScaledVector(p,x).toArray(),f.clone().addScaledVector(p,z).toArray(),v,y,v,8);c(-.005,.0012,d,q0),c(.0011,.003,d*.76,xt)};function m(f,p,d,c,x){const z=[-.013,.007,.012,.009,.014,d*.86,d,d,d*.81,.013,.009,.011,.006,-.014],v=[-1,-.985,-.928,-.839,-.8,-.715,-.64,.64,.715,.8,.84,.937,.987,1],y=[q0,se,be,se,xt,c,c,c,Uo,se,be,se,q0],A=v.map((T,S)=>H0(60,h=>{const k=h*Math.PI;return De(f(k)+T*p,k,z[S])}));if(t.surface(A,T=>y[T],!1,!1,.975),x)for(let T=7;T<=53;T+=2){const S=T*Math.PI/60;for(const h of[-1,1]){const k=f(S)+h*p*.477,M=De(k,S,d),R=M.clone().sub(De(k,S,0)).normalize();g(M,R,.0092)}}}m(f=>-3.791-.121*Math.sin(f),.087,.029,3289910,!0),m(f=>-2.453+.21*Math.sin(f),.115,.047,7697258,!0),m(()=>-6.096,.052,.019,q0,!1),m(()=>-1.02,.06,.026,q0,!1);const n=H0(18,(f,p)=>H0(48,d=>{const c=d*Math.PI,x=-2.404+.21*Math.sin(c);return De(i0.lerp(x,-.989,f),c,p===12?.018:.025)}));t.surface(n,(f,p)=>f===11?q0:f===12?xt:p<9||p>38?be:p===9||p===38?q0:Tt,!1,!1);const a=H0(40,f=>{const p=(1-f)*Math.PI;return De(-2.453+.21*Math.sin(p),p,-.045)});t.surface([a,a.map(f=>f.clone().add(q(0,0,.065)))],q0,!1,!1);const e=[.046,.008,-.029,-.066].map((f,p)=>H0(46,d=>{const c=(1-d)*Math.PI;return De(-2.453+.21*Math.sin(c)-[.087,.102,.082,.054][p],c,f)}));t.surface(e,f=>[be,se,q0][f],!1,!1,.965),t.face(a.map(f=>f.clone().add(q(0,0,.061))),3618868);for(const[f,p,d]of[[-.036,.037,q0],[-.078,.014,be],[-.095,.007,se]])t.hose(H0(27,c=>{const x=c*Math.PI;return De(-2.474+.197*Math.sin(x),x,f).toArray()}),p,d,10,42);for(const f of[-1,1]){t.at(.331*f,1.925,-2.309,[.193,0,-.438*f],()=>{t.barrel(0,0,[[-.091,.037],[-.08,.047],[-.031,.049],[-.021,.066],[.081,.075]],h=>h===0?be:h===2?se:xt,14,!0);for(const h of[-.054,.054])t.tube(h,0,-.024,.007,.014,Uo,8)});const p=H0(12,h=>[f*(.49+.13*h),1.789-.111*h,-2.41+.141*h]);t.hose(p,.016,q0,8,14);for(let h=0;h<4;h++){const[k,M,R]=p[1+h*3];t.tube(k,M,R-.01,.011,.015,h===1?be:xt,10)}const d=h=>f>0?h:Math.PI-h,c=h=>.252+.039*Da(h,-5.95,-4.08)+.083*Da(h,-3.65,-2.18),x=(h,k,M)=>De(h,d(c(h)+k),M),z=[[-.455,-.038],[-.377,.034],[-.23,.079],[-.13,.083],[-.082,.079],[-.078,.076],[-.073,.083],[-.031,.078],[.004,.063],[.018,.038],[.025,.032],[.028,.021],[.04,.018],[.047,.008],[.049,-.014]],v=[be,Uo,Tt,Tt,q0,q0,Tt,Tt,xt,q0,be,se,q0,se],y=H0(62,h=>{const k=-6.087+h*5.088,M=z.map(([R,D])=>x(k,R,D));return f>0?M:M.reverse()});t.surface(y,(h,k)=>v[f>0?k:v.length-1-k],!1,!1,.982);for(let h=0;h<48;h++){const k=-5.657+h*.09,M=x(k,-.043,.081),R=q(f,.285,0).normalize();g(M,R,.0074)}const A=(h,k,M,R,D,P)=>{const L=H0(6,C=>{const F=h+(k-h)*C,N=H0(3,V=>x(F,M+(R-M)*V,D));return f>0?N:N.reverse()});t.surface(L,P,!1,!1)};A(-2.991,-2.763,-.182,-.098,.085,q0),A(-2.98,-2.774,-.176,-.104,.087,be),A(-2.95,-2.787,-.163,-.117,.091,se),A(-2.942,-2.812,-.15,-.123,.095,13208630);const T=f<0?-3.508:-2.74,S=H0(12,h=>H0(5,k=>x(T+h*.49,-.181+.081*(f>0?k:1-k),.087)));w.surface(S,16777215,!1,!1,.9,(h,k)=>[f<0?h/12:1-h/12,f<0?1-k/5:k/5])}const r=H0(29,f=>H0(38,p=>{const d=1-2*p,c=1-d*d,x=-5.978+1.741*f+.097*(1-c)*f,z=.494+.247*f,v=.466+.605*f+f*c*.094-(1-c)*(.031+.206*f),y=.011*Math.sin(17*p+3*f)*Math.sin(38*p-7*f)+.008*Math.sin(61*p+1.73*f);return q(z*d,v+Math.sin(Math.PI*f)*(y-.053),x)}));t.surface(r,(f,p)=>f===3||p===5||p===32?4671040:2566185,!1,!1);for(let f of[6,31,19])t.hose(r.map(p=>p[f].toArray()),.009,se,6,29);for(const f of[-1,1])t.at(.39*f,.866,-4.759,[-.304,.115*f,-.146*f],()=>{t.box(0,0,0,.219,.031,.319,q0),t.box(0,.019,0,.188,.011,.296,se);for(let p=0;p<11;p++)t.box(0,.026,-.125+p*.025,.17,.007,.009,6710627,[-.259,0,0])});t.mesh(s,l.rubber),w.mesh(s,l.label(Rn(),!0),!1);const u=o.mesh(s,l.glass,!1);return u.renderOrder=80,{canopy:s,windshield:u}}function Cn(i,l){const s=[],t=[],o=[],w=[],b=[],g=[],m=q(0,0,1);function n(f,p,d,c,x,z,v,y,A){const T=q(c,x,z).normalize(),S=new T0().setFromUnitVectors(m,T);i.at(f,p,d,S,()=>{i.barrel(0,0,[[-.19,.113],[-.071,.151],[-.022,.14],[.006,.116],[.006,.084],[-.041,.073]],k=>[8881012,5592150,10457974,3223858,1119516][k],14),i.tube(0,0,-.04,.078,.009,1513241,12)});const h=s.length/3;for(const[k,M]of[[-1,0],[1,0],[1,1],[-1,1]])s.push(f,p,d),t.push(...T.toArray()),o.push(k,M),b.push(0);w.push(h,h+1,h+2,h,h+2,h+3),g.push({kind:v,s:y,lever:A})}for(const f of[-1,1])n(8.87*f,-.293,2.77,.15*f,1,0,"lift",1,f),n(8.87*f,-.931,2.77,.15*f,-1,0,"lift",-1,f),n(9.181*f,-.562,3.197,f,0,.066,"yaw",f,1),n(f*1.323,.325,-5.96,f,.14,-.28,"yaw",f,-1),n(f*.576,.341,-6.381,0,1,-.043,"pitch",1,-1),n(f*.576,-.518,-6.381,0,-1,-.043,"pitch",-1,-1),n(f*3.458,.798,2.02,0,1,0,"pitch",1,1),n(f*3.458,-.658,2.02,0,-1,0,"pitch",-1,1),n(f*2.216,.824,-3.935,f*.53,.27,-1,"retro",f,0);const a=new Ee,e=new A0(b,1).setUsage(Ve);a.setAttribute("position",new A0(s,3)),a.setAttribute("axis",new A0(t,3)),a.setAttribute("uv",new A0(o,2)),a.setAttribute("force",e),a.setIndex(w);const r=new w0({transparent:!0,depthWrite:!1,blending:Re,side:dt,vertexShader:`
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
    }`}),u=new B0(a,r);return u.frustumCulled=!1,l.add(u),(f,p)=>{let d=!1;const c=f.angular,x=f.vector;for(let z=0;z<g.length;z++){const{kind:v,s:y,lever:A}=g[z],T=v==="lift"?-y*(x.y+c.z*A):v==="pitch"?-y*(x.y-c.x*A):v==="yaw"?-y*(x.x+c.y*A):x.z*2.3,S=i0.clamp(T-.041,0,1)*(.911+.086*Math.sin(61*p+z));S>.001&&(d=!0),e.array.fill(S,z*4,z*4+4)}u.visible=d,d&&(e.needsUpdate=!0)}}const _0=15065039,I0=11183774,b0=2632497,j0=1119516,h0=6382955,K0=11184284,qe=11940887,Pa=14701092,nt=15114310,Dn=10844232;function Pn(i){return Ce(512,256,l=>{l.fillStyle="white",l.font="900 232px Helvetica Neue, Arial, sans-serif",l.fillText(i,5,209,370);for(let t=0;t<3;t++)l.fillRect(342+t*32,55,13,153);l.clearRect(0,112,470,9);const s=u0(6);for(let t=0;t<1600;t++)l.clearRect(s(0,512),s(0,240),s(1,5),s(1,4))})}function Ln(i,l,s,t,o,w,b){const g=u0(417+i),m=(v,y,A=0)=>{const T=r(v,y);return[i*v,T+A,y]},n=v=>-4.77+.963*(v-1.901)+.069*Math.pow(v-5.5,2),a=v=>2.675+.143*v+.38*Math.sin((v-1)*.58),e=v=>-.096*(v-3)+.088*Math.max(0,v-7.2)**2;function r(v,y,A=1){const T=i0.clamp((y-n(v))/(a(v)-n(v)),0,1),S=1.07-.072*v,h=(.026+1.56*Math.sqrt(T)*(1-T)+T*.052)*S;return e(v)+.15*S*Math.sin(T*Math.PI)+h*A*.61-.213*S}const u=[0,.012,.055,.144,.3,.56,.76,.933,1],f=[1.356,1.99,2.79,3.18,3.76,4.3,4.95,5.112,5.26,5.98,6.44,6.51,6.7,7.22,7.89,8.31,8.82,9.015],p=[b0,I0,_0,_0,_0,_0,I0,_0,qe,qe,_0,Pa,_0,_0,_0,I0,b0],d=f.map(v=>{const y=(h,k)=>{const M=i0.lerp(n(v),a(v),h);return q(i*v,r(v,M,k),M)},A=u.map(h=>y(h,1)),T=u.slice().reverse().map(h=>y(h,-1)),S=A.concat(T);return i>0?S:S.reverse()});l.surface(d,(v,y)=>{if(y<0||y===8||y===17)return j0;const A=Math.min(y,16-y);return A===0?b0:A===1?v%5===0?nt:h0:A===7&&v%3===0?h0:p[v]});const c=[3.61,4.55,5.23,6.51,7.71,8.68];for(let v=0;v<c.length-1;v++){const y=c[v]+.021,A=c[v+1]-.023,T=[y,y+.046,A-.068,A].map((k,M)=>{const R=a(k)+.038,D=r(k,R)-.046,P=.958-.071*(k-4)+(v===2?.26:0)+(M===3?-.12:0),L=[[0,.049],[.099,.117],[.28,.09],[.87,-.024],[1,-.066],[1,-.114],[.26,-.108],[0,-.031]];return(i<0?L.reverse():L).map(([C,F])=>q(i*k,D+F-.077*C,R+C*P))});l.surface(T,(k,M)=>M===4||M===-1?j0:k===1?v===2?qe:v===4?h0:I0:b0);const S=y+.081,h=a(S);s.beam(m(S,h-.74,.062),m(S,h+.53,-.038),.127,j0,.086),s.beam(m(S,h-.54,.111),m(S,h+.193,.014),.088,K0,.07,8),s.beam(m(S,h-.48,.112),m(S,h-.12,.059),.121,h0,.08,8);for(let k=0;k<6;k++){const M=A-.15-.058*k;s.beam(m(M,a(M)-.213,.028),m(M,a(M)-.074,.024),.035,k===0?K0:j0,.027)}}for(let v=3;v<f.length-1;v++){const y=f[v],A=n(y);for(const k of[.064,.32,.778]){const M=i0.lerp(A,a(y),k);s.beam(m(y,M-.066,.02),m(y,M+.029,.024),.039,j0,.02)}if(f[v+1]-y<.21)continue;const T=f[v+1]-.01,S=k=>m(k,n(k)+.026*(a(k)-n(k)),.012);s.beam(S(y+.011),S(T),.067,v===9?Pa:K0,.037);const h=S(y+.112);s.tube(h[0],h[1]+.021,h[2]+.012,.029,.032,j0,6,[Math.PI/2,0,0])}for(let v=0;v<2;v++){const y=3.815+v*.649,A=-.431+.45*v,T=r(y,A);oe(s,l)(i*y,T,A,[.052,0,-i*.135],()=>{l.fair([[-1.21,.07,-.22,.017],[-.792,.282,-.184,.107],[.77,.28,-.178,.088],[1.25,.105,-.22,-.017]],j0,.55,12,1);for(let S=0;S<13;S++)s.box(0,.129-S*.003,-.645+.107*S,.477,.046,.054,S%4?h0:I0,[.51,0,0]);for(const S of[-1,1])s.tube(S*.245,.079,0,.031,1.47,v===0?h0:K0,7)})}for(let v=0;v<3;v++){const y=4.87+v*.08,A=Array.from({length:7},(T,S)=>m(y,-.68+S*.61,.033));s.hose(A,v===1?.027:.034,v===1?nt:h0,6,7)}for(let v=0;v<24;v++){const y=g(3.56,8.4),A=i0.lerp(n(y),a(y),g(.19,.87));s.beam(m(y,A,.009),m(y,A+g(.061,.27),.012),g(.012,.067),g()>.51?b0:I0,.013)}const x=8.85*i,z=r(8.85,2.67)-.086;l.fair([[-.091,.046,z-.111,z+.034,0,x-i*.16],[1.86,.219,z-.275,z+.193,0,x-i*.053],[2.735,.328,z-.312,z+.321,0,x],[3.541,.32,z-.252,z+.302,0,x],[4.286,.189,z-.078,z+.22,0,x],[4.494,.126,z-.04,z+.167,0,x]],(v,y)=>v===0?I0:v===2&&y===2?qe:v===3?b0:h0,.86,20),s.tube(x-i*.141,z-.037,.422,.062,2.693,b0),s.tube(x-i*.141,z-.037,-.931,.079,.279,K0),s.tube(x-i*.141,z-.037,-1.52,.029,1.19,h0,8);for(let v=0;v<4;v++)s.tube(x,z+.065,4.018+v*.116,.224-v*.022,.074,j0,12);if(t.tube(x,z+.065,4.503,.066,.027,e0(i<0?16723211:4781505,5),12),t.box(x+i*.306,z+.08,3.063,.047,.044,.293,e0(i<0?16724231:5828294,3)),i>0){const v=new Z,y=6.798,A=1.46;for(let T=0;T<8;T++)for(let S=0;S<5;S++){const h=[[S/5,T/8],[(S+1)/5,T/8],[(S+1)/5,(T+1)/8],[S/5,(T+1)/8]];v.face(h.map(([k,M])=>q(...m(y+A*k,2.883-M*.767,.018))),j0,h)}v.mesh(o,w.label(b,!0),!1)}else for(let v=0;v<3;v++){const y=7.08+.294*v;for(let A=0;A<7;A++)s.beam(m(y+.042*A,1.99+.12*A,.012),m(y+.042*A+.042,2.115+.12*A,.012),.146,j0,.014)}l.fair([[-2.15,.079,-.03,.23,0,3.11*i],[-.139,.35,-.089,.69,0,3.25*i],[1.687,.385,-.194,.795,0,3.448*i],[3.752,.202,-.211,.57,0,3.69*i],[4.439,.078,-.178,.069,0,3.819*i]],(v,y)=>y===2?I0:y===4?h0:_0,.78,16),oe(l,s,t)(3.411*i,.358,1.267,[0,0,-i*.578],()=>{const v=[[-.139,-1.406,3.93,.164],[.48,-.884,3.52,.151],[1.461,.378,2.712,.114],[1.558,.509,2.614,.109],[2.18,1.291,2.11,.081],[2.596,1.897,1.643,.074],[2.737,2.161,1.314,.061],[2.773,2.229,1.24,.049]],y=v.map(([A,T,S,h])=>[[0,0],[-.77,.036],[-1,.245],[-.871,.74],[-.16,1],[.16,1],[.871,.74],[1,.245],[.77,.036]].map(([k,M])=>q(k*h,A,T+M*S)));l.surface(y,(A,T)=>T===4||T===0||T===8?b0:T===3||T===5?h0:[h0,_0,b0,qe,_0,I0,j0][A]);for(let A=0;A<v.length-1;A++)for(const T of[-1,1]){const S=([h,k,M,R])=>[T*R*.86,h,k+M*.731];s.beam(S(v[A]),S(v[A+1]),.029,b0)}s.tube(0,2.762,2.937,.055,1.28,h0,8),t.tube(0,2.762,3.598,.047,.062,e0(16731931,5),8)})}function Fn(i,l,s,t){const o=oe(l,s,t);o(2.12*i,.322,0,[0,0,0],()=>{s.barrel(0,0,[[-5.75,.126],[-3.7,.64],[-2.53,.798],[1.84,.937],[3.97,.932]],b0,24),l.fair([[-6.61,.072,.01,.234,.27,-i*.75],[-4.07,.57,-.412,.618,.42,-i*.31],[-2.66,.821,-.622,.856,.32,-i*.103],[-1.8,.82,-.637,.91,.27,0]],(w,b)=>b===2?_0:b===4||b===0?qe:I0),s.barrel(0,0,[[-2.19,.86],[-1.67,.986],[.09,1.021]],(w,b)=>b%4===1?h0:b0,24);for(let w=0;w<12;w++){const b=w*$/12;o(0,0,0,[0,0,b],()=>{s.tube(0,.981,-.907,.071,1.66,w%3?K0:h0,8),s.box(.17,.968,-.773,.083,.083,1.4,h0)})}for(let w=0;w<6;w++)s.barrel(0,0,[[-1.69+w*.292,1.044],[-1.631+w*.292,1.044]],w%2?h0:b0,24,!1);l.barrel(0,0,[[-.03,1.025],[.168,1.122],[.643,1.122],[.666,1.111],[.92,1.11],[.94,1.09],[2.254,1.08],[2.39,.987]],(w,b)=>w===1||w===3?qe:w<0||b<0?b0:b%6===0?I0:_0,24);for(let w=0;w<8;w++)o(0,0,0,[0,0,$*w/8],()=>{s.box(0,1.087,1.522,.067,.043,1.43,h0),s.box(.166,1.054,1.986,.11,.078,.4,j0)});s.barrel(0,0,[[2.39,1],[2.48,1.095],[2.66,1.091],[2.752,.94],[3.29,.91],[3.66,.938],[3.81,1.053],[4.052,1.087],[4.174,1.046],[4.22,.918],[4.189,.799]],(w,b)=>[K0,h0,b0,j0,b0,h0,b%4?h0:I0,K0,h0,j0][w],32);for(let w=0;w<20;w++)o(0,0,0,[0,0,$*w/20],()=>{s.box(0,.971,3.219,.143,.147,1.173,w%3?b0:I0,[0,0,-.1]),s.tube(.073,1.023,3.213,.036,1.103,w%4?K0:nt,7),s.box(.043,1.051,3.913,.167,.088,.34,w%4?h0:_0),s.box(-.039,1.084,2.556,.087,.067,.142,K0),w%3===0&&s.hose([[-.02,1.05,2.611],[-.12,1.09,2.825],[-.17,1.025,3.371],[-.067,1.112,3.71],[0,1.056,3.87]],.039,w%2?9723951:h0,6,8),w%2===0&&t.box(.181,.946,3.521,.029,.034,.232,e0(16746300,2.31))});for(let w=0;w<3;w++)s.tube(0,0,2.934+w*.249,.973,.043,w===2?K0:h0,28)})}function qn(i,l,s){const t=new O0;t.position.set(2.12*s,.322,4.026),i.add(t);const o=new Z(2.89),w=new Z;o.barrel(0,0,[[-.13,.922],[.441,.948],[1.083,.804],[1.108,.739],[.746,.625]],b0,40);for(let b=0;b<20;b++){const g=b*$/20;o.at(0,0,0,[0,0,g],()=>{const m=[[0,.987,.147],[.269,1.052,.161],[.582,.963,.144],[1.018,.861,.119],[1.14,.814,.09]].map(([n,a,e])=>[q(e,a-.054,n),q(e-.014,a,n),q(0,a+.026,n),q(-e+.014,a,n),q(-e,a-.054,n),q(-e,a-.114,n),q(e,a-.114,n)]);o.skin(m,(n,a)=>a===1||a===2?n===3?9995113:b%4?5066838:7763577:a===-1?K0:b0),o.box(.083,.995,.283,.055,.097,.172,K0),o.beam([-.02,1.035,.28],[-.02,.913,.918],.041,b%3?h0:12948830,.04,6)})}return lo(w,0,0,1.105,.756,.676,!0),o.mesh(t,l.bell),w.mesh(t,l.arc,!1),t}function Un(i,l,s,t,o,w){const b=Ce(128,128,m=>{const n=m.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"white"),n.addColorStop(.24,"#ffffff90"),n.addColorStop(.52,"#ffffff24"),n.addColorStop(1,"#ffffff00"),m.fillStyle=n,m.fillRect(0,0,128,128)}),g=new J1(new es({map:b,color:w,blending:Re,depthWrite:!1}));return g.position.set(l,s,t),g.scale.set(o,o,1),i.add(g),g}function Nn(i,l){const s=new Z(6.4),t=new Z(4.3),o=new Z,w=Pn("07");s.fair([[-10.22,.18,-.29,-.083,.22],[-8.74,.54,-.398,.184],[-6.12,.986,-.586,.423],[-3.6,1.26,-.77,.628],[-1.63,1.366,-.872,.776],[1.19,1.34,-.957,.785],[3.396,1.24,-.767,.526],[4.67,.941,-.542,.305],[4.91,.74,-.41,.2]],(e,r)=>(e===2||e===3)&&r===2?null:e===0?b0:r===4||r===0?qe:r===2?_0:r===6?h0:I0),s.box(0,.118,-3.73,1.83,.176,4.67,j0);for(const e of[-1,1])s.fair([[-6.132,.067,.187,.449,0,e*.541],[-4.711,.185,.222,.61,0,e*.693],[-3.517,.223,.224,.662,0,e*.805],[-1.614,.298,.24,.782,0,e*.814]],I0,.62,12);s.box(0,.449,-1.755,1.656,.577,.287,b0),s.fair([[-2.13,.829,.36,1.21],[-.36,.846,.532,1.314],[.76,.72,.511,1.01],[2.52,.588,.34,.844],[4.04,.476,.247,.53]],(e,r)=>r===2?_0:r%2?I0:b0),s.fair([[-9.31,.074,.067,.083],[-6.09,.162,.415,.488],[-5.5,.18,.453,.541]],qe);for(let e=0;e<14;e++){const r=e/14;t.box(0,1.063-.242*r,1.012+1.81*r,.73-.14*r,.058,.093,e%4?b0:h0,[.31,0,0])}const b=[],g=[];for(const e of[-1,1]){Ln(e,s,t,o,i,l,w),Fn(e,s,t,o);const r=qn(i,l,e);g.push(r),b.push(Un(r,0,0,1.2,3.55,4954349));for(let u=0;u<7;u++){const f=2.69+u*.209,p=.826-(f-2.69)*.19;t.box(.512*e,p,f,.173,.066,.097,u%3===1?K0:b0,[.19,0,0]),t.box(.376*e,p+.018,f,.021,.059,.202,h0,[.19,0,0])}for(let u=0;u<4;u++){const f=(.664+.079*u)*e;t.beam([f,1.019,-1.32],[f,.843,2.93],.043,u===2?nt:b0,.052,7),t.beam([f,.843,2.93],[f,.337,4.01],.043,u===2?nt:h0,.052,7)}t.box(.414*e,-.14,4.731,.744,.453,.6,j0);for(let u=0;u<4;u++)o.box((.194+u*.147)*e,-.131,5.04,.078,.144,.024,e0(16761982,u===0?1.7:.52));for(let u=0;u<3;u++){const f=.82+u*.127;t.tube(f*e,.907-u*.083,1.522,.063,3.929,u===1?nt:h0,8);for(let p=0;p<5;p++)t.tube(f*e,.907-u*.083,.133+p*.687,.089,.153,b0,8)}t.tube(.954*e,.412,-5.05,.091,2.81,h0),t.tube(.954*e,.412,-6.73,.054,1.5,b0,8);for(let u=0;u<3;u++)t.box(e*.938,.52,-5.67+u*.22,.216,.12,.095,K0)}for(const e of[-1,1]){const r=e===1?0:.149;for(let u=0;u<(e===1?3:2);u++){const f=.029*u;t.hose([[e*.814,.756+f,-.026],[e*1.038,.944+f,.602],[e*1.072,1.046+f,1.161+r],[e*1.199,.901+f,1.981],[e*.946,.802+f,2.813],[e*.684,.678+f,3.274],[e*.516,.504+f,3.94]],.027,u===0?Dn:u===1?b0:h0,6,15)}for(const u of[1.12,1.82,2.88,3.07])t.box(e*(u>2?.834:1.054),u>2?.86:1.04,u,.198,.08,.05,I0,[.17,0,e*.17]);for(let u=0;u<4;u++){const f=1.16+u*.235,p=e*(2.21+u*.023);t.box(p,1.422-.009*u,f,.094,.037,.151,u===2?nt:j0,[0,0,-.11*e]),t.box(p,1.443-.009*u,f+.045,.06,.013,.036,K0)}}const{canopy:m,windshield:n}=En(i,l),a=Cn(t,i);return s.mesh(i,l.enamel),t.mesh(i,l.iron),o.mesh(i,l.lights,!1),{canopy:m,windshield:n,jets:b,outlets:g,verniers:a}}const _n=4e-4,h1=.903,so=[{name:"Cabin services",x:-.668,z:-3.32,w:622,h:778},{name:"Data and video",x:.668,z:-3.32,w:622,h:778},{name:"Power distribution",x:.668,z:-3.033,w:778,h:622}],ho=i=>_n*622/i.w,Ge=1024,ie=Ge*2,ea=1053209,La=1579035,p1=2500138,Ft=4737352,jn=15387218,m1=7542572,v1=9145733,In=[ea,jn,m1,7282731],x1="#e8e6ce",b1=["2","3","5","7½","10","15","20","25"];function Vn(i,l,s,t,o){const{w,h:b}=s,g=t%2*Ge+16,m=Math.floor(t/2)*Ge+16,n=(Ge-32)/Math.max(w,b);l.save(),l.translate(g,m),l.scale(n,n),l.textAlign="center",l.textBaseline="middle";const a=(h,k,M,R=9,D=x1)=>{l.font="500 "+R+"px Arial, Helvetica",l.fillStyle=D,l.fillText(h,k,M)},e=(h,k,M,R,D=1,P="#c8ccbe")=>{l.beginPath(),l.moveTo(h,k),l.lineTo(M,R),l.lineWidth=D,l.strokeStyle=P,l.stroke()},r=(h,k,M,R,D)=>{l.beginPath(),l.roundRect(h,k,M,R,Math.min(D,M/2,R/2))},u=(h,k,M,R)=>{l.beginPath(),l.arc(h,k,M,0,6.2832),l.fillStyle=R,l.fill()},f=(h,k,M,R,D,P,L)=>i.box(h,-k,D,M,R,P,L),p=(h,k,M,R,D,P,L,C,F)=>{i.coat(()=>i.face([q(h,-k-R,D),q(h+M,-k-R,D),q(h+M,-k,D),q(h,-k,D)],16777215,[[P/ie,1-(L+F)/ie],[(P+C)/ie,1-(L+F)/ie],[(P+C)/ie,1-L/ie],[P/ie,1-L/ie]]))};function d(h,k,M,R,D,P,L,C=5){const F=h+M/2,N=(V,H)=>[V,M/2-H,-k-R+H,-k-H,(C-H)*2/(M-2*H),F];i.hull([N(P,0),N(D-1.6,0),N(D,1.45)],L)}const c=(h,k,M,R,D,P,L=7)=>{d(h,k,M,R,D,-20,Ft,L),l.fillStyle=P,r(h,k,M,R,L),l.fill(),l.strokeStyle="rgba(221,222,207,.23)",l.lineWidth=1.2,l.stroke();const C=1.45;p(h+C,k+C,M-C*2,R-C*2,D+.17,g+(h+C)*n,m+(k+C)*n,(M-C*2)*n,(R-C*2)*n)};function x(h,k,M,R,D=9){const P=h.length*D*.323+6;if(a(h,k,M,D),!(P>R*.5))for(const L of[-1,1])e(k+L*P,M,k+L*R/2,M),e(k+L*R/2,M,k+L*R/2,M+5)}function z(h,k,M=0,R=5){u(h,k,R+1,"#12161c"),i.barrel(h,-k,[[M,R],[M+1.6,R*.94],[M+2.2,R*.71]],e0(v1,o(.45,1.22)),9,!0);const D=o(-1,1);for(const P of[D,D+1.571])i.box(h,-k,M+2.31,R*1.27,R*.32,.54,La,[0,0,P])}function v(h,k,M=0,R=15){u(h,k,R+2.2,"#0a0c10");for(const D of[-1,1])u(h,k+D*(R+3),R*.214,"#0d1015");i.barrel(h,-k,[[M-.12,R],[M+1.09,R],[M+2.12,R*.924]],e0(10131852,o(.71,1.11)),16,!0),o()<.11&&i.box(h,-k,M+2.35,R*1.54,1,.43,Ft,[0,0,o(-.58,.33)])}function y(h,k,M,R,D=8921911){d(h-R*1.8,k-R*1.45,R*3.6,R*2.9,M+31,M+24,D,4);for(const P of[-1,1])f(h,k+P*1.34*R,R*3.61,3.6,M+13,25,D);i.barrel(h,-k,[[M+30.8,R*.64],[M+32,R*.58],[M+32.5,R*.44]],p1,12,!0),f(h,k,R*.73,2,M+32.8,.71,ea),f(h,k-R*1.34,R*3.54,1.13,M+31.2,.6,13926787)}function A(h,k,M=0,R=5,D=16,P=0,L=0){const C=M<0?2:M===4?30:D;if(h+=(w*.5-h)*C*ho(s)/.356,k+=(b*.5-k)*C*ho(s)/.356,M===-1)return v(h,k,L,D*.951);if(M===-2){u(h,k,D+3,"#30151a"),i.barrel(h,-k,[[L,D*1.22],[L+2,D*1.14],[L+2.1,D*.78]],m1,20),u(h,k,D,"#43403c"),e(h-D,k,h+D,k),e(h,k-D,h,k+D);return}const F=M===4;F&&(M=0);const N=e0(In[M],o(.74,1.18)),V=D/16,H=l.createRadialGradient(h,k,8*V,h+2,k+2,29*V);H.addColorStop(0,"#06070b"),H.addColorStop(1,"rgba(0,0,0,0)"),u(h+2,k+2,29*V,H),i.at(h,-k,L,[0,0,0],()=>{i.m.scale(q(V,V,V));const E=e0(4934473,o(.47,.94));P&&(i.hull([[0,19,-19,19,.24],[2.47,19,-19,19,.24],[3.82,18.14,-18,18,.29]],E),i.box(0,17.55,4.05,28.1,1.27,.97,Ft));const U=e0(6644835,o(.31,.91));i.barrel(0,0,[[0,17.41],[4.17,17.7],[5.39,16],[7.14,14.71]],O=>O===1?U:La,14),i.barrel(0,0,[[6.9,14.6],[13,14.25],[15.64,13.6],[16.36,9.45],[14.62,7.88]],N,16);const j=F?27:16.18;i.barrel(0,0,[[13.88,6.67],[j,6.86]],ea,12,!0);const _=Math.max(0,b1.indexOf(String(R)));if(p(-5.26,-5.26,10.52,10.52,j+.23,Ge+_*92+8,Ge+35,79,79),P){const O=P<0?-1:1,K=P===2?[-1,1]:[O];for(const Q of K){const X=20*Q;i.hose([[X,-18,0],[X,-17,21],[X,-12,24],[X,14,24],[X,18,20],[X,18,0]],3.57,E,8,8),i.box(X,0,10.38,5.8,35,19,Ft)}}}),F&&y(h,k,L,D)}const T=(h,k,M)=>e(h,M,k,M,1.1,"#a3a697");function S(){l.fillStyle="rgba(196,186,160,.42)";for(let h=0;h<834;h++)l.fillRect(o(2,w-2),o(1,b-2),o(.16,1.69),o(.22,1.08));l.restore()}return{text:a,line:e,disk:u,rect:f,slab:d,plate:c,screw:z,plug:v,breaker:A,label:x,wire:T,finish:S}}function Bn(i){const{text:l,plate:s,line:t,wire:o,screw:w,label:b,breaker:g,rect:m}=i;s(-1,-2,625,782,-6,"#b7b8ae");const n=[134,221,308,422,509,599,704],a=[["SRC","TK A","H₂O","DUMP","PUMP","VENT"],["H₂O","INLET","VENT","VALVE","WASH","HEAT"],["LOOP A","LOOP B","MAIN","AUX","SUMP","RCS"],["VENT","PORT","FLUID","PUMP","STBD","CAB"],["MAP","SEAT","PORT","RIGHT","FLOOD","AIR"],["DECK","BUNK","CABIN","AIRLOCK","FAN","SW 2"],["OXY","TANK","MODULE","RES","H₂O","MON"]],e=[[0,0,1,0,-1,1],[2,0,1,1,1,1],[1,1,0,1,1,-1],[-1,4,2,2,2,-2],[1,0,0,0,-1,2],[0,1,1,1,0,0],[-1,-1,0,0,0,0]],r=[[-1,-1,1],[1,1,1],[1,-1,-1],[3,3,-1],[-1,-1,3],[1,4,3],[0,0,0]],u=[[0,0,1],[-1,-1,-1],[1,1,-1],[4,-1,4],[1,1,1],[1,1,1],[0,0,0]];for(let f=-1;f<=1;f++){const p=f*304,d=Math.max(0,168+p),c=Math.min(622,468+p),x=f===0?"#3c4152":"#404454";s(d,54,c-d,303,0,x,11),s(d,361,c-d,399,0,x,11),f||(b("MAIN  B",317,79,264,11),b("WATER   SUPPLY",296,91,161,8),b("EXTERNAL  HEATERS",307,259,244,8),b("CABIN  SERVICES",327,374,237,8),b("INSTRUMENT  LIGHTS",334,468,226,8),b("ESS  2  CA",319,642,263,10),o(183,457,631));for(let z=0;z<7;z++){const v=n[z];for(let y=0;y<6;y++){const A=196+y*48.65+p;if(A<11||A>614)continue;const T=(f<0?r[z][y-3]:f>0?u[z][y]:e[z][y])??0,S=T<0?0:(y+z)%3===1?2:(z+y)%2?-1:0;g(A,v,T,[3,5,3,5,10,20][(z+y)%6],14.05,S),T>=0&&(l(a[z][y],A,v-32,8.2),l(["1 / 2","VLV","PRI","2 / 3","AUX","HTR"][y],A,v-23,7,"#dbd8c6")),y===2&&T>0&&t(A-19,v-21,A-19,v-1)}}for(const z of[196,363,442])z+p>8&&z+p<615&&w(z+p,78,.1,5.72)}for(const f of[101,456]){m(f,47,26,95,9,15,1447462),m(f,40,32,12,14,9,5658728),m(f-37,743,32,77,8,18,2168882);for(let p=0;p<5;p++)m(f-37+(p-2)*5.3,743,1.74,74,17.8,1.8,3155780)}l("S6B",321,742,14)}function On(i){const{plate:l,label:s,text:t,line:o,screw:w,rect:b,breaker:g}=i;l(-1,-1,624,780,-6,"#565b5d"),s("MAIN   B",299,21,333,12);const m=[121,221,335,436,546,647],n=[[0,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,-1],[1,1,2,-2,-1,-1],[1,1,1,1,1,2],[0,-1,-1,1,1,1],[0,0,0,-1,-1,-1]],a=[["AUDIO","DECK","SPKR","SET","TALK","MAIN"],["INT","MIC","CONTROL","BUS","NAV","AUX"],["ELEC","ANT","CABLE","FEED","TRIM","LINK"],["CAM A","HEAT","CAM B","CTRL","MON 2","CCTV"],["FLOOD","LIGHT","AUX","CAM R","CAM L","SYNC"],["RIGHT","AUDIO","AUD CTR","NET","RES","TEST"]];for(const e of[-354,0,354]){const r=Math.max(0,126+e),u=Math.min(622,476+e);for(let f=0;f<3;f++){const p=36+218*f;l(r,p,u-r,216,1,f===2?"#525753":"#484e4f",13),b((r+u)/2,p+3,u-r-11,4.1,5.1,8.4,p1);for(const d of[r+4,u-4])b(d,p+108,7,198,6.1,9.8,3684923);for(const d of[r+16,u-16])w(d,p+12,1,4.3)}for(let f=0;f<6;f++){const p=m[f];for(let d=0;d<6;d++){const c=162+55.15*d+e;if(c<9||c>611)continue;const x=e<0?[[-1,-1],[-1,0],[-1,-1],[1,1],[1,1],[2,2]]:[[0,0,0],[0,0,0],[0,0,0],[1,1,1],[0,0,0],[0,0,0]],z=e?x[f][e<0?d-4:d]??-1:n[f][d];g(c,p,z,[3,5,10,"7½",3,5][d],15.93,(f+d)%4===0?1:-1,1),z>=0&&(t(a[f][d],c,p-38,9.4),t(["PANEL","HTR","P / T","UNIT","CH 1","AUX"][d],c,p-27,8.5))}}}s("KU",217,278,151,11),s("TV",314,372,314,11),s("ESS   2CA",294,577,298,10);for(const e of[167,596])w(326,e,1,6);o(159,723,450,723),t("R14",335,737,17);for(const e of[52,294,547])w(e,737,-5,8)}function Wn(i){const{plate:l,rect:s,breaker:t,label:o,line:w,text:b,screw:g}=i;l(-1,-1,780,625,-9,"#939799"),l(0,0,113,551,-3,"#343a3b"),l(661,0,117,551,-3,"#3c4243"),l(124,-1,528,557,-2,"#393e40",13),l(155,10,464,511,0,"#383d3e",11),l(125,562,520,121,-1,"#616768");const m=["FLIGHT  PROCESSORS","POWER  AND  ANNUNCIATORS","CABIN  PRESSURE","STEERING  AND  INSTRUMENTS"],n=[["FLT 3","DATA","BAY 1","BAY 2","ALT","PUMP","PRESS","CONTR","TIMER","SYNC","VOL"],["TACAN","HEAT","TEMP","FIRE","VOLT","RIGHT","CAB","FWD","AFT","LAMP","AUX"],["RAD 1","RAD 2","NOSE","CABIN","SUPPLY","OXY","VALVE","INLET","ECS","FAN","VENT"],["ALT","MLS","ADC","STAR","ACCEL","LEFT","RIGHT","LIGHT","DIM","CH 2","NAV"]];for(let a=0;a<4;a++){const e=[177,254,329,395][a];o(m[a],378,e-48,387,8),b("BCDE"[a],150,e,10),s(385,e+2,425,39,1.42,2.48,3487801);for(let r=0;r<11;r++){const u=194+38.1*r,f=r===10||r===8&&a===2||r===5&&a===3?-1:(a===1||a===3)&&r<2?3:0;t(u,e-(r-5)*.55,f,(a+r)%2?3:5,12.56,r%3===0?-1:1,3),f>=0&&(b(n[a][r],u,e-32,7.2),b(["A1","B2","AC","2 / 3","FWD","AUX"][r%6],u,e-24,7))}}for(const a of[82,476]){const e=a===82?5:8;for(let r=0;r<e;r++){const u=191+r*40;t(u,a,r===2||r===5?4:0,10,13,2,1),r!==2&&r!==5&&s(u,a,16,4,18,3,v1),b(["PUMP","H2O","NAV","CTRL","TRIM","GEN","DATA","AUX"][r],u,a-29,8.1)}}for(const a of[-1,1]){const e=388+a*290;for(const r of[91,450]){s(e,r,31,59,3,11,5527128);for(const u of[-1,1])g(e,r+u*12,8.58,5)}for(let r=0;r<5;r++)t(a<0?13:755,103+r*73,a<0?-1:0,3,12,1,-3);for(const r of[36,165,298,433,513])g(388+a*249,r,-1,5)}for(const a of[-1,1]){const e=388+a*143;s(e,532,80,36,3,9,Ft);for(const r of[-1,1])g(e+r*13,532,7.55,6);g(e,22,.2,5)}w(167,117,167,416),w(167,416,602,416),w(602,416,602,117),b("015",392,544,14)}function Hn(i,l){const s=[],t=u0(937927),o=new Z(214,74193),w=Ce(ie,ie,g=>{g.fillStyle="#0a0b12",g.fillRect(0,0,ie,ie),g.textAlign="center",g.textBaseline="middle";for(const[m,n]of b1.entries())g.fillStyle=x1,g.font="bold 48px Arial",g.fillText(n,Ge+47+92*m,Ge+76);for(const[m,n]of so.entries()){const a=o.idx.length,e=o.p.length;o.at(n.x,h1,n.z,[-Math.PI/2,0,0],()=>{const u=ho(n);o.m.scale(q(u,u,u)),o.at(-n.w/2,n.h/2,0,[0,0,0],()=>{const f=Vn(o,g,n,m,t);[Bn,On,Wn][m](f),f.finish()})});const r=new ts().setFromArray(o.p.slice(e));s.push({start:a,end:o.idx.length,bounds:r})}});l.inserts.uniforms&&(l.inserts.uniforms.legend={value:w});const b=o.mesh(i,l.inserts);return b.userData.slices=s,b}const $e=q(0,.647,-3.602);function g1(i){return-.184*i.x}function y1(i){return .084*i.z+.072*i.y}const No=2500651,qt=8750465,bt=1381655,ta=4736060;function Kn(i,l){const s=new Z(.128,95142);s.at(0,0,0,[-Math.PI/2,0,0],()=>{s.barrel(0,0,[[0,.023],[.048,.025],[.051,.034],[.056,.033],[.076,.028],[.087,.034],[.096,.035],[.103,.029],[.146,.025],[.181,.026],[.196,.031],[.223,.021]],No,30,!0);for(const[o,w,b,g]of[[.043,.028,.009,qt],[.054,.034,.007,bt],[.068,.031,.006,qt],[.081,.036,.007,ta]])s.barrel(0,0,[[o,w-.003],[o+.002,w],[o+b,w],[o+b+.001,w-.002]],g,32);for(let o=0;o<24;o++){let w=$*o/24;s.tube(.033*Math.cos(w),.033*Math.sin(w),.055,.00141,.004,bt,5)}}),s.at(0,.0124,0,[0,0,-.048],()=>{s.fair([[-.038,.021,.186,.22],[-.03,.033,.183,.23],[-.014,.041,.177,.234],[.018,.042,.178,.233],[.027,.04,.18,.231],[.031,.037,.18,.227]],No,.788,24),s.fair([[.026,.039,.18,.229],[.032,.039,.18,.23],[.0336,.037,.181,.228]],3487545,.65,24);for(const o of[-1,1])for(const w of[-1,1])s.tube(o*.031,.205+.017*w,.034,.0023,.002,qt,10),s.tube(o*.031,.205+.017*w,.035,.001,6e-4,No,6);s.at(-.004,.223,.03,[-.377,.31,.194],()=>{s.barrel(0,0,[[0,.014],[.006,.015],[.008,.013],[.013,.009],[.014,.008]],ta,24,!0),s.barrel(0,0,[[.011,.009],[.018,.007],[.023,.009],[.028,.01],[.03,.0098],[.03,.008],[.026,.0072]],bt,24),s.tube(0,0,.025,.0072,.002,1053203,22);for(let o=0;o<16;o++){const w=o*$/16;s.tube(.0096*Math.cos(w),.0096*Math.sin(w),.027,63e-5,.004,3882305,5)}});for(const[o,w,b,g]of[[-.021,.195,1655103,.009],[.018,.199,14969903,.011],[-.002,.199,bt,.0063]]){s.tube(o,w,.034,g+.0026,.004,qt,12),s.barrel(o,w,[[.035,g+.001],[.039,g+9e-4],[.041,g]],1052948,20,!0),s.barrel(o,w,[[.039,g*.796],[.043,g*.811],[.045,g*.648],[.0455,g*.33]],b,20,!0);for(let m=-2;m<=2;m++)s.box(o,w+g*m*.213,.0455,g*1.05,68e-5,61e-5,b)}for(const o of[-1,1])s.at(.024*o,.219,.031,[-.38,.195*o,.17],()=>{s.tube(0,0,.003,.009,.009,9536356,8),s.tube(0,0,.009,.007,.005,bt,18),s.barrel(0,0,[[.01,.005],[.013,.006],[.018,.0046]],4472891,18,!0),s.box(0,0,.018,.006,.001,6e-4,bt)})});const t=s.mesh(i,l.trim);return t.position.copy($e),t}const Fa=7433576,qa=4999487,w1=3618616,Gn=5723733;function $n(i,l,s){const t=new Z(.093,528),o=[[-.016,.143,.026,.038,.009],[-.004,.143,.028,.048,.014],[.008,.142,.027,.052,.021],[.017,.144,.027,.055,.028],[.033,.145,.022,.056,.036],[.045,.146,.023,.056,.037],[.055,.147,.027,.055,.036],[.067,.149,.036,.05,.036],[.079,.151,.04,.045,.033],[.094,.154,.05,.044,.035],[.111,.157,.062,.043,.038],[.124,.158,.07,.038,.036]],w=(m,n,a=0)=>{const[e,r,u,f,p]=o[m],d=n/40*$,c=Math.cos(d),x=Math.sin(d),z=Math.min(1,Math.max(0,(m-5)*.17)),v=.008*(1-Math.abs(x))*(1+Math.abs(c))-.00298*Math.cos(15*c)*Math.max(0,1-m*.23),y=.00164*Math.sin(9*d+m*.68)*Math.cos(d*.5+m*.41)+43e-5*Math.cos(16*d+m);return q(e-(u-.021)*z*.07-(x*.013+c*.009)*z+v*(m<2?.37:m<5?1:.55),r+c*(f+a+y)-.004*(1-z),u+x*(p+a+y)*(1+.29*z)+.0015*Math.sin(12*c)*Math.max(0,1-m*.12))},b=(m,n,a)=>o.slice(m,n).map((e,r)=>Array.from({length:40},(u,f)=>w(m+r,f,a)));t.surface(b(0,12,0),Fa,!0,!0,-.05),t.coat(()=>t.surface(b(3,9,.00127),w1,!1,!0,.05));for(const m of[3,8]){const n=Array.from({length:43},(a,e)=>w(m,e,.00164).toArray());t.hose(n,87e-5,Gn,6,62);for(let a=0;a<37;a++){const e=(a+.5)*40/37;let r=w(m,e,.0021),u=w(m,e+.61,.0021);const f=m===3?.0016:-.0016;r.x+=f,u.x+=f,t.beam(r.toArray(),u.toArray(),44e-5,8880242,44e-5,5)}}for(let m=0;m<4;m++){const n=.101+m*.0235,a=[-.029,-.035,-.0375,-.034][m],e=n+.0011*m,r=[.0097,.0119,.01207,.0113][m],u=[[.034,n+.001,.037,.012,.011],[.012,n-.001,.041,r*1.07,r*1.06],[-.005,e,.039,r*.957,r*.943],[a*.62,e+71e-5,.033,r*.97,r*1.09],[a*.92,e+.003,.023,r*.928,r],[a,e+.003,.01,r*.961,r],[a,e+.002,-.006,r*.88,r*.914],[a*.81,e+.001,-.019,r*.861,r*.927],[a*.48,e+.001,-.03,r*.757,r*.828],[a*.34,e+.001,-.032,r*.44,r*.493],[a*.235,e+.001,-.032,.0017,.0016]],f=s(t,u,Fa,814+m*43,.00193,29,20),p=f[2].reduce((c,x,z,v)=>x.z+.46*x.y>v[c].z+.46*v[c].y?z:c,0),d=f.slice(0,24).map(c=>c[p].toArray());t.hose(d,464e-6,7958110,5,27)}const g=[[.089,.172,.049,.022,.018],[.077,.182,.051,.02,.02],[.064,.193,.047,.018,.019],[.054,.202,.05,.016,.018],[.048,.205,.055,.0158,.0162],[.04,.207,.06,.015,.0134],[.038,.206,.059,.013,.0131],[.034,.205,.057,.009,.0094],[.031,.204,.055,.004,.0044]];t.coat(()=>{const m=s(t,g,4275769,341,.00153,32,24),n=m[16].reduce((a,e,r,u)=>e.z>u[a].z?r:a,0);t.hose(m.map(a=>a[n].toArray()),76e-5,4406841,5,34);for(const a of[16,18]){const e=m[a];t.hose(Array.from({length:17},(r,u)=>e[(n+u+16)%24].toArray()),5e-4,4801081,6,21)}},.84),t.mesh(i,l.suit)}function Yn(i,l,s,t){const o=new Z(.207,311),w=7629914;t(o,[[0,0,-.012,.027,.028],[0,0,.006,.034,.033],[0,0,.027,.039,.04],[0,0,.077,.049,.048],[0,0,.11,.064,.057],[0,0,.156,.065,.063],[0,0,.243,.072,.069],[0,0,.311,.08,.073],[0,.005,.392,.083,.077],[0,.002,.438,.064,.056]],4671547,416,.0118,86,38);const m=[[-.034,.025,.026],[-.027,.037,.042],[-.02,.042,.047],[-.012,.041,.045],[.008,.043,.046],[.016,.047,.047],[.024,.049,.047],[.031,.048,.044],[.046,.05,.047],[.052,.053,.051],[.057,.054,.052],[.062,.052,.05],[.074,.055,.055],[.082,.057,.055],[.084,.054,.053]].map(([d,c,x],z)=>Array.from({length:40},(v,y)=>{const A=$*y/40,T=.00167*Math.sin(A*7+z*.368)+76e-5*Math.cos(9*A-1.1*z);return q((c+T)*Math.cos(A),(x+T)*Math.sin(A),d+.00139*Math.sin(4*A+z*.197)+.00237*Math.cos(2*A))}));o.surface(m,d=>d<3?9273452:d<7?w:d===9?qa:5919560,!1,!0,.3);for(const d of[2,6,10,13]){const c=m[d].map(x=>x.clone().multiplyScalar(1.012).toArray());o.hose(c.concat(c.slice(0,2)),.00107,d===2?10262148:qa,5,49)}o.coat(()=>o.surface(m.slice(3,6).map(d=>d.map(c=>q(c.x*1.044,c.y*1.044,c.z))),w1,!1));const n=[[.024,.056,.103],[.026,.059,.166],[.031,.066,.237],[.031,.072,.309],[.024,.074,.337]],a=new Qe(n.map(d=>q(...d)));for(const d of[-1,1])o.hose(n.map(([c,x,z])=>[c+.007*d,x-.003*d,z]),.004,4933944),o.hose(n.map(([c,x,z])=>[c+.013*d,x-.005*d,z]),.00153,w);for(let d=0;d<48;d++){const c=a.getPointAt(d/48);o.box(c.x+.001*(d%2),c.y,c.z,.007,.0034,.0027,10525058,[0,0,-.38])}o.coat(()=>{o.box(.023,.058,.112,.015,.008,.023,qt,[.024,.02,-.347]),o.box(.022,.063,.139,.009,.004,.048,ta,[-.042,0,-.38])});const e=o.mesh(i,s.suit),r=q(),u=q(),f=q(0,0,1);function p(){e.position.set(.111,.157,.063).applyQuaternion(l.quaternion).add(l.position),r.set(.326,.954,e.position.z),r.z+=Math.sqrt(Math.max(.01,.391**2-e.position.distanceToSquared(r))),u.subVectors(r,e.position),e.quaternion.setFromUnitVectors(f,u.normalize())}return p(),p}function Xn(i,l){const n=[[-.181,.098,.121,.109,.013],[-.166,.129,.141,.139,.015],[-.145,.153,.165,.149,.01],[-.136,.161,.177,.156,.004],[-.131,.162,.178,.158,.004],[-.122,.164,.181,.163,.003],[-.096,.172,.186,.166,.001],[-.044,.183,.191,.173],[.016,.184,.194,.179],[.054,.181,.193,.177],[.082,.177,.188,.168],[.109,.169,.18,.16],[.134,.156,.163,.143],[.156,.14,.148,.129],[.174,.12,.129,.111],[.19,.098,.106,.091],[.202,.074,.082,.071],[.211,.049,.056,.046],[.216,.024,.026,.023],[.217,.008,.009,.008]].map(([d,c,x,z,v=0])=>Array.from({length:56},(y,A)=>{const T=$*A/56;return q(c*Math.sin(T),d,v+Math.cos(T)*(Math.cos(T)>0?x:z))}));i.surface(n,(d,c)=>{if(d<5)return[2105115,4275767,1447447,7960169,1447447][d];if(c===0||c===55)return 9126693;const x=Math.min(c,55-c);return d<9&&x<11?9670787:x>=10&&x<=16&&d>=10&&d<15-(Math.abs(x-13)>2?1:0)?8750201:x===18&&d>12?13153940:12828333},!0,!0,.72);function a(d,c){const x=c*c,z=-.095+.032*x+.067*Math.exp(-24*x),v=.148-.039*x-.036*x*x,y=z+(v-z)*d,A=c*(1.445+.106*Math.sin(d*Math.PI)-.076*(1-d)),T=Math.sqrt(1-((y-.021)/.207)**2);return q(.215*Math.sin(A)*T,y,-.016-.224*Math.cos(A)*T)}const e=Array.from({length:20},(d,c)=>Array.from({length:45},(x,z)=>a(c/19,1-z/22)));l.surface(e,2169622,!1,!1);for(const d of[e[0],e.at(-1)])i.hose(d.map(c=>c.toArray()),d===e[0]?.0046:.0065,1447447,8,44);const r=e.at(-1),u=(d,c,x)=>r.map((z,v)=>{const y=Math.abs(v-22)/22;return q(z.x*d,z.y+c*(1+.23*y),z.z*d+x*(1-y))}),f=[u(1.006,.001,-.003),u(1.018,.006,-.006),u(1.033,.009,-.005),u(1.043,.013,-.006),u(1.04,.021,-.005),u(1.026,.038,.004),u(1.008,.051,.024),u(.961,.061,.047),u(.869,.069,.093),u(.684,.073,.129),u(.551,.071,.181)];i.surface(f,(d,c)=>d===0?1447447:d===1?12826531:d===2?4604728:c===12||c===31?11771511:d===6&&(c<8||c>35)?8812385:12828333,!1,!1,.968);for(let d=2;d<43;d+=4){const c=f[5][d],x=q(c.x,c.y*.48,c.z).normalize();i.beam(c.clone().addScaledVector(x,-.004).toArray(),c.clone().addScaledVector(x,.0024).toArray(),.007,4604728,.007,9),i.beam(c.toArray(),c.clone().addScaledVector(x,.0028).toArray(),.0046,12826531,.0046,7)}for(const d of[6,26,38]){const c=f[4][d],x=f[5][d],z=q(c.x,.071,c.z).normalize(),v=c.clone().lerp(x,.2).addScaledVector(z,72e-5),y=[.18,-d*.046+1,.02];i.box(...v.toArray(),.016,.006,.0013,d===6?6693138:7563600,y)}i.surface([r,r.map(d=>q(d.x*.99,d.y+.007,d.z+.002)),r.map(d=>q(d.x*.957,d.y+.009,d.z+.012)),r.map(d=>q(d.x*.77,d.y-.019,d.z*.66))],d=>d===0?4735544:d===1?3814960:1447447,!1,!1,.95);for(const d of[-1,1]){const c=(v,y,A)=>[v*d,y,A];i.hose(e.map(v=>v[d===1?0:44].toArray()),.0053,2828580,7,20),i.at(d*.207,.037,-.063,[.023,-.304*d,.076*d],()=>{i.fair([[-.072,.022,-.051,.043],[-.068,.028,-.062,.051],[-.061,.032,-.064,.056],[-.047,.035,-.066,.06],[-.026,.037,-.065,.064],[.014,.038,-.064,.067],[.047,.029,-.058,.053],[.075,.022,-.039,.023]],(v,y)=>v===0?7826009:v===1?1447447:v===6?4604728:y===5?11906971:14801605,.465,28,3);for(const v of[-.031,.027]){const y=v>0;i.barrel(0,v,[[-.0794,.0117],[-.0796,.0133],[-.0792,.0146],[-.078,.0152],[-.0777,.016],[-.0761,.0165],[-.0755,.0178],[-.0748,.0188],[-.0716,.0191],[-.068,.0181]],A=>[7566440,12826531,5393728,11836529,4604728,1447447,9013113,5461326,2828580][A],28,!1),i.barrel(0,v,[[-.0788,.004],[-.0786,.007],[-.0781,.0093],[-.0773,.0114],[-.076,.0127],[-.075,.0134]],A=>(y?[14871518,10333349,6452857,3160372,4671032]:[11511434,4670776,6381392,9406318,2697766])[Math.max(0,A)]??9209209,28,!0);for(let A=0;A<8;A++){const T=A*$/8+.128,S=.0162;i.box(S*Math.cos(T),v+S*Math.sin(T),-.077,.0029,.0019,.0024,4604728,[0,0,T])}y||(i.tube(0,v,-.079,.0054,.0019,4604728,6),i.box(0,v,-.0803,.008,.0012,.001,1447447,[0,0,-d*.71]));for(const A of[-.018,.018]){const T=v*1.491;i.tube(A,T,-.072,.003,.003,4604728,12),i.tube(A,T,-.0736,.0022,.001,12826531,10),i.box(A,T,-.0744,.0036,8e-4,6e-4,2828580,[0,0,29*A])}}i.box(0,-.001,-.072,.027,.013,.002,2828580);for(let v=0;v<4;v++)i.box(0,.003-v*.0027,-.073,.024,94e-5,.0015,9603701,[-.254,0,0]);i.box(.024*d,0,-.071,.005,.035,.003,5064507),i.box(.024*d,.005,-.073,.003,.011,.002,11950633),i.box(.034*d,.011,-.012,.003,.031,.067,7498071);for(let v=0;v<8;v++)i.box(.036*d,.011,-.038+v*.0075,.001,.024,.003,2630943)});const z=[[.211,.028,-.069],[.215,.024,-.027],[.202,.022,.004],[.19,.018,.038],[.17,.009,.086],[.137,-.004,.139],[.079,-.021,.179],[0,-.026,.2]].map(([v,y,A],T)=>{const S=T<3?.023:.018;return[q(v*d,y-S,A),q(v*d,y+S,A)]});i.surface(d<0?z.slice().reverse():z,2236187,!1,!1);for(const v of[0,1])i.hose(z.map(y=>y[v].toArray()),.0025,2828580,5,17);i.hose([c(.154,-.102,.046),c(.136,-.109,.124),c(.091,-.104,.163),c(.067,-.083,.187),c(.044,-.053,.191)],.007,2368544,7,14),i.at(d*.185,0,0,[0,d*Math.PI/2,0],()=>{const v=(y,A,T,S,h)=>{i.barrel(-y*d,A,[[T-.004,S],[T,S],[T+.0016,S*.78]],h,10,!0),i.box(-y*d,A,T+.0016,S*1.26,S*.24,9e-4,2959907,[0,0,d*(y*9+A*3)])};i.barrel(.047*d,.026,[[.004,.031,.049],[.027,.033,.049],[.033,.032,.046],[.036,.027,.044]],2828580,18,!0),i.barrel(.047*d,.026,[[.034,.019],[.038,.018],[.04,.015]],1447447,18,!0),v(-.047,.026,.043,.011,4604728);for(const y of[-.006,.059])v(-.047,y,.038,.0046,6643794);for(const y of[.002,.014])i.box(-y*d,.018,.023,.007,.055,.011,5262659,[0,0,-d*.18]);for(let y=0;y<6;y++)i.box(-(.021+y*.004)*d,.017-y*6e-4,.016-y*.0013,.0018,.039,.002,4670008);i.at(.001*d,-.069,.003,[0,0,-.38*d],()=>{i.barrel(0,0,[[-.027,.097,.05],[.001,.093,.049],[.011,.085,.044],[.014,.073,.04]],9144443,24,!0),i.barrel(.006*d,0,[[.012,.072,.031],[.021,.07,.028],[.023,.068,.025]],6577485,18,!0),i.box(.012*d,0,.025,.119,.036,.01,12826531),i.box(.018*d,0,.031,.094,.023,.004,5393472),i.box(.034*d,0,.035,.08,.017,.008,12424272);for(let y=0;y<6;y++)i.tube((.052-y*.01)*d,.0145,.031,.0023,.0026,1447447,6);i.barrel(-.012*d,0,[[.028,.042,.022],[.037,.04,.021],[.042,.032,.017]],14077880,14,!0);for(let y=0;y<3;y++)i.box((.001-y*.009)*d,0,.0425,.004,.011,.0018,11092774,[0,0,.3]);for(const y of[-.06,.041])v(y,0,.035,.0064,9999239);v(.06,-.013,.014,.0043,12424272)})});for(const v of[-.009,.009]){const y=[c(.194,-.093+v,-.057),c(.183,-.101+v,-.103),c(.153,-.109+v,-.142),c(.102,-.117+v,-.185),c(.069,-.114+v,-.213)];i.hose(y,.012,1447447,8,11),i.hose(y.map(([A,T,S])=>[A+.009*d,T,S-.008]),.0019,6379852,5,11)}i.hose([c(.175,-.094,-.018),c(.181,-.126,-.052),c(.145,-.162,-.106),c(.091,-.176,-.113),c(.081,-.195,-.04)],.009,2828580,7,12),i.at(...c(.157,.126,.037),[0,d*1.39,-d*.545],()=>{i.barrel(0,0,[[-.014,.047,.024],[0,.045,.024],[.005,.041,.02]],5525316,16,!0),i.barrel(0,0,[[.003,.04,.02],[.01,.038,.018],[.012,.036,.014]],9933183,16,!0);for(const v of[-1,1])i.tube(.025*v,0,.012,.005,.003,5919815,9);for(let v=-2;v<=2;v++)i.box(.005*v,0,.013,.0016,.018,.002,12826531)})}const p=[[-.262,.024,-.139,-.081],[-.25,.054,-.157,-.057],[-.233,.074,-.168,-.025],[-.22,.083,-.169,-.014],[-.19,.093,-.172,-.037],[-.164,.104,-.164,-.064],[-.13,.108,-.15,-.067]];i.fair(p,2631461,.9,40,4),i.fair([[-.258,.025,-.131,-.088],[-.251,.041,-.139,-.057],[-.235,.062,-.136,-.021],[-.218,.077,-.134,-.009],[-.206,.081,-.147,-.017],[-.18,.09,-.158,-.061],[-.143,.089,-.159,-.083]],5197897,.91,36,4);for(const d of[-1,1])i.hose([[.002*d,-.016,-.229],[.044*d,-.044,-.229],[.069*d,-.068,-.225],[.079*d,-.09,-.212],[.091*d,-.105,-.192],[.088*d,-.136,-.183]],.0057,2828580,7,12),i.barrel(.053*d,-.117,[[-.263,.017],[-.26,.023],[-.248,.024],[-.23,.024]],1447447,14,!0),i.tube(.053*d,-.117,-.264,.01,.005,4604728,10),i.tube(.053*d,-.117,-.267,.003,.003,12424272,7);i.barrel(0,-.116,[[-.287,.029],[-.277,.04],[-.269,.041],[-.265,.05],[-.259,.052],[-.246,.053],[-.237,.049]],d=>d===2?4604728:1447447,20,!0),i.at(0,-.149,-.294,[Math.PI*.402,0,0],()=>{i.barrel(0,0,[[-.035,.029],[-.022,.035],[-.014,.037],[.008,.037],[.011,.04],[.015,.04],[.018,.033],[.028,.032]],d=>d===2?9999750:d===4?12826531:2828580,18,!0)})}function rt(i,l,s,t,o=.007,w=58,b=32){const g=u0(t),m=[],n=[],a=[],e=l.map(d=>d.slice(0,3)),r=new Qe(e.map(d=>q(...d))),u=r.computeFrenetFrames(w,!1),f=r.getSpacedPoints(w),p=Array.from({length:12},(d,c)=>[g(.028,.994),g(0,$),g(.013,.039),g(.37,1.43)]);for(let d=0;d<=w;d++){const c=d/w,x=r.getUtoTmapping(c)*(l.length-1),z=Math.min(l.length-2,Math.floor(x)),v=x-z,y=f[d],A=R=>i0.lerp(l[z][R],l[z+1][R],v),T=A(3),S=A(4),h=u.normals[d],k=u.binormals[d],M=[];for(let R=0;R<b;R++){const D=R*$/b,P=Math.sin(D),L=Math.cos(D);let F=.23*Math.sin(D*7+2*c)+.28*Math.cos(D*4-4*c)+.142*Math.sin(104*c+8*P+t);for(const[V,H,E,U]of p){const j=(c-V+.047*Math.sin(D+H))/E;F+=U*(.44+.59*Math.cos(2*D+H))*(Math.exp(-j*j)-.82*Math.exp(-((j-1.09)**2)))}const N=o*F*Math.min(1,c*13,(1-c)*12);M.push(y.clone().addScaledVector(h,(T+N)*L).addScaledVector(k,(S+N)*P))}d%2===0&&(m.push(M[Math.floor(b*.53)].toArray()),n.push(M[Math.floor(b*.04)].toArray())),a.push(M)}if(i.surface(a,s,!0,!0,-.24),o>.004&&b>34)for(const d of[m,n])i.hose(d,.00196,4867385,6,39);return a}function Zn(i,l,s,t){const o=new Z,w=Ce(384,512,(b,g,m)=>{b.fillStyle="#d6d1bb",b.fillRect(0,0,g,m),b.fillStyle="#29312f",b.font="bold 22px Menlo, monospace",b.fillText("MERIDIAN   /   FLT 017",26,53),b.fillRect(21,66,341,3),b.font="bold 17px Menlo, monospace",b.fillText("DESCENT          TEST CARD 3",28,97),b.font="16px Menlo, monospace";const n=["TRANSFER      108 KM","ENTRY          38 KM","MAX HEAT       24 KM","SUBSONIC      INHIBIT","RANGE PASS    3100 M","FJORD          110 M","GO AROUND     MANUAL"];for(let a=0;a<n.length;a++){const e=128+a*36;b.fillRect(28,e+13,320,1),b.fillText(n[a],29,e),b.strokeStyle="#515249",b.strokeRect(308,e-13,16,16),(a===0||a===1)&&(b.strokeStyle="#194057",b.lineWidth=3,b.beginPath(),b.moveTo(307,e-9),b.lineTo(315,e+2),b.lineTo(337,e-18),b.stroke()),b.lineWidth=1}b.font="italic 21px Georgia, serif",b.fillStyle="#25415c",b.fillText("Check return pressure",36,402),b.fillText("before the bank",39,431),b.fillStyle="#262522";for(let a=0;a<35;a++)b.fillRect(32+a*3.17,464,1+a%2,21);b.font="13px Menlo, monospace",b.fillText("REV 02  •  17 041",204,483)});oe(l,i,o)(-.213,.877,-3.431,[-1.44,-.124,-.091],()=>{l.box(0,0,-.009,.183,.252,.016,2565923),i.box(0,0,0,.169,.237,.006,9145992),i.box(-.002,0,.004,.151,.211,.003,12433318,[0,0,.034]),o.face([q(-.073,-.105,.006),q(.073,-.105,.006),q(.073,.105,.006),q(-.073,.105,.006)],16777215,[[0,0],[1,0],[1,1],[0,1]]),i.box(0,.105,.011,.084,.021,.011,3355181),i.box(0,.101,.017,.081,.007,.003,10066059),i.tube(.083,-.018,.014,.006,.181,3421749,10,[Math.PI/2,0,0]);for(const b of[.051,-.086])i.box(.083,b,.015,.018,.012,.019,7960949);for(const b of[-.031,.031])i.tube(b,.109,.018,.0035,.004,11775900,9)}),o.mesh(s,t.label(w,!0),!1)}function Qn(i,l,s,t,o){const w=new Z(.293,9134),b=8484705,g=6643017,m=3749934,n=3157801;for(const a of[-1,1]){t.box(.235*a,.572,-3.924,.18,.077,.201,4540232,[-.29,0,0]);for(let c=0;c<6;c++)t.box(.235*a,.611+c*.0081,-3.857-.024*c,.165,.012,.013,1513752);s.box(.23*a,.568,-3.827,.154,.044,.248,n),rt(w,[[.229*a,.59,-3.854,.058,.037],[.221*a,.62,-3.739,.079,.054],[.226*a,.68,-3.641,.09,.066],[.224*a,.731,-3.568,.101,.089],[.211*a,.739,-3.486,.105,.105],[.193*a,.732,-3.292,.123,.106],[.157*a,.704,-3.097,.139,.123],[.143*a,.696,-2.905,.141,.119]],b,1279+a*11,.009,83,42);for(const c of[-3.49,-3.333]){const x=a*(c<-3.4?.208:.197);w.barrel(x,.732,[[c-.023,.111,.112],[c-.019,.118,.117],[c+.019,.119,.117],[c+.023,.113,.114]],g,30),t.box(x+.099*a,.806,c,.033,.013,.049,9012342,[0,0,-a*.641]),t.box(x+.099*a,.812,c,.026,.009,.039,n,[0,0,-a*.641])}const e=[[a*.044,.774,-3.139],[a*.123,.844,-3.185],[a*.207,.858,-3.217],[a*.279,.831,-3.251],[a*.342,.77,-3.279],[a*.388,.638,-3.301]],r=new Qe(e.map(c=>q(...c))),u=[-.03,.03].map(c=>r.getSpacedPoints(24).map(x=>x.add(q(0,.003,c))));w.surface(a>0?u.slice().reverse():u,3816244,!1,!1,.49);for(const c of u)w.hose(c.map(x=>x.toArray()),.0023,6973266,6,27);t.at(a*.205,.866,-3.214,[0,a*.38,0],()=>{for(const c of[-1,1])t.box(.034*c,0,0,.008,.013,.079,10264214),t.box(0,.001,.035*c,.065,.013,.009,8619135);t.box(0,-.004,0,.011,.012,.066,12829615)});const f=[[-.073,-.162],[-.097,-.093],[-.102,.013],[-.079,.096]];for(let c=0;c<3;c++)w.hose(f.map(([x,z],v)=>[a*(.211-x+.002*c),.719+.01*c+(v-1)*.006,-3.461+z]),c===1?.00391:.00192,c===1?9799792:5852992,6,12);const p=new Qe([q(.488*a,.637,-3.75),q(.431*a,.747,-3.587),q(.39*a,.767,-3.38),q(.375*a,.704,-3.231),q(.331*a,.787,-3.067),q(.304*a,.971,-2.939)]);s.hose(p.points.map(c=>c.toArray()),.017,m,9,42);const d=q(0,0,1);for(let c=0;c<65;c++){const x=(c+.41)/65,z=p.getPointAt(x),v=new T0().setFromUnitVectors(d,p.getTangentAt(x));t.tube(...z.toArray(),c%25?.0198:.021,c%25?.007:.017,c%25?3487023:8420975,10,v)}}return Zn(t,s,i,o),$n(l,o,rt),w.mesh(i,o.suit),Yn(i,l,o,rt)}function Jn(i,l){const s=new Z(.21,940),t=new Z(.19,23),o=new Z(.41,768),w=new Z(.3,38),b=new O0,g=new O0,m=1908768,n=3750970,a=9536099,e=13748917,r=6579279,u=11577495,f=11570260;i.add(b),b.add(g),g.position.set(0,1.462,-3.025);function p(h,k,M,R=28){const D=k.map(([P,L,C,F,N=0])=>Array.from({length:R},(V,H)=>{const E=H*$/R;return q(L*Math.sin(E),P,N+Math.cos(E)*(Math.cos(E)>0?C:F))}));h.surface(D,M,!0,!0,.34)}p(s,[[.72,.199,.132,.12,-2.925],[.91,.23,.17,.167,-2.952],[1.093,.257,.191,.191,-2.94],[1.156,.26,.162,.17,-2.94],[1.207,.244,.144,.15,-2.945],[1.238,.195,.144,.122,-2.954],[1.275,.121,.12,.109,-2.965],[1.362,.116,.113,.109,-2.983]],e),p(s,[[1.151,.218,.182,.194,-2.959],[1.176,.244,.193,.201,-2.96],[1.205,.231,.196,.201,-2.969],[1.233,.221,.185,.196,-2.978],[1.256,.187,.172,.18,-2.983],[1.268,.174,.155,.159,-2.986]],(h,k)=>h===0||h===4?8420460:k===10&&h>1?10962727:e,44),p(t,[[1.234,.195,.168,.177,-2.978],[1.247,.201,.184,.184,-2.978],[1.252,.202,.185,.188,-2.978],[1.257,.202,.185,.188,-2.978],[1.263,.193,.175,.18,-2.978],[1.269,.196,.177,.18,-2.978],[1.278,.181,.167,.172,-2.978],[1.282,.172,.156,.15,-2.978]],h=>[n,u,11697220,6579812,m,9142893,n][h],48),p(t,[[1.252,.134,.127,.13,-2.964],[1.264,.148,.143,.149,-2.967],[1.294,.139,.133,.135,-2.978],[1.31,.127,.128,.131,-2.985],[1.374,.12,.117,.116,-2.99]],3487026);for(const h of[-1,1]){const k=(F,N,V)=>[F*h,N,V],M=h===1?[.392,.972,-3.015]:[-.356,.903,-2.995];rt(s,[[...k(.169,1.176,-2.953),.088,.09],[...k(.216,1.17,-2.957),.109,.116],[...k(.252,1.149,-2.965),.126,.135],[...k(.298,1.104,-2.968),.125,.129],[...k(.324,1.054,-2.978),.118,.117],[...M,.094,.096],[M[0],M[1]-.04,M[2]-.03,.072,.073]],F=>F<31?e:F===31?9143927:F<37?h===1?10303523:6317156:F===37?9733232:12366751,942+83*h,.01,55,37);const R=[k(.144,.835,-3.138),k(.154,1.067,-3.146),k(.169,1.14,-3.158),k(.186,1.213,-3.137),k(.209,1.264,-3.058),k(.222,1.28,-2.967),k(.225,1.256,-2.875),k(.209,1.198,-2.71)],D=new Qe(R.map(F=>q(...F))),P=D.getSpacedPoints(39),L=(F,N,V)=>{const H=D.getTangentAt(F/39);return P[F].clone().add(q(N,H.z*V,-H.y*V))},C=P.map((F,N)=>[[-.037,0],[-.037,-.006],[.037,-.006],[.037,.002],[.034,.005],[.024,.005],[.022,.007],[-.022,.007],[-.024,.005],[-.034,.005]].map(([V,H])=>L(N,V,H)));s.surface(C,(F,N)=>N===3||N===9?11773063:F===20||F===21?5590590:a,!0,!0,.974);for(const F of[-1,1]){t.hose(P.map((N,V)=>L(V,.031*F,.005).toArray()),.0012,13419684,5,34);for(let N=13;N<26;N++)t.beam(L(N,.027*F,.006).toArray(),L(N,.027*F,.006).lerp(L(N+1,.027*F,.006),.52).toArray(),.0014,4472107)}rt(s,[k(.195,.967,-3.091).concat([.084,.039]),k(.193,1.11,-3.106).concat([.087,.049]),k(.213,1.197,-3.068).concat([.077,.062]),k(.234,1.219,-2.977).concat([.066,.067])],4671803,29+h,.006,24,16),t.at(h*.174,1.161,-3.164,[-.29,0,-.168*h],()=>{for(const F of[-.044,.044])t.box(F,0,0,.009,.089,.021,u);for(const F of[-.043,.043])t.box(0,F,0,.089,.009,.019,u);t.tube(0,0,-.009,.011,.09,f,12,[0,Math.PI/2,0]),t.box(0,.016,-.018,.076,.026,.011,3683892)}),t.hose([k(.123,1.23,-2.973),k(.12,1.182,-3.101),k(.096,1.07,-3.153),k(.075,.92,-3.132)],.016,n,9,15)}rt(s,[[-.351,.906,-3.004,.091,.099],[-.375,.924,-3.166,.09,.092],[-.411,.943,-3.308,.079,.076],[-.424,.962,-3.42,.056,.063]],r,915,.008,30,19),rt(s,[[-.424,.963,-3.393,.062,.062],[-.427,.967,-3.486,.067,.068],[-.424,.917,-3.539,.049,.043]],m,111,.004,15,16),t.at(-.076,.987,-3.158,[-.276,0,.117],()=>{t.fair([[-.055,.042,-.057,.051],[-.046,.058,-.071,.059],[-.016,.062,-.078,.062],[.041,.071,-.079,.069]],3751739,.53,16),t.barrel(0,0,[[-.068,.031],[-.061,.038],[-.055,.039],[-.052,.046],[-.047,.046],[-.042,.043]],h=>h===1?f:h===3?u:m,20,!0);for(const h of[-1,1])for(const k of[-1,1])t.tube(.038*h,.042*k,-.057,.004,.01,u,9);t.box(.016,-.061,-.054,.05,.009,.009,13326383)}),t.at(.074,1.027,-3.119,[-.103,-.105,.074],()=>{s.fair([[-.04,.052,-.083,.051],[-.035,.065,-.087,.057],[.012,.069,-.093,.059]],12367523,.31,20,2);for(const h of[-.054,.054])t.box(h,-.011,-.042,.004,.127,.003,8681574);t.box(0,.031,-.043,.107,.021,.007,6512210);for(let h=0;h<23;h++)t.box(-.047+h*.0042,.031,-.046,.0025,.008,.002,u);t.box(.024,.018,-.053,.014,.035,.006,8746583,[.19,0,-.217]),t.box(-.01,-.018,-.043,.067,.028,.003,2705502);for(let h=0;h<4;h++)t.box(-.033+h*.009,-.018,-.045,.004,.018,.001,e,[0,0,.34]);t.box(.013,-.018,-.045,.009,.018,.001,12338726)}),s.mesh(b,l.suit),t.mesh(b,l.trim),Xn(o,w);const d=new Qe([[0,-.124,-.268],[.002,-.149,-.298],[-.014,-.226,-.312],[-.053,-.308,-.312],[-.089,-.376,-.293],[-.092,-.441,-.253],[-.076,-.456,-.186]].map(h=>q(...h))),c=d.computeFrenetFrames(144,!1),x=d.getSpacedPoints(144),z=x.map((h,k)=>Array.from({length:18},(M,R)=>{const D=R*$/18,P=[.025,.028,.028,.025][k%4];return h.clone().addScaledVector(c.normals[k],Math.cos(D)*P).addScaledVector(c.binormals[k],Math.sin(D)*P)})),v=o.p.length/3;o.surface(z,h=>h<14?n:h%4===1?5855574:3092783,!1,!0);const y=h=>x.filter((k,M)=>M%6===0).map((k,M)=>k.clone().addScaledVector(c.normals[M*6],h*.028).addScaledVector(c.binormals[M*6],-.006).toArray());o.hose(y(1),.0043,2302237,8,38);for(const h of[33,75,116]){const k=d.getTangentAt(h/144);o.tube(...x[h].toArray(),.0305,.012,h===75?8552564:2434853,18,new T0().setFromUnitVectors(q(0,0,1),k))}const A=o.mesh(g,l.helmet),T=er(A.geometry,v);return w.mesh(g,l.visor),{helmet:g,animate:S};function S(h,k,M){if(b.visible=M<.888,!b.visible)return;g.position.y=1.462+.0035*Math.sin(k*1.573)-.011*h.vector.y;const R=Math.sin(k*.524+.55+.39*Math.sin(k*.183)),D=R*i0.smoothstep(Math.abs(R),.54,.963);g.rotation.set(-.057+.065*Math.cos(k*.685)+.117*h.spin.x,.231*D+.031*Math.sin(k*.75)+.28*h.spin.y,-.031*Math.cos(k*.437)+.047*h.spin.z,"YXZ"),T(g)}}function er(i,l){const{position:s,normal:t}=i.attributes,o=new T0,w=q(),b=q(),g=s.array.slice(l*3),m=t.array.slice(l*3),n=new Float32Array(g.length/3);for(let a=0;a<n.length;a++)n[a]=i0.smoothstep(-g[a*3+1],.215,.413);for(const a of[s,t])a.setUsage(Ve);return a=>{o.copy(a.quaternion).invert();const e=1.462-a.position.y;for(let r=0,u=0;r<n.length;r++,u+=3){const f=n[r];if(f){w.fromArray(g,u),w.y+=e,w.applyQuaternion(o),b.fromArray(m,u).applyQuaternion(o);for(let p=0;p<3;p++)s.array[3*l+u+p]=g[u+p]*(1-f)+w.getComponent(p)*f,t.array[3*l+u+p]=m[u+p]*(1-f)+b.getComponent(p)*f}}for(const r of[s,t])r.clearUpdateRanges(),r.addUpdateRange(3*l,g.length),r.needsUpdate=!0}}function tr(){const i=new Z,l=Ce(2048,1024,()=>{}),s=l.image.getContext("2d");s.textAlign="center",s.textBaseline="middle";const t=u0(38012),o=new Map,w=(a,e,r,u,f,p,d,c,x,z)=>{const v=p/2048,y=1-(d+x)/1024,A=v+c/2048,T=y+x/1024;i.face([q(a-u/2,e-f/2,r),q(a+u/2,e-f/2,r),q(a+u/2,e+f/2,r),q(a-u/2,e+f/2,r)],new go(z,z,z),[[v,y],[A,y],[A,T],[v,T]])};function b(a,e,r,u,f,p,d="#f4f2dd",c=.41){const x=a+d;if(!o.has(x)){const y=o.size;if(y>=80)throw new Error("Instrument atlas is full");const A=y%10*204,T=Math.floor(y/10)*64;o.set(x,[A,T]),s.save(),s.translate(A+102,T+34),s.font="600 52px Helvetica Neue, Arial",s.fillStyle=d,s.scale(191/s.measureText(a).width,1),s.fillText(a,0,0),s.restore()}const[z,v]=o.get(x);w(e,r,u,f,p,z,v,204,64,c)}const g=["CABIN","FLOW","MAIN","ELECT"];for(const[a,e]of g.entries()){s.save(),s.translate(256+a*512,768);const r=s.createRadialGradient(-75,-146,18,0,0,239);r.addColorStop(0,"#35414a"),r.addColorStop(1,"#101416"),s.fillStyle=r,s.beginPath(),s.arc(0,0,252,0,$),s.fill();const u=(f,p,d,c,x)=>{s.save(),s.rotate(f),s.fillStyle=c,s.fillRect(-x*.5,-d,x,d-p),s.restore()};for(let f=0;f<51;f++){const p=(f/50-.5)*4.93;u(p,f%5?199:180,220,f>=45?"#f1a952":"#d6e0d3",f%5?3.5:7),f%5===0&&(s.fillStyle="#e2e5d9",s.font="bold 33px Arial",s.fillText(String(f/5),Math.sin(p)*155,-Math.cos(p)*155))}s.font="bold 32px Helvetica",s.fillText(e,0,74),s.font="25px Menlo",s.fillText(["kPa","L/M","BAR","V DC"][a],0,114),s.fillStyle="#202522",s.fillRect(-87,145,174,41),s.font="bold 29px Menlo",s.fillStyle="#fed193",s.fillText(["101.3","006.2","8.92","28.53"][a],0,167),u([.68,-.51,1.24,-.16][a],-34,189,"#fff3c7",10),s.beginPath(),s.arc(0,0,24,0,$),s.fillStyle="#787b76",s.fill(),s.beginPath(),s.arc(0,0,17,0,$),s.fillStyle="#1b1e22",s.fill(),s.restore()}for(let a=0;a<1570;a++)s.clearRect(t(0,2048),t(512,1024),t(.51,3.88),t(.13,2.65));function m(a,e,r,u,f){w(a,e,r,u,u,f*512,512,512,512,.59)}function n(a){i.mesh(a,new Xa({map:l,vertexColors:!0,alphaTest:.28,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),!1)}return{mark:b,dial:m,finish:n,cards:i}}function or(i,l){return new w0({uniforms:{...l.reading?.uniforms,panel:{value:i},inside:{value:null},seat:{value:new V0},environment:l.probe,noise:l.noise},vertexShader:`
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
    }`})}function ar(i,l,s,t){const o=new Z,w=[[-.151,0],[.151,0],[.187,.041],[.201,.35],[.191,.389],[.153,.427],[-.153,.427],[-.191,.389],[-.201,.35],[-.187,.041]];o.face(w.map(([m,n])=>q(m,1.178+n,-4.18-.257*n)),16777215,w.map(([m,n])=>[.5+m/.407,n/.427]));const b=new w0({transparent:!0,depthWrite:!1,side:dt,uniforms:{flightData:{value:l},environment:s,noise:t},vertexShader:`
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
    }`}),g=o.mesh(i,b,!1);g.renderOrder=8}const U0=1316891,v0=4343369,l0=658448,fe=7829877,Rt=12433571,et=10766101,Ua=e0(4057522,2.2),_o=e0(16746019,1.7),sr=e0(11919341,1.5),N0="#9ed6b0",R0="#dbf3dc",ee="#ffbd74",Et="#92eda0",ne="#739c85",g0=q(),tt=new T0;function nr(){const i=Ce(2048,384,()=>{});i.anisotropy=1,i.minFilter=Mo,i.generateMipmaps=!0;const l=i.image.getContext("2d"),s=(m,n,a,e=24,r=N0,u="left")=>{l.fillStyle=r,l.font="bold "+e+"px Menlo, monospace",l.textAlign=u,l.fillText(m,n,a)},t=(m,n,a,e,r=ne,u=2)=>{l.strokeStyle=r,l.lineWidth=u,l.beginPath(),l.moveTo(m,n),l.lineTo(a,e),l.stroke()},o=(m,n,a,e,r,u,f=2)=>{l.beginPath(),l.strokeStyle=u,l.lineWidth=f,l.arc(m,n,a,e,r),l.stroke()},w=(m,n,a,e,r)=>{l.fillStyle=r,l.fillRect(m,n,a,e)},b=io();function g(m,n,a){tt.copy(m.orientation).invert();const e=m.velocity.length(),r=m.throttle,u=g0.copy(m.up).negate().applyQuaternion(tt),f=Math.atan2(u.x,-u.y),p=Math.asin(c0(u.z,-1,1));l.fillStyle="#020609",l.fillRect(0,0,1536,384);const d=m.boost>.16,{right:c,ahead:x}=ro(m.position,b);g0.set(0,0,-1).applyQuaternion(m.orientation);const z=(360+Math.atan2(g0.dot(c),g0.dot(x))*360/$)%360,v=Math.round(z)%360,y=(C,F,N,V=23,H=N0)=>s(C,F,N,V,H,"center"),A=(C,F,N,V,H,E=2)=>{l.lineWidth=E,l.strokeStyle=H,l.strokeRect(C,F,N,V)};for(const[C,F]of["ENG","FUEL","ELEC","HYD","ECS"].entries())y(F,76+C*90,30,20,C?ne:R0),C||A(42,8,68,28,N0);const T=["N1 %","EGT K","FLOW","THR %"];for(let C=0;C<4;C++)y(T[C],256,145+54*C,21,N0);for(let C=0;C<2;C++){const F=129+254*C,N=c0(.33+r*.48+.006*Math.sin(n*3+C*13),0,1),V=472+r*141+C*4,H=[(N*100).toFixed(1),V.toFixed(0),(r*7.31+.42+.03*C).toFixed(2),Math.round(100*c0(r,0,1))],E=-3.31,U=.169;o(F,142,76,E,U,N0,2.2);for(let _=0;_<=20;_++){const O=E+_*(U-E)/20,K=Math.cos(O),Q=Math.sin(O),X=_%5?80:88;t(F+70*K,142+70*Q,F+X*K,142+X*Q,_>=19?ee:R0,_%5?2:3)}const j=E+N*(U-E);t(F+43*Math.cos(j),142+43*Math.sin(j),F+86*Math.cos(j),142+86*Math.sin(j),R0,5),y(C?"R":"L",F+(C?103:-103),103,22);for(let _=0;_<4;_++){const O=145+_*54;if(y(H[_],F,O,_?29:35,_===3&&d?ee:R0),_>0){const K=[0,V/760,(r*7.31+.42)/12,r/1.37][_],Q=F+(C?65:-65);t(Q,O-31,Q,O+4,ne,3);const X=O+3-33*K;t(Q-9,X,Q+9,X,N0,4)}}}t(23,329,489,329,ne,1.6),y(d?"AUG":"MIL",72,361,22,d?ee:Et),y("L   SYNC   R",256,361,22),y("TEST",437,361,20,ne),l.save(),l.translate(512,0),l.save(),l.beginPath(),l.arc(256,181,145,0,$),l.clip(),l.translate(256,181),l.rotate(f),w(-320,-372,640,744,"#27526c");const S=p*177.62;w(-312,S,624,440,"#624636"),t(-248,S,248,S,R0,3);for(let C=-8;C<=8;C++){const F=C%2?25:47;if(C!==0){for(const N of[-1,1])t(N*14,S+C*31,N*(F+14),S+C*31,N0,2);C%2===0&&s(Math.abs(C)*10,74,S+C*31+5,19,R0)}}l.restore(),o(256,181,145,0,$,ne,2.3);for(let C=0;C<21;C++){const F=-2.52+C*.094;t(256+146*Math.cos(F),184+146*Math.sin(F),256+(C%5?155:164)*Math.cos(F),184+(C%5?155:164)*Math.sin(F),R0,3)}if(t(182,181,227,181,ee,6),t(285,181,330,181,ee,6),t(227,181,256,196,ee,5),t(285,181,256,196,ee,5),w(3,126,115,85,"#0b181e"),s(Math.round(e).toString().padStart(3,"0"),60,173,e>999?39:48,R0,"center"),s("M/S",60,200,20,N0,"center"),s("VEL",15,40,23,N0),s("ATT",494,40,23,N0,"right"),s(Math.round(f*180/Math.PI)+"°",458,178,31,R0,"center"),s("BANK",458,203,18,ne,"center"),s(m.assist?"ASSIST":"DRIFT",12,362,23,m.assist?Et:ee),s("INERTIAL",495,362,23,ne,"right"),l.restore(),l.save(),l.translate(1024,0),m.travel>.56){const C=m.clearance,F=C<9500?Math.round(C):(C*.001).toFixed(2);y("R ALT",83,33,21,C<60?ee:R0),y("V/S",248,33,22,R0),y(m.guided?"AUTO":"MAN",406,33,21,m.guided?Et:ee),l.save(),l.beginPath(),l.rect(7,52,238,261),l.clip();const N=C<500?10:C<9500?100:1e3;for(let E=-6;E<=6;E++){const U=(Math.floor(C/N)+E)*N;if(U<0)continue;const j=183+(C-U)/N*30;t(162,j,U%(N*2)?146:125,j,N0,2),U%(N*2)||s(String(U/N*N),119,j+8,21,N0,"right")}t(162,45,162,315,N0,2),l.restore(),w(15,159,164,49,"#07110d"),A(15,159,164,49,R0,2.5),y(F,96,195,36,C<60?ee:R0),y(C<9500?"M":"KM",203,192,20,N0);const V=m.downrate===0?10:10**Math.ceil(Math.log10(Math.max(10,Math.abs(m.downrate))));for(let E=-6;E<=6;E++)t(E%3?278:264,183+E*19,289,183+E*19,N0,2.4);const H=183+Math.min(1,Math.max(-1,m.downrate/V))*114;t(289,69,289,297,ne,2.2),t(292,H,324,H,R0,4.3),y("+"+V,404,80,22),y(-V,404,305,22),y(Math.round(-m.downrate),405,182,36,R0),y("M/S",405,207,20),t(23,327,489,327,ne,1.7),y("DRAG "+Math.round(m.drag)+" M/S²",132,360,21),y("HEAT "+Math.round(m.heat*100)+"%",385,360,22,m.heat>.66?ee:N0)}else{s(m.battle?"FLT   REL":"NAV   REL",16,37,23,R0),s(m.battle?"1.6 KM":"4.0 KM",492,37,22,N0,"right"),t(16,54,492,54),l.translate(256,216),l.scale(1,.74);for(const C of[56,116,186])o(0,0,C,0,$,"#628c73",2);for(let C=0;C<32;C++){let F=C*$/32,N=C%4?177:136;t(N*Math.sin(F),N*Math.cos(F),188*Math.sin(F),188*Math.cos(F),ne,2)}if(t(-201,0,201,0),t(0,-206,0,206),m.battle){const C=a.pilot;tt.copy(C.q).invert();for(const F of a.craft){if(F.death||(g0.copy(F.p).sub(C.p).applyQuaternion(tt).multiplyScalar(.116),g0.length()>184))continue;const N=g0.z-.33*g0.y,V=F.side?ee:Et;F===a.target&&o(g0.x,N,12,0,$,R0,2.9),F.side?(t(g0.x-4,N+4,g0.x,N-4,V,3),t(g0.x,N-4,g0.x+4,N+4,V,3)):w(g0.x-2.5,N-2.5,5,5,V)}tt.copy(m.orientation).invert()}else for(const C of a){if(g0.copy(C.position).sub(m.position).applyQuaternion(tt).multiplyScalar(.046),g0.length()>185)continue;const F=g0.z-g0.y*.42;t(g0.x,g0.z,g0.x,F,ne),w(g0.x-5,F-5,10,10,C.isTraffic?Et:R0)}t(-10,10,0,-13,R0,3),t(0,-13,10,10,R0,3),t(-10,10,10,10,R0,3)}l.restore();for(let C=0;C<384;C+=4)w(0,C,1536,1,"#01090742");l.save(),l.translate(1536,0),l.clearRect(0,0,512,384),l.globalAlpha=.89;const h="#9afdb6";s(String(Math.round(e)).padStart(3,"0"),76,177,25,h,"center"),s("M/S",76,198,16,h,"center"),s(m.battle?Math.ceil(a.shield)+"%":m.travel>.5?m.clearance>9999?(m.clearance/1e3).toFixed(1):Math.round(m.clearance):m.assist?"AUG":"MAN",433,177,22,h,"center"),m.battle?s("SHD",433,198,16,h,"center"):m.travel>.5&&s(m.clearance>9999?"KM":"AGL",433,198,16,h,"center");for(const C of[36,391])l.lineWidth=1.9,l.strokeStyle=h,l.strokeRect(C,147,84,42);const k=Math.floor(z/5)*5;for(let C=-2;C<=3;C++){const F=k+C*5,N=256+Math.tan((F-z)*$/360)*1418.24;N<48||N>464||(t(N,32,N,F%10===0?50:42,h,2.25),F%10===0&&y(String((F+360)%360/10).padStart(2,"0"),N,26,21,h))}t(247,54,256,44,h,2),t(265,54,256,44,h,2),l.save(),l.beginPath(),l.rect(128,58,256,166),l.clip(),l.translate(256,105),l.scale(1418.24/1121.28,1),l.rotate(f);for(let C=-18;C<=18;C++){const F=p-C*$/72;if(Math.abs(F)>.149)continue;const N=Math.tan(F)*1121.28,V=C===0?114:70;for(const H of[-1,1])C<0?(t(H*33,N,H*45,N,h,2.2),t(H*54,N,H*V,N,h,2.2)):t(H*33,N,H*V,N,h,2.2),C!==0&&(t(H*V,N,H*V,N+(C<0?-9:9),h,2.3),y(Math.abs(C*5),H*88,N+6,15,h))}l.restore(),g0.copy(m.velocity).applyQuaternion(tt);const M=e>2?c0(1418.24*g0.x/Math.max(.1,-g0.z),-179,179):0,R=e>2?c0(-1121.28*g0.y/Math.max(.1,-g0.z),-33,88):0;l.translate(256+M,105+R),o(0,0,10,0,$,h,2.5),t(-29,0,-10,0,h,2.45),t(29,0,10,0,h,2.45),t(0,-10,0,-19,h,2.45),l.restore();const D=m.guided?"GUIDE":m.assist?"ASSIST":"INERT",P=m.altitude,L=["HDG "+String(v).padStart(3,"0")+"°",P<9999?"ALT "+Math.round(P)+"M":"ALT "+(P*.001).toFixed(1)+"K",D];for(let C=0;C<3;C++){const F=238+48*C;w(1540,F-3,504,48,"#091513"),l.save(),l.translate(2005,F+35),l.scale(1.481,1),s(L[C],0,0,43,C===2?"#82e7bd":"#b4ffd4","right"),l.restore();for(let N=0;N<4;N++)w(1553+N*13,F+9,8,21,N<=C?"#69b592":"#214639");for(let N=0;N<48;N+=3)w(1544,F-2+N,496,1,"#01181425")}i.needsUpdate=!0}return{tex:i,update:g}}function rr(i,l){const s=new O0;i.add(s);const t=new Z(1.85),o=new Z(1.12),w=new Z,b=new Z,g=Hn(s,l),m=tr(),n=oe(t,o,w,b,m.cards),a=nr(),e=(E,U,j,_,O,K,Q)=>{b.face([q(E-_/2,U-O/2,j),q(E+_/2,U-O/2,j),q(E+_/2,U+O/2,j),q(E-_/2,U+O/2,j)],16777215,[[K,0],[Q,0],[Q,1],[K,1]])};function r(E,U,j,_=.006){o.barrel(E,U,[[j-.006,_*1.14],[j+.001,_*1.1],[j+.004,_*.84]],fe,10,!0),o.box(E,U,j+.004,_*1.43,.0018,.001,l0,[0,0,Math.sin(273*E+135*U+267*j)*1.49])}const u=8948098,f=1645600,p=12170920,d=14661463,c=5593426,x="#f6d690";function z(E,U,j,_=.016,O=u,K=.44){o.barrel(E,U,[[j-.002,_*1.21],[j+.004,_*1.17],[j+.009,_*.91]],v0,14,!0),o.lathe(E,U,[[j+.005,_*.85],[j+.008,_],[j+.025,_],[j+.028,_*.851]],(Q,X)=>X%2?O:fe,18),t.tube(E,U,j+.029,_*.79,.005,U0,18),o.box(E,U,j+.032,.003,_*1.26,.002,Rt,[0,0,K])}function v(E,U,j,_,O){o.barrel(E,U,[[j-.023,_*1.08],[j+.003,_*1.1],[j+.012,_],[j+.014,_*.91],[j+.003,_*.892]],v0,26),t.tube(E,U,j,_*.887,.005,l0,28),m.dial(E,U,j+.004,_*1.81,O)}function y(E,U,j,_,O,K,Q){n(U,j,_,[E===1?-.372:-.237,O,0],()=>{const X=K/2,W=Q/2;if(t.hull([[-.116,X+.059,-W-.06,W+.062,.234],[.006,X+.061,-W-.061,W+.061,.23],[.018,X+.054,-W-.054,W+.054,.219]],E===2?3160380:U0),t.hull([[.017,X+.016,-W-.015,W+.015,.106],[.032,X+.01,-W-.01,W+.01,.09]],l0),e(0,0,.0327,K,Q,E/4,(E+1)/4),E===1)for(let Y of[-1,1]){const t0=Y*(X+.033);o.hull([[.016,.033,-W-.019,W+.017,.14,t0],[.021,.031,-W-.015,W+.016,.143,t0],[.023,.029,-W-.013,W+.015,.17,t0]],Y===1?12239038:10463913),t.hull([[.022,.022,-W+.01,W-.01,.28,t0],[.027,.021,-W+.011,W-.011,.25,t0]],f),o.hull([[.017,.045,W-.02,W+.045,.21,t0-Y*.009],[.024,.044,W-.017,W+.043,.235,t0-Y*.009]],Y===1?13685961:11120554),o.beam([t0+Y*.029,W-.057,.026],[t0-Y*.039,W+.043,.026],.0064,8751235,.004);for(let m0 of[W+.024,-W-.001])r(t0+Y*.017,m0,.025,.0058);z(t0-Y*.016,W+.026,.031,.0128,u,.51*Y),Y===1&&m.mark("ADI",t0-.038,W+.027,.0245,.026,.011,"#272e32",.71)}for(const Y of[-1,1]){const t0=E===1?9605514:6842728;o.box(0,Y*(W+.0023),.03366,K+.006,.0036,.0038,t0,[Y*.231,0,0]),o.box(Y*(X+.0016),0,.03311,.0031,Q,.0031,t0,[0,Y*.249,0]);for(const m0 of[-1,1]){const p0=(X+.0071)*Y,F0=(W-.021)*m0;o.box(p0,F0,.0343,.0148,.023,.004,5000519,[0,Y*.22,0]),o.box(p0-Y*.006,F0,.0361,.0033,.019,.0031,9672591),r(p0+Y*.0022,F0,.0352,.0034)}for(let m0=-2;m0<2;m0++)o.box(Y*(X+.0315),(m0+.5)*Q*.182,.0246,.024,.0023,.0098,5526611),o.box((m0+.5)*K*.176,Y*(W+.033),.0247,.0024,.025,.0086,4343367)}for(const Y of[-1,1]){for(let t0=-2;t0<=2;t0++){const m0=(X+.031)*Y,p0=t0*Q*.182;t.box(m0,p0,.025,.031,.032,.016,l0);const F0=E===1?[3158838,2369320,3421749,3027247,2172201]:[15263708,10463145,13288885,15526876,11977669],I=E===1?"#f4f2dd":"#1d2430";o.hull([[.032,.0139,p0-.014,p0+.014,.19,m0],[.041,.0131,p0-.0136,p0+.0136,.19,m0],[.043,.0117,p0-.0123,p0+.0123,.17,m0]],(J,o0)=>J===0&&o0!==-1?6776934:F0[(t0+2+E)%5]),o.tube(m0,p0,.0431,.0063,8e-4,E===1?3949124:8554633,10),o.tube(m0,p0,.04348,.0055,31e-5,F0[(t0+3+E)%5],10),m.mark(String(t0+3),m0,p0,.04372,.0067,.0098,I,.52);const G=t0*K*.176;t.box(G,(W+.033)*Y,.024,.031,.032,.016,l0);const B=(W+.033)*Y;o.hull([[.031,.0132,B-.013,B+.013,.25,G],[.041,.0128,B-.0125,B+.0125,.24,G],[.043,.011,B-.011,B+.011,.19,G]],(J,o0)=>J===0&&o0!==-1?7105893:F0[(2-t0+E)%5]),m.mark(String(t0+3),G,B,.04375,.0085,.013,I,.52),o.box(G,B+.009*Y,.0438,.011,.0013,65e-5,A),t0===0&&o.box(G,B-.009*Y,.0438,.006,.001,65e-5,A)}for(const t0 of[-1,1])r((X+.044)*Y,(W+.006)*t0,.024,.0048);E!==1&&(z(Y*(X+.014),-W-.033,.024,.014,fe,Y*.277),z(Y*(X+.006),W+.027,.021,.009,p,Y*.8),m.mark(Y<0?"BRT":"CONT",Y*(X-.006),-W-.011,.037,.043,.011),m.mark(Y<0?"DAY":"AUTO",Y*(X-.002),W+.046,.036,.04,.011))}})}const A=3422003;t.box(0,.46,-3.61,1.68,.168,2.64,l0),t.box(0,.613,-4.217,1.09,.09,.312,f),t.box(0,.704,-4.414,1.504,.342,.438,v0),t.box(0,.921,-4.412,1.423,.246,.323,U0),t.fair([[-4.32,.221,.419,1.13],[-4.148,.212,.411,1.166],[-4.013,.208,.42,1.147],[-3.974,.189,.436,.877],[-3.912,.17,.438,.516]],2369835,.27,16,2),y(1,0,.75,-3.856,0,.246,.187),n(0,1.045,-3.917,[-.178,0,0],()=>{t.fair([[-.341,.212,-.108,.144],[-.236,.221,-.12,.147],[-.063,.219,-.132,.151],[.021,.218,-.138,.134],[.027,.208,-.135,.122]],2106146,.236,24);for(const E of[-1,1])t.box(.207*E,-.018,.026,.022,.249,.045,1382940),o.box(.204*E,-.022,.051,.009,.217,.008,6512466);t.hull([[-.29,.228,.118,.156,.109],[.019,.229,.115,.148,.137],[.067,.221,.111,.139,.175],[.078,.204,.116,.13,.233]],1052688),o.box(0,.123,.078,.384,.004,.003,6907744);for(const E of[.104,-.118]){o.box(0,E,.024,.381,.017,.01,5527890);for(let U=-5;U<=5;U++)t.box(.029*U,E,.032,.02,.009,.009,l0)}n(0,0,.035,[0,0,0],()=>{t.hull([[-.128,.196,-.091,.094,.098],[.004,.191,-.094,.092,.087]],f),o.box(0,0,.006,.369,.176,.012,12764343),t.box(0,0,.014,.354,.163,.012,U0);for(let E=0;E<2;E++){const U=.026-E*.052;o.box(-.009,U,.021,.273,.0031,.005,9013633),o.box(.141,U,.025,.032,.003,.008,u)}for(let E=0;E<3;E++){const U=.052-.052*E;for(let O=0;O<4;O++){const K=-.107+O*.034;t.box(K,U,.021,.036,.043,.014,l0),o.hull([[.024,.015,U-.017,U+.017,.13,K],[.031,.0145,U-.016,U+.016,.17,K],[.037,.0121,U-.013,U+.013,.2,K]],E===1?3225142:4474949),m.mark(["1","2","3","N","4","5","6","E","7","8","9","0"][O+E*4],K,U,.038,.013,.021)}t.box(.082,U,.028,.14,.043,.021,l0),o.box(.082,U,.0392,.128,.0368,.0031,1909539);const j=1-(237+48*E+42)/384,_=j+42/384;b.face([q(.021,U-.013,.041),q(.143,U-.013,.041),q(.143,U+.013,.041),q(.021,U+.013,.041)],16777215,[[1.004,j],[1.246,j],[1.246,_],[1.004,_]]);for(const O of[-1,1])o.box(.082,U+.015*O,.042,.126,.0041,.007,O>0?f:4737606,[O*.26,0,0]),o.box(.082+.063*O,U,.042,.003,.033,.006,v0,[0,O*.31,0]);o.box(.082,U+.019,.045,.133,.0016,.019,l0,[-.22,0,0]);for(const O of[-1,1])r(.082+.059*O,U-.018,.043,.0016);z(-.15,U,.024,.016,E?c:u,E*.93-.71),r(.158,U,.034,.005)}for(const E of[-1,1])for(const U of[-1,1])r(.178*E,.078*U,.013,.0055);o.tube(0,.096,.028,.007,.343,v0,10,[0,Math.PI/2,0]);for(const E of[-1,1]){o.hull([[.005,.016,-.088,.085,.28,.186*E],[.026,.014,-.079,.081,.25,.186*E]],9147278);for(const U of[-.069,0,.068])o.tube(.186*E,U,.028,.0092,.006,4737346,12),r(.186*E,U,.031,.0061)}})});for(const E of[-1,1]){y(E<0?0:2,.413*E,E<0?.863:.852,-3.997,-E*.426,.254,.247),n(.418*E,.835,-4.102,[-.236,-E*.414,0],()=>{t.hull([[-.23,.209,-.293,.234,.057],[.053,.221,-.29,.245,.084],[.081,.207,-.267,.237,.077]],7502711),o.box(0,-.179,.094,.413,.048,.024,E<0?10132367:8554115)});const U=[[.104,1.214,-4.141],[.225,1.201,-4.096],[.349,1.169,-4.03],[.527,1.126,-3.963],[.64,1.092,-3.915],[.704,1.003,-3.873],[.751,.906,-3.847],[.786,.724,-3.824]],j=[[0,1.195,-3.819],[.136,1.191,-3.82],[.193,1.183,-3.83],[.216,1.175,-3.846],[.238,1.169,-3.901],[.336,1.162,-3.916],[.45,1.133,-3.871],[.557,1.104,-3.831],[.608,1.076,-3.808],[.646,1.021,-3.77],[.707,.935,-3.714],[.725,.821,-3.696]],_=j.map(([I,G,B])=>{const J=I<.212?.277:.261,o0=[[-J,.008],[-.09,.003],[-.035,0],[-.012,-.001],[0,-.007],[.006,-.016],[.005,-.026],[-.004,-.034],[-.015,-.036],[-.031,-.029],[-.104,-.02],[-J,-.031]];return(E>0?o0:o0.reverse()).map(([M0,ae])=>q(E*I,G+ae,B+M0))});t.surface(_,1644826),t.hose(j.map(([I,G,B])=>[E*I,G-.019,B+.006]),.0041,3749426,8,52);const O=U.map(([I,G,B])=>[E*I,G,B]),K=U.map(([I,G,B])=>{const J=[[0,0],[-.014,.012],[-.128,.02],[-.281,-.004],[-.406,-.063],[-.338,-.103],[-.162,-.066],[-.021,-.042],[.001,-.028]];return(E<0?J.reverse():J).map(([o0,M0])=>q(E*I,G+M0,B+o0))});t.surface(K,f),t.box(E*.48,.989,-4.263,.48,.189,.223,f,[0,-E*.3,-E*.12]),t.hose(O,.014,2369065,10,31),o.hose(O.map(([I,G,B])=>[I,G-.014,B+.001]),.0036,v0,6,24);const Q=O.map(([I,G,B])=>[I,G+.018,B-.171]);t.hose(Q,.012,l0,8,24);for(let I=0;I<6;I++){const[G,B,J]=O[I];o.beam([G,B+.019,J-.157],[G,B+.02,J-.21],.019,v0,.021),r(G,B-.009,J+.01,.004)}n(E*.326,1.102,-3.994,[-.151,-E*.324,-E*.18],()=>{t.box(0,0,-.021,.178,.085,.054,l0);for(let I=0;I<4;I++)for(let G=0;G<2;G++){const B=(I-1.5)*.041,J=(G-.5)*.036;o.box(B,J,.009,.039,.032,.009,v0),t.box(B,J,.016,.035,.027,.008,I===1&&G===0?4795655:1580321);const o0=(E>0?["ANT","RCS","ALT","OIL","GEN","PWR","COM","LCK"]:["SYNC","BUS","LOX","AIR","CAB","FAN","RES","AUX"])[G*4+I];m.mark(o0,B,J,.0208,.03,.013,I===1&&G===0?x:"#babdb7",I===1&&G===0?1.24:.155)}}),n(.658*E,.797,-3.794,[-.302,-E*.68,0],()=>{t.hull([[-.081,.099,-.192,.169,.21],[.036,.095,-.189,.156,.26]],U0),o.box(0,0,.038,.172,.301,.012,E<0?6842722:10596532);for(let I=0;I<2;I++){const G=.069-I*.146,B=E>0?-.017:0,J=E>0?.046:.06;E<0?t.box(0,G,.044,.15,.135,.016,l0):o.box(B,G+.06,.045,.091,.016,.003,U0),v(B,G,.059,J,I+(E>0?2:0));for(let o0 of[-1,1])for(let M0 of[-1,1])r(B+J*o0,G+M0*J*.92,E<0?.052:.045,.0044);if(E>0){m.mark(I?"D.C.":"HYD",B,G+.06,.047,.037,.013),z(.057,G+.021,.047,.015,I?c:Rt,I?.74:-.37),o.tube(.057,G-.022,.049,.013,.009,v0,14),o.tube(.057,G-.022,.057,.009,.013,I?6362115:12567227,16);for(const o0 of[-1,1])r(.07*o0,G-.061,.047,.004)}}}),E<0&&n(-.57,1.102,-3.987,[-.198,.438,.18],()=>{t.hull([[-.077,.089,-.055,.058,.21],[.002,.083,-.05,.045,.24]],U0),o.box(0,0,.003,.154,.085,.005,5857637),o.box(.027,0,.008,.083,.078,.007,l0),o.barrel(-.038,0,[[.003,.035],[.015,.036],[.019,.033],[.018,.026]],u,24),t.tube(-.038,0,.015,.026,.004,l0,24),o.barrel(-.038,0,[[.017,.023],[.021,.023],[.026,.018],[.028,.009]],13932054,20,!0),o.tube(-.04,.002,.028,.008,.002,16768880,16),z(.026,.004,.011,.021,Rt,.65),m.mark("MAP",.028,-.027,.013,.029,.012);for(const I of[-1,1])for(const G of[-1,1])r(.071*I,.035*G,.008,.0036)});const X=[[.805,.818,-3.563],[.802,.992,-3.649],[.772,1.09,-3.757],[.719,1.126,-3.92],[.584,1.117,-4.122]];for(let I=0;I<4;I++)t.hose(X.map(([G,B,J])=>[E*(G+.014*I),B+.009*I,J-.018*I]),.0081,I===1?v0:l0,7,16);n(.727*E,1.005,-3.812,[.084,-E*.626,.022*E],()=>{t.box(0,0,-.036,.088,.185,.052,U0),o.hose([[-.027,-.069,-.02],[-.029,-.068,.026],[-.023,.039,.042],[0,.072,.033],[.025,.059,-.02]],.012,I=>E>0?I<8||I>30?c:f:I>=9&&I<=27&&I%4<2?l0:d,16,38);for(const I of[-1,1])o.tube(I*.026,I*.066,-.013,.019,.017,v0,16);m.mark(E>0?"SEAL":"PULL",0,-.05,-.008,.044,.014,x)}),t.box(.912*E,.867,-3.16,.19,.358,2.107,U0),o.box(.908*E,1.014,-3.24,.064,.053,1.61,v0),t.box(.688*E,.765,-3.087,.342,.235,1.211,v0),t.box(.665*E,.888,-3.12,.277,.019,1.167,l0);const W=E<0?["AIR","CAB","AUX","RCS","SYNC","RES","BUS","FAN","NAV  1","PWR"]:["COM","PWR","ANT","LCK","GEN","AIR","LOX","ALT","OIL","FAN"];for(let I=0;I<10;I++){const G=-3.641+I*.116-(I<2?.011:0);I>=2&&I<=(E<0?4:6)||(n(E*.677,.903,G,[-Math.PI/2,0,0],()=>{t.box(0,0,-.011,.259,.11,.022,I%4?U0:f);for(const B of[-1,1])r(B*.115,.035,.001,.004);if(m.mark(W[I],0,.039,.001,.067,.016,"#babdb7",.49),o.box(0,.026,.001,.211,.0016,.0012,fe),(I+E+2)%4===0){z(-.058,-.009,.003,.027,fe,I*.75),z(.064,-.009,.003,.022,u,-I*.34);for(let B=0;B<8;B++){const J=B*.571-.276;o.box(-.058+.036*Math.cos(J),-.009+.036*Math.sin(J),.001,.007,.0016,.0018,Rt,[0,0,J])}return}for(let B=0;B<3;B++){const J=(B-1)*.078,o0=-.012;o.tube(J,o0,.004,.021,.008,c,6),o.barrel(J,o0,[[.008,.016],[.014,.014],[.017,.009]],p,12,!0);const M0=(B*7+I*3+E)%5<2?.33:-.31;o.at(J,o0,.016,[M0,0,.028*E],()=>{o.barrel(0,0,[[0,.005],[.023,.004],[.031,.006],[.042,.007],[.044,.005]],B===0&&I%3===0?et:u,10,!0)}),(I+B)%4===0&&w.tube(J,-.041,.002,.004,.004,I%3?Ua:_o,8)}if(I===3||I===7)for(const B of[-1,1])o.hose([[.027*B,-.043,0],[.027*B,-.038,.047],[.027*B,-.011,.063],[.027*B,.018,.044],[.027*B,.022,0]],.003,et,6,10)}),o.box(.892*E,1.043,G,.036,.015,.078,I%4===0?et:ir(I)))}const Y=(I,G,B)=>Array.from({length:18},(J,o0)=>{const M0=o0*Math.PI/34;return[E*I*Math.cos(M0),1.088+G*Math.sin(M0),B-.126*Math.sin(M0)]});t.hose(Y(.841,.928,-3.813),.059,f,12,30),o.hose(Y(.82,.9,-3.761),.036,v0,10,28),t.hose(Y(.784,.861,-3.797),.016,l0,8,29),o.hose(Y(.766,.845,-3.796),.005,v0,8,34),t.hose(Y(.845,.932,-3.743),.015,l0,8,31);for(const[I,G,B]of Y(.819,.901,-3.725))r(I,G,B,.0063);const t0=Y(.846,.912,-3.864);t.hose(t0,.022,U0,10,31),o.hose(Y(.833,.894,-3.862),.005,v0,8,32),t.hose([[E*.668,1.646,-3.882],[E*.623,1.732,-3.774],[E*.52,1.855,-3.39],[E*.406,1.938,-2.83],[E*.336,1.914,-2.285]],.022,l0),o.hose([[E*.828,1.14,-3.811],[E*.856,1.182,-3.41],[E*.886,1.166,-2.971],[E*.834,1.12,-2.329]],.015,u);const m0=E*.575,p0=1.598,F0=-3.834;o.hose([[E*.667,1.662,-3.82],[E*.661,1.675,-3.868],[E*.606,1.628,-3.891],[m0,p0,F0-.017]],.009,9210494,10,18),n(m0,p0,F0,[.229,-E*(E>0?.317:.291),-E*.741],()=>{o.hull([[-.043,.038,-.021,.024,.32],[-.026,.078,-.036,.035,.34],[-.007,.091,-.044,.045,.28],[.002,.09,-.044,.044,.32]],5790036),t.hull([[.001,.089,-.043,.043,.33],[.007,.087,-.041,.041,.33]],l0);const I=.082,G=.036,B=.011,J=[[-I+B,-G],[I-B,-G],[I,-G+B],[I,G-B],[I-B,G],[-I+B,G],[-I,G-B],[-I,-G+B]];b.face(J.map(([o0,M0])=>q(o0,M0,.0073)),16777215,J.map(([o0,M0])=>[2.5+.5*o0/I,.5+.5*M0/G]));for(let o0=0;o0<8;o0++){const M0=J[o0],ae=J[(o0+1)%8];o.beam([...M0,.0077],[...ae,.0077],.0019,o0===0?9670008:7829619,.002)}for(const o0 of[-1,1])r(o0*.081,.035,.004,.0034),o.tube(o0*.091,0,-.009,.008,.009,v0,12,[0,Math.PI/2,0])}),n(E*.665,1.672,-3.858,[-.16,-E*.24,E*.69],()=>{o.hull([[-.051,.046,-.068,.108,.312],[.031,.04,-.056,.072,.22]],c),t.box(0,.017,.032,.044,.087,.013,f);for(const I of[-.027,.047])r(0,I,.041,.009)});for(let I=0;I<2;I++){const G=Y(.836+.008*I,.916+.012*I,-3.719);if(t.hose(G,.0064,I?l0:3746851,7,38),I===1)for(let B=1;B<17;B+=3){const[J,o0,M0]=G[B];o.box(J,o0,M0+.005,.023,.012,.014,B===4?c:v0,[0,0,E*B*Math.PI/34])}}n(E*.804,1.242,-3.734,[-.141,-.139*E,.213*E],()=>{o.box(0,0,0,.046,.124,.012,c),t.box(0,-.002,.008,.04,.095,.007,l0),r(0,.053,.009,.0039),r(0,-.056,.009,.0039);for(let I=0;I<11;I++){const G=.002+I%3*.0011;o.box(0,-.033+I*.005,.012,G*(I%4+3.76),.0017,9e-4,I===7?d:u)}m.mark(E<0?"SEAL":"LCK",0,.033,.012,.034,.012,"#babdb7",.31)});for(let I=0;I<11;I++)r(.78*E,1.012,-3.7+I*.123)}const T=Ce(2048,128,(E,U,j)=>{E.fillStyle="#191b1a",E.fillRect(0,0,U,j),E.textAlign="center",["TRIM","RCS","SYNC","DOCK","COM 1","COM 2","PWR","AUX","NAV","CAB","OXY","BAT","GEN","BUS","FAN","AIR"].forEach((_,O)=>{E.fillStyle=O===3?"#ffad4e":"#bfc8af",E.font="bold 34px Menlo",E.fillText(_,64+128*O,49),E.fillRect(128*O+14,63,100,4),E.font="bold 26px Menlo",E.fillText(O%3===0?"AUTO":"ON",64+128*O,103)})}),S=new Z;for(const E of[-1,1]){oe(t,o,w,S)(.413*E,.547,-3.901,[-.491,-E*.415,0],()=>{t.box(0,0,-.046,.436,.271,.108,U0),o.box(0,0,.013,.419,.241,.011,E<0?3423033:5724501),S.face([q(-.196,.03,.023),q(.196,.03,.023),q(.196,.097,.023),q(-.196,.097,.023)],16777215,[[E<0?0:.5,0],[E<0?.5:1,0],[E<0?.5:1,1],[E<0?0:.5,1]]);for(let j=0;j<8;j++){const _=(j-3.5)*.048;o.tube(_,-.028,.026,.024,.022,l0,10),o.tube(_,-.028,.04,.017,.019,fe,10),o.tube(_,-.014,.068,.009,.06,Rt,10,[-.61,0,0]),w.box(_,-.087,.024,.039,.008,.009,j%4?Ua:_o),(j===3||j===4)&&o.box(_+E*.024,-.03,.062,.008,.078,.083,et)}for(let j of[-1,1])for(let _ of[-1,1])r(.201*j,.105*_,.021)}),n(.753*E,1.057,-3.722,[-.19,-E*.681,-E*.056],()=>{o.hull([[-.072,.072,-.139,.146,.32],[-.024,.068,-.129,.119,.26]],v0),t.box(0,0,-.019,.106,.163,.013,l0),o.barrel(0,.036,[[-.017,.049],[.011,.047],[.023,.039]],u,32,!0),t.tube(0,.036,.023,.029,.012,l0,24),o.barrel(0,.036,[[.029,.022],[.032,.021],[.033,.017]],c,24,!0),o.lathe(0,.036,[[.032,.018],[.04,.018],[.043,.015]],fe,6),t.tube(0,.036,.043,.008,.001,l0,6);for(let j=0;j<3;j++){const _=j*2.094+E*.44;r(.035*Math.cos(_),.036+.035*Math.sin(_),.023,.0034)}for(const j of[-1,1])r(.054*j,-.091,-.015,.007);E<0?(o.hose([[0,.033,.033],[-.01,-.013,.063],[-.008,-.193,.083],[0,-.213,.078]],.015,j=>j>=10&&j<34&&j%5<2?l0:d,18,44),o.box(0,-.179,.101,.069,.043,.018,et),m.mark("OPEN",0,-.179,.112,.052,.02)):(o.tube(0,-.041,.016,.024,.06,v0,10),o.box(.012,-.065,.048,.033,.08,.029,fe,[.08,.1,.31]),m.mark("OXY",0,-.1,-.01,.052,.019,x))});const U=[[E*.729,.917,-3.856],[E*.81,1.003,-3.706],[E*.834,1.087,-3.594],[E*.843,1.052,-3.481],[E*.835,.876,-3.332]];t.hose(U,.022,l0,8,27),o.hose(U.map(([j,_,O])=>[j+.025*E,_,O-.018]),.008,E<0?c:10586468);for(let j=0;j<6;j++){let _=j*.108;o.box(.854*E,1.011,-3.697+_,.054,.037,.034,j%4===1?et:v0)}}S.mesh(s,new Xa({map:T}),!1),t.tube(0,.54,$e.z,.11,.122,l0,24,[Math.PI/2,0,0]);for(let E=0;E<5;E++)t.tube(0,.576+E*.011,$e.z,.105-E*.013,.009,v0,19,[Math.PI/2,0,0]);const h=Kn(s,l);t.tube(0,$e.y-.006,$e.z,.031,.078,v0,18,[Math.PI/2,0,0]);const k=Qn(s,h,t,o,l);t.hull([[-4.621,.139,1.101,1.212],[-4.337,.189,1.092,1.205],[-4.094,.174,1.112,1.182]],U0);for(const E of[-1,1]){const U=[[E*.171,1.147,-4.123],[E*.187,1.217,-4.181],[E*.195,1.329,-4.211],[E*.201,1.538,-4.274],[E*.194,1.57,-4.281]];o.hose(U,.008,5658186,10,24);const j=U.map(([_,O,K],Q)=>{const X=[.025,.031,.024,.015,.007][Q],W=[[-X,-.01],[X,-.01],[X,.018],[.58*X,.026],[-.47*X,.024],[-X,.011],[-X,-.01]];return(E===1?W.reverse():W).map(([Y,t0])=>q(_+E*(Y+.01),O,K+t0))});t.surface(j,2368803),o.box(.209*E,1.31,-4.183,.027,.178,.036,4475216,[-.237,0,-.045*E]);for(const _ of[1.256,1.347,1.411,1.531])r(.21*E,_,-4.15-.25*(_-1.25),.0063);t.hose(U.map(([_,O,K])=>[_+E*.01,O,K-.008]),.012,l0,8,16),t.beam([.186*E,1.179,-4.167],[.204*E,1.4,-4.218],.026,U0,.056),o.beam([.133*E,1.186,-4.088],[.183*E,1.286,-4.199],.013,fe,.014,8);for(let _=0;_<3;_++)r(E*(.184+_*.004),1.21+_*.061,-4.142-_*.019,.0051);o.box(.171*E,1.19,-4.135,.066,.041,.049,11909293,[-.08,0,-E*.129]),o.beam([.037*E,1.178,-4.075],[E*.169,1.187,-4.113],.023,12040366,.009);for(let _=0;_<3;_++)r(E*(.058+_*.033),1.181+.002*_,-4.075-.009*_,.0043);r(E*.161,1.193,-4.11,.0081)}n(0,1.195,-4.273,[Math.PI/2,0,0],()=>{o.barrel(0,0,[[-.027,.118],[-.015,.133],[.025,.14]],v0,36),t.tube(0,0,-.016,.115,.017,3425846,32),t.tube(0,0,-.023,.097,.006,5587228,32),o.barrel(0,0,[[-.025,.086],[-.035,.081],[-.036,.078]],10059842,48),t.barrel(0,0,[[-.054,.121],[-.048,.132],[-.018,.132]],f,42),o.barrel(0,0,[[-.022,.094],[-.049,.109],[-.054,.121]],l0,42);for(let E=0;E<5;E++){let U=.103+E*.005;t.barrel(0,0,[[-.024-.005*E,U],[-.026-.005*E,U-.002]],l0,40)}}),ar(s,a.tex,l.probe,l.noise),m.finish(s),t.box(0,1.991,-3.785,.433,.107,.222,U0),o.box(0,1.961,-3.667,.391,.073,.058,v0);for(let E=0;E<8;E++){const U=(E-3.5)*.044;t.box(U,1.966,-3.63,.037,.043,.027,l0),w.box(U,1.952,-3.621,.018,.016,.018,E%3?sr:_o)}t.fair([[-2.356,.722,.437,1.208],[-2.317,.831,.399,1.288],[-2.128,.822,.391,1.272],[-2.014,.701,.443,1.184]],l0,.55,30),t.fair([[-2.681,.278,.596,1.299],[-2.643,.316,.569,1.421],[-2.474,.294,.608,1.415],[-2.374,.232,.698,1.299]],U0,.49,24),t.fair([[-2.824,.108,1.395,1.629],[-2.791,.176,1.332,1.664],[-2.723,.208,1.256,1.692],[-2.655,.211,1.244,1.68],[-2.631,.18,1.277,1.648]],3685173,.518,32,3),t.fair([[-2.692,.216,1.25,1.68],[-2.661,.226,1.238,1.709],[-2.548,.212,1.199,1.704],[-2.494,.186,1.148,1.657]],2434857,.56),t.fair([[-2.481,.293,.919,1.55],[-2.432,.32,.83,1.603],[-2.305,.269,.931,1.579],[-2.267,.228,1.079,1.523]],f,.457);for(let E=-2;E<=2;E++){const U=-2.425+E*.042;o.box(0,1.603,U,.357,.015,.024,E%2?l0:6907479)}for(const E of[-1,1]){const U=(_,O,K)=>[_*E,O,K];o.box(E*.206,1.079,-2.697,.103,.736,.049,6182211,[0,0,-.114*E]),o.box(E*.222,1.186,-2.723,.118,.078,.037,fe),o.hose([U(.184,1.312,-2.748),U(.188,1.576,-2.748),U(.151,1.659,-2.751),U(.076,1.683,-2.751),U(0,1.689,-2.751)],.005,9012336,6,20),t.fair([[-2.761,.022,1.31,1.465,0,.248*E],[-2.682,.051,1.278,1.527,0,.236*E],[-2.573,.061,1.039,1.624,0,.225*E],[-2.423,.022,.882,1.553,0,.259*E]],4606277,.645,16);for(let[_,O]of[[1.406,-2.661],[1.518,-2.584],[1.344,-2.553]])o.tube(.282*E,_,O,.023,.023,l0,12,[0,Math.PI/2,0]),o.tube(.296*E,_,O,.013,.012,11116422,6,[0,Math.PI/2,0]);for(let _=0;_<4;_++){const O=.296+_*.033,K=[U(.159+_*.026,1.52,-2.601),U(O,1.61-.027*_,-2.536),U(O+.059,1.473,-2.404),U(.41+.038*_,1.374,-2.272),U(.43+.048*_,1.281,-2.193),U(.46+.048*_,1.156,-1.847)];o.hose(K,.014,[7827555,4080449,2500392,9725761][_],8,23),o.beam(K[2],U(O+.07,1.446,-2.38),.039,v0,.039,9)}const j=E*.292;t.fair([[-2.292,.154,1.068,1.41,0,j],[-2.17,.161,1.073,1.451,0,j],[-1.987,.148,1.078,1.418,0,j],[-1.84,.129,1.025,1.323,0,j]],3685181,.398,18);for(let _=0;_<9;_++)o.box(j,1.442-_*.004,-2.192+.026*_,.221,.016,.012,_%4===0?v0:l0,[.14,0,0]);for(let _=0;_<5;_++){const O=E*(.339+_*.073);o.tube(O,1.148,-2.371,.032,.075,_===2?fe:U0,12),o.tube(O,1.148,-2.416,.023,.017,_===2?et:v0,9)}o.hose([U(.68,.978,-2.307),U(.691,1.203,-2.274),U(.57,1.264,-2.065),U(.49,1.186,-1.721)],.031,v0,9,16)}const M=[t.mesh(s,l.deck),o.mesh(s,l.trim)],R=M.map(({geometry:E})=>{const U=E.index.array,j=E.attributes.position,_=[],O=[];for(let K=0;K<U.length;K+=3)(Math.max(j.getY(U[K]),j.getY(U[K+1]),j.getY(U[K+2]))>.867?_:O).push(U[K],U[K+1],U[K+2]);return U.set(_),U.set(O,_.length),_.length});w.mesh(s,l.lights,!1);const D=or(a.tex,l);b.mesh(s,D,!1);const P=s.children.filter(E=>!M.includes(E)),L=Jn(s,l),C=new da,F=new $0;function N(E){if(!g.visible)return;F.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse).multiply(s.matrixWorld),C.setFromProjectionMatrix(F,E.coordinateSystem,E.reversedDepth);let U=1/0,j=0;for(const _ of g.userData.slices)C.intersectsBox(_.bounds)&&(U=Math.min(U,_.start),j=_.end);j===0?g.visible=!1:g.geometry.setDrawRange(U,j-U)}let V=-1;function H(E,U,j,_,O=!1){h.rotation.set(g1(U.spin),0,y1(U.spin));const K=E>.43||O;for(let Q=0;Q<M.length;Q++)M[Q].geometry.setDrawRange(0,K?1/0:R[Q]);for(const Q of P)Q.visible=K;K&&g.geometry.setDrawRange(0,1/0),L.animate(U,j,E),K&&k(),K&&j-V>1/30&&(a.update(U,j,_),V=j)}return{home:s,show:H,panel:D,breakers:g,trimParts:M,selectRacks:N,helmet:L.helmet}}function ir(i){return i%3===0?8487815:3751231}function lr(i,l,s){const{place:t}=i,o=6580592,w=11645353;l.tube(79,-57,21,11.14,16.7,o,24,[0,1.571,0]);for(const b of[-1,1])l.beam([61,-57+b*26,-2],[85,-57+b*5,21],2.36,w),l.beam([59,-57+b*26,42],[85,-57+b*5,21],1.71,o);t(85,-57,21,[.034,1.386,.183],()=>M1(i,l,s))}function M1(i,l,s){const{place:t,film:o,cells:w}=i,b=15000280,g=11645353,m=2304048,n=6580592,a=13736786,e=u0(9643);function r(u){const p=u*32.6;l.beam([0,u*7.6,68],[0,p,68],.634,g,.634,8);for(const x of[-1,1])l.beam([x*3.6,u*8,66.7],[.43*x,p,68.3],.36,n),l.beam([x*1.7,u*9,67],[0,u*12.7,68],.27,a);l.tube(0,u*13.5,68,1.31,2.7,n,12,[1.571,0,0]);const d=s?-1.126:u<0?.104:-.036,c=s?0:u<0?-.173:.417;t(0,p,68,[c,d+u*.084,u*.129],()=>{const z=(v,y,A)=>q(y*Math.cos(v),y*Math.sin(v),A);for(let v=0;v<14;v++){const y=v*$/14,A=(v+1)*$/14,T=z(y,16.14,-.076);l.beam([0,0,.123],T.toArray(),.183,v%2?g:m,.239);for(let S=0;S<2;S++){const h=y+(A-y)*S/2+.002,k=h+(A-y)*.5-.004,M=S===0?-.073:.338,R=S===0?.338:-.073;for(let D=0;D<4;D++){const P=1.92+D*3.473,L=P+3.405,C=[z(h,P,M),z(h,L,M),z(k,L,R),z(k,P,R)],F=[[0,P/17.2],[0,L/17.2],[L/78,L/17.2],[P/78,P/17.2]];w.coat(()=>w.face(C,e0(S?10507024:6893833,e(.75,1.21)),F)),w.face(C.reverse(),e0(3421512,e(.575,1.19)),F.reverse())}}l.beam(T.toArray(),z(A,16.14,-.076).toArray(),.125,a)}l.tube(0,0,.18,2.021,.84,m,20),o.tube(0,0,.74,1.71,.375,g,16),l.tube(0,0,1,1.037,.34,n,12)})}l.barrel(0,0,[[-4,8.9],[1,9.64],[1.8,7.52],[5,7.48],[5.57,9.16],[6,9.16],[8,7.36]],n,28,!0);for(let u=0;u<12;u++)t(0,0,0,[0,0,u*$/12],()=>{l.box(0,8.24,3.51,1.76,1.47,4.76,u%3?m:a)});l.tube(0,0,33.8,10.94,43.68,m,32),o.barrel(0,0,[[7,7.62],[9.34,10.4],[12.18,11.55],[12.75,11.73],[13.2,11.3]],g,36,!0);for(let u=0;u<6;u++){const f=12.93+u*7.051;o.coat(()=>{o.barrel(0,0,[[f,11.19],[f+.29,11.959],[f+1.43,12.11],[f+5.35,12.17],[f+6.29,12.01],[f+6.69,11.21]],(p,d)=>e0(p===0||p===4?n:d===12&&u<2?10504752:b,.946+.046*Math.cos(d*.74+u)),48)}),l.barrel(0,0,[[f+.52,12.09],[f+.667,12.09]],n,32)}for(let u=0;u<4;u++)t(0,0,0,[0,0,$*u/4-.47],()=>{l.box(0,12.034,34,1.13,.62,42.5,n);for(const f of[-.43,.43]){l.tube(f,12.49,34,.166,41.9,g,7);for(let p=0;p<6;p++)l.box(f,12.531,16+p*7.05,.48,.33,.561,m)}o.box(0,12.77,38,1.58,.59,4.92,u%2?a:g),l.box(0,13.03,37.25,1.4,.31,.982,m)});o.barrel(0,0,[[54.9,11.56],[55.65,11.78],[58,10.47],[59.8,8.81],[60.11,7.26]],g,36,!0),l.tube(0,0,64.9,7.87,11.7,m,24);for(let u=0;u<12;u++)t(0,0,0,[0,0,u*$/12+.09],()=>{const f=e(63,66.8);o.box(0,8.13,f,3.71,e(1.13,2.86),e(4.9,8.27),u%4?5915438:n,[.045,.038,.078]),l.box(0,9.5,f,2.49,.46,3.1,m,[.045,.038,.078]);for(const p of[-1,1])l.hose([[p*1.84,8.1,58.6],[p*.63,10.1,60.9],[p*1.8,10.66,f],[p*1.72,10.1,68.3],[p*.88,9.3,70.2]],p>0?.23:.165,p<0?g:m,5,8);l.beam([-1.81,9.08,57.8],[1.8,9.71,70.1],.287,g),u%3===0&&(l.box(0,9.64,65,2.43,2.44,4.28,n),l.tube(0,11,65,.831,1.65,m,10,[1.571,0,0]),s?.tube(0,11.92,65,.713,.28,e0(u%2?15161379:13956863,3.36),10,[1.571,0,0])),l.hose([[1.53,9.3,54.4],[.65,11.69,57.5],[1.92,11,61.24],[1.61,10.7,67.45],[.76,8.74,72]],.246,u%3?m:g,5,8)});l.barrel(0,0,[[68.9,7.04],[70.39,9.5],[71.61,9.5],[72,8.31],[72.46,6.21]],n,24,!0),o.tube(0,0,72.82,5.91,.82,a,24),l.tube(0,0,73.29,4.52,.21,m,24);for(let u=0;u<6;u++)t(0,0,0,[0,0,u*$/6],()=>{l.barrel(0,3.5,[[73,1.31],[73.85,.91],[75.124,1.18],[76.1,1.46],[76.08,1.29],[74.1,.72]],n,14)});for(const u of[-1,1])r(u)}const cr=q(423,1576,1681),fr=new T0().setFromEuler(new ia(-.47,-.724,.124,"YXZ"));function dr(i,l){const s=new O0;s.position.copy(cr),s.quaternion.copy(fr),i.add(s);const t=new Z(3.7,3245),o=new Z(6.9,875),w=new Z(2.5),b=new Z(1.92,9299),g=new Z(1.26,838),m=oe(t,o,w,b,g),n=u0(84521),a=14013385,e=10065808,r=7961986,u=3355194,f=11824163,p=1118745,d=[-1,1],c=$*.25;for(const S of d)for(const h of d)t.box(0,S*1.55,h*1.53,126,.19,.17,e);for(let S=0;S<36;S++){const h=(S-17.5)*3.5;for(const M of d){const R=(S%2*2-1)*1.54;t.beam([h-1.75,R,1.53*M],[h+1.75,-R,1.53*M],.122,a),t.beam([h-1.75,1.55*M,R],[h+1.75,1.55*M,-R],.131,r),t.box(h-1.75,0,1.53*M,.17,3.23,.16,a),S%3===0&&t.box(h-1.69,M*1.55,0,.32,.23,3.44,a)}if(S<2||S>33)continue;const k=S%2?1:-1;o.box(h,.24*k,0,3.37,1.24,1.74,u),n()<.69&&(b.box(h-.19,.71*k,1.06,2.94,1.47,.96,n()>.25?a:r),t.box(h-.08,.56*k,1.573,1.04,.88,.17,e),t.box(h+.79,.56*k,1.65,.79,.66,.23,u)),t.hose([[h-1.68,1.63,.97],[h-1.13,2.17,1.4],[h+1.22,1.92,1.55],[h+1.71,1.63,1]],.082,S%6?a:f)}for(const S of d){for(const[h,k]of[42.5,59].entries())m(k*S,0,0,[.737,h?.4:1.468,S*.004],()=>{t.tube(0,0,0,1.54,5.9,u,16,[0,c,0]);for(const M of d){t.tube(0,M*2.45,0,1.18,1.83,a,20,[c,0,0]),t.tube(0,M*3.18,0,.86,.77,f,20,[c,0,0]),t.box(0,M*17.95,0,.162,28.9,.2,r);const R=h?S:-S;t.box(0,M*3.79,R*.56,1.84,.71,.54,u),b.box(-.393,M*3.78,R*.822,.93,.67,.18,e);for(const D of d)t.hose([[D*.29,M*1.74,R*.79],[D*.66,M*2.61,R*1.49],[D*.68,M*3.37,R*1.22],[D*.56,M*3.74,R*.724]],.083,D===S?f:p,6,10),t.box(D*.15,M*18.044,R*.114,.061,28.58,.054,D===S?f:r);for(let D=0;D<28;D++){const P=M*(4.04+D),L=D%2?1:-1;t.beam([.192*L,P,R*.069],[-.192*L,P+M,R*.069],.046,D%5?r:f,.049),D%4===0&&t.box(0,P,R*.106,.481,.102,.082,D%12?e:u)}for(const D of d)t.beam([.223*D,M*4,-.17],[.223*D,M*32.28,-.17],.058,a),t.beam([.223*D,M*4,-.17],[6.89*D,M*32.28,-.17],.018,u);t.box(0,M*32.43,0,13.7,.22,.32,a);for(const D of d){const P=D*3.72;o.box(P,M*3.947,0,6.52,.76,.72,e0(r,n(.78,1.17))),t.box(P+3.12*D,M*18.36,0,.062,28.1,.09,f),t.box(P+3.214*D,M*18.34,0,.048,28.11,.051,e);for(let L=0;L<14;L++){const C=(5.415+L*1.998)*M,F=Math.sin(L*.73)*.074+.023*(L%2);w.box(P,C,F,6.09,1.944,.032,e0(h?3483952:3683140,n(.7,1.19)),[Math.cos(L*.73)*.026,0,0]),t.box(P,C-.97*M,F,6.18,.046,.059,L%7?7555108:f),t.box(P+3.134*D,C-.81*M,F*.5,.244,.17,.116,L%4===0?e:f),t.box(P-3.031*D,C-.76*M,F,.117,.405,.061,L%3===0?r:f)}}}});for(let h=-1;h<=1;h++){const k=S*(22.4+5.14*h);t.tube(k,1.497,.34,.684,4.62,e,12,[0,c,0]);for(const M of d)t.tube(k+M*1.87,1.497,.34,.777,.394,r,12,[0,c,0]),t.hose([[k+1.91*M,.83,.34],[k+1.91*M,1.03,1.31],[k+1.81*M,2.88,1.47],[k+1.89*M,3.52,1.17]],.075,a);m(k,1.53,.37,[3.784+h*.014+S*.046,.21*S+.064*h,.049*S],()=>{t.box(0,-11.45,0,.16,22.73,.12,u);for(let M=0;M<7;M++){const R=-1.978-M*3.113,D=.042*Math.sin(M*1.41+S*.47)+.057*(M%2),P=(M%2?.03:-.037)+.0019*h;g.coat(()=>g.box(0,R,D,4.89,2.995,.077,e0(M%2?16185074:15922422,n(.987,1.024)),[P,0,0]));for(const L of d){t.box(L*2.384,R,D,.076,3.045,.14,a),t.box(L*2.23,R+1.535,D,.21,.13,.179,u),t.box(L*1.62,R+1.524,D,.38,.14,.129,r);for(let C=0;C<3;C++)t.box((.235+C*.934)*L,R,D-.074,.038,2.899,.06,e,[P,0,0])}t.box(0,R-1.4975,D,4.84,.061,.132,u)}})}for(let h=0;h<5;h++)t.tube(S*(33.4+h*.56),0,0,2.29-.39*(h%2),.47,h%2?u:e,18,[0,c,0]);for(let h=0;h<11;h++){const k=h*$/11,M=2.12*Math.sin(k),R=2.12*Math.cos(k);b.box(S*34.54,M,R,1.79,.687,.493,h%4?r:a,[k,0,0]),t.hose([[S*32.63,M*.61,R*.61],[S*33.17,M,R],[S*35.83,M,R],[S*36.39,M*.71,R*.74]],.072,h%4?a:f,5,7)}}function x(S,h,k=!1){const M=S*.5,R=h;o.barrel(0,0,[[-M,h*.67],[-M+.4,h*.86],[-M+1,h],[M-1,h],[M-.41,h*.86],[M,h*.67]],k?e:a,28,!0);const D=Math.max(1,Math.round((S-2)/1.42));Yo(g,R+.047,-M+1,M-1,k?12827313:12304323,D);for(const P of d){for(const[L,C,F,N]of[[.02,.67,.42,u],[.23,.76,.14,e],[.88,1.03,.217,r],[1.2,1.087,.086,a]])t.tube(0,0,(M-L)*P,C*h,F,N,24);t.tube(0,0,(M+.19)*P,.579*h,.221,e,24),t.tube(0,0,(M+.32)*P,.468*h,.086,p,24),t.tube(0,0,(M+.357)*P,.391*h,.11,r,24)}for(let P=0;P<12;P++){const L=P*$/12;m(0,0,0,[0,0,L],()=>{const C=h+.118;t.box(0,C,0,P%4===0?.228:.061,.088,S-1.8,P%3?r:a);for(let F=0;F<3;F++){const N=n(-.65,.65)*(M-1);if(P%2===0){const V=n(.24,.59);o.box(.16,C+.12,N,.47,V,.72,F===0?e:a),t.box(.16,C+.11+V*.51,N,.264,.042,.4,F%2?f:u)}else t.hose([[-.27,C,N-.51],[-.27,C+.17,N-.43],[-.27,C+.17,N+.43],[-.27,C,N+.51]],.036,n()<.07?f:a,5,5)}})}}m(0,-1,4,[-c,0,0],()=>x(13,2.48)),m(0,12.36,4,[-c,0,0],()=>x(12.7,2.13,!0)),m(0,-14,4,[c,0,0],()=>x(11.865,2.15,!0)),m(0,-6.3,8.1,[0,0,0],()=>x(6.64,1.89)),m(-8.4,-6,4,[0,c,0],()=>x(12.4,2.09)),m(7.52,-6,4,[0,c,0],()=>x(10.88,1.99,!0)),m(0,8.1,-2.1,[0,0,0],()=>x(8.85,1.81));for(const S of d){for(let h=0;h<7;h++){const k=S*(2.2+h*1.89);b.box(k,1.99,.16,1.81,n(1.1,1.82),2.11,h===6?f:e),o.box(k-.41,3.08,.6,.688,.54,.862,u),t.beam([k,1.65,1.33],[k+.62,3.16,1.34],.123,a)}m(0,22.26,3.86,[0,0,.1],()=>{t.box(S*7.32,0,0,.12,3.81,.12,e);for(let h=0;h<5;h++)w.box((h*2.13+2.1)*S,0,0,2.071,3.76,.09,3687256)})}for(let S=0;S<27;S++){const h=-18+S*1.38,k=n(1.8,2.39),M=(S%2===0?1:-1)*k,R=n(.47,1.36);b.box(M,h,3.1,n(.71,1.17),R,n(1.18,2.41),S%7===0?f:e),o.box(M,h,1.89,.89,R*.82,.61,S%4===0?u:a),t.hose([[M-.2,h-.8,1.71],[M-.64,h,1.33],[M-.78,h+.96,1.48],[M-.38,h+1.37,1.89]],.045,S%4===0?f:r),S%3===0&&t.tube(M+.31,h,1.54,.372,.66,u,12)}for(const S of[-36,-22,-4,6,18,31]){o.box(S,.81,-2.2,2.32,2.47,1.244,a);for(let h=0;h<5;h++)t.tube(S-.92+h*.45,.82,-2.96,.18,.53,h%3===0?e:u,9);t.tube(S,1.96,-2.43,.45,1.24,u,14,[c,0,0]),t.tube(S,3.74,-2.43,.048,3.57,p,8,[c,0,0])}t.beam([2,2,3],[6,8,6],.39,a,.39,9),t.beam([6,8,6],[4,13,9],.39,a,.39,9);for(const S of[[2,2,3],[6,8,6],[4,13,9]])t.tube(...S,.48,.84,e,16);m(-15.7,-6,4,[0,-c,.17],()=>{o.barrel(0,0,[[-1.7,1.71],[-1.27,1.71],[-.56,.836],[.13,.89],[.55,1.87],[3.6,1.91],[4.73,1.54],[5.06,1.33]],u,24,!0),b.barrel(0,0,[[.38,1.81],[.79,1.936],[1.47,2.01],[2.9,2.09],[3.14,1.97]],a,26);for(let S=0;S<18;S++)m(0,0,0,[0,0,S*$/18],()=>{const h=2.017+n(.012,.058);if(t.tube(0,h,1.91,.047,2.56,S%3?e:f,6),S%2===0&&(b.box(.41,h-.029,1.42,.62,.235,.486,S%3?a:r),t.tube(.385,h+.1,3.62,.147,1.09,e,10)),S===4||S===13){t.tube(0,2.179,1.991,.427,1.549,u,10,[c,0,0]),t.box(0,5.12,1.991,.087,6,.097,e);for(let k=0;k<7;k++)w.box(0,3.23+k*.831,1.95,3.18,.8,.098,3356994)}})});for(const[S,h,k]of[[-22.8,2.83,1.86],[18,3.21,-2.3],[31.8,-2.07,1.27],[-7,-2.91,-1.41]]){t.box(S,h,k,5.19,.24,4.21,r);for(const M of d){t.beam([S-2.35,h,k+1.97*M],[S-.58,0,1.31*M],.174,e),t.beam([S+2.41,h,k+1.97*M],[S+.58,0,1.31*M],.174,a);for(let R=0;R<5;R++){const D=S+R*.98-1.96,P=k+M*.92,L=n(.6,2.67);b.box(D,h+.094+L/2,P,.934,L,1.72,n()<.18?f:a),t.tube(D,h+L+.21,P,.37,.4,r,9,[c,0,0]),t.hose([[D-.24,h+L+.19,P],[D-.23,h+L+.58,P],[D+.187,h+L+.62,P],[D+.2,h+L+.11,P]],.056,a,5,6),R%3===0&&t.box(D,h+L,P+M,.54,.721,.295,u)}}}const z=[[-5,1.1,-1.51],[-7.4,5.1,-4.32],[-1.3,9.47,-4.89],[7,8.75,-2.14],[11,5.47,-.11]];for(let S=1;S<z.length;S++){const h=z[S-1],k=z[S];t.beam(h,k,.37,a,.37,10),t.tube(...k,.63,.71,r,16),t.tube(k[0],k[1],k[2]+.39,.43,.14,f,12),t.tube(k[0],k[1],k[2]-.41,.43,.141,u,12)}t.hose(z.map(([S,h,k])=>[S,h+.164,k+.214]),.071,r,6,28);for(let S=0;S<3;S++)m([11.5,-14,-8][S],[5,3.88,-9][S],3,[S*.216-.17,-.28+S*.39,0],()=>{t.box(0,-1.35,-1.23,.39,3.16,.51,u),o.barrel(0,0,[[-.415,.5],[-.29,.87],[.044,1.362],[.32,1.61]],a,22),b.barrel(0,0,[[.32,1.61],[.202,1.45],[.043,1.156],[-.218,.511],[-.277,.025]],e,22,!0),t.tube(0,0,.433,.041,1.46,a),t.tube(0,0,1.058,.16,.25,u)});m(0,21.82,4,[-c,0,0],()=>{o.barrel(0,0,[[-3.31,1.42],[-2.58,1.88],[-2.06,1.916],[-1.74,1.91],[-1.53,1.34],[.76,1.31],[1.49,1.78],[2.37,1.56],[2.73,.947]],r,28,!0);for(let S=0;S<8;S++){t.tube(0,0,-1.52+S*.301,1.43+.066*(S%2),.127,S%3?e:a,22);const h=$*S/8;m(1.57*Math.cos(h),1.57*Math.sin(h),-.21,[0,0,h],()=>{b.barrel(0,0,[[-.912,.095],[-.82,.268],[-.59,.355],[.69,.351],[.925,.151]],S%3?a:u,9,!0),t.tube(.322,0,0,.058,2.977,S%4?e:f,6)})}}),m(0,29.412,4,[-c,0,.104],()=>{o.barrel(0,0,[[-5.036,.85],[-4.659,.949],[-3.41,.945],[-3.095,1.374],[-2.28,1.73],[1.19,1.754],[1.81,1.19],[2.83,1.146],[3.28,1.529],[5.831,1.51],[6.519,.824]],u,24,!0);for(let S=0;S<12;S++){const h=$*S/12;m(0,0,0,[0,0,h],()=>{const k=S%7===0?f:S%5?a:e;b.box(0,1.74,-.591,.887,.21,3.472,k),t.box(-.386,1.895,-.591,.044,.089,3.57,r),t.hose([[-.31,1.026,-3.66],[-.27,1.943,-2.314],[-.23,1.964,1.11],[-.299,1.257,2.17]],.065,e,5,7),t.tube(0,1.49,4.736,.12,2.68,S%2?r:u,6),S%3===0&&t.tube(0,1.411,6.13,.184,.61,e,10)})}for(const S of d){t.box(S*5.11,0,-2.53,8.62,.13,.126,a);for(let h=0;h<5;h++)w.box(S*(2.5+h*1.57),0,-2.47,1.53,.092,2.617,3622755,[.18,0,0]);t.tube(S*1.157,0,4.43,.199,1.06,e,10,[0,c,0])}t.tube(0,0,6.49,.762,.514,u,20),t.tube(0,0,6.71,.587,.21,p,16)});for(let S=0;S<22;S++){const h=3.31*(S-10.34),k=S%5?e:a;if(Math.abs(h)<4.9||S===3||S===19)continue;const M=-1.76-n(0,.26),R=n(-.53,.22);b.box(h,R,M,3.11,1.83,.489,k);for(let D=0;D<3;D++){const P=h-1.058+D*.989;t.box(P,R,M-.263,.864,1.53,.092,S%4&&D?k:r),(S+D)%4===0&&o.box(P,R-.41,M-.29,.668,.58,.166,u),t.hose([[P-.31,R-.71,M-.25],[P-.296,R+.225,M-.461],[P+.236,R+.272,M-.47],[P+.269,R-1.113,M-.137]],.037,D===1?f:a,5,6)}for(let D=0;D<3;D++){const P=-1.247-.179*D;t.beam([h-1.68,P,-1.755],[h+1.68,P,-1.755],.104,D%2?a:r,.104,6)}S%3===0&&(t.tube(h,-2.11,-1.86,.373,1.34,a,13,[c,0,0]),t.tube(h,-2.87,-1.86,.44,.314,r,13,[c,0,0]),t.tube(h,-3.28,-1.86,.032,1.389,u,6,[c,0,0]))}for(const[S,h,k]of[[6.912,-5.828,1.373],[-11.62,-5.92,1.197],[1.57,1.1,1.46]]){o.barrel(S,h,[[-3.23,.76*k],[-2.98,.98*k],[-1.711,k],[-1.13,.79*k],[1.179,.774*k],[2.16,1.071*k],[3.68,k]],a,22,!0);for(let M=0;M<4;M++)t.tube(S,h,-2.913+M*.415,k+.07,.142,M===2?u:e,22);t.tube(S,h,-3.231,.71*k,.093,r,22),t.tube(S,h,-3.302,.489*k,.084,p,22);for(let M=0;M<6;M++){const R=$*M/6;t.tube(S+Math.sin(R)*k,h+Math.cos(R)*k,.311,.093,4.31,e,8)}}for(const S of d){const h=[9*S,-2.82,-1.81],k=[14*S,-5.52,-3.51],M=[15.01*S,-10.1,-1.88];t.beam(h,k,.33,a,.33,9),t.beam(k,M,.27,a,.27,9);for(const R of[h,k,M])t.tube(...R,.458,.79,r,12),t.tube(R[0],R[1],R[2]-.44,.366,.13,e,12);t.hose([h,[11*S,-4.37,-2.53],[14.21*S,-5.581,-3.49],[14.81*S,-8.29,-2.87],M],.072,f)}for(const S of d){const h=S<0?.74:.39;for(let M=0;M<10;M++){const R=S*(4.4+3.16*M),D=-2.9+.103*Math.cos(M*3.14);if(!(M===7&&S<0)){b.box(R,h,D,3.052,1.364,.57,e0(a,n(.78,1.06)),[0,.02*S,.011]);for(const P of d){const L=h+.64*P;t.box(R,L,D-.304,3.065,.062,.095,M%4?e:r),t.box(R+1.29*P,h,D-.313,.046,1.392,.068,a),t.box(R+.62*P,L+.107*P,D-.313,.46,.19,.133,u)}if(M%3!==1&&t.hose([[R-1.21,h-.6,D-.34],[R-.92,h-.94,D-.71],[R-.49,h-1.2,D-.49],[R+.13,h-1.51,D+.24]],.062,M%2?e:f,6,7),M%4===2){o.box(R,h+.29,D-.434,1.04,.64,.36,r);for(let P=0;P<6;P++)t.box(R-.4+.16*P,h+.29,D-.626,.039,.48,.09,a)}}}const k=S*(S<0?11.71:8.82);m(k,-.19,-3.29,[0,S*.13,-S*.091],()=>{for(const M of d){const R=1.53*M;t.box(0,R,.262,3.78,.136,.24,e),t.beam([M*1.82,-1.52,.31],[M*1.82,1.52,.31],.16,r);const D=-.474;m(M*.86,0,D,[c,0,0],()=>{b.barrel(0,0,[[-1.5,.19],[-1.361,.443],[-1.2,.614],[-.921,.704],[.948,.704],[1.23,.6],[1.403,.37],[1.47,.21]],M<0?a:e,18,!0);for(const P of d)t.tube(0,0,P*.84,.729,.129,r,18),t.tube(0,0,P*1.556,.24,.236,u,12),t.tube(0,0,P*1.711,.162,.132,f,10)}),t.hose([[M*.86,1.7,D],[M*.86,2.08,D-.1],[M*1.34,2.21,D+.08],[M*2.12,1.98,.17],[M*2.73,1.52,.78]],.089,a,7,8)}})}for(const S of d){for(const[h,k]of[13.9,21.4,31.4,48.2].entries())m(k*S,1.34,1.76,[0,0,0],()=>{const M=n(.061,.416),R=h===2?13024942:a;t.box(0,0,-.076,4.51,.22,.46,r);for(const P of d)t.beam([P*1.95,-1.69,-.22],[P*1.95,.58,.33],.129,e),t.tube(P*1.71,-.48,.613,.076,1.97,u,7,[c,0,0]),t.box(P*1.72,-1.28,.586,.34,.29,.348,R);b.box(-.47,-.48,M,1.77,1.39,.63,R,[.033,-.061,.024]),o.box(.99,-.6,.123,1.04,1.23,.719,r);const D=h===3?.38:.463;o.tube(.86,D,.176,.422,1.41,u,16,[0,c,0]);for(let P=0;P<4;P++){const L=.336+.331*P;t.tube(L,D,.176,.454,.068,P===2?f:e,14,[0,c,0]),t.tube(L,-.77,.486,.107,.27,P===0?p:a,8)}for(let P=0;P<2;P++){const L=.194*P;t.hose([[.331+L,-.77,.61],[.236+L,-1.16,.931],[-.59,-1.29-L,1.04],[-1.27,-1.37-L,.839],[-1.611,-1.62,.366],[-2.12,-1.52,-.229]],.067,P?u:a,6,9),t.hose([[.61+L,.68,.23],[.34,.86+L,.37],[-.57,.628+L,.719],[-1.811,.113,.623],[-2.37,-.633-L,.873],[-2.566,-1.29-L,-.28]],.062,P?f:e,6,9)}S===1&&h===0||h===3||m(-.487,.36,M+.21,[.278,-.169,.049],()=>{t.tube(0,0,0,.138,1.862,u,12,[0,c,0]),b.box(0,.572,.117,1.65,1.061,.087,R);for(const P of d)t.box(P*.671,.572,.04,.087,1.061,.083,e);t.tube(.13,1.084,.084,.062,1.813,f,9,[0,c,0])})});for(let h=0;h<3;h++){const k=[];for(let M=0;M<16;M++)k.push([S*(5+M*2.14),-1.61-h*.148-(M%3===0?0:.29+.18*Math.sin(M*.76)),1.637+.125*Math.sin(M*.71+h)]);t.hose(k,.089,h===2?r:h?a:u,6,36);for(let M=0;M<=5;M++)t.box((5+6.42*M)*S,-1.778,1.68,.177,.616,.271,e)}}const v=[[30,-.38,1.62],[32,-7.21,6.11],[36.7,-15.23,10.18],[31,-19.6,15.6],[27.25,-21.64,17.68],[25.55,-23.33,17.89]];for(let S=1;S<v.length;S++){const h=q(...v[S-1]),k=q(...v[S]),M=k.clone().sub(h),R=M.length();M.normalize();const D=new T0().setFromUnitVectors(q(0,0,1),M);m(...h.toArray(),D,()=>{t.tube(0,0,R*.5,.256,R,u,14),b.barrel(0,0,[[.25,.277],[.48,.359],[R-.45,.361],[R-.24,.278]],a,14);for(const P of[.085,.143,.78,.924])t.tube(0,0,P*R,.37,.071,P>.8?p:e,16);for(const P of[-.35,.35])t.hose([[P,0,.32],[P*1.5,.05,.78],[P*1.27,0,R*.5],[P*1.21,.18,R-.85],[P,.19,R-.25]],.054,r,6,9)}),m(...k.toArray(),[.18,S*.371,.11],()=>{b.tube(0,0,0,.649,.931,a,16);for(const P of d)t.tube(0,0,P*.48,.552,.137,r,16),t.tube(0,0,P*.568,.377,.092,u,16),t.tube(0,0,P*.627,.254,.031,f,12),b.box(.47,.07,.21*P,.634,.643,.393,a);t.hose([[.24,.43,.36],[.36,.75,.51],[-.42,.567,.72],[-.64,.18,.36]],.075,p,6,9)})}t.tube(25.52,-23.88,17.88,.571,.84,u,16,[1.571,0,0]),b.tube(25.52,-24.22,17.88,.482,.48,a,16,[1.571,0,0]);const y=q(.068,-.762,.644).normalize(),A=q(1,0,0).projectOnPlane(y).normalize(),T=new T0().setFromRotationMatrix(new $0().makeBasis(A.clone().cross(y),A,y));m(25,-27,16,T,()=>{const S=q(.128,.128,.128);for(const h of[t,b,w])h.m.scale(S);M1({place:m,film:b,cells:w},t)}),on(m,g,t,b,o);for(const[S,h]of[[o,l.hull],[t,l.rail],[w,l.cells],[b,l.foil],[g,l.shields??l.hull]])S.mesh(s,h);return s}const Ct=13947333,Na=16250346,ge=3158068,ye=11119012,Dt=14260298;function Ht(i,l){const s=new Z(14),t=new Z(19.4),o=oe(s,t,i,l);function w(m,n,a,e,r,u=[0,0,0],f=!1,p=1){const d=r*.5,c=p>1?32:p?16:10;o(m,n,a,u,()=>{s.barrel(0,0,[[-d,.47*e],[-d+.19*e,.797*e],[-d+.62*e,e],[d-.64*e,e],[d-.21*e,.806*e],[d,.46*e]],(x,z)=>x===2?f?Dt:Na:z%3?ye:Ct,c,!0);for(const x of[-1,1]){const z=x*(d-.56*e);i.barrel(0,0,[[z-.069*e,e*1.012],[z+.069*e,1.012*e]],ge,c),i.tube(0,0,x*d,e*.472,e*.224,ye,c),i.tube(0,0,x*(d+.13*e),e*.379,.109*e,ge,c)}if(p===2){const x=Math.sin(m*4.17+n*13.27+a*3.1),z=.196*x*d,v=(A,T,S)=>i.barrel(0,0,[[A-T,e*1.002],[A-T*.71,e*1.019],[A+T*.73,e*1.019],[A+T,e*1.002]],S,32);v(z,.022*e,ye),v(z-.042*e,.009*e,ge);const y=f?12158802:12500408;for(const[A,T]of[-1,1].entries()){const S=T*(d-e*.96);v(S,.04*e,ge),v(S+T*.063*e,.019*e,y),i.tube(0,0,(d+.193*e)*T,.238*e,.025*e,Dt,16),i.tube(0,0,(d+.224*e)*T,.149*e,.051*e,ge,16)}for(let A=0;A<3;A++){const T=x*.23+A*$/3-.19;o(0,0,0,[0,0,T],()=>{i.box(-e*.134,e*1.059,0,e*.028,e*.041,2*d-e*1.76,Ct);for(const h of[-1,1]){const k=h*.061*e,M=d-.87*e;i.hose([[k,1.048*e,-M],[k,e*1.044,z],[k,e*1.053,M],[k+h*.058*e,1.007*e,d-.331*e],[k*2.51,.681*e,d-.047*e],[k*2.73,.355*e,d+.245*e],[k*1.35,.172*e,d+.213*e]],e*(h<0?.029:.019),h<0?ye:Dt,6,11),i.box(0,e*1.037,h*M,e*.373,.116*e,.135*e,ye),i.box(.034*e,e*1.101,h*M,e*.179,.06*e,.078*e,ge)}if(A===2==x<.4)return;const S=z-.39*e;i.box(.16*e,e*1.039,S,e*.363,e*.239,e*.46,ge),s.box(.181*e,e*1.173,S,e*.342,e*.157,e*.391,y,[.06,.025,.073]);for(let h=0;h<3;h++)i.tube(.106*e+h*.079*e,1.253*e,S,.028*e,.046*e,h===0?Dt:ge,8,[Math.PI*.5,0,0])})}}if(p)for(let x=0;x<4;x++){const z=(x+.41)*$/4;o(0,0,0,[0,0,z],()=>{i.box(0,.989*e,0,e*.061,e*.106,r-e*1.12,x===1?Dt:ye),i.box(.159*e,1.036*e,0,.067*e,.043*e,r-e*1.206,Ct);for(const v of[-1,1])i.box(.132*e,1.006*e,v*d*.59,.226*e,.111*e,.077*e,ge);x===1&&(i.box(0,e,0,e*.454,e*.22,e*.704,ye),i.box(0,e*1.124,0,e*.337,e*.047,e*.51,ge),l.box(0,e*1.171,-.1*e,.207*e,e*.043,.069*e,e0(16767417,1.63)))})}})}function b(m,n,a,e,r,u,f=!1){o(m,n,a,e,()=>{const p=r*.431;i.tube(0,0,0,.019*r,u*1.09,Ct,8,[Math.PI/2,0,0]);const d=f?5:8;for(const x of[-1,1]){const z=x*r*.268;for(let v=0;v<d;v++){const y=u*((v+.5)/d-.5);(f?i:t).box(z,y,0,p,u/d-.005*u,r*.008,f?v===2?ye:Na:v%3?8469787:6634015),i.box(z,y-u/d*.5,0,p+.114*r,.009*r,.015*r,ye)}for(const v of[-1,1])i.box(z+v*p*.5,0,0,r*.009,u,r*.017,Ct)}const c=-.56*u;i.tube(0,c,0,r*.049,r*.16,ye,8,[Math.PI/2,0,0])})}function g(m,n){s.mesh(m,n.foil||n.rail),t.mesh(m,n.cells||n.hull)}return{vessel:w,array:b,finish:g,place:o,film:s,cells:t}}const y0=10263700,n0=6843761,no=1514274,S0=4343372,ue=2567734,He=12762800,Fe=10763802,oa=e0(8247807,4),pe=e0(16773589,4.6),it=e0(16744487,5),Ut=e0(16722437,7.5);function ur(i,l,{position:s,rotation:t,scale:o=1,seed:w=92,detail:b=1}){const g=new O0;g.position.set(...s),g.rotation.set(...t,"YXZ"),g.scale.setScalar(o),i.add(g);const m=new Z(66),n=new Z(42),a=new Z,e=new Z,r=Ht(n,a),u=u0(w),f=oe(m,n,a),p=()=>e0(y0,u(.57,1.24)),d=()=>e0(n0,u(.35,1.3)),c=(v,y,A,T,S,h,k)=>m.fair([[A-h/2,T/2,y,y+S,.16,v],[A+h/2,T/2,y,y+S,.16,v]],k);function x(v,y,A,T,S){n.box(v,y+T*.14*S,A,6,T*.28,6,n0),n.box(v,y+T*.6*S,A,1.55,T*.797,1.6,y0);for(let h=2;h<5;h++)n.box(v,y+S*h*T*.134,A,u(3,8),1.33,u(3,9),S0);a.box(v,y+S*T,A,2.25,2.17,2.22,Ut)}m.fair([[-1640,16,-16,14],[-1603,57,-30,22],[-1370,88,-36,34],[-981,107,-43,48],[-630,134,-55,59],[-358,153,-68,63],[-76,159,-68,63],[-12,120,-54,50]],ue),m.fair([[-1636,31,-8,22],[-1590,62,-6,36],[-1273,91,-6,49],[-780,128,-6,73],[-394,162,-6,82],[-114,169,-6,74],[-59,127,-14,69]],(v,y)=>y===0||y===4?S0:y0),m.fair([[-1580,34,-34,-18],[-1262,79,-52,-16],[-817,124,-76,-16],[-397,149,-92,-16],[-103,156,-85,-16],[-38,114,-56,-19]],n0),m.fair([[-1344,22,-49,-34],[-704,68,-105,-49],[-402,87,-114,-41],[-264,76,-92,-50]],(v,y)=>y===6?S0:n0);const z=[[-1600,63,33],[-1438,81,41],[-1270,96,51],[-1115,108,55],[-985,119,64],[-841,129,70],[-677,142,80],[-515,155,86],[-375,169,90],[-238,174,84],[-104,172,82]];for(let v=1;v<z.length;v++){const[y,A,T]=z[v-1],[S,h,k]=z[v],M=S-y,R=(y+S)/2,D=(A+h)/2,P=(T+k)/2;m.fair([[y+3,A,-2,T,.25],[S-5,h,-2,k,.25]],(L,C)=>C===0||C===4?n0:v%3?y0:He,.431,20,1),m.fair([[y+9,A*.96,-T,-22,.33],[S-7,h*.96,-k,-22,.33]],(L,C)=>C===6?n0:v%3?y0:n0,.514,20,1);for(const L of[-1,1]){f(L*D,0,R,[0,L*Math.atan((h-A)/M),0],()=>{const C=v===8||v===3;for(let F=0;F<4;F++){let N=(F-1.5)*M*.25;if(n.box(3*L,P*.414,N,7,P*.51,M*.25-1.8,C&&F<2?Fe:p()),n.box(-.008*D*L,-P*.56-4,N,8,P*.31,M*.25-2.2,p()),n.box(6*L,8,N,6,10,M*.25-3,d()),n.box(7*L,17,N,3.3,4.5,M*.25-2,ue),F%2===0&&(n.box(8*L,19,N,4,3.4,M*.19,S0),n.box(7*L,P*.41,N,8,10,9,n0)),b)for(let V=0;V<9;V++){let H=N+u(-1,1)*M*.118;n.box(L*u(-5,1),u(-18,-6),H,u(5,17),u(2,9),u(2,12),d()),u()<.53&&a.box(L*9,u(-18,-7),H,1.2,1.2,u(1.3,4.8),u()>.5?pe:it)}for(let V=0;V<6;V++)u()>.19&&a.box(L*8.6,16.51,N+(V-2.5)*3.8,.66,1.28,u(.9,2.61),u()>.23?pe:oa);F%2&&a.box(L*8.2,-25,N,1.43,1.38,16,oa)}for(const F of[-1,1])n.box(-2*L,F*P*.47-4,y-R+4,23,P*.65,7,S0),n.box(7*L,F*P*.47-4,y-R+4,6,P*.57,3,y0);if(v%2===1){n.box(6*L,-11,0,19,19,68,S0),n.box(15.7*L,-11,0,2,14.8,61,no),a.box(17*L,-4.1,0,1.67,1.23,61,pe),a.box(17*L,-17.6,0,1.67,.97,61,it);for(let F=-3;F<=3;F++)a.box(L*17,-14,F*7,.72,.79,1.23,pe);for(const F of[-1,1])n.box(16*L,-11,F*31,3,14,2.54,n0)}a.box(L*8,5.2,M*.405,2.43,2.25,3.4,Ut)});for(let C=0;C<(b?21:6);C++){let F=u(.07,.7)*D*L,N=R+u(-.47,.47)*M;n.box(F,P+u(-1,4),N,u(5,24),u(4,12),u(9,47),p()),n.box(F,-P-u(-2,4),N,u(4,18),u(3,16),u(13,58),d())}for(const C of[-1,1])for(let F=0;F<3;F++)n.box(L*(D*.49+F*6),C*(P+9),R,4,4,M-7,F%2?n0:S0);v%3===0&&x(L*D*.64,-P+1,R,u(24,58),-1)}}m.fair([[-1186,27,28,68],[-829,54,53,109],[-502,104,43,131],[-304,107,68,134],[-171,74,49,85]],n0);for(let v=0;v<5;v++){const y=183-22*v,A=333-44*v,T=104+v*15;c(-15,T,-421,y,18,A,v%2?n0:y0);for(const S of[-1,1]){n.box(S*(y/2+1)-15,T+6,-421,4,6,A-16,no);for(let h=0;h<31;h++)u()<.85&&a.box(S*(y/2+3.15)-15,T+7,-421+(h-15)*((A-24)/31),.84,1.62,u(2,5),pe);for(let h=0;h<8;h++)n.box(S*y*.44-15,T+14,-421+u(-.42,.42)*A,19,u(5,19),u(12,45),d())}}c(-18,174,-414,106,19,81,n0),c(-18,192,-414,128,7,92,He),a.box(-18,190,-372,109,2.56,1.1,pe);for(let v=0;v<16;v++)x(u(-67,30),196,u(-444,-381),u(12,65),1);for(let v=0;v<13;v++)x(u(-31,31),94,-615-v*34,u(23,55),1);for(let v=0;v<12;v++){const y=-701-v*54;n.box(0,59,y,18,53,38,v===5?Fe:n0)}m.fair([[-214,159,-81,72],[-123,164,-94,81],[-37,150,-82,79],[-16,125,-66,62]],S0,.537,24,2),m.fair([[-87,49,17,72],[-37,59,8,79],[-15,42,21,73]],n0,.606,20,2),n.box(0,58,-13.6,79,24,3,n0);for(const v of[-1,1])for(let y=0;y<3;y++)n.hose([[v*(17+y*6),67,-114],[v*(31+y*6),82,-75],[v*(42+y*5),73,-27],[v*(62+y*5),51,-13],[v*(61+y*4),26,-24]],1.92,y===1?He:ue,7,10),n.box(v*(39+y*3),37,-14,4.1,9,4,y0);for(let v=0;v<13;v++){let y=v*5-30;n.box(y,-57,-12,3.4,17,10,ue),v%3!==0&&a.box(y,-51,-6.8,1.52,1.48,1.6,pe)}for(const v of[-1,1]){for(let y=0;y<31;y++){let A=v*u(5,146);n.box(A,u(-81,-70),-26,u(3,11),u(2,16),u(6,38),d()),y%3===0&&a.box(A,-74,-4,2.63,1.12,1.33,it)}for(let y=0;y<7;y++){let A=v*(116+6*y);n.beam([A,-76,-104],[A,-23,-25],3.13,y%3===0?He:n0,5,7),n.box(A,-7,-21,3.6,36,7.21,y%4?ue:_a(y))}}for(const v of[-1,1]){for(let A=0;A<3;A++){const T=v*(A<2?91:30),S=A===0?37:A===1?-41:-4,h=A===0?37:A===1?32:25;f(T,S,A===2?-11:A===1?9:0,[0,0,0],()=>{n.barrel(0,0,[[-127,h*1.3],[-47,h*1.28],[-28,h*1.18],[-19,h*.99],[6,h],[12,h*.85],[13,h*.704],[-4,h*.597]],(k,M)=>k===1||k===4?y0:M%4?S0:_a(M),24,!1),lo(e,T,S,A===2?1:A===1?21:12,h*.718,A===2?13:19,!1,A===1?.52:A===0?.76:.31);for(let k=0;k<4;k++){let M=-23+6.2*k;n.barrel(0,0,[[M,h*1.03],[M+1,h*1.064],[M+2.4,h*1.067]],k===0?y0:k===1?ue:n0,22)}n.barrel(0,0,[[11,h*.709],[14,h*.787],[12,h*.842]],(k,M)=>M%3?S0:n0,48,!1),n.barrel(0,0,[[11,h*.711],[14.2,h*.736],[15.1,h*.802]],ue,48),n.barrel(0,0,[[5,h*.699],[8.89,h*.713],[9.84,h*.729]],y0,48);for(let k=0;k<12;k++){const M=$*(k+.44)/12;f(0,0,0,[0,0,M],()=>{if(n.box(.827*h,0,11.6,3.7,.178*h,5.27,k%3?S0:n0,[0,-.217,0]),n.box(.821*h,0,14.11,1.93,.121*h,1.32,k%5?n0:y0),A===2)return;const R=h*1.12;n.box(R,0,-19.88,5.86,7.11,6.87,S0),n.tube(R,0,-8.31,1.19,19.77,y0,8),k%2===0&&n.hose([[h*.98,0,4],[h*1.148,0,-7],[R+3.7,.2,-22],[R+7.4,1.1,-42],[R+4.7,6.76,-57]],1.39,k%3?n0:Fe,6,8)})}for(let k=0;k<24;k++){const M=k*$/24;n.box(Math.cos(M)*h,Math.sin(M)*h,-5,3.54,4.1,21,k%3===0?y0:n0,[0,0,M]),k%2===0&&n.beam([Math.cos(M)*h,Math.sin(M)*h,3],[Math.cos(M)*h*.795,Math.sin(M)*h*.795,13],2.3,S0,2.61,6)}})}const y=152*v;for(const A of[-1,1]){const T=A===1?46:-48;m.fair([[-718,8,T*.52-7,T*.52+10,0,y*.84],[-525,24,T-19,T+18,0,y*.97],[-418,36,T-32,T+27,0,y],[-238,43,T-36,T+39,0,y*1.036],[-165,45,T-31,T+34,0,y],[-74,34,T-29,T+25,0,y*.963],[-30,23,T-18,T+17,0,y*.934]],(h,k)=>h===3&&k===2?Fe:k===0||k===4?n0:h===5?S0:y0,.798,20,2);for(let h=0;h<8;h++){const k=-481+h*52.2,M=35+11*Math.sin(.14+.445*h),R=(152+4*Math.sin(h*.46))*v;n.barrel(R,T,[[k,M*.95,M*.763],[k+4,M*1.016,M*.851],[k+8,M*1.016,M*.851],[k+10,M*.941,M*.755]],h===4?Fe:h%3?S0:He,16),n.box(v*(M+149),T+A*3,k+4,7,18,7,h%2?ue:n0),h%2&&a.box(v*(M+153),T+A*3,k+4,1.8,1.7,3.17,pe)}for(let h=0;h<3;h++){const k=A*(h*3+9);n.hose([[v*137,T,-567],[v*186,T+k,-416],[v*198,T+k,-254],[v*188,T+k,-112],[v*152,T+k,-45]],1.37,h===2?Fe:y0,6,13)}n.barrel(142*v,T,[[-75,19],[-32,20],[-19,18],[-9,16],[-7,13]],S0,18,!0),n.tube(142*v,T,-6,12.3,3,no,18),n.barrel(142*v,T,[[-5.1,8.34],[-1.4,9.22],[-.78,8.78],[-.86,6.51],[-4.3,6.3]],n0,24),a.tube(142*v,T,-3.64,5.64,1.29,e0(16762524,2.04),24);for(let h=-2;h<=2;h++)n.box(142*v,T+h*2.127,-1.17,13,.781,1.79,S0,[.434,0,0]);const S=[[158,-499],[183,-408],[193,-310],[199,-236],[190,-165],[176,-98],[162,-47]];for(let h=1;h<S.length;h++){const[k,M]=S[h],[R,D]=S[h-1],P=T+A*23.7;for(let L=0;L<2;L++)n.beam([(R+L*2.37)*v,P+L*A*2.9,D],[(k+L*2.37)*v,P+L*A*2.9,M],L?.89:1.48,L?He:n0);n.beam([(k-13)*v,P-3*A,M],[(k+4)*v,P+3*A,M],3.76,n0),n.box((k+2.9)*v,P,M,4.97,8.37,6.84,h%2?ue:n0);for(let L=0;L<3;L++)n.box((k+5.7)*v,P-2.14+2.14*L,M,1.3,.78,5.9,y0)}}for(let A=0;A<9;A++){const T=-497+A*46;n.box(161*v,0,T,38,17,41,ue),n.beam([174*v,-36,T-16],[202*v,28,T+11],6,n0,7),n.beam([181*v,31,T-18],[202*v,-26,T+12],3,y0,4),A%2===0&&a.box(181*v,0,T,3,1.87,23,it);for(let S=0;S<4;S++)n.box(183*v,-6+S*3,T-13,4,1.3,7,n0)}r.vessel(184*v,0,-217,10.33,246,[0,0,0],!0,2),r.vessel(169*v,0,-67,13.29,98,[0,0,0],!1,2);for(let A=0;A<5;A++){const T=-1186+A*152,S=v*(106+A*10.7);r.vessel(S,33+A*5,T,10+A*1.27,114,[0,v*.105,0],A===2,A%2),r.vessel(S-v*14,-48-A*6,T+18,10,121,[0,v*.1,0],!1,0)}}if(b){const v=Ce(512,192,(y,A,T)=>{y.font="bold 153px Helvetica Neue, Arial",y.fillStyle="white",y.fillText("A  61",4,151);for(let S=0;S<3;S++)y.fillRect(A-112+S*24,44,14,108);y.clearRect(0,94,512,4)});Oa(g,l,[0,58,-11.96],[73,0,0],[0,26,0],v,He)}return e.mesh(g,l.arc||l.lights,!1),r.finish(g,l),m.mesh(g,l.hull),n.mesh(g,l.rail),a.mesh(g,l.lights,!1),g}function _a(i){return i%3===0?2435376:5789528}function hr(i,l,s,t,o=1,w=65){const b=new O0;i.add(b),b.position.set(...s),b.rotation.set(...t,"YXZ"),b.scale.setScalar(o);const g=new Z(76),m=new Z(48),n=new Z,a=new Z,e=u0(w),r=Ht(m,n),u=oe(g,m,n,r.film,r.cells),f=()=>e0(n0,e(.46,1.32));g.fair([[-487,37,-24,11],[-342,53,-55,51],[-122,72,-66,57],[222,106,-81,75],[477,89,-54,49],[535,62,-34,27]],S0),g.fair([[-341,37,-55,-33],[-92,43,-81,-41],[56,52,-111,-49],[169,58,-121,-68],[319,79,-70,-45]],n0),g.fair([[-521,20,3,36],[-131,55,24,63],[140,73,45,93],[334,65,36,88],[471,52,39,55]],y0);for(const p of[-1,1]){g.fair([[-737,11,-6,7,.23,24*p],[-675,23,-19,22,.3,34*p],[-448,33,-43,41,.47,39*p],[-287,43,-47,51,.39,56*p],[-182,36,-23,16,.2,58*p]],(c,x)=>x%2?y0:n0);for(let c=0;c<7;c++){let x=-666+c*45,z=p*(57+c*4);m.box(z,0,x,6,16,42,S0);for(let v=0;v<14;v++)e()<.56&&n.box(z+p*4,e(-5,4),x+3*v-20,1.8,1.8,e(1,3),e()<.6?it:pe);m.box(z-p*3,14,x,7,8,43,c===3?Fe:n0)}m.tube(p*28,-1,-750,1.42,137,y0,8),m.tube(p*41,-4,-711,3.16,96,ue,8);const d=[[-378,69,32],[-281,91,43],[-232,98,55],[-79,113,67],[94,146,77],[164,161,82],[304,165,87],[379,141,72],[458,113,51]];for(let c=1;c<d.length;c++){const[x,z,v]=d[c-1],[y,A,T]=d[c],S=(x+y)/2,h=(z+A)/2,k=(v+T)/2,M=y-x;for(const R of[-1,1])g.fair([[x+2,z*.323,R<0?-v:8,R<0?-8:v,.27,z*.677*p],[y-2,A*.323,R<0?-T:10,R<0?-8:T,.28,A*.677*p]],(D,P)=>P===0||P===4?S0:c===2?Fe:P%2?y0:n0,.708,16,1);u(p*h,0,S,[0,p*Math.atan((A-z)/M),0],()=>{m.box(-6*p,0,0,15,22,M+5,no),m.box(1*p,-9,0,4,4,M,n0);for(let R=0;R<Math.floor(M/3);R++)e()<.65&&n.box(2*p,e(-4,5),R*3-M/2,1.6,1.94,e(1.2,3.1),e()<.35?it:pe);for(let R=0;R<13;R++){let D=e(-39,-12)*p,P=e(.84,1.06)*k,L=e(-.46,.46)*M;m.box(D,P,L,e(4,14),e(6,19),e(6,32),f()),m.box(D,-P,L,e(4,16),e(2,13),e(6,32),f())}for(let R=0;R<4;R++){let D=(R-1.5)*M*.25;m.box(2*p,k*.39,D,9,e(9,25),M*.237,f()),m.box(2*p,-k*.42,D,8,e(7,15),M*.228,f()),e()<.42&&n.box(6.6*p,.38*k,D,1.4,2,M*.19,oa)}c%2&&n.box(5*p,-22,0,4.5,3.1,4.1,Ut)})}u(p*117,-4,348,[0,0,0],()=>{g.fair([[-253,18,-10,24],[-164,44,-35,48],[-87,52,-51,61],[102,53,-44,47],[168,36,-41,32]],(c,x)=>c===1?y0:x%2?n0:S0);for(let c=0;c<6;c++){const x=-102+c*41,z=3+Math.sin(c*.48)*3;m.barrel(0,z,[[x-19,49,45],[x-14,56,51],[x+13,56,51],[x+17,49,45]],c===2?Fe:c%4?y0:He,18)}m.barrel(0,0,[[130,44],[179,43],[196,51],[226,48],[231,38],[226,33],[182,31]],S0,24),lo(a,p*117,-4,578,36,36,!1,.82),r.vessel(p*44,30,-10,13,213,[0,0,0],!1),r.vessel(p*44,-23,-31,15,177,[0,0,0],!0);for(let c=0;c<14;c++)m.tube(39*Math.cos(c*.449),39*Math.sin(c*.449),151,6.2,96,f(),8)});for(let c=0;c<21;c++){const x=p*e(7,68),z=e(-323,397),v=e(56,88);m.box(x,v,z,e(4,19),e(7,26),e(10,54),f()),m.box(x,-v,z,e(2,15),e(6,17),e(7,38),f())}for(const c of[103,205,290,370,403,-120]){const x=e(49,97);m.box(36*p,-82-x*.48,c,2.8,x,3.2,S0),n.box(36*p,-82-x,c,2.8,2.9,3.1,Ut)}g.tube(p*35,3,493,37,98,S0,12),lo(a,p*35,3,565,31,20,!1,.4)}for(let p=0;p<7;p++){const d=169+p*11,c=359-p*46,x=96+p*12,z=72-p*7.5;g.fair([[d-c*.63,z*.37,x-11,x+2],[d-c*.4,z,x-12,x+8],[d+c*.41,z,x-11,x+8],[d+c*.52,z*.45,x-10,x+3]],p%2?S0:y0,.512,12,1);for(const v of[-1,1])for(let y=0;y<c/6;y++)e()<.52&&n.box(v*(73-p*7.5),97+p*12,d-c/2+y*6,1.31,1.84,e(1.8,4),p%3===0?it:pe)}g.box(0,182,234,108,14,70,n0),g.box(0,195,236,120,11,63,y0);for(let p=0;p<23;p++){let d=e(-36,36),c=e(15,91),x=e(214,267);m.box(d,199+c*.5,x,e(1.1,4.79),c,e(1,6),n0),p%5===0&&n.box(d,199+c,x,3,3,3,Ut)}for(const p of[-1,1]){g.fair([[-564,7,-34,-24,0,p*21],[-295,18,-72,-31,0,p*69],[-83,26,-97,-50,0,p*85],[91,19,-110,-46,0,p*96],[254,11,-82,-61,0,p*102]],y0,.74,16);for(let d=0;d<5;d++){const c=-198+83*d;r.vessel(p*(72+d*7),52+d*10,c,10.41,77,[0,p*.061,0],d===1,0),m.beam([p*67,69,c],[p*(87+d*8),70+d*9,c],6.3,n0)}m.hose([[p*81,-75,76],[p*131,-104,204],[p*154,-78,328],[p*141,-53,386]],4.17,n0,7,16)}return a.mesh(b,l.arc||l.lights,!1),r.finish(b,l),g.mesh(b,l.hull),m.mesh(b,l.rail),n.mesh(b,l.lights,!1),b}function pr(i){const l=new O0,s=new Z(69),t=new Z,o=u0(3491),w=2303275,b=4343627,g=8882310,m=12368041,n=9913643,a=e0(16723205,2.8),e=e0(10608895,4.7),r=e0(16761972,4),u=Ht(s,t);for(const f of[-1,1]){s.box(f*112,0,0,57,133,2231,b);for(const p of[-1,1])s.box(f*156,p*58,0,13,13,2241,g),s.box(f*77,p*58,0,13,13,2241,g);for(let p=0;p<23;p++){const d=p*96-1056;s.box(f*116,0,d,113,159,35,p%3===0?n:b),s.box(f*160,0,d,33,61,65,w),t.box(f*177,0,d,3.4,5,46,p%5?e:r),s.beam([f*157,-58,d],[f*157,58,d+79],9,b,12);for(let c=0;c<8;c++)s.box(o(59,166)*f,80,o(-41,42)+d,o(5,22),o(6,49),o(22,46),p%4?g:b);if(p%3===0){const c=176+59*Math.sin(p*1.4+f),x=-68-c*.5,z=[0,9,18].includes(p)?2:p===6||p===15?1:3;s.beam([f*128,-39,d],[f*143,-57-c,d],11,b,18),s.beam([f*121,-63,d-71],[f*144,x-31,d],8,g);for(let v=0;v<z;v++){const y=f*(122+v*43),A=c-21*v;u.vessel(y,x+8*v,d,21.5,A,[Math.PI*.5,0,0],p%4===0&&v===0,0),s.tube(y,x+8*v-A/2-4,d,9,9,g,10,[Math.PI*.5,0,0]),v===0&&t.box(y,x-A/2-9,d,4.1,2.7,3.6,a),s.box(y,x+39,d,45,9,42,b),s.box(y,x-34,d,45,5.5,43,p===0?n:g)}if(p===0||p===9||p===18){const v=p===9?-1:1;u.array(f*146,-c-267,d+51*v,[.15,f*.471,3.22],187,309,p===9),s.beam([f*142,-c-27,d],[f*146,-c-108,d+51*v],10,m)}}(p===3||p===15||p===21)&&(u.vessel(197*f,47,d,29,212,[0,0,0],!1,1),s.beam([161*f,22,d],[202*f,48,d],12,g),s.hose([[165*f,51,d+46],[219*f,98,d+29],[236*f,61,d-46],[182*f,19,d-135]],4.61,b,6,11))}for(let p=0;p<4;p++){const d=-876+p*579;s.box(f*104,249,d,66,463,85,b),u.vessel(104*f,328,d-69,37,266,[1.571,0,0],p===1,0),u.vessel(f*151,150,d+43,23.4,174,[1.57,0,0],!1,0);for(const c of[-1,1]){const x=p%2===0?1:-1;(f===x||c>0)&&u.array(f*(321+c*89),344,d+49,[.87,.245*f,.175*f],142,185,p%2===0),s.beam([f*105,399,d],[f*218,266,d+c*17],8,b,11)}for(let c=0;c<11;c++)s.box(f*96,99+34*c,d,91,22,103,c%3?g:b),t.box(f*143,106+34*c,d,3,3,67,c%3?r:a);for(let c=0;c<8;c++){const x=o(34,177),z=f*o(83,142),v=d+o(-32,32);s.box(z,470+x/2,v,o(2,8),x,4,b),c%3===0&&t.box(z,470+x,v,4,4,4,a)}s.beam([f*139,88,d],[f*414,281,d],33,b),s.box(f*312,264,d,342,26,69,g);for(let c=0;c<5;c++){const x=f*(174+c*69);s.box(x,254,d,58,48,63,c%3?b:n),c%3&&t.box(x,226,d,25,3,18,c%2?r:e);for(const z of[-1,1])s.beam([f*129,436,d+z*21],[x,277,d+z*23],3,g)}}}s.box(0,0,0,179,89,2204,w);for(let f=0;f<4;f++){let p=f*554-864;s.box(0,212,p,89,77,245,b);for(let d=0;d<14;d++){const c=d*$/14;s.tube(Math.sin(c)*62,219+Math.cos(c)*62,p,14,312,e0(m,o(.3,1)),8)}}return u.finish(l,i),s.mesh(l,i.hull),t.mesh(l,i.lights,!1),l}function mr(i,l,s,t){const o=pr(l);function w(b,g,m,n=1){const a=b.clone();return a.position.set(...g),a.rotation.set(...m,"YXZ"),a.scale.setScalar(n),i.add(a),a}w(o,[5960,1574,-5340],[.156,-.267,-.39]),w(s,[5677,1817,-5437],[.156,-.267,-.39],.62),w(s,[574,2509,-6961],[-.082,-1.45,-.14],.89),w(o,[788,683,1900],[-.034,.906,.242],.84),w(t,[-366,814,2553],[-.055,-2.285,.219],.73),w(s,[-2552,-572,269],[.045,.47,-.224],.93),w(o,[-2301,-1160,-974],[-.031,.219,-.42],.74)}const ke=1579809,k0=3158841,d0=7369589,D0=10328977,Ke=13222830,f0=5001559,te=12876578,Ue=9978408,ze=e0(16724228,6),Ae=e0(16766617,5),jt=e0(9887487,6),lt=e0(16743195,4);function vr(i,l){const s=new O0;s.position.set(-1024,69,-1256),s.rotation.set(.08,-.12,-.13,"YXZ"),i.add(s);const t=new Z(51),o=new Z(28),w=new Z,b=oe(t,o,w),g=u0(443),m=u0(217);for(const n of[-223,302]){t.box(0,n,-74,158,92,2466,k0);for(let a=0;a<39;a++){const e=1023-a*60;t.box(64,n,e,67,105,56,a%5?d0:Ue);for(let r=0;r<3;r++)o.box(93,n-32+r*26,e,23,9,47,f0);w.box(106,n,e,2.85,3.3,39,a%4?Ae:ze)}}for(let n=0;n<6;n++){const a=804-n*381;b(0,0,a,[0,0,0],()=>{t.box(0,76,0,114,881,173,f0);for(let e=0;e<42;e++){const r=m(-241,465);o.box(m(41,62),r,m(-64,67),m(5,31),m(13,68),m(6,64),e0(f0,m(.46,1.37)))}for(let e=0;e<6;e++)o.box(62,44,63-e*24,9,746,9,e%4?d0:te),o.box(-32+e*13,44,87,8,708,10,f0);for(let e=0;e<11;e++){const r=61*e-261;o.box(30,r,0,94,22,190,k0),o.box(15,r,94,57,9,9,d0);for(let u=0;u<7;u++)w.box(u*7-2,r,99,3,1.36,2,u%3?Ae:jt);w.box(77,r,0,3.5,2.76,61,e%4?Ae:lt)}for(const e of[-1,1]){const r=e===-1?-278:498,u=g(409,631);for(const f of[-1,1]){const p=u+(f<0?-18:0);o.box(p/2,r-38,f*39,p,15,15,d0),o.box(p/2,r+38,f*39,p,14,14,D0);for(let d=0;d<12;d++){const c=d*p/12,x=c+p/12,z=d%2?1:-1;o.beam([c,r+36*z,f*39],[x,r-36*z,f*39],4.2,f0),d%2===0&&o.box(x,r,f*39,6,73,6,d0)}o.beam([20,r-e*146,f*36],[240,r,f*36],26,f0,37)}t.box(u*.48,r,0,u,32,49,k0);for(let f=0;f<13;f++){const p=(f+.5)*u/13;o.box(p,r+e*32,0,u/13-1.71,27,88,f%5===2?te:f0),w.box(p,r-e*46,0,9,3.4,44,f%5===3?lt:jt),o.box(p,r-e*44,0,29,5,83,d0)}b(u,r,0,[0,0,0],()=>{t.hull([[-59,18,-28,28,.33,-7],[-44,38,-52,53,.293,-9],[42,38,-52,53,.28,-9],[57,26,-41,44,.33,-7]],(p,d)=>d===-1?f0:d===2||d===6?k0:p%2?Ue:d0);const f=45+n%3*16;o.box(3,-e*f,0,31,75,63,k0);for(let p=0;p<6;p++)o.box(9,-e*(f+27),p*10-25,29,9,8,d0),o.box(19,-e*f,p*9-24,4,42,4,p%3?f0:te);o.box(9,-e*(f+39),0,37,14,74,f0);for(const p of[-1,1]){w.box(23,-e*(f+43),p*36,4.3,4,4,ze);for(let d=0;d<3;d++)o.box(-19+d*13,e*3,p*54,9,68,12,d%2?d0:k0),o.box(-19+d*13,e*12,p*61,7,18,3,f0),w.box(-19+d*13,e*16,p*62.5,4,.98,2,Ae);o.box(-12,-e*28,60*p,47,12,9,d0),o.box(-12,-e*28,65*p,45,8,3,ke);for(let d=0;d<12;d++)(d+n)%5&&w.box(d*3.29-30,-28*e,67*p,2.43,1.55,1.5,d%4?Ae:lt);for(let d=0;d<3;d++)o.box(27,e*(16*d-14),p*28,13,9,18,k0),o.box(34,e*(16*d-14),p*28,4,5,13,d0)}o.box(29,0,0,5,56,37,ke);for(let p=0;p<9;p++)o.box(32,-24+p*6,0,6,3,36,f0,[0,0,.35]);o.box(-27,e*56,0,28,17,48,d0),o.box(-28,e*70,0,8,31,25,f0),o.box(-29,e*84,3,2,53,2,D0),w.box(-29,e*111,3,2.82,3,2.51,ze)});for(let f=0;f<4;f++){const p=g(36,198),d=g(329,552);o.beam([0,r+e*g(127,182),f*17-24],[p+d*.34,r,f*17-24],2.2,f0)}}})}return t.mesh(s,l.hull),o.mesh(s,l.rail),w.mesh(s,l.lights,!1),s}function xr(i,l){const s=new O0;s.position.set(-376,-32,-429),s.rotation.set(.09,.326,.193,"YXZ"),i.add(s);const t=new Z(27),o=new Z(24),w=new Z,b=u0(174),g=oe(t,o,w),m=Ht(o,w);t.box(0,0,0,89,692,89,ke);for(let a=0;a<9;a++){const e=-287+a*68;t.box(-17,e,5,92,65,99,a%3===2?f0:d0),t.box(36,e,-24,33,58,82,a===3||a===6?te:f0),t.box(24,e,42,26,63,37,a%4?k0:Ue);for(let r=0;r<7;r++)o.box(30,e+4*r-15,60,12,1.8,6,d0),r===2&&w.box(32,e+4*r-15,63.31,5,.81,1,Ae);for(let r=0;r<19;r++)o.box(46+b(-2,7),e+b(-27,27),b(-58,39),b(4,17),b(3,11),b(4,26),e0(f0,b(.43,1.66)));o.box(61,e-9,-27,8,48,56,ke);for(let r=0;r<11;r++)o.box(66,e-26+r*3.8,-27,5,2.45,54,d0,[0,0,.39]);o.box(57,e+22,-12,23,11,83,a%3===0?te:f0),o.box(68.6,e+22,-15,.71,5,62,ke);for(let r=0;r<13;r++)b()>.17&&w.box(69,e+22,-43+r*4.46,.94,1.53,b(.82,3.83),r%6?Ae:lt);for(const r of[43,50,55]){o.tube(r,e,34-(r-43)*.63,2.11,70,r===43?te:d0,9,[Math.PI/2,0,0]);for(const u of[-1,1])o.tube(r,e+29*u,34-(r-43)*.63,2.8,3,ke,8,[Math.PI/2,0,0])}for(let r=0;r<12;r++){const u=b(-41,3),f=b(3,19);o.box(u,e+b(-30,30),b(53,57),f,b(5,21),5,b()>.5?f0:d0)}o.box(16,e-31,58,96,5.1,7.4,k0),o.box(44,e-31,60,26,3.2,8,ke),w.box(44,e-31,64.21,18,1.43,.92,jt),w.box(66,e-30,27,2.1,2,2,ze)}t.box(24,-14,63,58,101,9.8,f0),t.box(26,-15,68,50,91,2.2,k0),t.box(47,-15,69,4,91,1.4,te);for(let a=0;a<9;a++)o.box(47,-54+9*a,70,4.4,1.6,.36,ke,[0,0,.47]);const n=Ce(512,768,a=>{a.fillStyle="white",a.font="bold 67px Arial",a.fillText("D O C K",21,103),a.font="900 422px Helvetica Neue, Arial",a.fillText("03",0,487,482),a.clearRect(2,307,490,12),a.fillRect(17,531,437,9),a.font="bold 32px monospace",a.fillText("M E R I D I A N",23,595);for(let e=0;e<12;e++)a.fillRect(20+e*18,672,8,38);for(let e=0;e<2200;e++)a.clearRect(b(0,512),b(0,768),b(.5,6),b(1,7))});Oa(s,l,[21,-14,69.43],[43,0,0],[0,68,0],n,Ke);for(const a of[-6,18]){for(const e of[74,87])o.box(e,0,a,2.5,627,3,f0);for(let e=-12;e<12;e++)o.beam([75,e*25,a],[88,e*25+26,a],1.66,D0),o.box(81,e*25,a,16,2.1,3,k0),e%3===2&&w.box(88,e*25,a,1.4,1.52,1.27,ze)}for(const a of[-159,147,255,-307])g(66,a,0,[0,0,-.11],()=>{t.box(24,0,0,51,41,79,f0),t.box(39,0,0,34,34,82,k0);for(let e=0;e<7;e++)o.box(40,e*4-12,41,22,2.1,3,d0);o.box(55,0,0,10,45,74,te);for(let e=0;e<7;e++)o.box(60,e*5-15,0,3,3,70,k0);for(const e of[-1,1])w.box(59,e*19,36,3.6,3,3.56,ze)});g(126,250,44,[.42,.404,0],()=>{t.box(0,0,-2,24,34,6,k0);for(let a=0;a<5;a++)for(let e=0;e<3;e++)o.tube(7*(e-1),6*(a-2),2,3,4,d0,8),w.tube(7*(e-1),6*(a-2),4.3,2.31,.7,e0(12507903,18),12)});for(let a=0;a<6;a++){let e=b(54,76),r=b(13,36),u=b(42,97),f=b(127,223);for(let p=0;p<16;p++){const d=c=>[e+Math.sin(Math.PI*c/16)*u,f-c*19,r-4*Math.sin(c*.28)];o.beam(d(p),d(p+1),b(.41,1.05),k0)}}for(const[a,e]of[-244,-165,-91,40,109,187,276].entries()){const r=a%2?42:72;for(const p of[-1,1])o.box(r,e+p*14,84,28.7,1.28,21,f0),o.beam([r-8,e+p*14,96],[r+7,e+p*14,97],.82,D0);o.beam([28,e-26,52],[r,e-19,87],3.7,d0),o.beam([32,e+23,55],[r,e+26,83],3.5,f0);const u=[54,60,52,56,58,51,60][a];m.vessel(r,e,84,12.7,u,[1.571,0,0],a===2||a===5,2);const f=e+u*.5+6.54;o.box(r+4.3,f,78.7,36,1.24,21,k0);for(let p=0;p<9;p++)o.box(r-11.7+p*3.98,f-.71,84.2,.61,1.23,17,d0),p%2===0&&o.tube(r-11.7+p*3.98,f+2.6,90.8,.208,4.82,p===0?te:Ke,6,[1.571,0,0]);for(const p of[2.4,4.76])o.tube(r+4.3,f+p,90.8,.191,32.41,D0,6,[0,1.571,0]);o.hose([[r-18,f-9,74],[r-16,f-5,96],[r-11,f-.32,99.4],[r-4,f+1,93],[r+3,f+2,83]],.534,a%2?te:Ue,6,10),a%3!==1&&(o.box(r+7.31,f+2.93,83.2,8.54,5.21,7.13,D0),o.box(r+6.97,f+3.45,86.9,6.81,2.2,.92,k0),o.box(r+11.31,f+6.4,83.4,1.27,4.51,1.07,d0),w.box(r+11.31,f+8.81,83.4,.921,.511,.92,a===0?Ae:ze)),a%2===0&&m.vessel(r+14,e-8,88,7.7,34,[1.571,0,0],!1,0);for(let p=0;p<3;p++)o.hose([[r-9,e-24,87],[r+11,e-35,101+p*2],[r+24,e-23,87+p],[r+31,e+1,44+p],[53,e+8,26+p]],.68+p*.16,p===1?te:k0,6,10)}for(let a=0;a<3;a++)m.vessel(112,140+a*12,46,5,41,[0,1.571,0],a===1,0),m.vessel(108,-166+a*11,43,4.5,46,[0,1.571,0],!1,0);return lr(m,o,w),m.finish(s,l),t.mesh(s,l.hull),o.mesh(s,l.rail),w.mesh(s,l.lights,!1),s}function br(i,l){const s=new O0;i.add(s),s.position.set(1640,562,-2610),s.rotation.set(-.21,.072,-.227,"YXZ");const t=new Z(62),o=new Z(41),w=new Z,b=Ht(o,w),g=oe(t,o,w,b.film,b.cells),m=u0(9127),n=56,a=603,e=$/n;for(let r=0;r<n;r++)g(0,0,0,[0,0,r*e],()=>{const u=r%7===0;for(const d of[-1,1]){t.box(0,a,d*42,69.2,44,42,f0),t.box(0,a+13,d*52,68.69,13,36,r%3===0?Ue:d0),o.box(0,a+21,d*65,69,6,14,D0),o.box(0,a-16,d*63,66.2,6,9,k0),o.box(0,a-22,d*40,65.4,14,42,r%7===2?te:d0),o.box(0,a-30,d*34,66,7,11,ke),r%4!==0&&w.box(0,a-34,d*37,r%5===0?18:39,1.22,2.64,r%7?e0(13033196,3.3):lt);for(let c=0;c<11;c++)m()<.72&&w.box(c*5.66-28,a-16.6,68.1*d,m(2,4.8),1.67,2,m()<.53?Ae:jt)}for(let d=0;d<4;d++)o.beam([-34+d*17,a-6,-32],[-17+d*17,a+5,32],3,d0),o.box(d*17-24,a+19,0,3,5,68,k0);for(let d=0;d<11;d++){const c=m(-32,32),x=m(-68,68),z=m(6,35);o.box(c,a+18+z*.5,x,m(3,18),z,m(12,49),m()>.42?f0:d0),d%4===0&&(o.box(c,a+19+z,x,3.6,27,4,k0),w.box(c,a+34+z,x,2.41,2.46,2.5,ze))}for(let d=0;d<4;d++){const c=m(-28,28);o.box(c,a+1,65,m(3,17),m(12,32),m(8,17),m()>.14?f0:D0)}const f=Math.floor(r/7),p=r%7;if(!u&&p!==[5,2,3,5,0,4,2,4][f]&&!(f===4&&p>3)){const d=f===1||f===6?97:86,c=p===1||p===6?58:64.1,x=p===1||p===6?19:32,z=[14012861,12040889,8619908,12830659,9475222][(f+p)%5];if(t.hull([[63,c*.494,a-x,a+42,.102],[d-9,c*.5,a-x+2,a+36,.146],[d,c*.469,a-x+7,a+32,.16]],z),o.box(0,a+10,d+.6,c*.98,4.8,2.7,f0),o.box(0,a+26,d+1,c*.92,6,2.26,p===3?te:14606293),p===4||p===2){o.box(-6,a-4,d+1,31,14,3.01,k0);for(let v=0;v<4;v++)o.box(-18+v*8.3,a-4,d+3.72,4.69,11,2.7,D0)}o.beam([-25,a+50,35],[-26,a+29,d],4.2,Ke),o.beam([25,a+50,35],[26,a+29,d],4.2,Ke)}if(u){t.box(0,a+8,0,57,116,162,f0),t.box(0,a-12,0,48,89,182,d0),t.box(0,a+17,83,37,104,25,Ue);for(let c=0;c<8;c++)o.box(0,a+c*8,96,42,3,5,k0);for(const c of[-1,1])o.beam([c*9,73,0],[c*15,a-38,0],10,f0,20),o.beam([c*8,101,107],[c*15,a-39,32],2.43,D0),o.beam([c*8,99,-115],[c*15,a-39,-36],3.18,d0),o.box(c*17,a/2,0,5,452,8,Ke);for(let c=0;c<16;c++)o.beam([c%2?12:-12,105+c*28,0],[c%2?-12:12,133+c*28,0],3,d0),c%3===2&&w.box(0,105+c*28,10,4,4,4,lt);b.place(0,a,0,[0,0,0],()=>{if(r===7||r===35||r===42||r===0){const c=r===0||r===35,x=c?236:341,z=c?97:123,v=c?126:44,y=c?117:134,A=c?-.237:.073,T=c?-.711:.27;for(const S of[-1,1]){o.beam([0,0,v*.43],[S*201,y,v],8.4,D0,7),o.beam([0,y-6,v-44],[S*218,y,v],6.24,d0),o.beam([0,y,v],[S*218,y,v],10,Ke);const h=S*(c?145:179),k=x*.54,M=[h+Math.sin(T)*Math.sin(A)*k,y+Math.cos(A)*k,v+Math.cos(T)*Math.sin(A)*k];b.array(...M,[A,T+S*.05,0],z,x,c),o.tube(h,y,v,12,27,k0,10,[0,Math.PI/2,0]),o.tube(h+S*9,y,v,13,5,D0,10,[0,Math.PI/2,0])}}b.vessel(0,69,44,19,99,[1.57,0,0],r%3===0,1),b.vessel(9,21,101,14,71,[1.57,0,0],!1,0);for(const c of[-1,1])o.beam([0,96,-12],[c*86,108,-2],6.4,D0,5),o.beam([0,46,0],[c*72,106,0],2.8,d0),b.array(c*71,173,-4,[.49,c*.551,.01],46,115,r%3===0)});const d=r%14===0?1:-1;for(const[c,x]of[185,327,467].entries()){const z=d*(x*.105-5),v=[111,151,90][c];o.tube(0,x,z,18,v,c===1?9869713:12631732,12,[1.471*d,0,0]);for(const y of[-1,1])o.tube(0,x+y*v*.42,z+y*v*.042*d,19,4.4,f0,12,[1.471*d,0,0]);o.box(0,x,z+19*d,7,v*.66,8,c===1?Ue:D0,[.099*d,0,0])}o.box(0,a+87,0,31,99,82,D0),o.box(0,a+137,0,14,122,31,f0),o.box(0,a+188,0,3,156,4,D0),w.box(0,a+268,0,4,5,5,ze)}else r%2===0&&(o.box(0,a,0,16,63,149,f0),w.box(0,a-22,76,4,3,6,lt))});t.barrel(0,0,[[-373,54],[-332,87],[-161,58],[-137,91],[-76,120],[82,117],[145,91],[173,61],[212,59],[249,31]],(r,u)=>r===2||r===7?Ue:u%3?f0:d0,36,!0);for(let r=0;r<32;r++)g(0,0,0,[0,0,$*r/32],()=>{o.box(0,118,0,16,12,130,r%5===0?Ue:f0),o.box(0,77,135,8,12,61,d0),o.box(0,59,182,8,12,81,ke),w.box(0,94,139,r%4===0?4:9,1.7,5,Ae),w.box(0,124,24,8,2.2,23,jt)});t.barrel(0,0,[[212,46],[225,62],[237,62],[246,47]],d0,32,!0),o.tube(0,0,278,16,100,f0,16),o.tube(0,0,351,4,127,D0,12),w.tube(0,0,416,4.32,7,ze,12);for(let r=0;r<12;r++)b.place(0,0,0,[0,0,r*$/12],()=>{b.vessel(0,117,27,14,125,[0,0,0],r===1||r===4,0),b.vessel(0,72,172,10,66,[0,0,0],!1,0)});for(const[r,u]of[[.53,3],[1.89,2],[3.35,3],[5.73,1]])g(0,0,0,[0,0,r],()=>{for(let f=0;f<u;f++){const p=(f-.5*(u-1))*38;o.box(p,121,43,34,29,146,D0),o.box(p,122,126,33,31,54,f===0?Ke:d0),o.box(p,138,42,35,8,164,12238005),o.box(p,128,152,23,21,7,k0),o.tube(p,128,159,8,13,D0,9),o.beam([p,81,197],[p,136,98],4,Ke)}});return b.finish(s,l),t.mesh(s,l.hull),o.mesh(s,l.rail),w.mesh(s,l.lights,!1),s}function gr(i,l){return{dock:vr(i,l),tower:xr(i,l),wheel:br(i,l)}}function yr(i){const l=new O0,{dock:s,tower:t,wheel:o}=gr(l,i),w=ur(l,i,{position:[-479,194,-850],rotation:[-.011,-.231,-.099]}),b=hr(l,i,[1845,-639,-2710],[.201,1.13,-.083],1.04);mr(l,i,b,w);const g=dr(l,i);return l.updateMatrixWorld(!0),l.traverse(m=>{m.matrixAutoUpdate=!1,m.matrixWorldAutoUpdate=!1}),{station:l,dock:s,tower:t,wheel:o,docked:w,patrol:b,lab:g}}const Jt=[[.016,1.846,-.011,.985,-4.143,21,4.355],[-.078,-1.81,.047,1.297,-3.515,21,1.9],[-1.201,3.141592653589793,0,1.153,-3.82,22,6.115],[-1.15,3.141592653589793,.035,1.132,-3.737,21,3.7],[.019,3.015,.182,1.393,-3.093,.707,.979],[-.043,3.257,-.037,1.475,-3.126,.676,.429]],wr=Za.clone().invert(),C0=new ia(0,0,0,"YXZ"),de=new T0,Pt=new T0,jo=q(),we=q(),ot=q(),eo=q(),Mr=q(0,1.46,-3.15),ja=q(.176,.266,.508).add($e),Lt=q(),Io=new T0,Ia=new $0,Sr=q(0,1,0),gt=i=>i*i*(3-2*i);function kr(i,l,s,t,o){const w=new T0,b=q(),g=q(),m=new T0;let n=!1,a=0,e=0,r=-1,u=0,f=0;const p=()=>{a=e=0,n=!1,r=-1,u=0};let d=!1,c=-1,x=!1,z=0,v=!1,y=0,A=0,T=1;function S(){p(),c=-1,x=!1,z=0,v=!!s.lens,v&&(d=!1),s.departed?w.copy(s.orientation).multiply(de.setFromEuler(C0.set(-.136,0,0))):w.identity(),A=Number(s.departed),T=t.zoom=1,t.pitch=t.yaw=0,y=Number(d)}function h(){if(r>=0||n){n=!1,r=-1,t.pitch=t.yaw=0,t.zoom=1;return}c=-1,x=!1,v&&(y=1,s.lifting=!0),v=!1,d=!d,t.pitch=t.yaw=0,t.zoom=1}function k(M,R){t.inspection=!d&&!v,t.minZoom=c>=0?.42:void 0;const{position:D,orientation:P,velocity:L,boost:C,jolt:F,spin:N,kick:V,vector:H}=s,E=L.length(),U=92e-5+F*.024+C*.0027+.013*V+.009*s.heat,j=(Math.sin(R*.46)+Math.sin(R*.96)*.4)*.0065;l.position.copy(D),l.quaternion.copy(P),C0.set(j*.59,Math.cos(.61*R)*.003,j*1.47+N.y*.128-H.x*.047),l.quaternion.multiply(de.setFromEuler(C0)),y=c0(y+M*(d?1:-1)*1.32,0,1),A+=((s.departed?1:0)-A)*je(2.95,M),z=c0(z+M*(x?y<.21?.93:0:-1.41),0,1);const _=gt(z),O=x?i0.lerp(1,t.zoom,i0.smoothstep(z,.244,1)):t.zoom;T+=(O-T)*je(9,M);const K=gt(y);C0.set(-.136+.029*V,0,-N.y*.074),de.setFromEuler(C0).slerp(wr,1-A).premultiply(P),s.bank&&de.multiply(m.setFromAxisAngle(ot.set(0,0,1),-s.bank*(.59-.3*gt(y)))),w.slerp(de,je(s.battle?13:9,M)),i.quaternion.copy(w),_>0&&(C0.set(-.146,-1.73,0),i.quaternion.slerp(de.setFromEuler(C0).premultiply(l.quaternion),_)),C0.set(t.pitch,t.yaw,0),i.quaternion.multiply(de.setFromEuler(C0));const Q=Math.max(1,1.18/i.aspect),X=Math.min(1,T/.64),W=1-i0.smoothstep(X,.202,1);jo.set(-.69*H.x,6.04-.52*H.y+C*.28,29-C*.82+V*5.25-.56*H.z).multiplyScalar(Math.max(T,.64)*Q).lerp(ot.set(0,0,19.1*Q),W).applyQuaternion(i.quaternion),W>0&&jo.addScaledVector(ot.set(0,1.395,-3.062).applyQuaternion(l.quaternion),W),i.position.copy(D).add(jo),s.range<2e4&&o(D,i.position),we.copy(Mr);const Y=c0(t.pitch,-.92,.85),t0=c0(t.yaw,-2.08,2.08),m0=Y*.62,p0=.126*Math.cos(m0)-.11*Math.sin(m0);we.x-=K*p0*Math.sin(t0),we.y+=K*(.11*(Math.cos(m0)-1)+.126*Math.sin(m0)),we.z+=K*(.126-p0*Math.cos(t0)),we.x-=.044*H.x+.021*N.y,we.y-=.031*H.y+.012*N.x,we.z+=.082*V-.042*H.z,we.applyQuaternion(l.quaternion).add(D),eo.set(0,1,0).applyQuaternion(l.quaternion),ot.subVectors(i.position,we);const F0=ot.dot(eo);ot.addScaledVector(eo,-F0);const I=gt(c0((1-K)/.22,0,1));i.position.copy(we).addScaledVector(ot,(1-K)*I).addScaledVector(eo,(1-K)*F0+Math.sin(K*Math.PI)*1.72),C0.set(c0(t.pitch,-.92,.85)-.127+.019*V,c0(t.yaw,-2.08,2.08),0),Pt.setFromEuler(C0).premultiply(l.quaternion),i.quaternion.slerp(Pt,K),C0.set(.35*U*Math.sin(42*R)+.002*Math.cos(.85*R),U*.29*Math.cos(36*R),U*.28*Math.cos(21*R)),i.quaternion.multiply(de.setFromEuler(C0));const G=i0.lerp(55,74*Math.sqrt(Math.max(.64,T)),K);if(i.fov=c0(G+Math.min(8.8,E*.0085)+C*3.3+V*6.7,39,101),X<1&&(i.fov=i0.radToDeg(2*Math.atan(Math.tan(i0.degToRad(.5*i.fov))*i0.lerp(X,1,K)))),v&&(i.position.copy(D),i.quaternion.copy(P).multiply(de.setFromEuler(C0.set(t.pitch,t.yaw,0))),i.fov=c0((s.lens||58)*T,5,110)),r>=0||u>0){const B=so[r];if(B){const Kt=B.h*ho(B);g.set(B.x,h1+.356,B.z),u===0&&(b.copy(g),f=Kt);const We=je(8.8,M);b.lerp(g,We),f+=(Kt-f)*We}u=c0(u+M*(B?y>.84?1.85:0:-2.36),0,1);const J=gt(u)*K;g.copy(b),g.y+=.212*(1-i0.smoothstep(Math.abs(g.x),.05,.653));const o0=g.applyQuaternion(l.quaternion).add(D);i.position.lerp(o0,J),m.setFromEuler(C0.set(-Math.PI/2+t.pitch,t.yaw,0)).premultiply(l.quaternion),i.quaternion.slerp(m,J);const M0=Math.max(f,.2488/i.aspect),ae=i0.radToDeg(2*Math.atan(.5*T*M0/.356));i.fov=i0.lerp(i.fov,ae,J)}if(a=c0(a+M*(n?y>.94&&u===0?1.72:0:-2.63),0,1),e=0,a>0){const B=gt(a)*K;g.copy(ja),Lt.set(.068,.173,.017).add($e),Ia.lookAt(g,Lt,Sr),m.setFromRotationMatrix(Ia).multiply(de.setFromEuler(C0.set(t.pitch,t.yaw,0))).premultiply(l.quaternion),g.y+=.12*(1-B),i.position.lerp(g.applyQuaternion(l.quaternion).add(D),B),i.quaternion.slerp(m,B),i.fov=i0.lerp(i.fov,i0.radToDeg(2*Math.atan(.312*T/Math.min(1,i.aspect/1.42))),B),Io.setFromEuler(C0.set(g1(N),0,y1(N))),Lt.set(.017,.183,.044).applyQuaternion(Io).add($e),Lt.sub(ja).applyQuaternion(l.quaternion).applyQuaternion(Io.copy(i.quaternion).invert()),e=-Lt.z}if(c>=0){const[B,J,o0,M0,ae,ht,Kt]=Jt[c],We=ht<1,C1=We?ht:ht*Q;i.quaternion.copy(l.quaternion).multiply(de.setFromEuler(C0.set(B,J,o0))),g.set(0,M0,ae).applyQuaternion(l.quaternion).add(D),Pt.setFromEuler(C0.set(t.pitch,t.yaw,0)),We||i.quaternion.multiply(Pt),i.position.set(0,0,C1).applyQuaternion(i.quaternion).add(g),We?i.quaternion.multiply(Pt):s.range<2e4&&o(D,i.position);const D1=Kt*c0(T,.42,1.75)*(We?Q:1);i.fov=i0.radToDeg(2*Math.atan(.5*D1/ht)),e=We?ht-.156:i.position.distanceTo(g)}else x&&z>.8&&(g.set(0,1.456,-3.025).applyQuaternion(l.quaternion).add(D),e=i.position.distanceTo(g));return i.updateProjectionMatrix(),i.updateMatrixWorld(),K}return{reset:S,toggle:h,insertView(){d||h(),r=-1,n=!n,t.pitch=t.yaw=0,t.zoom=1},get focus(){return e},get aperture(){return c>=0?Jt[c][5]<1?.152:3.6:x&&z>.8?i0.smoothstep(z,.8,1)*3.6:i0.smoothstep(a,.25,1)},consoleView(){n=!1,d||h(),r=r===so.length-1?-1:r+1,t.pitch=t.yaw=0,t.zoom=1},get panel(){return c>=0?"Crew  "+(c+1)+" / "+Jt.length:n?"Flight controls":so[r]?.name},crewView(M){p(),v&&(s.lifting=!0),c=M??(c===Jt.length-1?-1:c+1),v=d=x=!1,z=y=0,t.yaw=t.pitch=0,T=t.zoom=1},get portrait(){return c},inspect(){p(),c=-1,v&&(s.lifting=!0),v=d=!1,x=!x,t.yaw=t.pitch=0,t.zoom=x?.054:1},get wing(){return x||c>=0},survey(){p(),c=-1,x=!1,z=0,v=!v,v||(s.lifting=!0),d=!1,T=t.zoom=1,y=0},get nose(){return v},step:k,get cabin(){return d},get aligned(){return A}}}const It=document.querySelector("#space"),va=It.getContext("webgl2",{powerPreference:"high-performance",alpha:!1});if(!va)throw document.querySelector("#loading small").textContent="WebGL 2 is unavailable. Enable hardware acceleration and reopen Meridian.",new Error("WebGL 2 required");const Mt=!!va.getExtension("EXT_clip_control"),z0=new as({canvas:It,context:va,reversedDepthBuffer:Mt,logarithmicDepthBuffer:!Mt,powerPreference:"high-performance"});z0.info.autoReset=!1;const J0=new Ka(55,1,.035,22e5),ce=new fa,Ar=new os;async function Ao(i){const l=await(await fetch(i)).arrayBuffer(),s=new Uint8Array(l);return s[0]!==31||s[1]!==139?l:new Response(new Blob([l]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const zr=Ao(Ks).then(U1),Tr=Ao(Gs),Rr=fetch(Hs).then(i=>i.arrayBuffer()),Er=Ao(en),Cr=Ao(Qs),Dr=fetch(Js).then(i=>i.arrayBuffer()),Pr=Promise.all(Array.from(document.querySelectorAll("[data-planet]"),i=>Ar.loadAsync(i.href))),zo=N1(),To=hn(z0),Xe=await Pr.catch(i=>{throw document.querySelector("#loading small").textContent="Planet textures could not load. Check the local files and reload Meridian.",i}),E0=_1(zo,To.shadowSize,Mt,Xe[9],Xe[10]),S1=await zr,k1=us(S1),s0=new e1(k1),Te=hs(zo,Xe[0]);Te.params.cumulus={value:vs()};const Ze=zn(z0,J0,Mt,Te.params),A1=bn(Te,Xe[1],Xe[2],Xe[11],await Rr),ct=Ws(ce,Te.params,S1,Xe.slice(3,9).concat(Xe.slice(12))),xa=bs(ct.uniforms);E0.setMeter(xa.texture);ce.add(A1);const{station:Oe,lab:Nt}=yr(E0);ce.add(Oe);const P0=new O0;ce.add(P0);const yt=Nn(P0,E0);Ze.installPane(yt.windshield);const ve=rr(P0,E0);E0.railLight(z0,ve.breakers);E0.reading.prepare(z0,ve.trimParts,ve.breakers);$s(Oe,P0,ve.home,await Dr);Ys(Oe,P0,ve.home,await Cr);Zs(Oe,await Tr);const aa=ln(z0,P0,ve,yt.windshield,Ze.pits,E0.visor),sa=ls(P0,zo),Lr=rn(yt,zo,E0),z1=le.clone(),Fr=q(0,0,-1e3),qr=Nt.localToWorld(uo(0,-29.5,6.2));function T1(){z1.copy(le),E0.yard.draw(z0,Oe,Fr),E0.lab.draw(z0,Nt,Nt.position),E0.bench.draw(z0,Nt,qr)}T1();Te.update(s0,P0.position,0);ct.update(s0);const R1=sn(z0,ce,P0,E0,Te.params,Mt);R1.init();const Ur=z0.compileAsync(ve.home,J0,ce),E1=j1(Oe),Ye=Oe.clone();Ye.traverse(i=>{i.matrixWorldAutoUpdate=!0});Ye.matrixAutoUpdate=!0;Ye.visible=!1;ce.add(Ye);const Nr=q();function _r(){const i=s0.position,l=i0.clamp(i.dot(Xo)/i.lengthSq(),0,1);return Nr.copy(i).multiplyScalar(l).distanceTo(Xo)>ft-7800}const Vt=cs(It,i=>Le.run(i)),he=kr(J0,P0,s0,Vt.look,E1.clip),po=Oe.children.slice(),Ro=new O0;ce.add(Ro);const jr=un(Ro,E0,po),Ir=nn(z0,ce,Nt,P0,Ro,E0.shields),ba=cn(),st=I1(ce,z0,E0,To,Mt,s0,ba,await Er),Le=tn(s0,he,ba,Vt,Ze.cut,st);await Ur;function Vr(){const i=new e1(k1);i.heat=1,i.altitude=i.clearance=12,ve.show(1,i,0,po),J0.position.set(0,1.4,-3),J0.updateMatrixWorld(),sa(i,0,1),E0.project(z0,P0,!0),aa(1),Ze.resize(224,126,To.samples),Te.params.cartesian.value.set(0,684e3),ct.update(i),Te.params.altitude.value=12,xa.read(z0),ct.reflect(z0,J0),Ze.render(ce,0,1,Vt.look,null,.62,1),aa(0),ve.show(0,s0,0,po),sa(s0,0,0),ct.update(s0),Te.update(s0,P0.position,0),Ze.cut()}Vr();(location.hash==="#battle"||document.body.dataset.start==="battle")&&Le.run("battle");const Br=pn(J0,Ze,A1,To);let Pe=0,Vo=0,Bo=0,na=!1;const to=1/120;window.addEventListener("resize",()=>{na=!1});window.framesDrawn=0;function ra(i){const l=Vo?Math.min(.0667,(i-Vo)*.001):0;if(Vo=i,Le.paused||Br(l),Le.paused&&na){requestAnimationFrame(ra);return}na=Le.paused,z0.info.reset();const s=Vt.read(l);if(!Le.paused)for(Pe+=l,Bo+=l;Bo>=to;)s0.step(to,s0.battle?st.controls(s):s,E1.contact),s0.battle&&st.step(to,s),Bo-=to;const t=s0.range<26e3;Ro.visible=Oe.visible=t,Ye.visible=!t&&!s0.battle&&_r(),Ye.visible&&Ye.position.copy(s0.position).negate(),t&&jr(Pe,s0.velocity.length(),s0.velocity);const o=he.step(l,Pe);t||(J0.position.sub(s0.position),P0.position.set(0,0,0),J0.updateMatrixWorld()),st.update(J0),Te.update(s0,P0.position,Pe),ct.update(s0),(t||Ye.visible)&&z1.distanceToSquared(le)>1e-5&&T1(),E0.setAir(s0),Ir(s0.position,le),E0.reading.follow(P0,Le.reading);const w=J0.fov<33||he.portrait>=0;he.nose||ve.show(o,s0,Pe,s0.battle?st.readout:po,w),E0.glass.uniforms.visibility.value=1-i0.smoothstep(o,.71,.93),yt.verniers(s0,Pe),Lr(Pe,s0),sa(s0,Pe,o),P0.visible=!he.nose&&!(s0.battle&&st.readout.respawn),P0.visible&&(R1.take(s0.position),yt.canopy.visible=!0,E0.project(z0,P0,o>.43||w),yt.canopy.visible=o<.934,s0.altitude<24500&&xa.read(z0),aa(o,w&&o<.888),ve.selectRacks(J0)),ct.reflect(z0,J0),Ze.render(ce,Pe,o,Vt.look,t?null:s0.position,he.focus,he.aperture),ba.update(s0,o,Le.paused),Le.update(J0,o),window.framesDrawn||document.querySelector("#loading").remove(),window.framesDrawn++,window.framesDrawn%16===1&&(window.stats={...st.stats(),draws:z0.info.render.calls,triangles:z0.info.render.triangles,speed:s0.velocity.length(),height:s0.altitude,clearance:s0.clearance,air:s0.air,heat:s0.heat,route:s0.routeTime,guided:s0.guided,orientation:s0.orientation.toArray(),position:s0.position.toArray(),resolution:[It.width,It.height],portrait:he.portrait,camera:he.cabin?"interior":he.wing?"wing":he.nose?"survey":"chase"}),requestAnimationFrame(ra)}requestAnimationFrame(ra);
