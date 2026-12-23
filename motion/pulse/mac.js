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
