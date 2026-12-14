import{r as u0,l as so,t as Vo,s as Ct,a as Xe,c as A0,b as no,v as U,d as Ra,e as oe,w as je,h as _e,i as J0,f as me,g as ot,m as Bo,j as Oo,o as Wo,k as Ho,n as _1,p as N1,q as Go,T as Y,P as J,u as t0,x as yt,y as m1,z as Ca,A as Ot,B as Wt,C as Ht,D as Gt,E as Ea,F as Ko,G as Da,H as s1,I as Pa,J as Fa,K as Ee,L as se,M as ro,N as I1,O as La,Q as qa,R as Ua,S as ja,U as V1,V as _a,W as Na,X as Ia}from"./formation-BkbWsar9.js";import{K as w0,bH as Re,D as lt,k as O0,h as Ce,i as k0,cx as B1,cg as q0,cj as i0,ai as bt,o as G0,V as _t,x as ho,aU as po,c6 as Va,y as Ba,L as mo,z as n1,av as Oa,f as B0,a as X0,am as vt,O as Nt,aM as r1,cl as vo,cy as i1,H as gt,C as xo,M as $0,cf as Ze,co as Lt,cn as Ie,cr as bo,F as go,cp as O1,cz as Wa,d as W1,P as H1,ah as v1,cA as Ha,bI as Ga,az as l1,U as yo,ck as wo,X as c1,g as G1,aD as K1,u as $1,J as Ka,B as $a,cB as Ya,cm as Xa,cC as f1,ci as W0,q as Za,cD as Qa,cE as Ja,cu as es,c5 as Y1,ch as X1,cF as ts}from"./three-core-BEJkWKGc.js";import{W as d1,a as os}from"./three-renderer-BaL6QbD6.js";import"./spatial-index-BEDZqexd.js";(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))e(o);new MutationObserver(o=>{for(const b of o)if(b.type==="childList")for(const w of b.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&e(w)}).observe(document,{childList:!0,subtree:!0});function s(o){const b={};return o.integrity&&(b.integrity=o.integrity),o.referrerPolicy&&(b.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?b.credentials="include":o.crossOrigin==="anonymous"?b.credentials="omit":b.credentials="same-origin",b}function e(o){if(o.ep)return;o.ep=!0;const b=s(o);fetch(o.href,b)}})();function as(){const i=[],l=[],s=[];function b(M,m){const n=i.length/3;for(let a=0;a<=38;a++){const t=a/38,r=t*t;for(let d=0;d<=62;d++){const c=d/62,p=c*Math.PI*2;let f,h,x;if(M)if(M===1){const z=2.01+7.22*c,v=-5.31+.941*(z-1.91)+.068*(z-5.5)**2;f=m*(z+r*(.49+3.79*c)),h=-.63-.096*(z-4)+.05*Math.pow(Math.max(0,z-7.2),2),h+=Math.sqrt(r)*4.12+1.63*r,x=v+16.1*r}else{const z=.029+(1.24+r*.96)*Math.sqrt(r);f=m*(9.06+3.9*r)+Math.cos(p)*z,h=-.52+Math.sin(p)*z+.67*r,x=2.57+19.3*r}else{const z=Math.sqrt(r)*3.51+4.32*r;f=z*Math.cos(p)*(1+.43*r),h=-.153+z*Math.sin(p)*(.84-.14*r),x=-11.02+28.47*r}if(i.push(f,h,x),l.push(c,r,M),d<62&&a<38){const z=n+a*63+d;s.push(z,z+1,z+62+1,z+1,z+62+2,z+62+1)}}}}b(0,0);for(const M of[-1,1])b(1,M),b(2,M);const w=new Ce;return w.setAttribute("position",new k0(i,3)),w.setAttribute("flow",new k0(l,3)),w.setIndex(s),w.computeVertexNormals(),w}const ss=`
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
}`,ns=`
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
}`;function rs(i){const l=new Ce,s=[],e=[],o=u0(672);for(let w=0;w<198;w++){const M=w%2?1:-1,m=o(2.76,9.3),n=o(.5,1.2),a=-4.6+(m-1.91)*.98,t=o(-.68,-.3);s.push(m*M,t,a,m*M,t,a);const r=o();for(let d=0;d<2;d++)e.push(r,n,d)}l.setAttribute("position",new k0(s,3)),l.setAttribute("spin",new k0(e,3));const b=new w0({uniforms:i,transparent:!0,depthWrite:!1,blending:Re,vertexShader:`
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
 }`});return new B1(l,b)}function is(i,l){const s={noise:{value:l},time:{value:0},heat:{value:0},cabin:{value:0}},e=new w0({uniforms:s,vertexShader:ss,fragmentShader:ns,transparent:!0,side:lt,forceSinglePass:!0,blending:Re,depthWrite:!1}),o=new O0(as(),e);return o.add(rs(s)),i.add(o),o.visible=!1,function(w,M,m){o.visible=w.heat>.071,s.heat.value=w.heat,s.time.value=M,s.cabin.value=m}}const{smoothstep:Co}=i0,Qe=U(),Eo=U(),ls=U(),Do=new q0,Kt=[[10,Ra-1940,-246],[31,89500,-1010],[85,38200,-920],[115,14900,-565],[144,5050,-202],[162,2120,-168],[180,112,0]];function cs(i,l){for(let s=1;s<Kt.length;s++){const[e,o,b]=Kt[s-1],[w,M,m]=Kt[s];if(i>w&&s!==Kt.length-1)continue;const n=w-e,a=A0((i-e)/n,0,1);l.alt=o+(M-o)*a*a*(3-2*a)+n*a*(1-a)*((1-a)*b-a*m),l.slope=6*a*(1-a)*(M-o)/n+(1-4*a+3*a*a)*b+a*(3*a-2)*m;return}}const $o={x:0,y:0,pitch:0,yaw:0,roll:0,thrust:0,brake:!1,boost:!1};function fs(i){const l=no(),s=no(),e={...$o,boost:!0};function o(n){so(n.position,l),n.altitude=l.height,n.elevation=l.height>6e3?0:Math.max(0,Vo(i,l.x,l.y)),n.clearance=n.altitude-n.elevation,n.up.copy(l.up),n.downrate=-n.velocity.dot(l.up),n.air=Math.exp(-Math.max(0,n.altitude)/5900),n.range=n.position.length(),n.travel=n.battle?0:Co(n.range,4800,16e3)}function b(n,a,t){let r=0;for(let d=0;d<=16;d++){const c=d*.27*t;so(ls.copy(n.position).addScaledVector(a,c),s),r=Math.max(r,Vo(i,s.x,s.y)-.245*c)}return r+Co(r,0,165)*58}function w(n,a,t){if(o(n),!n.guided)return a;const r=n.routeTime+=t;if(r<10)return{...$o,boost:!0};const{up:d,ahead:c,right:p,height:f}=l,h=n.velocity.length();cs(r,l);const x=A0((r-130)/44,0,1)*Math.PI*2,z=.228*Math.sin(x)*Math.sin(x*.5),v=.051*Math.sin(x)*Math.sin(x*.5);Qe.copy(c).multiplyScalar(Math.cos(v)).addScaledVector(p,Math.sin(v));const g=f<5300?b(n,Qe,h)+110:0,A=Math.max(l.slope+(l.alt-f)*.62,(g-f)*1.46),T=A0(A/Math.max(440,h),-.72,.65);return Qe.multiplyScalar(Math.sqrt(1-T*T)).addScaledVector(d,T),Do.copy(n.orientation).invert(),Qe.applyQuaternion(Do),Eo.copy(d).applyQuaternion(Do),e.yaw=A0(-Math.atan2(Qe.x,-Qe.z)*3.1,-.66,.66),e.pitch=A0(Math.asin(A0(Qe.y,-1,1))*3.1,-.67,.67),e.roll=A0((Math.atan2(-Eo.x,Eo.y)+z)*1.62,-.48,.48),e}function M(n,a){if(!n.travel)return;const t=n.velocity.length(),r=n.air,d=(n.guided?.00115:2875e-7)*r*t*t*n.travel;n.drag=d,t>.001&&n.velocity.multiplyScalar(1/(1+d*a/t));const c=Math.min(1,Math.sqrt(r)*Math.pow(t/3760,3)*6);if(n.heat+=(c-n.heat)*Ct(c>n.heat?1.65:.34,a),!n.assist&&!n.guided&&n.velocity.addScaledVector(n.up,-7.48*a*(Xe/(Xe+n.altitude))**2*n.travel),n.clearance<4200&&n.assist&&!n.guided){const p=-n.velocity.dot(n.up);if(p>0){const f=Math.sqrt(610*Math.max(0,n.clearance-35));p>f&&n.velocity.addScaledVector(n.up,Math.min(p-f,360*a))}}}function m(n){o(n);const a=n.lens?Math.max(n.minClearance,1+21*Co(n.velocity.length(),0,108)):22;if(n.clearance>=a)return;const t=-n.velocity.dot(n.up);n.position.addScaledVector(n.up,a-n.clearance),t>0&&n.velocity.addScaledVector(n.up,t*1.04),t>10&&(n.jolt=Math.min(1,t/110)),o(n)}return{drive:w,atmosphere:M,contact:m,survey:o,data:i}}function ds(i,l){const s=no(),e=U();l.wrapS=l.wrapT=bt;const o=oe.clone(),b={climate:{value:new _t(1,1,0,0)},terrainBase:{value:e},planetUp:{value:s.up},mapEast:{value:s.right},mapNorth:{value:s.ahead},cartesian:{value:new G0},terrainTime:{value:0},altitude:{value:0},noise:{value:i},solar:{value:oe},weather:{value:l},heating:{value:0},engagement:{value:0},exposure:{value:0}};function w(M,m,n){so(M.position,s),e.copy(m),b.cartesian.value.set(s.x,s.y),b.altitude.value=s.height,b.terrainTime.value=n,b.heating.value=M.heat,b.engagement.value=+!!M.battle,b.exposure.value=M.ev,M.light?oe.copy(M.light):oe.copy(o),b.climate.value.fromArray(M.climate)}return{params:b,frame:s,update:w}}const Mo=`
vec3 groundLight(float sourceHeight) {
  float twilight=smoothstep(-.232,.023,sourceHeight);
  return mix(vec3(.113,.139,.197),vec3(1.),twilight);
}
vec3 nightAir(float sourceHeight) {
  return vec3(.008,.013,.028)*(1.-smoothstep(-.205,.013,sourceHeight));
}
`,Ve=`
${Mo}
const float R=${Xe.toFixed(5)};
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
`;function us(){const s=new Uint8Array(2304),e=new Float64Array(2304),o=new Uint8Array(2304),b=u0(21558),w=[];for(let t=-6;t<=6;t++)for(let r=-6;r<=6;r++)w.push([r+48,t+48,Math.exp(-(r*r+t*t)/(2*1.44*1.44))]);function M(t,r){s[t]=r;const d=t%48,c=Math.floor(t/48),p=r?1:-1;for(const[f,h,x]of w)e[(d+f)%48+48*((c+h)%48)]+=p*x}function m(t){let r=-1,d=-1/0;for(let c=0;c<2304;c++){if(s[c]!==t)continue;const p=t?e[c]:-e[c];p>d&&(d=p,r=c)}return r}const n=2304/8;for(let t=0;t<n;){const r=Math.floor(b(0,2304));s[r]||(M(r,1),t++)}for(let t=0;t<2304;t++){const r=m(1);M(r,0);const d=m(0);if(M(d,1),r===d)break}const a=s.slice();for(let t=n-1;t>=0;t--){const r=m(1);M(r,0),o[r]=Math.floor(256*t/2304)}for(let t=0;t<2304;t++)a[t]&&M(t,1);for(let t=n;t<2304;t++){const r=m(0);M(r,1),o[r]=Math.floor(256*t/2304)}return new ho(o,48,48,po)}let dt;function hs(){return dt||(dt=us(),dt.wrapS=dt.wrapT=bt,dt.needsUpdate=!0),dt}function ps(){const l=new Float32Array(2097152),s=u0(91567);for(let m=4;m<=128;m*=2){const n=Float32Array.from({length:m**3},()=>s(-1,1)),a=new Int32Array(128),t=new Int32Array(128),r=new Float32Array(128);for(let p=0;p<128;p++){a[p]=Math.floor(p*m/128),t[p]=(a[p]+1)%m;const f=p*m/128-a[p];r[p]=f*f*(3-2*f)}let d=0;const c=.58*(4/m)**.59;for(let p=0;p<128;p++)for(let f=0;f<128;f++){const h=m*(m*a[p]+a[f]),x=m*(m*a[p]+t[f]),z=m*(m*t[p]+a[f]),v=m*(m*t[p]+t[f]);for(let g=0;g<128;g++){const A=a[g],T=t[g],S=r[g],u=n[h+A]+S*(n[h+T]-n[h+A]),k=n[x+A]+S*(n[x+T]-n[x+A]),y=n[z+A]+S*(n[z+T]-n[z+A]),R=n[v+A]+S*(n[v+T]-n[v+A]);l[d++]+=c*((u+r[f]*(k-u))*(1-r[p])+(y+r[f]*(R-y))*r[p])}}}const e=new Float32Array(l.length),o=128/8,b=127;for(let m=0;m<8;m++)for(let n=0;n<8;n++)for(let a=0;a<8;a++){const t=o*(a+s(.03,.97)),r=o*(n+s(.03,.97)),d=o*(m+s(.03,.97)),c=o*s(.635,.918),p=1/(c*c);for(let f=Math.ceil(d-c);f<=d+c;f++){const h=1-(d-f)*(d-f)*p;for(let x=Math.ceil(r-c);x<=r+c;x++){const z=h-(r-x)*(r-x)*p;if(z<=0)continue;const v=((f&b)*128+(x&b))*128;for(let g=Math.ceil(t-c);g<=t+c;g++){const A=v+(g&b);e[A]=Math.max(e[A],z-(t-g)*(t-g)*p)}}}}const w=new Uint8ClampedArray(2*l.length);for(let m=0,n=0;m<128;m++)for(let a=0;a<128;a++){const t=(m*7+21&b)*128*128+(3*a+2&b)*128;for(let r=0;r<128;r++,n++){const d=t+(3*r+35&b),c=Math.min(255,Math.max(0,128+244*l[d]));w[2*n]=Math.floor(128+244*l[n]),w[2*n+1]=255*(.383*e[n]+.411*e[d])+.206*c}}const M=new Va(new Uint8Array(w.buffer),128,128,128);return M.format=Ba,M.wrapS=M.wrapT=M.wrapR=bt,M.generateMipmaps=!0,M.minFilter=mo,M.magFilter=n1,M.needsUpdate=!0,M}const So=`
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
`,ms=`
${Ve}
${So}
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
`;function Z1(i,l,s,e,o){const b={...i,depth:{value:l},threshold:{value:hs()},logRange:e,clipAB:o,screenHeight:{value:512},pixelStep:{value:0},detailBudget:{value:0},guard:{value:new G0},basis:{value:new Oa},slope:{value:new G0},from:{value:new B0}};return new w0({uniforms:b,vertexShader:s,fragmentShader:ms,depthTest:!1,depthWrite:!1})}const ct=`
uniform sampler2D heights,vegetation;
uniform highp sampler2DArray contours;
const vec2 extent=vec2(${je}.,${_e}.);
const vec2 finer=vec2(${J0.width}.,${J0.height}.);
const float join=${me.blend}.;
vec2 alpineCoord(vec2 xy){return (xy-vec2(${me.west}.,${me.north}.))/vec2(${me.step}.,-${me.step}.);}
const vec2 ratio=vec2(${J0.scale});
vec2 insetCoord(vec2 address){
  vec2 p=1.-abs(fract(address*.5)*2.-1.);
  return ((p*extent-.5)-vec2(${J0.origin}))*ratio;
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
const float span=${ot}.;
vec4 mapPhase(vec2 a){
  float c=mix(${Bo},a.x,${Oo});
  return vec4(.8125*a.y+1.68*c,1.32*c-.5*a.y,.25*a.y-.89*c,1.75*a.y+2.28*c);
}
// Transform slopes from image coordinates to the east/north tangent
// frame. The Jacobian is smooth enough to interpolate on the terrain grid.
vec4 mapGradient(vec2 p){
  vec2 a=(p+vec2(${Wo}.,${Ho}.))*(3.14159265359/span);
  vec4 k=cos(mapPhase(a))*vec4(.153,.113,.148,-.053)*3.14159265359;
  vec2 dx=vec2(1.,0.)+${Oo}*vec2(1.68*k.x+1.32*k.y,-.89*k.z+2.28*k.w);
  vec2 dy=vec2(0.,1.)+vec2(.8125*k.x-.5*k.y,.25*k.z+1.75*k.w);
  return vec4(dx,dy/max(.1,cos(p.x/R)));
}
vec3 mapping(vec2 p){
  p+=vec2(${Wo}.,${Ho}.);
  vec2 a=p*(3.14159265359/span);
  vec4 wave=sin(mapPhase(a))*vec4(.153,.113,.148,-.053);
  vec2 shift=vec2(wave.x+wave.y,wave.z+wave.w);
  float mass=.58*sin(.82*a.x+.6875*a.y)+.36*cos(1.12*a.x-.3125*a.y)+.24*cos(2.19*a.x+.5*a.y);
  float basin=1.-smoothstep(94000.,184000.,length(p));
  float cutoff=110.+3180.*basin+max(0.,mass)*1270.+smoothstep(625000.,742000.,abs(p.x))*3500.;
  vec2 addr=.5+p/span+vec2(${_1}.0,${N1}.0)+shift;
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
  vec2 relative=xy-vec2(0.,${Go}.);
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
  vec3 m=distance(xy,vec2(0.,${Go}.))>16200.&&marginOf(alpineCoord(xy))<join?mapping(xy):vec3(0.);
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
`;function vs(i){const l=new X0(1,1,{minFilter:vt,magFilter:vt,depthBuffer:!1}),s=new Nt,e=new O0(new r1(2,2),new w0({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:`
      void main(){gl_Position=vec4(position,1.);}
    `,fragmentShader:`
    ${Ve}
    ${ct}
    ${So}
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
    }`}));return e.frustumCulled=!1,{texture:l.texture,read(o){const b=o.getRenderTarget();o.setRenderTarget(l),o.render(e,s),o.setRenderTarget(b)}}}const Q1=`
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
`,J1=`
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
`;function xs(i){const e=new B0,o=new _t,b=new X0(256,256,{depthBuffer:!1}),w=new G0;let M=-1/0;const m={standOrigin:{value:w},standMap:{value:b.texture}},n=new Nt,a=new O0(new r1(2,2),new w0({uniforms:{...i,standOrigin:m.standOrigin},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
    void main(){ st=uv; gl_Position=vec4(position,1.); }`,fragmentShader:`
    ${Ve}
    ${ct}
    ${So}
    ${Q1}
    ${J1}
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
    }`}));return a.frustumCulled=!1,{uniforms:m,refresh(t){const{cartesian:r,solar:d,climate:c,terrainTime:p}=i,f=p.value;if(M<=f&&f-M<1.4&&w.distanceToSquared(r.value)<320**2&&o.equals(c.value)&&e.distanceToSquared(d.value)<1e-6)return;w.copy(r.value).divideScalar(16).round().multiplyScalar(16),o.copy(c.value),e.copy(d.value),M=f;const h=t.getRenderTarget();t.setRenderTarget(b),t.render(a,n),t.setRenderTarget(h)}}}function bs(i,l,s,e){const o=u0(18017),b=U(.014,.412,.031);i(U(-.024,-.171,-.03),U(.011,.23,-.013),.041,.024,7),i(U(.011,.222,-.013),b,.025,.022,7);function w(M,m,n){const a=o(0,Y);n=Math.round(n*1.466);for(let t=0;t<n;t++){const r=(t+o(.09,.89))/n,d=a+t*2.399963+o(-.138,.138),c=U(Math.cos(d),0,Math.sin(d)),p=U(-c.z,0,c.x),f=o(.04,.33)+r*1.31,h=.137+Math.pow(r,1.8)*2.32+o(0,.36),x=m*o(.73,1.25)*(1-.41*r*r),z=x*o(.023,.044),v=o(-.72,.68),g=M.clone().addScaledVector(c,.014);g.y-=r*.093;const A=2+r*.738+o(-.062,.062);for(let T=0;T<=4;T++){const S=T*.25,u=f+S*h,k=c.clone().multiplyScalar(Math.sin(u));if(k.y=Math.cos(u),T>0){const F=u-.125*h;g.addScaledVector(c,.25*x*Math.sin(F)),g.y+=.25*x*Math.cos(F),g.addScaledVector(p,v*S*x*.058)}const y=p.clone().applyAxisAngle(k,v*S),R=y.clone().cross(k),P=z*(1-.992*S*S),E=s.length/3;for(const F of[-1,1]){const I=g.clone().addScaledVector(y,F*P),N=R.clone().addScaledVector(y,F*.36).normalize();l(I,N,(F+1)*.5,S,A)}T>0&&e.push(E-2,E-1,E,E,E-1,E+1)}}}for(const[M,m,n,a,t]of[[-.156,.707,.134,.28,68],[.176,.764,-.023,.226,61],[-.017,.969,-.136,.293,93],[.088,.564,.136,.195,49]]){const r=U(M,m,n),d=U(M*.54,m*.58+.145,n*.86);i(b,d,.016,.021,6),i(d,r,.021,.014,6),w(r,a,t)}for(let M=0;M<7;M++){const m=M*2.4,n=U(.079*Math.sin(m),-.026,.079*Math.cos(m)),a=U(Math.sin(m)*o(.124,.238),o(.244,.517),Math.cos(m)*o(.126,.251)),t=a.clone().add(U(.086,o(.013,.079),-.029));i(n,a,.0011,817e-6,3),i(a,t,826e-6,51e-5,3);for(let r=0;r<19;r++){const d=a.clone().lerp(t,r/19),c=r*.737+M,p=d.clone().add(U(o(.017,.055),o(-.024,.035),Math.cos(c)*.029)),f=U(Math.sin(c)*.00293,.00216,Math.cos(c)*.00291),x=p.clone().sub(d).normalize().clone().cross(f).normalize(),z=s.length/3;for(let v of[-1,1])l(d.clone().addScaledVector(f,v*.32),x,.5*v+.5,.33,3.11),l(p.clone().addScaledVector(f,v),x,.5*v+.5,.95,3.11);e.push(z,z+1,z+2,z+2,z+1,z+3)}}for(let M=0;M<6;M++){const m=2.4*M;w(U(.147*Math.sin(m),.073,.16*Math.cos(m)),o(.133,.27),32)}}function gs(){const i=document.createElement("canvas");i.width=i.height=1536;const l=i.getContext("2d");l.scale(2,2);const s=u0(6599);for(let o=0;o<4;o++){let w=function(M,m,n,a,t){const r=Math.sin(n),d=-Math.cos(n),c=r*a,p=d*a;l.lineWidth=.8+t*t*.21,l.strokeStyle=b(74,110,8),l.beginPath(),l.moveTo(M,m),l.quadraticCurveTo(M+c*.53+a*.042,m+p*.5,M+c,m+p),l.stroke();const f=t>1?6:t?5:9;for(let h=0;h<f;h++){const x=.15+.85*((h+s(.12,1))/f),z=h%2?1:-1,v=n+z*s(.32,1.26),g=M+c*x,A=m+p*x;if(t>0){if(t>1&&s()<.141)continue;w(g,A,v*.853,a*s(.44,.82)*(1.08-x*.54),t-1)}else{const T=s(.39,1.31)*(.71+.32*x),S=s(1.92,5.33)*(o===0?.66:1),u=s(48,228),k=s(121,249),y=s(.82,2.34),R=Math.sin(5.7*g)*.26*y;l.save(),l.translate(g,A),l.rotate(v-Math.PI*.5);for(let P of[-1,1]){const E=y*P*(1+.18*Math.cos(A+P));l.fillStyle=b(157*T*(1+P*.119),u*(1+P*.226),k),l.beginPath(),l.moveTo(0,0),l.bezierCurveTo(.57*S,E*.87+R,1.26*S,E*1.29,2.21*S,R),l.quadraticCurveTo(S,R*.11,0,0),l.fill()}l.strokeStyle=b(199*T,u*1.25,k*.76),l.lineWidth=.43,l.beginPath(),l.moveTo(-.21,0),l.quadraticCurveTo(S,R*.11,2.19*S,R),l.stroke(),l.restore()}}};l.save(),l.translate(o%2*384,Math.floor(o/2)*384),l.beginPath(),l.rect(4,4,376,376),l.clip();const b=(M,m,n)=>"rgb("+[M,m,n].map(Math.floor).join(",")+")";w(192,382,s(-.074,.074),224,3),o===2&&w(192,378,(o%2?1:-1)*.61,170,3),l.restore()}const e=new vo(i);return e.anisotropy=4,e}function ys(i,l=!1,s=!1){const e=u0(95053),o=[],b=[],w=[],M=[],m=(c,p,f,h,x)=>{o.push(...c.toArray()),b.push(...p.toArray()),w.push(f,h,x)},n=U(0,1,0),a=u0(32145);function t(c,p,f,h,x=4){const z=p.clone().sub(c),v=z.length(),g=z.normalize(),A=U().crossVectors(g,Math.abs(g.z)<.8?U(0,0,1):n).normalize(),T=U().crossVectors(g,A).normalize(),S=x>5?7:x===5?5:f>=.005?2:1;let u=o.length/3;for(let k=0;k<=S;k++){const y=k/S,R=Math.sin(y*Math.PI),P=R*v,E=c.clone().lerp(p,y).addScaledVector(A,P*a(-.084,.084)).addScaledVector(T,P*a(-.067,.067)),F=(f+(h-f)*y)*(1+R*a(-.23,.22));for(let I=0;I<=x;I++){const N=Y*I/x,L=A.clone().multiplyScalar(Math.cos(N)).addScaledVector(T,Math.sin(N));if(m(E.clone().addScaledVector(L,F),L,I/x,y*v/Math.max(.03,6*f),-1),k&&I<x){let _=u+I;M.push(_-x-1,_,_-x,_-x,_,_+1)}}u+=x+1}}function r(c,p,f,h,x){const z=p.clone().cross(n).normalize().applyAxisAngle(p.clone().normalize(),h),v=z.clone().cross(p).normalize(),g=o.length/3,A=e(-.23,.27),T=.44+e(.11,.58);for(let S=0;S<=2;S++)for(let u=0;u<=2;u++){const k=u*.5-.5,y=S*.5,R=c.clone().addScaledVector(p,y).addScaledVector(z,k*f).addScaledVector(v,(k*k*A*2+.073*Math.sin(y*Math.PI))*f).addScaledVector(n,-.13*y*y*f),P=v.clone().addScaledVector(z,-4*k*A).addScaledVector(n,y*.24).normalize();if(m(R,P,(x%2+u*.5)/2,(Math.floor(x/2)+y)/2,T*(.82+.33*y)),u<2&&S<2){const E=g+S*3+u;M.push(E,E+1,E+3,E+3,E+1,E+4)}}}const d=c=>U(.025*Math.sin(10*c),c,.037*Math.sin(c*6.1));if(s)bs(t,m,o,M);else{const c=[-.32,.028,.16,.31,.46,.62,.81,.98],p=[.041,.022,.017,.013,.011,.009,.006,.0018];if(l)for(let f=0;f<10;f++){const h=f*2.399,x=U(Math.cos(h),0,Math.sin(h)),z=U(-x.z,0,x.x),v=x.clone().multiplyScalar(e(.17,.62)).addScaledVector(n,e(.27,.74));t(U(0,-.08,0),v,.014,.004,3);for(let g=0;g<5;g++){const A=x.clone().multiplyScalar(e(.13,.39)).addScaledVector(n,e(.12,.54)).addScaledVector(z,e(-.29,.29));r(v.clone().multiplyScalar(.28+.18*g),A,e(.39,.78),e(0,Math.PI),g%4)}}else{const f=[],h=u0(2831);for(let v=0;v<7;v++){const g=Y*v/7+h(-.29,.23),A=d(h(.051,.098)),T=U(Math.cos(g),0,Math.sin(g)).multiplyScalar(h(.047,.086));T.y=h(.002,.023),t(A,T,h(.011,.021),.0092,7);for(let S of[-1,1]){const u=g+S*h(.2,.84),k=U(Math.cos(u),0,Math.sin(u)).multiplyScalar(h(.039,.086)).add(T);k.y=h(-.037,-.017),t(T,k,S>0?.009:.006,.0019,5)}}for(let v=0;v<19;v++){let g=(v+.47)/19;const A=v*2.399+e(-.204,.204),T=.251+g*.61+e(-.022,.022);f.push(T);const S=d(T),u=e(.18,.309)*Math.pow(Math.sin(Math.PI*g*.855+.364),.56),k=U(Math.sin(A),0,Math.cos(A)),y=U(k.z,0,-k.x),R=S.clone().addScaledVector(k,u*.48).addScaledVector(n,e(.029,.138)),P=R.clone().addScaledVector(k,u*.42).addScaledVector(y,e(-.039,.039)).addScaledVector(n,e(.036,.125));t(S,R,.0113*(1-.48*g),.0064*(1-.58*g),5);const E=R.clone().addScaledVector(y,(v%2?1:-1)*.078).addScaledVector(n,.116);t(R,E,.0037,.00143,3);for(let F=0;F<3;F++){const I=E.clone().addScaledVector(k,.067).addScaledVector(y,(F-1)*.087).addScaledVector(n,.078);t(E,I,.00151,36e-5,3),r(I,k.clone().multiplyScalar(.073).addScaledVector(y,(F-1)*.088).addScaledVector(n,.124),.183,v*2.64+F*1.214,v%4)}t(R,P,.0057*(1-.49*g),.002,3);for(let F=0;F<3;F++){let I=R.clone().lerp(P,F*.5);const N=k.clone().addScaledVector(y,(F-1)*e(.58,1.55)).normalize(),L=e(.099,.173),_=I.clone().addScaledVector(N,L*.68).addScaledVector(n,e(.021,.066));t(I,_,.0031,88e-5,3);const V=_.clone().addScaledVector(N,.077).addScaledVector(y,-.096+.087*F);t(_,V,.00172,29e-5,3);for(let C=0;C<3;C++){const D=_.clone().lerp(I,.91-C*.208),q=N.clone().multiplyScalar(e(.55,1.23)).addScaledVector(n,e(-.47,.92)).addScaledVector(y,e(-.91,.91)),j=e(.089,.175);r(D,q.normalize().multiplyScalar(j),j*e(.81,1.3),C*1.775+e(-.91,.91),Math.floor(e(0,4)))}}}const x=14,z=c.concat(f).sort((v,g)=>v-g);for(let v=0;v<z.length;v++){let g=z[v],A=d(g),T=Math.max(1,c.findIndex(u=>u>=g));const S=i0.lerp(p[T-1],p[T],(g-c[T-1])/(c[T]-c[T-1]));for(let u=0;u<=x;u++){let k=Y*u/x,y=U(Math.cos(k),0,Math.sin(k)),R=o.length/3;m(A.clone().addScaledVector(y,S*(1+.14*Math.sin(k*5+g*33)+.083*Math.sin(3*k-g*13))),y,u/x,g*6,-1),u<x&&v<z.length-1&&M.push(R,R+x+1,R+1,R+1,R+x+1,R+x+2)}}}}i.setAttribute("position",new k0(o,3)),i.setAttribute("normal",new k0(b,3)),i.setAttribute("growth",new k0(w,3)),i.setIndex(M)}const It=`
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
}`;function ws(i,l,s,e,o){const b=new i1,w=new O0(e,s);w.frustumCulled=!1,b.add(w);const M=new O0(o.list.caster,o.caster);M.frustumCulled=!1,b.add(M);const m=new X0(1024,1024,{format:po,type:gt,minFilter:vt,magFilter:vt}),n=new Nt(-35,35,35,-35,.05,160),a=new xo,t=U(),r=U(),d=U(),c=new $0;let p=-1/0,f=!1,h=1/0;const x=U(),z=U(),v=new G0;return function(A){const{solar:T,planetUp:S,terrainBase:u,cartesian:k,craftHeight:y,shadeMap:R,groveVP:P,mapGain:E,mapEast:F,mapNorth:I}=i;if(E.value=0,!l.visible||T.value.dot(S.value)<.025)return;const N=i.terrainTime.value;if(E.value=1-i0.smoothstep(y.value,58,89),N>=p&&N-p<1/30&&v.equals(k.value)&&z.equals(u.value)&&x.equals(T.value)&&h===i.altitude.value&&f===o.stand.visible)return;p=N,h=i.altitude.value,f=o.stand.visible,v.copy(k.value),x.copy(T.value),z.copy(u.value),n.up.copy(Math.abs(T.value.dot(S.value))>.95?I.value:S.value),r.crossVectors(n.up,T.value).normalize(),d.crossVectors(T.value,r);const L=t.copy(u.value).addScaledVector(S.value,-y.value+6);for(const C of[r,d]){const D=k.value.x*F.value.dot(C)+k.value.y*I.value.dot(C),q=70/1024;L.addScaledVector(C,Math.round(D/q)*q-D)}n.position.copy(L).addScaledVector(T.value,80),n.lookAt(L),n.updateMatrixWorld(),c.makeScale(1/35,1/35,-1/160),P.value.multiplyMatrices(c,n.matrixWorldInverse);const _=A.getClearAlpha(),V=A.getRenderTarget();A.getClearColor(a),A.setRenderTarget(m),A.setClearColor(16777215,1),A.clear(),M.visible=o.stand.visible,A.render(b,n),A.setRenderTarget(V),A.setClearColor(a,_),R.value=m.texture}}const ea=i=>.163*i-3.68*(1-Math.cos(.234*Math.max(0,i-4.7))),Po=i=>16.21-.028*Math.max(0,-i-3)**2-.023*Math.max(0,i-15)**2;function ta(i){return .307*i+.391*Math.sin(1.24*i)+.216*Math.sin(2.769*i)}function oa(i,l,s){if(i<76||i>138||l<684016||l>684069)return!1;const e=i-112;if(e>-12&&e<25&&Math.abs(l-684056+ea(e))<(s?2.01:1.96))return!0;const o=i-108;return o<9&&o>-31&&Math.abs(l-684041+ta(o))<(s?2.19:1.87)}const Ms=`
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
}`;function Ss(i,l){const s=new J,e=u0(21995),o=4801856,b=8159864,w=5393986,M=(a,t,r)=>[a,Po(a)+r,t+ea(a)];for(let a=-74;a<160;a++){const t=a*.15;s.box(...M(t+.075,0,-.046),.145,.092,2.39,t0(6903625,e(.58,1.173)),[0,0,Math.atan((Po(t+.15)-Po(t))/.15)]);for(const r of[-1,1])a%2===0&&s.tube(...M(t+.071,r*1.027,.002),.011,.004,8087893,7,[Math.PI/2,0,0])}for(let a=-7;a<16;a++){const t=1.5*a;s.box(...M(t,0,-.149),.134,.147,2.69,o);for(const r of[-1,1]){const d=1.164*r;for(let c=0;c<3;c++){const p=t+.5*c;for(const[f,h,x,z]of[[-.177,.153,o,.185],[.119,.059,w,.055],[1.041,.059,o,.062],[1.096,.049,b,.037]])s.beam(M(p,d,f),M(p+.5,d,f),h,x,z)}s.box(...M(t,d,-1.25),.129,2.58,.137,t0(3157029,.86)),s.box(...M(t,d,.501),.084,1.109,.104,t0(7623994,e(.68,1.06))),s.box(...M(t,d,1.035),.099,.058,.123,o),s.box(...M(t,d,.103),.086,.206,.136,w);for(const c of[.051,.162,.971])s.tube(...M(t,d-.053*r,c),.014,.038,b,7);for(let c=1;c<14;c++){const p=t+1.5*c/14;s.box(...M(p,d,.58),.011,.924,.011,t0(6182729,e(.68,1.09)))}}}const m=new w0({uniforms:l,side:lt,vertexColors:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      ${Ve}
      ${ct}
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
      ${It}
      ${Mo}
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
      }`}),n=s.mesh(i,m,!1);return n.frustumCulled=!1,a=>{const t=l.cartesian.value;n.visible=a.altitude<182&&Math.abs(t.x-112)<207&&Math.abs(t.y-684056)<202}}function ks(i,l){const s=[],e=[],o=[],b=[],w=u0(321375);function M(r,d,c,p,f){s.push(r.x,r.y,r.z),e.push(d.x,d.y,d.z),o.push(c,p,f)}function m(r,d,c,p=1){const f=new Ze(r.map(([T,S,u])=>U(T,u,-S))),h=f.getLength(),x=Math.min(63,Math.ceil(h*(p===1?11:6))+2),z=f.computeFrenetFrames(x,!1),v=f.getSpacedPoints(x),g=p===1?17:9,A=w(0,11.8);for(let T=0;T<=x;T++){const S=T/x,u=z.normals[T],k=z.binormals[T];let y=s.length/3;const R=(d+(c-d)*S)*(.979+.099*Math.sin(29*S+A)+w(-.04,.04)),P=[];for(let E=0;E<=g;E++){const F=E/g*Y,I=u.clone().multiplyScalar(Math.cos(F)).addScaledVector(k,Math.sin(F)),N=.095*Math.sin(F*4+.81*T)+.104*Math.sin(F*7+S*8+A),L=v[T].clone().addScaledVector(I,R*(1+N));if(M(L,I,A+E/g,h*S/(.159+6*d),0),P.push({p:L,n:I}),T<x&&E<g){const _=y+E;b.push(_,_+g+1,_+1,_+1,_+g+1,_+g+2)}}v[T].knots=P}for(const T of v)for(const{p:S,n:u}of T.knots)if(!(u.y<-.18||w()>.51+.61*u.y))for(let k=0;k<(p===1?9:3);k++){const y=S.clone().addScaledVector(u,-.008);y.x+=w(-.033,.033),y.z+=w(-.041,.041);const R=w(.0015,.0076),P=y.clone().addScaledVector(u,w(.011,.068));P.y+=w(-.051,.021),P.x+=w(-.023,.027);const E=s.length/3,F=w(.313,1.19);M(y,u,A,0,F*.4),M(P,u,A,1,F),M(y.add(U(R,.001,-R*.71)),u,A,0,F*.451),b.push(E,E+1,E+2)}}m([[118.03,56.92,14.65],[117.831,56.903,16.59],[117.519,57.079,17.96],[117.211,57.512,19.2],[117.321,58.123,23.89],[118.61,59.024,25.36]],.276,.102),m([[117.39,57.26,18.38],[116.75,58.42,18.71],[115.71,58.67,18.955],[115.3,58.98,19.57]],.096,.008,2),m([[117.29,57.449,19.11],[118.59,56.72,19.63],[118.956,54.5,20.212],[119.8,53.9,20.741]],.163,.019,2),m([[121.5,53.11,14],[121.77,53.64,16.91],[121.72,53.174,19.34],[121.951,52.814,22.71],[120.66,52.56,26.24]],.322,.065),m([[145.45,85.51,14.421],[144.47,85.52,15.492],[143.55,85.54,15.754],[143.02,85.382,15.391],[142.52,85.63,15.248],[141.889,85.442,15.03],[141.06,85.82,14.683]],.17,.063),m([[143.41,85.509,15.624],[143.641,85.127,16.497],[143.47,84.84,17.05],[142.941,84.64,17.456],[142.79,84.021,18.279]],.078,.021),m([[143.477,84.84,17.05],[143.163,84.704,16.772],[142.875,84.506,16.677],[142.51,84.083,16.323]],.046,.009,2),m([[142.27,85.55,15.145],[141.934,85.12,15.27],[141.168,85.35,15.396],[140.83,85.98,15.149]],.044,.011,2),m([[104.102,45.52,11.87],[103.696,44.61,12.89],[103.522,43.337,12.659],[103.972,42.493,12.461],[103.471,41.74,11.99]],.181,.098),m([[103.51,43.471,12.69],[104.036,43.481,13.212],[104.05,44.271,13.63],[104.22,45.14,13.693],[104.642,45.16,13.41]],.103,.037),m([[103.521,43.337,12.659],[103.41,42.873,12.973],[102.811,42.06,13.142],[102.371,41.812,13.99]],.071,.011,2);const n=new Ce;n.setIndex(b);for(const[r,d]of[["position",s],["normal",e],["basis",o]])n.setAttribute(r,new k0(d,3));const a=new w0({uniforms:l,side:lt,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    ${Ve}
    ${ct}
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
    ${It}
        ${Mo}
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
    }`}),t=new O0(n,a);return t.frustumCulled=!1,i.add(t),r=>{const{x:d,y:c}=l.cartesian.value;t.visible=r.altitude<103&&Math.abs(d-119)<105&&Math.abs(c-684058)<105}}function As(){const i=document.createElement("canvas");i.width=1024,i.height=1024;const l=i.getContext("2d"),s=u0(8991);function e(b,w,M){return"rgb("+Math.floor(b)+","+Math.floor(w)+","+Math.floor(M)+")"}for(const b of[-1,1])for(let w=0;w<63;w++){const M=(w+s(.1,.85))/64,n=208*((.173+.827*Math.pow(Math.sin(Math.PI*M),.53))*(.78+.69*(1-M)))*s(.84,1.1),a=s(-18,12),t=24+68*M+s(-7,9),r=907-854*M,d=s(.64,1.05);for(let c=0;c<31;c++){const p=c/31,f=1-p,h=256+b*n*p,x=r-t*p+a*p*f*4;for(const z of[-1,1]){const v=(8.7+2.1*z)*Math.pow(f,.27)*s(.69,1.14),g=d*s(.79,1.16);l.beginPath(),l.moveTo(h,x+z),l.quadraticCurveTo(h+b*2,x+v*z*.753,h+b*v*1.52,x+v*z),l.quadraticCurveTo(h+b*9.46,x+z*v*.47,h+b*5,x-1),l.fillStyle=e((187-39*z)*g,128+b*z*61,156*g+46*p),l.fill()}}l.beginPath(),l.moveTo(256,r),l.quadraticCurveTo(256+b*n*.5,r-.5*t+2*a,256+b*n,r-t),l.strokeStyle=e(214*d,112,170),l.lineWidth=2.46,l.stroke()}l.fillStyle=e(187,129,211),l.beginPath(),l.moveTo(249,1023),l.lineTo(256,21),l.lineTo(263,1023),l.fill();for(let b=0;b<109;b++){const w=s(-166,166),M=768+w*.428,m=s(14,569),n=s(-71,71),a=s(.353,1.03),t=s(1.81,6.53);l.beginPath(),l.moveTo(M-t,1024),l.bezierCurveTo(M+n,589,747+w,m+138,768+w,m),l.bezierCurveTo(747+w+t,m+138,M+n+t*1.28,589,M+t,1024),l.fillStyle=e(196*a,s(23,221),s(51,231)),l.fill()}const o=new vo(i);return o.anisotropy=2,o}function zs(i){const l=new bo,s=u0(i?719:463),e=[],o=[],b=[],w=i?9:15,M=i?4:10;for(let m=0;m<w;m++){const n=(m+.51)/w,a=m*2.39996+s(-.193,.193),t=(1-.87*n**3)*s(.821,1.221),r=i?.528:s(.153,.242)*(.79+.29*t),d=.91+.575*n,c=(1-n)*s(.914,1.22),p=s(-.61,.761),f=e.length/3;for(let h=0;h<=M;h++){const x=h/M,z=(.61*x*x+.42*x)*t,v=(i?-.16:.07)+x*d+Math.sin(x*Math.PI)*c*.54-c*x**3*.78,g=a+x*x*.179*p;for(let A=0;A<3;A++){const T=(A-1)*r,S=v+T*p+Math.abs(T)*(i?.37:-.27);if(e.push(Math.cos(g)*z-Math.sin(g)*T,S,Math.sin(g)*z+Math.cos(g)*T),o.push(.25*A+(i?.5:0),x,n),h<M&&A<2){const u=f+h*3+A;b.push(u,u+3,u+1,u+1,u+3,u+4)}}}}return l.setAttribute("position",new k0(e,3)),l.setAttribute("parts",new k0(o,3)),l.setIndex(b),l}const Ts=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Ve}
${ct}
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
}`,Rs=`
#include <common>
#include <logdepthbuf_pars_fragment>
${It}
    ${Mo}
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
}`;function x1(i,l,s){const e=zs(s),o=new Lt(new Float32Array(4*(s?681:212)),4);o.setUsage(Ie),e.setAttribute("plant",o);const b=new w0({uniforms:l,vertexShader:Ts,fragmentShader:Rs,defines:s?{SEDGE:1}:{},side:lt}),w=new O0(e,b);w.visible=w.frustumCulled=!1,w.renderOrder=49,i.add(w);let M=0;function m(a,t,r,d){M<o.count&&o.setXYZW(M++,a,t,r,d)}function n(){e.instanceCount=M,o.clearUpdateRanges(),M&&o.addUpdateRange(0,M*4),o.needsUpdate=!0,M=0}return{mesh:w,put:m,submit:n}}function Cs(i,l){const s={...l,blades:{value:As()}},e=x1(i,s,!1),o=x1(i,s,!0),b=u0(67315);for(let m=0;m<665;m++){const n=b(m<240?-9:-30,m<240?2:7),a=m%2?1:-1,r=.652+.14*Math.sin(4.41*n)+.204*Math.sin(n*2.07)+b(.159,1.37)**2*1.43;o.put(108+n,684041-ta(n)+a*r,b(.248,.657),b())}o.submit();let w,M;return m=>{const{x:n,y:a}=s.cartesian.value,t=m.altitude<863&&m.clearance<28;if(o.mesh.visible=t&&Math.abs(a-684041)<37&&Math.abs(n-101)<45,e.mesh.visible=t,!t)return;const r=Math.floor(n/3.59),d=Math.floor(a/3.59);if(w===r&&M===d)return;w=r,M=d;const c=(p,f,h,x)=>{Math.abs(p-n)<25&&Math.abs(f-a)<25&&e.put(p,f,h,x)};for(let p=r-6;p<=r+6;p++)for(let f=d-6;f<=d+6;f++){const h=u0(Math.imul(p,73856093)^Math.imul(f,19349663)),x=(p+h())*3.59,z=(f+h())*3.59;if(oa(x,z,!0))continue;const v=.217+.94*h()**2;c(x,z,v,h()),h()<.18&&c(x+.5,z-.64,v*.681,h())}c(141.69,684083.64,1.255,.119),c(144.41,684084.51,.777,.42),c(144.452,684085.724,.607,.521),c(141.413,684085.719,.327,.861),c(142.98,684082.31,1.09,.72),c(105.3,684039.24,1.34,.317),c(101.62,684041.02,1.49,.75),c(99.63,684045.45,1.313,.51),c(115.921,684058.2,.982,.212),c(104.37,684040.21,1.547,.696),c(102.231,684043.617,1.224,.94),e.submit()}}const aa=12,io=8,wt=je/io,b1=_e/io;function Es(i){const l=new Int16Array(wt*b1);for(let o=0,b=0;o<_e;o++){const w=(o>>3)*wt;for(let M=0;M<je;M+=io){let m=0;for(let a=0;a<io;a++)m=Math.max(m,i[b++]);const n=w+(M>>3);l[n]=Math.max(l[n],m)}}const s=new Uint16Array(J0.width);for(let o=0;o<s.length;o++)s[o]=J0.origin[0]+o/J0.scale[0]>>3;for(let o=0,b=je*_e;o<J0.height;o++){const w=(J0.origin[1]+o/J0.scale[1]>>3)*wt;for(let M=0;M<s.length;M++){const m=w+s[M];l[m]=Math.max(l[m],i[b++])}}const e=o=>1-Math.abs(o-2*Math.floor(o*.5)-1);return function(b,w,M){if(b>=me.west-M&&b<=me.west+J0.width*me.step+M&&w<=me.north+M&&w>=me.north-J0.height*me.step-M||Math.abs(b)<21100+M&&Math.abs(w-Go)<21100+M)return!0;b+=Wo,w+=Ho;const m=b*Math.PI/ot,n=w*Math.PI/ot,a=Bo+(m-Bo)*Oo,t=e(.5+b/ot+_1+.153*Math.sin(.8125*n+1.68*a)+.113*Math.sin(a*1.32-n*.5))*(je-1),r=e(.5+w/ot+N1+.148*Math.sin(.25*n-.89*a)-.053*Math.sin(1.75*n+2.28*a))*(_e-1),d=M*2.09*je/ot+2,c=M*1.74*_e/ot+2,p=Math.max(0,t-d>>3),f=Math.min(wt-1,t+d>>3),h=Math.max(0,r-c>>3),x=Math.min(b1-1,r+c>>3);for(let z=h;z<=x;z++)for(let v=p;v<=f;v++)if(l[z*wt+v]>=108)return!0;return!1}}function Ds(i,l,s,e,o,b){const w=aa,M=Math.ceil(s/w),m=w*w,n=new Lt(new Float32Array(2*M*M),2,!1,m);n.setUsage(Ie),i.setAttribute("tileOrigin",n);let a=1/0,t=1/0;const r=l*(w*.5+1),d=Math.SQRT2*r;return function(p,f){const h=Math.floor(p/l),x=Math.floor(f/l);if(h===a&&x===t)return;a=h,t=x;let z=0;for(let v=0;v<M;v++)for(let g=0;g<M;g++){const A=g*w-(s>>1),T=v*w-(s>>1),S=l*Math.hypot(A+w*.5,T+w*.5);S>o+d||S<e*.72-d||b((h+A+w*.5)*l,(x+T+w*.5)*l,r)&&n.setXY(z++,A,T)}i.instanceCount=z*m,z&&(n.needsUpdate=!0)}}function Ps(i,l,s,e,o,b,w,M=!1){function m(A){const T=new Lt(new Float32Array(s*s*2),2);return T.setUsage(Ie),A.setAttribute("trunkCell",T),T}const n=m(l),a=new bo;a.setIndex(l.index);for(const A of["normal","position","growth"])a.setAttribute(A,l.attributes[A]);const t=m(a),r=new go,d=new $0,c=new B0,p=new O1(c,M?7.89:b?5.7:20.5),f=(A,T,S)=>{A.instanceCount=S,T.clearUpdateRanges(),S&&T.addUpdateRange(0,2*S),T.needsUpdate=!0},h=new $0,x=new G0,z=new B0;let v=1/0;function g(A){const T=i.cartesian.value,S=Math.cos(T.x/Xe),u=i.mapEast.value,k=i.mapNorth.value,y=i.planetUp.value;if(d.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),h.equals(d)&&x.equals(T)&&z.equals(i.terrainBase.value)&&v===i.altitude.value)return;h.copy(d),x.copy(T),z.copy(i.terrainBase.value),v=i.altitude.value;const R=Math.floor(T.x/e)-s/2,P=Math.floor(T.y/e)-s/2;let E=0,F=0;r.setFromProjectionMatrix(d);const I=(o+1.1)**2;for(let N=0;N<s;N++)for(let L=0;L<s;L++){const _=R+L,V=P+N,C=Math.imul(_,1597334677),D=Math.imul(V,3812015801),q=Math.imul(_+V,2246822519),j=Math.imul(D^C>>>16,3266489917),O=Math.imul(q^D>>>16,668265263),G=Math.imul(C^q>>>16,198491317),Z=(Math.imul(j^G>>>13,2246822519)>>>0)/4294967295,Q=(Math.imul(O^j>>>13,2246822519)>>>0)/4294967295,W=(_+Z)*e,$=(V+Q)*e,o0=W-T.x,p0=$-T.y;if(o0*o0+p0*p0>I||oa(W,$,b||M))continue;const c0=Vo(w,W,$);c0<-1.5||c0>(b?932:1217)||M&&(c0<-.54||c0>23.4||Z<.46)||(b||t.setXY(F++,_,V),c.copy(i.terrainBase.value).addScaledVector(u,o0).addScaledVector(k,p0*S).addScaledVector(y,c0-i.altitude.value+(M?3.2:b?1.2:8)),r.intersectsSphere(p)&&n.setXY(E++,_,V))}f(l,n,E),b||f(a,t,F)}return{caster:a,select:g}}function Fs(){const i=document.createElement("canvas"),l=i.getContext("2d"),s=256;i.width=s*4,i.height=s*2;const e=u0(7133),o=(m,n,a)=>"rgb("+Math.round(m*255)+","+Math.round(n*255)+","+Math.round(a*255)+")";function b(m,n,a,t,r,d){l.strokeStyle=d,l.lineWidth=r,l.beginPath(),l.moveTo(m,n),l.lineTo(a,t),l.stroke()}function w(m,n,a,t,r,d){l.fillStyle=d,l.beginPath(),l.ellipse(m,n,a,t,r,0,Y),l.fill()}for(let m=0;m<8;m++){if(l.setTransform(1,0,0,1,m%4*s,Math.floor(m/4)*s),l.save(),l.beginPath(),l.rect(1,1,s-2,s-2),l.clip(),m<5){const n=m>1,a=e(-14,14),t=d=>128+a*(1-d/249)+Math.sin(d*.052)*2.12;for(let d=244;d>22;d-=4)b(t(d),d,t(d-5),d-5,.6+d*.022,o(.13,.26,.64));const r=[];for(let d=0;d<108;d++){const c=(d+.5)/108,p=d*2.399,f=21+c*(n?187:156),h=e(.44,1)*(n?86*c**.76:87*Math.sin(c*2.96)**.66),x=t(f)+h*Math.cos(p),z=h*Math.sin(p);b(t(f+28),f+28,x,f,e(1,2.5),o(.17,.32,.47)),r.push({x,y:f,z,r:h,a:p})}r.sort((d,c)=>d.z-c.z);for(const{x:d,y:c,z:p,a:f}of r){const h=e(.62,1.23)*(n?8:16),x=e(.58,.88)*(1-c*.0021)+p*.0014,z=Math.cos(f);w(d,c,h,h*.81,.12,o(.46*x,.5+.32*z,0));for(let v=0;v<115;v++){const g=e(0,Y),A=e(.06,1.45)*Math.cos(g),T=e(.03,1.27)*Math.sin(g),S=d+A*h*1.24,u=c+T*h+(n?A*z*3.8:0),k=e(.61,1.3)*x*(.89-.59*T);w(S,u,e(.7,4.4),e(.63,2.64),g,o(k,.5+z*.25+A*.21,e(0,.16)))}}}else for(let n=0;n<234;n++){const a=e(-1,1),t=128+e(-42,42),r=e(70,218)*(1-.35*Math.abs(a)),d=.47+n/421;let c=t,p=249;for(let f=1;f<=7;f++){const h=f/7,x=t+a*(24*h+65*h*h)+12*h,z=249-h*r+Math.abs(a)*h*h*e(9,26);b(c,p,x,z,e(1.5,4.4)*(1.07-h*.92),o(d*(.23+.82*h),.5+a*.35,.29+e(0,.32))),c=x,p=z}m>5&&n%10===0&&w(c,p,2,e(7,15),a*.41,o(.93,.53,.94))}l.restore()}const M=new vo(i);return M.anisotropy=2,M}const Ls=`
#include <common>
#include <logdepthbuf_pars_vertex>
${Ve}
${ct}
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
    const int batch=${aa};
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
}`,qs=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D atlas;
varying vec3 world;
#ifndef CAST
  ${It}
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
}`;function Us(i,l,s){const e=xs(l),o=Es(s),b=Ss(i,l),w=ks(i,l),M=Cs(i,l),m={value:Fs()},n={value:gs()},a=[];function t(A,T,S,u,k,y){const R=new bo,P=A==="SHRUB",E=A==="STRAND",F=A==="GROVE"||P||E;if(F)ys(R,P,E);else if(A==="STONE"){const C=new Wa(1,0),D=C.attributes.position,q=[],j=[];for(let O=0;O<D.count;O++){const G=[D.getX(O),D.getY(O),D.getZ(O)];let Z=j.findIndex(Q=>Q.every((W,$)=>W===G[$]));Z<0&&(Z=j.push(G)-1),q.push(Z)}R.setAttribute("position",new k0(j.flat(),3)),R.setIndex(q),C.dispose()}else R.setAttribute("position",new k0([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),R.setIndex([0,1,2,0,2,3]);R.instanceCount=S*S;const I={...l,...e.uniforms,atlas:m,leafMap:n,belt:{value:new _t(T,S,u,k)}},N=new w0({uniforms:I,defines:E?{GROVE:1,STRAND:1}:P?{SHRUB:1,GROVE:1}:{[A]:1},side:F?lt:W1,vertexShader:Ls,fragmentShader:qs}),L=new O0(R,N);L.frustumCulled=!1,L.renderOrder=50,i.add(L);const _=["FOREST","BANK","GRASS"].includes(A)?Ds(R,T,S,T<5?0:u,k,o):null,V=F?Ps(l,R,S,T,k,P,s,E):null;return a.push({stand:L,ceiling:y,type:A,submit:_,list:V}),{stand:L,list:V}}t("GRASS",.336,236,0,39,66),t("STONE",.142,164,0,11.44,24);const{stand:r}=t("BANK",1.741,152,19,128,138),{stand:d,list:c}=t("SHRUB",2.11,26,0,26,930),{stand:p,list:f}=t("GROVE",4.5,20,0,43,1350),h=({material:A})=>new w0({uniforms:A.uniforms,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:A.side,defines:{...A.defines,CAST:1}}),x=h(p),z=t("STRAND",5.61,20,0,49,75);z.caster=h(z.stand);const v=ws(l,p,x,f.caster,z),{stand:g}=t("FOREST",4.5,238,44,523,1400);return t("FOREST",8.1,265,408,1052,2020),t("FOREST",12.5,251,855,1555,2980),{draw(A,T){a.some(({stand:S})=>S.visible)&&e.refresh(A),p.visible&&f.select(T),d.visible&&c.select(T),z.stand.visible&&z.list.select(T),v(A)},trees:a.filter(A=>A.type==="FOREST"||A.type==="BANK").map(A=>A.stand),update(A){b(A),w(A),M(A);for(const{stand:T,ceiling:S,submit:u}of a)T.visible=A.altitude<S,T.visible&&u&&(u(l.cartesian.value.x,l.cartesian.value.y),T.visible=T.geometry.instanceCount>0);r.visible&&=A.clearance<119,d.visible&&=A.clearance<52,z.stand.visible&&=A.clearance<67,p.visible&&=A.clearance<89,g.material.uniforms.belt.value.z=p.visible?41:0}}}const we=18;function g1(i,l){const s=[];for(let e=-3;e<=12;e++){const o=4*2**e;let b=1;e>=3&&e<=5&&(b=2),l&&e===2&&(b=2),l&&e>=3&&e<=5&&(b=4),e===6&&(b=l?4:2),e===7&&l&&(b=2),i&&(b=Math.max(1,b/2));const w=o/b;s.push({step:w,extent:72*o,side:72*b/we})}return s}function sa(i,l=!1){const s=g1(l,!1),e=g1(l,!0),o=new bo,b=[],w=[];for(let c=0;c<=we;c++)for(let p=0;p<=we;p++){const f=c*(we+1)+p;b.push(p,c,0),p<we&&c<we&&w.push(f,f+1,f+we+1,f+we+1,f+1,f+we+2)}o.setAttribute("position",new k0(b,3)),o.setIndex(w);const M=e.reduce((c,p)=>c+4*p.side*p.side,0),m=new Lt(new Float32Array(M*4),4);m.setUsage(Ie);const n=new Lt(new Float32Array(M),1);n.setUsage(Ie),o.setAttribute("region",m),o.setAttribute("band",n),o.instanceCount=0;const a=new $0,t=new go,r=Array.from({length:4},()=>new B0);function d(c){c.updateMatrixWorld();const p=c.fov<34?e:s;a.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),t.setFromProjectionMatrix(a);const f=i.altitude.value,h=i.terrainBase.value,x=i.cartesian.value,z=i.planetUp.value,v=Math.cos(x.x/Xe);for(let u=0;u<4;u++){const k=t.planes[u],y=k.normal,R=y.dot(z);r[u].set(y.dot(i.mapEast.value),y.dot(i.mapNorth.value)*v,k.distanceToPoint(h)-f*R+Math.max(0,R*4320))}const g=i.craftHeight.value,A=g>47400?10:g>6200?7:g>1020?5:g>150?3:0,T=Math.sqrt(2*Math.max(f,0)*51e4)+93e3;let S=0;for(let u=A;u<p.length;u++){const{step:k,extent:y,side:R}=p[u],P=we*k,E=u===A?0:R/2,F=p[u+1]?.step??k,I=P*.72+F*1.56+y*.014+2.4*y*y/Xe;for(let N=-R;N<R;N++)for(let L=-R;L<R;L++){if(L>=-E&&L<E&&N>=-E&&N<E)continue;const _=(L+.5)*P,V=(N+.5)*P;let C=0;for(;C<4;C++){const D=r[C];if(D.x*_+D.y*V+D.z<-I)break}C<4||(m.setXYZW(S,L*P,N*P,k,F),n.setX(S++,y))}if(y>=T)break}o.instanceCount=S;for(const u of[m,n])u.clearUpdateRanges(),S&&u.addUpdateRange(0,S*u.itemSize),u.needsUpdate=!0}return{geometry:o,prepare:d}}function js(i,l,s){const e=new H1,o=new B0,b=new X0(1,1,{generateMipmaps:!0,minFilter:mo}),w=new xo,M=new G0,m=new i1,n=new w0({vertexShader:l.material.vertexShader,fragmentShader:l.material.fragmentShader,defines:{REFLECTION:1},uniforms:i}),a=sa(i,!0),t=new O0(a.geometry,n);t.frustumCulled=!1,m.add(t);const r=s.map(v=>{const g=new O0(v.geometry,v.material);return g.frustumCulled=!1,g.renderOrder=v.renderOrder,m.add(g),g}),d=new $0,c=new $0,p=new G0,f=new B0,h=new _t;let x=-1/0,z;return function(g,A){const{planetUp:T,terrainBase:S,altitude:u,waterView:k,mirrorVP:y,mirrorGain:R}=i,P=T.value,E=u.value+o.subVectors(A.position,S.value).dot(P);if(R.value=1-i0.smoothstep(E,900,2650),!R.value||E<0)return;g.getDrawingBufferSize(M);const F=Math.min(.41,Math.sqrt(357e3/(M.x*M.y))),I=Math.ceil(M.x*F),N=Math.ceil(M.y*F),L=i.terrainTime.value;if(L>=x&&L-x<1/30&&I===b.width&&N===b.height&&z===E&&d.equals(A.matrixWorld)&&c.equals(A.projectionMatrix)&&p.equals(i.cartesian.value)&&f.equals(i.solar.value)&&h.equals(i.climate.value))return;x=L,z=E,d.copy(A.matrixWorld),c.copy(A.projectionMatrix),f.copy(i.solar.value),p.copy(i.cartesian.value),h.copy(i.climate.value),b.setSize(I,N),e.position.copy(A.position).addScaledVector(P,-2*E),e.up.set(0,1,0).applyQuaternion(A.quaternion).reflect(P),e.lookAt(A.getWorldDirection(o).reflect(P).add(e.position)),e.aspect=A.aspect,e.fov=2*Math.atan(Math.tan(A.fov*Math.PI/360)*1.14)*180/Math.PI,e.near=.5,e.far=A.far,e.updateProjectionMatrix(),e.updateMatrixWorld(),a.prepare(e),y.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),g.getClearColor(w);const _=g.getClearAlpha();g.setRenderTarget(b),g.setClearColor(0,0),g.clear();for(let V=0;V<r.length;V++)r[V].visible=E<444&&s[V].visible;g.render(m,e),g.setRenderTarget(null),g.setClearColor(w,_),k.value=b.texture}}const _s=`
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
`,Ns=`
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
`,na=Ve+ct+_s+`
varying vec3 point;
varying vec2 patchXY;
varying vec4 slopeJacobian;
varying float sunVis;
`,Is=`
#include <common>
#include <logdepthbuf_pars_vertex>
`+na+`
attribute vec4 region;
attribute float band;
${Q1}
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
}`,Vs=`
#include <common>
#include <logdepthbuf_pars_fragment>
`+na+`
uniform sampler2D cliff,grain,moss,river,pebbles,ortho,leafNormals;
uniform vec3 planeDir;
uniform float craftHeight;
float heightTex(vec2 uv,float l){return reliefAt(uv,l)*1.28;}
${Ns}
${It}
${So}
${Ms}
${J1}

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
}`;function Bs(i,l,s,e){const[o,b,w,M,m,n,a,t,r,d,c]=e;for(const R of e)R.wrapS=R.wrapT=bt,R.anisotropy=R===M||R===m?4:2;n.wrapS=n.wrapT=v1,n.flipY=!1,n.needsUpdate=!0,r.flipY=!1,r.needsUpdate=!0,c.flipY=!1,c.needsUpdate=!0;const p=new Uint16Array(s.length),f=new Uint16Array(4608);for(let R=0;R<f.length;R++)f[R]=Ha.toHalfFloat(R-512);for(let R=0;R<s.length;R++)p[R]=f[s[R]+512];function h(R,P,E,F=1){const I=F===1?new ho(R,P,E):new Ga(R,P,E,F);return I.format=po,I.type=gt,I.wrapS=I.wrapT=v1,I.generateMipmaps=!0,I.magFilter=n1,I.minFilter=mo,I.needsUpdate=!0,I}const x=h(p.subarray(0,je*_e),je,_e),z=h(p.subarray(je*_e),J0.width,J0.height,2),v={...l,vegetation:{value:n},ortho:{value:r},leafNormals:{value:d},seaSlope:{value:c},cliff:{value:o},barkMap:{value:a},barkNormal:{value:t},grain:{value:b},moss:{value:w},heights:{value:x},contours:{value:z},river:{value:M},pebbles:{value:m},craftHeight:{value:0},groveVP:{value:new $0},mapGain:{value:0},shadeMap:{value:null},waterView:{value:null},mirrorVP:{value:new $0},mirrorGain:{value:0}},g=new w0({uniforms:v,vertexShader:Is,fragmentShader:Vs}),A=sa(v),T=new O0(A.geometry,g);T.frustumCulled=!1,T.renderOrder=48,i.add(T);const S=Us(i,v,s);function u(R){S.update(R),v.craftHeight.value=R.clearance}const k=js(v,T,S.trees);function y(R,P){A.prepare(P),S.draw(R,P),k(R,P)}return{update:u,uniforms:v,mesh:T,reflect:y}}const Os=""+new URL("rings-r9Yon9Wt.bin",import.meta.url).href,Ws=""+new URL("ranges-DQtuyYQu.gz",import.meta.url).href,Hs=""+new URL("irradiance-tKdsZq3A.gz",import.meta.url).href;function ra(i,l,s){const e=new Set,o=[],b=i.children.map(w=>[w]);b.push(l.children.filter(w=>w!==s),[s]);for(const w of b){const M=[];for(const m of w)m.traverse(n=>{!n.isMesh||!n.castShadow||e.has(n.geometry)||(e.add(n.geometry),M.push(n))});M.length&&o.push(M)}return o}function Gs(i,l,s,e){const o=new Uint8Array(e),b=ra(i,l,s).flat().map(m=>m.geometry);if(b.reduce((m,n)=>m+n.attributes.position.count,0)!==o.length){console.warn("Geometry changed. Run npm run bake to update the baked visibility.");return}let M=0;for(const m of b){const n=new Uint8Array(m.attributes.position.count);for(let a=0;a<n.length;a++)n[a]=255-o[M++];m.setAttribute("cover",new l1(n,1,!0))}}function Ks(i,l,s,e){const o=ra(i,l,s).at(-1);if(o.reduce((M,m)=>M+m.geometry.attributes.position.count*4,0)!==e.byteLength)throw Error("Cockpit geometry changed. Run npm run bake.");let w=0;for(const{geometry:M}of o){const m=M.attributes.position.count*4;M.setAttribute("aperture",new l1(new Uint8Array(e,w,m),4,!0)),w+=m}}function $s(i){const l=new Set,s=[];for(const e of i.children){const o=[];e.traverse(b=>{!b.isMesh||!b.castShadow||l.has(b.geometry)||(l.add(b.geometry),o.push(b))}),o.length&&s.push({root:e,meshes:o})}return s}function Ys(i,l){const s=new Uint8Array(l);let e=0;const o=$s(i).flatMap(w=>w.meshes);if(o.reduce((w,M)=>w+M.geometry.attributes.position.count*3,0)!==s.length)throw Error("Rebuild the yard light field with npm run bake");for(const{geometry:w}of o){const M=e+w.attributes.position.count*3;w.setAttribute("electric",new l1(s.subarray(e,M),3,!0)),e=M}}const Xs=""+new URL("daylight-BkCtX89q.gz",import.meta.url).href,Zs=""+new URL("visibility-BNDoXAyA.bin",import.meta.url).href,Qs=""+new URL("visibility-BOpFmJFO.gz",import.meta.url).href,Js=new Set(["battle","reset","takeover","camera","hud","help","pause","resume","close","escape","fullscreen","sound","finish","regroup"]),T0=i=>document.querySelector(i);function en(i,l,s,e,o,b){const w=document.body.dataset.demo==="chase",M=T0("#speed"),m=T0(".assist"),n=T0("#boost"),a=T0(".ruler i"),t=T0("#reticle"),r=T0("#panel"),d=T0("#hud"),c=T0("#regroup"),p=T0("#mode"),f=T0('[data-hold="ShiftLeft"]'),h=T0('[data-hold="Space"]'),x=U(),z=T0("#phase"),v=T0("#height"),g=T0("#trip"),A=T0(".assist b"),T=T0("#lever");let S=-1,u=-1,k=-1,y=-1,R=-1,P=0;function E(D){R=Ot.indexOf(D),S=yt.indexOf(D),u=Gt.indexOf(D),k=Ht.indexOf(D),y=Wt.indexOf(D),Ea(i,D),o(),l.reset(),N()}let F="",I=!1;function N(D=""){if(!D&&i.battle&&b.readout?.complete)return L("reset");e.reset(),F=D,r.hidden=!D,r.classList.toggle("pause",D==="pause"||D==="finish"),r.classList.toggle("finished",D==="finish"),T0("#headline").textContent=D==="finish"?"Chase complete":D==="pause"?"Flight paused":"Flight controls",D==="finish"&&(T0("#result").textContent=b.readout.eliminations+" personal kills  ·  "+b.readout.enemies+" escaped"),T0(".resume").firstChild.textContent=D==="finish"?"Fly again ":"Resume flight "}function L(D){if(w&&!Js.has(D))return;if(D==="regroup"&&i.battle&&!F){b.readout.join(i),e.reset(),o(),l.reset();return}if(D==="finish")return N("finish");if(F==="finish"&&["help","pause","resume","escape","close"].includes(D)&&(D="reset"),D==="battle"||D==="reset"&&i.battle){R=y=k=u=S=-1,b.start(),o(),l.reset(),N();return}if(D==="dock"&&(D="reset"),D==="survey"){l.survey();return}if(D==="dim"||D==="bright"){i.ev=Math.min(5,Math.max(-4,i.ev+(D==="bright"?.333:-.333)));return}if(D==="light"){P=(P+1)%3;return}if(D==="formation"){E(Ot[(R+1)%Ot.length]),l.crewView(R);return}if(D==="weather")return E(Wt[(y+1)%Wt.length]);if(D==="worksite")return E(Ht[(k+1)%Ht.length]);if(D==="trees")return E(Gt[(u+1)%Gt.length]);if(D==="previousView"||D==="nextView"){const j=D==="previousView"?-1:1,O=S<0?j>0?-1:0:S;return E(yt[(O+j+yt.length)%yt.length])}if(m1[D])return E(m1[D]);if(D==="takeover"&&!F){i.guided&&e.neutral(),i.guided=!1;return}if(D==="descent"&&i.guided){F&&N(),i.guided=!1,e.reset();return}const q={descent:0,fire:87,mountains:153,soundings:180}[D];if(q!==void 0){R=y=k=u=S=-1,i.reset(),i.guided=!0;for(let j=0;j<q*120;j++)i.step(1/120,$o);o(),l.reset(),N();return}if(D==="sound"){const j=s.toggle();T0('.tools [data-do="sound"]').setAttribute("aria-pressed",String(j)),V(T0("#sound-state"),j?"On":"Off")}D==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})),D==="hud"&&(I=!I,d.hidden=I,V(T0("#hud-state"),I?"Off":"On")),D==="reset"&&(R=y=k=u=S=-1,i.reset(),o(),l.reset(),N()),D==="help"&&N(F==="help"?"":"help"),(D==="pause"||D==="escape")&&N(F?"":"pause"),(D==="resume"||D==="close")&&N(),F||(D==="camera"&&l.toggle(),D==="wrist"&&l.insertView(),D==="consoles"&&l.consoleView(),D==="wing"&&l.inspect(),D==="crew"&&(l.crewView(),o()),D==="assist"&&!i.battle&&(i.guided=!1,i.assist=!i.assist))}for(const D of document.querySelectorAll("[data-do]"))D.addEventListener("click",()=>{L(D.dataset.do),D.blur()});r.addEventListener("click",D=>{D.target===r&&N()}),document.fullscreenEnabled||(T0('[data-do="fullscreen"]').hidden=!0);const _={value:-1,mode:!1};function V(D,q){D&&D.textContent!==q&&(D.textContent=q)}function C(D,q){if(I)return;const j=Math.round(i.velocity.length());j!==_.value&&(M.textContent=String(j).padStart(3,"0"),_.value=j);const O=i.battle?i.lever:j/(Ca+4998*i.travel),G=Math.max(0,Math.min(100,Math.round(100*O)))+"%";a.style.width!==G&&(a.style.width=G);const Z=i.altitude,Q=i.clearance,W=i.guided;c.hidden=!i.battle||b.readout.offset<960,V(p,i.battle?i.jet?"JET":"SPACE":""),V(f,i.jet?"Airbrake":"Drift"),V(h,i.jet?"Burn":"Boost");const $=i.battle?b.readout.phase:i.range<13e3?"ORBITAL SHIPYARD":Z>58500?"ORBITAL TRANSFER":i.heat>.22?"ATMOSPHERIC ENTRY":Z>6900?"UPPER ATMOSPHERE":Z>900?"ALPINE RANGE":"LOW ALTITUDE",o0=Math.max(0,Math.ceil(180-i.routeTime)),p0=Math.floor(o0/60)+"∶"+String(o0%60).padStart(2,"0");V(A,i.assist?"ON":"OFF"),m?.classList.toggle("free",!i.assist),V(T,i.battle?"THR  "+Math.round(i.lever*100)+"%":"");const c0=R>=0?"FORMATION  "+(R+1)+" / "+Ot.length:y>=0?"WEATHER  "+(y+1)+" / "+Wt.length:k>=0?"LABORATORY  "+(k+1)+" / "+Ht.length:u>=0?"WOODLAND  "+(u+1)+" / "+Gt.length:"SURVEY  "+String(S+1).padStart(2,"0")+" / "+yt.length;V(z,l.panel?.toUpperCase()||(i.lens?c0:$)),V(g,W?"Manual":"Descent"),document.body.classList.toggle("guided",W),v.hidden=!i.departed;const E0=Q>5e3?(Z/1e3).toFixed(1)+" KM ASL":Math.max(0,Math.round(Q))+" M AGL";V(v,i.lens&&l.nose?Math.round(D.fov)+"°   "+(i.ev>=0?"+":"")+i.ev.toFixed(1)+" EV":W&&o0?p0+"  /  "+E0:E0),V(n,i.airbrake?"BRAKE":i.drifting?"DRIFT":i.boost>.1?i.jet?"BURN":"BOOST":i.heat>.25?"HOT":"BOOST");const B=q>.72;B!==_.mode&&(document.body.classList.toggle("cabin",B),_.mode=B),n.style.opacity=String(i.airbrake||i.drifting||i.heat>.25?1:Math.min(i.boost*1.6,1));const{pointer:K,orbit:H}=e.look;let X=0,e0=0,m0=!F&&!H&&!l.wing&&!l.nose&&!l.panel;if(K&&!W)X=K.x,e0=K.y;else if(i.departed||q>.01){x.set(0,0,-1).applyQuaternion(i.orientation).transformDirection(D.matrixWorldInverse),m0&&=x.z<-.1&&!B,x.applyMatrix4(D.projectionMatrix);const Y0=Math.max(q,l.aligned)**3;X=x.x*Y0,e0=x.y*Y0}t.style.visibility=m0?"visible":"hidden",m0&&(_.x!==X||_.y!==e0)&&(t.style.transform=`translate3d(${X*50}vw, ${-e0*50}dvh, 0) translate(-50%, -50%)`,_.x=X,_.y=e0)}return{run:L,update:C,get reading(){return P===0?0:P===1?1:.24},get paused(){return!!F}}}const lo=U(0,-19.977,4),ia=new q0().setFromAxisAngle(U(.274,.288,.917).normalize(),-.246).multiply(new q0(-.236,-.012,.067,.969).normalize()),Jt=U(0,-50,-15),co=(i,l,s)=>U(i,l,s).sub(lo).applyQuaternion(ia).add(lo).add(Jt),x0=14605523,r0=10922409,s0=5396314,Z0=1513242,Me=12025381,ie=Math.PI/2,Q0=[-1,1];function tn(i,l,s,e,o){const w=lo.clone().add(Jt).clone().lerp(co(0,-20.66,4),.5),M=Jt.length();i(...lo.toArray(),new q0().setFromUnitVectors(U(0,0,1),Jt.clone().normalize()),()=>{for(const n of[0,M])o.tube(0,0,n,1.267,.57,s0,20),s.tube(0,0,n+.28,1.405,.13,r0,24);for(let n=0;n<4;n++)i(0,0,0,[0,0,n*ie],()=>{s.tube(-.764,.764,M*.5,.089,M,r0,8),s.tube(-.512,.578,M*.5,.072,M,n%2?x0:Me,6);for(let a=0;a<20;a++){const t=(a%2?1:-1)*.747,r=a*M/20;s.beam([t,.764,r],[-t,.764,r+M/20],.099,r0),s.box(0,.761,r,1.63,.12,.19,a%3?s0:r0),a%5===2&&e.box(.02,.772,r+.73,1.37,.45,1.39,n%3?x0:s0)}});o.tube(0,0,M/2,.427,M,s0,12)}),e.barrel(w.x,w.y,Array.from({length:15},(n,a)=>{const t=Math.PI*.97*(a/14-.5);return[w.z+1.76*Math.sin(t),1.76*Math.cos(t)]}),x0,32,!0);const m=co(0,0,0);i(...m.toArray(),ia,()=>on(i,l,s,e,o))}function on(i,l,s,e,o){const b=u0(147038);function w(n,a){o.barrel(0,0,[[n-.51,a],[n-.421,a+.021],[n-.388,a+.021],[n-.305,a],[n-.092,a*.71],[n+.023,a*.63]],r0,48,!0);for(let t=0;t<12;t++)i(0,0,0,[0,0,Y*t/12],()=>{s.beam([0,a,n-.32],[0,.67*a,n+.046],.053,s0,.097);for(const r of[-.064,.043])s.tube(.123,.98*a,n-.28+r,.033,.33,Me,6);s.box(0,.895*a,n-.184,.21,.193,.132,t%3?r0:Z0,[-.35,0,0]),s.tube(0,.614*a,n+.057,.053,.115,s0,7)});o.barrel(0,0,[[n,.641*a],[n+.09,.639*a],[n+.18,.56*a],[n+.297,.56*a],[n+.301,.511*a],[n+.18,.518*a]],s0,40),s.tube(0,0,n+.114,.511*a,.105,r0,40),s.tube(0,0,n+.153,.48*a,.051,s0,40),o.tube(0,0,n+.163,.454*a,.063,r0,40);for(const t of Q0)s.box(t*.352*a,.06,n+.223,.1,.44,.087,Me)}function M(n,a,t,r,d){for(let c=0;c<r;c++)i(0,0,0,[0,0,Y*c/r+ie],()=>{for(let p=0;p<t;p++){if((p+c+d)%4===1)continue;const f=(p+.5-t*.5)*a/t,h=.31*a/t;for(const x of Q0)s.box(0,n+.018,f+h*x,.104,.072,.091,s0);s.hose([[0,n+.036,f-h],[0,n+.107,f-h],[0,n+.139,f-h+.041],[0,n+.138,f+h-.056],[0,n+.117,f+h],[0,n+.042,f+h]],.026,(c+p)%5?Me:x0,5,8)}})}i(0,-25.89,4,[ie,0,0],()=>{o.barrel(0,0,[[-5.96,1.05],[-5.49,1.48],[-5.13,1.89],[-4.89,2.12],[4.94,2.12],[5.18,2.03]],s0,48,!0),l.coat(()=>Ko(l,2.151,-4.9,4.99,12238529,6),.5),M(2.158,9.8,6,8,1),w(5.471,2.15);for(let n=0;n<8;n++){const a=2.104*Math.cos(n*Y/8),t=2.104*Math.sin(n*Y/8);s.tube(a,t,5.071,.079,.267,r0,9)}for(let n=0;n<3;n++){const a=.81+n*.174;s.hose([[a,-1.21,-5.48],[a,-1.98,-4.66],[a,-2.089,-3.48],[a,-2.033,1.6],[a,-2.157,3.21],[a,-2.014,4.78],[.845,-1.23,5.43]],.076,n===1?Me:s0,6,20)}for(let n=0;n<8;n++){const a=n*1.241-4.42;s.box(.991,-1.97,a,.69,.36,.112,r0,[0,0,.046]),o.box(-1.71,-1.39,a,.613,.416,1.16,n%4?s0:x0,[0,0,.673])}for(const n of Q0)i(n*2.14,0,-.614,[0,n*ie,0],()=>{s.tube(0,0,.027,.449,.176,s0,28),s.tube(0,0,.119,.338,.107,r0,24),s.tube(0,0,.166,.292,.049,Z0,24);for(let a=0;a<8;a++)s.tube(.382*Math.cos(a*Y/8),.382*Math.sin(a*Y/8),.128,.03,.051,x0,8)})}),i(0,-28.339,8.362,[0,0,.025],()=>{o.barrel(0,0,[[-2.797,1.32],[-2.316,1.37],[-2.145,1.797],[-1.886,2.04],[1.613,2.04],[1.81,2.017]],s0,48,!0),l.coat(()=>Ko(l,2.073,-1.729,1.713,12041926,2),.564);const a=[[-.016,0],[-.01,.012],[0,.014],[.01,.012],[.016,0]],t=(r,d,c)=>U(Math.cos(r)*(2.073+c),Math.sin(r)*(2.073+c),d);for(let r=0;r<16;r++){const d=Y*r/16,c=(r+12)%16;if(!(c===3||c===11))for(const p of Q0){const f=p*.839;for(const h of[-.625,-.448,.421,.627]){const x=a.map(([z,v])=>Array.from({length:7},(g,A)=>t(d+.027+A*.056,f+h+z,.0058+v)));s.surface(x,10398904,!1,!1)}for(const h of[.027,.187,.36]){const x=[-.67,-.625,0,.625,.67].map((z,v)=>a.map(([g,A])=>t(d+h+g/2.073,f+z,v===0||v===4?.003:.008+A)));s.surface(x,h===.187?11449791:8753564,!1,!1)}if(r%3!==2){const h=d+.25,x=t(h,f+p*.284,.012);s.box(...x.toArray(),.017,.154,.047,1514274,[0,0,h]);for(let z=0;z<5;z++){const v=t(h+.012*z-.024,f+p*.284,.022);s.box(...v.toArray(),.004,.013,z%2?.021:.013,11443068,[0,0,h])}}}}M(2.073,3.41,2,16,2);for(let r=0;r<16;r++)i(0,0,0,[0,0,Y*r/16],()=>{for(let d of Q0)o.box(0,2.073-.006,d*1.812,.801,.153,.215,r0),s.box(.205,2.073+.075,d*1.81,.142,.009,.061,Z0),s.box(-.21,2.073+.067,d*1.811,.059,.037,.09,s0);if(s.box(.392,2.073-.011,1.972,.044,.065,.452,s0),r===7){for(const d of Q0)e.box(.006,2.073-.02,.984*d,.421,.164,.482,x0,[.07*d,-.061,.018]),s.box(-.192,2.073+.06,.976*d,.083,.036,.39,r0),s.tube(.077,2.073+.083,1.129*d,.042,.082,s0,8,[ie,0,0]);for(const d of[.074,.122])s.hose([[d,2.073+.049,-.98],[d+.053,2.073+.164,-.72],[d+.028,2.073+.191,-.44],[d,2.073+.18,.35],[d+.009,2.073+.148,.726],[d,2.073+.081,.96]],.019,s0,5)}else r%4===3&&(s.box(0,2.073+.027,0,.248,.136,.526,r0),i(0,2.073+.188,0,[-ie,0,0],()=>{s.tube(0,0,0,.277,.29,s0,20),s.tube(0,0,.158,.22,.068,Z0,20),s.tube(0,0,.219,.071,.128,s0,12),s.box(0,.019,.287,.104,.043,.072,Me,[.211,.013,.136]);for(let d=0;d<5;d++){const c=Y*d/5+.158;s.tube(Math.sin(c)*.251,Math.cos(c)*.251,.163,.021,.064,x0,6)}for(let d=0;d<5;d++)s.tube(.154*Math.sin(d*Y/5),.154*Math.cos(d*Y/5),.205,.02,.078,r0,6)}))});o.barrel(0,0,[[1.88,2.058],[2.395,2.096],[2.403,2.039],[1.883,2.027]],(r,d)=>d>=42&&d<=47||d===8||d===9?null:r===1?x0:r0,64);for(let r=0;r<40;r++)r>=26&&r<=30||i(0,0,0,[0,0,r*Y/40],()=>{s.tube(0,2.104,2.246,.019,.064,Z0,6,[ie,0,0]),r%6===1&&s.box(.101,2.12,2.126,.071,.048,.202,s0)});for(let r of Q0){const d=r>0?1.51:-1.17;e.box(1.032,-1.866,d,.369,.266,.623,x0,[.132,-.271,.517]),s.hose([[.841,-1.89,d+.163],[.892,-2.156,d+.312],[1.179,-2.064,d+.273],[1.335,-1.749,d-.009],[1.414,-1.624,d-.214]],.037,r0)}o.barrel(0,0,[[1.781,2.052],[1.91,1.916],[2.195,1.36],[2.349,.854],[2.39,.667]],(r,d)=>d%4===0?s0:r0,36,!0);for(let r=0;r<16;r++){const d=r*Y/16;i(0,0,0,[0,0,d],()=>{s.beam([0,.786,2.407],[0,1.964,1.887],.05,s0,.074),!(r===0||r===4||r===9||r===12)&&(o.box(0,1.942,2.125,.621,.094,.467,s0),s.box(.376,1.928,2.1,.062,.124,.477,s0),s.box(.273,1.994,2.254,.127,.085,.056,Me))})}for(const r of Q0)e.box(-1.48,r*.857,2.128,.421,.587,.514,x0,[.041,.167,r*.458]),s.box(.458,r*.442,2.453,.107,.229,.127,r0);s.tube(0,0,2.419,.688,.16,Z0,36),e.tube(0,0,2.553,.527,.22,x0,28),s.tube(0,0,2.677,.482,.091,s0,26),s.tube(0,0,2.747,.314,.072,r0,22),s.box(0,0,2.812,.314,.108,.087,Z0);for(let r=0;r<3;r++)s.hose([[-.376,.165,2.599],[-.97,.239+r*.081,2.442],[-1.068,.041,2.391],[-1.526,-.482,2.114]],.042,r===2?Z0:r0);e.box(1.08,-.94,2.377,.617,.42,.614,x0,[.093,-.16,-.413]),s.tube(1.08,-.94,2.839,.178,.471,Z0,15),s.tube(1.08,-.94,3.109,.266,.085,r0,21)}),o.box(0,-34.81,3.122,3.13,7.35,.422,s0);for(let n of Q0){o.box(n*1.642,-34.867,3.131,.184,7.335,.743,r0),s.tube(n*1.698,-34.972,3.379,.072,7.173,Me,8,[ie,0,0]),s.beam([n*1.71,-37.82,3.08],[n*.93,-31.17,2.164],.112,r0);for(let a=0;a<5;a++){const t=-32.163-a*1.319,r=b(.57,1.16),d=n*.78;if(!(a===1&&n===-1)){e.box(d,t,3.222+.5*r,1.432,1.21,r,t0(x0,b(.48,1.01))),s.box(d,t,3.23+r,1.216,.982,.094,s0),s.tube(d-.194,t,3.302+r,.341,.157,r0,15),s.tube(d-.194,t,3.395+r,.251,.082,Z0,14);for(let c=0;c<4;c++)s.box(d+.309+c*.078,t,3.337+r,.041,.783,.16,r0);s.hose([[d-.334,t+.331,r+3.27],[d-.384,t+.687,r+3.174],[d-.187,t+.702,3.574],[d+.361,t+.623,3.357]],.047,a%2?x0:s0)}}}i(.517,-20.416,5.759,[.226,.05,.012],()=>{for(const n of Q0){s.beam([1.26*n,1.291,-.672],[1.23*n,-.857,.54],.12,r0),s.beam([1.23*n,-.857,.54],[.42*n,.671,2.38],.094,r0);for(let a=0;a<5;a++){const t=.204*a;s.hose([[1.23*n,.88,-.191],[1.541*n,-.771,.444],[1.32*n,-.926,.81+t],[.42*n,.514,1.33+t],[.11*n,.434,2.056]],.041,a===1?Me:a%3?x0:Z0)}}o.box(-.067,-.071,.971,1.216,1.47,1.614,s0),e.box(.422,-.314,1.314,.918,1.113,1.82,x0,[.08,.031,-.426]);for(let n=0;n<4;n++)s.tube(-.331+n*.211,-.923,1.3,.077,.497,n%3?x0:Me,11,[ie,0,0]);s.tube(0,.342,2.626,.187,1.294,r0,12),e.box(-.37,.191,2.388,.85,.719,.843,r0,[.215,-.013,.023]),s.box(.29,.032,2.612,.377,.639,.277,Z0)});for(const n of Q0){for(let a=0;a<2;a++){const t=1.84+.137*a;s.hose([[1.21*n,-30.972,4.96],[t*n,-30.379,5.411],[t*n,-29.881,5.61],[t*n,-28.967,5.64],[t*n,-25.64,5.514],[t*n,-24.935,5.41],[1.17*n,-24.31,5.337]],.047,a===1?s0:r0),s.hose([[1.31*n,-31.286,4.37],[1.606*n,-31.114,4.638],[1.847*n,-30.839,4.273],[2.12*n,-30.68,3.916],[2.21*n,-30.423,3.579],[2.107*n,-29.76,3.46]],.058,a===0?r0:x0)}for(let a=0;a<6;a++)s.box(1.892*n,-29.83+a*.82,5.546,.319,.087,.162,s0);i(n*1.387,-31.041,4.938,[.448,n*.691,.137],()=>{e.box(0,0,0,.479,.295,.659,x0),s.box(0,-.17,.099,.336,.128,.32,s0),s.tube(0,-.247,.099,.109,.113,r0,12,[ie,0,0]);for(let a of Q0)s.beam([.22*a,-.29,.38],[.18*a,.41,-.677],.051,r0)});for(let a=0;a<4;a++){const t=-32.3-a*1.69;s.hose([[1.62*n,t+.32,3.39],[1.88*n,t+.29,3.61],[1.87*n,t-.294,3.58],[1.63*n,t-.324,3.4]],.041,a%2?s0:x0),s.box(1.56*n,t-.157,3.107,.36,.537,.254,b()>.5?r0:x0)}}const m=[[-.51,-30.687,5.25],[-.829,-31.371,5.618],[-.784,-31.95,6.024],[-.294,-31.886,9.89],[-.668,-33.654,5.624],[-.382,-33.812,5.069],[-.23,-33.644,4.211]];for(let n=0;n<m.length-1;n++){const a=U(...m[n]),t=U(...m[n+1]).sub(a),r=t.length(),d=new q0().setFromUnitVectors(U(0,0,1),t.normalize());i(...m[n],d,()=>{const c=n%2?[0,ie,0]:[ie,0,0];s.tube(0,0,0,.322,.687,s0,20,c);for(const p of Q0){const f=n%2?[.351*p,0,0]:[0,.351*p,0];e.tube(...f,.272,.135,x0,16,c),s.tube(...f,.184,.153,r0,16,c)}if(i(0,0,0,c,()=>{for(let f of Q0){s.tube(0,0,.411*f,.238,.036,s0,16),s.tube(0,0,.434*f,.162,.029,Z0,14),s.tube(0,0,.455*f,.147,.035,n===3?s0:r0,14),s.box(-.023,0,.478*f,.154,.063,.034,s0),e.box(-.062,.119,.368*f,.331,.299,.241,10328453,[.295,.093,1.282]),s.hose([[-.281,.154,.157*f],[-.224,.259,.442*f],[.083,.267,.51*f],[.248,.077,.472*f],[.291,.145,.217*f]],.034,x0);for(let h=0;h<6;h++)s.tube(.201*Math.sin(h*Y/6),.201*Math.cos(h*Y/6),.438*f,.022,.033,x0,6)}const p=Array.from({length:6},(f,h)=>Array.from({length:16},(x,z)=>{const v=z*Y/16,g=b(.306,.389)-.053*Math.max(0,Math.abs(2.5-h)-1);return U(g*Math.cos(v),g*Math.sin(v),h*.128-.32+b(-.035,.035))}));e.surface(p,(f,h)=>h===11||h===12?null:11774104,!1),s.box(.192,-.261,.12,.219,.163,.246,r0,[.165,.21,-.643]),s.hose([[.03,.093,-.415],[.16,.246,-.428],[.31,.324,-.257],[.292,.365,.171],[.102,.367,.304],[0,.21,.461]],.036,x0,5,9)}),s.hose([[-.34,.051,-.21],[-.44,.182,.062],[-.441,.108,.371],[-.176,0,.561]],.036,n%2?s0:x0),s.tube(0,0,r*.5,.154,r,s0,12),r>2){s.tube(.113,.131,r*.5,.021,r-.401,r0,6),s.hose([[.161,.109,.386],[.207,.08,.647],[.119,.134,1.031],[.104,.149,r-.591],[.137,.227,r-.231]],.031,s0);for(let p=0;p<4;p++)s.box(.184,.007,.619+p*.076,.017,.148,.038,p===0?s0:x0);s.box(.181,.044,r-1.076,.046,.107,.293,r0),e.barrel(0,0,[[.235,.149],[.36,.183],[.478,.171],[r-.48,.162],[r-.31,.189],[r-.204,.14]],9933963,24);for(const p of[.367,.426,r-.376,r-.445])s.tube(0,0,p,.192,.054,r0,16);s.box(.201,0,r-.568,.115,.167,.239,Z0)}else e.box(0,0,r*.5,.451,.388,r*.64,x0,[.051,.034,.178])})}}function an(i,l,s,e,o,b){const n=i.extensions.has("EXT_color_buffer_float")?gt:yo,a=new d1(256,{type:n,generateMipmaps:!0,minFilter:wo,depthBuffer:!1}),t=new c1(.35,22e5,a);t.coordinateSystem=i.coordinateSystem,t.updateCoordinateSystem();const r=new X0(256,256,{type:n,depthTexture:new G1(256,256,b?K1:$1)}),d=new X0(256/2,256/2,{type:n,depthBuffer:!1}),c="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",p={value:Math.log2(2200001)},f={value:new G0(.35*22e5/(22e5-.35),.35/(22e5-.35))},h=Z1(o,r.depthTexture,c,p,f),x=h.uniforms;x.screenHeight.value=d.height,x.slope.value.set(-1,-1),x.guard.value.set(2,2);const z=new w0({uniforms:{surface:{value:r.texture},cloud:{value:d.texture},depth:{value:r.depthTexture},cutoff:{value:b?f.value.x/90-f.value.y:Math.log2(91)/p.value}},vertexShader:c,fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),v=new Nt,g=new O0(new r1(2,2),h);g.frustumCulled=!1;const A=new X0(18,18,{type:n,depthBuffer:!1}),T=new w0({uniforms:{field:{value:a.texture}},vertexShader:c,depthWrite:!1,depthTest:!1,fragmentShader:`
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
    `}),S=new B0,u=new B0,k=new _t;e.setProbe(a.texture,A.texture);let y=0,R=-1/0;function P(F){const I=o.terrainTime.value,N=u.distanceToSquared(o.solar.value)>1e-6||!k.equals(o.climate.value),L=S.distanceToSquared(F);if(!y||N||L>4e3*4e3){const q=o.altitude.value,j=o.engagement.value*i0.smoothstep(q,6e3,18e3)*(1-i0.smoothstep(q,41e3,49e3)),O=160+j*Math.min(1740,.06*q),G=j>0?.65:q<24e3?1.2:18;if(!N&&L<O*O&&I>=R&&I-R<G)return;S.copy(F),k.copy(o.climate.value),u.copy(o.solar.value),R=I,y=6}const _=6-y,V=t.children[_],C=i.getRenderTarget(),D=s.visible;t.position.copy(s.position),t.updateMatrixWorld(!0),s.visible=!1,i.setRenderTarget(r),i.clear(),i.render(l,V),s.visible=D,x.basis.value.setFromMatrix4(V.matrixWorld),x.from.value.subVectors(t.position,o.terrainBase.value),g.material=h,i.setRenderTarget(d),i.render(g,v),g.material=z,a.texture.generateMipmaps=_===5,i.setRenderTarget(a,_),i.render(g,v),_===5&&(i.setRenderTarget(A),g.material=T,i.render(g,v)),i.setRenderTarget(C),y--}function E(){for(let F=0;F<6;F++)P(s.position)}return{init:E,take:P}}function sn(i,l,s,e,o,b){const w=s.localToWorld(co(6.25,-28.7,9.61)),M=s.children.find(r=>r.material===b),{labEnvironment:m,reflected:n}=b.uniforms,a=new B0;let t;return function(d,c){const p=s.position.distanceTo(d);if(n.value=1-i0.smoothstep(p,305,450),p>=450||a.distanceToSquared(c)<1e-6)return;if(!t){const z=new d1(128,{type:i.extensions.has("EXT_color_buffer_float")?gt:yo,minFilter:wo,generateMipmaps:!0});t=new c1(.17,22e5,z),t.position.copy(w),m.value=z.texture}const f=[M,e,o],h=f.map(z=>z.visible),x=i.autoClear;try{i.autoClear=!0;for(const z of f)z.visible=!1;t.update(i,l),a.copy(c)}finally{i.autoClear=x,f.forEach((z,v)=>z.visible=h[v])}}}function nn(i,l,s){const e=new Ka(2.34,2.34,1);e.translate(0,0,.5);const o={time:{value:0},power:{value:0},noise:{value:l}},b=new w0({uniforms:o,transparent:!0,side:W1,depthWrite:!1,blending:Re,vertexShader:`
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
    }`});for(const w of i.outlets){const M=new O0(e,b);M.position.set(0,0,1.111),M.frustumCulled=!1,w.add(M)}return(w,M)=>{const m=.071+M.throttle*.45+M.boost*.53+M.kick*.25;o.time.value=w,o.power.value=m,s.power.value.set(w,m,M.boost);for(let n=0;n<2;n++){const a=i.outlets[n],t=i.jets[n],r=n===0?-1:1,d=.966+.071*m+.022*M.kick;a.scale.set(d,d,1-.063*M.boost),a.rotation.set(.083*M.spin.x-.03*M.spin.z*r+.04*M.vector.y,.08*M.spin.y-.04*M.vector.x,0),t.scale.setScalar(3.89+2.2*m+.69*M.kick),t.material.opacity=.249+.37*m+.024*Math.sin(41*w)}}}function rn(i,l,{home:s,helmet:e,panel:o},b,w,M){const n=new d1(192,{type:i.extensions.has("EXT_color_buffer_float")?gt:yo,minFilter:wo,generateMipmaps:!0}),a=new c1(.046,5,n),t=new B0(0,1.473,-3.291),r=new w0({uniforms:{cabin:{value:n.texture},center:{value:t},solar:{value:oe},pits:{value:w},weight:{value:0}},vertexShader:`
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
      }`,side:$a,transparent:!0,depthWrite:!1,blending:Re}),d=new O0(b.geometry,r);d.renderOrder=82,d.visible=!1,l.add(d),o.uniforms.seat.value=t,M.uniforms.cabinFrame.value=l.matrixWorld,M.uniforms.scuffs.value=w;let c=-1,p=0;const f=new xo;return function(x,z=!1){if(d.visible=x>.943,M.uniforms.surround.value=z?n.texture:null,!d.visible&&!z){c=-1;return}if(r.uniforms.weight.value=i0.smoothstep(x,.945,.998),c>=0&&++p%2)return;const v=i.getRenderTarget(),g=i.getClearAlpha();if(i.getClearColor(f),i.setClearColor(0,0),l.updateWorldMatrix(!0,!1),a.quaternion.copy(l.quaternion),a.position.copy(t).applyQuaternion(a.quaternion).add(l.position),a.updateMatrixWorld(!0),o.uniforms.inside.value=null,e.visible=!1,c<0){n.texture.generateMipmaps=!0;const A=i.autoClear;i.autoClear=!0,a.update(i,s),i.autoClear=A,c=0}else n.texture.generateMipmaps=c===5,i.setRenderTarget(n,c),i.clear(),i.render(s,a.children[c]),c=(c+1)%6;i.setRenderTarget(v),e.visible=!0,o.uniforms.inside.value=n.texture,i.setClearColor(f,g)}}function ln(){let i,l,s,e,o,b,w,M,m,n=!1,a=-1,t=!1,r=!1;function d(){const x=i=new AudioContext,z=(u,k=0)=>{const y=x.createGain();return y.gain.value=k,y.connect(u),y},v=(u,k,y,R)=>{const P=x.createBiquadFilter();return P.type=k,P.frequency.value=y,P.Q.value=R,P.connect(u),P},g=x.createDynamicsCompressor();g.threshold.value=-13,g.knee.value=9,g.ratio.value=7,g.attack.value=.003,g.release.value=.124,g.connect(x.destination),l=z(g),s=v(l,"lowpass",750,.59);const A=x.createBuffer(1,x.sampleRate*5,x.sampleRate),T=A.getChannelData(0);for(let u=0;u<T.length;u++)T[u]=Math.random()*2-1;const S=x.createBufferSource();S.buffer=A,S.loop=!0,o=z(v(s,"lowpass",112,3.1)),b=z(v(s,"bandpass",618,.75)),w=z(v(s,"highpass",950,1.8)),m=x.createStereoPanner(),m.connect(w),S.connect(o),S.connect(b),S.connect(m),S.start(),M=z(s),e=[29.37,29.92,43.7,58.4,87.6,116.9,175.3,350.1,354.2].map((u,k)=>{const y=x.createOscillator();y.type=k===2||k===4?"triangle":"sine",y.frequency.value=u;const R=x.createStereoPanner();return R.pan.value=k%2?-.39:.39,R.connect(M),y.connect(z(R,[.099,.096,.079,.068,.051,.031,.013,.006,.005][k])),y.start(),{oscillator:y,hz:u}})}function c(x,z,v,g,A,T=.011){const S=i.createOscillator(),u=i.createGain();S.type="triangle",S.frequency.setValueAtTime(z,x),S.frequency.exponentialRampToValueAtTime(v,x+A*.42),u.gain.setValueAtTime(1e-4,x),u.gain.exponentialRampToValueAtTime(g,x+T),u.gain.exponentialRampToValueAtTime(1e-4,x+A),S.connect(u).connect(s),S.start(x),S.stop(x+A),S.onended=()=>{S.disconnect(),u.disconnect()}}function p(){return i||d(),n=!n,n&&i.resume(),a=-1,n}function f(x,z,v){if(!i)return;const g=i.currentTime;if(!n||v){l.gain.setTargetAtTime(0,g,.04),a=-1;return}if(g-a<.021)return;const A=x.throttle,T=x.boost,S=Math.min(1.35,x.velocity.length()/Da),u=Math.min(1,Math.abs(x.vector.x)+Math.abs(x.vector.y)+x.spin.length()*.59);T>.17&&!t&&(c(g,91,29,.64,1.08),c(g,171,55,.27,.52),c(g+.054,174,48,.21,.74),c(g+.102,354,921,.04,.72),t=!0),T<.068&&t&&(c(g,264,61,.123,.64),t=!1),x.jolt>.24&&!r&&c(g,129,28,.37,.57),r=x.jolt>.13;const k=(y,R,P)=>y.setTargetAtTime(R,g,P);a<0&&k(l.gain,.71,.071),k(s.frequency,(1240+A*890+840*T)*(1-.66*z),.13),k(o.gain,.28+.58*A+.59*T+.66*x.kick+.52*x.jolt,.041),k(b.gain,.041+.114*A+.113*T+.31*x.kick,.084),k(w.gain,.008+.039*S+.166*u+.19*x.jolt+.31*x.heat+.17*x.air*S+.077*Math.max(0,x.vector.z),.047),k(m.pan,x.vector.x*.53,.053),k(M.gain,.39+.44*A+.46*S+.21*T,.089);for(const{oscillator:y,hz:R}of e){const P=R>150?1+.45*A+.68*T+.23*S:1+.14*A+.12*T+.132*S;k(y.frequency,R*P,R>150?.257:.129)}a=g}function h(x){if(!i||!n)return;const z=i.currentTime;x==="pulse"?(c(z,680,126,.125,.084,.0019),c(z,186,46,.41,.134,.003),c(z+.005,85,33,.32,.201,.006)):(c(z,x==="impact"?123:81,27,.47,.91),c(z+.014,319,68,.108,.43),c(z+.087,89,29,.23,.68))}return{toggle:p,update:f,event:h}}function cn(i){const l=new W0,s=new J(5.65),e=new J;s.fair([[-8,.175,-.09,.24],[-5,.62,-.45,.67],[-1,1.381,-.77,1.23],[2,1.6,-.92,1.45],[4.2,1.02,-.61,.9]],13421247,.694,12,1),s.fair([[-5,.22,.41,.75],[-1.44,.67,1,2.01],[.9,.654,1.23,1.67]],2239024,.85,12,1);for(const o of[-1,1])s.plate([[o,-4],[o*2.3,-2.7],[o*8.3,3.88],[o*8.1,4.8],[o*5.51,4.63],[o,2.3]],-.45,.012,8750464,.072),s.plate([[o*3.44,-1.1],[o*4.26,-.19],[o*4.26,3.85],[o*3.44,3.41]],.013,.026,10370337),s.tube(o*7.74,-.224,3,.188,4.24,3290168,8),s.barrel(o*1.82,.142,[[-3.63,.366],[-1.32,.814],[1.6,.903],[2.1,.866],[4.57,.744]],(b,w)=>b===1?11644840:w%2?4276809:2698289,10,!0),s.beam([o*1.76,.21,1.82],[o*3.24,2.634,4.58],.137,6645353,1.36),e.tube(o*1.82,.14,4.602,.524,.154,t0(6867967,9),10),e.box(7.74*o,-.22,5.11,.192,.148,.13,t0(16071697,8)),s.tube(o*1.82,.142,3.88,.836,.42,4869976,10),s.tube(o*1.82,.142,4.38,.796,.28,1448222,10),s.tube(o*3.672,.073,1.77,.164,3.63,7632250,7);return s.mesh(l,i.hull,!1),e.mesh(l,i.lights,!1),l}function fn(i,l){const s=u0(1131),e=[];for(let r=0;r<13;r++){const d=new W0,c=new J(6),p=new J;i.add(d);const f=r<5?260:920;d.position.set(s(-.68,.68)*f,s(-.2,.26)*f,-f*s(.51,2.2));for(let h=0;h<29;h++){const x=s(-.56,.56)*f,z=s(-.45,.45)*f,v=s(-.57,.7)*f;let g=(.075+.88*s()**4)*f*.0035;h===0&&(g*=3);const A=t0(s()<.3?10260345:5328460,s(.44,1.26)),T=[s(0,6),s(0,6),s(0,6)];c.box(x,z,v,g*1.71,g*.43,g,A,T),h%4===0&&c.box(x+g*.56,z,v,g*.37,g*2.03,g*.32,3355190,T),h%10===0&&p.box(x,z,v,g*.21,g*.31,g*1.46,t0(16766364,1.13),T)}c.mesh(d,l.rail,!1),p.mesh(d,l.lights,!1),e.push(d)}const o=new Ce,b=[];for(let r=0;r<1820;r++)b.push(s(-125,125),s(-125,125),s(-125,125));o.setAttribute("position",new k0(b,3));const w=new w0({uniforms:{time:{value:0},intensity:{value:1}},vertexShader:`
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
    }`,depthWrite:!1,transparent:!0,blending:Re}),M=new f1(o,w);M.frustumCulled=!1,i.add(M);const m=new Ce,n=new Float32Array(b.length*2);for(let r=0;r<b.length;r+=3){const d=b[r],c=b[r+1],p=b[r+2];n.set([d,c,p,d,c,p],r*2)}m.setAttribute("position",new k0(n,3));const a=new w0({uniforms:{time:w.uniforms.time,velocity:{value:U()}},transparent:!0,blending:Re,depthWrite:!1,vertexShader:`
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
      }`}),t=new B1(m,a);return t.frustumCulled=!1,i.add(t),(r,d,c)=>{t.visible=!!c&&d>16,t.visible&&a.uniforms.velocity.value.copy(c);for(let p=0;p<e.length;p++){const f=r*(.006+74e-5*p);e[p].rotation.set(-f*.416,f*(p%2?1:-1),f*.28)}w.uniforms.time.value=r,w.uniforms.intensity.value=.62+Math.min(.63,d*.0039)}}function dn(i,l,s){const e=cn(l),o=fn(i,l),b=[],w=[{points:[[-131,53,-376],[-51,92,-483],[388,184,-907],[949,-90,-1589],[1812,-375,-2807],[1779,395,-3815],[102,439,-4357],[-91,-164,-2148],[-99,-83,-959]],speed:73,count:4,offset:.029,scale:1.32},{points:[[433,-31,-724],[176,26,-528],[-53,99,-841],[-123,32,-1653],[559,-207,-2495],[1542,286,-1673],[945,69,-857]],speed:58,count:3,offset:.051,scale:1.27},{points:[[-120,68,480],[13,34,45],[58,29,-245],[143,13,-580],[146,-270,-1483],[522,-621,-1027],[444,-172,580]],speed:101,count:3,offset:.985,scale:.94},{points:[[663,316,-2368],[-242,611,-2491],[-822,928,-1211],[144,572,100],[573,263,-654]],speed:93,count:5,offset:.01,scale:1.33},{points:[[-92,-56,-314],[-38,24,-796],[240,321,-2835],[2658,1285,-3561],[1825,280,1259],[-435,-258,842]],speed:126,count:3,offset:.225,scale:1.03}];for(const{points:v,speed:g,count:A,offset:T,scale:S}of w){const u=new Ze(v.map(y=>U(...y)),!0);u.arcLengthDivisions=640;const k=u.getLength();for(let y=0;y<A;y++){const R=new Ya;R.scale.setScalar(S),R.isTraffic=!0,s.push(R);const P=Math.ceil(y/2),E=P*(y%2?-1:1);b.push({obj:R,curve:u,length:k,speed:g,offset:T-P*33/k,side:E})}}const M=b.length,m=e.children.map(({material:v,geometry:g})=>{const A=new Xa(g,v,M);return A.instanceMatrix.setUsage(Ie),A.frustumCulled=!1,i.add(A),A}),n=new k0(new Float32Array(M*6),3);n.setUsage(Ie);const a=new Ce;a.setAttribute("position",n);const t=new f1(a,new w0({transparent:!0,depthWrite:!1,blending:Re,vertexShader:`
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
    `}));t.frustumCulled=!1,i.add(t);const r=U(),d=U(),c=U(),p=U(),f=U(),h=U(0,1,0),x=U(),z=new $0;return(v,g,A)=>{let T=0;for(const S of b){const u=(1+S.offset+v*S.speed/S.length)%1;S.curve.getPointAt(u,d),S.curve.getTangentAt(u,c),S.curve.getTangentAt((u+.012)%1,f),p.crossVectors(c,h).normalize(),S.obj.position.copy(d).addScaledVector(p,S.side*29),S.obj.position.y+=S.side*8,z.lookAt(x,c,h),S.obj.quaternion.setFromRotationMatrix(z),S.obj.rotateZ(-.285-f.dot(p)*1.28+.078*S.side),S.obj.updateMatrix();for(const k of m)k.setMatrixAt(T,S.obj.matrix);for(let k=0;k<2;k++)r.set(k?1.82:-1.82,.14,4.828).applyMatrix4(S.obj.matrix),n.setXYZ(2*T+k,r.x,r.y,r.z);T++}for(const S of m)S.instanceMatrix.needsUpdate=!0;n.needsUpdate=!0,o(v,g,A)}}function un(i){const l=i.getContext(),s=l.getExtension("WEBGL_debug_renderer_info"),e=s?l.getParameter(s.UNMASKED_RENDERER_WEBGL):"",o=/swiftshader|llvmpipe|software/i.test(e),b=matchMedia("(pointer:coarse)").matches,w=o?72e4:b?154e4:372e4,M=Math.min(i.capabilities.maxTextureSize,o?1536:b?2048:4096),m=o?0:Math.min(i.capabilities.maxSamples,b?2:4);return{budget:w,shadowSize:M,samples:m}}function hn(i,l,s,e){let o=1,b=0,w=0,M=0,m=0,n=1;function a(){const t=Math.max(1,innerWidth),r=Math.max(1,innerHeight),d=Math.min(devicePixelRatio,Math.sqrt(e.budget/(t*r)))*o;i.aspect=t/r,i.updateProjectionMatrix();const c=t*r*d*d>264e4?Math.min(2,e.samples):e.samples;l.resize(t*d,r*d,o<.7?0:c),s.setDensity(r*d),n=1.5}return window.addEventListener("resize",a),a(),t=>{if((n-=t)>0||t===0||document.hidden||(w+=t,b++,w<1.4))return;const r=b/w;b=0,w=0,M=r<48?M+1:0,m=r>58?m+1:0,M>=2&&o>.56?(o=Math.max(.56,o*(r<30?.72:.86)),a(),M=0):m>=6&&o<1&&(o=Math.min(1,o+.07),a(),m=0)}}const y1=U(.442,.503,-1).normalize(),Fo=.044,eo=U(-.048,.325,-1).normalize(),la=674e4,pn=eo.clone().multiplyScalar(la/.111).sub(s1),mn=U(0,1,0).projectOnPlane(eo).normalize().applyAxisAngle(eo,.27).multiplyScalar(Math.sqrt(1-.249**2)).addScaledVector(eo,.249),w1=U(4520688,624381,-12393461),M1=85600,vn=`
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
`,S1=`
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
`;function xn(i,l,s,e,o){const b=new ho(new Uint8Array(o),4096,1,Za);b.generateMipmaps=!0,b.minFilter=mo,b.magFilter=n1,b.needsUpdate=!0;const w={ringProfile:{value:b},giantCenter:{value:pn},giantRadius:{value:la},ringPole:{value:mn}};e.wrapS=l.wrapS=s.wrapS=bt;const M=new Ce;M.setAttribute("position",new k0([-1,-1,0,3,-1,0,-1,3,0],3));const m=new w0({uniforms:{...i.params,giant:{value:e},lunar:{value:l},relief:{value:s},satellite:{value:y1},minorCenter:{value:w1},minorRadius:{value:M1},lunarRadius:{value:Fo},...w,sun:{value:oe},planet:{value:Fa},limb:{value:Pa}},depthWrite:!1,vertexShader:`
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
    ${Ve}
    uniform vec3 sun,planet;
    uniform float limb;
    varying vec3 ray;
    ${S1}
    ${vn}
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
    }`}),n=new O0(M,m);n.frustumCulled=!1,n.renderOrder=999;const a=u0(1358),t=[],r=[],d=[];for(let x=0;x<44e3;x++){const z=a(0,Y),v=a(-1,1),g=Math.sqrt(1-v*v),A=g*Math.cos(z),T=g*Math.sin(z),S=new B0(A,v,T);if(S.dot(y1)>Math.sqrt(1-Fo*Fo))continue;const u=Math.pow(a(),12),k=(.008+a(.005,.053)+.46*u*u)*Math.min(1,3*(1-S.dot(oe)));t.push(A,v,T),r.push(k*a(.61,1),k*.89,k*a(.76,1.4)),d.push(a(.45,1.1)+u*1.32)}const c=new Ce;c.setAttribute("position",new k0(t,3)),c.setAttribute("color",new k0(r,3)),c.setAttribute("size",new k0(d,1));const p=new w0({vertexColors:!0,transparent:!0,blending:Re,depthWrite:!1,uniforms:{...i.params,scale:{value:1},...w,minorCenter:{value:w1},minorRadius:{value:M1}},vertexShader:`
    ${S1}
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
    void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(tint*exp(-dot(q,q)*13.),1.);}`}),f=new f1(c,p);f.frustumCulled=!1,n.add(f);let h=1;return f.onBeforeRender=(x,z,v)=>{p.uniforms.scale.value=v.fov<0?.25:h},n.setDensity=x=>{h=Math.min(1.9,x/960)},n}const bn=`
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
}`,gn=`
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
}`;function yn(i,l,s,e,o,b,w){const M=Array.from({length:2},()=>new X0(1,1,{type:w,depthBuffer:!1})),m=b.uniforms,n=i(bn,{depth:o.depthTexture,img:o.texture,clipAB:m.clipAB.value,logRange:m.logRange.value,px:m.px.value,focus:1,scale:0}),a=i(gn,{field:M[0].texture,aspect:new G0,feather:0});return m.apertureImage={value:null},m.defocus={value:0},function(r,d){const c=d>.001&&r>.12;if(m.defocus.value=c?1:0,!c)return;const p=o.height,f=o.width/p,h=.012/m.slope.value.y,x=.026,z=d*.009*h/(.024*Math.max(.08,r-h)*x),v=Math.min(656,Math.max(1,p>>1)),g=Math.max(1,Math.round(v*f));for(const A of M)A.setSize(g,v);n.uniforms.img.value=m.img.value,n.uniforms.focus.value=r,n.uniforms.scale.value=z,a.uniforms.aspect.value.set(x/f,x),a.uniforms.feather.value=1/(v*x),s.material=n,l.setRenderTarget(M[0]),l.render(s,e),s.material=a,l.setRenderTarget(M[1]),l.render(s,e),m.apertureImage.value=M[1].texture}}function wn(){const i=document.createElement("canvas"),l=1536,s=1024;i.width=l,i.height=s;const e=i.getContext("2d"),o=u0(4851);e.fillStyle="black",e.fillRect(0,0,l,s);for(let w=0;w<6700;w++){const M=o(0,l),m=o(0,s);e.strokeStyle="rgba(255,255,255,"+o(.04,.39)+")",e.lineWidth=o(.2,1.12),e.beginPath();const n=o(1,4);e.ellipse(M,m,n*.37,n,o(0,6),0,o(.5,5)),e.stroke()}for(let w=0;w<1520;w++){const M=o(0,l),m=o(0,s),n=o(0,6),a=o(4,41);e.strokeStyle="rgba(255,255,255,"+o(.016,.125)+")",e.lineWidth=o(.17,.94),e.beginPath(),e.moveTo(M,m),e.lineTo(M+a*Math.sin(n),m+a*Math.cos(n)),e.stroke()}const b=new vo(i);return b.wrapS=b.wrapT=bt,b}const k1=`
varying vec2 st;
void main(){st=.5+.5*position.xy;gl_Position=vec4(position.xy,0.,1.);}`,Mn=`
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
}`,Sn=`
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
}`,kn=`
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
}`;function An(i,l,s,e){const b=i.extensions.has("EXT_color_buffer_float")?gt:yo,w=new X0(1,1,{type:b,depthBuffer:!1}),M=new X0(1,1,{type:b,depthBuffer:!1});let m=!1;const n=new X0(1,1,{type:b,samples:4,depthTexture:new G1(1,1,s?K1:$1)}),a=Array.from({length:6},()=>new X0(1,1,{type:b,depthBuffer:!1})),t=new Ce;t.setAttribute("position",new k0([-1,-1,0,3,-1,0,-1,3,0],3));const r=new Nt;function d(D,q){const j={};for(const[O,G]of Object.entries(q))j[O]={value:G};return new w0({uniforms:j,vertexShader:k1,fragmentShader:D,depthTest:!1,depthWrite:!1})}const c=d(Mn,{img:null,weather:w.texture,lensDepth:n.depthTexture,ground:0,nearThreshold:s?(l.near*l.far/90-l.near)/(l.far-l.near):Math.log2(91)/Math.log2(l.far+1),first:0,px:new G0}),p=[0,1].map(()=>new X0(1,1,{type:b,depthBuffer:!1})),f=d(Sn,{radiance:n.texture,cover:w.texture,slope:new G0,sunCenter:new B0,reduced:a.at(-1).texture,history:p[0].texture,delta:-1,heightM:0});let h=0;const x=d(kn,{clouds:w.texture,heightM:0,heat:0,throughGlass:0,iris:p[0].texture,img:n.texture,depth:n.depthTexture,px:new G0,source:new B0,previous:new $0,slope:new G0,shutter:0,cabin:0,head:new G0,glass:wn(),clipAB:new G0(l.near*l.far/(l.far-l.near),l.near/(l.far-l.near)),logRange:Math.log2(l.far+1),time:0,exposure:1.034,engagement:0});a.forEach((D,q)=>x.uniforms["b"+q]={value:D.texture});const z=Z1(e,n.depthTexture,k1,x.uniforms.logRange,x.uniforms.clipAB),v=new X0(1,1,{depthBuffer:!1,format:po,minFilter:vt,magFilter:vt}),g=d(`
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
    }`,{depth:n.depthTexture,cutoff:s?x.uniforms.clipAB.value.x/84-x.uniforms.clipAB.value.y:Math.log2(85)/x.uniforms.logRange.value});z.defines.NEAR_MASK=1,z.uniforms.openTiles={value:v.texture},z.uniforms.useMask={value:!1};const A=d(`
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
    }`,{air:M.texture,dense:0,packedRows:1,depth:n.depthTexture,clipAB:x.uniforms.clipAB.value,logRange:x.uniforms.logRange.value}),T=new O0(t,x);T.frustumCulled=!1;const S=yn(d,i,T,r,n,x,b),u=new X0(1,1,{type:b,depthBuffer:!1}),k=d(`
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
    }`,{radiance:n.texture,depth:n.depthTexture,weather:w.texture,cutoff:c.uniforms.nearThreshold.value}),y=new ho(new Uint8Array(4),1,1);y.needsUpdate=!0;let R,P;function E(D){R=D;const q=D.material;q.uniforms.pitting.value=x.uniforms.glass.value,P=new w0({defines:{...q.defines,REFRACT:1},uniforms:{...q.uniforms,background:{value:n.texture},backDepth:{value:n.depthTexture},weatherLayer:{value:w.texture},pixel:x.uniforms.px,frustum:x.uniforms.slope,logRange:x.uniforms.logRange,clipAB:x.uniforms.clipAB},vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,vertexColors:!0,depthTest:!1,depthWrite:!1})}i.autoClear=!1;function F(D,q,j=4){D=Math.round(D),q=Math.round(q),n.samples!==j&&(n.dispose(),n.samples=j),i.setSize(D,q,!1),n.setSize(D,q),v.setSize(Math.ceil(D/4),Math.ceil(q/4)),m=D*q>=1228800;const O=Math.min(.753,Math.sqrt(518400/(D*q))),G=m?Math.max(2,2*Math.round(.5*D*O)):Math.max(1,Math.floor(D*O)),Z=Math.max(1,Math.floor(q*O));w.setSize(G,Z),M.setSize(m?G:1,m?Z:1),z.uniforms.screenHeight.value=Z;const Q=m?2:1;z.uniforms.guard.value.set(Math.ceil(Q*D/G+Math.max(2.29,1.18*D/q)+.5),Math.ceil(Q*q/Z+Math.max(1.18,2.29*q/D)+.5)),x.uniforms.px.value.set(1/D,1/q);for(const W of a)D=Math.max(1,D>>1),q=Math.max(1,q>>1),W.setSize(D,q)}const I=new $0,N=new B0,L=new $0,_=new B0;let V=-1;function C(D,q,j,O,G,Z=0,Q=0){const W=x.uniforms;W.cabin.value=i0.smoothstep(j,.94,1),W.head.value.set(O.yaw*.5,O.pitch*.5);const $=q-V;W.shutter.value=$>0&&$<.065?Math.min(.79,.0048/$):0,V=q,_.setScalar(0),G&&_.copy(G),_.sub(N),N.setScalar(0),G&&N.copy(G),_.lengthSq()>24e4&&(W.shutter.value=0),L.makeTranslation(_).multiply(l.matrixWorld),W.previous.value.multiplyMatrices(I,L),W.slope.value.set(1/l.projectionMatrix.elements[0],1/l.projectionMatrix.elements[5]),I.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);const o0=!!R&&R.parent.visible&&R.parent.parent.visible&&l.fov<24&&j<.5;o0&&(R.visible=!1),i.setRenderTarget(n),i.clear(),i.render(D,l),o0&&(R.visible=!0),W.heat.value=e.heating.value,W.engagement.value=e.engagement.value,W.exposure.value=1.034*2**e.exposure.value,W.heightM.value=e.altitude.value;const p0=j>.75&&m;z.uniforms.useMask.value=p0,p0&&(i.setRenderTarget(v),T.material=g,i.render(T,r)),T.material=z,z.uniforms.basis.value.setFromMatrix4(l.matrixWorld),z.uniforms.slope.value.copy(W.slope.value),z.uniforms.from.value.subVectors(l.position,e.terrainBase.value);const c0=m&&W.heightM.value<26300,E0=i0.smoothstep(W.heightM.value,19700,26300),B=c0&&E0===0;if(z.uniforms.detailBudget.value=c0?1-E0:0,z.uniforms.pixelStep.value=B?1/w.width:0,c0&&(M.viewport.z=B?w.width/2:w.width,A.uniforms.packedRows.value=Number(B),A.uniforms.dense.value=E0),i.setRenderTarget(c0?M:w),i.render(T,r),c0&&(T.material=A,i.setRenderTarget(w),i.render(T,r)),o0){u.setSize(n.width,n.height),i.setRenderTarget(u),T.material=k,i.render(T,r);const Y0=R.material;R.material=P,i.render(R,l),R.material=Y0}W.throughGlass.value=Number(o0);const K=o0?u:n;W.img.value=f.uniforms.radiance.value=K.texture,W.clouds.value=c.uniforms.weather.value=f.uniforms.cover.value=o0?y:w.texture,T.material=c,c.uniforms.ground.value=1-i0.smoothstep(W.heightM.value,4200,19500);let H=K;for(const Y0 of a)i.setRenderTarget(Y0),c.uniforms.img.value=H.texture,c.uniforms.px.value.set(1/H.width,1/H.height),c.uniforms.first.value=H===K?1:0,c.uniformsNeedUpdate=!0,i.render(T,r),H=Y0;T.material=f;const X=f.uniforms,e0=x.uniforms.source.value;e0.copy(oe).transformDirection(l.matrixWorldInverse);const m0=-e0.z;e0.applyMatrix4(l.projectionMatrix).multiplyScalar(.5).addScalar(.5),e0.z=m0,X.sunCenter.value.copy(e0),X.slope.value.copy(W.slope.value),X.history.value=p[h].texture,X.heightM.value=W.heightM.value,X.delta.value=$>.5?-1:$,h=1-h,i.setRenderTarget(p[h]),i.render(T,r),W.iris.value=p[h].texture,S(Z,Q),i.setRenderTarget(null),T.material=x,x.uniforms.time.value=q,i.render(T,r)}return{installPane:E,pits:x.uniforms.glass.value,render:C,resize:F,cut(){V=-1}}}const Ne=[[-6.15,.492,.389,.512],[-5.72,.716,.436,.851],[-5.19,.828,.491,1.277],[-4.63,.919,.531,1.703],[-4.2,.972,.571,1.949],[-3.88,.996,.591,2.067],[-3.46,1.018,.598,2.128],[-2.871,1.019,.625,2.141],[-2.341,.982,.648,2.049],[-1.849,.928,.671,1.862],[-1.26,.855,.674,1.545],[-.954,.749,.661,1.261]],Yo=Ne.length-1,Xo=i=>Ne[i+1][0]-Ne[i][0],$t=(i,l)=>(Ne[i+1][l]-Ne[i][l])/Xo(i);function A1(i,l){if(!i)return $t(0,l);if(i===Yo)return $t(Yo-1,l);const s=$t(i-1,l),e=$t(i,l);return s*e<=0?0:2*s*e/(s+e)}function zn(i){let l=0;for(;l<Yo-1&&i>Ne[l+1][0];)l++;const s=(i-Ne[l][0])/Xo(l);return Ne[l].map((e,o)=>e+(Ne[l+1][o]-e)*s*s*(3-2*s)+s*(1-s)*Xo(l)*((1-s)*A1(l,o)-s*A1(l+1,o)))}const z1=i0.smoothstep;function De(i,l,s=0){const[,e,o,b]=zn(i),w=Math.cos(l),M=Math.sin(l);return U((e+s)*w*Math.pow(1.012/(w*w+.012),.053),o+(b-o+s)*M*Math.pow(1.024/(M*M+.024),.101),i)}const H0=(i,l)=>Array.from({length:i+1},(s,e)=>l(e/i,e)),ne=1842461,U0=3289907,xe=7103318,Lo=10985104,ut=8947323,Mt=13223093;function Tn(){return Ee(1024,256,i=>{i.fillStyle="#272624",i.fillRect(8,16,98,225),i.fillStyle="#ebe4cf",i.font="bold 59px Helvetica Neue, Arial",i.fillText("7",38,117),i.fillRect(33,146,48,9),i.fillRect(33,163,48,9),i.fillStyle="#262626",i.font="600 56px Helvetica Neue, Arial",i.fillText("CANOPY   RELEASE",136,68),i.font="500 37px Helvetica Neue, Arial",i.fillText("PUSH   TO   UNLOCK",139,138),i.fillText("LIFT   HANDLE   FULLY",139,184),i.fillRect(137,218,572,6),i.beginPath(),i.moveTo(750,86);for(const[s,e]of[[893,86],[893,34],[1010,125],[893,217],[893,168],[750,168]])i.lineTo(s,e);i.closePath(),i.fill();const l=u0(147);for(let s=0;s<1470;s++)i.clearRect(l(0,1024),l(0,242),l(1,8),l(1,4))})}function Rn(i,l){const s=new W0,e=new J(4.8),o=new J(2.3),b=new J;i.add(s);const w=H0(66,c=>H0(64,p=>De(-6.15+c*5.196,p*Math.PI)));o.surface(w,16777215,!1,!1);const M=(c,p,f)=>{const h=(x,z,v,g)=>e.beam(c.clone().addScaledVector(p,x).toArray(),c.clone().addScaledVector(p,z).toArray(),v,g,v,8);h(-.005,.0012,f,U0),h(.0011,.003,f*.76,ut)};function m(c,p,f,h,x){const z=[-.013,.007,.012,.009,.014,f*.86,f,f,f*.81,.013,.009,.011,.006,-.014],v=[-1,-.985,-.928,-.839,-.8,-.715,-.64,.64,.715,.8,.84,.937,.987,1],g=[U0,ne,xe,ne,ut,h,h,h,Lo,ne,xe,ne,U0],A=v.map((T,S)=>H0(60,u=>{const k=u*Math.PI;return De(c(k)+T*p,k,z[S])}));if(e.surface(A,T=>g[T],!1,!1,.975),x)for(let T=7;T<=53;T+=2){const S=T*Math.PI/60;for(const u of[-1,1]){const k=c(S)+u*p*.477,y=De(k,S,f),R=y.clone().sub(De(k,S,0)).normalize();M(y,R,.0092)}}}m(c=>-3.791-.121*Math.sin(c),.087,.029,3289910,!0),m(c=>-2.453+.21*Math.sin(c),.115,.047,7697258,!0),m(()=>-6.096,.052,.019,U0,!1),m(()=>-1.02,.06,.026,U0,!1);const n=H0(18,(c,p)=>H0(48,f=>{const h=f*Math.PI,x=-2.404+.21*Math.sin(h);return De(i0.lerp(x,-.989,c),h,p===12?.018:.025)}));e.surface(n,(c,p)=>c===11?U0:c===12?ut:p<9||p>38?xe:p===9||p===38?U0:Mt,!1,!1);const a=H0(40,c=>{const p=(1-c)*Math.PI;return De(-2.453+.21*Math.sin(p),p,-.045)});e.surface([a,a.map(c=>c.clone().add(U(0,0,.065)))],U0,!1,!1);const t=[.046,.008,-.029,-.066].map((c,p)=>H0(46,f=>{const h=(1-f)*Math.PI;return De(-2.453+.21*Math.sin(h)-[.087,.102,.082,.054][p],h,c)}));e.surface(t,c=>[xe,ne,U0][c],!1,!1,.965),e.face(a.map(c=>c.clone().add(U(0,0,.061))),3618868);for(const[c,p,f]of[[-.036,.037,U0],[-.078,.014,xe],[-.095,.007,ne]])e.hose(H0(27,h=>{const x=h*Math.PI;return De(-2.474+.197*Math.sin(x),x,c).toArray()}),p,f,10,42);for(const c of[-1,1]){e.at(.331*c,1.925,-2.309,[.193,0,-.438*c],()=>{e.barrel(0,0,[[-.091,.037],[-.08,.047],[-.031,.049],[-.021,.066],[.081,.075]],u=>u===0?xe:u===2?ne:ut,14,!0);for(const u of[-.054,.054])e.tube(u,0,-.024,.007,.014,Lo,8)});const p=H0(12,u=>[c*(.49+.13*u),1.789-.111*u,-2.41+.141*u]);e.hose(p,.016,U0,8,14);for(let u=0;u<4;u++){const[k,y,R]=p[1+u*3];e.tube(k,y,R-.01,.011,.015,u===1?xe:ut,10)}const f=u=>c>0?u:Math.PI-u,h=u=>.252+.039*z1(u,-5.95,-4.08)+.083*z1(u,-3.65,-2.18),x=(u,k,y)=>De(u,f(h(u)+k),y),z=[[-.455,-.038],[-.377,.034],[-.23,.079],[-.13,.083],[-.082,.079],[-.078,.076],[-.073,.083],[-.031,.078],[.004,.063],[.018,.038],[.025,.032],[.028,.021],[.04,.018],[.047,.008],[.049,-.014]],v=[xe,Lo,Mt,Mt,U0,U0,Mt,Mt,ut,U0,xe,ne,U0,ne],g=H0(62,u=>{const k=-6.087+u*5.088,y=z.map(([R,P])=>x(k,R,P));return c>0?y:y.reverse()});e.surface(g,(u,k)=>v[c>0?k:v.length-1-k],!1,!1,.982);for(let u=0;u<48;u++){const k=-5.657+u*.09,y=x(k,-.043,.081),R=U(c,.285,0).normalize();M(y,R,.0074)}const A=(u,k,y,R,P,E)=>{const F=H0(6,I=>{const N=u+(k-u)*I,L=H0(3,_=>x(N,y+(R-y)*_,P));return c>0?L:L.reverse()});e.surface(F,E,!1,!1)};A(-2.991,-2.763,-.182,-.098,.085,U0),A(-2.98,-2.774,-.176,-.104,.087,xe),A(-2.95,-2.787,-.163,-.117,.091,ne),A(-2.942,-2.812,-.15,-.123,.095,13208630);const T=c<0?-3.508:-2.74,S=H0(12,u=>H0(5,k=>x(T+u*.49,-.181+.081*(c>0?k:1-k),.087)));b.surface(S,16777215,!1,!1,.9,(u,k)=>[c<0?u/12:1-u/12,c<0?1-k/5:k/5])}const r=H0(29,c=>H0(38,p=>{const f=1-2*p,h=1-f*f,x=-5.978+1.741*c+.097*(1-h)*c,z=.494+.247*c,v=.466+.605*c+c*h*.094-(1-h)*(.031+.206*c),g=.011*Math.sin(17*p+3*c)*Math.sin(38*p-7*c)+.008*Math.sin(61*p+1.73*c);return U(z*f,v+Math.sin(Math.PI*c)*(g-.053),x)}));e.surface(r,(c,p)=>c===3||p===5||p===32?4671040:2566185,!1,!1);for(let c of[6,31,19])e.hose(r.map(p=>p[c].toArray()),.009,ne,6,29);for(const c of[-1,1])e.at(.39*c,.866,-4.759,[-.304,.115*c,-.146*c],()=>{e.box(0,0,0,.219,.031,.319,U0),e.box(0,.019,0,.188,.011,.296,ne);for(let p=0;p<11;p++)e.box(0,.026,-.125+p*.025,.17,.007,.009,6710627,[-.259,0,0])});e.mesh(s,l.rubber),b.mesh(s,l.label(Tn(),!0),!1);const d=o.mesh(s,l.glass,!1);return d.renderOrder=80,{canopy:s,windshield:d}}function Cn(i,l){const s=[],e=[],o=[],b=[],w=[],M=[],m=U(0,0,1);function n(c,p,f,h,x,z,v,g,A){const T=U(h,x,z).normalize(),S=new q0().setFromUnitVectors(m,T);i.at(c,p,f,S,()=>{i.barrel(0,0,[[-.19,.113],[-.071,.151],[-.022,.14],[.006,.116],[.006,.084],[-.041,.073]],k=>[8881012,5592150,10457974,3223858,1119516][k],14),i.tube(0,0,-.04,.078,.009,1513241,12)});const u=s.length/3;for(const[k,y]of[[-1,0],[1,0],[1,1],[-1,1]])s.push(c,p,f),e.push(...T.toArray()),o.push(k,y),w.push(0);b.push(u,u+1,u+2,u,u+2,u+3),M.push({kind:v,s:g,lever:A})}for(const c of[-1,1])n(8.87*c,-.293,2.77,.15*c,1,0,"lift",1,c),n(8.87*c,-.931,2.77,.15*c,-1,0,"lift",-1,c),n(9.181*c,-.562,3.197,c,0,.066,"yaw",c,1),n(c*1.323,.325,-5.96,c,.14,-.28,"yaw",c,-1),n(c*.576,.341,-6.381,0,1,-.043,"pitch",1,-1),n(c*.576,-.518,-6.381,0,-1,-.043,"pitch",-1,-1),n(c*3.458,.798,2.02,0,1,0,"pitch",1,1),n(c*3.458,-.658,2.02,0,-1,0,"pitch",-1,1),n(c*2.216,.824,-3.935,c*.53,.27,-1,"retro",c,0);const a=new Ce,t=new k0(w,1).setUsage(Ie);a.setAttribute("position",new k0(s,3)),a.setAttribute("axis",new k0(e,3)),a.setAttribute("uv",new k0(o,2)),a.setAttribute("force",t),a.setIndex(b);const r=new w0({transparent:!0,depthWrite:!1,blending:Re,side:lt,vertexShader:`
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
    }`}),d=new O0(a,r);return d.frustumCulled=!1,l.add(d),(c,p)=>{let f=!1;const h=c.angular,x=c.vector;for(let z=0;z<M.length;z++){const{kind:v,s:g,lever:A}=M[z],T=v==="lift"?-g*(x.y+h.z*A):v==="pitch"?-g*(x.y-h.x*A):v==="yaw"?-g*(x.x+h.y*A):x.z*2.3,S=i0.clamp(T-.041,0,1)*(.911+.086*Math.sin(61*p+z));S>.001&&(f=!0),t.array.fill(S,z*4,z*4+4)}d.visible=f,f&&(t.needsUpdate=!0)}}const N0=15065039,V0=11183774,b0=2632497,I0=1119516,h0=6382955,K0=11184284,qe=11940887,T1=14701092,at=15114310,En=10844232;function Dn(i){return Ee(512,256,l=>{l.fillStyle="white",l.font="900 232px Helvetica Neue, Arial, sans-serif",l.fillText(i,5,209,370);for(let e=0;e<3;e++)l.fillRect(342+e*32,55,13,153);l.clearRect(0,112,470,9);const s=u0(6);for(let e=0;e<1600;e++)l.clearRect(s(0,512),s(0,240),s(1,5),s(1,4))})}function Pn(i,l,s,e,o,b,w){const M=u0(417+i),m=(v,g,A=0)=>{const T=r(v,g);return[i*v,T+A,g]},n=v=>-4.77+.963*(v-1.901)+.069*Math.pow(v-5.5,2),a=v=>2.675+.143*v+.38*Math.sin((v-1)*.58),t=v=>-.096*(v-3)+.088*Math.max(0,v-7.2)**2;function r(v,g,A=1){const T=i0.clamp((g-n(v))/(a(v)-n(v)),0,1),S=1.07-.072*v,u=(.026+1.56*Math.sqrt(T)*(1-T)+T*.052)*S;return t(v)+.15*S*Math.sin(T*Math.PI)+u*A*.61-.213*S}const d=[0,.012,.055,.144,.3,.56,.76,.933,1],c=[1.356,1.99,2.79,3.18,3.76,4.3,4.95,5.112,5.26,5.98,6.44,6.51,6.7,7.22,7.89,8.31,8.82,9.015],p=[b0,V0,N0,N0,N0,N0,V0,N0,qe,qe,N0,T1,N0,N0,N0,V0,b0],f=c.map(v=>{const g=(u,k)=>{const y=i0.lerp(n(v),a(v),u);return U(i*v,r(v,y,k),y)},A=d.map(u=>g(u,1)),T=d.slice().reverse().map(u=>g(u,-1)),S=A.concat(T);return i>0?S:S.reverse()});l.surface(f,(v,g)=>{if(g<0||g===8||g===17)return I0;const A=Math.min(g,16-g);return A===0?b0:A===1?v%5===0?at:h0:A===7&&v%3===0?h0:p[v]});const h=[3.61,4.55,5.23,6.51,7.71,8.68];for(let v=0;v<h.length-1;v++){const g=h[v]+.021,A=h[v+1]-.023,T=[g,g+.046,A-.068,A].map((k,y)=>{const R=a(k)+.038,P=r(k,R)-.046,E=.958-.071*(k-4)+(v===2?.26:0)+(y===3?-.12:0),F=[[0,.049],[.099,.117],[.28,.09],[.87,-.024],[1,-.066],[1,-.114],[.26,-.108],[0,-.031]];return(i<0?F.reverse():F).map(([I,N])=>U(i*k,P+N-.077*I,R+I*E))});l.surface(T,(k,y)=>y===4||y===-1?I0:k===1?v===2?qe:v===4?h0:V0:b0);const S=g+.081,u=a(S);s.beam(m(S,u-.74,.062),m(S,u+.53,-.038),.127,I0,.086),s.beam(m(S,u-.54,.111),m(S,u+.193,.014),.088,K0,.07,8),s.beam(m(S,u-.48,.112),m(S,u-.12,.059),.121,h0,.08,8);for(let k=0;k<6;k++){const y=A-.15-.058*k;s.beam(m(y,a(y)-.213,.028),m(y,a(y)-.074,.024),.035,k===0?K0:I0,.027)}}for(let v=3;v<c.length-1;v++){const g=c[v],A=n(g);for(const k of[.064,.32,.778]){const y=i0.lerp(A,a(g),k);s.beam(m(g,y-.066,.02),m(g,y+.029,.024),.039,I0,.02)}if(c[v+1]-g<.21)continue;const T=c[v+1]-.01,S=k=>m(k,n(k)+.026*(a(k)-n(k)),.012);s.beam(S(g+.011),S(T),.067,v===9?T1:K0,.037);const u=S(g+.112);s.tube(u[0],u[1]+.021,u[2]+.012,.029,.032,I0,6,[Math.PI/2,0,0])}for(let v=0;v<2;v++){const g=3.815+v*.649,A=-.431+.45*v,T=r(g,A);se(s,l)(i*g,T,A,[.052,0,-i*.135],()=>{l.fair([[-1.21,.07,-.22,.017],[-.792,.282,-.184,.107],[.77,.28,-.178,.088],[1.25,.105,-.22,-.017]],I0,.55,12,1);for(let S=0;S<13;S++)s.box(0,.129-S*.003,-.645+.107*S,.477,.046,.054,S%4?h0:V0,[.51,0,0]);for(const S of[-1,1])s.tube(S*.245,.079,0,.031,1.47,v===0?h0:K0,7)})}for(let v=0;v<3;v++){const g=4.87+v*.08,A=Array.from({length:7},(T,S)=>m(g,-.68+S*.61,.033));s.hose(A,v===1?.027:.034,v===1?at:h0,6,7)}for(let v=0;v<24;v++){const g=M(3.56,8.4),A=i0.lerp(n(g),a(g),M(.19,.87));s.beam(m(g,A,.009),m(g,A+M(.061,.27),.012),M(.012,.067),M()>.51?b0:V0,.013)}const x=8.85*i,z=r(8.85,2.67)-.086;l.fair([[-.091,.046,z-.111,z+.034,0,x-i*.16],[1.86,.219,z-.275,z+.193,0,x-i*.053],[2.735,.328,z-.312,z+.321,0,x],[3.541,.32,z-.252,z+.302,0,x],[4.286,.189,z-.078,z+.22,0,x],[4.494,.126,z-.04,z+.167,0,x]],(v,g)=>v===0?V0:v===2&&g===2?qe:v===3?b0:h0,.86,20),s.tube(x-i*.141,z-.037,.422,.062,2.693,b0),s.tube(x-i*.141,z-.037,-.931,.079,.279,K0),s.tube(x-i*.141,z-.037,-1.52,.029,1.19,h0,8);for(let v=0;v<4;v++)s.tube(x,z+.065,4.018+v*.116,.224-v*.022,.074,I0,12);if(e.tube(x,z+.065,4.503,.066,.027,t0(i<0?16723211:4781505,5),12),e.box(x+i*.306,z+.08,3.063,.047,.044,.293,t0(i<0?16724231:5828294,3)),i>0){const v=new J,g=6.798,A=1.46;for(let T=0;T<8;T++)for(let S=0;S<5;S++){const u=[[S/5,T/8],[(S+1)/5,T/8],[(S+1)/5,(T+1)/8],[S/5,(T+1)/8]];v.face(u.map(([k,y])=>U(...m(g+A*k,2.883-y*.767,.018))),I0,u)}v.mesh(o,b.label(w,!0),!1)}else for(let v=0;v<3;v++){const g=7.08+.294*v;for(let A=0;A<7;A++)s.beam(m(g+.042*A,1.99+.12*A,.012),m(g+.042*A+.042,2.115+.12*A,.012),.146,I0,.014)}l.fair([[-2.15,.079,-.03,.23,0,3.11*i],[-.139,.35,-.089,.69,0,3.25*i],[1.687,.385,-.194,.795,0,3.448*i],[3.752,.202,-.211,.57,0,3.69*i],[4.439,.078,-.178,.069,0,3.819*i]],(v,g)=>g===2?V0:g===4?h0:N0,.78,16),se(l,s,e)(3.411*i,.358,1.267,[0,0,-i*.578],()=>{const v=[[-.139,-1.406,3.93,.164],[.48,-.884,3.52,.151],[1.461,.378,2.712,.114],[1.558,.509,2.614,.109],[2.18,1.291,2.11,.081],[2.596,1.897,1.643,.074],[2.737,2.161,1.314,.061],[2.773,2.229,1.24,.049]],g=v.map(([A,T,S,u])=>[[0,0],[-.77,.036],[-1,.245],[-.871,.74],[-.16,1],[.16,1],[.871,.74],[1,.245],[.77,.036]].map(([k,y])=>U(k*u,A,T+y*S)));l.surface(g,(A,T)=>T===4||T===0||T===8?b0:T===3||T===5?h0:[h0,N0,b0,qe,N0,V0,I0][A]);for(let A=0;A<v.length-1;A++)for(const T of[-1,1]){const S=([u,k,y,R])=>[T*R*.86,u,k+y*.731];s.beam(S(v[A]),S(v[A+1]),.029,b0)}s.tube(0,2.762,2.937,.055,1.28,h0,8),e.tube(0,2.762,3.598,.047,.062,t0(16731931,5),8)})}function Fn(i,l,s,e){const o=se(l,s,e);o(2.12*i,.322,0,[0,0,0],()=>{s.barrel(0,0,[[-5.75,.126],[-3.7,.64],[-2.53,.798],[1.84,.937],[3.97,.932]],b0,24),l.fair([[-6.61,.072,.01,.234,.27,-i*.75],[-4.07,.57,-.412,.618,.42,-i*.31],[-2.66,.821,-.622,.856,.32,-i*.103],[-1.8,.82,-.637,.91,.27,0]],(b,w)=>w===2?N0:w===4||w===0?qe:V0),s.barrel(0,0,[[-2.19,.86],[-1.67,.986],[.09,1.021]],(b,w)=>w%4===1?h0:b0,24);for(let b=0;b<12;b++){const w=b*Y/12;o(0,0,0,[0,0,w],()=>{s.tube(0,.981,-.907,.071,1.66,b%3?K0:h0,8),s.box(.17,.968,-.773,.083,.083,1.4,h0)})}for(let b=0;b<6;b++)s.barrel(0,0,[[-1.69+b*.292,1.044],[-1.631+b*.292,1.044]],b%2?h0:b0,24,!1);l.barrel(0,0,[[-.03,1.025],[.168,1.122],[.643,1.122],[.666,1.111],[.92,1.11],[.94,1.09],[2.254,1.08],[2.39,.987]],(b,w)=>b===1||b===3?qe:b<0||w<0?b0:w%6===0?V0:N0,24);for(let b=0;b<8;b++)o(0,0,0,[0,0,Y*b/8],()=>{s.box(0,1.087,1.522,.067,.043,1.43,h0),s.box(.166,1.054,1.986,.11,.078,.4,I0)});s.barrel(0,0,[[2.39,1],[2.48,1.095],[2.66,1.091],[2.752,.94],[3.29,.91],[3.66,.938],[3.81,1.053],[4.052,1.087],[4.174,1.046],[4.22,.918],[4.189,.799]],(b,w)=>[K0,h0,b0,I0,b0,h0,w%4?h0:V0,K0,h0,I0][b],32);for(let b=0;b<20;b++)o(0,0,0,[0,0,Y*b/20],()=>{s.box(0,.971,3.219,.143,.147,1.173,b%3?b0:V0,[0,0,-.1]),s.tube(.073,1.023,3.213,.036,1.103,b%4?K0:at,7),s.box(.043,1.051,3.913,.167,.088,.34,b%4?h0:N0),s.box(-.039,1.084,2.556,.087,.067,.142,K0),b%3===0&&s.hose([[-.02,1.05,2.611],[-.12,1.09,2.825],[-.17,1.025,3.371],[-.067,1.112,3.71],[0,1.056,3.87]],.039,b%2?9723951:h0,6,8),b%2===0&&e.box(.181,.946,3.521,.029,.034,.232,t0(16746300,2.31))});for(let b=0;b<3;b++)s.tube(0,0,2.934+b*.249,.973,.043,b===2?K0:h0,28)})}function Ln(i,l,s){const e=new W0;e.position.set(2.12*s,.322,4.026),i.add(e);const o=new J(2.89),b=new J;o.barrel(0,0,[[-.13,.922],[.441,.948],[1.083,.804],[1.108,.739],[.746,.625]],b0,40);for(let w=0;w<20;w++){const M=w*Y/20;o.at(0,0,0,[0,0,M],()=>{const m=[[0,.987,.147],[.269,1.052,.161],[.582,.963,.144],[1.018,.861,.119],[1.14,.814,.09]].map(([n,a,t])=>[U(t,a-.054,n),U(t-.014,a,n),U(0,a+.026,n),U(-t+.014,a,n),U(-t,a-.054,n),U(-t,a-.114,n),U(t,a-.114,n)]);o.skin(m,(n,a)=>a===1||a===2?n===3?9995113:w%4?5066838:7763577:a===-1?K0:b0),o.box(.083,.995,.283,.055,.097,.172,K0),o.beam([-.02,1.035,.28],[-.02,.913,.918],.041,w%3?h0:12948830,.04,6)})}return ro(b,0,0,1.105,.756,.676,!0),o.mesh(e,l.bell),b.mesh(e,l.arc,!1),e}function qn(i,l,s,e,o,b){const w=Ee(128,128,m=>{const n=m.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"white"),n.addColorStop(.24,"#ffffff90"),n.addColorStop(.52,"#ffffff24"),n.addColorStop(1,"#ffffff00"),m.fillStyle=n,m.fillRect(0,0,128,128)}),M=new Qa(new Ja({map:w,color:b,blending:Re,depthWrite:!1}));return M.position.set(l,s,e),M.scale.set(o,o,1),i.add(M),M}function Un(i,l){const s=new J(6.4),e=new J(4.3),o=new J,b=Dn("07");s.fair([[-10.22,.18,-.29,-.083,.22],[-8.74,.54,-.398,.184],[-6.12,.986,-.586,.423],[-3.6,1.26,-.77,.628],[-1.63,1.366,-.872,.776],[1.19,1.34,-.957,.785],[3.396,1.24,-.767,.526],[4.67,.941,-.542,.305],[4.91,.74,-.41,.2]],(t,r)=>(t===2||t===3)&&r===2?null:t===0?b0:r===4||r===0?qe:r===2?N0:r===6?h0:V0),s.box(0,.118,-3.73,1.83,.176,4.67,I0);for(const t of[-1,1])s.fair([[-6.132,.067,.187,.449,0,t*.541],[-4.711,.185,.222,.61,0,t*.693],[-3.517,.223,.224,.662,0,t*.805],[-1.614,.298,.24,.782,0,t*.814]],V0,.62,12);s.box(0,.449,-1.755,1.656,.577,.287,b0),s.fair([[-2.13,.829,.36,1.21],[-.36,.846,.532,1.314],[.76,.72,.511,1.01],[2.52,.588,.34,.844],[4.04,.476,.247,.53]],(t,r)=>r===2?N0:r%2?V0:b0),s.fair([[-9.31,.074,.067,.083],[-6.09,.162,.415,.488],[-5.5,.18,.453,.541]],qe);for(let t=0;t<14;t++){const r=t/14;e.box(0,1.063-.242*r,1.012+1.81*r,.73-.14*r,.058,.093,t%4?b0:h0,[.31,0,0])}const w=[],M=[];for(const t of[-1,1]){Pn(t,s,e,o,i,l,b),Fn(t,s,e,o);const r=Ln(i,l,t);M.push(r),w.push(qn(r,0,0,1.2,3.55,4954349));for(let d=0;d<7;d++){const c=2.69+d*.209,p=.826-(c-2.69)*.19;e.box(.512*t,p,c,.173,.066,.097,d%3===1?K0:b0,[.19,0,0]),e.box(.376*t,p+.018,c,.021,.059,.202,h0,[.19,0,0])}for(let d=0;d<4;d++){const c=(.664+.079*d)*t;e.beam([c,1.019,-1.32],[c,.843,2.93],.043,d===2?at:b0,.052,7),e.beam([c,.843,2.93],[c,.337,4.01],.043,d===2?at:h0,.052,7)}e.box(.414*t,-.14,4.731,.744,.453,.6,I0);for(let d=0;d<4;d++)o.box((.194+d*.147)*t,-.131,5.04,.078,.144,.024,t0(16761982,d===0?1.7:.52));for(let d=0;d<3;d++){const c=.82+d*.127;e.tube(c*t,.907-d*.083,1.522,.063,3.929,d===1?at:h0,8);for(let p=0;p<5;p++)e.tube(c*t,.907-d*.083,.133+p*.687,.089,.153,b0,8)}e.tube(.954*t,.412,-5.05,.091,2.81,h0),e.tube(.954*t,.412,-6.73,.054,1.5,b0,8);for(let d=0;d<3;d++)e.box(t*.938,.52,-5.67+d*.22,.216,.12,.095,K0)}for(const t of[-1,1]){const r=t===1?0:.149;for(let d=0;d<(t===1?3:2);d++){const c=.029*d;e.hose([[t*.814,.756+c,-.026],[t*1.038,.944+c,.602],[t*1.072,1.046+c,1.161+r],[t*1.199,.901+c,1.981],[t*.946,.802+c,2.813],[t*.684,.678+c,3.274],[t*.516,.504+c,3.94]],.027,d===0?En:d===1?b0:h0,6,15)}for(const d of[1.12,1.82,2.88,3.07])e.box(t*(d>2?.834:1.054),d>2?.86:1.04,d,.198,.08,.05,V0,[.17,0,t*.17]);for(let d=0;d<4;d++){const c=1.16+d*.235,p=t*(2.21+d*.023);e.box(p,1.422-.009*d,c,.094,.037,.151,d===2?at:I0,[0,0,-.11*t]),e.box(p,1.443-.009*d,c+.045,.06,.013,.036,K0)}}const{canopy:m,windshield:n}=Rn(i,l),a=Cn(e,i);return s.mesh(i,l.enamel),e.mesh(i,l.iron),o.mesh(i,l.lights,!1),{canopy:m,windshield:n,jets:w,outlets:M,verniers:a}}const jn=4e-4,ca=.903,to=[{name:"Cabin services",x:-.668,z:-3.32,w:622,h:778},{name:"Data and video",x:.668,z:-3.32,w:622,h:778},{name:"Power distribution",x:.668,z:-3.033,w:778,h:622}],fo=i=>jn*622/i.w,He=1024,le=He*2,Zo=1053209,R1=1579035,fa=2500138,Et=4737352,_n=15387218,da=7542572,ua=9145733,Nn=[Zo,_n,da,7282731],ha="#e8e6ce",pa=["2","3","5","7½","10","15","20","25"];function In(i,l,s,e,o){const{w:b,h:w}=s,M=e%2*He+16,m=Math.floor(e/2)*He+16,n=(He-32)/Math.max(b,w);l.save(),l.translate(M,m),l.scale(n,n),l.textAlign="center",l.textBaseline="middle";const a=(u,k,y,R=9,P=ha)=>{l.font="500 "+R+"px Arial, Helvetica",l.fillStyle=P,l.fillText(u,k,y)},t=(u,k,y,R,P=1,E="#c8ccbe")=>{l.beginPath(),l.moveTo(u,k),l.lineTo(y,R),l.lineWidth=P,l.strokeStyle=E,l.stroke()},r=(u,k,y,R,P)=>{l.beginPath(),l.roundRect(u,k,y,R,Math.min(P,y/2,R/2))},d=(u,k,y,R)=>{l.beginPath(),l.arc(u,k,y,0,6.2832),l.fillStyle=R,l.fill()},c=(u,k,y,R,P,E,F)=>i.box(u,-k,P,y,R,E,F),p=(u,k,y,R,P,E,F,I,N)=>{i.coat(()=>i.face([U(u,-k-R,P),U(u+y,-k-R,P),U(u+y,-k,P),U(u,-k,P)],16777215,[[E/le,1-(F+N)/le],[(E+I)/le,1-(F+N)/le],[(E+I)/le,1-F/le],[E/le,1-F/le]]))};function f(u,k,y,R,P,E,F,I=5){const N=u+y/2,L=(_,V)=>[_,y/2-V,-k-R+V,-k-V,(I-V)*2/(y-2*V),N];i.hull([L(E,0),L(P-1.6,0),L(P,1.45)],F)}const h=(u,k,y,R,P,E,F=7)=>{f(u,k,y,R,P,-20,Et,F),l.fillStyle=E,r(u,k,y,R,F),l.fill(),l.strokeStyle="rgba(221,222,207,.23)",l.lineWidth=1.2,l.stroke();const I=1.45;p(u+I,k+I,y-I*2,R-I*2,P+.17,M+(u+I)*n,m+(k+I)*n,(y-I*2)*n,(R-I*2)*n)};function x(u,k,y,R,P=9){const E=u.length*P*.323+6;if(a(u,k,y,P),!(E>R*.5))for(const F of[-1,1])t(k+F*E,y,k+F*R/2,y),t(k+F*R/2,y,k+F*R/2,y+5)}function z(u,k,y=0,R=5){d(u,k,R+1,"#12161c"),i.barrel(u,-k,[[y,R],[y+1.6,R*.94],[y+2.2,R*.71]],t0(ua,o(.45,1.22)),9,!0);const P=o(-1,1);for(const E of[P,P+1.571])i.box(u,-k,y+2.31,R*1.27,R*.32,.54,R1,[0,0,E])}function v(u,k,y=0,R=15){d(u,k,R+2.2,"#0a0c10");for(const P of[-1,1])d(u,k+P*(R+3),R*.214,"#0d1015");i.barrel(u,-k,[[y-.12,R],[y+1.09,R],[y+2.12,R*.924]],t0(10131852,o(.71,1.11)),16,!0),o()<.11&&i.box(u,-k,y+2.35,R*1.54,1,.43,Et,[0,0,o(-.58,.33)])}function g(u,k,y,R,P=8921911){f(u-R*1.8,k-R*1.45,R*3.6,R*2.9,y+31,y+24,P,4);for(const E of[-1,1])c(u,k+E*1.34*R,R*3.61,3.6,y+13,25,P);i.barrel(u,-k,[[y+30.8,R*.64],[y+32,R*.58],[y+32.5,R*.44]],fa,12,!0),c(u,k,R*.73,2,y+32.8,.71,Zo),c(u,k-R*1.34,R*3.54,1.13,y+31.2,.6,13926787)}function A(u,k,y=0,R=5,P=16,E=0,F=0){const I=y<0?2:y===4?30:P;if(u+=(b*.5-u)*I*fo(s)/.356,k+=(w*.5-k)*I*fo(s)/.356,y===-1)return v(u,k,F,P*.951);if(y===-2){d(u,k,P+3,"#30151a"),i.barrel(u,-k,[[F,P*1.22],[F+2,P*1.14],[F+2.1,P*.78]],da,20),d(u,k,P,"#43403c"),t(u-P,k,u+P,k),t(u,k-P,u,k+P);return}const N=y===4;N&&(y=0);const L=t0(Nn[y],o(.74,1.18)),_=P/16,V=l.createRadialGradient(u,k,8*_,u+2,k+2,29*_);V.addColorStop(0,"#06070b"),V.addColorStop(1,"rgba(0,0,0,0)"),d(u+2,k+2,29*_,V),i.at(u,-k,F,[0,0,0],()=>{i.m.scale(U(_,_,_));const C=t0(4934473,o(.47,.94));E&&(i.hull([[0,19,-19,19,.24],[2.47,19,-19,19,.24],[3.82,18.14,-18,18,.29]],C),i.box(0,17.55,4.05,28.1,1.27,.97,Et));const D=t0(6644835,o(.31,.91));i.barrel(0,0,[[0,17.41],[4.17,17.7],[5.39,16],[7.14,14.71]],O=>O===1?D:R1,14),i.barrel(0,0,[[6.9,14.6],[13,14.25],[15.64,13.6],[16.36,9.45],[14.62,7.88]],L,16);const q=N?27:16.18;i.barrel(0,0,[[13.88,6.67],[q,6.86]],Zo,12,!0);const j=Math.max(0,pa.indexOf(String(R)));if(p(-5.26,-5.26,10.52,10.52,q+.23,He+j*92+8,He+35,79,79),E){const O=E<0?-1:1,G=E===2?[-1,1]:[O];for(const Z of G){const Q=20*Z;i.hose([[Q,-18,0],[Q,-17,21],[Q,-12,24],[Q,14,24],[Q,18,20],[Q,18,0]],3.57,C,8,8),i.box(Q,0,10.38,5.8,35,19,Et)}}}),N&&g(u,k,F,P)}const T=(u,k,y)=>t(u,y,k,y,1.1,"#a3a697");function S(){l.fillStyle="rgba(196,186,160,.42)";for(let u=0;u<834;u++)l.fillRect(o(2,b-2),o(1,w-2),o(.16,1.69),o(.22,1.08));l.restore()}return{text:a,line:t,disk:d,rect:c,slab:f,plate:h,screw:z,plug:v,breaker:A,label:x,wire:T,finish:S}}function Vn(i){const{text:l,plate:s,line:e,wire:o,screw:b,label:w,breaker:M,rect:m}=i;s(-1,-2,625,782,-6,"#b7b8ae");const n=[134,221,308,422,509,599,704],a=[["SRC","TK A","H₂O","DUMP","PUMP","VENT"],["H₂O","INLET","VENT","VALVE","WASH","HEAT"],["LOOP A","LOOP B","MAIN","AUX","SUMP","RCS"],["VENT","PORT","FLUID","PUMP","STBD","CAB"],["MAP","SEAT","PORT","RIGHT","FLOOD","AIR"],["DECK","BUNK","CABIN","AIRLOCK","FAN","SW 2"],["OXY","TANK","MODULE","RES","H₂O","MON"]],t=[[0,0,1,0,-1,1],[2,0,1,1,1,1],[1,1,0,1,1,-1],[-1,4,2,2,2,-2],[1,0,0,0,-1,2],[0,1,1,1,0,0],[-1,-1,0,0,0,0]],r=[[-1,-1,1],[1,1,1],[1,-1,-1],[3,3,-1],[-1,-1,3],[1,4,3],[0,0,0]],d=[[0,0,1],[-1,-1,-1],[1,1,-1],[4,-1,4],[1,1,1],[1,1,1],[0,0,0]];for(let c=-1;c<=1;c++){const p=c*304,f=Math.max(0,168+p),h=Math.min(622,468+p),x=c===0?"#3c4152":"#404454";s(f,54,h-f,303,0,x,11),s(f,361,h-f,399,0,x,11),c||(w("MAIN  B",317,79,264,11),w("WATER   SUPPLY",296,91,161,8),w("EXTERNAL  HEATERS",307,259,244,8),w("CABIN  SERVICES",327,374,237,8),w("INSTRUMENT  LIGHTS",334,468,226,8),w("ESS  2  CA",319,642,263,10),o(183,457,631));for(let z=0;z<7;z++){const v=n[z];for(let g=0;g<6;g++){const A=196+g*48.65+p;if(A<11||A>614)continue;const T=(c<0?r[z][g-3]:c>0?d[z][g]:t[z][g])??0,S=T<0?0:(g+z)%3===1?2:(z+g)%2?-1:0;M(A,v,T,[3,5,3,5,10,20][(z+g)%6],14.05,S),T>=0&&(l(a[z][g],A,v-32,8.2),l(["1 / 2","VLV","PRI","2 / 3","AUX","HTR"][g],A,v-23,7,"#dbd8c6")),g===2&&T>0&&e(A-19,v-21,A-19,v-1)}}for(const z of[196,363,442])z+p>8&&z+p<615&&b(z+p,78,.1,5.72)}for(const c of[101,456]){m(c,47,26,95,9,15,1447462),m(c,40,32,12,14,9,5658728),m(c-37,743,32,77,8,18,2168882);for(let p=0;p<5;p++)m(c-37+(p-2)*5.3,743,1.74,74,17.8,1.8,3155780)}l("S6B",321,742,14)}function Bn(i){const{plate:l,label:s,text:e,line:o,screw:b,rect:w,breaker:M}=i;l(-1,-1,624,780,-6,"#565b5d"),s("MAIN   B",299,21,333,12);const m=[121,221,335,436,546,647],n=[[0,-1,-1,-1,-1,-1],[-1,-1,0,-1,-1,-1],[1,1,2,-2,-1,-1],[1,1,1,1,1,2],[0,-1,-1,1,1,1],[0,0,0,-1,-1,-1]],a=[["AUDIO","DECK","SPKR","SET","TALK","MAIN"],["INT","MIC","CONTROL","BUS","NAV","AUX"],["ELEC","ANT","CABLE","FEED","TRIM","LINK"],["CAM A","HEAT","CAM B","CTRL","MON 2","CCTV"],["FLOOD","LIGHT","AUX","CAM R","CAM L","SYNC"],["RIGHT","AUDIO","AUD CTR","NET","RES","TEST"]];for(const t of[-354,0,354]){const r=Math.max(0,126+t),d=Math.min(622,476+t);for(let c=0;c<3;c++){const p=36+218*c;l(r,p,d-r,216,1,c===2?"#525753":"#484e4f",13),w((r+d)/2,p+3,d-r-11,4.1,5.1,8.4,fa);for(const f of[r+4,d-4])w(f,p+108,7,198,6.1,9.8,3684923);for(const f of[r+16,d-16])b(f,p+12,1,4.3)}for(let c=0;c<6;c++){const p=m[c];for(let f=0;f<6;f++){const h=162+55.15*f+t;if(h<9||h>611)continue;const x=t<0?[[-1,-1],[-1,0],[-1,-1],[1,1],[1,1],[2,2]]:[[0,0,0],[0,0,0],[0,0,0],[1,1,1],[0,0,0],[0,0,0]],z=t?x[c][t<0?f-4:f]??-1:n[c][f];M(h,p,z,[3,5,10,"7½",3,5][f],15.93,(c+f)%4===0?1:-1,1),z>=0&&(e(a[c][f],h,p-38,9.4),e(["PANEL","HTR","P / T","UNIT","CH 1","AUX"][f],h,p-27,8.5))}}}s("KU",217,278,151,11),s("TV",314,372,314,11),s("ESS   2CA",294,577,298,10);for(const t of[167,596])b(326,t,1,6);o(159,723,450,723),e("R14",335,737,17);for(const t of[52,294,547])b(t,737,-5,8)}function On(i){const{plate:l,rect:s,breaker:e,label:o,line:b,text:w,screw:M}=i;l(-1,-1,780,625,-9,"#939799"),l(0,0,113,551,-3,"#343a3b"),l(661,0,117,551,-3,"#3c4243"),l(124,-1,528,557,-2,"#393e40",13),l(155,10,464,511,0,"#383d3e",11),l(125,562,520,121,-1,"#616768");const m=["FLIGHT  PROCESSORS","POWER  AND  ANNUNCIATORS","CABIN  PRESSURE","STEERING  AND  INSTRUMENTS"],n=[["FLT 3","DATA","BAY 1","BAY 2","ALT","PUMP","PRESS","CONTR","TIMER","SYNC","VOL"],["TACAN","HEAT","TEMP","FIRE","VOLT","RIGHT","CAB","FWD","AFT","LAMP","AUX"],["RAD 1","RAD 2","NOSE","CABIN","SUPPLY","OXY","VALVE","INLET","ECS","FAN","VENT"],["ALT","MLS","ADC","STAR","ACCEL","LEFT","RIGHT","LIGHT","DIM","CH 2","NAV"]];for(let a=0;a<4;a++){const t=[177,254,329,395][a];o(m[a],378,t-48,387,8),w("BCDE"[a],150,t,10),s(385,t+2,425,39,1.42,2.48,3487801);for(let r=0;r<11;r++){const d=194+38.1*r,c=r===10||r===8&&a===2||r===5&&a===3?-1:(a===1||a===3)&&r<2?3:0;e(d,t-(r-5)*.55,c,(a+r)%2?3:5,12.56,r%3===0?-1:1,3),c>=0&&(w(n[a][r],d,t-32,7.2),w(["A1","B2","AC","2 / 3","FWD","AUX"][r%6],d,t-24,7))}}for(const a of[82,476]){const t=a===82?5:8;for(let r=0;r<t;r++){const d=191+r*40;e(d,a,r===2||r===5?4:0,10,13,2,1),r!==2&&r!==5&&s(d,a,16,4,18,3,ua),w(["PUMP","H2O","NAV","CTRL","TRIM","GEN","DATA","AUX"][r],d,a-29,8.1)}}for(const a of[-1,1]){const t=388+a*290;for(const r of[91,450]){s(t,r,31,59,3,11,5527128);for(const d of[-1,1])M(t,r+d*12,8.58,5)}for(let r=0;r<5;r++)e(a<0?13:755,103+r*73,a<0?-1:0,3,12,1,-3);for(const r of[36,165,298,433,513])M(388+a*249,r,-1,5)}for(const a of[-1,1]){const t=388+a*143;s(t,532,80,36,3,9,Et);for(const r of[-1,1])M(t+r*13,532,7.55,6);M(t,22,.2,5)}b(167,117,167,416),b(167,416,602,416),b(602,416,602,117),w("015",392,544,14)}function Wn(i,l){const s=[],e=u0(937927),o=new J(214,74193),b=Ee(le,le,M=>{M.fillStyle="#0a0b12",M.fillRect(0,0,le,le),M.textAlign="center",M.textBaseline="middle";for(const[m,n]of pa.entries())M.fillStyle=ha,M.font="bold 48px Arial",M.fillText(n,He+47+92*m,He+76);for(const[m,n]of to.entries()){const a=o.idx.length,t=o.p.length;o.at(n.x,ca,n.z,[-Math.PI/2,0,0],()=>{const d=fo(n);o.m.scale(U(d,d,d)),o.at(-n.w/2,n.h/2,0,[0,0,0],()=>{const c=In(o,M,n,m,e);[Vn,Bn,On][m](c),c.finish()})});const r=new es().setFromArray(o.p.slice(t));s.push({start:a,end:o.idx.length,bounds:r})}});l.inserts.uniforms&&(l.inserts.uniforms.legend={value:b});const w=o.mesh(i,l.inserts);return w.userData.slices=s,w}const Ge=U(0,.647,-3.602);function ma(i){return-.184*i.x}function va(i){return .084*i.z+.072*i.y}const qo=2500651,Dt=8750465,ht=1381655,Qo=4736060;function Hn(i,l){const s=new J(.128,95142);s.at(0,0,0,[-Math.PI/2,0,0],()=>{s.barrel(0,0,[[0,.023],[.048,.025],[.051,.034],[.056,.033],[.076,.028],[.087,.034],[.096,.035],[.103,.029],[.146,.025],[.181,.026],[.196,.031],[.223,.021]],qo,30,!0);for(const[o,b,w,M]of[[.043,.028,.009,Dt],[.054,.034,.007,ht],[.068,.031,.006,Dt],[.081,.036,.007,Qo]])s.barrel(0,0,[[o,b-.003],[o+.002,b],[o+w,b],[o+w+.001,b-.002]],M,32);for(let o=0;o<24;o++){let b=Y*o/24;s.tube(.033*Math.cos(b),.033*Math.sin(b),.055,.00141,.004,ht,5)}}),s.at(0,.0124,0,[0,0,-.048],()=>{s.fair([[-.038,.021,.186,.22],[-.03,.033,.183,.23],[-.014,.041,.177,.234],[.018,.042,.178,.233],[.027,.04,.18,.231],[.031,.037,.18,.227]],qo,.788,24),s.fair([[.026,.039,.18,.229],[.032,.039,.18,.23],[.0336,.037,.181,.228]],3487545,.65,24);for(const o of[-1,1])for(const b of[-1,1])s.tube(o*.031,.205+.017*b,.034,.0023,.002,Dt,10),s.tube(o*.031,.205+.017*b,.035,.001,6e-4,qo,6);s.at(-.004,.223,.03,[-.377,.31,.194],()=>{s.barrel(0,0,[[0,.014],[.006,.015],[.008,.013],[.013,.009],[.014,.008]],Qo,24,!0),s.barrel(0,0,[[.011,.009],[.018,.007],[.023,.009],[.028,.01],[.03,.0098],[.03,.008],[.026,.0072]],ht,24),s.tube(0,0,.025,.0072,.002,1053203,22);for(let o=0;o<16;o++){const b=o*Y/16;s.tube(.0096*Math.cos(b),.0096*Math.sin(b),.027,63e-5,.004,3882305,5)}});for(const[o,b,w,M]of[[-.021,.195,1655103,.009],[.018,.199,14969903,.011],[-.002,.199,ht,.0063]]){s.tube(o,b,.034,M+.0026,.004,Dt,12),s.barrel(o,b,[[.035,M+.001],[.039,M+9e-4],[.041,M]],1052948,20,!0),s.barrel(o,b,[[.039,M*.796],[.043,M*.811],[.045,M*.648],[.0455,M*.33]],w,20,!0);for(let m=-2;m<=2;m++)s.box(o,b+M*m*.213,.0455,M*1.05,68e-5,61e-5,w)}for(const o of[-1,1])s.at(.024*o,.219,.031,[-.38,.195*o,.17],()=>{s.tube(0,0,.003,.009,.009,9536356,8),s.tube(0,0,.009,.007,.005,ht,18),s.barrel(0,0,[[.01,.005],[.013,.006],[.018,.0046]],4472891,18,!0),s.box(0,0,.018,.006,.001,6e-4,ht)})});const e=s.mesh(i,l.trim);return e.position.copy(Ge),e}const C1=7433576,E1=4999487,xa=3618616,Gn=5723733;function Kn(i,l,s){const e=new J(.093,528),o=[[-.016,.143,.026,.038,.009],[-.004,.143,.028,.048,.014],[.008,.142,.027,.052,.021],[.017,.144,.027,.055,.028],[.033,.145,.022,.056,.036],[.045,.146,.023,.056,.037],[.055,.147,.027,.055,.036],[.067,.149,.036,.05,.036],[.079,.151,.04,.045,.033],[.094,.154,.05,.044,.035],[.111,.157,.062,.043,.038],[.124,.158,.07,.038,.036]],b=(m,n,a=0)=>{const[t,r,d,c,p]=o[m],f=n/40*Y,h=Math.cos(f),x=Math.sin(f),z=Math.min(1,Math.max(0,(m-5)*.17)),v=.008*(1-Math.abs(x))*(1+Math.abs(h))-.00298*Math.cos(15*h)*Math.max(0,1-m*.23),g=.00164*Math.sin(9*f+m*.68)*Math.cos(f*.5+m*.41)+43e-5*Math.cos(16*f+m);return U(t-(d-.021)*z*.07-(x*.013+h*.009)*z+v*(m<2?.37:m<5?1:.55),r+h*(c+a+g)-.004*(1-z),d+x*(p+a+g)*(1+.29*z)+.0015*Math.sin(12*h)*Math.max(0,1-m*.12))},w=(m,n,a)=>o.slice(m,n).map((t,r)=>Array.from({length:40},(d,c)=>b(m+r,c,a)));e.surface(w(0,12,0),C1,!0,!0,-.05),e.coat(()=>e.surface(w(3,9,.00127),xa,!1,!0,.05));for(const m of[3,8]){const n=Array.from({length:43},(a,t)=>b(m,t,.00164).toArray());e.hose(n,87e-5,Gn,6,62);for(let a=0;a<37;a++){const t=(a+.5)*40/37;let r=b(m,t,.0021),d=b(m,t+.61,.0021);const c=m===3?.0016:-.0016;r.x+=c,d.x+=c,e.beam(r.toArray(),d.toArray(),44e-5,8880242,44e-5,5)}}for(let m=0;m<4;m++){const n=.101+m*.0235,a=[-.029,-.035,-.0375,-.034][m],t=n+.0011*m,r=[.0097,.0119,.01207,.0113][m],d=[[.034,n+.001,.037,.012,.011],[.012,n-.001,.041,r*1.07,r*1.06],[-.005,t,.039,r*.957,r*.943],[a*.62,t+71e-5,.033,r*.97,r*1.09],[a*.92,t+.003,.023,r*.928,r],[a,t+.003,.01,r*.961,r],[a,t+.002,-.006,r*.88,r*.914],[a*.81,t+.001,-.019,r*.861,r*.927],[a*.48,t+.001,-.03,r*.757,r*.828],[a*.34,t+.001,-.032,r*.44,r*.493],[a*.235,t+.001,-.032,.0017,.0016]],c=s(e,d,C1,814+m*43,.00193,29,20),p=c[2].reduce((h,x,z,v)=>x.z+.46*x.y>v[h].z+.46*v[h].y?z:h,0),f=c.slice(0,24).map(h=>h[p].toArray());e.hose(f,464e-6,7958110,5,27)}const M=[[.089,.172,.049,.022,.018],[.077,.182,.051,.02,.02],[.064,.193,.047,.018,.019],[.054,.202,.05,.016,.018],[.048,.205,.055,.0158,.0162],[.04,.207,.06,.015,.0134],[.038,.206,.059,.013,.0131],[.034,.205,.057,.009,.0094],[.031,.204,.055,.004,.0044]];e.coat(()=>{const m=s(e,M,4275769,341,.00153,32,24),n=m[16].reduce((a,t,r,d)=>t.z>d[a].z?r:a,0);e.hose(m.map(a=>a[n].toArray()),76e-5,4406841,5,34);for(const a of[16,18]){const t=m[a];e.hose(Array.from({length:17},(r,d)=>t[(n+d+16)%24].toArray()),5e-4,4801081,6,21)}},.84),e.mesh(i,l.suit)}function $n(i,l,s,e){const o=new J(.207,311),b=7629914;e(o,[[0,0,-.012,.027,.028],[0,0,.006,.034,.033],[0,0,.027,.039,.04],[0,0,.077,.049,.048],[0,0,.11,.064,.057],[0,0,.156,.065,.063],[0,0,.243,.072,.069],[0,0,.311,.08,.073],[0,.005,.392,.083,.077],[0,.002,.438,.064,.056]],4671547,416,.0118,86,38);const m=[[-.034,.025,.026],[-.027,.037,.042],[-.02,.042,.047],[-.012,.041,.045],[.008,.043,.046],[.016,.047,.047],[.024,.049,.047],[.031,.048,.044],[.046,.05,.047],[.052,.053,.051],[.057,.054,.052],[.062,.052,.05],[.074,.055,.055],[.082,.057,.055],[.084,.054,.053]].map(([f,h,x],z)=>Array.from({length:40},(v,g)=>{const A=Y*g/40,T=.00167*Math.sin(A*7+z*.368)+76e-5*Math.cos(9*A-1.1*z);return U((h+T)*Math.cos(A),(x+T)*Math.sin(A),f+.00139*Math.sin(4*A+z*.197)+.00237*Math.cos(2*A))}));o.surface(m,f=>f<3?9273452:f<7?b:f===9?E1:5919560,!1,!0,.3);for(const f of[2,6,10,13]){const h=m[f].map(x=>x.clone().multiplyScalar(1.012).toArray());o.hose(h.concat(h.slice(0,2)),.00107,f===2?10262148:E1,5,49)}o.coat(()=>o.surface(m.slice(3,6).map(f=>f.map(h=>U(h.x*1.044,h.y*1.044,h.z))),xa,!1));const n=[[.024,.056,.103],[.026,.059,.166],[.031,.066,.237],[.031,.072,.309],[.024,.074,.337]],a=new Ze(n.map(f=>U(...f)));for(const f of[-1,1])o.hose(n.map(([h,x,z])=>[h+.007*f,x-.003*f,z]),.004,4933944),o.hose(n.map(([h,x,z])=>[h+.013*f,x-.005*f,z]),.00153,b);for(let f=0;f<48;f++){const h=a.getPointAt(f/48);o.box(h.x+.001*(f%2),h.y,h.z,.007,.0034,.0027,10525058,[0,0,-.38])}o.coat(()=>{o.box(.023,.058,.112,.015,.008,.023,Dt,[.024,.02,-.347]),o.box(.022,.063,.139,.009,.004,.048,Qo,[-.042,0,-.38])});const t=o.mesh(i,s.suit),r=U(),d=U(),c=U(0,0,1);function p(){t.position.set(.111,.157,.063).applyQuaternion(l.quaternion).add(l.position),r.set(.326,.954,t.position.z),r.z+=Math.sqrt(Math.max(.01,.391**2-t.position.distanceToSquared(r))),d.subVectors(r,t.position),t.quaternion.setFromUnitVectors(c,d.normalize())}return p(),p}function Yn(i,l){const n=[[-.181,.098,.121,.109,.013],[-.166,.129,.141,.139,.015],[-.145,.153,.165,.149,.01],[-.136,.161,.177,.156,.004],[-.131,.162,.178,.158,.004],[-.122,.164,.181,.163,.003],[-.096,.172,.186,.166,.001],[-.044,.183,.191,.173],[.016,.184,.194,.179],[.054,.181,.193,.177],[.082,.177,.188,.168],[.109,.169,.18,.16],[.134,.156,.163,.143],[.156,.14,.148,.129],[.174,.12,.129,.111],[.19,.098,.106,.091],[.202,.074,.082,.071],[.211,.049,.056,.046],[.216,.024,.026,.023],[.217,.008,.009,.008]].map(([f,h,x,z,v=0])=>Array.from({length:56},(g,A)=>{const T=Y*A/56;return U(h*Math.sin(T),f,v+Math.cos(T)*(Math.cos(T)>0?x:z))}));i.surface(n,(f,h)=>{if(f<5)return[2105115,4275767,1447447,7960169,1447447][f];if(h===0||h===55)return 9126693;const x=Math.min(h,55-h);return f<9&&x<11?9670787:x>=10&&x<=16&&f>=10&&f<15-(Math.abs(x-13)>2?1:0)?8750201:x===18&&f>12?13153940:12828333},!0,!0,.72);function a(f,h){const x=h*h,z=-.095+.032*x+.067*Math.exp(-24*x),v=.148-.039*x-.036*x*x,g=z+(v-z)*f,A=h*(1.445+.106*Math.sin(f*Math.PI)-.076*(1-f)),T=Math.sqrt(1-((g-.021)/.207)**2);return U(.215*Math.sin(A)*T,g,-.016-.224*Math.cos(A)*T)}const t=Array.from({length:20},(f,h)=>Array.from({length:45},(x,z)=>a(h/19,1-z/22)));l.surface(t,2169622,!1,!1);for(const f of[t[0],t.at(-1)])i.hose(f.map(h=>h.toArray()),f===t[0]?.0046:.0065,1447447,8,44);const r=t.at(-1),d=(f,h,x)=>r.map((z,v)=>{const g=Math.abs(v-22)/22;return U(z.x*f,z.y+h*(1+.23*g),z.z*f+x*(1-g))}),c=[d(1.006,.001,-.003),d(1.018,.006,-.006),d(1.033,.009,-.005),d(1.043,.013,-.006),d(1.04,.021,-.005),d(1.026,.038,.004),d(1.008,.051,.024),d(.961,.061,.047),d(.869,.069,.093),d(.684,.073,.129),d(.551,.071,.181)];i.surface(c,(f,h)=>f===0?1447447:f===1?12826531:f===2?4604728:h===12||h===31?11771511:f===6&&(h<8||h>35)?8812385:12828333,!1,!1,.968);for(let f=2;f<43;f+=4){const h=c[5][f],x=U(h.x,h.y*.48,h.z).normalize();i.beam(h.clone().addScaledVector(x,-.004).toArray(),h.clone().addScaledVector(x,.0024).toArray(),.007,4604728,.007,9),i.beam(h.toArray(),h.clone().addScaledVector(x,.0028).toArray(),.0046,12826531,.0046,7)}for(const f of[6,26,38]){const h=c[4][f],x=c[5][f],z=U(h.x,.071,h.z).normalize(),v=h.clone().lerp(x,.2).addScaledVector(z,72e-5),g=[.18,-f*.046+1,.02];i.box(...v.toArray(),.016,.006,.0013,f===6?6693138:7563600,g)}i.surface([r,r.map(f=>U(f.x*.99,f.y+.007,f.z+.002)),r.map(f=>U(f.x*.957,f.y+.009,f.z+.012)),r.map(f=>U(f.x*.77,f.y-.019,f.z*.66))],f=>f===0?4735544:f===1?3814960:1447447,!1,!1,.95);for(const f of[-1,1]){const h=(v,g,A)=>[v*f,g,A];i.hose(t.map(v=>v[f===1?0:44].toArray()),.0053,2828580,7,20),i.at(f*.207,.037,-.063,[.023,-.304*f,.076*f],()=>{i.fair([[-.072,.022,-.051,.043],[-.068,.028,-.062,.051],[-.061,.032,-.064,.056],[-.047,.035,-.066,.06],[-.026,.037,-.065,.064],[.014,.038,-.064,.067],[.047,.029,-.058,.053],[.075,.022,-.039,.023]],(v,g)=>v===0?7826009:v===1?1447447:v===6?4604728:g===5?11906971:14801605,.465,28,3);for(const v of[-.031,.027]){const g=v>0;i.barrel(0,v,[[-.0794,.0117],[-.0796,.0133],[-.0792,.0146],[-.078,.0152],[-.0777,.016],[-.0761,.0165],[-.0755,.0178],[-.0748,.0188],[-.0716,.0191],[-.068,.0181]],A=>[7566440,12826531,5393728,11836529,4604728,1447447,9013113,5461326,2828580][A],28,!1),i.barrel(0,v,[[-.0788,.004],[-.0786,.007],[-.0781,.0093],[-.0773,.0114],[-.076,.0127],[-.075,.0134]],A=>(g?[14871518,10333349,6452857,3160372,4671032]:[11511434,4670776,6381392,9406318,2697766])[Math.max(0,A)]??9209209,28,!0);for(let A=0;A<8;A++){const T=A*Y/8+.128,S=.0162;i.box(S*Math.cos(T),v+S*Math.sin(T),-.077,.0029,.0019,.0024,4604728,[0,0,T])}g||(i.tube(0,v,-.079,.0054,.0019,4604728,6),i.box(0,v,-.0803,.008,.0012,.001,1447447,[0,0,-f*.71]));for(const A of[-.018,.018]){const T=v*1.491;i.tube(A,T,-.072,.003,.003,4604728,12),i.tube(A,T,-.0736,.0022,.001,12826531,10),i.box(A,T,-.0744,.0036,8e-4,6e-4,2828580,[0,0,29*A])}}i.box(0,-.001,-.072,.027,.013,.002,2828580);for(let v=0;v<4;v++)i.box(0,.003-v*.0027,-.073,.024,94e-5,.0015,9603701,[-.254,0,0]);i.box(.024*f,0,-.071,.005,.035,.003,5064507),i.box(.024*f,.005,-.073,.003,.011,.002,11950633),i.box(.034*f,.011,-.012,.003,.031,.067,7498071);for(let v=0;v<8;v++)i.box(.036*f,.011,-.038+v*.0075,.001,.024,.003,2630943)});const z=[[.211,.028,-.069],[.215,.024,-.027],[.202,.022,.004],[.19,.018,.038],[.17,.009,.086],[.137,-.004,.139],[.079,-.021,.179],[0,-.026,.2]].map(([v,g,A],T)=>{const S=T<3?.023:.018;return[U(v*f,g-S,A),U(v*f,g+S,A)]});i.surface(f<0?z.slice().reverse():z,2236187,!1,!1);for(const v of[0,1])i.hose(z.map(g=>g[v].toArray()),.0025,2828580,5,17);i.hose([h(.154,-.102,.046),h(.136,-.109,.124),h(.091,-.104,.163),h(.067,-.083,.187),h(.044,-.053,.191)],.007,2368544,7,14),i.at(f*.185,0,0,[0,f*Math.PI/2,0],()=>{const v=(g,A,T,S,u)=>{i.barrel(-g*f,A,[[T-.004,S],[T,S],[T+.0016,S*.78]],u,10,!0),i.box(-g*f,A,T+.0016,S*1.26,S*.24,9e-4,2959907,[0,0,f*(g*9+A*3)])};i.barrel(.047*f,.026,[[.004,.031,.049],[.027,.033,.049],[.033,.032,.046],[.036,.027,.044]],2828580,18,!0),i.barrel(.047*f,.026,[[.034,.019],[.038,.018],[.04,.015]],1447447,18,!0),v(-.047,.026,.043,.011,4604728);for(const g of[-.006,.059])v(-.047,g,.038,.0046,6643794);for(const g of[.002,.014])i.box(-g*f,.018,.023,.007,.055,.011,5262659,[0,0,-f*.18]);for(let g=0;g<6;g++)i.box(-(.021+g*.004)*f,.017-g*6e-4,.016-g*.0013,.0018,.039,.002,4670008);i.at(.001*f,-.069,.003,[0,0,-.38*f],()=>{i.barrel(0,0,[[-.027,.097,.05],[.001,.093,.049],[.011,.085,.044],[.014,.073,.04]],9144443,24,!0),i.barrel(.006*f,0,[[.012,.072,.031],[.021,.07,.028],[.023,.068,.025]],6577485,18,!0),i.box(.012*f,0,.025,.119,.036,.01,12826531),i.box(.018*f,0,.031,.094,.023,.004,5393472),i.box(.034*f,0,.035,.08,.017,.008,12424272);for(let g=0;g<6;g++)i.tube((.052-g*.01)*f,.0145,.031,.0023,.0026,1447447,6);i.barrel(-.012*f,0,[[.028,.042,.022],[.037,.04,.021],[.042,.032,.017]],14077880,14,!0);for(let g=0;g<3;g++)i.box((.001-g*.009)*f,0,.0425,.004,.011,.0018,11092774,[0,0,.3]);for(const g of[-.06,.041])v(g,0,.035,.0064,9999239);v(.06,-.013,.014,.0043,12424272)})});for(const v of[-.009,.009]){const g=[h(.194,-.093+v,-.057),h(.183,-.101+v,-.103),h(.153,-.109+v,-.142),h(.102,-.117+v,-.185),h(.069,-.114+v,-.213)];i.hose(g,.012,1447447,8,11),i.hose(g.map(([A,T,S])=>[A+.009*f,T,S-.008]),.0019,6379852,5,11)}i.hose([h(.175,-.094,-.018),h(.181,-.126,-.052),h(.145,-.162,-.106),h(.091,-.176,-.113),h(.081,-.195,-.04)],.009,2828580,7,12),i.at(...h(.157,.126,.037),[0,f*1.39,-f*.545],()=>{i.barrel(0,0,[[-.014,.047,.024],[0,.045,.024],[.005,.041,.02]],5525316,16,!0),i.barrel(0,0,[[.003,.04,.02],[.01,.038,.018],[.012,.036,.014]],9933183,16,!0);for(const v of[-1,1])i.tube(.025*v,0,.012,.005,.003,5919815,9);for(let v=-2;v<=2;v++)i.box(.005*v,0,.013,.0016,.018,.002,12826531)})}const p=[[-.262,.024,-.139,-.081],[-.25,.054,-.157,-.057],[-.233,.074,-.168,-.025],[-.22,.083,-.169,-.014],[-.19,.093,-.172,-.037],[-.164,.104,-.164,-.064],[-.13,.108,-.15,-.067]];i.fair(p,2631461,.9,40,4),i.fair([[-.258,.025,-.131,-.088],[-.251,.041,-.139,-.057],[-.235,.062,-.136,-.021],[-.218,.077,-.134,-.009],[-.206,.081,-.147,-.017],[-.18,.09,-.158,-.061],[-.143,.089,-.159,-.083]],5197897,.91,36,4);for(const f of[-1,1])i.hose([[.002*f,-.016,-.229],[.044*f,-.044,-.229],[.069*f,-.068,-.225],[.079*f,-.09,-.212],[.091*f,-.105,-.192],[.088*f,-.136,-.183]],.0057,2828580,7,12),i.barrel(.053*f,-.117,[[-.263,.017],[-.26,.023],[-.248,.024],[-.23,.024]],1447447,14,!0),i.tube(.053*f,-.117,-.264,.01,.005,4604728,10),i.tube(.053*f,-.117,-.267,.003,.003,12424272,7);i.barrel(0,-.116,[[-.287,.029],[-.277,.04],[-.269,.041],[-.265,.05],[-.259,.052],[-.246,.053],[-.237,.049]],f=>f===2?4604728:1447447,20,!0),i.at(0,-.149,-.294,[Math.PI*.402,0,0],()=>{i.barrel(0,0,[[-.035,.029],[-.022,.035],[-.014,.037],[.008,.037],[.011,.04],[.015,.04],[.018,.033],[.028,.032]],f=>f===2?9999750:f===4?12826531:2828580,18,!0)})}function st(i,l,s,e,o=.007,b=58,w=32){const M=u0(e),m=[],n=[],a=[],t=l.map(f=>f.slice(0,3)),r=new Ze(t.map(f=>U(...f))),d=r.computeFrenetFrames(b,!1),c=r.getSpacedPoints(b),p=Array.from({length:12},(f,h)=>[M(.028,.994),M(0,Y),M(.013,.039),M(.37,1.43)]);for(let f=0;f<=b;f++){const h=f/b,x=r.getUtoTmapping(h)*(l.length-1),z=Math.min(l.length-2,Math.floor(x)),v=x-z,g=c[f],A=R=>i0.lerp(l[z][R],l[z+1][R],v),T=A(3),S=A(4),u=d.normals[f],k=d.binormals[f],y=[];for(let R=0;R<w;R++){const P=R*Y/w,E=Math.sin(P),F=Math.cos(P);let N=.23*Math.sin(P*7+2*h)+.28*Math.cos(P*4-4*h)+.142*Math.sin(104*h+8*E+e);for(const[_,V,C,D]of p){const q=(h-_+.047*Math.sin(P+V))/C;N+=D*(.44+.59*Math.cos(2*P+V))*(Math.exp(-q*q)-.82*Math.exp(-((q-1.09)**2)))}const L=o*N*Math.min(1,h*13,(1-h)*12);y.push(g.clone().addScaledVector(u,(T+L)*F).addScaledVector(k,(S+L)*E))}f%2===0&&(m.push(y[Math.floor(w*.53)].toArray()),n.push(y[Math.floor(w*.04)].toArray())),a.push(y)}if(i.surface(a,s,!0,!0,-.24),o>.004&&w>34)for(const f of[m,n])i.hose(f,.00196,4867385,6,39);return a}function Xn(i,l,s,e){const o=new J,b=Ee(384,512,(w,M,m)=>{w.fillStyle="#d6d1bb",w.fillRect(0,0,M,m),w.fillStyle="#29312f",w.font="bold 22px Menlo, monospace",w.fillText("MERIDIAN   /   FLT 017",26,53),w.fillRect(21,66,341,3),w.font="bold 17px Menlo, monospace",w.fillText("DESCENT          TEST CARD 3",28,97),w.font="16px Menlo, monospace";const n=["TRANSFER      108 KM","ENTRY          38 KM","MAX HEAT       24 KM","SUBSONIC      INHIBIT","RANGE PASS    3100 M","FJORD          110 M","GO AROUND     MANUAL"];for(let a=0;a<n.length;a++){const t=128+a*36;w.fillRect(28,t+13,320,1),w.fillText(n[a],29,t),w.strokeStyle="#515249",w.strokeRect(308,t-13,16,16),(a===0||a===1)&&(w.strokeStyle="#194057",w.lineWidth=3,w.beginPath(),w.moveTo(307,t-9),w.lineTo(315,t+2),w.lineTo(337,t-18),w.stroke()),w.lineWidth=1}w.font="italic 21px Georgia, serif",w.fillStyle="#25415c",w.fillText("Check return pressure",36,402),w.fillText("before the bank",39,431),w.fillStyle="#262522";for(let a=0;a<35;a++)w.fillRect(32+a*3.17,464,1+a%2,21);w.font="13px Menlo, monospace",w.fillText("REV 02  •  17 041",204,483)});se(l,i,o)(-.213,.877,-3.431,[-1.44,-.124,-.091],()=>{l.box(0,0,-.009,.183,.252,.016,2565923),i.box(0,0,0,.169,.237,.006,9145992),i.box(-.002,0,.004,.151,.211,.003,12433318,[0,0,.034]),o.face([U(-.073,-.105,.006),U(.073,-.105,.006),U(.073,.105,.006),U(-.073,.105,.006)],16777215,[[0,0],[1,0],[1,1],[0,1]]),i.box(0,.105,.011,.084,.021,.011,3355181),i.box(0,.101,.017,.081,.007,.003,10066059),i.tube(.083,-.018,.014,.006,.181,3421749,10,[Math.PI/2,0,0]);for(const w of[.051,-.086])i.box(.083,w,.015,.018,.012,.019,7960949);for(const w of[-.031,.031])i.tube(w,.109,.018,.0035,.004,11775900,9)}),o.mesh(s,e.label(b,!0),!1)}function Zn(i,l,s,e,o){const b=new J(.293,9134),w=8484705,M=6643017,m=3749934,n=3157801;for(const a of[-1,1]){e.box(.235*a,.572,-3.924,.18,.077,.201,4540232,[-.29,0,0]);for(let h=0;h<6;h++)e.box(.235*a,.611+h*.0081,-3.857-.024*h,.165,.012,.013,1513752);s.box(.23*a,.568,-3.827,.154,.044,.248,n),st(b,[[.229*a,.59,-3.854,.058,.037],[.221*a,.62,-3.739,.079,.054],[.226*a,.68,-3.641,.09,.066],[.224*a,.731,-3.568,.101,.089],[.211*a,.739,-3.486,.105,.105],[.193*a,.732,-3.292,.123,.106],[.157*a,.704,-3.097,.139,.123],[.143*a,.696,-2.905,.141,.119]],w,1279+a*11,.009,83,42);for(const h of[-3.49,-3.333]){const x=a*(h<-3.4?.208:.197);b.barrel(x,.732,[[h-.023,.111,.112],[h-.019,.118,.117],[h+.019,.119,.117],[h+.023,.113,.114]],M,30),e.box(x+.099*a,.806,h,.033,.013,.049,9012342,[0,0,-a*.641]),e.box(x+.099*a,.812,h,.026,.009,.039,n,[0,0,-a*.641])}const t=[[a*.044,.774,-3.139],[a*.123,.844,-3.185],[a*.207,.858,-3.217],[a*.279,.831,-3.251],[a*.342,.77,-3.279],[a*.388,.638,-3.301]],r=new Ze(t.map(h=>U(...h))),d=[-.03,.03].map(h=>r.getSpacedPoints(24).map(x=>x.add(U(0,.003,h))));b.surface(a>0?d.slice().reverse():d,3816244,!1,!1,.49);for(const h of d)b.hose(h.map(x=>x.toArray()),.0023,6973266,6,27);e.at(a*.205,.866,-3.214,[0,a*.38,0],()=>{for(const h of[-1,1])e.box(.034*h,0,0,.008,.013,.079,10264214),e.box(0,.001,.035*h,.065,.013,.009,8619135);e.box(0,-.004,0,.011,.012,.066,12829615)});const c=[[-.073,-.162],[-.097,-.093],[-.102,.013],[-.079,.096]];for(let h=0;h<3;h++)b.hose(c.map(([x,z],v)=>[a*(.211-x+.002*h),.719+.01*h+(v-1)*.006,-3.461+z]),h===1?.00391:.00192,h===1?9799792:5852992,6,12);const p=new Ze([U(.488*a,.637,-3.75),U(.431*a,.747,-3.587),U(.39*a,.767,-3.38),U(.375*a,.704,-3.231),U(.331*a,.787,-3.067),U(.304*a,.971,-2.939)]);s.hose(p.points.map(h=>h.toArray()),.017,m,9,42);const f=U(0,0,1);for(let h=0;h<65;h++){const x=(h+.41)/65,z=p.getPointAt(x),v=new q0().setFromUnitVectors(f,p.getTangentAt(x));e.tube(...z.toArray(),h%25?.0198:.021,h%25?.007:.017,h%25?3487023:8420975,10,v)}}return Xn(e,s,i,o),Kn(l,o,st),b.mesh(i,o.suit),$n(i,l,o,st)}function Qn(i,l){const s=new J(.21,940),e=new J(.19,23),o=new J(.41,768),b=new J(.3,38),w=new W0,M=new W0,m=1908768,n=3750970,a=9536099,t=13748917,r=6579279,d=11577495,c=11570260;i.add(w),w.add(M),M.position.set(0,1.462,-3.025);function p(u,k,y,R=28){const P=k.map(([E,F,I,N,L=0])=>Array.from({length:R},(_,V)=>{const C=V*Y/R;return U(F*Math.sin(C),E,L+Math.cos(C)*(Math.cos(C)>0?I:N))}));u.surface(P,y,!0,!0,.34)}p(s,[[.72,.199,.132,.12,-2.925],[.91,.23,.17,.167,-2.952],[1.093,.257,.191,.191,-2.94],[1.156,.26,.162,.17,-2.94],[1.207,.244,.144,.15,-2.945],[1.238,.195,.144,.122,-2.954],[1.275,.121,.12,.109,-2.965],[1.362,.116,.113,.109,-2.983]],t),p(s,[[1.151,.218,.182,.194,-2.959],[1.176,.244,.193,.201,-2.96],[1.205,.231,.196,.201,-2.969],[1.233,.221,.185,.196,-2.978],[1.256,.187,.172,.18,-2.983],[1.268,.174,.155,.159,-2.986]],(u,k)=>u===0||u===4?8420460:k===10&&u>1?10962727:t,44),p(e,[[1.234,.195,.168,.177,-2.978],[1.247,.201,.184,.184,-2.978],[1.252,.202,.185,.188,-2.978],[1.257,.202,.185,.188,-2.978],[1.263,.193,.175,.18,-2.978],[1.269,.196,.177,.18,-2.978],[1.278,.181,.167,.172,-2.978],[1.282,.172,.156,.15,-2.978]],u=>[n,d,11697220,6579812,m,9142893,n][u],48),p(e,[[1.252,.134,.127,.13,-2.964],[1.264,.148,.143,.149,-2.967],[1.294,.139,.133,.135,-2.978],[1.31,.127,.128,.131,-2.985],[1.374,.12,.117,.116,-2.99]],3487026);for(const u of[-1,1]){const k=(N,L,_)=>[N*u,L,_],y=u===1?[.392,.972,-3.015]:[-.356,.903,-2.995];st(s,[[...k(.169,1.176,-2.953),.088,.09],[...k(.216,1.17,-2.957),.109,.116],[...k(.252,1.149,-2.965),.126,.135],[...k(.298,1.104,-2.968),.125,.129],[...k(.324,1.054,-2.978),.118,.117],[...y,.094,.096],[y[0],y[1]-.04,y[2]-.03,.072,.073]],N=>N<31?t:N===31?9143927:N<37?u===1?10303523:6317156:N===37?9733232:12366751,942+83*u,.01,55,37);const R=[k(.144,.835,-3.138),k(.154,1.067,-3.146),k(.169,1.14,-3.158),k(.186,1.213,-3.137),k(.209,1.264,-3.058),k(.222,1.28,-2.967),k(.225,1.256,-2.875),k(.209,1.198,-2.71)],P=new Ze(R.map(N=>U(...N))),E=P.getSpacedPoints(39),F=(N,L,_)=>{const V=P.getTangentAt(N/39);return E[N].clone().add(U(L,V.z*_,-V.y*_))},I=E.map((N,L)=>[[-.037,0],[-.037,-.006],[.037,-.006],[.037,.002],[.034,.005],[.024,.005],[.022,.007],[-.022,.007],[-.024,.005],[-.034,.005]].map(([_,V])=>F(L,_,V)));s.surface(I,(N,L)=>L===3||L===9?11773063:N===20||N===21?5590590:a,!0,!0,.974);for(const N of[-1,1]){e.hose(E.map((L,_)=>F(_,.031*N,.005).toArray()),.0012,13419684,5,34);for(let L=13;L<26;L++)e.beam(F(L,.027*N,.006).toArray(),F(L,.027*N,.006).lerp(F(L+1,.027*N,.006),.52).toArray(),.0014,4472107)}st(s,[k(.195,.967,-3.091).concat([.084,.039]),k(.193,1.11,-3.106).concat([.087,.049]),k(.213,1.197,-3.068).concat([.077,.062]),k(.234,1.219,-2.977).concat([.066,.067])],4671803,29+u,.006,24,16),e.at(u*.174,1.161,-3.164,[-.29,0,-.168*u],()=>{for(const N of[-.044,.044])e.box(N,0,0,.009,.089,.021,d);for(const N of[-.043,.043])e.box(0,N,0,.089,.009,.019,d);e.tube(0,0,-.009,.011,.09,c,12,[0,Math.PI/2,0]),e.box(0,.016,-.018,.076,.026,.011,3683892)}),e.hose([k(.123,1.23,-2.973),k(.12,1.182,-3.101),k(.096,1.07,-3.153),k(.075,.92,-3.132)],.016,n,9,15)}st(s,[[-.351,.906,-3.004,.091,.099],[-.375,.924,-3.166,.09,.092],[-.411,.943,-3.308,.079,.076],[-.424,.962,-3.42,.056,.063]],r,915,.008,30,19),st(s,[[-.424,.963,-3.393,.062,.062],[-.427,.967,-3.486,.067,.068],[-.424,.917,-3.539,.049,.043]],m,111,.004,15,16),e.at(-.076,.987,-3.158,[-.276,0,.117],()=>{e.fair([[-.055,.042,-.057,.051],[-.046,.058,-.071,.059],[-.016,.062,-.078,.062],[.041,.071,-.079,.069]],3751739,.53,16),e.barrel(0,0,[[-.068,.031],[-.061,.038],[-.055,.039],[-.052,.046],[-.047,.046],[-.042,.043]],u=>u===1?c:u===3?d:m,20,!0);for(const u of[-1,1])for(const k of[-1,1])e.tube(.038*u,.042*k,-.057,.004,.01,d,9);e.box(.016,-.061,-.054,.05,.009,.009,13326383)}),e.at(.074,1.027,-3.119,[-.103,-.105,.074],()=>{s.fair([[-.04,.052,-.083,.051],[-.035,.065,-.087,.057],[.012,.069,-.093,.059]],12367523,.31,20,2);for(const u of[-.054,.054])e.box(u,-.011,-.042,.004,.127,.003,8681574);e.box(0,.031,-.043,.107,.021,.007,6512210);for(let u=0;u<23;u++)e.box(-.047+u*.0042,.031,-.046,.0025,.008,.002,d);e.box(.024,.018,-.053,.014,.035,.006,8746583,[.19,0,-.217]),e.box(-.01,-.018,-.043,.067,.028,.003,2705502);for(let u=0;u<4;u++)e.box(-.033+u*.009,-.018,-.045,.004,.018,.001,t,[0,0,.34]);e.box(.013,-.018,-.045,.009,.018,.001,12338726)}),s.mesh(w,l.suit),e.mesh(w,l.trim),Yn(o,b);const f=new Ze([[0,-.124,-.268],[.002,-.149,-.298],[-.014,-.226,-.312],[-.053,-.308,-.312],[-.089,-.376,-.293],[-.092,-.441,-.253],[-.076,-.456,-.186]].map(u=>U(...u))),h=f.computeFrenetFrames(144,!1),x=f.getSpacedPoints(144),z=x.map((u,k)=>Array.from({length:18},(y,R)=>{const P=R*Y/18,E=[.025,.028,.028,.025][k%4];return u.clone().addScaledVector(h.normals[k],Math.cos(P)*E).addScaledVector(h.binormals[k],Math.sin(P)*E)})),v=o.p.length/3;o.surface(z,u=>u<14?n:u%4===1?5855574:3092783,!1,!0);const g=u=>x.filter((k,y)=>y%6===0).map((k,y)=>k.clone().addScaledVector(h.normals[y*6],u*.028).addScaledVector(h.binormals[y*6],-.006).toArray());o.hose(g(1),.0043,2302237,8,38);for(const u of[33,75,116]){const k=f.getTangentAt(u/144);o.tube(...x[u].toArray(),.0305,.012,u===75?8552564:2434853,18,new q0().setFromUnitVectors(U(0,0,1),k))}const A=o.mesh(M,l.helmet),T=Jn(A.geometry,v);return b.mesh(M,l.visor),{helmet:M,animate:S};function S(u,k,y){if(w.visible=y<.888,!w.visible)return;M.position.y=1.462+.0035*Math.sin(k*1.573)-.011*u.vector.y;const R=Math.sin(k*.524+.55+.39*Math.sin(k*.183)),P=R*i0.smoothstep(Math.abs(R),.54,.963);M.rotation.set(-.057+.065*Math.cos(k*.685)+.117*u.spin.x,.231*P+.031*Math.sin(k*.75)+.28*u.spin.y,-.031*Math.cos(k*.437)+.047*u.spin.z,"YXZ"),T(M)}}function Jn(i,l){const{position:s,normal:e}=i.attributes,o=new q0,b=U(),w=U(),M=s.array.slice(l*3),m=e.array.slice(l*3),n=new Float32Array(M.length/3);for(let a=0;a<n.length;a++)n[a]=i0.smoothstep(-M[a*3+1],.215,.413);for(const a of[s,e])a.setUsage(Ie);return a=>{o.copy(a.quaternion).invert();const t=1.462-a.position.y;for(let r=0,d=0;r<n.length;r++,d+=3){const c=n[r];if(c){b.fromArray(M,d),b.y+=t,b.applyQuaternion(o),w.fromArray(m,d).applyQuaternion(o);for(let p=0;p<3;p++)s.array[3*l+d+p]=M[d+p]*(1-c)+b.getComponent(p)*c,e.array[3*l+d+p]=m[d+p]*(1-c)+w.getComponent(p)*c}}for(const r of[s,e])r.clearUpdateRanges(),r.addUpdateRange(3*l,M.length),r.needsUpdate=!0}}function er(){const i=new J,l=Ee(2048,1024,()=>{}),s=l.image.getContext("2d");s.textAlign="center",s.textBaseline="middle";const e=u0(38012),o=new Map,b=(a,t,r,d,c,p,f,h,x,z)=>{const v=p/2048,g=1-(f+x)/1024,A=v+h/2048,T=g+x/1024;i.face([U(a-d/2,t-c/2,r),U(a+d/2,t-c/2,r),U(a+d/2,t+c/2,r),U(a-d/2,t+c/2,r)],new xo(z,z,z),[[v,g],[A,g],[A,T],[v,T]])};function w(a,t,r,d,c,p,f="#f4f2dd",h=.41){const x=a+f;if(!o.has(x)){const g=o.size;if(g>=80)throw new Error("Instrument atlas is full");const A=g%10*204,T=Math.floor(g/10)*64;o.set(x,[A,T]),s.save(),s.translate(A+102,T+34),s.font="600 52px Helvetica Neue, Arial",s.fillStyle=f,s.scale(191/s.measureText(a).width,1),s.fillText(a,0,0),s.restore()}const[z,v]=o.get(x);b(t,r,d,c,p,z,v,204,64,h)}const M=["CABIN","FLOW","MAIN","ELECT"];for(const[a,t]of M.entries()){s.save(),s.translate(256+a*512,768);const r=s.createRadialGradient(-75,-146,18,0,0,239);r.addColorStop(0,"#35414a"),r.addColorStop(1,"#101416"),s.fillStyle=r,s.beginPath(),s.arc(0,0,252,0,Y),s.fill();const d=(c,p,f,h,x)=>{s.save(),s.rotate(c),s.fillStyle=h,s.fillRect(-x*.5,-f,x,f-p),s.restore()};for(let c=0;c<51;c++){const p=(c/50-.5)*4.93;d(p,c%5?199:180,220,c>=45?"#f1a952":"#d6e0d3",c%5?3.5:7),c%5===0&&(s.fillStyle="#e2e5d9",s.font="bold 33px Arial",s.fillText(String(c/5),Math.sin(p)*155,-Math.cos(p)*155))}s.font="bold 32px Helvetica",s.fillText(t,0,74),s.font="25px Menlo",s.fillText(["kPa","L/M","BAR","V DC"][a],0,114),s.fillStyle="#202522",s.fillRect(-87,145,174,41),s.font="bold 29px Menlo",s.fillStyle="#fed193",s.fillText(["101.3","006.2","8.92","28.53"][a],0,167),d([.68,-.51,1.24,-.16][a],-34,189,"#fff3c7",10),s.beginPath(),s.arc(0,0,24,0,Y),s.fillStyle="#787b76",s.fill(),s.beginPath(),s.arc(0,0,17,0,Y),s.fillStyle="#1b1e22",s.fill(),s.restore()}for(let a=0;a<1570;a++)s.clearRect(e(0,2048),e(512,1024),e(.51,3.88),e(.13,2.65));function m(a,t,r,d,c){b(a,t,r,d,d,c*512,512,512,512,.59)}function n(a){i.mesh(a,new Y1({map:l,vertexColors:!0,alphaTest:.28,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),!1)}return{mark:w,dial:m,finish:n,cards:i}}function tr(i,l){return new w0({uniforms:{...l.reading?.uniforms,panel:{value:i},inside:{value:null},seat:{value:new B0},environment:l.probe,noise:l.noise},vertexShader:`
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
    }`})}function or(i,l,s,e){const o=new J,b=[[-.151,0],[.151,0],[.187,.041],[.201,.35],[.191,.389],[.153,.427],[-.153,.427],[-.191,.389],[-.201,.35],[-.187,.041]];o.face(b.map(([m,n])=>U(m,1.178+n,-4.18-.257*n)),16777215,b.map(([m,n])=>[.5+m/.407,n/.427]));const w=new w0({transparent:!0,depthWrite:!1,side:lt,uniforms:{flightData:{value:l},environment:s,noise:e},vertexShader:`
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
    }`}),M=o.mesh(i,w,!1);M.renderOrder=8}const j0=1316891,v0=4343369,l0=658448,fe=7829877,St=12433571,Je=10766101,D1=t0(4057522,2.2),Uo=t0(16746019,1.7),ar=t0(11919341,1.5),_0="#9ed6b0",C0="#dbf3dc",ee="#ffbd74",kt="#92eda0",re="#739c85",g0=U(),et=new q0;function sr(){const i=Ee(2048,384,()=>{});i.anisotropy=1,i.minFilter=wo,i.generateMipmaps=!0;const l=i.image.getContext("2d"),s=(m,n,a,t=24,r=_0,d="left")=>{l.fillStyle=r,l.font="bold "+t+"px Menlo, monospace",l.textAlign=d,l.fillText(m,n,a)},e=(m,n,a,t,r=re,d=2)=>{l.strokeStyle=r,l.lineWidth=d,l.beginPath(),l.moveTo(m,n),l.lineTo(a,t),l.stroke()},o=(m,n,a,t,r,d,c=2)=>{l.beginPath(),l.strokeStyle=d,l.lineWidth=c,l.arc(m,n,a,t,r),l.stroke()},b=(m,n,a,t,r)=>{l.fillStyle=r,l.fillRect(m,n,a,t)},w=no();function M(m,n,a){et.copy(m.orientation).invert();const t=m.velocity.length(),r=m.throttle,d=g0.copy(m.up).negate().applyQuaternion(et),c=Math.atan2(d.x,-d.y),p=Math.asin(A0(d.z,-1,1));l.fillStyle="#020609",l.fillRect(0,0,1536,384);const f=m.boost>.16,{right:h,ahead:x}=so(m.position,w);g0.set(0,0,-1).applyQuaternion(m.orientation);const z=(360+Math.atan2(g0.dot(h),g0.dot(x))*360/Y)%360,v=Math.round(z)%360,g=(L,_,V,C=23,D=_0)=>s(L,_,V,C,D,"center"),A=(L,_,V,C,D,q=2)=>{l.lineWidth=q,l.strokeStyle=D,l.strokeRect(L,_,V,C)};for(const[L,_]of["ENG","FUEL","ELEC","HYD","ECS"].entries())g(_,76+L*90,30,20,L?re:C0),L||A(42,8,68,28,_0);const T=["N1 %","EGT K","FLOW","THR %"];for(let L=0;L<4;L++)g(T[L],256,145+54*L,21,_0);for(let L=0;L<2;L++){const _=129+254*L,V=A0(.33+r*.48+.006*Math.sin(n*3+L*13),0,1),C=472+r*141+L*4,D=[(V*100).toFixed(1),C.toFixed(0),(r*7.31+.42+.03*L).toFixed(2),Math.round(100*A0(r,0,1))],q=-3.31,j=.169;o(_,142,76,q,j,_0,2.2);for(let G=0;G<=20;G++){const Z=q+G*(j-q)/20,Q=Math.cos(Z),W=Math.sin(Z),$=G%5?80:88;e(_+70*Q,142+70*W,_+$*Q,142+$*W,G>=19?ee:C0,G%5?2:3)}const O=q+V*(j-q);e(_+43*Math.cos(O),142+43*Math.sin(O),_+86*Math.cos(O),142+86*Math.sin(O),C0,5),g(L?"R":"L",_+(L?103:-103),103,22);for(let G=0;G<4;G++){const Z=145+G*54;if(g(D[G],_,Z,G?29:35,G===3&&f?ee:C0),G>0){const Q=[0,C/760,(r*7.31+.42)/12,r/1.37][G],W=_+(L?65:-65);e(W,Z-31,W,Z+4,re,3);const $=Z+3-33*Q;e(W-9,$,W+9,$,_0,4)}}}e(23,329,489,329,re,1.6),g(f?"AUG":"MIL",72,361,22,f?ee:kt),g("L   SYNC   R",256,361,22),g("TEST",437,361,20,re),l.save(),l.translate(512,0),l.save(),l.beginPath(),l.arc(256,181,145,0,Y),l.clip(),l.translate(256,181),l.rotate(c),b(-320,-372,640,744,"#27526c");const S=p*177.62;b(-312,S,624,440,"#624636"),e(-248,S,248,S,C0,3);for(let L=-8;L<=8;L++){const _=L%2?25:47;if(L!==0){for(const V of[-1,1])e(V*14,S+L*31,V*(_+14),S+L*31,_0,2);L%2===0&&s(Math.abs(L)*10,74,S+L*31+5,19,C0)}}l.restore(),o(256,181,145,0,Y,re,2.3);for(let L=0;L<21;L++){const _=-2.52+L*.094;e(256+146*Math.cos(_),184+146*Math.sin(_),256+(L%5?155:164)*Math.cos(_),184+(L%5?155:164)*Math.sin(_),C0,3)}e(182,181,227,181,ee,6),e(285,181,330,181,ee,6),e(227,181,256,196,ee,5),e(285,181,256,196,ee,5),b(3,126,115,85,"#0b181e"),s(Math.round(t).toString().padStart(3,"0"),60,173,t>999?39:48,C0,"center"),s("M/S",60,200,20,_0,"center"),s("VEL",15,40,23,_0),s("ATT",494,40,23,_0,"right"),s(Math.round(c*180/Math.PI)+"°",458,178,31,C0,"center"),s("BANK",458,203,18,re,"center");const u=m.assist&&!m.drifting,k=m.airbrake?"BRAKE":m.drifting?"DRIFT":m.jet?"JET":"SPACE";if(s(m.battle?k:u?"ASSIST":"DRIFT",12,362,23,u&&!m.airbrake?kt:ee),s("INERTIAL",495,362,23,re,"right"),l.restore(),l.save(),l.translate(1024,0),m.travel>.56){const L=m.clearance,_=L<9500?Math.round(L):(L*.001).toFixed(2);g("R ALT",83,33,21,L<60?ee:C0),g("V/S",248,33,22,C0),g(m.guided?"AUTO":"MAN",406,33,21,m.guided?kt:ee),l.save(),l.beginPath(),l.rect(7,52,238,261),l.clip();const V=L<500?10:L<9500?100:1e3;for(let q=-6;q<=6;q++){const j=(Math.floor(L/V)+q)*V;if(j<0)continue;const O=183+(L-j)/V*30;e(162,O,j%(V*2)?146:125,O,_0,2),j%(V*2)||s(String(j/V*V),119,O+8,21,_0,"right")}e(162,45,162,315,_0,2),l.restore(),b(15,159,164,49,"#07110d"),A(15,159,164,49,C0,2.5),g(_,96,195,36,L<60?ee:C0),g(L<9500?"M":"KM",203,192,20,_0);const C=m.downrate===0?10:10**Math.ceil(Math.log10(Math.max(10,Math.abs(m.downrate))));for(let q=-6;q<=6;q++)e(q%3?278:264,183+q*19,289,183+q*19,_0,2.4);const D=183+Math.min(1,Math.max(-1,m.downrate/C))*114;e(289,69,289,297,re,2.2),e(292,D,324,D,C0,4.3),g("+"+C,404,80,22),g(-C,404,305,22),g(Math.round(-m.downrate),405,182,36,C0),g("M/S",405,207,20),e(23,327,489,327,re,1.7),g("DRAG "+Math.round(m.drag)+" M/S²",132,360,21),g("HEAT "+Math.round(m.heat*100)+"%",385,360,22,m.heat>.66?ee:_0)}else{s(m.battle?"FLT   REL":"NAV   REL",16,37,23,C0),s(m.battle?"1.6 KM":"4.0 KM",492,37,22,_0,"right"),e(16,54,492,54),l.translate(256,216),l.scale(1,.74);for(const L of[56,116,186])o(0,0,L,0,Y,"#628c73",2);for(let L=0;L<32;L++){let _=L*Y/32,V=L%4?177:136;e(V*Math.sin(_),V*Math.cos(_),188*Math.sin(_),188*Math.cos(_),re,2)}if(e(-201,0,201,0),e(0,-206,0,206),m.battle){const L=a.pilot;et.copy(L.q).invert();for(const _ of a.craft){if(_.death||(g0.copy(_.p).sub(L.p).applyQuaternion(et).multiplyScalar(.116),g0.length()>184))continue;const V=g0.z-.33*g0.y,C=_.side?ee:kt;_===a.target&&o(g0.x,V,12,0,Y,C0,2.9),_.side?(e(g0.x-4,V+4,g0.x,V-4,C,3),e(g0.x,V-4,g0.x+4,V+4,C,3)):b(g0.x-2.5,V-2.5,5,5,C)}et.copy(m.orientation).invert()}else for(const L of a){if(g0.copy(L.position).sub(m.position).applyQuaternion(et).multiplyScalar(.046),g0.length()>185)continue;const _=g0.z-g0.y*.42;e(g0.x,g0.z,g0.x,_,re),b(g0.x-5,_-5,10,10,L.isTraffic?kt:C0)}e(-10,10,0,-13,C0,3),e(0,-13,10,10,C0,3),e(-10,10,10,10,C0,3)}l.restore();for(let L=0;L<384;L+=4)b(0,L,1536,1,"#01090742");l.save(),l.translate(1536,0),l.clearRect(0,0,512,384),l.globalAlpha=.89;const y="#9afdb6";s(String(Math.round(t)).padStart(3,"0"),76,177,25,y,"center"),s("M/S",76,198,16,y,"center"),s(m.battle?Math.ceil(a.shield)+"%":m.travel>.5?m.clearance>9999?(m.clearance/1e3).toFixed(1):Math.round(m.clearance):m.assist?"AUG":"MAN",433,177,22,y,"center"),m.battle?s("SHD",433,198,16,y,"center"):m.travel>.5&&s(m.clearance>9999?"KM":"AGL",433,198,16,y,"center");for(const L of[36,391])l.lineWidth=1.9,l.strokeStyle=y,l.strokeRect(L,147,84,42);const R=Math.floor(z/5)*5;for(let L=-2;L<=3;L++){const _=R+L*5,V=256+Math.tan((_-z)*Y/360)*1418.24;V<48||V>464||(e(V,32,V,_%10===0?50:42,y,2.25),_%10===0&&g(String((_+360)%360/10).padStart(2,"0"),V,26,21,y))}e(247,54,256,44,y,2),e(265,54,256,44,y,2),l.save(),l.beginPath(),l.rect(128,58,256,166),l.clip(),l.translate(256,105),l.scale(1418.24/1121.28,1),l.rotate(c);for(let L=-18;L<=18;L++){const _=p-L*Y/72;if(Math.abs(_)>.149)continue;const V=Math.tan(_)*1121.28,C=L===0?114:70;for(const D of[-1,1])L<0?(e(D*33,V,D*45,V,y,2.2),e(D*54,V,D*C,V,y,2.2)):e(D*33,V,D*C,V,y,2.2),L!==0&&(e(D*C,V,D*C,V+(L<0?-9:9),y,2.3),g(Math.abs(L*5),D*88,V+6,15,y))}l.restore(),g0.copy(m.velocity).applyQuaternion(et);const P=t>2?A0(1418.24*g0.x/Math.max(.1,-g0.z),-179,179):0,E=t>2?A0(-1121.28*g0.y/Math.max(.1,-g0.z),-33,88):0;l.translate(256+P,105+E),o(0,0,10,0,Y,y,2.5),e(-29,0,-10,0,y,2.45),e(29,0,10,0,y,2.45),e(0,-10,0,-19,y,2.45),l.restore();const F=m.battle?"MANUAL":m.guided?"GUIDE":u?"ASSIST":"INERT",I=m.altitude,N=["HDG "+String(v).padStart(3,"0")+"°",I<9999?"ALT "+Math.round(I)+"M":"ALT "+(I*.001).toFixed(1)+"K",F];for(let L=0;L<3;L++){const _=238+48*L;b(1540,_-3,504,48,"#091513"),l.save(),l.translate(2005,_+35),l.scale(1.481,1),s(N[L],0,0,43,L===2?"#82e7bd":"#b4ffd4","right"),l.restore();for(let V=0;V<4;V++)b(1553+V*13,_+9,8,21,V<=L?"#69b592":"#214639");for(let V=0;V<48;V+=3)b(1544,_-2+V,496,1,"#01181425")}i.needsUpdate=!0}return{tex:i,update:M}}function nr(i,l){const s=new W0;i.add(s);const e=new J(1.85),o=new J(1.12),b=new J,w=new J,M=Wn(s,l),m=er(),n=se(e,o,b,w,m.cards),a=sr(),t=(C,D,q,j,O,G,Z)=>{w.face([U(C-j/2,D-O/2,q),U(C+j/2,D-O/2,q),U(C+j/2,D+O/2,q),U(C-j/2,D+O/2,q)],16777215,[[G,0],[Z,0],[Z,1],[G,1]])};function r(C,D,q,j=.006){o.barrel(C,D,[[q-.006,j*1.14],[q+.001,j*1.1],[q+.004,j*.84]],fe,10,!0),o.box(C,D,q+.004,j*1.43,.0018,.001,l0,[0,0,Math.sin(273*C+135*D+267*q)*1.49])}const d=8948098,c=1645600,p=12170920,f=14661463,h=5593426,x="#f6d690";function z(C,D,q,j=.016,O=d,G=.44){o.barrel(C,D,[[q-.002,j*1.21],[q+.004,j*1.17],[q+.009,j*.91]],v0,14,!0),o.lathe(C,D,[[q+.005,j*.85],[q+.008,j],[q+.025,j],[q+.028,j*.851]],(Z,Q)=>Q%2?O:fe,18),e.tube(C,D,q+.029,j*.79,.005,j0,18),o.box(C,D,q+.032,.003,j*1.26,.002,St,[0,0,G])}function v(C,D,q,j,O){o.barrel(C,D,[[q-.023,j*1.08],[q+.003,j*1.1],[q+.012,j],[q+.014,j*.91],[q+.003,j*.892]],v0,26),e.tube(C,D,q,j*.887,.005,l0,28),m.dial(C,D,q+.004,j*1.81,O)}function g(C,D,q,j,O,G,Z){n(D,q,j,[C===1?-.372:-.237,O,0],()=>{const Q=G/2,W=Z/2;if(e.hull([[-.116,Q+.059,-W-.06,W+.062,.234],[.006,Q+.061,-W-.061,W+.061,.23],[.018,Q+.054,-W-.054,W+.054,.219]],C===2?3160380:j0),e.hull([[.017,Q+.016,-W-.015,W+.015,.106],[.032,Q+.01,-W-.01,W+.01,.09]],l0),t(0,0,.0327,G,Z,C/4,(C+1)/4),C===1)for(let $ of[-1,1]){const o0=$*(Q+.033);o.hull([[.016,.033,-W-.019,W+.017,.14,o0],[.021,.031,-W-.015,W+.016,.143,o0],[.023,.029,-W-.013,W+.015,.17,o0]],$===1?12239038:10463913),e.hull([[.022,.022,-W+.01,W-.01,.28,o0],[.027,.021,-W+.011,W-.011,.25,o0]],c),o.hull([[.017,.045,W-.02,W+.045,.21,o0-$*.009],[.024,.044,W-.017,W+.043,.235,o0-$*.009]],$===1?13685961:11120554),o.beam([o0+$*.029,W-.057,.026],[o0-$*.039,W+.043,.026],.0064,8751235,.004);for(let p0 of[W+.024,-W-.001])r(o0+$*.017,p0,.025,.0058);z(o0-$*.016,W+.026,.031,.0128,d,.51*$),$===1&&m.mark("ADI",o0-.038,W+.027,.0245,.026,.011,"#272e32",.71)}for(const $ of[-1,1]){const o0=C===1?9605514:6842728;o.box(0,$*(W+.0023),.03366,G+.006,.0036,.0038,o0,[$*.231,0,0]),o.box($*(Q+.0016),0,.03311,.0031,Z,.0031,o0,[0,$*.249,0]);for(const p0 of[-1,1]){const c0=(Q+.0071)*$,E0=(W-.021)*p0;o.box(c0,E0,.0343,.0148,.023,.004,5000519,[0,$*.22,0]),o.box(c0-$*.006,E0,.0361,.0033,.019,.0031,9672591),r(c0+$*.0022,E0,.0352,.0034)}for(let p0=-2;p0<2;p0++)o.box($*(Q+.0315),(p0+.5)*Z*.182,.0246,.024,.0023,.0098,5526611),o.box((p0+.5)*G*.176,$*(W+.033),.0247,.0024,.025,.0086,4343367)}for(const $ of[-1,1]){for(let o0=-2;o0<=2;o0++){const p0=(Q+.031)*$,c0=o0*Z*.182;e.box(p0,c0,.025,.031,.032,.016,l0);const E0=C===1?[3158838,2369320,3421749,3027247,2172201]:[15263708,10463145,13288885,15526876,11977669],B=C===1?"#f4f2dd":"#1d2430";o.hull([[.032,.0139,c0-.014,c0+.014,.19,p0],[.041,.0131,c0-.0136,c0+.0136,.19,p0],[.043,.0117,c0-.0123,c0+.0123,.17,p0]],(X,e0)=>X===0&&e0!==-1?6776934:E0[(o0+2+C)%5]),o.tube(p0,c0,.0431,.0063,8e-4,C===1?3949124:8554633,10),o.tube(p0,c0,.04348,.0055,31e-5,E0[(o0+3+C)%5],10),m.mark(String(o0+3),p0,c0,.04372,.0067,.0098,B,.52);const K=o0*G*.176;e.box(K,(W+.033)*$,.024,.031,.032,.016,l0);const H=(W+.033)*$;o.hull([[.031,.0132,H-.013,H+.013,.25,K],[.041,.0128,H-.0125,H+.0125,.24,K],[.043,.011,H-.011,H+.011,.19,K]],(X,e0)=>X===0&&e0!==-1?7105893:E0[(2-o0+C)%5]),m.mark(String(o0+3),K,H,.04375,.0085,.013,B,.52),o.box(K,H+.009*$,.0438,.011,.0013,65e-5,A),o0===0&&o.box(K,H-.009*$,.0438,.006,.001,65e-5,A)}for(const o0 of[-1,1])r((Q+.044)*$,(W+.006)*o0,.024,.0048);C!==1&&(z($*(Q+.014),-W-.033,.024,.014,fe,$*.277),z($*(Q+.006),W+.027,.021,.009,p,$*.8),m.mark($<0?"BRT":"CONT",$*(Q-.006),-W-.011,.037,.043,.011),m.mark($<0?"DAY":"AUTO",$*(Q-.002),W+.046,.036,.04,.011))}})}const A=3422003;e.box(0,.46,-3.61,1.68,.168,2.64,l0),e.box(0,.613,-4.217,1.09,.09,.312,c),e.box(0,.704,-4.414,1.504,.342,.438,v0),e.box(0,.921,-4.412,1.423,.246,.323,j0),e.fair([[-4.32,.221,.419,1.13],[-4.148,.212,.411,1.166],[-4.013,.208,.42,1.147],[-3.974,.189,.436,.877],[-3.912,.17,.438,.516]],2369835,.27,16,2),g(1,0,.75,-3.856,0,.246,.187),n(0,1.045,-3.917,[-.178,0,0],()=>{e.fair([[-.341,.212,-.108,.144],[-.236,.221,-.12,.147],[-.063,.219,-.132,.151],[.021,.218,-.138,.134],[.027,.208,-.135,.122]],2106146,.236,24);for(const C of[-1,1])e.box(.207*C,-.018,.026,.022,.249,.045,1382940),o.box(.204*C,-.022,.051,.009,.217,.008,6512466);e.hull([[-.29,.228,.118,.156,.109],[.019,.229,.115,.148,.137],[.067,.221,.111,.139,.175],[.078,.204,.116,.13,.233]],1052688),o.box(0,.123,.078,.384,.004,.003,6907744);for(const C of[.104,-.118]){o.box(0,C,.024,.381,.017,.01,5527890);for(let D=-5;D<=5;D++)e.box(.029*D,C,.032,.02,.009,.009,l0)}n(0,0,.035,[0,0,0],()=>{e.hull([[-.128,.196,-.091,.094,.098],[.004,.191,-.094,.092,.087]],c),o.box(0,0,.006,.369,.176,.012,12764343),e.box(0,0,.014,.354,.163,.012,j0);for(let C=0;C<2;C++){const D=.026-C*.052;o.box(-.009,D,.021,.273,.0031,.005,9013633),o.box(.141,D,.025,.032,.003,.008,d)}for(let C=0;C<3;C++){const D=.052-.052*C;for(let O=0;O<4;O++){const G=-.107+O*.034;e.box(G,D,.021,.036,.043,.014,l0),o.hull([[.024,.015,D-.017,D+.017,.13,G],[.031,.0145,D-.016,D+.016,.17,G],[.037,.0121,D-.013,D+.013,.2,G]],C===1?3225142:4474949),m.mark(["1","2","3","N","4","5","6","E","7","8","9","0"][O+C*4],G,D,.038,.013,.021)}e.box(.082,D,.028,.14,.043,.021,l0),o.box(.082,D,.0392,.128,.0368,.0031,1909539);const q=1-(237+48*C+42)/384,j=q+42/384;w.face([U(.021,D-.013,.041),U(.143,D-.013,.041),U(.143,D+.013,.041),U(.021,D+.013,.041)],16777215,[[1.004,q],[1.246,q],[1.246,j],[1.004,j]]);for(const O of[-1,1])o.box(.082,D+.015*O,.042,.126,.0041,.007,O>0?c:4737606,[O*.26,0,0]),o.box(.082+.063*O,D,.042,.003,.033,.006,v0,[0,O*.31,0]);o.box(.082,D+.019,.045,.133,.0016,.019,l0,[-.22,0,0]);for(const O of[-1,1])r(.082+.059*O,D-.018,.043,.0016);z(-.15,D,.024,.016,C?h:d,C*.93-.71),r(.158,D,.034,.005)}for(const C of[-1,1])for(const D of[-1,1])r(.178*C,.078*D,.013,.0055);o.tube(0,.096,.028,.007,.343,v0,10,[0,Math.PI/2,0]);for(const C of[-1,1]){o.hull([[.005,.016,-.088,.085,.28,.186*C],[.026,.014,-.079,.081,.25,.186*C]],9147278);for(const D of[-.069,0,.068])o.tube(.186*C,D,.028,.0092,.006,4737346,12),r(.186*C,D,.031,.0061)}})});for(const C of[-1,1]){g(C<0?0:2,.413*C,C<0?.863:.852,-3.997,-C*.426,.254,.247),n(.418*C,.835,-4.102,[-.236,-C*.414,0],()=>{e.hull([[-.23,.209,-.293,.234,.057],[.053,.221,-.29,.245,.084],[.081,.207,-.267,.237,.077]],7502711),o.box(0,-.179,.094,.413,.048,.024,C<0?10132367:8554115)});const D=[[.104,1.214,-4.141],[.225,1.201,-4.096],[.349,1.169,-4.03],[.527,1.126,-3.963],[.64,1.092,-3.915],[.704,1.003,-3.873],[.751,.906,-3.847],[.786,.724,-3.824]],q=[[0,1.195,-3.819],[.136,1.191,-3.82],[.193,1.183,-3.83],[.216,1.175,-3.846],[.238,1.169,-3.901],[.336,1.162,-3.916],[.45,1.133,-3.871],[.557,1.104,-3.831],[.608,1.076,-3.808],[.646,1.021,-3.77],[.707,.935,-3.714],[.725,.821,-3.696]],j=q.map(([B,K,H])=>{const X=B<.212?.277:.261,e0=[[-X,.008],[-.09,.003],[-.035,0],[-.012,-.001],[0,-.007],[.006,-.016],[.005,-.026],[-.004,-.034],[-.015,-.036],[-.031,-.029],[-.104,-.02],[-X,-.031]];return(C>0?e0:e0.reverse()).map(([m0,Y0])=>U(C*B,K+Y0,H+m0))});e.surface(j,1644826),e.hose(q.map(([B,K,H])=>[C*B,K-.019,H+.006]),.0041,3749426,8,52);const O=D.map(([B,K,H])=>[C*B,K,H]),G=D.map(([B,K,H])=>{const X=[[0,0],[-.014,.012],[-.128,.02],[-.281,-.004],[-.406,-.063],[-.338,-.103],[-.162,-.066],[-.021,-.042],[.001,-.028]];return(C<0?X.reverse():X).map(([e0,m0])=>U(C*B,K+m0,H+e0))});e.surface(G,c),e.box(C*.48,.989,-4.263,.48,.189,.223,c,[0,-C*.3,-C*.12]),e.hose(O,.014,2369065,10,31),o.hose(O.map(([B,K,H])=>[B,K-.014,H+.001]),.0036,v0,6,24);const Z=O.map(([B,K,H])=>[B,K+.018,H-.171]);e.hose(Z,.012,l0,8,24);for(let B=0;B<6;B++){const[K,H,X]=O[B];o.beam([K,H+.019,X-.157],[K,H+.02,X-.21],.019,v0,.021),r(K,H-.009,X+.01,.004)}n(C*.326,1.102,-3.994,[-.151,-C*.324,-C*.18],()=>{e.box(0,0,-.021,.178,.085,.054,l0);for(let B=0;B<4;B++)for(let K=0;K<2;K++){const H=(B-1.5)*.041,X=(K-.5)*.036;o.box(H,X,.009,.039,.032,.009,v0),e.box(H,X,.016,.035,.027,.008,B===1&&K===0?4795655:1580321);const e0=(C>0?["ANT","RCS","ALT","OIL","GEN","PWR","COM","LCK"]:["SYNC","BUS","LOX","AIR","CAB","FAN","RES","AUX"])[K*4+B];m.mark(e0,H,X,.0208,.03,.013,B===1&&K===0?x:"#babdb7",B===1&&K===0?1.24:.155)}}),n(.658*C,.797,-3.794,[-.302,-C*.68,0],()=>{e.hull([[-.081,.099,-.192,.169,.21],[.036,.095,-.189,.156,.26]],j0),o.box(0,0,.038,.172,.301,.012,C<0?6842722:10596532);for(let B=0;B<2;B++){const K=.069-B*.146,H=C>0?-.017:0,X=C>0?.046:.06;C<0?e.box(0,K,.044,.15,.135,.016,l0):o.box(H,K+.06,.045,.091,.016,.003,j0),v(H,K,.059,X,B+(C>0?2:0));for(let e0 of[-1,1])for(let m0 of[-1,1])r(H+X*e0,K+m0*X*.92,C<0?.052:.045,.0044);if(C>0){m.mark(B?"D.C.":"HYD",H,K+.06,.047,.037,.013),z(.057,K+.021,.047,.015,B?h:St,B?.74:-.37),o.tube(.057,K-.022,.049,.013,.009,v0,14),o.tube(.057,K-.022,.057,.009,.013,B?6362115:12567227,16);for(const e0 of[-1,1])r(.07*e0,K-.061,.047,.004)}}}),C<0&&n(-.57,1.102,-3.987,[-.198,.438,.18],()=>{e.hull([[-.077,.089,-.055,.058,.21],[.002,.083,-.05,.045,.24]],j0),o.box(0,0,.003,.154,.085,.005,5857637),o.box(.027,0,.008,.083,.078,.007,l0),o.barrel(-.038,0,[[.003,.035],[.015,.036],[.019,.033],[.018,.026]],d,24),e.tube(-.038,0,.015,.026,.004,l0,24),o.barrel(-.038,0,[[.017,.023],[.021,.023],[.026,.018],[.028,.009]],13932054,20,!0),o.tube(-.04,.002,.028,.008,.002,16768880,16),z(.026,.004,.011,.021,St,.65),m.mark("MAP",.028,-.027,.013,.029,.012);for(const B of[-1,1])for(const K of[-1,1])r(.071*B,.035*K,.008,.0036)});const Q=[[.805,.818,-3.563],[.802,.992,-3.649],[.772,1.09,-3.757],[.719,1.126,-3.92],[.584,1.117,-4.122]];for(let B=0;B<4;B++)e.hose(Q.map(([K,H,X])=>[C*(K+.014*B),H+.009*B,X-.018*B]),.0081,B===1?v0:l0,7,16);n(.727*C,1.005,-3.812,[.084,-C*.626,.022*C],()=>{e.box(0,0,-.036,.088,.185,.052,j0),o.hose([[-.027,-.069,-.02],[-.029,-.068,.026],[-.023,.039,.042],[0,.072,.033],[.025,.059,-.02]],.012,B=>C>0?B<8||B>30?h:c:B>=9&&B<=27&&B%4<2?l0:f,16,38);for(const B of[-1,1])o.tube(B*.026,B*.066,-.013,.019,.017,v0,16);m.mark(C>0?"SEAL":"PULL",0,-.05,-.008,.044,.014,x)}),e.box(.912*C,.867,-3.16,.19,.358,2.107,j0),o.box(.908*C,1.014,-3.24,.064,.053,1.61,v0),e.box(.688*C,.765,-3.087,.342,.235,1.211,v0),e.box(.665*C,.888,-3.12,.277,.019,1.167,l0);const W=C<0?["AIR","CAB","AUX","RCS","SYNC","RES","BUS","FAN","NAV  1","PWR"]:["COM","PWR","ANT","LCK","GEN","AIR","LOX","ALT","OIL","FAN"];for(let B=0;B<10;B++){const K=-3.641+B*.116-(B<2?.011:0);B>=2&&B<=(C<0?4:6)||(n(C*.677,.903,K,[-Math.PI/2,0,0],()=>{e.box(0,0,-.011,.259,.11,.022,B%4?j0:c);for(const H of[-1,1])r(H*.115,.035,.001,.004);if(m.mark(W[B],0,.039,.001,.067,.016,"#babdb7",.49),o.box(0,.026,.001,.211,.0016,.0012,fe),(B+C+2)%4===0){z(-.058,-.009,.003,.027,fe,B*.75),z(.064,-.009,.003,.022,d,-B*.34);for(let H=0;H<8;H++){const X=H*.571-.276;o.box(-.058+.036*Math.cos(X),-.009+.036*Math.sin(X),.001,.007,.0016,.0018,St,[0,0,X])}return}for(let H=0;H<3;H++){const X=(H-1)*.078,e0=-.012;o.tube(X,e0,.004,.021,.008,h,6),o.barrel(X,e0,[[.008,.016],[.014,.014],[.017,.009]],p,12,!0);const m0=(H*7+B*3+C)%5<2?.33:-.31;o.at(X,e0,.016,[m0,0,.028*C],()=>{o.barrel(0,0,[[0,.005],[.023,.004],[.031,.006],[.042,.007],[.044,.005]],H===0&&B%3===0?Je:d,10,!0)}),(B+H)%4===0&&b.tube(X,-.041,.002,.004,.004,B%3?D1:Uo,8)}if(B===3||B===7)for(const H of[-1,1])o.hose([[.027*H,-.043,0],[.027*H,-.038,.047],[.027*H,-.011,.063],[.027*H,.018,.044],[.027*H,.022,0]],.003,Je,6,10)}),o.box(.892*C,1.043,K,.036,.015,.078,B%4===0?Je:rr(B)))}const $=(B,K,H)=>Array.from({length:18},(X,e0)=>{const m0=e0*Math.PI/34;return[C*B*Math.cos(m0),1.088+K*Math.sin(m0),H-.126*Math.sin(m0)]});e.hose($(.841,.928,-3.813),.059,c,12,30),o.hose($(.82,.9,-3.761),.036,v0,10,28),e.hose($(.784,.861,-3.797),.016,l0,8,29),o.hose($(.766,.845,-3.796),.005,v0,8,34),e.hose($(.845,.932,-3.743),.015,l0,8,31);for(const[B,K,H]of $(.819,.901,-3.725))r(B,K,H,.0063);const o0=$(.846,.912,-3.864);e.hose(o0,.022,j0,10,31),o.hose($(.833,.894,-3.862),.005,v0,8,32),e.hose([[C*.668,1.646,-3.882],[C*.623,1.732,-3.774],[C*.52,1.855,-3.39],[C*.406,1.938,-2.83],[C*.336,1.914,-2.285]],.022,l0),o.hose([[C*.828,1.14,-3.811],[C*.856,1.182,-3.41],[C*.886,1.166,-2.971],[C*.834,1.12,-2.329]],.015,d);const p0=C*.575,c0=1.598,E0=-3.834;o.hose([[C*.667,1.662,-3.82],[C*.661,1.675,-3.868],[C*.606,1.628,-3.891],[p0,c0,E0-.017]],.009,9210494,10,18),n(p0,c0,E0,[.229,-C*(C>0?.317:.291),-C*.741],()=>{o.hull([[-.043,.038,-.021,.024,.32],[-.026,.078,-.036,.035,.34],[-.007,.091,-.044,.045,.28],[.002,.09,-.044,.044,.32]],5790036),e.hull([[.001,.089,-.043,.043,.33],[.007,.087,-.041,.041,.33]],l0);const B=.082,K=.036,H=.011,X=[[-B+H,-K],[B-H,-K],[B,-K+H],[B,K-H],[B-H,K],[-B+H,K],[-B,K-H],[-B,-K+H]];w.face(X.map(([e0,m0])=>U(e0,m0,.0073)),16777215,X.map(([e0,m0])=>[2.5+.5*e0/B,.5+.5*m0/K]));for(let e0=0;e0<8;e0++){const m0=X[e0],Y0=X[(e0+1)%8];o.beam([...m0,.0077],[...Y0,.0077],.0019,e0===0?9670008:7829619,.002)}for(const e0 of[-1,1])r(e0*.081,.035,.004,.0034),o.tube(e0*.091,0,-.009,.008,.009,v0,12,[0,Math.PI/2,0])}),n(C*.665,1.672,-3.858,[-.16,-C*.24,C*.69],()=>{o.hull([[-.051,.046,-.068,.108,.312],[.031,.04,-.056,.072,.22]],h),e.box(0,.017,.032,.044,.087,.013,c);for(const B of[-.027,.047])r(0,B,.041,.009)});for(let B=0;B<2;B++){const K=$(.836+.008*B,.916+.012*B,-3.719);if(e.hose(K,.0064,B?l0:3746851,7,38),B===1)for(let H=1;H<17;H+=3){const[X,e0,m0]=K[H];o.box(X,e0,m0+.005,.023,.012,.014,H===4?h:v0,[0,0,C*H*Math.PI/34])}}n(C*.804,1.242,-3.734,[-.141,-.139*C,.213*C],()=>{o.box(0,0,0,.046,.124,.012,h),e.box(0,-.002,.008,.04,.095,.007,l0),r(0,.053,.009,.0039),r(0,-.056,.009,.0039);for(let B=0;B<11;B++){const K=.002+B%3*.0011;o.box(0,-.033+B*.005,.012,K*(B%4+3.76),.0017,9e-4,B===7?f:d)}m.mark(C<0?"SEAL":"LCK",0,.033,.012,.034,.012,"#babdb7",.31)});for(let B=0;B<11;B++)r(.78*C,1.012,-3.7+B*.123)}const T=Ee(2048,128,(C,D,q)=>{C.fillStyle="#191b1a",C.fillRect(0,0,D,q),C.textAlign="center",["TRIM","RCS","SYNC","DOCK","COM 1","COM 2","PWR","AUX","NAV","CAB","OXY","BAT","GEN","BUS","FAN","AIR"].forEach((j,O)=>{C.fillStyle=O===3?"#ffad4e":"#bfc8af",C.font="bold 34px Menlo",C.fillText(j,64+128*O,49),C.fillRect(128*O+14,63,100,4),C.font="bold 26px Menlo",C.fillText(O%3===0?"AUTO":"ON",64+128*O,103)})}),S=new J;for(const C of[-1,1]){se(e,o,b,S)(.413*C,.547,-3.901,[-.491,-C*.415,0],()=>{e.box(0,0,-.046,.436,.271,.108,j0),o.box(0,0,.013,.419,.241,.011,C<0?3423033:5724501),S.face([U(-.196,.03,.023),U(.196,.03,.023),U(.196,.097,.023),U(-.196,.097,.023)],16777215,[[C<0?0:.5,0],[C<0?.5:1,0],[C<0?.5:1,1],[C<0?0:.5,1]]);for(let q=0;q<8;q++){const j=(q-3.5)*.048;o.tube(j,-.028,.026,.024,.022,l0,10),o.tube(j,-.028,.04,.017,.019,fe,10),o.tube(j,-.014,.068,.009,.06,St,10,[-.61,0,0]),b.box(j,-.087,.024,.039,.008,.009,q%4?D1:Uo),(q===3||q===4)&&o.box(j+C*.024,-.03,.062,.008,.078,.083,Je)}for(let q of[-1,1])for(let j of[-1,1])r(.201*q,.105*j,.021)}),n(.753*C,1.057,-3.722,[-.19,-C*.681,-C*.056],()=>{o.hull([[-.072,.072,-.139,.146,.32],[-.024,.068,-.129,.119,.26]],v0),e.box(0,0,-.019,.106,.163,.013,l0),o.barrel(0,.036,[[-.017,.049],[.011,.047],[.023,.039]],d,32,!0),e.tube(0,.036,.023,.029,.012,l0,24),o.barrel(0,.036,[[.029,.022],[.032,.021],[.033,.017]],h,24,!0),o.lathe(0,.036,[[.032,.018],[.04,.018],[.043,.015]],fe,6),e.tube(0,.036,.043,.008,.001,l0,6);for(let q=0;q<3;q++){const j=q*2.094+C*.44;r(.035*Math.cos(j),.036+.035*Math.sin(j),.023,.0034)}for(const q of[-1,1])r(.054*q,-.091,-.015,.007);C<0?(o.hose([[0,.033,.033],[-.01,-.013,.063],[-.008,-.193,.083],[0,-.213,.078]],.015,q=>q>=10&&q<34&&q%5<2?l0:f,18,44),o.box(0,-.179,.101,.069,.043,.018,Je),m.mark("OPEN",0,-.179,.112,.052,.02)):(o.tube(0,-.041,.016,.024,.06,v0,10),o.box(.012,-.065,.048,.033,.08,.029,fe,[.08,.1,.31]),m.mark("OXY",0,-.1,-.01,.052,.019,x))});const D=[[C*.729,.917,-3.856],[C*.81,1.003,-3.706],[C*.834,1.087,-3.594],[C*.843,1.052,-3.481],[C*.835,.876,-3.332]];e.hose(D,.022,l0,8,27),o.hose(D.map(([q,j,O])=>[q+.025*C,j,O-.018]),.008,C<0?h:10586468);for(let q=0;q<6;q++){let j=q*.108;o.box(.854*C,1.011,-3.697+j,.054,.037,.034,q%4===1?Je:v0)}}S.mesh(s,new Y1({map:T}),!1),e.tube(0,.54,Ge.z,.11,.122,l0,24,[Math.PI/2,0,0]);for(let C=0;C<5;C++)e.tube(0,.576+C*.011,Ge.z,.105-C*.013,.009,v0,19,[Math.PI/2,0,0]);const u=Hn(s,l);e.tube(0,Ge.y-.006,Ge.z,.031,.078,v0,18,[Math.PI/2,0,0]);const k=Zn(s,u,e,o,l);e.hull([[-4.621,.139,1.101,1.212],[-4.337,.189,1.092,1.205],[-4.094,.174,1.112,1.182]],j0);for(const C of[-1,1]){const D=[[C*.171,1.147,-4.123],[C*.187,1.217,-4.181],[C*.195,1.329,-4.211],[C*.201,1.538,-4.274],[C*.194,1.57,-4.281]];o.hose(D,.008,5658186,10,24);const q=D.map(([j,O,G],Z)=>{const Q=[.025,.031,.024,.015,.007][Z],W=[[-Q,-.01],[Q,-.01],[Q,.018],[.58*Q,.026],[-.47*Q,.024],[-Q,.011],[-Q,-.01]];return(C===1?W.reverse():W).map(([$,o0])=>U(j+C*($+.01),O,G+o0))});e.surface(q,2368803),o.box(.209*C,1.31,-4.183,.027,.178,.036,4475216,[-.237,0,-.045*C]);for(const j of[1.256,1.347,1.411,1.531])r(.21*C,j,-4.15-.25*(j-1.25),.0063);e.hose(D.map(([j,O,G])=>[j+C*.01,O,G-.008]),.012,l0,8,16),e.beam([.186*C,1.179,-4.167],[.204*C,1.4,-4.218],.026,j0,.056),o.beam([.133*C,1.186,-4.088],[.183*C,1.286,-4.199],.013,fe,.014,8);for(let j=0;j<3;j++)r(C*(.184+j*.004),1.21+j*.061,-4.142-j*.019,.0051);o.box(.171*C,1.19,-4.135,.066,.041,.049,11909293,[-.08,0,-C*.129]),o.beam([.037*C,1.178,-4.075],[C*.169,1.187,-4.113],.023,12040366,.009);for(let j=0;j<3;j++)r(C*(.058+j*.033),1.181+.002*j,-4.075-.009*j,.0043);r(C*.161,1.193,-4.11,.0081)}n(0,1.195,-4.273,[Math.PI/2,0,0],()=>{o.barrel(0,0,[[-.027,.118],[-.015,.133],[.025,.14]],v0,36),e.tube(0,0,-.016,.115,.017,3425846,32),e.tube(0,0,-.023,.097,.006,5587228,32),o.barrel(0,0,[[-.025,.086],[-.035,.081],[-.036,.078]],10059842,48),e.barrel(0,0,[[-.054,.121],[-.048,.132],[-.018,.132]],c,42),o.barrel(0,0,[[-.022,.094],[-.049,.109],[-.054,.121]],l0,42);for(let C=0;C<5;C++){let D=.103+C*.005;e.barrel(0,0,[[-.024-.005*C,D],[-.026-.005*C,D-.002]],l0,40)}}),or(s,a.tex,l.probe,l.noise),m.finish(s),e.box(0,1.991,-3.785,.433,.107,.222,j0),o.box(0,1.961,-3.667,.391,.073,.058,v0);for(let C=0;C<8;C++){const D=(C-3.5)*.044;e.box(D,1.966,-3.63,.037,.043,.027,l0),b.box(D,1.952,-3.621,.018,.016,.018,C%3?ar:Uo)}e.fair([[-2.356,.722,.437,1.208],[-2.317,.831,.399,1.288],[-2.128,.822,.391,1.272],[-2.014,.701,.443,1.184]],l0,.55,30),e.fair([[-2.681,.278,.596,1.299],[-2.643,.316,.569,1.421],[-2.474,.294,.608,1.415],[-2.374,.232,.698,1.299]],j0,.49,24),e.fair([[-2.824,.108,1.395,1.629],[-2.791,.176,1.332,1.664],[-2.723,.208,1.256,1.692],[-2.655,.211,1.244,1.68],[-2.631,.18,1.277,1.648]],3685173,.518,32,3),e.fair([[-2.692,.216,1.25,1.68],[-2.661,.226,1.238,1.709],[-2.548,.212,1.199,1.704],[-2.494,.186,1.148,1.657]],2434857,.56),e.fair([[-2.481,.293,.919,1.55],[-2.432,.32,.83,1.603],[-2.305,.269,.931,1.579],[-2.267,.228,1.079,1.523]],c,.457);for(let C=-2;C<=2;C++){const D=-2.425+C*.042;o.box(0,1.603,D,.357,.015,.024,C%2?l0:6907479)}for(const C of[-1,1]){const D=(j,O,G)=>[j*C,O,G];o.box(C*.206,1.079,-2.697,.103,.736,.049,6182211,[0,0,-.114*C]),o.box(C*.222,1.186,-2.723,.118,.078,.037,fe),o.hose([D(.184,1.312,-2.748),D(.188,1.576,-2.748),D(.151,1.659,-2.751),D(.076,1.683,-2.751),D(0,1.689,-2.751)],.005,9012336,6,20),e.fair([[-2.761,.022,1.31,1.465,0,.248*C],[-2.682,.051,1.278,1.527,0,.236*C],[-2.573,.061,1.039,1.624,0,.225*C],[-2.423,.022,.882,1.553,0,.259*C]],4606277,.645,16);for(let[j,O]of[[1.406,-2.661],[1.518,-2.584],[1.344,-2.553]])o.tube(.282*C,j,O,.023,.023,l0,12,[0,Math.PI/2,0]),o.tube(.296*C,j,O,.013,.012,11116422,6,[0,Math.PI/2,0]);for(let j=0;j<4;j++){const O=.296+j*.033,G=[D(.159+j*.026,1.52,-2.601),D(O,1.61-.027*j,-2.536),D(O+.059,1.473,-2.404),D(.41+.038*j,1.374,-2.272),D(.43+.048*j,1.281,-2.193),D(.46+.048*j,1.156,-1.847)];o.hose(G,.014,[7827555,4080449,2500392,9725761][j],8,23),o.beam(G[2],D(O+.07,1.446,-2.38),.039,v0,.039,9)}const q=C*.292;e.fair([[-2.292,.154,1.068,1.41,0,q],[-2.17,.161,1.073,1.451,0,q],[-1.987,.148,1.078,1.418,0,q],[-1.84,.129,1.025,1.323,0,q]],3685181,.398,18);for(let j=0;j<9;j++)o.box(q,1.442-j*.004,-2.192+.026*j,.221,.016,.012,j%4===0?v0:l0,[.14,0,0]);for(let j=0;j<5;j++){const O=C*(.339+j*.073);o.tube(O,1.148,-2.371,.032,.075,j===2?fe:j0,12),o.tube(O,1.148,-2.416,.023,.017,j===2?Je:v0,9)}o.hose([D(.68,.978,-2.307),D(.691,1.203,-2.274),D(.57,1.264,-2.065),D(.49,1.186,-1.721)],.031,v0,9,16)}const y=[e.mesh(s,l.deck),o.mesh(s,l.trim)],R=y.map(({geometry:C})=>{const D=C.index.array,q=C.attributes.position,j=[],O=[];for(let G=0;G<D.length;G+=3)(Math.max(q.getY(D[G]),q.getY(D[G+1]),q.getY(D[G+2]))>.867?j:O).push(D[G],D[G+1],D[G+2]);return D.set(j),D.set(O,j.length),j.length});b.mesh(s,l.lights,!1);const P=tr(a.tex,l);w.mesh(s,P,!1);const E=s.children.filter(C=>!y.includes(C)),F=Qn(s,l),I=new go,N=new $0;function L(C){if(!M.visible)return;N.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse).multiply(s.matrixWorld),I.setFromProjectionMatrix(N,C.coordinateSystem,C.reversedDepth);let D=1/0,q=0;for(const j of M.userData.slices)I.intersectsBox(j.bounds)&&(D=Math.min(D,j.start),q=j.end);q===0?M.visible=!1:M.geometry.setDrawRange(D,q-D)}let _=-1;function V(C,D,q,j,O=!1){u.rotation.set(ma(D.spin),0,va(D.spin));const G=C>.43||O;for(let Z=0;Z<y.length;Z++)y[Z].geometry.setDrawRange(0,G?1/0:R[Z]);for(const Z of E)Z.visible=G;G&&M.geometry.setDrawRange(0,1/0),F.animate(D,q,C),G&&k(),G&&q-_>1/30&&(a.update(D,q,j),_=q)}return{home:s,show:V,panel:P,breakers:M,trimParts:y,selectRacks:L,helmet:F.helmet}}function rr(i){return i%3===0?8487815:3751231}function ir(i,l,s){const{place:e}=i,o=6580592,b=11645353;l.tube(79,-57,21,11.14,16.7,o,24,[0,1.571,0]);for(const w of[-1,1])l.beam([61,-57+w*26,-2],[85,-57+w*5,21],2.36,b),l.beam([59,-57+w*26,42],[85,-57+w*5,21],1.71,o);e(85,-57,21,[.034,1.386,.183],()=>ba(i,l,s))}function ba(i,l,s){const{place:e,film:o,cells:b}=i,w=15000280,M=11645353,m=2304048,n=6580592,a=13736786,t=u0(9643);function r(d){const p=d*32.6;l.beam([0,d*7.6,68],[0,p,68],.634,M,.634,8);for(const x of[-1,1])l.beam([x*3.6,d*8,66.7],[.43*x,p,68.3],.36,n),l.beam([x*1.7,d*9,67],[0,d*12.7,68],.27,a);l.tube(0,d*13.5,68,1.31,2.7,n,12,[1.571,0,0]);const f=s?-1.126:d<0?.104:-.036,h=s?0:d<0?-.173:.417;e(0,p,68,[h,f+d*.084,d*.129],()=>{const z=(v,g,A)=>U(g*Math.cos(v),g*Math.sin(v),A);for(let v=0;v<14;v++){const g=v*Y/14,A=(v+1)*Y/14,T=z(g,16.14,-.076);l.beam([0,0,.123],T.toArray(),.183,v%2?M:m,.239);for(let S=0;S<2;S++){const u=g+(A-g)*S/2+.002,k=u+(A-g)*.5-.004,y=S===0?-.073:.338,R=S===0?.338:-.073;for(let P=0;P<4;P++){const E=1.92+P*3.473,F=E+3.405,I=[z(u,E,y),z(u,F,y),z(k,F,R),z(k,E,R)],N=[[0,E/17.2],[0,F/17.2],[F/78,F/17.2],[E/78,E/17.2]];b.coat(()=>b.face(I,t0(S?10507024:6893833,t(.75,1.21)),N)),b.face(I.reverse(),t0(3421512,t(.575,1.19)),N.reverse())}}l.beam(T.toArray(),z(A,16.14,-.076).toArray(),.125,a)}l.tube(0,0,.18,2.021,.84,m,20),o.tube(0,0,.74,1.71,.375,M,16),l.tube(0,0,1,1.037,.34,n,12)})}l.barrel(0,0,[[-4,8.9],[1,9.64],[1.8,7.52],[5,7.48],[5.57,9.16],[6,9.16],[8,7.36]],n,28,!0);for(let d=0;d<12;d++)e(0,0,0,[0,0,d*Y/12],()=>{l.box(0,8.24,3.51,1.76,1.47,4.76,d%3?m:a)});l.tube(0,0,33.8,10.94,43.68,m,32),o.barrel(0,0,[[7,7.62],[9.34,10.4],[12.18,11.55],[12.75,11.73],[13.2,11.3]],M,36,!0);for(let d=0;d<6;d++){const c=12.93+d*7.051;o.coat(()=>{o.barrel(0,0,[[c,11.19],[c+.29,11.959],[c+1.43,12.11],[c+5.35,12.17],[c+6.29,12.01],[c+6.69,11.21]],(p,f)=>t0(p===0||p===4?n:f===12&&d<2?10504752:w,.946+.046*Math.cos(f*.74+d)),48)}),l.barrel(0,0,[[c+.52,12.09],[c+.667,12.09]],n,32)}for(let d=0;d<4;d++)e(0,0,0,[0,0,Y*d/4-.47],()=>{l.box(0,12.034,34,1.13,.62,42.5,n);for(const c of[-.43,.43]){l.tube(c,12.49,34,.166,41.9,M,7);for(let p=0;p<6;p++)l.box(c,12.531,16+p*7.05,.48,.33,.561,m)}o.box(0,12.77,38,1.58,.59,4.92,d%2?a:M),l.box(0,13.03,37.25,1.4,.31,.982,m)});o.barrel(0,0,[[54.9,11.56],[55.65,11.78],[58,10.47],[59.8,8.81],[60.11,7.26]],M,36,!0),l.tube(0,0,64.9,7.87,11.7,m,24);for(let d=0;d<12;d++)e(0,0,0,[0,0,d*Y/12+.09],()=>{const c=t(63,66.8);o.box(0,8.13,c,3.71,t(1.13,2.86),t(4.9,8.27),d%4?5915438:n,[.045,.038,.078]),l.box(0,9.5,c,2.49,.46,3.1,m,[.045,.038,.078]);for(const p of[-1,1])l.hose([[p*1.84,8.1,58.6],[p*.63,10.1,60.9],[p*1.8,10.66,c],[p*1.72,10.1,68.3],[p*.88,9.3,70.2]],p>0?.23:.165,p<0?M:m,5,8);l.beam([-1.81,9.08,57.8],[1.8,9.71,70.1],.287,M),d%3===0&&(l.box(0,9.64,65,2.43,2.44,4.28,n),l.tube(0,11,65,.831,1.65,m,10,[1.571,0,0]),s?.tube(0,11.92,65,.713,.28,t0(d%2?15161379:13956863,3.36),10,[1.571,0,0])),l.hose([[1.53,9.3,54.4],[.65,11.69,57.5],[1.92,11,61.24],[1.61,10.7,67.45],[.76,8.74,72]],.246,d%3?m:M,5,8)});l.barrel(0,0,[[68.9,7.04],[70.39,9.5],[71.61,9.5],[72,8.31],[72.46,6.21]],n,24,!0),o.tube(0,0,72.82,5.91,.82,a,24),l.tube(0,0,73.29,4.52,.21,m,24);for(let d=0;d<6;d++)e(0,0,0,[0,0,d*Y/6],()=>{l.barrel(0,3.5,[[73,1.31],[73.85,.91],[75.124,1.18],[76.1,1.46],[76.08,1.29],[74.1,.72]],n,14)});for(const d of[-1,1])r(d)}const lr=U(423,1576,1681),cr=new q0().setFromEuler(new X1(-.47,-.724,.124,"YXZ"));function fr(i,l){const s=new W0;s.position.copy(lr),s.quaternion.copy(cr),i.add(s);const e=new J(3.7,3245),o=new J(6.9,875),b=new J(2.5),w=new J(1.92,9299),M=new J(1.26,838),m=se(e,o,b,w,M),n=u0(84521),a=14013385,t=10065808,r=7961986,d=3355194,c=11824163,p=1118745,f=[-1,1],h=Y*.25;for(const S of f)for(const u of f)e.box(0,S*1.55,u*1.53,126,.19,.17,t);for(let S=0;S<36;S++){const u=(S-17.5)*3.5;for(const y of f){const R=(S%2*2-1)*1.54;e.beam([u-1.75,R,1.53*y],[u+1.75,-R,1.53*y],.122,a),e.beam([u-1.75,1.55*y,R],[u+1.75,1.55*y,-R],.131,r),e.box(u-1.75,0,1.53*y,.17,3.23,.16,a),S%3===0&&e.box(u-1.69,y*1.55,0,.32,.23,3.44,a)}if(S<2||S>33)continue;const k=S%2?1:-1;o.box(u,.24*k,0,3.37,1.24,1.74,d),n()<.69&&(w.box(u-.19,.71*k,1.06,2.94,1.47,.96,n()>.25?a:r),e.box(u-.08,.56*k,1.573,1.04,.88,.17,t),e.box(u+.79,.56*k,1.65,.79,.66,.23,d)),e.hose([[u-1.68,1.63,.97],[u-1.13,2.17,1.4],[u+1.22,1.92,1.55],[u+1.71,1.63,1]],.082,S%6?a:c)}for(const S of f){for(const[u,k]of[42.5,59].entries())m(k*S,0,0,[.737,u?.4:1.468,S*.004],()=>{e.tube(0,0,0,1.54,5.9,d,16,[0,h,0]);for(const y of f){e.tube(0,y*2.45,0,1.18,1.83,a,20,[h,0,0]),e.tube(0,y*3.18,0,.86,.77,c,20,[h,0,0]),e.box(0,y*17.95,0,.162,28.9,.2,r);const R=u?S:-S;e.box(0,y*3.79,R*.56,1.84,.71,.54,d),w.box(-.393,y*3.78,R*.822,.93,.67,.18,t);for(const P of f)e.hose([[P*.29,y*1.74,R*.79],[P*.66,y*2.61,R*1.49],[P*.68,y*3.37,R*1.22],[P*.56,y*3.74,R*.724]],.083,P===S?c:p,6,10),e.box(P*.15,y*18.044,R*.114,.061,28.58,.054,P===S?c:r);for(let P=0;P<28;P++){const E=y*(4.04+P),F=P%2?1:-1;e.beam([.192*F,E,R*.069],[-.192*F,E+y,R*.069],.046,P%5?r:c,.049),P%4===0&&e.box(0,E,R*.106,.481,.102,.082,P%12?t:d)}for(const P of f)e.beam([.223*P,y*4,-.17],[.223*P,y*32.28,-.17],.058,a),e.beam([.223*P,y*4,-.17],[6.89*P,y*32.28,-.17],.018,d);e.box(0,y*32.43,0,13.7,.22,.32,a);for(const P of f){const E=P*3.72;o.box(E,y*3.947,0,6.52,.76,.72,t0(r,n(.78,1.17))),e.box(E+3.12*P,y*18.36,0,.062,28.1,.09,c),e.box(E+3.214*P,y*18.34,0,.048,28.11,.051,t);for(let F=0;F<14;F++){const I=(5.415+F*1.998)*y,N=Math.sin(F*.73)*.074+.023*(F%2);b.box(E,I,N,6.09,1.944,.032,t0(u?3483952:3683140,n(.7,1.19)),[Math.cos(F*.73)*.026,0,0]),e.box(E,I-.97*y,N,6.18,.046,.059,F%7?7555108:c),e.box(E+3.134*P,I-.81*y,N*.5,.244,.17,.116,F%4===0?t:c),e.box(E-3.031*P,I-.76*y,N,.117,.405,.061,F%3===0?r:c)}}}});for(let u=-1;u<=1;u++){const k=S*(22.4+5.14*u);e.tube(k,1.497,.34,.684,4.62,t,12,[0,h,0]);for(const y of f)e.tube(k+y*1.87,1.497,.34,.777,.394,r,12,[0,h,0]),e.hose([[k+1.91*y,.83,.34],[k+1.91*y,1.03,1.31],[k+1.81*y,2.88,1.47],[k+1.89*y,3.52,1.17]],.075,a);m(k,1.53,.37,[3.784+u*.014+S*.046,.21*S+.064*u,.049*S],()=>{e.box(0,-11.45,0,.16,22.73,.12,d);for(let y=0;y<7;y++){const R=-1.978-y*3.113,P=.042*Math.sin(y*1.41+S*.47)+.057*(y%2),E=(y%2?.03:-.037)+.0019*u;M.coat(()=>M.box(0,R,P,4.89,2.995,.077,t0(y%2?16185074:15922422,n(.987,1.024)),[E,0,0]));for(const F of f){e.box(F*2.384,R,P,.076,3.045,.14,a),e.box(F*2.23,R+1.535,P,.21,.13,.179,d),e.box(F*1.62,R+1.524,P,.38,.14,.129,r);for(let I=0;I<3;I++)e.box((.235+I*.934)*F,R,P-.074,.038,2.899,.06,t,[E,0,0])}e.box(0,R-1.4975,P,4.84,.061,.132,d)}})}for(let u=0;u<5;u++)e.tube(S*(33.4+u*.56),0,0,2.29-.39*(u%2),.47,u%2?d:t,18,[0,h,0]);for(let u=0;u<11;u++){const k=u*Y/11,y=2.12*Math.sin(k),R=2.12*Math.cos(k);w.box(S*34.54,y,R,1.79,.687,.493,u%4?r:a,[k,0,0]),e.hose([[S*32.63,y*.61,R*.61],[S*33.17,y,R],[S*35.83,y,R],[S*36.39,y*.71,R*.74]],.072,u%4?a:c,5,7)}}function x(S,u,k=!1){const y=S*.5,R=u;o.barrel(0,0,[[-y,u*.67],[-y+.4,u*.86],[-y+1,u],[y-1,u],[y-.41,u*.86],[y,u*.67]],k?t:a,28,!0);const P=Math.max(1,Math.round((S-2)/1.42));Ko(M,R+.047,-y+1,y-1,k?12827313:12304323,P);for(const E of f){for(const[F,I,N,L]of[[.02,.67,.42,d],[.23,.76,.14,t],[.88,1.03,.217,r],[1.2,1.087,.086,a]])e.tube(0,0,(y-F)*E,I*u,N,L,24);e.tube(0,0,(y+.19)*E,.579*u,.221,t,24),e.tube(0,0,(y+.32)*E,.468*u,.086,p,24),e.tube(0,0,(y+.357)*E,.391*u,.11,r,24)}for(let E=0;E<12;E++){const F=E*Y/12;m(0,0,0,[0,0,F],()=>{const I=u+.118;e.box(0,I,0,E%4===0?.228:.061,.088,S-1.8,E%3?r:a);for(let N=0;N<3;N++){const L=n(-.65,.65)*(y-1);if(E%2===0){const _=n(.24,.59);o.box(.16,I+.12,L,.47,_,.72,N===0?t:a),e.box(.16,I+.11+_*.51,L,.264,.042,.4,N%2?c:d)}else e.hose([[-.27,I,L-.51],[-.27,I+.17,L-.43],[-.27,I+.17,L+.43],[-.27,I,L+.51]],.036,n()<.07?c:a,5,5)}})}}m(0,-1,4,[-h,0,0],()=>x(13,2.48)),m(0,12.36,4,[-h,0,0],()=>x(12.7,2.13,!0)),m(0,-14,4,[h,0,0],()=>x(11.865,2.15,!0)),m(0,-6.3,8.1,[0,0,0],()=>x(6.64,1.89)),m(-8.4,-6,4,[0,h,0],()=>x(12.4,2.09)),m(7.52,-6,4,[0,h,0],()=>x(10.88,1.99,!0)),m(0,8.1,-2.1,[0,0,0],()=>x(8.85,1.81));for(const S of f){for(let u=0;u<7;u++){const k=S*(2.2+u*1.89);w.box(k,1.99,.16,1.81,n(1.1,1.82),2.11,u===6?c:t),o.box(k-.41,3.08,.6,.688,.54,.862,d),e.beam([k,1.65,1.33],[k+.62,3.16,1.34],.123,a)}m(0,22.26,3.86,[0,0,.1],()=>{e.box(S*7.32,0,0,.12,3.81,.12,t);for(let u=0;u<5;u++)b.box((u*2.13+2.1)*S,0,0,2.071,3.76,.09,3687256)})}for(let S=0;S<27;S++){const u=-18+S*1.38,k=n(1.8,2.39),y=(S%2===0?1:-1)*k,R=n(.47,1.36);w.box(y,u,3.1,n(.71,1.17),R,n(1.18,2.41),S%7===0?c:t),o.box(y,u,1.89,.89,R*.82,.61,S%4===0?d:a),e.hose([[y-.2,u-.8,1.71],[y-.64,u,1.33],[y-.78,u+.96,1.48],[y-.38,u+1.37,1.89]],.045,S%4===0?c:r),S%3===0&&e.tube(y+.31,u,1.54,.372,.66,d,12)}for(const S of[-36,-22,-4,6,18,31]){o.box(S,.81,-2.2,2.32,2.47,1.244,a);for(let u=0;u<5;u++)e.tube(S-.92+u*.45,.82,-2.96,.18,.53,u%3===0?t:d,9);e.tube(S,1.96,-2.43,.45,1.24,d,14,[h,0,0]),e.tube(S,3.74,-2.43,.048,3.57,p,8,[h,0,0])}e.beam([2,2,3],[6,8,6],.39,a,.39,9),e.beam([6,8,6],[4,13,9],.39,a,.39,9);for(const S of[[2,2,3],[6,8,6],[4,13,9]])e.tube(...S,.48,.84,t,16);m(-15.7,-6,4,[0,-h,.17],()=>{o.barrel(0,0,[[-1.7,1.71],[-1.27,1.71],[-.56,.836],[.13,.89],[.55,1.87],[3.6,1.91],[4.73,1.54],[5.06,1.33]],d,24,!0),w.barrel(0,0,[[.38,1.81],[.79,1.936],[1.47,2.01],[2.9,2.09],[3.14,1.97]],a,26);for(let S=0;S<18;S++)m(0,0,0,[0,0,S*Y/18],()=>{const u=2.017+n(.012,.058);if(e.tube(0,u,1.91,.047,2.56,S%3?t:c,6),S%2===0&&(w.box(.41,u-.029,1.42,.62,.235,.486,S%3?a:r),e.tube(.385,u+.1,3.62,.147,1.09,t,10)),S===4||S===13){e.tube(0,2.179,1.991,.427,1.549,d,10,[h,0,0]),e.box(0,5.12,1.991,.087,6,.097,t);for(let k=0;k<7;k++)b.box(0,3.23+k*.831,1.95,3.18,.8,.098,3356994)}})});for(const[S,u,k]of[[-22.8,2.83,1.86],[18,3.21,-2.3],[31.8,-2.07,1.27],[-7,-2.91,-1.41]]){e.box(S,u,k,5.19,.24,4.21,r);for(const y of f){e.beam([S-2.35,u,k+1.97*y],[S-.58,0,1.31*y],.174,t),e.beam([S+2.41,u,k+1.97*y],[S+.58,0,1.31*y],.174,a);for(let R=0;R<5;R++){const P=S+R*.98-1.96,E=k+y*.92,F=n(.6,2.67);w.box(P,u+.094+F/2,E,.934,F,1.72,n()<.18?c:a),e.tube(P,u+F+.21,E,.37,.4,r,9,[h,0,0]),e.hose([[P-.24,u+F+.19,E],[P-.23,u+F+.58,E],[P+.187,u+F+.62,E],[P+.2,u+F+.11,E]],.056,a,5,6),R%3===0&&e.box(P,u+F,E+y,.54,.721,.295,d)}}}const z=[[-5,1.1,-1.51],[-7.4,5.1,-4.32],[-1.3,9.47,-4.89],[7,8.75,-2.14],[11,5.47,-.11]];for(let S=1;S<z.length;S++){const u=z[S-1],k=z[S];e.beam(u,k,.37,a,.37,10),e.tube(...k,.63,.71,r,16),e.tube(k[0],k[1],k[2]+.39,.43,.14,c,12),e.tube(k[0],k[1],k[2]-.41,.43,.141,d,12)}e.hose(z.map(([S,u,k])=>[S,u+.164,k+.214]),.071,r,6,28);for(let S=0;S<3;S++)m([11.5,-14,-8][S],[5,3.88,-9][S],3,[S*.216-.17,-.28+S*.39,0],()=>{e.box(0,-1.35,-1.23,.39,3.16,.51,d),o.barrel(0,0,[[-.415,.5],[-.29,.87],[.044,1.362],[.32,1.61]],a,22),w.barrel(0,0,[[.32,1.61],[.202,1.45],[.043,1.156],[-.218,.511],[-.277,.025]],t,22,!0),e.tube(0,0,.433,.041,1.46,a),e.tube(0,0,1.058,.16,.25,d)});m(0,21.82,4,[-h,0,0],()=>{o.barrel(0,0,[[-3.31,1.42],[-2.58,1.88],[-2.06,1.916],[-1.74,1.91],[-1.53,1.34],[.76,1.31],[1.49,1.78],[2.37,1.56],[2.73,.947]],r,28,!0);for(let S=0;S<8;S++){e.tube(0,0,-1.52+S*.301,1.43+.066*(S%2),.127,S%3?t:a,22);const u=Y*S/8;m(1.57*Math.cos(u),1.57*Math.sin(u),-.21,[0,0,u],()=>{w.barrel(0,0,[[-.912,.095],[-.82,.268],[-.59,.355],[.69,.351],[.925,.151]],S%3?a:d,9,!0),e.tube(.322,0,0,.058,2.977,S%4?t:c,6)})}}),m(0,29.412,4,[-h,0,.104],()=>{o.barrel(0,0,[[-5.036,.85],[-4.659,.949],[-3.41,.945],[-3.095,1.374],[-2.28,1.73],[1.19,1.754],[1.81,1.19],[2.83,1.146],[3.28,1.529],[5.831,1.51],[6.519,.824]],d,24,!0);for(let S=0;S<12;S++){const u=Y*S/12;m(0,0,0,[0,0,u],()=>{const k=S%7===0?c:S%5?a:t;w.box(0,1.74,-.591,.887,.21,3.472,k),e.box(-.386,1.895,-.591,.044,.089,3.57,r),e.hose([[-.31,1.026,-3.66],[-.27,1.943,-2.314],[-.23,1.964,1.11],[-.299,1.257,2.17]],.065,t,5,7),e.tube(0,1.49,4.736,.12,2.68,S%2?r:d,6),S%3===0&&e.tube(0,1.411,6.13,.184,.61,t,10)})}for(const S of f){e.box(S*5.11,0,-2.53,8.62,.13,.126,a);for(let u=0;u<5;u++)b.box(S*(2.5+u*1.57),0,-2.47,1.53,.092,2.617,3622755,[.18,0,0]);e.tube(S*1.157,0,4.43,.199,1.06,t,10,[0,h,0])}e.tube(0,0,6.49,.762,.514,d,20),e.tube(0,0,6.71,.587,.21,p,16)});for(let S=0;S<22;S++){const u=3.31*(S-10.34),k=S%5?t:a;if(Math.abs(u)<4.9||S===3||S===19)continue;const y=-1.76-n(0,.26),R=n(-.53,.22);w.box(u,R,y,3.11,1.83,.489,k);for(let P=0;P<3;P++){const E=u-1.058+P*.989;e.box(E,R,y-.263,.864,1.53,.092,S%4&&P?k:r),(S+P)%4===0&&o.box(E,R-.41,y-.29,.668,.58,.166,d),e.hose([[E-.31,R-.71,y-.25],[E-.296,R+.225,y-.461],[E+.236,R+.272,y-.47],[E+.269,R-1.113,y-.137]],.037,P===1?c:a,5,6)}for(let P=0;P<3;P++){const E=-1.247-.179*P;e.beam([u-1.68,E,-1.755],[u+1.68,E,-1.755],.104,P%2?a:r,.104,6)}S%3===0&&(e.tube(u,-2.11,-1.86,.373,1.34,a,13,[h,0,0]),e.tube(u,-2.87,-1.86,.44,.314,r,13,[h,0,0]),e.tube(u,-3.28,-1.86,.032,1.389,d,6,[h,0,0]))}for(const[S,u,k]of[[6.912,-5.828,1.373],[-11.62,-5.92,1.197],[1.57,1.1,1.46]]){o.barrel(S,u,[[-3.23,.76*k],[-2.98,.98*k],[-1.711,k],[-1.13,.79*k],[1.179,.774*k],[2.16,1.071*k],[3.68,k]],a,22,!0);for(let y=0;y<4;y++)e.tube(S,u,-2.913+y*.415,k+.07,.142,y===2?d:t,22);e.tube(S,u,-3.231,.71*k,.093,r,22),e.tube(S,u,-3.302,.489*k,.084,p,22);for(let y=0;y<6;y++){const R=Y*y/6;e.tube(S+Math.sin(R)*k,u+Math.cos(R)*k,.311,.093,4.31,t,8)}}for(const S of f){const u=[9*S,-2.82,-1.81],k=[14*S,-5.52,-3.51],y=[15.01*S,-10.1,-1.88];e.beam(u,k,.33,a,.33,9),e.beam(k,y,.27,a,.27,9);for(const R of[u,k,y])e.tube(...R,.458,.79,r,12),e.tube(R[0],R[1],R[2]-.44,.366,.13,t,12);e.hose([u,[11*S,-4.37,-2.53],[14.21*S,-5.581,-3.49],[14.81*S,-8.29,-2.87],y],.072,c)}for(const S of f){const u=S<0?.74:.39;for(let y=0;y<10;y++){const R=S*(4.4+3.16*y),P=-2.9+.103*Math.cos(y*3.14);if(!(y===7&&S<0)){w.box(R,u,P,3.052,1.364,.57,t0(a,n(.78,1.06)),[0,.02*S,.011]);for(const E of f){const F=u+.64*E;e.box(R,F,P-.304,3.065,.062,.095,y%4?t:r),e.box(R+1.29*E,u,P-.313,.046,1.392,.068,a),e.box(R+.62*E,F+.107*E,P-.313,.46,.19,.133,d)}if(y%3!==1&&e.hose([[R-1.21,u-.6,P-.34],[R-.92,u-.94,P-.71],[R-.49,u-1.2,P-.49],[R+.13,u-1.51,P+.24]],.062,y%2?t:c,6,7),y%4===2){o.box(R,u+.29,P-.434,1.04,.64,.36,r);for(let E=0;E<6;E++)e.box(R-.4+.16*E,u+.29,P-.626,.039,.48,.09,a)}}}const k=S*(S<0?11.71:8.82);m(k,-.19,-3.29,[0,S*.13,-S*.091],()=>{for(const y of f){const R=1.53*y;e.box(0,R,.262,3.78,.136,.24,t),e.beam([y*1.82,-1.52,.31],[y*1.82,1.52,.31],.16,r);const P=-.474;m(y*.86,0,P,[h,0,0],()=>{w.barrel(0,0,[[-1.5,.19],[-1.361,.443],[-1.2,.614],[-.921,.704],[.948,.704],[1.23,.6],[1.403,.37],[1.47,.21]],y<0?a:t,18,!0);for(const E of f)e.tube(0,0,E*.84,.729,.129,r,18),e.tube(0,0,E*1.556,.24,.236,d,12),e.tube(0,0,E*1.711,.162,.132,c,10)}),e.hose([[y*.86,1.7,P],[y*.86,2.08,P-.1],[y*1.34,2.21,P+.08],[y*2.12,1.98,.17],[y*2.73,1.52,.78]],.089,a,7,8)}})}for(const S of f){for(const[u,k]of[13.9,21.4,31.4,48.2].entries())m(k*S,1.34,1.76,[0,0,0],()=>{const y=n(.061,.416),R=u===2?13024942:a;e.box(0,0,-.076,4.51,.22,.46,r);for(const E of f)e.beam([E*1.95,-1.69,-.22],[E*1.95,.58,.33],.129,t),e.tube(E*1.71,-.48,.613,.076,1.97,d,7,[h,0,0]),e.box(E*1.72,-1.28,.586,.34,.29,.348,R);w.box(-.47,-.48,y,1.77,1.39,.63,R,[.033,-.061,.024]),o.box(.99,-.6,.123,1.04,1.23,.719,r);const P=u===3?.38:.463;o.tube(.86,P,.176,.422,1.41,d,16,[0,h,0]);for(let E=0;E<4;E++){const F=.336+.331*E;e.tube(F,P,.176,.454,.068,E===2?c:t,14,[0,h,0]),e.tube(F,-.77,.486,.107,.27,E===0?p:a,8)}for(let E=0;E<2;E++){const F=.194*E;e.hose([[.331+F,-.77,.61],[.236+F,-1.16,.931],[-.59,-1.29-F,1.04],[-1.27,-1.37-F,.839],[-1.611,-1.62,.366],[-2.12,-1.52,-.229]],.067,E?d:a,6,9),e.hose([[.61+F,.68,.23],[.34,.86+F,.37],[-.57,.628+F,.719],[-1.811,.113,.623],[-2.37,-.633-F,.873],[-2.566,-1.29-F,-.28]],.062,E?c:t,6,9)}S===1&&u===0||u===3||m(-.487,.36,y+.21,[.278,-.169,.049],()=>{e.tube(0,0,0,.138,1.862,d,12,[0,h,0]),w.box(0,.572,.117,1.65,1.061,.087,R);for(const E of f)e.box(E*.671,.572,.04,.087,1.061,.083,t);e.tube(.13,1.084,.084,.062,1.813,c,9,[0,h,0])})});for(let u=0;u<3;u++){const k=[];for(let y=0;y<16;y++)k.push([S*(5+y*2.14),-1.61-u*.148-(y%3===0?0:.29+.18*Math.sin(y*.76)),1.637+.125*Math.sin(y*.71+u)]);e.hose(k,.089,u===2?r:u?a:d,6,36);for(let y=0;y<=5;y++)e.box((5+6.42*y)*S,-1.778,1.68,.177,.616,.271,t)}}const v=[[30,-.38,1.62],[32,-7.21,6.11],[36.7,-15.23,10.18],[31,-19.6,15.6],[27.25,-21.64,17.68],[25.55,-23.33,17.89]];for(let S=1;S<v.length;S++){const u=U(...v[S-1]),k=U(...v[S]),y=k.clone().sub(u),R=y.length();y.normalize();const P=new q0().setFromUnitVectors(U(0,0,1),y);m(...u.toArray(),P,()=>{e.tube(0,0,R*.5,.256,R,d,14),w.barrel(0,0,[[.25,.277],[.48,.359],[R-.45,.361],[R-.24,.278]],a,14);for(const E of[.085,.143,.78,.924])e.tube(0,0,E*R,.37,.071,E>.8?p:t,16);for(const E of[-.35,.35])e.hose([[E,0,.32],[E*1.5,.05,.78],[E*1.27,0,R*.5],[E*1.21,.18,R-.85],[E,.19,R-.25]],.054,r,6,9)}),m(...k.toArray(),[.18,S*.371,.11],()=>{w.tube(0,0,0,.649,.931,a,16);for(const E of f)e.tube(0,0,E*.48,.552,.137,r,16),e.tube(0,0,E*.568,.377,.092,d,16),e.tube(0,0,E*.627,.254,.031,c,12),w.box(.47,.07,.21*E,.634,.643,.393,a);e.hose([[.24,.43,.36],[.36,.75,.51],[-.42,.567,.72],[-.64,.18,.36]],.075,p,6,9)})}e.tube(25.52,-23.88,17.88,.571,.84,d,16,[1.571,0,0]),w.tube(25.52,-24.22,17.88,.482,.48,a,16,[1.571,0,0]);const g=U(.068,-.762,.644).normalize(),A=U(1,0,0).projectOnPlane(g).normalize(),T=new q0().setFromRotationMatrix(new $0().makeBasis(A.clone().cross(g),A,g));m(25,-27,16,T,()=>{const S=U(.128,.128,.128);for(const u of[e,w,b])u.m.scale(S);ba({place:m,film:w,cells:b},e)}),tn(m,M,e,w,o);for(const[S,u]of[[o,l.hull],[e,l.rail],[b,l.cells],[w,l.foil],[M,l.shields??l.hull]])S.mesh(s,u);return s}const At=13947333,P1=16250346,be=3158068,ge=11119012,zt=14260298;function Vt(i,l){const s=new J(14),e=new J(19.4),o=se(s,e,i,l);function b(m,n,a,t,r,d=[0,0,0],c=!1,p=1){const f=r*.5,h=p>1?32:p?16:10;o(m,n,a,d,()=>{s.barrel(0,0,[[-f,.47*t],[-f+.19*t,.797*t],[-f+.62*t,t],[f-.64*t,t],[f-.21*t,.806*t],[f,.46*t]],(x,z)=>x===2?c?zt:P1:z%3?ge:At,h,!0);for(const x of[-1,1]){const z=x*(f-.56*t);i.barrel(0,0,[[z-.069*t,t*1.012],[z+.069*t,1.012*t]],be,h),i.tube(0,0,x*f,t*.472,t*.224,ge,h),i.tube(0,0,x*(f+.13*t),t*.379,.109*t,be,h)}if(p===2){const x=Math.sin(m*4.17+n*13.27+a*3.1),z=.196*x*f,v=(A,T,S)=>i.barrel(0,0,[[A-T,t*1.002],[A-T*.71,t*1.019],[A+T*.73,t*1.019],[A+T,t*1.002]],S,32);v(z,.022*t,ge),v(z-.042*t,.009*t,be);const g=c?12158802:12500408;for(const[A,T]of[-1,1].entries()){const S=T*(f-t*.96);v(S,.04*t,be),v(S+T*.063*t,.019*t,g),i.tube(0,0,(f+.193*t)*T,.238*t,.025*t,zt,16),i.tube(0,0,(f+.224*t)*T,.149*t,.051*t,be,16)}for(let A=0;A<3;A++){const T=x*.23+A*Y/3-.19;o(0,0,0,[0,0,T],()=>{i.box(-t*.134,t*1.059,0,t*.028,t*.041,2*f-t*1.76,At);for(const u of[-1,1]){const k=u*.061*t,y=f-.87*t;i.hose([[k,1.048*t,-y],[k,t*1.044,z],[k,t*1.053,y],[k+u*.058*t,1.007*t,f-.331*t],[k*2.51,.681*t,f-.047*t],[k*2.73,.355*t,f+.245*t],[k*1.35,.172*t,f+.213*t]],t*(u<0?.029:.019),u<0?ge:zt,6,11),i.box(0,t*1.037,u*y,t*.373,.116*t,.135*t,ge),i.box(.034*t,t*1.101,u*y,t*.179,.06*t,.078*t,be)}if(A===2==x<.4)return;const S=z-.39*t;i.box(.16*t,t*1.039,S,t*.363,t*.239,t*.46,be),s.box(.181*t,t*1.173,S,t*.342,t*.157,t*.391,g,[.06,.025,.073]);for(let u=0;u<3;u++)i.tube(.106*t+u*.079*t,1.253*t,S,.028*t,.046*t,u===0?zt:be,8,[Math.PI*.5,0,0])})}}if(p)for(let x=0;x<4;x++){const z=(x+.41)*Y/4;o(0,0,0,[0,0,z],()=>{i.box(0,.989*t,0,t*.061,t*.106,r-t*1.12,x===1?zt:ge),i.box(.159*t,1.036*t,0,.067*t,.043*t,r-t*1.206,At);for(const v of[-1,1])i.box(.132*t,1.006*t,v*f*.59,.226*t,.111*t,.077*t,be);x===1&&(i.box(0,t,0,t*.454,t*.22,t*.704,ge),i.box(0,t*1.124,0,t*.337,t*.047,t*.51,be),l.box(0,t*1.171,-.1*t,.207*t,t*.043,.069*t,t0(16767417,1.63)))})}})}function w(m,n,a,t,r,d,c=!1){o(m,n,a,t,()=>{const p=r*.431;i.tube(0,0,0,.019*r,d*1.09,At,8,[Math.PI/2,0,0]);const f=c?5:8;for(const x of[-1,1]){const z=x*r*.268;for(let v=0;v<f;v++){const g=d*((v+.5)/f-.5);(c?i:e).box(z,g,0,p,d/f-.005*d,r*.008,c?v===2?ge:P1:v%3?8469787:6634015),i.box(z,g-d/f*.5,0,p+.114*r,.009*r,.015*r,ge)}for(const v of[-1,1])i.box(z+v*p*.5,0,0,r*.009,d,r*.017,At)}const h=-.56*d;i.tube(0,h,0,r*.049,r*.16,ge,8,[Math.PI/2,0,0])})}function M(m,n){s.mesh(m,n.foil||n.rail),e.mesh(m,n.cells||n.hull)}return{vessel:b,array:w,finish:M,place:o,film:s,cells:e}}const y0=10263700,n0=6843761,oo=1514274,M0=4343372,ue=2567734,Oe=12762800,Le=10763802,Jo=t0(8247807,4),pe=t0(16773589,4.6),nt=t0(16744487,5),Pt=t0(16722437,7.5);function dr(i,l,{position:s,rotation:e,scale:o=1,seed:b=92,detail:w=1}){const M=new W0;M.position.set(...s),M.rotation.set(...e,"YXZ"),M.scale.setScalar(o),i.add(M);const m=new J(66),n=new J(42),a=new J,t=new J,r=Vt(n,a),d=u0(b),c=se(m,n,a),p=()=>t0(y0,d(.57,1.24)),f=()=>t0(n0,d(.35,1.3)),h=(v,g,A,T,S,u,k)=>m.fair([[A-u/2,T/2,g,g+S,.16,v],[A+u/2,T/2,g,g+S,.16,v]],k);function x(v,g,A,T,S){n.box(v,g+T*.14*S,A,6,T*.28,6,n0),n.box(v,g+T*.6*S,A,1.55,T*.797,1.6,y0);for(let u=2;u<5;u++)n.box(v,g+S*u*T*.134,A,d(3,8),1.33,d(3,9),M0);a.box(v,g+S*T,A,2.25,2.17,2.22,Pt)}m.fair([[-1640,16,-16,14],[-1603,57,-30,22],[-1370,88,-36,34],[-981,107,-43,48],[-630,134,-55,59],[-358,153,-68,63],[-76,159,-68,63],[-12,120,-54,50]],ue),m.fair([[-1636,31,-8,22],[-1590,62,-6,36],[-1273,91,-6,49],[-780,128,-6,73],[-394,162,-6,82],[-114,169,-6,74],[-59,127,-14,69]],(v,g)=>g===0||g===4?M0:y0),m.fair([[-1580,34,-34,-18],[-1262,79,-52,-16],[-817,124,-76,-16],[-397,149,-92,-16],[-103,156,-85,-16],[-38,114,-56,-19]],n0),m.fair([[-1344,22,-49,-34],[-704,68,-105,-49],[-402,87,-114,-41],[-264,76,-92,-50]],(v,g)=>g===6?M0:n0);const z=[[-1600,63,33],[-1438,81,41],[-1270,96,51],[-1115,108,55],[-985,119,64],[-841,129,70],[-677,142,80],[-515,155,86],[-375,169,90],[-238,174,84],[-104,172,82]];for(let v=1;v<z.length;v++){const[g,A,T]=z[v-1],[S,u,k]=z[v],y=S-g,R=(g+S)/2,P=(A+u)/2,E=(T+k)/2;m.fair([[g+3,A,-2,T,.25],[S-5,u,-2,k,.25]],(F,I)=>I===0||I===4?n0:v%3?y0:Oe,.431,20,1),m.fair([[g+9,A*.96,-T,-22,.33],[S-7,u*.96,-k,-22,.33]],(F,I)=>I===6?n0:v%3?y0:n0,.514,20,1);for(const F of[-1,1]){c(F*P,0,R,[0,F*Math.atan((u-A)/y),0],()=>{const I=v===8||v===3;for(let N=0;N<4;N++){let L=(N-1.5)*y*.25;if(n.box(3*F,E*.414,L,7,E*.51,y*.25-1.8,I&&N<2?Le:p()),n.box(-.008*P*F,-E*.56-4,L,8,E*.31,y*.25-2.2,p()),n.box(6*F,8,L,6,10,y*.25-3,f()),n.box(7*F,17,L,3.3,4.5,y*.25-2,ue),N%2===0&&(n.box(8*F,19,L,4,3.4,y*.19,M0),n.box(7*F,E*.41,L,8,10,9,n0)),w)for(let _=0;_<9;_++){let V=L+d(-1,1)*y*.118;n.box(F*d(-5,1),d(-18,-6),V,d(5,17),d(2,9),d(2,12),f()),d()<.53&&a.box(F*9,d(-18,-7),V,1.2,1.2,d(1.3,4.8),d()>.5?pe:nt)}for(let _=0;_<6;_++)d()>.19&&a.box(F*8.6,16.51,L+(_-2.5)*3.8,.66,1.28,d(.9,2.61),d()>.23?pe:Jo);N%2&&a.box(F*8.2,-25,L,1.43,1.38,16,Jo)}for(const N of[-1,1])n.box(-2*F,N*E*.47-4,g-R+4,23,E*.65,7,M0),n.box(7*F,N*E*.47-4,g-R+4,6,E*.57,3,y0);if(v%2===1){n.box(6*F,-11,0,19,19,68,M0),n.box(15.7*F,-11,0,2,14.8,61,oo),a.box(17*F,-4.1,0,1.67,1.23,61,pe),a.box(17*F,-17.6,0,1.67,.97,61,nt);for(let N=-3;N<=3;N++)a.box(F*17,-14,N*7,.72,.79,1.23,pe);for(const N of[-1,1])n.box(16*F,-11,N*31,3,14,2.54,n0)}a.box(F*8,5.2,y*.405,2.43,2.25,3.4,Pt)});for(let I=0;I<(w?21:6);I++){let N=d(.07,.7)*P*F,L=R+d(-.47,.47)*y;n.box(N,E+d(-1,4),L,d(5,24),d(4,12),d(9,47),p()),n.box(N,-E-d(-2,4),L,d(4,18),d(3,16),d(13,58),f())}for(const I of[-1,1])for(let N=0;N<3;N++)n.box(F*(P*.49+N*6),I*(E+9),R,4,4,y-7,N%2?n0:M0);v%3===0&&x(F*P*.64,-E+1,R,d(24,58),-1)}}m.fair([[-1186,27,28,68],[-829,54,53,109],[-502,104,43,131],[-304,107,68,134],[-171,74,49,85]],n0);for(let v=0;v<5;v++){const g=183-22*v,A=333-44*v,T=104+v*15;h(-15,T,-421,g,18,A,v%2?n0:y0);for(const S of[-1,1]){n.box(S*(g/2+1)-15,T+6,-421,4,6,A-16,oo);for(let u=0;u<31;u++)d()<.85&&a.box(S*(g/2+3.15)-15,T+7,-421+(u-15)*((A-24)/31),.84,1.62,d(2,5),pe);for(let u=0;u<8;u++)n.box(S*g*.44-15,T+14,-421+d(-.42,.42)*A,19,d(5,19),d(12,45),f())}}h(-18,174,-414,106,19,81,n0),h(-18,192,-414,128,7,92,Oe),a.box(-18,190,-372,109,2.56,1.1,pe);for(let v=0;v<16;v++)x(d(-67,30),196,d(-444,-381),d(12,65),1);for(let v=0;v<13;v++)x(d(-31,31),94,-615-v*34,d(23,55),1);for(let v=0;v<12;v++){const g=-701-v*54;n.box(0,59,g,18,53,38,v===5?Le:n0)}m.fair([[-214,159,-81,72],[-123,164,-94,81],[-37,150,-82,79],[-16,125,-66,62]],M0,.537,24,2),m.fair([[-87,49,17,72],[-37,59,8,79],[-15,42,21,73]],n0,.606,20,2),n.box(0,58,-13.6,79,24,3,n0);for(const v of[-1,1])for(let g=0;g<3;g++)n.hose([[v*(17+g*6),67,-114],[v*(31+g*6),82,-75],[v*(42+g*5),73,-27],[v*(62+g*5),51,-13],[v*(61+g*4),26,-24]],1.92,g===1?Oe:ue,7,10),n.box(v*(39+g*3),37,-14,4.1,9,4,y0);for(let v=0;v<13;v++){let g=v*5-30;n.box(g,-57,-12,3.4,17,10,ue),v%3!==0&&a.box(g,-51,-6.8,1.52,1.48,1.6,pe)}for(const v of[-1,1]){for(let g=0;g<31;g++){let A=v*d(5,146);n.box(A,d(-81,-70),-26,d(3,11),d(2,16),d(6,38),f()),g%3===0&&a.box(A,-74,-4,2.63,1.12,1.33,nt)}for(let g=0;g<7;g++){let A=v*(116+6*g);n.beam([A,-76,-104],[A,-23,-25],3.13,g%3===0?Oe:n0,5,7),n.box(A,-7,-21,3.6,36,7.21,g%4?ue:F1(g))}}for(const v of[-1,1]){for(let A=0;A<3;A++){const T=v*(A<2?91:30),S=A===0?37:A===1?-41:-4,u=A===0?37:A===1?32:25;c(T,S,A===2?-11:A===1?9:0,[0,0,0],()=>{n.barrel(0,0,[[-127,u*1.3],[-47,u*1.28],[-28,u*1.18],[-19,u*.99],[6,u],[12,u*.85],[13,u*.704],[-4,u*.597]],(k,y)=>k===1||k===4?y0:y%4?M0:F1(y),24,!1),ro(t,T,S,A===2?1:A===1?21:12,u*.718,A===2?13:19,!1,A===1?.52:A===0?.76:.31);for(let k=0;k<4;k++){let y=-23+6.2*k;n.barrel(0,0,[[y,u*1.03],[y+1,u*1.064],[y+2.4,u*1.067]],k===0?y0:k===1?ue:n0,22)}n.barrel(0,0,[[11,u*.709],[14,u*.787],[12,u*.842]],(k,y)=>y%3?M0:n0,48,!1),n.barrel(0,0,[[11,u*.711],[14.2,u*.736],[15.1,u*.802]],ue,48),n.barrel(0,0,[[5,u*.699],[8.89,u*.713],[9.84,u*.729]],y0,48);for(let k=0;k<12;k++){const y=Y*(k+.44)/12;c(0,0,0,[0,0,y],()=>{if(n.box(.827*u,0,11.6,3.7,.178*u,5.27,k%3?M0:n0,[0,-.217,0]),n.box(.821*u,0,14.11,1.93,.121*u,1.32,k%5?n0:y0),A===2)return;const R=u*1.12;n.box(R,0,-19.88,5.86,7.11,6.87,M0),n.tube(R,0,-8.31,1.19,19.77,y0,8),k%2===0&&n.hose([[u*.98,0,4],[u*1.148,0,-7],[R+3.7,.2,-22],[R+7.4,1.1,-42],[R+4.7,6.76,-57]],1.39,k%3?n0:Le,6,8)})}for(let k=0;k<24;k++){const y=k*Y/24;n.box(Math.cos(y)*u,Math.sin(y)*u,-5,3.54,4.1,21,k%3===0?y0:n0,[0,0,y]),k%2===0&&n.beam([Math.cos(y)*u,Math.sin(y)*u,3],[Math.cos(y)*u*.795,Math.sin(y)*u*.795,13],2.3,M0,2.61,6)}})}const g=152*v;for(const A of[-1,1]){const T=A===1?46:-48;m.fair([[-718,8,T*.52-7,T*.52+10,0,g*.84],[-525,24,T-19,T+18,0,g*.97],[-418,36,T-32,T+27,0,g],[-238,43,T-36,T+39,0,g*1.036],[-165,45,T-31,T+34,0,g],[-74,34,T-29,T+25,0,g*.963],[-30,23,T-18,T+17,0,g*.934]],(u,k)=>u===3&&k===2?Le:k===0||k===4?n0:u===5?M0:y0,.798,20,2);for(let u=0;u<8;u++){const k=-481+u*52.2,y=35+11*Math.sin(.14+.445*u),R=(152+4*Math.sin(u*.46))*v;n.barrel(R,T,[[k,y*.95,y*.763],[k+4,y*1.016,y*.851],[k+8,y*1.016,y*.851],[k+10,y*.941,y*.755]],u===4?Le:u%3?M0:Oe,16),n.box(v*(y+149),T+A*3,k+4,7,18,7,u%2?ue:n0),u%2&&a.box(v*(y+153),T+A*3,k+4,1.8,1.7,3.17,pe)}for(let u=0;u<3;u++){const k=A*(u*3+9);n.hose([[v*137,T,-567],[v*186,T+k,-416],[v*198,T+k,-254],[v*188,T+k,-112],[v*152,T+k,-45]],1.37,u===2?Le:y0,6,13)}n.barrel(142*v,T,[[-75,19],[-32,20],[-19,18],[-9,16],[-7,13]],M0,18,!0),n.tube(142*v,T,-6,12.3,3,oo,18),n.barrel(142*v,T,[[-5.1,8.34],[-1.4,9.22],[-.78,8.78],[-.86,6.51],[-4.3,6.3]],n0,24),a.tube(142*v,T,-3.64,5.64,1.29,t0(16762524,2.04),24);for(let u=-2;u<=2;u++)n.box(142*v,T+u*2.127,-1.17,13,.781,1.79,M0,[.434,0,0]);const S=[[158,-499],[183,-408],[193,-310],[199,-236],[190,-165],[176,-98],[162,-47]];for(let u=1;u<S.length;u++){const[k,y]=S[u],[R,P]=S[u-1],E=T+A*23.7;for(let F=0;F<2;F++)n.beam([(R+F*2.37)*v,E+F*A*2.9,P],[(k+F*2.37)*v,E+F*A*2.9,y],F?.89:1.48,F?Oe:n0);n.beam([(k-13)*v,E-3*A,y],[(k+4)*v,E+3*A,y],3.76,n0),n.box((k+2.9)*v,E,y,4.97,8.37,6.84,u%2?ue:n0);for(let F=0;F<3;F++)n.box((k+5.7)*v,E-2.14+2.14*F,y,1.3,.78,5.9,y0)}}for(let A=0;A<9;A++){const T=-497+A*46;n.box(161*v,0,T,38,17,41,ue),n.beam([174*v,-36,T-16],[202*v,28,T+11],6,n0,7),n.beam([181*v,31,T-18],[202*v,-26,T+12],3,y0,4),A%2===0&&a.box(181*v,0,T,3,1.87,23,nt);for(let S=0;S<4;S++)n.box(183*v,-6+S*3,T-13,4,1.3,7,n0)}r.vessel(184*v,0,-217,10.33,246,[0,0,0],!0,2),r.vessel(169*v,0,-67,13.29,98,[0,0,0],!1,2);for(let A=0;A<5;A++){const T=-1186+A*152,S=v*(106+A*10.7);r.vessel(S,33+A*5,T,10+A*1.27,114,[0,v*.105,0],A===2,A%2),r.vessel(S-v*14,-48-A*6,T+18,10,121,[0,v*.1,0],!1,0)}}if(w){const v=Ee(512,192,(g,A,T)=>{g.font="bold 153px Helvetica Neue, Arial",g.fillStyle="white",g.fillText("A  61",4,151);for(let S=0;S<3;S++)g.fillRect(A-112+S*24,44,14,108);g.clearRect(0,94,512,4)});I1(M,l,[0,58,-11.96],[73,0,0],[0,26,0],v,Oe)}return t.mesh(M,l.arc||l.lights,!1),r.finish(M,l),m.mesh(M,l.hull),n.mesh(M,l.rail),a.mesh(M,l.lights,!1),M}function F1(i){return i%3===0?2435376:5789528}function ur(i,l,s,e,o=1,b=65){const w=new W0;i.add(w),w.position.set(...s),w.rotation.set(...e,"YXZ"),w.scale.setScalar(o);const M=new J(76),m=new J(48),n=new J,a=new J,t=u0(b),r=Vt(m,n),d=se(M,m,n,r.film,r.cells),c=()=>t0(n0,t(.46,1.32));M.fair([[-487,37,-24,11],[-342,53,-55,51],[-122,72,-66,57],[222,106,-81,75],[477,89,-54,49],[535,62,-34,27]],M0),M.fair([[-341,37,-55,-33],[-92,43,-81,-41],[56,52,-111,-49],[169,58,-121,-68],[319,79,-70,-45]],n0),M.fair([[-521,20,3,36],[-131,55,24,63],[140,73,45,93],[334,65,36,88],[471,52,39,55]],y0);for(const p of[-1,1]){M.fair([[-737,11,-6,7,.23,24*p],[-675,23,-19,22,.3,34*p],[-448,33,-43,41,.47,39*p],[-287,43,-47,51,.39,56*p],[-182,36,-23,16,.2,58*p]],(h,x)=>x%2?y0:n0);for(let h=0;h<7;h++){let x=-666+h*45,z=p*(57+h*4);m.box(z,0,x,6,16,42,M0);for(let v=0;v<14;v++)t()<.56&&n.box(z+p*4,t(-5,4),x+3*v-20,1.8,1.8,t(1,3),t()<.6?nt:pe);m.box(z-p*3,14,x,7,8,43,h===3?Le:n0)}m.tube(p*28,-1,-750,1.42,137,y0,8),m.tube(p*41,-4,-711,3.16,96,ue,8);const f=[[-378,69,32],[-281,91,43],[-232,98,55],[-79,113,67],[94,146,77],[164,161,82],[304,165,87],[379,141,72],[458,113,51]];for(let h=1;h<f.length;h++){const[x,z,v]=f[h-1],[g,A,T]=f[h],S=(x+g)/2,u=(z+A)/2,k=(v+T)/2,y=g-x;for(const R of[-1,1])M.fair([[x+2,z*.323,R<0?-v:8,R<0?-8:v,.27,z*.677*p],[g-2,A*.323,R<0?-T:10,R<0?-8:T,.28,A*.677*p]],(P,E)=>E===0||E===4?M0:h===2?Le:E%2?y0:n0,.708,16,1);d(p*u,0,S,[0,p*Math.atan((A-z)/y),0],()=>{m.box(-6*p,0,0,15,22,y+5,oo),m.box(1*p,-9,0,4,4,y,n0);for(let R=0;R<Math.floor(y/3);R++)t()<.65&&n.box(2*p,t(-4,5),R*3-y/2,1.6,1.94,t(1.2,3.1),t()<.35?nt:pe);for(let R=0;R<13;R++){let P=t(-39,-12)*p,E=t(.84,1.06)*k,F=t(-.46,.46)*y;m.box(P,E,F,t(4,14),t(6,19),t(6,32),c()),m.box(P,-E,F,t(4,16),t(2,13),t(6,32),c())}for(let R=0;R<4;R++){let P=(R-1.5)*y*.25;m.box(2*p,k*.39,P,9,t(9,25),y*.237,c()),m.box(2*p,-k*.42,P,8,t(7,15),y*.228,c()),t()<.42&&n.box(6.6*p,.38*k,P,1.4,2,y*.19,Jo)}h%2&&n.box(5*p,-22,0,4.5,3.1,4.1,Pt)})}d(p*117,-4,348,[0,0,0],()=>{M.fair([[-253,18,-10,24],[-164,44,-35,48],[-87,52,-51,61],[102,53,-44,47],[168,36,-41,32]],(h,x)=>h===1?y0:x%2?n0:M0);for(let h=0;h<6;h++){const x=-102+h*41,z=3+Math.sin(h*.48)*3;m.barrel(0,z,[[x-19,49,45],[x-14,56,51],[x+13,56,51],[x+17,49,45]],h===2?Le:h%4?y0:Oe,18)}m.barrel(0,0,[[130,44],[179,43],[196,51],[226,48],[231,38],[226,33],[182,31]],M0,24),ro(a,p*117,-4,578,36,36,!1,.82),r.vessel(p*44,30,-10,13,213,[0,0,0],!1),r.vessel(p*44,-23,-31,15,177,[0,0,0],!0);for(let h=0;h<14;h++)m.tube(39*Math.cos(h*.449),39*Math.sin(h*.449),151,6.2,96,c(),8)});for(let h=0;h<21;h++){const x=p*t(7,68),z=t(-323,397),v=t(56,88);m.box(x,v,z,t(4,19),t(7,26),t(10,54),c()),m.box(x,-v,z,t(2,15),t(6,17),t(7,38),c())}for(const h of[103,205,290,370,403,-120]){const x=t(49,97);m.box(36*p,-82-x*.48,h,2.8,x,3.2,M0),n.box(36*p,-82-x,h,2.8,2.9,3.1,Pt)}M.tube(p*35,3,493,37,98,M0,12),ro(a,p*35,3,565,31,20,!1,.4)}for(let p=0;p<7;p++){const f=169+p*11,h=359-p*46,x=96+p*12,z=72-p*7.5;M.fair([[f-h*.63,z*.37,x-11,x+2],[f-h*.4,z,x-12,x+8],[f+h*.41,z,x-11,x+8],[f+h*.52,z*.45,x-10,x+3]],p%2?M0:y0,.512,12,1);for(const v of[-1,1])for(let g=0;g<h/6;g++)t()<.52&&n.box(v*(73-p*7.5),97+p*12,f-h/2+g*6,1.31,1.84,t(1.8,4),p%3===0?nt:pe)}M.box(0,182,234,108,14,70,n0),M.box(0,195,236,120,11,63,y0);for(let p=0;p<23;p++){let f=t(-36,36),h=t(15,91),x=t(214,267);m.box(f,199+h*.5,x,t(1.1,4.79),h,t(1,6),n0),p%5===0&&n.box(f,199+h,x,3,3,3,Pt)}for(const p of[-1,1]){M.fair([[-564,7,-34,-24,0,p*21],[-295,18,-72,-31,0,p*69],[-83,26,-97,-50,0,p*85],[91,19,-110,-46,0,p*96],[254,11,-82,-61,0,p*102]],y0,.74,16);for(let f=0;f<5;f++){const h=-198+83*f;r.vessel(p*(72+f*7),52+f*10,h,10.41,77,[0,p*.061,0],f===1,0),m.beam([p*67,69,h],[p*(87+f*8),70+f*9,h],6.3,n0)}m.hose([[p*81,-75,76],[p*131,-104,204],[p*154,-78,328],[p*141,-53,386]],4.17,n0,7,16)}return a.mesh(w,l.arc||l.lights,!1),r.finish(w,l),M.mesh(w,l.hull),m.mesh(w,l.rail),n.mesh(w,l.lights,!1),w}function hr(i){const l=new W0,s=new J(69),e=new J,o=u0(3491),b=2303275,w=4343627,M=8882310,m=12368041,n=9913643,a=t0(16723205,2.8),t=t0(10608895,4.7),r=t0(16761972,4),d=Vt(s,e);for(const c of[-1,1]){s.box(c*112,0,0,57,133,2231,w);for(const p of[-1,1])s.box(c*156,p*58,0,13,13,2241,M),s.box(c*77,p*58,0,13,13,2241,M);for(let p=0;p<23;p++){const f=p*96-1056;s.box(c*116,0,f,113,159,35,p%3===0?n:w),s.box(c*160,0,f,33,61,65,b),e.box(c*177,0,f,3.4,5,46,p%5?t:r),s.beam([c*157,-58,f],[c*157,58,f+79],9,w,12);for(let h=0;h<8;h++)s.box(o(59,166)*c,80,o(-41,42)+f,o(5,22),o(6,49),o(22,46),p%4?M:w);if(p%3===0){const h=176+59*Math.sin(p*1.4+c),x=-68-h*.5,z=[0,9,18].includes(p)?2:p===6||p===15?1:3;s.beam([c*128,-39,f],[c*143,-57-h,f],11,w,18),s.beam([c*121,-63,f-71],[c*144,x-31,f],8,M);for(let v=0;v<z;v++){const g=c*(122+v*43),A=h-21*v;d.vessel(g,x+8*v,f,21.5,A,[Math.PI*.5,0,0],p%4===0&&v===0,0),s.tube(g,x+8*v-A/2-4,f,9,9,M,10,[Math.PI*.5,0,0]),v===0&&e.box(g,x-A/2-9,f,4.1,2.7,3.6,a),s.box(g,x+39,f,45,9,42,w),s.box(g,x-34,f,45,5.5,43,p===0?n:M)}if(p===0||p===9||p===18){const v=p===9?-1:1;d.array(c*146,-h-267,f+51*v,[.15,c*.471,3.22],187,309,p===9),s.beam([c*142,-h-27,f],[c*146,-h-108,f+51*v],10,m)}}(p===3||p===15||p===21)&&(d.vessel(197*c,47,f,29,212,[0,0,0],!1,1),s.beam([161*c,22,f],[202*c,48,f],12,M),s.hose([[165*c,51,f+46],[219*c,98,f+29],[236*c,61,f-46],[182*c,19,f-135]],4.61,w,6,11))}for(let p=0;p<4;p++){const f=-876+p*579;s.box(c*104,249,f,66,463,85,w),d.vessel(104*c,328,f-69,37,266,[1.571,0,0],p===1,0),d.vessel(c*151,150,f+43,23.4,174,[1.57,0,0],!1,0);for(const h of[-1,1]){const x=p%2===0?1:-1;(c===x||h>0)&&d.array(c*(321+h*89),344,f+49,[.87,.245*c,.175*c],142,185,p%2===0),s.beam([c*105,399,f],[c*218,266,f+h*17],8,w,11)}for(let h=0;h<11;h++)s.box(c*96,99+34*h,f,91,22,103,h%3?M:w),e.box(c*143,106+34*h,f,3,3,67,h%3?r:a);for(let h=0;h<8;h++){const x=o(34,177),z=c*o(83,142),v=f+o(-32,32);s.box(z,470+x/2,v,o(2,8),x,4,w),h%3===0&&e.box(z,470+x,v,4,4,4,a)}s.beam([c*139,88,f],[c*414,281,f],33,w),s.box(c*312,264,f,342,26,69,M);for(let h=0;h<5;h++){const x=c*(174+h*69);s.box(x,254,f,58,48,63,h%3?w:n),h%3&&e.box(x,226,f,25,3,18,h%2?r:t);for(const z of[-1,1])s.beam([c*129,436,f+z*21],[x,277,f+z*23],3,M)}}}s.box(0,0,0,179,89,2204,b);for(let c=0;c<4;c++){let p=c*554-864;s.box(0,212,p,89,77,245,w);for(let f=0;f<14;f++){const h=f*Y/14;s.tube(Math.sin(h)*62,219+Math.cos(h)*62,p,14,312,t0(m,o(.3,1)),8)}}return d.finish(l,i),s.mesh(l,i.hull),e.mesh(l,i.lights,!1),l}function pr(i,l,s,e){const o=hr(l);function b(w,M,m,n=1){const a=w.clone();return a.position.set(...M),a.rotation.set(...m,"YXZ"),a.scale.setScalar(n),i.add(a),a}b(o,[5960,1574,-5340],[.156,-.267,-.39]),b(s,[5677,1817,-5437],[.156,-.267,-.39],.62),b(s,[574,2509,-6961],[-.082,-1.45,-.14],.89),b(o,[788,683,1900],[-.034,.906,.242],.84),b(e,[-366,814,2553],[-.055,-2.285,.219],.73),b(s,[-2552,-572,269],[.045,.47,-.224],.93),b(o,[-2301,-1160,-974],[-.031,.219,-.42],.74)}const ke=1579809,S0=3158841,d0=7369589,P0=10328977,We=13222830,f0=5001559,te=12876578,Ue=9978408,ze=t0(16724228,6),Ae=t0(16766617,5),qt=t0(9887487,6),rt=t0(16743195,4);function mr(i,l){const s=new W0;s.position.set(-1024,69,-1256),s.rotation.set(.08,-.12,-.13,"YXZ"),i.add(s);const e=new J(51),o=new J(28),b=new J,w=se(e,o,b),M=u0(443),m=u0(217);for(const n of[-223,302]){e.box(0,n,-74,158,92,2466,S0);for(let a=0;a<39;a++){const t=1023-a*60;e.box(64,n,t,67,105,56,a%5?d0:Ue);for(let r=0;r<3;r++)o.box(93,n-32+r*26,t,23,9,47,f0);b.box(106,n,t,2.85,3.3,39,a%4?Ae:ze)}}for(let n=0;n<6;n++){const a=804-n*381;w(0,0,a,[0,0,0],()=>{e.box(0,76,0,114,881,173,f0);for(let t=0;t<42;t++){const r=m(-241,465);o.box(m(41,62),r,m(-64,67),m(5,31),m(13,68),m(6,64),t0(f0,m(.46,1.37)))}for(let t=0;t<6;t++)o.box(62,44,63-t*24,9,746,9,t%4?d0:te),o.box(-32+t*13,44,87,8,708,10,f0);for(let t=0;t<11;t++){const r=61*t-261;o.box(30,r,0,94,22,190,S0),o.box(15,r,94,57,9,9,d0);for(let d=0;d<7;d++)b.box(d*7-2,r,99,3,1.36,2,d%3?Ae:qt);b.box(77,r,0,3.5,2.76,61,t%4?Ae:rt)}for(const t of[-1,1]){const r=t===-1?-278:498,d=M(409,631);for(const c of[-1,1]){const p=d+(c<0?-18:0);o.box(p/2,r-38,c*39,p,15,15,d0),o.box(p/2,r+38,c*39,p,14,14,P0);for(let f=0;f<12;f++){const h=f*p/12,x=h+p/12,z=f%2?1:-1;o.beam([h,r+36*z,c*39],[x,r-36*z,c*39],4.2,f0),f%2===0&&o.box(x,r,c*39,6,73,6,d0)}o.beam([20,r-t*146,c*36],[240,r,c*36],26,f0,37)}e.box(d*.48,r,0,d,32,49,S0);for(let c=0;c<13;c++){const p=(c+.5)*d/13;o.box(p,r+t*32,0,d/13-1.71,27,88,c%5===2?te:f0),b.box(p,r-t*46,0,9,3.4,44,c%5===3?rt:qt),o.box(p,r-t*44,0,29,5,83,d0)}w(d,r,0,[0,0,0],()=>{e.hull([[-59,18,-28,28,.33,-7],[-44,38,-52,53,.293,-9],[42,38,-52,53,.28,-9],[57,26,-41,44,.33,-7]],(p,f)=>f===-1?f0:f===2||f===6?S0:p%2?Ue:d0);const c=45+n%3*16;o.box(3,-t*c,0,31,75,63,S0);for(let p=0;p<6;p++)o.box(9,-t*(c+27),p*10-25,29,9,8,d0),o.box(19,-t*c,p*9-24,4,42,4,p%3?f0:te);o.box(9,-t*(c+39),0,37,14,74,f0);for(const p of[-1,1]){b.box(23,-t*(c+43),p*36,4.3,4,4,ze);for(let f=0;f<3;f++)o.box(-19+f*13,t*3,p*54,9,68,12,f%2?d0:S0),o.box(-19+f*13,t*12,p*61,7,18,3,f0),b.box(-19+f*13,t*16,p*62.5,4,.98,2,Ae);o.box(-12,-t*28,60*p,47,12,9,d0),o.box(-12,-t*28,65*p,45,8,3,ke);for(let f=0;f<12;f++)(f+n)%5&&b.box(f*3.29-30,-28*t,67*p,2.43,1.55,1.5,f%4?Ae:rt);for(let f=0;f<3;f++)o.box(27,t*(16*f-14),p*28,13,9,18,S0),o.box(34,t*(16*f-14),p*28,4,5,13,d0)}o.box(29,0,0,5,56,37,ke);for(let p=0;p<9;p++)o.box(32,-24+p*6,0,6,3,36,f0,[0,0,.35]);o.box(-27,t*56,0,28,17,48,d0),o.box(-28,t*70,0,8,31,25,f0),o.box(-29,t*84,3,2,53,2,P0),b.box(-29,t*111,3,2.82,3,2.51,ze)});for(let c=0;c<4;c++){const p=M(36,198),f=M(329,552);o.beam([0,r+t*M(127,182),c*17-24],[p+f*.34,r,c*17-24],2.2,f0)}}})}return e.mesh(s,l.hull),o.mesh(s,l.rail),b.mesh(s,l.lights,!1),s}function vr(i,l){const s=new W0;s.position.set(-376,-32,-429),s.rotation.set(.09,.326,.193,"YXZ"),i.add(s);const e=new J(27),o=new J(24),b=new J,w=u0(174),M=se(e,o,b),m=Vt(o,b);e.box(0,0,0,89,692,89,ke);for(let a=0;a<9;a++){const t=-287+a*68;e.box(-17,t,5,92,65,99,a%3===2?f0:d0),e.box(36,t,-24,33,58,82,a===3||a===6?te:f0),e.box(24,t,42,26,63,37,a%4?S0:Ue);for(let r=0;r<7;r++)o.box(30,t+4*r-15,60,12,1.8,6,d0),r===2&&b.box(32,t+4*r-15,63.31,5,.81,1,Ae);for(let r=0;r<19;r++)o.box(46+w(-2,7),t+w(-27,27),w(-58,39),w(4,17),w(3,11),w(4,26),t0(f0,w(.43,1.66)));o.box(61,t-9,-27,8,48,56,ke);for(let r=0;r<11;r++)o.box(66,t-26+r*3.8,-27,5,2.45,54,d0,[0,0,.39]);o.box(57,t+22,-12,23,11,83,a%3===0?te:f0),o.box(68.6,t+22,-15,.71,5,62,ke);for(let r=0;r<13;r++)w()>.17&&b.box(69,t+22,-43+r*4.46,.94,1.53,w(.82,3.83),r%6?Ae:rt);for(const r of[43,50,55]){o.tube(r,t,34-(r-43)*.63,2.11,70,r===43?te:d0,9,[Math.PI/2,0,0]);for(const d of[-1,1])o.tube(r,t+29*d,34-(r-43)*.63,2.8,3,ke,8,[Math.PI/2,0,0])}for(let r=0;r<12;r++){const d=w(-41,3),c=w(3,19);o.box(d,t+w(-30,30),w(53,57),c,w(5,21),5,w()>.5?f0:d0)}o.box(16,t-31,58,96,5.1,7.4,S0),o.box(44,t-31,60,26,3.2,8,ke),b.box(44,t-31,64.21,18,1.43,.92,qt),b.box(66,t-30,27,2.1,2,2,ze)}e.box(24,-14,63,58,101,9.8,f0),e.box(26,-15,68,50,91,2.2,S0),e.box(47,-15,69,4,91,1.4,te);for(let a=0;a<9;a++)o.box(47,-54+9*a,70,4.4,1.6,.36,ke,[0,0,.47]);const n=Ee(512,768,a=>{a.fillStyle="white",a.font="bold 67px Arial",a.fillText("D O C K",21,103),a.font="900 422px Helvetica Neue, Arial",a.fillText("03",0,487,482),a.clearRect(2,307,490,12),a.fillRect(17,531,437,9),a.font="bold 32px monospace",a.fillText("M E R I D I A N",23,595);for(let t=0;t<12;t++)a.fillRect(20+t*18,672,8,38);for(let t=0;t<2200;t++)a.clearRect(w(0,512),w(0,768),w(.5,6),w(1,7))});I1(s,l,[21,-14,69.43],[43,0,0],[0,68,0],n,We);for(const a of[-6,18]){for(const t of[74,87])o.box(t,0,a,2.5,627,3,f0);for(let t=-12;t<12;t++)o.beam([75,t*25,a],[88,t*25+26,a],1.66,P0),o.box(81,t*25,a,16,2.1,3,S0),t%3===2&&b.box(88,t*25,a,1.4,1.52,1.27,ze)}for(const a of[-159,147,255,-307])M(66,a,0,[0,0,-.11],()=>{e.box(24,0,0,51,41,79,f0),e.box(39,0,0,34,34,82,S0);for(let t=0;t<7;t++)o.box(40,t*4-12,41,22,2.1,3,d0);o.box(55,0,0,10,45,74,te);for(let t=0;t<7;t++)o.box(60,t*5-15,0,3,3,70,S0);for(const t of[-1,1])b.box(59,t*19,36,3.6,3,3.56,ze)});M(126,250,44,[.42,.404,0],()=>{e.box(0,0,-2,24,34,6,S0);for(let a=0;a<5;a++)for(let t=0;t<3;t++)o.tube(7*(t-1),6*(a-2),2,3,4,d0,8),b.tube(7*(t-1),6*(a-2),4.3,2.31,.7,t0(12507903,18),12)});for(let a=0;a<6;a++){let t=w(54,76),r=w(13,36),d=w(42,97),c=w(127,223);for(let p=0;p<16;p++){const f=h=>[t+Math.sin(Math.PI*h/16)*d,c-h*19,r-4*Math.sin(h*.28)];o.beam(f(p),f(p+1),w(.41,1.05),S0)}}for(const[a,t]of[-244,-165,-91,40,109,187,276].entries()){const r=a%2?42:72;for(const p of[-1,1])o.box(r,t+p*14,84,28.7,1.28,21,f0),o.beam([r-8,t+p*14,96],[r+7,t+p*14,97],.82,P0);o.beam([28,t-26,52],[r,t-19,87],3.7,d0),o.beam([32,t+23,55],[r,t+26,83],3.5,f0);const d=[54,60,52,56,58,51,60][a];m.vessel(r,t,84,12.7,d,[1.571,0,0],a===2||a===5,2);const c=t+d*.5+6.54;o.box(r+4.3,c,78.7,36,1.24,21,S0);for(let p=0;p<9;p++)o.box(r-11.7+p*3.98,c-.71,84.2,.61,1.23,17,d0),p%2===0&&o.tube(r-11.7+p*3.98,c+2.6,90.8,.208,4.82,p===0?te:We,6,[1.571,0,0]);for(const p of[2.4,4.76])o.tube(r+4.3,c+p,90.8,.191,32.41,P0,6,[0,1.571,0]);o.hose([[r-18,c-9,74],[r-16,c-5,96],[r-11,c-.32,99.4],[r-4,c+1,93],[r+3,c+2,83]],.534,a%2?te:Ue,6,10),a%3!==1&&(o.box(r+7.31,c+2.93,83.2,8.54,5.21,7.13,P0),o.box(r+6.97,c+3.45,86.9,6.81,2.2,.92,S0),o.box(r+11.31,c+6.4,83.4,1.27,4.51,1.07,d0),b.box(r+11.31,c+8.81,83.4,.921,.511,.92,a===0?Ae:ze)),a%2===0&&m.vessel(r+14,t-8,88,7.7,34,[1.571,0,0],!1,0);for(let p=0;p<3;p++)o.hose([[r-9,t-24,87],[r+11,t-35,101+p*2],[r+24,t-23,87+p],[r+31,t+1,44+p],[53,t+8,26+p]],.68+p*.16,p===1?te:S0,6,10)}for(let a=0;a<3;a++)m.vessel(112,140+a*12,46,5,41,[0,1.571,0],a===1,0),m.vessel(108,-166+a*11,43,4.5,46,[0,1.571,0],!1,0);return ir(m,o,b),m.finish(s,l),e.mesh(s,l.hull),o.mesh(s,l.rail),b.mesh(s,l.lights,!1),s}function xr(i,l){const s=new W0;i.add(s),s.position.set(1640,562,-2610),s.rotation.set(-.21,.072,-.227,"YXZ");const e=new J(62),o=new J(41),b=new J,w=Vt(o,b),M=se(e,o,b,w.film,w.cells),m=u0(9127),n=56,a=603,t=Y/n;for(let r=0;r<n;r++)M(0,0,0,[0,0,r*t],()=>{const d=r%7===0;for(const f of[-1,1]){e.box(0,a,f*42,69.2,44,42,f0),e.box(0,a+13,f*52,68.69,13,36,r%3===0?Ue:d0),o.box(0,a+21,f*65,69,6,14,P0),o.box(0,a-16,f*63,66.2,6,9,S0),o.box(0,a-22,f*40,65.4,14,42,r%7===2?te:d0),o.box(0,a-30,f*34,66,7,11,ke),r%4!==0&&b.box(0,a-34,f*37,r%5===0?18:39,1.22,2.64,r%7?t0(13033196,3.3):rt);for(let h=0;h<11;h++)m()<.72&&b.box(h*5.66-28,a-16.6,68.1*f,m(2,4.8),1.67,2,m()<.53?Ae:qt)}for(let f=0;f<4;f++)o.beam([-34+f*17,a-6,-32],[-17+f*17,a+5,32],3,d0),o.box(f*17-24,a+19,0,3,5,68,S0);for(let f=0;f<11;f++){const h=m(-32,32),x=m(-68,68),z=m(6,35);o.box(h,a+18+z*.5,x,m(3,18),z,m(12,49),m()>.42?f0:d0),f%4===0&&(o.box(h,a+19+z,x,3.6,27,4,S0),b.box(h,a+34+z,x,2.41,2.46,2.5,ze))}for(let f=0;f<4;f++){const h=m(-28,28);o.box(h,a+1,65,m(3,17),m(12,32),m(8,17),m()>.14?f0:P0)}const c=Math.floor(r/7),p=r%7;if(!d&&p!==[5,2,3,5,0,4,2,4][c]&&!(c===4&&p>3)){const f=c===1||c===6?97:86,h=p===1||p===6?58:64.1,x=p===1||p===6?19:32,z=[14012861,12040889,8619908,12830659,9475222][(c+p)%5];if(e.hull([[63,h*.494,a-x,a+42,.102],[f-9,h*.5,a-x+2,a+36,.146],[f,h*.469,a-x+7,a+32,.16]],z),o.box(0,a+10,f+.6,h*.98,4.8,2.7,f0),o.box(0,a+26,f+1,h*.92,6,2.26,p===3?te:14606293),p===4||p===2){o.box(-6,a-4,f+1,31,14,3.01,S0);for(let v=0;v<4;v++)o.box(-18+v*8.3,a-4,f+3.72,4.69,11,2.7,P0)}o.beam([-25,a+50,35],[-26,a+29,f],4.2,We),o.beam([25,a+50,35],[26,a+29,f],4.2,We)}if(d){e.box(0,a+8,0,57,116,162,f0),e.box(0,a-12,0,48,89,182,d0),e.box(0,a+17,83,37,104,25,Ue);for(let h=0;h<8;h++)o.box(0,a+h*8,96,42,3,5,S0);for(const h of[-1,1])o.beam([h*9,73,0],[h*15,a-38,0],10,f0,20),o.beam([h*8,101,107],[h*15,a-39,32],2.43,P0),o.beam([h*8,99,-115],[h*15,a-39,-36],3.18,d0),o.box(h*17,a/2,0,5,452,8,We);for(let h=0;h<16;h++)o.beam([h%2?12:-12,105+h*28,0],[h%2?-12:12,133+h*28,0],3,d0),h%3===2&&b.box(0,105+h*28,10,4,4,4,rt);w.place(0,a,0,[0,0,0],()=>{if(r===7||r===35||r===42||r===0){const h=r===0||r===35,x=h?236:341,z=h?97:123,v=h?126:44,g=h?117:134,A=h?-.237:.073,T=h?-.711:.27;for(const S of[-1,1]){o.beam([0,0,v*.43],[S*201,g,v],8.4,P0,7),o.beam([0,g-6,v-44],[S*218,g,v],6.24,d0),o.beam([0,g,v],[S*218,g,v],10,We);const u=S*(h?145:179),k=x*.54,y=[u+Math.sin(T)*Math.sin(A)*k,g+Math.cos(A)*k,v+Math.cos(T)*Math.sin(A)*k];w.array(...y,[A,T+S*.05,0],z,x,h),o.tube(u,g,v,12,27,S0,10,[0,Math.PI/2,0]),o.tube(u+S*9,g,v,13,5,P0,10,[0,Math.PI/2,0])}}w.vessel(0,69,44,19,99,[1.57,0,0],r%3===0,1),w.vessel(9,21,101,14,71,[1.57,0,0],!1,0);for(const h of[-1,1])o.beam([0,96,-12],[h*86,108,-2],6.4,P0,5),o.beam([0,46,0],[h*72,106,0],2.8,d0),w.array(h*71,173,-4,[.49,h*.551,.01],46,115,r%3===0)});const f=r%14===0?1:-1;for(const[h,x]of[185,327,467].entries()){const z=f*(x*.105-5),v=[111,151,90][h];o.tube(0,x,z,18,v,h===1?9869713:12631732,12,[1.471*f,0,0]);for(const g of[-1,1])o.tube(0,x+g*v*.42,z+g*v*.042*f,19,4.4,f0,12,[1.471*f,0,0]);o.box(0,x,z+19*f,7,v*.66,8,h===1?Ue:P0,[.099*f,0,0])}o.box(0,a+87,0,31,99,82,P0),o.box(0,a+137,0,14,122,31,f0),o.box(0,a+188,0,3,156,4,P0),b.box(0,a+268,0,4,5,5,ze)}else r%2===0&&(o.box(0,a,0,16,63,149,f0),b.box(0,a-22,76,4,3,6,rt))});e.barrel(0,0,[[-373,54],[-332,87],[-161,58],[-137,91],[-76,120],[82,117],[145,91],[173,61],[212,59],[249,31]],(r,d)=>r===2||r===7?Ue:d%3?f0:d0,36,!0);for(let r=0;r<32;r++)M(0,0,0,[0,0,Y*r/32],()=>{o.box(0,118,0,16,12,130,r%5===0?Ue:f0),o.box(0,77,135,8,12,61,d0),o.box(0,59,182,8,12,81,ke),b.box(0,94,139,r%4===0?4:9,1.7,5,Ae),b.box(0,124,24,8,2.2,23,qt)});e.barrel(0,0,[[212,46],[225,62],[237,62],[246,47]],d0,32,!0),o.tube(0,0,278,16,100,f0,16),o.tube(0,0,351,4,127,P0,12),b.tube(0,0,416,4.32,7,ze,12);for(let r=0;r<12;r++)w.place(0,0,0,[0,0,r*Y/12],()=>{w.vessel(0,117,27,14,125,[0,0,0],r===1||r===4,0),w.vessel(0,72,172,10,66,[0,0,0],!1,0)});for(const[r,d]of[[.53,3],[1.89,2],[3.35,3],[5.73,1]])M(0,0,0,[0,0,r],()=>{for(let c=0;c<d;c++){const p=(c-.5*(d-1))*38;o.box(p,121,43,34,29,146,P0),o.box(p,122,126,33,31,54,c===0?We:d0),o.box(p,138,42,35,8,164,12238005),o.box(p,128,152,23,21,7,S0),o.tube(p,128,159,8,13,P0,9),o.beam([p,81,197],[p,136,98],4,We)}});return w.finish(s,l),e.mesh(s,l.hull),o.mesh(s,l.rail),b.mesh(s,l.lights,!1),s}function br(i,l){return{dock:mr(i,l),tower:vr(i,l),wheel:xr(i,l)}}function gr(i){const l=new W0,{dock:s,tower:e,wheel:o}=br(l,i),b=dr(l,i,{position:[-479,194,-850],rotation:[-.011,-.231,-.099]}),w=ur(l,i,[1845,-639,-2710],[.201,1.13,-.083],1.04);pr(l,i,w,b);const M=fr(l,i);return l.updateMatrixWorld(!0),l.traverse(m=>{m.matrixAutoUpdate=!1,m.matrixWorldAutoUpdate=!1}),{station:l,dock:s,tower:e,wheel:o,docked:b,patrol:w,lab:M}}const Yt=[[.016,1.846,-.011,.985,-4.143,21,4.355],[-.078,-1.81,.047,1.297,-3.515,21,1.9],[-1.201,3.141592653589793,0,1.153,-3.82,22,6.115],[-1.15,3.141592653589793,.035,1.132,-3.737,21,3.7],[.019,3.015,.182,1.393,-3.093,.707,.979],[-.043,3.257,-.037,1.475,-3.126,.676,.429]],yr=La.clone().invert(),D0=new X1(0,0,0,"YXZ"),de=new q0,Tt=new q0,jo=U(),ye=U(),tt=U(),Xt=U(),wr=U(0,1.46,-3.15),L1=U(.176,.266,.508).add(Ge),Rt=U(),_o=new q0,q1=new $0,Mr=U(0,1,0),pt=i=>i*i*(3-2*i);function Sr(i,l,s,e,o){const b=new q0,w=U(),M=U(),m=new q0;let n=!1,a=0,t=0,r=-1,d=0,c=0;const p=()=>{a=t=0,n=!1,r=-1,d=0};let f=!1,h=-1,x=!1,z=0,v=!1,g=0,A=0,T=1;const S=()=>s.battle?-.061+.082*i0.smoothstep(s.altitude,6500,23e3):-.136;function u(){p(),h=-1,x=!1,z=0,v=!!s.lens,v&&(f=!1),s.departed?b.copy(s.orientation).multiply(de.setFromEuler(D0.set(S(),0,0))):b.identity(),A=Number(s.departed),T=e.zoom=1,e.pitch=e.yaw=0,g=Number(f)}function k(){if(r>=0||n){n=!1,r=-1,e.pitch=e.yaw=0,e.zoom=1;return}h=-1,x=!1,v&&(g=1,s.lifting=!0),v=!1,f=!f,e.pitch=e.yaw=0,e.zoom=1}function y(R,P){e.inspection=!f&&!v,e.minZoom=h>=0?.42:void 0;const{position:E,orientation:F,velocity:I,boost:N,jolt:L,spin:_,kick:V,vector:C}=s,D=I.length(),q=92e-5+L*.024+N*.0027+.013*V+.009*s.heat,j=(Math.sin(P*.46)+Math.sin(P*.96)*.4)*.0065;l.position.copy(E),l.quaternion.copy(F),D0.set(j*.59,Math.cos(.61*P)*.003,j*1.47+_.y*.128-C.x*.047),l.quaternion.multiply(de.setFromEuler(D0)),g=A0(g+R*(f?1:-1)*1.32,0,1),A+=((s.departed?1:0)-A)*Ct(2.95,R),z=A0(z+R*(x?g<.21?.93:0:-1.41),0,1);const O=pt(z),G=x?i0.lerp(1,e.zoom,i0.smoothstep(z,.244,1)):e.zoom;T+=(G-T)*Ct(9,R);const Z=pt(g);if(D0.set(S()+.029*V,0,-_.y*.074),de.setFromEuler(D0).slerp(yr,1-A).premultiply(F),s.bank){const X=s.battle?Math.sin(s.bank):s.bank;de.multiply(m.setFromAxisAngle(tt.set(0,0,1),-X*(.59-.3*pt(g))))}b.slerp(de,Ct(s.battle?13:9,R)),i.quaternion.copy(b),O>0&&(D0.set(-.146,-1.73,0),i.quaternion.slerp(de.setFromEuler(D0).premultiply(l.quaternion),O)),D0.set(e.pitch,e.yaw,0),i.quaternion.multiply(de.setFromEuler(D0));const Q=Math.max(1,1.18/i.aspect),W=Math.min(1,T/.64),$=1-i0.smoothstep(W,.202,1);jo.set(-.69*C.x,6.04-.52*C.y+N*.28,29+N*1.02+V*5.85-.56*C.z).multiplyScalar(Math.max(T,.64)*Q).lerp(tt.set(0,0,19.1*Q),$).applyQuaternion(i.quaternion),$>0&&jo.addScaledVector(tt.set(0,1.395,-3.062).applyQuaternion(l.quaternion),$),i.position.copy(E).add(jo),s.range<2e4&&o(E,i.position),ye.copy(wr);const o0=A0(e.pitch,-.92,.85),p0=A0(e.yaw,-2.08,2.08),c0=o0*.62,E0=.126*Math.cos(c0)-.11*Math.sin(c0);ye.x-=Z*E0*Math.sin(p0),ye.y+=Z*(.11*(Math.cos(c0)-1)+.126*Math.sin(c0)),ye.z+=Z*(.126-E0*Math.cos(p0)),ye.x-=.044*C.x+.021*_.y,ye.y-=.031*C.y+.012*_.x,ye.z+=.082*V-.042*C.z,ye.applyQuaternion(l.quaternion).add(E),Xt.set(0,1,0).applyQuaternion(l.quaternion),tt.subVectors(i.position,ye);const B=tt.dot(Xt);tt.addScaledVector(Xt,-B);const K=pt(A0((1-Z)/.22,0,1));i.position.copy(ye).addScaledVector(tt,(1-Z)*K).addScaledVector(Xt,(1-Z)*B+Math.sin(Z*Math.PI)*1.72),D0.set(A0(e.pitch,-.92,.85)-.127+.019*V,A0(e.yaw,-2.08,2.08),0),Tt.setFromEuler(D0).premultiply(l.quaternion),i.quaternion.slerp(Tt,Z),D0.set(.35*q*Math.sin(42*P)+.002*Math.cos(.85*P),q*.29*Math.cos(36*P),q*.28*Math.cos(21*P)),i.quaternion.multiply(de.setFromEuler(D0));const H=i0.lerp(55,74*Math.sqrt(Math.max(.64,T)),Z);if(i.fov=A0(H+Math.min(8.8,D*.0085)+N*5.3+V*7.1,39,101),W<1&&(i.fov=i0.radToDeg(2*Math.atan(Math.tan(i0.degToRad(.5*i.fov))*i0.lerp(W,1,Z)))),v&&(i.position.copy(E),i.quaternion.copy(F).multiply(de.setFromEuler(D0.set(e.pitch,e.yaw,0))),i.fov=A0((s.lens||58)*T,5,110)),r>=0||d>0){const X=to[r];if(X){const Bt=X.h*fo(X);M.set(X.x,ca+.356,X.z),d===0&&(w.copy(M),c=Bt);const Be=Ct(8.8,R);w.lerp(M,Be),c+=(Bt-c)*Be}d=A0(d+R*(X?g>.84?1.85:0:-2.36),0,1);const e0=pt(d)*Z;M.copy(w),M.y+=.212*(1-i0.smoothstep(Math.abs(M.x),.05,.653));const m0=M.applyQuaternion(l.quaternion).add(E);i.position.lerp(m0,e0),m.setFromEuler(D0.set(-Math.PI/2+e.pitch,e.yaw,0)).premultiply(l.quaternion),i.quaternion.slerp(m,e0);const Y0=Math.max(c,.2488/i.aspect),Ro=i0.radToDeg(2*Math.atan(.5*T*Y0/.356));i.fov=i0.lerp(i.fov,Ro,e0)}if(a=A0(a+R*(n?g>.94&&d===0?1.72:0:-2.63),0,1),t=0,a>0){const X=pt(a)*Z;M.copy(L1),Rt.set(.068,.173,.017).add(Ge),q1.lookAt(M,Rt,Mr),m.setFromRotationMatrix(q1).multiply(de.setFromEuler(D0.set(e.pitch,e.yaw,0))).premultiply(l.quaternion),M.y+=.12*(1-X),i.position.lerp(M.applyQuaternion(l.quaternion).add(E),X),i.quaternion.slerp(m,X),i.fov=i0.lerp(i.fov,i0.radToDeg(2*Math.atan(.312*T/Math.min(1,i.aspect/1.42))),X),_o.setFromEuler(D0.set(ma(_),0,va(_))),Rt.set(.017,.183,.044).applyQuaternion(_o).add(Ge),Rt.sub(L1).applyQuaternion(l.quaternion).applyQuaternion(_o.copy(i.quaternion).invert()),t=-Rt.z}if(h>=0){const[X,e0,m0,Y0,Ro,ft,Bt]=Yt[h],Be=ft<1,za=Be?ft:ft*Q;i.quaternion.copy(l.quaternion).multiply(de.setFromEuler(D0.set(X,e0,m0))),M.set(0,Y0,Ro).applyQuaternion(l.quaternion).add(E),Tt.setFromEuler(D0.set(e.pitch,e.yaw,0)),Be||i.quaternion.multiply(Tt),i.position.set(0,0,za).applyQuaternion(i.quaternion).add(M),Be?i.quaternion.multiply(Tt):s.range<2e4&&o(E,i.position);const Ta=Bt*A0(T,.42,1.75)*(Be?Q:1);i.fov=i0.radToDeg(2*Math.atan(.5*Ta/ft)),t=Be?ft-.156:i.position.distanceTo(M)}else x&&z>.8&&(M.set(0,1.456,-3.025).applyQuaternion(l.quaternion).add(E),t=i.position.distanceTo(M));return i.updateProjectionMatrix(),i.updateMatrixWorld(),Z}return{reset:u,toggle:k,insertView(){f||k(),r=-1,n=!n,e.pitch=e.yaw=0,e.zoom=1},get focus(){return t},get aperture(){return h>=0?Yt[h][5]<1?.152:3.6:x&&z>.8?i0.smoothstep(z,.8,1)*3.6:i0.smoothstep(a,.25,1)},consoleView(){n=!1,f||k(),r=r===to.length-1?-1:r+1,e.pitch=e.yaw=0,e.zoom=1},get panel(){return h>=0?"Crew  "+(h+1)+" / "+Yt.length:n?"Flight controls":to[r]?.name},crewView(R){p(),v&&(s.lifting=!0),h=R??(h===Yt.length-1?-1:h+1),v=f=x=!1,z=g=0,e.yaw=e.pitch=0,T=e.zoom=1},get portrait(){return h},inspect(){p(),h=-1,v&&(s.lifting=!0),v=f=!1,x=!x,e.yaw=e.pitch=0,e.zoom=x?.054:1},get wing(){return x||h>=0},survey(){p(),h=-1,x=!1,z=0,v=!v,v||(s.lifting=!0),f=!1,T=e.zoom=1,g=0},get nose(){return v},step:y,get cabin(){return f},get aligned(){return A}}}const Ut=document.querySelector("#space"),u1=Ut.getContext("webgl2",{powerPreference:"high-performance",alpha:!1});if(!u1)throw document.querySelector("#loading small").textContent="WebGL 2 is unavailable. Enable hardware acceleration and reload the demo.",new Error("WebGL 2 required");const xt=!!u1.getExtension("EXT_clip_control"),R0=new os({canvas:Ut,context:u1,reversedDepthBuffer:xt,logarithmicDepthBuffer:!xt,powerPreference:"high-performance"});R0.info.autoReset=!1;const L0=new H1(55,1,.035,22e5),ce=new i1,kr=new ts;async function ko(i){const l=await(await fetch(i)).arrayBuffer(),s=new Uint8Array(l);return s[0]!==31||s[1]!==139?l:new Response(new Blob([l]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const Ar=ko(Ws).then(qa),zr=ko(Hs),Tr=fetch(Os).then(i=>i.arrayBuffer()),Rr=ko(Qs),Cr=ko(Xs),Er=fetch(Zs).then(i=>i.arrayBuffer()),Dr=Promise.all(Array.from(document.querySelectorAll("[data-planet]"),i=>kr.loadAsync(i.href))),Ao=Ua(),zo=un(R0),Ke=await Dr.catch(i=>{throw document.querySelector("#loading small").textContent="Planet textures could not load. Check the local files and reload the demo.",i}),z0=ja(Ao,zo.shadowSize,xt,Ke[9],Ke[10]),ga=await Ar,ya=fs(ga),a0=new V1(ya),Te=ds(Ao,Ke[0]);Te.params.cumulus={value:ps()};const $e=An(R0,L0,xt,Te.params),wa=xn(Te,Ke[1],Ke[2],Ke[11],await Tr),it=Bs(ce,Te.params,ga,Ke.slice(3,9).concat(Ke.slice(12))),h1=vs(it.uniforms);z0.setMeter(h1.texture);ce.add(wa);const{station:ae,lab:Ft}=gr(z0);ce.add(ae);const F0=new W0;ce.add(F0);const mt=Un(F0,z0);$e.installPane(mt.windshield);const ve=nr(F0,z0);z0.railLight(R0,ve.breakers);z0.reading.prepare(R0,ve.trimParts,ve.breakers);Gs(ae,F0,ve.home,await Er);Ks(ae,F0,ve.home,await Cr);Ys(ae,await zr);const e1=rn(R0,F0,ve,mt.windshield,$e.pits,z0.visor),t1=is(F0,Ao),Pr=nn(mt,Ao,z0),Ma=oe.clone(),Fr=U(0,0,-1e3),Lr=Ft.localToWorld(co(0,-29.5,6.2));function Sa(){Ma.copy(oe);const i=ae.visible;ae.visible=!0,z0.yard.draw(R0,ae,Fr),ae.visible=i,z0.lab.draw(R0,Ft,Ft.position),z0.bench.draw(R0,Ft,Lr)}Sa();Te.update(a0,F0.position,0);it.update(a0);const ka=an(R0,ce,F0,z0,Te.params,xt);ka.init();const qr=R0.compileAsync(ve.home,L0,ce),Aa=_a(ae),Ye=ae.clone();Ye.traverse(i=>{i.matrixWorldAutoUpdate=!0});Ye.matrixAutoUpdate=!0;Ye.visible=!1;ce.add(Ye);const Ur=U(),ao=U(),U1=new go,j1=new $0,No=new O1(U(),10600);function jr(i){const l=Ye.position.copy(a0.position).negate();i&&l.add(i);const s=l.lengthSq();if(s<26e3**2)return!0;if(i&&(j1.multiplyMatrices(L0.projectionMatrix,L0.matrixWorldInverse),U1.setFromProjectionMatrix(j1,L0.coordinateSystem,L0.reversedDepth),No.center.copy(l),!U1.intersectsSphere(No)))return!1;ao.subVectors(s1,a0.position);const e=i0.clamp(l.dot(ao)/s,0,1);return Ur.copy(l).multiplyScalar(e).distanceTo(ao)>Xe-No.radius}const jt=Na(Ut,i=>Se.run(i),a0),he=Sr(L0,F0,a0,jt.look,Aa.clip),uo=ae.children.slice(),To=new W0;ce.add(To);const _r=dn(To,z0,uo),Nr=sn(R0,ce,Ft,F0,To,z0.shields),p1=ln(),Fe=Ia(ce,R0,z0,zo,xt,a0,p1,await Rr,ae),Se=en(a0,he,p1,jt,$e.cut,Fe);await qr;function Ir(){const i=new V1(ya);i.heat=1,i.altitude=i.clearance=12,ve.show(1,i,0,uo),L0.position.set(0,1.4,-3),L0.updateMatrixWorld(),t1(i,0,1),z0.project(R0,F0,!0),e1(1),$e.resize(224,126,zo.samples),Te.params.cartesian.value.set(0,684e3),it.update(i),Te.params.altitude.value=12,h1.read(R0),it.reflect(R0,L0),$e.render(ce,0,1,jt.look,null,.62,1),e1(0),ve.show(0,a0,0,uo),t1(a0,0,0),it.update(a0),Te.update(a0,F0.position,0),$e.cut()}Ir();(location.hash==="#battle"||document.body.dataset.start==="battle")&&Se.run("battle");const Vr=hn(L0,$e,wa,zo);let Pe=0,Io=0,Zt=0,o1=!1;const Qt=1/120;window.addEventListener("resize",()=>{o1=!1});window.framesDrawn=0;function a1(i){const l=Io?Math.min(.0667,(i-Io)*.001):0;if(Io=i,Se.paused||Vr(l),Se.paused&&o1){requestAnimationFrame(a1);return}o1=Se.paused,R0.info.reset();const s=jt.read(l);if(!Se.paused)for(Pe+=l,Zt+=l;Zt>=Qt;){if(a0.battle){if(Fe.step(Qt,s),Fe.readout.complete){Se.run("finish"),Zt=0;break}}else a0.step(Qt,s,Aa.contact);Zt-=Qt}const e=a0.range<26e3;To.visible=ae.visible=e;const o=a0.battle?Fe.readout.route.yard:null;e&&_r(Pe,a0.velocity.length(),a0.velocity);const b=he.step(l,Pe);if(e||(L0.position.sub(a0.position),F0.position.set(0,0,0),L0.updateMatrixWorld()),Fe.update(L0),Ye.visible=!e&&jr(o),Te.update(a0,F0.position,Pe),it.update(a0),(e||Ye.visible)&&Ma.distanceToSquared(oe)>1e-5&&Sa(),z0.setAir(a0),o&&Ye.visible){z0.shared.origin.value.sub(o),z0.shared.passage.value.x=i0.smoothstep(z0.shared.origin.value.length(),6900,7900);const M=ao.subVectors(o,s1),m=Math.sqrt(1-Xe**2/M.lengthSq());z0.shared.yardSunlight.value=i0.smoothstep(oe.dot(M.normalize())+m,-.006,.006)}Nr(a0.position,oe),z0.reading.follow(F0,Se.reading);const w=L0.fov<33||he.portrait>=0;he.nose||ve.show(b,a0,Pe,a0.battle?Fe.readout:uo,w),z0.glass.uniforms.visibility.value=1-i0.smoothstep(b,.71,.93),mt.verniers(a0,Pe),Pr(Pe,a0),t1(a0,Pe,b),F0.visible=!he.nose&&!(a0.battle&&Fe.readout.respawn),F0.visible&&(ka.take(a0.position),mt.canopy.visible=!0,z0.project(R0,F0,b>.43||w),mt.canopy.visible=b<.934,a0.altitude<24500&&h1.read(R0),e1(b,w&&b<.888),ve.selectRacks(L0)),it.reflect(R0,L0),$e.render(ce,Pe,b,jt.look,e?null:a0.position,he.focus,he.aperture),p1.update(a0,b,Se.paused),Se.update(L0,b),window.framesDrawn||document.querySelector("#loading").remove(),window.framesDrawn++,(window.framesDrawn%16===1||a0.battle&&Fe.readout.complete)&&(window.stats={...Fe.stats(),draws:R0.info.render.calls,triangles:R0.info.render.triangles,speed:a0.velocity.length(),height:a0.altitude,clearance:a0.clearance,air:a0.air,heat:a0.heat,route:a0.routeTime,guided:a0.guided,orientation:a0.orientation.toArray(),position:a0.position.toArray(),resolution:[Ut.width,Ut.height],portrait:he.portrait,camera:he.cabin?"interior":he.wing?"wing":he.nose?"survey":"chase"}),requestAnimationFrame(a1)}requestAnimationFrame(a1);
