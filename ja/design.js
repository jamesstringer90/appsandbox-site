const $=s=>document.querySelector(s)
const menu=$('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',$('#nav').classList.toggle('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu.click();menu.focus()}})
for(const btn of document.querySelectorAll('.copy'))btn.onclick=async()=>{
 const pre=btn.parentElement.nextElementSibling,old=btn.textContent
 try{await navigator.clipboard.writeText(pre.textContent);btn.textContent='コピーしました'}catch{const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);btn.textContent='テキストを選択しました'}
 setTimeout(()=>btn.textContent=old,1800)
}
const agent={codex:'Codex CLI',claude:'Claude Code',chat:'ChatGPT デスクトップ版'}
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
  next.textContent=['VM を作成 →','エージェントを接続 →','PC 操作を試す →',''][i]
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
 apple.textContent=mac?'macOS':'macOS（Mac が必要）'
 if(!mac&&choice('guest')==='macos')$('#my-guest').value='windows'
 const guest=choice('guest')
 const os={windows:'Windows 11',ubuntu:'Ubuntu',macos:'macOS'}[guest]
 $('#selection').textContent=[mac?'Mac':'Windows 11',os+' VM',a].join(' · ')
 const editor={windows:'メモ帳',ubuntu:'テキストエディター',macos:'テキストエディット'}[guest]
 for(const el of document.querySelectorAll('#instructions [data-guest]'))el.hidden=el.dataset.guest!==guest
 for(const el of document.querySelectorAll('#instructions [data-host-only]'))el.hidden=el.dataset.hostOnly!==choice('host')
 $('#create-vm').textContent=""+os+" の VM を作成"
 $('#guest-gpu').textContent=guest==='macos'?'':mac?'選択できる場合は App Sandbox Metal GPU を選びます。':'共有する GPU を選びます。'
 $('#guest-editor').textContent=editor
 $('#prompt-editor').textContent=editor
 const terminal=mac?'Terminal':'PowerShell'
 $('#getzip').textContent=""+(mac?'Mac':'Windows')+" 版 App Sandbox をダウンロード"
 $('#getzip').href=mac?'/ja/download/#mac-arm64':'/ja/download/#win-x64'
 $('#packageinfo').textContent=mac?'macOS 27 以降用の Apple シリコン版 ZIP をダウンロードして展開します。':'Intel または AMD なら x64、Windows on Arm なら Arm64 を選び、ZIP を展開します。'
 $('#hostinfo').innerHTML=mac?'展開したフォルダから <b>AppSandbox</b> を開きます。':'<b>AppSandbox.exe</b> を右クリックし、<b>管理者として実行</b>を選びます。案内が表示されたら「仮想マシン プラットフォーム」を有効にします。必要に応じて再起動し、App Sandbox を開き直します。'
 $('#connectheading').textContent=""+a+" を接続"
 $('#agentname').textContent=a
 $('#clientdetails').textContent=({chat:"Settings → MCP servers → Add server で Streamable HTTP を選択します。名前は appsandbox とし、App Sandbox に表示された URL を入力します。Authorization には Bearer、半角スペース、ローカル接続ファイルのトークンを順に入力します。トークンは非公開にしてください。保存して ChatGPT を再起動し、/mcp で確認します。",codex:"{t} で表示された登録コマンドを一度実行します。次のコマンドで現在のトークンを読み込んで Codex を起動し、新しいセッションを開始します。",claude:"{t} でプロジェクトフォルダを開き、引用符（'）を残したまま登録コマンドを一度実行します。次のコマンドで現在のトークンを読み込んで Claude Code を起動し、新しいセッションを開始します。"})[k].replace('{t}',terminal)
 $('#fullguide').href='/ja/connect/?host='+choice('host')+'#'+({codex:'codex-cli',claude:'claude-code',chat:'chatgpt-desktop'})[k]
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
if(location.hash==='#download'&&document.body.classList.contains('home'))location.replace('/ja/download/')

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
  $('#match').textContent=!search.value?'':count?"ガイド "+count+" 件":'一致するガイドがありません。GPU、MCP、Windows などをお試しください。'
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
   guests[0].href=i?'/ja/mac/':'/ja/windows-11-home/#setup'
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
