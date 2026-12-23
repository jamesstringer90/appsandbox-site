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
