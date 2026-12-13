import{f as L0,C as Ke,M as $,cf as T0,cg as ae,h as V0,i as ut,az as Et,k as Ze,ch as l0,g as qt,u as _t,ap as Wt,ar as Ot,z as Je,a as Ht,aU as Nt,P as c0,c5 as gt,D as Qe,ci as st,x as Ut,ai as dt,L as f0,K as ht,av as d0,V as Ct,cj as se,ck as D0,O as R0,d as F0,cl as h0,S as E0,cm as It,cn as rt,co as u0,cp as bt,cq as p0,F as C0,aM as I0,cr as P0,bD as j0,bH as m0,cs as q0}from"./three-core-CIaRHrjG.js";import"./three-renderer-CGFbzGMq.js";import{M as _0}from"./spatial-index-C85vanq0.js";const oe=2*Math.PI,x=(o=0,e=0,i=0)=>new L0(o,e,i);function me(o){return(e=0,i=1)=>(o=Math.imul(1664525,o)+1013904223>>>0,e+(i-e)*o/4294967296)}const Lt=new Map;function Pt(o){return o.isColor?o:(Lt.has(o)||Lt.set(o,new Ke(o)),Lt.get(o))}const Mt=(o,e)=>Pt(o).clone().multiplyScalar(e),W0=x(1,1,1),O0=x(0,0,1),Gt=o=>o.isQuaternion?o:new ae().setFromEuler(new l0(...o)),H0=x(),N0=x(),ce=x(),De=x();class St{constructor(e=1,i=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new $,this.tile=e,this.rand=me(i)}at(e,i,t,a,n){const r=this.m;this.m=r.clone().multiply(new $().compose(x(e,i,t),Gt(a),W0)),n(),this.m=r}face(e,i,t,a){const n=e[0],r=e[1],s=e[2],f=Pt(i);ce.crossVectors(H0.subVectors(r,n),N0.subVectors(s,n)).normalize();const c=Math.abs(ce.x),l=Math.abs(ce.y),d=Math.abs(ce.z),h=c>l&&c>d?"z":"x",p=l>c&&l>d?"z":"y";ce.transformDirection(this.m);const m=this.p.length/3,u=a?a[0]:this.rand(),v=a?a[1]:this.rand();for(let b=0;b<e.length;b++){const g=e[b];De.copy(g).applyMatrix4(this.m),this.p.push(De.x,De.y,De.z),this.n.push(ce.x,ce.y,ce.z),this.c.push(f.r,f.g,f.b),t?this.uv.push(...t[b]):this.uv.push(u+g[h]/this.tile,v+g[p]/this.tile),b>1&&this.idx.push(m,m+b-1,m+b)}}box(e,i,t,a,n,r,s,f){const c=e-a/2,l=e+a/2,d=i-n/2,h=i+n/2,p=t-r/2,m=t+r/2,u=x(c,d,p),v=x(l,d,p),b=x(c,h,p),g=x(l,h,p),y=x(c,d,m),w=x(l,d,m),M=x(c,h,m),z=x(l,h,m);if(f){const P=Gt(f),j=x(e,i,t);for(const N of[u,v,b,g,y,w,M,z])N.sub(j).applyQuaternion(P).add(j)}this.blocks.push(this.p.length/3),this.face([u,b,g,v],s),this.face([y,w,z,M],s),this.face([M,z,g,b],s),this.face([u,v,w,y],s),this.face([u,y,M,b],s),this.face([v,g,z,w],s)}skin(e,i,t=!0){const a=e[0].length,n=Array.from({length:a},()=>[this.rand(),this.rand()]);for(let r=1;r<e.length;r++){const s=e[r],f=e[r-1];for(let c=0;c<a;c++){const l=(c+1)%a;this.face([f[c],f[l],s[l],s[c]],typeof i=="function"?i(r-1,c):i,null,n[c])}}t&&(this.face([...e[0]].reverse(),typeof i=="function"?i(0,-1):i),this.face(e.at(-1),typeof i=="function"?i(e.length-2,-1):i))}hull(e,i,t=!0){this.skin(e.map(([a,n,r,s,f=.28,c=0])=>{const l=Math.min((s-r)*.42,n*f),d=n*(1-f);return[x(c+n,r+l,a),x(c+n,s-l,a),x(c+d,s,a),x(c-d,s,a),x(c-n,s-l,a),x(c-n,r+l,a),x(c-d,r,a),x(c+d,r,a)]}),i,t)}surface(e,i,t=!0,a=!0,n=.64,r){const s=e[0].length,f=a?s:s-1,c=this.rand(),l=this.rand(),d=[],h=e.map((u,v)=>{let b=0;const g=[];for(let y=0;y<=f;y++){const w=u[y%s];y&&(b+=w.distanceTo(u[y-1]));const M=v?d[v-1][y][1]+w.distanceTo(e[v-1][y%s])/this.tile:l;g.push(r?r(v,y):[c+b/this.tile,M])}return d.push(g),u.map((y,w)=>{const M=u[(w+1)%s],z=u[(w+s-1)%s];return!a&&w===0?M.clone().sub(y).normalize():!a&&w===s-1?y.clone().sub(z).normalize():M.clone().sub(y).normalize().add(y.clone().sub(z).normalize()).normalize()})}),p=e.slice(1).map((u,v)=>u.map((b,g)=>b.clone().sub(e[v][g]).normalize())),m=(u,v,b,g)=>{const y=v%s,w=p[b][y],M=p[2*u-b-1]?.[y],z=M&&w.dot(M)>n?w.clone().add(M):w;return ce.crossVectors(h[u][y],z).transformDirection(this.m),De.copy(e[u][y]).applyMatrix4(this.m),this.p.push(De.x,De.y,De.z),this.n.push(ce.x,ce.y,ce.z),this.c.push(g.r,g.g,g.b),this.uv.push(...d[u][v]),this.p.length/3-1};for(let u=0;u<e.length-1;u++){let v,b,g;for(let y=0;y<f;y++){const w=typeof i=="function"?i(u,y):i;if(w===null){g=null;continue}const M=Pt(w);g!==M&&(v=m(u,y,u,M),b=m(u+1,y,u,M));const z=m(u,y+1,u,M),P=m(u+1,y+1,u,M);this.idx.push(v,z,P,v,P,b),g=M,v=z,b=P}}t&&a&&(this.face(e[0].slice().reverse(),typeof i=="function"?i(0,-1):i),this.face(e.at(-1),typeof i=="function"?i(e.length-2,-1):i))}fair(e,i,t=.64,a=24,n=2,r=!0){const s=e.map(([h,p,m,u,v,b=0])=>[h,p,m,u,b]),f=h=>Math.sign(h)*Math.pow(Math.abs(h)<1e-8?0:Math.abs(h),t),c=(h,p)=>(s[h+1][p]-s[h][p])/(s[h+1][0]-s[h][0]),l=(h,p)=>{if(h===0)return c(0,p);if(h===s.length-1)return c(h-1,p);const m=c(h-1,p),u=c(h,p);return m*u>0?2*m*u/(m+u):0},d=[];for(let h=0;h<s.length-1;h++){const p=s[h],m=s[h+1];for(let u=0;u<n+(h===s.length-2?1:0);u++){const v=u/n,b=v*v*(3-2*v),g=v*(1-v)*(m[0]-p[0]),[y,w,M,z,P]=p.map((j,N)=>j+(m[N]-j)*b+g*((1-v)*l(h,N)-v*l(h+1,N)));d.push(Array.from({length:a},(j,N)=>{const W=oe*N/a;return x(P+w*f(Math.cos(W)),(M+z+(z-M)*f(Math.sin(W)))*.5,y)}))}}this.surface(d,typeof i=="function"?(h,p)=>i(Math.floor(h/n),p<0?-1:Math.round((p+.5)*8/a)%8):i,r)}barrel(e,i,t,a,n=32,r=!1){this.surface(t.map(([s,f,c=f])=>Array.from({length:n},(l,d)=>{const h=oe*d/n;return x(e+f*Math.cos(h),i+c*Math.sin(h),s)})),a,r,!0,.9)}hose(e,i,t,a=6,n=e.length*2){const r=new T0(e.map(c=>x(...c))),s=r.computeFrenetFrames(n,!1),f=r.getSpacedPoints(n).map((c,l)=>Array.from({length:a},(d,h)=>{const p=oe*h/a;return c.clone().addScaledVector(s.normals[l],i*Math.cos(p)).addScaledVector(s.binormals[l],i*Math.sin(p))}));this.surface(f,t,!1)}lathe(e,i,t,a,n=16,r=!0){this.skin(t.map(([s,f,c=f])=>Array.from({length:n},(l,d)=>{const h=(d+.5)*oe/n;return x(e+f*Math.cos(h),i+c*Math.sin(h),s)})),a,r)}tube(e,i,t,a,n,r,s=12,f){f?this.at(e,i,t,f,()=>this.lathe(0,0,[[-n/2,a],[n/2,a]],r,s)):this.lathe(e,i,[[t-n/2,a],[t+n/2,a]],r,s)}beam(e,i,t,a,n=t,r=4){const s=x(...e),f=x(...i),c=s.clone().lerp(f,.5),l=s.distanceTo(f),d=new ae().setFromUnitVectors(O0,f.sub(s).normalize());this.at(...c.toArray(),d,()=>{r===4?this.box(0,0,0,t,n,l,a):this.tube(0,0,0,t/2,l,a,r)})}plate(e,i,t,a,n=0){let r=0,s=0,f=0;for(let l=0;l<e.length;l++){const[d,h]=e[l],[p,m]=e[(l+1)%e.length];r+=d,s+=h,f+=d*m-h*p}r/=e.length,s/=e.length,f>0&&(e=e.slice().reverse());const c=(l,d=0)=>e.map(([h,p])=>x(h+(r-h)*d,l,p+(s-p)*d));n?this.skin([c(i,n),c(i+(t-i)*.28),c(t-(t-i)*.28),c(t,n)],a):this.skin([c(i),c(t)],a)}coat(e,i=1){const t=this.p.length/3;e(),this.coatings??=[],this.coatings.push([t,this.p.length/3,i])}mesh(e,i,t=!0){if(!this.idx.length)return;const a=new V0;if(a.setAttribute("position",new ut(this.p,3)),i.userData.unlit||a.setAttribute("normal",new ut(this.n,3)),a.setAttribute("color",new ut(this.c,3)),this.coatings){const r=new Uint8Array(this.p.length/3);for(const[s,f,c]of this.coatings)r.fill(Math.round(c*255),s,f);a.setAttribute("coating",new Et(r,1,!0))}if(i.userData.unlit||a.setAttribute("uv",new ut(this.uv,2)),this.blocks.length&&i.isShaderMaterial){const r=new Float32Array(4*this.p.length/3),s=(f,c)=>.5*x().fromArray(this.p,3*f).distanceTo(x().fromArray(this.p,3*c));for(const f of this.blocks)for(let c=f;c<f+24;c+=4){const l=s(c,c+1),d=s(c,c+3),h=Math.max(1e-4,Math.min(l*.36,d*.36,.0035*this.tile)),p=l/h,m=d/h;r.set([-p,-m,p,m,p,-m,p,m,p,m,p,m,-p,m,p,m],c*4)}a.setAttribute("seams",new Et(r,4))}a.setIndex(this.idx);const n=new Ze(a,i);return n.castShadow=t,a.computeBoundingSphere(),e.add(n),n}}function jo(...o){return(e,i,t,a,n)=>{const r=s=>s===o.length?n():o[s].at(e,i,t,a,()=>r(s+1));r(0)}}const Pe={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function U0(o){const e=x(-.287,1.578,-3.193),i={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new $},readingClip:{value:new $},readingDepth:{value:null}};function t(n,r,s){const c=new qt(1280,1280,_t);c.compareFunction=o?Wt:Ot,c.minFilter=c.magFilter=Je;const l=new Ht(1280,1280,{depthTexture:c,format:Nt}),d=new c0(105,1,.09,2.32);d.position.copy(e),d.lookAt(0,.893,-3.934),d.updateMatrixWorld();const h=new gt({colorWrite:!1,side:Qe}),p=new st;for(const u of[...r,s])p.add(new Ze(u.geometry,h));const m=n.getRenderTarget();n.setRenderTarget(l),n.clear(),n.render(p,d),n.setRenderTarget(m),i.readingClip.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),i.readingDepth.value=c,h.dispose()}function a(n,r){i.reading.value=r,n.updateMatrix(),i.seatFromWorld.value.copy(n.matrix).invert()}return{prepare:t,follow:a,uniforms:i}}const B0=`
  uniform mat4 readingClip,seatFromWorld;
  uniform vec3 bulb;
  uniform float reading;
  uniform sampler2DShadow readingDepth;
`,G0=`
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
`;function Q0(){const o=document.createElement("canvas"),e=1024,i=me(29471);o.width=o.height=e;const t=o.getContext("2d"),a=(l,d,h,p,m,u,v=130,b=0)=>{if(t.fillStyle="rgb("+m+","+u+","+v+")",!b)return t.fillRect(l,d,h,p);t.beginPath(),t.roundRect(l,d,h,p,b),t.fill()},n=(l,d)=>{a(l-3,d-3,6,6,54,68,145,3),a(l-2,d-2,4,4,112,199,94,2),a(l-1,d-1,2,2,88,71,188,1)},r=(l,d,h,p)=>{a(l-1,d-2,h+2,p+4,87,107,112,5),a(l,d,h,p,111,201,140,4),a(l+2,d+2,h-4,p-4,132,241,91,3)};a(0,0,e,e,36,21,179);for(let l=0;l<2;l++)for(let d=0;d<4;d++){const h=d*256,p=l*512;a(h+1,p+2,254,508,60,136,119,3),a(h+3,p+5,250,502,91,203,102,6);const m=Math.floor(i(101,173));for(let u=0;u<2;u++)a(h+12+u*111,p+20,107,468,92,Math.floor(i(170,211)),m,6);r(h+117,p+19,9,473),r(h+14,p+16,9,479),r(h+217,p+16,9,474);for(const u of[48,98,391,462])r(h+12,p+u,214,10);a(h+229,p+8,19,490,82,174,152,4);for(let u=14;u<502;u+=36)for(let v of[8,239])n(h+v,p+u);for(let u=22;u<220;u+=28)for(let v of[10,502])n(h+u,p+v);(d+l)%3!==2&&(a(h+46,p+65,57,21,63,21,185,2),a(h+49,p+67,51,15,67,59,127),a(h+52,p+70,44,3,65,146));for(let u=0;u<4;u++){const v=h+(u%2?205:38),b=p+(u>1?373:134);a(v-5,b-5,10,10,65,27,115,5),n(v,b)}if(d===2||l===0)for(let u=0;u<13;u++)a(h+41+5*u,p+411,3,i(7,23),89,65,154)}const s=t.getImageData(0,0,e,e).data,f=new Uint8ClampedArray(s.length);for(let l=0;l<e;l++)for(let d=0;d<e;d++){const h=4*(d+e*l),p=s[4*((d+1023)%e+e*l)]-s[4*((d+1)%e+e*l)],m=s[4*(d+e*((l+1023)%e))]-s[4*(d+e*((l+1)%e))];f[h]=128+p*1.93,f[h+1]=128+m*1.93,f[h+2]=s[h+1],f[h+3]=s[h+2]+.63*(Math.abs(p)+Math.abs(m))}const c=new Ut(new Uint8Array(f.buffer),e,e);return c.generateMipmaps=!0,c.wrapS=c.wrapT=dt,c.minFilter=f0,c.magFilter=Je,c.anisotropy=4,c.needsUpdate=!0,c}function qo(o,e,i,t,a,n,r=16){const s=r*5,f=Array.from({length:2*n+1},(l,d)=>{const h=i+(t-i)*d/(2*n);return Array.from({length:s},(p,m)=>{const u=m*oe/s,v=e+.009*(d%2)-.005*(m%5===0);return x(Math.cos(u)*v,Math.sin(u)*v,h)})}),c=Array.from({length:n*r},(l,d)=>Mt(a,.952+.065*Math.cos(152*d)));o.surface(f,(l,d)=>c[Math.floor(l/2)*r+Math.floor(d/5)],!1,!0,.64,(l,d)=>[d/20,l/4])}function _o(o,e,i,t,a,n,r=!1,s=1){const f=new Ke(s,r?1:0,e*.819),c=40,l=(h,p)=>{const m=[],u=[];for(let v=0;v<c;v++){const b=Math.cos(oe*v/c)*h,g=Math.sin(oe*v/c)*h;u.push(x(e+a*b,i+a*g,t-n*p)),m.push([b,g])}return{points:u,uv:m}};let d=l(1,0);for(const[h,p]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const m=l(h,p);for(let u=0;u<c;u++){const v=(u+1)%c;o.face([d.points[u],d.points[v],m.points[v],m.points[u]],f,[d.uv[u],d.uv[v],m.uv[v],m.uv[u]])}d=m}o.face(d.points,f,d.uv)}function Y0(o,e){return new ht({uniforms:{noise:{value:o},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const Fe=x(.236,.204,-1).normalize(),lt=x(.27,-.7,-.66).normalize(),jt=Fe.dot(lt)+.014;function v0(o,e){const i=new Ut(o,e,e);return i.wrapS=i.wrapT=dt,i.generateMipmaps=!0,i.minFilter=D0,i.magFilter=Je,i.needsUpdate=!0,i}function Wo(){const o=me(1649),e=512,i=new Uint8Array(e*e*4);for(let t=0;t<4;t++){let a=1,n=0;const r=new Float32Array(e*e);for(let s=t===3?64:8;s<=e;s*=2){const f=Float32Array.from({length:s*s},()=>o());for(let c=0,l=0;c<e;c++){const d=c*s/e,h=Math.floor(d),p=(h+1)%s*s,m=d-h,u=m*m*(3-2*m);for(let v=0;v<e;v++,l++){const b=v*s/e,g=Math.floor(b),y=(g+1)%s,w=b-g,M=w*w*(3-2*w);r[l]+=a*((1-u)*(f[g+h*s]*(1-M)+f[y+h*s]*M)+u*(f[g+p]*(1-M)+f[y+p]*M))}}n+=a,a*=t===3?.91:.62}for(let s=0;s<r.length;s++)i[4*s+t]=Math.min(255,Math.max(0,128+400*(r[s]/n-.5)))}return v0(i,e)}function $0(){const e=document.createElement("canvas");e.width=e.height=1536;const i=e.getContext("2d",{willReadFrequently:!0}),t=me(901);function a(c,l,d,h,p){i.fillStyle="rgb("+p+","+p+","+p+")",i.fillRect(c,l,d,h)}a(0,0,1536,1536,52);function n(c,l,d,h){if(d>335||h>390||d*h>36e3||d*h>13e3&&t()<.33){if(d>h*t(.7,1.3)){let m=Math.floor(d*t(.33,.67));n(c,l,m,h),n(c+m,l,d-m,h)}else{let m=Math.floor(h*t(.32,.66));n(c,l,d,m),n(c,l+m,d,h-m)}return}const p=t(171,234);if(a(c+2,l+2,d-3,h-3,247),a(c+3,l+3,d-4,h-4,p),t()<.55){const m=t()>.5?5:d-7;for(let u=7;u<h-4;u+=t(16,37))a(c+m,l+u,2,3,78),a(c+m,l+u+2,2,1,255)}if(t()<.27&&h>64&&d>47){let m=c+t(7,d-41),u=l+t(8,h-49);if(a(m,u,32,41,106),a(m+2,u+2,28,37,p),t()<.56)for(let v=4;v<36;v+=4)a(m+4,u+v,24,2,41);else a(m+4,u+5,14,3,75),a(m+4,u+10,6,2,84)}if(t()<.44){let m=c+t(4,d-20),u=l+t(4,h-23);a(m,u,13,4,60);for(let v=0;v<5;v++)a(m,u+7+v*2,t(6,18),.8,90)}for(let m=0;m<6;m++)a(c+t(4,d-5),l+t(5,h-5),t(.5,4),t(4,22),p*t(.8,1.1))}n(0,0,1536,1536);for(let c=0;c<6200;c++){const l=t(0,1536),d=t(0,1536),h=t(1,36);i.strokeStyle=t()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",i.lineWidth=t(.45,1.4),i.beginPath(),i.moveTo(l,d),i.lineTo(l+t(-.32,.32)*h,d+h),i.stroke()}const r=i.getImageData(0,0,1536,1536).data,s=new Uint8Array(r.length);for(let c=0,l=0;c<1536;c++)for(let d=0;d<1536;d++,l+=4){const h=r[l],p=t(-1,1),m=r[d>0?l-4:l+4*1536-4]-r[d<1535?l+4:l-4*1536+4],u=r[c>0?l-4*1536:l+r.length-4*1536]-r[c<1535?l+4*1536:l-r.length+4*1536];s[l]=128+m*.337+p*4.5,s[l+1]=128+u*.337+p*4.5,s[l+2]=Math.min(255,Math.max(0,h+p*19)),s[l+3]=Math.min(255,(Math.abs(m)+Math.abs(u))*t(.08,1.15)+(t()<.007?173:0))}const f=v0(s,1536);return f.anisotropy=4,f}function Re(o,e,i,t){const a=new qt(o,o,_t);a.compareFunction=t?Wt:Ot,a.minFilter=a.magFilter=Je;const n=new Ht(o,o,{depthTexture:a,format:Nt}),r=new R0(-e,e,e,-e,.1,i),s=new $,f=new gt({colorWrite:!1,side:F0});function c(l,d,h,p=Fe){r.position.copy(h).addScaledVector(p,i*.5),r.lookAt(h),r.updateMatrixWorld();const m=[];d.traverseVisible(u=>{!u.isMesh&&!u.isPoints&&!u.isSprite||(m.push([u,u.material]),u.castShadow?u.material=f:u.visible=!1)}),l.setRenderTarget(n),l.clear(),l.render(d,r),s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),l.setRenderTarget(null);for(const[u,v]of m)u.visible=!0,u.material=v}return{map:a,matrix:s,draw:c}}const g0=`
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
`,X0=`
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
`,K0=`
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
  ${B0}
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

${g0}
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
      ${G0}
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
`;function Oo(o,e=4096,i=!1,t,a){const n=Re(2048,87,390,i),r=Re(1792,12.8,365,i),s=Re(e,2330,10500,i),f=Re(1024,11.5,44,i),c=Re(1024,1.45,28,i),l={value:c.map},d={value:c.matrix},h=x(),p=new ae,m=Re(512,11.5,44,i),u=x(-283,229,-401),v=x(),b=new ae,g=new ae,y=(S,C,ye)=>{C.updateMatrix(),F.shipAxes.value.setFromMatrix4(C.matrix);const K=C.position,ve=(B,le,et,kt)=>{const tt=C.quaternion;if(!B.offset||B.interior!==ye||et.angleTo(tt)>kt||B.light.dot(le)<.99997)B.interior=ye,B===c&&h.set(0,1.165,-3.48).applyQuaternion(tt).add(K),B.draw(S,C,B===c?h:K,le),B.offset??=new $,B.offset.copy(B.matrix).multiply(new $().makeTranslation(K.x,K.y,K.z)),et.copy(tt),B.light=le.clone();else{B.matrix.copy(B.offset);const Ne=B.matrix.elements;for(let Ve=0;Ve<3;Ve++)Ne[12+Ve]-=Ne[Ve]*K.x+Ne[Ve+4]*K.y+Ne[Ve+8]*K.z}};ve(f,Fe,b,.0014),ye&&ve(c,Fe,p,85e-5),l.value=ye?c.map:f.map,d.value=ye?c.matrix:f.matrix,v.subVectors(u,K),v.lengthSq()<126e4&&ve(m,v.normalize(),g,.0031)};for(const S of[t,a])S.wrapS=S.wrapT=dt,S.anisotropy=4;const w=$0(),M={value:null},z={value:x()},P={value:x()},j={value:lt.clone()},N={value:1},W=U0(i),F={...W.uniforms,flashLight:{value:new Ct(0,0,0,0)},ionLight:{value:new Ct(0,0,0,0)},occlusion:{value:1},origin:{value:x()},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new d0},airborne:{value:0},patina:{value:t},alloy:{value:a},workbench:{value:r.map},benchProj:{value:r.matrix},platform:{value:n.map},platformProj:{value:n.matrix},passage:P,yardSunlight:N,power:z,probe:M,sun:{value:Fe},planet:j,dockLamp:{value:u},lampMap:{value:m.map},lampProj:{value:m.matrix},noise:{value:o},plate:{value:w},distant:{value:s.map},yardProj:{value:s.matrix},localMap:{value:f.map},heroProj:{value:f.matrix}};function T(S,C,ye,K=!1,ve=null){const B={};K&&(B.HERO=1),ve&&(B.EMBLEM=1);const le=new ht({uniforms:{...F,visibility:{value:1},rough:{value:S},metal:{value:C},pattern:{value:ye},insignia:{value:ve}},vertexShader:X0,fragmentShader:K0,vertexColors:!0,defines:B,polygonOffset:!!ve,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return le.defaultAttributeValues.aperture=[.5,1,.5,.37],le.defaultAttributeValues.cover=[0],le.defaultAttributeValues.coating=[0],le.defaultAttributeValues.electric=[0,0,0],le.defaultAttributeValues.seams=[0,0,0,0],le}const E=T(.234,.56,.118),te=T(.372,.343,.177);E.defines.CELLS=te.defines.FOIL=1;const D=T(.241,.932,0);D.defines.SHIELDS=1,D.uniforms.pressed={value:Q0()},D.uniforms.labEnvironment={value:null},D.uniforms.reflected={value:0};const Se=T(.51,.45,.11,!0),V=T(.68,.16,.07,!0),R=T(.792,.015,0,!0);R.defines.FABRIC=1;function H(S){return S.defines.CABIN=1,S.uniforms.localMap=l,S.uniforms.heroProj=d,S}for(const S of[R,Se,V])H(S);const U=H(T(.44,.1,0,!0));U.defines.HELMET=1;const ee=H(T(.49,.21,0,!0));ee.defines.SWITCHGEAR=1;function He(S,C){const K=new qt(2688,896,_t);K.compareFunction=i?Wt:Ot,K.minFilter=K.magFilter=Je;const ve=new Ht(896*3,896,{depthTexture:K,format:Nt}),B=[x(-.744,1.371,-3.711),x(.458,1.17,-3.382),x(.668,1.007,-2.881)],le=[x(-.67,.905,-3.32),x(.664,.905,-3.323),x(.67,.905,-3.029)],et=new gt({colorWrite:!1,side:Qe}),kt=new Ze(C.geometry,et),tt=S.getRenderTarget(),Ne=S.autoClear;S.autoClear=!1,S.setRenderTarget(ve),S.clear();const Ve=B.map((A0,At)=>{const Ee=new c0([73,91,106][At],1,.046,.98);return Ee.position.copy(A0),Ee.up.set(0,0,-1),Ee.lookAt(le[At]),Ee.updateMatrixWorld(),ve.viewport.set(896*At,0,896,896),S.setRenderTarget(ve),S.render(kt,Ee),new $().multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse)});et.dispose(),S.autoClear=Ne,S.setRenderTarget(tt),Object.assign(ee.uniforms,{rackDepth:{value:K},emitters:{value:B},shade:{value:Ve}})}const xe=T(.126,0,0,!0);xe.uniforms.pitting={value:null},xe.defines.ACRYLIC=1,xe.transparent=!0,xe.depthWrite=!1,xe.premultipliedAlpha=!0;const L=T(.16,.45,0,!0);L.uniforms.cabinFrame={value:new $},L.uniforms.surround={value:null},L.uniforms.scuffs={value:null},L.defines.VISOR=1;const A=T(.344,.694,.61,!0);A.defines.BELL=1;const k=new gt({vertexColors:!0,side:Qe});return k.userData.unlit=!0,{setMeter(S){F.skyBeam.value=S},setAir(S){F.airborne.value=1-se.smoothstep(S.altitude,17400,24500),S.range>=26e3?F.origin.value.copy(S.position):F.origin.value.setScalar(0),j.value.copy(S.up).negate(),N.value=se.smoothstep(jt-Fe.dot(lt),-.006,.006);const C=Fe.dot(S.up)+Math.sqrt(1-1/(1+S.altitude/500658)**2);P.value.set(S.range>=26e3?1:0,se.smoothstep(C,-.023,.009),S.heat)},setProbe:(S,C)=>{F.skyDiffuse.value=C,M.value=S},yard:s,lab:n,bench:r,probe:M,noise:F.noise,shared:F,project:y,cells:E,shields:D,foil:te,deck:V,inserts:ee,railLight:He,reading:W,trim:Se,helmet:U,suit:R,bell:A,power:z,arc:Y0(o,z),lights:k,hull:T(.46,.42,1),rail:T(.43,.58,.64),enamel:T(.4,.32,1,!0),iron:T(.36,.68,.76,!0),rubber:T(.62,.18,.29,!0),glass:xe,visor:L,label:(S,C)=>T(.56,.2,0,C,S)}}function Ho(o,e,i){const t=document.createElement("canvas");t.width=o,t.height=e;const a=t.getContext("2d");i(a,o,e);const n=new h0(t);return n.anisotropy=4,n.colorSpace=E0,n}function No(o,e,i,t,a,n,r,s=!1){const f=new St,c=x(...i),l=x(...t).multiplyScalar(.5),d=x(...a).multiplyScalar(.5),h=(p,m)=>c.clone().addScaledVector(l,p).addScaledVector(d,m);f.face([h(-1,-1),h(1,-1),h(1,1),h(-1,1)],r,[[0,0],[1,0],[1,1],[0,1]]),f.mesh(o,e.label(n,s),!1)}const xt=98304,Te=xt*16/Math.PI,Z0=Te*(1/Math.sqrt(1-jt*jt)-1),Bt=lt.clone().multiplyScalar(Te+Z0),Ye=lt.clone().negate(),yt=Fe.clone().projectOnPlane(Ye).normalize().applyAxisAngle(Ye,.117),b0=x().crossVectors(yt,Ye),be=4096,ct=3072,de={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},Ue={west:-45800,north:471500,step:10,blend:320},{clamp:J0}=se,ke=(o,e,i)=>se.smoothstep(i,o,e),Le=Math.sin,We=Math.cos,Qt=Math.PI/xt;function Uo(o){const e=new Int16Array(o),i=be*ct,t=de.width*de.height;if(e.length!==i+2*t)throw Error("Incomplete planet relief");for(let a=i;a<e.length;a+=t)for(let n=a+be;n<a+t;n++)e[n]+=e[n-be];for(let a=0;a<ct+2*de.height;a++){let n=0;for(let r=a*be;r<(a+1)*be;r++)e[r]=n+=e[r]}return e}function x0(){return{up:x(),right:x(),ahead:x(),x:0,y:0,height:0}}function y0(o,e){const{up:i,right:t,ahead:a}=e;i.subVectors(o,Bt);const n=i.length();e.height=n-Te,i.multiplyScalar(1/n);const r=Math.atan2(i.dot(yt),i.dot(Ye));return e.x=Te*Math.asin(J0(i.dot(b0),-1,1)),e.y=Te*r,a.copy(yt).multiplyScalar(We(r)).addScaledVector(Ye,-Le(r)),t.crossVectors(a,i),e}function eo(o,e,i,t=x()){const a=o/Te,n=e/Te;return t.copy(Ye).multiplyScalar(We(n)*We(a)).addScaledVector(yt,Le(n)*We(a)).addScaledVector(b0,Le(a)).multiplyScalar(i+Te).add(Bt)}const to=-2e3,oo=2e4,ao=0,no=0,Yt=-.0275,io=.387;function $t(o){return 1-Math.abs(o-2*Math.floor(o*.5)-1)}function mt(o,e,i){const t=Math.min(be-2,Math.floor(e)),a=Math.floor(i),n=e-t,r=i-a,s=t+a*be,f=o[s]+(o[s+1]-o[s])*n,c=o[s+be]+(o[s+be+1]-o[s+be])*n;return f+(c-f)*r}function Xt(o,e,i){const t=(e-de.origin[0])*de.scale[0],a=(i-de.origin[1])*de.scale[1],n=Math.min(t,a,de.width-1-t,de.height-1-a);if(n<=0)return mt(o,e,i);const r=mt(o,t,a+ct);return n>=116?r:se.lerp(mt(o,e,i),r,ke(0,116,n))}const ot=684e3;function Bo(o,e,i){const t=(e-Ue.west)/Ue.step,a=(Ue.north-i)/Ue.step,n=Math.min(t,a,de.width-1-t,de.height-1-a),r=n>0?mt(o,t,a+ct+de.height):0;if(n>=Ue.blend)return r;const s=1-ke(16200,21100,Math.hypot(e,i-ot));let f=s>0?Xt(o,970.3+e/22.02,2213-(i-ot)/30.86)-7:0;if(s>0){const w=Math.hypot(e,i-ot),M=-.642*e+.767*(i-ot),z=.767*e+.642*(i-ot),P=.54-.019*M+.123*Le(z*.394)+.079*We(z*.81),j=se.lerp(P,-7,ke(15,53,M));f=se.lerp(j,f,ke(32,128,w)*Math.max(ke(-160,20,-M),ke(210,490,w)))}e+=to,i+=oo;const c=e*Qt,l=i*Qt,d=Yt+(c-Yt)*io,h=$t(.5+e/xt+ao+.153*Le(.8125*l+1.68*d)+.113*Le(d*1.32-l*.5)),p=$t(.5+i/xt+no+.148*Le(.25*l-.89*d)-.053*Le(1.75*l+2.28*d)),m=h*(be-1),u=p*(ct-1),v=.58*Le(c*.82+l*.6875)+.36*We(c*1.12-l*.3125)+.24*We(2.19*c+.5*l),g=110+3180*(1-ke(94e3,184e3,Math.hypot(e,i)))+Math.max(0,v)*1270+ke(625e3,742e3,Math.abs(e))*3500,y=(Xt(o,m,u)-g)*1.28*(1-s)+f*s;return n>0?se.lerp(y,r,ke(0,Ue.blend,n)):y}const Go={cargo:Pe.s36,inlet:Pe.e01,dawn:Pe.s01,lab:Pe.s20,summit:Pe.e04,clouds:Pe.e17},Qo=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],Yo=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],$o=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],Xo=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],Ko=Object.values(Pe);function so(o,e){const[i,t,a,n,r,s,f,c=0,l,d,h=1,p=1,m=0,u=0]=e;o.reset(),eo(i,t,a,o.position);const{up:v,right:b,ahead:g}=y0(o.position,x0());l!=null&&(o.light=x().copy(g).multiplyScalar(Math.cos(l)*Math.cos(d)).addScaledVector(b,Math.sin(l)*Math.cos(d)).addScaledVector(v,Math.sin(d))),o.climate=[h,p,m,u];const y=g.multiplyScalar(Math.cos(n)).addScaledVector(b,Math.sin(n)),w=y.clone().cross(v).normalize();y.applyAxisAngle(w,r),v.applyAxisAngle(y,-s),o.orientation.setFromRotationMatrix(new $().lookAt(x(),y,v)),o.departed=!0,o.world.survey(o),o.minClearance=1,o.lens=f,o.ev=c}function ro(){const i=new Float32Array(262144),t=me(7414);for(let r=0;r<4600;r++){const s=t(0,512),f=t(0,512),c=t(0,oe),l=Math.cos(c),d=Math.sin(c),h=r<65?t(48,124):r<560?t(13,52):t(3,18),p=h*t(.078,.32)+.63,m=t(-.85,.85),u=t(.24,.87)*(t()<.46?-1:1)*p,v=Math.ceil(Math.abs(l)*h+Math.abs(d)*p*1.6),b=Math.ceil(Math.abs(d)*h+Math.abs(l)*p*1.6);for(let g=Math.floor(f)-b;g<=f+b;g++)for(let y=Math.floor(s)-v;y<=s+v;y++){const w=((y-s)*l+(g-f)*d)/h;if(Math.abs(w)>1)continue;const M=Math.abs(((g-f)*l-(y-s)*d)/p+w*w*m);if(M>1)continue;const z=1-w*w;i[(g&511)*512+(y&511)]+=u*z*z*(1-M)*(1-M)}}const a=new Uint8ClampedArray(4*262144);for(let r=0;r<262144;r++){const s=d=>i[(r+d+262144)%262144],f=.5*(s(1)-s(-1)),c=.5*(s(512)-s(-512)),l=1/Math.sqrt(1+f*f+c*c);a[4*r]=128-f*127*l,a[4*r+1]=128-c*127*l,a[4*r+2]=255*l,a[4*r+3]=218+28*(i[r]-.25*(s(2)+s(-2)+s(512*2)+s(-512*2)))}const n=new Ut(new Uint8Array(a.buffer),512,512);return n.wrapS=n.wrapT=dt,n.generateMipmaps=!0,n.magFilter=Je,n.minFilter=f0,n.anisotropy=4,n.needsUpdate=!0,n}const lo=`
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
}`,co=`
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
${g0}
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
}`;function Tt(o,e=!1,i=!1){o.blanket??={value:ro()};const t=e?{CRUISER:1}:i?{LOCAL_SHADOW:1}:{};o.probe&&(t.FLEET=1);const a=new ht({vertexShader:lo,fragmentShader:co,vertexColors:!0,defines:t,uniforms:o});return a.defaultAttributeValues.coating=[0],a.defaultAttributeValues.access=[1],a}function fo(o,e,i,t,a){const c=Re(1152,66,36,e),l=new st,d=[],h=x(0,0,1),p=x(),m=new ae().setFromUnitVectors(t,h),u=new $().makeRotationFromQuaternion(m),v=new $,b=new ae,g=x(),y=x(1,1,1),w=new $;Object.assign(a,{localDepth:{value:c.map},localView:{value:c.matrix},lightAxes:{value:new d0},localPitch:{value:1/1152}});function M(W){const F=new It(W.geometry,W.material,36);F.count=0,F.castShadow=!0,F.frustumCulled=!1,F.instanceMatrix.setUsage(rt);const T=new u0(new Float32Array(W.instanceMatrix.count*2),2);T.setUsage(rt),W.geometry.setAttribute("slot",T),l.add(F),d.push({mesh:F,slot:T,source:W})}let z=0;function P(){z=0;for(const{mesh:W}of d)W.count=0}function j(W,F){const{mesh:T,slot:E}=d[W.side];if(z>=36){E.setXY(F,1e4,1e4);return}const te=(z%6+.5-6/2)*22,D=(Math.floor(z/6)+.5-6/2)*22;z++,E.setXY(F,te,D),T.setMatrixAt(T.count++,w.compose(g.set(te,D,0),b.multiplyQuaternions(m,W.q),y))}function N(){if(z){for(const{mesh:W,slot:F,source:T}of d)W.instanceMatrix.needsUpdate=!0,T.count&&(F.clearUpdateRanges(),F.addUpdateRange(0,T.count*2),F.needsUpdate=!0);v.extractRotation(i.matrixWorld).transpose().premultiply(u),a.lightAxes.value.setFromMatrix4(v),c.draw(o,l,p,h)}}return{add:M,begin:P,assign:j,draw:N}}function ho(o){const e=[];o.updateMatrixWorld(!0),o.traverse(l=>{if(!l.isMesh||!l.castShadow)return;const d=l.geometry,h=d.boundsTree??=new _0(d,{indirect:!0,maxLeafSize:12}),p=l.matrixWorld.clone();e.push({bvh:h,matrix:p,inv:p.clone().invert(),scale:p.getMaxScaleOnAxis(),bounds:d.boundingSphere.clone().applyMatrix4(p)})});const i=x(),t=x(),a=new bt,n=new bt,r=new p0,s=l=>{const{position:d,velocity:h}=l;for(const p of e){if(p.bounds.distanceToPoint(d)>10.42)continue;const u=r.center.copy(d).applyMatrix4(p.inv);r.radius=10.42/p.scale,p.bvh.intersectsSphere(r)&&(p.bvh.shapecast({intersectsBounds:v=>r.intersectsBox(v),intersectsTriangle:v=>{v.closestPointToPoint(u,i),t.subVectors(u,i);const b=t.length();if(b>=r.radius||b<1e-7)return!1;t.divideScalar(b),u.addScaledVector(t,r.radius-b),t.transformDirection(p.matrix);const g=h.dot(t);return g<0&&(l.jolt=Math.min(1,l.jolt-g/90),h.addScaledVector(t,-1.045*g)),!1}}),d.copy(u).applyMatrix4(p.matrix))}};function f(l,d,h,p=0){a.origin.copy(l),a.direction.copy(d);for(const m of e){if(m.bounds.distanceToPoint(l)>h)continue;n.copy(a).applyMatrix4(m.inv);const u=m.bvh.raycastFirst(n,Qe,p/m.scale,h/m.scale);u&&(h=u.distance*m.scale)}return h}function c(l,d){a.direction.subVectors(d,l);const h=a.direction.length();if(h<.001)return;const p=f(l,a.direction.divideScalar(h),h);a.at(p<h?Math.max(7,p-1.6):h,d)}return{contact:s,clip:c,obstruction:f}}const he={metal:.2,foil:.4,satin:1},X=12172731,O=5331045,Q=8947581,q=2632750,Y=12945478,w0=14210244,re=[-1,1],ue=(o,e)=>o.coat(e,he.metal),ie=(o,e)=>o.coat(e,he.satin),$e=(o,e)=>o.coat(e,he.foil);function uo(o,e,i,t,a,n,r){const s=r?24:8,f=(l,d,h,p,m)=>o.barrel(e,i,[[t+a*l,h*a],[t+a*d,p*a]],m,s);if(ue(o,()=>f(-1.81,-1.51,1.285,1.243,n?Y:X)),!r)return;$e(o,()=>f(-1.494,-1.028,1.238,1.234,n?13015385:9672344)),ie(o,()=>{f(-1.04,-.85,1.244,1.208,q),f(-.846,-.42,1.187,1.159,(l,d)=>d%4===1?O:Q),f(-.4,-.263,1.181,1.156,q)});const c=a>10;ue(o,()=>{for(let l=0;l<(c?24:12);l++){let d=oe*l/(c?24:12),h=l%3===0?Y:X;o.at(e,i,t,[0,0,d],()=>{o.box(0,1.235*a,-1.36*a,.084*a,.088*a,.86*a,h,[.056,0,0]),l%3===0&&o.box(0,1.211*a,-.688*a,.154*a,.11*a,.32*a,q),c&&o.beam([0,1.23*a,-.92*a],[0,1.1*a,-.22*a],1.34,l%2?q:O)})}})}function Ae(o,e,i,t,a,n,r,s){o.at(e,i,t,r,()=>{o.barrel(0,0,[[-.5*n,.67*a],[-.455*n,.91*a],[-.405*n,a],[.401*n,a],[.46*n,.91*a],[.5*n,.66*a]],O,14,!0),ue(o,()=>o.barrel(0,0,[[-.41*n,1.01*a],[-.38*n,1.04*a],[.121*n,1.04*a],[.146*n,a]],s?12095602:X,16)),$e(o,()=>o.barrel(0,0,[[.153*n,1.021*a],[.392*n,1.028*a]],s?Y:X,14));for(let f=-2;f<=2;f++)o.tube(0,0,f*.196*n,a*1.082,n*.022,f%2?q:Q,12);for(const f of re)o.tube(f*.72*a,.79*a,0,.084*a,n*1.12,f>0?Y:O,6),o.box(f*a,0,0,a*.212,.7*a,n*.97,q);o.tube(0,0,.506*n,.438*a,.058*n,q,12)})}function po(o,e,i){const t=me(2009+e);for(let a of re)if(e){for(let n=0;n<8;n++){let r=-1.03+n*.276;const s=a*(101+Math.cos(r)*200),f=-118+Math.sin(r)*271,c=69-37*r*r;o.at(s,c,f,[.28*r,-a*r*.769,-.59*a],()=>{if(o.box(0,-5,0,24,15,66,O),ie(o,()=>o.box(0,3,0,22,3,62,n%4===2?Y:Q)),!!i){if(n%3===0)Ae(o,0,5,0,7.72,51,[0,0,0],!0);else for(let l=0;l<6;l++){const d=l*9-22,h=t(2.7,7.23);o.box(0,4,d,17,h,6,q),ue(o,()=>o.box(0,4+.5*h,d,16,1.34,3.12,n%2===0?Y:Q))}for(let l of re)o.tube(l*9,6,0,1.01,65,q,8)}})}if(!i)continue;for(let n=0;n<4;n++)Ae(o,a*(32+n*13),74-n*4,217,6.32,72,[.17,-a*.174,0],!0);Ae(o,a*122,11,284,21,81,[0,.07*a,0],!0)}else{for(let n=0;n<6;n++){const r=-509+n*96,s=40.7+n*4.6,f=a*(42.4+5.93*n);o.at(f,s,r,[-.047,a*.062,0],()=>{if(o.box(0,0,0,14,4.7,82,n%3?O:3490128),ie(o,()=>o.box(0,2.57,0,12,.86,79,q)),!!i){(n===1||n===4)&&Ae(o,0,3.65,16,4.25,42,[0,0,0],!1);for(let c of re){ue(o,()=>o.tube(c*6.26,3.67,0,.66,87,c===a?X:Y,6));for(let l=0;l<7;l++)o.box(c*6.11,3.33,l*12-36,2.23,2.74,2.2,O)}for(let c=0;c<5;c++){if(c>=2&&(n===1||n===4))continue;const l=-31+c*15.1,d=t(.89,3.21),h=t()>.68?X:Q;t()>.38?ie(o,()=>o.box(0,2.45+d*.45,l,9.83,d,14,Mt(h,t(.62,1.12)))):$e(o,()=>o.box(0,3.15,l,8.72,1.12,12.6,X));for(let p=0;p<4;p++)o.box(.74*a,3.17+d,l+p*1.46-2,6.42,.53,.64,q)}}})}if(!i)continue;Ae(o,60*a,27,465,14,103,[.084,0,0],!1),Ae(o,147*a,40,371,10,60,[.127,-a*.13,0],!1);for(let n=0;n<4;n++)Ae(o,a*(29+13*n),-54,212,6.11,143,[0,0,0],!1);for(let n=0;n<7;n++){const r=115+n*38;o.at(165*a,23,r,[0,0,a*-.41],()=>{o.box(0,0,0,20,12,34,q);for(let s=-1;s<=1;s++)ie(o,()=>o.box(s*5.16,6,0,4.5,t(1.6,6),33.2,s===0?O:Q));for(let s=0;s<3;s++)o.box(9*a,4,s*9-8,4.3,2.2,7.4,X)})}}}function mo(o,e){for(const i of re){const t=(e?4.17:1.86)*i,a=e?1.535:1.18;if(e){const r=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([s,f])=>Array.from({length:19},(c,l)=>{const d=(l/18-.5)*3.3+Math.PI/2,h=t+f*Math.cos(d),p=.228+f*Math.sin(d)*(s>1.1?1.08-.166*(s-1.1):1.066);return x(h,p,s)}));o.surface(r,(s,f)=>f>=7&&f<=10&&s>=3&&s<=5||s===8||s===2&&f>4&&f<13?null:s===3||s===7?10240285:s===4||s===6?f%6===1?O:w0:f===2||f===15?12163683:s<2?7089953:7550769,!1,!1),ue(o,()=>o.surface(r,(s,f)=>s===8||s===2&&f>4&&f<13?Q:null,!1,!1)),o.at(3.96*i,.75,0,[0,0,i*1.14],()=>{o.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([s,f])=>[s*i,f]),.053,.144,13350289,.03),o.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([s,f])=>[s*i,f]),.136,.157,9578267),o.tube(2.213*i,.136,4.74,.09,1.61,O,9,[0,i*.091,0])}),o.at(4.8*i,.26,0,[0,0,-i*.48],()=>{o.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([s,f])=>[s*i,f]),.052,.139,7746337,.042),o.beam([i*.071,.035,2.87],[i*2.58,.052,-.68],.149,Q,.26)})}else ue(o,()=>o.barrel(t,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],Q,20)),o.barrel(t,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const n of re)o.hose([[t+.54*n,a-.206,.36],[t+.61*n,a-.238,1.21],[t+.49*n,a-.282,1.86],[t+.48*n,a-(e?.467:.237),e?2.68:3.36]],.056,q,6,7);if(o.at(t,a,e?.18:.49,[.025,0,0],()=>{o.box(0,-.083,0,.79,.212,1.89,q);for(let n=-4;n<=4;n++)o.box(0,.058,n*.194,.72,.069,.112,n%4?O:Q,[.31,0,0]);for(const n of re)ue(o,()=>o.tube(.382*n,0,0,.035,2.15,e?Y:X,7))}),!e)Ae(o,i*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),o.at(0,.23,0,[0,0,-i*.061],()=>{ie(o,()=>o.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([n,r])=>[i*n,r]),-.141,.071,9013893,.081));for(let n=0;n<2;n++)o.box(i*(3.79+n*1.89),-.02,3.633+n*.18,1.78,.156,.123,q,[0,-i*.126,0]);for(let n=0;n<5;n++)o.box(i*3.83,.116,2.616+.14*n,.61,.056,.093,O,[0,-i*.126,0])});else{Ae(o,i*3.16,.712,.03,.274,3.51,[-.026,i*.028,0],!0);for(let n=0;n<4;n++)ie(o,()=>o.box(i*(1.79+.284*n),.297,.51,.193,.134,2.07,O,[0,-i*.035,0]))}}}function vo(o,e,i,t){const a=s=>Math.sign(s)*Math.pow(Math.abs(s),.55),n=me(3347+e),r=t?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const s of r){const f=i[s],c=i[s+1],l=(m,u)=>f[m]+u*(c[m]-f[m]),d=c[0]-f[0],h=t?s===2||s===6?2:s===3||s===4||s===7?1:Math.ceil(d/50):1,p=s===3||s===6;for(const m of re){const u=(b,g,y)=>{const w=m>0?l(3,b)+1:-l(2,b)-14,M=l(1,b),z=l(4,b);return x(e*(z+(M+y)*a(Math.cos(g))),m*(13+w*.5+(w*.5+y)*a(Math.sin(g))),l(0,b))},v=(b,g)=>o.surface(e*m<0?b.map(y=>y.reverse()):b,g,!1,!1);for(let b=0;b<h;b++){const g=(b+(s===6?.179:.034))/h,y=(b+(s===5?.816:.967))/h,w=p?7.12:3.1+1.86*Math.sin(3*s+1.7*b+m),M=s===8?.75:s===3?1.04:s===6?1.43:1.09,z=Mt(s===3||s===7?9517097:b%3?10787458:7699576,n(.73,1.18)),P=t?[[g,-2],[g+.028,w],[y-.036,w],[y,-2]]:[[g,w],[y,w]],j=t?[-.46,-.38,-.069,.11,.42,.7,M,M+.065]:[-.38,.17,M];if(v(P.map(([V,R])=>j.map((H,U)=>u(V,H,R-(U===0||U===j.length-1?4.5:0)))),(V,R)=>t?V===0||V===2?O:R===0?q:R===1?Y:R===4?4803919:z:z),!t)continue;if((s===6||s===4||s===2)&&b===0){const R=[g+.064,y-.115];v(R.map(U=>[-.305,.21,.43,.74].map(ee=>u(U,ee,w+1.9))),q);const H=s===4?2:5;for(let U=0;U<H;U++){const ee=g+.08+U*(y-g-.2)/H,He=ee+.69*(y-g-.2)/H,xe=w+2.81,L=[ee,He].map(A=>[-.22,.12,.368,.7].map(k=>u(A,k,xe)));s===2?$e(o,()=>v(L,Q)):ie(o,()=>v(L,U===2?Y:O))}if(s===6&&m>0){const U=u(.036,.13,3.9);o.at(U.x,U.y,U.z,[0,-e*.291,0],()=>{o.box(0,0,0,33,32,21,q);for(let ee=-1;ee<=1;ee++)o.box(11*e,ee*11,0,23,8.2,19,ee===1?Y:Q),o.box(23*e,ee*11,0,1.25,6.72,16,O)})}}const N=p?.56:.16,W=w+.8,F=[g+.059,y-.064];if(m>0||s%2===1){const V=()=>v(F.map(R=>[N,N+.074,N+.173].map(H=>u(R,H,W))),b===1?Y:X);p?$e(o,V):ie(o,V)}const T=(y+1/h+g)*.5,E=[-.298,.06,.35,.741,1.21];if(ie(o,()=>v([T-.014,T+.014].map(V=>E.map(R=>u(V,R,w-.84))),Q)),s<2||s>7||m<0)continue;const te=[g+.064,y-.092];for(const V of te){const R=u(V,-.43,1),H=u(V,.23,w+2),U=u(V,.83,w+1);o.beam(R.toArray(),H.toArray(),1.75,O,2.31,4),ue(o,()=>o.beam(H.toArray(),U.toArray(),.91,X,1.1,4))}const D=u((g+y)*.5,-.11,w+.2),Se=c[4]+c[1]-f[4]-f[1];o.at(D.x,D.y,D.z,[0,e*Math.atan2(Se,d),0],()=>{const V=Math.hypot(Se,d)*(y-g);o.box(0,0,0,5,10,V*.92,q);for(let R=-1;R<=1;R++){const H=V*(R===1?.098:.236);o.box(e*2.9,0,V*R*.28,1.88,7.8,H,R===-1&&s===5?Y:O),(R+b+s)%3===0&&o.box(e*4.1,1,V*R*.28,1.01,1.36,H*.59,new Ke(1.94,1.53,.857))}})}}}}function go(o,e){for(const i of re)o.at(51*i,124,-7,[.11,-.09*i,i*.48],()=>{const t=i>0?83:52;o.box(0,-4,0,18,14,t+6,O),o.box(0,6,0,11,9,t,q);for(let a=0;a<3;a++){const n=(a-1)*(t/3);if(o.box(0,18,n,10,26,t*.298,3621448),ie(o,()=>o.box(0,32,n,11,2,t*.311,a===0?Y:Q)),!!e){for(let r=-1;r<=1;r++)o.box(5.29*i,18,n+r*t*.089,1.3,24,.93,X),o.box(5.31*i,18+8*r,n,1.5,1.07,t*.288,O);$e(o,()=>o.box(0,3,n,19,5,t*.264,X))}}});o.at(-11,161,6,[0,-.27,0],()=>{if(o.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],O),o.box(0,17,4,38,5,56,Y),o.box(0,8,0,46,6,56,q),!!e){for(let i=-3;i<=3;i++)for(let t of re)o.box(t*23.1,8,i*7.27,1.41,1.3,4.86,i===1?q:new Ke(1.42,1.19,.77));for(let i of re)o.tube(14*i,26,7,3.1,41,X,8),o.box(14*i,19,5,6,8,48,Q);ue(o,()=>o.tube(-6,48,9,1.72,62,X,8,[Math.PI/2,0,0])),o.beam([-11,18,10],[-6,56,9],1.51,Y)}})}function bo(o,e){const i=new Ke(1.79,1.21,.61);for(const t of re){for(const[a,n,r,s,f]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])o.at(t*a,n,r,[-.05,t*.108,-t*.15],()=>{if(o.fair([[-s*.56,f*.34,-10,-1],[-s*.42,f*.85,-14,6],[-s*.25,f,-16,9],[s*.35,f*.96,-16,10],[s*.49,f*.72,-10,6],[s*.54,f*.24,-6,2]],(d,h)=>h===2?q:d===4?O:w0,.439,e?12:8,1),o.box(0,8,2,f*1.32,4,s*.73,q),!e)return;const c=f===27?7:4,l=s*.71/c;for(let d=0;d<c;d++){let h=2+l*(d-.5*(c-1)),p=7+4*Math.cos(1.48*d+f);o.box(0,9+p*.25,h,f*1.17,p*.69,l*.86,d%3===0?O:q),ie(o,()=>o.box(-t*2,10+p*.57,h,f*.88,1.37,l*.74,d===2?Y:Q,[0,0,t*.174]));for(let m of[-1,0,1])o.box(-t*2,11+p*.57,h+l*.204*m,f*.89,.91,.82,q,[0,0,t*.174]);o.box(f*t*.517,10+p*.28,h,1.41,p*.75,l*.671,d===2?i:X)}for(const d of re){o.tube(d*f*.73,8,0,1.14,s*.785,O,6),ue(o,()=>o.tube(d*f*.73,9,0,.66,s*.678,X,6));for(let h=-1;h<=1;h++)o.box(d*f*.732,9,h*s*.25,3.24,3.04,2.8,Q)}});e&&o.at(t*124,48,185,[0,.072*t,0],()=>{for(let a=-2;a<=2;a++){const n=25*a;o.box(0,6,n,17,12,20,O),ie(o,()=>o.box(0,12.67,n,15,2,19,a===0?Y:X)),o.box(0,14,n,13,.91,14,q);for(let r=-2;r<=2;r++)o.box(0,15,n+r*2.65,11,1.6,1.28,Q)}ue(o,()=>o.tube(-t*9,12,0,1.19,138,Q,8))})}}const je=14013381,Kt=15855067,Z=2635338,qe=11548966,J=9869715,I=5857643,ne=1645342,_=4277321,ft=12232588,Be=8660770,Zt=13322542,ge=10118709,nt=14921041,Me=3623756,Xe=(o,e,i)=>new Ke(o,e,i),it=Xe(16,2.31,.74),Vt=Xe(2.12,9.6,21),Oe=Xe(1.58,1.08,.7),zt=Xe(.94,1.52,1.98),pe=[-1,1];function wt(o,e,i,t,a,n){const r=(s,f,c,l)=>{for(let d=0;d<5;d++){const h=(m,u)=>[s+Math.sin(m)*u,f-Math.cos(m)*u],p=d*oe/5;o.plate([h(p-.628,c*.4),h(p,c),h(p+.628,c*.4),[s,f]],t,t+.006*c,l)}};if(e){r(i,a,n,nt);for(let s=0;s<4;s++){const f=(s-1.5)*.61;r(i+n*1.48*Math.cos(f),a+n*1.48*Math.sin(f),n*.25,nt)}}else{o.tube(i,t-.05*n,a,1.16*n,.095*n,Z,20,[Math.PI/2,0,0]);for(const s of pe)o.box(i+s*n*1.45,t-.04*n,a,1.64*n,.064*n,.81*n,Kt),o.box(i+s*n*1.6,t-.015*n,a,1.3*n,.029*n,.29*n,qe);r(i,a,n,Kt)}}function M0(o,e,i,t,a,n,r){const s=r?24:8;uo(o,e,i,t,a,n,r),o.at(e,i,t,[0,0,0],()=>{const f=(c,l)=>o.lathe(0,0,c.map(([d,h])=>[d*a,h*a]),l,s);if(o.coat(()=>f([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(c,l)=>c===1?ft:l%3===0?I:_),he.satin),r){for(let c=0;c<4;c++)o.tube(0,0,(-.95-c*.26)*a,1.21*a,.083*a,c===2?ne:J,20);f([[-.047,1],[.05,.93],[.096,.79]],(c,l)=>l%2?_:I)}if(o.tube(0,0,a*.112,a*.801,a*.061,n?it:Vt,s),r){o.tube(0,0,a*.16,a*.692,a*.02,_,s),o.tube(0,0,a*.184,a*.631,a*.023,n?it:Vt,s);const c=n?Xe(4.81,.533,.182):Xe(.29,2.78,5.96);o.tube(0,0,a*.202,a*.561,a*.015,c,s),o.tube(0,0,a*.216,a*.432,a*.018,n?it:Vt,s);for(let l=0;l<14;l++){const d=l*oe/14;o.box(Math.sin(d)*a*.603,Math.cos(d)*a*.603,a*.211,a*.039,a*.151,a*.04,l%2?c:I,[0,0,-d]),o.box(Math.sin(d)*a*.748,Math.cos(d)*a*.748,a*.174,a*.096,a*.209,a*.069,I,[0,0,-d])}}})}const S0=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function xo(o,e){const i=new St(5.4,811+o),t=e?20:8,a=e?2:1,n=o?Me:je,r=o?nt:qe;if(i.fair(o?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(s,f)=>s===0?r:f===2||f===6?o?Be:Z:n,.68,t,a),i.coat(()=>i.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(s,f)=>s<3?1319468:n,.95,t,a),he.metal),e){for(const s of[-2.89,-.54])i.fair([[s,.844,.43,s<-1?1.46:1.563],[s+.128,.85,.44,s<-1?1.48:1.55]],_,.91,t,1);for(let s=0;s<7;s++)i.box(0,1.236-s*.077,1.16+.26*s,.68-.029*s,.076,.17,ne,[-.26,0,0])}for(const s of pe){const f=(c,l,d,h=.2)=>i.plate(c.map(([p,m])=>[p*s,m]),l-h,l,d,e?.066:0);if(!o)i.at(0,.23,0,[0,0,-s*.061],()=>{f([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,n,.4),f([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,Z),f([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,r),f([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,Z),e&&(wt(i,!1,s*6.22,.036,2.93,.38),f([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,J),i.tube(7.77*s,0,2.78,.163,3.5,_,9))}),i.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(c=>[...c,0,1.86*s]),(c,l)=>c===2?r:l===2?Z:n,.81,t,a),i.at(2.18*s,.41,0,[0,0,s*.96],()=>{f([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,Z),f([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,r),e&&f([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,je)});else if(f([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,Be,.61),i.fair([[-7.35,.065,.07,.22,0,s*5.31],[-4.9,.48,-.4,.66,0,s*4.7],[-1.8,1.14,-.99,1.45,0,s*4.17],[1.21,1.26,-1,1.55,0,s*4.17],[3.19,.99,-.7,1.15,0,s*4.17]],(c,l)=>c===0?nt:l===0||l===4?Me:c===3?ge:Zt,.83,t,a),i.at(4.8*s,.26,0,[0,0,-s*.48],()=>{f([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Me,.34),f([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,Zt)}),i.at(3.96*s,.75,0,[0,0,s*1.14],()=>{f([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,Be,.28),f([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,nt)}),e){wt(i,!0,s*2.87,.32,-1,.43);for(let c=0;c<9;c++)i.box(s*4.17,1.566+c*.008,-1.49+c*.26,.86,.04,.157,ne)}if(e){i.tube(s*1.014,-.18,1.62,.22,4.39,_),i.box(s*1.16,.14,4.51,.21,.14,.18,zt);for(let c=0;c<5;c++)i.tube(s*1.09,.063,2+c*.46,.274,.09,ft)}}e&&mo(i,o);for(const[s,f,c,l]of S0[o])M0(i,s,f,c,l,o,e);return i}const z0=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function _e(o,e,i,t,a,n,r,s,f,c){const l=o.rand,d=a>50,h=n/s;for(let p=0;p<s;p++){const m=p/s,u=i+n*m,v=d?1-.266*m-.043*Math.cos(p*4.7):1-.5*m,b=t+r*(d?.138*(m-.31):0),g=e+(d?.046*a*Math.sin(p*2.87):0);if(o.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([y,w,M])=>[b+y*r*v,a*w*v,u+M*h,u+h*(.837-M*.51),.237,g]),(y,w)=>w===0||w===4||w<0?_:f),o.box(g,u+h*.813,b,a*v*.817,h*.47,r*.714*v,ne),c&&d)for(const y of pe){const w=g+y*a*v*.474;o.at(w,u+.76*h,b,[0,0,-y*.177],()=>{o.coat(()=>o.box(0,0,0,a*.067,h*.122,r*v*.48,J),he.satin),o.box(-y*.92,-.56,-.078*r*v,a*.081,h*.214,r*v*.175,Z);for(let M=-3;M<=3;M++){const z=M*r*v*.069;o.box(.025*y*a,-h*.396,z,1.84,h*.49,r*v*.041,M===2?ft:_),M%2===0&&o.box(.042*y*a,-h*.312,z,1.46,.74,r*v*.032,M===-2?Oe:I)}})}if(c||p===s-1)for(const y of pe)for(let w=-5;w<=5;w++)l()<.8&&o.box(g+y*a*v*(.491-.0022*Math.abs(w)),u+h*.5,b+r*v*w*.058,.96,1.21,r*v*.031,l()>.62?zt:Oe)}o.box(e,i+n,t,a*.53,3,r*.48,f),d&&o.at(e,i+n,t,[0,0,0],()=>{const p=r*.067;if(o.fair([[-r*.409,a*.106,-5,.9],[-r*.286,a*.214,-6,p*.72],[-r*.115,a*.341,-4,p],[r*.159,a*.283,-3,p*.674],[r*.34,a*.246,-5,2.7]],(m,u)=>u===2?J:u===6?Z:I,.451,c?12:8,1),!!c){for(const m of pe){const u=r*.083;o.at(m*a*.308,0,.163*r,[.061,-m*.091,-m*.13],()=>{o.box(0,0,0,.11*a,7,r*.47,Z),o.coat(()=>o.barrel(0,1,[[-r*.285,.971],[-r*.204,a*.066],[r*.182,a*.066],[r*.22,1.87]],ft,12),he.satin);for(let v=0;v<8;v++)o.tube(0,1,r*(v*.043-.168),a*.069,1.68,v%4?ne:J,9);o.hull([[-.181*r,2.67,1,u*.78],[-r*.088,2.63,1,u*1.27],[.081*r,2.06,1,u*.43]],_)});for(let v=0;v<4;v++){const b=-r*.37+v*r*.051;o.box(a*m*.113,p*(.383+v*.164),b,a*.196,2.57,r*.035,v%3?I:ne,[-.169,0,0])}}o.coat(()=>o.box(a*.103,p*.87,-r*.054,.17*a,4.5,r*.12,J),he.foil)}})}function at(o,e,i,t,a,n){o.tube(e,i+a*.47,t,a*.025,a,n,6,[Math.PI/2,0,0]),o.tube(e,i+a,t,a*.014,a*.57,J,6,[Math.PI/2,0,0]),o.box(e,i+a*1.27,t,1.28,.93,1.28,it),a>35&&(o.tube(e,i+a*.19,t,a*.075,a*.34,_,8,[Math.PI/2,0,0]),o.box(e,i+.69*a,t,a*.267,1.023,1.73,I),o.tube(e+.114*a,i+a*.72,t,.521,a*.19,J,6,[Math.PI/2,0,0])),o.box(e,i+a*.79,t,a*.33,a*.033,a*.047,n)}function vt(o,e,i,t,a,n,r,s,f){const c=o.rand,l=f?Me:Z;o.box(i,t,a,r,29,n,ne);for(let h=-1;h<=1;h++)o.coat(()=>o.tube(i+e*.5*r,t+h*8,a,3.51,n*.988,h===1?ft:_,8),he.metal);const d=s?Math.ceil(n/18):5;for(let h=0;h<d;h++){const p=n/d,m=a+p*(h+.5-d/2),u=c(.78,1.11),v=i+e*r*.46;if(o.box(v,t,m,u*r,29,p*.76,h%3?l:I),s){for(let b=0;b<5;b++){const g=c(1.3,7);o.coat(()=>o.box(v+e*u*r*.5,t+c(-14,14),m+c(-.37,.37)*p,g,c(1,8),c(1.8,7),[J,I,ne,_][b%4]),b%4===0?he.foil:he.satin)}if(h%5!==4)for(let b=-1;b<=1;b++)o.box(v+e*u*r*.52,t+(h%2?6:-7),m+b*4,1.62,1.48,2.42,h%3?Oe:zt)}}}function Ge(o,e,i,t,a,n,r,s,f){o.at(e,i,t,[a,0,0],()=>{o.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([l,d])=>[l*n,d*r]),-5,2.9,ne,.046);for(const l of pe)o.box(l*n*.46,3.2,0,n*.098,1.93,r*.916,f);const c=Math.floor(r/5);for(let l=0;l<c;l++){const d=((l+.5)/c-.5)*r*.94;if(l%11<3)o.box(0,3.7,d,n*.71,1.96,3.72,l%2?I:_);else for(let h=-1;h<=1;h++){const p=o.rand(.78,4.16);o.box(h*.202*n,2.9+.5*p,d,n*.181,p,o.rand(1.1,4.6),o.rand()>.57?I:Z)}l%7===1&&o.box(.32*n,5.86,d,1.57,.72,2.48,Oe)}})}function yo(o,e){const i=o.rand;o.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(t,a)=>a===0||a===4?ne:a===2?Z:_);for(const t of pe){const a=r=>r.map(([s,f])=>[s*t,f]),n=[[-623,11,7,24,0,23*t],[-544,24,11,39,0,38*t],[-330,34,16,49,0,48*t],[-113,44,17,59,0,65*t],[83,53,16,70,0,81*t],[247,54,12,67,0,81*t],[406,41,12,66,0,65*t],[510,33,12,49,0,58*t]];if(o.fair(n,(r,s)=>s===4||s===0?I:r===3||r===0?Z:r===2&&s===2?J:je,.324,e?20:8,e?2:1),o.fair(n.map(([r,s,f,c,l,d])=>[r,s,-c*.94,-f,l,d]),(r,s)=>r===3?qe:s===6?I:J,.38,10,1),o.plate(a([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,Z,.095),o.plate(a([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,je,.11),o.plate(a([[115,127],[163,136],[163,221],[118,224]]),46,50,qe,.05),o.plate(a([[114,244],[168,244],[165,251],[117,251]]),46,50,qe),vt(o,t,t*164,1,222,286,19,e,0),o.at(t*76,0,-252,[0,-t*.116,0],()=>vt(o,t,13*t,0,0,383,17,e,0)),o.at(t*52,0,-495,[0,-t*.135,0],()=>vt(o,t,7*t,0,0,125,13,e,0)),o.box(t*61,0,499,69,74,53,I),o.tube(t*134,-7,365,27,156,I,12),e){wt(o,!1,138*t,48.28,301,10);for(let r=0;r<4;r++){const s=t*(48+r*7.6),f=48+r*5.21,c=-342+112*r;Ge(o,s,f,c,-.046,18+r,66+r*6,!0,J)}for(let r=0;r<21;r++){const s=-350+r*19.4,f=48+r*.942,c=t*(27+r*.659);o.box(c,f+1.51,s,3.01,3.59,14.6,_,[-.046,0,0]),r%3===2&&o.box(c,f+3.64,s,1.48,.86,3.16,Oe)}Ge(o,92*t,68,134,.019,23,149,!0,Z),Ge(o,48*t,66,384,.037,19,92,!0,I);for(let r=0;r<6;r++){const s=57+r*44;o.hull([[s-12,5,34,58,.22,111*t],[s,7,36,72,.26,111*t],[s+18,5,35,68,.24,111*t]],r===2?qe:I),o.box(111*t,70,s,6,4,3.1,J)}for(let r=0;r<17;r++)o.box(t*124,50,7+r*6,23,3,4.1,r%2?_:ne),o.box(t*82,46,393+r*5.5,49-r*1.6,24,4.56,I,[.132,0,0]);for(let r=0;r<56;r++){const s=i(-478,352),f=t*(42+.059*(s+475)),c=42+Math.min(24,.043*(s+478));o.box(f+i(-12,12),c,s,i(3,13),i(1,10),i(4,18),Mt(je,i(.36,1)))}for(let r=0;r<4;r++)_e(o,t*143,42,106+r*69,26,13,32,2,_,!1),at(o,t*143,56,106+r*69,i(11,29),I)}}if(o.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],qe),e)for(let t=0;t<150;t++){const a=-548+t*6.32,n=Math.min(29,10+(a+548)*.033),r=Math.min(67,26+.047*(a+548));for(const s of pe)o.box(s*n,r+2,a,1.83,1.84,3,t%11?ne:zt);t%12===0&&o.box(0,r+1.7,a,n*1.82,1.3,1.2,je)}_e(o,-60,62,259,91,60,234,4,J,e),_e(o,-63,121,299,61,43,96,3,je,e),_e(o,67,55,319,65,34,155,3,Z,e);for(const t of pe)if(o.box(-60+t*38,93,265,24,7,137,Z),o.box(-60+t*47,98,265,3,8,126,J),e)for(let a=0;a<16;a++){const n=209+a*7;o.box(-60+t*50,97,n,5,3,4,a%4===3?_:I),o.beam([-60+t*47,96,n],[-60+t*31,76,n],1.44,_)}if(at(o,-64,157,309,58,I),at(o,-49,121,220,49,I),e)for(let t=0;t<8;t++)at(o,i(-83,-39),155,i(276,318),i(10,36),_)}function wo(o,e){o.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(t,a)=>t===1?ge:a===2?Be:Me,.61,e?28:10,e?2:1);for(const t of pe){const a=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],n=a.map(([r,s,f,c,l])=>[r,s,f,c,0,l*t]);o.fair(n.map(([r,s,f,c,l,d])=>[r,s*.918,f*.59,c*.51,l,d]),_,.42,10,1);for(const r of pe)o.fair(n.map(([s,f,c,l,d,h])=>[s,f*.95,r>0?13:c*.97,r>0?l+12:-14,d,h]),(s,f)=>s===0||s===3?ge:f%4===2?s<7?Be:_:f%4===0?Me:s===8?I:J,.55,e?24:8,e?2:1);o.hull([[-72,41,-34,36,.1,115*t],[93,98,-58,46,.3,109*t],[281,67,-49,39,.21,89*t]],Me),vo(o,t,a,e),o.tube(116*t,0,267,39,105,_,12);for(let r=1;r<a.length-1;r++){const[s,f,c,l,d]=a[r],[h,p,,,m]=a[r+1],u=m+p-d-f,v=h-s;o.at(t*(d+f+u*.5-13),0,s+v*.5,[0,t*Math.atan2(u,v),0],()=>{vt(o,t,0,0,0,Math.hypot(u,v)*.98,13,e,1)}),e&&(o.at(t*d,l+11,s,[0,0,0],()=>{for(let b=-2;b<=2;b++)o.box(b*5,0,2,3,9,21,b%2?I:ge)}),(r===3||r===6)&&_e(o,d*t,l+4,s,41,17,66,3,ge,!0))}if(e){wt(o,!0,t*244,98,-89,21),Ge(o,t*213,89,45,.086,29,114,!0,ge),Ge(o,t*246,92,-208,-.104,35,91,!0,ge),Ge(o,t*246,-78,-208,.104,33,64,!0,_);for(let r=0;r<9;r++){const s=-.85+r*.209,f=t*(106+Math.cos(s)*151),c=-92+Math.sin(s)*283,l=102-32*s*s;o.at(f,l,c,[0,-t*s*.6,0],()=>{o.at(0,-2,0,[0,.269*t,-.056*t],()=>{const d=38+10*Math.cos(r*1.739);o.fair([[-16,d*.24,-19,-5],[-8,d*.88,-24,2],[0,d,-25,5],[7,d*.83,-22,3],[19,d*.29,-26,-4]],(h,p)=>h===1?I:p===2?Me:_,.535,12,2),o.coat(()=>o.tube(0,3,0,2.16,d*1.87,r%3===0?ge:I,9,[0,Math.PI/2,0]),he.satin);for(let h=-4;h<5;h++)o.box(h*d*.2,4.88,0,3.82,2.93,4.3,h===3?Oe:ne)})})}for(let r=0;r<9;r++)o.tube(t*142,58,51+13*r,5,71,r%3?I:_,8,[0,Math.PI*.5,0]),o.box(t*112,66,51+13*r,8,3,6,it)}}for(const t of pe)o.at(0,0,0,[0,0,0],()=>{o.hull([[-452,4,-7,7,.18,107*t],[-340,22,-21,19,.34,182*t],[-190,28,-26,27,.17,187*t],[5,23,-33,39,.29,157*t]],(a,n)=>n===2?ge:n===6?I:Me)}),_e(o,t*99,44,96,33,41,77,4,Be,e);const i=e?58:20;o.at(0,88,-14,[-Math.PI/2,0,0],()=>{o.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(t,a)=>t===1||t===6?ge:t===2||t===5?a%3===1?Oe:ne:t===8?J:Me,i)}),go(o,e),at(o,0,182,-14,73,ge),_e(o,0,65,173,81,36,132,4,I,e)}function Mo(o,e){const i=new St(72,o?182:641);o?wo(i,e):(yo(i,e),bo(i,e)),po(i,o,e);for(const[t,a,n,r]of z0[o])M0(i,t,a,n,r,o,e);return i}function So(){const o=new p0(x(),13),e=new $,i=new C0;return{set(t,a){e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(a.matrixWorld),i.setFromProjectionMatrix(e,t.coordinateSystem,t.reversedDepth)},visible(t){return o.center.copy(t),i.intersectsSphere(o)}}}function zo(o,e,i,t,a,n,r,s){const f=new st,c=t.shadowSize,l=Re(c,2670,10500,a),d=Array.from({length:6},()=>new Ct(0,0,0,0)),h={...i.shared,silhouette:{value:l.map},fleetLight:{value:new $},pitch:{value:1/c},shadowPixel:{value:.98*5340/c},bursts:{value:d}},p=fo(e,a,o,r,h),m=Tt(h,!0),u=Tt(h),v=Tt(h,!1,!0),b=new DataView(s);let g=0;const y=(L,A,k=!0)=>{const S=L.mesh(new st,A).geometry;if(k){const C=b.getUint32(g,!0);if(C!==S.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const ye=new Uint8Array(s,g+4,C);S.setAttribute("access",new Et(ye,1,!0)),g+=C+4}return S},w=[0,1].map(L=>[!1,!0].map(A=>y(Mo(L,A),m).scale(1,L?.565:.67,1))),M=[0,1].map(L=>[!1,!0].map(A=>{const k=A?v:u,S=new It(y(xo(L,A),k),k,112);return A&&p.add(S),S.instanceMatrix.setUsage(rt),S.frustumCulled=!1,o.add(S),S})),z=new St(2);z.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),z.box(-.21,.12,-.06,.31,.25,1.18,2435116);const P=new It(y(z,u,!1),u,470);P.frustumCulled=!1,P.instanceMatrix.setUsage(rt),o.add(P);const j=me(718),N=new ae,W=x(),F=x(),T=Array.from({length:80},()=>({r:j(.18,1.24),speed:j(.34,1.1),dir:x(j(-1,1),j(-1,1),j(-1,1)).normalize(),spin:x(j(-1,1),j(-1,1),j(-1,1)).normalize()}));function E(L){P.count=0;for(const A of L.blasts){if(!A.live||A.kind||A.p.distanceToSquared(L.pilot.p)>1650**2)continue;const k=A.age/A.ttl;for(let S=0;S<10&&P.count<470;S++){const C=T[(S+Math.floor(A.seed))%T.length];F.copy(A.p).addScaledVector(C.dir,(.08+2.86*k*C.speed)*A.size),N.setFromAxisAngle(C.spin,A.age*(1+C.r*5)+A.seed),W.setScalar(C.r*(1-se.smoothstep(k,.67,1))),P.setMatrixAt(P.count++,D.compose(F,N,W))}}P.instanceMatrix.needsUpdate=!0}for(const L of n){const A=new Ze(w[L.side][+(L.p.length()<3500)],m);A.matrix.copy(L.transform),A.matrixAutoUpdate=!1,A.castShadow=!0,f.add(A),L.mesh=A}l.draw(e,f,x(0,0,-1125),r);const te=ho(f);o.add(f);const D=new $,Se=x(1,1,1),V=x(),R=[],H=new bt(x(),r),U=new bt;function ee(L){H.origin.copy(L);for(const A of n)if(!(H.distanceSqToPoint(A.p)>A.radius*A.radius)&&(U.copy(H).applyMatrix4(A.inv),A.mesh.geometry.boundsTree.raycastFirst(U,Qe)))return!0;return!1}const He=So();function xe(L,A){He.set(A,o),E(L),h.fleetLight.value.copy(o.matrixWorld).invert().premultiply(l.matrix);for(const k of M)for(const S of k)S.count=0;p.begin();for(const k of L.craft)if(!k.death){const S=k.p.distanceToSquared(L.pilot.p)<108900&&He.visible(k.p),C=M[k.side][Number(S)];C.material===v&&p.assign(k,C.count),C.setMatrixAt(C.count++,D.compose(k.p,k.q,Se))}p.draw();for(const k of M)for(const S of k)S.instanceMatrix.clearUpdateRanges(),S.count&&(S.instanceMatrix.addUpdateRange(0,S.count*16),S.instanceMatrix.needsUpdate=!0);for(const k of n)k.mesh.geometry=w[k.side][+(L.pilot.p.distanceToSquared(k.p)<3500**2)];R.length=0;for(const k of L.blasts)k.live&&(k.energy=k.size*k.size*Math.exp(-4*k.age/k.ttl),k.power=k.energy/(100+k.p.distanceToSquared(L.pilot.p)),R.push(k));R.sort((k,S)=>S.power-k.power);for(let k=0;k<d.length;k++){const S=R[k];if(!S){d[k].w=0;continue}V.copy(S.p).applyMatrix4(o.matrixWorld),d[k].set(V.x,V.y,V.z,S.energy*1.61)}i.shared.flashLight.value.copy(d[0]),i.shared.occlusion.value=ee(L.pilot.p)?.052:1,V.set((L.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(L.pilot.q).applyQuaternion(o.quaternion),i.shared.ionLight.value.set(V.x,V.y,V.z,L.flash*136)}return{update:xe,clearance:te}}const ko=`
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
}`,Ao=`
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
}`;function Jt(o,e,i,t){const a=new I0(2,2),n=new P0;n.setIndex(a.index),n.setAttribute("position",a.getAttribute("position"));const r=(p,m)=>{const u=new u0(new Float32Array(t*m),m);return n.setAttribute(p,u),u.setUsage(rt)},s=r("start",3),f=r("stop",3),c=r("style",4),l=new ht({vertexShader:ko,fragmentShader:Ao,uniforms:{noise:{value:e}},transparent:!0,depthWrite:!1,blending:i?j0:m0,side:Qe,forceSinglePass:!0}),d=new Ze(n,l);d.frustumCulled=!1,d.renderOrder=i?3:4,o.add(d);let h=0;return{add(p,m,u,v,b,g){h>=t||(s.setXYZ(h,p.x,p.y,p.z),f.setXYZ(h,m.x,m.y,m.z),c.setXYZW(h,u,v,b,g),h++)},submit(){n.instanceCount=h;for(const p of[s,f,c])p.clearUpdateRanges(),h&&p.addUpdateRange(0,h*p.itemSize),p.needsUpdate=!0;h=0}}}function Lo(o,e,i){const t=Jt(o,e,!1,3200),a=Jt(o,e,!0,370),n=x(),r=x(),s=x(),f=x(),c=me(514),l=Array.from({length:97},()=>x(c(-1,1),c(-1,1),c(-1,1)).normalize().multiplyScalar(c(.21,1))),d=[];for(const h of i)for(const[p,m,u,v]of z0[h.side])d.push({p:x(p,m*(h.side?.565:.67),u+4).applyMatrix4(h.transform),size:v*h.scale*3.6,side:h.side});return function(p){const m=p.pilot.p;for(const u of d)t.add(u.p,u.p,u.size,1,u.side,.81);for(const u of p.craft){if(u.death)continue;const v=m.distanceTo(u.p),b=f.subVectors(m,u.p).normalize().dot(s.set(0,0,1).applyQuaternion(u.q));if(!(b<-.23))for(const[g,y,w,M]of S0[u.side]){n.set(g,y,w+.25).applyQuaternion(u.q).add(u.p),r.set(g,y,w+2.3).applyQuaternion(u.q).add(u.p);const z=Math.max(M*4.11,Math.min(11,v*.007));t.add(n,n,z,1,u.side,.52+b*.29),v<360&&t.add(n,r,M*2.01,0,u.side,.3)}}for(const u of p.pulses)if(u.live){const v=u.p.distanceTo(m),b=u.large?4.41:u.player?.57:1.041,g=u.large?.063:u.player?.022:.041;r.copy(u.p).addScaledVector(u.velocity,-Math.min(g,u.age+.002)),t.add(u.p,r,b+v*.00118,0,u.side,u.large?.81:u.player?1.4:.81),v<860&&t.add(u.p,u.p,b*2.8,1,u.side,.43)}p.flash>0&&(n.set(p.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(p.pilot.q).add(m),t.add(n,n,1.9,1,0,p.flash*19));for(const u of p.blasts)if(u.live){const v=u.age/u.ttl,b=u.p.distanceTo(m),g=u.size*(.15+.98*Math.sqrt(v)),y=Math.exp(-v*6.8),w=se.smoothstep(b/u.size,1.7,8);if(t.add(u.p,u.p,u.size*(1.42+w*1.03+y),1,2,(.067+w*.363)*y),!u.kind){a.add(u.p,u.p,g,2,v,u.seed);for(let z=1;z<=3;z++)s.copy(l[(z*31+Math.floor(u.seed))%l.length]),n.copy(u.p).addScaledVector(s,g*.83),a.add(n,n,g*(.33+z*.12),2,Math.min(1,v+z*.043),u.seed+z*3)}const M=b>2500?3:b>860?11:31;if(v<.79)for(let z=0;z<M;z++)s.copy(l[(z+Math.floor(u.seed))%l.length]),n.copy(u.p).addScaledVector(s,u.size*(.16+3.37*v)),r.copy(n).addScaledVector(s,-u.size*.24),t.add(n,r,Math.max(.082,u.size*.013),0,2,Math.exp(-v*3.1))}t.submit(),a.submit()}}const To=[163e3,26e4,49e3,0,-.687,-.246,0,-.138,1.127,-.187,.94,1,-.36];function k0(){const o=[],e=(t,a,n,r,s,f,c,l)=>{const d=x(a,n,r),h=new ae().setFromEuler(new l0(f,s,c,"YXZ")),p=new $().compose(d,h,x().setScalar(l)),m={p:d,q:h,scale:l,transform:p,side:t,inv:p.clone().invert(),radius:l*(t?530:665)};return o.push(m),m};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const i=me(322);for(let t=0;t<38;t++){const a=i(4900,11100),n=t<23?i(-.99,.99):i(1.05,5.3);e(t%2,a*Math.sin(n),a*i(-.665,.33),-a*Math.cos(n),i(-3,3),i(-.55,.55),i(-.7,.7),i(.56,1.38))}return o}function Vo(o){const e=[];for(const i of o){if(i.p.length()>5600)continue;const t=(a,n,r,s,f,c)=>{const l=x(a,n,r).applyMatrix4(i.transform),d=x(s,f,c).multiplyScalar(i.scale);e.push({p:l,q:i.q,inverse:i.q.clone().invert(),radius:d,reach:Math.max(s,f,c)*i.scale})};if(i.side){t(0,0,30,318,105,368);for(const a of[-1,1])t(a*172,0,-113,123,78,368)}else t(0,0,-120,109,65,531),t(0,3,288,175,81,326),t(-62,80,267,58,112,158)}return e}const{clamp:Dt}=se,ze=x(),e0=x(),t0=x(),G=x(),Ce=x(),Ie=x(),pt=x(),we=x(),fe=x(),o0=new $,a0=new ae,n0=new ae,Rt=x(0,1,0),Ft=x(0,0,-1),i0=()=>({p:x(),velocity:x(),q:new ae,hp:3}),s0=()=>({live:!1,p:x(),velocity:x(),ttl:0}),r0=(o,e)=>Array.from({length:o},e);class Do{constructor(e=k0(),i=null){this.obstruction=i,this.ships=e,this.zones=Vo(e),this.pilot=i0(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=r0(368,s0),this.blasts=r0(96,s0),this.cooldowns=e.map((t,a)=>a%5*.113),this.beamIndex=this.blastIndex=0,this.rng=me(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,this.fireTeams()}fireTeams(){const e=this.rng,i=(t,a,n,r,s,f,c,l,d=0,h=48)=>{const m={id:this.wings.length,side:t,home:x(a,n,r),course:x(),members:[],retask:d,hold:d,enemy:null};this.wings.push(m);const u=x(s,f,c).normalize(),v=new ae().setFromRotationMatrix(o0.lookAt(x(),u,Rt));for(let b=0;b<6;b++){const g=i0(),y=Math.ceil(b/2),w=b%2?1:-1,M=x(w*h*y,y?e(-.52,.52)*h:0,y*h*e(.62,1.23));g.p.copy(M).applyQuaternion(v).add(m.home),g.velocity.copy(u).multiplyScalar(l),g.q.copy(v),Object.assign(g,{id:this.craft.length,slot:b,wing:m,off:M,side:t,speed:l,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:x(),avoid:x(),phase:e(0,oe)}),m.members.push(g),this.craft.push(g)}};i(0,-28,2,-44,.08,-.084,-1,119,1.7,36),i(0,36,9,-50,-.16,-.056,-1,103,1.31,31),i(1,1,0,-388,.009,.003,-1,113,4.1,52),i(1,251,-46,-427,-1,.216,.41,148,3,36),i(0,-461,-104,-795,1,.34,-.518,193,3.76),i(1,-370,29,-1103,.669,-.107,1,214,2.1),i(1,493,-383,-689,-.847,.46,.04,201,1.3),i(0,695,239,-1712,-1,-.25,.4,202,3.25),i(1,-24,-363,-1460,.48,.15,1,171,2.24),i(0,-116,137,-1293,-.41,-.336,1,171,1.7),i(1,704,163,-1420,-.86,-.44,.36,199,2.1),i(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),i(1,461,177,854,-.32,-.21,-1,180,3.75),i(0,-216,-343,750,.15,.36,-1,173,3.61);for(let t=14;t<28;t++){const a=e(0,oe),n=e(890,2710);i(t%2,n*Math.cos(a),e(-720,550),-970+n*Math.sin(a),-Math.cos(a),e(-.34,.34),-Math.sin(a),e(164,263),e(1,5),e(36,74))}i(1,-510,-602,-2025,.82,-.5,.11,218,4.2),i(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),i(1,820,902,-678,-1,-.39,-.2,210,2.74),i(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[t,a,n,r,s]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const f=this.craft[t];f.p.set(a,n,r),f.q.multiply(n0.setFromAxisAngle(Ft,s))}for(let t=0;t<68;t++){const a=this.craft[12+Math.floor(e(0,58))],n=this.craft[12+Math.floor(e(0,58))];if(a.side!==n.side){const r=this.pulse(a.p,a.side,n.p,a,!1),s=e(.1,.83)*Math.min(r.ttl,a.p.distanceTo(n.p)/1030);r.p.addScaledVector(r.velocity,s),r.age=s,r.ttl-=s}}for(const[t,a,n,r,s]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const f=this.burst(we.set(a,n,r).applyMatrix4(this.ships[t].transform),s);f.age=e(.06,.51)}}burst(e,i,t,a=0){const n=this.blasts[this.blastIndex++%this.blasts.length];return n.live=!0,n.p.copy(e),t?n.velocity.copy(t).multiplyScalar(.28):n.velocity.setScalar(0),n.size=i,n.kind=a,n.age=0,n.seed=this.rng(0,95),n.ttl=a?.32:i>39?this.rng(2.7,4.7):this.rng(1.01,2.12),n}pulse(e,i,t,a,n){const r=this.pulses[this.beamIndex++%this.pulses.length];r.live=!0,r.p.copy(e),r.owner=a,r.side=i,r.large=n,r.player=a===this.pilot,r.velocity.subVectors(t,e);const s=r.velocity.length(),f=n?1230:r.player?1610:1030;if(r.velocity.setLength(f),r.ttl=n?s/f:r.player?1.25:1.67,r.blocked=!1,this.obstruction){const c=this.obstruction(e,Ie.copy(r.velocity).normalize(),r.ttl*f,a.transform?92:0);c<r.ttl*f-.001&&(r.blocked=!0,r.ttl=c/f)}return r.age=0,r}task(e){const i=e.members.find(c=>!c.death);if(e.lead=i,!i)return;const t=this.rng;let a=1/0,n;for(const c of this.wings){if(e.side===c.side)continue;const l=c.members.find(h=>!h.death);if(!l)continue;const d=l.p.distanceToSquared(i.p)*t(.56,1.48);d<a&&(a=d,n=l)}const r=i.p.distanceToSquared(this.pilot.p)<4800**2,s=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const c=e.id%2?1:-1;e.course.set(c*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(s||t()<.43||!n){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const c=s&&r?438:1830;e.course.add(we.set(t(-c,c),t(-.56,.56)*c,t(-c,c))),r||e.course.lerp(we.set(0,0,-800),.6)}else e.enemy=n;e.retask=this.time+t(2.91,6.04)}steer(e,i){const t=e.wing,a=t.lead,n=this.time;if(e.death||!a)return;t.enemy&&!t.enemy.death?G.copy(t.enemy.p).addScaledVector(t.enemy.velocity,.41):G.copy(t.course),a!==e&&a.p.distanceToSquared(e.p)<740**2&&(t0.copy(e.off).applyQuaternion(a.q).add(a.p).addScaledVector(a.velocity,.65),G.lerp(t0,t.enemy?.67:.89));const s=t.id>=28,f=e.p.distanceToSquared(this.pilot.p)>(s?1150:3500)**2;f&&G.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&n>t.hold&&!f&&!s&&G.lerp(e.attack.p,a===e?.47:.26),G.x+=Math.sin(e.phase+n*.965)*51,G.y+=Math.cos(e.phase*.43+n*.76)*58,e.accel.subVectors(G,e.p).setLength(s?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(f?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const l of this.craft){if(l===e||l.death)continue;const d=e.p.distanceToSquared(l.p);d<2809&&e.avoid.addScaledVector(we.subVectors(e.p,l.p),Math.min(29,6520/(d+19))*(1-d/2809))}Ce.copy(e.p).addScaledVector(e.velocity,.71);for(const l of this.zones){if(l.p.distanceToSquared(Ce)>(l.reach+97)**2)continue;Ie.subVectors(Ce,l.p).applyQuaternion(l.inverse),we.copy(l.radius).addScalar(82);const d=Ie.divide(we).length();d<1.46&&(Ie.divide(we).normalize().applyQuaternion(l.q),e.avoid.addScaledVector(Ie,Dt(1.46-d,0,1)*860))}const c=this.pilot.p.distanceTo(e.p);c<54&&n>.29&&e.avoid.addScaledVector(Ie.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-c)),n<t.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,i){if(e.death){if(e.death-=i,e.death>0)return;e.death=0;let r=this.ships[e.side?1:0];for(let s=0;s<27;s++){const f=this.ships[s];f.side===e.side&&f.p.distanceToSquared(this.pilot.p)<r.p.distanceToSquared(this.pilot.p)&&(r=f)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(r.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const t=this.time;(this.tick+e.id)%6===0&&this.steer(e,i),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(we.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,i).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,i),ze.copy(e.velocity).normalize(),e0.crossVectors(ze,Rt).normalize();const a=Dt(e0.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(t*2+e.phase);if(e.bank+=(a-e.bank)*(1-Math.exp(-4.6*i)),a0.setFromRotationMatrix(o0.lookAt(we.setScalar(0),ze,Rt)).multiply(n0.setFromAxisAngle(Ft,e.bank)),e.q.slerp(a0,1-Math.exp(-6*i)),t>=e.seek){let r=.21,s=null;for(const f of this.craft){if(f.side===e.side||f.death)continue;fe.subVectors(f.p,e.p);const c=fe.length();if(c>1360||c<23)continue;const l=ze.dot(fe)/c-c*26e-5;l>r&&(s=f,r=l)}if(e.side&&!this.respawn&&t>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const f=ze.dot(fe.subVectors(this.pilot.p,e.p).normalize());f>.68&&(f>r||e.id%9===4)&&(s=this.pilot)}e.attack=s,e.seek=t+this.rng(.34,.71)}const n=e.attack;if(n&&!n.death&&t>e.next){const r=n.p.distanceTo(e.p),s=n===this.pilot?29:19;G.copy(n.p).addScaledVector(n.velocity,r/1030),G.add(we.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(s)),ze.dot(fe.subVectors(G,e.p).normalize())>.57&&this.pulse(e.p,e.side,G,e,!1),e.next=t+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let i=0;i<this.ships.length;i++){if(this.time<this.cooldowns[i])continue;const t=this.ships[i],a=this.ships[i>=16&&i<27?16+(i-16+1+Math.floor(e(0,5)))%11:(i+1+Math.floor(e(0,4))*2)%16];if(t.side===a.side){this.cooldowns[i]+=1;continue}const n=t.side?112:80,r=Ce.set(e(-n,n),t.side?55:48,e(-280,280)).applyMatrix4(t.transform),s=this.craft[Math.floor(e(0,this.craft.length))];if(i<16&&t.side!==s.side&&!s.death&&s.p.distanceToSquared(r)<1800**2)this.pulse(r,t.side,G.copy(s.p).addScaledVector(s.velocity,.52),t,!1);else{const f=G.set(e(-77,77),a.side?55:48,e(-291,272)).applyMatrix4(a.transform);this.pulse(r,t.side,f,t,!0)}this.cooldowns[i]=this.time+(i<10?e(.51,1.49):i<27?e(1.27,2.48):e(3.3,5.8))}}select(){const e=this.pilot;ze.copy(Ft).applyQuaternion(e.q);let i=.9958,t=-2;this.target=this.threat=null;for(const a of this.craft){if(a.death||!a.side)continue;fe.subVectors(a.p,e.p);const n=fe.length(),r=fe.dot(ze)/Math.max(.01,n),s=r-22e-5*n;s>t&&(this.threat=a,t=s);const f=r-n*19e-7+(a===this.lock?.0012:0);if(n<1760&&f>i){if(this.obstruction&&this.obstruction(e.p,Ie.copy(fe).normalize(),n)<n-5)continue;i=f,this.target=a}}this.lock=this.target}release(){const e=this.pilot;this.next=this.time+.102;const i=this.fired++%2*2-1;Ce.set(5.07*i,-.28,-2).applyQuaternion(e.q).add(e.p);const t=this.target;if(!t)G.copy(e.p).addScaledVector(ze,600);else{G.copy(t.p);for(let a=0;a<2;a++)G.copy(t.p).addScaledVector(t.velocity,Ce.distanceTo(G)/1610)}this.pulse(Ce,0,G,e,!1),this.flash=.068}impact(e,i){if(e.live=!1,i===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const t=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,t-this.shield)),this.shield=Math.max(0,this.shield-t),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(i.p,48,i.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),i.hp-=e.player?1.23:1,i.hp>0){this.burst(e.p,8,i.velocity,1);return}i.death=this.rng(4,8),this.burst(i.p,26,i.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,i){const t=Math.min(e.ttl,i);if(e.age+=t,e.ttl-=i,e.p.addScaledVector(e.velocity,t),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let a=null,n=1/0;for(let r=e.side?-1:0;r<this.craft.length;r++){const s=r<0?this.pilot:this.craft[r];if(s.side===e.side||s.death||s.p.distanceToSquared(e.p)>46**2)continue;fe.subVectors(e.p,s.p),pt.subVectors(e.velocity,s.velocity);const f=Dt(fe.dot(pt)/Math.max(.01,pt.lengthSq()),0,t),c=e.player?9.7:s===this.pilot?8:8.5;fe.addScaledVector(pt,-f).lengthSq()<c*c&&-f<n&&(n=-f,a=s)}a&&(e.p.addScaledVector(e.velocity,n),this.impact(e,a))}step(e,i){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const t of this.wings)(this.time>=t.retask||t.lead?.death)&&this.task(t);for(const t of this.craft)this.move(t,e);this.barrage(),this.select(),i&&!this.respawn&&this.time>=this.next&&this.release();for(const t of this.pulses)t.live&&this.travel(t,e);for(const t of this.blasts)t.live&&(t.age+=e,t.p.addScaledVector(t.velocity,e),t.age>=t.ttl&&(t.live=!1))}}function Ro(){const o=me(431),e=2048,i=document.createElement("canvas");i.width=i.height=e;const t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,e,e),t.globalCompositeOperation="lighter";const a=[];for(let r=0;r<111;r++){const s=o(0,e),f=o(0,e),c=o(21,168);a.push({x:s,y:f,r:c}),t.save(),t.translate(s,f),t.rotate(o(-.73,.73)),t.scale(1,o(.47,1.1));const l=t.createRadialGradient(0,0,0,0,0,c*1.5);l.addColorStop(0,"#643716"),l.addColorStop(.37,"#281506"),l.addColorStop(1,"#000"),t.fillStyle=l,t.fillRect(-c*1.6,-c*1.6,3.2*c,3.2*c);for(let d=0;d<5;d++){t.beginPath();const h=o(0,oe);t.arc(0,0,(d+.52)*c*.21,h,h+o(.81,5.77)),t.strokeStyle=d%2?"#813819":"#783313",t.lineWidth=o(.46,1.04),t.stroke()}for(let d=0;d<66;d++){const h=o(0,oe),p=c*Math.pow(o(.02,1.29),1.25);t.save(),t.translate(Math.cos(h)*p,Math.sin(h)*p),t.rotate(Math.round(h*4)/4);const m=o(7,39),u=o()>.184;for(let v=-3;v<4;v++){const b=v*3.8;if(!(o()<.51)){t.fillStyle=u?"#5d2911":"#35475a",t.fillRect(0,b,m,.78);for(let g=0;g<7;g++)t.fillStyle=o()<.123?"#fffce4":u?"#ce813b":"#739bb1",t.fillRect(o(0,m),b+o(-1.6,1.6),o(.42,2.1),o(.38,1.48))}}t.restore()}t.restore()}for(const{x:r,y:s}of a){const f=a.slice().sort((c,l)=>Math.hypot(c.x-r,c.y-s)-Math.hypot(l.x-r,l.y-s));for(let c=1;c<=3;c++){const l=f[c];if(l.x<r&&c<3)continue;t.beginPath(),t.moveTo(r,s);const d=l.x-r,h=l.y-s;t.bezierCurveTo(r+d*.26+o(-36,36),s+h*.19,l.x-.29*d,l.y-.29*h+o(-42,42),l.x,l.y);for(const[p,m]of[["#0f0603",5],["#2c1509",1.9],["#874926",.69]])t.strokeStyle=p,t.lineWidth=m,t.stroke()}}const n=new h0(i);return n.wrapS=n.wrapT=dt,n.anisotropy=4,n}function Fo(o,e,i){const t=y0(e,x0()),a=new Ze(new q0(Te+1500,192,128),new ht({uniforms:{cities:{value:Ro()},noise:{value:i},east:{value:t.right},north:{value:t.ahead}},depthWrite:!1,transparent:!0,blending:m0,vertexShader:`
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
    }`}));return a.renderOrder=-22,o.add(a),a}function Eo(){const o=document.querySelector("#scope"),e=o.getContext("2d"),i=x(),t=x(),a=x(),n=[];return(r,s,f)=>{if(o.hidden=!r,!r||o.parentElement.hidden)return;const c=innerWidth,l=innerHeight,d=Math.min(1.6,devicePixelRatio);(o.width!==Math.round(c*d)||o.height!==Math.round(l*d))&&(o.width=Math.round(c*d),o.height=Math.round(l*d)),e.setTransform(d,0,0,d,0,0),e.clearRect(0,0,c,l);const h=g=>{i.copy(g).applyMatrix4(s.matrixWorld).applyMatrix4(f.matrixWorldInverse);const y=i.z<-.2;return i.applyMatrix4(f.projectionMatrix),i.set((i.x+1)*c*.5,(1-i.y)*l*.5,i.z),y},p=r.pilot;if(r.damage>0){const g=e.createRadialGradient(c*.5,l*.5,0,c*.5,l*.5,c*.55);g.addColorStop(0,"#ec431000"),g.addColorStop(1,"rgba(255,68,15,"+r.damage*.52+")"),e.fillStyle=g,e.fillRect(0,0,c,l)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,n.length=0;for(const g of r.craft)!g.side||g.death||(g.range=p.p.distanceTo(g.p),g.range<1680&&h(g.p)&&i.x>21&&i.x<c-21&&i.y>52&&i.y<l-68&&(g.x=i.x,g.y=i.y,n.push(g)));n.sort((g,y)=>g===r.target?-1:y===r.target?1:g.range-y.range);for(let g=0;g<Math.min(n.length,7);g++){const y=n[g],w=y.x,M=y.y,z=Math.min(42,Math.max(10,l*9/(25+y.range)));e.beginPath(),y===r.target?(e.strokeStyle=e.fillStyle=r.hit>0?"#fff5ca":"#ffac74",e.moveTo(w,M-z),e.lineTo(w+z,M),e.lineTo(w,M+z),e.lineTo(w-z,M),e.closePath(),e.fillText(Math.round(y.range)+" M",w,M+z+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(w-4,M-z-4),e.lineTo(w,M-z),e.lineTo(w+4,M-z-4)),e.stroke()}const m=p.p.length();if(m>3950||!n.length&&r.threat){t.copy(m>3950?a.setScalar(0):r.threat.p).applyMatrix4(s.matrixWorld).applyMatrix4(f.matrixWorldInverse);const g=Math.atan2(-t.y,t.x),y=c*.5+Math.cos(g)*Math.min(l*.32,c*.39),w=l*.5+Math.sin(g)*l*.32;e.save(),e.translate(y,w),e.rotate(g),e.strokeStyle=m>3950?"#fcdfb8":"#ff8f71",e.beginPath(),e.moveTo(-5,-6),e.lineTo(3,0),e.lineTo(-5,6),e.stroke(),e.restore()}const u=r.respawn?"RELAUNCH  "+Math.ceil(r.respawn):m>3950?"LEAVING FORMATION":r.time-r.lastKill<.89?"INTERCEPT  +1":"";u&&(e.fillStyle="#ffe6b7",e.fillText(u,c/2,l*.18));const v=c<700?87:34,b=c/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",b,v+1),e.fillText("HULL",b,v+17);for(const[g,y]of[r.shield,p.hp].entries())e.fillStyle="#111922c0",e.fillRect(b+35,v-5+g*16,87,4),e.fillStyle=g===1?"#eee1c9":"#93d7f3",e.fillRect(b+35,v-5+g*16,y*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(r.eliminations).padStart(2,"0"),b+136,v+10)}}function Zo(o,e,i,t,a,n,r,s){const f=new st,c=x(),l=new ae,d=x(),h=x(),p=Eo();let m,u,v,b,g,y=!1;function w(){if(so(n,To),n.battle=!0,n.world.survey(n),c.copy(n.position),f.quaternion.copy(n.orientation),l.copy(f.quaternion).invert(),!v){u=k0();const E=n.light.clone().applyQuaternion(l);v=zo(f,e,i,t,a,u,E,s),g=Lo(f,i.noise.value,u),b=Fo(o,c,i.noise.value),o.add(f)}m=new Do(u,v.clearance.obstruction),y=!0,f.visible=b.visible=!0,document.body.classList.add("battle")}const M=x(),z=new ae,P={};function j(E){const te=m.pilot;if(!n.assist||E.brake||Math.abs(E.yaw)+Math.abs(E.pitch)>.055||E.roll||te.p.lengthSq()<4100**2||(M.copy(te.p).negate().normalize().applyQuaternion(z.copy(te.q).invert()),M.applyAxisAngle(N,n.bank),M.z<-.75))return E;const D=Math.atan2(-M.x,-M.z);return Object.assign(P,E,{yaw:se.clamp(D*1.71,-.92,.92),pitch:M.y*.86})}const N=x(0,0,1);function W(E,te){const D=m.pilot;if(D.p.subVectors(n.position,c).applyQuaternion(l),D.velocity.copy(n.velocity).applyQuaternion(l),D.q.copy(n.orientation).premultiply(l),D.jolt=0,v.clearance.contact(D),D.jolt&&(n.jolt=Math.max(D.jolt,n.jolt)),D.p.lengthSq()>5800*5800){n.battle=!1;return}const Se=m.respawn,V=m.fired,R=m.eliminations,H=m.damage;m.step(E,te.firing),m.fired!==V&&r.event("pulse"),R!==m.eliminations&&r.event("break"),m.damage>H&&(n.jolt=.55,r.event("impact")),m.respawn?D.velocity.multiplyScalar(Math.exp(-E*7)):Se&&(D.p.setScalar(0),D.velocity.setScalar(0),n.orientation.copy(f.quaternion),n.bank=n.boost=0,n.spin.setScalar(0),D.q.identity()),n.position.copy(D.p).applyQuaternion(f.quaternion).add(c),n.velocity.copy(D.velocity).applyQuaternion(f.quaternion)}function F(E){if(!n.battle){y&&(y=f.visible=b.visible=!1,document.body.classList.remove("battle"),i.shared.flashLight.value.w=i.shared.ionLight.value.w=0,i.shared.occlusion.value=1,p(null));return}b.position.subVectors(Bt,n.position),f.position.subVectors(c,n.position),f.updateMatrixWorld(),d.subVectors(n.position,c).applyQuaternion(l),h.copy(E.position).applyQuaternion(l).add(d),v.clearance.clip(d,h),E.position.subVectors(h,d).applyQuaternion(f.quaternion),E.updateMatrixWorld(),v.update(m,E),g(m),p(m,f,E)}function T(){return n.battle?{battle:{time:m.time,eliminations:m.eliminations,fired:m.fired,hits:m.streak,shield:m.shield,hull:m.pilot.hp,lost:m.lost,ships:u.length,fighters:m.craft.filter(E=>!E.death).length,bank:n.bank,tally:m.tally.slice()}}:{}}return{start:w,step:W,update:F,stats:T,controls:j,get readout(){return m}}}export{Qo as A,so as B,qo as C,Bt as D,jt as E,lt as F,Ho as G,jo as H,_o as I,No as J,Uo as K,Wo as L,Oo as M,ho as N,Zo as O,St as P,oe as T,Te as a,x0 as b,Ue as c,Z0 as d,xt as e,io as f,oo as g,ct as h,de as i,ao as j,no as k,y0 as l,Yt as m,ot as n,to as o,Mt as p,Ko as q,me as r,Fe as s,Bo as t,Go as u,x as v,be as w,Xo as x,$o as y,Yo as z};
