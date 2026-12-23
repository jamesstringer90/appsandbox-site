const stamp=t=>'0'+Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0')
// Godot lighting pass. The same keys drive the tree, mouse, Inspector and WebGL.
const pairs=[24.65,31.15,37.65,44.15,50.65]
const lamps=[{name:'GateLight',pos:[0,2.8,22.25],start:19.43,end:1.25}]
for(const [i,z] of [22,18,13,8,3].entries()){
 const half=[2.5,2.05,2.05,3.1,3.1][i],h=[1,1.03,1.03,.86,.86][i]
 for(let side=0;side<2;side++){
  lamps.push({name:['Gate','BridgeB','BridgeA','YardB','YardA'][i]+(side?'_R':'_L'),pos:[side?half:-half,h+.65,z],start:pairs[i]+1.35+side*2.35,end:[1.05,.97,.91,.84,.76][i]})
 }
}
// Project the same world-space anchors used by the WebGL camera into the
// 481 x 585 crop in Godot. Both the pointer hotspot and the gizmo use this.
function editorPoint(edit,x,y,z){
 const dx=x-edit.x,dz=z-edit.z,dy=y-edit.y,a=edit.yaw,b=edit.tilt
 const h=dx*Math.sin(a)+dz*Math.cos(a),D=h*Math.cos(b)+dy*Math.sin(b)
 return [433.5+585/270*240*.93*(dx*Math.cos(a)-dz*Math.sin(a))/D,426.5-585/2*1.653*(dy*Math.cos(b)-h*Math.sin(b))/D]
}
const lampKeys=[[19.22,993,411]],lampDrags=[]
for(const [i,l] of lamps.entries()){
 const b=l.start
 if(i%2===1){
  const s=b-1.35
  // Pull the view up from the near paving toward the next pair of fires.
  const row=(i-1)/2
  lampKeys.push([s,1000,[557,614,601,625,619][row],1],[s+.83,978,[325,261,248,253,236][row]])
  lampDrags.push([s,s+.83])
 }
 l.select=b+.43;l.from=b+1.06;l.to=b+(i?1.87:2.61)
 lampKeys.push([l.select,0,0,1],[b+.61,0,0],
  [l.from,1337,393,1],[l.to,1337+l.end*60,393],[l.to+.17,1337+l.end*60,393])
 lampDrags.push([l.from,l.to])
 if(!i){
  lampKeys.push([22.72,891,469,1],[23.76,1079,432],[24.02,1079,432])
  lampDrags.push([22.72,23.76])
 }
}
for(const l of lamps){
 const [x,y]=editorPoint(lightingState(l.select),...l.pos)
 const k=lampKeys.findIndex(key=>key[0]===l.select)
 for(const i of [k,k+1]){lampKeys[i][1]=534+x;lampKeys[i][2]=y}
}
lampKeys.push([56.85,994,417],[57.35,1012,438,1],[58.69,1010,395],[68.55,1010,395])
lampDrags.push([57.35,68.45])
function lightingCursor(t){
 const i=lampKeys.findLastIndex(p=>p[0]<=t),a=lampKeys[i],b=lampKeys[i+1]||a
 const u=b===a?0:smooth(t,a[0],b[0])
 return {x:a[1]+(b[1]-a[1])*u,y:a[2]+(b[2]-a[2])*u,down:a[3]&&t-a[0]<.13||lampDrags.some(([s,e])=>t>=s&&t<e)}
}
function lightingState(t){
 const values=lamps.map(l=>l.end*smooth(t,l.from,l.to))
 const step=lamps.findLastIndex(l=>t>=l.select)
 const between=pairs.some(s=>t>=s&&t<s+1.78)
 const active=between||t>=57.35||t>=22.72&&t<pairs[0]?-1:step
 const selected=lamps[active],modified=lamps.some(l=>t>=l.from&&t<l.to+.39)
 // Move the editor camera from the gate back to the courtyard, then walk in.
 let x=1.55-3.3*smooth(t,22.72,23.76),y=3.85,z=14.15
 let yaw=Math.atan2(-x,22.25-z),tilt=-.17
 const poses=[[0,5.6,14.4,0,-.4],[.3,6.95,10.65,-.03,-.48],[-.4,7.45,5.15,.04,-.52],[0,8.65,-.15,0,-.58],[0,8.8,-5.6,0,-.56]]
 const blend=(v,k)=>{[x,y,z,yaw,tilt]=[x,y,z,yaw,tilt].map((a,i)=>a+(v[i]-a)*k)}
 pairs.forEach((s,i)=>blend(poses[i],smooth(t,s,s+.83)))
 const walk=smooth(t,58.7,68.45)
 blend([.22*Math.sin(walk*6.28),2.36+Math.sin(walk*33)*.055,-3.9+21.5*walk,0,-.065+.1*walk],smooth(t,57.35,58.69))
 return {x,y,z,yaw,tilt,energy:values[0],values,positions:lamps.map(l=>l.pos),active,selected,modified,t}
}

// A single timeline drives the cursor, focus, animation, inspector and chat.
const desktopIcons='<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#5865f2"/><path fill="#fff" d="M9 8L13 7L14 9H18L19 7L23 8Q28 15 27 22L21 25L19 22L22 20Q16 23 10 20L13 22L11 25L5 22Q4 15 9 8"/><g fill="#5865f2"><ellipse cx="12" cy="16" rx="2" ry="2.7"/><ellipse cx="20" cy="16" rx="2" ry="2.7"/></g></svg><svg viewBox="0 0 32 32"><path stroke="white" fill="#4a94ca" d="M3 22V13L1 10L6 5L9 8L13 6V2H19V6L23 8L26 5L31 10L29 14V22Q16 35 3 22Z"/><g fill="white"><circle cx="10" cy="15" r="4"/><circle cx="22" cy="15" r="4"/></g><g fill="#303444"><circle cx="11" cy="15" r="2"/><circle cx="21" cy="15" r="2"/></g><path stroke="white" stroke-width="2" fill="none" d="M3 20H8V23H13V21H19V23H24V20H29"/></svg>'
const cursorKeys=[[0,330,396],[22.6,330,396],[23.3,410,560],[24.2,468,548],[25.09,468,548],[25.73,1146,694],[25.9,1146,694,1],[26.3,1048,400],[26.61,913,303],[26.91,730,263,1],[27.45,1057,415],[27.8,729,312,1],[28.35,1041,408],[28.69,993,660,1],[29.05,1105,615],[31.67,1105,615],[32.1,1379,80,1],[32.68,310,556],[33.85,307,539],[34.3,301,578],[35.5,304,547],[46.2,306,541],[47.13,842,446],[47.83,631,269,1],[48.22,780,350],[48.83,1335,393],[49.15,1335,393,1],[50.29,1401,393],[50.6,1401,393],[51.08,1036,385],[51.89,923,421],[52.82,1010,395],[54,1010,395],[60.58,1010,395],[61.32,1110,692,1],[61.98,1008,662,1],[62.4,1354,471],[67.9,1354,471]]
function smooth(t,a,b){let v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v)}
// Leave the pointer in the message gutter until the developer goes to reply.
const reportLead=15,replyMove=1.5-reportLead,ackFocus=replyMove+.4,ackSent=ackFocus+2.45,ackMinimize=ackSent+2.15
const reportMoves=[[-reportLead,1328,547],[replyMove,1328,547],[ackFocus,1002,660,1],[ackFocus+.38,1329,538],[ackMinimize-.67,1329,538],[ackMinimize,1306,80,1],
 [59.5,1010,395]]
function pointerAt(t){
 if(t>=60.58&&t<61.98){
  const click=t>=61.32,k=click?smooth(t,61.32,61.98):smooth(t,60.58,61.32)
  const [x,y]=discordIcon
  return {x:click?x+(1008-x)*k:1010+(x-1010)*k,y:click?y+(662-y)*k:395+(y-395)*k,down:click&&t<61.45}
 }
 const keys=t<=59.5?reportMoves:cursorKeys
 let i=keys.findLastIndex(row=>row[0]<=t),p=keys[i],q=keys[i+1]||p
 let v=p===q?0:smooth(t,p[0],q[0])
 return {x:p[1]+(q[1]-p[1])*v,y:p[2]+(q[2]-p[2])*v,down:p[3]&&t-p[0]<.15||t>=49.15&&t<50.29}
}
const viewport=document.createElement('canvas')
viewport.width=480;viewport.height=270
const viewportCtx=viewport.getContext('2d'),imgData=viewportCtx.createImageData(480,270),buf=new Uint8Array(480*270*4)
let editorFrame=null,viewHash=''
function sampleEditor(keep,t){
 const edit=lightingState(t)
 editorFrame=edit
 const hash=[edit.x,edit.y,edit.z,edit.tilt,edit.yaw,edit.energy,...(edit.values||[])].join('|')
 if(hash===viewHash)return
 viewHash=hash
 keep.render(9.58,false,edit)
 gl.readPixels(0,0,480,270,gl.RGBA,gl.UNSIGNED_BYTE,buf)
 for(let i=0;i<270;i++)imgData.data.set(buf.subarray(i*1920,(i+1)*1920),(269-i)*1920)
 viewportCtx.putImageData(imgData,0,0)
}
function drawWorkspace(t,c,box,text,line,dot,poly){
 const light='#d4dfeb',muted='#95a4bd',active='#8bc4ff',yellow='#ffdb68',dark='#202531',base='#2b3342',field='#1e2430'
 const label=(v,x,y,size=14,col=light,bold=500)=>text(v,x,y,size,bold,col)
 const clip=(x,y,w,h)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip()}
 const selected=!!editorFrame?.selected,modified=editorFrame?.modified
 function cube(x,y,col){
  poly([[x,y-7],[x+7,y-3],[x,y],[x-7,y-3]],col)
  poly([[x-7,y-2],[x-1,y+1],[x-1,y+8],[x-7,y+4]],col)
  poly([[x+7,y-2],[x+1,y+1],[x+1,y+8],[x+7,y+4]],col)
 }
 function bulb(x,y){
  dot(x,y,4,yellow)
  for(let i=0;i<8;i++){let a=i*Math.PI/4;line([x+6*Math.cos(a),y+6*Math.sin(a)],[x+8*Math.cos(a),y+8*Math.sin(a)],yellow,1.2)}
 }
 function iconFace(x,y){
  let col='#5eace2'
  box(x-8,y-5,16,13,col,4);box(x-2,y-9,4,5,col)
  for(let s of [-1,1]){dot(x+s*7,y-5,2.5,col);dot(x+s*4,y,2.4,'#fff');dot(x+s*3.5,y,1.3,dark)}
  line([x-5,y+4],[x+5,y+4],'white',1)
 }
 const edit=editorFrame
 if(edit){
  c.save();c.translate(534,0)
  box(0,0,906,762,dark)
  iconFace(16,15);label((modified?'(*) ':'')+'gatehouse.tscn  –  Hell Owes Me  –  Godot Engine',35,20,14)
  label('—         □         ×',797,20)
  box(0,29,906,40,'#252c39')
  label('Scene   Project   Debug   Editor   Help',10,55)
  label('2D',311,55,15,'#8acaff');cube(347,49,'#ff868c');label('3D',361,55,16,active,700)
  label('Script     Game     AssetLib',398,55,14)
  label('▶    Ⅱ    ■    ▷   ▣',628,55,16);label('Forward+  ▾',814,54,14,'#f68f9d',600)
  const tab=(x,y,w,name)=>{box(x,y,w,29,base,4);label(name,x+9,y+20,14,'#eef3fc',600)}
  tab(4,70,62,'Scene');label('Import',77,90);label('⋮',165,90,19)
  box(4,98,179,306,base);label('+     ⛓      ⋮',12,121,18);box(10,130,165,23,field,4);label('Filter Nodes',16,146,13,muted)
  box(9,158,169,240,field,3)
  const idx=edit.active,source=lamps[Math.max(0,idx)],power=edit.values[idx]||0,range=idx>0?3.8:5
  const dragging=selected&&edit.t>=source.from&&edit.t<source.to
  if(!selected)box(11,159,161,19,'#3a5978',3)
  label('⌄',9,174,12);cube(26,169,'#ff868c');label('Gatehouse',39,174,13)
  lamps.forEach(({name},i)=>{
   const y=190+i*19
   if(i===idx)box(11,y-10,161,19,'#3a5978',3)
   c.globalAlpha=edit.values[i]||i===idx?1:.44
   bulb(38,y);c.globalAlpha=1
   label(name,53,y+5,13,i===idx?'#fff':light,i===idx?700:500)
   dot(162,y,4,muted);dot(162,y,2,dark)
  })
  tab(4,410,102,'FileSystem');label('⋮',164,431,17)
  box(4,438,179,291,base)
  label('‹   ›    res://levels/',13,458);box(11,468,164,24,field,4);label('Search Files',17,485,13,muted)
  box(10,498,165,226,field)
  ;['Favorites','res://','art','levels','scripts','shaders','textures'].forEach((n,i)=>{
   let x=i<2?18:34,y=517+i*22
   if(i===3)box(11,y-16,162,21,'#3a5978')
   label(i===1?'⌄':'›',x,y);box(x+14,y-10,14,10,'#80b7e4',2);box(x+14,y-12,7,4,'#80b7e4',1)
   label(n,x+34,y,13)
  })
  line([9,664],[175,664],base,4);cube(28,680,'#ff8889');label('gatehouse.tscn',46,685,13)
  cube(28,704,'#ff8889');label('bridge.tscn',46,709,13)
  tab(188,70,162,modified?'     gatehouse (*)  ×':'     gatehouse       ×');cube(204,84,'#ff9092')
  label('+',363,90,20);label('⋮    ⛶',635,90,18)
  box(188,99,491,627,base)
  label('↖     ✥     ⟳     ⤢     |     ▦     ⋮      Transform ▾    View ▾',200,123,16)
  clip(193,134,481,585)
  // Center crop the wide camera to the 3D viewport. Preserve the projection.
  c.imageSmoothingEnabled=false
  const scale=585/270
  c.drawImage(viewport,433.5-240*scale,134,480*scale,585)
  const P=(...pos)=>editorPoint(edit,...pos)
  const [lx,ly,lz]=source.pos,[u,v]=P(lx,ly,lz)
  c.save();c.globalCompositeOperation='lighter'
  lamps.forEach(({pos},i)=>{
   const d=(pos[0]-edit.x)*Math.sin(edit.yaw)+(pos[2]-edit.z)*Math.cos(edit.yaw)
   if(d<1.5)return
   const [px,py]=P(...pos),r=Math.min(155,(i?485:690)/d)
   if(edit.values[i]>0){
    const glow=c.createRadialGradient(px,py,0,px,py,r)
    glow.addColorStop(0,i?'#ffcf6da0':'#ffca6752');glow.addColorStop(.36,'#ff832029');glow.addColorStop(1,'#ff651000')
    c.globalAlpha=Math.min(.44,edit.values[i]*.36)*(i?.94+.06*Math.sin(edit.t*9+i*8):1)
    box(px-r,py-r,r*2,r*2,glow);c.globalAlpha=1
   }
   if(i!==idx&&edit.t<57.35&&!edit.values[i]){
    const over=Math.max(0,1-Math.abs(edit.t-lamps[i].select)/.27)
    c.globalAlpha=.38+.62*over;bulb(px,py);c.globalAlpha=1
   }
  })
  c.restore()
  if(selected){
   const z0=Math.max(Math.ceil(edit.z+2),Math.round(lz)-4),z1=Math.min(23,Math.round(lz)+4)
   for(let x=-4;x<=4;x++)line(P(x,.02,z0),P(x,.02,z1),x?'#ffffff35':'#438dff99',x?1:2)
   for(let z=z0;z<=z1;z++)line(P(-4,.02,z),P(4,.02,z),'#eeeeef3a',1)
   for(let i=0;i<3;i++){
    c.beginPath();for(let j=0;j<=96;j++){
     let q=j*Math.PI/48,r=range*Math.cos(q),z=range*Math.sin(q)
     c.lineTo(...P(lx+(i===0?0:r),ly+(i===0?r:i===1?z:0),lz+(i===1?0:z)))
    }
    c.strokeStyle='#ffdb6585';c.lineWidth=1.2;c.stroke()
   }
   for(const [x,y,col] of [[0,-96,'#85f054'],[105,23,'#ff505d'],[-59,51,'#548cff']]){
    line([u,v],[u+x,v+y],col,3)
    c.save();c.translate(u+x,v+y);c.rotate(Math.atan2(y,x));poly([[7,0],[-9,-6],[-9,6]],col);c.restore()
   }
  }
  if(selected)bulb(u,v)
  box(201,142,104,26,'#151922ba',4);label('Perspective ▾',210,160,14,'#fff')
  for(const [x,y,id,color] of [[612,158,'Y','#85ed51'],[644,195,'X','#ff656a'],[589,211,'Z','#689afe']]){
   line([613,193],[x,y],color,2);dot(x,y,10,color);label(id,x-4,y+5,13,dark,700)
  }
  c.restore()
  tab(685,70,88,'Inspector');label('Node   History',787,90,13)
  box(684,99,218,629,base)
  label('▧   ⌑    ▣     ⋮              ‹    ›',695,122,17)
  box(691,133,204,26,field,4)
  if(selected)bulb(706,146);else cube(706,146,'#ff9092')
  label(selected?source.name:'Gatehouse',722,151)
  box(691,165,204,25,field,4);label('Filter Properties',700,183,13,muted)
  function head(name,y){box(691,y,204,24,'#1c222e');label('⌄   '+name,697,y+17,14,'#d8e3f3',600)}
  function row(name,val,y,ink=light){
   label(name,698,y+17,13)
   box(795,y,96,24,field,3)
   if(val==='#')box(798,y+3,89,18,'#ffbe64',2)
   else label(val,802,y+17,14,ink)
  }
  if(selected){
   head('OmniLight3D',199);row('Range',range.toFixed(1)+' m',228);row('Attenuation','1.0',256);row('Shadow Mode','Dual P.  ▾',284)
   head('Light3D',316);row('Color','#',349);if(dragging)box(793,379,100,28,active,4)
   row('Energy',power.toFixed(2),381,yellow)
   box(803,403,power*60,3,active)
   row('Indirect Energy','1.0',411);row('Specular','0.5',441)
   head('Shadow',475);row('Enabled','☑  On',503)
   head('Distance Fade',536);head('Node3D',566);head('Transform',596);head('Visibility',626);head('Node',656)
  }else{
   head('Node3D',199);head('Transform',229)
   row('Position','x    0.0 m',259,'#ffa0a1');row('','y    0.0 m',286,'#9fe681');row('','z    0.0 m',313,'#86bbff')
   row('Rotation','x    0.0°',347,'#ffa0a1');row('','y    0.0°',374,'#9fe681');row('','z    0.0°',401,'#86bbff')
   row('Scale','x    1.0',435,'#ffa0a1');row('','y    1.0',462,'#9fe681');row('','z    1.0',489,'#86bbff')
   head('Visibility',526);head('Node',557);head('Process',587);head('Physics Interpolation',617);head('Script',647)
  }
  label('Output     Debugger     Audio     Animation     Shader Editor',193,750,14)
  label('Godot Engine',800,749,14,muted)
  c.restore()
 }
 // Fictional server and local, scripted messages. No Discord connection.
 function plusIcon(x,y,r,color){
  const half=r/5
  box(x-r,y-half,2*r,2*half,color,half)
  box(x-half,y-r,2*half,2*r,color,half)
 }
 function attachmentButton(x,y){
  dot(x,y,12,'#b7b9c5')
  plusIcon(x,y,7,'#373840')
 }
 function discord(x,y,r){
  box(x-r,y-r,r*2,r*2,'#5865f2',r*.64)
  c.save();c.translate(x,y);c.scale(r/16,r/16)
  c.fillStyle='white';c.fill(new Path2D('M-8 -7 L-4 -9 L-3 -7 H3 L4 -9 L8 -7 Q13 1 11 7 L6 9 L4 6 L7 5 Q0 8 -7 5 L-4 6 L-6 9 L-11 7 Q-13 0 -8 -7'))
  dot(-4,0,2.2,'#5865f2');dot(4,0,2.2,'#5865f2');c.restore()
 }
 const colors=['#65d5b9','#f6b56f','#a8a0ff','#f3849d','#76bdf7']
 function avatar(x,y,i,r=20){
  c.save();c.translate(x,y);c.scale(r/20,r/20)
  dot(0,0,20,colors[i]);c.beginPath();c.arc(0,0,20,0,7);c.clip()
  box(-15,5,30,20,'#293353',7);box(-12,-10,24,23,'#3c2c49',4)
  box(-10,-5,20,14,i===3?'#be6940':'#ffd292',3)
  for(let a of [-1,1])box(a*5-1,-2,3,5,'#25243c')
  box(-3,6,6,2,'#b46340')
  if(i%2){box(-14,-11,28,6,'#a22940');box(-8,-15,17,5,'#ef4861');box(-2,-8,19,4,'#ff8670')}
  else{box(-12,-13,14,10,'#423352');box(-6,-16,14,7,'#423352');box(5,-10,5,7,'#423352')}
  c.restore()
 }
 const closing=t>=61.32
 if(!closing&&t>=ackMinimize)return
 const sent=t>=ackSent,posted=t>=66.65
 const ack='i’m checking it out right now'
 const replyLines=['@Mika fixed it! just pushed a new build','let me know if it works for you']
 function chatLine(str,x,y){
  if(!str.startsWith('@Mika')){label(str,x,y,21,'#eeeef2');return c.measureText(str).width}
  c.save();c.font='600 21px "Segoe UI",Arial,sans-serif'
  const width=Math.ceil(c.measureText('@Mika').width)+10
  c.restore();box(x-4,y-21,width,27,'#474c87',5)
  label('@Mika',x,y,21,'#e3e5ff',600)
  label(str.slice(5),x+width,y,21,'#eeeef2')
  return width+c.measureText(str.slice(5)).width
 }
 const X=544,Y=60
 c.save();c.translate(X,Y)
 c.shadowColor='#0009';c.shadowBlur=26;box(0,0,864,653,'#16171c',12);c.shadowBlur=0
 box(0,0,864,40,'#191a20',10)
 discord(24,20,12);label('Discord',45,26,17,'#e6e7eb',600)
 label('‹    ›              Hell Owes Me',262,27,17,'#eee',600);label('—      □       ×',740,26,18)
 box(5,41,61,599,'#16171c')
 for(let i=0;i<4;i++){
  let y=78+i*66
  box(11,y-24,48,48,['#32333b','#5865f2','#257b76','#454055'][i],i===1?14:23)
  if(!i)discord(35,y,17)
  else if(i===1){box(0,y-19,5,38,'#eee',3);c.drawImage(guest.querySelector('.shortcut img'),14,y-21,42,42)}
  else if(i===2)label('PX',21,y+7,20,'white',700)
  else plusIcon(35,y,10,'white')
 }
 box(66,40,203,607,'#202127',7);box(270,40,591,607,'#292a31',7)
 label('Hell Owes Me   ⌄',79,74,18,'white',700)
 line([66,92],[859,92],'#151519')
 label('⌄    COMMUNITY',79,127,14,muted,700)
 ;['announcements','general','bug-reports','suggestions','screenshots','off-topic'].forEach((ch,i)=>{
  const y=145+i*44,on=i===2
  if(on)box(74,y-1,188,39,'#404149',7)
  label('#',83,y+25,22,'#a4a6b0');label(ch,107,y+25,18,on?'white':'#bcbeca',on?600:500)
 })
 label('⌄    VOICE',79,454,14,muted,700)
 label('◀))   Game night',83,492,17,'#c4c6d2')
 avatar(117,528,4,13);label('cal',142,534,17)
 box(7,579,256,66,'#1c1d24',8);avatar(38,612,0,21);dot(53,627,6,'#37c785')
 label('james',69,609,18,'white',600);label('Online',69,629,14);label('♩    ◉    ⚙',159,620,20)
 label('#',287,75,26,'#aaaeb9');label('bug-reports',313,74,21,'white',700)
 label('♧     ◇   ',576,74,21);box(673,50,169,34,'#1b1c22',6);label('Search',687,73,17,'#c5c6cc');dot(819,65,7,light);dot(819,65,5,'#1b1c22');line([823,70],[829,76],light,2)
 clip(273,94,586,466)
 let y=-48-Math.round(76*smooth(t,ackSent,ackSent+.19)+102*smooth(t,66.65,66.86))
 function msg(i,name,time,copy){
  avatar(306,y+24,i)
  if(time<'10:23 AM')time=time.replace('10:', '9:')
  label(name,342,y+16,19,colors[i],650)
  let tx=350+c.measureText(name).width
  if(i===0){box(tx,y,44,19,'#5363cc',4);label('DEV',tx+7,y+14,13,'white',700);tx+=52}
  label(time,tx,y+16,14,'#a0a3ad')
  for(const [j,l] of copy.entries())chatLine(l,342,y+45+j*26)
  y+=76+26*(copy.length-1)
 }
 msg(2,'Finn','10:12 AM',['is the update out yet?'])
 msg(0,'james','10:13 AM',['just went live!'])
 msg(4,'cal','10:15 AM',['got it. controller feels good now'])
 msg(1,'Mika','10:18 AM',['just tried the new map','the courtyard looks sick'])
 msg(2,'Finn','10:20 AM',['yeah love the new lighting'])
 msg(0,'james','10:22 AM',['thanks! did the lighting last night'])
 if(!sent){
  line([283,y-18],[776,y-18],'#f05c62',1.5)
  box(775,y-28,49,20,'#de4249',5);label('NEW',782,y-13,13,'white',700)
 }
 msg(1,'Mika','9:42 AM',['i just fell through the floor lol','right by the gate on the new map','also why are the flags pink now?'])
 if(sent)msg(0,'james','10:24 AM',[ack])
 if(posted)msg(0,'james','10:25 AM',replyLines)
 box(851,235,5,149,'#18191e',3)
 c.restore()
 if(closing){
  const answer=replyLines.join('\n')
  let n=0,clock=62.04
  for(const ch of answer){
   if(t<clock)break
   n++;clock+=ch==='\n'?.12:ch===','||ch==='.'?.11:ch===' '?.062:.046+.012*Math.sin(n*2.7)
  }
  const copy=posted?'':answer.slice(0,n),rows=copy.split('\n')
  const offset=26*(rows.length-1)
  box(285,566-offset,558,65+offset,'#373840',10)
  attachmentButton(312,599)
  label('GIF   ☺',756,606,19,'#c9cbd3',650)
  let width=0
  if(!copy)label('Message #bug-reports',338,607,21,'#a8aab6')
  else rows.forEach((r,i)=>width=chatLine(r,338,607-offset+26*i))
  if(!posted&&t>=61.98&&(n<answer.length||t%1<.75))box(338+width,584,2,28,'#fff')
  c.restore();return
 }
 box(285,566,558,65,'#373840',10)
 attachmentButton(312,599)
 const answer=ack,focus=ackFocus
 const delay=[0,1,2,3,4.5,5.35,6.21,7.1,8.2,9.1,10.1,11,12.2,13,14,15.2,16.1,17,18.2,19,20,21.1,22.5,23.3,24.2,25,26.1,27,28,29,30,31,32.1]
 let count=delay.filter(k=>t>=focus+.09+k*.072).length
 const reply=t>=focus+.09&&!sent?answer.slice(0,count):''
 label(reply||'Message #bug-reports',338,607,21,reply?'white':'#a8aab6')
 if(t>focus&&!sent&&t%1<.8)box(338+(reply?c.measureText(reply).width:0),583,2,29,'white')
 label('GIF   ☺',756,606,19,'#c9cbd3',650)
 c.restore()
}

// A second, independent 3D set for the lighting lesson. All coordinates in metres.
function makeVault(){
 const canvas=document.createElement('canvas')
 canvas.width=640;canvas.height=360
 const g=canvas.getContext('webgl2',{alpha:false,antialias:true,preserveDrawingBuffer:true})
 if(!g)return null
 const program=g.createProgram()
 function shader(kind,code){
  const sh=g.createShader(kind);g.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+code);g.compileShader(sh)
  if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh))
  g.attachShader(program,sh)
 }
 shader(g.VERTEX_SHADER,`
 layout(location=0) in vec3 p;
 layout(location=1) in vec2 attr;
 uniform vec3 eye;
 uniform vec2 pan;
 out vec3 pos;
 out vec2 mat;
 void main(){
  vec3 v=p-eye;
  float sy=sin(pan.x),cy=cos(pan.x),sp=sin(pan.y),cp=cos(pan.y);
  float d=v.z*cy+v.x*sy;
  float z=d*cp+v.y*sp;
  gl_Position=vec4((v.x*cy-v.z*sy)*1.22,(v.y*cp-d*sp)*2.169,1.002*z-.14,z);
  pos=p;mat=attr;
 }`)
 shader(g.FRAGMENT_SHADER,`
 in vec3 pos;
 in vec2 mat;
 uniform vec3 eye;
 uniform vec4 state;
 uniform vec2 pan;
 out vec4 frag;
 float hash(vec2 p){vec3 v=fract(p.xyx*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
 float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 void main(){
  float t=state.x,pass=state.y,gray=state.z;
  if(state.w>0.)pass=smoothstep(state.w-.002,state.w+.002,gl_FragCoord.x/640.);
  vec3 p=pos;int id=int(mat.x+.5);
  vec3 v=normalize(pos-eye);
  float r=length(v.xy-vec2(.34,.27));
  vec3 sky=mix(vec3(.95,.45,.28),vec3(.165,.10,.35),smoothstep(.0,.39,v.y));
  sky+=vec3(.95,.59,.22)*exp(-r*7.)+vec3(1.,.9,.51)*(1.-smoothstep(.067,.069,r));
  sky+=vec3(.21,.093,.047)*smoothstep(.49,.53,noise(v.xy*vec2(6.,24.)+t*.023));
  vec3 col=sky;
  if(id!=9){
   vec3 n=normalize(cross(dFdx(p),dFdy(p)));
   vec2 uv=vec2(p.x+p.z*.71,p.y+p.z*.57);
   float grain=.79+.2*noise(uv*3.)+.095*noise(uv*41.);
   float sun=clamp(dot(n,normalize(vec3(.8,.65,.22))),0.,1.);
   float top=smoothstep(3.4,7.6,p.y+.72*p.x);
   col=vec3(.19,.27,.41)*mat.y*(.74+max(n.y,0.)*.54);
   col+=vec3(.88,.29,.09)*sun*top;
   if(id==6) col=vec3(.03,.075,.15)+.04*sun;
   if(id==7) col=vec3(.48,.06,.095);
   if(id==8) col=vec3(.89,.49,.16);
   float focus=0.;
   for(int i=-1;i<=1;i++){
    float x=float(i)*5.;
    vec3 d=p-vec3(x,2.,12.4);
    float power=i==0?.72+.54*pass:.72*(1.-pass);
    float f=power*(.97+.028*cos(4.*t+x)) / (1.+.206*dot(d,d));
    focus+=f;
    if(id==2 && abs(p.x-x)<1.72){
     float j=noise(p.xy*5.-vec2(0.,t*.27));
     col=mix(vec3(.035,.065,.13),vec3(1.,.45+.29*j,.12+.15*j),min(power*1.4,1.));
    }
   }
   vec3 fire=vec3(1.,.52,.135);
   col+=fire*focus*1.17;
   if(id==1){
    float stripes=abs(abs(p.x)-1.);
    float path=1.-smoothstep(.016,.032,stripes);
    float light=exp(-p.x*p.x*.38)*smoothstep(1.,13.,p.z);
    col+=pass*fire*(path*.78+light*(.3+.24*noise(uv*5.)));
    col*=.68+.3*min(1.,abs(p.x)*.18+.45);
   }
   if(id==3) col=fire*(.65+.4*sin(t*5.9+p.x)+2.*pass);
   if(id==4) col=mix(vec3(.066,.09,.19),vec3(.35,.18,.29),mat.y);
   col*=grain;
   col=mix(col,vec3(.86,.49,.41),.64*smoothstep(15.,45.,length(p-eye)));
  }
  col=mix(col,vec3(dot(col,vec3(.2126,.7152,.0722))),gray);
  vec2 q=gl_FragCoord.xy/vec2(640,360)-.5;
  frag=vec4(col*(1.04-.65*dot(q,q)),1.);
 }`)
 g.linkProgram(program)
 if(!g.getProgramParameter(program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(program))
 g.useProgram(program)
 const data=[],pi=Math.PI
 let seed=51
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function quad(a,b,c,d,id=0,k=1){for(let v of [a,b,c,c,d,a])data.push(...v,id,k)}
 function block(x,y,z,w,h,d,id=0,k=.62+.38*rand()){
  const a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,t=y+h
  const A=[a,y,l],B=[b,y,l],C=[b,y,r],D=[a,y,r],E=[a,t,l],F=[b,t,l],G=[b,t,r],H=[a,t,r]
  quad(A,B,F,E,id,k);quad(B,C,G,F,id,k*.68);quad(C,D,H,G,id,k*.8);quad(D,A,E,H,id,k*.83);quad(E,F,G,H,id,k*1.2);quad(A,B,C,D,id,k*.63)
 }
 quad([-110,-30,49],[110,-30,49],[110,110,49],[-110,110,49],9)
 for(let i=0;i<72;i++){
  let x=rand()*82-41,y=5+rand()*9
  block(x,-1,26+16*rand(),rand()*6+2,y,3,4,rand())
 }
 block(0,-.35,7,30,.3,36,6)
 for(let i=-9;i<=9;i++)for(let j=-2;j<16;j++)block(i*1.12,-.12,j*1.1,1.103,.12,1.084,1)
 for(let i=-1;i<=1;i++){
  const x=i*5
  for(let k=0;k<15;k++){
   function pt(a,r,z){return [x+Math.cos(a)*r,2.61+r*Math.sin(a),z]}
   const a=k*pi/15,b=(k+1)*pi/15-.005,R=k===7?2.33:2.1
   quad(pt(a,1.54,13),pt(b,1.54,13),pt(b,R,13),pt(a,R,13),0,1.18+rand()*.34)
   quad(pt(a,1.54,13),pt(b,1.54,13),pt(b,1.54,14),pt(a,1.54,14),6)
   quad(pt(a,1.56,13.99),pt(b,1.56,13.99),[x,2.61,13.99],[x,2.61,13.99],2)
   quad(pt(a,R,13.15),pt(b,R,13.15),pt(b,R,13.95),pt(a,R,13.95),0,.6)
  }
  block(x,0,14.1,3.12,2.62,.2,2)
  for(let s of [-1,1])for(let j=0;j<5;j++)block(x+s*1.84,j*.52,13.5,.6,.51,1)
 }
 for(let x of [-7.5,-2.5,2.5,7.5]){
  const h=Math.abs(x)>5?7.8:5.75
  block(x,0,13.5,1.36,h,2.2)
  for(let y of [0,.32,2.5,h-.24])block(x,y,13.45,1.68,.25,2.5,0,1.34)
  block(x,3,12.34,.74,h-3.44,.08,7)
  block(x,h,13.5,.72,.76,.72,0,1.13)
  for(let i=0;i<5;i++)block(x,h+.75+i*.16,13.5,.7-.127*i,.16,.7-.127*i,8)
 }
 for(let s of [-1,1]){
  for(let i=0;i<6;i++){
   let x=s*(5.9+.15*i),z=2+i*1.9
   block(x,0,z,.98,5+rand()*4,1.25)
   for(let y of [.2,.55,4.8])block(x,y,z,1.25,.22,1.64)
  }
  for(let j=0;j<3;j++){
   const z=3.64+j*3.4,x=1.88*s
   block(x,0,z,.47,.42,.47,6);block(x,.4,z,.32,.26,.32,3);block(x,.66,z,.53,.1,.53,6)
  }
  for(let i=0;i<100;i++)block(s*(2.32+rand()*3.4),0,rand()*12,.06+rand()*.3,.05+rand()*.32,.23,6)
 }
 const buffer=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buffer);g.bufferData(g.ARRAY_BUFFER,new Float32Array(data),g.STATIC_DRAW)
 for(let j=0;j<2;j++){g.enableVertexAttribArray(j);g.vertexAttribPointer(j,j?2:3,g.FLOAT,false,20,j?12:0)}
 const loc=n=>g.getUniformLocation(program,n),eye=loc('eye'),pan=loc('pan'),state=loc('state')
 g.enable(g.DEPTH_TEST)
 return (t,x,y,z,yaw,pitch,power,mono=0,split=-1)=>{
  g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)
  g.uniform3f(eye,x,y,z);g.uniform2f(pan,yaw,pitch);g.uniform4f(state,t,power,mono,split)
  g.drawArrays(g.TRIANGLES,0,data.length/5)
  return canvas
 }
}

// Independent, seekable motion graphics for the developer's second display.
// All scene points are authored in local world coordinates. No media fetches.
function setupLesson(){
 const canvas=document.getElementById('lesson'),c=canvas.getContext('2d')
 const tau=Math.PI*2,cos=Math.cos,sin=Math.sin
 let last=-1,vault,thumbs=[]
 function box(x,y,w,h,color,r=0){
  c.fillStyle=color
  if(!r)c.fillRect(x,y,w,h)
  else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 }
 function text(str,x,y,size,weight=500,col='#fff',font='Arial'){
  c.fillStyle=col;c.font=weight+' '+size+'px '+font+', sans-serif';c.fillText(str,x,y)
 }
 function line(a,b,col,width=2){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineWidth=width;c.stroke()}
 function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
 function poly(ps,color){
  c.beginPath();for(let p of ps)c.lineTo(...p);c.closePath();c.fillStyle=color;c.fill()
 }
 function yt(x,y,k=1){
  box(x,y,42*k,29*k,'#ff0033',8*k)
  poly([[x+17*k,y+7*k],[x+17*k,y+22*k],[x+30*k,y+14.5*k]],'#fff')
 }
 function videoChrome(t){
  box(0,0,534,762,'#111')
  box(0,0,534,70,'#202024');box(8,5,279,34,'#343437',8)
  yt(20,14,.52);text('Level design – YouTube',51,28,16)
  text('×     +',260,28,17);text('−        □        ×',402,28,18)
  box(0,38,534,40,'#343437');text('←   →   ↻',13,64,21)
  box(113,43,353,29,'#1f1f20',17);text('youtube.com/watch',139,63,15,400,'#ddd')
  text('•••',491,63,18)
  for(let i=0;i<3;i++)box(17,99+6*i,20,2,'#eee')
  yt(58,93,.97);c.save();c.translate(104,118);c.scale(.84,1);text('YouTube',0,0,31,800);c.restore()
  box(230,88,230,36,'#393939',22);box(231,89,187,34,'#121212',20);box(370,89,46,34,'#121212')
  text('level design',247,112,18)
  dot(435,104,8,'#eee');dot(435,104,6,'#393939');line([441,110],[448,117],'#fff',2)
  dot(495,106,16,'#357f77');text('J',490,113,19,700)
 }
 function thumb(n,x,y,w){
  const H=Math.round(w*9/16)
  c.save();c.translate(x,y);c.scale(w/240,H/135)
  box(0,0,240,135,'#222',7)
  if(thumbs[n])c.drawImage(thumbs[n],0,0,240,135)
  c.shadowBlur=6;c.shadowColor='#000'
  text(['SCALE','LIGHTING','VALUES'][n%3],10,119,29,850,n===1?'#ffe35e':'white')
  c.shadowBlur=0
  box(181,109,54,21,'#111c',3);text(['6:42','8:14','12:34'][n%3],187,125,16)
  c.restore()
 }
 function browse(){
   text('Guide Players With Light',17,468,28,700)
   dot(34,505,18,'#ffd161');poly([[20,512],[31,494],[37,504],[41,499],[49,512]],'#153949')
   text('Level Notes',63,512,20,700)
   box(214,488,114,35,'#eee',18);text('Subscribe',230,512,17,650,'#161616')
   box(405,488,102,35,'#262626',17);text('Share',430,512,18,600)
  c.save();c.beginPath();c.rect(0,540,532,222);c.clip()
  for(let i=0;i<5;i++){
   const y=551+i*143,n=i*2%3,w=221
   thumb(n,15,y,w)
   const title=[['Why your world','feels small'],['Guide Players','With Light'],['Grayscale tests','for level art']][n]
   text(title[0],w+30,y+28,22,680);text(title[1],w+30,y+54,22,680)
   text(['Blockout Club','Level Notes','Art Direction'][n],w+30,y+87,18,500,'#bbb')
   text(['3 weeks ago','2 days ago','1 month ago'][n],w+30,y+111,16,400,'#a4a4a4')
  }
  c.restore()
 }
 return function draw(t,clock){
  const frame=Math.floor(clock*24)
  if(last===frame&&!(clock-lead>=19.22&&clock-lead<68.55))return
  last=frame
  const elapsed=frame/24-lead,guide=elapsed>=19.22
  // The lesson leads the edit. Show the exit first, then the path, then a walkthrough.
  const time=!guide?(clock<4?clock:clock<12?47+clock-4:clock<19?55+clock-12:clock<28?63+clock-19:elapsed<15.22?72+clock-28:elapsed-15.22):
    elapsed<24.65?4+5*(elapsed-19.22)/5.43:
    elapsed<57.35?9+38*(elapsed-24.65)/32.7:elapsed<68.55?78+9*(elapsed-57.35)/11.2:87+elapsed-68.55
  if(vault===undefined){
   vault=makeVault()
   if(vault)for(let i=0;i<3;i++){
    const pic=document.createElement('canvas')
    pic.width=320;pic.height=180
    pic.getContext('2d').drawImage(vault(0,...[[-4,1.1,5,.49,.23,0],[0,1.65,0,0,.12,1],[3,7,1,-.25,-.32,1,1]][i]),0,0,320,180)
    thumbs.push(pic)
   }
  }
  videoChrome(t);browse()
  drawWorkspace(t,c,box,text,line,dot,poly)
  const h=134
  if(!vault)return
  // Frontal critique, overhead plan, a matched exposure wipe, then walk the route.
  const shot=time<4?0:time<9?1:time<18?2:time<22?3:time<27?4:time<35?5:time<40?6:time<47?7:time<55?8:time<63?9:time<72?10:time<78?11:12
  let z=-2.8+1.6*smooth(time,0,4),x=0,y=1.64,pitch=.07,yaw=0
  let power=smooth(time,4.4,5.85),mono=0,split=-1
  if(shot===2){y=11;pitch=-.70;z=-5+4*smooth(time,9,18);x=3-6*smooth(time,9,18);yaw=-Math.atan2(x,10-z)}
  if(shot===3){x=-3.8+4*smooth(time,18,22);z=3.1;y=1.1;pitch=.16;yaw=-Math.atan2(x,13-z)}
  if(shot===4)split=.9-.8*smooth(time,22.2,26.75)
  if(shot===5){z=9.9*smooth(time,27,35);pitch=.05+.03*sin(time);y+=.04*sin(10*time);x=.07*sin(time*5)}
  if(shot===6){mono=smooth(time,35.3,36.5);power=smooth(time,37,38.4)}
  if(shot===7){x=1.65*cos((time-40)*.57);yaw=-Math.atan2(x,12-z);z=-1.6+3*smooth(time,40,46);mono=1-smooth(time,40,41.2)}
  if(shot===8){x=3.2-6.4*smooth(time,47,55);y=6.4;pitch=-.43;z=0;yaw=-Math.atan2(x,9);power=smooth(time,48,52)}
  if(shot===9){x=-3.5;z=2;pitch=.09;yaw=.29;split=.91-.82*smooth(time,55.5,62.5)}
  if(shot===10){z=1+8*smooth(time,63,72);x=3*(1-smooth(time,63,70));yaw=-Math.atan2(x,13-z);y+=.035*sin(10*time)}
  if(shot===11){z=2;mono=1;pitch=.06;power=smooth(time,73.2,76)}
  if(shot===12){z=-2+10*smooth(time,78,87);pitch=.07;mono=1-smooth(time,78,79.4);y+=.04*sin(10*time)}
  c.save();c.beginPath();c.rect(0,h,534,300);c.clip();c.translate(0,h);c.scale(534/640,300/360)
  c.drawImage(vault(time,x,y,z,yaw,pitch,power,mono,split),0,0)
  function point(X,Y,Z){
   const d=(Z-z)*cos(yaw)+(X-x)*sin(yaw),w=d*cos(pitch)+(Y-y)*sin(pitch)
   return [320+390.4*((X-x)*cos(yaw)-(Z-z)*sin(yaw))/w,180-390.4*((Y-y)*cos(pitch)-d*sin(pitch))/w]
  }
  const gold='#ffdc70',cream='#fff5c5'
  function ring(x,y,r,k,col){
   if(k<=0)return
   c.beginPath();c.ellipse(x,y,r,r*1.13,.11,-1.2,-1.2+tau*k);c.strokeStyle=col;c.lineWidth=3.5;c.stroke()
  }
  function pill(str,X,Y,bg,ink){
   c.font='800 19px Arial';const w=c.measureText(str).width
   box(X-11,Y-21,w+22,29,bg,4);text(str,X,Y,19,800,ink)
  }
  const cap=guide?['','Light the doorway first.','Add a light to each flame.','Keep the doorway brightest.','Check how far the light spreads.','Work back along the bridge.','Check the contrast.','Dim the lights near spawn.','','','','','Walk the path to the door.'][shot]:['Which door would you choose?','Dim the side doors first.','Use small lights to mark the path.','Keep the brightest light at the exit.','Check both versions from spawn.','Walk the route without markers.','Does it still work in grayscale?','Check it from another angle.','Light the path in small steps.','Compare the view from the left.','Try entering from the right.','Check the contrast without color.','Follow the light to the exit.'][shot]
  if(shot===0||shot===1){
   for(let j=-1;j<=1;j++){
    const [X,Y]=point(5*j,2.12,13.32)
    const a=smooth(time,.4+(j+1)*.7,1.16+(j+1)*.7)
    if(j!==0)c.globalAlpha=1-power
    ring(X,Y,55,a,cream)
    c.globalAlpha=1
    if(j&&time>5.45){
     const m=15*smooth(time,5.45,5.82)
     line([X-m,Y-m],[X+m,Y+m],'#ff8768',5);line([X-m,Y+m],[X+m,Y-m],'#ff8768',5)
    }
   }
   if(shot===1){
    const e=smooth(time,5.8,7.6)
    c.setLineDash([9,7]);c.lineDashOffset=-time*34
    line([320,299],[320,299-117*e],gold,4);c.setLineDash([])
    if(e===1)poly([[309,190],[331,190],[320,175]],gold)
   }
  }
  if(shot===2){
   c.setLineDash([10,8]);c.lineDashOffset=-time*26
   line(point(0,.1,2),point(0,.1,2+11*smooth(time,9,14)),gold,4);c.setLineDash([])
   for(let i=0;i<3;i++)for(let sign of [-1,1]){
    const [X,Y]=point(1.88*sign,.5,3.64+3.4*i)
    ring(X,Y,12,smooth(time,10+i,10.6+i),cream)
   }
  }
  if(shot===4||shot===9){
   line([split*640,0],[split*640,360],'#fff',3);dot(split*640,180,10,'white')
   if(split>.19)pill('BEFORE',20,39,'#0d1522ed','#fff')
   if(split<.83)pill('AFTER',546,39,gold,'#14192a')
  }else{
   const introduction=!guide
   pill(introduction?'LEVEL DESIGN':guide?['','01   DOORWAY','02   FIRES','03   FOCAL POINT','','04   ROUTE','05   VALUES','06   BALANCE','','','','','07   WALKTHROUGH'][shot]:['01   EXIT TEST','02   CONTRAST','03   LIGHT PATH','04   FOCAL POINT','','05   PLAYTEST','06   VALUE CHECK','07   SECOND ANGLE','08   LIGHT SPACING','','09   SIDE ENTRY','10   CONTRAST','11   FINAL WALK'][shot],24,37,'#0d1222ec',gold)
  }
  c.font='700 23px Arial';let w=c.measureText(cap).width
  box(307-w/2,shot===0&&time<1.45?264:299,w+26,39,'#0b0c17e8',4)
  text(cap,320-w/2,shot===0&&time<1.45?291:326,23,700)
  c.restore()
  if(clock<1.45){
   box(0,402,534,32,'#000b');box(9,401,516,3,'#bbb8');box(9,401,516*(time+95)/494,3,'#ff0033')
   box(19,412,4,13,'white');box(26,412,4,13,'white')
   text(stamp(95+time).slice(1)+' / 8:14',64,425,14);text('CC     ⚙      ▭',412,425,16)
  }
 }
}

// Deterministic QA captures, generated from the game's render target, including
// on a direct seek. No downloaded screenshots or network access are involved.
const checkpoints=[['Courtyard',.78],['Bridge',5.12],['Gate',9.36],['Floor',13.54]]
const captures=[[],[]]
function renderGame(keep,t,prop){
 sampleEditor(keep,t)
 const route=routeTime(t),retest=t>=replayStart
 if(t>=21){
  for(let run=0;run<=+retest;run++){
   for(const [i,[name,sec]] of checkpoints.entries()){
    if(captures[run][i]||run===+retest&&route<sec)continue
    const view=keep.render(sec,!run)
    const pixels=new Uint8Array(480*270*4)
    gl.readPixels(0,0,480,270,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
    let pink=0,black=0
    for(let k=0;k<pixels.length;k+=4){
     if(pixels[k+1]!==0)continue
     if(pixels[k]===255&&pixels[k+2]===255)pink++
     if(pixels[k]===18&&pixels[k+2]===23)black++
    }
    const floor=i===3
    const failed=floor?view.pose.minY<-.2:pink>50&&black>50
    const info=floor?(failed?'Below floor   '+view.pose.y.toFixed(1)+' m':'On floor   0.0 m'):failed?'Flag texture missing':'Flags rendered'
    captures[run][i]={name,sec,info,failed,markerPixels:pink+black,torchGap:view.torchGap,cleared:view.cleared}
   }
  }
 }
 return keep.render(route,!retest)
}

// Three distinct tests. Repeated appearances of the same cloth error count once.
function issues(run){
 const samples=captures[run]
 if(samples.length!==checkpoints.length)return []
 return [
  samples.some(v=>v.markerPixels>100&&v.name!=='Floor'&&v.failed),
  samples.some(v=>v.torchGap>.12),
  samples[3].failed||!samples[3].cleared
 ]
}
