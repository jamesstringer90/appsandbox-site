const $=s=>document.querySelector(s)
const menu=$('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',$('#nav').classList.toggle('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu.click();menu.focus()}})
for(const btn of document.querySelectorAll('.copy'))btn.onclick=async()=>{
 const pre=btn.parentElement.nextElementSibling,old=btn.textContent
 try{await navigator.clipboard.writeText(pre.textContent);btn.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);btn.textContent='Text selected'}
 setTimeout(()=>btn.textContent=old,1800)
}
const agent={codex:'Codex CLI',claude:'Claude Code',chat:'ChatGPT desktop'}
if($('#setup .pick')){
 const choice=k=>$('#my-'+k).value
 const steps=Array.from(document.querySelectorAll('.guide-nav button'))
 const sections=Array.from(document.querySelectorAll('#instructions>section'))
 const settings=$('#setup details')
 const compact=matchMedia('(max-width:720px)')
 const back=$('#step-back'),next=$('#step-next')
 const showOptions=()=>{settings.open=!compact.matches}
 compact.addEventListener('change',showOptions)
 showOptions()
 $('#apply-choices').onclick=()=>{settings.open=false;settings.querySelector('summary').focus({preventScroll:true})}
 let index=0
 function show(i,focus=false){
  index=i
  steps.forEach((button,j)=>{
   if(j===i)button.setAttribute('aria-current','step')
   else button.removeAttribute('aria-current')
   sections[j].hidden=j!==i
  })
  back.hidden=i===0
  next.hidden=i===3
  next.textContent=['Create a VM →','Connect your agent →','Test computer use →',''][i]
  $('#more-vms').hidden=i!==3
  if($('#setup').classList.contains('guided')){
   const y=$('#setup').getBoundingClientRect().top
   const limit=$('.guide-footer').getBoundingClientRect().bottom
   if(y>35 && limit>innerHeight)$('#setup').scrollIntoView({block:'start'})
  }
  if(focus){
   const head=sections[i].querySelector('h3')
   head.tabIndex=-1
   head.focus({preventScroll:true})
  }
 }
 steps.forEach((button,i)=>button.onclick=()=>show(i))
 next.onclick=()=>show(index+1,true)
 back.onclick=()=>show(index-1,true)
 function configure(){
 const mac=choice('host')==='mac',k=choice('agent'),a=agent[k]
 const apple=$('#my-guest option[value=macos]')
 apple.disabled=!mac
 apple.textContent=mac?'macOS':'macOS (Mac required)'
 if(!mac&&choice('guest')==='macos')$('#my-guest').value='windows'
 const guest=choice('guest')
 const os={windows:'Windows 11',ubuntu:'Ubuntu',macos:'macOS'}[guest]
 $('#selection').textContent=[mac?'Mac':'Windows 11',os+' VM',a].join(' · ')
 const editor={windows:'Notepad',ubuntu:'Text Editor',macos:'TextEdit'}[guest]
 for(const el of document.querySelectorAll('#instructions [data-guest]'))el.hidden=el.dataset.guest!==guest
 for(const el of document.querySelectorAll('#instructions [data-host-only]'))el.hidden=el.dataset.hostOnly!==choice('host')
 $('#create-vm').textContent='Create '+(guest==='ubuntu'?'an ':'a ')+os+' VM'
 $('#guest-gpu').textContent=guest==='macos'?'':mac?'Select App Sandbox Metal GPU when available. ':'Choose the GPU you want to share. '
 $('#guest-editor').textContent=editor
 $('#prompt-editor').textContent=editor
 const terminal=mac?'Terminal':'PowerShell'
 $('#getzip').textContent='Download App Sandbox for '+(mac?'Mac':'Windows')
 $('#getzip').href=mac?'/download/#mac-arm64':'/download/#win-x64'
 $('#packageinfo').textContent=mac?'Choose the Apple silicon ZIP for macOS 27 or later. Extract the ZIP.':'Choose x64 for Intel or AMD, or Arm64 for Windows on Arm. Extract the ZIP.'
 $('#hostinfo').innerHTML=mac?'Open <b>AppSandbox</b> from the extracted folder.':'Right-click <b>AppSandbox.exe</b> and choose <b>Run as administrator</b>. Enable Virtual Machine Platform if prompted. Restart if requested, then reopen App Sandbox.'
 $('#connectheading').textContent='Connect '+a
 $('#agentname').textContent=a
 $('#clientdetails').textContent=k==='chat'?'In Settings → MCP servers → Add server, choose Streamable HTTP. Name it appsandbox and enter the URL shown in App Sandbox. For Authorization, enter Bearer, a space and the token from the local connection file. Keep it private. Save, restart ChatGPT and check /mcp.':('In '+terminal+', '+(k==='claude'?'open your project folder and run the registration command once, preserving the single quotes.':'run the registration command shown once.')+' Then run the second command to load the current token and launch '+(k==='claude'?'Claude Code':'Codex')+'. Start a new session.')
 $('#fullguide').href='/connect/?host='+choice('host')+'#'+({codex:'codex-cli',claude:'claude-code',chat:'chatgpt-desktop'})[k]
}
 for(const item of document.querySelectorAll('#setup select'))item.onchange=configure
 const params=new URLSearchParams(location.search)
 const guest=params.get('guest')
 if(guest==='macos'||params.get('host')==='mac'||(!params.has('host')&&/Mac/.test(navigator.userAgentData?.platform||navigator.platform)))$('#my-host').value='mac'
 if(['windows','ubuntu','macos'].includes(guest))$('#my-guest').value=guest
 if(Object.hasOwn(agent,params.get('agent')))$('#my-agent').value=params.get('agent')
 configure()
 show(location.hash==='#test-step'?3:0)
 window.addEventListener('hashchange',()=>{
  if(location.hash==='#test-step'||location.hash==='#setup'){
   show(location.hash==='#test-step'?3:0)
   $('#setup').scrollIntoView({block:'start'})
  }
 })
 $('.guide-footer').hidden=false
 $('#setup').classList.add('guided')
 if(location.hash==='#test-step')requestAnimationFrame(()=>$('#setup').scrollIntoView({block:'start'}))
}
if(location.hash==='#download'&&document.body.classList.contains('home'))location.replace('/download/')

const all=q=>Array.from(document.querySelectorAll(q));
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&$('#nav').classList.contains('open'))menu.click()})
const search=$('#find');
if(search){
 const groups=all('.catalog'),links=all('.catalog a');
 const update=()=>{
  const words=search.value.toLowerCase().trim().split(/\s+/);
  let count=0;
  for(const a of links){
   const text=(a.textContent+' '+a.dataset.keywords).toLowerCase()
   a.hidden=!words.every(w=>text.includes(w))
   if(!a.hidden)count++
  }
  for(const g of groups)g.hidden=!g.querySelector('a:not([hidden])')
  $('#match').textContent=!search.value?'':count?count+' matching '+(count==1?'guide':'guides'):'No matches. Try “GPU”, “MCP” or “Windows”.'
 }
 search.value=new URLSearchParams(location.search).get('q')||''
 search.addEventListener('input',update); update()
}
const anchors=all('.toc a[href^="#"]')
if(anchors.length){
 const sections=anchors.map(a=>document.getElementById(a.hash.slice(1)))
 const mark=()=>{
  let i=sections.findLastIndex(s=>s&&s.getBoundingClientRect().top<=120)
  anchors.forEach((a,j)=>a.classList.toggle('active',i===j))
 }
 window.addEventListener('scroll',mark,{passive:true});mark()
}

;(()=>{
for(const group of all('.switcher')){
 const opts=[...group.children]
 opts.forEach((b,i)=>b.onclick=()=>{
  opts.forEach(c=>c.setAttribute('aria-pressed',String(b===c)))
  {
   const guests=all('.guests a')
   guests[2].hidden=!i
   guests[0].href=i?'/mac/':'/windows-11-home/#setup'
   guests[0].querySelector('b').textContent=i?'Windows 11 Arm':'Windows 11'
  }
 })
}
const toc=$('.toc b')
if(toc){
 const mobile=matchMedia('(max-width:900px)'),button=document.createElement('button')
 button.className='tocbtn'
 function expand(state){
  button.textContent=toc.textContent+'  '+(state?'−':'+')
  button.setAttribute('aria-expanded',String(state))
 }
 button.onclick=()=>expand(button.getAttribute('aria-expanded')!=='true')
 function mode(){if(mobile.matches){toc.replaceWith(button);expand(false)}else button.replaceWith(toc)}
 mobile.addEventListener('change',mode);mode()
}
})()
