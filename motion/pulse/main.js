'use strict';
const board=document.querySelector('canvas');
const gl=board.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
async function imageFile(name){
 const im=new Image();im.src=name;
 try{await im.decode()}catch(e){throw Error(name+' decode failed')}
 return im
}
function program(v,f){
 const p=gl.createProgram();
 for(let [k,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
 const sh=gl.createShader(k);gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(sh);
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));gl.attachShader(p,sh)
 }
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
 const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const name=gl.getActiveUniform(p,i).name;u[name]=gl.getUniformLocation(p,name)}
 return {p,...u}
}
function texture(im,mip=false){
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
 if(im)update(tex,im,mip);return tex
}
function update(tex,im,mip=false){
 gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
 if(mip)gl.generateMipmap(gl.TEXTURE_2D);
}
function mesh(v,ind,stride){
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);
 for(const [kind,data] of [[gl.ARRAY_BUFFER,v],[gl.ELEMENT_ARRAY_BUFFER,ind]]){
 gl.bindBuffer(kind,gl.createBuffer());gl.bufferData(kind,data,gl.STATIC_DRAW)}
 for(let i=0;i<stride/3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.SHORT,false,stride*2,i*6)}
 return (wire=false)=>{gl.bindVertexArray(vao);gl.drawElements(wire?gl.LINES:gl.TRIANGLES,ind.length,ind.BYTES_PER_ELEMENT===2?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT,0)}
}
async function init(){
 if(!gl)throw Error('This scene needs WebGL 2. Enable hardware acceleration to view it.');
 const [studio,path,atlas,symbols]=await Promise.all([
  makeStudio(),fetch('path.json').then(r=>r.json()),imageFile('mac-ui.svg'),imageFile('symbols.svg')
 ]);
 const mac=(w,h,app='Finder',scale=2)=>macDesktop(atlas,w,h,app,scale);
 const ui={symbols};
 const maxDimension=2560;
 const term=terminal(mac(1600,1034,'Terminal',maxDimension/1600));
 const screen=manager(ui,mac(960,540,'App Sandbox'),mac(478,250.5,'Final Cut Pro'));
 // The laptop is mipmapped on upload. Use linear interpolation within and between levels.
 const laptop=texture(null,true),monitor=texture(),background=texture();
 const cursors=Array.from({length:32},(_,i)=>texture(pointer((i>>1)%4,i%2,i&8,i&16),true));

 const plane=program(`
 uniform vec4 origin,axisX,axisY,region;out vec2 uv;
 void main(){
 uv=vec2(gl_VertexID%2,gl_VertexID/2);vec2 p=region.xy+region.zw*uv;
 gl_Position=origin+axisX*p.x+axisY*p.y;
 }`,`in vec2 uv;out vec4 color;uniform sampler2D surface;
 void main(){color=texture(surface,uv);}`);
 const cans=program(`
 layout(location=0) in vec3 position;
 layout(location=1) in vec3 normal;
 layout(location=2) in vec3 config;
 uniform vec4 origin,axisX,axisY,placement;
 uniform vec3 state;
 out vec3 N,P,localPos;flat out int material;
 uniform vec3 pivot; uniform vec4 parts[31]; // x/y drag offsets, explode distance, visibility
 flat out int group;
 out vec2 pixel;
 void main(){
 vec3 v=position/16000.,attrs=config/16000.;
 localPos=v;material=int(round(attrs.x*10.));
 float gap=abs(attrs.y);
 int unit=gap<.15?0:gap<.4?1:gap<.7?2:gap<1.1?3:4;
 group=gap>0.?4+unit+(attrs.y>0.?5:0):(attrs.z>.4?1:attrs.z>.1?0:(v.x<0.?2:3));
 bool inner=attrs.x>.95;
 if(inner){group=int(round(attrs.y*100.));material=int(round((attrs.x-1.)*20.));}
 vec4 part=parts[group];
 if(part.w<.5){gl_Position=vec4(2,2,2,1);return;}
 if(inner){
  if(group==30)v.x+=mix(parts[15].z,parts[18].z,smoothstep(.635,.804,v.x));
  else v.x+=part.z;
 }
 else {v.x+=attrs.y*part.z;v.z+=attrs.z*part.z;}
 v-=pivot;
 float a=placement.w,b=state.y;
 mat3 spin=mat3(cos(a),0.,sin(a),-sin(a),0.,cos(a),0.,1.,0.);
 mat3 tilt=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));
 mat3 rot=tilt*spin;
 P=rot*v;N=rot*normal/16000.;
 pixel=placement.xy+part.xy+P.xy*vec2(1.,-1.)*placement.z*mix(4.8/(4.8-P.z),1.,state.x);
 vec2 px=pixel/vec2(960.,540.);
 gl_Position=origin+axisX*px.x+axisY*px.y;
 gl_Position.z=-P.z*.25*gl_Position.w;
 }`,`
 uniform sampler2D printMap;in vec3 N,P,localPos;flat in int material;flat in int group;in vec2 pixel;
 uniform vec4 clipBox,finish,look;
 uniform int selected;
 uniform vec3 state;out vec4 color;
 float shine(vec3 n,vec3 l,float p){return pow(max(0.,dot(n,normalize(l+vec3(0,0,1)))),p);}
 void main(){
 if(any(lessThan(pixel,clipBox.xy))||any(greaterThan(pixel,clipBox.zw)))discard;
 if(group==30 && look.w>0. && (-.205-localPos.z)>.31*(1.-look.w))discard;
 if(look.x>0.5){color=vec4(.99,.5,.08,1.);return;}
 vec3 n=normalize(N);if(n.z<0.)n=-n;
 vec3 key=normalize(vec3(-.45,.8,.55)),fill=normalize(vec3(.82,.38,.27));
 float k=max(0.,dot(n,key)),f=max(0.,dot(n,fill)),fres=pow(1.-n.z,3.);
 vec3 base=vec3(.99,.297,.066);
 if(material==0)base=vec3(.96,.265,.079);
 if(material==2)base=vec3(.86,.834,.811);
 if(material==3||material==4)base=vec3(.119,.086,.079);
 if(material==5)base=vec3(1.,.505,.25);
 if(material==6)base=vec3(.028,.52,.34);
 if(material==7)base=vec3(1.,.79,.27);
 if(material==8)base=vec3(.20,.235,.27);
 if(material==9)base=vec3(.39,.43,.49);
 if(material==10)base=vec3(.75,.31,.06);
 if(material==11)base=vec3(.65,.45,.29);
 if(material==12)base=vec3(.96,.945,.83);
 if(material==13)base=vec3(.98,.064,.021);
 float rough=material==0?14.:64.;
 vec3 lit=base*(.42+.53*k+.33*f+.08*n.y);
 float edge=pow(max(0.,dot(n,normalize(vec3(.3,.82,-.4)))),5.);
 lit+=vec3(1.,.96,.94)*((material==0?.145:.51)*shine(n,key,rough)+.24*shine(n,fill,rough*2.)+.48*edge+.21*fres);
 vec3 R=reflect(vec3(0,0,-1),n);
 if(material==2||material==5){
 lit*=.75+.24*sin(6.*R.y+1.8*R.x)+.24*pow(abs(R.x),4.);
 lit+=.28*smoothstep(.7,.9,R.y)+.08;
 }
 if(material==0)lit+=.026*(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.)-.5);

 vec2 yz=vec2(-localPos.y,-(localPos.z+.435));
 float radius=length(yz),phi=atan(yz.y,yz.x);
 if(group==18){
 vec2 uv=yz/.674+.5;uv.x*=.5;
 lit=texture(printMap,uv).rgb*(.82+.3*k+.08*f)+.11*shine(n,key,32.)+.20*fres;
 }
 if(group==19&&material==3){
 vec2 p=vec2(abs(yz.x)-.11,yz.y);
 float line=step(.003,mod(p.x*1.0+sin(p.y*220.)*.0005,.006));
 float a=step(abs(p.x),.036)*step(abs(p.y+.008),.025)*step(.008,mod(p.y+.082,.015))*line;
 lit=vec3(.085,.094,.114)+.115*k+.10*fres+.38*a+.25*step(length(p-vec2(-.043,-.058)),.006);
 }
 if(group==26&&(material==2||material==8)&&abs(localPos.y)<.193&&localPos.x<-.801&&localPos.z<-.19){
 vec2 uv=vec2(localPos.y/.384+.5,-(localPos.z+.435)/.482+.5);
 uv.x=.5+.5*clamp(uv.x,0.,1.);
 lit=texture(printMap,uv).rgb*(.82+.22*k+.1*f)+.12*shine(n,key,55.);
 }
 if((group==15||group==25)&&material==9){
 float rib=sin(phi*32.+radius*68.);
 lit*=.84+.13*cos(radius*107.)+.115*rib*smoothstep(.103,.16,radius);
 lit+=.4*pow(abs(cos(phi+.88)),6.);
 }
 if((group==17||group==25)&&material==2&&radius<.18&&localPos.x>.70){
 lit*=.76+.23*sin(phi*2.4)+.08*cos(radius*1220.);
 }
 if(group==14&&material==4&&radius>.32&&radius<.366)lit*=.25+.8*smoothstep(.36,.41,abs(sin(phi*17.)));
 float coat=material==0?finish.x:material==1?finish.y:material==2||material==5?finish.z:finish.w;
 vec3 clay=vec3(.84,.855,.89)*(.42+.5*k+.15*f)+.08*edge;
 lit=mix(clay,lit,coat);
 if((selected & (1<<group))!=0)lit=mix(lit,vec3(.12,.64,1.),.37+.48*fres);
 lit*=mix(vec3(1.),vec3(1.06,.865,.68),look.y);
 if(look.z>0.0){
   vec2 cell=floor((pixel-clipBox.xy)/vec2(33.,26.));
   if(cell.y*10.+cell.x>look.z*60.)lit=clay*.67;
 }
 color=vec4(lit,1.);
 }`);
 let drivers,phones;
 async function prepareProject(){
  const guests=async()=>{
   if(parent.loadGuestArtwork)await parent.loadGuestArtwork();else if(!parent.DesktopArt){
    await new Promise((resolve,reject)=>{
     const script=document.createElement('script');
     script.src='/motion/desktop-art.js?v=14';script.onload=resolve;script.onerror=reject;
     document.head.append(script)
    })
   }
   ui.guest=await guestArtwork();
   const finder=mac(478,250.5);
   ui.guests=[mac(318,513),mac(382,250.5),mac(430,250.5),finder]
  };
  const [pulse,inside]=await Promise.all([unpack('pulse.gz'),unpack('inside.gz'),guests()]);
  gl.activeTexture(gl.TEXTURE2);texture(electronics(),true);gl.useProgram(cans.p);gl.uniform1i(cans.printMap,2);gl.activeTexture(gl.TEXTURE0);
  const ni=new DataView(inside).getUint32(0,true);
  drivers=mesh(new Int16Array(inside,4,ni*9),new Uint32Array(inside.slice(4+ni*18)),9);
  const n=new DataView(pulse).getUint32(0,true);
  phones=mesh(new Int16Array(pulse,4,n*9),new Uint16Array(pulse,4+n*18),9);
 }
 function axes(p,[o,x,y]){
 gl.useProgram(p.p);gl.uniform4fv(p.origin,o);gl.uniform4fv(p.axisX,x);gl.uniform4fv(p.axisY,y)}
 const viewport=[[-1,1,0,1],[2,0,0,0],[0,-2,0,0]];
 function place(m,[tl,tr,br,bl]){
 const project=([x,y,z])=>[0,1,2,3].map(i=>m[i]*x+m[i+4]*y+m[i+8]*z+m[i+12]);
 let o=project(tl);return [o,...[tr,bl].map(pt=>project(pt).map((v,i)=>v-o[i]))]
 }
 function draw(tex,a,rect=[0,0,1,1]){
 axes(plane,a);gl.bindVertexArray(null);gl.uniform4fv(plane.region,rect);gl.bindTexture(gl.TEXTURE_2D,tex);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
 }
 function renderProducts(models,b){
  gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);axes(cans,b);
 for(let model of models){

 if(!model)continue;
 gl.uniform3fv(cans.pivot,model.pivot||[0,0,0]);
 gl.uniform4fv(cans.placement,model.pose);
 gl.uniform3fv(cans.state,[model.ortho?1:0,model.tilt,0]);
 gl.uniform4fv(cans['parts[0]'],model.parts);
 gl.uniform4fv(cans.clipBox,model.clip);
 gl.uniform4fv(cans.finish,model.finish);
 gl.uniform1i(cans.selected,model.selected);
 gl.uniform4f(cans.look,0,model.grade,model.tiles,model.leadsRemaining||0);if(!model.onlyDriver)phones();if(model.inner)drivers();
 if(model.wire){gl.depthFunc(gl.LEQUAL);gl.uniform4f(cans.look,1,0,0,0);phones(true);gl.depthFunc(gl.LESS)}
 }
 gl.disable(gl.DEPTH_TEST);
 }
 const lay=surface(1920,768);lay.scale(2,2);
 function renderAd(q){
 const m=spot(lay,q,[0,0,960,384],screen.logo);

 // 960 × 384 virtual aperture, centered on the camera axis

 const aperture=[[-1,1,0,1],[2,0,0,0],[0,-2*540/384,0,0]];
 gl.viewport(0,0,240,96);
 gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
 update(adTexture,lay.canvas);draw(adTexture,viewport);
 renderProducts([m],aperture)
 }
 // Draw the editor thumbnails incrementally while the VMs are starting.
 const adTexture=texture();
 screen.stills=cuts.map(()=>[]);
 let built=0;
 function thumbnail(){
  const k=Math.floor(built/3),[,a,b]=cuts[k];
  renderAd(mix(a,b,[.18,.47,.79][built%3]));
  const still=surface(240,96);
  still.drawImage(board,0,board.height-96,240,96,0,0,240,96);
  screen.stills[k].push(still.canvas);built++
 }
 let terminalTime=-1,cachedList=-1;
 function render(i,bg,terminalClock,movingCamera){
 const {camera,clock,t,detail,edit}=shot(i),view=movingCamera||path.cameras[camera];
 // Expand the lens above the action for the HTML heading. The desk and both
 // display planes share this off-axis projection, including during the pan.
 const m=view.map((v,j)=>j%4===0?v*horizontal:j%4===1?v*vertical-(1-vertical)*view[j+2]:v);
 const a=place(m,path.screens[0]),b=place(m,path.screens[1]);
 const eye=[0,1,2].map(k=>-[0,1,3].reduce((s,r)=>s+view[4*k+r]*view[12+r]/(view[r]**2+view[4+r]**2+view[8+r]**2),0));
 terminalClock??=clock;
 gl.viewport(0,0,board.width,board.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(bg){update(background,bg);draw(background,viewport)}
 else{
 gl.enable(gl.DEPTH_TEST);studio.paint(m,eye,2,'all',i);
 gl.disable(gl.DEPTH_TEST)
 }
 // Reuse the uploaded 2880 × 1620 screen while the user types and the camera moves.
 const list=clock<10.15?listFrame(clock):-1;
 if(list>=0&&list===cachedList)draw(monitor,b);
 else{
 cachedList=list;
 const {surface,models,pointers}=screen(t,clock,detail,edit);update(monitor,surface,camera!==200);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,camera!==200?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);draw(monitor,b);
 renderProducts(models,b);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 for(const [x,y,id,hit] of pointers){
 const left=x>(id===1?412:886),above=y>(id===2?246:507);
 draw(cursors[id*2+Number(hit)+(left?8:0)+(above?16:0)],b,[(x-(left?65:8))/960,(y-(above?17:8))/540,88/960,112/1620])
 }
 gl.disable(gl.BLEND);}
 if(terminalClock!==terminalTime){update(laptop,term(terminalClock),true);terminalTime=terminalClock}
 draw(laptop,a)
 }
 // Keep the surrounding desk in view from VM startup through layout selection.
 // Pose 558 puts the display halfway between its wide and close screen widths.
 const desk=path.cameras[600],setup=path.cameras[558];
 // Overlap the pullback, pan and approach. The middle two poses guide the
 // curve without holding the shot or resetting the velocity at either pose.
 // Sight down the panel normal at its physical center. The bezel, desktop
 // and room all use this same perspective camera, including on the return.
 function laptopCamera(lens,[tl,tr,br,bl]){
  const sub=(a,b)=>a.map((v,i)=>v-b[i])
  const unit=a=>a.map(v=>v/Math.hypot(...a))
  const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0)
  const right=unit(sub(tr,tl)),up=unit(sub(tl,bl))
  const forward=unit(up.map((_,i)=>up[(i+1)%3]*right[(i+2)%3]-up[(i+2)%3]*right[(i+1)%3]))
  const center=tl.map((v,i)=>(v+br[i])/2)
  const scale=[0,1,2].map(i=>Math.hypot(lens[i],lens[i+4],lens[i+8]))
  const distance=scale[0]*Math.hypot(...sub(tr,tl))/(2*.726)
  const eye=center.map((v,i)=>v-distance*forward[i])
  const rows=[right,up,forward,forward].map((axis,j)=>{
   const row=axis.map(v=>v*(scale[j]??1))
   return [...row,-dot(eye,row)+(j===2?lens[14]-scale[2]*lens[15]:0)]
  })
  return Array.from({length:16},(_,i)=>rows[i%4][i>>2])
 }
 const straight=laptopCamera(path.cameras[65],path.screens[0])
 // Keep the authored return arc and ease in only the framing correction.
 const correction=straight.map((v,j)=>v-path.cameras[683][j])
 for(let i=602;i<=683;i++){
  const t=smooth(601,683,i)
  path.cameras[i]=path.cameras[i].map((v,j)=>v+t*correction[j])
 }
 path.cameras[683]=straight
 const guide=[straight,path.cameras[100],path.cameras[152],setup];
 const panStart=(leadIn+6.46)*24,panLength=3.95*24;
 function openingCamera(sample){
  const u=(sample-panStart)/panLength;
  if(u<=0)return guide[0];
  if(u>=1)return setup;
  const pull=smooth(0,.41,u),pan=smooth(.105,.645,u),push=smooth(.46,1,u);
  // Weight by inverse depth to keep the apparent movement even.
  const w=[1-pull,pull-pan,pan-push,push].map((v,j)=>v/guide[j][15]);
  const total=w[0]+w[1]+w[2]+w[3];
  return guide[0].map((_,k)=>(guide[0][k]*w[0]+guide[1][k]*w[1]+guide[2][k]*w[2]+guide[3][k]*w[3])/total);
 }
 function cameraMove(first,last,from,to){
  for(let k=first;k<last;k++){
   const u=smooth(first,last,k);
   path.cameras[k]=from.map((v,j)=>v+(to[j]-v)*u);
  }
  path.cameras[last]=to;
 }
 path.cameras[200]=setup;
 cameraMove(528,600,setup,desk);
 let last=-1,nowFrame=0,previous=null,active=false,raf=0,projectReady=false,started=false;
 let horizontal=1,vertical=1,waiting=false;
 const size=()=>{
  const {clientWidth:width,clientHeight:height}=board;
  if(!width||!height)return;
  const scale=Math.min(maxDimension/width,maxDimension/height,Math.max(720/width,devicePixelRatio||1));
  const w=Math.max(1,Math.round(width*scale)),h=Math.max(1,Math.round(height*scale));
  const extra=secondDisplay?0:Math.min(146,board.clientHeight*.26/1.26);
  vertical=1-extra/board.clientHeight;
  horizontal=vertical*h*16/(w*9);
  if(board.width!==w||board.height!==h){board.width=w;board.height=h;last=-1}
 };
 // Reuse the display chooser and agent sequence without the hero title, typing or return pan.
 const secondDisplay=new URLSearchParams(location.search).get('display')==='second';
 const offset=heroMotion();
 // Orbit about the point where the camera looks across the desk. Apply
 // the same rotation to the room, screen planes, lighting and SVG glyphs.
 function orbit(view,x,y){
  if(!x&&!y)return view;
  const yaw=.062*x,pitch=.036*y;
  const c=Math.cos(yaw),s=Math.sin(yaw),a=Math.cos(pitch),b=Math.sin(pitch);
  const rotated=view.slice();
  // Blend the focus from laptop to monitor along the existing camera track.
  const focus=smooth(0,14,view[12]);
  const px=.91-5.1*focus,py=1.17-.91*focus,pz=2.97-1.69*focus;
  for(let i=0;i<4;i++){
   const u=view[i],v=view[4+i],w=view[8+i];
   const right=c*u-s*v,forward=s*u+c*v;
   rotated[i]=right;
   rotated[4+i]=a*forward-b*w;
   rotated[8+i]=b*forward+a*w;
   rotated[12+i]+=px*(u-right)+py*(v-rotated[4+i])+pz*(w-rotated[8+i]);
  }
  return rotated;
 }
 let lastX=0,lastY=0;
 const startFrame=secondDisplay?(leadIn+10.5)*24:0;
 const endFrame=secondDisplay?(leadIn+34.5)*24:duration;
 nowFrame=startFrame;
 size();new ResizeObserver(size).observe(board);
 function play(now){
  raf=0;
  if(!active||document.hidden)return;
  const delta=previous===null?0:Math.min(135,Math.max(0,now-previous));
  previous=now;
  const next=startFrame+(nowFrame-startFrame+delta*.024)%(endFrame-startFrame);
  if(projectReady||next<(secondDisplay?leadIn+13.65:13.65)*24)nowFrame=next;
  const i=Math.floor(nowFrame),stamp=term.sample(nowFrame/24,i);
  const opening=nowFrame<panStart+panLength+1;
  const [x,y]=offset(now);
  if(x!==lastX||y!==lastY||i!==last||stamp!==terminalTime||(opening&&nowFrame>panStart)){
   lastX=x;lastY=y;
   if(projectReady&&i>260&&built<cuts.length*3){
    const due=Math.min(cuts.length*3,1+Math.floor((i-260)/9));
    if(built<due)thumbnail();
    if(i>=21.75*24)while(built<cuts.length*3)thumbnail()
   }
   const base=opening?openingCamera(nowFrame):path.cameras[shot(i).camera];
   render(i,null,stamp,orbit(base,x,y));last=i;
   if(!started){
    started=true;
    // Keep the poster up and the prompt clock at zero while the first draw is pending.
    const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    gl.flush();
    function present(){
     if(gl.isContextLost())return;
     if(fence){
      const result=gl.clientWaitSync(fence,0,0);
      if(result===gl.TIMEOUT_EXPIRED){requestAnimationFrame(present);return}
      gl.deleteSync(fence);
      if(result===gl.WAIT_FAILED){fail();return}
     }
     previous=null;
     parent.postMessage('pulse-ready',location.origin);
     prepareProject().then(()=>{projectReady=true}).catch(fail);
     waiting=false;resume()
    }
    waiting=true;requestAnimationFrame(present);return
   }
  }
  raf=requestAnimationFrame(play)
 }
 function resume(){
  if(raf)cancelAnimationFrame(raf);
  previous=null;
  if(active&&!waiting&&!document.hidden)raf=requestAnimationFrame(play)
 }
 document.addEventListener('visibilitychange',resume);
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;resume()}).observe(board);
 board.onwebglcontextlost=e=>{e.preventDefault();cancelAnimationFrame(raf);parent.postMessage('pulse-failed',location.origin)};
 board.onwebglcontextrestored=()=>location.reload();
}
function fail(){parent.postMessage('pulse-failed',location.origin)}
init().catch(fail);
