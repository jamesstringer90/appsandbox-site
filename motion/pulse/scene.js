// The iframe stays transparent to input. Observe only mouse movement on
// its containing figure so touch, wheel and trackpad scrolling stay native.
function heroMotion(){
 const stage=window.frameElement?.closest('.stage-3d')
 if(!stage)return ()=>[0,0]
 const page=stage.ownerDocument.defaultView
 const reduced=page.matchMedia('(prefers-reduced-motion: reduce)')
 let x=0,y=0,tx=0,ty=0,previous=0,scrollUntil=0
 const center=()=>{tx=ty=0}
 const reset=()=>{center();x=y=previous=0}
 const scroll=()=>{center();scrollUntil=performance.now()+140}
 const move=e=>{
  if(e.pointerType!=='mouse'||e.buttons||reduced.matches||performance.now()<scrollUntil)return
  const rect=stage.getBoundingClientRect()
  if(!rect.width||!rect.height)return
  const unit=t=>Math.max(-1,Math.min(1,t*2-1))
  tx=unit((e.clientX-rect.left)/rect.width)
  ty=-unit((e.clientY-rect.top)/rect.height)
 }
 const handlers=[[stage,'pointermove',move],[stage,'pointerleave',center],
  [stage,'pointercancel',center],[page,'scroll',scroll],[page,'blur',center],
  [document,'visibilitychange',reset],[reduced,'change',reset]]
 for(const [el,event,fn] of handlers)el.addEventListener(event,fn,{passive:true})
 window.addEventListener('pagehide',e=>{
  reset()
  if(!e.persisted)for(const [el,event,fn] of handlers)el.removeEventListener(event,fn)
 })
 return now=>{
  const dt=previous?Math.min(80,now-previous):0
  previous=now
  const amount=1-Math.exp(-dt/135)
  const ease=(v,target)=>Math.abs(v-target)<.001?target:v+(target-v)*amount
  x=ease(x,tx);y=ease(y,ty)
  return [x,y]
 }
}

;
'use strict';
// A gzip stream of byte planes. Decode directly into the interleaved WebGL layout.
async function unpack(url,layout){
 const response=await fetch(url);
 if(!response.ok)throw Error('Missing mesh '+url);
 const raw=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const data=new ArrayBuffer(raw.byteLength),bytes=new Uint8Array(raw);
 let cursor=0;
 function read(Type,n,stride){
  const output=new Type(data,cursor,n*stride),size=Type.BYTES_PER_ELEMENT;
  for(let i=0;i<stride;i++){
   let value=0;
   for(let j=0;j<n;j++){
    let delta=bytes[cursor+j]|bytes[cursor+j+n]<<8;
    if(size===4)delta|=bytes[cursor+j+2*n]<<16|bytes[cursor+j+3*n]<<24;
    output[j*stride+i]=value=(value+delta)|0;
   }
   cursor+=size*n
  }
 }
 if(layout){
  for(const [,n,count] of await layout){read(Uint16Array,n,10);read(Uint16Array,count,1)}
 }else{
  const n=new DataView(raw).getUint32(0,true);
  new DataView(data).setUint32(0,n,true);cursor=4;
  read(Uint16Array,n,9);
  const Type=url==='pulse.gz'?Uint16Array:Uint32Array;
  read(Type,(raw.byteLength-cursor)/Type.BYTES_PER_ELEMENT,1);
 }
 if(cursor!==raw.byteLength)throw Error('Incomplete mesh '+url);
 return data
}

;
'use strict';
// The prompt gets a continuous lead-in. Keep all subsequent camera and VM cues
// on their existing clock, including the first response before the pan.
const leadIn=4, duration=(42+leadIn)*24;
function shot(i){
 const clock=(i-leadIn*24)/24,edit=clock-19;
 let camera=clock<6.46?Math.min(i,66):Math.round(66+134*clamp((clock-6.46)/3.95));
 if(clock>=17.62)camera=528+Math.round(72*clamp((clock-17.62)/2.08));
 if(clock>=34.6)camera=601+Math.round(82*clamp((clock-34.6)*24/82));
 const raw=4.79+Math.max(0,edit)*1.55;
 const detail=Math.max(0,Math.min(9.75,raw-10.625));
 return {camera,clock,detail,edit,t:raw-detail}
}
// The desktop is unchanged between VM state changes, until the pointer arrives.
function listFrame(clock){
 return clock<8.54?0:clock<8.83?1:clock<9.03?2:clock<9.15?3:clock<9.63?4:clock<10.06?5:6
}
function launcher(ui,desktop){
 const c=surface(2880,1620);c.scale(3,3);
 const chrome=appChrome(c,ui.symbols);
 const {rect,text,dot}=drawTools(c);
 const W=878,H=W*408/1160+27,x=(960-W)/2,y=(540-H)/2;
 // Button centers measured in the app window at 1160 × 408 logical pixels.
 const button=(t,u,v)=>[t,x+u*W/1160,y+27+v*W/1160];
 const route=[[10.15,477,239],button(11.07,112,25),button(11.57,112,25),button(11.99,105,94),button(12.29,167,94),button(12.73,248,94),button(13.07,305,125),button(13.79,305,125)];
 const configure=[[14.11,374,201],[14.74,234,26],[15.22,200,8],[15.68,200,8],[16.43,324,8],[16.81,324,8],[17.09,320,8],[17.39,315,8],[17.57,315,8],[18.05,364,38]];
 return function(clock,work,models,pointers){
 const empty=ps=>({surface:c.canvas,models:[],pointers:ps});
 const cross=smooth(13.76,14.1,clock);
 if(cross<1){
 c.drawImage(desktop,0,0,960,540);
 c.save();c.shadowColor='#03071e9c';c.shadowBlur=48;c.shadowOffsetY=18;box(c,x,y,W,H,11,'#18191d');c.restore();
 c.save();c.beginPath();c.roundRect(x,y,W,H,11);c.clip();
 rect(x,y,W,27,'#28292f');
 ['#ff5e58','#fdbd38','#36c84f'].forEach((col,i)=>dot(x+16+i*15,y+14,4.7,col));
 text(439,y+18,'App Sandbox',12,'#f1f3fa',650);c.translate(x,y+27);c.scale(W/1160,W/1160);chrome.library(clock);c.restore();
 if(cross===0)return empty(clock<10.15?[]:[[...pathAt(clock,route),0,Math.abs(clock-11.21)<.08||Math.abs(clock-13.65)<.09]]);
 }
 const layout=clock<15.48?0:clock<16.97?1:clock<17.26?2:3;

 const split=[320,576,528,480][layout];
 c.save();c.globalAlpha=cross;chrome.swarm(split,layout===0);
 const coords=layout===0?[[0,26,320,514],[320,26,320,514],[640,26,320,514]]:
 [[0,26,split,514],[split,26,960-split,252],[split,289,960-split,251]];
 const bounds=[[30,44,437,455],[514,46,434,222],[494,304,451,204]];
 const keep=[];
 for(let j=0;j<3;j++){
 const [px,py,pw,ph]=coords[j],u=px+1,v=py+.5,w=pw-2,h=ph-1;
 c.save();c.beginPath();c.rect(u,v,w,h);c.clip();
 if(j===2)c.drawImage(ui.guests[layout],u,v,w,h);else ui.guest(c,j,u,v,w,h);
 const start=[17.91,18.18,18.42][j],q=smooth(start,start+.38,clock);
 if(q>=1){c.drawImage(work,3*u,3*v,3*w,3*h,u,v,w,h);keep.push(models[j])}
 else if(q>0){
 const [a,b,d,e]=bounds[j],z=.13+.87*q;c.globalAlpha=q;
 c.drawImage(work,3*a,3*b,3*d,3*e,mix(u+w/2,a,q),mix(v+h*.91,b,q),d*z,e*z)
 }
 c.restore()
 }
 c.restore();
 if(clock<17.91)return empty(cross<1?[]:[[...pathAt(clock,configure),0,Math.abs(clock-15.46)<.08||clock>=16.81&&clock<17.45]]);
 return {surface:c.canvas,models:keep,pointers:[]}
 }
}

;
'use strict';
// Distances run along the axle. The audio PCB and its devices travel as one board.
const explodedOffsets=[.22,.37,.51,.63,.94,.94,.94,1.16,1.16,1.16,1.16,-.26,-.65,-.98,-.65,.78,.94];
function explodeInside(m,right=1,left=1){
 m.inner=true;
 explodedOffsets.forEach((x,j)=>{
 const k=14+j;
 m.parts[k*4+3]=Number((x>0?right:left)>.07);
 m.parts[k*4+2]=x*(x>0?right:left);
 });
 // The housing clears the fasteners before the driver stack slides out.
 for(const [base,d] of [[4,left],[9,right]]){
  m.parts[(base+1)*4+2]=.29*d;
  m.parts[(base+2)*4+2]=d*1.57/.57;
  m.parts[(base+3)*4+2]=d*1.77/.80;
  m.parts[(base+4)*4+2]=Math.max(m.parts[(base+4)*4+2],d*1.98/1.04);
 }
}
const features=[
 // Geometry, time down, time placed, part name and anchor in the local assembly.
 [[14],.36,.75,'Baffle',[.57,0,.31]],
 [[15],.89,1.26,'Diaphragm',[.63,0,0]],
 [[16],1.38,1.76,'Voice coil',[.68,0,.10]],
 [[17],1.90,2.28,'Magnet',[.71,0,0]],
 [[29],2.41,2.71,'Chassis',[.74,0,.41]],
 [[18],2.87,3.20,'Audio PCB',[.77,.10,.17]],
 [[19],3.37,3.74,'Amplifiers',[.82,-.11,0]],
 [[20],3.89,4.22,'SMD array',[.805,.21,.1]],
 [[21],4.38,4.72,'Torx screw',[.87,.068,.378]]
];
function driverStudy(c,clock,pointers){
 if(clock>=7.65)return powerStudy(c,clock-7.65,pointers);
 const u=clock-1;

 const {rect,line,text,dot}=drawTools(c);
 const m=model(290,305,285,1.33,.13,[120,131,452,483]);
 const frame=(a,b)=>smooth(a,b,u);
 m.inner=true;m.onlyDriver=true;m.pivot=[.73,0,-.43];m.parts.fill(0);
 const turn=frame(5.38,5.93),explode=frame(5.88,6.42);
 m.pose=[289,303,283-90*explode,1.22+.29*frame(.85,1.34)-.38*frame(1.37,2.16)+.4*frame(2.44,3.35)-.82*turn];m.tilt=.08+.15*turn;
 m.pivot[0]+=.52*explode;
 rect(120,131,333,352,gradient(c.createLinearGradient(0,131,0,483),'#c4d4e5','#e4edf4','#f8fbff','#eef4fa'));
 rect(453,239,13,244,'#eff3fa');
 rect(31,132,87,351,'#fafbfc');
 text(37,148,'Driver.SLDASM',8.7,'#213849',700);
 text(36,167,'Insert Component',7.6,'#38628a',600);
 rect(276,47,124,13,'#353943');text(277,56,'Pulse 01  /  Driver.SLDASM',7,'#fff');
 const path=[[0,52,75],[.16,52,75]];
 let hit=u<.18;
 const blue='#116ec2';
 if(u<0){
 const a=frame(-.94,-.43),b=frame(-.43,-.12);
 const px=289+116*a,py=303;
 c.lineWidth=1.4;c.strokeStyle='#186bc1';
 for(const rad of [116*a,98*b]){c.beginPath();c.arc(289,303,rad,0,Math.PI*2);c.stroke()}
 line(142,303,435,303,'#337cba',.7,[4,3]);line(289,158,289,448,'#337cba',.7,[4,3]);dot(289,303,3,blue);
 line(289,303,px,py,blue);dot(px,py,3,blue);
 box(c,313,279,72,16,2,'#fff');text(319,291,'Ø '+(88*a).toFixed(1)+' mm',10,blue,700);
 rect(31,164,86,243,'#f8faff');text(37,179,'Sketch1',9,'#18588f',700);text(37,202,'Circle',8);
 text(37,222,'Diameter',8);rect(36,229,77,19,'#daebfb');text(39,242,(88*a).toFixed(2)+' mm',9,blue,650);
 pointers.push([b?289+98*b:px,py,1,true]);return m
 }
 if(u<.76){
 for(let j=0;j<4;j++){
 c.strokeStyle='#367bab';c.lineWidth=.7;c.beginPath();c.ellipse(289,303,107-j*8,116-j*8,0,0,6.284);c.stroke()
 }
 line(142,303,435,303,'#337cba',.7,[4,3]);line(289,158,289,448,'#337cba',.7,[4,3]);
 }
 for(const [j,[ids,a,b,label,anchor]] of features.entries()){
 const y=185+18*j,ready=u>=b,drag=u>=a&&u<b;
 if(drag)rect(32,y-9,85,17,'#aed8fa');
 rect(37,y-4,7,7,ready?'#3888c2':'#c1cdd5');
 text(49,y+3,label,8.1,ready?'#203e57':'#576878',drag?700:500);
 let target=projectPoint(m,anchor[0]-.73,anchor[1],anchor[2]);
 path.push([a-.035,74,y],[a,74,y],[b,...target],[b+.045,...target]);
 if(u<a)continue;
 const phase=frame(a,b);
 for(const k of ids){
 m.parts[k*4+3]=1;m.parts[k*4+2]=explode*explodedOffsets[k-14];
 m.parts[k*4]=(74-target[0])*(1-phase);m.parts[k*4+1]=(y-target[1])*(1-phase);
 }
 if(drag){
 hit=true;m.selected=mask(ids);const [x2,y2]=target;
 line(74,y,x2,y2,blue,.9,[3,3]);dot(x2,y2,4,blue);
 }
 if(ready&&u<b+.09)m.selected=mask(ids);
 }
 path.push([4.94,130,76],[5.03,130,76],[5.16,126,123],[5.26,126,123],[5.43,253,301],[5.94,386,270],[6.08,384,269],[6.36,419,257],[6.72,419,257]);
 if(u>=4.94&&u<5.21){
 rect(102,99,102,34,'white');text(108,111,'Linear Pattern',8);rect(102,116,102,16,'#a9d5ff');text(108,127,'Circular Pattern',8);
 }
 if(u>5.18){
 rect(34,348,81,15,'#bfdbf5');text(37,359,'Circular Pattern',8.4,blue,650);
 text(39,378,'4 × 90°',9);
 for(let k=22;k<=24;k++){
 if(u>5.19+.07*(k-22)){
 m.parts[k*4+3]=1;m.parts[k*4+2]=explode*1.16;
 if(u<5.5)m.selected|=1<<k
 }
 }
 }
 if(u>=5.61){
  const f=frame(5.61,6.08);
  m.leadsRemaining=1-f;m.parts[123]=1;m.parts[122]=explode*.94;
  rect(34,389,81,17,'#d2e6fb');text(39,400,'Speaker leads',8,blue,650);
  const start=projectPoint(m,.073,.14,.19),end=projectPoint(m,-.103,.36,-.05);
  if(f<1){m.selected=mask([30]);pointers.push([mix(start[0],end[0],f),mix(start[1],end[1],f),1,true])}
 }
 if(u>5.84){line(155,282,441,334,'#647f93',.75,[4,3]);text(134,464,'Section A   /   Right channel',8.5)}
 if(u<5.61||u>=6.08&&u<6.6)pointers.push([...pathAt(u,path),1,hit||Math.abs(u-4.98)<.07||Math.abs(u-5.2)<.06||(u>5.43&&u<6.36)]);
 return m
}

function powerStudy(c,u,pointers){
 const {rect,line,text,dot}=drawTools(c);
 const f=(a,b)=>smooth(a,b,u);
 rect(120,131,333,352,gradient(c.createLinearGradient(0,131,0,483),'#c4d4e5','#e4edf4','#f8fbff','#eef4fa'));
 rect(453,239,13,244,'#eff3fa');rect(31,132,87,351,'#fafbfc');
 text(36,148,'Left driver',9,'#24496b',700);
 for(const [i,name] of ['Chassis','Speaker','Battery','Mounting kit'].entries()){
 rect(34,170+i*20,82,18,i===2&&u<.91||i===3&&u>=.91?'#b9dcff':'white');text(39,182+i*20,name,8)
 }
 const m=model(286,302,272-92*f(1.36,1.98),-1.35+.54*f(1.36,1.98),.14,[120,131,452,483]);
 m.inner=true;m.onlyDriver=true;m.parts.fill(0);m.pivot=[-.74-.45*f(1.36,1.98),0,-.43];
 const drag=f(.19,.85),screws=f(1.05,1.36);
 for(const id of [25,26,27,28]){
 const i=id*4; m.parts[i+3]=id===26?+(u>.19):id===27?+(u>=1.05):1;
 m.parts[i+2]=explodedOffsets[id-14]*f(1.36,1.98);
 }
 const target=projectPoint(m,-.01,0,0),pt=pathAt(u,[[0,64,219],[.19,64,219],[.85,...target],[1.05,64,240],[1.36,...target],[1.95,166,282]]);
 m.parts[104]=(64-target[0])*(1-drag);m.parts[105]=(219-target[1])*(1-drag);
 m.parts[108]=(64-target[0])*(1-screws);m.parts[109]=(240-target[1])*(1-screws);
 m.selected=u<.85?1<<26:u>1.05&&u<1.36?1<<27:0;
 if(u<1.95)pointers.push([...pt,1,u>.19&&u<.85||u>=1.05]);
 return m;
}
// Printed markings stay in part space through selection, dragging and section views.
function electronics(){
 const c=surface(2048,1024),{rect,line,dot,text}=drawTools(c);
 let seed=213;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const ink='#e0eee5',gold='#ffd67a';
 rect(0,0,1024,1024,gradient(c.createLinearGradient(0,0,850,940),'#177870','#074745','#0a393c'));
 function via(x,y,r=4){dot(x,y,r+2,'#052a29');dot(x,y,r,gold);dot(x,y,r*.57,'#0d2125')}
 function arc(x,y,r,f,w=2){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
 for(let j=0;j<4;j++){
 c.save();c.translate(512,512);c.rotate(j*Math.PI/2);
 for(let i=0;i<25;i++){
 let x=-168+14*i,y=-240-12*(i%4),off=(x<0?-1:1)*(20+8*(i%7)),dest=-320-Math.floor(rnd()*80);
 c.beginPath();c.moveTo(x,-60);c.lineTo(x,y);c.lineTo(x+off,y-Math.abs(off));c.lineTo(x+off,dest);
 for(let [r,f] of [[6,'#073631'],[3,'#39977f']]){c.lineWidth=r;c.strokeStyle=f;c.stroke()}
 via(x+off,dest,4);
 }
 for(let i=0;i<9;i++)via(-178+i*44,-428,7);
 for(let i=0;i<8;i++){
 let x=-239+i*64;
 text(x,-318,(j%2?'C':'R')+(j*8+i+1),13,ink,600);
 }
 c.restore()
 }
 for(let i=0;i<80;i++){
 c.save();c.translate(512,512);c.rotate(i*Math.PI/40);rect(-6,-499,12,20,i%5?'#dfa54d':'#f3e4b4');c.restore()
 }
 for(let r of [474,453])arc(512,512,r,'#73bca9',3);
 for(let j=0;j<2;j++){
 let x=512+(j*2-1)*168;
 rect(x-98,384,196,256,'#082525');c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(x-103,379,206,266);
 dot(x-81,402,7,'#b6cfc6');
 text(x-64,370,'U'+(j+1)+'  AUDIO',16,ink,600)
 }
 rect(354,60,316,59,'#094740');text(365,88,'PULSE   /   AMP  01',26,ink,700);text(367,109,'AUDIO SYSTEM     REV B    R',16,ink,600);
 for(let j=0;j<12;j++)via(502+(j%2)*20,375+j*24,5);
 for(let i=0;i<27000;i++)rect(rnd()*1024,rnd()*1024,1.6,1.6,'#dbfcee16');
 c.translate(1024,0);
 rect(0,0,1024,1024,gradient(c.createLinearGradient(10,40,930,0),'#926119','#fac243','#ffe490','#c07612','#ffc434'));
 for(let j=0;j<400;j++){let x=rnd()*1024,y=rnd()*1024;line(x,y,x+1.5,y+31,'#5338112f',2)}
 box(c,45,25,934,974,26,gradient(c.createLinearGradient(50,0,990,850),'#73797a','#dde0df','#949da3','#fff','#c5cfce','#868c8b'));
 for(let i=0;i<160;i++){let x=rnd()*924+50,y=rnd()*960+30;line(x,y,x+rnd()*6,y+45,'#fff1',2)}
 rect(42,51,940,88,'#232427');rect(42,890,940,62,'#212123');
 box(c,98,202,828,602,18,'#f4f2e9');
 const black='#16171a';
 text(143,298,'PULSE',77,black,900,320);text(141,352,'RECHARGEABLE Li-POLYMER',37,black,650,700);
 line(142,386,888,386,black,3);
 text(141,455,'3.7 V    800 mAh    2.96 Wh',47,black,750,703);
 text(143,513,'PL 503040   /   1S     4.20 V MAX',34,black,650,660);
 for(let j=0;j<19;j++)for(let k=0;k<19;k++)if(rnd()>.5||!j||k===18)rect(735+j*7,221+k*7,7,7,black);
 for(let x=147;x<840;){const w=2+rnd()*8;rect(x,561,w,104,black);x+=w+3+rnd()*6}
 text(143,746,'P01    16B     00872     +        −',38,black,650,708);
 return c.canvas
}

;
'use strict';
// Out points are exclusive. The library, timeline, player and full export all use this edit.
const cuts=[
 ['Form',0,2,2.86],
 ['Driver',2,4.2,5.79],
 ['Audio PCB',4.2,6.5,7.42],
 ['Power',6.5,8,9.23],
 ['Assembly',8,10.35,10.67],
 ['Orbit',10.35,12.55,11.56],
 ['PULSE',12.55,15,12.14]
];
const shotIndex=q=>Math.max(0,cuts.findIndex(v=>q>=v[1]&&q<v[2]));
const formatTC=q=>'00:00:'+String(Math.floor(q)).padStart(2,'0')+':'+String(Math.floor(q%1*24)).padStart(2,'0');
function spot(c,q,bounds,logo){
 const [x,y,w,h]=bounds;
 const idx=shotIndex(q),n=idx===3?6:idx>3?idx-1:idx,[,start,end]=cuts[idx],u=clamp((q-start)/(end-start));
 const colors=[['#faf3e6','#f6e1c8','#e5bf9e'],['#443026','#221e20','#0b0a0b'],['#173d3b','#0f2528','#061215'],['#fff4e4','#f6decb','#efc59d'],['#47454a','#242329','#100e13'],['#ff9041','#f54a14','#bf1600'],['#435262','#273545','#0a151c']][n];
 const m=model(x+w*.50,y+h*.5,h*.414,.5+.49*u,.12,[x,y,x+w,y+h]);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);c.scale(w/685,h/274);
 const {rect,text,line}=drawTools(c);
 rect(0,0,685,274,gradient(c.createRadialGradient(406,72,8,383,110,500),...colors));
 function shadow(ox,oy,rx){
 c.save();c.translate(ox,oy);c.scale(1,.086);rect(-rx,-rx,2*rx,2*rx,gradient(c.createRadialGradient(0,0,0,0,0,rx),'#2b0d0e59','#34181900'));c.restore()
 }
 if(n===0){
 m.pose=[x+w*(.41+.18*u),y+h*.51,h*(.65-.251*smooth(0,.75,u)),.23+.74*u];m.tilt=.28-.18*u;
 shadow(342,253,145);
 }
 if(n===1||n===2){
 m.inner=true;m.onlyDriver=true;m.parts.fill(0);
 const start=n===1?14:14,end=n===1?17:24;
 for(let i=start;i<=end;i++){
 let shift=n===1?[-.60,-.16,.23,.69][i-14]*(1-.9*smooth(.36,1,u)):0;
 m.parts[i*4+2]=shift;m.parts[i*4+3]=1;
 if(n===2&&i>=21)m.parts[i*4+2]=.22*(1-smooth(0,.68,u))
 }
 if(n===2){m.parts[29*4+3]=1;m.parts[123]=1;}
 m.pivot=n===1?[.65,0,-.43]:[.74,0,-.43];
 m.pose=[x+w*.5,y+h*.50,n===1?h*.93:h*(1.34-.44*u),n===1?.41+.74*u:1.07+.84*u];m.tilt=.23-.15*u;
 }
 if(n===6){
 m.inner=true;m.onlyDriver=true;m.parts.fill(0);
 for(let i=25;i<=28;i++){m.parts[i*4+3]=1;m.parts[i*4+2]=explodedOffsets[i-14]*(1-smooth(.06,.91,u))*.91}
 m.pivot=[-.74-.48*(1-smooth(.06,.91,u)),0,-.43];
 m.pose=[x+w*.5,y+h*.5,h*(.88+.15*u),-.62-.91*u];m.tilt=.205-.12*u
 }
 if(n===3){
 const spread=.99-.89*smooth(.40,1,u);
 m.pose=[x+w*.48,y+h*(.58-.065*u),h*(.332+.068*(1-spread)),.38+.35*u];
 for(let i=0;i<14;i++)m.parts[4*i+2]=spread;
 explodeInside(m,spread,spread);m.tilt=.18;
 shadow(344,245,252);
 }
 if(n===4){
 m.pose[3]=.65+2*Math.PI*u;m.tilt=.15;
 shadow(342,252,135);
 }
 if(n===5){
 m.pose[0]=x+w*.803;m.pose[3]=.58+.24*u;m.pose[2]=h*.407;
 c.globalAlpha=smooth(0,.145,u);c.drawImage(logo,17-56*(1-smooth(0,.17,u)),59,337,150);
 shadow(549,256,124);
 }
 c.restore();return m
}
const waveform=[181, 175, 152, 121, 110, 109, 69, 98, 54, 85, 54, 79, 47, 65, 63, 50, 60, 56, 55, 44, 61, 50, 49, 54, 53, 40, 49, 61, 49, 47, 51, 40, 43, 47, 36, 37, 41, 35, 31, 37, 34, 32, 33, 31, 30, 30, 32, 29, 30, 30, 28, 26, 29, 42, 42, 46, 38, 34, 37, 31, 29, 30, 25, 26, 24, 24, 80, 138, 100, 103, 84, 61, 68, 40, 51, 34, 37, 24, 26, 21, 36, 36, 30, 26, 22, 23, 20, 19, 16, 15, 14, 13, 13, 12, 13, 12, 11, 10, 10, 10, 9, 9, 9, 9, 10, 9, 111, 180, 147, 139, 100, 80, 77, 97, 103, 92, 54, 35, 56, 77, 73, 80, 52, 53, 57, 62, 62, 59, 61, 45, 56, 43, 60, 57, 58, 51, 49, 50, 47, 50, 39, 43, 36, 46, 33, 40, 89, 130, 139, 120, 109, 78, 46, 31, 48, 55, 56, 40, 19, 17, 53, 50, 46, 41, 32, 30, 32, 32, 27, 30, 21, 22, 27, 23, 24, 22, 22, 16, 20, 16, 22, 20, 17, 18, 15, 15, 99, 130, 114, 96, 86, 80, 65, 52, 41, 34, 35, 35, 27, 23, 27, 21, 22, 21, 20, 16, 12, 11, 13, 14, 11, 9, 8, 47, 54, 52, 56, 51, 55, 54, 51, 55, 54, 61, 155, 133, 110, 113, 112, 59, 70, 94, 65, 44, 74, 59, 40, 58, 54, 49, 52, 61, 54, 40, 53, 42, 42, 47, 35, 42, 36, 35, 36, 35, 41, 38, 29, 38, 25, 33, 29, 27, 31, 24, 28, 24, 111, 125, 129, 118, 87, 57, 68, 68, 38, 40, 49, 30, 22, 34, 34, 18, 25, 24, 13, 19, 20, 20, 20, 19, 16, 15, 14, 29, 35, 30, 25, 25, 19, 22, 11, 15, 12, 13, 12, 9, 89, 130, 114, 103, 78, 64, 59, 54, 40, 38, 36, 26, 21, 23, 190, 168, 137, 140, 127, 109, 70, 50, 54, 69, 73, 92, 75, 85, 60, 65, 49, 64, 50, 65, 56, 75, 49, 63, 44, 55, 53, 59, 53, 55, 50, 48, 44, 45, 39, 44, 38, 40, 38, 33, 43, 34, 84, 130, 118, 109, 103, 75, 56, 33, 22, 28, 41, 48, 68, 41, 54, 31, 35, 25, 29, 26, 29, 29, 26, 25, 24, 23, 24, 17, 22, 20, 18, 22, 19, 22, 17, 18, 15, 16, 39, 32, 31, 28, 22, 25, 19, 23, 16, 20, 15, 16, 14, 116, 127, 94, 90, 72, 62, 51, 45, 43, 36, 36, 30, 25, 109, 181, 147, 135, 103, 82, 72, 93, 98, 91, 54, 34, 55, 78, 73, 81, 52, 55, 57, 64, 61, 60, 59, 43, 55, 40, 58, 118, 139, 96, 67, 53, 59, 79, 82, 73, 41, 29, 31, 52, 47, 44, 34, 25, 38, 34, 41, 27, 34, 24, 32, 28, 30, 27, 52, 43, 40, 41, 32, 32, 32, 31, 23, 30, 23, 23, 27, 111, 121, 110, 107, 82, 61, 46, 47, 50, 44, 35, 20, 16, 30, 45, 32, 35, 22, 26, 138, 118, 84, 80, 73, 69, 60, 49, 44, 31, 30, 30, 29, 24, 16, 12, 13, 16, 14, 12, 8, 47, 54, 51, 57, 50, 54, 56, 51, 54, 54, 60, 60, 57, 120, 139, 155, 141, 99, 49, 77, 93, 65, 49, 73, 55, 33, 64, 59, 51, 58, 48, 46, 40, 49, 44, 33, 46, 35, 32, 38, 36, 40, 38, 29, 38, 25, 33, 29, 27, 31, 24, 28, 24, 111, 125, 129, 118, 87, 57, 68, 68, 38, 40, 49, 30, 22, 34, 34, 18, 25, 24, 13, 19, 20, 20, 20, 19, 16, 15, 14, 16, 12, 14, 13, 11, 12, 10, 13, 11, 12, 12, 9, 12, 88, 130, 113, 102, 78, 61, 59, 52, 40, 37, 34, 24, 19, 22, 17, 12, 15, 11, 8, 9, 9, 6, 7, 8, 4, 6, 6, 5, 5, 5, 5, 4, 5, 5, 5, 5, 4, 5, 4, 5, 6, 6, 8, 120, 147, 125, 117, 69, 106, 63, 85, 61, 72, 65, 61, 62, 62, 76, 59, 75, 59, 55, 61, 61, 56, 54, 57, 49, 50, 50, 73, 70, 68, 56, 56, 54, 51, 47, 49, 47, 41, 41, 41, 36, 38, 39, 31, 33, 36, 29, 33, 36, 32, 29, 29, 28, 27, 28, 27, 26, 25, 25, 22, 23, 23, 21, 22, 21, 19, 17, 21, 19, 18, 18, 17, 15, 16, 16, 13, 14, 14, 13, 12, 13, 12, 12, 11, 11, 10, 11, 9, 10, 10, 9, 8, 8, 7, 7, 6, 6, 6, 5, 5, 5, 5, 4, 4, 4, 4, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0];
function editor(c,t,big,pointers,logo,stills){
 const {rect,dot,line,text}=drawTools(c);
 const hi='#f1eff3',lo='#bbbcc3',yellow='#ffc832',accent='#6b6ad6';
 const tx=q=>504+q*27.68,thumb=i=>[558+48*(i%2),340+23.45*Math.floor(i/2)];
 c.save();c.beginPath();c.roundRect(494,303,452,205,5);c.clip();
 rect(494,303,452,205,'#151517');rect(494,303,452,13,gradient(c.createLinearGradient(0,303,0,316),'#424245','#343437'));
 ['#ff654d','#ffba41','#27ce58'].forEach((v,j)=>dot(500+6*j,309.5,2.15,v));
 function button(x,s,on=false){box(c,x,305.4,12,8.3,2,on?accent:'#505054');text(x+3,312,s,7,hi,600,7)}
 ['↓','+','◉'].forEach((v,j)=>button(526+13*j,v));['▥','▤','☷','↑'].forEach((v,j)=>button(889+j*13,v,j<3));
 text(679,312,'PULSE  /  Launch film',7.2,hi,600);
 rect(494,317,137,105,'#242426');rect(494,329,39,93,'#303033');
 text(499,325,'▦     ♫     T',7.3,hi);text(553,325,'All Clips       ⌕    ≡',6.6,lo);
 const rows=['▾  PULSE','  ▾  Launch','     Video','     Music','     Titles','     Renders'];
 const focus=t<.95?3:t<2.48?4:5;
 rows.forEach((v,i)=>{if(i===focus)rect(494,332+10*i,39,10,'#635bb4');text(496,339+10*i,v,6.1,hi,550,36)});
 const drag=.265;
 const path=[],held=[];
 function move(a,b,x,y,u,v){path.push([a-.04,x,y],[a,x,y],[b,u,v],[b+.02,u,v]);held.push([a,b])}
 move(.02,.21,518,356,518,367);move(.39,.78,558,343,510,489);
 move(.95,1.08,514,376,515,376);move(1.29,1.63,557,343,856,448);
 move(1.78,1.92,783,368,742,368);move(2.41,2.58,530,386,516,386);
 const music=(x,y,w,h)=>{
 box(c,x,y,w,h,1,'#195631');
 const n=Math.floor(w*1.8);
 for(let i=0;i<n;i++){
 let l=Math.min(1,waveform[Math.floor(i*800/n)]/95);
 rect(x+i*w/n,y+h*(1-l*.89),w/n,h*l*.89,'#75c490')
 }
 rect(x,y+h*.32,w,.45,'#bbd8c9')
 };
 if(t<.95){music(537,334,88,20);text(539,361,'Pulse.wav',6.5,hi)}
 else if(t<2.48){box(c,537,334,85,32,1,'#131315');text(553,354,'T   Basic Title',7.2,hi);text(539,374,'Titles',7,hi)}
 let result=null,q=0,selected=-1;
 const screen=[633,333,208,83.2],view=t>=12.9;
 rect(632,317,210,12,'#272729');text(636,325,'4K  24p',6,lo);text(703,325,'▣   PULSE 01',7,hi,650);text(795,325,'Fit     View ▾',6.5,lo);
 rect(632,329,210,94,'#080809');
 rect(494,427,452,11,'#343437');text(499,435,'Index     ▣     ⊟     ⊕     ↗    ⌄',6.5,hi);
 text(677,435,'‹     ▣    Launch film       15:00    ›',6.6,hi,600);text(859,435,'◈     ⌁      ◉      ▧     ▥      ▦',7,'#bfc2d8');
 rect(494,439,452,69,'#202023');
 for(let j=0;j<=120;j++){
 const x=tx(j/8);rect(x,439,.42,j%8?2:5,'#67676e');
 if(j%16===0)text(x+1,445,formatTC(j/8).slice(3,8),5.6,lo)
 }
 if(t>.39){
 const a=smooth(.39,.78,t);music(mix(551,504,a),mix(336,486,a),mix(75,415.2,a),13);
 if(a===1)text(507,491,'Pulse.wav',5.6,'white')
 }
 if(t>=1.29){
 const a=smooth(1.29,1.63,t),x=mix(551,tx(12.55),a),y=mix(336,449,a);
 box(c,x,y,67,7,1,'#644291');text(x+2,y+5.8,'T   '+(t<1.79?'Basic Title':'PULSE'.slice(0,Math.floor(clamp((t-1.79)/.35)*5))),5.9,hi);
 if(t<2.86){rect(...screen,gradient(c.createLinearGradient(633,333,841,414),'#ff6827','#c62007'));if(t>1.79)c.drawImage(logo,671,345,124*smooth(1.79,2.18,t),55*smooth(1.79,2.18,t))}
 }
 for(const [i,[name,a,b,pick]] of cuts.entries()){
 const [x,y]=thumb(i),end=pick+drag,dx=tx(a),w=tx(b)-dx-.55,dy=458;
 if(t>2.48&&t>=pick-.18){
 c.drawImage(stills[i][1],x-21,y-9,42,16.8);text(x-21,y+12,name,5.5,hi,550);
 if(t>=pick-.08&&t<end){c.strokeStyle=yellow;c.lineWidth=1;c.strokeRect(x-21,y-9,42,16.8)}
 }
 move(pick,end,x,y,dx+6,dy+9);
 if(t>=pick){
 const f=smooth(pick,end,t),X=mix(x-6,dx,f),Y=mix(y-9,dy,f);
 selected=i;q=mix(a+.1,b-.05,clamp((t-pick)/Math.min(1.25,(cuts[i+1]?.[3]??12.72)-pick)));
 if(f<1){rect(dx,458,w,24,'#5277b05a');line(dx,445,dx,493,yellow,.7)}
 box(c,X,Y,w,25,1,'#305485');
 text(X+2,Y+5.8,name,5.8,hi,600,w-4);
 const n=Math.ceil(w/28);
 for(let k=0;k<n;k++)c.drawImage(stills[i][Math.floor(k*3/n)],X+1+(w-2)*k/n,Y+7,(w-2)/n,14);
 for(let k=1;k<w-1;k+=.75){const amp=waveform[Math.floor(800*(a+(b-a)*k/w)/15)]/55;rect(X+k,Y+22,.65,Math.min(2.8,amp),'#89abcf')}
 if(t<end+.15){c.strokeStyle=yellow;c.lineWidth=.95;c.strokeRect(X,Y,w,25)}
 }
 }
 const tools=[
 [3.36,3.74,tx(2)+11,468,tx(2),468],[3.99,4.33,857,355,914,355],
 [4.59,5.45,tx(.2),441,tx(1.94),441],[6.29,6.6,tx(4.2)+12,470,tx(4.2),470],
 [6.86,7.16,tx(2.15),441,tx(4.18),441],[7.94,8.2,tx(6.5)+8,471,tx(6.5),471],
 [8.38,8.94,tx(4.28),441,tx(6.49),441],[9.82,10.34,tx(6.51),441,tx(7.98),441],
 [12.52,12.76,tx(14.9),441,tx(0),441],[12.86,12.94,699,420,699,420],
 [14.39,14.52,921,313,932,309],[14.61,14.72,910,324,897,324]
 ];
 let gain=0;
 for(const action of tools){
 const [a,b,x,y,u,v]=action;move(...action);
 if(t<a||t>b)continue;
 const k=smooth(a,b,t),z=mix(x,u,k);
 if(y===441)q=clamp((z-504)/415.2)*14.99;
 if(y>450){rect(u,458,z-u,25,'#456590');rect(z,456,1.8,29,yellow);box(c,z-14,446,31,10,1,'#101014');text(z-11,453,'−'+Math.round((z-u)/27.68*24)+' fr',6,hi)}
 if(a===3.99)gain=k
 }
 if(t>4.33)gain=1;
 if(view)q=Math.min(14.985,Math.max(0,(t-12.9)*10.1));
 if(selected>=0){
 result=spot(c,q,screen,logo);
 if(t<5.79)result.grade=.25*(1-gain);
 }
 rect(632,416,210,10,'#232326');text(638,423,'⊹   ⌄     ◈',6,hi);text(694,423,view&&q<14.98?'Ⅱ':'▶',6,hi);text(707,423,formatTC(q),7.2,hi,500);text(829,423,'⤢',7,hi);
 rect(843,317,103,109,'#252527');rect(843,317,103,12,'#343436');text(848,325,'▣   ♪   ⓘ     '+(selected>=0?cuts[shotIndex(q)][0]:'PULSE'),7,hi,650);
 for(const [i,s] of ['Compositing','Transform','Crop','Distort','Stabilization','Rolling Shutter'].entries()){
 const y=[330,362,382,393,404,415][i];rect(844,y,101,10,'#333336');rect(848,y+3,4.8,4.8,i<3?accent:'#68686d');
 text(856,y+7.3,s,6.2,hi,600);text(933,y+7.3,'⌄',6,hi)
 }
 text(849,347,'Blend Mode       Normal    ▾',6.1,lo);text(849,357,'Opacity',5.8,lo);
 line(873,355,915,355,'#86868c',1.5);dot(873+41*gain,355,2.5,'#efefef');text(918,357,Math.round(85+15*gain)+'%',5.9,hi);
 text(849,379,'Scale              100%     ◆',6,lo);
 const level=Math.min(1,waveform[Math.floor(799*q/15)]/70);
 for(let k=0;k<2;k++){
 rect(927+6*k,451,4.8,48,'#121313');
 for(let i=0;i<24;i++)if((i/24)<level*(1-k*.07)&&t>.75&&q<14.98)rect(927+6*k,497-i*2,4.6,1.68,i>=22?'#ff7355':i>=19?'#e7de4f':'#55c25c');
 }
 text(927,505,'L  R',5.6,lo);
 const ph=tx(q);rect(ph,439,.77,63,'#f3e7d1');dot(ph,440,1.35,'#faf1d8');
 if(t>=14.48&&t<14.79){box(c,831,316,110,35,3,'#39393f');rect(833,318,106,12,'#316bb6');text(839,326,'Export File…',7,hi);text(839,343,'Add Destination…',7,hi)}
 if(t>=14.79){box(c,631,306,175,16,3,'#424247');text(640,316,'PULSE-Launch.mp4',7,hi);rect(725,312,74,3,'#222224');rect(725,312,74*smooth(14.79,15.53,t),3,'#797ff3')}
 path.sort((a,b)=>a[0]-b[0]);
 if(t>=0&&t<14.78){
 let [x,y]=pathAt(t,path);
 if(t>12.98&&t<14.38){x=tx(q);y=443}
 pointers.push([x,y,3,held.some(([a,b])=>t>=a&&t<b)])
 }
 c.restore();return result
}

;
'use strict';
const mix=(a,b,f)=>a+(b-a)*f;
const clamp=x=>Math.min(1,Math.max(x,0));
const sweep=(t,a,b)=>smooth(a,b,t);
const mask=ids=>ids.reduce((m,i)=>m|(1<<i),0);
function model(x,y,scale,angle,tilt,clip){
 const parts=new Float32Array(124);
 for(let i=0;i<14;i++)parts[i*4+3]=1;
 return {pose:[x,y,scale,angle],tilt,clip,parts,finish:[1,1,1,1],selected:0,tiles:0,grade:0};
}
// Identical transforms to the WebGL vertex shader. Handle tips stay on their parts.
function projectPoint(m,x,y,z){
 const [cx,cy,r,a]=m.pose,b=m.tilt;
 const u=x*Math.cos(a)-y*Math.sin(a),d=x*Math.sin(a)+y*Math.cos(a);
 const v=z*Math.cos(b)-d*Math.sin(b),depth=d*Math.cos(b)+z*Math.sin(b),f=m.ortho?r:r*4.8/(4.8-depth);
 return [cx+u*f,cy-v*f]
}
function pathAt(t,p){
 let prev=p[0];if(t<=prev[0])return prev.slice(1);
 for(let i=1;i<p.length;i++){
 const q=p[i];if(t<q[0])return [1,2].map(j=>mix(prev[j],q[j],smooth(prev[0],q[0],t)));prev=q
 }
 return prev.slice(1);
}
function drawTools(c){
 function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 function line(x,y,u,v,color,width=1,dash=[]){
 c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();c.setLineDash([])
 }
 function text(x,y,str,size,color='#25374b',weight=500,max=200){
 c.font=weight+' '+size+'px -apple-system,"DejaVu Sans",Arial,sans-serif';c.textAlign='left';c.fillStyle=color;c.fillText(str,x,y,max)
 }
 function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 return {rect,line,text,dot};
}
const insertions=[
 // parts, source row, pick up, drop, target, feature
 [[0,1],0,5.40,5.88,[0,0,.9],'Headband'],
 [[2,3],1,6.05,6.43,[-.82,0,.17],'Guide rails'],
 [[4,5],2,6.59,6.95,[-.48,0,-.43],'Ear cushion L'],
 [[6],3,7.08,7.41,[-.72,0,-.43],'Housing L'],
 [[7,8],4,7.54,7.89,[-.90,0,-.43],'Outer shell L'],
 [[9,10],2,8.02,8.34,[.48,0,-.43],'Ear cushion R'],
 [[11],3,8.47,8.79,[.72,0,-.43],'Housing R'],
 [[12,13],4,8.93,9.27,[.90,0,-.43],'Outer shell R']
];
const operations=[
 {ids:[13],a:10.12,b:10.56,row:'Outer shell R',axis:'X',mm:125},
 {ids:[12,11,10,9],a:10.78,b:11.18,row:'Right driver',axis:'X',mm:80},
 {ids:[4,5,6,7,8],a:11.35,b:11.74,row:'Left driver',axis:'-X',mm:125},
 {ids:[0,1],a:11.93,b:12.31,row:'Headband',axis:'Z',mm:55}
];
function cad(c,t,pointers,detail=0){
 if(detail>0&&detail<9.75)return driverStudy(c,detail,pointers);
 const {rect,line,text,dot}=drawTools(c),blue='#1478d0';
 const time=(a,b)=>sweep(t,a,b);
 rect(120,131,333,352,gradient(c.createLinearGradient(0,131,0,483),'#c4d4e5','#e4edf4','#f8fbff','#eef4fa'));
 rect(453,242,13,241,'#eff4f8');
 const zoom=time(9.55,10.07),spin=time(9.64,10.08),save=time(12.86,13.36);
 const m=model(289-3*zoom,284+21*zoom,131-87*zoom,.51+.16*time(7.89,8.02)-.13*spin+.165*save,.13+.05*spin,[120,131,452,477]);
 m.ortho=true;
 m.parts.fill(0);
 const shadow=(x,y,w)=>{c.save();c.translate(x,y);c.scale(1,.095);rect(-w,-w,2*w,2*w,gradient(c.createRadialGradient(0,0,0,0,0,w),'#394f6d50','#59718a00'));c.restore()};
 if(t>5.85)shadow(285,421-39*zoom,145);
 const motion=[[4.77,147,144],[5.04,51,78],[5.17,51,78]];
 let hit=Math.abs(t-5.08)<.085;
 const inserted=insertions.filter(o=>t>=o[3]);
 if(t>=5.07&&t<9.39){
 rect(32,244,86,182,'#fff');box(c,33,245,83,17,2,'#dee8f6');text(38,256,'Insert Component',7.2,'#2f4e69',700);
 const labels=['Headband','Guide rails','Ear cushion','Housing','Outer shell'];
 labels.forEach((name,i)=>{
 const y=275+22*i;
 const active=insertions.find(o=>t>=o[2]-.08&&t<o[3]&&o[1]===i);
 if(active)rect(32,y-10,86,20,'#b9dcff');
 dot(43,y,7,['#fa5722','#96a4ae','#e94717','#e5501b','#bb6b41'][i]);
 dot(43,y,i===2?4:2,i===2?'white':'#e9b386');text(54,y+3,name,7.5)
 });
 text(36,398,inserted.length+' components',7,'#627487');
 box(c,33,63,34,35,2,'#1688fc24');
 }
 for(const [ids,row,a,b,anchor] of insertions){
 const src=[74,275+22*row],dest=projectPoint(m,...anchor);
 motion.push([a-.045,...src],[a,...src],[b,...dest]);
 if(t<a)continue;
 const phase=time(a,b),moving=t<b;
 for(let i of ids){
 m.parts[i*4+3]=1;
 if(moving){m.parts[4*i]=(src[0]-dest[0])*(1-phase);m.parts[4*i+1]=(src[1]-dest[1])*(1-phase)}
 }
 if(moving){
 hit=true;m.selected=mask(ids);
 const coords=[mix(src[0],dest[0],phase),mix(src[1],dest[1],phase)];
 line(...coords,...dest,blue,.9,[3,3]);line(dest[0]-12,dest[1],dest[0]+12,dest[1],blue);
 line(dest[0],dest[1]-12,dest[0],dest[1]+12,blue);
 }else if(t<b+.12){m.selected=mask(ids);dot(...dest,4,'#12b683')}
 }
 const exploded=t>=9.54;
 motion.push([9.51,287,76],[9.64,287,76]);
 if(t>=9.39){rect(32,245,86,180,'white');
 inserted.forEach((e,i)=>{rect(39,255+15*i,6,6,'#78a2c3');text(51,261+15*i,e[5],7.7)});
 }
 if(t>9.45&&t<12.65)box(c,269,62,37,37,1,'#0a8eff32');
 if(Math.abs(t-9.54)<.09)hit=true;
 if(exploded&&t<12.65){
 rect(31,132,87,349,'#f8fafc');text(38,146,'Exploded View',9,'#142f48',700);
 text(36,163,'✓',14,'#309348',700);text(59,162,'×',15,'#c44944',700);
 rect(33,173,83,15,'#dce6ee');text(37,184,'Explode Steps',8);
 }
 for(const [i,op] of operations.entries()){
 const {a,b,ids,row,axis,mm}=op,d=time(a,b);
 const begin=ids[0]===13?[.94,0,-.43]:i===1?[.73,0,-.43]:i===2?[-.87,0,-.43]:[0,0,.94];
 const end=begin.slice();end[i===3?2:0]+=mm/100*(i===2?-1:1);
 const src=projectPoint(m,...begin),dest=projectPoint(m,...end);
 motion.push([a-.04,...src],[a,...src],[b,...dest]);
 if(t<a)continue;
 for(let j of ids)m.parts[j*4+2]=d;
 if(t<12.65){
 const active=t<b+.13;
 rect(34,191+i*16,81,15,active?'#b8daff':'#f0f4f7');
 text(37,202+i*16,(i+1)+'   '+row,7.7);
 rect(34,260,82,16,'#dce6ee');text(37,271,'Direction',8);
 rect(35,280,79,17,'#e5f4ff');text(39,292,axis+' axis',8);
 rect(35,303,79,19,'white');text(39,316,Math.round(mm*d)+'.00 mm',9,blue,600);
 if(active){
 hit=t<b;m.selected=mask(ids);
 const x=mix(src[0],dest[0],d),y=mix(src[1],dest[1],d);
 line(...src,...dest,blue,1.1,[4,2]);dot(...dest,3,blue);
 const cx=Math.min(393,Math.max(134,x-25)),cy=i===3?y-30:413;
 line(x,y,cx+24,cy+7,'#2869a2',.8,[3,2]);box(c,cx,cy,58,17,2,'#fff');text(cx+5,cy+12,Math.round(mm*d)+' mm',10,blue,700)
 }
 }
 }
 motion.push([12.62,41,157],[12.72,41,157],[13.13,146,56],[13.43,146,56],[13.74,184,76],[14.05,184,76]);
 if(t>=12.65){
 rect(32,134,86,110,'#fff');text(35,151,'Pulse 01.SLDASM',8,'#1a2e43',700);
 text(39,174,'Configurations',7.6);rect(33,182,85,17,'#c2dff9');text(37,194,'ExplView1',8.2,'#12548f',700);
 operations.forEach((o,i)=>text(46,211+i*13,'Step '+(i+1)+'   '+o.mm+' mm',7));
 }
 if(t>13.1&&t<13.77){
 rect(122,62,104,67,'#fff');['Rebuild','Zoom to Fit','Rotate View','View Orientation'].forEach((s,i)=>{if(i===1)rect(122,78,104,16,'#acd8ff');text(128,73+i*16,s,8)})
 }
 if(t>=13.77){m.pose[2]+=1*time(13.77,14.03)}
 if(t>=4.8&&t<14.12)pointers.push([...pathAt(t,motion),1,hit||[12.65,13.12,13.77].some(q=>Math.abs(q-t)<.074)]);
 if(detail===9.75)explodeInside(m,time(10.77,11.18),time(11.35,11.74));
 if(t>=14.12){
 const u=t-14.12;
 const k=smooth(.29,1.15,u),r=smooth(1.42,2.4,u),side=smooth(2.74,3.84,u);
 const track=[[0,184,77],[.27,64,191],[1.13,69,191],[1.43,281,290],[2.4,362,279],[2.75,77,191],[3.77,77,191],[4.18,147,57]];
 track.push([4.3,65,191],[5.21,65,191]);if(u<5.23)pointers.push([...pathAt(u,track),1,u>4.3||u<.46||u>1.4&&u<2.42||Math.abs(u-2.76)<.12]);
 const amount=1-k+side*(1-smooth(4.31,5.21,u));
 for(let i=0;i<14;i++)m.parts[i*4+2]=amount;
 explodeInside(m,amount,amount);
 m.pose=[286,288+16*amount,Math.min(132,147/(1.04+2.26*amount)),.70-.94*r+.71*side];m.tilt=.15-.21*r+.25*side;
 rect(34,182,83,17,'#cee5f9');text(37,194,u<.3?'ExplView1':u<2.76||u>4.31?'Collapse':'Explode',8,'#12548f',700);
 }
 return m
}
function blender(c,t,pointers){
 const {rect,line,text,dot}=drawTools(c);
 const v=[515,86,851,242],m=model(685,162,63,.58,.16,v);
 const blue='#4778ae',light='#e5e6e8',dim='#b8bbc2',orange='#ff9432';
 const shots=[],moves=[];
 const at=(a,b)=>smooth(a,b,t);
 const drag=(a,b,x,y,u,v)=>{shots.push([a-.035,x,y],[a,x,y],[b,u,v],[b+.035,u,v]);moves.push([a,b])};
 const render=t>=10.95,anim=t>=7.3;
 c.save();c.beginPath();c.rect(514,46,434,222);c.clip();
 rect(515,73,337,13,'#313136');
 text(521,82,render?'Image Editor      View    Image        Render Result                  Slot 1      Combined':'Object Mode     View     Select     Add     Object                    Global           Options',7.1,light,550,322);
 rect(516,60,429,13,'#212125');text(529,69,'File    Edit    Render    Window    Help',7.4,light,550,141);
 for(const [j,str] of ['Layout','Modeling','Shading','Animation','Rendering'].entries()){
 const X=[677,715,762,807,858][j];
 if(j===(render?4:anim?3:t>=4.38?2:t>.22?1:0))box(c,X-4,61,5*str.length+8,12,2,'#4a4b50');
 text(X,70,str,7.4,light,600)
 }
 // Every viewport stroke, shadow and axis shares the exact clipping rectangle of the 3D model.
 c.save();c.beginPath();c.rect(v[0],v[1],v[2]-v[0],v[3]-v[1]);c.clip();
 rect(515,86,337,156,gradient(c.createRadialGradient(688,148,2,684,159,202),render?'#505057':'#4b4b4d',render?'#2a292e':'#37373a',render?'#0d0c10':'#252527'));
 if(!render){
 for(let i=-21;i<=21;i++)line(680+i*7,158,687+i*37,255,'#8b8b9355',.54);
 for(let j=1;j<=10;j++)line(512,158+j*j,861,158+j*j,'#90909755',.5);
 line(513,194,856,194,'#c24b4c9a',.8);line(680,158,750,252,'#71c075aa',.78);
 text(539,97,anim?'Camera Perspective':'User Perspective',7.4,light);
 for(let i=0;i<7;i++){
 const y=97+i*17;box(c,518,y-8,15,15,2,i===(t<4.4?1:3)?blue:'#262629');
 const col=i===3?orange:light;line(522,y,529,y,col,1);line(525,y-4,525,y+4,col,1);if(i%2)dot(525,y,2.6,'#69696c')
 }
 for(const [x,y,n,col] of [[835,99,'Z','#458bed'],[821,114,'Y','#72ba53'],[845,113,'X','#cc565a']]){line(832,110,x,y,col,1.1);dot(x,y,5,col);text(x-2,y+2,n,6,'white',700)}
 if(anim){c.strokeStyle='#c5c4c5';c.setLineDash([3,3]);c.lineWidth=.7;c.strokeRect(536,91,290,146);c.setLineDash([])}
 }
 c.restore();
 rect(852,73,95,194,'#303034');rect(852,73,95,13,'#222224');text(857,82,'Scene Collection',7.4,light,600);
 const parts=[['Band',[0,1],[0,0,.85]],['Yokes',[2,3],[.76,0,.1]],['Pads',[4,5,9,10],[-.5,0,-.4]],['Ear cups',[6,11],[.71,0,-.43]],['Covers',[7,8,12,13],[.92,0,-.43]]];
 let label='';
 m.parts.fill(0);m.finish.fill(0);
 drag(.05,.24,710,66,729,66);
 for(let j=0;j<parts.length;j++){
 const [name,ids,anchor]=parts[j],y=94+11*j,a=.46+j*.72,b=a+.34,d=at(a,b);
 const end=projectPoint(m,...anchor);
 drag(a,b,885,y,...end);
 if(t>=a&&t<b+.31)rect(853,y-7,93,11,blue);
 dot(866,y-1,2.5,t>=a?orange:'#8d8582');text(874,y+2,name,7.3,light);text(927,y+2,t>=b?'◉':'○',7,light);
 if(t<a)continue;
 for(let id of ids){
 const p=4*id;m.parts[p+3]=1;
 m.parts[p]=(885-end[0])*(1-d);m.parts[p+1]=(y-end[1])*(1-d);
 m.parts[p+2]=.48*(1-at(b,b+.29))
 }
 if(t<=b+.28){label=name;m.selected=mask(ids)}
 if(t>=b&&t<b+.28){
 const [x,y]=end;line(x-21,y,x+23,y,'#f3645b',1.2);line(x,y-21,x,y+18,'#71c870',1);dot(x,y,3,orange);
 }
 }
 if(t<4.4){
 text(860,162,'Mirror',8,light,700);text(860,177,'Axis',7.2,light);
 ['X','Y','Z'].forEach((l,j)=>{box(c,878+j*18,168,17,12,2,j?'#55555b':blue);text(884+j*18,177,l,7,'white')});
 text(860,199,'Subdivision',7.6,light,600);box(c,857,206,84,13,2,'#55575e');text(863,215,'Viewport      '+(t>4?2:1),7.7,light);
 text(540,107,'Collection  |  '+label,7.1,dim);
 m.wire=t>=3.84&&t<4.16;drag(3.89,4.05,890,213,930,213);drag(4.19,4.35,752,65,776,65)
 }
 const swatches=[['Cushions','#de4515',[-.51,0,-.4]],['Enclosure','#fd6521',[0,0,.92]],['Copper','#da8452',[.93,0,-.44]],['Mesh','#141416',[-.47,0,-.4]]];
 if(t>=4.4&&!anim)text(859,164,'Material Slots',8,light,600);
 swatches.forEach(([name,color,anchor],j)=>{
 const y=178+j*16,a=4.54+j*.62,b=a+.37,dest=projectPoint(m,...anchor);
 drag(a,b,863,y,...dest);
 if(t>=4.4&&!anim){rect(857,y-7,84,14,t>a-.07&&t<b+.11?'#476382':'#404043');dot(864,y,5,color);text(874,y+3,name,8,light)}
 if(t>=a&&t<b){const u=at(a,b);dot(mix(863,dest[0],u)-8,mix(y,dest[1],u)-5,6,color)}
 if(t>=b)m.finish[j]=1
 });
 drag(7.01,7.26,778,66,820,66);
 // Set the first, middle and last keys, shuttle the playhead, then render the shot once.
 drag(7.48,7.59,932,193,932,193);
 drag(7.83,8.2,537,259,688,259);drag(8.38,8.64,881,193,932,193);
 drag(8.82,9.1,688,259,839,259);drag(9.26,9.46,881,193,932,193);
 drag(9.63,10.09,839,259,537,259);drag(10.32,10.53,600,65,600,65);drag(10.68,10.9,611,96,639,102);
 let f=.5*(at(7.83,8.2)+at(8.82,9.1))-at(9.63,10.09)+at(10.95,11.85);
 let angle=.5*(at(8.38,8.64)+at(9.26,9.46))-at(9.63,10.09)+at(10.95,11.85);
 if(t>11.85){
 drag(11.89,12.11,568,249,637,249);drag(13.35,13.7,840,258,662,258);drag(13.98,14.41,663,258,759,258);
 angle=f=at(12.1,13.34)-.59*at(13.35,13.7)+.32*at(13.98,14.41)
 }
 m.pose[3]+=angle*Math.PI*2;
 if(anim){
 text(859,162,'Transform',8,light,600);text(859,178,'Rotation',7,dim);
 box(c,856,185,85,14,2,t>=7.5?'#86772d':'#4a5059');
 text(860,195,'Z      '+Math.round(360*angle)+'°',8,light);text(928,195,'◆',7,'#ffd565');
 text(859,216,'Scale',7,dim);box(c,856,220,85,12,2,'#53535a');text(861,229,'XYZ    1.000',7.5,light);
 rect(515,243,336,24,'#2e2e32');text(520,251,'Playback     Keying     View             ◀◀    ◀    ▶   ▶▶                Start    1        End   120',7,light,500,326);
 for(let j=0;j<13;j++){const x=537+j*25.16;line(x,253,x,267,'#151516',.45);text(x-4,265,String(j*10),6.5,dim)}
 for(const [x,k] of [[537,7.51],[688,8.6],[839,9.44]])if(t>=k){c.save();c.translate(x,258);c.rotate(.7854);rect(-3,-3,6,6,'#ffcb4b');c.restore()}
 rect(537+302*f,252,1.4,15,'#3993da')
 }
 if(t>=10.49&&!render){rect(587,74,119,33,'#202126');rect(588,91,117,15,'#347cc0');text(594,85,'Render Image',8,light);text(594,102,'Render Animation',8,light)}
 if(render){
 const progress=at(10.95,11.85);
 rect(515,86,335*progress,2,blue);text(521,99,(progress>=1?'Playback':'Rendering')+'   '+(1+Math.floor(119*f))+' / 120',8,light,600);
 m.tiles=progress<1?Math.max(.001,progress):0;
 }
 if(t>=0&&t<14.42)pointers.push([...pathAt(t,shots),2,moves.some(([a,b])=>t>=a&&t<=b)]);
 c.restore();return m
}

;
'use strict';
function wordmark(){
 const el=document.createElement('canvas');el.width=1344;el.height=596;
 const c=el.getContext('2d');c.scale(2,2);c.fillStyle='#fff1d8';c.save();c.translate(54,2);c.transform(1,0,-.19,1,0,0);
 const glyphs=[
 'M0 0H76Q111 0 111 44V103Q111 146 75 146H45V244H0ZM45 32V112H56Q66 112 66 99V45Q66 32 56 32Z',
 'M0 0H45V198Q45 211 57 211T69 198V0H114V197Q114 247 57 247T0 197Z',
 'M0 0H45V206H99V244H0Z',
 'M113 79H69V47Q69 33 57 33T45 47V66Q45 78 59 91L98 127Q114 143 114 165V197Q114 247 57 247T0 200V161H45V198Q45 213 57 213T69 200V181Q69 169 57 157L16 118Q0 103 0 77V48Q0 -2 57 -2T113 48Z',
 'M0 0H104V37H45V97H98V134H45V207H104V244H0Z'];
 glyphs.forEach((path,j)=>{c.fill(new Path2D(path),'evenodd');c.translate([122,126,109,126,0][j],0)});
 c.restore();c.font='bold 19px Arial, sans-serif';c.fillText('S O U N D   I N   M O T I O N',7,285);return el
}
function workspaceArt(ui,editorDesktop){
 const c=surface(2880,1620);c.scale(3,3);
 const {rect,text,line,dot}=drawTools(c),hi='#f0f3f9';
 appChrome(c,ui.symbols).swarm(480,false);
 for(const [i,p] of [[0,[1,26.5,478,513]],[1,[481,26.5,478,251]],[2,[481,289,478,250.5]]])if(i===2)c.drawImage(editorDesktop,...p);else ui.guest(c,i,...p);
 function frame(x,y,w,h,color,r=5){
 c.save();c.shadowBlur=25;c.shadowColor='#09092282';c.shadowOffsetY=8;box(c,x,y,w,h,r,color);c.restore();
 c.lineWidth=.55;c.strokeStyle='#0a0a10af';c.beginPath();c.roundRect(x,y,w,h,r);c.stroke()
 }
 const gray='#394451';
 frame(30,44,437,455,'white');
 c.save();c.beginPath();c.roundRect(30,44,437,455,5);c.clip();
 rect(30,44,437,18,'#353943');
 c.save();c.translate(37,56.7);c.transform(1,0,-.21,1,0,0);text(0,0,'SOLIDWORKS',8.4,'#ff6a53',800,61);c.restore();
 text(103,56,'File    Edit    View    Insert    Tools    Window    Help',6.7,hi,550,169);
 text(277,56,'Pulse 01.SLDASM',7,hi,600);
 text(415,56,'—      □      ×',7,hi);
 rect(30,62,437,38,gradient(c.createLinearGradient(0,62,0,100),'#fff','#dce3ed'));
 const labels=['Insert|Component','Mate','Linear|Pattern','Smart|Fasteners','Move|Component','Reference|Geometry','Exploded|View','Bill of|Materials','Section|View','Hide / Show','Rebuild'];
 function cube(x,y,k,fill){
  c.save();c.translate(x,y);c.scale(k,k);
  for(const [shape,color] of [['M-6 -3L0 -6L6 -3L0 0Z','#dceaf8'],['M-6 -3V4L0 7V0Z',fill],['M6 -3V4L0 7V0Z','#93bacf']]){
  const p=new Path2D(shape);c.fillStyle=color;c.strokeStyle='#285476';c.lineWidth=.75;c.fill(p);c.stroke(p)
  }c.restore()
 }
 for(let j=0;j<labels.length;j++){
 const x=49.6+39.7*j,y=73,g='#457197',d='#1b5782';
 if(j)line(x-19.5,65,x-19.5,96,'#abb1b9',.35);
 const label=labels[j].split('|');
 label.forEach((v,l)=>{c.font='500 6.6px DejaVu Sans,sans-serif';text(x-Math.min(36,c.measureText(v).width)*.5,88+l*7,v,6.6,'#25374b',500,36)});
 switch(j){
 case 0:cube(x-1,y,1,'#649dcc');line(x+1,y+3,x+8,y+3,'#198041',1.4);line(x+4.5,y,x+4.5,y+6,'#198041',1.4);break;
 case 1:for(let k=0;k<2;k++){cube(x-3+6*k,y-3+5*k,.7,k?'#5b9e65':'#b39256')}break;
 case 2:for(let k=0;k<9;k++)cube(x-5+(k%3)*5,y-5+Math.floor(k/3)*5,.32,'#4781bd');break;
 case 3:case 7:for(let k=0;k<5;k++){rect(x-6,y-6+3*k,12,2.6,k?'#e5ecf2':g);line(x-6,y-6+3*k,x+6,y-6+3*k,g,.5)}for(let k of [-6,-2,2,6])line(x+k,y-6,x+k,y+6,g,.6);break;
 case 4:for(let k=0;k<4;k++){c.save();c.translate(x,y);c.rotate(k*Math.PI/2);line(0,0,0,7,'#c19332',2);line(0,7,2.5,4,'#ad741f');line(0,7,-2.5,4,'#ad741f');c.restore()}break;
 case 5:c.save();c.translate(x,y);c.rotate(.785);rect(-5,-5,10,10,g);rect(-4,-4,8,8,'white');rect(-3,-3,6,6,d);c.restore();break;
 case 6:for(let k=0;k<3;k++)cube(x+(k-1)*4,y+4-k*4,.63,k===1?'#86b65b':'#d4a23d');break;
 case 8:cube(x,y,1,'#92cbe2');line(x-7,y+4,x+7,y-4,'#d87045',1.75);break;
 case 9:c.strokeStyle=g;c.lineWidth=.9;c.beginPath();c.ellipse(x,y,8,4,0,0,Math.PI*2);c.stroke();dot(x,y,3,d);break;
 case 10:box(c,x-3,y-8,6,15,2,'#3a4857');['#e05339','#e8b855','#71cd7a'].forEach((f,j)=>dot(x,y-5+j*4.5,1.8,f));
 }
 }
 rect(30,100,437,13,'#f6f7fa');rect(33,100,42,12,'white');
 text(38,109,'Assembly',7,'#172737',700);
 text(82,109,'Layout        Sketch        Markup        Evaluate        DimXpert        SOLIDWORKS Add-Ins',6.8,gray,500,347);
 rect(30,113,437,18,'#c9d7e8');
 rect(31,113,87,370,'#fff');line(119,113,119,483,'#bcc5ce');
 rect(31,113,87,18,'#e8edf2');
 [40,56,72,88,104,201,217,233,249,265,281,297,313,329,345,361,377].forEach((x,j)=>{
 if(j%3===0)cube(x,122,.61,'#527da5');
 if(j%3===1){dot(x-1,121,3.8,'#507096');dot(x-1,121,2.6,'#eaf6ff');line(x+1,124,x+3.5,127,'#516d86',1.45)}
 if(j%3===2){c.save();c.translate(x,122);c.rotate(.785);rect(-3.5,-3.5,7,7,'#4574a3');rect(-2.5,-2.5,5,5,'#c4e3f4');c.restore()}
 });
 rect(35,135,79,12,'#d2dae0');rect(35.6,135.6,77.8,10.8,'white');text(41,144,'Filter',6.5,'#6c747c');
 text(36,160,'▾   Pulse 01.SLDASM',7,gray,700);
 ['History','Sensors','Annotations','Front Plane','Top Plane','Right Plane','Origin'].forEach((label,j)=>{
 const y=174+j*10.8;
 if(j<3){rect(44,y-4,6,4,'#c69742');rect(44,y-5,3,1,'#d1a553')}
 else if(j<6){line(44,y,48,y-5,'#7194ac',1.4);line(44,y,49,y,'#6087a1',.7)}
 else {line(46,y-5,46,y,'#e15b45');line(46,y,50,y,'#5a8b42')}
 text(55,y,label,6.7,gray)
 });
 rect(118,131,349,352,'#edf1f6');rect(30,483,437,16,'#e5e9ef');
 text(37,494,'Model      Motion Study 1',7,gray,550);
 text(302,494,'Fully Defined       Editing Assembly       MMGS',6.7,gray);
 c.restore();
 frame(514,46,434,222,'#272629');text(685,56,'Pulse 01.blend — Blender',7.1,hi,550);
 dot(522,54,4.2,'#eb7d25');dot(522,54,2.7,'white');dot(522,54,2.1,'#2488d7');
 text(908,56,'−     □     ×',7,hi);
 frame(494,303,452,205,'#242427');
 return c.canvas
}

;
'use strict';
// mac-ui.svg is a shared vector atlas from the appsandbox.io MacDesktop
// artwork. Keep the local Finder, battery, Wi-Fi and Control Center drawings.
function macDesktop(atlas,width,height,app,scale=3){
 const c=surface(Math.round(width*scale),Math.round(height*scale));
 const laptop=app==='Terminal',host=laptop||app==='App Sandbox';
 const w=1600,h=height*w/width;
 const notchBottom=30,menuHeight=laptop?notchBottom:37.6,center=menuHeight/2;
 c.scale(c.canvas.width/w,c.canvas.height/h);
 if(laptop){
  c.fillStyle='#030306';c.fillRect(0,0,w,h);
  c.clip(new Path2D(`M0 1034V39Q0 0 40 0H705Q715 0 715 9V${notchBottom-9}Q715 ${notchBottom} 724 ${notchBottom}H877Q886 ${notchBottom} 886 ${notchBottom-9}V9Q886 0 896 0H1560Q1600 0 1600 39V1034Z`));
 }
 if(host){
  // Keep one wallpaper in display coordinates on both host screens.
  c.save();c.translate(0,(h-1034)/2);
 function wave(d,x,y,a,b,...colors){
 c.fillStyle=gradient(c.createLinearGradient(x,y,a,b),...colors);
 c.fill(new Path2D(d))}
 wave('M0 0H1600V1034H0Z',0,400,1340,-270,'#160e51','#251884','#3e33c9','#8f79fb','#ffadae');
 wave('M0 240 C340 788 774 486 1058 178 Q1185 31 1383 -8 H1601V1034H0Z',220,570,1555,-20,'#3530c4','#5448ec','#6a72ff','#af90fb','#fec5cd');
 wave('M0 845 C555 550 823 949 1287 338 Q1494 70 1675 161 V1034H0Z',1500,100,1425,780,'#e7b6fc','#ad8fec','#8676fb','#482ad5','#3123ae');
 wave('M0 402 C445 986 941 554 1603 929 V1034H0Z',440,987,520,502,'#0f1757','#1b2299','#363dee','#768dff');
 wave('M0 839 C527 610 926 1238 1610 620V1034H0Z',690,729,575,1060,'#8bdeff','#428cff','#194de4','#111585');
  c.restore();
 }else{
  const cover=Math.max(1,h/1000);
  c.drawImage(atlas,0,0,3200,2000,(w-w*cover)/2,(h-1000*cover)/2,w*cover,1000*cover);
 }
 // A single menu per display. The external display has no notch.
 const icon=(i,x,y,size)=>c.drawImage(atlas,200*(i%16),2000+200*Math.floor(i/16),200,200,x,y,size,size);
 const menus={
  Terminal:['Shell','Edit','View','Window','Help'],
  'App Sandbox':['View'],
  Finder:['File','Edit','View','Go','Window','Help'],
  'Final Cut Pro':['File','Edit','Trim','Mark','Clip','Modify','View','Window','Help']
 };
 const family=' -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif';
 c.fillStyle=host?'#0e0c3059':'#13101d69';c.fillRect(0,0,w,menuHeight);
 c.fillStyle='white';c.textBaseline='middle';
 const symbol=laptop?21:24;
 icon(12,20,center-symbol/2,symbol);
 let x=65;
 for(const title of [app,...menus[app]]){
  c.font=(title===app?'700':'500')+(laptop?' 16px':' 18px')+family;
  c.fillText(title,x,center+.7);
  x+=c.measureText(title).width+22;
 }
 c.font=(laptop?'500 15px':'500 16px')+family;
 const date='Mon Dec 21  9:41 AM';
 x=w-21-c.measureText(date).width;c.fillText(date,x,center+1.2);
 for(const i of host?[15,14,13,16]:[15,14]){
  const size=i===16?(laptop?30:36):symbol;
  x-=size+17;icon(i,x,center-size/2,size);
 }
 // Keep the extended desktop's Dock on the laptop. Each guest has its own.
 if(app!=='App Sandbox'){
  const apps=[0,1,2,3,4,5,6,7,8,...(laptop?[9]:[]),10,11];
  const size=58.4,gap=9.92,dw=apps.length*(size+gap)-gap+24+19;
  const left=(w-dw)/2,top=h-86.4;
  const glass=gradient(c.createLinearGradient(left,top,left+dw,h),'#e7e7e844','#b3bac948');
  c.save();c.shadowBlur=10;c.shadowColor='#1112';c.shadowOffsetY=3;
  box(c,left,top,dw,77.6,23,glass);c.restore();
  c.strokeStyle='#f8faff62';c.lineWidth=1.4;c.stroke();
  x=left+12;
  for(const i of apps){
   if(i===10){c.fillStyle='#34314b66';c.fillRect(x+3.5,top+14,1.5,46);x+=19}
   const inset=i===9?3.2:0;
   icon(i,x+inset,top+6+inset,size-2*inset);
   if(i===0||(laptop&&(i===7||i===9))){
    c.fillStyle='#24252b';c.beginPath();c.arc(x+size/2,top+69.5,2.35,0,Math.PI*2);c.fill()
   }
   x+=size+gap;
  }
 }
 return c.canvas
}

;
'use strict';
function surface(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d',{alpha:false});
}
function box(c,x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
const smooth=(a,b,t)=>{let q=Math.min(1,Math.max(0,(t-a)/(b-a)));return q*q*(3-2*q)};
function gradient(g,...colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function terminal(shell){
 const back=surface(shell.width,shell.height),ctx=surface(shell.width,shell.height);
 for(const layer of [back,ctx])layer.scale(shell.width/1600,shell.height/1034);
 const c=back;
 c.drawImage(shell,0,0,1600,1034);
 c.shadowBlur=45;c.shadowOffsetY=18;c.shadowColor='#05052099';box(c,149,125,1302,749,19,'#17171b');c.shadowColor='transparent';
 box(c,149,125,1302,749,19,gradient(c.createLinearGradient(0,125,0,174),'#46454a','#353438'));
 box(c,150,173,1300,700,[0,0,18,18],'#161619');
 c.lineWidth=1.5;c.strokeStyle='#dad8ff50';c.beginPath();c.roundRect(149,125,1302,749,19);c.stroke();
 ;['#ff6059','#ffbd44','#28c840'].forEach((v,j)=>box(c,168+j*28,141,17,17,9,v));
 c.font='600 21px -apple-system,"DejaVu Sans",sans-serif';c.fillStyle='#e8e8ed';c.textAlign='center';c.fillText('Pulse — codex',800,157);
 const ink='#f1f1f2',dim='#a4a4ad',cyan='#79ccee',green='#8fdaa9';
 function txt(ctx,x,y,str,col=ink,w=400,sz=30){
 ctx.font=w+' '+sz+'px Menlo,"DejaVu Sans Mono",monospace';ctx.fillStyle=col;ctx.textAlign='left';ctx.fillText(str,x,y)
 }
 const prompt='Use App Sandbox MCP to spin up 3 VMs in Swarm Manager and design a pair of headphones. I’ll need a CAD model, PCB layout, wiring diagram and a slick 15-second ad.';
 const sentAt=5.5,typingStart=.38,typingEnd=leadIn+sentAt-1.6;
 // Play short runs with a gradual change of pace across each phrase.
 // A thumb tap and the next letter share a beat, including at a line wrap.
 const fingers=['1qaz','2wsx','3edc','45rtfgvb','67yuhjnm','8ik','9ol','0p'];
 const finger=ch=>fingers.findIndex(group=>group.includes(ch));
 const rolls=new Set('us se an nd in de gn me so he ea ph on ne es wi ng ic ck up sp to er ad'.split(' '));
 const keys=[];
 let time=0,pace=1;
 for(let i=0;i<prompt.length;i++){
  const ch=prompt[i],prev=prompt[i-1],f=finger(ch),g=finger(prev);
  const target=/[0-9]/.test(ch)?1.13:ch===' '?1.04:rolls.has(prev+ch)?.86:f===g?1.1:.97;
  pace+=(target-pace)*.36;
  let gap;
  if(ch===' ')gap=36;
  else if(prev===' ')gap=56;
  else if(f===g)gap=ch===prev?78:84;
  else if(rolls.has(prev+ch))gap=49;
  else if((f<4)!==(g<4))gap=61;
  else gap=68+Math.abs(f-g)*2;
  keys.push(time+=gap*pace);
 }
 for(let i=0;i<keys.length;i++)keys[i]=typingStart+(typingEnd-typingStart)*keys[i]/time;
 // Pre-wrap whole words to avoid moving a word after it has appeared.
 ctx.font='30px Menlo,"DejaVu Sans Mono",monospace';
 const rows=[''];
 for(const word of prompt.split(' ')){
  const line=rows.at(-1),next=line?line+' '+word:word;
  if(ctx.measureText(next).width>1187)rows.push(word);
  else rows[rows.length-1]=next;
 }
 const log=[
 [5.67,"I'll launch the three desktops and split up the work."],
 [7.63,"Connected to App Sandbox via MCP."],
 [9.15,"Started Windows 11."],[9.63,"Started Ubuntu."],[10.06,"Started macOS."],
 [14.35,"All three desktops are visible in Swarm Manager."],
 [19.02,"I started three agents on your headphone design."],
 [20.13,"CAD · Fitted the headband and rails."],
 [21.55,"Blender · Modeled the headband and pads."],
 [22.03,"CAD · Assembled both earcups."],
 [23.18,"Final Cut · Placed the opening shots."],
 [24.76,"CAD · Fitted the voice coil and magnet."],
 [25.64,"Blender · Set the materials and studio lights."],
 [26.61,"CAD · Laid out the audio board."],
 [27.50,"CAD · Routed the speaker leads."],[28.09,"Final Cut · Added titles and the audio track."],
 [28.64,"Blender · Keyframed the turntable."],
 [29.67,"CAD · Seated the battery in the left cup."],
 [30.97,"Blender · Rendered 120 frames."],
 [31.84,"CAD · Saved the exploded assembly."],
 [32.64,"Final Cut · Checked the cut against the audio."],
 [33.84,"Final Cut · Exporting PULSE-Launch.mp4…"],
 [34.62,"Final Cut · Exported the 15-second film."],
 [35.54,"Saved PULSE.SLDASM and PULSE.blend."],
 [36.35,"Verified PULSE-Launch.mp4 · 15 seconds"]
 ];
 function drawTerminal(t){
 const c=ctx;c.drawImage(back.canvas,0,0,1600,1034);
 const sent=t>=sentAt,done=t>=37.46,elapsed=t+leadIn;
 let count=0;
 while(count<keys.length&&keys[count]<=elapsed)count++;
 const lines=[];
 let remaining=count;
 for(const row of rows){
  const trailingSpace=remaining===row.length+1;
  lines.push(row.slice(0,remaining)+(trailingSpace?' ':''));
  if(remaining<=row.length+1)break;
  remaining-=row.length+1;
 }
 const entries=log.filter(([when])=>when<=t);
 // Keep the input baseline pinned just above the footer. Once submitted,
 // stack the actual replies under it instead of reserving a blank reply.
 const baseline=757, lineHeight=39, replyLine=617;
 const shift=51*entries.length+(done?153:0);
 const start=(sent?replyLine:baseline)-lineHeight*(lines.length-1);
 c.save();c.beginPath();c.rect(152,179,1296,sent?461:661);c.clip();
 c.translate(0,-Math.max(0,shift-(start-465)));
 c.strokeStyle='#74747d';c.lineWidth=2;c.beginPath();c.roundRect(179,204,1000,188,13);c.stroke();
 txt(c,208,250,'>_',cyan,600);txt(c,267,250,'OpenAI Codex',ink,600);
 txt(c,210,313,'model:',dim);txt(c,424,313,'gpt-7 default',ink);txt(c,716,313,'/model to change',cyan,400,26);
 txt(c,210,359,'directory:',dim);txt(c,424,359,'~/Studio/Pulse');
 c.restore();
 c.save();c.beginPath();c.rect(152,179,1296,sent?461:661);c.clip();c.translate(0,-shift);
 box(c,166,start-44,1265,lines.length*lineHeight+(sent?27:36),2,sent?'#222227':'#2b2b30');
 txt(c,177,start,'›',sent?dim:ink,600);
 lines.forEach((line,k)=>txt(c,213,start+lineHeight*k,line));
 if(!sent&&(count<prompt.length||elapsed%1<.57))c.fillRect(214+c.measureText(lines.at(-1)).width,baseline-25,16,32);
 for(const [i,[when,msg]] of entries.entries()){
 const y=replyLine+51*(i+1);
 txt(c,179,y,'•',cyan);txt(c,213,y,msg.slice(0,Math.ceil((t-when)*127)),i===entries.length-1?ink:'#c2c4cb',400,28)
 }
 c.restore();
 if(sent){
 if(!done){
 const symbol=['◐','◓','◑','◒'][Math.floor(t*6)%4];
 txt(c,178,677,symbol,cyan);txt(c,213,677,'Working',ink,600,27);
 txt(c,352,677,'('+Math.floor(t-sentAt)+'s • esc to interrupt)',dim,400,26);
 }else{
 txt(c,180,516,'•',green);txt(c,213,516,'Done. Your headphone design and launch video are ready.',ink,600);
 txt(c,213,572,'exports/PULSE-Launch.mp4',cyan);
 txt(c,213,625,'PULSE.SLDASM     PULSE.blend',ink,400,28)
 }
 box(c,166,709,1265,75,2,'#2b2b30');txt(c,177,baseline,'›');txt(c,211,baseline,'Ask Codex to do anything','#939399');
 if(done&&t%1<.57){c.fillStyle=ink;c.fillRect(210,733,16,29)}
 }
 txt(c,209,836,'gpt-7 default · ~/Studio/Pulse',dim,400,26);
 return c.canvas
 }
 // Return the latest due key, or the frame clock when the cursor blinks.
 drawTerminal.sample=(seconds,frame)=>{
  if(frame/24>=leadIn+sentAt)return frame/24-leadIn;
  if(seconds>=typingEnd){
   // During the reading hold only the caret changes.
   const tick=Math.floor(seconds)+(seconds%1<.57?0:.57);
   return Math.max(typingEnd,tick)+1e-7-leadIn;
  }
  let i=0;
  while(i<keys.length&&keys[i]<=seconds)i++;
  return (i?keys[i-1]+1e-7:0)-leadIn
 };
 return drawTerminal;
}
function manager(assets,desktop,editorDesktop){
 const c=surface(2880,1620);c.scale(3,3);
 const logo=wordmark();let studio;
 const launch=launcher(assets,desktop);
 const drawFrame=function(t,clock,detail,edit){
 if(clock>=17.75){studio??=workspaceArt(assets,editorDesktop);c.drawImage(studio,0,0,960,540)}
 const models=[],pointers=[];
 if(clock>=17.75){
 models.push(cad(c,t,pointers,detail),blender(c,edit,pointers),editor(c,edit,false,pointers,logo,drawFrame.stills));
 }
 if(clock<19)return launch(clock,c.canvas,models,pointers);
 return {surface:c.canvas,models,pointers}
 };drawFrame.logo=logo;return drawFrame;
}
function pointer(id,hit,left,above){
 const el=document.createElement('canvas');el.width=264;el.height=112;
 const c=el.getContext('2d');c.scale(3,3);c.translate(left?65:8,above?17:8);
 if(hit){c.strokeStyle='#8fa6ff';c.lineWidth=1.7;c.beginPath();c.arc(0,0,7,0,Math.PI*2);c.stroke()}
 c.shadowColor='#000a';c.shadowBlur=6;c.shadowOffsetY=3;
 c.fillStyle=id?'white':'black';c.strokeStyle=id?'#6954df':'white';c.lineWidth=1.2;
 c.beginPath();c.moveTo(0,0);c.lineTo(.2,15);c.lineTo(4.1,11);c.lineTo(7,17);c.lineTo(10,15.7);c.lineTo(7,9.8);c.lineTo(13,9.5);c.closePath();c.fill();c.stroke();
 if(id){c.translate(left?-70:0,above?-23:0);box(c,12,10,49,15,3,'#19191de5');c.fillStyle='white';c.font='bold 9px "DejaVu Sans",sans-serif';c.fillText('Agent '+id,16,21)}
 return el;
}

;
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

;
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

;
'use strict';
// Draw the app toolbar and library in the coordinates used by the desktop client.
// The glyphs come from the same SVG symbol definitions as the interactive view.
function appChrome(c,symbols){
 const {dot,line,rect,text}=drawTools(c),ink='#f5f6fa',muted='#adb2bd',mint='#68dbad';
 function icon(i,x,y,d,opacity=1){
  c.save();c.globalAlpha*=opacity;c.drawImage(symbols,i*96,0,96,96,x-d/2,y-d/2,d,d);c.restore()
 }
 function pill(x,y,w,h,fill='#303239'){box(c,x,y,w,h,h*.2,fill)}
 function menu(x,y,w){
  c.save();c.shadowBlur=22;c.shadowOffsetY=8;c.shadowColor='#0009';box(c,x,y,w,69,8,'#222328');c.restore();
  c.beginPath();c.roundRect(x,y,w,69,8);c.strokeStyle='#434449';c.lineWidth=1;c.stroke()
 }
 const names=['Windows 11','Ubuntu','macOS'],versions=['Windows 11','Ubuntu 26.04 LTS','macOS 27'];
 function library(t){
  rect(0,0,1160,408,'#151619');rect(0,0,1160,50,'#1d1e22');
  pill(21,10,173,29);icon(0,41,24.5,17);text(55,29,'Swarm Manager',12,ink,650);icon(3,176,25,13);
  dot(221,25,3.5,mint);text(232,29,'MCP online  127.0.0.1:51152',12,muted);icon(3,418,25,13);
  icon(1,899,25,16);text(912,29,'Show Log',12,muted,600);
  pill(1001,10,138,29,'#326cdb');icon(2,1021,25,18);text(1035,29,'New Sandbox',12,ink,650);
  const cols=[57,234,373,498,555,621,677,874],titles=['Name','OS','Status','CPU','RAM','Disk','GPU','Network'];
  titles.forEach((s,i)=>text(cols[i],67,s,11,muted,650));
  const state=listFrame(t);
  names.forEach((label,i)=>{
   const y=94+34*i,up=state>3+i,busy=!up&&state>i;
   line(21,y-17,1139,y-17,'#27282c');icon(11+i,39,y,17);text(57,y+4,label,13,ink,650);
   text(234,y+4,versions[i],12,muted);dot(376,y,3.3,up?mint:'#777c87');
   text(387,y+4,up?'Running':busy?'Starting':'Stopped',12,up?mint:busy?'#87baff':muted);
   if(busy){c.beginPath();c.arc(448,y,4,t*9,t*9+4.6);c.strokeStyle='#81bbff';c.lineWidth=2;c.stroke()}
   ;['4 cores','8 GB','64 GB',i===2?'Apple M5 Max':'App Sandbox Metal GPU','NAT'].forEach((s,k)=>text(cols[3+k],y+4,s,12,'#dddfe5'));
   pill(930,y-12,64,24,'#212225');icon(up?5:4,942,y,15,busy?.25:1);text(954,y+4,up?'Open':'Start',12,busy?'#74757a':ink,650);
   for(let k=0;k<5;k++)icon(6+k,1010+27*k,y,14,busy||k===0||k===3?.32:.84)
  });
  line(21,179,1139,179,'#27282c');
  if(t<11.23)return;
  menu(21,44,173);
  if(t>=11.94)pill(26,79,164,30,'#393b42');
  icon(5,44,64,16);text(61,68,'Windowed',12,ink);icon(15,44,94,16);text(61,98,'Fullscreen',12,ink);
  line(173,90,177,94,ink);line(177,94,173,98,ink);
  if(t<11.94)return;
  menu(194,75,232);
  if(t>=12.93)pill(199,110,222,30,'#393b42');
  text(208,99,'Built-in Retina Display',12,ink);text(361,99,'Display 1',11,muted);
  text(208,129,'Studio Display',12,ink);text(361,129,'Display 2',11,muted)
 }
 function swarm(split,columns){
  rect(0,0,960,540,'#101115');rect(0,0,960,16,'#191a1e');pill(4,2.5,94,11);
  icon(0,11,8,8);text(18,10.6,'Exit Swarm Manager',6.6,ink,650);
  text(105,10.6,'Auto',6.7,muted,600);
  for(let i=0;i<7;i++){
   const x=130+i*21.5;
   if(i===(columns?1:3))pill(x-5,2.5,20,11,'#48494e');
   c.strokeStyle='#d3d6db';c.lineWidth=.62;c.strokeRect(x,5,10,6);
   if(i===1||i===3||i===4)line(x+5,5,x+5,11,ink,.58);
   if(i===1)line(x+2.5,5,x+2.5,11,ink,.58);
   else line(x+(i===3?5:0),8,x+(i===4?5:10),8,ink,.58);
   if(i===0||i>4)line(x+5,i===6?5:8,x+5,i===6?8:11,ink,.58);
  }
  if(!columns){
   text(280,10.5,'Main',6.6,muted);pill(299,5.7,39,4.5,'#525459');
   pill(299,5.7,39*split/960,4.5,'#85baff');dot(299+39*split/960,8,4.3,'#85baff');text(341,10.6,Math.round(split/9.6)+'%',6.6,muted)
  }
  dot(658,8,2,mint);text(663,10.6,'MCP online 127.0.0.1:51152',6.5,muted);
  icon(1,782,8,7);text(789,10.6,'Show Log',6.5,muted,600);pill(834,2.5,49,11);text(837,10.6,'Start VMs',6.5,muted,600);icon(3,877,8,7);
  pill(889,2.5,67,11,'#326cdb');icon(2,895,8,7);text(900,10.6,'New Sandbox',6.4,ink,650);
  for(let i=0;i<3;i++){
   const x=columns?320*i:i?split:0,y=!columns&&i===2?284:21,w=columns?320:i?960-split:split;
   rect(x+1,y-4.8,w-2,9.4,'#24262b');icon(14,x+6,y,7,.7);text(x+12,y+2.6,names[i],6.6,ink,600);
   [6,7,8,16,15].forEach((n,k)=>icon(n,x+w-60+13*k,y,7,k===0?.4:.85))
  }
 }
 return {library,swarm}
}

// Resolve the desktop artwork once, then paint the taskbars at the live VM size.
async function guestArtwork(){
 const art=parent.DesktopArt||window.DesktopArt;
 async function svg(source,w,h){
  const cut=source.indexOf('>');
  let head=source.slice(0,cut).replace(/\s(?:width|height)="[^"]*"/g,'');
  if(!head.includes('xmlns='))head+=' xmlns="http://www.w3.org/2000/svg"';
  if(!head.includes('viewBox='))head+=' viewBox="0 0 512 512"';
  const blob=new Blob([head+' width="'+w+'" height="'+h+'"',source.slice(cut)],{type:'image/svg+xml'});
  const url=URL.createObjectURL(blob);
  try{
   const im=new Image();im.src=url;await im.decode();
   const c=document.createElement("canvas").getContext("2d");c.canvas.width=w;c.canvas.height=h;c.drawImage(im,0,0,w,h);return c.canvas
  }finally{URL.revokeObjectURL(url)}
 }
 const names=['recycle','folder','edge','firefox','store','terminal','grid'];
 const [win,linux,...icons]=await Promise.all([svg(art.bloom('guest'),1440,810),svg(art.ubuntu(),1440,810),
  ...names.map(n=>svg(n==='recycle'?art.recycle():art.icon(n),80,80).catch(()=>null))]);
 return function guest(c,id,x,y,w,h){
  const {dot,rect,line,text}=drawTools(c);
  const icon=(k,u,v,d)=>{if(icons[k])c.drawImage(icons[k],u,v,d,d)};
  c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();
  const scale=Math.max(w/1440,h/810);
  c.drawImage(id?linux:win,(w-1440*scale)/2,(h-810*scale)/2,1440*scale,810*scale);
  if(id===0){
   icon(0,7,6,13);icon(2,7,33,13);
   text(3,24,'Recycle Bin',3.8,'white');text(4,51,'Microsoft',3.8,'white');text(8,55,'Edge',3.8,'white');
   rect(0,h-21,w,21,'#1e293de8');
   const x0=w/2-89;
   for(let i=0;i<4;i++)rect(x0+6*(i%2),h-16+6*(i>>1),5.5,5.5,'#1bb4fc');
   box(c,x0+17,h-17,78,13,7,'#ffffff19');text(x0+32,h-8,'Search',6.2,'#e1e6ed');
   c.strokeStyle='#6ad9ff';c.lineWidth=.85;c.beginPath();c.arc(x0+24,h-11,2.5,0,7);c.stroke();line(x0+26,h-9,x0+28,h-7,'#6ad9ff',.9);
   rect(x0+101,h-15,8,8,'#fafafa');rect(x0+104,h-12,8,8,'#888');
   icon(1,x0+120,h-17,13);icon(2,x0+141,h-17,13);
   box(c,x0+162,h-15,11,10,1,'#eee');
   ;['#f53','#8b3','#1be','#fb1'].forEach((v,i)=>rect(x0+164+4*(i%2),h-14+4*(i>>1),3,3,v));
   text(w-28,h-11,'9:41 AM',4.6,'white');text(w-32,h-5,'12/21/2026',4.6,'white');
   c.strokeStyle='white';c.lineWidth=.55;c.strokeRect(w-47,h-14,5,4);line(w-46,h-9,w-43,h-9,'white',.65)
  }else{
   rect(0,0,w,7,'#19191a');rect(0,7,16,h-7,'#17151cc9');
   box(c,3,2.5,7,2,1,'#eee');dot(13,3.5,1,'#666');text(w/2-14,5.3,'Dec 21  9:41 AM',4,'white',600);
   [3,1,4,5,2].forEach((k,i)=>icon(k,2,11+16*i,12));icon(6,2,h-15,12);
   for(let i=0;i<3;i++)dot(w-5-6*i,3.5,1.25,'#eee');
   text(w/2-30,h-13,'ubuntu',12,'#fff9');text(w/2+15,h-13,'26.04 LTS',5,'#fff9')
  }
  c.restore()
 }
}

;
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
