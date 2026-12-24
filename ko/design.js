const $=s=>document.querySelector(s)
const menu=$('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',$('#nav').classList.toggle('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu.click();menu.focus()}})
for(const btn of document.querySelectorAll('.copy'))btn.onclick=async()=>{
 const pre=btn.parentElement.nextElementSibling,old=btn.textContent
 try{await navigator.clipboard.writeText(pre.textContent);btn.textContent='복사됨'}catch{const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);btn.textContent='텍스트 선택됨'}
 setTimeout(()=>btn.textContent=old,1800)
}
const agent={codex:'Codex CLI',claude:'Claude Code',chat:'ChatGPT 데스크톱'}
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
  next.textContent=['VM 만들기 →','에이전트 연결 →','컴퓨터 사용 테스트 →',''][i]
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
 apple.textContent=mac?'macOS':'macOS(Mac 필요)'
 if(!mac&&choice('guest')==='macos')$('#my-guest').value='windows'
 const guest=choice('guest')
 const os={windows:'Windows 11',ubuntu:'Ubuntu',macos:'macOS'}[guest]
 $('#selection').textContent=[mac?'Mac':'Windows 11',os+' VM',a].join(' · ')
 const editor={windows:'메모장',ubuntu:'텍스트 편집기',macos:'텍스트 편집기'}[guest]
 for(const el of document.querySelectorAll('#instructions [data-guest]'))el.hidden=el.dataset.guest!==guest
 for(const el of document.querySelectorAll('#instructions [data-host-only]'))el.hidden=el.dataset.hostOnly!==choice('host')
 $('#create-vm').textContent=""+os+" VM 만들기"
 $('#guest-gpu').textContent=guest==='macos'?'':mac?'가능한 경우 App Sandbox Metal GPU를 선택하세요.':'공유할 GPU를 선택합니다.'
 $('#guest-editor').textContent=editor
 $('#prompt-editor').textContent=editor
 const terminal=mac?'Terminal':'PowerShell'
 $('#getzip').textContent=""+(mac?'Mac':'Windows')+"용 App Sandbox 다운로드"
 $('#getzip').href=mac?'/ko/download/#mac-arm64':'/ko/download/#win-x64'
 $('#packageinfo').textContent=mac?'macOS 27 이상용 Apple Silicon ZIP 파일을 다운로드하고 압축을 풉니다.':'Intel 또는 AMD는 x64, Windows on Arm은 Arm64를 선택하세요. ZIP 파일의 압축을 풉니다.'
 $('#hostinfo').innerHTML=mac?'압축을 푼 폴더에서 <b>AppSandbox</b>를 엽니다.':'<b>AppSandbox.exe</b>를 마우스 오른쪽 버튼으로 클릭하고 <b>관리자 권한으로 실행</b>을 선택합니다. 안내에 따라 가상 머신 플랫폼을 켜고 필요한 경우 PC를 다시 시작한 후 App Sandbox를 다시 엽니다.'
 $('#connectheading').textContent=""+a+" 연결"
 $('#agentname').textContent=a
 $('#clientdetails').textContent=({chat:"Settings → MCP servers → Add server에서 Streamable HTTP를 선택합니다. 이름은 appsandbox로 지정하고 App Sandbox에 표시된 URL을 입력합니다. Authorization에는 Bearer, 공백 한 칸, 로컬 연결 파일의 토큰을 차례로 입력합니다. 토큰을 공유하지 마세요. 저장 후 ChatGPT를 다시 시작하고 /mcp로 확인하세요.",codex:"{t}에서 표시된 등록 명령을 한 번 실행합니다. 두 번째 명령을 실행해 현재 토큰을 불러오고 Codex를 실행한 후 새 세션을 시작하세요.",claude:"{t}에서 프로젝트 폴더를 열고 작은따옴표를 유지한 채 등록 명령을 한 번 실행합니다. 두 번째 명령을 실행해 현재 토큰을 불러오고 Claude Code를 실행한 후 새 세션을 시작하세요."})[k].replace('{t}',terminal)
 $('#fullguide').href='/ko/connect/?host='+choice('host')+'#'+({codex:'codex-cli',claude:'claude-code',chat:'chatgpt-desktop'})[k]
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
if(location.hash==='#download'&&document.body.classList.contains('home'))location.replace('/ko/download/')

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
  $('#match').textContent=!search.value?'':count?"가이드 "+count+"개":'일치하는 가이드가 없습니다. GPU, MCP 또는 Windows로 검색해 보세요.'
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
   guests[0].href=i?'/ko/mac/':'/ko/windows-11-home/#setup'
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
