(function(){const o=window.makePixloTruck;if(!o)return;
window.makePixloTruck=function(){const g=o(),T=THREE;
const M=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.8,flatShading:true});
const bk=M(0x141416),mud=M(0x6b4a2a,1),tr=M(0x0c0c0c,1),st=M(0xb8bcc2,.4);
const b=(w,h,d,x,y,z,m)=>{const e=new T.Mesh(new T.BoxGeometry(w,h,d),m);e.position.set(x,y,z);g.add(e);return e};
b(1.93,.16,4.3,0,.82,0,mud);
[-1,1].forEach(s=>{b(.12,.1,.2,s*1.12,1.62,.95,bk);b(.22,.26,.06,s*1.2,1.62,.95,bk);
b(.1,.06,.3,s*.97,1.15,.1,bk);b(.1,.06,.3,s*.97,1.15,-.85,bk);
b(.3,.06,2.2,s*1.0,.68,-.1,bk);b(.06,.5,.06,s*.5,1.82,1.2,bk)});
b(.8,.03,.03,-.45,1.62,1.2,bk).rotation.z=.15;b(.8,.03,.03,.45,1.62,1.2,bk).rotation.z=-.15;
[-1.3,-.5,.3].forEach(z=>b(1.6,.05,.06,0,2.13,z,bk));
b(.5,.14,.1,-.8,.62,2.45,st);b(.5,.14,.1,.8,.62,2.45,st);
(g.userData.wheels||[]).forEach(w=>{for(let i=0;i<14;i++){const a=i/14*6.283,e=new T.Mesh(new T.BoxGeometry(.5,.1,.17),tr);
e.position.set(0,Math.cos(a)*.58,Math.sin(a)*.58);e.rotation.x=-a;w.add(e)}
const r=new T.Mesh(new T.TorusGeometry(.3,.04,5,12),st);r.rotation.y=Math.PI/2;r.position.x=w.position.x>0?.24:-.24;w.add(r)});
return g}})();
