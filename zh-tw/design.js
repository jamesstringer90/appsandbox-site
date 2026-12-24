const $=s=>document.querySelector(s)
const menu=$('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',$('#nav').classList.toggle('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu.click();menu.focus()}})
for(const btn of document.querySelectorAll('.copy'))btn.onclick=async()=>{
 const pre=btn.parentElement.nextElementSibling,old=btn.textContent
 try{await navigator.clipboard.writeText(pre.textContent);btn.textContent='已複製'}catch{const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);btn.textContent='已選中文字'}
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
  next.textContent=['建立虛擬機器 →','連線代理程式 →','測試電腦操作 →',''][i]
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
 const editor={windows:'記事本',ubuntu:'文字編輯器',macos:'文字編輯'}[guest]
 for(const el of document.querySelectorAll('#instructions [data-guest]'))el.hidden=el.dataset.guest!==guest
 for(const el of document.querySelectorAll('#instructions [data-host-only]'))el.hidden=el.dataset.hostOnly!==choice('host')
 $('#create-vm').textContent="建立 "+os+" 虛擬機器"
 $('#guest-gpu').textContent=guest==='macos'?'':mac?'如果有 App Sandbox Metal GPU，請選擇它。':'選擇要共享的 GPU。'
 $('#guest-editor').textContent=editor
 $('#prompt-editor').textContent=editor
 const terminal=mac?'Terminal':'PowerShell'
 $('#getzip').textContent="下載 "+(mac?'Mac':'Windows')+" 版 App Sandbox"
 $('#getzip').href=mac?'/zh-tw/download/#mac-arm64':'/zh-tw/download/#win-x64'
 $('#packageinfo').textContent=mac?'下載適用於 macOS 27 或更高版本的 Apple 晶片版 ZIP 檔案並解壓。':'Intel 或 AMD 處理器請選擇 x64，Windows on Arm 請選擇 Arm64。下載後解壓 ZIP 檔案。'
 $('#hostinfo').innerHTML=mac?'在解壓後的資料夾中開啟 <b>AppSandbox</b>。':'用滑鼠右鍵按一下 <b>AppSandbox.exe</b>，選擇<b>以管理員身分執行</b>。如果出現提示，請啟用虛擬機器平台。按提示重新啟動電腦後，再次開啟 App Sandbox。'
 $('#connectheading').textContent="連線 "+a+""
 $('#agentname').textContent=a
 $('#clientdetails').textContent=({chat:"在 Settings → MCP servers → Add server 中選擇 Streamable HTTP。名稱填寫 appsandbox，輸入 App Sandbox 中顯示的網址。在 Authorization 中輸入 Bearer、一個空格以及本機連線檔案中的權杖。請妥善保管權杖。儲存並重新啟動 ChatGPT，然後用 /mcp 檢查連線。",codex:"在 {t} 中執行一次顯示的註冊命令。再執行第二條命令載入目前權杖，啟動 Codex 並新建工作階段。",claude:"在 {t} 中開啟專案資料夾，執行一次註冊命令，保留單引號。然後執行第二條命令載入目前權杖，啟動 Claude Code 並新建工作階段。"})[k].replace('{t}',terminal)
 $('#fullguide').href='/zh-tw/connect/?host='+choice('host')+'#'+({codex:'codex-cli',claude:'claude-code',chat:'chatgpt-desktop'})[k]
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
if(location.hash==='#download'&&document.body.classList.contains('home'))location.replace('/zh-tw/download/')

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
  $('#match').textContent=!search.value?'':count?"找到 "+count+" 篇指南":'沒有匹配的指南。請嘗試搜尋 GPU、MCP 或 Windows。'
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
   guests[0].href=i?'/zh-tw/mac/':'/zh-tw/windows-11-home/#setup'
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
