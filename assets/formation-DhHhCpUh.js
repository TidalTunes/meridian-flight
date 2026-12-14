import{f as Eo,C as Fe,M as $,cf as ro,cg as _,h as Do,i as Wt,az as Qt,k as jt,ch as Jt,g as L0,u as T0,ap as V0,ar as R0,z as wt,a as E0,aU as D0,P as co,c5 as Kt,D as vt,ci as Dt,x as F0,ai as e0,L as lo,K as t0,av as ho,V as y0,cj as G,ck as Fo,O as Po,d as Co,cl as Io,S as jo,cm as w0,cn as Ft,co as fo,cp as M0,cq as Yt,F as qo,aM as Wo,cr as Uo,bD as Oo,bH as Ho,o as Ut,cs as I0,ct as Bo}from"./three-core-BEJkWKGc.js";import"./three-renderer-BaL6QbD6.js";import{M as No}from"./spatial-index-BEDZqexd.js";const ge=2*Math.PI,x=(t=0,e=0,n=0)=>new Eo(t,e,n);function ye(t){return(e=0,n=1)=>(t=Math.imul(1664525,t)+1013904223>>>0,e+(n-e)*t/4294967296)}const s0=new Map;function k0(t){return t.isColor?t:(s0.has(t)||s0.set(t,new Fe(t)),s0.get(t))}const qt=(t,e)=>k0(t).clone().multiplyScalar(e),_o=x(1,1,1),Qo=x(0,0,1),j0=t=>t.isQuaternion?t:new _().setFromEuler(new Jt(...t)),Ko=x(),Yo=x(),Me=x(),Qe=x();class o0{constructor(e=1,n=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new $,this.tile=e,this.rand=ye(n)}at(e,n,r,o,a){const s=this.m;this.m=s.clone().multiply(new $().compose(x(e,n,r),j0(o),_o)),a(),this.m=s}face(e,n,r,o){const a=e[0],s=e[1],i=e[2],l=k0(n);Me.crossVectors(Ko.subVectors(s,a),Yo.subVectors(i,a)).normalize();const c=Math.abs(Me.x),h=Math.abs(Me.y),d=Math.abs(Me.z),f=c>h&&c>d?"z":"x",p=h>c&&h>d?"z":"y";Me.transformDirection(this.m);const g=this.p.length/3,u=o?o[0]:this.rand(),m=o?o[1]:this.rand();for(let v=0;v<e.length;v++){const y=e[v];Qe.copy(y).applyMatrix4(this.m),this.p.push(Qe.x,Qe.y,Qe.z),this.n.push(Me.x,Me.y,Me.z),this.c.push(l.r,l.g,l.b),r?this.uv.push(...r[v]):this.uv.push(u+y[f]/this.tile,m+y[p]/this.tile),v>1&&this.idx.push(g,g+v-1,g+v)}}box(e,n,r,o,a,s,i,l){const c=e-o/2,h=e+o/2,d=n-a/2,f=n+a/2,p=r-s/2,g=r+s/2,u=x(c,d,p),m=x(h,d,p),v=x(c,f,p),y=x(h,f,p),w=x(c,d,g),M=x(h,d,g),k=x(c,f,g),b=x(h,f,g);if(l){const T=j0(l),E=x(e,n,r);for(const V of[u,m,v,y,w,M,k,b])V.sub(E).applyQuaternion(T).add(E)}this.blocks.push(this.p.length/3),this.face([u,v,y,m],i),this.face([w,M,b,k],i),this.face([k,b,y,v],i),this.face([u,m,M,w],i),this.face([u,w,k,v],i),this.face([m,y,b,M],i)}skin(e,n,r=!0){const o=e[0].length,a=Array.from({length:o},()=>[this.rand(),this.rand()]);for(let s=1;s<e.length;s++){const i=e[s],l=e[s-1];for(let c=0;c<o;c++){const h=(c+1)%o;this.face([l[c],l[h],i[h],i[c]],typeof n=="function"?n(s-1,c):n,null,a[c])}}r&&(this.face([...e[0]].reverse(),typeof n=="function"?n(0,-1):n),this.face(e.at(-1),typeof n=="function"?n(e.length-2,-1):n))}hull(e,n,r=!0){this.skin(e.map(([o,a,s,i,l=.28,c=0])=>{const h=Math.min((i-s)*.42,a*l),d=a*(1-l);return[x(c+a,s+h,o),x(c+a,i-h,o),x(c+d,i,o),x(c-d,i,o),x(c-a,i-h,o),x(c-a,s+h,o),x(c-d,s,o),x(c+d,s,o)]}),n,r)}surface(e,n,r=!0,o=!0,a=.64,s){const i=e[0].length,l=o?i:i-1,c=this.rand(),h=this.rand(),d=[],f=e.map((u,m)=>{let v=0;const y=[];for(let w=0;w<=l;w++){const M=u[w%i];w&&(v+=M.distanceTo(u[w-1]));const k=m?d[m-1][w][1]+M.distanceTo(e[m-1][w%i])/this.tile:h;y.push(s?s(m,w):[c+v/this.tile,k])}return d.push(y),u.map((w,M)=>{const k=u[(M+1)%i],b=u[(M+i-1)%i];return!o&&M===0?k.clone().sub(w).normalize():!o&&M===i-1?w.clone().sub(b).normalize():k.clone().sub(w).normalize().add(w.clone().sub(b).normalize()).normalize()})}),p=e.slice(1).map((u,m)=>u.map((v,y)=>v.clone().sub(e[m][y]).normalize())),g=(u,m,v,y)=>{const w=m%i,M=p[v][w],k=p[2*u-v-1]?.[w],b=k&&M.dot(k)>a?M.clone().add(k):M;return Me.crossVectors(f[u][w],b).transformDirection(this.m),Qe.copy(e[u][w]).applyMatrix4(this.m),this.p.push(Qe.x,Qe.y,Qe.z),this.n.push(Me.x,Me.y,Me.z),this.c.push(y.r,y.g,y.b),this.uv.push(...d[u][m]),this.p.length/3-1};for(let u=0;u<e.length-1;u++){let m,v,y;for(let w=0;w<l;w++){const M=typeof n=="function"?n(u,w):n;if(M===null){y=null;continue}const k=k0(M);y!==k&&(m=g(u,w,u,k),v=g(u+1,w,u,k));const b=g(u,w+1,u,k),T=g(u+1,w+1,u,k);this.idx.push(m,b,T,m,T,v),y=k,m=b,v=T}}r&&o&&(this.face(e[0].slice().reverse(),typeof n=="function"?n(0,-1):n),this.face(e.at(-1),typeof n=="function"?n(e.length-2,-1):n))}fair(e,n,r=.64,o=24,a=2,s=!0){const i=e.map(([f,p,g,u,m,v=0])=>[f,p,g,u,v]),l=f=>Math.sign(f)*Math.pow(Math.abs(f)<1e-8?0:Math.abs(f),r),c=(f,p)=>(i[f+1][p]-i[f][p])/(i[f+1][0]-i[f][0]),h=(f,p)=>{if(f===0)return c(0,p);if(f===i.length-1)return c(f-1,p);const g=c(f-1,p),u=c(f,p);return g*u>0?2*g*u/(g+u):0},d=[];for(let f=0;f<i.length-1;f++){const p=i[f],g=i[f+1];for(let u=0;u<a+(f===i.length-2?1:0);u++){const m=u/a,v=m*m*(3-2*m),y=m*(1-m)*(g[0]-p[0]),[w,M,k,b,T]=p.map((E,V)=>E+(g[V]-E)*v+y*((1-m)*h(f,V)-m*h(f+1,V)));d.push(Array.from({length:o},(E,V)=>{const L=ge*V/o;return x(T+M*l(Math.cos(L)),(k+b+(b-k)*l(Math.sin(L)))*.5,w)}))}}this.surface(d,typeof n=="function"?(f,p)=>n(Math.floor(f/a),p<0?-1:Math.round((p+.5)*8/o)%8):n,s)}barrel(e,n,r,o,a=32,s=!1){this.surface(r.map(([i,l,c=l])=>Array.from({length:a},(h,d)=>{const f=ge*d/a;return x(e+l*Math.cos(f),n+c*Math.sin(f),i)})),o,s,!0,.9)}hose(e,n,r,o=6,a=e.length*2){const s=new ro(e.map(c=>x(...c))),i=s.computeFrenetFrames(a,!1),l=s.getSpacedPoints(a).map((c,h)=>Array.from({length:o},(d,f)=>{const p=ge*f/o;return c.clone().addScaledVector(i.normals[h],n*Math.cos(p)).addScaledVector(i.binormals[h],n*Math.sin(p))}));this.surface(l,r,!1)}lathe(e,n,r,o,a=16,s=!0){this.skin(r.map(([i,l,c=l])=>Array.from({length:a},(h,d)=>{const f=(d+.5)*ge/a;return x(e+l*Math.cos(f),n+c*Math.sin(f),i)})),o,s)}tube(e,n,r,o,a,s,i=12,l){l?this.at(e,n,r,l,()=>this.lathe(0,0,[[-a/2,o],[a/2,o]],s,i)):this.lathe(e,n,[[r-a/2,o],[r+a/2,o]],s,i)}beam(e,n,r,o,a=r,s=4){const i=x(...e),l=x(...n),c=i.clone().lerp(l,.5),h=i.distanceTo(l),d=new _().setFromUnitVectors(Qo,l.sub(i).normalize());this.at(...c.toArray(),d,()=>{s===4?this.box(0,0,0,r,a,h,o):this.tube(0,0,0,r/2,h,o,s)})}plate(e,n,r,o,a=0){let s=0,i=0,l=0;for(let h=0;h<e.length;h++){const[d,f]=e[h],[p,g]=e[(h+1)%e.length];s+=d,i+=f,l+=d*g-f*p}s/=e.length,i/=e.length,l>0&&(e=e.slice().reverse());const c=(h,d=0)=>e.map(([f,p])=>x(f+(s-f)*d,h,p+(i-p)*d));a?this.skin([c(n,a),c(n+(r-n)*.28),c(r-(r-n)*.28),c(r,a)],o):this.skin([c(n),c(r)],o)}coat(e,n=1){const r=this.p.length/3;e(),this.coatings??=[],this.coatings.push([r,this.p.length/3,n])}mesh(e,n,r=!0){if(!this.idx.length)return;const o=new Do;if(o.setAttribute("position",new Wt(this.p,3)),n.userData.unlit||o.setAttribute("normal",new Wt(this.n,3)),o.setAttribute("color",new Wt(this.c,3)),this.coatings){const s=new Uint8Array(this.p.length/3);for(const[i,l,c]of this.coatings)s.fill(Math.round(c*255),i,l);o.setAttribute("coating",new Qt(s,1,!0))}if(n.userData.unlit||o.setAttribute("uv",new Wt(this.uv,2)),this.blocks.length&&n.isShaderMaterial){const s=new Float32Array(4*this.p.length/3),i=(l,c)=>.5*x().fromArray(this.p,3*l).distanceTo(x().fromArray(this.p,3*c));for(const l of this.blocks)for(let c=l;c<l+24;c+=4){const h=i(c,c+1),d=i(c,c+3),f=Math.max(1e-4,Math.min(h*.36,d*.36,.0035*this.tile)),p=h/f,g=d/f;s.set([-p,-g,p,g,p,-g,p,g,p,g,p,g,-p,g,p,g],c*4)}o.setAttribute("seams",new Qt(s,4))}o.setIndex(this.idx);const a=new jt(o,n);return a.castShadow=r,o.computeBoundingSphere(),e.add(a),a}}function ni(...t){return(e,n,r,o,a)=>{const s=i=>i===t.length?a():t[i].at(e,n,r,o,()=>s(i+1));s(0)}}const ot={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function $o(t){const e=x(-.287,1.578,-3.193),n={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new $},readingClip:{value:new $},readingDepth:{value:null}};function r(a,s,i){const c=new L0(1280,1280,T0);c.compareFunction=t?V0:R0,c.minFilter=c.magFilter=wt;const h=new E0(1280,1280,{depthTexture:c,format:D0}),d=new co(105,1,.09,2.32);d.position.copy(e),d.lookAt(0,.893,-3.934),d.updateMatrixWorld();const f=new Kt({colorWrite:!1,side:vt}),p=new Dt;for(const u of[...s,i])p.add(new jt(u.geometry,f));const g=a.getRenderTarget();a.setRenderTarget(h),a.clear(),a.render(p,d),a.setRenderTarget(g),n.readingClip.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),n.readingDepth.value=c,f.dispose()}function o(a,s){n.reading.value=s,a.updateMatrix(),n.seatFromWorld.value.copy(a.matrix).invert()}return{prepare:r,follow:o,uniforms:n}}const Go=`
  uniform mat4 readingClip,seatFromWorld;
  uniform vec3 bulb;
  uniform float reading;
  uniform sampler2DShadow readingDepth;
`,Xo=`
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
`;function Zo(){const t=document.createElement("canvas"),e=1024,n=ye(29471);t.width=t.height=e;const r=t.getContext("2d"),o=(h,d,f,p,g,u,m=130,v=0)=>{if(r.fillStyle="rgb("+g+","+u+","+m+")",!v)return r.fillRect(h,d,f,p);r.beginPath(),r.roundRect(h,d,f,p,v),r.fill()},a=(h,d)=>{o(h-3,d-3,6,6,54,68,145,3),o(h-2,d-2,4,4,112,199,94,2),o(h-1,d-1,2,2,88,71,188,1)},s=(h,d,f,p)=>{o(h-1,d-2,f+2,p+4,87,107,112,5),o(h,d,f,p,111,201,140,4),o(h+2,d+2,f-4,p-4,132,241,91,3)};o(0,0,e,e,36,21,179);for(let h=0;h<2;h++)for(let d=0;d<4;d++){const f=d*256,p=h*512;o(f+1,p+2,254,508,60,136,119,3),o(f+3,p+5,250,502,91,203,102,6);const g=Math.floor(n(101,173));for(let u=0;u<2;u++)o(f+12+u*111,p+20,107,468,92,Math.floor(n(170,211)),g,6);s(f+117,p+19,9,473),s(f+14,p+16,9,479),s(f+217,p+16,9,474);for(const u of[48,98,391,462])s(f+12,p+u,214,10);o(f+229,p+8,19,490,82,174,152,4);for(let u=14;u<502;u+=36)for(let m of[8,239])a(f+m,p+u);for(let u=22;u<220;u+=28)for(let m of[10,502])a(f+u,p+m);(d+h)%3!==2&&(o(f+46,p+65,57,21,63,21,185,2),o(f+49,p+67,51,15,67,59,127),o(f+52,p+70,44,3,65,146));for(let u=0;u<4;u++){const m=f+(u%2?205:38),v=p+(u>1?373:134);o(m-5,v-5,10,10,65,27,115,5),a(m,v)}if(d===2||h===0)for(let u=0;u<13;u++)o(f+41+5*u,p+411,3,n(7,23),89,65,154)}const i=r.getImageData(0,0,e,e).data,l=new Uint8ClampedArray(i.length);for(let h=0;h<e;h++)for(let d=0;d<e;d++){const f=4*(d+e*h),p=i[4*((d+1023)%e+e*h)]-i[4*((d+1)%e+e*h)],g=i[4*(d+e*((h+1023)%e))]-i[4*(d+e*((h+1)%e))];l[f]=128+p*1.93,l[f+1]=128+g*1.93,l[f+2]=i[f+1],l[f+3]=i[f+2]+.63*(Math.abs(p)+Math.abs(g))}const c=new F0(new Uint8Array(l.buffer),e,e);return c.generateMipmaps=!0,c.wrapS=c.wrapT=e0,c.minFilter=lo,c.magFilter=wt,c.anisotropy=4,c.needsUpdate=!0,c}function si(t,e,n,r,o,a,s=16){const i=s*5,l=Array.from({length:2*a+1},(h,d)=>{const f=n+(r-n)*d/(2*a);return Array.from({length:i},(p,g)=>{const u=g*ge/i,m=e+.009*(d%2)-.005*(g%5===0);return x(Math.cos(u)*m,Math.sin(u)*m,f)})}),c=Array.from({length:a*s},(h,d)=>qt(o,.952+.065*Math.cos(152*d)));t.surface(l,(h,d)=>c[Math.floor(h/2)*s+Math.floor(d/5)],!1,!0,.64,(h,d)=>[d/20,h/4])}function ri(t,e,n,r,o,a,s=!1,i=1){const l=new Fe(i,s?1:0,e*.819),c=40,h=(f,p)=>{const g=[],u=[];for(let m=0;m<c;m++){const v=Math.cos(ge*m/c)*f,y=Math.sin(ge*m/c)*f;u.push(x(e+o*v,n+o*y,r-a*p)),g.push([v,y])}return{points:u,uv:g}};let d=h(1,0);for(const[f,p]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const g=h(f,p);for(let u=0;u<c;u++){const m=(u+1)%c;t.face([d.points[u],d.points[m],g.points[m],g.points[u]],l,[d.uv[u],d.uv[m],g.uv[m],g.uv[u]])}d=g}t.face(d.points,l,d.uv)}function Jo(t,e){return new t0({uniforms:{noise:{value:t},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const Ye=x(.236,.204,-1).normalize(),Pt=x(.27,-.7,-.66).normalize(),S0=Ye.dot(Pt)+.014;function uo(t,e){const n=new F0(t,e,e);return n.wrapS=n.wrapT=e0,n.generateMipmaps=!0,n.minFilter=Fo,n.magFilter=wt,n.needsUpdate=!0,n}function ci(){const t=ye(1649),e=512,n=new Uint8Array(e*e*4);for(let r=0;r<4;r++){let o=1,a=0;const s=new Float32Array(e*e);for(let i=r===3?64:8;i<=e;i*=2){const l=Float32Array.from({length:i*i},()=>t());for(let c=0,h=0;c<e;c++){const d=c*i/e,f=Math.floor(d),p=(f+1)%i*i,g=d-f,u=g*g*(3-2*g);for(let m=0;m<e;m++,h++){const v=m*i/e,y=Math.floor(v),w=(y+1)%i,M=v-y,k=M*M*(3-2*M);s[h]+=o*((1-u)*(l[y+f*i]*(1-k)+l[w+f*i]*k)+u*(l[y+p]*(1-k)+l[w+p]*k))}}a+=o,o*=r===3?.91:.62}for(let i=0;i<s.length;i++)n[4*i+r]=Math.min(255,Math.max(0,128+400*(s[i]/a-.5)))}return uo(n,e)}function ea(){const e=document.createElement("canvas");e.width=e.height=1536;const n=e.getContext("2d",{willReadFrequently:!0}),r=ye(901);function o(c,h,d,f,p){n.fillStyle="rgb("+p+","+p+","+p+")",n.fillRect(c,h,d,f)}o(0,0,1536,1536,52);function a(c,h,d,f){if(d>335||f>390||d*f>36e3||d*f>13e3&&r()<.33){if(d>f*r(.7,1.3)){let g=Math.floor(d*r(.33,.67));a(c,h,g,f),a(c+g,h,d-g,f)}else{let g=Math.floor(f*r(.32,.66));a(c,h,d,g),a(c,h+g,d,f-g)}return}const p=r(171,234);if(o(c+2,h+2,d-3,f-3,247),o(c+3,h+3,d-4,f-4,p),r()<.55){const g=r()>.5?5:d-7;for(let u=7;u<f-4;u+=r(16,37))o(c+g,h+u,2,3,78),o(c+g,h+u+2,2,1,255)}if(r()<.27&&f>64&&d>47){let g=c+r(7,d-41),u=h+r(8,f-49);if(o(g,u,32,41,106),o(g+2,u+2,28,37,p),r()<.56)for(let m=4;m<36;m+=4)o(g+4,u+m,24,2,41);else o(g+4,u+5,14,3,75),o(g+4,u+10,6,2,84)}if(r()<.44){let g=c+r(4,d-20),u=h+r(4,f-23);o(g,u,13,4,60);for(let m=0;m<5;m++)o(g,u+7+m*2,r(6,18),.8,90)}for(let g=0;g<6;g++)o(c+r(4,d-5),h+r(5,f-5),r(.5,4),r(4,22),p*r(.8,1.1))}a(0,0,1536,1536);for(let c=0;c<6200;c++){const h=r(0,1536),d=r(0,1536),f=r(1,36);n.strokeStyle=r()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",n.lineWidth=r(.45,1.4),n.beginPath(),n.moveTo(h,d),n.lineTo(h+r(-.32,.32)*f,d+f),n.stroke()}const s=n.getImageData(0,0,1536,1536).data,i=new Uint8Array(s.length);for(let c=0,h=0;c<1536;c++)for(let d=0;d<1536;d++,h+=4){const f=s[h],p=r(-1,1),g=s[d>0?h-4:h+4*1536-4]-s[d<1535?h+4:h-4*1536+4],u=s[c>0?h-4*1536:h+s.length-4*1536]-s[c<1535?h+4*1536:h-s.length+4*1536];i[h]=128+g*.337+p*4.5,i[h+1]=128+u*.337+p*4.5,i[h+2]=Math.min(255,Math.max(0,f+p*19)),i[h+3]=Math.min(255,(Math.abs(g)+Math.abs(u))*r(.08,1.15)+(r()<.007?173:0))}const l=uo(i,1536);return l.anisotropy=4,l}function Ke(t,e,n,r){const o=new L0(t,t,T0);o.compareFunction=r?V0:R0,o.minFilter=o.magFilter=wt;const a=new E0(t,t,{depthTexture:o,format:D0}),s=new Po(-e,e,e,-e,.1,n),i=new $,l=new Kt({colorWrite:!1,side:Co});function c(h,d,f,p=Ye){s.position.copy(f).addScaledVector(p,n*.5),s.lookAt(f),s.updateMatrixWorld();const g=[];d.traverseVisible(u=>{!u.isMesh&&!u.isPoints&&!u.isSprite||(g.push([u,u.material]),u.castShadow?u.material=l:u.visible=!1)}),h.setRenderTarget(a),h.clear(),h.render(d,s),i.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),h.setRenderTarget(null);for(const[u,m]of g)u.visible=!0,u.material=m}return{map:o,matrix:i,draw:c}}const po=`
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
`,ta=`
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
`,oa=`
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
  ${Go}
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

${po}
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
      ${Xo}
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
`;function li(t,e=4096,n=!1,r,o){const a=Ke(2048,87,390,n),s=Ke(1792,12.8,365,n),i=Ke(e,2330,10500,n),l=Ke(1024,11.5,44,n),c=Ke(1024,1.45,28,n),h={value:c.map},d={value:c.matrix},f=x(),p=new _,g=Ke(512,11.5,44,n),u=x(-283,229,-401),m=x(),v=new _,y=new _,w=(z,R,he)=>{R.updateMatrix(),S.shipAxes.value.setFromMatrix4(R.matrix);const X=R.position,Le=(K,we,Mt,i0)=>{const kt=R.quaternion;if(!K.offset||K.interior!==he||Mt.angleTo(kt)>i0||K.light.dot(we)<.99997)K.interior=he,K===c&&f.set(0,1.165,-3.48).applyQuaternion(kt).add(X),K.draw(z,R,K===c?f:X,we),K.offset??=new $,K.offset.copy(K.matrix).multiply(new $().makeTranslation(X.x,X.y,X.z)),Mt.copy(kt),K.light=we.clone();else{K.matrix.copy(K.offset);const ft=K.matrix.elements;for(let _e=0;_e<3;_e++)ft[12+_e]-=ft[_e]*X.x+ft[_e+4]*X.y+ft[_e+8]*X.z}};Le(l,Ye,v,.0014),he&&Le(c,Ye,p,85e-5),h.value=he?c.map:l.map,d.value=he?c.matrix:l.matrix,m.subVectors(u,X).sub(S.origin.value),m.lengthSq()<126e4&&Le(g,m.normalize(),y,.0031)};for(const z of[r,o])z.wrapS=z.wrapT=e0,z.anisotropy=4;const M=ea(),k={value:null},b={value:x()},T={value:x()},E={value:Pt.clone()},V={value:1},L=$o(n),S={...L.uniforms,flashLight:{value:new y0(0,0,0,0)},ionLight:{value:new y0(0,0,0,0)},occlusion:{value:1},origin:{value:x()},solarTint:{value:x(1,1,1)},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new ho},airborne:{value:0},patina:{value:r},alloy:{value:o},workbench:{value:s.map},benchProj:{value:s.matrix},platform:{value:a.map},platformProj:{value:a.matrix},passage:T,yardSunlight:V,power:b,probe:k,sun:{value:Ye},planet:E,dockLamp:{value:u},lampMap:{value:g.map},lampProj:{value:g.matrix},noise:{value:t},plate:{value:M},distant:{value:i.map},yardProj:{value:i.matrix},localMap:{value:l.map},heroProj:{value:l.matrix}};function A(z,R,he,X=!1,Le=null){const K={};X&&(K.HERO=1),Le&&(K.EMBLEM=1);const we=new t0({uniforms:{...S,visibility:{value:1},rough:{value:z},metal:{value:R},pattern:{value:he},insignia:{value:Le}},vertexShader:ta,fragmentShader:oa,vertexColors:!0,defines:K,polygonOffset:!!Le,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return we.defaultAttributeValues.aperture=[.5,1,.5,.37],we.defaultAttributeValues.cover=[0],we.defaultAttributeValues.coating=[0],we.defaultAttributeValues.electric=[0,0,0],we.defaultAttributeValues.seams=[0,0,0,0],we}const D=A(.234,.56,.118),W=A(.372,.343,.177);D.defines.CELLS=W.defines.FOIL=1;const j=A(.241,.932,0);j.defines.SHIELDS=1,j.uniforms.pressed={value:Zo()},j.uniforms.labEnvironment={value:null},j.uniforms.reflected={value:0};const le=A(.51,.45,.11,!0),P=A(.68,.16,.07,!0),I=A(.792,.015,0,!0);I.defines.FABRIC=1;function H(z){return z.defines.CABIN=1,z.uniforms.localMap=h,z.uniforms.heroProj=d,z}for(const z of[I,le,P])H(z);const U=H(A(.44,.1,0,!0));U.defines.HELMET=1;const Z=H(A(.49,.21,0,!0));Z.defines.SWITCHGEAR=1;function Ne(z,R){const X=new L0(2688,896,T0);X.compareFunction=n?V0:R0,X.minFilter=X.magFilter=wt;const Le=new E0(896*3,896,{depthTexture:X,format:D0}),K=[x(-.744,1.371,-3.711),x(.458,1.17,-3.382),x(.668,1.007,-2.881)],we=[x(-.67,.905,-3.32),x(.664,.905,-3.323),x(.67,.905,-3.029)],Mt=new Kt({colorWrite:!1,side:vt}),i0=new jt(R.geometry,Mt),kt=z.getRenderTarget(),ft=z.autoClear;z.autoClear=!1,z.setRenderTarget(Le),z.clear();const _e=K.map((Ro,n0)=>{const $e=new co([73,91,106][n0],1,.046,.98);return $e.position.copy(Ro),$e.up.set(0,0,-1),$e.lookAt(we[n0]),$e.updateMatrixWorld(),Le.viewport.set(896*n0,0,896,896),z.setRenderTarget(Le),z.render(i0,$e),new $().multiplyMatrices($e.projectionMatrix,$e.matrixWorldInverse)});Mt.dispose(),z.autoClear=ft,z.setRenderTarget(kt),Object.assign(Z.uniforms,{rackDepth:{value:X},emitters:{value:K},shade:{value:_e}})}const Pe=A(.126,0,0,!0);Pe.uniforms.pitting={value:null},Pe.defines.ACRYLIC=1,Pe.transparent=!0,Pe.depthWrite=!1,Pe.premultipliedAlpha=!0;const C=A(.16,.45,0,!0);C.uniforms.cabinFrame={value:new $},C.uniforms.surround={value:null},C.uniforms.scuffs={value:null},C.defines.VISOR=1;const F=A(.344,.694,.61,!0);F.defines.BELL=1;const pe=new Kt({vertexColors:!0,side:vt});return pe.userData.unlit=!0,{setMeter(z){S.skyBeam.value=z},setAir(z){z.battle?S.solarTint.value.set(1.18,.835,.54):S.solarTint.value.setScalar(1),S.airborne.value=1-G.smoothstep(z.altitude,17400,24500),z.range>=26e3?S.origin.value.copy(z.position):S.origin.value.setScalar(0),E.value.copy(z.up).negate(),V.value=G.smoothstep(S0-Ye.dot(Pt),-.006,.006);const R=Ye.dot(z.up)+Math.sqrt(1-1/(1+z.altitude/500658)**2);T.value.set(z.range>=26e3?1:0,G.smoothstep(R,-.023,.009),z.heat)},setProbe:(z,R)=>{S.skyDiffuse.value=R,k.value=z},yard:i,lab:a,bench:s,probe:k,noise:S.noise,shared:S,project:w,cells:D,shields:j,foil:W,deck:P,inserts:Z,railLight:Ne,reading:L,trim:le,helmet:U,suit:I,bell:F,power:b,arc:Jo(t,b),lights:pe,hull:A(.46,.42,1),rail:A(.43,.58,.64),enamel:A(.4,.32,1,!0),iron:A(.36,.68,.76,!0),rubber:A(.62,.18,.29,!0),glass:Pe,visor:C,label:(z,R)=>A(.56,.2,0,R,z)}}function hi(t,e,n){const r=document.createElement("canvas");r.width=t,r.height=e;const o=r.getContext("2d");n(o,t,e);const a=new Io(r);return a.anisotropy=4,a.colorSpace=jo,a}function fi(t,e,n,r,o,a,s,i=!1){const l=new o0,c=x(...n),h=x(...r).multiplyScalar(.5),d=x(...o).multiplyScalar(.5),f=(p,g)=>c.clone().addScaledVector(h,p).addScaledVector(d,g);l.face([f(-1,-1),f(1,-1),f(1,1),f(-1,1)],s,[[0,0],[1,0],[1,1],[0,1]]),l.mesh(t,e.label(a,i),!1)}const $t=98304,Be=$t*16/Math.PI,aa=Be*(1/Math.sqrt(1-S0*S0)-1),Tt=Pt.clone().multiplyScalar(Be+aa),bt=Pt.clone().negate(),Gt=Ye.clone().projectOnPlane(bt).normalize().applyAxisAngle(bt,.117),mo=x().crossVectors(Gt,bt),De=4096,Ct=3072,Se={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},dt={west:-45800,north:471500,step:10,blend:320},{clamp:ia}=G,je=(t,e,n)=>G.smoothstep(n,t,e),Ue=Math.sin,lt=Math.cos,q0=Math.PI/$t;function di(t){const e=new Int16Array(t),n=De*Ct,r=Se.width*Se.height;if(e.length!==n+2*r)throw Error("Incomplete planet relief");for(let o=n;o<e.length;o+=r)for(let a=o+De;a<o+r;a++)e[a]+=e[a-De];for(let o=0;o<Ct+2*Se.height;o++){let a=0;for(let s=o*De;s<(o+1)*De;s++)e[s]=a+=e[s]}return e}function P0(){return{up:x(),right:x(),ahead:x(),x:0,y:0,height:0}}function C0(t,e){const{up:n,right:r,ahead:o}=e;n.subVectors(t,Tt);const a=n.length();e.height=a-Be,n.multiplyScalar(1/a);const s=Math.atan2(n.dot(Gt),n.dot(bt));return e.x=Be*Math.asin(ia(n.dot(mo),-1,1)),e.y=Be*s,o.copy(Gt).multiplyScalar(lt(s)).addScaledVector(bt,-Ue(s)),r.crossVectors(o,n),e}function go(t,e,n,r=x()){const o=t/Be,a=e/Be;return r.copy(bt).multiplyScalar(lt(a)*lt(o)).addScaledVector(Gt,Ue(a)*lt(o)).addScaledVector(mo,Ue(o)).multiplyScalar(n+Be).add(Tt)}const na=-2e3,sa=2e4,ra=0,ca=0,W0=-.0275,la=.387;function U0(t){return 1-Math.abs(t-2*Math.floor(t*.5)-1)}function Nt(t,e,n){const r=Math.min(De-2,Math.floor(e)),o=Math.floor(n),a=e-r,s=n-o,i=r+o*De,l=t[i]+(t[i+1]-t[i])*a,c=t[i+De]+(t[i+De+1]-t[i+De])*a;return l+(c-l)*s}function O0(t,e,n){const r=(e-Se.origin[0])*Se.scale[0],o=(n-Se.origin[1])*Se.scale[1],a=Math.min(r,o,Se.width-1-r,Se.height-1-o);if(a<=0)return Nt(t,e,n);const s=Nt(t,r,o+Ct);return a>=116?s:G.lerp(Nt(t,e,n),s,je(0,116,a))}const at=684e3;function vo(t,e,n){const r=(e-dt.west)/dt.step,o=(dt.north-n)/dt.step,a=Math.min(r,o,Se.width-1-r,Se.height-1-o),s=a>0?Nt(t,r,o+Ct+Se.height):0;if(a>=dt.blend)return s;const i=1-je(16200,21100,Math.hypot(e,n-at));let l=i>0?O0(t,970.3+e/22.02,2213-(n-at)/30.86)-7:0;if(i>0){const M=Math.hypot(e,n-at),k=-.642*e+.767*(n-at),b=.767*e+.642*(n-at),T=.54-.019*k+.123*Ue(b*.394)+.079*lt(b*.81),E=G.lerp(T,-7,je(15,53,k));l=G.lerp(E,l,je(32,128,M)*Math.max(je(-160,20,-k),je(210,490,M)))}e+=na,n+=sa;const c=e*q0,h=n*q0,d=W0+(c-W0)*la,f=U0(.5+e/$t+ra+.153*Ue(.8125*h+1.68*d)+.113*Ue(d*1.32-h*.5)),p=U0(.5+n/$t+ca+.148*Ue(.25*h-.89*d)-.053*Ue(1.75*h+2.28*d)),g=f*(De-1),u=p*(Ct-1),m=.58*Ue(c*.82+h*.6875)+.36*lt(c*1.12-h*.3125)+.24*lt(2.19*c+.5*h),y=110+3180*(1-je(94e3,184e3,Math.hypot(e,n)))+Math.max(0,m)*1270+je(625e3,742e3,Math.abs(e))*3500,w=(O0(t,g,u)-y)*1.28*(1-i)+l*i;return a>0?G.lerp(w,s,je(0,dt.blend,a)):w}const ui={cargo:ot.s36,inlet:ot.e01,dawn:ot.s01,lab:ot.s20,summit:ot.e04,clouds:ot.e17},pi=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],mi=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],gi=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],vi=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],bi=Object.values(ot);function ha(t,e){const[n,r,o,a,s,i,l,c=0,h,d,f=1,p=1,g=0,u=0]=e;t.reset(),go(n,r,o,t.position);const{up:m,right:v,ahead:y}=C0(t.position,P0());h!=null&&(t.light=x().copy(y).multiplyScalar(Math.cos(h)*Math.cos(d)).addScaledVector(v,Math.sin(h)*Math.cos(d)).addScaledVector(m,Math.sin(d))),t.climate=[f,p,g,u];const w=y.multiplyScalar(Math.cos(a)).addScaledVector(v,Math.sin(a)),M=w.clone().cross(m).normalize();w.applyAxisAngle(M,s),m.applyAxisAngle(w,-i),t.orientation.setFromRotationMatrix(new $().lookAt(x(),w,m)),t.departed=!0,t.world.survey(t),t.minClearance=1,t.lens=l,t.ev=c}const fa=6,ue={metal:1/6,foil:2/6,satin:5/6};function da(){const n=new Float32Array(262144),r=ye(7414);for(let s=0;s<4600;s++){const i=r(0,512),l=r(0,512),c=r(0,ge),h=Math.cos(c),d=Math.sin(c),f=s<65?r(48,124):s<560?r(13,52):r(3,18),p=f*r(.078,.32)+.63,g=r(-.85,.85),u=r(.24,.87)*(r()<.46?-1:1)*p,m=Math.ceil(Math.abs(h)*f+Math.abs(d)*p*1.6),v=Math.ceil(Math.abs(d)*f+Math.abs(h)*p*1.6);for(let y=Math.floor(l)-v;y<=l+v;y++)for(let w=Math.floor(i)-m;w<=i+m;w++){const M=((w-i)*h+(y-l)*d)/f;if(Math.abs(M)>1)continue;const k=Math.abs(((y-l)*h-(w-i)*d)/p+M*M*g);if(k>1)continue;const b=1-M*M;n[(y&511)*512+(w&511)]+=u*b*b*(1-k)*(1-k)}}const o=new Uint8ClampedArray(4*262144);for(let s=0;s<262144;s++){const i=d=>n[(s+d+262144)%262144],l=.5*(i(1)-i(-1)),c=.5*(i(512)-i(-512)),h=1/Math.sqrt(1+l*l+c*c);o[4*s]=128-l*127*h,o[4*s+1]=128-c*127*h,o[4*s+2]=255*h,o[4*s+3]=218+28*(n[s]-.25*(i(2)+i(-2)+i(512*2)+i(-512*2)))}const a=new F0(new Uint8Array(o.buffer),512,512);return a.wrapS=a.wrapT=e0,a.generateMipmaps=!0,a.magFilter=wt,a.minFilter=lo,a.anisotropy=4,a.needsUpdate=!0,a}const ua=`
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
}`,pa=`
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
#ifdef LOCAL_SHADOW
  uniform highp sampler2DShadow localDepth;
  uniform float localPitch;
  varying vec4 localProjection;
#endif
uniform mat4 fleetLight;
uniform vec4 bursts[6];
uniform float pitch,shadowPixel;
${po}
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
  float kind=floor(${fa.toFixed(1)}*finishId+.5);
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
    vec2 cells=abs(fract(5.*panel)-.5);
    float join=max(0.,1.-6.*min(cells.x,cells.y));
    float wires=join*clamp(1.-5.*max(clipWidth.x,clipWidth.y),0.,1.);
    color=paint*(.47+.94*wires);
    metal=.898;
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
}`;function r0(t,e=!1,n=!1){t.blanket??={value:da()};const r=e?{CRUISER:1}:n?{LOCAL_SHADOW:1}:{};t.probe&&(r.FLEET=1);const o=new t0({vertexShader:ua,fragmentShader:pa,vertexColors:!0,defines:r,uniforms:t});return o.defaultAttributeValues.coating=[0],o.defaultAttributeValues.access=[1],o}function ma(t,e,n,r,o){const c=Ke(1152,66,36,e),h=new Dt,d=[],f=x(0,0,1),p=x(),g=new _().setFromUnitVectors(r,f),u=new $().makeRotationFromQuaternion(g),m=new $,v=new _,y=x(),w=x(1,1,1),M=new $;Object.assign(o,{localDepth:{value:c.map},localView:{value:c.matrix},lightAxes:{value:new ho},localPitch:{value:1/1152}});function k(L){const S=new w0(L.geometry,L.material,36);S.count=0,S.castShadow=!0,S.frustumCulled=!1,S.instanceMatrix.setUsage(Ft);const A=new fo(new Float32Array(L.instanceMatrix.count*2),2);A.setUsage(Ft),L.geometry.setAttribute("slot",A),h.add(S),d.push({mesh:S,slot:A,source:L})}let b=0;function T(){b=0;for(const{mesh:L}of d)L.count=0}function E(L,S){const{mesh:A,slot:D}=d[L.side];if(b>=36){D.setXY(S,1e4,1e4);return}const W=(b%6+.5-6/2)*22,j=(Math.floor(b/6)+.5-6/2)*22;b++,D.setXY(S,W,j),A.setMatrixAt(A.count++,M.compose(y.set(W,j,0),v.multiplyQuaternions(g,L.q),w))}function V(){if(b){for(const{mesh:L,slot:S,source:A}of d)L.instanceMatrix.needsUpdate=!0,A.count&&(S.clearUpdateRanges(),S.addUpdateRange(0,A.count*2),S.needsUpdate=!0);m.extractRotation(n.matrixWorld).transpose().premultiply(u),o.lightAxes.value.setFromMatrix4(m),c.draw(t,h,p,f)}}return{add:k,begin:T,assign:E,draw:V}}function ga(t){const e=[],n=new M0;function r(f,p){f.updateMatrixWorld(!0),f.traverse(g=>{if(!g.isMesh||!g.castShadow)return;const u=g.geometry,m=u.boundsTree??=new No(u,{indirect:!0,maxLeafSize:12}),v=g.matrixWorld.clone();p&&v.premultiply(p);const y=u.boundingSphere.clone().applyMatrix4(v);n.union(y),e.push({bvh:m,matrix:v,inv:v.clone().invert(),scale:v.getMaxScaleOnAxis(),bounds:y})})}r(t);const o=x(),a=x(),s=new Yt,i=new Yt,l=new M0,c=f=>{const{position:p,velocity:g}=f;for(const u of e){if(u.bounds.distanceToPoint(p)>10.42)continue;const v=l.center.copy(p).applyMatrix4(u.inv);l.radius=10.42/u.scale,u.bvh.intersectsSphere(l)&&(u.bvh.shapecast({intersectsBounds:y=>l.intersectsBox(y),intersectsTriangle:y=>{y.closestPointToPoint(v,o),a.subVectors(v,o);const w=a.length();if(w>=l.radius||w<1e-7)return!1;a.divideScalar(w),v.addScaledVector(a,l.radius-w),a.transformDirection(u.matrix);const M=g.dot(a);return M<0&&(f.jolt=Math.min(1,f.jolt-M/90),g.addScaledVector(a,-1.045*M)),!1}}),p.copy(v).applyMatrix4(u.matrix))}};function h(f,p,g,u=0){if(s.origin.copy(f),n.distanceToPoint(f)>g)return g;s.direction.copy(p);for(const m of e){if(m.bounds.distanceToPoint(f)>g)continue;i.copy(s).applyMatrix4(m.inv);const v=m.bvh.raycastFirst(i,vt,u/m.scale,g/m.scale);v&&(g=v.distance*m.scale)}return g}function d(f,p){s.direction.subVectors(p,f);const g=s.direction.length();if(g<.001)return;const u=h(f,s.direction.divideScalar(g),g);s.at(u<g?Math.max(7,u-1.6):g,p)}return{add:r,bounds:n,contact:c,clip:d,obstruction:h}}const ie=12172731,N=5331045,ee=8947581,O=2632750,ae=12945478,bo=14210244,xe=[-1,1],ze=(t,e)=>t.coat(e,ue.metal),be=(t,e)=>t.coat(e,ue.satin),xt=(t,e)=>t.coat(e,ue.foil);function va(t,e,n,r,o,a,s){const i=s?24:8,l=(h,d,f,p,g)=>t.barrel(e,n,[[r+o*h,f*o],[r+o*d,p*o]],g,i);if(ze(t,()=>l(-1.81,-1.51,1.285,1.243,a?ae:ie)),!s)return;xt(t,()=>l(-1.494,-1.028,1.238,1.234,a?13015385:9672344)),be(t,()=>{l(-1.04,-.85,1.244,1.208,O),l(-.846,-.42,1.187,1.159,(h,d)=>d%4===1?N:ee),l(-.4,-.263,1.181,1.156,O)});const c=o>10;ze(t,()=>{for(let h=0;h<(c?24:12);h++){let d=ge*h/(c?24:12),f=h%3===0?ae:ie;t.at(e,n,r,[0,0,d],()=>{t.box(0,1.235*o,-1.36*o,.084*o,.088*o,.86*o,f,[.056,0,0]),h%3===0&&t.box(0,1.211*o,-.688*o,.154*o,.11*o,.32*o,O),c&&t.beam([0,1.23*o,-.92*o],[0,1.1*o,-.22*o],1.34,h%2?O:N)})}})}function We(t,e,n,r,o,a,s,i){t.at(e,n,r,s,()=>{t.barrel(0,0,[[-.5*a,.67*o],[-.455*a,.91*o],[-.405*a,o],[.401*a,o],[.46*a,.91*o],[.5*a,.66*o]],N,14,!0),ze(t,()=>t.barrel(0,0,[[-.41*a,1.01*o],[-.38*a,1.04*o],[.121*a,1.04*o],[.146*a,o]],i?12095602:ie,16)),xt(t,()=>t.barrel(0,0,[[.153*a,1.021*o],[.392*a,1.028*o]],i?ae:ie,14));for(let l=-2;l<=2;l++)t.tube(0,0,l*.196*a,o*1.082,a*.022,l%2?O:ee,12);for(const l of xe)t.tube(l*.72*o,.79*o,0,.084*o,a*1.12,l>0?ae:N,6),t.box(l*o,0,0,o*.212,.7*o,a*.97,O);t.tube(0,0,.506*a,.438*o,.058*a,O,12)})}function ba(t,e,n){const r=ye(2009+e);for(let o of xe)if(e){for(let a=0;a<8;a++){let s=-1.03+a*.276;const i=o*(101+Math.cos(s)*200),l=-118+Math.sin(s)*271,c=69-37*s*s;t.at(i,c,l,[.28*s,-o*s*.769,-.59*o],()=>{if(t.box(0,-5,0,24,15,66,N),be(t,()=>t.box(0,3,0,22,3,62,a%4===2?ae:ee)),!!n){if(a%3===0)We(t,0,5,0,7.72,51,[0,0,0],!0);else for(let h=0;h<6;h++){const d=h*9-22,f=r(2.7,7.23);t.box(0,4,d,17,f,6,O),ze(t,()=>t.box(0,4+.5*f,d,16,1.34,3.12,a%2===0?ae:ee))}for(let h of xe)t.tube(h*9,6,0,1.01,65,O,8)}})}if(!n)continue;for(let a=0;a<4;a++)We(t,o*(32+a*13),74-a*4,217,6.32,72,[.17,-o*.174,0],!0);We(t,o*122,11,284,21,81,[0,.07*o,0],!0)}else{for(let a=0;a<6;a++){const s=-509+a*96,i=40.7+a*4.6,l=o*(42.4+5.93*a);t.at(l,i,s,[-.047,o*.062,0],()=>{if(t.box(0,0,0,14,4.7,82,a%3?N:3490128),be(t,()=>t.box(0,2.57,0,12,.86,79,O)),!!n){(a===1||a===4)&&We(t,0,3.65,16,4.25,42,[0,0,0],!1);for(let c of xe){ze(t,()=>t.tube(c*6.26,3.67,0,.66,87,c===o?ie:ae,6));for(let h=0;h<7;h++)t.box(c*6.11,3.33,h*12-36,2.23,2.74,2.2,N)}for(let c=0;c<5;c++){if(c>=2&&(a===1||a===4))continue;const h=-31+c*15.1,d=r(.89,3.21),f=r()>.68?ie:ee;r()>.38?be(t,()=>t.box(0,2.45+d*.45,h,9.83,d,14,qt(f,r(.62,1.12)))):xt(t,()=>t.box(0,3.15,h,8.72,1.12,12.6,ie));for(let p=0;p<4;p++)t.box(.74*o,3.17+d,h+p*1.46-2,6.42,.53,.64,O)}}})}if(!n)continue;We(t,60*o,27,465,14,103,[.084,0,0],!1),We(t,147*o,40,371,10,60,[.127,-o*.13,0],!1);for(let a=0;a<4;a++)We(t,o*(29+13*a),-54,212,6.11,143,[0,0,0],!1);for(let a=0;a<7;a++){const s=115+a*38;t.at(165*o,23,s,[0,0,o*-.41],()=>{t.box(0,0,0,20,12,34,O);for(let i=-1;i<=1;i++)be(t,()=>t.box(i*5.16,6,0,4.5,r(1.6,6),33.2,i===0?N:ee));for(let i=0;i<3;i++)t.box(9*o,4,i*9-8,4.3,2.2,7.4,ie)})}}}function xa(t,e){for(const n of xe){const r=(e?4.17:1.86)*n,o=e?1.535:1.18;if(e){const s=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([i,l])=>Array.from({length:19},(c,h)=>{const d=(h/18-.5)*3.3+Math.PI/2,f=r+l*Math.cos(d),p=.228+l*Math.sin(d)*(i>1.1?1.08-.166*(i-1.1):1.066);return x(f,p,i)}));t.surface(s,(i,l)=>l>=7&&l<=10&&i>=3&&i<=5||i===8||i===2&&l>4&&l<13?null:i===3||i===7?10240285:i===4||i===6?l%6===1?N:bo:l===2||l===15?12163683:i<2?7089953:7550769,!1,!1),ze(t,()=>t.surface(s,(i,l)=>i===8||i===2&&l>4&&l<13?ee:null,!1,!1)),t.at(3.96*n,.75,0,[0,0,n*1.14],()=>{t.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([i,l])=>[i*n,l]),.053,.144,13350289,.03),t.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([i,l])=>[i*n,l]),.136,.157,9578267),t.tube(2.213*n,.136,4.74,.09,1.61,N,9,[0,n*.091,0])}),t.at(4.8*n,.26,0,[0,0,-n*.48],()=>{t.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([i,l])=>[i*n,l]),.052,.139,7746337,.042),t.beam([n*.071,.035,2.87],[n*2.58,.052,-.68],.149,ee,.26)})}else ze(t,()=>t.barrel(r,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],ee,20)),t.barrel(r,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const a of xe)t.hose([[r+.54*a,o-.206,.36],[r+.61*a,o-.238,1.21],[r+.49*a,o-.282,1.86],[r+.48*a,o-(e?.467:.237),e?2.68:3.36]],.056,O,6,7);if(t.at(r,o,e?.18:.49,[.025,0,0],()=>{t.box(0,-.083,0,.79,.212,1.89,O);for(let a=-4;a<=4;a++)t.box(0,.058,a*.194,.72,.069,.112,a%4?N:ee,[.31,0,0]);for(const a of xe)ze(t,()=>t.tube(.382*a,0,0,.035,2.15,e?ae:ie,7))}),!e)We(t,n*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),t.at(0,.23,0,[0,0,-n*.061],()=>{be(t,()=>t.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([a,s])=>[n*a,s]),-.141,.071,9013893,.081));for(let a=0;a<2;a++)t.box(n*(3.79+a*1.89),-.02,3.633+a*.18,1.78,.156,.123,O,[0,-n*.126,0]);for(let a=0;a<5;a++)t.box(n*3.83,.116,2.616+.14*a,.61,.056,.093,N,[0,-n*.126,0])});else{We(t,n*3.16,.712,.03,.274,3.51,[-.026,n*.028,0],!0);for(let a=0;a<4;a++)be(t,()=>t.box(n*(1.79+.284*a),.297,.51,.193,.134,2.07,N,[0,-n*.035,0]))}}}function ya(t,e,n,r){const o=i=>Math.sign(i)*Math.pow(Math.abs(i),.55),a=ye(3347+e),s=r?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const i of s){const l=n[i],c=n[i+1],h=(g,u)=>l[g]+u*(c[g]-l[g]),d=c[0]-l[0],f=r?i===2||i===6?2:i===3||i===4||i===7?1:Math.ceil(d/50):1,p=i===3||i===6;for(const g of xe){const u=(v,y,w)=>{const M=g>0?h(3,v)+1:-h(2,v)-14,k=h(1,v),b=h(4,v);return x(e*(b+(k+w)*o(Math.cos(y))),g*(13+M*.5+(M*.5+w)*o(Math.sin(y))),h(0,v))},m=(v,y)=>t.surface(e*g<0?v.map(w=>w.reverse()):v,y,!1,!1);for(let v=0;v<f;v++){const y=(v+(i===6?.179:.034))/f,w=(v+(i===5?.816:.967))/f,M=p?7.12:3.1+1.86*Math.sin(3*i+1.7*v+g),k=i===8?.75:i===3?1.04:i===6?1.43:1.09,b=qt(i===3||i===7?9517097:v%3?10787458:7699576,a(.73,1.18)),T=r?[[y,-2],[y+.028,M],[w-.036,M],[w,-2]]:[[y,M],[w,M]],E=r?[-.46,-.38,-.069,.11,.42,.7,k,k+.065]:[-.38,.17,k];if(m(T.map(([P,I])=>E.map((H,U)=>u(P,H,I-(U===0||U===E.length-1?4.5:0)))),(P,I)=>r?P===0||P===2?N:I===0?O:I===1?ae:I===4?4803919:b:b),!r)continue;if((i===6||i===4||i===2)&&v===0){const I=[y+.064,w-.115];m(I.map(U=>[-.305,.21,.43,.74].map(Z=>u(U,Z,M+1.9))),O);const H=i===4?2:5;for(let U=0;U<H;U++){const Z=y+.08+U*(w-y-.2)/H,Ne=Z+.69*(w-y-.2)/H,Pe=M+2.81,C=[Z,Ne].map(F=>[-.22,.12,.368,.7].map(pe=>u(F,pe,Pe)));i===2?xt(t,()=>m(C,ee)):be(t,()=>m(C,U===2?ae:N))}if(i===6&&g>0){const U=u(.036,.13,3.9);t.at(U.x,U.y,U.z,[0,-e*.291,0],()=>{t.box(0,0,0,33,32,21,O);for(let Z=-1;Z<=1;Z++)t.box(11*e,Z*11,0,23,8.2,19,Z===1?ae:ee),t.box(23*e,Z*11,0,1.25,6.72,16,N)})}}const V=p?.56:.16,L=M+.8,S=[y+.059,w-.064];if(g>0||i%2===1){const P=()=>m(S.map(I=>[V,V+.074,V+.173].map(H=>u(I,H,L))),v===1?ae:ie);p?xt(t,P):be(t,P)}const A=(w+1/f+y)*.5,D=[-.298,.06,.35,.741,1.21];if(be(t,()=>m([A-.014,A+.014].map(P=>D.map(I=>u(P,I,M-.84))),ee)),i<2||i>7||g<0)continue;const W=[y+.064,w-.092];for(const P of W){const I=u(P,-.43,1),H=u(P,.23,M+2),U=u(P,.83,M+1);t.beam(I.toArray(),H.toArray(),1.75,N,2.31,4),ze(t,()=>t.beam(H.toArray(),U.toArray(),.91,ie,1.1,4))}const j=u((y+w)*.5,-.11,M+.2),le=c[4]+c[1]-l[4]-l[1];t.at(j.x,j.y,j.z,[0,e*Math.atan2(le,d),0],()=>{const P=Math.hypot(le,d)*(w-y);t.box(0,0,0,5,10,P*.92,O);for(let I=-1;I<=1;I++){const H=P*(I===1?.098:.236);t.box(e*2.9,0,P*I*.28,1.88,7.8,H,I===-1&&i===5?ae:N),(I+v+i)%3===0&&t.box(e*4.1,1,P*I*.28,1.01,1.36,H*.59,new Fe(1.94,1.53,.857))}})}}}}function wa(t,e){for(const n of xe)t.at(51*n,124,-7,[.11,-.09*n,n*.48],()=>{const r=n>0?83:52;t.box(0,-4,0,18,14,r+6,N),t.box(0,6,0,11,9,r,O);for(let o=0;o<3;o++){const a=(o-1)*(r/3);if(t.box(0,18,a,10,26,r*.298,3621448),be(t,()=>t.box(0,32,a,11,2,r*.311,o===0?ae:ee)),!!e){for(let s=-1;s<=1;s++)t.box(5.29*n,18,a+s*r*.089,1.3,24,.93,ie),t.box(5.31*n,18+8*s,a,1.5,1.07,r*.288,N);xt(t,()=>t.box(0,3,a,19,5,r*.264,ie))}}});t.at(-11,161,6,[0,-.27,0],()=>{if(t.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],N),t.box(0,17,4,38,5,56,ae),t.box(0,8,0,46,6,56,O),!!e){for(let n=-3;n<=3;n++)for(let r of xe)t.box(r*23.1,8,n*7.27,1.41,1.3,4.86,n===1?O:new Fe(1.42,1.19,.77));for(let n of xe)t.tube(14*n,26,7,3.1,41,ie,8),t.box(14*n,19,5,6,8,48,ee);ze(t,()=>t.tube(-6,48,9,1.72,62,ie,8,[Math.PI/2,0,0])),t.beam([-11,18,10],[-6,56,9],1.51,ae)}})}function Ma(t,e){const n=new Fe(1.79,1.21,.61);for(const r of xe){for(const[o,a,s,i,l]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])t.at(r*o,a,s,[-.05,r*.108,-r*.15],()=>{if(t.fair([[-i*.56,l*.34,-10,-1],[-i*.42,l*.85,-14,6],[-i*.25,l,-16,9],[i*.35,l*.96,-16,10],[i*.49,l*.72,-10,6],[i*.54,l*.24,-6,2]],(d,f)=>f===2?O:d===4?N:bo,.439,e?12:8,1),t.box(0,8,2,l*1.32,4,i*.73,O),!e)return;const c=l===27?7:4,h=i*.71/c;for(let d=0;d<c;d++){let f=2+h*(d-.5*(c-1)),p=7+4*Math.cos(1.48*d+l);t.box(0,9+p*.25,f,l*1.17,p*.69,h*.86,d%3===0?N:O),be(t,()=>t.box(-r*2,10+p*.57,f,l*.88,1.37,h*.74,d===2?ae:ee,[0,0,r*.174]));for(let g of[-1,0,1])t.box(-r*2,11+p*.57,f+h*.204*g,l*.89,.91,.82,O,[0,0,r*.174]);t.box(l*r*.517,10+p*.28,f,1.41,p*.75,h*.671,d===2?n:ie)}for(const d of xe){t.tube(d*l*.73,8,0,1.14,i*.785,N,6),ze(t,()=>t.tube(d*l*.73,9,0,.66,i*.678,ie,6));for(let f=-1;f<=1;f++)t.box(d*l*.732,9,f*i*.25,3.24,3.04,2.8,ee)}});e&&t.at(r*124,48,185,[0,.072*r,0],()=>{for(let o=-2;o<=2;o++){const a=25*o;t.box(0,6,a,17,12,20,N),be(t,()=>t.box(0,12.67,a,15,2,19,o===0?ae:ie)),t.box(0,14,a,13,.91,14,O);for(let s=-2;s<=2;s++)t.box(0,15,a+s*2.65,11,1.6,1.28,ee)}ze(t,()=>t.tube(-r*9,12,0,1.19,138,ee,8))})}}const re=2105638,rt=790548,te=7173243,qe=12894647,me=11251372,Ce=2570056,z0=13077318,Vt=9976362,pt=new Fe(2.06,3.25,4.12),Oe=new Fe(4.18,1.87,.51),ka=new Fe(9.8,19.5,31),Sa=new Fe(31,10.8,2.3),A0=[-1,1];function za(t,e){const n=o=>t.coat(o,ue.satin),r=ye(40239);t.at(0,0,0,[0,0,Math.PI],()=>{t.hull([[-132,27,40,56],[-8,58,49,67],[307,62,53,68],[411,33,46,63]],rt);for(const o of A0){const a=[[-178,15,33,59,.29,28*o],[-80,23,38,73,.3,42*o],[-8,18,44,88,.35,63*o],[48,20,44,90,.26,65*o],[257,23,47,91,.3,68*o],[321,26,34,89,.38,69*o],[387,32,35,76,.3,57*o],[438,18,33,62,.41,59*o]];if(t.hull(a,(s,i)=>i===0&&o<0||i===4&&o>0?re:s===2?Vt:s===4?Ce:i===2?qe:te),t.box(o*43,69,145,6,9,280,te),t.box(o*34,68,144,10,2,263,Ce),t.box(o*93,59,196,16,30,225,re),t.box(o*94,72,193,12,8,195,me),!!e){t.box(o*45,80,146,3,9,285,rt);for(let s=0;s<12;s++){const i=14+s*24;t.box(o*43.4,80,i,1.8,3.45,19,s===0||s>9?Oe:pt),t.box(o*39.5,86,i,11.1,3.4,23,Ce),t.box(o*38.75,84.18,i,8.2,.41,16.2,s===0||s>9?Sa:ka),t.box(o*34.65,85.3,i,1.5,4.5,21.4,qe),s%3===1&&t.box(o*34.6,87.8,i,1.45,.95,12.5,s>9?Oe:pt),t.box(o*42.7,80.7,i+10.3,3.9,18,3.2,te),t.box(o*39,74,i,4.6,6,13,re),t.box(o*37.3,75,i,2.9,2.7,7.9,s%4?me:Oe),t.box(o*21,68.2,i,26,1,21.9,s%3===0?te:Ce),t.box(o*24,68.74,i,4.24,.47,21.8,s%3===2?te:me),t.box(o*9.2,68.82,i,2.1,.67,23.75,s===2||s===9?Oe:te),(s===4||s===7)&&t.box(o*17,69.8,i,9,2.5,9,qe),t.box(o*21,68.65,i-9,25,1,1.27,te),s%3===1&&t.box(o*30,69,i,1.6,1.35,6,pt)}t.tube(55*o,90.7,163,1.7,241,re,7),t.tube(78*o,90.7,163,1.9,241,Ce,7);for(let s=0;s<9;s++){const i=62+26*s;if(t.box(o*67,91.35,i,18,3.5,24,qt(qe,r(.52,1.1))),s%3===1){t.box(o*67,93.6,i,14,2.9,16,re);for(let l=-2;l<=2;l++)t.box(o*67,94.9,i+l*3,13,1.6,1.4,me,[.36,0,0])}}t.at(130*o,47,186,[.034,.015*o,-.29*o],()=>{t.box(0,-6,0,61,13,257,re);for(let s=0;s<6;s++){const i=s*43-107;t.box(0,1,i,57,5,39,s===1?Vt:te),t.box(-o*4,5,i,41,6,34,rt);for(let l=-2;l<=2;l++)n(()=>t.box(-o*4,9,i+l*6,38,1.7,5.8,s%3?te:me,[-.65,0,0]));t.box(21*o,6,i,6,6,31,Ce),t.box(21*o,9,i+8,2.8,1.36,7,s%3?qe:Oe)}})}}if(t.hull([[-74,30,58,73],[8,44,62,84],[38,43,64,79]],Ce),t.hull([[290,43,64,77],[309,46,65,84],[376,32,58,74]],te),e){for(let o=-4;o<=4;o++)t.box(o*8,80,304,6,9,29,o%3?te:Ce),t.box(o*8,83,294,6.4,3.7,3.8,o%4?rt:Oe);for(let o=-1;o<=1;o++)t.box(0,81.5,22+o*6,52,4,3,re)}t.at(0,45,-344,[-.064,0,0],()=>{t.hull([[-218,18,-19,4],[-168,39,-17,13],[81,58,-21,17],[212,49,-25,10]],re);for(const[o,a,s,i]of[[-15,-156,181,17.7],[19,-148,152,11.8],[18,24,144,19],[-23,43,102,12.8]])t.at(o,14,a,[0,0,0],()=>{const l=s*.87;if(t.lathe(0,0,[[0,.31*i],[.07*s,.85*i],[.14*s,i],[l,i],[.96*s,.65*i],[s,.31*i]],(c,h)=>c===2?h%9===1?te:me:Ce,e?12:8),!!e){for(const c of[.155,.49,.837]){const h=c*s;t.tube(0,0,h,i*1.085,6.3,re,12),n(()=>t.tube(0,0,h,i*1.096,3.3,qe,12)),t.box(0,-.74*i,h,2.3*i,1.3*i,6,te)}t.coat(()=>t.tube(0,0,s*.7,i*1.026,s*.197,i>16?me:z0,12),ue.foil),t.box(.4*i,.94*i,s*.5,4,3,s*.65,re),t.box(.4*i,i*1.06,s*.37,3,1.41,7,pt)}});if(e)for(const o of A0){const a=o*44;t.tube(a,24,27,3.1,244,te,7),n(()=>t.tube(a-4*o,27,25,1.45,248,me,7));for(let s=0;s<11;s++){const i=-99+s*24;t.beam([a,24,i],[a+5*o,7,i+12],2.4,qe),t.beam([a+5*o,7,i+12],[a,24,i+24],2.4,qe),s%2&&t.box(a,24,i,11,6,4,re)}t.box(o*29,9,-178,9,9,65,Ce)}})})}function Aa(t,e){const o=s=>t.coat(s,ue.satin),a=new Fe(6.9,2.2,.69);t.at(0,-81,30,[Math.PI/2,0,0],()=>{const s=e?56:16;if(t.barrel(0,0,[[-22,112],[17,119],[32,97],[38,98],[46,91],[50,70],[65,64],[73,64],[75,53],[43,48],[40,35],[41,2]],(i,l)=>i===1||i===6?10519136:i===2||i===5||i===8?l%7<2&&i===8?Oe:rt:i===7?me:i===4?Vt:3424067,s),!!e){o(()=>t.barrel(0,0,[[50,77],[54,75],[55,69],[52,68]],me,s)),t.tube(0,0,44,33,9,re,28);for(let i=0;i<28;i++)t.at(0,0,0,[0,0,i*Math.PI/14],()=>{t.box(57,0,75.3,13,11,3.4,i%7===1?Vt:te),t.box(45,0,50,6.1,8,4,i%7<3?a:z0),i%2?(t.beam([108,0,17],[70,0,60],10,re,8),o(()=>t.beam([116,0,21],[74,0,65],4.5,i%3?me:qe,6)),t.box(84,0,54,13,12,8,3424067),t.box(89,0,58.5,4.2,8,1.7,i%3?pt:z0)):t.box(63,0,63,7,8,21,te)});o(()=>t.tube(0,0,51,15,10,me,20)),t.tube(0,0,57,12.5,5.4,rt,20)}});for(const s of A0)if(t.beam([58*s,-102,17],[231*s,-64,-98],31,re,41),!!e){t.beam([78*s,-121,33],[262*s,-79,-94],15,10519136,19);for(const i of[-1,1])o(()=>t.beam([70*s,-121,18+i*23],[243*s,-78,-101+i*23],5.3,me,4.3,6));for(let i=0;i<8;i++){const l=91+i*20;t.at(s*l,-116+4.55*i,7-i*13.9,[0,-s*.974,s*.132],()=>{t.box(0,0,0,54,20,18,i%3?3424067:te),t.box(4,-11,0,34,3.4,15,i===5?Vt:me),t.box(-19,-11.5,0,6,3,12,i%4===1?Oe:re)})}for(let i=0;i<11;i++){const l=(i-5)*.124,c=s*(95+152*Math.cos(l)),h=-115+278*Math.sin(l);t.at(c,-82+67*l*l,h,[0,-s*l*.54,0],()=>{const d=68+16*Math.cos(1.4*i);t.box(0,4,0,d+7,16,22,re),o(()=>t.box(0,-4,0,d,6,15,i%4?te:10519136)),t.box(0,-7,3,d*.74,2,4,rt);for(let f=-2;f<=2;f++)(f+i)%4&&t.box(f*d*.135,-8,3,d*.082,1.6,1.64,i%3?Oe:pt)})}}}const it=14013381,H0=15855067,ne=2635338,nt=11548966,se=9869715,q=5857643,ve=1645342,B=4277321,It=12232588,mt=8660770,B0=13322542,Ee=10118709,Rt=14921041,Ie=3623756,yt=(t,e,n)=>new Fe(t,e,n),Et=yt(16,2.31,.74),c0=yt(2.12,9.6,21),ht=yt(1.58,1.08,.7),a0=yt(.94,1.52,1.98),Ae=[-1,1];function Xt(t,e,n,r,o,a){const s=(i,l,c,h)=>{for(let d=0;d<5;d++){const f=(g,u)=>[i+Math.sin(g)*u,l-Math.cos(g)*u],p=d*ge/5;t.plate([f(p-.628,c*.4),f(p,c),f(p+.628,c*.4),[i,l]],r,r+.006*c,h)}};if(e){s(n,o,a,Rt);for(let i=0;i<4;i++){const l=(i-1.5)*.61;s(n+a*1.48*Math.cos(l),o+a*1.48*Math.sin(l),a*.25,Rt)}}else{t.tube(n,r-.05*a,o,1.16*a,.095*a,ne,20,[Math.PI/2,0,0]);for(const i of Ae)t.box(n+i*a*1.45,r-.04*a,o,1.64*a,.064*a,.81*a,H0),t.box(n+i*a*1.6,r-.015*a,o,1.3*a,.029*a,.29*a,nt);s(n,o,a,H0)}}function xo(t,e,n,r,o,a,s){const i=s?24:8;va(t,e,n,r,o,a,s),t.at(e,n,r,[0,0,0],()=>{const l=(c,h)=>t.lathe(0,0,c.map(([d,f])=>[d*o,f*o]),h,i);if(t.coat(()=>l([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(c,h)=>c===1?It:h%3===0?q:B),ue.satin),s){for(let c=0;c<4;c++)t.tube(0,0,(-.95-c*.26)*o,1.21*o,.083*o,c===2?ve:se,20);l([[-.047,1],[.05,.93],[.096,.79]],(c,h)=>h%2?B:q)}if(t.tube(0,0,o*.112,o*.801,o*.061,a?Et:c0,i),s){t.tube(0,0,o*.16,o*.692,o*.02,B,i),t.tube(0,0,o*.184,o*.631,o*.023,a?Et:c0,i);const c=a?yt(4.81,.533,.182):yt(.29,2.78,5.96);t.tube(0,0,o*.202,o*.561,o*.015,c,i),t.tube(0,0,o*.216,o*.432,o*.018,a?Et:c0,i);for(let h=0;h<14;h++){const d=h*ge/14;t.box(Math.sin(d)*o*.603,Math.cos(d)*o*.603,o*.211,o*.039,o*.151,o*.04,h%2?c:q,[0,0,-d]),t.box(Math.sin(d)*o*.748,Math.cos(d)*o*.748,o*.174,o*.096,o*.209,o*.069,q,[0,0,-d])}}})}const yo=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function La(t,e){const n=new o0(5.4,811+t),r=e?20:8,o=e?2:1,a=t?Ie:it,s=t?Rt:nt;if(n.fair(t?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(i,l)=>i===0?s:l===2||l===6?t?mt:ne:a,.68,r,o),n.coat(()=>n.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(i,l)=>i<3?1319468:a,.95,r,o),ue.metal),e){for(const i of[-2.89,-.54])n.fair([[i,.844,.43,i<-1?1.46:1.563],[i+.128,.85,.44,i<-1?1.48:1.55]],B,.91,r,1);for(let i=0;i<7;i++)n.box(0,1.236-i*.077,1.16+.26*i,.68-.029*i,.076,.17,ve,[-.26,0,0])}for(const i of Ae){const l=(c,h,d,f=.2)=>n.plate(c.map(([p,g])=>[p*i,g]),h-f,h,d,e?.066:0);if(!t)n.at(0,.23,0,[0,0,-i*.061],()=>{l([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,a,.4),l([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,ne),l([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,s),l([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,ne),e&&(Xt(n,!1,i*6.22,.036,2.93,.38),l([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,se),n.tube(7.77*i,0,2.78,.163,3.5,B,9))}),n.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(c=>[...c,0,1.86*i]),(c,h)=>c===2?s:h===2?ne:a,.81,r,o),n.at(2.18*i,.41,0,[0,0,i*.96],()=>{l([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,ne),l([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,s),e&&l([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,it)});else if(l([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,mt,.61),n.fair([[-7.35,.065,.07,.22,0,i*5.31],[-4.9,.48,-.4,.66,0,i*4.7],[-1.8,1.14,-.99,1.45,0,i*4.17],[1.21,1.26,-1,1.55,0,i*4.17],[3.19,.99,-.7,1.15,0,i*4.17]],(c,h)=>c===0?Rt:h===0||h===4?Ie:c===3?Ee:B0,.83,r,o),n.at(4.8*i,.26,0,[0,0,-i*.48],()=>{l([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Ie,.34),l([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,B0)}),n.at(3.96*i,.75,0,[0,0,i*1.14],()=>{l([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,mt,.28),l([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,Rt)}),e){Xt(n,!0,i*2.87,.32,-1,.43);for(let c=0;c<9;c++)n.box(i*4.17,1.566+c*.008,-1.49+c*.26,.86,.04,.157,ve)}if(e){n.tube(i*1.014,-.18,1.62,.22,4.39,B),n.box(i*1.16,.14,4.51,.21,.14,.18,a0);for(let c=0;c<5;c++)n.tube(i*1.09,.063,2+c*.46,.274,.09,It)}}e&&xa(n,t);for(const[i,l,c,h]of yo[t])xo(n,i,l,c,h,t,e);return n}const wo=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function ct(t,e,n,r,o,a,s,i,l,c){const h=t.rand,d=o>50,f=a/i;for(let p=0;p<i;p++){const g=p/i,u=n+a*g,m=d?1-.266*g-.043*Math.cos(p*4.7):1-.5*g,v=r+s*(d?.138*(g-.31):0),y=e+(d?.046*o*Math.sin(p*2.87):0);if(t.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([w,M,k])=>[v+w*s*m,o*M*m,u+k*f,u+f*(.837-k*.51),.237,y]),(w,M)=>M===0||M===4||M<0?B:l),t.box(y,u+f*.813,v,o*m*.817,f*.47,s*.714*m,ve),c&&d)for(const w of Ae){const M=y+w*o*m*.474;t.at(M,u+.76*f,v,[0,0,-w*.177],()=>{t.coat(()=>t.box(0,0,0,o*.067,f*.122,s*m*.48,se),ue.satin),t.box(-w*.92,-.56,-.078*s*m,o*.081,f*.214,s*m*.175,ne);for(let k=-3;k<=3;k++){const b=k*s*m*.069;t.box(.025*w*o,-f*.396,b,1.84,f*.49,s*m*.041,k===2?It:B),k%2===0&&t.box(.042*w*o,-f*.312,b,1.46,.74,s*m*.032,k===-2?ht:q)}})}if(c||p===i-1)for(const w of Ae)for(let M=-5;M<=5;M++)h()<.8&&t.box(y+w*o*m*(.491-.0022*Math.abs(M)),u+f*.5,v+s*m*M*.058,.96,1.21,s*m*.031,h()>.62?a0:ht)}t.box(e,n+a,r,o*.53,3,s*.48,l),d&&t.at(e,n+a,r,[0,0,0],()=>{const p=s*.067;if(t.fair([[-s*.409,o*.106,-5,.9],[-s*.286,o*.214,-6,p*.72],[-s*.115,o*.341,-4,p],[s*.159,o*.283,-3,p*.674],[s*.34,o*.246,-5,2.7]],(g,u)=>u===2?se:u===6?ne:q,.451,c?12:8,1),!!c){for(const g of Ae){const u=s*.083;t.at(g*o*.308,0,.163*s,[.061,-g*.091,-g*.13],()=>{t.box(0,0,0,.11*o,7,s*.47,ne),t.coat(()=>t.barrel(0,1,[[-s*.285,.971],[-s*.204,o*.066],[s*.182,o*.066],[s*.22,1.87]],It,12),ue.satin);for(let m=0;m<8;m++)t.tube(0,1,s*(m*.043-.168),o*.069,1.68,m%4?ve:se,9);t.hull([[-.181*s,2.67,1,u*.78],[-s*.088,2.63,1,u*1.27],[.081*s,2.06,1,u*.43]],B)});for(let m=0;m<4;m++){const v=-s*.37+m*s*.051;t.box(o*g*.113,p*(.383+m*.164),v,o*.196,2.57,s*.035,m%3?q:ve,[-.169,0,0])}}t.coat(()=>t.box(o*.103,p*.87,-s*.054,.17*o,4.5,s*.12,se),ue.foil)}})}function Lt(t,e,n,r,o,a){t.tube(e,n+o*.47,r,o*.025,o,a,6,[Math.PI/2,0,0]),t.tube(e,n+o,r,o*.014,o*.57,se,6,[Math.PI/2,0,0]),t.box(e,n+o*1.27,r,1.28,.93,1.28,Et),o>35&&(t.tube(e,n+o*.19,r,o*.075,o*.34,B,8,[Math.PI/2,0,0]),t.box(e,n+.69*o,r,o*.267,1.023,1.73,q),t.tube(e+.114*o,n+o*.72,r,.521,o*.19,se,6,[Math.PI/2,0,0])),t.box(e,n+o*.79,r,o*.33,o*.033,o*.047,a)}function _t(t,e,n,r,o,a,s,i,l){const c=t.rand,h=l?Ie:ne;t.box(n,r,o,s,29,a,ve);for(let f=-1;f<=1;f++)t.coat(()=>t.tube(n+e*.5*s,r+f*8,o,3.51,a*.988,f===1?It:B,8),ue.metal);const d=i?Math.ceil(a/18):5;for(let f=0;f<d;f++){const p=a/d,g=o+p*(f+.5-d/2),u=c(.78,1.11),m=n+e*s*.46;if(t.box(m,r,g,u*s,29,p*.76,f%3?h:q),i){for(let v=0;v<5;v++){const y=c(1.3,7);t.coat(()=>t.box(m+e*u*s*.5,r+c(-14,14),g+c(-.37,.37)*p,y,c(1,8),c(1.8,7),[se,q,ve,B][v%4]),v%4===0?ue.foil:ue.satin)}if(f%5!==4)for(let v=-1;v<=1;v++)t.box(m+e*u*s*.52,r+(f%2?6:-7),g+v*4,1.62,1.48,2.42,f%3?ht:a0)}}}function gt(t,e,n,r,o,a,s,i,l){t.at(e,n,r,[o,0,0],()=>{t.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([h,d])=>[h*a,d*s]),-5,2.9,ve,.046);for(const h of Ae)t.box(h*a*.46,3.2,0,a*.098,1.93,s*.916,l);const c=Math.floor(s/5);for(let h=0;h<c;h++){const d=((h+.5)/c-.5)*s*.94;if(h%11<3)t.box(0,3.7,d,a*.71,1.96,3.72,h%2?q:B);else for(let f=-1;f<=1;f++){const p=t.rand(.78,4.16);t.box(f*.202*a,2.9+.5*p,d,a*.181,p,t.rand(1.1,4.6),t.rand()>.57?q:ne)}h%7===1&&t.box(.32*a,5.86,d,1.57,.72,2.48,ht)}})}function Ta(t,e){const n=t.rand;t.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(r,o)=>o===0||o===4?ve:o===2?ne:B);for(const r of Ae){const o=s=>s.map(([i,l])=>[i*r,l]),a=[[-623,11,7,24,0,23*r],[-544,24,11,39,0,38*r],[-330,34,16,49,0,48*r],[-113,44,17,59,0,65*r],[83,53,16,70,0,81*r],[247,54,12,67,0,81*r],[406,41,12,66,0,65*r],[510,33,12,49,0,58*r]];if(t.fair(a,(s,i)=>i===4||i===0?q:s===3||s===0?ne:s===2&&i===2?se:it,.324,e?20:8,e?2:1),t.fair(a.map(([s,i,l,c,h,d])=>[s,i,-c*.94,-l,h,d]),(s,i)=>s===3?nt:i===6?q:se,.38,10,1),t.plate(o([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,ne,.095),t.plate(o([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,it,.11),t.plate(o([[115,127],[163,136],[163,221],[118,224]]),46,50,nt,.05),t.plate(o([[114,244],[168,244],[165,251],[117,251]]),46,50,nt),_t(t,r,r*164,1,222,286,19,e,0),t.at(r*76,0,-252,[0,-r*.116,0],()=>_t(t,r,13*r,0,0,383,17,e,0)),t.at(r*52,0,-495,[0,-r*.135,0],()=>_t(t,r,7*r,0,0,125,13,e,0)),t.box(r*61,0,499,69,74,53,q),t.tube(r*134,-7,365,27,156,q,12),e){Xt(t,!1,138*r,48.28,301,10);for(let s=0;s<4;s++){const i=r*(48+s*7.6),l=48+s*5.21,c=-342+112*s;gt(t,i,l,c,-.046,18+s,66+s*6,!0,se)}for(let s=0;s<21;s++){const i=-350+s*19.4,l=48+s*.942,c=r*(27+s*.659);t.box(c,l+1.51,i,3.01,3.59,14.6,B,[-.046,0,0]),s%3===2&&t.box(c,l+3.64,i,1.48,.86,3.16,ht)}gt(t,92*r,68,134,.019,23,149,!0,ne),gt(t,48*r,66,384,.037,19,92,!0,q);for(let s=0;s<6;s++){const i=57+s*44;t.hull([[i-12,5,34,58,.22,111*r],[i,7,36,72,.26,111*r],[i+18,5,35,68,.24,111*r]],s===2?nt:q),t.box(111*r,70,i,6,4,3.1,se)}for(let s=0;s<17;s++)t.box(r*124,50,7+s*6,23,3,4.1,s%2?B:ve),t.box(r*82,46,393+s*5.5,49-s*1.6,24,4.56,q,[.132,0,0]);for(let s=0;s<56;s++){const i=n(-478,352),l=r*(42+.059*(i+475)),c=42+Math.min(24,.043*(i+478));t.box(l+n(-12,12),c,i,n(3,13),n(1,10),n(4,18),qt(it,n(.36,1)))}for(let s=0;s<4;s++)ct(t,r*143,42,106+s*69,26,13,32,2,B,!1),Lt(t,r*143,56,106+s*69,n(11,29),q)}}if(t.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],nt),e)for(let r=0;r<150;r++){const o=-548+r*6.32,a=Math.min(29,10+(o+548)*.033),s=Math.min(67,26+.047*(o+548));for(const i of Ae)t.box(i*a,s+2,o,1.83,1.84,3,r%11?ve:a0);r%12===0&&t.box(0,s+1.7,o,a*1.82,1.3,1.2,it)}ct(t,-60,62,259,91,60,234,4,se,e),ct(t,-63,121,299,61,43,96,3,it,e),ct(t,67,55,319,65,34,155,3,ne,e);for(const r of Ae)if(t.box(-60+r*38,93,265,24,7,137,ne),t.box(-60+r*47,98,265,3,8,126,se),e)for(let o=0;o<16;o++){const a=209+o*7;t.box(-60+r*50,97,a,5,3,4,o%4===3?B:q),t.beam([-60+r*47,96,a],[-60+r*31,76,a],1.44,B)}if(Lt(t,-64,157,309,58,q),Lt(t,-49,121,220,49,q),e)for(let r=0;r<8;r++)Lt(t,n(-83,-39),155,n(276,318),n(10,36),B)}function Va(t,e){t.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(r,o)=>r===1?Ee:o===2?mt:Ie,.61,e?28:10,e?2:1);for(const r of Ae){const o=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],a=o.map(([s,i,l,c,h])=>[s,i,l,c,0,h*r]);t.fair(a.map(([s,i,l,c,h,d])=>[s,i*.918,l*.59,c*.51,h,d]),B,.42,10,1);for(const s of Ae)t.fair(a.map(([i,l,c,h,d,f])=>[i,l*.95,s>0?13:c*.97,s>0?h+12:-14,d,f]),(i,l)=>i===0||i===3?Ee:l%4===2?i<7?mt:B:l%4===0?Ie:i===8?q:se,.55,e?24:8,e?2:1);t.hull([[-72,41,-34,36,.1,115*r],[93,98,-58,46,.3,109*r],[281,67,-49,39,.21,89*r]],Ie),ya(t,r,o,e),t.tube(116*r,0,267,39,105,B,12);for(let s=1;s<o.length-1;s++){const[i,l,c,h,d]=o[s],[f,p,,,g]=o[s+1],u=g+p-d-l,m=f-i;t.at(r*(d+l+u*.5-13),0,i+m*.5,[0,r*Math.atan2(u,m),0],()=>{_t(t,r,0,0,0,Math.hypot(u,m)*.98,13,e,1)}),e&&(t.at(r*d,h+11,i,[0,0,0],()=>{for(let v=-2;v<=2;v++)t.box(v*5,0,2,3,9,21,v%2?q:Ee)}),(s===3||s===6)&&ct(t,d*r,h+4,i,41,17,66,3,Ee,!0))}if(e){Xt(t,!0,r*244,98,-89,21),gt(t,r*213,89,45,.086,29,114,!0,Ee),gt(t,r*246,92,-208,-.104,35,91,!0,Ee),gt(t,r*246,-78,-208,.104,33,64,!0,B);for(let s=0;s<9;s++){const i=-.85+s*.209,l=r*(106+Math.cos(i)*151),c=-92+Math.sin(i)*283,h=102-32*i*i;t.at(l,h,c,[0,-r*i*.6,0],()=>{t.at(0,-2,0,[0,.269*r,-.056*r],()=>{const d=38+10*Math.cos(s*1.739);t.fair([[-16,d*.24,-19,-5],[-8,d*.88,-24,2],[0,d,-25,5],[7,d*.83,-22,3],[19,d*.29,-26,-4]],(f,p)=>f===1?q:p===2?Ie:B,.535,12,2),t.coat(()=>t.tube(0,3,0,2.16,d*1.87,s%3===0?Ee:q,9,[0,Math.PI/2,0]),ue.satin);for(let f=-4;f<5;f++)t.box(f*d*.2,4.88,0,3.82,2.93,4.3,f===3?ht:ve)})})}for(let s=0;s<9;s++)t.tube(r*142,58,51+13*s,5,71,s%3?q:B,8,[0,Math.PI*.5,0]),t.box(r*112,66,51+13*s,8,3,6,Et)}}for(const r of Ae)t.at(0,0,0,[0,0,0],()=>{t.hull([[-452,4,-7,7,.18,107*r],[-340,22,-21,19,.34,182*r],[-190,28,-26,27,.17,187*r],[5,23,-33,39,.29,157*r]],(o,a)=>a===2?Ee:a===6?q:Ie)}),ct(t,r*99,44,96,33,41,77,4,mt,e);const n=e?58:20;t.at(0,88,-14,[-Math.PI/2,0,0],()=>{t.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(r,o)=>r===1||r===6?Ee:r===2||r===5?o%3===1?ht:ve:r===8?se:Ie,n)}),wa(t,e),Lt(t,0,182,-14,73,Ee),ct(t,0,65,173,81,36,132,4,q,e)}const Mo=t=>t?.565:.67;function Ra(t,e){const n=new o0(72,t?182:641);t?Va(n,e):(Ta(n,e),Ma(n,e)),ba(n,t,e);for(const[r,o,a,s]of wo[t])xo(n,r,o,a,s,t,e);return t?Aa(n,e):za(n,e),n}function Ea(){const t=new M0(x(),13),e=new $,n=new qo;return{set(r,o){e.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(o.matrixWorld),n.setFromProjectionMatrix(e,r.coordinateSystem,r.reversedDepth)},visible(r){return t.center.copy(r),n.intersectsSphere(t)}}}function Da(t,e,n,r,o,a,s,i){const l=new Dt,c=r.shadowSize,h=Ke(c,2670,10500,o),d=Array.from({length:6},()=>new y0(0,0,0,0)),f={...n.shared,silhouette:{value:h.map},fleetLight:{value:new $},pitch:{value:1/c},shadowPixel:{value:.98*5340/c},bursts:{value:d}},p=ma(e,o,t,s,f),g=r0(f,!0),u=r0(f),m=r0(f,!1,!0),v=new DataView(i);let y=0;const w=(C,F,pe=!0)=>{const z=C.mesh(new Dt,F).geometry;if(pe){const R=v.getUint32(y,!0);if(R!==z.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const he=new Uint8Array(i,y+4,R);if(z.setAttribute("access",new Qt(he,1,!0)),y+=R+4,F===g){const X=new Uint8Array(i,y,R*3);z.setAttribute("returnLight",new Qt(X,3,!0)),y+=X.length}}return z},M=[0,1].map(C=>[!1,!0].map(F=>w(Ra(C,F),g).scale(1,Mo(C),1))),k=[0,1].map(C=>[!1,!0].map(F=>{const pe=F?m:u,z=new w0(w(La(C,F),pe),pe,112);return F&&p.add(z),z.instanceMatrix.setUsage(Ft),z.frustumCulled=!1,t.add(z),z})),b=new o0(2);b.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),b.box(-.21,.12,-.06,.31,.25,1.18,2435116);const T=new w0(w(b,u,!1),u,470);T.frustumCulled=!1,T.instanceMatrix.setUsage(Ft),t.add(T);const E=ye(718),V=new _,L=x(),S=x(),A=Array.from({length:80},()=>({r:E(.18,1.24),speed:E(.34,1.1),dir:x(E(-1,1),E(-1,1),E(-1,1)).normalize(),spin:x(E(-1,1),E(-1,1),E(-1,1)).normalize()}));function D(C){T.count=0;for(const F of C.blasts){if(!F.live||F.kind||F.p.distanceToSquared(C.pilot.p)>1650**2)continue;const pe=F.age/F.ttl;for(let z=0;z<10&&T.count<470;z++){const R=A[(z+Math.floor(F.seed))%A.length];S.copy(F.p).addScaledVector(R.dir,(.08+2.86*pe*R.speed)*F.size),V.setFromAxisAngle(R.spin,F.age*(1+R.r*5)+F.seed),L.setScalar(R.r*(1-G.smoothstep(pe,.67,1))),T.setMatrixAt(T.count++,j.compose(S,V,L))}}T.instanceMatrix.needsUpdate=!0}for(const C of a){const F=new jt(M[C.side][+(C.p.length()<3500)],g);F.matrix.copy(C.transform),F.matrixAutoUpdate=!1,F.castShadow=!0,l.add(F),C.mesh=F}h.draw(e,l,x(0,0,-1125),s);const W=ga(l);t.add(l);const j=new $,le=x(1,1,1),P=x(),I=[],H=new Yt(x(),s),U=new Yt;function Z(C){H.origin.copy(C);for(const F of a)if(!(H.distanceSqToPoint(F.p)>F.radius*F.radius)&&(U.copy(H).applyMatrix4(F.inv),F.mesh.geometry.boundsTree.raycastFirst(U,vt)))return!0;return!1}const Ne=Ea();function Pe(C,F){Ne.set(F,t),D(C),f.fleetLight.value.copy(t.matrixWorld).invert().premultiply(h.matrix);for(const z of k)for(const R of z)R.count=0;const pe=Math.min(520,119*F.projectionMatrix.elements[5])**2;p.begin();for(const z of C.craft)if(!z.death){const R=z.p.distanceToSquared(C.pilot.p)<pe&&Ne.visible(z.p),he=k[z.side][Number(R)];he.material===m&&p.assign(z,he.count),he.setMatrixAt(he.count++,j.compose(z.p,z.q,le))}p.draw();for(const z of k)for(const R of z)R.instanceMatrix.clearUpdateRanges(),R.count&&(R.instanceMatrix.addUpdateRange(0,R.count*16),R.instanceMatrix.needsUpdate=!0);for(const z of a)z.mesh.geometry=M[z.side][+(C.pilot.p.distanceToSquared(z.p)<3500**2)];I.length=0;for(const z of C.blasts)z.live&&(z.energy=z.size*z.size*Math.exp(-4*z.age/z.ttl),z.power=z.energy/(100+z.p.distanceToSquared(C.pilot.p)),I.push(z));I.sort((z,R)=>R.power-z.power);for(let z=0;z<d.length;z++){const R=I[z];if(!R){d[z].w=0;continue}P.copy(R.p).applyMatrix4(t.matrixWorld),d[z].set(P.x,P.y,P.z,R.energy*1.61)}n.shared.flashLight.value.copy(d[0]),n.shared.occlusion.value=Z(C.pilot.p)?.052:1,P.set((C.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(C.pilot.q).applyQuaternion(t.quaternion),n.shared.ionLight.value.set(P.x,P.y,P.z,C.flash*136)}return{update:Pe,clearance:W}}const Fa=`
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
}`,Pa=`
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
}`;function N0(t,e,n,r){const o=new Wo(2,2),a=new Uo;a.setIndex(o.index),a.setAttribute("position",o.getAttribute("position"));const s=(p,g)=>{const u=new fo(new Float32Array(r*g),g);return a.setAttribute(p,u),u.setUsage(Ft)},i=s("start",3),l=s("stop",3),c=s("style",4),h=new t0({vertexShader:Fa,fragmentShader:Pa,uniforms:{noise:{value:e}},transparent:!0,depthWrite:!1,blending:n?Oo:Ho,side:vt,forceSinglePass:!0}),d=new jt(a,h);d.frustumCulled=!1,d.renderOrder=n?3:4,t.add(d);let f=0;return{add(p,g,u,m,v,y){f>=r||(i.setXYZ(f,p.x,p.y,p.z),l.setXYZ(f,g.x,g.y,g.z),c.setXYZW(f,u,m,v,y),f++)},submit(){a.instanceCount=f;for(const p of[i,l,c])p.clearUpdateRanges(),f&&p.addUpdateRange(0,f*p.itemSize),p.needsUpdate=!0;f=0}}}function Ca(t,e,n){const r=N0(t,e,!1,3200),o=N0(t,e,!0,370),a=x(),s=x(),i=x(),l=x(),c=ye(514),h=Array.from({length:97},()=>x(c(-1,1),c(-1,1),c(-1,1)).normalize().multiplyScalar(c(.21,1))),d=[];for(const f of n)for(const[p,g,u,m]of wo[f.side])d.push({p:x(p,g*Mo(f.side),u+4).applyMatrix4(f.transform),size:m*f.scale*3.6,side:f.side});return function(p){const g=p.pilot.p;for(const u of d)r.add(u.p,u.p,u.size,1,u.side,.81);for(const u of p.craft){if(u.death)continue;const m=g.distanceTo(u.p),v=l.subVectors(g,u.p).normalize().dot(i.set(0,0,1).applyQuaternion(u.q));if(!(v<-.23))for(const[y,w,M,k]of yo[u.side]){a.set(y,w,M+.25).applyQuaternion(u.q).add(u.p),s.set(y,w,M+2.3).applyQuaternion(u.q).add(u.p);const b=Math.max(k*(u.side?3.34:4.11),Math.min(10,m*.006));r.add(a,a,b,1,u.side,(u.side?.41:.52)+v*.29),m<360&&r.add(a,s,k*2.01,0,u.side,.3)}}for(const u of p.pulses)if(u.live){const m=u.p.distanceTo(g),v=u.large?4.41:u.player?.57:1.041,y=u.large?.063:u.player?.013:.023;l.copy(u.velocity),p.inheritMotion&&u.owner.velocity&&l.sub(u.owner.velocity),s.copy(u.p).addScaledVector(l,-Math.min(y,u.age+.002)),r.add(u.p,s,v+m*.00118,0,u.side,u.large?.81:u.player?1.4:.81),m<860&&r.add(u.p,u.p,v*2.8,1,u.side,.43)}p.flash>0&&(a.set(p.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(p.pilot.q).add(g),r.add(a,a,1.9,1,0,p.flash*32));for(const u of p.blasts)if(u.live){const m=u.age/u.ttl,v=u.p.distanceTo(g),y=u.size*(.15+.98*Math.sqrt(m)),w=Math.exp(-m*6.8),M=G.smoothstep(v/u.size,1.7,8);if(r.add(u.p,u.p,u.size*(1.42+M*1.03+w),1,2,(.067+M*.363)*w),!u.kind){o.add(u.p,u.p,y,2,m,u.seed);for(let b=1;b<=3;b++)i.copy(h[(b*31+Math.floor(u.seed))%h.length]),a.copy(u.p).addScaledVector(i,y*.83),o.add(a,a,y*(.33+b*.12),2,Math.min(1,m+b*.043),u.seed+b*3)}const k=v>2500?3:v>860?11:31;if(m<.79)for(let b=0;b<k;b++)i.copy(h[(b+Math.floor(u.seed))%h.length]),a.copy(u.p).addScaledVector(i,u.size*(.16+3.37*m)),s.copy(a).addScaledVector(i,-u.size*.24),r.add(a,s,Math.max(.082,u.size*.013),0,2,Math.exp(-m*3.1))}r.submit(),o.submit()}}const oe=G.clamp,ce=(t,e)=>1-Math.exp(-t*e),Ia=new _().setFromEuler(new Jt(.274,-.455,.035,"YXZ")),_0=new _,l0=new _,Ge=x(),ke=x(),ut=x(),fe=x(),ja=314,qa=586,xi=964,Wa=1048;function ko(t,e,n){return e.throttleAxis&&(t.lever=oe(t.lever+e.thrust*n*.86,0,1)),e.brake&&(t.lever=0),t.jet=!!(e.throttleAxis&&t.air>.146),t.airbrake=!!(t.jet&&(e.drift||e.brake)),t.drifting=!!(!t.jet&&e.drift&&!e.brake),e.throttleAxis&&t.assist?t.lever:e.thrust}function So(t,e,n,r,o){const a=Math.sin(n),s=Math.cos(n),i=(a*.98*G.smoothstep(r,60,290)+e.yaw*.185)*o,l=e.yaw*1.31-n;return t.set(e.pitch*1.46*o+a*i,s*i-e.x*.43*o,e.roll?e.roll*2.56:oe(Math.atan2(Math.sin(l),Math.cos(l))*5.9,-3.4,3.4))}function h0(t,e,n,r,o,a=!1){const s=Math.min(r*.43,o*.413),i=Math.hypot(e,n),l=Math.max(0,(i/s-.066)/.934),h=(a?.74*Math.tanh(l*(.39+.35*l)/.74):Math.min(1,l*(.39+.61*l)))/Math.max(.001,i);t.dx=e*h,t.dy=n*h}class yi{constructor(e){this.world=e,this.up=x(),this.position=x(),this.orientation=new _,this.velocity=x(),this.spin=x(),this.vector=x(),this.angular=x(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(Ia),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=this.lever=0,this.jet=this.airbrake=this.drifting=!1,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(e,n,r){this.world&&(n=this.world.drive(this,n,e));const{position:o,orientation:a,velocity:s,spin:i}=this,{pitch:l,yaw:c,roll:h,brake:d}=n,f=ko(this,n,e),p=this.jet?0:n.x,g=this.jet?0:n.y,u=n.boost&&!this.drifting&&!this.airbrake,m=this.guided?1:2;(p||g||f||l||c||h||u)&&(this.departed=!0,this.lens&&(p||g||f||u)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+e*20)),this.jolt*=Math.exp(-5*e);const v=u&&!d?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*e)+Math.max(0,v-this.boost)*e*15),this.boost+=(v-this.boost)*ce(v?7.1:4.8,e);const y=1/(1+Math.max(0,s.length()/m-445)*49e-5);Ge.set(l*1.028*y,c*1.01*y,h*1.81*Math.sqrt(y));const w=n.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(w){const V=G.smoothstep(this.air,.009,.37);ut.copy(this.up).applyQuaternion(l0.copy(a).invert());const L=V*G.smoothstep(Math.hypot(ut.x,ut.y),.12,.52),S=Math.atan2(ut.x,ut.y)-this.bank,A=this.bank+L*Math.atan2(Math.sin(S),Math.cos(S));!h&&L>0&&(this.bank=Math.atan2(Math.sin(A),Math.cos(A)));const D=(this.battle?1.45:1.1)*y*(1-.32*V),W=l*D+L*(1-G.smoothstep(Math.abs(l),0,.21))*oe(ut.z*1.16,-.57,.57),j=c*D,P=oe(c*(1.57-.58*V)-p*(.47-.16*V),-1.49,1.49)-A,I=h?h*2.18:oe(Math.atan2(Math.sin(P),Math.cos(P))*4.56,-2.86,2.86);Ge.set(Math.cos(this.bank)*W+Math.sin(this.bank)*j,Math.cos(this.bank)*j-Math.sin(this.bank)*W,I),this.jet&&So(Ge,n,A,s.length(),y)}this.angular.subVectors(Ge,i).clampScalar(-1,1),i.lerp(Ge,ce(d?13:8.85,e)),w&&!h?this.bank=oe(this.bank+i.z*e,-Math.PI,Math.PI):this.bank=0;const M=i.length();if(M>1e-5&&(_0.setFromAxisAngle(Ge.copy(i).divideScalar(M),M*e),a.multiply(_0).normalize()),w){const V=Math.cos(i.z*e),L=Math.sin(i.z*e);i.set(V*i.x+L*i.y,V*i.y-L*i.x,i.z)}const k=u?1:this.airbrake?Math.min(f,.32):f,b=this.guided?157:this.battle?qa:ja;if(l0.copy(a).invert(),ke.copy(s).applyQuaternion(l0),fe.set(p,g,-k).clampLength(0,1),d)fe.copy(ke).multiplyScalar(-4.25).clampLength(0,179*m);else if(this.drifting)fe.setScalar(0);else if(this.assist||this.guided){const V=this.battle?113+Math.min(490,1.29*Math.abs(ke.z)):m*65+Math.min(m*430,(this.guided?.62:1.07)*Math.abs(ke.z)),L=this.guided?0:e,S=2.24,A=(p*68-ke.x-i.y*ke.z*L)*S+i.y*ke.z,D=(g*68-ke.y+i.x*ke.z*L)*S-i.x*ke.z,W=Math.min(1,V/Math.max(.001,Math.hypot(A,D)));fe.x=A*W,fe.y=D*W,fe.z=oe((fe.z*(k<0?92:b+(482*m-b+(this.guided?5480:4998)*this.travel)*this.boost)-ke.z)*1.28,-m*((this.battle?149:76)+115*this.boost+74*this.kick),m*(this.battle?131:76)+154*this.travel)}else fe.x*=48,fe.y*=48,fe.z*=m*(61+125*this.boost+54*this.kick);this.vector.lerp(Ge.set(fe.x/57,fe.y/57,fe.z/180).clampScalar(-1,1),ce(13,e));const T=this.drifting?0:oe(-fe.z/(103*m)+Math.max(0,-ke.z)*.00182,0,1.24);this.throttle+=(T-this.throttle)*ce(T>this.throttle?9.4:5.4,e),s.addScaledVector(fe.applyQuaternion(a),e),this.world?.atmosphere(this,e);const E=this.guided?524+5610*this.travel:Wa+5086*this.travel;s.lengthSq()>E*E&&s.setLength(E),s.lengthSq()<1e-4&&s.setScalar(0),o.addScaledVector(s,e),this.range<2e4&&r?.(this),this.world?.contact(this)}}function wi(t,e,n){const r=new Set,o={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},a={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0,pointer:null},s=new Ut,i=new Ut;function l(){const{x:b,y:T}=i;a.pointer=b<0||T<0||b>=innerWidth||T>=innerHeight?null:s.set(2*b/innerWidth-1,1-2*T/innerHeight)}function c(b){if(b.pointerType==="touch"){a.pointer=null;return}i.set(b.clientX,b.clientY),l()}window.addEventListener("resize",()=>{a.pointer&&l()});const h=new Ut;let d=0,f=0;const p=new Ut;let g=!1;const u=b=>Number(r.has(b)),m=()=>{r.clear(),g=!1,d=f=0,Object.assign(a,{drag:!1,orbit:!1,dx:0,dy:0})},v={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyF:"regroup",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",b=>{b.ctrlKey||b.metaKey||b.altKey||b.target.tagName==="BUTTON"&&["Space","Enter"].includes(b.code)||((v[b.code]||b.code.startsWith("Arrow")||["Space","PageUp","PageDown"].includes(b.code))&&b.preventDefault(),!b.repeat&&(r.add(b.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","PageUp","PageDown","Space","ShiftLeft","ShiftRight"].includes(b.code)||b.code.startsWith("Arrow"))&&e("takeover"),v[b.code]&&e(v[b.code])))}),window.addEventListener("keyup",b=>r.delete(b.code)),window.addEventListener("blur",()=>{a.pointer=null,m()}),t.addEventListener("contextmenu",b=>b.preventDefault());const y=()=>{a.dx=a.dy=0};t.addEventListener("pointerleave",()=>{a.drag||(a.pointer=null,y())}),t.addEventListener("pointerenter",b=>{c(b),g=!!b.relatedTarget?.closest?.("button,#panel"),g&&(p.set(b.clientX,b.clientY),y())}),t.addEventListener("pointerdown",b=>{!b.isPrimary&&b.pointerType!=="touch"||(g=!1,t.setPointerCapture(b.pointerId),c(b),a.orbit=b.button!==0||b.altKey,a.orbit||(e("takeover"),b.pointerType!=="touch"&&(h0(a,b.clientX-innerWidth*.5,b.clientY-innerHeight*.5,innerWidth,innerHeight,n.battle),r.add("Primary"))),a.orbit&&y(),a.drag=!0,h.set(b.clientX,b.clientY))}),t.addEventListener("pointermove",b=>{if(!a.drag&&b.pointerType==="touch"||a.drag&&!t.hasPointerCapture(b.pointerId))return;c(b);const T=b.clientX-h.x,E=b.clientY-h.y;if(a.orbit)a.yaw-=T*.0062,a.pitch=oe(a.pitch-E*.0062,-1.48,1.48),h.set(b.clientX,b.clientY);else if(b.pointerType==="touch")a.dx=oe(T/134,-1,1),a.dy=oe(E/134,-1,1);else{const V=b.clientX-innerWidth*.5,L=b.clientY-innerHeight*.5;if(g){const S=Math.hypot(b.clientX-p.x,b.clientY-p.y);if(S<64){const A=G.smoothstep(S,7,64);h0(a,V*A,L*A,innerWidth,innerHeight,n.battle);return}}g=!1,h0(a,V,L,innerWidth,innerHeight,n.battle)}}),t.addEventListener("pointerup",()=>r.delete("Primary")),t.addEventListener("pointercancel",()=>{r.delete("Primary"),a.pointer=null,y()}),t.addEventListener("lostpointercapture",b=>{r.delete("Primary"),(a.orbit||b.pointerType==="touch")&&y(),a.drag=a.orbit=!1}),t.addEventListener("wheel",b=>{b.preventDefault(),a.zoom=oe(a.zoom*Math.exp(b.deltaY*(a.zoom<.64?.00149:72e-5)),a.minZoom??(a.inspection?.035:.64),1.75)},{passive:!1});const w=document.querySelector("#pad"),M=b=>{const T=w.getBoundingClientRect();d=oe((b.clientX-T.left-T.width/2)/37,-1,1),f=oe((T.top+T.height/2-b.clientY)/37,-1,1),w.firstElementChild.style.transform="translate("+d*33+"px,"+-f*33+"px)"};w.addEventListener("pointerdown",b=>{e("takeover"),w.setPointerCapture(b.pointerId),M(b)}),w.addEventListener("pointermove",b=>{w.hasPointerCapture(b.pointerId)&&M(b)}),w.addEventListener("lostpointercapture",()=>{d=f=0,w.firstElementChild.style.transform="none"});for(const b of document.querySelectorAll("[data-hold]"))b.addEventListener("pointerdown",T=>{e("takeover"),b.setPointerCapture(T.pointerId),r.add(b.dataset.hold)}),b.addEventListener("lostpointercapture",()=>r.delete(b.dataset.hold));function k(b){const T=o;return T.pointer=a.orbit?null:a.pointer,T.coordinated=!0,T.firing=!!u("Primary"),T.throttleAxis=!0,T.x=u("KeyE")-u("KeyQ"),T.y=u("PageUp")-u("PageDown"),T.thrust=f||u("KeyW")-u("KeyS"),T.roll=-d||u("KeyA")-u("KeyD"),T.mouse=!(u("ArrowUp")||u("ArrowDown")||u("ArrowLeft")||u("ArrowRight")),T.pitch=u("ArrowUp")-u("ArrowDown")||-a.dy,T.yaw=u("ArrowLeft")-u("ArrowRight")||-a.dx,T.drift=!!(u("ShiftLeft")||u("ShiftRight")),T.boost=!!u("Space")&&!T.drift,T.brake=!!u("KeyX"),a.orbit||(a.yaw=Math.atan2(Math.sin(a.yaw),Math.cos(a.yaw))*Math.exp(-5*b),a.pitch*=Math.exp(-5*b)),T}return{read:k,look:a,reset:m,neutral:y}}const{lerp:st,smoothstep:He}=G,Ot=t=>Math.atan2(Math.sin(t),Math.cos(t)),St=x(),Ua=x(),Xe=x(),f0=x(),Q0=x(),Ze=x(),Oa=new _,K0=new _,zo=.93;function Ha(t){const e=He(t,3200,16800)*(1-He(t,28400,39900));return(st(536,1350,He(t,450,5100))+e*3020)*st(1.49,1.65,He(t,8400,17400))}function Zt(t){return Ha(t)*zo}function Ba(t){return 1.54/(1+Math.max(0,t-1020)*61e-5)}function Na(t,e,n){const{orientation:r,velocity:o,spin:a}=t,s=He(t.air,.052,.24),i=ko(t,n,e),l=t.jet,c=Number(n.boost&&!t.airbrake&&!t.drifting&&!n.brake);t.jolt*=Math.exp(-5*e),t.kick=t.kick*Math.exp(-5.6*e)+Math.max(0,c-t.boost)*e*15,t.boost+=(c-t.boost)*ce(c?8:6,e);const h=o.length(),d=Ba(h),f=d/1.54,{yaw:p,pitch:g,roll:u,x:m,y:v}=n;St.copy(t.up).applyQuaternion(K0.copy(r).invert());const y=s*He(Math.hypot(St.x,St.y),.1,.42),w=Ot(t.bank+y*Ot(Math.atan2(St.x,St.y)-t.bank)),M=Math.cos(w),k=Math.sin(w),b=oe(p*(n.mouse?1.08:1.31)-m*.26,-1.35,1.35),T=u?u*3.15:oe(Ot(b-w)*5.9,-3.4,3.4),E=t.drifting?2.33*f:d,V=He(h,60,290);Xe.set((M*g+k*p)*E,(M*p-k*g)*E,T).lerp(So(Ua,n,w,h,f),s),t.angular.subVectors(Xe,a).clampScalar(-1,1);const L=st(12.8,8.65,s);if(n.mouse){const H=Math.hypot(p,g),U=1-He(H,.01,.15),Z=ce(st(L-4.7*He(H,.16,.66)*(1-.72*s),22,U),e);a.x+=(Xe.x-a.x)*Z,a.y+=(Xe.y-a.y)*Z;const Ne=u?Xe.z:oe(Xe.z,-2.32,2.32);a.z+=(Ne-a.z)*ce(u?L:10.35,e)}else a.lerp(Xe,ce(L,e));const S=a.length();S>1e-6&&r.multiply(Oa.setFromAxisAngle(Q0.copy(a).divideScalar(S),S*e)).normalize(),t.bank=u&&!l?0:Ot(w+a.z*e);const A=a.z*e*(1-s);a.set(Math.cos(A)*a.x+Math.sin(A)*a.y,Math.cos(A)*a.y-Math.sin(A)*a.x,a.z);const D=Zt(t.altitude),W=st(i,1/zo,t.boost),j=n.brake?0:t.airbrake?Math.min(.37,i)*D:D*W;if(!t.drifting){const H=n.brake?4.35:t.airbrake?2.2:c?3.48:h>j?2.78:2.21;Ze.set((1-s)*m*128,(1-s)*v*128,-j).applyQuaternion(r);const U=st(h,Ze.length(),ce(H,e));Ze.lengthSq()===0&&Ze.copy(o),Ze.setLength(U),o.lerp(Ze,ce(st(10.8,6.7,s),e)),o.dot(Ze)>0&&o.lengthSq()>.36*U*U&&o.setLength(U),l&&o.addScaledVector(t.up,-12.1*(1-V)*e),!l&&o.length()<.05&&j===0&&o.setScalar(0)}t.position.addScaledVector(o,e),t.world.contact(t);const le=o.length();t.drag=Math.max(0,(h-le)/e);const P=Math.min(1,Math.sqrt(t.air)*(le/4110)**3*4.2);t.heat+=(P-t.heat)*ce(P>t.heat?1.65:.65,e);const I=t.drifting||t.airbrake?0:oe(.94*W+(le-h)/(e*1350),0,1.24);t.throttle+=(I-t.throttle)*ce(8,e),f0.copy(o).applyQuaternion(K0.copy(r).invert()),t.vector.lerp(Q0.set(f0.x/165,f0.y/145,(h-le)/(e*570)).clampScalar(-1,1),ce(9,e))}function Ao(){const t=[],e=(r,o,a,s,i,l,c,h)=>{const d=x(o,a,s),f=new _().setFromEuler(new Jt(l,i,c,"YXZ")),p=new $().compose(d,f,x().setScalar(h)),g={p:d,q:f,scale:h,transform:p,side:r,inv:p.clone().invert(),radius:h*(r?530:665)};return t.push(g),g};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const n=ye(322);for(let r=0;r<38;r++){const o=n(4900,11100),a=r<23?n(-.99,.99):n(1.05,5.3);e(r%2,o*Math.sin(a),o*n(-.665,.33),-o*Math.cos(a),n(-3,3),n(-.55,.55),n(-.7,.7),n(.56,1.38))}return t}function _a(t){const e=[];for(const n of t){if(n.p.length()>5600)continue;const r=(o,a,s,i,l,c)=>{const h=x(o,a,s).applyMatrix4(n.transform),d=x(i,l,c).multiplyScalar(n.scale);e.push({p:h,q:n.q,inverse:n.q.clone().invert(),radius:d,reach:Math.max(i,l,c)*n.scale})};if(n.side){r(0,0,30,318,105,368);for(const o of[-1,1])r(o*172,0,-113,123,78,368)}else r(0,0,-120,109,65,531),r(0,3,288,175,81,326),r(-62,80,267,58,112,158)}return e}const Lo=[[-31351,114938,65257],[-9880,13600,2160],[-9480,11650,1305],[-9220,10250,670],[-8960,9300,313],[-8740,8510,151],[-8490,7770,121],[-7340,7410,124],[-6040,7040,139],[-4800,6410,108],[-4150,5500,87],[-3340,4800,103],[-2120,4160,152],[-1550,3260,110],[-1420,2070,81],[-930,1120,96],[-515,220,109],[-620,-890,133],[-1580,-1690,124],[-2830,-2500,158],[-3660,-3150,194],[-4560,-3780,176],[-5650,-4510,180],[-6010,-5460,260],[-6520,-6110,465],[-7650,-7110,1040],[-9030,-8620,2080],[-12300,-11400,5150],[-17200,-16100,8950]],To=[...Lo[0],0,0,0,0,-.21,2.4071,-.1107,.93,1.13,-.28];To[1]+=at;const Qa=6400,{clamp:Ka,lerp:d0,smoothstep:Ya}=G;function Ht(){return{p:x(),right:x(),up:x(),forward:x(),h:0}}function $a(t){const e=Lo.map(([L,S,A])=>go(L,S+at,A)),n=e[0],r=e[1];e.splice(1,0,...[.13,.35,.6,.78,.91,.955,.976].map(L=>x().lerpVectors(n,r,L)));const o=new _().setFromRotationMatrix(new $().lookAt(n,r,x().subVectors(n,Tt))),a=n.clone().addScaledVector(x(0,0,-1).applyQuaternion(o),Qa),s=(L,S,A)=>x(L,S,A).applyQuaternion(o).add(a),i=s(-4400,-500,17800),l=new I0(e.at(-1),s(38300,40100,-151500),s(61200,60600,-144900),s(64300,33300,-122500)),c=new I0(l.v3,l.v3.clone().lerp(l.v2,-1),s(54e3,1100,-68e3),s(46e3,19500,-32200));e.push(...l.getPoints(14).slice(1),...c.getPoints(13).slice(1),s(36500,17200,3500),s(32e3,13e3,23e3),s(24e3,7900,33e3),s(11200,3800,37e3),s(3e3,1e3,32e3),s(0,0,25500),s(0,0,15600));const h=new ro(e,!0);h.arcLengthDivisions=16384;const d=h.getLength(),f=Math.ceil(d/10),p=d/f,g=o.clone().invert(),u=h.getSpacedPoints(f),m=u.map(L=>L.distanceTo(Tt)-Be),v=x().subVectors(Tt,a).applyQuaternion(g);for(const L of u)L.sub(a).applyQuaternion(g);const y=u.map((L,S)=>x().subVectors(u[Math.min(S+6,f)],u[Math.max(S-6,0)]).normalize()),w=x(),M=x(),k=P0(),b=[-1,1].map(L=>{const S=new Float32Array(f+1).fill(680);if(!t)return S;for(let A=0;A<=f;A++)if(!(m[A]>1600)){M.crossVectors(y[A],w.subVectors(u[A],v)).normalize();for(let D=116;D<=668;D+=12)if(w.copy(u[A]).addScaledVector(M,L*D).applyQuaternion(o).add(a),C0(w,k),k.height-Math.max(0,vo(t,k.x,k.y))<76){S[A]=Math.max(60,D-47);break}}for(let A=f;A>0;A--)S[A-1]=Math.min(S[A-1],S[A]+2.1);for(let A=0;A<f;A++)S[A+1]=Math.min(S[A+1],S[A]+1.6);return S});function T(L,S){const A=Ka(L%d/p,0,f),D=Math.min(f-1,Math.floor(A)),W=A-D;return S.h=d0(m[D],m[D+1],W),S.port=d0(b[0][D],b[0][D+1],W),S.starboard=d0(b[1][D],b[1][D+1],W),S.p.lerpVectors(u[D],u[D+1],W),S.forward.lerpVectors(y[D],y[D+1],W).normalize(),S.up.subVectors(S.p,v),S.right.crossVectors(S.forward,S.up).normalize(),S.up.crossVectors(S.right,S.forward),S}function E(L,S){return Zt(S)}const V=u.findIndex((L,S)=>S>0&&m[S]>1760&&m[S-1]<=1760)*p;return{rotation:o,inverse:g,origin:a,sample:T,speed:E,exit:V,finish:d,length:d,base:v,yard:i}}function Ga(){const t=Ao();for(const n of t){const r=Math.hypot(n.p.x,n.p.y),o=408+n.radius+Ya(-n.p.z,5800,10800)*470;r<o&&(n.p.x*=o/r,n.p.y*=o/r),n.p.z>2700&&(n.p.z=2700-(n.p.z-2700)*.76),n.transform.setPosition(n.p),n.inv.copy(n.transform).invert()}function e(n,r,o,a,s,i,l,c){const h=t[n];h.p.set(r,o,a),h.q.setFromEuler(new Jt(i,s,l,"YXZ")),h.radius*=c/h.scale,h.scale=c,h.transform.compose(h.p,h.q,x().setScalar(c)),h.inv.copy(h.transform).invert()}return e(0,447,-420,1480,-.1,-.022,.115,2.4),e(7,-735,538,-210,-.074,-.21,.23,1.76),e(1,1191,-228,-1660,1.85,.16,.26,1.42),e(3,-956,112,-2160,2.95,.1,-.53,1.46),e(4,-107,-602,-3630,.454,-.106,.054,2.1),e(18,1350,1330,1110,.52,.305,-.291,1.03),e(55,2635,1140,1350,-2.13,.14,-.39,.96),t}const{clamp:u0}=G,Te=x(),Y0=x(),$0=x(),J=x(),Je=x(),et=x(),Bt=x(),Ve=x(),de=x(),G0=new $,X0=new _,Z0=new _,p0=x(0,1,0),m0=x(0,0,-1),J0=3820,Vo=2190,eo=()=>({p:x(),velocity:x(),q:new _,hp:3}),to=()=>({live:!1,p:x(),velocity:x(),ttl:0}),oo=(t,e)=>Array.from({length:t},e);class Xa{constructor(e=Ao(),n=null,r=!0){this.obstruction=n,this.ships=e,this.zones=_a(e),this.pilot=eo(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=oo(368,to),this.blasts=oo(96,to),this.cooldowns=e.map((o,a)=>a%5*.113),this.beamIndex=this.blastIndex=0,this.rng=ye(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,r&&this.fireTeams()}fireTeams(){const e=this.rng,n=(r,o,a,s,i,l,c,h,d=0,f=48)=>{const g={id:this.wings.length,side:r,home:x(o,a,s),course:x(),members:[],retask:d,hold:d,enemy:null};this.wings.push(g);const u=x(i,l,c).normalize(),m=new _().setFromRotationMatrix(G0.lookAt(x(),u,p0));for(let v=0;v<6;v++){const y=eo(),w=Math.ceil(v/2),M=v%2?1:-1,k=x(M*f*w,w?e(-.52,.52)*f:0,w*f*e(.62,1.23));y.p.copy(k).applyQuaternion(m).add(g.home),y.velocity.copy(u).multiplyScalar(h),y.q.copy(m),Object.assign(y,{id:this.craft.length,slot:v,wing:g,off:k,side:r,speed:h,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:x(),avoid:x(),phase:e(0,ge)}),g.members.push(y),this.craft.push(y)}};n(0,-28,2,-44,.08,-.084,-1,119,1.7,36),n(0,36,9,-50,-.16,-.056,-1,103,1.31,31),n(1,1,0,-388,.009,.003,-1,113,4.1,52),n(1,251,-46,-427,-1,.216,.41,148,3,36),n(0,-461,-104,-795,1,.34,-.518,193,3.76),n(1,-370,29,-1103,.669,-.107,1,214,2.1),n(1,493,-383,-689,-.847,.46,.04,201,1.3),n(0,695,239,-1712,-1,-.25,.4,202,3.25),n(1,-24,-363,-1460,.48,.15,1,171,2.24),n(0,-116,137,-1293,-.41,-.336,1,171,1.7),n(1,704,163,-1420,-.86,-.44,.36,199,2.1),n(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),n(1,461,177,854,-.32,-.21,-1,180,3.75),n(0,-216,-343,750,.15,.36,-1,173,3.61);for(let r=14;r<28;r++){const o=e(0,ge),a=e(890,2710);n(r%2,a*Math.cos(o),e(-720,550),-970+a*Math.sin(o),-Math.cos(o),e(-.34,.34),-Math.sin(o),e(164,263),e(1,5),e(36,74))}n(1,-510,-602,-2025,.82,-.5,.11,218,4.2),n(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),n(1,820,902,-678,-1,-.39,-.2,210,2.74),n(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[r,o,a,s,i]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const l=this.craft[r];l.p.set(o,a,s),l.q.multiply(Z0.setFromAxisAngle(m0,i))}for(let r=0;r<68;r++){const o=this.craft[12+Math.floor(e(0,58))],a=this.craft[12+Math.floor(e(0,58))];if(o.side!==a.side){const s=this.pulse(o.p,o.side,a.p,o,!1),i=e(.1,.83)*Math.min(s.ttl,o.p.distanceTo(a.p)/1030);s.p.addScaledVector(s.velocity,i),s.age=i,s.ttl-=i}}for(const[r,o,a,s,i]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const l=this.burst(Ve.set(o,a,s).applyMatrix4(this.ships[r].transform),i);l.age=e(.06,.51)}}burst(e,n,r,o=0){const a=this.blasts[this.blastIndex++%this.blasts.length];return a.live=!0,a.p.copy(e),r?a.velocity.copy(r).multiplyScalar(.28):a.velocity.setScalar(0),a.size=n,a.kind=o,a.age=0,a.seed=this.rng(0,95),a.ttl=o?.32:n>39?this.rng(2.7,4.7):this.rng(1.01,2.12),a}pulse(e,n,r,o,a){const s=this.pulses[this.beamIndex++%this.pulses.length];s.live=!0,s.p.copy(e),s.owner=o,s.side=n,s.large=a,s.player=o===this.pilot,s.velocity.subVectors(r,e);const i=s.velocity.length(),l=a?1560:this.inheritMotion?s.player?J0:Vo:s.player?1610:1030;if(s.velocity.setLength(l),this.inheritMotion&&o.velocity&&s.velocity.add(o.velocity),s.ttl=a?i/l:this.inheritMotion?s.player?.74:1.04:s.player?1.25:1.67,s.blocked=!1,this.obstruction){const c=s.velocity.length(),h=this.obstruction(e,et.copy(s.velocity).normalize(),s.ttl*c,o.transform?92:0);h<s.ttl*c-.001&&(s.blocked=!0,s.ttl=h/c)}return s.age=0,s}task(e){const n=e.members.find(c=>!c.death);if(e.lead=n,!n)return;const r=this.rng;let o=1/0,a;for(const c of this.wings){if(e.side===c.side)continue;const h=c.members.find(f=>!f.death);if(!h)continue;const d=h.p.distanceToSquared(n.p)*r(.56,1.48);d<o&&(o=d,a=h)}const s=n.p.distanceToSquared(this.pilot.p)<4800**2,i=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const c=e.id%2?1:-1;e.course.set(c*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(i||r()<.43||!a){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const c=i&&s?438:1830;e.course.add(Ve.set(r(-c,c),r(-.56,.56)*c,r(-c,c))),s||e.course.lerp(Ve.set(0,0,-800),.6)}else e.enemy=a;e.retask=this.time+r(2.91,6.04)}steer(e,n){const r=e.wing,o=r.lead,a=this.time;if(e.death||!o)return;r.enemy&&!r.enemy.death?J.copy(r.enemy.p).addScaledVector(r.enemy.velocity,.41):J.copy(r.course),o!==e&&o.p.distanceToSquared(e.p)<740**2&&($0.copy(e.off).applyQuaternion(o.q).add(o.p).addScaledVector(o.velocity,.65),J.lerp($0,r.enemy?.67:.89));const i=r.id>=28,l=e.p.distanceToSquared(this.pilot.p)>(i?1150:3500)**2;l&&J.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&a>r.hold&&!l&&!i&&J.lerp(e.attack.p,o===e?.47:.26),J.x+=Math.sin(e.phase+a*.965)*51,J.y+=Math.cos(e.phase*.43+a*.76)*58,e.accel.subVectors(J,e.p).setLength(i?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(l?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const h of this.craft){if(h===e||h.death)continue;const d=e.p.distanceToSquared(h.p);d<2809&&e.avoid.addScaledVector(Ve.subVectors(e.p,h.p),Math.min(29,6520/(d+19))*(1-d/2809))}Je.copy(e.p).addScaledVector(e.velocity,.71);for(const h of this.zones){if(h.p.distanceToSquared(Je)>(h.reach+97)**2)continue;et.subVectors(Je,h.p).applyQuaternion(h.inverse),Ve.copy(h.radius).addScalar(82);const d=et.divide(Ve).length();d<1.46&&(et.divide(Ve).normalize().applyQuaternion(h.q),e.avoid.addScaledVector(et,u0(1.46-d,0,1)*860))}const c=this.pilot.p.distanceTo(e.p);c<54&&a>.29&&e.avoid.addScaledVector(et.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-c)),a<r.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,n){if(e.death){if(e.death-=n,e.death>0)return;e.death=0;let s=this.ships[e.side?1:0];for(let i=0;i<27;i++){const l=this.ships[i];l.side===e.side&&l.p.distanceToSquared(this.pilot.p)<s.p.distanceToSquared(this.pilot.p)&&(s=l)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(s.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const r=this.time;(this.tick+e.id)%6===0&&this.steer(e,n),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(Ve.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,n).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,n),Te.copy(e.velocity).normalize(),Y0.crossVectors(Te,p0).normalize();const o=u0(Y0.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(r*2+e.phase);if(e.bank+=(o-e.bank)*(1-Math.exp(-4.6*n)),X0.setFromRotationMatrix(G0.lookAt(Ve.setScalar(0),Te,p0)).multiply(Z0.setFromAxisAngle(m0,e.bank)),e.q.slerp(X0,1-Math.exp(-6*n)),r>=e.seek){let s=.21,i=null;for(const l of this.craft){if(l.side===e.side||l.death)continue;de.subVectors(l.p,e.p);const c=de.length();if(c>1360||c<23)continue;const h=Te.dot(de)/c-c*26e-5;h>s&&(i=l,s=h)}if(e.side&&!this.respawn&&r>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const l=Te.dot(de.subVectors(this.pilot.p,e.p).normalize());l>.68&&(l>s||e.id%9===4)&&(i=this.pilot)}e.attack=i,e.seek=r+this.rng(.34,.71)}const a=e.attack;if(a&&!a.death&&r>e.next){const s=a.p.distanceTo(e.p),i=a===this.pilot?29:19;J.copy(a.p).addScaledVector(a.velocity,s/1030),J.add(Ve.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(i)),Te.dot(de.subVectors(J,e.p).normalize())>.57&&this.pulse(e.p,e.side,J,e,!1),e.next=r+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let n=0;n<this.ships.length;n++){if(this.time<this.cooldowns[n])continue;const r=this.ships[n],o=this.ships[n>=16&&n<27?16+(n-16+1+Math.floor(e(0,5)))%11:(n+1+Math.floor(e(0,4))*2)%16];if(r.side===o.side){this.cooldowns[n]+=1;continue}const a=r.side?112:80,s=Je.set(e(-a,a),r.side?55:48,e(-280,280)).applyMatrix4(r.transform),i=this.craft[Math.floor(e(0,this.craft.length))];if(n<16&&r.side!==i.side&&!i.death&&i.p.distanceToSquared(s)<1800**2)this.pulse(s,r.side,J.copy(i.p).addScaledVector(i.velocity,.52),r,!1);else{const l=J.set(e(-77,77),o.side?55:48,e(-291,272)).applyMatrix4(o.transform);this.pulse(s,r.side,l,r,!0)}this.cooldowns[n]=this.time+(n<10?e(.51,1.49):n<27?e(1.27,2.48):e(3.3,5.8))}}select(e=null){const n=this.pilot;e?Te.copy(e.direction):Te.copy(m0).applyQuaternion(n.q);let r=this.inheritMotion?.99927:.9958,o=-2;this.target=this.threat=null;for(const a of this.craft){if(a.death||!a.side)continue;de.subVectors(a.p,n.p);const s=de.length(),i=e?Ve.subVectors(a.p,e.origin).normalize().dot(Te):de.dot(Te)/Math.max(.01,s),l=i-22e-5*s;l>o&&(this.threat=a,o=l);const c=i-s*(this.inheritMotion?9e-8:19e-7)+(a===this.lock?this.inheritMotion?48e-5:.0012:0);if(s<1760&&c>r){if(this.obstruction&&this.obstruction(n.p,et.copy(de).normalize(),s)<s-5)continue;r=c,this.target=a}}this.lock=this.target}release(e=null){const n=this.pilot;this.next=this.time+(this.inheritMotion?.172:.102);const r=this.fired++%2*2-1;Je.set(5.07*r,-.28,-2).applyQuaternion(n.q).add(n.p);const o=this.target;if(!o)J.copy(e?.origin??n.p).addScaledVector(Te,600);else{J.copy(o.p),de.copy(o.velocity),this.inheritMotion&&de.sub(n.velocity);for(let a=0;a<2;a++)J.copy(o.p).addScaledVector(de,Je.distanceTo(J)/(this.inheritMotion?J0:1610))}this.pulse(Je,0,J,n,!1),this.flash=.068}impact(e,n){if(e.live=!1,n===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const r=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,r-this.shield)),this.shield=Math.max(0,this.shield-r),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(n.p,48,n.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),n.hp-=e.player?1.23:this.inheritMotion?.18:1,n.hp>0){this.burst(e.p,8,n.velocity,1);return}n.death=this.rng(4,8),this.burst(n.p,26,n.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,n){const r=Math.min(e.ttl,n);if(e.age+=r,e.ttl-=n,e.p.addScaledVector(e.velocity,r),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let o=null,a=1/0;for(let s=e.side?-1:0;s<this.craft.length;s++){const i=s<0?this.pilot:this.craft[s];if(i.side===e.side||i.death||i.p.distanceToSquared(e.p)>120**2)continue;de.subVectors(e.p,i.p),Bt.subVectors(e.velocity,i.velocity);const l=u0(de.dot(Bt)/Math.max(.01,Bt.lengthSq()),0,r),c=e.player?this.inheritMotion?7.3:9.7:i===this.pilot?8:8.5;de.addScaledVector(Bt,-l).lengthSq()<c*c&&-l<a&&(a=-l,o=i)}o&&(e.p.addScaledVector(e.velocity,a),this.impact(e,o))}step(e,n,r=null){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const o of this.wings)(this.time>=o.retask||o.lead?.death)&&this.task(o);for(const o of this.craft)this.move(o,e);this.resolveSpacing?.(),this.barrage(),this.select(r),n&&!this.respawn&&this.time>=this.next&&this.release(r);for(const o of this.pulses)o.live&&this.travel(o,e);for(const o of this.blasts)o.live&&(o.age+=e,o.p.addScaledVector(o.velocity,e),o.age>=o.ttl&&(o.live=!1))}}const{sin:Q,cos:zt}=Math,{lerp:tt,smoothstep:Re,clamp:At}=G,Y=x(),g0=x(),ao=x(),v0=x(),io=x(),b0=x(),x0=new $,no=new _,Za=new _,Ja=x(0,0,-1),so=48;class ei extends Xa{constructor(e,n,r,o){super(n,o,!1),this.route=e,this.data=r.world.data,this.ground=P0(),this.column=e.sample(0,Ht()),this.pace=Zt(this.column.h),this.marker=e.sample(925,Ht()).p,this.preview=Ht(),this.offset=0,this.distance=0,this.lap=0,this.open=0,this.join(r),this.inheritMotion=!0,this.lead=632+77*Q(1.17),this.point=Ht(),this.rng=ye(958142),this.enemies=so*2,this.phase="ORBITAL PURSUIT",this.complete=!1,this.split=0;for(let a=0;a<5;a++){const s=+(a<2),i=s?so:a===2?6:10;for(let l=0;l<i;l++){const c=this.rng(0,ge),h=(l+this.rng(-.34,.34))/i,d={id:this.craft.length,group:a,side:s,slot:l,rank:h,phase:c,hp:3,death:0,p:x(),velocity:x(),q:new _,bank:0,dev:x(),dv:x(),avoid:x(),stream:x(),last:x(),sight:x(),depth:0,next:this.rng(.18,s?22:3.8),r:this.rng(.5,1.15)};this.craft.push(d),this.form(d,0),d.p.copy(d.stream),d.velocity.copy(this.point.forward).multiplyScalar(this.pace),d.q.setFromRotationMatrix(x0.lookAt(Y.setScalar(0),d.velocity,this.point.up))}}for(let a=0;a<14;a++){const s=n[a],i=this.burst(Y.set(this.rng(-100,100),54,this.rng(-212,180)).applyMatrix4(s.transform),this.rng(39,124));i.age=this.rng(.1,1.44)}for(let a=0;a<5;a++)this.resolveSpacing();this.select()}join(e){const{p:n,forward:r,up:o}=this.column;this.pilot.p.copy(n),this.pilot.velocity.copy(r).multiplyScalar(this.pace),this.pilot.q.setFromRotationMatrix(x0.lookAt(Y.setScalar(0),r,o)),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.spin.setScalar(0),e.vector.setScalar(0),e.boost=e.kick=e.bank=0,e.drifting=e.airbrake=!1,e.lever=1,e.throttle=.9,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}form(e,n){const{rank:r,group:o,slot:a,phase:s}=e,i=this.high??1,l=.62+.38*i;let c,h,d;if(e.side){const M=o===0?-1:1,k=this.open*(.49+.51*i),b=n-3.65*r,T=b*.51+o*.59,E=(a%4-1.5)/1.5,V=a*2.39996+o*1.1+b*.41+Q(b*.26+r*4),L=(.72+.28*Q(r*Math.PI))*e.r,S=this.lead+M*(48+i*42)*Q(.32*n+.88),A=Math.min(S-104,319+i*109);d=S+(1-2*r)*A+19*Q(s+b),d+=(1-r)*(265+k*1520)+41*k*Q(s+b*.35);const D=tt(.46,1.19,Re(d,65,705)),W=Q(T+.14)*102+Q(5.7*r-.67*b)*56,j=M*(158+78*zt(b*.62+o*.57)+this.split*235),le=131*zt(V)*L+E*73+29*Q(7*r+b*.53);c=D*(j*(1+k*.93)+W+le*(1+k*1.94)),h=D*(M*(73*Q(b*.62+.97)+24)+42*Q(T*1.36+2.4*r)+100*Q(V)*L+34*Q(s+.47*b)+this.split*M*97),h=h*(1+1.81*k)+D*(1-i)*(147+77*Q(V*.67+s))}else if(o===2){const M=a%2?1:-1,k=Math.floor(a/2),b=Re(Q(n*.43+a*1.78-1),.28,1)*Re(n,1,6);c=M*(26+k*27+9*Q(n*.81+k)+b*58),h=(k===2?-16:6)+Q(n*.93+a*2.1)*7+b*27,d=20+k*49+9*Q(n*.78+a*.35)+b*140}else{const M=o===3?-1:1,k=n-1.85*r+.6*o,b=1-Re(n,1,9);c=l*M*(134+70*zt(k*.55)+48*Q(4*r+k)+b*(220+120*r)+20*zt(s+k)),h=l*(M*(68*zt(k*.74)+88*b)+28*Q(s+k*.68)+26),d=130+this.lead*.37-240*r+65*Q(k*.67)+b*114}const f=this.route.sample(this.distance+d,this.point),p=Re(f.h,140,600),g=this.open,u=tt(238,350,p)+g*tt(226,509,p),m=tt(Math.min(81,f.h-65),241+g*432,p);h=h<0?m*Math.tanh(h/m):u*Math.tanh(h/u);const v=c<0?f.port:f.starboard,y=tt(400,v+i*750,g),w=y*.73;Math.abs(c)>w&&(c=Math.sign(c)*(w+Math.tanh((Math.abs(c)-w)/(y-w))*(y-w))),e.stream.copy(f.p).addScaledVector(f.right,c).addScaledVector(f.up,h)}separate(e){const n=e.avoid.setScalar(0);for(const o of this.craft){if(e===o||o.death)continue;const a=e.p.distanceToSquared(o.p);if(e.depth>o.depth&&(e.side||!o.side)){const i=e.sight.distanceToSquared(o.sight);if(i<.095*.095){const l=Math.sqrt(i),c=At(33/Math.max(100,o.depth),.042,.095);l<c&&n.addScaledVector(Y.subVectors(e.sight,o.sight),260*(1-l/c)/Math.max(.004,l))}}if(a>6724)continue;const s=Math.max(.01,Math.sqrt(a));if(s<54){Y.subVectors(e.p,o.p).divideScalar(s);const i=At(ao.subVectors(o.velocity,e.velocity).dot(Y),0,138);n.addScaledVector(Y,(54-s)*(8.1+.163*i))}e.group===o.group&&(n.addScaledVector(Y.subVectors(o.dv,e.dv),.33),n.addScaledVector(Y.subVectors(o.dev,e.dev),.41))}const r=e.p.distanceTo(this.pilot.p);r<28&&n.addScaledVector(Y.subVectors(e.p,this.pilot.p),460/Math.max(r,.1)-460/28),n.clampLength(0,412)}move(e,n){if(e.death)return;(this.tick+e.id)%5===0&&this.separate(e),this.form(e,this.time);const r=this.point;if(e.dv.addScaledVector(e.avoid,n).addScaledVector(e.dev,-5.5*n).multiplyScalar(Math.exp(-5.65*n)),e.dev.addScaledVector(e.dv,n).clampLength(0,32),io.copy(e.p),e.p.copy(e.stream).add(e.dev),r.h<4e3){const s=C0(Y.copy(e.p).applyQuaternion(this.route.rotation).add(this.route.origin),this.ground),i=vo(this.data,s.x,s.y),l=s.height-Math.max(0,i)-tt(29,51,Re(i,-6,14));l<40&&e.p.addScaledVector(Y.subVectors(e.p,this.route.base).normalize(),l<=-40?-l:(40-l)**2/160)}e.last.copy(e.velocity),e.velocity.subVectors(e.p,io).divideScalar(n),v0.copy(e.velocity).addScaledVector(r.forward,Math.max(0,165-this.pace)).normalize();const o=Y.subVectors(e.velocity,e.last).dot(r.right)/n,a=At(.008*o+.16*Q(1.72*this.time+e.phase),-1.26,1.26);e.bank+=(a-e.bank)*ce(4.6,n),no.setFromRotationMatrix(x0.lookAt(Y.setScalar(0),v0,r.up)).multiply(Za.setFromAxisAngle(Ja,e.bank)),e.q.slerp(no,ce(8.6,n)),this.time>e.next&&this.volley(e)}resolveSpacing(){for(const e of this.craft)if(!e.death)for(let n=-1;n<e.id;n++){const r=n<0?this.pilot:this.craft[n];if(r.death)continue;const o=e.p.distanceToSquared(r.p);if(o>=289)continue;const a=Math.sqrt(o);Y.subVectors(e.p,r.p).multiplyScalar((17-a)/Math.max(.01,a*(n<0?1:2))),e.p.add(Y),e.dev.add(Y),n>=0&&(r.p.sub(Y),r.dev.sub(Y))}}volley(e){if(e.next=this.time+(e.side?this.rng(17,31):this.rng(1.26,3.2)),e.side&&e.rank<.53)return;let n=null,r=1e6;if(e.side&&this.rng()<.24&&e.depth<1450)n=this.pilot;else for(const s of this.craft){if(e.side===s.side||s.death)continue;g0.subVectors(s.p,e.p);const i=g0.length();if(i<50||i>1350)continue;const l=g0.dot(v0)/i;if(!e.side&&l<.68)continue;const c=(i+(1-l)*390)*this.rng(.56,1.5);c<r&&(n=s,r=c)}if(!n)return;const o=e.p.distanceTo(n.p),a=e.side?22:27;b0.copy(n.p).addScaledVector(ao.subVectors(n.velocity,e.velocity),o/Vo),b0.add(Y.set(this.rng(-a,a),this.rng(-a,a),this.rng(-a,a))),this.pulse(e.p,e.side,b0,e,!1)}barrage(){this.distance<10500&&super.barrage()}impact(e,n){super.impact(e,n),n.side&&n.death&&this.enemies--}advance(e,n,r,o=null){if(this.complete)return;Na(e,n,r);const{route:a,pilot:s,column:i}=this;s.p.subVectors(e.position,a.origin).applyQuaternion(a.inverse),s.velocity.copy(e.velocity).applyQuaternion(a.inverse),s.q.copy(e.orientation).premultiply(a.inverse);const l=Zt(i.h);this.pace+=(l-this.pace)*ce(l<this.pace?2.78:2.21,n),this.distance+=this.pace*n,this.distance>=a.length&&(this.distance-=a.length,this.lap++),a.sample(this.distance,i);const c=i.h;this.high=Re(c,590,4600),this.open=Re(this.distance,15400,25900)*(1-Re(this.distance,a.length-24e3,a.length-4500)),this.offset=s.p.distanceTo(i.p),this.lead=tt(499,632,this.high)+77*Q(this.time*.76+1.17);const h=At(this.pace*1.38,645,2200);this.pullUp=e.clearance<1500&&e.downrate>72&&e.clearance<105+e.downrate*2.27,this.jet=e.jet;const d=At(Y.subVectors(s.p,i.p).dot(i.forward),-310,850);this.marker.copy(a.sample(this.distance+h+d,this.preview).p),this.split=Re(this.distance,a.exit-3100,a.exit)*(1-Re(this.distance,a.exit,a.exit+5200)),this.phase=this.distance>a.length-28e3?"STATION FLYBY":this.distance>a.exit?c<17300?"CLIMB OUT":"RETURN TO STATION":this.split>0?"BREAKAWAY":c<650?"CANYON RUN":c<5500?"LOW APPROACH":c<29800?"ATMOSPHERIC ENTRY":c>=39900?"ORBITAL PURSUIT":"TRANSFER BURN";for(const f of this.craft)f.death||(f.depth=f.sight.subVectors(f.p,this.pilot.p).length(),f.sight.multiplyScalar(1/Math.max(1,f.depth)));super.step(n,r.firing,o),this.complete=!this.enemies}}function ti(){const t=document.querySelector("#scope"),e=t.getContext("2d"),n=x(),r=x(),o=[];return(a,s,i)=>{if(t.hidden=!a,!a||t.parentElement.hidden)return;const l=innerWidth,c=innerHeight,h=Math.min(1.6,devicePixelRatio);(t.width!==Math.round(l*h)||t.height!==Math.round(c*h))&&(t.width=Math.round(l*h),t.height=Math.round(c*h)),e.setTransform(h,0,0,h,0,0),e.clearRect(0,0,l,c);const d=v=>{n.copy(v).applyMatrix4(s.matrixWorld).applyMatrix4(i.matrixWorldInverse);const y=n.z<-.2;return n.applyMatrix4(i.projectionMatrix),n.set((n.x+1)*l*.5,(1-n.y)*c*.5,n.z),y},f=a.pilot;if(a.damage>0){const v=e.createRadialGradient(l*.5,c*.5,0,l*.5,c*.5,l*.55);v.addColorStop(0,"#ec431000"),v.addColorStop(1,"rgba(255,68,15,"+a.damage*.52+")"),e.fillStyle=v,e.fillRect(0,0,l,c)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,o.length=0;for(const v of a.craft)!v.side||v.death||(v.range=f.p.distanceTo(v.p),v.range<1680&&d(v.p)&&n.x>21&&n.x<l-21&&n.y>52&&n.y<c-68&&(v.x=n.x,v.y=n.y,o.push(v)));o.sort((v,y)=>v===a.target?-1:y===a.target?1:v.range-y.range);for(let v=0;v<Math.min(o.length,3);v++){const y=o[v],w=y.x,M=y.y,k=Math.min(42,Math.max(10,c*9/(25+y.range)));e.beginPath(),y===a.target?(e.strokeStyle=e.fillStyle=a.hit>0?"#fff5ca":"#ffac74",e.moveTo(w,M-k),e.lineTo(w+k,M),e.lineTo(w,M+k),e.lineTo(w-k,M),e.closePath(),e.fillText(Math.round(y.range)+" M",w,M+k+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(w-4,M-k-4),e.lineTo(w,M-k),e.lineTo(w+4,M-k-4)),e.stroke()}if(d(a.marker)&&n.x>36&&n.x<l-36&&n.y>61&&n.y<c-70){const v=n.x,y=n.y;e.strokeStyle="#9de7f5db",e.lineWidth=1.65,e.beginPath();for(const w of[-1,1])e.moveTo(v+21*w,y-6),e.lineTo(v+14*w,y),e.lineTo(v+21*w,y+6);e.stroke()}else{r.copy(a.marker).applyMatrix4(s.matrixWorld).applyMatrix4(i.matrixWorldInverse);const v=Math.atan2(-r.y,r.x);e.save(),e.translate(l*.5+Math.cos(v)*Math.min(c*.46,l*.39),c*.5+Math.sin(v)*c*.32),e.rotate(v),e.strokeStyle="#acecfd",e.lineWidth=2.2,e.beginPath();for(let y=0;y<2;y++)e.moveTo(-9+y*8,-7),e.lineTo(-1+y*8,0),e.lineTo(-9+y*8,7);e.stroke(),e.restore()}const g=a.respawn?"RELAUNCH  "+Math.ceil(a.respawn):a.pullUp?"PULL UP":a.time-a.lastKill<.89?"INTERCEPT  +1":"";g&&(e.fillStyle="#ffe6b7",e.fillText(g,l/2,c*.18));const u=l<700?87:34,m=l/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",m,u+1),e.fillText("HULL",m,u+17);for(const[v,y]of[a.shield,f.hp].entries())e.fillStyle="#111922c0",e.fillRect(m+35,u-5+v*16,87,4),e.fillStyle=v===1?"#eee1c9":"#93d7f3",e.fillRect(m+35,u-5+v*16,y*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(a.eliminations).padStart(2,"0"),m+136,u+10)}}function Mi(t,e,n,r,o,a,s,i,l){const c=new Dt,h=x(),d=x(),f=new _,p=ti(),g=new Bo;let u,m,v,y,w,M,k=!1;function b(){if(w??=$a(a.world.data),ha(a,To),a.battle=!0,a.world.survey(a),h.copy(w.origin),c.quaternion.copy(w.rotation),!y){v=Ga();const L=a.light.clone().applyQuaternion(w.inverse);y=Da(c,e,n,r,o,v,L,i);const S=new $().makeRotationFromQuaternion(w.inverse);S.setPosition(x().subVectors(w.yard,h).applyQuaternion(w.inverse)),y.clearance.add(l,S),M=Ca(c,n.noise.value,v),t.add(c)}m=new ei(w,v,a,y.clearance.obstruction),u=null,k=!0,c.visible=!0,document.body.classList.add("battle")}function T(L,S){const A=m.fired,D=m.eliminations,W=m.damage;let j=null;u&&S.pointer&&(g.setFromCamera(S.pointer,u),j=g.ray,a.range<26e3&&j.origin.sub(a.position),j.origin.applyQuaternion(w.inverse).add(m.pilot.p),j.direction.applyQuaternion(w.inverse)),m.advance(a,L,S,j),y.clearance.bounds.distanceToPoint(m.pilot.p)<140&&(m.pilot.jolt=0,y.clearance.contact(m.pilot),m.pilot.jolt&&(a.jolt=Math.max(m.pilot.jolt,a.jolt)),m.toWorld(a)),m.fired!==A&&s.event("pulse"),D!==m.eliminations&&s.event("break"),m.damage>W&&(a.jolt=.55,s.event("impact"))}function E(L){if(!a.battle){k&&(k=c.visible=!1,document.body.classList.remove("battle"),n.shared.flashLight.value.w=n.shared.ionLight.value.w=0,n.shared.occlusion.value=1,p(null));return}if(c.position.subVectors(h,a.position),c.updateMatrixWorld(),y.clearance.bounds.distanceToPoint(m.pilot.p)<140){const S=m.pilot.p;d.copy(L.position).applyQuaternion(w.inverse).add(S),y.clearance.clip(S,d),L.position.subVectors(d,S).applyQuaternion(c.quaternion),L.updateMatrixWorld()}u=L,y.update(m,L),M(m),p(m,c,L)}function V(){return a.battle&&d.copy(a.up).applyQuaternion(f.copy(a.orientation).invert()),a.battle?{battle:{time:m.time,phase:m.phase,distance:m.distance,lap:m.lap,remaining:m.enemies,complete:m.complete,throttle:a.lever,drift:a.drifting,jet:a.jet,airbrake:a.airbrake,separation:m.offset,boost:a.boost,eliminations:m.eliminations,fired:m.fired,hits:m.streak,shield:m.shield,hull:m.pilot.hp,lost:m.lost,ships:v.length,fighters:m.craft.filter(L=>!L.death).length,bank:Math.atan2(d.x,d.y),tally:m.tally.slice()}}:{}}return{start:b,step:T,update:E,stats:V,get readout(){return m}}}export{vi as A,gi as B,mi as C,pi as D,ha as E,si as F,Wa as G,Tt as H,S0 as I,Pt as J,hi as K,ni as L,ri as M,fi as N,Ia as O,o0 as P,di as Q,ci as R,li as S,ge as T,yi as U,ga as V,wi as W,Mi as X,Be as a,P0 as b,oe as c,aa as d,Ye as e,dt as f,$t as g,Ct as h,Se as i,la as j,sa as k,C0 as l,W0 as m,ra as n,na as o,ca as p,at as q,ye as r,ce as s,vo as t,qt as u,x as v,De as w,bi as x,ui as y,xi as z};
