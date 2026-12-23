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
