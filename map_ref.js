window.buildPixloMap=function(scene,low){
const T=THREE,K=low?.5:1,S=360,N=low?110:150,WY=2;
let sd=7;const R=()=>{sd=sd*16807%2147483647;return(sd-1)/2147483646};
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const mix=(a,b,k)=>a+(b-a)*k;
const roadX=z=>40*Math.sin(z*.012)+20*Math.sin(z*.031);
const dRoad=z=>.48*Math.cos(z*.012)+.62*Math.cos(z*.031);
const riverZ=x=>-120+20*Math.sin(x*.02);
const base=(x,z)=>7+3*Math.sin(x*.011)*Math.cos(z*.013)+1.8*Math.sin(x*.031+z*.023)+14*Math.exp(-((x-70)**2+(z+40)**2)/1800)+18*(1-sm(-104,-98,x));
const h=(x,z)=>{let y=base(x,z);const rx=roadX(z);y=mix(base(rx,z),y,sm(7,24,Math.abs(x-rx)));y=mix(y,WY-1.6,(1-sm(5,16,Math.abs(z-riverZ(x))))*sm(-102,-96,x));return mix(y,5,sm(150,178,Math.max(Math.abs(x),Math.abs(z))));};
let zc=-120;for(let i=0;i<10;i++)zc=riverZ(roadX(zc));
const bx=roadX(zc),by=base(bx,zc);
const gm=c=>new T.MeshStandardMaterial({color:c,roughness:.9,flatShading:true});
// terrain
const g=new T.PlaneGeometry(S,S,N,N);g.rotateX(-Math.PI/2);
const P=g.attributes.position,C=new Float32Array(P.count*3),c=new T.Color(),t=new T.Color();
const cD=new T.Color(0xb8692b),cD2=new T.Color(0x964f20),cG=new T.Color(0x62ab2f),cG2=new T.Color(0x4b9027),cR=new T.Color(0x82777f),cS=new T.Color(0x8d6b47);
for(let i=0;i<P.count;i++){
const x=P.getX(i),z=P.getZ(i),y=h(x,z);P.setY(i,y);
const ad=Math.abs(x-roadX(z));
c.copy(cG).lerp(cG2,.5+.5*Math.sin(x*.21)*Math.cos(z*.17));
const cw=1-sm(-104,-98,x);c.lerp(cR,Math.min(1,cw*(1-cw)*5));
t.copy(cD).lerp(cD2,Math.max(0,1-Math.abs(ad-1.8))*.7);
c.lerp(t,1-sm(4.5,8.5,ad));
if(y<WY+.8)c.lerp(cS,.9);
C.set([c.r,c.g,c.b],i*3);}
g.setAttribute('color',new T.BufferAttribute(C,3));g.computeVertexNormals();
scene.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true})));
// water + far ground
const wg=new T.PlaneGeometry(S,S);wg.rotateX(-Math.PI/2);
const wm=new T.Mesh(wg,new T.MeshStandardMaterial({color:0x3aa6d8,roughness:.15,transparent:true,opacity:.85}));wm.position.y=WY;scene.add(wm);
const fg=new T.CircleGeometry(1200,32);fg.rotateX(-Math.PI/2);
const fm=new T.Mesh(fg,gm(0x5d9a30));fm.position.y=4.9;scene.add(fm);
// helpers
const sc=(n,a,b)=>{const o=[];for(let k=0;o.length<n&&k<n*10;k++){const x=(R()-.5)*(S-30),z=(R()-.5)*(S-30),y=h(x,z),d=Math.abs(x-roadX(z));if(y<WY+1.2||d<a||d>(b||999)||(x<-96&&x>-108)||Math.hypot(x-70,z+40)<12||(Math.abs(z-zc)<20&&d<30))continue;o.push([x,y,z]);}return o;};
const inst=(geo,mat,list,fn)=>{const m=new T.InstancedMesh(geo,mat,list.length),o=new T.Object3D();list.forEach((q,i)=>{fn(o,q,i);o.updateMatrix();m.setMatrixAt(i,o.matrix);});m.instanceMatrix.needsUpdate=true;scene.add(m);return m;};
const beam=(a,b,w,mat)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const m=new T.Mesh(new T.BoxGeometry(w,w,L),mat);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.lookAt(b[0],b[1],b[2]);scene.add(m);};
// pine trees
const tl=sc(Math.round(420*K),13);tl.forEach(q=>q.push(.8+R()*.9,R()*6.28));
[[2.5,3.4,2.6,0x2f7d32],[2.0,3.0,4.5,0x2b7430],[1.4,2.6,6.2,0x276a2d]].forEach(a=>{inst(new T.ConeGeometry(a[0],a[1],7),gm(a[3]),tl,(o,q)=>{o.position.set(q[0],q[1]+a[2]*q[3],q[2]);o.scale.setScalar(q[3]);o.rotation.set(0,q[4],0);});});
inst(new T.CylinderGeometry(.35,.45,1.8,6),gm(0x5a3a1e),tl,(o,q)=>{o.position.set(q[0],q[1]+.9*q[3],q[2]);o.scale.setScalar(q[3]);o.rotation.set(0,0,0);});
// rocks + pebbles
const rl=sc(Math.round(110*K),7);rl.forEach(q=>q.push(1+R()*2.2,R()*6));
inst(new T.DodecahedronGeometry(1,0),gm(0x8b8a90),rl,(o,q)=>{o.position.set(q[0],q[1]+q[3]*.35,q[2]);o.scale.set(q[3],q[3]*.65,q[3]*(.8+.4*Math.sin(q[4])));o.rotation.set(0,q[4],0);});
const pl=sc(Math.round(260*K),4.5,11);
inst(new T.DodecahedronGeometry(.4,0),gm(0x6f6d74),pl,(o,q)=>{o.position.set(q[0],q[1]+.1,q[2]);o.scale.set(1,.6,1);o.rotation.set(R(),R()*6,0);});
// grass + daisies
const gl=sc(Math.round(1400*K),8);
const tg=new T.ConeGeometry(.3,1.3,4);tg.translate(0,.65,0);
inst(tg,gm(0x6bbd2f),gl,(o,q)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set((R()-.5)*.4,R()*6,(R()-.5)*.4);o.scale.setScalar(.7+R()*.8);});
const dl=sc(Math.round(260*K),8);
inst(new T.CylinderGeometry(.04,.04,.8,4),gm(0x3d8a22),dl,(o,q)=>{o.position.set(q[0],q[1]+.4,q[2]);o.rotation.set(0,0,0);o.scale.set(1,1,1);});
inst(new T.CylinderGeometry(.24,.24,.05,6),new T.MeshBasicMaterial({color:0xffffff}),dl,(o,q)=>{o.position.set(q[0],q[1]+.82,q[2]);o.rotation.set(0,0,0);o.scale.set(1,1,1);});
// fences
const WD=gm(0x8a5a2b),WD2=gm(0x6a4020);
const fp=[];for(let z=150;z>-90;z-=4){if(Math.abs(z-zc)<28)continue;const x=roadX(z)+11;fp.push([x,h(x,z),z]);}
inst(new T.BoxGeometry(.3,1.6,.3),WD2,fp,(o,q)=>{o.position.set(q[0],q[1]+.8,q[2]);o.rotation.set(0,0,0);o.scale.set(1,1,1);});
const rr=[];for(let i=0;i<fp.length-1;i++){if(Math.abs(fp[i][2]-fp[i+1][2])>5)continue;rr.push([fp[i],fp[i+1],1.0]);rr.push([fp[i],fp[i+1],1.45]);}
inst(new T.BoxGeometry(.14,.16,1),WD,rr,(o,q)=>{const a=q[0],b=q[1],y=q[2];o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2+y,(a[2]+b[2])/2);o.scale.set(1,1,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));o.lookAt(b[0],b[1]+y,b[2]);});
// bridge
const bg=new T.Group();bg.position.set(bx,by,zc);bg.rotation.y=Math.atan2(dRoad(zc),1);scene.add(bg);
const add=(w,hh,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,hh,d),m);o.position.set(x,y,z);bg.add(o);};
add(8,.4,40,0,-.2,0,WD);
[-3.8,3.8].forEach(x=>{add(.2,.2,40,x,1.2,0,WD2);add(.2,.2,40,x,.6,0,WD2);for(let z=-19;z<=19;z+=4)add(.3,1.4,.3,x,.7,z,WD2);});
[-3,3].forEach(x=>[-14,0,14].forEach(z=>add(.6,9,.6,x,-4.7,z,WD2)));
// lookout tower
const tx=70,tz=-40,ty=h(tx,tz),W=gm(0x7a4a24);
const bot=[[-3,-3],[3,-3],[3,3],[-3,3]].map(a=>[tx+a[0],ty,tz+a[1]]);
const top=bot.map(q=>[tx+(q[0]-tx)*.65,ty+12,tz+(q[2]-tz)*.65]);
const mid=bot.map(q=>[tx+(q[0]-tx)*.82,ty+6,tz+(q[2]-tz)*.82]);
for(let i=0;i<4;i++){const j=(i+1)%4;beam(bot[i],top[i],.5,W);beam(bot[i],mid[j],.22,W);beam(mid[i],bot[j],.22,W);beam(mid[i],top[j],.22,W);beam(top[i],mid[j],.22,W);beam(mid[i],mid[j],.22,W);}
const pf=new T.Mesh(new T.BoxGeometry(6,.4,6),W);pf.position.set(tx,ty+12.2,tz);scene.add(pf);
for(let i=0;i<4;i++){const a=top[i],b=top[(i+1)%4];beam([a[0]*1.1-tx*.1,ty+13.2,a[2]*1.1-tz*.1],[b[0]*1.1-tx*.1,ty+13.2,b[2]*1.1-tz*.1],.15,W);
const p=new T.Mesh(new T.BoxGeometry(.2,3,.2),W);p.position.set(a[0]*1.1-tx*.1,ty+13.9,a[2]*1.1-tz*.1);scene.add(p);}
const rf=new T.ConeGeometry(4.8,2.6,4);rf.rotateY(Math.PI/4);
const rm=new T.Mesh(rf,gm(0x8b3a22));rm.position.set(tx,ty+16.6,tz);scene.add(rm);
const fpole=new T.Mesh(new T.CylinderGeometry(.06,.06,3,4),W);fpole.position.set(tx,ty+19.4,tz);scene.add(fpole);
const flag=new T.Mesh(new T.PlaneGeometry(1.6,.9),new T.MeshBasicMaterial({color:0xcc2222,side:T.DoubleSide}));flag.position.set(tx+.8,ty+20.2,tz);scene.add(flag);
// waterfall ribbon following the cliff
const wz=riverZ(-100),pos=[],idx=[];
for(let i=0,x=-106;x<=-96;x+=.5,i++){const y=h(x,wz)+.3;pos.push(x,y,wz-3.5,x,y,wz+3.5);if(i)idx.push(2*i-2,2*i-1,2*i,2*i-1,2*i+1,2*i);}
const wf=new T.BufferGeometry();wf.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));wf.setIndex(idx);wf.computeVertexNormals();
scene.add(new T.Mesh(wf,new T.MeshBasicMaterial({color:0xd8f3ff,transparent:true,opacity:.85,side:T.DoubleSide})));
// mountains, clouds, sky, sun, light
for(let i=0;i<16;i++){const a=i/16*6.283+R()*.3,r=330+R()*90,H=70+R()*70;const m=new T.Mesh(new T.ConeGeometry(60+R()*50,H,6),gm(0x7d7399));m.position.set(Math.sin(a)*r,H/2+2,Math.cos(a)*r);m.rotation.y=R()*6;scene.add(m);}
const cm=new T.MeshBasicMaterial({color:0xfff1e0,fog:false});
for(let i=0;i<12;i++){const a=R()*6.283,r=350+R()*250,gp=new T.Group();for(let k=0;k<4;k++){const s=new T.Mesh(new T.SphereGeometry(18+R()*14,8,6),cm);s.position.set(k*22-33,R()*6,R()*12);s.scale.y=.5;gp.add(s);}gp.position.set(Math.sin(a)*r,110+R()*60,Math.cos(a)*r);gp.rotation.y=a;scene.add(gp);}
const sg=new T.SphereGeometry(1000,16,10),sp=sg.attributes.position,sc2=new Float32Array(sp.count*3),a1=new T.Color(0xffd29c),a2=new T.Color(0x4f93dc),tc=new T.Color();
for(let i=0;i<sp.count;i++){tc.copy(a1).lerp(a2,Math.min(1,Math.max(0,sp.getY(i)/1000*1.8)));sc2.set([tc.r,tc.g,tc.b],i*3);}
sg.setAttribute('color',new T.BufferAttribute(sc2,3));
scene.add(new T.Mesh(sg,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false})));
const sun=new T.Mesh(new T.CircleGeometry(60,20),new T.MeshBasicMaterial({color:0xfff2b8,fog:false}));sun.position.set(-462,231,-740);sun.lookAt(0,0,0);scene.add(sun);
scene.fog=new T.Fog(0xf2c79a,140,520);
scene.add(new T.HemisphereLight(0xcfe6ff,0x6a5a40,.85));
const dl2=new T.DirectionalLight(0xffd9a0,1);dl2.position.set(-100,50,-160);scene.add(dl2);
return{h,roadX,dRoad,waterY:WY,size:S,bridgeZ:zc};};
