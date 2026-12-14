import{f as Eo,C as Fe,M as $,cf as ro,cg as N,h as Do,i as Ut,az as Qt,k as jt,ch as Jt,g as T0,u as L0,ap as R0,ar as V0,z as wt,a as E0,aU as D0,P as co,c5 as Kt,D as vt,ci as Dt,x as P0,ai as e0,L as lo,K as t0,av as fo,V as y0,cj as X,ck as Po,O as Fo,d as Co,cl as Io,S as jo,cm as w0,cn as Pt,co as ho,cp as M0,cq as Yt,F as qo,aM as Uo,cr as Wo,bD as Ho,bH as Oo,o as Wt,cs as I0,ct as Bo}from"./three-core-DhTEVmrE.js";import"./three-renderer-BXIDYgAx.js";import{M as No}from"./spatial-index-BCH8_BsR.js";const ge=2*Math.PI,w=(t=0,e=0,n=0)=>new Eo(t,e,n);function ye(t){return(e=0,n=1)=>(t=Math.imul(1664525,t)+1013904223>>>0,e+(n-e)*t/4294967296)}const s0=new Map;function S0(t){return t.isColor?t:(s0.has(t)||s0.set(t,new Fe(t)),s0.get(t))}const qt=(t,e)=>S0(t).clone().multiplyScalar(e),_o=w(1,1,1),Qo=w(0,0,1),j0=t=>t.isQuaternion?t:new N().setFromEuler(new Jt(...t)),Ko=w(),Yo=w(),Se=w(),Qe=w();class o0{constructor(e=1,n=345){this.p=[],this.n=[],this.c=[],this.uv=[],this.idx=[],this.blocks=[],this.m=new $,this.tile=e,this.rand=ye(n)}at(e,n,r,o,a){const s=this.m;this.m=s.clone().multiply(new $().compose(w(e,n,r),j0(o),_o)),a(),this.m=s}face(e,n,r,o){const a=e[0],s=e[1],i=e[2],c=S0(n);Se.crossVectors(Ko.subVectors(s,a),Yo.subVectors(i,a)).normalize();const l=Math.abs(Se.x),f=Math.abs(Se.y),u=Math.abs(Se.z),d=l>f&&l>u?"z":"x",p=f>l&&f>u?"z":"y";Se.transformDirection(this.m);const g=this.p.length/3,h=o?o[0]:this.rand(),m=o?o[1]:this.rand();for(let y=0;y<e.length;y++){const v=e[y];Qe.copy(v).applyMatrix4(this.m),this.p.push(Qe.x,Qe.y,Qe.z),this.n.push(Se.x,Se.y,Se.z),this.c.push(c.r,c.g,c.b),r?this.uv.push(...r[y]):this.uv.push(h+v[d]/this.tile,m+v[p]/this.tile),y>1&&this.idx.push(g,g+y-1,g+y)}}box(e,n,r,o,a,s,i,c){const l=e-o/2,f=e+o/2,u=n-a/2,d=n+a/2,p=r-s/2,g=r+s/2,h=w(l,u,p),m=w(f,u,p),y=w(l,d,p),v=w(f,d,p),x=w(l,u,g),M=w(f,u,g),S=w(l,d,g),b=w(f,d,g);if(c){const L=j0(c),E=w(e,n,r);for(const V of[h,m,y,v,x,M,S,b])V.sub(E).applyQuaternion(L).add(E)}this.blocks.push(this.p.length/3),this.face([h,y,v,m],i),this.face([x,M,b,S],i),this.face([S,b,v,y],i),this.face([h,m,M,x],i),this.face([h,x,S,y],i),this.face([m,v,b,M],i)}skin(e,n,r=!0){const o=e[0].length,a=Array.from({length:o},()=>[this.rand(),this.rand()]);for(let s=1;s<e.length;s++){const i=e[s],c=e[s-1];for(let l=0;l<o;l++){const f=(l+1)%o;this.face([c[l],c[f],i[f],i[l]],typeof n=="function"?n(s-1,l):n,null,a[l])}}r&&(this.face([...e[0]].reverse(),typeof n=="function"?n(0,-1):n),this.face(e.at(-1),typeof n=="function"?n(e.length-2,-1):n))}hull(e,n,r=!0){this.skin(e.map(([o,a,s,i,c=.28,l=0])=>{const f=Math.min((i-s)*.42,a*c),u=a*(1-c);return[w(l+a,s+f,o),w(l+a,i-f,o),w(l+u,i,o),w(l-u,i,o),w(l-a,i-f,o),w(l-a,s+f,o),w(l-u,s,o),w(l+u,s,o)]}),n,r)}surface(e,n,r=!0,o=!0,a=.64,s){const i=e[0].length,c=o?i:i-1,l=this.rand(),f=this.rand(),u=[],d=e.map((h,m)=>{let y=0;const v=[];for(let x=0;x<=c;x++){const M=h[x%i];x&&(y+=M.distanceTo(h[x-1]));const S=m?u[m-1][x][1]+M.distanceTo(e[m-1][x%i])/this.tile:f;v.push(s?s(m,x):[l+y/this.tile,S])}return u.push(v),h.map((x,M)=>{const S=h[(M+1)%i],b=h[(M+i-1)%i];return!o&&M===0?S.clone().sub(x).normalize():!o&&M===i-1?x.clone().sub(b).normalize():S.clone().sub(x).normalize().add(x.clone().sub(b).normalize()).normalize()})}),p=e.slice(1).map((h,m)=>h.map((y,v)=>y.clone().sub(e[m][v]).normalize())),g=(h,m,y,v)=>{const x=m%i,M=p[y][x],S=p[2*h-y-1]?.[x],b=S&&M.dot(S)>a?M.clone().add(S):M;return Se.crossVectors(d[h][x],b).transformDirection(this.m),Qe.copy(e[h][x]).applyMatrix4(this.m),this.p.push(Qe.x,Qe.y,Qe.z),this.n.push(Se.x,Se.y,Se.z),this.c.push(v.r,v.g,v.b),this.uv.push(...u[h][m]),this.p.length/3-1};for(let h=0;h<e.length-1;h++){let m,y,v;for(let x=0;x<c;x++){const M=typeof n=="function"?n(h,x):n;if(M===null){v=null;continue}const S=S0(M);v!==S&&(m=g(h,x,h,S),y=g(h+1,x,h,S));const b=g(h,x+1,h,S),L=g(h+1,x+1,h,S);this.idx.push(m,b,L,m,L,y),v=S,m=b,y=L}}r&&o&&(this.face(e[0].slice().reverse(),typeof n=="function"?n(0,-1):n),this.face(e.at(-1),typeof n=="function"?n(e.length-2,-1):n))}fair(e,n,r=.64,o=24,a=2,s=!0){const i=e.map(([d,p,g,h,m,y=0])=>[d,p,g,h,y]),c=d=>Math.sign(d)*Math.pow(Math.abs(d)<1e-8?0:Math.abs(d),r),l=(d,p)=>(i[d+1][p]-i[d][p])/(i[d+1][0]-i[d][0]),f=(d,p)=>{if(d===0)return l(0,p);if(d===i.length-1)return l(d-1,p);const g=l(d-1,p),h=l(d,p);return g*h>0?2*g*h/(g+h):0},u=[];for(let d=0;d<i.length-1;d++){const p=i[d],g=i[d+1];for(let h=0;h<a+(d===i.length-2?1:0);h++){const m=h/a,y=m*m*(3-2*m),v=m*(1-m)*(g[0]-p[0]),[x,M,S,b,L]=p.map((E,V)=>E+(g[V]-E)*y+v*((1-m)*f(d,V)-m*f(d+1,V)));u.push(Array.from({length:o},(E,V)=>{const T=ge*V/o;return w(L+M*c(Math.cos(T)),(S+b+(b-S)*c(Math.sin(T)))*.5,x)}))}}this.surface(u,typeof n=="function"?(d,p)=>n(Math.floor(d/a),p<0?-1:Math.round((p+.5)*8/o)%8):n,s)}barrel(e,n,r,o,a=32,s=!1){this.surface(r.map(([i,c,l=c])=>Array.from({length:a},(f,u)=>{const d=ge*u/a;return w(e+c*Math.cos(d),n+l*Math.sin(d),i)})),o,s,!0,.9)}hose(e,n,r,o=6,a=e.length*2){const s=new ro(e.map(l=>w(...l))),i=s.computeFrenetFrames(a,!1),c=s.getSpacedPoints(a).map((l,f)=>Array.from({length:o},(u,d)=>{const p=ge*d/o;return l.clone().addScaledVector(i.normals[f],n*Math.cos(p)).addScaledVector(i.binormals[f],n*Math.sin(p))}));this.surface(c,r,!1)}lathe(e,n,r,o,a=16,s=!0){this.skin(r.map(([i,c,l=c])=>Array.from({length:a},(f,u)=>{const d=(u+.5)*ge/a;return w(e+c*Math.cos(d),n+l*Math.sin(d),i)})),o,s)}tube(e,n,r,o,a,s,i=12,c){c?this.at(e,n,r,c,()=>this.lathe(0,0,[[-a/2,o],[a/2,o]],s,i)):this.lathe(e,n,[[r-a/2,o],[r+a/2,o]],s,i)}beam(e,n,r,o,a=r,s=4){const i=w(...e),c=w(...n),l=i.clone().lerp(c,.5),f=i.distanceTo(c),u=new N().setFromUnitVectors(Qo,c.sub(i).normalize());this.at(...l.toArray(),u,()=>{s===4?this.box(0,0,0,r,a,f,o):this.tube(0,0,0,r/2,f,o,s)})}plate(e,n,r,o,a=0){let s=0,i=0,c=0;for(let f=0;f<e.length;f++){const[u,d]=e[f],[p,g]=e[(f+1)%e.length];s+=u,i+=d,c+=u*g-d*p}s/=e.length,i/=e.length,c>0&&(e=e.slice().reverse());const l=(f,u=0)=>e.map(([d,p])=>w(d+(s-d)*u,f,p+(i-p)*u));a?this.skin([l(n,a),l(n+(r-n)*.28),l(r-(r-n)*.28),l(r,a)],o):this.skin([l(n),l(r)],o)}coat(e,n=1){const r=this.p.length/3;e(),this.coatings??=[],this.coatings.push([r,this.p.length/3,n])}mesh(e,n,r=!0){if(!this.idx.length)return;const o=new Do;if(o.setAttribute("position",new Ut(this.p,3)),n.userData.unlit||o.setAttribute("normal",new Ut(this.n,3)),o.setAttribute("color",new Ut(this.c,3)),this.coatings){const s=new Uint8Array(this.p.length/3);for(const[i,c,l]of this.coatings)s.fill(Math.round(l*255),i,c);o.setAttribute("coating",new Qt(s,1,!0))}if(n.userData.unlit||o.setAttribute("uv",new Ut(this.uv,2)),this.blocks.length&&n.isShaderMaterial){const s=new Float32Array(4*this.p.length/3),i=(c,l)=>.5*w().fromArray(this.p,3*c).distanceTo(w().fromArray(this.p,3*l));for(const c of this.blocks)for(let l=c;l<c+24;l+=4){const f=i(l,l+1),u=i(l,l+3),d=Math.max(1e-4,Math.min(f*.36,u*.36,.0035*this.tile)),p=f/d,g=u/d;s.set([-p,-g,p,g,p,-g,p,g,p,g,p,g,-p,g,p,g],l*4)}o.setAttribute("seams",new Qt(s,4))}o.setIndex(this.idx);const a=new jt(o,n);return a.castShadow=r,o.computeBoundingSphere(),e.add(a),a}}function ri(...t){return(e,n,r,o,a)=>{const s=i=>i===t.length?a():t[i].at(e,n,r,o,()=>s(i+1));s(0)}}const ot={e01:[0,684e3,2.2116,-.70769,.00566,0,40.90567,.70253,-.37796,.85074,.54197,2.91,-.268,151.30127],s01:[0,0,116485.63869,.54262,-.65752,-.61162,16.46103,-1.46397,.75434,-.62926],e02:[-785.10636,685064.60279,6.9697,-.7897,.10058,0,44.96329,.459,-.56509,.55518,1.08102,.48454,-.10928,-966.02362],s02:[-91e3,185e3,55344.24146,-.09651,-.45611,.01248,8.77548,.6997,.60849,-.5264],e03:[-2,684003,2.37417,-.70144,.22207,0,53.75691,.62044,1.61687,.30497,2.5064,1.16909,-.14276],s03:[-47e3,114e3,75689.74952,.71175,-.49899,-.73843,20.8942,-1.88631,.88837,-.51038],e04:[67.36051,684023.50925,10.5196,-.92126,.18338,0,8.1905,-.38625,-1.09944,1.03225,2.39723,1.25746,-.48069,403.85923],s04:[15e3,77e3,164855.05718,-.22654,-.70839,-.73348,10.98214,-.8583,.17985,-.79175],e05:[-141.08,684106.928,2.99755,-1.03042,.00125,0,35.89985,.67542,-.55547,.43301,.56959,.5078,-.06882,198.97214],s05:[-134e3,102e3,90871.53464,.47127,-.5423,.03367,28.0519,-4.1,.09151,-.55375],e06:[-188.15185,684152.67393,7.73397,-.96482,.08832,0,21.75384,.46534,-.6378,.58033,.58969,2.70286,-.06884,211.56054],s06:[91e3,15e4,38495.15842,.12506,-.4489,.0093,23.36971,-2.4856,.12977,-.37227],e07:[-249.13724,684368.20774,3.1262,-.9109,.15753,0,46.01603,-.46378,-1.29717,.37526,.81828,.45614,-.18885,-971],s07:[-13500,126e3,45845.98882,.79747,-.41321,.02783,5.4945,.98746,.95479,-.41752],e08:[-109.67376,684106.84369,5.74693,-.39662,.05903,0,27.01609,.34754,-.71837,.32338,1.97637,1.90436,.06599,301.13725],s08:[-152e3,232200,103326.71845,.49117,-.57586,.05685,14.82772,.18552,.17318,-.38817],e09:[-159.28071,684193.65852,2.2079,1.96057,.09489,0,66.54146,1.06996,-1.88212,.78437,.52794,.4061,-.55,-380.714],s09:[-128e3,195e3,27500,.39363,-.5522,.11986,36.63212,1.9704,-.81125,-.20538],e10:[-84.50044,684076.60494,2.82927,-1.27744,.16339,0,49.30004,-.41515,-.30508,.62973,2.09162,1.97062,-.38492,-848.71175],s10:[-41e3,312100,63084.38097,-.06591,-.61548,-.04804,32.80006,-1.9293,1.85889,1.07126],e11:[-813.31861,684748.5384,34.238,-.49425,.09101,0,46.14436,.8816,.52044,.1338,3.37,2.90004,-.26988,219.51665],s11:[-258e3,347800,114407.05999,.08901,-.79835,-.72839,26.05743,-.00404,.27345,-.21653],e12:[21.41462,684026.29273,2.64906,-.64009,.07035,0,54.66326,1.1459,3.131,1.22173,.57453,2.7076,-.15918,613.61914],s12:[-211e3,318e3,82181.71079,.24824,-.706,-.66802,38.59933,1.44025,-.4578,-.28061],e13:[82.8142,684054.6516,23.45854,-.73871,.09166,0,29.15647,.42192,-.98092,1.01085,1.02866,1.89491,-.03885,-26.58717],s13:[-208e3,314e3,90145.35736,.38609,-.6622,-.69499,25.87177,1.2292,-.29627,-.32642],e14:[-19,683985,1.72,-.55958,.04394,0,38.10179,1.1529,-1.93825,.82996,.4321,2.88898,-.55,211.59419],s14:[-24e4,11e4,21e4,-.01171,-.87659,.01078,25.37329,1.46624,.37625,-.78118],e15:[-129.52997,685504.98686,842.05685,-2.22899,-.09455,-.26,54.57174,.25486,-2.55309,.10492,.31119,.51751,.82731,402.03583],s15:[-28e4,101500,30071.67264,.02754,-.34256,-.0116,5,2.5098,-.03225,-.48408],e16:[-2495.5357,686097.15922,877.26547,-1.04375,.06612,0,8.04041,.85252,-.59888,.6189,.25965,.26322,.68486,104.714],s16:[894.65843,-168.84682,110269.6698,-.57695,-.58007,-.09615,9.43516,.77451,.15722,-.58222],e17:[-1352.97826,685582.49555,853.73897,-.99478,.10497,0,7.66446,.70665,-1.04087,.3584,.42822,1.38048,.71172,579.72],s17:[851.26456,-212.61002,110303.80337,.61635,-.5054,.19389,32.56326,.08532,1.34058,.2299],e18:[-145.22359,684183.28805,6.883,-.89582,-.00217,0,31.96117,.70848,-1.13876,.065,1.11683,.50749,.60717,425.03759],s18:[894.03105,-68.96211,110153.49003,-2.41017,.85557,-.41742,33.55801,-1.50049,-2.32929,.77226,1,1,-.04918],e19:[-25.09885,683978.45262,2.68087,-.9783,.06724,0,24.60277,.48569,-.55665,.67464,.72287,1.5057,-.17493,189.84645],s19:[818.11391,-143.19887,110328.34733,1.28639,-1.25126,.89115,40.81913,.77496,-2.31515,.4023,1,1,-.5],e20:[-23.55032,683993.52276,3.50157,-.89423,.08774,0,62.82775,.6501,1.05396,.06522,.235,1.35097,-.55,-880.40807],s20:[896.70392,-86.84812,110162.79281,-2.12715,.9968,2.41513,34.35445,.59735,-.85419,.97419,1,1,.37851],e21:[-20.05337,683965.76419,2.54108,-.59254,.04412,0,33.32671,.11304,.77512,.59036,1.16595,2.8626,-.55,388.01556],s21:[-42e3,112e3,83070,.1582,-.54186,-.00755,27.18534,-2.36076,.11787,-.53214],e22:[128.26,684070.2761,17.37556,1.80281,.09175,0,54.13093,1.66965,-.66546,.80184,.47086,1.12,-.254,65],s22:[849.07223,-109.60095,110179.54854,-2.11794,1.14726,2.47801,37.66634,.71825,-.32217,.42632],e23:[-4.30656,684304.49605,10.72061,-1.02367,.1317,0,21.6917,.08054,.41131,.42785,.31863,.012,.02361,-971],s23:[844.21006,-347.51998,110415.01069,-.00392,-.53868,.06978,16.89032,1.58596,-.42511,-.08491,1,1,.38514],e24:[-152.42118,684137.93552,1.7781,-.98679,.07843,0,24.5844,.57081,-.42521,.51893,.79186,.30114,-.55,-528.16573],s24:[828.38525,-165.85035,110278.54435,.82794,-.573,.031,17.21501,4.64,1.63644,-.881],e25:[-22.98821,684036.51629,10.52109,-.85903,.16214,0,10.29216,-.86235,3.131,.81199,2.45029,1.85984,-.49356,331.93485],s25:[885.01995,-130.68092,110157.25816,-1.74366,1.07595,2.91364,36.06242,-1.76701,1.78656,-.59341],e26:[1,684002,2.87454,-.75013,.06909,0,34.89553,.20908,-.44767,.49767,1.41765,2.46235,.29199,-504.61875],s26:[781.51042,-164.16425,110366.03631,1.0438,-.93499,.72893,28.10559,1.53548,.59595,.28386,1,1,-.49685],e27:[-107.8422,684092.44823,3.78031,-.87201,.1182,0,19.20184,.16969,3.131,1.11146,1.04141,2.88474,-.23223,641.56836],s27:[896.11845,-58.66798,110168.77035,-2.50127,.62077,2.70172,25.70105,.45116,-.68841,.7099,1,1,.42063],e28:[-118.5103,684185.4224,6.6749,-1.01449,.16074,0,33.04682,.7194,-1.62908,.6617,.75081,1.92681,-.43983,-971],s28:[31616.84062,-104059.82099,69800,-.6154,-.5845918186276521,-.10054,19.51,-.215,-.5903999999999999,-.082,1,1.18,.129],e29:[-36.68112,683958.64975,4.51203,-1.01698,-.00599,0,55.08329,.85435,3.06563,1.05276,.53384,.61324,-.55,328.69684],s29:[806.24761,-278.7419,110352.30656,.2436,-.46374,.03295,25.72616,1.40976,.03622,.2228,1,1,.37964],e30:[48.07135,683826.24017,3.26008,-.84274,.03798,0,26.17403,1.68871,1.11547,.55058,2.44884,.69224,.74267,447.25417],s30:[5289.64986,-56491.37763,28598.71769,-.15548,-.71957,.16654,24.48733,-.78096,-.2627,.90458,1,.14869,.11764],e31:[-21285.02896,463695.11259,4471.44812,-1.37594,-.36258,0,40.75085,1.51197,1.86643,.00946,2.26102,2.67206,-.66131,-950],s31:[-31944.68376,-46472.55823,71677.12208,-.28198,-.61808,-.74125,13.70618,-.67387,-.28557,.2198,1,2.9,.59569],e32:[-29521.26489,465897.98513,4922.81268,2.83123,-.3065,0,44.01236,-.40289,1.08267,.36874,3.37,.72481,-.57378,-883.714],s32:[-87e3,223757.49356,58852.25576,.12228,-.43688,.03434,9.1708,1.00167,-.66311,-.48498],e33:[-26625.28637,458297.90641,3769.05772,-3.064,-.45044,.25197,76.95971,-.50413,1.11,.76718,1.38247,.90159,-.56,-1275],s33:[-53e3,189e3,112500,-.13887,-.01745,-.64905,19.17974,-.8536,1.82716,-.94282],e34:[-19638.42285,462242.27644,2650.15767,1.66018,-.27212,-.03021,46.9601,-.02382,1.8282,.50741,.97633,1.20389,-.56,1470],s34:[-53e3,189e3,112500,-.15858,-.04154,2.51549,11.66782,-1.55746,.24238,-.1316],e35:[-14602.10294,503465.47958,511,3.38496,-.01057,0,6.08192,.08822,1.77,.35,.61,1,-.56,966],s35:[-53e3,189e3,112500,-.10354,.04214,-.6625,45.17177,-.66855,-.11594,-.0601],e36:[-16596.64184,463341.6068,2855.54313,-2.68586,-.43469,.18308,61.92573,-.92595,2.26415,.91505,3.33342,.87146,-.49,554],s36:[838.94853,-171.10426,110302.84331,1.0545,-1.22764,.77703,47.2,.835,-.676,.074,1,1,.842]};function Go(t){const e=w(-.287,1.578,-3.193),n={reading:{value:0},bulb:{value:e},seatFromWorld:{value:new $},readingClip:{value:new $},readingDepth:{value:null}};function r(a,s,i){const l=new T0(1280,1280,L0);l.compareFunction=t?R0:V0,l.minFilter=l.magFilter=wt;const f=new E0(1280,1280,{depthTexture:l,format:D0}),u=new co(105,1,.09,2.32);u.position.copy(e),u.lookAt(0,.893,-3.934),u.updateMatrixWorld();const d=new Kt({colorWrite:!1,side:vt}),p=new Dt;for(const h of[...s,i])p.add(new jt(h.geometry,d));const g=a.getRenderTarget();a.setRenderTarget(f),a.clear(),a.render(p,u),a.setRenderTarget(g),n.readingClip.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),n.readingDepth.value=l,d.dispose()}function o(a,s){n.reading.value=s,a.updateMatrix(),n.seatFromWorld.value.copy(a.matrix).invert()}return{prepare:r,follow:o,uniforms:n}}const $o=`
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
`;function Zo(){const t=document.createElement("canvas"),e=1024,n=ye(29471);t.width=t.height=e;const r=t.getContext("2d"),o=(f,u,d,p,g,h,m=130,y=0)=>{if(r.fillStyle="rgb("+g+","+h+","+m+")",!y)return r.fillRect(f,u,d,p);r.beginPath(),r.roundRect(f,u,d,p,y),r.fill()},a=(f,u)=>{o(f-3,u-3,6,6,54,68,145,3),o(f-2,u-2,4,4,112,199,94,2),o(f-1,u-1,2,2,88,71,188,1)},s=(f,u,d,p)=>{o(f-1,u-2,d+2,p+4,87,107,112,5),o(f,u,d,p,111,201,140,4),o(f+2,u+2,d-4,p-4,132,241,91,3)};o(0,0,e,e,36,21,179);for(let f=0;f<2;f++)for(let u=0;u<4;u++){const d=u*256,p=f*512;o(d+1,p+2,254,508,60,136,119,3),o(d+3,p+5,250,502,91,203,102,6);const g=Math.floor(n(101,173));for(let h=0;h<2;h++)o(d+12+h*111,p+20,107,468,92,Math.floor(n(170,211)),g,6);s(d+117,p+19,9,473),s(d+14,p+16,9,479),s(d+217,p+16,9,474);for(const h of[48,98,391,462])s(d+12,p+h,214,10);o(d+229,p+8,19,490,82,174,152,4);for(let h=14;h<502;h+=36)for(let m of[8,239])a(d+m,p+h);for(let h=22;h<220;h+=28)for(let m of[10,502])a(d+h,p+m);(u+f)%3!==2&&(o(d+46,p+65,57,21,63,21,185,2),o(d+49,p+67,51,15,67,59,127),o(d+52,p+70,44,3,65,146));for(let h=0;h<4;h++){const m=d+(h%2?205:38),y=p+(h>1?373:134);o(m-5,y-5,10,10,65,27,115,5),a(m,y)}if(u===2||f===0)for(let h=0;h<13;h++)o(d+41+5*h,p+411,3,n(7,23),89,65,154)}const i=r.getImageData(0,0,e,e).data,c=new Uint8ClampedArray(i.length);for(let f=0;f<e;f++)for(let u=0;u<e;u++){const d=4*(u+e*f),p=i[4*((u+1023)%e+e*f)]-i[4*((u+1)%e+e*f)],g=i[4*(u+e*((f+1023)%e))]-i[4*(u+e*((f+1)%e))];c[d]=128+p*1.93,c[d+1]=128+g*1.93,c[d+2]=i[d+1],c[d+3]=i[d+2]+.63*(Math.abs(p)+Math.abs(g))}const l=new P0(new Uint8Array(c.buffer),e,e);return l.generateMipmaps=!0,l.wrapS=l.wrapT=e0,l.minFilter=lo,l.magFilter=wt,l.anisotropy=4,l.needsUpdate=!0,l}function ci(t,e,n,r,o,a,s=16){const i=s*5,c=Array.from({length:2*a+1},(f,u)=>{const d=n+(r-n)*u/(2*a);return Array.from({length:i},(p,g)=>{const h=g*ge/i,m=e+.009*(u%2)-.005*(g%5===0);return w(Math.cos(h)*m,Math.sin(h)*m,d)})}),l=Array.from({length:a*s},(f,u)=>qt(o,.952+.065*Math.cos(152*u)));t.surface(c,(f,u)=>l[Math.floor(f/2)*s+Math.floor(u/5)],!1,!0,.64,(f,u)=>[u/20,f/4])}function li(t,e,n,r,o,a,s=!1,i=1){const c=new Fe(i,s?1:0,e*.819),l=40,f=(d,p)=>{const g=[],h=[];for(let m=0;m<l;m++){const y=Math.cos(ge*m/l)*d,v=Math.sin(ge*m/l)*d;h.push(w(e+o*y,n+o*v,r-a*p)),g.push([y,v])}return{points:h,uv:g}};let u=f(1,0);for(const[d,p]of[[.918,.33],[.734,.73],[.52,.88],[.29,.99]]){const g=f(d,p);for(let h=0;h<l;h++){const m=(h+1)%l;t.face([u.points[h],u.points[m],g.points[m],g.points[h]],c,[u.uv[h],u.uv[m],g.uv[m],g.uv[h]])}u=g}t.face(u.points,c,u.uv)}function Jo(t,e){return new t0({uniforms:{noise:{value:t},power:e},vertexColors:!0,vertexShader:`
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
      }`})}const Ye=w(.236,.204,-1).normalize(),Ft=w(.27,-.7,-.66).normalize(),k0=Ye.dot(Ft)+.014;function uo(t,e){const n=new P0(t,e,e);return n.wrapS=n.wrapT=e0,n.generateMipmaps=!0,n.minFilter=Po,n.magFilter=wt,n.needsUpdate=!0,n}function fi(){const t=ye(1649),e=512,n=new Uint8Array(e*e*4);for(let r=0;r<4;r++){let o=1,a=0;const s=new Float32Array(e*e);for(let i=r===3?64:8;i<=e;i*=2){const c=Float32Array.from({length:i*i},()=>t());for(let l=0,f=0;l<e;l++){const u=l*i/e,d=Math.floor(u),p=(d+1)%i*i,g=u-d,h=g*g*(3-2*g);for(let m=0;m<e;m++,f++){const y=m*i/e,v=Math.floor(y),x=(v+1)%i,M=y-v,S=M*M*(3-2*M);s[f]+=o*((1-h)*(c[v+d*i]*(1-S)+c[x+d*i]*S)+h*(c[v+p]*(1-S)+c[x+p]*S))}}a+=o,o*=r===3?.91:.62}for(let i=0;i<s.length;i++)n[4*i+r]=Math.min(255,Math.max(0,128+400*(s[i]/a-.5)))}return uo(n,e)}function ea(){const e=document.createElement("canvas");e.width=e.height=1536;const n=e.getContext("2d",{willReadFrequently:!0}),r=ye(901);function o(l,f,u,d,p){n.fillStyle="rgb("+p+","+p+","+p+")",n.fillRect(l,f,u,d)}o(0,0,1536,1536,52);function a(l,f,u,d){if(u>335||d>390||u*d>36e3||u*d>13e3&&r()<.33){if(u>d*r(.7,1.3)){let g=Math.floor(u*r(.33,.67));a(l,f,g,d),a(l+g,f,u-g,d)}else{let g=Math.floor(d*r(.32,.66));a(l,f,u,g),a(l,f+g,u,d-g)}return}const p=r(171,234);if(o(l+2,f+2,u-3,d-3,247),o(l+3,f+3,u-4,d-4,p),r()<.55){const g=r()>.5?5:u-7;for(let h=7;h<d-4;h+=r(16,37))o(l+g,f+h,2,3,78),o(l+g,f+h+2,2,1,255)}if(r()<.27&&d>64&&u>47){let g=l+r(7,u-41),h=f+r(8,d-49);if(o(g,h,32,41,106),o(g+2,h+2,28,37,p),r()<.56)for(let m=4;m<36;m+=4)o(g+4,h+m,24,2,41);else o(g+4,h+5,14,3,75),o(g+4,h+10,6,2,84)}if(r()<.44){let g=l+r(4,u-20),h=f+r(4,d-23);o(g,h,13,4,60);for(let m=0;m<5;m++)o(g,h+7+m*2,r(6,18),.8,90)}for(let g=0;g<6;g++)o(l+r(4,u-5),f+r(5,d-5),r(.5,4),r(4,22),p*r(.8,1.1))}a(0,0,1536,1536);for(let l=0;l<6200;l++){const f=r(0,1536),u=r(0,1536),d=r(1,36);n.strokeStyle=r()<.5?"rgba(40,40,40,.34)":"rgba(255,255,255,.55)",n.lineWidth=r(.45,1.4),n.beginPath(),n.moveTo(f,u),n.lineTo(f+r(-.32,.32)*d,u+d),n.stroke()}const s=n.getImageData(0,0,1536,1536).data,i=new Uint8Array(s.length);for(let l=0,f=0;l<1536;l++)for(let u=0;u<1536;u++,f+=4){const d=s[f],p=r(-1,1),g=s[u>0?f-4:f+4*1536-4]-s[u<1535?f+4:f-4*1536+4],h=s[l>0?f-4*1536:f+s.length-4*1536]-s[l<1535?f+4*1536:f-s.length+4*1536];i[f]=128+g*.337+p*4.5,i[f+1]=128+h*.337+p*4.5,i[f+2]=Math.min(255,Math.max(0,d+p*19)),i[f+3]=Math.min(255,(Math.abs(g)+Math.abs(h))*r(.08,1.15)+(r()<.007?173:0))}const c=uo(i,1536);return c.anisotropy=4,c}function Ke(t,e,n,r){const o=new T0(t,t,L0);o.compareFunction=r?R0:V0,o.minFilter=o.magFilter=wt;const a=new E0(t,t,{depthTexture:o,format:D0}),s=new Fo(-e,e,e,-e,.1,n),i=new $,c=new Kt({colorWrite:!1,side:Co});function l(f,u,d,p=Ye){s.position.copy(d).addScaledVector(p,n*.5),s.lookAt(d),s.updateMatrixWorld();const g=[];u.traverseVisible(h=>{!h.isMesh&&!h.isPoints&&!h.isSprite||(g.push([h,h.material]),h.castShadow?h.material=c:h.visible=!1)}),f.setRenderTarget(a),f.clear(),f.render(u,s),i.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),f.setRenderTarget(null);for(const[h,m]of g)h.visible=!0,h.material=m}return{map:o,matrix:i,draw:l}}const po=`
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
`;function hi(t,e=4096,n=!1,r,o){const a=Ke(2048,87,390,n),s=Ke(1792,12.8,365,n),i=Ke(e,2330,10500,n),c=Ke(1024,11.5,44,n),l=Ke(1024,1.45,28,n),f={value:l.map},u={value:l.matrix},d=w(),p=new N,g=Ke(512,11.5,44,n),h=w(-283,229,-401),m=w(),y=new N,v=new N,x=(z,D,fe)=>{D.updateMatrix(),k.shipAxes.value.setFromMatrix4(D.matrix);const Z=D.position,Le=(Y,Me,Mt,i0)=>{const St=D.quaternion;if(!Y.offset||Y.interior!==fe||Mt.angleTo(St)>i0||Y.light.dot(Me)<.99997)Y.interior=fe,Y===l&&d.set(0,1.165,-3.48).applyQuaternion(St).add(Z),Y.draw(z,D,Y===l?d:Z,Me),Y.offset??=new $,Y.offset.copy(Y.matrix).multiply(new $().makeTranslation(Z.x,Z.y,Z.z)),Mt.copy(St),Y.light=Me.clone();else{Y.matrix.copy(Y.offset);const ht=Y.matrix.elements;for(let _e=0;_e<3;_e++)ht[12+_e]-=ht[_e]*Z.x+ht[_e+4]*Z.y+ht[_e+8]*Z.z}};Le(c,Ye,y,.0014),fe&&Le(l,Ye,p,85e-5),f.value=fe?l.map:c.map,u.value=fe?l.matrix:c.matrix,m.subVectors(h,Z).sub(k.origin.value),m.lengthSq()<126e4&&Le(g,m.normalize(),v,.0031)};for(const z of[r,o])z.wrapS=z.wrapT=e0,z.anisotropy=4;const M=ea(),S={value:null},b={value:w()},L={value:w()},E={value:Ft.clone()},V={value:1},T=Go(n),k={...T.uniforms,flashLight:{value:new y0(0,0,0,0)},ionLight:{value:new y0(0,0,0,0)},occlusion:{value:1},origin:{value:w()},solarTint:{value:w(1,1,1)},skyBeam:{value:null},skyDiffuse:{value:null},shipAxes:{value:new fo},airborne:{value:0},patina:{value:r},alloy:{value:o},workbench:{value:s.map},benchProj:{value:s.matrix},platform:{value:a.map},platformProj:{value:a.matrix},passage:L,yardSunlight:V,power:b,probe:S,sun:{value:Ye},planet:E,dockLamp:{value:h},lampMap:{value:g.map},lampProj:{value:g.matrix},noise:{value:t},plate:{value:M},distant:{value:i.map},yardProj:{value:i.matrix},localMap:{value:c.map},heroProj:{value:c.matrix}};function A(z,D,fe,Z=!1,Le=null){const Y={};Z&&(Y.HERO=1),Le&&(Y.EMBLEM=1);const Me=new t0({uniforms:{...k,visibility:{value:1},rough:{value:z},metal:{value:D},pattern:{value:fe},insignia:{value:Le}},vertexShader:ta,fragmentShader:oa,vertexColors:!0,defines:Y,polygonOffset:!!Le,polygonOffsetFactor:-2,polygonOffsetUnits:-1});return Me.defaultAttributeValues.aperture=[.5,1,.5,.37],Me.defaultAttributeValues.cover=[0],Me.defaultAttributeValues.coating=[0],Me.defaultAttributeValues.electric=[0,0,0],Me.defaultAttributeValues.seams=[0,0,0,0],Me}const R=A(.234,.56,.118),j=A(.372,.343,.177);R.defines.CELLS=j.defines.FOIL=1;const U=A(.241,.932,0);U.defines.SHIELDS=1,U.uniforms.pressed={value:Zo()},U.uniforms.labEnvironment={value:null},U.uniforms.reflected={value:0};const ne=A(.51,.45,.11,!0),P=A(.68,.16,.07,!0),I=A(.792,.015,0,!0);I.defines.FABRIC=1;function _(z){return z.defines.CABIN=1,z.uniforms.localMap=f,z.uniforms.heroProj=u,z}for(const z of[I,ne,P])_(z);const H=_(A(.44,.1,0,!0));H.defines.HELMET=1;const Q=_(A(.49,.21,0,!0));Q.defines.SWITCHGEAR=1;function je(z,D){const Z=new T0(2688,896,L0);Z.compareFunction=n?R0:V0,Z.minFilter=Z.magFilter=wt;const Le=new E0(896*3,896,{depthTexture:Z,format:D0}),Y=[w(-.744,1.371,-3.711),w(.458,1.17,-3.382),w(.668,1.007,-2.881)],Me=[w(-.67,.905,-3.32),w(.664,.905,-3.323),w(.67,.905,-3.029)],Mt=new Kt({colorWrite:!1,side:vt}),i0=new jt(D.geometry,Mt),St=z.getRenderTarget(),ht=z.autoClear;z.autoClear=!1,z.setRenderTarget(Le),z.clear();const _e=Y.map((Vo,n0)=>{const Ge=new co([73,91,106][n0],1,.046,.98);return Ge.position.copy(Vo),Ge.up.set(0,0,-1),Ge.lookAt(Me[n0]),Ge.updateMatrixWorld(),Le.viewport.set(896*n0,0,896,896),z.setRenderTarget(Le),z.render(i0,Ge),new $().multiplyMatrices(Ge.projectionMatrix,Ge.matrixWorldInverse)});Mt.dispose(),z.autoClear=ht,z.setRenderTarget(St),Object.assign(Q.uniforms,{rackDepth:{value:Z},emitters:{value:Y},shade:{value:_e}})}const we=A(.126,0,0,!0);we.uniforms.pitting={value:null},we.defines.ACRYLIC=1,we.transparent=!0,we.depthWrite=!1,we.premultipliedAlpha=!0;const C=A(.16,.45,0,!0);C.uniforms.cabinFrame={value:new $},C.uniforms.surround={value:null},C.uniforms.scuffs={value:null},C.defines.VISOR=1;const F=A(.344,.694,.61,!0);F.defines.BELL=1;const pe=new Kt({vertexColors:!0,side:vt});return pe.userData.unlit=!0,{setMeter(z){k.skyBeam.value=z},setAir(z){z.battle?k.solarTint.value.set(1.18,.835,.54):k.solarTint.value.setScalar(1),k.airborne.value=1-X.smoothstep(z.altitude,17400,24500),z.range>=26e3?k.origin.value.copy(z.position):k.origin.value.setScalar(0),E.value.copy(z.up).negate(),V.value=X.smoothstep(k0-Ye.dot(Ft),-.006,.006);const D=Ye.dot(z.up)+Math.sqrt(1-1/(1+z.altitude/500658)**2);L.value.set(z.range>=26e3?1:0,X.smoothstep(D,-.023,.009),z.heat)},setProbe:(z,D)=>{k.skyDiffuse.value=D,S.value=z},yard:i,lab:a,bench:s,probe:S,noise:k.noise,shared:k,project:x,cells:R,shields:U,foil:j,deck:P,inserts:Q,railLight:je,reading:T,trim:ne,helmet:H,suit:I,bell:F,power:b,arc:Jo(t,b),lights:pe,hull:A(.46,.42,1),rail:A(.43,.58,.64),enamel:A(.4,.32,1,!0),iron:A(.36,.68,.76,!0),rubber:A(.62,.18,.29,!0),glass:we,visor:C,label:(z,D)=>A(.56,.2,0,D,z)}}function di(t,e,n){const r=document.createElement("canvas");r.width=t,r.height=e;const o=r.getContext("2d");n(o,t,e);const a=new Io(r);return a.anisotropy=4,a.colorSpace=jo,a}function ui(t,e,n,r,o,a,s,i=!1){const c=new o0,l=w(...n),f=w(...r).multiplyScalar(.5),u=w(...o).multiplyScalar(.5),d=(p,g)=>l.clone().addScaledVector(f,p).addScaledVector(u,g);c.face([d(-1,-1),d(1,-1),d(1,1),d(-1,1)],s,[[0,0],[1,0],[1,1],[0,1]]),c.mesh(t,e.label(a,i),!1)}const Gt=98304,Ne=Gt*16/Math.PI,aa=Ne*(1/Math.sqrt(1-k0*k0)-1),Lt=Ft.clone().multiplyScalar(Ne+aa),bt=Ft.clone().negate(),$t=Ye.clone().projectOnPlane(bt).normalize().applyAxisAngle(bt,.117),mo=w().crossVectors($t,bt),Pe=4096,Ct=3072,ze={width:4096,height:2560,origin:[970.3-12e3/22.02,2213-16384/30.86],scale:[22.02/9,30.86/9]},dt={west:-45800,north:471500,step:10,blend:320},{clamp:ia}=X,qe=(t,e,n)=>X.smoothstep(n,t,e),He=Math.sin,lt=Math.cos,q0=Math.PI/Gt;function pi(t){const e=new Int16Array(t),n=Pe*Ct,r=ze.width*ze.height;if(e.length!==n+2*r)throw Error("Incomplete planet relief");for(let o=n;o<e.length;o+=r)for(let a=o+Pe;a<o+r;a++)e[a]+=e[a-Pe];for(let o=0;o<Ct+2*ze.height;o++){let a=0;for(let s=o*Pe;s<(o+1)*Pe;s++)e[s]=a+=e[s]}return e}function F0(){return{up:w(),right:w(),ahead:w(),x:0,y:0,height:0}}function C0(t,e){const{up:n,right:r,ahead:o}=e;n.subVectors(t,Lt);const a=n.length();e.height=a-Ne,n.multiplyScalar(1/a);const s=Math.atan2(n.dot($t),n.dot(bt));return e.x=Ne*Math.asin(ia(n.dot(mo),-1,1)),e.y=Ne*s,o.copy($t).multiplyScalar(lt(s)).addScaledVector(bt,-He(s)),r.crossVectors(o,n),e}function go(t,e,n,r=w()){const o=t/Ne,a=e/Ne;return r.copy(bt).multiplyScalar(lt(a)*lt(o)).addScaledVector($t,He(a)*lt(o)).addScaledVector(mo,He(o)).multiplyScalar(n+Ne).add(Lt)}const na=-2e3,sa=2e4,ra=0,ca=0,U0=-.0275,la=.387;function W0(t){return 1-Math.abs(t-2*Math.floor(t*.5)-1)}function Nt(t,e,n){const r=Math.min(Pe-2,Math.floor(e)),o=Math.floor(n),a=e-r,s=n-o,i=r+o*Pe,c=t[i]+(t[i+1]-t[i])*a,l=t[i+Pe]+(t[i+Pe+1]-t[i+Pe])*a;return c+(l-c)*s}function H0(t,e,n){const r=(e-ze.origin[0])*ze.scale[0],o=(n-ze.origin[1])*ze.scale[1],a=Math.min(r,o,ze.width-1-r,ze.height-1-o);if(a<=0)return Nt(t,e,n);const s=Nt(t,r,o+Ct);return a>=116?s:X.lerp(Nt(t,e,n),s,qe(0,116,a))}const at=684e3;function vo(t,e,n){const r=(e-dt.west)/dt.step,o=(dt.north-n)/dt.step,a=Math.min(r,o,ze.width-1-r,ze.height-1-o),s=a>0?Nt(t,r,o+Ct+ze.height):0;if(a>=dt.blend)return s;const i=1-qe(16200,21100,Math.hypot(e,n-at));let c=i>0?H0(t,970.3+e/22.02,2213-(n-at)/30.86)-7:0;if(i>0){const M=Math.hypot(e,n-at),S=-.642*e+.767*(n-at),b=.767*e+.642*(n-at),L=.54-.019*S+.123*He(b*.394)+.079*lt(b*.81),E=X.lerp(L,-7,qe(15,53,S));c=X.lerp(E,c,qe(32,128,M)*Math.max(qe(-160,20,-S),qe(210,490,M)))}e+=na,n+=sa;const l=e*q0,f=n*q0,u=U0+(l-U0)*la,d=W0(.5+e/Gt+ra+.153*He(.8125*f+1.68*u)+.113*He(u*1.32-f*.5)),p=W0(.5+n/Gt+ca+.148*He(.25*f-.89*u)-.053*He(1.75*f+2.28*u)),g=d*(Pe-1),h=p*(Ct-1),m=.58*He(l*.82+f*.6875)+.36*lt(l*1.12-f*.3125)+.24*lt(2.19*l+.5*f),v=110+3180*(1-qe(94e3,184e3,Math.hypot(e,n)))+Math.max(0,m)*1270+qe(625e3,742e3,Math.abs(e))*3500,x=(H0(t,g,h)-v)*1.28*(1-i)+c*i;return a>0?X.lerp(x,s,qe(0,dt.blend,a)):x}const mi={cargo:ot.s36,inlet:ot.e01,dawn:ot.s01,lab:ot.s20,summit:ot.e04,clouds:ot.e17},gi=[[113.2787,684056.0944,17.5648,1.5733,-.0411,0,53.7701,.5237,-.6279,.6729,1.1838,.41,.286,65],[143.0649,684087.3183,16.3374,-3.048,-.0887,0,61.2962,1.0285,-3.1524,.9316,1.3686,.38,.39,65],[108.4828,684040.8472,14.6941,-1.3264,-.5611,0,50.3018,.0527,.3346,.8686,.8468,.41,.21,65]],vi=[[826.21365,-204.30435,110245.29024,-.47714,-.67302,-.43615,35.19101,-.55753,-1.95672,.904,1,1,-.02728],[831.70865,-197.02653,110238.04429,-1.1274,-.40036,-.26076,18.6802,-1.55204,1.90182,.97834,1,1,.55833],[828.54989,-207.83931,110246.98639,-.62792,-.62662,-.00542,11.52606,1.16916,-.44323,.02989,1,1,-.25021],[805.24363,-203.04228,110227.26807,.8987,.17777,-.14504,12.72573,-2.53243,-.75668,.0806,1,1,.35889]],bi=[[-46142.157943,98012.949333,111e3,.050693,-.70464,.021869,34.216498,1.144488,.107801,-.425144,.981889,2.2,-.26],[-64668.976871,144425.421464,82785.902626,.045897,-.654765,-.27,31.230363,1.422824,1.845897,-.009222,.948994,.654504,.415768],[-154820.483996,-184451.910167,39e3,-.149042,-.38135,-.418772,15.96584,-1.305124,-.369282,-.385936,.960818,1.027935,.5066],[-54097.262697,-169571.064435,10255,2.45256,-.203696,-.004008,22.975051,.274296,1.499406,.207786,1.1128,.717664,.05376],[-84061.432153,-94151.216402,10053.244473,.595862,-.261054,-.02,23.88989,-.1018,-1.487661,.22268,1.82,.62047,.123761],[-156680.504023,-56929.698474,7100,-.041289,-.345102,.007904,50.784106,-1.009521,-.819364,.366305,1.82,1.773607,.318544]],xi=[[11110,132770,1620,0,0,-.097,58,.168,-.674,.892,1.283,1,-.685],[-50010,61160,458,0,.02,.107,58,-.268,1.34,.221,2.767,.231,-.681],[0,0,7100,0,-.004,.572,58,1.105,1.397,.536,2.29,.5,-.693],[-156661,-56929,7100,0,-.096,.752,58,1.344,1.559,.792,1.82,1.77,.319],[0,-1284,110420,1.672,-.322,.177,58,.986,1.403,.371],[711,780,110182,2.344,-1.195,.895,58,.755,-2.601,.253]],yi=Object.values(ot);function fa(t,e){const[n,r,o,a,s,i,c,l=0,f,u,d=1,p=1,g=0,h=0]=e;t.reset(),go(n,r,o,t.position);const{up:m,right:y,ahead:v}=C0(t.position,F0());f!=null&&(t.light=w().copy(v).multiplyScalar(Math.cos(f)*Math.cos(u)).addScaledVector(y,Math.sin(f)*Math.cos(u)).addScaledVector(m,Math.sin(u))),t.climate=[d,p,g,h];const x=v.multiplyScalar(Math.cos(a)).addScaledVector(y,Math.sin(a)),M=x.clone().cross(m).normalize();x.applyAxisAngle(M,s),m.applyAxisAngle(x,-i),t.orientation.setFromRotationMatrix(new $().lookAt(w(),x,m)),t.departed=!0,t.world.survey(t),t.minClearance=1,t.lens=c,t.ev=l}const ha=`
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
`,da=`
uniform vec3 planetUp;
uniform float altitude;
${ha}
`,ua=6,ue={metal:1/6,foil:2/6,ceramic:3/6,cells:4/6,satin:5/6};function pa(){const n=new Float32Array(262144),r=ye(7414);for(let s=0;s<4600;s++){const i=r(0,512),c=r(0,512),l=r(0,ge),f=Math.cos(l),u=Math.sin(l),d=s<65?r(48,124):s<560?r(13,52):r(3,18),p=d*r(.078,.32)+.63,g=r(-.85,.85),h=r(.24,.87)*(r()<.46?-1:1)*p,m=Math.ceil(Math.abs(f)*d+Math.abs(u)*p*1.6),y=Math.ceil(Math.abs(u)*d+Math.abs(f)*p*1.6);for(let v=Math.floor(c)-y;v<=c+y;v++)for(let x=Math.floor(i)-m;x<=i+m;x++){const M=((x-i)*f+(v-c)*u)/d;if(Math.abs(M)>1)continue;const S=Math.abs(((v-c)*f-(x-i)*u)/p+M*M*g);if(S>1)continue;const b=1-M*M;n[(v&511)*512+(x&511)]+=h*b*b*(1-S)*(1-S)}}const o=new Uint8ClampedArray(4*262144);for(let s=0;s<262144;s++){const i=u=>n[(s+u+262144)%262144],c=.5*(i(1)-i(-1)),l=.5*(i(512)-i(-512)),f=1/Math.sqrt(1+c*c+l*l);o[4*s]=128-c*127*f,o[4*s+1]=128-l*127*f,o[4*s+2]=255*f,o[4*s+3]=218+28*(n[s]-.25*(i(2)+i(-2)+i(512*2)+i(-512*2)))}const a=new P0(new Uint8Array(o.buffer),512,512);return a.wrapS=a.wrapT=e0,a.generateMipmaps=!0,a.magFilter=wt,a.minFilter=lo,a.anisotropy=4,a.needsUpdate=!0,a}const ma=`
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
}`,ga=`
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
#ifdef BAY
${da}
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
  float kind=floor(${ua.toFixed(1)}*finishId+.5);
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
    // The antireflective glass on a solar cell has a dielectric
    // highlight over the dark absorber. The exposed contacts scatter.
    metal=.23+.4*wires;
    spec=vec3(.034,.039,.045)+color*.27;
    r=.179+.072*oxide.g;
    color+=vec3(.044,.046,.062)*(.32+.69*sheet.w)+wires*.109;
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
}`;function r0(t,e=!1,n=!1){t.blanket??={value:pa()};const r=e?{CRUISER:1}:n?{LOCAL_SHADOW:1}:{};t.probe&&(r.FLEET=1),t.planetUp&&t.altitude&&(r.BAY=1);const o=new t0({vertexShader:ma,fragmentShader:ga,vertexColors:!0,defines:r,uniforms:t});return o.defaultAttributeValues.coating=[0],o.defaultAttributeValues.access=[1],o}function va(t,e,n,r,o){const l=Ke(1152,66,36,e),f=new Dt,u=[],d=w(0,0,1),p=w(),g=new N().setFromUnitVectors(r,d),h=new $().makeRotationFromQuaternion(g),m=new $,y=new N,v=w(),x=w(1,1,1),M=new $;Object.assign(o,{localDepth:{value:l.map},localView:{value:l.matrix},lightAxes:{value:new fo},localPitch:{value:1/1152}});function S(T){const k=new w0(T.geometry,T.material,36);k.count=0,k.castShadow=!0,k.frustumCulled=!1,k.instanceMatrix.setUsage(Pt);const A=new ho(new Float32Array(T.instanceMatrix.count*2),2);A.setUsage(Pt),T.geometry.setAttribute("slot",A),f.add(k),u.push({mesh:k,slot:A,source:T})}let b=0;function L(){b=0;for(const{mesh:T}of u)T.count=0}function E(T,k,A=T.side){const{mesh:R,slot:j}=u[A];if(b>=36){j.setXY(k,1e4,1e4);return}const U=(b%6+.5-6/2)*22,ne=(Math.floor(b/6)+.5-6/2)*22;b++,j.setXY(k,U,ne),R.setMatrixAt(R.count++,M.compose(v.set(U,ne,0),y.multiplyQuaternions(g,T.q),x))}function V(){if(b){for(const{mesh:T,slot:k,source:A}of u)T.instanceMatrix.needsUpdate=!0,A.count&&(k.clearUpdateRanges(),k.addUpdateRange(0,A.count*2),k.needsUpdate=!0);m.extractRotation(n.matrixWorld).transpose().premultiply(h),o.lightAxes.value.setFromMatrix4(m),l.draw(t,f,p,d)}}return{add:S,begin:L,assign:E,draw:V}}function ba(t){const e=[],n=new M0;function r(d,p){d.updateMatrixWorld(!0),d.traverse(g=>{if(!g.isMesh||!g.castShadow)return;const h=g.geometry,m=h.boundsTree??=new No(h,{indirect:!0,maxLeafSize:12}),y=g.matrixWorld.clone();p&&y.premultiply(p);const v=h.boundingSphere.clone().applyMatrix4(y);n.union(v),e.push({bvh:m,matrix:y,inv:y.clone().invert(),scale:y.getMaxScaleOnAxis(),bounds:v})})}r(t);const o=w(),a=w(),s=new Yt,i=new Yt,c=new M0,l=d=>{const{position:p,velocity:g}=d;for(const h of e){if(h.bounds.distanceToPoint(p)>10.42)continue;const y=c.center.copy(p).applyMatrix4(h.inv);c.radius=10.42/h.scale,h.bvh.intersectsSphere(c)&&(h.bvh.shapecast({intersectsBounds:v=>c.intersectsBox(v),intersectsTriangle:v=>{v.closestPointToPoint(y,o),a.subVectors(y,o);const x=a.length();if(x>=c.radius||x<1e-7)return!1;a.divideScalar(x),y.addScaledVector(a,c.radius-x),a.transformDirection(h.matrix);const M=g.dot(a);return M<0&&(d.jolt=Math.min(1,d.jolt-M/90),g.addScaledVector(a,-1.045*M)),!1}}),p.copy(y).applyMatrix4(h.matrix))}};function f(d,p,g,h=0){if(s.origin.copy(d),n.distanceToPoint(d)>g)return g;s.direction.copy(p);for(const m of e){if(m.bounds.distanceToPoint(d)>g)continue;i.copy(s).applyMatrix4(m.inv);const y=m.bvh.raycastFirst(i,vt,h/m.scale,g/m.scale);y&&(g=y.distance*m.scale)}return g}function u(d,p){s.direction.subVectors(p,d);const g=s.direction.length();if(g<.001)return;const h=f(d,s.direction.divideScalar(g),g);s.at(h<g?Math.max(7,h-1.6):g,p)}return{add:r,bounds:n,contact:l,clip:u,obstruction:f}}const ie=12172731,B=5331045,ee=8947581,W=2632750,ae=12945478,bo=14210244,xe=[-1,1],Ae=(t,e)=>t.coat(e,ue.metal),be=(t,e)=>t.coat(e,ue.satin),xt=(t,e)=>t.coat(e,ue.foil);function xa(t,e,n,r,o,a,s){const i=s?24:8,c=(f,u,d,p,g)=>t.barrel(e,n,[[r+o*f,d*o],[r+o*u,p*o]],g,i);if(Ae(t,()=>c(-1.81,-1.51,1.285,1.243,a?ae:ie)),!s)return;xt(t,()=>c(-1.494,-1.028,1.238,1.234,a?13015385:9672344)),be(t,()=>{c(-1.04,-.85,1.244,1.208,W),c(-.846,-.42,1.187,1.159,(f,u)=>u%4===1?B:ee),c(-.4,-.263,1.181,1.156,W)});const l=o>10;Ae(t,()=>{for(let f=0;f<(l?24:12);f++){let u=ge*f/(l?24:12),d=f%3===0?ae:ie;t.at(e,n,r,[0,0,u],()=>{t.box(0,1.235*o,-1.36*o,.084*o,.088*o,.86*o,d,[.056,0,0]),f%3===0&&t.box(0,1.211*o,-.688*o,.154*o,.11*o,.32*o,W),l&&t.beam([0,1.23*o,-.92*o],[0,1.1*o,-.22*o],1.34,f%2?W:B)})}})}function We(t,e,n,r,o,a,s,i){t.at(e,n,r,s,()=>{t.barrel(0,0,[[-.5*a,.67*o],[-.455*a,.91*o],[-.405*a,o],[.401*a,o],[.46*a,.91*o],[.5*a,.66*o]],B,14,!0),Ae(t,()=>t.barrel(0,0,[[-.41*a,1.01*o],[-.38*a,1.04*o],[.121*a,1.04*o],[.146*a,o]],i?12095602:ie,16)),xt(t,()=>t.barrel(0,0,[[.153*a,1.021*o],[.392*a,1.028*o]],i?ae:ie,14));for(let c=-2;c<=2;c++)t.tube(0,0,c*.196*a,o*1.082,a*.022,c%2?W:ee,12);for(const c of xe)t.tube(c*.72*o,.79*o,0,.084*o,a*1.12,c>0?ae:B,6),t.box(c*o,0,0,o*.212,.7*o,a*.97,W);t.tube(0,0,.506*a,.438*o,.058*a,W,12)})}function ya(t,e,n){const r=ye(2009+e);for(let o of xe)if(e){for(let a=0;a<8;a++){let s=-1.03+a*.276;const i=o*(101+Math.cos(s)*200),c=-118+Math.sin(s)*271,l=69-37*s*s;t.at(i,l,c,[.28*s,-o*s*.769,-.59*o],()=>{if(t.box(0,-5,0,24,15,66,B),be(t,()=>t.box(0,3,0,22,3,62,a%4===2?ae:ee)),!!n){if(a%3===0)We(t,0,5,0,7.72,51,[0,0,0],!0);else for(let f=0;f<6;f++){const u=f*9-22,d=r(2.7,7.23);t.box(0,4,u,17,d,6,W),Ae(t,()=>t.box(0,4+.5*d,u,16,1.34,3.12,a%2===0?ae:ee))}for(let f of xe)t.tube(f*9,6,0,1.01,65,W,8)}})}if(!n)continue;for(let a=0;a<4;a++)We(t,o*(32+a*13),74-a*4,217,6.32,72,[.17,-o*.174,0],!0);We(t,o*122,11,284,21,81,[0,.07*o,0],!0)}else{for(let a=0;a<6;a++){const s=-509+a*96,i=40.7+a*4.6,c=o*(42.4+5.93*a);t.at(c,i,s,[-.047,o*.062,0],()=>{if(t.box(0,0,0,14,4.7,82,a%3?B:3490128),be(t,()=>t.box(0,2.57,0,12,.86,79,W)),!!n){(a===1||a===4)&&We(t,0,3.65,16,4.25,42,[0,0,0],!1);for(let l of xe){Ae(t,()=>t.tube(l*6.26,3.67,0,.66,87,l===o?ie:ae,6));for(let f=0;f<7;f++)t.box(l*6.11,3.33,f*12-36,2.23,2.74,2.2,B)}for(let l=0;l<5;l++){if(l>=2&&(a===1||a===4))continue;const f=-31+l*15.1,u=r(.89,3.21),d=r()>.68?ie:ee;r()>.38?be(t,()=>t.box(0,2.45+u*.45,f,9.83,u,14,qt(d,r(.62,1.12)))):xt(t,()=>t.box(0,3.15,f,8.72,1.12,12.6,ie));for(let p=0;p<4;p++)t.box(.74*o,3.17+u,f+p*1.46-2,6.42,.53,.64,W)}}})}if(!n)continue;We(t,60*o,27,465,14,103,[.084,0,0],!1),We(t,147*o,40,371,10,60,[.127,-o*.13,0],!1);for(let a=0;a<4;a++)We(t,o*(29+13*a),-54,212,6.11,143,[0,0,0],!1);for(let a=0;a<7;a++){const s=115+a*38;t.at(165*o,23,s,[0,0,o*-.41],()=>{t.box(0,0,0,20,12,34,W);for(let i=-1;i<=1;i++)be(t,()=>t.box(i*5.16,6,0,4.5,r(1.6,6),33.2,i===0?B:ee));for(let i=0;i<3;i++)t.box(9*o,4,i*9-8,4.3,2.2,7.4,ie)})}}}function wa(t,e){for(const n of xe){const r=(e?4.17:1.86)*n,o=e?1.535:1.18;if(e){const s=[[-3.91,.821],[-3.37,.969],[-2.18,1.183],[-1.21,1.212],[-.55,1.256],[.33,1.294],[1.1,1.28],[1.97,1.233],[2.49,1.165],[2.72,1.12]].map(([i,c])=>Array.from({length:19},(l,f)=>{const u=(f/18-.5)*3.3+Math.PI/2,d=r+c*Math.cos(u),p=.228+c*Math.sin(u)*(i>1.1?1.08-.166*(i-1.1):1.066);return w(d,p,i)}));t.surface(s,(i,c)=>c>=7&&c<=10&&i>=3&&i<=5||i===8||i===2&&c>4&&c<13?null:i===3||i===7?10240285:i===4||i===6?c%6===1?B:bo:c===2||c===15?12163683:i<2?7089953:7550769,!1,!1),Ae(t,()=>t.surface(s,(i,c)=>i===8||i===2&&c>4&&c<13?ee:null,!1,!1)),t.at(3.96*n,.75,0,[0,0,n*1.14],()=>{t.plate([[1.42,.806],[2.19,1.86],[2.57,5.749],[1.78,4.809]].map(([i,c])=>[i*n,c]),.053,.144,13350289,.03),t.plate([[1.59,1.546],[2.02,2.169],[2.34,5.41],[1.96,4.904]].map(([i,c])=>[i*n,c]),.136,.157,9578267),t.tube(2.213*n,.136,4.74,.09,1.61,B,9,[0,n*.091,0])}),t.at(4.8*n,.26,0,[0,0,-n*.48],()=>{t.plate([[.481,1.9],[1.22,-1.01],[2.68,-5.06],[2.53,-.68]].map(([i,c])=>[i*n,c]),.052,.139,7746337,.042),t.beam([n*.071,.035,2.87],[n*2.58,.052,-.68],.149,ee,.26)})}else Ae(t,()=>t.barrel(r,.131,[[2.573,.962],[2.712,.958],[2.758,.947]],ee,20)),t.barrel(r,.13,[[3.253,.934],[3.487,.907]],3228757,20);for(const a of xe)t.hose([[r+.54*a,o-.206,.36],[r+.61*a,o-.238,1.21],[r+.49*a,o-.282,1.86],[r+.48*a,o-(e?.467:.237),e?2.68:3.36]],.056,W,6,7);if(t.at(r,o,e?.18:.49,[.025,0,0],()=>{t.box(0,-.083,0,.79,.212,1.89,W);for(let a=-4;a<=4;a++)t.box(0,.058,a*.194,.72,.069,.112,a%4?B:ee,[.31,0,0]);for(const a of xe)Ae(t,()=>t.tube(.382*a,0,0,.035,2.15,e?ae:ie,7))}),!e)We(t,n*1.09,.878,2.75,.23,2.53,[.082,0,0],!1),t.at(0,.23,0,[0,0,-n*.061],()=>{be(t,()=>t.plate([[2.27,-3.04],[7.82,2.775],[7.56,2.93],[2.27,-2.32]].map(([a,s])=>[n*a,s]),-.141,.071,9013893,.081));for(let a=0;a<2;a++)t.box(n*(3.79+a*1.89),-.02,3.633+a*.18,1.78,.156,.123,W,[0,-n*.126,0]);for(let a=0;a<5;a++)t.box(n*3.83,.116,2.616+.14*a,.61,.056,.093,B,[0,-n*.126,0])});else{We(t,n*3.16,.712,.03,.274,3.51,[-.026,n*.028,0],!0);for(let a=0;a<4;a++)be(t,()=>t.box(n*(1.79+.284*a),.297,.51,.193,.134,2.07,B,[0,-n*.035,0]))}}}function Ma(t,e,n,r){const o=i=>Math.sign(i)*Math.pow(Math.abs(i),.55),a=ye(3347+e),s=r?[1,2,3,4,5,6,7,8]:[2,3,4,5,6,7];for(const i of s){const c=n[i],l=n[i+1],f=(g,h)=>c[g]+h*(l[g]-c[g]),u=l[0]-c[0],d=r?i===2||i===6?2:i===3||i===4||i===7?1:Math.ceil(u/50):1,p=i===3||i===6;for(const g of xe){const h=(y,v,x)=>{const M=g>0?f(3,y)+1:-f(2,y)-14,S=f(1,y),b=f(4,y);return w(e*(b+(S+x)*o(Math.cos(v))),g*(13+M*.5+(M*.5+x)*o(Math.sin(v))),f(0,y))},m=(y,v)=>t.surface(e*g<0?y.map(x=>x.reverse()):y,v,!1,!1);for(let y=0;y<d;y++){const v=(y+(i===6?.179:.034))/d,x=(y+(i===5?.816:.967))/d,M=p?7.12:3.1+1.86*Math.sin(3*i+1.7*y+g),S=i===8?.75:i===3?1.04:i===6?1.43:1.09,b=qt(i===3||i===7?9517097:y%3?10787458:7699576,a(.73,1.18)),L=r?[[v,-2],[v+.028,M],[x-.036,M],[x,-2]]:[[v,M],[x,M]],E=r?[-.46,-.38,-.069,.11,.42,.7,S,S+.065]:[-.38,.17,S];if(m(L.map(([P,I])=>E.map((_,H)=>h(P,_,I-(H===0||H===E.length-1?4.5:0)))),(P,I)=>r?P===0||P===2?B:I===0?W:I===1?ae:I===4?4803919:b:b),!r)continue;if((i===6||i===4||i===2)&&y===0){const I=[v+.064,x-.115];m(I.map(H=>[-.305,.21,.43,.74].map(Q=>h(H,Q,M+1.9))),W);const _=i===4?2:5;for(let H=0;H<_;H++){const Q=v+.08+H*(x-v-.2)/_,je=Q+.69*(x-v-.2)/_,we=M+2.81,C=[Q,je].map(F=>[-.22,.12,.368,.7].map(pe=>h(F,pe,we)));i===2?xt(t,()=>m(C,ee)):be(t,()=>m(C,H===2?ae:B))}if(i===6&&g>0){const H=h(.036,.13,3.9);t.at(H.x,H.y,H.z,[0,-e*.291,0],()=>{t.box(0,0,0,33,32,21,W);for(let Q=-1;Q<=1;Q++)t.box(11*e,Q*11,0,23,8.2,19,Q===1?ae:ee),t.box(23*e,Q*11,0,1.25,6.72,16,B)})}}const V=p?.56:.16,T=M+.8,k=[v+.059,x-.064];if(g>0||i%2===1){const P=()=>m(k.map(I=>[V,V+.074,V+.173].map(_=>h(I,_,T))),y===1?ae:ie);p?xt(t,P):be(t,P)}const A=(x+1/d+v)*.5,R=[-.298,.06,.35,.741,1.21];if(be(t,()=>m([A-.014,A+.014].map(P=>R.map(I=>h(P,I,M-.84))),ee)),i<2||i>7||g<0)continue;const j=[v+.064,x-.092];for(const P of j){const I=h(P,-.43,1),_=h(P,.23,M+2),H=h(P,.83,M+1);t.beam(I.toArray(),_.toArray(),1.75,B,2.31,4),Ae(t,()=>t.beam(_.toArray(),H.toArray(),.91,ie,1.1,4))}const U=h((v+x)*.5,-.11,M+.2),ne=l[4]+l[1]-c[4]-c[1];t.at(U.x,U.y,U.z,[0,e*Math.atan2(ne,u),0],()=>{const P=Math.hypot(ne,u)*(x-v);t.box(0,0,0,5,10,P*.92,W);for(let I=-1;I<=1;I++){const _=P*(I===1?.098:.236);t.box(e*2.9,0,P*I*.28,1.88,7.8,_,I===-1&&i===5?ae:B),(I+y+i)%3===0&&t.box(e*4.1,1,P*I*.28,1.01,1.36,_*.59,new Fe(1.94,1.53,.857))}})}}}}function Sa(t,e){for(const n of xe)t.at(51*n,124,-7,[.11,-.09*n,n*.48],()=>{const r=n>0?83:52;t.box(0,-4,0,18,14,r+6,B),t.box(0,6,0,11,9,r,W);for(let o=0;o<3;o++){const a=(o-1)*(r/3);if(t.box(0,18,a,10,26,r*.298,3621448),be(t,()=>t.box(0,32,a,11,2,r*.311,o===0?ae:ee)),!!e){for(let s=-1;s<=1;s++)t.box(5.29*n,18,a+s*r*.089,1.3,24,.93,ie),t.box(5.31*n,18+8*s,a,1.5,1.07,r*.288,B);xt(t,()=>t.box(0,3,a,19,5,r*.264,ie))}}});t.at(-11,161,6,[0,-.27,0],()=>{if(t.hull([[-51,4,-17,4,.12],[-24,19,-30,15,.12],[23,22,-27,17,.12],[43,14,-21,10,.12]],B),t.box(0,17,4,38,5,56,ae),t.box(0,8,0,46,6,56,W),!!e){for(let n=-3;n<=3;n++)for(let r of xe)t.box(r*23.1,8,n*7.27,1.41,1.3,4.86,n===1?W:new Fe(1.42,1.19,.77));for(let n of xe)t.tube(14*n,26,7,3.1,41,ie,8),t.box(14*n,19,5,6,8,48,ee);Ae(t,()=>t.tube(-6,48,9,1.72,62,ie,8,[Math.PI/2,0,0])),t.beam([-11,18,10],[-6,56,9],1.51,ae)}})}function ka(t,e){const n=new Fe(1.79,1.21,.61);for(const r of xe){for(const[o,a,s,i,c]of[[68,46,-366,139,16],[86,55,-193,115,22],[107,64,-22,99,27]])t.at(r*o,a,s,[-.05,r*.108,-r*.15],()=>{if(t.fair([[-i*.56,c*.34,-10,-1],[-i*.42,c*.85,-14,6],[-i*.25,c,-16,9],[i*.35,c*.96,-16,10],[i*.49,c*.72,-10,6],[i*.54,c*.24,-6,2]],(u,d)=>d===2?W:u===4?B:bo,.439,e?12:8,1),t.box(0,8,2,c*1.32,4,i*.73,W),!e)return;const l=c===27?7:4,f=i*.71/l;for(let u=0;u<l;u++){let d=2+f*(u-.5*(l-1)),p=7+4*Math.cos(1.48*u+c);t.box(0,9+p*.25,d,c*1.17,p*.69,f*.86,u%3===0?B:W),be(t,()=>t.box(-r*2,10+p*.57,d,c*.88,1.37,f*.74,u===2?ae:ee,[0,0,r*.174]));for(let g of[-1,0,1])t.box(-r*2,11+p*.57,d+f*.204*g,c*.89,.91,.82,W,[0,0,r*.174]);t.box(c*r*.517,10+p*.28,d,1.41,p*.75,f*.671,u===2?n:ie)}for(const u of xe){t.tube(u*c*.73,8,0,1.14,i*.785,B,6),Ae(t,()=>t.tube(u*c*.73,9,0,.66,i*.678,ie,6));for(let d=-1;d<=1;d++)t.box(u*c*.732,9,d*i*.25,3.24,3.04,2.8,ee)}});e&&t.at(r*124,48,185,[0,.072*r,0],()=>{for(let o=-2;o<=2;o++){const a=25*o;t.box(0,6,a,17,12,20,B),be(t,()=>t.box(0,12.67,a,15,2,19,o===0?ae:ie)),t.box(0,14,a,13,.91,14,W);for(let s=-2;s<=2;s++)t.box(0,15,a+s*2.65,11,1.6,1.28,ee)}Ae(t,()=>t.tube(-r*9,12,0,1.19,138,ee,8))})}}const ce=2105638,rt=790548,te=7173243,Ue=12894647,me=11251372,Ce=2570056,z0=13077318,Rt=9976362,pt=new Fe(2.06,3.25,4.12),Oe=new Fe(4.18,1.87,.51),za=new Fe(9.8,19.5,31),Aa=new Fe(31,10.8,2.3),A0=[-1,1];function Ta(t,e){const n=o=>t.coat(o,ue.satin),r=ye(40239);t.at(0,0,0,[0,0,Math.PI],()=>{t.hull([[-132,27,40,56],[-8,58,49,67],[307,62,53,68],[411,33,46,63]],rt);for(const o of A0){const a=[[-178,15,33,59,.29,28*o],[-80,23,38,73,.3,42*o],[-8,18,44,88,.35,63*o],[48,20,44,90,.26,65*o],[257,23,47,91,.3,68*o],[321,26,34,89,.38,69*o],[387,32,35,76,.3,57*o],[438,18,33,62,.41,59*o]];if(t.hull(a,(s,i)=>i===0&&o<0||i===4&&o>0?ce:s===2?Rt:s===4?Ce:i===2?Ue:te),t.box(o*43,69,145,6,9,280,te),t.box(o*34,68,144,10,2,263,Ce),t.box(o*93,59,196,16,30,225,ce),t.box(o*94,72,193,12,8,195,me),!!e){t.box(o*45,80,146,3,9,285,rt);for(let s=0;s<12;s++){const i=14+s*24;t.box(o*43.4,80,i,1.8,3.45,19,s===0||s>9?Oe:pt),t.box(o*39.5,86,i,11.1,3.4,23,Ce),t.box(o*38.75,84.18,i,8.2,.41,16.2,s===0||s>9?Aa:za),t.box(o*34.65,85.3,i,1.5,4.5,21.4,Ue),s%3===1&&t.box(o*34.6,87.8,i,1.45,.95,12.5,s>9?Oe:pt),t.box(o*42.7,80.7,i+10.3,3.9,18,3.2,te),t.box(o*39,74,i,4.6,6,13,ce),t.box(o*37.3,75,i,2.9,2.7,7.9,s%4?me:Oe),t.box(o*21,68.2,i,26,1,21.9,s%3===0?te:Ce),t.box(o*24,68.74,i,4.24,.47,21.8,s%3===2?te:me),t.box(o*9.2,68.82,i,2.1,.67,23.75,s===2||s===9?Oe:te),(s===4||s===7)&&t.box(o*17,69.8,i,9,2.5,9,Ue),t.box(o*21,68.65,i-9,25,1,1.27,te),s%3===1&&t.box(o*30,69,i,1.6,1.35,6,pt)}t.tube(55*o,90.7,163,1.7,241,ce,7),t.tube(78*o,90.7,163,1.9,241,Ce,7);for(let s=0;s<9;s++){const i=62+26*s;if(t.box(o*67,91.35,i,18,3.5,24,qt(Ue,r(.52,1.1))),s%3===1){t.box(o*67,93.6,i,14,2.9,16,ce);for(let c=-2;c<=2;c++)t.box(o*67,94.9,i+c*3,13,1.6,1.4,me,[.36,0,0])}}t.at(130*o,47,186,[.034,.015*o,-.29*o],()=>{t.box(0,-6,0,61,13,257,ce);for(let s=0;s<6;s++){const i=s*43-107;t.box(0,1,i,57,5,39,s===1?Rt:te),t.box(-o*4,5,i,41,6,34,rt);for(let c=-2;c<=2;c++)n(()=>t.box(-o*4,9,i+c*6,38,1.7,5.8,s%3?te:me,[-.65,0,0]));t.box(21*o,6,i,6,6,31,Ce),t.box(21*o,9,i+8,2.8,1.36,7,s%3?Ue:Oe)}})}}if(t.hull([[-74,30,58,73],[8,44,62,84],[38,43,64,79]],Ce),t.hull([[290,43,64,77],[309,46,65,84],[376,32,58,74]],te),e){for(let o=-4;o<=4;o++)t.box(o*8,80,304,6,9,29,o%3?te:Ce),t.box(o*8,83,294,6.4,3.7,3.8,o%4?rt:Oe);for(let o=-1;o<=1;o++)t.box(0,81.5,22+o*6,52,4,3,ce)}t.at(0,45,-344,[-.064,0,0],()=>{t.hull([[-218,18,-19,4],[-168,39,-17,13],[81,58,-21,17],[212,49,-25,10]],ce);for(const[o,a,s,i]of[[-15,-156,181,17.7],[19,-148,152,11.8],[18,24,144,19],[-23,43,102,12.8]])t.at(o,14,a,[0,0,0],()=>{const c=s*.87;if(t.lathe(0,0,[[0,.31*i],[.07*s,.85*i],[.14*s,i],[c,i],[.96*s,.65*i],[s,.31*i]],(l,f)=>l===2?f%9===1?te:me:Ce,e?12:8),!!e){for(const l of[.155,.49,.837]){const f=l*s;t.tube(0,0,f,i*1.085,6.3,ce,12),n(()=>t.tube(0,0,f,i*1.096,3.3,Ue,12)),t.box(0,-.74*i,f,2.3*i,1.3*i,6,te)}t.coat(()=>t.tube(0,0,s*.7,i*1.026,s*.197,i>16?me:z0,12),ue.foil),t.box(.4*i,.94*i,s*.5,4,3,s*.65,ce),t.box(.4*i,i*1.06,s*.37,3,1.41,7,pt)}});if(e)for(const o of A0){const a=o*44;t.tube(a,24,27,3.1,244,te,7),n(()=>t.tube(a-4*o,27,25,1.45,248,me,7));for(let s=0;s<11;s++){const i=-99+s*24;t.beam([a,24,i],[a+5*o,7,i+12],2.4,Ue),t.beam([a+5*o,7,i+12],[a,24,i+24],2.4,Ue),s%2&&t.box(a,24,i,11,6,4,ce)}t.box(o*29,9,-178,9,9,65,Ce)}})})}function La(t,e){const o=s=>t.coat(s,ue.satin),a=new Fe(6.9,2.2,.69);t.at(0,-81,30,[Math.PI/2,0,0],()=>{const s=e?56:16;if(t.barrel(0,0,[[-22,112],[17,119],[32,97],[38,98],[46,91],[50,70],[65,64],[73,64],[75,53],[43,48],[40,35],[41,2]],(i,c)=>i===1||i===6?10519136:i===2||i===5||i===8?c%7<2&&i===8?Oe:rt:i===7?me:i===4?Rt:3424067,s),!!e){o(()=>t.barrel(0,0,[[50,77],[54,75],[55,69],[52,68]],me,s)),t.tube(0,0,44,33,9,ce,28);for(let i=0;i<28;i++)t.at(0,0,0,[0,0,i*Math.PI/14],()=>{t.box(57,0,75.3,13,11,3.4,i%7===1?Rt:te),t.box(45,0,50,6.1,8,4,i%7<3?a:z0),i%2?(t.beam([108,0,17],[70,0,60],10,ce,8),o(()=>t.beam([116,0,21],[74,0,65],4.5,i%3?me:Ue,6)),t.box(84,0,54,13,12,8,3424067),t.box(89,0,58.5,4.2,8,1.7,i%3?pt:z0)):t.box(63,0,63,7,8,21,te)});o(()=>t.tube(0,0,51,15,10,me,20)),t.tube(0,0,57,12.5,5.4,rt,20)}});for(const s of A0)if(t.beam([58*s,-102,17],[231*s,-64,-98],31,ce,41),!!e){t.beam([78*s,-121,33],[262*s,-79,-94],15,10519136,19);for(const i of[-1,1])o(()=>t.beam([70*s,-121,18+i*23],[243*s,-78,-101+i*23],5.3,me,4.3,6));for(let i=0;i<8;i++){const c=91+i*20;t.at(s*c,-116+4.55*i,7-i*13.9,[0,-s*.974,s*.132],()=>{t.box(0,0,0,54,20,18,i%3?3424067:te),t.box(4,-11,0,34,3.4,15,i===5?Rt:me),t.box(-19,-11.5,0,6,3,12,i%4===1?Oe:ce)})}for(let i=0;i<11;i++){const c=(i-5)*.124,l=s*(95+152*Math.cos(c)),f=-115+278*Math.sin(c);t.at(l,-82+67*c*c,f,[0,-s*c*.54,0],()=>{const u=68+16*Math.cos(1.4*i);t.box(0,4,0,u+7,16,22,ce),o(()=>t.box(0,-4,0,u,6,15,i%4?te:10519136)),t.box(0,-7,3,u*.74,2,4,rt);for(let d=-2;d<=2;d++)(d+i)%4&&t.box(d*u*.135,-8,3,u*.082,1.6,1.64,i%3?Oe:pt)})}}}const it=14013381,O0=15855067,se=2635338,nt=11548966,re=9869715,q=5857643,ve=1645342,O=4277321,It=12232588,mt=8660770,B0=13322542,De=10118709,Vt=14921041,Ie=3623756,yt=(t,e,n)=>new Fe(t,e,n),Et=yt(16,2.31,.74),c0=yt(2.12,9.6,21),ft=yt(1.58,1.08,.7),a0=yt(.94,1.52,1.98),Te=[-1,1];function Xt(t,e,n,r,o,a){const s=(i,c,l,f)=>{for(let u=0;u<5;u++){const d=(g,h)=>[i+Math.sin(g)*h,c-Math.cos(g)*h],p=u*ge/5;t.plate([d(p-.628,l*.4),d(p,l),d(p+.628,l*.4),[i,c]],r,r+.006*l,f)}};if(e){s(n,o,a,Vt);for(let i=0;i<4;i++){const c=(i-1.5)*.61;s(n+a*1.48*Math.cos(c),o+a*1.48*Math.sin(c),a*.25,Vt)}}else{t.tube(n,r-.05*a,o,1.16*a,.095*a,se,20,[Math.PI/2,0,0]);for(const i of Te)t.box(n+i*a*1.45,r-.04*a,o,1.64*a,.064*a,.81*a,O0),t.box(n+i*a*1.6,r-.015*a,o,1.3*a,.029*a,.29*a,nt);s(n,o,a,O0)}}function xo(t,e,n,r,o,a,s){const i=s?24:8;xa(t,e,n,r,o,a,s),t.at(e,n,r,[0,0,0],()=>{const c=(l,f)=>t.lathe(0,0,l.map(([u,d])=>[u*o,d*o]),f,i);if(t.coat(()=>c([[-2.36,1.31],[-.78,1.08],[-.26,1.14],[0,.94]],(l,f)=>l===1?It:f%3===0?q:O),ue.satin),s){for(let l=0;l<4;l++)t.tube(0,0,(-.95-l*.26)*o,1.21*o,.083*o,l===2?ve:re,20);c([[-.047,1],[.05,.93],[.096,.79]],(l,f)=>f%2?O:q)}if(t.tube(0,0,o*.112,o*.801,o*.061,a?Et:c0,i),s){t.tube(0,0,o*.16,o*.692,o*.02,O,i),t.tube(0,0,o*.184,o*.631,o*.023,a?Et:c0,i);const l=a?yt(4.81,.533,.182):yt(.29,2.78,5.96);t.tube(0,0,o*.202,o*.561,o*.015,l,i),t.tube(0,0,o*.216,o*.432,o*.018,a?Et:c0,i);for(let f=0;f<14;f++){const u=f*ge/14;t.box(Math.sin(u)*o*.603,Math.cos(u)*o*.603,o*.211,o*.039,o*.151,o*.04,f%2?l:q,[0,0,-u]),t.box(Math.sin(u)*o*.748,Math.cos(u)*o*.748,o*.174,o*.096,o*.209,o*.069,q,[0,0,-u])}}})}const yo=[[[-1.86,.13,5.58,.74],[1.86,.13,5.58,.74]],[[-4.17,.24,4.33,.83],[4.17,.24,4.33,.83],[0,-.18,4,.58]]];function Ra(t,e){const n=new o0(5.4,811+t),r=e?20:8,o=e?2:1,a=t?Ie:it,s=t?Vt:nt;if(n.fair(t?[[-5.7,.42,-.22,.16],[-4.28,1.69,-.77,.56],[-1,2.44,-1.13,.98],[1.7,2,-.92,1],[3.3,.76,-.65,.4]]:[[-8.9,.12,-.27,-.054],[-7.83,.56,-.54,.21],[-3.96,1.14,-.85,.65],[-.12,1.49,-1.07,.96],[3.11,1.38,-.86,.86],[4.43,.92,-.56,.61]],(i,c)=>i===0?s:c===2||c===6?t?mt:se:a,.68,r,o),n.coat(()=>n.fair([[-4.89,.16,.06,.41],[-3.29,.76,.11,1.25],[-1.57,.86,.31,1.61],[.05,.75,.5,1.44],[1.17,.55,.35,1.19],[3.4,.29,.27,.7]],(i,c)=>i<3?1319468:a,.95,r,o),ue.metal),e){for(const i of[-2.89,-.54])n.fair([[i,.844,.43,i<-1?1.46:1.563],[i+.128,.85,.44,i<-1?1.48:1.55]],O,.91,r,1);for(let i=0;i<7;i++)n.box(0,1.236-i*.077,1.16+.26*i,.68-.029*i,.076,.17,ve,[-.26,0,0])}for(const i of Te){const c=(l,f,u,d=.2)=>n.plate(l.map(([p,g])=>[p*i,g]),f-d,f,u,e?.066:0);if(!t)n.at(0,.23,0,[0,0,-i*.061],()=>{c([[.87,-4.52],[7.85,2.81],[7.68,4.21],[1,3.08]],0,a,.4),c([[2.18,-3.27],[7.94,2.76],[7.84,3.15],[2.1,-2.2]],.08,se),c([[4.87,.117],[5.71,.974],[5.46,3.827],[4.65,3.646]],.069,s),c([[7.24,2.163],[7.88,2.8],[7.72,4.25],[7.07,4.1]],.11,se),e&&(Xt(n,!1,i*6.22,.036,2.93,.38),c([[3.04,2.235],[4.31,2.53],[4.21,3.5],[3.12,3.34]],.06,re),n.tube(7.77*i,0,2.78,.163,3.5,O,9))}),n.fair([[-3.38,.31,-.03,.39],[-1.94,.85,-.66,.96],[.8,1,-.92,1.23],[2.57,.93,-.81,1.09],[4.37,.84,-.66,.94]].map(l=>[...l,0,1.86*i]),(l,f)=>l===2?s:f===2?se:a,.81,r,o),n.at(2.18*i,.41,0,[0,0,i*.96],()=>{c([[0,.05],[2.94,3.76],[2.92,5.39],[0,4.1]],.094,se),c([[2.16,2.74],[2.93,3.74],[2.91,5.4],[2.15,5.06]],.138,s),e&&c([[1,1.62],[1.53,2.24],[1.44,4.39],[.89,4.22]],.125,it)});else if(c([[1,-3],[4.06,-3.6],[5.1,1.38],[1,3.21]],.27,mt,.61),n.fair([[-7.35,.065,.07,.22,0,i*5.31],[-4.9,.48,-.4,.66,0,i*4.7],[-1.8,1.14,-.99,1.45,0,i*4.17],[1.21,1.26,-1,1.55,0,i*4.17],[3.19,.99,-.7,1.15,0,i*4.17]],(l,f)=>l===0?Vt:f===0||f===4?Ie:l===3?De:B0,.83,r,o),n.at(4.8*i,.26,0,[0,0,-i*.48],()=>{c([[0,-2.16],[2.76,-5.29],[2.62,-.68],[0,3.07]],.12,Ie,.34),c([[2.3,-4.88],[2.79,-5.39],[2.64,-.64],[2.32,-.22]],.15,B0)}),n.at(3.96*i,.75,0,[0,0,i*1.14],()=>{c([[0,-1.46],[2.28,1.95],[2.73,5.99],[0,2.73]],.12,mt,.28),c([[2.18,1.8],[2.38,2.13],[2.82,6.13],[2.38,5.51]],.133,Vt)}),e){Xt(n,!0,i*2.87,.32,-1,.43);for(let l=0;l<9;l++)n.box(i*4.17,1.566+l*.008,-1.49+l*.26,.86,.04,.157,ve)}if(e){n.tube(i*1.014,-.18,1.62,.22,4.39,O),n.box(i*1.16,.14,4.51,.21,.14,.18,a0);for(let l=0;l<5;l++)n.tube(i*1.09,.063,2+l*.46,.274,.09,It)}}e&&wa(n,t);for(const[i,c,l,f]of yo[t])xo(n,i,c,l,f,t,e);return n}const wo=[[[-60,0,584,33],[60,0,584,33],[0,-16,596,20],[0,25,596,19],[-134,-8,477,20],[134,-8,477,20]],[[-118,0,358,23],[118,0,358,23],[0,18,422,33],[0,-39,406,20]]];function ct(t,e,n,r,o,a,s,i,c,l){const f=t.rand,u=o>50,d=a/i;for(let p=0;p<i;p++){const g=p/i,h=n+a*g,m=u?1-.266*g-.043*Math.cos(p*4.7):1-.5*g,y=r+s*(u?.138*(g-.31):0),v=e+(u?.046*o*Math.sin(p*2.87):0);if(t.hull([[-.522,.219,.36],[-.395,.418,.037],[-.192,.486,.041],[.117,.496,.018],[.32,.471,.041],[.479,.303,.36]].map(([x,M,S])=>[y+x*s*m,o*M*m,h+S*d,h+d*(.837-S*.51),.237,v]),(x,M)=>M===0||M===4||M<0?O:c),t.box(v,h+d*.813,y,o*m*.817,d*.47,s*.714*m,ve),l&&u)for(const x of Te){const M=v+x*o*m*.474;t.at(M,h+.76*d,y,[0,0,-x*.177],()=>{t.coat(()=>t.box(0,0,0,o*.067,d*.122,s*m*.48,re),ue.satin),t.box(-x*.92,-.56,-.078*s*m,o*.081,d*.214,s*m*.175,se);for(let S=-3;S<=3;S++){const b=S*s*m*.069;t.box(.025*x*o,-d*.396,b,1.84,d*.49,s*m*.041,S===2?It:O),S%2===0&&t.box(.042*x*o,-d*.312,b,1.46,.74,s*m*.032,S===-2?ft:q)}})}if(l||p===i-1)for(const x of Te)for(let M=-5;M<=5;M++)f()<.8&&t.box(v+x*o*m*(.491-.0022*Math.abs(M)),h+d*.5,y+s*m*M*.058,.96,1.21,s*m*.031,f()>.62?a0:ft)}t.box(e,n+a,r,o*.53,3,s*.48,c),u&&t.at(e,n+a,r,[0,0,0],()=>{const p=s*.067;if(t.fair([[-s*.409,o*.106,-5,.9],[-s*.286,o*.214,-6,p*.72],[-s*.115,o*.341,-4,p],[s*.159,o*.283,-3,p*.674],[s*.34,o*.246,-5,2.7]],(g,h)=>h===2?re:h===6?se:q,.451,l?12:8,1),!!l){for(const g of Te){const h=s*.083;t.at(g*o*.308,0,.163*s,[.061,-g*.091,-g*.13],()=>{t.box(0,0,0,.11*o,7,s*.47,se),t.coat(()=>t.barrel(0,1,[[-s*.285,.971],[-s*.204,o*.066],[s*.182,o*.066],[s*.22,1.87]],It,12),ue.satin);for(let m=0;m<8;m++)t.tube(0,1,s*(m*.043-.168),o*.069,1.68,m%4?ve:re,9);t.hull([[-.181*s,2.67,1,h*.78],[-s*.088,2.63,1,h*1.27],[.081*s,2.06,1,h*.43]],O)});for(let m=0;m<4;m++){const y=-s*.37+m*s*.051;t.box(o*g*.113,p*(.383+m*.164),y,o*.196,2.57,s*.035,m%3?q:ve,[-.169,0,0])}}t.coat(()=>t.box(o*.103,p*.87,-s*.054,.17*o,4.5,s*.12,re),ue.foil)}})}function Tt(t,e,n,r,o,a){t.tube(e,n+o*.47,r,o*.025,o,a,6,[Math.PI/2,0,0]),t.tube(e,n+o,r,o*.014,o*.57,re,6,[Math.PI/2,0,0]),t.box(e,n+o*1.27,r,1.28,.93,1.28,Et),o>35&&(t.tube(e,n+o*.19,r,o*.075,o*.34,O,8,[Math.PI/2,0,0]),t.box(e,n+.69*o,r,o*.267,1.023,1.73,q),t.tube(e+.114*o,n+o*.72,r,.521,o*.19,re,6,[Math.PI/2,0,0])),t.box(e,n+o*.79,r,o*.33,o*.033,o*.047,a)}function _t(t,e,n,r,o,a,s,i,c){const l=t.rand,f=c?Ie:se;t.box(n,r,o,s,29,a,ve);for(let d=-1;d<=1;d++)t.coat(()=>t.tube(n+e*.5*s,r+d*8,o,3.51,a*.988,d===1?It:O,8),ue.metal);const u=i?Math.ceil(a/18):5;for(let d=0;d<u;d++){const p=a/u,g=o+p*(d+.5-u/2),h=l(.78,1.11),m=n+e*s*.46;if(t.box(m,r,g,h*s,29,p*.76,d%3?f:q),i){for(let y=0;y<5;y++){const v=l(1.3,7);t.coat(()=>t.box(m+e*h*s*.5,r+l(-14,14),g+l(-.37,.37)*p,v,l(1,8),l(1.8,7),[re,q,ve,O][y%4]),y%4===0?ue.foil:ue.satin)}if(d%5!==4)for(let y=-1;y<=1;y++)t.box(m+e*h*s*.52,r+(d%2?6:-7),g+y*4,1.62,1.48,2.42,d%3?ft:a0)}}}function gt(t,e,n,r,o,a,s,i,c){t.at(e,n,r,[o,0,0],()=>{t.plate([[-.5,-.42],[-.38,-.5],[.4,-.5],[.5,-.4],[.5,.41],[.37,.5],[-.5,.5]].map(([f,u])=>[f*a,u*s]),-5,2.9,ve,.046);for(const f of Te)t.box(f*a*.46,3.2,0,a*.098,1.93,s*.916,c);const l=Math.floor(s/5);for(let f=0;f<l;f++){const u=((f+.5)/l-.5)*s*.94;if(f%11<3)t.box(0,3.7,u,a*.71,1.96,3.72,f%2?q:O);else for(let d=-1;d<=1;d++){const p=t.rand(.78,4.16);t.box(d*.202*a,2.9+.5*p,u,a*.181,p,t.rand(1.1,4.6),t.rand()>.57?q:se)}f%7===1&&t.box(.32*a,5.86,u,1.57,.72,2.48,ft)}})}function Va(t,e){const n=t.rand;t.hull([[-636,32,-22,14],[-548,59,-31,28],[-312,74,-49,45],[76,118,-64,61],[352,137,-66,58],[514,101,-47,48]],(r,o)=>o===0||o===4?ve:o===2?se:O);for(const r of Te){const o=s=>s.map(([i,c])=>[i*r,c]),a=[[-623,11,7,24,0,23*r],[-544,24,11,39,0,38*r],[-330,34,16,49,0,48*r],[-113,44,17,59,0,65*r],[83,53,16,70,0,81*r],[247,54,12,67,0,81*r],[406,41,12,66,0,65*r],[510,33,12,49,0,58*r]];if(t.fair(a,(s,i)=>i===4||i===0?q:s===3||s===0?se:s===2&&i===2?re:it,.324,e?20:8,e?2:1),t.fair(a.map(([s,i,c,l,f,u])=>[s,i,-l*.94,-c,f,u]),(s,i)=>s===3?nt:i===6?q:re,.38,10,1),t.plate(o([[83,-42],[115,-83],[179,102],[174,362],[134,438],[87,373]]),-31,39,se,.095),t.plate(o([[94,-15],[112,-64],[163,102],[164,342],[147,385],[110,337]]),34,48,it,.11),t.plate(o([[115,127],[163,136],[163,221],[118,224]]),46,50,nt,.05),t.plate(o([[114,244],[168,244],[165,251],[117,251]]),46,50,nt),_t(t,r,r*164,1,222,286,19,e,0),t.at(r*76,0,-252,[0,-r*.116,0],()=>_t(t,r,13*r,0,0,383,17,e,0)),t.at(r*52,0,-495,[0,-r*.135,0],()=>_t(t,r,7*r,0,0,125,13,e,0)),t.box(r*61,0,499,69,74,53,q),t.tube(r*134,-7,365,27,156,q,12),e){Xt(t,!1,138*r,48.28,301,10);for(let s=0;s<4;s++){const i=r*(48+s*7.6),c=48+s*5.21,l=-342+112*s;gt(t,i,c,l,-.046,18+s,66+s*6,!0,re)}for(let s=0;s<21;s++){const i=-350+s*19.4,c=48+s*.942,l=r*(27+s*.659);t.box(l,c+1.51,i,3.01,3.59,14.6,O,[-.046,0,0]),s%3===2&&t.box(l,c+3.64,i,1.48,.86,3.16,ft)}gt(t,92*r,68,134,.019,23,149,!0,se),gt(t,48*r,66,384,.037,19,92,!0,q);for(let s=0;s<6;s++){const i=57+s*44;t.hull([[i-12,5,34,58,.22,111*r],[i,7,36,72,.26,111*r],[i+18,5,35,68,.24,111*r]],s===2?nt:q),t.box(111*r,70,i,6,4,3.1,re)}for(let s=0;s<17;s++)t.box(r*124,50,7+s*6,23,3,4.1,s%2?O:ve),t.box(r*82,46,393+s*5.5,49-s*1.6,24,4.56,q,[.132,0,0]);for(let s=0;s<56;s++){const i=n(-478,352),c=r*(42+.059*(i+475)),l=42+Math.min(24,.043*(i+478));t.box(c+n(-12,12),l,i,n(3,13),n(1,10),n(4,18),qt(it,n(.36,1)))}for(let s=0;s<4;s++)ct(t,r*143,42,106+s*69,26,13,32,2,O,!1),Tt(t,r*143,56,106+s*69,n(11,29),q)}}if(t.hull([[-602,8,0,20],[-335,16,26,44],[85,32,39,63],[301,32,32,67],[455,17,36,56]],nt),e)for(let r=0;r<150;r++){const o=-548+r*6.32,a=Math.min(29,10+(o+548)*.033),s=Math.min(67,26+.047*(o+548));for(const i of Te)t.box(i*a,s+2,o,1.83,1.84,3,r%11?ve:a0);r%12===0&&t.box(0,s+1.7,o,a*1.82,1.3,1.2,it)}ct(t,-60,62,259,91,60,234,4,re,e),ct(t,-63,121,299,61,43,96,3,it,e),ct(t,67,55,319,65,34,155,3,se,e);for(const r of Te)if(t.box(-60+r*38,93,265,24,7,137,se),t.box(-60+r*47,98,265,3,8,126,re),e)for(let o=0;o<16;o++){const a=209+o*7;t.box(-60+r*50,97,a,5,3,4,o%4===3?O:q),t.beam([-60+r*47,96,a],[-60+r*31,76,a],1.44,O)}if(Tt(t,-64,157,309,58,q),Tt(t,-49,121,220,49,q),e)for(let r=0;r<8;r++)Tt(t,n(-83,-39),155,n(276,318),n(10,36),O)}function Ea(t,e){t.fair([[-309,24,-40,46],[-187,81,-85,78],[-51,104,-87,112],[118,108,-104,95],[267,89,-94,74],[381,49,-63,45]],(r,o)=>r===1?De:o===2?mt:Ie,.61,e?28:10,e?2:1);for(const r of Te){const o=[[-467,7,-12,4,108],[-419,31,-35,21,155],[-321,56,-53,56,209],[-208,74,-68,78,246],[-149,81,-72,85,247],[-63,87,-76,83,244],[52,96,-69,81,211],[192,94,-73,59,166],[264,66,-59,47,129],[324,40,-35,28,114]],a=o.map(([s,i,c,l,f])=>[s,i,c,l,0,f*r]);t.fair(a.map(([s,i,c,l,f,u])=>[s,i*.918,c*.59,l*.51,f,u]),O,.42,10,1);for(const s of Te)t.fair(a.map(([i,c,l,f,u,d])=>[i,c*.95,s>0?13:l*.97,s>0?f+12:-14,u,d]),(i,c)=>i===0||i===3?De:c%4===2?i<7?mt:O:c%4===0?Ie:i===8?q:re,.55,e?24:8,e?2:1);t.hull([[-72,41,-34,36,.1,115*r],[93,98,-58,46,.3,109*r],[281,67,-49,39,.21,89*r]],Ie),Ma(t,r,o,e),t.tube(116*r,0,267,39,105,O,12);for(let s=1;s<o.length-1;s++){const[i,c,l,f,u]=o[s],[d,p,,,g]=o[s+1],h=g+p-u-c,m=d-i;t.at(r*(u+c+h*.5-13),0,i+m*.5,[0,r*Math.atan2(h,m),0],()=>{_t(t,r,0,0,0,Math.hypot(h,m)*.98,13,e,1)}),e&&(t.at(r*u,f+11,i,[0,0,0],()=>{for(let y=-2;y<=2;y++)t.box(y*5,0,2,3,9,21,y%2?q:De)}),(s===3||s===6)&&ct(t,u*r,f+4,i,41,17,66,3,De,!0))}if(e){Xt(t,!0,r*244,98,-89,21),gt(t,r*213,89,45,.086,29,114,!0,De),gt(t,r*246,92,-208,-.104,35,91,!0,De),gt(t,r*246,-78,-208,.104,33,64,!0,O);for(let s=0;s<9;s++){const i=-.85+s*.209,c=r*(106+Math.cos(i)*151),l=-92+Math.sin(i)*283,f=102-32*i*i;t.at(c,f,l,[0,-r*i*.6,0],()=>{t.at(0,-2,0,[0,.269*r,-.056*r],()=>{const u=38+10*Math.cos(s*1.739);t.fair([[-16,u*.24,-19,-5],[-8,u*.88,-24,2],[0,u,-25,5],[7,u*.83,-22,3],[19,u*.29,-26,-4]],(d,p)=>d===1?q:p===2?Ie:O,.535,12,2),t.coat(()=>t.tube(0,3,0,2.16,u*1.87,s%3===0?De:q,9,[0,Math.PI/2,0]),ue.satin);for(let d=-4;d<5;d++)t.box(d*u*.2,4.88,0,3.82,2.93,4.3,d===3?ft:ve)})})}for(let s=0;s<9;s++)t.tube(r*142,58,51+13*s,5,71,s%3?q:O,8,[0,Math.PI*.5,0]),t.box(r*112,66,51+13*s,8,3,6,Et)}}for(const r of Te)t.at(0,0,0,[0,0,0],()=>{t.hull([[-452,4,-7,7,.18,107*r],[-340,22,-21,19,.34,182*r],[-190,28,-26,27,.17,187*r],[5,23,-33,39,.29,157*r]],(o,a)=>a===2?De:a===6?q:Ie)}),ct(t,r*99,44,96,33,41,77,4,mt,e);const n=e?58:20;t.at(0,88,-14,[-Math.PI/2,0,0],()=>{t.lathe(0,0,[[0,79],[17,68],[25,71],[29,68],[34,52],[47,47],[54,49],[57,38],[68,29],[97,11]],(r,o)=>r===1||r===6?De:r===2||r===5?o%3===1?ft:ve:r===8?re:Ie,n)}),Sa(t,e),Tt(t,0,182,-14,73,De),ct(t,0,65,173,81,36,132,4,q,e)}const Mo=t=>t?.565:.67;function Da(t,e){const n=new o0(72,t?182:641);t?Ea(n,e):(Va(n,e),ka(n,e)),ya(n,t,e);for(const[r,o,a,s]of wo[t])xo(n,r,o,a,s,t,e);return t?La(n,e):Ta(n,e),n}function Pa(){const t=new M0(w(),13),e=new $,n=new qo;return{set(r,o){e.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(o.matrixWorld),n.setFromProjectionMatrix(e,r.coordinateSystem,r.reversedDepth)},visible(r){return t.center.copy(r),n.intersectsSphere(t)}}}function Fa(t,e,n,r,o,a,s,i){const c=new Dt,l=r.shadowSize,f=Ke(l,2670,10500,o),u=Array.from({length:6},()=>new y0(0,0,0,0)),d={...n.shared,silhouette:{value:f.map},fleetLight:{value:new $},pitch:{value:1/l},shadowPixel:{value:.98*5340/l},bursts:{value:u}},p=va(e,o,t,s,d),g=r0(d,!0),h=r0(d),m=r0(d,!1,!0),y=new DataView(i);let v=0;const x=(C,F,pe=!0)=>{const z=C.mesh(new Dt,F).geometry;if(pe){const D=y.getUint32(v,!0);if(D!==z.attributes.position.count)throw Error("Stale fleet visibility. Run npm run bake:fleet.");const fe=new Uint8Array(i,v+4,D);if(z.setAttribute("access",new Qt(fe,1,!0)),v+=D+4,F===g){const Z=new Uint8Array(i,v,D*3);z.setAttribute("returnLight",new Qt(Z,3,!0)),v+=Z.length}}return z},M=[0,1].map(C=>[!1,!0].map(F=>x(Da(C,F),g).scale(1,Mo(C),1))),S=[0,1].map(C=>[!1,!0].map(F=>{const pe=F?m:h,z=new w0(x(Ra(C,F),pe),pe,112);return F&&p.add(z),z.instanceMatrix.setUsage(Pt),z.frustumCulled=!1,t.add(z),z})),b=new o0(2);b.plate([[-.84,-.6],[.37,-.96],[1,.07],[.64,.59],[-.39,.79]],-.068,.049,7565675,.12),b.box(-.21,.12,-.06,.31,.25,1.18,2435116);const L=new w0(x(b,h,!1),h,470);L.frustumCulled=!1,L.instanceMatrix.setUsage(Pt),t.add(L);const E=ye(718),V=new N,T=w(),k=w(),A=Array.from({length:80},()=>({r:E(.18,1.24),speed:E(.34,1.1),dir:w(E(-1,1),E(-1,1),E(-1,1)).normalize(),spin:w(E(-1,1),E(-1,1),E(-1,1)).normalize()}));function R(C){L.count=0;for(const F of C.blasts){if(!F.live||F.kind||F.p.distanceToSquared(C.pilot.p)>1650**2)continue;const pe=F.age/F.ttl;for(let z=0;z<10&&L.count<470;z++){const D=A[(z+Math.floor(F.seed))%A.length];k.copy(F.p).addScaledVector(D.dir,(.08+2.86*pe*D.speed)*F.size),V.setFromAxisAngle(D.spin,F.age*(1+D.r*5)+F.seed),T.setScalar(D.r*(1-X.smoothstep(pe,.67,1))),L.setMatrixAt(L.count++,U.compose(k,V,T))}}L.instanceMatrix.needsUpdate=!0}for(const C of a){const F=new jt(M[C.side][+(C.p.length()<3500)],g);F.matrix.copy(C.transform),F.matrixAutoUpdate=!1,F.castShadow=!0,c.add(F),C.mesh=F}f.draw(e,c,w(0,0,-1125),s);const j=ba(c);t.add(c);const U=new $,ne=w(1,1,1),P=w(),I=[],_=new Yt(w(),s),H=new Yt;function Q(C){_.origin.copy(C);for(const F of a)if(!(_.distanceSqToPoint(F.p)>F.radius*F.radius)&&(H.copy(_).applyMatrix4(F.inv),F.mesh.geometry.boundsTree.raycastFirst(H,vt)))return!0;return!1}const je=Pa();function we(C,F){je.set(F,t),R(C),d.fleetLight.value.copy(t.matrixWorld).invert().premultiply(f.matrix);for(const z of S)for(const D of z)D.count=0;const pe=Math.min(520,119*F.projectionMatrix.elements[5])**2;p.begin();for(const z of C.craft)if(!z.death){const D=z.p.distanceToSquared(C.pilot.p)<pe&&je.visible(z.p),fe=S[z.side][Number(D)];fe.material===m&&p.assign(z,fe.count),fe.setMatrixAt(fe.count++,U.compose(z.p,z.q,ne))}p.draw();for(const z of S)for(const D of z)D.instanceMatrix.clearUpdateRanges(),D.count&&(D.instanceMatrix.addUpdateRange(0,D.count*16),D.instanceMatrix.needsUpdate=!0);for(const z of a)z.mesh.geometry=M[z.side][+(C.pilot.p.distanceToSquared(z.p)<3500**2)];I.length=0;for(const z of C.blasts)z.live&&(z.energy=z.size*z.size*Math.exp(-4*z.age/z.ttl),z.power=z.energy/(100+z.p.distanceToSquared(C.pilot.p)),I.push(z));I.sort((z,D)=>D.power-z.power);for(let z=0;z<u.length;z++){const D=I[z];if(!D){u[z].w=0;continue}P.copy(D.p).applyMatrix4(t.matrixWorld),u[z].set(P.x,P.y,P.z,D.energy*1.61)}n.shared.flashLight.value.copy(u[0]),n.shared.occlusion.value=Q(C.pilot.p)?.052:1,P.set((C.fired%2?-1:1)*5,.43,-3.11).applyQuaternion(C.pilot.q).applyQuaternion(t.quaternion),n.shared.ionLight.value.set(P.x,P.y,P.z,C.flash*136)}return{update:we,clearance:j}}const Ca=`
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
}`,Ia=`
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
}`;function N0(t,e,n,r){const o=new Uo(2,2),a=new Wo;a.setIndex(o.index),a.setAttribute("position",o.getAttribute("position"));const s=(p,g)=>{const h=new ho(new Float32Array(r*g),g);return a.setAttribute(p,h),h.setUsage(Pt)},i=s("start",3),c=s("stop",3),l=s("style",4),f=new t0({vertexShader:Ca,fragmentShader:Ia,uniforms:{noise:{value:e}},transparent:!0,depthWrite:!1,blending:n?Ho:Oo,side:vt,forceSinglePass:!0}),u=new jt(a,f);u.frustumCulled=!1,u.renderOrder=n?3:4,t.add(u);let d=0;return{add(p,g,h,m,y,v){d>=r||(i.setXYZ(d,p.x,p.y,p.z),c.setXYZ(d,g.x,g.y,g.z),l.setXYZW(d,h,m,y,v),d++)},submit(){a.instanceCount=d;for(const p of[i,c,l])p.clearUpdateRanges(),d&&p.addUpdateRange(0,d*p.itemSize),p.needsUpdate=!0;d=0}}}function ja(t,e,n){const r=N0(t,e,!1,3200),o=N0(t,e,!0,370),a=w(),s=w(),i=w(),c=w(),l=ye(514),f=Array.from({length:97},()=>w(l(-1,1),l(-1,1),l(-1,1)).normalize().multiplyScalar(l(.21,1))),u=[];for(const d of n)for(const[p,g,h,m]of wo[d.side])u.push({p:w(p,g*Mo(d.side),h+4).applyMatrix4(d.transform),size:m*d.scale*3.6,side:d.side});return function(p){const g=p.pilot.p;for(const h of u)r.add(h.p,h.p,h.size,1,h.side,.81);for(const h of p.craft){if(h.death||h.waiting)continue;const m=g.distanceTo(h.p);if(p.stage!=null&&m>15500)continue;const y=c.subVectors(g,h.p).normalize().dot(i.set(0,0,1).applyQuaternion(h.q));if(!(y<-.23))for(const[v,x,M,S]of h.exhausts??yo[h.side]){a.set(v,x,M+.25).applyQuaternion(h.q).add(h.p),s.set(v,x,M+2.3).applyQuaternion(h.q).add(h.p);const b=Math.max(S*(h.side?3.34:4.11),Math.min(10,m*.006));r.add(a,a,b,1,h.side,(h.side?.41:.52)+y*.29),m<360&&r.add(a,s,S*2.01,0,h.side,.3)}}if(p.vessels)for(const h of p.vessels){if(h.death||!h.exhausts.length||g.distanceToSquared(h.p)>2e4**2)continue;const m=c.subVectors(g,h.p).normalize().dot(i.set(0,0,1).applyQuaternion(h.q));if(!(m<-.1))for(const[y,v,x,M]of h.exhausts)a.set(y,v,x+1).applyQuaternion(h.q).add(h.p),r.add(a,a,M*3.8,1,h.side,m*.81+.27)}for(const h of p.pulses)if(h.live){const m=h.p.distanceTo(g);if(p.stage!=null&&m>18e3)continue;const y=h.large?4.41:h.player?.57:1.041,v=h.large?.063:h.player?.013:.023;c.copy(h.velocity),p.inheritMotion&&h.owner.velocity&&c.sub(h.owner.velocity),s.copy(h.p).addScaledVector(c,-Math.min(v,h.age+.002)),r.add(h.p,s,y+m*.00118,0,h.side,h.large?.81:h.player?1.4:.81),m<860&&r.add(h.p,h.p,y*2.8,1,h.side,.43)}p.flash>0&&(a.set(p.fired%2?-5.11:5.11,-.25,-2.67).applyQuaternion(p.pilot.q).add(g),r.add(a,a,1.9,1,0,p.flash*32));for(const h of p.blasts)if(h.live){const m=h.age/h.ttl,y=h.p.distanceTo(g);if(p.stage!=null&&y>19e3)continue;const v=h.size*(.15+.98*Math.sqrt(m)),x=Math.exp(-m*6.8),M=X.smoothstep(y/h.size,1.7,8);if(r.add(h.p,h.p,h.size*(1.42+M*1.03+x),1,2,(.067+M*.363)*x),!h.kind){o.add(h.p,h.p,v,2,m,h.seed);for(let b=1;b<=3;b++)i.copy(f[(b*31+Math.floor(h.seed))%f.length]),a.copy(h.p).addScaledVector(i,v*.83),o.add(a,a,v*(.33+b*.12),2,Math.min(1,m+b*.043),h.seed+b*3)}const S=y>2500?3:y>860?11:31;if(m<.79)for(let b=0;b<S;b++)i.copy(f[(b+Math.floor(h.seed))%f.length]),a.copy(h.p).addScaledVector(i,h.size*(.16+3.37*m)),s.copy(a).addScaledVector(i,-h.size*.24),r.add(a,s,Math.max(.082,h.size*.013),0,2,Math.exp(-m*3.1))}if(p.nodes)for(const h of p.nodes){if(!h.death||h.p.distanceToSquared(g)>10700**2)continue;const m=p.time-h.death;for(let y=11;y>=0;y--){const v=(m+y*.73)%8.76;if(v>m)continue;const x=h.seed+y*1.731,M=v/8.76;a.copy(h.p),a.x+=v*(12+v*2.3)+16*Math.sin(x+v*.58),a.y+=-93+v*42+16*Math.cos(x),a.z+=v*7+23*Math.sin(x),o.add(a,a,74+105*M,2,.37+.62*Math.sqrt(M),x)}a.copy(h.p),a.y-=92,r.add(a,a,148,1,2,.53+.14*Math.sin(9*m))}r.submit(),o.submit()}}function So(){const t=[],e=(r,o,a,s,i,c,l,f)=>{const u=w(o,a,s),d=new N().setFromEuler(new Jt(c,i,l,"YXZ")),p=new $().compose(u,d,w().setScalar(f)),g={p:u,q:d,scale:f,transform:p,side:r,inv:p.clone().invert(),radius:f*(r?530:665)};return t.push(g),g};e(0,-235,-146,-527,.17,.037,-.269,.973),e(1,718,-158,-1144,1.085,-.076,.166,.983),e(0,737,290,-880,-1.07,-.21,.43,1.2),e(1,-776,3,-2158,2.26,.059,-.18,.888),e(0,268,-844,-1820,-.37,.194,.45,1.3),e(1,1145,-840,-419,-2.12,.27,.43,.93),e(1,85,298,1117,-2.31,-.276,.026,1.29),e(0,-1090,51,25,1.56,.22,.32,.867),e(1,-1710,-503,-829,.44,.26,.393,1.18),e(0,1960,25,-2870,1.285,.06,.19,1.23),e(0,-1532,425,-3360,1.792,.033,.19,1.29),e(1,711,-601,-4631,1.24,-.149,.173,1.175),e(0,-946,-1084,-3390,.94,.17,.17,1.18),e(1,1819,290,450,-.867,.11,-.08,1),e(0,-1760,1810,24,-2.35,.4,.07,1.36),e(0,95,1290,-2453,1.18,-.42,.13,1.4),e(1,-589,1881,-786,1.25,.08,-.274,.976),e(0,1402,1724,-2182,-.71,.136,-.162,1.1),e(0,694,878,1682,-.99,.165,.32,1.17),e(1,-1321,982,2621,-1.67,-.167,.27,1.24),e(0,2696,1146,-44,.934,.31,-.266,1.14),e(1,1390,-1393,-2782,.82,.094,.303,1.15),e(0,2186,-1862,-1730,1.062,-.126,.018,1.23),e(0,829,-1971,-3317,.91,.156,.433,1.32),e(1,-577,-2204,-2141,-.624,.09,.33,1.05),e(0,165,-2850,-4111,-.71,.074,-.123,1.46),e(1,714,-3394,-3159,-1.61,.083,.382,.79);const n=ye(322);for(let r=0;r<38;r++){const o=n(4900,11100),a=r<23?n(-.99,.99):n(1.05,5.3);e(r%2,o*Math.sin(a),o*n(-.665,.33),-o*Math.cos(a),n(-3,3),n(-.55,.55),n(-.7,.7),n(.56,1.38))}return t}function qa(t){const e=[];for(const n of t){if(n.p.length()>5600)continue;const r=(o,a,s,i,c,l)=>{const f=w(o,a,s).applyMatrix4(n.transform),u=w(i,c,l).multiplyScalar(n.scale);e.push({p:f,q:n.q,inverse:n.q.clone().invert(),radius:u,reach:Math.max(i,c,l)*n.scale})};if(n.side){r(0,0,30,318,105,368);for(const o of[-1,1])r(o*172,0,-113,123,78,368)}else r(0,0,-120,109,65,531),r(0,3,288,175,81,326),r(-62,80,267,58,112,158)}return e}const{clamp:l0}=X,Re=w(),_0=w(),Q0=w(),J=w(),$e=w(),Xe=w(),Ht=w(),Ve=w(),he=w(),K0=new $,Y0=new N,G0=new N,f0=w(0,1,0),h0=w(0,0,-1),$0=3820,ko=2190,X0=()=>({p:w(),velocity:w(),q:new N,hp:3}),Z0=()=>({live:!1,p:w(),velocity:w(),ttl:0}),J0=(t,e)=>Array.from({length:t},e);class Ua{constructor(e=So(),n=null,r=!0){this.obstruction=n,this.ships=e,this.zones=qa(e),this.pilot=X0(),this.pilot.side=0,this.pilot.hp=100,this.pilot.position=this.pilot.p,this.shield=100,this.respawn=0,this.damage=0,this.hit=0,this.eliminations=0,this.streak=0,this.tally=[0,0],this.fired=0,this.lost=0,this.time=0,this.tick=0,this.next=0,this.flash=0,this.pulses=J0(368,Z0),this.blasts=J0(96,Z0),this.cooldowns=e.map((o,a)=>a%5*.113),this.beamIndex=this.blastIndex=0,this.rng=ye(36054),this.wings=[],this.craft=[],this.target=null,this.threat=null,r&&this.fireTeams()}fireTeams(){const e=this.rng,n=(r,o,a,s,i,c,l,f,u=0,d=48)=>{const g={id:this.wings.length,side:r,home:w(o,a,s),course:w(),members:[],retask:u,hold:u,enemy:null};this.wings.push(g);const h=w(i,c,l).normalize(),m=new N().setFromRotationMatrix(K0.lookAt(w(),h,f0));for(let y=0;y<6;y++){const v=X0(),x=Math.ceil(y/2),M=y%2?1:-1,S=w(M*d*x,x?e(-.52,.52)*d:0,x*d*e(.62,1.23));v.p.copy(S).applyQuaternion(m).add(g.home),v.velocity.copy(h).multiplyScalar(f),v.q.copy(m),Object.assign(v,{id:this.craft.length,slot:y,wing:g,off:S,side:r,speed:f,bank:0,death:0,next:e(.04,1.1),turn:e(-.2,.2),attack:null,seek:0,accel:w(),avoid:w(),phase:e(0,ge)}),g.members.push(v),this.craft.push(v)}};n(0,-28,2,-44,.08,-.084,-1,119,1.7,36),n(0,36,9,-50,-.16,-.056,-1,103,1.31,31),n(1,1,0,-388,.009,.003,-1,113,4.1,52),n(1,251,-46,-427,-1,.216,.41,148,3,36),n(0,-461,-104,-795,1,.34,-.518,193,3.76),n(1,-370,29,-1103,.669,-.107,1,214,2.1),n(1,493,-383,-689,-.847,.46,.04,201,1.3),n(0,695,239,-1712,-1,-.25,.4,202,3.25),n(1,-24,-363,-1460,.48,.15,1,171,2.24),n(0,-116,137,-1293,-.41,-.336,1,171,1.7),n(1,704,163,-1420,-.86,-.44,.36,199,2.1),n(0,-1061,-241,-1410,1,-.271,-.08,226,2.6),n(1,461,177,854,-.32,-.21,-1,180,3.75),n(0,-216,-343,750,.15,.36,-1,173,3.61);for(let r=14;r<28;r++){const o=e(0,ge),a=e(890,2710);n(r%2,a*Math.cos(o),e(-720,550),-970+a*Math.sin(o),-Math.cos(o),e(-.34,.34),-Math.sin(o),e(164,263),e(1,5),e(36,74))}n(1,-510,-602,-2025,.82,-.5,.11,218,4.2),n(0,1501,-1258,-2607,-.82,.56,.316,183,6.71),n(1,820,902,-678,-1,-.39,-.2,210,2.74),n(0,-909,901,-1626,.96,-.33,.091,167,2.21);for(const[r,o,a,s,i]of[[0,-21,4,-15,.69],[6,21,4,-12,-.96],[1,-63,-21,-100,.22],[7,73,18,-129,.35],[10,-32,7,48,-.37]]){const c=this.craft[r];c.p.set(o,a,s),c.q.multiply(G0.setFromAxisAngle(h0,i))}for(let r=0;r<68;r++){const o=this.craft[12+Math.floor(e(0,58))],a=this.craft[12+Math.floor(e(0,58))];if(o.side!==a.side){const s=this.pulse(o.p,o.side,a.p,o,!1),i=e(.1,.83)*Math.min(s.ttl,o.p.distanceTo(a.p)/1030);s.p.addScaledVector(s.velocity,i),s.age=i,s.ttl-=i}}for(const[r,o,a,s,i]of[[0,123,40,67,49],[0,82,56,-255,19],[1,-202,44,-269,58],[1,-271,66,-96,33],[3,119,47,62,97],[4,34,73,-166,102],[2,-48,-77,254,75]]){const c=this.burst(Ve.set(o,a,s).applyMatrix4(this.ships[r].transform),i);c.age=e(.06,.51)}}burst(e,n,r,o=0){const a=this.blasts[this.blastIndex++%this.blasts.length];return a.live=!0,a.p.copy(e),r?a.velocity.copy(r).multiplyScalar(.28):a.velocity.setScalar(0),a.size=n,a.kind=o,a.age=0,a.seed=this.rng(0,95),a.ttl=o?.32:n>39?this.rng(2.7,4.7):this.rng(1.01,2.12),a}pulse(e,n,r,o,a){const s=this.pulses[this.beamIndex++%this.pulses.length];s.live=!0,s.p.copy(e),s.owner=o,s.side=n,s.large=a,s.player=o===this.pilot,s.velocity.subVectors(r,e);const i=s.velocity.length(),c=a?1560:this.inheritMotion?s.player?$0:ko:s.player?1610:1030;if(s.velocity.setLength(c),this.inheritMotion&&o.velocity&&s.velocity.add(o.velocity),s.ttl=a?i/c:this.inheritMotion?s.player?.74:1.04:s.player?1.25:1.67,s.blocked=!1,this.obstruction){const l=s.velocity.length(),f=this.obstruction(e,Xe.copy(s.velocity).normalize(),s.ttl*l,o.transform?92:0);f<s.ttl*l-.001&&(s.blocked=!0,s.ttl=f/l)}return s.age=0,s}task(e){const n=e.members.find(l=>!l.death);if(e.lead=n,!n)return;const r=this.rng;let o=1/0,a;for(const l of this.wings){if(e.side===l.side)continue;const f=l.members.find(d=>!d.death);if(!f)continue;const u=f.p.distanceToSquared(n.p)*r(.56,1.48);u<o&&(o=u,a=f)}const s=n.p.distanceToSquared(this.pilot.p)<4800**2,i=e.id%5===1||e.id%7===3;if(e.id>=28){e.enemy=null;const l=e.id%2?1:-1;e.course.set(l*(e.id>29?-195:154),Math.sin(this.time*.74+e.id)*119,-383).applyQuaternion(this.pilot.q).add(this.pilot.p).addScaledVector(this.pilot.velocity,2.18),e.retask=this.time+1.09;return}if(i||r()<.43||!a){e.enemy=null,e.course.copy(this.pilot.p).addScaledVector(this.pilot.velocity,1.41);const l=i&&s?438:1830;e.course.add(Ve.set(r(-l,l),r(-.56,.56)*l,r(-l,l))),s||e.course.lerp(Ve.set(0,0,-800),.6)}else e.enemy=a;e.retask=this.time+r(2.91,6.04)}steer(e,n){const r=e.wing,o=r.lead,a=this.time;if(e.death||!o)return;r.enemy&&!r.enemy.death?J.copy(r.enemy.p).addScaledVector(r.enemy.velocity,.41):J.copy(r.course),o!==e&&o.p.distanceToSquared(e.p)<740**2&&(Q0.copy(e.off).applyQuaternion(o.q).add(o.p).addScaledVector(o.velocity,.65),J.lerp(Q0,r.enemy?.67:.89));const i=r.id>=28,c=e.p.distanceToSquared(this.pilot.p)>(i?1150:3500)**2;c&&J.lerp(this.pilot.p,.73),e.attack&&!e.attack.death&&a>r.hold&&!c&&!i&&J.lerp(e.attack.p,o===e?.47:.26),J.x+=Math.sin(e.phase+a*.965)*51,J.y+=Math.cos(e.phase*.43+a*.76)*58,e.accel.subVectors(J,e.p).setLength(i?Math.min(427,e.speed+116+this.pilot.velocity.length()*.39):e.speed*(c?1.57:1)).sub(e.velocity).multiplyScalar(1.38),e.avoid.setScalar(0);for(const f of this.craft){if(f===e||f.death)continue;const u=e.p.distanceToSquared(f.p);u<2809&&e.avoid.addScaledVector(Ve.subVectors(e.p,f.p),Math.min(29,6520/(u+19))*(1-u/2809))}$e.copy(e.p).addScaledVector(e.velocity,.71);for(const f of this.zones){if(f.p.distanceToSquared($e)>(f.reach+97)**2)continue;Xe.subVectors($e,f.p).applyQuaternion(f.inverse),Ve.copy(f.radius).addScalar(82);const u=Xe.divide(Ve).length();u<1.46&&(Xe.divide(Ve).normalize().applyQuaternion(f.q),e.avoid.addScaledVector(Xe,l0(1.46-u,0,1)*860))}const l=this.pilot.p.distanceTo(e.p);l<54&&a>.29&&e.avoid.addScaledVector(Xe.subVectors(e.p,this.pilot.p).normalize(),9.6*(54-l)),a<r.hold&&e.accel.setScalar(0),e.accel.add(e.avoid).clampLength(0,276)}move(e,n){if(e.death){if(e.death-=n,e.death>0)return;e.death=0;let s=this.ships[e.side?1:0];for(let i=0;i<27;i++){const c=this.ships[i];c.side===e.side&&c.p.distanceToSquared(this.pilot.p)<s.p.distanceToSquared(this.pilot.p)&&(s=c)}e.p.set(this.rng(-60,60),230,-391).applyMatrix4(s.transform),e.velocity.subVectors(this.pilot.p,e.p).setLength(e.speed),e.hp=3,e.attack=null}const r=this.time;(this.tick+e.id)%6===0&&this.steer(e,n),e.accel.dot(e.velocity)<-e.velocity.length()*e.accel.length()*.97&&e.accel.addScaledVector(Ve.set(1,0,0).applyQuaternion(e.q),e.turn>0?61:-61),e.velocity.addScaledVector(e.accel,n).clampLength(e.speed*.52,e.wing.id>=28?439:e.speed*1.62),e.p.addScaledVector(e.velocity,n),Re.copy(e.velocity).normalize(),_0.crossVectors(Re,f0).normalize();const o=l0(_0.dot(e.accel)*.0062,-1.21,1.21)+.14*Math.sin(r*2+e.phase);if(e.bank+=(o-e.bank)*(1-Math.exp(-4.6*n)),Y0.setFromRotationMatrix(K0.lookAt(Ve.setScalar(0),Re,f0)).multiply(G0.setFromAxisAngle(h0,e.bank)),e.q.slerp(Y0,1-Math.exp(-6*n)),r>=e.seek){let s=.21,i=null;for(const c of this.craft){if(c.side===e.side||c.death)continue;he.subVectors(c.p,e.p);const l=he.length();if(l>1360||l<23)continue;const f=Re.dot(he)/l-l*26e-5;f>s&&(i=c,s=f)}if(e.side&&!this.respawn&&r>3.2&&e.p.distanceToSquared(this.pilot.p)<890**2){const c=Re.dot(he.subVectors(this.pilot.p,e.p).normalize());c>.68&&(c>s||e.id%9===4)&&(i=this.pilot)}e.attack=i,e.seek=r+this.rng(.34,.71)}const a=e.attack;if(a&&!a.death&&r>e.next){const s=a.p.distanceTo(e.p),i=a===this.pilot?29:19;J.copy(a.p).addScaledVector(a.velocity,s/1030),J.add(Ve.set(this.rng(-1,1),this.rng(-1,1),this.rng(-1,1)).multiplyScalar(i)),Re.dot(he.subVectors(J,e.p).normalize())>.57&&this.pulse(e.p,e.side,J,e,!1),e.next=r+this.rng(.69,1.8)}}barrage(){const e=this.rng;for(let n=0;n<this.ships.length;n++){if(this.time<this.cooldowns[n])continue;const r=this.ships[n],o=this.ships[n>=16&&n<27?16+(n-16+1+Math.floor(e(0,5)))%11:(n+1+Math.floor(e(0,4))*2)%16];if(r.side===o.side){this.cooldowns[n]+=1;continue}const a=r.side?112:80,s=$e.set(e(-a,a),r.side?55:48,e(-280,280)).applyMatrix4(r.transform),i=this.craft[Math.floor(e(0,this.craft.length))];if(n<16&&r.side!==i.side&&!i.death&&i.p.distanceToSquared(s)<1800**2)this.pulse(s,r.side,J.copy(i.p).addScaledVector(i.velocity,.52),r,!1);else{const c=J.set(e(-77,77),o.side?55:48,e(-291,272)).applyMatrix4(o.transform);this.pulse(s,r.side,c,r,!0)}this.cooldowns[n]=this.time+(n<10?e(.51,1.49):n<27?e(1.27,2.48):e(3.3,5.8))}}select(e=null){const n=this.pilot;e?Re.copy(e.direction):Re.copy(h0).applyQuaternion(n.q);let r=this.inheritMotion?.99927:.9958,o=-2;this.target=this.threat=null;for(const a of this.craft){if(a.death||!a.side)continue;he.subVectors(a.p,n.p);const s=he.length(),i=e?Ve.subVectors(a.p,e.origin).normalize().dot(Re):he.dot(Re)/Math.max(.01,s),c=i-22e-5*s;c>o&&(this.threat=a,o=c);const l=i-s*(this.inheritMotion?9e-8:19e-7)+(a===this.lock?this.inheritMotion?48e-5:.0012:0);if(s<1760&&l>r){if(this.obstruction&&this.obstruction(n.p,Xe.copy(he).normalize(),s)<s-5)continue;r=l,this.target=a}}this.lock=this.target}release(e=null){const n=this.pilot;this.next=this.time+(this.inheritMotion?.172:.102);const r=this.fired++%2*2-1;$e.set(5.07*r,-.28,-2).applyQuaternion(n.q).add(n.p);const o=this.target;if(!o)J.copy(e?.origin??n.p).addScaledVector(Re,600);else{J.copy(o.p),he.copy(o.velocity),this.inheritMotion&&he.sub(n.velocity);for(let a=0;a<2;a++)J.copy(o.p).addScaledVector(he,$e.distanceTo(J)/(this.inheritMotion?$0:1610))}this.pulse($e,0,J,n,!1),this.flash=.068}impact(e,n){if(e.live=!1,n===this.pilot){if(this.time<5||this.damage>0||this.respawn)return;const r=14;this.pilot.hp=Math.max(0,this.pilot.hp-Math.max(0,r-this.shield)),this.shield=Math.max(0,this.shield-r),this.damage=.57,this.lastHurt=this.time,this.burst(e.p,6,null,1),this.pilot.hp||(this.respawn=2.43,this.burst(n.p,48,n.velocity),this.lost++);return}if(e.player&&(this.hit=.19,this.streak++),n.hp-=e.player?1.23:this.inheritMotion?.18:1,n.hp>0){this.burst(e.p,8,n.velocity,1);return}n.death=this.rng(4,8),this.burst(n.p,26,n.velocity),this.tally[e.side]++,e.player&&(this.eliminations++,this.hit=.54,this.lastKill=this.time)}travel(e,n){const r=Math.min(e.ttl,n);if(e.age+=r,e.ttl-=n,e.p.addScaledVector(e.velocity,r),e.ttl<=0){e.live=!1,e.large?this.burst(e.p,this.rng(34,76)):e.blocked&&this.burst(e.p,e.player?9:5,null,1);return}if(e.large)return;let o=null,a=1/0;for(let s=e.side?-1:0;s<this.craft.length;s++){const i=s<0?this.pilot:this.craft[s];if(i.side===e.side||i.death||i.p.distanceToSquared(e.p)>120**2)continue;he.subVectors(e.p,i.p),Ht.subVectors(e.velocity,i.velocity);const c=l0(he.dot(Ht)/Math.max(.01,Ht.lengthSq()),0,r),l=e.player?this.inheritMotion?7.3:9.7:i===this.pilot?8:8.5;he.addScaledVector(Ht,-c).lengthSq()<l*l&&-c<a&&(a=-c,o=i)}o&&(e.p.addScaledVector(e.velocity,a),this.impact(e,o))}step(e,n,r=null){this.time+=e,this.tick++,this.damage=Math.max(0,this.damage-e),this.flash=Math.max(0,this.flash-e),this.hit=Math.max(0,this.hit-e),this.respawn?(this.respawn=Math.max(0,this.respawn-e),this.respawn||(this.pilot.hp=100,this.shield=100,this.lastHurt=this.time)):this.time-this.lastHurt>4.5&&(this.shield=Math.min(100,this.shield+e*8));for(const o of this.wings)(this.time>=o.retask||o.lead?.death)&&this.task(o);for(const o of this.craft)this.move(o,e);this.resolveSpacing?.(),this.barrage(),this.select(r),n&&!this.respawn&&this.time>=this.next&&this.release(r);for(const o of this.pulses)o.live&&this.travel(o,e);for(const o of this.blasts)o.live&&(o.age+=e,o.p.addScaledVector(o.velocity,e),o.age>=o.ttl&&(o.live=!1))}}const oe=X.clamp,le=(t,e)=>1-Math.exp(-t*e),Wa=new N().setFromEuler(new Jt(.274,-.455,.035,"YXZ")),eo=new N,d0=new N,Ze=w(),ke=w(),ut=w(),de=w(),Ha=314,Oa=586,wi=964,Ba=1048;function zo(t,e,n){return e.throttleAxis&&(t.lever=oe(t.lever+e.thrust*n*.86,0,1)),e.brake&&(t.lever=0),t.jet=!!(e.throttleAxis&&t.air>.146),t.airbrake=!!(t.jet&&(e.drift||e.brake)),t.drifting=!!(!t.jet&&e.drift&&!e.brake),e.throttleAxis&&t.assist?t.lever:e.thrust}function Ao(t,e,n,r,o){const a=Math.sin(n),s=Math.cos(n),i=(a*.98*X.smoothstep(r,60,290)+e.yaw*.185)*o,c=e.yaw*1.31-n;return t.set(e.pitch*1.46*o+a*i,s*i-e.x*.43*o,e.roll?e.roll*2.56:oe(Math.atan2(Math.sin(c),Math.cos(c))*5.9,-3.4,3.4))}function u0(t,e,n,r,o,a=!1){const s=Math.min(r*.43,o*.413),i=Math.hypot(e,n),c=Math.max(0,(i/s-.066)/.934),f=(a?.74*Math.tanh(c*(.39+.35*c)/.74):Math.min(1,c*(.39+.61*c)))/Math.max(.001,i);t.dx=e*f,t.dy=n*f}class Mi{constructor(e){this.world=e,this.up=w(),this.position=w(),this.orientation=new N,this.velocity=w(),this.spin=w(),this.vector=w(),this.angular=w(),this.reset()}reset(){this.assist=!0,this.bank=0,this.battle=!1,this.defense=!1,this.minClearance=22,this.lifting=!1,this.position.set(0,-6.04,0),this.orientation.copy(Wa),this.velocity.setScalar(0),this.spin.setScalar(0),this.boost=0,this.throttle=this.lever=0,this.jet=this.airbrake=this.drifting=!1,this.jolt=this.kick=0,this.angular.setScalar(0),this.vector.setScalar(0),this.departed=!1,this.travel=this.range=this.air=this.heat=this.drag=this.downrate=this.routeTime=0,this.altitude=this.elevation=this.clearance=0,this.guided=!1,this.lens=0,this.ev=0,this.light=null,this.climate=[1,1,0,0],this.world?.survey(this)}step(e,n,r){this.world&&(n=this.world.drive(this,n,e));const{position:o,orientation:a,velocity:s,spin:i}=this,{pitch:c,yaw:l,roll:f,brake:u}=n,d=zo(this,n,e),p=this.jet?0:n.x,g=this.jet?0:n.y,h=n.boost&&!this.drifting&&!this.airbrake,m=this.guided?1:2;(p||g||d||c||l||f||h)&&(this.departed=!0,this.lens&&(p||g||d||h)&&(this.lifting=!0)),this.lifting&&(this.minClearance=Math.min(22,this.minClearance+e*20)),this.jolt*=Math.exp(-5*e);const y=h&&!u?1:0;this.kick=Math.max(0,this.kick*Math.exp(-5.6*e)+Math.max(0,y-this.boost)*e*15),this.boost+=(y-this.boost)*le(y?7.1:4.8,e);const v=1/(1+Math.max(0,s.length()/m-445)*49e-5);Ze.set(c*1.028*v,l*1.01*v,f*1.81*Math.sqrt(v));const x=n.coordinated&&this.assist&&!this.guided&&(!this.lens||this.lifting);if(x){const V=X.smoothstep(this.air,.009,.37);ut.copy(this.up).applyQuaternion(d0.copy(a).invert());const T=V*X.smoothstep(Math.hypot(ut.x,ut.y),.12,.52),k=Math.atan2(ut.x,ut.y)-this.bank,A=this.bank+T*Math.atan2(Math.sin(k),Math.cos(k));!f&&T>0&&(this.bank=Math.atan2(Math.sin(A),Math.cos(A)));const R=(this.battle?1.45:1.1)*v*(1-.32*V),j=c*R+T*(1-X.smoothstep(Math.abs(c),0,.21))*oe(ut.z*1.16,-.57,.57),U=l*R,P=oe(l*(1.57-.58*V)-p*(.47-.16*V),-1.49,1.49)-A,I=f?f*2.18:oe(Math.atan2(Math.sin(P),Math.cos(P))*4.56,-2.86,2.86);Ze.set(Math.cos(this.bank)*j+Math.sin(this.bank)*U,Math.cos(this.bank)*U-Math.sin(this.bank)*j,I),this.jet&&Ao(Ze,n,A,s.length(),v)}this.angular.subVectors(Ze,i).clampScalar(-1,1),i.lerp(Ze,le(u?13:8.85,e)),x&&!f?this.bank=oe(this.bank+i.z*e,-Math.PI,Math.PI):this.bank=0;const M=i.length();if(M>1e-5&&(eo.setFromAxisAngle(Ze.copy(i).divideScalar(M),M*e),a.multiply(eo).normalize()),x){const V=Math.cos(i.z*e),T=Math.sin(i.z*e);i.set(V*i.x+T*i.y,V*i.y-T*i.x,i.z)}const S=h?1:this.airbrake?Math.min(d,.32):d,b=this.guided?157:this.battle?Oa:Ha;if(d0.copy(a).invert(),ke.copy(s).applyQuaternion(d0),de.set(p,g,-S).clampLength(0,1),u)de.copy(ke).multiplyScalar(-4.25).clampLength(0,179*m);else if(this.drifting)de.setScalar(0);else if(this.assist||this.guided){const V=this.battle?113+Math.min(490,1.29*Math.abs(ke.z)):m*65+Math.min(m*430,(this.guided?.62:1.07)*Math.abs(ke.z)),T=this.guided?0:e,k=2.24,A=(p*68-ke.x-i.y*ke.z*T)*k+i.y*ke.z,R=(g*68-ke.y+i.x*ke.z*T)*k-i.x*ke.z,j=Math.min(1,V/Math.max(.001,Math.hypot(A,R)));de.x=A*j,de.y=R*j,de.z=oe((de.z*(S<0?92:b+(482*m-b+(this.guided?5480:4998)*this.travel)*this.boost)-ke.z)*1.28,-m*((this.battle?149:76)+115*this.boost+74*this.kick),m*(this.battle?131:76)+154*this.travel)}else de.x*=48,de.y*=48,de.z*=m*(61+125*this.boost+54*this.kick);this.vector.lerp(Ze.set(de.x/57,de.y/57,de.z/180).clampScalar(-1,1),le(13,e));const L=this.drifting?0:oe(-de.z/(103*m)+Math.max(0,-ke.z)*.00182,0,1.24);this.throttle+=(L-this.throttle)*le(L>this.throttle?9.4:5.4,e),s.addScaledVector(de.applyQuaternion(a),e),this.world?.atmosphere(this,e);const E=this.guided?524+5610*this.travel:Ba+5086*this.travel;s.lengthSq()>E*E&&s.setLength(E),s.lengthSq()<1e-4&&s.setScalar(0),o.addScaledVector(s,e),this.range<2e4&&r?.(this),this.world?.contact(this)}}function Si(t,e,n){const r=new Set,o={pitch:0,yaw:0,roll:0,x:0,y:0,thrust:0,brake:!1,boost:!1},a={yaw:0,pitch:0,zoom:1,drag:!1,orbit:!1,dx:0,dy:0,pointer:null},s=new Wt,i=new Wt;function c(){const{x:b,y:L}=i;a.pointer=b<0||L<0||b>=innerWidth||L>=innerHeight?null:s.set(2*b/innerWidth-1,1-2*L/innerHeight)}function l(b){if(b.pointerType==="touch"){a.pointer=null;return}i.set(b.clientX,b.clientY),c()}window.addEventListener("resize",()=>{a.pointer&&c()});const f=new Wt;let u=0,d=0;const p=new Wt;let g=!1;const h=b=>Number(r.has(b)),m=()=>{r.clear(),g=!1,u=d=0,Object.assign(a,{drag:!1,orbit:!1,dx:0,dy:0})},y={Enter:"battle",KeyT:"descent",Digit0:"cargo",Digit1:"dock",Digit2:"fire",Digit3:"mountains",Digit4:"soundings",BracketLeft:"dim",BracketRight:"bright",Comma:"previousView",Period:"nextView",Digit7:"lab",Digit8:"summit",Digit9:"clouds",Digit5:"inlet",Digit6:"dawn",KeyV:"survey",KeyC:"camera",KeyB:"consoles",KeyU:"wrist",KeyN:"trees",KeyJ:"worksite",KeyK:"weather",KeyL:"light",KeyI:"wing",KeyO:"crew",KeyY:"formation",KeyR:"reset",KeyF:"regroup",KeyZ:"assist",KeyH:"hud",KeyP:"pause",KeyM:"sound",KeyG:"fullscreen",Tab:"help",Slash:"help",Escape:"escape"};window.addEventListener("keydown",b=>{b.ctrlKey||b.metaKey||b.altKey||b.target.tagName==="BUTTON"&&["Space","Enter"].includes(b.code)||((y[b.code]||b.code.startsWith("Arrow")||["Space","PageUp","PageDown"].includes(b.code))&&b.preventDefault(),!b.repeat&&(r.add(b.code),(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyX","PageUp","PageDown","Space","ShiftLeft","ShiftRight"].includes(b.code)||b.code.startsWith("Arrow"))&&e("takeover"),y[b.code]&&e(y[b.code])))}),window.addEventListener("keyup",b=>r.delete(b.code)),window.addEventListener("blur",()=>{a.pointer=null,m()}),t.addEventListener("contextmenu",b=>b.preventDefault());const v=()=>{a.dx=a.dy=0};t.addEventListener("pointerleave",()=>{a.drag||(a.pointer=null,v())}),t.addEventListener("pointerenter",b=>{l(b),g=!!b.relatedTarget?.closest?.("button,#panel"),g&&(p.set(b.clientX,b.clientY),v())}),t.addEventListener("pointerdown",b=>{!b.isPrimary&&b.pointerType!=="touch"||(g=!1,t.setPointerCapture(b.pointerId),l(b),a.orbit=b.button!==0||b.altKey,a.orbit||(e("takeover"),b.pointerType!=="touch"&&(u0(a,b.clientX-innerWidth*.5,b.clientY-innerHeight*.5,innerWidth,innerHeight,n.battle),r.add("Primary"))),a.orbit&&v(),a.drag=!0,f.set(b.clientX,b.clientY))}),t.addEventListener("pointermove",b=>{if(!a.drag&&b.pointerType==="touch"||a.drag&&!t.hasPointerCapture(b.pointerId))return;l(b);const L=b.clientX-f.x,E=b.clientY-f.y;if(a.orbit)a.yaw-=L*.0062,a.pitch=oe(a.pitch-E*.0062,-1.48,1.48),f.set(b.clientX,b.clientY);else if(b.pointerType==="touch")a.dx=oe(L/134,-1,1),a.dy=oe(E/134,-1,1);else{const V=b.clientX-innerWidth*.5,T=b.clientY-innerHeight*.5;if(g){const k=Math.hypot(b.clientX-p.x,b.clientY-p.y);if(k<64){const A=X.smoothstep(k,7,64);u0(a,V*A,T*A,innerWidth,innerHeight,n.battle);return}}g=!1,u0(a,V,T,innerWidth,innerHeight,n.battle)}}),t.addEventListener("pointerup",()=>r.delete("Primary")),t.addEventListener("pointercancel",()=>{r.delete("Primary"),a.pointer=null,v()}),t.addEventListener("lostpointercapture",b=>{r.delete("Primary"),(a.orbit||b.pointerType==="touch")&&v(),a.drag=a.orbit=!1}),t.addEventListener("wheel",b=>{b.preventDefault(),a.zoom=oe(a.zoom*Math.exp(b.deltaY*(a.zoom<.64?.00149:72e-5)),a.minZoom??(a.inspection?.035:.64),1.75)},{passive:!1});const x=document.querySelector("#pad"),M=b=>{const L=x.getBoundingClientRect();u=oe((b.clientX-L.left-L.width/2)/37,-1,1),d=oe((L.top+L.height/2-b.clientY)/37,-1,1),x.firstElementChild.style.transform="translate("+u*33+"px,"+-d*33+"px)"};x.addEventListener("pointerdown",b=>{e("takeover"),x.setPointerCapture(b.pointerId),M(b)}),x.addEventListener("pointermove",b=>{x.hasPointerCapture(b.pointerId)&&M(b)}),x.addEventListener("lostpointercapture",()=>{u=d=0,x.firstElementChild.style.transform="none"});for(const b of document.querySelectorAll("[data-hold]"))b.addEventListener("pointerdown",L=>{e("takeover"),b.setPointerCapture(L.pointerId),r.add(b.dataset.hold)}),b.addEventListener("lostpointercapture",()=>r.delete(b.dataset.hold));function S(b){const L=o;return L.pointer=a.orbit?null:a.pointer,L.coordinated=!0,L.firing=!!h("Primary"),L.throttleAxis=!0,L.x=h("KeyE")-h("KeyQ"),L.y=h("PageUp")-h("PageDown"),L.thrust=d||h("KeyW")-h("KeyS"),L.roll=-u||h("KeyA")-h("KeyD"),L.mouse=!(h("ArrowUp")||h("ArrowDown")||h("ArrowLeft")||h("ArrowRight")),L.pitch=h("ArrowUp")-h("ArrowDown")||-a.dy,L.yaw=h("ArrowLeft")-h("ArrowRight")||-a.dx,L.drift=!!(h("ShiftLeft")||h("ShiftRight")),L.boost=!!h("Space")&&!L.drift,L.brake=!!h("KeyX"),a.orbit||(a.yaw=Math.atan2(Math.sin(a.yaw),Math.cos(a.yaw))*Math.exp(-5*b),a.pitch*=Math.exp(-5*b)),L}return{read:S,look:a,reset:m,neutral:v}}const{lerp:st,smoothstep:Be}=X,Ot=t=>Math.atan2(Math.sin(t),Math.cos(t)),kt=w(),Na=w(),Je=w(),p0=w(),to=w(),et=w(),_a=new N,oo=new N,To=.93;function Qa(t){const e=Be(t,3200,16800)*(1-Be(t,28400,39900));return(st(536,1350,Be(t,450,5100))+e*3020)*st(1.49,1.65,Be(t,8400,17400))}function Zt(t){return Qa(t)*To}function Ka(t){return 1.54/(1+Math.max(0,t-1020)*61e-5)}function Ya(t,e,n,r=Zt(t.altitude),o=1/To){const{orientation:a,velocity:s,spin:i}=t,c=Be(t.air,.052,.24),l=zo(t,n,e),f=t.jet,u=Number(n.boost&&!t.airbrake&&!t.drifting&&!n.brake);t.jolt*=Math.exp(-5*e),t.kick=t.kick*Math.exp(-5.6*e)+Math.max(0,u-t.boost)*e*15,t.boost+=(u-t.boost)*le(u?8:6,e);const d=s.length(),p=Ka(d),g=p/1.54,{yaw:h,pitch:m,roll:y,x:v,y:x}=n;kt.copy(t.up).applyQuaternion(oo.copy(a).invert());const M=c*Be(Math.hypot(kt.x,kt.y),.1,.42),S=Ot(t.bank+M*Ot(Math.atan2(kt.x,kt.y)-t.bank)),b=Math.cos(S),L=Math.sin(S),E=oe(h*(n.mouse?1.08:1.31)-v*.26,-1.35,1.35),V=y?y*3.15:oe(Ot(E-S)*5.9,-3.4,3.4),T=t.drifting?2.33*g:p,k=Be(d,60,290);Je.set((b*m+L*h)*T,(b*h-L*m)*T,V).lerp(Ao(Na,n,S,d,g),c),t.angular.subVectors(Je,i).clampScalar(-1,1);const A=st(12.8,8.65,c);if(n.mouse){const H=Math.hypot(h,m),Q=1-Be(H,.01,.15),je=le(st(A-4.7*Be(H,.16,.66)*(1-.72*c),22,Q),e);i.x+=(Je.x-i.x)*je,i.y+=(Je.y-i.y)*je;const we=y?Je.z:oe(Je.z,-2.32,2.32);i.z+=(we-i.z)*le(y?A:10.35,e)}else i.lerp(Je,le(A,e));const R=i.length();R>1e-6&&a.multiply(_a.setFromAxisAngle(to.copy(i).divideScalar(R),R*e)).normalize(),t.bank=y&&!f?0:Ot(S+i.z*e);const j=i.z*e*(1-c);i.set(Math.cos(j)*i.x+Math.sin(j)*i.y,Math.cos(j)*i.y-Math.sin(j)*i.x,i.z);const U=st(l,o,t.boost),ne=n.brake?0:t.airbrake?Math.min(.37,l)*r:r*U;if(!t.drifting){const H=n.brake?4.35:t.airbrake?2.2:u?3.48:d>ne?2.78:2.21;et.set((1-c)*v*128,(1-c)*x*128,-ne).applyQuaternion(a);const Q=st(d,et.length(),le(H,e));et.lengthSq()===0&&et.copy(s),et.setLength(Q),s.lerp(et,le(st(10.8,6.7,c),e)),s.dot(et)>0&&s.lengthSq()>.36*Q*Q&&s.setLength(Q),f&&s.addScaledVector(t.up,-12.1*(1-k)*e),!f&&s.length()<.05&&ne===0&&s.setScalar(0)}t.position.addScaledVector(s,e),t.world.contact(t);const P=s.length();t.drag=Math.max(0,(d-P)/e);const I=Math.min(1,Math.sqrt(t.air)*(P/4110)**3*4.2);t.heat+=(I-t.heat)*le(I>t.heat?1.65:.65,e);const _=t.drifting||t.airbrake?0:oe(.94*U+(P-d)/(e*1350),0,1.24);t.throttle+=(_-t.throttle)*le(8,e),p0.copy(s).applyQuaternion(oo.copy(a).invert()),t.vector.lerp(to.set(p0.x/165,p0.y/145,(d-P)/(e*570)).clampScalar(-1,1),le(9,e))}function Ga(){const t=document.querySelector("#scope"),e=t.getContext("2d"),n=w(),r=w(),o=[];return(a,s,i)=>{if(t.hidden=!a,!a||t.parentElement.hidden)return;const c=innerWidth,l=innerHeight,f=Math.min(1.6,devicePixelRatio);(t.width!==Math.round(c*f)||t.height!==Math.round(l*f))&&(t.width=Math.round(c*f),t.height=Math.round(l*f)),e.setTransform(f,0,0,f,0,0),e.clearRect(0,0,c,l);const u=v=>{n.copy(v).applyMatrix4(s.matrixWorld).applyMatrix4(i.matrixWorldInverse);const x=n.z<-.2;return n.applyMatrix4(i.projectionMatrix),n.set((n.x+1)*c*.5,(1-n.y)*l*.5,n.z),x},d=a.stage!=null,p=a.pilot;if(a.damage>0){const v=e.createRadialGradient(c*.5,l*.5,0,c*.5,l*.5,c*.55);v.addColorStop(0,"#ec431000"),v.addColorStop(1,"rgba(255,68,15,"+a.damage*.52+")"),e.fillStyle=v,e.fillRect(0,0,c,l)}e.lineWidth=1.31,e.font="600 11px SFMono-Regular, Menlo, monospace",e.textAlign="center",e.shadowColor="#000b",e.shadowBlur=3,o.length=0;for(const v of a.craft)!v.side||v.death||v.waiting||(v.range=p.p.distanceTo(v.p),v.range<1680&&u(v.p)&&n.x>21&&n.x<c-21&&n.y>52&&n.y<l-68&&(v.x=n.x,v.y=n.y,o.push(v)));o.sort((v,x)=>v===a.target?-1:x===a.target?1:v.range-x.range);for(let v=0;v<Math.min(o.length,3);v++){const x=o[v],M=x.x,S=x.y,b=Math.min(42,Math.max(10,l*9/(25+x.range)));e.beginPath(),x===a.target?(e.strokeStyle=e.fillStyle=a.hit>0?"#fff5ca":"#ffac74",e.moveTo(M,S-b),e.lineTo(M+b,S),e.lineTo(M,S+b),e.lineTo(M-b,S),e.closePath(),e.fillText(Math.round(x.range)+" M",M,S+b+14)):(e.strokeStyle="#ff8a6abf",e.moveTo(M-4,S-b-4),e.lineTo(M,S-b),e.lineTo(M+4,S-b-4)),e.stroke()}if(d){const v=a,x=c<820,M=x?18:Math.max(26,Math.round(c*.026)),S=x?131:101,b=v.stage===0,L=v.stage===1,E=A=>A.filter(R=>R.death).length,V=b?"Break the orbital screen":L?"Dive toward the harbor":v.end?"All relays offline":"Disable the coastal grid",T=b?"LANTERNS   "+E(v.relays)+" / 2     FIGHTERS   "+Math.min(v.intercepts,16)+" / 16":L?v.transfer>.6?"TRANSFER DRIVE ENGAGED":"ALIGN TO ENGAGE TRANSFER DRIVE":"RELAYS   "+E(v.nodes)+" / 3";e.textAlign="left",e.fillStyle="#bbebff",e.fillRect(M,S-10,2,32),e.fillStyle="#f4f7ff",e.font="600 "+(x?12:14)+"px system-ui",e.fillText(V,M+12,S+1),e.font="600 "+(x?9:10)+"px Menlo, monospace",e.fillStyle="#caebfa",e.fillText(T,M+12,S+18);const k=v.target;if(k&&!k.death){const A=c/2,R=l-(x?152:73);e.fillStyle="#ffd6a7",e.textAlign="center",e.fillText(k.name.toUpperCase()+"   "+Math.ceil(k.hp/k.maxHp*100)+"%",A,R-8),e.fillStyle="#060c12c7",e.fillRect(A-54,R,108,3),e.fillStyle=v.hit>0?"#fffce7":"#ffaf72",e.fillRect(A-54,R,108*k.hp/k.maxHp,3)}e.textAlign="center",e.font="600 11px Menlo, monospace"}const g=u(a.marker);if(!d||!(a.end||a.inBay||a.respawn))if(g&&n.x>36&&n.x<c-36&&n.y>61&&n.y<l-70){const v=n.x,x=n.y;if(d){const M=p.p.distanceTo(a.marker),S=M>1e3?(M/1e3).toFixed(1)+" KM":Math.round(M)+" M";e.fillStyle="#c2f2ff",e.fillText((a.priority?.name.toUpperCase()??"HARBOR")+"   "+S,v,x-21)}e.strokeStyle="#9de7f5db",e.lineWidth=1.65,e.beginPath();for(const M of[-1,1])e.moveTo(v+21*M,x-6),e.lineTo(v+14*M,x),e.lineTo(v+21*M,x+6);e.stroke()}else{r.copy(a.marker).applyMatrix4(s.matrixWorld).applyMatrix4(i.matrixWorldInverse);const v=Math.atan2(-r.y,r.x);e.save(),e.translate(c*.5+Math.cos(v)*Math.min(l*.46,c*.39),l*.5+Math.sin(v)*l*.32),e.rotate(v),e.strokeStyle="#acecfd",e.lineWidth=2.2,e.beginPath();for(let x=0;x<2;x++)e.moveTo(-9+x*8,-7),e.lineTo(-1+x*8,0),e.lineTo(-9+x*8,7);e.stroke(),e.restore()}const h=a.respawn?(d?"HANGAR RESPAWN   ":"RELAUNCH  ")+Math.ceil(a.respawn):a.pullUp?"PULL UP":a.time-a.lastKill<.89?d?"TARGET DESTROYED":"INTERCEPT  +1":"";h&&(e.fillStyle="#ffe6b7",e.fillText(h,c/2,l*.18));const m=c<700?87:34,y=c/2-94;e.textAlign="left",e.fillStyle="#deedf7",e.fillText("SHD",y,m+1),e.fillText("HULL",y,m+17);for(const[v,x]of[a.shield,p.hp].entries())e.fillStyle="#111922c0",e.fillRect(y+35,m-5+v*16,87,4),e.fillStyle=v===1?"#eee1c9":"#93d7f3",e.fillRect(y+35,m-5+v*16,x*.87,4);e.fillStyle="#f8e6c2",e.fillText("KILLS  "+String(a.eliminations).padStart(2,"0"),y+136,m+10)}}const Lo=[[-31351,114938,65257],[-9880,13600,2160],[-9480,11650,1305],[-9220,10250,670],[-8960,9300,313],[-8740,8510,151],[-8490,7770,121],[-7340,7410,124],[-6040,7040,139],[-4800,6410,108],[-4150,5500,87],[-3340,4800,103],[-2120,4160,152],[-1550,3260,110],[-1420,2070,81],[-930,1120,96],[-515,220,109],[-620,-890,133],[-1580,-1690,124],[-2830,-2500,158],[-3660,-3150,194],[-4560,-3780,176],[-5650,-4510,180],[-6010,-5460,260],[-6520,-6110,465],[-7650,-7110,1040],[-9030,-8620,2080],[-12300,-11400,5150],[-17200,-16100,8950]],Ro=[...Lo[0],0,0,0,0,-.21,2.4071,-.1107,.93,1.13,-.28];Ro[1]+=at;const $a=6400,{clamp:Xa,lerp:m0,smoothstep:Za}=X;function Bt(){return{p:w(),right:w(),up:w(),forward:w(),h:0}}function Ja(t){const e=Lo.map(([T,k,A])=>go(T,k+at,A)),n=e[0],r=e[1];e.splice(1,0,...[.13,.35,.6,.78,.91,.955,.976].map(T=>w().lerpVectors(n,r,T)));const o=new N().setFromRotationMatrix(new $().lookAt(n,r,w().subVectors(n,Lt))),a=n.clone().addScaledVector(w(0,0,-1).applyQuaternion(o),$a),s=(T,k,A)=>w(T,k,A).applyQuaternion(o).add(a),i=s(-4400,-500,17800),c=new I0(e.at(-1),s(38300,40100,-151500),s(61200,60600,-144900),s(64300,33300,-122500)),l=new I0(c.v3,c.v3.clone().lerp(c.v2,-1),s(54e3,1100,-68e3),s(46e3,19500,-32200));e.push(...c.getPoints(14).slice(1),...l.getPoints(13).slice(1),s(36500,17200,3500),s(32e3,13e3,23e3),s(24e3,7900,33e3),s(11200,3800,37e3),s(3e3,1e3,32e3),s(0,0,25500),s(0,0,15600));const f=new ro(e,!0);f.arcLengthDivisions=16384;const u=f.getLength(),d=Math.ceil(u/10),p=u/d,g=o.clone().invert(),h=f.getSpacedPoints(d),m=h.map(T=>T.distanceTo(Lt)-Ne),y=w().subVectors(Lt,a).applyQuaternion(g);for(const T of h)T.sub(a).applyQuaternion(g);const v=h.map((T,k)=>w().subVectors(h[Math.min(k+6,d)],h[Math.max(k-6,0)]).normalize()),x=w(),M=w(),S=F0(),b=[-1,1].map(T=>{const k=new Float32Array(d+1).fill(680);if(!t)return k;for(let A=0;A<=d;A++)if(!(m[A]>1600)){M.crossVectors(v[A],x.subVectors(h[A],y)).normalize();for(let R=116;R<=668;R+=12)if(x.copy(h[A]).addScaledVector(M,T*R).applyQuaternion(o).add(a),C0(x,S),S.height-Math.max(0,vo(t,S.x,S.y))<76){k[A]=Math.max(60,R-47);break}}for(let A=d;A>0;A--)k[A-1]=Math.min(k[A-1],k[A]+2.1);for(let A=0;A<d;A++)k[A+1]=Math.min(k[A+1],k[A]+1.6);return k});function L(T,k){const A=Xa(T%u/p,0,d),R=Math.min(d-1,Math.floor(A)),j=A-R;return k.h=m0(m[R],m[R+1],j),k.port=m0(b[0][R],b[0][R+1],j),k.starboard=m0(b[1][R],b[1][R+1],j),k.p.lerpVectors(h[R],h[R+1],j),k.forward.lerpVectors(v[R],v[R+1],j).normalize(),k.up.subVectors(k.p,y),k.right.crossVectors(k.forward,k.up).normalize(),k.up.crossVectors(k.right,k.forward),k}function E(T,k){return Zt(k)}const V=h.findIndex((T,k)=>k>0&&m[k]>1760&&m[k-1]<=1760)*p;return{rotation:o,inverse:g,origin:a,sample:L,speed:E,exit:V,finish:u,length:u,base:y,yard:i}}function ei(){const t=So();for(const n of t){const r=Math.hypot(n.p.x,n.p.y),o=408+n.radius+Za(-n.p.z,5800,10800)*470;r<o&&(n.p.x*=o/r,n.p.y*=o/r),n.p.z>2700&&(n.p.z=2700-(n.p.z-2700)*.76),n.transform.setPosition(n.p),n.inv.copy(n.transform).invert()}function e(n,r,o,a,s,i,c,l){const f=t[n];f.p.set(r,o,a),f.q.setFromEuler(new Jt(i,s,c,"YXZ")),f.radius*=l/f.scale,f.scale=l,f.transform.compose(f.p,f.q,w().setScalar(l)),f.inv.copy(f.transform).invert()}return e(0,447,-420,1480,-.1,-.022,.115,2.4),e(7,-735,538,-210,-.074,-.21,.23,1.76),e(1,1191,-228,-1660,1.85,.16,.26,1.42),e(3,-956,112,-2160,2.95,.1,-.53,1.46),e(4,-107,-602,-3630,.454,-.106,.054,2.1),e(18,1350,1330,1110,.52,.305,-.291,1.03),e(55,2635,1140,1350,-2.13,.14,-.39,.96),t}const{sin:K,cos:zt}=Math,{lerp:tt,smoothstep:Ee,clamp:At}=X,G=w(),g0=w(),ao=w(),v0=w(),io=w(),b0=w(),x0=new $,no=new N,ti=new N,oi=w(0,0,-1),so=48;class ai extends Ua{constructor(e,n,r,o){super(n,o,!1),this.route=e,this.data=r.world.data,this.ground=F0(),this.column=e.sample(0,Bt()),this.pace=Zt(this.column.h),this.marker=e.sample(925,Bt()).p,this.preview=Bt(),this.offset=0,this.distance=0,this.lap=0,this.open=0,this.join(r),this.inheritMotion=!0,this.lead=632+77*K(1.17),this.point=Bt(),this.rng=ye(958142),this.enemies=so*2,this.phase="ORBITAL PURSUIT",this.complete=!1,this.split=0;for(let a=0;a<5;a++){const s=+(a<2),i=s?so:a===2?6:10;for(let c=0;c<i;c++){const l=this.rng(0,ge),f=(c+this.rng(-.34,.34))/i,u={id:this.craft.length,group:a,side:s,slot:c,rank:f,phase:l,hp:3,death:0,p:w(),velocity:w(),q:new N,bank:0,dev:w(),dv:w(),avoid:w(),stream:w(),last:w(),sight:w(),depth:0,next:this.rng(.18,s?22:3.8),r:this.rng(.5,1.15)};this.craft.push(u),this.form(u,0),u.p.copy(u.stream),u.velocity.copy(this.point.forward).multiplyScalar(this.pace),u.q.setFromRotationMatrix(x0.lookAt(G.setScalar(0),u.velocity,this.point.up))}}for(let a=0;a<14;a++){const s=n[a],i=this.burst(G.set(this.rng(-100,100),54,this.rng(-212,180)).applyMatrix4(s.transform),this.rng(39,124));i.age=this.rng(.1,1.44)}for(let a=0;a<5;a++)this.resolveSpacing();this.select()}join(e){const{p:n,forward:r,up:o}=this.column;this.pilot.p.copy(n),this.pilot.velocity.copy(r).multiplyScalar(this.pace),this.pilot.q.setFromRotationMatrix(x0.lookAt(G.setScalar(0),r,o)),e.orientation.multiplyQuaternions(this.route.rotation,this.pilot.q),e.spin.setScalar(0),e.vector.setScalar(0),e.boost=e.kick=e.bank=0,e.drifting=e.airbrake=!1,e.lever=1,e.throttle=.9,this.toWorld(e),this.offset=0}toWorld(e){e.position.copy(this.pilot.p).applyQuaternion(this.route.rotation).add(this.route.origin),e.velocity.copy(this.pilot.velocity).applyQuaternion(this.route.rotation),e.world.survey(e)}form(e,n){const{rank:r,group:o,slot:a,phase:s}=e,i=this.high??1,c=.62+.38*i;let l,f,u;if(e.side){const M=o===0?-1:1,S=this.open*(.49+.51*i),b=n-3.65*r,L=b*.51+o*.59,E=(a%4-1.5)/1.5,V=a*2.39996+o*1.1+b*.41+K(b*.26+r*4),T=(.72+.28*K(r*Math.PI))*e.r,k=this.lead+M*(48+i*42)*K(.32*n+.88),A=Math.min(k-104,319+i*109);u=k+(1-2*r)*A+19*K(s+b),u+=(1-r)*(265+S*1520)+41*S*K(s+b*.35);const R=tt(.46,1.19,Ee(u,65,705)),j=K(L+.14)*102+K(5.7*r-.67*b)*56,U=M*(158+78*zt(b*.62+o*.57)+this.split*235),ne=131*zt(V)*T+E*73+29*K(7*r+b*.53);l=R*(U*(1+S*.93)+j+ne*(1+S*1.94)),f=R*(M*(73*K(b*.62+.97)+24)+42*K(L*1.36+2.4*r)+100*K(V)*T+34*K(s+.47*b)+this.split*M*97),f=f*(1+1.81*S)+R*(1-i)*(147+77*K(V*.67+s))}else if(o===2){const M=a%2?1:-1,S=Math.floor(a/2),b=Ee(K(n*.43+a*1.78-1),.28,1)*Ee(n,1,6);l=M*(26+S*27+9*K(n*.81+S)+b*58),f=(S===2?-16:6)+K(n*.93+a*2.1)*7+b*27,u=20+S*49+9*K(n*.78+a*.35)+b*140}else{const M=o===3?-1:1,S=n-1.85*r+.6*o,b=1-Ee(n,1,9);l=c*M*(134+70*zt(S*.55)+48*K(4*r+S)+b*(220+120*r)+20*zt(s+S)),f=c*(M*(68*zt(S*.74)+88*b)+28*K(s+S*.68)+26),u=130+this.lead*.37-240*r+65*K(S*.67)+b*114}const d=this.route.sample(this.distance+u,this.point),p=Ee(d.h,140,600),g=this.open,h=tt(238,350,p)+g*tt(226,509,p),m=tt(Math.min(81,d.h-65),241+g*432,p);f=f<0?m*Math.tanh(f/m):h*Math.tanh(f/h);const y=l<0?d.port:d.starboard,v=tt(400,y+i*750,g),x=v*.73;Math.abs(l)>x&&(l=Math.sign(l)*(x+Math.tanh((Math.abs(l)-x)/(v-x))*(v-x))),e.stream.copy(d.p).addScaledVector(d.right,l).addScaledVector(d.up,f)}separate(e){const n=e.avoid.setScalar(0);for(const o of this.craft){if(e===o||o.death)continue;const a=e.p.distanceToSquared(o.p);if(e.depth>o.depth&&(e.side||!o.side)){const i=e.sight.distanceToSquared(o.sight);if(i<.095*.095){const c=Math.sqrt(i),l=At(33/Math.max(100,o.depth),.042,.095);c<l&&n.addScaledVector(G.subVectors(e.sight,o.sight),260*(1-c/l)/Math.max(.004,c))}}if(a>6724)continue;const s=Math.max(.01,Math.sqrt(a));if(s<54){G.subVectors(e.p,o.p).divideScalar(s);const i=At(ao.subVectors(o.velocity,e.velocity).dot(G),0,138);n.addScaledVector(G,(54-s)*(8.1+.163*i))}e.group===o.group&&(n.addScaledVector(G.subVectors(o.dv,e.dv),.33),n.addScaledVector(G.subVectors(o.dev,e.dev),.41))}const r=e.p.distanceTo(this.pilot.p);r<28&&n.addScaledVector(G.subVectors(e.p,this.pilot.p),460/Math.max(r,.1)-460/28),n.clampLength(0,412)}move(e,n){if(e.death)return;(this.tick+e.id)%5===0&&this.separate(e),this.form(e,this.time);const r=this.point;if(e.dv.addScaledVector(e.avoid,n).addScaledVector(e.dev,-5.5*n).multiplyScalar(Math.exp(-5.65*n)),e.dev.addScaledVector(e.dv,n).clampLength(0,32),io.copy(e.p),e.p.copy(e.stream).add(e.dev),r.h<4e3){const s=C0(G.copy(e.p).applyQuaternion(this.route.rotation).add(this.route.origin),this.ground),i=vo(this.data,s.x,s.y),c=s.height-Math.max(0,i)-tt(29,51,Ee(i,-6,14));c<40&&e.p.addScaledVector(G.subVectors(e.p,this.route.base).normalize(),c<=-40?-c:(40-c)**2/160)}e.last.copy(e.velocity),e.velocity.subVectors(e.p,io).divideScalar(n),v0.copy(e.velocity).addScaledVector(r.forward,Math.max(0,165-this.pace)).normalize();const o=G.subVectors(e.velocity,e.last).dot(r.right)/n,a=At(.008*o+.16*K(1.72*this.time+e.phase),-1.26,1.26);e.bank+=(a-e.bank)*le(4.6,n),no.setFromRotationMatrix(x0.lookAt(G.setScalar(0),v0,r.up)).multiply(ti.setFromAxisAngle(oi,e.bank)),e.q.slerp(no,le(8.6,n)),this.time>e.next&&this.volley(e)}resolveSpacing(){for(const e of this.craft)if(!e.death)for(let n=-1;n<e.id;n++){const r=n<0?this.pilot:this.craft[n];if(r.death)continue;const o=e.p.distanceToSquared(r.p);if(o>=289)continue;const a=Math.sqrt(o);G.subVectors(e.p,r.p).multiplyScalar((17-a)/Math.max(.01,a*(n<0?1:2))),e.p.add(G),e.dev.add(G),n>=0&&(r.p.sub(G),r.dev.sub(G))}}volley(e){if(e.next=this.time+(e.side?this.rng(17,31):this.rng(1.26,3.2)),e.side&&e.rank<.53)return;let n=null,r=1e6;if(e.side&&this.rng()<.24&&e.depth<1450)n=this.pilot;else for(const s of this.craft){if(e.side===s.side||s.death)continue;g0.subVectors(s.p,e.p);const i=g0.length();if(i<50||i>1350)continue;const c=g0.dot(v0)/i;if(!e.side&&c<.68)continue;const l=(i+(1-c)*390)*this.rng(.56,1.5);l<r&&(n=s,r=l)}if(!n)return;const o=e.p.distanceTo(n.p),a=e.side?22:27;b0.copy(n.p).addScaledVector(ao.subVectors(n.velocity,e.velocity),o/ko),b0.add(G.set(this.rng(-a,a),this.rng(-a,a),this.rng(-a,a))),this.pulse(e.p,e.side,b0,e,!1)}barrage(){this.distance<10500&&super.barrage()}impact(e,n){super.impact(e,n),n.side&&n.death&&this.enemies--}advance(e,n,r,o=null){if(this.complete)return;Ya(e,n,r);const{route:a,pilot:s,column:i}=this;s.p.subVectors(e.position,a.origin).applyQuaternion(a.inverse),s.velocity.copy(e.velocity).applyQuaternion(a.inverse),s.q.copy(e.orientation).premultiply(a.inverse);const c=Zt(i.h);this.pace+=(c-this.pace)*le(c<this.pace?2.78:2.21,n),this.distance+=this.pace*n,this.distance>=a.length&&(this.distance-=a.length,this.lap++),a.sample(this.distance,i);const l=i.h;this.high=Ee(l,590,4600),this.open=Ee(this.distance,15400,25900)*(1-Ee(this.distance,a.length-24e3,a.length-4500)),this.offset=s.p.distanceTo(i.p),this.lead=tt(499,632,this.high)+77*K(this.time*.76+1.17);const f=At(this.pace*1.38,645,2200);this.pullUp=e.clearance<1500&&e.downrate>72&&e.clearance<105+e.downrate*2.27,this.jet=e.jet;const u=At(G.subVectors(s.p,i.p).dot(i.forward),-310,850);this.marker.copy(a.sample(this.distance+f+u,this.preview).p),this.split=Ee(this.distance,a.exit-3100,a.exit)*(1-Ee(this.distance,a.exit,a.exit+5200)),this.phase=this.distance>a.length-28e3?"STATION FLYBY":this.distance>a.exit?l<17300?"CLIMB OUT":"RETURN TO STATION":this.split>0?"BREAKAWAY":l<650?"CANYON RUN":l<5500?"LOW APPROACH":l<29800?"ATMOSPHERIC ENTRY":l>=39900?"ORBITAL PURSUIT":"TRANSFER BURN";for(const d of this.craft)d.death||(d.depth=d.sight.subVectors(d.p,this.pilot.p).length(),d.sight.multiplyScalar(1/Math.max(1,d.depth)));super.step(n,r.firing,o),this.complete=!this.enemies}}function ki(t,e,n,r,o,a,s,i,c){const l=new Dt,f=w(),u=w(),d=new N,p=Ga(),g=new Bo;let h,m,y,v,x,M,S=!1;function b(){if(x??=Ja(a.world.data),fa(a,Ro),a.battle=!0,a.world.survey(a),f.copy(x.origin),l.quaternion.copy(x.rotation),!v){y=ei();const T=a.light.clone().applyQuaternion(x.inverse);v=Fa(l,e,n,r,o,y,T,i);const k=new $().makeRotationFromQuaternion(x.inverse);k.setPosition(w().subVectors(x.yard,f).applyQuaternion(x.inverse)),v.clearance.add(c,k),M=ja(l,n.noise.value,y),t.add(l)}m=new ai(x,y,a,v.clearance.obstruction),h=null,S=!0,l.visible=!0,document.body.classList.add("battle")}function L(T,k){const A=m.fired,R=m.eliminations,j=m.damage;let U=null;h&&k.pointer&&(g.setFromCamera(k.pointer,h),U=g.ray,a.range<26e3&&U.origin.sub(a.position),U.origin.applyQuaternion(x.inverse).add(m.pilot.p),U.direction.applyQuaternion(x.inverse)),m.advance(a,T,k,U),v.clearance.bounds.distanceToPoint(m.pilot.p)<140&&(m.pilot.jolt=0,v.clearance.contact(m.pilot),m.pilot.jolt&&(a.jolt=Math.max(m.pilot.jolt,a.jolt)),m.toWorld(a)),m.fired!==A&&s.event("pulse"),R!==m.eliminations&&s.event("break"),m.damage>j&&(a.jolt=.55,s.event("impact"))}function E(T){if(!a.battle){S&&(S=l.visible=!1,document.body.classList.remove("battle"),n.shared.flashLight.value.w=n.shared.ionLight.value.w=0,n.shared.occlusion.value=1,p(null));return}if(l.position.subVectors(f,a.position),l.updateMatrixWorld(),v.clearance.bounds.distanceToPoint(m.pilot.p)<140){const k=m.pilot.p;u.copy(T.position).applyQuaternion(x.inverse).add(k),v.clearance.clip(k,u),T.position.subVectors(u,k).applyQuaternion(l.quaternion),T.updateMatrixWorld()}h=T,v.update(m,T),M(m),p(m,l,T)}function V(){return a.battle&&u.copy(a.up).applyQuaternion(d.copy(a.orientation).invert()),a.battle?{battle:{time:m.time,phase:m.phase,distance:m.distance,lap:m.lap,remaining:m.enemies,complete:m.complete,throttle:a.lever,drift:a.drifting,jet:a.jet,airbrake:a.airbrake,separation:m.offset,boost:a.boost,eliminations:m.eliminations,fired:m.fired,hits:m.streak,shield:m.shield,hull:m.pilot.hp,lost:m.lost,ships:y.length,fighters:m.craft.filter(T=>!T.death).length,bank:Math.atan2(u.x,u.y),tally:m.tally.slice()}}:{}}return{start:b,step:L,update:E,stats:V,get readout(){return m}}}export{bi as $,le as A,Ya as B,Ga as C,fa as D,vo as E,oe as F,aa as G,Ye as H,Pe as I,Ct as J,ze as K,dt as L,Gt as M,U0 as N,la as O,o0 as P,na as Q,sa as R,ra as S,ge as T,ca as U,at as V,ha as W,yi as X,mi as Y,wi as Z,xi as _,F0 as a,vi as a0,gi as a1,ci as a2,Ba as a3,Lt as a4,k0 as a5,Ft as a6,ui as a7,Wa as a8,pi as a9,fi as aa,hi as ab,Mi as ac,Si as ad,ki as ae,ye as b,po as c,ue as d,wo as e,go as f,yo as g,Mo as h,Ra as i,Da as j,$0 as k,C0 as l,da as m,ko as n,ba as o,di as p,ri as q,Ne as r,Ke as s,qt as t,li as u,w as v,va as w,r0 as x,Pa as y,ja as z};
