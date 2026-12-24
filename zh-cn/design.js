const $=s=>document.querySelector(s)
const menu=$('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',$('#nav').classList.toggle('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu.click();menu.focus()}})
for(const btn of document.querySelectorAll('.copy'))btn.onclick=async()=>{
 const pre=btn.parentElement.nextElementSibling,old=btn.textContent
 try{await navigator.clipboard.writeText(pre.textContent);btn.textContent='已复制'}catch{const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);btn.textContent='已选中文本'}
 setTimeout(()=>btn.textContent=old,1800)
}
const agent={codex:'Codex CLI',claude:'Claude Code',chat:'ChatGPT 桌面版'}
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
  next.textContent=['创建虚拟机 →','连接智能体 →','测试电脑操作 →',''][i]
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
 apple.textContent=mac?'macOS':'macOS（需要 Mac）'
 if(!mac&&choice('guest')==='macos')$('#my-guest').value='windows'
 const guest=choice('guest')
 const os={windows:'Windows 11',ubuntu:'Ubuntu',macos:'macOS'}[guest]
 $('#selection').textContent=[mac?'Mac':'Windows 11',os+' VM',a].join(' · ')
 const editor={windows:'记事本',ubuntu:'文本编辑器',macos:'文本编辑'}[guest]
 for(const el of document.querySelectorAll('#instructions [data-guest]'))el.hidden=el.dataset.guest!==guest
 for(const el of document.querySelectorAll('#instructions [data-host-only]'))el.hidden=el.dataset.hostOnly!==choice('host')
 $('#create-vm').textContent="创建 "+os+" 虚拟机"
 $('#guest-gpu').textContent=guest==='macos'?'':mac?'如果有 App Sandbox Metal GPU，请选择它。':'选择要共享的 GPU。'
 $('#guest-editor').textContent=editor
 $('#prompt-editor').textContent=editor
 const terminal=mac?'Terminal':'PowerShell'
 $('#getzip').textContent="下载 "+(mac?'Mac':'Windows')+" 版 App Sandbox"
 $('#getzip').href=mac?'/zh-cn/download/#mac-arm64':'/zh-cn/download/#win-x64'
 $('#packageinfo').textContent=mac?'下载适用于 macOS 27 或更高版本的 Apple 芯片版 ZIP 文件并解压。':'Intel 或 AMD 处理器请选择 x64，Windows on Arm 请选择 Arm64。下载后解压 ZIP 文件。'
 $('#hostinfo').innerHTML=mac?'在解压后的文件夹中打开 <b>AppSandbox</b>。':'右键点击 <b>AppSandbox.exe</b>，选择<b>以管理员身份运行</b>。如果出现提示，请启用虚拟机平台。按提示重启电脑后，再次打开 App Sandbox。'
 $('#connectheading').textContent="连接 "+a+""
 $('#agentname').textContent=a
 $('#clientdetails').textContent=({chat:"在 Settings → MCP servers → Add server 中选择 Streamable HTTP。名称填写 appsandbox，输入 App Sandbox 中显示的网址。在 Authorization 中输入 Bearer、一个空格以及本地连接文件中的令牌。请妥善保管令牌。保存并重启 ChatGPT，然后用 /mcp 检查连接。",codex:"在 {t} 中运行一次显示的注册命令。再执行第二条命令加载当前令牌，启动 Codex 并新建会话。",claude:"在 {t} 中打开项目文件夹，运行一次注册命令，保留单引号。然后执行第二条命令加载当前令牌，启动 Claude Code 并新建会话。"})[k].replace('{t}',terminal)
 $('#fullguide').href='/zh-cn/connect/?host='+choice('host')+'#'+({codex:'codex-cli',claude:'claude-code',chat:'chatgpt-desktop'})[k]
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
if(location.hash==='#download'&&document.body.classList.contains('home'))location.replace('/zh-cn/download/')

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
  $('#match').textContent=!search.value?'':count?"找到 "+count+" 篇指南":'没有匹配的指南。请尝试搜索 GPU、MCP 或 Windows。'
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
   guests[0].href=i?'/zh-cn/mac/':'/zh-cn/windows-11-home/#setup'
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
