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
