window.makePixloTruck=function(){
const T=THREE,g=new T.Group();
const M=(c,r,m)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m||0,flatShading:true});
const white=M(0xe8e8ea,.5),black=M(0x1a1a1c,.8),glass=M(0x12161c,.2,.3),red=M(0xc8201a,.6),tire=M(0x101010,.95),steel=M(0xb8bcc2,.4,.6);
const lamp=new T.MeshBasicMaterial({color:0xfff6dd}),tail=new T.MeshBasicMaterial({color:0xff4a1a});
function box(w,h,d,x,y,z,m){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o;}
function cyl(r,l,x,y,z,m,ax){const o=new T.Mesh(new T.CylinderGeometry(r,r,l,14),m);o.rotation.x=Math.PI/2;if(ax==='x'){o.rotation.x=0;o.rotation.z=Math.PI/2;}o.position.set(x,y,z);g.add(o);return o;}
// body (front = +Z)
box(1.9,.7,4.3,0,1.0,0,white);
box(1.8,.7,2.9,0,1.68,-.3,white);
box(1.84,.4,2.5,0,1.72,-.35,glass);
box(1.5,.4,.06,0,1.72,1.16,glass);
box(1.5,.4,.06,0,1.72,-1.77,glass);
box(1.7,.12,1.3,0,1.4,1.5,white);
box(1.92,.1,4.3,0,.65,0,black);
// fender flares
[[-1,1.45],[1,1.45],[-1,-1.45],[1,-1.45]].forEach(p=>box(.3,.14,1.1,p[0]*1.02,1.12,p[1],black));
// bull bar, bumper, winch
box(2.0,.35,.3,0,.6,2.3,black);
box(.08,.75,.08,-.6,1.0,2.3,black);box(.08,.75,.08,.6,1.0,2.3,black);
box(1.3,.08,.08,0,1.38,2.3,black);box(1.3,.08,.08,0,1.1,2.3,black);
box(1.0,.35,.06,0,1.1,2.16,black);
box(.45,.2,.22,0,.6,2.42,steel);
box(.12,.2,.08,-.75,.55,2.45,steel);box(.12,.2,.08,.75,.55,2.45,steel);
// headlights
cyl(.17,.1,-.65,1.08,2.17,lamp);cyl(.17,.1,.65,1.08,2.17,lamp);
// roof rack, lights, jerry can
box(1.6,.08,2.4,0,2.07,-.5,black);
box(.05,.18,2.4,-.8,2.15,-.5,black);box(.05,.18,2.4,.8,2.15,-.5,black);
box(1.6,.18,.05,0,2.15,.7,black);box(1.6,.18,.05,0,2.15,-1.7,black);
[-.6,-.2,.2,.6].forEach(x=>cyl(.13,.14,x,2.3,.85,lamp));
box(.45,.5,.22,.45,2.35,-1.2,red);
box(.7,.3,.5,-.3,2.25,-.5,M(0x2a2a2d,.8));
// rear: spare tire, tail lights
cyl(.5,.35,0,1.25,-2.35,tire);cyl(.27,.37,0,1.25,-2.35,black);
box(.2,.35,.08,-.8,1.2,-2.16,tail);box(.2,.35,.08,.8,1.2,-2.16,tail);
// wheels (spin: rotation.x)
const wheels=[];
[[-1.0,1.45],[1.0,1.45],[-1.0,-1.45],[1.0,-1.45]].forEach(p=>{
const w=new T.Group();
const t=new T.Mesh(new T.CylinderGeometry(.55,.55,.45,14),tire);t.rotation.z=Math.PI/2;w.add(t);
const r=new T.Mesh(new T.CylinderGeometry(.3,.3,.47,10),black);r.rotation.z=Math.PI/2;w.add(r);
w.position.set(p[0],.55,p[1]);g.add(w);wheels.push(w);});
g.userData.wheels=wheels;
return g;};
