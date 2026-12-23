'use strict';
// Leaf centers and materials from PULSE • Garden, culled to the window plus
// a wind margin. Render the far garden into its own soft-focus optical pass.
function makeCanopy(data){
 const shader=program(`
 layout(location=0) in vec4 centerRadius;
 layout(location=1) in vec4 properties;
 uniform float phase;
 uniform bool highlights;
 out vec2 disc;
 flat out vec4 tint;
 void main(){
  vec3 p=centerRadius.xyz/vec3(1000.,512.,1000.);
  float radius=centerRadius.w/32767.;
  float material=properties.x,branch=properties.y*2.399963;
  float a=properties.z/8192.,j=properties.w/4096.;
  // The breeze travels across the canopy. Neighboring twigs share the slow
  // bend while the smaller leaf rotations lag behind it.
  float wave=.51*p.x+.24*p.y-.16*p.z;
  float strength=.67+.23*sin(3.*phase-wave*.75)+.1*sin(5.*phase+branch);
  float bend=sin(7.*phase-wave)+.52*sin(11.*phase-.7*wave+branch);
  float twig=sin(16.*phase+branch+.3*p.z);
  float flutter=sin(31.*phase+j)+.41*sin(53.*phase-branch+j*1.7);
  float tilt=strength*(.45*twig+.62*flutter);
  p+=strength*vec3(.093*bend+.034*twig,.045*twig,.034*bend+.027*twig);
  p+=radius*.19*vec3(cos(a),sin(j),sin(a))*tilt;
  // Projection of the Blender garden camera into the 1161 x 210 window crop.
  vec4 world=vec4(p,1.);
  float z=dot(world,vec4(-.235693917,.924154282,-.300644785,10.1985922));
  vec2 ndc=vec2(dot(world,vec4(2.79928446,.713922322,0.,11.4704103)),
                dot(world,vec4(-.381597519,1.49624062,4.89846325,-8.04469109)))/z;
  vec2 uv=((ndc*vec2(.5,-.5)+.5)*vec2(2073.,1166.)-vec2(611.,0.))/vec2(1161.,210.);
  disc=vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.;
  float projected=radius*2994./z;
  vec2 size=vec2(10.4+projected*.87,10.4+projected*(.49+.14*cos(j+tilt)));
  // Broad optical discs on the sunlit tips, with soft edges at every zoom.
  if(highlights)size=vec2(12.+.26*projected,11.+.23*projected);
  vec2 d=disc*size;
  vec2 offset=mat2(cos(a),sin(a),-sin(a),cos(a))*d;
  gl_Position=vec4((uv+offset/vec2(1161.,210.))*2.-1.,0.,1.);
  // Run the specular response at 2x speed without accelerating the wind.
  float lightPhase=phase*2.;
  if(highlights){
   float id=float(gl_InstanceID);
   float rate=11.+mod(7.*id,9.);
   float angle=rate*lightPhase+2.399963*id+.48*sin(4.*lightPhase+j)+.17*tilt;
   float glimmer=smoothstep(-.32,1.,cos(angle));
   // Most reflections stay soft. Only a few tips turn far enough toward
   // the sun to reach the second level, independently and without a hard cut.
   float alignment=cos((3.+mod(id,3.))*phase+branch+.7*sin(lightPhase+j));
   float accent=smoothstep(.78,.99,alignment);
   float glint=glimmer*(.84+.16*sin(3.*lightPhase-wave));
   // A smooth shoulder leaves the low end of every fade untouched.
   float shoulder=max(0.,2.*glint-1.);
   float level=glint-mix(.24,.09,accent)*shoulder*shoulder;
   tint=vec4(1.,1.,1.,level);
   return;
  }
  float lightTilt=(.67+.23*sin(3.*lightPhase-wave*.75)+.1*sin(5.*lightPhase+branch))*
   (.45*sin(16.*lightPhase+branch+.3*p.z)+.62*(sin(31.*lightPhase+j)+.41*sin(53.*lightPhase-branch+j*1.7)));
  float reflection=lightTilt+.28*(sin(7.*lightPhase-wave)+.52*sin(11.*lightPhase-.7*wave+branch));
  float sun=smoothstep(.74,.995,cos(j+reflection));
  vec3 shade=mix(vec3(.22,.31,.10),vec3(.85,.865,.51),min(material*.2,1.));
  float bright=step(5.5,material);
  float glint=mix(.21*sun,.65+.35*sun,bright);
  vec3 leaf=mix(shade,vec3(1.,.995,.906),glint);
  float facing=.68+.32*cos(j+tilt);
  float alpha=smoothstep(2.,20.,projected)*facing;
  tint=vec4(leaf,mix(.64*alpha,(.58+.42*sun)*(.48+.52*alpha),bright));
 }`,`
 in vec2 disc;
 flat in vec4 tint;
 out vec4 color;
 void main(){
  float r2=dot(disc,disc);
  float edge=1.-smoothstep(.18,1.,r2);
  color=vec4(tint.rgb,tint.a*edge);
 }`);
 // Leaf IDs chosen by projecting the two monitor silhouettes into the garden.
 // These are fixed in the canopy, so the camera never drags light across the glass.
 const tips=[
  1295,2079,5343,2235,5301,5257,507,4380,3311,4555,3710,5360,3604,3783,2563,4546,
  1911,2158,1720,2145,1849,1879,2283,3905,4674,3343,3788
 ];
 const selected=new Uint8Array(tips.length*16);
 tips.forEach((id,i)=>selected.set(new Uint8Array(data,id*16,16),i*16));
 function instances(buffer){
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,buffer,gl.STATIC_DRAW);
  for(let i=0;i<2;i++){
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.SHORT,false,16,i*8);
   gl.vertexAttribDivisor(i,1)
  }
  return vao;
 }
 const canopyVAO=instances(data),tipVAO=instances(selected);
 const w=768,h=140,target=texture(null,true),fb=gl.createFramebuffer();
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,target,0);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Garden buffer unavailable');
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 let last=-1;
 return function canopy(frame){
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,target);
  if(frame!==last){
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,w,h);
   gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);
   gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
   gl.clearBufferfv(gl.COLOR,0,[.95,.963,.94,0]);
   gl.useProgram(shader.p);gl.bindVertexArray(canopyVAO);
   gl.uniform1i(shader.highlights,0);
   gl.colorMask(true,true,true,false);
   gl.uniform1f(shader.phase,frame*2*Math.PI/duration);
   gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,data.byteLength/16);
   // Store the extra light separately so shadows and green midtones stay intact.
   gl.colorMask(false,false,false,true);
   gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
   gl.bindVertexArray(tipVAO);gl.uniform1i(shader.highlights,1);
   gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,tips.length);
   gl.colorMask(true,true,true,true);
   gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
   gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.generateMipmap(gl.TEXTURE_2D);
   gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);last=frame
  }
  gl.activeTexture(gl.TEXTURE0);
 };
}
