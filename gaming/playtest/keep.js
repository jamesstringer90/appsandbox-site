// Cinder Keep. Positive Z faces down the causeway. A reusable WebGL2 render target.
const {sin,cos,atan2,PI,min,max,abs,hypot}=Math
const clip=x=>max(0,min(1,x))
function ramp(t,a,b){let u=clip((t-a)/(b-a));return u*u*(3-2*u)}
const vs=`#version 300 es
in vec3 p;
in vec2 uv;
in vec2 surface;
out vec2 tc;
out vec3 pos;
flat out float tile;
out float gain;
uniform vec4 cam;
uniform float pitch;
void main(){
 vec3 v=p-cam.xyz;
 float d=dot(v.xz,vec2(sin(cam.w),cos(cam.w)));
 float x=dot(v.xz,vec2(cos(cam.w),-sin(cam.w)));
 gl_Position=vec4(x*.93,v.y*1.653+pitch*d,1.002*d-.12,d);
 tc=uv;pos=p;tile=surface.x;gain=surface.y;
 if(tile==9.)gl_Position=vec4(p.xy,.99995,1.);
 if(tile>=10.&&tile<=11.)gl_Position=vec4(p.xy,-.9999,1.);
}`
const fs=`#version 300 es
precision highp float;
in vec2 tc;
in vec3 pos;
flat in float tile;
in float gain;
uniform sampler2D stone,objects,beast,sky,weapon;
uniform float time,light;
uniform vec4 cam;
out vec4 color;
void main(){
 int id=int(tile);vec2 uv=tc;
 vec3 c;
 if(id==9){color=texture(sky,vec2(.5+(tc.x-.5)*.71+cam.w*.31,tc.y));return;}
 if(id<4){
  if(id==3)uv+=vec2(.02*sin(pos.z*3.+time*2.),time*.047);
  vec2 region=vec2(id%2,id/2);
  c=texture(stone,(region+clamp(fract(uv),.006,.994))*.5).rgb;
  if(id==3)c*=vec3(1.27,1.+.17*sin(time*3.+pos.x),.79);
  else{
   vec3 r=vec3(abs(pos.x),pos.y,mod(pos.z,30.));
   float glow=0.;
   for(int i=0;i<5;i++){
    vec3 a=i==0?vec3(3.1,1.55,3.):i==1?vec3(3.1,1.55,8.):i==2?vec3(2.05,1.68,13.):i==3?vec3(2.05,1.68,18.):vec3(2.5,1.7,22.);
    vec3 v=r-a;glow+=1./(1.+dot(v,v)*1.3);
   }
   float burn=glow*(1.52+.095*sin(time*9.+pos.x)+.056*cos(time*15.))
    +.8*smoothstep(1.35,2.45,r.x)*(1.-smoothstep(-.25,1.4,pos.y))
    +light*max(0.,1.-distance(pos,cam.xyz)*.19);
   c*=gain*vec3(.91,.95,1.1)+vec3(1.42,.47,.02)*burn;
   c+=vec3(.19,.035,.006)*burn;
  }
 }else if(id==12){c=vec3(1.,.28+gain*.58,.085);}
 else if(id==13){c=vec3(.05,.65,1.);}
 else{
  if(id==8){c=texture(beast,tc).rgb;}
  else if(id==10){c=texture(weapon,tc).rgb;}
  else{
   int j=id==11?3:id-4;
   c=texture(objects,(vec2(j%2,j/2)+clamp(uv,.01,.99))*.5).rgb;
  }
  if(c.g>.55&&c.g>c.r*1.44&&c.g>c.b*1.28)discard;
  if(id==8)c=mix(c,vec3(1.,.81,.48),gain);
  if(id==10)c+=vec3(.5,.23,.06)*light;
 }
 if(id<10)c=mix(c,vec3(.45,.116,.19),smoothstep(6.,36.,distance(pos,cam.xyz))*.88);
 color=vec4(c,1.);
}`
export async function createKeep(canvas){
 const gl=canvas.getContext('webgl2',{antialias:false,alpha:false})
 if(!gl)throw Error('WebGL 2 is required to run Cinder Keep.')
 const prog=gl.createProgram()
 for(const [kind,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s)
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
  gl.attachShader(prog,s)
 }
 gl.linkProgram(prog)
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog))
 gl.useProgram(prog)
 const loc=name=>gl.getUniformLocation(prog,name)
 const imgs=await Promise.all(['tiles','props','monster','sky','gun'].map(async name=>{
  const img=new Image();img.src=new URL(name+'.png',import.meta.url);await img.decode();return img
 }))
 imgs.forEach((img,i)=>{
  gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
  for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST)
  for(const p of [gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_S])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE)
  gl.uniform1i(loc(['stone','objects','beast','sky','weapon'][i]),i)
 })
 let out=[],world=gl.createBuffer(),moving=gl.createBuffer()
 function bind(buf){
  gl.bindBuffer(gl.ARRAY_BUFFER,buf)
  for(const [name,size,offset] of [['p',3,0],['uv',2,12],['surface',2,20]]){
   const a=gl.getAttribLocation(prog,name); gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,28,offset)
  }
 }
 function quad(a,b,c,d,id,l=1,w=1,h=1){
  out.push(...a,0,h,id,l,...b,w,h,id,l,...c,w,0,id,l,...a,0,h,id,l,...c,w,0,id,l,...d,0,0,id,l)
 }
 function wall(x,z,X,Z,y,h,l=1){
  quad([x,y,z],[X,y,Z],[X,y+h,Z],[x,y+h,z],0,l,hypot(x-X,z-Z)/2.75,h/2.75)
 }
 function slab(x,z,X,Z,y,l=1,id=1){
  quad([x,y,z],[X,y,z],[X,y,Z],[x,y,Z],id,l,abs(X-x)/2.35,abs(Z-z)/2.35)
 }
 function block(x,z,y,w,d,h,l=1){
  let a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2
  wall(a,c,b,c,y,h,l);wall(a,e,b,e,y,h,l*.73)
  wall(a,c,a,e,y,h,l*.7);wall(b,c,b,e,y,h,l*.77)
  slab(a,c,b,e,y+h,l);slab(a,c,b,e,y,l*.38)
 }
 function tower(x,z,w,h){
  block(x,z,-2,w,w,h+2,.73);block(x,z,h-.48,w+.36,w+.36,.48,1.1)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(i*j||i+j===0)block(x+i*w*.4,z+j*w*.4,h,w*.29,w*.29,.71,.84)
 }
 function plane(x,y,z,w,h,id,l=1,a=0){
  const dx=cos(a)*w/2,dz=-sin(a)*w/2
  quad([x-dx,y,z-dz],[x+dx,y,z+dz],[x+dx,y+h,z+dz],[x-dx,y+h,z-dz],id,l)
 }
 const fires=[]
 function fire(x,z,y){
  block(x,z,-1,.73,.73,y+1);block(x,z,y-.15,.91,.91,.2)
  fires.push([x,y,z])
 }
 function overlay(id,x,y,w,h){
  let l=x/240-1,r=l+w/240,b=1-(y+h)/135,t=b+h/135
  quad([l,b,0],[r,b,0],[r,t,0],[l,t,0],id)
 }
 overlay(9,0,-4,480,169)
 for(const z of [-30,0,30]){
  slab(-25,z,25,z+30,-.62,1,3)
  block(0,z+4.8,-1.2,8.4,10,1.2,.85)
  block(0,z+14.4,-1.2,4.34,9.3,1.2,.92)
  block(0,z+24.9,-1.2,8.4,10.2,1.2,.78)
  for(let s of [-1,1]){
   block(s*4.36,z+4.8,-1,1,10,2,.85)
   block(s*4.36,z+4.8,1,1.17,10,.17,1.25)
   for(let n of [0,5,10]){
    tower(s*4.32,z+n,1.52,4.5+n%2)
    plane(s*4.31,1.34,z+n-.79,1.38,2.52,6)
   }
   for(let n of [3,8])fire(3.1*s,z+n,.86)
   for(let n of [13,18])fire(2.05*s,z+n,1.03)
   for(let n of [2,10,18,23])tower(s*(n===10?12:9),z+n,2.8,n===10?6:4.4)
   for(let n of [10,15.5,19.5])block(s*2.07,z+n,-1,.44,.44,1.5)
   block(s*2.09,z+14.8,0,.24,9.8,.12,1.24)
   block(s*4.18,z+24.8,-2,1,10,7,.9)
   block(s*3.44,z+23.7,-1,3.16,1,8,.85)
   tower(s*4.2,z+23,1.5,8.5)
   plane(s*3.03,2.23,z+23.1,1.72,3.3,6)
   fire(s*2.5,z+22,1)
   for(let i=0;i<3;i++)block(s*(1.82-.23*i),z+25.5,3.35+.26*i,.47,4.8,.28,.68)
  }
  block(0,z+25.5,4.05,8.2,4.76,2.5,.78)
  block(0,z+23.27,5.72,8.4,1,.38,1.17)
  for(let j=-3;j<=3;j++)block(j,z+23.65,6.55,.65,.8,.85,.72)
 }
 bind(world);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(out),gl.STATIC_DRAW)
 const count=out.length/7
 out=[]
 const camLoc=loc('cam'),lightLoc=loc('light'),timeLoc=loc('time'),pitchLoc=loc('pitch')
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
 const shots=[1.16,2.31,4.86,6.19]
 function render(clock){
  const t=clock%15,u=t*PI*2/15
  const z=t*2-2.8*ramp(t,9,11.2)+2.8*ramp(t,11.2,14.95)
  const x=1.13*sin(u*2)*ramp(t,0,1)*(1-ramp(t,6,8))-.86*ramp(t,6.6,8.2)*(1-ramp(t,8.7,10))
  const y=1.49+.045*sin(u*29)
  let age=1,ammo=8
  for(const a of shots)if(t>=a){age=t-a;ammo--}
  if(t>13.3)ammo=8
  const recoil=clip(1-age*3.3)**2,flash=clip(1-age*7)
  const foes=[[-.99+sin(t*1.9)*.81,8.35-.95*t,2.31],[1.18+sin(t*2.1)*.79,17.8-.72*t,6.19]]
  let yaw=0
  for(let i=0;i<2;i++){
   let [fx,fz,end]=foes[i]
   let aim=ramp(t,i?2.39:0,i?3.68:.98)*(1-ramp(t,end+.11,end+.99))
   yaw+=aim*atan2(fx-x,fz-z)
  }
  yaw+=atan2(-.86-x,17.57-z)*ramp(t,6.4,7.54)*(1-ramp(t,8,8.74))
  yaw+=.16*ramp(t,8.67,9.38)*(1-ramp(t,9.38,10.21))
  gl.uniform4f(camLoc,x,y,z,yaw)
  gl.uniform1f(timeLoc,t);gl.uniform1f(lightLoc,flash)
  gl.uniform1f(pitchLoc,.006*sin(2*u)-recoil*.043+.08*ramp(t,6.5,7.8)*(1-ramp(t,8,9.3)))
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  bind(world);gl.drawArrays(gl.TRIANGLES,0,count)
  out.length=0
  for(let [fx,fy,fz] of fires)if(fz>z-3)plane(fx,fy,fz,1.16,1.41+.09*sin(fz*3+u*21),5,1,atan2(fx-x,fz-z))
  plane(0,4.3*ramp(t,10.95,12.1),23.12,3.74,4.08,2)
  plane(0,0,53.12,3.74,4.08,2)
  if(t<8.24)plane(-.86,.94+sin(u*10)*.09,17.57,.9,.9,4,1,yaw)
  function embers(fx,fy,fz,a,n,id){
   for(let j=0;j<n;j++){
    let v=(j*27.32)%3.4+1,sz=.02+.12*(1-a)
    plane(fx+v*a*cos(j*8),fy+v*a*sin(j*8)+a*(1-2*a),fz-a*(.4+j%3),sz,sz,id,j%4*.3,yaw)
   }
  }
  function enemy(fx,fz,end,now){
   const d=now-end,h=1.5+.16*sin(now*5)
   if(d<0){
    const size=2.8+.12*sin(now*8)
    plane(fx,h-size*.46,fz,size,size*.94,8,now>end-1.5?flash:0,yaw)
   }else if(d<.7){
    if(d<.27)plane(fx,h-1,fz,2.1,2.1,7,1,yaw)
    embers(fx,h,fz,d*1.3,50,12)
   }
  }
  for(let a of foes)enemy(...a,t)
  if(t>11){enemy(-.99,38.35,2.31,0);enemy(1.18,47.8,6.19,0);plane(-.86,.94+sin(u*10)*.09,47.57,.9,.9,4)}
  if(t>8.24&&t<9.1)embers(-.86,1.25,17.65,t-8.24,32,13)
  for(let i=0;i<70;i++){
   let a=(i*.387+t*.2)%1
   plane((i%2?1:-1)*(2.6+i%9*.38),a*3.6-.6,(i*8.57)%30+30*Math.floor((z+30-(i*8.57)%30)/30),.027,.045,12,.75,yaw)
  }
  const gunX=240+Math.round(5*sin(u*14)),gunY=165+Math.round(abs(sin(u*14))*5+20*recoil)
  if(age<.14)overlay(11,gunX-39,gunY-27,78,78)
  overlay(10,gunX-65,gunY,130,130)
  bind(moving);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(out),gl.DYNAMIC_DRAW)
  gl.drawArrays(gl.TRIANGLES,0,out.length/7)
  return {t,x,z,yaw,ammo,fire:age<.18,key:t>=8.24&&t<10.95,door:t>10.95,cleared:t>12.97}
 }
 return {render,props:imgs[1]}
}
