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
