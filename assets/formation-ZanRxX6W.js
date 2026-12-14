import{f as Vo,C as Ie,M as X,cf as ao,cg as _,h as Ro,i as Pt,az as _t,k as Ct,ch as Zt,g as S0,u as k0,ap as z0,ar as A0,z as xt,a as L0,aU as T0,P as no,c5 as Kt,D as mt,ci as Vt,x as V0,ai as Jt,L as so,K as e0,av as ro,V as x0,cj as $,ck as Eo,O as Do,d as Fo,cl as Co,S as Io,cm as y0,cn as Rt,co,cp as Qt,cq as lo,F as Po,aM as jo,cr as qo,bD as Wo,bH as Uo,o as jt,cs as Oo}from"./three-core-BB1qrMnU.js";import"./three-renderer-BnEeWw1q.js";import{M as Ho}from"./spatial-index-C-jElJBQ.js";const de=2*Math.PI,x=(o=0,e=0,a=0)=>new Vo(o,e,a);function be(o){return(e=0,a=1)=>(o=Math.imul(1664525,o)+1013904223>>>0,e+(a-e)*o/4294967296)}const n0=new Map;function w0(o){return o.isColor?o:(n0.has(o)||n0.set(o,new Ie(o)),n0.get(o))}const It=(o,e)=>w0(o).clone().multiplyScalar(e),Bo=x(1,1,1),No=x(0,0,1),D0=o=>o.isQuaternion?o:new _().setFromEuler(new Zt(...o)),_o=x(),Ko=x(),ye=x(),He=x();class t0{constructor(e=1,a=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new X,this.tile=e,this.rand=be(a)}at(e,a,r,t,i){const s=this.m;this.m=s.clone().multiply(new X().compose(x(e,a,r),D0(t),Bo)),i(),this.m=s}face(e,a,r,t){const i=e[0],s=e[1],n=e[2],h=w0(a);ye.crossVectors(_o.subVectors(s,i),Ko.subVectors(n,i)).normalize();const l=Math.abs(ye.x),c=Math.abs(ye.y),d=Math.abs(ye.z),u=l>c&&l>d?"z":"x",p=c>l&&c>d?"z":"y";ye.transformDirection(this.m);const m=this.p.length/3,f=t?t[0]:this.rand(),g=t?t[1]:this.rand();for(let v=0;v<e.length;v++){const y=e[v];He.copy(y).applyMatrix4(this.m),this.p.push(He.x,He.y,He.z),this.n.push(ye.x,ye.y,ye.z),this.c.push(h.r,h.g,h.b),r?this.uv.push(...r[v]):this.uv.push(f+y[u]/this.tile,g+y[p]/this.tile),v>1&&this.idx.push(m,m+v-1,m+v)}}box(e,a,r,t,i,s,n,h){const l=e-t/2,c=e+t/2,d=a-i/2,u=a+i/2,p=r-s/2,m=r+s/2,f=x(l,d,p),g=x(c,d,p),v=x(l,u,p),y=x(c,u,p),w=x(l,d,m),M=x(c,d,m),S=x(l,u,m),b=x(c,u,m);if(h){const L=D0(h),R=x(e,a,r);for(const k of[f,g,v,y,w,M,S,b])k.sub(R).applyQuaternion(L).add(R)}this.blocks.push(this.p.length/3),this.face([f,v,y,g],n),this.face([w,M,b,S],n),this.face([S,b,y,v],n),this.face([f,g,M,w],n),this.face([f,w,S,v],n),this.face([g,y,b,M],n)}skin(e,a,r=!0){const t=e[0].length,i=Array.from({length:t},()=>[this.rand(),this.rand()]);for(let s=1;s<e.length;s++){const n=e[s],h=e[s-1];for(let l=0;l<t;l++){const c=(l+1)%t;this.face([h[l],h[c],n[c],n[l]],typeof a=="function"?a(s-1,l):a,null,i[l])}}r&&(this.face([...e[0]].reverse(),typeof a=="function"?a(0,-1):a),this.face(e.at(-1),typeof a=="function"?a(e.length-2,-1):a))}hull(e,a,r=!0){this.skin(e.map(([t,i,s,n,h=.28,l=0])=>{const c=Math.min((n-s)*.42,i*h),d=i*(1-h);return[x(l+i,s+c,t),x(l+i,n-c,t),x(l+d,n,t),x(l-d,n,t),x(l-i,n-c,t),x(l-i,s+c,t),x(l-d,s,t),x(l+d,s,t)]}),a,r)}surface(e,a,r=!0,t=!0,i=.64,s){const n=e[0].length,h=t?n:n-1,l=this.rand(),c=this.rand(),d=[],u=e.map((f,g)=>{let v=0;const y=[];for(let w=0;w<=h;w++){const M=f[w%n];w&&(v+=M.distanceTo(f[w-1]));const S=g?d[g-1][w][1]+M.distanceTo(e[g-1][w%n])/this.tile:c;y.push(s?s(g,w):[l+v/this.tile,S])}return d.push(y),f.map((w,M)=>{const S=f[(M+1)%n],b=f[(M+n-1)%n];return!t&&M===0?S.clone().sub(w).normalize():!t&&M===n-1?w.clone().sub(b).normalize():S.clone().sub(w).normalize().add(w.clone().sub(b).normalize()).normalize()})}),p=e.slice(1).map((f,g)=>f.map((v,y)=>v.clone().sub(e[g][y]).normalize())),m=(f,g,v,y)=>{const w=g%n,M=p[v][w],S=p[2*f-v-1]?.[w],b=S&&M.dot(S)>i?M.clone().add(S):M;return ye.crossVectors(u[f][w],b).transformDirection(this.m),He.copy(e[f][w]).applyMatrix4(this.m),this.p.push(He.x,He.y,He.z),this.n.push(ye.x,ye.y,ye.z),this.c.push(y.r,y.g,y.b),this.uv.push(...d[f][g]),this.p.length/3-1};for(let f=0;f<e.length-1;f++){let g,v,y;for(let w=0;w<h;w++){const M=typeof a=="function"?a(f,w):a;if(M===null){y=null;continue}const S=w0(M);y!==S&&(g=m(f,w,f,S),v=m(f+1,w,f,S));const b=m(f,w+1,f,S),L=m(f+1,w+1,f,S);this.idx.push(g,b,L,g,L,v),y=S,g=b,v=L}}r&&t&&(this.face(e[0].slice().reverse(),typeof a=="function"?a(0,-1):a),this.face(e.at(-1),typeof a=="function"?a(e.length-2,-1):a))}fair(e,a,r=.64,t=24,i=2,s=!0){const n=e.map(([u,p,m,f,g,v=0])=>[u,p,m,f,v]),h=u=>Math.sign(u)*Math.pow(Math.abs(u)<1e-8?0:Math.abs(u),r),l=(u,p)=>(n[u+1][p]-n[u][p])/(n[u+1][0]-n[u][0]),c=(u,p)=>{if(u===0)return l(0,p);if(u===n.length-1)return l(u-1,p);const m=l(u-1,p),f=l(u,p);return m*f>0?2*m*f/(m+f):0},d=[];for(let u=0;u<n.length-1;u++){const p=n[u],m=n[u+1];for(let f=0;f<i+(u===n.length-2?1:0);f++){const g=f/i,v=g*g*(3-2*g),y=g*(1-g)*(m[0]-p[0]),[w,M,S,b,L]=p.map((R,k)=>R+(m[k]-R)*v+y*((1-g)*c(u,k)-g*c(u+1,k)));d.push(Array.from({length:t},(R,k)=>{const A=de*k/t;return x(L+M*h(Math.cos(A)),(S+b+(b-S)*h(Math.sin(A)))*.5,w)}))}}this.surface(d,typeof a=="function"?(u,p)=>a(Math.floor(u/i),p<0?-1:Math.round((p+.5)*8/t)%8):a,s)}barrel(e,a,r,t,i=32,s=!1){this.surface(r.map(([n,h,l=h])=>Array.from({length:i},(c,d)=>{const u=de*d/i;return x(e+h*Math.cos(u),a+l*Math.sin(u),n)})),t,s,!0,.9)}hose(e,a,r,t=6,i=e.length*2){const s=new ao(e.map(l=>x(...l))),n=s.computeFrenetFrames(i,!1),h=s.getSpacedPoints(i).map((l,c)=>Array.from({length:t},(d,u)=>{const p=de*u/t;return l.clone().addScaledVector(n.normals[c],a*Math.cos(p)).addScaledVector(n.binormals[c],a*Math.sin(p))}));this.surface(h,r,!1)}lathe(e,a,r,t,i=16,s=!0){this.skin(r.map(([n,h,l=h])=>Array.from({length:i},(c,d)=>{const u=(d+.5)*de/i;return x(e+h*Math.cos(u),a+l*Math.sin(u),n)})),t,s)}tube(e,a,r,t,i,s,n=12,h){h?this.at(e,a,r,h,()=>this.lathe(0,0,[[-i/2,t],[i/2,t]],s,n)):this.lathe(e,a,[[r-i/2,t],[r+i/2,t]],s,n)}beam(e,a,r,t,i=r,s=4){const n=x(...e),h=x(...a),l=n.clone().lerp(h,.5),c=n.distanceTo(h),d=new _().setFromUnitVectors(No,h.sub(n).normalize());this.at(...l.toArray(),d,()=>{s===4?this.box(0,0,0,r,i,c,t):this.tube(0,0,0,r/2,c,t,s)})}plate(e,a,r,t,i=0){let s=0,n=0,h=0;for(let c=0;c<e.length;c++){const[d,u]=e[c],[p,m]=e[(c+1)%e.length];s+=d,n+=u,h+=d*m-u*p}s/=e.length,n/=e.length,h>0&&(e=e.slice().reverse());const l=(c,d=0)=>e.map(([u,p])=>x(u+(s-u)*d,c,p+(n-p)*d));i?this.skin([l(a,i),l(a+(r-a)*.28),l(r-(r-a)*.28),l(r,i)],t):this.skin([l(a),l(r)],t)}coat(e,a=1){const r=this.p.length/3;e(),this.coatings??=[],this.coatings.push([r,this.p.length/3,a])}mesh(e,a,r=!0){if(!this.idx.length)return;const t=new Ro;if(t.setAttribute("position",new Pt(this.p,3)),a.userData.unlit||t.setAttribute("normal",new Pt(this.n,3)),t.setAttribute("color",new Pt(this.c,3)),this.coatings){const s=new Uint8Array(this.p.length/3);for(const[n,h,l]of this.coatings)s.fill(Math.round(l*255),n,h);t.setAttribute("coating",new _t(s,1,!0))}if(a.userData.unlit||t.setAttribute("uv",new Pt(this.uv,2)),this.blocks.length&&a.isShaderMaterial){const s=new Float32Array(4*this.p.length/3),n=(h,l)=>.5*x().fromArray(this.p,3*h).distanceTo(x().fromArray(this.p,3*l));for(const h of this.blocks)for(let l=h;l<h+24;l+=4){const c=n(l,l+1),d=n(l,l+3),u=Math.max(1e-4,Math.min(c*.36,d*.36,.0035*this.tile)),p=c/u,m=d/u;s.set([-p,-m,p,m,p,-m,p,m,p,m,p,m,-p,m,p,m],l*4)}t.setAttribute("seams",new _t(s,4))}t.setIndex(this.idx);const i=new Ct(t,a);return i.castShadow=r,t.computeBoundingSphere(),e.add(i),i}}function oa(...o){return(e,a,r,t,i)=>{const s=n=>n===o.length?i():o[n].at(e,a,r,t,()=>s(n+1));s(0)}}const et={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function Qo(o){const e=x(-.287,1.578,-3.193),a={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new X},readingClip:{value:new X},readingDepth:{value:null}};function r(i,s,n){const l=new S0(1280,1280,k0);l.compareFunction=o?z0:A0,l.minFilter=l.magFilter=xt;const c=new L0(1280,1280,{depthTexture:l,format:T0}),d=new no(105,1,.09,2.32);d.position.copy(e),d.lookAt(0,.893,-3.934),d.updateMatrixWorld();const u=new Kt({colorWrite:!1,side:mt}),p=new Vt;for(const f of[...s,n])p.add(new Ct(f.geometry,u));const m=i.getRenderTarget();i.setRenderTarget(c),i.clear(),i.render(p,d),i.setRenderTarget(m),a.readingClip.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),a.readingDepth.value=l,u.dispose()}function t(i,s){a.reading.value=s,i.updateMatrix(),a.seatFromWorld.value.copy(i.matrix).invert()}return{prepare:r,follow:t,uniforms:a}}const Yo=`
  uniform mat4 readingClip,seatFromWorld;
  uniform vec3 bulb;
  uniform float reading;
  uniform sampler2DShadow readingDepth;
`,$o=`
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
`;function Go(){const o=document.createElement("canvas"),e=1024,a=be(29471);o.width=o.height=e;const r=o.getContext("2d"),t=(c,d,u,p,m,f,g=130,v=0)=>{if(r.fillStyle="rgb("+m+","+f+","+g+")",!v)return r.fillRect(c,d,u,p);r.beginPath(),r.roundRect(c,d,u,p,v),r.fill()},i=(c,d)=>{t(c-3,d-3,6,6,54,68,145,3),t(c-2,d-2,4,4,112,199,94,2),t(c-1,d-1,2,2,88,71,188,1)},s=(c,d,u,p)=>{t(c-1,d-2,u+2,p+4,87,107,112,5),t(c,d,u,p,111,201,140,4),t(c+2,d+2,u-4,p-4,132,241,91,3)};t(0,0,e,e,36,21,179);for(let c=0;c<2;c++)for(let d=0;d<4;d++){const u=d*256,p=c*512;t(u+1,p+2,254,508,60,136,119,3),t(u+3,p+5,250,502,91,203,102,6);const m=Math.floor(a(101,173));for(let f=0;f<2;f++)t(u+12+f*111,p+20,107,468,92,Math.floor(a(170,211)),m,6);s(u+117,p+19,9,473),s(u+14,p+16,9,479),s(u+217,p+16,9,474);for(const f of[48,98,391,462])s(u+12,p+f,214,10);t(u+229,p+8,19,490,82,174,152,4);for(let f=14;f<502;f+=36)for(let g of[8,239])i(u+g,p+f);for(let f=22;f<220;f+=28)for(let g of[10,502])i(u+f,p+g);(d+c)%3!==2&&(t(u+46,p+65,57,21,63,21,185,2),t(u+49,p+67,51,15,67,59,127),t(u+52,p+70,44,3,65,146));for(let f=0;f<4;f++){const g=u+(f%2?205:38),v=p+(f>1?373:134);t(g-5,v-5,10,10,65,27,115,5),i(g,v)}if(d===2||c===0)for(let f=0;f<13;f++)t(u+41+5*f,p+411,3,a(7,23),89,65,154)}const n=r.getImageData(0,0,e,e).data,h=new Uint8ClampedArray(n.length);for(let c=0;c<e;c++)for(let d=0;d<e;d++){const u=4*(d+e*c),p=n[4*((d+1023)%e+e*c)]-n[4*((d+1)%e+e*c)],m=n[4*(d+e*((c+1023)%e))]-n[4*(d+e*((c+1)%e))];h[u]=128+p*1.93,h[u+1]=128+m*1.93,h[u+2]=n[u+1],h[u+3]=n[u+2]+.63*(Math.abs(p)+Math.abs(m))}const l=new V0(new Uint8Array(h.buffer),e,e);return l.generateMipmaps=!0,l.wrapS=l.wrapT=Jt,l.minFilter=so,l.magFilter=xt,l.anisotropy=4,l.needsUpdate=!0,l}function ia(o,e,a,r,t,i,s=16){const n=s*5,h=Array.from({length:2*i+1},(c,d)=>{const u=a+(r-a)*d/(2*i);return Array.from({length:n},(p,m)=>{const f=m*de/n,g=e+.009*(d%2)-.005*(m%5===0);return x(Math.cos(f)*g,Math.sin(f)*g,u)})}),l=Array.from({length:i*s},(c,d)=>It(t,.952+.065*Math.cos(152*d)));o.surface(h,(c,d)=>l[Math.floor(c/2)*s+Math.floor(d/5)],!1,!0,.64,(c,d)=>[d/20,c/4])}function aa(o,e,a,r,t,i,s=!1,n=1){const h=new Ie(n,s?1:0,e*.819),l=40,c=(u,p)=>{const m=[],f=[];for(let g=0;g<l;g++){const v=Math.cos(de*g/l)*u,y=Math.sin(de*g/l)*u;f.push(x(e+t*v,a+t*y,r-i*p)),m.push([v,y])}return{points:f,uv:m}};let d=c(1,0);for(const[u,p]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const m=c(u,p);for(let f=0;f<l;f++){const g=(f+1)%l;o.face([d.points[f],d.points[g],m.points[g],m.points[f]],h,[d.uv[f],d.uv[g],m.uv[g],m.uv[f]])}d=m}o.face(d.points,h,d.uv)}function Xo(o,e){return new e0({uniforms:{noise:{value:o},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const Ke=x(.236,.204,-1).normalize(),Et=x(.27,-.7,-.66).normalize(),M0=Ke.dot(Et)+.014;function ho(o,e){const a=new V0(o,e,e);return a.wrapS=a.wrapT=Jt,a.generateMipmaps=!0,a.minFilter=Eo,a.magFilter=xt,a.needsUpdate=!0,a}function na(){const o=be(1649),e=512,a=new Uint8Array(e*e*4);for(let r=0;r<4;r++){let t=1,i=0;const s=new Float32Array(e*e);for(let n=r===3?64:8;n<=e;n*=2){const h=Float32Array.from({length:n*n},()=>o());for(let l=0,c=0;l<e;l++){const d=l*n/e,u=Math.floor(d),p=(u+1)%n*n,m=d-u,f=m*m*(3-2*m);for(let g=0;g<e;g++,c++){const v=g*n/e,y=Math.floor(v),w=(y+1)%n,M=v-y,S=M*M*(3-2*M);s[c]+=t*((1-f)*(h[y+u*n]*(1-S)+h[w+u*n]*S)+f*(h[y+p]*(1-S)+h[w+p]*S))}}i+=t,t*=r===3?.91:.62}for(let n=0;n<s.length;n++)a[4*n+r]=Math.min(255,Math.max(0,128+400*(s[n]/i-.5)))}return ho(a,e)}function Zo(){const e=document.createElement("canvas");e.width=e.height=1536;const a=e.getContext("2d",{willReadFrequently:!0}),r=be(901);function t(l,c,d,u,p){a.fillStyle="rgb("+p+","+p+","+p+")",a.fillRect(l,c,d,u)}t(0,0,1536,1536,52);function i(l,c,d,u){if(d>335||u>390||d*u>36e3||d*u>13e3&&r()<.33){if(d>u*r(.7,1.3)){let m=Math.floor(d*r(.33,.67));i(l,c,m,u),i(l+m,c,d-m,u)}else{let m=Math.floor(u*r(.32,.66));i(l,c,d,m),i(l,c+m,d,u-m)}return}const p=r(171,234);if(t(l+2,c+2,d-3,u-3,247),t(l+3,c+3,d-4,u-4,p),r()<.55){const m=r()>.5?5:d-7;for(let f=7;f<u-4;f+=r(16,37))t(l+m,c+f,2,3,78),t(l+m,c+f+2,2,1,255)}if(r()<.27&&u>64&&d>47){let m=l+r(7,d-41),f=c+r(8,u-49);if(t(m,f,32,41,106),t(m+2,f+2,28,37,p),r()<.56)for(let g=4;g<36;g+=4)t(m+4,f+g,24,2,41);else t(m+4,f+5,14,3,75),t(m+4,f+10,6,2,84)}if(r()<.44){let m=l+r(4,d-20),f=c+r(4,u-23);t(m,f,13,4,60);for(let g=0;g<5;g++)t(m,f+7+g*2,r(6,18),.8,90)}for(let m=0;m<6;m++)t(l+r(4,d-5),c+r(5,u-5),r(.5,4),r(4,22),p*r(.8,1.1))}i(0,0,1536,1536);for(let l=0;l<6200;l++){const c=r(0,1536),d=r(0,1536),u=r(1,36);a.strokeStyle=r()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",a.lineWidth=r(.45,1.4),a.beginPath(),a.moveTo(c,d),a.lineTo(c+r(-.32,.32)*u,d+u),a.stroke()}const s=a.getImageData(0,0,1536,1536).data,n=new Uint8Array(s.length);for(let l=0,c=0;l<1536;l++)for(let d=0;d<1536;d++,c+=4){const u=s[c],p=r(-1,1),m=s[d>0?c-4:c+4*1536-4]-s[d<1535?c+4:c-4*1536+4],f=s[l>0?c-4*1536:c+s.length-4*1536]-s[l<1535?c+4*1536:c-s.length+4*1536];n[c]=128+m*.337+p*4.5,n[c+1]=128+f*.337+p*4.5,n[c+2]=Math.min(255,Math.max(0,u+p*19)),n[c+3]=Math.min(255,(Math.abs(m)+Math.abs(f))*r(.08,1.15)+(r()<.007?173:0))}const h=ho(n,1536);return h.anisotropy=4,h}function _e(o,e,a,r){const t=new S0(o,o,k0);t.compareFunction=r?z0:A0,t.minFilter=t.magFilter=xt;const i=new L0(o,o,{depthTexture:t,format:T0}),s=new Do(-e,e,e,-e,.1,a),n=new X,h=new Kt({colorWrite:!1,side:Fo});function l(c,d,u,p=Ke){s.position.copy(u).addScaledVector(p,a*.5),s.lookAt(u),s.updateMatrixWorld();const m=[];d.traverseVisible(f=>{!f.isMesh&&!f.isPoints&&!f.isSprite||(m.push([f,f.material]),f.castShadow?f.material=h:f.visible=!1)}),c.setRenderTarget(i),c.clear(),c.render(d,s),n.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),c.setRenderTarget(null);for(const[f,g]of m)f.visible=!0,f.material=g}return{map:t,matrix:n,draw:l}}const fo=`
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
`,Jo=`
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
`,ei=`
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
  ${Yo}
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

${fo}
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
      ${$o}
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
`;function sa(o,e=4096,a=!1,r,t){const i=_e(2048,87,390,a),s=_e(1792,12.8,365,a),n=_e(e,2330,10500,a),h=_e(1024,11.5,44,a),l=_e(1024,1.45,28,a),c={value:l.map},d={value:l.matrix},u=x(),p=new _,m=_e(512,11.5,44,a),f=x(-283,229,-401),g=x(),v=new _,y=new _,w=(z,E,re)=>{E.updateMatrix(),T.shipAxes.value.setFromMatrix4(E.matrix);const G=E.position,ze=(Q,xe,yt,i0)=>{const wt=E.quaternion;if(!Q.offset||Q.interior!==re||yt.angleTo(wt)>i0||Q.light.dot(xe)<.99997)Q.interior=re,Q===l&&u.set(0,1.165,-3.48).applyQuaternion(wt).add(G),Q.draw(z,E,Q===l?u:G,xe),Q.offset??=new X,Q.offset.copy(Q.matrix).multiply(new X().makeTranslation(G.x,G.y,G.z)),yt.copy(wt),Q.light=xe.clone();else{Q.matrix.copy(Q.offset);const lt=Q.matrix.elements;for(let Oe=0;Oe<3;Oe++)lt[12+Oe]-=lt[Oe]*G.x+lt[Oe+4]*G.y+lt[Oe+8]*G.z}};ze(h,Ke,v,.0014),re&&ze(l,Ke,p,85e-5),c.value=re?l.map:h.map,d.value=re?l.matrix:h.matrix,g.subVectors(f,G),g.lengthSq()<126e4&&ze(m,g.normalize(),y,.0031)};for(const z of[r,t])z.wrapS=z.wrapT=Jt,z.anisotropy=4;const M=Zo(),S={value:null},b={value:x()},L={value:x()},R={value:Et.clone()},k={value:1},A=Qo(a),T={...A.uniforms,flashLight:{value:new x0(0,0,0,0)},ionLight:{value:new x0(0,0,0,0)},occlusion:{value:1},origin:{value:x()},solarTint:{value:x(1,1,1)},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new ro},airborne:{value:0},patina:{value:r},alloy:{value:t},workbench:{value:s.map},benchProj:{value:s.matrix},platform:{value:i.map},platformProj:{value:i.matrix},passage:L,yardSunlight:k,power:b,probe:S,sun:{value:Ke},planet:R,dockLamp:{value:f},lampMap:{value:m.map},lampProj:{value:m.matrix},noise:{value:o},plate:{value:M},distant:{value:n.map},yardProj:{value:n.matrix},localMap:{value:h.map},heroProj:{value:h.matrix}};function V(z,E,re,G=!1,ze=null){const Q={};G&&(Q.HERO=1),ze&&(Q.EMBLEM=1);const xe=new e0({uniforms:{...T,visibility:{value:1},rough:{value:z},metal:{value:E},pattern:{value:re},insignia:{value:ze}},vertexShader:Jo,fragmentShader:ei,vertexColors:!0,defines:Q,polygonOffset:!!ze,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return xe.defaultAttributeValues.aperture=[.5,1,.5,.37],xe.defaultAttributeValues.cover=[0],xe.defaultAttributeValues.coating=[0],xe.defaultAttributeValues.electric=[0,0,0],xe.defaultAttributeValues.seams=[0,0,0,0],xe}const B=V(.234,.56,.118),q=V(.372,.343,.177);B.defines.CELLS=q.defines.FOIL=1;const O=V(.241,.932,0);O.defines.SHIELDS=1,O.uniforms.pressed={value:Go()},O.uniforms.labEnvironment={value:null},O.uniforms.reflected={value:0};const me=V(.51,.45,.11,!0),C=V(.68,.16,.07,!0),F=V(.792,.015,0,!0);F.defines.FABRIC=1;function j(z){return z.defines.CABIN=1,z.uniforms.localMap=c,z.uniforms.heroProj=d,z}for(const z of[F,me,C])j(z);const N=j(V(.44,.1,0,!0));N.defines.HELMET=1;const ee=j(V(.49,.21,0,!0));ee.defines.SWITCHGEAR=1;function ct(z,E){const G=new S0(2688,896,k0);G.compareFunction=a?z0:A0,G.minFilter=G.magFilter=xt;const ze=new L0(896*3,896,{depthTexture:G,format:T0}),Q=[x(-.744,1.371,-3.711),x(.458,1.17,-3.382),x(.668,1.007,-2.881)],xe=[x(-.67,.905,-3.32),x(.664,.905,-3.323),x(.67,.905,-3.029)],yt=new Kt({colorWrite:!1,side:mt}),i0=new Ct(E.geometry,yt),wt=z.getRenderTarget(),lt=z.autoClear;z.autoClear=!1,z.setRenderTarget(ze),z.clear();const Oe=Q.map((To,a0)=>{const Qe=new no([73,91,106][a0],1,.046,.98);return Qe.position.copy(To),Qe.up.set(0,0,-1),Qe.lookAt(xe[a0]),Qe.updateMatrixWorld(),ze.viewport.set(896*a0,0,896,896),z.setRenderTarget(ze),z.render(i0,Qe),new X().multiplyMatrices(Qe.projectionMatrix,Qe.matrixWorldInverse)});yt.dispose(),z.autoClear=lt,z.setRenderTarget(wt),Object.assign(ee.uniforms,{rackDepth:{value:G},emitters:{value:Q},shade:{value:Oe}})}const De=V(.126,0,0,!0);De.uniforms.pitting={value:null},De.defines.ACRYLIC=1,De.transparent=!0,De.depthWrite=!1,De.premultipliedAlpha=!0;const I=V(.16,.45,0,!0);I.uniforms.cabinFrame={value:new X},I.uniforms.surround={value:null},I.uniforms.scuffs={value:null},I.defines.VISOR=1;const D=V(.344,.694,.61,!0);D.defines.BELL=1;const he=new Kt({vertexColors:!0,side:mt});return he.userData.unlit=!0,{setMeter(z){T.skyBeam.value=z},setAir(z){z.battle?T.solarTint.value.set(1.18,.835,.54):T.solarTint.value.setScalar(1),T.airborne.value=1-$.smoothstep(z.altitude,17400,24500),z.range>=26e3?T.origin.value.copy(z.position):T.origin.value.setScalar(0),R.value.copy(z.up).negate(),k.value=$.smoothstep(M0-Ke.dot(Et),-.006,.006);const E=Ke.dot(z.up)+Math.sqrt(1-1/(1+z.altitude/500658)**2);L.value.set(z.range>=26e3?1:0,$.smoothstep(E,-.023,.009),z.heat)},setProbe:(z,E)=>{T.skyDiffuse.value=E,S.value=z},yard:n,lab:i,bench:s,probe:S,noise:T.noise,shared:T,project:w,cells:B,shields:O,foil:q,deck:C,inserts:ee,railLight:ct,reading:A,trim:me,helmet:N,suit:F,bell:D,power:b,arc:Xo(o,b),lights:he,hull:V(.46,.42,1),rail:V(.43,.58,.64),enamel:V(.4,.32,1,!0),iron:V(.36,.68,.76,!0),rubber:V(.62,.18,.29,!0),glass:De,visor:I,label:(z,E)=>V(.56,.2,0,E,z)}}function ra(o,e,a){const r=document.createElement("canvas");r.width=o,r.height=e;const t=r.getContext("2d");a(t,o,e);const i=new Co(r);return i.anisotropy=4,i.colorSpace=Io,i}function ca(o,e,a,r,t,i,s,n=!1){const h=new t0,l=x(...a),c=x(...r).multiplyScalar(.5),d=x(...t).multiplyScalar(.5),u=(p,m)=>l.clone().addScaledVector(c,p).addScaledVector(d,m);h.face([u(-1,-1),u(1,-1),u(1,1),u(-1,1)],s,[[0,0],[1,0],[1,1],[0,1]]),h.mesh(o,e.label(i,n),!1)}const Yt=98304,Ue=Yt*16/Math.PI,ti=Ue*(1/Math.sqrt(1-M0*M0)-1),At=Et.clone().multiplyScalar(Ue+ti),gt=Et.clone().negate(),$t=Ke.clone().projectOnPlane(gt).normalize().applyAxisAngle(gt,.117),uo=x().crossVectors($t,gt),Ee=4096,Dt=3072,Me={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},ht={west:-45800,north:471500,step:10,blend:320},{clamp:oi}=$,Pe=(o,e,a)=>$.smoothstep(a,o,e),qe=Math.sin,st=Math.cos,F0=Math.PI/Yt;function la(o){const e=new Int16Array(o),a=Ee*Dt,r=Me.width*Me.height;if(e.length!==a+2*r)throw Error("Incomplete planet relief");for(let t=a;t<e.length;t+=r)for(let i=t+Ee;i<t+r;i++)e[i]+=e[i-Ee];for(let t=0;t<Dt+2*Me.height;t++){let i=0;for(let s=t*Ee;s<(t+1)*Ee;s++)e[s]=i+=e[s]}return e}function R0(){return{up:x(),right:x(),ahead:x(),x:0,y:0,height:0}}function E0(o,e){const{up:a,right:r,ahead:t}=e;a.subVectors(o,At);const i=a.length();e.height=i-Ue,a.multiplyScalar(1/i);const s=Math.atan2(a.dot($t),a.dot(gt));return e.x=Ue*Math.asin(oi(a.dot(uo),-1,1)),e.y=Ue*s,t.copy($t).multiplyScalar(st(s)).addScaledVector(gt,-qe(s)),r.crossVectors(t,a),e}function po(o,e,a,r=x()){const t=o/Ue,i=e/Ue;return r.copy(gt).multiplyScalar(st(i)*st(t)).addScaledVector($t,qe(i)*st(t)).addScaledVector(uo,qe(t)).multiplyScalar(a+Ue).add(At)}const ii=-2e3,ai=2e4,ni=0,si=0,C0=-.0275,ri=.387;function I0(o){return 1-Math.abs(o-2*Math.floor(o*.5)-1)}function Bt(o,e,a){const r=Math.min(Ee-2,Math.floor(e)),t=Math.floor(a),i=e-r,s=a-t,n=r+t*Ee,h=o[n]+(o[n+1]-o[n])*i,l=o[n+Ee]+(o[n+Ee+1]-o[n+Ee])*i;return h+(l-h)*s}function P0(o,e,a){const r=(e-Me.origin[0])*Me.scale[0],t=(a-Me.origin[1])*Me.scale[1],i=Math.min(r,t,Me.width-1-r,Me.height-1-t);if(i<=0)return Bt(o,e,a);const s=Bt(o,r,t+Dt);return i>=116?s:$.lerp(Bt(o,e,a),s,Pe(0,116,i))}const tt=684e3;function mo(o,e,a){const r=(e-ht.west)/ht.step,t=(ht.north-a)/ht.step,i=Math.min(r,t,Me.width-1-r,Me.height-1-t),s=i>0?Bt(o,r,t+Dt+Me.height):0;if(i>=ht.blend)return s;const n=1-Pe(16200,21100,Math.hypot(e,a-tt));let h=n>0?P0(o,970.3+e/22.02,2213-(a-tt)/30.86)-7:0;if(n>0){const M=Math.hypot(e,a-tt),S=-.642*e+.767*(a-tt),b=.767*e+.642*(a-tt),L=.54-.019*S+.123*qe(b*.394)+.079*st(b*.81),R=$.lerp(L,-7,Pe(15,53,S));h=$.lerp(R,h,Pe(32,128,M)*Math.max(Pe(-160,20,-S),Pe(210,490,M)))}e+=ii,a+=ai;const l=e*F0,c=a*F0,d=C0+(l-C0)*ri,u=I0(.5+e/Yt+ni+.153*qe(.8125*c+1.68*d)+.113*qe(d*1.32-c*.5)),p=I0(.5+a/Yt+si+.148*qe(.25*c-.89*d)-.053*qe(1.75*c+2.28*d)),m=u*(Ee-1),f=p*(Dt-1),g=.58*qe(l*.82+c*.6875)+.36*st(l*1.12-c*.3125)+.24*st(2.19*l+.5*c),y=110+3180*(1-Pe(94e3,184e3,Math.hypot(e,a)))+Math.max(0,g)*1270+Pe(625e3,742e3,Math.abs(e))*3500,w=(P0(o,m,f)-y)*1.28*(1-n)+h*n;return i>0?$.lerp(w,s,Pe(0,ht.blend,i)):w}const ha={cargo:et.s36,inlet:et.e01,dawn:et.s01,lab:et.s20,summit:et.e04,clouds:et.e17},fa=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],da=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],ua=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],pa=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],ma=Object.values(et);function ci(o,e){const[a,r,t,i,s,n,h,l=0,c,d,u=1,p=1,m=0,f=0]=e;o.reset(),po(a,r,t,o.position);const{up:g,right:v,ahead:y}=E0(o.position,R0());c!=null&&(o.light=x().copy(y).multiplyScalar(Math.cos(c)*Math.cos(d)).addScaledVector(v,Math.sin(c)*Math.cos(d)).addScaledVector(g,Math.sin(d))),o.climate=[u,p,m,f];const w=y.multiplyScalar(Math.cos(i)).addScaledVector(v,Math.sin(i)),M=w.clone().cross(g).normalize();w.applyAxisAngle(M,s),g.applyAxisAngle(w,-n),o.orientation.setFromRotationMatrix(new X().lookAt(x(),w,g)),o.departed=!0,o.world.survey(o),o.minClearance=1,o.lens=h,o.ev=l}const li=6,ue={metal:1/6,foil:2/6,satin:5/6};function hi(){const a=new Float32Array(262144),r=be(7414);for(let s=0;s<4600;s++){const n=r(0,512),h=r(0,512),l=r(0,de),c=Math.cos(l),d=Math.sin(l),u=s<65?r(48,124):s<560?r(13,52):r(3,18),p=u*r(.078,.32)+.63,m=r(-.85,.85),f=r(.24,.87)*(r()<.46?-1:1)*p,g=Math.ceil(Math.abs(c)*u+Math.abs(d)*p*1.6),v=Math.ceil(Math.abs(d)*u+Math.abs(c)*p*1.6);for(let y=Math.floor(h)-v;y<=h+v;y++)for(let w=Math.floor(n)-g;w<=n+g;w++){const M=((w-n)*c+(y-h)*d)/u;if(Math.abs(M)>1)continue;const S=Math.abs(((y-h)*c-(w-n)*d)/p+M*M*m);if(S>1)continue;const b=1-M*M;a[(y&511)*512+(w&511)]+=f*b*b*(1-S)*(1-S)}}const t=new Uint8ClampedArray(4*262144);for(let s=0;s<262144;s++){const n=d=>a[(s+d+262144)%262144],h=.5*(n(1)-n(-1)),l=.5*(n(512)-n(-512)),c=1/Math.sqrt(1+h*h+l*l);t[4*s]=128-h*127*c,t[4*s+1]=128-l*127*c,t[4*s+2]=255*c,t[4*s+3]=218+28*(a[s]-.25*(n(2)+n(-2)+n(512*2)+n(-512*2)))}const i=new V0(new Uint8Array(t.buffer),512,512);return i.wrapS=i.wrapT=Jt,i.generateMipmaps=!0,i.magFilter=xt,i.minFilter=so,i.anisotropy=4,i.needsUpdate=!0,i}const fi=`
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
}`,di=`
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
${fo}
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
  float kind=floor(${li.toFixed(1)}*finishId+.5);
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
}`;function s0(o,e=!1,a=!1){o.blanket??={value:hi()};const r=e?{CRUISER:1}:a?{LOCAL_SHADOW:1}:{};o.probe&&(r.FLEET=1);const t=new e0({vertexShader:fi,fragmentShader:di,vertexColors:!0,defines:r,uniforms:o});return t.defaultAttributeValues.coating=[0],t.defaultAttributeValues.access=[1],t}function ui(o,e,a,r,t){const l=_e(1152,66,36,e),c=new Vt,d=[],u=x(0,0,1),p=x(),m=new _().setFromUnitVectors(r,u),f=new X().makeRotationFromQuaternion(m),g=new X,v=new _,y=x(),w=x(1,1,1),M=new X;Object.assign(t,{localDepth:{value:l.map},localView:{value:l.matrix},lightAxes:{value:new ro},localPitch:{value:1/1152}});function S(A){const T=new y0(A.geometry,A.material,36);T.count=0,T.castShadow=!0,T.frustumCulled=!1,T.instanceMatrix.setUsage(Rt);const V=new co(new Float32Array(A.instanceMatrix.count*2),2);V.setUsage(Rt),A.geometry.setAttribute("slot",V),c.add(T),d.push({mesh:T,slot:V,source:A})}let b=0;function L(){b=0;for(const{mesh:A}of d)A.count=0}function R(A,T){const{mesh:V,slot:B}=d[A.side];if(b>=36){B.setXY(T,1e4,1e4);return}const q=(b%6+.5-6/2)*22,O=(Math.floor(b/6)+.5-6/2)*22;b++,B.setXY(T,q,O),V.setMatrixAt(V.count++,M.compose(y.set(q,O,0),v.multiplyQuaternions(m,A.q),w))}function k(){if(b){for(const{mesh:A,slot:T,source:V}of d)A.instanceMatrix.needsUpdate=!0,V.count&&(T.clearUpdateRanges(),T.addUpdateRange(0,V.count*2),T.needsUpdate=!0);g.extractRotation(a.matrixWorld).transpose().premultiply(f),t.lightAxes.value.setFromMatrix4(g),l.draw(o,c,p,u)}}return{add:S,begin:L,assign:R,draw:k}}function pi(o){const e=[];o.updateMatrixWorld(!0),o.traverse(c=>{if(!c.isMesh||!c.castShadow)return;const d=c.geometry,u=d.boundsTree??=new Ho(d,{indirect:!0,maxLeafSize:12}),p=c.matrixWorld.clone();e.push({bvh:u,matrix:p,inv:p.clone().invert(),scale:p.getMaxScaleOnAxis(),bounds:d.boundingSphere.clone().applyMatrix4(p)})});const a=x(),r=x(),t=new Qt,i=new Qt,s=new lo,n=c=>{const{position:d,velocity:u}=c;for(const p of e){if(p.bounds.distanceToPoint(d)>10.42)continue;const f=s.center.copy(d).applyMatrix4(p.inv);s.radius=10.42/p.scale,p.bvh.intersectsSphere(s)&&(p.bvh.shapecast({intersectsBounds:g=>s.intersectsBox(g),intersectsTriangle:g=>{g.closestPointToPoint(f,a),r.subVectors(f,a);const v=r.length();if(v>=s.radius||v<1e-7)return!1;r.divideScalar(v),f.addScaledVector(r,s.radius-v),r.transformDirection(p.matrix);const y=u.dot(r);return y<0&&(c.jolt=Math.min(1,c.jolt-y/90),u.addScaledVector(r,-1.045*y)),!1}}),d.copy(f).applyMatrix4(p.matrix))}};function h(c,d,u,p=0){t.origin.copy(c),t.direction.copy(d);for(const m of e){if(m.bounds.distanceToPoint(c)>u)continue;i.copy(t).applyMatrix4(m.inv);const f=m.bvh.raycastFirst(i,mt,p/m.scale,u/m.scale);f&&(u=f.distance*m.scale)}return u}function l(c,d){t.direction.subVectors(d,c);const u=t.direction.length();if(u<.001)return;const p=h(c,t.direction.divideScalar(u),u);t.at(p<u?Math.max(7,p-1.6):u,d)}return{contact:n,clip:l,obstruction:h}}const ie=12172731,H=5331045,J=8947581,W=2632750,oe=12945478,go=14210244,ve=[-1,1],Se=(o,e)=>o.coat(e,ue.metal),ge=(o,e)=>o.coat(e,ue.satin),vt=(o,e)=>o.coat(e,ue.foil);function mi(o,e,a,r,t,i,s){const n=s?24:8,h=(c,d,u,p,m)=>o.barrel(e,a,[[r+t*c,u*t],[r+t*d,p*t]],m,n);if(Se(o,()=>h(-1.81,-1.51,1.285,1.243,i?oe:ie)),!s)return;vt(o,()=>h(-1.494,-1.028,1.238,1.234,i?13015385:9672344)),ge(o,()=>{h(-1.04,-.85,1.244,1.208,W),h(-.846,-.42,1.187,1.159,(c,d)=>d%4===1?H:J),h(-.4,-.263,1.181,1.156,W)});const l=t>10;Se(o,()=>{for(let c=0;c<(l?24:12);c++){let d=de*c/(l?24:12),u=c%3===0?oe:ie;o.at(e,a,r,[0,0,d],()=>{o.box(0,1.235*t,-1.36*t,.084*t,.088*t,.86*t,u,[.056,0,0]),c%3===0&&o.box(0,1.211*t,-.688*t,.154*t,.11*t,.32*t,W),l&&o.beam([0,1.23*t,-.92*t],[0,1.1*t,-.22*t],1.34,c%2?W:H)})}})}function je(o,e,a,r,t,i,s,n){o.at(e,a,r,s,()=>{o.barrel(0,0,[[-.5*i,.67*t],[-.455*i,.91*t],[-.405*i,t],[.401*i,t],[.46*i,.91*t],[.5*i,.66*t]],H,14,!0),Se(o,()=>o.barrel(0,0,[[-.41*i,1.01*t],[-.38*i,1.04*t],[.121*i,1.04*t],[.146*i,t]],n?12095602:ie,16)),vt(o,()=>o.barrel(0,0,[[.153*i,1.021*t],[.392*i,1.028*t]],n?oe:ie,14));for(let h=-2;h<=2;h++)o.tube(0,0,h*.196*i,t*1.082,i*.022,h%2?W:J,12);for(const h of ve)o.tube(h*.72*t,.79*t,0,.084*t,i*1.12,h>0?oe:H,6),o.box(h*t,0,0,t*.212,.7*t,i*.97,W);o.tube(0,0,.506*i,.438*t,.058*i,W,12)})}function gi(o,e,a){const r=be(2009+e);for(let t of ve)if(e){for(let i=0;i<8;i++){let s=-1.03+i*.276;const n=t*(101+Math.cos(s)*200),h=-118+Math.sin(s)*271,l=69-37*s*s;o.at(n,l,h,[.28*s,-t*s*.769,-.59*t],()=>{if(o.box(0,-5,0,24,15,66,H),ge(o,()=>o.box(0,3,0,22,3,62,i%4===2?oe:J)),!!a){if(i%3===0)je(o,0,5,0,7.72,51,[0,0,0],!0);else for(let c=0;c<6;c++){const d=c*9-22,u=r(2.7,7.23);o.box(0,4,d,17,u,6,W),Se(o,()=>o.box(0,4+.5*u,d,16,1.34,3.12,i%2===0?oe:J))}for(let c of ve)o.tube(c*9,6,0,1.01,65,W,8)}})}if(!a)continue;for(let i=0;i<4;i++)je(o,t*(32+i*13),74-i*4,217,6.32,72,[.17,-t*.174,0],!0);je(o,t*122,11,284,21,81,[0,.07*t,0],!0)}else{for(let i=0;i<6;i++){const s=-509+i*96,n=40.7+i*4.6,h=t*(42.4+5.93*i);o.at(h,n,s,[-.047,t*.062,0],()=>{if(o.box(0,0,0,14,4.7,82,i%3?H:3490128),ge(o,()=>o.box(0,2.57,0,12,.86,79,W)),!!a){(i===1||i===4)&&je(o,0,3.65,16,4.25,42,[0,0,0],!1);for(let l of ve){Se(o,()=>o.tube(l*6.26,3.67,0,.66,87,l===t?ie:oe,6));for(let c=0;c<7;c++)o.box(l*6.11,3.33,c*12-36,2.23,2.74,2.2,H)}for(let l=0;l<5;l++){if(l>=2&&(i===1||i===4))continue;const c=-31+l*15.1,d=r(.89,3.21),u=r()>.68?ie:J;r()>.38?ge(o,()=>o.box(0,2.45+d*.45,c,9.83,d,14,It(u,r(.62,1.12)))):vt(o,()=>o.box(0,3.15,c,8.72,1.12,12.6,ie));for(let p=0;p<4;p++)o.box(.74*t,3.17+d,c+p*1.46-2,6.42,.53,.64,W)}}})}if(!a)continue;je(o,60*t,27,465,14,103,[.084,0,0],!1),je(o,147*t,40,371,10,60,[.127,-t*.13,0],!1);for(let i=0;i<4;i++)je(o,t*(29+13*i),-54,212,6.11,143,[0,0,0],!1);for(let i=0;i<7;i++){const s=115+i*38;o.at(165*t,23,s,[0,0,t*-.41],()=>{o.box(0,0,0,20,12,34,W);for(let n=-1;n<=1;n++)ge(o,()=>o.box(n*5.16,6,0,4.5,r(1.6,6),33.2,n===0?H:J));for(let n=0;n<3;n++)o.box(9*t,4,n*9-8,4.3,2.2,7.4,ie)})}}}function vi(o,e){for(const a of ve){const r=(e?4.17:1.86)*a,t=e?1.535:1.18;if(e){const s=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([n,h])=>Array.from({length:19},(l,c)=>{const d=(c/18-.5)*3.3+Math.PI/2,u=r+h*Math.cos(d),p=.228+h*Math.sin(d)*(n>1.1?1.08-.166*(n-1.1):1.066);return x(u,p,n)}));o.surface(s,(n,h)=>h>=7&&h<=10&&n>=3&&n<=5||n===8||n===2&&h>4&&h<13?null:n===3||n===7?10240285:n===4||n===6?h%6===1?H:go:h===2||h===15?12163683:n<2?7089953:7550769,!1,!1),Se(o,()=>o.surface(s,(n,h)=>n===8||n===2&&h>4&&h<13?J:null,!1,!1)),o.at(3.96*a,.75,0,[0,0,a*1.14],()=>{o.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([n,h])=>[n*a,h]),.053,.144,13350289,.03),o.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([n,h])=>[n*a,h]),.136,.157,9578267),o.tube(2.213*a,.136,4.74,.09,1.61,H,9,[0,a*.091,0])}),o.at(4.8*a,.26,0,[0,0,-a*.48],()=>{o.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([n,h])=>[n*a,h]),.052,.139,7746337,.042),o.beam([a*.071,.035,2.87],[a*2.58,.052,-.68],.149,J,.26)})}else Se(o,()=>o.barrel(r,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],J,20)),o.barrel(r,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const i of ve)o.hose([[r+.54*i,t-.206,.36],[r+.61*i,t-.238,1.21],[r+.49*i,t-.282,1.86],[r+.48*i,t-(e?.467:.237),e?2.68:3.36]],.056,W,6,7);if(o.at(r,t,e?.18:.49,[.025,0,0],()=>{o.box(0,-.083,0,.79,.212,1.89,W);for(let i=-4;i<=4;i++)o.box(0,.058,i*.194,.72,.069,.112,i%4?H:J,[.31,0,0]);for(const i of ve)Se(o,()=>o.tube(.382*i,0,0,.035,2.15,e?oe:ie,7))}),!e)je(o,a*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),o.at(0,.23,0,[0,0,-a*.061],()=>{ge(o,()=>o.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([i,s])=>[a*i,s]),-.141,.071,9013893,.081));for(let i=0;i<2;i++)o.box(a*(3.79+i*1.89),-.02,3.633+i*.18,1.78,.156,.123,W,[0,-a*.126,0]);for(let i=0;i<5;i++)o.box(a*3.83,.116,2.616+.14*i,.61,.056,.093,H,[0,-a*.126,0])});else{je(o,a*3.16,.712,.03,.274,3.51,[-.026,a*.028,0],!0);for(let i=0;i<4;i++)ge(o,()=>o.box(a*(1.79+.284*i),.297,.51,.193,.134,2.07,H,[0,-a*.035,0]))}}}function bi(o,e,a,r){const t=n=>Math.sign(n)*Math.pow(Math.abs(n),.55),i=be(3347+e),s=r?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const n of s){const h=a[n],l=a[n+1],c=(m,f)=>h[m]+f*(l[m]-h[m]),d=l[0]-h[0],u=r?n===2||n===6?2:n===3||n===4||n===7?1:Math.ceil(d/50):1,p=n===3||n===6;for(const m of ve){const f=(v,y,w)=>{const M=m>0?c(3,v)+1:-c(2,v)-14,S=c(1,v),b=c(4,v);return x(e*(b+(S+w)*t(Math.cos(y))),m*(13+M*.5+(M*.5+w)*t(Math.sin(y))),c(0,v))},g=(v,y)=>o.surface(e*m<0?v.map(w=>w.reverse()):v,y,!1,!1);for(let v=0;v<u;v++){const y=(v+(n===6?.179:.034))/u,w=(v+(n===5?.816:.967))/u,M=p?7.12:3.1+1.86*Math.sin(3*n+1.7*v+m),S=n===8?.75:n===3?1.04:n===6?1.43:1.09,b=It(n===3||n===7?9517097:v%3?10787458:7699576,i(.73,1.18)),L=r?[[y,-2],[y+.028,M],[w-.036,M],[w,-2]]:[[y,M],[w,M]],R=r?[-.46,-.38,-.069,.11,.42,.7,S,S+.065]:[-.38,.17,S];if(g(L.map(([C,F])=>R.map((j,N)=>f(C,j,F-(N===0||N===R.length-1?4.5:0)))),(C,F)=>r?C===0||C===2?H:F===0?W:F===1?oe:F===4?4803919:b:b),!r)continue;if((n===6||n===4||n===2)&&v===0){const F=[y+.064,w-.115];g(F.map(N=>[-.305,.21,.43,.74].map(ee=>f(N,ee,M+1.9))),W);const j=n===4?2:5;for(let N=0;N<j;N++){const ee=y+.08+N*(w-y-.2)/j,ct=ee+.69*(w-y-.2)/j,De=M+2.81,I=[ee,ct].map(D=>[-.22,.12,.368,.7].map(he=>f(D,he,De)));n===2?vt(o,()=>g(I,J)):ge(o,()=>g(I,N===2?oe:H))}if(n===6&&m>0){const N=f(.036,.13,3.9);o.at(N.x,N.y,N.z,[0,-e*.291,0],()=>{o.box(0,0,0,33,32,21,W);for(let ee=-1;ee<=1;ee++)o.box(11*e,ee*11,0,23,8.2,19,ee===1?oe:J),o.box(23*e,ee*11,0,1.25,6.72,16,H)})}}const k=p?.56:.16,A=M+.8,T=[y+.059,w-.064];if(m>0||n%2===1){const C=()=>g(T.map(F=>[k,k+.074,k+.173].map(j=>f(F,j,A))),v===1?oe:ie);p?vt(o,C):ge(o,C)}const V=(w+1/u+y)*.5,B=[-.298,.06,.35,.741,1.21];if(ge(o,()=>g([V-.014,V+.014].map(C=>B.map(F=>f(C,F,M-.84))),J)),n<2||n>7||m<0)continue;const q=[y+.064,w-.092];for(const C of q){const F=f(C,-.43,1),j=f(C,.23,M+2),N=f(C,.83,M+1);o.beam(F.toArray(),j.toArray(),1.75,H,2.31,4),Se(o,()=>o.beam(j.toArray(),N.toArray(),.91,ie,1.1,4))}const O=f((y+w)*.5,-.11,M+.2),me=l[4]+l[1]-h[4]-h[1];o.at(O.x,O.y,O.z,[0,e*Math.atan2(me,d),0],()=>{const C=Math.hypot(me,d)*(w-y);o.box(0,0,0,5,10,C*.92,W);for(let F=-1;F<=1;F++){const j=C*(F===1?.098:.236);o.box(e*2.9,0,C*F*.28,1.88,7.8,j,F===-1&&n===5?oe:H),(F+v+n)%3===0&&o.box(e*4.1,1,C*F*.28,1.01,1.36,j*.59,new Ie(1.94,1.53,.857))}})}}}}function xi(o,e){for(const a of ve)o.at(51*a,124,-7,[.11,-.09*a,a*.48],()=>{const r=a>0?83:52;o.box(0,-4,0,18,14,r+6,H),o.box(0,6,0,11,9,r,W);for(let t=0;t<3;t++){const i=(t-1)*(r/3);if(o.box(0,18,i,10,26,r*.298,3621448),ge(o,()=>o.box(0,32,i,11,2,r*.311,t===0?oe:J)),!!e){for(let s=-1;s<=1;s++)o.box(5.29*a,18,i+s*r*.089,1.3,24,.93,ie),o.box(5.31*a,18+8*s,i,1.5,1.07,r*.288,H);vt(o,()=>o.box(0,3,i,19,5,r*.264,ie))}}});o.at(-11,161,6,[0,-.27,0],()=>{if(o.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],H),o.box(0,17,4,38,5,56,oe),o.box(0,8,0,46,6,56,W),!!e){for(let a=-3;a<=3;a++)for(let r of ve)o.box(r*23.1,8,a*7.27,1.41,1.3,4.86,a===1?W:new Ie(1.42,1.19,.77));for(let a of ve)o.tube(14*a,26,7,3.1,41,ie,8),o.box(14*a,19,5,6,8,48,J);Se(o,()=>o.tube(-6,48,9,1.72,62,ie,8,[Math.PI/2,0,0])),o.beam([-11,18,10],[-6,56,9],1.51,oe)}})}function yi(o,e){const a=new Ie(1.79,1.21,.61);for(const r of ve){for(const[t,i,s,n,h]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])o.at(r*t,i,s,[-.05,r*.108,-r*.15],()=>{if(o.fair([[-n*.56,h*.34,-10,-1],[-n*.42,h*.85,-14,6],[-n*.25,h,-16,9],[n*.35,h*.96,-16,10],[n*.49,h*.72,-10,6],[n*.54,h*.24,-6,2]],(d,u)=>u===2?W:d===4?H:go,.439,e?12:8,1),o.box(0,8,2,h*1.32,4,n*.73,W),!e)return;const l=h===27?7:4,c=n*.71/l;for(let d=0;d<l;d++){let u=2+c*(d-.5*(l-1)),p=7+4*Math.cos(1.48*d+h);o.box(0,9+p*.25,u,h*1.17,p*.69,c*.86,d%3===0?H:W),ge(o,()=>o.box(-r*2,10+p*.57,u,h*.88,1.37,c*.74,d===2?oe:J,[0,0,r*.174]));for(let m of[-1,0,1])o.box(-r*2,11+p*.57,u+c*.204*m,h*.89,.91,.82,W,[0,0,r*.174]);o.box(h*r*.517,10+p*.28,u,1.41,p*.75,c*.671,d===2?a:ie)}for(const d of ve){o.tube(d*h*.73,8,0,1.14,n*.785,H,6),Se(o,()=>o.tube(d*h*.73,9,0,.66,n*.678,ie,6));for(let u=-1;u<=1;u++)o.box(d*h*.732,9,u*n*.25,3.24,3.04,2.8,J)}});e&&o.at(r*124,48,185,[0,.072*r,0],()=>{for(let t=-2;t<=2;t++){const i=25*t;o.box(0,6,i,17,12,20,H),ge(o,()=>o.box(0,12.67,i,15,2,19,t===0?oe:ie)),o.box(0,14,i,13,.91,14,W);for(let s=-2;s<=2;s++)o.box(0,15,i+s*2.65,11,1.6,1.28,J)}Se(o,()=>o.tube(-r*9,12,0,1.19,138,J,8))})}}const Ae=2105638,qt=790548,fe=7173243,Be=12894647,Ne=11251372,Fe=2570056,wi=13077318,j0=9976362,Wt=new Ie(2.06,3.25,4.12),ft=new Ie(4.18,1.87,.51),Mi=new Ie(9.8,19.5,31),Si=new Ie(31,10.8,2.3),q0=[-1,1];function ki(o,e){const a=t=>o.coat(t,ue.satin),r=be(40239);o.at(0,0,0,[0,0,Math.PI],()=>{o.hull([[-132,27,40,56],[-8,58,49,67],[307,62,53,68],[411,33,46,63]],qt);for(const t of q0){const i=[[-178,15,33,59,.29,28*t],[-80,23,38,73,.3,42*t],[-8,18,44,88,.35,63*t],[48,20,44,90,.26,65*t],[257,23,47,91,.3,68*t],[321,26,34,89,.38,69*t],[387,32,35,76,.3,57*t],[438,18,33,62,.41,59*t]];if(o.hull(i,(s,n)=>n===0&&t<0||n===4&&t>0?Ae:s===2?j0:s===4?Fe:n===2?Be:fe),o.box(t*43,69,145,6,9,280,fe),o.box(t*34,68,144,10,2,263,Fe),o.box(t*93,59,196,16,30,225,Ae),o.box(t*94,72,193,12,8,195,Ne),!!e){o.box(t*45,80,146,3,9,285,qt);for(let s=0;s<12;s++){const n=14+s*24;o.box(t*43.4,80,n,1.8,3.45,19,s===0||s>9?ft:Wt),o.box(t*39.5,86,n,11.1,3.4,23,Fe),o.box(t*38.75,84.18,n,8.2,.41,16.2,s===0||s>9?Si:Mi),o.box(t*34.65,85.3,n,1.5,4.5,21.4,Be),s%3===1&&o.box(t*34.6,87.8,n,1.45,.95,12.5,s>9?ft:Wt),o.box(t*42.7,80.7,n+10.3,3.9,18,3.2,fe),o.box(t*39,74,n,4.6,6,13,Ae),o.box(t*37.3,75,n,2.9,2.7,7.9,s%4?Ne:ft),o.box(t*21,68.2,n,26,1,21.9,s%3===0?fe:Fe),o.box(t*24,68.74,n,4.24,.47,21.8,s%3===2?fe:Ne),o.box(t*9.2,68.82,n,2.1,.67,23.75,s===2||s===9?ft:fe),(s===4||s===7)&&o.box(t*17,69.8,n,9,2.5,9,Be),o.box(t*21,68.65,n-9,25,1,1.27,fe),s%3===1&&o.box(t*30,69,n,1.6,1.35,6,Wt)}o.tube(55*t,90.7,163,1.7,241,Ae,7),o.tube(78*t,90.7,163,1.9,241,Fe,7);for(let s=0;s<9;s++){const n=62+26*s;if(o.box(t*67,91.35,n,18,3.5,24,It(Be,r(.52,1.1))),s%3===1){o.box(t*67,93.6,n,14,2.9,16,Ae);for(let h=-2;h<=2;h++)o.box(t*67,94.9,n+h*3,13,1.6,1.4,Ne,[.36,0,0])}}o.at(130*t,47,186,[.034,.015*t,-.29*t],()=>{o.box(0,-6,0,61,13,257,Ae);for(let s=0;s<6;s++){const n=s*43-107;o.box(0,1,n,57,5,39,s===1?j0:fe),o.box(-t*4,5,n,41,6,34,qt);for(let h=-2;h<=2;h++)a(()=>o.box(-t*4,9,n+h*6,38,1.7,5.8,s%3?fe:Ne,[-.65,0,0]));o.box(21*t,6,n,6,6,31,Fe),o.box(21*t,9,n+8,2.8,1.36,7,s%3?Be:ft)}})}}if(o.hull([[-74,30,58,73],[8,44,62,84],[38,43,64,79]],Fe),o.hull([[290,43,64,77],[309,46,65,84],[376,32,58,74]],fe),e){for(let t=-4;t<=4;t++)o.box(t*8,80,304,6,9,29,t%3?fe:Fe),o.box(t*8,83,294,6.4,3.7,3.8,t%4?qt:ft);for(let t=-1;t<=1;t++)o.box(0,81.5,22+t*6,52,4,3,Ae)}o.at(0,45,-344,[-.064,0,0],()=>{o.hull([[-218,18,-19,4],[-168,39,-17,13],[81,58,-21,17],[212,49,-25,10]],Ae);for(const[t,i,s,n]of[[-15,-156,181,17.7],[19,-148,152,11.8],[18,24,144,19],[-23,43,102,12.8]])o.at(t,14,i,[0,0,0],()=>{const h=s*.87;if(o.lathe(0,0,[[0,.31*n],[.07*s,.85*n],[.14*s,n],[h,n],[.96*s,.65*n],[s,.31*n]],(l,c)=>l===2?c%9===1?fe:Ne:Fe,e?12:8),!!e){for(const l of[.155,.49,.837]){const c=l*s;o.tube(0,0,c,n*1.085,6.3,Ae,12),a(()=>o.tube(0,0,c,n*1.096,3.3,Be,12)),o.box(0,-.74*n,c,2.3*n,1.3*n,6,fe)}o.coat(()=>o.tube(0,0,s*.7,n*1.026,s*.197,n>16?Ne:wi,12),ue.foil),o.box(.4*n,.94*n,s*.5,4,3,s*.65,Ae),o.box(.4*n,n*1.06,s*.37,3,1.41,7,Wt)}});if(e)for(const t of q0){const i=t*44;o.tube(i,24,27,3.1,244,fe,7),a(()=>o.tube(i-4*t,27,25,1.45,248,Ne,7));for(let s=0;s<11;s++){const n=-99+s*24;o.beam([i,24,n],[i+5*t,7,n+12],2.4,Be),o.beam([i+5*t,7,n+12],[i,24,n+24],2.4,Be),s%2&&o.box(i,24,n,11,6,4,Ae)}o.box(t*29,9,-178,9,9,65,Fe)}})})}const ot=14013381,W0=15855067,ae=2635338,it=11548966,ne=9869715,P=5857643,pe=1645342,U=4277321,Ft=12232588,ut=8660770,U0=13322542,Re=10118709,Lt=14921041,Ce=3623756,bt=(o,e,a)=>new Ie(o,e,a),Tt=bt(16,2.31,.74),r0=bt(2.12,9.6,21),rt=bt(1.58,1.08,.7),o0=bt(.94,1.52,1.98),ke=[-1,1];function Gt(o,e,a,r,t,i){const s=(n,h,l,c)=>{for(let d=0;d<5;d++){const u=(m,f)=>[n+Math.sin(m)*f,h-Math.cos(m)*f],p=d*de/5;o.plate([u(p-.628,l*.4),u(p,l),u(p+.628,l*.4),[n,h]],r,r+.006*l,c)}};if(e){s(a,t,i,Lt);for(let n=0;n<4;n++){const h=(n-1.5)*.61;s(a+i*1.48*Math.cos(h),t+i*1.48*Math.sin(h),i*.25,Lt)}}else{o.tube(a,r-.05*i,t,1.16*i,.095*i,ae,20,[Math.PI/2,0,0]);for(const n of ke)o.box(a+n*i*1.45,r-.04*i,t,1.64*i,.064*i,.81*i,W0),o.box(a+n*i*1.6,r-.015*i,t,1.3*i,.029*i,.29*i,it);s(a,t,i,W0)}}function vo(o,e,a,r,t,i,s){const n=s?24:8;mi(o,e,a,r,t,i,s),o.at(e,a,r,[0,0,0],()=>{const h=(l,c)=>o.lathe(0,0,l.map(([d,u])=>[d*t,u*t]),c,n);if(o.coat(()=>h([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(l,c)=>l===1?Ft:c%3===0?P:U),ue.satin),s){for(let l=0;l<4;l++)o.tube(0,0,(-.95-l*.26)*t,1.21*t,.083*t,l===2?pe:ne,20);h([[-.047,1],[.05,.93],[.096,.79]],(l,c)=>c%2?U:P)}if(o.tube(0,0,t*.112,t*.801,t*.061,i?Tt:r0,n),s){o.tube(0,0,t*.16,t*.692,t*.02,U,n),o.tube(0,0,t*.184,t*.631,t*.023,i?Tt:r0,n);const l=i?bt(4.81,.533,.182):bt(.29,2.78,5.96);o.tube(0,0,t*.202,t*.561,t*.015,l,n),o.tube(0,0,t*.216,t*.432,t*.018,i?Tt:r0,n);for(let c=0;c<14;c++){const d=c*de/14;o.box(Math.sin(d)*t*.603,Math.cos(d)*t*.603,t*.211,t*.039,t*.151,t*.04,c%2?l:P,[0,0,-d]),o.box(Math.sin(d)*t*.748,Math.cos(d)*t*.748,t*.174,t*.096,t*.209,t*.069,P,[0,0,-d])}}})}const bo=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function zi(o,e){const a=new t0(5.4,811+o),r=e?20:8,t=e?2:1,i=o?Ce:ot,s=o?Lt:it;if(a.fair(o?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(n,h)=>n===0?s:h===2||h===6?o?ut:ae:i,.68,r,t),a.coat(()=>a.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(n,h)=>n<3?1319468:i,.95,r,t),ue.metal),e){for(const n of[-2.89,-.54])a.fair([[n,.844,.43,n<-1?1.46:1.563],[n+.128,.85,.44,n<-1?1.48:1.55]],U,.91,r,1);for(let n=0;n<7;n++)a.box(0,1.236-n*.077,1.16+.26*n,.68-.029*n,.076,.17,pe,[-.26,0,0])}for(const n of ke){const h=(l,c,d,u=.2)=>a.plate(l.map(([p,m])=>[p*n,m]),c-u,c,d,e?.066:0);if(!o)a.at(0,.23,0,[0,0,-n*.061],()=>{h([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,i,.4),h([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,ae),h([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,s),h([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,ae),e&&(Gt(a,!1,n*6.22,.036,2.93,.38),h([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,ne),a.tube(7.77*n,0,2.78,.163,3.5,U,9))}),a.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(l=>[...l,0,1.86*n]),(l,c)=>l===2?s:c===2?ae:i,.81,r,t),a.at(2.18*n,.41,0,[0,0,n*.96],()=>{h([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,ae),h([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,s),e&&h([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,ot)});else if(h([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,ut,.61),a.fair([[-7.35,.065,.07,.22,0,n*5.31],[-4.9,.48,-.4,.66,0,n*4.7],[-1.8,1.14,-.99,1.45,0,n*4.17],[1.21,1.26,-1,1.55,0,n*4.17],[3.19,.99,-.7,1.15,0,n*4.17]],(l,c)=>l===0?Lt:c===0||c===4?Ce:l===3?Re:U0,.83,r,t),a.at(4.8*n,.26,0,[0,0,-n*.48],()=>{h([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Ce,.34),h([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,U0)}),a.at(3.96*n,.75,0,[0,0,n*1.14],()=>{h([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,ut,.28),h([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,Lt)}),e){Gt(a,!0,n*2.87,.32,-1,.43);for(let l=0;l<9;l++)a.box(n*4.17,1.566+l*.008,-1.49+l*.26,.86,.04,.157,pe)}if(e){a.tube(n*1.014,-.18,1.62,.22,4.39,U),a.box(n*1.16,.14,4.51,.21,.14,.18,o0);for(let l=0;l<5;l++)a.tube(n*1.09,.063,2+l*.46,.274,.09,Ft)}}e&&vi(a,o);for(const[n,h,l,c]of bo[o])vo(a,n,h,l,c,o,e);return a}const xo=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function nt(o,e,a,r,t,i,s,n,h,l){const c=o.rand,d=t>50,u=i/n;for(let p=0;p<n;p++){const m=p/n,f=a+i*m,g=d?1-.266*m-.043*Math.cos(p*4.7):1-.5*m,v=r+s*(d?.138*(m-.31):0),y=e+(d?.046*t*Math.sin(p*2.87):0);if(o.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([w,M,S])=>[v+w*s*g,t*M*g,f+S*u,f+u*(.837-S*.51),.237,y]),(w,M)=>M===0||M===4||M<0?U:h),o.box(y,f+u*.813,v,t*g*.817,u*.47,s*.714*g,pe),l&&d)for(const w of ke){const M=y+w*t*g*.474;o.at(M,f+.76*u,v,[0,0,-w*.177],()=>{o.coat(()=>o.box(0,0,0,t*.067,u*.122,s*g*.48,ne),ue.satin),o.box(-w*.92,-.56,-.078*s*g,t*.081,u*.214,s*g*.175,ae);for(let S=-3;S<=3;S++){const b=S*s*g*.069;o.box(.025*w*t,-u*.396,b,1.84,u*.49,s*g*.041,S===2?Ft:U),S%2===0&&o.box(.042*w*t,-u*.312,b,1.46,.74,s*g*.032,S===-2?rt:P)}})}if(l||p===n-1)for(const w of ke)for(let M=-5;M<=5;M++)c()<.8&&o.box(y+w*t*g*(.491-.0022*Math.abs(M)),f+u*.5,v+s*g*M*.058,.96,1.21,s*g*.031,c()>.62?o0:rt)}o.box(e,a+i,r,t*.53,3,s*.48,h),d&&o.at(e,a+i,r,[0,0,0],()=>{const p=s*.067;if(o.fair([[-s*.409,t*.106,-5,.9],[-s*.286,t*.214,-6,p*.72],[-s*.115,t*.341,-4,p],[s*.159,t*.283,-3,p*.674],[s*.34,t*.246,-5,2.7]],(m,f)=>f===2?ne:f===6?ae:P,.451,l?12:8,1),!!l){for(const m of ke){const f=s*.083;o.at(m*t*.308,0,.163*s,[.061,-m*.091,-m*.13],()=>{o.box(0,0,0,.11*t,7,s*.47,ae),o.coat(()=>o.barrel(0,1,[[-s*.285,.971],[-s*.204,t*.066],[s*.182,t*.066],[s*.22,1.87]],Ft,12),ue.satin);for(let g=0;g<8;g++)o.tube(0,1,s*(g*.043-.168),t*.069,1.68,g%4?pe:ne,9);o.hull([[-.181*s,2.67,1,f*.78],[-s*.088,2.63,1,f*1.27],[.081*s,2.06,1,f*.43]],U)});for(let g=0;g<4;g++){const v=-s*.37+g*s*.051;o.box(t*m*.113,p*(.383+g*.164),v,t*.196,2.57,s*.035,g%3?P:pe,[-.169,0,0])}}o.coat(()=>o.box(t*.103,p*.87,-s*.054,.17*t,4.5,s*.12,ne),ue.foil)}})}function zt(o,e,a,r,t,i){o.tube(e,a+t*.47,r,t*.025,t,i,6,[Math.PI/2,0,0]),o.tube(e,a+t,r,t*.014,t*.57,ne,6,[Math.PI/2,0,0]),o.box(e,a+t*1.27,r,1.28,.93,1.28,Tt),t>35&&(o.tube(e,a+t*.19,r,t*.075,t*.34,U,8,[Math.PI/2,0,0]),o.box(e,a+.69*t,r,t*.267,1.023,1.73,P),o.tube(e+.114*t,a+t*.72,r,.521,t*.19,ne,6,[Math.PI/2,0,0])),o.box(e,a+t*.79,r,t*.33,t*.033,t*.047,i)}function Nt(o,e,a,r,t,i,s,n,h){const l=o.rand,c=h?Ce:ae;o.box(a,r,t,s,29,i,pe);for(let u=-1;u<=1;u++)o.coat(()=>o.tube(a+e*.5*s,r+u*8,t,3.51,i*.988,u===1?Ft:U,8),ue.metal);const d=n?Math.ceil(i/18):5;for(let u=0;u<d;u++){const p=i/d,m=t+p*(u+.5-d/2),f=l(.78,1.11),g=a+e*s*.46;if(o.box(g,r,m,f*s,29,p*.76,u%3?c:P),n){for(let v=0;v<5;v++){const y=l(1.3,7);o.coat(()=>o.box(g+e*f*s*.5,r+l(-14,14),m+l(-.37,.37)*p,y,l(1,8),l(1.8,7),[ne,P,pe,U][v%4]),v%4===0?ue.foil:ue.satin)}if(u%5!==4)for(let v=-1;v<=1;v++)o.box(g+e*f*s*.52,r+(u%2?6:-7),m+v*4,1.62,1.48,2.42,u%3?rt:o0)}}}function pt(o,e,a,r,t,i,s,n,h){o.at(e,a,r,[t,0,0],()=>{o.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([c,d])=>[c*i,d*s]),-5,2.9,pe,.046);for(const c of ke)o.box(c*i*.46,3.2,0,i*.098,1.93,s*.916,h);const l=Math.floor(s/5);for(let c=0;c<l;c++){const d=((c+.5)/l-.5)*s*.94;if(c%11<3)o.box(0,3.7,d,i*.71,1.96,3.72,c%2?P:U);else for(let u=-1;u<=1;u++){const p=o.rand(.78,4.16);o.box(u*.202*i,2.9+.5*p,d,i*.181,p,o.rand(1.1,4.6),o.rand()>.57?P:ae)}c%7===1&&o.box(.32*i,5.86,d,1.57,.72,2.48,rt)}})}function Ai(o,e){const a=o.rand;o.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(r,t)=>t===0||t===4?pe:t===2?ae:U);for(const r of ke){const t=s=>s.map(([n,h])=>[n*r,h]),i=[[-623,11,7,24,0,23*r],[-544,24,11,39,0,38*r],[-330,34,16,49,0,48*r],[-113,44,17,59,0,65*r],[83,53,16,70,0,81*r],[247,54,12,67,0,81*r],[406,41,12,66,0,65*r],[510,33,12,49,0,58*r]];if(o.fair(i,(s,n)=>n===4||n===0?P:s===3||s===0?ae:s===2&&n===2?ne:ot,.324,e?20:8,e?2:1),o.fair(i.map(([s,n,h,l,c,d])=>[s,n,-l*.94,-h,c,d]),(s,n)=>s===3?it:n===6?P:ne,.38,10,1),o.plate(t([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,ae,.095),o.plate(t([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,ot,.11),o.plate(t([[115,127],[163,136],[163,221],[118,224]]),46,50,it,.05),o.plate(t([[114,244],[168,244],[165,251],[117,251]]),46,50,it),Nt(o,r,r*164,1,222,286,19,e,0),o.at(r*76,0,-252,[0,-r*.116,0],()=>Nt(o,r,13*r,0,0,383,17,e,0)),o.at(r*52,0,-495,[0,-r*.135,0],()=>Nt(o,r,7*r,0,0,125,13,e,0)),o.box(r*61,0,499,69,74,53,P),o.tube(r*134,-7,365,27,156,P,12),e){Gt(o,!1,138*r,48.28,301,10);for(let s=0;s<4;s++){const n=r*(48+s*7.6),h=48+s*5.21,l=-342+112*s;pt(o,n,h,l,-.046,18+s,66+s*6,!0,ne)}for(let s=0;s<21;s++){const n=-350+s*19.4,h=48+s*.942,l=r*(27+s*.659);o.box(l,h+1.51,n,3.01,3.59,14.6,U,[-.046,0,0]),s%3===2&&o.box(l,h+3.64,n,1.48,.86,3.16,rt)}pt(o,92*r,68,134,.019,23,149,!0,ae),pt(o,48*r,66,384,.037,19,92,!0,P);for(let s=0;s<6;s++){const n=57+s*44;o.hull([[n-12,5,34,58,.22,111*r],[n,7,36,72,.26,111*r],[n+18,5,35,68,.24,111*r]],s===2?it:P),o.box(111*r,70,n,6,4,3.1,ne)}for(let s=0;s<17;s++)o.box(r*124,50,7+s*6,23,3,4.1,s%2?U:pe),o.box(r*82,46,393+s*5.5,49-s*1.6,24,4.56,P,[.132,0,0]);for(let s=0;s<56;s++){const n=a(-478,352),h=r*(42+.059*(n+475)),l=42+Math.min(24,.043*(n+478));o.box(h+a(-12,12),l,n,a(3,13),a(1,10),a(4,18),It(ot,a(.36,1)))}for(let s=0;s<4;s++)nt(o,r*143,42,106+s*69,26,13,32,2,U,!1),zt(o,r*143,56,106+s*69,a(11,29),P)}}if(o.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],it),e)for(let r=0;r<150;r++){const t=-548+r*6.32,i=Math.min(29,10+(t+548)*.033),s=Math.min(67,26+.047*(t+548));for(const n of ke)o.box(n*i,s+2,t,1.83,1.84,3,r%11?pe:o0);r%12===0&&o.box(0,s+1.7,t,i*1.82,1.3,1.2,ot)}nt(o,-60,62,259,91,60,234,4,ne,e),nt(o,-63,121,299,61,43,96,3,ot,e),nt(o,67,55,319,65,34,155,3,ae,e);for(const r of ke)if(o.box(-60+r*38,93,265,24,7,137,ae),o.box(-60+r*47,98,265,3,8,126,ne),e)for(let t=0;t<16;t++){const i=209+t*7;o.box(-60+r*50,97,i,5,3,4,t%4===3?U:P),o.beam([-60+r*47,96,i],[-60+r*31,76,i],1.44,U)}if(zt(o,-64,157,309,58,P),zt(o,-49,121,220,49,P),e)for(let r=0;r<8;r++)zt(o,a(-83,-39),155,a(276,318),a(10,36),U)}function Li(o,e){o.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(r,t)=>r===1?Re:t===2?ut:Ce,.61,e?28:10,e?2:1);for(const r of ke){const t=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],i=t.map(([s,n,h,l,c])=>[s,n,h,l,0,c*r]);o.fair(i.map(([s,n,h,l,c,d])=>[s,n*.918,h*.59,l*.51,c,d]),U,.42,10,1);for(const s of ke)o.fair(i.map(([n,h,l,c,d,u])=>[n,h*.95,s>0?13:l*.97,s>0?c+12:-14,d,u]),(n,h)=>n===0||n===3?Re:h%4===2?n<7?ut:U:h%4===0?Ce:n===8?P:ne,.55,e?24:8,e?2:1);o.hull([[-72,41,-34,36,.1,115*r],[93,98,-58,46,.3,109*r],[281,67,-49,39,.21,89*r]],Ce),bi(o,r,t,e),o.tube(116*r,0,267,39,105,U,12);for(let s=1;s<t.length-1;s++){const[n,h,l,c,d]=t[s],[u,p,,,m]=t[s+1],f=m+p-d-h,g=u-n;o.at(r*(d+h+f*.5-13),0,n+g*.5,[0,r*Math.atan2(f,g),0],()=>{Nt(o,r,0,0,0,Math.hypot(f,g)*.98,13,e,1)}),e&&(o.at(r*d,c+11,n,[0,0,0],()=>{for(let v=-2;v<=2;v++)o.box(v*5,0,2,3,9,21,v%2?P:Re)}),(s===3||s===6)&&nt(o,d*r,c+4,n,41,17,66,3,Re,!0))}if(e){Gt(o,!0,r*244,98,-89,21),pt(o,r*213,89,45,.086,29,114,!0,Re),pt(o,r*246,92,-208,-.104,35,91,!0,Re),pt(o,r*246,-78,-208,.104,33,64,!0,U);for(let s=0;s<9;s++){const n=-.85+s*.209,h=r*(106+Math.cos(n)*151),l=-92+Math.sin(n)*283,c=102-32*n*n;o.at(h,c,l,[0,-r*n*.6,0],()=>{o.at(0,-2,0,[0,.269*r,-.056*r],()=>{const d=38+10*Math.cos(s*1.739);o.fair([[-16,d*.24,-19,-5],[-8,d*.88,-24,2],[0,d,-25,5],[7,d*.83,-22,3],[19,d*.29,-26,-4]],(u,p)=>u===1?P:p===2?Ce:U,.535,12,2),o.coat(()=>o.tube(0,3,0,2.16,d*1.87,s%3===0?Re:P,9,[0,Math.PI/2,0]),ue.satin);for(let u=-4;u<5;u++)o.box(u*d*.2,4.88,0,3.82,2.93,4.3,u===3?rt:pe)})})}for(let s=0;s<9;s++)o.tube(r*142,58,51+13*s,5,71,s%3?P:U,8,[0,Math.PI*.5,0]),o.box(r*112,66,51+13*s,8,3,6,Tt)}}for(const r of ke)o.at(0,0,0,[0,0,0],()=>{o.hull([[-452,4,-7,7,.18,107*r],[-340,22,-21,19,.34,182*r],[-190,28,-26,27,.17,187*r],[5,23,-33,39,.29,157*r]],(t,i)=>i===2?Re:i===6?P:Ce)}),nt(o,r*99,44,96,33,41,77,4,ut,e);const a=e?58:20;o.at(0,88,-14,[-Math.PI/2,0,0],()=>{o.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(r,t)=>r===1||r===6?Re:r===2||r===5?t%3===1?rt:pe:r===8?ne:Ce,a)}),xi(o,e),zt(o,0,182,-14,73,Re),nt(o,0,65,173,81,36,132,4,P,e)}const yo=o=>o?.565:.67;function Ti(o,e){const a=new t0(72,o?182:641);o?Li(a,e):(Ai(a,e),yi(a,e)),gi(a,o,e);for(const[r,t,i,s]of xo[o])vo(a,r,t,i,s,o,e);return o||ki(a,e),a}function Vi(){const o=new lo(x(),13),e=new X,a=new Po;return{set(r,t){e.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(t.matrixWorld),a.setFromProjectionMatrix(e,r.coordinateSystem,r.reversedDepth)},visible(r){return o.center.copy(r),a.intersectsSphere(o)}}}function Ri(o,e,a,r,t,i,s,n){const h=new Vt,l=r.shadowSize,c=_e(l,2670,10500,t),d=Array.from({length:6},()=>new x0(0,0,0,0)),u={...a.shared,silhouette:{value:c.map},fleetLight:{value:new X},pitch:{value:1/l},shadowPixel:{value:.98*5340/l},bursts:{value:d}},p=ui(e,t,o,s,u),m=s0(u,!0),f=s0(u),g=s0(u,!1,!0),v=new DataView(n);let y=0;const w=(I,D,he=!0)=>{const z=I.mesh(new Vt,D).geometry;if(he){const E=v.getUint32(y,!0);if(E!==z.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const re=new Uint8Array(n,y+4,E);if(z.setAttribute("access",new _t(re,1,!0)),y+=E+4,D===m){const G=new Uint8Array(n,y,E*3);z.setAttribute("returnLight",new _t(G,3,!0)),y+=G.length}}return z},M=[0,1].map(I=>[!1,!0].map(D=>w(Ti(I,D),m).scale(1,yo(I),1))),S=[0,1].map(I=>[!1,!0].map(D=>{const he=D?g:f,z=new y0(w(zi(I,D),he),he,112);return D&&p.add(z),z.instanceMatrix.setUsage(Rt),z.frustumCulled=!1,o.add(z),z})),b=new t0(2);b.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),b.box(-.21,.12,-.06,.31,.25,1.18,2435116);const L=new y0(w(b,f,!1),f,470);L.frustumCulled=!1,L.instanceMatrix.setUsage(Rt),o.add(L);const R=be(718),k=new _,A=x(),T=x(),V=Array.from({length:80},()=>({r:R(.18,1.24),speed:R(.34,1.1),dir:x(R(-1,1),R(-1,1),R(-1,1)).normalize(),spin:x(R(-1,1),R(-1,1),R(-1,1)).normalize()}));function B(I){L.count=0;for(const D of I.blasts){if(!D.live||D.kind||D.p.distanceToSquared(I.pilot.p)>1650**2)continue;const he=D.age/D.ttl;for(let z=0;z<10&&L.count<470;z++){const E=V[(z+Math.floor(D.seed))%V.length];T.copy(D.p).addScaledVector(E.dir,(.08+2.86*he*E.speed)*D.size),k.setFromAxisAngle(E.spin,D.age*(1+E.r*5)+D.seed),A.setScalar(E.r*(1-$.smoothstep(he,.67,1))),L.setMatrixAt(L.count++,O.compose(T,k,A))}}L.instanceMatrix.needsUpdate=!0}for(const I of i){const D=new Ct(M[I.side][+(I.p.length()<3500)],m);D.matrix.copy(I.transform),D.matrixAutoUpdate=!1,D.castShadow=!0,h.add(D),I.mesh=D}c.draw(e,h,x(0,0,-1125),s);const q=pi(h);o.add(h);const O=new X,me=x(1,1,1),C=x(),F=[],j=new Qt(x(),s),N=new Qt;function ee(I){j.origin.copy(I);for(const D of i)if(!(j.distanceSqToPoint(D.p)>D.radius*D.radius)&&(N.copy(j).applyMatrix4(D.inv),D.mesh.geometry.boundsTree.raycastFirst(N,mt)))return!0;return!1}const ct=Vi();function De(I,D){ct.set(D,o),B(I),u.fleetLight.value.copy(o.matrixWorld).invert().premultiply(c.matrix);for(const z of S)for(const E of z)E.count=0;const he=Math.min(520,119*D.projectionMatrix.elements[5])**2;p.begin();for(const z of I.craft)if(!z.death){const E=z.p.distanceToSquared(I.pilot.p)<he&&ct.visible(z.p),re=S[z.side][Number(E)];re.material===g&&p.assign(z,re.count),re.setMatrixAt(re.count++,O.compose(z.p,z.q,me))}p.draw();for(const z of S)for(const E of z)E.instanceMatrix.clearUpdateRanges(),E.count&&(E.instanceMatrix.addUpdateRange(0,E.count*16),E.instanceMatrix.needsUpdate=!0);for(const z of i)z.mesh.geometry=M[z.side][+(I.pilot.p.distanceToSquared(z.p)<3500**2)];F.length=0;for(const z of I.blasts)z.live&&(z.energy=z.size*z.size*Math.exp(-4*z.age/z.ttl),z.power=z.energy/(100+z.p.distanceToSquared(I.pilot.p)),F.push(z));F.sort((z,E)=>E.power-z.power);for(let z=0;z<d.length;z++){const E=F[z];if(!E){d[z].w=0;continue}C.copy(E.p).applyMatrix4(o.matrixWorld),d[z].set(C.x,C.y,C.z,E.energy*1.61)}a.shared.flashLight.value.copy(d[0]),a.shared.occlusion.value=ee(I.pilot.p)?.052:1,C.set((I.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(I.pilot.q).applyQuaternion(o.quaternion),a.shared.ionLight.value.set(C.x,C.y,C.z,I.flash*136)}return{update:De,clearance:q}}const Ei=`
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
}`,Di=`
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
}`;function O0(o,e,a,r){const t=new jo(2,2),i=new qo;i.setIndex(t.index),i.setAttribute("position",t.getAttribute("position"));const s=(p,m)=>{const f=new co(new Float32Array(r*m),m);return i.setAttribute(p,f),f.setUsage(Rt)},n=s("start",3),h=s("stop",3),l=s("style",4),c=new e0({vertexShader:Ei,fragmentShader:Di,uniforms:{noise:{value:e}},transparent:!0,depthWrite:!1,blending:a?Wo:Uo,side:mt,forceSinglePass:!0}),d=new Ct(i,c);d.frustumCulled=!1,d.renderOrder=a?3:4,o.add(d);let u=0;return{add(p,m,f,g,v,y){u>=r||(n.setXYZ(u,p.x,p.y,p.z),h.setXYZ(u,m.x,m.y,m.z),l.setXYZW(u,f,g,v,y),u++)},submit(){i.instanceCount=u;for(const p of[n,h,l])p.clearUpdateRanges(),u&&p.addUpdateRange(0,u*p.itemSize),p.needsUpdate=!0;u=0}}}function Fi(o,e,a){const r=O0(o,e,!1,3200),t=O0(o,e,!0,370),i=x(),s=x(),n=x(),h=x(),l=be(514),c=Array.from({length:97},()=>x(l(-1,1),l(-1,1),l(-1,1)).normalize().multiplyScalar(l(.21,1))),d=[];for(const u of a)for(const[p,m,f,g]of xo[u.side])d.push({p:x(p,m*yo(u.side),f+4).applyMatrix4(u.transform),size:g*u.scale*3.6,side:u.side});return function(p){const m=p.pilot.p;for(const f of d)r.add(f.p,f.p,f.size,1,f.side,.81);for(const f of p.craft){if(f.death)continue;const g=m.distanceTo(f.p),v=h.subVectors(m,f.p).normalize().dot(n.set(0,0,1).applyQuaternion(f.q));if(!(v<-.23))for(const[y,w,M,S]of bo[f.side]){i.set(y,w,M+.25).applyQuaternion(f.q).add(f.p),s.set(y,w,M+2.3).applyQuaternion(f.q).add(f.p);const b=Math.max(S*(f.side?3.34:4.11),Math.min(10,g*.006));r.add(i,i,b,1,f.side,(f.side?.41:.52)+v*.29),g<360&&r.add(i,s,S*2.01,0,f.side,.3)}}for(const f of p.pulses)if(f.live){const g=f.p.distanceTo(m),v=f.large?4.41:f.player?.57:1.041,y=f.large?.063:f.player?.013:.023;h.copy(f.velocity),p.inheritMotion&&f.owner.velocity&&h.sub(f.owner.velocity),s.copy(f.p).addScaledVector(h,-Math.min(y,f.age+.002)),r.add(f.p,s,v+g*.00118,0,f.side,f.large?.81:f.player?1.4:.81),g<860&&r.add(f.p,f.p,v*2.8,1,f.side,.43)}p.flash>0&&(i.set(p.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(p.pilot.q).add(m),r.add(i,i,1.9,1,0,p.flash*32));for(const f of p.blasts)if(f.live){const g=f.age/f.ttl,v=f.p.distanceTo(m),y=f.size*(.15+.98*Math.sqrt(g)),w=Math.exp(-g*6.8),M=$.smoothstep(v/f.size,1.7,8);if(r.add(f.p,f.p,f.size*(1.42+M*1.03+w),1,2,(.067+M*.363)*w),!f.kind){t.add(f.p,f.p,y,2,g,f.seed);for(let b=1;b<=3;b++)n.copy(c[(b*31+Math.floor(f.seed))%c.length]),i.copy(f.p).addScaledVector(n,y*.83),t.add(i,i,y*(.33+b*.12),2,Math.min(1,g+b*.043),f.seed+b*3)}const S=v>2500?3:v>860?11:31;if(g<.79)for(let b=0;b<S;b++)n.copy(c[(b+Math.floor(f.seed))%c.length]),i.copy(f.p).addScaledVector(n,f.size*(.16+3.37*g)),s.copy(i).addScaledVector(n,-f.size*.24),r.add(i,s,Math.max(.082,f.size*.013),0,2,Math.exp(-g*3.1))}r.submit(),t.submit()}}const te=$.clamp,se=(o,e)=>1-Math.exp(-o*e),Ci=new _().setFromEuler(new Zt(.274,-.455,.035,"YXZ")),H0=new _,c0=new _,Ye=x(),we=x(),dt=x(),ce=x(),Ii=314,Pi=586,ga=964,ji=1048;function wo(o,e,a){return e.throttleAxis&&(o.lever=te(o.lever+e.thrust*a*.86,0,1)),e.brake&&(o.lever=0),o.jet=!!(e.throttleAxis&&o.air>.146),o.airbrake=!!(o.jet&&(e.drift||e.brake)),o.drifting=!!(!o.jet&&e.drift&&!e.brake),e.throttleAxis&&o.assist?o.lever:e.thrust}function Mo(o,e,a,r,t){const i=Math.sin(a),s=Math.cos(a),n=(i*.98*$.smoothstep(r,60,290)+e.yaw*.185)*t,h=e.yaw*1.31-a;return o.set(e.pitch*1.46*t+i*n,s*n-e.x*.43*t,e.roll?e.roll*2.56:te(Math.atan2(Math.sin(h),Math.cos(h))*5.9,-3.4,3.4))}function l0(o,e,a,r,t,i=!1){const s=Math.min(r*.43,t*.413),n=Math.hypot(e,a),h=Math.max(0,(n/s-.066)/.934),c=(i?.74*Math.tanh(h*(.39+.35*h)/.74):Math.min(1,h*(.39+.61*h)))/Math.max(.001,n);o.dx=e*c,o.dy=a*c}class va{constructor(e){this.world=e,this.up=x(),this.position=x(),this.orientation=new _,this.velocity=x(),this.spin=x(),this.vector=x(),this.angular=x(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(Ci),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=this.lever=0,this.jet=this.airbrake=this.drifting=!1,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(e,a,r){this.world&&(a=this.world.drive(this,a,e));const{position:t,orientation:i,velocity:s,spin:n}=this,{pitch:h,yaw:l,roll:c,brake:d}=a,u=wo(this,a,e),p=this.jet?0:a.x,m=this.jet?0:a.y,f=a.boost&&!this.drifting&&!this.airbrake,g=this.guided?1:2;(p||m||u||h||l||c||f)&&(this.departed=!0,this.lens&&(p||m||u||f)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+e*20)),this.jolt*=Math.exp(-5*e);const v=f&&!d?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*e)+Math.max(0,v-this.boost)*e*15),this.boost+=(v-this.boost)*se(v?7.1:4.8,e);const y=1/(1+Math.max(0,s.length()/g-445)*49e-5);Ye.set(h*1.028*y,l*1.01*y,c*1.81*Math.sqrt(y));const w=a.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(w){const k=$.smoothstep(this.air,.009,.37);dt.copy(this.up).applyQuaternion(c0.copy(i).invert());const A=k*$.smoothstep(Math.hypot(dt.x,dt.y),.12,.52),T=Math.atan2(dt.x,dt.y)-this.bank,V=this.bank+A*Math.atan2(Math.sin(T),Math.cos(T));!c&&A>0&&(this.bank=Math.atan2(Math.sin(V),Math.cos(V)));const B=(this.battle?1.45:1.1)*y*(1-.32*k),q=h*B+A*(1-$.smoothstep(Math.abs(h),0,.21))*te(dt.z*1.16,-.57,.57),O=l*B,C=te(l*(1.57-.58*k)-p*(.47-.16*k),-1.49,1.49)-V,F=c?c*2.18:te(Math.atan2(Math.sin(C),Math.cos(C))*4.56,-2.86,2.86);Ye.set(Math.cos(this.bank)*q+Math.sin(this.bank)*O,Math.cos(this.bank)*O-Math.sin(this.bank)*q,F),this.jet&&Mo(Ye,a,V,s.length(),y)}this.angular.subVectors(Ye,n).clampScalar(-1,1),n.lerp(Ye,se(d?13:8.85,e)),w&&!c?this.bank=te(this.bank+n.z*e,-Math.PI,Math.PI):this.bank=0;const M=n.length();if(M>1e-5&&(H0.setFromAxisAngle(Ye.copy(n).divideScalar(M),M*e),i.multiply(H0).normalize()),w){const k=Math.cos(n.z*e),A=Math.sin(n.z*e);n.set(k*n.x+A*n.y,k*n.y-A*n.x,n.z)}const S=f?1:this.airbrake?Math.min(u,.32):u,b=this.guided?157:this.battle?Pi:Ii;if(c0.copy(i).invert(),we.copy(s).applyQuaternion(c0),ce.set(p,m,-S).clampLength(0,1),d)ce.copy(we).multiplyScalar(-4.25).clampLength(0,179*g);else if(this.drifting)ce.setScalar(0);else if(this.assist||this.guided){const k=this.battle?113+Math.min(490,1.29*Math.abs(we.z)):g*65+Math.min(g*430,(this.guided?.62:1.07)*Math.abs(we.z)),A=this.guided?0:e,T=2.24,V=(p*68-we.x-n.y*we.z*A)*T+n.y*we.z,B=(m*68-we.y+n.x*we.z*A)*T-n.x*we.z,q=Math.min(1,k/Math.max(.001,Math.hypot(V,B)));ce.x=V*q,ce.y=B*q,ce.z=te((ce.z*(S<0?92:b+(482*g-b+(this.guided?5480:4998)*this.travel)*this.boost)-we.z)*1.28,-g*((this.battle?149:76)+115*this.boost+74*this.kick),g*(this.battle?131:76)+154*this.travel)}else ce.x*=48,ce.y*=48,ce.z*=g*(61+125*this.boost+54*this.kick);this.vector.lerp(Ye.set(ce.x/57,ce.y/57,ce.z/180).clampScalar(-1,1),se(13,e));const L=this.drifting?0:te(-ce.z/(103*g)+Math.max(0,-we.z)*.00182,0,1.24);this.throttle+=(L-this.throttle)*se(L>this.throttle?9.4:5.4,e),s.addScaledVector(ce.applyQuaternion(i),e),this.world?.atmosphere(this,e);const R=this.guided?524+5610*this.travel:ji+5086*this.travel;s.lengthSq()>R*R&&s.setLength(R),s.lengthSq()<1e-4&&s.setScalar(0),t.addScaledVector(s,e),this.range<2e4&&r?.(this),this.world?.contact(this)}}function ba(o,e,a){const r=new Set,t={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},i={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0,pointer:null},s=new jt,n=new jt;function h(){const{x:b,y:L}=n;i.pointer=b<0||L<0||b>=innerWidth||L>=innerHeight?null:s.set(2*b/innerWidth-1,1-2*L/innerHeight)}function l(b){if(b.pointerType==="touch"){i.pointer=null;return}n.set(b.clientX,b.clientY),h()}window.addEventListener("resize",()=>{i.pointer&&h()});const c=new jt;let d=0,u=0;const p=new jt;let m=!1;const f=b=>Number(r.has(b)),g=()=>{r.clear(),m=!1,d=u=0,Object.assign(i,{drag:!1,orbit:!1,dx:0,dy:0})},v={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyF:"regroup",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",b=>{b.ctrlKey||b.metaKey||b.altKey||b.target.tagName==="BUTTON"&&["Space","Enter"].includes(b.code)||((v[b.code]||b.code.startsWith("Arrow")||["Space","PageUp","PageDown"].includes(b.code))&&b.preventDefault(),!b.repeat&&(r.add(b.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","PageUp","PageDown","Space","ShiftLeft","ShiftRight"].includes(b.code)||b.code.startsWith("Arrow"))&&e("takeover"),v[b.code]&&e(v[b.code])))}),window.addEventListener("keyup",b=>r.delete(b.code)),window.addEventListener("blur",()=>{i.pointer=null,g()}),o.addEventListener("contextmenu",b=>b.preventDefault());const y=()=>{i.dx=i.dy=0};o.addEventListener("pointerleave",()=>{i.drag||(i.pointer=null,y())}),o.addEventListener("pointerenter",b=>{l(b),m=!!b.relatedTarget?.closest?.("button,#panel"),m&&(p.set(b.clientX,b.clientY),y())}),o.addEventListener("pointerdown",b=>{!b.isPrimary&&b.pointerType!=="touch"||(m=!1,o.setPointerCapture(b.pointerId),l(b),i.orbit=b.button!==0||b.altKey,i.orbit||(e("takeover"),b.pointerType!=="touch"&&(l0(i,b.clientX-innerWidth*.5,b.clientY-innerHeight*.5,innerWidth,innerHeight,a.battle),r.add("Primary"))),i.orbit&&y(),i.drag=!0,c.set(b.clientX,b.clientY))}),o.addEventListener("pointermove",b=>{if(!i.drag&&b.pointerType==="touch"||i.drag&&!o.hasPointerCapture(b.pointerId))return;l(b);const L=b.clientX-c.x,R=b.clientY-c.y;if(i.orbit)i.yaw-=L*.0062,i.pitch=te(i.pitch-R*.0062,-1.48,1.48),c.set(b.clientX,b.clientY);else if(b.pointerType==="touch")i.dx=te(L/134,-1,1),i.dy=te(R/134,-1,1);else{const k=b.clientX-innerWidth*.5,A=b.clientY-innerHeight*.5;if(m){const T=Math.hypot(b.clientX-p.x,b.clientY-p.y);if(T<64){const V=$.smoothstep(T,7,64);l0(i,k*V,A*V,innerWidth,innerHeight,a.battle);return}}m=!1,l0(i,k,A,innerWidth,innerHeight,a.battle)}}),o.addEventListener("pointerup",()=>r.delete("Primary")),o.addEventListener("pointercancel",()=>{r.delete("Primary"),i.pointer=null,y()}),o.addEventListener("lostpointercapture",b=>{r.delete("Primary"),(i.orbit||b.pointerType==="touch")&&y(),i.drag=i.orbit=!1}),o.addEventListener("wheel",b=>{b.preventDefault(),i.zoom=te(i.zoom*Math.exp(b.deltaY*(i.zoom<.64?.00149:72e-5)),i.minZoom??(i.inspection?.035:.64),1.75)},{passive:!1});const w=document.querySelector("#pad"),M=b=>{const L=w.getBoundingClientRect();d=te((b.clientX-L.left-L.width/2)/37,-1,1),u=te((L.top+L.height/2-b.clientY)/37,-1,1),w.firstElementChild.style.transform="translate("+d*33+"px,"+-u*33+"px)"};w.addEventListener("pointerdown",b=>{e("takeover"),w.setPointerCapture(b.pointerId),M(b)}),w.addEventListener("pointermove",b=>{w.hasPointerCapture(b.pointerId)&&M(b)}),w.addEventListener("lostpointercapture",()=>{d=u=0,w.firstElementChild.style.transform="none"});for(const b of document.querySelectorAll("[data-hold]"))b.addEventListener("pointerdown",L=>{e("takeover"),b.setPointerCapture(L.pointerId),r.add(b.dataset.hold)}),b.addEventListener("lostpointercapture",()=>r.delete(b.dataset.hold));function S(b){const L=t;return L.pointer=i.orbit?null:i.pointer,L.coordinated=!0,L.firing=!!f("Primary"),L.throttleAxis=!0,L.x=f("KeyE")-f("KeyQ"),L.y=f("PageUp")-f("PageDown"),L.thrust=u||f("KeyW")-f("KeyS"),L.roll=-d||f("KeyA")-f("KeyD"),L.mouse=!(f("ArrowUp")||f("ArrowDown")||f("ArrowLeft")||f("ArrowRight")),L.pitch=f("ArrowUp")-f("ArrowDown")||-i.dy,L.yaw=f("ArrowLeft")-f("ArrowRight")||-i.dx,L.drift=!!(f("ShiftLeft")||f("ShiftRight")),L.boost=!!f("Space")&&!L.drift,L.brake=!!f("KeyX"),i.orbit||(i.yaw=Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw))*Math.exp(-5*b),i.pitch*=Math.exp(-5*b)),L}return{read:S,look:i,reset:g,neutral:y}}const{lerp:at,smoothstep:We}=$,Ut=o=>Math.atan2(Math.sin(o),Math.cos(o)),Mt=x(),qi=x(),$e=x(),h0=x(),B0=x(),Ge=x(),Wi=new _,N0=new _,So=.93;function Ui(o){const e=We(o,3200,16800)*(1-We(o,28400,39900));return(at(536,1350,We(o,450,5100))+e*3020)*at(1.49,1.65,We(o,8400,17400))}function Xt(o){return Ui(o)*So}function Oi(o,e,a){const{orientation:r,velocity:t,spin:i}=o,s=We(o.air,.052,.24),n=wo(o,a,e),h=o.jet,l=Number(a.boost&&!o.airbrake&&!o.drifting&&!a.brake);o.jolt*=Math.exp(-5*e),o.kick=o.kick*Math.exp(-5.6*e)+Math.max(0,l-o.boost)*e*15,o.boost+=(l-o.boost)*se(l?8:6,e);const c=t.length(),d=1/(1+Math.max(0,c-1020)*61e-5),{yaw:u,pitch:p,roll:m,x:f,y:g}=a;Mt.copy(o.up).applyQuaternion(N0.copy(r).invert());const v=s*We(Math.hypot(Mt.x,Mt.y),.1,.42),y=Ut(o.bank+v*Ut(Math.atan2(Mt.x,Mt.y)-o.bank)),w=Math.cos(y),M=Math.sin(y),S=te(u*(a.mouse?1.08:1.31)-f*.26,-1.35,1.35),b=m?m*3.15:te(Ut(S-y)*5.9,-3.4,3.4),L=(o.drifting?2.33:1.54)*d,R=We(c,60,290);$e.set((w*p+M*u)*L,(w*u-M*p)*L,b).lerp(Mo(qi,a,y,c,d),s),o.angular.subVectors($e,i).clampScalar(-1,1);const k=at(12.8,8.65,s);if(a.mouse){const F=Math.hypot(u,p),j=1-We(F,.01,.15),N=se(at(k-4.7*We(F,.16,.66)*(1-.72*s),22,j),e);i.x+=($e.x-i.x)*N,i.y+=($e.y-i.y)*N;const ee=m?$e.z:te($e.z,-2.32,2.32);i.z+=(ee-i.z)*se(m?k:10.35,e)}else i.lerp($e,se(k,e));const A=i.length();A>1e-6&&r.multiply(Wi.setFromAxisAngle(B0.copy(i).divideScalar(A),A*e)).normalize(),o.bank=m&&!h?0:Ut(y+i.z*e);const T=i.z*e*(1-s);i.set(Math.cos(T)*i.x+Math.sin(T)*i.y,Math.cos(T)*i.y-Math.sin(T)*i.x,i.z);const V=Xt(o.altitude),B=at(n,1/So,o.boost),q=a.brake?0:o.airbrake?Math.min(.37,n)*V:V*B;if(!o.drifting){const F=a.brake?4.35:o.airbrake?2.2:l?3.48:c>q?2.78:2.21;Ge.set((1-s)*f*128,(1-s)*g*128,-q).applyQuaternion(r);const j=at(c,Ge.length(),se(F,e));Ge.lengthSq()===0&&Ge.copy(t),Ge.setLength(j),t.lerp(Ge,se(at(10.8,6.7,s),e)),t.dot(Ge)>0&&t.lengthSq()>.36*j*j&&t.setLength(j),h&&t.addScaledVector(o.up,-12.1*(1-R)*e),!h&&t.length()<.05&&q===0&&t.setScalar(0)}o.position.addScaledVector(t,e),o.world.contact(o);const O=t.length();o.drag=Math.max(0,(c-O)/e);const me=Math.min(1,Math.sqrt(o.air)*(O/4110)**3*4.2);o.heat+=(me-o.heat)*se(me>o.heat?1.65:.65,e);const C=o.drifting||o.airbrake?0:te(.94*B+(O-c)/(e*1350),0,1.24);o.throttle+=(C-o.throttle)*se(8,e),h0.copy(t).applyQuaternion(N0.copy(r).invert()),o.vector.lerp(B0.set(h0.x/165,h0.y/145,(c-O)/(e*570)).clampScalar(-1,1),se(9,e))}function ko(){const o=[],e=(r,t,i,s,n,h,l,c)=>{const d=x(t,i,s),u=new _().setFromEuler(new Zt(h,n,l,"YXZ")),p=new X().compose(d,u,x().setScalar(c)),m={p:d,q:u,scale:c,transform:p,side:r,inv:p.clone().invert(),radius:c*(r?530:665)};return o.push(m),m};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const a=be(322);for(let r=0;r<38;r++){const t=a(4900,11100),i=r<23?a(-.99,.99):a(1.05,5.3);e(r%2,t*Math.sin(i),t*a(-.665,.33),-t*Math.cos(i),a(-3,3),a(-.55,.55),a(-.7,.7),a(.56,1.38))}return o}function Hi(o){const e=[];for(const a of o){if(a.p.length()>5600)continue;const r=(t,i,s,n,h,l)=>{const c=x(t,i,s).applyMatrix4(a.transform),d=x(n,h,l).multiplyScalar(a.scale);e.push({p:c,q:a.q,inverse:a.q.clone().invert(),radius:d,reach:Math.max(n,h,l)*a.scale})};if(a.side){r(0,0,30,318,105,368);for(const t of[-1,1])r(t*172,0,-113,123,78,368)}else r(0,0,-120,109,65,531),r(0,3,288,175,81,326),r(-62,80,267,58,112,158)}return e}const zo=[[-31351,114938,65257],[-9880,13600,2160],[-9480,11650,1305],[-9220,10250,670],[-8960,9300,313],[-8740,8510,151],[-8490,7770,121],[-7340,7410,124],[-6040,7040,139],[-4800,6410,108],[-4150,5500,87],[-3340,4800,103],[-2120,4160,152],[-1550,3260,110],[-1420,2070,81],[-930,1120,96],[-515,220,109],[-620,-890,133],[-1580,-1690,124],[-2830,-2500,158],[-3660,-3150,194],[-4560,-3780,176],[-5650,-4510,180],[-6010,-5460,260],[-6520,-6110,465],[-7650,-7110,1040],[-9030,-8620,2080],[-12300,-11400,5150],[-17200,-16100,8950]],Ao=[...zo[0],0,0,0,0,-.21,2.4071,-.1107,.93,1.13,-.28];Ao[1]+=tt;const Bi=6400,{clamp:Ni,lerp:f0,smoothstep:_i}=$;function Ot(){return{p:x(),right:x(),up:x(),forward:x(),h:0}}function Ki(o){const e=zo.map(([R,k,A])=>po(R,k+tt,A)),a=e[0],r=e[1];e.splice(1,0,...[.13,.35,.6,.78,.91,.955,.976].map(R=>x().lerpVectors(a,r,R)));const t=new _().setFromRotationMatrix(new X().lookAt(a,r,x().subVectors(a,At))),i=a.clone().addScaledVector(x(0,0,-1).applyQuaternion(t),Bi),s=(R,k,A)=>x(R,k,A).applyQuaternion(t).add(i),n=s(-4400,-500,17800);e.push(s(24500,24600,-146100),s(41400,31e3,-142e3),s(55800,32300,-125e3),s(61e3,3e4,-103e3),s(57300,25e3,-71e3),s(46e3,19500,-32200),s(36500,17200,3500),s(32e3,13e3,23e3),s(24e3,7900,33e3),s(11200,3800,37e3),s(3e3,1e3,32e3),s(0,0,25500),s(0,0,15600));const h=new ao(e,!0);h.arcLengthDivisions=16384;const l=h.getLength(),c=Math.ceil(l/10),d=l/c,u=t.clone().invert(),p=h.getSpacedPoints(c),m=p.map(R=>R.distanceTo(At)-Ue),f=x().subVectors(At,i).applyQuaternion(u);for(const R of p)R.sub(i).applyQuaternion(u);const g=p.map((R,k)=>x().subVectors(p[Math.min(k+6,c)],p[Math.max(k-6,0)]).normalize()),v=x(),y=x(),w=R0(),M=[-1,1].map(R=>{const k=new Float32Array(c+1).fill(680);if(!o)return k;for(let A=0;A<=c;A++)if(!(m[A]>1600)){y.crossVectors(g[A],v.subVectors(p[A],f)).normalize();for(let T=116;T<=668;T+=12)if(v.copy(p[A]).addScaledVector(y,R*T).applyQuaternion(t).add(i),E0(v,w),w.height-Math.max(0,mo(o,w.x,w.y))<76){k[A]=Math.max(60,T-47);break}}for(let A=c;A>0;A--)k[A-1]=Math.min(k[A-1],k[A]+2.1);for(let A=0;A<c;A++)k[A+1]=Math.min(k[A+1],k[A]+1.6);return k});function S(R,k){const A=Ni(R%l/d,0,c),T=Math.min(c-1,Math.floor(A)),V=A-T;return k.h=f0(m[T],m[T+1],V),k.port=f0(M[0][T],M[0][T+1],V),k.starboard=f0(M[1][T],M[1][T+1],V),k.p.lerpVectors(p[T],p[T+1],V),k.forward.lerpVectors(g[T],g[T+1],V).normalize(),k.up.subVectors(k.p,f),k.right.crossVectors(k.forward,k.up).normalize(),k.up.crossVectors(k.right,k.forward),k}function b(R,k){return Xt(k)}const L=p.findIndex((R,k)=>k>0&&m[k]>1760&&m[k-1]<=1760)*d;return{rotation:t,inverse:u,origin:i,sample:S,speed:b,exit:L,finish:l,length:l,base:f,yard:n}}function Qi(){const o=ko();for(const a of o){const r=Math.hypot(a.p.x,a.p.y),t=408+a.radius+_i(-a.p.z,5800,10800)*470;r<t&&(a.p.x*=t/r,a.p.y*=t/r),a.p.z>2700&&(a.p.z=2700-(a.p.z-2700)*.76),a.transform.setPosition(a.p),a.inv.copy(a.transform).invert()}function e(a,r,t,i,s,n,h,l){const c=o[a];c.p.set(r,t,i),c.q.setFromEuler(new Zt(n,s,h,"YXZ")),c.radius*=l/c.scale,c.scale=l,c.transform.compose(c.p,c.q,x().setScalar(l)),c.inv.copy(c.transform).invert()}return e(0,447,-420,1480,-.1,-.022,.115,2.4),e(7,-735,538,-210,-.074,-.21,.23,1.76),e(1,1191,-228,-1660,1.85,.16,.26,1.42),e(3,-956,112,-2160,2.95,.1,-.53,1.46),e(4,-107,-602,-3630,.454,-.106,.054,2.1),e(18,1350,1330,1110,.52,.305,-.291,1.03),e(55,2635,1140,1350,-2.13,.14,-.39,.96),o}const{clamp:d0}=$,Le=x(),_0=x(),K0=x(),Z=x(),Xe=x(),Ze=x(),Ht=x(),Te=x(),le=x(),Q0=new X,Y0=new _,$0=new _,u0=x(0,1,0),p0=x(0,0,-1),G0=3820,Lo=2190,X0=()=>({p:x(),velocity:x(),q:new _,hp:3}),Z0=()=>({live:!1,p:x(),velocity:x(),ttl:0}),J0=(o,e)=>Array.from({length:o},e);class Yi{constructor(e=ko(),a=null,r=!0){this.obstruction=a,this.ships=e,this.zones=Hi(e),this.pilot=X0(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=J0(368,Z0),this.blasts=J0(96,Z0),this.cooldowns=e.map((t,i)=>i%5*.113),this.beamIndex=this.blastIndex=0,this.rng=be(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,r&&this.fireTeams()}fireTeams(){const e=this.rng,a=(r,t,i,s,n,h,l,c,d=0,u=48)=>{const m={id:this.wings.length,side:r,home:x(t,i,s),course:x(),members:[],retask:d,hold:d,enemy:null};this.wings.push(m);const f=x(n,h,l).normalize(),g=new _().setFromRotationMatrix(Q0.lookAt(x(),f,u0));for(let v=0;v<6;v++){const y=X0(),w=Math.ceil(v/2),M=v%2?1:-1,S=x(M*u*w,w?e(-.52,.52)*u:0,w*u*e(.62,1.23));y.p.copy(S).applyQuaternion(g).add(m.home),y.velocity.copy(f).multiplyScalar(c),y.q.copy(g),Object.assign(y,{id:this.craft.length,slot:v,wing:m,off:S,side:r,speed:c,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:x(),avoid:x(),phase:e(0,de)}),m.members.push(y),this.craft.push(y)}};a(0,-28,2,-44,.08,-.084,-1,119,1.7,36),a(0,36,9,-50,-.16,-.056,-1,103,1.31,31),a(1,1,0,-388,.009,.003,-1,113,4.1,52),a(1,251,-46,-427,-1,.216,.41,148,3,36),a(0,-461,-104,-795,1,.34,-.518,193,3.76),a(1,-370,29,-1103,.669,-.107,1,214,2.1),a(1,493,-383,-689,-.847,.46,.04,201,1.3),a(0,695,239,-1712,-1,-.25,.4,202,3.25),a(1,-24,-363,-1460,.48,.15,1,171,2.24),a(0,-116,137,-1293,-.41,-.336,1,171,1.7),a(1,704,163,-1420,-.86,-.44,.36,199,2.1),a(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),a(1,461,177,854,-.32,-.21,-1,180,3.75),a(0,-216,-343,750,.15,.36,-1,173,3.61);for(let r=14;r<28;r++){const t=e(0,de),i=e(890,2710);a(r%2,i*Math.cos(t),e(-720,550),-970+i*Math.sin(t),-Math.cos(t),e(-.34,.34),-Math.sin(t),e(164,263),e(1,5),e(36,74))}a(1,-510,-602,-2025,.82,-.5,.11,218,4.2),a(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),a(1,820,902,-678,-1,-.39,-.2,210,2.74),a(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[r,t,i,s,n]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const h=this.craft[r];h.p.set(t,i,s),h.q.multiply($0.setFromAxisAngle(p0,n))}for(let r=0;r<68;r++){const t=this.craft[12+Math.floor(e(0,58))],i=this.craft[12+Math.floor(e(0,58))];if(t.side!==i.side){const s=this.pulse(t.p,t.side,i.p,t,!1),n=e(.1,.83)*Math.min(s.ttl,t.p.distanceTo(i.p)/1030);s.p.addScaledVector(s.velocity,n),s.age=n,s.ttl-=n}}for(const[r,t,i,s,n]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const h=this.burst(Te.set(t,i,s).applyMatrix4(this.ships[r].transform),n);h.age=e(.06,.51)}}burst(e,a,r,t=0){const i=this.blasts[this.blastIndex++%this.blasts.length];return i.live=!0,i.p.copy(e),r?i.velocity.copy(r).multiplyScalar(.28):i.velocity.setScalar(0),i.size=a,i.kind=t,i.age=0,i.seed=this.rng(0,95),i.ttl=t?.32:a>39?this.rng(2.7,4.7):this.rng(1.01,2.12),i}pulse(e,a,r,t,i){const s=this.pulses[this.beamIndex++%this.pulses.length];s.live=!0,s.p.copy(e),s.owner=t,s.side=a,s.large=i,s.player=t===this.pilot,s.velocity.subVectors(r,e);const n=s.velocity.length(),h=i?1560:this.inheritMotion?s.player?G0:Lo:s.player?1610:1030;if(s.velocity.setLength(h),this.inheritMotion&&t.velocity&&s.velocity.add(t.velocity),s.ttl=i?n/h:this.inheritMotion?s.player?.74:1.04:s.player?1.25:1.67,s.blocked=!1,this.obstruction){const l=s.velocity.length(),c=this.obstruction(e,Ze.copy(s.velocity).normalize(),s.ttl*l,t.transform?92:0);c<s.ttl*l-.001&&(s.blocked=!0,s.ttl=c/l)}return s.age=0,s}task(e){const a=e.members.find(l=>!l.death);if(e.lead=a,!a)return;const r=this.rng;let t=1/0,i;for(const l of this.wings){if(e.side===l.side)continue;const c=l.members.find(u=>!u.death);if(!c)continue;const d=c.p.distanceToSquared(a.p)*r(.56,1.48);d<t&&(t=d,i=c)}const s=a.p.distanceToSquared(this.pilot.p)<4800**2,n=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const l=e.id%2?1:-1;e.course.set(l*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(n||r()<.43||!i){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const l=n&&s?438:1830;e.course.add(Te.set(r(-l,l),r(-.56,.56)*l,r(-l,l))),s||e.course.lerp(Te.set(0,0,-800),.6)}else e.enemy=i;e.retask=this.time+r(2.91,6.04)}steer(e,a){const r=e.wing,t=r.lead,i=this.time;if(e.death||!t)return;r.enemy&&!r.enemy.death?Z.copy(r.enemy.p).addScaledVector(r.enemy.velocity,.41):Z.copy(r.course),t!==e&&t.p.distanceToSquared(e.p)<740**2&&(K0.copy(e.off).applyQuaternion(t.q).add(t.p).addScaledVector(t.velocity,.65),Z.lerp(K0,r.enemy?.67:.89));const n=r.id>=28,h=e.p.distanceToSquared(this.pilot.p)>(n?1150:3500)**2;h&&Z.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&i>r.hold&&!h&&!n&&Z.lerp(e.attack.p,t===e?.47:.26),Z.x+=Math.sin(e.phase+i*.965)*51,Z.y+=Math.cos(e.phase*.43+i*.76)*58,e.accel.subVectors(Z,e.p).setLength(n?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(h?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const c of this.craft){if(c===e||c.death)continue;const d=e.p.distanceToSquared(c.p);d<2809&&e.avoid.addScaledVector(Te.subVectors(e.p,c.p),Math.min(29,6520/(d+19))*(1-d/2809))}Xe.copy(e.p).addScaledVector(e.velocity,.71);for(const c of this.zones){if(c.p.distanceToSquared(Xe)>(c.reach+97)**2)continue;Ze.subVectors(Xe,c.p).applyQuaternion(c.inverse),Te.copy(c.radius).addScalar(82);const d=Ze.divide(Te).length();d<1.46&&(Ze.divide(Te).normalize().applyQuaternion(c.q),e.avoid.addScaledVector(Ze,d0(1.46-d,0,1)*860))}const l=this.pilot.p.distanceTo(e.p);l<54&&i>.29&&e.avoid.addScaledVector(Ze.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-l)),i<r.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,a){if(e.death){if(e.death-=a,e.death>0)return;e.death=0;let s=this.ships[e.side?1:0];for(let n=0;n<27;n++){const h=this.ships[n];h.side===e.side&&h.p.distanceToSquared(this.pilot.p)<s.p.distanceToSquared(this.pilot.p)&&(s=h)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(s.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const r=this.time;(this.tick+e.id)%6===0&&this.steer(e,a),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(Te.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,a).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,a),Le.copy(e.velocity).normalize(),_0.crossVectors(Le,u0).normalize();const t=d0(_0.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(r*2+e.phase);if(e.bank+=(t-e.bank)*(1-Math.exp(-4.6*a)),Y0.setFromRotationMatrix(Q0.lookAt(Te.setScalar(0),Le,u0)).multiply($0.setFromAxisAngle(p0,e.bank)),e.q.slerp(Y0,1-Math.exp(-6*a)),r>=e.seek){let s=.21,n=null;for(const h of this.craft){if(h.side===e.side||h.death)continue;le.subVectors(h.p,e.p);const l=le.length();if(l>1360||l<23)continue;const c=Le.dot(le)/l-l*26e-5;c>s&&(n=h,s=c)}if(e.side&&!this.respawn&&r>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const h=Le.dot(le.subVectors(this.pilot.p,e.p).normalize());h>.68&&(h>s||e.id%9===4)&&(n=this.pilot)}e.attack=n,e.seek=r+this.rng(.34,.71)}const i=e.attack;if(i&&!i.death&&r>e.next){const s=i.p.distanceTo(e.p),n=i===this.pilot?29:19;Z.copy(i.p).addScaledVector(i.velocity,s/1030),Z.add(Te.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(n)),Le.dot(le.subVectors(Z,e.p).normalize())>.57&&this.pulse(e.p,e.side,Z,e,!1),e.next=r+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let a=0;a<this.ships.length;a++){if(this.time<this.cooldowns[a])continue;const r=this.ships[a],t=this.ships[a>=16&&a<27?16+(a-16+1+Math.floor(e(0,5)))%11:(a+1+Math.floor(e(0,4))*2)%16];if(r.side===t.side){this.cooldowns[a]+=1;continue}const i=r.side?112:80,s=Xe.set(e(-i,i),r.side?55:48,e(-280,280)).applyMatrix4(r.transform),n=this.craft[Math.floor(e(0,this.craft.length))];if(a<16&&r.side!==n.side&&!n.death&&n.p.distanceToSquared(s)<1800**2)this.pulse(s,r.side,Z.copy(n.p).addScaledVector(n.velocity,.52),r,!1);else{const h=Z.set(e(-77,77),t.side?55:48,e(-291,272)).applyMatrix4(t.transform);this.pulse(s,r.side,h,r,!0)}this.cooldowns[a]=this.time+(a<10?e(.51,1.49):a<27?e(1.27,2.48):e(3.3,5.8))}}select(e=null){const a=this.pilot;e?Le.copy(e.direction):Le.copy(p0).applyQuaternion(a.q);let r=this.inheritMotion?.99927:.9958,t=-2;this.target=this.threat=null;for(const i of this.craft){if(i.death||!i.side)continue;le.subVectors(i.p,a.p);const s=le.length(),n=e?Te.subVectors(i.p,e.origin).normalize().dot(Le):le.dot(Le)/Math.max(.01,s),h=n-22e-5*s;h>t&&(this.threat=i,t=h);const l=n-s*(this.inheritMotion?9e-8:19e-7)+(i===this.lock?this.inheritMotion?48e-5:.0012:0);if(s<1760&&l>r){if(this.obstruction&&this.obstruction(a.p,Ze.copy(le).normalize(),s)<s-5)continue;r=l,this.target=i}}this.lock=this.target}release(e=null){const a=this.pilot;this.next=this.time+(this.inheritMotion?.172:.102);const r=this.fired++%2*2-1;Xe.set(5.07*r,-.28,-2).applyQuaternion(a.q).add(a.p);const t=this.target;if(!t)Z.copy(e?.origin??a.p).addScaledVector(Le,600);else{Z.copy(t.p),le.copy(t.velocity),this.inheritMotion&&le.sub(a.velocity);for(let i=0;i<2;i++)Z.copy(t.p).addScaledVector(le,Xe.distanceTo(Z)/(this.inheritMotion?G0:1610))}this.pulse(Xe,0,Z,a,!1),this.flash=.068}impact(e,a){if(e.live=!1,a===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const r=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,r-this.shield)),this.shield=Math.max(0,this.shield-r),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(a.p,48,a.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),a.hp-=e.player?1.23:this.inheritMotion?.18:1,a.hp>0){this.burst(e.p,8,a.velocity,1);return}a.death=this.rng(4,8),this.burst(a.p,26,a.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,a){const r=Math.min(e.ttl,a);if(e.age+=r,e.ttl-=a,e.p.addScaledVector(e.velocity,r),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let t=null,i=1/0;for(let s=e.side?-1:0;s<this.craft.length;s++){const n=s<0?this.pilot:this.craft[s];if(n.side===e.side||n.death||n.p.distanceToSquared(e.p)>120**2)continue;le.subVectors(e.p,n.p),Ht.subVectors(e.velocity,n.velocity);const h=d0(le.dot(Ht)/Math.max(.01,Ht.lengthSq()),0,r),l=e.player?this.inheritMotion?7.3:9.7:n===this.pilot?8:8.5;le.addScaledVector(Ht,-h).lengthSq()<l*l&&-h<i&&(i=-h,t=n)}t&&(e.p.addScaledVector(e.velocity,i),this.impact(e,t))}step(e,a,r=null){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const t of this.wings)(this.time>=t.retask||t.lead?.death)&&this.task(t);for(const t of this.craft)this.move(t,e);this.resolveSpacing?.(),this.barrage(),this.select(r),a&&!this.respawn&&this.time>=this.next&&this.release(r);for(const t of this.pulses)t.live&&this.travel(t,e);for(const t of this.blasts)t.live&&(t.age+=e,t.p.addScaledVector(t.velocity,e),t.age>=t.ttl&&(t.live=!1))}}const{sin:K,cos:St}=Math,{lerp:Je,smoothstep:Ve,clamp:kt}=$,Y=x(),m0=x(),eo=x(),g0=x(),to=x(),v0=x(),b0=new X,oo=new _,$i=new _,Gi=x(0,0,-1),io=48;class Xi extends Yi{constructor(e,a,r,t){super(a,t,!1),this.route=e,this.data=r.world.data,this.ground=R0(),this.column=e.sample(0,Ot()),this.pace=Xt(this.column.h),this.marker=e.sample(925,Ot()).p,this.preview=Ot(),this.offset=0,this.distance=0,this.lap=0,this.open=0,this.join(r),this.inheritMotion=!0,this.lead=632+77*K(1.17),this.point=Ot(),this.rng=be(958142),this.enemies=io*2,this.phase="ORBITAL PURSUIT",this.complete=!1,this.split=0;for(let i=0;i<5;i++){const s=+(i<2),n=s?io:i===2?6:10;for(let h=0;h<n;h++){const l=this.rng(0,de),c=(h+this.rng(-.34,.34))/n,d={id:this.craft.length,group:i,side:s,slot:h,rank:c,phase:l,hp:3,death:0,p:x(),velocity:x(),q:new _,bank:0,dev:x(),dv:x(),avoid:x(),stream:x(),last:x(),sight:x(),depth:0,next:this.rng(.18,s?22:3.8),r:this.rng(.5,1.15)};this.craft.push(d),this.form(d,0),d.p.copy(d.stream),d.velocity.copy(this.point.forward).multiplyScalar(this.pace),d.q.setFromRotationMatrix(b0.lookAt(Y.setScalar(0),d.velocity,this.point.up))}}for(let i=0;i<14;i++){const s=a[i],n=this.burst(Y.set(this.rng(-100,100),54,this.rng(-212,180)).applyMatrix4(s.transform),this.rng(39,124));n.age=this.rng(.1,1.44)}for(let i=0;i<5;i++)this.resolveSpacing();this.select()}join(e){const{p:a,forward:r,up:t}=this.column;this.pilot.p.copy(a),this.pilot.velocity.copy(r).multiplyScalar(this.pace),this.pilot.q.setFromRotationMatrix(b0.lookAt(Y.setScalar(0),r,t)),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.spin.setScalar(0),e.vector.setScalar(0),e.boost=e.kick=e.bank=0,e.drifting=e.airbrake=!1,e.lever=1,e.throttle=.9,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}form(e,a){const{rank:r,group:t,slot:i,phase:s}=e,n=this.high??1,h=.62+.38*n;let l,c,d;if(e.side){const M=t===0?-1:1,S=this.open*(.49+.51*n),b=a-3.65*r,L=b*.51+t*.59,R=(i%4-1.5)/1.5,k=i*2.39996+t*1.1+b*.41+K(b*.26+r*4),A=(.72+.28*K(r*Math.PI))*e.r,T=this.lead+M*(48+n*42)*K(.32*a+.88),V=Math.min(T-104,319+n*109);d=T+(1-2*r)*V+19*K(s+b),d+=(1-r)*(265+S*1520)+41*S*K(s+b*.35);const B=Je(.46,1.19,Ve(d,65,705)),q=K(L+.14)*102+K(5.7*r-.67*b)*56,O=M*(158+78*St(b*.62+t*.57)+this.split*235),me=131*St(k)*A+R*73+29*K(7*r+b*.53);l=B*(O*(1+S*.93)+q+me*(1+S*1.94)),c=B*(M*(73*K(b*.62+.97)+24)+42*K(L*1.36+2.4*r)+100*K(k)*A+34*K(s+.47*b)+this.split*M*97),c=c*(1+1.81*S)+B*(1-n)*(147+77*K(k*.67+s))}else if(t===2){const M=i%2?1:-1,S=Math.floor(i/2),b=Ve(K(a*.43+i*1.78-1),.28,1)*Ve(a,1,6);l=M*(26+S*27+9*K(a*.81+S)+b*58),c=(S===2?-16:6)+K(a*.93+i*2.1)*7+b*27,d=20+S*49+9*K(a*.78+i*.35)+b*140}else{const M=t===3?-1:1,S=a-1.85*r+.6*t,b=1-Ve(a,1,9);l=h*M*(134+70*St(S*.55)+48*K(4*r+S)+b*(220+120*r)+20*St(s+S)),c=h*(M*(68*St(S*.74)+88*b)+28*K(s+S*.68)+26),d=130+this.lead*.37-240*r+65*K(S*.67)+b*114}const u=this.route.sample(this.distance+d,this.point),p=Ve(u.h,140,600),m=this.open,f=Je(238,350,p)+m*Je(226,509,p),g=Je(Math.min(81,u.h-65),241+m*432,p);c=c<0?g*Math.tanh(c/g):f*Math.tanh(c/f);const v=l<0?u.port:u.starboard,y=Je(400,v+n*750,m),w=y*.73;Math.abs(l)>w&&(l=Math.sign(l)*(w+Math.tanh((Math.abs(l)-w)/(y-w))*(y-w))),e.stream.copy(u.p).addScaledVector(u.right,l).addScaledVector(u.up,c)}separate(e){const a=e.avoid.setScalar(0);for(const t of this.craft){if(e===t||t.death)continue;const i=e.p.distanceToSquared(t.p);if(e.depth>t.depth&&(e.side||!t.side)){const n=e.sight.distanceToSquared(t.sight);if(n<.095*.095){const h=Math.sqrt(n),l=kt(33/Math.max(100,t.depth),.042,.095);h<l&&a.addScaledVector(Y.subVectors(e.sight,t.sight),260*(1-h/l)/Math.max(.004,h))}}if(i>6724)continue;const s=Math.max(.01,Math.sqrt(i));if(s<54){Y.subVectors(e.p,t.p).divideScalar(s);const n=kt(eo.subVectors(t.velocity,e.velocity).dot(Y),0,138);a.addScaledVector(Y,(54-s)*(8.1+.163*n))}e.group===t.group&&(a.addScaledVector(Y.subVectors(t.dv,e.dv),.33),a.addScaledVector(Y.subVectors(t.dev,e.dev),.41))}const r=e.p.distanceTo(this.pilot.p);r<28&&a.addScaledVector(Y.subVectors(e.p,this.pilot.p),460/Math.max(r,.1)-460/28),a.clampLength(0,412)}move(e,a){if(e.death)return;(this.tick+e.id)%5===0&&this.separate(e),this.form(e,this.time);const r=this.point;if(e.dv.addScaledVector(e.avoid,a).addScaledVector(e.dev,-5.5*a).multiplyScalar(Math.exp(-5.65*a)),e.dev.addScaledVector(e.dv,a).clampLength(0,32),to.copy(e.p),e.p.copy(e.stream).add(e.dev),r.h<4e3){const s=E0(Y.copy(e.p).applyQuaternion(this.route.rotation).add(this.route.origin),this.ground),n=mo(this.data,s.x,s.y),h=s.height-Math.max(0,n)-Je(29,51,Ve(n,-6,14));h<40&&e.p.addScaledVector(Y.subVectors(e.p,this.route.base).normalize(),h<=-40?-h:(40-h)**2/160)}e.last.copy(e.velocity),e.velocity.subVectors(e.p,to).divideScalar(a),g0.copy(e.velocity).addScaledVector(r.forward,Math.max(0,165-this.pace)).normalize();const t=Y.subVectors(e.velocity,e.last).dot(r.right)/a,i=kt(.008*t+.16*K(1.72*this.time+e.phase),-1.26,1.26);e.bank+=(i-e.bank)*se(4.6,a),oo.setFromRotationMatrix(b0.lookAt(Y.setScalar(0),g0,r.up)).multiply($i.setFromAxisAngle(Gi,e.bank)),e.q.slerp(oo,se(8.6,a)),this.time>e.next&&this.volley(e)}resolveSpacing(){for(const e of this.craft)if(!e.death)for(let a=-1;a<e.id;a++){const r=a<0?this.pilot:this.craft[a];if(r.death)continue;const t=e.p.distanceToSquared(r.p);if(t>=289)continue;const i=Math.sqrt(t);Y.subVectors(e.p,r.p).multiplyScalar((17-i)/Math.max(.01,i*(a<0?1:2))),e.p.add(Y),e.dev.add(Y),a>=0&&(r.p.sub(Y),r.dev.sub(Y))}}volley(e){if(e.next=this.time+(e.side?this.rng(17,31):this.rng(1.26,3.2)),e.side&&e.rank<.53)return;let a=null,r=1e6;if(e.side&&this.rng()<.24&&e.depth<1450)a=this.pilot;else for(const s of this.craft){if(e.side===s.side||s.death)continue;m0.subVectors(s.p,e.p);const n=m0.length();if(n<50||n>1350)continue;const h=m0.dot(g0)/n;if(!e.side&&h<.68)continue;const l=(n+(1-h)*390)*this.rng(.56,1.5);l<r&&(a=s,r=l)}if(!a)return;const t=e.p.distanceTo(a.p),i=e.side?22:27;v0.copy(a.p).addScaledVector(eo.subVectors(a.velocity,e.velocity),t/Lo),v0.add(Y.set(this.rng(-i,i),this.rng(-i,i),this.rng(-i,i))),this.pulse(e.p,e.side,v0,e,!1)}barrage(){this.distance<10500&&super.barrage()}impact(e,a){super.impact(e,a),a.side&&a.death&&this.enemies--}advance(e,a,r,t=null){if(this.complete)return;Oi(e,a,r);const{route:i,pilot:s,column:n}=this;s.p.subVectors(e.position,i.origin).applyQuaternion(i.inverse),s.velocity.copy(e.velocity).applyQuaternion(i.inverse),s.q.copy(e.orientation).premultiply(i.inverse);const h=Xt(n.h);this.pace+=(h-this.pace)*se(h<this.pace?2.78:2.21,a),this.distance+=this.pace*a,this.distance>=i.length&&(this.distance-=i.length,this.lap++),i.sample(this.distance,n);const l=n.h;this.high=Ve(l,590,4600),this.open=Ve(this.distance,15400,25900)*(1-Ve(this.distance,i.length-24e3,i.length-4500)),this.offset=s.p.distanceTo(n.p),this.lead=Je(499,632,this.high)+77*K(this.time*.76+1.17);const c=kt(this.pace*1.38,645,2200);this.pullUp=e.clearance<1500&&e.downrate>72&&e.clearance<105+e.downrate*2.27,this.jet=e.jet;const d=kt(Y.subVectors(s.p,n.p).dot(n.forward),-310,850);this.marker.copy(i.sample(this.distance+c+d,this.preview).p),this.split=Ve(this.distance,i.exit-3100,i.exit)*(1-Ve(this.distance,i.exit,i.exit+5200)),this.phase=this.distance>i.length-28e3?"STATION FLYBY":this.distance>i.exit?l<17300?"CLIMB OUT":"RETURN TO STATION":this.split>0?"BREAKAWAY":l<650?"CANYON RUN":l<5500?"LOW APPROACH":l<29800?"ATMOSPHERIC ENTRY":l>=39900?"ORBITAL PURSUIT":"TRANSFER BURN";for(const u of this.craft)u.death||(u.depth=u.sight.subVectors(u.p,this.pilot.p).length(),u.sight.multiplyScalar(1/Math.max(1,u.depth)));super.step(a,r.firing,t),this.complete=!this.enemies}}function Zi(){const o=document.querySelector("#scope"),e=o.getContext("2d"),a=x(),r=x(),t=[];return(i,s,n)=>{if(o.hidden=!i,!i||o.parentElement.hidden)return;const h=innerWidth,l=innerHeight,c=Math.min(1.6,devicePixelRatio);(o.width!==Math.round(h*c)||o.height!==Math.round(l*c))&&(o.width=Math.round(h*c),o.height=Math.round(l*c)),e.setTransform(c,0,0,c,0,0),e.clearRect(0,0,h,l);const d=v=>{a.copy(v).applyMatrix4(s.matrixWorld).applyMatrix4(n.matrixWorldInverse);const y=a.z<-.2;return a.applyMatrix4(n.projectionMatrix),a.set((a.x+1)*h*.5,(1-a.y)*l*.5,a.z),y},u=i.pilot;if(i.damage>0){const v=e.createRadialGradient(h*.5,l*.5,0,h*.5,l*.5,h*.55);v.addColorStop(0,"#ec431000"),v.addColorStop(1,"rgba(255,68,15,"+i.damage*.52+")"),e.fillStyle=v,e.fillRect(0,0,h,l)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,t.length=0;for(const v of i.craft)!v.side||v.death||(v.range=u.p.distanceTo(v.p),v.range<1680&&d(v.p)&&a.x>21&&a.x<h-21&&a.y>52&&a.y<l-68&&(v.x=a.x,v.y=a.y,t.push(v)));t.sort((v,y)=>v===i.target?-1:y===i.target?1:v.range-y.range);for(let v=0;v<Math.min(t.length,3);v++){const y=t[v],w=y.x,M=y.y,S=Math.min(42,Math.max(10,l*9/(25+y.range)));e.beginPath(),y===i.target?(e.strokeStyle=e.fillStyle=i.hit>0?"#fff5ca":"#ffac74",e.moveTo(w,M-S),e.lineTo(w+S,M),e.lineTo(w,M+S),e.lineTo(w-S,M),e.closePath(),e.fillText(Math.round(y.range)+" M",w,M+S+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(w-4,M-S-4),e.lineTo(w,M-S),e.lineTo(w+4,M-S-4)),e.stroke()}if(d(i.marker)&&a.x>36&&a.x<h-36&&a.y>61&&a.y<l-70){const v=a.x,y=a.y;e.strokeStyle="#9de7f5db",e.lineWidth=1.65,e.beginPath();for(const w of[-1,1])e.moveTo(v+21*w,y-6),e.lineTo(v+14*w,y),e.lineTo(v+21*w,y+6);e.stroke()}else{r.copy(i.marker).applyMatrix4(s.matrixWorld).applyMatrix4(n.matrixWorldInverse);const v=Math.atan2(-r.y,r.x);e.save(),e.translate(h*.5+Math.cos(v)*Math.min(l*.46,h*.39),l*.5+Math.sin(v)*l*.32),e.rotate(v),e.strokeStyle="#acecfd",e.lineWidth=2.2,e.beginPath();for(let y=0;y<2;y++)e.moveTo(-9+y*8,-7),e.lineTo(-1+y*8,0),e.lineTo(-9+y*8,7);e.stroke(),e.restore()}const m=i.respawn?"RELAUNCH  "+Math.ceil(i.respawn):i.pullUp?"PULL UP":i.time-i.lastKill<.89?"INTERCEPT  +1":"";m&&(e.fillStyle="#ffe6b7",e.fillText(m,h/2,l*.18));const f=h<700?87:34,g=h/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",g,f+1),e.fillText("HULL",g,f+17);for(const[v,y]of[i.shield,u.hp].entries())e.fillStyle="#111922c0",e.fillRect(g+35,f-5+v*16,87,4),e.fillStyle=v===1?"#eee1c9":"#93d7f3",e.fillRect(g+35,f-5+v*16,y*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(i.eliminations).padStart(2,"0"),g+136,f+10)}}function xa(o,e,a,r,t,i,s,n){const h=new Vt,l=x(),c=x(),d=new _,u=Zi(),p=new Oo;let m,f,g,v,y,w,M=!1;function S(){if(y??=Ki(i.world.data),ci(i,Ao),i.battle=!0,i.world.survey(i),l.copy(y.origin),h.quaternion.copy(y.rotation),!v){g=Qi();const k=i.light.clone().applyQuaternion(y.inverse);v=Ri(h,e,a,r,t,g,k,n),w=Fi(h,a.noise.value,g),o.add(h)}f=new Xi(y,g,i,v.clearance.obstruction),m=null,M=!0,h.visible=!0,document.body.classList.add("battle")}function b(k,A){const T=f.fired,V=f.eliminations,B=f.damage;let q=null;m&&A.pointer&&(p.setFromCamera(A.pointer,m),q=p.ray,i.range<26e3&&q.origin.sub(i.position),q.origin.applyQuaternion(y.inverse).add(f.pilot.p),q.direction.applyQuaternion(y.inverse)),f.advance(i,k,A,q),f.pilot.p.lengthSq()<19e3**2&&(f.pilot.jolt=0,v.clearance.contact(f.pilot),f.pilot.jolt&&(i.jolt=Math.max(f.pilot.jolt,i.jolt)),f.toWorld(i)),f.fired!==T&&s.event("pulse"),V!==f.eliminations&&s.event("break"),f.damage>B&&(i.jolt=.55,s.event("impact"))}function L(k){if(!i.battle){M&&(M=h.visible=!1,document.body.classList.remove("battle"),a.shared.flashLight.value.w=a.shared.ionLight.value.w=0,a.shared.occlusion.value=1,u(null));return}if(h.position.subVectors(l,i.position),h.updateMatrixWorld(),f.pilot.p.lengthSq()<19e3**2){const A=f.pilot.p;c.copy(k.position).applyQuaternion(y.inverse).add(A),v.clearance.clip(A,c),k.position.subVectors(c,A).applyQuaternion(h.quaternion),k.updateMatrixWorld()}m=k,v.update(f,k),w(f),u(f,h,k)}function R(){return i.battle&&c.copy(i.up).applyQuaternion(d.copy(i.orientation).invert()),i.battle?{battle:{time:f.time,phase:f.phase,distance:f.distance,lap:f.lap,remaining:f.enemies,complete:f.complete,throttle:i.lever,drift:i.drifting,jet:i.jet,airbrake:i.airbrake,separation:f.offset,boost:i.boost,eliminations:f.eliminations,fired:f.fired,hits:f.streak,shield:f.shield,hull:f.pilot.hp,lost:f.lost,ships:g.length,fighters:f.craft.filter(k=>!k.death).length,bank:Math.atan2(c.x,c.y),tally:f.tally.slice()}}:{}}return{start:S,step:b,update:L,stats:R,get readout(){return f}}}export{pa as A,ua as B,da as C,fa as D,ci as E,ia as F,ji as G,At as H,M0 as I,Et as J,ra as K,oa as L,aa as M,ca as N,Ci as O,t0 as P,la as Q,na as R,sa as S,de as T,va as U,pi as V,ba as W,xa as X,Ue as a,R0 as b,te as c,ti as d,Ke as e,ht as f,Yt as g,Dt as h,Me as i,ri as j,ai as k,E0 as l,C0 as m,ni as n,ii as o,si as p,tt as q,be as r,se as s,mo as t,It as u,x as v,Ee as w,ma as x,ha as y,ga as z};
