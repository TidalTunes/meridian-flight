import{f as Ci,C as Pe,M as N,cf as Pi,cg as _,h as r0,i as Jt,az as lo,k as gt,ch as vo,g as Go,u as Yo,ap as Xo,ar as Zo,z as Et,a as bo,aU as Jo,P as Fi,c5 as co,D as At,ci as _t,x as ei,ai as xo,L as Ii,K as Xt,av as ji,V as Bo,cj as G,ck as l0,O as qi,d as c0,cl as h0,S as f0,cm as Wo,cn as Qt,co as Hi,cp as ho,cq as Kt,F as Oi,H as d0,U as p0,aM as u0,cr as m0,bD as g0,bH as v0,o as eo,cs as si,ct as b0}from"./three-core-BIjbzjfI.js";import"./three-renderer-Bm35c4Sw.js";import{M as x0}from"./spatial-index-DHWp5iJc.js";const ge=2*Math.PI,y=(t=0,e=0,a=0)=>new Ci(t,e,a);function be(t){return(e=0,a=1)=>(t=Math.imul(1664525,t)+1013904223>>>0,e+(a-e)*t/4294967296)}const ko=new Map;function No(t){return t.isColor?t:(ko.has(t)||ko.set(t,new Pe(t)),ko.get(t))}const Zt=(t,e)=>No(t).clone().multiplyScalar(e),y0=y(1,1,1),w0=y(0,0,1),ni=t=>t.isQuaternion?t:new _().setFromEuler(new vo(...t)),M0=y(),S0=y(),Se=y(),Ke=y();class yo{constructor(e=1,a=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new N,this.tile=e,this.rand=be(a)}at(e,a,r,i,n){const s=this.m;this.m=s.clone().multiply(new N().compose(y(e,a,r),ni(i),y0)),n(),this.m=s}face(e,a,r,i){const n=e[0],s=e[1],o=e[2],h=No(a);Se.crossVectors(M0.subVectors(s,n),S0.subVectors(o,n)).normalize();const l=Math.abs(Se.x),c=Math.abs(Se.y),f=Math.abs(Se.z),d=l>c&&l>f?"z":"x",m=c>l&&c>f?"z":"y";Se.transformDirection(this.m);const v=this.p.length/3,p=i?i[0]:this.rand(),u=i?i[1]:this.rand();for(let x=0;x<e.length;x++){const g=e[x];Ke.copy(g).applyMatrix4(this.m),this.p.push(Ke.x,Ke.y,Ke.z),this.n.push(Se.x,Se.y,Se.z),this.c.push(h.r,h.g,h.b),r?this.uv.push(...r[x]):this.uv.push(p+g[d]/this.tile,u+g[m]/this.tile),x>1&&this.idx.push(v,v+x-1,v+x)}}box(e,a,r,i,n,s,o,h){const l=e-i/2,c=e+i/2,f=a-n/2,d=a+n/2,m=r-s/2,v=r+s/2,p=y(l,f,m),u=y(c,f,m),x=y(l,d,m),g=y(c,d,m),b=y(l,f,v),w=y(c,f,v),S=y(l,d,v),k=y(c,d,v);if(h){const M=ni(h),L=y(e,a,r);for(const R of[p,u,x,g,b,w,S,k])R.sub(L).applyQuaternion(M).add(L)}this.blocks.push(this.p.length/3),this.face([p,x,g,u],o),this.face([b,w,k,S],o),this.face([S,k,g,x],o),this.face([p,u,w,b],o),this.face([p,b,S,x],o),this.face([u,g,k,w],o)}skin(e,a,r=!0){const i=e[0].length,n=Array.from({length:i},()=>[this.rand(),this.rand()]);for(let s=1;s<e.length;s++){const o=e[s],h=e[s-1];for(let l=0;l<i;l++){const c=(l+1)%i;this.face([h[l],h[c],o[c],o[l]],typeof a=="function"?a(s-1,l):a,null,n[l])}}r&&(this.face([...e[0]].reverse(),typeof a=="function"?a(0,-1):a),this.face(e.at(-1),typeof a=="function"?a(e.length-2,-1):a))}hull(e,a,r=!0){this.skin(e.map(([i,n,s,o,h=.28,l=0])=>{const c=Math.min((o-s)*.42,n*h),f=n*(1-h);return[y(l+n,s+c,i),y(l+n,o-c,i),y(l+f,o,i),y(l-f,o,i),y(l-n,o-c,i),y(l-n,s+c,i),y(l-f,s,i),y(l+f,s,i)]}),a,r)}surface(e,a,r=!0,i=!0,n=.64,s){const o=e[0].length,h=i?o:o-1,l=this.rand(),c=this.rand(),f=[],d=e.map((p,u)=>{let x=0;const g=[];for(let b=0;b<=h;b++){const w=p[b%o];b&&(x+=w.distanceTo(p[b-1]));const S=u?f[u-1][b][1]+w.distanceTo(e[u-1][b%o])/this.tile:c;g.push(s?s(u,b):[l+x/this.tile,S])}return f.push(g),p.map((b,w)=>{const S=p[(w+1)%o],k=p[(w+o-1)%o];return!i&&w===0?S.clone().sub(b).normalize():!i&&w===o-1?b.clone().sub(k).normalize():S.clone().sub(b).normalize().add(b.clone().sub(k).normalize()).normalize()})}),m=e.slice(1).map((p,u)=>p.map((x,g)=>x.clone().sub(e[u][g]).normalize())),v=(p,u,x,g)=>{const b=u%o,w=m[x][b],S=m[2*p-x-1]?.[b],k=S&&w.dot(S)>n?w.clone().add(S):w;return Se.crossVectors(d[p][b],k).transformDirection(this.m),Ke.copy(e[p][b]).applyMatrix4(this.m),this.p.push(Ke.x,Ke.y,Ke.z),this.n.push(Se.x,Se.y,Se.z),this.c.push(g.r,g.g,g.b),this.uv.push(...f[p][u]),this.p.length/3-1};for(let p=0;p<e.length-1;p++){let u,x,g;for(let b=0;b<h;b++){const w=typeof a=="function"?a(p,b):a;if(w===null){g=null;continue}const S=No(w);g!==S&&(u=v(p,b,p,S),x=v(p+1,b,p,S));const k=v(p,b+1,p,S),M=v(p+1,b+1,p,S);this.idx.push(u,k,M,u,M,x),g=S,u=k,x=M}}r&&i&&(this.face(e[0].slice().reverse(),typeof a=="function"?a(0,-1):a),this.face(e.at(-1),typeof a=="function"?a(e.length-2,-1):a))}fair(e,a,r=.64,i=24,n=2,s=!0){const o=e.map(([d,m,v,p,u,x=0])=>[d,m,v,p,x]),h=d=>Math.sign(d)*Math.pow(Math.abs(d)<1e-8?0:Math.abs(d),r),l=(d,m)=>(o[d+1][m]-o[d][m])/(o[d+1][0]-o[d][0]),c=(d,m)=>{if(d===0)return l(0,m);if(d===o.length-1)return l(d-1,m);const v=l(d-1,m),p=l(d,m);return v*p>0?2*v*p/(v+p):0},f=[];for(let d=0;d<o.length-1;d++){const m=o[d],v=o[d+1];for(let p=0;p<n+(d===o.length-2?1:0);p++){const u=p/n,x=u*u*(3-2*u),g=u*(1-u)*(v[0]-m[0]),[b,w,S,k,M]=m.map((L,R)=>L+(v[R]-L)*x+g*((1-u)*c(d,R)-u*c(d+1,R)));f.push(Array.from({length:i},(L,R)=>{const V=ge*R/i;return y(M+w*h(Math.cos(V)),(S+k+(k-S)*h(Math.sin(V)))*.5,b)}))}}this.surface(f,typeof a=="function"?(d,m)=>a(Math.floor(d/n),m<0?-1:Math.round((m+.5)*8/i)%8):a,s)}barrel(e,a,r,i,n=32,s=!1){this.surface(r.map(([o,h,l=h])=>Array.from({length:n},(c,f)=>{const d=ge*f/n;return y(e+h*Math.cos(d),a+l*Math.sin(d),o)})),i,s,!0,.9)}hose(e,a,r,i=6,n=e.length*2){const s=new Pi(e.map(l=>y(...l))),o=s.computeFrenetFrames(n,!1),h=s.getSpacedPoints(n).map((l,c)=>Array.from({length:i},(f,d)=>{const m=ge*d/i;return l.clone().addScaledVector(o.normals[c],a*Math.cos(m)).addScaledVector(o.binormals[c],a*Math.sin(m))}));this.surface(h,r,!1)}lathe(e,a,r,i,n=16,s=!0){this.skin(r.map(([o,h,l=h])=>Array.from({length:n},(c,f)=>{const d=(f+.5)*ge/n;return y(e+h*Math.cos(d),a+l*Math.sin(d),o)})),i,s)}tube(e,a,r,i,n,s,o=12,h){h?this.at(e,a,r,h,()=>this.lathe(0,0,[[-n/2,i],[n/2,i]],s,o)):this.lathe(e,a,[[r-n/2,i],[r+n/2,i]],s,o)}beam(e,a,r,i,n=r,s=4){const o=y(...e),h=y(...a),l=o.clone().lerp(h,.5),c=o.distanceTo(h),f=new _().setFromUnitVectors(w0,h.sub(o).normalize());this.at(...l.toArray(),f,()=>{s===4?this.box(0,0,0,r,n,c,i):this.tube(0,0,0,r/2,c,i,s)})}plate(e,a,r,i,n=0){let s=0,o=0,h=0;for(let c=0;c<e.length;c++){const[f,d]=e[c],[m,v]=e[(c+1)%e.length];s+=f,o+=d,h+=f*v-d*m}s/=e.length,o/=e.length,h>0&&(e=e.slice().reverse());const l=(c,f=0)=>e.map(([d,m])=>y(d+(s-d)*f,c,m+(o-m)*f));n?this.skin([l(a,n),l(a+(r-a)*.28),l(r-(r-a)*.28),l(r,n)],i):this.skin([l(a),l(r)],i)}coat(e,a=1){const r=this.p.length/3;e(),this.coatings??=[],this.coatings.push([r,this.p.length/3,a])}mesh(e,a,r=!0){if(!this.idx.length)return;const i=new r0;if(i.setAttribute("position",new Jt(this.p,3)),a.userData.unlit||i.setAttribute("normal",new Jt(this.n,3)),i.setAttribute("color",new Jt(this.c,3)),this.coatings){const s=new Uint8Array(this.p.length/3);for(const[o,h,l]of this.coatings)s.fill(Math.round(l*255),o,h);i.setAttribute("coating",new lo(s,1,!0))}if(a.userData.unlit||i.setAttribute("uv",new Jt(this.uv,2)),this.blocks.length&&a.isShaderMaterial){const s=new Float32Array(4*this.p.length/3),o=(h,l)=>.5*y().fromArray(this.p,3*h).distanceTo(y().fromArray(this.p,3*l));for(const h of this.blocks)for(let l=h;l<h+24;l+=4){const c=o(l,l+1),f=o(l,l+3),d=Math.max(1e-4,Math.min(c*.36,f*.36,.0035*this.tile)),m=c/d,v=f/d;s.set([-m,-v,m,v,m,-v,m,v,m,v,m,v,-m,v,m,v],l*4)}i.setAttribute("seams",new lo(s,4))}i.setIndex(this.idx);const n=new gt(i,a);return n.castShadow=r,i.computeBoundingSphere(),e.add(n),n}}function _a(...t){return(e,a,r,i,n)=>{const s=o=>o===t.length?n():t[o].at(e,a,r,i,()=>s(o+1));s(0)}}const rt={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function k0(t){const e=y(-.287,1.578,-3.193),a={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new N},readingClip:{value:new N},readingDepth:{value:null}};function r(n,s,o){const l=new Go(1280,1280,Yo);l.compareFunction=t?Xo:Zo,l.minFilter=l.magFilter=Et;const c=new bo(1280,1280,{depthTexture:l,format:Jo}),f=new Fi(105,1,.09,2.32);f.position.copy(e),f.lookAt(0,.893,-3.934),f.updateMatrixWorld();const d=new co({colorWrite:!1,side:At}),m=new _t;for(const p of[...s,o])m.add(new gt(p.geometry,d));const v=n.getRenderTarget();n.setRenderTarget(c),n.clear(),n.render(m,f),n.setRenderTarget(v),a.readingClip.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),a.readingDepth.value=l,d.dispose()}function i(n,s){a.reading.value=s,n.updateMatrix(),a.seatFromWorld.value.copy(n.matrix).invert()}return{prepare:r,follow:i,uniforms:a}}const z0=`
  uniform mat4 readingClip,seatFromWorld;
  uniform vec3 bulb;
  uniform float reading;
  uniform sampler2DShadow readingDepth;
`,T0=`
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
`;function A0(){const t=document.createElement("canvas"),e=1024,a=be(29471);t.width=t.height=e;const r=t.getContext("2d"),i=(c,f,d,m,v,p,u=130,x=0)=>{if(r.fillStyle="rgb("+v+","+p+","+u+")",!x)return r.fillRect(c,f,d,m);r.beginPath(),r.roundRect(c,f,d,m,x),r.fill()},n=(c,f)=>{i(c-3,f-3,6,6,54,68,145,3),i(c-2,f-2,4,4,112,199,94,2),i(c-1,f-1,2,2,88,71,188,1)},s=(c,f,d,m)=>{i(c-1,f-2,d+2,m+4,87,107,112,5),i(c,f,d,m,111,201,140,4),i(c+2,f+2,d-4,m-4,132,241,91,3)};i(0,0,e,e,36,21,179);for(let c=0;c<2;c++)for(let f=0;f<4;f++){const d=f*256,m=c*512;i(d+1,m+2,254,508,60,136,119,3),i(d+3,m+5,250,502,91,203,102,6);const v=Math.floor(a(101,173));for(let p=0;p<2;p++)i(d+12+p*111,m+20,107,468,92,Math.floor(a(170,211)),v,6);s(d+117,m+19,9,473),s(d+14,m+16,9,479),s(d+217,m+16,9,474);for(const p of[48,98,391,462])s(d+12,m+p,214,10);i(d+229,m+8,19,490,82,174,152,4);for(let p=14;p<502;p+=36)for(let u of[8,239])n(d+u,m+p);for(let p=22;p<220;p+=28)for(let u of[10,502])n(d+p,m+u);(f+c)%3!==2&&(i(d+46,m+65,57,21,63,21,185,2),i(d+49,m+67,51,15,67,59,127),i(d+52,m+70,44,3,65,146));for(let p=0;p<4;p++){const u=d+(p%2?205:38),x=m+(p>1?373:134);i(u-5,x-5,10,10,65,27,115,5),n(u,x)}if(f===2||c===0)for(let p=0;p<13;p++)i(d+41+5*p,m+411,3,a(7,23),89,65,154)}const o=r.getImageData(0,0,e,e).data,h=new Uint8ClampedArray(o.length);for(let c=0;c<e;c++)for(let f=0;f<e;f++){const d=4*(f+e*c),m=o[4*((f+1023)%e+e*c)]-o[4*((f+1)%e+e*c)],v=o[4*(f+e*((c+1023)%e))]-o[4*(f+e*((c+1)%e))];h[d]=128+m*1.93,h[d+1]=128+v*1.93,h[d+2]=o[d+1],h[d+3]=o[d+2]+.63*(Math.abs(m)+Math.abs(v))}const l=new ei(new Uint8Array(h.buffer),e,e);return l.generateMipmaps=!0,l.wrapS=l.wrapT=xo,l.minFilter=Ii,l.magFilter=Et,l.anisotropy=4,l.needsUpdate=!0,l}function Qa(t,e,a,r,i,n,s=16){const o=s*5,h=Array.from({length:2*n+1},(c,f)=>{const d=a+(r-a)*f/(2*n);return Array.from({length:o},(m,v)=>{const p=v*ge/o,u=e+.009*(f%2)-.005*(v%5===0);return y(Math.cos(p)*u,Math.sin(p)*u,d)})}),l=Array.from({length:n*s},(c,f)=>Zt(i,.952+.065*Math.cos(152*f)));t.surface(h,(c,f)=>l[Math.floor(c/2)*s+Math.floor(f/5)],!1,!0,.64,(c,f)=>[f/20,c/4])}function Ka(t,e,a,r,i,n,s=!1,o=1){const h=new Pe(o,s?1:0,e*.819),l=40,c=(d,m)=>{const v=[],p=[];for(let u=0;u<l;u++){const x=Math.cos(ge*u/l)*d,g=Math.sin(ge*u/l)*d;p.push(y(e+i*x,a+i*g,r-n*m)),v.push([x,g])}return{points:p,uv:v}};let f=c(1,0);for(const[d,m]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const v=c(d,m);for(let p=0;p<l;p++){const u=(p+1)%l;t.face([f.points[p],f.points[u],v.points[u],v.points[p]],h,[f.uv[p],f.uv[u],v.uv[u],v.uv[p]])}f=v}t.face(f.points,h,f.uv)}function L0(t,e){return new Xt({uniforms:{noise:{value:t},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const Ue=y(.236,.204,-1).normalize(),$t=y(.27,-.7,-.66).normalize(),_o=Ue.dot($t)+.014;function Ui(t,e){const a=new ei(t,e,e);return a.wrapS=a.wrapT=xo,a.generateMipmaps=!0,a.minFilter=l0,a.magFilter=Et,a.needsUpdate=!0,a}function $a(){const t=be(1649),e=512,a=new Uint8Array(e*e*4);for(let r=0;r<4;r++){let i=1,n=0;const s=new Float32Array(e*e);for(let o=r===3?64:8;o<=e;o*=2){const h=Float32Array.from({length:o*o},()=>t());for(let l=0,c=0;l<e;l++){const f=l*o/e,d=Math.floor(f),m=(d+1)%o*o,v=f-d,p=v*v*(3-2*v);for(let u=0;u<e;u++,c++){const x=u*o/e,g=Math.floor(x),b=(g+1)%o,w=x-g,S=w*w*(3-2*w);s[c]+=i*((1-p)*(h[g+d*o]*(1-S)+h[b+d*o]*S)+p*(h[g+m]*(1-S)+h[b+m]*S))}}n+=i,i*=r===3?.91:.62}for(let o=0;o<s.length;o++)a[4*o+r]=Math.min(255,Math.max(0,128+400*(s[o]/n-.5)))}return Ui(a,e)}function V0(){const e=document.createElement("canvas");e.width=e.height=1536;const a=e.getContext("2d",{willReadFrequently:!0}),r=be(901);function i(l,c,f,d,m){a.fillStyle="rgb("+m+","+m+","+m+")",a.fillRect(l,c,f,d)}i(0,0,1536,1536,52);function n(l,c,f,d){if(f>335||d>390||f*d>36e3||f*d>13e3&&r()<.33){if(f>d*r(.7,1.3)){let v=Math.floor(f*r(.33,.67));n(l,c,v,d),n(l+v,c,f-v,d)}else{let v=Math.floor(d*r(.32,.66));n(l,c,f,v),n(l,c+v,f,d-v)}return}const m=r(171,234);if(i(l+2,c+2,f-3,d-3,247),i(l+3,c+3,f-4,d-4,m),r()<.55){const v=r()>.5?5:f-7;for(let p=7;p<d-4;p+=r(16,37))i(l+v,c+p,2,3,78),i(l+v,c+p+2,2,1,255)}if(r()<.27&&d>64&&f>47){let v=l+r(7,f-41),p=c+r(8,d-49);if(i(v,p,32,41,106),i(v+2,p+2,28,37,m),r()<.56)for(let u=4;u<36;u+=4)i(v+4,p+u,24,2,41);else i(v+4,p+5,14,3,75),i(v+4,p+10,6,2,84)}if(r()<.44){let v=l+r(4,f-20),p=c+r(4,d-23);i(v,p,13,4,60);for(let u=0;u<5;u++)i(v,p+7+u*2,r(6,18),.8,90)}for(let v=0;v<6;v++)i(l+r(4,f-5),c+r(5,d-5),r(.5,4),r(4,22),m*r(.8,1.1))}n(0,0,1536,1536);for(let l=0;l<6200;l++){const c=r(0,1536),f=r(0,1536),d=r(1,36);a.strokeStyle=r()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",a.lineWidth=r(.45,1.4),a.beginPath(),a.moveTo(c,f),a.lineTo(c+r(-.32,.32)*d,f+d),a.stroke()}const s=a.getImageData(0,0,1536,1536).data,o=new Uint8Array(s.length);for(let l=0,c=0;l<1536;l++)for(let f=0;f<1536;f++,c+=4){const d=s[c],m=r(-1,1),v=s[f>0?c-4:c+4*1536-4]-s[f<1535?c+4:c-4*1536+4],p=s[l>0?c-4*1536:c+s.length-4*1536]-s[l<1535?c+4*1536:c-s.length+4*1536];o[c]=128+v*.337+m*4.5,o[c+1]=128+p*.337+m*4.5,o[c+2]=Math.min(255,Math.max(0,d+m*19)),o[c+3]=Math.min(255,(Math.abs(v)+Math.abs(p))*r(.08,1.15)+(r()<.007?173:0))}const h=Ui(o,1536);return h.anisotropy=4,h}function Ye(t,e,a,r){const i=new Go(t,t,Yo);i.compareFunction=r?Xo:Zo,i.minFilter=i.magFilter=Et;const n=new bo(t,t,{depthTexture:i,format:Jo}),s=new qi(-e,e,e,-e,.1,a),o=new N,h=new co({colorWrite:!1,side:c0});function l(c,f,d,m=Ue){s.position.copy(d).addScaledVector(m,a*.5),s.lookAt(d),s.updateMatrixWorld();const v=[];f.traverseVisible(p=>{!p.isMesh&&!p.isPoints&&!p.isSprite||(v.push([p,p.material]),p.castShadow?p.material=h:p.visible=!1)}),c.setRenderTarget(n),c.clear(),c.render(f,s),o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),c.setRenderTarget(null);for(const[p,u]of v)p.visible=!0,p.material=u}return{map:i,matrix:o,draw:l}}const Bi=`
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
`,R0=`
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
`,E0=`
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
  ${z0}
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

${Bi}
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
      ${T0}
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
`;function Ga(t,e=4096,a=!1,r,i){const n=Ye(2048,87,390,a),s=Ye(1792,12.8,365,a),o=Ye(e,2330,10500,a),h=Ye(1024,11.5,44,a),l=Ye(1024,1.45,28,a),c={value:l.map},f={value:l.matrix},d=y(),m=new _,v=Ye(512,11.5,44,a),p=y(-283,229,-401),u=y(),x=new _,g=new _,b=(T,D,ne)=>{D.updateMatrix(),z.shipAxes.value.setFromMatrix4(D.matrix);const Z=D.position,Le=(Y,Me,Dt,Mo)=>{const Ct=D.quaternion;if(!Y.offset||Y.interior!==ne||Dt.angleTo(Ct)>Mo||Y.light.dot(Me)<.99997)Y.interior=ne,Y===l&&d.set(0,1.165,-3.48).applyQuaternion(Ct).add(Z),Y.draw(T,D,Y===l?d:Z,Me),Y.offset??=new N,Y.offset.copy(Y.matrix).multiply(new N().makeTranslation(Z.x,Z.y,Z.z)),Dt.copy(Ct),Y.light=Me.clone();else{Y.matrix.copy(Y.offset);const vt=Y.matrix.elements;for(let Qe=0;Qe<3;Qe++)vt[12+Qe]-=vt[Qe]*Z.x+vt[Qe+4]*Z.y+vt[Qe+8]*Z.z}};Le(h,Ue,x,.0014),ne&&Le(l,Ue,m,85e-5),c.value=ne?l.map:h.map,f.value=ne?l.matrix:h.matrix,u.subVectors(p,Z).sub(z.origin.value),u.lengthSq()<126e4&&Le(v,u.normalize(),g,.0031)};for(const T of[r,i])T.wrapS=T.wrapT=xo,T.anisotropy=4;const w=V0(),S={value:null},k={value:y()},M={value:y()},L={value:$t.clone()},R={value:1},V=k0(a),z={...V.uniforms,flashLight:{value:new Bo(0,0,0,0)},ionLight:{value:new Bo(0,0,0,0)},occlusion:{value:1},origin:{value:y()},solarTint:{value:y(1,1,1)},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new ji},airborne:{value:0},patina:{value:r},alloy:{value:i},workbench:{value:s.map},benchProj:{value:s.matrix},platform:{value:n.map},platformProj:{value:n.matrix},passage:M,yardSunlight:R,power:k,probe:S,sun:{value:Ue},planet:L,dockLamp:{value:p},lampMap:{value:v.map},lampProj:{value:v.matrix},noise:{value:t},plate:{value:w},distant:{value:o.map},yardProj:{value:o.matrix},localMap:{value:h.map},heroProj:{value:h.matrix}};function A(T,D,ne,Z=!1,Le=null){const Y={};Z&&(Y.HERO=1),Le&&(Y.EMBLEM=1);const Me=new Xt({uniforms:{...z,visibility:{value:1},rough:{value:T},metal:{value:D},pattern:{value:ne},insignia:{value:Le}},vertexShader:R0,fragmentShader:E0,vertexColors:!0,defines:Y,polygonOffset:!!Le,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return Me.defaultAttributeValues.aperture=[.5,1,.5,.37],Me.defaultAttributeValues.cover=[0],Me.defaultAttributeValues.coating=[0],Me.defaultAttributeValues.electric=[0,0,0],Me.defaultAttributeValues.seams=[0,0,0,0],Me}const E=A(.234,.56,.118),j=A(.372,.343,.177);E.defines.CELLS=j.defines.FOIL=1;const q=A(.241,.932,0);q.defines.SHIELDS=1,q.uniforms.pressed={value:A0()},q.uniforms.labEnvironment={value:null},q.uniforms.reflected={value:0};const J=A(.51,.45,.11,!0),C=A(.68,.16,.07,!0),I=A(.792,.015,0,!0);I.defines.FABRIC=1;function Q(T){return T.defines.CABIN=1,T.uniforms.localMap=c,T.uniforms.heroProj=f,T}for(const T of[I,J,C])Q(T);const U=Q(A(.44,.1,0,!0));U.defines.HELMET=1;const K=Q(A(.49,.21,0,!0));K.defines.SWITCHGEAR=1;function je(T,D){const Z=new Go(2688,896,Yo);Z.compareFunction=a?Xo:Zo,Z.minFilter=Z.magFilter=Et;const Le=new bo(896*3,896,{depthTexture:Z,format:Jo}),Y=[y(-.744,1.371,-3.711),y(.458,1.17,-3.382),y(.668,1.007,-2.881)],Me=[y(-.67,.905,-3.32),y(.664,.905,-3.323),y(.67,.905,-3.029)],Dt=new co({colorWrite:!1,side:At}),Mo=new gt(D.geometry,Dt),Ct=T.getRenderTarget(),vt=T.autoClear;T.autoClear=!1,T.setRenderTarget(Le),T.clear();const Qe=Y.map((n0,So)=>{const Ze=new Fi([73,91,106][So],1,.046,.98);return Ze.position.copy(n0),Ze.up.set(0,0,-1),Ze.lookAt(Me[So]),Ze.updateMatrixWorld(),Le.viewport.set(896*So,0,896,896),T.setRenderTarget(Le),T.render(Mo,Ze),new N().multiplyMatrices(Ze.projectionMatrix,Ze.matrixWorldInverse)});Dt.dispose(),T.autoClear=vt,T.setRenderTarget(Ct),Object.assign(K.uniforms,{rackDepth:{value:Z},emitters:{value:Y},shade:{value:Qe}})}const we=A(.126,0,0,!0);we.uniforms.pitting={value:null},we.defines.ACRYLIC=1,we.transparent=!0,we.depthWrite=!1,we.premultipliedAlpha=!0;const F=A(.16,.45,0,!0);F.uniforms.cabinFrame={value:new N},F.uniforms.surround={value:null},F.uniforms.scuffs={value:null},F.defines.VISOR=1;const P=A(.344,.694,.61,!0);P.defines.BELL=1;const ue=new co({vertexColors:!0,side:At});return ue.userData.unlit=!0,{setMeter(T){z.skyBeam.value=T},setAir(T){const D=T.battle?1-G.smoothstep(Ue.dot(T.up),.23,.618):0;z.solarTint.value.set(1+.18*D,1-.165*D,1-.46*D),z.airborne.value=1-G.smoothstep(T.altitude,17400,24500),T.range>=26e3?z.origin.value.copy(T.position):z.origin.value.setScalar(0),L.value.copy(T.up).negate(),R.value=G.smoothstep(_o-Ue.dot($t),-.006,.006);const ne=Ue.dot(T.up)+Math.sqrt(1-1/(1+T.altitude/500658)**2);M.value.set(T.range>=26e3?1:0,G.smoothstep(ne,-.023,.009),T.heat)},setProbe:(T,D)=>{z.skyDiffuse.value=D,S.value=T},yard:o,lab:n,bench:s,probe:S,noise:z.noise,shared:z,project:b,cells:E,shields:q,foil:j,deck:C,inserts:K,railLight:je,reading:V,trim:J,helmet:U,suit:I,bell:P,power:k,arc:L0(t,k),lights:ue,hull:A(.46,.42,1),rail:A(.43,.58,.64),enamel:A(.4,.32,1,!0),iron:A(.36,.68,.76,!0),rubber:A(.62,.18,.29,!0),glass:we,visor:F,label:(T,D)=>A(.56,.2,0,D,T)}}function Ya(t,e,a){const r=document.createElement("canvas");r.width=t,r.height=e;const i=r.getContext("2d");a(i,t,e);const n=new h0(r);return n.anisotropy=4,n.colorSpace=f0,n}function Xa(t,e,a,r,i,n,s,o=!1){const h=new yo,l=y(...a),c=y(...r).multiplyScalar(.5),f=y(...i).multiplyScalar(.5),d=(m,v)=>l.clone().addScaledVector(c,m).addScaledVector(f,v);h.face([d(-1,-1),d(1,-1),d(1,1),d(-1,1)],s,[[0,0],[1,0],[1,1],[0,1]]),h.mesh(t,e.label(n,o),!1)}const fo=98304,_e=fo*16/Math.PI,D0=_e*(1/Math.sqrt(1-_o*_o)-1),Ot=$t.clone().multiplyScalar(_e+D0),Lt=$t.clone().negate(),po=Ue.clone().projectOnPlane(Lt).normalize().applyAxisAngle(Lt,.117),Wi=y().crossVectors(po,Lt),Ce=4096,Gt=3072,ze={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},bt={west:-45800,north:471500,step:10,blend:320},{clamp:C0}=G,qe=(t,e,a)=>G.smoothstep(a,t,e),Be=Math.sin,ut=Math.cos,ri=Math.PI/fo;function Za(t){const e=new Int16Array(t),a=Ce*Gt,r=ze.width*ze.height;if(e.length!==a+2*r)throw Error("Incomplete planet relief");for(let i=a;i<e.length;i+=r)for(let n=i+Ce;n<i+r;n++)e[n]+=e[n-Ce];for(let i=0;i<Gt+2*ze.height;i++){let n=0;for(let s=i*Ce;s<(i+1)*Ce;s++)e[s]=n+=e[s]}return e}function ti(){return{up:y(),right:y(),ahead:y(),x:0,y:0,height:0}}function oi(t,e){const{up:a,right:r,ahead:i}=e;a.subVectors(t,Ot);const n=a.length();e.height=n-_e,a.multiplyScalar(1/n);const s=Math.atan2(a.dot(po),a.dot(Lt));return e.x=_e*Math.asin(C0(a.dot(Wi),-1,1)),e.y=_e*s,i.copy(po).multiplyScalar(ut(s)).addScaledVector(Lt,-Be(s)),r.crossVectors(i,a),e}function Ni(t,e,a,r=y()){const i=t/_e,n=e/_e;return r.copy(Lt).multiplyScalar(ut(n)*ut(i)).addScaledVector(po,Be(n)*ut(i)).addScaledVector(Wi,Be(i)).multiplyScalar(a+_e).add(Ot)}const P0=-2e3,F0=2e4,I0=0,j0=0,li=-.0275,q0=.387;function ci(t){return 1-Math.abs(t-2*Math.floor(t*.5)-1)}function no(t,e,a){const r=Math.min(Ce-2,Math.floor(e)),i=Math.floor(a),n=e-r,s=a-i,o=r+i*Ce,h=t[o]+(t[o+1]-t[o])*n,l=t[o+Ce]+(t[o+Ce+1]-t[o+Ce])*n;return h+(l-h)*s}function hi(t,e,a){const r=(e-ze.origin[0])*ze.scale[0],i=(a-ze.origin[1])*ze.scale[1],n=Math.min(r,i,ze.width-1-r,ze.height-1-i);if(n<=0)return no(t,e,a);const s=no(t,r,i+Gt);return n>=116?s:G.lerp(no(t,e,a),s,qe(0,116,n))}const lt=684e3;function _i(t,e,a){const r=(e-bt.west)/bt.step,i=(bt.north-a)/bt.step,n=Math.min(r,i,ze.width-1-r,ze.height-1-i),s=n>0?no(t,r,i+Gt+ze.height):0;if(n>=bt.blend)return s;const o=1-qe(16200,21100,Math.hypot(e,a-lt));let h=o>0?hi(t,970.3+e/22.02,2213-(a-lt)/30.86)-7:0;if(o>0){const w=Math.hypot(e,a-lt),S=-.642*e+.767*(a-lt),k=.767*e+.642*(a-lt),M=.54-.019*S+.123*Be(k*.394)+.079*ut(k*.81),L=G.lerp(M,-7,qe(15,53,S));h=G.lerp(L,h,qe(32,128,w)*Math.max(qe(-160,20,-S),qe(210,490,w)))}e+=P0,a+=F0;const l=e*ri,c=a*ri,f=li+(l-li)*q0,d=ci(.5+e/fo+I0+.153*Be(.8125*c+1.68*f)+.113*Be(f*1.32-c*.5)),m=ci(.5+a/fo+j0+.148*Be(.25*c-.89*f)-.053*Be(1.75*c+2.28*f)),v=d*(Ce-1),p=m*(Gt-1),u=.58*Be(l*.82+c*.6875)+.36*ut(l*1.12-c*.3125)+.24*ut(2.19*l+.5*c),g=110+3180*(1-qe(94e3,184e3,Math.hypot(e,a)))+Math.max(0,u)*1270+qe(625e3,742e3,Math.abs(e))*3500,b=(hi(t,v,p)-g)*1.28*(1-o)+h*o;return n>0?G.lerp(b,s,qe(0,bt.blend,n)):b}const Ja={cargo:rt.s36,inlet:rt.e01,dawn:rt.s01,lab:rt.s20,summit:rt.e04,clouds:rt.e17},es=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],ts=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],os=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],is=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],as=Object.values(rt);function H0(t,e){const[a,r,i,n,s,o,h,l=0,c,f,d=1,m=1,v=0,p=0]=e;t.reset(),Ni(a,r,i,t.position);const{up:u,right:x,ahead:g}=oi(t.position,ti());c!=null&&(t.light=y().copy(g).multiplyScalar(Math.cos(c)*Math.cos(f)).addScaledVector(x,Math.sin(c)*Math.cos(f)).addScaledVector(u,Math.sin(f))),t.climate=[d,m,v,p];const b=g.multiplyScalar(Math.cos(n)).addScaledVector(x,Math.sin(n)),w=b.clone().cross(u).normalize();b.applyAxisAngle(w,s),u.applyAxisAngle(b,-o),t.orientation.setFromRotationMatrix(new N().lookAt(y(),b,u)),t.departed=!0,t.world.survey(t),t.minClearance=1,t.lens=h,t.ev=l}const O0=`
vec3 acrossBay(vec3 radiance, vec3 point, vec3 view, float rangeM, vec3 beam){
  float eyeHeight=max(0.,altitude+dot(cameraPosition,planetUp));
  float height=max(0.,altitude+dot(point,planetUp)+dot(point,point)*.00000099);
  float low=min(eyeHeight,height);
  vec2 inverseH=vec2(.000208,.000676);
  vec2 path=max(vec2(.0005),abs(eyeHeight-height)*inverseH);
  float sag=min(55.,rangeM*rangeM*.000000166);
  vec2 column=rangeM*exp((sag-low)*inverseH)*(1.-exp(-path))/path;
  vec3 depth=column.x*vec3(.0000072,.0000147,.0000264)+column.y*.000021;
  vec3 through=exp(-depth);
  float alignment=max(0.,dot(-view,beam));
  float aureole=pow(alignment,9.);
  vec3 veil=mix(vec3(.172,.285,.46),vec3(.284,.374,.507),alignment*alignment);
  veil+=vec3(.277,.18,.081)*aureole;
  veil=mix(veil,vec3(.297,.404,.546),smoothstep(6000.,12800.,rangeM)*.65);
  veil=mix(veil,vec3(.177,.268,.366),smoothstep(2600.,12200.,eyeHeight)*.83);
  return mix(veil,radiance,through);
}
`,U0=`
uniform vec3 planetUp;
uniform float altitude;
${O0}
`,B0=6,pe={metal:1/6,foil:2/6,ceramic:3/6,cells:4/6,satin:5/6};function W0(){const a=new Float32Array(262144),r=be(7414);for(let s=0;s<4600;s++){const o=r(0,512),h=r(0,512),l=r(0,ge),c=Math.cos(l),f=Math.sin(l),d=s<65?r(48,124):s<560?r(13,52):r(3,18),m=d*r(.078,.32)+.63,v=r(-.85,.85),p=r(.24,.87)*(r()<.46?-1:1)*m,u=Math.ceil(Math.abs(c)*d+Math.abs(f)*m*1.6),x=Math.ceil(Math.abs(f)*d+Math.abs(c)*m*1.6);for(let g=Math.floor(h)-x;g<=h+x;g++)for(let b=Math.floor(o)-u;b<=o+u;b++){const w=((b-o)*c+(g-h)*f)/d;if(Math.abs(w)>1)continue;const S=Math.abs(((g-h)*c-(b-o)*f)/m+w*w*v);if(S>1)continue;const k=1-w*w;a[(g&511)*512+(b&511)]+=p*k*k*(1-S)*(1-S)}}const i=new Uint8ClampedArray(4*262144);for(let s=0;s<262144;s++){const o=f=>a[(s+f+262144)%262144],h=.5*(o(1)-o(-1)),l=.5*(o(512)-o(-512)),c=1/Math.sqrt(1+h*h+l*l);i[4*s]=128-h*127*c,i[4*s+1]=128-l*127*c,i[4*s+2]=255*c,i[4*s+3]=218+28*(a[s]-.25*(o(2)+o(-2)+o(512*2)+o(-512*2)))}const n=new ei(new Uint8Array(i.buffer),512,512);return n.wrapS=n.wrapT=xo,n.generateMipmaps=!0,n.magFilter=Et,n.minFilter=Ii,n.anisotropy=4,n.needsUpdate=!0,n}const N0=`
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
  #ifdef CRUISER
    // Offset the panel repair pattern per vessel, stable in both levels of detail.
    tex+=fract(vec2(13.81,6.82)*length(modelMatrix[0].xyz));
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  #include <logdepthbuf_vertex>
}`,_0=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 wp,N,paint;
varying vec2 tex;
varying float finishId,openness;
uniform vec3 sun,planet;
#ifdef CRUISER
  varying vec3 deck;
  uniform sampler2D skyDiffuse;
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
#ifdef FORMATION
  uniform highp sampler2DShadow formationDepth;
  uniform mat4 formationLight;
  uniform float formationPitch;
#endif
#ifdef LOCAL_SHADOW
  uniform highp sampler2DShadow localDepth;
  uniform float localPitch;
  varying vec4 localProjection;
#endif
uniform mat4 fleetLight;
uniform vec4 bursts[6];
uniform float pitch,shadowPixel;
${Bi}
#ifdef BAY
${U0}
#endif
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
      // The patchwork has three major surfaces. Oxidised hull, clean
      // coated panels and exposed alloy on unpainted replacement plates.
      float bare=smoothstep(.72,.85,panels.b)*smoothstep(.18,.35,paint.g);
      float clear=smoothstep(.24,.46,plates)*channel;
      metal=mix(metal,.94,bare);
      spec=mix(vec3(.042),color,metal);
      r=mix(r,.33,.41*clear+.55*bare);
      // Narrow slopes and recesses must survive a long, oblique lens.
      color*=mix(.64,1.12,smoothstep(.61,.844,panels.b));
      n=perturbed(n,.056*(panels.bg-vec2(.78,.50)),tex);
    #endif
  #endif
  #ifdef CARRIER_BAY
    // Hard enamel is distinct from the ablator. Keep the broad paint
    // scheme visible past the point at which the repairs merge together.
    float identity=smoothstep(.065,.26,max(paint.r,paint.b)-min(paint.g,paint.b));
    float stripe=smoothstep(.55,.81,min(paint.r,min(paint.g,paint.b)));
    float enamelMask=max(identity,stripe*.74);
    color=mix(color,paint*(.465+.49*detail.z)*(.76+.31*grime.r),enamelMask*.81);
    metal=mix(metal,.16,enamelMask);
    spec=mix(vec3(.041),color,metal);
    r=mix(r,.395,enamelMask);
  #endif
  float kind=floor(${B0.toFixed(1)}*finishId+.5);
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
  slope+=foil*(.21*folds+.16*(crease.zw-.5)+.51*dents);
  vec4 sheet=texture2D(blanket,tex*vec2(1.03,1.38));
  vec3 folded=vec3((sheet.rg-.502)*2.,sheet.b);
  float variance=max(0.,1.-dot(folded,folded));
  slope+=(foil*.75+satin*.016+.07)*folded.xy+.022*folds;
  slope+=satin*.044*folds;
  vec3 formed=bumped(plane,slope);
  if (silver>.5){
    n=formed;
    color=paint*((.768+.164*oxide.z+.208*grime)*(.32+.76*sheet.w+.69*(crease.a-.5)))*(.902+.158*crease.w);
    metal=.998-.044*satin-.009*foil;
    spec=color*metal;
    r=max(.059,dot(layer,vec3(0.088,0.173,0.286))+.084*(oxide.g-.5)+.024*(grime.g-.5));
    r+=foil*min(.18,variance*.47);
  }else if(kind==3.||kind==6.){
    n=plane;
    // The front coating backscatters at low phase angles. The exposed
    // underside also receives the full irradiance of the planet.
    float litFace=smoothstep(.34,.86,max(dot(sun,V),dot(planet,n)));
    color=paint*(.034+.063*grime.r+.574*(kind==3.?1.:litFace));
    metal=.006;
    r=.654;
    spec=vec3(.03);
  }else if(kind==4.){
    n=plane;
    // A coated wafer is nearly black off specular. Filter the two
    // conductor directions separately as a panel turns edge-on.
    vec2 cell=abs(fract(5.*panel)-.5);
    vec2 width=max(vec2(.012),5.*clipWidth);
    vec2 join=clamp((.017-cell)/width+.5,0.,1.)*min(vec2(1.),.034/width);
    join=mix(join,vec2(.034),smoothstep(.28,.87,width));
    float wires=max(join.x,join.y);
    float contact=1.-smoothstep(.042,.124,length(cell));
    contact*=1.-smoothstep(.04,.29,max(width.x,width.y));
    vec3 copper=vec3(.82,.398,.084);
    color=paint*(.21+.31*oxide.b)+vec3(.0014,.0013,.0022)+copper*(.19*wires+.68*contact);
    metal=.44+.43*wires;
    spec=vec3(.009,.009,.013)+copper*(.23*wires+.34*contact);
    r=.142+.047*oxide.g+.16*wires;
  }
  vec3 base=color*(1.-metal);
  vec4 projected=fleetLight*vec4(wp+normalize(N)*shadowPixel,1.);
  float shadow=pcf(silhouette,projected,pitch,.000058);
  #ifdef FORMATION
    // The static ship-local depth resolves the small parts. The fleet
    // projection sees other hulls crossing the light. Skip the first
    // few coarse texels to avoid picking up the moving ship itself.
    vec4 worldClip=formationLight*vec4(wp+plane*(3270.*formationPitch*3.),1.);
    float limit=max(abs(worldClip.x),abs(worldClip.y));
    if(limit<1. && shadow>.0){
      float cover=pcf(formationDepth,worldClip,formationPitch,.00172);
      shadow=min(shadow,mix(cover,1.,smoothstep(.84,.995,limit)));
    }
  #endif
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
    #ifdef CRUISER
      // A diffuse lobe subtends a hemisphere. Reuse the player hull's
      // cosine integral so a carrier catches the same light off the limb.
      vec2 oct=n.xy/max(.001,dot(abs(n),vec3(1.)));
      if(n.z<0.)oct=(1.-abs(oct.yx))*(step(vec2(0.),oct)*2.-1.);
      vec3 indirect=texture2D(skyDiffuse,oct*(8./18.)+.5).rgb;
    #else
      vec3 indirect=min(vec3(.84),textureLod(probe,n,6.73).rgb);
    #endif
    sky=mix(sky,localSky,0.806*proximity);
    // Exposed metal has its own broad return from the probe. Keep
    // the primer's near-constant lift off the polished surfaces.
    float diffuseReturn=1.-silver;
    sky+=diffuseReturn*(vec3(.009,.013,.018)+.31*indirect);
    sky+=indirect*dot(layer,vec3(0.5,0.593,0.33));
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
    light=mix(light,scuff*shadow,dot(layer,vec3(0.05,0.117,0.071)));
    // The oxidised outer skin retains a broad off-specular response
    // on the sunward face without bleaching the unlit half of a barrel.
    float incidence=max(0.,dot(n,sun));
    float scatter=mix(incidence*incidence*incidence,incidence,.63*foil+.84*satin);
    light+=color*vec3(.8,.96,1.21)*dot(layer,vec3(0.193,0.283,0.048))*scatter*shadow*sunColor/13.;
    // Reflected light across the grazing edge of rolled aluminum.
    float grazing=1.-clamp(dot(plane,V),0.,1.);
    light+=layer.x*vec3(.145,.165,.196)*spec*grazing*grazing*openness;
    light+=spec*openness*(vec3(0.022,0.032,0.045)+.041*satin);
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
    light+=(base+.34*spec)*deck*2.08;
    #ifdef FLEET
    // Grazing highlights follow the narrow atmospheric rim at the fleet
    // altitude even when the adjacent ship blocks the direct beam.
    float edge=1.-clamp(dot(V,n),0.,1.);
    float limb=exp(-abs(dot(R,planet)-.467)/(.051+.42*r*r));
    light+=(vec3(.039,.088,.178)*limb+.73*indirect)*ao*
            (spec+.75*edge*edge)*(.29+.43*metal);
    #endif
  #endif
  #ifdef CARRIER_BAY
    if(hullPoint.z< -1450. && hullPoint.z> -2405. && abs(hullPoint.x)<177. && hullPoint.y<72. && hullPoint.y> -15.){
      vec3 bay=vec3(abs(hullPoint.x),hullPoint.y,hullPoint.z);
      float dz=abs(mod(bay.z+2390.,76.)-38.);
      float pool=exp(-dz*dz*.0037);
      float rim=exp(-abs(bay.z+2390.)*.025);
      float spill=exp(-abs(bay.x-102.)*.051);
      float red=exp(-abs(bay.x-141.)*.116)*exp(-abs(dz-23.)*.13);
      float floorPlane=1.-smoothstep(-13.1,-12.25,bay.y);
      vec3 task=vec3(.58,.79,1.2)*(.22+1.8*spill+pool*.5);
      vec3 safety=vec3(2.5,.61,.089)*(red*2.8+exp(-abs(bay.x-70.)*.34)*floorPlane);
      vec3 ambient=task*(.53+.59*pool)+safety+vec3(1.,1.16,1.51)*rim;
      // Metal picks up the strips head on, with much longer reflections along the deck.
      float shine=pow(max(0.,1.-abs(dot(V,n))),3.);
      vec2 seams=abs(fract(bay.xz*vec2(.25,.15789))-.5)*vec2(4.,6.33);
      float joint=1.-smoothstep(.009,.058,min(seams.x,seams.y));
      float seamFade=1.-smoothstep(35.,155.,dist);
      float glow=exp(-.038*abs(bay.x-33.))*pool;
      light*=1.-.62*floorPlane*joint*seamFade;
      light+=(base+.24*spec)*(.11+.89*openness)*ambient;
      light+=shine*(.09+.38*grime.r)*floorPlane*(vec3(.24,.41,.58)*glow+ambient*.12);
    }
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
  vec3 result=mix(light,vec3(.044,.042,.074),haze);
  #ifdef BAY
    if(altitude<18500.)result=mix(acrossBay(light,wp,V,dist,sun),result,smoothstep(6800.,18500.,altitude));
  #endif
  gl_FragColor=vec4(result,1.);
}`;function zo(t,e=!1,a=!1){t.blanket??={value:W0()};const r=e?{CRUISER:1}:a?{LOCAL_SHADOW:1}:{};t.probe&&(r.FLEET=1),t.planetUp&&t.altitude&&(r.BAY=1);const i=new Xt({vertexShader:N0,fragmentShader:_0,vertexColors:!0,defines:r,uniforms:t});return i.defaultAttributeValues.coating=[0],i.defaultAttributeValues.access=[1],i}function Q0(t,e,a,r,i){const l=Ye(1152,66,36,e),c=new _t,f=[],d=y(0,0,1),m=y(),v=new _().setFromUnitVectors(r,d),p=new N().makeRotationFromQuaternion(v),u=new N,x=new _,g=y(),b=y(1,1,1),w=new N;Object.assign(i,{localDepth:{value:l.map},localView:{value:l.matrix},lightAxes:{value:new ji},localPitch:{value:1/1152}});function S(V){const z=new Wo(V.geometry,V.material,36);z.count=0,z.castShadow=!0,z.frustumCulled=!1,z.instanceMatrix.setUsage(Qt);const A=new Hi(new Float32Array(V.instanceMatrix.count*2),2);A.setUsage(Qt),V.geometry.setAttribute("slot",A),c.add(z),f.push({mesh:z,slot:A,source:V})}let k=0;function M(){k=0;for(const{mesh:V}of f)V.count=0}function L(V,z,A=V.side){const{mesh:E,slot:j}=f[A];if(k>=36){j.setXY(z,1e4,1e4);return}const q=(k%6+.5-6/2)*22,J=(Math.floor(k/6)+.5-6/2)*22;k++,j.setXY(z,q,J),E.setMatrixAt(E.count++,w.compose(g.set(q,J,0),x.multiplyQuaternions(v,V.q),b))}function R(){if(k){for(const{mesh:V,slot:z,source:A}of f)V.instanceMatrix.needsUpdate=!0,A.count&&(z.clearUpdateRanges(),z.addUpdateRange(0,A.count*2),z.needsUpdate=!0);u.extractRotation(a.matrixWorld).transpose().premultiply(p),i.lightAxes.value.setFromMatrix4(u),l.draw(t,c,m,d)}}return{add:S,begin:M,assign:L,draw:R}}function Qi(t){const e=[],a=new ho;function r(d,m){d.updateMatrixWorld(!0),d.traverse(v=>{if(!v.isMesh||!v.castShadow)return;const p=v.geometry,u=p.boundsTree??=new x0(p,{indirect:!0,maxLeafSize:12}),x=v.matrixWorld.clone();m&&x.premultiply(m);const g=p.boundingSphere.clone().applyMatrix4(x);a.union(g),e.push({bvh:u,matrix:x,inv:x.clone().invert(),scale:x.getMaxScaleOnAxis(),bounds:g})})}r(t);const i=y(),n=y(),s=new Kt,o=new Kt,h=new ho,l=d=>{const{position:m,velocity:v}=d;for(const p of e){if(p.bounds.distanceToPoint(m)>10.42)continue;const x=h.center.copy(m).applyMatrix4(p.inv);h.radius=10.42/p.scale,p.bvh.intersectsSphere(h)&&(p.bvh.shapecast({intersectsBounds:g=>h.intersectsBox(g),intersectsTriangle:g=>{g.closestPointToPoint(x,i),n.subVectors(x,i);const b=n.length();if(b>=h.radius||b<1e-7)return!1;n.divideScalar(b),x.addScaledVector(n,h.radius-b),n.transformDirection(p.matrix);const w=v.dot(n);return w<0&&(d.jolt=Math.min(1,d.jolt-w/90),v.addScaledVector(n,-1.045*w)),!1}}),m.copy(x).applyMatrix4(p.matrix))}};function c(d,m,v,p=0){if(s.origin.copy(d),a.distanceToPoint(d)>v)return v;s.direction.copy(m);for(const u of e){if(u.bounds.distanceToPoint(d)>v)continue;o.copy(s).applyMatrix4(u.inv);const x=u.bvh.raycastFirst(o,At,p/u.scale,v/u.scale);x&&(v=x.distance*u.scale)}return v}function f(d,m){s.direction.subVectors(m,d);const v=s.direction.length();if(v<.001)return;const p=c(d,s.direction.divideScalar(v),v);s.at(p<v?Math.max(7,p-1.6):v,m)}return{add:r,bounds:a,contact:l,clip:f,obstruction:c}}const se=12172731,W=5331045,oe=8947581,O=2632750,ae=12945478,Ki=14210244,ye=[-1,1],Te=(t,e)=>t.coat(e,pe.metal),xe=(t,e)=>t.coat(e,pe.satin),Vt=(t,e)=>t.coat(e,pe.foil);function K0(t,e,a,r,i,n,s){const o=s?24:8,h=(c,f,d,m,v)=>t.barrel(e,a,[[r+i*c,d*i],[r+i*f,m*i]],v,o);if(Te(t,()=>h(-1.81,-1.51,1.285,1.243,n?ae:se)),!s)return;Vt(t,()=>h(-1.494,-1.028,1.238,1.234,n?13015385:9672344)),xe(t,()=>{h(-1.04,-.85,1.244,1.208,O),h(-.846,-.42,1.187,1.159,(c,f)=>f%4===1?W:oe),h(-.4,-.263,1.181,1.156,O)});const l=i>10;Te(t,()=>{for(let c=0;c<(l?24:12);c++){let f=ge*c/(l?24:12),d=c%3===0?ae:se;t.at(e,a,r,[0,0,f],()=>{t.box(0,1.235*i,-1.36*i,.084*i,.088*i,.86*i,d,[.056,0,0]),c%3===0&&t.box(0,1.211*i,-.688*i,.154*i,.11*i,.32*i,O),l&&t.beam([0,1.23*i,-.92*i],[0,1.1*i,-.22*i],1.34,c%2?O:W)})}})}function Oe(t,e,a,r,i,n,s,o){t.at(e,a,r,s,()=>{t.barrel(0,0,[[-.5*n,.67*i],[-.455*n,.91*i],[-.405*n,i],[.401*n,i],[.46*n,.91*i],[.5*n,.66*i]],W,14,!0),Te(t,()=>t.barrel(0,0,[[-.41*n,1.01*i],[-.38*n,1.04*i],[.121*n,1.04*i],[.146*n,i]],o?12095602:se,16)),Vt(t,()=>t.barrel(0,0,[[.153*n,1.021*i],[.392*n,1.028*i]],o?ae:se,14));for(let h=-2;h<=2;h++)t.tube(0,0,h*.196*n,i*1.082,n*.022,h%2?O:oe,12);for(const h of ye)t.tube(h*.72*i,.79*i,0,.084*i,n*1.12,h>0?ae:W,6),t.box(h*i,0,0,i*.212,.7*i,n*.97,O);t.tube(0,0,.506*n,.438*i,.058*n,O,12)})}function $0(t,e,a){const r=be(2009+e);for(let i of ye)if(e){for(let n=0;n<8;n++){let s=-1.03+n*.276;const o=i*(101+Math.cos(s)*200),h=-118+Math.sin(s)*271,l=69-37*s*s;t.at(o,l,h,[.28*s,-i*s*.769,-.59*i],()=>{if(t.box(0,-5,0,24,15,66,W),xe(t,()=>t.box(0,3,0,22,3,62,n%4===2?ae:oe)),!!a){if(n%3===0)Oe(t,0,5,0,7.72,51,[0,0,0],!0);else for(let c=0;c<6;c++){const f=c*9-22,d=r(2.7,7.23);t.box(0,4,f,17,d,6,O),Te(t,()=>t.box(0,4+.5*d,f,16,1.34,3.12,n%2===0?ae:oe))}for(let c of ye)t.tube(c*9,6,0,1.01,65,O,8)}})}if(!a)continue;for(let n=0;n<4;n++)Oe(t,i*(32+n*13),74-n*4,217,6.32,72,[.17,-i*.174,0],!0);Oe(t,i*122,11,284,21,81,[0,.07*i,0],!0)}else{for(let n=0;n<6;n++){const s=-509+n*96,o=40.7+n*4.6,h=i*(42.4+5.93*n);t.at(h,o,s,[-.047,i*.062,0],()=>{if(t.box(0,0,0,14,4.7,82,n%3?W:3490128),xe(t,()=>t.box(0,2.57,0,12,.86,79,O)),!!a){(n===1||n===4)&&Oe(t,0,3.65,16,4.25,42,[0,0,0],!1);for(let l of ye){Te(t,()=>t.tube(l*6.26,3.67,0,.66,87,l===i?se:ae,6));for(let c=0;c<7;c++)t.box(l*6.11,3.33,c*12-36,2.23,2.74,2.2,W)}for(let l=0;l<5;l++){if(l>=2&&(n===1||n===4))continue;const c=-31+l*15.1,f=r(.89,3.21),d=r()>.68?se:oe;r()>.38?xe(t,()=>t.box(0,2.45+f*.45,c,9.83,f,14,Zt(d,r(.62,1.12)))):Vt(t,()=>t.box(0,3.15,c,8.72,1.12,12.6,se));for(let m=0;m<4;m++)t.box(.74*i,3.17+f,c+m*1.46-2,6.42,.53,.64,O)}}})}if(!a)continue;Oe(t,60*i,27,465,14,103,[.084,0,0],!1),Oe(t,147*i,40,371,10,60,[.127,-i*.13,0],!1);for(let n=0;n<4;n++)Oe(t,i*(29+13*n),-54,212,6.11,143,[0,0,0],!1);for(let n=0;n<7;n++){const s=115+n*38;t.at(165*i,23,s,[0,0,i*-.41],()=>{t.box(0,0,0,20,12,34,O);for(let o=-1;o<=1;o++)xe(t,()=>t.box(o*5.16,6,0,4.5,r(1.6,6),33.2,o===0?W:oe));for(let o=0;o<3;o++)t.box(9*i,4,o*9-8,4.3,2.2,7.4,se)})}}}function G0(t,e){for(const a of ye){const r=(e?4.17:1.86)*a,i=e?1.535:1.18;if(e){const s=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([o,h])=>Array.from({length:19},(l,c)=>{const f=(c/18-.5)*3.3+Math.PI/2,d=r+h*Math.cos(f),m=.228+h*Math.sin(f)*(o>1.1?1.08-.166*(o-1.1):1.066);return y(d,m,o)}));t.surface(s,(o,h)=>h>=7&&h<=10&&o>=3&&o<=5||o===8||o===2&&h>4&&h<13?null:o===3||o===7?10240285:o===4||o===6?h%6===1?W:Ki:h===2||h===15?12163683:o<2?7089953:7550769,!1,!1),Te(t,()=>t.surface(s,(o,h)=>o===8||o===2&&h>4&&h<13?oe:null,!1,!1)),t.at(3.96*a,.75,0,[0,0,a*1.14],()=>{t.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([o,h])=>[o*a,h]),.053,.144,13350289,.03),t.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([o,h])=>[o*a,h]),.136,.157,9578267),t.tube(2.213*a,.136,4.74,.09,1.61,W,9,[0,a*.091,0])}),t.at(4.8*a,.26,0,[0,0,-a*.48],()=>{t.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([o,h])=>[o*a,h]),.052,.139,7746337,.042),t.beam([a*.071,.035,2.87],[a*2.58,.052,-.68],.149,oe,.26)})}else Te(t,()=>t.barrel(r,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],oe,20)),t.barrel(r,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const n of ye)t.hose([[r+.54*n,i-.206,.36],[r+.61*n,i-.238,1.21],[r+.49*n,i-.282,1.86],[r+.48*n,i-(e?.467:.237),e?2.68:3.36]],.056,O,6,7);if(t.at(r,i,e?.18:.49,[.025,0,0],()=>{t.box(0,-.083,0,.79,.212,1.89,O);for(let n=-4;n<=4;n++)t.box(0,.058,n*.194,.72,.069,.112,n%4?W:oe,[.31,0,0]);for(const n of ye)Te(t,()=>t.tube(.382*n,0,0,.035,2.15,e?ae:se,7))}),!e)Oe(t,a*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),t.at(0,.23,0,[0,0,-a*.061],()=>{xe(t,()=>t.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([n,s])=>[a*n,s]),-.141,.071,9013893,.081));for(let n=0;n<2;n++)t.box(a*(3.79+n*1.89),-.02,3.633+n*.18,1.78,.156,.123,O,[0,-a*.126,0]);for(let n=0;n<5;n++)t.box(a*3.83,.116,2.616+.14*n,.61,.056,.093,W,[0,-a*.126,0])});else{Oe(t,a*3.16,.712,.03,.274,3.51,[-.026,a*.028,0],!0);for(let n=0;n<4;n++)xe(t,()=>t.box(a*(1.79+.284*n),.297,.51,.193,.134,2.07,W,[0,-a*.035,0]))}}}function Y0(t,e,a,r){const i=o=>Math.sign(o)*Math.pow(Math.abs(o),.55),n=be(3347+e),s=r?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const o of s){const h=a[o],l=a[o+1],c=(v,p)=>h[v]+p*(l[v]-h[v]),f=l[0]-h[0],d=r?o===2||o===6?2:o===3||o===4||o===7?1:Math.ceil(f/50):1,m=o===3||o===6;for(const v of ye){const p=(x,g,b)=>{const w=v>0?c(3,x)+1:-c(2,x)-14,S=c(1,x),k=c(4,x);return y(e*(k+(S+b)*i(Math.cos(g))),v*(13+w*.5+(w*.5+b)*i(Math.sin(g))),c(0,x))},u=(x,g)=>t.surface(e*v<0?x.map(b=>b.reverse()):x,g,!1,!1);for(let x=0;x<d;x++){const g=(x+(o===6?.179:.034))/d,b=(x+(o===5?.816:.967))/d,w=m?7.12:3.1+1.86*Math.sin(3*o+1.7*x+v),S=o===8?.75:o===3?1.04:o===6?1.43:1.09,k=Zt(o===3||o===7?9517097:x%3?10787458:7699576,n(.73,1.18)),M=r?[[g,-2],[g+.028,w],[b-.036,w],[b,-2]]:[[g,w],[b,w]],L=r?[-.46,-.38,-.069,.11,.42,.7,S,S+.065]:[-.38,.17,S];if(u(M.map(([C,I])=>L.map((Q,U)=>p(C,Q,I-(U===0||U===L.length-1?4.5:0)))),(C,I)=>r?C===0||C===2?W:I===0?O:I===1?ae:I===4?4803919:k:k),!r)continue;if((o===6||o===4||o===2)&&x===0){const I=[g+.064,b-.115];u(I.map(U=>[-.305,.21,.43,.74].map(K=>p(U,K,w+1.9))),O);const Q=o===4?2:5;for(let U=0;U<Q;U++){const K=g+.08+U*(b-g-.2)/Q,je=K+.69*(b-g-.2)/Q,we=w+2.81,F=[K,je].map(P=>[-.22,.12,.368,.7].map(ue=>p(P,ue,we)));o===2?Vt(t,()=>u(F,oe)):xe(t,()=>u(F,U===2?ae:W))}if(o===6&&v>0){const U=p(.036,.13,3.9);t.at(U.x,U.y,U.z,[0,-e*.291,0],()=>{t.box(0,0,0,33,32,21,O);for(let K=-1;K<=1;K++)t.box(11*e,K*11,0,23,8.2,19,K===1?ae:oe),t.box(23*e,K*11,0,1.25,6.72,16,W)})}}const R=m?.56:.16,V=w+.8,z=[g+.059,b-.064];if(v>0||o%2===1){const C=()=>u(z.map(I=>[R,R+.074,R+.173].map(Q=>p(I,Q,V))),x===1?ae:se);m?Vt(t,C):xe(t,C)}const A=(b+1/d+g)*.5,E=[-.298,.06,.35,.741,1.21];if(xe(t,()=>u([A-.014,A+.014].map(C=>E.map(I=>p(C,I,w-.84))),oe)),o<2||o>7||v<0)continue;const j=[g+.064,b-.092];for(const C of j){const I=p(C,-.43,1),Q=p(C,.23,w+2),U=p(C,.83,w+1);t.beam(I.toArray(),Q.toArray(),1.75,W,2.31,4),Te(t,()=>t.beam(Q.toArray(),U.toArray(),.91,se,1.1,4))}const q=p((g+b)*.5,-.11,w+.2),J=l[4]+l[1]-h[4]-h[1];t.at(q.x,q.y,q.z,[0,e*Math.atan2(J,f),0],()=>{const C=Math.hypot(J,f)*(b-g);t.box(0,0,0,5,10,C*.92,O);for(let I=-1;I<=1;I++){const Q=C*(I===1?.098:.236);t.box(e*2.9,0,C*I*.28,1.88,7.8,Q,I===-1&&o===5?ae:W),(I+x+o)%3===0&&t.box(e*4.1,1,C*I*.28,1.01,1.36,Q*.59,new Pe(1.94,1.53,.857))}})}}}}function X0(t,e){for(const a of ye)t.at(51*a,124,-7,[.11,-.09*a,a*.48],()=>{const r=a>0?83:52;t.box(0,-4,0,18,14,r+6,W),t.box(0,6,0,11,9,r,O);for(let i=0;i<3;i++){const n=(i-1)*(r/3);if(t.box(0,18,n,10,26,r*.298,3621448),xe(t,()=>t.box(0,32,n,11,2,r*.311,i===0?ae:oe)),!!e){for(let s=-1;s<=1;s++)t.box(5.29*a,18,n+s*r*.089,1.3,24,.93,se),t.box(5.31*a,18+8*s,n,1.5,1.07,r*.288,W);Vt(t,()=>t.box(0,3,n,19,5,r*.264,se))}}});t.at(-11,161,6,[0,-.27,0],()=>{if(t.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],W),t.box(0,17,4,38,5,56,ae),t.box(0,8,0,46,6,56,O),!!e){for(let a=-3;a<=3;a++)for(let r of ye)t.box(r*23.1,8,a*7.27,1.41,1.3,4.86,a===1?O:new Pe(1.42,1.19,.77));for(let a of ye)t.tube(14*a,26,7,3.1,41,se,8),t.box(14*a,19,5,6,8,48,oe);Te(t,()=>t.tube(-6,48,9,1.72,62,se,8,[Math.PI/2,0,0])),t.beam([-11,18,10],[-6,56,9],1.51,ae)}})}function Z0(t,e){const a=new Pe(1.79,1.21,.61);for(const r of ye){for(const[i,n,s,o,h]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])t.at(r*i,n,s,[-.05,r*.108,-r*.15],()=>{if(t.fair([[-o*.56,h*.34,-10,-1],[-o*.42,h*.85,-14,6],[-o*.25,h,-16,9],[o*.35,h*.96,-16,10],[o*.49,h*.72,-10,6],[o*.54,h*.24,-6,2]],(f,d)=>d===2?O:f===4?W:Ki,.439,e?12:8,1),t.box(0,8,2,h*1.32,4,o*.73,O),!e)return;const l=h===27?7:4,c=o*.71/l;for(let f=0;f<l;f++){let d=2+c*(f-.5*(l-1)),m=7+4*Math.cos(1.48*f+h);t.box(0,9+m*.25,d,h*1.17,m*.69,c*.86,f%3===0?W:O),xe(t,()=>t.box(-r*2,10+m*.57,d,h*.88,1.37,c*.74,f===2?ae:oe,[0,0,r*.174]));for(let v of[-1,0,1])t.box(-r*2,11+m*.57,d+c*.204*v,h*.89,.91,.82,O,[0,0,r*.174]);t.box(h*r*.517,10+m*.28,d,1.41,m*.75,c*.671,f===2?a:se)}for(const f of ye){t.tube(f*h*.73,8,0,1.14,o*.785,W,6),Te(t,()=>t.tube(f*h*.73,9,0,.66,o*.678,se,6));for(let d=-1;d<=1;d++)t.box(f*h*.732,9,d*o*.25,3.24,3.04,2.8,oe)}});e&&t.at(r*124,48,185,[0,.072*r,0],()=>{for(let i=-2;i<=2;i++){const n=25*i;t.box(0,6,n,17,12,20,W),xe(t,()=>t.box(0,12.67,n,15,2,19,i===0?ae:se)),t.box(0,14,n,13,.91,14,O);for(let s=-2;s<=2;s++)t.box(0,15,n+s*2.65,11,1.6,1.28,oe)}Te(t,()=>t.tube(-r*9,12,0,1.19,138,oe,8))})}}const ce=2105638,dt=790548,ie=7173243,He=12894647,me=11251372,Fe=2570056,Qo=13077318,Ut=9976362,kt=new Pe(2.06,3.25,4.12),We=new Pe(4.18,1.87,.51),J0=new Pe(9.8,19.5,31),ea=new Pe(31,10.8,2.3),Ko=[-1,1];function ta(t,e){const a=i=>t.coat(i,pe.satin),r=be(40239);t.at(0,0,0,[0,0,Math.PI],()=>{t.hull([[-132,27,40,56],[-8,58,49,67],[307,62,53,68],[411,33,46,63]],dt);for(const i of Ko){const n=[[-178,15,33,59,.29,28*i],[-80,23,38,73,.3,42*i],[-8,18,44,88,.35,63*i],[48,20,44,90,.26,65*i],[257,23,47,91,.3,68*i],[321,26,34,89,.38,69*i],[387,32,35,76,.3,57*i],[438,18,33,62,.41,59*i]];if(t.hull(n,(s,o)=>o===0&&i<0||o===4&&i>0?ce:s===2?Ut:s===4?Fe:o===2?He:ie),t.box(i*43,69,145,6,9,280,ie),t.box(i*34,68,144,10,2,263,Fe),t.box(i*93,59,196,16,30,225,ce),t.box(i*94,72,193,12,8,195,me),!!e){t.box(i*45,80,146,3,9,285,dt);for(let s=0;s<12;s++){const o=14+s*24;t.box(i*43.4,80,o,1.8,3.45,19,s===0||s>9?We:kt),t.box(i*39.5,86,o,11.1,3.4,23,Fe),t.box(i*38.75,84.18,o,8.2,.41,16.2,s===0||s>9?ea:J0),t.box(i*34.65,85.3,o,1.5,4.5,21.4,He),s%3===1&&t.box(i*34.6,87.8,o,1.45,.95,12.5,s>9?We:kt),t.box(i*42.7,80.7,o+10.3,3.9,18,3.2,ie),t.box(i*39,74,o,4.6,6,13,ce),t.box(i*37.3,75,o,2.9,2.7,7.9,s%4?me:We),t.box(i*21,68.2,o,26,1,21.9,s%3===0?ie:Fe),t.box(i*24,68.74,o,4.24,.47,21.8,s%3===2?ie:me),t.box(i*9.2,68.82,o,2.1,.67,23.75,s===2||s===9?We:ie),(s===4||s===7)&&t.box(i*17,69.8,o,9,2.5,9,He),t.box(i*21,68.65,o-9,25,1,1.27,ie),s%3===1&&t.box(i*30,69,o,1.6,1.35,6,kt)}t.tube(55*i,90.7,163,1.7,241,ce,7),t.tube(78*i,90.7,163,1.9,241,Fe,7);for(let s=0;s<9;s++){const o=62+26*s;if(t.box(i*67,91.35,o,18,3.5,24,Zt(He,r(.52,1.1))),s%3===1){t.box(i*67,93.6,o,14,2.9,16,ce);for(let h=-2;h<=2;h++)t.box(i*67,94.9,o+h*3,13,1.6,1.4,me,[.36,0,0])}}t.at(130*i,47,186,[.034,.015*i,-.29*i],()=>{t.box(0,-6,0,61,13,257,ce);for(let s=0;s<6;s++){const o=s*43-107;t.box(0,1,o,57,5,39,s===1?Ut:ie),t.box(-i*4,5,o,41,6,34,dt);for(let h=-2;h<=2;h++)a(()=>t.box(-i*4,9,o+h*6,38,1.7,5.8,s%3?ie:me,[-.65,0,0]));t.box(21*i,6,o,6,6,31,Fe),t.box(21*i,9,o+8,2.8,1.36,7,s%3?He:We)}})}}if(t.hull([[-74,30,58,73],[8,44,62,84],[38,43,64,79]],Fe),t.hull([[290,43,64,77],[309,46,65,84],[376,32,58,74]],ie),e){for(let i=-4;i<=4;i++)t.box(i*8,80,304,6,9,29,i%3?ie:Fe),t.box(i*8,83,294,6.4,3.7,3.8,i%4?dt:We);for(let i=-1;i<=1;i++)t.box(0,81.5,22+i*6,52,4,3,ce)}t.at(0,45,-344,[-.064,0,0],()=>{t.hull([[-218,18,-19,4],[-168,39,-17,13],[81,58,-21,17],[212,49,-25,10]],ce);for(const[i,n,s,o]of[[-15,-156,181,17.7],[19,-148,152,11.8],[18,24,144,19],[-23,43,102,12.8]])t.at(i,14,n,[0,0,0],()=>{const h=s*.87;if(t.lathe(0,0,[[0,.31*o],[.07*s,.85*o],[.14*s,o],[h,o],[.96*s,.65*o],[s,.31*o]],(l,c)=>l===2?c%9===1?ie:me:Fe,e?12:8),!!e){for(const l of[.155,.49,.837]){const c=l*s;t.tube(0,0,c,o*1.085,6.3,ce,12),a(()=>t.tube(0,0,c,o*1.096,3.3,He,12)),t.box(0,-.74*o,c,2.3*o,1.3*o,6,ie)}t.coat(()=>t.tube(0,0,s*.7,o*1.026,s*.197,o>16?me:Qo,12),pe.foil),t.box(.4*o,.94*o,s*.5,4,3,s*.65,ce),t.box(.4*o,o*1.06,s*.37,3,1.41,7,kt)}});if(e)for(const i of Ko){const n=i*44;t.tube(n,24,27,3.1,244,ie,7),a(()=>t.tube(n-4*i,27,25,1.45,248,me,7));for(let s=0;s<11;s++){const o=-99+s*24;t.beam([n,24,o],[n+5*i,7,o+12],2.4,He),t.beam([n+5*i,7,o+12],[n,24,o+24],2.4,He),s%2&&t.box(n,24,o,11,6,4,ce)}t.box(i*29,9,-178,9,9,65,Fe)}})})}function oa(t,e){const i=s=>t.coat(s,pe.satin),n=new Pe(6.9,2.2,.69);t.at(0,-81,30,[Math.PI/2,0,0],()=>{const s=e?56:16;if(t.barrel(0,0,[[-22,112],[17,119],[32,97],[38,98],[46,91],[50,70],[65,64],[73,64],[75,53],[43,48],[40,35],[41,2]],(o,h)=>o===1||o===6?10519136:o===2||o===5||o===8?h%7<2&&o===8?We:dt:o===7?me:o===4?Ut:3424067,s),!!e){i(()=>t.barrel(0,0,[[50,77],[54,75],[55,69],[52,68]],me,s)),t.tube(0,0,44,33,9,ce,28);for(let o=0;o<28;o++)t.at(0,0,0,[0,0,o*Math.PI/14],()=>{t.box(57,0,75.3,13,11,3.4,o%7===1?Ut:ie),t.box(45,0,50,6.1,8,4,o%7<3?n:Qo),o%2?(t.beam([108,0,17],[70,0,60],10,ce,8),i(()=>t.beam([116,0,21],[74,0,65],4.5,o%3?me:He,6)),t.box(84,0,54,13,12,8,3424067),t.box(89,0,58.5,4.2,8,1.7,o%3?kt:Qo)):t.box(63,0,63,7,8,21,ie)});i(()=>t.tube(0,0,51,15,10,me,20)),t.tube(0,0,57,12.5,5.4,dt,20)}});for(const s of Ko)if(t.beam([58*s,-102,17],[231*s,-64,-98],31,ce,41),!!e){t.beam([78*s,-121,33],[262*s,-79,-94],15,10519136,19);for(const o of[-1,1])i(()=>t.beam([70*s,-121,18+o*23],[243*s,-78,-101+o*23],5.3,me,4.3,6));for(let o=0;o<8;o++){const h=91+o*20;t.at(s*h,-116+4.55*o,7-o*13.9,[0,-s*.974,s*.132],()=>{t.box(0,0,0,54,20,18,o%3?3424067:ie),t.box(4,-11,0,34,3.4,15,o===5?Ut:me),t.box(-19,-11.5,0,6,3,12,o%4===1?We:ce)})}for(let o=0;o<11;o++){const h=(o-5)*.124,l=s*(95+152*Math.cos(h)),c=-115+278*Math.sin(h);t.at(l,-82+67*h*h,c,[0,-s*h*.54,0],()=>{const f=68+16*Math.cos(1.4*o);t.box(0,4,0,f+7,16,22,ce),i(()=>t.box(0,-4,0,f,6,15,o%4?ie:10519136)),t.box(0,-7,3,f*.74,2,4,dt);for(let d=-2;d<=2;d++)(d+o)%4&&t.box(d*f*.135,-8,3,f*.082,1.6,1.64,o%3?We:kt)})}}}const ct=14013381,fi=15855067,re=2635338,ht=11548966,le=9869715,H=5857643,ve=1645342,B=4277321,Yt=12232588,zt=8660770,di=13322542,De=10118709,Bt=14921041,Ie=3623756,Rt=(t,e,a)=>new Pe(t,e,a),Wt=Rt(16,2.31,.74),To=Rt(2.12,9.6,21),mt=Rt(1.58,1.08,.7),wo=Rt(.94,1.52,1.98),Ae=[-1,1];function uo(t,e,a,r,i,n){const s=(o,h,l,c)=>{for(let f=0;f<5;f++){const d=(v,p)=>[o+Math.sin(v)*p,h-Math.cos(v)*p],m=f*ge/5;t.plate([d(m-.628,l*.4),d(m,l),d(m+.628,l*.4),[o,h]],r,r+.006*l,c)}};if(e){s(a,i,n,Bt);for(let o=0;o<4;o++){const h=(o-1.5)*.61;s(a+n*1.48*Math.cos(h),i+n*1.48*Math.sin(h),n*.25,Bt)}}else{t.tube(a,r-.05*n,i,1.16*n,.095*n,re,20,[Math.PI/2,0,0]);for(const o of Ae)t.box(a+o*n*1.45,r-.04*n,i,1.64*n,.064*n,.81*n,fi),t.box(a+o*n*1.6,r-.015*n,i,1.3*n,.029*n,.29*n,ht);s(a,i,n,fi)}}function $i(t,e,a,r,i,n,s){const o=s?24:8;K0(t,e,a,r,i,n,s),t.at(e,a,r,[0,0,0],()=>{const h=(l,c)=>t.lathe(0,0,l.map(([f,d])=>[f*i,d*i]),c,o);if(t.coat(()=>h([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(l,c)=>l===1?Yt:c%3===0?H:B),pe.satin),s){for(let l=0;l<4;l++)t.tube(0,0,(-.95-l*.26)*i,1.21*i,.083*i,l===2?ve:le,20);h([[-.047,1],[.05,.93],[.096,.79]],(l,c)=>c%2?B:H)}if(t.tube(0,0,i*.112,i*.801,i*.061,n?Wt:To,o),s){t.tube(0,0,i*.16,i*.692,i*.02,B,o),t.tube(0,0,i*.184,i*.631,i*.023,n?Wt:To,o);const l=n?Rt(4.81,.533,.182):Rt(.29,2.78,5.96);t.tube(0,0,i*.202,i*.561,i*.015,l,o),t.tube(0,0,i*.216,i*.432,i*.018,n?Wt:To,o);for(let c=0;c<14;c++){const f=c*ge/14;t.box(Math.sin(f)*i*.603,Math.cos(f)*i*.603,i*.211,i*.039,i*.151,i*.04,c%2?l:H,[0,0,-f]),t.box(Math.sin(f)*i*.748,Math.cos(f)*i*.748,i*.174,i*.096,i*.209,i*.069,H,[0,0,-f])}}})}const Gi=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function ia(t,e){const a=new yo(5.4,811+t),r=e?20:8,i=e?2:1,n=t?Ie:ct,s=t?Bt:ht;if(a.fair(t?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(o,h)=>o===0?s:h===2||h===6?t?zt:re:n,.68,r,i),a.coat(()=>a.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(o,h)=>o<3?1319468:n,.95,r,i),pe.metal),e){for(const o of[-2.89,-.54])a.fair([[o,.844,.43,o<-1?1.46:1.563],[o+.128,.85,.44,o<-1?1.48:1.55]],B,.91,r,1);for(let o=0;o<7;o++)a.box(0,1.236-o*.077,1.16+.26*o,.68-.029*o,.076,.17,ve,[-.26,0,0])}for(const o of Ae){const h=(l,c,f,d=.2)=>a.plate(l.map(([m,v])=>[m*o,v]),c-d,c,f,e?.066:0);if(!t)a.at(0,.23,0,[0,0,-o*.061],()=>{h([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,n,.4),h([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,re),h([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,s),h([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,re),e&&(uo(a,!1,o*6.22,.036,2.93,.38),h([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,le),a.tube(7.77*o,0,2.78,.163,3.5,B,9))}),a.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(l=>[...l,0,1.86*o]),(l,c)=>l===2?s:c===2?re:n,.81,r,i),a.at(2.18*o,.41,0,[0,0,o*.96],()=>{h([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,re),h([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,s),e&&h([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,ct)});else if(h([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,zt,.61),a.fair([[-7.35,.065,.07,.22,0,o*5.31],[-4.9,.48,-.4,.66,0,o*4.7],[-1.8,1.14,-.99,1.45,0,o*4.17],[1.21,1.26,-1,1.55,0,o*4.17],[3.19,.99,-.7,1.15,0,o*4.17]],(l,c)=>l===0?Bt:c===0||c===4?Ie:l===3?De:di,.83,r,i),a.at(4.8*o,.26,0,[0,0,-o*.48],()=>{h([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Ie,.34),h([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,di)}),a.at(3.96*o,.75,0,[0,0,o*1.14],()=>{h([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,zt,.28),h([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,Bt)}),e){uo(a,!0,o*2.87,.32,-1,.43);for(let l=0;l<9;l++)a.box(o*4.17,1.566+l*.008,-1.49+l*.26,.86,.04,.157,ve)}if(e){a.tube(o*1.014,-.18,1.62,.22,4.39,B),a.box(o*1.16,.14,4.51,.21,.14,.18,wo);for(let l=0;l<5;l++)a.tube(o*1.09,.063,2+l*.46,.274,.09,Yt)}}e&&G0(a,t);for(const[o,h,l,c]of Gi[t])$i(a,o,h,l,c,t,e);return a}const Yi=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function pt(t,e,a,r,i,n,s,o,h,l){const c=t.rand,f=i>50,d=n/o;for(let m=0;m<o;m++){const v=m/o,p=a+n*v,u=f?1-.266*v-.043*Math.cos(m*4.7):1-.5*v,x=r+s*(f?.138*(v-.31):0),g=e+(f?.046*i*Math.sin(m*2.87):0);if(t.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([b,w,S])=>[x+b*s*u,i*w*u,p+S*d,p+d*(.837-S*.51),.237,g]),(b,w)=>w===0||w===4||w<0?B:h),t.box(g,p+d*.813,x,i*u*.817,d*.47,s*.714*u,ve),l&&f)for(const b of Ae){const w=g+b*i*u*.474;t.at(w,p+.76*d,x,[0,0,-b*.177],()=>{t.coat(()=>t.box(0,0,0,i*.067,d*.122,s*u*.48,le),pe.satin),t.box(-b*.92,-.56,-.078*s*u,i*.081,d*.214,s*u*.175,re);for(let S=-3;S<=3;S++){const k=S*s*u*.069;t.box(.025*b*i,-d*.396,k,1.84,d*.49,s*u*.041,S===2?Yt:B),S%2===0&&t.box(.042*b*i,-d*.312,k,1.46,.74,s*u*.032,S===-2?mt:H)}})}if(l||m===o-1)for(const b of Ae)for(let w=-5;w<=5;w++)c()<.8&&t.box(g+b*i*u*(.491-.0022*Math.abs(w)),p+d*.5,x+s*u*w*.058,.96,1.21,s*u*.031,c()>.62?wo:mt)}t.box(e,a+n,r,i*.53,3,s*.48,h),f&&t.at(e,a+n,r,[0,0,0],()=>{const m=s*.067;if(t.fair([[-s*.409,i*.106,-5,.9],[-s*.286,i*.214,-6,m*.72],[-s*.115,i*.341,-4,m],[s*.159,i*.283,-3,m*.674],[s*.34,i*.246,-5,2.7]],(v,p)=>p===2?le:p===6?re:H,.451,l?12:8,1),!!l){for(const v of Ae){const p=s*.083;t.at(v*i*.308,0,.163*s,[.061,-v*.091,-v*.13],()=>{t.box(0,0,0,.11*i,7,s*.47,re),t.coat(()=>t.barrel(0,1,[[-s*.285,.971],[-s*.204,i*.066],[s*.182,i*.066],[s*.22,1.87]],Yt,12),pe.satin);for(let u=0;u<8;u++)t.tube(0,1,s*(u*.043-.168),i*.069,1.68,u%4?ve:le,9);t.hull([[-.181*s,2.67,1,p*.78],[-s*.088,2.63,1,p*1.27],[.081*s,2.06,1,p*.43]],B)});for(let u=0;u<4;u++){const x=-s*.37+u*s*.051;t.box(i*v*.113,m*(.383+u*.164),x,i*.196,2.57,s*.035,u%3?H:ve,[-.169,0,0])}}t.coat(()=>t.box(i*.103,m*.87,-s*.054,.17*i,4.5,s*.12,le),pe.foil)}})}function Ht(t,e,a,r,i,n){t.tube(e,a+i*.47,r,i*.025,i,n,6,[Math.PI/2,0,0]),t.tube(e,a+i,r,i*.014,i*.57,le,6,[Math.PI/2,0,0]),t.box(e,a+i*1.27,r,1.28,.93,1.28,Wt),i>35&&(t.tube(e,a+i*.19,r,i*.075,i*.34,B,8,[Math.PI/2,0,0]),t.box(e,a+.69*i,r,i*.267,1.023,1.73,H),t.tube(e+.114*i,a+i*.72,r,.521,i*.19,le,6,[Math.PI/2,0,0])),t.box(e,a+i*.79,r,i*.33,i*.033,i*.047,n)}function ro(t,e,a,r,i,n,s,o,h){const l=t.rand,c=h?Ie:re;t.box(a,r,i,s,29,n,ve);for(let d=-1;d<=1;d++)t.coat(()=>t.tube(a+e*.5*s,r+d*8,i,3.51,n*.988,d===1?Yt:B,8),pe.metal);const f=o?Math.ceil(n/18):5;for(let d=0;d<f;d++){const m=n/f,v=i+m*(d+.5-f/2),p=l(.78,1.11),u=a+e*s*.46;if(t.box(u,r,v,p*s,29,m*.76,d%3?c:H),o){for(let x=0;x<5;x++){const g=l(1.3,7);t.coat(()=>t.box(u+e*p*s*.5,r+l(-14,14),v+l(-.37,.37)*m,g,l(1,8),l(1.8,7),[le,H,ve,B][x%4]),x%4===0?pe.foil:pe.satin)}if(d%5!==4)for(let x=-1;x<=1;x++)t.box(u+e*p*s*.52,r+(d%2?6:-7),v+x*4,1.62,1.48,2.42,d%3?mt:wo)}}}function Tt(t,e,a,r,i,n,s,o,h){t.at(e,a,r,[i,0,0],()=>{t.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([c,f])=>[c*n,f*s]),-5,2.9,ve,.046);for(const c of Ae)t.box(c*n*.46,3.2,0,n*.098,1.93,s*.916,h);const l=Math.floor(s/5);for(let c=0;c<l;c++){const f=((c+.5)/l-.5)*s*.94;if(c%11<3)t.box(0,3.7,f,n*.71,1.96,3.72,c%2?H:B);else for(let d=-1;d<=1;d++){const m=t.rand(.78,4.16);t.box(d*.202*n,2.9+.5*m,f,n*.181,m,t.rand(1.1,4.6),t.rand()>.57?H:re)}c%7===1&&t.box(.32*n,5.86,f,1.57,.72,2.48,mt)}})}function aa(t,e){const a=t.rand;t.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(r,i)=>i===0||i===4?ve:i===2?re:B);for(const r of Ae){const i=s=>s.map(([o,h])=>[o*r,h]),n=[[-623,11,7,24,0,23*r],[-544,24,11,39,0,38*r],[-330,34,16,49,0,48*r],[-113,44,17,59,0,65*r],[83,53,16,70,0,81*r],[247,54,12,67,0,81*r],[406,41,12,66,0,65*r],[510,33,12,49,0,58*r]];if(t.fair(n,(s,o)=>o===4||o===0?H:s===3||s===0?re:s===2&&o===2?le:ct,.324,e?20:8,e?2:1),t.fair(n.map(([s,o,h,l,c,f])=>[s,o,-l*.94,-h,c,f]),(s,o)=>s===3?ht:o===6?H:le,.38,10,1),t.plate(i([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,re,.095),t.plate(i([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,ct,.11),t.plate(i([[115,127],[163,136],[163,221],[118,224]]),46,50,ht,.05),t.plate(i([[114,244],[168,244],[165,251],[117,251]]),46,50,ht),ro(t,r,r*164,1,222,286,19,e,0),t.at(r*76,0,-252,[0,-r*.116,0],()=>ro(t,r,13*r,0,0,383,17,e,0)),t.at(r*52,0,-495,[0,-r*.135,0],()=>ro(t,r,7*r,0,0,125,13,e,0)),t.box(r*61,0,499,69,74,53,H),t.tube(r*134,-7,365,27,156,H,12),e){uo(t,!1,138*r,48.28,301,10);for(let s=0;s<4;s++){const o=r*(48+s*7.6),h=48+s*5.21,l=-342+112*s;Tt(t,o,h,l,-.046,18+s,66+s*6,!0,le)}for(let s=0;s<21;s++){const o=-350+s*19.4,h=48+s*.942,l=r*(27+s*.659);t.box(l,h+1.51,o,3.01,3.59,14.6,B,[-.046,0,0]),s%3===2&&t.box(l,h+3.64,o,1.48,.86,3.16,mt)}Tt(t,92*r,68,134,.019,23,149,!0,re),Tt(t,48*r,66,384,.037,19,92,!0,H);for(let s=0;s<6;s++){const o=57+s*44;t.hull([[o-12,5,34,58,.22,111*r],[o,7,36,72,.26,111*r],[o+18,5,35,68,.24,111*r]],s===2?ht:H),t.box(111*r,70,o,6,4,3.1,le)}for(let s=0;s<17;s++)t.box(r*124,50,7+s*6,23,3,4.1,s%2?B:ve),t.box(r*82,46,393+s*5.5,49-s*1.6,24,4.56,H,[.132,0,0]);for(let s=0;s<56;s++){const o=a(-478,352),h=r*(42+.059*(o+475)),l=42+Math.min(24,.043*(o+478));t.box(h+a(-12,12),l,o,a(3,13),a(1,10),a(4,18),Zt(ct,a(.36,1)))}for(let s=0;s<4;s++)pt(t,r*143,42,106+s*69,26,13,32,2,B,!1),Ht(t,r*143,56,106+s*69,a(11,29),H)}}if(t.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],ht),e)for(let r=0;r<150;r++){const i=-548+r*6.32,n=Math.min(29,10+(i+548)*.033),s=Math.min(67,26+.047*(i+548));for(const o of Ae)t.box(o*n,s+2,i,1.83,1.84,3,r%11?ve:wo);r%12===0&&t.box(0,s+1.7,i,n*1.82,1.3,1.2,ct)}pt(t,-60,62,259,91,60,234,4,le,e),pt(t,-63,121,299,61,43,96,3,ct,e),pt(t,67,55,319,65,34,155,3,re,e);for(const r of Ae)if(t.box(-60+r*38,93,265,24,7,137,re),t.box(-60+r*47,98,265,3,8,126,le),e)for(let i=0;i<16;i++){const n=209+i*7;t.box(-60+r*50,97,n,5,3,4,i%4===3?B:H),t.beam([-60+r*47,96,n],[-60+r*31,76,n],1.44,B)}if(Ht(t,-64,157,309,58,H),Ht(t,-49,121,220,49,H),e)for(let r=0;r<8;r++)Ht(t,a(-83,-39),155,a(276,318),a(10,36),B)}function sa(t,e){t.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(r,i)=>r===1?De:i===2?zt:Ie,.61,e?28:10,e?2:1);for(const r of Ae){const i=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],n=i.map(([s,o,h,l,c])=>[s,o,h,l,0,c*r]);t.fair(n.map(([s,o,h,l,c,f])=>[s,o*.918,h*.59,l*.51,c,f]),B,.42,10,1);for(const s of Ae)t.fair(n.map(([o,h,l,c,f,d])=>[o,h*.95,s>0?13:l*.97,s>0?c+12:-14,f,d]),(o,h)=>o===0||o===3?De:h%4===2?o<7?zt:B:h%4===0?Ie:o===8?H:le,.55,e?24:8,e?2:1);t.hull([[-72,41,-34,36,.1,115*r],[93,98,-58,46,.3,109*r],[281,67,-49,39,.21,89*r]],Ie),Y0(t,r,i,e),t.tube(116*r,0,267,39,105,B,12);for(let s=1;s<i.length-1;s++){const[o,h,l,c,f]=i[s],[d,m,,,v]=i[s+1],p=v+m-f-h,u=d-o;t.at(r*(f+h+p*.5-13),0,o+u*.5,[0,r*Math.atan2(p,u),0],()=>{ro(t,r,0,0,0,Math.hypot(p,u)*.98,13,e,1)}),e&&(t.at(r*f,c+11,o,[0,0,0],()=>{for(let x=-2;x<=2;x++)t.box(x*5,0,2,3,9,21,x%2?H:De)}),(s===3||s===6)&&pt(t,f*r,c+4,o,41,17,66,3,De,!0))}if(e){uo(t,!0,r*244,98,-89,21),Tt(t,r*213,89,45,.086,29,114,!0,De),Tt(t,r*246,92,-208,-.104,35,91,!0,De),Tt(t,r*246,-78,-208,.104,33,64,!0,B);for(let s=0;s<9;s++){const o=-.85+s*.209,h=r*(106+Math.cos(o)*151),l=-92+Math.sin(o)*283,c=102-32*o*o;t.at(h,c,l,[0,-r*o*.6,0],()=>{t.at(0,-2,0,[0,.269*r,-.056*r],()=>{const f=38+10*Math.cos(s*1.739);t.fair([[-16,f*.24,-19,-5],[-8,f*.88,-24,2],[0,f,-25,5],[7,f*.83,-22,3],[19,f*.29,-26,-4]],(d,m)=>d===1?H:m===2?Ie:B,.535,12,2),t.coat(()=>t.tube(0,3,0,2.16,f*1.87,s%3===0?De:H,9,[0,Math.PI/2,0]),pe.satin);for(let d=-4;d<5;d++)t.box(d*f*.2,4.88,0,3.82,2.93,4.3,d===3?mt:ve)})})}for(let s=0;s<9;s++)t.tube(r*142,58,51+13*s,5,71,s%3?H:B,8,[0,Math.PI*.5,0]),t.box(r*112,66,51+13*s,8,3,6,Wt)}}for(const r of Ae)t.at(0,0,0,[0,0,0],()=>{t.hull([[-452,4,-7,7,.18,107*r],[-340,22,-21,19,.34,182*r],[-190,28,-26,27,.17,187*r],[5,23,-33,39,.29,157*r]],(i,n)=>n===2?De:n===6?H:Ie)}),pt(t,r*99,44,96,33,41,77,4,zt,e);const a=e?58:20;t.at(0,88,-14,[-Math.PI/2,0,0],()=>{t.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(r,i)=>r===1||r===6?De:r===2||r===5?i%3===1?mt:ve:r===8?le:Ie,a)}),X0(t,e),Ht(t,0,182,-14,73,De),pt(t,0,65,173,81,36,132,4,H,e)}const Xi=t=>t?.565:.67;function na(t,e){const a=new yo(72,t?182:641);t?sa(a,e):(aa(a,e),Z0(a,e)),$0(a,t,e);for(const[r,i,n,s]of Yi[t])$i(a,r,i,n,s,t,e);return t?oa(a,e):ta(a,e),a}function ra(){const t=new ho(y(),13),e=new N,a=new Oi;return{set(r,i){e.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(i.matrixWorld),a.setFromProjectionMatrix(e,r.coordinateSystem,r.reversedDepth)},visible(r,i=13){return t.radius=i,t.center.copy(r),a.intersectsSphere(t)}}}function la(t,e,a,r,i,n,s,o){const h=new _t,l=r.shadowSize,c=Ye(l,2670,10500,i),f=Array.from({length:6},()=>new Bo(0,0,0,0)),d={...a.shared,silhouette:{value:c.map},fleetLight:{value:new N},pitch:{value:1/l},shadowPixel:{value:.98*5340/l},bursts:{value:f}},m=Q0(e,i,t,s,d),v=zo(d,!0),p=zo(d),u=zo(d,!1,!0),x=new DataView(o);let g=0;const b=(F,P,ue=!0)=>{const T=F.mesh(new _t,P).geometry;if(ue){const D=x.getUint32(g,!0);if(D!==T.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const ne=new Uint8Array(o,g+4,D);if(T.setAttribute("access",new lo(ne,1,!0)),g+=D+4,P===v){const Z=new Uint8Array(o,g,D*3);T.setAttribute("returnLight",new lo(Z,3,!0)),g+=Z.length}}return T},w=[0,1].map(F=>[!1,!0].map(P=>b(na(F,P),v).scale(1,Xi(F),1))),S=[0,1].map(F=>[!1,!0].map(P=>{const ue=P?u:p,T=new Wo(b(ia(F,P),ue),ue,112);return P&&m.add(T),T.instanceMatrix.setUsage(Qt),T.frustumCulled=!1,t.add(T),T})),k=new yo(2);k.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),k.box(-.21,.12,-.06,.31,.25,1.18,2435116);const M=new Wo(b(k,p,!1),p,470);M.frustumCulled=!1,M.instanceMatrix.setUsage(Qt),t.add(M);const L=be(718),R=new _,V=y(),z=y(),A=Array.from({length:80},()=>({r:L(.18,1.24),speed:L(.34,1.1),dir:y(L(-1,1),L(-1,1),L(-1,1)).normalize(),spin:y(L(-1,1),L(-1,1),L(-1,1)).normalize()}));function E(F){M.count=0;for(const P of F.blasts){if(!P.live||P.kind||P.p.distanceToSquared(F.pilot.p)>1650**2)continue;const ue=P.age/P.ttl;for(let T=0;T<10&&M.count<470;T++){const D=A[(T+Math.floor(P.seed))%A.length];z.copy(P.p).addScaledVector(D.dir,(.08+2.86*ue*D.speed)*P.size),R.setFromAxisAngle(D.spin,P.age*(1+D.r*5)+P.seed),V.setScalar(D.r*(1-G.smoothstep(ue,.67,1))),M.setMatrixAt(M.count++,q.compose(z,R,V))}}M.instanceMatrix.needsUpdate=!0}for(const F of n){const P=new gt(w[F.side][+(F.p.length()<3500)],v);P.matrix.copy(F.transform),P.matrixAutoUpdate=!1,P.castShadow=!0,h.add(P),F.mesh=P}c.draw(e,h,y(0,0,-1125),s);const j=Qi(h);t.add(h);const q=new N,J=y(1,1,1),C=y(),I=[],Q=new Kt(y(),s),U=new Kt;function K(F){Q.origin.copy(F);for(const P of n)if(!(Q.distanceSqToPoint(P.p)>P.radius*P.radius)&&(U.copy(Q).applyMatrix4(P.inv),P.mesh.geometry.boundsTree.raycastFirst(U,At)))return!0;return!1}const je=ra();function we(F,P){je.set(P,t),E(F),d.fleetLight.value.copy(t.matrixWorld).invert().premultiply(c.matrix);for(const T of S)for(const D of T)D.count=0;const ue=Math.min(520,119*P.projectionMatrix.elements[5])**2;m.begin();for(const T of F.craft)if(!T.death){const D=T.p.distanceToSquared(F.pilot.p)<ue&&je.visible(T.p),ne=S[T.side][Number(D)];ne.material===u&&m.assign(T,ne.count),ne.setMatrixAt(ne.count++,q.compose(T.p,T.q,J))}m.draw();for(const T of S)for(const D of T)D.instanceMatrix.clearUpdateRanges(),D.count&&(D.instanceMatrix.addUpdateRange(0,D.count*16),D.instanceMatrix.needsUpdate=!0);for(const T of n)T.mesh.geometry=w[T.side][+(F.pilot.p.distanceToSquared(T.p)<3500**2)];I.length=0;for(const T of F.blasts)T.live&&(T.energy=T.size*T.size*Math.exp(-4*T.age/T.ttl),T.power=T.energy/(100+T.p.distanceToSquared(F.pilot.p)),I.push(T));I.sort((T,D)=>D.power-T.power);for(let T=0;T<f.length;T++){const D=I[T];if(!D){f[T].w=0;continue}C.copy(D.p).applyMatrix4(t.matrixWorld),f[T].set(C.x,C.y,C.z,D.energy*1.61)}a.shared.flashLight.value.copy(f[0]),a.shared.occlusion.value=K(F.pilot.p)?.052:1,C.set((F.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(F.pilot.q).applyQuaternion(t.quaternion),a.shared.ionLight.value.set(C.x,C.y,C.z,F.flash*136)}return{update:we,clearance:j}}const Zi=`
varying vec3 ray,centre;
void projectCloud(inout vec3 p, vec2 corner, float radius,mat3 basis){
  float d=max(.001,length(p));
  vec3 face=-p/d;
  vec3 right=normalize(vec3(face.z,0.,-face.x)+vec3(1.e-6,0.,0.));
  vec3 up=cross(face,right);
  mat3 local=transpose(basis);
  centre=local*p/radius;
  float apparent=radius*inversesqrt(max(.09,1.-radius*radius/(d*d)));
  p+=apparent*(corner.x*right+corner.y*up);
  ray=local*p;
}
`,Ji=`
varying vec3 ray,centre;
uniform highp sampler3D turbulence;
vec4 plume(float age,float seed,float pixel){
  vec3 dir=normalize(ray);
  float z=dot(centre,dir);
  vec3 impact=z*dir-centre;
  float chord=1.-dot(impact,impact);
  if(chord<=0.)return vec4(0.);
  float reach=sqrt(chord);
  vec3 origin=impact-dir*reach;
  // Keep the noise tied to the expanding material. Smaller eddies roll
  // off the sides and expose pockets of hotter gas as the core cools.
  vec3 offset=fract(seed*vec3(.131,.733,.368));
  float count=mix(9.,5.,smoothstep(.016,.116,pixel));
  count=floor(count+.5);
  float stepM=2.*reach/count;
  float start=fract(52.982*(fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))));
  float lod=floor(clamp(log2(max(1.,pixel*44.)),0.,3.)+.5);
  float trans=1.;
  vec3 rgb=vec3(0.);
  for(int j=0;j<9;j++){
    if(float(j)>=count||trans<.028)break;
    vec3 p=origin+dir*stepM*(float(j)+.36+.26*start);
    vec3 uv=p*(.327-.116*age)+offset;
    vec2 mass=textureLod(turbulence,uv,lod).rg;
    vec3 fold=p.yzx*(1.08-.35*age)+.139*mass.x+offset.zxy;
    vec2 edge=textureLod(turbulence,fold,lod).rg;
    float r=length(p);
    float body=.64*mass.x+.54*mass.y+.19*edge.x+.21*edge.y+.176-r;
    if(body<-.032)continue;
    float curl=textureLod(turbulence,fold.zxy*3.41-.091*edge.y+age*.21,lod+1.).r;
    body+=.146*(curl-.5);
    float depth=max(0.,body)*stepM*(13.-7.*age)*(1.-smoothstep(.75,1.,r));
    // Radiation from a white interior passes through an orange shell
    // and a much cooler skin. Accumulate extinction from front to back.
    float heat=clamp(.64+.43*body-.55*r+.34*(mass.x-.47)+.26*(edge.y-.34)+.242*(curl-.5)-age*1.11,0.,1.);
    float h2=heat*heat;
    vec3 light=vec3(.023,.021,.021)*(.6+mass.x)+
      vec3(4.77,.363,.019)*h2+vec3(16.,4.91,.211)*h2*h2+
      vec3(26.,32.,27.)*h2*h2*h2;
    float scatter=trans*(1.-exp(-depth));
    trans-=scatter;
    rgb+=light*scatter;
  }
  float alpha=1.-trans;
  float fade=1.-smoothstep(.35,1.,age);
  return vec4(rgb/max(.0001,alpha),alpha*fade);
}
`;function ca(t,e,a,r,i){const h=t.extensions.has("EXT_color_buffer_float")?d0:p0,l=new bo(896,896,{type:h,depthBuffer:!1}),c=new qi,f=new N,d=new Xt({uniforms:{turbulence:i,frame:{value:f}},depthTest:!1,depthWrite:!1,vertexShader:`
      attribute vec3 start, tile;
      attribute vec4 style;
      uniform mat4 frame;
      varying vec2 state,coord;
      ${Zi}
      void main(){
        vec3 p=(frame*vec4(start,1.)).xyz;
        coord=position.xy;
        projectCloud(p,coord,style.x,mat3(frame));
        state=style.zw;
        gl_Position=vec4((tile.xy+tile.z*coord)*2.-1.,0.,1.);
      }`,fragmentShader:`
      varying vec2 state,coord;
      ${Ji}
      void main(){
        gl_FragColor=plume(state.x,state.y,fwidth(coord.x));
      }`}),m=new gt(a.geometry,d);m.frustumCulled=!1;function v(){const k=t.getRenderTarget();t.setRenderTarget(l),t.render(m,c),t.setRenderTarget(k)}a.geometry.instanceCount=1,a.geometry.attributes.style.setX(0,1),f.makeTranslation(0,0,-2),v(),a.geometry.instanceCount=0;const p={value:!1};Object.assign(a.material.uniforms,{plumes:{value:l.texture},cached:p});let u;a.onBeforeRender=(k,M,L)=>{p.value=L===u};const x=new N,g=new Oi,b=new ho,w=new Ci,S=new N;return k=>{u=k;const M=a.geometry,{start:L,style:R}=M.attributes;f.multiplyMatrices(k.matrixWorldInverse,e.matrixWorld),x.multiplyMatrices(k.projectionMatrix,f),g.setFromProjectionMatrix(x,k.coordinateSystem,k.reversedDepth),w.copy(k.position).applyMatrix4(S.copy(e.matrixWorld).invert());const V=(k.projectionMatrix.elements[5]*t.domElement.height/128)**2;let z=0;for(let A=0;A<M.instanceCount;A++)b.center.fromBufferAttribute(L,A),b.radius=R.getX(A),z<49&&b.center.distanceToSquared(w)<b.radius**2*V&&g.intersectsSphere(b)?(r.setXYZ(A,(z%7+.5)/7,(Math.floor(z/7)+.5)/7,.5/7),z++):r.setXYZ(A,0,0,0);r.clearUpdateRanges(),r.addUpdateRange(0,M.instanceCount*3),r.needsUpdate=!0,z&&v()}}const ha=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec3 start,stop;
attribute vec4 style;
varying vec4 info;
varying vec2 st;
varying float strength;
#ifdef HOT_GAS
attribute vec3 tile;
varying vec3 rect;
${Zi}
#endif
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
  }
  #ifdef HOT_GAS
    else {
      rect=tile;
      projectCloud(p,st,width,mat3(modelViewMatrix));
    }
  #else
    else {
      // Clip the faint outskirts of resolved glare in the vertex pass.
      // Bloom carries the wide halo at much lower resolution.
      if(style.y<1.5&&style.z>1.5)st*=.53;
      p.xy+=st*width;
    }
  #endif
  gl_Position=projectionMatrix*vec4(p,1.);
  #include <logdepthbuf_vertex>
}`,fa=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec4 info;
varying vec2 st;
varying float strength;
uniform sampler2D noise;
#ifdef HOT_GAS
varying vec3 rect;
uniform sampler2D plumes;
uniform bool cached;
${Ji}
#endif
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
    // A distant pair of nozzles can be narrower than one sample. Integrate
    // the circular cores over the sensor footprint, preserving their flux.
    vec3 widths=vec3(27.,123.,213.);
    vec3 filterGain=1./(1.+variance*widths);
    vec3 halo=filterGain*exp(-r*r*widths*filterGain);
    float h=exp(-r*6.)*.29+halo.x*.79;
    vec3 c=tint*(h+halo.y*3.3)+vec3(.98,.98,1.)*halo.z*4.;
    float edge=info.z>1.5?smoothstep(.38,.53,r):smoothstep(.65,1.,r);
    gl_FragColor=vec4(c*strength*info.w*(1.-edge),1.);
  }else{
    #ifdef HOT_GAS
      if(cached&&rect.z>0.){
        vec2 bound=vec2(rect.z)-.5/vec2(textureSize(plumes,0));
        gl_FragColor=texture2D(plumes,rect.xy+clamp(st*rect.z,-bound,bound));
      }else gl_FragColor=plume(info.z,info.w,pixel);
    #else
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
    #endif
  }
}`;function pi(t,e,a,r,i,n){const s=new u0(2,2),o=new m0;o.setIndex(s.index),o.setAttribute("position",s.getAttribute("position"));const h=(u,x)=>{const g=new Hi(new Float32Array(r*x),x);return o.setAttribute(u,g),g.setUsage(Qt)},l=h("start",3),c=h("stop",3),f=h("style",4),d=new Xt({vertexShader:ha,fragmentShader:fa,uniforms:i?{turbulence:i}:{noise:{value:e}},defines:i?{HOT_GAS:1}:{},transparent:!0,depthWrite:!1,blending:a?g0:v0,side:At,forceSinglePass:!0}),m=new gt(o,d);m.frustumCulled=!1,m.renderOrder=a?3:4,t.add(m);const v=i&&ca(n,t,m,h("tile",3),i);let p=0;return{add(u,x,g,b,w,S){p>=r||(l.setXYZ(p,u.x,u.y,u.z),c.setXYZ(p,x.x,x.y,x.z),f.setXYZW(p,g,b,w,S),p++)},submit(u){o.instanceCount=p;for(const x of[l,c,f])x.clearUpdateRanges(),p&&x.addUpdateRange(0,p*x.itemSize),x.needsUpdate=!0;p&&v&&v(u),p=0}}}function da(t,e,a,r,i){const n=pi(t,e,!1,6800),s=pi(t,e,!0,370,r,i),o=y(),h=y(),l=y(),c=y(),f=be(514),d=Array.from({length:97},()=>y(f(-1,1),f(-1,1),f(-1,1)).normalize().multiplyScalar(f(.21,1))),m=[];for(const v of a)for(const[p,u,x,g]of Yi[v.side])m.push({p:y(p,u*Xi(v.side),x+4).applyMatrix4(v.transform),size:g*v.scale*3.6,side:v.side});return function(p,u){const x=p.pilot.p;for(const g of m)n.add(g.p,g.p,g.size,1,g.side,.81);for(const g of p.craft){if(g.death||g.waiting)continue;const b=x.distanceTo(g.p);if(p.stage!=null&&b>16500)continue;const w=c.subVectors(x,g.p).normalize().dot(l.set(0,0,1).applyQuaternion(g.q));if(!(w<-.23)){if(p.stage!=null&&b>2100){const S=(.52+w*.41)/(1+b*b*26e-9);o.set(0,0,6.9).applyQuaternion(g.q).add(g.p),n.add(o,o,Math.min(82,b*.0104),1,g.side,S);continue}for(const[S,k,M,L]of g.exhausts??Gi[g.side]){o.set(S,k,M+.25).applyQuaternion(g.q).add(g.p),h.set(S,k,M+2.3).applyQuaternion(g.q).add(g.p);const R=Math.max(L*(g.side?3.34:4.11),p.stage!=null?b*.0082:Math.min(10,b*.006));n.add(o,o,R,1,g.side,(g.side?.41:.52)+w*.29),b<360&&n.add(o,h,L*2.01,0,g.side,.3)}}}if(p.vessels)for(const g of p.vessels){if(g.death||!g.exhausts.length||x.distanceToSquared(g.p)>2e4**2)continue;const b=c.subVectors(x,g.p).normalize().dot(l.set(0,0,1).applyQuaternion(g.q));if(!(b<-.1))for(const[w,S,k,M]of g.exhausts)o.set(w,S,k+1).applyQuaternion(g.q).add(g.p),n.add(o,o,M*3.8,1,g.side,b*.81+.27)}for(const g of p.pulses)if(g.live){const b=g.p.distanceTo(x);if(p.stage!=null&&b>38800)continue;const w=g.large?4.41:g.player?.57:1.041,S=g.large?p.stage!=null?.102:.063:g.player?.013:.023;c.copy(g.velocity),p.inheritMotion&&g.owner.velocity&&c.sub(g.owner.velocity),h.copy(g.p).addScaledVector(c,-Math.min(S,g.age+.002)),n.add(g.p,h,w+(p.stage!=null&&g.large?Math.min(49,b*.00145):Math.min(9,b*85e-5)),0,g.side,(g.large?.96:g.player?1.4:.86)/(1+b*b*4e-9)),g.large&&b>1800&&b<24500&&p.stage!=null&&n.add(g.p,g.p,Math.min(83,b*.0062),1,g.side,.49/(1+b*b*4e-9)),b<860&&n.add(g.p,g.p,w*2.8,1,g.side,.43)}p.flash>0&&(o.set(p.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(p.pilot.q).add(x),n.add(o,o,1.9,1,0,p.flash*32));for(const g of p.blasts)if(g.live){const b=g.age/g.ttl,w=g.p.distanceTo(x);if(p.stage!=null&&w>19e3)continue;const S=g.size*(.15+.98*Math.sqrt(b)),k=Math.exp(-b*6.8),M=G.smoothstep(w/g.size,1.7,8),L=(.067+M*.363)*k;if(L>.004&&n.add(g.p,g.p,g.size*(1.42+M*1.03+k),1,2,L),!g.kind){s.add(g.p,g.p,S*(r?1.32:1),2,b,g.seed);const V=r?0:3;for(let z=1;z<=V;z++)l.copy(d[(z*31+Math.floor(g.seed))%d.length]),o.copy(g.p).addScaledVector(l,S*.83),s.add(o,o,S*(.33+z*.12),2,Math.min(1,b+z*.043),g.seed+z*3)}const R=w>2500?3:w>860?11:31;if(b<.79)for(let V=0;V<R;V++)l.copy(d[(V+Math.floor(g.seed))%d.length]),o.copy(g.p).addScaledVector(l,g.size*(.16+3.37*b)),h.copy(o).addScaledVector(l,-g.size*.24),n.add(o,h,Math.max(.082,g.size*.013),0,2,Math.exp(-b*3.1))}if(p.nodes)for(const g of p.nodes){if(!g.death||g.p.distanceToSquared(x)>10700**2)continue;const b=p.time-g.death;for(let w=11;w>=0;w--){const S=(b+w*.73)%8.76;if(S>b)continue;const k=g.seed+w*1.731,M=S/8.76;o.copy(g.p),o.x+=S*(12+S*2.3)+16*Math.sin(k+S*.58),o.y+=-93+S*42+16*Math.cos(k),o.z+=S*7+23*Math.sin(k),s.add(o,o,74+105*M,2,.37+.62*Math.sqrt(M),k)}o.copy(g.p),o.y-=92,n.add(o,o,148,1,2,.53+.14*Math.sin(9*b))}n.submit(),s.submit(u)}}const Ao=y(),Pt=y(),xt=y(),yt=y(),mo=y(),Nt=y(),Lo=new Kt,$e={position:y(),velocity:y(),jolt:0};function ss(t){const e=new gt(t);return e.castShadow=!0,t.computeBoundingSphere(),Qi(e)}function ui(t,e,a,r,i=0){Pt.subVectors(e,t.p),xt.subVectors(a,t.velocity);const n=xt.length();if(!n)return r;xt.divideScalar(n);const s=-Pt.dot(xt);if(s<-t.radius||s>n*r+t.radius||Pt.lengthSq()-s*s>t.radius**2)return r;Pt.applyQuaternion(t.inv),xt.applyQuaternion(t.inv);const o=n*r,h=t.shell?.obstruction(Pt,xt,o,i)??o;return h<o?h/n:r}function ii(t,e,a,r){if(Math.min(e.y,e.y+a.y*r)>850)return r;const i=6/Math.max(1,a.length());let n=a.y<0?Math.max(0,(850-e.y)/a.y):0;for(;n<r;n+=i){if(yt.copy(e).addScaledVector(a,n),yt.y<-97||t.obstructed(yt.x,yt.y,yt.z))return n;if(yt.y>850&&a.y>=0)break}return r}function ns(t,e){return!t.shell||e.p.distanceToSquared(t.p)>(t.radius+22)**2?0:($e.position.subVectors(e.p,t.p).applyQuaternion(t.inv),$e.velocity.subVectors(e.velocity,t.velocity).applyQuaternion(t.inv),$e.jolt=0,t.shell.contact($e),$e.jolt&&(e.p.copy($e.position).applyQuaternion(t.q).add(t.p),e.velocity.copy($e.velocity).applyQuaternion(t.q).add(t.velocity)),$e.jolt)}function rs(t,e){const a=t.pilot.p;for(const i of t.vessels)i.death||!i.shell||i.p.distanceToSquared(a)>(i.radius+180)**2||(mo.subVectors(a,i.p).applyQuaternion(i.inv),Nt.subVectors(e,i.p).applyQuaternion(i.inv),i.shell.clip(mo,Nt),e.copy(Nt).applyQuaternion(i.q).add(i.p));Ao.subVectors(e,a);const r=ii(t.plan,a,Ao,1);r<1&&e.copy(a).addScaledVector(Ao,Math.max(.19,r-.09))}function ls(t,e){const a=t.pilot.p;Lo.origin.copy(a),Lo.direction.copy(e);for(const r of t.vessels)if(!(r.death||!r.shell||Lo.distanceSqToPoint(r.p)>r.radius**2)&&(mo.subVectors(a,r.p).applyQuaternion(r.inv),Nt.copy(e).applyQuaternion(r.inv),r.shell.obstruction(mo,Nt,14e3)<14e3))return!0;return a.y<800&&ii(t.plan,a,e,4e3)<4e3}function e0(){const t=[],e=(r,i,n,s,o,h,l,c)=>{const f=y(i,n,s),d=new _().setFromEuler(new vo(h,o,l,"YXZ")),m=new N().compose(f,d,y().setScalar(c)),v={p:f,q:d,scale:c,transform:m,side:r,inv:m.clone().invert(),radius:c*(r?530:665)};return t.push(v),v};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const a=be(322);for(let r=0;r<38;r++){const i=a(4900,11100),n=r<23?a(-.99,.99):a(1.05,5.3);e(r%2,i*Math.sin(n),i*a(-.665,.33),-i*Math.cos(n),a(-3,3),a(-.55,.55),a(-.7,.7),a(.56,1.38))}return t}function pa(t){const e=[];for(const a of t){if(a.p.length()>5600)continue;const r=(i,n,s,o,h,l)=>{const c=y(i,n,s).applyMatrix4(a.transform),f=y(o,h,l).multiplyScalar(a.scale);e.push({p:c,q:a.q,inverse:a.q.clone().invert(),radius:f,reach:Math.max(o,h,l)*a.scale})};if(a.side){r(0,0,30,318,105,368);for(const i of[-1,1])r(i*172,0,-113,123,78,368)}else r(0,0,-120,109,65,531),r(0,3,288,175,81,326),r(-62,80,267,58,112,158)}return e}const{clamp:Vo}=G,Ve=y(),mi=y(),gi=y(),ee=y(),Je=y(),et=y(),to=y(),Re=y(),fe=y(),vi=new N,bi=new _,xi=new _,Ro=y(0,1,0),Eo=y(0,0,-1),Xe=3820,ai=2190,yi=()=>({p:y(),velocity:y(),q:new _,hp:3}),wi=()=>({live:!1,p:y(),velocity:y(),ttl:0}),Mi=(t,e)=>Array.from({length:t},e);class ua{constructor(e=e0(),a=null,r=!0){this.obstruction=a,this.ships=e,this.zones=pa(e),this.pilot=yi(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=Mi(368,wi),this.blasts=Mi(96,wi),this.cooldowns=e.map((i,n)=>n%5*.113),this.beamIndex=this.blastIndex=0,this.rng=be(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,r&&this.fireTeams()}fireTeams(){const e=this.rng,a=(r,i,n,s,o,h,l,c,f=0,d=48)=>{const v={id:this.wings.length,side:r,home:y(i,n,s),course:y(),members:[],retask:f,hold:f,enemy:null};this.wings.push(v);const p=y(o,h,l).normalize(),u=new _().setFromRotationMatrix(vi.lookAt(y(),p,Ro));for(let x=0;x<6;x++){const g=yi(),b=Math.ceil(x/2),w=x%2?1:-1,S=y(w*d*b,b?e(-.52,.52)*d:0,b*d*e(.62,1.23));g.p.copy(S).applyQuaternion(u).add(v.home),g.velocity.copy(p).multiplyScalar(c),g.q.copy(u),Object.assign(g,{id:this.craft.length,slot:x,wing:v,off:S,side:r,speed:c,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:y(),avoid:y(),phase:e(0,ge)}),v.members.push(g),this.craft.push(g)}};a(0,-28,2,-44,.08,-.084,-1,119,1.7,36),a(0,36,9,-50,-.16,-.056,-1,103,1.31,31),a(1,1,0,-388,.009,.003,-1,113,4.1,52),a(1,251,-46,-427,-1,.216,.41,148,3,36),a(0,-461,-104,-795,1,.34,-.518,193,3.76),a(1,-370,29,-1103,.669,-.107,1,214,2.1),a(1,493,-383,-689,-.847,.46,.04,201,1.3),a(0,695,239,-1712,-1,-.25,.4,202,3.25),a(1,-24,-363,-1460,.48,.15,1,171,2.24),a(0,-116,137,-1293,-.41,-.336,1,171,1.7),a(1,704,163,-1420,-.86,-.44,.36,199,2.1),a(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),a(1,461,177,854,-.32,-.21,-1,180,3.75),a(0,-216,-343,750,.15,.36,-1,173,3.61);for(let r=14;r<28;r++){const i=e(0,ge),n=e(890,2710);a(r%2,n*Math.cos(i),e(-720,550),-970+n*Math.sin(i),-Math.cos(i),e(-.34,.34),-Math.sin(i),e(164,263),e(1,5),e(36,74))}a(1,-510,-602,-2025,.82,-.5,.11,218,4.2),a(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),a(1,820,902,-678,-1,-.39,-.2,210,2.74),a(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[r,i,n,s,o]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const h=this.craft[r];h.p.set(i,n,s),h.q.multiply(xi.setFromAxisAngle(Eo,o))}for(let r=0;r<68;r++){const i=this.craft[12+Math.floor(e(0,58))],n=this.craft[12+Math.floor(e(0,58))];if(i.side!==n.side){const s=this.pulse(i.p,i.side,n.p,i,!1),o=e(.1,.83)*Math.min(s.ttl,i.p.distanceTo(n.p)/1030);s.p.addScaledVector(s.velocity,o),s.age=o,s.ttl-=o}}for(const[r,i,n,s,o]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const h=this.burst(Re.set(i,n,s).applyMatrix4(this.ships[r].transform),o);h.age=e(.06,.51)}}burst(e,a,r,i=0){const n=this.blasts[this.blastIndex++%this.blasts.length];return n.live=!0,n.p.copy(e),r?n.velocity.copy(r).multiplyScalar(.28):n.velocity.setScalar(0),n.size=a,n.kind=i,n.age=0,n.seed=this.rng(0,95),n.ttl=i?.32:a>39?this.rng(2.7,4.7):this.rng(1.01,2.12),n}pulse(e,a,r,i,n){const s=this.pulses[this.beamIndex++%this.pulses.length];s.live=!0,s.p.copy(e),s.owner=i,s.side=a,s.large=n,s.player=i===this.pilot,s.velocity.subVectors(r,e);const o=s.velocity.length(),h=n?1560:this.inheritMotion?s.player?Xe:ai:s.player?1610:1030;if(s.velocity.setLength(h),this.inheritMotion&&i.velocity&&s.velocity.add(i.velocity),s.ttl=n?o/h:this.inheritMotion?s.player?.74:1.04:s.player?1.25:1.67,s.blocked=!1,this.obstruction){const l=s.velocity.length(),c=this.obstruction(e,et.copy(s.velocity).normalize(),s.ttl*l,i.transform?92:0);c<s.ttl*l-.001&&(s.blocked=!0,s.ttl=c/l)}return s.age=0,s}task(e){const a=e.members.find(l=>!l.death);if(e.lead=a,!a)return;const r=this.rng;let i=1/0,n;for(const l of this.wings){if(e.side===l.side)continue;const c=l.members.find(d=>!d.death);if(!c)continue;const f=c.p.distanceToSquared(a.p)*r(.56,1.48);f<i&&(i=f,n=c)}const s=a.p.distanceToSquared(this.pilot.p)<4800**2,o=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const l=e.id%2?1:-1;e.course.set(l*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(o||r()<.43||!n){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const l=o&&s?438:1830;e.course.add(Re.set(r(-l,l),r(-.56,.56)*l,r(-l,l))),s||e.course.lerp(Re.set(0,0,-800),.6)}else e.enemy=n;e.retask=this.time+r(2.91,6.04)}steer(e,a){const r=e.wing,i=r.lead,n=this.time;if(e.death||!i)return;r.enemy&&!r.enemy.death?ee.copy(r.enemy.p).addScaledVector(r.enemy.velocity,.41):ee.copy(r.course),i!==e&&i.p.distanceToSquared(e.p)<740**2&&(gi.copy(e.off).applyQuaternion(i.q).add(i.p).addScaledVector(i.velocity,.65),ee.lerp(gi,r.enemy?.67:.89));const o=r.id>=28,h=e.p.distanceToSquared(this.pilot.p)>(o?1150:3500)**2;h&&ee.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&n>r.hold&&!h&&!o&&ee.lerp(e.attack.p,i===e?.47:.26),ee.x+=Math.sin(e.phase+n*.965)*51,ee.y+=Math.cos(e.phase*.43+n*.76)*58,e.accel.subVectors(ee,e.p).setLength(o?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(h?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const c of this.craft){if(c===e||c.death)continue;const f=e.p.distanceToSquared(c.p);f<2809&&e.avoid.addScaledVector(Re.subVectors(e.p,c.p),Math.min(29,6520/(f+19))*(1-f/2809))}Je.copy(e.p).addScaledVector(e.velocity,.71);for(const c of this.zones){if(c.p.distanceToSquared(Je)>(c.reach+97)**2)continue;et.subVectors(Je,c.p).applyQuaternion(c.inverse),Re.copy(c.radius).addScalar(82);const f=et.divide(Re).length();f<1.46&&(et.divide(Re).normalize().applyQuaternion(c.q),e.avoid.addScaledVector(et,Vo(1.46-f,0,1)*860))}const l=this.pilot.p.distanceTo(e.p);l<54&&n>.29&&e.avoid.addScaledVector(et.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-l)),n<r.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,a){if(e.death){if(e.death-=a,e.death>0)return;e.death=0;let s=this.ships[e.side?1:0];for(let o=0;o<27;o++){const h=this.ships[o];h.side===e.side&&h.p.distanceToSquared(this.pilot.p)<s.p.distanceToSquared(this.pilot.p)&&(s=h)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(s.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const r=this.time;(this.tick+e.id)%6===0&&this.steer(e,a),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(Re.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,a).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,a),Ve.copy(e.velocity).normalize(),mi.crossVectors(Ve,Ro).normalize();const i=Vo(mi.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(r*2+e.phase);if(e.bank+=(i-e.bank)*(1-Math.exp(-4.6*a)),bi.setFromRotationMatrix(vi.lookAt(Re.setScalar(0),Ve,Ro)).multiply(xi.setFromAxisAngle(Eo,e.bank)),e.q.slerp(bi,1-Math.exp(-6*a)),r>=e.seek){let s=.21,o=null;for(const h of this.craft){if(h.side===e.side||h.death)continue;fe.subVectors(h.p,e.p);const l=fe.length();if(l>1360||l<23)continue;const c=Ve.dot(fe)/l-l*26e-5;c>s&&(o=h,s=c)}if(e.side&&!this.respawn&&r>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const h=Ve.dot(fe.subVectors(this.pilot.p,e.p).normalize());h>.68&&(h>s||e.id%9===4)&&(o=this.pilot)}e.attack=o,e.seek=r+this.rng(.34,.71)}const n=e.attack;if(n&&!n.death&&r>e.next){const s=n.p.distanceTo(e.p),o=n===this.pilot?29:19;ee.copy(n.p).addScaledVector(n.velocity,s/1030),ee.add(Re.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(o)),Ve.dot(fe.subVectors(ee,e.p).normalize())>.57&&this.pulse(e.p,e.side,ee,e,!1),e.next=r+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let a=0;a<this.ships.length;a++){if(this.time<this.cooldowns[a])continue;const r=this.ships[a],i=this.ships[a>=16&&a<27?16+(a-16+1+Math.floor(e(0,5)))%11:(a+1+Math.floor(e(0,4))*2)%16];if(r.side===i.side){this.cooldowns[a]+=1;continue}const n=r.side?112:80,s=Je.set(e(-n,n),r.side?55:48,e(-280,280)).applyMatrix4(r.transform),o=this.craft[Math.floor(e(0,this.craft.length))];if(a<16&&r.side!==o.side&&!o.death&&o.p.distanceToSquared(s)<1800**2)this.pulse(s,r.side,ee.copy(o.p).addScaledVector(o.velocity,.52),r,!1);else{const h=ee.set(e(-77,77),i.side?55:48,e(-291,272)).applyMatrix4(i.transform);this.pulse(s,r.side,h,r,!0)}this.cooldowns[a]=this.time+(a<10?e(.51,1.49):a<27?e(1.27,2.48):e(3.3,5.8))}}select(e=null){const a=this.pilot;e?Ve.copy(e.direction):Ve.copy(Eo).applyQuaternion(a.q);let r=this.inheritMotion?.99927:.9958,i=-2;this.target=this.threat=null;for(const n of this.craft){if(n.death||!n.side)continue;fe.subVectors(n.p,a.p);const s=fe.length(),o=e?Re.subVectors(n.p,e.origin).normalize().dot(Ve):fe.dot(Ve)/Math.max(.01,s),h=o-22e-5*s;h>i&&(this.threat=n,i=h);const l=o-s*(this.inheritMotion?9e-8:19e-7)+(n===this.lock?this.inheritMotion?48e-5:.0012:0);if(s<1760&&l>r){if(this.obstruction&&this.obstruction(a.p,et.copy(fe).normalize(),s)<s-5)continue;r=l,this.target=n}}this.lock=this.target}release(e=null){const a=this.pilot;this.next=this.time+(this.inheritMotion?.172:.102);const r=this.fired++%2*2-1;Je.set(5.07*r,-.28,-2).applyQuaternion(a.q).add(a.p);const i=this.target;if(!i)ee.copy(e?.origin??a.p).addScaledVector(Ve,600);else{ee.copy(i.p),fe.copy(i.velocity),this.inheritMotion&&fe.sub(a.velocity);for(let n=0;n<2;n++)ee.copy(i.p).addScaledVector(fe,Je.distanceTo(ee)/(this.inheritMotion?Xe:1610))}this.pulse(Je,0,ee,a,!1),this.flash=.068}impact(e,a){if(e.live=!1,a===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const r=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,r-this.shield)),this.shield=Math.max(0,this.shield-r),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(a.p,48,a.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),a.hp-=e.player?1.23:this.inheritMotion?.18:1,a.hp>0){this.burst(e.p,8,a.velocity,1);return}a.death=this.rng(4,8),this.burst(a.p,26,a.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,a){const r=Math.min(e.ttl,a);if(e.age+=r,e.ttl-=a,e.p.addScaledVector(e.velocity,r),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let i=null,n=1/0;for(let s=e.side?-1:0;s<this.craft.length;s++){const o=s<0?this.pilot:this.craft[s];if(o.side===e.side||o.death||o.p.distanceToSquared(e.p)>120**2)continue;fe.subVectors(e.p,o.p),to.subVectors(e.velocity,o.velocity);const h=Vo(fe.dot(to)/Math.max(.01,to.lengthSq()),0,r),l=e.player?this.inheritMotion?7.3:9.7:o===this.pilot?8:8.5;fe.addScaledVector(to,-h).lengthSq()<l*l&&-h<n&&(n=-h,i=o)}i&&(e.p.addScaledVector(e.velocity,n),this.impact(e,i))}step(e,a,r=null){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const i of this.wings)(this.time>=i.retask||i.lead?.death)&&this.task(i);for(const i of this.craft)this.move(i,e);this.resolveSpacing?.(),this.barrage(),this.select(r),a&&!this.respawn&&this.time>=this.next&&this.release(r);for(const i of this.pulses)i.live&&this.travel(i,e);for(const i of this.blasts)i.live&&(i.age+=e,i.p.addScaledVector(i.velocity,e),i.age>=i.ttl&&(i.live=!1))}}const tt=y(),Si=y(),Do=y(),ot=y(),ma=y(),ga=y(),va=y(),{min:wt,max:Mt}=Math,Co=t=>Array.from({length:t},()=>({live:!1,p:y(),velocity:y()})),$o=2800/Xe,Ge=t=>t&&!t.death&&!t.waiting,ki=(t,e)=>(t&31)<<5|e&31,oo=[];function ba(t,e,a,r,i){const n=t.contacts[e]??={heads:Array(1024),large:[],tick:-1},{heads:s,large:o}=n;if(n.tick!==a){n.tick=a,s.fill(null),o.length=0;for(const f of t.sides[e]){if(f.shell||!Ge(f))continue;if(f.radius>24){o.push(f);continue}const d=ki(Math.floor(f.p.x/512),Math.floor(f.p.z/512));f.nextContact=s[d],s[d]=f}}oo.length=0;for(const f of o)oo.push(f);const h=i+24,l=Math.floor((r.x+h)/512),c=Math.floor((r.z+h)/512);for(let f=Math.floor((r.x-h)/512);f<=l;f++)for(let d=Math.floor((r.z-h)/512);d<=c;d++)for(let m=s[ki(f,d)];m;m=m.nextContact)oo.push(m);return oo}class cs{constructor(e){this.plan=e,this.rng=be(87341),this.time=this.tick=this.index=this.fx=this.fired=this.flash=this.hit=this.streak=this.damage=0,this.shield=100,this.next=this.respawn=this.lost=this.eliminations=this.intercepts=0,this.lastHurt=this.lastKill=-10,this.pulses=Co(4096),this.blasts=Co(310),this.waves=Co(12),this.inheritMotion=!0,this.target=null,this.ruptures=[],this.quake=0}burst(e,a,r=0,i=null){const n=this.blasts[this.fx++%this.blasts.length];return n.live=!0,n.size=a,n.kind=r,n.seed=this.rng(0,76),n.p.copy(e),i?n.velocity.copy(i).multiplyScalar(.28):n.velocity.setScalar(0),n.age=0,n.ttl=r?.28:a>80?this.rng(2.5,4.2):this.rng(1.1,2),n}wave(e){const a=this.waves.find(r=>!r.live)??this.waves[0];a.live=!0,a.age=0,a.p.copy(e.p),a.q=e.q,a.ttl=e.type==="carrier"?8.4:e.type==="frigate"?4.6:2.8,a.size=e.type==="carrier"?7100:e.type==="frigate"?1760:613,e.p.distanceTo(this.pilot.p)<a.size*2.7&&(this.quake=1)}destroy(e,a=!1){if(!e.death)if(e.hp=0,e.death=this.time||.001,e===this.pilot?(this.lost++,this.respawn=5,this.flash=0,this.shield=0):(e.type==="node"&&this.stage===2&&!this.nodes.some(Ge)&&(this.end=this.time+3.85),a&&(this.eliminations++,this.lastKill=this.time),e.side&&e.airborne&&!e.surface&&!e.zone?.id&&this.intercepts++),e.type==="carrier"||e.type==="frigate"||e.type==="node"||e.type==="special"){const r=e.type==="carrier";this.ruptures.push({a:e,age:0,next:0,delay:r?2.3:e.type==="frigate"?1.15:.4}),e.breaking=!0,this.burst(e.p,r?404:130)}else this.burst(e.p,e.type==="battery"?48:29,0,e.velocity)}explosions(e){this.quake=Math.max(0,this.quake-e*.63);for(const a of[this.blasts,this.waves])for(const r of a)r.live&&((r.age+=e)>r.ttl&&(r.live=!1),r.p.addScaledVector(r.velocity,e));for(let a=this.ruptures.length-1;a>=0;a--){const r=this.ruptures[a],i=r.a,n=i.type==="carrier",s=n?1:i.type==="frigate"?.24:.081;if(r.age+=e,r.age>r.delay){i.breaking=!1,this.wave(i);const o=n?10:14;for(let h=0;h<o;h++){const l=this.rng(-430,430),c=this.rng(-145,190),f=n?((h+this.rng(.14,.86))/o-.5)*3910:this.rng(-1920,1920);ot.set(l,c,f).multiplyScalar(s).applyQuaternion(i.q).add(i.p),this.burst(ot,s*this.rng(n?640:490,1060)).velocity.subVectors(ot,i.p).multiplyScalar(this.rng(.04,.37))}this.burst(i.p,s*1740,1),this.ruptures.splice(a,1)}else r.age>=r.next&&(ot.set(this.rng(-490,490),this.rng(-213,260),3910*(r.age/r.delay-.5)).multiplyScalar(s).applyQuaternion(i.q).add(i.p),this.burst(ot,this.rng(210,630)*s),r.next+=n?.158:.045)}}hurt(e,a,r=!1,i=e.p){if(!(!Ge(e)||this.time<e.grace)){if(e.guards?.some(Ge)){r&&(this.blocked=this.time+.74),this.burst(i,19,1);return}if(!r&&(e.guard||e.link)&&(a*=.16),!r&&e.convoy&&(a*=.27),e===this.pilot){if(this.end||this.time-this.lastHurt<.42)return;this.lastHurt=this.time,this.damage=.65;const n=wt(this.shield,a);this.shield-=n,a-=n}else r&&(this.hit=.22,this.streak++),e.side&&(e.type==="node"||e.type==="special")&&(r?e.breach=this.time+6:(!e.breach||this.time>e.breach)&&(a=Math.min(a*.16,Math.max(0,e.hp-e.maxHp*.55)))),e.airborne&&this.time<e.field&&(a*=.62),e.airborne&&this.rng()<.26&&(e.breakUntil=this.time+this.rng(.7,1.67));e.hp=Mt(0,e.hp-a),e.hp<=0?this.destroy(e,r):e!==this.pilot&&this.burst(i,e.airborne?9:r?25:13,1)}}select(){const e=this.pilot,a=e.p,r=ma.set(0,0,-1).applyQuaternion(e.q);let i=null,n=1/0;for(const s of this.bySide[1]){if(!s.side||!Ge(s))continue;tt.subVectors(s.p,a);const o=tt.dot(r);if(o<0||o>6900)continue;if(s.shell){if(!s.giant){const m=s.type==="node"?67:0;tt.y+=m;const v=tt.dot(r),p=s.radius*.5+Math.min(220,o*.075);if(tt.lengthSq()-v*v<p*p&&o<4180&&o*.74<n){i=s,n=o*.74;continue}}const d=ui(s,a,va.copy(r).multiplyScalar(Xe).add(s.velocity),1.65);d<1.65&&d*Xe<n&&(i=s,n=d*Xe);continue}const h=s===this.target&&s.airborne,l=(s.airborne?12:s.radius*.62)+(h?wt(405,o*.19):wt(290,o*.109)),c=(tt.lengthSq()-o*o)/(l*l);if(c>1||o>3740)continue;const f=c*980+o*.67-(h?461:s===this.target?166:0)-(s===this.priority?230:0);f<n&&(i=s,n=f)}this.target=i}pulse(e,a,r,i,n=!1){const s=e===this.pilot,o=this.pulses[s?this.fired%32:32+this.index++%(this.pulses.length-32)];o.last=this.time,o.zone=e.zone;const h=s?Xe:n?1510:ai;o.live=!0,o.p.copy(a),o.side=e.side,o.owner=e,o.player=s,o.age=0,o.large=n,o.stop=null;const l=ga.copy(i);if(!s&&r&&!r.giant){Si.subVectors(r.velocity,e.velocity);for(let f=0;f<2;f++)l.copy(i).addScaledVector(Si,a.distanceTo(l)/h)}if(!s){const f=l.distanceTo(a)*(n?.037:e.airborne?.023:.027);l.add(tt.set(this.rng(-f,f),this.rng(-f,f),this.rng(-f,f)))}o.velocity.subVectors(l,a).setLength(h).add(e.velocity),o.ttl=n?5.7:s?$o:1.54;for(const f of s||e.zone?.near?this.vessels:e.zone.hulls){if(f===e||!Ge(f)||!f.shell)continue;const d=ui(f,o.p,o.velocity,o.ttl);d<o.ttl&&(o.stop=f,o.ttl=d)}const c=ii(this.plan,o.p,o.velocity,o.ttl);return c<o.ttl&&(o.stop=null,o.ttl=c),o.force=s?24:n?19:e.airborne?4:6,o}release(){const e=this.pilot;this.next=this.time+.172,Do.set(this.fired++%2?5.07:-5.07,-.28,-2).applyQuaternion(e.q).add(e.p),ot.set(0,0,-1).applyQuaternion(e.q).add(Do),this.pulse(e,Do,null,ot),this.flash=.068}travel(e,a){const r=wt(e.ttl,a);let i=r,n=null;const s=(e.velocity.length()+630)*r,o=e.player?this.bySide[1]:ba(e.zone,1-e.side,this.tick,e.p,s),h=e.side&&e.zone.id&&e.zone.near;for(let l=0;l<o.length+h;l++){const c=o[l]??this.pilot;if(!Ge(c)||c.shell)continue;const f=c.radius*(c.airborne?e.player?1:.93:1),d=c.p.x-e.p.x,m=c.p.y-e.p.y,v=c.p.z-e.p.z;if(Math.abs(d)>f+s||Math.abs(m)>f+s||Math.abs(v)>f+s)continue;const p=e.velocity.x-c.velocity.x,u=e.velocity.y-c.velocity.y,x=e.velocity.z-c.velocity.z,g=Mt(0,wt(i,(d*p+m*u+v*x)/Mt(.1,p*p+u*u+x*x)));(d-g*p)**2+(m-g*u)**2+(v-g*x)**2<f*f&&(i=g,n=c)}if(e.p.addScaledVector(e.velocity,i),e.age+=i,e.ttl-=r,n||e.ttl<=0){e.live=!1;const l=n??e.stop;Ge(l)&&l.side!==e.side?this.hurt(l,l===this.pilot?e.force*1.41:e.force,e.player,e.p):e.stop&&this.burst(e.p,10,1)}}fight(e,a){this.flash=Mt(0,this.flash-e),this.hit=Mt(0,this.hit-e),this.damage=Mt(0,this.damage-e),this.respawn||(this.time-this.lastHurt>5&&(this.shield=wt(100,this.shield+e*7)),this.tick%5===0&&this.select(),!this.end&&a.firing&&this.time>=this.next&&this.release());for(const r of this.pulses)r.live&&(r.player?this.travel(r,e):r.last!==this.time&&r.zone.clock===this.time&&(this.travel(r,this.time-r.last),r.last=this.time));this.explosions(e)}}const te=G.clamp,he=(t,e)=>1-Math.exp(-t*e),xa=new _().setFromEuler(new vo(.274,-.455,.035,"YXZ")),zi=new _,Po=new _,it=y(),ke=y(),St=y(),de=y(),ya=314,wa=586,hs=964,Ma=1048;function t0(t,e,a){return e.throttleAxis&&(t.lever=te(t.lever+e.thrust*a*.86,0,1)),e.brake&&(t.lever=0),t.jet=!!(e.throttleAxis&&t.air>.146),t.airbrake=!!(t.jet&&(e.drift||e.brake)),t.drifting=!!(!t.jet&&e.drift&&!e.brake),e.throttleAxis&&(t.assist||t.defense)?t.lever:e.thrust}function o0(t,e,a,r,i){const n=Math.sin(a),s=Math.cos(a),o=(n*.98*G.smoothstep(r,60,290)+e.yaw*.185)*i,h=e.yaw*1.31-a;return t.set(e.pitch*1.46*i+n*o,s*o-e.x*.43*i,e.roll?e.roll*2.56:te(Math.atan2(Math.sin(h),Math.cos(h))*5.9,-3.4,3.4))}function Sa(t,e,a,r,i,n=!1){const s=Math.min(r*.43,i*.413),o=Math.hypot(e,a),h=Math.max(0,(o/s-.066)/.934),c=(n?.74*Math.tanh(h*(.39+.35*h)/.74):Math.min(1,h*(.39+.61*h)))/Math.max(.001,o);t.dx=e*c,t.dy=a*c}function ka(t,e,a,r,i){const n=Math.min(r*.42,i*.4),s=Math.hypot(e,a),o=te((s/n-.04)/.96,0,1),h=(.35*o+.65*o*o*(3-2*o))/Math.max(1,s);t.dx=e*h,t.dy=a*h}class fs{constructor(e){this.world=e,this.up=y(),this.position=y(),this.orientation=new _,this.velocity=y(),this.spin=y(),this.vector=y(),this.angular=y(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.defense=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(xa),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=this.lever=0,this.jet=this.airbrake=this.drifting=!1,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(e,a,r){this.world&&(a=this.world.drive(this,a,e));const{position:i,orientation:n,velocity:s,spin:o}=this,{pitch:h,yaw:l,roll:c,brake:f}=a,d=t0(this,a,e),m=this.jet?0:a.x,v=this.jet?0:a.y,p=a.boost&&!this.drifting&&!this.airbrake,u=this.guided?1:2;(m||v||d||h||l||c||p)&&(this.departed=!0,this.lens&&(m||v||d||p)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+e*20)),this.jolt*=Math.exp(-5*e);const x=p&&!f?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*e)+Math.max(0,x-this.boost)*e*15),this.boost+=(x-this.boost)*he(x?7.1:4.8,e);const g=1/(1+Math.max(0,s.length()/u-445)*49e-5);it.set(h*1.028*g,l*1.01*g,c*1.81*Math.sqrt(g));const b=a.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(b){const R=G.smoothstep(this.air,.009,.37);St.copy(this.up).applyQuaternion(Po.copy(n).invert());const V=R*G.smoothstep(Math.hypot(St.x,St.y),.12,.52),z=Math.atan2(St.x,St.y)-this.bank,A=this.bank+V*Math.atan2(Math.sin(z),Math.cos(z));!c&&V>0&&(this.bank=Math.atan2(Math.sin(A),Math.cos(A)));const E=(this.battle?1.45:1.1)*g*(1-.32*R),j=h*E+V*(1-G.smoothstep(Math.abs(h),0,.21))*te(St.z*1.16,-.57,.57),q=l*E,C=te(l*(1.57-.58*R)-m*(.47-.16*R),-1.49,1.49)-A,I=c?c*2.18:te(Math.atan2(Math.sin(C),Math.cos(C))*4.56,-2.86,2.86);it.set(Math.cos(this.bank)*j+Math.sin(this.bank)*q,Math.cos(this.bank)*q-Math.sin(this.bank)*j,I),this.jet&&o0(it,a,A,s.length(),g)}this.angular.subVectors(it,o).clampScalar(-1,1),o.lerp(it,he(f?13:8.85,e)),b&&!c?this.bank=te(this.bank+o.z*e,-Math.PI,Math.PI):this.bank=0;const w=o.length();if(w>1e-5&&(zi.setFromAxisAngle(it.copy(o).divideScalar(w),w*e),n.multiply(zi).normalize()),b){const R=Math.cos(o.z*e),V=Math.sin(o.z*e);o.set(R*o.x+V*o.y,R*o.y-V*o.x,o.z)}const S=p?1:this.airbrake?Math.min(d,.32):d,k=this.guided?157:this.battle?wa:ya;if(Po.copy(n).invert(),ke.copy(s).applyQuaternion(Po),de.set(m,v,-S).clampLength(0,1),f)de.copy(ke).multiplyScalar(-4.25).clampLength(0,179*u);else if(this.drifting)de.setScalar(0);else if(this.assist||this.guided){const R=this.battle?113+Math.min(490,1.29*Math.abs(ke.z)):u*65+Math.min(u*430,(this.guided?.62:1.07)*Math.abs(ke.z)),V=this.guided?0:e,z=2.24,A=(m*68-ke.x-o.y*ke.z*V)*z+o.y*ke.z,E=(v*68-ke.y+o.x*ke.z*V)*z-o.x*ke.z,j=Math.min(1,R/Math.max(.001,Math.hypot(A,E)));de.x=A*j,de.y=E*j,de.z=te((de.z*(S<0?92:k+(482*u-k+(this.guided?5480:4998)*this.travel)*this.boost)-ke.z)*1.28,-u*((this.battle?149:76)+115*this.boost+74*this.kick),u*(this.battle?131:76)+154*this.travel)}else de.x*=48,de.y*=48,de.z*=u*(61+125*this.boost+54*this.kick);this.vector.lerp(it.set(de.x/57,de.y/57,de.z/180).clampScalar(-1,1),he(13,e));const M=this.drifting?0:te(-de.z/(103*u)+Math.max(0,-ke.z)*.00182,0,1.24);this.throttle+=(M-this.throttle)*he(M>this.throttle?9.4:5.4,e),s.addScaledVector(de.applyQuaternion(n),e),this.world?.atmosphere(this,e);const L=this.guided?524+5610*this.travel:Ma+5086*this.travel;s.lengthSq()>L*L&&s.setLength(L),s.lengthSq()<1e-4&&s.setScalar(0),i.addScaledVector(s,e),this.range<2e4&&r?.(this),this.world?.contact(this)}}function ds(t,e,a){const r=new Set,i={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},n={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0,pointer:null},s=new eo,o=new eo;function h(){const{x:M,y:L}=o;n.pointer=M<0||L<0||M>=innerWidth||L>=innerHeight?null:s.set(2*M/innerWidth-1,1-2*L/innerHeight)}function l(M){if(M.pointerType==="touch"){n.pointer=null;return}o.set(M.clientX,M.clientY),h()}window.addEventListener("resize",()=>{n.pointer&&h()});const c=new eo;let f=0,d=0;const m=new eo;let v=!1;const p=M=>Number(r.has(M)),u=()=>{r.clear(),v=!1,f=d=0,Object.assign(n,{drag:!1,orbit:!1,dx:0,dy:0})},x={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyF:"regroup",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",M=>{M.ctrlKey||M.metaKey||M.altKey||M.target.tagName==="BUTTON"&&["Space","Enter"].includes(M.code)||((x[M.code]||M.code.startsWith("Arrow")||["Space","PageUp","PageDown"].includes(M.code))&&M.preventDefault(),!M.repeat&&(r.add(M.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","PageUp","PageDown","Space","ShiftLeft","ShiftRight"].includes(M.code)||M.code.startsWith("Arrow"))&&e("takeover"),x[M.code]&&e(x[M.code])))}),window.addEventListener("keyup",M=>r.delete(M.code)),window.addEventListener("blur",()=>{n.pointer=null,u()}),t.addEventListener("contextmenu",M=>M.preventDefault());const g=()=>{n.dx=n.dy=0};function b(M,L){a.defense?ka(n,M,L,innerWidth,innerHeight):Sa(n,M,L,innerWidth,innerHeight,a.battle)}t.addEventListener("pointerleave",()=>{n.drag||(n.pointer=null,g())}),t.addEventListener("pointerenter",M=>{l(M),v=!!M.relatedTarget?.closest?.("button,#panel"),v&&(m.set(M.clientX,M.clientY),g())}),t.addEventListener("pointerdown",M=>{!M.isPrimary&&M.pointerType!=="touch"||(v=!1,t.setPointerCapture(M.pointerId),l(M),n.orbit=M.button!==0||M.altKey,n.orbit||(e("takeover"),M.pointerType!=="touch"&&(b(M.clientX-innerWidth*.5,M.clientY-innerHeight*.5),r.add("Primary"))),n.orbit&&g(),n.drag=!0,c.set(M.clientX,M.clientY))}),t.addEventListener("pointermove",M=>{if(!n.drag&&M.pointerType==="touch"||n.drag&&!t.hasPointerCapture(M.pointerId))return;l(M);const L=M.clientX-c.x,R=M.clientY-c.y;if(n.orbit)n.yaw-=L*.0062,n.pitch=te(n.pitch-R*.0062,-1.48,1.48),c.set(M.clientX,M.clientY);else if(M.pointerType==="touch")n.dx=te(L/134,-1,1),n.dy=te(R/134,-1,1);else{const V=M.clientX-innerWidth*.5,z=M.clientY-innerHeight*.5;if(v){const A=Math.hypot(M.clientX-m.x,M.clientY-m.y);if(A<64){const E=G.smoothstep(A,7,64);b(V*E,z*E);return}}v=!1,b(V,z)}}),t.addEventListener("pointerup",()=>r.delete("Primary")),t.addEventListener("pointercancel",()=>{r.delete("Primary"),n.pointer=null,g()}),t.addEventListener("lostpointercapture",M=>{r.delete("Primary"),(n.orbit||M.pointerType==="touch")&&g(),n.drag=n.orbit=!1}),t.addEventListener("wheel",M=>{M.preventDefault(),n.zoom=te(n.zoom*Math.exp(M.deltaY*(n.zoom<.64?.00149:72e-5)),n.minZoom??(n.inspection?.035:.64),1.75)},{passive:!1});const w=document.querySelector("#pad"),S=M=>{const L=w.getBoundingClientRect();f=te((M.clientX-L.left-L.width/2)/37,-1,1),d=te((L.top+L.height/2-M.clientY)/37,-1,1),w.firstElementChild.style.transform="translate("+f*33+"px,"+-d*33+"px)"};w.addEventListener("pointerdown",M=>{e("takeover"),w.setPointerCapture(M.pointerId),S(M)}),w.addEventListener("pointermove",M=>{w.hasPointerCapture(M.pointerId)&&S(M)}),w.addEventListener("lostpointercapture",()=>{f=d=0,w.firstElementChild.style.transform="none"});for(const M of document.querySelectorAll("[data-hold]"))M.addEventListener("pointerdown",L=>{e("takeover"),M.setPointerCapture(L.pointerId),r.add(M.dataset.hold)}),M.addEventListener("lostpointercapture",()=>r.delete(M.dataset.hold));function k(M){const L=i;return L.pointer=n.orbit?null:n.pointer,L.coordinated=!0,L.firing=!!p("Primary"),L.throttleAxis=!0,L.x=p("KeyE")-p("KeyQ"),L.y=p("PageUp")-p("PageDown"),L.thrust=d||p("KeyW")-p("KeyS"),L.roll=-f||p("KeyA")-p("KeyD"),L.mouse=!(p("ArrowUp")||p("ArrowDown")||p("ArrowLeft")||p("ArrowRight")),L.pitch=p("ArrowUp")-p("ArrowDown")||-n.dy,L.yaw=p("ArrowLeft")-p("ArrowRight")||-n.dx,L.drift=!!(p("ShiftLeft")||p("ShiftRight")),L.boost=!!p("Space")&&!L.drift,L.brake=!!p("KeyX"),n.orbit||(n.yaw=Math.atan2(Math.sin(n.yaw),Math.cos(n.yaw))*Math.exp(-5*M),n.pitch*=Math.exp(-5*M)),L}return{read:k,look:n,reset:u,neutral:g}}const Ft=y(),io=y();function za(t,e,a){Ft.subVectors(e.p,t.p),e.type==="node"&&(Ft.y+=62),io.subVectors(e.velocity,t.velocity);const r=Xe**2-io.lengthSq(),i=Ft.dot(io),n=(i+Math.sqrt(Math.max(0,i*i+r*Ft.lengthSq())))/r;return a.copy(Ft).addScaledVector(io,n).add(t.p),n}const Fo=y(),Ti=y();function Ta(t,e,a,r,i,n){if(e.end||e.respawn)return;const s=e.pilot,o=e.target||e.priority,h=o?za(s,o,Fo):1/0,l=h<$o?Fo.distanceTo(s.p):1470;if(Ti.set(0,0,-Math.max(40,l)).applyQuaternion(s.q).add(s.p),!r(Ti))return;const c=a.x,f=a.y,d=o&&h<$o&&r(o===e.priority?e.marker:o.p),m=a.x,v=a.y;t.save(),t.lineWidth=1.45,t.shadowColor="#020407",t.shadowBlur=3;let p=!1;if(d&&m>-60&&m<i+60&&v>-60&&v<n+60){const u=Math.min(65,Math.max(10,o.radius*n*.98/Math.max(10,l)+3));t.strokeStyle=e.hit>0?"#fff6bc":"#ff9567",t.beginPath();for(const x of[-1,1])for(const g of[-1,1])t.moveTo(m+x*u*.54,v+g*u),t.lineTo(m+x*u,v+g*u),t.lineTo(m+x*u,v+g*u*.54);if(t.stroke(),!o.giant&&r(Fo)){const x=a.x-m,g=a.y-v,b=Math.hypot(x,g);p=Math.hypot(a.x-c,a.y-f)<Math.min(50,Math.max(3.4,n*o.radius/l));const w=p?"#a2ffcd":"#ffdda3";t.strokeStyle=w,b>u+12&&(t.globalAlpha=.66,t.setLineDash([3,3]),t.beginPath(),t.moveTo(m+x*u/b,v+g*u/b),t.lineTo(a.x-7*x/b,a.y-7*g/b),t.stroke(),t.setLineDash([]),t.globalAlpha=1),t.beginPath(),t.arc(a.x,a.y,6,0,Math.PI*2),t.stroke()}}t.strokeStyle=t.fillStyle=e.hit>0?"#ffefac":p?"#aeffd2":"#f2fbff",t.lineWidth=1.65,t.beginPath();for(const u of[-1,1])t.moveTo(c+31*u,f),t.lineTo(c+19*u,f),t.lineTo(c+15*u,f+4),t.moveTo(c+12*u,f),t.arc(c,f,12,u>0?0:Math.PI,u>0?-.99:Math.PI+.99,u>0);t.moveTo(c,f+9),t.lineTo(c,f+14),t.stroke(),t.beginPath(),t.arc(c,f,1.75,0,Math.PI*2),t.fill(),t.restore()}function Aa(t){const e=a=>a.reduce((r,i)=>r+ +!!i.death,0);if(t.stage===0){const a=t.relays.reduce((r,i)=>r+i.guards.length-e(i.guards),0);return[t.priority?.guard?"Hunt the guard flights":"Break the orbital screen","GUARDS   "+(6-a)+"/6     LANTERNS   "+e(t.relays)+"/2"]}return t.stage===1?[t.priority?"Intercept transports before they land":"Descend to the harbor","STOPPED   "+t.convoys.filter(a=>a.death&&!a.delivered).length+"/3     LANDED   "+t.landed+"/3"]:[t.end?"All relays offline":t.priority?.link?"Disable the linked sentry":"Strike the exposed relay","RELAYS   "+e(t.nodes)+"/3     JETS LAUNCHED   "+t.runwayLaunches]}function La(){const t=document.querySelector("#scope"),e=t.getContext("2d"),a=y(),r=y(),i=y(),n=[];return(s,o,h)=>{if(t.hidden=!s,!s||t.parentElement.hidden)return;const l=innerWidth,c=innerHeight,f=Math.min(1.6,devicePixelRatio);(t.width!==Math.round(l*f)||t.height!==Math.round(c*f))&&(t.width=Math.round(l*f),t.height=Math.round(c*f)),e.setTransform(f,0,0,f,0,0),e.clearRect(0,0,l,c);const d=b=>{a.copy(b).applyMatrix4(o.matrixWorld).applyMatrix4(h.matrixWorldInverse);const w=a.z<-.2;return a.applyMatrix4(h.projectionMatrix),a.set((a.x+1)*l*.5,(1-a.y)*c*.5,a.z),w},m=s.stage!=null,v=s.pilot;if(s.damage>0){const b=e.createRadialGradient(l*.5,c*.5,0,l*.5,c*.5,l*.55);b.addColorStop(0,"#ec431000"),b.addColorStop(1,"rgba(255,68,15,"+s.damage*.52+")"),e.fillStyle=b,e.fillRect(0,0,l,c)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,n.length=0;for(const b of s.craft)!b.side||b.death||b.waiting||m&&(b===s.target||b===s.priority)||(b.range=v.p.distanceTo(b.p),b.range<1680&&d(b.p)&&a.x>21&&a.x<l-21&&a.y>52&&a.y<c-68&&(b.x=a.x,b.y=a.y,n.push(b)));n.sort((b,w)=>b===s.target?-1:w===s.target?1:b.range-w.range);for(let b=0;b<Math.min(n.length,m?5:3);b++){const w=n[b],S=w.x,k=w.y,M=Math.min(42,Math.max(10,c*9/(25+w.range)));e.beginPath(),w===s.target?(e.strokeStyle=e.fillStyle=s.hit>0?"#fff5ca":"#ffac74",e.moveTo(S,k-M),e.lineTo(S+M,k),e.lineTo(S,k+M),e.lineTo(S-M,k),e.closePath(),e.fillText(Math.round(w.range)+" M",S,k+M+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(S-4,k-M-4),e.lineTo(S,k-M),e.lineTo(S+4,k-M-4)),e.stroke()}if(m){const b=s;Ta(e,b,a,d,l,c);const w=l<820,S=w?18:Math.max(26,Math.round(l*.026)),k=w?131:101,[M,L]=Aa(b);e.textAlign="left",e.fillStyle="#bbebff",e.fillRect(S,k-10,2,32),e.fillStyle="#f4f7ff",e.font="600 "+(w?12:14)+"px system-ui",e.fillText(M,S+12,k+1),e.font="600 "+(w?9:10)+"px Menlo, monospace",e.fillStyle="#caebfa",e.fillText(L,S+12,k+18);const R=b.target??b.priority;if(R&&!R.death&&!b.respawn&&R.p.distanceToSquared(v.p)<5300**2){const V=l/2,z=c-(w?152:73);e.fillStyle="#ffd6a7",e.textAlign="center";const A=R.guards?.some(E=>!E.death)?"   SHIELDED":!R.giant&&R.p.distanceToSquared(v.p)>2800**2?"   CLOSE TO 2.8 KM":"   "+Math.ceil(R.hp/R.maxHp*100)+"%";if(e.fillText(R.name.toUpperCase()+A,V,z-8),e.fillStyle="#060c12c7",e.fillRect(V-54,z,108,3),e.fillStyle=b.hit>0?"#fffce7":"#ffaf72",e.fillRect(V-54,z,108*R.hp/R.maxHp,3),R.airborne&&b.target===R&&!b.inBay){const E=r.subVectors(R.p,v.p).length(),j=i.subVectors(v.velocity,R.velocity).dot(r)/Math.max(E,1),q=Math.round(Math.abs(j)/5)*5,J=q<10?"STEADY":(j>0?"CLOSING ":"OPENING ")+q+" M/S";e.fillStyle="#e3edf3",e.fillText(Math.round(E)+" M   "+J,V,z+18)}}e.textAlign="center",e.font="600 11px Menlo, monospace"}const p=d(s.marker);if(!m||!(s.end||s.inBay||s.respawn))if(p&&a.x>36&&a.x<l-36&&a.y>61&&a.y<c-70){const b=a.x,w=a.y;if(m){const S=v.p.distanceTo(s.marker),k=S>1e3?(S/1e3).toFixed(1)+" KM":Math.round(S)+" M";e.fillStyle="#c2f2ff";const M=(s.priority?.name.toUpperCase()??"HARBOR")+"   "+k,L=e.measureText(M).width/2;e.fillText(M,Math.min(l-L-12,Math.max(b,L+12)),w-29)}e.strokeStyle="#9de7f5db",e.lineWidth=1.65,e.beginPath();for(const S of[-1,1])e.moveTo(b+21*S,w-6),e.lineTo(b+14*S,w),e.lineTo(b+21*S,w+6);e.stroke()}else{r.copy(s.marker).applyMatrix4(o.matrixWorld).applyMatrix4(h.matrixWorldInverse);const b=Math.atan2(-r.y,r.x);e.save(),e.translate(l*.5+Math.cos(b)*Math.min(c*.46,l*.39),c*.5+Math.sin(b)*c*.32),e.rotate(b),e.strokeStyle="#acecfd",e.lineWidth=2.2,e.beginPath();for(let w=0;w<2;w++)e.moveTo(-9+w*8,-7),e.lineTo(-1+w*8,0),e.lineTo(-9+w*8,7);e.stroke(),e.restore()}const u=s.respawn?(m?"HANGAR RESPAWN   ":"RELAUNCH  ")+Math.ceil(s.respawn):s.blocked>s.time?"SHIELDED  ·  FOLLOW THE BLUE MARKER":s.pullUp?"PULL UP":s.time-s.lastKill<.89?m?"TARGET DESTROYED":"INTERCEPT  +1":m&&s.align?"TURNING TO BEARING":m&&s.inBay?"GUNS FIXED FORWARD":"";u&&(e.fillStyle="#ffe6b7",e.fillText(u,l/2,c*.18));const x=l<700?87:34,g=l/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",g,x+1),e.fillText("HULL",g,x+17);for(const[b,w]of[s.shield,v.hp].entries())e.fillStyle="#111922c0",e.fillRect(g+35,x-5+b*16,87,4),e.fillStyle=b===1?"#eee1c9":"#93d7f3",e.fillRect(g+35,x-5+b*16,w*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(s.eliminations).padStart(2,"0"),g+136,x+10)}}const{lerp:ft,smoothstep:Ne}=G,ao=t=>Math.atan2(Math.sin(t),Math.cos(t)),It=y(),Va=y(),at=y(),Io=y(),Ai=y(),st=y(),Ra=new _,Li=new _,i0=.93;function Ea(t){const e=Ne(t,3200,16800)*(1-Ne(t,28400,39900));return(ft(536,1350,Ne(t,450,5100))+e*3020)*ft(1.49,1.65,Ne(t,8400,17400))}function go(t){return Ea(t)*i0}function Da(t){return 1.54/(1+Math.max(0,t-1020)*61e-5)}function Ca(t,e,a,r=go(t.altitude),i=1/i0){const{orientation:n,velocity:s,spin:o}=t,h=Ne(t.air,.052,.24),l=t0(t,a,e),c=t.jet,f=Number(a.boost&&!t.airbrake&&!t.drifting&&!a.brake);t.jolt*=Math.exp(-5*e),t.kick=t.kick*Math.exp(-5.6*e)+Math.max(0,f-t.boost)*e*15,t.boost+=(f-t.boost)*he(f?8:6,e);const d=s.length(),m=Da(d),v=m/1.54,{yaw:p,pitch:u,roll:x,x:g,y:b}=a;It.copy(t.up).applyQuaternion(Li.copy(n).invert());const w=h*Ne(Math.hypot(It.x,It.y),.1,.42),S=ao(t.bank+w*ao(Math.atan2(It.x,It.y)-t.bank)),k=Math.cos(S),M=Math.sin(S),L=te(p*(a.mouse?1.08:1.31)-g*.26,-1.35,1.35),R=x?x*3.15:te(ao(L-S)*5.9,-3.4,3.4),V=t.drifting?2.33*v:m,z=Ne(d,60,290);at.set((k*u+M*p)*V,(k*p-M*u)*V,R).lerp(o0(Va,a,S,d,v),h),t.angular.subVectors(at,o).clampScalar(-1,1);const A=ft(12.8,8.65,h);if(a.mouse){const U=Math.hypot(p,u),K=1-Ne(U,.01,.15),je=he(ft(A-4.7*Ne(U,.16,.66)*(1-.72*h),22,K),e);o.x+=(at.x-o.x)*je,o.y+=(at.y-o.y)*je;const we=x?at.z:te(at.z,-2.32,2.32);o.z+=(we-o.z)*he(x?A:10.35,e)}else o.lerp(at,he(A,e));const E=o.length();E>1e-6&&n.multiply(Ra.setFromAxisAngle(Ai.copy(o).divideScalar(E),E*e)).normalize(),t.bank=x&&!c?0:ao(S+o.z*e);const j=o.z*e*(1-h);o.set(Math.cos(j)*o.x+Math.sin(j)*o.y,Math.cos(j)*o.y-Math.sin(j)*o.x,o.z);const q=ft(l,i,t.boost),J=a.brake?0:t.airbrake?Math.min(.37,l)*r:r*q;if(!t.drifting){const U=a.brake?4.35:t.airbrake?2.2:f?3.48:d>J?2.78:2.21;st.set((1-h)*g*128,(1-h)*b*128,-J).applyQuaternion(n);const K=ft(d,st.length(),he(U,e));st.lengthSq()===0&&st.copy(s),st.setLength(K),s.lerp(st,he(ft(10.8,6.7,h),e)),s.dot(st)>0&&s.lengthSq()>.36*K*K&&s.setLength(K),c&&s.addScaledVector(t.up,-12.1*(1-z)*e),!c&&s.length()<.05&&J===0&&s.setScalar(0)}t.position.addScaledVector(s,e),t.world.contact(t);const C=s.length();t.drag=Math.max(0,(d-C)/e);const I=Math.min(1,Math.sqrt(t.air)*(C/4110)**3*4.2);t.heat+=(I-t.heat)*he(I>t.heat?1.65:.65,e);const Q=t.drifting||t.airbrake?0:te(.94*q+(C-d)/(e*1350),0,1.24);t.throttle+=(Q-t.throttle)*he(8,e),Io.copy(s).applyQuaternion(Li.copy(n).invert()),t.vector.lerp(Ai.set(Io.x/165,Io.y/145,(d-C)/(e*570)).clampScalar(-1,1),he(9,e))}const a0=[[-31351,114938,65257],[-9880,13600,2160],[-9480,11650,1305],[-9220,10250,670],[-8960,9300,313],[-8740,8510,151],[-8490,7770,121],[-7340,7410,124],[-6040,7040,139],[-4800,6410,108],[-4150,5500,87],[-3340,4800,103],[-2120,4160,152],[-1550,3260,110],[-1420,2070,81],[-930,1120,96],[-515,220,109],[-620,-890,133],[-1580,-1690,124],[-2830,-2500,158],[-3660,-3150,194],[-4560,-3780,176],[-5650,-4510,180],[-6010,-5460,260],[-6520,-6110,465],[-7650,-7110,1040],[-9030,-8620,2080],[-12300,-11400,5150],[-17200,-16100,8950]],s0=[...a0[0],0,0,0,0,-.21,2.4071,-.1107,.93,1.13,-.28];s0[1]+=lt;const Pa=6400,{clamp:Fa,lerp:jo,smoothstep:Ia}=G;function so(){return{p:y(),right:y(),up:y(),forward:y(),h:0}}function ja(t){const e=a0.map(([V,z,A])=>Ni(V,z+lt,A)),a=e[0],r=e[1];e.splice(1,0,...[.13,.35,.6,.78,.91,.955,.976].map(V=>y().lerpVectors(a,r,V)));const i=new _().setFromRotationMatrix(new N().lookAt(a,r,y().subVectors(a,Ot))),n=a.clone().addScaledVector(y(0,0,-1).applyQuaternion(i),Pa),s=(V,z,A)=>y(V,z,A).applyQuaternion(i).add(n),o=s(-4400,-500,17800),h=new si(e.at(-1),s(38300,40100,-151500),s(61200,60600,-144900),s(64300,33300,-122500)),l=new si(h.v3,h.v3.clone().lerp(h.v2,-1),s(54e3,1100,-68e3),s(46e3,19500,-32200));e.push(...h.getPoints(14).slice(1),...l.getPoints(13).slice(1),s(36500,17200,3500),s(32e3,13e3,23e3),s(24e3,7900,33e3),s(11200,3800,37e3),s(3e3,1e3,32e3),s(0,0,25500),s(0,0,15600));const c=new Pi(e,!0);c.arcLengthDivisions=16384;const f=c.getLength(),d=Math.ceil(f/10),m=f/d,v=i.clone().invert(),p=c.getSpacedPoints(d),u=p.map(V=>V.distanceTo(Ot)-_e),x=y().subVectors(Ot,n).applyQuaternion(v);for(const V of p)V.sub(n).applyQuaternion(v);const g=p.map((V,z)=>y().subVectors(p[Math.min(z+6,d)],p[Math.max(z-6,0)]).normalize()),b=y(),w=y(),S=ti(),k=[-1,1].map(V=>{const z=new Float32Array(d+1).fill(680);if(!t)return z;for(let A=0;A<=d;A++)if(!(u[A]>1600)){w.crossVectors(g[A],b.subVectors(p[A],x)).normalize();for(let E=116;E<=668;E+=12)if(b.copy(p[A]).addScaledVector(w,V*E).applyQuaternion(i).add(n),oi(b,S),S.height-Math.max(0,_i(t,S.x,S.y))<76){z[A]=Math.max(60,E-47);break}}for(let A=d;A>0;A--)z[A-1]=Math.min(z[A-1],z[A]+2.1);for(let A=0;A<d;A++)z[A+1]=Math.min(z[A+1],z[A]+1.6);return z});function M(V,z){const A=Fa(V%f/m,0,d),E=Math.min(d-1,Math.floor(A)),j=A-E;return z.h=jo(u[E],u[E+1],j),z.port=jo(k[0][E],k[0][E+1],j),z.starboard=jo(k[1][E],k[1][E+1],j),z.p.lerpVectors(p[E],p[E+1],j),z.forward.lerpVectors(g[E],g[E+1],j).normalize(),z.up.subVectors(z.p,x),z.right.crossVectors(z.forward,z.up).normalize(),z.up.crossVectors(z.right,z.forward),z}function L(V,z){return go(z)}const R=p.findIndex((V,z)=>z>0&&u[z]>1760&&u[z-1]<=1760)*m;return{rotation:i,inverse:v,origin:n,sample:M,speed:L,exit:R,finish:f,length:f,base:x,yard:o}}function qa(){const t=e0();for(const a of t){const r=Math.hypot(a.p.x,a.p.y),i=408+a.radius+Ia(-a.p.z,5800,10800)*470;r<i&&(a.p.x*=i/r,a.p.y*=i/r),a.p.z>2700&&(a.p.z=2700-(a.p.z-2700)*.76),a.transform.setPosition(a.p),a.inv.copy(a.transform).invert()}function e(a,r,i,n,s,o,h,l){const c=t[a];c.p.set(r,i,n),c.q.setFromEuler(new vo(o,s,h,"YXZ")),c.radius*=l/c.scale,c.scale=l,c.transform.compose(c.p,c.q,y().setScalar(l)),c.inv.copy(c.transform).invert()}return e(0,447,-420,1480,-.1,-.022,.115,2.4),e(7,-735,538,-210,-.074,-.21,.23,1.76),e(1,1191,-228,-1660,1.85,.16,.26,1.42),e(3,-956,112,-2160,2.95,.1,-.53,1.46),e(4,-107,-602,-3630,.454,-.106,.054,2.1),e(18,1350,1330,1110,.52,.305,-.291,1.03),e(55,2635,1140,1350,-2.13,.14,-.39,.96),t}const{sin:$,cos:jt}=Math,{lerp:nt,smoothstep:Ee,clamp:qt}=G,X=y(),qo=y(),Vi=y(),Ho=y(),Ri=y(),Oo=y(),Uo=new N,Ei=new _,Ha=new _,Oa=y(0,0,-1),Di=48;class Ua extends ua{constructor(e,a,r,i){super(a,i,!1),this.route=e,this.data=r.world.data,this.ground=ti(),this.column=e.sample(0,so()),this.pace=go(this.column.h),this.marker=e.sample(925,so()).p,this.preview=so(),this.offset=0,this.distance=0,this.lap=0,this.open=0,this.join(r),this.inheritMotion=!0,this.lead=632+77*$(1.17),this.point=so(),this.rng=be(958142),this.enemies=Di*2,this.phase="ORBITAL PURSUIT",this.complete=!1,this.split=0;for(let n=0;n<5;n++){const s=+(n<2),o=s?Di:n===2?6:10;for(let h=0;h<o;h++){const l=this.rng(0,ge),c=(h+this.rng(-.34,.34))/o,f={id:this.craft.length,group:n,side:s,slot:h,rank:c,phase:l,hp:3,death:0,p:y(),velocity:y(),q:new _,bank:0,dev:y(),dv:y(),avoid:y(),stream:y(),last:y(),sight:y(),depth:0,next:this.rng(.18,s?22:3.8),r:this.rng(.5,1.15)};this.craft.push(f),this.form(f,0),f.p.copy(f.stream),f.velocity.copy(this.point.forward).multiplyScalar(this.pace),f.q.setFromRotationMatrix(Uo.lookAt(X.setScalar(0),f.velocity,this.point.up))}}for(let n=0;n<14;n++){const s=a[n],o=this.burst(X.set(this.rng(-100,100),54,this.rng(-212,180)).applyMatrix4(s.transform),this.rng(39,124));o.age=this.rng(.1,1.44)}for(let n=0;n<5;n++)this.resolveSpacing();this.select()}join(e){const{p:a,forward:r,up:i}=this.column;this.pilot.p.copy(a),this.pilot.velocity.copy(r).multiplyScalar(this.pace),this.pilot.q.setFromRotationMatrix(Uo.lookAt(X.setScalar(0),r,i)),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.spin.setScalar(0),e.vector.setScalar(0),e.boost=e.kick=e.bank=0,e.drifting=e.airbrake=!1,e.lever=1,e.throttle=.9,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}form(e,a){const{rank:r,group:i,slot:n,phase:s}=e,o=this.high??1,h=.62+.38*o;let l,c,f;if(e.side){const w=i===0?-1:1,S=this.open*(.49+.51*o),k=a-3.65*r,M=k*.51+i*.59,L=(n%4-1.5)/1.5,R=n*2.39996+i*1.1+k*.41+$(k*.26+r*4),V=(.72+.28*$(r*Math.PI))*e.r,z=this.lead+w*(48+o*42)*$(.32*a+.88),A=Math.min(z-104,319+o*109);f=z+(1-2*r)*A+19*$(s+k),f+=(1-r)*(265+S*1520)+41*S*$(s+k*.35);const E=nt(.46,1.19,Ee(f,65,705)),j=$(M+.14)*102+$(5.7*r-.67*k)*56,q=w*(158+78*jt(k*.62+i*.57)+this.split*235),J=131*jt(R)*V+L*73+29*$(7*r+k*.53);l=E*(q*(1+S*.93)+j+J*(1+S*1.94)),c=E*(w*(73*$(k*.62+.97)+24)+42*$(M*1.36+2.4*r)+100*$(R)*V+34*$(s+.47*k)+this.split*w*97),c=c*(1+1.81*S)+E*(1-o)*(147+77*$(R*.67+s))}else if(i===2){const w=n%2?1:-1,S=Math.floor(n/2),k=Ee($(a*.43+n*1.78-1),.28,1)*Ee(a,1,6);l=w*(26+S*27+9*$(a*.81+S)+k*58),c=(S===2?-16:6)+$(a*.93+n*2.1)*7+k*27,f=20+S*49+9*$(a*.78+n*.35)+k*140}else{const w=i===3?-1:1,S=a-1.85*r+.6*i,k=1-Ee(a,1,9);l=h*w*(134+70*jt(S*.55)+48*$(4*r+S)+k*(220+120*r)+20*jt(s+S)),c=h*(w*(68*jt(S*.74)+88*k)+28*$(s+S*.68)+26),f=130+this.lead*.37-240*r+65*$(S*.67)+k*114}const d=this.route.sample(this.distance+f,this.point),m=Ee(d.h,140,600),v=this.open,p=nt(238,350,m)+v*nt(226,509,m),u=nt(Math.min(81,d.h-65),241+v*432,m);c=c<0?u*Math.tanh(c/u):p*Math.tanh(c/p);const x=l<0?d.port:d.starboard,g=nt(400,x+o*750,v),b=g*.73;Math.abs(l)>b&&(l=Math.sign(l)*(b+Math.tanh((Math.abs(l)-b)/(g-b))*(g-b))),e.stream.copy(d.p).addScaledVector(d.right,l).addScaledVector(d.up,c)}separate(e){const a=e.avoid.setScalar(0);for(const i of this.craft){if(e===i||i.death)continue;const n=e.p.distanceToSquared(i.p);if(e.depth>i.depth&&(e.side||!i.side)){const o=e.sight.distanceToSquared(i.sight);if(o<.095*.095){const h=Math.sqrt(o),l=qt(33/Math.max(100,i.depth),.042,.095);h<l&&a.addScaledVector(X.subVectors(e.sight,i.sight),260*(1-h/l)/Math.max(.004,h))}}if(n>6724)continue;const s=Math.max(.01,Math.sqrt(n));if(s<54){X.subVectors(e.p,i.p).divideScalar(s);const o=qt(Vi.subVectors(i.velocity,e.velocity).dot(X),0,138);a.addScaledVector(X,(54-s)*(8.1+.163*o))}e.group===i.group&&(a.addScaledVector(X.subVectors(i.dv,e.dv),.33),a.addScaledVector(X.subVectors(i.dev,e.dev),.41))}const r=e.p.distanceTo(this.pilot.p);r<28&&a.addScaledVector(X.subVectors(e.p,this.pilot.p),460/Math.max(r,.1)-460/28),a.clampLength(0,412)}move(e,a){if(e.death)return;(this.tick+e.id)%5===0&&this.separate(e),this.form(e,this.time);const r=this.point;if(e.dv.addScaledVector(e.avoid,a).addScaledVector(e.dev,-5.5*a).multiplyScalar(Math.exp(-5.65*a)),e.dev.addScaledVector(e.dv,a).clampLength(0,32),Ri.copy(e.p),e.p.copy(e.stream).add(e.dev),r.h<4e3){const s=oi(X.copy(e.p).applyQuaternion(this.route.rotation).add(this.route.origin),this.ground),o=_i(this.data,s.x,s.y),h=s.height-Math.max(0,o)-nt(29,51,Ee(o,-6,14));h<40&&e.p.addScaledVector(X.subVectors(e.p,this.route.base).normalize(),h<=-40?-h:(40-h)**2/160)}e.last.copy(e.velocity),e.velocity.subVectors(e.p,Ri).divideScalar(a),Ho.copy(e.velocity).addScaledVector(r.forward,Math.max(0,165-this.pace)).normalize();const i=X.subVectors(e.velocity,e.last).dot(r.right)/a,n=qt(.008*i+.16*$(1.72*this.time+e.phase),-1.26,1.26);e.bank+=(n-e.bank)*he(4.6,a),Ei.setFromRotationMatrix(Uo.lookAt(X.setScalar(0),Ho,r.up)).multiply(Ha.setFromAxisAngle(Oa,e.bank)),e.q.slerp(Ei,he(8.6,a)),this.time>e.next&&this.volley(e)}resolveSpacing(){for(const e of this.craft)if(!e.death)for(let a=-1;a<e.id;a++){const r=a<0?this.pilot:this.craft[a];if(r.death)continue;const i=e.p.distanceToSquared(r.p);if(i>=289)continue;const n=Math.sqrt(i);X.subVectors(e.p,r.p).multiplyScalar((17-n)/Math.max(.01,n*(a<0?1:2))),e.p.add(X),e.dev.add(X),a>=0&&(r.p.sub(X),r.dev.sub(X))}}volley(e){if(e.next=this.time+(e.side?this.rng(17,31):this.rng(1.26,3.2)),e.side&&e.rank<.53)return;let a=null,r=1e6;if(e.side&&this.rng()<.24&&e.depth<1450)a=this.pilot;else for(const s of this.craft){if(e.side===s.side||s.death)continue;qo.subVectors(s.p,e.p);const o=qo.length();if(o<50||o>1350)continue;const h=qo.dot(Ho)/o;if(!e.side&&h<.68)continue;const l=(o+(1-h)*390)*this.rng(.56,1.5);l<r&&(a=s,r=l)}if(!a)return;const i=e.p.distanceTo(a.p),n=e.side?22:27;Oo.copy(a.p).addScaledVector(Vi.subVectors(a.velocity,e.velocity),i/ai),Oo.add(X.set(this.rng(-n,n),this.rng(-n,n),this.rng(-n,n))),this.pulse(e.p,e.side,Oo,e,!1)}barrage(){this.distance<10500&&super.barrage()}impact(e,a){super.impact(e,a),a.side&&a.death&&this.enemies--}advance(e,a,r,i=null){if(this.complete)return;Ca(e,a,r);const{route:n,pilot:s,column:o}=this;s.p.subVectors(e.position,n.origin).applyQuaternion(n.inverse),s.velocity.copy(e.velocity).applyQuaternion(n.inverse),s.q.copy(e.orientation).premultiply(n.inverse);const h=go(o.h);this.pace+=(h-this.pace)*he(h<this.pace?2.78:2.21,a),this.distance+=this.pace*a,this.distance>=n.length&&(this.distance-=n.length,this.lap++),n.sample(this.distance,o);const l=o.h;this.high=Ee(l,590,4600),this.open=Ee(this.distance,15400,25900)*(1-Ee(this.distance,n.length-24e3,n.length-4500)),this.offset=s.p.distanceTo(o.p),this.lead=nt(499,632,this.high)+77*$(this.time*.76+1.17);const c=qt(this.pace*1.38,645,2200);this.pullUp=e.clearance<1500&&e.downrate>72&&e.clearance<105+e.downrate*2.27,this.jet=e.jet;const f=qt(X.subVectors(s.p,o.p).dot(o.forward),-310,850);this.marker.copy(n.sample(this.distance+c+f,this.preview).p),this.split=Ee(this.distance,n.exit-3100,n.exit)*(1-Ee(this.distance,n.exit,n.exit+5200)),this.phase=this.distance>n.length-28e3?"STATION FLYBY":this.distance>n.exit?l<17300?"CLIMB OUT":"RETURN TO STATION":this.split>0?"BREAKAWAY":l<650?"CANYON RUN":l<5500?"LOW APPROACH":l<29800?"ATMOSPHERIC ENTRY":l>=39900?"ORBITAL PURSUIT":"TRANSFER BURN";for(const d of this.craft)d.death||(d.depth=d.sight.subVectors(d.p,this.pilot.p).length(),d.sight.multiplyScalar(1/Math.max(1,d.depth)));super.step(a,r.firing,i),this.complete=!this.enemies}}function ps(t,e,a,r,i,n,s,o,h){const l=new _t,c=y(),f=y(),d=new _,m=La(),v=new b0;let p,u,x,g,b,w,S=!1;function k(){if(b??=ja(n.world.data),H0(n,s0),n.battle=!0,n.world.survey(n),c.copy(b.origin),l.quaternion.copy(b.rotation),!g){x=qa();const V=n.light.clone().applyQuaternion(b.inverse);g=la(l,e,a,r,i,x,V,o);const z=new N().makeRotationFromQuaternion(b.inverse);z.setPosition(y().subVectors(b.yard,c).applyQuaternion(b.inverse)),g.clearance.add(h,z),w=da(l,a.noise.value,x),t.add(l)}u=new Ua(b,x,n,g.clearance.obstruction),p=null,S=!0,l.visible=!0,document.body.classList.add("battle")}function M(V,z){const A=u.fired,E=u.eliminations,j=u.damage;let q=null;p&&z.pointer&&(v.setFromCamera(z.pointer,p),q=v.ray,n.range<26e3&&q.origin.sub(n.position),q.origin.applyQuaternion(b.inverse).add(u.pilot.p),q.direction.applyQuaternion(b.inverse)),u.advance(n,V,z,q),g.clearance.bounds.distanceToPoint(u.pilot.p)<140&&(u.pilot.jolt=0,g.clearance.contact(u.pilot),u.pilot.jolt&&(n.jolt=Math.max(u.pilot.jolt,n.jolt)),u.toWorld(n)),u.fired!==A&&s.event("pulse"),E!==u.eliminations&&s.event("break"),u.damage>j&&(n.jolt=.55,s.event("impact"))}function L(V){if(!n.battle){S&&(S=l.visible=!1,document.body.classList.remove("battle"),a.shared.flashLight.value.w=a.shared.ionLight.value.w=0,a.shared.occlusion.value=1,m(null));return}if(l.position.subVectors(c,n.position),l.updateMatrixWorld(),g.clearance.bounds.distanceToPoint(u.pilot.p)<140){const z=u.pilot.p;f.copy(V.position).applyQuaternion(b.inverse).add(z),g.clearance.clip(z,f),V.position.subVectors(f,z).applyQuaternion(l.quaternion),V.updateMatrixWorld()}p=V,g.update(u,V),w(u),m(u,l,V)}function R(){return n.battle&&f.copy(n.up).applyQuaternion(d.copy(n.orientation).invert()),n.battle?{battle:{time:u.time,phase:u.phase,distance:u.distance,lap:u.lap,remaining:u.enemies,complete:u.complete,throttle:n.lever,drift:n.drifting,jet:n.jet,airbrake:n.airbrake,separation:u.offset,boost:n.boost,eliminations:u.eliminations,fired:u.fired,hits:u.streak,shield:u.shield,hull:u.pilot.hp,lost:u.lost,ships:x.length,fighters:u.craft.filter(V=>!V.death).length,bank:Math.atan2(f.x,f.y),tally:u.tally.slice()}}:{}}return{start:k,step:M,update:L,stats:R,get readout(){return u}}}export{Ja as $,ls as A,t0 as B,he as C,cs as D,ns as E,La as F,rs as G,H0 as H,te as I,D0 as J,Ue as K,Ce as L,Gt as M,ze as N,bt as O,yo as P,fo as Q,li as R,q0 as S,ge as T,P0 as U,F0 as V,I0 as W,j0 as X,lt as Y,O0 as Z,as as _,ti as a,hs as a0,is as a1,os as a2,ts as a3,es as a4,Qa as a5,Ma as a6,Ot as a7,_o as a8,$t as a9,Xa as aa,xa as ab,Za as ac,$a as ad,Ga as ae,fs as af,Qi as ag,ds as ah,ps as ai,be as b,Bi as c,pe as d,Zt as e,Ni as f,Yi as g,Xi as h,Gi as i,ia as j,na as k,oi as l,U0 as m,Ya as n,_a as o,Ka as p,ss as q,_e as r,Ye as s,_i as t,Q0 as u,y as v,zo as w,ra as x,da as y,Ge as z};
