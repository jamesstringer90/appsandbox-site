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
