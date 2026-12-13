window.buildPixloMap=function(scene,low){
const T=THREE,CS=64,SEG=24,RAD=low?2:3,WY=2,NC=(2*RAD+1)**2;
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const mix=(a,b,k)=>a+(b-a)*k;
const hs=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const mk=a=>()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const rawX=z=>40*Math.sin(z*.012)+20*Math.sin(z*.031);
const dRaw=z=>.48*Math.cos(z*.012)+.62*Math.cos(z*.031);
const roadX=z=>{const zk=Math.round(z/400)*400;return mix(rawX(zk)+dRaw(zk)*(z-zk),rawX(z),sm(20,60,Math.abs(z-zk)))};
const tw=j=>{const tz=j*400+200+(hs(j)-.5)*120;return[roadX(tz)+(hs(j+.5)>.5?1:-1)*(45+hs(j+9)*40),tz]};
const base=(x,z)=>{const q=tw(Math.floor(z/400));return 7+3*Math.sin(x*.011)*Math.cos(z*.013)+1.8*Math.sin(x*.031+z*.023)+14*Math.exp(-((x-q[0])**2+(z-q[1])**2)/1800)};
const BY={};const by=k=>(k in BY)?BY[k]:(BY[k]=base(rawX(k*400),k*400));
const h=(x,z)=>{const k=Math.round(z/400),zk=k*400,rx=roadX(z);
const ry=mix(by(k),base(rx,z),sm(20,45,Math.abs(z-zk)));
const y=mix(ry,base(x,z),sm(7,24,Math.abs(x-rx)));
const d=Math.abs(z-zk-12*Math.sin((x-rawX(zk))*.02));
return mix(y,WY-1.6,1-sm(5,16,d))};
const ground=(x,z)=>{const k=Math.round(z/400);return(Math.abs(z-k*400)<19&&Math.abs(x-roadX(z))<3.7)?by(k):h(x,z)};
const gm=c=>new T.MeshStandardMaterial({color:c,roughness:.9,flatShading:true});
const WD=gm(0x8a5a2b),WD2=gm(0x6a4020),W=gm(0x7a4a24);
const TM=new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true});
const cD=new T.Color(0xb8692b),cD2=new T.Color(0x964f20),cG=new T.Color(0x62ab2f),cG2=new T.Color(0x4b9027),cS=new T.Color(0x8d6b47),c=new T.Color(),t2=new T.Color();
// terrain chunks
const live=new Map(),pool=[];let queue=[],lastC='';
function newChunk(){const g=new T.PlaneGeometry(CS,CS,SEG,SEG);g.rotateX(-Math.PI/2);g.translate(CS/2,0,CS/2);
g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3));
const m=new T.Mesh(g,TM);m.frustumCulled=false;scene.add(m);return m}
function fillChunk(m,cx,cz){const P=m.geometry.attributes.position,C=m.geometry.attributes.color,ox=cx*CS,oz=cz*CS;
for(let i=0;i<P.count;i++){const x=ox+P.getX(i),z=oz+P.getZ(i),y=h(x,z),ad=Math.abs(x-roadX(z));P.setY(i,y);
c.copy(cG).lerp(cG2,.5+.5*Math.sin(x*.21)*Math.cos(z*.17));
t2.copy(cD).lerp(cD2,Math.max(0,1-Math.abs(ad-1.8))*.7);
c.lerp(t2,1-sm(4.5,8.5,ad));if(y<WY+.8)c.lerp(cS,.9);
C.setXYZ(i,c.r,c.g,c.b)}
P.needsUpdate=true;C.needsUpdate=true;m.position.set(ox,0,oz);m.visible=true}
// water
const wt=new T.Mesh(new T.PlaneGeometry(CS*(2*RAD+1),CS*(2*RAD+1)).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x3aa6d8,roughness:.15,transparent:true,opacity:.85}));scene.add(wt);
// instanced decor
const defs=[],o=new T.Object3D();
const IM=(k,geo,mat,cap,fn)=>{const m=new T.InstancedMesh(geo,mat,cap);m.frustumCulled=false;m.count=0;scene.add(m);defs.push([k,m,fn])};
[[2.5,3.4,2.6,0x2f7d32],[2.0,3.0,4.5,0x2b7430],[1.4,2.6,6.2,0x276a2d]].forEach(a=>IM('t',new T.ConeGeometry(a[0],a[1],7),gm(a[3]),10*NC,(o,q)=>{o.position.set(q[0],q[1]+a[2]*q[3],q[2]);o.scale.setScalar(q[3]);o.rotation.y=q[4]}));
IM('t',new T.CylinderGeometry(.35,.45,1.8,6),gm(0x5a3a1e),10*NC,(o,q)=>{o.position.set(q[0],q[1]+.9*q[3],q[2]);o.scale.setScalar(q[3])});
IM('r',new T.DodecahedronGeometry(1,0),gm(0x8b8a90),3*NC,(o,q)=>{o.position.set(q[0],q[1]+q[3]*.35,q[2]);o.scale.set(q[3],q[3]*.65,q[3]*(.8+.4*Math.sin(q[4])));o.rotation.y=q[4]});
IM('p',new T.DodecahedronGeometry(.4,0),gm(0x6f6d74),6*NC,(o,q)=>{o.position.set(q[0],q[1]+.1,q[2]);o.scale.set(1,.6,1);o.rotation.y=q[4]});
const tg=new T.ConeGeometry(.3,1.3,4);tg.translate(0,.65,0);
IM('g',tg,gm(0x6bbd2f),28*NC,(o,q)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set((q[5]-.5)*.4,q[4],(q[5]-.5)*.4);o.scale.setScalar(q[3])});
IM('d',new T.CylinderGeometry(.04,.04,.8,4),gm(0x3d8a22),8*NC,(o,q)=>o.position.set(q[0],q[1]+.4,q[2]));
IM('d',new T.CylinderGeometry(.24,.24,.05,6),new T.MeshBasicMaterial({color:0xffffff}),8*NC,(o,q)=>o.position.set(q[0],q[1]+.82,q[2]));
IM('po',new T.BoxGeometry(.3,1.6,.3),WD2,16*NC,(o,q)=>o.position.set(q[0],q[1]+.8,q[2]));
IM('ra',new T.BoxGeometry(.14,.16,1),WD,32*NC,(o,q)=>{o.position.set((q[0]+q[3])/2,(q[1]+q[4])/2+q[6],(q[2]+q[5])/2);o.scale.z=Math.hypot(q[3]-q[0],q[4]-q[1],q[5]-q[2]);o.lookAt(q[3],q[4]+q[6],q[5])});
const ok=(x,z,y,a,b)=>{if(y<WY+1.2)return 0;const d=Math.abs(x-roadX(z)),k=Math.round(z/400);if(d<a||d>b||(Math.abs(z-k*400)<30&&d<30))return 0;const q=tw(Math.floor(z/400));return Math.hypot(x-q[0],z-q[1])>12};
function rebuild(pcx,pcz){const L={t:[],r:[],p:[],g:[],d:[],po:[],ra:[]};
for(let a=-RAD;a<=RAD;a++)for(let b=-RAD;b<=RAD;b++){const cx=pcx+a,cz=pcz+b,rg=mk(cx*73856093^cz*19349663),ox=cx*CS,oz=cz*CS;
const sc=(n,lo,hi,arr,f)=>{for(let i=0;i<n;i++){const x=ox+rg()*CS,z=oz+rg()*CS,y=h(x,z);if(ok(x,z,y,lo,hi))arr.push(f(x,y,z))}};
sc(10,13,999,L.t,(x,y,z)=>[x,y,z,.8+rg()*.9,rg()*6.28]);
sc(3,7,999,L.r,(x,y,z)=>[x,y,z,1+rg()*2.2,rg()*6]);
sc(6,4.5,11,L.p,(x,y,z)=>[x,y,z,1,rg()*6]);
sc(28,8,999,L.g,(x,y,z)=>[x,y,z,.7+rg()*.8,rg()*6,rg()]);
sc(8,8,999,L.d,(x,y,z)=>[x,y,z]);
for(let z=oz;z<oz+CS;z+=4){const k=Math.round(z/400);if(Math.abs(z-k*400)<28)continue;const x=roadX(z)+11;if(x<ox||x>=ox+CS)continue;
const y=h(x,z);L.po.push([x,y,z]);const z2=z+4,x2=roadX(z2)+11;if(Math.abs(z2-Math.round(z2/400)*400)<28)continue;
const y2=h(x2,z2);L.ra.push([x,y,z,x2,y2,z2,1],[x,y,z,x2,y2,z2,1.45])}}
defs.forEach(([k,m,fn])=>{const l=L[k],n=Math.min(l.length,m.instanceMatrix.count);
for(let i=0;i<n;i++){o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.set(1,1,1);fn(o,l[i]);o.updateMatrix();m.setMatrixAt(i,o.matrix)}
m.count=n;m.instanceMatrix.needsUpdate=true})}
// bridge (solid deck is in ground())
function bridge(k){const zk=k*400,G=new T.Group();G.position.set(rawX(zk),by(k),zk);G.rotation.y=Math.atan2(dRaw(zk),1);
const a=(w,hh,d,x,y,z,m)=>{const e=new T.Mesh(new T.BoxGeometry(w,hh,d),m);e.position.set(x,y,z);G.add(e)};
a(8,.4,40,0,-.2,0,WD);
[-3.8,3.8].forEach(x=>{a(.2,.2,40,x,1.2,0,WD2);a(.2,.2,40,x,.6,0,WD2);for(let z=-19;z<=19;z+=4)a(.3,1.4,.3,x,.7,z,WD2)});
[-3,3].forEach(x=>[-14,0,14].forEach(z=>a(.6,9,.6,x,-4.7,z,WD2)));return G}
function tower(j){const[tx,tz]=tw(j),ty=h(tx,tz),G=new T.Group();
const bm=(a,b,w)=>{const m=new T.Mesh(new T.BoxGeometry(w,w,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])),W);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.lookAt(b[0],b[1],b[2]);G.add(m)};
const bo=[[-3,-3],[3,-3],[3,3],[-3,3]].map(a=>[tx+a[0],ty,tz+a[1]]),tp=bo.map(q=>[tx+(q[0]-tx)*.65,ty+12,tz+(q[2]-tz)*.65]),md=bo.map(q=>[tx+(q[0]-tx)*.82,ty+6,tz+(q[2]-tz)*.82]);
for(let i=0;i<4;i++){const n=(i+1)%4;bm(bo[i],tp[i],.5);bm(bo[i],md[n],.22);bm(md[i],bo[n],.22);bm(md[i],tp[n],.22);bm(tp[i],md[n],.22);bm(md[i],md[n],.22)}
const ad=(g,x,y,z)=>{const m=new T.Mesh(g,W);m.position.set(x,y,z);G.add(m);return m};
ad(new T.BoxGeometry(6,.4,6),tx,ty+12.2,tz);
[[-2.6,-2.6],[2.6,-2.6],[2.6,2.6],[-2.6,2.6]].forEach(a=>ad(new T.BoxGeometry(.25,4,.25),tx+a[0],ty+14.4,tz+a[1]));
const rf=new T.ConeGeometry(4.8,2.6,4);rf.rotateY(Math.PI/4);const rm=ad(rf,tx,ty+16.6,tz);rm.material=gm(0x8b3a22);
ad(new T.CylinderGeometry(.06,.06,3,4),tx,ty+19.4,tz);
const fl=new T.Mesh(new T.PlaneGeometry(1.6,.9),new T.MeshBasicMaterial({color:0xcc2222,side:T.DoubleSide}));fl.position.set(tx+.8,ty+20.2,tz);G.add(fl);return G}
const cache=new Map(),shown=new Set();
function showProps(px,pz){const want=new Set(),j0=Math.floor(pz/400),k0=Math.round(pz/400);
for(let i=-1;i<=1;i++){want.add('t'+(j0+i));want.add('b'+(k0+i))}
want.forEach(id=>{if(!cache.has(id))cache.set(id,id[0]=='t'?tower(+id.slice(1)):bridge(+id.slice(1)));if(!shown.has(id)){scene.add(cache.get(id));shown.add(id)}});
[...shown].forEach(id=>{if(!want.has(id)){scene.remove(cache.get(id));shown.delete(id)}})}
// sky (follows player)
const sky=new T.Group();scene.add(sky);let sd=7;const R=()=>{sd=sd*16807%2147483647;return(sd-1)/2147483646};
const mm=new T.MeshStandardMaterial({color:0x7d7399,flatShading:true,fog:false});
for(let i=0;i<16;i++){const a=i/16*6.283+R()*.3,r=330+R()*90,H=70+R()*70,m=new T.Mesh(new T.ConeGeometry(60+R()*50,H,6),mm);m.position.set(Math.sin(a)*r,H/2-4,Math.cos(a)*r);m.rotation.y=R()*6;sky.add(m)}
const cm=new T.MeshBasicMaterial({color:0xfff1e0,fog:false});
for(let i=0;i<12;i++){const a=R()*6.283,r=350+R()*250,gp=new T.Group();for(let k=0;k<4;k++){const s=new T.Mesh(new T.SphereGeometry(18+R()*14,8,6),cm);s.position.set(k*22-33,R()*6,R()*12);s.scale.y=.5;gp.add(s)}gp.position.set(Math.sin(a)*r,110+R()*60,Math.cos(a)*r);gp.rotation.y=a;sky.add(gp)}
const sg=new T.SphereGeometry(1000,16,10),sp=sg.attributes.position,sc2=new Float32Array(sp.count*3),a1=new T.Color(0xffd29c),a2=new T.Color(0x4f93dc),tc=new T.Color();
for(let i=0;i<sp.count;i++){tc.copy(a1).lerp(a2,Math.min(1,Math.max(0,sp.getY(i)/1000*1.8)));sc2.set([tc.r,tc.g,tc.b],i*3)}
sg.setAttribute('color',new T.BufferAttribute(sc2,3));
sky.add(new T.Mesh(sg,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false})));
const sun=new T.Mesh(new T.CircleGeometry(60,20),new T.MeshBasicMaterial({color:0xfff2b8,fog:false}));sun.position.set(-462,231,-740);sun.lookAt(0,0,0);sky.add(sun);
const far=RAD*CS-8;scene.fog=new T.Fog(0xf2c79a,far*.4,far);
scene.add(new T.HemisphereLight(0xcfe6ff,0x6a5a40,.85));
const dl=new T.DirectionalLight(0xffd9a0,1);dl.position.set(-100,50,-160);scene.add(dl);
function update(px,pz,burst){const pcx=Math.floor(px/CS),pcz=Math.floor(pz/CS),key=pcx+','+pcz;
if(key!==lastC){lastC=key;
for(const[k,m]of live){const q=m.userData.c;if(Math.abs(q[0]-pcx)>RAD||Math.abs(q[1]-pcz)>RAD){m.visible=false;pool.push(m);live.delete(k)}}
queue=[];for(let a=-RAD;a<=RAD;a++)for(let b=-RAD;b<=RAD;b++){const cx=pcx+a,cz=pcz+b;if(!live.has(cx+','+cz))queue.push([a*a+b*b,cx,cz])}
queue.sort((p,q)=>p[0]-q[0]);rebuild(pcx,pcz);showProps(px,pz)}
let n=burst?1e9:1;while(n-->0&&queue.length){const q=queue.shift(),m=pool.pop()||newChunk();fillChunk(m,q[1],q[2]);m.userData.c=[q[1],q[2]];live.set(q[1]+','+q[2],m)}
sky.position.set(px,0,pz);wt.position.set(px,WY,pz)}
return{h,ground,roadX,update,waterY:WY,by};};
