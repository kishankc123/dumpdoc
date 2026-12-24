import * as T from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// id: [r,g,b, rough, metal, coat, emission, type]  type 1 = screen, 2 = glass, 3 = belt, 4 = floor
export const M={floor:[.72,.80,.875,.5,0,0,0,4],white:[.80,.815,.83,.34,0,1,0,0],grey:[.30,.33,.37,.42,0,.5,0,0],dark:[.035,.045,.06,.4,0,.6,0,0],alu:[.66,.69,.73,.3,1,0,0,0],steel:[.55,.58,.62,.22,1,0,0,0],belt:[.045,.055,.07,.62,0,0,0,3],blue:[.03,.24,.47,.35,0,1,0,0],cyan:[.05,.42,.66,.3,0,1,0,0],lav:[.32,.27,.66,.3,0,1,0,0],navy:[.02,.07,.17,.35,0,1,0,0],
 screen:[1,1,1,.12,0,1,1.05,1],glass:[.75,.92,.98,.05,0,1,0,2],ledc:[.25,.75,1,.5,0,0,5,0],ledg:[.12,.95,.55,.5,0,0,5,0],card:[.93,.95,.97,.35,0,1,0,0],green:[.02,.36,.20,.3,0,1,0,0]};
export const ID=Object.fromEntries(Object.keys(M).map((k,i)=>[k,i]));
export function build(){const L=[],V=(x,y,z)=>new T.Vector3(x,y,z);let G=new T.Matrix4();
const add=(g,m,mat,scr=-1)=>{g=g.index?g.toNonIndexed():g.clone();g.applyMatrix4(new T.Matrix4().multiplyMatrices(G,m));const n=g.attributes.position.count;for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);g.setAttribute('mat',new T.BufferAttribute(new Float32Array(n*2).map((_,i)=>i%2?scr:ID[mat]),2));L.push(g)};
const mx=(p,r=[0,0,0])=>new T.Matrix4().compose(V(...p),new T.Quaternion().setFromEuler(new T.Euler(r[0],r[1],r[2],r[3]||'XYZ')),V(1,1,1));
const box=(w,h,d,r,p,mat,rot)=>add(new RoundedBoxGeometry(w,h,d,4,Math.min(r,w/2.01,h/2.01,d/2.01)),mx(p,rot),mat);
const cyl=(r1,r2,h,p,mat,rot,bev=.03)=>{const b=Math.min(bev,h/3,r1*.5,r2*.5),pt=[[0,-h/2],[r2-b,-h/2],[r2-b*.3,-h/2+b*.3],[r2,-h/2+b],[r1,h/2-b],[r1-b*.3,h/2-b*.3],[r1-b,h/2],[0,h/2]].map(a=>new T.Vector2(...a));const g=new T.LatheGeometry(pt,56);const s=g.toNonIndexed();s.computeVertexNormals();
 // smooth around the axis, crisp on the bevel
 const P=s.attributes.position,N=s.attributes.normal;for(let i=0;i<P.count;i+=1){const x=P.getX(i),z=P.getZ(i),q=Math.hypot(x,z),ny=N.getY(i),l=Math.sqrt(Math.max(0,1-ny*ny));if(q>1e-4&&l>.01)N.setXYZ(i,x/q*l,ny,z/q*l)}add(s,mx(p,rot),mat)};
const link=(a,b,r1,r2,mat)=>{const d=b.clone().sub(a),h=d.length(),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()),g=new T.CylinderGeometry(r2,r1,h,48,1);add(g,new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),q,V(1,1,1)),mat)};
const ball=(p,r,mat)=>add(new T.SphereGeometry(r,48,32),mx(p.toArray()),mat);
const axisCyl=(p,ax,r,h,mat)=>{const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),ax),e=new T.Euler().setFromQuaternion(q);cyl(r,r,h,p.toArray(),mat,[e.x,e.y,e.z],.04)};
// floor
{const g=new T.PlaneGeometry(120,120);add(g,mx([0,0,0],[-Math.PI/2,0,0]),'floor')}
// ---- conveyor
const X0=-9.5,X1=7.1,BY=1.0,len=X1-X0,mid=(X0+X1)/2;
box(len,.1,1.62,.05,[mid,BY-.05,0],'belt');for(const e of[X0,X1])add(new T.CylinderGeometry(.13,.13,1.6,40),mx([e,BY-.13,0],[Math.PI/2,0,0]),'belt');
for(const z of[-.94,.94]){box(len+.1,.34,.11,.03,[mid,BY-.12,z],'alu');box(len+.1,.05,.13,.02,[mid,BY-.12,z],'grey');box(len+.1,.035,.05,.015,[mid,BY+.09,z*1.0],'steel')}
box(len-.2,.03,.02,.008,[mid,BY-.25,1.0],'ledc');
for(let x=X0+.9;x<X1;x+=2.6)for(const z of[-.8,.8]){box(.14,BY-.2,.14,.02,[x,(BY-.2)/2,z],'alu');cyl(.13,.16,.07,[x,.035,z],'dark')}
for(let x=X0+.9;x<X1;x+=2.6)box(.09,.09,1.5,.02,[x,.32,0],'alu');
// ---- an app on its carrier
const device=(x,scr,o={})=>{const s=o.s||1,o0=G.clone();G=o0.clone().multiply(new T.Matrix4().compose(V(x,o.y??BY,o.z||0),new T.Quaternion().setFromEuler(new T.Euler(0,o.ry||0,0)),V(s,s,s)));
 if(!o.stand){box(1.72,.09,1.22,.04,[0,.05,0],'grey');for(const a of[-.62,.62]){box(.1,.36,.1,.02,[a,.2,-.36],'alu')}}
 const tl=o.tilt??.42,g1=G.clone();G=g1.clone().multiply(new T.Matrix4().compose(V(0,o.stand?.98:.36,0),new T.Quaternion().setFromEuler(new T.Euler(tl,0,0)),V(1,1,1)));
 box(1.86,.075,1.27,.034,[0,0,0],'alu');box(1.82,.02,1.23,.01,[0,.033,0],'dark');add(new T.PlaneGeometry(1.74,1.16),mx([0,.0445,0],[-Math.PI/2,0,0]),'screen',scr);G=o0};
const S=2.6,SX=[-5.4,-2.8,-.2,2.4,5.0];SX.forEach((x,i)=>device(x,i+1,{ry:.2}));device(-8.0,0,{ry:.2});
// ---- finished app, standing in front
box(3.0,.14,1.25,.065,[-.55,.07,4.72],'white',[0,.62,0]);box(1.1,.5,.10,.04,[-.68,.36,4.55],'alu',[-.25,.62,0,'YXZ']);device(-.55,5,{s:1.86,y:-.42,z:4.7,ry:.62,tilt:1.32,stand:1});
// ---- robot arms
const robot=(x,z,tgt,tool,el=1)=>{const b=V(x,0,z);cyl(.52,.6,.16,[x,.08,z],'dark');cyl(.40,.46,.62,[x,.46,z],'white');cyl(.43,.43,.05,[x,.80,z],'cyan');cyl(.40,.42,.34,[x,1.0,z],'white');
 const sh=V(x,1.42,z),w=tgt.clone().add(V(0,.62,0)),dir=w.clone().sub(sh);const hd=V(dir.x,0,dir.z).normalize(),side=V(-hd.z,0,hd.x),D=Math.min(dir.length(),3.35),a=1.75,c=1.72,ang=Math.acos(Math.min(1,(a*a+D*D-c*c)/(2*a*D))),base=Math.atan2(dir.y,Math.hypot(dir.x,dir.z)),th=base+ang*el;const elb=sh.clone().add(hd.clone().multiplyScalar(Math.cos(th)*a)).add(V(0,Math.sin(th)*a,0));
 for(const q of[-1,1])box(.13,.62,.5,.06,[x+side.x*.27*q,1.32,z+side.z*.27*q],'white',[0,Math.atan2(side.x,side.z)+Math.PI/2,0]);
 axisCyl(sh,side,.27,.66,'grey');axisCyl(sh,side,.17,.74,'cyan');link(sh,elb,.21,.165,'white');ball(sh,.23,'white');
 axisCyl(elb,side,.225,.50,'white');axisCyl(elb,side,.16,.56,'grey');
 const f=elb.clone().lerp(w,.16);link(elb,f,.18,.17,'grey');link(f,elb.clone().lerp(w,.88),.165,.105,'white');link(elb.clone().lerp(w,.52),elb.clone().lerp(w,.56),.142,.14,'cyan');
 ball(w,.135,'grey');axisCyl(w,side,.115,.32,'white');cyl(.085,.085,.24,[w.x,w.y-.2,w.z],'steel');cyl(.13,.13,.06,[w.x,w.y-.33,w.z],'dark');
 // cable
 {const m=elb.clone().lerp(w,.4).add(side.clone().multiplyScalar(.25)).add(V(0,.16,0)),cv=new T.CatmullRomCurve3([sh.clone().add(side.clone().multiplyScalar(.36)),sh.clone().lerp(elb,.55).add(side.clone().multiplyScalar(.36)),elb.clone().add(side.clone().multiplyScalar(.36)).add(V(0,.13,0)),m,w.clone().add(side.clone().multiplyScalar(.14))]);add(new T.TubeGeometry(cv,60,.028,10),new T.Matrix4(),'dark')}
 tool(V(w.x,w.y-.36,w.z))};
const suction=p=>{box(.62,.05,.36,.02,[p.x,p.y-.03,p.z],'alu');for(const a of[-.24,.24])for(const c of[-.12,.12])cyl(.03,.05,.09,[p.x+a,p.y-.1,p.z+c],'dark')};
// station 1: colour heads on a bridge
{const x=SX[0];for(const z of[-1.35]){box(.26,2.75,.26,.05,[x,1.375,z],'white');box(.5,.08,.5,.03,[x,.04,z],'dark')}box(.3,.26,2.5,.06,[x,2.7,-.3],'white');box(.06,.03,2.2,.01,[x+.16,2.7,-.25],'ledc');[['navy',-.62],['cyan',-.1],['lav',.42]].forEach(([m,z])=>{cyl(.17,.17,.62,[x,3.12,z],m);cyl(.18,.18,.07,[x,3.45,z],'alu');cyl(.1,.05,.42,[x,2.38,z],'steel')})}
// station 2: lays the page layout (a clear sheet)
robot(SX[1]-.1,-2.1,V(SX[1],1.95,.05),p=>{suction(p);box(1.45,.03,.95,.012,[p.x,p.y-.17,p.z],'glass',[.12,0,0]);[[-.45,-.25],[0,-.25],[.45,-.25]].forEach(a=>box(.38,.012,.2,.005,[p.x+a[0],p.y-.145,p.z+a[1]-.02],'cyan',[.12,0,0]));box(.83,.012,.42,.005,[p.x-.22,p.y-.195,p.z+.16],'card',[.12,0,0]);box(.38,.012,.42,.005,[p.x+.45,p.y-.195,p.z+.16],'card',[.12,0,0])});
// station 3: places components
robot(SX[2]-.1,-2.1,V(SX[2]+.05,1.85,.1),p=>{suction(p);box(.62,.1,.38,.045,[p.x,p.y-.2,p.z],'lav');box(.34,.02,.06,.01,[p.x-.05,p.y-.145,p.z-.06],'card');box(.2,.02,.04,.01,[p.x-.12,p.y-.145,p.z+.06],'card')});
// station 4: adds the AI module
robot(SX[3]-.1,-2.1,V(SX[3]+.05,1.88,.1),p=>{suction(p);box(.5,.12,.5,.05,[p.x,p.y-.21,p.z],'navy');box(.28,.02,.28,.01,[p.x,p.y-.28,p.z],'ledc');box(.51,.018,.51,.008,[p.x,p.y-.2,p.z],'ledc')});
// station 5: scanner bridge with a curtain of green light
{const x=SX[4];box(.34,2.62,.34,.07,[x,1.31,-1.4],'white');box(.62,.09,.62,.03,[x,.045,-1.4],'dark');box(.36,.10,.36,.03,[x,1.75,-1.4],'green');box(.42,.24,2.75,.09,[x,2.55,-.2],'white');box(.2,.06,2.3,.02,[x,2.41,-.05],'dark');box(.07,.03,2.15,.012,[x,2.375,-.05],'ledg');box(.02,.045,2.2,.01,[x+.213,2.56,-.05],'ledg')}
// spare parts, stacked in trays behind the line
[[-4.2,'cyan'],[1.05,'lav'],[3.75,'navy']].forEach(([x,m],q)=>{});
// component bins behind
[['cyan',-1.55],['card',-1.55],['lav',-1.55]].forEach(([m],k)=>{});
const g=mergeGeometries(L);return g}
