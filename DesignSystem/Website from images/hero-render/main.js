import * as T from 'three';import {MeshBVH,MeshBVHUniformStruct,FloatVertexAttributeTexture,SAH,BVHShaderGLSL} from 'three-mesh-bvh';import {build,M} from './scene.js';import {atlas} from './ui.js';
const W=+new URL(location).searchParams.get('w')||1000,H=Math.round(W*.735);
const rn=new T.WebGLRenderer({preserveDrawingBuffer:true,powerPreference:'high-performance'});rn.setPixelRatio(1);rn.setSize(W,H);document.body.append(rn.domElement);const gl=rn.getContext();gl.getExtension('EXT_color_buffer_float');gl.getExtension('EXT_float_blend');gl.getExtension('OES_texture_float_linear');rn.autoClear=false;
const g=build(),bvh=new MeshBVH(g,{strategy:SAH,maxLeafTris:4}),bu=new MeshBVHUniformStruct();bu.updateFrom(bvh);const at=(k)=>{const t=new FloatVertexAttributeTexture();t.updateFrom(g.attributes[k]);return t};
const tx=new T.CanvasTexture(atlas());tx.generateMipmaps=true;tx.minFilter=T.LinearMipmapLinearFilter;tx.flipY=true;tx.anisotropy=8;tx.colorSpace=T.NoColorSpace;
const ms=Object.values(M),cam={p:new T.Vector3(13.2,10.6,14.6),t:new T.Vector3(-.35,.72,.55),f:25.2,ap:.085,fd:new T.Vector3(1.4,1.2,2.4)};Object.assign(cam,window.CAM||{});
const fw=cam.t.clone().sub(cam.p).normalize(),rt=fw.clone().cross(new T.Vector3(0,1,0)).normalize(),up=rt.clone().cross(fw);
const mat=new T.RawShaderMaterial({glslVersion:T.GLSL3,depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,uniforms:{bvh:{value:bu},nT:{value:at('normal')},uT:{value:at('uv')},mT:{value:at('mat')},tx:{value:tx},A:{value:ms.map(m=>new T.Vector4(...m.slice(0,4)))},B:{value:ms.map(m=>new T.Vector4(...m.slice(4,8)))},res:{value:new T.Vector2(W,H)},cp:{value:cam.p},fw:{value:fw},rt:{value:rt},up:{value:up},tf:{value:Math.tan(cam.f*Math.PI/360)},ap:{value:cam.ap},fd:{value:cam.fd.clone().sub(cam.p).dot(fw)},fr:{value:0}},
vertexShader:`precision highp float;in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}`,
fragmentShader:`precision highp float;precision highp isampler2D;precision highp usampler2D;precision highp int;
${BVHShaderGLSL.common_functions}
${BVHShaderGLSL.bvh_struct_definitions}
${BVHShaderGLSL.bvh_ray_functions}
uniform BVH bvh;uniform sampler2D nT,uT,mT,tx;uniform vec4 A[${ms.length}],B[${ms.length}];uniform vec2 res;uniform vec3 cp,fw,rt,up;uniform float tf,ap,fd;uniform int fr;out vec4 o;
uvec4 sd;void nx(){sd=sd*1664525u+1013904223u;sd.x+=sd.y*sd.w;sd.y+=sd.z*sd.x;sd.z+=sd.x*sd.y;sd.w+=sd.y*sd.z;sd^=sd>>16u;sd.x+=sd.y*sd.w;sd.y+=sd.z*sd.x;sd.z+=sd.x*sd.y;sd.w+=sd.y*sd.z;}
vec4 r4(){nx();return vec4(sd)/4294967296.;}
const vec3 SD=normalize(vec3(-.62,1.05,.42));const float SC=.982;const vec3 SL=vec3(1.,.95,.88)*19.;
float bx(vec3 d,vec3 n,vec3 u,vec2 s,float e){float k=dot(d,n);if(k<.05)return 0.;vec3 p=d/k;vec3 v=cross(n,u);vec2 q=abs(vec2(dot(p,v),dot(p,u)))-s;return smoothstep(e,-e,max(q.x,q.y));}
vec3 env(vec3 d){float y=d.y;vec3 c=mix(vec3(.16,.20,.25),vec3(.36,.43,.52),smoothstep(-.1,.75,y));c=mix(c,vec3(.10,.13,.17),smoothstep(.22,.0,abs(y-.10))*.55);
 c+=vec3(2.6)*bx(d,normalize(vec3(.75,.75,-.55)),normalize(vec3(0,1,.6)),vec2(.7,.22),.03);c+=vec3(1.5,1.7,2.)*bx(d,normalize(vec3(-.95,.5,-.4)),vec3(0,1,0),vec2(.22,.7),.03);c+=vec3(.9)*bx(d,normalize(vec3(.4,.55,1.)),vec3(0,1,0),vec2(.8,.2),.05);return c;}
void bs(vec3 n,out vec3 t,out vec3 b){float s=n.z>=0.?1.:-1.,a=-1./(s+n.z),c=n.x*n.y*a;t=vec3(1.+s*n.x*n.x*a,s*c,-s*n.x);b=vec3(c,s+n.y*n.y*a,-n.y);}
vec3 cosd(vec3 n,vec2 u){float r=sqrt(u.x),a=6.2831853*u.y;vec3 t,b;bs(n,t,b);return normalize(t*r*cos(a)+b*r*sin(a)+n*sqrt(max(0.,1.-u.x)));}
vec3 ggx(vec3 n,vec3 v,float a,vec2 u){vec3 t,b;bs(n,t,b);vec3 V=normalize(vec3(a*dot(v,t),a*dot(v,b),dot(v,n)));float l=V.x*V.x+V.y*V.y;vec3 T1=l>0.?vec3(-V.y,V.x,0.)/sqrt(l):vec3(1,0,0),T2=cross(V,T1);float r=sqrt(u.x),p=6.2831853*u.y,x=r*cos(p),y=r*sin(p),s=.5*(1.+V.z);y=(1.-s)*sqrt(max(0.,1.-x*x))+s*y;vec3 N=x*T1+y*T2+sqrt(max(0.,1.-x*x-y*y))*V;N=normalize(vec3(a*N.x,a*N.y,max(1e-4,N.z)));return normalize(t*N.x+b*N.y+n*N.z);}
bool hit(vec3 ro,vec3 rd,out uvec4 f,out vec3 fn,out vec3 bc,out float d){float s;return bvhIntersectFirstHit(bvh,ro,rd,f,fn,bc,s,d);}
vec3 trace(vec3 ro,vec3 rd){vec3 T=vec3(1),L=vec3(0);bool sp=true;
 for(int i=0;i<9;i++){uvec4 f;vec3 fn,bc;float d;if(!hit(ro,rd,f,fn,bc,d)){L+=T*env(rd);if(sp&&dot(rd,SD)>SC)L+=T*SL*(i==0?0.:1.);break;}
  vec3 n=normalize(textureSampleBarycoord(nT,bc,f.xyz).xyz);if(dot(n,fn)<0.)fn=-fn;if(dot(rd,fn)>0.){fn=-fn;n=-n;}if(dot(rd,n)>-.02)n=normalize(mix(n,fn,.7));vec3 p=ro+rd*d;vec2 mi=textureSampleBarycoord(mT,bc,f.xyz).xy;int m=int(mi.x+.5);vec4 a=A[m],b=B[m];vec3 c=a.rgb;float ro_=a.w;int ty=int(b.w+.5);vec3 em=vec3(0);
  if(ty==1){vec2 u=textureSampleBarycoord(uT,bc,f.xyz).xy;float k=floor(mi.y+.5);u=u*.994+.003;vec2 q=vec2((mod(k,2.)+u.x)/2.,1.-(floor(k/2.)+1.-u.y)/3.);vec3 s=pow(texture(tx,q).rgb,vec3(2.2));em=s*b.z*.62;c=vec3(.02);}
  else if(b.z>0.)em=c*b.z;
  if(ty==3){float w=step(.965,fract(p.x*2.6));c*=1.-.5*w;ro_+=.1*fract(sin(dot(floor(p.xz*90.),vec2(12.9,78.2)))*43758.5);}
  L+=T*em;if(b.z>1.5)break;
  vec4 u=r4(),w=r4();vec3 v=-rd,H;
  if(ty==2){float F=.04+.96*pow(1.-abs(dot(v,n)),5.);if(u.x<F){rd=reflect(rd,n);ro=p+fn*1e-3;sp=true;}else{T*=mix(vec3(1),c,.35);ro=p-fn*1e-3;}continue;}
  // clear coat
  if(b.y>0.){float F=b.y*(ty==1?.55:1.)*(.04+.96*pow(1.-max(0.,dot(v,n)),5.));if(u.x<F){H=ggx(n,v,.0035+ro_*ro_*.12,u.yz);rd=reflect(rd,H);if(dot(rd,fn)<=0.)break;ro=p+fn*1e-3;sp=true;continue;}}
  if(b.x>.5){float al=max(.004,ro_*ro_);H=ggx(n,v,al,u.yz);rd=reflect(rd,H);if(dot(rd,fn)<=0.)break;T*=c+(1.-c)*pow(1.-max(0.,dot(-reflect(-v,H),H)*-1.),5.)*.5;ro=p+fn*1e-3;sp=true;continue;}
  {float F=(ty==4?.5:1.)*(.035+.6*pow(1.-max(0.,dot(v,n)),5.));if(b.y==0.&&w.x<F){H=ggx(n,v,ro_*ro_,u.yz);rd=reflect(rd,H);if(dot(rd,fn)<=0.)break;ro=p+fn*1e-3;sp=true;continue;}}
  T*=c;ro=p+fn*1e-3;
  {float z=mix(1.,SC,w.y),r=sqrt(1.-z*z),ph=6.2831853*w.z;vec3 t,q;bs(SD,t,q);vec3 l=normalize(t*r*cos(ph)+q*r*sin(ph)+SD*z);float nl=dot(n,l);if(nl>0.&&dot(fn,l)>0.){uvec4 f2;vec3 a2,b2;float d2;if(!hit(ro,l,f2,a2,b2,d2))L+=T*SL*nl*2.*(1.-SC);}}
  rd=cosd(n,vec2(w.w,u.w));if(dot(rd,fn)<=0.)break;sp=false;
  if(i>2){float q=min(.95,max(T.r,max(T.g,T.b)));if(r4().x>q)break;T/=q;}
 }return min(L,vec3(9.));}
void main(){sd=uvec4(uvec2(gl_FragCoord.xy),uint(fr),uint(fr)*7919u+17u);nx();nx();vec4 u=r4(),w=r4();vec2 px=(gl_FragCoord.xy-.5+vec2(u.x+u.y,u.z+u.w)*.75+.125)/res*2.-1.;vec3 d=normalize(fw+rt*px.x*tf*res.x/res.y+up*px.y*tf);vec3 fp=cp+d*(fd/dot(d,fw));float r=sqrt(w.x)*ap,a=6.2831853*w.y;vec3 ro=cp+(rt*cos(a)+up*sin(a))*r;vec3 c=trace(ro,normalize(fp-ro));if(any(isnan(c))||any(isinf(c)))c=vec3(0);o=vec4(c,1.);}`});
const tg=new T.WebGLRenderTarget(W,H,{type:T.FloatType,format:T.RGBAFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false});
const sc=new T.Scene(),oc=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2),mat);q.frustumCulled=false;sc.add(q);
const show=new T.RawShaderMaterial({glslVersion:T.GLSL3,depthTest:false,uniforms:{t:{value:tg.texture},ex:{value:1}},vertexShader:mat.vertexShader,fragmentShader:`precision highp float;uniform sampler2D t;uniform float ex;out vec4 o;vec3 f(vec3 x){return (x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);}void main(){vec4 a=texelFetch(t,ivec2(gl_FragCoord.xy),0);vec3 c=a.rgb/max(1.,a.a)*ex;vec3 k=c*c*(3.-2.*min(c,1.));c=mix(c,vec3(1)-exp(-c*1.9),smoothstep(.2,1.,max(c.r,max(c.g,c.b))));c=pow(clamp(c,0.,1.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.5);o=vec4(c,1);}`});
let n=0;rn.setRenderTarget(tg);rn.setClearColor(0,0);rn.clear();
window.proj=(x,y,z)=>{const v=new T.Vector3(x,y,z).sub(cam.p),d=v.dot(fw),t=Math.tan(cam.f*Math.PI/360);return[+(50+50*v.dot(rt)/d/t/(W/H)).toFixed(2),+(50-50*v.dot(up)/d/t).toFixed(2)]};
window.info={tris:g.attributes.position.count/3};
window.step=async(k,tiles=4)=>{const t0=performance.now();q.material=mat;rn.setRenderTarget(tg);tg.scissorTest=true;for(let i=0;i<k;i++){mat.uniforms.fr.value=n++;for(let y=0;y<tiles;y++){tg.scissor.set(0,Math.floor(H*y/tiles),W,Math.ceil(H/tiles)+0);const a=Math.floor(H*y/tiles),b=Math.floor(H*(y+1)/tiles);tg.scissor.set(0,a,W,b-a);rn.setRenderTarget(tg);rn.render(sc,oc)}
 const px=new Float32Array(4);rn.readRenderTargetPixels(tg,0,0,1,1,px);if(i%4===3)await new Promise(r=>setTimeout(r,0))}return{n,ms:Math.round(performance.now()-t0)}};
window.png=(ex=1)=>{show.uniforms.ex.value=ex;q.material=show;rn.setRenderTarget(null);rn.render(sc,oc);return rn.domElement.toDataURL('image/png')};window.ready=true;
