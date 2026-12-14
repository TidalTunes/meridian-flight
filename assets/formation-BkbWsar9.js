import{f as Ro,C as Ce,M as $,cf as so,cg as _,h as Eo,i as It,az as _t,k as Pt,ch as Zt,g as S0,u as z0,ap as A0,ar as L0,z as xt,a as T0,aU as V0,P as ro,c5 as Qt,D as mt,ci as Vt,x as R0,ai as Jt,L as co,K as e0,av as lo,V as x0,cj as G,ck as Do,O as Fo,d as Po,cl as Co,S as Io,cm as y0,cn as Rt,co as ho,cp as w0,cq as Kt,F as jo,aM as qo,cr as Wo,bD as Uo,bH as Oo,o as jt,cs as F0,ct as Ho}from"./three-core-BEJkWKGc.js";import"./three-renderer-BaL6QbD6.js";import{M as Bo}from"./spatial-index-BEDZqexd.js";const ue=2*Math.PI,x=(o=0,e=0,a=0)=>new Ro(o,e,a);function be(o){return(e=0,a=1)=>(o=Math.imul(1664525,o)+1013904223>>>0,e+(a-e)*o/4294967296)}const n0=new Map;function M0(o){return o.isColor?o:(n0.has(o)||n0.set(o,new Ce(o)),n0.get(o))}const Ct=(o,e)=>M0(o).clone().multiplyScalar(e),No=x(1,1,1),_o=x(0,0,1),P0=o=>o.isQuaternion?o:new _().setFromEuler(new Zt(...o)),Qo=x(),Ko=x(),ye=x(),Be=x();class t0{constructor(e=1,a=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new $,this.tile=e,this.rand=be(a)}at(e,a,r,t,i){const s=this.m;this.m=s.clone().multiply(new $().compose(x(e,a,r),P0(t),No)),i(),this.m=s}face(e,a,r,t){const i=e[0],s=e[1],n=e[2],l=M0(a);ye.crossVectors(Qo.subVectors(s,i),Ko.subVectors(n,i)).normalize();const c=Math.abs(ye.x),h=Math.abs(ye.y),u=Math.abs(ye.z),f=c>h&&c>u?"z":"x",p=h>c&&h>u?"z":"y";ye.transformDirection(this.m);const g=this.p.length/3,d=t?t[0]:this.rand(),m=t?t[1]:this.rand();for(let v=0;v<e.length;v++){const y=e[v];Be.copy(y).applyMatrix4(this.m),this.p.push(Be.x,Be.y,Be.z),this.n.push(ye.x,ye.y,ye.z),this.c.push(l.r,l.g,l.b),r?this.uv.push(...r[v]):this.uv.push(d+y[f]/this.tile,m+y[p]/this.tile),v>1&&this.idx.push(g,g+v-1,g+v)}}box(e,a,r,t,i,s,n,l){const c=e-t/2,h=e+t/2,u=a-i/2,f=a+i/2,p=r-s/2,g=r+s/2,d=x(c,u,p),m=x(h,u,p),v=x(c,f,p),y=x(h,f,p),w=x(c,u,g),M=x(h,u,g),k=x(c,f,g),b=x(h,f,g);if(l){const T=P0(l),E=x(e,a,r);for(const V of[d,m,v,y,w,M,k,b])V.sub(E).applyQuaternion(T).add(E)}this.blocks.push(this.p.length/3),this.face([d,v,y,m],n),this.face([w,M,b,k],n),this.face([k,b,y,v],n),this.face([d,m,M,w],n),this.face([d,w,k,v],n),this.face([m,y,b,M],n)}skin(e,a,r=!0){const t=e[0].length,i=Array.from({length:t},()=>[this.rand(),this.rand()]);for(let s=1;s<e.length;s++){const n=e[s],l=e[s-1];for(let c=0;c<t;c++){const h=(c+1)%t;this.face([l[c],l[h],n[h],n[c]],typeof a=="function"?a(s-1,c):a,null,i[c])}}r&&(this.face([...e[0]].reverse(),typeof a=="function"?a(0,-1):a),this.face(e.at(-1),typeof a=="function"?a(e.length-2,-1):a))}hull(e,a,r=!0){this.skin(e.map(([t,i,s,n,l=.28,c=0])=>{const h=Math.min((n-s)*.42,i*l),u=i*(1-l);return[x(c+i,s+h,t),x(c+i,n-h,t),x(c+u,n,t),x(c-u,n,t),x(c-i,n-h,t),x(c-i,s+h,t),x(c-u,s,t),x(c+u,s,t)]}),a,r)}surface(e,a,r=!0,t=!0,i=.64,s){const n=e[0].length,l=t?n:n-1,c=this.rand(),h=this.rand(),u=[],f=e.map((d,m)=>{let v=0;const y=[];for(let w=0;w<=l;w++){const M=d[w%n];w&&(v+=M.distanceTo(d[w-1]));const k=m?u[m-1][w][1]+M.distanceTo(e[m-1][w%n])/this.tile:h;y.push(s?s(m,w):[c+v/this.tile,k])}return u.push(y),d.map((w,M)=>{const k=d[(M+1)%n],b=d[(M+n-1)%n];return!t&&M===0?k.clone().sub(w).normalize():!t&&M===n-1?w.clone().sub(b).normalize():k.clone().sub(w).normalize().add(w.clone().sub(b).normalize()).normalize()})}),p=e.slice(1).map((d,m)=>d.map((v,y)=>v.clone().sub(e[m][y]).normalize())),g=(d,m,v,y)=>{const w=m%n,M=p[v][w],k=p[2*d-v-1]?.[w],b=k&&M.dot(k)>i?M.clone().add(k):M;return ye.crossVectors(f[d][w],b).transformDirection(this.m),Be.copy(e[d][w]).applyMatrix4(this.m),this.p.push(Be.x,Be.y,Be.z),this.n.push(ye.x,ye.y,ye.z),this.c.push(y.r,y.g,y.b),this.uv.push(...u[d][m]),this.p.length/3-1};for(let d=0;d<e.length-1;d++){let m,v,y;for(let w=0;w<l;w++){const M=typeof a=="function"?a(d,w):a;if(M===null){y=null;continue}const k=M0(M);y!==k&&(m=g(d,w,d,k),v=g(d+1,w,d,k));const b=g(d,w+1,d,k),T=g(d+1,w+1,d,k);this.idx.push(m,b,T,m,T,v),y=k,m=b,v=T}}r&&t&&(this.face(e[0].slice().reverse(),typeof a=="function"?a(0,-1):a),this.face(e.at(-1),typeof a=="function"?a(e.length-2,-1):a))}fair(e,a,r=.64,t=24,i=2,s=!0){const n=e.map(([f,p,g,d,m,v=0])=>[f,p,g,d,v]),l=f=>Math.sign(f)*Math.pow(Math.abs(f)<1e-8?0:Math.abs(f),r),c=(f,p)=>(n[f+1][p]-n[f][p])/(n[f+1][0]-n[f][0]),h=(f,p)=>{if(f===0)return c(0,p);if(f===n.length-1)return c(f-1,p);const g=c(f-1,p),d=c(f,p);return g*d>0?2*g*d/(g+d):0},u=[];for(let f=0;f<n.length-1;f++){const p=n[f],g=n[f+1];for(let d=0;d<i+(f===n.length-2?1:0);d++){const m=d/i,v=m*m*(3-2*m),y=m*(1-m)*(g[0]-p[0]),[w,M,k,b,T]=p.map((E,V)=>E+(g[V]-E)*v+y*((1-m)*h(f,V)-m*h(f+1,V)));u.push(Array.from({length:t},(E,V)=>{const L=ue*V/t;return x(T+M*l(Math.cos(L)),(k+b+(b-k)*l(Math.sin(L)))*.5,w)}))}}this.surface(u,typeof a=="function"?(f,p)=>a(Math.floor(f/i),p<0?-1:Math.round((p+.5)*8/t)%8):a,s)}barrel(e,a,r,t,i=32,s=!1){this.surface(r.map(([n,l,c=l])=>Array.from({length:i},(h,u)=>{const f=ue*u/i;return x(e+l*Math.cos(f),a+c*Math.sin(f),n)})),t,s,!0,.9)}hose(e,a,r,t=6,i=e.length*2){const s=new so(e.map(c=>x(...c))),n=s.computeFrenetFrames(i,!1),l=s.getSpacedPoints(i).map((c,h)=>Array.from({length:t},(u,f)=>{const p=ue*f/t;return c.clone().addScaledVector(n.normals[h],a*Math.cos(p)).addScaledVector(n.binormals[h],a*Math.sin(p))}));this.surface(l,r,!1)}lathe(e,a,r,t,i=16,s=!0){this.skin(r.map(([n,l,c=l])=>Array.from({length:i},(h,u)=>{const f=(u+.5)*ue/i;return x(e+l*Math.cos(f),a+c*Math.sin(f),n)})),t,s)}tube(e,a,r,t,i,s,n=12,l){l?this.at(e,a,r,l,()=>this.lathe(0,0,[[-i/2,t],[i/2,t]],s,n)):this.lathe(e,a,[[r-i/2,t],[r+i/2,t]],s,n)}beam(e,a,r,t,i=r,s=4){const n=x(...e),l=x(...a),c=n.clone().lerp(l,.5),h=n.distanceTo(l),u=new _().setFromUnitVectors(_o,l.sub(n).normalize());this.at(...c.toArray(),u,()=>{s===4?this.box(0,0,0,r,i,h,t):this.tube(0,0,0,r/2,h,t,s)})}plate(e,a,r,t,i=0){let s=0,n=0,l=0;for(let h=0;h<e.length;h++){const[u,f]=e[h],[p,g]=e[(h+1)%e.length];s+=u,n+=f,l+=u*g-f*p}s/=e.length,n/=e.length,l>0&&(e=e.slice().reverse());const c=(h,u=0)=>e.map(([f,p])=>x(f+(s-f)*u,h,p+(n-p)*u));i?this.skin([c(a,i),c(a+(r-a)*.28),c(r-(r-a)*.28),c(r,i)],t):this.skin([c(a),c(r)],t)}coat(e,a=1){const r=this.p.length/3;e(),this.coatings??=[],this.coatings.push([r,this.p.length/3,a])}mesh(e,a,r=!0){if(!this.idx.length)return;const t=new Eo;if(t.setAttribute("position",new It(this.p,3)),a.userData.unlit||t.setAttribute("normal",new It(this.n,3)),t.setAttribute("color",new It(this.c,3)),this.coatings){const s=new Uint8Array(this.p.length/3);for(const[n,l,c]of this.coatings)s.fill(Math.round(c*255),n,l);t.setAttribute("coating",new _t(s,1,!0))}if(a.userData.unlit||t.setAttribute("uv",new It(this.uv,2)),this.blocks.length&&a.isShaderMaterial){const s=new Float32Array(4*this.p.length/3),n=(l,c)=>.5*x().fromArray(this.p,3*l).distanceTo(x().fromArray(this.p,3*c));for(const l of this.blocks)for(let c=l;c<l+24;c+=4){const h=n(c,c+1),u=n(c,c+3),f=Math.max(1e-4,Math.min(h*.36,u*.36,.0035*this.tile)),p=h/f,g=u/f;s.set([-p,-g,p,g,p,-g,p,g,p,g,p,g,-p,g,p,g],c*4)}t.setAttribute("seams",new _t(s,4))}t.setIndex(this.idx);const i=new Pt(t,a);return i.castShadow=r,t.computeBoundingSphere(),e.add(i),i}}function aa(...o){return(e,a,r,t,i)=>{const s=n=>n===o.length?i():o[n].at(e,a,r,t,()=>s(n+1));s(0)}}const tt={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function Yo(o){const e=x(-.287,1.578,-3.193),a={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new $},readingClip:{value:new $},readingDepth:{value:null}};function r(i,s,n){const c=new S0(1280,1280,z0);c.compareFunction=o?A0:L0,c.minFilter=c.magFilter=xt;const h=new T0(1280,1280,{depthTexture:c,format:V0}),u=new ro(105,1,.09,2.32);u.position.copy(e),u.lookAt(0,.893,-3.934),u.updateMatrixWorld();const f=new Qt({colorWrite:!1,side:mt}),p=new Vt;for(const d of[...s,n])p.add(new Pt(d.geometry,f));const g=i.getRenderTarget();i.setRenderTarget(h),i.clear(),i.render(p,u),i.setRenderTarget(g),a.readingClip.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),a.readingDepth.value=c,f.dispose()}function t(i,s){a.reading.value=s,i.updateMatrix(),a.seatFromWorld.value.copy(i.matrix).invert()}return{prepare:r,follow:t,uniforms:a}}const $o=`
  uniform mat4 readingClip,seatFromWorld;
  uniform vec3 bulb;
  uniform float reading;
  uniform sampler2DShadow readingDepth;
`,Go=`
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
`;function Xo(){const o=document.createElement("canvas"),e=1024,a=be(29471);o.width=o.height=e;const r=o.getContext("2d"),t=(h,u,f,p,g,d,m=130,v=0)=>{if(r.fillStyle="rgb("+g+","+d+","+m+")",!v)return r.fillRect(h,u,f,p);r.beginPath(),r.roundRect(h,u,f,p,v),r.fill()},i=(h,u)=>{t(h-3,u-3,6,6,54,68,145,3),t(h-2,u-2,4,4,112,199,94,2),t(h-1,u-1,2,2,88,71,188,1)},s=(h,u,f,p)=>{t(h-1,u-2,f+2,p+4,87,107,112,5),t(h,u,f,p,111,201,140,4),t(h+2,u+2,f-4,p-4,132,241,91,3)};t(0,0,e,e,36,21,179);for(let h=0;h<2;h++)for(let u=0;u<4;u++){const f=u*256,p=h*512;t(f+1,p+2,254,508,60,136,119,3),t(f+3,p+5,250,502,91,203,102,6);const g=Math.floor(a(101,173));for(let d=0;d<2;d++)t(f+12+d*111,p+20,107,468,92,Math.floor(a(170,211)),g,6);s(f+117,p+19,9,473),s(f+14,p+16,9,479),s(f+217,p+16,9,474);for(const d of[48,98,391,462])s(f+12,p+d,214,10);t(f+229,p+8,19,490,82,174,152,4);for(let d=14;d<502;d+=36)for(let m of[8,239])i(f+m,p+d);for(let d=22;d<220;d+=28)for(let m of[10,502])i(f+d,p+m);(u+h)%3!==2&&(t(f+46,p+65,57,21,63,21,185,2),t(f+49,p+67,51,15,67,59,127),t(f+52,p+70,44,3,65,146));for(let d=0;d<4;d++){const m=f+(d%2?205:38),v=p+(d>1?373:134);t(m-5,v-5,10,10,65,27,115,5),i(m,v)}if(u===2||h===0)for(let d=0;d<13;d++)t(f+41+5*d,p+411,3,a(7,23),89,65,154)}const n=r.getImageData(0,0,e,e).data,l=new Uint8ClampedArray(n.length);for(let h=0;h<e;h++)for(let u=0;u<e;u++){const f=4*(u+e*h),p=n[4*((u+1023)%e+e*h)]-n[4*((u+1)%e+e*h)],g=n[4*(u+e*((h+1023)%e))]-n[4*(u+e*((h+1)%e))];l[f]=128+p*1.93,l[f+1]=128+g*1.93,l[f+2]=n[f+1],l[f+3]=n[f+2]+.63*(Math.abs(p)+Math.abs(g))}const c=new R0(new Uint8Array(l.buffer),e,e);return c.generateMipmaps=!0,c.wrapS=c.wrapT=Jt,c.minFilter=co,c.magFilter=xt,c.anisotropy=4,c.needsUpdate=!0,c}function na(o,e,a,r,t,i,s=16){const n=s*5,l=Array.from({length:2*i+1},(h,u)=>{const f=a+(r-a)*u/(2*i);return Array.from({length:n},(p,g)=>{const d=g*ue/n,m=e+.009*(u%2)-.005*(g%5===0);return x(Math.cos(d)*m,Math.sin(d)*m,f)})}),c=Array.from({length:i*s},(h,u)=>Ct(t,.952+.065*Math.cos(152*u)));o.surface(l,(h,u)=>c[Math.floor(h/2)*s+Math.floor(u/5)],!1,!0,.64,(h,u)=>[u/20,h/4])}function sa(o,e,a,r,t,i,s=!1,n=1){const l=new Ce(n,s?1:0,e*.819),c=40,h=(f,p)=>{const g=[],d=[];for(let m=0;m<c;m++){const v=Math.cos(ue*m/c)*f,y=Math.sin(ue*m/c)*f;d.push(x(e+t*v,a+t*y,r-i*p)),g.push([v,y])}return{points:d,uv:g}};let u=h(1,0);for(const[f,p]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const g=h(f,p);for(let d=0;d<c;d++){const m=(d+1)%c;o.face([u.points[d],u.points[m],g.points[m],g.points[d]],l,[u.uv[d],u.uv[m],g.uv[m],g.uv[d]])}u=g}o.face(u.points,l,u.uv)}function Zo(o,e){return new e0({uniforms:{noise:{value:o},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const Ke=x(.236,.204,-1).normalize(),Et=x(.27,-.7,-.66).normalize(),k0=Ke.dot(Et)+.014;function fo(o,e){const a=new R0(o,e,e);return a.wrapS=a.wrapT=Jt,a.generateMipmaps=!0,a.minFilter=Do,a.magFilter=xt,a.needsUpdate=!0,a}function ra(){const o=be(1649),e=512,a=new Uint8Array(e*e*4);for(let r=0;r<4;r++){let t=1,i=0;const s=new Float32Array(e*e);for(let n=r===3?64:8;n<=e;n*=2){const l=Float32Array.from({length:n*n},()=>o());for(let c=0,h=0;c<e;c++){const u=c*n/e,f=Math.floor(u),p=(f+1)%n*n,g=u-f,d=g*g*(3-2*g);for(let m=0;m<e;m++,h++){const v=m*n/e,y=Math.floor(v),w=(y+1)%n,M=v-y,k=M*M*(3-2*M);s[h]+=t*((1-d)*(l[y+f*n]*(1-k)+l[w+f*n]*k)+d*(l[y+p]*(1-k)+l[w+p]*k))}}i+=t,t*=r===3?.91:.62}for(let n=0;n<s.length;n++)a[4*n+r]=Math.min(255,Math.max(0,128+400*(s[n]/i-.5)))}return fo(a,e)}function Jo(){const e=document.createElement("canvas");e.width=e.height=1536;const a=e.getContext("2d",{willReadFrequently:!0}),r=be(901);function t(c,h,u,f,p){a.fillStyle="rgb("+p+","+p+","+p+")",a.fillRect(c,h,u,f)}t(0,0,1536,1536,52);function i(c,h,u,f){if(u>335||f>390||u*f>36e3||u*f>13e3&&r()<.33){if(u>f*r(.7,1.3)){let g=Math.floor(u*r(.33,.67));i(c,h,g,f),i(c+g,h,u-g,f)}else{let g=Math.floor(f*r(.32,.66));i(c,h,u,g),i(c,h+g,u,f-g)}return}const p=r(171,234);if(t(c+2,h+2,u-3,f-3,247),t(c+3,h+3,u-4,f-4,p),r()<.55){const g=r()>.5?5:u-7;for(let d=7;d<f-4;d+=r(16,37))t(c+g,h+d,2,3,78),t(c+g,h+d+2,2,1,255)}if(r()<.27&&f>64&&u>47){let g=c+r(7,u-41),d=h+r(8,f-49);if(t(g,d,32,41,106),t(g+2,d+2,28,37,p),r()<.56)for(let m=4;m<36;m+=4)t(g+4,d+m,24,2,41);else t(g+4,d+5,14,3,75),t(g+4,d+10,6,2,84)}if(r()<.44){let g=c+r(4,u-20),d=h+r(4,f-23);t(g,d,13,4,60);for(let m=0;m<5;m++)t(g,d+7+m*2,r(6,18),.8,90)}for(let g=0;g<6;g++)t(c+r(4,u-5),h+r(5,f-5),r(.5,4),r(4,22),p*r(.8,1.1))}i(0,0,1536,1536);for(let c=0;c<6200;c++){const h=r(0,1536),u=r(0,1536),f=r(1,36);a.strokeStyle=r()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",a.lineWidth=r(.45,1.4),a.beginPath(),a.moveTo(h,u),a.lineTo(h+r(-.32,.32)*f,u+f),a.stroke()}const s=a.getImageData(0,0,1536,1536).data,n=new Uint8Array(s.length);for(let c=0,h=0;c<1536;c++)for(let u=0;u<1536;u++,h+=4){const f=s[h],p=r(-1,1),g=s[u>0?h-4:h+4*1536-4]-s[u<1535?h+4:h-4*1536+4],d=s[c>0?h-4*1536:h+s.length-4*1536]-s[c<1535?h+4*1536:h-s.length+4*1536];n[h]=128+g*.337+p*4.5,n[h+1]=128+d*.337+p*4.5,n[h+2]=Math.min(255,Math.max(0,f+p*19)),n[h+3]=Math.min(255,(Math.abs(g)+Math.abs(d))*r(.08,1.15)+(r()<.007?173:0))}const l=fo(n,1536);return l.anisotropy=4,l}function Qe(o,e,a,r){const t=new S0(o,o,z0);t.compareFunction=r?A0:L0,t.minFilter=t.magFilter=xt;const i=new T0(o,o,{depthTexture:t,format:V0}),s=new Fo(-e,e,e,-e,.1,a),n=new $,l=new Qt({colorWrite:!1,side:Po});function c(h,u,f,p=Ke){s.position.copy(f).addScaledVector(p,a*.5),s.lookAt(f),s.updateMatrixWorld();const g=[];u.traverseVisible(d=>{!d.isMesh&&!d.isPoints&&!d.isSprite||(g.push([d,d.material]),d.castShadow?d.material=l:d.visible=!1)}),h.setRenderTarget(i),h.clear(),h.render(u,s),n.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),h.setRenderTarget(null);for(const[d,m]of g)d.visible=!0,d.material=m}return{map:t,matrix:n,draw:c}}const uo=`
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
`,ei=`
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
`,ti=`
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
  ${$o}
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

${uo}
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
  vec3 fromLamp=dockLamp-yardPoint;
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
      ${Go}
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
`;function ca(o,e=4096,a=!1,r,t){const i=Qe(2048,87,390,a),s=Qe(1792,12.8,365,a),n=Qe(e,2330,10500,a),l=Qe(1024,11.5,44,a),c=Qe(1024,1.45,28,a),h={value:c.map},u={value:c.matrix},f=x(),p=new _,g=Qe(512,11.5,44,a),d=x(-283,229,-401),m=x(),v=new _,y=new _,w=(z,R,ce)=>{R.updateMatrix(),S.shipAxes.value.setFromMatrix4(R.matrix);const X=R.position,ze=(K,xe,yt,i0)=>{const wt=R.quaternion;if(!K.offset||K.interior!==ce||yt.angleTo(wt)>i0||K.light.dot(xe)<.99997)K.interior=ce,K===c&&f.set(0,1.165,-3.48).applyQuaternion(wt).add(X),K.draw(z,R,K===c?f:X,xe),K.offset??=new $,K.offset.copy(K.matrix).multiply(new $().makeTranslation(X.x,X.y,X.z)),yt.copy(wt),K.light=xe.clone();else{K.matrix.copy(K.offset);const lt=K.matrix.elements;for(let He=0;He<3;He++)lt[12+He]-=lt[He]*X.x+lt[He+4]*X.y+lt[He+8]*X.z}};ze(l,Ke,v,.0014),ce&&ze(c,Ke,p,85e-5),h.value=ce?c.map:l.map,u.value=ce?c.matrix:l.matrix,m.subVectors(d,X).sub(S.origin.value),m.lengthSq()<126e4&&ze(g,m.normalize(),y,.0031)};for(const z of[r,t])z.wrapS=z.wrapT=Jt,z.anisotropy=4;const M=Jo(),k={value:null},b={value:x()},T={value:x()},E={value:Et.clone()},V={value:1},L=Yo(a),S={...L.uniforms,flashLight:{value:new x0(0,0,0,0)},ionLight:{value:new x0(0,0,0,0)},occlusion:{value:1},origin:{value:x()},solarTint:{value:x(1,1,1)},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new lo},airborne:{value:0},patina:{value:r},alloy:{value:t},workbench:{value:s.map},benchProj:{value:s.matrix},platform:{value:i.map},platformProj:{value:i.matrix},passage:T,yardSunlight:V,power:b,probe:k,sun:{value:Ke},planet:E,dockLamp:{value:d},lampMap:{value:g.map},lampProj:{value:g.matrix},noise:{value:o},plate:{value:M},distant:{value:n.map},yardProj:{value:n.matrix},localMap:{value:l.map},heroProj:{value:l.matrix}};function A(z,R,ce,X=!1,ze=null){const K={};X&&(K.HERO=1),ze&&(K.EMBLEM=1);const xe=new e0({uniforms:{...S,visibility:{value:1},rough:{value:z},metal:{value:R},pattern:{value:ce},insignia:{value:ze}},vertexShader:ei,fragmentShader:ti,vertexColors:!0,defines:K,polygonOffset:!!ze,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return xe.defaultAttributeValues.aperture=[.5,1,.5,.37],xe.defaultAttributeValues.cover=[0],xe.defaultAttributeValues.coating=[0],xe.defaultAttributeValues.electric=[0,0,0],xe.defaultAttributeValues.seams=[0,0,0,0],xe}const D=A(.234,.56,.118),W=A(.372,.343,.177);D.defines.CELLS=W.defines.FOIL=1;const j=A(.241,.932,0);j.defines.SHIELDS=1,j.uniforms.pressed={value:Xo()},j.uniforms.labEnvironment={value:null},j.uniforms.reflected={value:0};const re=A(.51,.45,.11,!0),P=A(.68,.16,.07,!0),I=A(.792,.015,0,!0);I.defines.FABRIC=1;function H(z){return z.defines.CABIN=1,z.uniforms.localMap=h,z.uniforms.heroProj=u,z}for(const z of[I,re,P])H(z);const U=H(A(.44,.1,0,!0));U.defines.HELMET=1;const Z=H(A(.49,.21,0,!0));Z.defines.SWITCHGEAR=1;function Oe(z,R){const X=new S0(2688,896,z0);X.compareFunction=a?A0:L0,X.minFilter=X.magFilter=xt;const ze=new T0(896*3,896,{depthTexture:X,format:V0}),K=[x(-.744,1.371,-3.711),x(.458,1.17,-3.382),x(.668,1.007,-2.881)],xe=[x(-.67,.905,-3.32),x(.664,.905,-3.323),x(.67,.905,-3.029)],yt=new Qt({colorWrite:!1,side:mt}),i0=new Pt(R.geometry,yt),wt=z.getRenderTarget(),lt=z.autoClear;z.autoClear=!1,z.setRenderTarget(ze),z.clear();const He=K.map((Vo,a0)=>{const Ye=new ro([73,91,106][a0],1,.046,.98);return Ye.position.copy(Vo),Ye.up.set(0,0,-1),Ye.lookAt(xe[a0]),Ye.updateMatrixWorld(),ze.viewport.set(896*a0,0,896,896),z.setRenderTarget(ze),z.render(i0,Ye),new $().multiplyMatrices(Ye.projectionMatrix,Ye.matrixWorldInverse)});yt.dispose(),z.autoClear=lt,z.setRenderTarget(wt),Object.assign(Z.uniforms,{rackDepth:{value:X},emitters:{value:K},shade:{value:He}})}const De=A(.126,0,0,!0);De.uniforms.pitting={value:null},De.defines.ACRYLIC=1,De.transparent=!0,De.depthWrite=!1,De.premultipliedAlpha=!0;const C=A(.16,.45,0,!0);C.uniforms.cabinFrame={value:new $},C.uniforms.surround={value:null},C.uniforms.scuffs={value:null},C.defines.VISOR=1;const F=A(.344,.694,.61,!0);F.defines.BELL=1;const de=new Qt({vertexColors:!0,side:mt});return de.userData.unlit=!0,{setMeter(z){S.skyBeam.value=z},setAir(z){z.battle?S.solarTint.value.set(1.18,.835,.54):S.solarTint.value.setScalar(1),S.airborne.value=1-G.smoothstep(z.altitude,17400,24500),z.range>=26e3?S.origin.value.copy(z.position):S.origin.value.setScalar(0),E.value.copy(z.up).negate(),V.value=G.smoothstep(k0-Ke.dot(Et),-.006,.006);const R=Ke.dot(z.up)+Math.sqrt(1-1/(1+z.altitude/500658)**2);T.value.set(z.range>=26e3?1:0,G.smoothstep(R,-.023,.009),z.heat)},setProbe:(z,R)=>{S.skyDiffuse.value=R,k.value=z},yard:n,lab:i,bench:s,probe:k,noise:S.noise,shared:S,project:w,cells:D,shields:j,foil:W,deck:P,inserts:Z,railLight:Oe,reading:L,trim:re,helmet:U,suit:I,bell:F,power:b,arc:Zo(o,b),lights:de,hull:A(.46,.42,1),rail:A(.43,.58,.64),enamel:A(.4,.32,1,!0),iron:A(.36,.68,.76,!0),rubber:A(.62,.18,.29,!0),glass:De,visor:C,label:(z,R)=>A(.56,.2,0,R,z)}}function la(o,e,a){const r=document.createElement("canvas");r.width=o,r.height=e;const t=r.getContext("2d");a(t,o,e);const i=new Co(r);return i.anisotropy=4,i.colorSpace=Io,i}function ha(o,e,a,r,t,i,s,n=!1){const l=new t0,c=x(...a),h=x(...r).multiplyScalar(.5),u=x(...t).multiplyScalar(.5),f=(p,g)=>c.clone().addScaledVector(h,p).addScaledVector(u,g);l.face([f(-1,-1),f(1,-1),f(1,1),f(-1,1)],s,[[0,0],[1,0],[1,1],[0,1]]),l.mesh(o,e.label(i,n),!1)}const Yt=98304,Ue=Yt*16/Math.PI,oi=Ue*(1/Math.sqrt(1-k0*k0)-1),At=Et.clone().multiplyScalar(Ue+oi),gt=Et.clone().negate(),$t=Ke.clone().projectOnPlane(gt).normalize().applyAxisAngle(gt,.117),po=x().crossVectors($t,gt),Ee=4096,Dt=3072,Me={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},ht={west:-45800,north:471500,step:10,blend:320},{clamp:ii}=G,Ie=(o,e,a)=>G.smoothstep(a,o,e),qe=Math.sin,rt=Math.cos,C0=Math.PI/Yt;function da(o){const e=new Int16Array(o),a=Ee*Dt,r=Me.width*Me.height;if(e.length!==a+2*r)throw Error("Incomplete planet relief");for(let t=a;t<e.length;t+=r)for(let i=t+Ee;i<t+r;i++)e[i]+=e[i-Ee];for(let t=0;t<Dt+2*Me.height;t++){let i=0;for(let s=t*Ee;s<(t+1)*Ee;s++)e[s]=i+=e[s]}return e}function E0(){return{up:x(),right:x(),ahead:x(),x:0,y:0,height:0}}function D0(o,e){const{up:a,right:r,ahead:t}=e;a.subVectors(o,At);const i=a.length();e.height=i-Ue,a.multiplyScalar(1/i);const s=Math.atan2(a.dot($t),a.dot(gt));return e.x=Ue*Math.asin(ii(a.dot(po),-1,1)),e.y=Ue*s,t.copy($t).multiplyScalar(rt(s)).addScaledVector(gt,-qe(s)),r.crossVectors(t,a),e}function mo(o,e,a,r=x()){const t=o/Ue,i=e/Ue;return r.copy(gt).multiplyScalar(rt(i)*rt(t)).addScaledVector($t,qe(i)*rt(t)).addScaledVector(po,qe(t)).multiplyScalar(a+Ue).add(At)}const ai=-2e3,ni=2e4,si=0,ri=0,I0=-.0275,ci=.387;function j0(o){return 1-Math.abs(o-2*Math.floor(o*.5)-1)}function Bt(o,e,a){const r=Math.min(Ee-2,Math.floor(e)),t=Math.floor(a),i=e-r,s=a-t,n=r+t*Ee,l=o[n]+(o[n+1]-o[n])*i,c=o[n+Ee]+(o[n+Ee+1]-o[n+Ee])*i;return l+(c-l)*s}function q0(o,e,a){const r=(e-Me.origin[0])*Me.scale[0],t=(a-Me.origin[1])*Me.scale[1],i=Math.min(r,t,Me.width-1-r,Me.height-1-t);if(i<=0)return Bt(o,e,a);const s=Bt(o,r,t+Dt);return i>=116?s:G.lerp(Bt(o,e,a),s,Ie(0,116,i))}const ot=684e3;function go(o,e,a){const r=(e-ht.west)/ht.step,t=(ht.north-a)/ht.step,i=Math.min(r,t,Me.width-1-r,Me.height-1-t),s=i>0?Bt(o,r,t+Dt+Me.height):0;if(i>=ht.blend)return s;const n=1-Ie(16200,21100,Math.hypot(e,a-ot));let l=n>0?q0(o,970.3+e/22.02,2213-(a-ot)/30.86)-7:0;if(n>0){const M=Math.hypot(e,a-ot),k=-.642*e+.767*(a-ot),b=.767*e+.642*(a-ot),T=.54-.019*k+.123*qe(b*.394)+.079*rt(b*.81),E=G.lerp(T,-7,Ie(15,53,k));l=G.lerp(E,l,Ie(32,128,M)*Math.max(Ie(-160,20,-k),Ie(210,490,M)))}e+=ai,a+=ni;const c=e*C0,h=a*C0,u=I0+(c-I0)*ci,f=j0(.5+e/Yt+si+.153*qe(.8125*h+1.68*u)+.113*qe(u*1.32-h*.5)),p=j0(.5+a/Yt+ri+.148*qe(.25*h-.89*u)-.053*qe(1.75*h+2.28*u)),g=f*(Ee-1),d=p*(Dt-1),m=.58*qe(c*.82+h*.6875)+.36*rt(c*1.12-h*.3125)+.24*rt(2.19*c+.5*h),y=110+3180*(1-Ie(94e3,184e3,Math.hypot(e,a)))+Math.max(0,m)*1270+Ie(625e3,742e3,Math.abs(e))*3500,w=(q0(o,g,d)-y)*1.28*(1-n)+l*n;return i>0?G.lerp(w,s,Ie(0,ht.blend,i)):w}const fa={cargo:tt.s36,inlet:tt.e01,dawn:tt.s01,lab:tt.s20,summit:tt.e04,clouds:tt.e17},ua=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],pa=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],ma=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],ga=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],va=Object.values(tt);function li(o,e){const[a,r,t,i,s,n,l,c=0,h,u,f=1,p=1,g=0,d=0]=e;o.reset(),mo(a,r,t,o.position);const{up:m,right:v,ahead:y}=D0(o.position,E0());h!=null&&(o.light=x().copy(y).multiplyScalar(Math.cos(h)*Math.cos(u)).addScaledVector(v,Math.sin(h)*Math.cos(u)).addScaledVector(m,Math.sin(u))),o.climate=[f,p,g,d];const w=y.multiplyScalar(Math.cos(i)).addScaledVector(v,Math.sin(i)),M=w.clone().cross(m).normalize();w.applyAxisAngle(M,s),m.applyAxisAngle(w,-n),o.orientation.setFromRotationMatrix(new $().lookAt(x(),w,m)),o.departed=!0,o.world.survey(o),o.minClearance=1,o.lens=l,o.ev=c}const hi=6,pe={metal:1/6,foil:2/6,satin:5/6};function di(){const a=new Float32Array(262144),r=be(7414);for(let s=0;s<4600;s++){const n=r(0,512),l=r(0,512),c=r(0,ue),h=Math.cos(c),u=Math.sin(c),f=s<65?r(48,124):s<560?r(13,52):r(3,18),p=f*r(.078,.32)+.63,g=r(-.85,.85),d=r(.24,.87)*(r()<.46?-1:1)*p,m=Math.ceil(Math.abs(h)*f+Math.abs(u)*p*1.6),v=Math.ceil(Math.abs(u)*f+Math.abs(h)*p*1.6);for(let y=Math.floor(l)-v;y<=l+v;y++)for(let w=Math.floor(n)-m;w<=n+m;w++){const M=((w-n)*h+(y-l)*u)/f;if(Math.abs(M)>1)continue;const k=Math.abs(((y-l)*h-(w-n)*u)/p+M*M*g);if(k>1)continue;const b=1-M*M;a[(y&511)*512+(w&511)]+=d*b*b*(1-k)*(1-k)}}const t=new Uint8ClampedArray(4*262144);for(let s=0;s<262144;s++){const n=u=>a[(s+u+262144)%262144],l=.5*(n(1)-n(-1)),c=.5*(n(512)-n(-512)),h=1/Math.sqrt(1+l*l+c*c);t[4*s]=128-l*127*h,t[4*s+1]=128-c*127*h,t[4*s+2]=255*h,t[4*s+3]=218+28*(a[s]-.25*(n(2)+n(-2)+n(512*2)+n(-512*2)))}const i=new R0(new Uint8Array(t.buffer),512,512);return i.wrapS=i.wrapT=Jt,i.generateMipmaps=!0,i.magFilter=xt,i.minFilter=co,i.anisotropy=4,i.needsUpdate=!0,i}const fi=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute float coating,access;
#ifdef CRUISER
  attribute vec3 returnLight;
  varying vec3 deck;
#endif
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
  #ifdef CRUISER
    deck=4.*returnLight*returnLight;
  #endif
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
}`,ui=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 wp,N,paint;
varying vec2 tex;
varying float finishId,openness;
uniform vec3 sun,planet;
#ifdef CRUISER
  varying vec3 deck;
#endif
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
${uo}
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
  float kind=floor(${hi.toFixed(1)}*finishId+.5);
  float day=smoothstep(-.19,.18,-dot(planet,sun));
  vec3 plane=normalize(N);
  float foil=float(kind==2.);
  float satin=float(kind==5.);
  float silver=float(kind==1.)+foil+satin;
  vec3 layer=vec3(silver-foil-satin,foil,satin); // rolled metal, blanket, satin
  vec4 crease=texture2D(noise,tex*vec2(1.83,1.09));
  vec2 panel=tex*vec2(6.,3.);
  vec2 clipWidth=fwidth(panel);
  vec2 folds=crease.xy-.5;
  vec2 slope=.015*(oxide.rg-.5)+.083*dents+.015*(grime.rg-.5);
  slope+=foil*(.29*folds+.19*(crease.zw-.5)+.64*dents);
  vec4 sheet=texture2D(blanket,tex*vec2(1.03,1.38));
  vec3 folded=vec3((sheet.rg-.502)*2.,sheet.b);
  float variance=max(0.,1.-dot(folded,folded));
  slope+=(foil*0.67+satin*.011+0.072)*folded.xy+.022*folds;
  slope+=satin*.044*folds;
  vec3 formed=bumped(plane,slope);
  if (silver>.5){
    n=formed;
    color=paint*((.768+.164*oxide.z+.208*grime)*(.32+.76*sheet.w+.69*(crease.a-.5)))*(.902+.158*crease.w);
    metal=.998-.044*satin-.009*foil;
    spec=color*metal;
    r=max(.059,dot(layer,vec3(0.088,0.177,0.297))+.084*(oxide.g-.5)+.024*(grime.g-.5));
    r+=foil*min(.18,variance*.47);
  }else if(kind==3.||kind==6.){
    n=plane;
    // The front coating backscatters at low phase angles. The exposed
    // underside also receives the full irradiance of the planet.
    float litFace=smoothstep(.12,.77,max(dot(sun,V),dot(planet,n)));
    color=paint*(.095+.063*grime.r+.518*(kind==3.?1.:litFace));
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
    sky=mix(sky,localSky,0.806*proximity);
    // Exposed metal has its own broad return from the probe. Keep
    // the primer's near-constant lift off the polished surfaces.
    float diffuseReturn=1.-silver;
    sky+=diffuseReturn*(vec3(.009,.013,.018)+.31*indirect);
    sky+=indirect*dot(layer,vec3(0.48,0.608,0.359));
  #endif
  vec3 envF=mix(spec,max(spec,vec3(.74-r*.48)),f);
  vec3 fill=mix(vec3(.141,.171,.243),vec3(.74,.63,.51),day);
  #ifdef FLEET
    fill=vec3(.18,.214,.281)+.87*indirect;
    float wrap=clamp(.55+.45*dot(n,-sun),0.,1.);
    light+=openness*(base+(.31*diffuseReturn)*spec)*(vec3(.064,.062,.069)+vec3(.106,.082,.067)*wrap);
    #ifdef LOCAL_SHADOW
      // Light scattered off the hot nozzles into the engine fairings.
      float tail=smoothstep(1.7,5.4,hullPoint.z);
      float cone=1.-smoothstep(0.,2.25,abs(hullPoint.y));
      light+=(base+.21*spec)*tail*cone*(.22+.68*max(.0,n.y))*vec3(.158,.284,.36);
    #endif
  #endif
  if(silver>.5){
    vec3 scuff=brdf(vec3(0.),spec,.688,n,V,sun,sunColor);
    light=mix(light,scuff*shadow,dot(layer,vec3(0.06,0.153,0.088)));
    // The oxidised outer skin retains a broad off-specular response
    // on the sunward face without bleaching the unlit half of a barrel.
    float incidence=max(0.,dot(n,sun));
    float scatter=mix(incidence*incidence*incidence,incidence,.63*foil+.84*satin);
    light+=color*vec3(.66,1.,1.44)*dot(layer,vec3(0.18,0.315,0.062))*scatter*shadow*sunColor/13.;
    light+=spec*openness*(vec3(0.025,0.032,0.041)+.041*satin);
  }
  // Sky access is integrated over the actual shell, so tucked seams do
  // not reflect the same hemisphere as the top of an exposed wing.
  float ao=openness*openness;
  light*=mix(.46,1.,smoothstep(.02,.57,openness));
  light+=(base*fill*bounce+envF*sky)*ao;
  light+=base*vec3(.117,.097,.075)*openness*(1.-openness);
  light*=1.-dot(layer,vec3(0.547,0.345,0.667))*(1.-smoothstep(-.39,-.06,dot(n,sun)))*day;
  #ifdef CRUISER
    // Occlusion to the lamp is already in the bake. Cavities receive
    // this light even when they have no view of the sun or sky.
    light+=(base+.34*spec)*deck*1.65;
  #endif
  for(int i=0;i<6;i++){
    vec3 delta=bursts[i].xyz-wp;
    float w=bursts[i].w/(6.+dot(delta,delta));
    if(w>.00032)light+=brdf(base,spec,max(.46,r),n,V,normalize(delta),vec3(9.6,2.26,.41)*min(4.,w));
  }
  if(max(paint.r,max(paint.g,paint.b))>1.14) light=paint*mix(.59,.85,smoothstep(8.,15.,paint.b));
  // Leave a modest amount of stray light across distant surfaces in
  // orbit. Airborne fighters pick up the much denser valley haze.
  float extinction=.000043;
  #ifdef FLEET
    extinction=mix(extinction,.000133,airborne);
  #endif
  float haze=1.-exp(-dist*extinction);
  gl_FragColor=vec4(mix(light,vec3(.044,.042,.074),haze),1.);
}`;function s0(o,e=!1,a=!1){o.blanket??={value:di()};const r=e?{CRUISER:1}:a?{LOCAL_SHADOW:1}:{};o.probe&&(r.FLEET=1);const t=new e0({vertexShader:fi,fragmentShader:ui,vertexColors:!0,defines:r,uniforms:o});return t.defaultAttributeValues.coating=[0],t.defaultAttributeValues.access=[1],t}function pi(o,e,a,r,t){const c=Qe(1152,66,36,e),h=new Vt,u=[],f=x(0,0,1),p=x(),g=new _().setFromUnitVectors(r,f),d=new $().makeRotationFromQuaternion(g),m=new $,v=new _,y=x(),w=x(1,1,1),M=new $;Object.assign(t,{localDepth:{value:c.map},localView:{value:c.matrix},lightAxes:{value:new lo},localPitch:{value:1/1152}});function k(L){const S=new y0(L.geometry,L.material,36);S.count=0,S.castShadow=!0,S.frustumCulled=!1,S.instanceMatrix.setUsage(Rt);const A=new ho(new Float32Array(L.instanceMatrix.count*2),2);A.setUsage(Rt),L.geometry.setAttribute("slot",A),h.add(S),u.push({mesh:S,slot:A,source:L})}let b=0;function T(){b=0;for(const{mesh:L}of u)L.count=0}function E(L,S){const{mesh:A,slot:D}=u[L.side];if(b>=36){D.setXY(S,1e4,1e4);return}const W=(b%6+.5-6/2)*22,j=(Math.floor(b/6)+.5-6/2)*22;b++,D.setXY(S,W,j),A.setMatrixAt(A.count++,M.compose(y.set(W,j,0),v.multiplyQuaternions(g,L.q),w))}function V(){if(b){for(const{mesh:L,slot:S,source:A}of u)L.instanceMatrix.needsUpdate=!0,A.count&&(S.clearUpdateRanges(),S.addUpdateRange(0,A.count*2),S.needsUpdate=!0);m.extractRotation(a.matrixWorld).transpose().premultiply(d),t.lightAxes.value.setFromMatrix4(m),c.draw(o,h,p,f)}}return{add:k,begin:T,assign:E,draw:V}}function mi(o){const e=[],a=new w0;function r(f,p){f.updateMatrixWorld(!0),f.traverse(g=>{if(!g.isMesh||!g.castShadow)return;const d=g.geometry,m=d.boundsTree??=new Bo(d,{indirect:!0,maxLeafSize:12}),v=g.matrixWorld.clone();p&&v.premultiply(p);const y=d.boundingSphere.clone().applyMatrix4(v);a.union(y),e.push({bvh:m,matrix:v,inv:v.clone().invert(),scale:v.getMaxScaleOnAxis(),bounds:y})})}r(o);const t=x(),i=x(),s=new Kt,n=new Kt,l=new w0,c=f=>{const{position:p,velocity:g}=f;for(const d of e){if(d.bounds.distanceToPoint(p)>10.42)continue;const v=l.center.copy(p).applyMatrix4(d.inv);l.radius=10.42/d.scale,d.bvh.intersectsSphere(l)&&(d.bvh.shapecast({intersectsBounds:y=>l.intersectsBox(y),intersectsTriangle:y=>{y.closestPointToPoint(v,t),i.subVectors(v,t);const w=i.length();if(w>=l.radius||w<1e-7)return!1;i.divideScalar(w),v.addScaledVector(i,l.radius-w),i.transformDirection(d.matrix);const M=g.dot(i);return M<0&&(f.jolt=Math.min(1,f.jolt-M/90),g.addScaledVector(i,-1.045*M)),!1}}),p.copy(v).applyMatrix4(d.matrix))}};function h(f,p,g,d=0){if(s.origin.copy(f),a.distanceToPoint(f)>g)return g;s.direction.copy(p);for(const m of e){if(m.bounds.distanceToPoint(f)>g)continue;n.copy(s).applyMatrix4(m.inv);const v=m.bvh.raycastFirst(n,mt,d/m.scale,g/m.scale);v&&(g=v.distance*m.scale)}return g}function u(f,p){s.direction.subVectors(p,f);const g=s.direction.length();if(g<.001)return;const d=h(f,s.direction.divideScalar(g),g);s.at(d<g?Math.max(7,d-1.6):g,p)}return{add:r,bounds:a,contact:c,clip:u,obstruction:h}}const ie=12172731,N=5331045,ee=8947581,O=2632750,oe=12945478,vo=14210244,ve=[-1,1],ke=(o,e)=>o.coat(e,pe.metal),ge=(o,e)=>o.coat(e,pe.satin),vt=(o,e)=>o.coat(e,pe.foil);function gi(o,e,a,r,t,i,s){const n=s?24:8,l=(h,u,f,p,g)=>o.barrel(e,a,[[r+t*h,f*t],[r+t*u,p*t]],g,n);if(ke(o,()=>l(-1.81,-1.51,1.285,1.243,i?oe:ie)),!s)return;vt(o,()=>l(-1.494,-1.028,1.238,1.234,i?13015385:9672344)),ge(o,()=>{l(-1.04,-.85,1.244,1.208,O),l(-.846,-.42,1.187,1.159,(h,u)=>u%4===1?N:ee),l(-.4,-.263,1.181,1.156,O)});const c=t>10;ke(o,()=>{for(let h=0;h<(c?24:12);h++){let u=ue*h/(c?24:12),f=h%3===0?oe:ie;o.at(e,a,r,[0,0,u],()=>{o.box(0,1.235*t,-1.36*t,.084*t,.088*t,.86*t,f,[.056,0,0]),h%3===0&&o.box(0,1.211*t,-.688*t,.154*t,.11*t,.32*t,O),c&&o.beam([0,1.23*t,-.92*t],[0,1.1*t,-.22*t],1.34,h%2?O:N)})}})}function je(o,e,a,r,t,i,s,n){o.at(e,a,r,s,()=>{o.barrel(0,0,[[-.5*i,.67*t],[-.455*i,.91*t],[-.405*i,t],[.401*i,t],[.46*i,.91*t],[.5*i,.66*t]],N,14,!0),ke(o,()=>o.barrel(0,0,[[-.41*i,1.01*t],[-.38*i,1.04*t],[.121*i,1.04*t],[.146*i,t]],n?12095602:ie,16)),vt(o,()=>o.barrel(0,0,[[.153*i,1.021*t],[.392*i,1.028*t]],n?oe:ie,14));for(let l=-2;l<=2;l++)o.tube(0,0,l*.196*i,t*1.082,i*.022,l%2?O:ee,12);for(const l of ve)o.tube(l*.72*t,.79*t,0,.084*t,i*1.12,l>0?oe:N,6),o.box(l*t,0,0,t*.212,.7*t,i*.97,O);o.tube(0,0,.506*i,.438*t,.058*i,O,12)})}function vi(o,e,a){const r=be(2009+e);for(let t of ve)if(e){for(let i=0;i<8;i++){let s=-1.03+i*.276;const n=t*(101+Math.cos(s)*200),l=-118+Math.sin(s)*271,c=69-37*s*s;o.at(n,c,l,[.28*s,-t*s*.769,-.59*t],()=>{if(o.box(0,-5,0,24,15,66,N),ge(o,()=>o.box(0,3,0,22,3,62,i%4===2?oe:ee)),!!a){if(i%3===0)je(o,0,5,0,7.72,51,[0,0,0],!0);else for(let h=0;h<6;h++){const u=h*9-22,f=r(2.7,7.23);o.box(0,4,u,17,f,6,O),ke(o,()=>o.box(0,4+.5*f,u,16,1.34,3.12,i%2===0?oe:ee))}for(let h of ve)o.tube(h*9,6,0,1.01,65,O,8)}})}if(!a)continue;for(let i=0;i<4;i++)je(o,t*(32+i*13),74-i*4,217,6.32,72,[.17,-t*.174,0],!0);je(o,t*122,11,284,21,81,[0,.07*t,0],!0)}else{for(let i=0;i<6;i++){const s=-509+i*96,n=40.7+i*4.6,l=t*(42.4+5.93*i);o.at(l,n,s,[-.047,t*.062,0],()=>{if(o.box(0,0,0,14,4.7,82,i%3?N:3490128),ge(o,()=>o.box(0,2.57,0,12,.86,79,O)),!!a){(i===1||i===4)&&je(o,0,3.65,16,4.25,42,[0,0,0],!1);for(let c of ve){ke(o,()=>o.tube(c*6.26,3.67,0,.66,87,c===t?ie:oe,6));for(let h=0;h<7;h++)o.box(c*6.11,3.33,h*12-36,2.23,2.74,2.2,N)}for(let c=0;c<5;c++){if(c>=2&&(i===1||i===4))continue;const h=-31+c*15.1,u=r(.89,3.21),f=r()>.68?ie:ee;r()>.38?ge(o,()=>o.box(0,2.45+u*.45,h,9.83,u,14,Ct(f,r(.62,1.12)))):vt(o,()=>o.box(0,3.15,h,8.72,1.12,12.6,ie));for(let p=0;p<4;p++)o.box(.74*t,3.17+u,h+p*1.46-2,6.42,.53,.64,O)}}})}if(!a)continue;je(o,60*t,27,465,14,103,[.084,0,0],!1),je(o,147*t,40,371,10,60,[.127,-t*.13,0],!1);for(let i=0;i<4;i++)je(o,t*(29+13*i),-54,212,6.11,143,[0,0,0],!1);for(let i=0;i<7;i++){const s=115+i*38;o.at(165*t,23,s,[0,0,t*-.41],()=>{o.box(0,0,0,20,12,34,O);for(let n=-1;n<=1;n++)ge(o,()=>o.box(n*5.16,6,0,4.5,r(1.6,6),33.2,n===0?N:ee));for(let n=0;n<3;n++)o.box(9*t,4,n*9-8,4.3,2.2,7.4,ie)})}}}function bi(o,e){for(const a of ve){const r=(e?4.17:1.86)*a,t=e?1.535:1.18;if(e){const s=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([n,l])=>Array.from({length:19},(c,h)=>{const u=(h/18-.5)*3.3+Math.PI/2,f=r+l*Math.cos(u),p=.228+l*Math.sin(u)*(n>1.1?1.08-.166*(n-1.1):1.066);return x(f,p,n)}));o.surface(s,(n,l)=>l>=7&&l<=10&&n>=3&&n<=5||n===8||n===2&&l>4&&l<13?null:n===3||n===7?10240285:n===4||n===6?l%6===1?N:vo:l===2||l===15?12163683:n<2?7089953:7550769,!1,!1),ke(o,()=>o.surface(s,(n,l)=>n===8||n===2&&l>4&&l<13?ee:null,!1,!1)),o.at(3.96*a,.75,0,[0,0,a*1.14],()=>{o.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([n,l])=>[n*a,l]),.053,.144,13350289,.03),o.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([n,l])=>[n*a,l]),.136,.157,9578267),o.tube(2.213*a,.136,4.74,.09,1.61,N,9,[0,a*.091,0])}),o.at(4.8*a,.26,0,[0,0,-a*.48],()=>{o.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([n,l])=>[n*a,l]),.052,.139,7746337,.042),o.beam([a*.071,.035,2.87],[a*2.58,.052,-.68],.149,ee,.26)})}else ke(o,()=>o.barrel(r,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],ee,20)),o.barrel(r,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const i of ve)o.hose([[r+.54*i,t-.206,.36],[r+.61*i,t-.238,1.21],[r+.49*i,t-.282,1.86],[r+.48*i,t-(e?.467:.237),e?2.68:3.36]],.056,O,6,7);if(o.at(r,t,e?.18:.49,[.025,0,0],()=>{o.box(0,-.083,0,.79,.212,1.89,O);for(let i=-4;i<=4;i++)o.box(0,.058,i*.194,.72,.069,.112,i%4?N:ee,[.31,0,0]);for(const i of ve)ke(o,()=>o.tube(.382*i,0,0,.035,2.15,e?oe:ie,7))}),!e)je(o,a*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),o.at(0,.23,0,[0,0,-a*.061],()=>{ge(o,()=>o.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([i,s])=>[a*i,s]),-.141,.071,9013893,.081));for(let i=0;i<2;i++)o.box(a*(3.79+i*1.89),-.02,3.633+i*.18,1.78,.156,.123,O,[0,-a*.126,0]);for(let i=0;i<5;i++)o.box(a*3.83,.116,2.616+.14*i,.61,.056,.093,N,[0,-a*.126,0])});else{je(o,a*3.16,.712,.03,.274,3.51,[-.026,a*.028,0],!0);for(let i=0;i<4;i++)ge(o,()=>o.box(a*(1.79+.284*i),.297,.51,.193,.134,2.07,N,[0,-a*.035,0]))}}}function xi(o,e,a,r){const t=n=>Math.sign(n)*Math.pow(Math.abs(n),.55),i=be(3347+e),s=r?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const n of s){const l=a[n],c=a[n+1],h=(g,d)=>l[g]+d*(c[g]-l[g]),u=c[0]-l[0],f=r?n===2||n===6?2:n===3||n===4||n===7?1:Math.ceil(u/50):1,p=n===3||n===6;for(const g of ve){const d=(v,y,w)=>{const M=g>0?h(3,v)+1:-h(2,v)-14,k=h(1,v),b=h(4,v);return x(e*(b+(k+w)*t(Math.cos(y))),g*(13+M*.5+(M*.5+w)*t(Math.sin(y))),h(0,v))},m=(v,y)=>o.surface(e*g<0?v.map(w=>w.reverse()):v,y,!1,!1);for(let v=0;v<f;v++){const y=(v+(n===6?.179:.034))/f,w=(v+(n===5?.816:.967))/f,M=p?7.12:3.1+1.86*Math.sin(3*n+1.7*v+g),k=n===8?.75:n===3?1.04:n===6?1.43:1.09,b=Ct(n===3||n===7?9517097:v%3?10787458:7699576,i(.73,1.18)),T=r?[[y,-2],[y+.028,M],[w-.036,M],[w,-2]]:[[y,M],[w,M]],E=r?[-.46,-.38,-.069,.11,.42,.7,k,k+.065]:[-.38,.17,k];if(m(T.map(([P,I])=>E.map((H,U)=>d(P,H,I-(U===0||U===E.length-1?4.5:0)))),(P,I)=>r?P===0||P===2?N:I===0?O:I===1?oe:I===4?4803919:b:b),!r)continue;if((n===6||n===4||n===2)&&v===0){const I=[y+.064,w-.115];m(I.map(U=>[-.305,.21,.43,.74].map(Z=>d(U,Z,M+1.9))),O);const H=n===4?2:5;for(let U=0;U<H;U++){const Z=y+.08+U*(w-y-.2)/H,Oe=Z+.69*(w-y-.2)/H,De=M+2.81,C=[Z,Oe].map(F=>[-.22,.12,.368,.7].map(de=>d(F,de,De)));n===2?vt(o,()=>m(C,ee)):ge(o,()=>m(C,U===2?oe:N))}if(n===6&&g>0){const U=d(.036,.13,3.9);o.at(U.x,U.y,U.z,[0,-e*.291,0],()=>{o.box(0,0,0,33,32,21,O);for(let Z=-1;Z<=1;Z++)o.box(11*e,Z*11,0,23,8.2,19,Z===1?oe:ee),o.box(23*e,Z*11,0,1.25,6.72,16,N)})}}const V=p?.56:.16,L=M+.8,S=[y+.059,w-.064];if(g>0||n%2===1){const P=()=>m(S.map(I=>[V,V+.074,V+.173].map(H=>d(I,H,L))),v===1?oe:ie);p?vt(o,P):ge(o,P)}const A=(w+1/f+y)*.5,D=[-.298,.06,.35,.741,1.21];if(ge(o,()=>m([A-.014,A+.014].map(P=>D.map(I=>d(P,I,M-.84))),ee)),n<2||n>7||g<0)continue;const W=[y+.064,w-.092];for(const P of W){const I=d(P,-.43,1),H=d(P,.23,M+2),U=d(P,.83,M+1);o.beam(I.toArray(),H.toArray(),1.75,N,2.31,4),ke(o,()=>o.beam(H.toArray(),U.toArray(),.91,ie,1.1,4))}const j=d((y+w)*.5,-.11,M+.2),re=c[4]+c[1]-l[4]-l[1];o.at(j.x,j.y,j.z,[0,e*Math.atan2(re,u),0],()=>{const P=Math.hypot(re,u)*(w-y);o.box(0,0,0,5,10,P*.92,O);for(let I=-1;I<=1;I++){const H=P*(I===1?.098:.236);o.box(e*2.9,0,P*I*.28,1.88,7.8,H,I===-1&&n===5?oe:N),(I+v+n)%3===0&&o.box(e*4.1,1,P*I*.28,1.01,1.36,H*.59,new Ce(1.94,1.53,.857))}})}}}}function yi(o,e){for(const a of ve)o.at(51*a,124,-7,[.11,-.09*a,a*.48],()=>{const r=a>0?83:52;o.box(0,-4,0,18,14,r+6,N),o.box(0,6,0,11,9,r,O);for(let t=0;t<3;t++){const i=(t-1)*(r/3);if(o.box(0,18,i,10,26,r*.298,3621448),ge(o,()=>o.box(0,32,i,11,2,r*.311,t===0?oe:ee)),!!e){for(let s=-1;s<=1;s++)o.box(5.29*a,18,i+s*r*.089,1.3,24,.93,ie),o.box(5.31*a,18+8*s,i,1.5,1.07,r*.288,N);vt(o,()=>o.box(0,3,i,19,5,r*.264,ie))}}});o.at(-11,161,6,[0,-.27,0],()=>{if(o.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],N),o.box(0,17,4,38,5,56,oe),o.box(0,8,0,46,6,56,O),!!e){for(let a=-3;a<=3;a++)for(let r of ve)o.box(r*23.1,8,a*7.27,1.41,1.3,4.86,a===1?O:new Ce(1.42,1.19,.77));for(let a of ve)o.tube(14*a,26,7,3.1,41,ie,8),o.box(14*a,19,5,6,8,48,ee);ke(o,()=>o.tube(-6,48,9,1.72,62,ie,8,[Math.PI/2,0,0])),o.beam([-11,18,10],[-6,56,9],1.51,oe)}})}function wi(o,e){const a=new Ce(1.79,1.21,.61);for(const r of ve){for(const[t,i,s,n,l]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])o.at(r*t,i,s,[-.05,r*.108,-r*.15],()=>{if(o.fair([[-n*.56,l*.34,-10,-1],[-n*.42,l*.85,-14,6],[-n*.25,l,-16,9],[n*.35,l*.96,-16,10],[n*.49,l*.72,-10,6],[n*.54,l*.24,-6,2]],(u,f)=>f===2?O:u===4?N:vo,.439,e?12:8,1),o.box(0,8,2,l*1.32,4,n*.73,O),!e)return;const c=l===27?7:4,h=n*.71/c;for(let u=0;u<c;u++){let f=2+h*(u-.5*(c-1)),p=7+4*Math.cos(1.48*u+l);o.box(0,9+p*.25,f,l*1.17,p*.69,h*.86,u%3===0?N:O),ge(o,()=>o.box(-r*2,10+p*.57,f,l*.88,1.37,h*.74,u===2?oe:ee,[0,0,r*.174]));for(let g of[-1,0,1])o.box(-r*2,11+p*.57,f+h*.204*g,l*.89,.91,.82,O,[0,0,r*.174]);o.box(l*r*.517,10+p*.28,f,1.41,p*.75,h*.671,u===2?a:ie)}for(const u of ve){o.tube(u*l*.73,8,0,1.14,n*.785,N,6),ke(o,()=>o.tube(u*l*.73,9,0,.66,n*.678,ie,6));for(let f=-1;f<=1;f++)o.box(u*l*.732,9,f*n*.25,3.24,3.04,2.8,ee)}});e&&o.at(r*124,48,185,[0,.072*r,0],()=>{for(let t=-2;t<=2;t++){const i=25*t;o.box(0,6,i,17,12,20,N),ge(o,()=>o.box(0,12.67,i,15,2,19,t===0?oe:ie)),o.box(0,14,i,13,.91,14,O);for(let s=-2;s<=2;s++)o.box(0,15,i+s*2.65,11,1.6,1.28,ee)}ke(o,()=>o.tube(-r*9,12,0,1.19,138,ee,8))})}}const Ae=2105638,qt=790548,fe=7173243,Ne=12894647,_e=11251372,Fe=2570056,Mi=13077318,W0=9976362,Wt=new Ce(2.06,3.25,4.12),dt=new Ce(4.18,1.87,.51),ki=new Ce(9.8,19.5,31),Si=new Ce(31,10.8,2.3),U0=[-1,1];function zi(o,e){const a=t=>o.coat(t,pe.satin),r=be(40239);o.at(0,0,0,[0,0,Math.PI],()=>{o.hull([[-132,27,40,56],[-8,58,49,67],[307,62,53,68],[411,33,46,63]],qt);for(const t of U0){const i=[[-178,15,33,59,.29,28*t],[-80,23,38,73,.3,42*t],[-8,18,44,88,.35,63*t],[48,20,44,90,.26,65*t],[257,23,47,91,.3,68*t],[321,26,34,89,.38,69*t],[387,32,35,76,.3,57*t],[438,18,33,62,.41,59*t]];if(o.hull(i,(s,n)=>n===0&&t<0||n===4&&t>0?Ae:s===2?W0:s===4?Fe:n===2?Ne:fe),o.box(t*43,69,145,6,9,280,fe),o.box(t*34,68,144,10,2,263,Fe),o.box(t*93,59,196,16,30,225,Ae),o.box(t*94,72,193,12,8,195,_e),!!e){o.box(t*45,80,146,3,9,285,qt);for(let s=0;s<12;s++){const n=14+s*24;o.box(t*43.4,80,n,1.8,3.45,19,s===0||s>9?dt:Wt),o.box(t*39.5,86,n,11.1,3.4,23,Fe),o.box(t*38.75,84.18,n,8.2,.41,16.2,s===0||s>9?Si:ki),o.box(t*34.65,85.3,n,1.5,4.5,21.4,Ne),s%3===1&&o.box(t*34.6,87.8,n,1.45,.95,12.5,s>9?dt:Wt),o.box(t*42.7,80.7,n+10.3,3.9,18,3.2,fe),o.box(t*39,74,n,4.6,6,13,Ae),o.box(t*37.3,75,n,2.9,2.7,7.9,s%4?_e:dt),o.box(t*21,68.2,n,26,1,21.9,s%3===0?fe:Fe),o.box(t*24,68.74,n,4.24,.47,21.8,s%3===2?fe:_e),o.box(t*9.2,68.82,n,2.1,.67,23.75,s===2||s===9?dt:fe),(s===4||s===7)&&o.box(t*17,69.8,n,9,2.5,9,Ne),o.box(t*21,68.65,n-9,25,1,1.27,fe),s%3===1&&o.box(t*30,69,n,1.6,1.35,6,Wt)}o.tube(55*t,90.7,163,1.7,241,Ae,7),o.tube(78*t,90.7,163,1.9,241,Fe,7);for(let s=0;s<9;s++){const n=62+26*s;if(o.box(t*67,91.35,n,18,3.5,24,Ct(Ne,r(.52,1.1))),s%3===1){o.box(t*67,93.6,n,14,2.9,16,Ae);for(let l=-2;l<=2;l++)o.box(t*67,94.9,n+l*3,13,1.6,1.4,_e,[.36,0,0])}}o.at(130*t,47,186,[.034,.015*t,-.29*t],()=>{o.box(0,-6,0,61,13,257,Ae);for(let s=0;s<6;s++){const n=s*43-107;o.box(0,1,n,57,5,39,s===1?W0:fe),o.box(-t*4,5,n,41,6,34,qt);for(let l=-2;l<=2;l++)a(()=>o.box(-t*4,9,n+l*6,38,1.7,5.8,s%3?fe:_e,[-.65,0,0]));o.box(21*t,6,n,6,6,31,Fe),o.box(21*t,9,n+8,2.8,1.36,7,s%3?Ne:dt)}})}}if(o.hull([[-74,30,58,73],[8,44,62,84],[38,43,64,79]],Fe),o.hull([[290,43,64,77],[309,46,65,84],[376,32,58,74]],fe),e){for(let t=-4;t<=4;t++)o.box(t*8,80,304,6,9,29,t%3?fe:Fe),o.box(t*8,83,294,6.4,3.7,3.8,t%4?qt:dt);for(let t=-1;t<=1;t++)o.box(0,81.5,22+t*6,52,4,3,Ae)}o.at(0,45,-344,[-.064,0,0],()=>{o.hull([[-218,18,-19,4],[-168,39,-17,13],[81,58,-21,17],[212,49,-25,10]],Ae);for(const[t,i,s,n]of[[-15,-156,181,17.7],[19,-148,152,11.8],[18,24,144,19],[-23,43,102,12.8]])o.at(t,14,i,[0,0,0],()=>{const l=s*.87;if(o.lathe(0,0,[[0,.31*n],[.07*s,.85*n],[.14*s,n],[l,n],[.96*s,.65*n],[s,.31*n]],(c,h)=>c===2?h%9===1?fe:_e:Fe,e?12:8),!!e){for(const c of[.155,.49,.837]){const h=c*s;o.tube(0,0,h,n*1.085,6.3,Ae,12),a(()=>o.tube(0,0,h,n*1.096,3.3,Ne,12)),o.box(0,-.74*n,h,2.3*n,1.3*n,6,fe)}o.coat(()=>o.tube(0,0,s*.7,n*1.026,s*.197,n>16?_e:Mi,12),pe.foil),o.box(.4*n,.94*n,s*.5,4,3,s*.65,Ae),o.box(.4*n,n*1.06,s*.37,3,1.41,7,Wt)}});if(e)for(const t of U0){const i=t*44;o.tube(i,24,27,3.1,244,fe,7),a(()=>o.tube(i-4*t,27,25,1.45,248,_e,7));for(let s=0;s<11;s++){const n=-99+s*24;o.beam([i,24,n],[i+5*t,7,n+12],2.4,Ne),o.beam([i+5*t,7,n+12],[i,24,n+24],2.4,Ne),s%2&&o.box(i,24,n,11,6,4,Ae)}o.box(t*29,9,-178,9,9,65,Fe)}})})}const it=14013381,O0=15855067,ae=2635338,at=11548966,ne=9869715,q=5857643,me=1645342,B=4277321,Ft=12232588,ut=8660770,H0=13322542,Re=10118709,Lt=14921041,Pe=3623756,bt=(o,e,a)=>new Ce(o,e,a),Tt=bt(16,2.31,.74),r0=bt(2.12,9.6,21),ct=bt(1.58,1.08,.7),o0=bt(.94,1.52,1.98),Se=[-1,1];function Gt(o,e,a,r,t,i){const s=(n,l,c,h)=>{for(let u=0;u<5;u++){const f=(g,d)=>[n+Math.sin(g)*d,l-Math.cos(g)*d],p=u*ue/5;o.plate([f(p-.628,c*.4),f(p,c),f(p+.628,c*.4),[n,l]],r,r+.006*c,h)}};if(e){s(a,t,i,Lt);for(let n=0;n<4;n++){const l=(n-1.5)*.61;s(a+i*1.48*Math.cos(l),t+i*1.48*Math.sin(l),i*.25,Lt)}}else{o.tube(a,r-.05*i,t,1.16*i,.095*i,ae,20,[Math.PI/2,0,0]);for(const n of Se)o.box(a+n*i*1.45,r-.04*i,t,1.64*i,.064*i,.81*i,O0),o.box(a+n*i*1.6,r-.015*i,t,1.3*i,.029*i,.29*i,at);s(a,t,i,O0)}}function bo(o,e,a,r,t,i,s){const n=s?24:8;gi(o,e,a,r,t,i,s),o.at(e,a,r,[0,0,0],()=>{const l=(c,h)=>o.lathe(0,0,c.map(([u,f])=>[u*t,f*t]),h,n);if(o.coat(()=>l([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(c,h)=>c===1?Ft:h%3===0?q:B),pe.satin),s){for(let c=0;c<4;c++)o.tube(0,0,(-.95-c*.26)*t,1.21*t,.083*t,c===2?me:ne,20);l([[-.047,1],[.05,.93],[.096,.79]],(c,h)=>h%2?B:q)}if(o.tube(0,0,t*.112,t*.801,t*.061,i?Tt:r0,n),s){o.tube(0,0,t*.16,t*.692,t*.02,B,n),o.tube(0,0,t*.184,t*.631,t*.023,i?Tt:r0,n);const c=i?bt(4.81,.533,.182):bt(.29,2.78,5.96);o.tube(0,0,t*.202,t*.561,t*.015,c,n),o.tube(0,0,t*.216,t*.432,t*.018,i?Tt:r0,n);for(let h=0;h<14;h++){const u=h*ue/14;o.box(Math.sin(u)*t*.603,Math.cos(u)*t*.603,t*.211,t*.039,t*.151,t*.04,h%2?c:q,[0,0,-u]),o.box(Math.sin(u)*t*.748,Math.cos(u)*t*.748,t*.174,t*.096,t*.209,t*.069,q,[0,0,-u])}}})}const xo=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function Ai(o,e){const a=new t0(5.4,811+o),r=e?20:8,t=e?2:1,i=o?Pe:it,s=o?Lt:at;if(a.fair(o?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(n,l)=>n===0?s:l===2||l===6?o?ut:ae:i,.68,r,t),a.coat(()=>a.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(n,l)=>n<3?1319468:i,.95,r,t),pe.metal),e){for(const n of[-2.89,-.54])a.fair([[n,.844,.43,n<-1?1.46:1.563],[n+.128,.85,.44,n<-1?1.48:1.55]],B,.91,r,1);for(let n=0;n<7;n++)a.box(0,1.236-n*.077,1.16+.26*n,.68-.029*n,.076,.17,me,[-.26,0,0])}for(const n of Se){const l=(c,h,u,f=.2)=>a.plate(c.map(([p,g])=>[p*n,g]),h-f,h,u,e?.066:0);if(!o)a.at(0,.23,0,[0,0,-n*.061],()=>{l([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,i,.4),l([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,ae),l([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,s),l([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,ae),e&&(Gt(a,!1,n*6.22,.036,2.93,.38),l([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,ne),a.tube(7.77*n,0,2.78,.163,3.5,B,9))}),a.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(c=>[...c,0,1.86*n]),(c,h)=>c===2?s:h===2?ae:i,.81,r,t),a.at(2.18*n,.41,0,[0,0,n*.96],()=>{l([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,ae),l([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,s),e&&l([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,it)});else if(l([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,ut,.61),a.fair([[-7.35,.065,.07,.22,0,n*5.31],[-4.9,.48,-.4,.66,0,n*4.7],[-1.8,1.14,-.99,1.45,0,n*4.17],[1.21,1.26,-1,1.55,0,n*4.17],[3.19,.99,-.7,1.15,0,n*4.17]],(c,h)=>c===0?Lt:h===0||h===4?Pe:c===3?Re:H0,.83,r,t),a.at(4.8*n,.26,0,[0,0,-n*.48],()=>{l([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Pe,.34),l([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,H0)}),a.at(3.96*n,.75,0,[0,0,n*1.14],()=>{l([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,ut,.28),l([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,Lt)}),e){Gt(a,!0,n*2.87,.32,-1,.43);for(let c=0;c<9;c++)a.box(n*4.17,1.566+c*.008,-1.49+c*.26,.86,.04,.157,me)}if(e){a.tube(n*1.014,-.18,1.62,.22,4.39,B),a.box(n*1.16,.14,4.51,.21,.14,.18,o0);for(let c=0;c<5;c++)a.tube(n*1.09,.063,2+c*.46,.274,.09,Ft)}}e&&bi(a,o);for(const[n,l,c,h]of xo[o])bo(a,n,l,c,h,o,e);return a}const yo=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function st(o,e,a,r,t,i,s,n,l,c){const h=o.rand,u=t>50,f=i/n;for(let p=0;p<n;p++){const g=p/n,d=a+i*g,m=u?1-.266*g-.043*Math.cos(p*4.7):1-.5*g,v=r+s*(u?.138*(g-.31):0),y=e+(u?.046*t*Math.sin(p*2.87):0);if(o.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([w,M,k])=>[v+w*s*m,t*M*m,d+k*f,d+f*(.837-k*.51),.237,y]),(w,M)=>M===0||M===4||M<0?B:l),o.box(y,d+f*.813,v,t*m*.817,f*.47,s*.714*m,me),c&&u)for(const w of Se){const M=y+w*t*m*.474;o.at(M,d+.76*f,v,[0,0,-w*.177],()=>{o.coat(()=>o.box(0,0,0,t*.067,f*.122,s*m*.48,ne),pe.satin),o.box(-w*.92,-.56,-.078*s*m,t*.081,f*.214,s*m*.175,ae);for(let k=-3;k<=3;k++){const b=k*s*m*.069;o.box(.025*w*t,-f*.396,b,1.84,f*.49,s*m*.041,k===2?Ft:B),k%2===0&&o.box(.042*w*t,-f*.312,b,1.46,.74,s*m*.032,k===-2?ct:q)}})}if(c||p===n-1)for(const w of Se)for(let M=-5;M<=5;M++)h()<.8&&o.box(y+w*t*m*(.491-.0022*Math.abs(M)),d+f*.5,v+s*m*M*.058,.96,1.21,s*m*.031,h()>.62?o0:ct)}o.box(e,a+i,r,t*.53,3,s*.48,l),u&&o.at(e,a+i,r,[0,0,0],()=>{const p=s*.067;if(o.fair([[-s*.409,t*.106,-5,.9],[-s*.286,t*.214,-6,p*.72],[-s*.115,t*.341,-4,p],[s*.159,t*.283,-3,p*.674],[s*.34,t*.246,-5,2.7]],(g,d)=>d===2?ne:d===6?ae:q,.451,c?12:8,1),!!c){for(const g of Se){const d=s*.083;o.at(g*t*.308,0,.163*s,[.061,-g*.091,-g*.13],()=>{o.box(0,0,0,.11*t,7,s*.47,ae),o.coat(()=>o.barrel(0,1,[[-s*.285,.971],[-s*.204,t*.066],[s*.182,t*.066],[s*.22,1.87]],Ft,12),pe.satin);for(let m=0;m<8;m++)o.tube(0,1,s*(m*.043-.168),t*.069,1.68,m%4?me:ne,9);o.hull([[-.181*s,2.67,1,d*.78],[-s*.088,2.63,1,d*1.27],[.081*s,2.06,1,d*.43]],B)});for(let m=0;m<4;m++){const v=-s*.37+m*s*.051;o.box(t*g*.113,p*(.383+m*.164),v,t*.196,2.57,s*.035,m%3?q:me,[-.169,0,0])}}o.coat(()=>o.box(t*.103,p*.87,-s*.054,.17*t,4.5,s*.12,ne),pe.foil)}})}function zt(o,e,a,r,t,i){o.tube(e,a+t*.47,r,t*.025,t,i,6,[Math.PI/2,0,0]),o.tube(e,a+t,r,t*.014,t*.57,ne,6,[Math.PI/2,0,0]),o.box(e,a+t*1.27,r,1.28,.93,1.28,Tt),t>35&&(o.tube(e,a+t*.19,r,t*.075,t*.34,B,8,[Math.PI/2,0,0]),o.box(e,a+.69*t,r,t*.267,1.023,1.73,q),o.tube(e+.114*t,a+t*.72,r,.521,t*.19,ne,6,[Math.PI/2,0,0])),o.box(e,a+t*.79,r,t*.33,t*.033,t*.047,i)}function Nt(o,e,a,r,t,i,s,n,l){const c=o.rand,h=l?Pe:ae;o.box(a,r,t,s,29,i,me);for(let f=-1;f<=1;f++)o.coat(()=>o.tube(a+e*.5*s,r+f*8,t,3.51,i*.988,f===1?Ft:B,8),pe.metal);const u=n?Math.ceil(i/18):5;for(let f=0;f<u;f++){const p=i/u,g=t+p*(f+.5-u/2),d=c(.78,1.11),m=a+e*s*.46;if(o.box(m,r,g,d*s,29,p*.76,f%3?h:q),n){for(let v=0;v<5;v++){const y=c(1.3,7);o.coat(()=>o.box(m+e*d*s*.5,r+c(-14,14),g+c(-.37,.37)*p,y,c(1,8),c(1.8,7),[ne,q,me,B][v%4]),v%4===0?pe.foil:pe.satin)}if(f%5!==4)for(let v=-1;v<=1;v++)o.box(m+e*d*s*.52,r+(f%2?6:-7),g+v*4,1.62,1.48,2.42,f%3?ct:o0)}}}function pt(o,e,a,r,t,i,s,n,l){o.at(e,a,r,[t,0,0],()=>{o.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([h,u])=>[h*i,u*s]),-5,2.9,me,.046);for(const h of Se)o.box(h*i*.46,3.2,0,i*.098,1.93,s*.916,l);const c=Math.floor(s/5);for(let h=0;h<c;h++){const u=((h+.5)/c-.5)*s*.94;if(h%11<3)o.box(0,3.7,u,i*.71,1.96,3.72,h%2?q:B);else for(let f=-1;f<=1;f++){const p=o.rand(.78,4.16);o.box(f*.202*i,2.9+.5*p,u,i*.181,p,o.rand(1.1,4.6),o.rand()>.57?q:ae)}h%7===1&&o.box(.32*i,5.86,u,1.57,.72,2.48,ct)}})}function Li(o,e){const a=o.rand;o.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(r,t)=>t===0||t===4?me:t===2?ae:B);for(const r of Se){const t=s=>s.map(([n,l])=>[n*r,l]),i=[[-623,11,7,24,0,23*r],[-544,24,11,39,0,38*r],[-330,34,16,49,0,48*r],[-113,44,17,59,0,65*r],[83,53,16,70,0,81*r],[247,54,12,67,0,81*r],[406,41,12,66,0,65*r],[510,33,12,49,0,58*r]];if(o.fair(i,(s,n)=>n===4||n===0?q:s===3||s===0?ae:s===2&&n===2?ne:it,.324,e?20:8,e?2:1),o.fair(i.map(([s,n,l,c,h,u])=>[s,n,-c*.94,-l,h,u]),(s,n)=>s===3?at:n===6?q:ne,.38,10,1),o.plate(t([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,ae,.095),o.plate(t([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,it,.11),o.plate(t([[115,127],[163,136],[163,221],[118,224]]),46,50,at,.05),o.plate(t([[114,244],[168,244],[165,251],[117,251]]),46,50,at),Nt(o,r,r*164,1,222,286,19,e,0),o.at(r*76,0,-252,[0,-r*.116,0],()=>Nt(o,r,13*r,0,0,383,17,e,0)),o.at(r*52,0,-495,[0,-r*.135,0],()=>Nt(o,r,7*r,0,0,125,13,e,0)),o.box(r*61,0,499,69,74,53,q),o.tube(r*134,-7,365,27,156,q,12),e){Gt(o,!1,138*r,48.28,301,10);for(let s=0;s<4;s++){const n=r*(48+s*7.6),l=48+s*5.21,c=-342+112*s;pt(o,n,l,c,-.046,18+s,66+s*6,!0,ne)}for(let s=0;s<21;s++){const n=-350+s*19.4,l=48+s*.942,c=r*(27+s*.659);o.box(c,l+1.51,n,3.01,3.59,14.6,B,[-.046,0,0]),s%3===2&&o.box(c,l+3.64,n,1.48,.86,3.16,ct)}pt(o,92*r,68,134,.019,23,149,!0,ae),pt(o,48*r,66,384,.037,19,92,!0,q);for(let s=0;s<6;s++){const n=57+s*44;o.hull([[n-12,5,34,58,.22,111*r],[n,7,36,72,.26,111*r],[n+18,5,35,68,.24,111*r]],s===2?at:q),o.box(111*r,70,n,6,4,3.1,ne)}for(let s=0;s<17;s++)o.box(r*124,50,7+s*6,23,3,4.1,s%2?B:me),o.box(r*82,46,393+s*5.5,49-s*1.6,24,4.56,q,[.132,0,0]);for(let s=0;s<56;s++){const n=a(-478,352),l=r*(42+.059*(n+475)),c=42+Math.min(24,.043*(n+478));o.box(l+a(-12,12),c,n,a(3,13),a(1,10),a(4,18),Ct(it,a(.36,1)))}for(let s=0;s<4;s++)st(o,r*143,42,106+s*69,26,13,32,2,B,!1),zt(o,r*143,56,106+s*69,a(11,29),q)}}if(o.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],at),e)for(let r=0;r<150;r++){const t=-548+r*6.32,i=Math.min(29,10+(t+548)*.033),s=Math.min(67,26+.047*(t+548));for(const n of Se)o.box(n*i,s+2,t,1.83,1.84,3,r%11?me:o0);r%12===0&&o.box(0,s+1.7,t,i*1.82,1.3,1.2,it)}st(o,-60,62,259,91,60,234,4,ne,e),st(o,-63,121,299,61,43,96,3,it,e),st(o,67,55,319,65,34,155,3,ae,e);for(const r of Se)if(o.box(-60+r*38,93,265,24,7,137,ae),o.box(-60+r*47,98,265,3,8,126,ne),e)for(let t=0;t<16;t++){const i=209+t*7;o.box(-60+r*50,97,i,5,3,4,t%4===3?B:q),o.beam([-60+r*47,96,i],[-60+r*31,76,i],1.44,B)}if(zt(o,-64,157,309,58,q),zt(o,-49,121,220,49,q),e)for(let r=0;r<8;r++)zt(o,a(-83,-39),155,a(276,318),a(10,36),B)}function Ti(o,e){o.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(r,t)=>r===1?Re:t===2?ut:Pe,.61,e?28:10,e?2:1);for(const r of Se){const t=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],i=t.map(([s,n,l,c,h])=>[s,n,l,c,0,h*r]);o.fair(i.map(([s,n,l,c,h,u])=>[s,n*.918,l*.59,c*.51,h,u]),B,.42,10,1);for(const s of Se)o.fair(i.map(([n,l,c,h,u,f])=>[n,l*.95,s>0?13:c*.97,s>0?h+12:-14,u,f]),(n,l)=>n===0||n===3?Re:l%4===2?n<7?ut:B:l%4===0?Pe:n===8?q:ne,.55,e?24:8,e?2:1);o.hull([[-72,41,-34,36,.1,115*r],[93,98,-58,46,.3,109*r],[281,67,-49,39,.21,89*r]],Pe),xi(o,r,t,e),o.tube(116*r,0,267,39,105,B,12);for(let s=1;s<t.length-1;s++){const[n,l,c,h,u]=t[s],[f,p,,,g]=t[s+1],d=g+p-u-l,m=f-n;o.at(r*(u+l+d*.5-13),0,n+m*.5,[0,r*Math.atan2(d,m),0],()=>{Nt(o,r,0,0,0,Math.hypot(d,m)*.98,13,e,1)}),e&&(o.at(r*u,h+11,n,[0,0,0],()=>{for(let v=-2;v<=2;v++)o.box(v*5,0,2,3,9,21,v%2?q:Re)}),(s===3||s===6)&&st(o,u*r,h+4,n,41,17,66,3,Re,!0))}if(e){Gt(o,!0,r*244,98,-89,21),pt(o,r*213,89,45,.086,29,114,!0,Re),pt(o,r*246,92,-208,-.104,35,91,!0,Re),pt(o,r*246,-78,-208,.104,33,64,!0,B);for(let s=0;s<9;s++){const n=-.85+s*.209,l=r*(106+Math.cos(n)*151),c=-92+Math.sin(n)*283,h=102-32*n*n;o.at(l,h,c,[0,-r*n*.6,0],()=>{o.at(0,-2,0,[0,.269*r,-.056*r],()=>{const u=38+10*Math.cos(s*1.739);o.fair([[-16,u*.24,-19,-5],[-8,u*.88,-24,2],[0,u,-25,5],[7,u*.83,-22,3],[19,u*.29,-26,-4]],(f,p)=>f===1?q:p===2?Pe:B,.535,12,2),o.coat(()=>o.tube(0,3,0,2.16,u*1.87,s%3===0?Re:q,9,[0,Math.PI/2,0]),pe.satin);for(let f=-4;f<5;f++)o.box(f*u*.2,4.88,0,3.82,2.93,4.3,f===3?ct:me)})})}for(let s=0;s<9;s++)o.tube(r*142,58,51+13*s,5,71,s%3?q:B,8,[0,Math.PI*.5,0]),o.box(r*112,66,51+13*s,8,3,6,Tt)}}for(const r of Se)o.at(0,0,0,[0,0,0],()=>{o.hull([[-452,4,-7,7,.18,107*r],[-340,22,-21,19,.34,182*r],[-190,28,-26,27,.17,187*r],[5,23,-33,39,.29,157*r]],(t,i)=>i===2?Re:i===6?q:Pe)}),st(o,r*99,44,96,33,41,77,4,ut,e);const a=e?58:20;o.at(0,88,-14,[-Math.PI/2,0,0],()=>{o.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(r,t)=>r===1||r===6?Re:r===2||r===5?t%3===1?ct:me:r===8?ne:Pe,a)}),yi(o,e),zt(o,0,182,-14,73,Re),st(o,0,65,173,81,36,132,4,q,e)}const wo=o=>o?.565:.67;function Vi(o,e){const a=new t0(72,o?182:641);o?Ti(a,e):(Li(a,e),wi(a,e)),vi(a,o,e);for(const[r,t,i,s]of yo[o])bo(a,r,t,i,s,o,e);return o||zi(a,e),a}function Ri(){const o=new w0(x(),13),e=new $,a=new jo;return{set(r,t){e.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(t.matrixWorld),a.setFromProjectionMatrix(e,r.coordinateSystem,r.reversedDepth)},visible(r){return o.center.copy(r),a.intersectsSphere(o)}}}function Ei(o,e,a,r,t,i,s,n){const l=new Vt,c=r.shadowSize,h=Qe(c,2670,10500,t),u=Array.from({length:6},()=>new x0(0,0,0,0)),f={...a.shared,silhouette:{value:h.map},fleetLight:{value:new $},pitch:{value:1/c},shadowPixel:{value:.98*5340/c},bursts:{value:u}},p=pi(e,t,o,s,f),g=s0(f,!0),d=s0(f),m=s0(f,!1,!0),v=new DataView(n);let y=0;const w=(C,F,de=!0)=>{const z=C.mesh(new Vt,F).geometry;if(de){const R=v.getUint32(y,!0);if(R!==z.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const ce=new Uint8Array(n,y+4,R);if(z.setAttribute("access",new _t(ce,1,!0)),y+=R+4,F===g){const X=new Uint8Array(n,y,R*3);z.setAttribute("returnLight",new _t(X,3,!0)),y+=X.length}}return z},M=[0,1].map(C=>[!1,!0].map(F=>w(Vi(C,F),g).scale(1,wo(C),1))),k=[0,1].map(C=>[!1,!0].map(F=>{const de=F?m:d,z=new y0(w(Ai(C,F),de),de,112);return F&&p.add(z),z.instanceMatrix.setUsage(Rt),z.frustumCulled=!1,o.add(z),z})),b=new t0(2);b.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),b.box(-.21,.12,-.06,.31,.25,1.18,2435116);const T=new y0(w(b,d,!1),d,470);T.frustumCulled=!1,T.instanceMatrix.setUsage(Rt),o.add(T);const E=be(718),V=new _,L=x(),S=x(),A=Array.from({length:80},()=>({r:E(.18,1.24),speed:E(.34,1.1),dir:x(E(-1,1),E(-1,1),E(-1,1)).normalize(),spin:x(E(-1,1),E(-1,1),E(-1,1)).normalize()}));function D(C){T.count=0;for(const F of C.blasts){if(!F.live||F.kind||F.p.distanceToSquared(C.pilot.p)>1650**2)continue;const de=F.age/F.ttl;for(let z=0;z<10&&T.count<470;z++){const R=A[(z+Math.floor(F.seed))%A.length];S.copy(F.p).addScaledVector(R.dir,(.08+2.86*de*R.speed)*F.size),V.setFromAxisAngle(R.spin,F.age*(1+R.r*5)+F.seed),L.setScalar(R.r*(1-G.smoothstep(de,.67,1))),T.setMatrixAt(T.count++,j.compose(S,V,L))}}T.instanceMatrix.needsUpdate=!0}for(const C of i){const F=new Pt(M[C.side][+(C.p.length()<3500)],g);F.matrix.copy(C.transform),F.matrixAutoUpdate=!1,F.castShadow=!0,l.add(F),C.mesh=F}h.draw(e,l,x(0,0,-1125),s);const W=mi(l);o.add(l);const j=new $,re=x(1,1,1),P=x(),I=[],H=new Kt(x(),s),U=new Kt;function Z(C){H.origin.copy(C);for(const F of i)if(!(H.distanceSqToPoint(F.p)>F.radius*F.radius)&&(U.copy(H).applyMatrix4(F.inv),F.mesh.geometry.boundsTree.raycastFirst(U,mt)))return!0;return!1}const Oe=Ri();function De(C,F){Oe.set(F,o),D(C),f.fleetLight.value.copy(o.matrixWorld).invert().premultiply(h.matrix);for(const z of k)for(const R of z)R.count=0;const de=Math.min(520,119*F.projectionMatrix.elements[5])**2;p.begin();for(const z of C.craft)if(!z.death){const R=z.p.distanceToSquared(C.pilot.p)<de&&Oe.visible(z.p),ce=k[z.side][Number(R)];ce.material===m&&p.assign(z,ce.count),ce.setMatrixAt(ce.count++,j.compose(z.p,z.q,re))}p.draw();for(const z of k)for(const R of z)R.instanceMatrix.clearUpdateRanges(),R.count&&(R.instanceMatrix.addUpdateRange(0,R.count*16),R.instanceMatrix.needsUpdate=!0);for(const z of i)z.mesh.geometry=M[z.side][+(C.pilot.p.distanceToSquared(z.p)<3500**2)];I.length=0;for(const z of C.blasts)z.live&&(z.energy=z.size*z.size*Math.exp(-4*z.age/z.ttl),z.power=z.energy/(100+z.p.distanceToSquared(C.pilot.p)),I.push(z));I.sort((z,R)=>R.power-z.power);for(let z=0;z<u.length;z++){const R=I[z];if(!R){u[z].w=0;continue}P.copy(R.p).applyMatrix4(o.matrixWorld),u[z].set(P.x,P.y,P.z,R.energy*1.61)}a.shared.flashLight.value.copy(u[0]),a.shared.occlusion.value=Z(C.pilot.p)?.052:1,P.set((C.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(C.pilot.q).applyQuaternion(o.quaternion),a.shared.ionLight.value.set(P.x,P.y,P.z,C.flash*136)}return{update:De,clearance:W}}const Di=`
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
}`,Fi=`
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
}`;function B0(o,e,a,r){const t=new qo(2,2),i=new Wo;i.setIndex(t.index),i.setAttribute("position",t.getAttribute("position"));const s=(p,g)=>{const d=new ho(new Float32Array(r*g),g);return i.setAttribute(p,d),d.setUsage(Rt)},n=s("start",3),l=s("stop",3),c=s("style",4),h=new e0({vertexShader:Di,fragmentShader:Fi,uniforms:{noise:{value:e}},transparent:!0,depthWrite:!1,blending:a?Uo:Oo,side:mt,forceSinglePass:!0}),u=new Pt(i,h);u.frustumCulled=!1,u.renderOrder=a?3:4,o.add(u);let f=0;return{add(p,g,d,m,v,y){f>=r||(n.setXYZ(f,p.x,p.y,p.z),l.setXYZ(f,g.x,g.y,g.z),c.setXYZW(f,d,m,v,y),f++)},submit(){i.instanceCount=f;for(const p of[n,l,c])p.clearUpdateRanges(),f&&p.addUpdateRange(0,f*p.itemSize),p.needsUpdate=!0;f=0}}}function Pi(o,e,a){const r=B0(o,e,!1,3200),t=B0(o,e,!0,370),i=x(),s=x(),n=x(),l=x(),c=be(514),h=Array.from({length:97},()=>x(c(-1,1),c(-1,1),c(-1,1)).normalize().multiplyScalar(c(.21,1))),u=[];for(const f of a)for(const[p,g,d,m]of yo[f.side])u.push({p:x(p,g*wo(f.side),d+4).applyMatrix4(f.transform),size:m*f.scale*3.6,side:f.side});return function(p){const g=p.pilot.p;for(const d of u)r.add(d.p,d.p,d.size,1,d.side,.81);for(const d of p.craft){if(d.death)continue;const m=g.distanceTo(d.p),v=l.subVectors(g,d.p).normalize().dot(n.set(0,0,1).applyQuaternion(d.q));if(!(v<-.23))for(const[y,w,M,k]of xo[d.side]){i.set(y,w,M+.25).applyQuaternion(d.q).add(d.p),s.set(y,w,M+2.3).applyQuaternion(d.q).add(d.p);const b=Math.max(k*(d.side?3.34:4.11),Math.min(10,m*.006));r.add(i,i,b,1,d.side,(d.side?.41:.52)+v*.29),m<360&&r.add(i,s,k*2.01,0,d.side,.3)}}for(const d of p.pulses)if(d.live){const m=d.p.distanceTo(g),v=d.large?4.41:d.player?.57:1.041,y=d.large?.063:d.player?.013:.023;l.copy(d.velocity),p.inheritMotion&&d.owner.velocity&&l.sub(d.owner.velocity),s.copy(d.p).addScaledVector(l,-Math.min(y,d.age+.002)),r.add(d.p,s,v+m*.00118,0,d.side,d.large?.81:d.player?1.4:.81),m<860&&r.add(d.p,d.p,v*2.8,1,d.side,.43)}p.flash>0&&(i.set(p.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(p.pilot.q).add(g),r.add(i,i,1.9,1,0,p.flash*32));for(const d of p.blasts)if(d.live){const m=d.age/d.ttl,v=d.p.distanceTo(g),y=d.size*(.15+.98*Math.sqrt(m)),w=Math.exp(-m*6.8),M=G.smoothstep(v/d.size,1.7,8);if(r.add(d.p,d.p,d.size*(1.42+M*1.03+w),1,2,(.067+M*.363)*w),!d.kind){t.add(d.p,d.p,y,2,m,d.seed);for(let b=1;b<=3;b++)n.copy(h[(b*31+Math.floor(d.seed))%h.length]),i.copy(d.p).addScaledVector(n,y*.83),t.add(i,i,y*(.33+b*.12),2,Math.min(1,m+b*.043),d.seed+b*3)}const k=v>2500?3:v>860?11:31;if(m<.79)for(let b=0;b<k;b++)n.copy(h[(b+Math.floor(d.seed))%h.length]),i.copy(d.p).addScaledVector(n,d.size*(.16+3.37*m)),s.copy(i).addScaledVector(n,-d.size*.24),r.add(i,s,Math.max(.082,d.size*.013),0,2,Math.exp(-m*3.1))}r.submit(),t.submit()}}const te=G.clamp,se=(o,e)=>1-Math.exp(-o*e),Ci=new _().setFromEuler(new Zt(.274,-.455,.035,"YXZ")),N0=new _,c0=new _,$e=x(),we=x(),ft=x(),le=x(),Ii=314,ji=586,ba=964,qi=1048;function Mo(o,e,a){return e.throttleAxis&&(o.lever=te(o.lever+e.thrust*a*.86,0,1)),e.brake&&(o.lever=0),o.jet=!!(e.throttleAxis&&o.air>.146),o.airbrake=!!(o.jet&&(e.drift||e.brake)),o.drifting=!!(!o.jet&&e.drift&&!e.brake),e.throttleAxis&&o.assist?o.lever:e.thrust}function ko(o,e,a,r,t){const i=Math.sin(a),s=Math.cos(a),n=(i*.98*G.smoothstep(r,60,290)+e.yaw*.185)*t,l=e.yaw*1.31-a;return o.set(e.pitch*1.46*t+i*n,s*n-e.x*.43*t,e.roll?e.roll*2.56:te(Math.atan2(Math.sin(l),Math.cos(l))*5.9,-3.4,3.4))}function l0(o,e,a,r,t,i=!1){const s=Math.min(r*.43,t*.413),n=Math.hypot(e,a),l=Math.max(0,(n/s-.066)/.934),h=(i?.74*Math.tanh(l*(.39+.35*l)/.74):Math.min(1,l*(.39+.61*l)))/Math.max(.001,n);o.dx=e*h,o.dy=a*h}class xa{constructor(e){this.world=e,this.up=x(),this.position=x(),this.orientation=new _,this.velocity=x(),this.spin=x(),this.vector=x(),this.angular=x(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(Ci),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=this.lever=0,this.jet=this.airbrake=this.drifting=!1,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(e,a,r){this.world&&(a=this.world.drive(this,a,e));const{position:t,orientation:i,velocity:s,spin:n}=this,{pitch:l,yaw:c,roll:h,brake:u}=a,f=Mo(this,a,e),p=this.jet?0:a.x,g=this.jet?0:a.y,d=a.boost&&!this.drifting&&!this.airbrake,m=this.guided?1:2;(p||g||f||l||c||h||d)&&(this.departed=!0,this.lens&&(p||g||f||d)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+e*20)),this.jolt*=Math.exp(-5*e);const v=d&&!u?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*e)+Math.max(0,v-this.boost)*e*15),this.boost+=(v-this.boost)*se(v?7.1:4.8,e);const y=1/(1+Math.max(0,s.length()/m-445)*49e-5);$e.set(l*1.028*y,c*1.01*y,h*1.81*Math.sqrt(y));const w=a.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(w){const V=G.smoothstep(this.air,.009,.37);ft.copy(this.up).applyQuaternion(c0.copy(i).invert());const L=V*G.smoothstep(Math.hypot(ft.x,ft.y),.12,.52),S=Math.atan2(ft.x,ft.y)-this.bank,A=this.bank+L*Math.atan2(Math.sin(S),Math.cos(S));!h&&L>0&&(this.bank=Math.atan2(Math.sin(A),Math.cos(A)));const D=(this.battle?1.45:1.1)*y*(1-.32*V),W=l*D+L*(1-G.smoothstep(Math.abs(l),0,.21))*te(ft.z*1.16,-.57,.57),j=c*D,P=te(c*(1.57-.58*V)-p*(.47-.16*V),-1.49,1.49)-A,I=h?h*2.18:te(Math.atan2(Math.sin(P),Math.cos(P))*4.56,-2.86,2.86);$e.set(Math.cos(this.bank)*W+Math.sin(this.bank)*j,Math.cos(this.bank)*j-Math.sin(this.bank)*W,I),this.jet&&ko($e,a,A,s.length(),y)}this.angular.subVectors($e,n).clampScalar(-1,1),n.lerp($e,se(u?13:8.85,e)),w&&!h?this.bank=te(this.bank+n.z*e,-Math.PI,Math.PI):this.bank=0;const M=n.length();if(M>1e-5&&(N0.setFromAxisAngle($e.copy(n).divideScalar(M),M*e),i.multiply(N0).normalize()),w){const V=Math.cos(n.z*e),L=Math.sin(n.z*e);n.set(V*n.x+L*n.y,V*n.y-L*n.x,n.z)}const k=d?1:this.airbrake?Math.min(f,.32):f,b=this.guided?157:this.battle?ji:Ii;if(c0.copy(i).invert(),we.copy(s).applyQuaternion(c0),le.set(p,g,-k).clampLength(0,1),u)le.copy(we).multiplyScalar(-4.25).clampLength(0,179*m);else if(this.drifting)le.setScalar(0);else if(this.assist||this.guided){const V=this.battle?113+Math.min(490,1.29*Math.abs(we.z)):m*65+Math.min(m*430,(this.guided?.62:1.07)*Math.abs(we.z)),L=this.guided?0:e,S=2.24,A=(p*68-we.x-n.y*we.z*L)*S+n.y*we.z,D=(g*68-we.y+n.x*we.z*L)*S-n.x*we.z,W=Math.min(1,V/Math.max(.001,Math.hypot(A,D)));le.x=A*W,le.y=D*W,le.z=te((le.z*(k<0?92:b+(482*m-b+(this.guided?5480:4998)*this.travel)*this.boost)-we.z)*1.28,-m*((this.battle?149:76)+115*this.boost+74*this.kick),m*(this.battle?131:76)+154*this.travel)}else le.x*=48,le.y*=48,le.z*=m*(61+125*this.boost+54*this.kick);this.vector.lerp($e.set(le.x/57,le.y/57,le.z/180).clampScalar(-1,1),se(13,e));const T=this.drifting?0:te(-le.z/(103*m)+Math.max(0,-we.z)*.00182,0,1.24);this.throttle+=(T-this.throttle)*se(T>this.throttle?9.4:5.4,e),s.addScaledVector(le.applyQuaternion(i),e),this.world?.atmosphere(this,e);const E=this.guided?524+5610*this.travel:qi+5086*this.travel;s.lengthSq()>E*E&&s.setLength(E),s.lengthSq()<1e-4&&s.setScalar(0),t.addScaledVector(s,e),this.range<2e4&&r?.(this),this.world?.contact(this)}}function ya(o,e,a){const r=new Set,t={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},i={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0,pointer:null},s=new jt,n=new jt;function l(){const{x:b,y:T}=n;i.pointer=b<0||T<0||b>=innerWidth||T>=innerHeight?null:s.set(2*b/innerWidth-1,1-2*T/innerHeight)}function c(b){if(b.pointerType==="touch"){i.pointer=null;return}n.set(b.clientX,b.clientY),l()}window.addEventListener("resize",()=>{i.pointer&&l()});const h=new jt;let u=0,f=0;const p=new jt;let g=!1;const d=b=>Number(r.has(b)),m=()=>{r.clear(),g=!1,u=f=0,Object.assign(i,{drag:!1,orbit:!1,dx:0,dy:0})},v={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyF:"regroup",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",b=>{b.ctrlKey||b.metaKey||b.altKey||b.target.tagName==="BUTTON"&&["Space","Enter"].includes(b.code)||((v[b.code]||b.code.startsWith("Arrow")||["Space","PageUp","PageDown"].includes(b.code))&&b.preventDefault(),!b.repeat&&(r.add(b.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","PageUp","PageDown","Space","ShiftLeft","ShiftRight"].includes(b.code)||b.code.startsWith("Arrow"))&&e("takeover"),v[b.code]&&e(v[b.code])))}),window.addEventListener("keyup",b=>r.delete(b.code)),window.addEventListener("blur",()=>{i.pointer=null,m()}),o.addEventListener("contextmenu",b=>b.preventDefault());const y=()=>{i.dx=i.dy=0};o.addEventListener("pointerleave",()=>{i.drag||(i.pointer=null,y())}),o.addEventListener("pointerenter",b=>{c(b),g=!!b.relatedTarget?.closest?.("button,#panel"),g&&(p.set(b.clientX,b.clientY),y())}),o.addEventListener("pointerdown",b=>{!b.isPrimary&&b.pointerType!=="touch"||(g=!1,o.setPointerCapture(b.pointerId),c(b),i.orbit=b.button!==0||b.altKey,i.orbit||(e("takeover"),b.pointerType!=="touch"&&(l0(i,b.clientX-innerWidth*.5,b.clientY-innerHeight*.5,innerWidth,innerHeight,a.battle),r.add("Primary"))),i.orbit&&y(),i.drag=!0,h.set(b.clientX,b.clientY))}),o.addEventListener("pointermove",b=>{if(!i.drag&&b.pointerType==="touch"||i.drag&&!o.hasPointerCapture(b.pointerId))return;c(b);const T=b.clientX-h.x,E=b.clientY-h.y;if(i.orbit)i.yaw-=T*.0062,i.pitch=te(i.pitch-E*.0062,-1.48,1.48),h.set(b.clientX,b.clientY);else if(b.pointerType==="touch")i.dx=te(T/134,-1,1),i.dy=te(E/134,-1,1);else{const V=b.clientX-innerWidth*.5,L=b.clientY-innerHeight*.5;if(g){const S=Math.hypot(b.clientX-p.x,b.clientY-p.y);if(S<64){const A=G.smoothstep(S,7,64);l0(i,V*A,L*A,innerWidth,innerHeight,a.battle);return}}g=!1,l0(i,V,L,innerWidth,innerHeight,a.battle)}}),o.addEventListener("pointerup",()=>r.delete("Primary")),o.addEventListener("pointercancel",()=>{r.delete("Primary"),i.pointer=null,y()}),o.addEventListener("lostpointercapture",b=>{r.delete("Primary"),(i.orbit||b.pointerType==="touch")&&y(),i.drag=i.orbit=!1}),o.addEventListener("wheel",b=>{b.preventDefault(),i.zoom=te(i.zoom*Math.exp(b.deltaY*(i.zoom<.64?.00149:72e-5)),i.minZoom??(i.inspection?.035:.64),1.75)},{passive:!1});const w=document.querySelector("#pad"),M=b=>{const T=w.getBoundingClientRect();u=te((b.clientX-T.left-T.width/2)/37,-1,1),f=te((T.top+T.height/2-b.clientY)/37,-1,1),w.firstElementChild.style.transform="translate("+u*33+"px,"+-f*33+"px)"};w.addEventListener("pointerdown",b=>{e("takeover"),w.setPointerCapture(b.pointerId),M(b)}),w.addEventListener("pointermove",b=>{w.hasPointerCapture(b.pointerId)&&M(b)}),w.addEventListener("lostpointercapture",()=>{u=f=0,w.firstElementChild.style.transform="none"});for(const b of document.querySelectorAll("[data-hold]"))b.addEventListener("pointerdown",T=>{e("takeover"),b.setPointerCapture(T.pointerId),r.add(b.dataset.hold)}),b.addEventListener("lostpointercapture",()=>r.delete(b.dataset.hold));function k(b){const T=t;return T.pointer=i.orbit?null:i.pointer,T.coordinated=!0,T.firing=!!d("Primary"),T.throttleAxis=!0,T.x=d("KeyE")-d("KeyQ"),T.y=d("PageUp")-d("PageDown"),T.thrust=f||d("KeyW")-d("KeyS"),T.roll=-u||d("KeyA")-d("KeyD"),T.mouse=!(d("ArrowUp")||d("ArrowDown")||d("ArrowLeft")||d("ArrowRight")),T.pitch=d("ArrowUp")-d("ArrowDown")||-i.dy,T.yaw=d("ArrowLeft")-d("ArrowRight")||-i.dx,T.drift=!!(d("ShiftLeft")||d("ShiftRight")),T.boost=!!d("Space")&&!T.drift,T.brake=!!d("KeyX"),i.orbit||(i.yaw=Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw))*Math.exp(-5*b),i.pitch*=Math.exp(-5*b)),T}return{read:k,look:i,reset:m,neutral:y}}const{lerp:nt,smoothstep:We}=G,Ut=o=>Math.atan2(Math.sin(o),Math.cos(o)),Mt=x(),Wi=x(),Ge=x(),h0=x(),_0=x(),Xe=x(),Ui=new _,Q0=new _,So=.93;function Oi(o){const e=We(o,3200,16800)*(1-We(o,28400,39900));return(nt(536,1350,We(o,450,5100))+e*3020)*nt(1.49,1.65,We(o,8400,17400))}function Xt(o){return Oi(o)*So}function Hi(o){return 1.54/(1+Math.max(0,o-1020)*61e-5)}function Bi(o,e,a){const{orientation:r,velocity:t,spin:i}=o,s=We(o.air,.052,.24),n=Mo(o,a,e),l=o.jet,c=Number(a.boost&&!o.airbrake&&!o.drifting&&!a.brake);o.jolt*=Math.exp(-5*e),o.kick=o.kick*Math.exp(-5.6*e)+Math.max(0,c-o.boost)*e*15,o.boost+=(c-o.boost)*se(c?8:6,e);const h=t.length(),u=Hi(h),f=u/1.54,{yaw:p,pitch:g,roll:d,x:m,y:v}=a;Mt.copy(o.up).applyQuaternion(Q0.copy(r).invert());const y=s*We(Math.hypot(Mt.x,Mt.y),.1,.42),w=Ut(o.bank+y*Ut(Math.atan2(Mt.x,Mt.y)-o.bank)),M=Math.cos(w),k=Math.sin(w),b=te(p*(a.mouse?1.08:1.31)-m*.26,-1.35,1.35),T=d?d*3.15:te(Ut(b-w)*5.9,-3.4,3.4),E=o.drifting?2.33*f:u,V=We(h,60,290);Ge.set((M*g+k*p)*E,(M*p-k*g)*E,T).lerp(ko(Wi,a,w,h,f),s),o.angular.subVectors(Ge,i).clampScalar(-1,1);const L=nt(12.8,8.65,s);if(a.mouse){const H=Math.hypot(p,g),U=1-We(H,.01,.15),Z=se(nt(L-4.7*We(H,.16,.66)*(1-.72*s),22,U),e);i.x+=(Ge.x-i.x)*Z,i.y+=(Ge.y-i.y)*Z;const Oe=d?Ge.z:te(Ge.z,-2.32,2.32);i.z+=(Oe-i.z)*se(d?L:10.35,e)}else i.lerp(Ge,se(L,e));const S=i.length();S>1e-6&&r.multiply(Ui.setFromAxisAngle(_0.copy(i).divideScalar(S),S*e)).normalize(),o.bank=d&&!l?0:Ut(w+i.z*e);const A=i.z*e*(1-s);i.set(Math.cos(A)*i.x+Math.sin(A)*i.y,Math.cos(A)*i.y-Math.sin(A)*i.x,i.z);const D=Xt(o.altitude),W=nt(n,1/So,o.boost),j=a.brake?0:o.airbrake?Math.min(.37,n)*D:D*W;if(!o.drifting){const H=a.brake?4.35:o.airbrake?2.2:c?3.48:h>j?2.78:2.21;Xe.set((1-s)*m*128,(1-s)*v*128,-j).applyQuaternion(r);const U=nt(h,Xe.length(),se(H,e));Xe.lengthSq()===0&&Xe.copy(t),Xe.setLength(U),t.lerp(Xe,se(nt(10.8,6.7,s),e)),t.dot(Xe)>0&&t.lengthSq()>.36*U*U&&t.setLength(U),l&&t.addScaledVector(o.up,-12.1*(1-V)*e),!l&&t.length()<.05&&j===0&&t.setScalar(0)}o.position.addScaledVector(t,e),o.world.contact(o);const re=t.length();o.drag=Math.max(0,(h-re)/e);const P=Math.min(1,Math.sqrt(o.air)*(re/4110)**3*4.2);o.heat+=(P-o.heat)*se(P>o.heat?1.65:.65,e);const I=o.drifting||o.airbrake?0:te(.94*W+(re-h)/(e*1350),0,1.24);o.throttle+=(I-o.throttle)*se(8,e),h0.copy(t).applyQuaternion(Q0.copy(r).invert()),o.vector.lerp(_0.set(h0.x/165,h0.y/145,(h-re)/(e*570)).clampScalar(-1,1),se(9,e))}function zo(){const o=[],e=(r,t,i,s,n,l,c,h)=>{const u=x(t,i,s),f=new _().setFromEuler(new Zt(l,n,c,"YXZ")),p=new $().compose(u,f,x().setScalar(h)),g={p:u,q:f,scale:h,transform:p,side:r,inv:p.clone().invert(),radius:h*(r?530:665)};return o.push(g),g};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const a=be(322);for(let r=0;r<38;r++){const t=a(4900,11100),i=r<23?a(-.99,.99):a(1.05,5.3);e(r%2,t*Math.sin(i),t*a(-.665,.33),-t*Math.cos(i),a(-3,3),a(-.55,.55),a(-.7,.7),a(.56,1.38))}return o}function Ni(o){const e=[];for(const a of o){if(a.p.length()>5600)continue;const r=(t,i,s,n,l,c)=>{const h=x(t,i,s).applyMatrix4(a.transform),u=x(n,l,c).multiplyScalar(a.scale);e.push({p:h,q:a.q,inverse:a.q.clone().invert(),radius:u,reach:Math.max(n,l,c)*a.scale})};if(a.side){r(0,0,30,318,105,368);for(const t of[-1,1])r(t*172,0,-113,123,78,368)}else r(0,0,-120,109,65,531),r(0,3,288,175,81,326),r(-62,80,267,58,112,158)}return e}const Ao=[[-31351,114938,65257],[-9880,13600,2160],[-9480,11650,1305],[-9220,10250,670],[-8960,9300,313],[-8740,8510,151],[-8490,7770,121],[-7340,7410,124],[-6040,7040,139],[-4800,6410,108],[-4150,5500,87],[-3340,4800,103],[-2120,4160,152],[-1550,3260,110],[-1420,2070,81],[-930,1120,96],[-515,220,109],[-620,-890,133],[-1580,-1690,124],[-2830,-2500,158],[-3660,-3150,194],[-4560,-3780,176],[-5650,-4510,180],[-6010,-5460,260],[-6520,-6110,465],[-7650,-7110,1040],[-9030,-8620,2080],[-12300,-11400,5150],[-17200,-16100,8950]],Lo=[...Ao[0],0,0,0,0,-.21,2.4071,-.1107,.93,1.13,-.28];Lo[1]+=ot;const _i=6400,{clamp:Qi,lerp:d0,smoothstep:Ki}=G;function Ot(){return{p:x(),right:x(),up:x(),forward:x(),h:0}}function Yi(o){const e=Ao.map(([L,S,A])=>mo(L,S+ot,A)),a=e[0],r=e[1];e.splice(1,0,...[.13,.35,.6,.78,.91,.955,.976].map(L=>x().lerpVectors(a,r,L)));const t=new _().setFromRotationMatrix(new $().lookAt(a,r,x().subVectors(a,At))),i=a.clone().addScaledVector(x(0,0,-1).applyQuaternion(t),_i),s=(L,S,A)=>x(L,S,A).applyQuaternion(t).add(i),n=s(-4400,-500,17800),l=new F0(e.at(-1),s(38300,40100,-151500),s(61200,60600,-144900),s(64300,33300,-122500)),c=new F0(l.v3,l.v3.clone().lerp(l.v2,-1),s(54e3,1100,-68e3),s(46e3,19500,-32200));e.push(...l.getPoints(14).slice(1),...c.getPoints(13).slice(1),s(36500,17200,3500),s(32e3,13e3,23e3),s(24e3,7900,33e3),s(11200,3800,37e3),s(3e3,1e3,32e3),s(0,0,25500),s(0,0,15600));const h=new so(e,!0);h.arcLengthDivisions=16384;const u=h.getLength(),f=Math.ceil(u/10),p=u/f,g=t.clone().invert(),d=h.getSpacedPoints(f),m=d.map(L=>L.distanceTo(At)-Ue),v=x().subVectors(At,i).applyQuaternion(g);for(const L of d)L.sub(i).applyQuaternion(g);const y=d.map((L,S)=>x().subVectors(d[Math.min(S+6,f)],d[Math.max(S-6,0)]).normalize()),w=x(),M=x(),k=E0(),b=[-1,1].map(L=>{const S=new Float32Array(f+1).fill(680);if(!o)return S;for(let A=0;A<=f;A++)if(!(m[A]>1600)){M.crossVectors(y[A],w.subVectors(d[A],v)).normalize();for(let D=116;D<=668;D+=12)if(w.copy(d[A]).addScaledVector(M,L*D).applyQuaternion(t).add(i),D0(w,k),k.height-Math.max(0,go(o,k.x,k.y))<76){S[A]=Math.max(60,D-47);break}}for(let A=f;A>0;A--)S[A-1]=Math.min(S[A-1],S[A]+2.1);for(let A=0;A<f;A++)S[A+1]=Math.min(S[A+1],S[A]+1.6);return S});function T(L,S){const A=Qi(L%u/p,0,f),D=Math.min(f-1,Math.floor(A)),W=A-D;return S.h=d0(m[D],m[D+1],W),S.port=d0(b[0][D],b[0][D+1],W),S.starboard=d0(b[1][D],b[1][D+1],W),S.p.lerpVectors(d[D],d[D+1],W),S.forward.lerpVectors(y[D],y[D+1],W).normalize(),S.up.subVectors(S.p,v),S.right.crossVectors(S.forward,S.up).normalize(),S.up.crossVectors(S.right,S.forward),S}function E(L,S){return Xt(S)}const V=d.findIndex((L,S)=>S>0&&m[S]>1760&&m[S-1]<=1760)*p;return{rotation:t,inverse:g,origin:i,sample:T,speed:E,exit:V,finish:u,length:u,base:v,yard:n}}function $i(){const o=zo();for(const a of o){const r=Math.hypot(a.p.x,a.p.y),t=408+a.radius+Ki(-a.p.z,5800,10800)*470;r<t&&(a.p.x*=t/r,a.p.y*=t/r),a.p.z>2700&&(a.p.z=2700-(a.p.z-2700)*.76),a.transform.setPosition(a.p),a.inv.copy(a.transform).invert()}function e(a,r,t,i,s,n,l,c){const h=o[a];h.p.set(r,t,i),h.q.setFromEuler(new Zt(n,s,l,"YXZ")),h.radius*=c/h.scale,h.scale=c,h.transform.compose(h.p,h.q,x().setScalar(c)),h.inv.copy(h.transform).invert()}return e(0,447,-420,1480,-.1,-.022,.115,2.4),e(7,-735,538,-210,-.074,-.21,.23,1.76),e(1,1191,-228,-1660,1.85,.16,.26,1.42),e(3,-956,112,-2160,2.95,.1,-.53,1.46),e(4,-107,-602,-3630,.454,-.106,.054,2.1),e(18,1350,1330,1110,.52,.305,-.291,1.03),e(55,2635,1140,1350,-2.13,.14,-.39,.96),o}const{clamp:f0}=G,Le=x(),K0=x(),Y0=x(),J=x(),Ze=x(),Je=x(),Ht=x(),Te=x(),he=x(),$0=new $,G0=new _,X0=new _,u0=x(0,1,0),p0=x(0,0,-1),Z0=3820,To=2190,J0=()=>({p:x(),velocity:x(),q:new _,hp:3}),eo=()=>({live:!1,p:x(),velocity:x(),ttl:0}),to=(o,e)=>Array.from({length:o},e);class Gi{constructor(e=zo(),a=null,r=!0){this.obstruction=a,this.ships=e,this.zones=Ni(e),this.pilot=J0(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=to(368,eo),this.blasts=to(96,eo),this.cooldowns=e.map((t,i)=>i%5*.113),this.beamIndex=this.blastIndex=0,this.rng=be(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,r&&this.fireTeams()}fireTeams(){const e=this.rng,a=(r,t,i,s,n,l,c,h,u=0,f=48)=>{const g={id:this.wings.length,side:r,home:x(t,i,s),course:x(),members:[],retask:u,hold:u,enemy:null};this.wings.push(g);const d=x(n,l,c).normalize(),m=new _().setFromRotationMatrix($0.lookAt(x(),d,u0));for(let v=0;v<6;v++){const y=J0(),w=Math.ceil(v/2),M=v%2?1:-1,k=x(M*f*w,w?e(-.52,.52)*f:0,w*f*e(.62,1.23));y.p.copy(k).applyQuaternion(m).add(g.home),y.velocity.copy(d).multiplyScalar(h),y.q.copy(m),Object.assign(y,{id:this.craft.length,slot:v,wing:g,off:k,side:r,speed:h,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:x(),avoid:x(),phase:e(0,ue)}),g.members.push(y),this.craft.push(y)}};a(0,-28,2,-44,.08,-.084,-1,119,1.7,36),a(0,36,9,-50,-.16,-.056,-1,103,1.31,31),a(1,1,0,-388,.009,.003,-1,113,4.1,52),a(1,251,-46,-427,-1,.216,.41,148,3,36),a(0,-461,-104,-795,1,.34,-.518,193,3.76),a(1,-370,29,-1103,.669,-.107,1,214,2.1),a(1,493,-383,-689,-.847,.46,.04,201,1.3),a(0,695,239,-1712,-1,-.25,.4,202,3.25),a(1,-24,-363,-1460,.48,.15,1,171,2.24),a(0,-116,137,-1293,-.41,-.336,1,171,1.7),a(1,704,163,-1420,-.86,-.44,.36,199,2.1),a(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),a(1,461,177,854,-.32,-.21,-1,180,3.75),a(0,-216,-343,750,.15,.36,-1,173,3.61);for(let r=14;r<28;r++){const t=e(0,ue),i=e(890,2710);a(r%2,i*Math.cos(t),e(-720,550),-970+i*Math.sin(t),-Math.cos(t),e(-.34,.34),-Math.sin(t),e(164,263),e(1,5),e(36,74))}a(1,-510,-602,-2025,.82,-.5,.11,218,4.2),a(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),a(1,820,902,-678,-1,-.39,-.2,210,2.74),a(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[r,t,i,s,n]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const l=this.craft[r];l.p.set(t,i,s),l.q.multiply(X0.setFromAxisAngle(p0,n))}for(let r=0;r<68;r++){const t=this.craft[12+Math.floor(e(0,58))],i=this.craft[12+Math.floor(e(0,58))];if(t.side!==i.side){const s=this.pulse(t.p,t.side,i.p,t,!1),n=e(.1,.83)*Math.min(s.ttl,t.p.distanceTo(i.p)/1030);s.p.addScaledVector(s.velocity,n),s.age=n,s.ttl-=n}}for(const[r,t,i,s,n]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const l=this.burst(Te.set(t,i,s).applyMatrix4(this.ships[r].transform),n);l.age=e(.06,.51)}}burst(e,a,r,t=0){const i=this.blasts[this.blastIndex++%this.blasts.length];return i.live=!0,i.p.copy(e),r?i.velocity.copy(r).multiplyScalar(.28):i.velocity.setScalar(0),i.size=a,i.kind=t,i.age=0,i.seed=this.rng(0,95),i.ttl=t?.32:a>39?this.rng(2.7,4.7):this.rng(1.01,2.12),i}pulse(e,a,r,t,i){const s=this.pulses[this.beamIndex++%this.pulses.length];s.live=!0,s.p.copy(e),s.owner=t,s.side=a,s.large=i,s.player=t===this.pilot,s.velocity.subVectors(r,e);const n=s.velocity.length(),l=i?1560:this.inheritMotion?s.player?Z0:To:s.player?1610:1030;if(s.velocity.setLength(l),this.inheritMotion&&t.velocity&&s.velocity.add(t.velocity),s.ttl=i?n/l:this.inheritMotion?s.player?.74:1.04:s.player?1.25:1.67,s.blocked=!1,this.obstruction){const c=s.velocity.length(),h=this.obstruction(e,Je.copy(s.velocity).normalize(),s.ttl*c,t.transform?92:0);h<s.ttl*c-.001&&(s.blocked=!0,s.ttl=h/c)}return s.age=0,s}task(e){const a=e.members.find(c=>!c.death);if(e.lead=a,!a)return;const r=this.rng;let t=1/0,i;for(const c of this.wings){if(e.side===c.side)continue;const h=c.members.find(f=>!f.death);if(!h)continue;const u=h.p.distanceToSquared(a.p)*r(.56,1.48);u<t&&(t=u,i=h)}const s=a.p.distanceToSquared(this.pilot.p)<4800**2,n=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const c=e.id%2?1:-1;e.course.set(c*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(n||r()<.43||!i){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const c=n&&s?438:1830;e.course.add(Te.set(r(-c,c),r(-.56,.56)*c,r(-c,c))),s||e.course.lerp(Te.set(0,0,-800),.6)}else e.enemy=i;e.retask=this.time+r(2.91,6.04)}steer(e,a){const r=e.wing,t=r.lead,i=this.time;if(e.death||!t)return;r.enemy&&!r.enemy.death?J.copy(r.enemy.p).addScaledVector(r.enemy.velocity,.41):J.copy(r.course),t!==e&&t.p.distanceToSquared(e.p)<740**2&&(Y0.copy(e.off).applyQuaternion(t.q).add(t.p).addScaledVector(t.velocity,.65),J.lerp(Y0,r.enemy?.67:.89));const n=r.id>=28,l=e.p.distanceToSquared(this.pilot.p)>(n?1150:3500)**2;l&&J.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&i>r.hold&&!l&&!n&&J.lerp(e.attack.p,t===e?.47:.26),J.x+=Math.sin(e.phase+i*.965)*51,J.y+=Math.cos(e.phase*.43+i*.76)*58,e.accel.subVectors(J,e.p).setLength(n?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(l?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const h of this.craft){if(h===e||h.death)continue;const u=e.p.distanceToSquared(h.p);u<2809&&e.avoid.addScaledVector(Te.subVectors(e.p,h.p),Math.min(29,6520/(u+19))*(1-u/2809))}Ze.copy(e.p).addScaledVector(e.velocity,.71);for(const h of this.zones){if(h.p.distanceToSquared(Ze)>(h.reach+97)**2)continue;Je.subVectors(Ze,h.p).applyQuaternion(h.inverse),Te.copy(h.radius).addScalar(82);const u=Je.divide(Te).length();u<1.46&&(Je.divide(Te).normalize().applyQuaternion(h.q),e.avoid.addScaledVector(Je,f0(1.46-u,0,1)*860))}const c=this.pilot.p.distanceTo(e.p);c<54&&i>.29&&e.avoid.addScaledVector(Je.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-c)),i<r.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,a){if(e.death){if(e.death-=a,e.death>0)return;e.death=0;let s=this.ships[e.side?1:0];for(let n=0;n<27;n++){const l=this.ships[n];l.side===e.side&&l.p.distanceToSquared(this.pilot.p)<s.p.distanceToSquared(this.pilot.p)&&(s=l)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(s.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const r=this.time;(this.tick+e.id)%6===0&&this.steer(e,a),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(Te.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,a).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,a),Le.copy(e.velocity).normalize(),K0.crossVectors(Le,u0).normalize();const t=f0(K0.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(r*2+e.phase);if(e.bank+=(t-e.bank)*(1-Math.exp(-4.6*a)),G0.setFromRotationMatrix($0.lookAt(Te.setScalar(0),Le,u0)).multiply(X0.setFromAxisAngle(p0,e.bank)),e.q.slerp(G0,1-Math.exp(-6*a)),r>=e.seek){let s=.21,n=null;for(const l of this.craft){if(l.side===e.side||l.death)continue;he.subVectors(l.p,e.p);const c=he.length();if(c>1360||c<23)continue;const h=Le.dot(he)/c-c*26e-5;h>s&&(n=l,s=h)}if(e.side&&!this.respawn&&r>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const l=Le.dot(he.subVectors(this.pilot.p,e.p).normalize());l>.68&&(l>s||e.id%9===4)&&(n=this.pilot)}e.attack=n,e.seek=r+this.rng(.34,.71)}const i=e.attack;if(i&&!i.death&&r>e.next){const s=i.p.distanceTo(e.p),n=i===this.pilot?29:19;J.copy(i.p).addScaledVector(i.velocity,s/1030),J.add(Te.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(n)),Le.dot(he.subVectors(J,e.p).normalize())>.57&&this.pulse(e.p,e.side,J,e,!1),e.next=r+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let a=0;a<this.ships.length;a++){if(this.time<this.cooldowns[a])continue;const r=this.ships[a],t=this.ships[a>=16&&a<27?16+(a-16+1+Math.floor(e(0,5)))%11:(a+1+Math.floor(e(0,4))*2)%16];if(r.side===t.side){this.cooldowns[a]+=1;continue}const i=r.side?112:80,s=Ze.set(e(-i,i),r.side?55:48,e(-280,280)).applyMatrix4(r.transform),n=this.craft[Math.floor(e(0,this.craft.length))];if(a<16&&r.side!==n.side&&!n.death&&n.p.distanceToSquared(s)<1800**2)this.pulse(s,r.side,J.copy(n.p).addScaledVector(n.velocity,.52),r,!1);else{const l=J.set(e(-77,77),t.side?55:48,e(-291,272)).applyMatrix4(t.transform);this.pulse(s,r.side,l,r,!0)}this.cooldowns[a]=this.time+(a<10?e(.51,1.49):a<27?e(1.27,2.48):e(3.3,5.8))}}select(e=null){const a=this.pilot;e?Le.copy(e.direction):Le.copy(p0).applyQuaternion(a.q);let r=this.inheritMotion?.99927:.9958,t=-2;this.target=this.threat=null;for(const i of this.craft){if(i.death||!i.side)continue;he.subVectors(i.p,a.p);const s=he.length(),n=e?Te.subVectors(i.p,e.origin).normalize().dot(Le):he.dot(Le)/Math.max(.01,s),l=n-22e-5*s;l>t&&(this.threat=i,t=l);const c=n-s*(this.inheritMotion?9e-8:19e-7)+(i===this.lock?this.inheritMotion?48e-5:.0012:0);if(s<1760&&c>r){if(this.obstruction&&this.obstruction(a.p,Je.copy(he).normalize(),s)<s-5)continue;r=c,this.target=i}}this.lock=this.target}release(e=null){const a=this.pilot;this.next=this.time+(this.inheritMotion?.172:.102);const r=this.fired++%2*2-1;Ze.set(5.07*r,-.28,-2).applyQuaternion(a.q).add(a.p);const t=this.target;if(!t)J.copy(e?.origin??a.p).addScaledVector(Le,600);else{J.copy(t.p),he.copy(t.velocity),this.inheritMotion&&he.sub(a.velocity);for(let i=0;i<2;i++)J.copy(t.p).addScaledVector(he,Ze.distanceTo(J)/(this.inheritMotion?Z0:1610))}this.pulse(Ze,0,J,a,!1),this.flash=.068}impact(e,a){if(e.live=!1,a===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const r=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,r-this.shield)),this.shield=Math.max(0,this.shield-r),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(a.p,48,a.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),a.hp-=e.player?1.23:this.inheritMotion?.18:1,a.hp>0){this.burst(e.p,8,a.velocity,1);return}a.death=this.rng(4,8),this.burst(a.p,26,a.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,a){const r=Math.min(e.ttl,a);if(e.age+=r,e.ttl-=a,e.p.addScaledVector(e.velocity,r),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let t=null,i=1/0;for(let s=e.side?-1:0;s<this.craft.length;s++){const n=s<0?this.pilot:this.craft[s];if(n.side===e.side||n.death||n.p.distanceToSquared(e.p)>120**2)continue;he.subVectors(e.p,n.p),Ht.subVectors(e.velocity,n.velocity);const l=f0(he.dot(Ht)/Math.max(.01,Ht.lengthSq()),0,r),c=e.player?this.inheritMotion?7.3:9.7:n===this.pilot?8:8.5;he.addScaledVector(Ht,-l).lengthSq()<c*c&&-l<i&&(i=-l,t=n)}t&&(e.p.addScaledVector(e.velocity,i),this.impact(e,t))}step(e,a,r=null){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const t of this.wings)(this.time>=t.retask||t.lead?.death)&&this.task(t);for(const t of this.craft)this.move(t,e);this.resolveSpacing?.(),this.barrage(),this.select(r),a&&!this.respawn&&this.time>=this.next&&this.release(r);for(const t of this.pulses)t.live&&this.travel(t,e);for(const t of this.blasts)t.live&&(t.age+=e,t.p.addScaledVector(t.velocity,e),t.age>=t.ttl&&(t.live=!1))}}const{sin:Q,cos:kt}=Math,{lerp:et,smoothstep:Ve,clamp:St}=G,Y=x(),m0=x(),oo=x(),g0=x(),io=x(),v0=x(),b0=new $,ao=new _,Xi=new _,Zi=x(0,0,-1),no=48;class Ji extends Gi{constructor(e,a,r,t){super(a,t,!1),this.route=e,this.data=r.world.data,this.ground=E0(),this.column=e.sample(0,Ot()),this.pace=Xt(this.column.h),this.marker=e.sample(925,Ot()).p,this.preview=Ot(),this.offset=0,this.distance=0,this.lap=0,this.open=0,this.join(r),this.inheritMotion=!0,this.lead=632+77*Q(1.17),this.point=Ot(),this.rng=be(958142),this.enemies=no*2,this.phase="ORBITAL PURSUIT",this.complete=!1,this.split=0;for(let i=0;i<5;i++){const s=+(i<2),n=s?no:i===2?6:10;for(let l=0;l<n;l++){const c=this.rng(0,ue),h=(l+this.rng(-.34,.34))/n,u={id:this.craft.length,group:i,side:s,slot:l,rank:h,phase:c,hp:3,death:0,p:x(),velocity:x(),q:new _,bank:0,dev:x(),dv:x(),avoid:x(),stream:x(),last:x(),sight:x(),depth:0,next:this.rng(.18,s?22:3.8),r:this.rng(.5,1.15)};this.craft.push(u),this.form(u,0),u.p.copy(u.stream),u.velocity.copy(this.point.forward).multiplyScalar(this.pace),u.q.setFromRotationMatrix(b0.lookAt(Y.setScalar(0),u.velocity,this.point.up))}}for(let i=0;i<14;i++){const s=a[i],n=this.burst(Y.set(this.rng(-100,100),54,this.rng(-212,180)).applyMatrix4(s.transform),this.rng(39,124));n.age=this.rng(.1,1.44)}for(let i=0;i<5;i++)this.resolveSpacing();this.select()}join(e){const{p:a,forward:r,up:t}=this.column;this.pilot.p.copy(a),this.pilot.velocity.copy(r).multiplyScalar(this.pace),this.pilot.q.setFromRotationMatrix(b0.lookAt(Y.setScalar(0),r,t)),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.spin.setScalar(0),e.vector.setScalar(0),e.boost=e.kick=e.bank=0,e.drifting=e.airbrake=!1,e.lever=1,e.throttle=.9,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}form(e,a){const{rank:r,group:t,slot:i,phase:s}=e,n=this.high??1,l=.62+.38*n;let c,h,u;if(e.side){const M=t===0?-1:1,k=this.open*(.49+.51*n),b=a-3.65*r,T=b*.51+t*.59,E=(i%4-1.5)/1.5,V=i*2.39996+t*1.1+b*.41+Q(b*.26+r*4),L=(.72+.28*Q(r*Math.PI))*e.r,S=this.lead+M*(48+n*42)*Q(.32*a+.88),A=Math.min(S-104,319+n*109);u=S+(1-2*r)*A+19*Q(s+b),u+=(1-r)*(265+k*1520)+41*k*Q(s+b*.35);const D=et(.46,1.19,Ve(u,65,705)),W=Q(T+.14)*102+Q(5.7*r-.67*b)*56,j=M*(158+78*kt(b*.62+t*.57)+this.split*235),re=131*kt(V)*L+E*73+29*Q(7*r+b*.53);c=D*(j*(1+k*.93)+W+re*(1+k*1.94)),h=D*(M*(73*Q(b*.62+.97)+24)+42*Q(T*1.36+2.4*r)+100*Q(V)*L+34*Q(s+.47*b)+this.split*M*97),h=h*(1+1.81*k)+D*(1-n)*(147+77*Q(V*.67+s))}else if(t===2){const M=i%2?1:-1,k=Math.floor(i/2),b=Ve(Q(a*.43+i*1.78-1),.28,1)*Ve(a,1,6);c=M*(26+k*27+9*Q(a*.81+k)+b*58),h=(k===2?-16:6)+Q(a*.93+i*2.1)*7+b*27,u=20+k*49+9*Q(a*.78+i*.35)+b*140}else{const M=t===3?-1:1,k=a-1.85*r+.6*t,b=1-Ve(a,1,9);c=l*M*(134+70*kt(k*.55)+48*Q(4*r+k)+b*(220+120*r)+20*kt(s+k)),h=l*(M*(68*kt(k*.74)+88*b)+28*Q(s+k*.68)+26),u=130+this.lead*.37-240*r+65*Q(k*.67)+b*114}const f=this.route.sample(this.distance+u,this.point),p=Ve(f.h,140,600),g=this.open,d=et(238,350,p)+g*et(226,509,p),m=et(Math.min(81,f.h-65),241+g*432,p);h=h<0?m*Math.tanh(h/m):d*Math.tanh(h/d);const v=c<0?f.port:f.starboard,y=et(400,v+n*750,g),w=y*.73;Math.abs(c)>w&&(c=Math.sign(c)*(w+Math.tanh((Math.abs(c)-w)/(y-w))*(y-w))),e.stream.copy(f.p).addScaledVector(f.right,c).addScaledVector(f.up,h)}separate(e){const a=e.avoid.setScalar(0);for(const t of this.craft){if(e===t||t.death)continue;const i=e.p.distanceToSquared(t.p);if(e.depth>t.depth&&(e.side||!t.side)){const n=e.sight.distanceToSquared(t.sight);if(n<.095*.095){const l=Math.sqrt(n),c=St(33/Math.max(100,t.depth),.042,.095);l<c&&a.addScaledVector(Y.subVectors(e.sight,t.sight),260*(1-l/c)/Math.max(.004,l))}}if(i>6724)continue;const s=Math.max(.01,Math.sqrt(i));if(s<54){Y.subVectors(e.p,t.p).divideScalar(s);const n=St(oo.subVectors(t.velocity,e.velocity).dot(Y),0,138);a.addScaledVector(Y,(54-s)*(8.1+.163*n))}e.group===t.group&&(a.addScaledVector(Y.subVectors(t.dv,e.dv),.33),a.addScaledVector(Y.subVectors(t.dev,e.dev),.41))}const r=e.p.distanceTo(this.pilot.p);r<28&&a.addScaledVector(Y.subVectors(e.p,this.pilot.p),460/Math.max(r,.1)-460/28),a.clampLength(0,412)}move(e,a){if(e.death)return;(this.tick+e.id)%5===0&&this.separate(e),this.form(e,this.time);const r=this.point;if(e.dv.addScaledVector(e.avoid,a).addScaledVector(e.dev,-5.5*a).multiplyScalar(Math.exp(-5.65*a)),e.dev.addScaledVector(e.dv,a).clampLength(0,32),io.copy(e.p),e.p.copy(e.stream).add(e.dev),r.h<4e3){const s=D0(Y.copy(e.p).applyQuaternion(this.route.rotation).add(this.route.origin),this.ground),n=go(this.data,s.x,s.y),l=s.height-Math.max(0,n)-et(29,51,Ve(n,-6,14));l<40&&e.p.addScaledVector(Y.subVectors(e.p,this.route.base).normalize(),l<=-40?-l:(40-l)**2/160)}e.last.copy(e.velocity),e.velocity.subVectors(e.p,io).divideScalar(a),g0.copy(e.velocity).addScaledVector(r.forward,Math.max(0,165-this.pace)).normalize();const t=Y.subVectors(e.velocity,e.last).dot(r.right)/a,i=St(.008*t+.16*Q(1.72*this.time+e.phase),-1.26,1.26);e.bank+=(i-e.bank)*se(4.6,a),ao.setFromRotationMatrix(b0.lookAt(Y.setScalar(0),g0,r.up)).multiply(Xi.setFromAxisAngle(Zi,e.bank)),e.q.slerp(ao,se(8.6,a)),this.time>e.next&&this.volley(e)}resolveSpacing(){for(const e of this.craft)if(!e.death)for(let a=-1;a<e.id;a++){const r=a<0?this.pilot:this.craft[a];if(r.death)continue;const t=e.p.distanceToSquared(r.p);if(t>=289)continue;const i=Math.sqrt(t);Y.subVectors(e.p,r.p).multiplyScalar((17-i)/Math.max(.01,i*(a<0?1:2))),e.p.add(Y),e.dev.add(Y),a>=0&&(r.p.sub(Y),r.dev.sub(Y))}}volley(e){if(e.next=this.time+(e.side?this.rng(17,31):this.rng(1.26,3.2)),e.side&&e.rank<.53)return;let a=null,r=1e6;if(e.side&&this.rng()<.24&&e.depth<1450)a=this.pilot;else for(const s of this.craft){if(e.side===s.side||s.death)continue;m0.subVectors(s.p,e.p);const n=m0.length();if(n<50||n>1350)continue;const l=m0.dot(g0)/n;if(!e.side&&l<.68)continue;const c=(n+(1-l)*390)*this.rng(.56,1.5);c<r&&(a=s,r=c)}if(!a)return;const t=e.p.distanceTo(a.p),i=e.side?22:27;v0.copy(a.p).addScaledVector(oo.subVectors(a.velocity,e.velocity),t/To),v0.add(Y.set(this.rng(-i,i),this.rng(-i,i),this.rng(-i,i))),this.pulse(e.p,e.side,v0,e,!1)}barrage(){this.distance<10500&&super.barrage()}impact(e,a){super.impact(e,a),a.side&&a.death&&this.enemies--}advance(e,a,r,t=null){if(this.complete)return;Bi(e,a,r);const{route:i,pilot:s,column:n}=this;s.p.subVectors(e.position,i.origin).applyQuaternion(i.inverse),s.velocity.copy(e.velocity).applyQuaternion(i.inverse),s.q.copy(e.orientation).premultiply(i.inverse);const l=Xt(n.h);this.pace+=(l-this.pace)*se(l<this.pace?2.78:2.21,a),this.distance+=this.pace*a,this.distance>=i.length&&(this.distance-=i.length,this.lap++),i.sample(this.distance,n);const c=n.h;this.high=Ve(c,590,4600),this.open=Ve(this.distance,15400,25900)*(1-Ve(this.distance,i.length-24e3,i.length-4500)),this.offset=s.p.distanceTo(n.p),this.lead=et(499,632,this.high)+77*Q(this.time*.76+1.17);const h=St(this.pace*1.38,645,2200);this.pullUp=e.clearance<1500&&e.downrate>72&&e.clearance<105+e.downrate*2.27,this.jet=e.jet;const u=St(Y.subVectors(s.p,n.p).dot(n.forward),-310,850);this.marker.copy(i.sample(this.distance+h+u,this.preview).p),this.split=Ve(this.distance,i.exit-3100,i.exit)*(1-Ve(this.distance,i.exit,i.exit+5200)),this.phase=this.distance>i.length-28e3?"STATION FLYBY":this.distance>i.exit?c<17300?"CLIMB OUT":"RETURN TO STATION":this.split>0?"BREAKAWAY":c<650?"CANYON RUN":c<5500?"LOW APPROACH":c<29800?"ATMOSPHERIC ENTRY":c>=39900?"ORBITAL PURSUIT":"TRANSFER BURN";for(const f of this.craft)f.death||(f.depth=f.sight.subVectors(f.p,this.pilot.p).length(),f.sight.multiplyScalar(1/Math.max(1,f.depth)));super.step(a,r.firing,t),this.complete=!this.enemies}}function ea(){const o=document.querySelector("#scope"),e=o.getContext("2d"),a=x(),r=x(),t=[];return(i,s,n)=>{if(o.hidden=!i,!i||o.parentElement.hidden)return;const l=innerWidth,c=innerHeight,h=Math.min(1.6,devicePixelRatio);(o.width!==Math.round(l*h)||o.height!==Math.round(c*h))&&(o.width=Math.round(l*h),o.height=Math.round(c*h)),e.setTransform(h,0,0,h,0,0),e.clearRect(0,0,l,c);const u=v=>{a.copy(v).applyMatrix4(s.matrixWorld).applyMatrix4(n.matrixWorldInverse);const y=a.z<-.2;return a.applyMatrix4(n.projectionMatrix),a.set((a.x+1)*l*.5,(1-a.y)*c*.5,a.z),y},f=i.pilot;if(i.damage>0){const v=e.createRadialGradient(l*.5,c*.5,0,l*.5,c*.5,l*.55);v.addColorStop(0,"#ec431000"),v.addColorStop(1,"rgba(255,68,15,"+i.damage*.52+")"),e.fillStyle=v,e.fillRect(0,0,l,c)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,t.length=0;for(const v of i.craft)!v.side||v.death||(v.range=f.p.distanceTo(v.p),v.range<1680&&u(v.p)&&a.x>21&&a.x<l-21&&a.y>52&&a.y<c-68&&(v.x=a.x,v.y=a.y,t.push(v)));t.sort((v,y)=>v===i.target?-1:y===i.target?1:v.range-y.range);for(let v=0;v<Math.min(t.length,3);v++){const y=t[v],w=y.x,M=y.y,k=Math.min(42,Math.max(10,c*9/(25+y.range)));e.beginPath(),y===i.target?(e.strokeStyle=e.fillStyle=i.hit>0?"#fff5ca":"#ffac74",e.moveTo(w,M-k),e.lineTo(w+k,M),e.lineTo(w,M+k),e.lineTo(w-k,M),e.closePath(),e.fillText(Math.round(y.range)+" M",w,M+k+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(w-4,M-k-4),e.lineTo(w,M-k),e.lineTo(w+4,M-k-4)),e.stroke()}if(u(i.marker)&&a.x>36&&a.x<l-36&&a.y>61&&a.y<c-70){const v=a.x,y=a.y;e.strokeStyle="#9de7f5db",e.lineWidth=1.65,e.beginPath();for(const w of[-1,1])e.moveTo(v+21*w,y-6),e.lineTo(v+14*w,y),e.lineTo(v+21*w,y+6);e.stroke()}else{r.copy(i.marker).applyMatrix4(s.matrixWorld).applyMatrix4(n.matrixWorldInverse);const v=Math.atan2(-r.y,r.x);e.save(),e.translate(l*.5+Math.cos(v)*Math.min(c*.46,l*.39),c*.5+Math.sin(v)*c*.32),e.rotate(v),e.strokeStyle="#acecfd",e.lineWidth=2.2,e.beginPath();for(let y=0;y<2;y++)e.moveTo(-9+y*8,-7),e.lineTo(-1+y*8,0),e.lineTo(-9+y*8,7);e.stroke(),e.restore()}const g=i.respawn?"RELAUNCH  "+Math.ceil(i.respawn):i.pullUp?"PULL UP":i.time-i.lastKill<.89?"INTERCEPT  +1":"";g&&(e.fillStyle="#ffe6b7",e.fillText(g,l/2,c*.18));const d=l<700?87:34,m=l/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",m,d+1),e.fillText("HULL",m,d+17);for(const[v,y]of[i.shield,f.hp].entries())e.fillStyle="#111922c0",e.fillRect(m+35,d-5+v*16,87,4),e.fillStyle=v===1?"#eee1c9":"#93d7f3",e.fillRect(m+35,d-5+v*16,y*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(i.eliminations).padStart(2,"0"),m+136,d+10)}}function wa(o,e,a,r,t,i,s,n,l){const c=new Vt,h=x(),u=x(),f=new _,p=ea(),g=new Ho;let d,m,v,y,w,M,k=!1;function b(){if(w??=Yi(i.world.data),li(i,Lo),i.battle=!0,i.world.survey(i),h.copy(w.origin),c.quaternion.copy(w.rotation),!y){v=$i();const L=i.light.clone().applyQuaternion(w.inverse);y=Ei(c,e,a,r,t,v,L,n);const S=new $().makeRotationFromQuaternion(w.inverse);S.setPosition(x().subVectors(w.yard,h).applyQuaternion(w.inverse)),y.clearance.add(l,S),M=Pi(c,a.noise.value,v),o.add(c)}m=new Ji(w,v,i,y.clearance.obstruction),d=null,k=!0,c.visible=!0,document.body.classList.add("battle")}function T(L,S){const A=m.fired,D=m.eliminations,W=m.damage;let j=null;d&&S.pointer&&(g.setFromCamera(S.pointer,d),j=g.ray,i.range<26e3&&j.origin.sub(i.position),j.origin.applyQuaternion(w.inverse).add(m.pilot.p),j.direction.applyQuaternion(w.inverse)),m.advance(i,L,S,j),y.clearance.bounds.distanceToPoint(m.pilot.p)<140&&(m.pilot.jolt=0,y.clearance.contact(m.pilot),m.pilot.jolt&&(i.jolt=Math.max(m.pilot.jolt,i.jolt)),m.toWorld(i)),m.fired!==A&&s.event("pulse"),D!==m.eliminations&&s.event("break"),m.damage>W&&(i.jolt=.55,s.event("impact"))}function E(L){if(!i.battle){k&&(k=c.visible=!1,document.body.classList.remove("battle"),a.shared.flashLight.value.w=a.shared.ionLight.value.w=0,a.shared.occlusion.value=1,p(null));return}if(c.position.subVectors(h,i.position),c.updateMatrixWorld(),y.clearance.bounds.distanceToPoint(m.pilot.p)<140){const S=m.pilot.p;u.copy(L.position).applyQuaternion(w.inverse).add(S),y.clearance.clip(S,u),L.position.subVectors(u,S).applyQuaternion(c.quaternion),L.updateMatrixWorld()}d=L,y.update(m,L),M(m),p(m,c,L)}function V(){return i.battle&&u.copy(i.up).applyQuaternion(f.copy(i.orientation).invert()),i.battle?{battle:{time:m.time,phase:m.phase,distance:m.distance,lap:m.lap,remaining:m.enemies,complete:m.complete,throttle:i.lever,drift:i.drifting,jet:i.jet,airbrake:i.airbrake,separation:m.offset,boost:i.boost,eliminations:m.eliminations,fired:m.fired,hits:m.streak,shield:m.shield,hull:m.pilot.hp,lost:m.lost,ships:v.length,fighters:m.craft.filter(L=>!L.death).length,bank:Math.atan2(u.x,u.y),tally:m.tally.slice()}}:{}}return{start:b,step:T,update:E,stats:V,get readout(){return m}}}export{ga as A,ma as B,pa as C,ua as D,li as E,na as F,qi as G,At as H,k0 as I,Et as J,la as K,aa as L,sa as M,ha as N,Ci as O,t0 as P,da as Q,ra as R,ca as S,ue as T,xa as U,mi as V,ya as W,wa as X,Ue as a,E0 as b,te as c,oi as d,Ke as e,ht as f,Yt as g,Dt as h,Me as i,ci as j,ni as k,D0 as l,I0 as m,si as n,ai as o,ri as p,ot as q,be as r,se as s,go as t,Ct as u,x as v,Ee as w,va as x,fa as y,ba as z};
