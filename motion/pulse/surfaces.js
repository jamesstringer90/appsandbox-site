'use strict';
// Interleaved Cycles meshes. UVs belong to polygon corners, including hidden faces.
async function makeStudio(){
 const manifest=fetch('materials/parts.json?v=26').then(r=>r.json());
 const model=unpack('materials/scene.gz?v=26',manifest);
 const leafData=fetch('materials/canopy.bin').then(r=>r.arrayBuffer());
 const parts=await manifest;
 const maps=parts.map(([name])=>['cord','blinds'].includes(name)?null:imageFile('materials/'+name+'.webp'));
 const [data,leaves,images]=await Promise.all([model,leafData,Promise.all(maps)]);
 const canopy=makeCanopy(leaves);
 const textures=images.map((im,i)=>{
  if(!im)return null;
  const tex=texture(im,true);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,parts[i][0]==='garden'?8:2);
  return tex
 });
 const shader=program(`
 layout(location=0) in vec3 vertex;
 layout(location=1) in vec3 normal;
 layout(location=2) in vec2 uv;
 layout(location=3) in vec2 material;
 uniform mat4 camera; uniform float unit;
 out vec3 P,N; out vec2 tex,mr;
 void main(){
 P=vertex*unit;N=normal;tex=uv;mr=material;
 gl_Position=camera*vec4(P,1.);
 }`,`
 in vec3 P,N; in vec2 tex,mr;
 uniform sampler2D lightmap;uniform int mode;uniform vec3 eye;
 uniform bool garden,desk,windowFrame,laptop,wall,cable;
 uniform sampler2D daylight;
 out vec4 color;
 void main(){
 vec3 view=normalize(eye-P),n=normalize(N);
 if(dot(n,view)<0.)n=-n;
 float edge=pow(1.-min(dot(n,view),1.),4.);
 vec3 L=normalize(vec3(-.47,-.54,1.));
 vec3 lit;
 if(mode==2){
 if(windowFrame){
  float across=smoothstep(4.80,5.08,P.y);
  float gain=.646+.13*across+.075*n.z+.025*max(0.,-n.y);
  lit=vec3(1.0,.952,.895)*gain;
 }else if(cable){
  lit=vec3(.046,.047,.054)*(.67+.56*max(0.,dot(n,L)));
 }else lit=texture(lightmap,tex).rgb;
 if(garden){
  vec4 canopy=texture(daylight,tex);
  vec3 moving=canopy.rgb;
  float leaf=smoothstep(.018,.17,lit.g-lit.b);
  // Preserve the Cycles background and stationary trunks in the focal blur.
  float foliage=smoothstep(.19,.49,lit.g)*(.29+.30*leaf);
  lit=mix(lit*mix(vec3(1.),vec3(.94,1.05,.83),leaf),moving,foliage);
  lit+=vec3(.088,.079,.049)*smoothstep(.82,.985,moving.g);
  // Lift the shoulders of existing highlights. Roll off near white.
  float luminance=dot(lit,vec3(.2126,.7152,.0722));
  float gain=canopy.a*smoothstep(.56,.78,luminance);
  lit+=gain*min(max(vec3(1.)-lit,vec3(0.))*.78,vec3(.162,.154,.117));
 }
 if(windowFrame)lit=vec3(.51,.505,.49)+.45*lit;
 if(laptop&&mr.x>.99&&mr.y>.99&&abs(P.z-.1415)<.00055){
 // The two perforated speaker grilles are thin alpha decals in the hardware model.
 // Reconstruct in deck coordinates, filtering individual holes at a distance.
 vec2 deck=mat2(.9568,-.29074,.29074,.9568)*(P.xy+vec2(3.69,1.36));
 vec2 cell=deck*81.;
 float footprint=max(fwidth(cell.x),fwidth(cell.y));
 float hole=1.-smoothstep(.19,.33,length(fract(cell)-.5));
 float cover=mix(hole,.208,smoothstep(.34,.99,footprint));
 vec3 metalColor=vec3(.324,.321,.333)+.33*lit+.043*deck.y;
 lit=mix(metalColor,vec3(.057,.055,.06),cover);
 }
 if(desk||wall||windowFrame){
  // Project light from the same moving leaves in world coordinates. Broaden
  // the penumbra as the distance from the glass increases.
  float distanceToPane=max(0.,5.4-P.y);
  vec2 sunUV=vec2(.5+(P.x-.48*distanceToPane)/36.,
                  .67-(P.z-2.9+.72*distanceToPane)/9.);
  float softness=windowFrame?2.1:desk?4.35:3.85;
  vec4 transmission=textureLod(daylight,clamp(sunUV,vec2(.02),vec2(.98)),softness);
  float spill=(transmission.g-.73)*(windowFrame?.14:.205);
  // Diffuse bounce remains visible on the sunlit wall in the laptop shots.
  vec2 reflectedUV=vec2(.50+.021*P.x,.68-.039*P.z);
  float bounce=textureLod(daylight,reflectedUV,3.75).a;
  spill+=smoothstep(.56,.82,lit.g)*(windowFrame?.024*transmission.a:.052*bounce);
  if(desk)spill*=smoothstep(.2,.85,n.z);
  lit+=lit*vec3(1.,.86,.58)*spill;
 }
 if(!garden){
 vec3 r=reflect(-view,n);
 float soft=pow(max(0.,dot(r,normalize(vec3(-.6,.8,.61)))),mix(26.,3.,mr.y));
 float panel=smoothstep(.04,.7,r.z)*smoothstep(-.05,.7,r.y);
 float metal=mr.x,gloss=1.-mr.y;
 lit*=1.+metal*(.14*r.z-.085);
 lit+=(.014+metal*.13+.06*gloss)*soft+(.022+.13*metal)*panel*gloss+edge*(.015+.12*metal+.065*gloss);
 }
 }else{
 float k=max(dot(n,L),0.);
 lit=vec3(.66,.722,.795)*(.38+.51*k+.2*n.z)+.09+.27*pow(max(0.,dot(n,normalize(L+view))),29.)+.135*edge;
 if(desk)lit*=.55;
 if(mode==1)lit=vec3(.03,.061,.095)+lit*.14;
 if(mode==3)lit=desk?vec3(.12,.20,.3):vec3(.38,.83,1.);
 }
 color=vec4(lit,1.);
 }`);
 const bind=(target,buf)=>{const b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,buf,gl.STATIC_DRAW);return b};
 let offset=0;
 const objects=parts.map(([name,n,count,scale],k)=>{
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);
 bind(gl.ARRAY_BUFFER,new Int16Array(data,offset,n*10));offset+=n*20;
 for(const [i,len,pos] of [[0,3,0],[1,3,6],[2,2,12],[3,2,16]]){
 gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,len,gl.SHORT,i!==0,20,pos)}
 const ix=new Uint16Array(data,offset,count);offset+=count*2;
 const tri=bind(gl.ELEMENT_ARRAY_BUFFER,ix),tex=textures[k];
 let wire;
 return {name,count,paint(lines){
 gl.bindVertexArray(vao);
 if(lines&&!wire){
 const a=new Uint32Array(count*2);
 for(let j=0;j<count;j+=3){let p=j*2;a[p]=a[p+5]=ix[j];a[p+1]=a[p+2]=ix[j+1];a[p+3]=a[p+4]=ix[j+2]}
 wire=bind(gl.ELEMENT_ARRAY_BUFFER,a)
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,lines?wire:tri);
 gl.uniform1f(shader.unit,1/scale);gl.uniform1i(shader.garden,name==='garden');gl.uniform1i(shader.laptop,name==='mac');gl.uniform1i(shader.windowFrame,name==='blinds');gl.uniform1i(shader.desk,name==='desktop');gl.uniform1i(shader.wall,name==='wall');
 gl.uniform1i(shader.cable,name==='cord');gl.bindTexture(gl.TEXTURE_2D,tex||textures[0]);gl.drawElements(lines?gl.LINES:gl.TRIANGLES,lines?count*2:count,lines?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,0);
 }};
 });
 if(offset!==data.byteLength)throw Error('Incomplete studio scene');
 function paint(m,eye,mode=2,key='all',frame=0){
 eye=eye||[0,1,2].map(k=>-[0,1,3].reduce((s,r)=>s+m[4*k+r]*m[12+r]/(m[r]**2+m[4+r]**2+m[8+r]**2),0));
 const visible=objects.filter(({name})=>{
 if(name==='garden'&&(mode!==2||eye[1]>5))return false;
 const room=['wall','blinds','garden'].includes(name);
 if(key==='blinds')return room;
 if(key==='room')return room||name==='desktop';
 if(key==='props')return ['plant','books','journal'].includes(name);
 if(key==='all')return !room||(mode===2&&eye[1]<4.72);
 return name===key
 });
 if(mode===2||key==='all')canopy(frame);
 gl.useProgram(shader.p);gl.uniform1i(shader.daylight,1);
 gl.uniformMatrix4fv(shader.camera,false,m);gl.uniform3fv(shader.eye,eye);
 for(const pass of mode===1?[1,3]:[mode]){
 if(pass===1){gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1)}
 else gl.disable(gl.POLYGON_OFFSET_FILL);
 gl.uniform1i(shader.mode,pass);
 for(const o of visible)o.paint(pass===3);
 }
 return visible.reduce((sum,obj)=>sum+obj.count/3,0)
 }
 return {paint}
}
