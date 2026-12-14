import{f as Di,C as Pe,M as _,cf as Ci,cg as N,h as n0,i as Jt,az as ro,k as gt,ch as go,g as Go,u as Yo,ap as Xo,ar as Zo,z as Rt,a as vo,aU as Jo,P as Pi,c5 as lo,D as Tt,ci as Nt,x as ei,ai as bo,L as Fi,K as Xt,av as Ii,V as Wo,cj as G,ck as r0,O as ji,d as l0,cl as c0,S as h0,cm as Bo,cn as Qt,co as qi,cp as co,cq as Kt,F as Hi,H as f0,U as d0,aM as p0,cr as u0,bD as m0,bH as g0,o as eo,cs as si,ct as v0}from"./three-core-BIjbzjfI.js";import"./three-renderer-Bm35c4Sw.js";import{M as b0}from"./spatial-index-DHWp5iJc.js";const ge=2*Math.PI,w=(t=0,e=0,s=0)=>new Di(t,e,s);function be(t){return(e=0,s=1)=>(t=Math.imul(1664525,t)+1013904223>>>0,e+(s-e)*t/4294967296)}const So=new Map;function _o(t){return t.isColor?t:(So.has(t)||So.set(t,new Pe(t)),So.get(t))}const Zt=(t,e)=>_o(t).clone().multiplyScalar(e),x0=w(1,1,1),y0=w(0,0,1),ni=t=>t.isQuaternion?t:new N().setFromEuler(new go(...t)),w0=w(),M0=w(),Se=w(),Ke=w();class xo{constructor(e=1,s=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new _,this.tile=e,this.rand=be(s)}at(e,s,n,i,a){const r=this.m;this.m=r.clone().multiply(new _().compose(w(e,s,n),ni(i),x0)),a(),this.m=r}face(e,s,n,i){const a=e[0],r=e[1],o=e[2],l=_o(s);Se.crossVectors(w0.subVectors(r,a),M0.subVectors(o,a)).normalize();const c=Math.abs(Se.x),h=Math.abs(Se.y),f=Math.abs(Se.z),d=c>h&&c>f?"z":"x",g=h>c&&h>f?"z":"y";Se.transformDirection(this.m);const v=this.p.length/3,p=i?i[0]:this.rand(),m=i?i[1]:this.rand();for(let y=0;y<e.length;y++){const u=e[y];Ke.copy(u).applyMatrix4(this.m),this.p.push(Ke.x,Ke.y,Ke.z),this.n.push(Se.x,Se.y,Se.z),this.c.push(l.r,l.g,l.b),n?this.uv.push(...n[y]):this.uv.push(p+u[d]/this.tile,m+u[g]/this.tile),y>1&&this.idx.push(v,v+y-1,v+y)}}box(e,s,n,i,a,r,o,l){const c=e-i/2,h=e+i/2,f=s-a/2,d=s+a/2,g=n-r/2,v=n+r/2,p=w(c,f,g),m=w(h,f,g),y=w(c,d,g),u=w(h,d,g),b=w(c,f,v),M=w(h,f,v),S=w(c,d,v),x=w(h,d,v);if(l){const T=ni(l),V=w(e,s,n);for(const R of[p,m,y,u,b,M,S,x])R.sub(V).applyQuaternion(T).add(V)}this.blocks.push(this.p.length/3),this.face([p,y,u,m],o),this.face([b,M,x,S],o),this.face([S,x,u,y],o),this.face([p,m,M,b],o),this.face([p,b,S,y],o),this.face([m,u,x,M],o)}skin(e,s,n=!0){const i=e[0].length,a=Array.from({length:i},()=>[this.rand(),this.rand()]);for(let r=1;r<e.length;r++){const o=e[r],l=e[r-1];for(let c=0;c<i;c++){const h=(c+1)%i;this.face([l[c],l[h],o[h],o[c]],typeof s=="function"?s(r-1,c):s,null,a[c])}}n&&(this.face([...e[0]].reverse(),typeof s=="function"?s(0,-1):s),this.face(e.at(-1),typeof s=="function"?s(e.length-2,-1):s))}hull(e,s,n=!0){this.skin(e.map(([i,a,r,o,l=.28,c=0])=>{const h=Math.min((o-r)*.42,a*l),f=a*(1-l);return[w(c+a,r+h,i),w(c+a,o-h,i),w(c+f,o,i),w(c-f,o,i),w(c-a,o-h,i),w(c-a,r+h,i),w(c-f,r,i),w(c+f,r,i)]}),s,n)}surface(e,s,n=!0,i=!0,a=.64,r){const o=e[0].length,l=i?o:o-1,c=this.rand(),h=this.rand(),f=[],d=e.map((p,m)=>{let y=0;const u=[];for(let b=0;b<=l;b++){const M=p[b%o];b&&(y+=M.distanceTo(p[b-1]));const S=m?f[m-1][b][1]+M.distanceTo(e[m-1][b%o])/this.tile:h;u.push(r?r(m,b):[c+y/this.tile,S])}return f.push(u),p.map((b,M)=>{const S=p[(M+1)%o],x=p[(M+o-1)%o];return!i&&M===0?S.clone().sub(b).normalize():!i&&M===o-1?b.clone().sub(x).normalize():S.clone().sub(b).normalize().add(b.clone().sub(x).normalize()).normalize()})}),g=e.slice(1).map((p,m)=>p.map((y,u)=>y.clone().sub(e[m][u]).normalize())),v=(p,m,y,u)=>{const b=m%o,M=g[y][b],S=g[2*p-y-1]?.[b],x=S&&M.dot(S)>a?M.clone().add(S):M;return Se.crossVectors(d[p][b],x).transformDirection(this.m),Ke.copy(e[p][b]).applyMatrix4(this.m),this.p.push(Ke.x,Ke.y,Ke.z),this.n.push(Se.x,Se.y,Se.z),this.c.push(u.r,u.g,u.b),this.uv.push(...f[p][m]),this.p.length/3-1};for(let p=0;p<e.length-1;p++){let m,y,u;for(let b=0;b<l;b++){const M=typeof s=="function"?s(p,b):s;if(M===null){u=null;continue}const S=_o(M);u!==S&&(m=v(p,b,p,S),y=v(p+1,b,p,S));const x=v(p,b+1,p,S),T=v(p+1,b+1,p,S);this.idx.push(m,x,T,m,T,y),u=S,m=x,y=T}}n&&i&&(this.face(e[0].slice().reverse(),typeof s=="function"?s(0,-1):s),this.face(e.at(-1),typeof s=="function"?s(e.length-2,-1):s))}fair(e,s,n=.64,i=24,a=2,r=!0){const o=e.map(([d,g,v,p,m,y=0])=>[d,g,v,p,y]),l=d=>Math.sign(d)*Math.pow(Math.abs(d)<1e-8?0:Math.abs(d),n),c=(d,g)=>(o[d+1][g]-o[d][g])/(o[d+1][0]-o[d][0]),h=(d,g)=>{if(d===0)return c(0,g);if(d===o.length-1)return c(d-1,g);const v=c(d-1,g),p=c(d,g);return v*p>0?2*v*p/(v+p):0},f=[];for(let d=0;d<o.length-1;d++){const g=o[d],v=o[d+1];for(let p=0;p<a+(d===o.length-2?1:0);p++){const m=p/a,y=m*m*(3-2*m),u=m*(1-m)*(v[0]-g[0]),[b,M,S,x,T]=g.map((V,R)=>V+(v[R]-V)*y+u*((1-m)*h(d,R)-m*h(d+1,R)));f.push(Array.from({length:i},(V,R)=>{const L=ge*R/i;return w(T+M*l(Math.cos(L)),(S+x+(x-S)*l(Math.sin(L)))*.5,b)}))}}this.surface(f,typeof s=="function"?(d,g)=>s(Math.floor(d/a),g<0?-1:Math.round((g+.5)*8/i)%8):s,r)}barrel(e,s,n,i,a=32,r=!1){this.surface(n.map(([o,l,c=l])=>Array.from({length:a},(h,f)=>{const d=ge*f/a;return w(e+l*Math.cos(d),s+c*Math.sin(d),o)})),i,r,!0,.9)}hose(e,s,n,i=6,a=e.length*2){const r=new Ci(e.map(c=>w(...c))),o=r.computeFrenetFrames(a,!1),l=r.getSpacedPoints(a).map((c,h)=>Array.from({length:i},(f,d)=>{const g=ge*d/i;return c.clone().addScaledVector(o.normals[h],s*Math.cos(g)).addScaledVector(o.binormals[h],s*Math.sin(g))}));this.surface(l,n,!1)}lathe(e,s,n,i,a=16,r=!0){this.skin(n.map(([o,l,c=l])=>Array.from({length:a},(h,f)=>{const d=(f+.5)*ge/a;return w(e+l*Math.cos(d),s+c*Math.sin(d),o)})),i,r)}tube(e,s,n,i,a,r,o=12,l){l?this.at(e,s,n,l,()=>this.lathe(0,0,[[-a/2,i],[a/2,i]],r,o)):this.lathe(e,s,[[n-a/2,i],[n+a/2,i]],r,o)}beam(e,s,n,i,a=n,r=4){const o=w(...e),l=w(...s),c=o.clone().lerp(l,.5),h=o.distanceTo(l),f=new N().setFromUnitVectors(y0,l.sub(o).normalize());this.at(...c.toArray(),f,()=>{r===4?this.box(0,0,0,n,a,h,i):this.tube(0,0,0,n/2,h,i,r)})}plate(e,s,n,i,a=0){let r=0,o=0,l=0;for(let h=0;h<e.length;h++){const[f,d]=e[h],[g,v]=e[(h+1)%e.length];r+=f,o+=d,l+=f*v-d*g}r/=e.length,o/=e.length,l>0&&(e=e.slice().reverse());const c=(h,f=0)=>e.map(([d,g])=>w(d+(r-d)*f,h,g+(o-g)*f));a?this.skin([c(s,a),c(s+(n-s)*.28),c(n-(n-s)*.28),c(n,a)],i):this.skin([c(s),c(n)],i)}coat(e,s=1){const n=this.p.length/3;e(),this.coatings??=[],this.coatings.push([n,this.p.length/3,s])}mesh(e,s,n=!0){if(!this.idx.length)return;const i=new n0;if(i.setAttribute("position",new Jt(this.p,3)),s.userData.unlit||i.setAttribute("normal",new Jt(this.n,3)),i.setAttribute("color",new Jt(this.c,3)),this.coatings){const r=new Uint8Array(this.p.length/3);for(const[o,l,c]of this.coatings)r.fill(Math.round(c*255),o,l);i.setAttribute("coating",new ro(r,1,!0))}if(s.userData.unlit||i.setAttribute("uv",new Jt(this.uv,2)),this.blocks.length&&s.isShaderMaterial){const r=new Float32Array(4*this.p.length/3),o=(l,c)=>.5*w().fromArray(this.p,3*l).distanceTo(w().fromArray(this.p,3*c));for(const l of this.blocks)for(let c=l;c<l+24;c+=4){const h=o(c,c+1),f=o(c,c+3),d=Math.max(1e-4,Math.min(h*.36,f*.36,.0035*this.tile)),g=h/d,v=f/d;r.set([-g,-v,g,v,g,-v,g,v,g,v,g,v,-g,v,g,v],c*4)}i.setAttribute("seams",new ro(r,4))}i.setIndex(this.idx);const a=new gt(i,s);return a.castShadow=n,i.computeBoundingSphere(),e.add(a),a}}function Oa(...t){return(e,s,n,i,a)=>{const r=o=>o===t.length?a():t[o].at(e,s,n,i,()=>r(o+1));r(0)}}const rt={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function S0(t){const e=w(-.287,1.578,-3.193),s={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new _},readingClip:{value:new _},readingDepth:{value:null}};function n(a,r,o){const c=new Go(1280,1280,Yo);c.compareFunction=t?Xo:Zo,c.minFilter=c.magFilter=Rt;const h=new vo(1280,1280,{depthTexture:c,format:Jo}),f=new Pi(105,1,.09,2.32);f.position.copy(e),f.lookAt(0,.893,-3.934),f.updateMatrixWorld();const d=new lo({colorWrite:!1,side:Tt}),g=new Nt;for(const p of[...r,o])g.add(new gt(p.geometry,d));const v=a.getRenderTarget();a.setRenderTarget(h),a.clear(),a.render(g,f),a.setRenderTarget(v),s.readingClip.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s.readingDepth.value=c,d.dispose()}function i(a,r){s.reading.value=r,a.updateMatrix(),s.seatFromWorld.value.copy(a.matrix).invert()}return{prepare:n,follow:i,uniforms:s}}const k0=`
  uniform mat4 readingClip,seatFromWorld;
  uniform vec3 bulb;
  uniform float reading;
  uniform sampler2DShadow readingDepth;
`,z0=`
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
`;function T0(){const t=document.createElement("canvas"),e=1024,s=be(29471);t.width=t.height=e;const n=t.getContext("2d"),i=(h,f,d,g,v,p,m=130,y=0)=>{if(n.fillStyle="rgb("+v+","+p+","+m+")",!y)return n.fillRect(h,f,d,g);n.beginPath(),n.roundRect(h,f,d,g,y),n.fill()},a=(h,f)=>{i(h-3,f-3,6,6,54,68,145,3),i(h-2,f-2,4,4,112,199,94,2),i(h-1,f-1,2,2,88,71,188,1)},r=(h,f,d,g)=>{i(h-1,f-2,d+2,g+4,87,107,112,5),i(h,f,d,g,111,201,140,4),i(h+2,f+2,d-4,g-4,132,241,91,3)};i(0,0,e,e,36,21,179);for(let h=0;h<2;h++)for(let f=0;f<4;f++){const d=f*256,g=h*512;i(d+1,g+2,254,508,60,136,119,3),i(d+3,g+5,250,502,91,203,102,6);const v=Math.floor(s(101,173));for(let p=0;p<2;p++)i(d+12+p*111,g+20,107,468,92,Math.floor(s(170,211)),v,6);r(d+117,g+19,9,473),r(d+14,g+16,9,479),r(d+217,g+16,9,474);for(const p of[48,98,391,462])r(d+12,g+p,214,10);i(d+229,g+8,19,490,82,174,152,4);for(let p=14;p<502;p+=36)for(let m of[8,239])a(d+m,g+p);for(let p=22;p<220;p+=28)for(let m of[10,502])a(d+p,g+m);(f+h)%3!==2&&(i(d+46,g+65,57,21,63,21,185,2),i(d+49,g+67,51,15,67,59,127),i(d+52,g+70,44,3,65,146));for(let p=0;p<4;p++){const m=d+(p%2?205:38),y=g+(p>1?373:134);i(m-5,y-5,10,10,65,27,115,5),a(m,y)}if(f===2||h===0)for(let p=0;p<13;p++)i(d+41+5*p,g+411,3,s(7,23),89,65,154)}const o=n.getImageData(0,0,e,e).data,l=new Uint8ClampedArray(o.length);for(let h=0;h<e;h++)for(let f=0;f<e;f++){const d=4*(f+e*h),g=o[4*((f+1023)%e+e*h)]-o[4*((f+1)%e+e*h)],v=o[4*(f+e*((h+1023)%e))]-o[4*(f+e*((h+1)%e))];l[d]=128+g*1.93,l[d+1]=128+v*1.93,l[d+2]=o[d+1],l[d+3]=o[d+2]+.63*(Math.abs(g)+Math.abs(v))}const c=new ei(new Uint8Array(l.buffer),e,e);return c.generateMipmaps=!0,c.wrapS=c.wrapT=bo,c.minFilter=Fi,c.magFilter=Rt,c.anisotropy=4,c.needsUpdate=!0,c}function Wa(t,e,s,n,i,a,r=16){const o=r*5,l=Array.from({length:2*a+1},(h,f)=>{const d=s+(n-s)*f/(2*a);return Array.from({length:o},(g,v)=>{const p=v*ge/o,m=e+.009*(f%2)-.005*(v%5===0);return w(Math.cos(p)*m,Math.sin(p)*m,d)})}),c=Array.from({length:a*r},(h,f)=>Zt(i,.952+.065*Math.cos(152*f)));t.surface(l,(h,f)=>c[Math.floor(h/2)*r+Math.floor(f/5)],!1,!0,.64,(h,f)=>[f/20,h/4])}function Ba(t,e,s,n,i,a,r=!1,o=1){const l=new Pe(o,r?1:0,e*.819),c=40,h=(d,g)=>{const v=[],p=[];for(let m=0;m<c;m++){const y=Math.cos(ge*m/c)*d,u=Math.sin(ge*m/c)*d;p.push(w(e+i*y,s+i*u,n-a*g)),v.push([y,u])}return{points:p,uv:v}};let f=h(1,0);for(const[d,g]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const v=h(d,g);for(let p=0;p<c;p++){const m=(p+1)%c;t.face([f.points[p],f.points[m],v.points[m],v.points[p]],l,[f.uv[p],f.uv[m],v.uv[m],v.uv[p]])}f=v}t.face(f.points,l,f.uv)}function A0(t,e){return new Xt({uniforms:{noise:{value:t},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const Oe=w(.236,.204,-1).normalize(),$t=w(.27,-.7,-.66).normalize(),No=Oe.dot($t)+.014;function Ui(t,e){const s=new ei(t,e,e);return s.wrapS=s.wrapT=bo,s.generateMipmaps=!0,s.minFilter=r0,s.magFilter=Rt,s.needsUpdate=!0,s}function _a(){const t=be(1649),e=512,s=new Uint8Array(e*e*4);for(let n=0;n<4;n++){let i=1,a=0;const r=new Float32Array(e*e);for(let o=n===3?64:8;o<=e;o*=2){const l=Float32Array.from({length:o*o},()=>t());for(let c=0,h=0;c<e;c++){const f=c*o/e,d=Math.floor(f),g=(d+1)%o*o,v=f-d,p=v*v*(3-2*v);for(let m=0;m<e;m++,h++){const y=m*o/e,u=Math.floor(y),b=(u+1)%o,M=y-u,S=M*M*(3-2*M);r[h]+=i*((1-p)*(l[u+d*o]*(1-S)+l[b+d*o]*S)+p*(l[u+g]*(1-S)+l[b+g]*S))}}a+=i,i*=n===3?.91:.62}for(let o=0;o<r.length;o++)s[4*o+n]=Math.min(255,Math.max(0,128+400*(r[o]/a-.5)))}return Ui(s,e)}function L0(){const e=document.createElement("canvas");e.width=e.height=1536;const s=e.getContext("2d",{willReadFrequently:!0}),n=be(901);function i(c,h,f,d,g){s.fillStyle="rgb("+g+","+g+","+g+")",s.fillRect(c,h,f,d)}i(0,0,1536,1536,52);function a(c,h,f,d){if(f>335||d>390||f*d>36e3||f*d>13e3&&n()<.33){if(f>d*n(.7,1.3)){let v=Math.floor(f*n(.33,.67));a(c,h,v,d),a(c+v,h,f-v,d)}else{let v=Math.floor(d*n(.32,.66));a(c,h,f,v),a(c,h+v,f,d-v)}return}const g=n(171,234);if(i(c+2,h+2,f-3,d-3,247),i(c+3,h+3,f-4,d-4,g),n()<.55){const v=n()>.5?5:f-7;for(let p=7;p<d-4;p+=n(16,37))i(c+v,h+p,2,3,78),i(c+v,h+p+2,2,1,255)}if(n()<.27&&d>64&&f>47){let v=c+n(7,f-41),p=h+n(8,d-49);if(i(v,p,32,41,106),i(v+2,p+2,28,37,g),n()<.56)for(let m=4;m<36;m+=4)i(v+4,p+m,24,2,41);else i(v+4,p+5,14,3,75),i(v+4,p+10,6,2,84)}if(n()<.44){let v=c+n(4,f-20),p=h+n(4,d-23);i(v,p,13,4,60);for(let m=0;m<5;m++)i(v,p+7+m*2,n(6,18),.8,90)}for(let v=0;v<6;v++)i(c+n(4,f-5),h+n(5,d-5),n(.5,4),n(4,22),g*n(.8,1.1))}a(0,0,1536,1536);for(let c=0;c<6200;c++){const h=n(0,1536),f=n(0,1536),d=n(1,36);s.strokeStyle=n()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",s.lineWidth=n(.45,1.4),s.beginPath(),s.moveTo(h,f),s.lineTo(h+n(-.32,.32)*d,f+d),s.stroke()}const r=s.getImageData(0,0,1536,1536).data,o=new Uint8Array(r.length);for(let c=0,h=0;c<1536;c++)for(let f=0;f<1536;f++,h+=4){const d=r[h],g=n(-1,1),v=r[f>0?h-4:h+4*1536-4]-r[f<1535?h+4:h-4*1536+4],p=r[c>0?h-4*1536:h+r.length-4*1536]-r[c<1535?h+4*1536:h-r.length+4*1536];o[h]=128+v*.337+g*4.5,o[h+1]=128+p*.337+g*4.5,o[h+2]=Math.min(255,Math.max(0,d+g*19)),o[h+3]=Math.min(255,(Math.abs(v)+Math.abs(p))*n(.08,1.15)+(n()<.007?173:0))}const l=Ui(o,1536);return l.anisotropy=4,l}function Ge(t,e,s,n){const i=new Go(t,t,Yo);i.compareFunction=n?Xo:Zo,i.minFilter=i.magFilter=Rt;const a=new vo(t,t,{depthTexture:i,format:Jo}),r=new ji(-e,e,e,-e,.1,s),o=new _,l=new lo({colorWrite:!1,side:l0});function c(h,f,d,g=Oe){r.position.copy(d).addScaledVector(g,s*.5),r.lookAt(d),r.updateMatrixWorld();const v=[];f.traverseVisible(p=>{!p.isMesh&&!p.isPoints&&!p.isSprite||(v.push([p,p.material]),p.castShadow?p.material=l:p.visible=!1)}),h.setRenderTarget(a),h.clear(),h.render(f,r),o.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),h.setRenderTarget(null);for(const[p,m]of v)p.visible=!0,p.material=m}return{map:i,matrix:o,draw:c}}const Oi=`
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
`,V0=`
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
`,R0=`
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
  ${k0}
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

${Oi}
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
      ${z0}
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
`;function Na(t,e=4096,s=!1,n,i){const a=Ge(2048,87,390,s),r=Ge(1792,12.8,365,s),o=Ge(e,2330,10500,s),l=Ge(1024,11.5,44,s),c=Ge(1024,1.45,28,s),h={value:c.map},f={value:c.matrix},d=w(),g=new N,v=Ge(512,11.5,44,s),p=w(-283,229,-401),m=w(),y=new N,u=new N,b=(z,E,ne)=>{E.updateMatrix(),k.shipAxes.value.setFromMatrix4(E.matrix);const Z=E.position,Le=(Y,Me,Et,wo)=>{const Dt=E.quaternion;if(!Y.offset||Y.interior!==ne||Et.angleTo(Dt)>wo||Y.light.dot(Me)<.99997)Y.interior=ne,Y===c&&d.set(0,1.165,-3.48).applyQuaternion(Dt).add(Z),Y.draw(z,E,Y===c?d:Z,Me),Y.offset??=new _,Y.offset.copy(Y.matrix).multiply(new _().makeTranslation(Z.x,Z.y,Z.z)),Et.copy(Dt),Y.light=Me.clone();else{Y.matrix.copy(Y.offset);const vt=Y.matrix.elements;for(let Qe=0;Qe<3;Qe++)vt[12+Qe]-=vt[Qe]*Z.x+vt[Qe+4]*Z.y+vt[Qe+8]*Z.z}};Le(l,Oe,y,.0014),ne&&Le(c,Oe,g,85e-5),h.value=ne?c.map:l.map,f.value=ne?c.matrix:l.matrix,m.subVectors(p,Z).sub(k.origin.value),m.lengthSq()<126e4&&Le(v,m.normalize(),u,.0031)};for(const z of[n,i])z.wrapS=z.wrapT=bo,z.anisotropy=4;const M=L0(),S={value:null},x={value:w()},T={value:w()},V={value:$t.clone()},R={value:1},L=S0(s),k={...L.uniforms,flashLight:{value:new Wo(0,0,0,0)},ionLight:{value:new Wo(0,0,0,0)},occlusion:{value:1},origin:{value:w()},solarTint:{value:w(1,1,1)},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new Ii},airborne:{value:0},patina:{value:n},alloy:{value:i},workbench:{value:r.map},benchProj:{value:r.matrix},platform:{value:a.map},platformProj:{value:a.matrix},passage:T,yardSunlight:R,power:x,probe:S,sun:{value:Oe},planet:V,dockLamp:{value:p},lampMap:{value:v.map},lampProj:{value:v.matrix},noise:{value:t},plate:{value:M},distant:{value:o.map},yardProj:{value:o.matrix},localMap:{value:l.map},heroProj:{value:l.matrix}};function A(z,E,ne,Z=!1,Le=null){const Y={};Z&&(Y.HERO=1),Le&&(Y.EMBLEM=1);const Me=new Xt({uniforms:{...k,visibility:{value:1},rough:{value:z},metal:{value:E},pattern:{value:ne},insignia:{value:Le}},vertexShader:V0,fragmentShader:R0,vertexColors:!0,defines:Y,polygonOffset:!!Le,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return Me.defaultAttributeValues.aperture=[.5,1,.5,.37],Me.defaultAttributeValues.cover=[0],Me.defaultAttributeValues.coating=[0],Me.defaultAttributeValues.electric=[0,0,0],Me.defaultAttributeValues.seams=[0,0,0,0],Me}const D=A(.234,.56,.118),j=A(.372,.343,.177);D.defines.CELLS=j.defines.FOIL=1;const H=A(.241,.932,0);H.defines.SHIELDS=1,H.uniforms.pressed={value:T0()},H.uniforms.labEnvironment={value:null},H.uniforms.reflected={value:0};const se=A(.51,.45,.11,!0),C=A(.68,.16,.07,!0),I=A(.792,.015,0,!0);I.defines.FABRIC=1;function Q(z){return z.defines.CABIN=1,z.uniforms.localMap=h,z.uniforms.heroProj=f,z}for(const z of[I,se,C])Q(z);const O=Q(A(.44,.1,0,!0));O.defines.HELMET=1;const K=Q(A(.49,.21,0,!0));K.defines.SWITCHGEAR=1;function je(z,E){const Z=new Go(2688,896,Yo);Z.compareFunction=s?Xo:Zo,Z.minFilter=Z.magFilter=Rt;const Le=new vo(896*3,896,{depthTexture:Z,format:Jo}),Y=[w(-.744,1.371,-3.711),w(.458,1.17,-3.382),w(.668,1.007,-2.881)],Me=[w(-.67,.905,-3.32),w(.664,.905,-3.323),w(.67,.905,-3.029)],Et=new lo({colorWrite:!1,side:Tt}),wo=new gt(E.geometry,Et),Dt=z.getRenderTarget(),vt=z.autoClear;z.autoClear=!1,z.setRenderTarget(Le),z.clear();const Qe=Y.map((s0,Mo)=>{const Xe=new Pi([73,91,106][Mo],1,.046,.98);return Xe.position.copy(s0),Xe.up.set(0,0,-1),Xe.lookAt(Me[Mo]),Xe.updateMatrixWorld(),Le.viewport.set(896*Mo,0,896,896),z.setRenderTarget(Le),z.render(wo,Xe),new _().multiplyMatrices(Xe.projectionMatrix,Xe.matrixWorldInverse)});Et.dispose(),z.autoClear=vt,z.setRenderTarget(Dt),Object.assign(K.uniforms,{rackDepth:{value:Z},emitters:{value:Y},shade:{value:Qe}})}const we=A(.126,0,0,!0);we.uniforms.pitting={value:null},we.defines.ACRYLIC=1,we.transparent=!0,we.depthWrite=!1,we.premultipliedAlpha=!0;const F=A(.16,.45,0,!0);F.uniforms.cabinFrame={value:new _},F.uniforms.surround={value:null},F.uniforms.scuffs={value:null},F.defines.VISOR=1;const P=A(.344,.694,.61,!0);P.defines.BELL=1;const ue=new lo({vertexColors:!0,side:Tt});return ue.userData.unlit=!0,{setMeter(z){k.skyBeam.value=z},setAir(z){const E=z.battle?1-G.smoothstep(Oe.dot(z.up),.23,.618):0;k.solarTint.value.set(1+.18*E,1-.165*E,1-.46*E),k.airborne.value=1-G.smoothstep(z.altitude,17400,24500),z.range>=26e3?k.origin.value.copy(z.position):k.origin.value.setScalar(0),V.value.copy(z.up).negate(),R.value=G.smoothstep(No-Oe.dot($t),-.006,.006);const ne=Oe.dot(z.up)+Math.sqrt(1-1/(1+z.altitude/500658)**2);T.value.set(z.range>=26e3?1:0,G.smoothstep(ne,-.023,.009),z.heat)},setProbe:(z,E)=>{k.skyDiffuse.value=E,S.value=z},yard:o,lab:a,bench:r,probe:S,noise:k.noise,shared:k,project:b,cells:D,shields:H,foil:j,deck:C,inserts:K,railLight:je,reading:L,trim:se,helmet:O,suit:I,bell:P,power:x,arc:A0(t,x),lights:ue,hull:A(.46,.42,1),rail:A(.43,.58,.64),enamel:A(.4,.32,1,!0),iron:A(.36,.68,.76,!0),rubber:A(.62,.18,.29,!0),glass:we,visor:F,label:(z,E)=>A(.56,.2,0,E,z)}}function Qa(t,e,s){const n=document.createElement("canvas");n.width=t,n.height=e;const i=n.getContext("2d");s(i,t,e);const a=new c0(n);return a.anisotropy=4,a.colorSpace=h0,a}function Ka(t,e,s,n,i,a,r,o=!1){const l=new xo,c=w(...s),h=w(...n).multiplyScalar(.5),f=w(...i).multiplyScalar(.5),d=(g,v)=>c.clone().addScaledVector(h,g).addScaledVector(f,v);l.face([d(-1,-1),d(1,-1),d(1,1),d(-1,1)],r,[[0,0],[1,0],[1,1],[0,1]]),l.mesh(t,e.label(a,o),!1)}const ho=98304,Ne=ho*16/Math.PI,E0=Ne*(1/Math.sqrt(1-No*No)-1),Ut=$t.clone().multiplyScalar(Ne+E0),At=$t.clone().negate(),fo=Oe.clone().projectOnPlane(At).normalize().applyAxisAngle(At,.117),Wi=w().crossVectors(fo,At),Ce=4096,Gt=3072,ze={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},bt={west:-45800,north:471500,step:10,blend:320},{clamp:D0}=G,qe=(t,e,s)=>G.smoothstep(s,t,e),We=Math.sin,ut=Math.cos,ri=Math.PI/ho;function $a(t){const e=new Int16Array(t),s=Ce*Gt,n=ze.width*ze.height;if(e.length!==s+2*n)throw Error("Incomplete planet relief");for(let i=s;i<e.length;i+=n)for(let a=i+Ce;a<i+n;a++)e[a]+=e[a-Ce];for(let i=0;i<Gt+2*ze.height;i++){let a=0;for(let r=i*Ce;r<(i+1)*Ce;r++)e[r]=a+=e[r]}return e}function ti(){return{up:w(),right:w(),ahead:w(),x:0,y:0,height:0}}function oi(t,e){const{up:s,right:n,ahead:i}=e;s.subVectors(t,Ut);const a=s.length();e.height=a-Ne,s.multiplyScalar(1/a);const r=Math.atan2(s.dot(fo),s.dot(At));return e.x=Ne*Math.asin(D0(s.dot(Wi),-1,1)),e.y=Ne*r,i.copy(fo).multiplyScalar(ut(r)).addScaledVector(At,-We(r)),n.crossVectors(i,s),e}function Bi(t,e,s,n=w()){const i=t/Ne,a=e/Ne;return n.copy(At).multiplyScalar(ut(a)*ut(i)).addScaledVector(fo,We(a)*ut(i)).addScaledVector(Wi,We(i)).multiplyScalar(s+Ne).add(Ut)}const C0=-2e3,P0=2e4,F0=0,I0=0,li=-.0275,j0=.387;function ci(t){return 1-Math.abs(t-2*Math.floor(t*.5)-1)}function so(t,e,s){const n=Math.min(Ce-2,Math.floor(e)),i=Math.floor(s),a=e-n,r=s-i,o=n+i*Ce,l=t[o]+(t[o+1]-t[o])*a,c=t[o+Ce]+(t[o+Ce+1]-t[o+Ce])*a;return l+(c-l)*r}function hi(t,e,s){const n=(e-ze.origin[0])*ze.scale[0],i=(s-ze.origin[1])*ze.scale[1],a=Math.min(n,i,ze.width-1-n,ze.height-1-i);if(a<=0)return so(t,e,s);const r=so(t,n,i+Gt);return a>=116?r:G.lerp(so(t,e,s),r,qe(0,116,a))}const lt=684e3;function _i(t,e,s){const n=(e-bt.west)/bt.step,i=(bt.north-s)/bt.step,a=Math.min(n,i,ze.width-1-n,ze.height-1-i),r=a>0?so(t,n,i+Gt+ze.height):0;if(a>=bt.blend)return r;const o=1-qe(16200,21100,Math.hypot(e,s-lt));let l=o>0?hi(t,970.3+e/22.02,2213-(s-lt)/30.86)-7:0;if(o>0){const M=Math.hypot(e,s-lt),S=-.642*e+.767*(s-lt),x=.767*e+.642*(s-lt),T=.54-.019*S+.123*We(x*.394)+.079*ut(x*.81),V=G.lerp(T,-7,qe(15,53,S));l=G.lerp(V,l,qe(32,128,M)*Math.max(qe(-160,20,-S),qe(210,490,M)))}e+=C0,s+=P0;const c=e*ri,h=s*ri,f=li+(c-li)*j0,d=ci(.5+e/ho+F0+.153*We(.8125*h+1.68*f)+.113*We(f*1.32-h*.5)),g=ci(.5+s/ho+I0+.148*We(.25*h-.89*f)-.053*We(1.75*h+2.28*f)),v=d*(Ce-1),p=g*(Gt-1),m=.58*We(c*.82+h*.6875)+.36*ut(c*1.12-h*.3125)+.24*ut(2.19*c+.5*h),u=110+3180*(1-qe(94e3,184e3,Math.hypot(e,s)))+Math.max(0,m)*1270+qe(625e3,742e3,Math.abs(e))*3500,b=(hi(t,v,p)-u)*1.28*(1-o)+l*o;return a>0?G.lerp(b,r,qe(0,bt.blend,a)):b}const Ga={cargo:rt.s36,inlet:rt.e01,dawn:rt.s01,lab:rt.s20,summit:rt.e04,clouds:rt.e17},Ya=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],Xa=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],Za=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],Ja=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],es=Object.values(rt);function q0(t,e){const[s,n,i,a,r,o,l,c=0,h,f,d=1,g=1,v=0,p=0]=e;t.reset(),Bi(s,n,i,t.position);const{up:m,right:y,ahead:u}=oi(t.position,ti());h!=null&&(t.light=w().copy(u).multiplyScalar(Math.cos(h)*Math.cos(f)).addScaledVector(y,Math.sin(h)*Math.cos(f)).addScaledVector(m,Math.sin(f))),t.climate=[d,g,v,p];const b=u.multiplyScalar(Math.cos(a)).addScaledVector(y,Math.sin(a)),M=b.clone().cross(m).normalize();b.applyAxisAngle(M,r),m.applyAxisAngle(b,-o),t.orientation.setFromRotationMatrix(new _().lookAt(w(),b,m)),t.departed=!0,t.world.survey(t),t.minClearance=1,t.lens=l,t.ev=c}const H0=`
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
${H0}
`,O0=6,pe={metal:1/6,foil:2/6,ceramic:3/6,cells:4/6,satin:5/6};function W0(){const s=new Float32Array(262144),n=be(7414);for(let r=0;r<4600;r++){const o=n(0,512),l=n(0,512),c=n(0,ge),h=Math.cos(c),f=Math.sin(c),d=r<65?n(48,124):r<560?n(13,52):n(3,18),g=d*n(.078,.32)+.63,v=n(-.85,.85),p=n(.24,.87)*(n()<.46?-1:1)*g,m=Math.ceil(Math.abs(h)*d+Math.abs(f)*g*1.6),y=Math.ceil(Math.abs(f)*d+Math.abs(h)*g*1.6);for(let u=Math.floor(l)-y;u<=l+y;u++)for(let b=Math.floor(o)-m;b<=o+m;b++){const M=((b-o)*h+(u-l)*f)/d;if(Math.abs(M)>1)continue;const S=Math.abs(((u-l)*h-(b-o)*f)/g+M*M*v);if(S>1)continue;const x=1-M*M;s[(u&511)*512+(b&511)]+=p*x*x*(1-S)*(1-S)}}const i=new Uint8ClampedArray(4*262144);for(let r=0;r<262144;r++){const o=f=>s[(r+f+262144)%262144],l=.5*(o(1)-o(-1)),c=.5*(o(512)-o(-512)),h=1/Math.sqrt(1+l*l+c*c);i[4*r]=128-l*127*h,i[4*r+1]=128-c*127*h,i[4*r+2]=255*h,i[4*r+3]=218+28*(s[r]-.25*(o(2)+o(-2)+o(512*2)+o(-512*2)))}const a=new ei(new Uint8Array(i.buffer),512,512);return a.wrapS=a.wrapT=bo,a.generateMipmaps=!0,a.magFilter=Rt,a.minFilter=Fi,a.anisotropy=4,a.needsUpdate=!0,a}const B0=`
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
${Oi}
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
  float kind=floor(${O0.toFixed(1)}*finishId+.5);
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
}`;function ko(t,e=!1,s=!1){t.blanket??={value:W0()};const n=e?{CRUISER:1}:s?{LOCAL_SHADOW:1}:{};t.probe&&(n.FLEET=1),t.planetUp&&t.altitude&&(n.BAY=1);const i=new Xt({vertexShader:B0,fragmentShader:_0,vertexColors:!0,defines:n,uniforms:t});return i.defaultAttributeValues.coating=[0],i.defaultAttributeValues.access=[1],i}function N0(t,e,s,n,i){const c=Ge(1152,66,36,e),h=new Nt,f=[],d=w(0,0,1),g=w(),v=new N().setFromUnitVectors(n,d),p=new _().makeRotationFromQuaternion(v),m=new _,y=new N,u=w(),b=w(1,1,1),M=new _;Object.assign(i,{localDepth:{value:c.map},localView:{value:c.matrix},lightAxes:{value:new Ii},localPitch:{value:1/1152}});function S(L){const k=new Bo(L.geometry,L.material,36);k.count=0,k.castShadow=!0,k.frustumCulled=!1,k.instanceMatrix.setUsage(Qt);const A=new qi(new Float32Array(L.instanceMatrix.count*2),2);A.setUsage(Qt),L.geometry.setAttribute("slot",A),h.add(k),f.push({mesh:k,slot:A,source:L})}let x=0;function T(){x=0;for(const{mesh:L}of f)L.count=0}function V(L,k,A=L.side){const{mesh:D,slot:j}=f[A];if(x>=36){j.setXY(k,1e4,1e4);return}const H=(x%6+.5-6/2)*22,se=(Math.floor(x/6)+.5-6/2)*22;x++,j.setXY(k,H,se),D.setMatrixAt(D.count++,M.compose(u.set(H,se,0),y.multiplyQuaternions(v,L.q),b))}function R(){if(x){for(const{mesh:L,slot:k,source:A}of f)L.instanceMatrix.needsUpdate=!0,A.count&&(k.clearUpdateRanges(),k.addUpdateRange(0,A.count*2),k.needsUpdate=!0);m.extractRotation(s.matrixWorld).transpose().premultiply(p),i.lightAxes.value.setFromMatrix4(m),c.draw(t,h,g,d)}}return{add:S,begin:T,assign:V,draw:R}}function Ni(t){const e=[],s=new co;function n(d,g){d.updateMatrixWorld(!0),d.traverse(v=>{if(!v.isMesh||!v.castShadow)return;const p=v.geometry,m=p.boundsTree??=new b0(p,{indirect:!0,maxLeafSize:12}),y=v.matrixWorld.clone();g&&y.premultiply(g);const u=p.boundingSphere.clone().applyMatrix4(y);s.union(u),e.push({bvh:m,matrix:y,inv:y.clone().invert(),scale:y.getMaxScaleOnAxis(),bounds:u})})}n(t);const i=w(),a=w(),r=new Kt,o=new Kt,l=new co,c=d=>{const{position:g,velocity:v}=d;for(const p of e){if(p.bounds.distanceToPoint(g)>10.42)continue;const y=l.center.copy(g).applyMatrix4(p.inv);l.radius=10.42/p.scale,p.bvh.intersectsSphere(l)&&(p.bvh.shapecast({intersectsBounds:u=>l.intersectsBox(u),intersectsTriangle:u=>{u.closestPointToPoint(y,i),a.subVectors(y,i);const b=a.length();if(b>=l.radius||b<1e-7)return!1;a.divideScalar(b),y.addScaledVector(a,l.radius-b),a.transformDirection(p.matrix);const M=v.dot(a);return M<0&&(d.jolt=Math.min(1,d.jolt-M/90),v.addScaledVector(a,-1.045*M)),!1}}),g.copy(y).applyMatrix4(p.matrix))}};function h(d,g,v,p=0){if(r.origin.copy(d),s.distanceToPoint(d)>v)return v;r.direction.copy(g);for(const m of e){if(m.bounds.distanceToPoint(d)>v)continue;o.copy(r).applyMatrix4(m.inv);const y=m.bvh.raycastFirst(o,Tt,p/m.scale,v/m.scale);y&&(v=y.distance*m.scale)}return v}function f(d,g){r.direction.subVectors(g,d);const v=r.direction.length();if(v<.001)return;const p=h(d,r.direction.divideScalar(v),v);r.at(p<v?Math.max(7,p-1.6):v,g)}return{add:n,bounds:s,contact:c,clip:f,obstruction:h}}const ae=12172731,B=5331045,ee=8947581,U=2632750,ie=12945478,Qi=14210244,ye=[-1,1],Te=(t,e)=>t.coat(e,pe.metal),xe=(t,e)=>t.coat(e,pe.satin),Lt=(t,e)=>t.coat(e,pe.foil);function Q0(t,e,s,n,i,a,r){const o=r?24:8,l=(h,f,d,g,v)=>t.barrel(e,s,[[n+i*h,d*i],[n+i*f,g*i]],v,o);if(Te(t,()=>l(-1.81,-1.51,1.285,1.243,a?ie:ae)),!r)return;Lt(t,()=>l(-1.494,-1.028,1.238,1.234,a?13015385:9672344)),xe(t,()=>{l(-1.04,-.85,1.244,1.208,U),l(-.846,-.42,1.187,1.159,(h,f)=>f%4===1?B:ee),l(-.4,-.263,1.181,1.156,U)});const c=i>10;Te(t,()=>{for(let h=0;h<(c?24:12);h++){let f=ge*h/(c?24:12),d=h%3===0?ie:ae;t.at(e,s,n,[0,0,f],()=>{t.box(0,1.235*i,-1.36*i,.084*i,.088*i,.86*i,d,[.056,0,0]),h%3===0&&t.box(0,1.211*i,-.688*i,.154*i,.11*i,.32*i,U),c&&t.beam([0,1.23*i,-.92*i],[0,1.1*i,-.22*i],1.34,h%2?U:B)})}})}function Ue(t,e,s,n,i,a,r,o){t.at(e,s,n,r,()=>{t.barrel(0,0,[[-.5*a,.67*i],[-.455*a,.91*i],[-.405*a,i],[.401*a,i],[.46*a,.91*i],[.5*a,.66*i]],B,14,!0),Te(t,()=>t.barrel(0,0,[[-.41*a,1.01*i],[-.38*a,1.04*i],[.121*a,1.04*i],[.146*a,i]],o?12095602:ae,16)),Lt(t,()=>t.barrel(0,0,[[.153*a,1.021*i],[.392*a,1.028*i]],o?ie:ae,14));for(let l=-2;l<=2;l++)t.tube(0,0,l*.196*a,i*1.082,a*.022,l%2?U:ee,12);for(const l of ye)t.tube(l*.72*i,.79*i,0,.084*i,a*1.12,l>0?ie:B,6),t.box(l*i,0,0,i*.212,.7*i,a*.97,U);t.tube(0,0,.506*a,.438*i,.058*a,U,12)})}function K0(t,e,s){const n=be(2009+e);for(let i of ye)if(e){for(let a=0;a<8;a++){let r=-1.03+a*.276;const o=i*(101+Math.cos(r)*200),l=-118+Math.sin(r)*271,c=69-37*r*r;t.at(o,c,l,[.28*r,-i*r*.769,-.59*i],()=>{if(t.box(0,-5,0,24,15,66,B),xe(t,()=>t.box(0,3,0,22,3,62,a%4===2?ie:ee)),!!s){if(a%3===0)Ue(t,0,5,0,7.72,51,[0,0,0],!0);else for(let h=0;h<6;h++){const f=h*9-22,d=n(2.7,7.23);t.box(0,4,f,17,d,6,U),Te(t,()=>t.box(0,4+.5*d,f,16,1.34,3.12,a%2===0?ie:ee))}for(let h of ye)t.tube(h*9,6,0,1.01,65,U,8)}})}if(!s)continue;for(let a=0;a<4;a++)Ue(t,i*(32+a*13),74-a*4,217,6.32,72,[.17,-i*.174,0],!0);Ue(t,i*122,11,284,21,81,[0,.07*i,0],!0)}else{for(let a=0;a<6;a++){const r=-509+a*96,o=40.7+a*4.6,l=i*(42.4+5.93*a);t.at(l,o,r,[-.047,i*.062,0],()=>{if(t.box(0,0,0,14,4.7,82,a%3?B:3490128),xe(t,()=>t.box(0,2.57,0,12,.86,79,U)),!!s){(a===1||a===4)&&Ue(t,0,3.65,16,4.25,42,[0,0,0],!1);for(let c of ye){Te(t,()=>t.tube(c*6.26,3.67,0,.66,87,c===i?ae:ie,6));for(let h=0;h<7;h++)t.box(c*6.11,3.33,h*12-36,2.23,2.74,2.2,B)}for(let c=0;c<5;c++){if(c>=2&&(a===1||a===4))continue;const h=-31+c*15.1,f=n(.89,3.21),d=n()>.68?ae:ee;n()>.38?xe(t,()=>t.box(0,2.45+f*.45,h,9.83,f,14,Zt(d,n(.62,1.12)))):Lt(t,()=>t.box(0,3.15,h,8.72,1.12,12.6,ae));for(let g=0;g<4;g++)t.box(.74*i,3.17+f,h+g*1.46-2,6.42,.53,.64,U)}}})}if(!s)continue;Ue(t,60*i,27,465,14,103,[.084,0,0],!1),Ue(t,147*i,40,371,10,60,[.127,-i*.13,0],!1);for(let a=0;a<4;a++)Ue(t,i*(29+13*a),-54,212,6.11,143,[0,0,0],!1);for(let a=0;a<7;a++){const r=115+a*38;t.at(165*i,23,r,[0,0,i*-.41],()=>{t.box(0,0,0,20,12,34,U);for(let o=-1;o<=1;o++)xe(t,()=>t.box(o*5.16,6,0,4.5,n(1.6,6),33.2,o===0?B:ee));for(let o=0;o<3;o++)t.box(9*i,4,o*9-8,4.3,2.2,7.4,ae)})}}}function $0(t,e){for(const s of ye){const n=(e?4.17:1.86)*s,i=e?1.535:1.18;if(e){const r=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([o,l])=>Array.from({length:19},(c,h)=>{const f=(h/18-.5)*3.3+Math.PI/2,d=n+l*Math.cos(f),g=.228+l*Math.sin(f)*(o>1.1?1.08-.166*(o-1.1):1.066);return w(d,g,o)}));t.surface(r,(o,l)=>l>=7&&l<=10&&o>=3&&o<=5||o===8||o===2&&l>4&&l<13?null:o===3||o===7?10240285:o===4||o===6?l%6===1?B:Qi:l===2||l===15?12163683:o<2?7089953:7550769,!1,!1),Te(t,()=>t.surface(r,(o,l)=>o===8||o===2&&l>4&&l<13?ee:null,!1,!1)),t.at(3.96*s,.75,0,[0,0,s*1.14],()=>{t.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([o,l])=>[o*s,l]),.053,.144,13350289,.03),t.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([o,l])=>[o*s,l]),.136,.157,9578267),t.tube(2.213*s,.136,4.74,.09,1.61,B,9,[0,s*.091,0])}),t.at(4.8*s,.26,0,[0,0,-s*.48],()=>{t.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([o,l])=>[o*s,l]),.052,.139,7746337,.042),t.beam([s*.071,.035,2.87],[s*2.58,.052,-.68],.149,ee,.26)})}else Te(t,()=>t.barrel(n,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],ee,20)),t.barrel(n,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const a of ye)t.hose([[n+.54*a,i-.206,.36],[n+.61*a,i-.238,1.21],[n+.49*a,i-.282,1.86],[n+.48*a,i-(e?.467:.237),e?2.68:3.36]],.056,U,6,7);if(t.at(n,i,e?.18:.49,[.025,0,0],()=>{t.box(0,-.083,0,.79,.212,1.89,U);for(let a=-4;a<=4;a++)t.box(0,.058,a*.194,.72,.069,.112,a%4?B:ee,[.31,0,0]);for(const a of ye)Te(t,()=>t.tube(.382*a,0,0,.035,2.15,e?ie:ae,7))}),!e)Ue(t,s*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),t.at(0,.23,0,[0,0,-s*.061],()=>{xe(t,()=>t.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([a,r])=>[s*a,r]),-.141,.071,9013893,.081));for(let a=0;a<2;a++)t.box(s*(3.79+a*1.89),-.02,3.633+a*.18,1.78,.156,.123,U,[0,-s*.126,0]);for(let a=0;a<5;a++)t.box(s*3.83,.116,2.616+.14*a,.61,.056,.093,B,[0,-s*.126,0])});else{Ue(t,s*3.16,.712,.03,.274,3.51,[-.026,s*.028,0],!0);for(let a=0;a<4;a++)xe(t,()=>t.box(s*(1.79+.284*a),.297,.51,.193,.134,2.07,B,[0,-s*.035,0]))}}}function G0(t,e,s,n){const i=o=>Math.sign(o)*Math.pow(Math.abs(o),.55),a=be(3347+e),r=n?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const o of r){const l=s[o],c=s[o+1],h=(v,p)=>l[v]+p*(c[v]-l[v]),f=c[0]-l[0],d=n?o===2||o===6?2:o===3||o===4||o===7?1:Math.ceil(f/50):1,g=o===3||o===6;for(const v of ye){const p=(y,u,b)=>{const M=v>0?h(3,y)+1:-h(2,y)-14,S=h(1,y),x=h(4,y);return w(e*(x+(S+b)*i(Math.cos(u))),v*(13+M*.5+(M*.5+b)*i(Math.sin(u))),h(0,y))},m=(y,u)=>t.surface(e*v<0?y.map(b=>b.reverse()):y,u,!1,!1);for(let y=0;y<d;y++){const u=(y+(o===6?.179:.034))/d,b=(y+(o===5?.816:.967))/d,M=g?7.12:3.1+1.86*Math.sin(3*o+1.7*y+v),S=o===8?.75:o===3?1.04:o===6?1.43:1.09,x=Zt(o===3||o===7?9517097:y%3?10787458:7699576,a(.73,1.18)),T=n?[[u,-2],[u+.028,M],[b-.036,M],[b,-2]]:[[u,M],[b,M]],V=n?[-.46,-.38,-.069,.11,.42,.7,S,S+.065]:[-.38,.17,S];if(m(T.map(([C,I])=>V.map((Q,O)=>p(C,Q,I-(O===0||O===V.length-1?4.5:0)))),(C,I)=>n?C===0||C===2?B:I===0?U:I===1?ie:I===4?4803919:x:x),!n)continue;if((o===6||o===4||o===2)&&y===0){const I=[u+.064,b-.115];m(I.map(O=>[-.305,.21,.43,.74].map(K=>p(O,K,M+1.9))),U);const Q=o===4?2:5;for(let O=0;O<Q;O++){const K=u+.08+O*(b-u-.2)/Q,je=K+.69*(b-u-.2)/Q,we=M+2.81,F=[K,je].map(P=>[-.22,.12,.368,.7].map(ue=>p(P,ue,we)));o===2?Lt(t,()=>m(F,ee)):xe(t,()=>m(F,O===2?ie:B))}if(o===6&&v>0){const O=p(.036,.13,3.9);t.at(O.x,O.y,O.z,[0,-e*.291,0],()=>{t.box(0,0,0,33,32,21,U);for(let K=-1;K<=1;K++)t.box(11*e,K*11,0,23,8.2,19,K===1?ie:ee),t.box(23*e,K*11,0,1.25,6.72,16,B)})}}const R=g?.56:.16,L=M+.8,k=[u+.059,b-.064];if(v>0||o%2===1){const C=()=>m(k.map(I=>[R,R+.074,R+.173].map(Q=>p(I,Q,L))),y===1?ie:ae);g?Lt(t,C):xe(t,C)}const A=(b+1/d+u)*.5,D=[-.298,.06,.35,.741,1.21];if(xe(t,()=>m([A-.014,A+.014].map(C=>D.map(I=>p(C,I,M-.84))),ee)),o<2||o>7||v<0)continue;const j=[u+.064,b-.092];for(const C of j){const I=p(C,-.43,1),Q=p(C,.23,M+2),O=p(C,.83,M+1);t.beam(I.toArray(),Q.toArray(),1.75,B,2.31,4),Te(t,()=>t.beam(Q.toArray(),O.toArray(),.91,ae,1.1,4))}const H=p((u+b)*.5,-.11,M+.2),se=c[4]+c[1]-l[4]-l[1];t.at(H.x,H.y,H.z,[0,e*Math.atan2(se,f),0],()=>{const C=Math.hypot(se,f)*(b-u);t.box(0,0,0,5,10,C*.92,U);for(let I=-1;I<=1;I++){const Q=C*(I===1?.098:.236);t.box(e*2.9,0,C*I*.28,1.88,7.8,Q,I===-1&&o===5?ie:B),(I+y+o)%3===0&&t.box(e*4.1,1,C*I*.28,1.01,1.36,Q*.59,new Pe(1.94,1.53,.857))}})}}}}function Y0(t,e){for(const s of ye)t.at(51*s,124,-7,[.11,-.09*s,s*.48],()=>{const n=s>0?83:52;t.box(0,-4,0,18,14,n+6,B),t.box(0,6,0,11,9,n,U);for(let i=0;i<3;i++){const a=(i-1)*(n/3);if(t.box(0,18,a,10,26,n*.298,3621448),xe(t,()=>t.box(0,32,a,11,2,n*.311,i===0?ie:ee)),!!e){for(let r=-1;r<=1;r++)t.box(5.29*s,18,a+r*n*.089,1.3,24,.93,ae),t.box(5.31*s,18+8*r,a,1.5,1.07,n*.288,B);Lt(t,()=>t.box(0,3,a,19,5,n*.264,ae))}}});t.at(-11,161,6,[0,-.27,0],()=>{if(t.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],B),t.box(0,17,4,38,5,56,ie),t.box(0,8,0,46,6,56,U),!!e){for(let s=-3;s<=3;s++)for(let n of ye)t.box(n*23.1,8,s*7.27,1.41,1.3,4.86,s===1?U:new Pe(1.42,1.19,.77));for(let s of ye)t.tube(14*s,26,7,3.1,41,ae,8),t.box(14*s,19,5,6,8,48,ee);Te(t,()=>t.tube(-6,48,9,1.72,62,ae,8,[Math.PI/2,0,0])),t.beam([-11,18,10],[-6,56,9],1.51,ie)}})}function X0(t,e){const s=new Pe(1.79,1.21,.61);for(const n of ye){for(const[i,a,r,o,l]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])t.at(n*i,a,r,[-.05,n*.108,-n*.15],()=>{if(t.fair([[-o*.56,l*.34,-10,-1],[-o*.42,l*.85,-14,6],[-o*.25,l,-16,9],[o*.35,l*.96,-16,10],[o*.49,l*.72,-10,6],[o*.54,l*.24,-6,2]],(f,d)=>d===2?U:f===4?B:Qi,.439,e?12:8,1),t.box(0,8,2,l*1.32,4,o*.73,U),!e)return;const c=l===27?7:4,h=o*.71/c;for(let f=0;f<c;f++){let d=2+h*(f-.5*(c-1)),g=7+4*Math.cos(1.48*f+l);t.box(0,9+g*.25,d,l*1.17,g*.69,h*.86,f%3===0?B:U),xe(t,()=>t.box(-n*2,10+g*.57,d,l*.88,1.37,h*.74,f===2?ie:ee,[0,0,n*.174]));for(let v of[-1,0,1])t.box(-n*2,11+g*.57,d+h*.204*v,l*.89,.91,.82,U,[0,0,n*.174]);t.box(l*n*.517,10+g*.28,d,1.41,g*.75,h*.671,f===2?s:ae)}for(const f of ye){t.tube(f*l*.73,8,0,1.14,o*.785,B,6),Te(t,()=>t.tube(f*l*.73,9,0,.66,o*.678,ae,6));for(let d=-1;d<=1;d++)t.box(f*l*.732,9,d*o*.25,3.24,3.04,2.8,ee)}});e&&t.at(n*124,48,185,[0,.072*n,0],()=>{for(let i=-2;i<=2;i++){const a=25*i;t.box(0,6,a,17,12,20,B),xe(t,()=>t.box(0,12.67,a,15,2,19,i===0?ie:ae)),t.box(0,14,a,13,.91,14,U);for(let r=-2;r<=2;r++)t.box(0,15,a+r*2.65,11,1.6,1.28,ee)}Te(t,()=>t.tube(-n*9,12,0,1.19,138,ee,8))})}}const ce=2105638,dt=790548,te=7173243,He=12894647,me=11251372,Fe=2570056,Qo=13077318,Ot=9976362,St=new Pe(2.06,3.25,4.12),Be=new Pe(4.18,1.87,.51),Z0=new Pe(9.8,19.5,31),J0=new Pe(31,10.8,2.3),Ko=[-1,1];function ea(t,e){const s=i=>t.coat(i,pe.satin),n=be(40239);t.at(0,0,0,[0,0,Math.PI],()=>{t.hull([[-132,27,40,56],[-8,58,49,67],[307,62,53,68],[411,33,46,63]],dt);for(const i of Ko){const a=[[-178,15,33,59,.29,28*i],[-80,23,38,73,.3,42*i],[-8,18,44,88,.35,63*i],[48,20,44,90,.26,65*i],[257,23,47,91,.3,68*i],[321,26,34,89,.38,69*i],[387,32,35,76,.3,57*i],[438,18,33,62,.41,59*i]];if(t.hull(a,(r,o)=>o===0&&i<0||o===4&&i>0?ce:r===2?Ot:r===4?Fe:o===2?He:te),t.box(i*43,69,145,6,9,280,te),t.box(i*34,68,144,10,2,263,Fe),t.box(i*93,59,196,16,30,225,ce),t.box(i*94,72,193,12,8,195,me),!!e){t.box(i*45,80,146,3,9,285,dt);for(let r=0;r<12;r++){const o=14+r*24;t.box(i*43.4,80,o,1.8,3.45,19,r===0||r>9?Be:St),t.box(i*39.5,86,o,11.1,3.4,23,Fe),t.box(i*38.75,84.18,o,8.2,.41,16.2,r===0||r>9?J0:Z0),t.box(i*34.65,85.3,o,1.5,4.5,21.4,He),r%3===1&&t.box(i*34.6,87.8,o,1.45,.95,12.5,r>9?Be:St),t.box(i*42.7,80.7,o+10.3,3.9,18,3.2,te),t.box(i*39,74,o,4.6,6,13,ce),t.box(i*37.3,75,o,2.9,2.7,7.9,r%4?me:Be),t.box(i*21,68.2,o,26,1,21.9,r%3===0?te:Fe),t.box(i*24,68.74,o,4.24,.47,21.8,r%3===2?te:me),t.box(i*9.2,68.82,o,2.1,.67,23.75,r===2||r===9?Be:te),(r===4||r===7)&&t.box(i*17,69.8,o,9,2.5,9,He),t.box(i*21,68.65,o-9,25,1,1.27,te),r%3===1&&t.box(i*30,69,o,1.6,1.35,6,St)}t.tube(55*i,90.7,163,1.7,241,ce,7),t.tube(78*i,90.7,163,1.9,241,Fe,7);for(let r=0;r<9;r++){const o=62+26*r;if(t.box(i*67,91.35,o,18,3.5,24,Zt(He,n(.52,1.1))),r%3===1){t.box(i*67,93.6,o,14,2.9,16,ce);for(let l=-2;l<=2;l++)t.box(i*67,94.9,o+l*3,13,1.6,1.4,me,[.36,0,0])}}t.at(130*i,47,186,[.034,.015*i,-.29*i],()=>{t.box(0,-6,0,61,13,257,ce);for(let r=0;r<6;r++){const o=r*43-107;t.box(0,1,o,57,5,39,r===1?Ot:te),t.box(-i*4,5,o,41,6,34,dt);for(let l=-2;l<=2;l++)s(()=>t.box(-i*4,9,o+l*6,38,1.7,5.8,r%3?te:me,[-.65,0,0]));t.box(21*i,6,o,6,6,31,Fe),t.box(21*i,9,o+8,2.8,1.36,7,r%3?He:Be)}})}}if(t.hull([[-74,30,58,73],[8,44,62,84],[38,43,64,79]],Fe),t.hull([[290,43,64,77],[309,46,65,84],[376,32,58,74]],te),e){for(let i=-4;i<=4;i++)t.box(i*8,80,304,6,9,29,i%3?te:Fe),t.box(i*8,83,294,6.4,3.7,3.8,i%4?dt:Be);for(let i=-1;i<=1;i++)t.box(0,81.5,22+i*6,52,4,3,ce)}t.at(0,45,-344,[-.064,0,0],()=>{t.hull([[-218,18,-19,4],[-168,39,-17,13],[81,58,-21,17],[212,49,-25,10]],ce);for(const[i,a,r,o]of[[-15,-156,181,17.7],[19,-148,152,11.8],[18,24,144,19],[-23,43,102,12.8]])t.at(i,14,a,[0,0,0],()=>{const l=r*.87;if(t.lathe(0,0,[[0,.31*o],[.07*r,.85*o],[.14*r,o],[l,o],[.96*r,.65*o],[r,.31*o]],(c,h)=>c===2?h%9===1?te:me:Fe,e?12:8),!!e){for(const c of[.155,.49,.837]){const h=c*r;t.tube(0,0,h,o*1.085,6.3,ce,12),s(()=>t.tube(0,0,h,o*1.096,3.3,He,12)),t.box(0,-.74*o,h,2.3*o,1.3*o,6,te)}t.coat(()=>t.tube(0,0,r*.7,o*1.026,r*.197,o>16?me:Qo,12),pe.foil),t.box(.4*o,.94*o,r*.5,4,3,r*.65,ce),t.box(.4*o,o*1.06,r*.37,3,1.41,7,St)}});if(e)for(const i of Ko){const a=i*44;t.tube(a,24,27,3.1,244,te,7),s(()=>t.tube(a-4*i,27,25,1.45,248,me,7));for(let r=0;r<11;r++){const o=-99+r*24;t.beam([a,24,o],[a+5*i,7,o+12],2.4,He),t.beam([a+5*i,7,o+12],[a,24,o+24],2.4,He),r%2&&t.box(a,24,o,11,6,4,ce)}t.box(i*29,9,-178,9,9,65,Fe)}})})}function ta(t,e){const i=r=>t.coat(r,pe.satin),a=new Pe(6.9,2.2,.69);t.at(0,-81,30,[Math.PI/2,0,0],()=>{const r=e?56:16;if(t.barrel(0,0,[[-22,112],[17,119],[32,97],[38,98],[46,91],[50,70],[65,64],[73,64],[75,53],[43,48],[40,35],[41,2]],(o,l)=>o===1||o===6?10519136:o===2||o===5||o===8?l%7<2&&o===8?Be:dt:o===7?me:o===4?Ot:3424067,r),!!e){i(()=>t.barrel(0,0,[[50,77],[54,75],[55,69],[52,68]],me,r)),t.tube(0,0,44,33,9,ce,28);for(let o=0;o<28;o++)t.at(0,0,0,[0,0,o*Math.PI/14],()=>{t.box(57,0,75.3,13,11,3.4,o%7===1?Ot:te),t.box(45,0,50,6.1,8,4,o%7<3?a:Qo),o%2?(t.beam([108,0,17],[70,0,60],10,ce,8),i(()=>t.beam([116,0,21],[74,0,65],4.5,o%3?me:He,6)),t.box(84,0,54,13,12,8,3424067),t.box(89,0,58.5,4.2,8,1.7,o%3?St:Qo)):t.box(63,0,63,7,8,21,te)});i(()=>t.tube(0,0,51,15,10,me,20)),t.tube(0,0,57,12.5,5.4,dt,20)}});for(const r of Ko)if(t.beam([58*r,-102,17],[231*r,-64,-98],31,ce,41),!!e){t.beam([78*r,-121,33],[262*r,-79,-94],15,10519136,19);for(const o of[-1,1])i(()=>t.beam([70*r,-121,18+o*23],[243*r,-78,-101+o*23],5.3,me,4.3,6));for(let o=0;o<8;o++){const l=91+o*20;t.at(r*l,-116+4.55*o,7-o*13.9,[0,-r*.974,r*.132],()=>{t.box(0,0,0,54,20,18,o%3?3424067:te),t.box(4,-11,0,34,3.4,15,o===5?Ot:me),t.box(-19,-11.5,0,6,3,12,o%4===1?Be:ce)})}for(let o=0;o<11;o++){const l=(o-5)*.124,c=r*(95+152*Math.cos(l)),h=-115+278*Math.sin(l);t.at(c,-82+67*l*l,h,[0,-r*l*.54,0],()=>{const f=68+16*Math.cos(1.4*o);t.box(0,4,0,f+7,16,22,ce),i(()=>t.box(0,-4,0,f,6,15,o%4?te:10519136)),t.box(0,-7,3,f*.74,2,4,dt);for(let d=-2;d<=2;d++)(d+o)%4&&t.box(d*f*.135,-8,3,f*.082,1.6,1.64,o%3?Be:St)})}}}const ct=14013381,fi=15855067,re=2635338,ht=11548966,le=9869715,q=5857643,ve=1645342,W=4277321,Yt=12232588,kt=8660770,di=13322542,De=10118709,Wt=14921041,Ie=3623756,Vt=(t,e,s)=>new Pe(t,e,s),Bt=Vt(16,2.31,.74),zo=Vt(2.12,9.6,21),mt=Vt(1.58,1.08,.7),yo=Vt(.94,1.52,1.98),Ae=[-1,1];function po(t,e,s,n,i,a){const r=(o,l,c,h)=>{for(let f=0;f<5;f++){const d=(v,p)=>[o+Math.sin(v)*p,l-Math.cos(v)*p],g=f*ge/5;t.plate([d(g-.628,c*.4),d(g,c),d(g+.628,c*.4),[o,l]],n,n+.006*c,h)}};if(e){r(s,i,a,Wt);for(let o=0;o<4;o++){const l=(o-1.5)*.61;r(s+a*1.48*Math.cos(l),i+a*1.48*Math.sin(l),a*.25,Wt)}}else{t.tube(s,n-.05*a,i,1.16*a,.095*a,re,20,[Math.PI/2,0,0]);for(const o of Ae)t.box(s+o*a*1.45,n-.04*a,i,1.64*a,.064*a,.81*a,fi),t.box(s+o*a*1.6,n-.015*a,i,1.3*a,.029*a,.29*a,ht);r(s,i,a,fi)}}function Ki(t,e,s,n,i,a,r){const o=r?24:8;Q0(t,e,s,n,i,a,r),t.at(e,s,n,[0,0,0],()=>{const l=(c,h)=>t.lathe(0,0,c.map(([f,d])=>[f*i,d*i]),h,o);if(t.coat(()=>l([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(c,h)=>c===1?Yt:h%3===0?q:W),pe.satin),r){for(let c=0;c<4;c++)t.tube(0,0,(-.95-c*.26)*i,1.21*i,.083*i,c===2?ve:le,20);l([[-.047,1],[.05,.93],[.096,.79]],(c,h)=>h%2?W:q)}if(t.tube(0,0,i*.112,i*.801,i*.061,a?Bt:zo,o),r){t.tube(0,0,i*.16,i*.692,i*.02,W,o),t.tube(0,0,i*.184,i*.631,i*.023,a?Bt:zo,o);const c=a?Vt(4.81,.533,.182):Vt(.29,2.78,5.96);t.tube(0,0,i*.202,i*.561,i*.015,c,o),t.tube(0,0,i*.216,i*.432,i*.018,a?Bt:zo,o);for(let h=0;h<14;h++){const f=h*ge/14;t.box(Math.sin(f)*i*.603,Math.cos(f)*i*.603,i*.211,i*.039,i*.151,i*.04,h%2?c:q,[0,0,-f]),t.box(Math.sin(f)*i*.748,Math.cos(f)*i*.748,i*.174,i*.096,i*.209,i*.069,q,[0,0,-f])}}})}const $i=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function oa(t,e){const s=new xo(5.4,811+t),n=e?20:8,i=e?2:1,a=t?Ie:ct,r=t?Wt:ht;if(s.fair(t?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(o,l)=>o===0?r:l===2||l===6?t?kt:re:a,.68,n,i),s.coat(()=>s.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(o,l)=>o<3?1319468:a,.95,n,i),pe.metal),e){for(const o of[-2.89,-.54])s.fair([[o,.844,.43,o<-1?1.46:1.563],[o+.128,.85,.44,o<-1?1.48:1.55]],W,.91,n,1);for(let o=0;o<7;o++)s.box(0,1.236-o*.077,1.16+.26*o,.68-.029*o,.076,.17,ve,[-.26,0,0])}for(const o of Ae){const l=(c,h,f,d=.2)=>s.plate(c.map(([g,v])=>[g*o,v]),h-d,h,f,e?.066:0);if(!t)s.at(0,.23,0,[0,0,-o*.061],()=>{l([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,a,.4),l([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,re),l([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,r),l([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,re),e&&(po(s,!1,o*6.22,.036,2.93,.38),l([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,le),s.tube(7.77*o,0,2.78,.163,3.5,W,9))}),s.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(c=>[...c,0,1.86*o]),(c,h)=>c===2?r:h===2?re:a,.81,n,i),s.at(2.18*o,.41,0,[0,0,o*.96],()=>{l([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,re),l([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,r),e&&l([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,ct)});else if(l([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,kt,.61),s.fair([[-7.35,.065,.07,.22,0,o*5.31],[-4.9,.48,-.4,.66,0,o*4.7],[-1.8,1.14,-.99,1.45,0,o*4.17],[1.21,1.26,-1,1.55,0,o*4.17],[3.19,.99,-.7,1.15,0,o*4.17]],(c,h)=>c===0?Wt:h===0||h===4?Ie:c===3?De:di,.83,n,i),s.at(4.8*o,.26,0,[0,0,-o*.48],()=>{l([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Ie,.34),l([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,di)}),s.at(3.96*o,.75,0,[0,0,o*1.14],()=>{l([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,kt,.28),l([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,Wt)}),e){po(s,!0,o*2.87,.32,-1,.43);for(let c=0;c<9;c++)s.box(o*4.17,1.566+c*.008,-1.49+c*.26,.86,.04,.157,ve)}if(e){s.tube(o*1.014,-.18,1.62,.22,4.39,W),s.box(o*1.16,.14,4.51,.21,.14,.18,yo);for(let c=0;c<5;c++)s.tube(o*1.09,.063,2+c*.46,.274,.09,Yt)}}e&&$0(s,t);for(const[o,l,c,h]of $i[t])Ki(s,o,l,c,h,t,e);return s}const Gi=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function pt(t,e,s,n,i,a,r,o,l,c){const h=t.rand,f=i>50,d=a/o;for(let g=0;g<o;g++){const v=g/o,p=s+a*v,m=f?1-.266*v-.043*Math.cos(g*4.7):1-.5*v,y=n+r*(f?.138*(v-.31):0),u=e+(f?.046*i*Math.sin(g*2.87):0);if(t.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([b,M,S])=>[y+b*r*m,i*M*m,p+S*d,p+d*(.837-S*.51),.237,u]),(b,M)=>M===0||M===4||M<0?W:l),t.box(u,p+d*.813,y,i*m*.817,d*.47,r*.714*m,ve),c&&f)for(const b of Ae){const M=u+b*i*m*.474;t.at(M,p+.76*d,y,[0,0,-b*.177],()=>{t.coat(()=>t.box(0,0,0,i*.067,d*.122,r*m*.48,le),pe.satin),t.box(-b*.92,-.56,-.078*r*m,i*.081,d*.214,r*m*.175,re);for(let S=-3;S<=3;S++){const x=S*r*m*.069;t.box(.025*b*i,-d*.396,x,1.84,d*.49,r*m*.041,S===2?Yt:W),S%2===0&&t.box(.042*b*i,-d*.312,x,1.46,.74,r*m*.032,S===-2?mt:q)}})}if(c||g===o-1)for(const b of Ae)for(let M=-5;M<=5;M++)h()<.8&&t.box(u+b*i*m*(.491-.0022*Math.abs(M)),p+d*.5,y+r*m*M*.058,.96,1.21,r*m*.031,h()>.62?yo:mt)}t.box(e,s+a,n,i*.53,3,r*.48,l),f&&t.at(e,s+a,n,[0,0,0],()=>{const g=r*.067;if(t.fair([[-r*.409,i*.106,-5,.9],[-r*.286,i*.214,-6,g*.72],[-r*.115,i*.341,-4,g],[r*.159,i*.283,-3,g*.674],[r*.34,i*.246,-5,2.7]],(v,p)=>p===2?le:p===6?re:q,.451,c?12:8,1),!!c){for(const v of Ae){const p=r*.083;t.at(v*i*.308,0,.163*r,[.061,-v*.091,-v*.13],()=>{t.box(0,0,0,.11*i,7,r*.47,re),t.coat(()=>t.barrel(0,1,[[-r*.285,.971],[-r*.204,i*.066],[r*.182,i*.066],[r*.22,1.87]],Yt,12),pe.satin);for(let m=0;m<8;m++)t.tube(0,1,r*(m*.043-.168),i*.069,1.68,m%4?ve:le,9);t.hull([[-.181*r,2.67,1,p*.78],[-r*.088,2.63,1,p*1.27],[.081*r,2.06,1,p*.43]],W)});for(let m=0;m<4;m++){const y=-r*.37+m*r*.051;t.box(i*v*.113,g*(.383+m*.164),y,i*.196,2.57,r*.035,m%3?q:ve,[-.169,0,0])}}t.coat(()=>t.box(i*.103,g*.87,-r*.054,.17*i,4.5,r*.12,le),pe.foil)}})}function Ht(t,e,s,n,i,a){t.tube(e,s+i*.47,n,i*.025,i,a,6,[Math.PI/2,0,0]),t.tube(e,s+i,n,i*.014,i*.57,le,6,[Math.PI/2,0,0]),t.box(e,s+i*1.27,n,1.28,.93,1.28,Bt),i>35&&(t.tube(e,s+i*.19,n,i*.075,i*.34,W,8,[Math.PI/2,0,0]),t.box(e,s+.69*i,n,i*.267,1.023,1.73,q),t.tube(e+.114*i,s+i*.72,n,.521,i*.19,le,6,[Math.PI/2,0,0])),t.box(e,s+i*.79,n,i*.33,i*.033,i*.047,a)}function no(t,e,s,n,i,a,r,o,l){const c=t.rand,h=l?Ie:re;t.box(s,n,i,r,29,a,ve);for(let d=-1;d<=1;d++)t.coat(()=>t.tube(s+e*.5*r,n+d*8,i,3.51,a*.988,d===1?Yt:W,8),pe.metal);const f=o?Math.ceil(a/18):5;for(let d=0;d<f;d++){const g=a/f,v=i+g*(d+.5-f/2),p=c(.78,1.11),m=s+e*r*.46;if(t.box(m,n,v,p*r,29,g*.76,d%3?h:q),o){for(let y=0;y<5;y++){const u=c(1.3,7);t.coat(()=>t.box(m+e*p*r*.5,n+c(-14,14),v+c(-.37,.37)*g,u,c(1,8),c(1.8,7),[le,q,ve,W][y%4]),y%4===0?pe.foil:pe.satin)}if(d%5!==4)for(let y=-1;y<=1;y++)t.box(m+e*p*r*.52,n+(d%2?6:-7),v+y*4,1.62,1.48,2.42,d%3?mt:yo)}}}function zt(t,e,s,n,i,a,r,o,l){t.at(e,s,n,[i,0,0],()=>{t.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([h,f])=>[h*a,f*r]),-5,2.9,ve,.046);for(const h of Ae)t.box(h*a*.46,3.2,0,a*.098,1.93,r*.916,l);const c=Math.floor(r/5);for(let h=0;h<c;h++){const f=((h+.5)/c-.5)*r*.94;if(h%11<3)t.box(0,3.7,f,a*.71,1.96,3.72,h%2?q:W);else for(let d=-1;d<=1;d++){const g=t.rand(.78,4.16);t.box(d*.202*a,2.9+.5*g,f,a*.181,g,t.rand(1.1,4.6),t.rand()>.57?q:re)}h%7===1&&t.box(.32*a,5.86,f,1.57,.72,2.48,mt)}})}function ia(t,e){const s=t.rand;t.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(n,i)=>i===0||i===4?ve:i===2?re:W);for(const n of Ae){const i=r=>r.map(([o,l])=>[o*n,l]),a=[[-623,11,7,24,0,23*n],[-544,24,11,39,0,38*n],[-330,34,16,49,0,48*n],[-113,44,17,59,0,65*n],[83,53,16,70,0,81*n],[247,54,12,67,0,81*n],[406,41,12,66,0,65*n],[510,33,12,49,0,58*n]];if(t.fair(a,(r,o)=>o===4||o===0?q:r===3||r===0?re:r===2&&o===2?le:ct,.324,e?20:8,e?2:1),t.fair(a.map(([r,o,l,c,h,f])=>[r,o,-c*.94,-l,h,f]),(r,o)=>r===3?ht:o===6?q:le,.38,10,1),t.plate(i([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,re,.095),t.plate(i([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,ct,.11),t.plate(i([[115,127],[163,136],[163,221],[118,224]]),46,50,ht,.05),t.plate(i([[114,244],[168,244],[165,251],[117,251]]),46,50,ht),no(t,n,n*164,1,222,286,19,e,0),t.at(n*76,0,-252,[0,-n*.116,0],()=>no(t,n,13*n,0,0,383,17,e,0)),t.at(n*52,0,-495,[0,-n*.135,0],()=>no(t,n,7*n,0,0,125,13,e,0)),t.box(n*61,0,499,69,74,53,q),t.tube(n*134,-7,365,27,156,q,12),e){po(t,!1,138*n,48.28,301,10);for(let r=0;r<4;r++){const o=n*(48+r*7.6),l=48+r*5.21,c=-342+112*r;zt(t,o,l,c,-.046,18+r,66+r*6,!0,le)}for(let r=0;r<21;r++){const o=-350+r*19.4,l=48+r*.942,c=n*(27+r*.659);t.box(c,l+1.51,o,3.01,3.59,14.6,W,[-.046,0,0]),r%3===2&&t.box(c,l+3.64,o,1.48,.86,3.16,mt)}zt(t,92*n,68,134,.019,23,149,!0,re),zt(t,48*n,66,384,.037,19,92,!0,q);for(let r=0;r<6;r++){const o=57+r*44;t.hull([[o-12,5,34,58,.22,111*n],[o,7,36,72,.26,111*n],[o+18,5,35,68,.24,111*n]],r===2?ht:q),t.box(111*n,70,o,6,4,3.1,le)}for(let r=0;r<17;r++)t.box(n*124,50,7+r*6,23,3,4.1,r%2?W:ve),t.box(n*82,46,393+r*5.5,49-r*1.6,24,4.56,q,[.132,0,0]);for(let r=0;r<56;r++){const o=s(-478,352),l=n*(42+.059*(o+475)),c=42+Math.min(24,.043*(o+478));t.box(l+s(-12,12),c,o,s(3,13),s(1,10),s(4,18),Zt(ct,s(.36,1)))}for(let r=0;r<4;r++)pt(t,n*143,42,106+r*69,26,13,32,2,W,!1),Ht(t,n*143,56,106+r*69,s(11,29),q)}}if(t.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],ht),e)for(let n=0;n<150;n++){const i=-548+n*6.32,a=Math.min(29,10+(i+548)*.033),r=Math.min(67,26+.047*(i+548));for(const o of Ae)t.box(o*a,r+2,i,1.83,1.84,3,n%11?ve:yo);n%12===0&&t.box(0,r+1.7,i,a*1.82,1.3,1.2,ct)}pt(t,-60,62,259,91,60,234,4,le,e),pt(t,-63,121,299,61,43,96,3,ct,e),pt(t,67,55,319,65,34,155,3,re,e);for(const n of Ae)if(t.box(-60+n*38,93,265,24,7,137,re),t.box(-60+n*47,98,265,3,8,126,le),e)for(let i=0;i<16;i++){const a=209+i*7;t.box(-60+n*50,97,a,5,3,4,i%4===3?W:q),t.beam([-60+n*47,96,a],[-60+n*31,76,a],1.44,W)}if(Ht(t,-64,157,309,58,q),Ht(t,-49,121,220,49,q),e)for(let n=0;n<8;n++)Ht(t,s(-83,-39),155,s(276,318),s(10,36),W)}function aa(t,e){t.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(n,i)=>n===1?De:i===2?kt:Ie,.61,e?28:10,e?2:1);for(const n of Ae){const i=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],a=i.map(([r,o,l,c,h])=>[r,o,l,c,0,h*n]);t.fair(a.map(([r,o,l,c,h,f])=>[r,o*.918,l*.59,c*.51,h,f]),W,.42,10,1);for(const r of Ae)t.fair(a.map(([o,l,c,h,f,d])=>[o,l*.95,r>0?13:c*.97,r>0?h+12:-14,f,d]),(o,l)=>o===0||o===3?De:l%4===2?o<7?kt:W:l%4===0?Ie:o===8?q:le,.55,e?24:8,e?2:1);t.hull([[-72,41,-34,36,.1,115*n],[93,98,-58,46,.3,109*n],[281,67,-49,39,.21,89*n]],Ie),G0(t,n,i,e),t.tube(116*n,0,267,39,105,W,12);for(let r=1;r<i.length-1;r++){const[o,l,c,h,f]=i[r],[d,g,,,v]=i[r+1],p=v+g-f-l,m=d-o;t.at(n*(f+l+p*.5-13),0,o+m*.5,[0,n*Math.atan2(p,m),0],()=>{no(t,n,0,0,0,Math.hypot(p,m)*.98,13,e,1)}),e&&(t.at(n*f,h+11,o,[0,0,0],()=>{for(let y=-2;y<=2;y++)t.box(y*5,0,2,3,9,21,y%2?q:De)}),(r===3||r===6)&&pt(t,f*n,h+4,o,41,17,66,3,De,!0))}if(e){po(t,!0,n*244,98,-89,21),zt(t,n*213,89,45,.086,29,114,!0,De),zt(t,n*246,92,-208,-.104,35,91,!0,De),zt(t,n*246,-78,-208,.104,33,64,!0,W);for(let r=0;r<9;r++){const o=-.85+r*.209,l=n*(106+Math.cos(o)*151),c=-92+Math.sin(o)*283,h=102-32*o*o;t.at(l,h,c,[0,-n*o*.6,0],()=>{t.at(0,-2,0,[0,.269*n,-.056*n],()=>{const f=38+10*Math.cos(r*1.739);t.fair([[-16,f*.24,-19,-5],[-8,f*.88,-24,2],[0,f,-25,5],[7,f*.83,-22,3],[19,f*.29,-26,-4]],(d,g)=>d===1?q:g===2?Ie:W,.535,12,2),t.coat(()=>t.tube(0,3,0,2.16,f*1.87,r%3===0?De:q,9,[0,Math.PI/2,0]),pe.satin);for(let d=-4;d<5;d++)t.box(d*f*.2,4.88,0,3.82,2.93,4.3,d===3?mt:ve)})})}for(let r=0;r<9;r++)t.tube(n*142,58,51+13*r,5,71,r%3?q:W,8,[0,Math.PI*.5,0]),t.box(n*112,66,51+13*r,8,3,6,Bt)}}for(const n of Ae)t.at(0,0,0,[0,0,0],()=>{t.hull([[-452,4,-7,7,.18,107*n],[-340,22,-21,19,.34,182*n],[-190,28,-26,27,.17,187*n],[5,23,-33,39,.29,157*n]],(i,a)=>a===2?De:a===6?q:Ie)}),pt(t,n*99,44,96,33,41,77,4,kt,e);const s=e?58:20;t.at(0,88,-14,[-Math.PI/2,0,0],()=>{t.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(n,i)=>n===1||n===6?De:n===2||n===5?i%3===1?mt:ve:n===8?le:Ie,s)}),Y0(t,e),Ht(t,0,182,-14,73,De),pt(t,0,65,173,81,36,132,4,q,e)}const Yi=t=>t?.565:.67;function sa(t,e){const s=new xo(72,t?182:641);t?aa(s,e):(ia(s,e),X0(s,e)),K0(s,t,e);for(const[n,i,a,r]of Gi[t])Ki(s,n,i,a,r,t,e);return t?ta(s,e):ea(s,e),s}function na(){const t=new co(w(),13),e=new _,s=new Hi;return{set(n,i){e.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(i.matrixWorld),s.setFromProjectionMatrix(e,n.coordinateSystem,n.reversedDepth)},visible(n,i=13){return t.radius=i,t.center.copy(n),s.intersectsSphere(t)}}}function ra(t,e,s,n,i,a,r,o){const l=new Nt,c=n.shadowSize,h=Ge(c,2670,10500,i),f=Array.from({length:6},()=>new Wo(0,0,0,0)),d={...s.shared,silhouette:{value:h.map},fleetLight:{value:new _},pitch:{value:1/c},shadowPixel:{value:.98*5340/c},bursts:{value:f}},g=N0(e,i,t,r,d),v=ko(d,!0),p=ko(d),m=ko(d,!1,!0),y=new DataView(o);let u=0;const b=(F,P,ue=!0)=>{const z=F.mesh(new Nt,P).geometry;if(ue){const E=y.getUint32(u,!0);if(E!==z.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const ne=new Uint8Array(o,u+4,E);if(z.setAttribute("access",new ro(ne,1,!0)),u+=E+4,P===v){const Z=new Uint8Array(o,u,E*3);z.setAttribute("returnLight",new ro(Z,3,!0)),u+=Z.length}}return z},M=[0,1].map(F=>[!1,!0].map(P=>b(sa(F,P),v).scale(1,Yi(F),1))),S=[0,1].map(F=>[!1,!0].map(P=>{const ue=P?m:p,z=new Bo(b(oa(F,P),ue),ue,112);return P&&g.add(z),z.instanceMatrix.setUsage(Qt),z.frustumCulled=!1,t.add(z),z})),x=new xo(2);x.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),x.box(-.21,.12,-.06,.31,.25,1.18,2435116);const T=new Bo(b(x,p,!1),p,470);T.frustumCulled=!1,T.instanceMatrix.setUsage(Qt),t.add(T);const V=be(718),R=new N,L=w(),k=w(),A=Array.from({length:80},()=>({r:V(.18,1.24),speed:V(.34,1.1),dir:w(V(-1,1),V(-1,1),V(-1,1)).normalize(),spin:w(V(-1,1),V(-1,1),V(-1,1)).normalize()}));function D(F){T.count=0;for(const P of F.blasts){if(!P.live||P.kind||P.p.distanceToSquared(F.pilot.p)>1650**2)continue;const ue=P.age/P.ttl;for(let z=0;z<10&&T.count<470;z++){const E=A[(z+Math.floor(P.seed))%A.length];k.copy(P.p).addScaledVector(E.dir,(.08+2.86*ue*E.speed)*P.size),R.setFromAxisAngle(E.spin,P.age*(1+E.r*5)+P.seed),L.setScalar(E.r*(1-G.smoothstep(ue,.67,1))),T.setMatrixAt(T.count++,H.compose(k,R,L))}}T.instanceMatrix.needsUpdate=!0}for(const F of a){const P=new gt(M[F.side][+(F.p.length()<3500)],v);P.matrix.copy(F.transform),P.matrixAutoUpdate=!1,P.castShadow=!0,l.add(P),F.mesh=P}h.draw(e,l,w(0,0,-1125),r);const j=Ni(l);t.add(l);const H=new _,se=w(1,1,1),C=w(),I=[],Q=new Kt(w(),r),O=new Kt;function K(F){Q.origin.copy(F);for(const P of a)if(!(Q.distanceSqToPoint(P.p)>P.radius*P.radius)&&(O.copy(Q).applyMatrix4(P.inv),P.mesh.geometry.boundsTree.raycastFirst(O,Tt)))return!0;return!1}const je=na();function we(F,P){je.set(P,t),D(F),d.fleetLight.value.copy(t.matrixWorld).invert().premultiply(h.matrix);for(const z of S)for(const E of z)E.count=0;const ue=Math.min(520,119*P.projectionMatrix.elements[5])**2;g.begin();for(const z of F.craft)if(!z.death){const E=z.p.distanceToSquared(F.pilot.p)<ue&&je.visible(z.p),ne=S[z.side][Number(E)];ne.material===m&&g.assign(z,ne.count),ne.setMatrixAt(ne.count++,H.compose(z.p,z.q,se))}g.draw();for(const z of S)for(const E of z)E.instanceMatrix.clearUpdateRanges(),E.count&&(E.instanceMatrix.addUpdateRange(0,E.count*16),E.instanceMatrix.needsUpdate=!0);for(const z of a)z.mesh.geometry=M[z.side][+(F.pilot.p.distanceToSquared(z.p)<3500**2)];I.length=0;for(const z of F.blasts)z.live&&(z.energy=z.size*z.size*Math.exp(-4*z.age/z.ttl),z.power=z.energy/(100+z.p.distanceToSquared(F.pilot.p)),I.push(z));I.sort((z,E)=>E.power-z.power);for(let z=0;z<f.length;z++){const E=I[z];if(!E){f[z].w=0;continue}C.copy(E.p).applyMatrix4(t.matrixWorld),f[z].set(C.x,C.y,C.z,E.energy*1.61)}s.shared.flashLight.value.copy(f[0]),s.shared.occlusion.value=K(F.pilot.p)?.052:1,C.set((F.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(F.pilot.q).applyQuaternion(t.quaternion),s.shared.ionLight.value.set(C.x,C.y,C.z,F.flash*136)}return{update:we,clearance:j}}const Xi=`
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
`,Zi=`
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
`;function la(t,e,s,n,i){const l=t.extensions.has("EXT_color_buffer_float")?f0:d0,c=new vo(896,896,{type:l,depthBuffer:!1}),h=new ji,f=new _,d=new Xt({uniforms:{turbulence:i,frame:{value:f}},depthTest:!1,depthWrite:!1,vertexShader:`
      attribute vec3 start, tile;
      attribute vec4 style;
      uniform mat4 frame;
      varying vec2 state,coord;
      ${Xi}
      void main(){
        vec3 p=(frame*vec4(start,1.)).xyz;
        coord=position.xy;
        projectCloud(p,coord,style.x,mat3(frame));
        state=style.zw;
        gl_Position=vec4((tile.xy+tile.z*coord)*2.-1.,0.,1.);
      }`,fragmentShader:`
      varying vec2 state,coord;
      ${Zi}
      void main(){
        gl_FragColor=plume(state.x,state.y,fwidth(coord.x));
      }`}),g=new gt(s.geometry,d);g.frustumCulled=!1;function v(){const x=t.getRenderTarget();t.setRenderTarget(c),t.render(g,h),t.setRenderTarget(x)}s.geometry.instanceCount=1,s.geometry.attributes.style.setX(0,1),f.makeTranslation(0,0,-2),v(),s.geometry.instanceCount=0;const p={value:!1};Object.assign(s.material.uniforms,{plumes:{value:c.texture},cached:p});let m;s.onBeforeRender=(x,T,V)=>{p.value=V===m};const y=new _,u=new Hi,b=new co,M=new Di,S=new _;return x=>{m=x;const T=s.geometry,{start:V,style:R}=T.attributes;f.multiplyMatrices(x.matrixWorldInverse,e.matrixWorld),y.multiplyMatrices(x.projectionMatrix,f),u.setFromProjectionMatrix(y,x.coordinateSystem,x.reversedDepth),M.copy(x.position).applyMatrix4(S.copy(e.matrixWorld).invert());const L=(x.projectionMatrix.elements[5]*t.domElement.height/128)**2;let k=0;for(let A=0;A<T.instanceCount;A++)b.center.fromBufferAttribute(V,A),b.radius=R.getX(A),k<49&&b.center.distanceToSquared(M)<b.radius**2*L&&u.intersectsSphere(b)?(n.setXYZ(A,(k%7+.5)/7,(Math.floor(k/7)+.5)/7,.5/7),k++):n.setXYZ(A,0,0,0);n.clearUpdateRanges(),n.addUpdateRange(0,T.instanceCount*3),n.needsUpdate=!0,k&&v()}}const ca=`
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
${Xi}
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
}`,ha=`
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
${Zi}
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
}`;function pi(t,e,s,n,i,a){const r=new p0(2,2),o=new u0;o.setIndex(r.index),o.setAttribute("position",r.getAttribute("position"));const l=(m,y)=>{const u=new qi(new Float32Array(n*y),y);return o.setAttribute(m,u),u.setUsage(Qt)},c=l("start",3),h=l("stop",3),f=l("style",4),d=new Xt({vertexShader:ca,fragmentShader:ha,uniforms:i?{turbulence:i}:{noise:{value:e}},defines:i?{HOT_GAS:1}:{},transparent:!0,depthWrite:!1,blending:s?m0:g0,side:Tt,forceSinglePass:!0}),g=new gt(o,d);g.frustumCulled=!1,g.renderOrder=s?3:4,t.add(g);const v=i&&la(a,t,g,l("tile",3),i);let p=0;return{add(m,y,u,b,M,S){p>=n||(c.setXYZ(p,m.x,m.y,m.z),h.setXYZ(p,y.x,y.y,y.z),f.setXYZW(p,u,b,M,S),p++)},submit(m){o.instanceCount=p;for(const y of[c,h,f])y.clearUpdateRanges(),p&&y.addUpdateRange(0,p*y.itemSize),y.needsUpdate=!0;p&&v&&v(m),p=0}}}function fa(t,e,s,n,i){const a=pi(t,e,!1,6800),r=pi(t,e,!0,370,n,i),o=w(),l=w(),c=w(),h=w(),f=be(514),d=Array.from({length:97},()=>w(f(-1,1),f(-1,1),f(-1,1)).normalize().multiplyScalar(f(.21,1))),g=[];for(const v of s)for(const[p,m,y,u]of Gi[v.side])g.push({p:w(p,m*Yi(v.side),y+4).applyMatrix4(v.transform),size:u*v.scale*3.6,side:v.side});return function(p,m){const y=p.pilot.p;for(const u of g)a.add(u.p,u.p,u.size,1,u.side,.81);for(const u of p.craft){if(u.death||u.waiting)continue;const b=y.distanceTo(u.p);if(p.stage!=null&&b>16500)continue;const M=h.subVectors(y,u.p).normalize().dot(c.set(0,0,1).applyQuaternion(u.q));if(!(M<-.23)){if(p.stage!=null&&b>2100){const S=(.52+M*.41)/(1+b*b*26e-9);o.set(0,0,6.9).applyQuaternion(u.q).add(u.p),a.add(o,o,Math.min(82,b*.0104),1,u.side,S);continue}for(const[S,x,T,V]of u.exhausts??$i[u.side]){o.set(S,x,T+.25).applyQuaternion(u.q).add(u.p),l.set(S,x,T+2.3).applyQuaternion(u.q).add(u.p);const R=Math.max(V*(u.side?3.34:4.11),p.stage!=null?b*.0082:Math.min(10,b*.006));a.add(o,o,R,1,u.side,(u.side?.41:.52)+M*.29),b<360&&a.add(o,l,V*2.01,0,u.side,.3)}}}if(p.vessels)for(const u of p.vessels){if(u.death||!u.exhausts.length||y.distanceToSquared(u.p)>2e4**2)continue;const b=h.subVectors(y,u.p).normalize().dot(c.set(0,0,1).applyQuaternion(u.q));if(!(b<-.1))for(const[M,S,x,T]of u.exhausts)o.set(M,S,x+1).applyQuaternion(u.q).add(u.p),a.add(o,o,T*3.8,1,u.side,b*.81+.27)}for(const u of p.pulses)if(u.live){const b=u.p.distanceTo(y);if(p.stage!=null&&b>38800)continue;const M=u.large?4.41:u.player?.57:1.041,S=u.large?p.stage!=null?.102:.063:u.player?.013:.023;h.copy(u.velocity),p.inheritMotion&&u.owner.velocity&&h.sub(u.owner.velocity),l.copy(u.p).addScaledVector(h,-Math.min(S,u.age+.002)),a.add(u.p,l,M+(p.stage!=null&&u.large?Math.min(49,b*.00145):Math.min(9,b*85e-5)),0,u.side,(u.large?.96:u.player?1.4:.86)/(1+b*b*4e-9)),u.large&&b>1800&&b<24500&&p.stage!=null&&a.add(u.p,u.p,Math.min(83,b*.0062),1,u.side,.49/(1+b*b*4e-9)),b<860&&a.add(u.p,u.p,M*2.8,1,u.side,.43)}p.flash>0&&(o.set(p.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(p.pilot.q).add(y),a.add(o,o,1.9,1,0,p.flash*32));for(const u of p.blasts)if(u.live){const b=u.age/u.ttl,M=u.p.distanceTo(y);if(p.stage!=null&&M>19e3)continue;const S=u.size*(.15+.98*Math.sqrt(b)),x=Math.exp(-b*6.8),T=G.smoothstep(M/u.size,1.7,8),V=(.067+T*.363)*x;if(V>.004&&a.add(u.p,u.p,u.size*(1.42+T*1.03+x),1,2,V),!u.kind){r.add(u.p,u.p,S*(n?1.32:1),2,b,u.seed);const L=n?0:3;for(let k=1;k<=L;k++)c.copy(d[(k*31+Math.floor(u.seed))%d.length]),o.copy(u.p).addScaledVector(c,S*.83),r.add(o,o,S*(.33+k*.12),2,Math.min(1,b+k*.043),u.seed+k*3)}const R=M>2500?3:M>860?11:31;if(b<.79)for(let L=0;L<R;L++)c.copy(d[(L+Math.floor(u.seed))%d.length]),o.copy(u.p).addScaledVector(c,u.size*(.16+3.37*b)),l.copy(o).addScaledVector(c,-u.size*.24),a.add(o,l,Math.max(.082,u.size*.013),0,2,Math.exp(-b*3.1))}if(p.nodes)for(const u of p.nodes){if(!u.death||u.p.distanceToSquared(y)>10700**2)continue;const b=p.time-u.death;for(let M=11;M>=0;M--){const S=(b+M*.73)%8.76;if(S>b)continue;const x=u.seed+M*1.731,T=S/8.76;o.copy(u.p),o.x+=S*(12+S*2.3)+16*Math.sin(x+S*.58),o.y+=-93+S*42+16*Math.cos(x),o.z+=S*7+23*Math.sin(x),r.add(o,o,74+105*T,2,.37+.62*Math.sqrt(T),x)}o.copy(u.p),o.y-=92,a.add(o,o,148,1,2,.53+.14*Math.sin(9*b))}a.submit(),r.submit(m)}}const To=w(),Ct=w(),xt=w(),yt=w(),uo=w(),_t=w(),Ao=new Kt,$e={position:w(),velocity:w(),jolt:0};function ts(t){const e=new gt(t);return e.castShadow=!0,t.computeBoundingSphere(),Ni(e)}function ui(t,e,s,n,i=0){Ct.subVectors(e,t.p),xt.subVectors(s,t.velocity);const a=xt.length();if(!a)return n;xt.divideScalar(a);const r=-Ct.dot(xt);if(r<-t.radius||r>a*n+t.radius||Ct.lengthSq()-r*r>t.radius**2)return n;Ct.applyQuaternion(t.inv),xt.applyQuaternion(t.inv);const o=a*n,l=t.shell?.obstruction(Ct,xt,o,i)??o;return l<o?l/a:n}function ii(t,e,s,n){if(Math.min(e.y,e.y+s.y*n)>850)return n;const i=6/Math.max(1,s.length());let a=s.y<0?Math.max(0,(850-e.y)/s.y):0;for(;a<n;a+=i){if(yt.copy(e).addScaledVector(s,a),yt.y<-97||t.obstructed(yt.x,yt.y,yt.z))return a;if(yt.y>850&&s.y>=0)break}return n}function os(t,e){return!t.shell||e.p.distanceToSquared(t.p)>(t.radius+22)**2?0:($e.position.subVectors(e.p,t.p).applyQuaternion(t.inv),$e.velocity.subVectors(e.velocity,t.velocity).applyQuaternion(t.inv),$e.jolt=0,t.shell.contact($e),$e.jolt&&(e.p.copy($e.position).applyQuaternion(t.q).add(t.p),e.velocity.copy($e.velocity).applyQuaternion(t.q).add(t.velocity)),$e.jolt)}function is(t,e){const s=t.pilot.p;for(const i of t.vessels)i.death||!i.shell||i.p.distanceToSquared(s)>(i.radius+180)**2||(uo.subVectors(s,i.p).applyQuaternion(i.inv),_t.subVectors(e,i.p).applyQuaternion(i.inv),i.shell.clip(uo,_t),e.copy(_t).applyQuaternion(i.q).add(i.p));To.subVectors(e,s);const n=ii(t.plan,s,To,1);n<1&&e.copy(s).addScaledVector(To,Math.max(.19,n-.09))}function as(t,e){const s=t.pilot.p;Ao.origin.copy(s),Ao.direction.copy(e);for(const n of t.vessels)if(!(n.death||!n.shell||Ao.distanceSqToPoint(n.p)>n.radius**2)&&(uo.subVectors(s,n.p).applyQuaternion(n.inv),_t.copy(e).applyQuaternion(n.inv),n.shell.obstruction(uo,_t,14e3)<14e3))return!0;return s.y<800&&ii(t.plan,s,e,4e3)<4e3}function Ji(){const t=[],e=(n,i,a,r,o,l,c,h)=>{const f=w(i,a,r),d=new N().setFromEuler(new go(l,o,c,"YXZ")),g=new _().compose(f,d,w().setScalar(h)),v={p:f,q:d,scale:h,transform:g,side:n,inv:g.clone().invert(),radius:h*(n?530:665)};return t.push(v),v};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const s=be(322);for(let n=0;n<38;n++){const i=s(4900,11100),a=n<23?s(-.99,.99):s(1.05,5.3);e(n%2,i*Math.sin(a),i*s(-.665,.33),-i*Math.cos(a),s(-3,3),s(-.55,.55),s(-.7,.7),s(.56,1.38))}return t}function da(t){const e=[];for(const s of t){if(s.p.length()>5600)continue;const n=(i,a,r,o,l,c)=>{const h=w(i,a,r).applyMatrix4(s.transform),f=w(o,l,c).multiplyScalar(s.scale);e.push({p:h,q:s.q,inverse:s.q.clone().invert(),radius:f,reach:Math.max(o,l,c)*s.scale})};if(s.side){n(0,0,30,318,105,368);for(const i of[-1,1])n(i*172,0,-113,123,78,368)}else n(0,0,-120,109,65,531),n(0,3,288,175,81,326),n(-62,80,267,58,112,158)}return e}const{clamp:Lo}=G,Ve=w(),mi=w(),gi=w(),J=w(),Ze=w(),Je=w(),to=w(),Re=w(),fe=w(),vi=new _,bi=new N,xi=new N,Vo=w(0,1,0),Ro=w(0,0,-1),Ye=3820,ai=2190,yi=()=>({p:w(),velocity:w(),q:new N,hp:3}),wi=()=>({live:!1,p:w(),velocity:w(),ttl:0}),Mi=(t,e)=>Array.from({length:t},e);class pa{constructor(e=Ji(),s=null,n=!0){this.obstruction=s,this.ships=e,this.zones=da(e),this.pilot=yi(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=Mi(368,wi),this.blasts=Mi(96,wi),this.cooldowns=e.map((i,a)=>a%5*.113),this.beamIndex=this.blastIndex=0,this.rng=be(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,n&&this.fireTeams()}fireTeams(){const e=this.rng,s=(n,i,a,r,o,l,c,h,f=0,d=48)=>{const v={id:this.wings.length,side:n,home:w(i,a,r),course:w(),members:[],retask:f,hold:f,enemy:null};this.wings.push(v);const p=w(o,l,c).normalize(),m=new N().setFromRotationMatrix(vi.lookAt(w(),p,Vo));for(let y=0;y<6;y++){const u=yi(),b=Math.ceil(y/2),M=y%2?1:-1,S=w(M*d*b,b?e(-.52,.52)*d:0,b*d*e(.62,1.23));u.p.copy(S).applyQuaternion(m).add(v.home),u.velocity.copy(p).multiplyScalar(h),u.q.copy(m),Object.assign(u,{id:this.craft.length,slot:y,wing:v,off:S,side:n,speed:h,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:w(),avoid:w(),phase:e(0,ge)}),v.members.push(u),this.craft.push(u)}};s(0,-28,2,-44,.08,-.084,-1,119,1.7,36),s(0,36,9,-50,-.16,-.056,-1,103,1.31,31),s(1,1,0,-388,.009,.003,-1,113,4.1,52),s(1,251,-46,-427,-1,.216,.41,148,3,36),s(0,-461,-104,-795,1,.34,-.518,193,3.76),s(1,-370,29,-1103,.669,-.107,1,214,2.1),s(1,493,-383,-689,-.847,.46,.04,201,1.3),s(0,695,239,-1712,-1,-.25,.4,202,3.25),s(1,-24,-363,-1460,.48,.15,1,171,2.24),s(0,-116,137,-1293,-.41,-.336,1,171,1.7),s(1,704,163,-1420,-.86,-.44,.36,199,2.1),s(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),s(1,461,177,854,-.32,-.21,-1,180,3.75),s(0,-216,-343,750,.15,.36,-1,173,3.61);for(let n=14;n<28;n++){const i=e(0,ge),a=e(890,2710);s(n%2,a*Math.cos(i),e(-720,550),-970+a*Math.sin(i),-Math.cos(i),e(-.34,.34),-Math.sin(i),e(164,263),e(1,5),e(36,74))}s(1,-510,-602,-2025,.82,-.5,.11,218,4.2),s(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),s(1,820,902,-678,-1,-.39,-.2,210,2.74),s(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[n,i,a,r,o]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const l=this.craft[n];l.p.set(i,a,r),l.q.multiply(xi.setFromAxisAngle(Ro,o))}for(let n=0;n<68;n++){const i=this.craft[12+Math.floor(e(0,58))],a=this.craft[12+Math.floor(e(0,58))];if(i.side!==a.side){const r=this.pulse(i.p,i.side,a.p,i,!1),o=e(.1,.83)*Math.min(r.ttl,i.p.distanceTo(a.p)/1030);r.p.addScaledVector(r.velocity,o),r.age=o,r.ttl-=o}}for(const[n,i,a,r,o]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const l=this.burst(Re.set(i,a,r).applyMatrix4(this.ships[n].transform),o);l.age=e(.06,.51)}}burst(e,s,n,i=0){const a=this.blasts[this.blastIndex++%this.blasts.length];return a.live=!0,a.p.copy(e),n?a.velocity.copy(n).multiplyScalar(.28):a.velocity.setScalar(0),a.size=s,a.kind=i,a.age=0,a.seed=this.rng(0,95),a.ttl=i?.32:s>39?this.rng(2.7,4.7):this.rng(1.01,2.12),a}pulse(e,s,n,i,a){const r=this.pulses[this.beamIndex++%this.pulses.length];r.live=!0,r.p.copy(e),r.owner=i,r.side=s,r.large=a,r.player=i===this.pilot,r.velocity.subVectors(n,e);const o=r.velocity.length(),l=a?1560:this.inheritMotion?r.player?Ye:ai:r.player?1610:1030;if(r.velocity.setLength(l),this.inheritMotion&&i.velocity&&r.velocity.add(i.velocity),r.ttl=a?o/l:this.inheritMotion?r.player?.74:1.04:r.player?1.25:1.67,r.blocked=!1,this.obstruction){const c=r.velocity.length(),h=this.obstruction(e,Je.copy(r.velocity).normalize(),r.ttl*c,i.transform?92:0);h<r.ttl*c-.001&&(r.blocked=!0,r.ttl=h/c)}return r.age=0,r}task(e){const s=e.members.find(c=>!c.death);if(e.lead=s,!s)return;const n=this.rng;let i=1/0,a;for(const c of this.wings){if(e.side===c.side)continue;const h=c.members.find(d=>!d.death);if(!h)continue;const f=h.p.distanceToSquared(s.p)*n(.56,1.48);f<i&&(i=f,a=h)}const r=s.p.distanceToSquared(this.pilot.p)<4800**2,o=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const c=e.id%2?1:-1;e.course.set(c*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(o||n()<.43||!a){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const c=o&&r?438:1830;e.course.add(Re.set(n(-c,c),n(-.56,.56)*c,n(-c,c))),r||e.course.lerp(Re.set(0,0,-800),.6)}else e.enemy=a;e.retask=this.time+n(2.91,6.04)}steer(e,s){const n=e.wing,i=n.lead,a=this.time;if(e.death||!i)return;n.enemy&&!n.enemy.death?J.copy(n.enemy.p).addScaledVector(n.enemy.velocity,.41):J.copy(n.course),i!==e&&i.p.distanceToSquared(e.p)<740**2&&(gi.copy(e.off).applyQuaternion(i.q).add(i.p).addScaledVector(i.velocity,.65),J.lerp(gi,n.enemy?.67:.89));const o=n.id>=28,l=e.p.distanceToSquared(this.pilot.p)>(o?1150:3500)**2;l&&J.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&a>n.hold&&!l&&!o&&J.lerp(e.attack.p,i===e?.47:.26),J.x+=Math.sin(e.phase+a*.965)*51,J.y+=Math.cos(e.phase*.43+a*.76)*58,e.accel.subVectors(J,e.p).setLength(o?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(l?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const h of this.craft){if(h===e||h.death)continue;const f=e.p.distanceToSquared(h.p);f<2809&&e.avoid.addScaledVector(Re.subVectors(e.p,h.p),Math.min(29,6520/(f+19))*(1-f/2809))}Ze.copy(e.p).addScaledVector(e.velocity,.71);for(const h of this.zones){if(h.p.distanceToSquared(Ze)>(h.reach+97)**2)continue;Je.subVectors(Ze,h.p).applyQuaternion(h.inverse),Re.copy(h.radius).addScalar(82);const f=Je.divide(Re).length();f<1.46&&(Je.divide(Re).normalize().applyQuaternion(h.q),e.avoid.addScaledVector(Je,Lo(1.46-f,0,1)*860))}const c=this.pilot.p.distanceTo(e.p);c<54&&a>.29&&e.avoid.addScaledVector(Je.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-c)),a<n.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,s){if(e.death){if(e.death-=s,e.death>0)return;e.death=0;let r=this.ships[e.side?1:0];for(let o=0;o<27;o++){const l=this.ships[o];l.side===e.side&&l.p.distanceToSquared(this.pilot.p)<r.p.distanceToSquared(this.pilot.p)&&(r=l)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(r.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const n=this.time;(this.tick+e.id)%6===0&&this.steer(e,s),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(Re.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,s).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,s),Ve.copy(e.velocity).normalize(),mi.crossVectors(Ve,Vo).normalize();const i=Lo(mi.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(n*2+e.phase);if(e.bank+=(i-e.bank)*(1-Math.exp(-4.6*s)),bi.setFromRotationMatrix(vi.lookAt(Re.setScalar(0),Ve,Vo)).multiply(xi.setFromAxisAngle(Ro,e.bank)),e.q.slerp(bi,1-Math.exp(-6*s)),n>=e.seek){let r=.21,o=null;for(const l of this.craft){if(l.side===e.side||l.death)continue;fe.subVectors(l.p,e.p);const c=fe.length();if(c>1360||c<23)continue;const h=Ve.dot(fe)/c-c*26e-5;h>r&&(o=l,r=h)}if(e.side&&!this.respawn&&n>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const l=Ve.dot(fe.subVectors(this.pilot.p,e.p).normalize());l>.68&&(l>r||e.id%9===4)&&(o=this.pilot)}e.attack=o,e.seek=n+this.rng(.34,.71)}const a=e.attack;if(a&&!a.death&&n>e.next){const r=a.p.distanceTo(e.p),o=a===this.pilot?29:19;J.copy(a.p).addScaledVector(a.velocity,r/1030),J.add(Re.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(o)),Ve.dot(fe.subVectors(J,e.p).normalize())>.57&&this.pulse(e.p,e.side,J,e,!1),e.next=n+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let s=0;s<this.ships.length;s++){if(this.time<this.cooldowns[s])continue;const n=this.ships[s],i=this.ships[s>=16&&s<27?16+(s-16+1+Math.floor(e(0,5)))%11:(s+1+Math.floor(e(0,4))*2)%16];if(n.side===i.side){this.cooldowns[s]+=1;continue}const a=n.side?112:80,r=Ze.set(e(-a,a),n.side?55:48,e(-280,280)).applyMatrix4(n.transform),o=this.craft[Math.floor(e(0,this.craft.length))];if(s<16&&n.side!==o.side&&!o.death&&o.p.distanceToSquared(r)<1800**2)this.pulse(r,n.side,J.copy(o.p).addScaledVector(o.velocity,.52),n,!1);else{const l=J.set(e(-77,77),i.side?55:48,e(-291,272)).applyMatrix4(i.transform);this.pulse(r,n.side,l,n,!0)}this.cooldowns[s]=this.time+(s<10?e(.51,1.49):s<27?e(1.27,2.48):e(3.3,5.8))}}select(e=null){const s=this.pilot;e?Ve.copy(e.direction):Ve.copy(Ro).applyQuaternion(s.q);let n=this.inheritMotion?.99927:.9958,i=-2;this.target=this.threat=null;for(const a of this.craft){if(a.death||!a.side)continue;fe.subVectors(a.p,s.p);const r=fe.length(),o=e?Re.subVectors(a.p,e.origin).normalize().dot(Ve):fe.dot(Ve)/Math.max(.01,r),l=o-22e-5*r;l>i&&(this.threat=a,i=l);const c=o-r*(this.inheritMotion?9e-8:19e-7)+(a===this.lock?this.inheritMotion?48e-5:.0012:0);if(r<1760&&c>n){if(this.obstruction&&this.obstruction(s.p,Je.copy(fe).normalize(),r)<r-5)continue;n=c,this.target=a}}this.lock=this.target}release(e=null){const s=this.pilot;this.next=this.time+(this.inheritMotion?.172:.102);const n=this.fired++%2*2-1;Ze.set(5.07*n,-.28,-2).applyQuaternion(s.q).add(s.p);const i=this.target;if(!i)J.copy(e?.origin??s.p).addScaledVector(Ve,600);else{J.copy(i.p),fe.copy(i.velocity),this.inheritMotion&&fe.sub(s.velocity);for(let a=0;a<2;a++)J.copy(i.p).addScaledVector(fe,Ze.distanceTo(J)/(this.inheritMotion?Ye:1610))}this.pulse(Ze,0,J,s,!1),this.flash=.068}impact(e,s){if(e.live=!1,s===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const n=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,n-this.shield)),this.shield=Math.max(0,this.shield-n),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(s.p,48,s.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),s.hp-=e.player?1.23:this.inheritMotion?.18:1,s.hp>0){this.burst(e.p,8,s.velocity,1);return}s.death=this.rng(4,8),this.burst(s.p,26,s.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,s){const n=Math.min(e.ttl,s);if(e.age+=n,e.ttl-=s,e.p.addScaledVector(e.velocity,n),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let i=null,a=1/0;for(let r=e.side?-1:0;r<this.craft.length;r++){const o=r<0?this.pilot:this.craft[r];if(o.side===e.side||o.death||o.p.distanceToSquared(e.p)>120**2)continue;fe.subVectors(e.p,o.p),to.subVectors(e.velocity,o.velocity);const l=Lo(fe.dot(to)/Math.max(.01,to.lengthSq()),0,n),c=e.player?this.inheritMotion?7.3:9.7:o===this.pilot?8:8.5;fe.addScaledVector(to,-l).lengthSq()<c*c&&-l<a&&(a=-l,i=o)}i&&(e.p.addScaledVector(e.velocity,a),this.impact(e,i))}step(e,s,n=null){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const i of this.wings)(this.time>=i.retask||i.lead?.death)&&this.task(i);for(const i of this.craft)this.move(i,e);this.resolveSpacing?.(),this.barrage(),this.select(n),s&&!this.respawn&&this.time>=this.next&&this.release(n);for(const i of this.pulses)i.live&&this.travel(i,e);for(const i of this.blasts)i.live&&(i.age+=e,i.p.addScaledVector(i.velocity,e),i.age>=i.ttl&&(i.live=!1))}}const et=w(),Si=w(),Eo=w(),tt=w(),ua=w(),ma=w(),ga=w(),{min:Pt,max:wt}=Math,Do=t=>Array.from({length:t},()=>({live:!1,p:w(),velocity:w()})),$o=2800/Ye,ot=t=>t&&!t.death&&!t.waiting;class ss{constructor(e){this.plan=e,this.rng=be(87341),this.time=this.tick=this.index=this.fx=this.fired=this.flash=this.hit=this.streak=this.damage=0,this.shield=100,this.next=this.respawn=this.lost=this.eliminations=this.intercepts=0,this.lastHurt=this.lastKill=-10,this.pulses=Do(4096),this.blasts=Do(310),this.waves=Do(12),this.inheritMotion=!0,this.target=null,this.ruptures=[],this.quake=0}burst(e,s,n=0,i=null){const a=this.blasts[this.fx++%this.blasts.length];return a.live=!0,a.size=s,a.kind=n,a.seed=this.rng(0,76),a.p.copy(e),i?a.velocity.copy(i).multiplyScalar(.28):a.velocity.setScalar(0),a.age=0,a.ttl=n?.28:s>80?this.rng(2.5,4.2):this.rng(1.1,2),a}wave(e){const s=this.waves.find(n=>!n.live)??this.waves[0];s.live=!0,s.age=0,s.p.copy(e.p),s.q=e.q,s.ttl=e.type==="carrier"?8.4:e.type==="frigate"?4.6:2.8,s.size=e.type==="carrier"?7100:e.type==="frigate"?1760:613,e.p.distanceTo(this.pilot.p)<s.size*2.7&&(this.quake=1)}destroy(e,s=!1){if(!e.death)if(e.hp=0,e.death=this.time||.001,e===this.pilot?(this.lost++,this.respawn=5,this.flash=0,this.shield=0):(e.type==="node"&&this.stage===2&&!this.nodes.some(ot)&&(this.end=this.time+3.85),s&&(this.eliminations++,this.lastKill=this.time),e.side&&e.airborne&&!e.surface&&!e.zone?.id&&this.intercepts++),e.type==="carrier"||e.type==="frigate"||e.type==="node"||e.type==="special"){const n=e.type==="carrier";this.ruptures.push({a:e,age:0,next:0,delay:n?2.3:e.type==="frigate"?1.15:.4}),e.breaking=!0,this.burst(e.p,n?404:130)}else this.burst(e.p,e.type==="battery"?48:29,0,e.velocity)}explosions(e){this.quake=Math.max(0,this.quake-e*.63);for(const s of[this.blasts,this.waves])for(const n of s)n.live&&((n.age+=e)>n.ttl&&(n.live=!1),n.p.addScaledVector(n.velocity,e));for(let s=this.ruptures.length-1;s>=0;s--){const n=this.ruptures[s],i=n.a,a=i.type==="carrier",r=a?1:i.type==="frigate"?.24:.081;if(n.age+=e,n.age>n.delay){i.breaking=!1,this.wave(i);const o=a?10:14;for(let l=0;l<o;l++){const c=this.rng(-430,430),h=this.rng(-145,190),f=a?((l+this.rng(.14,.86))/o-.5)*3910:this.rng(-1920,1920);tt.set(c,h,f).multiplyScalar(r).applyQuaternion(i.q).add(i.p),this.burst(tt,r*this.rng(a?640:490,1060)).velocity.subVectors(tt,i.p).multiplyScalar(this.rng(.04,.37))}this.burst(i.p,r*1740,1),this.ruptures.splice(s,1)}else n.age>=n.next&&(tt.set(this.rng(-490,490),this.rng(-213,260),3910*(n.age/n.delay-.5)).multiplyScalar(r).applyQuaternion(i.q).add(i.p),this.burst(tt,this.rng(210,630)*r),n.next+=a?.158:.045)}}hurt(e,s,n=!1,i=e.p){if(!(!ot(e)||this.time<e.grace)){if(e.guards?.some(ot)){n&&(this.blocked=this.time+.74),this.burst(i,19,1);return}if(!n&&(e.guard||e.link)&&(s*=.16),!n&&e.convoy&&(s*=.27),e===this.pilot){if(this.end||this.time-this.lastHurt<.42)return;this.lastHurt=this.time,this.damage=.65;const a=Pt(this.shield,s);this.shield-=a,s-=a}else n&&(this.hit=.22,this.streak++),e.side&&(e.type==="node"||e.type==="special")&&(n?e.breach=this.time+6:(!e.breach||this.time>e.breach)&&(s=Math.min(s*.16,Math.max(0,e.hp-e.maxHp*.55)))),e.airborne&&this.time<e.field&&(s*=.62),e.airborne&&this.rng()<.26&&(e.breakUntil=this.time+this.rng(.7,1.67));e.hp=wt(0,e.hp-s),e.hp<=0?this.destroy(e,n):e!==this.pilot&&this.burst(i,e.airborne?9:n?25:13,1)}}select(){const e=this.pilot,s=e.p,n=ua.set(0,0,-1).applyQuaternion(e.q);let i=null,a=1/0;for(const r of this.bySide[1]){if(!r.side||!ot(r))continue;et.subVectors(r.p,s);const o=et.dot(n);if(o<0||o>6900)continue;if(r.shell){if(!r.giant){const d=r.type==="node"?67:0;et.y+=d;const g=et.dot(n),v=r.radius*.5+Math.min(220,o*.075);if(et.lengthSq()-g*g<v*v&&o<4180&&o*.74<a){i=r,a=o*.74;continue}}const f=ui(r,s,ga.copy(n).multiplyScalar(Ye).add(r.velocity),1.65);f<1.65&&f*Ye<a&&(i=r,a=f*Ye);continue}const l=(r.airborne?12:r.radius*.62)+Pt(290,o*(r===this.target?.143:.109)),c=(et.lengthSq()-o*o)/(l*l);if(c>1||o>3740)continue;const h=c*980+o*.67-(r===this.target?166:0)-(r===this.priority?230:0);h<a&&(i=r,a=h)}this.target=i}pulse(e,s,n,i,a=!1){const r=e===this.pilot,o=this.pulses[r?this.fired%32:32+this.index++%(this.pulses.length-32)];o.last=this.time,o.zone=e.zone;const l=r?Ye:a?1510:ai;o.live=!0,o.p.copy(s),o.side=e.side,o.owner=e,o.player=r,o.age=0,o.large=a,o.stop=null;const c=ma.copy(i);if(!r&&n&&!n.giant){Si.subVectors(n.velocity,e.velocity);for(let f=0;f<2;f++)c.copy(i).addScaledVector(Si,s.distanceTo(c)/l)}if(!r){const f=c.distanceTo(s)*(a?.037:e.airborne?.023:.027);c.add(et.set(this.rng(-f,f),this.rng(-f,f),this.rng(-f,f)))}o.velocity.subVectors(c,s).setLength(l).add(e.velocity),o.ttl=a?5.7:r?$o:1.54;for(const f of r||e.zone?.near?this.vessels:e.zone.hulls){if(f===e||!ot(f)||!f.shell)continue;const d=ui(f,o.p,o.velocity,o.ttl);d<o.ttl&&(o.stop=f,o.ttl=d)}const h=ii(this.plan,o.p,o.velocity,o.ttl);return h<o.ttl&&(o.stop=null,o.ttl=h),o.force=r?24:a?19:e.airborne?4:6,o}release(){const e=this.pilot;this.next=this.time+.172,Eo.set(this.fired++%2?5.07:-5.07,-.28,-2).applyQuaternion(e.q).add(e.p),tt.set(0,0,-1).applyQuaternion(e.q).add(Eo),this.pulse(e,Eo,null,tt),this.flash=.068}travel(e,s){const n=Pt(e.ttl,s);let i=n,a=null;const r=e.player?this.bySide[1]:e.zone.sides[1-e.side],o=(e.velocity.length()+630)*n,l=e.side&&e.zone.id&&e.zone.near;for(let c=0;c<r.length+l;c++){const h=r[c]??this.pilot;if(!ot(h)||h.shell)continue;const f=h.radius*(h.airborne?e.player?1:.93:1),d=h.p.x-e.p.x,g=h.p.y-e.p.y,v=h.p.z-e.p.z;if(Math.abs(d)>f+o||Math.abs(g)>f+o||Math.abs(v)>f+o)continue;const p=e.velocity.x-h.velocity.x,m=e.velocity.y-h.velocity.y,y=e.velocity.z-h.velocity.z,u=wt(0,Pt(i,(d*p+g*m+v*y)/wt(.1,p*p+m*m+y*y)));(d-u*p)**2+(g-u*m)**2+(v-u*y)**2<f*f&&(i=u,a=h)}if(e.p.addScaledVector(e.velocity,i),e.age+=i,e.ttl-=n,a||e.ttl<=0){e.live=!1;const c=a??e.stop;ot(c)&&c.side!==e.side?this.hurt(c,c===this.pilot?e.force*1.41:e.force,e.player,e.p):e.stop&&this.burst(e.p,10,1)}}fight(e,s){this.flash=wt(0,this.flash-e),this.hit=wt(0,this.hit-e),this.damage=wt(0,this.damage-e),this.respawn||(this.time-this.lastHurt>5&&(this.shield=Pt(100,this.shield+e*7)),this.tick%5===0&&this.select(),!this.end&&s.firing&&this.time>=this.next&&this.release());for(const n of this.pulses)n.live&&(n.player?this.travel(n,e):n.last!==this.time&&n.zone.clock===this.time&&(this.travel(n,this.time-n.last),n.last=this.time));this.explosions(e)}}const oe=G.clamp,he=(t,e)=>1-Math.exp(-t*e),va=new N().setFromEuler(new go(.274,-.455,.035,"YXZ")),ki=new N,Co=new N,it=w(),ke=w(),Mt=w(),de=w(),ba=314,xa=586,ns=964,ya=1048;function e0(t,e,s){return e.throttleAxis&&(t.lever=oe(t.lever+e.thrust*s*.86,0,1)),e.brake&&(t.lever=0),t.jet=!!(e.throttleAxis&&t.air>.146),t.airbrake=!!(t.jet&&(e.drift||e.brake)),t.drifting=!!(!t.jet&&e.drift&&!e.brake),e.throttleAxis&&t.assist?t.lever:e.thrust}function t0(t,e,s,n,i){const a=Math.sin(s),r=Math.cos(s),o=(a*.98*G.smoothstep(n,60,290)+e.yaw*.185)*i,l=e.yaw*1.31-s;return t.set(e.pitch*1.46*i+a*o,r*o-e.x*.43*i,e.roll?e.roll*2.56:oe(Math.atan2(Math.sin(l),Math.cos(l))*5.9,-3.4,3.4))}function Po(t,e,s,n,i,a=!1){const r=Math.min(n*.43,i*.413),o=Math.hypot(e,s),l=Math.max(0,(o/r-.066)/.934),h=(a?.74*Math.tanh(l*(.39+.35*l)/.74):Math.min(1,l*(.39+.61*l)))/Math.max(.001,o);t.dx=e*h,t.dy=s*h}class rs{constructor(e){this.world=e,this.up=w(),this.position=w(),this.orientation=new N,this.velocity=w(),this.spin=w(),this.vector=w(),this.angular=w(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.defense=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(va),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=this.lever=0,this.jet=this.airbrake=this.drifting=!1,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(e,s,n){this.world&&(s=this.world.drive(this,s,e));const{position:i,orientation:a,velocity:r,spin:o}=this,{pitch:l,yaw:c,roll:h,brake:f}=s,d=e0(this,s,e),g=this.jet?0:s.x,v=this.jet?0:s.y,p=s.boost&&!this.drifting&&!this.airbrake,m=this.guided?1:2;(g||v||d||l||c||h||p)&&(this.departed=!0,this.lens&&(g||v||d||p)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+e*20)),this.jolt*=Math.exp(-5*e);const y=p&&!f?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*e)+Math.max(0,y-this.boost)*e*15),this.boost+=(y-this.boost)*he(y?7.1:4.8,e);const u=1/(1+Math.max(0,r.length()/m-445)*49e-5);it.set(l*1.028*u,c*1.01*u,h*1.81*Math.sqrt(u));const b=s.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(b){const R=G.smoothstep(this.air,.009,.37);Mt.copy(this.up).applyQuaternion(Co.copy(a).invert());const L=R*G.smoothstep(Math.hypot(Mt.x,Mt.y),.12,.52),k=Math.atan2(Mt.x,Mt.y)-this.bank,A=this.bank+L*Math.atan2(Math.sin(k),Math.cos(k));!h&&L>0&&(this.bank=Math.atan2(Math.sin(A),Math.cos(A)));const D=(this.battle?1.45:1.1)*u*(1-.32*R),j=l*D+L*(1-G.smoothstep(Math.abs(l),0,.21))*oe(Mt.z*1.16,-.57,.57),H=c*D,C=oe(c*(1.57-.58*R)-g*(.47-.16*R),-1.49,1.49)-A,I=h?h*2.18:oe(Math.atan2(Math.sin(C),Math.cos(C))*4.56,-2.86,2.86);it.set(Math.cos(this.bank)*j+Math.sin(this.bank)*H,Math.cos(this.bank)*H-Math.sin(this.bank)*j,I),this.jet&&t0(it,s,A,r.length(),u)}this.angular.subVectors(it,o).clampScalar(-1,1),o.lerp(it,he(f?13:8.85,e)),b&&!h?this.bank=oe(this.bank+o.z*e,-Math.PI,Math.PI):this.bank=0;const M=o.length();if(M>1e-5&&(ki.setFromAxisAngle(it.copy(o).divideScalar(M),M*e),a.multiply(ki).normalize()),b){const R=Math.cos(o.z*e),L=Math.sin(o.z*e);o.set(R*o.x+L*o.y,R*o.y-L*o.x,o.z)}const S=p?1:this.airbrake?Math.min(d,.32):d,x=this.guided?157:this.battle?xa:ba;if(Co.copy(a).invert(),ke.copy(r).applyQuaternion(Co),de.set(g,v,-S).clampLength(0,1),f)de.copy(ke).multiplyScalar(-4.25).clampLength(0,179*m);else if(this.drifting)de.setScalar(0);else if(this.assist||this.guided){const R=this.battle?113+Math.min(490,1.29*Math.abs(ke.z)):m*65+Math.min(m*430,(this.guided?.62:1.07)*Math.abs(ke.z)),L=this.guided?0:e,k=2.24,A=(g*68-ke.x-o.y*ke.z*L)*k+o.y*ke.z,D=(v*68-ke.y+o.x*ke.z*L)*k-o.x*ke.z,j=Math.min(1,R/Math.max(.001,Math.hypot(A,D)));de.x=A*j,de.y=D*j,de.z=oe((de.z*(S<0?92:x+(482*m-x+(this.guided?5480:4998)*this.travel)*this.boost)-ke.z)*1.28,-m*((this.battle?149:76)+115*this.boost+74*this.kick),m*(this.battle?131:76)+154*this.travel)}else de.x*=48,de.y*=48,de.z*=m*(61+125*this.boost+54*this.kick);this.vector.lerp(it.set(de.x/57,de.y/57,de.z/180).clampScalar(-1,1),he(13,e));const T=this.drifting?0:oe(-de.z/(103*m)+Math.max(0,-ke.z)*.00182,0,1.24);this.throttle+=(T-this.throttle)*he(T>this.throttle?9.4:5.4,e),r.addScaledVector(de.applyQuaternion(a),e),this.world?.atmosphere(this,e);const V=this.guided?524+5610*this.travel:ya+5086*this.travel;r.lengthSq()>V*V&&r.setLength(V),r.lengthSq()<1e-4&&r.setScalar(0),i.addScaledVector(r,e),this.range<2e4&&n?.(this),this.world?.contact(this)}}function ls(t,e,s){const n=new Set,i={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},a={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0,pointer:null},r=new eo,o=new eo;function l(){const{x,y:T}=o;a.pointer=x<0||T<0||x>=innerWidth||T>=innerHeight?null:r.set(2*x/innerWidth-1,1-2*T/innerHeight)}function c(x){if(x.pointerType==="touch"){a.pointer=null;return}o.set(x.clientX,x.clientY),l()}window.addEventListener("resize",()=>{a.pointer&&l()});const h=new eo;let f=0,d=0;const g=new eo;let v=!1;const p=x=>Number(n.has(x)),m=()=>{n.clear(),v=!1,f=d=0,Object.assign(a,{drag:!1,orbit:!1,dx:0,dy:0})},y={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyF:"regroup",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",x=>{x.ctrlKey||x.metaKey||x.altKey||x.target.tagName==="BUTTON"&&["Space","Enter"].includes(x.code)||((y[x.code]||x.code.startsWith("Arrow")||["Space","PageUp","PageDown"].includes(x.code))&&x.preventDefault(),!x.repeat&&(n.add(x.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","PageUp","PageDown","Space","ShiftLeft","ShiftRight"].includes(x.code)||x.code.startsWith("Arrow"))&&e("takeover"),y[x.code]&&e(y[x.code])))}),window.addEventListener("keyup",x=>n.delete(x.code)),window.addEventListener("blur",()=>{a.pointer=null,m()}),t.addEventListener("contextmenu",x=>x.preventDefault());const u=()=>{a.dx=a.dy=0};t.addEventListener("pointerleave",()=>{a.drag||(a.pointer=null,u())}),t.addEventListener("pointerenter",x=>{c(x),v=!!x.relatedTarget?.closest?.("button,#panel"),v&&(g.set(x.clientX,x.clientY),u())}),t.addEventListener("pointerdown",x=>{!x.isPrimary&&x.pointerType!=="touch"||(v=!1,t.setPointerCapture(x.pointerId),c(x),a.orbit=x.button!==0||x.altKey,a.orbit||(e("takeover"),x.pointerType!=="touch"&&(Po(a,x.clientX-innerWidth*.5,x.clientY-innerHeight*.5,innerWidth,innerHeight,s.battle),n.add("Primary"))),a.orbit&&u(),a.drag=!0,h.set(x.clientX,x.clientY))}),t.addEventListener("pointermove",x=>{if(!a.drag&&x.pointerType==="touch"||a.drag&&!t.hasPointerCapture(x.pointerId))return;c(x);const T=x.clientX-h.x,V=x.clientY-h.y;if(a.orbit)a.yaw-=T*.0062,a.pitch=oe(a.pitch-V*.0062,-1.48,1.48),h.set(x.clientX,x.clientY);else if(x.pointerType==="touch")a.dx=oe(T/134,-1,1),a.dy=oe(V/134,-1,1);else{const R=x.clientX-innerWidth*.5,L=x.clientY-innerHeight*.5;if(v){const k=Math.hypot(x.clientX-g.x,x.clientY-g.y);if(k<64){const A=G.smoothstep(k,7,64);Po(a,R*A,L*A,innerWidth,innerHeight,s.battle);return}}v=!1,Po(a,R,L,innerWidth,innerHeight,s.battle)}}),t.addEventListener("pointerup",()=>n.delete("Primary")),t.addEventListener("pointercancel",()=>{n.delete("Primary"),a.pointer=null,u()}),t.addEventListener("lostpointercapture",x=>{n.delete("Primary"),(a.orbit||x.pointerType==="touch")&&u(),a.drag=a.orbit=!1}),t.addEventListener("wheel",x=>{x.preventDefault(),a.zoom=oe(a.zoom*Math.exp(x.deltaY*(a.zoom<.64?.00149:72e-5)),a.minZoom??(a.inspection?.035:.64),1.75)},{passive:!1});const b=document.querySelector("#pad"),M=x=>{const T=b.getBoundingClientRect();f=oe((x.clientX-T.left-T.width/2)/37,-1,1),d=oe((T.top+T.height/2-x.clientY)/37,-1,1),b.firstElementChild.style.transform="translate("+f*33+"px,"+-d*33+"px)"};b.addEventListener("pointerdown",x=>{e("takeover"),b.setPointerCapture(x.pointerId),M(x)}),b.addEventListener("pointermove",x=>{b.hasPointerCapture(x.pointerId)&&M(x)}),b.addEventListener("lostpointercapture",()=>{f=d=0,b.firstElementChild.style.transform="none"});for(const x of document.querySelectorAll("[data-hold]"))x.addEventListener("pointerdown",T=>{e("takeover"),x.setPointerCapture(T.pointerId),n.add(x.dataset.hold)}),x.addEventListener("lostpointercapture",()=>n.delete(x.dataset.hold));function S(x){const T=i;return T.pointer=a.orbit?null:a.pointer,T.coordinated=!0,T.firing=!!p("Primary"),T.throttleAxis=!0,T.x=p("KeyE")-p("KeyQ"),T.y=p("PageUp")-p("PageDown"),T.thrust=d||p("KeyW")-p("KeyS"),T.roll=-f||p("KeyA")-p("KeyD"),T.mouse=!(p("ArrowUp")||p("ArrowDown")||p("ArrowLeft")||p("ArrowRight")),T.pitch=p("ArrowUp")-p("ArrowDown")||-a.dy,T.yaw=p("ArrowLeft")-p("ArrowRight")||-a.dx,T.drift=!!(p("ShiftLeft")||p("ShiftRight")),T.boost=!!p("Space")&&!T.drift,T.brake=!!p("KeyX"),a.orbit||(a.yaw=Math.atan2(Math.sin(a.yaw),Math.cos(a.yaw))*Math.exp(-5*x),a.pitch*=Math.exp(-5*x)),T}return{read:S,look:a,reset:m,neutral:u}}const Ft=w(),oo=w();function wa(t,e,s){Ft.subVectors(e.p,t.p),e.type==="node"&&(Ft.y+=62),oo.subVectors(e.velocity,t.velocity);const n=Ye**2-oo.lengthSq(),i=Ft.dot(oo),a=(i+Math.sqrt(Math.max(0,i*i+n*Ft.lengthSq())))/n;return s.copy(Ft).addScaledVector(oo,a).add(t.p),a}const Fo=w(),zi=w();function Ma(t,e,s,n,i,a){if(e.end||e.respawn)return;const r=e.pilot,o=e.target||e.priority,l=o?wa(r,o,Fo):1/0,c=l<$o?Fo.distanceTo(r.p):1470;if(zi.set(0,0,-Math.max(40,c)).applyQuaternion(r.q).add(r.p),!n(zi))return;const h=s.x,f=s.y,d=o&&l<$o&&n(o===e.priority?e.marker:o.p),g=s.x,v=s.y;t.save(),t.lineWidth=1.45,t.shadowColor="#020407",t.shadowBlur=3;let p=!1;if(d&&g>-60&&g<i+60&&v>-60&&v<a+60){const m=Math.min(65,Math.max(10,o.radius*a*.98/Math.max(10,c)+3));t.strokeStyle=e.hit>0?"#fff6bc":"#ff9567",t.beginPath();for(const y of[-1,1])for(const u of[-1,1])t.moveTo(g+y*m*.54,v+u*m),t.lineTo(g+y*m,v+u*m),t.lineTo(g+y*m,v+u*m*.54);if(t.stroke(),!o.giant&&n(Fo)){const y=s.x-g,u=s.y-v,b=Math.hypot(y,u);p=Math.hypot(s.x-h,s.y-f)<Math.min(50,Math.max(3.4,a*o.radius/c));const M=p?"#a2ffcd":"#ffdda3";t.strokeStyle=M,b>m+12&&(t.globalAlpha=.66,t.setLineDash([3,3]),t.beginPath(),t.moveTo(g+y*m/b,v+u*m/b),t.lineTo(s.x-7*y/b,s.y-7*u/b),t.stroke(),t.setLineDash([]),t.globalAlpha=1),t.beginPath(),t.arc(s.x,s.y,6,0,Math.PI*2),t.stroke()}}t.strokeStyle=t.fillStyle=e.hit>0?"#ffefac":p?"#aeffd2":"#f2fbff",t.lineWidth=1.65,t.beginPath();for(const m of[-1,1])t.moveTo(h+31*m,f),t.lineTo(h+19*m,f),t.lineTo(h+15*m,f+4),t.moveTo(h+12*m,f),t.arc(h,f,12,m>0?0:Math.PI,m>0?-.99:Math.PI+.99,m>0);t.moveTo(h,f+9),t.lineTo(h,f+14),t.stroke(),t.beginPath(),t.arc(h,f,1.75,0,Math.PI*2),t.fill(),t.restore()}function Sa(t){const e=s=>s.reduce((n,i)=>n+ +!!i.death,0);if(t.stage===0){const s=t.relays.reduce((n,i)=>n+i.guards.length-e(i.guards),0);return[t.priority?.guard?"Hunt the guard flights":"Break the orbital screen","GUARDS   "+(6-s)+"/6     LANTERNS   "+e(t.relays)+"/2"]}return t.stage===1?[t.priority?"Intercept transports before they land":"Descend to the harbor","STOPPED   "+t.convoys.filter(s=>s.death&&!s.delivered).length+"/3     LANDED   "+t.landed+"/3"]:[t.end?"All relays offline":t.priority?.link?"Disable the linked sentry":"Strike the exposed relay","RELAYS   "+e(t.nodes)+"/3     JETS LAUNCHED   "+t.runwayLaunches]}function ka(){const t=document.querySelector("#scope"),e=t.getContext("2d"),s=w(),n=w(),i=[];return(a,r,o)=>{if(t.hidden=!a,!a||t.parentElement.hidden)return;const l=innerWidth,c=innerHeight,h=Math.min(1.6,devicePixelRatio);(t.width!==Math.round(l*h)||t.height!==Math.round(c*h))&&(t.width=Math.round(l*h),t.height=Math.round(c*h)),e.setTransform(h,0,0,h,0,0),e.clearRect(0,0,l,c);const f=u=>{s.copy(u).applyMatrix4(r.matrixWorld).applyMatrix4(o.matrixWorldInverse);const b=s.z<-.2;return s.applyMatrix4(o.projectionMatrix),s.set((s.x+1)*l*.5,(1-s.y)*c*.5,s.z),b},d=a.stage!=null,g=a.pilot;if(a.damage>0){const u=e.createRadialGradient(l*.5,c*.5,0,l*.5,c*.5,l*.55);u.addColorStop(0,"#ec431000"),u.addColorStop(1,"rgba(255,68,15,"+a.damage*.52+")"),e.fillStyle=u,e.fillRect(0,0,l,c)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,i.length=0;for(const u of a.craft)!u.side||u.death||u.waiting||d&&(u===a.target||u===a.priority)||(u.range=g.p.distanceTo(u.p),u.range<1680&&f(u.p)&&s.x>21&&s.x<l-21&&s.y>52&&s.y<c-68&&(u.x=s.x,u.y=s.y,i.push(u)));i.sort((u,b)=>u===a.target?-1:b===a.target?1:u.range-b.range);for(let u=0;u<Math.min(i.length,d?5:3);u++){const b=i[u],M=b.x,S=b.y,x=Math.min(42,Math.max(10,c*9/(25+b.range)));e.beginPath(),b===a.target?(e.strokeStyle=e.fillStyle=a.hit>0?"#fff5ca":"#ffac74",e.moveTo(M,S-x),e.lineTo(M+x,S),e.lineTo(M,S+x),e.lineTo(M-x,S),e.closePath(),e.fillText(Math.round(b.range)+" M",M,S+x+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(M-4,S-x-4),e.lineTo(M,S-x),e.lineTo(M+4,S-x-4)),e.stroke()}if(d){const u=a;Ma(e,u,s,f,l,c);const b=l<820,M=b?18:Math.max(26,Math.round(l*.026)),S=b?131:101,[x,T]=Sa(u);e.textAlign="left",e.fillStyle="#bbebff",e.fillRect(M,S-10,2,32),e.fillStyle="#f4f7ff",e.font="600 "+(b?12:14)+"px system-ui",e.fillText(x,M+12,S+1),e.font="600 "+(b?9:10)+"px Menlo, monospace",e.fillStyle="#caebfa",e.fillText(T,M+12,S+18);const V=u.target??u.priority;if(V&&!V.death&&!u.respawn&&V.p.distanceToSquared(g.p)<5300**2){const R=l/2,L=c-(b?152:73);e.fillStyle="#ffd6a7",e.textAlign="center";const k=V.guards?.some(A=>!A.death)?"   SHIELDED":!V.giant&&V.p.distanceToSquared(g.p)>2800**2?"   CLOSE TO 2.8 KM":"   "+Math.ceil(V.hp/V.maxHp*100)+"%";e.fillText(V.name.toUpperCase()+k,R,L-8),e.fillStyle="#060c12c7",e.fillRect(R-54,L,108,3),e.fillStyle=u.hit>0?"#fffce7":"#ffaf72",e.fillRect(R-54,L,108*V.hp/V.maxHp,3)}e.textAlign="center",e.font="600 11px Menlo, monospace"}const v=f(a.marker);if(!d||!(a.end||a.inBay||a.respawn))if(v&&s.x>36&&s.x<l-36&&s.y>61&&s.y<c-70){const u=s.x,b=s.y;if(d){const M=g.p.distanceTo(a.marker),S=M>1e3?(M/1e3).toFixed(1)+" KM":Math.round(M)+" M";e.fillStyle="#c2f2ff";const x=(a.priority?.name.toUpperCase()??"HARBOR")+"   "+S,T=e.measureText(x).width/2;e.fillText(x,Math.min(l-T-12,Math.max(u,T+12)),b-29)}e.strokeStyle="#9de7f5db",e.lineWidth=1.65,e.beginPath();for(const M of[-1,1])e.moveTo(u+21*M,b-6),e.lineTo(u+14*M,b),e.lineTo(u+21*M,b+6);e.stroke()}else{n.copy(a.marker).applyMatrix4(r.matrixWorld).applyMatrix4(o.matrixWorldInverse);const u=Math.atan2(-n.y,n.x);e.save(),e.translate(l*.5+Math.cos(u)*Math.min(c*.46,l*.39),c*.5+Math.sin(u)*c*.32),e.rotate(u),e.strokeStyle="#acecfd",e.lineWidth=2.2,e.beginPath();for(let b=0;b<2;b++)e.moveTo(-9+b*8,-7),e.lineTo(-1+b*8,0),e.lineTo(-9+b*8,7);e.stroke(),e.restore()}const p=a.respawn?(d?"HANGAR RESPAWN   ":"RELAUNCH  ")+Math.ceil(a.respawn):a.blocked>a.time?"SHIELDED  ·  FOLLOW THE BLUE MARKER":a.pullUp?"PULL UP":a.time-a.lastKill<.89?d?"TARGET DESTROYED":"INTERCEPT  +1":d&&a.align?"TURNING TO BEARING":d&&a.inBay?"GUNS FIXED FORWARD":"";p&&(e.fillStyle="#ffe6b7",e.fillText(p,l/2,c*.18));const m=l<700?87:34,y=l/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",y,m+1),e.fillText("HULL",y,m+17);for(const[u,b]of[a.shield,g.hp].entries())e.fillStyle="#111922c0",e.fillRect(y+35,m-5+u*16,87,4),e.fillStyle=u===1?"#eee1c9":"#93d7f3",e.fillRect(y+35,m-5+u*16,b*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(a.eliminations).padStart(2,"0"),y+136,m+10)}}const{lerp:ft,smoothstep:_e}=G,io=t=>Math.atan2(Math.sin(t),Math.cos(t)),It=w(),za=w(),at=w(),Io=w(),Ti=w(),st=w(),Ta=new N,Ai=new N,o0=.93;function Aa(t){const e=_e(t,3200,16800)*(1-_e(t,28400,39900));return(ft(536,1350,_e(t,450,5100))+e*3020)*ft(1.49,1.65,_e(t,8400,17400))}function mo(t){return Aa(t)*o0}function La(t){return 1.54/(1+Math.max(0,t-1020)*61e-5)}function Va(t,e,s,n=mo(t.altitude),i=1/o0){const{orientation:a,velocity:r,spin:o}=t,l=_e(t.air,.052,.24),c=e0(t,s,e),h=t.jet,f=Number(s.boost&&!t.airbrake&&!t.drifting&&!s.brake);t.jolt*=Math.exp(-5*e),t.kick=t.kick*Math.exp(-5.6*e)+Math.max(0,f-t.boost)*e*15,t.boost+=(f-t.boost)*he(f?8:6,e);const d=r.length(),g=La(d),v=g/1.54,{yaw:p,pitch:m,roll:y,x:u,y:b}=s;It.copy(t.up).applyQuaternion(Ai.copy(a).invert());const M=l*_e(Math.hypot(It.x,It.y),.1,.42),S=io(t.bank+M*io(Math.atan2(It.x,It.y)-t.bank)),x=Math.cos(S),T=Math.sin(S),V=oe(p*(s.mouse?1.08:1.31)-u*.26,-1.35,1.35),R=y?y*3.15:oe(io(V-S)*5.9,-3.4,3.4),L=t.drifting?2.33*v:g,k=_e(d,60,290);at.set((x*m+T*p)*L,(x*p-T*m)*L,R).lerp(t0(za,s,S,d,v),l),t.angular.subVectors(at,o).clampScalar(-1,1);const A=ft(12.8,8.65,l);if(s.mouse){const O=Math.hypot(p,m),K=1-_e(O,.01,.15),je=he(ft(A-4.7*_e(O,.16,.66)*(1-.72*l),22,K),e);o.x+=(at.x-o.x)*je,o.y+=(at.y-o.y)*je;const we=y?at.z:oe(at.z,-2.32,2.32);o.z+=(we-o.z)*he(y?A:10.35,e)}else o.lerp(at,he(A,e));const D=o.length();D>1e-6&&a.multiply(Ta.setFromAxisAngle(Ti.copy(o).divideScalar(D),D*e)).normalize(),t.bank=y&&!h?0:io(S+o.z*e);const j=o.z*e*(1-l);o.set(Math.cos(j)*o.x+Math.sin(j)*o.y,Math.cos(j)*o.y-Math.sin(j)*o.x,o.z);const H=ft(c,i,t.boost),se=s.brake?0:t.airbrake?Math.min(.37,c)*n:n*H;if(!t.drifting){const O=s.brake?4.35:t.airbrake?2.2:f?3.48:d>se?2.78:2.21;st.set((1-l)*u*128,(1-l)*b*128,-se).applyQuaternion(a);const K=ft(d,st.length(),he(O,e));st.lengthSq()===0&&st.copy(r),st.setLength(K),r.lerp(st,he(ft(10.8,6.7,l),e)),r.dot(st)>0&&r.lengthSq()>.36*K*K&&r.setLength(K),h&&r.addScaledVector(t.up,-12.1*(1-k)*e),!h&&r.length()<.05&&se===0&&r.setScalar(0)}t.position.addScaledVector(r,e),t.world.contact(t);const C=r.length();t.drag=Math.max(0,(d-C)/e);const I=Math.min(1,Math.sqrt(t.air)*(C/4110)**3*4.2);t.heat+=(I-t.heat)*he(I>t.heat?1.65:.65,e);const Q=t.drifting||t.airbrake?0:oe(.94*H+(C-d)/(e*1350),0,1.24);t.throttle+=(Q-t.throttle)*he(8,e),Io.copy(r).applyQuaternion(Ai.copy(a).invert()),t.vector.lerp(Ti.set(Io.x/165,Io.y/145,(d-C)/(e*570)).clampScalar(-1,1),he(9,e))}const i0=[[-31351,114938,65257],[-9880,13600,2160],[-9480,11650,1305],[-9220,10250,670],[-8960,9300,313],[-8740,8510,151],[-8490,7770,121],[-7340,7410,124],[-6040,7040,139],[-4800,6410,108],[-4150,5500,87],[-3340,4800,103],[-2120,4160,152],[-1550,3260,110],[-1420,2070,81],[-930,1120,96],[-515,220,109],[-620,-890,133],[-1580,-1690,124],[-2830,-2500,158],[-3660,-3150,194],[-4560,-3780,176],[-5650,-4510,180],[-6010,-5460,260],[-6520,-6110,465],[-7650,-7110,1040],[-9030,-8620,2080],[-12300,-11400,5150],[-17200,-16100,8950]],a0=[...i0[0],0,0,0,0,-.21,2.4071,-.1107,.93,1.13,-.28];a0[1]+=lt;const Ra=6400,{clamp:Ea,lerp:jo,smoothstep:Da}=G;function ao(){return{p:w(),right:w(),up:w(),forward:w(),h:0}}function Ca(t){const e=i0.map(([L,k,A])=>Bi(L,k+lt,A)),s=e[0],n=e[1];e.splice(1,0,...[.13,.35,.6,.78,.91,.955,.976].map(L=>w().lerpVectors(s,n,L)));const i=new N().setFromRotationMatrix(new _().lookAt(s,n,w().subVectors(s,Ut))),a=s.clone().addScaledVector(w(0,0,-1).applyQuaternion(i),Ra),r=(L,k,A)=>w(L,k,A).applyQuaternion(i).add(a),o=r(-4400,-500,17800),l=new si(e.at(-1),r(38300,40100,-151500),r(61200,60600,-144900),r(64300,33300,-122500)),c=new si(l.v3,l.v3.clone().lerp(l.v2,-1),r(54e3,1100,-68e3),r(46e3,19500,-32200));e.push(...l.getPoints(14).slice(1),...c.getPoints(13).slice(1),r(36500,17200,3500),r(32e3,13e3,23e3),r(24e3,7900,33e3),r(11200,3800,37e3),r(3e3,1e3,32e3),r(0,0,25500),r(0,0,15600));const h=new Ci(e,!0);h.arcLengthDivisions=16384;const f=h.getLength(),d=Math.ceil(f/10),g=f/d,v=i.clone().invert(),p=h.getSpacedPoints(d),m=p.map(L=>L.distanceTo(Ut)-Ne),y=w().subVectors(Ut,a).applyQuaternion(v);for(const L of p)L.sub(a).applyQuaternion(v);const u=p.map((L,k)=>w().subVectors(p[Math.min(k+6,d)],p[Math.max(k-6,0)]).normalize()),b=w(),M=w(),S=ti(),x=[-1,1].map(L=>{const k=new Float32Array(d+1).fill(680);if(!t)return k;for(let A=0;A<=d;A++)if(!(m[A]>1600)){M.crossVectors(u[A],b.subVectors(p[A],y)).normalize();for(let D=116;D<=668;D+=12)if(b.copy(p[A]).addScaledVector(M,L*D).applyQuaternion(i).add(a),oi(b,S),S.height-Math.max(0,_i(t,S.x,S.y))<76){k[A]=Math.max(60,D-47);break}}for(let A=d;A>0;A--)k[A-1]=Math.min(k[A-1],k[A]+2.1);for(let A=0;A<d;A++)k[A+1]=Math.min(k[A+1],k[A]+1.6);return k});function T(L,k){const A=Ea(L%f/g,0,d),D=Math.min(d-1,Math.floor(A)),j=A-D;return k.h=jo(m[D],m[D+1],j),k.port=jo(x[0][D],x[0][D+1],j),k.starboard=jo(x[1][D],x[1][D+1],j),k.p.lerpVectors(p[D],p[D+1],j),k.forward.lerpVectors(u[D],u[D+1],j).normalize(),k.up.subVectors(k.p,y),k.right.crossVectors(k.forward,k.up).normalize(),k.up.crossVectors(k.right,k.forward),k}function V(L,k){return mo(k)}const R=p.findIndex((L,k)=>k>0&&m[k]>1760&&m[k-1]<=1760)*g;return{rotation:i,inverse:v,origin:a,sample:T,speed:V,exit:R,finish:f,length:f,base:y,yard:o}}function Pa(){const t=Ji();for(const s of t){const n=Math.hypot(s.p.x,s.p.y),i=408+s.radius+Da(-s.p.z,5800,10800)*470;n<i&&(s.p.x*=i/n,s.p.y*=i/n),s.p.z>2700&&(s.p.z=2700-(s.p.z-2700)*.76),s.transform.setPosition(s.p),s.inv.copy(s.transform).invert()}function e(s,n,i,a,r,o,l,c){const h=t[s];h.p.set(n,i,a),h.q.setFromEuler(new go(o,r,l,"YXZ")),h.radius*=c/h.scale,h.scale=c,h.transform.compose(h.p,h.q,w().setScalar(c)),h.inv.copy(h.transform).invert()}return e(0,447,-420,1480,-.1,-.022,.115,2.4),e(7,-735,538,-210,-.074,-.21,.23,1.76),e(1,1191,-228,-1660,1.85,.16,.26,1.42),e(3,-956,112,-2160,2.95,.1,-.53,1.46),e(4,-107,-602,-3630,.454,-.106,.054,2.1),e(18,1350,1330,1110,.52,.305,-.291,1.03),e(55,2635,1140,1350,-2.13,.14,-.39,.96),t}const{sin:$,cos:jt}=Math,{lerp:nt,smoothstep:Ee,clamp:qt}=G,X=w(),qo=w(),Li=w(),Ho=w(),Vi=w(),Uo=w(),Oo=new _,Ri=new N,Fa=new N,Ia=w(0,0,-1),Ei=48;class ja extends pa{constructor(e,s,n,i){super(s,i,!1),this.route=e,this.data=n.world.data,this.ground=ti(),this.column=e.sample(0,ao()),this.pace=mo(this.column.h),this.marker=e.sample(925,ao()).p,this.preview=ao(),this.offset=0,this.distance=0,this.lap=0,this.open=0,this.join(n),this.inheritMotion=!0,this.lead=632+77*$(1.17),this.point=ao(),this.rng=be(958142),this.enemies=Ei*2,this.phase="ORBITAL PURSUIT",this.complete=!1,this.split=0;for(let a=0;a<5;a++){const r=+(a<2),o=r?Ei:a===2?6:10;for(let l=0;l<o;l++){const c=this.rng(0,ge),h=(l+this.rng(-.34,.34))/o,f={id:this.craft.length,group:a,side:r,slot:l,rank:h,phase:c,hp:3,death:0,p:w(),velocity:w(),q:new N,bank:0,dev:w(),dv:w(),avoid:w(),stream:w(),last:w(),sight:w(),depth:0,next:this.rng(.18,r?22:3.8),r:this.rng(.5,1.15)};this.craft.push(f),this.form(f,0),f.p.copy(f.stream),f.velocity.copy(this.point.forward).multiplyScalar(this.pace),f.q.setFromRotationMatrix(Oo.lookAt(X.setScalar(0),f.velocity,this.point.up))}}for(let a=0;a<14;a++){const r=s[a],o=this.burst(X.set(this.rng(-100,100),54,this.rng(-212,180)).applyMatrix4(r.transform),this.rng(39,124));o.age=this.rng(.1,1.44)}for(let a=0;a<5;a++)this.resolveSpacing();this.select()}join(e){const{p:s,forward:n,up:i}=this.column;this.pilot.p.copy(s),this.pilot.velocity.copy(n).multiplyScalar(this.pace),this.pilot.q.setFromRotationMatrix(Oo.lookAt(X.setScalar(0),n,i)),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.spin.setScalar(0),e.vector.setScalar(0),e.boost=e.kick=e.bank=0,e.drifting=e.airbrake=!1,e.lever=1,e.throttle=.9,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}form(e,s){const{rank:n,group:i,slot:a,phase:r}=e,o=this.high??1,l=.62+.38*o;let c,h,f;if(e.side){const M=i===0?-1:1,S=this.open*(.49+.51*o),x=s-3.65*n,T=x*.51+i*.59,V=(a%4-1.5)/1.5,R=a*2.39996+i*1.1+x*.41+$(x*.26+n*4),L=(.72+.28*$(n*Math.PI))*e.r,k=this.lead+M*(48+o*42)*$(.32*s+.88),A=Math.min(k-104,319+o*109);f=k+(1-2*n)*A+19*$(r+x),f+=(1-n)*(265+S*1520)+41*S*$(r+x*.35);const D=nt(.46,1.19,Ee(f,65,705)),j=$(T+.14)*102+$(5.7*n-.67*x)*56,H=M*(158+78*jt(x*.62+i*.57)+this.split*235),se=131*jt(R)*L+V*73+29*$(7*n+x*.53);c=D*(H*(1+S*.93)+j+se*(1+S*1.94)),h=D*(M*(73*$(x*.62+.97)+24)+42*$(T*1.36+2.4*n)+100*$(R)*L+34*$(r+.47*x)+this.split*M*97),h=h*(1+1.81*S)+D*(1-o)*(147+77*$(R*.67+r))}else if(i===2){const M=a%2?1:-1,S=Math.floor(a/2),x=Ee($(s*.43+a*1.78-1),.28,1)*Ee(s,1,6);c=M*(26+S*27+9*$(s*.81+S)+x*58),h=(S===2?-16:6)+$(s*.93+a*2.1)*7+x*27,f=20+S*49+9*$(s*.78+a*.35)+x*140}else{const M=i===3?-1:1,S=s-1.85*n+.6*i,x=1-Ee(s,1,9);c=l*M*(134+70*jt(S*.55)+48*$(4*n+S)+x*(220+120*n)+20*jt(r+S)),h=l*(M*(68*jt(S*.74)+88*x)+28*$(r+S*.68)+26),f=130+this.lead*.37-240*n+65*$(S*.67)+x*114}const d=this.route.sample(this.distance+f,this.point),g=Ee(d.h,140,600),v=this.open,p=nt(238,350,g)+v*nt(226,509,g),m=nt(Math.min(81,d.h-65),241+v*432,g);h=h<0?m*Math.tanh(h/m):p*Math.tanh(h/p);const y=c<0?d.port:d.starboard,u=nt(400,y+o*750,v),b=u*.73;Math.abs(c)>b&&(c=Math.sign(c)*(b+Math.tanh((Math.abs(c)-b)/(u-b))*(u-b))),e.stream.copy(d.p).addScaledVector(d.right,c).addScaledVector(d.up,h)}separate(e){const s=e.avoid.setScalar(0);for(const i of this.craft){if(e===i||i.death)continue;const a=e.p.distanceToSquared(i.p);if(e.depth>i.depth&&(e.side||!i.side)){const o=e.sight.distanceToSquared(i.sight);if(o<.095*.095){const l=Math.sqrt(o),c=qt(33/Math.max(100,i.depth),.042,.095);l<c&&s.addScaledVector(X.subVectors(e.sight,i.sight),260*(1-l/c)/Math.max(.004,l))}}if(a>6724)continue;const r=Math.max(.01,Math.sqrt(a));if(r<54){X.subVectors(e.p,i.p).divideScalar(r);const o=qt(Li.subVectors(i.velocity,e.velocity).dot(X),0,138);s.addScaledVector(X,(54-r)*(8.1+.163*o))}e.group===i.group&&(s.addScaledVector(X.subVectors(i.dv,e.dv),.33),s.addScaledVector(X.subVectors(i.dev,e.dev),.41))}const n=e.p.distanceTo(this.pilot.p);n<28&&s.addScaledVector(X.subVectors(e.p,this.pilot.p),460/Math.max(n,.1)-460/28),s.clampLength(0,412)}move(e,s){if(e.death)return;(this.tick+e.id)%5===0&&this.separate(e),this.form(e,this.time);const n=this.point;if(e.dv.addScaledVector(e.avoid,s).addScaledVector(e.dev,-5.5*s).multiplyScalar(Math.exp(-5.65*s)),e.dev.addScaledVector(e.dv,s).clampLength(0,32),Vi.copy(e.p),e.p.copy(e.stream).add(e.dev),n.h<4e3){const r=oi(X.copy(e.p).applyQuaternion(this.route.rotation).add(this.route.origin),this.ground),o=_i(this.data,r.x,r.y),l=r.height-Math.max(0,o)-nt(29,51,Ee(o,-6,14));l<40&&e.p.addScaledVector(X.subVectors(e.p,this.route.base).normalize(),l<=-40?-l:(40-l)**2/160)}e.last.copy(e.velocity),e.velocity.subVectors(e.p,Vi).divideScalar(s),Ho.copy(e.velocity).addScaledVector(n.forward,Math.max(0,165-this.pace)).normalize();const i=X.subVectors(e.velocity,e.last).dot(n.right)/s,a=qt(.008*i+.16*$(1.72*this.time+e.phase),-1.26,1.26);e.bank+=(a-e.bank)*he(4.6,s),Ri.setFromRotationMatrix(Oo.lookAt(X.setScalar(0),Ho,n.up)).multiply(Fa.setFromAxisAngle(Ia,e.bank)),e.q.slerp(Ri,he(8.6,s)),this.time>e.next&&this.volley(e)}resolveSpacing(){for(const e of this.craft)if(!e.death)for(let s=-1;s<e.id;s++){const n=s<0?this.pilot:this.craft[s];if(n.death)continue;const i=e.p.distanceToSquared(n.p);if(i>=289)continue;const a=Math.sqrt(i);X.subVectors(e.p,n.p).multiplyScalar((17-a)/Math.max(.01,a*(s<0?1:2))),e.p.add(X),e.dev.add(X),s>=0&&(n.p.sub(X),n.dev.sub(X))}}volley(e){if(e.next=this.time+(e.side?this.rng(17,31):this.rng(1.26,3.2)),e.side&&e.rank<.53)return;let s=null,n=1e6;if(e.side&&this.rng()<.24&&e.depth<1450)s=this.pilot;else for(const r of this.craft){if(e.side===r.side||r.death)continue;qo.subVectors(r.p,e.p);const o=qo.length();if(o<50||o>1350)continue;const l=qo.dot(Ho)/o;if(!e.side&&l<.68)continue;const c=(o+(1-l)*390)*this.rng(.56,1.5);c<n&&(s=r,n=c)}if(!s)return;const i=e.p.distanceTo(s.p),a=e.side?22:27;Uo.copy(s.p).addScaledVector(Li.subVectors(s.velocity,e.velocity),i/ai),Uo.add(X.set(this.rng(-a,a),this.rng(-a,a),this.rng(-a,a))),this.pulse(e.p,e.side,Uo,e,!1)}barrage(){this.distance<10500&&super.barrage()}impact(e,s){super.impact(e,s),s.side&&s.death&&this.enemies--}advance(e,s,n,i=null){if(this.complete)return;Va(e,s,n);const{route:a,pilot:r,column:o}=this;r.p.subVectors(e.position,a.origin).applyQuaternion(a.inverse),r.velocity.copy(e.velocity).applyQuaternion(a.inverse),r.q.copy(e.orientation).premultiply(a.inverse);const l=mo(o.h);this.pace+=(l-this.pace)*he(l<this.pace?2.78:2.21,s),this.distance+=this.pace*s,this.distance>=a.length&&(this.distance-=a.length,this.lap++),a.sample(this.distance,o);const c=o.h;this.high=Ee(c,590,4600),this.open=Ee(this.distance,15400,25900)*(1-Ee(this.distance,a.length-24e3,a.length-4500)),this.offset=r.p.distanceTo(o.p),this.lead=nt(499,632,this.high)+77*$(this.time*.76+1.17);const h=qt(this.pace*1.38,645,2200);this.pullUp=e.clearance<1500&&e.downrate>72&&e.clearance<105+e.downrate*2.27,this.jet=e.jet;const f=qt(X.subVectors(r.p,o.p).dot(o.forward),-310,850);this.marker.copy(a.sample(this.distance+h+f,this.preview).p),this.split=Ee(this.distance,a.exit-3100,a.exit)*(1-Ee(this.distance,a.exit,a.exit+5200)),this.phase=this.distance>a.length-28e3?"STATION FLYBY":this.distance>a.exit?c<17300?"CLIMB OUT":"RETURN TO STATION":this.split>0?"BREAKAWAY":c<650?"CANYON RUN":c<5500?"LOW APPROACH":c<29800?"ATMOSPHERIC ENTRY":c>=39900?"ORBITAL PURSUIT":"TRANSFER BURN";for(const d of this.craft)d.death||(d.depth=d.sight.subVectors(d.p,this.pilot.p).length(),d.sight.multiplyScalar(1/Math.max(1,d.depth)));super.step(s,n.firing,i),this.complete=!this.enemies}}function cs(t,e,s,n,i,a,r,o,l){const c=new Nt,h=w(),f=w(),d=new N,g=ka(),v=new v0;let p,m,y,u,b,M,S=!1;function x(){if(b??=Ca(a.world.data),q0(a,a0),a.battle=!0,a.world.survey(a),h.copy(b.origin),c.quaternion.copy(b.rotation),!u){y=Pa();const L=a.light.clone().applyQuaternion(b.inverse);u=ra(c,e,s,n,i,y,L,o);const k=new _().makeRotationFromQuaternion(b.inverse);k.setPosition(w().subVectors(b.yard,h).applyQuaternion(b.inverse)),u.clearance.add(l,k),M=fa(c,s.noise.value,y),t.add(c)}m=new ja(b,y,a,u.clearance.obstruction),p=null,S=!0,c.visible=!0,document.body.classList.add("battle")}function T(L,k){const A=m.fired,D=m.eliminations,j=m.damage;let H=null;p&&k.pointer&&(v.setFromCamera(k.pointer,p),H=v.ray,a.range<26e3&&H.origin.sub(a.position),H.origin.applyQuaternion(b.inverse).add(m.pilot.p),H.direction.applyQuaternion(b.inverse)),m.advance(a,L,k,H),u.clearance.bounds.distanceToPoint(m.pilot.p)<140&&(m.pilot.jolt=0,u.clearance.contact(m.pilot),m.pilot.jolt&&(a.jolt=Math.max(m.pilot.jolt,a.jolt)),m.toWorld(a)),m.fired!==A&&r.event("pulse"),D!==m.eliminations&&r.event("break"),m.damage>j&&(a.jolt=.55,r.event("impact"))}function V(L){if(!a.battle){S&&(S=c.visible=!1,document.body.classList.remove("battle"),s.shared.flashLight.value.w=s.shared.ionLight.value.w=0,s.shared.occlusion.value=1,g(null));return}if(c.position.subVectors(h,a.position),c.updateMatrixWorld(),u.clearance.bounds.distanceToPoint(m.pilot.p)<140){const k=m.pilot.p;f.copy(L.position).applyQuaternion(b.inverse).add(k),u.clearance.clip(k,f),L.position.subVectors(f,k).applyQuaternion(c.quaternion),L.updateMatrixWorld()}p=L,u.update(m,L),M(m),g(m,c,L)}function R(){return a.battle&&f.copy(a.up).applyQuaternion(d.copy(a.orientation).invert()),a.battle?{battle:{time:m.time,phase:m.phase,distance:m.distance,lap:m.lap,remaining:m.enemies,complete:m.complete,throttle:a.lever,drift:a.drifting,jet:a.jet,airbrake:a.airbrake,separation:m.offset,boost:a.boost,eliminations:m.eliminations,fired:m.fired,hits:m.streak,shield:m.shield,hull:m.pilot.hp,lost:m.lost,ships:y.length,fighters:m.craft.filter(L=>!L.death).length,bank:Math.atan2(f.x,f.y),tally:m.tally.slice()}}:{}}return{start:x,step:T,update:V,stats:R,get readout(){return m}}}export{Ga as $,as as A,e0 as B,he as C,ss as D,os as E,ka as F,is as G,q0 as H,oe as I,E0 as J,Oe as K,Ce as L,Gt as M,ze as N,bt as O,xo as P,ho as Q,li as R,j0 as S,ge as T,C0 as U,P0 as V,F0 as W,I0 as X,lt as Y,H0 as Z,es as _,ti as a,ns as a0,Ja as a1,Za as a2,Xa as a3,Ya as a4,Wa as a5,ya as a6,Ut as a7,No as a8,$t as a9,Ka as aa,va as ab,$a as ac,_a as ad,Na as ae,rs as af,Ni as ag,ls as ah,cs as ai,be as b,Oi as c,pe as d,Zt as e,Bi as f,Gi as g,Yi as h,$i as i,oa as j,sa as k,oi as l,U0 as m,Qa as n,Oa as o,Ba as p,ts as q,Ne as r,Ge as s,_i as t,N0 as u,w as v,ko as w,na as x,fa as y,ot as z};
