import{f as bo,C as dt,M as G,cf as Y0,cg as B,h as xo,i as Tt,az as l0,k as Vt,ch as u0,g as m0,u as g0,ap as v0,ar as b0,z as ft,a as x0,aU as y0,P as $0,c5 as It,D as rt,ci as St,x as w0,ai as Ot,L as G0,K as Bt,av as X0,V as h0,cj as Y,ck as yo,O as wo,d as Mo,cl as So,S as ko,cm as d0,cn as kt,co as Z0,cp as jt,cq as J0,F as zo,aM as Ao,cr as Lo,bD as Vo,bH as To,o as Rt,cs as Ro}from"./three-core-BB1qrMnU.js";import"./three-renderer-BnEeWw1q.js";import{M as Do}from"./spatial-index-C-jElJBQ.js";const de=2*Math.PI,y=(i=0,e=0,a=0)=>new bo(i,e,a);function Me(i){return(e=0,a=1)=>(i=Math.imul(1664525,i)+1013904223>>>0,e+(a-e)*i/4294967296)}const $t=new Map;function f0(i){return i.isColor?i:($t.has(i)||$t.set(i,new dt(i)),$t.get(i))}const Nt=(i,e)=>f0(i).clone().multiplyScalar(e),Eo=y(1,1,1),Fo=y(0,0,1),k0=i=>i.isQuaternion?i:new B().setFromEuler(new u0(...i)),Po=y(),Co=y(),ge=y(),je=y();class _t{constructor(e=1,a=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new G,this.tile=e,this.rand=Me(a)}at(e,a,n,o,t){const r=this.m;this.m=r.clone().multiply(new G().compose(y(e,a,n),k0(o),Eo)),t(),this.m=r}face(e,a,n,o){const t=e[0],r=e[1],s=e[2],l=f0(a);ge.crossVectors(Po.subVectors(r,t),Co.subVectors(s,t)).normalize();const c=Math.abs(ge.x),h=Math.abs(ge.y),f=Math.abs(ge.z),p=c>h&&c>f?"z":"x",u=h>c&&h>f?"z":"y";ge.transformDirection(this.m);const m=this.p.length/3,d=o?o[0]:this.rand(),g=o?o[1]:this.rand();for(let v=0;v<e.length;v++){const x=e[v];je.copy(x).applyMatrix4(this.m),this.p.push(je.x,je.y,je.z),this.n.push(ge.x,ge.y,ge.z),this.c.push(l.r,l.g,l.b),n?this.uv.push(...n[v]):this.uv.push(d+x[p]/this.tile,g+x[u]/this.tile),v>1&&this.idx.push(m,m+v-1,m+v)}}box(e,a,n,o,t,r,s,l){const c=e-o/2,h=e+o/2,f=a-t/2,p=a+t/2,u=n-r/2,m=n+r/2,d=y(c,f,u),g=y(h,f,u),v=y(c,p,u),x=y(h,p,u),w=y(c,f,m),M=y(h,f,m),k=y(c,p,m),b=y(h,p,m);if(l){const S=k0(l),L=y(e,a,n);for(const A of[d,g,v,x,w,M,k,b])A.sub(L).applyQuaternion(S).add(L)}this.blocks.push(this.p.length/3),this.face([d,v,x,g],s),this.face([w,M,b,k],s),this.face([k,b,x,v],s),this.face([d,g,M,w],s),this.face([d,w,k,v],s),this.face([g,x,b,M],s)}skin(e,a,n=!0){const o=e[0].length,t=Array.from({length:o},()=>[this.rand(),this.rand()]);for(let r=1;r<e.length;r++){const s=e[r],l=e[r-1];for(let c=0;c<o;c++){const h=(c+1)%o;this.face([l[c],l[h],s[h],s[c]],typeof a=="function"?a(r-1,c):a,null,t[c])}}n&&(this.face([...e[0]].reverse(),typeof a=="function"?a(0,-1):a),this.face(e.at(-1),typeof a=="function"?a(e.length-2,-1):a))}hull(e,a,n=!0){this.skin(e.map(([o,t,r,s,l=.28,c=0])=>{const h=Math.min((s-r)*.42,t*l),f=t*(1-l);return[y(c+t,r+h,o),y(c+t,s-h,o),y(c+f,s,o),y(c-f,s,o),y(c-t,s-h,o),y(c-t,r+h,o),y(c-f,r,o),y(c+f,r,o)]}),a,n)}surface(e,a,n=!0,o=!0,t=.64,r){const s=e[0].length,l=o?s:s-1,c=this.rand(),h=this.rand(),f=[],p=e.map((d,g)=>{let v=0;const x=[];for(let w=0;w<=l;w++){const M=d[w%s];w&&(v+=M.distanceTo(d[w-1]));const k=g?f[g-1][w][1]+M.distanceTo(e[g-1][w%s])/this.tile:h;x.push(r?r(g,w):[c+v/this.tile,k])}return f.push(x),d.map((w,M)=>{const k=d[(M+1)%s],b=d[(M+s-1)%s];return!o&&M===0?k.clone().sub(w).normalize():!o&&M===s-1?w.clone().sub(b).normalize():k.clone().sub(w).normalize().add(w.clone().sub(b).normalize()).normalize()})}),u=e.slice(1).map((d,g)=>d.map((v,x)=>v.clone().sub(e[g][x]).normalize())),m=(d,g,v,x)=>{const w=g%s,M=u[v][w],k=u[2*d-v-1]?.[w],b=k&&M.dot(k)>t?M.clone().add(k):M;return ge.crossVectors(p[d][w],b).transformDirection(this.m),je.copy(e[d][w]).applyMatrix4(this.m),this.p.push(je.x,je.y,je.z),this.n.push(ge.x,ge.y,ge.z),this.c.push(x.r,x.g,x.b),this.uv.push(...f[d][g]),this.p.length/3-1};for(let d=0;d<e.length-1;d++){let g,v,x;for(let w=0;w<l;w++){const M=typeof a=="function"?a(d,w):a;if(M===null){x=null;continue}const k=f0(M);x!==k&&(g=m(d,w,d,k),v=m(d+1,w,d,k));const b=m(d,w+1,d,k),S=m(d+1,w+1,d,k);this.idx.push(g,b,S,g,S,v),x=k,g=b,v=S}}n&&o&&(this.face(e[0].slice().reverse(),typeof a=="function"?a(0,-1):a),this.face(e.at(-1),typeof a=="function"?a(e.length-2,-1):a))}fair(e,a,n=.64,o=24,t=2,r=!0){const s=e.map(([p,u,m,d,g,v=0])=>[p,u,m,d,v]),l=p=>Math.sign(p)*Math.pow(Math.abs(p)<1e-8?0:Math.abs(p),n),c=(p,u)=>(s[p+1][u]-s[p][u])/(s[p+1][0]-s[p][0]),h=(p,u)=>{if(p===0)return c(0,u);if(p===s.length-1)return c(p-1,u);const m=c(p-1,u),d=c(p,u);return m*d>0?2*m*d/(m+d):0},f=[];for(let p=0;p<s.length-1;p++){const u=s[p],m=s[p+1];for(let d=0;d<t+(p===s.length-2?1:0);d++){const g=d/t,v=g*g*(3-2*g),x=g*(1-g)*(m[0]-u[0]),[w,M,k,b,S]=u.map((L,A)=>L+(m[A]-L)*v+x*((1-g)*h(p,A)-g*h(p+1,A)));f.push(Array.from({length:o},(L,A)=>{const V=de*A/o;return y(S+M*l(Math.cos(V)),(k+b+(b-k)*l(Math.sin(V)))*.5,w)}))}}this.surface(f,typeof a=="function"?(p,u)=>a(Math.floor(p/t),u<0?-1:Math.round((u+.5)*8/o)%8):a,r)}barrel(e,a,n,o,t=32,r=!1){this.surface(n.map(([s,l,c=l])=>Array.from({length:t},(h,f)=>{const p=de*f/t;return y(e+l*Math.cos(p),a+c*Math.sin(p),s)})),o,r,!0,.9)}hose(e,a,n,o=6,t=e.length*2){const r=new Y0(e.map(c=>y(...c))),s=r.computeFrenetFrames(t,!1),l=r.getSpacedPoints(t).map((c,h)=>Array.from({length:o},(f,p)=>{const u=de*p/o;return c.clone().addScaledVector(s.normals[h],a*Math.cos(u)).addScaledVector(s.binormals[h],a*Math.sin(u))}));this.surface(l,n,!1)}lathe(e,a,n,o,t=16,r=!0){this.skin(n.map(([s,l,c=l])=>Array.from({length:t},(h,f)=>{const p=(f+.5)*de/t;return y(e+l*Math.cos(p),a+c*Math.sin(p),s)})),o,r)}tube(e,a,n,o,t,r,s=12,l){l?this.at(e,a,n,l,()=>this.lathe(0,0,[[-t/2,o],[t/2,o]],r,s)):this.lathe(e,a,[[n-t/2,o],[n+t/2,o]],r,s)}beam(e,a,n,o,t=n,r=4){const s=y(...e),l=y(...a),c=s.clone().lerp(l,.5),h=s.distanceTo(l),f=new B().setFromUnitVectors(Fo,l.sub(s).normalize());this.at(...c.toArray(),f,()=>{r===4?this.box(0,0,0,n,t,h,o):this.tube(0,0,0,n/2,h,o,r)})}plate(e,a,n,o,t=0){let r=0,s=0,l=0;for(let h=0;h<e.length;h++){const[f,p]=e[h],[u,m]=e[(h+1)%e.length];r+=f,s+=p,l+=f*m-p*u}r/=e.length,s/=e.length,l>0&&(e=e.slice().reverse());const c=(h,f=0)=>e.map(([p,u])=>y(p+(r-p)*f,h,u+(s-u)*f));t?this.skin([c(a,t),c(a+(n-a)*.28),c(n-(n-a)*.28),c(n,t)],o):this.skin([c(a),c(n)],o)}coat(e,a=1){const n=this.p.length/3;e(),this.coatings??=[],this.coatings.push([n,this.p.length/3,a])}mesh(e,a,n=!0){if(!this.idx.length)return;const o=new xo;if(o.setAttribute("position",new Tt(this.p,3)),a.userData.unlit||o.setAttribute("normal",new Tt(this.n,3)),o.setAttribute("color",new Tt(this.c,3)),this.coatings){const r=new Uint8Array(this.p.length/3);for(const[s,l,c]of this.coatings)r.fill(Math.round(c*255),s,l);o.setAttribute("coating",new l0(r,1,!0))}if(a.userData.unlit||o.setAttribute("uv",new Tt(this.uv,2)),this.blocks.length&&a.isShaderMaterial){const r=new Float32Array(4*this.p.length/3),s=(l,c)=>.5*y().fromArray(this.p,3*l).distanceTo(y().fromArray(this.p,3*c));for(const l of this.blocks)for(let c=l;c<l+24;c+=4){const h=s(c,c+1),f=s(c,c+3),p=Math.max(1e-4,Math.min(h*.36,f*.36,.0035*this.tile)),u=h/p,m=f/p;r.set([-u,-m,u,m,u,-m,u,m,u,m,u,m,-u,m,u,m],c*4)}o.setAttribute("seams",new l0(r,4))}o.setIndex(this.idx);const t=new Vt(o,a);return t.castShadow=n,o.computeBoundingSphere(),e.add(t),t}}function Ui(...i){return(e,a,n,o,t)=>{const r=s=>s===i.length?t():i[s].at(e,a,n,o,()=>r(s+1));r(0)}}const Qe={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function Io(i){const e=y(-.287,1.578,-3.193),a={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new G},readingClip:{value:new G},readingDepth:{value:null}};function n(t,r,s){const c=new m0(1280,1280,g0);c.compareFunction=i?v0:b0,c.minFilter=c.magFilter=ft;const h=new x0(1280,1280,{depthTexture:c,format:y0}),f=new $0(105,1,.09,2.32);f.position.copy(e),f.lookAt(0,.893,-3.934),f.updateMatrixWorld();const p=new It({colorWrite:!1,side:rt}),u=new St;for(const d of[...r,s])u.add(new Vt(d.geometry,p));const m=t.getRenderTarget();t.setRenderTarget(h),t.clear(),t.render(u,f),t.setRenderTarget(m),a.readingClip.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),a.readingDepth.value=c,p.dispose()}function o(t,r){a.reading.value=r,t.updateMatrix(),a.seatFromWorld.value.copy(t.matrix).invert()}return{prepare:n,follow:o,uniforms:a}}const jo=`
  uniform mat4 readingClip,seatFromWorld;
  uniform vec3 bulb;
  uniform float reading;
  uniform sampler2DShadow readingDepth;
`,qo=`
  // The permanent dim flood shares its mounting and reflector with
  // the reading light. In orbit it keeps the tray in view as the
  // upper bow goes into silhouette against the planet.
  float flood=.32-.16*airborne;
  if(reading+flood>0.){
    vec3 seatPoint=(seatFromWorld*vec4(wp,1.)).xyz;
    vec3 delta=bulb-seatPoint;
    vec3 axis=normalize(delta)*mat3(seatFromWorld);
    float nl=max(dot(n,axis),0.);
    vec3 offset=(mat3(seatFromWorld)*normalize(N))*.00112;
    vec4 clip=readingClip*vec4(seatPoint+offset,1.);
    if(clip.w>.09&&nl>0.){
      vec3 p=clip.xyz/clip.w;
      float q=dot(p.xy,p.xy);
      float aperture=(1.-smoothstep(.35,.986,q))*max(0.,1.-.51*q);
      float contact=pcf(readingDepth,vec4(p,1.),.00112,.00021+.00019/max(.12,nl));
      float distance2=dot(delta,delta);
      vec3 watts=reading*vec3(3.42,2.712,1.934)+flood*vec3(3.,2.92,2.65);
      vec3 emission=aperture*contact*watts/(.026+distance2);
      float spread=.017*inversesqrt(.01+distance2);
      result+=brdf(base,f0,sqrt(r*r+spread),n,V,axis,emission);
    }
  }
`;function Wo(){const i=document.createElement("canvas"),e=1024,a=Me(29471);i.width=i.height=e;const n=i.getContext("2d"),o=(h,f,p,u,m,d,g=130,v=0)=>{if(n.fillStyle="rgb("+m+","+d+","+g+")",!v)return n.fillRect(h,f,p,u);n.beginPath(),n.roundRect(h,f,p,u,v),n.fill()},t=(h,f)=>{o(h-3,f-3,6,6,54,68,145,3),o(h-2,f-2,4,4,112,199,94,2),o(h-1,f-1,2,2,88,71,188,1)},r=(h,f,p,u)=>{o(h-1,f-2,p+2,u+4,87,107,112,5),o(h,f,p,u,111,201,140,4),o(h+2,f+2,p-4,u-4,132,241,91,3)};o(0,0,e,e,36,21,179);for(let h=0;h<2;h++)for(let f=0;f<4;f++){const p=f*256,u=h*512;o(p+1,u+2,254,508,60,136,119,3),o(p+3,u+5,250,502,91,203,102,6);const m=Math.floor(a(101,173));for(let d=0;d<2;d++)o(p+12+d*111,u+20,107,468,92,Math.floor(a(170,211)),m,6);r(p+117,u+19,9,473),r(p+14,u+16,9,479),r(p+217,u+16,9,474);for(const d of[48,98,391,462])r(p+12,u+d,214,10);o(p+229,u+8,19,490,82,174,152,4);for(let d=14;d<502;d+=36)for(let g of[8,239])t(p+g,u+d);for(let d=22;d<220;d+=28)for(let g of[10,502])t(p+d,u+g);(f+h)%3!==2&&(o(p+46,u+65,57,21,63,21,185,2),o(p+49,u+67,51,15,67,59,127),o(p+52,u+70,44,3,65,146));for(let d=0;d<4;d++){const g=p+(d%2?205:38),v=u+(d>1?373:134);o(g-5,v-5,10,10,65,27,115,5),t(g,v)}if(f===2||h===0)for(let d=0;d<13;d++)o(p+41+5*d,u+411,3,a(7,23),89,65,154)}const s=n.getImageData(0,0,e,e).data,l=new Uint8ClampedArray(s.length);for(let h=0;h<e;h++)for(let f=0;f<e;f++){const p=4*(f+e*h),u=s[4*((f+1023)%e+e*h)]-s[4*((f+1)%e+e*h)],m=s[4*(f+e*((h+1023)%e))]-s[4*(f+e*((h+1)%e))];l[p]=128+u*1.93,l[p+1]=128+m*1.93,l[p+2]=s[p+1],l[p+3]=s[p+2]+.63*(Math.abs(u)+Math.abs(m))}const c=new w0(new Uint8Array(l.buffer),e,e);return c.generateMipmaps=!0,c.wrapS=c.wrapT=Ot,c.minFilter=G0,c.magFilter=ft,c.anisotropy=4,c.needsUpdate=!0,c}function Hi(i,e,a,n,o,t,r=16){const s=r*5,l=Array.from({length:2*t+1},(h,f)=>{const p=a+(n-a)*f/(2*t);return Array.from({length:s},(u,m)=>{const d=m*de/s,g=e+.009*(f%2)-.005*(m%5===0);return y(Math.cos(d)*g,Math.sin(d)*g,p)})}),c=Array.from({length:t*r},(h,f)=>Nt(o,.952+.065*Math.cos(152*f)));i.surface(l,(h,f)=>c[Math.floor(h/2)*r+Math.floor(f/5)],!1,!0,.64,(h,f)=>[f/20,h/4])}function Oi(i,e,a,n,o,t,r=!1,s=1){const l=new dt(s,r?1:0,e*.819),c=40,h=(p,u)=>{const m=[],d=[];for(let g=0;g<c;g++){const v=Math.cos(de*g/c)*p,x=Math.sin(de*g/c)*p;d.push(y(e+o*v,a+o*x,n-t*u)),m.push([v,x])}return{points:d,uv:m}};let f=h(1,0);for(const[p,u]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const m=h(p,u);for(let d=0;d<c;d++){const g=(d+1)%c;i.face([f.points[d],f.points[g],m.points[g],m.points[d]],l,[f.uv[d],f.uv[g],m.uv[g],m.uv[d]])}f=m}i.face(f.points,l,f.uv)}function Uo(i,e){return new Bt({uniforms:{noise:{value:i},power:e},vertexColors:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 st;
      varying vec3 mode;
      void main(){
        mode=color;
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      varying vec2 st;
      varying vec3 mode;
      uniform vec3 power;
      uniform sampler2D noise;
      void main(){
        #include <logdepthbuf_fragment>
        float t=power.x+mode.b;
        float burn=power.y*mode.g;
        float r=length(st);
        float a=atan(st.y,st.x);
        vec2 offset=vec2(t*.12,.02*t);
        vec4 gas=texture2D(noise,st*.62+offset);
        vec4 soot=texture2D(noise,vec2(a*1.9,r*.35-t*.4));
        float w=clamp(r+.067*(gas.z-.5)+.034*(soot.y-.5),0.,1.);
        // Integrate the repeated wall channels in angular space.
        float pitch=20.*length(fwidth(st))/max(.15,r);
        float contrast=1.-smoothstep(1.34,5.21,pitch);
        float ribs=.61+.39*contrast*cos(a*20.);
        float seams=.42*(1.-smoothstep(.14,.27,abs(w-.76)));
        float jets=smoothstep(.15,.91,ribs)*smoothstep(.54,.91,w);
        float heat=exp(-w*w*(6.3-1.8*burn));
        float edge=exp(-abs(w-.823)*19.)+.45*exp(-abs(w-.944)*46.);
        vec3 wall=vec3(.014,.042,.064)+vec3(.09,.245,.429)*(.26+jets)*(.4+soot.w);
        wall+=vec3(.37,.161,.052)*edge*pow(ribs,2.)*(1.-mode.g);
        // Shadowed gaps between the segmented vanes and diffuse light
        // from the chamber behind them are visible on the larger drives.
        float mask=smoothstep(.6,.974,w)*(1.-mode.g);
        float joint=smoothstep(.0,.5,ribs);
        float band=exp(-abs(w-.872)*36.);
        wall*=1.-mask*(.41+.47*(1.-joint));
        wall+=mask*band*vec3(.45,.628,.944)*ribs*ribs;
        vec3 flame=mix(vec3(.142,.476,1.07),vec3(1.14,1.61,1.86),smoothstep(.18,.87,heat));
        float energy=(heat*(8.4+burn*3.1)+seams*.61+edge*jets*.42)*(.48+gas.r*.6+.45*soot.z);
        energy*=1.-mask*(.59+.357*(1.-joint));
        float throb=texture2D(noise,st*1.092+offset*.22).x;
        energy*=.724+.49*throb;
        gl_FragColor=vec4((wall+flame*energy)*mode.r*(1.+burn),1.);
      }`})}const Ue=y(.236,.204,-1).normalize(),zt=y(.27,-.7,-.66).normalize(),p0=Ue.dot(zt)+.014;function eo(i,e){const a=new w0(i,e,e);return a.wrapS=a.wrapT=Ot,a.generateMipmaps=!0,a.minFilter=yo,a.magFilter=ft,a.needsUpdate=!0,a}function Bi(){const i=Me(1649),e=512,a=new Uint8Array(e*e*4);for(let n=0;n<4;n++){let o=1,t=0;const r=new Float32Array(e*e);for(let s=n===3?64:8;s<=e;s*=2){const l=Float32Array.from({length:s*s},()=>i());for(let c=0,h=0;c<e;c++){const f=c*s/e,p=Math.floor(f),u=(p+1)%s*s,m=f-p,d=m*m*(3-2*m);for(let g=0;g<e;g++,h++){const v=g*s/e,x=Math.floor(v),w=(x+1)%s,M=v-x,k=M*M*(3-2*M);r[h]+=o*((1-d)*(l[x+p*s]*(1-k)+l[w+p*s]*k)+d*(l[x+u]*(1-k)+l[w+u]*k))}}t+=o,o*=n===3?.91:.62}for(let s=0;s<r.length;s++)a[4*s+n]=Math.min(255,Math.max(0,128+400*(r[s]/t-.5)))}return eo(a,e)}function Ho(){const e=document.createElement("canvas");e.width=e.height=1536;const a=e.getContext("2d",{willReadFrequently:!0}),n=Me(901);function o(c,h,f,p,u){a.fillStyle="rgb("+u+","+u+","+u+")",a.fillRect(c,h,f,p)}o(0,0,1536,1536,52);function t(c,h,f,p){if(f>335||p>390||f*p>36e3||f*p>13e3&&n()<.33){if(f>p*n(.7,1.3)){let m=Math.floor(f*n(.33,.67));t(c,h,m,p),t(c+m,h,f-m,p)}else{let m=Math.floor(p*n(.32,.66));t(c,h,f,m),t(c,h+m,f,p-m)}return}const u=n(171,234);if(o(c+2,h+2,f-3,p-3,247),o(c+3,h+3,f-4,p-4,u),n()<.55){const m=n()>.5?5:f-7;for(let d=7;d<p-4;d+=n(16,37))o(c+m,h+d,2,3,78),o(c+m,h+d+2,2,1,255)}if(n()<.27&&p>64&&f>47){let m=c+n(7,f-41),d=h+n(8,p-49);if(o(m,d,32,41,106),o(m+2,d+2,28,37,u),n()<.56)for(let g=4;g<36;g+=4)o(m+4,d+g,24,2,41);else o(m+4,d+5,14,3,75),o(m+4,d+10,6,2,84)}if(n()<.44){let m=c+n(4,f-20),d=h+n(4,p-23);o(m,d,13,4,60);for(let g=0;g<5;g++)o(m,d+7+g*2,n(6,18),.8,90)}for(let m=0;m<6;m++)o(c+n(4,f-5),h+n(5,p-5),n(.5,4),n(4,22),u*n(.8,1.1))}t(0,0,1536,1536);for(let c=0;c<6200;c++){const h=n(0,1536),f=n(0,1536),p=n(1,36);a.strokeStyle=n()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",a.lineWidth=n(.45,1.4),a.beginPath(),a.moveTo(h,f),a.lineTo(h+n(-.32,.32)*p,f+p),a.stroke()}const r=a.getImageData(0,0,1536,1536).data,s=new Uint8Array(r.length);for(let c=0,h=0;c<1536;c++)for(let f=0;f<1536;f++,h+=4){const p=r[h],u=n(-1,1),m=r[f>0?h-4:h+4*1536-4]-r[f<1535?h+4:h-4*1536+4],d=r[c>0?h-4*1536:h+r.length-4*1536]-r[c<1535?h+4*1536:h-r.length+4*1536];s[h]=128+m*.337+u*4.5,s[h+1]=128+d*.337+u*4.5,s[h+2]=Math.min(255,Math.max(0,p+u*19)),s[h+3]=Math.min(255,(Math.abs(m)+Math.abs(d))*n(.08,1.15)+(n()<.007?173:0))}const l=eo(s,1536);return l.anisotropy=4,l}function We(i,e,a,n){const o=new m0(i,i,g0);o.compareFunction=n?v0:b0,o.minFilter=o.magFilter=ft;const t=new x0(i,i,{depthTexture:o,format:y0}),r=new wo(-e,e,e,-e,.1,a),s=new G,l=new It({colorWrite:!1,side:Mo});function c(h,f,p,u=Ue){r.position.copy(p).addScaledVector(u,a*.5),r.lookAt(p),r.updateMatrixWorld();const m=[];f.traverseVisible(d=>{!d.isMesh&&!d.isPoints&&!d.isSprite||(m.push([d,d.material]),d.castShadow?d.material=l:d.visible=!1)}),h.setRenderTarget(t),h.clear(),h.render(f,r),s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),h.setRenderTarget(null);for(const[d,g]of m)d.visible=!0,d.material=g}return{map:o,matrix:s,draw:c}}const to=`
float pcf(sampler2DShadow map,vec4 clip,float stepSize,float bias) {
  vec3 t=clip.xyz*.5+.5;

  #ifdef USE_REVERSED_DEPTH_BUFFER
    t.z=clip.z+bias;
  #else
    t.z-=bias;
  #endif
  if(any(greaterThan(abs(t-.5),vec3(.5))))return 1.;
  vec2 o=vec2(.52,.23)*stepSize;
  return .25*(texture(map,t+vec3(o,0.))+texture(map,t-vec3(o,0.))
     +texture(map,t+vec3(o.y,-o.x,0.))+texture(map,t-vec3(o.y,-o.x,0.)));
}
vec3 perturbed(vec3 n,vec2 d,vec2 uv) {
  vec3 dx=dFdx(wp),dy=dFdy(wp);
  vec2 tx=dFdx(uv),ty=dFdy(uv);
  vec3 a=cross(dy,n),b=cross(n,dx);
  vec3 u=a*tx.x+b*ty.x,w=a*tx.y+b*ty.y;
  float k=inversesqrt(max(1.e-18,max(dot(u,u),dot(w,w))));
  return normalize(n+k*(d.x*u+d.y*w));
}
vec3 bumped(vec3 n,vec2 d){return perturbed(n,d,tex);}
// GGX distribution with correlated Smith visibility and Schlick Fresnel.
vec3 brdf(vec3 base,vec3 f0,float r,vec3 n,vec3 V,vec3 L,vec3 energy) {
  vec3 h=normalize(L+V);
  float nl=max(0.,dot(n,L)), nv=max(.001,dot(n,V));
  float nh=max(0.,dot(n,h)), vh=max(0.,dot(V,h));
  float a=r*r, a2=a*a, f=nh*nh*(a2-1.)+1.;
  float D=a2/max(.000001,PI*f*f);
  float vis=.5/max(.0001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
  vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
  return ((1.-F)*base/PI+D*F*vis)*energy*nl;
}
`,Oo=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute float cover;
#ifdef CABIN
  attribute vec4 aperture;
  varying vec4 day;
#endif
#if defined(FOIL) || defined(CELLS) || defined(SWITCHGEAR) || defined(SHIELDS) || defined(FABRIC)
  attribute float coating;
  varying float laminated;
#endif
#ifndef HERO
  attribute vec3 electric;
#endif
attribute vec4 seams;
varying vec3 wp, N, paint, local;
varying vec2 tex;
varying float openSky;
#ifndef HERO
  varying vec3 fixtureLight;
#endif
varying vec4 boundary;
void main() {
  #ifdef CABIN
    day=aperture;
  #endif
  openSky=1.-cover; boundary=seams;
  #if defined(FOIL) || defined(CELLS) || defined(SWITCHGEAR) || defined(SHIELDS) || defined(FABRIC)
    laminated=coating;
  #endif
  #ifndef HERO
    fixtureLight=electric*electric*4.;
  #endif
  local=position;
  vec4 p=vec4(position,1.);
  N=normal;
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;
    N=mat3(instanceMatrix)*N;
  #endif
  wp=(modelMatrix*p).xyz;
  N=mat3(modelMatrix)*N;
  tex=uv; paint=color;
  gl_Position=projectionMatrix*modelViewMatrix*p;
  #include <logdepthbuf_vertex>
}
`,Bo=`
#include <common>
#include <logdepthbuf_pars_fragment>
precision highp sampler2DShadow;
varying vec3 wp, N, paint, local;
varying vec2 tex;
varying float openSky;
#ifndef HERO
  varying vec3 fixtureLight;
#endif
varying vec4 boundary;
uniform vec3 sun,planet,dockLamp,power,passage,origin,solarTint;
uniform float yardSunlight;
#ifdef HERO
  uniform vec4 flashLight, ionLight;
  uniform float occlusion;
#endif
#ifdef CABIN
  varying vec4 day;
  uniform mat3 shipAxes;
  ${jo}
#endif
#if defined(FOIL) || defined(CELLS) || defined(SWITCHGEAR) || defined(SHIELDS) || defined(FABRIC)
  varying float laminated;
#endif
#ifdef SWITCHGEAR
  uniform sampler2D legend;
  uniform mat4 modelMatrix;
  uniform vec3 emitters[3];
  uniform mat4 shade[3];
  uniform sampler2DShadow rackDepth;
  vec3 taskLight(int index,vec3 n,vec3 V,vec3 base,vec3 f0,float r,vec3 pos,vec3 energy);
#endif
#ifdef ACRYLIC
  uniform sampler2D pitting;
  #ifdef REFRACT
    uniform sampler2D background,backDepth,weatherLayer;
    uniform vec2 pixel,clipAB,frustum;
    uniform float logRange;
    float backZ(vec2 uv){
      float raw=texture2D(backDepth,uv).r;
      #ifdef USE_REVERSED_DEPTH_BUFFER
        return clipAB.x/(raw+clipAB.y);
      #else
        return exp2(raw*logRange)-1.;
      #endif
    }
    vec3 behind(vec2 uv,float z){
      vec3 color=texture2D(background,uv).rgb;
      if(z>90.){
        vec4 sky=texture2D(weatherLayer,uv);
        color=color*(1.-sky.a)+sky.rgb;
      }
      return color;
    }
  #endif
#endif
#ifdef VISOR
  uniform mat4 cabinFrame;
  uniform samplerCube surround;
  uniform sampler2D scuffs;
#endif
uniform float rough,metal,pattern,visibility;
uniform sampler2D plate,noise,patina,alloy;
#ifdef SHIELDS
  uniform samplerCube labEnvironment;
  uniform sampler2D pressed;
  uniform float reflected;
#endif
#ifdef HERO
  uniform samplerCube probe;
  uniform sampler2D skyBeam,skyDiffuse;
  vec3 skylight(vec3 n){
    vec2 p=n.xy/max(.001,dot(abs(n),vec3(1.)));
    if(n.z<0.) p=(1.-abs(p.yx))*(step(vec2(0.),p)*2.-1.);
    return texture2D(skyDiffuse,p*(8./18.)+.5).rgb;
  }
  uniform float airborne;
  uniform sampler2DShadow lampMap;
  uniform mat4 lampProj;
#endif
uniform sampler2DShadow distant,localMap,platform;
uniform mat4 platformProj;
#ifndef HERO
  uniform sampler2DShadow workbench;
  uniform mat4 benchProj;
#endif
uniform mat4 yardProj,heroProj;
#ifdef EMBLEM
  uniform sampler2D insignia;
#endif

${to}
#ifdef SWITCHGEAR
  vec3 taskLight(int index,vec3 n,vec3 V,vec3 base,vec3 f0,float r,vec3 pos,vec3 energy){
    vec3 arm=emitters[index]-pos;
    float d2=dot(arm,arm);
    // Locate the point of a tubular light closest to the reflection
    // ray. Keep diffuse incidence at its centre and widen the specular
    // lobe in proportion to the apparent length of the lamp.
    vec3 axis=mat3(modelMatrix)*normalize(arm);
    vec3 direction=index==1?vec3(0.,0.,1.):vec3(1.,0.,0.);
    vec3 R=reflect(-V,n)*mat3(modelMatrix);
    float along=dot(R,direction);
    float extent=index==0?.123:index==1?.218:.13;
    float offset=(along*dot(arm,R)-dot(arm,direction))/max(.01,1.-along*along);
    vec3 nearest=arm+direction*clamp(offset,-extent,extent);
    vec3 spec=mat3(modelMatrix)*normalize(nearest);
    float mu=clamp(dot(axis,n),0.,1.);
    vec3 displacement=(n*mat3(modelMatrix))*.00031;
    vec4 clip=shade[index]*vec4(pos+displacement,1.);
    vec3 uv=clip.xyz/clip.w;
    if(clip.w<0.||any(greaterThan(abs(uv.xy),vec2(.992))))return vec3(0.);
    vec2 st=uv.xy*.5+.5;
    st.x=(float(index)+st.x)/3.;
    // A depth step at grazing incidence often exceeds the nominal
    // bias. Account for the slope across the finite shadow footprint.
    float bias=clamp(.000074+.000164*sqrt(1.-mu*mu)/(max(.06,mu)*clip.w),.00027,.0024);
    #ifdef USE_REVERSED_DEPTH_BUFFER
      float z=uv.z+bias;
    #else
      float z=uv.z*.5+.5-bias;
    #endif
    vec2 radius=vec2(.000268,.000803);
    float sampleSum=texture(rackDepth,vec3(st,z))*2.;
    sampleSum+=texture(rackDepth,vec3(st+radius,z));
    sampleSum+=texture(rackDepth,vec3(st-radius,z));
    radius.y=-radius.y;
    sampleSum+=texture(rackDepth,vec3(st+radius,z));
    sampleSum+=texture(rackDepth,vec3(st-radius,z));
    float cone=1.-smoothstep(.78,.988,max(abs(uv.x),abs(uv.y)));
    // The aft light has a narrow reflector aimed almost at the deck.
    // Forward of the power panel its contribution dies away smoothly.
    if(index==1)cone*=smoothstep(.12,.753,dot(normalize(arm),normalize(vec3(-.308,.883,0.))));
    if(index==2)cone*=smoothstep(.534,.915,dot(normalize(arm),vec3(0.,.982,.189)));
    float spread=clamp(.0091*inversesqrt(d2+.002),.013,.112);
    vec3 flux=energy*(cone*sampleSum/6.)/(.004+d2);
    float weight=.5/(1.+extent*inversesqrt(d2+.004));
    return brdf(base,f0,sqrt(r*r+spread),n,V,axis,flux*(1.-weight))
      +brdf(base,f0,sqrt(r*r+spread),n,V,spec,flux*weight);
  }
#endif
void main(){
  #include <logdepthbuf_fragment>
  vec3 V=cameraPosition-wp;
  float dist=length(V);
  V/=dist;
  vec3 n=normalize(N);
  #if defined(ACRYLIC) || defined(VISOR)
    // Two air to acrylic interfaces, with a few local rubs in the
    // outer hard coat. Reflect the live yard and terrain down to the
    // footprint of this pixel. Keep the sun smaller than the sky probe.
    vec4 wear=texture2D(noise,tex*3.41);
    vec2 form=texture2D(noise,tex*.196).xy-.5;
    n=bumped(n,(wear.rg-.5)*.0031+form*.0091);
    vec3 ray=reflect(-V,n);
    float cosine=clamp(dot(V,n),0.,1.);
    float spread=length(fwidth(ray));
    float lod=clamp(log2(max(1.,spread*69.)),.13,5.48);
    vec3 sky=min(vec3(4.25),textureLod(probe,ray,lod).rgb);
    float visibilityYard=pcf(distant,yardProj*vec4(wp+origin,1.),1./float(textureSize(distant,0).x),.000055);
    float light=passage.y*mix(visibilityYard,1.,passage.x);
    light*=pcf(localMap,heroProj*vec4(wp+n*.015,1.),1./1024.,.0002);
    vec3 beam=vec3(13.15,12.49,11.49)*solarTint*light;
    if(airborne>.001)beam*=mix(vec3(1.),texture2D(skyBeam,vec2(.5)).rgb,airborne);
    float angle=length(sun-ray);
    float width=.0014+.078*spread*spread;
    vec3 peak=beam*(.0063/width)*exp(-angle*angle/width);
    float f=.039+.961*pow(1.-cosine,5.);
    #ifdef VISOR
      // The open areas in the cabin probe see the exterior through the
      // windshield. Opaque portions replace that light with the actual
      // instruments, seat, pressure garment and canopy supports.
      // Project each surface point onto the enclosing cockpit before
      // sampling its reflection. A nearby dashboard shifts farther than
      // the glazing when the pilot looks across the bow.
      vec3 x=(wp-cabinFrame[3].xyz)*mat3(cabinFrame)-vec3(0.,1.473,-3.291);
      vec3 r=ray*mat3(cabinFrame);
      vec3 hit=(sign(r)*vec3(.86,.69,.92)-x+vec3(0.,-.041,.021))/(r+vec3(.00001));
      vec3 parallax=x+r*max(.16,min(hit.x,min(hit.y,hit.z)));
      vec4 seat=textureLod(surround,parallax,max(0.,lod-.45));
      vec3 coat=mix(vec3(.527,.402,.298),vec3(.806,.793,.764),f);
      float score=texture2D(scuffs,tex*vec2(1.1,1.77)).r;
      // Finite angular disc with a tight central image. Diffraction
      // spikes share the sensor axes of the main camera, while the rub
      // pattern stays fixed on the shield.
      vec2 delta=(mat3(viewMatrix)*(ray-sun)).xy;
      float iris=atan(delta.y,delta.x+.00001)+.117;
      float wing=pow(abs(cos(iris*7.)),51.)*exp(-angle*10.);
      float growth=.00017+.145*spread*spread;
      float halo=.026/(1.+210.*angle*angle)+.163*wing;
      float abrasion=(.019+1.89*score)*exp(-7.14*angle);
      vec3 solarGlow=beam*(.016/growth*exp(-angle*angle/growth)+halo+abrasion);
      vec3 reflection=(1.-seat.a)*(.795*sky+solarGlow)+min(vec3(4.91),seat.rgb);
      vec3 clearcoat=.045*min(textureLod(probe,ray,lod+2.8).rgb,vec3(1.1));
      vec3 scattered=clearcoat*(1.-seat.a)+vec3(.042*score);
      gl_FragColor=vec4((reflection*coat+scattered)*(1.-.23*score)+paint*(.116+.105*light),1.);
    #else
      // The inner surface returns a displaced, slightly softer second
      // image. Use the actual Fresnel coefficients for both polarisations.
      float eta=1./1.492;
      float cosT=sqrt(1.-eta*eta*(1.-cosine*cosine));
      float rs=(eta*cosine-cosT)/(eta*cosine+cosT);
      float rp=(eta*cosT-cosine)/(eta*cosT+cosine);
      float dielectric=.5*(rs*rs+rp*rp);
      float dirt=texture2D(pitting,tex*vec2(1.15,1.72)).r;
      float speck=smoothstep(.762,.929,wear.a)*wear.b;
      float fleck=dirt*.81+speck*.37;
      float phase=cosT*21.+form.y*.35+.2*wear.z;
      vec3 film=.5+.5*cos(vec3(phase,phase*1.18,phase*1.347));
      vec3 first=vec3(dielectric)+(1.-dielectric)*(.067+.066*film);
      vec3 absorption=exp(-(vec3(.106,.174,.382)+.22*fleck)/cosT);
      vec3 multiple=1./(1.-first*dielectric*absorption*absorption);
      vec3 pass=(1.-first)*(1.-dielectric)*absorption*multiple;
      vec3 second=(1.-first)*(1.-first)*absorption*absorption*dielectric*multiple;
      vec3 offset=(V-n*cosine)*(.034/cosT);
      vec3 inner=normalize(ray+offset);
      vec3 ghost=min(vec3(3.31),textureLod(probe,inner,lod+1.16).rgb);
      float separation=length(sun-inner);
      ghost+=beam*(.0047/width)*exp(-separation*separation/(width*1.32));
      float incident=max(0.,dot(n,sun));
      vec3 haze=vec3(.0022,.003,.0037)+beam*(.00031+.008*fleck)*incident;
      haze+=beam*(.009+.47*dirt)*exp(-angle*angle*9.3);
      vec3 reflection=(first*(sky+peak)+second*ghost)*(1.-.381*fleck)+haze;
      #ifdef REFRACT
        vec2 uv=gl_FragCoord.xy*pixel;
        float surface=-(viewMatrix*vec4(wp,1.)).z;
        float depth=backZ(uv);
        if(depth<surface-.0008) discard;
        // Offset at the exit of an 18 mm laminate. Reject any sample
        // that would pull a foreground fastener through the aperture.
        vec3 slip=normalize(refract(-V,n,eta))/cosT+V/max(.13,cosine);
        slip-=dot(slip,V)*V;
        vec2 shift=(mat3(viewMatrix)*slip).xy*.009/(surface*frustum);
        vec2 sampleAt=uv+shift;
        float z=backZ(sampleAt);
        if(z<surface+.023){sampleAt=uv;z=depth;}
        vec3 through=behind(sampleAt,z);
        // A ray through the far window meets both panes, unlike a ray
        // that terminates at the seat or on the instrument panel.
        float clear=smoothstep(1.86,3.03,z-surface);
        through*=mix(vec3(1.),vec3(.791,.737,.564),clear);
        gl_FragColor=vec4(through*pass+reflection,1.-clear*smoothstep(.127,.724,dielectric+.26*fleck));
      #else
        gl_FragColor=visibility*vec4(reflection,1.-dot(pass,vec3(.25,.6,.15)));
      #endif
    #endif
  #else
  vec3 albedo=paint;
  float r=rough, m=metal;
  #ifdef EMBLEM
    vec4 ink=texture2D(insignia,tex);
    if(ink.a<.5)discard;
    albedo*=ink.rgb;
  #else
    vec4 p=texture2D(plate,tex);
    vec4 grit=texture2D(noise,tex*vec2(1.5,.48));
    vec4 fine=texture2D(noise,tex*3.7);
    float soot=clamp((.564-grit.x)*1.69+(.54-fine.y)*.58,0.,.63);
    float damage=smoothstep(.406,.74,p.w+fine.a*.32+grit.z*.22);
    albedo=mix(albedo,vec3(.29,.27,.24),damage*.88*pattern);
    albedo*=mix(1.,(.021+1.186*p.b)*(1.-soot)*(.75+.36*fine.w),pattern);
    m=mix(m,.85,damage*pattern);
    r=clamp(r+pattern*(grit.y*.26-.154+p.a*.08+soot*.22),.1,.94);
    n=bumped(n,(p.xy-.502)*1.57*pattern);
    #if !defined(CELLS) && !defined(FOIL) && !defined(SHIELDS)
      vec2 weatherUV=tex*vec2(2.63,2.117)+vec2(.786,.118);
      float wear=texture2D(patina,weatherUV).r;
      vec2 toolMarks=texture2D(alloy,weatherUV).rg-.5;
      float abrasion=smoothstep(.61,.924,wear);
      r=clamp(r+(wear-.56)*.415,.158,.924);
      n=bumped(n,toolMarks*.67);
      albedo*=clamp(.72+wear*.476,.51,1.35);
      #ifdef CABIN
        albedo+=vec3(.034,.03,.024)*abrasion;
      #endif
    #endif
    #ifdef SHIELDS
      // Stiff formed aluminium, with a shallow bow between the fixings.
      // Width of the reflected limb follows the measured pixel footprint.
      float ceramic=step(.8,laminated);
      float rolled=step(.53,laminated)*(1.-ceramic);
      float satin=1.-abs(2.*laminated-1.);
      vec4 tool=texture2D(pressed,tex);
      vec2 channel=tex*vec2(4.,2.);
      vec2 ripple=vec2(sin(channel.x*6.283),sin(channel.y*6.283));
      vec2 slope=1.83*(tool.rg-.502)+.021*ripple+.027*(grit.rg-.5);
      vec4 oxide=texture2D(noise,tex*vec2(.38,1.72));
      n=bumped(normalize(N),mix(slope,.007*(grit.xy-.5),ceramic));
      albedo=paint*mix((.106+1.01*tool.b)*(.877+.221*oxide.g),.982+.03*grit.b,ceramic);
      r=mix(.072+.252*tool.a+.068*oxide.b+.107*satin,.608,ceramic);
      m=mix(.988-.178*satin,.014,ceramic);
      // The spun shell has a narrower clear reflection over a dull
      // backing. Preserve the panel-to-panel variation in finish.
      r*=1.-rolled*(.222-.149*(oxide.r-.5));
    #elif defined(FOIL)
      // Two scales of folds in loosely fitted, aluminized thermal blankets.
      vec2 uv=tex+grit.rg*.023;
      vec3 wrinkle=texture2D(noise,uv*vec2(3.2,1.97)).xyz-.5;
      // Integrate stitched seams across the footprint. A distant blanket
      // should turn into a slightly darker surface, not a flashing stripe.
      vec2 stitched=uv*vec2(2.,6.);
      vec2 footprint=max(fwidth(stitched),vec2(.001));
      vec2 halfW=vec2(.014,.012);
      vec2 low=stitched+.5+halfW-.5*footprint,high=low+footprint;
      vec2 seamCoverage=clamp(((floor(high)-floor(low))*(2.*halfW)+min(fract(high),2.*halfW)-min(fract(low),2.*halfW))/footprint,0.,1.);
      albedo=paint*(.798+wrinkle.z*.39+.18*fine.g)*(1.-.54*seamCoverage.x);
      float fold=texture2D(patina,uv*vec2(1.57,1.03)).r;
      albedo*=clamp(.81+(fold-.44)*.96,.33,1.27);
      n=perturbed(n,(texture2D(alloy,uv*vec2(1.57,1.03)).rg-.5)*1.2,uv);
      n=bumped(n,.455*wrinkle.xy+.146*(fine.zw-.5)+.16*(grit.rg-.5));
      // Large specular lobes are broken by wrinkles and occasional
      // seams of exposed tape. Insulating fabric stays mostly diffuse.
      float fastening=seamCoverage.y;
      // Overlapping ripples converge towards the seam under tension.
      vec2 cloth=stitched+wrinkle.rg*.118;
      float tuck=texture2D(noise,cloth*vec2(3.71,.524)).r-.514;
      float pleat=texture2D(noise,cloth*vec2(.96,1.12)).g-.462;
      float pinch=1.-smoothstep(.0,.43,abs(fract(stitched.y)-.5));
      pinch=mix(pinch,.411,smoothstep(.08,.89,footprint.y));
      n=bumped(n,vec2(tuck*(.48+.87*pinch),pleat*.57));
      albedo*=clamp(.991+tuck*.46+pleat*.27,.65,1.36);
      n=bumped(n,vec2(.18*fastening,.07*wrinkle.z));
      m=clamp(.134+wrinkle.x*.14+fastening*.27,.047,.48);
      r=clamp(.39+wrinkle.x*.5+.07*fine.x,.149,.637);
      // Stiff rolled cladding has only shallow creases along its
      // circumference. Preserve the reflection of the planetary limb.
      n=normalize(mix(n,normalize(N),.873*laminated));
      albedo=mix(albedo,paint*(.80+.193*wrinkle.r+.17*grit.b),laminated);
      r=mix(r,.26+.105*grit.r,laminated);
      m=mix(m,.817,laminated);
    #elif defined(CELLS)
      vec2 lattice=tex*vec2(14.,6.3);
      // Integrate the periodic conductor coverage over the pixel footprint.
      // A point sample of the bus grid shimmers badly under rotation.
      vec2 aa=max(fwidth(lattice),vec2(.001));
      vec2 lo=lattice+.031-.5*aa,hi=lo+aa;
      vec2 span=(floor(hi)-floor(lo))*.062+min(fract(hi),vec2(.062))-min(fract(lo),vec2(.062));
      vec2 line=mix(clamp(span/aa,.0,1.),vec2(.062),smoothstep(.37,1.25,aa));
      float panel=1.-(1.-line.x)*(1.-line.y);
      float bus=1.-smoothstep(.014,.023+fwidth(tex.x),abs(fract(tex.x*.948)-.5));
      vec2 corner=abs(fract(lattice)-.5);
      float tab=(1.-smoothstep(.074,.152,length(corner)))*(1.-smoothstep(.05,.37,aa.x));
      albedo=mix(paint*vec3(.79,1.09,1.52)*(.59+.41*grit.z),vec3(.638,.505,.387),panel);
      albedo+=bus*vec3(.174,.106,.053)+vec3(.27,.203,.129)*tab;
      r=.141+.172*panel+.156*grit.w;
      m=.63-.31*panel;
      albedo=mix(albedo,paint*(.68+.21*grit.g)+vec3(.091,.037,.009)*panel,laminated);
      m=mix(m,.86,laminated);
    #elif defined(HELMET)
      // Moulded dark silicone, brushed hardware and painted composite
      // keep separate specular widths on a common moving mesh.
      float composite=smoothstep(.281,.48,paint.g);
      float polymer=1.-smoothstep(.053,.183,paint.g);
      float burnish=texture2D(patina,tex*1.163).r;
      vec2 abrasionAxis=texture2D(alloy,tex*.403).rg-.5;
      r=mix(.318,.584,polymer)+.166*(burnish-.5);
      m=.582*(1.-composite)*(1.-polymer)+.026;
      // A rubbed-through topcoat reveals darker primer. Use the same
      // surface coordinates on both sides of a colour boundary.
      vec3 hard=texture2D(noise,tex*vec2(4.23,1.91)).rgb;
      float rub=smoothstep(.562,.723,.68*burnish+.32*hard.r);
      float patinaWeight=.72+.52*burnish+.127*(grit.x-.5);
      albedo=paint*patinaWeight*mix(1.,.566+.32*openSky,composite);
      albedo*=1.-rub*(.18+.37*composite);
      r=clamp(r+.065*composite+.186*(hard.g-.5)-.072*rub,.18,.77);
      n=perturbed(normalize(N),.562*abrasionAxis+.112*(grit.zw-.5)+.062*(hard.xy-.5),tex);
    #elif defined(FABRIC)
      vec2 thread=tex*vec2(216.,313.);
      vec2 limit=clamp(1.-fwidth(thread)*1.36,0.,1.);
      vec2 weave=sin(thread*6.283)*limit;
      float soiling=texture2D(patina,tex*.82).r;
      float nap=texture2D(noise,tex*.394).a;
      n=perturbed(n,(.053*weave+.162*(fine.gr-.5)+.19*(grit.ba-.5)),tex);
      albedo=paint*(.48+.65*soiling+.24*nap+.063*(weave.x+weave.y));
      // Polished leather facing over brushed suede. The crease scale
      // belongs to the pattern piece, so it rolls with the moving hand.
      vec2 grain=texture2D(noise,tex*vec2(3.91,4.76)).rg-.5;
      n=perturbed(n,laminated*(.184*grain+.32*(grit.ba-.5)),tex);
      albedo*=1.+laminated*(.87*(soiling-.48)+.33*grain.y);
      r=mix(.73+.19*grit.r,.284+.136*grit.r+.068*grain.x,laminated);
      m=.012;
    #elif defined(SWITCHGEAR)
      vec3 plateInk=texture2D(legend,tex).rgb;
      vec2 grains=texture2D(noise,local.xz*38.).rg-.5;
      float bright=smoothstep(.09,.38,paint.r);
      float plastic=step(.02,abs(paint.r-paint.b));
      albedo=mix(paint,plateInk/(1.+2.21*plateInk*plateInk),laminated);
      m=mix((.39+.24*bright)*(1.-plastic),.071,laminated);
      r=mix(.238+.137*grit.r,.314,laminated)+.11*grains.x;
      albedo*=.99+.138*grains.y+.097*(fine.z-.5);
      // Powder coat, exposed metal edges and the brass retaining rings
      // respond to the same illumination but have distinct roughnesses.
      n=bumped(normalize(N),.059*grains+.014*(fine.xy-.5));
    #elif defined(CABIN)
      // The pale pushbuttons are diffuse ceramic, mounted in black boots.
      // Their finish is distinct from the nickel hardware on the same mesh.
      float keycap=smoothstep(.392,.581,paint.g)*step(.23,metal)*(1.-smoothstep(-3.75,-3.53,local.z));
      m=mix(m,.016,keycap);
      r=mix(r,.572,keycap);
      albedo=mix(albedo,paint*(.86+.17*grit.b),keycap);
      // Satin black anodized fittings and stippled rubberized coaming.
      vec4 dust=texture2D(noise,tex*12.);
      float chip=pow(clamp(p.a*1.3,0.,1.),2.)*smoothstep(.31,.82,fine.z)*.32;
      albedo=mix(albedo,vec3(.513,.492,.427),chip);
      albedo*=.91+.24*dust.a+.22*(grit.z-.5);
      albedo=mix(albedo,vec3(.26,.236,.21),smoothstep(.76,.94,.71*dust.a+.29*grit.y)*.45);
      n=bumped(n,.024*(dust.rg-.5));
    #elif defined(HERO)
      // Asymmetric scorching follows the leading-edge paint. The silver rim
      // has a different roughness from the oxide and carbon at the center.
      vec2 pos=local.xz+vec2(.077,.156)*(fine.zx-.5);
      float scar=length((pos-vec2(-5.71,.08))*vec2(1.34,.86));
      scar=min(scar,length((pos-vec2(6.48,1.22))*vec2(2.54,1.36)));
      scar=min(scar,length((pos-vec2(4.56,2.42))*vec2(2.91,1.62)));
      scar=min(scar,length((pos-vec2(-7.18,2.77))*vec2(2.76,1.38)));
      scar+=.15*(fine.a-.5)+.25*(grit.y-.5);
      float burn=(1.-smoothstep(.09,.77,scar))*pattern;
      float chip=(1.-smoothstep(.0,.074,abs(scar-.12)))*pattern;
      albedo=mix(albedo,vec3(.027,.02,.016),burn);
      albedo=mix(albedo,vec3(.41,.37,.32),chip*.87);
      r=mix(mix(r,.79,burn),.32,chip);
      m=mix(mix(m,.22,burn),.78,chip);
    #endif
  #endif
  #if !defined(EMBLEM) && !defined(SWITCHGEAR)
    // Fade the rolled edge below pixel size. A broken metal highlight on
    // an abraded lip is more legible than a full-width painted outline.
    vec2 distEdge=boundary.zw-abs(boundary.xy);
    vec2 dx=fwidth(boundary.xy);
    vec2 bevel=(1.-smoothstep(vec2(0.),vec2(1.4),distEdge))/(1.+dx*.59);
    bevel*=step(vec2(.01),boundary.zw);
    vec2 roll=bevel*sign(boundary.xy);
    n=perturbed(n,.863*roll,boundary.xy);
    float chipped=max(bevel.x,bevel.y)*smoothstep(.31,.79,grit.z*.51+fine.w*.49);
    albedo=mix(albedo,vec3(.57,.555,.493),chipped*.72);
    m=mix(m,.82,chipped);
    r=mix(r,.281,chipped);
  #endif
  // Integrate the variation in slope within a pixel. Add the projected
  // normal variance to the squared GGX width. This widens a highlight
  // where it is undersampled while preserving its integrated energy.
  vec3 nx=dFdx(normalize(N)),ny=dFdy(normalize(N));
  float spread=min(.126,.158*(dot(nx,nx)+dot(ny,ny)));
  r=sqrt(sqrt(min(1.,r*r*r*r+spread)));
  vec3 yardPoint=wp+origin;
  float lit=pcf(distant,yardProj*vec4(yardPoint+normalize(N)*1.22,1.),1./float(textureSize(distant,0).x),.000055);
  #ifndef HERO
    vec4 localLight=platformProj*vec4(yardPoint+normalize(N)*.061,1.);
    if(all(lessThan(abs(localLight.xyz),vec3(.99))))lit=pcf(platform,localLight,1./2048.,.000067);
    // The arm and laboratory seals need centimetre-scale contact shadows.
    // Blend to the coarser bank field over the last metre of coverage.
    vec4 fineLight=benchProj*vec4(yardPoint+normalize(N)*.012,1.);
    float edge=max(abs(fineLight.x),abs(fineLight.y));
    if(edge<1.&&abs(fineLight.z)<.99)lit=mix(pcf(workbench,fineLight,1./1792.,.000031),lit,smoothstep(.89,1.,edge));
  #endif
  #ifdef HERO
    lit=occlusion*passage.y*mix(lit,1.,passage.x);
    #ifdef CABIN
      lit*=pcf(localMap,heroProj*vec4(wp+normalize(N)*.00167,1.),1./1024.,.000041);
    #else
      lit*=pcf(localMap,heroProj*vec4(wp+normalize(N)*.016,1.),1./1024.,.00021);
    #endif
  #endif
  #ifndef HERO
    lit*=yardSunlight;
  #endif
  vec3 f0=mix(vec3(.04),albedo,m),base=albedo*(1.-m);
  vec3 direct=brdf(base,f0,r,n,V,sun,vec3(13.15,12.49,11.49)*solarTint)*lit;
  #ifdef HERO
    vec4 windowLight=airborne>.001?texture2D(skyBeam,vec2(.5)):vec4(1.);
    direct*=mix(vec3(1.),windowLight.rgb,airborne);
  #endif
  vec3 R=reflect(-V,n);
  float refl=dot(R,planet), bounce=dot(n,planet);
  // The giant fills a finite disc. Weight a clipped diffuse lobe by its
  // projected solid angle and broaden the reflected limb with roughness.
  float width=.018+.63*r*r;
  float hemi=max(0.,(bounce+.76)/1.76);
  vec3 space=vec3(.009,.012,.017);
  vec3 ocean=mix(vec3(.085,.169,.27),vec3(.728,.749,.773),smoothstep(.47,.87,refl));
  vec3 sky=mix(space,ocean,smoothstep(.565-width,.565+width,refl));
  vec3 irradiance=vec3(.047,.056,.073)+vec3(.71,.806,.897)*hemi*hemi;
  #ifdef HERO
    // Integrate earthshine and bounce off the lit dock from local captures.
    vec3 bounced=textureLod(probe,R,clamp(r*10.-1.4,0.,7.)).rgb;
    vec3 surroundLight=skylight(n);
    sky=mix(sky,min(bounced,vec3(4.2)),.94);
    #ifdef CABIN
      // Cosine visibility already includes the frames, the seat and the
      // overhead shelf. Sample the lobe through the actual opening. The
      // small return from the tub is driven by light entering from above.
      vec3 upward=shipAxes[1];
      vec3 incoming=shipAxes*(day.xyz*2.-1.);
      vec3 pane=vec3(.802,.871,.834);
      vec3 outside=skylight(incoming+upward*.012);
      vec3 lining=skylight(upward)*.163+vec3(.031,.034,.037);
      irradiance=pane*(outside*(1.83*day.a)+lining);
      direct*=pane;
      // Reflections from below the sill see the dark enclosure.
      float horizon=smoothstep(-.04,.42,dot(R,upward));
      sky=mix(.35*lining,sky*pane,horizon*smoothstep(.015,.33,day.a));
    #else
      irradiance=surroundLight+mix(irradiance*.38,vec3(.012),airborne);
    #endif
  #endif
  float fres=pow(1.-clamp(dot(n,V),0.,1.),5.);
  vec3 envF=f0+(max(vec3(1.-r),f0)-f0)*fres;
  float access=.18+.82*openSky;
  #ifdef CABIN
    // The diffuse aperture was occluded offline. Do not apply AO twice.
    access=.55+.45*openSky;
  #endif
  vec3 indirect=base*irradiance*access+envF*mix(sky,irradiance,r*r)*access*access;
  #ifndef HERO
    // Reflected planet light wraps around the unlit side of the yard.
    indirect+=albedo*access*vec3(.097,.116,.139)*(.51+.49*bounce);
    // Warm light from sun-facing panels, strongest in semi-enclosed
    // service bays. The centre of a deep recess sees very little of it.
    float nearby=4.*openSky*(1.-openSky);
    // The sun-facing return from adjacent hulls is much warmer than
    // the blue planetary fill. Exposed cladding can see both.
    float abeam=1.-abs(dot(sun,n));
    indirect+=albedo*vec3(.064,.074,.093)*access*(.31+.69*abeam);
    indirect+=(base+.34*f0)*vec3(.169,.148,.123)*nearby*access
      *(.664-.336*dot(n,sun));
  #endif
  #ifdef SHIELDS
    // Capture actual out-of-frame illumination, including the terminator,
    // cloud decks and neighbouring trusses. Do not feed the generic yard
    // fill into a polished conductor reflecting black sky.
    float lod=clamp(log2(1.+117.*r*r),0.,7.);
    vec3 env=textureLod(labEnvironment,R,lod).rgb;
    vec3 broad=textureLod(labEnvironment,n,6.75).rgb;
    env=mix(sky,min(env,vec3(3.)),reflected);
    broad=mix(irradiance,min(broad,vec3(1.2)),reflected);
    float cavity=access*access;
    vec3 daylight=vec3(.009,.012,.02)+.62*broad;
    vec3 metalReturn=envF*env*cavity+base*daylight*access;
    vec3 enamel=albedo*access*(.73*irradiance+.4*broad+vec3(.062,.065,.069));
    // A wider secondary lobe from the abraded, brushed surface.
    vec3 scuff=brdf(base,f0,.694,n,V,sun,vec3(13.15,12.49,11.49)*solarTint)*lit;
    direct=mix(direct,scuff,.274*satin-.178*rolled);
    metalReturn+=satin*(.136*envF*broad+.027*albedo)*access;
    indirect=mix(metalReturn,enamel,ceramic);
  #endif
  #if defined(FOIL) || defined(CELLS)
    // Open panels see a narrow bright strip of blue atmosphere.
    // Earthward surfaces receive integrated light even in cast shadow.
    float earthward=smoothstep(-.51,.992,bounce);
    float terminator=exp(-abs(refl-.593)*8.6);
    vec3 ice=vec3(.361,.636,1.122);
    indirect+=access*access*(albedo*ice*(.134+.407*earthward)+envF*ice*terminator*.42);
    indirect*=.53+.47*openSky;
    #ifdef FOIL
      // Diffuse sky return from the white woven facing between seams.
      indirect+=access*albedo*vec3(.138,.169,.201)*(.64+.36*earthward);
    #endif
    // The opaque metal backing receives directional reflection above.
    // Only the cloth transmits the diffuse blue return through the folds.
    indirect*=1.-laminated*.789;
  #endif
  #ifndef HERO
    // Planet bounce falls away as the yard enters eclipse. Keep local
    // electric light independent of both direct and reflected sunlight.
    indirect*=mix(.046,1.,smoothstep(-.81,-.41,dot(sun,-planet)));
    // Area and line-of-sight tests are integrated offline. Decode the
    // square-root encoded irradiance before interpolation across the face.
    indirect+=fixtureLight*(base+.32*f0)/PI;
  #endif
  // Photometric work lights on the upper truss. The main beam is
  // aimed at the launch point, the nearby spill lights the docked hull.
  vec3 fromLamp=dockLamp-wp;
  float radius2=dot(fromLamp,fromLamp);
  vec3 L=normalize(fromLamp);
  float sector=smoothstep(.31,.847,dot(L,normalize(dockLamp)));
  float dim=passage.x>.5?0.:(1.-smoothstep(480000.,1210000.,radius2))*(.102+.898*sector)/(1.+radius2/146000.);
  #ifdef HERO
    if(dim>.01) dim*=pcf(lampMap,lampProj*vec4(wp+normalize(N)*.031,1.),1./512.,.0004);
  #endif
  direct+=brdf(base,f0,max(.327,r),n,V,L,vec3(4.18,5.32,6.27))*dim*access;
  #if defined(HERO) && !defined(CABIN)
    vec3 rim=normalize(vec3(-.61,.721,.31));
    // A wide lobe from the illuminated truss, falling off as the craft departs.
    vec3 reflected=vec3(1.056,1.335,1.614)*(.114+.886*exp(-radius2*.0000024));
    indirect+=brdf(base,f0,max(.51,r),n,V,rim,reflected)*access*(1.-passage.x);
  #endif
  vec3 result=direct+indirect;
  #ifdef CELLS
    float through=max(0.,dot(-n,sun));
    vec3 transmission=vec3(.53,.128,.016)*(.013+.43*panel+.007*grit.y+.193*tab);
    vec3 polyimide=vec3(2.16,.59,.032)*(.008+2.03*panel+.037*grit.y+.319*tab);
    result+=yardSunlight*through*mix(transmission,polyimide,laminated);
  #endif
  #ifdef HERO
    if(flashLight.w>0.){
      vec3 l=flashLight.xyz-wp;
      result+=access*brdf(base,f0,max(r,.42),n,V,normalize(l),vec3(8.,2.15,.34)*flashLight.w/(25.+dot(l,l)));
    }
    if(ionLight.w>0.){
      vec3 l=ionLight.xyz-wp;
      result+=access*brdf(base,f0,max(r,.44),n,V,normalize(l),vec3(1.,4.2,7.)*ionLight.w/(4.+dot(l,l)));
    }
    float face=max(0.,dot(n,V));
    float rimHeat=pow(1.-face,2.2);
    float shine=passage.z*passage.z;
    #ifdef CABIN
      result+=vec3(1.26,.263,.047)*shine*(albedo+.023)*(.081+.495*rimHeat)*(.31+.69*access);
    #else
      float stagnation=1.-smoothstep(-7.,4.,local.z);
      result+=shine*vec3(2.13,.312,.04)*(.068+rimHeat+.83*stagnation)*(albedo+.091);
    #endif
  #endif
  #ifdef HERO
    vec3 pModel=local;
    #ifdef BELL
      pModel+=vec3(2.12,.322,4.026);
    #endif
    vec3 noz=vec3(abs(pModel.x)-2.12,pModel.y-.322,pModel.z-5.15);
    float halo=exp(-max(0.,length(noz)-.7)*2.4);
    result+=halo*vec3(.074,.19,.37)*(vec3(.14)+albedo)*(.43+2.1*power.y);
    float panelGlow=1.-smoothstep(.5,1.73,dist);
    #ifdef CABIN
      #ifdef FABRIC
        result+=vec3(.09,.081,.065)*pow(1.-face,3.)*access*(.16+.84*lit);
      #endif
      #if !defined(HELMET) && !defined(FABRIC)
        // The hood shields are illuminated from below. Allow some spill
        // on the adjacent keys. This source stays with the instrument.
        vec3 toPanel=vec3(local.x,max(.0,abs(local.y-.967)-.18),local.z+3.956);
        toPanel.x=max(0.,abs(toPanel.x)-.499);
        float spill=1./(1.+31.*dot(toPanel,toPanel));
        result+=albedo*vec3(.131,.175,.149)*spill*(.24+.76*openSky);
      #endif
      #ifdef SWITCHGEAR
        // Small reading lamps under the canopy rails. Integrate
        // a finite emitter by widening its specular lobe at short range.
        if(local.x<0.){
          result+=taskLight(0,n,V,base,f0,r,local,vec3(.756,.68,.82));
        }else{
          result+=taskLight(1,n,V,base,f0,r,local,vec3(.671,.699,.682));
          result+=taskLight(2,n,V,base,f0,r,local,vec3(2.35,2.2,2.49));
        }
      #endif
      ${qo}
      // The perforated combiner hood is flocked to suppress reflected sunlight.
      float hood=1.-smoothstep(.139,.164,length(local.xz-vec2(0.,-4.273)));
      hood*=smoothstep(1.17,1.198,local.y)*(1.-smoothstep(1.25,1.32,local.y));
      result=mix(result,result/(1.+result*7.8),hood);
    #else
      result+=panelGlow*(albedo*vec3(.124,.24,.31)+vec3(.003,.006,.009));
    #endif
  #endif
  float phase=max(0.,dot(-V,sun));
  vec3 scatter=mix(vec3(.058,.082,.109),vec3(.225,.198,.17),pow(phase,12.));
  scatter+=vec3(.343,.248,.163)*pow(phase,92.);
  float haze=1.-exp(-min(18700.,dist)*.000007);
  gl_FragColor=vec4(mix(result,scatter,haze),visibility);
  #endif
}
`;function Ni(i,e=4096,a=!1,n,o){const t=We(2048,87,390,a),r=We(1792,12.8,365,a),s=We(e,2330,10500,a),l=We(1024,11.5,44,a),c=We(1024,1.45,28,a),h={value:c.map},f={value:c.matrix},p=y(),u=new B,m=We(512,11.5,44,a),d=y(-283,229,-401),g=y(),v=new B,x=new B,w=(z,D,re)=>{D.updateMatrix(),R.shipAxes.value.setFromMatrix4(D.matrix);const ie=D.position,ke=(K,me,pt,Qt)=>{const ut=D.quaternion;if(!K.offset||K.interior!==re||pt.angleTo(ut)>Qt||K.light.dot(me)<.99997)K.interior=re,K===c&&p.set(0,1.165,-3.48).applyQuaternion(ut).add(ie),K.draw(z,D,K===c?p:ie,me),K.offset??=new G,K.offset.copy(K.matrix).multiply(new G().makeTranslation(ie.x,ie.y,ie.z)),pt.copy(ut),K.light=me.clone();else{K.matrix.copy(K.offset);const ot=K.matrix.elements;for(let Ie=0;Ie<3;Ie++)ot[12+Ie]-=ot[Ie]*ie.x+ot[Ie+4]*ie.y+ot[Ie+8]*ie.z}};ke(l,Ue,v,.0014),re&&ke(c,Ue,u,85e-5),h.value=re?c.map:l.map,f.value=re?c.matrix:l.matrix,g.subVectors(d,ie),g.lengthSq()<126e4&&ke(m,g.normalize(),x,.0031)};for(const z of[n,o])z.wrapS=z.wrapT=Ot,z.anisotropy=4;const M=Ho(),k={value:null},b={value:y()},S={value:y()},L={value:zt.clone()},A={value:1},V=Io(a),R={...V.uniforms,flashLight:{value:new h0(0,0,0,0)},ionLight:{value:new h0(0,0,0,0)},occlusion:{value:1},origin:{value:y()},solarTint:{value:y(1,1,1)},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new X0},airborne:{value:0},patina:{value:n},alloy:{value:o},workbench:{value:r.map},benchProj:{value:r.matrix},platform:{value:t.map},platformProj:{value:t.matrix},passage:S,yardSunlight:A,power:b,probe:k,sun:{value:Ue},planet:L,dockLamp:{value:d},lampMap:{value:m.map},lampProj:{value:m.matrix},noise:{value:i},plate:{value:M},distant:{value:s.map},yardProj:{value:s.matrix},localMap:{value:l.map},heroProj:{value:l.matrix}};function T(z,D,re,ie=!1,ke=null){const K={};ie&&(K.HERO=1),ke&&(K.EMBLEM=1);const me=new Bt({uniforms:{...R,visibility:{value:1},rough:{value:z},metal:{value:D},pattern:{value:re},insignia:{value:ke}},vertexShader:Oo,fragmentShader:Bo,vertexColors:!0,defines:K,polygonOffset:!!ke,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return me.defaultAttributeValues.aperture=[.5,1,.5,.37],me.defaultAttributeValues.cover=[0],me.defaultAttributeValues.coating=[0],me.defaultAttributeValues.electric=[0,0,0],me.defaultAttributeValues.seams=[0,0,0,0],me}const _=T(.234,.56,.118),U=T(.372,.343,.177);_.defines.CELLS=U.defines.FOIL=1;const N=T(.241,.932,0);N.defines.SHIELDS=1,N.uniforms.pressed={value:Wo()},N.uniforms.labEnvironment={value:null},N.uniforms.reflected={value:0};const Se=T(.51,.45,.11,!0),P=T(.68,.16,.07,!0),F=T(.792,.015,0,!0);F.defines.FABRIC=1;function j(z){return z.defines.CABIN=1,z.uniforms.localMap=h,z.uniforms.heroProj=f,z}for(const z of[F,Se,P])j(z);const O=j(T(.44,.1,0,!0));O.defines.HELMET=1;const J=j(T(.49,.21,0,!0));J.defines.SWITCHGEAR=1;function tt(z,D){const ie=new m0(2688,896,g0);ie.compareFunction=a?v0:b0,ie.minFilter=ie.magFilter=ft;const ke=new x0(896*3,896,{depthTexture:ie,format:y0}),K=[y(-.744,1.371,-3.711),y(.458,1.17,-3.382),y(.668,1.007,-2.881)],me=[y(-.67,.905,-3.32),y(.664,.905,-3.323),y(.67,.905,-3.029)],pt=new It({colorWrite:!1,side:rt}),Qt=new Vt(D.geometry,pt),ut=z.getRenderTarget(),ot=z.autoClear;z.autoClear=!1,z.setRenderTarget(ke),z.clear();const Ie=K.map((vo,Yt)=>{const He=new $0([73,91,106][Yt],1,.046,.98);return He.position.copy(vo),He.up.set(0,0,-1),He.lookAt(me[Yt]),He.updateMatrixWorld(),ke.viewport.set(896*Yt,0,896,896),z.setRenderTarget(ke),z.render(Qt,He),new G().multiplyMatrices(He.projectionMatrix,He.matrixWorldInverse)});pt.dispose(),z.autoClear=ot,z.setRenderTarget(ut),Object.assign(J.uniforms,{rackDepth:{value:ie},emitters:{value:K},shade:{value:Ie}})}const Te=T(.126,0,0,!0);Te.uniforms.pitting={value:null},Te.defines.ACRYLIC=1,Te.transparent=!0,Te.depthWrite=!1,Te.premultipliedAlpha=!0;const C=T(.16,.45,0,!0);C.uniforms.cabinFrame={value:new G},C.uniforms.surround={value:null},C.uniforms.scuffs={value:null},C.defines.VISOR=1;const E=T(.344,.694,.61,!0);E.defines.BELL=1;const he=new It({vertexColors:!0,side:rt});return he.userData.unlit=!0,{setMeter(z){R.skyBeam.value=z},setAir(z){z.battle?R.solarTint.value.set(1.18,.835,.54):R.solarTint.value.setScalar(1),R.airborne.value=1-Y.smoothstep(z.altitude,17400,24500),z.range>=26e3?R.origin.value.copy(z.position):R.origin.value.setScalar(0),L.value.copy(z.up).negate(),A.value=Y.smoothstep(p0-Ue.dot(zt),-.006,.006);const D=Ue.dot(z.up)+Math.sqrt(1-1/(1+z.altitude/500658)**2);S.value.set(z.range>=26e3?1:0,Y.smoothstep(D,-.023,.009),z.heat)},setProbe:(z,D)=>{R.skyDiffuse.value=D,k.value=z},yard:s,lab:t,bench:r,probe:k,noise:R.noise,shared:R,project:w,cells:_,shields:N,foil:U,deck:P,inserts:J,railLight:tt,reading:V,trim:Se,helmet:O,suit:F,bell:E,power:b,arc:Uo(i,b),lights:he,hull:T(.46,.42,1),rail:T(.43,.58,.64),enamel:T(.4,.32,1,!0),iron:T(.36,.68,.76,!0),rubber:T(.62,.18,.29,!0),glass:Te,visor:C,label:(z,D)=>T(.56,.2,0,D,z)}}function _i(i,e,a){const n=document.createElement("canvas");n.width=i,n.height=e;const o=n.getContext("2d");a(o,i,e);const t=new So(n);return t.anisotropy=4,t.colorSpace=ko,t}function Ki(i,e,a,n,o,t,r,s=!1){const l=new _t,c=y(...a),h=y(...n).multiplyScalar(.5),f=y(...o).multiplyScalar(.5),p=(u,m)=>c.clone().addScaledVector(h,u).addScaledVector(f,m);l.face([p(-1,-1),p(1,-1),p(1,1),p(-1,1)],r,[[0,0],[1,0],[1,1],[0,1]]),l.mesh(i,e.label(t,s),!1)}const qt=98304,Ce=qt*16/Math.PI,No=Ce*(1/Math.sqrt(1-p0*p0)-1),yt=zt.clone().multiplyScalar(Ce+No),ct=zt.clone().negate(),Wt=Ue.clone().projectOnPlane(ct).normalize().applyAxisAngle(ct,.117),oo=y().crossVectors(Wt,ct),Ve=4096,At=3072,be={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},it={west:-45800,north:471500,step:10,blend:320},{clamp:_o}=Y,De=(i,e,a)=>Y.smoothstep(a,i,e),Fe=Math.sin,Je=Math.cos,z0=Math.PI/qt;function Qi(i){const e=new Int16Array(i),a=Ve*At,n=be.width*be.height;if(e.length!==a+2*n)throw Error("Incomplete planet relief");for(let o=a;o<e.length;o+=n)for(let t=o+Ve;t<o+n;t++)e[t]+=e[t-Ve];for(let o=0;o<At+2*be.height;o++){let t=0;for(let r=o*Ve;r<(o+1)*Ve;r++)e[r]=t+=e[r]}return e}function M0(){return{up:y(),right:y(),ahead:y(),x:0,y:0,height:0}}function S0(i,e){const{up:a,right:n,ahead:o}=e;a.subVectors(i,yt);const t=a.length();e.height=t-Ce,a.multiplyScalar(1/t);const r=Math.atan2(a.dot(Wt),a.dot(ct));return e.x=Ce*Math.asin(_o(a.dot(oo),-1,1)),e.y=Ce*r,o.copy(Wt).multiplyScalar(Je(r)).addScaledVector(ct,-Fe(r)),n.crossVectors(o,a),e}function io(i,e,a,n=y()){const o=i/Ce,t=e/Ce;return n.copy(ct).multiplyScalar(Je(t)*Je(o)).addScaledVector(Wt,Fe(t)*Je(o)).addScaledVector(oo,Fe(o)).multiplyScalar(a+Ce).add(yt)}const Ko=-2e3,Qo=2e4,Yo=0,$o=0,A0=-.0275,Go=.387;function L0(i){return 1-Math.abs(i-2*Math.floor(i*.5)-1)}function Pt(i,e,a){const n=Math.min(Ve-2,Math.floor(e)),o=Math.floor(a),t=e-n,r=a-o,s=n+o*Ve,l=i[s]+(i[s+1]-i[s])*t,c=i[s+Ve]+(i[s+Ve+1]-i[s+Ve])*t;return l+(c-l)*r}function V0(i,e,a){const n=(e-be.origin[0])*be.scale[0],o=(a-be.origin[1])*be.scale[1],t=Math.min(n,o,be.width-1-n,be.height-1-o);if(t<=0)return Pt(i,e,a);const r=Pt(i,n,o+At);return t>=116?r:Y.lerp(Pt(i,e,a),r,De(0,116,t))}const Ye=684e3;function ao(i,e,a){const n=(e-it.west)/it.step,o=(it.north-a)/it.step,t=Math.min(n,o,be.width-1-n,be.height-1-o),r=t>0?Pt(i,n,o+At+be.height):0;if(t>=it.blend)return r;const s=1-De(16200,21100,Math.hypot(e,a-Ye));let l=s>0?V0(i,970.3+e/22.02,2213-(a-Ye)/30.86)-7:0;if(s>0){const M=Math.hypot(e,a-Ye),k=-.642*e+.767*(a-Ye),b=.767*e+.642*(a-Ye),S=.54-.019*k+.123*Fe(b*.394)+.079*Je(b*.81),L=Y.lerp(S,-7,De(15,53,k));l=Y.lerp(L,l,De(32,128,M)*Math.max(De(-160,20,-k),De(210,490,M)))}e+=Ko,a+=Qo;const c=e*z0,h=a*z0,f=A0+(c-A0)*Go,p=L0(.5+e/qt+Yo+.153*Fe(.8125*h+1.68*f)+.113*Fe(f*1.32-h*.5)),u=L0(.5+a/qt+$o+.148*Fe(.25*h-.89*f)-.053*Fe(1.75*h+2.28*f)),m=p*(Ve-1),d=u*(At-1),g=.58*Fe(c*.82+h*.6875)+.36*Je(c*1.12-h*.3125)+.24*Je(2.19*c+.5*h),x=110+3180*(1-De(94e3,184e3,Math.hypot(e,a)))+Math.max(0,g)*1270+De(625e3,742e3,Math.abs(e))*3500,w=(V0(i,m,d)-x)*1.28*(1-s)+l*s;return t>0?Y.lerp(w,r,De(0,it.blend,t)):w}const Yi={cargo:Qe.s36,inlet:Qe.e01,dawn:Qe.s01,lab:Qe.s20,summit:Qe.e04,clouds:Qe.e17},$i=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],Gi=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],Xi=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],Zi=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],Ji=Object.values(Qe);function Xo(i,e){const[a,n,o,t,r,s,l,c=0,h,f,p=1,u=1,m=0,d=0]=e;i.reset(),io(a,n,o,i.position);const{up:g,right:v,ahead:x}=S0(i.position,M0());h!=null&&(i.light=y().copy(x).multiplyScalar(Math.cos(h)*Math.cos(f)).addScaledVector(v,Math.sin(h)*Math.cos(f)).addScaledVector(g,Math.sin(f))),i.climate=[p,u,m,d];const w=x.multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t)),M=w.clone().cross(g).normalize();w.applyAxisAngle(M,r),g.applyAxisAngle(w,-s),i.orientation.setFromRotationMatrix(new G().lookAt(y(),w,g)),i.departed=!0,i.world.survey(i),i.minClearance=1,i.lens=l,i.ev=c}function Zo(){const a=new Float32Array(262144),n=Me(7414);for(let r=0;r<4600;r++){const s=n(0,512),l=n(0,512),c=n(0,de),h=Math.cos(c),f=Math.sin(c),p=r<65?n(48,124):r<560?n(13,52):n(3,18),u=p*n(.078,.32)+.63,m=n(-.85,.85),d=n(.24,.87)*(n()<.46?-1:1)*u,g=Math.ceil(Math.abs(h)*p+Math.abs(f)*u*1.6),v=Math.ceil(Math.abs(f)*p+Math.abs(h)*u*1.6);for(let x=Math.floor(l)-v;x<=l+v;x++)for(let w=Math.floor(s)-g;w<=s+g;w++){const M=((w-s)*h+(x-l)*f)/p;if(Math.abs(M)>1)continue;const k=Math.abs(((x-l)*h-(w-s)*f)/u+M*M*m);if(k>1)continue;const b=1-M*M;a[(x&511)*512+(w&511)]+=d*b*b*(1-k)*(1-k)}}const o=new Uint8ClampedArray(4*262144);for(let r=0;r<262144;r++){const s=f=>a[(r+f+262144)%262144],l=.5*(s(1)-s(-1)),c=.5*(s(512)-s(-512)),h=1/Math.sqrt(1+l*l+c*c);o[4*r]=128-l*127*h,o[4*r+1]=128-c*127*h,o[4*r+2]=255*h,o[4*r+3]=218+28*(a[r]-.25*(s(2)+s(-2)+s(512*2)+s(-512*2)))}const t=new w0(new Uint8Array(o.buffer),512,512);return t.wrapS=t.wrapT=Ot,t.generateMipmaps=!0,t.magFilter=ft,t.minFilter=G0,t.anisotropy=4,t.needsUpdate=!0,t}const Jo=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute float coating,access;
#ifdef FLEET
  varying vec3 hullPoint;
#endif
#ifdef LOCAL_SHADOW
  attribute vec2 slot;
  uniform mat3 lightAxes;
  uniform mat4 localView;
  varying vec4 localProjection;
#endif
varying vec3 wp,N,paint;
varying vec2 tex;
varying float finishId,openness;
void main(){
  mat4 m=modelMatrix;
  #ifdef USE_INSTANCING
    m*=instanceMatrix;
  #endif
  wp=(m*vec4(position,1.)).xyz;
  N=normalize(mat3(m)*normal);
  paint=color;
  finishId=coating;
  openness=access;
  #ifdef FLEET
    hullPoint=position;
  #endif
  #ifdef LOCAL_SHADOW
    vec3 localSun=lightAxes*(mat3(m)*position+.109*N);
    localProjection=localView*vec4(localSun+vec3(slot,0.),1.);
  #endif
  tex=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  #include <logdepthbuf_vertex>
}`,ei=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 wp,N,paint;
varying vec2 tex;
varying float finishId,openness;
uniform vec3 sun,planet;
#ifdef FLEET
  uniform samplerCube probe;
  uniform vec3 solarTint;
  uniform sampler2D skyBeam;
  uniform float airborne;
  varying vec3 hullPoint;
#endif
uniform sampler2D plate,noise,alloy,patina,blanket;
uniform highp sampler2DShadow silhouette;
#ifdef LOCAL_SHADOW
  uniform highp sampler2DShadow localDepth;
  uniform float localPitch;
  varying vec4 localProjection;
#endif
uniform mat4 fleetLight;
uniform vec4 bursts[6];
uniform float pitch,shadowPixel;
${to}
// Planet radiance at the reflected ray. Integrate a finite terminator
// across the specular lobe and dim the returned light on the night side.
vec3 reflectedWorld(vec3 R, float r, float day){
  float d=dot(R,planet);
  float edge=.051+.74*r*r;
  float coverage=smoothstep(.368-edge,.368+edge,d);
  float horizon=exp(-abs(d-.38)/(.06+.31*r*r));
  float phase=smoothstep(-.94,.42,-dot(R,sun));
  vec3 ground=mix(vec3(.023,.033,.058),vec3(.728,.488,.393),day);
  vec3 sky=mix(vec3(.007,.009,.017),vec3(.009,.015,.027),day);
  vec3 limb=mix(vec3(.053,.107,.21),vec3(.117,.198,.292),day);
  return mix(sky,ground*(.418+.71*phase),coverage)+limb*horizon;
}

void main(){
  #include <logdepthbuf_fragment>
  vec3 V=cameraPosition-wp;
  float dist=length(V);
  V/=max(.01,dist);
  vec4 detail=texture2D(plate,tex);
  vec4 oxide=texture2D(noise,tex*.24);
  vec3 grime=texture2D(patina,tex*.59).rgb;
  vec2 dents=texture2D(alloy,tex*.71).rg-.5;
  vec3 n=bumped(normalize(N),1.13*(detail.rg-.501)+.105*(oxide.zw-.5)+.56*dents);
  float wear=clamp(detail.a*.97+.37*max(0.,oxide.x-.58),0.,1.);
  vec3 pigment=mix(paint,vec3(.35,.321,.281),wear);
  #ifdef CRUISER
    vec4 panels=texture2D(plate,tex*.263);
    vec4 seams=texture2D(plate,tex*vec2(2.24,1.69)+oxide.gb*.003);
    float stain=texture2D(patina,tex*vec2(.39,.129)).r;
    pigment*=mix(.43,1.13,stain)*(.5+.71*seams.b);
    pigment*=.43+.76*smoothstep(.145,.892,panels.b);
    n=perturbed(n,.29*(seams.rg-.5),tex);
    float rescue=smoothstep(.72,.81,oxide.x);
    pigment*=mix(.17,1.25,panels.b)*(.82+.19*oxide.g);
    pigment=mix(pigment,vec3(.062,.076,.08),rescue*.57);
  #endif
  vec3 color= max(vec3(.004),pigment)*(.14+1.07*detail.z)*(.46+.33*oxide.r+.65*grime);
  float metal=.23+.38*wear+.23*(1.-smoothstep(.01,.112,color.g));
  vec3 spec=mix(vec3(.044),color,metal);
  float r=clamp(.374+oxide.z*.267+.16*(1.-detail.z)-.17*wear,.255,.78);
  #ifdef FLEET
    // Expose the cooler primer along abraded seams. Paint on a broad
    // plate contains a directional scuff lobe, even at low grazing light.
    float chalk=smoothstep(.46,.8,grime.r+oxide.w*.24);
    float erosion=clamp((1.-detail.b)*.46+wear+.38*chalk,.0,.89);
    color=mix(color,vec3(.291,.304,.327)*(.4+.74*detail.b)*grime,.74*erosion);
    metal=clamp(metal+.34*erosion,.03,.91);
    spec=mix(vec3(.041),color,metal);
    r=clamp(r-.075-.08*erosion+.147*(grime.g-.5),.21,.78);
    #ifdef CRUISER
      // Irregular plates bolted over long bands of ablator. Their
      // reflectance and their tangent slopes change at the same seam.
      vec4 tiles=texture2D(plate,tex*vec2(.774,1.62)-.139);
      float plates=clamp(.9*tiles.b+.21*panels.a,.0,1.);
      float channel=smoothstep(.43,.74,stain+.129*oxide.w);
      color*=mix(.76,1.41,plates)*(.75+.37*channel);
      n=perturbed(n,.516*(tiles.rg-.502)+.071*(oxide.rb-.5),tex);
      r=clamp(r+.21*(.64-plates)+.07*(1.-channel),.24,.78);
    #endif
  #endif
  float kind=floor(5.*finishId+.5);
  float day=smoothstep(-.19,.18,-dot(planet,sun));
  vec3 plane=normalize(N);
  float foil=float(kind==2.);
  float satin=float(kind==5.);
  float silver=float(kind==1.)+foil+satin;
  vec4 crease=texture2D(noise,tex*vec2(1.83,1.09));
  vec2 panel=tex*vec2(6.,3.);
  vec2 clipWidth=fwidth(panel);
  vec2 folds=crease.xy-.5;
  vec2 slope=.015*(oxide.rg-.5)+.083*dents+.015*(grime.rg-.5);
  slope+=foil*(.29*folds+.19*(crease.zw-.5)+.64*dents);
  vec4 sheet=texture2D(blanket,tex*vec2(1.03,1.38));
  vec3 folded=vec3((sheet.rg-.502)*2.,sheet.b);
  float variance=max(0.,1.-dot(folded,folded));
  slope+=(foil*.747+satin*.051+.084)*folded.xy+.022*folds;
  slope+=satin*.044*folds;
  vec3 formed=bumped(plane,slope);
  if (silver>.5){
    n=formed;
    color=paint*((.768+.164*oxide.z+.208*grime)*(.47+.59*sheet.w+.48*(crease.a-.5)))*(.902+.158*crease.w);
    metal=.998-.044*satin-.009*foil;
    spec=color*metal;
    r=.084+.124*oxide.g+.052*grime.g+.068*foil+.11*satin;
    r+=foil*min(.18,variance*.47);
  }else if(kind==3.){
    n=plane;
    color=paint*(.61+.063*grime.r);
    metal=.006;
    r=.654;
    spec=vec3(.03);
  }else if(kind==4.){
    n=plane;
    vec2 cells=abs(fract(5.*panel)-.5);
    float join=max(0.,1.-6.*min(cells.x,cells.y));
    float wires=join*clamp(1.-5.*max(clipWidth.x,clipWidth.y),0.,1.);
    color=paint*(.41+.73*wires);
    metal=.95;
    spec=vec3(.013,.015,.018)+color*.61;
    r=.13;
  }
  vec3 base=color*(1.-metal);
  vec4 projected=fleetLight*vec4(wp+normalize(N)*shadowPixel,1.);
  float shadow=pcf(silhouette,projected,pitch,.000058);
  #ifdef LOCAL_SHADOW
    shadow*=pcf(localDepth,localProjection,localPitch,.00046);
  #endif
  vec3 sunColor=mix(vec3(13.04,11.23,8.31),vec3(13.04,12.83,12.46),day);
  #ifdef FLEET
    sunColor*=solarTint;
    // The wingmen share the local valley shadow. Restore some grazing
    // light farther out where a fighter may have cleared a ridge.
    if(airborne>.001){
      vec3 beam=texture2D(skyBeam,vec2(.5)).rgb;
      vec3 distant=max(beam,vec3(.41,.245,.127));
      sunColor*=mix(vec3(1.),mix(beam,distant,smoothstep(80.,640.,dist)),airborne);
    }
  #endif
  vec3 light=brdf(base,spec,r,n,V,sun,sunColor)*shadow;
  float f=pow(1.-clamp(dot(V,n),0.,1.),4.);
  vec3 R=reflect(-V,n);
  float bounce=.51+.49*dot(n,planet);
  vec3 sky=reflectedWorld(R,r,day);
  #ifdef FLEET
    // The fighter's cube is captured into a separate HDR target before
    // being resolved to the cube face. Reuse its broad lobes for nearby
    // hulls, including light that falls outside the pilot's field of view.
    // Fade the shared sample at range where the parallax would be wrong.
    float proximity=1.-smoothstep(156.,1980.,dist);
    float lod=clamp(log2(1.+141.*r*r),2.7,7.5);
    vec3 localSky=min(vec3(2.4),textureLod(probe,R,lod).rgb);
    vec3 indirect=min(vec3(.84),textureLod(probe,n,6.73).rgb);
    sky=mix(sky,localSky,.78*proximity);
    sky+=vec3(.019,.024,.031)+.45*indirect;
  #endif
  vec3 envF=mix(spec,max(spec,vec3(.74-r*.48)),f);
  vec3 fill=mix(vec3(.141,.171,.243),vec3(.74,.63,.51),day);
  #ifdef FLEET
    fill=vec3(.18,.214,.281)+.87*indirect;
    float wrap=clamp(.55+.45*dot(n,-sun),0.,1.);
    light+=openness*(base+.38*spec)*(vec3(.064,.062,.069)+vec3(.106,.082,.067)*wrap);
    #ifdef LOCAL_SHADOW
      // Light scattered off the hot nozzles into the engine fairings.
      float tail=smoothstep(1.7,5.4,hullPoint.z);
      float cone=1.-smoothstep(0.,2.25,abs(hullPoint.y));
      light+=(base+.21*spec)*tail*cone*(.22+.68*max(.0,n.y))*vec3(.158,.284,.36);
    #endif
  #endif
  if(silver>.5){
    vec3 scuff=brdf(vec3(0.),spec,.688,n,V,sun,sunColor);
    light=mix(light,scuff*shadow,.032+.061*satin);
    light+=color*vec3(.034,.069,.095)*day*max(0.,dot(sun,n))*shadow;
  }
  // Sky access is integrated over the actual shell, so tucked seams do
  // not reflect the same hemisphere as the top of an exposed wing.
  float ao=openness*openness;
  light*=mix(.46,1.,smoothstep(.02,.57,openness));
  light+=(base*fill*bounce+envF*sky)*ao;
  light+=base*vec3(.117,.097,.075)*openness*(1.-openness);
  light*=1.-.765*silver*(1.-smoothstep(-.39,-.06,dot(n,sun)))*day;
  for(int i=0;i<6;i++){
    vec3 delta=bursts[i].xyz-wp;
    float w=bursts[i].w/(6.+dot(delta,delta));
    if(w>.00032)light+=brdf(base,spec,max(.46,r),n,V,normalize(delta),vec3(9.6,2.26,.41)*min(4.,w));
  }
  if(max(paint.r,max(paint.g,paint.b))>1.14) light=paint*mix(.59,.85,smoothstep(8.,15.,paint.b));
  // Very distant ships share a thin veil of illuminated particulate.
  float haze=1.-exp(-dist*.000133);
  gl_FragColor=vec4(mix(light,vec3(.044,.042,.074),haze),1.);
}`;function Gt(i,e=!1,a=!1){i.blanket??={value:Zo()};const n=e?{CRUISER:1}:a?{LOCAL_SHADOW:1}:{};i.probe&&(n.FLEET=1);const o=new Bt({vertexShader:Jo,fragmentShader:ei,vertexColors:!0,defines:n,uniforms:i});return o.defaultAttributeValues.coating=[0],o.defaultAttributeValues.access=[1],o}function ti(i,e,a,n,o){const c=We(1152,66,36,e),h=new St,f=[],p=y(0,0,1),u=y(),m=new B().setFromUnitVectors(n,p),d=new G().makeRotationFromQuaternion(m),g=new G,v=new B,x=y(),w=y(1,1,1),M=new G;Object.assign(o,{localDepth:{value:c.map},localView:{value:c.matrix},lightAxes:{value:new X0},localPitch:{value:1/1152}});function k(V){const R=new d0(V.geometry,V.material,36);R.count=0,R.castShadow=!0,R.frustumCulled=!1,R.instanceMatrix.setUsage(kt);const T=new Z0(new Float32Array(V.instanceMatrix.count*2),2);T.setUsage(kt),V.geometry.setAttribute("slot",T),h.add(R),f.push({mesh:R,slot:T,source:V})}let b=0;function S(){b=0;for(const{mesh:V}of f)V.count=0}function L(V,R){const{mesh:T,slot:_}=f[V.side];if(b>=36){_.setXY(R,1e4,1e4);return}const U=(b%6+.5-6/2)*22,N=(Math.floor(b/6)+.5-6/2)*22;b++,_.setXY(R,U,N),T.setMatrixAt(T.count++,M.compose(x.set(U,N,0),v.multiplyQuaternions(m,V.q),w))}function A(){if(b){for(const{mesh:V,slot:R,source:T}of f)V.instanceMatrix.needsUpdate=!0,T.count&&(R.clearUpdateRanges(),R.addUpdateRange(0,T.count*2),R.needsUpdate=!0);g.extractRotation(a.matrixWorld).transpose().premultiply(d),o.lightAxes.value.setFromMatrix4(g),c.draw(i,h,u,p)}}return{add:k,begin:S,assign:L,draw:A}}function oi(i){const e=[];i.updateMatrixWorld(!0),i.traverse(h=>{if(!h.isMesh||!h.castShadow)return;const f=h.geometry,p=f.boundsTree??=new Do(f,{indirect:!0,maxLeafSize:12}),u=h.matrixWorld.clone();e.push({bvh:p,matrix:u,inv:u.clone().invert(),scale:u.getMaxScaleOnAxis(),bounds:f.boundingSphere.clone().applyMatrix4(u)})});const a=y(),n=y(),o=new jt,t=new jt,r=new J0,s=h=>{const{position:f,velocity:p}=h;for(const u of e){if(u.bounds.distanceToPoint(f)>10.42)continue;const d=r.center.copy(f).applyMatrix4(u.inv);r.radius=10.42/u.scale,u.bvh.intersectsSphere(r)&&(u.bvh.shapecast({intersectsBounds:g=>r.intersectsBox(g),intersectsTriangle:g=>{g.closestPointToPoint(d,a),n.subVectors(d,a);const v=n.length();if(v>=r.radius||v<1e-7)return!1;n.divideScalar(v),d.addScaledVector(n,r.radius-v),n.transformDirection(u.matrix);const x=p.dot(n);return x<0&&(h.jolt=Math.min(1,h.jolt-x/90),p.addScaledVector(n,-1.045*x)),!1}}),f.copy(d).applyMatrix4(u.matrix))}};function l(h,f,p,u=0){o.origin.copy(h),o.direction.copy(f);for(const m of e){if(m.bounds.distanceToPoint(h)>p)continue;t.copy(o).applyMatrix4(m.inv);const d=m.bvh.raycastFirst(t,rt,u/m.scale,p/m.scale);d&&(p=d.distance*m.scale)}return p}function c(h,f){o.direction.subVectors(f,h);const p=o.direction.length();if(p<.001)return;const u=l(h,o.direction.divideScalar(p),p);o.at(u<p?Math.max(7,u-1.6):p,f)}return{contact:s,clip:c,obstruction:l}}const xe={metal:.2,foil:.4,satin:1},oe=12172731,H=5331045,Z=8947581,q=2632750,te=12945478,no=14210244,ue=[-1,1],ye=(i,e)=>i.coat(e,xe.metal),pe=(i,e)=>i.coat(e,xe.satin),lt=(i,e)=>i.coat(e,xe.foil);function ii(i,e,a,n,o,t,r){const s=r?24:8,l=(h,f,p,u,m)=>i.barrel(e,a,[[n+o*h,p*o],[n+o*f,u*o]],m,s);if(ye(i,()=>l(-1.81,-1.51,1.285,1.243,t?te:oe)),!r)return;lt(i,()=>l(-1.494,-1.028,1.238,1.234,t?13015385:9672344)),pe(i,()=>{l(-1.04,-.85,1.244,1.208,q),l(-.846,-.42,1.187,1.159,(h,f)=>f%4===1?H:Z),l(-.4,-.263,1.181,1.156,q)});const c=o>10;ye(i,()=>{for(let h=0;h<(c?24:12);h++){let f=de*h/(c?24:12),p=h%3===0?te:oe;i.at(e,a,n,[0,0,f],()=>{i.box(0,1.235*o,-1.36*o,.084*o,.088*o,.86*o,p,[.056,0,0]),h%3===0&&i.box(0,1.211*o,-.688*o,.154*o,.11*o,.32*o,q),c&&i.beam([0,1.23*o,-.92*o],[0,1.1*o,-.22*o],1.34,h%2?q:H)})}})}function Ee(i,e,a,n,o,t,r,s){i.at(e,a,n,r,()=>{i.barrel(0,0,[[-.5*t,.67*o],[-.455*t,.91*o],[-.405*t,o],[.401*t,o],[.46*t,.91*o],[.5*t,.66*o]],H,14,!0),ye(i,()=>i.barrel(0,0,[[-.41*t,1.01*o],[-.38*t,1.04*o],[.121*t,1.04*o],[.146*t,o]],s?12095602:oe,16)),lt(i,()=>i.barrel(0,0,[[.153*t,1.021*o],[.392*t,1.028*o]],s?te:oe,14));for(let l=-2;l<=2;l++)i.tube(0,0,l*.196*t,o*1.082,t*.022,l%2?q:Z,12);for(const l of ue)i.tube(l*.72*o,.79*o,0,.084*o,t*1.12,l>0?te:H,6),i.box(l*o,0,0,o*.212,.7*o,t*.97,q);i.tube(0,0,.506*t,.438*o,.058*t,q,12)})}function ai(i,e,a){const n=Me(2009+e);for(let o of ue)if(e){for(let t=0;t<8;t++){let r=-1.03+t*.276;const s=o*(101+Math.cos(r)*200),l=-118+Math.sin(r)*271,c=69-37*r*r;i.at(s,c,l,[.28*r,-o*r*.769,-.59*o],()=>{if(i.box(0,-5,0,24,15,66,H),pe(i,()=>i.box(0,3,0,22,3,62,t%4===2?te:Z)),!!a){if(t%3===0)Ee(i,0,5,0,7.72,51,[0,0,0],!0);else for(let h=0;h<6;h++){const f=h*9-22,p=n(2.7,7.23);i.box(0,4,f,17,p,6,q),ye(i,()=>i.box(0,4+.5*p,f,16,1.34,3.12,t%2===0?te:Z))}for(let h of ue)i.tube(h*9,6,0,1.01,65,q,8)}})}if(!a)continue;for(let t=0;t<4;t++)Ee(i,o*(32+t*13),74-t*4,217,6.32,72,[.17,-o*.174,0],!0);Ee(i,o*122,11,284,21,81,[0,.07*o,0],!0)}else{for(let t=0;t<6;t++){const r=-509+t*96,s=40.7+t*4.6,l=o*(42.4+5.93*t);i.at(l,s,r,[-.047,o*.062,0],()=>{if(i.box(0,0,0,14,4.7,82,t%3?H:3490128),pe(i,()=>i.box(0,2.57,0,12,.86,79,q)),!!a){(t===1||t===4)&&Ee(i,0,3.65,16,4.25,42,[0,0,0],!1);for(let c of ue){ye(i,()=>i.tube(c*6.26,3.67,0,.66,87,c===o?oe:te,6));for(let h=0;h<7;h++)i.box(c*6.11,3.33,h*12-36,2.23,2.74,2.2,H)}for(let c=0;c<5;c++){if(c>=2&&(t===1||t===4))continue;const h=-31+c*15.1,f=n(.89,3.21),p=n()>.68?oe:Z;n()>.38?pe(i,()=>i.box(0,2.45+f*.45,h,9.83,f,14,Nt(p,n(.62,1.12)))):lt(i,()=>i.box(0,3.15,h,8.72,1.12,12.6,oe));for(let u=0;u<4;u++)i.box(.74*o,3.17+f,h+u*1.46-2,6.42,.53,.64,q)}}})}if(!a)continue;Ee(i,60*o,27,465,14,103,[.084,0,0],!1),Ee(i,147*o,40,371,10,60,[.127,-o*.13,0],!1);for(let t=0;t<4;t++)Ee(i,o*(29+13*t),-54,212,6.11,143,[0,0,0],!1);for(let t=0;t<7;t++){const r=115+t*38;i.at(165*o,23,r,[0,0,o*-.41],()=>{i.box(0,0,0,20,12,34,q);for(let s=-1;s<=1;s++)pe(i,()=>i.box(s*5.16,6,0,4.5,n(1.6,6),33.2,s===0?H:Z));for(let s=0;s<3;s++)i.box(9*o,4,s*9-8,4.3,2.2,7.4,oe)})}}}function ni(i,e){for(const a of ue){const n=(e?4.17:1.86)*a,o=e?1.535:1.18;if(e){const r=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([s,l])=>Array.from({length:19},(c,h)=>{const f=(h/18-.5)*3.3+Math.PI/2,p=n+l*Math.cos(f),u=.228+l*Math.sin(f)*(s>1.1?1.08-.166*(s-1.1):1.066);return y(p,u,s)}));i.surface(r,(s,l)=>l>=7&&l<=10&&s>=3&&s<=5||s===8||s===2&&l>4&&l<13?null:s===3||s===7?10240285:s===4||s===6?l%6===1?H:no:l===2||l===15?12163683:s<2?7089953:7550769,!1,!1),ye(i,()=>i.surface(r,(s,l)=>s===8||s===2&&l>4&&l<13?Z:null,!1,!1)),i.at(3.96*a,.75,0,[0,0,a*1.14],()=>{i.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([s,l])=>[s*a,l]),.053,.144,13350289,.03),i.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([s,l])=>[s*a,l]),.136,.157,9578267),i.tube(2.213*a,.136,4.74,.09,1.61,H,9,[0,a*.091,0])}),i.at(4.8*a,.26,0,[0,0,-a*.48],()=>{i.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([s,l])=>[s*a,l]),.052,.139,7746337,.042),i.beam([a*.071,.035,2.87],[a*2.58,.052,-.68],.149,Z,.26)})}else ye(i,()=>i.barrel(n,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],Z,20)),i.barrel(n,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const t of ue)i.hose([[n+.54*t,o-.206,.36],[n+.61*t,o-.238,1.21],[n+.49*t,o-.282,1.86],[n+.48*t,o-(e?.467:.237),e?2.68:3.36]],.056,q,6,7);if(i.at(n,o,e?.18:.49,[.025,0,0],()=>{i.box(0,-.083,0,.79,.212,1.89,q);for(let t=-4;t<=4;t++)i.box(0,.058,t*.194,.72,.069,.112,t%4?H:Z,[.31,0,0]);for(const t of ue)ye(i,()=>i.tube(.382*t,0,0,.035,2.15,e?te:oe,7))}),!e)Ee(i,a*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),i.at(0,.23,0,[0,0,-a*.061],()=>{pe(i,()=>i.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([t,r])=>[a*t,r]),-.141,.071,9013893,.081));for(let t=0;t<2;t++)i.box(a*(3.79+t*1.89),-.02,3.633+t*.18,1.78,.156,.123,q,[0,-a*.126,0]);for(let t=0;t<5;t++)i.box(a*3.83,.116,2.616+.14*t,.61,.056,.093,H,[0,-a*.126,0])});else{Ee(i,a*3.16,.712,.03,.274,3.51,[-.026,a*.028,0],!0);for(let t=0;t<4;t++)pe(i,()=>i.box(a*(1.79+.284*t),.297,.51,.193,.134,2.07,H,[0,-a*.035,0]))}}}function si(i,e,a,n){const o=s=>Math.sign(s)*Math.pow(Math.abs(s),.55),t=Me(3347+e),r=n?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const s of r){const l=a[s],c=a[s+1],h=(m,d)=>l[m]+d*(c[m]-l[m]),f=c[0]-l[0],p=n?s===2||s===6?2:s===3||s===4||s===7?1:Math.ceil(f/50):1,u=s===3||s===6;for(const m of ue){const d=(v,x,w)=>{const M=m>0?h(3,v)+1:-h(2,v)-14,k=h(1,v),b=h(4,v);return y(e*(b+(k+w)*o(Math.cos(x))),m*(13+M*.5+(M*.5+w)*o(Math.sin(x))),h(0,v))},g=(v,x)=>i.surface(e*m<0?v.map(w=>w.reverse()):v,x,!1,!1);for(let v=0;v<p;v++){const x=(v+(s===6?.179:.034))/p,w=(v+(s===5?.816:.967))/p,M=u?7.12:3.1+1.86*Math.sin(3*s+1.7*v+m),k=s===8?.75:s===3?1.04:s===6?1.43:1.09,b=Nt(s===3||s===7?9517097:v%3?10787458:7699576,t(.73,1.18)),S=n?[[x,-2],[x+.028,M],[w-.036,M],[w,-2]]:[[x,M],[w,M]],L=n?[-.46,-.38,-.069,.11,.42,.7,k,k+.065]:[-.38,.17,k];if(g(S.map(([P,F])=>L.map((j,O)=>d(P,j,F-(O===0||O===L.length-1?4.5:0)))),(P,F)=>n?P===0||P===2?H:F===0?q:F===1?te:F===4?4803919:b:b),!n)continue;if((s===6||s===4||s===2)&&v===0){const F=[x+.064,w-.115];g(F.map(O=>[-.305,.21,.43,.74].map(J=>d(O,J,M+1.9))),q);const j=s===4?2:5;for(let O=0;O<j;O++){const J=x+.08+O*(w-x-.2)/j,tt=J+.69*(w-x-.2)/j,Te=M+2.81,C=[J,tt].map(E=>[-.22,.12,.368,.7].map(he=>d(E,he,Te)));s===2?lt(i,()=>g(C,Z)):pe(i,()=>g(C,O===2?te:H))}if(s===6&&m>0){const O=d(.036,.13,3.9);i.at(O.x,O.y,O.z,[0,-e*.291,0],()=>{i.box(0,0,0,33,32,21,q);for(let J=-1;J<=1;J++)i.box(11*e,J*11,0,23,8.2,19,J===1?te:Z),i.box(23*e,J*11,0,1.25,6.72,16,H)})}}const A=u?.56:.16,V=M+.8,R=[x+.059,w-.064];if(m>0||s%2===1){const P=()=>g(R.map(F=>[A,A+.074,A+.173].map(j=>d(F,j,V))),v===1?te:oe);u?lt(i,P):pe(i,P)}const T=(w+1/p+x)*.5,_=[-.298,.06,.35,.741,1.21];if(pe(i,()=>g([T-.014,T+.014].map(P=>_.map(F=>d(P,F,M-.84))),Z)),s<2||s>7||m<0)continue;const U=[x+.064,w-.092];for(const P of U){const F=d(P,-.43,1),j=d(P,.23,M+2),O=d(P,.83,M+1);i.beam(F.toArray(),j.toArray(),1.75,H,2.31,4),ye(i,()=>i.beam(j.toArray(),O.toArray(),.91,oe,1.1,4))}const N=d((x+w)*.5,-.11,M+.2),Se=c[4]+c[1]-l[4]-l[1];i.at(N.x,N.y,N.z,[0,e*Math.atan2(Se,f),0],()=>{const P=Math.hypot(Se,f)*(w-x);i.box(0,0,0,5,10,P*.92,q);for(let F=-1;F<=1;F++){const j=P*(F===1?.098:.236);i.box(e*2.9,0,P*F*.28,1.88,7.8,j,F===-1&&s===5?te:H),(F+v+s)%3===0&&i.box(e*4.1,1,P*F*.28,1.01,1.36,j*.59,new dt(1.94,1.53,.857))}})}}}}function ri(i,e){for(const a of ue)i.at(51*a,124,-7,[.11,-.09*a,a*.48],()=>{const n=a>0?83:52;i.box(0,-4,0,18,14,n+6,H),i.box(0,6,0,11,9,n,q);for(let o=0;o<3;o++){const t=(o-1)*(n/3);if(i.box(0,18,t,10,26,n*.298,3621448),pe(i,()=>i.box(0,32,t,11,2,n*.311,o===0?te:Z)),!!e){for(let r=-1;r<=1;r++)i.box(5.29*a,18,t+r*n*.089,1.3,24,.93,oe),i.box(5.31*a,18+8*r,t,1.5,1.07,n*.288,H);lt(i,()=>i.box(0,3,t,19,5,n*.264,oe))}}});i.at(-11,161,6,[0,-.27,0],()=>{if(i.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],H),i.box(0,17,4,38,5,56,te),i.box(0,8,0,46,6,56,q),!!e){for(let a=-3;a<=3;a++)for(let n of ue)i.box(n*23.1,8,a*7.27,1.41,1.3,4.86,a===1?q:new dt(1.42,1.19,.77));for(let a of ue)i.tube(14*a,26,7,3.1,41,oe,8),i.box(14*a,19,5,6,8,48,Z);ye(i,()=>i.tube(-6,48,9,1.72,62,oe,8,[Math.PI/2,0,0])),i.beam([-11,18,10],[-6,56,9],1.51,te)}})}function ci(i,e){const a=new dt(1.79,1.21,.61);for(const n of ue){for(const[o,t,r,s,l]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])i.at(n*o,t,r,[-.05,n*.108,-n*.15],()=>{if(i.fair([[-s*.56,l*.34,-10,-1],[-s*.42,l*.85,-14,6],[-s*.25,l,-16,9],[s*.35,l*.96,-16,10],[s*.49,l*.72,-10,6],[s*.54,l*.24,-6,2]],(f,p)=>p===2?q:f===4?H:no,.439,e?12:8,1),i.box(0,8,2,l*1.32,4,s*.73,q),!e)return;const c=l===27?7:4,h=s*.71/c;for(let f=0;f<c;f++){let p=2+h*(f-.5*(c-1)),u=7+4*Math.cos(1.48*f+l);i.box(0,9+u*.25,p,l*1.17,u*.69,h*.86,f%3===0?H:q),pe(i,()=>i.box(-n*2,10+u*.57,p,l*.88,1.37,h*.74,f===2?te:Z,[0,0,n*.174]));for(let m of[-1,0,1])i.box(-n*2,11+u*.57,p+h*.204*m,l*.89,.91,.82,q,[0,0,n*.174]);i.box(l*n*.517,10+u*.28,p,1.41,u*.75,h*.671,f===2?a:oe)}for(const f of ue){i.tube(f*l*.73,8,0,1.14,s*.785,H,6),ye(i,()=>i.tube(f*l*.73,9,0,.66,s*.678,oe,6));for(let p=-1;p<=1;p++)i.box(f*l*.732,9,p*s*.25,3.24,3.04,2.8,Z)}});e&&i.at(n*124,48,185,[0,.072*n,0],()=>{for(let o=-2;o<=2;o++){const t=25*o;i.box(0,6,t,17,12,20,H),pe(i,()=>i.box(0,12.67,t,15,2,19,o===0?te:oe)),i.box(0,14,t,13,.91,14,q);for(let r=-2;r<=2;r++)i.box(0,15,t+r*2.65,11,1.6,1.28,Z)}ye(i,()=>i.tube(-n*9,12,0,1.19,138,Z,8))})}}const $e=14013381,T0=15855067,ae=2635338,Ge=11548966,ne=9869715,I=5857643,fe=1645342,W=4277321,Lt=12232588,nt=8660770,R0=13322542,Le=10118709,wt=14921041,Re=3623756,ht=(i,e,a)=>new dt(i,e,a),Mt=ht(16,2.31,.74),Xt=ht(2.12,9.6,21),et=ht(1.58,1.08,.7),Kt=ht(.94,1.52,1.98),we=[-1,1];function Ut(i,e,a,n,o,t){const r=(s,l,c,h)=>{for(let f=0;f<5;f++){const p=(m,d)=>[s+Math.sin(m)*d,l-Math.cos(m)*d],u=f*de/5;i.plate([p(u-.628,c*.4),p(u,c),p(u+.628,c*.4),[s,l]],n,n+.006*c,h)}};if(e){r(a,o,t,wt);for(let s=0;s<4;s++){const l=(s-1.5)*.61;r(a+t*1.48*Math.cos(l),o+t*1.48*Math.sin(l),t*.25,wt)}}else{i.tube(a,n-.05*t,o,1.16*t,.095*t,ae,20,[Math.PI/2,0,0]);for(const s of we)i.box(a+s*t*1.45,n-.04*t,o,1.64*t,.064*t,.81*t,T0),i.box(a+s*t*1.6,n-.015*t,o,1.3*t,.029*t,.29*t,Ge);r(a,o,t,T0)}}function so(i,e,a,n,o,t,r){const s=r?24:8;ii(i,e,a,n,o,t,r),i.at(e,a,n,[0,0,0],()=>{const l=(c,h)=>i.lathe(0,0,c.map(([f,p])=>[f*o,p*o]),h,s);if(i.coat(()=>l([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(c,h)=>c===1?Lt:h%3===0?I:W),xe.satin),r){for(let c=0;c<4;c++)i.tube(0,0,(-.95-c*.26)*o,1.21*o,.083*o,c===2?fe:ne,20);l([[-.047,1],[.05,.93],[.096,.79]],(c,h)=>h%2?W:I)}if(i.tube(0,0,o*.112,o*.801,o*.061,t?Mt:Xt,s),r){i.tube(0,0,o*.16,o*.692,o*.02,W,s),i.tube(0,0,o*.184,o*.631,o*.023,t?Mt:Xt,s);const c=t?ht(4.81,.533,.182):ht(.29,2.78,5.96);i.tube(0,0,o*.202,o*.561,o*.015,c,s),i.tube(0,0,o*.216,o*.432,o*.018,t?Mt:Xt,s);for(let h=0;h<14;h++){const f=h*de/14;i.box(Math.sin(f)*o*.603,Math.cos(f)*o*.603,o*.211,o*.039,o*.151,o*.04,h%2?c:I,[0,0,-f]),i.box(Math.sin(f)*o*.748,Math.cos(f)*o*.748,o*.174,o*.096,o*.209,o*.069,I,[0,0,-f])}}})}const ro=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function li(i,e){const a=new _t(5.4,811+i),n=e?20:8,o=e?2:1,t=i?Re:$e,r=i?wt:Ge;if(a.fair(i?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(s,l)=>s===0?r:l===2||l===6?i?nt:ae:t,.68,n,o),a.coat(()=>a.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(s,l)=>s<3?1319468:t,.95,n,o),xe.metal),e){for(const s of[-2.89,-.54])a.fair([[s,.844,.43,s<-1?1.46:1.563],[s+.128,.85,.44,s<-1?1.48:1.55]],W,.91,n,1);for(let s=0;s<7;s++)a.box(0,1.236-s*.077,1.16+.26*s,.68-.029*s,.076,.17,fe,[-.26,0,0])}for(const s of we){const l=(c,h,f,p=.2)=>a.plate(c.map(([u,m])=>[u*s,m]),h-p,h,f,e?.066:0);if(!i)a.at(0,.23,0,[0,0,-s*.061],()=>{l([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,t,.4),l([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,ae),l([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,r),l([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,ae),e&&(Ut(a,!1,s*6.22,.036,2.93,.38),l([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,ne),a.tube(7.77*s,0,2.78,.163,3.5,W,9))}),a.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(c=>[...c,0,1.86*s]),(c,h)=>c===2?r:h===2?ae:t,.81,n,o),a.at(2.18*s,.41,0,[0,0,s*.96],()=>{l([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,ae),l([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,r),e&&l([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,$e)});else if(l([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,nt,.61),a.fair([[-7.35,.065,.07,.22,0,s*5.31],[-4.9,.48,-.4,.66,0,s*4.7],[-1.8,1.14,-.99,1.45,0,s*4.17],[1.21,1.26,-1,1.55,0,s*4.17],[3.19,.99,-.7,1.15,0,s*4.17]],(c,h)=>c===0?wt:h===0||h===4?Re:c===3?Le:R0,.83,n,o),a.at(4.8*s,.26,0,[0,0,-s*.48],()=>{l([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Re,.34),l([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,R0)}),a.at(3.96*s,.75,0,[0,0,s*1.14],()=>{l([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,nt,.28),l([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,wt)}),e){Ut(a,!0,s*2.87,.32,-1,.43);for(let c=0;c<9;c++)a.box(s*4.17,1.566+c*.008,-1.49+c*.26,.86,.04,.157,fe)}if(e){a.tube(s*1.014,-.18,1.62,.22,4.39,W),a.box(s*1.16,.14,4.51,.21,.14,.18,Kt);for(let c=0;c<5;c++)a.tube(s*1.09,.063,2+c*.46,.274,.09,Lt)}}e&&ni(a,i);for(const[s,l,c,h]of ro[i])so(a,s,l,c,h,i,e);return a}const co=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function Ze(i,e,a,n,o,t,r,s,l,c){const h=i.rand,f=o>50,p=t/s;for(let u=0;u<s;u++){const m=u/s,d=a+t*m,g=f?1-.266*m-.043*Math.cos(u*4.7):1-.5*m,v=n+r*(f?.138*(m-.31):0),x=e+(f?.046*o*Math.sin(u*2.87):0);if(i.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([w,M,k])=>[v+w*r*g,o*M*g,d+k*p,d+p*(.837-k*.51),.237,x]),(w,M)=>M===0||M===4||M<0?W:l),i.box(x,d+p*.813,v,o*g*.817,p*.47,r*.714*g,fe),c&&f)for(const w of we){const M=x+w*o*g*.474;i.at(M,d+.76*p,v,[0,0,-w*.177],()=>{i.coat(()=>i.box(0,0,0,o*.067,p*.122,r*g*.48,ne),xe.satin),i.box(-w*.92,-.56,-.078*r*g,o*.081,p*.214,r*g*.175,ae);for(let k=-3;k<=3;k++){const b=k*r*g*.069;i.box(.025*w*o,-p*.396,b,1.84,p*.49,r*g*.041,k===2?Lt:W),k%2===0&&i.box(.042*w*o,-p*.312,b,1.46,.74,r*g*.032,k===-2?et:I)}})}if(c||u===s-1)for(const w of we)for(let M=-5;M<=5;M++)h()<.8&&i.box(x+w*o*g*(.491-.0022*Math.abs(M)),d+p*.5,v+r*g*M*.058,.96,1.21,r*g*.031,h()>.62?Kt:et)}i.box(e,a+t,n,o*.53,3,r*.48,l),f&&i.at(e,a+t,n,[0,0,0],()=>{const u=r*.067;if(i.fair([[-r*.409,o*.106,-5,.9],[-r*.286,o*.214,-6,u*.72],[-r*.115,o*.341,-4,u],[r*.159,o*.283,-3,u*.674],[r*.34,o*.246,-5,2.7]],(m,d)=>d===2?ne:d===6?ae:I,.451,c?12:8,1),!!c){for(const m of we){const d=r*.083;i.at(m*o*.308,0,.163*r,[.061,-m*.091,-m*.13],()=>{i.box(0,0,0,.11*o,7,r*.47,ae),i.coat(()=>i.barrel(0,1,[[-r*.285,.971],[-r*.204,o*.066],[r*.182,o*.066],[r*.22,1.87]],Lt,12),xe.satin);for(let g=0;g<8;g++)i.tube(0,1,r*(g*.043-.168),o*.069,1.68,g%4?fe:ne,9);i.hull([[-.181*r,2.67,1,d*.78],[-r*.088,2.63,1,d*1.27],[.081*r,2.06,1,d*.43]],W)});for(let g=0;g<4;g++){const v=-r*.37+g*r*.051;i.box(o*m*.113,u*(.383+g*.164),v,o*.196,2.57,r*.035,g%3?I:fe,[-.169,0,0])}}i.coat(()=>i.box(o*.103,u*.87,-r*.054,.17*o,4.5,r*.12,ne),xe.foil)}})}function xt(i,e,a,n,o,t){i.tube(e,a+o*.47,n,o*.025,o,t,6,[Math.PI/2,0,0]),i.tube(e,a+o,n,o*.014,o*.57,ne,6,[Math.PI/2,0,0]),i.box(e,a+o*1.27,n,1.28,.93,1.28,Mt),o>35&&(i.tube(e,a+o*.19,n,o*.075,o*.34,W,8,[Math.PI/2,0,0]),i.box(e,a+.69*o,n,o*.267,1.023,1.73,I),i.tube(e+.114*o,a+o*.72,n,.521,o*.19,ne,6,[Math.PI/2,0,0])),i.box(e,a+o*.79,n,o*.33,o*.033,o*.047,t)}function Ct(i,e,a,n,o,t,r,s,l){const c=i.rand,h=l?Re:ae;i.box(a,n,o,r,29,t,fe);for(let p=-1;p<=1;p++)i.coat(()=>i.tube(a+e*.5*r,n+p*8,o,3.51,t*.988,p===1?Lt:W,8),xe.metal);const f=s?Math.ceil(t/18):5;for(let p=0;p<f;p++){const u=t/f,m=o+u*(p+.5-f/2),d=c(.78,1.11),g=a+e*r*.46;if(i.box(g,n,m,d*r,29,u*.76,p%3?h:I),s){for(let v=0;v<5;v++){const x=c(1.3,7);i.coat(()=>i.box(g+e*d*r*.5,n+c(-14,14),m+c(-.37,.37)*u,x,c(1,8),c(1.8,7),[ne,I,fe,W][v%4]),v%4===0?xe.foil:xe.satin)}if(p%5!==4)for(let v=-1;v<=1;v++)i.box(g+e*d*r*.52,n+(p%2?6:-7),m+v*4,1.62,1.48,2.42,p%3?et:Kt)}}}function st(i,e,a,n,o,t,r,s,l){i.at(e,a,n,[o,0,0],()=>{i.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([h,f])=>[h*t,f*r]),-5,2.9,fe,.046);for(const h of we)i.box(h*t*.46,3.2,0,t*.098,1.93,r*.916,l);const c=Math.floor(r/5);for(let h=0;h<c;h++){const f=((h+.5)/c-.5)*r*.94;if(h%11<3)i.box(0,3.7,f,t*.71,1.96,3.72,h%2?I:W);else for(let p=-1;p<=1;p++){const u=i.rand(.78,4.16);i.box(p*.202*t,2.9+.5*u,f,t*.181,u,i.rand(1.1,4.6),i.rand()>.57?I:ae)}h%7===1&&i.box(.32*t,5.86,f,1.57,.72,2.48,et)}})}function hi(i,e){const a=i.rand;i.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(n,o)=>o===0||o===4?fe:o===2?ae:W);for(const n of we){const o=r=>r.map(([s,l])=>[s*n,l]),t=[[-623,11,7,24,0,23*n],[-544,24,11,39,0,38*n],[-330,34,16,49,0,48*n],[-113,44,17,59,0,65*n],[83,53,16,70,0,81*n],[247,54,12,67,0,81*n],[406,41,12,66,0,65*n],[510,33,12,49,0,58*n]];if(i.fair(t,(r,s)=>s===4||s===0?I:r===3||r===0?ae:r===2&&s===2?ne:$e,.324,e?20:8,e?2:1),i.fair(t.map(([r,s,l,c,h,f])=>[r,s,-c*.94,-l,h,f]),(r,s)=>r===3?Ge:s===6?I:ne,.38,10,1),i.plate(o([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,ae,.095),i.plate(o([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,$e,.11),i.plate(o([[115,127],[163,136],[163,221],[118,224]]),46,50,Ge,.05),i.plate(o([[114,244],[168,244],[165,251],[117,251]]),46,50,Ge),Ct(i,n,n*164,1,222,286,19,e,0),i.at(n*76,0,-252,[0,-n*.116,0],()=>Ct(i,n,13*n,0,0,383,17,e,0)),i.at(n*52,0,-495,[0,-n*.135,0],()=>Ct(i,n,7*n,0,0,125,13,e,0)),i.box(n*61,0,499,69,74,53,I),i.tube(n*134,-7,365,27,156,I,12),e){Ut(i,!1,138*n,48.28,301,10);for(let r=0;r<4;r++){const s=n*(48+r*7.6),l=48+r*5.21,c=-342+112*r;st(i,s,l,c,-.046,18+r,66+r*6,!0,ne)}for(let r=0;r<21;r++){const s=-350+r*19.4,l=48+r*.942,c=n*(27+r*.659);i.box(c,l+1.51,s,3.01,3.59,14.6,W,[-.046,0,0]),r%3===2&&i.box(c,l+3.64,s,1.48,.86,3.16,et)}st(i,92*n,68,134,.019,23,149,!0,ae),st(i,48*n,66,384,.037,19,92,!0,I);for(let r=0;r<6;r++){const s=57+r*44;i.hull([[s-12,5,34,58,.22,111*n],[s,7,36,72,.26,111*n],[s+18,5,35,68,.24,111*n]],r===2?Ge:I),i.box(111*n,70,s,6,4,3.1,ne)}for(let r=0;r<17;r++)i.box(n*124,50,7+r*6,23,3,4.1,r%2?W:fe),i.box(n*82,46,393+r*5.5,49-r*1.6,24,4.56,I,[.132,0,0]);for(let r=0;r<56;r++){const s=a(-478,352),l=n*(42+.059*(s+475)),c=42+Math.min(24,.043*(s+478));i.box(l+a(-12,12),c,s,a(3,13),a(1,10),a(4,18),Nt($e,a(.36,1)))}for(let r=0;r<4;r++)Ze(i,n*143,42,106+r*69,26,13,32,2,W,!1),xt(i,n*143,56,106+r*69,a(11,29),I)}}if(i.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],Ge),e)for(let n=0;n<150;n++){const o=-548+n*6.32,t=Math.min(29,10+(o+548)*.033),r=Math.min(67,26+.047*(o+548));for(const s of we)i.box(s*t,r+2,o,1.83,1.84,3,n%11?fe:Kt);n%12===0&&i.box(0,r+1.7,o,t*1.82,1.3,1.2,$e)}Ze(i,-60,62,259,91,60,234,4,ne,e),Ze(i,-63,121,299,61,43,96,3,$e,e),Ze(i,67,55,319,65,34,155,3,ae,e);for(const n of we)if(i.box(-60+n*38,93,265,24,7,137,ae),i.box(-60+n*47,98,265,3,8,126,ne),e)for(let o=0;o<16;o++){const t=209+o*7;i.box(-60+n*50,97,t,5,3,4,o%4===3?W:I),i.beam([-60+n*47,96,t],[-60+n*31,76,t],1.44,W)}if(xt(i,-64,157,309,58,I),xt(i,-49,121,220,49,I),e)for(let n=0;n<8;n++)xt(i,a(-83,-39),155,a(276,318),a(10,36),W)}function di(i,e){i.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(n,o)=>n===1?Le:o===2?nt:Re,.61,e?28:10,e?2:1);for(const n of we){const o=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],t=o.map(([r,s,l,c,h])=>[r,s,l,c,0,h*n]);i.fair(t.map(([r,s,l,c,h,f])=>[r,s*.918,l*.59,c*.51,h,f]),W,.42,10,1);for(const r of we)i.fair(t.map(([s,l,c,h,f,p])=>[s,l*.95,r>0?13:c*.97,r>0?h+12:-14,f,p]),(s,l)=>s===0||s===3?Le:l%4===2?s<7?nt:W:l%4===0?Re:s===8?I:ne,.55,e?24:8,e?2:1);i.hull([[-72,41,-34,36,.1,115*n],[93,98,-58,46,.3,109*n],[281,67,-49,39,.21,89*n]],Re),si(i,n,o,e),i.tube(116*n,0,267,39,105,W,12);for(let r=1;r<o.length-1;r++){const[s,l,c,h,f]=o[r],[p,u,,,m]=o[r+1],d=m+u-f-l,g=p-s;i.at(n*(f+l+d*.5-13),0,s+g*.5,[0,n*Math.atan2(d,g),0],()=>{Ct(i,n,0,0,0,Math.hypot(d,g)*.98,13,e,1)}),e&&(i.at(n*f,h+11,s,[0,0,0],()=>{for(let v=-2;v<=2;v++)i.box(v*5,0,2,3,9,21,v%2?I:Le)}),(r===3||r===6)&&Ze(i,f*n,h+4,s,41,17,66,3,Le,!0))}if(e){Ut(i,!0,n*244,98,-89,21),st(i,n*213,89,45,.086,29,114,!0,Le),st(i,n*246,92,-208,-.104,35,91,!0,Le),st(i,n*246,-78,-208,.104,33,64,!0,W);for(let r=0;r<9;r++){const s=-.85+r*.209,l=n*(106+Math.cos(s)*151),c=-92+Math.sin(s)*283,h=102-32*s*s;i.at(l,h,c,[0,-n*s*.6,0],()=>{i.at(0,-2,0,[0,.269*n,-.056*n],()=>{const f=38+10*Math.cos(r*1.739);i.fair([[-16,f*.24,-19,-5],[-8,f*.88,-24,2],[0,f,-25,5],[7,f*.83,-22,3],[19,f*.29,-26,-4]],(p,u)=>p===1?I:u===2?Re:W,.535,12,2),i.coat(()=>i.tube(0,3,0,2.16,f*1.87,r%3===0?Le:I,9,[0,Math.PI/2,0]),xe.satin);for(let p=-4;p<5;p++)i.box(p*f*.2,4.88,0,3.82,2.93,4.3,p===3?et:fe)})})}for(let r=0;r<9;r++)i.tube(n*142,58,51+13*r,5,71,r%3?I:W,8,[0,Math.PI*.5,0]),i.box(n*112,66,51+13*r,8,3,6,Mt)}}for(const n of we)i.at(0,0,0,[0,0,0],()=>{i.hull([[-452,4,-7,7,.18,107*n],[-340,22,-21,19,.34,182*n],[-190,28,-26,27,.17,187*n],[5,23,-33,39,.29,157*n]],(o,t)=>t===2?Le:t===6?I:Re)}),Ze(i,n*99,44,96,33,41,77,4,nt,e);const a=e?58:20;i.at(0,88,-14,[-Math.PI/2,0,0],()=>{i.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(n,o)=>n===1||n===6?Le:n===2||n===5?o%3===1?et:fe:n===8?ne:Re,a)}),ri(i,e),xt(i,0,182,-14,73,Le),Ze(i,0,65,173,81,36,132,4,I,e)}function fi(i,e){const a=new _t(72,i?182:641);i?di(a,e):(hi(a,e),ci(a,e)),ai(a,i,e);for(const[n,o,t,r]of co[i])so(a,n,o,t,r,i,e);return a}function pi(){const i=new J0(y(),13),e=new G,a=new zo;return{set(n,o){e.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(o.matrixWorld),a.setFromProjectionMatrix(e,n.coordinateSystem,n.reversedDepth)},visible(n){return i.center.copy(n),a.intersectsSphere(i)}}}function ui(i,e,a,n,o,t,r,s){const l=new St,c=n.shadowSize,h=We(c,2670,10500,o),f=Array.from({length:6},()=>new h0(0,0,0,0)),p={...a.shared,silhouette:{value:h.map},fleetLight:{value:new G},pitch:{value:1/c},shadowPixel:{value:.98*5340/c},bursts:{value:f}},u=ti(e,o,i,r,p),m=Gt(p,!0),d=Gt(p),g=Gt(p,!1,!0),v=new DataView(s);let x=0;const w=(C,E,he=!0)=>{const z=C.mesh(new St,E).geometry;if(he){const D=v.getUint32(x,!0);if(D!==z.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const re=new Uint8Array(s,x+4,D);z.setAttribute("access",new l0(re,1,!0)),x+=D+4}return z},M=[0,1].map(C=>[!1,!0].map(E=>w(fi(C,E),m).scale(1,C?.565:.67,1))),k=[0,1].map(C=>[!1,!0].map(E=>{const he=E?g:d,z=new d0(w(li(C,E),he),he,112);return E&&u.add(z),z.instanceMatrix.setUsage(kt),z.frustumCulled=!1,i.add(z),z})),b=new _t(2);b.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),b.box(-.21,.12,-.06,.31,.25,1.18,2435116);const S=new d0(w(b,d,!1),d,470);S.frustumCulled=!1,S.instanceMatrix.setUsage(kt),i.add(S);const L=Me(718),A=new B,V=y(),R=y(),T=Array.from({length:80},()=>({r:L(.18,1.24),speed:L(.34,1.1),dir:y(L(-1,1),L(-1,1),L(-1,1)).normalize(),spin:y(L(-1,1),L(-1,1),L(-1,1)).normalize()}));function _(C){S.count=0;for(const E of C.blasts){if(!E.live||E.kind||E.p.distanceToSquared(C.pilot.p)>1650**2)continue;const he=E.age/E.ttl;for(let z=0;z<10&&S.count<470;z++){const D=T[(z+Math.floor(E.seed))%T.length];R.copy(E.p).addScaledVector(D.dir,(.08+2.86*he*D.speed)*E.size),A.setFromAxisAngle(D.spin,E.age*(1+D.r*5)+E.seed),V.setScalar(D.r*(1-Y.smoothstep(he,.67,1))),S.setMatrixAt(S.count++,N.compose(R,A,V))}}S.instanceMatrix.needsUpdate=!0}for(const C of t){const E=new Vt(M[C.side][+(C.p.length()<3500)],m);E.matrix.copy(C.transform),E.matrixAutoUpdate=!1,E.castShadow=!0,l.add(E),C.mesh=E}h.draw(e,l,y(0,0,-1125),r);const U=oi(l);i.add(l);const N=new G,Se=y(1,1,1),P=y(),F=[],j=new jt(y(),r),O=new jt;function J(C){j.origin.copy(C);for(const E of t)if(!(j.distanceSqToPoint(E.p)>E.radius*E.radius)&&(O.copy(j).applyMatrix4(E.inv),E.mesh.geometry.boundsTree.raycastFirst(O,rt)))return!0;return!1}const tt=pi();function Te(C,E){tt.set(E,i),_(C),p.fleetLight.value.copy(i.matrixWorld).invert().premultiply(h.matrix);for(const z of k)for(const D of z)D.count=0;const he=Math.min(520,119*E.projectionMatrix.elements[5])**2;u.begin();for(const z of C.craft)if(!z.death){const D=z.p.distanceToSquared(C.pilot.p)<he&&tt.visible(z.p),re=k[z.side][Number(D)];re.material===g&&u.assign(z,re.count),re.setMatrixAt(re.count++,N.compose(z.p,z.q,Se))}u.draw();for(const z of k)for(const D of z)D.instanceMatrix.clearUpdateRanges(),D.count&&(D.instanceMatrix.addUpdateRange(0,D.count*16),D.instanceMatrix.needsUpdate=!0);for(const z of t)z.mesh.geometry=M[z.side][+(C.pilot.p.distanceToSquared(z.p)<3500**2)];F.length=0;for(const z of C.blasts)z.live&&(z.energy=z.size*z.size*Math.exp(-4*z.age/z.ttl),z.power=z.energy/(100+z.p.distanceToSquared(C.pilot.p)),F.push(z));F.sort((z,D)=>D.power-z.power);for(let z=0;z<f.length;z++){const D=F[z];if(!D){f[z].w=0;continue}P.copy(D.p).applyMatrix4(i.matrixWorld),f[z].set(P.x,P.y,P.z,D.energy*1.61)}a.shared.flashLight.value.copy(f[0]),a.shared.occlusion.value=J(C.pilot.p)?.052:1,P.set((C.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(C.pilot.q).applyQuaternion(i.quaternion),a.shared.ionLight.value.set(P.x,P.y,P.z,C.flash*136)}return{update:Te,clearance:U}}const mi=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec3 start,stop;
attribute vec4 style;
varying vec4 info;
varying vec2 st;
varying float strength;
void main(){
  vec3 a=(modelViewMatrix*vec4(start,1.)).xyz;
  vec3 b=(modelViewMatrix*vec4(stop,1.)).xyz;
  info=style;
  st=position.xy;
  float w=style.x;
  float footprint=max(.001,-a.z*.00243);
  float width=max(footprint*mix(1.,.54,step(.5,style.y)),w);
  strength=min(1.,w/width);
  vec3 p=a;
  if(style.y<.5){
    if(a.z>=-.21&&b.z<-.21)a=mix(a,b,(-.21-a.z)/(b.z-a.z));
    if(b.z>=-.21&&a.z<-.21)b=mix(b,a,(-.21-b.z)/(a.z-b.z));
    vec2 delta=b.xy/max(.1,-b.z)-a.xy/max(.1,-a.z);
    vec2 axis=delta/max(.0000001,length(delta));
    p=mix(a,b,.5+.5*st.y);
    p.xy+=width*vec2(-axis.y,axis.x)*st.x;
  }else p.xy+=st*width;
  gl_Position=projectionMatrix*vec4(p,1.);
  #include <logdepthbuf_vertex>
}`,gi=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec4 info;
varying vec2 st;
varying float strength;
uniform sampler2D noise;
void main(){
  #include <logdepthbuf_fragment>
  float k=info.y;
  // Convolve the narrow core with a one-pixel box. Without this, long
  // diagonal arcs break into dots as the line falls between pixel centres.
  float pixel=fwidth(st.x);
  float variance=pixel*pixel/6.;
  vec3 tint=info.z<.5?vec3(.114,.552,1.):info.z<1.5?vec3(1.,.048,.068):vec3(1.,.32,.047);
  if(k<.5){
    float x=st.x*st.x, y=st.y;
    float l=(1.-smoothstep(.62,1.,abs(y)))*(.74-.26*y);
    vec3 k3=vec3(6.,43.,161.);
    vec3 integral=1./(1.+k3*variance);
    vec3 lobes=exp(-x*k3*integral)*sqrt(integral);
    vec3 c=tint*(lobes.x*.78+lobes.y*5.2)+vec3(1.,.7,.43)*lobes.z*.72;
    gl_FragColor=vec4(c*l*strength*info.w,1.);
  }else if(k<1.5){
    float r=length(st);
    float h=exp(-r*6.)*.29+exp(-r*r*27.)*.79;
    vec3 c=tint*(h+exp(-r*r*123.)*3.3)+vec3(.98,.98,1.)*exp(-r*r*213.)*4.;
    gl_FragColor=vec4(c*strength*info.w*(1.-smoothstep(.65,1.,r)),1.);
  }else{
    float age=info.z,r=length(st);
    vec2 uv=st*(.29-.08*age)+info.w;
    vec4 grit=texture2D(noise,uv*.58+vec2(-.015,.024)*age);
    vec4 f=texture2D(noise,uv*1.14+.066*grit.rg-.059*age);
    float edge=.35*grit.g+.34*f.b+.2*f.a+.11*grit.r;
    float fuel=(1.-r)*.69+edge-.414;
    float alpha=smoothstep(.18,.43,fuel)*(1.-smoothstep(.38,1.,age))*(1.-smoothstep(.7,1.,r));
    float heat=max(0.,fuel-age*.97);
    vec3 c=vec3(.014,.013,.018)*(1.+2.*grit.r+f.g)+
      vec3(3.4,1.11,.072)*heat*heat+vec3(5.,.31,.002)*heat+
      vec3(17.,12.,7.)*pow(heat,4.);
    gl_FragColor=vec4(c,alpha);
  }
}`;function D0(i,e,a,n){const o=new Ao(2,2),t=new Lo;t.setIndex(o.index),t.setAttribute("position",o.getAttribute("position"));const r=(u,m)=>{const d=new Z0(new Float32Array(n*m),m);return t.setAttribute(u,d),d.setUsage(kt)},s=r("start",3),l=r("stop",3),c=r("style",4),h=new Bt({vertexShader:mi,fragmentShader:gi,uniforms:{noise:{value:e}},transparent:!0,depthWrite:!1,blending:a?Vo:To,side:rt,forceSinglePass:!0}),f=new Vt(t,h);f.frustumCulled=!1,f.renderOrder=a?3:4,i.add(f);let p=0;return{add(u,m,d,g,v,x){p>=n||(s.setXYZ(p,u.x,u.y,u.z),l.setXYZ(p,m.x,m.y,m.z),c.setXYZW(p,d,g,v,x),p++)},submit(){t.instanceCount=p;for(const u of[s,l,c])u.clearUpdateRanges(),p&&u.addUpdateRange(0,p*u.itemSize),u.needsUpdate=!0;p=0}}}function vi(i,e,a){const n=D0(i,e,!1,3200),o=D0(i,e,!0,370),t=y(),r=y(),s=y(),l=y(),c=Me(514),h=Array.from({length:97},()=>y(c(-1,1),c(-1,1),c(-1,1)).normalize().multiplyScalar(c(.21,1))),f=[];for(const p of a)for(const[u,m,d,g]of co[p.side])f.push({p:y(u,m*(p.side?.565:.67),d+4).applyMatrix4(p.transform),size:g*p.scale*3.6,side:p.side});return function(u){const m=u.pilot.p;for(const d of f)n.add(d.p,d.p,d.size,1,d.side,.81);for(const d of u.craft){if(d.death)continue;const g=m.distanceTo(d.p),v=l.subVectors(m,d.p).normalize().dot(s.set(0,0,1).applyQuaternion(d.q));if(!(v<-.23))for(const[x,w,M,k]of ro[d.side]){t.set(x,w,M+.25).applyQuaternion(d.q).add(d.p),r.set(x,w,M+2.3).applyQuaternion(d.q).add(d.p);const b=Math.max(k*(d.side?3.34:4.11),Math.min(10,g*.006));n.add(t,t,b,1,d.side,(d.side?.41:.52)+v*.29),g<360&&n.add(t,r,k*2.01,0,d.side,.3)}}for(const d of u.pulses)if(d.live){const g=d.p.distanceTo(m),v=d.large?4.41:d.player?.57:1.041,x=d.large?.063:d.player?.013:.023;l.copy(d.velocity),u.inheritMotion&&d.owner.velocity&&l.sub(d.owner.velocity),r.copy(d.p).addScaledVector(l,-Math.min(x,d.age+.002)),n.add(d.p,r,v+g*.00118,0,d.side,d.large?.81:d.player?1.4:.81),g<860&&n.add(d.p,d.p,v*2.8,1,d.side,.43)}u.flash>0&&(t.set(u.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(u.pilot.q).add(m),n.add(t,t,1.9,1,0,u.flash*32));for(const d of u.blasts)if(d.live){const g=d.age/d.ttl,v=d.p.distanceTo(m),x=d.size*(.15+.98*Math.sqrt(g)),w=Math.exp(-g*6.8),M=Y.smoothstep(v/d.size,1.7,8);if(n.add(d.p,d.p,d.size*(1.42+M*1.03+w),1,2,(.067+M*.363)*w),!d.kind){o.add(d.p,d.p,x,2,g,d.seed);for(let b=1;b<=3;b++)s.copy(h[(b*31+Math.floor(d.seed))%h.length]),t.copy(d.p).addScaledVector(s,x*.83),o.add(t,t,x*(.33+b*.12),2,Math.min(1,g+b*.043),d.seed+b*3)}const k=v>2500?3:v>860?11:31;if(g<.79)for(let b=0;b<k;b++)s.copy(h[(b+Math.floor(d.seed))%h.length]),t.copy(d.p).addScaledVector(s,d.size*(.16+3.37*g)),r.copy(t).addScaledVector(s,-d.size*.24),n.add(t,r,Math.max(.082,d.size*.013),0,2,Math.exp(-g*3.1))}n.submit(),o.submit()}}const ee=Y.clamp,se=(i,e)=>1-Math.exp(-i*e),bi=new B().setFromEuler(new u0(.274,-.455,.035,"YXZ")),E0=new B,Zt=new B,Oe=y(),ve=y(),at=y(),ce=y(),xi=314,yi=586,ea=964,wi=1048;function lo(i,e,a){return e.throttleAxis&&(i.lever=ee(i.lever+e.thrust*a*.86,0,1)),e.brake&&(i.lever=0),i.jet=!!(e.throttleAxis&&i.air>.146),i.airbrake=!!(i.jet&&(e.drift||e.brake)),i.drifting=!!(!i.jet&&e.drift&&!e.brake),e.throttleAxis&&i.assist?i.lever:e.thrust}function ho(i,e,a,n,o){const t=Math.sin(a),r=Math.cos(a),s=(t*.98*Y.smoothstep(n,60,290)+e.yaw*.185)*o,l=e.yaw*1.31-a;return i.set(e.pitch*1.46*o+t*s,r*s-e.x*.43*o,e.roll?e.roll*2.56:ee(Math.atan2(Math.sin(l),Math.cos(l))*5.9,-3.4,3.4))}function Jt(i,e,a,n,o,t=!1){const r=Math.min(n*.43,o*.413),s=Math.hypot(e,a),l=Math.max(0,(s/r-.066)/.934),h=(t?.74*Math.tanh(l*(.39+.35*l)/.74):Math.min(1,l*(.39+.61*l)))/Math.max(.001,s);i.dx=e*h,i.dy=a*h}class ta{constructor(e){this.world=e,this.up=y(),this.position=y(),this.orientation=new B,this.velocity=y(),this.spin=y(),this.vector=y(),this.angular=y(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(bi),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=this.lever=0,this.jet=this.airbrake=this.drifting=!1,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(e,a,n){this.world&&(a=this.world.drive(this,a,e));const{position:o,orientation:t,velocity:r,spin:s}=this,{pitch:l,yaw:c,roll:h,brake:f}=a,p=lo(this,a,e),u=this.jet?0:a.x,m=this.jet?0:a.y,d=a.boost&&!this.drifting&&!this.airbrake,g=this.guided?1:2;(u||m||p||l||c||h||d)&&(this.departed=!0,this.lens&&(u||m||p||d)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+e*20)),this.jolt*=Math.exp(-5*e);const v=d&&!f?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*e)+Math.max(0,v-this.boost)*e*15),this.boost+=(v-this.boost)*se(v?7.1:4.8,e);const x=1/(1+Math.max(0,r.length()/g-445)*49e-5);Oe.set(l*1.028*x,c*1.01*x,h*1.81*Math.sqrt(x));const w=a.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(w){const A=Y.smoothstep(this.air,.009,.37);at.copy(this.up).applyQuaternion(Zt.copy(t).invert());const V=A*Y.smoothstep(Math.hypot(at.x,at.y),.12,.52),R=Math.atan2(at.x,at.y)-this.bank,T=this.bank+V*Math.atan2(Math.sin(R),Math.cos(R));!h&&V>0&&(this.bank=Math.atan2(Math.sin(T),Math.cos(T)));const _=(this.battle?1.45:1.1)*x*(1-.32*A),U=l*_+V*(1-Y.smoothstep(Math.abs(l),0,.21))*ee(at.z*1.16,-.57,.57),N=c*_,P=ee(c*(1.57-.58*A)-u*(.47-.16*A),-1.49,1.49)-T,F=h?h*2.18:ee(Math.atan2(Math.sin(P),Math.cos(P))*4.56,-2.86,2.86);Oe.set(Math.cos(this.bank)*U+Math.sin(this.bank)*N,Math.cos(this.bank)*N-Math.sin(this.bank)*U,F),this.jet&&ho(Oe,a,T,r.length(),x)}this.angular.subVectors(Oe,s).clampScalar(-1,1),s.lerp(Oe,se(f?13:8.85,e)),w&&!h?this.bank=ee(this.bank+s.z*e,-Math.PI,Math.PI):this.bank=0;const M=s.length();if(M>1e-5&&(E0.setFromAxisAngle(Oe.copy(s).divideScalar(M),M*e),t.multiply(E0).normalize()),w){const A=Math.cos(s.z*e),V=Math.sin(s.z*e);s.set(A*s.x+V*s.y,A*s.y-V*s.x,s.z)}const k=d?1:this.airbrake?Math.min(p,.32):p,b=this.guided?157:this.battle?yi:xi;if(Zt.copy(t).invert(),ve.copy(r).applyQuaternion(Zt),ce.set(u,m,-k).clampLength(0,1),f)ce.copy(ve).multiplyScalar(-4.25).clampLength(0,179*g);else if(this.drifting)ce.setScalar(0);else if(this.assist||this.guided){const A=this.battle?113+Math.min(490,1.29*Math.abs(ve.z)):g*65+Math.min(g*430,(this.guided?.62:1.07)*Math.abs(ve.z)),V=this.guided?0:e,R=2.24,T=(u*68-ve.x-s.y*ve.z*V)*R+s.y*ve.z,_=(m*68-ve.y+s.x*ve.z*V)*R-s.x*ve.z,U=Math.min(1,A/Math.max(.001,Math.hypot(T,_)));ce.x=T*U,ce.y=_*U,ce.z=ee((ce.z*(k<0?92:b+(482*g-b+(this.guided?5480:4998)*this.travel)*this.boost)-ve.z)*1.28,-g*((this.battle?149:76)+115*this.boost+74*this.kick),g*(this.battle?131:76)+154*this.travel)}else ce.x*=48,ce.y*=48,ce.z*=g*(61+125*this.boost+54*this.kick);this.vector.lerp(Oe.set(ce.x/57,ce.y/57,ce.z/180).clampScalar(-1,1),se(13,e));const S=this.drifting?0:ee(-ce.z/(103*g)+Math.max(0,-ve.z)*.00182,0,1.24);this.throttle+=(S-this.throttle)*se(S>this.throttle?9.4:5.4,e),r.addScaledVector(ce.applyQuaternion(t),e),this.world?.atmosphere(this,e);const L=this.guided?524+5610*this.travel:wi+5086*this.travel;r.lengthSq()>L*L&&r.setLength(L),r.lengthSq()<1e-4&&r.setScalar(0),o.addScaledVector(r,e),this.range<2e4&&n?.(this),this.world?.contact(this)}}function oa(i,e,a){const n=new Set,o={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},t={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0,pointer:null},r=new Rt,s=new Rt;function l(){const{x:b,y:S}=s;t.pointer=b<0||S<0||b>=innerWidth||S>=innerHeight?null:r.set(2*b/innerWidth-1,1-2*S/innerHeight)}function c(b){if(b.pointerType==="touch"){t.pointer=null;return}s.set(b.clientX,b.clientY),l()}window.addEventListener("resize",()=>{t.pointer&&l()});const h=new Rt;let f=0,p=0;const u=new Rt;let m=!1;const d=b=>Number(n.has(b)),g=()=>{n.clear(),m=!1,f=p=0,Object.assign(t,{drag:!1,orbit:!1,dx:0,dy:0})},v={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyF:"regroup",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",b=>{b.ctrlKey||b.metaKey||b.altKey||b.target.tagName==="BUTTON"&&["Space","Enter"].includes(b.code)||((v[b.code]||b.code.startsWith("Arrow")||["Space","PageUp","PageDown"].includes(b.code))&&b.preventDefault(),!b.repeat&&(n.add(b.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","PageUp","PageDown","Space","ShiftLeft","ShiftRight"].includes(b.code)||b.code.startsWith("Arrow"))&&e("takeover"),v[b.code]&&e(v[b.code])))}),window.addEventListener("keyup",b=>n.delete(b.code)),window.addEventListener("blur",()=>{t.pointer=null,g()}),i.addEventListener("contextmenu",b=>b.preventDefault());const x=()=>{t.dx=t.dy=0};i.addEventListener("pointerleave",()=>{t.drag||(t.pointer=null,x())}),i.addEventListener("pointerenter",b=>{c(b),m=!!b.relatedTarget?.closest?.("button,#panel"),m&&(u.set(b.clientX,b.clientY),x())}),i.addEventListener("pointerdown",b=>{!b.isPrimary&&b.pointerType!=="touch"||(m=!1,i.setPointerCapture(b.pointerId),c(b),t.orbit=b.button!==0||b.altKey,t.orbit||(e("takeover"),b.pointerType!=="touch"&&(Jt(t,b.clientX-innerWidth*.5,b.clientY-innerHeight*.5,innerWidth,innerHeight,a.battle),n.add("Primary"))),t.orbit&&x(),t.drag=!0,h.set(b.clientX,b.clientY))}),i.addEventListener("pointermove",b=>{if(!t.drag&&b.pointerType==="touch"||t.drag&&!i.hasPointerCapture(b.pointerId))return;c(b);const S=b.clientX-h.x,L=b.clientY-h.y;if(t.orbit)t.yaw-=S*.0062,t.pitch=ee(t.pitch-L*.0062,-1.48,1.48),h.set(b.clientX,b.clientY);else if(b.pointerType==="touch")t.dx=ee(S/134,-1,1),t.dy=ee(L/134,-1,1);else{const A=b.clientX-innerWidth*.5,V=b.clientY-innerHeight*.5;if(m){const R=Math.hypot(b.clientX-u.x,b.clientY-u.y);if(R<64){const T=Y.smoothstep(R,7,64);Jt(t,A*T,V*T,innerWidth,innerHeight,a.battle);return}}m=!1,Jt(t,A,V,innerWidth,innerHeight,a.battle)}}),i.addEventListener("pointerup",()=>n.delete("Primary")),i.addEventListener("pointercancel",()=>{n.delete("Primary"),t.pointer=null,x()}),i.addEventListener("lostpointercapture",b=>{n.delete("Primary"),(t.orbit||b.pointerType==="touch")&&x(),t.drag=t.orbit=!1}),i.addEventListener("wheel",b=>{b.preventDefault(),t.zoom=ee(t.zoom*Math.exp(b.deltaY*(t.zoom<.64?.00149:72e-5)),t.minZoom??(t.inspection?.035:.64),1.75)},{passive:!1});const w=document.querySelector("#pad"),M=b=>{const S=w.getBoundingClientRect();f=ee((b.clientX-S.left-S.width/2)/37,-1,1),p=ee((S.top+S.height/2-b.clientY)/37,-1,1),w.firstElementChild.style.transform="translate("+f*33+"px,"+-p*33+"px)"};w.addEventListener("pointerdown",b=>{e("takeover"),w.setPointerCapture(b.pointerId),M(b)}),w.addEventListener("pointermove",b=>{w.hasPointerCapture(b.pointerId)&&M(b)}),w.addEventListener("lostpointercapture",()=>{f=p=0,w.firstElementChild.style.transform="none"});for(const b of document.querySelectorAll("[data-hold]"))b.addEventListener("pointerdown",S=>{e("takeover"),b.setPointerCapture(S.pointerId),n.add(b.dataset.hold)}),b.addEventListener("lostpointercapture",()=>n.delete(b.dataset.hold));function k(b){const S=o;return S.pointer=t.orbit?null:t.pointer,S.coordinated=!0,S.firing=!!d("Primary"),S.throttleAxis=!0,S.x=d("KeyE")-d("KeyQ"),S.y=d("PageUp")-d("PageDown"),S.thrust=p||d("KeyW")-d("KeyS"),S.roll=-f||d("KeyA")-d("KeyD"),S.mouse=!(d("ArrowUp")||d("ArrowDown")||d("ArrowLeft")||d("ArrowRight")),S.pitch=d("ArrowUp")-d("ArrowDown")||-t.dy,S.yaw=d("ArrowLeft")-d("ArrowRight")||-t.dx,S.drift=!!(d("ShiftLeft")||d("ShiftRight")),S.boost=!!d("Space")&&!S.drift,S.brake=!!d("KeyX"),t.orbit||(t.yaw=Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw))*Math.exp(-5*b),t.pitch*=Math.exp(-5*b)),S}return{read:k,look:t,reset:g,neutral:x}}const{lerp:Xe,smoothstep:Pe}=Y,Dt=i=>Math.atan2(Math.sin(i),Math.cos(i)),mt=y(),Mi=y(),Be=y(),e0=y(),F0=y(),Ne=y(),Si=new B,P0=new B,fo=.93;function ki(i){const e=Pe(i,3200,16800)*(1-Pe(i,28400,39900));return(Xe(536,1350,Pe(i,450,5100))+e*3020)*Xe(1.49,1.65,Pe(i,8400,17400))}function Ht(i){return ki(i)*fo}function zi(i,e,a){const{orientation:n,velocity:o,spin:t}=i,r=Pe(i.air,.052,.24),s=lo(i,a,e),l=i.jet,c=Number(a.boost&&!i.airbrake&&!i.drifting&&!a.brake);i.jolt*=Math.exp(-5*e),i.kick=i.kick*Math.exp(-5.6*e)+Math.max(0,c-i.boost)*e*15,i.boost+=(c-i.boost)*se(c?8:6,e);const h=o.length(),f=1/(1+Math.max(0,h-1020)*61e-5),{yaw:p,pitch:u,roll:m,x:d,y:g}=a;mt.copy(i.up).applyQuaternion(P0.copy(n).invert());const v=r*Pe(Math.hypot(mt.x,mt.y),.1,.42),x=Dt(i.bank+v*Dt(Math.atan2(mt.x,mt.y)-i.bank)),w=Math.cos(x),M=Math.sin(x),k=ee(p*(a.mouse?1.08:1.31)-d*.26,-1.35,1.35),b=m?m*3.15:ee(Dt(k-x)*5.9,-3.4,3.4),S=(i.drifting?2.33:1.54)*f,L=Pe(h,60,290);Be.set((w*u+M*p)*S,(w*p-M*u)*S,b).lerp(ho(Mi,a,x,h,f),r),i.angular.subVectors(Be,t).clampScalar(-1,1);const A=Xe(12.8,8.65,r);if(a.mouse){const F=Math.hypot(p,u),j=1-Pe(F,.01,.15),O=se(Xe(A-4.7*Pe(F,.16,.66)*(1-.72*r),22,j),e);t.x+=(Be.x-t.x)*O,t.y+=(Be.y-t.y)*O;const J=m?Be.z:ee(Be.z,-2.32,2.32);t.z+=(J-t.z)*se(m?A:10.35,e)}else t.lerp(Be,se(A,e));const V=t.length();V>1e-6&&n.multiply(Si.setFromAxisAngle(F0.copy(t).divideScalar(V),V*e)).normalize(),i.bank=m&&!l?0:Dt(x+t.z*e);const R=t.z*e*(1-r);t.set(Math.cos(R)*t.x+Math.sin(R)*t.y,Math.cos(R)*t.y-Math.sin(R)*t.x,t.z);const T=Ht(i.altitude),_=Xe(s,1/fo,i.boost),U=a.brake?0:i.airbrake?Math.min(.37,s)*T:T*_;if(!i.drifting){const F=a.brake?4.35:i.airbrake?2.2:c?3.48:h>U?2.78:2.21;Ne.set((1-r)*d*128,(1-r)*g*128,-U).applyQuaternion(n);const j=Xe(h,Ne.length(),se(F,e));Ne.lengthSq()===0&&Ne.copy(o),Ne.setLength(j),o.lerp(Ne,se(Xe(10.8,6.7,r),e)),o.dot(Ne)>0&&o.lengthSq()>.36*j*j&&o.setLength(j),l&&o.addScaledVector(i.up,-12.1*(1-L)*e),!l&&o.length()<.05&&U===0&&o.setScalar(0)}i.position.addScaledVector(o,e),i.world.contact(i);const N=o.length();i.drag=Math.max(0,(h-N)/e);const Se=Math.min(1,Math.sqrt(i.air)*(N/4110)**3*4.2);i.heat+=(Se-i.heat)*se(Se>i.heat?1.65:.65,e);const P=i.drifting||i.airbrake?0:ee(.94*_+(N-h)/(e*1350),0,1.24);i.throttle+=(P-i.throttle)*se(8,e),e0.copy(o).applyQuaternion(P0.copy(n).invert()),i.vector.lerp(F0.set(e0.x/165,e0.y/145,(h-N)/(e*570)).clampScalar(-1,1),se(9,e))}function po(){const i=[],e=(n,o,t,r,s,l,c,h)=>{const f=y(o,t,r),p=new B().setFromEuler(new u0(l,s,c,"YXZ")),u=new G().compose(f,p,y().setScalar(h)),m={p:f,q:p,scale:h,transform:u,side:n,inv:u.clone().invert(),radius:h*(n?530:665)};return i.push(m),m};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const a=Me(322);for(let n=0;n<38;n++){const o=a(4900,11100),t=n<23?a(-.99,.99):a(1.05,5.3);e(n%2,o*Math.sin(t),o*a(-.665,.33),-o*Math.cos(t),a(-3,3),a(-.55,.55),a(-.7,.7),a(.56,1.38))}return i}function Ai(i){const e=[];for(const a of i){if(a.p.length()>5600)continue;const n=(o,t,r,s,l,c)=>{const h=y(o,t,r).applyMatrix4(a.transform),f=y(s,l,c).multiplyScalar(a.scale);e.push({p:h,q:a.q,inverse:a.q.clone().invert(),radius:f,reach:Math.max(s,l,c)*a.scale})};if(a.side){n(0,0,30,318,105,368);for(const o of[-1,1])n(o*172,0,-113,123,78,368)}else n(0,0,-120,109,65,531),n(0,3,288,175,81,326),n(-62,80,267,58,112,158)}return e}const uo=[[-31351,114938,65257],[-9880,13600,2160],[-9480,11650,1305],[-9220,10250,670],[-8960,9300,313],[-8740,8510,151],[-8490,7770,121],[-7340,7410,124],[-6040,7040,139],[-4800,6410,108],[-4150,5500,87],[-3340,4800,103],[-2120,4160,152],[-1550,3260,110],[-1420,2070,81],[-930,1120,96],[-515,220,109],[-620,-890,133],[-1580,-1690,124],[-2830,-2500,158],[-3660,-3150,194],[-4560,-3780,176],[-5650,-4510,180],[-6010,-5460,260],[-6520,-6110,465],[-7650,-7110,1040],[-9030,-8620,2080],[-12300,-11400,5150],[-17200,-16100,8950]],mo=[...uo[0],0,0,0,0,-.21,2.4071,-.1107,.93,1.13,-.28];mo[1]+=Ye;const Li=6400,{clamp:Vi,lerp:t0,smoothstep:Ti}=Y;function Et(){return{p:y(),right:y(),up:y(),forward:y(),h:0}}function Ri(i){const e=uo.map(([b,S,L])=>io(b,S+Ye,L)),a=e[0],n=e[1];e.splice(1,0,...[.13,.35,.6,.78,.91,.955,.976].map(b=>y().lerpVectors(a,n,b)));const o=new Y0(e);o.arcLengthDivisions=16384;const t=o.getLength(),r=Math.ceil(t/10),s=t/r,l=o.getPointAt(Li/t),c=new B().setFromRotationMatrix(new G().lookAt(e[0],l,y().subVectors(e[0],yt))),h=c.clone().invert(),f=o.getSpacedPoints(r),p=f.map(b=>b.distanceTo(yt)-Ce),u=y().subVectors(yt,l).applyQuaternion(h);for(const b of f)b.sub(l).applyQuaternion(h);const m=f.map((b,S)=>y().subVectors(f[Math.min(S+6,r)],f[Math.max(S-6,0)]).normalize()),d=y(),g=y(),v=M0(),x=[-1,1].map(b=>{const S=new Float32Array(r+1).fill(400);if(!i)return S;for(let L=0;L<=r;L++)if(!(p[L]>780)){g.crossVectors(m[L],d.subVectors(f[L],u)).normalize();for(let A=116;A<=388;A+=12)if(d.copy(f[L]).addScaledVector(g,b*A).applyQuaternion(c).add(l),S0(d,v),v.height-Math.max(0,ao(i,v.x,v.y))<76){S[L]=Math.max(60,A-47);break}}for(let L=r;L>0;L--)S[L-1]=Math.min(S[L-1],S[L]+2.1);for(let L=0;L<r;L++)S[L+1]=Math.min(S[L+1],S[L]+1.6);return S});function w(b,S){const L=Vi(b/s,0,r),A=Math.min(r-1,Math.floor(L)),V=L-A;return S.h=t0(p[A],p[A+1],V),S.port=t0(x[0][A],x[0][A+1],V),S.starboard=t0(x[1][A],x[1][A+1],V),S.p.lerpVectors(f[A],f[A+1],V),S.forward.lerpVectors(m[A],m[A+1],V).normalize(),S.up.subVectors(S.p,u),S.right.crossVectors(S.forward,S.up).normalize(),S.up.crossVectors(S.right,S.forward),S}function M(b,S){return Ht(S)}const k=f.findIndex((b,S)=>S>r*.6&&p[S]>1760&&p[S-1]<=1760)*s;return{rotation:c,inverse:h,origin:l,sample:w,speed:M,finish:k,length:t,base:u}}function Di(){const i=po();for(const e of i){const a=Math.hypot(e.p.x,e.p.y),n=408+e.radius+Ti(-e.p.z,5800,10800)*470;a<n&&(e.p.x*=n/a,e.p.y*=n/a),e.p.z>2700&&(e.p.z=2700-(e.p.z-2700)*.76),e.transform.setPosition(e.p),e.inv.copy(e.transform).invert()}return i}const{clamp:o0}=Y,ze=y(),C0=y(),I0=y(),X=y(),_e=y(),Ke=y(),Ft=y(),Ae=y(),le=y(),j0=new G,q0=new B,W0=new B,i0=y(0,1,0),a0=y(0,0,-1),U0=3820,go=2190,H0=()=>({p:y(),velocity:y(),q:new B,hp:3}),O0=()=>({live:!1,p:y(),velocity:y(),ttl:0}),B0=(i,e)=>Array.from({length:i},e);class Ei{constructor(e=po(),a=null,n=!0){this.obstruction=a,this.ships=e,this.zones=Ai(e),this.pilot=H0(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=B0(368,O0),this.blasts=B0(96,O0),this.cooldowns=e.map((o,t)=>t%5*.113),this.beamIndex=this.blastIndex=0,this.rng=Me(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,n&&this.fireTeams()}fireTeams(){const e=this.rng,a=(n,o,t,r,s,l,c,h,f=0,p=48)=>{const m={id:this.wings.length,side:n,home:y(o,t,r),course:y(),members:[],retask:f,hold:f,enemy:null};this.wings.push(m);const d=y(s,l,c).normalize(),g=new B().setFromRotationMatrix(j0.lookAt(y(),d,i0));for(let v=0;v<6;v++){const x=H0(),w=Math.ceil(v/2),M=v%2?1:-1,k=y(M*p*w,w?e(-.52,.52)*p:0,w*p*e(.62,1.23));x.p.copy(k).applyQuaternion(g).add(m.home),x.velocity.copy(d).multiplyScalar(h),x.q.copy(g),Object.assign(x,{id:this.craft.length,slot:v,wing:m,off:k,side:n,speed:h,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:y(),avoid:y(),phase:e(0,de)}),m.members.push(x),this.craft.push(x)}};a(0,-28,2,-44,.08,-.084,-1,119,1.7,36),a(0,36,9,-50,-.16,-.056,-1,103,1.31,31),a(1,1,0,-388,.009,.003,-1,113,4.1,52),a(1,251,-46,-427,-1,.216,.41,148,3,36),a(0,-461,-104,-795,1,.34,-.518,193,3.76),a(1,-370,29,-1103,.669,-.107,1,214,2.1),a(1,493,-383,-689,-.847,.46,.04,201,1.3),a(0,695,239,-1712,-1,-.25,.4,202,3.25),a(1,-24,-363,-1460,.48,.15,1,171,2.24),a(0,-116,137,-1293,-.41,-.336,1,171,1.7),a(1,704,163,-1420,-.86,-.44,.36,199,2.1),a(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),a(1,461,177,854,-.32,-.21,-1,180,3.75),a(0,-216,-343,750,.15,.36,-1,173,3.61);for(let n=14;n<28;n++){const o=e(0,de),t=e(890,2710);a(n%2,t*Math.cos(o),e(-720,550),-970+t*Math.sin(o),-Math.cos(o),e(-.34,.34),-Math.sin(o),e(164,263),e(1,5),e(36,74))}a(1,-510,-602,-2025,.82,-.5,.11,218,4.2),a(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),a(1,820,902,-678,-1,-.39,-.2,210,2.74),a(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[n,o,t,r,s]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const l=this.craft[n];l.p.set(o,t,r),l.q.multiply(W0.setFromAxisAngle(a0,s))}for(let n=0;n<68;n++){const o=this.craft[12+Math.floor(e(0,58))],t=this.craft[12+Math.floor(e(0,58))];if(o.side!==t.side){const r=this.pulse(o.p,o.side,t.p,o,!1),s=e(.1,.83)*Math.min(r.ttl,o.p.distanceTo(t.p)/1030);r.p.addScaledVector(r.velocity,s),r.age=s,r.ttl-=s}}for(const[n,o,t,r,s]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const l=this.burst(Ae.set(o,t,r).applyMatrix4(this.ships[n].transform),s);l.age=e(.06,.51)}}burst(e,a,n,o=0){const t=this.blasts[this.blastIndex++%this.blasts.length];return t.live=!0,t.p.copy(e),n?t.velocity.copy(n).multiplyScalar(.28):t.velocity.setScalar(0),t.size=a,t.kind=o,t.age=0,t.seed=this.rng(0,95),t.ttl=o?.32:a>39?this.rng(2.7,4.7):this.rng(1.01,2.12),t}pulse(e,a,n,o,t){const r=this.pulses[this.beamIndex++%this.pulses.length];r.live=!0,r.p.copy(e),r.owner=o,r.side=a,r.large=t,r.player=o===this.pilot,r.velocity.subVectors(n,e);const s=r.velocity.length(),l=t?1560:this.inheritMotion?r.player?U0:go:r.player?1610:1030;if(r.velocity.setLength(l),this.inheritMotion&&o.velocity&&r.velocity.add(o.velocity),r.ttl=t?s/l:this.inheritMotion?r.player?.74:1.04:r.player?1.25:1.67,r.blocked=!1,this.obstruction){const c=r.velocity.length(),h=this.obstruction(e,Ke.copy(r.velocity).normalize(),r.ttl*c,o.transform?92:0);h<r.ttl*c-.001&&(r.blocked=!0,r.ttl=h/c)}return r.age=0,r}task(e){const a=e.members.find(c=>!c.death);if(e.lead=a,!a)return;const n=this.rng;let o=1/0,t;for(const c of this.wings){if(e.side===c.side)continue;const h=c.members.find(p=>!p.death);if(!h)continue;const f=h.p.distanceToSquared(a.p)*n(.56,1.48);f<o&&(o=f,t=h)}const r=a.p.distanceToSquared(this.pilot.p)<4800**2,s=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const c=e.id%2?1:-1;e.course.set(c*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(s||n()<.43||!t){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const c=s&&r?438:1830;e.course.add(Ae.set(n(-c,c),n(-.56,.56)*c,n(-c,c))),r||e.course.lerp(Ae.set(0,0,-800),.6)}else e.enemy=t;e.retask=this.time+n(2.91,6.04)}steer(e,a){const n=e.wing,o=n.lead,t=this.time;if(e.death||!o)return;n.enemy&&!n.enemy.death?X.copy(n.enemy.p).addScaledVector(n.enemy.velocity,.41):X.copy(n.course),o!==e&&o.p.distanceToSquared(e.p)<740**2&&(I0.copy(e.off).applyQuaternion(o.q).add(o.p).addScaledVector(o.velocity,.65),X.lerp(I0,n.enemy?.67:.89));const s=n.id>=28,l=e.p.distanceToSquared(this.pilot.p)>(s?1150:3500)**2;l&&X.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&t>n.hold&&!l&&!s&&X.lerp(e.attack.p,o===e?.47:.26),X.x+=Math.sin(e.phase+t*.965)*51,X.y+=Math.cos(e.phase*.43+t*.76)*58,e.accel.subVectors(X,e.p).setLength(s?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(l?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const h of this.craft){if(h===e||h.death)continue;const f=e.p.distanceToSquared(h.p);f<2809&&e.avoid.addScaledVector(Ae.subVectors(e.p,h.p),Math.min(29,6520/(f+19))*(1-f/2809))}_e.copy(e.p).addScaledVector(e.velocity,.71);for(const h of this.zones){if(h.p.distanceToSquared(_e)>(h.reach+97)**2)continue;Ke.subVectors(_e,h.p).applyQuaternion(h.inverse),Ae.copy(h.radius).addScalar(82);const f=Ke.divide(Ae).length();f<1.46&&(Ke.divide(Ae).normalize().applyQuaternion(h.q),e.avoid.addScaledVector(Ke,o0(1.46-f,0,1)*860))}const c=this.pilot.p.distanceTo(e.p);c<54&&t>.29&&e.avoid.addScaledVector(Ke.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-c)),t<n.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,a){if(e.death){if(e.death-=a,e.death>0)return;e.death=0;let r=this.ships[e.side?1:0];for(let s=0;s<27;s++){const l=this.ships[s];l.side===e.side&&l.p.distanceToSquared(this.pilot.p)<r.p.distanceToSquared(this.pilot.p)&&(r=l)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(r.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const n=this.time;(this.tick+e.id)%6===0&&this.steer(e,a),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(Ae.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,a).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,a),ze.copy(e.velocity).normalize(),C0.crossVectors(ze,i0).normalize();const o=o0(C0.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(n*2+e.phase);if(e.bank+=(o-e.bank)*(1-Math.exp(-4.6*a)),q0.setFromRotationMatrix(j0.lookAt(Ae.setScalar(0),ze,i0)).multiply(W0.setFromAxisAngle(a0,e.bank)),e.q.slerp(q0,1-Math.exp(-6*a)),n>=e.seek){let r=.21,s=null;for(const l of this.craft){if(l.side===e.side||l.death)continue;le.subVectors(l.p,e.p);const c=le.length();if(c>1360||c<23)continue;const h=ze.dot(le)/c-c*26e-5;h>r&&(s=l,r=h)}if(e.side&&!this.respawn&&n>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const l=ze.dot(le.subVectors(this.pilot.p,e.p).normalize());l>.68&&(l>r||e.id%9===4)&&(s=this.pilot)}e.attack=s,e.seek=n+this.rng(.34,.71)}const t=e.attack;if(t&&!t.death&&n>e.next){const r=t.p.distanceTo(e.p),s=t===this.pilot?29:19;X.copy(t.p).addScaledVector(t.velocity,r/1030),X.add(Ae.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(s)),ze.dot(le.subVectors(X,e.p).normalize())>.57&&this.pulse(e.p,e.side,X,e,!1),e.next=n+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let a=0;a<this.ships.length;a++){if(this.time<this.cooldowns[a])continue;const n=this.ships[a],o=this.ships[a>=16&&a<27?16+(a-16+1+Math.floor(e(0,5)))%11:(a+1+Math.floor(e(0,4))*2)%16];if(n.side===o.side){this.cooldowns[a]+=1;continue}const t=n.side?112:80,r=_e.set(e(-t,t),n.side?55:48,e(-280,280)).applyMatrix4(n.transform),s=this.craft[Math.floor(e(0,this.craft.length))];if(a<16&&n.side!==s.side&&!s.death&&s.p.distanceToSquared(r)<1800**2)this.pulse(r,n.side,X.copy(s.p).addScaledVector(s.velocity,.52),n,!1);else{const l=X.set(e(-77,77),o.side?55:48,e(-291,272)).applyMatrix4(o.transform);this.pulse(r,n.side,l,n,!0)}this.cooldowns[a]=this.time+(a<10?e(.51,1.49):a<27?e(1.27,2.48):e(3.3,5.8))}}select(e=null){const a=this.pilot;e?ze.copy(e.direction):ze.copy(a0).applyQuaternion(a.q);let n=this.inheritMotion?.99927:.9958,o=-2;this.target=this.threat=null;for(const t of this.craft){if(t.death||!t.side)continue;le.subVectors(t.p,a.p);const r=le.length(),s=e?Ae.subVectors(t.p,e.origin).normalize().dot(ze):le.dot(ze)/Math.max(.01,r),l=s-22e-5*r;l>o&&(this.threat=t,o=l);const c=s-r*(this.inheritMotion?9e-8:19e-7)+(t===this.lock?this.inheritMotion?48e-5:.0012:0);if(r<1760&&c>n){if(this.obstruction&&this.obstruction(a.p,Ke.copy(le).normalize(),r)<r-5)continue;n=c,this.target=t}}this.lock=this.target}release(e=null){const a=this.pilot;this.next=this.time+(this.inheritMotion?.172:.102);const n=this.fired++%2*2-1;_e.set(5.07*n,-.28,-2).applyQuaternion(a.q).add(a.p);const o=this.target;if(!o)X.copy(e?.origin??a.p).addScaledVector(ze,600);else{X.copy(o.p),le.copy(o.velocity),this.inheritMotion&&le.sub(a.velocity);for(let t=0;t<2;t++)X.copy(o.p).addScaledVector(le,_e.distanceTo(X)/(this.inheritMotion?U0:1610))}this.pulse(_e,0,X,a,!1),this.flash=.068}impact(e,a){if(e.live=!1,a===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const n=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,n-this.shield)),this.shield=Math.max(0,this.shield-n),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(a.p,48,a.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),a.hp-=e.player?1.23:this.inheritMotion?.18:1,a.hp>0){this.burst(e.p,8,a.velocity,1);return}a.death=this.rng(4,8),this.burst(a.p,26,a.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,a){const n=Math.min(e.ttl,a);if(e.age+=n,e.ttl-=a,e.p.addScaledVector(e.velocity,n),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let o=null,t=1/0;for(let r=e.side?-1:0;r<this.craft.length;r++){const s=r<0?this.pilot:this.craft[r];if(s.side===e.side||s.death||s.p.distanceToSquared(e.p)>120**2)continue;le.subVectors(e.p,s.p),Ft.subVectors(e.velocity,s.velocity);const l=o0(le.dot(Ft)/Math.max(.01,Ft.lengthSq()),0,n),c=e.player?this.inheritMotion?7.3:9.7:s===this.pilot?8:8.5;le.addScaledVector(Ft,-l).lengthSq()<c*c&&-l<t&&(t=-l,o=s)}o&&(e.p.addScaledVector(e.velocity,t),this.impact(e,o))}step(e,a,n=null){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const o of this.wings)(this.time>=o.retask||o.lead?.death)&&this.task(o);for(const o of this.craft)this.move(o,e);this.resolveSpacing?.(),this.barrage(),this.select(n),a&&!this.respawn&&this.time>=this.next&&this.release(n);for(const o of this.pulses)o.live&&this.travel(o,e);for(const o of this.blasts)o.live&&(o.age+=e,o.p.addScaledVector(o.velocity,e),o.age>=o.ttl&&(o.live=!1))}}const{sin:Q,cos:gt}=Math,{lerp:vt,smoothstep:qe,clamp:bt}=Y,$=y(),n0=y(),N0=y(),s0=y(),_0=y(),r0=y(),c0=new G,K0=new B,Fi=new B,Pi=y(0,0,-1),Q0=48;class Ci extends Ei{constructor(e,a,n,o){super(a,o,!1),this.route=e,this.data=n.world.data,this.ground=M0(),this.column=e.sample(0,Et()),this.pace=Ht(this.column.h),this.marker=e.sample(925,Et()).p,this.preview=Et(),this.offset=0,this.distance=0,this.join(n),this.inheritMotion=!0,this.lead=632+77*Q(1.17),this.point=Et(),this.rng=Me(958142),this.enemies=Q0*2,this.phase="ORBITAL PURSUIT",this.complete=!1,this.split=0;for(let t=0;t<5;t++){const r=+(t<2),s=r?Q0:t===2?6:10;for(let l=0;l<s;l++){const c=this.rng(0,de),h=(l+this.rng(-.34,.34))/s,f={id:this.craft.length,group:t,side:r,slot:l,rank:h,phase:c,hp:3,death:0,p:y(),velocity:y(),q:new B,bank:0,dev:y(),dv:y(),avoid:y(),stream:y(),last:y(),sight:y(),depth:0,next:this.rng(.18,r?22:3.8),r:this.rng(.5,1.15)};this.craft.push(f),this.form(f,0),f.p.copy(f.stream),f.velocity.copy(this.point.forward).multiplyScalar(this.pace),f.q.setFromRotationMatrix(c0.lookAt($.setScalar(0),f.velocity,this.point.up))}}for(let t=0;t<14;t++){const r=a[t],s=this.burst($.set(this.rng(-100,100),54,this.rng(-212,180)).applyMatrix4(r.transform),this.rng(39,124));s.age=this.rng(.1,1.44)}for(let t=0;t<5;t++)this.resolveSpacing();this.select()}join(e){const{p:a,forward:n,up:o}=this.column;this.pilot.p.copy(a),this.pilot.velocity.copy(n).multiplyScalar(this.pace),this.pilot.q.setFromRotationMatrix(c0.lookAt($.setScalar(0),n,o)),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.spin.setScalar(0),e.vector.setScalar(0),e.boost=e.kick=e.bank=0,e.drifting=e.airbrake=!1,e.lever=1,e.throttle=.9,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}form(e,a){const{rank:n,group:o,slot:t,phase:r}=e,s=this.high??1,l=.62+.38*s;let c,h,f;if(e.side){const x=o===0?-1:1,w=a-2.65*n,M=w*.51+o*.59,k=(t%4-1.5)/1.5,b=t*2.39996+o*1.1+w*.41+Q(w*.26+n*4),S=(.72+.28*Q(n*Math.PI))*e.r,L=this.lead+x*(48+s*42)*Q(.32*a+.88),A=Math.min(L-104,319+s*109);f=L+(1-2*n)*A+19*Q(r+w);const V=vt(.46,1.19,qe(f,65,705)),R=Q(M+.14)*102+Q(5.7*n-.67*w)*56,T=x*(158+78*gt(w*.62+o*.57)+this.split*235),_=131*gt(b)*S+k*73+29*Q(7*n+w*.53);c=V*(T+R+_),h=V*(x*(73*Q(w*.62+.97)+24)+42*Q(M*1.36+2.4*n)+100*Q(b)*S+34*Q(r+.47*w)+this.split*x*97),h+=V*(1-s)*69}else if(o===2){const x=t%2?1:-1,w=Math.floor(t/2),M=qe(Q(a*.43+t*1.78-1),.28,1)*qe(a,1,6);c=x*(26+w*27+9*Q(a*.81+w)+M*58),h=(w===2?-16:6)+Q(a*.93+t*2.1)*7+M*27,f=20+w*49+9*Q(a*.78+t*.35)+M*140}else{const x=o===3?-1:1,w=a-1.85*n+.6*o,M=1-qe(a,1,9);c=l*x*(134+70*gt(w*.55)+48*Q(4*n+w)+M*(220+120*n)+20*gt(r+w)),h=l*(x*(68*gt(w*.74)+88*M)+28*Q(r+w*.68)+26),f=130+this.lead*.37-240*n+65*Q(w*.67)+M*114}const p=this.route.sample(this.distance+f,this.point),u=qe(p.h,140,600),m=vt(238,350,u),d=vt(Math.min(81,p.h-65),241,u);h=h<0?d*Math.tanh(h/d):m*Math.tanh(h/m);const g=c<0?p.port:p.starboard,v=g*.73;Math.abs(c)>v&&(c=Math.sign(c)*(v+Math.tanh((Math.abs(c)-v)/(g-v))*(g-v))),e.stream.copy(p.p).addScaledVector(p.right,c).addScaledVector(p.up,h)}separate(e){const a=e.avoid.setScalar(0);for(const o of this.craft){if(e===o||o.death)continue;const t=e.p.distanceToSquared(o.p);if(e.depth>o.depth&&(e.side||!o.side)){const s=e.sight.distanceToSquared(o.sight);if(s<.095*.095){const l=Math.sqrt(s),c=bt(33/Math.max(100,o.depth),.042,.095);l<c&&a.addScaledVector($.subVectors(e.sight,o.sight),260*(1-l/c)/Math.max(.004,l))}}if(t>6724)continue;const r=Math.max(.01,Math.sqrt(t));if(r<54){$.subVectors(e.p,o.p).divideScalar(r);const s=bt(N0.subVectors(o.velocity,e.velocity).dot($),0,138);a.addScaledVector($,(54-r)*(8.1+.163*s))}e.group===o.group&&(a.addScaledVector($.subVectors(o.dv,e.dv),.33),a.addScaledVector($.subVectors(o.dev,e.dev),.41))}const n=e.p.distanceTo(this.pilot.p);n<28&&a.addScaledVector($.subVectors(e.p,this.pilot.p),460/Math.max(n,.1)-460/28),a.clampLength(0,412)}move(e,a){if(e.death)return;(this.tick+e.id)%5===0&&this.separate(e),this.form(e,this.time);const n=this.point;if(e.dv.addScaledVector(e.avoid,a).addScaledVector(e.dev,-5.5*a).multiplyScalar(Math.exp(-5.65*a)),e.dev.addScaledVector(e.dv,a).clampLength(0,32),_0.copy(e.p),e.p.copy(e.stream).add(e.dev),n.h<600){const r=S0($.copy(e.p).applyQuaternion(this.route.rotation).add(this.route.origin),this.ground),s=ao(this.data,r.x,r.y),l=r.height-Math.max(0,s)-vt(29,51,qe(s,-6,14));l<40&&e.p.addScaledVector(n.up,l<=-40?-l:(40-l)**2/160)}e.last.copy(e.velocity),e.velocity.subVectors(e.p,_0).divideScalar(a),s0.copy(e.velocity).addScaledVector(n.forward,Math.max(0,165-this.pace)).normalize();const o=$.subVectors(e.velocity,e.last).dot(n.right)/a,t=bt(.008*o+.16*Q(1.72*this.time+e.phase),-1.26,1.26);e.bank+=(t-e.bank)*se(4.6,a),K0.setFromRotationMatrix(c0.lookAt($.setScalar(0),s0,n.up)).multiply(Fi.setFromAxisAngle(Pi,e.bank)),e.q.slerp(K0,se(8.6,a)),this.time>e.next&&this.volley(e)}resolveSpacing(){for(const e of this.craft)if(!e.death)for(let a=-1;a<e.id;a++){const n=a<0?this.pilot:this.craft[a];if(n.death)continue;const o=e.p.distanceToSquared(n.p);if(o>=289)continue;const t=Math.sqrt(o);$.subVectors(e.p,n.p).multiplyScalar((17-t)/Math.max(.01,t*(a<0?1:2))),e.p.add($),e.dev.add($),a>=0&&(n.p.sub($),n.dev.sub($))}}volley(e){if(e.next=this.time+(e.side?this.rng(17,31):this.rng(1.26,3.2)),e.side&&e.rank<.53)return;let a=null,n=1e6;if(e.side&&this.rng()<.24&&e.depth<1450)a=this.pilot;else for(const r of this.craft){if(e.side===r.side||r.death)continue;n0.subVectors(r.p,e.p);const s=n0.length();if(s<50||s>1350)continue;const l=n0.dot(s0)/s;if(!e.side&&l<.68)continue;const c=(s+(1-l)*390)*this.rng(.56,1.5);c<n&&(a=r,n=c)}if(!a)return;const o=e.p.distanceTo(a.p),t=e.side?22:27;r0.copy(a.p).addScaledVector(N0.subVectors(a.velocity,e.velocity),o/go),r0.add($.set(this.rng(-t,t),this.rng(-t,t),this.rng(-t,t))),this.pulse(e.p,e.side,r0,e,!1)}barrage(){this.distance<10500&&this.time<18&&super.barrage()}impact(e,a){super.impact(e,a),a.side&&a.death&&this.enemies--}advance(e,a,n,o=null){if(this.complete)return;zi(e,a,n);const{route:t,pilot:r,column:s}=this;r.p.subVectors(e.position,t.origin).applyQuaternion(t.inverse),r.velocity.copy(e.velocity).applyQuaternion(t.inverse),r.q.copy(e.orientation).premultiply(t.inverse);const l=Ht(s.h);this.pace+=(l-this.pace)*se(l<this.pace?2.78:2.21,a),this.distance+=this.pace*a,t.sample(this.distance,s);const c=s.h;this.high=qe(c,590,4600),this.offset=r.p.distanceTo(s.p),this.lead=vt(499,632,this.high)+77*Q(this.time*.76+1.17);const h=bt(this.pace*1.38,645,2200);this.pullUp=e.clearance<1500&&e.downrate>72&&e.clearance<105+e.downrate*2.27,this.jet=e.jet;const f=bt($.subVectors(r.p,s.p).dot(s.forward),-310,850);this.marker.copy(t.sample(this.distance+h+f,this.preview).p),this.split=qe(this.distance,this.route.finish-3100,this.route.finish),this.phase=this.split>0?"BREAKAWAY":c<650?"CANYON RUN":c<5500?"LOW APPROACH":c<29800?"ATMOSPHERIC ENTRY":c>=39900?"ORBITAL PURSUIT":"TRANSFER BURN";for(const p of this.craft)p.death||(p.depth=p.sight.subVectors(p.p,this.pilot.p).length(),p.sight.multiplyScalar(1/Math.max(1,p.depth)));super.step(a,n.firing,o),this.complete=this.distance>=this.route.finish||!this.enemies}}function Ii(){const i=document.querySelector("#scope"),e=i.getContext("2d"),a=y(),n=y(),o=[];return(t,r,s)=>{if(i.hidden=!t,!t||i.parentElement.hidden)return;const l=innerWidth,c=innerHeight,h=Math.min(1.6,devicePixelRatio);(i.width!==Math.round(l*h)||i.height!==Math.round(c*h))&&(i.width=Math.round(l*h),i.height=Math.round(c*h)),e.setTransform(h,0,0,h,0,0),e.clearRect(0,0,l,c);const f=v=>{a.copy(v).applyMatrix4(r.matrixWorld).applyMatrix4(s.matrixWorldInverse);const x=a.z<-.2;return a.applyMatrix4(s.projectionMatrix),a.set((a.x+1)*l*.5,(1-a.y)*c*.5,a.z),x},p=t.pilot;if(t.damage>0){const v=e.createRadialGradient(l*.5,c*.5,0,l*.5,c*.5,l*.55);v.addColorStop(0,"#ec431000"),v.addColorStop(1,"rgba(255,68,15,"+t.damage*.52+")"),e.fillStyle=v,e.fillRect(0,0,l,c)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,o.length=0;for(const v of t.craft)!v.side||v.death||(v.range=p.p.distanceTo(v.p),v.range<1680&&f(v.p)&&a.x>21&&a.x<l-21&&a.y>52&&a.y<c-68&&(v.x=a.x,v.y=a.y,o.push(v)));o.sort((v,x)=>v===t.target?-1:x===t.target?1:v.range-x.range);for(let v=0;v<Math.min(o.length,3);v++){const x=o[v],w=x.x,M=x.y,k=Math.min(42,Math.max(10,c*9/(25+x.range)));e.beginPath(),x===t.target?(e.strokeStyle=e.fillStyle=t.hit>0?"#fff5ca":"#ffac74",e.moveTo(w,M-k),e.lineTo(w+k,M),e.lineTo(w,M+k),e.lineTo(w-k,M),e.closePath(),e.fillText(Math.round(x.range)+" M",w,M+k+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(w-4,M-k-4),e.lineTo(w,M-k),e.lineTo(w+4,M-k-4)),e.stroke()}if(f(t.marker)&&a.x>36&&a.x<l-36&&a.y>61&&a.y<c-70){const v=a.x,x=a.y;e.strokeStyle="#9de7f5db",e.lineWidth=1.65,e.beginPath();for(const w of[-1,1])e.moveTo(v+21*w,x-6),e.lineTo(v+14*w,x),e.lineTo(v+21*w,x+6);e.stroke()}else{n.copy(t.marker).applyMatrix4(r.matrixWorld).applyMatrix4(s.matrixWorldInverse);const v=Math.atan2(-n.y,n.x);e.save(),e.translate(l*.5+Math.cos(v)*Math.min(c*.46,l*.39),c*.5+Math.sin(v)*c*.32),e.rotate(v),e.strokeStyle="#acecfd",e.lineWidth=2.2,e.beginPath();for(let x=0;x<2;x++)e.moveTo(-9+x*8,-7),e.lineTo(-1+x*8,0),e.lineTo(-9+x*8,7);e.stroke(),e.restore()}const m=t.respawn?"RELAUNCH  "+Math.ceil(t.respawn):t.pullUp?"PULL UP":t.time-t.lastKill<.89?"INTERCEPT  +1":"";m&&(e.fillStyle="#ffe6b7",e.fillText(m,l/2,c*.18));const d=l<700?87:34,g=l/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",g,d+1),e.fillText("HULL",g,d+17);for(const[v,x]of[t.shield,p.hp].entries())e.fillStyle="#111922c0",e.fillRect(g+35,d-5+v*16,87,4),e.fillStyle=v===1?"#eee1c9":"#93d7f3",e.fillRect(g+35,d-5+v*16,x*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(t.eliminations).padStart(2,"0"),g+136,d+10)}}function ia(i,e,a,n,o,t,r,s){const l=new St,c=y(),h=y(),f=new B,p=Ii(),u=new Ro;let m,d,g,v,x,w,M=!1;function k(){if(x??=Ri(t.world.data),Xo(t,mo),t.battle=!0,t.world.survey(t),c.copy(x.origin),l.quaternion.copy(x.rotation),!v){g=Di();const A=t.light.clone().applyQuaternion(x.inverse);v=ui(l,e,a,n,o,g,A,s),w=vi(l,a.noise.value,g),i.add(l)}d=new Ci(x,g,t,v.clearance.obstruction),m=null,M=!0,l.visible=!0,document.body.classList.add("battle")}function b(A,V){const R=d.fired,T=d.eliminations,_=d.damage;let U=null;m&&V.pointer&&(u.setFromCamera(V.pointer,m),U=u.ray,t.range<26e3&&U.origin.sub(t.position),U.origin.applyQuaternion(x.inverse).add(d.pilot.p),U.direction.applyQuaternion(x.inverse)),d.advance(t,A,V,U),d.pilot.p.lengthSq()<19e3**2&&(d.pilot.jolt=0,v.clearance.contact(d.pilot),d.pilot.jolt&&(t.jolt=Math.max(d.pilot.jolt,t.jolt)),d.toWorld(t)),d.fired!==R&&r.event("pulse"),T!==d.eliminations&&r.event("break"),d.damage>_&&(t.jolt=.55,r.event("impact"))}function S(A){if(!t.battle){M&&(M=l.visible=!1,document.body.classList.remove("battle"),a.shared.flashLight.value.w=a.shared.ionLight.value.w=0,a.shared.occlusion.value=1,p(null));return}if(l.position.subVectors(c,t.position),l.updateMatrixWorld(),d.pilot.p.lengthSq()<19e3**2){const V=d.pilot.p;h.copy(A.position).applyQuaternion(x.inverse).add(V),v.clearance.clip(V,h),A.position.subVectors(h,V).applyQuaternion(l.quaternion),A.updateMatrixWorld()}m=A,v.update(d,A),w(d),p(d,l,A)}function L(){return t.battle&&h.copy(t.up).applyQuaternion(f.copy(t.orientation).invert()),t.battle?{battle:{time:d.time,phase:d.phase,distance:d.distance,remaining:d.enemies,complete:d.complete,throttle:t.lever,drift:t.drifting,jet:t.jet,airbrake:t.airbrake,separation:d.offset,boost:t.boost,eliminations:d.eliminations,fired:d.fired,hits:d.streak,shield:d.shield,hull:d.pilot.hp,lost:d.lost,ships:g.length,fighters:d.craft.filter(A=>!A.death).length,bank:Math.atan2(h.x,h.y),tally:d.tally.slice()}}:{}}return{start:k,step:b,update:S,stats:L,get readout(){return d}}}export{Zi as A,Xi as B,Gi as C,$i as D,Xo as E,Hi as F,wi as G,yt as H,p0 as I,zt as J,_i as K,Ui as L,Oi as M,Ki as N,bi as O,_t as P,Qi as Q,Bi as R,Ni as S,de as T,ta as U,oi as V,oa as W,ia as X,Ce as a,M0 as b,ee as c,No as d,Ue as e,it as f,qt as g,At as h,be as i,Go as j,Qo as k,S0 as l,A0 as m,Yo as n,Ko as o,$o as p,Ye as q,Me as r,se as s,ao as t,Nt as u,y as v,Ve as w,Ji as x,Yi as y,ea as z};
