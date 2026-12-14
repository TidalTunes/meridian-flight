import{f as c0,C as Pe,M as _,cf as l0,cg as N,h as I0,i as Ht,az as Kt,k as wt,ch as to,g as Ro,u as Vo,ap as Eo,ar as Do,z as Mt,a as oo,aU as Co,P as f0,c5 as Gt,D as vt,ci as Ct,x as Po,ai as ao,L as d0,K as qt,av as h0,V as So,cj as Y,ck as j0,O as u0,d as q0,cl as U0,S as H0,cm as ko,cn as Pt,co as p0,cp as Yt,cq as $t,F as m0,H as O0,U as W0,aM as B0,cr as _0,bD as N0,bH as Q0,o as Ot,cs as jo,ct as K0}from"./three-core-BIjbzjfI.js";import"./three-renderer-Bm35c4Sw.js";import{M as G0}from"./spatial-index-DHWp5iJc.js";const ge=2*Math.PI,w=(t=0,e=0,n=0)=>new c0(t,e,n);function ye(t){return(e=0,n=1)=>(t=Math.imul(1664525,t)+1013904223>>>0,e+(n-e)*t/4294967296)}const co=new Map;function zo(t){return t.isColor?t:(co.has(t)||co.set(t,new Pe(t)),co.get(t))}const Ut=(t,e)=>zo(t).clone().multiplyScalar(e),Y0=w(1,1,1),$0=w(0,0,1),qo=t=>t.isQuaternion?t:new N().setFromEuler(new to(...t)),X0=w(),Z0=w(),Se=w(),Ke=w();class io{constructor(e=1,n=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new _,this.tile=e,this.rand=ye(n)}at(e,n,r,a,i){const s=this.m;this.m=s.clone().multiply(new _().compose(w(e,n,r),qo(a),Y0)),i(),this.m=s}face(e,n,r,a){const i=e[0],s=e[1],o=e[2],c=zo(n);Se.crossVectors(X0.subVectors(s,i),Z0.subVectors(o,i)).normalize();const l=Math.abs(Se.x),f=Math.abs(Se.y),d=Math.abs(Se.z),h=l>f&&l>d?"z":"x",g=f>l&&f>d?"z":"y";Se.transformDirection(this.m);const v=this.p.length/3,u=a?a[0]:this.rand(),m=a?a[1]:this.rand();for(let y=0;y<e.length;y++){const p=e[y];Ke.copy(p).applyMatrix4(this.m),this.p.push(Ke.x,Ke.y,Ke.z),this.n.push(Se.x,Se.y,Se.z),this.c.push(c.r,c.g,c.b),r?this.uv.push(...r[y]):this.uv.push(u+p[h]/this.tile,m+p[g]/this.tile),y>1&&this.idx.push(v,v+y-1,v+y)}}box(e,n,r,a,i,s,o,c){const l=e-a/2,f=e+a/2,d=n-i/2,h=n+i/2,g=r-s/2,v=r+s/2,u=w(l,d,g),m=w(f,d,g),y=w(l,h,g),p=w(f,h,g),x=w(l,d,v),M=w(f,d,v),S=w(l,h,v),b=w(f,h,v);if(c){const T=qo(c),R=w(e,n,r);for(const V of[u,m,y,p,x,M,S,b])V.sub(R).applyQuaternion(T).add(R)}this.blocks.push(this.p.length/3),this.face([u,y,p,m],o),this.face([x,M,b,S],o),this.face([S,b,p,y],o),this.face([u,m,M,x],o),this.face([u,x,S,y],o),this.face([m,p,b,M],o)}skin(e,n,r=!0){const a=e[0].length,i=Array.from({length:a},()=>[this.rand(),this.rand()]);for(let s=1;s<e.length;s++){const o=e[s],c=e[s-1];for(let l=0;l<a;l++){const f=(l+1)%a;this.face([c[l],c[f],o[f],o[l]],typeof n=="function"?n(s-1,l):n,null,i[l])}}r&&(this.face([...e[0]].reverse(),typeof n=="function"?n(0,-1):n),this.face(e.at(-1),typeof n=="function"?n(e.length-2,-1):n))}hull(e,n,r=!0){this.skin(e.map(([a,i,s,o,c=.28,l=0])=>{const f=Math.min((o-s)*.42,i*c),d=i*(1-c);return[w(l+i,s+f,a),w(l+i,o-f,a),w(l+d,o,a),w(l-d,o,a),w(l-i,o-f,a),w(l-i,s+f,a),w(l-d,s,a),w(l+d,s,a)]}),n,r)}surface(e,n,r=!0,a=!0,i=.64,s){const o=e[0].length,c=a?o:o-1,l=this.rand(),f=this.rand(),d=[],h=e.map((u,m)=>{let y=0;const p=[];for(let x=0;x<=c;x++){const M=u[x%o];x&&(y+=M.distanceTo(u[x-1]));const S=m?d[m-1][x][1]+M.distanceTo(e[m-1][x%o])/this.tile:f;p.push(s?s(m,x):[l+y/this.tile,S])}return d.push(p),u.map((x,M)=>{const S=u[(M+1)%o],b=u[(M+o-1)%o];return!a&&M===0?S.clone().sub(x).normalize():!a&&M===o-1?x.clone().sub(b).normalize():S.clone().sub(x).normalize().add(x.clone().sub(b).normalize()).normalize()})}),g=e.slice(1).map((u,m)=>u.map((y,p)=>y.clone().sub(e[m][p]).normalize())),v=(u,m,y,p)=>{const x=m%o,M=g[y][x],S=g[2*u-y-1]?.[x],b=S&&M.dot(S)>i?M.clone().add(S):M;return Se.crossVectors(h[u][x],b).transformDirection(this.m),Ke.copy(e[u][x]).applyMatrix4(this.m),this.p.push(Ke.x,Ke.y,Ke.z),this.n.push(Se.x,Se.y,Se.z),this.c.push(p.r,p.g,p.b),this.uv.push(...d[u][m]),this.p.length/3-1};for(let u=0;u<e.length-1;u++){let m,y,p;for(let x=0;x<c;x++){const M=typeof n=="function"?n(u,x):n;if(M===null){p=null;continue}const S=zo(M);p!==S&&(m=v(u,x,u,S),y=v(u+1,x,u,S));const b=v(u,x+1,u,S),T=v(u+1,x+1,u,S);this.idx.push(m,b,T,m,T,y),p=S,m=b,y=T}}r&&a&&(this.face(e[0].slice().reverse(),typeof n=="function"?n(0,-1):n),this.face(e.at(-1),typeof n=="function"?n(e.length-2,-1):n))}fair(e,n,r=.64,a=24,i=2,s=!0){const o=e.map(([h,g,v,u,m,y=0])=>[h,g,v,u,y]),c=h=>Math.sign(h)*Math.pow(Math.abs(h)<1e-8?0:Math.abs(h),r),l=(h,g)=>(o[h+1][g]-o[h][g])/(o[h+1][0]-o[h][0]),f=(h,g)=>{if(h===0)return l(0,g);if(h===o.length-1)return l(h-1,g);const v=l(h-1,g),u=l(h,g);return v*u>0?2*v*u/(v+u):0},d=[];for(let h=0;h<o.length-1;h++){const g=o[h],v=o[h+1];for(let u=0;u<i+(h===o.length-2?1:0);u++){const m=u/i,y=m*m*(3-2*m),p=m*(1-m)*(v[0]-g[0]),[x,M,S,b,T]=g.map((R,V)=>R+(v[V]-R)*y+p*((1-m)*f(h,V)-m*f(h+1,V)));d.push(Array.from({length:a},(R,V)=>{const L=ge*V/a;return w(T+M*c(Math.cos(L)),(S+b+(b-S)*c(Math.sin(L)))*.5,x)}))}}this.surface(d,typeof n=="function"?(h,g)=>n(Math.floor(h/i),g<0?-1:Math.round((g+.5)*8/a)%8):n,s)}barrel(e,n,r,a,i=32,s=!1){this.surface(r.map(([o,c,l=c])=>Array.from({length:i},(f,d)=>{const h=ge*d/i;return w(e+c*Math.cos(h),n+l*Math.sin(h),o)})),a,s,!0,.9)}hose(e,n,r,a=6,i=e.length*2){const s=new l0(e.map(l=>w(...l))),o=s.computeFrenetFrames(i,!1),c=s.getSpacedPoints(i).map((l,f)=>Array.from({length:a},(d,h)=>{const g=ge*h/a;return l.clone().addScaledVector(o.normals[f],n*Math.cos(g)).addScaledVector(o.binormals[f],n*Math.sin(g))}));this.surface(c,r,!1)}lathe(e,n,r,a,i=16,s=!0){this.skin(r.map(([o,c,l=c])=>Array.from({length:i},(f,d)=>{const h=(d+.5)*ge/i;return w(e+c*Math.cos(h),n+l*Math.sin(h),o)})),a,s)}tube(e,n,r,a,i,s,o=12,c){c?this.at(e,n,r,c,()=>this.lathe(0,0,[[-i/2,a],[i/2,a]],s,o)):this.lathe(e,n,[[r-i/2,a],[r+i/2,a]],s,o)}beam(e,n,r,a,i=r,s=4){const o=w(...e),c=w(...n),l=o.clone().lerp(c,.5),f=o.distanceTo(c),d=new N().setFromUnitVectors($0,c.sub(o).normalize());this.at(...l.toArray(),d,()=>{s===4?this.box(0,0,0,r,i,f,a):this.tube(0,0,0,r/2,f,a,s)})}plate(e,n,r,a,i=0){let s=0,o=0,c=0;for(let f=0;f<e.length;f++){const[d,h]=e[f],[g,v]=e[(f+1)%e.length];s+=d,o+=h,c+=d*v-h*g}s/=e.length,o/=e.length,c>0&&(e=e.slice().reverse());const l=(f,d=0)=>e.map(([h,g])=>w(h+(s-h)*d,f,g+(o-g)*d));i?this.skin([l(n,i),l(n+(r-n)*.28),l(r-(r-n)*.28),l(r,i)],a):this.skin([l(n),l(r)],a)}coat(e,n=1){const r=this.p.length/3;e(),this.coatings??=[],this.coatings.push([r,this.p.length/3,n])}mesh(e,n,r=!0){if(!this.idx.length)return;const a=new I0;if(a.setAttribute("position",new Ht(this.p,3)),n.userData.unlit||a.setAttribute("normal",new Ht(this.n,3)),a.setAttribute("color",new Ht(this.c,3)),this.coatings){const s=new Uint8Array(this.p.length/3);for(const[o,c,l]of this.coatings)s.fill(Math.round(l*255),o,c);a.setAttribute("coating",new Kt(s,1,!0))}if(n.userData.unlit||a.setAttribute("uv",new Ht(this.uv,2)),this.blocks.length&&n.isShaderMaterial){const s=new Float32Array(4*this.p.length/3),o=(c,l)=>.5*w().fromArray(this.p,3*c).distanceTo(w().fromArray(this.p,3*l));for(const c of this.blocks)for(let l=c;l<c+24;l+=4){const f=o(l,l+1),d=o(l,l+3),h=Math.max(1e-4,Math.min(f*.36,d*.36,.0035*this.tile)),g=f/h,v=d/h;s.set([-g,-v,g,v,g,-v,g,v,g,v,g,v,-g,v,g,v],l*4)}a.setAttribute("seams",new Kt(s,4))}a.setIndex(this.idx);const i=new wt(a,n);return i.castShadow=r,a.computeBoundingSphere(),e.add(i),i}}function hi(...t){return(e,n,r,a,i)=>{const s=o=>o===t.length?i():t[o].at(e,n,r,a,()=>s(o+1));s(0)}}const ot={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function J0(t){const e=w(-.287,1.578,-3.193),n={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new _},readingClip:{value:new _},readingDepth:{value:null}};function r(i,s,o){const l=new Ro(1280,1280,Vo);l.compareFunction=t?Eo:Do,l.minFilter=l.magFilter=Mt;const f=new oo(1280,1280,{depthTexture:l,format:Co}),d=new f0(105,1,.09,2.32);d.position.copy(e),d.lookAt(0,.893,-3.934),d.updateMatrixWorld();const h=new Gt({colorWrite:!1,side:vt}),g=new Ct;for(const u of[...s,o])g.add(new wt(u.geometry,h));const v=i.getRenderTarget();i.setRenderTarget(f),i.clear(),i.render(g,d),i.setRenderTarget(v),n.readingClip.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),n.readingDepth.value=l,h.dispose()}function a(i,s){n.reading.value=s,i.updateMatrix(),n.seatFromWorld.value.copy(i.matrix).invert()}return{prepare:r,follow:a,uniforms:n}}const ea=`
  uniform mat4 readingClip,seatFromWorld;
  uniform vec3 bulb;
  uniform float reading;
  uniform sampler2DShadow readingDepth;
`,ta=`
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
`;function oa(){const t=document.createElement("canvas"),e=1024,n=ye(29471);t.width=t.height=e;const r=t.getContext("2d"),a=(f,d,h,g,v,u,m=130,y=0)=>{if(r.fillStyle="rgb("+v+","+u+","+m+")",!y)return r.fillRect(f,d,h,g);r.beginPath(),r.roundRect(f,d,h,g,y),r.fill()},i=(f,d)=>{a(f-3,d-3,6,6,54,68,145,3),a(f-2,d-2,4,4,112,199,94,2),a(f-1,d-1,2,2,88,71,188,1)},s=(f,d,h,g)=>{a(f-1,d-2,h+2,g+4,87,107,112,5),a(f,d,h,g,111,201,140,4),a(f+2,d+2,h-4,g-4,132,241,91,3)};a(0,0,e,e,36,21,179);for(let f=0;f<2;f++)for(let d=0;d<4;d++){const h=d*256,g=f*512;a(h+1,g+2,254,508,60,136,119,3),a(h+3,g+5,250,502,91,203,102,6);const v=Math.floor(n(101,173));for(let u=0;u<2;u++)a(h+12+u*111,g+20,107,468,92,Math.floor(n(170,211)),v,6);s(h+117,g+19,9,473),s(h+14,g+16,9,479),s(h+217,g+16,9,474);for(const u of[48,98,391,462])s(h+12,g+u,214,10);a(h+229,g+8,19,490,82,174,152,4);for(let u=14;u<502;u+=36)for(let m of[8,239])i(h+m,g+u);for(let u=22;u<220;u+=28)for(let m of[10,502])i(h+u,g+m);(d+f)%3!==2&&(a(h+46,g+65,57,21,63,21,185,2),a(h+49,g+67,51,15,67,59,127),a(h+52,g+70,44,3,65,146));for(let u=0;u<4;u++){const m=h+(u%2?205:38),y=g+(u>1?373:134);a(m-5,y-5,10,10,65,27,115,5),i(m,y)}if(d===2||f===0)for(let u=0;u<13;u++)a(h+41+5*u,g+411,3,n(7,23),89,65,154)}const o=r.getImageData(0,0,e,e).data,c=new Uint8ClampedArray(o.length);for(let f=0;f<e;f++)for(let d=0;d<e;d++){const h=4*(d+e*f),g=o[4*((d+1023)%e+e*f)]-o[4*((d+1)%e+e*f)],v=o[4*(d+e*((f+1023)%e))]-o[4*(d+e*((f+1)%e))];c[h]=128+g*1.93,c[h+1]=128+v*1.93,c[h+2]=o[h+1],c[h+3]=o[h+2]+.63*(Math.abs(g)+Math.abs(v))}const l=new Po(new Uint8Array(c.buffer),e,e);return l.generateMipmaps=!0,l.wrapS=l.wrapT=ao,l.minFilter=d0,l.magFilter=Mt,l.anisotropy=4,l.needsUpdate=!0,l}function ui(t,e,n,r,a,i,s=16){const o=s*5,c=Array.from({length:2*i+1},(f,d)=>{const h=n+(r-n)*d/(2*i);return Array.from({length:o},(g,v)=>{const u=v*ge/o,m=e+.009*(d%2)-.005*(v%5===0);return w(Math.cos(u)*m,Math.sin(u)*m,h)})}),l=Array.from({length:i*s},(f,d)=>Ut(a,.952+.065*Math.cos(152*d)));t.surface(c,(f,d)=>l[Math.floor(f/2)*s+Math.floor(d/5)],!1,!0,.64,(f,d)=>[d/20,f/4])}function pi(t,e,n,r,a,i,s=!1,o=1){const c=new Pe(o,s?1:0,e*.819),l=40,f=(h,g)=>{const v=[],u=[];for(let m=0;m<l;m++){const y=Math.cos(ge*m/l)*h,p=Math.sin(ge*m/l)*h;u.push(w(e+a*y,n+a*p,r-i*g)),v.push([y,p])}return{points:u,uv:v}};let d=f(1,0);for(const[h,g]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const v=f(h,g);for(let u=0;u<l;u++){const m=(u+1)%l;t.face([d.points[u],d.points[m],v.points[m],v.points[u]],c,[d.uv[u],d.uv[m],v.uv[m],v.uv[u]])}d=v}t.face(d.points,c,d.uv)}function aa(t,e){return new qt({uniforms:{noise:{value:t},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const Oe=w(.236,.204,-1).normalize(),Ft=w(.27,-.7,-.66).normalize(),Ao=Oe.dot(Ft)+.014;function g0(t,e){const n=new Po(t,e,e);return n.wrapS=n.wrapT=ao,n.generateMipmaps=!0,n.minFilter=j0,n.magFilter=Mt,n.needsUpdate=!0,n}function mi(){const t=ye(1649),e=512,n=new Uint8Array(e*e*4);for(let r=0;r<4;r++){let a=1,i=0;const s=new Float32Array(e*e);for(let o=r===3?64:8;o<=e;o*=2){const c=Float32Array.from({length:o*o},()=>t());for(let l=0,f=0;l<e;l++){const d=l*o/e,h=Math.floor(d),g=(h+1)%o*o,v=d-h,u=v*v*(3-2*v);for(let m=0;m<e;m++,f++){const y=m*o/e,p=Math.floor(y),x=(p+1)%o,M=y-p,S=M*M*(3-2*M);s[f]+=a*((1-u)*(c[p+h*o]*(1-S)+c[x+h*o]*S)+u*(c[p+g]*(1-S)+c[x+g]*S))}}i+=a,a*=r===3?.91:.62}for(let o=0;o<s.length;o++)n[4*o+r]=Math.min(255,Math.max(0,128+400*(s[o]/i-.5)))}return g0(n,e)}function ia(){const e=document.createElement("canvas");e.width=e.height=1536;const n=e.getContext("2d",{willReadFrequently:!0}),r=ye(901);function a(l,f,d,h,g){n.fillStyle="rgb("+g+","+g+","+g+")",n.fillRect(l,f,d,h)}a(0,0,1536,1536,52);function i(l,f,d,h){if(d>335||h>390||d*h>36e3||d*h>13e3&&r()<.33){if(d>h*r(.7,1.3)){let v=Math.floor(d*r(.33,.67));i(l,f,v,h),i(l+v,f,d-v,h)}else{let v=Math.floor(h*r(.32,.66));i(l,f,d,v),i(l,f+v,d,h-v)}return}const g=r(171,234);if(a(l+2,f+2,d-3,h-3,247),a(l+3,f+3,d-4,h-4,g),r()<.55){const v=r()>.5?5:d-7;for(let u=7;u<h-4;u+=r(16,37))a(l+v,f+u,2,3,78),a(l+v,f+u+2,2,1,255)}if(r()<.27&&h>64&&d>47){let v=l+r(7,d-41),u=f+r(8,h-49);if(a(v,u,32,41,106),a(v+2,u+2,28,37,g),r()<.56)for(let m=4;m<36;m+=4)a(v+4,u+m,24,2,41);else a(v+4,u+5,14,3,75),a(v+4,u+10,6,2,84)}if(r()<.44){let v=l+r(4,d-20),u=f+r(4,h-23);a(v,u,13,4,60);for(let m=0;m<5;m++)a(v,u+7+m*2,r(6,18),.8,90)}for(let v=0;v<6;v++)a(l+r(4,d-5),f+r(5,h-5),r(.5,4),r(4,22),g*r(.8,1.1))}i(0,0,1536,1536);for(let l=0;l<6200;l++){const f=r(0,1536),d=r(0,1536),h=r(1,36);n.strokeStyle=r()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",n.lineWidth=r(.45,1.4),n.beginPath(),n.moveTo(f,d),n.lineTo(f+r(-.32,.32)*h,d+h),n.stroke()}const s=n.getImageData(0,0,1536,1536).data,o=new Uint8Array(s.length);for(let l=0,f=0;l<1536;l++)for(let d=0;d<1536;d++,f+=4){const h=s[f],g=r(-1,1),v=s[d>0?f-4:f+4*1536-4]-s[d<1535?f+4:f-4*1536+4],u=s[l>0?f-4*1536:f+s.length-4*1536]-s[l<1535?f+4*1536:f-s.length+4*1536];o[f]=128+v*.337+g*4.5,o[f+1]=128+u*.337+g*4.5,o[f+2]=Math.min(255,Math.max(0,h+g*19)),o[f+3]=Math.min(255,(Math.abs(v)+Math.abs(u))*r(.08,1.15)+(r()<.007?173:0))}const c=g0(o,1536);return c.anisotropy=4,c}function Ge(t,e,n,r){const a=new Ro(t,t,Vo);a.compareFunction=r?Eo:Do,a.minFilter=a.magFilter=Mt;const i=new oo(t,t,{depthTexture:a,format:Co}),s=new u0(-e,e,e,-e,.1,n),o=new _,c=new Gt({colorWrite:!1,side:q0});function l(f,d,h,g=Oe){s.position.copy(h).addScaledVector(g,n*.5),s.lookAt(h),s.updateMatrixWorld();const v=[];d.traverseVisible(u=>{!u.isMesh&&!u.isPoints&&!u.isSprite||(v.push([u,u.material]),u.castShadow?u.material=c:u.visible=!1)}),f.setRenderTarget(i),f.clear(),f.render(d,s),o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),f.setRenderTarget(null);for(const[u,m]of v)u.visible=!0,u.material=m}return{map:a,matrix:o,draw:l}}const v0=`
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
`,na=`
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
`,sa=`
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
  ${ea}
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
      ${ta}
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
`;function gi(t,e=4096,n=!1,r,a){const i=Ge(2048,87,390,n),s=Ge(1792,12.8,365,n),o=Ge(e,2330,10500,n),c=Ge(1024,11.5,44,n),l=Ge(1024,1.45,28,n),f={value:l.map},d={value:l.matrix},h=w(),g=new N,v=Ge(512,11.5,44,n),u=w(-283,229,-401),m=w(),y=new N,p=new N,x=(A,D,se)=>{D.updateMatrix(),k.shipAxes.value.setFromMatrix4(D.matrix);const Z=D.position,Le=($,Me,St,so)=>{const kt=D.quaternion;if(!$.offset||$.interior!==se||St.angleTo(kt)>so||$.light.dot(Me)<.99997)$.interior=se,$===l&&h.set(0,1.165,-3.48).applyQuaternion(kt).add(Z),$.draw(A,D,$===l?h:Z,Me),$.offset??=new _,$.offset.copy($.matrix).multiply(new _().makeTranslation(Z.x,Z.y,Z.z)),St.copy(kt),$.light=Me.clone();else{$.matrix.copy($.offset);const dt=$.matrix.elements;for(let Qe=0;Qe<3;Qe++)dt[12+Qe]-=dt[Qe]*Z.x+dt[Qe+4]*Z.y+dt[Qe+8]*Z.z}};Le(c,Oe,y,.0014),se&&Le(l,Oe,g,85e-5),f.value=se?l.map:c.map,d.value=se?l.matrix:c.matrix,m.subVectors(u,Z).sub(k.origin.value),m.lengthSq()<126e4&&Le(v,m.normalize(),p,.0031)};for(const A of[r,a])A.wrapS=A.wrapT=ao,A.anisotropy=4;const M=ia(),S={value:null},b={value:w()},T={value:w()},R={value:Ft.clone()},V={value:1},L=J0(n),k={...L.uniforms,flashLight:{value:new So(0,0,0,0)},ionLight:{value:new So(0,0,0,0)},occlusion:{value:1},origin:{value:w()},solarTint:{value:w(1,1,1)},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new h0},airborne:{value:0},patina:{value:r},alloy:{value:a},workbench:{value:s.map},benchProj:{value:s.matrix},platform:{value:i.map},platformProj:{value:i.matrix},passage:T,yardSunlight:V,power:b,probe:S,sun:{value:Oe},planet:R,dockLamp:{value:u},lampMap:{value:v.map},lampProj:{value:v.matrix},noise:{value:t},plate:{value:M},distant:{value:o.map},yardProj:{value:o.matrix},localMap:{value:c.map},heroProj:{value:c.matrix}};function z(A,D,se,Z=!1,Le=null){const $={};Z&&($.HERO=1),Le&&($.EMBLEM=1);const Me=new qt({uniforms:{...k,visibility:{value:1},rough:{value:A},metal:{value:D},pattern:{value:se},insignia:{value:Le}},vertexShader:na,fragmentShader:sa,vertexColors:!0,defines:$,polygonOffset:!!Le,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return Me.defaultAttributeValues.aperture=[.5,1,.5,.37],Me.defaultAttributeValues.cover=[0],Me.defaultAttributeValues.coating=[0],Me.defaultAttributeValues.electric=[0,0,0],Me.defaultAttributeValues.seams=[0,0,0,0],Me}const E=z(.234,.56,.118),j=z(.372,.343,.177);E.defines.CELLS=j.defines.FOIL=1;const U=z(.241,.932,0);U.defines.SHIELDS=1,U.uniforms.pressed={value:oa()},U.uniforms.labEnvironment={value:null},U.uniforms.reflected={value:0};const ne=z(.51,.45,.11,!0),C=z(.68,.16,.07,!0),I=z(.792,.015,0,!0);I.defines.FABRIC=1;function Q(A){return A.defines.CABIN=1,A.uniforms.localMap=f,A.uniforms.heroProj=d,A}for(const A of[I,ne,C])Q(A);const O=Q(z(.44,.1,0,!0));O.defines.HELMET=1;const K=Q(z(.49,.21,0,!0));K.defines.SWITCHGEAR=1;function je(A,D){const Z=new Ro(2688,896,Vo);Z.compareFunction=n?Eo:Do,Z.minFilter=Z.magFilter=Mt;const Le=new oo(896*3,896,{depthTexture:Z,format:Co}),$=[w(-.744,1.371,-3.711),w(.458,1.17,-3.382),w(.668,1.007,-2.881)],Me=[w(-.67,.905,-3.32),w(.664,.905,-3.323),w(.67,.905,-3.029)],St=new Gt({colorWrite:!1,side:vt}),so=new wt(D.geometry,St),kt=A.getRenderTarget(),dt=A.autoClear;A.autoClear=!1,A.setRenderTarget(Le),A.clear();const Qe=$.map((F0,ro)=>{const Ye=new f0([73,91,106][ro],1,.046,.98);return Ye.position.copy(F0),Ye.up.set(0,0,-1),Ye.lookAt(Me[ro]),Ye.updateMatrixWorld(),Le.viewport.set(896*ro,0,896,896),A.setRenderTarget(Le),A.render(so,Ye),new _().multiplyMatrices(Ye.projectionMatrix,Ye.matrixWorldInverse)});St.dispose(),A.autoClear=dt,A.setRenderTarget(kt),Object.assign(K.uniforms,{rackDepth:{value:Z},emitters:{value:$},shade:{value:Qe}})}const we=z(.126,0,0,!0);we.uniforms.pitting={value:null},we.defines.ACRYLIC=1,we.transparent=!0,we.depthWrite=!1,we.premultipliedAlpha=!0;const F=z(.16,.45,0,!0);F.uniforms.cabinFrame={value:new _},F.uniforms.surround={value:null},F.uniforms.scuffs={value:null},F.defines.VISOR=1;const P=z(.344,.694,.61,!0);P.defines.BELL=1;const pe=new Gt({vertexColors:!0,side:vt});return pe.userData.unlit=!0,{setMeter(A){k.skyBeam.value=A},setAir(A){const D=A.battle?1-Y.smoothstep(Oe.dot(A.up),.23,.618):0;k.solarTint.value.set(1+.18*D,1-.165*D,1-.46*D),k.airborne.value=1-Y.smoothstep(A.altitude,17400,24500),A.range>=26e3?k.origin.value.copy(A.position):k.origin.value.setScalar(0),R.value.copy(A.up).negate(),V.value=Y.smoothstep(Ao-Oe.dot(Ft),-.006,.006);const se=Oe.dot(A.up)+Math.sqrt(1-1/(1+A.altitude/500658)**2);T.value.set(A.range>=26e3?1:0,Y.smoothstep(se,-.023,.009),A.heat)},setProbe:(A,D)=>{k.skyDiffuse.value=D,S.value=A},yard:o,lab:i,bench:s,probe:S,noise:k.noise,shared:k,project:x,cells:E,shields:U,foil:j,deck:C,inserts:K,railLight:je,reading:L,trim:ne,helmet:O,suit:I,bell:P,power:b,arc:aa(t,b),lights:pe,hull:z(.46,.42,1),rail:z(.43,.58,.64),enamel:z(.4,.32,1,!0),iron:z(.36,.68,.76,!0),rubber:z(.62,.18,.29,!0),glass:we,visor:F,label:(A,D)=>z(.56,.2,0,D,A)}}function vi(t,e,n){const r=document.createElement("canvas");r.width=t,r.height=e;const a=r.getContext("2d");n(a,t,e);const i=new U0(r);return i.anisotropy=4,i.colorSpace=H0,i}function bi(t,e,n,r,a,i,s,o=!1){const c=new io,l=w(...n),f=w(...r).multiplyScalar(.5),d=w(...a).multiplyScalar(.5),h=(g,v)=>l.clone().addScaledVector(f,g).addScaledVector(d,v);c.face([h(-1,-1),h(1,-1),h(1,1),h(-1,1)],s,[[0,0],[1,0],[1,1],[0,1]]),c.mesh(t,e.label(i,o),!1)}const Xt=98304,Ne=Xt*16/Math.PI,ra=Ne*(1/Math.sqrt(1-Ao*Ao)-1),Rt=Ft.clone().multiplyScalar(Ne+ra),bt=Ft.clone().negate(),Zt=Oe.clone().projectOnPlane(bt).normalize().applyAxisAngle(bt,.117),b0=w().crossVectors(Zt,bt),Ce=4096,It=3072,ze={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},ht={west:-45800,north:471500,step:10,blend:320},{clamp:ca}=Y,qe=(t,e,n)=>Y.smoothstep(n,t,e),We=Math.sin,lt=Math.cos,Uo=Math.PI/Xt;function xi(t){const e=new Int16Array(t),n=Ce*It,r=ze.width*ze.height;if(e.length!==n+2*r)throw Error("Incomplete planet relief");for(let a=n;a<e.length;a+=r)for(let i=a+Ce;i<a+r;i++)e[i]+=e[i-Ce];for(let a=0;a<It+2*ze.height;a++){let i=0;for(let s=a*Ce;s<(a+1)*Ce;s++)e[s]=i+=e[s]}return e}function Fo(){return{up:w(),right:w(),ahead:w(),x:0,y:0,height:0}}function Io(t,e){const{up:n,right:r,ahead:a}=e;n.subVectors(t,Rt);const i=n.length();e.height=i-Ne,n.multiplyScalar(1/i);const s=Math.atan2(n.dot(Zt),n.dot(bt));return e.x=Ne*Math.asin(ca(n.dot(b0),-1,1)),e.y=Ne*s,a.copy(Zt).multiplyScalar(lt(s)).addScaledVector(bt,-We(s)),r.crossVectors(a,n),e}function x0(t,e,n,r=w()){const a=t/Ne,i=e/Ne;return r.copy(bt).multiplyScalar(lt(i)*lt(a)).addScaledVector(Zt,We(i)*lt(a)).addScaledVector(b0,We(a)).multiplyScalar(n+Ne).add(Rt)}const la=-2e3,fa=2e4,da=0,ha=0,Ho=-.0275,ua=.387;function Oo(t){return 1-Math.abs(t-2*Math.floor(t*.5)-1)}function Nt(t,e,n){const r=Math.min(Ce-2,Math.floor(e)),a=Math.floor(n),i=e-r,s=n-a,o=r+a*Ce,c=t[o]+(t[o+1]-t[o])*i,l=t[o+Ce]+(t[o+Ce+1]-t[o+Ce])*i;return c+(l-c)*s}function Wo(t,e,n){const r=(e-ze.origin[0])*ze.scale[0],a=(n-ze.origin[1])*ze.scale[1],i=Math.min(r,a,ze.width-1-r,ze.height-1-a);if(i<=0)return Nt(t,e,n);const s=Nt(t,r,a+It);return i>=116?s:Y.lerp(Nt(t,e,n),s,qe(0,116,i))}const at=684e3;function y0(t,e,n){const r=(e-ht.west)/ht.step,a=(ht.north-n)/ht.step,i=Math.min(r,a,ze.width-1-r,ze.height-1-a),s=i>0?Nt(t,r,a+It+ze.height):0;if(i>=ht.blend)return s;const o=1-qe(16200,21100,Math.hypot(e,n-at));let c=o>0?Wo(t,970.3+e/22.02,2213-(n-at)/30.86)-7:0;if(o>0){const M=Math.hypot(e,n-at),S=-.642*e+.767*(n-at),b=.767*e+.642*(n-at),T=.54-.019*S+.123*We(b*.394)+.079*lt(b*.81),R=Y.lerp(T,-7,qe(15,53,S));c=Y.lerp(R,c,qe(32,128,M)*Math.max(qe(-160,20,-S),qe(210,490,M)))}e+=la,n+=fa;const l=e*Uo,f=n*Uo,d=Ho+(l-Ho)*ua,h=Oo(.5+e/Xt+da+.153*We(.8125*f+1.68*d)+.113*We(d*1.32-f*.5)),g=Oo(.5+n/Xt+ha+.148*We(.25*f-.89*d)-.053*We(1.75*f+2.28*d)),v=h*(Ce-1),u=g*(It-1),m=.58*We(l*.82+f*.6875)+.36*lt(l*1.12-f*.3125)+.24*lt(2.19*l+.5*f),p=110+3180*(1-qe(94e3,184e3,Math.hypot(e,n)))+Math.max(0,m)*1270+qe(625e3,742e3,Math.abs(e))*3500,x=(Wo(t,v,u)-p)*1.28*(1-o)+c*o;return i>0?Y.lerp(x,s,qe(0,ht.blend,i)):x}const yi={cargo:ot.s36,inlet:ot.e01,dawn:ot.s01,lab:ot.s20,summit:ot.e04,clouds:ot.e17},wi=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],Mi=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],Si=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],ki=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],zi=Object.values(ot);function pa(t,e){const[n,r,a,i,s,o,c,l=0,f,d,h=1,g=1,v=0,u=0]=e;t.reset(),x0(n,r,a,t.position);const{up:m,right:y,ahead:p}=Io(t.position,Fo());f!=null&&(t.light=w().copy(p).multiplyScalar(Math.cos(f)*Math.cos(d)).addScaledVector(y,Math.sin(f)*Math.cos(d)).addScaledVector(m,Math.sin(d))),t.climate=[h,g,v,u];const x=p.multiplyScalar(Math.cos(i)).addScaledVector(y,Math.sin(i)),M=x.clone().cross(m).normalize();x.applyAxisAngle(M,s),m.applyAxisAngle(x,-o),t.orientation.setFromRotationMatrix(new _().lookAt(w(),x,m)),t.departed=!0,t.world.survey(t),t.minClearance=1,t.lens=c,t.ev=l}const ma=`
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
`,ga=`
uniform vec3 planetUp;
uniform float altitude;
${ma}
`,va=6,ue={metal:1/6,foil:2/6,ceramic:3/6,cells:4/6,satin:5/6};function ba(){const n=new Float32Array(262144),r=ye(7414);for(let s=0;s<4600;s++){const o=r(0,512),c=r(0,512),l=r(0,ge),f=Math.cos(l),d=Math.sin(l),h=s<65?r(48,124):s<560?r(13,52):r(3,18),g=h*r(.078,.32)+.63,v=r(-.85,.85),u=r(.24,.87)*(r()<.46?-1:1)*g,m=Math.ceil(Math.abs(f)*h+Math.abs(d)*g*1.6),y=Math.ceil(Math.abs(d)*h+Math.abs(f)*g*1.6);for(let p=Math.floor(c)-y;p<=c+y;p++)for(let x=Math.floor(o)-m;x<=o+m;x++){const M=((x-o)*f+(p-c)*d)/h;if(Math.abs(M)>1)continue;const S=Math.abs(((p-c)*f-(x-o)*d)/g+M*M*v);if(S>1)continue;const b=1-M*M;n[(p&511)*512+(x&511)]+=u*b*b*(1-S)*(1-S)}}const a=new Uint8ClampedArray(4*262144);for(let s=0;s<262144;s++){const o=d=>n[(s+d+262144)%262144],c=.5*(o(1)-o(-1)),l=.5*(o(512)-o(-512)),f=1/Math.sqrt(1+c*c+l*l);a[4*s]=128-c*127*f,a[4*s+1]=128-l*127*f,a[4*s+2]=255*f,a[4*s+3]=218+28*(n[s]-.25*(o(2)+o(-2)+o(512*2)+o(-512*2)))}const i=new Po(new Uint8Array(a.buffer),512,512);return i.wrapS=i.wrapT=ao,i.generateMipmaps=!0,i.magFilter=Mt,i.minFilter=d0,i.anisotropy=4,i.needsUpdate=!0,i}const xa=`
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
}`,ya=`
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
${v0}
#ifdef BAY
${ga}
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
  float kind=floor(${va.toFixed(1)}*finishId+.5);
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
      float pools=abs(mod(bay.z+2390.,76.)-38.);
      float pool=exp(-pools*pools*.001);
      float edge=exp(-abs(bay.x-82.)*.055);
      float center=exp(-abs(bay.x-17.)*.048);
      float rim=exp(-abs(bay.z+2390.)*.014);
      vec3 fluorescent=vec3(.62,.83,1.06)*(.61+.92*pool);
      vec3 redLight=vec3(1.,.264,.042)*edge;
      light+=(base+.41*spec)*(.24+.76*openness)*(
        fluorescent*(.52+.39*center+1.7*edge)+redLight*1.45+vec3(1.14,1.36,1.98)*rim);
      float sheen=pow(1.-max(0.,dot(V,n)),3.);
      light+=vec3(.21,.34,.46)*sheen*center*pool*(.81+.46*grime.r);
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
}`;function lo(t,e=!1,n=!1){t.blanket??={value:ba()};const r=e?{CRUISER:1}:n?{LOCAL_SHADOW:1}:{};t.probe&&(r.FLEET=1),t.planetUp&&t.altitude&&(r.BAY=1);const a=new qt({vertexShader:xa,fragmentShader:ya,vertexColors:!0,defines:r,uniforms:t});return a.defaultAttributeValues.coating=[0],a.defaultAttributeValues.access=[1],a}function wa(t,e,n,r,a){const l=Ge(1152,66,36,e),f=new Ct,d=[],h=w(0,0,1),g=w(),v=new N().setFromUnitVectors(r,h),u=new _().makeRotationFromQuaternion(v),m=new _,y=new N,p=w(),x=w(1,1,1),M=new _;Object.assign(a,{localDepth:{value:l.map},localView:{value:l.matrix},lightAxes:{value:new h0},localPitch:{value:1/1152}});function S(L){const k=new ko(L.geometry,L.material,36);k.count=0,k.castShadow=!0,k.frustumCulled=!1,k.instanceMatrix.setUsage(Pt);const z=new p0(new Float32Array(L.instanceMatrix.count*2),2);z.setUsage(Pt),L.geometry.setAttribute("slot",z),f.add(k),d.push({mesh:k,slot:z,source:L})}let b=0;function T(){b=0;for(const{mesh:L}of d)L.count=0}function R(L,k,z=L.side){const{mesh:E,slot:j}=d[z];if(b>=36){j.setXY(k,1e4,1e4);return}const U=(b%6+.5-6/2)*22,ne=(Math.floor(b/6)+.5-6/2)*22;b++,j.setXY(k,U,ne),E.setMatrixAt(E.count++,M.compose(p.set(U,ne,0),y.multiplyQuaternions(v,L.q),x))}function V(){if(b){for(const{mesh:L,slot:k,source:z}of d)L.instanceMatrix.needsUpdate=!0,z.count&&(k.clearUpdateRanges(),k.addUpdateRange(0,z.count*2),k.needsUpdate=!0);m.extractRotation(n.matrixWorld).transpose().premultiply(u),a.lightAxes.value.setFromMatrix4(m),l.draw(t,f,g,h)}}return{add:S,begin:T,assign:R,draw:V}}function Ma(t){const e=[],n=new Yt;function r(h,g){h.updateMatrixWorld(!0),h.traverse(v=>{if(!v.isMesh||!v.castShadow)return;const u=v.geometry,m=u.boundsTree??=new G0(u,{indirect:!0,maxLeafSize:12}),y=v.matrixWorld.clone();g&&y.premultiply(g);const p=u.boundingSphere.clone().applyMatrix4(y);n.union(p),e.push({bvh:m,matrix:y,inv:y.clone().invert(),scale:y.getMaxScaleOnAxis(),bounds:p})})}r(t);const a=w(),i=w(),s=new $t,o=new $t,c=new Yt,l=h=>{const{position:g,velocity:v}=h;for(const u of e){if(u.bounds.distanceToPoint(g)>10.42)continue;const y=c.center.copy(g).applyMatrix4(u.inv);c.radius=10.42/u.scale,u.bvh.intersectsSphere(c)&&(u.bvh.shapecast({intersectsBounds:p=>c.intersectsBox(p),intersectsTriangle:p=>{p.closestPointToPoint(y,a),i.subVectors(y,a);const x=i.length();if(x>=c.radius||x<1e-7)return!1;i.divideScalar(x),y.addScaledVector(i,c.radius-x),i.transformDirection(u.matrix);const M=v.dot(i);return M<0&&(h.jolt=Math.min(1,h.jolt-M/90),v.addScaledVector(i,-1.045*M)),!1}}),g.copy(y).applyMatrix4(u.matrix))}};function f(h,g,v,u=0){if(s.origin.copy(h),n.distanceToPoint(h)>v)return v;s.direction.copy(g);for(const m of e){if(m.bounds.distanceToPoint(h)>v)continue;o.copy(s).applyMatrix4(m.inv);const y=m.bvh.raycastFirst(o,vt,u/m.scale,v/m.scale);y&&(v=y.distance*m.scale)}return v}function d(h,g){s.direction.subVectors(g,h);const v=s.direction.length();if(v<.001)return;const u=f(h,s.direction.divideScalar(v),v);s.at(u<v?Math.max(7,u-1.6):v,g)}return{add:r,bounds:n,contact:l,clip:d,obstruction:f}}const ie=12172731,B=5331045,ee=8947581,H=2632750,ae=12945478,w0=14210244,xe=[-1,1],Ae=(t,e)=>t.coat(e,ue.metal),be=(t,e)=>t.coat(e,ue.satin),xt=(t,e)=>t.coat(e,ue.foil);function Sa(t,e,n,r,a,i,s){const o=s?24:8,c=(f,d,h,g,v)=>t.barrel(e,n,[[r+a*f,h*a],[r+a*d,g*a]],v,o);if(Ae(t,()=>c(-1.81,-1.51,1.285,1.243,i?ae:ie)),!s)return;xt(t,()=>c(-1.494,-1.028,1.238,1.234,i?13015385:9672344)),be(t,()=>{c(-1.04,-.85,1.244,1.208,H),c(-.846,-.42,1.187,1.159,(f,d)=>d%4===1?B:ee),c(-.4,-.263,1.181,1.156,H)});const l=a>10;Ae(t,()=>{for(let f=0;f<(l?24:12);f++){let d=ge*f/(l?24:12),h=f%3===0?ae:ie;t.at(e,n,r,[0,0,d],()=>{t.box(0,1.235*a,-1.36*a,.084*a,.088*a,.86*a,h,[.056,0,0]),f%3===0&&t.box(0,1.211*a,-.688*a,.154*a,.11*a,.32*a,H),l&&t.beam([0,1.23*a,-.92*a],[0,1.1*a,-.22*a],1.34,f%2?H:B)})}})}function He(t,e,n,r,a,i,s,o){t.at(e,n,r,s,()=>{t.barrel(0,0,[[-.5*i,.67*a],[-.455*i,.91*a],[-.405*i,a],[.401*i,a],[.46*i,.91*a],[.5*i,.66*a]],B,14,!0),Ae(t,()=>t.barrel(0,0,[[-.41*i,1.01*a],[-.38*i,1.04*a],[.121*i,1.04*a],[.146*i,a]],o?12095602:ie,16)),xt(t,()=>t.barrel(0,0,[[.153*i,1.021*a],[.392*i,1.028*a]],o?ae:ie,14));for(let c=-2;c<=2;c++)t.tube(0,0,c*.196*i,a*1.082,i*.022,c%2?H:ee,12);for(const c of xe)t.tube(c*.72*a,.79*a,0,.084*a,i*1.12,c>0?ae:B,6),t.box(c*a,0,0,a*.212,.7*a,i*.97,H);t.tube(0,0,.506*i,.438*a,.058*i,H,12)})}function ka(t,e,n){const r=ye(2009+e);for(let a of xe)if(e){for(let i=0;i<8;i++){let s=-1.03+i*.276;const o=a*(101+Math.cos(s)*200),c=-118+Math.sin(s)*271,l=69-37*s*s;t.at(o,l,c,[.28*s,-a*s*.769,-.59*a],()=>{if(t.box(0,-5,0,24,15,66,B),be(t,()=>t.box(0,3,0,22,3,62,i%4===2?ae:ee)),!!n){if(i%3===0)He(t,0,5,0,7.72,51,[0,0,0],!0);else for(let f=0;f<6;f++){const d=f*9-22,h=r(2.7,7.23);t.box(0,4,d,17,h,6,H),Ae(t,()=>t.box(0,4+.5*h,d,16,1.34,3.12,i%2===0?ae:ee))}for(let f of xe)t.tube(f*9,6,0,1.01,65,H,8)}})}if(!n)continue;for(let i=0;i<4;i++)He(t,a*(32+i*13),74-i*4,217,6.32,72,[.17,-a*.174,0],!0);He(t,a*122,11,284,21,81,[0,.07*a,0],!0)}else{for(let i=0;i<6;i++){const s=-509+i*96,o=40.7+i*4.6,c=a*(42.4+5.93*i);t.at(c,o,s,[-.047,a*.062,0],()=>{if(t.box(0,0,0,14,4.7,82,i%3?B:3490128),be(t,()=>t.box(0,2.57,0,12,.86,79,H)),!!n){(i===1||i===4)&&He(t,0,3.65,16,4.25,42,[0,0,0],!1);for(let l of xe){Ae(t,()=>t.tube(l*6.26,3.67,0,.66,87,l===a?ie:ae,6));for(let f=0;f<7;f++)t.box(l*6.11,3.33,f*12-36,2.23,2.74,2.2,B)}for(let l=0;l<5;l++){if(l>=2&&(i===1||i===4))continue;const f=-31+l*15.1,d=r(.89,3.21),h=r()>.68?ie:ee;r()>.38?be(t,()=>t.box(0,2.45+d*.45,f,9.83,d,14,Ut(h,r(.62,1.12)))):xt(t,()=>t.box(0,3.15,f,8.72,1.12,12.6,ie));for(let g=0;g<4;g++)t.box(.74*a,3.17+d,f+g*1.46-2,6.42,.53,.64,H)}}})}if(!n)continue;He(t,60*a,27,465,14,103,[.084,0,0],!1),He(t,147*a,40,371,10,60,[.127,-a*.13,0],!1);for(let i=0;i<4;i++)He(t,a*(29+13*i),-54,212,6.11,143,[0,0,0],!1);for(let i=0;i<7;i++){const s=115+i*38;t.at(165*a,23,s,[0,0,a*-.41],()=>{t.box(0,0,0,20,12,34,H);for(let o=-1;o<=1;o++)be(t,()=>t.box(o*5.16,6,0,4.5,r(1.6,6),33.2,o===0?B:ee));for(let o=0;o<3;o++)t.box(9*a,4,o*9-8,4.3,2.2,7.4,ie)})}}}function za(t,e){for(const n of xe){const r=(e?4.17:1.86)*n,a=e?1.535:1.18;if(e){const s=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([o,c])=>Array.from({length:19},(l,f)=>{const d=(f/18-.5)*3.3+Math.PI/2,h=r+c*Math.cos(d),g=.228+c*Math.sin(d)*(o>1.1?1.08-.166*(o-1.1):1.066);return w(h,g,o)}));t.surface(s,(o,c)=>c>=7&&c<=10&&o>=3&&o<=5||o===8||o===2&&c>4&&c<13?null:o===3||o===7?10240285:o===4||o===6?c%6===1?B:w0:c===2||c===15?12163683:o<2?7089953:7550769,!1,!1),Ae(t,()=>t.surface(s,(o,c)=>o===8||o===2&&c>4&&c<13?ee:null,!1,!1)),t.at(3.96*n,.75,0,[0,0,n*1.14],()=>{t.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([o,c])=>[o*n,c]),.053,.144,13350289,.03),t.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([o,c])=>[o*n,c]),.136,.157,9578267),t.tube(2.213*n,.136,4.74,.09,1.61,B,9,[0,n*.091,0])}),t.at(4.8*n,.26,0,[0,0,-n*.48],()=>{t.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([o,c])=>[o*n,c]),.052,.139,7746337,.042),t.beam([n*.071,.035,2.87],[n*2.58,.052,-.68],.149,ee,.26)})}else Ae(t,()=>t.barrel(r,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],ee,20)),t.barrel(r,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const i of xe)t.hose([[r+.54*i,a-.206,.36],[r+.61*i,a-.238,1.21],[r+.49*i,a-.282,1.86],[r+.48*i,a-(e?.467:.237),e?2.68:3.36]],.056,H,6,7);if(t.at(r,a,e?.18:.49,[.025,0,0],()=>{t.box(0,-.083,0,.79,.212,1.89,H);for(let i=-4;i<=4;i++)t.box(0,.058,i*.194,.72,.069,.112,i%4?B:ee,[.31,0,0]);for(const i of xe)Ae(t,()=>t.tube(.382*i,0,0,.035,2.15,e?ae:ie,7))}),!e)He(t,n*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),t.at(0,.23,0,[0,0,-n*.061],()=>{be(t,()=>t.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([i,s])=>[n*i,s]),-.141,.071,9013893,.081));for(let i=0;i<2;i++)t.box(n*(3.79+i*1.89),-.02,3.633+i*.18,1.78,.156,.123,H,[0,-n*.126,0]);for(let i=0;i<5;i++)t.box(n*3.83,.116,2.616+.14*i,.61,.056,.093,B,[0,-n*.126,0])});else{He(t,n*3.16,.712,.03,.274,3.51,[-.026,n*.028,0],!0);for(let i=0;i<4;i++)be(t,()=>t.box(n*(1.79+.284*i),.297,.51,.193,.134,2.07,B,[0,-n*.035,0]))}}}function Aa(t,e,n,r){const a=o=>Math.sign(o)*Math.pow(Math.abs(o),.55),i=ye(3347+e),s=r?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const o of s){const c=n[o],l=n[o+1],f=(v,u)=>c[v]+u*(l[v]-c[v]),d=l[0]-c[0],h=r?o===2||o===6?2:o===3||o===4||o===7?1:Math.ceil(d/50):1,g=o===3||o===6;for(const v of xe){const u=(y,p,x)=>{const M=v>0?f(3,y)+1:-f(2,y)-14,S=f(1,y),b=f(4,y);return w(e*(b+(S+x)*a(Math.cos(p))),v*(13+M*.5+(M*.5+x)*a(Math.sin(p))),f(0,y))},m=(y,p)=>t.surface(e*v<0?y.map(x=>x.reverse()):y,p,!1,!1);for(let y=0;y<h;y++){const p=(y+(o===6?.179:.034))/h,x=(y+(o===5?.816:.967))/h,M=g?7.12:3.1+1.86*Math.sin(3*o+1.7*y+v),S=o===8?.75:o===3?1.04:o===6?1.43:1.09,b=Ut(o===3||o===7?9517097:y%3?10787458:7699576,i(.73,1.18)),T=r?[[p,-2],[p+.028,M],[x-.036,M],[x,-2]]:[[p,M],[x,M]],R=r?[-.46,-.38,-.069,.11,.42,.7,S,S+.065]:[-.38,.17,S];if(m(T.map(([C,I])=>R.map((Q,O)=>u(C,Q,I-(O===0||O===R.length-1?4.5:0)))),(C,I)=>r?C===0||C===2?B:I===0?H:I===1?ae:I===4?4803919:b:b),!r)continue;if((o===6||o===4||o===2)&&y===0){const I=[p+.064,x-.115];m(I.map(O=>[-.305,.21,.43,.74].map(K=>u(O,K,M+1.9))),H);const Q=o===4?2:5;for(let O=0;O<Q;O++){const K=p+.08+O*(x-p-.2)/Q,je=K+.69*(x-p-.2)/Q,we=M+2.81,F=[K,je].map(P=>[-.22,.12,.368,.7].map(pe=>u(P,pe,we)));o===2?xt(t,()=>m(F,ee)):be(t,()=>m(F,O===2?ae:B))}if(o===6&&v>0){const O=u(.036,.13,3.9);t.at(O.x,O.y,O.z,[0,-e*.291,0],()=>{t.box(0,0,0,33,32,21,H);for(let K=-1;K<=1;K++)t.box(11*e,K*11,0,23,8.2,19,K===1?ae:ee),t.box(23*e,K*11,0,1.25,6.72,16,B)})}}const V=g?.56:.16,L=M+.8,k=[p+.059,x-.064];if(v>0||o%2===1){const C=()=>m(k.map(I=>[V,V+.074,V+.173].map(Q=>u(I,Q,L))),y===1?ae:ie);g?xt(t,C):be(t,C)}const z=(x+1/h+p)*.5,E=[-.298,.06,.35,.741,1.21];if(be(t,()=>m([z-.014,z+.014].map(C=>E.map(I=>u(C,I,M-.84))),ee)),o<2||o>7||v<0)continue;const j=[p+.064,x-.092];for(const C of j){const I=u(C,-.43,1),Q=u(C,.23,M+2),O=u(C,.83,M+1);t.beam(I.toArray(),Q.toArray(),1.75,B,2.31,4),Ae(t,()=>t.beam(Q.toArray(),O.toArray(),.91,ie,1.1,4))}const U=u((p+x)*.5,-.11,M+.2),ne=l[4]+l[1]-c[4]-c[1];t.at(U.x,U.y,U.z,[0,e*Math.atan2(ne,d),0],()=>{const C=Math.hypot(ne,d)*(x-p);t.box(0,0,0,5,10,C*.92,H);for(let I=-1;I<=1;I++){const Q=C*(I===1?.098:.236);t.box(e*2.9,0,C*I*.28,1.88,7.8,Q,I===-1&&o===5?ae:B),(I+y+o)%3===0&&t.box(e*4.1,1,C*I*.28,1.01,1.36,Q*.59,new Pe(1.94,1.53,.857))}})}}}}function Ta(t,e){for(const n of xe)t.at(51*n,124,-7,[.11,-.09*n,n*.48],()=>{const r=n>0?83:52;t.box(0,-4,0,18,14,r+6,B),t.box(0,6,0,11,9,r,H);for(let a=0;a<3;a++){const i=(a-1)*(r/3);if(t.box(0,18,i,10,26,r*.298,3621448),be(t,()=>t.box(0,32,i,11,2,r*.311,a===0?ae:ee)),!!e){for(let s=-1;s<=1;s++)t.box(5.29*n,18,i+s*r*.089,1.3,24,.93,ie),t.box(5.31*n,18+8*s,i,1.5,1.07,r*.288,B);xt(t,()=>t.box(0,3,i,19,5,r*.264,ie))}}});t.at(-11,161,6,[0,-.27,0],()=>{if(t.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],B),t.box(0,17,4,38,5,56,ae),t.box(0,8,0,46,6,56,H),!!e){for(let n=-3;n<=3;n++)for(let r of xe)t.box(r*23.1,8,n*7.27,1.41,1.3,4.86,n===1?H:new Pe(1.42,1.19,.77));for(let n of xe)t.tube(14*n,26,7,3.1,41,ie,8),t.box(14*n,19,5,6,8,48,ee);Ae(t,()=>t.tube(-6,48,9,1.72,62,ie,8,[Math.PI/2,0,0])),t.beam([-11,18,10],[-6,56,9],1.51,ae)}})}function La(t,e){const n=new Pe(1.79,1.21,.61);for(const r of xe){for(const[a,i,s,o,c]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])t.at(r*a,i,s,[-.05,r*.108,-r*.15],()=>{if(t.fair([[-o*.56,c*.34,-10,-1],[-o*.42,c*.85,-14,6],[-o*.25,c,-16,9],[o*.35,c*.96,-16,10],[o*.49,c*.72,-10,6],[o*.54,c*.24,-6,2]],(d,h)=>h===2?H:d===4?B:w0,.439,e?12:8,1),t.box(0,8,2,c*1.32,4,o*.73,H),!e)return;const l=c===27?7:4,f=o*.71/l;for(let d=0;d<l;d++){let h=2+f*(d-.5*(l-1)),g=7+4*Math.cos(1.48*d+c);t.box(0,9+g*.25,h,c*1.17,g*.69,f*.86,d%3===0?B:H),be(t,()=>t.box(-r*2,10+g*.57,h,c*.88,1.37,f*.74,d===2?ae:ee,[0,0,r*.174]));for(let v of[-1,0,1])t.box(-r*2,11+g*.57,h+f*.204*v,c*.89,.91,.82,H,[0,0,r*.174]);t.box(c*r*.517,10+g*.28,h,1.41,g*.75,f*.671,d===2?n:ie)}for(const d of xe){t.tube(d*c*.73,8,0,1.14,o*.785,B,6),Ae(t,()=>t.tube(d*c*.73,9,0,.66,o*.678,ie,6));for(let h=-1;h<=1;h++)t.box(d*c*.732,9,h*o*.25,3.24,3.04,2.8,ee)}});e&&t.at(r*124,48,185,[0,.072*r,0],()=>{for(let a=-2;a<=2;a++){const i=25*a;t.box(0,6,i,17,12,20,B),be(t,()=>t.box(0,12.67,i,15,2,19,a===0?ae:ie)),t.box(0,14,i,13,.91,14,H);for(let s=-2;s<=2;s++)t.box(0,15,i+s*2.65,11,1.6,1.28,ee)}Ae(t,()=>t.tube(-r*9,12,0,1.19,138,ee,8))})}}const le=2105638,rt=790548,te=7173243,Ue=12894647,me=11251372,Fe=2570056,To=13077318,Vt=9976362,pt=new Pe(2.06,3.25,4.12),Be=new Pe(4.18,1.87,.51),Ra=new Pe(9.8,19.5,31),Va=new Pe(31,10.8,2.3),Lo=[-1,1];function Ea(t,e){const n=a=>t.coat(a,ue.satin),r=ye(40239);t.at(0,0,0,[0,0,Math.PI],()=>{t.hull([[-132,27,40,56],[-8,58,49,67],[307,62,53,68],[411,33,46,63]],rt);for(const a of Lo){const i=[[-178,15,33,59,.29,28*a],[-80,23,38,73,.3,42*a],[-8,18,44,88,.35,63*a],[48,20,44,90,.26,65*a],[257,23,47,91,.3,68*a],[321,26,34,89,.38,69*a],[387,32,35,76,.3,57*a],[438,18,33,62,.41,59*a]];if(t.hull(i,(s,o)=>o===0&&a<0||o===4&&a>0?le:s===2?Vt:s===4?Fe:o===2?Ue:te),t.box(a*43,69,145,6,9,280,te),t.box(a*34,68,144,10,2,263,Fe),t.box(a*93,59,196,16,30,225,le),t.box(a*94,72,193,12,8,195,me),!!e){t.box(a*45,80,146,3,9,285,rt);for(let s=0;s<12;s++){const o=14+s*24;t.box(a*43.4,80,o,1.8,3.45,19,s===0||s>9?Be:pt),t.box(a*39.5,86,o,11.1,3.4,23,Fe),t.box(a*38.75,84.18,o,8.2,.41,16.2,s===0||s>9?Va:Ra),t.box(a*34.65,85.3,o,1.5,4.5,21.4,Ue),s%3===1&&t.box(a*34.6,87.8,o,1.45,.95,12.5,s>9?Be:pt),t.box(a*42.7,80.7,o+10.3,3.9,18,3.2,te),t.box(a*39,74,o,4.6,6,13,le),t.box(a*37.3,75,o,2.9,2.7,7.9,s%4?me:Be),t.box(a*21,68.2,o,26,1,21.9,s%3===0?te:Fe),t.box(a*24,68.74,o,4.24,.47,21.8,s%3===2?te:me),t.box(a*9.2,68.82,o,2.1,.67,23.75,s===2||s===9?Be:te),(s===4||s===7)&&t.box(a*17,69.8,o,9,2.5,9,Ue),t.box(a*21,68.65,o-9,25,1,1.27,te),s%3===1&&t.box(a*30,69,o,1.6,1.35,6,pt)}t.tube(55*a,90.7,163,1.7,241,le,7),t.tube(78*a,90.7,163,1.9,241,Fe,7);for(let s=0;s<9;s++){const o=62+26*s;if(t.box(a*67,91.35,o,18,3.5,24,Ut(Ue,r(.52,1.1))),s%3===1){t.box(a*67,93.6,o,14,2.9,16,le);for(let c=-2;c<=2;c++)t.box(a*67,94.9,o+c*3,13,1.6,1.4,me,[.36,0,0])}}t.at(130*a,47,186,[.034,.015*a,-.29*a],()=>{t.box(0,-6,0,61,13,257,le);for(let s=0;s<6;s++){const o=s*43-107;t.box(0,1,o,57,5,39,s===1?Vt:te),t.box(-a*4,5,o,41,6,34,rt);for(let c=-2;c<=2;c++)n(()=>t.box(-a*4,9,o+c*6,38,1.7,5.8,s%3?te:me,[-.65,0,0]));t.box(21*a,6,o,6,6,31,Fe),t.box(21*a,9,o+8,2.8,1.36,7,s%3?Ue:Be)}})}}if(t.hull([[-74,30,58,73],[8,44,62,84],[38,43,64,79]],Fe),t.hull([[290,43,64,77],[309,46,65,84],[376,32,58,74]],te),e){for(let a=-4;a<=4;a++)t.box(a*8,80,304,6,9,29,a%3?te:Fe),t.box(a*8,83,294,6.4,3.7,3.8,a%4?rt:Be);for(let a=-1;a<=1;a++)t.box(0,81.5,22+a*6,52,4,3,le)}t.at(0,45,-344,[-.064,0,0],()=>{t.hull([[-218,18,-19,4],[-168,39,-17,13],[81,58,-21,17],[212,49,-25,10]],le);for(const[a,i,s,o]of[[-15,-156,181,17.7],[19,-148,152,11.8],[18,24,144,19],[-23,43,102,12.8]])t.at(a,14,i,[0,0,0],()=>{const c=s*.87;if(t.lathe(0,0,[[0,.31*o],[.07*s,.85*o],[.14*s,o],[c,o],[.96*s,.65*o],[s,.31*o]],(l,f)=>l===2?f%9===1?te:me:Fe,e?12:8),!!e){for(const l of[.155,.49,.837]){const f=l*s;t.tube(0,0,f,o*1.085,6.3,le,12),n(()=>t.tube(0,0,f,o*1.096,3.3,Ue,12)),t.box(0,-.74*o,f,2.3*o,1.3*o,6,te)}t.coat(()=>t.tube(0,0,s*.7,o*1.026,s*.197,o>16?me:To,12),ue.foil),t.box(.4*o,.94*o,s*.5,4,3,s*.65,le),t.box(.4*o,o*1.06,s*.37,3,1.41,7,pt)}});if(e)for(const a of Lo){const i=a*44;t.tube(i,24,27,3.1,244,te,7),n(()=>t.tube(i-4*a,27,25,1.45,248,me,7));for(let s=0;s<11;s++){const o=-99+s*24;t.beam([i,24,o],[i+5*a,7,o+12],2.4,Ue),t.beam([i+5*a,7,o+12],[i,24,o+24],2.4,Ue),s%2&&t.box(i,24,o,11,6,4,le)}t.box(a*29,9,-178,9,9,65,Fe)}})})}function Da(t,e){const a=s=>t.coat(s,ue.satin),i=new Pe(6.9,2.2,.69);t.at(0,-81,30,[Math.PI/2,0,0],()=>{const s=e?56:16;if(t.barrel(0,0,[[-22,112],[17,119],[32,97],[38,98],[46,91],[50,70],[65,64],[73,64],[75,53],[43,48],[40,35],[41,2]],(o,c)=>o===1||o===6?10519136:o===2||o===5||o===8?c%7<2&&o===8?Be:rt:o===7?me:o===4?Vt:3424067,s),!!e){a(()=>t.barrel(0,0,[[50,77],[54,75],[55,69],[52,68]],me,s)),t.tube(0,0,44,33,9,le,28);for(let o=0;o<28;o++)t.at(0,0,0,[0,0,o*Math.PI/14],()=>{t.box(57,0,75.3,13,11,3.4,o%7===1?Vt:te),t.box(45,0,50,6.1,8,4,o%7<3?i:To),o%2?(t.beam([108,0,17],[70,0,60],10,le,8),a(()=>t.beam([116,0,21],[74,0,65],4.5,o%3?me:Ue,6)),t.box(84,0,54,13,12,8,3424067),t.box(89,0,58.5,4.2,8,1.7,o%3?pt:To)):t.box(63,0,63,7,8,21,te)});a(()=>t.tube(0,0,51,15,10,me,20)),t.tube(0,0,57,12.5,5.4,rt,20)}});for(const s of Lo)if(t.beam([58*s,-102,17],[231*s,-64,-98],31,le,41),!!e){t.beam([78*s,-121,33],[262*s,-79,-94],15,10519136,19);for(const o of[-1,1])a(()=>t.beam([70*s,-121,18+o*23],[243*s,-78,-101+o*23],5.3,me,4.3,6));for(let o=0;o<8;o++){const c=91+o*20;t.at(s*c,-116+4.55*o,7-o*13.9,[0,-s*.974,s*.132],()=>{t.box(0,0,0,54,20,18,o%3?3424067:te),t.box(4,-11,0,34,3.4,15,o===5?Vt:me),t.box(-19,-11.5,0,6,3,12,o%4===1?Be:le)})}for(let o=0;o<11;o++){const c=(o-5)*.124,l=s*(95+152*Math.cos(c)),f=-115+278*Math.sin(c);t.at(l,-82+67*c*c,f,[0,-s*c*.54,0],()=>{const d=68+16*Math.cos(1.4*o);t.box(0,4,0,d+7,16,22,le),a(()=>t.box(0,-4,0,d,6,15,o%4?te:10519136)),t.box(0,-7,3,d*.74,2,4,rt);for(let h=-2;h<=2;h++)(h+o)%4&&t.box(h*d*.135,-8,3,d*.082,1.6,1.64,o%3?Be:pt)})}}}const it=14013381,Bo=15855067,re=2635338,nt=11548966,ce=9869715,q=5857643,ve=1645342,W=4277321,jt=12232588,mt=8660770,_o=13322542,De=10118709,Et=14921041,Ie=3623756,yt=(t,e,n)=>new Pe(t,e,n),Dt=yt(16,2.31,.74),fo=yt(2.12,9.6,21),ft=yt(1.58,1.08,.7),no=yt(.94,1.52,1.98),Te=[-1,1];function Jt(t,e,n,r,a,i){const s=(o,c,l,f)=>{for(let d=0;d<5;d++){const h=(v,u)=>[o+Math.sin(v)*u,c-Math.cos(v)*u],g=d*ge/5;t.plate([h(g-.628,l*.4),h(g,l),h(g+.628,l*.4),[o,c]],r,r+.006*l,f)}};if(e){s(n,a,i,Et);for(let o=0;o<4;o++){const c=(o-1.5)*.61;s(n+i*1.48*Math.cos(c),a+i*1.48*Math.sin(c),i*.25,Et)}}else{t.tube(n,r-.05*i,a,1.16*i,.095*i,re,20,[Math.PI/2,0,0]);for(const o of Te)t.box(n+o*i*1.45,r-.04*i,a,1.64*i,.064*i,.81*i,Bo),t.box(n+o*i*1.6,r-.015*i,a,1.3*i,.029*i,.29*i,nt);s(n,a,i,Bo)}}function M0(t,e,n,r,a,i,s){const o=s?24:8;Sa(t,e,n,r,a,i,s),t.at(e,n,r,[0,0,0],()=>{const c=(l,f)=>t.lathe(0,0,l.map(([d,h])=>[d*a,h*a]),f,o);if(t.coat(()=>c([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(l,f)=>l===1?jt:f%3===0?q:W),ue.satin),s){for(let l=0;l<4;l++)t.tube(0,0,(-.95-l*.26)*a,1.21*a,.083*a,l===2?ve:ce,20);c([[-.047,1],[.05,.93],[.096,.79]],(l,f)=>f%2?W:q)}if(t.tube(0,0,a*.112,a*.801,a*.061,i?Dt:fo,o),s){t.tube(0,0,a*.16,a*.692,a*.02,W,o),t.tube(0,0,a*.184,a*.631,a*.023,i?Dt:fo,o);const l=i?yt(4.81,.533,.182):yt(.29,2.78,5.96);t.tube(0,0,a*.202,a*.561,a*.015,l,o),t.tube(0,0,a*.216,a*.432,a*.018,i?Dt:fo,o);for(let f=0;f<14;f++){const d=f*ge/14;t.box(Math.sin(d)*a*.603,Math.cos(d)*a*.603,a*.211,a*.039,a*.151,a*.04,f%2?l:q,[0,0,-d]),t.box(Math.sin(d)*a*.748,Math.cos(d)*a*.748,a*.174,a*.096,a*.209,a*.069,q,[0,0,-d])}}})}const S0=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function Ca(t,e){const n=new io(5.4,811+t),r=e?20:8,a=e?2:1,i=t?Ie:it,s=t?Et:nt;if(n.fair(t?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(o,c)=>o===0?s:c===2||c===6?t?mt:re:i,.68,r,a),n.coat(()=>n.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(o,c)=>o<3?1319468:i,.95,r,a),ue.metal),e){for(const o of[-2.89,-.54])n.fair([[o,.844,.43,o<-1?1.46:1.563],[o+.128,.85,.44,o<-1?1.48:1.55]],W,.91,r,1);for(let o=0;o<7;o++)n.box(0,1.236-o*.077,1.16+.26*o,.68-.029*o,.076,.17,ve,[-.26,0,0])}for(const o of Te){const c=(l,f,d,h=.2)=>n.plate(l.map(([g,v])=>[g*o,v]),f-h,f,d,e?.066:0);if(!t)n.at(0,.23,0,[0,0,-o*.061],()=>{c([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,i,.4),c([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,re),c([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,s),c([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,re),e&&(Jt(n,!1,o*6.22,.036,2.93,.38),c([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,ce),n.tube(7.77*o,0,2.78,.163,3.5,W,9))}),n.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(l=>[...l,0,1.86*o]),(l,f)=>l===2?s:f===2?re:i,.81,r,a),n.at(2.18*o,.41,0,[0,0,o*.96],()=>{c([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,re),c([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,s),e&&c([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,it)});else if(c([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,mt,.61),n.fair([[-7.35,.065,.07,.22,0,o*5.31],[-4.9,.48,-.4,.66,0,o*4.7],[-1.8,1.14,-.99,1.45,0,o*4.17],[1.21,1.26,-1,1.55,0,o*4.17],[3.19,.99,-.7,1.15,0,o*4.17]],(l,f)=>l===0?Et:f===0||f===4?Ie:l===3?De:_o,.83,r,a),n.at(4.8*o,.26,0,[0,0,-o*.48],()=>{c([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Ie,.34),c([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,_o)}),n.at(3.96*o,.75,0,[0,0,o*1.14],()=>{c([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,mt,.28),c([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,Et)}),e){Jt(n,!0,o*2.87,.32,-1,.43);for(let l=0;l<9;l++)n.box(o*4.17,1.566+l*.008,-1.49+l*.26,.86,.04,.157,ve)}if(e){n.tube(o*1.014,-.18,1.62,.22,4.39,W),n.box(o*1.16,.14,4.51,.21,.14,.18,no);for(let l=0;l<5;l++)n.tube(o*1.09,.063,2+l*.46,.274,.09,jt)}}e&&za(n,t);for(const[o,c,l,f]of S0[t])M0(n,o,c,l,f,t,e);return n}const k0=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function ct(t,e,n,r,a,i,s,o,c,l){const f=t.rand,d=a>50,h=i/o;for(let g=0;g<o;g++){const v=g/o,u=n+i*v,m=d?1-.266*v-.043*Math.cos(g*4.7):1-.5*v,y=r+s*(d?.138*(v-.31):0),p=e+(d?.046*a*Math.sin(g*2.87):0);if(t.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([x,M,S])=>[y+x*s*m,a*M*m,u+S*h,u+h*(.837-S*.51),.237,p]),(x,M)=>M===0||M===4||M<0?W:c),t.box(p,u+h*.813,y,a*m*.817,h*.47,s*.714*m,ve),l&&d)for(const x of Te){const M=p+x*a*m*.474;t.at(M,u+.76*h,y,[0,0,-x*.177],()=>{t.coat(()=>t.box(0,0,0,a*.067,h*.122,s*m*.48,ce),ue.satin),t.box(-x*.92,-.56,-.078*s*m,a*.081,h*.214,s*m*.175,re);for(let S=-3;S<=3;S++){const b=S*s*m*.069;t.box(.025*x*a,-h*.396,b,1.84,h*.49,s*m*.041,S===2?jt:W),S%2===0&&t.box(.042*x*a,-h*.312,b,1.46,.74,s*m*.032,S===-2?ft:q)}})}if(l||g===o-1)for(const x of Te)for(let M=-5;M<=5;M++)f()<.8&&t.box(p+x*a*m*(.491-.0022*Math.abs(M)),u+h*.5,y+s*m*M*.058,.96,1.21,s*m*.031,f()>.62?no:ft)}t.box(e,n+i,r,a*.53,3,s*.48,c),d&&t.at(e,n+i,r,[0,0,0],()=>{const g=s*.067;if(t.fair([[-s*.409,a*.106,-5,.9],[-s*.286,a*.214,-6,g*.72],[-s*.115,a*.341,-4,g],[s*.159,a*.283,-3,g*.674],[s*.34,a*.246,-5,2.7]],(v,u)=>u===2?ce:u===6?re:q,.451,l?12:8,1),!!l){for(const v of Te){const u=s*.083;t.at(v*a*.308,0,.163*s,[.061,-v*.091,-v*.13],()=>{t.box(0,0,0,.11*a,7,s*.47,re),t.coat(()=>t.barrel(0,1,[[-s*.285,.971],[-s*.204,a*.066],[s*.182,a*.066],[s*.22,1.87]],jt,12),ue.satin);for(let m=0;m<8;m++)t.tube(0,1,s*(m*.043-.168),a*.069,1.68,m%4?ve:ce,9);t.hull([[-.181*s,2.67,1,u*.78],[-s*.088,2.63,1,u*1.27],[.081*s,2.06,1,u*.43]],W)});for(let m=0;m<4;m++){const y=-s*.37+m*s*.051;t.box(a*v*.113,g*(.383+m*.164),y,a*.196,2.57,s*.035,m%3?q:ve,[-.169,0,0])}}t.coat(()=>t.box(a*.103,g*.87,-s*.054,.17*a,4.5,s*.12,ce),ue.foil)}})}function Lt(t,e,n,r,a,i){t.tube(e,n+a*.47,r,a*.025,a,i,6,[Math.PI/2,0,0]),t.tube(e,n+a,r,a*.014,a*.57,ce,6,[Math.PI/2,0,0]),t.box(e,n+a*1.27,r,1.28,.93,1.28,Dt),a>35&&(t.tube(e,n+a*.19,r,a*.075,a*.34,W,8,[Math.PI/2,0,0]),t.box(e,n+.69*a,r,a*.267,1.023,1.73,q),t.tube(e+.114*a,n+a*.72,r,.521,a*.19,ce,6,[Math.PI/2,0,0])),t.box(e,n+a*.79,r,a*.33,a*.033,a*.047,i)}function Qt(t,e,n,r,a,i,s,o,c){const l=t.rand,f=c?Ie:re;t.box(n,r,a,s,29,i,ve);for(let h=-1;h<=1;h++)t.coat(()=>t.tube(n+e*.5*s,r+h*8,a,3.51,i*.988,h===1?jt:W,8),ue.metal);const d=o?Math.ceil(i/18):5;for(let h=0;h<d;h++){const g=i/d,v=a+g*(h+.5-d/2),u=l(.78,1.11),m=n+e*s*.46;if(t.box(m,r,v,u*s,29,g*.76,h%3?f:q),o){for(let y=0;y<5;y++){const p=l(1.3,7);t.coat(()=>t.box(m+e*u*s*.5,r+l(-14,14),v+l(-.37,.37)*g,p,l(1,8),l(1.8,7),[ce,q,ve,W][y%4]),y%4===0?ue.foil:ue.satin)}if(h%5!==4)for(let y=-1;y<=1;y++)t.box(m+e*u*s*.52,r+(h%2?6:-7),v+y*4,1.62,1.48,2.42,h%3?ft:no)}}}function gt(t,e,n,r,a,i,s,o,c){t.at(e,n,r,[a,0,0],()=>{t.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([f,d])=>[f*i,d*s]),-5,2.9,ve,.046);for(const f of Te)t.box(f*i*.46,3.2,0,i*.098,1.93,s*.916,c);const l=Math.floor(s/5);for(let f=0;f<l;f++){const d=((f+.5)/l-.5)*s*.94;if(f%11<3)t.box(0,3.7,d,i*.71,1.96,3.72,f%2?q:W);else for(let h=-1;h<=1;h++){const g=t.rand(.78,4.16);t.box(h*.202*i,2.9+.5*g,d,i*.181,g,t.rand(1.1,4.6),t.rand()>.57?q:re)}f%7===1&&t.box(.32*i,5.86,d,1.57,.72,2.48,ft)}})}function Pa(t,e){const n=t.rand;t.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(r,a)=>a===0||a===4?ve:a===2?re:W);for(const r of Te){const a=s=>s.map(([o,c])=>[o*r,c]),i=[[-623,11,7,24,0,23*r],[-544,24,11,39,0,38*r],[-330,34,16,49,0,48*r],[-113,44,17,59,0,65*r],[83,53,16,70,0,81*r],[247,54,12,67,0,81*r],[406,41,12,66,0,65*r],[510,33,12,49,0,58*r]];if(t.fair(i,(s,o)=>o===4||o===0?q:s===3||s===0?re:s===2&&o===2?ce:it,.324,e?20:8,e?2:1),t.fair(i.map(([s,o,c,l,f,d])=>[s,o,-l*.94,-c,f,d]),(s,o)=>s===3?nt:o===6?q:ce,.38,10,1),t.plate(a([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,re,.095),t.plate(a([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,it,.11),t.plate(a([[115,127],[163,136],[163,221],[118,224]]),46,50,nt,.05),t.plate(a([[114,244],[168,244],[165,251],[117,251]]),46,50,nt),Qt(t,r,r*164,1,222,286,19,e,0),t.at(r*76,0,-252,[0,-r*.116,0],()=>Qt(t,r,13*r,0,0,383,17,e,0)),t.at(r*52,0,-495,[0,-r*.135,0],()=>Qt(t,r,7*r,0,0,125,13,e,0)),t.box(r*61,0,499,69,74,53,q),t.tube(r*134,-7,365,27,156,q,12),e){Jt(t,!1,138*r,48.28,301,10);for(let s=0;s<4;s++){const o=r*(48+s*7.6),c=48+s*5.21,l=-342+112*s;gt(t,o,c,l,-.046,18+s,66+s*6,!0,ce)}for(let s=0;s<21;s++){const o=-350+s*19.4,c=48+s*.942,l=r*(27+s*.659);t.box(l,c+1.51,o,3.01,3.59,14.6,W,[-.046,0,0]),s%3===2&&t.box(l,c+3.64,o,1.48,.86,3.16,ft)}gt(t,92*r,68,134,.019,23,149,!0,re),gt(t,48*r,66,384,.037,19,92,!0,q);for(let s=0;s<6;s++){const o=57+s*44;t.hull([[o-12,5,34,58,.22,111*r],[o,7,36,72,.26,111*r],[o+18,5,35,68,.24,111*r]],s===2?nt:q),t.box(111*r,70,o,6,4,3.1,ce)}for(let s=0;s<17;s++)t.box(r*124,50,7+s*6,23,3,4.1,s%2?W:ve),t.box(r*82,46,393+s*5.5,49-s*1.6,24,4.56,q,[.132,0,0]);for(let s=0;s<56;s++){const o=n(-478,352),c=r*(42+.059*(o+475)),l=42+Math.min(24,.043*(o+478));t.box(c+n(-12,12),l,o,n(3,13),n(1,10),n(4,18),Ut(it,n(.36,1)))}for(let s=0;s<4;s++)ct(t,r*143,42,106+s*69,26,13,32,2,W,!1),Lt(t,r*143,56,106+s*69,n(11,29),q)}}if(t.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],nt),e)for(let r=0;r<150;r++){const a=-548+r*6.32,i=Math.min(29,10+(a+548)*.033),s=Math.min(67,26+.047*(a+548));for(const o of Te)t.box(o*i,s+2,a,1.83,1.84,3,r%11?ve:no);r%12===0&&t.box(0,s+1.7,a,i*1.82,1.3,1.2,it)}ct(t,-60,62,259,91,60,234,4,ce,e),ct(t,-63,121,299,61,43,96,3,it,e),ct(t,67,55,319,65,34,155,3,re,e);for(const r of Te)if(t.box(-60+r*38,93,265,24,7,137,re),t.box(-60+r*47,98,265,3,8,126,ce),e)for(let a=0;a<16;a++){const i=209+a*7;t.box(-60+r*50,97,i,5,3,4,a%4===3?W:q),t.beam([-60+r*47,96,i],[-60+r*31,76,i],1.44,W)}if(Lt(t,-64,157,309,58,q),Lt(t,-49,121,220,49,q),e)for(let r=0;r<8;r++)Lt(t,n(-83,-39),155,n(276,318),n(10,36),W)}function Fa(t,e){t.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(r,a)=>r===1?De:a===2?mt:Ie,.61,e?28:10,e?2:1);for(const r of Te){const a=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],i=a.map(([s,o,c,l,f])=>[s,o,c,l,0,f*r]);t.fair(i.map(([s,o,c,l,f,d])=>[s,o*.918,c*.59,l*.51,f,d]),W,.42,10,1);for(const s of Te)t.fair(i.map(([o,c,l,f,d,h])=>[o,c*.95,s>0?13:l*.97,s>0?f+12:-14,d,h]),(o,c)=>o===0||o===3?De:c%4===2?o<7?mt:W:c%4===0?Ie:o===8?q:ce,.55,e?24:8,e?2:1);t.hull([[-72,41,-34,36,.1,115*r],[93,98,-58,46,.3,109*r],[281,67,-49,39,.21,89*r]],Ie),Aa(t,r,a,e),t.tube(116*r,0,267,39,105,W,12);for(let s=1;s<a.length-1;s++){const[o,c,l,f,d]=a[s],[h,g,,,v]=a[s+1],u=v+g-d-c,m=h-o;t.at(r*(d+c+u*.5-13),0,o+m*.5,[0,r*Math.atan2(u,m),0],()=>{Qt(t,r,0,0,0,Math.hypot(u,m)*.98,13,e,1)}),e&&(t.at(r*d,f+11,o,[0,0,0],()=>{for(let y=-2;y<=2;y++)t.box(y*5,0,2,3,9,21,y%2?q:De)}),(s===3||s===6)&&ct(t,d*r,f+4,o,41,17,66,3,De,!0))}if(e){Jt(t,!0,r*244,98,-89,21),gt(t,r*213,89,45,.086,29,114,!0,De),gt(t,r*246,92,-208,-.104,35,91,!0,De),gt(t,r*246,-78,-208,.104,33,64,!0,W);for(let s=0;s<9;s++){const o=-.85+s*.209,c=r*(106+Math.cos(o)*151),l=-92+Math.sin(o)*283,f=102-32*o*o;t.at(c,f,l,[0,-r*o*.6,0],()=>{t.at(0,-2,0,[0,.269*r,-.056*r],()=>{const d=38+10*Math.cos(s*1.739);t.fair([[-16,d*.24,-19,-5],[-8,d*.88,-24,2],[0,d,-25,5],[7,d*.83,-22,3],[19,d*.29,-26,-4]],(h,g)=>h===1?q:g===2?Ie:W,.535,12,2),t.coat(()=>t.tube(0,3,0,2.16,d*1.87,s%3===0?De:q,9,[0,Math.PI/2,0]),ue.satin);for(let h=-4;h<5;h++)t.box(h*d*.2,4.88,0,3.82,2.93,4.3,h===3?ft:ve)})})}for(let s=0;s<9;s++)t.tube(r*142,58,51+13*s,5,71,s%3?q:W,8,[0,Math.PI*.5,0]),t.box(r*112,66,51+13*s,8,3,6,Dt)}}for(const r of Te)t.at(0,0,0,[0,0,0],()=>{t.hull([[-452,4,-7,7,.18,107*r],[-340,22,-21,19,.34,182*r],[-190,28,-26,27,.17,187*r],[5,23,-33,39,.29,157*r]],(a,i)=>i===2?De:i===6?q:Ie)}),ct(t,r*99,44,96,33,41,77,4,mt,e);const n=e?58:20;t.at(0,88,-14,[-Math.PI/2,0,0],()=>{t.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(r,a)=>r===1||r===6?De:r===2||r===5?a%3===1?ft:ve:r===8?ce:Ie,n)}),Ta(t,e),Lt(t,0,182,-14,73,De),ct(t,0,65,173,81,36,132,4,q,e)}const z0=t=>t?.565:.67;function Ia(t,e){const n=new io(72,t?182:641);t?Fa(n,e):(Pa(n,e),La(n,e)),ka(n,t,e);for(const[r,a,i,s]of k0[t])M0(n,r,a,i,s,t,e);return t?Da(n,e):Ea(n,e),n}function ja(){const t=new Yt(w(),13),e=new _,n=new m0;return{set(r,a){e.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(a.matrixWorld),n.setFromProjectionMatrix(e,r.coordinateSystem,r.reversedDepth)},visible(r){return t.center.copy(r),n.intersectsSphere(t)}}}function qa(t,e,n,r,a,i,s,o){const c=new Ct,l=r.shadowSize,f=Ge(l,2670,10500,a),d=Array.from({length:6},()=>new So(0,0,0,0)),h={...n.shared,silhouette:{value:f.map},fleetLight:{value:new _},pitch:{value:1/l},shadowPixel:{value:.98*5340/l},bursts:{value:d}},g=wa(e,a,t,s,h),v=lo(h,!0),u=lo(h),m=lo(h,!1,!0),y=new DataView(o);let p=0;const x=(F,P,pe=!0)=>{const A=F.mesh(new Ct,P).geometry;if(pe){const D=y.getUint32(p,!0);if(D!==A.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const se=new Uint8Array(o,p+4,D);if(A.setAttribute("access",new Kt(se,1,!0)),p+=D+4,P===v){const Z=new Uint8Array(o,p,D*3);A.setAttribute("returnLight",new Kt(Z,3,!0)),p+=Z.length}}return A},M=[0,1].map(F=>[!1,!0].map(P=>x(Ia(F,P),v).scale(1,z0(F),1))),S=[0,1].map(F=>[!1,!0].map(P=>{const pe=P?m:u,A=new ko(x(Ca(F,P),pe),pe,112);return P&&g.add(A),A.instanceMatrix.setUsage(Pt),A.frustumCulled=!1,t.add(A),A})),b=new io(2);b.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),b.box(-.21,.12,-.06,.31,.25,1.18,2435116);const T=new ko(x(b,u,!1),u,470);T.frustumCulled=!1,T.instanceMatrix.setUsage(Pt),t.add(T);const R=ye(718),V=new N,L=w(),k=w(),z=Array.from({length:80},()=>({r:R(.18,1.24),speed:R(.34,1.1),dir:w(R(-1,1),R(-1,1),R(-1,1)).normalize(),spin:w(R(-1,1),R(-1,1),R(-1,1)).normalize()}));function E(F){T.count=0;for(const P of F.blasts){if(!P.live||P.kind||P.p.distanceToSquared(F.pilot.p)>1650**2)continue;const pe=P.age/P.ttl;for(let A=0;A<10&&T.count<470;A++){const D=z[(A+Math.floor(P.seed))%z.length];k.copy(P.p).addScaledVector(D.dir,(.08+2.86*pe*D.speed)*P.size),V.setFromAxisAngle(D.spin,P.age*(1+D.r*5)+P.seed),L.setScalar(D.r*(1-Y.smoothstep(pe,.67,1))),T.setMatrixAt(T.count++,U.compose(k,V,L))}}T.instanceMatrix.needsUpdate=!0}for(const F of i){const P=new wt(M[F.side][+(F.p.length()<3500)],v);P.matrix.copy(F.transform),P.matrixAutoUpdate=!1,P.castShadow=!0,c.add(P),F.mesh=P}f.draw(e,c,w(0,0,-1125),s);const j=Ma(c);t.add(c);const U=new _,ne=w(1,1,1),C=w(),I=[],Q=new $t(w(),s),O=new $t;function K(F){Q.origin.copy(F);for(const P of i)if(!(Q.distanceSqToPoint(P.p)>P.radius*P.radius)&&(O.copy(Q).applyMatrix4(P.inv),P.mesh.geometry.boundsTree.raycastFirst(O,vt)))return!0;return!1}const je=ja();function we(F,P){je.set(P,t),E(F),h.fleetLight.value.copy(t.matrixWorld).invert().premultiply(f.matrix);for(const A of S)for(const D of A)D.count=0;const pe=Math.min(520,119*P.projectionMatrix.elements[5])**2;g.begin();for(const A of F.craft)if(!A.death){const D=A.p.distanceToSquared(F.pilot.p)<pe&&je.visible(A.p),se=S[A.side][Number(D)];se.material===m&&g.assign(A,se.count),se.setMatrixAt(se.count++,U.compose(A.p,A.q,ne))}g.draw();for(const A of S)for(const D of A)D.instanceMatrix.clearUpdateRanges(),D.count&&(D.instanceMatrix.addUpdateRange(0,D.count*16),D.instanceMatrix.needsUpdate=!0);for(const A of i)A.mesh.geometry=M[A.side][+(F.pilot.p.distanceToSquared(A.p)<3500**2)];I.length=0;for(const A of F.blasts)A.live&&(A.energy=A.size*A.size*Math.exp(-4*A.age/A.ttl),A.power=A.energy/(100+A.p.distanceToSquared(F.pilot.p)),I.push(A));I.sort((A,D)=>D.power-A.power);for(let A=0;A<d.length;A++){const D=I[A];if(!D){d[A].w=0;continue}C.copy(D.p).applyMatrix4(t.matrixWorld),d[A].set(C.x,C.y,C.z,D.energy*1.61)}n.shared.flashLight.value.copy(d[0]),n.shared.occlusion.value=K(F.pilot.p)?.052:1,C.set((F.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(F.pilot.q).applyQuaternion(t.quaternion),n.shared.ionLight.value.set(C.x,C.y,C.z,F.flash*136)}return{update:we,clearance:j}}const A0=`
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
`,T0=`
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
`;function Ua(t,e,n,r,a){const c=t.extensions.has("EXT_color_buffer_float")?O0:W0,l=new oo(896,896,{type:c,depthBuffer:!1}),f=new u0,d=new _,h=new qt({uniforms:{turbulence:a,frame:{value:d}},depthTest:!1,depthWrite:!1,vertexShader:`
      attribute vec3 start, tile;
      attribute vec4 style;
      uniform mat4 frame;
      varying vec2 state,coord;
      ${A0}
      void main(){
        vec3 p=(frame*vec4(start,1.)).xyz;
        coord=position.xy;
        projectCloud(p,coord,style.x,mat3(frame));
        state=style.zw;
        gl_Position=vec4((tile.xy+tile.z*coord)*2.-1.,0.,1.);
      }`,fragmentShader:`
      varying vec2 state,coord;
      ${T0}
      void main(){
        gl_FragColor=plume(state.x,state.y,fwidth(coord.x));
      }`}),g=new wt(n.geometry,h);g.frustumCulled=!1;function v(){const b=t.getRenderTarget();t.setRenderTarget(l),t.render(g,f),t.setRenderTarget(b)}n.geometry.instanceCount=1,n.geometry.attributes.style.setX(0,1),d.makeTranslation(0,0,-2),v(),n.geometry.instanceCount=0;const u={value:!1};Object.assign(n.material.uniforms,{plumes:{value:l.texture},cached:u});let m;n.onBeforeRender=(b,T,R)=>{u.value=R===m};const y=new _,p=new m0,x=new Yt,M=new c0,S=new _;return b=>{m=b;const T=n.geometry,{start:R,style:V}=T.attributes;d.multiplyMatrices(b.matrixWorldInverse,e.matrixWorld),y.multiplyMatrices(b.projectionMatrix,d),p.setFromProjectionMatrix(y,b.coordinateSystem,b.reversedDepth),M.copy(b.position).applyMatrix4(S.copy(e.matrixWorld).invert());const L=(b.projectionMatrix.elements[5]*t.domElement.height/128)**2;let k=0;for(let z=0;z<T.instanceCount;z++)x.center.fromBufferAttribute(R,z),x.radius=V.getX(z),k<49&&x.center.distanceToSquared(M)<x.radius**2*L&&p.intersectsSphere(x)?(r.setXYZ(z,(k%7+.5)/7,(Math.floor(k/7)+.5)/7,.5/7),k++):r.setXYZ(z,0,0,0);r.clearUpdateRanges(),r.addUpdateRange(0,T.instanceCount*3),r.needsUpdate=!0,k&&v()}}const Ha=`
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
${A0}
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
}`,Oa=`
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
${T0}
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
    float h=exp(-r*6.)*.29+exp(-r*r*27.)*.79;
    vec3 c=tint*(h+exp(-r*r*123.)*3.3)+vec3(.98,.98,1.)*exp(-r*r*213.)*4.;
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
}`;function No(t,e,n,r,a,i){const s=new B0(2,2),o=new _0;o.setIndex(s.index),o.setAttribute("position",s.getAttribute("position"));const c=(m,y)=>{const p=new p0(new Float32Array(r*y),y);return o.setAttribute(m,p),p.setUsage(Pt)},l=c("start",3),f=c("stop",3),d=c("style",4),h=new qt({vertexShader:Ha,fragmentShader:Oa,uniforms:a?{turbulence:a}:{noise:{value:e}},defines:a?{HOT_GAS:1}:{},transparent:!0,depthWrite:!1,blending:n?N0:Q0,side:vt,forceSinglePass:!0}),g=new wt(o,h);g.frustumCulled=!1,g.renderOrder=n?3:4,t.add(g);const v=a&&Ua(i,t,g,c("tile",3),a);let u=0;return{add(m,y,p,x,M,S){u>=r||(l.setXYZ(u,m.x,m.y,m.z),f.setXYZ(u,y.x,y.y,y.z),d.setXYZW(u,p,x,M,S),u++)},submit(m){o.instanceCount=u;for(const y of[l,f,d])y.clearUpdateRanges(),u&&y.addUpdateRange(0,u*y.itemSize),y.needsUpdate=!0;u&&v&&v(m),u=0}}}function Wa(t,e,n,r,a){const i=No(t,e,!1,3200),s=No(t,e,!0,370,r,a),o=w(),c=w(),l=w(),f=w(),d=ye(514),h=Array.from({length:97},()=>w(d(-1,1),d(-1,1),d(-1,1)).normalize().multiplyScalar(d(.21,1))),g=[];for(const v of n)for(const[u,m,y,p]of k0[v.side])g.push({p:w(u,m*z0(v.side),y+4).applyMatrix4(v.transform),size:p*v.scale*3.6,side:v.side});return function(u,m){const y=u.pilot.p;for(const p of g)i.add(p.p,p.p,p.size,1,p.side,.81);for(const p of u.craft){if(p.death||p.waiting)continue;const x=y.distanceTo(p.p);if(u.stage!=null&&x>15500)continue;const M=f.subVectors(y,p.p).normalize().dot(l.set(0,0,1).applyQuaternion(p.q));if(!(M<-.23))for(const[S,b,T,R]of p.exhausts??S0[p.side]){o.set(S,b,T+.25).applyQuaternion(p.q).add(p.p),c.set(S,b,T+2.3).applyQuaternion(p.q).add(p.p);const V=Math.max(R*(p.side?3.34:4.11),Math.min(10,x*.006));i.add(o,o,V,1,p.side,(p.side?.41:.52)+M*.29),x<360&&i.add(o,c,R*2.01,0,p.side,.3)}}if(u.vessels)for(const p of u.vessels){if(p.death||!p.exhausts.length||y.distanceToSquared(p.p)>2e4**2)continue;const x=f.subVectors(y,p.p).normalize().dot(l.set(0,0,1).applyQuaternion(p.q));if(!(x<-.1))for(const[M,S,b,T]of p.exhausts)o.set(M,S,b+1).applyQuaternion(p.q).add(p.p),i.add(o,o,T*3.8,1,p.side,x*.81+.27)}for(const p of u.pulses)if(p.live){const x=p.p.distanceTo(y);if(u.stage!=null&&x>18e3)continue;const M=p.large?4.41:p.player?.57:1.041,S=p.large?.063:p.player?.013:.023;f.copy(p.velocity),u.inheritMotion&&p.owner.velocity&&f.sub(p.owner.velocity),c.copy(p.p).addScaledVector(f,-Math.min(S,p.age+.002)),i.add(p.p,c,M+x*.00118,0,p.side,p.large?.81:p.player?1.4:.81),x<860&&i.add(p.p,p.p,M*2.8,1,p.side,.43)}u.flash>0&&(o.set(u.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(u.pilot.q).add(y),i.add(o,o,1.9,1,0,u.flash*32));for(const p of u.blasts)if(p.live){const x=p.age/p.ttl,M=p.p.distanceTo(y);if(u.stage!=null&&M>19e3)continue;const S=p.size*(.15+.98*Math.sqrt(x)),b=Math.exp(-x*6.8),T=Y.smoothstep(M/p.size,1.7,8),R=(.067+T*.363)*b;if(R>.004&&i.add(p.p,p.p,p.size*(1.42+T*1.03+b),1,2,R),!p.kind){s.add(p.p,p.p,S*(r?1.32:1),2,x,p.seed);const L=r?0:3;for(let k=1;k<=L;k++)l.copy(h[(k*31+Math.floor(p.seed))%h.length]),o.copy(p.p).addScaledVector(l,S*.83),s.add(o,o,S*(.33+k*.12),2,Math.min(1,x+k*.043),p.seed+k*3)}const V=M>2500?3:M>860?11:31;if(x<.79)for(let L=0;L<V;L++)l.copy(h[(L+Math.floor(p.seed))%h.length]),o.copy(p.p).addScaledVector(l,p.size*(.16+3.37*x)),c.copy(o).addScaledVector(l,-p.size*.24),i.add(o,c,Math.max(.082,p.size*.013),0,2,Math.exp(-x*3.1))}if(u.nodes)for(const p of u.nodes){if(!p.death||p.p.distanceToSquared(y)>10700**2)continue;const x=u.time-p.death;for(let M=11;M>=0;M--){const S=(x+M*.73)%8.76;if(S>x)continue;const b=p.seed+M*1.731,T=S/8.76;o.copy(p.p),o.x+=S*(12+S*2.3)+16*Math.sin(b+S*.58),o.y+=-93+S*42+16*Math.cos(b),o.z+=S*7+23*Math.sin(b),s.add(o,o,74+105*T,2,.37+.62*Math.sqrt(T),b)}o.copy(p.p),o.y-=92,i.add(o,o,148,1,2,.53+.14*Math.sin(9*x))}i.submit(),s.submit(m)}}function L0(){const t=[],e=(r,a,i,s,o,c,l,f)=>{const d=w(a,i,s),h=new N().setFromEuler(new to(c,o,l,"YXZ")),g=new _().compose(d,h,w().setScalar(f)),v={p:d,q:h,scale:f,transform:g,side:r,inv:g.clone().invert(),radius:f*(r?530:665)};return t.push(v),v};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const n=ye(322);for(let r=0;r<38;r++){const a=n(4900,11100),i=r<23?n(-.99,.99):n(1.05,5.3);e(r%2,a*Math.sin(i),a*n(-.665,.33),-a*Math.cos(i),n(-3,3),n(-.55,.55),n(-.7,.7),n(.56,1.38))}return t}function Ba(t){const e=[];for(const n of t){if(n.p.length()>5600)continue;const r=(a,i,s,o,c,l)=>{const f=w(a,i,s).applyMatrix4(n.transform),d=w(o,c,l).multiplyScalar(n.scale);e.push({p:f,q:n.q,inverse:n.q.clone().invert(),radius:d,reach:Math.max(o,c,l)*n.scale})};if(n.side){r(0,0,30,318,105,368);for(const a of[-1,1])r(a*172,0,-113,123,78,368)}else r(0,0,-120,109,65,531),r(0,3,288,175,81,326),r(-62,80,267,58,112,158)}return e}const{clamp:ho}=Y,Re=w(),Qo=w(),Ko=w(),J=w(),$e=w(),Xe=w(),Wt=w(),Ve=w(),de=w(),Go=new _,Yo=new N,$o=new N,uo=w(0,1,0),po=w(0,0,-1),Xo=3820,R0=2190,Zo=()=>({p:w(),velocity:w(),q:new N,hp:3}),Jo=()=>({live:!1,p:w(),velocity:w(),ttl:0}),e0=(t,e)=>Array.from({length:t},e);class _a{constructor(e=L0(),n=null,r=!0){this.obstruction=n,this.ships=e,this.zones=Ba(e),this.pilot=Zo(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=e0(368,Jo),this.blasts=e0(96,Jo),this.cooldowns=e.map((a,i)=>i%5*.113),this.beamIndex=this.blastIndex=0,this.rng=ye(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,r&&this.fireTeams()}fireTeams(){const e=this.rng,n=(r,a,i,s,o,c,l,f,d=0,h=48)=>{const v={id:this.wings.length,side:r,home:w(a,i,s),course:w(),members:[],retask:d,hold:d,enemy:null};this.wings.push(v);const u=w(o,c,l).normalize(),m=new N().setFromRotationMatrix(Go.lookAt(w(),u,uo));for(let y=0;y<6;y++){const p=Zo(),x=Math.ceil(y/2),M=y%2?1:-1,S=w(M*h*x,x?e(-.52,.52)*h:0,x*h*e(.62,1.23));p.p.copy(S).applyQuaternion(m).add(v.home),p.velocity.copy(u).multiplyScalar(f),p.q.copy(m),Object.assign(p,{id:this.craft.length,slot:y,wing:v,off:S,side:r,speed:f,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:w(),avoid:w(),phase:e(0,ge)}),v.members.push(p),this.craft.push(p)}};n(0,-28,2,-44,.08,-.084,-1,119,1.7,36),n(0,36,9,-50,-.16,-.056,-1,103,1.31,31),n(1,1,0,-388,.009,.003,-1,113,4.1,52),n(1,251,-46,-427,-1,.216,.41,148,3,36),n(0,-461,-104,-795,1,.34,-.518,193,3.76),n(1,-370,29,-1103,.669,-.107,1,214,2.1),n(1,493,-383,-689,-.847,.46,.04,201,1.3),n(0,695,239,-1712,-1,-.25,.4,202,3.25),n(1,-24,-363,-1460,.48,.15,1,171,2.24),n(0,-116,137,-1293,-.41,-.336,1,171,1.7),n(1,704,163,-1420,-.86,-.44,.36,199,2.1),n(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),n(1,461,177,854,-.32,-.21,-1,180,3.75),n(0,-216,-343,750,.15,.36,-1,173,3.61);for(let r=14;r<28;r++){const a=e(0,ge),i=e(890,2710);n(r%2,i*Math.cos(a),e(-720,550),-970+i*Math.sin(a),-Math.cos(a),e(-.34,.34),-Math.sin(a),e(164,263),e(1,5),e(36,74))}n(1,-510,-602,-2025,.82,-.5,.11,218,4.2),n(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),n(1,820,902,-678,-1,-.39,-.2,210,2.74),n(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[r,a,i,s,o]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const c=this.craft[r];c.p.set(a,i,s),c.q.multiply($o.setFromAxisAngle(po,o))}for(let r=0;r<68;r++){const a=this.craft[12+Math.floor(e(0,58))],i=this.craft[12+Math.floor(e(0,58))];if(a.side!==i.side){const s=this.pulse(a.p,a.side,i.p,a,!1),o=e(.1,.83)*Math.min(s.ttl,a.p.distanceTo(i.p)/1030);s.p.addScaledVector(s.velocity,o),s.age=o,s.ttl-=o}}for(const[r,a,i,s,o]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const c=this.burst(Ve.set(a,i,s).applyMatrix4(this.ships[r].transform),o);c.age=e(.06,.51)}}burst(e,n,r,a=0){const i=this.blasts[this.blastIndex++%this.blasts.length];return i.live=!0,i.p.copy(e),r?i.velocity.copy(r).multiplyScalar(.28):i.velocity.setScalar(0),i.size=n,i.kind=a,i.age=0,i.seed=this.rng(0,95),i.ttl=a?.32:n>39?this.rng(2.7,4.7):this.rng(1.01,2.12),i}pulse(e,n,r,a,i){const s=this.pulses[this.beamIndex++%this.pulses.length];s.live=!0,s.p.copy(e),s.owner=a,s.side=n,s.large=i,s.player=a===this.pilot,s.velocity.subVectors(r,e);const o=s.velocity.length(),c=i?1560:this.inheritMotion?s.player?Xo:R0:s.player?1610:1030;if(s.velocity.setLength(c),this.inheritMotion&&a.velocity&&s.velocity.add(a.velocity),s.ttl=i?o/c:this.inheritMotion?s.player?.74:1.04:s.player?1.25:1.67,s.blocked=!1,this.obstruction){const l=s.velocity.length(),f=this.obstruction(e,Xe.copy(s.velocity).normalize(),s.ttl*l,a.transform?92:0);f<s.ttl*l-.001&&(s.blocked=!0,s.ttl=f/l)}return s.age=0,s}task(e){const n=e.members.find(l=>!l.death);if(e.lead=n,!n)return;const r=this.rng;let a=1/0,i;for(const l of this.wings){if(e.side===l.side)continue;const f=l.members.find(h=>!h.death);if(!f)continue;const d=f.p.distanceToSquared(n.p)*r(.56,1.48);d<a&&(a=d,i=f)}const s=n.p.distanceToSquared(this.pilot.p)<4800**2,o=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const l=e.id%2?1:-1;e.course.set(l*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(o||r()<.43||!i){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const l=o&&s?438:1830;e.course.add(Ve.set(r(-l,l),r(-.56,.56)*l,r(-l,l))),s||e.course.lerp(Ve.set(0,0,-800),.6)}else e.enemy=i;e.retask=this.time+r(2.91,6.04)}steer(e,n){const r=e.wing,a=r.lead,i=this.time;if(e.death||!a)return;r.enemy&&!r.enemy.death?J.copy(r.enemy.p).addScaledVector(r.enemy.velocity,.41):J.copy(r.course),a!==e&&a.p.distanceToSquared(e.p)<740**2&&(Ko.copy(e.off).applyQuaternion(a.q).add(a.p).addScaledVector(a.velocity,.65),J.lerp(Ko,r.enemy?.67:.89));const o=r.id>=28,c=e.p.distanceToSquared(this.pilot.p)>(o?1150:3500)**2;c&&J.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&i>r.hold&&!c&&!o&&J.lerp(e.attack.p,a===e?.47:.26),J.x+=Math.sin(e.phase+i*.965)*51,J.y+=Math.cos(e.phase*.43+i*.76)*58,e.accel.subVectors(J,e.p).setLength(o?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(c?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const f of this.craft){if(f===e||f.death)continue;const d=e.p.distanceToSquared(f.p);d<2809&&e.avoid.addScaledVector(Ve.subVectors(e.p,f.p),Math.min(29,6520/(d+19))*(1-d/2809))}$e.copy(e.p).addScaledVector(e.velocity,.71);for(const f of this.zones){if(f.p.distanceToSquared($e)>(f.reach+97)**2)continue;Xe.subVectors($e,f.p).applyQuaternion(f.inverse),Ve.copy(f.radius).addScalar(82);const d=Xe.divide(Ve).length();d<1.46&&(Xe.divide(Ve).normalize().applyQuaternion(f.q),e.avoid.addScaledVector(Xe,ho(1.46-d,0,1)*860))}const l=this.pilot.p.distanceTo(e.p);l<54&&i>.29&&e.avoid.addScaledVector(Xe.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-l)),i<r.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,n){if(e.death){if(e.death-=n,e.death>0)return;e.death=0;let s=this.ships[e.side?1:0];for(let o=0;o<27;o++){const c=this.ships[o];c.side===e.side&&c.p.distanceToSquared(this.pilot.p)<s.p.distanceToSquared(this.pilot.p)&&(s=c)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(s.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const r=this.time;(this.tick+e.id)%6===0&&this.steer(e,n),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(Ve.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,n).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,n),Re.copy(e.velocity).normalize(),Qo.crossVectors(Re,uo).normalize();const a=ho(Qo.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(r*2+e.phase);if(e.bank+=(a-e.bank)*(1-Math.exp(-4.6*n)),Yo.setFromRotationMatrix(Go.lookAt(Ve.setScalar(0),Re,uo)).multiply($o.setFromAxisAngle(po,e.bank)),e.q.slerp(Yo,1-Math.exp(-6*n)),r>=e.seek){let s=.21,o=null;for(const c of this.craft){if(c.side===e.side||c.death)continue;de.subVectors(c.p,e.p);const l=de.length();if(l>1360||l<23)continue;const f=Re.dot(de)/l-l*26e-5;f>s&&(o=c,s=f)}if(e.side&&!this.respawn&&r>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const c=Re.dot(de.subVectors(this.pilot.p,e.p).normalize());c>.68&&(c>s||e.id%9===4)&&(o=this.pilot)}e.attack=o,e.seek=r+this.rng(.34,.71)}const i=e.attack;if(i&&!i.death&&r>e.next){const s=i.p.distanceTo(e.p),o=i===this.pilot?29:19;J.copy(i.p).addScaledVector(i.velocity,s/1030),J.add(Ve.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(o)),Re.dot(de.subVectors(J,e.p).normalize())>.57&&this.pulse(e.p,e.side,J,e,!1),e.next=r+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let n=0;n<this.ships.length;n++){if(this.time<this.cooldowns[n])continue;const r=this.ships[n],a=this.ships[n>=16&&n<27?16+(n-16+1+Math.floor(e(0,5)))%11:(n+1+Math.floor(e(0,4))*2)%16];if(r.side===a.side){this.cooldowns[n]+=1;continue}const i=r.side?112:80,s=$e.set(e(-i,i),r.side?55:48,e(-280,280)).applyMatrix4(r.transform),o=this.craft[Math.floor(e(0,this.craft.length))];if(n<16&&r.side!==o.side&&!o.death&&o.p.distanceToSquared(s)<1800**2)this.pulse(s,r.side,J.copy(o.p).addScaledVector(o.velocity,.52),r,!1);else{const c=J.set(e(-77,77),a.side?55:48,e(-291,272)).applyMatrix4(a.transform);this.pulse(s,r.side,c,r,!0)}this.cooldowns[n]=this.time+(n<10?e(.51,1.49):n<27?e(1.27,2.48):e(3.3,5.8))}}select(e=null){const n=this.pilot;e?Re.copy(e.direction):Re.copy(po).applyQuaternion(n.q);let r=this.inheritMotion?.99927:.9958,a=-2;this.target=this.threat=null;for(const i of this.craft){if(i.death||!i.side)continue;de.subVectors(i.p,n.p);const s=de.length(),o=e?Ve.subVectors(i.p,e.origin).normalize().dot(Re):de.dot(Re)/Math.max(.01,s),c=o-22e-5*s;c>a&&(this.threat=i,a=c);const l=o-s*(this.inheritMotion?9e-8:19e-7)+(i===this.lock?this.inheritMotion?48e-5:.0012:0);if(s<1760&&l>r){if(this.obstruction&&this.obstruction(n.p,Xe.copy(de).normalize(),s)<s-5)continue;r=l,this.target=i}}this.lock=this.target}release(e=null){const n=this.pilot;this.next=this.time+(this.inheritMotion?.172:.102);const r=this.fired++%2*2-1;$e.set(5.07*r,-.28,-2).applyQuaternion(n.q).add(n.p);const a=this.target;if(!a)J.copy(e?.origin??n.p).addScaledVector(Re,600);else{J.copy(a.p),de.copy(a.velocity),this.inheritMotion&&de.sub(n.velocity);for(let i=0;i<2;i++)J.copy(a.p).addScaledVector(de,$e.distanceTo(J)/(this.inheritMotion?Xo:1610))}this.pulse($e,0,J,n,!1),this.flash=.068}impact(e,n){if(e.live=!1,n===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const r=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,r-this.shield)),this.shield=Math.max(0,this.shield-r),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(n.p,48,n.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),n.hp-=e.player?1.23:this.inheritMotion?.18:1,n.hp>0){this.burst(e.p,8,n.velocity,1);return}n.death=this.rng(4,8),this.burst(n.p,26,n.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,n){const r=Math.min(e.ttl,n);if(e.age+=r,e.ttl-=n,e.p.addScaledVector(e.velocity,r),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let a=null,i=1/0;for(let s=e.side?-1:0;s<this.craft.length;s++){const o=s<0?this.pilot:this.craft[s];if(o.side===e.side||o.death||o.p.distanceToSquared(e.p)>120**2)continue;de.subVectors(e.p,o.p),Wt.subVectors(e.velocity,o.velocity);const c=ho(de.dot(Wt)/Math.max(.01,Wt.lengthSq()),0,r),l=e.player?this.inheritMotion?7.3:9.7:o===this.pilot?8:8.5;de.addScaledVector(Wt,-c).lengthSq()<l*l&&-c<i&&(i=-c,a=o)}a&&(e.p.addScaledVector(e.velocity,i),this.impact(e,a))}step(e,n,r=null){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const a of this.wings)(this.time>=a.retask||a.lead?.death)&&this.task(a);for(const a of this.craft)this.move(a,e);this.resolveSpacing?.(),this.barrage(),this.select(r),n&&!this.respawn&&this.time>=this.next&&this.release(r);for(const a of this.pulses)a.live&&this.travel(a,e);for(const a of this.blasts)a.live&&(a.age+=e,a.p.addScaledVector(a.velocity,e),a.age>=a.ttl&&(a.live=!1))}}const oe=Y.clamp,fe=(t,e)=>1-Math.exp(-t*e),Na=new N().setFromEuler(new to(.274,-.455,.035,"YXZ")),t0=new N,mo=new N,Ze=w(),ke=w(),ut=w(),he=w(),Qa=314,Ka=586,Ai=964,Ga=1048;function V0(t,e,n){return e.throttleAxis&&(t.lever=oe(t.lever+e.thrust*n*.86,0,1)),e.brake&&(t.lever=0),t.jet=!!(e.throttleAxis&&t.air>.146),t.airbrake=!!(t.jet&&(e.drift||e.brake)),t.drifting=!!(!t.jet&&e.drift&&!e.brake),e.throttleAxis&&t.assist?t.lever:e.thrust}function E0(t,e,n,r,a){const i=Math.sin(n),s=Math.cos(n),o=(i*.98*Y.smoothstep(r,60,290)+e.yaw*.185)*a,c=e.yaw*1.31-n;return t.set(e.pitch*1.46*a+i*o,s*o-e.x*.43*a,e.roll?e.roll*2.56:oe(Math.atan2(Math.sin(c),Math.cos(c))*5.9,-3.4,3.4))}function go(t,e,n,r,a,i=!1){const s=Math.min(r*.43,a*.413),o=Math.hypot(e,n),c=Math.max(0,(o/s-.066)/.934),f=(i?.74*Math.tanh(c*(.39+.35*c)/.74):Math.min(1,c*(.39+.61*c)))/Math.max(.001,o);t.dx=e*f,t.dy=n*f}class Ti{constructor(e){this.world=e,this.up=w(),this.position=w(),this.orientation=new N,this.velocity=w(),this.spin=w(),this.vector=w(),this.angular=w(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.defense=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(Na),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=this.lever=0,this.jet=this.airbrake=this.drifting=!1,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(e,n,r){this.world&&(n=this.world.drive(this,n,e));const{position:a,orientation:i,velocity:s,spin:o}=this,{pitch:c,yaw:l,roll:f,brake:d}=n,h=V0(this,n,e),g=this.jet?0:n.x,v=this.jet?0:n.y,u=n.boost&&!this.drifting&&!this.airbrake,m=this.guided?1:2;(g||v||h||c||l||f||u)&&(this.departed=!0,this.lens&&(g||v||h||u)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+e*20)),this.jolt*=Math.exp(-5*e);const y=u&&!d?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*e)+Math.max(0,y-this.boost)*e*15),this.boost+=(y-this.boost)*fe(y?7.1:4.8,e);const p=1/(1+Math.max(0,s.length()/m-445)*49e-5);Ze.set(c*1.028*p,l*1.01*p,f*1.81*Math.sqrt(p));const x=n.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(x){const V=Y.smoothstep(this.air,.009,.37);ut.copy(this.up).applyQuaternion(mo.copy(i).invert());const L=V*Y.smoothstep(Math.hypot(ut.x,ut.y),.12,.52),k=Math.atan2(ut.x,ut.y)-this.bank,z=this.bank+L*Math.atan2(Math.sin(k),Math.cos(k));!f&&L>0&&(this.bank=Math.atan2(Math.sin(z),Math.cos(z)));const E=(this.battle?1.45:1.1)*p*(1-.32*V),j=c*E+L*(1-Y.smoothstep(Math.abs(c),0,.21))*oe(ut.z*1.16,-.57,.57),U=l*E,C=oe(l*(1.57-.58*V)-g*(.47-.16*V),-1.49,1.49)-z,I=f?f*2.18:oe(Math.atan2(Math.sin(C),Math.cos(C))*4.56,-2.86,2.86);Ze.set(Math.cos(this.bank)*j+Math.sin(this.bank)*U,Math.cos(this.bank)*U-Math.sin(this.bank)*j,I),this.jet&&E0(Ze,n,z,s.length(),p)}this.angular.subVectors(Ze,o).clampScalar(-1,1),o.lerp(Ze,fe(d?13:8.85,e)),x&&!f?this.bank=oe(this.bank+o.z*e,-Math.PI,Math.PI):this.bank=0;const M=o.length();if(M>1e-5&&(t0.setFromAxisAngle(Ze.copy(o).divideScalar(M),M*e),i.multiply(t0).normalize()),x){const V=Math.cos(o.z*e),L=Math.sin(o.z*e);o.set(V*o.x+L*o.y,V*o.y-L*o.x,o.z)}const S=u?1:this.airbrake?Math.min(h,.32):h,b=this.guided?157:this.battle?Ka:Qa;if(mo.copy(i).invert(),ke.copy(s).applyQuaternion(mo),he.set(g,v,-S).clampLength(0,1),d)he.copy(ke).multiplyScalar(-4.25).clampLength(0,179*m);else if(this.drifting)he.setScalar(0);else if(this.assist||this.guided){const V=this.battle?113+Math.min(490,1.29*Math.abs(ke.z)):m*65+Math.min(m*430,(this.guided?.62:1.07)*Math.abs(ke.z)),L=this.guided?0:e,k=2.24,z=(g*68-ke.x-o.y*ke.z*L)*k+o.y*ke.z,E=(v*68-ke.y+o.x*ke.z*L)*k-o.x*ke.z,j=Math.min(1,V/Math.max(.001,Math.hypot(z,E)));he.x=z*j,he.y=E*j,he.z=oe((he.z*(S<0?92:b+(482*m-b+(this.guided?5480:4998)*this.travel)*this.boost)-ke.z)*1.28,-m*((this.battle?149:76)+115*this.boost+74*this.kick),m*(this.battle?131:76)+154*this.travel)}else he.x*=48,he.y*=48,he.z*=m*(61+125*this.boost+54*this.kick);this.vector.lerp(Ze.set(he.x/57,he.y/57,he.z/180).clampScalar(-1,1),fe(13,e));const T=this.drifting?0:oe(-he.z/(103*m)+Math.max(0,-ke.z)*.00182,0,1.24);this.throttle+=(T-this.throttle)*fe(T>this.throttle?9.4:5.4,e),s.addScaledVector(he.applyQuaternion(i),e),this.world?.atmosphere(this,e);const R=this.guided?524+5610*this.travel:Ga+5086*this.travel;s.lengthSq()>R*R&&s.setLength(R),s.lengthSq()<1e-4&&s.setScalar(0),a.addScaledVector(s,e),this.range<2e4&&r?.(this),this.world?.contact(this)}}function Li(t,e,n){const r=new Set,a={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},i={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0,pointer:null},s=new Ot,o=new Ot;function c(){const{x:b,y:T}=o;i.pointer=b<0||T<0||b>=innerWidth||T>=innerHeight?null:s.set(2*b/innerWidth-1,1-2*T/innerHeight)}function l(b){if(b.pointerType==="touch"){i.pointer=null;return}o.set(b.clientX,b.clientY),c()}window.addEventListener("resize",()=>{i.pointer&&c()});const f=new Ot;let d=0,h=0;const g=new Ot;let v=!1;const u=b=>Number(r.has(b)),m=()=>{r.clear(),v=!1,d=h=0,Object.assign(i,{drag:!1,orbit:!1,dx:0,dy:0})},y={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyF:"regroup",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",b=>{b.ctrlKey||b.metaKey||b.altKey||b.target.tagName==="BUTTON"&&["Space","Enter"].includes(b.code)||((y[b.code]||b.code.startsWith("Arrow")||["Space","PageUp","PageDown"].includes(b.code))&&b.preventDefault(),!b.repeat&&(r.add(b.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","PageUp","PageDown","Space","ShiftLeft","ShiftRight"].includes(b.code)||b.code.startsWith("Arrow"))&&e("takeover"),y[b.code]&&e(y[b.code])))}),window.addEventListener("keyup",b=>r.delete(b.code)),window.addEventListener("blur",()=>{i.pointer=null,m()}),t.addEventListener("contextmenu",b=>b.preventDefault());const p=()=>{i.dx=i.dy=0};t.addEventListener("pointerleave",()=>{i.drag||(i.pointer=null,p())}),t.addEventListener("pointerenter",b=>{l(b),v=!!b.relatedTarget?.closest?.("button,#panel"),v&&(g.set(b.clientX,b.clientY),p())}),t.addEventListener("pointerdown",b=>{!b.isPrimary&&b.pointerType!=="touch"||(v=!1,t.setPointerCapture(b.pointerId),l(b),i.orbit=b.button!==0||b.altKey,i.orbit||(e("takeover"),b.pointerType!=="touch"&&(go(i,b.clientX-innerWidth*.5,b.clientY-innerHeight*.5,innerWidth,innerHeight,n.battle),r.add("Primary"))),i.orbit&&p(),i.drag=!0,f.set(b.clientX,b.clientY))}),t.addEventListener("pointermove",b=>{if(!i.drag&&b.pointerType==="touch"||i.drag&&!t.hasPointerCapture(b.pointerId))return;l(b);const T=b.clientX-f.x,R=b.clientY-f.y;if(i.orbit)i.yaw-=T*.0062,i.pitch=oe(i.pitch-R*.0062,-1.48,1.48),f.set(b.clientX,b.clientY);else if(b.pointerType==="touch")i.dx=oe(T/134,-1,1),i.dy=oe(R/134,-1,1);else{const V=b.clientX-innerWidth*.5,L=b.clientY-innerHeight*.5;if(v){const k=Math.hypot(b.clientX-g.x,b.clientY-g.y);if(k<64){const z=Y.smoothstep(k,7,64);go(i,V*z,L*z,innerWidth,innerHeight,n.battle);return}}v=!1,go(i,V,L,innerWidth,innerHeight,n.battle)}}),t.addEventListener("pointerup",()=>r.delete("Primary")),t.addEventListener("pointercancel",()=>{r.delete("Primary"),i.pointer=null,p()}),t.addEventListener("lostpointercapture",b=>{r.delete("Primary"),(i.orbit||b.pointerType==="touch")&&p(),i.drag=i.orbit=!1}),t.addEventListener("wheel",b=>{b.preventDefault(),i.zoom=oe(i.zoom*Math.exp(b.deltaY*(i.zoom<.64?.00149:72e-5)),i.minZoom??(i.inspection?.035:.64),1.75)},{passive:!1});const x=document.querySelector("#pad"),M=b=>{const T=x.getBoundingClientRect();d=oe((b.clientX-T.left-T.width/2)/37,-1,1),h=oe((T.top+T.height/2-b.clientY)/37,-1,1),x.firstElementChild.style.transform="translate("+d*33+"px,"+-h*33+"px)"};x.addEventListener("pointerdown",b=>{e("takeover"),x.setPointerCapture(b.pointerId),M(b)}),x.addEventListener("pointermove",b=>{x.hasPointerCapture(b.pointerId)&&M(b)}),x.addEventListener("lostpointercapture",()=>{d=h=0,x.firstElementChild.style.transform="none"});for(const b of document.querySelectorAll("[data-hold]"))b.addEventListener("pointerdown",T=>{e("takeover"),b.setPointerCapture(T.pointerId),r.add(b.dataset.hold)}),b.addEventListener("lostpointercapture",()=>r.delete(b.dataset.hold));function S(b){const T=a;return T.pointer=i.orbit?null:i.pointer,T.coordinated=!0,T.firing=!!u("Primary"),T.throttleAxis=!0,T.x=u("KeyE")-u("KeyQ"),T.y=u("PageUp")-u("PageDown"),T.thrust=h||u("KeyW")-u("KeyS"),T.roll=-d||u("KeyA")-u("KeyD"),T.mouse=!(u("ArrowUp")||u("ArrowDown")||u("ArrowLeft")||u("ArrowRight")),T.pitch=u("ArrowUp")-u("ArrowDown")||-i.dy,T.yaw=u("ArrowLeft")-u("ArrowRight")||-i.dx,T.drift=!!(u("ShiftLeft")||u("ShiftRight")),T.boost=!!u("Space")&&!T.drift,T.brake=!!u("KeyX"),i.orbit||(i.yaw=Math.atan2(Math.sin(i.yaw),Math.cos(i.yaw))*Math.exp(-5*b),i.pitch*=Math.exp(-5*b)),T}return{read:S,look:i,reset:m,neutral:p}}const{lerp:st,smoothstep:_e}=Y,Bt=t=>Math.atan2(Math.sin(t),Math.cos(t)),zt=w(),Ya=w(),Je=w(),vo=w(),o0=w(),et=w(),$a=new N,a0=new N,D0=.93;function Xa(t){const e=_e(t,3200,16800)*(1-_e(t,28400,39900));return(st(536,1350,_e(t,450,5100))+e*3020)*st(1.49,1.65,_e(t,8400,17400))}function eo(t){return Xa(t)*D0}function Za(t){return 1.54/(1+Math.max(0,t-1020)*61e-5)}function Ja(t,e,n,r=eo(t.altitude),a=1/D0){const{orientation:i,velocity:s,spin:o}=t,c=_e(t.air,.052,.24),l=V0(t,n,e),f=t.jet,d=Number(n.boost&&!t.airbrake&&!t.drifting&&!n.brake);t.jolt*=Math.exp(-5*e),t.kick=t.kick*Math.exp(-5.6*e)+Math.max(0,d-t.boost)*e*15,t.boost+=(d-t.boost)*fe(d?8:6,e);const h=s.length(),g=Za(h),v=g/1.54,{yaw:u,pitch:m,roll:y,x:p,y:x}=n;zt.copy(t.up).applyQuaternion(a0.copy(i).invert());const M=c*_e(Math.hypot(zt.x,zt.y),.1,.42),S=Bt(t.bank+M*Bt(Math.atan2(zt.x,zt.y)-t.bank)),b=Math.cos(S),T=Math.sin(S),R=oe(u*(n.mouse?1.08:1.31)-p*.26,-1.35,1.35),V=y?y*3.15:oe(Bt(R-S)*5.9,-3.4,3.4),L=t.drifting?2.33*v:g,k=_e(h,60,290);Je.set((b*m+T*u)*L,(b*u-T*m)*L,V).lerp(E0(Ya,n,S,h,v),c),t.angular.subVectors(Je,o).clampScalar(-1,1);const z=st(12.8,8.65,c);if(n.mouse){const O=Math.hypot(u,m),K=1-_e(O,.01,.15),je=fe(st(z-4.7*_e(O,.16,.66)*(1-.72*c),22,K),e);o.x+=(Je.x-o.x)*je,o.y+=(Je.y-o.y)*je;const we=y?Je.z:oe(Je.z,-2.32,2.32);o.z+=(we-o.z)*fe(y?z:10.35,e)}else o.lerp(Je,fe(z,e));const E=o.length();E>1e-6&&i.multiply($a.setFromAxisAngle(o0.copy(o).divideScalar(E),E*e)).normalize(),t.bank=y&&!f?0:Bt(S+o.z*e);const j=o.z*e*(1-c);o.set(Math.cos(j)*o.x+Math.sin(j)*o.y,Math.cos(j)*o.y-Math.sin(j)*o.x,o.z);const U=st(l,a,t.boost),ne=n.brake?0:t.airbrake?Math.min(.37,l)*r:r*U;if(!t.drifting){const O=n.brake?4.35:t.airbrake?2.2:d?3.48:h>ne?2.78:2.21;et.set((1-c)*p*128,(1-c)*x*128,-ne).applyQuaternion(i);const K=st(h,et.length(),fe(O,e));et.lengthSq()===0&&et.copy(s),et.setLength(K),s.lerp(et,fe(st(10.8,6.7,c),e)),s.dot(et)>0&&s.lengthSq()>.36*K*K&&s.setLength(K),f&&s.addScaledVector(t.up,-12.1*(1-k)*e),!f&&s.length()<.05&&ne===0&&s.setScalar(0)}t.position.addScaledVector(s,e),t.world.contact(t);const C=s.length();t.drag=Math.max(0,(h-C)/e);const I=Math.min(1,Math.sqrt(t.air)*(C/4110)**3*4.2);t.heat+=(I-t.heat)*fe(I>t.heat?1.65:.65,e);const Q=t.drifting||t.airbrake?0:oe(.94*U+(C-h)/(e*1350),0,1.24);t.throttle+=(Q-t.throttle)*fe(8,e),vo.copy(s).applyQuaternion(a0.copy(i).invert()),t.vector.lerp(o0.set(vo.x/165,vo.y/145,(h-C)/(e*570)).clampScalar(-1,1),fe(9,e))}function ei(){const t=document.querySelector("#scope"),e=t.getContext("2d"),n=w(),r=w(),a=[];return(i,s,o)=>{if(t.hidden=!i,!i||t.parentElement.hidden)return;const c=innerWidth,l=innerHeight,f=Math.min(1.6,devicePixelRatio);(t.width!==Math.round(c*f)||t.height!==Math.round(l*f))&&(t.width=Math.round(c*f),t.height=Math.round(l*f)),e.setTransform(f,0,0,f,0,0),e.clearRect(0,0,c,l);const d=p=>{n.copy(p).applyMatrix4(s.matrixWorld).applyMatrix4(o.matrixWorldInverse);const x=n.z<-.2;return n.applyMatrix4(o.projectionMatrix),n.set((n.x+1)*c*.5,(1-n.y)*l*.5,n.z),x},h=i.stage!=null,g=i.pilot;if(i.damage>0){const p=e.createRadialGradient(c*.5,l*.5,0,c*.5,l*.5,c*.55);p.addColorStop(0,"#ec431000"),p.addColorStop(1,"rgba(255,68,15,"+i.damage*.52+")"),e.fillStyle=p,e.fillRect(0,0,c,l)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,a.length=0;for(const p of i.craft)!p.side||p.death||p.waiting||(p.range=g.p.distanceTo(p.p),p.range<1680&&d(p.p)&&n.x>21&&n.x<c-21&&n.y>52&&n.y<l-68&&(p.x=n.x,p.y=n.y,a.push(p)));a.sort((p,x)=>p===i.target?-1:x===i.target?1:p.range-x.range);for(let p=0;p<Math.min(a.length,3);p++){const x=a[p],M=x.x,S=x.y,b=Math.min(42,Math.max(10,l*9/(25+x.range)));e.beginPath(),x===i.target?(e.strokeStyle=e.fillStyle=i.hit>0?"#fff5ca":"#ffac74",e.moveTo(M,S-b),e.lineTo(M+b,S),e.lineTo(M,S+b),e.lineTo(M-b,S),e.closePath(),e.fillText(Math.round(x.range)+" M",M,S+b+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(M-4,S-b-4),e.lineTo(M,S-b),e.lineTo(M+4,S-b-4)),e.stroke()}if(h){const p=i,x=c<820,M=x?18:Math.max(26,Math.round(c*.026)),S=x?131:101,b=p.stage===0,T=p.stage===1,R=z=>z.filter(E=>E.death).length,V=b?"Break the orbital screen":T?"Dive toward the harbor":p.end?"All relays offline":"Disable the coastal grid",L=b?"LANTERNS   "+R(p.relays)+" / 2     FIGHTERS   "+Math.min(p.intercepts,16)+" / 16":T?p.transfer>.6?"TRANSFER DRIVE ENGAGED":"ALIGN TO ENGAGE TRANSFER DRIVE":"RELAYS   "+R(p.nodes)+" / 3";e.textAlign="left",e.fillStyle="#bbebff",e.fillRect(M,S-10,2,32),e.fillStyle="#f4f7ff",e.font="600 "+(x?12:14)+"px system-ui",e.fillText(V,M+12,S+1),e.font="600 "+(x?9:10)+"px Menlo, monospace",e.fillStyle="#caebfa",e.fillText(L,M+12,S+18);const k=p.target;if(k&&!k.death){const z=c/2,E=l-(x?152:73);e.fillStyle="#ffd6a7",e.textAlign="center",e.fillText(k.name.toUpperCase()+"   "+Math.ceil(k.hp/k.maxHp*100)+"%",z,E-8),e.fillStyle="#060c12c7",e.fillRect(z-54,E,108,3),e.fillStyle=p.hit>0?"#fffce7":"#ffaf72",e.fillRect(z-54,E,108*k.hp/k.maxHp,3)}e.textAlign="center",e.font="600 11px Menlo, monospace"}const v=d(i.marker);if(!h||!(i.end||i.inBay||i.respawn))if(v&&n.x>36&&n.x<c-36&&n.y>61&&n.y<l-70){const p=n.x,x=n.y;if(h){const M=g.p.distanceTo(i.marker),S=M>1e3?(M/1e3).toFixed(1)+" KM":Math.round(M)+" M";e.fillStyle="#c2f2ff",e.fillText((i.priority?.name.toUpperCase()??"HARBOR")+"   "+S,p,x-21)}e.strokeStyle="#9de7f5db",e.lineWidth=1.65,e.beginPath();for(const M of[-1,1])e.moveTo(p+21*M,x-6),e.lineTo(p+14*M,x),e.lineTo(p+21*M,x+6);e.stroke()}else{r.copy(i.marker).applyMatrix4(s.matrixWorld).applyMatrix4(o.matrixWorldInverse);const p=Math.atan2(-r.y,r.x);e.save(),e.translate(c*.5+Math.cos(p)*Math.min(l*.46,c*.39),l*.5+Math.sin(p)*l*.32),e.rotate(p),e.strokeStyle="#acecfd",e.lineWidth=2.2,e.beginPath();for(let x=0;x<2;x++)e.moveTo(-9+x*8,-7),e.lineTo(-1+x*8,0),e.lineTo(-9+x*8,7);e.stroke(),e.restore()}const u=i.respawn?(h?"HANGAR RESPAWN   ":"RELAUNCH  ")+Math.ceil(i.respawn):i.pullUp?"PULL UP":i.time-i.lastKill<.89?h?"TARGET DESTROYED":"INTERCEPT  +1":"";u&&(e.fillStyle="#ffe6b7",e.fillText(u,c/2,l*.18));const m=c<700?87:34,y=c/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",y,m+1),e.fillText("HULL",y,m+17);for(const[p,x]of[i.shield,g.hp].entries())e.fillStyle="#111922c0",e.fillRect(y+35,m-5+p*16,87,4),e.fillStyle=p===1?"#eee1c9":"#93d7f3",e.fillRect(y+35,m-5+p*16,x*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(i.eliminations).padStart(2,"0"),y+136,m+10)}}const C0=[[-31351,114938,65257],[-9880,13600,2160],[-9480,11650,1305],[-9220,10250,670],[-8960,9300,313],[-8740,8510,151],[-8490,7770,121],[-7340,7410,124],[-6040,7040,139],[-4800,6410,108],[-4150,5500,87],[-3340,4800,103],[-2120,4160,152],[-1550,3260,110],[-1420,2070,81],[-930,1120,96],[-515,220,109],[-620,-890,133],[-1580,-1690,124],[-2830,-2500,158],[-3660,-3150,194],[-4560,-3780,176],[-5650,-4510,180],[-6010,-5460,260],[-6520,-6110,465],[-7650,-7110,1040],[-9030,-8620,2080],[-12300,-11400,5150],[-17200,-16100,8950]],P0=[...C0[0],0,0,0,0,-.21,2.4071,-.1107,.93,1.13,-.28];P0[1]+=at;const ti=6400,{clamp:oi,lerp:bo,smoothstep:ai}=Y;function _t(){return{p:w(),right:w(),up:w(),forward:w(),h:0}}function ii(t){const e=C0.map(([L,k,z])=>x0(L,k+at,z)),n=e[0],r=e[1];e.splice(1,0,...[.13,.35,.6,.78,.91,.955,.976].map(L=>w().lerpVectors(n,r,L)));const a=new N().setFromRotationMatrix(new _().lookAt(n,r,w().subVectors(n,Rt))),i=n.clone().addScaledVector(w(0,0,-1).applyQuaternion(a),ti),s=(L,k,z)=>w(L,k,z).applyQuaternion(a).add(i),o=s(-4400,-500,17800),c=new jo(e.at(-1),s(38300,40100,-151500),s(61200,60600,-144900),s(64300,33300,-122500)),l=new jo(c.v3,c.v3.clone().lerp(c.v2,-1),s(54e3,1100,-68e3),s(46e3,19500,-32200));e.push(...c.getPoints(14).slice(1),...l.getPoints(13).slice(1),s(36500,17200,3500),s(32e3,13e3,23e3),s(24e3,7900,33e3),s(11200,3800,37e3),s(3e3,1e3,32e3),s(0,0,25500),s(0,0,15600));const f=new l0(e,!0);f.arcLengthDivisions=16384;const d=f.getLength(),h=Math.ceil(d/10),g=d/h,v=a.clone().invert(),u=f.getSpacedPoints(h),m=u.map(L=>L.distanceTo(Rt)-Ne),y=w().subVectors(Rt,i).applyQuaternion(v);for(const L of u)L.sub(i).applyQuaternion(v);const p=u.map((L,k)=>w().subVectors(u[Math.min(k+6,h)],u[Math.max(k-6,0)]).normalize()),x=w(),M=w(),S=Fo(),b=[-1,1].map(L=>{const k=new Float32Array(h+1).fill(680);if(!t)return k;for(let z=0;z<=h;z++)if(!(m[z]>1600)){M.crossVectors(p[z],x.subVectors(u[z],y)).normalize();for(let E=116;E<=668;E+=12)if(x.copy(u[z]).addScaledVector(M,L*E).applyQuaternion(a).add(i),Io(x,S),S.height-Math.max(0,y0(t,S.x,S.y))<76){k[z]=Math.max(60,E-47);break}}for(let z=h;z>0;z--)k[z-1]=Math.min(k[z-1],k[z]+2.1);for(let z=0;z<h;z++)k[z+1]=Math.min(k[z+1],k[z]+1.6);return k});function T(L,k){const z=oi(L%d/g,0,h),E=Math.min(h-1,Math.floor(z)),j=z-E;return k.h=bo(m[E],m[E+1],j),k.port=bo(b[0][E],b[0][E+1],j),k.starboard=bo(b[1][E],b[1][E+1],j),k.p.lerpVectors(u[E],u[E+1],j),k.forward.lerpVectors(p[E],p[E+1],j).normalize(),k.up.subVectors(k.p,y),k.right.crossVectors(k.forward,k.up).normalize(),k.up.crossVectors(k.right,k.forward),k}function R(L,k){return eo(k)}const V=u.findIndex((L,k)=>k>0&&m[k]>1760&&m[k-1]<=1760)*g;return{rotation:a,inverse:v,origin:i,sample:T,speed:R,exit:V,finish:d,length:d,base:y,yard:o}}function ni(){const t=L0();for(const n of t){const r=Math.hypot(n.p.x,n.p.y),a=408+n.radius+ai(-n.p.z,5800,10800)*470;r<a&&(n.p.x*=a/r,n.p.y*=a/r),n.p.z>2700&&(n.p.z=2700-(n.p.z-2700)*.76),n.transform.setPosition(n.p),n.inv.copy(n.transform).invert()}function e(n,r,a,i,s,o,c,l){const f=t[n];f.p.set(r,a,i),f.q.setFromEuler(new to(o,s,c,"YXZ")),f.radius*=l/f.scale,f.scale=l,f.transform.compose(f.p,f.q,w().setScalar(l)),f.inv.copy(f.transform).invert()}return e(0,447,-420,1480,-.1,-.022,.115,2.4),e(7,-735,538,-210,-.074,-.21,.23,1.76),e(1,1191,-228,-1660,1.85,.16,.26,1.42),e(3,-956,112,-2160,2.95,.1,-.53,1.46),e(4,-107,-602,-3630,.454,-.106,.054,2.1),e(18,1350,1330,1110,.52,.305,-.291,1.03),e(55,2635,1140,1350,-2.13,.14,-.39,.96),t}const{sin:G,cos:At}=Math,{lerp:tt,smoothstep:Ee,clamp:Tt}=Y,X=w(),xo=w(),i0=w(),yo=w(),n0=w(),wo=w(),Mo=new _,s0=new N,si=new N,ri=w(0,0,-1),r0=48;class ci extends _a{constructor(e,n,r,a){super(n,a,!1),this.route=e,this.data=r.world.data,this.ground=Fo(),this.column=e.sample(0,_t()),this.pace=eo(this.column.h),this.marker=e.sample(925,_t()).p,this.preview=_t(),this.offset=0,this.distance=0,this.lap=0,this.open=0,this.join(r),this.inheritMotion=!0,this.lead=632+77*G(1.17),this.point=_t(),this.rng=ye(958142),this.enemies=r0*2,this.phase="ORBITAL PURSUIT",this.complete=!1,this.split=0;for(let i=0;i<5;i++){const s=+(i<2),o=s?r0:i===2?6:10;for(let c=0;c<o;c++){const l=this.rng(0,ge),f=(c+this.rng(-.34,.34))/o,d={id:this.craft.length,group:i,side:s,slot:c,rank:f,phase:l,hp:3,death:0,p:w(),velocity:w(),q:new N,bank:0,dev:w(),dv:w(),avoid:w(),stream:w(),last:w(),sight:w(),depth:0,next:this.rng(.18,s?22:3.8),r:this.rng(.5,1.15)};this.craft.push(d),this.form(d,0),d.p.copy(d.stream),d.velocity.copy(this.point.forward).multiplyScalar(this.pace),d.q.setFromRotationMatrix(Mo.lookAt(X.setScalar(0),d.velocity,this.point.up))}}for(let i=0;i<14;i++){const s=n[i],o=this.burst(X.set(this.rng(-100,100),54,this.rng(-212,180)).applyMatrix4(s.transform),this.rng(39,124));o.age=this.rng(.1,1.44)}for(let i=0;i<5;i++)this.resolveSpacing();this.select()}join(e){const{p:n,forward:r,up:a}=this.column;this.pilot.p.copy(n),this.pilot.velocity.copy(r).multiplyScalar(this.pace),this.pilot.q.setFromRotationMatrix(Mo.lookAt(X.setScalar(0),r,a)),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.spin.setScalar(0),e.vector.setScalar(0),e.boost=e.kick=e.bank=0,e.drifting=e.airbrake=!1,e.lever=1,e.throttle=.9,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}form(e,n){const{rank:r,group:a,slot:i,phase:s}=e,o=this.high??1,c=.62+.38*o;let l,f,d;if(e.side){const M=a===0?-1:1,S=this.open*(.49+.51*o),b=n-3.65*r,T=b*.51+a*.59,R=(i%4-1.5)/1.5,V=i*2.39996+a*1.1+b*.41+G(b*.26+r*4),L=(.72+.28*G(r*Math.PI))*e.r,k=this.lead+M*(48+o*42)*G(.32*n+.88),z=Math.min(k-104,319+o*109);d=k+(1-2*r)*z+19*G(s+b),d+=(1-r)*(265+S*1520)+41*S*G(s+b*.35);const E=tt(.46,1.19,Ee(d,65,705)),j=G(T+.14)*102+G(5.7*r-.67*b)*56,U=M*(158+78*At(b*.62+a*.57)+this.split*235),ne=131*At(V)*L+R*73+29*G(7*r+b*.53);l=E*(U*(1+S*.93)+j+ne*(1+S*1.94)),f=E*(M*(73*G(b*.62+.97)+24)+42*G(T*1.36+2.4*r)+100*G(V)*L+34*G(s+.47*b)+this.split*M*97),f=f*(1+1.81*S)+E*(1-o)*(147+77*G(V*.67+s))}else if(a===2){const M=i%2?1:-1,S=Math.floor(i/2),b=Ee(G(n*.43+i*1.78-1),.28,1)*Ee(n,1,6);l=M*(26+S*27+9*G(n*.81+S)+b*58),f=(S===2?-16:6)+G(n*.93+i*2.1)*7+b*27,d=20+S*49+9*G(n*.78+i*.35)+b*140}else{const M=a===3?-1:1,S=n-1.85*r+.6*a,b=1-Ee(n,1,9);l=c*M*(134+70*At(S*.55)+48*G(4*r+S)+b*(220+120*r)+20*At(s+S)),f=c*(M*(68*At(S*.74)+88*b)+28*G(s+S*.68)+26),d=130+this.lead*.37-240*r+65*G(S*.67)+b*114}const h=this.route.sample(this.distance+d,this.point),g=Ee(h.h,140,600),v=this.open,u=tt(238,350,g)+v*tt(226,509,g),m=tt(Math.min(81,h.h-65),241+v*432,g);f=f<0?m*Math.tanh(f/m):u*Math.tanh(f/u);const y=l<0?h.port:h.starboard,p=tt(400,y+o*750,v),x=p*.73;Math.abs(l)>x&&(l=Math.sign(l)*(x+Math.tanh((Math.abs(l)-x)/(p-x))*(p-x))),e.stream.copy(h.p).addScaledVector(h.right,l).addScaledVector(h.up,f)}separate(e){const n=e.avoid.setScalar(0);for(const a of this.craft){if(e===a||a.death)continue;const i=e.p.distanceToSquared(a.p);if(e.depth>a.depth&&(e.side||!a.side)){const o=e.sight.distanceToSquared(a.sight);if(o<.095*.095){const c=Math.sqrt(o),l=Tt(33/Math.max(100,a.depth),.042,.095);c<l&&n.addScaledVector(X.subVectors(e.sight,a.sight),260*(1-c/l)/Math.max(.004,c))}}if(i>6724)continue;const s=Math.max(.01,Math.sqrt(i));if(s<54){X.subVectors(e.p,a.p).divideScalar(s);const o=Tt(i0.subVectors(a.velocity,e.velocity).dot(X),0,138);n.addScaledVector(X,(54-s)*(8.1+.163*o))}e.group===a.group&&(n.addScaledVector(X.subVectors(a.dv,e.dv),.33),n.addScaledVector(X.subVectors(a.dev,e.dev),.41))}const r=e.p.distanceTo(this.pilot.p);r<28&&n.addScaledVector(X.subVectors(e.p,this.pilot.p),460/Math.max(r,.1)-460/28),n.clampLength(0,412)}move(e,n){if(e.death)return;(this.tick+e.id)%5===0&&this.separate(e),this.form(e,this.time);const r=this.point;if(e.dv.addScaledVector(e.avoid,n).addScaledVector(e.dev,-5.5*n).multiplyScalar(Math.exp(-5.65*n)),e.dev.addScaledVector(e.dv,n).clampLength(0,32),n0.copy(e.p),e.p.copy(e.stream).add(e.dev),r.h<4e3){const s=Io(X.copy(e.p).applyQuaternion(this.route.rotation).add(this.route.origin),this.ground),o=y0(this.data,s.x,s.y),c=s.height-Math.max(0,o)-tt(29,51,Ee(o,-6,14));c<40&&e.p.addScaledVector(X.subVectors(e.p,this.route.base).normalize(),c<=-40?-c:(40-c)**2/160)}e.last.copy(e.velocity),e.velocity.subVectors(e.p,n0).divideScalar(n),yo.copy(e.velocity).addScaledVector(r.forward,Math.max(0,165-this.pace)).normalize();const a=X.subVectors(e.velocity,e.last).dot(r.right)/n,i=Tt(.008*a+.16*G(1.72*this.time+e.phase),-1.26,1.26);e.bank+=(i-e.bank)*fe(4.6,n),s0.setFromRotationMatrix(Mo.lookAt(X.setScalar(0),yo,r.up)).multiply(si.setFromAxisAngle(ri,e.bank)),e.q.slerp(s0,fe(8.6,n)),this.time>e.next&&this.volley(e)}resolveSpacing(){for(const e of this.craft)if(!e.death)for(let n=-1;n<e.id;n++){const r=n<0?this.pilot:this.craft[n];if(r.death)continue;const a=e.p.distanceToSquared(r.p);if(a>=289)continue;const i=Math.sqrt(a);X.subVectors(e.p,r.p).multiplyScalar((17-i)/Math.max(.01,i*(n<0?1:2))),e.p.add(X),e.dev.add(X),n>=0&&(r.p.sub(X),r.dev.sub(X))}}volley(e){if(e.next=this.time+(e.side?this.rng(17,31):this.rng(1.26,3.2)),e.side&&e.rank<.53)return;let n=null,r=1e6;if(e.side&&this.rng()<.24&&e.depth<1450)n=this.pilot;else for(const s of this.craft){if(e.side===s.side||s.death)continue;xo.subVectors(s.p,e.p);const o=xo.length();if(o<50||o>1350)continue;const c=xo.dot(yo)/o;if(!e.side&&c<.68)continue;const l=(o+(1-c)*390)*this.rng(.56,1.5);l<r&&(n=s,r=l)}if(!n)return;const a=e.p.distanceTo(n.p),i=e.side?22:27;wo.copy(n.p).addScaledVector(i0.subVectors(n.velocity,e.velocity),a/R0),wo.add(X.set(this.rng(-i,i),this.rng(-i,i),this.rng(-i,i))),this.pulse(e.p,e.side,wo,e,!1)}barrage(){this.distance<10500&&super.barrage()}impact(e,n){super.impact(e,n),n.side&&n.death&&this.enemies--}advance(e,n,r,a=null){if(this.complete)return;Ja(e,n,r);const{route:i,pilot:s,column:o}=this;s.p.subVectors(e.position,i.origin).applyQuaternion(i.inverse),s.velocity.copy(e.velocity).applyQuaternion(i.inverse),s.q.copy(e.orientation).premultiply(i.inverse);const c=eo(o.h);this.pace+=(c-this.pace)*fe(c<this.pace?2.78:2.21,n),this.distance+=this.pace*n,this.distance>=i.length&&(this.distance-=i.length,this.lap++),i.sample(this.distance,o);const l=o.h;this.high=Ee(l,590,4600),this.open=Ee(this.distance,15400,25900)*(1-Ee(this.distance,i.length-24e3,i.length-4500)),this.offset=s.p.distanceTo(o.p),this.lead=tt(499,632,this.high)+77*G(this.time*.76+1.17);const f=Tt(this.pace*1.38,645,2200);this.pullUp=e.clearance<1500&&e.downrate>72&&e.clearance<105+e.downrate*2.27,this.jet=e.jet;const d=Tt(X.subVectors(s.p,o.p).dot(o.forward),-310,850);this.marker.copy(i.sample(this.distance+f+d,this.preview).p),this.split=Ee(this.distance,i.exit-3100,i.exit)*(1-Ee(this.distance,i.exit,i.exit+5200)),this.phase=this.distance>i.length-28e3?"STATION FLYBY":this.distance>i.exit?l<17300?"CLIMB OUT":"RETURN TO STATION":this.split>0?"BREAKAWAY":l<650?"CANYON RUN":l<5500?"LOW APPROACH":l<29800?"ATMOSPHERIC ENTRY":l>=39900?"ORBITAL PURSUIT":"TRANSFER BURN";for(const h of this.craft)h.death||(h.depth=h.sight.subVectors(h.p,this.pilot.p).length(),h.sight.multiplyScalar(1/Math.max(1,h.depth)));super.step(n,r.firing,a),this.complete=!this.enemies}}function Ri(t,e,n,r,a,i,s,o,c){const l=new Ct,f=w(),d=w(),h=new N,g=ei(),v=new K0;let u,m,y,p,x,M,S=!1;function b(){if(x??=ii(i.world.data),pa(i,P0),i.battle=!0,i.world.survey(i),f.copy(x.origin),l.quaternion.copy(x.rotation),!p){y=ni();const L=i.light.clone().applyQuaternion(x.inverse);p=qa(l,e,n,r,a,y,L,o);const k=new _().makeRotationFromQuaternion(x.inverse);k.setPosition(w().subVectors(x.yard,f).applyQuaternion(x.inverse)),p.clearance.add(c,k),M=Wa(l,n.noise.value,y),t.add(l)}m=new ci(x,y,i,p.clearance.obstruction),u=null,S=!0,l.visible=!0,document.body.classList.add("battle")}function T(L,k){const z=m.fired,E=m.eliminations,j=m.damage;let U=null;u&&k.pointer&&(v.setFromCamera(k.pointer,u),U=v.ray,i.range<26e3&&U.origin.sub(i.position),U.origin.applyQuaternion(x.inverse).add(m.pilot.p),U.direction.applyQuaternion(x.inverse)),m.advance(i,L,k,U),p.clearance.bounds.distanceToPoint(m.pilot.p)<140&&(m.pilot.jolt=0,p.clearance.contact(m.pilot),m.pilot.jolt&&(i.jolt=Math.max(m.pilot.jolt,i.jolt)),m.toWorld(i)),m.fired!==z&&s.event("pulse"),E!==m.eliminations&&s.event("break"),m.damage>j&&(i.jolt=.55,s.event("impact"))}function R(L){if(!i.battle){S&&(S=l.visible=!1,document.body.classList.remove("battle"),n.shared.flashLight.value.w=n.shared.ionLight.value.w=0,n.shared.occlusion.value=1,g(null));return}if(l.position.subVectors(f,i.position),l.updateMatrixWorld(),p.clearance.bounds.distanceToPoint(m.pilot.p)<140){const k=m.pilot.p;d.copy(L.position).applyQuaternion(x.inverse).add(k),p.clearance.clip(k,d),L.position.subVectors(d,k).applyQuaternion(l.quaternion),L.updateMatrixWorld()}u=L,p.update(m,L),M(m),g(m,l,L)}function V(){return i.battle&&d.copy(i.up).applyQuaternion(h.copy(i.orientation).invert()),i.battle?{battle:{time:m.time,phase:m.phase,distance:m.distance,lap:m.lap,remaining:m.enemies,complete:m.complete,throttle:i.lever,drift:i.drifting,jet:i.jet,airbrake:i.airbrake,separation:m.offset,boost:i.boost,eliminations:m.eliminations,fired:m.fired,hits:m.streak,shield:m.shield,hull:m.pilot.hp,lost:m.lost,ships:y.length,fighters:m.craft.filter(L=>!L.death).length,bank:Math.atan2(d.x,d.y),tally:m.tally.slice()}}:{}}return{start:b,step:T,update:R,stats:V,get readout(){return m}}}export{Si as $,Wa as A,fe as B,Ja as C,ei as D,pa as E,oe as F,ra as G,Oe as H,Ce as I,It as J,ze as K,ht as L,Xt as M,Ho as N,ua as O,io as P,la as Q,fa as R,da as S,ge as T,ha as U,at as V,ma as W,zi as X,yi as Y,Ai as Z,ki as _,Fo as a,Mi as a0,wi as a1,ui as a2,Ga as a3,Rt as a4,Ao as a5,Ft as a6,bi as a7,Na as a8,xi as a9,mi as aa,gi as ab,Ti as ac,Li as ad,Ri as ae,ye as b,v0 as c,ue as d,Ut as e,x0 as f,k0 as g,z0 as h,S0 as i,Ca as j,Ia as k,Io as l,ga as m,Xo as n,Ma as o,R0 as p,vi as q,Ne as r,Ge as s,y0 as t,hi as u,w as v,pi as w,wa as x,lo as y,ja as z};
