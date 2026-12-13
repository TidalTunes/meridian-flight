import{f as k0,C as It,M as U,cf as A0,cg as Y,h as L0,i as ft,az as Dt,k as Qe,ch as l0,g as Pt,u as jt,ap as qt,ar as _t,z as Ye,a as Ot,aU as Wt,P as c0,c5 as pt,D as Ue,ci as ot,x as Ht,ai as lt,L as f0,K as ct,av as d0,V as Rt,cj as oe,ck as T0,O as V0,d as D0,cl as h0,S as R0,cm as Et,cn as nt,co as u0,cp as mt,cq as E0,aM as C0,cr as F0,bD as I0,bH as p0,cs as P0}from"./three-core-CIaRHrjG.js";import"./three-renderer-CGFbzGMq.js";import{M as j0}from"./spatial-index-C85vanq0.js";const Q=2*Math.PI,b=(n=0,e=0,s=0)=>new k0(n,e,s);function ce(n){return(e=0,s=1)=>(n=Math.imul(1664525,n)+1013904223>>>0,e+(s-e)*n/4294967296)}const zt=new Map;function Ct(n){return n.isColor?n:(zt.has(n)||zt.set(n,new It(n)),zt.get(n))}const Nt=(n,e)=>Ct(n).clone().multiplyScalar(e),q0=b(1,1,1),_0=b(0,0,1),Gt=n=>n.isQuaternion?n:new Y().setFromEuler(new l0(...n)),O0=b(),W0=b(),ee=b(),Se=b();class xt{constructor(e=1,s=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new U,this.tile=e,this.rand=ce(s)}at(e,s,a,t,o){const i=this.m;this.m=i.clone().multiply(new U().compose(b(e,s,a),Gt(t),q0)),o(),this.m=i}face(e,s,a,t){const o=e[0],i=e[1],r=e[2],d=Ct(s);ee.crossVectors(O0.subVectors(i,o),W0.subVectors(r,o)).normalize();const l=Math.abs(ee.x),c=Math.abs(ee.y),f=Math.abs(ee.z),h=l>c&&l>f?"z":"x",p=c>l&&c>f?"z":"y";ee.transformDirection(this.m);const m=this.p.length/3,u=t?t[0]:this.rand(),v=t?t[1]:this.rand();for(let x=0;x<e.length;x++){const g=e[x];Se.copy(g).applyMatrix4(this.m),this.p.push(Se.x,Se.y,Se.z),this.n.push(ee.x,ee.y,ee.z),this.c.push(d.r,d.g,d.b),a?this.uv.push(...a[x]):this.uv.push(u+g[h]/this.tile,v+g[p]/this.tile),x>1&&this.idx.push(m,m+x-1,m+x)}}box(e,s,a,t,o,i,r,d){const l=e-t/2,c=e+t/2,f=s-o/2,h=s+o/2,p=a-i/2,m=a+i/2,u=b(l,f,p),v=b(c,f,p),x=b(l,h,p),g=b(c,h,p),y=b(l,f,m),M=b(c,f,m),w=b(l,h,m),z=b(c,h,m);if(d){const F=Gt(d),I=b(e,s,a);for(const _ of[u,v,x,g,y,M,w,z])_.sub(I).applyQuaternion(F).add(I)}this.blocks.push(this.p.length/3),this.face([u,x,g,v],r),this.face([y,M,z,w],r),this.face([w,z,g,x],r),this.face([u,v,M,y],r),this.face([u,y,w,x],r),this.face([v,g,z,M],r)}skin(e,s,a=!0){const t=e[0].length,o=Array.from({length:t},()=>[this.rand(),this.rand()]);for(let i=1;i<e.length;i++){const r=e[i],d=e[i-1];for(let l=0;l<t;l++){const c=(l+1)%t;this.face([d[l],d[c],r[c],r[l]],typeof s=="function"?s(i-1,l):s,null,o[l])}}a&&(this.face([...e[0]].reverse(),typeof s=="function"?s(0,-1):s),this.face(e.at(-1),typeof s=="function"?s(e.length-2,-1):s))}hull(e,s,a=!0){this.skin(e.map(([t,o,i,r,d=.28,l=0])=>{const c=Math.min((r-i)*.42,o*d),f=o*(1-d);return[b(l+o,i+c,t),b(l+o,r-c,t),b(l+f,r,t),b(l-f,r,t),b(l-o,r-c,t),b(l-o,i+c,t),b(l-f,i,t),b(l+f,i,t)]}),s,a)}surface(e,s,a=!0,t=!0,o=.64,i){const r=e[0].length,d=t?r:r-1,l=this.rand(),c=this.rand(),f=[],h=e.map((u,v)=>{let x=0;const g=[];for(let y=0;y<=d;y++){const M=u[y%r];y&&(x+=M.distanceTo(u[y-1]));const w=v?f[v-1][y][1]+M.distanceTo(e[v-1][y%r])/this.tile:c;g.push(i?i(v,y):[l+x/this.tile,w])}return f.push(g),u.map((y,M)=>{const w=u[(M+1)%r],z=u[(M+r-1)%r];return!t&&M===0?w.clone().sub(y).normalize():!t&&M===r-1?y.clone().sub(z).normalize():w.clone().sub(y).normalize().add(y.clone().sub(z).normalize()).normalize()})}),p=e.slice(1).map((u,v)=>u.map((x,g)=>x.clone().sub(e[v][g]).normalize())),m=(u,v,x,g)=>{const y=v%r,M=p[x][y],w=p[2*u-x-1]?.[y],z=w&&M.dot(w)>o?M.clone().add(w):M;return ee.crossVectors(h[u][y],z).transformDirection(this.m),Se.copy(e[u][y]).applyMatrix4(this.m),this.p.push(Se.x,Se.y,Se.z),this.n.push(ee.x,ee.y,ee.z),this.c.push(g.r,g.g,g.b),this.uv.push(...f[u][v]),this.p.length/3-1};for(let u=0;u<e.length-1;u++){let v,x,g;for(let y=0;y<d;y++){const M=typeof s=="function"?s(u,y):s;if(M===null){g=null;continue}const w=Ct(M);g!==w&&(v=m(u,y,u,w),x=m(u+1,y,u,w));const z=m(u,y+1,u,w),F=m(u+1,y+1,u,w);this.idx.push(v,z,F,v,F,x),g=w,v=z,x=F}}a&&t&&(this.face(e[0].slice().reverse(),typeof s=="function"?s(0,-1):s),this.face(e.at(-1),typeof s=="function"?s(e.length-2,-1):s))}fair(e,s,a=.64,t=24,o=2,i=!0){const r=e.map(([h,p,m,u,v,x=0])=>[h,p,m,u,x]),d=h=>Math.sign(h)*Math.pow(Math.abs(h)<1e-8?0:Math.abs(h),a),l=(h,p)=>(r[h+1][p]-r[h][p])/(r[h+1][0]-r[h][0]),c=(h,p)=>{if(h===0)return l(0,p);if(h===r.length-1)return l(h-1,p);const m=l(h-1,p),u=l(h,p);return m*u>0?2*m*u/(m+u):0},f=[];for(let h=0;h<r.length-1;h++){const p=r[h],m=r[h+1];for(let u=0;u<o+(h===r.length-2?1:0);u++){const v=u/o,x=v*v*(3-2*v),g=v*(1-v)*(m[0]-p[0]),[y,M,w,z,F]=p.map((I,_)=>I+(m[_]-I)*x+g*((1-v)*c(h,_)-v*c(h+1,_)));f.push(Array.from({length:t},(I,_)=>{const P=Q*_/t;return b(F+M*d(Math.cos(P)),(w+z+(z-w)*d(Math.sin(P)))*.5,y)}))}}this.surface(f,typeof s=="function"?(h,p)=>s(Math.floor(h/o),p<0?-1:Math.round((p+.5)*8/t)%8):s,i)}barrel(e,s,a,t,o=32,i=!1){this.surface(a.map(([r,d,l=d])=>Array.from({length:o},(c,f)=>{const h=Q*f/o;return b(e+d*Math.cos(h),s+l*Math.sin(h),r)})),t,i,!0,.9)}hose(e,s,a,t=6,o=e.length*2){const i=new A0(e.map(l=>b(...l))),r=i.computeFrenetFrames(o,!1),d=i.getSpacedPoints(o).map((l,c)=>Array.from({length:t},(f,h)=>{const p=Q*h/t;return l.clone().addScaledVector(r.normals[c],s*Math.cos(p)).addScaledVector(r.binormals[c],s*Math.sin(p))}));this.surface(d,a,!1)}lathe(e,s,a,t,o=16,i=!0){this.skin(a.map(([r,d,l=d])=>Array.from({length:o},(c,f)=>{const h=(f+.5)*Q/o;return b(e+d*Math.cos(h),s+l*Math.sin(h),r)})),t,i)}tube(e,s,a,t,o,i,r=12,d){d?this.at(e,s,a,d,()=>this.lathe(0,0,[[-o/2,t],[o/2,t]],i,r)):this.lathe(e,s,[[a-o/2,t],[a+o/2,t]],i,r)}beam(e,s,a,t,o=a,i=4){const r=b(...e),d=b(...s),l=r.clone().lerp(d,.5),c=r.distanceTo(d),f=new Y().setFromUnitVectors(_0,d.sub(r).normalize());this.at(...l.toArray(),f,()=>{i===4?this.box(0,0,0,a,o,c,t):this.tube(0,0,0,a/2,c,t,i)})}plate(e,s,a,t,o=0){let i=0,r=0,d=0;for(let c=0;c<e.length;c++){const[f,h]=e[c],[p,m]=e[(c+1)%e.length];i+=f,r+=h,d+=f*m-h*p}i/=e.length,r/=e.length,d>0&&(e=e.slice().reverse());const l=(c,f=0)=>e.map(([h,p])=>b(h+(i-h)*f,c,p+(r-p)*f));o?this.skin([l(s,o),l(s+(a-s)*.28),l(a-(a-s)*.28),l(a,o)],t):this.skin([l(s),l(a)],t)}coat(e,s=1){const a=this.p.length/3;e(),this.coatings??=[],this.coatings.push([a,this.p.length/3,s])}mesh(e,s,a=!0){if(!this.idx.length)return;const t=new L0;if(t.setAttribute("position",new ft(this.p,3)),s.userData.unlit||t.setAttribute("normal",new ft(this.n,3)),t.setAttribute("color",new ft(this.c,3)),this.coatings){const i=new Uint8Array(this.p.length/3);for(const[r,d,l]of this.coatings)i.fill(Math.round(l*255),r,d);t.setAttribute("coating",new Dt(i,1,!0))}if(s.userData.unlit||t.setAttribute("uv",new ft(this.uv,2)),this.blocks.length&&s.isShaderMaterial){const i=new Float32Array(4*this.p.length/3),r=(d,l)=>.5*b().fromArray(this.p,3*d).distanceTo(b().fromArray(this.p,3*l));for(const d of this.blocks)for(let l=d;l<d+24;l+=4){const c=r(l,l+1),f=r(l,l+3),h=Math.max(1e-4,Math.min(c*.36,f*.36,.0035*this.tile)),p=c/h,m=f/h;i.set([-p,-m,p,m,p,-m,p,m,p,m,p,m,-p,m,p,m],l*4)}t.setAttribute("seams",new Dt(i,4))}t.setIndex(this.idx);const o=new Qe(t,s);return o.castShadow=a,t.computeBoundingSphere(),e.add(o),o}}function Ra(...n){return(e,s,a,t,o)=>{const i=r=>r===n.length?o():n[r].at(e,s,a,t,()=>i(r+1));i(0)}}const Re={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function H0(n){const e=b(-.287,1.578,-3.193),s={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new U},readingClip:{value:new U},readingDepth:{value:null}};function a(o,i,r){const l=new Pt(1280,1280,jt);l.compareFunction=n?qt:_t,l.minFilter=l.magFilter=Ye;const c=new Ot(1280,1280,{depthTexture:l,format:Wt}),f=new c0(105,1,.09,2.32);f.position.copy(e),f.lookAt(0,.893,-3.934),f.updateMatrixWorld();const h=new pt({colorWrite:!1,side:Ue}),p=new ot;for(const u of[...i,r])p.add(new Qe(u.geometry,h));const m=o.getRenderTarget();o.setRenderTarget(c),o.clear(),o.render(p,f),o.setRenderTarget(m),s.readingClip.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s.readingDepth.value=l,h.dispose()}function t(o,i){s.reading.value=i,o.updateMatrix(),s.seatFromWorld.value.copy(o.matrix).invert()}return{prepare:a,follow:t,uniforms:s}}const N0=`
  uniform mat4 readingClip,seatFromWorld;
  uniform vec3 bulb;
  uniform float reading;
  uniform sampler2DShadow readingDepth;
`,U0=`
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
`;function B0(){const n=document.createElement("canvas"),e=1024,s=ce(29471);n.width=n.height=e;const a=n.getContext("2d"),t=(c,f,h,p,m,u,v=130,x=0)=>{if(a.fillStyle="rgb("+m+","+u+","+v+")",!x)return a.fillRect(c,f,h,p);a.beginPath(),a.roundRect(c,f,h,p,x),a.fill()},o=(c,f)=>{t(c-3,f-3,6,6,54,68,145,3),t(c-2,f-2,4,4,112,199,94,2),t(c-1,f-1,2,2,88,71,188,1)},i=(c,f,h,p)=>{t(c-1,f-2,h+2,p+4,87,107,112,5),t(c,f,h,p,111,201,140,4),t(c+2,f+2,h-4,p-4,132,241,91,3)};t(0,0,e,e,36,21,179);for(let c=0;c<2;c++)for(let f=0;f<4;f++){const h=f*256,p=c*512;t(h+1,p+2,254,508,60,136,119,3),t(h+3,p+5,250,502,91,203,102,6);const m=Math.floor(s(101,173));for(let u=0;u<2;u++)t(h+12+u*111,p+20,107,468,92,Math.floor(s(170,211)),m,6);i(h+117,p+19,9,473),i(h+14,p+16,9,479),i(h+217,p+16,9,474);for(const u of[48,98,391,462])i(h+12,p+u,214,10);t(h+229,p+8,19,490,82,174,152,4);for(let u=14;u<502;u+=36)for(let v of[8,239])o(h+v,p+u);for(let u=22;u<220;u+=28)for(let v of[10,502])o(h+u,p+v);(f+c)%3!==2&&(t(h+46,p+65,57,21,63,21,185,2),t(h+49,p+67,51,15,67,59,127),t(h+52,p+70,44,3,65,146));for(let u=0;u<4;u++){const v=h+(u%2?205:38),x=p+(u>1?373:134);t(v-5,x-5,10,10,65,27,115,5),o(v,x)}if(f===2||c===0)for(let u=0;u<13;u++)t(h+41+5*u,p+411,3,s(7,23),89,65,154)}const r=a.getImageData(0,0,e,e).data,d=new Uint8ClampedArray(r.length);for(let c=0;c<e;c++)for(let f=0;f<e;f++){const h=4*(f+e*c),p=r[4*((f+1023)%e+e*c)]-r[4*((f+1)%e+e*c)],m=r[4*(f+e*((c+1023)%e))]-r[4*(f+e*((c+1)%e))];d[h]=128+p*1.93,d[h+1]=128+m*1.93,d[h+2]=r[h+1],d[h+3]=r[h+2]+.63*(Math.abs(p)+Math.abs(m))}const l=new Ht(new Uint8Array(d.buffer),e,e);return l.generateMipmaps=!0,l.wrapS=l.wrapT=lt,l.minFilter=f0,l.magFilter=Ye,l.anisotropy=4,l.needsUpdate=!0,l}function Ea(n,e,s,a,t,o,i=16){const r=i*5,d=Array.from({length:2*o+1},(c,f)=>{const h=s+(a-s)*f/(2*o);return Array.from({length:r},(p,m)=>{const u=m*Q/r,v=e+.009*(f%2)-.005*(m%5===0);return b(Math.cos(u)*v,Math.sin(u)*v,h)})}),l=Array.from({length:o*i},(c,f)=>Nt(t,.952+.065*Math.cos(152*f)));n.surface(d,(c,f)=>l[Math.floor(c/2)*i+Math.floor(f/5)],!1,!0,.64,(c,f)=>[f/20,c/4])}function Ca(n,e,s,a,t,o,i=!1,r=1){const d=new It(r,i?1:0,e*.819),l=40,c=(h,p)=>{const m=[],u=[];for(let v=0;v<l;v++){const x=Math.cos(Q*v/l)*h,g=Math.sin(Q*v/l)*h;u.push(b(e+t*x,s+t*g,a-o*p)),m.push([x,g])}return{points:u,uv:m}};let f=c(1,0);for(const[h,p]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const m=c(h,p);for(let u=0;u<l;u++){const v=(u+1)%l;n.face([f.points[u],f.points[v],m.points[v],m.points[u]],d,[f.uv[u],f.uv[v],m.uv[v],m.uv[u]])}f=m}n.face(f.points,d,f.uv)}function G0(n,e){return new ct({uniforms:{noise:{value:n},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const ke=b(.236,.204,-1).normalize(),it=b(.27,-.7,-.66).normalize(),Ft=ke.dot(it)+.014;function m0(n,e){const s=new Ht(n,e,e);return s.wrapS=s.wrapT=lt,s.generateMipmaps=!0,s.minFilter=T0,s.magFilter=Ye,s.needsUpdate=!0,s}function Fa(){const n=ce(1649),e=512,s=new Uint8Array(e*e*4);for(let a=0;a<4;a++){let t=1,o=0;const i=new Float32Array(e*e);for(let r=a===3?64:8;r<=e;r*=2){const d=Float32Array.from({length:r*r},()=>n());for(let l=0,c=0;l<e;l++){const f=l*r/e,h=Math.floor(f),p=(h+1)%r*r,m=f-h,u=m*m*(3-2*m);for(let v=0;v<e;v++,c++){const x=v*r/e,g=Math.floor(x),y=(g+1)%r,M=x-g,w=M*M*(3-2*M);i[c]+=t*((1-u)*(d[g+h*r]*(1-w)+d[y+h*r]*w)+u*(d[g+p]*(1-w)+d[y+p]*w))}}o+=t,t*=a===3?.91:.62}for(let r=0;r<i.length;r++)s[4*r+a]=Math.min(255,Math.max(0,128+400*(i[r]/o-.5)))}return m0(s,e)}function Q0(){const e=document.createElement("canvas");e.width=e.height=1536;const s=e.getContext("2d",{willReadFrequently:!0}),a=ce(901);function t(l,c,f,h,p){s.fillStyle="rgb("+p+","+p+","+p+")",s.fillRect(l,c,f,h)}t(0,0,1536,1536,52);function o(l,c,f,h){if(f>335||h>390||f*h>36e3||f*h>13e3&&a()<.33){if(f>h*a(.7,1.3)){let m=Math.floor(f*a(.33,.67));o(l,c,m,h),o(l+m,c,f-m,h)}else{let m=Math.floor(h*a(.32,.66));o(l,c,f,m),o(l,c+m,f,h-m)}return}const p=a(171,234);if(t(l+2,c+2,f-3,h-3,247),t(l+3,c+3,f-4,h-4,p),a()<.55){const m=a()>.5?5:f-7;for(let u=7;u<h-4;u+=a(16,37))t(l+m,c+u,2,3,78),t(l+m,c+u+2,2,1,255)}if(a()<.27&&h>64&&f>47){let m=l+a(7,f-41),u=c+a(8,h-49);if(t(m,u,32,41,106),t(m+2,u+2,28,37,p),a()<.56)for(let v=4;v<36;v+=4)t(m+4,u+v,24,2,41);else t(m+4,u+5,14,3,75),t(m+4,u+10,6,2,84)}if(a()<.44){let m=l+a(4,f-20),u=c+a(4,h-23);t(m,u,13,4,60);for(let v=0;v<5;v++)t(m,u+7+v*2,a(6,18),.8,90)}for(let m=0;m<6;m++)t(l+a(4,f-5),c+a(5,h-5),a(.5,4),a(4,22),p*a(.8,1.1))}o(0,0,1536,1536);for(let l=0;l<6200;l++){const c=a(0,1536),f=a(0,1536),h=a(1,36);s.strokeStyle=a()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",s.lineWidth=a(.45,1.4),s.beginPath(),s.moveTo(c,f),s.lineTo(c+a(-.32,.32)*h,f+h),s.stroke()}const i=s.getImageData(0,0,1536,1536).data,r=new Uint8Array(i.length);for(let l=0,c=0;l<1536;l++)for(let f=0;f<1536;f++,c+=4){const h=i[c],p=a(-1,1),m=i[f>0?c-4:c+4*1536-4]-i[f<1535?c+4:c-4*1536+4],u=i[l>0?c-4*1536:c+i.length-4*1536]-i[l<1535?c+4*1536:c-i.length+4*1536];r[c]=128+m*.337+p*4.5,r[c+1]=128+u*.337+p*4.5,r[c+2]=Math.min(255,Math.max(0,h+p*19)),r[c+3]=Math.min(255,(Math.abs(m)+Math.abs(u))*a(.08,1.15)+(a()<.007?173:0))}const d=m0(r,1536);return d.anisotropy=4,d}function ze(n,e,s,a){const t=new Pt(n,n,jt);t.compareFunction=a?qt:_t,t.minFilter=t.magFilter=Ye;const o=new Ot(n,n,{depthTexture:t,format:Wt}),i=new V0(-e,e,e,-e,.1,s),r=new U,d=new pt({colorWrite:!1,side:D0});function l(c,f,h,p=ke){i.position.copy(h).addScaledVector(p,s*.5),i.lookAt(h),i.updateMatrixWorld();const m=[];f.traverseVisible(u=>{!u.isMesh&&!u.isPoints&&!u.isSprite||(m.push([u,u.material]),u.castShadow?u.material=d:u.visible=!1)}),c.setRenderTarget(o),c.clear(),c.render(f,i),r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),c.setRenderTarget(null);for(const[u,v]of m)u.visible=!0,u.material=v}return{map:t,matrix:r,draw:l}}const v0=`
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
`,Y0=`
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
`,$0=`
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
uniform vec3 sun,planet,dockLamp,power,passage,origin;
uniform float yardSunlight;
#ifdef HERO
  uniform vec4 flashLight, ionLight;
  uniform float occlusion;
#endif
#ifdef CABIN
  varying vec4 day;
  uniform mat3 shipAxes;
  ${N0}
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

${v0}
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
    vec3 beam=vec3(13.15,12.49,11.49)*light;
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
  vec3 direct=brdf(base,f0,r,n,V,sun,vec3(13.15,12.49,11.49))*lit;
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
    vec3 scuff=brdf(base,f0,.694,n,V,sun,vec3(13.15,12.49,11.49))*lit;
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
      ${U0}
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
`;function Ia(n,e=4096,s=!1,a,t){const o=ze(2048,87,390,s),i=ze(1792,12.8,365,s),r=ze(e,2330,10500,s),d=ze(1024,11.5,44,s),l=ze(1024,1.45,28,s),c={value:l.map},f={value:l.matrix},h=b(),p=new Y,m=ze(512,11.5,44,s),u=b(-283,229,-401),v=b(),x=new Y,g=new Y,y=(k,O,we)=>{O.updateMatrix(),D.shipAxes.value.setFromMatrix4(O.matrix);const W=O.position,se=(j,J,Ke,Mt)=>{const Ze=O.quaternion;if(!j.offset||j.interior!==we||Ke.angleTo(Ze)>Mt||j.light.dot(J)<.99997)j.interior=we,j===l&&h.set(0,1.165,-3.48).applyQuaternion(Ze).add(W),j.draw(k,O,j===l?h:W,J),j.offset??=new U,j.offset.copy(j.matrix).multiply(new U().makeTranslation(W.x,W.y,W.z)),Ke.copy(Ze),j.light=J.clone();else{j.matrix.copy(j.offset);const Oe=j.matrix.elements;for(let Me=0;Me<3;Me++)Oe[12+Me]-=Oe[Me]*W.x+Oe[Me+4]*W.y+Oe[Me+8]*W.z}};se(d,ke,x,.0014),we&&se(l,ke,p,85e-5),c.value=we?l.map:d.map,f.value=we?l.matrix:d.matrix,v.subVectors(u,W),v.lengthSq()<126e4&&se(m,v.normalize(),g,.0031)};for(const k of[a,t])k.wrapS=k.wrapT=lt,k.anisotropy=4;const M=Q0(),w={value:null},z={value:b()},F={value:b()},I={value:it.clone()},_={value:1},P=H0(s),D={...P.uniforms,flashLight:{value:new Rt(0,0,0,0)},ionLight:{value:new Rt(0,0,0,0)},occlusion:{value:1},origin:{value:b()},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new d0},airborne:{value:0},patina:{value:a},alloy:{value:t},workbench:{value:i.map},benchProj:{value:i.matrix},platform:{value:o.map},platformProj:{value:o.matrix},passage:F,yardSunlight:_,power:z,probe:w,sun:{value:ke},planet:I,dockLamp:{value:u},lampMap:{value:m.map},lampProj:{value:m.matrix},noise:{value:n},plate:{value:M},distant:{value:r.map},yardProj:{value:r.matrix},localMap:{value:d.map},heroProj:{value:d.matrix}};function L(k,O,we,W=!1,se=null){const j={};W&&(j.HERO=1),se&&(j.EMBLEM=1);const J=new ct({uniforms:{...D,visibility:{value:1},rough:{value:k},metal:{value:O},pattern:{value:we},insignia:{value:se}},vertexShader:Y0,fragmentShader:$0,vertexColors:!0,defines:j,polygonOffset:!!se,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return J.defaultAttributeValues.aperture=[.5,1,.5,.37],J.defaultAttributeValues.cover=[0],J.defaultAttributeValues.coating=[0],J.defaultAttributeValues.electric=[0,0,0],J.defaultAttributeValues.seams=[0,0,0,0],J}const E=L(.234,.56,.118),X=L(.372,.343,.177);E.defines.CELLS=X.defines.FOIL=1;const R=L(.241,.932,0);R.defines.SHIELDS=1,R.uniforms.pressed={value:B0()},R.uniforms.labEnvironment={value:null},R.uniforms.reflected={value:0};const _e=L(.51,.45,.11,!0),K=L(.68,.16,.07,!0),fe=L(.792,.015,0,!0);fe.defines.FABRIC=1;function pe(k){return k.defines.CABIN=1,k.uniforms.localMap=c,k.uniforms.heroProj=f,k}for(const k of[fe,_e,K])pe(k);const $e=pe(L(.44,.1,0,!0));$e.defines.HELMET=1;const Xe=pe(L(.49,.21,0,!0));Xe.defines.SWITCHGEAR=1;function wt(k,O){const W=new Pt(2688,896,jt);W.compareFunction=s?qt:_t,W.minFilter=W.magFilter=Ye;const se=new Ot(896*3,896,{depthTexture:W,format:Wt}),j=[b(-.744,1.371,-3.711),b(.458,1.17,-3.382),b(.668,1.007,-2.881)],J=[b(-.67,.905,-3.32),b(.664,.905,-3.323),b(.67,.905,-3.029)],Ke=new pt({colorWrite:!1,side:Ue}),Mt=new Qe(O.geometry,Ke),Ze=k.getRenderTarget(),Oe=k.autoClear;k.autoClear=!1,k.setRenderTarget(se),k.clear();const Me=j.map((z0,St)=>{const Te=new c0([73,91,106][St],1,.046,.98);return Te.position.copy(z0),Te.up.set(0,0,-1),Te.lookAt(J[St]),Te.updateMatrixWorld(),se.viewport.set(896*St,0,896,896),k.setRenderTarget(se),k.render(Mt,Te),new U().multiplyMatrices(Te.projectionMatrix,Te.matrixWorldInverse)});Ke.dispose(),k.autoClear=Oe,k.setRenderTarget(Ze),Object.assign(Xe.uniforms,{rackDepth:{value:W},emitters:{value:j},shade:{value:Me}})}const A=L(.126,0,0,!0);A.uniforms.pitting={value:null},A.defines.ACRYLIC=1,A.transparent=!0,A.depthWrite=!1,A.premultipliedAlpha=!0;const S=L(.16,.45,0,!0);S.uniforms.cabinFrame={value:new U},S.uniforms.surround={value:null},S.uniforms.scuffs={value:null},S.defines.VISOR=1;const V=L(.344,.694,.61,!0);V.defines.BELL=1;const B=new pt({vertexColors:!0,side:Ue});return B.userData.unlit=!0,{setMeter(k){D.skyBeam.value=k},setAir(k){D.airborne.value=1-oe.smoothstep(k.altitude,17400,24500),k.range>=26e3?D.origin.value.copy(k.position):D.origin.value.setScalar(0),I.value.copy(k.up).negate(),_.value=oe.smoothstep(Ft-ke.dot(it),-.006,.006);const O=ke.dot(k.up)+Math.sqrt(1-1/(1+k.altitude/500658)**2);F.value.set(k.range>=26e3?1:0,oe.smoothstep(O,-.023,.009),k.heat)},setProbe:(k,O)=>{D.skyDiffuse.value=O,w.value=k},yard:r,lab:o,bench:i,probe:w,noise:D.noise,shared:D,project:y,cells:E,shields:R,foil:X,deck:K,inserts:Xe,railLight:wt,reading:P,trim:_e,helmet:$e,suit:fe,bell:V,power:z,arc:G0(n,z),lights:B,hull:L(.46,.42,1),rail:L(.43,.58,.64),enamel:L(.4,.32,1,!0),iron:L(.36,.68,.76,!0),rubber:L(.62,.18,.29,!0),glass:A,visor:S,label:(k,O)=>L(.56,.2,0,O,k)}}function Pa(n,e,s){const a=document.createElement("canvas");a.width=n,a.height=e;const t=a.getContext("2d");s(t,n,e);const o=new h0(a);return o.anisotropy=4,o.colorSpace=R0,o}function ja(n,e,s,a,t,o,i,r=!1){const d=new xt,l=b(...s),c=b(...a).multiplyScalar(.5),f=b(...t).multiplyScalar(.5),h=(p,m)=>l.clone().addScaledVector(c,p).addScaledVector(f,m);d.face([h(-1,-1),h(1,-1),h(1,1),h(-1,1)],i,[[0,0],[1,0],[1,1],[0,1]]),d.mesh(n,e.label(o,r),!1)}const vt=98304,ye=vt*16/Math.PI,X0=ye*(1/Math.sqrt(1-Ft*Ft)-1),Ut=it.clone().multiplyScalar(ye+X0),Be=it.clone().negate(),gt=ke.clone().projectOnPlane(Be).normalize().applyAxisAngle(Be,.117),g0=b().crossVectors(gt,Be),le=4096,st=3072,ae={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},We={west:-45800,north:471500,step:10,blend:320},{clamp:K0}=oe,ve=(n,e,s)=>oe.smoothstep(s,n,e),be=Math.sin,Pe=Math.cos,Qt=Math.PI/vt;function qa(n){const e=new Int16Array(n),s=le*st,a=ae.width*ae.height;if(e.length!==s+2*a)throw Error("Incomplete planet relief");for(let t=s;t<e.length;t+=a)for(let o=t+le;o<t+a;o++)e[o]+=e[o-le];for(let t=0;t<st+2*ae.height;t++){let o=0;for(let i=t*le;i<(t+1)*le;i++)e[i]=o+=e[i]}return e}function b0(){return{up:b(),right:b(),ahead:b(),x:0,y:0,height:0}}function x0(n,e){const{up:s,right:a,ahead:t}=e;s.subVectors(n,Ut);const o=s.length();e.height=o-ye,s.multiplyScalar(1/o);const i=Math.atan2(s.dot(gt),s.dot(Be));return e.x=ye*Math.asin(K0(s.dot(g0),-1,1)),e.y=ye*i,t.copy(gt).multiplyScalar(Pe(i)).addScaledVector(Be,-be(i)),a.crossVectors(t,s),e}function Z0(n,e,s,a=b()){const t=n/ye,o=e/ye;return a.copy(Be).multiplyScalar(Pe(o)*Pe(t)).addScaledVector(gt,be(o)*Pe(t)).addScaledVector(g0,be(t)).multiplyScalar(s+ye).add(Ut)}const J0=-2e3,ea=2e4,ta=0,aa=0,Yt=-.0275,oa=.387;function $t(n){return 1-Math.abs(n-2*Math.floor(n*.5)-1)}function ht(n,e,s){const a=Math.min(le-2,Math.floor(e)),t=Math.floor(s),o=e-a,i=s-t,r=a+t*le,d=n[r]+(n[r+1]-n[r])*o,l=n[r+le]+(n[r+le+1]-n[r+le])*o;return d+(l-d)*i}function Xt(n,e,s){const a=(e-ae.origin[0])*ae.scale[0],t=(s-ae.origin[1])*ae.scale[1],o=Math.min(a,t,ae.width-1-a,ae.height-1-t);if(o<=0)return ht(n,e,s);const i=ht(n,a,t+st);return o>=116?i:oe.lerp(ht(n,e,s),i,ve(0,116,o))}const Je=684e3;function _a(n,e,s){const a=(e-We.west)/We.step,t=(We.north-s)/We.step,o=Math.min(a,t,ae.width-1-a,ae.height-1-t),i=o>0?ht(n,a,t+st+ae.height):0;if(o>=We.blend)return i;const r=1-ve(16200,21100,Math.hypot(e,s-Je));let d=r>0?Xt(n,970.3+e/22.02,2213-(s-Je)/30.86)-7:0;if(r>0){const M=Math.hypot(e,s-Je),w=-.642*e+.767*(s-Je),z=.767*e+.642*(s-Je),F=.54-.019*w+.123*be(z*.394)+.079*Pe(z*.81),I=oe.lerp(F,-7,ve(15,53,w));d=oe.lerp(I,d,ve(32,128,M)*Math.max(ve(-160,20,-w),ve(210,490,M)))}e+=J0,s+=ea;const l=e*Qt,c=s*Qt,f=Yt+(l-Yt)*oa,h=$t(.5+e/vt+ta+.153*be(.8125*c+1.68*f)+.113*be(f*1.32-c*.5)),p=$t(.5+s/vt+aa+.148*be(.25*c-.89*f)-.053*be(1.75*c+2.28*f)),m=h*(le-1),u=p*(st-1),v=.58*be(l*.82+c*.6875)+.36*Pe(l*1.12-c*.3125)+.24*Pe(2.19*l+.5*c),g=110+3180*(1-ve(94e3,184e3,Math.hypot(e,s)))+Math.max(0,v)*1270+ve(625e3,742e3,Math.abs(e))*3500,y=(Xt(n,m,u)-g)*1.28*(1-r)+d*r;return o>0?oe.lerp(y,i,ve(0,We.blend,o)):y}const Oa={cargo:Re.s36,inlet:Re.e01,dawn:Re.s01,lab:Re.s20,summit:Re.e04,clouds:Re.e17},Wa=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],Ha=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],Na=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],Ua=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],Ba=Object.values(Re);function na(n,e){const[s,a,t,o,i,r,d,l=0,c,f,h=1,p=1,m=0,u=0]=e;n.reset(),Z0(s,a,t,n.position);const{up:v,right:x,ahead:g}=x0(n.position,b0());c!=null&&(n.light=b().copy(g).multiplyScalar(Math.cos(c)*Math.cos(f)).addScaledVector(x,Math.sin(c)*Math.cos(f)).addScaledVector(v,Math.sin(f))),n.climate=[h,p,m,u];const y=g.multiplyScalar(Math.cos(o)).addScaledVector(x,Math.sin(o)),M=y.clone().cross(v).normalize();y.applyAxisAngle(M,i),v.applyAxisAngle(y,-r),n.orientation.setFromRotationMatrix(new U().lookAt(b(),y,v)),n.departed=!0,n.world.survey(n),n.minClearance=1,n.lens=d,n.ev=l}function ia(){const s=new Float32Array(262144),a=ce(7414);for(let i=0;i<4600;i++){const r=a(0,512),d=a(0,512),l=a(0,Q),c=Math.cos(l),f=Math.sin(l),h=i<65?a(48,124):i<560?a(13,52):a(3,18),p=h*a(.078,.32)+.63,m=a(-.85,.85),u=a(.24,.87)*(a()<.46?-1:1)*p,v=Math.ceil(Math.abs(c)*h+Math.abs(f)*p*1.6),x=Math.ceil(Math.abs(f)*h+Math.abs(c)*p*1.6);for(let g=Math.floor(d)-x;g<=d+x;g++)for(let y=Math.floor(r)-v;y<=r+v;y++){const M=((y-r)*c+(g-d)*f)/h;if(Math.abs(M)>1)continue;const w=Math.abs(((g-d)*c-(y-r)*f)/p+M*M*m);if(w>1)continue;const z=1-M*M;s[(g&511)*512+(y&511)]+=u*z*z*(1-w)*(1-w)}}const t=new Uint8ClampedArray(4*262144);for(let i=0;i<262144;i++){const r=f=>s[(i+f+262144)%262144],d=.5*(r(1)-r(-1)),l=.5*(r(512)-r(-512)),c=1/Math.sqrt(1+d*d+l*l);t[4*i]=128-d*127*c,t[4*i+1]=128-l*127*c,t[4*i+2]=255*c,t[4*i+3]=218+28*(s[i]-.25*(r(2)+r(-2)+r(512*2)+r(-512*2)))}const o=new Ht(new Uint8Array(t.buffer),512,512);return o.wrapS=o.wrapT=lt,o.generateMipmaps=!0,o.magFilter=Ye,o.minFilter=f0,o.anisotropy=4,o.needsUpdate=!0,o}const sa=`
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
}`,ra=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 wp,N,paint;
varying vec2 tex;
varying float finishId,openness;
uniform vec3 sun,planet;
#ifdef FLEET
  uniform samplerCube probe;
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
${v0}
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
}`;function kt(n,e=!1,s=!1){n.blanket??={value:ia()};const a=e?{CRUISER:1}:s?{LOCAL_SHADOW:1}:{};n.probe&&(a.FLEET=1);const t=new ct({vertexShader:sa,fragmentShader:ra,vertexColors:!0,defines:a,uniforms:n});return t.defaultAttributeValues.coating=[0],t.defaultAttributeValues.access=[1],t}function la(n,e,s,a,t){const l=ze(1152,66,36,e),c=new ot,f=[],h=b(0,0,1),p=b(),m=new Y().setFromUnitVectors(a,h),u=new U().makeRotationFromQuaternion(m),v=new U,x=new Y,g=b(),y=b(1,1,1),M=new U;Object.assign(t,{localDepth:{value:l.map},localView:{value:l.matrix},lightAxes:{value:new d0},localPitch:{value:1/1152}});function w(P){const D=new Et(P.geometry,P.material,36);D.count=0,D.castShadow=!0,D.frustumCulled=!1,D.instanceMatrix.setUsage(nt);const L=new u0(new Float32Array(P.instanceMatrix.count*2),2);L.setUsage(nt),P.geometry.setAttribute("slot",L),c.add(D),f.push({mesh:D,slot:L,source:P})}let z=0;function F(){z=0;for(const{mesh:P}of f)P.count=0}function I(P,D){const{mesh:L,slot:E}=f[P.side];if(z>=36){E.setXY(D,1e4,1e4);return}const X=(z%6+.5-6/2)*22,R=(Math.floor(z/6)+.5-6/2)*22;z++,E.setXY(D,X,R),L.setMatrixAt(L.count++,M.compose(g.set(X,R,0),x.multiplyQuaternions(m,P.q),y))}function _(){if(z){for(const{mesh:P,slot:D,source:L}of f)P.instanceMatrix.needsUpdate=!0,L.count&&(D.clearUpdateRanges(),D.addUpdateRange(0,L.count*2),D.needsUpdate=!0);v.extractRotation(s.matrixWorld).transpose().premultiply(u),t.lightAxes.value.setFromMatrix4(v),l.draw(n,c,p,h)}}return{add:w,begin:F,assign:I,draw:_}}function ca(n){const e=[];n.updateMatrixWorld(!0),n.traverse(c=>{if(!c.isMesh||!c.castShadow)return;const f=c.geometry,h=f.boundsTree??=new j0(f,{indirect:!0,maxLeafSize:12}),p=c.matrixWorld.clone();e.push({bvh:h,matrix:p,inv:p.clone().invert(),scale:p.getMaxScaleOnAxis(),bounds:f.boundingSphere.clone().applyMatrix4(p)})});const s=b(),a=b(),t=new mt,o=new mt,i=new E0,r=c=>{const{position:f,velocity:h}=c;for(const p of e){if(p.bounds.distanceToPoint(f)>10.42)continue;const u=i.center.copy(f).applyMatrix4(p.inv);i.radius=10.42/p.scale,p.bvh.intersectsSphere(i)&&(p.bvh.shapecast({intersectsBounds:v=>i.intersectsBox(v),intersectsTriangle:v=>{v.closestPointToPoint(u,s),a.subVectors(u,s);const x=a.length();if(x>=i.radius||x<1e-7)return!1;a.divideScalar(x),u.addScaledVector(a,i.radius-x),a.transformDirection(p.matrix);const g=h.dot(a);return g<0&&(c.jolt=Math.min(1,c.jolt-g/90),h.addScaledVector(a,-1.045*g)),!1}}),f.copy(u).applyMatrix4(p.matrix))}};function d(c,f,h,p=0){t.origin.copy(c),t.direction.copy(f);for(const m of e){if(m.bounds.distanceToPoint(c)>h)continue;o.copy(t).applyMatrix4(m.inv);const u=m.bvh.raycastFirst(o,Ue,p/m.scale,h/m.scale);u&&(h=u.distance*m.scale)}return h}function l(c,f){t.direction.subVectors(f,c);const h=t.direction.length();if(h<.001)return;const p=d(c,t.direction.divideScalar(h),h);t.at(p<h?Math.max(7,p-1.6):h,f)}return{contact:r,clip:l,obstruction:d}}const ne={metal:.2,foil:.4,satin:1},xe=12172731,Z=5331045,ue=8947581,G=2632750,Ae=12945478,fa=14210244,je=[-1,1],Le=(n,e)=>n.coat(e,ne.metal),Fe=(n,e)=>n.coat(e,ne.satin),Bt=(n,e)=>n.coat(e,ne.foil);function da(n,e,s,a,t,o,i){const r=i?24:8,d=(c,f,h,p,m)=>n.barrel(e,s,[[a+t*c,h*t],[a+t*f,p*t]],m,r);if(Le(n,()=>d(-1.81,-1.51,1.285,1.243,o?Ae:xe)),!i)return;Bt(n,()=>d(-1.494,-1.028,1.238,1.234,o?13015385:9672344)),Fe(n,()=>{d(-1.04,-.85,1.244,1.208,G),d(-.846,-.42,1.187,1.159,(c,f)=>f%4===1?Z:ue),d(-.4,-.263,1.181,1.156,G)});const l=t>10;Le(n,()=>{for(let c=0;c<(l?24:12);c++){let f=Q*c/(l?24:12),h=c%3===0?Ae:xe;n.at(e,s,a,[0,0,f],()=>{n.box(0,1.235*t,-1.36*t,.084*t,.088*t,.86*t,h,[.056,0,0]),c%3===0&&n.box(0,1.211*t,-.688*t,.154*t,.11*t,.32*t,G),l&&n.beam([0,1.23*t,-.92*t],[0,1.1*t,-.22*t],1.34,c%2?G:Z)})}})}function ge(n,e,s,a,t,o,i,r){n.at(e,s,a,i,()=>{n.barrel(0,0,[[-.5*o,.67*t],[-.455*o,.91*t],[-.405*o,t],[.401*o,t],[.46*o,.91*t],[.5*o,.66*t]],Z,14,!0),Le(n,()=>n.barrel(0,0,[[-.41*o,1.01*t],[-.38*o,1.04*t],[.121*o,1.04*t],[.146*o,t]],r?12095602:xe,16)),Bt(n,()=>n.barrel(0,0,[[.153*o,1.021*t],[.392*o,1.028*t]],r?Ae:xe,14));for(let d=-2;d<=2;d++)n.tube(0,0,d*.196*o,t*1.082,o*.022,d%2?G:ue,12);for(const d of je)n.tube(d*.72*t,.79*t,0,.084*t,o*1.12,d>0?Ae:Z,6),n.box(d*t,0,0,t*.212,.7*t,o*.97,G);n.tube(0,0,.506*o,.438*t,.058*o,G,12)})}function ha(n,e,s){const a=ce(2009+e);for(let t of je)if(e){for(let o=0;o<8;o++){let i=-1.03+o*.276;const r=t*(101+Math.cos(i)*200),d=-118+Math.sin(i)*271,l=69-37*i*i;n.at(r,l,d,[.28*i,-t*i*.769,-.59*t],()=>{if(n.box(0,-5,0,24,15,66,Z),Fe(n,()=>n.box(0,3,0,22,3,62,o%4===2?Ae:ue)),!!s){if(o%3===0)ge(n,0,5,0,7.72,51,[0,0,0],!0);else for(let c=0;c<6;c++){const f=c*9-22,h=a(2.7,7.23);n.box(0,4,f,17,h,6,G),Le(n,()=>n.box(0,4+.5*h,f,16,1.34,3.12,o%2===0?Ae:ue))}for(let c of je)n.tube(c*9,6,0,1.01,65,G,8)}})}if(!s)continue;for(let o=0;o<4;o++)ge(n,t*(32+o*13),74-o*4,217,6.32,72,[.17,-t*.174,0],!0);ge(n,t*122,11,284,21,81,[0,.07*t,0],!0)}else{for(let o=0;o<6;o++){const i=-509+o*96,r=40.7+o*4.6,d=t*(42.4+5.93*o);n.at(d,r,i,[-.047,t*.062,0],()=>{if(n.box(0,0,0,14,4.7,82,o%3?Z:3490128),Fe(n,()=>n.box(0,2.57,0,12,.86,79,G)),!!s){(o===1||o===4)&&ge(n,0,3.65,16,4.25,42,[0,0,0],!1);for(let l of je){Le(n,()=>n.tube(l*6.26,3.67,0,.66,87,l===t?xe:Ae,6));for(let c=0;c<7;c++)n.box(l*6.11,3.33,c*12-36,2.23,2.74,2.2,Z)}for(let l=0;l<5;l++){if(l>=2&&(o===1||o===4))continue;const c=-31+l*15.1,f=a(.89,3.21),h=a()>.68?xe:ue;a()>.38?Fe(n,()=>n.box(0,2.45+f*.45,c,9.83,f,14,Nt(h,a(.62,1.12)))):Bt(n,()=>n.box(0,3.15,c,8.72,1.12,12.6,xe));for(let p=0;p<4;p++)n.box(.74*t,3.17+f,c+p*1.46-2,6.42,.53,.64,G)}}})}if(!s)continue;ge(n,60*t,27,465,14,103,[.084,0,0],!1),ge(n,147*t,40,371,10,60,[.127,-t*.13,0],!1);for(let o=0;o<4;o++)ge(n,t*(29+13*o),-54,212,6.11,143,[0,0,0],!1);for(let o=0;o<7;o++){const i=115+o*38;n.at(165*t,23,i,[0,0,t*-.41],()=>{n.box(0,0,0,20,12,34,G);for(let r=-1;r<=1;r++)Fe(n,()=>n.box(r*5.16,6,0,4.5,a(1.6,6),33.2,r===0?Z:ue));for(let r=0;r<3;r++)n.box(9*t,4,r*9-8,4.3,2.2,7.4,xe)})}}}function ua(n,e){for(const s of je){const a=(e?4.17:1.86)*s,t=e?1.535:1.18;if(e){const i=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([r,d])=>Array.from({length:19},(l,c)=>{const f=(c/18-.5)*3.3+Math.PI/2,h=a+d*Math.cos(f),p=.228+d*Math.sin(f)*(r>1.1?1.08-.166*(r-1.1):1.066);return b(h,p,r)}));n.surface(i,(r,d)=>d>=7&&d<=10&&r>=3&&r<=5||r===8||r===2&&d>4&&d<13?null:r===3||r===7?10240285:r===4||r===6?d%6===1?Z:fa:d===2||d===15?12163683:r<2?7089953:7550769,!1,!1),Le(n,()=>n.surface(i,(r,d)=>r===8||r===2&&d>4&&d<13?ue:null,!1,!1)),n.at(3.96*s,.75,0,[0,0,s*1.14],()=>{n.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([r,d])=>[r*s,d]),.053,.144,13350289,.03),n.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([r,d])=>[r*s,d]),.136,.157,9578267),n.tube(2.213*s,.136,4.74,.09,1.61,Z,9,[0,s*.091,0])}),n.at(4.8*s,.26,0,[0,0,-s*.48],()=>{n.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([r,d])=>[r*s,d]),.052,.139,7746337,.042),n.beam([s*.071,.035,2.87],[s*2.58,.052,-.68],.149,ue,.26)})}else Le(n,()=>n.barrel(a,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],ue,20)),n.barrel(a,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const o of je)n.hose([[a+.54*o,t-.206,.36],[a+.61*o,t-.238,1.21],[a+.49*o,t-.282,1.86],[a+.48*o,t-(e?.467:.237),e?2.68:3.36]],.056,G,6,7);if(n.at(a,t,e?.18:.49,[.025,0,0],()=>{n.box(0,-.083,0,.79,.212,1.89,G);for(let o=-4;o<=4;o++)n.box(0,.058,o*.194,.72,.069,.112,o%4?Z:ue,[.31,0,0]);for(const o of je)Le(n,()=>n.tube(.382*o,0,0,.035,2.15,e?Ae:xe,7))}),!e)ge(n,s*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),n.at(0,.23,0,[0,0,-s*.061],()=>{Fe(n,()=>n.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([o,i])=>[s*o,i]),-.141,.071,9013893,.081));for(let o=0;o<2;o++)n.box(s*(3.79+o*1.89),-.02,3.633+o*.18,1.78,.156,.123,G,[0,-s*.126,0]);for(let o=0;o<5;o++)n.box(s*3.83,.116,2.616+.14*o,.61,.056,.093,Z,[0,-s*.126,0])});else{ge(n,s*3.16,.712,.03,.274,3.51,[-.026,s*.028,0],!0);for(let o=0;o<4;o++)Fe(n,()=>n.box(s*(1.79+.284*o),.297,.51,.193,.134,2.07,Z,[0,-s*.035,0]))}}}const Ee=14013381,Kt=15855067,H=2635338,Ce=11548966,N=9869715,T=5857643,$=1645342,C=4277321,rt=12232588,He=8660770,Zt=13322542,re=10118709,tt=14921041,he=3623756,Ge=(n,e,s)=>new It(n,e,s),at=Ge(16,2.31,.74),At=Ge(2.12,9.6,21),qe=Ge(1.58,1.08,.7),yt=Ge(.94,1.52,1.98),ie=[-1,1];function bt(n,e,s,a,t,o){const i=(r,d,l,c)=>{for(let f=0;f<5;f++){const h=(m,u)=>[r+Math.sin(m)*u,d-Math.cos(m)*u],p=f*Q/5;n.plate([h(p-.628,l*.4),h(p,l),h(p+.628,l*.4),[r,d]],a,a+.006*l,c)}};if(e){i(s,t,o,tt);for(let r=0;r<4;r++){const d=(r-1.5)*.61;i(s+o*1.48*Math.cos(d),t+o*1.48*Math.sin(d),o*.25,tt)}}else{n.tube(s,a-.05*o,t,1.16*o,.095*o,H,20,[Math.PI/2,0,0]);for(const r of ie)n.box(s+r*o*1.45,a-.04*o,t,1.64*o,.064*o,.81*o,Kt),n.box(s+r*o*1.6,a-.015*o,t,1.3*o,.029*o,.29*o,Ce);i(s,t,o,Kt)}}function y0(n,e,s,a,t,o,i){const r=i?24:8;da(n,e,s,a,t,o,i),n.at(e,s,a,[0,0,0],()=>{const d=(l,c)=>n.lathe(0,0,l.map(([f,h])=>[f*t,h*t]),c,r);if(n.coat(()=>d([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(l,c)=>l===1?rt:c%3===0?T:C),ne.satin),i){for(let l=0;l<4;l++)n.tube(0,0,(-.95-l*.26)*t,1.21*t,.083*t,l===2?$:N,20);d([[-.047,1],[.05,.93],[.096,.79]],(l,c)=>c%2?C:T)}if(n.tube(0,0,t*.112,t*.801,t*.061,o?at:At,r),i){n.tube(0,0,t*.16,t*.692,t*.02,C,r),n.tube(0,0,t*.184,t*.631,t*.023,o?at:At,r);const l=o?Ge(4.81,.533,.182):Ge(.29,2.78,5.96);n.tube(0,0,t*.202,t*.561,t*.015,l,r),n.tube(0,0,t*.216,t*.432,t*.018,o?at:At,r);for(let c=0;c<14;c++){const f=c*Q/14;n.box(Math.sin(f)*t*.603,Math.cos(f)*t*.603,t*.211,t*.039,t*.151,t*.04,c%2?l:T,[0,0,-f]),n.box(Math.sin(f)*t*.748,Math.cos(f)*t*.748,t*.174,t*.096,t*.209,t*.069,T,[0,0,-f])}}})}const w0=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function pa(n,e){const s=new xt(5.4,811+n),a=e?20:8,t=e?2:1,o=n?he:Ee,i=n?tt:Ce;if(s.fair(n?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(r,d)=>r===0?i:d===2||d===6?n?He:H:o,.68,a,t),s.coat(()=>s.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(r,d)=>r<3?1319468:o,.95,a,t),ne.metal),e){for(const r of[-2.89,-.54])s.fair([[r,.844,.43,r<-1?1.46:1.563],[r+.128,.85,.44,r<-1?1.48:1.55]],C,.91,a,1);for(let r=0;r<7;r++)s.box(0,1.236-r*.077,1.16+.26*r,.68-.029*r,.076,.17,$,[-.26,0,0])}for(const r of ie){const d=(l,c,f,h=.2)=>s.plate(l.map(([p,m])=>[p*r,m]),c-h,c,f,e?.066:0);if(!n)s.at(0,.23,0,[0,0,-r*.061],()=>{d([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,o,.4),d([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,H),d([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,i),d([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,H),e&&(bt(s,!1,r*6.22,.036,2.93,.38),d([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,N),s.tube(7.77*r,0,2.78,.163,3.5,C,9))}),s.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(l=>[...l,0,1.86*r]),(l,c)=>l===2?i:c===2?H:o,.81,a,t),s.at(2.18*r,.41,0,[0,0,r*.96],()=>{d([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,H),d([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,i),e&&d([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,Ee)});else if(d([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,He,.61),s.fair([[-7.35,.065,.07,.22,0,r*5.31],[-4.9,.48,-.4,.66,0,r*4.7],[-1.8,1.14,-.99,1.45,0,r*4.17],[1.21,1.26,-1,1.55,0,r*4.17],[3.19,.99,-.7,1.15,0,r*4.17]],(l,c)=>l===0?tt:c===0||c===4?he:l===3?re:Zt,.83,a,t),s.at(4.8*r,.26,0,[0,0,-r*.48],()=>{d([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,he,.34),d([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,Zt)}),s.at(3.96*r,.75,0,[0,0,r*1.14],()=>{d([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,He,.28),d([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,tt)}),e){bt(s,!0,r*2.87,.32,-1,.43);for(let l=0;l<9;l++)s.box(r*4.17,1.566+l*.008,-1.49+l*.26,.86,.04,.157,$)}if(e){s.tube(r*1.014,-.18,1.62,.22,4.39,C),s.box(r*1.16,.14,4.51,.21,.14,.18,yt);for(let l=0;l<5;l++)s.tube(r*1.09,.063,2+l*.46,.274,.09,rt)}}e&&ua(s,n);for(const[r,d,l,c]of w0[n])y0(s,r,d,l,c,n,e);return s}const M0=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function Ie(n,e,s,a,t,o,i,r,d,l){const c=n.rand,f=t>50,h=o/r;for(let p=0;p<r;p++){const m=p/r,u=s+o*m,v=f?1-.266*m-.043*Math.cos(p*4.7):1-.5*m,x=a+i*(f?.138*(m-.31):0),g=e+(f?.046*t*Math.sin(p*2.87):0);if(n.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([y,M,w])=>[x+y*i*v,t*M*v,u+w*h,u+h*(.837-w*.51),.237,g]),(y,M)=>M===0||M===4||M<0?C:d),n.box(g,u+h*.813,x,t*v*.817,h*.47,i*.714*v,$),l&&f)for(const y of ie){const M=g+y*t*v*.474;n.at(M,u+.76*h,x,[0,0,-y*.177],()=>{n.coat(()=>n.box(0,0,0,t*.067,h*.122,i*v*.48,N),ne.satin),n.box(-y*.92,-.56,-.078*i*v,t*.081,h*.214,i*v*.175,H);for(let w=-3;w<=3;w++){const z=w*i*v*.069;n.box(.025*y*t,-h*.396,z,1.84,h*.49,i*v*.041,w===2?rt:C),w%2===0&&n.box(.042*y*t,-h*.312,z,1.46,.74,i*v*.032,w===-2?qe:T)}})}if(l||p===r-1)for(const y of ie)for(let M=-5;M<=5;M++)c()<.8&&n.box(g+y*t*v*(.491-.0022*Math.abs(M)),u+h*.5,x+i*v*M*.058,.96,1.21,i*v*.031,c()>.62?yt:qe)}n.box(e,s+o,a,t*.53,3,i*.48,d),f&&n.at(e,s+o,a,[0,0,0],()=>{const p=i*.067;if(n.fair([[-i*.409,t*.106,-5,.9],[-i*.286,t*.214,-6,p*.72],[-i*.115,t*.341,-4,p],[i*.159,t*.283,-3,p*.674],[i*.34,t*.246,-5,2.7]],(m,u)=>u===2?N:u===6?H:T,.451,l?12:8,1),!!l){for(const m of ie){const u=i*.083;n.at(m*t*.308,0,.163*i,[.061,-m*.091,-m*.13],()=>{n.box(0,0,0,.11*t,7,i*.47,H),n.coat(()=>n.barrel(0,1,[[-i*.285,.971],[-i*.204,t*.066],[i*.182,t*.066],[i*.22,1.87]],rt,12),ne.satin);for(let v=0;v<8;v++)n.tube(0,1,i*(v*.043-.168),t*.069,1.68,v%4?$:N,9);n.hull([[-.181*i,2.67,1,u*.78],[-i*.088,2.63,1,u*1.27],[.081*i,2.06,1,u*.43]],C)});for(let v=0;v<4;v++){const x=-i*.37+v*i*.051;n.box(t*m*.113,p*(.383+v*.164),x,t*.196,2.57,i*.035,v%3?T:$,[-.169,0,0])}}n.coat(()=>n.box(t*.103,p*.87,-i*.054,.17*t,4.5,i*.12,N),ne.foil)}})}function et(n,e,s,a,t,o){n.tube(e,s+t*.47,a,t*.025,t,o,6,[Math.PI/2,0,0]),n.tube(e,s+t,a,t*.014,t*.57,N,6,[Math.PI/2,0,0]),n.box(e,s+t*1.27,a,1.28,.93,1.28,at),t>35&&(n.tube(e,s+t*.19,a,t*.075,t*.34,C,8,[Math.PI/2,0,0]),n.box(e,s+.69*t,a,t*.267,1.023,1.73,T),n.tube(e+.114*t,s+t*.72,a,.521,t*.19,N,6,[Math.PI/2,0,0])),n.box(e,s+t*.79,a,t*.33,t*.033,t*.047,o)}function ut(n,e,s,a,t,o,i,r,d){const l=n.rand,c=d?he:H;n.box(s,a,t,i,29,o,$);for(let h=-1;h<=1;h++)n.coat(()=>n.tube(s+e*.5*i,a+h*8,t,3.51,o*.988,h===1?rt:C,8),ne.metal);const f=r?Math.ceil(o/18):5;for(let h=0;h<f;h++){const p=o/f,m=t+p*(h+.5-f/2),u=l(.78,1.11),v=s+e*i*.46;if(n.box(v,a,m,u*i,29,p*.76,h%3?c:T),r){for(let x=0;x<5;x++){const g=l(1.3,7);n.coat(()=>n.box(v+e*u*i*.5,a+l(-14,14),m+l(-.37,.37)*p,g,l(1,8),l(1.8,7),[N,T,$,C][x%4]),x%4===0?ne.foil:ne.satin)}if(h%5!==4)for(let x=-1;x<=1;x++)n.box(v+e*u*i*.52,a+(h%2?6:-7),m+x*4,1.62,1.48,2.42,h%3?qe:yt)}}}function Ne(n,e,s,a,t,o,i,r,d){n.at(e,s,a,[t,0,0],()=>{n.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([c,f])=>[c*o,f*i]),-5,2.9,$,.046);for(const c of ie)n.box(c*o*.46,3.2,0,o*.098,1.93,i*.916,d);const l=Math.floor(i/5);for(let c=0;c<l;c++){const f=((c+.5)/l-.5)*i*.94;if(c%11<3)n.box(0,3.7,f,o*.71,1.96,3.72,c%2?T:C);else for(let h=-1;h<=1;h++){const p=n.rand(.78,4.16);n.box(h*.202*o,2.9+.5*p,f,o*.181,p,n.rand(1.1,4.6),n.rand()>.57?T:H)}c%7===1&&n.box(.32*o,5.86,f,1.57,.72,2.48,qe)}})}function ma(n,e){const s=n.rand;n.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(a,t)=>t===0||t===4?$:t===2?H:C);for(const a of ie){const t=i=>i.map(([r,d])=>[r*a,d]),o=[[-623,11,7,24,0,23*a],[-544,24,11,39,0,38*a],[-330,34,16,49,0,48*a],[-113,44,17,59,0,65*a],[83,53,16,70,0,81*a],[247,54,12,67,0,81*a],[406,41,12,66,0,65*a],[510,33,12,49,0,58*a]];if(n.fair(o,(i,r)=>r===4||r===0?T:i===3||i===0?H:i===2&&r===2?N:Ee,.324,e?20:8,e?2:1),n.fair(o.map(([i,r,d,l,c,f])=>[i,r,-l*.94,-d,c,f]),(i,r)=>i===3?Ce:r===6?T:N,.38,10,1),n.plate(t([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,H,.095),n.plate(t([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,Ee,.11),n.plate(t([[115,127],[163,136],[163,221],[118,224]]),46,50,Ce,.05),n.plate(t([[114,244],[168,244],[165,251],[117,251]]),46,50,Ce),ut(n,a,a*164,1,222,286,19,e,0),n.at(a*76,0,-252,[0,-a*.116,0],()=>ut(n,a,13*a,0,0,383,17,e,0)),n.at(a*52,0,-495,[0,-a*.135,0],()=>ut(n,a,7*a,0,0,125,13,e,0)),n.box(a*61,0,499,69,74,53,T),n.tube(a*134,-7,365,27,156,T,12),e){bt(n,!1,138*a,48.28,301,10);for(let i=0;i<4;i++){const r=a*(48+i*7.6),d=48+i*5.21,l=-342+112*i;Ne(n,r,d,l,-.046,18+i,66+i*6,!0,N)}for(let i=0;i<21;i++){const r=-350+i*19.4,d=48+i*.942,l=a*(27+i*.659);n.box(l,d+1.51,r,3.01,3.59,14.6,C,[-.046,0,0]),i%3===2&&n.box(l,d+3.64,r,1.48,.86,3.16,qe)}Ne(n,92*a,68,134,.019,23,149,!0,H),Ne(n,48*a,66,384,.037,19,92,!0,T);for(let i=0;i<6;i++){const r=57+i*44;n.hull([[r-12,5,34,58,.22,111*a],[r,7,36,72,.26,111*a],[r+18,5,35,68,.24,111*a]],i===2?Ce:T),n.box(111*a,70,r,6,4,3.1,N)}for(let i=0;i<17;i++)n.box(a*124,50,7+i*6,23,3,4.1,i%2?C:$),n.box(a*82,46,393+i*5.5,49-i*1.6,24,4.56,T,[.132,0,0]);for(let i=0;i<56;i++){const r=s(-478,352),d=a*(42+.059*(r+475)),l=42+Math.min(24,.043*(r+478));n.box(d+s(-12,12),l,r,s(3,13),s(1,10),s(4,18),Nt(Ee,s(.36,1)))}for(let i=0;i<4;i++)Ie(n,a*143,42,106+i*69,26,13,32,2,C,!1),et(n,a*143,56,106+i*69,s(11,29),T)}}if(n.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],Ce),e)for(let a=0;a<150;a++){const t=-548+a*6.32,o=Math.min(29,10+(t+548)*.033),i=Math.min(67,26+.047*(t+548));for(const r of ie)n.box(r*o,i+2,t,1.83,1.84,3,a%11?$:yt);a%12===0&&n.box(0,i+1.7,t,o*1.82,1.3,1.2,Ee)}Ie(n,-60,62,259,91,60,234,4,N,e),Ie(n,-63,121,299,61,43,96,3,Ee,e),Ie(n,67,55,319,65,34,155,3,H,e);for(const a of ie)if(n.box(-60+a*38,93,265,24,7,137,H),n.box(-60+a*47,98,265,3,8,126,N),e)for(let t=0;t<16;t++){const o=209+t*7;n.box(-60+a*50,97,o,5,3,4,t%4===3?C:T),n.beam([-60+a*47,96,o],[-60+a*31,76,o],1.44,C)}if(et(n,-64,157,309,58,T),et(n,-49,121,220,49,T),e)for(let a=0;a<8;a++)et(n,s(-83,-39),155,s(276,318),s(10,36),C)}function va(n,e){n.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(a,t)=>a===1?re:t===2?He:he,.61,e?28:10,e?2:1);for(const a of ie){const t=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],o=t.map(([i,r,d,l,c])=>[i,r,d,l,0,c*a]);n.fair(o.map(([i,r,d,l,c,f])=>[i,r*.918,d*.59,l*.51,c,f]),C,.42,10,1);for(const i of ie)n.fair(o.map(([r,d,l,c,f,h])=>[r,d,i>0?13:l,i>0?c+14:-14,f,h]),(r,d)=>r===0||r===3?re:d%4===2?r<7?He:C:d%4===0?he:r===8?T:N,.55,e?24:8,e?2:1);n.hull([[-72,41,-34,36,.1,115*a],[93,98,-58,46,.3,109*a],[281,67,-49,39,.21,89*a]],he),n.tube(116*a,0,267,39,105,C,12);for(let i=1;i<t.length-1;i++){const[r,d,l,c,f]=t[i],[h,p,,,m]=t[i+1],u=m+p-f-d,v=h-r;n.at(a*(f+d+u*.5-13),0,r+v*.5,[0,a*Math.atan2(u,v),0],()=>{ut(n,a,0,0,0,Math.hypot(u,v)*.98,13,e,1)}),e&&(n.at(a*f,c+11,r,[0,0,0],()=>{for(let x=-2;x<=2;x++)n.box(x*5,0,2,3,9,21,x%2?T:re)}),(i===3||i===6)&&Ie(n,f*a,c+4,r,41,17,66,3,re,!0))}if(e){bt(n,!0,a*244,98,-89,21),Ne(n,a*213,89,45,.086,29,114,!0,re),Ne(n,a*246,92,-208,-.104,35,91,!0,re),Ne(n,a*246,-78,-208,.104,33,64,!0,C);for(let i=0;i<9;i++){const r=-.85+i*.209,d=a*(106+Math.cos(r)*151),l=-92+Math.sin(r)*283,c=102-32*r*r;n.at(d,c,l,[0,-a*r*.6,0],()=>{n.at(0,-2,0,[0,.269*a,-.056*a],()=>{const f=38+10*Math.cos(i*1.739);n.fair([[-16,f*.24,-19,-5],[-8,f*.88,-24,2],[0,f,-25,5],[7,f*.83,-22,3],[19,f*.29,-26,-4]],(h,p)=>h===1?T:p===2?he:C,.535,12,2),n.coat(()=>n.tube(0,3,0,2.16,f*1.87,i%3===0?re:T,9,[0,Math.PI/2,0]),ne.satin);for(let h=-4;h<5;h++)n.box(h*f*.2,4.88,0,3.82,2.93,4.3,h===3?qe:$)})})}for(let i=0;i<9;i++)n.tube(a*142,58,51+13*i,5,71,i%3?T:C,8,[0,Math.PI*.5,0]),n.box(a*112,66,51+13*i,8,3,6,at)}}for(const a of ie)n.at(0,0,0,[0,0,0],()=>{n.hull([[-452,4,-7,7,.18,107*a],[-340,22,-21,19,.34,182*a],[-190,28,-26,27,.17,187*a],[5,23,-33,39,.29,157*a]],(t,o)=>o===2?re:o===6?T:he)}),Ie(n,a*99,44,96,33,41,77,4,He,e);const s=e?58:20;n.at(0,88,-14,[-Math.PI/2,0,0],()=>{n.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(a,t)=>a===1||a===6?re:a===2||a===5?t%3===1?qe:$:a===8?N:he,s)}),et(n,0,182,-14,73,re),Ie(n,0,65,173,81,36,132,4,T,e)}function ga(n,e){const s=new xt(72,n?182:641);n?va(s,e):ma(s,e),ha(s,n,e);for(const[a,t,o,i]of M0[n])y0(s,a,t,o,i,n,e);return s}function ba(n,e,s,a,t,o,i,r){const d=new ot,l=a.shadowSize,c=ze(l,2670,10500,t),f=Array.from({length:6},()=>new Rt(0,0,0,0)),h={...s.shared,silhouette:{value:c.map},fleetLight:{value:new U},pitch:{value:1/l},shadowPixel:{value:.98*5340/l},bursts:{value:f}},p=la(e,t,n,i,h),m=kt(h,!0),u=kt(h),v=kt(h,!1,!0),x=new DataView(r);let g=0;const y=(A,S,V=!0)=>{const B=A.mesh(new ot,S).geometry;if(V){const k=x.getUint32(g,!0);if(k!==B.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const O=new Uint8Array(r,g+4,k);B.setAttribute("access",new Dt(O,1,!0)),g+=k+4}return B},M=[0,1].map(A=>[!1,!0].map(S=>y(ga(A,S),m).scale(1,A?.565:.67,1))),w=[0,1].map(A=>[!1,!0].map(S=>{const V=S?v:u,B=new Et(y(pa(A,S),V),V,112);return S&&p.add(B),B.instanceMatrix.setUsage(nt),B.frustumCulled=!1,n.add(B),B})),z=new xt(2);z.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),z.box(-.21,.12,-.06,.31,.25,1.18,2435116);const F=new Et(y(z,u,!1),u,470);F.frustumCulled=!1,F.instanceMatrix.setUsage(nt),n.add(F);const I=ce(718),_=new Y,P=b(),D=b(),L=Array.from({length:80},()=>({r:I(.18,1.24),speed:I(.34,1.1),dir:b(I(-1,1),I(-1,1),I(-1,1)).normalize(),spin:b(I(-1,1),I(-1,1),I(-1,1)).normalize()}));function E(A){F.count=0;for(const S of A.blasts){if(!S.live||S.kind||S.p.distanceToSquared(A.pilot.p)>1650**2)continue;const V=S.age/S.ttl;for(let B=0;B<10&&F.count<470;B++){const k=L[(B+Math.floor(S.seed))%L.length];D.copy(S.p).addScaledVector(k.dir,(.08+2.86*V*k.speed)*S.size),_.setFromAxisAngle(k.spin,S.age*(1+k.r*5)+S.seed),P.setScalar(k.r*(1-oe.smoothstep(V,.67,1))),F.setMatrixAt(F.count++,R.compose(D,_,P))}}F.instanceMatrix.needsUpdate=!0}for(const A of o){const S=new Qe(M[A.side][+(A.p.length()<3500)],m);S.matrix.copy(A.transform),S.matrixAutoUpdate=!1,S.castShadow=!0,d.add(S),A.mesh=S}c.draw(e,d,b(0,0,-1125),i);const X=ca(d);n.add(d);const R=new U,_e=b(1,1,1),K=b(),fe=[],pe=new mt(b(),i),$e=new mt;function Xe(A){pe.origin.copy(A);for(const S of o)if(!(pe.distanceSqToPoint(S.p)>S.radius*S.radius)&&($e.copy(pe).applyMatrix4(S.inv),S.mesh.geometry.boundsTree.raycastFirst($e,Ue)))return!0;return!1}function wt(A){E(A),h.fleetLight.value.copy(n.matrixWorld).invert().premultiply(c.matrix);for(const S of w)for(const V of S)V.count=0;p.begin();for(const S of A.craft)if(!S.death){const V=w[S.side][+(S.p.distanceToSquared(A.pilot.p)<108900)];V.material===v&&p.assign(S,V.count),V.setMatrixAt(V.count++,R.compose(S.p,S.q,_e))}p.draw();for(const S of w)for(const V of S)V.instanceMatrix.clearUpdateRanges(),V.count&&(V.instanceMatrix.addUpdateRange(0,V.count*16),V.instanceMatrix.needsUpdate=!0);for(const S of o)S.mesh.geometry=M[S.side][+(A.pilot.p.distanceToSquared(S.p)<3500**2)];fe.length=0;for(const S of A.blasts)S.live&&(S.energy=S.size*S.size*Math.exp(-4*S.age/S.ttl),S.power=S.energy/(100+S.p.distanceToSquared(A.pilot.p)),fe.push(S));fe.sort((S,V)=>V.power-S.power);for(let S=0;S<f.length;S++){const V=fe[S];if(!V){f[S].w=0;continue}K.copy(V.p).applyMatrix4(n.matrixWorld),f[S].set(K.x,K.y,K.z,V.energy*1.61)}s.shared.flashLight.value.copy(f[0]),s.shared.occlusion.value=Xe(A.pilot.p)?.052:1,K.set((A.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(A.pilot.q).applyQuaternion(n.quaternion),s.shared.ionLight.value.set(K.x,K.y,K.z,A.flash*136)}return{update:wt,clearance:X}}const xa=`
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
}`,ya=`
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
}`;function Jt(n,e,s,a){const t=new C0(2,2),o=new F0;o.setIndex(t.index),o.setAttribute("position",t.getAttribute("position"));const i=(p,m)=>{const u=new u0(new Float32Array(a*m),m);return o.setAttribute(p,u),u.setUsage(nt)},r=i("start",3),d=i("stop",3),l=i("style",4),c=new ct({vertexShader:xa,fragmentShader:ya,uniforms:{noise:{value:e}},transparent:!0,depthWrite:!1,blending:s?I0:p0,side:Ue,forceSinglePass:!0}),f=new Qe(o,c);f.frustumCulled=!1,f.renderOrder=s?3:4,n.add(f);let h=0;return{add(p,m,u,v,x,g){h>=a||(r.setXYZ(h,p.x,p.y,p.z),d.setXYZ(h,m.x,m.y,m.z),l.setXYZW(h,u,v,x,g),h++)},submit(){o.instanceCount=h;for(const p of[r,d,l])p.clearUpdateRanges(),h&&p.addUpdateRange(0,h*p.itemSize),p.needsUpdate=!0;h=0}}}function wa(n,e,s){const a=Jt(n,e,!1,3200),t=Jt(n,e,!0,370),o=b(),i=b(),r=b(),d=b(),l=ce(514),c=Array.from({length:97},()=>b(l(-1,1),l(-1,1),l(-1,1)).normalize().multiplyScalar(l(.21,1))),f=[];for(const h of s)for(const[p,m,u,v]of M0[h.side])f.push({p:b(p,m*(h.side?.565:.67),u+4).applyMatrix4(h.transform),size:v*h.scale*3.6,side:h.side});return function(p){const m=p.pilot.p;for(const u of f)a.add(u.p,u.p,u.size,1,u.side,.81);for(const u of p.craft){if(u.death)continue;const v=m.distanceTo(u.p),x=d.subVectors(m,u.p).normalize().dot(r.set(0,0,1).applyQuaternion(u.q));if(!(x<-.23))for(const[g,y,M,w]of w0[u.side]){o.set(g,y,M+.25).applyQuaternion(u.q).add(u.p),i.set(g,y,M+2.3).applyQuaternion(u.q).add(u.p);const z=Math.max(w*4.11,Math.min(11,v*.007));a.add(o,o,z,1,u.side,.52+x*.29),v<360&&a.add(o,i,w*2.01,0,u.side,.3)}}for(const u of p.pulses)if(u.live){const v=u.p.distanceTo(m),x=u.large?4.41:u.player?.57:1.041,g=u.large?.063:u.player?.022:.041;i.copy(u.p).addScaledVector(u.velocity,-Math.min(g,u.age+.002)),a.add(u.p,i,x+v*.00118,0,u.side,u.large?.81:u.player?1.4:.81),v<860&&a.add(u.p,u.p,x*2.8,1,u.side,.43)}p.flash>0&&(o.set(p.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(p.pilot.q).add(m),a.add(o,o,1.9,1,0,p.flash*19));for(const u of p.blasts)if(u.live){const v=u.age/u.ttl,x=u.p.distanceTo(m),g=u.size*(.15+.98*Math.sqrt(v)),y=Math.exp(-v*6.8);if(a.add(u.p,u.p,u.size*(2.45+y),1,2,.43*y),!u.kind){t.add(u.p,u.p,g,2,v,u.seed);for(let w=1;w<=3;w++)r.copy(c[(w*31+Math.floor(u.seed))%c.length]),o.copy(u.p).addScaledVector(r,g*.83),t.add(o,o,g*(.33+w*.12),2,Math.min(1,v+w*.043),u.seed+w*3)}const M=x>2500?3:x>860?11:31;if(v<.79)for(let w=0;w<M;w++)r.copy(c[(w+Math.floor(u.seed))%c.length]),o.copy(u.p).addScaledVector(r,u.size*(.16+3.37*v)),i.copy(o).addScaledVector(r,-u.size*.24),a.add(o,i,Math.max(.082,u.size*.013),0,2,Math.exp(-v*3.1))}a.submit(),t.submit()}}const Ma=[163e3,26e4,49e3,0,-.687,-.246,0,-.138,1.127,-.187,.94,1,-.36];function S0(){const n=[],e=(a,t,o,i,r,d,l,c)=>{const f=b(t,o,i),h=new Y().setFromEuler(new l0(d,r,l,"YXZ")),p=new U().compose(f,h,b().setScalar(c)),m={p:f,q:h,scale:c,transform:p,side:a,inv:p.clone().invert(),radius:c*(a?530:665)};return n.push(m),m};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const s=ce(322);for(let a=0;a<38;a++){const t=s(4900,11100),o=a<23?s(-.99,.99):s(1.05,5.3);e(a%2,t*Math.sin(o),t*s(-.665,.33),-t*Math.cos(o),s(-3,3),s(-.55,.55),s(-.7,.7),s(.56,1.38))}return n}function Sa(n){const e=[];for(const s of n){if(s.p.length()>5600)continue;const a=(t,o,i,r,d,l)=>{const c=b(t,o,i).applyMatrix4(s.transform),f=b(r,d,l).multiplyScalar(s.scale);e.push({p:c,q:s.q,inverse:s.q.clone().invert(),radius:f,reach:Math.max(r,d,l)*s.scale})};if(s.side){a(0,0,30,318,105,368);for(const t of[-1,1])a(t*172,0,-113,123,78,368)}else a(0,0,-120,109,65,531),a(0,3,288,175,81,326),a(-62,80,267,58,112,158)}return e}const{clamp:Lt}=oe,me=b(),e0=b(),t0=b(),q=b(),Ve=b(),De=b(),dt=b(),de=b(),te=b(),a0=new U,o0=new Y,n0=new Y,Tt=b(0,1,0),Vt=b(0,0,-1),i0=()=>({p:b(),velocity:b(),q:new Y,hp:3}),s0=()=>({live:!1,p:b(),velocity:b(),ttl:0}),r0=(n,e)=>Array.from({length:n},e);class za{constructor(e=S0(),s=null){this.obstruction=s,this.ships=e,this.zones=Sa(e),this.pilot=i0(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=r0(368,s0),this.blasts=r0(96,s0),this.cooldowns=e.map((a,t)=>t%5*.113),this.beamIndex=this.blastIndex=0,this.rng=ce(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,this.fireTeams()}fireTeams(){const e=this.rng,s=(a,t,o,i,r,d,l,c,f=0,h=48)=>{const m={id:this.wings.length,side:a,home:b(t,o,i),course:b(),members:[],retask:f,hold:f,enemy:null};this.wings.push(m);const u=b(r,d,l).normalize(),v=new Y().setFromRotationMatrix(a0.lookAt(b(),u,Tt));for(let x=0;x<6;x++){const g=i0(),y=Math.ceil(x/2),M=x%2?1:-1,w=b(M*h*y,y?e(-.52,.52)*h:0,y*h*e(.62,1.23));g.p.copy(w).applyQuaternion(v).add(m.home),g.velocity.copy(u).multiplyScalar(c),g.q.copy(v),Object.assign(g,{id:this.craft.length,slot:x,wing:m,off:w,side:a,speed:c,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:b(),avoid:b(),phase:e(0,Q)}),m.members.push(g),this.craft.push(g)}};s(0,-28,2,-44,.08,-.084,-1,119,1.7,36),s(0,36,9,-50,-.16,-.056,-1,103,1.31,31),s(1,1,0,-388,.009,.003,-1,113,4.1,52),s(1,251,-46,-427,-1,.216,.41,148,3,36),s(0,-461,-104,-795,1,.34,-.518,193,3.76),s(1,-370,29,-1103,.669,-.107,1,214,2.1),s(1,493,-383,-689,-.847,.46,.04,201,1.3),s(0,695,239,-1712,-1,-.25,.4,202,3.25),s(1,-24,-363,-1460,.48,.15,1,171,2.24),s(0,-116,137,-1293,-.41,-.336,1,171,1.7),s(1,704,163,-1420,-.86,-.44,.36,199,2.1),s(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),s(1,461,177,854,-.32,-.21,-1,180,3.75),s(0,-216,-343,750,.15,.36,-1,173,3.61);for(let a=14;a<28;a++){const t=e(0,Q),o=e(890,2710);s(a%2,o*Math.cos(t),e(-720,550),-970+o*Math.sin(t),-Math.cos(t),e(-.34,.34),-Math.sin(t),e(164,263),e(1,5),e(36,74))}s(1,-510,-602,-2025,.82,-.5,.11,218,4.2),s(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),s(1,820,902,-678,-1,-.39,-.2,210,2.74),s(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[a,t,o,i,r]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const d=this.craft[a];d.p.set(t,o,i),d.q.multiply(n0.setFromAxisAngle(Vt,r))}for(let a=0;a<68;a++){const t=this.craft[12+Math.floor(e(0,58))],o=this.craft[12+Math.floor(e(0,58))];if(t.side!==o.side){const i=this.pulse(t.p,t.side,o.p,t,!1),r=e(.1,.83)*Math.min(i.ttl,t.p.distanceTo(o.p)/1030);i.p.addScaledVector(i.velocity,r),i.age=r,i.ttl-=r}}for(const[a,t,o,i,r]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const d=this.burst(de.set(t,o,i).applyMatrix4(this.ships[a].transform),r);d.age=e(.06,.51)}}burst(e,s,a,t=0){const o=this.blasts[this.blastIndex++%this.blasts.length];return o.live=!0,o.p.copy(e),a?o.velocity.copy(a).multiplyScalar(.28):o.velocity.setScalar(0),o.size=s,o.kind=t,o.age=0,o.seed=this.rng(0,95),o.ttl=t?.32:s>39?this.rng(2.7,4.7):this.rng(1.01,2.12),o}pulse(e,s,a,t,o){const i=this.pulses[this.beamIndex++%this.pulses.length];i.live=!0,i.p.copy(e),i.owner=t,i.side=s,i.large=o,i.player=t===this.pilot,i.velocity.subVectors(a,e);const r=i.velocity.length(),d=o?1230:i.player?1610:1030;if(i.velocity.setLength(d),i.ttl=o?r/d:i.player?1.25:1.67,i.blocked=!1,this.obstruction){const l=this.obstruction(e,De.copy(i.velocity).normalize(),i.ttl*d,t.transform?92:0);l<i.ttl*d-.001&&(i.blocked=!0,i.ttl=l/d)}return i.age=0,i}task(e){const s=e.members.find(l=>!l.death);if(e.lead=s,!s)return;const a=this.rng;let t=1/0,o;for(const l of this.wings){if(e.side===l.side)continue;const c=l.members.find(h=>!h.death);if(!c)continue;const f=c.p.distanceToSquared(s.p)*a(.56,1.48);f<t&&(t=f,o=c)}const i=s.p.distanceToSquared(this.pilot.p)<4800**2,r=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const l=e.id%2?1:-1;e.course.set(l*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(r||a()<.43||!o){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const l=r&&i?438:1830;e.course.add(de.set(a(-l,l),a(-.56,.56)*l,a(-l,l))),i||e.course.lerp(de.set(0,0,-800),.6)}else e.enemy=o;e.retask=this.time+a(2.91,6.04)}steer(e,s){const a=e.wing,t=a.lead,o=this.time;if(e.death||!t)return;a.enemy&&!a.enemy.death?q.copy(a.enemy.p).addScaledVector(a.enemy.velocity,.41):q.copy(a.course),t!==e&&t.p.distanceToSquared(e.p)<740**2&&(t0.copy(e.off).applyQuaternion(t.q).add(t.p).addScaledVector(t.velocity,.65),q.lerp(t0,a.enemy?.67:.89));const r=a.id>=28,d=e.p.distanceToSquared(this.pilot.p)>(r?1150:3500)**2;d&&q.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&o>a.hold&&!d&&!r&&q.lerp(e.attack.p,t===e?.47:.26),q.x+=Math.sin(e.phase+o*.965)*51,q.y+=Math.cos(e.phase*.43+o*.76)*58,e.accel.subVectors(q,e.p).setLength(r?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(d?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const c of this.craft){if(c===e||c.death)continue;const f=e.p.distanceToSquared(c.p);f<2809&&e.avoid.addScaledVector(de.subVectors(e.p,c.p),Math.min(29,6520/(f+19))*(1-f/2809))}Ve.copy(e.p).addScaledVector(e.velocity,.71);for(const c of this.zones){if(c.p.distanceToSquared(Ve)>(c.reach+97)**2)continue;De.subVectors(Ve,c.p).applyQuaternion(c.inverse),de.copy(c.radius).addScalar(82);const f=De.divide(de).length();f<1.46&&(De.divide(de).normalize().applyQuaternion(c.q),e.avoid.addScaledVector(De,Lt(1.46-f,0,1)*860))}const l=this.pilot.p.distanceTo(e.p);l<54&&o>.29&&e.avoid.addScaledVector(De.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-l)),o<a.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,s){if(e.death){if(e.death-=s,e.death>0)return;e.death=0;let i=this.ships[e.side?1:0];for(let r=0;r<27;r++){const d=this.ships[r];d.side===e.side&&d.p.distanceToSquared(this.pilot.p)<i.p.distanceToSquared(this.pilot.p)&&(i=d)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(i.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const a=this.time;(this.tick+e.id)%6===0&&this.steer(e,s),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(de.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,s).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,s),me.copy(e.velocity).normalize(),e0.crossVectors(me,Tt).normalize();const t=Lt(e0.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(a*2+e.phase);if(e.bank+=(t-e.bank)*(1-Math.exp(-4.6*s)),o0.setFromRotationMatrix(a0.lookAt(de.setScalar(0),me,Tt)).multiply(n0.setFromAxisAngle(Vt,e.bank)),e.q.slerp(o0,1-Math.exp(-6*s)),a>=e.seek){let i=.21,r=null;for(const d of this.craft){if(d.side===e.side||d.death)continue;te.subVectors(d.p,e.p);const l=te.length();if(l>1360||l<23)continue;const c=me.dot(te)/l-l*26e-5;c>i&&(r=d,i=c)}if(e.side&&!this.respawn&&a>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const d=me.dot(te.subVectors(this.pilot.p,e.p).normalize());d>.68&&(d>i||e.id%9===4)&&(r=this.pilot)}e.attack=r,e.seek=a+this.rng(.34,.71)}const o=e.attack;if(o&&!o.death&&a>e.next){const i=o.p.distanceTo(e.p),r=o===this.pilot?29:19;q.copy(o.p).addScaledVector(o.velocity,i/1030),q.add(de.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(r)),me.dot(te.subVectors(q,e.p).normalize())>.57&&this.pulse(e.p,e.side,q,e,!1),e.next=a+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let s=0;s<this.ships.length;s++){if(this.time<this.cooldowns[s])continue;const a=this.ships[s],t=this.ships[s>=16&&s<27?16+(s-16+1+Math.floor(e(0,5)))%11:(s+1+Math.floor(e(0,4))*2)%16];if(a.side===t.side){this.cooldowns[s]+=1;continue}const o=a.side?112:80,i=Ve.set(e(-o,o),a.side?55:48,e(-280,280)).applyMatrix4(a.transform),r=this.craft[Math.floor(e(0,this.craft.length))];if(s<16&&a.side!==r.side&&!r.death&&r.p.distanceToSquared(i)<1800**2)this.pulse(i,a.side,q.copy(r.p).addScaledVector(r.velocity,.52),a,!1);else{const d=q.set(e(-77,77),t.side?55:48,e(-291,272)).applyMatrix4(t.transform);this.pulse(i,a.side,d,a,!0)}this.cooldowns[s]=this.time+(s<10?e(.51,1.49):s<27?e(1.27,2.48):e(3.3,5.8))}}select(){const e=this.pilot;me.copy(Vt).applyQuaternion(e.q);let s=.9958,a=-2;this.target=this.threat=null;for(const t of this.craft){if(t.death||!t.side)continue;te.subVectors(t.p,e.p);const o=te.length(),i=te.dot(me)/Math.max(.01,o),r=i-22e-5*o;r>a&&(this.threat=t,a=r);const d=i-o*19e-7+(t===this.lock?.0012:0);if(o<1760&&d>s){if(this.obstruction&&this.obstruction(e.p,De.copy(te).normalize(),o)<o-5)continue;s=d,this.target=t}}this.lock=this.target}release(){const e=this.pilot;this.next=this.time+.102;const s=this.fired++%2*2-1;Ve.set(5.07*s,-.28,-2).applyQuaternion(e.q).add(e.p);const a=this.target;if(!a)q.copy(e.p).addScaledVector(me,600);else{q.copy(a.p);for(let t=0;t<2;t++)q.copy(a.p).addScaledVector(a.velocity,Ve.distanceTo(q)/1610)}this.pulse(Ve,0,q,e,!1),this.flash=.068}impact(e,s){if(e.live=!1,s===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const a=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,a-this.shield)),this.shield=Math.max(0,this.shield-a),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(s.p,48,s.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),s.hp-=e.player?1.23:1,s.hp>0){this.burst(e.p,8,s.velocity,1);return}s.death=this.rng(4,8),this.burst(s.p,26,s.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,s){const a=Math.min(e.ttl,s);if(e.age+=a,e.ttl-=s,e.p.addScaledVector(e.velocity,a),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let t=null,o=1/0;for(let i=e.side?-1:0;i<this.craft.length;i++){const r=i<0?this.pilot:this.craft[i];if(r.side===e.side||r.death||r.p.distanceToSquared(e.p)>46**2)continue;te.subVectors(e.p,r.p),dt.subVectors(e.velocity,r.velocity);const d=Lt(te.dot(dt)/Math.max(.01,dt.lengthSq()),0,a),l=e.player?9.7:r===this.pilot?8:8.5;te.addScaledVector(dt,-d).lengthSq()<l*l&&-d<o&&(o=-d,t=r)}t&&(e.p.addScaledVector(e.velocity,o),this.impact(e,t))}step(e,s){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const a of this.wings)(this.time>=a.retask||a.lead?.death)&&this.task(a);for(const a of this.craft)this.move(a,e);this.barrage(),this.select(),s&&!this.respawn&&this.time>=this.next&&this.release();for(const a of this.pulses)a.live&&this.travel(a,e);for(const a of this.blasts)a.live&&(a.age+=e,a.p.addScaledVector(a.velocity,e),a.age>=a.ttl&&(a.live=!1))}}function ka(){const n=ce(431),e=2048,s=document.createElement("canvas");s.width=s.height=e;const a=s.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,e,e),a.globalCompositeOperation="lighter";const t=[];for(let i=0;i<111;i++){const r=n(0,e),d=n(0,e),l=n(21,168);t.push({x:r,y:d,r:l}),a.save(),a.translate(r,d),a.rotate(n(-.73,.73)),a.scale(1,n(.47,1.1));const c=a.createRadialGradient(0,0,0,0,0,l*1.5);c.addColorStop(0,"#643716"),c.addColorStop(.37,"#281506"),c.addColorStop(1,"#000"),a.fillStyle=c,a.fillRect(-l*1.6,-l*1.6,3.2*l,3.2*l);for(let f=0;f<5;f++){a.beginPath();const h=n(0,Q);a.arc(0,0,(f+.52)*l*.21,h,h+n(.81,5.77)),a.strokeStyle=f%2?"#813819":"#783313",a.lineWidth=n(.46,1.04),a.stroke()}for(let f=0;f<66;f++){const h=n(0,Q),p=l*Math.pow(n(.02,1.29),1.25);a.save(),a.translate(Math.cos(h)*p,Math.sin(h)*p),a.rotate(Math.round(h*4)/4);const m=n(7,39),u=n()>.184;for(let v=-3;v<4;v++){const x=v*3.8;if(!(n()<.51)){a.fillStyle=u?"#5d2911":"#35475a",a.fillRect(0,x,m,.78);for(let g=0;g<7;g++)a.fillStyle=n()<.123?"#fffce4":u?"#ce813b":"#739bb1",a.fillRect(n(0,m),x+n(-1.6,1.6),n(.42,2.1),n(.38,1.48))}}a.restore()}a.restore()}for(const{x:i,y:r}of t){const d=t.slice().sort((l,c)=>Math.hypot(l.x-i,l.y-r)-Math.hypot(c.x-i,c.y-r));for(let l=1;l<=3;l++){const c=d[l];if(c.x<i&&l<3)continue;a.beginPath(),a.moveTo(i,r);const f=c.x-i,h=c.y-r;a.bezierCurveTo(i+f*.26+n(-36,36),r+h*.19,c.x-.29*f,c.y-.29*h+n(-42,42),c.x,c.y);for(const[p,m]of[["#0f0603",5],["#2c1509",1.9],["#874926",.69]])a.strokeStyle=p,a.lineWidth=m,a.stroke()}}const o=new h0(s);return o.wrapS=o.wrapT=lt,o.anisotropy=4,o}function Aa(n,e,s){const a=x0(e,b0()),t=new Qe(new P0(ye+1500,192,128),new ct({uniforms:{cities:{value:ka()},noise:{value:s},east:{value:a.right},north:{value:a.ahead}},depthWrite:!1,transparent:!0,blending:p0,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    varying vec3 p,n;
    void main(){
      n=normal;
      p=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <common>
    #include <logdepthbuf_pars_fragment>
    varying vec3 p,n;
    uniform vec3 east,north;
    uniform sampler2D cities,noise;
    void main(){
      #include <logdepthbuf_fragment>
      vec3 N=normalize(n);
      float angle=max(0.,dot(N,normalize(cameraPosition-p)));
      vec2 uv=vec2(dot(N,east),dot(N,north))*4.74+vec2(.231,.47);
      vec4 wind=texture2D(noise,uv*.481);
      vec3 haze=texture2D(noise,uv*.867).rgb;
      vec2 bending=texture2D(noise,uv*2.).rg;
      vec3 city=texture2D(cities,uv+(wind.rg-.5)*.024+(bending-.5)*.0028).rgb;
      vec3 lines=texture2D(cities,mat2(1.871,2.94,-2.94,1.871)*uv).rgb;
      float clear=smoothstep(.327,.61,.67*haze.r+.33*wind.b);
      float k=mix(.41,1.,haze.b)*smoothstep(.04,.36,angle);
      vec3 transit=city*city*vec3(.84,.61,.43)+city*vec3(.22,.126,.072)+lines*lines*vec3(.23,.148,.127);
      vec3 veil=vec3(.006,.007,.012)*(.4+haze.b*wind.r*2.);
      gl_FragColor=vec4((transit*clear*1.41+veil)*k,1.);
    }`}));return t.renderOrder=-22,n.add(t),t}function La(){const n=document.querySelector("#scope"),e=n.getContext("2d"),s=b(),a=b(),t=b(),o=[];return(i,r,d)=>{if(n.hidden=!i,!i||n.parentElement.hidden)return;const l=innerWidth,c=innerHeight,f=Math.min(1.6,devicePixelRatio);(n.width!==Math.round(l*f)||n.height!==Math.round(c*f))&&(n.width=Math.round(l*f),n.height=Math.round(c*f)),e.setTransform(f,0,0,f,0,0),e.clearRect(0,0,l,c);const h=g=>{s.copy(g).applyMatrix4(r.matrixWorld).applyMatrix4(d.matrixWorldInverse);const y=s.z<-.2;return s.applyMatrix4(d.projectionMatrix),s.set((s.x+1)*l*.5,(1-s.y)*c*.5,s.z),y},p=i.pilot;if(i.damage>0){const g=e.createRadialGradient(l*.5,c*.5,0,l*.5,c*.5,l*.55);g.addColorStop(0,"#ec431000"),g.addColorStop(1,"rgba(255,68,15,"+i.damage*.52+")"),e.fillStyle=g,e.fillRect(0,0,l,c)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,o.length=0;for(const g of i.craft)!g.side||g.death||(g.range=p.p.distanceTo(g.p),g.range<1680&&h(g.p)&&s.x>21&&s.x<l-21&&s.y>52&&s.y<c-68&&(g.x=s.x,g.y=s.y,o.push(g)));o.sort((g,y)=>g===i.target?-1:y===i.target?1:g.range-y.range);for(let g=0;g<Math.min(o.length,7);g++){const y=o[g],M=y.x,w=y.y,z=Math.min(42,Math.max(10,c*9/(25+y.range)));e.beginPath(),y===i.target?(e.strokeStyle=e.fillStyle=i.hit>0?"#fff5ca":"#ffac74",e.moveTo(M,w-z),e.lineTo(M+z,w),e.lineTo(M,w+z),e.lineTo(M-z,w),e.closePath(),e.fillText(Math.round(y.range)+" M",M,w+z+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(M-4,w-z-4),e.lineTo(M,w-z),e.lineTo(M+4,w-z-4)),e.stroke()}const m=p.p.length();if(m>3950||!o.length&&i.threat){a.copy(m>3950?t.setScalar(0):i.threat.p).applyMatrix4(r.matrixWorld).applyMatrix4(d.matrixWorldInverse);const g=Math.atan2(-a.y,a.x),y=l*.5+Math.cos(g)*Math.min(c*.32,l*.39),M=c*.5+Math.sin(g)*c*.32;e.save(),e.translate(y,M),e.rotate(g),e.strokeStyle=m>3950?"#fcdfb8":"#ff8f71",e.beginPath(),e.moveTo(-5,-6),e.lineTo(3,0),e.lineTo(-5,6),e.stroke(),e.restore()}const u=i.respawn?"RELAUNCH  "+Math.ceil(i.respawn):m>3950?"LEAVING FORMATION":i.time-i.lastKill<.89?"INTERCEPT  +1":"";u&&(e.fillStyle="#ffe6b7",e.fillText(u,l/2,c*.18));const v=l<700?87:34,x=l/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",x,v+1),e.fillText("HULL",x,v+17);for(const[g,y]of[i.shield,p.hp].entries())e.fillStyle="#111922c0",e.fillRect(x+35,v-5+g*16,87,4),e.fillStyle=g===1?"#eee1c9":"#93d7f3",e.fillRect(x+35,v-5+g*16,y*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(i.eliminations).padStart(2,"0"),x+136,v+10)}}function Ga(n,e,s,a,t,o,i,r){const d=new ot,l=b(),c=new Y,f=b(),h=b(),p=La();let m,u,v,x,g,y=!1;function M(){if(na(o,Ma),o.battle=!0,o.world.survey(o),l.copy(o.position),d.quaternion.copy(o.orientation),c.copy(d.quaternion).invert(),!v){u=S0();const E=o.light.clone().applyQuaternion(c);v=ba(d,e,s,a,t,u,E,r),g=wa(d,s.noise.value,u),x=Aa(n,l,s.noise.value),n.add(d)}m=new za(u,v.clearance.obstruction),y=!0,d.visible=x.visible=!0,document.body.classList.add("battle")}const w=b(),z=new Y,F={};function I(E){const X=m.pilot;if(!o.assist||E.brake||Math.abs(E.yaw)+Math.abs(E.pitch)>.055||E.roll||X.p.lengthSq()<4100**2||(w.copy(X.p).negate().normalize().applyQuaternion(z.copy(X.q).invert()),w.applyAxisAngle(_,o.bank),w.z<-.75))return E;const R=Math.atan2(-w.x,-w.z);return Object.assign(F,E,{yaw:oe.clamp(R*1.71,-.92,.92),pitch:w.y*.86})}const _=b(0,0,1);function P(E,X){const R=m.pilot;if(R.p.subVectors(o.position,l).applyQuaternion(c),R.velocity.copy(o.velocity).applyQuaternion(c),R.q.copy(o.orientation).premultiply(c),R.jolt=0,v.clearance.contact(R),R.jolt&&(o.jolt=Math.max(R.jolt,o.jolt)),R.p.lengthSq()>5800*5800){o.battle=!1;return}const _e=m.respawn,K=m.fired,fe=m.eliminations,pe=m.damage;m.step(E,X.firing),m.fired!==K&&i.event("pulse"),fe!==m.eliminations&&i.event("break"),m.damage>pe&&(o.jolt=.55,i.event("impact")),m.respawn?R.velocity.multiplyScalar(Math.exp(-E*7)):_e&&(R.p.setScalar(0),R.velocity.setScalar(0),o.orientation.copy(d.quaternion),o.bank=o.boost=0,o.spin.setScalar(0),R.q.identity()),o.position.copy(R.p).applyQuaternion(d.quaternion).add(l),o.velocity.copy(R.velocity).applyQuaternion(d.quaternion)}function D(E){if(!o.battle){y&&(y=d.visible=x.visible=!1,document.body.classList.remove("battle"),s.shared.flashLight.value.w=s.shared.ionLight.value.w=0,s.shared.occlusion.value=1,p(null));return}x.position.subVectors(Ut,o.position),d.position.subVectors(l,o.position),d.updateMatrixWorld(),f.subVectors(o.position,l).applyQuaternion(c),h.copy(E.position).applyQuaternion(c).add(f),v.clearance.clip(f,h),E.position.subVectors(h,f).applyQuaternion(d.quaternion),E.updateMatrixWorld(),v.update(m),g(m),p(m,d,E)}function L(){return o.battle?{battle:{time:m.time,eliminations:m.eliminations,fired:m.fired,hits:m.streak,shield:m.shield,hull:m.pilot.hp,lost:m.lost,ships:u.length,fighters:m.craft.filter(E=>!E.death).length,bank:o.bank,tally:m.tally.slice()}}:{}}return{start:M,step:P,update:D,stats:L,controls:I,get readout(){return m}}}export{Wa as A,na as B,Ea as C,Ut as D,Ft as E,it as F,Pa as G,Ra as H,Ca as I,ja as J,qa as K,Fa as L,Ia as M,ca as N,Ga as O,xt as P,Q as T,ye as a,b0 as b,We as c,X0 as d,vt as e,oa as f,ea as g,st as h,ae as i,ta as j,aa as k,x0 as l,Yt as m,Je as n,J0 as o,Nt as p,Ba as q,ce as r,ke as s,_a as t,Oa as u,b as v,le as w,Ua as x,Na as y,Ha as z};
