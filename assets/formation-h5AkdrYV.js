import{f as vo,C as ct,M as _,cf as $0,cg as H,h as bo,i as At,az as a0,k as zt,ch as qt,g as d0,u as f0,ap as p0,ar as u0,z as lt,a as m0,aU as g0,P as Y0,c5 as Ft,D as st,ci as yt,x as v0,ai as Wt,L as G0,K as Ot,av as X0,V as n0,cj as Q,ck as xo,O as yo,d as wo,cl as Mo,S as So,cm as r0,cn as wt,co as Z0,cp as Pt,cq as J0,F as ko,aM as zo,cr as Ao,bD as Lo,bH as Vo,o as y0}from"./three-core-CmoJGPX_.js";import"./three-renderer-CRuQcCaw.js";import{M as To}from"./spatial-index-ChgIIGW7.js";const de=2*Math.PI,x=(a=0,e=0,o=0)=>new vo(a,e,o);function Me(a){return(e=0,o=1)=>(a=Math.imul(1664525,a)+1013904223>>>0,e+(o-e)*a/4294967296)}const Kt=new Map;function c0(a){return a.isColor?a:(Kt.has(a)||Kt.set(a,new ct(a)),Kt.get(a))}const Ht=(a,e)=>c0(a).clone().multiplyScalar(e),Ro=x(1,1,1),Do=x(0,0,1),w0=a=>a.isQuaternion?a:new H().setFromEuler(new qt(...a)),Eo=x(),Fo=x(),ge=x(),je=x();class Ut{constructor(e=1,o=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new _,this.tile=e,this.rand=Me(o)}at(e,o,i,t,s){const r=this.m;this.m=r.clone().multiply(new _().compose(x(e,o,i),w0(t),Ro)),s(),this.m=r}face(e,o,i,t){const s=e[0],r=e[1],n=e[2],h=c0(o);ge.crossVectors(Eo.subVectors(r,s),Fo.subVectors(n,s)).normalize();const l=Math.abs(ge.x),c=Math.abs(ge.y),f=Math.abs(ge.z),d=l>c&&l>f?"z":"x",u=c>l&&c>f?"z":"y";ge.transformDirection(this.m);const v=this.p.length/3,p=t?t[0]:this.rand(),g=t?t[1]:this.rand();for(let m=0;m<e.length;m++){const b=e[m];je.copy(b).applyMatrix4(this.m),this.p.push(je.x,je.y,je.z),this.n.push(ge.x,ge.y,ge.z),this.c.push(h.r,h.g,h.b),i?this.uv.push(...i[m]):this.uv.push(p+b[d]/this.tile,g+b[u]/this.tile),m>1&&this.idx.push(v,v+m-1,v+m)}}box(e,o,i,t,s,r,n,h){const l=e-t/2,c=e+t/2,f=o-s/2,d=o+s/2,u=i-r/2,v=i+r/2,p=x(l,f,u),g=x(c,f,u),m=x(l,d,u),b=x(c,d,u),y=x(l,f,v),w=x(c,f,v),M=x(l,d,v),S=x(c,d,v);if(h){const z=w0(h),A=x(e,o,i);for(const F of[p,g,m,b,y,w,M,S])F.sub(A).applyQuaternion(z).add(A)}this.blocks.push(this.p.length/3),this.face([p,m,b,g],n),this.face([y,w,S,M],n),this.face([M,S,b,m],n),this.face([p,g,w,y],n),this.face([p,y,M,m],n),this.face([g,b,S,w],n)}skin(e,o,i=!0){const t=e[0].length,s=Array.from({length:t},()=>[this.rand(),this.rand()]);for(let r=1;r<e.length;r++){const n=e[r],h=e[r-1];for(let l=0;l<t;l++){const c=(l+1)%t;this.face([h[l],h[c],n[c],n[l]],typeof o=="function"?o(r-1,l):o,null,s[l])}}i&&(this.face([...e[0]].reverse(),typeof o=="function"?o(0,-1):o),this.face(e.at(-1),typeof o=="function"?o(e.length-2,-1):o))}hull(e,o,i=!0){this.skin(e.map(([t,s,r,n,h=.28,l=0])=>{const c=Math.min((n-r)*.42,s*h),f=s*(1-h);return[x(l+s,r+c,t),x(l+s,n-c,t),x(l+f,n,t),x(l-f,n,t),x(l-s,n-c,t),x(l-s,r+c,t),x(l-f,r,t),x(l+f,r,t)]}),o,i)}surface(e,o,i=!0,t=!0,s=.64,r){const n=e[0].length,h=t?n:n-1,l=this.rand(),c=this.rand(),f=[],d=e.map((p,g)=>{let m=0;const b=[];for(let y=0;y<=h;y++){const w=p[y%n];y&&(m+=w.distanceTo(p[y-1]));const M=g?f[g-1][y][1]+w.distanceTo(e[g-1][y%n])/this.tile:c;b.push(r?r(g,y):[l+m/this.tile,M])}return f.push(b),p.map((y,w)=>{const M=p[(w+1)%n],S=p[(w+n-1)%n];return!t&&w===0?M.clone().sub(y).normalize():!t&&w===n-1?y.clone().sub(S).normalize():M.clone().sub(y).normalize().add(y.clone().sub(S).normalize()).normalize()})}),u=e.slice(1).map((p,g)=>p.map((m,b)=>m.clone().sub(e[g][b]).normalize())),v=(p,g,m,b)=>{const y=g%n,w=u[m][y],M=u[2*p-m-1]?.[y],S=M&&w.dot(M)>s?w.clone().add(M):w;return ge.crossVectors(d[p][y],S).transformDirection(this.m),je.copy(e[p][y]).applyMatrix4(this.m),this.p.push(je.x,je.y,je.z),this.n.push(ge.x,ge.y,ge.z),this.c.push(b.r,b.g,b.b),this.uv.push(...f[p][g]),this.p.length/3-1};for(let p=0;p<e.length-1;p++){let g,m,b;for(let y=0;y<h;y++){const w=typeof o=="function"?o(p,y):o;if(w===null){b=null;continue}const M=c0(w);b!==M&&(g=v(p,y,p,M),m=v(p+1,y,p,M));const S=v(p,y+1,p,M),z=v(p+1,y+1,p,M);this.idx.push(g,S,z,g,z,m),b=M,g=S,m=z}}i&&t&&(this.face(e[0].slice().reverse(),typeof o=="function"?o(0,-1):o),this.face(e.at(-1),typeof o=="function"?o(e.length-2,-1):o))}fair(e,o,i=.64,t=24,s=2,r=!0){const n=e.map(([d,u,v,p,g,m=0])=>[d,u,v,p,m]),h=d=>Math.sign(d)*Math.pow(Math.abs(d)<1e-8?0:Math.abs(d),i),l=(d,u)=>(n[d+1][u]-n[d][u])/(n[d+1][0]-n[d][0]),c=(d,u)=>{if(d===0)return l(0,u);if(d===n.length-1)return l(d-1,u);const v=l(d-1,u),p=l(d,u);return v*p>0?2*v*p/(v+p):0},f=[];for(let d=0;d<n.length-1;d++){const u=n[d],v=n[d+1];for(let p=0;p<s+(d===n.length-2?1:0);p++){const g=p/s,m=g*g*(3-2*g),b=g*(1-g)*(v[0]-u[0]),[y,w,M,S,z]=u.map((A,F)=>A+(v[F]-A)*m+b*((1-g)*c(d,F)-g*c(d+1,F)));f.push(Array.from({length:t},(A,F)=>{const L=de*F/t;return x(z+w*h(Math.cos(L)),(M+S+(S-M)*h(Math.sin(L)))*.5,y)}))}}this.surface(f,typeof o=="function"?(d,u)=>o(Math.floor(d/s),u<0?-1:Math.round((u+.5)*8/t)%8):o,r)}barrel(e,o,i,t,s=32,r=!1){this.surface(i.map(([n,h,l=h])=>Array.from({length:s},(c,f)=>{const d=de*f/s;return x(e+h*Math.cos(d),o+l*Math.sin(d),n)})),t,r,!0,.9)}hose(e,o,i,t=6,s=e.length*2){const r=new $0(e.map(l=>x(...l))),n=r.computeFrenetFrames(s,!1),h=r.getSpacedPoints(s).map((l,c)=>Array.from({length:t},(f,d)=>{const u=de*d/t;return l.clone().addScaledVector(n.normals[c],o*Math.cos(u)).addScaledVector(n.binormals[c],o*Math.sin(u))}));this.surface(h,i,!1)}lathe(e,o,i,t,s=16,r=!0){this.skin(i.map(([n,h,l=h])=>Array.from({length:s},(c,f)=>{const d=(f+.5)*de/s;return x(e+h*Math.cos(d),o+l*Math.sin(d),n)})),t,r)}tube(e,o,i,t,s,r,n=12,h){h?this.at(e,o,i,h,()=>this.lathe(0,0,[[-s/2,t],[s/2,t]],r,n)):this.lathe(e,o,[[i-s/2,t],[i+s/2,t]],r,n)}beam(e,o,i,t,s=i,r=4){const n=x(...e),h=x(...o),l=n.clone().lerp(h,.5),c=n.distanceTo(h),f=new H().setFromUnitVectors(Do,h.sub(n).normalize());this.at(...l.toArray(),f,()=>{r===4?this.box(0,0,0,i,s,c,t):this.tube(0,0,0,i/2,c,t,r)})}plate(e,o,i,t,s=0){let r=0,n=0,h=0;for(let c=0;c<e.length;c++){const[f,d]=e[c],[u,v]=e[(c+1)%e.length];r+=f,n+=d,h+=f*v-d*u}r/=e.length,n/=e.length,h>0&&(e=e.slice().reverse());const l=(c,f=0)=>e.map(([d,u])=>x(d+(r-d)*f,c,u+(n-u)*f));s?this.skin([l(o,s),l(o+(i-o)*.28),l(i-(i-o)*.28),l(i,s)],t):this.skin([l(o),l(i)],t)}coat(e,o=1){const i=this.p.length/3;e(),this.coatings??=[],this.coatings.push([i,this.p.length/3,o])}mesh(e,o,i=!0){if(!this.idx.length)return;const t=new bo;if(t.setAttribute("position",new At(this.p,3)),o.userData.unlit||t.setAttribute("normal",new At(this.n,3)),t.setAttribute("color",new At(this.c,3)),this.coatings){const r=new Uint8Array(this.p.length/3);for(const[n,h,l]of this.coatings)r.fill(Math.round(l*255),n,h);t.setAttribute("coating",new a0(r,1,!0))}if(o.userData.unlit||t.setAttribute("uv",new At(this.uv,2)),this.blocks.length&&o.isShaderMaterial){const r=new Float32Array(4*this.p.length/3),n=(h,l)=>.5*x().fromArray(this.p,3*h).distanceTo(x().fromArray(this.p,3*l));for(const h of this.blocks)for(let l=h;l<h+24;l+=4){const c=n(l,l+1),f=n(l,l+3),d=Math.max(1e-4,Math.min(c*.36,f*.36,.0035*this.tile)),u=c/d,v=f/d;r.set([-u,-v,u,v,u,-v,u,v,u,v,u,v,-u,v,u,v],l*4)}t.setAttribute("seams",new a0(r,4))}t.setIndex(this.idx);const s=new zt(t,o);return s.castShadow=i,t.computeBoundingSphere(),e.add(s),s}}function Pi(...a){return(e,o,i,t,s)=>{const r=n=>n===a.length?s():a[n].at(e,o,i,t,()=>r(n+1));r(0)}}const Be={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function Po(a){const e=x(-.287,1.578,-3.193),o={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new _},readingClip:{value:new _},readingDepth:{value:null}};function i(s,r,n){const l=new d0(1280,1280,f0);l.compareFunction=a?p0:u0,l.minFilter=l.magFilter=lt;const c=new m0(1280,1280,{depthTexture:l,format:g0}),f=new Y0(105,1,.09,2.32);f.position.copy(e),f.lookAt(0,.893,-3.934),f.updateMatrixWorld();const d=new Ft({colorWrite:!1,side:st}),u=new yt;for(const p of[...r,n])u.add(new zt(p.geometry,d));const v=s.getRenderTarget();s.setRenderTarget(c),s.clear(),s.render(u,f),s.setRenderTarget(v),o.readingClip.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),o.readingDepth.value=l,d.dispose()}function t(s,r){o.reading.value=r,s.updateMatrix(),o.seatFromWorld.value.copy(s.matrix).invert()}return{prepare:i,follow:t,uniforms:o}}const Co=`
  uniform mat4 readingClip,seatFromWorld;
  uniform vec3 bulb;
  uniform float reading;
  uniform sampler2DShadow readingDepth;
`,Io=`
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
`;function jo(){const a=document.createElement("canvas"),e=1024,o=Me(29471);a.width=a.height=e;const i=a.getContext("2d"),t=(c,f,d,u,v,p,g=130,m=0)=>{if(i.fillStyle="rgb("+v+","+p+","+g+")",!m)return i.fillRect(c,f,d,u);i.beginPath(),i.roundRect(c,f,d,u,m),i.fill()},s=(c,f)=>{t(c-3,f-3,6,6,54,68,145,3),t(c-2,f-2,4,4,112,199,94,2),t(c-1,f-1,2,2,88,71,188,1)},r=(c,f,d,u)=>{t(c-1,f-2,d+2,u+4,87,107,112,5),t(c,f,d,u,111,201,140,4),t(c+2,f+2,d-4,u-4,132,241,91,3)};t(0,0,e,e,36,21,179);for(let c=0;c<2;c++)for(let f=0;f<4;f++){const d=f*256,u=c*512;t(d+1,u+2,254,508,60,136,119,3),t(d+3,u+5,250,502,91,203,102,6);const v=Math.floor(o(101,173));for(let p=0;p<2;p++)t(d+12+p*111,u+20,107,468,92,Math.floor(o(170,211)),v,6);r(d+117,u+19,9,473),r(d+14,u+16,9,479),r(d+217,u+16,9,474);for(const p of[48,98,391,462])r(d+12,u+p,214,10);t(d+229,u+8,19,490,82,174,152,4);for(let p=14;p<502;p+=36)for(let g of[8,239])s(d+g,u+p);for(let p=22;p<220;p+=28)for(let g of[10,502])s(d+p,u+g);(f+c)%3!==2&&(t(d+46,u+65,57,21,63,21,185,2),t(d+49,u+67,51,15,67,59,127),t(d+52,u+70,44,3,65,146));for(let p=0;p<4;p++){const g=d+(p%2?205:38),m=u+(p>1?373:134);t(g-5,m-5,10,10,65,27,115,5),s(g,m)}if(f===2||c===0)for(let p=0;p<13;p++)t(d+41+5*p,u+411,3,o(7,23),89,65,154)}const n=i.getImageData(0,0,e,e).data,h=new Uint8ClampedArray(n.length);for(let c=0;c<e;c++)for(let f=0;f<e;f++){const d=4*(f+e*c),u=n[4*((f+1023)%e+e*c)]-n[4*((f+1)%e+e*c)],v=n[4*(f+e*((c+1023)%e))]-n[4*(f+e*((c+1)%e))];h[d]=128+u*1.93,h[d+1]=128+v*1.93,h[d+2]=n[d+1],h[d+3]=n[d+2]+.63*(Math.abs(u)+Math.abs(v))}const l=new v0(new Uint8Array(h.buffer),e,e);return l.generateMipmaps=!0,l.wrapS=l.wrapT=Wt,l.minFilter=G0,l.magFilter=lt,l.anisotropy=4,l.needsUpdate=!0,l}function Ci(a,e,o,i,t,s,r=16){const n=r*5,h=Array.from({length:2*s+1},(c,f)=>{const d=o+(i-o)*f/(2*s);return Array.from({length:n},(u,v)=>{const p=v*de/n,g=e+.009*(f%2)-.005*(v%5===0);return x(Math.cos(p)*g,Math.sin(p)*g,d)})}),l=Array.from({length:s*r},(c,f)=>Ht(t,.952+.065*Math.cos(152*f)));a.surface(h,(c,f)=>l[Math.floor(c/2)*r+Math.floor(f/5)],!1,!0,.64,(c,f)=>[f/20,c/4])}function Ii(a,e,o,i,t,s,r=!1,n=1){const h=new ct(n,r?1:0,e*.819),l=40,c=(d,u)=>{const v=[],p=[];for(let g=0;g<l;g++){const m=Math.cos(de*g/l)*d,b=Math.sin(de*g/l)*d;p.push(x(e+t*m,o+t*b,i-s*u)),v.push([m,b])}return{points:p,uv:v}};let f=c(1,0);for(const[d,u]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const v=c(d,u);for(let p=0;p<l;p++){const g=(p+1)%l;a.face([f.points[p],f.points[g],v.points[g],v.points[p]],h,[f.uv[p],f.uv[g],v.uv[g],v.uv[p]])}f=v}a.face(f.points,h,f.uv)}function qo(a,e){return new Ot({uniforms:{noise:{value:a},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const We=x(.236,.204,-1).normalize(),Mt=x(.27,-.7,-.66).normalize(),l0=We.dot(Mt)+.014;function eo(a,e){const o=new v0(a,e,e);return o.wrapS=o.wrapT=Wt,o.generateMipmaps=!0,o.minFilter=xo,o.magFilter=lt,o.needsUpdate=!0,o}function ji(){const a=Me(1649),e=512,o=new Uint8Array(e*e*4);for(let i=0;i<4;i++){let t=1,s=0;const r=new Float32Array(e*e);for(let n=i===3?64:8;n<=e;n*=2){const h=Float32Array.from({length:n*n},()=>a());for(let l=0,c=0;l<e;l++){const f=l*n/e,d=Math.floor(f),u=(d+1)%n*n,v=f-d,p=v*v*(3-2*v);for(let g=0;g<e;g++,c++){const m=g*n/e,b=Math.floor(m),y=(b+1)%n,w=m-b,M=w*w*(3-2*w);r[c]+=t*((1-p)*(h[b+d*n]*(1-M)+h[y+d*n]*M)+p*(h[b+u]*(1-M)+h[y+u]*M))}}s+=t,t*=i===3?.91:.62}for(let n=0;n<r.length;n++)o[4*n+i]=Math.min(255,Math.max(0,128+400*(r[n]/s-.5)))}return eo(o,e)}function Wo(){const e=document.createElement("canvas");e.width=e.height=1536;const o=e.getContext("2d",{willReadFrequently:!0}),i=Me(901);function t(l,c,f,d,u){o.fillStyle="rgb("+u+","+u+","+u+")",o.fillRect(l,c,f,d)}t(0,0,1536,1536,52);function s(l,c,f,d){if(f>335||d>390||f*d>36e3||f*d>13e3&&i()<.33){if(f>d*i(.7,1.3)){let v=Math.floor(f*i(.33,.67));s(l,c,v,d),s(l+v,c,f-v,d)}else{let v=Math.floor(d*i(.32,.66));s(l,c,f,v),s(l,c+v,f,d-v)}return}const u=i(171,234);if(t(l+2,c+2,f-3,d-3,247),t(l+3,c+3,f-4,d-4,u),i()<.55){const v=i()>.5?5:f-7;for(let p=7;p<d-4;p+=i(16,37))t(l+v,c+p,2,3,78),t(l+v,c+p+2,2,1,255)}if(i()<.27&&d>64&&f>47){let v=l+i(7,f-41),p=c+i(8,d-49);if(t(v,p,32,41,106),t(v+2,p+2,28,37,u),i()<.56)for(let g=4;g<36;g+=4)t(v+4,p+g,24,2,41);else t(v+4,p+5,14,3,75),t(v+4,p+10,6,2,84)}if(i()<.44){let v=l+i(4,f-20),p=c+i(4,d-23);t(v,p,13,4,60);for(let g=0;g<5;g++)t(v,p+7+g*2,i(6,18),.8,90)}for(let v=0;v<6;v++)t(l+i(4,f-5),c+i(5,d-5),i(.5,4),i(4,22),u*i(.8,1.1))}s(0,0,1536,1536);for(let l=0;l<6200;l++){const c=i(0,1536),f=i(0,1536),d=i(1,36);o.strokeStyle=i()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",o.lineWidth=i(.45,1.4),o.beginPath(),o.moveTo(c,f),o.lineTo(c+i(-.32,.32)*d,f+d),o.stroke()}const r=o.getImageData(0,0,1536,1536).data,n=new Uint8Array(r.length);for(let l=0,c=0;l<1536;l++)for(let f=0;f<1536;f++,c+=4){const d=r[c],u=i(-1,1),v=r[f>0?c-4:c+4*1536-4]-r[f<1535?c+4:c-4*1536+4],p=r[l>0?c-4*1536:c+r.length-4*1536]-r[l<1535?c+4*1536:c-r.length+4*1536];n[c]=128+v*.337+u*4.5,n[c+1]=128+p*.337+u*4.5,n[c+2]=Math.min(255,Math.max(0,d+u*19)),n[c+3]=Math.min(255,(Math.abs(v)+Math.abs(p))*i(.08,1.15)+(i()<.007?173:0))}const h=eo(n,1536);return h.anisotropy=4,h}function qe(a,e,o,i){const t=new d0(a,a,f0);t.compareFunction=i?p0:u0,t.minFilter=t.magFilter=lt;const s=new m0(a,a,{depthTexture:t,format:g0}),r=new yo(-e,e,e,-e,.1,o),n=new _,h=new Ft({colorWrite:!1,side:wo});function l(c,f,d,u=We){r.position.copy(d).addScaledVector(u,o*.5),r.lookAt(d),r.updateMatrixWorld();const v=[];f.traverseVisible(p=>{!p.isMesh&&!p.isPoints&&!p.isSprite||(v.push([p,p.material]),p.castShadow?p.material=h:p.visible=!1)}),c.setRenderTarget(s),c.clear(),c.render(f,r),n.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),c.setRenderTarget(null);for(const[p,g]of v)p.visible=!0,p.material=g}return{map:t,matrix:n,draw:l}}const to=`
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
`,Ho=`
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
  ${Co}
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
      ${Io}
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
`;function qi(a,e=4096,o=!1,i,t){const s=qe(2048,87,390,o),r=qe(1792,12.8,365,o),n=qe(e,2330,10500,o),h=qe(1024,11.5,44,o),l=qe(1024,1.45,28,o),c={value:l.map},f={value:l.matrix},d=x(),u=new H,v=qe(512,11.5,44,o),p=x(-283,229,-401),g=x(),m=new H,b=new H,y=(k,T,re)=>{T.updateMatrix(),D.shipAxes.value.setFromMatrix4(T.matrix);const te=T.position,Se=(N,me,ht,Nt)=>{const dt=T.quaternion;if(!N.offset||N.interior!==re||ht.angleTo(dt)>Nt||N.light.dot(me)<.99997)N.interior=re,N===l&&d.set(0,1.165,-3.48).applyQuaternion(dt).add(te),N.draw(k,T,N===l?d:te,me),N.offset??=new _,N.offset.copy(N.matrix).multiply(new _().makeTranslation(te.x,te.y,te.z)),ht.copy(dt),N.light=me.clone();else{N.matrix.copy(N.offset);const Xe=N.matrix.elements;for(let Ie=0;Ie<3;Ie++)Xe[12+Ie]-=Xe[Ie]*te.x+Xe[Ie+4]*te.y+Xe[Ie+8]*te.z}};Se(h,We,m,.0014),re&&Se(l,We,u,85e-5),c.value=re?l.map:h.map,f.value=re?l.matrix:h.matrix,g.subVectors(p,te),g.lengthSq()<126e4&&Se(v,g.normalize(),b,.0031)};for(const k of[i,t])k.wrapS=k.wrapT=Wt,k.anisotropy=4;const w=Wo(),M={value:null},S={value:x()},z={value:x()},A={value:Mt.clone()},F={value:1},L=Po(o),D={...L.uniforms,flashLight:{value:new n0(0,0,0,0)},ionLight:{value:new n0(0,0,0,0)},occlusion:{value:1},origin:{value:x()},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new X0},airborne:{value:0},patina:{value:i},alloy:{value:t},workbench:{value:r.map},benchProj:{value:r.matrix},platform:{value:s.map},platformProj:{value:s.matrix},passage:z,yardSunlight:F,power:S,probe:M,sun:{value:We},planet:A,dockLamp:{value:p},lampMap:{value:v.map},lampProj:{value:v.matrix},noise:{value:a},plate:{value:w},distant:{value:n.map},yardProj:{value:n.matrix},localMap:{value:h.map},heroProj:{value:h.matrix}};function V(k,T,re,te=!1,Se=null){const N={};te&&(N.HERO=1),Se&&(N.EMBLEM=1);const me=new Ot({uniforms:{...D,visibility:{value:1},rough:{value:k},metal:{value:T},pattern:{value:re},insignia:{value:Se}},vertexShader:Oo,fragmentShader:Ho,vertexColors:!0,defines:N,polygonOffset:!!Se,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return me.defaultAttributeValues.aperture=[.5,1,.5,.37],me.defaultAttributeValues.cover=[0],me.defaultAttributeValues.coating=[0],me.defaultAttributeValues.electric=[0,0,0],me.defaultAttributeValues.seams=[0,0,0,0],me}const ee=V(.234,.56,.118),ne=V(.372,.343,.177);ee.defines.CELLS=ne.defines.FOIL=1;const G=V(.241,.932,0);G.defines.SHIELDS=1,G.uniforms.pressed={value:jo()},G.uniforms.labEnvironment={value:null},G.uniforms.reflected={value:0};const Ce=V(.51,.45,.11,!0),P=V(.68,.16,.07,!0),C=V(.792,.015,0,!0);C.defines.FABRIC=1;function U(k){return k.defines.CABIN=1,k.uniforms.localMap=c,k.uniforms.heroProj=f,k}for(const k of[C,Ce,P])U(k);const B=U(V(.44,.1,0,!0));B.defines.HELMET=1;const ae=U(V(.49,.21,0,!0));ae.defines.SWITCHGEAR=1;function Ge(k,T){const te=new d0(2688,896,f0);te.compareFunction=o?p0:u0,te.minFilter=te.magFilter=lt;const Se=new m0(896*3,896,{depthTexture:te,format:g0}),N=[x(-.744,1.371,-3.711),x(.458,1.17,-3.382),x(.668,1.007,-2.881)],me=[x(-.67,.905,-3.32),x(.664,.905,-3.323),x(.67,.905,-3.029)],ht=new Ft({colorWrite:!1,side:st}),Nt=new zt(T.geometry,ht),dt=k.getRenderTarget(),Xe=k.autoClear;k.autoClear=!1,k.setRenderTarget(Se),k.clear();const Ie=N.map((go,_t)=>{const Oe=new Y0([73,91,106][_t],1,.046,.98);return Oe.position.copy(go),Oe.up.set(0,0,-1),Oe.lookAt(me[_t]),Oe.updateMatrixWorld(),Se.viewport.set(896*_t,0,896,896),k.setRenderTarget(Se),k.render(Nt,Oe),new _().multiplyMatrices(Oe.projectionMatrix,Oe.matrixWorldInverse)});ht.dispose(),k.autoClear=Xe,k.setRenderTarget(dt),Object.assign(ae.uniforms,{rackDepth:{value:te},emitters:{value:N},shade:{value:Ie}})}const Ae=V(.126,0,0,!0);Ae.uniforms.pitting={value:null},Ae.defines.ACRYLIC=1,Ae.transparent=!0,Ae.depthWrite=!1,Ae.premultipliedAlpha=!0;const E=V(.16,.45,0,!0);E.uniforms.cabinFrame={value:new _},E.uniforms.surround={value:null},E.uniforms.scuffs={value:null},E.defines.VISOR=1;const R=V(.344,.694,.61,!0);R.defines.BELL=1;const he=new Ft({vertexColors:!0,side:st});return he.userData.unlit=!0,{setMeter(k){D.skyBeam.value=k},setAir(k){D.airborne.value=1-Q.smoothstep(k.altitude,17400,24500),k.range>=26e3?D.origin.value.copy(k.position):D.origin.value.setScalar(0),A.value.copy(k.up).negate(),F.value=Q.smoothstep(l0-We.dot(Mt),-.006,.006);const T=We.dot(k.up)+Math.sqrt(1-1/(1+k.altitude/500658)**2);z.value.set(k.range>=26e3?1:0,Q.smoothstep(T,-.023,.009),k.heat)},setProbe:(k,T)=>{D.skyDiffuse.value=T,M.value=k},yard:n,lab:s,bench:r,probe:M,noise:D.noise,shared:D,project:y,cells:ee,shields:G,foil:ne,deck:P,inserts:ae,railLight:Ge,reading:L,trim:Ce,helmet:B,suit:C,bell:R,power:S,arc:qo(a,S),lights:he,hull:V(.46,.42,1),rail:V(.43,.58,.64),enamel:V(.4,.32,1,!0),iron:V(.36,.68,.76,!0),rubber:V(.62,.18,.29,!0),glass:Ae,visor:E,label:(k,T)=>V(.56,.2,0,T,k)}}function Wi(a,e,o){const i=document.createElement("canvas");i.width=a,i.height=e;const t=i.getContext("2d");o(t,a,e);const s=new Mo(i);return s.anisotropy=4,s.colorSpace=So,s}function Oi(a,e,o,i,t,s,r,n=!1){const h=new Ut,l=x(...o),c=x(...i).multiplyScalar(.5),f=x(...t).multiplyScalar(.5),d=(u,v)=>l.clone().addScaledVector(c,u).addScaledVector(f,v);h.face([d(-1,-1),d(1,-1),d(1,1),d(-1,1)],r,[[0,0],[1,0],[1,1],[0,1]]),h.mesh(a,e.label(s,n),!1)}const Ct=98304,Pe=Ct*16/Math.PI,Uo=Pe*(1/Math.sqrt(1-l0*l0)-1),vt=Mt.clone().multiplyScalar(Pe+Uo),at=Mt.clone().negate(),It=We.clone().projectOnPlane(at).normalize().applyAxisAngle(at,.117),oo=x().crossVectors(It,at),ze=4096,St=3072,be={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},Ze={west:-45800,north:471500,step:10,blend:320},{clamp:Bo}=Q,De=(a,e,o)=>Q.smoothstep(o,a,e),Fe=Math.sin,$e=Math.cos,M0=Math.PI/Ct;function Hi(a){const e=new Int16Array(a),o=ze*St,i=be.width*be.height;if(e.length!==o+2*i)throw Error("Incomplete planet relief");for(let t=o;t<e.length;t+=i)for(let s=t+ze;s<t+i;s++)e[s]+=e[s-ze];for(let t=0;t<St+2*be.height;t++){let s=0;for(let r=t*ze;r<(t+1)*ze;r++)e[r]=s+=e[r]}return e}function b0(){return{up:x(),right:x(),ahead:x(),x:0,y:0,height:0}}function x0(a,e){const{up:o,right:i,ahead:t}=e;o.subVectors(a,vt);const s=o.length();e.height=s-Pe,o.multiplyScalar(1/s);const r=Math.atan2(o.dot(It),o.dot(at));return e.x=Pe*Math.asin(Bo(o.dot(oo),-1,1)),e.y=Pe*r,t.copy(It).multiplyScalar($e(r)).addScaledVector(at,-Fe(r)),i.crossVectors(t,o),e}function io(a,e,o,i=x()){const t=a/Pe,s=e/Pe;return i.copy(at).multiplyScalar($e(s)*$e(t)).addScaledVector(It,Fe(s)*$e(t)).addScaledVector(oo,Fe(t)).multiplyScalar(o+Pe).add(vt)}const No=-2e3,_o=2e4,Ko=0,Qo=0,S0=-.0275,$o=.387;function k0(a){return 1-Math.abs(a-2*Math.floor(a*.5)-1)}function Rt(a,e,o){const i=Math.min(ze-2,Math.floor(e)),t=Math.floor(o),s=e-i,r=o-t,n=i+t*ze,h=a[n]+(a[n+1]-a[n])*s,l=a[n+ze]+(a[n+ze+1]-a[n+ze])*s;return h+(l-h)*r}function z0(a,e,o){const i=(e-be.origin[0])*be.scale[0],t=(o-be.origin[1])*be.scale[1],s=Math.min(i,t,be.width-1-i,be.height-1-t);if(s<=0)return Rt(a,e,o);const r=Rt(a,i,t+St);return s>=116?r:Q.lerp(Rt(a,e,o),r,De(0,116,s))}const Ne=684e3;function so(a,e,o){const i=(e-Ze.west)/Ze.step,t=(Ze.north-o)/Ze.step,s=Math.min(i,t,be.width-1-i,be.height-1-t),r=s>0?Rt(a,i,t+St+be.height):0;if(s>=Ze.blend)return r;const n=1-De(16200,21100,Math.hypot(e,o-Ne));let h=n>0?z0(a,970.3+e/22.02,2213-(o-Ne)/30.86)-7:0;if(n>0){const w=Math.hypot(e,o-Ne),M=-.642*e+.767*(o-Ne),S=.767*e+.642*(o-Ne),z=.54-.019*M+.123*Fe(S*.394)+.079*$e(S*.81),A=Q.lerp(z,-7,De(15,53,M));h=Q.lerp(A,h,De(32,128,w)*Math.max(De(-160,20,-M),De(210,490,w)))}e+=No,o+=_o;const l=e*M0,c=o*M0,f=S0+(l-S0)*$o,d=k0(.5+e/Ct+Ko+.153*Fe(.8125*c+1.68*f)+.113*Fe(f*1.32-c*.5)),u=k0(.5+o/Ct+Qo+.148*Fe(.25*c-.89*f)-.053*Fe(1.75*c+2.28*f)),v=d*(ze-1),p=u*(St-1),g=.58*Fe(l*.82+c*.6875)+.36*$e(l*1.12-c*.3125)+.24*$e(2.19*l+.5*c),b=110+3180*(1-De(94e3,184e3,Math.hypot(e,o)))+Math.max(0,g)*1270+De(625e3,742e3,Math.abs(e))*3500,y=(z0(a,v,p)-b)*1.28*(1-n)+h*n;return s>0?Q.lerp(y,r,De(0,Ze.blend,s)):y}const Ui={cargo:Be.s36,inlet:Be.e01,dawn:Be.s01,lab:Be.s20,summit:Be.e04,clouds:Be.e17},Bi=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],Ni=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],_i=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],Ki=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],Qi=Object.values(Be);function Yo(a,e){const[o,i,t,s,r,n,h,l=0,c,f,d=1,u=1,v=0,p=0]=e;a.reset(),io(o,i,t,a.position);const{up:g,right:m,ahead:b}=x0(a.position,b0());c!=null&&(a.light=x().copy(b).multiplyScalar(Math.cos(c)*Math.cos(f)).addScaledVector(m,Math.sin(c)*Math.cos(f)).addScaledVector(g,Math.sin(f))),a.climate=[d,u,v,p];const y=b.multiplyScalar(Math.cos(s)).addScaledVector(m,Math.sin(s)),w=y.clone().cross(g).normalize();y.applyAxisAngle(w,r),g.applyAxisAngle(y,-n),a.orientation.setFromRotationMatrix(new _().lookAt(x(),y,g)),a.departed=!0,a.world.survey(a),a.minClearance=1,a.lens=h,a.ev=l}function Go(){const o=new Float32Array(262144),i=Me(7414);for(let r=0;r<4600;r++){const n=i(0,512),h=i(0,512),l=i(0,de),c=Math.cos(l),f=Math.sin(l),d=r<65?i(48,124):r<560?i(13,52):i(3,18),u=d*i(.078,.32)+.63,v=i(-.85,.85),p=i(.24,.87)*(i()<.46?-1:1)*u,g=Math.ceil(Math.abs(c)*d+Math.abs(f)*u*1.6),m=Math.ceil(Math.abs(f)*d+Math.abs(c)*u*1.6);for(let b=Math.floor(h)-m;b<=h+m;b++)for(let y=Math.floor(n)-g;y<=n+g;y++){const w=((y-n)*c+(b-h)*f)/d;if(Math.abs(w)>1)continue;const M=Math.abs(((b-h)*c-(y-n)*f)/u+w*w*v);if(M>1)continue;const S=1-w*w;o[(b&511)*512+(y&511)]+=p*S*S*(1-M)*(1-M)}}const t=new Uint8ClampedArray(4*262144);for(let r=0;r<262144;r++){const n=f=>o[(r+f+262144)%262144],h=.5*(n(1)-n(-1)),l=.5*(n(512)-n(-512)),c=1/Math.sqrt(1+h*h+l*l);t[4*r]=128-h*127*c,t[4*r+1]=128-l*127*c,t[4*r+2]=255*c,t[4*r+3]=218+28*(o[r]-.25*(n(2)+n(-2)+n(512*2)+n(-512*2)))}const s=new v0(new Uint8Array(t.buffer),512,512);return s.wrapS=s.wrapT=Wt,s.generateMipmaps=!0,s.magFilter=lt,s.minFilter=G0,s.anisotropy=4,s.needsUpdate=!0,s}const Xo=`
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
}`,Zo=`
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
}`;function Qt(a,e=!1,o=!1){a.blanket??={value:Go()};const i=e?{CRUISER:1}:o?{LOCAL_SHADOW:1}:{};a.probe&&(i.FLEET=1);const t=new Ot({vertexShader:Xo,fragmentShader:Zo,vertexColors:!0,defines:i,uniforms:a});return t.defaultAttributeValues.coating=[0],t.defaultAttributeValues.access=[1],t}function Jo(a,e,o,i,t){const l=qe(1152,66,36,e),c=new yt,f=[],d=x(0,0,1),u=x(),v=new H().setFromUnitVectors(i,d),p=new _().makeRotationFromQuaternion(v),g=new _,m=new H,b=x(),y=x(1,1,1),w=new _;Object.assign(t,{localDepth:{value:l.map},localView:{value:l.matrix},lightAxes:{value:new X0},localPitch:{value:1/1152}});function M(L){const D=new r0(L.geometry,L.material,36);D.count=0,D.castShadow=!0,D.frustumCulled=!1,D.instanceMatrix.setUsage(wt);const V=new Z0(new Float32Array(L.instanceMatrix.count*2),2);V.setUsage(wt),L.geometry.setAttribute("slot",V),c.add(D),f.push({mesh:D,slot:V,source:L})}let S=0;function z(){S=0;for(const{mesh:L}of f)L.count=0}function A(L,D){const{mesh:V,slot:ee}=f[L.side];if(S>=36){ee.setXY(D,1e4,1e4);return}const ne=(S%6+.5-6/2)*22,G=(Math.floor(S/6)+.5-6/2)*22;S++,ee.setXY(D,ne,G),V.setMatrixAt(V.count++,w.compose(b.set(ne,G,0),m.multiplyQuaternions(v,L.q),y))}function F(){if(S){for(const{mesh:L,slot:D,source:V}of f)L.instanceMatrix.needsUpdate=!0,V.count&&(D.clearUpdateRanges(),D.addUpdateRange(0,V.count*2),D.needsUpdate=!0);g.extractRotation(o.matrixWorld).transpose().premultiply(p),t.lightAxes.value.setFromMatrix4(g),l.draw(a,c,u,d)}}return{add:M,begin:z,assign:A,draw:F}}function ei(a){const e=[];a.updateMatrixWorld(!0),a.traverse(c=>{if(!c.isMesh||!c.castShadow)return;const f=c.geometry,d=f.boundsTree??=new To(f,{indirect:!0,maxLeafSize:12}),u=c.matrixWorld.clone();e.push({bvh:d,matrix:u,inv:u.clone().invert(),scale:u.getMaxScaleOnAxis(),bounds:f.boundingSphere.clone().applyMatrix4(u)})});const o=x(),i=x(),t=new Pt,s=new Pt,r=new J0,n=c=>{const{position:f,velocity:d}=c;for(const u of e){if(u.bounds.distanceToPoint(f)>10.42)continue;const p=r.center.copy(f).applyMatrix4(u.inv);r.radius=10.42/u.scale,u.bvh.intersectsSphere(r)&&(u.bvh.shapecast({intersectsBounds:g=>r.intersectsBox(g),intersectsTriangle:g=>{g.closestPointToPoint(p,o),i.subVectors(p,o);const m=i.length();if(m>=r.radius||m<1e-7)return!1;i.divideScalar(m),p.addScaledVector(i,r.radius-m),i.transformDirection(u.matrix);const b=d.dot(i);return b<0&&(c.jolt=Math.min(1,c.jolt-b/90),d.addScaledVector(i,-1.045*b)),!1}}),f.copy(p).applyMatrix4(u.matrix))}};function h(c,f,d,u=0){t.origin.copy(c),t.direction.copy(f);for(const v of e){if(v.bounds.distanceToPoint(c)>d)continue;s.copy(t).applyMatrix4(v.inv);const p=v.bvh.raycastFirst(s,st,u/v.scale,d/v.scale);p&&(d=p.distance*v.scale)}return d}function l(c,f){t.direction.subVectors(f,c);const d=t.direction.length();if(d<.001)return;const u=h(c,t.direction.divideScalar(d),d);t.at(u<d?Math.max(7,u-1.6):d,f)}return{contact:n,clip:l,obstruction:h}}const xe={metal:.2,foil:.4,satin:1},J=12172731,O=5331045,Y=8947581,j=2632750,Z=12945478,ao=14210244,ue=[-1,1],ye=(a,e)=>a.coat(e,xe.metal),pe=(a,e)=>a.coat(e,xe.satin),nt=(a,e)=>a.coat(e,xe.foil);function ti(a,e,o,i,t,s,r){const n=r?24:8,h=(c,f,d,u,v)=>a.barrel(e,o,[[i+t*c,d*t],[i+t*f,u*t]],v,n);if(ye(a,()=>h(-1.81,-1.51,1.285,1.243,s?Z:J)),!r)return;nt(a,()=>h(-1.494,-1.028,1.238,1.234,s?13015385:9672344)),pe(a,()=>{h(-1.04,-.85,1.244,1.208,j),h(-.846,-.42,1.187,1.159,(c,f)=>f%4===1?O:Y),h(-.4,-.263,1.181,1.156,j)});const l=t>10;ye(a,()=>{for(let c=0;c<(l?24:12);c++){let f=de*c/(l?24:12),d=c%3===0?Z:J;a.at(e,o,i,[0,0,f],()=>{a.box(0,1.235*t,-1.36*t,.084*t,.088*t,.86*t,d,[.056,0,0]),c%3===0&&a.box(0,1.211*t,-.688*t,.154*t,.11*t,.32*t,j),l&&a.beam([0,1.23*t,-.92*t],[0,1.1*t,-.22*t],1.34,c%2?j:O)})}})}function Ee(a,e,o,i,t,s,r,n){a.at(e,o,i,r,()=>{a.barrel(0,0,[[-.5*s,.67*t],[-.455*s,.91*t],[-.405*s,t],[.401*s,t],[.46*s,.91*t],[.5*s,.66*t]],O,14,!0),ye(a,()=>a.barrel(0,0,[[-.41*s,1.01*t],[-.38*s,1.04*t],[.121*s,1.04*t],[.146*s,t]],n?12095602:J,16)),nt(a,()=>a.barrel(0,0,[[.153*s,1.021*t],[.392*s,1.028*t]],n?Z:J,14));for(let h=-2;h<=2;h++)a.tube(0,0,h*.196*s,t*1.082,s*.022,h%2?j:Y,12);for(const h of ue)a.tube(h*.72*t,.79*t,0,.084*t,s*1.12,h>0?Z:O,6),a.box(h*t,0,0,t*.212,.7*t,s*.97,j);a.tube(0,0,.506*s,.438*t,.058*s,j,12)})}function oi(a,e,o){const i=Me(2009+e);for(let t of ue)if(e){for(let s=0;s<8;s++){let r=-1.03+s*.276;const n=t*(101+Math.cos(r)*200),h=-118+Math.sin(r)*271,l=69-37*r*r;a.at(n,l,h,[.28*r,-t*r*.769,-.59*t],()=>{if(a.box(0,-5,0,24,15,66,O),pe(a,()=>a.box(0,3,0,22,3,62,s%4===2?Z:Y)),!!o){if(s%3===0)Ee(a,0,5,0,7.72,51,[0,0,0],!0);else for(let c=0;c<6;c++){const f=c*9-22,d=i(2.7,7.23);a.box(0,4,f,17,d,6,j),ye(a,()=>a.box(0,4+.5*d,f,16,1.34,3.12,s%2===0?Z:Y))}for(let c of ue)a.tube(c*9,6,0,1.01,65,j,8)}})}if(!o)continue;for(let s=0;s<4;s++)Ee(a,t*(32+s*13),74-s*4,217,6.32,72,[.17,-t*.174,0],!0);Ee(a,t*122,11,284,21,81,[0,.07*t,0],!0)}else{for(let s=0;s<6;s++){const r=-509+s*96,n=40.7+s*4.6,h=t*(42.4+5.93*s);a.at(h,n,r,[-.047,t*.062,0],()=>{if(a.box(0,0,0,14,4.7,82,s%3?O:3490128),pe(a,()=>a.box(0,2.57,0,12,.86,79,j)),!!o){(s===1||s===4)&&Ee(a,0,3.65,16,4.25,42,[0,0,0],!1);for(let l of ue){ye(a,()=>a.tube(l*6.26,3.67,0,.66,87,l===t?J:Z,6));for(let c=0;c<7;c++)a.box(l*6.11,3.33,c*12-36,2.23,2.74,2.2,O)}for(let l=0;l<5;l++){if(l>=2&&(s===1||s===4))continue;const c=-31+l*15.1,f=i(.89,3.21),d=i()>.68?J:Y;i()>.38?pe(a,()=>a.box(0,2.45+f*.45,c,9.83,f,14,Ht(d,i(.62,1.12)))):nt(a,()=>a.box(0,3.15,c,8.72,1.12,12.6,J));for(let u=0;u<4;u++)a.box(.74*t,3.17+f,c+u*1.46-2,6.42,.53,.64,j)}}})}if(!o)continue;Ee(a,60*t,27,465,14,103,[.084,0,0],!1),Ee(a,147*t,40,371,10,60,[.127,-t*.13,0],!1);for(let s=0;s<4;s++)Ee(a,t*(29+13*s),-54,212,6.11,143,[0,0,0],!1);for(let s=0;s<7;s++){const r=115+s*38;a.at(165*t,23,r,[0,0,t*-.41],()=>{a.box(0,0,0,20,12,34,j);for(let n=-1;n<=1;n++)pe(a,()=>a.box(n*5.16,6,0,4.5,i(1.6,6),33.2,n===0?O:Y));for(let n=0;n<3;n++)a.box(9*t,4,n*9-8,4.3,2.2,7.4,J)})}}}function ii(a,e){for(const o of ue){const i=(e?4.17:1.86)*o,t=e?1.535:1.18;if(e){const r=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([n,h])=>Array.from({length:19},(l,c)=>{const f=(c/18-.5)*3.3+Math.PI/2,d=i+h*Math.cos(f),u=.228+h*Math.sin(f)*(n>1.1?1.08-.166*(n-1.1):1.066);return x(d,u,n)}));a.surface(r,(n,h)=>h>=7&&h<=10&&n>=3&&n<=5||n===8||n===2&&h>4&&h<13?null:n===3||n===7?10240285:n===4||n===6?h%6===1?O:ao:h===2||h===15?12163683:n<2?7089953:7550769,!1,!1),ye(a,()=>a.surface(r,(n,h)=>n===8||n===2&&h>4&&h<13?Y:null,!1,!1)),a.at(3.96*o,.75,0,[0,0,o*1.14],()=>{a.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([n,h])=>[n*o,h]),.053,.144,13350289,.03),a.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([n,h])=>[n*o,h]),.136,.157,9578267),a.tube(2.213*o,.136,4.74,.09,1.61,O,9,[0,o*.091,0])}),a.at(4.8*o,.26,0,[0,0,-o*.48],()=>{a.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([n,h])=>[n*o,h]),.052,.139,7746337,.042),a.beam([o*.071,.035,2.87],[o*2.58,.052,-.68],.149,Y,.26)})}else ye(a,()=>a.barrel(i,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],Y,20)),a.barrel(i,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const s of ue)a.hose([[i+.54*s,t-.206,.36],[i+.61*s,t-.238,1.21],[i+.49*s,t-.282,1.86],[i+.48*s,t-(e?.467:.237),e?2.68:3.36]],.056,j,6,7);if(a.at(i,t,e?.18:.49,[.025,0,0],()=>{a.box(0,-.083,0,.79,.212,1.89,j);for(let s=-4;s<=4;s++)a.box(0,.058,s*.194,.72,.069,.112,s%4?O:Y,[.31,0,0]);for(const s of ue)ye(a,()=>a.tube(.382*s,0,0,.035,2.15,e?Z:J,7))}),!e)Ee(a,o*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),a.at(0,.23,0,[0,0,-o*.061],()=>{pe(a,()=>a.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([s,r])=>[o*s,r]),-.141,.071,9013893,.081));for(let s=0;s<2;s++)a.box(o*(3.79+s*1.89),-.02,3.633+s*.18,1.78,.156,.123,j,[0,-o*.126,0]);for(let s=0;s<5;s++)a.box(o*3.83,.116,2.616+.14*s,.61,.056,.093,O,[0,-o*.126,0])});else{Ee(a,o*3.16,.712,.03,.274,3.51,[-.026,o*.028,0],!0);for(let s=0;s<4;s++)pe(a,()=>a.box(o*(1.79+.284*s),.297,.51,.193,.134,2.07,O,[0,-o*.035,0]))}}}function si(a,e,o,i){const t=n=>Math.sign(n)*Math.pow(Math.abs(n),.55),s=Me(3347+e),r=i?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const n of r){const h=o[n],l=o[n+1],c=(v,p)=>h[v]+p*(l[v]-h[v]),f=l[0]-h[0],d=i?n===2||n===6?2:n===3||n===4||n===7?1:Math.ceil(f/50):1,u=n===3||n===6;for(const v of ue){const p=(m,b,y)=>{const w=v>0?c(3,m)+1:-c(2,m)-14,M=c(1,m),S=c(4,m);return x(e*(S+(M+y)*t(Math.cos(b))),v*(13+w*.5+(w*.5+y)*t(Math.sin(b))),c(0,m))},g=(m,b)=>a.surface(e*v<0?m.map(y=>y.reverse()):m,b,!1,!1);for(let m=0;m<d;m++){const b=(m+(n===6?.179:.034))/d,y=(m+(n===5?.816:.967))/d,w=u?7.12:3.1+1.86*Math.sin(3*n+1.7*m+v),M=n===8?.75:n===3?1.04:n===6?1.43:1.09,S=Ht(n===3||n===7?9517097:m%3?10787458:7699576,s(.73,1.18)),z=i?[[b,-2],[b+.028,w],[y-.036,w],[y,-2]]:[[b,w],[y,w]],A=i?[-.46,-.38,-.069,.11,.42,.7,M,M+.065]:[-.38,.17,M];if(g(z.map(([P,C])=>A.map((U,B)=>p(P,U,C-(B===0||B===A.length-1?4.5:0)))),(P,C)=>i?P===0||P===2?O:C===0?j:C===1?Z:C===4?4803919:S:S),!i)continue;if((n===6||n===4||n===2)&&m===0){const C=[b+.064,y-.115];g(C.map(B=>[-.305,.21,.43,.74].map(ae=>p(B,ae,w+1.9))),j);const U=n===4?2:5;for(let B=0;B<U;B++){const ae=b+.08+B*(y-b-.2)/U,Ge=ae+.69*(y-b-.2)/U,Ae=w+2.81,E=[ae,Ge].map(R=>[-.22,.12,.368,.7].map(he=>p(R,he,Ae)));n===2?nt(a,()=>g(E,Y)):pe(a,()=>g(E,B===2?Z:O))}if(n===6&&v>0){const B=p(.036,.13,3.9);a.at(B.x,B.y,B.z,[0,-e*.291,0],()=>{a.box(0,0,0,33,32,21,j);for(let ae=-1;ae<=1;ae++)a.box(11*e,ae*11,0,23,8.2,19,ae===1?Z:Y),a.box(23*e,ae*11,0,1.25,6.72,16,O)})}}const F=u?.56:.16,L=w+.8,D=[b+.059,y-.064];if(v>0||n%2===1){const P=()=>g(D.map(C=>[F,F+.074,F+.173].map(U=>p(C,U,L))),m===1?Z:J);u?nt(a,P):pe(a,P)}const V=(y+1/d+b)*.5,ee=[-.298,.06,.35,.741,1.21];if(pe(a,()=>g([V-.014,V+.014].map(P=>ee.map(C=>p(P,C,w-.84))),Y)),n<2||n>7||v<0)continue;const ne=[b+.064,y-.092];for(const P of ne){const C=p(P,-.43,1),U=p(P,.23,w+2),B=p(P,.83,w+1);a.beam(C.toArray(),U.toArray(),1.75,O,2.31,4),ye(a,()=>a.beam(U.toArray(),B.toArray(),.91,J,1.1,4))}const G=p((b+y)*.5,-.11,w+.2),Ce=l[4]+l[1]-h[4]-h[1];a.at(G.x,G.y,G.z,[0,e*Math.atan2(Ce,f),0],()=>{const P=Math.hypot(Ce,f)*(y-b);a.box(0,0,0,5,10,P*.92,j);for(let C=-1;C<=1;C++){const U=P*(C===1?.098:.236);a.box(e*2.9,0,P*C*.28,1.88,7.8,U,C===-1&&n===5?Z:O),(C+m+n)%3===0&&a.box(e*4.1,1,P*C*.28,1.01,1.36,U*.59,new ct(1.94,1.53,.857))}})}}}}function ai(a,e){for(const o of ue)a.at(51*o,124,-7,[.11,-.09*o,o*.48],()=>{const i=o>0?83:52;a.box(0,-4,0,18,14,i+6,O),a.box(0,6,0,11,9,i,j);for(let t=0;t<3;t++){const s=(t-1)*(i/3);if(a.box(0,18,s,10,26,i*.298,3621448),pe(a,()=>a.box(0,32,s,11,2,i*.311,t===0?Z:Y)),!!e){for(let r=-1;r<=1;r++)a.box(5.29*o,18,s+r*i*.089,1.3,24,.93,J),a.box(5.31*o,18+8*r,s,1.5,1.07,i*.288,O);nt(a,()=>a.box(0,3,s,19,5,i*.264,J))}}});a.at(-11,161,6,[0,-.27,0],()=>{if(a.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],O),a.box(0,17,4,38,5,56,Z),a.box(0,8,0,46,6,56,j),!!e){for(let o=-3;o<=3;o++)for(let i of ue)a.box(i*23.1,8,o*7.27,1.41,1.3,4.86,o===1?j:new ct(1.42,1.19,.77));for(let o of ue)a.tube(14*o,26,7,3.1,41,J,8),a.box(14*o,19,5,6,8,48,Y);ye(a,()=>a.tube(-6,48,9,1.72,62,J,8,[Math.PI/2,0,0])),a.beam([-11,18,10],[-6,56,9],1.51,Z)}})}function ni(a,e){const o=new ct(1.79,1.21,.61);for(const i of ue){for(const[t,s,r,n,h]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])a.at(i*t,s,r,[-.05,i*.108,-i*.15],()=>{if(a.fair([[-n*.56,h*.34,-10,-1],[-n*.42,h*.85,-14,6],[-n*.25,h,-16,9],[n*.35,h*.96,-16,10],[n*.49,h*.72,-10,6],[n*.54,h*.24,-6,2]],(f,d)=>d===2?j:f===4?O:ao,.439,e?12:8,1),a.box(0,8,2,h*1.32,4,n*.73,j),!e)return;const l=h===27?7:4,c=n*.71/l;for(let f=0;f<l;f++){let d=2+c*(f-.5*(l-1)),u=7+4*Math.cos(1.48*f+h);a.box(0,9+u*.25,d,h*1.17,u*.69,c*.86,f%3===0?O:j),pe(a,()=>a.box(-i*2,10+u*.57,d,h*.88,1.37,c*.74,f===2?Z:Y,[0,0,i*.174]));for(let v of[-1,0,1])a.box(-i*2,11+u*.57,d+c*.204*v,h*.89,.91,.82,j,[0,0,i*.174]);a.box(h*i*.517,10+u*.28,d,1.41,u*.75,c*.671,f===2?o:J)}for(const f of ue){a.tube(f*h*.73,8,0,1.14,n*.785,O,6),ye(a,()=>a.tube(f*h*.73,9,0,.66,n*.678,J,6));for(let d=-1;d<=1;d++)a.box(f*h*.732,9,d*n*.25,3.24,3.04,2.8,Y)}});e&&a.at(i*124,48,185,[0,.072*i,0],()=>{for(let t=-2;t<=2;t++){const s=25*t;a.box(0,6,s,17,12,20,O),pe(a,()=>a.box(0,12.67,s,15,2,19,t===0?Z:J)),a.box(0,14,s,13,.91,14,j);for(let r=-2;r<=2;r++)a.box(0,15,s+r*2.65,11,1.6,1.28,Y)}ye(a,()=>a.tube(-i*9,12,0,1.19,138,Y,8))})}}const _e=14013381,A0=15855067,ie=2635338,Ke=11548966,se=9869715,I=5857643,fe=1645342,q=4277321,kt=12232588,ot=8660770,L0=13322542,ke=10118709,bt=14921041,Ve=3623756,rt=(a,e,o)=>new ct(a,e,o),xt=rt(16,2.31,.74),$t=rt(2.12,9.6,21),Ye=rt(1.58,1.08,.7),Bt=rt(.94,1.52,1.98),we=[-1,1];function jt(a,e,o,i,t,s){const r=(n,h,l,c)=>{for(let f=0;f<5;f++){const d=(v,p)=>[n+Math.sin(v)*p,h-Math.cos(v)*p],u=f*de/5;a.plate([d(u-.628,l*.4),d(u,l),d(u+.628,l*.4),[n,h]],i,i+.006*l,c)}};if(e){r(o,t,s,bt);for(let n=0;n<4;n++){const h=(n-1.5)*.61;r(o+s*1.48*Math.cos(h),t+s*1.48*Math.sin(h),s*.25,bt)}}else{a.tube(o,i-.05*s,t,1.16*s,.095*s,ie,20,[Math.PI/2,0,0]);for(const n of we)a.box(o+n*s*1.45,i-.04*s,t,1.64*s,.064*s,.81*s,A0),a.box(o+n*s*1.6,i-.015*s,t,1.3*s,.029*s,.29*s,Ke);r(o,t,s,A0)}}function no(a,e,o,i,t,s,r){const n=r?24:8;ti(a,e,o,i,t,s,r),a.at(e,o,i,[0,0,0],()=>{const h=(l,c)=>a.lathe(0,0,l.map(([f,d])=>[f*t,d*t]),c,n);if(a.coat(()=>h([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(l,c)=>l===1?kt:c%3===0?I:q),xe.satin),r){for(let l=0;l<4;l++)a.tube(0,0,(-.95-l*.26)*t,1.21*t,.083*t,l===2?fe:se,20);h([[-.047,1],[.05,.93],[.096,.79]],(l,c)=>c%2?q:I)}if(a.tube(0,0,t*.112,t*.801,t*.061,s?xt:$t,n),r){a.tube(0,0,t*.16,t*.692,t*.02,q,n),a.tube(0,0,t*.184,t*.631,t*.023,s?xt:$t,n);const l=s?rt(4.81,.533,.182):rt(.29,2.78,5.96);a.tube(0,0,t*.202,t*.561,t*.015,l,n),a.tube(0,0,t*.216,t*.432,t*.018,s?xt:$t,n);for(let c=0;c<14;c++){const f=c*de/14;a.box(Math.sin(f)*t*.603,Math.cos(f)*t*.603,t*.211,t*.039,t*.151,t*.04,c%2?l:I,[0,0,-f]),a.box(Math.sin(f)*t*.748,Math.cos(f)*t*.748,t*.174,t*.096,t*.209,t*.069,I,[0,0,-f])}}})}const ro=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function ri(a,e){const o=new Ut(5.4,811+a),i=e?20:8,t=e?2:1,s=a?Ve:_e,r=a?bt:Ke;if(o.fair(a?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(n,h)=>n===0?r:h===2||h===6?a?ot:ie:s,.68,i,t),o.coat(()=>o.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(n,h)=>n<3?1319468:s,.95,i,t),xe.metal),e){for(const n of[-2.89,-.54])o.fair([[n,.844,.43,n<-1?1.46:1.563],[n+.128,.85,.44,n<-1?1.48:1.55]],q,.91,i,1);for(let n=0;n<7;n++)o.box(0,1.236-n*.077,1.16+.26*n,.68-.029*n,.076,.17,fe,[-.26,0,0])}for(const n of we){const h=(l,c,f,d=.2)=>o.plate(l.map(([u,v])=>[u*n,v]),c-d,c,f,e?.066:0);if(!a)o.at(0,.23,0,[0,0,-n*.061],()=>{h([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,s,.4),h([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,ie),h([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,r),h([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,ie),e&&(jt(o,!1,n*6.22,.036,2.93,.38),h([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,se),o.tube(7.77*n,0,2.78,.163,3.5,q,9))}),o.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(l=>[...l,0,1.86*n]),(l,c)=>l===2?r:c===2?ie:s,.81,i,t),o.at(2.18*n,.41,0,[0,0,n*.96],()=>{h([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,ie),h([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,r),e&&h([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,_e)});else if(h([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,ot,.61),o.fair([[-7.35,.065,.07,.22,0,n*5.31],[-4.9,.48,-.4,.66,0,n*4.7],[-1.8,1.14,-.99,1.45,0,n*4.17],[1.21,1.26,-1,1.55,0,n*4.17],[3.19,.99,-.7,1.15,0,n*4.17]],(l,c)=>l===0?bt:c===0||c===4?Ve:l===3?ke:L0,.83,i,t),o.at(4.8*n,.26,0,[0,0,-n*.48],()=>{h([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Ve,.34),h([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,L0)}),o.at(3.96*n,.75,0,[0,0,n*1.14],()=>{h([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,ot,.28),h([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,bt)}),e){jt(o,!0,n*2.87,.32,-1,.43);for(let l=0;l<9;l++)o.box(n*4.17,1.566+l*.008,-1.49+l*.26,.86,.04,.157,fe)}if(e){o.tube(n*1.014,-.18,1.62,.22,4.39,q),o.box(n*1.16,.14,4.51,.21,.14,.18,Bt);for(let l=0;l<5;l++)o.tube(n*1.09,.063,2+l*.46,.274,.09,kt)}}e&&ii(o,a);for(const[n,h,l,c]of ro[a])no(o,n,h,l,c,a,e);return o}const co=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function Qe(a,e,o,i,t,s,r,n,h,l){const c=a.rand,f=t>50,d=s/n;for(let u=0;u<n;u++){const v=u/n,p=o+s*v,g=f?1-.266*v-.043*Math.cos(u*4.7):1-.5*v,m=i+r*(f?.138*(v-.31):0),b=e+(f?.046*t*Math.sin(u*2.87):0);if(a.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([y,w,M])=>[m+y*r*g,t*w*g,p+M*d,p+d*(.837-M*.51),.237,b]),(y,w)=>w===0||w===4||w<0?q:h),a.box(b,p+d*.813,m,t*g*.817,d*.47,r*.714*g,fe),l&&f)for(const y of we){const w=b+y*t*g*.474;a.at(w,p+.76*d,m,[0,0,-y*.177],()=>{a.coat(()=>a.box(0,0,0,t*.067,d*.122,r*g*.48,se),xe.satin),a.box(-y*.92,-.56,-.078*r*g,t*.081,d*.214,r*g*.175,ie);for(let M=-3;M<=3;M++){const S=M*r*g*.069;a.box(.025*y*t,-d*.396,S,1.84,d*.49,r*g*.041,M===2?kt:q),M%2===0&&a.box(.042*y*t,-d*.312,S,1.46,.74,r*g*.032,M===-2?Ye:I)}})}if(l||u===n-1)for(const y of we)for(let w=-5;w<=5;w++)c()<.8&&a.box(b+y*t*g*(.491-.0022*Math.abs(w)),p+d*.5,m+r*g*w*.058,.96,1.21,r*g*.031,c()>.62?Bt:Ye)}a.box(e,o+s,i,t*.53,3,r*.48,h),f&&a.at(e,o+s,i,[0,0,0],()=>{const u=r*.067;if(a.fair([[-r*.409,t*.106,-5,.9],[-r*.286,t*.214,-6,u*.72],[-r*.115,t*.341,-4,u],[r*.159,t*.283,-3,u*.674],[r*.34,t*.246,-5,2.7]],(v,p)=>p===2?se:p===6?ie:I,.451,l?12:8,1),!!l){for(const v of we){const p=r*.083;a.at(v*t*.308,0,.163*r,[.061,-v*.091,-v*.13],()=>{a.box(0,0,0,.11*t,7,r*.47,ie),a.coat(()=>a.barrel(0,1,[[-r*.285,.971],[-r*.204,t*.066],[r*.182,t*.066],[r*.22,1.87]],kt,12),xe.satin);for(let g=0;g<8;g++)a.tube(0,1,r*(g*.043-.168),t*.069,1.68,g%4?fe:se,9);a.hull([[-.181*r,2.67,1,p*.78],[-r*.088,2.63,1,p*1.27],[.081*r,2.06,1,p*.43]],q)});for(let g=0;g<4;g++){const m=-r*.37+g*r*.051;a.box(t*v*.113,u*(.383+g*.164),m,t*.196,2.57,r*.035,g%3?I:fe,[-.169,0,0])}}a.coat(()=>a.box(t*.103,u*.87,-r*.054,.17*t,4.5,r*.12,se),xe.foil)}})}function gt(a,e,o,i,t,s){a.tube(e,o+t*.47,i,t*.025,t,s,6,[Math.PI/2,0,0]),a.tube(e,o+t,i,t*.014,t*.57,se,6,[Math.PI/2,0,0]),a.box(e,o+t*1.27,i,1.28,.93,1.28,xt),t>35&&(a.tube(e,o+t*.19,i,t*.075,t*.34,q,8,[Math.PI/2,0,0]),a.box(e,o+.69*t,i,t*.267,1.023,1.73,I),a.tube(e+.114*t,o+t*.72,i,.521,t*.19,se,6,[Math.PI/2,0,0])),a.box(e,o+t*.79,i,t*.33,t*.033,t*.047,s)}function Dt(a,e,o,i,t,s,r,n,h){const l=a.rand,c=h?Ve:ie;a.box(o,i,t,r,29,s,fe);for(let d=-1;d<=1;d++)a.coat(()=>a.tube(o+e*.5*r,i+d*8,t,3.51,s*.988,d===1?kt:q,8),xe.metal);const f=n?Math.ceil(s/18):5;for(let d=0;d<f;d++){const u=s/f,v=t+u*(d+.5-f/2),p=l(.78,1.11),g=o+e*r*.46;if(a.box(g,i,v,p*r,29,u*.76,d%3?c:I),n){for(let m=0;m<5;m++){const b=l(1.3,7);a.coat(()=>a.box(g+e*p*r*.5,i+l(-14,14),v+l(-.37,.37)*u,b,l(1,8),l(1.8,7),[se,I,fe,q][m%4]),m%4===0?xe.foil:xe.satin)}if(d%5!==4)for(let m=-1;m<=1;m++)a.box(g+e*p*r*.52,i+(d%2?6:-7),v+m*4,1.62,1.48,2.42,d%3?Ye:Bt)}}}function it(a,e,o,i,t,s,r,n,h){a.at(e,o,i,[t,0,0],()=>{a.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([c,f])=>[c*s,f*r]),-5,2.9,fe,.046);for(const c of we)a.box(c*s*.46,3.2,0,s*.098,1.93,r*.916,h);const l=Math.floor(r/5);for(let c=0;c<l;c++){const f=((c+.5)/l-.5)*r*.94;if(c%11<3)a.box(0,3.7,f,s*.71,1.96,3.72,c%2?I:q);else for(let d=-1;d<=1;d++){const u=a.rand(.78,4.16);a.box(d*.202*s,2.9+.5*u,f,s*.181,u,a.rand(1.1,4.6),a.rand()>.57?I:ie)}c%7===1&&a.box(.32*s,5.86,f,1.57,.72,2.48,Ye)}})}function ci(a,e){const o=a.rand;a.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(i,t)=>t===0||t===4?fe:t===2?ie:q);for(const i of we){const t=r=>r.map(([n,h])=>[n*i,h]),s=[[-623,11,7,24,0,23*i],[-544,24,11,39,0,38*i],[-330,34,16,49,0,48*i],[-113,44,17,59,0,65*i],[83,53,16,70,0,81*i],[247,54,12,67,0,81*i],[406,41,12,66,0,65*i],[510,33,12,49,0,58*i]];if(a.fair(s,(r,n)=>n===4||n===0?I:r===3||r===0?ie:r===2&&n===2?se:_e,.324,e?20:8,e?2:1),a.fair(s.map(([r,n,h,l,c,f])=>[r,n,-l*.94,-h,c,f]),(r,n)=>r===3?Ke:n===6?I:se,.38,10,1),a.plate(t([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,ie,.095),a.plate(t([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,_e,.11),a.plate(t([[115,127],[163,136],[163,221],[118,224]]),46,50,Ke,.05),a.plate(t([[114,244],[168,244],[165,251],[117,251]]),46,50,Ke),Dt(a,i,i*164,1,222,286,19,e,0),a.at(i*76,0,-252,[0,-i*.116,0],()=>Dt(a,i,13*i,0,0,383,17,e,0)),a.at(i*52,0,-495,[0,-i*.135,0],()=>Dt(a,i,7*i,0,0,125,13,e,0)),a.box(i*61,0,499,69,74,53,I),a.tube(i*134,-7,365,27,156,I,12),e){jt(a,!1,138*i,48.28,301,10);for(let r=0;r<4;r++){const n=i*(48+r*7.6),h=48+r*5.21,l=-342+112*r;it(a,n,h,l,-.046,18+r,66+r*6,!0,se)}for(let r=0;r<21;r++){const n=-350+r*19.4,h=48+r*.942,l=i*(27+r*.659);a.box(l,h+1.51,n,3.01,3.59,14.6,q,[-.046,0,0]),r%3===2&&a.box(l,h+3.64,n,1.48,.86,3.16,Ye)}it(a,92*i,68,134,.019,23,149,!0,ie),it(a,48*i,66,384,.037,19,92,!0,I);for(let r=0;r<6;r++){const n=57+r*44;a.hull([[n-12,5,34,58,.22,111*i],[n,7,36,72,.26,111*i],[n+18,5,35,68,.24,111*i]],r===2?Ke:I),a.box(111*i,70,n,6,4,3.1,se)}for(let r=0;r<17;r++)a.box(i*124,50,7+r*6,23,3,4.1,r%2?q:fe),a.box(i*82,46,393+r*5.5,49-r*1.6,24,4.56,I,[.132,0,0]);for(let r=0;r<56;r++){const n=o(-478,352),h=i*(42+.059*(n+475)),l=42+Math.min(24,.043*(n+478));a.box(h+o(-12,12),l,n,o(3,13),o(1,10),o(4,18),Ht(_e,o(.36,1)))}for(let r=0;r<4;r++)Qe(a,i*143,42,106+r*69,26,13,32,2,q,!1),gt(a,i*143,56,106+r*69,o(11,29),I)}}if(a.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],Ke),e)for(let i=0;i<150;i++){const t=-548+i*6.32,s=Math.min(29,10+(t+548)*.033),r=Math.min(67,26+.047*(t+548));for(const n of we)a.box(n*s,r+2,t,1.83,1.84,3,i%11?fe:Bt);i%12===0&&a.box(0,r+1.7,t,s*1.82,1.3,1.2,_e)}Qe(a,-60,62,259,91,60,234,4,se,e),Qe(a,-63,121,299,61,43,96,3,_e,e),Qe(a,67,55,319,65,34,155,3,ie,e);for(const i of we)if(a.box(-60+i*38,93,265,24,7,137,ie),a.box(-60+i*47,98,265,3,8,126,se),e)for(let t=0;t<16;t++){const s=209+t*7;a.box(-60+i*50,97,s,5,3,4,t%4===3?q:I),a.beam([-60+i*47,96,s],[-60+i*31,76,s],1.44,q)}if(gt(a,-64,157,309,58,I),gt(a,-49,121,220,49,I),e)for(let i=0;i<8;i++)gt(a,o(-83,-39),155,o(276,318),o(10,36),q)}function li(a,e){a.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(i,t)=>i===1?ke:t===2?ot:Ve,.61,e?28:10,e?2:1);for(const i of we){const t=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],s=t.map(([r,n,h,l,c])=>[r,n,h,l,0,c*i]);a.fair(s.map(([r,n,h,l,c,f])=>[r,n*.918,h*.59,l*.51,c,f]),q,.42,10,1);for(const r of we)a.fair(s.map(([n,h,l,c,f,d])=>[n,h*.95,r>0?13:l*.97,r>0?c+12:-14,f,d]),(n,h)=>n===0||n===3?ke:h%4===2?n<7?ot:q:h%4===0?Ve:n===8?I:se,.55,e?24:8,e?2:1);a.hull([[-72,41,-34,36,.1,115*i],[93,98,-58,46,.3,109*i],[281,67,-49,39,.21,89*i]],Ve),si(a,i,t,e),a.tube(116*i,0,267,39,105,q,12);for(let r=1;r<t.length-1;r++){const[n,h,l,c,f]=t[r],[d,u,,,v]=t[r+1],p=v+u-f-h,g=d-n;a.at(i*(f+h+p*.5-13),0,n+g*.5,[0,i*Math.atan2(p,g),0],()=>{Dt(a,i,0,0,0,Math.hypot(p,g)*.98,13,e,1)}),e&&(a.at(i*f,c+11,n,[0,0,0],()=>{for(let m=-2;m<=2;m++)a.box(m*5,0,2,3,9,21,m%2?I:ke)}),(r===3||r===6)&&Qe(a,f*i,c+4,n,41,17,66,3,ke,!0))}if(e){jt(a,!0,i*244,98,-89,21),it(a,i*213,89,45,.086,29,114,!0,ke),it(a,i*246,92,-208,-.104,35,91,!0,ke),it(a,i*246,-78,-208,.104,33,64,!0,q);for(let r=0;r<9;r++){const n=-.85+r*.209,h=i*(106+Math.cos(n)*151),l=-92+Math.sin(n)*283,c=102-32*n*n;a.at(h,c,l,[0,-i*n*.6,0],()=>{a.at(0,-2,0,[0,.269*i,-.056*i],()=>{const f=38+10*Math.cos(r*1.739);a.fair([[-16,f*.24,-19,-5],[-8,f*.88,-24,2],[0,f,-25,5],[7,f*.83,-22,3],[19,f*.29,-26,-4]],(d,u)=>d===1?I:u===2?Ve:q,.535,12,2),a.coat(()=>a.tube(0,3,0,2.16,f*1.87,r%3===0?ke:I,9,[0,Math.PI/2,0]),xe.satin);for(let d=-4;d<5;d++)a.box(d*f*.2,4.88,0,3.82,2.93,4.3,d===3?Ye:fe)})})}for(let r=0;r<9;r++)a.tube(i*142,58,51+13*r,5,71,r%3?I:q,8,[0,Math.PI*.5,0]),a.box(i*112,66,51+13*r,8,3,6,xt)}}for(const i of we)a.at(0,0,0,[0,0,0],()=>{a.hull([[-452,4,-7,7,.18,107*i],[-340,22,-21,19,.34,182*i],[-190,28,-26,27,.17,187*i],[5,23,-33,39,.29,157*i]],(t,s)=>s===2?ke:s===6?I:Ve)}),Qe(a,i*99,44,96,33,41,77,4,ot,e);const o=e?58:20;a.at(0,88,-14,[-Math.PI/2,0,0],()=>{a.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(i,t)=>i===1||i===6?ke:i===2||i===5?t%3===1?Ye:fe:i===8?se:Ve,o)}),ai(a,e),gt(a,0,182,-14,73,ke),Qe(a,0,65,173,81,36,132,4,I,e)}function hi(a,e){const o=new Ut(72,a?182:641);a?li(o,e):(ci(o,e),ni(o,e)),oi(o,a,e);for(const[i,t,s,r]of co[a])no(o,i,t,s,r,a,e);return o}function di(){const a=new J0(x(),13),e=new _,o=new ko;return{set(i,t){e.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(t.matrixWorld),o.setFromProjectionMatrix(e,i.coordinateSystem,i.reversedDepth)},visible(i){return a.center.copy(i),o.intersectsSphere(a)}}}function fi(a,e,o,i,t,s,r,n){const h=new yt,l=i.shadowSize,c=qe(l,2670,10500,t),f=Array.from({length:6},()=>new n0(0,0,0,0)),d={...o.shared,silhouette:{value:c.map},fleetLight:{value:new _},pitch:{value:1/l},shadowPixel:{value:.98*5340/l},bursts:{value:f}},u=Jo(e,t,a,r,d),v=Qt(d,!0),p=Qt(d),g=Qt(d,!1,!0),m=new DataView(n);let b=0;const y=(E,R,he=!0)=>{const k=E.mesh(new yt,R).geometry;if(he){const T=m.getUint32(b,!0);if(T!==k.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const re=new Uint8Array(n,b+4,T);k.setAttribute("access",new a0(re,1,!0)),b+=T+4}return k},w=[0,1].map(E=>[!1,!0].map(R=>y(hi(E,R),v).scale(1,E?.565:.67,1))),M=[0,1].map(E=>[!1,!0].map(R=>{const he=R?g:p,k=new r0(y(ri(E,R),he),he,112);return R&&u.add(k),k.instanceMatrix.setUsage(wt),k.frustumCulled=!1,a.add(k),k})),S=new Ut(2);S.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),S.box(-.21,.12,-.06,.31,.25,1.18,2435116);const z=new r0(y(S,p,!1),p,470);z.frustumCulled=!1,z.instanceMatrix.setUsage(wt),a.add(z);const A=Me(718),F=new H,L=x(),D=x(),V=Array.from({length:80},()=>({r:A(.18,1.24),speed:A(.34,1.1),dir:x(A(-1,1),A(-1,1),A(-1,1)).normalize(),spin:x(A(-1,1),A(-1,1),A(-1,1)).normalize()}));function ee(E){z.count=0;for(const R of E.blasts){if(!R.live||R.kind||R.p.distanceToSquared(E.pilot.p)>1650**2)continue;const he=R.age/R.ttl;for(let k=0;k<10&&z.count<470;k++){const T=V[(k+Math.floor(R.seed))%V.length];D.copy(R.p).addScaledVector(T.dir,(.08+2.86*he*T.speed)*R.size),F.setFromAxisAngle(T.spin,R.age*(1+T.r*5)+R.seed),L.setScalar(T.r*(1-Q.smoothstep(he,.67,1))),z.setMatrixAt(z.count++,G.compose(D,F,L))}}z.instanceMatrix.needsUpdate=!0}for(const E of s){const R=new zt(w[E.side][+(E.p.length()<3500)],v);R.matrix.copy(E.transform),R.matrixAutoUpdate=!1,R.castShadow=!0,h.add(R),E.mesh=R}c.draw(e,h,x(0,0,-1125),r);const ne=ei(h);a.add(h);const G=new _,Ce=x(1,1,1),P=x(),C=[],U=new Pt(x(),r),B=new Pt;function ae(E){U.origin.copy(E);for(const R of s)if(!(U.distanceSqToPoint(R.p)>R.radius*R.radius)&&(B.copy(U).applyMatrix4(R.inv),R.mesh.geometry.boundsTree.raycastFirst(B,st)))return!0;return!1}const Ge=di();function Ae(E,R){Ge.set(R,a),ee(E),d.fleetLight.value.copy(a.matrixWorld).invert().premultiply(c.matrix);for(const k of M)for(const T of k)T.count=0;const he=Math.min(520,119*R.projectionMatrix.elements[5])**2;u.begin();for(const k of E.craft)if(!k.death){const T=k.p.distanceToSquared(E.pilot.p)<he&&Ge.visible(k.p),re=M[k.side][Number(T)];re.material===g&&u.assign(k,re.count),re.setMatrixAt(re.count++,G.compose(k.p,k.q,Ce))}u.draw();for(const k of M)for(const T of k)T.instanceMatrix.clearUpdateRanges(),T.count&&(T.instanceMatrix.addUpdateRange(0,T.count*16),T.instanceMatrix.needsUpdate=!0);for(const k of s)k.mesh.geometry=w[k.side][+(E.pilot.p.distanceToSquared(k.p)<3500**2)];C.length=0;for(const k of E.blasts)k.live&&(k.energy=k.size*k.size*Math.exp(-4*k.age/k.ttl),k.power=k.energy/(100+k.p.distanceToSquared(E.pilot.p)),C.push(k));C.sort((k,T)=>T.power-k.power);for(let k=0;k<f.length;k++){const T=C[k];if(!T){f[k].w=0;continue}P.copy(T.p).applyMatrix4(a.matrixWorld),f[k].set(P.x,P.y,P.z,T.energy*1.61)}o.shared.flashLight.value.copy(f[0]),o.shared.occlusion.value=ae(E.pilot.p)?.052:1,P.set((E.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(E.pilot.q).applyQuaternion(a.quaternion),o.shared.ionLight.value.set(P.x,P.y,P.z,E.flash*136)}return{update:Ae,clearance:ne}}const pi=`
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
}`,ui=`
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
}`;function V0(a,e,o,i){const t=new zo(2,2),s=new Ao;s.setIndex(t.index),s.setAttribute("position",t.getAttribute("position"));const r=(u,v)=>{const p=new Z0(new Float32Array(i*v),v);return s.setAttribute(u,p),p.setUsage(wt)},n=r("start",3),h=r("stop",3),l=r("style",4),c=new Ot({vertexShader:pi,fragmentShader:ui,uniforms:{noise:{value:e}},transparent:!0,depthWrite:!1,blending:o?Lo:Vo,side:st,forceSinglePass:!0}),f=new zt(s,c);f.frustumCulled=!1,f.renderOrder=o?3:4,a.add(f);let d=0;return{add(u,v,p,g,m,b){d>=i||(n.setXYZ(d,u.x,u.y,u.z),h.setXYZ(d,v.x,v.y,v.z),l.setXYZW(d,p,g,m,b),d++)},submit(){s.instanceCount=d;for(const u of[n,h,l])u.clearUpdateRanges(),d&&u.addUpdateRange(0,d*u.itemSize),u.needsUpdate=!0;d=0}}}function mi(a,e,o){const i=V0(a,e,!1,3200),t=V0(a,e,!0,370),s=x(),r=x(),n=x(),h=x(),l=Me(514),c=Array.from({length:97},()=>x(l(-1,1),l(-1,1),l(-1,1)).normalize().multiplyScalar(l(.21,1))),f=[];for(const d of o)for(const[u,v,p,g]of co[d.side])f.push({p:x(u,v*(d.side?.565:.67),p+4).applyMatrix4(d.transform),size:g*d.scale*3.6,side:d.side});return function(u){const v=u.pilot.p;for(const p of f)i.add(p.p,p.p,p.size,1,p.side,.81);for(const p of u.craft){if(p.death)continue;const g=v.distanceTo(p.p),m=h.subVectors(v,p.p).normalize().dot(n.set(0,0,1).applyQuaternion(p.q));if(!(m<-.23))for(const[b,y,w,M]of ro[p.side]){s.set(b,y,w+.25).applyQuaternion(p.q).add(p.p),r.set(b,y,w+2.3).applyQuaternion(p.q).add(p.p);const S=Math.max(M*(p.side?3.34:4.11),Math.min(10,g*.006));i.add(s,s,S,1,p.side,(p.side?.41:.52)+m*.29),g<360&&i.add(s,r,M*2.01,0,p.side,.3)}}for(const p of u.pulses)if(p.live){const g=p.p.distanceTo(v),m=p.large?4.41:p.player?.57:1.041,b=p.large?.063:p.player?.022:.041;r.copy(p.p).addScaledVector(p.velocity,-Math.min(b,p.age+.002)),i.add(p.p,r,m+g*.00118,0,p.side,p.large?.81:p.player?1.4:.81),g<860&&i.add(p.p,p.p,m*2.8,1,p.side,.43)}u.flash>0&&(s.set(u.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(u.pilot.q).add(v),i.add(s,s,1.9,1,0,u.flash*19));for(const p of u.blasts)if(p.live){const g=p.age/p.ttl,m=p.p.distanceTo(v),b=p.size*(.15+.98*Math.sqrt(g)),y=Math.exp(-g*6.8),w=Q.smoothstep(m/p.size,1.7,8);if(i.add(p.p,p.p,p.size*(1.42+w*1.03+y),1,2,(.067+w*.363)*y),!p.kind){t.add(p.p,p.p,b,2,g,p.seed);for(let S=1;S<=3;S++)n.copy(c[(S*31+Math.floor(p.seed))%c.length]),s.copy(p.p).addScaledVector(n,b*.83),t.add(s,s,b*(.33+S*.12),2,Math.min(1,g+S*.043),p.seed+S*3)}const M=m>2500?3:m>860?11:31;if(g<.79)for(let S=0;S<M;S++)n.copy(c[(S+Math.floor(p.seed))%c.length]),s.copy(p.p).addScaledVector(n,p.size*(.16+3.37*g)),r.copy(s).addScaledVector(n,-p.size*.24),i.add(s,r,Math.max(.082,p.size*.013),0,2,Math.exp(-g*3.1))}i.submit(),t.submit()}}const W=Q.clamp,oe=(a,e)=>1-Math.exp(-a*e),gi=new H().setFromEuler(new qt(.274,-.455,.035,"YXZ")),T0=new H,Yt=new H,Je=x(),ve=x(),et=x(),ce=x(),lo=314,ho=586,$i=964,vi=1048;function fo(a,e,o){return e.throttleAxis&&(a.lever=W(a.lever+e.thrust*o*.86,0,1)),e.brake&&(a.lever=0),a.drifting=!!(e.drift&&!e.brake),e.throttleAxis&&a.assist?a.lever:e.thrust}function Gt(a,e,o,i,t){const s=Math.min(i*.43,t*.413),r=Math.hypot(e,o),n=W((r/s-.066)/.934,0,1),h=n*(.39+.61*n)/Math.max(.001,r);a.dx=e*h,a.dy=o*h}class Yi{constructor(e){this.world=e,this.up=x(),this.position=x(),this.orientation=new H,this.velocity=x(),this.spin=x(),this.vector=x(),this.angular=x(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(gi),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=this.lever=0,this.drifting=!1,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(e,o,i){this.world&&(o=this.world.drive(this,o,e));const{position:t,orientation:s,velocity:r,spin:n}=this,{pitch:h,yaw:l,roll:c,x:f,y:d,brake:u}=o,v=fo(this,o,e),p=o.boost&&!this.drifting,g=this.guided?1:2;(f||d||v||h||l||c||p)&&(this.departed=!0,this.lens&&(f||d||v||p)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+e*20)),this.jolt*=Math.exp(-5*e);const m=p&&!u?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*e)+Math.max(0,m-this.boost)*e*15),this.boost+=(m-this.boost)*oe(m?7.1:4.8,e);const b=1/(1+Math.max(0,r.length()/g-445)*49e-5);Je.set(h*1.028*b,l*1.01*b,c*1.81*Math.sqrt(b));const y=o.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(y){const F=Q.smoothstep(this.air,.009,.37);et.copy(this.up).applyQuaternion(Yt.copy(s).invert());const L=F*Q.smoothstep(Math.hypot(et.x,et.y),.12,.52),D=Math.atan2(et.x,et.y)-this.bank,V=this.bank+L*Math.atan2(Math.sin(D),Math.cos(D));!c&&L>0&&(this.bank=Math.atan2(Math.sin(V),Math.cos(V)));const ee=(this.battle?1.45:1.1)*b*(1-.32*F),ne=h*ee+L*(1-Q.smoothstep(Math.abs(h),0,.21))*W(et.z*1.16,-.57,.57),G=l*ee,P=W(l*(1.57-.58*F)-f*(.47-.16*F),-1.49,1.49)-V,C=c?c*2.18:W(Math.atan2(Math.sin(P),Math.cos(P))*4.56,-2.86,2.86);Je.set(Math.cos(this.bank)*ne+Math.sin(this.bank)*G,Math.cos(this.bank)*G-Math.sin(this.bank)*ne,C)}this.angular.subVectors(Je,n).clampScalar(-1,1),n.lerp(Je,oe(u?13:8.85,e)),y&&!c?this.bank=W(this.bank+n.z*e,-Math.PI,Math.PI):this.bank=0;const w=n.length();if(w>1e-5&&(T0.setFromAxisAngle(Je.copy(n).divideScalar(w),w*e),s.multiply(T0).normalize()),y){const F=Math.cos(n.z*e),L=Math.sin(n.z*e);n.set(F*n.x+L*n.y,F*n.y-L*n.x,n.z)}const M=p?1:v,S=this.guided?157:this.battle?ho:lo;if(Yt.copy(s).invert(),ve.copy(r).applyQuaternion(Yt),ce.set(f,d,-M).clampLength(0,1),u)ce.copy(ve).multiplyScalar(-4.25).clampLength(0,179*g);else if(this.drifting)ce.setScalar(0);else if(this.assist||this.guided){const F=this.battle?113+Math.min(490,1.29*Math.abs(ve.z)):g*65+Math.min(g*430,(this.guided?.62:1.07)*Math.abs(ve.z)),L=this.guided?0:e,D=2.24,V=(f*68-ve.x-n.y*ve.z*L)*D+n.y*ve.z,ee=(d*68-ve.y+n.x*ve.z*L)*D-n.x*ve.z,ne=Math.min(1,F/Math.max(.001,Math.hypot(V,ee)));ce.x=V*ne,ce.y=ee*ne,ce.z=W((ce.z*(M<0?92:S+(482*g-S+(this.guided?5480:4998)*this.travel)*this.boost)-ve.z)*1.28,-g*((this.battle?149:76)+115*this.boost+74*this.kick),g*(this.battle?131:76)+154*this.travel)}else ce.x*=48,ce.y*=48,ce.z*=g*(61+125*this.boost+54*this.kick);this.vector.lerp(Je.set(ce.x/57,ce.y/57,ce.z/180).clampScalar(-1,1),oe(13,e));const z=this.drifting?0:W(-ce.z/(103*g)+Math.max(0,-ve.z)*.00182,0,1.24);this.throttle+=(z-this.throttle)*oe(z>this.throttle?9.4:5.4,e),r.addScaledVector(ce.applyQuaternion(s),e),this.world?.atmosphere(this,e);const A=this.guided?524+5610*this.travel:vi+5086*this.travel;r.lengthSq()>A*A&&r.setLength(A),r.lengthSq()<1e-4&&r.setScalar(0),t.addScaledVector(r,e),this.range<2e4&&i?.(this),this.world?.contact(this)}}function Gi(a,e){const o=new Set,i={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},t={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0},s=new y0;let r=0,n=0;const h=new y0;let l=!1;const c=m=>Number(o.has(m)),f=()=>{o.clear(),l=!1,r=n=0,Object.assign(t,{drag:!1,orbit:!1,dx:0,dy:0}),a.style.cursor=""},d={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",m=>{m.ctrlKey||m.metaKey||m.altKey||m.target.tagName==="BUTTON"&&["Space","Enter"].includes(m.code)||((d[m.code]||m.code.startsWith("Arrow")||["Space","PageUp","PageDown"].includes(m.code))&&m.preventDefault(),!m.repeat&&(o.add(m.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","KeyF","PageUp","PageDown","Space","ShiftLeft","ShiftRight"].includes(m.code)||m.code.startsWith("Arrow"))&&e("takeover"),d[m.code]&&e(d[m.code])))}),window.addEventListener("keyup",m=>o.delete(m.code)),window.addEventListener("blur",f),a.addEventListener("contextmenu",m=>m.preventDefault());const u=()=>{t.dx=t.dy=0};a.addEventListener("pointerleave",()=>{t.drag||u()}),a.addEventListener("pointerenter",m=>{l=!!m.relatedTarget?.closest?.("button,#panel"),l&&(h.set(m.clientX,m.clientY),u())}),a.addEventListener("pointerdown",m=>{!m.isPrimary&&m.pointerType!=="touch"||(l=!1,a.setPointerCapture(m.pointerId),t.orbit=m.button!==0||m.altKey,t.orbit||(e("takeover"),m.pointerType!=="touch"&&(Gt(t,m.clientX-innerWidth*.5,m.clientY-innerHeight*.5,innerWidth,innerHeight),o.add("Primary"))),t.orbit&&u(),t.drag=!0,s.set(m.clientX,m.clientY),a.style.cursor=t.orbit?"grabbing":"crosshair")}),a.addEventListener("pointermove",m=>{if(!t.drag&&m.pointerType==="touch"||t.drag&&!a.hasPointerCapture(m.pointerId))return;const b=m.clientX-s.x,y=m.clientY-s.y;if(t.orbit)t.yaw-=b*.0062,t.pitch=W(t.pitch-y*.0062,-1.48,1.48),s.set(m.clientX,m.clientY);else if(m.pointerType==="touch")t.dx=W(b/134,-1,1),t.dy=W(y/134,-1,1);else{const w=m.clientX-innerWidth*.5,M=m.clientY-innerHeight*.5;if(l){const S=Math.hypot(m.clientX-h.x,m.clientY-h.y);if(S<64){const z=Q.smoothstep(S,7,64);Gt(t,w*z,M*z,innerWidth,innerHeight);return}}l=!1,Gt(t,w,M,innerWidth,innerHeight)}}),a.addEventListener("pointerup",()=>o.delete("Primary")),a.addEventListener("pointercancel",()=>o.delete("Primary")),a.addEventListener("lostpointercapture",m=>{o.delete("Primary"),(t.orbit||m.pointerType==="touch")&&u(),t.drag=t.orbit=!1,a.style.cursor=""}),a.addEventListener("wheel",m=>{m.preventDefault(),t.zoom=W(t.zoom*Math.exp(m.deltaY*(t.zoom<.64?.00149:72e-5)),t.minZoom??(t.inspection?.035:.64),1.75)},{passive:!1});const v=document.querySelector("#pad"),p=m=>{const b=v.getBoundingClientRect();r=W((m.clientX-b.left-b.width/2)/37,-1,1),n=W((b.top+b.height/2-m.clientY)/37,-1,1),v.firstElementChild.style.transform="translate("+r*33+"px,"+-n*33+"px)"};v.addEventListener("pointerdown",m=>{e("takeover"),v.setPointerCapture(m.pointerId),p(m)}),v.addEventListener("pointermove",m=>{v.hasPointerCapture(m.pointerId)&&p(m)}),v.addEventListener("lostpointercapture",()=>{r=n=0,v.firstElementChild.style.transform="none"});for(const m of document.querySelectorAll("[data-hold]"))m.addEventListener("pointerdown",b=>{e("takeover"),m.setPointerCapture(b.pointerId),o.add(m.dataset.hold)}),m.addEventListener("lostpointercapture",()=>o.delete(m.dataset.hold));function g(m){const b=i;return b.coordinated=!0,b.firing=!!c("Primary"),b.throttleAxis=!0,b.x=c("KeyE")-c("KeyQ"),b.y=c("PageUp")-Math.max(c("KeyF"),c("PageDown")),b.thrust=n||c("KeyW")-c("KeyS"),b.roll=-r||c("KeyA")-c("KeyD"),b.pitch=c("ArrowUp")-c("ArrowDown")||-t.dy,b.yaw=c("ArrowLeft")-c("ArrowRight")||-t.dx,b.drift=!!(c("ShiftLeft")||c("ShiftRight")),b.boost=!!c("Space")&&!b.drift,b.brake=!!c("KeyX"),t.orbit||(t.yaw=Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw))*Math.exp(-5*m),t.pitch*=Math.exp(-5*m)),b}return{read:g,look:t,reset:f,neutral:u}}function po(){const a=[],e=(i,t,s,r,n,h,l,c)=>{const f=x(t,s,r),d=new H().setFromEuler(new qt(h,n,l,"YXZ")),u=new _().compose(f,d,x().setScalar(c)),v={p:f,q:d,scale:c,transform:u,side:i,inv:u.clone().invert(),radius:c*(i?530:665)};return a.push(v),v};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const o=Me(322);for(let i=0;i<38;i++){const t=o(4900,11100),s=i<23?o(-.99,.99):o(1.05,5.3);e(i%2,t*Math.sin(s),t*o(-.665,.33),-t*Math.cos(s),o(-3,3),o(-.55,.55),o(-.7,.7),o(.56,1.38))}return a}function bi(a){const e=[];for(const o of a){if(o.p.length()>5600)continue;const i=(t,s,r,n,h,l)=>{const c=x(t,s,r).applyMatrix4(o.transform),f=x(n,h,l).multiplyScalar(o.scale);e.push({p:c,q:o.q,inverse:o.q.clone().invert(),radius:f,reach:Math.max(n,h,l)*o.scale})};if(o.side){i(0,0,30,318,105,368);for(const t of[-1,1])i(t*172,0,-113,123,78,368)}else i(0,0,-120,109,65,531),i(0,3,288,175,81,326),i(-62,80,267,58,112,158)}return e}const uo=[[-45e3,58e3,49700],[-36600,46200,42600],[-27600,34900,32700],[-18100,24100,18600],[-12e3,17300,7950],[-9950,14350,3890],[-9420,12e3,1430],[-9250,10250,439],[-8860,8730,160],[-8490,7770,121],[-7340,7410,124],[-6040,7040,139],[-4800,6410,108],[-4150,5500,87],[-3340,4800,103],[-2120,4160,152],[-1550,3260,110],[-1420,2070,81],[-930,1120,96],[-515,220,109],[-620,-890,133],[-1580,-1690,124],[-2830,-2500,158],[-3660,-3150,194],[-4560,-3780,176],[-5650,-4510,180],[-6010,-5460,260],[-6520,-6110,465],[-7650,-7110,1040],[-9030,-8620,2080],[-12300,-11400,5150],[-17200,-16100,8950]],mo=[...uo[0],0,0,0,0,-.18,1.08,.17,1.13,1,-.35];mo[1]+=Ne;const xi=6700,{clamp:yi,lerp:Lt,smoothstep:Et}=Q;function h0(){return{p:x(),right:x(),up:x(),forward:x(),h:0}}function wi(a){const e=uo.map(([w,M,S])=>io(w,M+Ne,S)),o=new $0(e);o.arcLengthDivisions=4096;const i=o.getLength(),t=Math.ceil(i/10),s=i/t,r=o.getPointAt(xi/i),n=new H().setFromRotationMatrix(new _().lookAt(e[0],r,x().subVectors(e[0],vt))),h=n.clone().invert(),l=o.getSpacedPoints(t),c=l.map(w=>w.distanceTo(vt)-Pe),f=x().subVectors(vt,r).applyQuaternion(h);for(const w of l)w.sub(r).applyQuaternion(h);const d=l.map((w,M)=>x().subVectors(l[Math.min(M+6,t)],l[Math.max(M-6,0)]).normalize()),u=x(),v=x(),p=b0(),g=[-1,1].map(w=>{const M=new Float32Array(t+1).fill(400);if(!a)return M;for(let S=0;S<=t;S++)if(!(c[S]>780)){v.crossVectors(d[S],u.subVectors(l[S],f)).normalize();for(let z=116;z<=388;z+=12)if(u.copy(l[S]).addScaledVector(v,w*z).applyQuaternion(n).add(r),x0(u,p),p.height-Math.max(0,so(a,p.x,p.y))<76){M[S]=Math.max(60,z-47);break}}for(let S=t;S>0;S--)M[S-1]=Math.min(M[S-1],M[S]+2.1);for(let S=0;S<t;S++)M[S+1]=Math.min(M[S+1],M[S]+1.6);return M});function m(w,M){const S=yi(w/s,0,t),z=Math.min(t-1,Math.floor(S)),A=S-z;return M.h=Lt(c[z],c[z+1],A),M.port=Lt(g[0][z],g[0][z+1],A),M.starboard=Lt(g[1][z],g[1][z+1],A),M.p.lerpVectors(l[z],l[z+1],A),M.forward.lerpVectors(d[z],d[z+1],A).normalize(),M.up.subVectors(M.p,f),M.right.crossVectors(M.forward,M.up).normalize(),M.up.crossVectors(M.right,M.forward),M}function b(w,M){const S=Et(w,9200,28100)*Et(M,700,21900);return Lt(lo,ho,Et(M,450,5800))+S*2330}const y=l.findIndex((w,M)=>M>t*.6&&c[M]>1760&&c[M-1]<=1760)*s;return{rotation:n,inverse:h,origin:r,sample:m,speed:b,finish:y,length:i,base:f}}function Mi(){const a=po();for(const e of a){const o=Math.hypot(e.p.x,e.p.y),i=408+e.radius+Et(-e.p.z,5800,10800)*470;o<i&&(e.p.x*=i/o,e.p.y*=i/o),e.p.z>2700&&(e.p.z=2700-(e.p.z-2700)*.76),e.transform.setPosition(e.p),e.inv.copy(e.transform).invert()}return a}const{clamp:Xt}=Q,Te=x(),R0=x(),D0=x(),$=x(),He=x(),Ue=x(),Vt=x(),Le=x(),le=x(),E0=new _,F0=new H,P0=new H,Zt=x(0,1,0),Jt=x(0,0,-1),C0=()=>({p:x(),velocity:x(),q:new H,hp:3}),I0=()=>({live:!1,p:x(),velocity:x(),ttl:0}),j0=(a,e)=>Array.from({length:a},e);class Si{constructor(e=po(),o=null,i=!0){this.obstruction=o,this.ships=e,this.zones=bi(e),this.pilot=C0(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=j0(368,I0),this.blasts=j0(96,I0),this.cooldowns=e.map((t,s)=>s%5*.113),this.beamIndex=this.blastIndex=0,this.rng=Me(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,i&&this.fireTeams()}fireTeams(){const e=this.rng,o=(i,t,s,r,n,h,l,c,f=0,d=48)=>{const v={id:this.wings.length,side:i,home:x(t,s,r),course:x(),members:[],retask:f,hold:f,enemy:null};this.wings.push(v);const p=x(n,h,l).normalize(),g=new H().setFromRotationMatrix(E0.lookAt(x(),p,Zt));for(let m=0;m<6;m++){const b=C0(),y=Math.ceil(m/2),w=m%2?1:-1,M=x(w*d*y,y?e(-.52,.52)*d:0,y*d*e(.62,1.23));b.p.copy(M).applyQuaternion(g).add(v.home),b.velocity.copy(p).multiplyScalar(c),b.q.copy(g),Object.assign(b,{id:this.craft.length,slot:m,wing:v,off:M,side:i,speed:c,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:x(),avoid:x(),phase:e(0,de)}),v.members.push(b),this.craft.push(b)}};o(0,-28,2,-44,.08,-.084,-1,119,1.7,36),o(0,36,9,-50,-.16,-.056,-1,103,1.31,31),o(1,1,0,-388,.009,.003,-1,113,4.1,52),o(1,251,-46,-427,-1,.216,.41,148,3,36),o(0,-461,-104,-795,1,.34,-.518,193,3.76),o(1,-370,29,-1103,.669,-.107,1,214,2.1),o(1,493,-383,-689,-.847,.46,.04,201,1.3),o(0,695,239,-1712,-1,-.25,.4,202,3.25),o(1,-24,-363,-1460,.48,.15,1,171,2.24),o(0,-116,137,-1293,-.41,-.336,1,171,1.7),o(1,704,163,-1420,-.86,-.44,.36,199,2.1),o(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),o(1,461,177,854,-.32,-.21,-1,180,3.75),o(0,-216,-343,750,.15,.36,-1,173,3.61);for(let i=14;i<28;i++){const t=e(0,de),s=e(890,2710);o(i%2,s*Math.cos(t),e(-720,550),-970+s*Math.sin(t),-Math.cos(t),e(-.34,.34),-Math.sin(t),e(164,263),e(1,5),e(36,74))}o(1,-510,-602,-2025,.82,-.5,.11,218,4.2),o(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),o(1,820,902,-678,-1,-.39,-.2,210,2.74),o(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[i,t,s,r,n]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const h=this.craft[i];h.p.set(t,s,r),h.q.multiply(P0.setFromAxisAngle(Jt,n))}for(let i=0;i<68;i++){const t=this.craft[12+Math.floor(e(0,58))],s=this.craft[12+Math.floor(e(0,58))];if(t.side!==s.side){const r=this.pulse(t.p,t.side,s.p,t,!1),n=e(.1,.83)*Math.min(r.ttl,t.p.distanceTo(s.p)/1030);r.p.addScaledVector(r.velocity,n),r.age=n,r.ttl-=n}}for(const[i,t,s,r,n]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const h=this.burst(Le.set(t,s,r).applyMatrix4(this.ships[i].transform),n);h.age=e(.06,.51)}}burst(e,o,i,t=0){const s=this.blasts[this.blastIndex++%this.blasts.length];return s.live=!0,s.p.copy(e),i?s.velocity.copy(i).multiplyScalar(.28):s.velocity.setScalar(0),s.size=o,s.kind=t,s.age=0,s.seed=this.rng(0,95),s.ttl=t?.32:o>39?this.rng(2.7,4.7):this.rng(1.01,2.12),s}pulse(e,o,i,t,s){const r=this.pulses[this.beamIndex++%this.pulses.length];r.live=!0,r.p.copy(e),r.owner=t,r.side=o,r.large=s,r.player=t===this.pilot,r.velocity.subVectors(i,e);const n=r.velocity.length(),h=s?1230:r.player?1610:1030;if(r.velocity.setLength(h),this.inheritMotion&&t.velocity&&r.velocity.add(t.velocity),r.ttl=s?n/h:r.player?1.25:1.67,r.blocked=!1,this.obstruction){const l=r.velocity.length(),c=this.obstruction(e,Ue.copy(r.velocity).normalize(),r.ttl*l,t.transform?92:0);c<r.ttl*l-.001&&(r.blocked=!0,r.ttl=c/l)}return r.age=0,r}task(e){const o=e.members.find(l=>!l.death);if(e.lead=o,!o)return;const i=this.rng;let t=1/0,s;for(const l of this.wings){if(e.side===l.side)continue;const c=l.members.find(d=>!d.death);if(!c)continue;const f=c.p.distanceToSquared(o.p)*i(.56,1.48);f<t&&(t=f,s=c)}const r=o.p.distanceToSquared(this.pilot.p)<4800**2,n=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const l=e.id%2?1:-1;e.course.set(l*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(n||i()<.43||!s){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const l=n&&r?438:1830;e.course.add(Le.set(i(-l,l),i(-.56,.56)*l,i(-l,l))),r||e.course.lerp(Le.set(0,0,-800),.6)}else e.enemy=s;e.retask=this.time+i(2.91,6.04)}steer(e,o){const i=e.wing,t=i.lead,s=this.time;if(e.death||!t)return;i.enemy&&!i.enemy.death?$.copy(i.enemy.p).addScaledVector(i.enemy.velocity,.41):$.copy(i.course),t!==e&&t.p.distanceToSquared(e.p)<740**2&&(D0.copy(e.off).applyQuaternion(t.q).add(t.p).addScaledVector(t.velocity,.65),$.lerp(D0,i.enemy?.67:.89));const n=i.id>=28,h=e.p.distanceToSquared(this.pilot.p)>(n?1150:3500)**2;h&&$.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&s>i.hold&&!h&&!n&&$.lerp(e.attack.p,t===e?.47:.26),$.x+=Math.sin(e.phase+s*.965)*51,$.y+=Math.cos(e.phase*.43+s*.76)*58,e.accel.subVectors($,e.p).setLength(n?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(h?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const c of this.craft){if(c===e||c.death)continue;const f=e.p.distanceToSquared(c.p);f<2809&&e.avoid.addScaledVector(Le.subVectors(e.p,c.p),Math.min(29,6520/(f+19))*(1-f/2809))}He.copy(e.p).addScaledVector(e.velocity,.71);for(const c of this.zones){if(c.p.distanceToSquared(He)>(c.reach+97)**2)continue;Ue.subVectors(He,c.p).applyQuaternion(c.inverse),Le.copy(c.radius).addScalar(82);const f=Ue.divide(Le).length();f<1.46&&(Ue.divide(Le).normalize().applyQuaternion(c.q),e.avoid.addScaledVector(Ue,Xt(1.46-f,0,1)*860))}const l=this.pilot.p.distanceTo(e.p);l<54&&s>.29&&e.avoid.addScaledVector(Ue.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-l)),s<i.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,o){if(e.death){if(e.death-=o,e.death>0)return;e.death=0;let r=this.ships[e.side?1:0];for(let n=0;n<27;n++){const h=this.ships[n];h.side===e.side&&h.p.distanceToSquared(this.pilot.p)<r.p.distanceToSquared(this.pilot.p)&&(r=h)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(r.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const i=this.time;(this.tick+e.id)%6===0&&this.steer(e,o),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(Le.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,o).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,o),Te.copy(e.velocity).normalize(),R0.crossVectors(Te,Zt).normalize();const t=Xt(R0.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(i*2+e.phase);if(e.bank+=(t-e.bank)*(1-Math.exp(-4.6*o)),F0.setFromRotationMatrix(E0.lookAt(Le.setScalar(0),Te,Zt)).multiply(P0.setFromAxisAngle(Jt,e.bank)),e.q.slerp(F0,1-Math.exp(-6*o)),i>=e.seek){let r=.21,n=null;for(const h of this.craft){if(h.side===e.side||h.death)continue;le.subVectors(h.p,e.p);const l=le.length();if(l>1360||l<23)continue;const c=Te.dot(le)/l-l*26e-5;c>r&&(n=h,r=c)}if(e.side&&!this.respawn&&i>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const h=Te.dot(le.subVectors(this.pilot.p,e.p).normalize());h>.68&&(h>r||e.id%9===4)&&(n=this.pilot)}e.attack=n,e.seek=i+this.rng(.34,.71)}const s=e.attack;if(s&&!s.death&&i>e.next){const r=s.p.distanceTo(e.p),n=s===this.pilot?29:19;$.copy(s.p).addScaledVector(s.velocity,r/1030),$.add(Le.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(n)),Te.dot(le.subVectors($,e.p).normalize())>.57&&this.pulse(e.p,e.side,$,e,!1),e.next=i+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let o=0;o<this.ships.length;o++){if(this.time<this.cooldowns[o])continue;const i=this.ships[o],t=this.ships[o>=16&&o<27?16+(o-16+1+Math.floor(e(0,5)))%11:(o+1+Math.floor(e(0,4))*2)%16];if(i.side===t.side){this.cooldowns[o]+=1;continue}const s=i.side?112:80,r=He.set(e(-s,s),i.side?55:48,e(-280,280)).applyMatrix4(i.transform),n=this.craft[Math.floor(e(0,this.craft.length))];if(o<16&&i.side!==n.side&&!n.death&&n.p.distanceToSquared(r)<1800**2)this.pulse(r,i.side,$.copy(n.p).addScaledVector(n.velocity,.52),i,!1);else{const h=$.set(e(-77,77),t.side?55:48,e(-291,272)).applyMatrix4(t.transform);this.pulse(r,i.side,h,i,!0)}this.cooldowns[o]=this.time+(o<10?e(.51,1.49):o<27?e(1.27,2.48):e(3.3,5.8))}}select(){const e=this.pilot;Te.copy(Jt).applyQuaternion(e.q);let o=this.inheritMotion?.99978:.9958,i=-2;this.target=this.threat=null;for(const t of this.craft){if(t.death||!t.side)continue;le.subVectors(t.p,e.p);const s=le.length(),r=le.dot(Te)/Math.max(.01,s),n=r-22e-5*s;n>i&&(this.threat=t,i=n);const h=r-s*(this.inheritMotion?9e-8:19e-7)+(t===this.lock?this.inheritMotion?25e-5:.0012:0);if(s<1760&&h>o){if(this.obstruction&&this.obstruction(e.p,Ue.copy(le).normalize(),s)<s-5)continue;o=h,this.target=t}}this.lock=this.target}release(){const e=this.pilot;this.next=this.time+(this.inheritMotion?.172:.102);const o=this.fired++%2*2-1;He.set(5.07*o,-.28,-2).applyQuaternion(e.q).add(e.p);const i=this.target;if(!i)$.copy(e.p).addScaledVector(Te,600);else{$.copy(i.p),le.copy(i.velocity),this.inheritMotion&&le.sub(e.velocity);for(let t=0;t<2;t++)$.copy(i.p).addScaledVector(le,He.distanceTo($)/1610)}this.pulse(He,0,$,e,!1),this.flash=.068}impact(e,o){if(e.live=!1,o===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const i=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,i-this.shield)),this.shield=Math.max(0,this.shield-i),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(o.p,48,o.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),o.hp-=e.player?1.23:this.inheritMotion?.18:1,o.hp>0){this.burst(e.p,8,o.velocity,1);return}o.death=this.rng(4,8),this.burst(o.p,26,o.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,o){const i=Math.min(e.ttl,o);if(e.age+=i,e.ttl-=o,e.p.addScaledVector(e.velocity,i),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let t=null,s=1/0;for(let r=e.side?-1:0;r<this.craft.length;r++){const n=r<0?this.pilot:this.craft[r];if(n.side===e.side||n.death||n.p.distanceToSquared(e.p)>46**2)continue;le.subVectors(e.p,n.p),Vt.subVectors(e.velocity,n.velocity);const h=Xt(le.dot(Vt)/Math.max(.01,Vt.lengthSq()),0,i),l=e.player?this.inheritMotion?7.3:9.7:n===this.pilot?8:8.5;le.addScaledVector(Vt,-h).lengthSq()<l*l&&-h<s&&(s=-h,t=n)}t&&(e.p.addScaledVector(e.velocity,s),this.impact(e,t))}step(e,o){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const i of this.wings)(this.time>=i.retask||i.lead?.death)&&this.task(i);for(const i of this.craft)this.move(i,e);this.resolveSpacing?.(),this.barrage(),this.select(),o&&!this.respawn&&this.time>=this.next&&this.release();for(const i of this.pulses)i.live&&this.travel(i,e);for(const i of this.blasts)i.live&&(i.age+=e,i.p.addScaledVector(i.velocity,e),i.age>=i.ttl&&(i.live=!1))}}const q0=new _,ki=new qt(0,0,0,"YXZ"),zi=new H,W0=new H,ft=x(),O0=x(),e0=x(),H0=x(),t0=x(),{smoothstep:U0,lerp:pt}=Q,tt=a=>Math.atan2(Math.sin(a),Math.cos(a));class Ai{constructor(e,o,i){this.route=e,this.actor=o,this.s=this.dx=this.dy=this.x=this.y=this.pitch=this.yaw=0,this.frame=e.sample(0,h0()),this.next=h0(),this.speed=e.speed(0,this.frame.h),o.p.copy(this.frame.p),o.q.setFromRotationMatrix(q0.lookAt(o.p,this.nextAt(200),this.frame.up)),o.velocity.copy(this.frame.forward).multiplyScalar(this.speed),i.lever=1,i.throttle=.8,this.express(i)}nextAt(e){return this.route.sample(this.s+e,this.next).p}express(e){const{actor:o,route:i}=this;e.position.copy(o.p).applyQuaternion(i.rotation).add(i.origin),e.orientation.multiplyQuaternions(i.rotation,o.q),e.velocity.copy(o.velocity).applyQuaternion(i.rotation),e.world.contact(e)}step(e,o,i){const{actor:t,frame:s,route:r}=this,n=fo(e,i,o),h=Number(i.boost&&!i.brake&&!e.drifting);e.jolt*=Math.exp(-5*o),e.kick=e.kick*Math.exp(-5.6*o)+Math.max(0,h-e.boost)*o*15,e.boost+=(h-e.boost)*oe(h?7.1:5.8,o);const l=r.speed(this.s,s.h),c=U0(s.h,600,3800),f=pt(1.46,1.72,c),d=l*pt(n,f,e.boost),u=this.speed;e.drifting?s.h<22e3&&(this.speed-=Math.max(0,this.speed-l*f)*oe(2.3,o)):this.speed+=(d-this.speed)*oe(i.brake?4.6:h?2.3:1.95,o),this.speed<.1&&(this.speed=0),O0.copy(t.p),this.s+=this.speed*o,r.sample(this.s,s);const v=pt(156,246,c),p=pt(93,166,c);if(e.drifting)t0.copy(t.p).addScaledVector(t.velocity,o).sub(s.p),this.dx=t0.dot(s.right)-this.x,this.dy=t0.dot(s.up)-this.y,this.dx/=o,this.dy/=o;else{const A=W(-i.yaw*1.55+i.x,-1,1),F=W(i.pitch*1.55+i.y,-1,1),L=W(this.speed/300,0,1);this.dx+=((v*A-this.x)*1.28*L-this.dx)*oe(3.65,o),this.dy+=((p*F-this.y)*1.35*L-this.dy)*oe(3.65,o)}this.x=W(this.x+this.dx*o,-Math.min(s.port,v),Math.min(s.starboard,v)),this.y=W(this.y+this.dy*o,-Math.min(p,Math.max(30,s.h-74),48+c*p),p),t.p.copy(s.p).addScaledVector(s.right,this.x).addScaledVector(s.up,this.y),t.velocity.subVectors(t.p,O0).divideScalar(o);const g=pt(285,465,c);e0.subVectors(this.nextAt(g),s.p).normalize();const m=this.next.forward.dot(s.right);H0.copy(s.right),e0.addScaledVector(H0,-this.x/940).addScaledVector(s.up,-this.y/900).normalize();const b=W(-m*1.92+i.yaw*(1.02+.3*c)-i.x*.36,-1.22,1.22),y=i.roll?i.roll*2.85:W(tt(b-e.bank)*4.4,-3.42,3.42);e.spin.z+=(y-e.spin.z)*oe(10.4,o),e.bank=tt(e.bank+e.spin.z*o);const w=this.yaw,M=this.pitch;if(e.drifting)this.yaw=tt(this.yaw+i.yaw*o*2.18),this.pitch=W(this.pitch+i.pitch*o*1.95,-1.42,1.42);else{const A=oe(8.2,o);this.yaw=tt(this.yaw+W(tt(i.yaw*.79-this.yaw)*A,-3.6*o,3.6*o)),this.pitch+=W((i.pitch*.63-this.pitch)*A,-3.2*o,3.2*o)}ft.set((this.pitch-M)/o,tt(this.yaw-w)/o-m*this.speed/g,y),e.angular.subVectors(ft,e.spin).clampScalar(-1,1),e.spin.lerp(ft,oe(6,o)),W0.setFromRotationMatrix(q0.lookAt(ft.setScalar(0),e0,s.up)),t.q.copy(W0).multiply(zi.setFromEuler(ki.set(this.pitch,this.yaw,e.bank))),this.express(e),e.drag=Math.max(0,(u-this.speed)/o);const S=Math.min(1,Math.sqrt(e.air)*(this.speed/3290)**3*6);e.heat+=(S-e.heat)*oe(S>e.heat?1.65:.4,o);const z=e.drifting?0:W(.83*n+.24*e.boost+.15*U0(this.speed,800,2e3)+(this.speed-u)/(o*1e3),0,1.2);e.throttle+=(z-e.throttle)*oe(7,o),e.vector.lerp(ft.set(this.dx/170,this.dy/145,(u-this.speed)/(o*290)).clampScalar(-1,1),oe(8,o))}}const{sin:K,cos:ut}=Math,{lerp:mt,smoothstep:Re,clamp:Tt}=Q,X=x(),o0=x(),B0=x(),i0=x(),N0=x(),s0=x(),_0=new _,K0=new H,Li=new H,Vi=x(0,0,-1),Q0=48;class Ti extends Si{constructor(e,o,i,t){super(o,t,!1),this.route=e,this.data=i.world.data,this.ground=b0(),this.driver=new Ai(e,this.pilot,i),this.inheritMotion=!0,this.lead=1160,this.gapRate=0,this.point=h0(),this.rng=Me(958142),this.enemies=Q0*2,this.phase="ORBITAL PURSUIT",this.complete=!1,this.distance=0,this.split=0;for(let s=0;s<5;s++){const r=+(s<2),n=r?Q0:s===2?6:10;for(let h=0;h<n;h++){const l=this.rng(0,de),c=(h+this.rng(-.34,.34))/n,f={id:this.craft.length,group:s,side:r,slot:h,rank:c,phase:l,hp:3,death:0,p:x(),velocity:x(),q:new H,bank:0,dev:x(),dv:x(),avoid:x(),stream:x(),last:x(),sight:x(),depth:0,next:this.rng(.18,r?22:3.8),r:this.rng(.5,1.15)};this.craft.push(f),this.form(f,0),f.p.copy(f.stream),f.velocity.copy(this.point.forward).multiplyScalar(this.driver.speed),f.q.setFromRotationMatrix(_0.lookAt(X.setScalar(0),f.velocity,this.point.up))}}for(let s=0;s<14;s++){const r=o[s],n=this.burst(X.set(this.rng(-100,100),54,this.rng(-212,180)).applyMatrix4(r.transform),this.rng(39,124));n.age=this.rng(.1,1.44)}for(let s=0;s<5;s++)this.resolveSpacing();this.select()}form(e,o){const{rank:i,group:t,slot:s,phase:r}=e,n=this.high??1,h=.62+.38*n;let l,c,f;if(e.side){const b=t===0?-1:1,y=o-2.65*i,w=y*.51+t*.59,M=(s%4-1.5)/1.5,S=s*2.39996+t*1.1+y*.41+K(y*.26+i*4),z=(.72+.28*K(i*Math.PI))*e.r,A=this.lead+b*(48+n*42)*K(.32*o+.88),F=Math.min(A-104,319+n*109);f=A+(1-2*i)*F+19*K(r+y);const L=mt(.46,1.19,Re(f,65,705)),D=K(w+.14)*102+K(5.7*i-.67*y)*56,V=b*(158+78*ut(y*.62+t*.57)+this.split*235),ee=131*ut(S)*z+M*73+29*K(7*i+y*.53);l=L*(V+D+ee),c=L*(b*(73*K(y*.62+.97)+24)+42*K(w*1.36+2.4*i)+100*K(S)*z+34*K(r+.47*y)+this.split*b*97),c+=L*(1-n)*69}else if(t===2){const b=s%2?1:-1,y=Math.floor(s/2),w=Re(K(o*.43+s*1.78-1),.28,1)*Re(o,1,6);l=b*(26+y*27+9*K(o*.81+y)+w*58),c=(y===2?-16:6)+K(o*.93+s*2.1)*7+w*27,f=20+y*49+9*K(o*.78+s*.35)+w*140}else{const b=t===3?-1:1,y=o-1.85*i+.6*t,w=1-Re(o,1,9);l=h*b*(134+70*ut(y*.55)+48*K(4*i+y)+w*(220+120*i)+20*ut(r+y)),c=h*(b*(68*ut(y*.74)+88*w)+28*K(r+y*.68)+26),f=130+this.lead*.37-240*i+65*K(y*.67)+w*114}const d=this.route.sample(this.distance+f,this.point),u=Re(d.h,140,600),v=mt(238,350,u),p=mt(Math.min(81,d.h-65),241,u);c=c<0?p*Math.tanh(c/p):v*Math.tanh(c/v);const g=l<0?d.port:d.starboard,m=g*.73;Math.abs(l)>m&&(l=Math.sign(l)*(m+Math.tanh((Math.abs(l)-m)/(g-m))*(g-m))),e.stream.copy(d.p).addScaledVector(d.right,l).addScaledVector(d.up,c)}separate(e){const o=e.avoid.setScalar(0);for(const t of this.craft){if(e===t||t.death)continue;const s=e.p.distanceToSquared(t.p);if(e.depth>t.depth&&(e.side||!t.side)){const n=e.sight.distanceToSquared(t.sight);if(n<.095*.095){const h=Math.sqrt(n),l=Tt(33/Math.max(100,t.depth),.042,.095);h<l&&o.addScaledVector(X.subVectors(e.sight,t.sight),260*(1-h/l)/Math.max(.004,h))}}if(s>6724)continue;const r=Math.max(.01,Math.sqrt(s));if(r<54){X.subVectors(e.p,t.p).divideScalar(r);const n=Tt(B0.subVectors(t.velocity,e.velocity).dot(X),0,138);o.addScaledVector(X,(54-r)*(8.1+.163*n))}e.group===t.group&&(o.addScaledVector(X.subVectors(t.dv,e.dv),.33),o.addScaledVector(X.subVectors(t.dev,e.dev),.41))}const i=e.p.distanceTo(this.pilot.p);i<28&&o.addScaledVector(X.subVectors(e.p,this.pilot.p),460/Math.max(i,.1)-460/28),o.clampLength(0,412)}move(e,o){if(e.death)return;(this.tick+e.id)%5===0&&this.separate(e),this.form(e,this.time);const i=this.point;if(e.dv.addScaledVector(e.avoid,o).addScaledVector(e.dev,-5.5*o).multiplyScalar(Math.exp(-5.65*o)),e.dev.addScaledVector(e.dv,o).clampLength(0,32),N0.copy(e.p),e.p.copy(e.stream).add(e.dev),i.h<600){const r=x0(X.copy(e.p).applyQuaternion(this.route.rotation).add(this.route.origin),this.ground),n=so(this.data,r.x,r.y),h=r.height-Math.max(0,n)-mt(29,51,Re(n,-6,14));h<40&&e.p.addScaledVector(i.up,h<=-40?-h:(40-h)**2/160)}e.last.copy(e.velocity),e.velocity.subVectors(e.p,N0).divideScalar(o),i0.copy(e.velocity).addScaledVector(i.forward,Math.max(0,165-this.driver.speed)).normalize();const t=X.subVectors(e.velocity,e.last).dot(i.right)/o,s=Tt(.008*t+.16*K(1.72*this.time+e.phase),-1.26,1.26);e.bank+=(s-e.bank)*oe(4.6,o),K0.setFromRotationMatrix(_0.lookAt(X.setScalar(0),i0,i.up)).multiply(Li.setFromAxisAngle(Vi,e.bank)),e.q.slerp(K0,oe(8.6,o)),this.time>e.next&&this.volley(e)}resolveSpacing(){for(const e of this.craft)if(!e.death)for(let o=-1;o<e.id;o++){const i=o<0?this.pilot:this.craft[o];if(i.death)continue;const t=e.p.distanceToSquared(i.p);if(t>=289)continue;const s=Math.sqrt(t);X.subVectors(e.p,i.p).multiplyScalar((17-s)/Math.max(.01,s*(o<0?1:2))),e.p.add(X),e.dev.add(X),o>=0&&(i.p.sub(X),i.dev.sub(X))}}volley(e){if(e.next=this.time+(e.side?this.rng(17,31):this.rng(1.26,3.2)),e.side&&e.rank<.53)return;let o=null,i=1e6;if(e.side&&this.rng()<.24)o=this.pilot;else for(const r of this.craft){if(e.side===r.side||r.death)continue;o0.subVectors(r.p,e.p);const n=o0.length();if(n<50||n>1350)continue;const h=o0.dot(i0)/n;if(!e.side&&h<.68)continue;const l=(n+(1-h)*390)*this.rng(.56,1.5);l<i&&(o=r,i=l)}if(!o)return;const t=e.p.distanceTo(o.p),s=e.side?22:27;s0.copy(o.p).addScaledVector(B0.subVectors(o.velocity,e.velocity),t/1030),s0.add(X.set(this.rng(-s,s),this.rng(-s,s),this.rng(-s,s))),this.pulse(e.p,e.side,s0,e,!1)}barrage(){this.distance<10500&&this.time<18&&super.barrage()}impact(e,o){super.impact(e,o),o.side&&o.death&&this.enemies--}advance(e,o,i){if(this.complete)return;this.driver.step(e,o,i),this.distance=this.driver.s;const t=this.driver.frame.h;this.high=Re(t,590,4600),this.distance>19e3&&(this.obstruction=null);const r=this.driver.speed/this.route.speed(this.distance,t),n=mt(535,728,this.high)+372*(1-Re(this.distance,0,4050))+Tt(1-r,-.6,1)*(284+this.high*154)+76*K(this.time*.55+.94);this.gapRate+=((n-this.lead)*2.6-this.gapRate*3.2)*o,this.lead+=this.gapRate*o,this.split=Re(this.distance,this.route.finish-3100,this.route.finish),this.phase=this.split>0?"BREAKAWAY":t<650?"CANYON RUN":t<5500?"LOW APPROACH":t<29800?"ATMOSPHERIC ENTRY":this.distance<11150?"ORBITAL PURSUIT":"TRANSFER BURN";for(const h of this.craft)h.death||(h.depth=h.sight.subVectors(h.p,this.pilot.p).length(),h.sight.multiplyScalar(1/Math.max(1,h.depth)));super.step(o,i.firing),this.complete=this.distance>=this.route.finish||!this.enemies}}function Ri(){const a=document.querySelector("#scope"),e=a.getContext("2d"),o=x(),i=x(),t=[];return(s,r,n)=>{if(a.hidden=!s,!s||a.parentElement.hidden)return;const h=innerWidth,l=innerHeight,c=Math.min(1.6,devicePixelRatio);(a.width!==Math.round(h*c)||a.height!==Math.round(l*c))&&(a.width=Math.round(h*c),a.height=Math.round(l*c)),e.setTransform(c,0,0,c,0,0),e.clearRect(0,0,h,l);const f=g=>{o.copy(g).applyMatrix4(r.matrixWorld).applyMatrix4(n.matrixWorldInverse);const m=o.z<-.2;return o.applyMatrix4(n.projectionMatrix),o.set((o.x+1)*h*.5,(1-o.y)*l*.5,o.z),m},d=s.pilot;if(s.damage>0){const g=e.createRadialGradient(h*.5,l*.5,0,h*.5,l*.5,h*.55);g.addColorStop(0,"#ec431000"),g.addColorStop(1,"rgba(255,68,15,"+s.damage*.52+")"),e.fillStyle=g,e.fillRect(0,0,h,l)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,t.length=0;for(const g of s.craft)!g.side||g.death||(g.range=d.p.distanceTo(g.p),g.range<1680&&f(g.p)&&o.x>21&&o.x<h-21&&o.y>52&&o.y<l-68&&(g.x=o.x,g.y=o.y,t.push(g)));t.sort((g,m)=>g===s.target?-1:m===s.target?1:g.range-m.range);for(let g=0;g<Math.min(t.length,3);g++){const m=t[g],b=m.x,y=m.y,w=Math.min(42,Math.max(10,l*9/(25+m.range)));e.beginPath(),m===s.target?(e.strokeStyle=e.fillStyle=s.hit>0?"#fff5ca":"#ffac74",e.moveTo(b,y-w),e.lineTo(b+w,y),e.lineTo(b,y+w),e.lineTo(b-w,y),e.closePath(),e.fillText(Math.round(m.range)+" M",b,y+w+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(b-4,y-w-4),e.lineTo(b,y-w),e.lineTo(b+4,y-w-4)),e.stroke()}if(!t.length&&s.threat){i.copy(s.threat.p).applyMatrix4(r.matrixWorld).applyMatrix4(n.matrixWorldInverse);const g=Math.atan2(-i.y,i.x),m=h*.5+Math.cos(g)*Math.min(l*.32,h*.39),b=l*.5+Math.sin(g)*l*.32;e.save(),e.translate(m,b),e.rotate(g),e.strokeStyle="#ff8f71",e.beginPath(),e.moveTo(-5,-6),e.lineTo(3,0),e.lineTo(-5,6),e.stroke(),e.restore()}const u=s.respawn?"RELAUNCH  "+Math.ceil(s.respawn):s.time-s.lastKill<.89?"INTERCEPT  +1":"";u&&(e.fillStyle="#ffe6b7",e.fillText(u,h/2,l*.18));const v=h<700?87:34,p=h/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",p,v+1),e.fillText("HULL",p,v+17);for(const[g,m]of[s.shield,d.hp].entries())e.fillStyle="#111922c0",e.fillRect(p+35,v-5+g*16,87,4),e.fillStyle=g===1?"#eee1c9":"#93d7f3",e.fillRect(p+35,v-5+g*16,m*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(s.eliminations).padStart(2,"0"),p+136,v+10)}}function Xi(a,e,o,i,t,s,r,n){const h=new yt,l=x(),c=x(),f=Ri();let d,u,v,p,g,m=!1;function b(){if(p??=wi(s.world.data),Yo(s,mo),s.battle=!0,s.world.survey(s),l.copy(p.origin),h.quaternion.copy(p.rotation),!v){u=Mi();const S=s.light.clone().applyQuaternion(p.inverse);v=fi(h,e,o,i,t,u,S,n),g=mi(h,o.noise.value,u),a.add(h)}d=new Ti(p,u,s,v.clearance.obstruction),m=!0,h.visible=!0,document.body.classList.add("battle")}function y(S,z){const A=d.fired,F=d.eliminations,L=d.damage;d.advance(s,S,z),d.fired!==A&&r.event("pulse"),F!==d.eliminations&&r.event("break"),d.damage>L&&(s.jolt=.55,r.event("impact"))}function w(S){if(!s.battle){m&&(m=h.visible=!1,document.body.classList.remove("battle"),o.shared.flashLight.value.w=o.shared.ionLight.value.w=0,o.shared.occlusion.value=1,f(null));return}if(h.position.subVectors(l,s.position),h.updateMatrixWorld(),d.distance<19e3){const z=d.pilot.p;c.copy(S.position).applyQuaternion(p.inverse).add(z),v.clearance.clip(z,c),S.position.subVectors(c,z).applyQuaternion(h.quaternion),S.updateMatrixWorld()}v.update(d,S),g(d),f(d,h,S)}function M(){return s.battle?{battle:{time:d.time,phase:d.phase,distance:d.distance,remaining:d.enemies,complete:d.complete,throttle:s.lever,drift:s.drifting,boost:s.boost,eliminations:d.eliminations,fired:d.fired,hits:d.streak,shield:d.shield,hull:d.pilot.hp,lost:d.lost,ships:u.length,fighters:d.craft.filter(S=>!S.death).length,bank:s.bank,tally:d.tally.slice()}}:{}}return{start:b,step:y,update:w,stats:M,get readout(){return d}}}export{Ki as A,_i as B,Ni as C,Bi as D,Yo as E,Ci as F,vi as G,vt as H,l0 as I,Mt as J,Wi as K,Pi as L,Ii as M,Oi as N,gi as O,Ut as P,Hi as Q,ji as R,qi as S,de as T,Yi as U,ei as V,Gi as W,Xi as X,Pe as a,b0 as b,W as c,Uo as d,We as e,Ze as f,Ct as g,St as h,be as i,$o as j,_o as k,x0 as l,S0 as m,Ko as n,No as o,Qo as p,Ne as q,Me as r,oe as s,so as t,Ht as u,x as v,ze as w,Qi as x,Ui as y,$i as z};
