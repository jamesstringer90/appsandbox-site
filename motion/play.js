// The web edition of the App Sandbox front end from appsandbox.io.
// Native host messages are supplied in memory. No connection to a local machine.
;for(const host of document.querySelectorAll('.workdesk')){
const $=s=>host.querySelector(s)
const nodes=s=>Array.from(host.querySelectorAll(s))
const status=nodes('.traces i'),frame=$('.app-ui'),type=host.dataset.surface
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const full=host.classList.contains('live-grid'),tour=type==='swarm'
const pickSystem=()=>host.dataset.system==='auto'?!/Win|Android/.test(navigator.userAgentData?.platform||navigator.platform||''):host.dataset.system==='mac'
let paused=type!=="gpu"&&reduce.matches,visible=false,epoch=0,mac=pickSystem()
reduce.addEventListener('change',()=>{paused=type!=="gpu"&&reduce.matches})
new IntersectionObserver(([e])=>{visible=e.isIntersecting&&(type!=='gpu'||e.intersectionRatio>=.42)},{threshold:[0,.42]}).observe(host)
function scale(){
 const box=frame.parentElement,w=box.clientWidth,h=box.clientHeight
 if(!w||!h)return
 if(type==='gpu')host.classList.toggle('vertical',w<580)
 const s=type==="gpu"?Math.min(1.16,w/(w<580?455:880)):Math.min(1.22,w/(full?525:530),h/(full?290:250))
 frame.style.width=(w/s)+'px'
 frame.style.height=(h/s)+'px'
 frame.style.transform='scale('+s+')'
}
new ResizeObserver(scale).observe(frame.parentElement)
function launch(onMac){
 mac=onMac
 const token=++epoch
 host.classList.toggle('mac-host',mac)
 host.classList.toggle('pc-host',!mac)
 if(full){
  hostDesktop(mac)
 }
 if(full&&!tour){
  $('[data-targets]').textContent=mac?'Windows, Ubuntu and macOS':'Windows and Ubuntu'
  $('.log').textContent='Opening Swarm Manager'
  $('.stage-report').textContent=''
  status.forEach(s=>s.textContent='Ready')
 }
 for(const b of nodes('[data-host]'))b.setAttribute('aria-pressed',String((b.dataset.host==='mac')===mac))
 scale()
 const doc=()=>frame.contentDocument
 const find=selector=>doc().querySelector(selector)
 const send=(type,data={})=>frame.contentWindow.onHostMessage({type,...data})
 const machines = [
            ['win-qa','windows','Windows 11','windows11'],
            ['ubuntu-qa','ubuntu','Ubuntu 26.04 LTS','ubuntu2604lts'],
            mac && ['mac-qa','mac','macOS 27','macos27']
        ].filter(Boolean).map(([name, os, osName, osType]) => ({
            name, os, osName, osType, id:name, cpuCores:4, ramMb:8192, hddGb:64, networkMode:1,
            gpuMode:1, gpuName:os==='mac' ? 'Apple M5 Max' : mac ? 'App Sandbox Metal GPU' : host.dataset.gpu || 'NVIDIA GeForce RTX 5080',
            agentVersion:'v0.1.19', sshEnabled:true, buildingVhdx:true
        }));

 if(type==='library'&&host.dataset.project){
  const build=host.dataset.project
  for(const [i,vm] of machines.entries()){
   vm.name=vm.id=build+'-'+(i?'b':'a')
   vm.os='windows';vm.osName='Windows 11';vm.osType='windows11'
  }
 }
 for(const vm of machines)Object.assign(vm,{running:true,agentOnline:true,displayOpen:true,displayReady:true,buildingVhdx:false,installComplete:true,sshState:4})
 if(type==='gpu')machines.forEach((vm,i)=>Object.assign(vm,{
  id:i?'linux':'win',name:i?'Ubuntu · Studio':'Windows · Studio',running:false,agentOnline:false,displayOpen:false,displayReady:false,sshState:0
 }))
 const root = mac ? '/Users/user/Library/Application Support/AppSandbox' : 'C:\\ProgramData\\AppSandbox';
        function hostInfo() {
            const running = type==='get-started' ? 0 : machines.filter(vm=>vm.running).length;
            return {
                mcpOnline:true,mcpEndpoint:'http://127.0.0.1:51152/mcp',
                mcpDiscoveryPath:root+(mac?'/':'\\')+'host.json',
                defaultDiskDirectory:root+(mac?'/VMs':''),
                hostCores:12,hostRamMb:32768,vmCores:running*4,vmRamMb:running*8192,vmHddGb:running*64,
                gpus:[mac ? {id:'appsandbox-metal',name:machines[0].gpuName,defaultFor:['windows11','ubuntu2604lts'],
                    minMemoryMb:2048,defaultMemoryMb:2048,maxMemoryMb:8192} : {id:'gpu0',name:machines[0].gpuName}]
            };
        }

 const guests=new Map()
 let busy=false,user=false,opened=false
 function showFailure(){
  if(token!==epoch)return
  const log=$('.log')
  if(log)log.textContent='Test interrupted.'
 }
 const canceled={}
 function animate(duration,paint=()=>{},linear=false){
  return new Promise((resolve,reject)=>{
   let t=0,last=performance.now()
   function tick(now){
    if(token!==epoch)return reject(canceled)
    if(!paused&&visible&&!document.hidden&&!busy){
     const elapsed=Math.max(0,now-last)
     t+=(linear||tour||type==='gpu')?elapsed:Math.min(120,elapsed)
     const p=Math.min(1,t/duration)
     paint(linear?p:p*p*(3-2*p))
     if(p===1)return resolve()
    }
    last=now;requestAnimationFrame(tick)
   }
   requestAnimationFrame(tick)
  })
 }
 const wait=animate
 function load(iframe,html){
  return new Promise(resolve=>{
   iframe.onload=()=>{if(iframe.contentDocument?.body?.children.length)resolve(iframe.contentDocument)}
   iframe.srcdoc=html
  })
 }
 function cursor(surface, label, startX, startY) {
            const node = surface.ownerDocument.createElement('div');
            node.className = 'computer-use-cursor';
            node.innerHTML = previewUI.cursor;
            if (label) {
                const tag = node.ownerDocument.createElement('span');
                tag.textContent = label;
                node.append(tag);
            }
            surface.append(node);
            let x, y;
            function draw(px, py) {
                x=px; y=py;
                node.style.transform = 'translate3d('+px+'px,'+py+'px,0)';
                node.classList.toggle('flip', px > surface.clientWidth - 114);
                node.classList.toggle('above', py > surface.clientHeight - 44);
            }
            draw(surface.clientWidth*startX, surface.clientHeight*startY);
            function position(target) {
                let r = target.getBoundingClientRect();
                let left = r.left + r.width/2, top = r.top + r.height/2;
                let view = target.ownerDocument.defaultView;
                while (view !== surface.ownerDocument.defaultView) {
                    const outer = view.frameElement;
                    r = outer.getBoundingClientRect();
                    left = r.left + left*r.width / outer.clientWidth;
                    top = r.top + top*r.height / outer.clientHeight;
                    view = outer.ownerDocument.defaultView;
                }
                if (surface===host) {
                    const bounds=host.getBoundingClientRect();
                    return [left-bounds.left,top-bounds.top];
                }
                return [left,top];
            }
            async function move(target, duration=690) {
                const sx=x, sy=y;
                await animate(duration, t => {
                    const [px,py] = position(target);
                    draw(sx+(px-sx)*t, sy+(py-sy)*t-17*Math.sin(t*Math.PI));
                });
            }
            async function click(target, duration) {
                await move(target,duration);
                target.classList.add('aim');
                node.classList.add('computer-use-click');
                await wait(115);
                target.click();
                await wait(130);
                target.classList.remove('aim');
                node.classList.remove('computer-use-click');
            }
            async function drag(target, dx,dy, duration,allowed=()=>true) {
                await move(target);
                if(!allowed())return;
                const rect=target.getBoundingClientRect(), sx=x, sy=y;
                function fire(type,t) {
                    target.dispatchEvent(new PointerEvent(type, {
                        bubbles:true, pointerId:1, isPrimary:true, button:0, buttons:type==='pointerup'?0:1,
                        clientX:rect.left+rect.width/2+dx*t, clientY:rect.top+rect.height/2+dy*t, pointerType:'mouse'
                    }));
                }
                node.classList.add('computer-use-click');
                fire('pointerdown',0);
                await animate(duration,t => {
                    if(!allowed()||!target.clientWidth||!target.clientHeight)return;
                    draw(sx + dx*t*rect.width/target.clientWidth,sy + dy*t*rect.height/target.clientHeight);
                    fire('pointermove',t);
                });
                fire('pointerup',1);
                node.classList.remove('computer-use-click');
            }
            return {node,click,drag,move,position,draw};
        }

        async function task(vm,index,build,overlay) {
            const scene=await guests.get(vm.id);
            const label={windows:'Windows 11',ubuntu:'Ubuntu',mac:'macOS'}[vm.os];
            const progress=step=>status[index].textContent=step;
            if(!paused){
                await wait(85+index*215);
                progress('Compiling Rust');
                await DesignProject.showRustBuild(scene, vm.os, animate, () => progress('Launching app'));
                $('.log').textContent='Testing Orbit Studio in parallel';
            }

            const agent=cursor(scene,'Agent '+(index+1),.37+index*.12,.45);
            scene.classList.add('computer-use-active');
            const panel=scene.ownerDocument.createElement('div');
            panel.className='agent-sample-app design-sample';
            panel.innerHTML='<div class="agent-sample-title">Orbit Studio</div>';
            const app=scene.ownerDocument.createElement('iframe');
            app.title='Orbit Studio';
            app.className='sample-runtime';
            const loaded=load(app,build);
            panel.append(app);
            scene.append(panel);
            MacDesktop.setMenu(scene,'Orbit Studio');
            const view=await loaded;
            const get=selector=>view.querySelector(selector);
            get('footer span:last-child').textContent=vm.gpuName;
            await wait(720);
            const flags=view.body.dataset;
            const faces=get('#vertex-count');
            const original=faces.textContent;
            progress('Set material');
            await agent.click(get('#material-coral'),900);
            const coral=flags.material==='passed' && get('#material-name').textContent==='coral';
            await wait(580);
            progress('Subdivide mesh');
            await agent.click(get('#add-sphere'),940);
            const divided=flags.subdivision==='2' && faces.textContent!==original;
            await wait(580);
            progress('Rotate model');
            await agent.click(get('[data-tool=orbit]'));
            const canvas=get('canvas');
            const yaw=flags.cameraYaw;
            const dx=Math.min(98,canvas.clientWidth*.32);
            await agent.drag(canvas,dx,-30,1550);
            await agent.drag(canvas,-dx-26,12,1700);
            await wait(420);
            const rotated=flags.cameraYaw!==yaw;
            const passed=coral && divided && rotated && flags.tool==='orbit' && flags.orbit==='passed';

            agent.node.style.opacity=0;
            scene.classList.remove('computer-use-active');
            progress(passed?'Complete':'Check result');return {label,passed,scene:[get('#material-name').textContent,faces.textContent,flags.cameraYaw,flags.cameraPitch].join('|')};
        }



 function swarm(id='all'){
  opened=true;send('gridOpen',{expandedVmId:id})
  if(!full&&type!=='gpu')return
  for(const vm of machines){
   if(!vm.running)continue
   const slot=find('[data-vm-id="'+vm.id+'"] .viewer')
   if(!slot||slot.querySelector('iframe'))continue
   const display=doc().createElement('iframe')
   display.title=vm.osName+' desktop'
   display.style.pointerEvents='none'
   display.tabIndex=-1
   const art=vm.os==='mac'?MacDesktop.guest():vm.os==='ubuntu'?ubuntuDesktop():windowsDesktop()
   const content='<!doctype html><html><head><meta charset="utf-8">'+previewUI.desktop.replaceAll('href="styles/','href="/styles/')+'<style>.computer-use-cursor{animation:none;transition:none}.guest-desktop,.agent-sample-app{animation:none!important}.computer-use-cursor span{background:'+['#4e40de','#b0365e','#086b62'][machines.indexOf(vm)]+'}</style></head><body><div class="guest-desktop '+vm.os+'">'+art+'</div><script src="/motion/local-clocks.js"></script></body></html>'
   const scene=load(display,content).then(d=>{
    if(tour){
     const fitAgent=d.createElement('style')
     fitAgent.textContent='@media(max-height:215px),(max-width:290px){.computer-use-cursor{width:15px;height:18px}.computer-use-cursor span{left:14px;top:9px;font:600 9px/13px system-ui;padding:1px 4px}.computer-use-cursor.flip span{right:15px;left:auto}}'
     d.head.append(fitAgent)
    }
    return d.querySelector('.guest-desktop')
   })
   guests.set(vm.id,scene)
   slot.append(display)
  }
  if(tour){
   host.classList.add('in-grid')
   if(!user)send('gridConfigure',{settings:{reset:true}})
   loadWorkspace()
  }
 }
 function fit(){
  const active=document.fullscreenElement===host||host.classList.contains('filled')
  document.documentElement.classList.toggle('no-scroll',host.classList.contains('filled'))
  if(token===epoch)send('gridWindowState',{fullscreen:active})
 }
 async function fullscreen(){
  if(document.fullscreenElement===host)await document.exitFullscreen()
  else if(host.classList.contains('filled'))host.classList.remove('filled')
  else try{await host.requestFullscreen()}catch{host.classList.add('filled')}
  fit()
 }
 function receive(action,data={}){
  if(token!==epoch)return
  if(action==='uiReady'){
   send('fullState',{vms:full||type==='library'||type==='gpu'?machines:[],hostInfo:hostInfo(),templates:[],adapters:[]})
   if(full){
    if(!tour){
     doc().addEventListener('pointerdown',e=>{if(e.isTrusted)user=true},true)
     doc().addEventListener('keydown',e=>{if(e.key==='Escape'&&host.classList.contains('filled'))fullscreen();else user=true},true)
    }
    const observe=()=>{busy=!!find('.modal-overlay.active')||(opened&&(!tour||user)&&!find('.workspace'))}
    new MutationObserver(observe).observe(doc().body,{subtree:true,attributes:true,attributeFilter:['class']})
    document.onfullscreenchange=fit
   }
   ;(tour?workspaceTour():type==='gpu'?gpuSession():full?story():detail()).catch(e=>{if(e!==canceled)showFailure()})
  }else if(action==='startVm'&&type==='gpu'){
   send('vmStateChanged',{id:data.vmId,starting:true})
  }else if(action==='gridMonitors')queueMicrotask(()=>{
   if(token===epoch)send('gridMonitors',{monitors:[{id:'1',name:mac?'Built-in Retina Display':'Display 1',width:1920,height:1080}]})
  })
  else if(action==='gridLaunch'||action==='connectIddVm'){swarm(data.vmId);if(data.monitorId)fullscreen()}
  else if(action==='gridFullscreen')fullscreen()
  else if(action==='getDiskSpace')send('diskSpace',{...data,freeGb:512})
  else if(action==='viewerGrid'&&!data.active){
   if(tour)host.classList.remove('in-grid')
   if(host.classList.contains('filled')||document.fullscreenElement===host)fullscreen()
  }
 }
 // The host drives the shipped library controls. Only VM displays and host messages are simulated.
 const controls=new Map()
 function bindViewer(vm,scene,view,agent,i){
  const display=scene.ownerDocument.defaultView.frameElement
  const slot=display.parentElement
  const entry=slot.closest('.vm-entry')
  const shell=doc().createElement('div')
  shell.className='viewer-controls'
  shell.style.cssText='position:absolute;inset:0;pointer-events:none'
  slot.append(shell)
  const root=shell.attachShadow({mode:'open'})
  root.innerHTML=`<style>
  /* Viewer overlay from App Sandbox web/agent-overlay.html, sized for smaller panes. */
  :host{--overlay-warning:#dcc800;--overlay-text-dim:#aaa;--overlay-ctrl-border:#3e3e3e;--overlay-ctrl-bg:#2d2d2d;--overlay-text:#e6e6e6;--overlay-radius:4px;font-family:"Segoe UI",system-ui,sans-serif}
  #menu { display:none; position:absolute; box-sizing:border-box; right:16px; top:16px;
  width:360px; max-width:calc(100% - 32px); max-height:calc(100% - 32px); overflow:auto; padding:20px;
  border:1px solid #555; border-radius:6px; background:#2a2a2a; color:var(--overlay-text); pointer-events:none;
  opacity:0.7; transition:opacity 3s ease-out; color-scheme:dark; }
#menu.appearing { animation:menu-appear 3s ease-out; }
#menu.mouse-active { opacity:1; transition-duration:150ms; }
@keyframes menu-appear { from { opacity:1; } to { opacity:0.7; } }
#identity { font-size:14px; font-weight:700; line-height:20px; margin-bottom:12px; overflow-wrap:anywhere; }
#menu.paused #identity { color:var(--overlay-warning); }
#model { color:#bbb; font-size:12px; line-height:18px; margin-top:4px; overflow-wrap:anywhere; }
#purpose-label { color:var(--overlay-text-dim); font-size:12px; margin-top:12px; }
#purpose { color:#bbb; font-size:12px; line-height:18px; margin:4px 0 16px;
  white-space:pre-wrap; overflow-wrap:anywhere; max-height:108px; overflow:hidden; }
#buttons { display:flex; justify-content:flex-end; gap:8px; }
#menu button { box-sizing:border-box; height:26px; padding:4px 12px; border:1px solid var(--overlay-ctrl-border);
  border-radius:var(--overlay-radius); background:var(--overlay-ctrl-bg); color:var(--overlay-text); font:12px 'Segoe UI',sans-serif; }
#menu #take { background:#1a3a5a; border-color:#2a5a8a; color:#88bbff; }
#take.hovered { background:#2a4a6a; }
#menu #stop { background:#5a1a1a; border-color:#8a2a2a; color:#ff8888; }
#stop.hovered { background:#6a2a2a; }
  #menu{display:block;width:245px;padding:12px;top:9px;right:10px;opacity:1;pointer-events:auto;box-shadow:0 6px 18px #0006}
  #identity{font-size:12px;line-height:1.3;margin-bottom:6px}
  #purpose-label{margin-top:6px;font-size:10px}
  #purpose{font-size:11px;margin:1px 0 8px}
  #menu button{padding:3px 9px;cursor:pointer;font-size:11px;font-weight:540}
  #menu #take:hover{background:#2a4a6a}#menu #stop:hover{background:#6a2a2a}
  @media(max-width:700px){
   #menu{width:207px;padding:8px}
   #purpose-label,#purpose{display:none}
   #menu button{font-size:12px;padding:3px 6px}
  }
  </style><div id="menu"><div id="identity"></div><div id="model"></div>
<div id="purpose-label">What the agent is doing:</div><div id="purpose"></div>
<div id="buttons"><button id="take">Take control</button>
<button id="stop">Stop agent</button></div></div>`
  const get=id=>root.getElementById(id)
  const take=get('take'),stop=get('stop')
  // Let real input in the guest take precedence over the host walkthrough.
  view.addEventListener('pointerdown',e=>{
   if(e.isTrusted){
    user=true
    host.querySelector(':scope > .computer-use-cursor')?.remove()
   }
  },true)
  get('purpose').textContent='Inspect the 3D model in Orbit Studio'
  const state={take,stop,view,active:true,cancelled:false}
  controls.set(vm.id,state)
  const sync=()=>{
   const open=!!entry.querySelector('.shrink')
   shell.hidden=!open||state.cancelled
   display.style.pointerEvents=open&&!state.active?'auto':'none'
   agent.node.style.visibility=state.active?'visible':'hidden'
   get('menu').classList.toggle('paused',!state.active)
   get('identity').textContent='Agent '+(i+1)+(state.active?' has control of the mouse and keyboard.':' wants to continue.')
   take.textContent=state.active?'Take control':'Return control'
  }
  take.onclick=()=>{state.active=!state.active;sync()}
  stop.onclick=()=>{state.active=false;state.cancelled=true;sync()}
  new MutationObserver(sync).observe(entry.querySelector('.vm-actions'),{childList:true})
  sync()
  return state
 }
 let desktopsStarted=false
 function loadWorkspace(){
  if(desktopsStarted)return
  desktopsStarted=true
  const build=DesignProject.build().html.replace('</head>',`<style>
    @media(max-width:430px) and (max-height:235px), (max-width:300px), (max-height:150px){
      main{grid-template-columns:minmax(0,1fr) 38px;grid-template-rows:minmax(0,1fr)}
      .viewport{grid-column:1;grid-row:1}
      .panel:not(.inspector),.inspector>:not(.swatches),#camera-readout,header small{display:none}
      .panel.inspector{display:grid;place-items:center;overflow:hidden;padding:0}
      .inspector .swatches{display:flex;flex-flow:column;gap:4px;padding:0}
      .swatch{width:clamp(10px,11vh,18px);height:clamp(10px,11vh,18px)}
      .viewport-tools button{height:15px;width:15px;padding:1px}
      .axis{height:23px;width:23px}
      body{grid-template-rows:20px minmax(0,1fr) 13px}
      header strong,header button{font-size:9px}
      .grid-lines{pointer-events:none}
    }
    @media(max-height:125px),(max-width:210px){
      body{grid-template-rows:17px minmax(0,1fr)}
      footer,#export,.axis{display:none}
    }
   </style></head>`)
  Promise.all(machines.map(async(vm,i)=>{
   const scene=await guests.get(vm.id)
   const panel=scene.ownerDocument.createElement('div')
   panel.className='agent-sample-app design-sample'
   panel.innerHTML='<div class="agent-sample-title">Orbit Studio</div>'
   const app=scene.ownerDocument.createElement('iframe')
   app.title='Orbit Studio'
   app.className='sample-runtime'
   const loaded=load(app,build)
   panel.append(app)
   scene.append(panel)
   MacDesktop.setMenu(scene,'Orbit Studio')
   const view=await loaded
   view.querySelector('footer span:last-child').textContent=vm.gpuName
   view.querySelector('#material-'+['coral','blue','mint'][i]).click()
   view.querySelector('#add-sphere').click()
   view.querySelector('[data-tool=orbit]').click()
   const canvas=view.querySelector('canvas')
   const agent=cursor(scene,'Agent '+(i+1),.48,.42)
   const state=bindViewer(vm,scene,view,agent,i)
   // Keep work running across layout changes. Do not reset a visitor's layout.
   if(paused){agent.node.remove();return}
   await wait(450+i*435)
   for(let turn=0;token===epoch;turn++){
    const direction=(i+turn)%2?1:-1
    if(state.cancelled)return
    if(state.active&&canvas.clientWidth>0&&canvas.clientHeight>0){
     await agent.drag(canvas,direction*Math.min(85,canvas.clientWidth*.3),direction*(i-1)*22,2100+i*250,()=>state.active)
    }
    await wait(1570+i*160)
   }
  })).catch(e=>{if(e!==canceled)showFailure()})
 }
 async function workspaceTour(){
  const pointer=cursor(host,'',.56,.54)
  const hand=pointer.node
  hand.setAttribute('aria-hidden','true')
  const library=find('#grid-view')
  const byVm=(name,button)=>find('[data-vm-id="'+name+'"] '+button)
  const layout=name=>find('#pane-layout [value="'+name+'"]')
  const check=()=>{if(user||paused||token!==epoch)throw canceled}
  const watch=async ms=>{await wait(ms);check()}
  async function select(control,ms=680){
   check()
   await pointer.move(control,ms)
   check()
   control.classList.add('aim')
   hand.classList.add('computer-use-click')
   try{
    await watch(145)
    control.click()
    await watch(210)
   }finally{
    control.classList.remove('aim')
    hand.classList.remove('computer-use-click')
   }
  }
  async function resize(percent){
   const range=find('#pane-share')
   const from=range.valueAsNumber
   const slide=v=>{
    const {left,top}=pointer.position(range)
    const scale=frame.getBoundingClientRect().width/frame.clientWidth
    pointer.draw(left+(range.clientWidth-14)*scale*((v-range.min)/(range.max-range.min)-.5),top)
   }
   await pointer.move(range,560)
   check()
   hand.classList.add('computer-use-click','adjusting')
   await animate(1060,t=>{
    if(user)return
    const value=from+(percent-from)*t
    slide(value)
    range.value=value
    range.dispatchEvent(new Event('input',{bubbles:true}))
   })
   check()
   range.dispatchEvent(new Event('change',{bubbles:true}))
   hand.classList.remove('computer-use-click','adjusting')
  }
  function takeControl(e){
   if(user||!e.isTrusted)return
   user=true
   hand.remove()
   const slider=find('#pane-share')
   if(slider&&hand.classList.contains('adjusting'))slider.dispatchEvent(new Event('change',{bubbles:true}))
  }
  for(const event of ['pointerdown','keydown','click'])doc().addEventListener(event,takeControl,true)
  if(paused){
   hand.remove()
   swarm()
   return
  }
  try{
   while(token===epoch&&!user){
    hand.style.opacity=1
    await watch(930)
    await select(library,880)
    await watch(520)
    await select(find('#grid-windowed'),560)
    await watch(1250)
    const portrait=frame.clientHeight>frame.clientWidth*.84
    await select(layout(portrait?'stack':'grid'))
    await watch(1150)
    await select(layout(portrait?'top':'left'))
    await watch(990)
    await resize(portrait?45:70)
    await watch(1150)
    await select(byVm('mac-qa','.grid-move'))
    await watch(620)
    await select(byVm('win-qa','.grid-move'),920)
    await watch(1780)
    await select(byVm('mac-qa','.expand'),820)
    await watch(1400)
    const macViewer=controls.get('mac-qa')
    if(macViewer&&!macViewer.cancelled&&macViewer.active){
     await select(macViewer.take,760)
     await watch(670)
     const canvas=macViewer.view.querySelector('canvas')
     await pointer.drag(canvas,Math.min(86,canvas.clientWidth*.24),-32,1230,()=>!user)
     await watch(790)
     await select(macViewer.take,790)
     await watch(1250)
    }
    await select(byVm('mac-qa','.shrink'))
    await watch(1700)
    await select(library,940)
    hand.style.opacity=0
    await watch(900)
   }
  }finally{hand.remove()}
 }
 async function story(){
  let build=DesignProject.build().html
  // Small Swarm Manager tiles still need accessible targets for all three steps.
  if(type==='parallel-qa')build=build.replace('</head>',`<style>
   @media(max-height:213px),(max-width:315px){
    body{grid-template-rows:18px minmax(0,1fr) 13px}
    header strong,header button{font-size:9px}
    header small,.axis,#camera-readout,.panel>:not(#add-sphere):not(.swatches):not(.active){display:none}
    main{grid-template-columns:minmax(0,1fr) 70px;grid-template-rows:1fr 1fr}
    .viewport{grid-area:1/1/3/2}
    .viewport-tools{left:4px;top:4px;padding:1px;flex-direction:column}
    .viewport-tools button{width:15px;height:15px;padding:2px}
    .panel,.panel.inspector{grid-column:2;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:2px;overflow:hidden;gap:2px}
    .panel{grid-row:1}
    .panel.inspector{grid-row:2}
    .panel .swatches{padding:0;gap:4px}
    .swatch{height:15px;width:15px}
    .panel .object,#add-sphere{white-space:normal;font-size:8px;padding:1px 2px;line-height:1.12}
   }
   @media(max-width:199px),(max-height:103px){
    body{grid-template-rows:minmax(0,1fr)}
    header,footer,.panel>.object.active,.viewport-tools button:not([data-tool=orbit]){display:none}
    main{grid-template-columns:minmax(0,1fr) 51px}
    .swatch{height:12px;width:12px}
    .panel .swatches{gap:2px}
    .panel .object,#add-sphere{font-size:7px}
   }
  </style></head>`)
  if(!user||!find('.workspace')){
   swarm(type==='viewer'||type==='gaming'?'win-qa':'all')
   if(type!=='viewer'&&type!=='gaming')send('gridConfigure',{settings:{layout:mac?'left':'columns'}})
  }
  while(token===epoch){
   const desktops=await Promise.all(guests.values())
   if(token!==epoch)return
   for(const desktop of desktops)desktop.querySelectorAll('.agent-sample-app,.computer-use-cursor').forEach(n=>n.remove())
   status.forEach(x=>x.textContent=paused?'Opening app':'Preparing build')
   $('.log').textContent=paused?'Orbit Studio':'cargo build --release'
   $('.stage-report').textContent=''
   const results=await Promise.all(machines.map((vm,i)=>task(vm,i,build,false)))
   if(token!==epoch)return
   $('.stage-report').textContent=results.every(r=>r.passed)?'✓ Material, mesh and camera verified.':'Inspect the results in each VM.'
   $('.log').textContent='Test run finished'
   await wait(2400)
  }
 }
 // Run the website's Orbit Studio project in each of the two guest documents.
 async function gpuSession(){
  const style=doc().createElement('style')
  style.textContent=`
  .computer-use-cursor{position:fixed;pointer-events:none;left:0;top:0;z-index:100000;filter:drop-shadow(0 2px 2px #0009);width:25px;height:30px;transition:opacity .2s}
  .computer-use-cursor path{stroke:#111;stroke-width:1.4}
  .computer-use-click:before{content:"";position:absolute;left:-13px;top:-13px;border-radius:100%;border:2px solid #92befe;width:28px;height:28px;background:#3688ff50}
  #grid-choices label.aim{background:#324661}
  `
  doc().head.append(style)
  send('gridOpen',{expandedVmId:'all'})
  const pointer=cursor(doc().body,'',.66,.73)
  const setLayout=()=>{
   if(token===epoch)send('gridConfigure',{settings:{layout:frame.clientWidth<745?'stack':'columns'}})
  }
  setLayout()
  const layoutWatch=new ResizeObserver(setLayout)
  layoutWatch.observe(frame)
  const update=(vm,patch)=>{
   Object.assign(vm,patch)
   send('vmStateChanged',{id:vm.id,...patch})
  }
  const build=DesignProject.build().html.replace('</head>',`<style>
    .panel{scrollbar-width:none}
    .panel::-webkit-scrollbar{display:none}
    @media(max-height:220px){
      body{grid-template-rows:22px minmax(0,1fr) 14px}
      .panel .separator,.panel .tabs,.panel .heading,.panel .field,.panel p,.inspector>span,.panel .object.muted,#camera-readout{display:none}
      main{grid-template-columns:80px minmax(0,1fr) 92px}
      .panel .swatches{gap:4px;flex-wrap:wrap}
      .panel{padding:5px}
      .object{white-space:normal}
    }
   </style></head>`)
  const views=[]
  async function ready(vm){
   update(vm,{starting:false,running:true,agentOnline:true,displayOpen:true,displayReady:true,sshState:4})
   swarm()
   const scene=await guests.get(vm.id)
   const icon=scene.ownerDocument.createElement('button')
   icon.style.cssText='position:absolute;top:18%;left:42%;width:84px;display:grid;justify-items:center;gap:4px;background:transparent;border:1px solid transparent;border-radius:5px;color:white;font:500 12px system-ui;padding:6px 3px;text-shadow:0 1px 3px #000,0 0 5px #000;z-index:2'
   icon.innerHTML='<span style="font:32px/40px system-ui;background:#24212e;color:#bba2ff;width:42px;height:42px;border-radius:10px;box-shadow:0 2px 5px #17112255">◈</span>Orbit Studio'
   scene.append(icon)
   icon.onclick=()=>{icon.style.background='#5093d759';icon.style.borderColor='#ffffff91'}
   async function open(){
    const app=scene.ownerDocument.createElement('iframe')
    const panel=scene.ownerDocument.createElement('div')
    panel.className='agent-sample-app design-sample'
    panel.setAttribute('aria-label','Orbit Studio')
    app.title='Orbit Studio'
    app.className='sample-runtime'
    const loaded=load(app,build)
    panel.append(app)
    scene.append(panel)
    icon.hidden=true
    icon.style.display='none'
    const view=await loaded
    view.querySelector('footer span:last-child').textContent=vm.gpuName
    const canvas=view.querySelector('canvas')
    if(canvas.clientWidth<canvas.clientHeight*1.2)canvas.dispatchEvent(new WheelEvent('wheel',{deltaY:240}))
    return view
   }
   let openedApp
   icon.ondblclick=()=>{openedApp=open()}
   return async()=>{
    if(!reduce.matches){
     await pointer.click(icon,510)
     await pointer.click(icon,45)
    }
    icon.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}))
    const view=await openedApp
    views.push(view)
   }
  }
  if(!reduce.matches){
   await wait(320)
   for(const choice of doc().querySelectorAll('#grid-choices input'))await pointer.click(choice,360)
   await pointer.click(find('#grid-picker button'),470)
   pointer.node.style.opacity=0
   await wait(560)
  }else pointer.node.style.opacity=0
  const openWindows=await ready(machines[0])
  if(!reduce.matches)await wait(165)
  const openUbuntu=await ready(machines[1])
  if(!reduce.matches)await wait(320)
  pointer.node.style.opacity=reduce.matches?0:1
  await openWindows()
  if(!reduce.matches)await wait(360)
  await openUbuntu()
  const get=(i,s)=>views[i].querySelector(s)
  if(reduce.matches){get(1,'#material-coral').click();layoutWatch.disconnect();return}
  await wait(380)
  await pointer.click(get(1,'#material-coral'),520)
  for(const i of [1,0]){
   await pointer.click(get(i,'[data-tool="orbit"]'),580)
   const model=get(i,'canvas')
   const distance=Math.min(88,model.clientWidth*.32)
   await pointer.drag(model,(i?-1:1)*distance,-22,1200)
  }
  await pointer.click(get(0,'#material-mint'),540)
  pointer.node.style.opacity=0
  await wait(3200)
  layoutWatch.disconnect()
  if(token===epoch)launch(false)
 }

 // Inert frames cannot open the native select popup. Draw its real options
 // in the illustration and commit the choice through the app's GPU selector.
 async function windowsSetup(ui,panel){
  const d=doc(),gpu=find('#gpu-mode'),field=gpu.parentElement
  const hardware=find('#create-vm-overlay h4')
  const css=d.createElement('style')
  css.textContent=`
   #create-vm-overlay{font-family:"Segoe UI",system-ui,sans-serif}
   #create-vm-overlay .modal-form-body{scrollbar-width:thin;scrollbar-color:#77787c transparent}
   #create-vm-overlay .adapter-field{flex:1.3 0 140px}
   #create-vm-overlay .modal-buttons .primary:enabled{opacity:1}
   #gpu-mode{border-color:#67a6fa}
   .adapter-menu{position:fixed;z-index:1100;padding:3px;font-family:"Segoe UI",system-ui,sans-serif;background:#303135;border:1px solid #56585e;border-radius:5px;box-shadow:0 6px 16px #0008;font-size:13px;color:white}
   .adapter-menu div{padding:5px 8px;line-height:17px;border-radius:3px}
   .adapter-menu div.over{background:#285b9f}
   .adapter-pointer{position:fixed;z-index:1101;pointer-events:none;width:16px;height:21px;filter:drop-shadow(0 1px 2px #0008)}
   .adapter-pointer svg{width:100%;height:100%}
  `
  d.head.append(css)
  field.classList.add('adapter-field')
  const menu=d.createElement('div'),pointer=d.createElement('div')
  menu.className='adapter-menu'
  pointer.className='adapter-pointer'
  pointer.innerHTML='<svg viewBox="0 0 17 22"><path d="M1 1v17l4.6-4 3.1 6.8 3.6-1.6-3.1-6.6h6.5Z" fill="white" stroke="#101010" stroke-linejoin="round"/></svg>'
  for(const option of gpu.options){
   const row=d.createElement('div')
   row.textContent=option.text
   menu.append(row)
  }
  menu.hidden=pointer.hidden=true
  d.body.append(menu,pointer)
  const placeMenu=()=>{
   const box=gpu.getBoundingClientRect()
   menu.style.width=box.width+'px'
   menu.style.left=box.left+'px'
   menu.style.top=Math.min(box.bottom+2,ui.innerHeight-menu.offsetHeight-6)+'px'
  }
  ui.addEventListener('resize',()=>{if(!menu.hidden)placeMenu()})
  const selectRtx=()=>ui.setGpuSelection('gpu-mode',{gpuMode:1,gpuId:'gpu0'})
  const topOf=el=>panel.scrollTop+el.getBoundingClientRect().top-panel.getBoundingClientRect().top
  const hardwareTop=()=>Math.max(0,topOf(hardware)+7)
  find('#image-path').value='C:\\ISO\\Win11_x64.iso'
  find('#vm-name').value='win-qa'
  find('#ram-size').value=8192
  find('#hdd-size').value=128
  ui.revalidateVmName()
  ui.updateCreateButtons()
  const still=()=>{
   menu.hidden=pointer.hidden=true
   selectRtx()
   panel.scrollTop=hardwareTop()
  }
  still()
  if(reduce.matches)return
  reduce.addEventListener('change',()=>{if(reduce.matches)still()})
  const point=(x,y)=>{
   pointer.style.left=x+'px'
   pointer.style.top=y+'px'
  }
  const highlight=el=>el.animate([{outline:'2px solid #499aff00'},{outline:'2px solid #499aff'},{outline:'2px solid #499aff00'}],1000)
  for(let pass=0;;pass++){
   if(pass){
    find('#ssh-enabled').checked=false
    ui.onSshToggle()
    panel.scrollTop=0
    await wait(1400)
    const target=hardwareTop()
    await animate(700,t=>panel.scrollTop=target*t)
   }
   ui.setGpuSelection('gpu-mode',{gpuMode:1})
   await wait(350)
   const box=gpu.getBoundingClientRect(),x=box.right-19,y=box.top+15
   pointer.hidden=false
   await animate(650,t=>point(x+67*(1-t),y+41*(1-t)))
   menu.children[gpu.selectedIndex].classList.add('over')
   menu.hidden=false
   placeMenu()
   await wait(400)
   const target=menu.lastElementChild
   const cy=menu.offsetTop+target.offsetTop+target.offsetHeight/2
   await animate(750,t=>{
    const py=y+(cy-y)*t
    point(x-26*t,py)
    if(py>=menu.offsetTop)for(const row of menu.children){
     const dy=py-menu.offsetTop-row.offsetTop
     row.classList.toggle('over',dy>=0&&dy<row.offsetHeight)
    }
   })
   await wait(1000)
   still()
   target.classList.remove('over')
   highlight(gpu)
   await wait(4000)
   const from=panel.scrollTop,to=panel.scrollHeight-panel.clientHeight
   await animate(650,t=>panel.scrollTop=from+(to-from)*t)
   for(const id of ['#ssh-enabled','#ssh-deploy-key']){
    await wait(550)
    const box=find(id)
    box.click()
    highlight(box.parentElement)
   }
   await wait(1100)
   await animate(750,t=>panel.scrollTop=to*(1-t))
  }
 }
 async function detail(){
  const ui=frame.contentWindow
  if(type==='library'){
   for(let i=0;;i++){
    const vm=machines[i%machines.length]
    ui.selectVm(vm.id)
    await wait(2100)
   }
  }
  if(type==='mcp'||type==='api'){
   const client=find('#mcp-client')
   client.value=type==='api'?'manual':'codex'
   ui.openMcpDetails()
   const choices=type==='api'?['manual','codex']:['codex','claude','desktop']
   for(let i=1;;i++){
    await wait(5400)
    client.value=choices[i%choices.length];ui.renderMcpGuide()
   }
  }
  ui.openCreateModal()
  const panel=find('#create-vm-overlay .modal-form-body')
  if(type==='get-started')return windowsSetup(ui,panel)
  const list=type==='mac'?[machines[2],machines[0],machines[1]]:type==='ubuntu'?[machines[1]]:type==='windows-11-home'?[machines[0]]:machines
  for(let i=0;;i++){
   const vm=list[i%list.length]
   const radio=find('input[name=os][value="'+vm.osType+'"]')
   radio.checked=true;ui.applyOsTypeUI()
   const name=find('#vm-name'),iso=find('#image-path')
   const arch=mac?'arm64':vm.os==='ubuntu'?'amd64':'x64'
   const filename=(vm.os==='ubuntu'?'ubuntu-26.04-desktop-':'Win11_')+arch+'.iso'
   const path=(mac?'/Users/user/Downloads/':'C:\\ISO\\')+filename
   iso.value=vm.os==='mac'?'':path
   name.value=vm.name;ui.revalidateVmName()
   panel.scrollTop=0
   await wait(2100)
   const gpu=find('#gpu-mode')
   const offset=Math.max(0,gpu.getBoundingClientRect().top-panel.getBoundingClientRect().top-panel.clientHeight*.4)
   if(offset>0){
    await animate(700,t=>panel.scrollTop=offset*t)
    await wait(1900)
    await animate(700,t=>panel.scrollTop=offset*(1-t))
   }
   await wait(650)
  }
 }
 frame.appSandbox={mac,receive}
 // Keep the walkthrough's layout preferences separate from other embedded windows.
 frame.srcdoc=tour?previewUI.library.replaceAll("Item('viewerGrid'", "Item('swarmTutorialLayout'"):previewUI.library
}
for(const b of nodes('[data-host]'))b.onclick=()=>{if(mac!==(b.dataset.host==='mac'))launch(!mac)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){host.classList.remove('filled');document.documentElement.classList.remove('no-scroll')}})
launch(mac)
}
