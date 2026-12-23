const [n,count,opaque,rotors,fixed]=layout,canvas=document.getElementById('render')
const gl=canvas.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,alpha:false,powerPreference:'high-performance'})
const {sin,cos,min,max}=Math,limit=(x,a,b)=>min(b,max(x,a))
async function geometry(){
 const r=await fetch('scene.bin')
 const bytes=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
 const vertices=new ArrayBuffer(n*16),v=new DataView(vertices),index=n<65536?new Uint16Array(count):new Uint32Array(count)
 let o=0
 for(let k=0;k<11;k++){
  let acc=0,len=k===10?count:n,sz=k===10?index.BYTES_PER_ELEMENT:k<3||k>=8?2:1
  for(let i=0;i<len;i++){
   let d=bytes[o+i]
   if(sz>=2)d|=bytes[o+i+len]<<8
   if(sz===4)d|=(bytes[o+i+len*2]<<16)|(bytes[o+i+len*3]<<24)
   acc=(acc+d)|0
   if(k===10)index[i]=acc
   else if(k<3)v.setInt16(i*16+k*2,acc,true)
   else if(k>=8)v.setUint16(i*16+12+(k-8)*2,acc,true)
   else v.setInt8(i*16+k+3,acc)
  }
  o+=len*sz
 }
 if(o!==bytes.length)throw Error('Incomplete geometry')
 return {vertices,index}
}
const $=q=>document.querySelector(q),stageEl=$('#scene'),left=$('#left'),right=$('#right'),frameEl=$('#app'),guest=$('#vm')
const windowRect=[0,0,1,1],prompt='Use the App Sandbox MCP to build and test my level in the background while I keep working in Godot. You can use the MCP’s Xbox controller input functionality to send game input to the VM. Repro the fall and the broken textures, then fix them and tell me how it goes.'
const typingStart=9.25-reportLead,typingEnd=7.04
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

const lead=reportLead,duration=87+lead,replayStart=50
// Keep the lighting edit on the right display during the rebuild.
function desktopTime(t){
 if(t<=36.5)return t
 if(t<49)return 36.5+(t-36.5)*16.9/12.5
 if(t<71.5)return 53.4+(t-49)*6.1/22.5
 if(t<76.5)return 59.5
 return t-17
}
// Center the 25.37 s camera angle on the seam between the displays.
const twoScreens=[-248,97.61,261.05,0,.051587,2900]

const promptEye=[-524,97.61,290,0,0,1820],resultsEye=[-444,97.61,293,0,0,1380]
const report=[181,97.61,267,0,0,1240],chat=[163,97.61,270,0,0,1290]
const track=[[-lead,report],[ackMinimize+.04,report],[9-lead,promptEye],[14.4,promptEye],[17.7,twoScreens],[68.55,twoScreens],[70.55,resultsEye],[76.5,resultsEye],[78.92,chat],[87,chat]]
let view=[],at=0
function shotCamera(t){
 const compact=stageEl.clientWidth<681
 const i=track.findIndex(x=>x[0]>t),[a,s]=track[i-1],[b,e]=track[i],k=(t-a)/(b-a),u=k*k*(3-2*k)
 // Pull back throughout each traverse, with one continuous arc between displays.
 const narrow=pose=>!compact?pose:
  pose===report||pose===chat?[207,97.61,246,0,0,810]:
  pose===promptEye?[-557,97.61,285,0,0,1160]:
  pose===resultsEye?[-333,97.61,254,0,0,845]:pose
 const start=narrow(s),end=narrow(e)
 const q=start.map((x,j)=>x+(end[j]-x)*u)
 if(Math.abs(s[0]-e[0])>600){
  const arc=4*u*(1-u)
  q[5]+=1495*arc;q[4]+=.052*arc;q[2]-=20*arc
 }
 return q
}
function projectScreens(m){
 const w=stageEl.clientWidth/2,h=stageEl.clientHeight/2
 function project(x,y,z,k){
  const c=[0,1,2,3].map(i=>m[i]*x+m[i+4]*y+m[i+8]*z+m[i+12]*k)
  return [(c[0]+c[3])*w,(c[3]-c[1])*h,0,c[3]]
 }
 for(const [s,x] of [[left,-557],[right,61]]){
  let o=project(x-295.21,97.61,461.79,1)
  let tr=[...project(590.42/1440,0,0,0),...project(0,0,-333.72/810,0),0,0,o[3],0,...o]
  s.style.transform='matrix3d('+tr.map(x=>x/o[3]).join(',')+')'
 }
}
function routeClock(t){return t<replayStart?limit(t-21,0,15.5):limit(t-replayStart,0,14.999)}
const routeTime=routeClock
const rail=$('#rail'),codex=$('#codex'),libWindow=left.querySelector('.library-window')
let machine=-1,send,hostTerm,sideTerm,drawLesson,trayClocks,discordIcon
const dockScale=1054/1210,dockLeft=12,dockTop=20
async function init(){
 const response=await fetch('bloom.gz')
 wallpaper=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text()
 const url=URL.createObjectURL(new Blob([DesktopArt.bloom('host').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')],{type:'image/svg+xml'}))
 const bg=new Image;bg.src=url;await bg.decode()
 hostDesktop(false)
 $('#pointer').innerHTML=iconMarkup['windows-cursor']
 const task=left.querySelector('.host-taskbar')
 right.querySelector('.host-taskbar').innerHTML=task.innerHTML
 right.querySelector('.task-icons').insertAdjacentHTML('beforeend',desktopIcons)
 guest.insertAdjacentHTML('afterbegin',windowsDesktop())
 trayClocks=[...document.querySelectorAll('.screen .tray > span')].map(el=>el.firstChild).filter(node=>node?.nodeType===3&&node.data==='10:24 AM')
 const badge=right.querySelector('.task-icons > svg:nth-last-child(2)')
 const bounds=badge.getBoundingClientRect(),panel=right.getBoundingClientRect()
 discordIcon=[(bounds.x+bounds.width/2-panel.x)*1440/panel.width,(bounds.y+bounds.height/2-panel.y)*810/panel.height]
 const gameIcon='<img alt="" width="36" height="36" src="'+'hell-owes-me.png'+'">'
 guest.querySelector('.guest-icons').insertAdjacentHTML('beforeend','<div class="shortcut">'+gameIcon+'</div><span>Hell Owes<br>Me</span>')
 $('#gameTitle').insertAdjacentHTML('afterbegin',gameIcon)
 guest.querySelector('.task-icons').insertAdjacentHTML('beforeend','<div id="gamePin" hidden>'+gameIcon+'</div>')
 await guest.querySelector('.shortcut img').decode()
 for(let el of [...document.querySelectorAll('.host-wallpaper'),guest]){
  el.querySelector('.bloom')?.remove()
  el.style.backgroundImage='url('+url+')'
 }
 for(let title of document.querySelectorAll('.console-window .caption'))title.insertAdjacentHTML('afterbegin',iconMarkup['windows-terminal'])
 function makeTerm(parent,cols,rows,size){
  let term=new window.Terminal({cols,rows,fontSize:size,fontFamily:'"Cascadia Mono",Consolas,"Liberation Mono",monospace',lineHeight:1.24,disableStdin:true,convertEol:true,theme:{background:'#0f0f18',foreground:'#eeeef4',green:'#80deb0',cyan:'#88d9ea',brightBlack:'#a7a8b8'}})
  parent.hidden=false;term.open(parent.querySelector('.transcript'))
  let last=''
  return text=>{if(text!==last){last=text;term.write('\x1b[?25l\x1b[2J\x1b[H'+text)}}
 }
 hostTerm=makeTerm(codex,74,13,25)
 rail.querySelector('.caption span').textContent='Codex'
 sideTerm=makeTerm(rail,30,26,17)
 drawLesson=setupLesson()
 send=(type,data={})=>frameEl.contentWindow.onHostMessage({type,...data})
 frameEl.appSandbox={mac:false,receive(){}}
 await new Promise(resolve=>{frameEl.onload=resolve;frameEl.srcdoc=libraryHtml.replaceAll('localStorage.','({getItem(){return null},setItem(){}}).')})
 if(!frameEl.contentWindow.onHostMessage)throw Error('The App Sandbox interface did not load.')
}
function app(t){
 const state=t<10.6?0:t<12.3?1:t<12.95?2:3
 if(state===machine)return
 if(machine===3)send('gridClosed')
 machine=state
 const running=state>1,vm={name:'win-qa',os:'windows',osName:'Windows 11',osType:'windows11',id:'win-qa',cpuCores:6,ramMb:16384,hddGb:128,networkMode:1,gpuMode:1,gpuName:'NVIDIA GeForce RTX 5090',agentVersion:'v0.1.19',sshEnabled:true,starting:state===1,running,agentOnline:running,displayOpen:state===3,displayReady:state===3,installComplete:true,sshState:running?4:0}
 send('fullState',{vms:[vm],hostInfo:{mcpOnline:true,mcpEndpoint:'http://127.0.0.1:51152/mcp',hostCores:16,hostRamMb:65536,vmCores:running?6:0,vmRamMb:running?16384:0,vmHddGb:128,gpus:[{id:'gpu0',name:vm.gpuName}]},templates:[],adapters:[]})
 if(state===3)send('gridOpen',{expandedVmId:'all'})
}
function drawGuest(t){
 const showTerminal=t<9.35
 rail.hidden=showTerminal
 codex.hidden=!showTerminal
 libWindow.style.visibility=t<9.35?'hidden':'visible'
 libWindow.style.transform='scale('+dockScale+')'
 libWindow.style.left=dockLeft+'px'
 libWindow.style.top=dockTop+'px'
 libWindow.style.height=(720/dockScale)+'px'
 guest.style.transform='scale('+dockScale+')'

 const show=t>=12.95,game=t>=20.8&&(t<36.5||t>=replayStart)
 guest.hidden=!show
 if(!show){$('#desktop').style.clipPath='none';return}
 const slot=frameEl.contentDocument.querySelector('[data-vm-id="win-qa"] .viewer')
 if(!slot)return
 const r=slot.getBoundingClientRect(),w=Math.min(r.width,r.height*16/9),h=w*9/16
 const x=dockLeft+(frameEl.offsetLeft+r.left+(r.width-w)/2)*dockScale,y=dockTop+(frameEl.offsetTop+r.top+(r.height-h)/2)*dockScale
 // A 16:9 client area in the Windows guest, with its own non-client title
 // and room for the guest taskbar below. Reveal the same WebGL rectangle
 // through both the guest wallpaper and the underlying host desktop.
 const gh=h-96,gw=gh*16/9,gx=(w-gw)/2,gy=43
 windowRect.splice(0,4,(x+gx*dockScale)/1440,(y+gy*dockScale)/810,gw*dockScale/1440,gh*dockScale/810)
 Object.assign(guest.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
 const title=$('#gameTitle')
 title.hidden=!game;$('#gamePin').hidden=!game
 Object.assign(title.style,{left:gx+'px',width:gw+'px'})
 function hole(a,b,k=1){
  return game?'polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,'+a+'px '+b+'px,'+(a+gw*k)+'px '+b+'px,'+(a+gw*k)+'px '+(b+gh*k)+'px,'+a+'px '+(b+gh*k)+'px,'+a+'px '+b+'px)':'none'
 }
 $('#desktop').style.clipPath=hole(x+gx*dockScale,y+gy*dockScale,dockScale)
 guest.style.clipPath=hole(gx,gy)

}
function terminal(t){
 if(t>=9.35)return
 const lines=[[9,'36','› '+prompt],[9.3,'37','I’ll reproduce the bugs in win-qa, fix them and retest.']]
 let out=lines.filter(([time])=>t>=time).flatMap(([,color,text])=>{
  let r=[];while(text.length>71){let j=text.lastIndexOf(' ',71);r.push(text.slice(0,j));text='  '+text.slice(j+1)}
  return [...r,text].map(l=>'\x1b['+color+'m'+l+'\x1b[0m')
 })
 if(out.length>12&&t<18)out=out.slice(3)
 const header='\x1b[1m\x1b[36m>_\x1b[0m\x1b[1m OpenAI Codex\x1b[0m\n\x1b[90m   C:\\projects\\hell-owes-me\x1b[0m\n'
 hostTerm((out.length<10?header+'\n':'')+out.slice(-12).join('\n'))
 codex.querySelector('.prompt span').textContent=t>=9?'':prompt.slice(0,keys.filter(x=>x<=t).length)
 codex.querySelector('.codex-working').textContent=t<9?'':t<56.55?'• Working  ('+Math.floor(t-9)+'s • esc to interrupt)':''
}
function sideLog(now,s,stage,input){
 // Align the build log with the replay and approval cues.
 const reporting=now>=36.5&&now<40.5
 const t=now<36.5?now:reporting?36.5:now<replayStart?now-4:now<65?46+(now-replayStart)*.5:now-11.5
 const history=[
 [9.35,'36','• App Sandbox MCP'],
 [9.47,'37','  win-qa  /  Windows 11'],
 [10.6,'33','  Starting VM…'],
 [12.3,'32','✓ VM ready  ·  GPU assigned'],
 [12.6,'32','✓ SSH connected'],
 [12.95,'36','• Opening Swarm Manager'],[13,'37','• Copying source files'],
 [13.9,'32','✓ Synced to win-qa'],
 [14.35,'37','• Building on win-qa'],
 [14.65,'90','  cmake -S . -B build'],
 [15.2,'90','  cmake --build build'],
 [15.3,'90','    --config Release'],
 [15.6,'37','  [1/3] renderer.cpp'],
 [16,'37','  [2/3] bridge.cpp'],
 [16.5,'37','  [3/3] HellOwesMe.exe'],
 [17,'32','✓ Build passed'],

 [17.7,'36','• App Sandbox MCP · SSH'],
 [18.1,'37','  schtasks /run /tn PlayQA'],
 [18.65,'32','✓ Started Hell Owes Me'],
 [19.35,'90','  Loading courtyard…'],
 [20.8,'32','✓ Guest input granted'],
 [21,'32','✓ Xbox pad connected']
 ]
 if(t>=45)history.splice(2,history.length-2,[45,'32','✓ Release build updated'],[45,'36','• App Sandbox MCP · SSH'],[45.1,'37','  schtasks /run /tn PlayQA'],[45.65,'32','✓ Started Hell Owes Me'],[46,'36','• Replaying Xbox input'])
 if(t>=21&&t<36.5||t>=46){
  const second=t>=46
  if(!second&&captures[0][0]?.failed)history.push([0,'37','• Checking level assets…'])
  if(second){
   history.push([0,'36','• Verifying the patch…'])
   const c=captures[1]
   if(c[0]&&s.t>=.78&&!c[0].failed)history.push([0,'32','✓ Flag crests visible'])
   if(c[2]&&s.t>=9.36&&c[2].torchGap<.12)history.push([0,'32','✓ Torches on stands'])
   if(c[3]?.cleared&&s.t>=13.54)history.push([0,'32','✓ Gate floor holds'])
  }
  if(s.pose.y<-8){
   history.push([0,'31','! Still falling'],[0,'37','  Y = '+s.pose.y.toFixed(1)+' m'],[0,'37','  vy = '+s.pose.vy.toFixed(1)+' m/s'])
   if(s.pose.y<-47)history.push([0,'33','• Stopping failed test…'])
  }else history.push([0,'36',''],[0,'36','• '+stage],[0,'36','• App Sandbox MCP · input'],[0,'37','  Xbox input  '+input])
 }
 if(reporting){
  const failed=issues(0)
  history.splice(0)
  for(let j=0;j<5;j++)history.push([0,'37',''])
  history.push([0,'36','• Reproduced both bugs.'],[0,'33','  Found '+failed.filter(Boolean).length+' issues in all.'],[0,'37',''])
  const desc=['Flag textures missing','Torches floating in air','Fell through gate floor']
  failed.forEach((v,i)=>{if(v)history.push([0,'37','  '+(i+1)+'. '+desc[i]])})
  if(now>=37.5)history.push([0,'37',''],[0,'37','  I’ll fix all three and'],[0,'37','  replay the level.'])
  if(now>=38.25)history.push([0,'37','  I’ll report back when'],[0,'37','  the retest finishes.'])
 }else if(t>=36.5&&t<45){
  history.splice(2)
  history.push([36.5,'36','✓ Reproduced both bugs'],
   [36.82,'37',''],[36.82,'37','• Patching the build…'],[37.1,'32','  + flags/keep.dds'],
   [37.47,'32','  + torches.local_origin'],[37.88,'32','  + gate/floor.col'],
   [38.24,'37','• Syncing patch to win-qa…'],[39.08,'32','✓ Synced changes'],
   [39.5,'36','• Rebuilding over SSH'],[39.8,'90','  cmake --build build'],
   [39.95,'90','    --config Release'],[40.6,'37','  [1/3] Packing textures'],
   [41.5,'37','  [2/3] Packing collision'],[42.35,'37','  [3/3] Writing level.pak'],
   [43.18,'32','✓ Release build ready'],[44,'37','• Restoring courtyard save'])
 }
 let reply='',status=t>=57?'✓ Done':'• Working  '+Math.max(0,Math.floor(now-9))+'s'
 if(t>=53.5){
  history.splice(2)
  history.push([53.5,'32','✓ Released controller'],[53.82,'32','✓ SSH session closed'],[54.15,'36',''])
  const before=issues(0),after=issues(1)
  const fixed=before.filter((v,i)=>v&&after[i]===false).length
  const passed=fixed===3&&after.length===3
  history.push([54.17,'36','• Playtest complete.'],[54.2,passed?'32':'33','• Fixed '+fixed+' of 3 issues.'])
  ;['Flag textures restored','Torches on stands','Gate floor holds'].forEach((v,i)=>{
   if(before[i]&&after[i]===false)history.push([54.35+i*.21,'32','  ✓ '+v])
  })
  if(passed){
   const ask=59.4,submit=62.5,confirmed=64.12,answer='cool, push'
   history.push([55.05,'37','  Retest passed.'],[55.5,'90','  qa-report.md'],[ask,'37',''],
    [ask,'36','• Want me to push the build?'],[submit,'37',''],[submit,'36','› '+answer],
    [submit+.21,'37','• Pushing new build…'],[confirmed,'32','✓ Playtest build pushed.'])
   if(t>=55.05)status=t<ask?'✓ Retest passed':t<submit?'Waiting for your reply':t<confirmed?'• Working':'✓ Done'
   if(t>=ask&&t<submit)reply=answer.slice(0,[61.28,61.37,61.43,61.51,61.62,61.73,61.86,61.93,62.04,62.12].filter(key=>key<=t).length)
  }else{
   history.push([55.2,'33','  Push held for review.'])
   if(t>=55.2)status='Needs review'
  }
 }
 let log=history.filter(v=>v[0]<=t).slice(-22).map(v=>'\x1b['+v[1]+'m'+v[2]+'\x1b[0m')
 sideTerm('\x1b[1;36m>_ OpenAI Codex\x1b[0m\n\x1b[90m   C:\\projects\\hell-owes-me\x1b[0m\n\n'+log.join('\n'))
 const composer=rail.querySelector('.prompt span')
 if(composer.textContent!==reply)composer.textContent=reply
 rail.querySelector('.codex-working').textContent=status
}
// A continuous Windows desktop. Local clicks in Codex are on display one,
// while Discord, the tutorial and Godot live on display two.
const panelWidth=1440,panelHeight=810
function developerPointer(t){
 const onRight=m=>({...m,x:m.x+panelWidth})
 const glide=(from,to,a,b)=>{
  const k=smooth(t,a,b)
  return {x:from.x+(to.x-from.x)*k,y:from.y+(to.y-from.y)*k,down:t>=b&&t<b+.13}
 }
 const composer={x:620,y:624},approve={x:1250,y:704}
 if(t<ackMinimize+.15)return onRight(pointerAt(t))
 if(t<17.82){
  const m=glide(onRight(pointerAt(ackMinimize)),composer,ackMinimize+.15,8.95-reportLead)
  return {...m,hidden:t>=9.25-reportLead}
 }
 if(t<19.22)return glide(composer,onRight(lightingCursor(19.22)),17.82,19.22)
 if(t<68.55)return onRight(lightingCursor(t))
 if(t<77.58){
  const m=glide(onRight(lightingCursor(68.55)),approve,71.88,72.99)
  return {...m,hidden:t>=73.28}
 }
 if(t<78.32)return glide(approve,onRight(pointerAt(61.32)),77.58,78.32)
 return onRight(pointerAt(desktopTime(t)))
}
function physicalMouse(m){
 // Map absolute desktop fractions to the full safe footprint on the pad.
 // World +Y points away from the player. The mesh origin is (-48,-190) mm.
 const u=m.x/(2*panelWidth),v=m.y/panelHeight
 const x=-120+280*u,y=-87-160*v
 const yaw=(.5-u)*.18
 return [x+48,y+190,Math.cos(yaw),Math.sin(yaw)]
}
function paintShot(t,s,stage,input){
 const minute=t+lead>=60?'10:25 AM':'10:24 AM'
 for(const node of trayClocks)if(node.data!==minute)node.data=minute
 app(t);drawGuest(t);terminal(t)
 if(!rail.hidden)sideLog(t,s,stage,input)
 const mouse=$('#pointer')
 const u=desktopTime(t),m=developerPointer(t)
 const panel=m.x<panelWidth?left:right
 if(mouse.parentElement!==panel)panel.appendChild(mouse)
 mouse.hidden=!!m.hidden
 mouse.style.transform='translate('+(m.x%panelWidth)+'px,'+m.y+'px) scale('+(m.down?.81:1)+')'
 drawLesson(u,t+lead)
 return physicalMouse(m)
}

function camera(p){
 const [x,y,z,a,b,r]=p
 const side=[cos(a),sin(a),0],up=[-sin(a)*sin(b),cos(a)*sin(b),cos(b)],dir=[-sin(a)*cos(b),cos(a)*cos(b),-sin(b)]
 let eye=[x,y,z].map((k,i)=>k-dir[i]*r)
 const dot=v=>v.reduce((q,k,i)=>q+k*eye[i],0)
 const asp=canvas.width/canvas.height,sx=77/18*min(1,1.84/asp),sy=sx*asp
 let mat=[]
 for(let i=0;i<3;i++)mat.push(sx*side[i],sy*up[i],1.01005*dir[i],dir[i])
 mat.push(-sx*dot(side),-sy*dot(up),-1.01005*dot(dir)-201,-dot(dir))
 // Extend the room above the original framing for the title fade.
 // The same projection drives the WebGL geometry and both HTML screens.
 const headroom=1-asp*(stageEl.clientWidth<681 ? .73 : .5625)
 for(let i=0;i<16;i+=4)mat[i+1]-=headroom*mat[i+3]
 return {eye,mat}
}
function program(){
 let p=gl.createProgram()
 for(let [k,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  let sh=gl.createShader(k);gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(p,sh)
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
 return p
}
async function start(){
 if(!gl)throw Error('WebGL 2 is unavailable. Enable hardware acceleration to view the studio.')
 const [data,keep,images,prog]=await Promise.all([geometry(),createKeep(gl),Promise.all(['wall','desk','keys','tower','monitor','mat','mouse'].map(async v=>{let im=new Image;im.src=v+'.webp';await im.decode();return im})),program(),init()])
 gl.useProgram(prog)
 const loc=k=>gl.getUniformLocation(prog,k)
 const vao=gl.createVertexArray();gl.bindVertexArray(vao)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data.vertices,gl.STATIC_DRAW)
 for(let [k,sz,type,off] of [[0,3,gl.SHORT,0],[1,3,gl.BYTE,6],[2,2,gl.UNSIGNED_BYTE,9],[3,2,gl.UNSIGNED_SHORT,12]]){
  gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,sz,type,false,16,off)
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,data.index,gl.STATIC_DRAW)
 for(let [name,off] of [['hubs',0],['axes',3]])gl.uniform3fv(loc(name+'[0]'),new Float32Array([0,0,0,...rotors.flatMap(a=>a.slice(off,off+3))]))
 const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
 const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,480,270);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb)
 const names=['wall','desk','keys','tower','game','ui','hud','monitor','mat','mouse']
 for(let i=0;i<10;i++){
  gl.activeTexture(gl.TEXTURE5+i);let tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex)
  gl.uniform1i(loc(names[i]),5+i)
  for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,i===4?gl.NEAREST:gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,(i<4||i>6||i===5)?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR)
  if(i<4||i>6){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,images[i>6?i-3:i]);gl.generateMipmap(gl.TEXTURE_2D)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,i===2?5:i===0?7:i===1||i===7||i===8?3:2)
   let ext=gl.getExtension('EXT_texture_filter_anisotropic')
   if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}
  else{
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,i===5?1440:480,i===5?810:270,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
   if(i===4)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
  }
 }
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Offscreen game buffer unavailable')
 let prop=document.createElement('canvas');prop.width=prop.height=160;let ctx=prop.getContext('2d');ctx.drawImage(keep.props,0,0)
 const img=ctx.getImageData(0,0,160,160)
 for(let i=0;i<img.data.length;i+=4)if(img.data[i+1]>img.data[i]*1.4&&img.data[i+1]>img.data[i+2]*1.3)img.data[i+3]=0
 ctx.putImageData(img,0,0)
 let prev,clock=0,first=false
 const portalLoc=loc('portal'),tloc=loc('time'),eyeLoc=loc('eye'),vp=loc('vp'),type=n<65536?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT
 const mouseLoc=loc('mousePose'),materials=new Uint8Array(data.vertices)
 const matStart=data.index.findIndex(i=>materials[i*16+9]===37)
 if(matStart<0||matStart>=fixed)throw Error('Missing desktop mat')
 let mousePose,dirty=true
 function surface(samples){
  const f=gl.createFramebuffer(),c=gl.createRenderbuffer(),d=gl.createRenderbuffer()
  return {f,resize(){
   gl.bindFramebuffer(gl.FRAMEBUFFER,f)
   for(let [r,fmt,a] of [[c,gl.RGBA8,gl.COLOR_ATTACHMENT0],[d,gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]){
    gl.bindRenderbuffer(gl.RENDERBUFFER,r)
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,fmt,canvas.width,canvas.height)
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,r)
   }
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Studio framebuffer unavailable')
  }}
 }
 const still=surface(0),live=surface(0),aa=surface(4)
 function copy(src,dst,depth){
  const w=canvas.width,h=canvas.height
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,src)
  gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,dst)
  gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|(depth?gl.DEPTH_BUFFER_BIT:0),gl.NEAREST)
 }
 function size(){
  let scale=min(devicePixelRatio||1,2,2560/stageEl.clientWidth,1600/stageEl.clientHeight,Math.sqrt(3600000/stageEl.clientWidth/stageEl.clientHeight))
  canvas.width=Math.round(stageEl.clientWidth*scale);canvas.height=Math.round(stageEl.clientHeight*scale);dirty=true;still.resize();live.resize();aa.resize()
 }
 const offset=heroMotion()
 let sw=0,sh=0;window.addEventListener("pageshow",()=>sw=0)
 document.onvisibilitychange=()=>{prev=null;dirty=true}
 function frame(now){
  if(gl.isContextLost()||!visible){prev=null;return}
  if(sw!==stageEl.clientWidth || sh!==stageEl.clientHeight){
   sw=stageEl.clientWidth;sh=stageEl.clientHeight
   if(!sw||!sh){requestAnimationFrame(frame);return}
   size()
  }
  if(prev!=null)at=(at+limit((now-prev)/1000,0,.5))%duration
  prev=now;clock=at
  const target=shotCamera(clock-lead)
  const [x,y]=offset(now)
  target[3]+=.062*x
  target[4]+=.036*y
  const moving=target.some((x,i)=>x!==view[i])
  view=target;dirty=dirty||moving
  const settled=!moving
  const {eye,mat}=camera(view)
  if(moving||dirty)projectScreens(mat)
  gl.disable(gl.BLEND);gl.depthMask(true)
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,480,270)
  let state=renderGame(keep,clock-lead,prop)
  gl.bindFramebuffer(gl.FRAMEBUFFER,null)
  const {stage,input}=display(state,prop)
  mousePose=paintShot(clock-lead,state,stage,input)
  gl.activeTexture(gl.TEXTURE11);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,hud.canvas)
  gl.useProgram(prog);gl.bindVertexArray(vao);gl.viewport(0,0,canvas.width,canvas.height)
  gl.clearColor(.026,.023,.064,1.);
  gl.uniform4fv(portalLoc,windowRect);gl.uniformMatrix4fv(vp,false,mat);gl.uniform3fv(eyeLoc,eye);gl.uniform1f(tloc,clock)
  if(dirty){
   gl.bindFramebuffer(gl.FRAMEBUFFER,settled?aa.f:live.f)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   gl.drawElements(gl.TRIANGLES,matStart,type,0)
   if(settled){copy(aa.f,still.f,true);dirty=false}
  }
  if(!dirty)copy(still.f,live.f,true)
  gl.uniform4fv(mouseLoc,mousePose)
  gl.drawElements(gl.TRIANGLES,fixed+12-matStart,type,matStart*data.index.BYTES_PER_ELEMENT)
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)
  gl.drawElementsInstanced(gl.TRIANGLES,opaque-fixed-12,type,(fixed+12)*data.index.BYTES_PER_ELEMENT,9)
  gl.drawElements(gl.TRIANGLES,count-opaque,type,opaque*data.index.BYTES_PER_ELEMENT)
  copy(live.f,null,false)
  if(!first){
   const err=gl.getError();if(err)throw Error('WebGL error '+err)
   first=true
   parent.postMessage('game-ready',location.origin)
  }
  requestAnimationFrame(frame)
 }
 // Let the browser sleep while the reader is below the hero.
 let visible=false
 new IntersectionObserver(entries=>{
  const show=entries.at(-1).isIntersecting
  if(show&&!visible){prev=null;requestAnimationFrame(frame)}
  visible=show
 }).observe(stageEl)
 canvas.onwebglcontextlost=e=>{e.preventDefault();parent.postMessage('game-failed',location.origin)}
 canvas.onwebglcontextrestored=()=>location.reload()
}
start().catch(()=>{parent.postMessage('game-failed',location.origin)})
