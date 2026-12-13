import{f as vo,C as ht,M as G,cf as Y0,cg as U,h as bo,i as Vt,az as c0,k as Lt,ch as p0,g as u0,u as m0,ap as g0,ar as v0,z as dt,a as b0,aU as x0,P as $0,c5 as Pt,D as nt,ci as Mt,x as y0,ai as Ut,L as G0,K as Ot,av as X0,V as l0,cj as Q,ck as xo,O as yo,d as wo,cl as Mo,S as So,cm as h0,cn as St,co as Z0,cp as Ct,cq as J0,F as ko,aM as zo,cr as Ao,bD as Lo,bH as Vo,o as S0}from"./three-core-CmoJGPX_.js";import"./three-renderer-CRuQcCaw.js";import{M as To}from"./spatial-index-ChgIIGW7.js";const de=2*Math.PI,x=(o=0,e=0,a=0)=>new vo(o,e,a);function Me(o){return(e=0,a=1)=>(o=Math.imul(1664525,o)+1013904223>>>0,e+(a-e)*o/4294967296)}const Qt=new Map;function d0(o){return o.isColor?o:(Qt.has(o)||Qt.set(o,new ht(o)),Qt.get(o))}const Ht=(o,e)=>d0(o).clone().multiplyScalar(e),Ro=x(1,1,1),Do=x(0,0,1),k0=o=>o.isQuaternion?o:new U().setFromEuler(new p0(...o)),Eo=x(),Fo=x(),ge=x(),Ie=x();class Bt{constructor(e=1,a=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new G,this.tile=e,this.rand=Me(a)}at(e,a,i,t,s){const r=this.m;this.m=r.clone().multiply(new G().compose(x(e,a,i),k0(t),Ro)),s(),this.m=r}face(e,a,i,t){const s=e[0],r=e[1],n=e[2],l=d0(a);ge.crossVectors(Eo.subVectors(r,s),Fo.subVectors(n,s)).normalize();const h=Math.abs(ge.x),c=Math.abs(ge.y),d=Math.abs(ge.z),f=h>c&&h>d?"z":"x",u=c>h&&c>d?"z":"y";ge.transformDirection(this.m);const g=this.p.length/3,p=t?t[0]:this.rand(),v=t?t[1]:this.rand();for(let m=0;m<e.length;m++){const b=e[m];Ie.copy(b).applyMatrix4(this.m),this.p.push(Ie.x,Ie.y,Ie.z),this.n.push(ge.x,ge.y,ge.z),this.c.push(l.r,l.g,l.b),i?this.uv.push(...i[m]):this.uv.push(p+b[f]/this.tile,v+b[u]/this.tile),m>1&&this.idx.push(g,g+m-1,g+m)}}box(e,a,i,t,s,r,n,l){const h=e-t/2,c=e+t/2,d=a-s/2,f=a+s/2,u=i-r/2,g=i+r/2,p=x(h,d,u),v=x(c,d,u),m=x(h,f,u),b=x(c,f,u),y=x(h,d,g),w=x(c,d,g),M=x(h,f,g),k=x(c,f,g);if(l){const z=k0(l),A=x(e,a,i);for(const L of[p,v,m,b,y,w,M,k])L.sub(A).applyQuaternion(z).add(A)}this.blocks.push(this.p.length/3),this.face([p,m,b,v],n),this.face([y,w,k,M],n),this.face([M,k,b,m],n),this.face([p,v,w,y],n),this.face([p,y,M,m],n),this.face([v,b,k,w],n)}skin(e,a,i=!0){const t=e[0].length,s=Array.from({length:t},()=>[this.rand(),this.rand()]);for(let r=1;r<e.length;r++){const n=e[r],l=e[r-1];for(let h=0;h<t;h++){const c=(h+1)%t;this.face([l[h],l[c],n[c],n[h]],typeof a=="function"?a(r-1,h):a,null,s[h])}}i&&(this.face([...e[0]].reverse(),typeof a=="function"?a(0,-1):a),this.face(e.at(-1),typeof a=="function"?a(e.length-2,-1):a))}hull(e,a,i=!0){this.skin(e.map(([t,s,r,n,l=.28,h=0])=>{const c=Math.min((n-r)*.42,s*l),d=s*(1-l);return[x(h+s,r+c,t),x(h+s,n-c,t),x(h+d,n,t),x(h-d,n,t),x(h-s,n-c,t),x(h-s,r+c,t),x(h-d,r,t),x(h+d,r,t)]}),a,i)}surface(e,a,i=!0,t=!0,s=.64,r){const n=e[0].length,l=t?n:n-1,h=this.rand(),c=this.rand(),d=[],f=e.map((p,v)=>{let m=0;const b=[];for(let y=0;y<=l;y++){const w=p[y%n];y&&(m+=w.distanceTo(p[y-1]));const M=v?d[v-1][y][1]+w.distanceTo(e[v-1][y%n])/this.tile:c;b.push(r?r(v,y):[h+m/this.tile,M])}return d.push(b),p.map((y,w)=>{const M=p[(w+1)%n],k=p[(w+n-1)%n];return!t&&w===0?M.clone().sub(y).normalize():!t&&w===n-1?y.clone().sub(k).normalize():M.clone().sub(y).normalize().add(y.clone().sub(k).normalize()).normalize()})}),u=e.slice(1).map((p,v)=>p.map((m,b)=>m.clone().sub(e[v][b]).normalize())),g=(p,v,m,b)=>{const y=v%n,w=u[m][y],M=u[2*p-m-1]?.[y],k=M&&w.dot(M)>s?w.clone().add(M):w;return ge.crossVectors(f[p][y],k).transformDirection(this.m),Ie.copy(e[p][y]).applyMatrix4(this.m),this.p.push(Ie.x,Ie.y,Ie.z),this.n.push(ge.x,ge.y,ge.z),this.c.push(b.r,b.g,b.b),this.uv.push(...d[p][v]),this.p.length/3-1};for(let p=0;p<e.length-1;p++){let v,m,b;for(let y=0;y<l;y++){const w=typeof a=="function"?a(p,y):a;if(w===null){b=null;continue}const M=d0(w);b!==M&&(v=g(p,y,p,M),m=g(p+1,y,p,M));const k=g(p,y+1,p,M),z=g(p+1,y+1,p,M);this.idx.push(v,k,z,v,z,m),b=M,v=k,m=z}}i&&t&&(this.face(e[0].slice().reverse(),typeof a=="function"?a(0,-1):a),this.face(e.at(-1),typeof a=="function"?a(e.length-2,-1):a))}fair(e,a,i=.64,t=24,s=2,r=!0){const n=e.map(([f,u,g,p,v,m=0])=>[f,u,g,p,m]),l=f=>Math.sign(f)*Math.pow(Math.abs(f)<1e-8?0:Math.abs(f),i),h=(f,u)=>(n[f+1][u]-n[f][u])/(n[f+1][0]-n[f][0]),c=(f,u)=>{if(f===0)return h(0,u);if(f===n.length-1)return h(f-1,u);const g=h(f-1,u),p=h(f,u);return g*p>0?2*g*p/(g+p):0},d=[];for(let f=0;f<n.length-1;f++){const u=n[f],g=n[f+1];for(let p=0;p<s+(f===n.length-2?1:0);p++){const v=p/s,m=v*v*(3-2*v),b=v*(1-v)*(g[0]-u[0]),[y,w,M,k,z]=u.map((A,L)=>A+(g[L]-A)*m+b*((1-v)*c(f,L)-v*c(f+1,L)));d.push(Array.from({length:t},(A,L)=>{const V=de*L/t;return x(z+w*l(Math.cos(V)),(M+k+(k-M)*l(Math.sin(V)))*.5,y)}))}}this.surface(d,typeof a=="function"?(f,u)=>a(Math.floor(f/s),u<0?-1:Math.round((u+.5)*8/t)%8):a,r)}barrel(e,a,i,t,s=32,r=!1){this.surface(i.map(([n,l,h=l])=>Array.from({length:s},(c,d)=>{const f=de*d/s;return x(e+l*Math.cos(f),a+h*Math.sin(f),n)})),t,r,!0,.9)}hose(e,a,i,t=6,s=e.length*2){const r=new Y0(e.map(h=>x(...h))),n=r.computeFrenetFrames(s,!1),l=r.getSpacedPoints(s).map((h,c)=>Array.from({length:t},(d,f)=>{const u=de*f/t;return h.clone().addScaledVector(n.normals[c],a*Math.cos(u)).addScaledVector(n.binormals[c],a*Math.sin(u))}));this.surface(l,i,!1)}lathe(e,a,i,t,s=16,r=!0){this.skin(i.map(([n,l,h=l])=>Array.from({length:s},(c,d)=>{const f=(d+.5)*de/s;return x(e+l*Math.cos(f),a+h*Math.sin(f),n)})),t,r)}tube(e,a,i,t,s,r,n=12,l){l?this.at(e,a,i,l,()=>this.lathe(0,0,[[-s/2,t],[s/2,t]],r,n)):this.lathe(e,a,[[i-s/2,t],[i+s/2,t]],r,n)}beam(e,a,i,t,s=i,r=4){const n=x(...e),l=x(...a),h=n.clone().lerp(l,.5),c=n.distanceTo(l),d=new U().setFromUnitVectors(Do,l.sub(n).normalize());this.at(...h.toArray(),d,()=>{r===4?this.box(0,0,0,i,s,c,t):this.tube(0,0,0,i/2,c,t,r)})}plate(e,a,i,t,s=0){let r=0,n=0,l=0;for(let c=0;c<e.length;c++){const[d,f]=e[c],[u,g]=e[(c+1)%e.length];r+=d,n+=f,l+=d*g-f*u}r/=e.length,n/=e.length,l>0&&(e=e.slice().reverse());const h=(c,d=0)=>e.map(([f,u])=>x(f+(r-f)*d,c,u+(n-u)*d));s?this.skin([h(a,s),h(a+(i-a)*.28),h(i-(i-a)*.28),h(i,s)],t):this.skin([h(a),h(i)],t)}coat(e,a=1){const i=this.p.length/3;e(),this.coatings??=[],this.coatings.push([i,this.p.length/3,a])}mesh(e,a,i=!0){if(!this.idx.length)return;const t=new bo;if(t.setAttribute("position",new Vt(this.p,3)),a.userData.unlit||t.setAttribute("normal",new Vt(this.n,3)),t.setAttribute("color",new Vt(this.c,3)),this.coatings){const r=new Uint8Array(this.p.length/3);for(const[n,l,h]of this.coatings)r.fill(Math.round(h*255),n,l);t.setAttribute("coating",new c0(r,1,!0))}if(a.userData.unlit||t.setAttribute("uv",new Vt(this.uv,2)),this.blocks.length&&a.isShaderMaterial){const r=new Float32Array(4*this.p.length/3),n=(l,h)=>.5*x().fromArray(this.p,3*l).distanceTo(x().fromArray(this.p,3*h));for(const l of this.blocks)for(let h=l;h<l+24;h+=4){const c=n(h,h+1),d=n(h,h+3),f=Math.max(1e-4,Math.min(c*.36,d*.36,.0035*this.tile)),u=c/f,g=d/f;r.set([-u,-g,u,g,u,-g,u,g,u,g,u,g,-u,g,u,g],h*4)}t.setAttribute("seams",new c0(r,4))}t.setIndex(this.idx);const s=new Lt(t,a);return s.castShadow=i,t.computeBoundingSphere(),e.add(s),s}}function ja(...o){return(e,a,i,t,s)=>{const r=n=>n===o.length?s():o[n].at(e,a,i,t,()=>r(n+1));r(0)}}const _e={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function Po(o){const e=x(-.287,1.578,-3.193),a={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new G},readingClip:{value:new G},readingDepth:{value:null}};function i(s,r,n){const h=new u0(1280,1280,m0);h.compareFunction=o?g0:v0,h.minFilter=h.magFilter=dt;const c=new b0(1280,1280,{depthTexture:h,format:x0}),d=new $0(105,1,.09,2.32);d.position.copy(e),d.lookAt(0,.893,-3.934),d.updateMatrixWorld();const f=new Pt({colorWrite:!1,side:nt}),u=new Mt;for(const p of[...r,n])u.add(new Lt(p.geometry,f));const g=s.getRenderTarget();s.setRenderTarget(c),s.clear(),s.render(u,d),s.setRenderTarget(g),a.readingClip.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),a.readingDepth.value=h,f.dispose()}function t(s,r){a.reading.value=r,s.updateMatrix(),a.seatFromWorld.value.copy(s.matrix).invert()}return{prepare:i,follow:t,uniforms:a}}const Co=`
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
`;function jo(){const o=document.createElement("canvas"),e=1024,a=Me(29471);o.width=o.height=e;const i=o.getContext("2d"),t=(c,d,f,u,g,p,v=130,m=0)=>{if(i.fillStyle="rgb("+g+","+p+","+v+")",!m)return i.fillRect(c,d,f,u);i.beginPath(),i.roundRect(c,d,f,u,m),i.fill()},s=(c,d)=>{t(c-3,d-3,6,6,54,68,145,3),t(c-2,d-2,4,4,112,199,94,2),t(c-1,d-1,2,2,88,71,188,1)},r=(c,d,f,u)=>{t(c-1,d-2,f+2,u+4,87,107,112,5),t(c,d,f,u,111,201,140,4),t(c+2,d+2,f-4,u-4,132,241,91,3)};t(0,0,e,e,36,21,179);for(let c=0;c<2;c++)for(let d=0;d<4;d++){const f=d*256,u=c*512;t(f+1,u+2,254,508,60,136,119,3),t(f+3,u+5,250,502,91,203,102,6);const g=Math.floor(a(101,173));for(let p=0;p<2;p++)t(f+12+p*111,u+20,107,468,92,Math.floor(a(170,211)),g,6);r(f+117,u+19,9,473),r(f+14,u+16,9,479),r(f+217,u+16,9,474);for(const p of[48,98,391,462])r(f+12,u+p,214,10);t(f+229,u+8,19,490,82,174,152,4);for(let p=14;p<502;p+=36)for(let v of[8,239])s(f+v,u+p);for(let p=22;p<220;p+=28)for(let v of[10,502])s(f+p,u+v);(d+c)%3!==2&&(t(f+46,u+65,57,21,63,21,185,2),t(f+49,u+67,51,15,67,59,127),t(f+52,u+70,44,3,65,146));for(let p=0;p<4;p++){const v=f+(p%2?205:38),m=u+(p>1?373:134);t(v-5,m-5,10,10,65,27,115,5),s(v,m)}if(d===2||c===0)for(let p=0;p<13;p++)t(f+41+5*p,u+411,3,a(7,23),89,65,154)}const n=i.getImageData(0,0,e,e).data,l=new Uint8ClampedArray(n.length);for(let c=0;c<e;c++)for(let d=0;d<e;d++){const f=4*(d+e*c),u=n[4*((d+1023)%e+e*c)]-n[4*((d+1)%e+e*c)],g=n[4*(d+e*((c+1023)%e))]-n[4*(d+e*((c+1)%e))];l[f]=128+u*1.93,l[f+1]=128+g*1.93,l[f+2]=n[f+1],l[f+3]=n[f+2]+.63*(Math.abs(u)+Math.abs(g))}const h=new y0(new Uint8Array(l.buffer),e,e);return h.generateMipmaps=!0,h.wrapS=h.wrapT=Ut,h.minFilter=G0,h.magFilter=dt,h.anisotropy=4,h.needsUpdate=!0,h}function qa(o,e,a,i,t,s,r=16){const n=r*5,l=Array.from({length:2*s+1},(c,d)=>{const f=a+(i-a)*d/(2*s);return Array.from({length:n},(u,g)=>{const p=g*de/n,v=e+.009*(d%2)-.005*(g%5===0);return x(Math.cos(p)*v,Math.sin(p)*v,f)})}),h=Array.from({length:s*r},(c,d)=>Ht(t,.952+.065*Math.cos(152*d)));o.surface(l,(c,d)=>h[Math.floor(c/2)*r+Math.floor(d/5)],!1,!0,.64,(c,d)=>[d/20,c/4])}function Wa(o,e,a,i,t,s,r=!1,n=1){const l=new ht(n,r?1:0,e*.819),h=40,c=(f,u)=>{const g=[],p=[];for(let v=0;v<h;v++){const m=Math.cos(de*v/h)*f,b=Math.sin(de*v/h)*f;p.push(x(e+t*m,a+t*b,i-s*u)),g.push([m,b])}return{points:p,uv:g}};let d=c(1,0);for(const[f,u]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const g=c(f,u);for(let p=0;p<h;p++){const v=(p+1)%h;o.face([d.points[p],d.points[v],g.points[v],g.points[p]],l,[d.uv[p],d.uv[v],g.uv[v],g.uv[p]])}d=g}o.face(d.points,l,d.uv)}function qo(o,e){return new Ot({uniforms:{noise:{value:o},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const We=x(.236,.204,-1).normalize(),kt=x(.27,-.7,-.66).normalize(),f0=We.dot(kt)+.014;function eo(o,e){const a=new y0(o,e,e);return a.wrapS=a.wrapT=Ut,a.generateMipmaps=!0,a.minFilter=xo,a.magFilter=dt,a.needsUpdate=!0,a}function Ua(){const o=Me(1649),e=512,a=new Uint8Array(e*e*4);for(let i=0;i<4;i++){let t=1,s=0;const r=new Float32Array(e*e);for(let n=i===3?64:8;n<=e;n*=2){const l=Float32Array.from({length:n*n},()=>o());for(let h=0,c=0;h<e;h++){const d=h*n/e,f=Math.floor(d),u=(f+1)%n*n,g=d-f,p=g*g*(3-2*g);for(let v=0;v<e;v++,c++){const m=v*n/e,b=Math.floor(m),y=(b+1)%n,w=m-b,M=w*w*(3-2*w);r[c]+=t*((1-p)*(l[b+f*n]*(1-M)+l[y+f*n]*M)+p*(l[b+u]*(1-M)+l[y+u]*M))}}s+=t,t*=i===3?.91:.62}for(let n=0;n<r.length;n++)a[4*n+i]=Math.min(255,Math.max(0,128+400*(r[n]/s-.5)))}return eo(a,e)}function Wo(){const e=document.createElement("canvas");e.width=e.height=1536;const a=e.getContext("2d",{willReadFrequently:!0}),i=Me(901);function t(h,c,d,f,u){a.fillStyle="rgb("+u+","+u+","+u+")",a.fillRect(h,c,d,f)}t(0,0,1536,1536,52);function s(h,c,d,f){if(d>335||f>390||d*f>36e3||d*f>13e3&&i()<.33){if(d>f*i(.7,1.3)){let g=Math.floor(d*i(.33,.67));s(h,c,g,f),s(h+g,c,d-g,f)}else{let g=Math.floor(f*i(.32,.66));s(h,c,d,g),s(h,c+g,d,f-g)}return}const u=i(171,234);if(t(h+2,c+2,d-3,f-3,247),t(h+3,c+3,d-4,f-4,u),i()<.55){const g=i()>.5?5:d-7;for(let p=7;p<f-4;p+=i(16,37))t(h+g,c+p,2,3,78),t(h+g,c+p+2,2,1,255)}if(i()<.27&&f>64&&d>47){let g=h+i(7,d-41),p=c+i(8,f-49);if(t(g,p,32,41,106),t(g+2,p+2,28,37,u),i()<.56)for(let v=4;v<36;v+=4)t(g+4,p+v,24,2,41);else t(g+4,p+5,14,3,75),t(g+4,p+10,6,2,84)}if(i()<.44){let g=h+i(4,d-20),p=c+i(4,f-23);t(g,p,13,4,60);for(let v=0;v<5;v++)t(g,p+7+v*2,i(6,18),.8,90)}for(let g=0;g<6;g++)t(h+i(4,d-5),c+i(5,f-5),i(.5,4),i(4,22),u*i(.8,1.1))}s(0,0,1536,1536);for(let h=0;h<6200;h++){const c=i(0,1536),d=i(0,1536),f=i(1,36);a.strokeStyle=i()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",a.lineWidth=i(.45,1.4),a.beginPath(),a.moveTo(c,d),a.lineTo(c+i(-.32,.32)*f,d+f),a.stroke()}const r=a.getImageData(0,0,1536,1536).data,n=new Uint8Array(r.length);for(let h=0,c=0;h<1536;h++)for(let d=0;d<1536;d++,c+=4){const f=r[c],u=i(-1,1),g=r[d>0?c-4:c+4*1536-4]-r[d<1535?c+4:c-4*1536+4],p=r[h>0?c-4*1536:c+r.length-4*1536]-r[h<1535?c+4*1536:c-r.length+4*1536];n[c]=128+g*.337+u*4.5,n[c+1]=128+p*.337+u*4.5,n[c+2]=Math.min(255,Math.max(0,f+u*19)),n[c+3]=Math.min(255,(Math.abs(g)+Math.abs(p))*i(.08,1.15)+(i()<.007?173:0))}const l=eo(n,1536);return l.anisotropy=4,l}function qe(o,e,a,i){const t=new u0(o,o,m0);t.compareFunction=i?g0:v0,t.minFilter=t.magFilter=dt;const s=new b0(o,o,{depthTexture:t,format:x0}),r=new yo(-e,e,e,-e,.1,a),n=new G,l=new Pt({colorWrite:!1,side:wo});function h(c,d,f,u=We){r.position.copy(f).addScaledVector(u,a*.5),r.lookAt(f),r.updateMatrixWorld();const g=[];d.traverseVisible(p=>{!p.isMesh&&!p.isPoints&&!p.isSprite||(g.push([p,p.material]),p.castShadow?p.material=l:p.visible=!1)}),c.setRenderTarget(s),c.clear(),c.render(d,r),n.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),c.setRenderTarget(null);for(const[p,v]of g)p.visible=!0,p.material=v}return{map:t,matrix:n,draw:h}}const to=`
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
`,Uo=`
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
`,Oo=`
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
`;function Oa(o,e=4096,a=!1,i,t){const s=qe(2048,87,390,a),r=qe(1792,12.8,365,a),n=qe(e,2330,10500,a),l=qe(1024,11.5,44,a),h=qe(1024,1.45,28,a),c={value:h.map},d={value:h.matrix},f=x(),u=new U,g=qe(512,11.5,44,a),p=x(-283,229,-401),v=x(),m=new U,b=new U,y=(S,D,ne)=>{D.updateMatrix(),R.shipAxes.value.setFromMatrix4(D.matrix);const oe=D.position,Se=(_,me,ft,_t)=>{const pt=D.quaternion;if(!_.offset||_.interior!==ne||ft.angleTo(pt)>_t||_.light.dot(me)<.99997)_.interior=ne,_===h&&f.set(0,1.165,-3.48).applyQuaternion(pt).add(oe),_.draw(S,D,_===h?f:oe,me),_.offset??=new G,_.offset.copy(_.matrix).multiply(new G().makeTranslation(oe.x,oe.y,oe.z)),ft.copy(pt),_.light=me.clone();else{_.matrix.copy(_.offset);const Je=_.matrix.elements;for(let Ce=0;Ce<3;Ce++)Je[12+Ce]-=Je[Ce]*oe.x+Je[Ce+4]*oe.y+Je[Ce+8]*oe.z}};Se(l,We,m,.0014),ne&&Se(h,We,u,85e-5),c.value=ne?h.map:l.map,d.value=ne?h.matrix:l.matrix,v.subVectors(p,oe),v.lengthSq()<126e4&&Se(g,v.normalize(),b,.0031)};for(const S of[i,t])S.wrapS=S.wrapT=Ut,S.anisotropy=4;const w=Wo(),M={value:null},k={value:x()},z={value:x()},A={value:kt.clone()},L={value:1},V=Po(a),R={...V.uniforms,flashLight:{value:new l0(0,0,0,0)},ionLight:{value:new l0(0,0,0,0)},occlusion:{value:1},origin:{value:x()},solarTint:{value:x(1,1,1)},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new X0},airborne:{value:0},patina:{value:i},alloy:{value:t},workbench:{value:r.map},benchProj:{value:r.matrix},platform:{value:s.map},platformProj:{value:s.matrix},passage:z,yardSunlight:L,power:k,probe:M,sun:{value:We},planet:A,dockLamp:{value:p},lampMap:{value:g.map},lampProj:{value:g.matrix},noise:{value:o},plate:{value:w},distant:{value:n.map},yardProj:{value:n.matrix},localMap:{value:l.map},heroProj:{value:l.matrix}};function T(S,D,ne,oe=!1,Se=null){const _={};oe&&(_.HERO=1),Se&&(_.EMBLEM=1);const me=new Ot({uniforms:{...R,visibility:{value:1},rough:{value:S},metal:{value:D},pattern:{value:ne},insignia:{value:Se}},vertexShader:Uo,fragmentShader:Oo,vertexColors:!0,defines:_,polygonOffset:!!Se,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return me.defaultAttributeValues.aperture=[.5,1,.5,.37],me.defaultAttributeValues.cover=[0],me.defaultAttributeValues.coating=[0],me.defaultAttributeValues.electric=[0,0,0],me.defaultAttributeValues.seams=[0,0,0,0],me}const O=T(.234,.56,.118),Y=T(.372,.343,.177);O.defines.CELLS=Y.defines.FOIL=1;const H=T(.241,.932,0);H.defines.SHIELDS=1,H.uniforms.pressed={value:jo()},H.uniforms.labEnvironment={value:null},H.uniforms.reflected={value:0};const Ae=T(.51,.45,.11,!0),P=T(.68,.16,.07,!0),F=T(.792,.015,0,!0);F.defines.FABRIC=1;function B(S){return S.defines.CABIN=1,S.uniforms.localMap=c,S.uniforms.heroProj=d,S}for(const S of[F,Ae,P])B(S);const N=B(T(.44,.1,0,!0));N.defines.HELMET=1;const se=B(T(.49,.21,0,!0));se.defines.SWITCHGEAR=1;function Ze(S,D){const oe=new u0(2688,896,m0);oe.compareFunction=a?g0:v0,oe.minFilter=oe.magFilter=dt;const Se=new b0(896*3,896,{depthTexture:oe,format:x0}),_=[x(-.744,1.371,-3.711),x(.458,1.17,-3.382),x(.668,1.007,-2.881)],me=[x(-.67,.905,-3.32),x(.664,.905,-3.323),x(.67,.905,-3.029)],ft=new Pt({colorWrite:!1,side:nt}),_t=new Lt(D.geometry,ft),pt=S.getRenderTarget(),Je=S.autoClear;S.autoClear=!1,S.setRenderTarget(Se),S.clear();const Ce=_.map((go,Kt)=>{const Ue=new $0([73,91,106][Kt],1,.046,.98);return Ue.position.copy(go),Ue.up.set(0,0,-1),Ue.lookAt(me[Kt]),Ue.updateMatrixWorld(),Se.viewport.set(896*Kt,0,896,896),S.setRenderTarget(Se),S.render(_t,Ue),new G().multiplyMatrices(Ue.projectionMatrix,Ue.matrixWorldInverse)});ft.dispose(),S.autoClear=Je,S.setRenderTarget(pt),Object.assign(se.uniforms,{rackDepth:{value:oe},emitters:{value:_},shade:{value:Ce}})}const Le=T(.126,0,0,!0);Le.uniforms.pitting={value:null},Le.defines.ACRYLIC=1,Le.transparent=!0,Le.depthWrite=!1,Le.premultipliedAlpha=!0;const C=T(.16,.45,0,!0);C.uniforms.cabinFrame={value:new G},C.uniforms.surround={value:null},C.uniforms.scuffs={value:null},C.defines.VISOR=1;const E=T(.344,.694,.61,!0);E.defines.BELL=1;const le=new Pt({vertexColors:!0,side:nt});return le.userData.unlit=!0,{setMeter(S){R.skyBeam.value=S},setAir(S){S.battle?R.solarTint.value.set(1.18,.835,.54):R.solarTint.value.setScalar(1),R.airborne.value=1-Q.smoothstep(S.altitude,17400,24500),S.range>=26e3?R.origin.value.copy(S.position):R.origin.value.setScalar(0),A.value.copy(S.up).negate(),L.value=Q.smoothstep(f0-We.dot(kt),-.006,.006);const D=We.dot(S.up)+Math.sqrt(1-1/(1+S.altitude/500658)**2);z.value.set(S.range>=26e3?1:0,Q.smoothstep(D,-.023,.009),S.heat)},setProbe:(S,D)=>{R.skyDiffuse.value=D,M.value=S},yard:n,lab:s,bench:r,probe:M,noise:R.noise,shared:R,project:y,cells:O,shields:H,foil:Y,deck:P,inserts:se,railLight:Ze,reading:V,trim:Ae,helmet:N,suit:F,bell:E,power:k,arc:qo(o,k),lights:le,hull:T(.46,.42,1),rail:T(.43,.58,.64),enamel:T(.4,.32,1,!0),iron:T(.36,.68,.76,!0),rubber:T(.62,.18,.29,!0),glass:Le,visor:C,label:(S,D)=>T(.56,.2,0,D,S)}}function Ha(o,e,a){const i=document.createElement("canvas");i.width=o,i.height=e;const t=i.getContext("2d");a(t,o,e);const s=new Mo(i);return s.anisotropy=4,s.colorSpace=So,s}function Ba(o,e,a,i,t,s,r,n=!1){const l=new Bt,h=x(...a),c=x(...i).multiplyScalar(.5),d=x(...t).multiplyScalar(.5),f=(u,g)=>h.clone().addScaledVector(c,u).addScaledVector(d,g);l.face([f(-1,-1),f(1,-1),f(1,1),f(-1,1)],r,[[0,0],[1,0],[1,1],[0,1]]),l.mesh(o,e.label(s,n),!1)}const It=98304,Pe=It*16/Math.PI,Ho=Pe*(1/Math.sqrt(1-f0*f0)-1),xt=kt.clone().multiplyScalar(Pe+Ho),rt=kt.clone().negate(),jt=We.clone().projectOnPlane(rt).normalize().applyAxisAngle(rt,.117),oo=x().crossVectors(jt,rt),ze=4096,zt=3072,be={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},et={west:-45800,north:471500,step:10,blend:320},{clamp:Bo}=Q,De=(o,e,a)=>Q.smoothstep(a,o,e),Fe=Math.sin,Ge=Math.cos,z0=Math.PI/It;function Na(o){const e=new Int16Array(o),a=ze*zt,i=be.width*be.height;if(e.length!==a+2*i)throw Error("Incomplete planet relief");for(let t=a;t<e.length;t+=i)for(let s=t+ze;s<t+i;s++)e[s]+=e[s-ze];for(let t=0;t<zt+2*be.height;t++){let s=0;for(let r=t*ze;r<(t+1)*ze;r++)e[r]=s+=e[r]}return e}function w0(){return{up:x(),right:x(),ahead:x(),x:0,y:0,height:0}}function M0(o,e){const{up:a,right:i,ahead:t}=e;a.subVectors(o,xt);const s=a.length();e.height=s-Pe,a.multiplyScalar(1/s);const r=Math.atan2(a.dot(jt),a.dot(rt));return e.x=Pe*Math.asin(Bo(a.dot(oo),-1,1)),e.y=Pe*r,t.copy(jt).multiplyScalar(Ge(r)).addScaledVector(rt,-Fe(r)),i.crossVectors(t,a),e}function ao(o,e,a,i=x()){const t=o/Pe,s=e/Pe;return i.copy(rt).multiplyScalar(Ge(s)*Ge(t)).addScaledVector(jt,Fe(s)*Ge(t)).addScaledVector(oo,Fe(t)).multiplyScalar(a+Pe).add(xt)}const No=-2e3,_o=2e4,Ko=0,Qo=0,A0=-.0275,Yo=.387;function L0(o){return 1-Math.abs(o-2*Math.floor(o*.5)-1)}function Et(o,e,a){const i=Math.min(ze-2,Math.floor(e)),t=Math.floor(a),s=e-i,r=a-t,n=i+t*ze,l=o[n]+(o[n+1]-o[n])*s,h=o[n+ze]+(o[n+ze+1]-o[n+ze])*s;return l+(h-l)*r}function V0(o,e,a){const i=(e-be.origin[0])*be.scale[0],t=(a-be.origin[1])*be.scale[1],s=Math.min(i,t,be.width-1-i,be.height-1-t);if(s<=0)return Et(o,e,a);const r=Et(o,i,t+zt);return s>=116?r:Q.lerp(Et(o,e,a),r,De(0,116,s))}const Ke=684e3;function io(o,e,a){const i=(e-et.west)/et.step,t=(et.north-a)/et.step,s=Math.min(i,t,be.width-1-i,be.height-1-t),r=s>0?Et(o,i,t+zt+be.height):0;if(s>=et.blend)return r;const n=1-De(16200,21100,Math.hypot(e,a-Ke));let l=n>0?V0(o,970.3+e/22.02,2213-(a-Ke)/30.86)-7:0;if(n>0){const w=Math.hypot(e,a-Ke),M=-.642*e+.767*(a-Ke),k=.767*e+.642*(a-Ke),z=.54-.019*M+.123*Fe(k*.394)+.079*Ge(k*.81),A=Q.lerp(z,-7,De(15,53,M));l=Q.lerp(A,l,De(32,128,w)*Math.max(De(-160,20,-M),De(210,490,w)))}e+=No,a+=_o;const h=e*z0,c=a*z0,d=A0+(h-A0)*Yo,f=L0(.5+e/It+Ko+.153*Fe(.8125*c+1.68*d)+.113*Fe(d*1.32-c*.5)),u=L0(.5+a/It+Qo+.148*Fe(.25*c-.89*d)-.053*Fe(1.75*c+2.28*d)),g=f*(ze-1),p=u*(zt-1),v=.58*Fe(h*.82+c*.6875)+.36*Ge(h*1.12-c*.3125)+.24*Ge(2.19*h+.5*c),b=110+3180*(1-De(94e3,184e3,Math.hypot(e,a)))+Math.max(0,v)*1270+De(625e3,742e3,Math.abs(e))*3500,y=(V0(o,g,p)-b)*1.28*(1-n)+l*n;return s>0?Q.lerp(y,r,De(0,et.blend,s)):y}const _a={cargo:_e.s36,inlet:_e.e01,dawn:_e.s01,lab:_e.s20,summit:_e.e04,clouds:_e.e17},Ka=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],Qa=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],Ya=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],$a=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],Ga=Object.values(_e);function $o(o,e){const[a,i,t,s,r,n,l,h=0,c,d,f=1,u=1,g=0,p=0]=e;o.reset(),ao(a,i,t,o.position);const{up:v,right:m,ahead:b}=M0(o.position,w0());c!=null&&(o.light=x().copy(b).multiplyScalar(Math.cos(c)*Math.cos(d)).addScaledVector(m,Math.sin(c)*Math.cos(d)).addScaledVector(v,Math.sin(d))),o.climate=[f,u,g,p];const y=b.multiplyScalar(Math.cos(s)).addScaledVector(m,Math.sin(s)),w=y.clone().cross(v).normalize();y.applyAxisAngle(w,r),v.applyAxisAngle(y,-n),o.orientation.setFromRotationMatrix(new G().lookAt(x(),y,v)),o.departed=!0,o.world.survey(o),o.minClearance=1,o.lens=l,o.ev=h}function Go(){const a=new Float32Array(262144),i=Me(7414);for(let r=0;r<4600;r++){const n=i(0,512),l=i(0,512),h=i(0,de),c=Math.cos(h),d=Math.sin(h),f=r<65?i(48,124):r<560?i(13,52):i(3,18),u=f*i(.078,.32)+.63,g=i(-.85,.85),p=i(.24,.87)*(i()<.46?-1:1)*u,v=Math.ceil(Math.abs(c)*f+Math.abs(d)*u*1.6),m=Math.ceil(Math.abs(d)*f+Math.abs(c)*u*1.6);for(let b=Math.floor(l)-m;b<=l+m;b++)for(let y=Math.floor(n)-v;y<=n+v;y++){const w=((y-n)*c+(b-l)*d)/f;if(Math.abs(w)>1)continue;const M=Math.abs(((b-l)*c-(y-n)*d)/u+w*w*g);if(M>1)continue;const k=1-w*w;a[(b&511)*512+(y&511)]+=p*k*k*(1-M)*(1-M)}}const t=new Uint8ClampedArray(4*262144);for(let r=0;r<262144;r++){const n=d=>a[(r+d+262144)%262144],l=.5*(n(1)-n(-1)),h=.5*(n(512)-n(-512)),c=1/Math.sqrt(1+l*l+h*h);t[4*r]=128-l*127*c,t[4*r+1]=128-h*127*c,t[4*r+2]=255*c,t[4*r+3]=218+28*(a[r]-.25*(n(2)+n(-2)+n(512*2)+n(-512*2)))}const s=new y0(new Uint8Array(t.buffer),512,512);return s.wrapS=s.wrapT=Ut,s.generateMipmaps=!0,s.magFilter=dt,s.minFilter=G0,s.anisotropy=4,s.needsUpdate=!0,s}const Xo=`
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
}`;function Yt(o,e=!1,a=!1){o.blanket??={value:Go()};const i=e?{CRUISER:1}:a?{LOCAL_SHADOW:1}:{};o.probe&&(i.FLEET=1);const t=new Ot({vertexShader:Xo,fragmentShader:Zo,vertexColors:!0,defines:i,uniforms:o});return t.defaultAttributeValues.coating=[0],t.defaultAttributeValues.access=[1],t}function Jo(o,e,a,i,t){const h=qe(1152,66,36,e),c=new Mt,d=[],f=x(0,0,1),u=x(),g=new U().setFromUnitVectors(i,f),p=new G().makeRotationFromQuaternion(g),v=new G,m=new U,b=x(),y=x(1,1,1),w=new G;Object.assign(t,{localDepth:{value:h.map},localView:{value:h.matrix},lightAxes:{value:new X0},localPitch:{value:1/1152}});function M(V){const R=new h0(V.geometry,V.material,36);R.count=0,R.castShadow=!0,R.frustumCulled=!1,R.instanceMatrix.setUsage(St);const T=new Z0(new Float32Array(V.instanceMatrix.count*2),2);T.setUsage(St),V.geometry.setAttribute("slot",T),c.add(R),d.push({mesh:R,slot:T,source:V})}let k=0;function z(){k=0;for(const{mesh:V}of d)V.count=0}function A(V,R){const{mesh:T,slot:O}=d[V.side];if(k>=36){O.setXY(R,1e4,1e4);return}const Y=(k%6+.5-6/2)*22,H=(Math.floor(k/6)+.5-6/2)*22;k++,O.setXY(R,Y,H),T.setMatrixAt(T.count++,w.compose(b.set(Y,H,0),m.multiplyQuaternions(g,V.q),y))}function L(){if(k){for(const{mesh:V,slot:R,source:T}of d)V.instanceMatrix.needsUpdate=!0,T.count&&(R.clearUpdateRanges(),R.addUpdateRange(0,T.count*2),R.needsUpdate=!0);v.extractRotation(a.matrixWorld).transpose().premultiply(p),t.lightAxes.value.setFromMatrix4(v),h.draw(o,c,u,f)}}return{add:M,begin:z,assign:A,draw:L}}function ea(o){const e=[];o.updateMatrixWorld(!0),o.traverse(c=>{if(!c.isMesh||!c.castShadow)return;const d=c.geometry,f=d.boundsTree??=new To(d,{indirect:!0,maxLeafSize:12}),u=c.matrixWorld.clone();e.push({bvh:f,matrix:u,inv:u.clone().invert(),scale:u.getMaxScaleOnAxis(),bounds:d.boundingSphere.clone().applyMatrix4(u)})});const a=x(),i=x(),t=new Ct,s=new Ct,r=new J0,n=c=>{const{position:d,velocity:f}=c;for(const u of e){if(u.bounds.distanceToPoint(d)>10.42)continue;const p=r.center.copy(d).applyMatrix4(u.inv);r.radius=10.42/u.scale,u.bvh.intersectsSphere(r)&&(u.bvh.shapecast({intersectsBounds:v=>r.intersectsBox(v),intersectsTriangle:v=>{v.closestPointToPoint(p,a),i.subVectors(p,a);const m=i.length();if(m>=r.radius||m<1e-7)return!1;i.divideScalar(m),p.addScaledVector(i,r.radius-m),i.transformDirection(u.matrix);const b=f.dot(i);return b<0&&(c.jolt=Math.min(1,c.jolt-b/90),f.addScaledVector(i,-1.045*b)),!1}}),d.copy(p).applyMatrix4(u.matrix))}};function l(c,d,f,u=0){t.origin.copy(c),t.direction.copy(d);for(const g of e){if(g.bounds.distanceToPoint(c)>f)continue;s.copy(t).applyMatrix4(g.inv);const p=g.bvh.raycastFirst(s,nt,u/g.scale,f/g.scale);p&&(f=p.distance*g.scale)}return f}function h(c,d){t.direction.subVectors(d,c);const f=t.direction.length();if(f<.001)return;const u=l(c,t.direction.divideScalar(f),f);t.at(u<f?Math.max(7,u-1.6):f,d)}return{contact:n,clip:h,obstruction:l}}const xe={metal:.2,foil:.4,satin:1},te=12172731,W=5331045,Z=8947581,j=2632750,ee=12945478,so=14210244,ue=[-1,1],ye=(o,e)=>o.coat(e,xe.metal),pe=(o,e)=>o.coat(e,xe.satin),ct=(o,e)=>o.coat(e,xe.foil);function ta(o,e,a,i,t,s,r){const n=r?24:8,l=(c,d,f,u,g)=>o.barrel(e,a,[[i+t*c,f*t],[i+t*d,u*t]],g,n);if(ye(o,()=>l(-1.81,-1.51,1.285,1.243,s?ee:te)),!r)return;ct(o,()=>l(-1.494,-1.028,1.238,1.234,s?13015385:9672344)),pe(o,()=>{l(-1.04,-.85,1.244,1.208,j),l(-.846,-.42,1.187,1.159,(c,d)=>d%4===1?W:Z),l(-.4,-.263,1.181,1.156,j)});const h=t>10;ye(o,()=>{for(let c=0;c<(h?24:12);c++){let d=de*c/(h?24:12),f=c%3===0?ee:te;o.at(e,a,i,[0,0,d],()=>{o.box(0,1.235*t,-1.36*t,.084*t,.088*t,.86*t,f,[.056,0,0]),c%3===0&&o.box(0,1.211*t,-.688*t,.154*t,.11*t,.32*t,j),h&&o.beam([0,1.23*t,-.92*t],[0,1.1*t,-.22*t],1.34,c%2?j:W)})}})}function Ee(o,e,a,i,t,s,r,n){o.at(e,a,i,r,()=>{o.barrel(0,0,[[-.5*s,.67*t],[-.455*s,.91*t],[-.405*s,t],[.401*s,t],[.46*s,.91*t],[.5*s,.66*t]],W,14,!0),ye(o,()=>o.barrel(0,0,[[-.41*s,1.01*t],[-.38*s,1.04*t],[.121*s,1.04*t],[.146*s,t]],n?12095602:te,16)),ct(o,()=>o.barrel(0,0,[[.153*s,1.021*t],[.392*s,1.028*t]],n?ee:te,14));for(let l=-2;l<=2;l++)o.tube(0,0,l*.196*s,t*1.082,s*.022,l%2?j:Z,12);for(const l of ue)o.tube(l*.72*t,.79*t,0,.084*t,s*1.12,l>0?ee:W,6),o.box(l*t,0,0,t*.212,.7*t,s*.97,j);o.tube(0,0,.506*s,.438*t,.058*s,j,12)})}function oa(o,e,a){const i=Me(2009+e);for(let t of ue)if(e){for(let s=0;s<8;s++){let r=-1.03+s*.276;const n=t*(101+Math.cos(r)*200),l=-118+Math.sin(r)*271,h=69-37*r*r;o.at(n,h,l,[.28*r,-t*r*.769,-.59*t],()=>{if(o.box(0,-5,0,24,15,66,W),pe(o,()=>o.box(0,3,0,22,3,62,s%4===2?ee:Z)),!!a){if(s%3===0)Ee(o,0,5,0,7.72,51,[0,0,0],!0);else for(let c=0;c<6;c++){const d=c*9-22,f=i(2.7,7.23);o.box(0,4,d,17,f,6,j),ye(o,()=>o.box(0,4+.5*f,d,16,1.34,3.12,s%2===0?ee:Z))}for(let c of ue)o.tube(c*9,6,0,1.01,65,j,8)}})}if(!a)continue;for(let s=0;s<4;s++)Ee(o,t*(32+s*13),74-s*4,217,6.32,72,[.17,-t*.174,0],!0);Ee(o,t*122,11,284,21,81,[0,.07*t,0],!0)}else{for(let s=0;s<6;s++){const r=-509+s*96,n=40.7+s*4.6,l=t*(42.4+5.93*s);o.at(l,n,r,[-.047,t*.062,0],()=>{if(o.box(0,0,0,14,4.7,82,s%3?W:3490128),pe(o,()=>o.box(0,2.57,0,12,.86,79,j)),!!a){(s===1||s===4)&&Ee(o,0,3.65,16,4.25,42,[0,0,0],!1);for(let h of ue){ye(o,()=>o.tube(h*6.26,3.67,0,.66,87,h===t?te:ee,6));for(let c=0;c<7;c++)o.box(h*6.11,3.33,c*12-36,2.23,2.74,2.2,W)}for(let h=0;h<5;h++){if(h>=2&&(s===1||s===4))continue;const c=-31+h*15.1,d=i(.89,3.21),f=i()>.68?te:Z;i()>.38?pe(o,()=>o.box(0,2.45+d*.45,c,9.83,d,14,Ht(f,i(.62,1.12)))):ct(o,()=>o.box(0,3.15,c,8.72,1.12,12.6,te));for(let u=0;u<4;u++)o.box(.74*t,3.17+d,c+u*1.46-2,6.42,.53,.64,j)}}})}if(!a)continue;Ee(o,60*t,27,465,14,103,[.084,0,0],!1),Ee(o,147*t,40,371,10,60,[.127,-t*.13,0],!1);for(let s=0;s<4;s++)Ee(o,t*(29+13*s),-54,212,6.11,143,[0,0,0],!1);for(let s=0;s<7;s++){const r=115+s*38;o.at(165*t,23,r,[0,0,t*-.41],()=>{o.box(0,0,0,20,12,34,j);for(let n=-1;n<=1;n++)pe(o,()=>o.box(n*5.16,6,0,4.5,i(1.6,6),33.2,n===0?W:Z));for(let n=0;n<3;n++)o.box(9*t,4,n*9-8,4.3,2.2,7.4,te)})}}}function aa(o,e){for(const a of ue){const i=(e?4.17:1.86)*a,t=e?1.535:1.18;if(e){const r=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([n,l])=>Array.from({length:19},(h,c)=>{const d=(c/18-.5)*3.3+Math.PI/2,f=i+l*Math.cos(d),u=.228+l*Math.sin(d)*(n>1.1?1.08-.166*(n-1.1):1.066);return x(f,u,n)}));o.surface(r,(n,l)=>l>=7&&l<=10&&n>=3&&n<=5||n===8||n===2&&l>4&&l<13?null:n===3||n===7?10240285:n===4||n===6?l%6===1?W:so:l===2||l===15?12163683:n<2?7089953:7550769,!1,!1),ye(o,()=>o.surface(r,(n,l)=>n===8||n===2&&l>4&&l<13?Z:null,!1,!1)),o.at(3.96*a,.75,0,[0,0,a*1.14],()=>{o.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([n,l])=>[n*a,l]),.053,.144,13350289,.03),o.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([n,l])=>[n*a,l]),.136,.157,9578267),o.tube(2.213*a,.136,4.74,.09,1.61,W,9,[0,a*.091,0])}),o.at(4.8*a,.26,0,[0,0,-a*.48],()=>{o.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([n,l])=>[n*a,l]),.052,.139,7746337,.042),o.beam([a*.071,.035,2.87],[a*2.58,.052,-.68],.149,Z,.26)})}else ye(o,()=>o.barrel(i,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],Z,20)),o.barrel(i,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const s of ue)o.hose([[i+.54*s,t-.206,.36],[i+.61*s,t-.238,1.21],[i+.49*s,t-.282,1.86],[i+.48*s,t-(e?.467:.237),e?2.68:3.36]],.056,j,6,7);if(o.at(i,t,e?.18:.49,[.025,0,0],()=>{o.box(0,-.083,0,.79,.212,1.89,j);for(let s=-4;s<=4;s++)o.box(0,.058,s*.194,.72,.069,.112,s%4?W:Z,[.31,0,0]);for(const s of ue)ye(o,()=>o.tube(.382*s,0,0,.035,2.15,e?ee:te,7))}),!e)Ee(o,a*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),o.at(0,.23,0,[0,0,-a*.061],()=>{pe(o,()=>o.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([s,r])=>[a*s,r]),-.141,.071,9013893,.081));for(let s=0;s<2;s++)o.box(a*(3.79+s*1.89),-.02,3.633+s*.18,1.78,.156,.123,j,[0,-a*.126,0]);for(let s=0;s<5;s++)o.box(a*3.83,.116,2.616+.14*s,.61,.056,.093,W,[0,-a*.126,0])});else{Ee(o,a*3.16,.712,.03,.274,3.51,[-.026,a*.028,0],!0);for(let s=0;s<4;s++)pe(o,()=>o.box(a*(1.79+.284*s),.297,.51,.193,.134,2.07,W,[0,-a*.035,0]))}}}function ia(o,e,a,i){const t=n=>Math.sign(n)*Math.pow(Math.abs(n),.55),s=Me(3347+e),r=i?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const n of r){const l=a[n],h=a[n+1],c=(g,p)=>l[g]+p*(h[g]-l[g]),d=h[0]-l[0],f=i?n===2||n===6?2:n===3||n===4||n===7?1:Math.ceil(d/50):1,u=n===3||n===6;for(const g of ue){const p=(m,b,y)=>{const w=g>0?c(3,m)+1:-c(2,m)-14,M=c(1,m),k=c(4,m);return x(e*(k+(M+y)*t(Math.cos(b))),g*(13+w*.5+(w*.5+y)*t(Math.sin(b))),c(0,m))},v=(m,b)=>o.surface(e*g<0?m.map(y=>y.reverse()):m,b,!1,!1);for(let m=0;m<f;m++){const b=(m+(n===6?.179:.034))/f,y=(m+(n===5?.816:.967))/f,w=u?7.12:3.1+1.86*Math.sin(3*n+1.7*m+g),M=n===8?.75:n===3?1.04:n===6?1.43:1.09,k=Ht(n===3||n===7?9517097:m%3?10787458:7699576,s(.73,1.18)),z=i?[[b,-2],[b+.028,w],[y-.036,w],[y,-2]]:[[b,w],[y,w]],A=i?[-.46,-.38,-.069,.11,.42,.7,M,M+.065]:[-.38,.17,M];if(v(z.map(([P,F])=>A.map((B,N)=>p(P,B,F-(N===0||N===A.length-1?4.5:0)))),(P,F)=>i?P===0||P===2?W:F===0?j:F===1?ee:F===4?4803919:k:k),!i)continue;if((n===6||n===4||n===2)&&m===0){const F=[b+.064,y-.115];v(F.map(N=>[-.305,.21,.43,.74].map(se=>p(N,se,w+1.9))),j);const B=n===4?2:5;for(let N=0;N<B;N++){const se=b+.08+N*(y-b-.2)/B,Ze=se+.69*(y-b-.2)/B,Le=w+2.81,C=[se,Ze].map(E=>[-.22,.12,.368,.7].map(le=>p(E,le,Le)));n===2?ct(o,()=>v(C,Z)):pe(o,()=>v(C,N===2?ee:W))}if(n===6&&g>0){const N=p(.036,.13,3.9);o.at(N.x,N.y,N.z,[0,-e*.291,0],()=>{o.box(0,0,0,33,32,21,j);for(let se=-1;se<=1;se++)o.box(11*e,se*11,0,23,8.2,19,se===1?ee:Z),o.box(23*e,se*11,0,1.25,6.72,16,W)})}}const L=u?.56:.16,V=w+.8,R=[b+.059,y-.064];if(g>0||n%2===1){const P=()=>v(R.map(F=>[L,L+.074,L+.173].map(B=>p(F,B,V))),m===1?ee:te);u?ct(o,P):pe(o,P)}const T=(y+1/f+b)*.5,O=[-.298,.06,.35,.741,1.21];if(pe(o,()=>v([T-.014,T+.014].map(P=>O.map(F=>p(P,F,w-.84))),Z)),n<2||n>7||g<0)continue;const Y=[b+.064,y-.092];for(const P of Y){const F=p(P,-.43,1),B=p(P,.23,w+2),N=p(P,.83,w+1);o.beam(F.toArray(),B.toArray(),1.75,W,2.31,4),ye(o,()=>o.beam(B.toArray(),N.toArray(),.91,te,1.1,4))}const H=p((b+y)*.5,-.11,w+.2),Ae=h[4]+h[1]-l[4]-l[1];o.at(H.x,H.y,H.z,[0,e*Math.atan2(Ae,d),0],()=>{const P=Math.hypot(Ae,d)*(y-b);o.box(0,0,0,5,10,P*.92,j);for(let F=-1;F<=1;F++){const B=P*(F===1?.098:.236);o.box(e*2.9,0,P*F*.28,1.88,7.8,B,F===-1&&n===5?ee:W),(F+m+n)%3===0&&o.box(e*4.1,1,P*F*.28,1.01,1.36,B*.59,new ht(1.94,1.53,.857))}})}}}}function sa(o,e){for(const a of ue)o.at(51*a,124,-7,[.11,-.09*a,a*.48],()=>{const i=a>0?83:52;o.box(0,-4,0,18,14,i+6,W),o.box(0,6,0,11,9,i,j);for(let t=0;t<3;t++){const s=(t-1)*(i/3);if(o.box(0,18,s,10,26,i*.298,3621448),pe(o,()=>o.box(0,32,s,11,2,i*.311,t===0?ee:Z)),!!e){for(let r=-1;r<=1;r++)o.box(5.29*a,18,s+r*i*.089,1.3,24,.93,te),o.box(5.31*a,18+8*r,s,1.5,1.07,i*.288,W);ct(o,()=>o.box(0,3,s,19,5,i*.264,te))}}});o.at(-11,161,6,[0,-.27,0],()=>{if(o.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],W),o.box(0,17,4,38,5,56,ee),o.box(0,8,0,46,6,56,j),!!e){for(let a=-3;a<=3;a++)for(let i of ue)o.box(i*23.1,8,a*7.27,1.41,1.3,4.86,a===1?j:new ht(1.42,1.19,.77));for(let a of ue)o.tube(14*a,26,7,3.1,41,te,8),o.box(14*a,19,5,6,8,48,Z);ye(o,()=>o.tube(-6,48,9,1.72,62,te,8,[Math.PI/2,0,0])),o.beam([-11,18,10],[-6,56,9],1.51,ee)}})}function na(o,e){const a=new ht(1.79,1.21,.61);for(const i of ue){for(const[t,s,r,n,l]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])o.at(i*t,s,r,[-.05,i*.108,-i*.15],()=>{if(o.fair([[-n*.56,l*.34,-10,-1],[-n*.42,l*.85,-14,6],[-n*.25,l,-16,9],[n*.35,l*.96,-16,10],[n*.49,l*.72,-10,6],[n*.54,l*.24,-6,2]],(d,f)=>f===2?j:d===4?W:so,.439,e?12:8,1),o.box(0,8,2,l*1.32,4,n*.73,j),!e)return;const h=l===27?7:4,c=n*.71/h;for(let d=0;d<h;d++){let f=2+c*(d-.5*(h-1)),u=7+4*Math.cos(1.48*d+l);o.box(0,9+u*.25,f,l*1.17,u*.69,c*.86,d%3===0?W:j),pe(o,()=>o.box(-i*2,10+u*.57,f,l*.88,1.37,c*.74,d===2?ee:Z,[0,0,i*.174]));for(let g of[-1,0,1])o.box(-i*2,11+u*.57,f+c*.204*g,l*.89,.91,.82,j,[0,0,i*.174]);o.box(l*i*.517,10+u*.28,f,1.41,u*.75,c*.671,d===2?a:te)}for(const d of ue){o.tube(d*l*.73,8,0,1.14,n*.785,W,6),ye(o,()=>o.tube(d*l*.73,9,0,.66,n*.678,te,6));for(let f=-1;f<=1;f++)o.box(d*l*.732,9,f*n*.25,3.24,3.04,2.8,Z)}});e&&o.at(i*124,48,185,[0,.072*i,0],()=>{for(let t=-2;t<=2;t++){const s=25*t;o.box(0,6,s,17,12,20,W),pe(o,()=>o.box(0,12.67,s,15,2,19,t===0?ee:te)),o.box(0,14,s,13,.91,14,j);for(let r=-2;r<=2;r++)o.box(0,15,s+r*2.65,11,1.6,1.28,Z)}ye(o,()=>o.tube(-i*9,12,0,1.19,138,Z,8))})}}const Qe=14013381,T0=15855067,ae=2635338,Ye=11548966,ie=9869715,I=5857643,fe=1645342,q=4277321,At=12232588,at=8660770,R0=13322542,ke=10118709,yt=14921041,Te=3623756,lt=(o,e,a)=>new ht(o,e,a),wt=lt(16,2.31,.74),$t=lt(2.12,9.6,21),Xe=lt(1.58,1.08,.7),Nt=lt(.94,1.52,1.98),we=[-1,1];function qt(o,e,a,i,t,s){const r=(n,l,h,c)=>{for(let d=0;d<5;d++){const f=(g,p)=>[n+Math.sin(g)*p,l-Math.cos(g)*p],u=d*de/5;o.plate([f(u-.628,h*.4),f(u,h),f(u+.628,h*.4),[n,l]],i,i+.006*h,c)}};if(e){r(a,t,s,yt);for(let n=0;n<4;n++){const l=(n-1.5)*.61;r(a+s*1.48*Math.cos(l),t+s*1.48*Math.sin(l),s*.25,yt)}}else{o.tube(a,i-.05*s,t,1.16*s,.095*s,ae,20,[Math.PI/2,0,0]);for(const n of we)o.box(a+n*s*1.45,i-.04*s,t,1.64*s,.064*s,.81*s,T0),o.box(a+n*s*1.6,i-.015*s,t,1.3*s,.029*s,.29*s,Ye);r(a,t,s,T0)}}function no(o,e,a,i,t,s,r){const n=r?24:8;ta(o,e,a,i,t,s,r),o.at(e,a,i,[0,0,0],()=>{const l=(h,c)=>o.lathe(0,0,h.map(([d,f])=>[d*t,f*t]),c,n);if(o.coat(()=>l([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(h,c)=>h===1?At:c%3===0?I:q),xe.satin),r){for(let h=0;h<4;h++)o.tube(0,0,(-.95-h*.26)*t,1.21*t,.083*t,h===2?fe:ie,20);l([[-.047,1],[.05,.93],[.096,.79]],(h,c)=>c%2?q:I)}if(o.tube(0,0,t*.112,t*.801,t*.061,s?wt:$t,n),r){o.tube(0,0,t*.16,t*.692,t*.02,q,n),o.tube(0,0,t*.184,t*.631,t*.023,s?wt:$t,n);const h=s?lt(4.81,.533,.182):lt(.29,2.78,5.96);o.tube(0,0,t*.202,t*.561,t*.015,h,n),o.tube(0,0,t*.216,t*.432,t*.018,s?wt:$t,n);for(let c=0;c<14;c++){const d=c*de/14;o.box(Math.sin(d)*t*.603,Math.cos(d)*t*.603,t*.211,t*.039,t*.151,t*.04,c%2?h:I,[0,0,-d]),o.box(Math.sin(d)*t*.748,Math.cos(d)*t*.748,t*.174,t*.096,t*.209,t*.069,I,[0,0,-d])}}})}const ro=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function ra(o,e){const a=new Bt(5.4,811+o),i=e?20:8,t=e?2:1,s=o?Te:Qe,r=o?yt:Ye;if(a.fair(o?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(n,l)=>n===0?r:l===2||l===6?o?at:ae:s,.68,i,t),a.coat(()=>a.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(n,l)=>n<3?1319468:s,.95,i,t),xe.metal),e){for(const n of[-2.89,-.54])a.fair([[n,.844,.43,n<-1?1.46:1.563],[n+.128,.85,.44,n<-1?1.48:1.55]],q,.91,i,1);for(let n=0;n<7;n++)a.box(0,1.236-n*.077,1.16+.26*n,.68-.029*n,.076,.17,fe,[-.26,0,0])}for(const n of we){const l=(h,c,d,f=.2)=>a.plate(h.map(([u,g])=>[u*n,g]),c-f,c,d,e?.066:0);if(!o)a.at(0,.23,0,[0,0,-n*.061],()=>{l([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,s,.4),l([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,ae),l([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,r),l([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,ae),e&&(qt(a,!1,n*6.22,.036,2.93,.38),l([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,ie),a.tube(7.77*n,0,2.78,.163,3.5,q,9))}),a.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(h=>[...h,0,1.86*n]),(h,c)=>h===2?r:c===2?ae:s,.81,i,t),a.at(2.18*n,.41,0,[0,0,n*.96],()=>{l([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,ae),l([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,r),e&&l([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,Qe)});else if(l([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,at,.61),a.fair([[-7.35,.065,.07,.22,0,n*5.31],[-4.9,.48,-.4,.66,0,n*4.7],[-1.8,1.14,-.99,1.45,0,n*4.17],[1.21,1.26,-1,1.55,0,n*4.17],[3.19,.99,-.7,1.15,0,n*4.17]],(h,c)=>h===0?yt:c===0||c===4?Te:h===3?ke:R0,.83,i,t),a.at(4.8*n,.26,0,[0,0,-n*.48],()=>{l([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Te,.34),l([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,R0)}),a.at(3.96*n,.75,0,[0,0,n*1.14],()=>{l([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,at,.28),l([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,yt)}),e){qt(a,!0,n*2.87,.32,-1,.43);for(let h=0;h<9;h++)a.box(n*4.17,1.566+h*.008,-1.49+h*.26,.86,.04,.157,fe)}if(e){a.tube(n*1.014,-.18,1.62,.22,4.39,q),a.box(n*1.16,.14,4.51,.21,.14,.18,Nt);for(let h=0;h<5;h++)a.tube(n*1.09,.063,2+h*.46,.274,.09,At)}}e&&aa(a,o);for(const[n,l,h,c]of ro[o])no(a,n,l,h,c,o,e);return a}const co=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function $e(o,e,a,i,t,s,r,n,l,h){const c=o.rand,d=t>50,f=s/n;for(let u=0;u<n;u++){const g=u/n,p=a+s*g,v=d?1-.266*g-.043*Math.cos(u*4.7):1-.5*g,m=i+r*(d?.138*(g-.31):0),b=e+(d?.046*t*Math.sin(u*2.87):0);if(o.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([y,w,M])=>[m+y*r*v,t*w*v,p+M*f,p+f*(.837-M*.51),.237,b]),(y,w)=>w===0||w===4||w<0?q:l),o.box(b,p+f*.813,m,t*v*.817,f*.47,r*.714*v,fe),h&&d)for(const y of we){const w=b+y*t*v*.474;o.at(w,p+.76*f,m,[0,0,-y*.177],()=>{o.coat(()=>o.box(0,0,0,t*.067,f*.122,r*v*.48,ie),xe.satin),o.box(-y*.92,-.56,-.078*r*v,t*.081,f*.214,r*v*.175,ae);for(let M=-3;M<=3;M++){const k=M*r*v*.069;o.box(.025*y*t,-f*.396,k,1.84,f*.49,r*v*.041,M===2?At:q),M%2===0&&o.box(.042*y*t,-f*.312,k,1.46,.74,r*v*.032,M===-2?Xe:I)}})}if(h||u===n-1)for(const y of we)for(let w=-5;w<=5;w++)c()<.8&&o.box(b+y*t*v*(.491-.0022*Math.abs(w)),p+f*.5,m+r*v*w*.058,.96,1.21,r*v*.031,c()>.62?Nt:Xe)}o.box(e,a+s,i,t*.53,3,r*.48,l),d&&o.at(e,a+s,i,[0,0,0],()=>{const u=r*.067;if(o.fair([[-r*.409,t*.106,-5,.9],[-r*.286,t*.214,-6,u*.72],[-r*.115,t*.341,-4,u],[r*.159,t*.283,-3,u*.674],[r*.34,t*.246,-5,2.7]],(g,p)=>p===2?ie:p===6?ae:I,.451,h?12:8,1),!!h){for(const g of we){const p=r*.083;o.at(g*t*.308,0,.163*r,[.061,-g*.091,-g*.13],()=>{o.box(0,0,0,.11*t,7,r*.47,ae),o.coat(()=>o.barrel(0,1,[[-r*.285,.971],[-r*.204,t*.066],[r*.182,t*.066],[r*.22,1.87]],At,12),xe.satin);for(let v=0;v<8;v++)o.tube(0,1,r*(v*.043-.168),t*.069,1.68,v%4?fe:ie,9);o.hull([[-.181*r,2.67,1,p*.78],[-r*.088,2.63,1,p*1.27],[.081*r,2.06,1,p*.43]],q)});for(let v=0;v<4;v++){const m=-r*.37+v*r*.051;o.box(t*g*.113,u*(.383+v*.164),m,t*.196,2.57,r*.035,v%3?I:fe,[-.169,0,0])}}o.coat(()=>o.box(t*.103,u*.87,-r*.054,.17*t,4.5,r*.12,ie),xe.foil)}})}function bt(o,e,a,i,t,s){o.tube(e,a+t*.47,i,t*.025,t,s,6,[Math.PI/2,0,0]),o.tube(e,a+t,i,t*.014,t*.57,ie,6,[Math.PI/2,0,0]),o.box(e,a+t*1.27,i,1.28,.93,1.28,wt),t>35&&(o.tube(e,a+t*.19,i,t*.075,t*.34,q,8,[Math.PI/2,0,0]),o.box(e,a+.69*t,i,t*.267,1.023,1.73,I),o.tube(e+.114*t,a+t*.72,i,.521,t*.19,ie,6,[Math.PI/2,0,0])),o.box(e,a+t*.79,i,t*.33,t*.033,t*.047,s)}function Ft(o,e,a,i,t,s,r,n,l){const h=o.rand,c=l?Te:ae;o.box(a,i,t,r,29,s,fe);for(let f=-1;f<=1;f++)o.coat(()=>o.tube(a+e*.5*r,i+f*8,t,3.51,s*.988,f===1?At:q,8),xe.metal);const d=n?Math.ceil(s/18):5;for(let f=0;f<d;f++){const u=s/d,g=t+u*(f+.5-d/2),p=h(.78,1.11),v=a+e*r*.46;if(o.box(v,i,g,p*r,29,u*.76,f%3?c:I),n){for(let m=0;m<5;m++){const b=h(1.3,7);o.coat(()=>o.box(v+e*p*r*.5,i+h(-14,14),g+h(-.37,.37)*u,b,h(1,8),h(1.8,7),[ie,I,fe,q][m%4]),m%4===0?xe.foil:xe.satin)}if(f%5!==4)for(let m=-1;m<=1;m++)o.box(v+e*p*r*.52,i+(f%2?6:-7),g+m*4,1.62,1.48,2.42,f%3?Xe:Nt)}}}function it(o,e,a,i,t,s,r,n,l){o.at(e,a,i,[t,0,0],()=>{o.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([c,d])=>[c*s,d*r]),-5,2.9,fe,.046);for(const c of we)o.box(c*s*.46,3.2,0,s*.098,1.93,r*.916,l);const h=Math.floor(r/5);for(let c=0;c<h;c++){const d=((c+.5)/h-.5)*r*.94;if(c%11<3)o.box(0,3.7,d,s*.71,1.96,3.72,c%2?I:q);else for(let f=-1;f<=1;f++){const u=o.rand(.78,4.16);o.box(f*.202*s,2.9+.5*u,d,s*.181,u,o.rand(1.1,4.6),o.rand()>.57?I:ae)}c%7===1&&o.box(.32*s,5.86,d,1.57,.72,2.48,Xe)}})}function ca(o,e){const a=o.rand;o.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(i,t)=>t===0||t===4?fe:t===2?ae:q);for(const i of we){const t=r=>r.map(([n,l])=>[n*i,l]),s=[[-623,11,7,24,0,23*i],[-544,24,11,39,0,38*i],[-330,34,16,49,0,48*i],[-113,44,17,59,0,65*i],[83,53,16,70,0,81*i],[247,54,12,67,0,81*i],[406,41,12,66,0,65*i],[510,33,12,49,0,58*i]];if(o.fair(s,(r,n)=>n===4||n===0?I:r===3||r===0?ae:r===2&&n===2?ie:Qe,.324,e?20:8,e?2:1),o.fair(s.map(([r,n,l,h,c,d])=>[r,n,-h*.94,-l,c,d]),(r,n)=>r===3?Ye:n===6?I:ie,.38,10,1),o.plate(t([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,ae,.095),o.plate(t([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,Qe,.11),o.plate(t([[115,127],[163,136],[163,221],[118,224]]),46,50,Ye,.05),o.plate(t([[114,244],[168,244],[165,251],[117,251]]),46,50,Ye),Ft(o,i,i*164,1,222,286,19,e,0),o.at(i*76,0,-252,[0,-i*.116,0],()=>Ft(o,i,13*i,0,0,383,17,e,0)),o.at(i*52,0,-495,[0,-i*.135,0],()=>Ft(o,i,7*i,0,0,125,13,e,0)),o.box(i*61,0,499,69,74,53,I),o.tube(i*134,-7,365,27,156,I,12),e){qt(o,!1,138*i,48.28,301,10);for(let r=0;r<4;r++){const n=i*(48+r*7.6),l=48+r*5.21,h=-342+112*r;it(o,n,l,h,-.046,18+r,66+r*6,!0,ie)}for(let r=0;r<21;r++){const n=-350+r*19.4,l=48+r*.942,h=i*(27+r*.659);o.box(h,l+1.51,n,3.01,3.59,14.6,q,[-.046,0,0]),r%3===2&&o.box(h,l+3.64,n,1.48,.86,3.16,Xe)}it(o,92*i,68,134,.019,23,149,!0,ae),it(o,48*i,66,384,.037,19,92,!0,I);for(let r=0;r<6;r++){const n=57+r*44;o.hull([[n-12,5,34,58,.22,111*i],[n,7,36,72,.26,111*i],[n+18,5,35,68,.24,111*i]],r===2?Ye:I),o.box(111*i,70,n,6,4,3.1,ie)}for(let r=0;r<17;r++)o.box(i*124,50,7+r*6,23,3,4.1,r%2?q:fe),o.box(i*82,46,393+r*5.5,49-r*1.6,24,4.56,I,[.132,0,0]);for(let r=0;r<56;r++){const n=a(-478,352),l=i*(42+.059*(n+475)),h=42+Math.min(24,.043*(n+478));o.box(l+a(-12,12),h,n,a(3,13),a(1,10),a(4,18),Ht(Qe,a(.36,1)))}for(let r=0;r<4;r++)$e(o,i*143,42,106+r*69,26,13,32,2,q,!1),bt(o,i*143,56,106+r*69,a(11,29),I)}}if(o.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],Ye),e)for(let i=0;i<150;i++){const t=-548+i*6.32,s=Math.min(29,10+(t+548)*.033),r=Math.min(67,26+.047*(t+548));for(const n of we)o.box(n*s,r+2,t,1.83,1.84,3,i%11?fe:Nt);i%12===0&&o.box(0,r+1.7,t,s*1.82,1.3,1.2,Qe)}$e(o,-60,62,259,91,60,234,4,ie,e),$e(o,-63,121,299,61,43,96,3,Qe,e),$e(o,67,55,319,65,34,155,3,ae,e);for(const i of we)if(o.box(-60+i*38,93,265,24,7,137,ae),o.box(-60+i*47,98,265,3,8,126,ie),e)for(let t=0;t<16;t++){const s=209+t*7;o.box(-60+i*50,97,s,5,3,4,t%4===3?q:I),o.beam([-60+i*47,96,s],[-60+i*31,76,s],1.44,q)}if(bt(o,-64,157,309,58,I),bt(o,-49,121,220,49,I),e)for(let i=0;i<8;i++)bt(o,a(-83,-39),155,a(276,318),a(10,36),q)}function la(o,e){o.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(i,t)=>i===1?ke:t===2?at:Te,.61,e?28:10,e?2:1);for(const i of we){const t=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],s=t.map(([r,n,l,h,c])=>[r,n,l,h,0,c*i]);o.fair(s.map(([r,n,l,h,c,d])=>[r,n*.918,l*.59,h*.51,c,d]),q,.42,10,1);for(const r of we)o.fair(s.map(([n,l,h,c,d,f])=>[n,l*.95,r>0?13:h*.97,r>0?c+12:-14,d,f]),(n,l)=>n===0||n===3?ke:l%4===2?n<7?at:q:l%4===0?Te:n===8?I:ie,.55,e?24:8,e?2:1);o.hull([[-72,41,-34,36,.1,115*i],[93,98,-58,46,.3,109*i],[281,67,-49,39,.21,89*i]],Te),ia(o,i,t,e),o.tube(116*i,0,267,39,105,q,12);for(let r=1;r<t.length-1;r++){const[n,l,h,c,d]=t[r],[f,u,,,g]=t[r+1],p=g+u-d-l,v=f-n;o.at(i*(d+l+p*.5-13),0,n+v*.5,[0,i*Math.atan2(p,v),0],()=>{Ft(o,i,0,0,0,Math.hypot(p,v)*.98,13,e,1)}),e&&(o.at(i*d,c+11,n,[0,0,0],()=>{for(let m=-2;m<=2;m++)o.box(m*5,0,2,3,9,21,m%2?I:ke)}),(r===3||r===6)&&$e(o,d*i,c+4,n,41,17,66,3,ke,!0))}if(e){qt(o,!0,i*244,98,-89,21),it(o,i*213,89,45,.086,29,114,!0,ke),it(o,i*246,92,-208,-.104,35,91,!0,ke),it(o,i*246,-78,-208,.104,33,64,!0,q);for(let r=0;r<9;r++){const n=-.85+r*.209,l=i*(106+Math.cos(n)*151),h=-92+Math.sin(n)*283,c=102-32*n*n;o.at(l,c,h,[0,-i*n*.6,0],()=>{o.at(0,-2,0,[0,.269*i,-.056*i],()=>{const d=38+10*Math.cos(r*1.739);o.fair([[-16,d*.24,-19,-5],[-8,d*.88,-24,2],[0,d,-25,5],[7,d*.83,-22,3],[19,d*.29,-26,-4]],(f,u)=>f===1?I:u===2?Te:q,.535,12,2),o.coat(()=>o.tube(0,3,0,2.16,d*1.87,r%3===0?ke:I,9,[0,Math.PI/2,0]),xe.satin);for(let f=-4;f<5;f++)o.box(f*d*.2,4.88,0,3.82,2.93,4.3,f===3?Xe:fe)})})}for(let r=0;r<9;r++)o.tube(i*142,58,51+13*r,5,71,r%3?I:q,8,[0,Math.PI*.5,0]),o.box(i*112,66,51+13*r,8,3,6,wt)}}for(const i of we)o.at(0,0,0,[0,0,0],()=>{o.hull([[-452,4,-7,7,.18,107*i],[-340,22,-21,19,.34,182*i],[-190,28,-26,27,.17,187*i],[5,23,-33,39,.29,157*i]],(t,s)=>s===2?ke:s===6?I:Te)}),$e(o,i*99,44,96,33,41,77,4,at,e);const a=e?58:20;o.at(0,88,-14,[-Math.PI/2,0,0],()=>{o.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(i,t)=>i===1||i===6?ke:i===2||i===5?t%3===1?Xe:fe:i===8?ie:Te,a)}),sa(o,e),bt(o,0,182,-14,73,ke),$e(o,0,65,173,81,36,132,4,I,e)}function ha(o,e){const a=new Bt(72,o?182:641);o?la(a,e):(ca(a,e),na(a,e)),oa(a,o,e);for(const[i,t,s,r]of co[o])no(a,i,t,s,r,o,e);return a}function da(){const o=new J0(x(),13),e=new G,a=new ko;return{set(i,t){e.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(t.matrixWorld),a.setFromProjectionMatrix(e,i.coordinateSystem,i.reversedDepth)},visible(i){return o.center.copy(i),a.intersectsSphere(o)}}}function fa(o,e,a,i,t,s,r,n){const l=new Mt,h=i.shadowSize,c=qe(h,2670,10500,t),d=Array.from({length:6},()=>new l0(0,0,0,0)),f={...a.shared,silhouette:{value:c.map},fleetLight:{value:new G},pitch:{value:1/h},shadowPixel:{value:.98*5340/h},bursts:{value:d}},u=Jo(e,t,o,r,f),g=Yt(f,!0),p=Yt(f),v=Yt(f,!1,!0),m=new DataView(n);let b=0;const y=(C,E,le=!0)=>{const S=C.mesh(new Mt,E).geometry;if(le){const D=m.getUint32(b,!0);if(D!==S.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const ne=new Uint8Array(n,b+4,D);S.setAttribute("access",new c0(ne,1,!0)),b+=D+4}return S},w=[0,1].map(C=>[!1,!0].map(E=>y(ha(C,E),g).scale(1,C?.565:.67,1))),M=[0,1].map(C=>[!1,!0].map(E=>{const le=E?v:p,S=new h0(y(ra(C,E),le),le,112);return E&&u.add(S),S.instanceMatrix.setUsage(St),S.frustumCulled=!1,o.add(S),S})),k=new Bt(2);k.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),k.box(-.21,.12,-.06,.31,.25,1.18,2435116);const z=new h0(y(k,p,!1),p,470);z.frustumCulled=!1,z.instanceMatrix.setUsage(St),o.add(z);const A=Me(718),L=new U,V=x(),R=x(),T=Array.from({length:80},()=>({r:A(.18,1.24),speed:A(.34,1.1),dir:x(A(-1,1),A(-1,1),A(-1,1)).normalize(),spin:x(A(-1,1),A(-1,1),A(-1,1)).normalize()}));function O(C){z.count=0;for(const E of C.blasts){if(!E.live||E.kind||E.p.distanceToSquared(C.pilot.p)>1650**2)continue;const le=E.age/E.ttl;for(let S=0;S<10&&z.count<470;S++){const D=T[(S+Math.floor(E.seed))%T.length];R.copy(E.p).addScaledVector(D.dir,(.08+2.86*le*D.speed)*E.size),L.setFromAxisAngle(D.spin,E.age*(1+D.r*5)+E.seed),V.setScalar(D.r*(1-Q.smoothstep(le,.67,1))),z.setMatrixAt(z.count++,H.compose(R,L,V))}}z.instanceMatrix.needsUpdate=!0}for(const C of s){const E=new Lt(w[C.side][+(C.p.length()<3500)],g);E.matrix.copy(C.transform),E.matrixAutoUpdate=!1,E.castShadow=!0,l.add(E),C.mesh=E}c.draw(e,l,x(0,0,-1125),r);const Y=ea(l);o.add(l);const H=new G,Ae=x(1,1,1),P=x(),F=[],B=new Ct(x(),r),N=new Ct;function se(C){B.origin.copy(C);for(const E of s)if(!(B.distanceSqToPoint(E.p)>E.radius*E.radius)&&(N.copy(B).applyMatrix4(E.inv),E.mesh.geometry.boundsTree.raycastFirst(N,nt)))return!0;return!1}const Ze=da();function Le(C,E){Ze.set(E,o),O(C),f.fleetLight.value.copy(o.matrixWorld).invert().premultiply(c.matrix);for(const S of M)for(const D of S)D.count=0;const le=Math.min(520,119*E.projectionMatrix.elements[5])**2;u.begin();for(const S of C.craft)if(!S.death){const D=S.p.distanceToSquared(C.pilot.p)<le&&Ze.visible(S.p),ne=M[S.side][Number(D)];ne.material===v&&u.assign(S,ne.count),ne.setMatrixAt(ne.count++,H.compose(S.p,S.q,Ae))}u.draw();for(const S of M)for(const D of S)D.instanceMatrix.clearUpdateRanges(),D.count&&(D.instanceMatrix.addUpdateRange(0,D.count*16),D.instanceMatrix.needsUpdate=!0);for(const S of s)S.mesh.geometry=w[S.side][+(C.pilot.p.distanceToSquared(S.p)<3500**2)];F.length=0;for(const S of C.blasts)S.live&&(S.energy=S.size*S.size*Math.exp(-4*S.age/S.ttl),S.power=S.energy/(100+S.p.distanceToSquared(C.pilot.p)),F.push(S));F.sort((S,D)=>D.power-S.power);for(let S=0;S<d.length;S++){const D=F[S];if(!D){d[S].w=0;continue}P.copy(D.p).applyMatrix4(o.matrixWorld),d[S].set(P.x,P.y,P.z,D.energy*1.61)}a.shared.flashLight.value.copy(d[0]),a.shared.occlusion.value=se(C.pilot.p)?.052:1,P.set((C.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(C.pilot.q).applyQuaternion(o.quaternion),a.shared.ionLight.value.set(P.x,P.y,P.z,C.flash*136)}return{update:Le,clearance:Y}}const pa=`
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
}`,ua=`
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
}`;function D0(o,e,a,i){const t=new zo(2,2),s=new Ao;s.setIndex(t.index),s.setAttribute("position",t.getAttribute("position"));const r=(u,g)=>{const p=new Z0(new Float32Array(i*g),g);return s.setAttribute(u,p),p.setUsage(St)},n=r("start",3),l=r("stop",3),h=r("style",4),c=new Ot({vertexShader:pa,fragmentShader:ua,uniforms:{noise:{value:e}},transparent:!0,depthWrite:!1,blending:a?Lo:Vo,side:nt,forceSinglePass:!0}),d=new Lt(s,c);d.frustumCulled=!1,d.renderOrder=a?3:4,o.add(d);let f=0;return{add(u,g,p,v,m,b){f>=i||(n.setXYZ(f,u.x,u.y,u.z),l.setXYZ(f,g.x,g.y,g.z),h.setXYZW(f,p,v,m,b),f++)},submit(){s.instanceCount=f;for(const u of[n,l,h])u.clearUpdateRanges(),f&&u.addUpdateRange(0,f*u.itemSize),u.needsUpdate=!0;f=0}}}function ma(o,e,a){const i=D0(o,e,!1,3200),t=D0(o,e,!0,370),s=x(),r=x(),n=x(),l=x(),h=Me(514),c=Array.from({length:97},()=>x(h(-1,1),h(-1,1),h(-1,1)).normalize().multiplyScalar(h(.21,1))),d=[];for(const f of a)for(const[u,g,p,v]of co[f.side])d.push({p:x(u,g*(f.side?.565:.67),p+4).applyMatrix4(f.transform),size:v*f.scale*3.6,side:f.side});return function(u){const g=u.pilot.p;for(const p of d)i.add(p.p,p.p,p.size,1,p.side,.81);for(const p of u.craft){if(p.death)continue;const v=g.distanceTo(p.p),m=l.subVectors(g,p.p).normalize().dot(n.set(0,0,1).applyQuaternion(p.q));if(!(m<-.23))for(const[b,y,w,M]of ro[p.side]){s.set(b,y,w+.25).applyQuaternion(p.q).add(p.p),r.set(b,y,w+2.3).applyQuaternion(p.q).add(p.p);const k=Math.max(M*(p.side?3.34:4.11),Math.min(10,v*.006));i.add(s,s,k,1,p.side,(p.side?.41:.52)+m*.29),v<360&&i.add(s,r,M*2.01,0,p.side,.3)}}for(const p of u.pulses)if(p.live){const v=p.p.distanceTo(g),m=p.large?4.41:p.player?.57:1.041,b=p.large?.063:p.player?.013:.023;l.copy(p.velocity),u.inheritMotion&&p.owner.velocity&&l.sub(p.owner.velocity),r.copy(p.p).addScaledVector(l,-Math.min(b,p.age+.002)),i.add(p.p,r,m+v*.00118,0,p.side,p.large?.81:p.player?1.4:.81),v<860&&i.add(p.p,p.p,m*2.8,1,p.side,.43)}u.flash>0&&(s.set(u.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(u.pilot.q).add(g),i.add(s,s,1.9,1,0,u.flash*32));for(const p of u.blasts)if(p.live){const v=p.age/p.ttl,m=p.p.distanceTo(g),b=p.size*(.15+.98*Math.sqrt(v)),y=Math.exp(-v*6.8),w=Q.smoothstep(m/p.size,1.7,8);if(i.add(p.p,p.p,p.size*(1.42+w*1.03+y),1,2,(.067+w*.363)*y),!p.kind){t.add(p.p,p.p,b,2,v,p.seed);for(let k=1;k<=3;k++)n.copy(c[(k*31+Math.floor(p.seed))%c.length]),s.copy(p.p).addScaledVector(n,b*.83),t.add(s,s,b*(.33+k*.12),2,Math.min(1,v+k*.043),p.seed+k*3)}const M=m>2500?3:m>860?11:31;if(v<.79)for(let k=0;k<M;k++)n.copy(c[(k+Math.floor(p.seed))%c.length]),s.copy(p.p).addScaledVector(n,p.size*(.16+3.37*v)),r.copy(s).addScaledVector(n,-p.size*.24),i.add(s,r,Math.max(.082,p.size*.013),0,2,Math.exp(-v*3.1))}i.submit(),t.submit()}}const J=Q.clamp,he=(o,e)=>1-Math.exp(-o*e),ga=new U().setFromEuler(new p0(.274,-.455,.035,"YXZ")),E0=new U,Gt=new U,Oe=x(),ve=x(),tt=x(),re=x(),va=314,ba=586,Xa=964,xa=1048;function lo(o,e,a){return e.throttleAxis&&(o.lever=J(o.lever+e.thrust*a*.86,0,1)),e.brake&&(o.lever=0),o.jet=!!(e.throttleAxis&&o.air>.146),o.airbrake=!!(o.jet&&(e.drift||e.brake)),o.drifting=!!(!o.jet&&e.drift&&!e.brake),e.throttleAxis&&o.assist?o.lever:e.thrust}function ho(o,e,a,i,t){const s=Math.sin(a),r=Math.cos(a),n=(s*.98*Q.smoothstep(i,60,290)+e.yaw*.185)*t,l=e.yaw*1.31-a;return o.set(e.pitch*1.46*t+s*n,r*n-e.x*.43*t,e.roll?e.roll*2.56:J(Math.atan2(Math.sin(l),Math.cos(l))*5.9,-3.4,3.4))}function Xt(o,e,a,i,t){const s=Math.min(i*.43,t*.413),r=Math.hypot(e,a),n=J((r/s-.066)/.934,0,1),l=n*(.39+.61*n)/Math.max(.001,r);o.dx=e*l,o.dy=a*l}class Za{constructor(e){this.world=e,this.up=x(),this.position=x(),this.orientation=new U,this.velocity=x(),this.spin=x(),this.vector=x(),this.angular=x(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(ga),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=this.lever=0,this.jet=this.airbrake=this.drifting=!1,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(e,a,i){this.world&&(a=this.world.drive(this,a,e));const{position:t,orientation:s,velocity:r,spin:n}=this,{pitch:l,yaw:h,roll:c,brake:d}=a,f=lo(this,a,e),u=this.jet?0:a.x,g=this.jet?0:a.y,p=a.boost&&!this.drifting&&!this.airbrake,v=this.guided?1:2;(u||g||f||l||h||c||p)&&(this.departed=!0,this.lens&&(u||g||f||p)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+e*20)),this.jolt*=Math.exp(-5*e);const m=p&&!d?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*e)+Math.max(0,m-this.boost)*e*15),this.boost+=(m-this.boost)*he(m?7.1:4.8,e);const b=1/(1+Math.max(0,r.length()/v-445)*49e-5);Oe.set(l*1.028*b,h*1.01*b,c*1.81*Math.sqrt(b));const y=a.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(y){const L=Q.smoothstep(this.air,.009,.37);tt.copy(this.up).applyQuaternion(Gt.copy(s).invert());const V=L*Q.smoothstep(Math.hypot(tt.x,tt.y),.12,.52),R=Math.atan2(tt.x,tt.y)-this.bank,T=this.bank+V*Math.atan2(Math.sin(R),Math.cos(R));!c&&V>0&&(this.bank=Math.atan2(Math.sin(T),Math.cos(T)));const O=(this.battle?1.45:1.1)*b*(1-.32*L),Y=l*O+V*(1-Q.smoothstep(Math.abs(l),0,.21))*J(tt.z*1.16,-.57,.57),H=h*O,P=J(h*(1.57-.58*L)-u*(.47-.16*L),-1.49,1.49)-T,F=c?c*2.18:J(Math.atan2(Math.sin(P),Math.cos(P))*4.56,-2.86,2.86);Oe.set(Math.cos(this.bank)*Y+Math.sin(this.bank)*H,Math.cos(this.bank)*H-Math.sin(this.bank)*Y,F),this.jet&&ho(Oe,a,T,r.length(),b)}this.angular.subVectors(Oe,n).clampScalar(-1,1),n.lerp(Oe,he(d?13:8.85,e)),y&&!c?this.bank=J(this.bank+n.z*e,-Math.PI,Math.PI):this.bank=0;const w=n.length();if(w>1e-5&&(E0.setFromAxisAngle(Oe.copy(n).divideScalar(w),w*e),s.multiply(E0).normalize()),y){const L=Math.cos(n.z*e),V=Math.sin(n.z*e);n.set(L*n.x+V*n.y,L*n.y-V*n.x,n.z)}const M=p?1:this.airbrake?Math.min(f,.32):f,k=this.guided?157:this.battle?ba:va;if(Gt.copy(s).invert(),ve.copy(r).applyQuaternion(Gt),re.set(u,g,-M).clampLength(0,1),d)re.copy(ve).multiplyScalar(-4.25).clampLength(0,179*v);else if(this.drifting)re.setScalar(0);else if(this.assist||this.guided){const L=this.battle?113+Math.min(490,1.29*Math.abs(ve.z)):v*65+Math.min(v*430,(this.guided?.62:1.07)*Math.abs(ve.z)),V=this.guided?0:e,R=2.24,T=(u*68-ve.x-n.y*ve.z*V)*R+n.y*ve.z,O=(g*68-ve.y+n.x*ve.z*V)*R-n.x*ve.z,Y=Math.min(1,L/Math.max(.001,Math.hypot(T,O)));re.x=T*Y,re.y=O*Y,re.z=J((re.z*(M<0?92:k+(482*v-k+(this.guided?5480:4998)*this.travel)*this.boost)-ve.z)*1.28,-v*((this.battle?149:76)+115*this.boost+74*this.kick),v*(this.battle?131:76)+154*this.travel)}else re.x*=48,re.y*=48,re.z*=v*(61+125*this.boost+54*this.kick);this.vector.lerp(Oe.set(re.x/57,re.y/57,re.z/180).clampScalar(-1,1),he(13,e));const z=this.drifting?0:J(-re.z/(103*v)+Math.max(0,-ve.z)*.00182,0,1.24);this.throttle+=(z-this.throttle)*he(z>this.throttle?9.4:5.4,e),r.addScaledVector(re.applyQuaternion(s),e),this.world?.atmosphere(this,e);const A=this.guided?524+5610*this.travel:xa+5086*this.travel;r.lengthSq()>A*A&&r.setLength(A),r.lengthSq()<1e-4&&r.setScalar(0),t.addScaledVector(r,e),this.range<2e4&&i?.(this),this.world?.contact(this)}}function Ja(o,e){const a=new Set,i={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},t={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0},s=new S0;let r=0,n=0;const l=new S0;let h=!1;const c=m=>Number(a.has(m)),d=()=>{a.clear(),h=!1,r=n=0,Object.assign(t,{drag:!1,orbit:!1,dx:0,dy:0}),o.style.cursor=""},f={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyF:"regroup",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",m=>{m.ctrlKey||m.metaKey||m.altKey||m.target.tagName==="BUTTON"&&["Space","Enter"].includes(m.code)||((f[m.code]||m.code.startsWith("Arrow")||["Space","PageUp","PageDown"].includes(m.code))&&m.preventDefault(),!m.repeat&&(a.add(m.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","PageUp","PageDown","Space","ShiftLeft","ShiftRight"].includes(m.code)||m.code.startsWith("Arrow"))&&e("takeover"),f[m.code]&&e(f[m.code])))}),window.addEventListener("keyup",m=>a.delete(m.code)),window.addEventListener("blur",d),o.addEventListener("contextmenu",m=>m.preventDefault());const u=()=>{t.dx=t.dy=0};o.addEventListener("pointerleave",()=>{t.drag||u()}),o.addEventListener("pointerenter",m=>{h=!!m.relatedTarget?.closest?.("button,#panel"),h&&(l.set(m.clientX,m.clientY),u())}),o.addEventListener("pointerdown",m=>{!m.isPrimary&&m.pointerType!=="touch"||(h=!1,o.setPointerCapture(m.pointerId),t.orbit=m.button!==0||m.altKey,t.orbit||(e("takeover"),m.pointerType!=="touch"&&(Xt(t,m.clientX-innerWidth*.5,m.clientY-innerHeight*.5,innerWidth,innerHeight),a.add("Primary"))),t.orbit&&u(),t.drag=!0,s.set(m.clientX,m.clientY),o.style.cursor=t.orbit?"grabbing":"crosshair")}),o.addEventListener("pointermove",m=>{if(!t.drag&&m.pointerType==="touch"||t.drag&&!o.hasPointerCapture(m.pointerId))return;const b=m.clientX-s.x,y=m.clientY-s.y;if(t.orbit)t.yaw-=b*.0062,t.pitch=J(t.pitch-y*.0062,-1.48,1.48),s.set(m.clientX,m.clientY);else if(m.pointerType==="touch")t.dx=J(b/134,-1,1),t.dy=J(y/134,-1,1);else{const w=m.clientX-innerWidth*.5,M=m.clientY-innerHeight*.5;if(h){const k=Math.hypot(m.clientX-l.x,m.clientY-l.y);if(k<64){const z=Q.smoothstep(k,7,64);Xt(t,w*z,M*z,innerWidth,innerHeight);return}}h=!1,Xt(t,w,M,innerWidth,innerHeight)}}),o.addEventListener("pointerup",()=>a.delete("Primary")),o.addEventListener("pointercancel",()=>a.delete("Primary")),o.addEventListener("lostpointercapture",m=>{a.delete("Primary"),(t.orbit||m.pointerType==="touch")&&u(),t.drag=t.orbit=!1,o.style.cursor=""}),o.addEventListener("wheel",m=>{m.preventDefault(),t.zoom=J(t.zoom*Math.exp(m.deltaY*(t.zoom<.64?.00149:72e-5)),t.minZoom??(t.inspection?.035:.64),1.75)},{passive:!1});const g=document.querySelector("#pad"),p=m=>{const b=g.getBoundingClientRect();r=J((m.clientX-b.left-b.width/2)/37,-1,1),n=J((b.top+b.height/2-m.clientY)/37,-1,1),g.firstElementChild.style.transform="translate("+r*33+"px,"+-n*33+"px)"};g.addEventListener("pointerdown",m=>{e("takeover"),g.setPointerCapture(m.pointerId),p(m)}),g.addEventListener("pointermove",m=>{g.hasPointerCapture(m.pointerId)&&p(m)}),g.addEventListener("lostpointercapture",()=>{r=n=0,g.firstElementChild.style.transform="none"});for(const m of document.querySelectorAll("[data-hold]"))m.addEventListener("pointerdown",b=>{e("takeover"),m.setPointerCapture(b.pointerId),a.add(m.dataset.hold)}),m.addEventListener("lostpointercapture",()=>a.delete(m.dataset.hold));function v(m){const b=i;return b.coordinated=!0,b.firing=!!c("Primary"),b.throttleAxis=!0,b.x=c("KeyE")-c("KeyQ"),b.y=c("PageUp")-c("PageDown"),b.thrust=n||c("KeyW")-c("KeyS"),b.roll=-r||c("KeyA")-c("KeyD"),b.pitch=c("ArrowUp")-c("ArrowDown")||-t.dy,b.yaw=c("ArrowLeft")-c("ArrowRight")||-t.dx,b.drift=!!(c("ShiftLeft")||c("ShiftRight")),b.boost=!!c("Space")&&!b.drift,b.brake=!!c("KeyX"),t.orbit||(t.yaw=Math.atan2(Math.sin(t.yaw),Math.cos(t.yaw))*Math.exp(-5*m),t.pitch*=Math.exp(-5*m)),b}return{read:v,look:t,reset:d,neutral:u}}const{lerp:ot,smoothstep:st}=Q,Tt=o=>Math.atan2(Math.sin(o),Math.cos(o)),ut=x(),ya=x(),Zt=x(),Jt=x(),F0=x(),He=x(),wa=new U,P0=new U;function Wt(o){const e=st(o,3200,16800)*(1-st(o,28400,39900));return ot(536,1350,st(o,450,5100))+e*3020}function Ma(o,e,a){const{orientation:i,velocity:t,spin:s}=o,r=st(o.air,.052,.24),n=lo(o,a,e),l=o.jet,h=Number(a.boost&&!o.airbrake&&!o.drifting&&!a.brake);o.jolt*=Math.exp(-5*e),o.kick=o.kick*Math.exp(-5.6*e)+Math.max(0,h-o.boost)*e*15,o.boost+=(h-o.boost)*he(h?8:6,e);const c=t.length(),d=1/(1+Math.max(0,c-1020)*61e-5),{yaw:f,pitch:u,roll:g,x:p,y:v}=a;ut.copy(o.up).applyQuaternion(P0.copy(i).invert());const m=r*st(Math.hypot(ut.x,ut.y),.1,.42),b=Tt(o.bank+m*Tt(Math.atan2(ut.x,ut.y)-o.bank)),y=Math.cos(b),w=Math.sin(b),M=J(f*1.31-p*.26,-1.35,1.35),k=g?g*3.15:J(Tt(M-b)*5.9,-3.4,3.4),z=(o.drifting?2.33:1.54)*d,A=st(c,60,290);Zt.set((y*u+w*f)*z,(y*f-w*u)*z,k).lerp(ho(ya,a,b,c,d),r),o.angular.subVectors(Zt,s).clampScalar(-1,1),s.lerp(Zt,he(ot(12.8,8.65,r),e));const L=s.length();L>1e-6&&i.multiply(wa.setFromAxisAngle(F0.copy(s).divideScalar(L),L*e)).normalize(),o.bank=g&&!l?0:Tt(b+s.z*e);const V=s.z*e*(1-r);s.set(Math.cos(V)*s.x+Math.sin(V)*s.y,Math.cos(V)*s.y-Math.sin(V)*s.x,s.z);const R=Wt(o.altitude),T=ot(n,ot(1.65,1.49,r),o.boost),O=a.brake?0:o.airbrake?Math.min(.37,n)*R:R*T;if(!o.drifting){const P=a.brake?4.35:o.airbrake?2.2:h?3.48:c>O?2.78:2.21;He.set((1-r)*p*128,(1-r)*v*128,-O).applyQuaternion(i);const F=ot(c,He.length(),he(P,e));He.lengthSq()===0&&He.copy(t),He.setLength(F),t.lerp(He,he(ot(10.8,6.7,r),e)),t.dot(He)>0&&t.lengthSq()>.36*F*F&&t.setLength(F),l&&t.addScaledVector(o.up,-12.1*(1-A)*e),!l&&t.length()<.05&&O===0&&t.setScalar(0)}o.position.addScaledVector(t,e),o.world.contact(o);const Y=t.length();o.drag=Math.max(0,(c-Y)/e);const H=Math.min(1,Math.sqrt(o.air)*(Y/4110)**3*4.2);o.heat+=(H-o.heat)*he(H>o.heat?1.65:.65,e);const Ae=o.drifting||o.airbrake?0:J(.94*T+(Y-c)/(e*1350),0,1.24);o.throttle+=(Ae-o.throttle)*he(8,e),Jt.copy(t).applyQuaternion(P0.copy(i).invert()),o.vector.lerp(F0.set(Jt.x/165,Jt.y/145,(c-Y)/(e*570)).clampScalar(-1,1),he(9,e))}function fo(){const o=[],e=(i,t,s,r,n,l,h,c)=>{const d=x(t,s,r),f=new U().setFromEuler(new p0(l,n,h,"YXZ")),u=new G().compose(d,f,x().setScalar(c)),g={p:d,q:f,scale:c,transform:u,side:i,inv:u.clone().invert(),radius:c*(i?530:665)};return o.push(g),g};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const a=Me(322);for(let i=0;i<38;i++){const t=a(4900,11100),s=i<23?a(-.99,.99):a(1.05,5.3);e(i%2,t*Math.sin(s),t*a(-.665,.33),-t*Math.cos(s),a(-3,3),a(-.55,.55),a(-.7,.7),a(.56,1.38))}return o}function Sa(o){const e=[];for(const a of o){if(a.p.length()>5600)continue;const i=(t,s,r,n,l,h)=>{const c=x(t,s,r).applyMatrix4(a.transform),d=x(n,l,h).multiplyScalar(a.scale);e.push({p:c,q:a.q,inverse:a.q.clone().invert(),radius:d,reach:Math.max(n,l,h)*a.scale})};if(a.side){i(0,0,30,318,105,368);for(const t of[-1,1])i(t*172,0,-113,123,78,368)}else i(0,0,-120,109,65,531),i(0,3,288,175,81,326),i(-62,80,267,58,112,158)}return e}const po=[[-29500,106e3,58078],[-9880,13600,2160],[-9480,11650,1305],[-9220,10250,670],[-8960,9300,313],[-8740,8510,151],[-8490,7770,121],[-7340,7410,124],[-6040,7040,139],[-4800,6410,108],[-4150,5500,87],[-3340,4800,103],[-2120,4160,152],[-1550,3260,110],[-1420,2070,81],[-930,1120,96],[-515,220,109],[-620,-890,133],[-1580,-1690,124],[-2830,-2500,158],[-3660,-3150,194],[-4560,-3780,176],[-5650,-4510,180],[-6010,-5460,260],[-6520,-6110,465],[-7650,-7110,1040],[-9030,-8620,2080],[-12300,-11400,5150],[-17200,-16100,8950]],uo=[...po[0],0,0,0,0,-.21,2.407,-.095,.93,1.13,-.28];uo[1]+=Ke;const ka=6400,{clamp:za,lerp:e0,smoothstep:Aa}=Q;function Rt(){return{p:x(),right:x(),up:x(),forward:x(),h:0}}function La(o){const e=po.map(([k,z,A])=>ao(k,z+Ke,A)),a=e[0],i=e[1];e.splice(1,0,...[.13,.35,.6,.78,.91,.955,.976].map(k=>x().lerpVectors(a,i,k)));const t=new Y0(e);t.arcLengthDivisions=16384;const s=t.getLength(),r=Math.ceil(s/10),n=s/r,l=t.getPointAt(ka/s),h=new U().setFromRotationMatrix(new G().lookAt(e[0],l,x().subVectors(e[0],xt))),c=h.clone().invert(),d=t.getSpacedPoints(r),f=d.map(k=>k.distanceTo(xt)-Pe),u=x().subVectors(xt,l).applyQuaternion(c);for(const k of d)k.sub(l).applyQuaternion(c);const g=d.map((k,z)=>x().subVectors(d[Math.min(z+6,r)],d[Math.max(z-6,0)]).normalize()),p=x(),v=x(),m=w0(),b=[-1,1].map(k=>{const z=new Float32Array(r+1).fill(400);if(!o)return z;for(let A=0;A<=r;A++)if(!(f[A]>780)){v.crossVectors(g[A],p.subVectors(d[A],u)).normalize();for(let L=116;L<=388;L+=12)if(p.copy(d[A]).addScaledVector(v,k*L).applyQuaternion(h).add(l),M0(p,m),m.height-Math.max(0,io(o,m.x,m.y))<76){z[A]=Math.max(60,L-47);break}}for(let A=r;A>0;A--)z[A-1]=Math.min(z[A-1],z[A]+2.1);for(let A=0;A<r;A++)z[A+1]=Math.min(z[A+1],z[A]+1.6);return z});function y(k,z){const A=za(k/n,0,r),L=Math.min(r-1,Math.floor(A)),V=A-L;return z.h=e0(f[L],f[L+1],V),z.port=e0(b[0][L],b[0][L+1],V),z.starboard=e0(b[1][L],b[1][L+1],V),z.p.lerpVectors(d[L],d[L+1],V),z.forward.lerpVectors(g[L],g[L+1],V).normalize(),z.up.subVectors(z.p,u),z.right.crossVectors(z.forward,z.up).normalize(),z.up.crossVectors(z.right,z.forward),z}function w(k,z){return Wt(z)}const M=d.findIndex((k,z)=>z>r*.6&&f[z]>1760&&f[z-1]<=1760)*n;return{rotation:h,inverse:c,origin:l,sample:y,speed:w,finish:M,length:s,base:u}}function Va(){const o=fo();for(const e of o){const a=Math.hypot(e.p.x,e.p.y),i=408+e.radius+Aa(-e.p.z,5800,10800)*470;a<i&&(e.p.x*=i/a,e.p.y*=i/a),e.p.z>2700&&(e.p.z=2700-(e.p.z-2700)*.76),e.transform.setPosition(e.p),e.inv.copy(e.transform).invert()}return o}const{clamp:t0}=Q,Re=x(),C0=x(),I0=x(),X=x(),Be=x(),Ne=x(),Dt=x(),Ve=x(),ce=x(),j0=new G,q0=new U,W0=new U,o0=x(0,1,0),a0=x(0,0,-1),U0=3820,mo=2190,O0=()=>({p:x(),velocity:x(),q:new U,hp:3}),H0=()=>({live:!1,p:x(),velocity:x(),ttl:0}),B0=(o,e)=>Array.from({length:o},e);class Ta{constructor(e=fo(),a=null,i=!0){this.obstruction=a,this.ships=e,this.zones=Sa(e),this.pilot=O0(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=B0(368,H0),this.blasts=B0(96,H0),this.cooldowns=e.map((t,s)=>s%5*.113),this.beamIndex=this.blastIndex=0,this.rng=Me(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,i&&this.fireTeams()}fireTeams(){const e=this.rng,a=(i,t,s,r,n,l,h,c,d=0,f=48)=>{const g={id:this.wings.length,side:i,home:x(t,s,r),course:x(),members:[],retask:d,hold:d,enemy:null};this.wings.push(g);const p=x(n,l,h).normalize(),v=new U().setFromRotationMatrix(j0.lookAt(x(),p,o0));for(let m=0;m<6;m++){const b=O0(),y=Math.ceil(m/2),w=m%2?1:-1,M=x(w*f*y,y?e(-.52,.52)*f:0,y*f*e(.62,1.23));b.p.copy(M).applyQuaternion(v).add(g.home),b.velocity.copy(p).multiplyScalar(c),b.q.copy(v),Object.assign(b,{id:this.craft.length,slot:m,wing:g,off:M,side:i,speed:c,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:x(),avoid:x(),phase:e(0,de)}),g.members.push(b),this.craft.push(b)}};a(0,-28,2,-44,.08,-.084,-1,119,1.7,36),a(0,36,9,-50,-.16,-.056,-1,103,1.31,31),a(1,1,0,-388,.009,.003,-1,113,4.1,52),a(1,251,-46,-427,-1,.216,.41,148,3,36),a(0,-461,-104,-795,1,.34,-.518,193,3.76),a(1,-370,29,-1103,.669,-.107,1,214,2.1),a(1,493,-383,-689,-.847,.46,.04,201,1.3),a(0,695,239,-1712,-1,-.25,.4,202,3.25),a(1,-24,-363,-1460,.48,.15,1,171,2.24),a(0,-116,137,-1293,-.41,-.336,1,171,1.7),a(1,704,163,-1420,-.86,-.44,.36,199,2.1),a(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),a(1,461,177,854,-.32,-.21,-1,180,3.75),a(0,-216,-343,750,.15,.36,-1,173,3.61);for(let i=14;i<28;i++){const t=e(0,de),s=e(890,2710);a(i%2,s*Math.cos(t),e(-720,550),-970+s*Math.sin(t),-Math.cos(t),e(-.34,.34),-Math.sin(t),e(164,263),e(1,5),e(36,74))}a(1,-510,-602,-2025,.82,-.5,.11,218,4.2),a(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),a(1,820,902,-678,-1,-.39,-.2,210,2.74),a(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[i,t,s,r,n]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const l=this.craft[i];l.p.set(t,s,r),l.q.multiply(W0.setFromAxisAngle(a0,n))}for(let i=0;i<68;i++){const t=this.craft[12+Math.floor(e(0,58))],s=this.craft[12+Math.floor(e(0,58))];if(t.side!==s.side){const r=this.pulse(t.p,t.side,s.p,t,!1),n=e(.1,.83)*Math.min(r.ttl,t.p.distanceTo(s.p)/1030);r.p.addScaledVector(r.velocity,n),r.age=n,r.ttl-=n}}for(const[i,t,s,r,n]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const l=this.burst(Ve.set(t,s,r).applyMatrix4(this.ships[i].transform),n);l.age=e(.06,.51)}}burst(e,a,i,t=0){const s=this.blasts[this.blastIndex++%this.blasts.length];return s.live=!0,s.p.copy(e),i?s.velocity.copy(i).multiplyScalar(.28):s.velocity.setScalar(0),s.size=a,s.kind=t,s.age=0,s.seed=this.rng(0,95),s.ttl=t?.32:a>39?this.rng(2.7,4.7):this.rng(1.01,2.12),s}pulse(e,a,i,t,s){const r=this.pulses[this.beamIndex++%this.pulses.length];r.live=!0,r.p.copy(e),r.owner=t,r.side=a,r.large=s,r.player=t===this.pilot,r.velocity.subVectors(i,e);const n=r.velocity.length(),l=s?1560:this.inheritMotion?r.player?U0:mo:r.player?1610:1030;if(r.velocity.setLength(l),this.inheritMotion&&t.velocity&&r.velocity.add(t.velocity),r.ttl=s?n/l:this.inheritMotion?r.player?.74:1.04:r.player?1.25:1.67,r.blocked=!1,this.obstruction){const h=r.velocity.length(),c=this.obstruction(e,Ne.copy(r.velocity).normalize(),r.ttl*h,t.transform?92:0);c<r.ttl*h-.001&&(r.blocked=!0,r.ttl=c/h)}return r.age=0,r}task(e){const a=e.members.find(h=>!h.death);if(e.lead=a,!a)return;const i=this.rng;let t=1/0,s;for(const h of this.wings){if(e.side===h.side)continue;const c=h.members.find(f=>!f.death);if(!c)continue;const d=c.p.distanceToSquared(a.p)*i(.56,1.48);d<t&&(t=d,s=c)}const r=a.p.distanceToSquared(this.pilot.p)<4800**2,n=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const h=e.id%2?1:-1;e.course.set(h*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(n||i()<.43||!s){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const h=n&&r?438:1830;e.course.add(Ve.set(i(-h,h),i(-.56,.56)*h,i(-h,h))),r||e.course.lerp(Ve.set(0,0,-800),.6)}else e.enemy=s;e.retask=this.time+i(2.91,6.04)}steer(e,a){const i=e.wing,t=i.lead,s=this.time;if(e.death||!t)return;i.enemy&&!i.enemy.death?X.copy(i.enemy.p).addScaledVector(i.enemy.velocity,.41):X.copy(i.course),t!==e&&t.p.distanceToSquared(e.p)<740**2&&(I0.copy(e.off).applyQuaternion(t.q).add(t.p).addScaledVector(t.velocity,.65),X.lerp(I0,i.enemy?.67:.89));const n=i.id>=28,l=e.p.distanceToSquared(this.pilot.p)>(n?1150:3500)**2;l&&X.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&s>i.hold&&!l&&!n&&X.lerp(e.attack.p,t===e?.47:.26),X.x+=Math.sin(e.phase+s*.965)*51,X.y+=Math.cos(e.phase*.43+s*.76)*58,e.accel.subVectors(X,e.p).setLength(n?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(l?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const c of this.craft){if(c===e||c.death)continue;const d=e.p.distanceToSquared(c.p);d<2809&&e.avoid.addScaledVector(Ve.subVectors(e.p,c.p),Math.min(29,6520/(d+19))*(1-d/2809))}Be.copy(e.p).addScaledVector(e.velocity,.71);for(const c of this.zones){if(c.p.distanceToSquared(Be)>(c.reach+97)**2)continue;Ne.subVectors(Be,c.p).applyQuaternion(c.inverse),Ve.copy(c.radius).addScalar(82);const d=Ne.divide(Ve).length();d<1.46&&(Ne.divide(Ve).normalize().applyQuaternion(c.q),e.avoid.addScaledVector(Ne,t0(1.46-d,0,1)*860))}const h=this.pilot.p.distanceTo(e.p);h<54&&s>.29&&e.avoid.addScaledVector(Ne.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-h)),s<i.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,a){if(e.death){if(e.death-=a,e.death>0)return;e.death=0;let r=this.ships[e.side?1:0];for(let n=0;n<27;n++){const l=this.ships[n];l.side===e.side&&l.p.distanceToSquared(this.pilot.p)<r.p.distanceToSquared(this.pilot.p)&&(r=l)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(r.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const i=this.time;(this.tick+e.id)%6===0&&this.steer(e,a),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(Ve.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,a).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,a),Re.copy(e.velocity).normalize(),C0.crossVectors(Re,o0).normalize();const t=t0(C0.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(i*2+e.phase);if(e.bank+=(t-e.bank)*(1-Math.exp(-4.6*a)),q0.setFromRotationMatrix(j0.lookAt(Ve.setScalar(0),Re,o0)).multiply(W0.setFromAxisAngle(a0,e.bank)),e.q.slerp(q0,1-Math.exp(-6*a)),i>=e.seek){let r=.21,n=null;for(const l of this.craft){if(l.side===e.side||l.death)continue;ce.subVectors(l.p,e.p);const h=ce.length();if(h>1360||h<23)continue;const c=Re.dot(ce)/h-h*26e-5;c>r&&(n=l,r=c)}if(e.side&&!this.respawn&&i>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const l=Re.dot(ce.subVectors(this.pilot.p,e.p).normalize());l>.68&&(l>r||e.id%9===4)&&(n=this.pilot)}e.attack=n,e.seek=i+this.rng(.34,.71)}const s=e.attack;if(s&&!s.death&&i>e.next){const r=s.p.distanceTo(e.p),n=s===this.pilot?29:19;X.copy(s.p).addScaledVector(s.velocity,r/1030),X.add(Ve.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(n)),Re.dot(ce.subVectors(X,e.p).normalize())>.57&&this.pulse(e.p,e.side,X,e,!1),e.next=i+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let a=0;a<this.ships.length;a++){if(this.time<this.cooldowns[a])continue;const i=this.ships[a],t=this.ships[a>=16&&a<27?16+(a-16+1+Math.floor(e(0,5)))%11:(a+1+Math.floor(e(0,4))*2)%16];if(i.side===t.side){this.cooldowns[a]+=1;continue}const s=i.side?112:80,r=Be.set(e(-s,s),i.side?55:48,e(-280,280)).applyMatrix4(i.transform),n=this.craft[Math.floor(e(0,this.craft.length))];if(a<16&&i.side!==n.side&&!n.death&&n.p.distanceToSquared(r)<1800**2)this.pulse(r,i.side,X.copy(n.p).addScaledVector(n.velocity,.52),i,!1);else{const l=X.set(e(-77,77),t.side?55:48,e(-291,272)).applyMatrix4(t.transform);this.pulse(r,i.side,l,i,!0)}this.cooldowns[a]=this.time+(a<10?e(.51,1.49):a<27?e(1.27,2.48):e(3.3,5.8))}}select(){const e=this.pilot;Re.copy(a0).applyQuaternion(e.q);let a=this.inheritMotion?.99927:.9958,i=-2;this.target=this.threat=null;for(const t of this.craft){if(t.death||!t.side)continue;ce.subVectors(t.p,e.p);const s=ce.length(),r=ce.dot(Re)/Math.max(.01,s),n=r-22e-5*s;n>i&&(this.threat=t,i=n);const l=r-s*(this.inheritMotion?9e-8:19e-7)+(t===this.lock?this.inheritMotion?48e-5:.0012:0);if(s<1760&&l>a){if(this.obstruction&&this.obstruction(e.p,Ne.copy(ce).normalize(),s)<s-5)continue;a=l,this.target=t}}this.lock=this.target}release(){const e=this.pilot;this.next=this.time+(this.inheritMotion?.172:.102);const a=this.fired++%2*2-1;Be.set(5.07*a,-.28,-2).applyQuaternion(e.q).add(e.p);const i=this.target;if(!i)X.copy(e.p).addScaledVector(Re,600);else{X.copy(i.p),ce.copy(i.velocity),this.inheritMotion&&ce.sub(e.velocity);for(let t=0;t<2;t++)X.copy(i.p).addScaledVector(ce,Be.distanceTo(X)/(this.inheritMotion?U0:1610))}this.pulse(Be,0,X,e,!1),this.flash=.068}impact(e,a){if(e.live=!1,a===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const i=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,i-this.shield)),this.shield=Math.max(0,this.shield-i),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(a.p,48,a.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),a.hp-=e.player?1.23:this.inheritMotion?.18:1,a.hp>0){this.burst(e.p,8,a.velocity,1);return}a.death=this.rng(4,8),this.burst(a.p,26,a.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,a){const i=Math.min(e.ttl,a);if(e.age+=i,e.ttl-=a,e.p.addScaledVector(e.velocity,i),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let t=null,s=1/0;for(let r=e.side?-1:0;r<this.craft.length;r++){const n=r<0?this.pilot:this.craft[r];if(n.side===e.side||n.death||n.p.distanceToSquared(e.p)>120**2)continue;ce.subVectors(e.p,n.p),Dt.subVectors(e.velocity,n.velocity);const l=t0(ce.dot(Dt)/Math.max(.01,Dt.lengthSq()),0,i),h=e.player?this.inheritMotion?7.3:9.7:n===this.pilot?8:8.5;ce.addScaledVector(Dt,-l).lengthSq()<h*h&&-l<s&&(s=-l,t=n)}t&&(e.p.addScaledVector(e.velocity,s),this.impact(e,t))}step(e,a){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const i of this.wings)(this.time>=i.retask||i.lead?.death)&&this.task(i);for(const i of this.craft)this.move(i,e);this.resolveSpacing?.(),this.barrage(),this.select(),a&&!this.respawn&&this.time>=this.next&&this.release();for(const i of this.pulses)i.live&&this.travel(i,e);for(const i of this.blasts)i.live&&(i.age+=e,i.p.addScaledVector(i.velocity,e),i.age>=i.ttl&&(i.live=!1))}}const{sin:K,cos:mt}=Math,{lerp:gt,smoothstep:je,clamp:vt}=Q,$=x(),i0=x(),N0=x(),s0=x(),_0=x(),n0=x(),r0=new G,K0=new U,Ra=new U,Da=x(0,0,-1),Q0=48;class Ea extends Ta{constructor(e,a,i,t){super(a,t,!1),this.route=e,this.data=i.world.data,this.ground=w0(),this.column=e.sample(0,Rt()),this.pace=Wt(this.column.h),this.marker=e.sample(925,Rt()).p,this.preview=Rt(),this.offset=0,this.distance=0,this.join(i),this.inheritMotion=!0,this.lead=632+77*K(1.17),this.point=Rt(),this.rng=Me(958142),this.enemies=Q0*2,this.phase="ORBITAL PURSUIT",this.complete=!1,this.split=0;for(let s=0;s<5;s++){const r=+(s<2),n=r?Q0:s===2?6:10;for(let l=0;l<n;l++){const h=this.rng(0,de),c=(l+this.rng(-.34,.34))/n,d={id:this.craft.length,group:s,side:r,slot:l,rank:c,phase:h,hp:3,death:0,p:x(),velocity:x(),q:new U,bank:0,dev:x(),dv:x(),avoid:x(),stream:x(),last:x(),sight:x(),depth:0,next:this.rng(.18,r?22:3.8),r:this.rng(.5,1.15)};this.craft.push(d),this.form(d,0),d.p.copy(d.stream),d.velocity.copy(this.point.forward).multiplyScalar(this.pace),d.q.setFromRotationMatrix(r0.lookAt($.setScalar(0),d.velocity,this.point.up))}}for(let s=0;s<14;s++){const r=a[s],n=this.burst($.set(this.rng(-100,100),54,this.rng(-212,180)).applyMatrix4(r.transform),this.rng(39,124));n.age=this.rng(.1,1.44)}for(let s=0;s<5;s++)this.resolveSpacing();this.select()}join(e){const{p:a,forward:i,up:t}=this.column;this.pilot.p.copy(a),this.pilot.velocity.copy(i).multiplyScalar(this.pace),this.pilot.q.setFromRotationMatrix(r0.lookAt($.setScalar(0),i,t)),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.spin.setScalar(0),e.vector.setScalar(0),e.boost=e.kick=e.bank=0,e.drifting=e.airbrake=!1,e.lever=1,e.throttle=.9,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}form(e,a){const{rank:i,group:t,slot:s,phase:r}=e,n=this.high??1,l=.62+.38*n;let h,c,d;if(e.side){const b=t===0?-1:1,y=a-2.65*i,w=y*.51+t*.59,M=(s%4-1.5)/1.5,k=s*2.39996+t*1.1+y*.41+K(y*.26+i*4),z=(.72+.28*K(i*Math.PI))*e.r,A=this.lead+b*(48+n*42)*K(.32*a+.88),L=Math.min(A-104,319+n*109);d=A+(1-2*i)*L+19*K(r+y);const V=gt(.46,1.19,je(d,65,705)),R=K(w+.14)*102+K(5.7*i-.67*y)*56,T=b*(158+78*mt(y*.62+t*.57)+this.split*235),O=131*mt(k)*z+M*73+29*K(7*i+y*.53);h=V*(T+R+O),c=V*(b*(73*K(y*.62+.97)+24)+42*K(w*1.36+2.4*i)+100*K(k)*z+34*K(r+.47*y)+this.split*b*97),c+=V*(1-n)*69}else if(t===2){const b=s%2?1:-1,y=Math.floor(s/2),w=je(K(a*.43+s*1.78-1),.28,1)*je(a,1,6);h=b*(26+y*27+9*K(a*.81+y)+w*58),c=(y===2?-16:6)+K(a*.93+s*2.1)*7+w*27,d=20+y*49+9*K(a*.78+s*.35)+w*140}else{const b=t===3?-1:1,y=a-1.85*i+.6*t,w=1-je(a,1,9);h=l*b*(134+70*mt(y*.55)+48*K(4*i+y)+w*(220+120*i)+20*mt(r+y)),c=l*(b*(68*mt(y*.74)+88*w)+28*K(r+y*.68)+26),d=130+this.lead*.37-240*i+65*K(y*.67)+w*114}const f=this.route.sample(this.distance+d,this.point),u=je(f.h,140,600),g=gt(238,350,u),p=gt(Math.min(81,f.h-65),241,u);c=c<0?p*Math.tanh(c/p):g*Math.tanh(c/g);const v=h<0?f.port:f.starboard,m=v*.73;Math.abs(h)>m&&(h=Math.sign(h)*(m+Math.tanh((Math.abs(h)-m)/(v-m))*(v-m))),e.stream.copy(f.p).addScaledVector(f.right,h).addScaledVector(f.up,c)}separate(e){const a=e.avoid.setScalar(0);for(const t of this.craft){if(e===t||t.death)continue;const s=e.p.distanceToSquared(t.p);if(e.depth>t.depth&&(e.side||!t.side)){const n=e.sight.distanceToSquared(t.sight);if(n<.095*.095){const l=Math.sqrt(n),h=vt(33/Math.max(100,t.depth),.042,.095);l<h&&a.addScaledVector($.subVectors(e.sight,t.sight),260*(1-l/h)/Math.max(.004,l))}}if(s>6724)continue;const r=Math.max(.01,Math.sqrt(s));if(r<54){$.subVectors(e.p,t.p).divideScalar(r);const n=vt(N0.subVectors(t.velocity,e.velocity).dot($),0,138);a.addScaledVector($,(54-r)*(8.1+.163*n))}e.group===t.group&&(a.addScaledVector($.subVectors(t.dv,e.dv),.33),a.addScaledVector($.subVectors(t.dev,e.dev),.41))}const i=e.p.distanceTo(this.pilot.p);i<28&&a.addScaledVector($.subVectors(e.p,this.pilot.p),460/Math.max(i,.1)-460/28),a.clampLength(0,412)}move(e,a){if(e.death)return;(this.tick+e.id)%5===0&&this.separate(e),this.form(e,this.time);const i=this.point;if(e.dv.addScaledVector(e.avoid,a).addScaledVector(e.dev,-5.5*a).multiplyScalar(Math.exp(-5.65*a)),e.dev.addScaledVector(e.dv,a).clampLength(0,32),_0.copy(e.p),e.p.copy(e.stream).add(e.dev),i.h<600){const r=M0($.copy(e.p).applyQuaternion(this.route.rotation).add(this.route.origin),this.ground),n=io(this.data,r.x,r.y),l=r.height-Math.max(0,n)-gt(29,51,je(n,-6,14));l<40&&e.p.addScaledVector(i.up,l<=-40?-l:(40-l)**2/160)}e.last.copy(e.velocity),e.velocity.subVectors(e.p,_0).divideScalar(a),s0.copy(e.velocity).addScaledVector(i.forward,Math.max(0,165-this.pace)).normalize();const t=$.subVectors(e.velocity,e.last).dot(i.right)/a,s=vt(.008*t+.16*K(1.72*this.time+e.phase),-1.26,1.26);e.bank+=(s-e.bank)*he(4.6,a),K0.setFromRotationMatrix(r0.lookAt($.setScalar(0),s0,i.up)).multiply(Ra.setFromAxisAngle(Da,e.bank)),e.q.slerp(K0,he(8.6,a)),this.time>e.next&&this.volley(e)}resolveSpacing(){for(const e of this.craft)if(!e.death)for(let a=-1;a<e.id;a++){const i=a<0?this.pilot:this.craft[a];if(i.death)continue;const t=e.p.distanceToSquared(i.p);if(t>=289)continue;const s=Math.sqrt(t);$.subVectors(e.p,i.p).multiplyScalar((17-s)/Math.max(.01,s*(a<0?1:2))),e.p.add($),e.dev.add($),a>=0&&(i.p.sub($),i.dev.sub($))}}volley(e){if(e.next=this.time+(e.side?this.rng(17,31):this.rng(1.26,3.2)),e.side&&e.rank<.53)return;let a=null,i=1e6;if(e.side&&this.rng()<.24&&e.depth<1450)a=this.pilot;else for(const r of this.craft){if(e.side===r.side||r.death)continue;i0.subVectors(r.p,e.p);const n=i0.length();if(n<50||n>1350)continue;const l=i0.dot(s0)/n;if(!e.side&&l<.68)continue;const h=(n+(1-l)*390)*this.rng(.56,1.5);h<i&&(a=r,i=h)}if(!a)return;const t=e.p.distanceTo(a.p),s=e.side?22:27;n0.copy(a.p).addScaledVector(N0.subVectors(a.velocity,e.velocity),t/mo),n0.add($.set(this.rng(-s,s),this.rng(-s,s),this.rng(-s,s))),this.pulse(e.p,e.side,n0,e,!1)}barrage(){this.distance<10500&&this.time<18&&super.barrage()}impact(e,a){super.impact(e,a),a.side&&a.death&&this.enemies--}advance(e,a,i){if(this.complete)return;Ma(e,a,i);const{route:t,pilot:s,column:r}=this;s.p.subVectors(e.position,t.origin).applyQuaternion(t.inverse),s.velocity.copy(e.velocity).applyQuaternion(t.inverse),s.q.copy(e.orientation).premultiply(t.inverse);const n=Wt(r.h);this.pace+=(n-this.pace)*he(n<this.pace?2.78:2.21,a),this.distance+=this.pace*a,t.sample(this.distance,r);const l=r.h;this.high=je(l,590,4600),this.offset=s.p.distanceTo(r.p),this.lead=gt(499,632,this.high)+77*K(this.time*.76+1.17);const h=vt(this.pace*1.38,645,2200);this.pullUp=e.clearance<1500&&e.downrate>72&&e.clearance<105+e.downrate*2.27,this.jet=e.jet;const c=vt($.subVectors(s.p,r.p).dot(r.forward),-310,850);this.marker.copy(t.sample(this.distance+h+c,this.preview).p),this.split=je(this.distance,this.route.finish-3100,this.route.finish),this.phase=this.split>0?"BREAKAWAY":l<650?"CANYON RUN":l<5500?"LOW APPROACH":l<29800?"ATMOSPHERIC ENTRY":l>=39900?"ORBITAL PURSUIT":"TRANSFER BURN";for(const d of this.craft)d.death||(d.depth=d.sight.subVectors(d.p,this.pilot.p).length(),d.sight.multiplyScalar(1/Math.max(1,d.depth)));super.step(a,i.firing),this.complete=this.distance>=this.route.finish||!this.enemies}}function Fa(){const o=document.querySelector("#scope"),e=o.getContext("2d"),a=x(),i=x(),t=[];return(s,r,n)=>{if(o.hidden=!s,!s||o.parentElement.hidden)return;const l=innerWidth,h=innerHeight,c=Math.min(1.6,devicePixelRatio);(o.width!==Math.round(l*c)||o.height!==Math.round(h*c))&&(o.width=Math.round(l*c),o.height=Math.round(h*c)),e.setTransform(c,0,0,c,0,0),e.clearRect(0,0,l,h);const d=m=>{a.copy(m).applyMatrix4(r.matrixWorld).applyMatrix4(n.matrixWorldInverse);const b=a.z<-.2;return a.applyMatrix4(n.projectionMatrix),a.set((a.x+1)*l*.5,(1-a.y)*h*.5,a.z),b},f=s.pilot;if(s.damage>0){const m=e.createRadialGradient(l*.5,h*.5,0,l*.5,h*.5,l*.55);m.addColorStop(0,"#ec431000"),m.addColorStop(1,"rgba(255,68,15,"+s.damage*.52+")"),e.fillStyle=m,e.fillRect(0,0,l,h)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,t.length=0;for(const m of s.craft)!m.side||m.death||(m.range=f.p.distanceTo(m.p),m.range<1680&&d(m.p)&&a.x>21&&a.x<l-21&&a.y>52&&a.y<h-68&&(m.x=a.x,m.y=a.y,t.push(m)));t.sort((m,b)=>m===s.target?-1:b===s.target?1:m.range-b.range);for(let m=0;m<Math.min(t.length,3);m++){const b=t[m],y=b.x,w=b.y,M=Math.min(42,Math.max(10,h*9/(25+b.range)));e.beginPath(),b===s.target?(e.strokeStyle=e.fillStyle=s.hit>0?"#fff5ca":"#ffac74",e.moveTo(y,w-M),e.lineTo(y+M,w),e.lineTo(y,w+M),e.lineTo(y-M,w),e.closePath(),e.fillText(Math.round(b.range)+" M",y,w+M+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(y-4,w-M-4),e.lineTo(y,w-M),e.lineTo(y+4,w-M-4)),e.stroke()}if(d(s.marker)&&a.x>36&&a.x<l-36&&a.y>61&&a.y<h-70){const m=a.x,b=a.y;e.strokeStyle="#9de7f5db",e.lineWidth=1.65,e.beginPath();for(const y of[-1,1])e.moveTo(m+21*y,b-6),e.lineTo(m+14*y,b),e.lineTo(m+21*y,b+6);e.stroke()}else{i.copy(s.marker).applyMatrix4(r.matrixWorld).applyMatrix4(n.matrixWorldInverse);const m=Math.atan2(-i.y,i.x);e.save(),e.translate(l*.5+Math.cos(m)*Math.min(h*.46,l*.39),h*.5+Math.sin(m)*h*.32),e.rotate(m),e.strokeStyle="#acecfd",e.lineWidth=2.2,e.beginPath();for(let b=0;b<2;b++)e.moveTo(-9+b*8,-7),e.lineTo(-1+b*8,0),e.lineTo(-9+b*8,7);e.stroke(),e.restore()}const g=s.respawn?"RELAUNCH  "+Math.ceil(s.respawn):s.pullUp?"PULL UP":s.time-s.lastKill<.89?"INTERCEPT  +1":"";g&&(e.fillStyle="#ffe6b7",e.fillText(g,l/2,h*.18));const p=l<700?87:34,v=l/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",v,p+1),e.fillText("HULL",v,p+17);for(const[m,b]of[s.shield,f.hp].entries())e.fillStyle="#111922c0",e.fillRect(v+35,p-5+m*16,87,4),e.fillStyle=m===1?"#eee1c9":"#93d7f3",e.fillRect(v+35,p-5+m*16,b*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(s.eliminations).padStart(2,"0"),v+136,p+10)}}function ei(o,e,a,i,t,s,r,n){const l=new Mt,h=x(),c=x(),d=new U,f=Fa();let u,g,p,v,m,b=!1;function y(){if(v??=La(s.world.data),$o(s,uo),s.battle=!0,s.world.survey(s),h.copy(v.origin),l.quaternion.copy(v.rotation),!p){g=Va();const z=s.light.clone().applyQuaternion(v.inverse);p=fa(l,e,a,i,t,g,z,n),m=ma(l,a.noise.value,g),o.add(l)}u=new Ea(v,g,s,p.clearance.obstruction),b=!0,l.visible=!0,document.body.classList.add("battle")}function w(z,A){const L=u.fired,V=u.eliminations,R=u.damage;u.advance(s,z,A),u.pilot.p.lengthSq()<19e3**2&&(u.pilot.jolt=0,p.clearance.contact(u.pilot),u.pilot.jolt&&(s.jolt=Math.max(u.pilot.jolt,s.jolt)),u.toWorld(s)),u.fired!==L&&r.event("pulse"),V!==u.eliminations&&r.event("break"),u.damage>R&&(s.jolt=.55,r.event("impact"))}function M(z){if(!s.battle){b&&(b=l.visible=!1,document.body.classList.remove("battle"),a.shared.flashLight.value.w=a.shared.ionLight.value.w=0,a.shared.occlusion.value=1,f(null));return}if(l.position.subVectors(h,s.position),l.updateMatrixWorld(),u.pilot.p.lengthSq()<19e3**2){const A=u.pilot.p;c.copy(z.position).applyQuaternion(v.inverse).add(A),p.clearance.clip(A,c),z.position.subVectors(c,A).applyQuaternion(l.quaternion),z.updateMatrixWorld()}p.update(u,z),m(u),f(u,l,z)}function k(){return s.battle&&c.copy(s.up).applyQuaternion(d.copy(s.orientation).invert()),s.battle?{battle:{time:u.time,phase:u.phase,distance:u.distance,remaining:u.enemies,complete:u.complete,throttle:s.lever,drift:s.drifting,jet:s.jet,airbrake:s.airbrake,separation:u.offset,boost:s.boost,eliminations:u.eliminations,fired:u.fired,hits:u.streak,shield:u.shield,hull:u.pilot.hp,lost:u.lost,ships:g.length,fighters:u.craft.filter(z=>!z.death).length,bank:Math.atan2(c.x,c.y),tally:u.tally.slice()}}:{}}return{start:y,step:w,update:M,stats:k,get readout(){return u}}}export{$a as A,Ya as B,Qa as C,Ka as D,$o as E,qa as F,xa as G,xt as H,f0 as I,kt as J,Ha as K,ja as L,Wa as M,Ba as N,ga as O,Bt as P,Na as Q,Ua as R,Oa as S,de as T,Za as U,ea as V,Ja as W,ei as X,Pe as a,w0 as b,J as c,Ho as d,We as e,et as f,It as g,zt as h,be as i,Yo as j,_o as k,M0 as l,A0 as m,Ko as n,No as o,Qo as p,Ke as q,Me as r,he as s,io as t,Ht as u,x as v,ze as w,Ga as x,_a as y,Xa as z};
