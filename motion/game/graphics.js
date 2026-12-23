const {vs,fs}=(()=>{
const vs=`#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 attr;
layout(location=3) in vec2 baked;
out vec2 st;
uniform mat4 vp;
// xy travel in mm, zw cosine and sine of wrist rotation (zero in standalone viewer).
uniform vec4 mousePose;
uniform vec3 hubs[15],axes[15];
uniform float time;
out vec3 P,N;
flat out int m;
out float bladeRadius;
void main(){
 st=baked/16384.;st.y=1.-st.y;
 P=position*.1;
 m=int(attr.x);
 if(m==38 && mousePose.z!=0.){
  vec2 center=vec2(-48.,-190.);
  vec2 local=P.xy-center;
  P.xy=center+mousePose.xy+mat2(mousePose.zw,-mousePose.w,mousePose.z)*local;
 }
 N=normal/63.;
 int i=int(attr.y);bladeRadius=0.;
 if(i>0){
  float rpm=(i>10?1750.:1450.)+36.*sin(float(i)*2.4);
  float omega=rpm*.104719755;
  float a=time*omega+float(i)-omega*float(gl_InstanceID)*.00048;
  N=cos(a)*N+sin(a)*cross(axes[i],N)+axes[i]*dot(axes[i],N)*(1.-cos(a));
  vec3 d=P-hubs[i];
  bladeRadius=length(d);
  P=hubs[i]+cos(a)*d+sin(a)*cross(axes[i],d)+axes[i]*dot(axes[i],d)*(1.-cos(a));
 }
 gl_Position=vp*vec4(P,1.);
}`;
const fs=`#version 300 es
precision highp float;
in vec3 P,N;
in vec2 st;
flat in int m;
in float bladeRadius;
uniform vec3 eye;uniform vec4 portal;
uniform vec4 mousePose;
uniform sampler2D wall,desk,keys,tower,game,ui,hud,monitor,mat,mouse;
uniform float time;
out vec4 outColor;
const vec3 neon[5]=vec3[5](vec3(.29,.89,1.),vec3(.38,.58,1.),vec3(.76,.43,1.),vec3(1.,.25,.76),vec3(1.,.31,.47));
float glint(vec3 v,vec3 n,vec3 l,float p){return pow(max(0.,dot(n,normalize(v+normalize(l)))),p);}
float rnd(vec2 uv){return fract(52.982*fract(dot(uv,vec2(.06711,.005837))));}
vec3 rgb(vec3 p,vec3 c,vec3 color,float radius){vec3 q=(p-c)/radius;return color/(1.+dot(q,q));}
// The mat top is a rotated UV island. Recover the clean cloth across the
// original footprint and carry its baked contact shadow with the mesh.
vec2 clothUV(vec2 q){
 return vec2(.60110,.48005)-q.yx*vec2(.0007113,.0008126);
}
vec3 unshadowed(vec2 q){
 vec3 a=textureLod(mat,clothUV(vec2(-78.,q.y)),1.).rgb;
 vec3 b=textureLod(mat,clothUV(vec2( 78.,q.y)),1.).rgb;
 return mix(a,b,clamp(q.x/156.+.5,0.,1.));
}
float footprint(vec2 q){
 return 1.-smoothstep(.79,1.,length(q/vec2(76.,110.)));
}
vec3 movingShadow(vec3 col){
 vec2 original=P.xy-vec2(-48.,-190.);
 vec2 q=mat2(mousePose.z,-mousePose.w,mousePose.w,mousePose.z)*(original-mousePose.xy);
 float oldMask=footprint(original),mask=footprint(q);
 if(oldMask>0.)col=mix(col,unshadowed(original),oldMask);
 if(mask>0.){
  vec3 shadow=textureLod(mat,clothUV(q),.55).rgb;
  vec3 transmittance=clamp(shadow/max(unshadowed(q),vec3(.035)),.015,1.);
  col*=mix(vec3(1.),transmittance,mask);
 }
 return col;
}
void main(){
 if(m>=32){
  vec3 col;
  if(m==32)col=texture(wall,st).rgb;
  else if(m==33)col=texture(desk,st).rgb;
  else if(m==34)col=vec3(.05);
  else if(m==35)col=texture(tower,st).rgb;
  else if(m==36)col=texture(monitor,st).rgb;
  else if(m==37){
   col=texture(mat,st).rgb;
   if(mousePose.z!=0.&&P.z>3.95)col=movingShadow(col);
  }
  else col=texture(mouse,st).rgb;
  float g=dot(col,vec3(.24,.6,.16));
  col=mix(vec3(g),col,m==32?1.23:1.16);
  if(m==32)col=col*1.035;
  if(m==37)col+=.012*(rnd(P.xy*.52)-.5);
  if(m==36)col+=.009;
  if(m==33&&P.z<.5&&P.z>-.5){
    vec2 q=(P.xy-vec2(784.,-195.))/vec2(100.,110.);
    col+=vec3(.19,.04,.27)*exp(-dot(q,q));
  }
  col+=.008*(rnd(gl_FragCoord.xy)-.5);
  outColor=vec4(col,1.);return;
 }
 vec3 v=normalize(eye-P);
 vec3 n=normalize(N+vec3(0.,0.,.0001));if(dot(v,n)<0.)n=-n;
 vec3 c=vec3(.02,.024,.043);
 float a=1.;
 float f=pow(clamp(1.-dot(n,v),0.,1.),3.);
 float d=clamp(dot(n,normalize(vec3(-.5,-.64,1.))),0.,1.);
 float spot=glint(v,n,vec3(-.5,-.4,1.),18.);
 if(m==4||m==5){
  vec2 uv=vec2((P.x-(m==4?-557.:61.))/590.42,(294.93-P.z)/333.72)+.5;
  if(m==4){uv=(uv-portal.xy)/portal.zw;
   c=texture(game,vec2(uv.x,1.-uv.y)).rgb;
   vec4 h=texture(hud,uv);c=mix(c,h.rgb,h.a);
  }else c=texture(ui,uv).rgb*1.13;
  c+=.008+f*vec3(.034,.041,.06);
 }else if(m==8){
  c=mix(neon[1],neon[3],.5+.5*sin(P.x*.036+P.z*.02));
 }else if(m==9||m==10){
  c=vec3(.016,.018,.036)+.016*d+.03*spot+.022*f;
  if(m==9&&P.y>105.&&n.y>0.)c+=vec3(.33,.32,.46)*n.y;
 }else if(m>=11&&m<=14){
  // The only keyboard map is the cropped, single-channel PRO X 60 legend mask.
  float micro=(rnd(floor(P.xy*9.+P.z*vec2(8.,3.)))-.5);
  float grain=1.-smoothstep(.04,.44,length(fwidth(P)));
  vec3 normal=normalize(n+vec3(.07,-.045,.03)*micro*grain);
  float u=clamp((P.x+465.)/288.,0.,1.);
  vec3 led=mix(vec3(.11,.81,1.),vec3(.55,.26,1.),smoothstep(.02,.54,u));
  led=mix(led,vec3(1.,.16,.52),smoothstep(.58,1.,u));
  float sideLight=glint(v,normal,vec3(.4,.9,.7),25.);
  float leftLight=glint(v,normal,vec3(-.55,.75,.49),40.);
  float top=smoothstep(.16,.9,n.z);
  c=vec3(.026,.027,.037)+vec3(.045,.047,.058)*(.42*d+.58*top);
  c+=vec3(.06,.065,.097)*sideLight+vec3(.08,.044,.115)*leftLight;
  c+=vec3(.05,.06,.08)*f+grain*micro*.022;
  if(m==11){
    float mask=texture(keys,st).r; if(st.x<.048&&st.y<.185)mask=clamp((1.-mask)*9.,0.,1.);
    c+=led*(.043*(1.-top)+.012)+mix(led,vec3(1.),.24)*min(1.4,mask*2.3);
  }else if(m==13||m==14)c+=led*(m==13?.16:.25);
 }else if(m>=20&&m<=24){
  c=neon[m-20]*(1.42+.065*sin(time*1.4+P.z*.01));
 }else if(m>=25&&m<=28){
  float w=abs(dot(n,v));
  float edge=smoothstep(23.,51.,bladeRadius);
  c=(bladeRadius>0.&&m==26&&P.z>140.&&P.z<223.?vec3(.075,.108,.18):neon[m-25])*(.46+.30*w+.26*edge)+.054+.11*w*w+.09*edge;
  a=.19;
 }else if(m==29||m==30){
  c=m==29?vec3(.55,.86,1.):vec3(.73,.78,.9);
 }else if(m==31){
  // Two distinct panes of tinted glass. Reflected strips move with the eye.
  bool front=abs(n.x)>.8;
  vec3 norm=front?vec3(.951057,-.309017,0.):vec3(-.309017,-.951057,0.);
  if(dot(norm,v)<=0.)discard;
  vec3 r=reflect(-v,norm);
  float fres=.045+.955*pow(1.-max(dot(norm,v),0.),5.);
  vec2 corner=P.xy-vec2(864.3,-128.9);
  float u=front?dot(corner,vec2(.309017,.951057)):dot(corner,vec2(-.951057,.309017));
  float border=min(min(u,(front?189.:473.)-u),min(P.z-40.,458.-P.z));
  float rim=1.-smoothstep(.6,2.6,border);
  vec3 sky=mix(vec3(.062,.087,.18),vec3(.46,.66,.9),smoothstep(-.3,.33,r.z));
  float h=atan(r.x,-r.y)+r.z*.36;
  float panel=front?min(abs(h-2.65),abs(h-2.25)):min(abs(h+.553),abs(h+.89));
  float strip=1.-smoothstep(.006,.009,panel);
  float softbox=(1.-smoothstep(.022,.08,panel))*smoothstep(-.33,-.05,r.z);
  float returnLight=exp(-abs(h+(front?-2.55:.726))*98.);
  vec3 tint=mix(vec3(.07,.04,.14),vec3(.08,.24,.54),smoothstep(100.,460.,P.z));
  vec3 spec=vec3(.63,.83,1.)*(strip*.38+softbox*.45+returnLight*.32);
  spec+=vec3(.43,.55,.84)*exp(-abs(r.z+.137)*42.);
  spec+=vec3(.08,.16,.38)*exp(-abs(u-9.)*.04);
  vec3 pp=P+v*((P.y-57.)/max(-v.y,.15));
  vec2 span=vec2(pp.x-825.,mod(pp.z-66.,120.)-60.);
  float rad=length(span);
  vec3 glow=mix(vec3(1.,.02,.24),vec3(.07,.68,1.),smoothstep(176.,372.,pp.z));
  if(pp.z>65.&&pp.z<428.)spec+=glow*.69*exp(-abs(rad-50.)*.094);
  spec+=vec3(0.,.65,1.)*.87*exp(-abs(length(pp.xz-vec2(566.,305.))-31.)*.061);
  a=min(.63,.089+.50*fres+(front?.081:0.)+.17*rim+.055*softbox);
  float edgeLight=exp(-abs(u-2.)*.28);
  float sheen=(front?.7:1.)*(strip*.36+softbox*.4);
  c=tint*.31+sky*(.48+.39*fres)+spec*(front?.51:.8)+rim*vec3(.28,.48,.62)+edgeLight*vec3(.14,.32,.51);
  a=min(.69,a+.14*sheen+.08*edgeLight);
 }else{
  float tone=m==13?.27:m==14?.157:m==15?.425:m==16?.09:m==17?.07:m==18?.32:m==19?.077:.048;
  vec3 light=vec3(.46,.48,.76)+d*vec3(.38,.39,.5);
  if(P.x>325.){
   light+=rgb(P,vec3(550,70,310),vec3(.06,.97,1.57),65.);
   light+=rgb(P,vec3(663,70,320),vec3(.83,.27,1.8),74.);
   light+=rgb(P,vec3(840,50,133),vec3(1.9,.0,.51),81.);
   light+=rgb(P,vec3(840,50,378),vec3(.01,.87,1.8),91.);
   light+=rgb(P,vec3(660,-24,55),vec3(.16,.41,1.75),108.);
   light+=rgb(P,vec3(685,-34,412),vec3(.11,.65,1.25),110.);
  }
  c=light*(tone+.035*f+.048*spot);
  if(m==16)c*=.85+.11*sin((P.x+P.y-P.z)*3.);
  if(m==18)c*=vec3(1.,.55,.25);
 }
 outColor=vec4(c,a);
}`

return {vs,fs}})();
const {layout}=(()=>{
const layout=[123148, 347613, 347601, [[828.62958, 65.60235, 126.0, -0.30902, -0.95106, -0.0], [544.6748, 62.18177, 410.00003, 0.0, 0.0, -1.0], [544.6748, 62.18177, 55.0, 0.0, 0.0, 1.0], [828.62958, 65.60235, 246.0, -0.30902, -0.95106, -0.0], [658.80164, 25.09973, 410.00003, 0.0, 0.0, -1.0], [658.80164, 25.09973, 55.0, 0.0, 0.0, 1.0], [828.62958, 65.60235, 366.00003, -0.30902, -0.95106, -0.0], [772.92834, -11.98231, 410.00003, 0.0, 0.0, -1.0], [772.92834, -11.98231, 55.0, 0.0, 0.0, 1.0], [459.34073, 97.26873, 312.0, 0.95106, -0.30902, -0.0], [517.04615, 77.46763, 153.0, 0.0, 0.0, -1.0], [623.56448, 42.85773, 153.0, 0.0, 0.0, -1.0], [730.08281, 8.24783, 153.0, 0.0, 0.0, -1.0], [730.08281, 8.24783, 214.0, 0.0, 0.0, 1.0]], 337491]
return {layout}})();
const {createKeep}=(()=>{
// Hell Owes Me. Positive Z faces down the causeway. A reusable WebGL2 render target.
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
uniform float pitch,tilt;
void main(){
 vec3 v=p-cam.xyz;
 float d=dot(v.xz,vec2(sin(cam.w),cos(cam.w)));
 float x=dot(v.xz,vec2(cos(cam.w),-sin(cam.w)));
 float height=v.y*cos(tilt)-d*sin(tilt);
 d=d*cos(tilt)+v.y*sin(tilt);
 gl_Position=vec4(x*.93,height*1.653+pitch*d,1.00045*d-.12,d);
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
uniform float time,light,editLamp;
uniform vec4 pathLights[10];
uniform bool lightPass;
uniform float pitch,tilt;
uniform bool missingFlag;
uniform vec4 cam;
out vec4 color;
void main(){
 int id=int(tile);vec2 uv=tc;
 vec3 c;
 if(id==9){
  // Invert the same projection and view rotation as the masonry, per ray.
  // The sky has a world-space heading. Translation and view bob never move it.
  vec2 ndc=tc*vec2(2.,-2.)+vec2(-1.,1.);
  float x=ndc.x/.93, height=(ndc.y-pitch)/1.653;
  float depth=cos(tilt)-height*sin(tilt);
  float up=sin(tilt)+height*cos(tilt);
  float az=cam.w+atan(x,depth);
  float altitude=atan(up,length(vec2(x,depth)));
  float longitude=1.-abs(mod(.5+az/3.14159265,2.)-1.);
  float latitude=.86-altitude*1.38;
  vec3 ember=texture(sky,vec2(longitude,clamp(latitude,0.,1.))).rgb;
  // Keep the sun and flame bands. Char smoke replaces violet in the shadow ramps.
  float smoke=dot(ember,vec3(.27,.61,.12));
  vec3 flames=vec3(ember.r,max(ember.g,.23*ember.r),min(ember.b,ember.g*.78));
  vec3 horizon=mix(vec3(smoke),flames,smoothstep(.04,.58,ember.r-ember.b));
  float fade=max(smoothstep(.51,.87,altitude),1.-smoothstep(-.17,-.06,altitude));
  fade=max(fade,1.-smoothstep(-3.,-.75,cam.y));
  color=vec4(mix(horizon,vec3(.035,.027,.056),fade),1.);return;}
 if(id==3&&cam.y<-.62)discard;
 if(id<4){
  if(id==3)uv+=vec2(.02*sin(pos.z*3.+time*2.),time*.047);
  vec2 region=vec2(id%2,id/2);
  c=texture(stone,(region+clamp(fract(uv),.006,.994))*.5).rgb;
  if(id==3)c*=vec3(1.12,1.+.17*sin(time*3.+pos.x),.82);
  else{
   vec3 r=vec3(abs(pos.x),pos.y,mod(pos.z,30.));
   float glow=0.;
   for(int i=0;i<5;i++){
    vec3 a=i==0?vec3(3.1,1.55,3.):i==1?vec3(3.1,1.55,8.):i==2?vec3(2.05,1.68,13.):i==3?vec3(2.05,1.68,18.):vec3(2.5,1.7,22.);
    if(missingFlag)a.y+=1.18;
    vec3 v=r-a;glow+=1./(1.+dot(v,v)*1.3);
   }
   float burn=(lightPass?0.:glow)*(1.52+.095*sin(time*9.+pos.x)+.056*cos(time*15.))
    +.8*smoothstep(1.35,2.45,r.x)*(1.-smoothstep(-.25,1.4,pos.y))
    +light*max(0.,1.-distance(pos,cam.xyz)*.19);
   if(id<2)c=vec3(dot(c,vec3(.3,.59,.11)));
   c*=gain*.94+vec3(1.12,.51,.13)*burn;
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
  // Preserve the cutout silhouette and mounting rod. Only the flag cloth
  // loses its albedo. The wall, deck, torches and sky use their normal maps.
  if(id==6 && missingFlag && uv.y>.127){
   float check=mod(floor(uv.x*7.)+floor(uv.y*13.),2.);
   color=check<.5 ? vec4(1.,0.,1.,1.) : vec4(18./255.,0.,23./255.,1.);
   return;
  }
  if(id==8)c=mix(c,vec3(1.,.81,.48),gain);
  if(id==10)c+=vec3(.5,.23,.06)*light;
 }
 if(id<10){
  float under=1.-smoothstep(-3.,-.5,cam.y);
  float dist=distance(pos,cam.xyz);
  c=mix(c,vec3(.30,.29,.28),smoothstep(6.,36.,dist)*.88*(1.-under));
  c=mix(c,vec3(.035,.027,.056),under*smoothstep(40.,150.,dist));
 }
 if(lightPass && id<9){
  float gate=editLamp*(1.-smoothstep(0.,5.,distance(pos,vec3(0.,2.8,22.25))));
  float pool=0.;
  for(int i=0;i<10;i++){
   vec4 p=pathLights[i];
   vec3 r=pos-p.xyz;
   float d2=dot(r,r);
   pool+=p.w*max(0.,1.-d2/14.44)/(1.+.56*d2);
  }
  if(id==5)c*=.22+min(1.,pool);
  else if(id!=3){
   c*=vec3(.41,.44,.53);
   c+=(.38+c)*vec3(1.,.65,.22)*gate*.52;
   c+=(.56+c)*vec3(1.,.43,.075)*pool*1.22;
   // Roll off overlapping pools at the gate to keep the stone and wood visible.
   vec3 high=max(c-.58,vec3(0.));
   c=min(c,vec3(.58))+.39*high/(high+.39);
  }
 }else if(editLamp>=0. && id<9){
  float d=distance(pos,vec3(0.,2.8,22.25));
  c*=.65;
  c+=(.3+c)*vec3(1.,.64,.2)*editLamp*(1.-smoothstep(0.,5.,d))*.51;
 }
 color=vec4(c,1.);
}`
async function createKeep(gl){
 if(!gl)throw Error('WebGL 2 is required to run Hell Owes Me.')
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
  const img=new Image();img.src=name+'.png';await img.decode();return img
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
 overlay(9,0,0,480,270)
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
   plane(s*2.76,1.72,z+23.12,2.08,3.97,6)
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
 const missingLoc=loc("missingFlag"),tiltLoc=loc("tilt")
 // Sweep the floor spans at 120 Hz. Once below the floor we fall freely
 // until the tester terminates the run. No checkpoint teleport.
 const forward=t=>t*2-2.8*ramp(t,9,11.2)+2.8*ramp(t,11.2,14.95)
 function walk(broken){
  const frames=[]
  let z=0,y=0,vy=0,minY=0,fall=-1
  for(let i=0;i<=1920;i++){
   let time=i/120
   if(i)z+=forward(time)-forward(time-1/120)
   const floor=!(broken && z>=23.75 && z<28.9)
   if(!floor&&fall<0)fall=time
   const old=y
   vy-=23/120;y+=vy/120
   if(floor&&old>=0&&y<=0){y=0;vy=0}
   minY=min(minY,y)
   const tilt=fall<0?0:.52*ramp(time,fall+.32,fall+.86)+.94*ramp(time,fall+.85,fall+2.35)
   frames.push({z,y,vy,grounded:floor&&y===0,minY,tilt,fall})
  }
  return frames
 }
 const paths=[walk(false),walk(true)]

 const lampLoc=loc('editLamp'),pathLoc=loc('pathLights[0]'),passLoc=loc('lightPass')
 const lightData=new Float32Array(40)
 function render(clock,missing=false,edit=null){

  gl.useProgram(prog);gl.bindVertexArray(null)
  gl.uniform1f(lampLoc,edit?edit.energy:-1)
  gl.uniform1i(passLoc,edit?.values?1:0)
  if(edit?.values){
   for(let i=0;i<10;i++){
    lightData.set(edit.positions[i+1],4*i)
    lightData[4*i+3]=edit.values[i+1]
   }
   gl.uniform4fv(pathLoc,lightData)
  }
  gl.uniform1i(missingLoc,missing?1:0)
  const t=missing?min(clock,16):clock%15,u=t*PI*2/15
  const pose=paths[+missing][Math.floor(t*120)],z=pose.z
  gl.uniform1f(tiltLoc,pose.tilt)
  const x=1.13*sin(u*2)*ramp(t,0,1)*(1-ramp(t,6,8))-.86*ramp(t,6.6,8.2)*(1-ramp(t,8.7,10))
  const y=pose.y+1.49+.045*sin(u*29)
  let age=1,ammo=8
  for(const a of shots)if(t>=a){age=t-a;ammo--}
  if(t>14.85&&!missing)ammo=8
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
  if(edit){
   gl.uniform4f(camLoc,edit.x,edit.y,edit.z,edit.yaw)
   gl.uniform1f(tiltLoc,edit.tilt)
  }else gl.uniform4f(camLoc,x,y,z,yaw)
  gl.uniform1f(timeLoc,t);gl.uniform1f(lightLoc,flash)
  gl.uniform1f(pitchLoc,edit?0:.006*sin(2*u)-recoil*.043+.08*ramp(t,6.5,7.8)*(1-ramp(t,8,9.3)))
  gl.clearColor(.04,.012,.065,1)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  bind(world);gl.drawArrays(gl.TRIANGLES,0,count)
  out.length=0
  // The bad level used a world offset for socket-relative flame sprites.
  const lift=missing?1.18:0
  let torchGap=0
  for(let [fx,fy,fz] of fires)if(fz>(edit?edit.z:z)-3){
   const bottom=fy+lift
   if(fz>z&&fz-z<8)torchGap=max(torchGap,bottom-(fy+.05))
   plane(fx,bottom,fz,1.16,1.41+.09*sin(fz*3+u*21),5,1,atan2(fx-(edit?edit.x:x),fz-(edit?edit.z:z)))
  }
  plane(0,4.3*ramp(t,10.95,12.1),23.12,3.74,4.08,2)
  plane(0,0,53.12,3.74,4.08,2)
  if(t<8.24)plane(-.86,.94+sin(u*10)*.09,17.57,.9,.9,4,1,yaw)
  function embers(fx,fy,fz,a,n,id){
   for(let j=0;j<n;j++){
    let v=(j*27.32)%3.4+1,sz=(id===13?.17:1)*(.02+.12*(1-a))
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
  if(!edit)overlay(10,gunX-65,gunY,130,130)
  bind(moving);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(out),gl.DYNAMIC_DRAW)
  gl.drawArrays(gl.TRIANGLES,0,out.length/7)
  return {t,x,z,yaw,pose,torchGap,ammo,fire:age<.18,key:t>=8.24&&t<10.95,door:t>10.95,cleared:z>=24.3&&pose.grounded}
 }
 return {render,props:imgs[1]}
}

return {createKeep}})();
const {hud,qa,display}=(()=>{
function panel(w,h){
 let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')
}
const hud=panel(480,270),qa=panel(1440,810)
hud.imageSmoothingEnabled=false
const numbers=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111']
function rect(x,y,w,h,c){hud.fillStyle=c;hud.fillRect(x,y,w,h)}
function digits(x,y,n){
 for(const ch of String(n).padStart(2,'0')){
  const bits=numbers[+ch]
  for(let d=1;d>=0;d--)for(let k=0;k<15;k++)if(+bits[k])rect(x+k%3*3+d,y+Math.floor(k/3)*3+d,3,3,d?'#200d13':k>8?'#ffbb55':'#fff1b4')
  x+=12
 }
}
function display(s,props){
 const {t,key,fire,ammo}=s
 hud.clearRect(0,0,480,270)
 const tint=hud.createRadialGradient(240,135,119,240,135,291)
 tint.addColorStop(0,'#08080800');tint.addColorStop(1,'#08080891')
 rect(0,0,480,270,tint)
 for(let x of [10,407]){
  rect(x,238,63,25,'#130d19e0');rect(x,237,63,1,'#d8934a');rect(x,263,63,1,'#502334')
 }
 rect(17,248,13,6,'#d22e38');rect(21,244,5,14,'#d22e38');rect(17,248,13,1,'#ff9a65');rect(21,244,5,1,'#ff9a65')
 digits(34,243,100)
 for(let i=0;i<3;i++){let x=414+i*6;rect(x,247,5,11,'#b05222');rect(x+1,244,3,12,'#ffa73c');rect(x+1,246,1,9,'#fff5b6')}
 digits(440,243,ammo)
 for(let a of [-1,1]){
  rect(239+a*6,135,3,1,'#fffce4');rect(240,134+a*6,1,3,'#fffce4')
 }
 if(key){
  let img=props
  hud.drawImage(img,0,0,80,80,435,11,31,31)
  if(t<8.38)rect(0,0,480,270,'#07efff25')
 }
 const {y,vy,grounded}=s.pose
 const falling=y<0
 // The playtest shows the player's position as the gate floor gives way.
 const state=grounded?'GROUND':'FALL'
 const color=falling?'#ff7757':'#90edbb'
 const area=s.z<9.75?'YARD':s.z<18?'BRIDGE':'GATE'
 hud.save()
 hud.translate(0,146)
 rect(7,7,150,75,'#07090dea')
 hud.font='bold 15px monospace'
 const line=(v,x,y,ink='#ffffff')=>{hud.fillStyle=ink;hud.fillText(v,x,y)}
 line(area,14,23,'#d5dae2');line(state,93,23,color)
 const value=v=>(Math.abs(v)<.005?0:v).toFixed(2)
 line('X '+value(s.x),14,41)
 line('Z '+value(s.z),86,41)
 line('Y '+value(y)+' m',14,59,color)
 line('VY '+value(vy)+' m/s',14,77)
 hud.restore()
 const stage=falling?'Below the map':t<2.31?'Clear the courtyard':t<6.19?'Clear the bridge':t<8.24?'Collect the key':t<10.8?'Approach the gate':t<12.1?'Unlock the gate':!s.cleared?'Cross the threshold':'Gate cleared'
 const turn=Math.abs(s.yaw)>.04
 const input=t>=10.8&&t<11.17?'A':fire?'RT':turn?'LS ↑   RS '+(s.yaw<0?'←':'→'):'LS ↑'
 return {stage,input}
}

return {hud,qa,display}})();
