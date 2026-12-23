(()=>{
 const workspace=document.getElementById('workspace')
 const frame=document.querySelector('.pulse-view')
 const stage=frame.parentElement
 const picker=document.querySelector('.display-switch')
 const secondary=document.getElementById('second-display')
 const replay=secondary.querySelector('iframe')
 const scripts=new Map()
 function load(name){
  if(!scripts.has(name))scripts.set(name,new Promise((ok,fail)=>{
   const node=document.createElement('script')
   node.src='/motion/'+name
   node.async=false
   node.onload=ok;node.onerror=fail
   document.head.append(node)
  }))
  return scripts.get(name)
 }
 // The two experiences share the same website SVG library.
 window.loadGuestArtwork=()=>load('desktop-art.js?v=14')
 // The interactive dashboard lives in the article. Load its app only as it approaches.
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   observer.unobserve(entry.target)
   if(entry.target===stage)frame.src='/motion/pulse/?v=27'
   else if(entry.target===secondary){
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)replay.src='/motion/pulse/?v=27&display=second'
   }else {
    window.loadGuestArtwork()
    for(const name of ['mac-desktop.js?v=14','desktops.js?v=14','design-build.js?v=20','local-clocks.js?v=14','app-documents.js?v=14','play.js?v=22'])load(name)
   }
  }
 },{rootMargin:'180px 0px'})
 observer.observe(stage)
 observer.observe(workspace)
 observer.observe(secondary)
 function showDisplay(second){
  workspace.hidden=second
  secondary.hidden=!second
  for(const button of picker.children){
   button.setAttribute('aria-pressed',String(button.getAttribute('aria-controls')===(second?secondary:workspace).id))
  }
 }
 picker.hidden=false
 for(const button of picker.children)button.onclick=()=>showDisplay(button.getAttribute('aria-controls')===secondary.id)
 function openInteractive(){
  if(['#swarm','#workspace'].includes(location.hash))showDisplay(false)
 }
 openInteractive()
 window.addEventListener('hashchange',openInteractive)
 document.querySelector('a[href="#swarm"]').addEventListener('click',()=>showDisplay(false))
 window.addEventListener('message',event=>{
  if(event.origin!==location.origin)return
  if(event.source===replay.contentWindow){
   if(event.data==='pulse-ready'||event.data==='pulse-failed')secondary.classList.toggle('ready',event.data==='pulse-ready')
   return
  }
  if(event.source!==frame.contentWindow)return
  if(event.data==='pulse-ready')stage.classList.add('ready')
  if(event.data==='pulse-failed'){
   stage.classList.remove('ready')
   if(!stage.querySelector('img')){
    const fallback=new Image()
    fallback.alt='Three agents work on the same headphones in Swarm Manager on an external monitor beside a MacBook.'
    fallback.src='/motion/pulse/desk.webp'
    stage.prepend(fallback)
   }
  }
 })
})()

;(()=>{
 const link=document.getElementById('client-guide')
 const clients={'#codex-cli':'codex','#claude-code':'claude','#chatgpt-desktop':'desktop','#copilot':'copilot'}
 let guide
 async function open(client){
  try{
   guide??=import('/motion/client-guide.js?v=26').then(({mount})=>mount(document.getElementById('client-panel').attachShadow({mode:'open'})))
   const show=await guide
   show(client)
  }catch{location.assign('/#setup')}
 }
 link.addEventListener('click',e=>{e.preventDefault();open()})
 function fromGuide(){
  if(!clients[location.hash]&&location.hash!=='#client-guide')return
  document.getElementById('connect').scrollIntoView()
  link.focus({preventScroll:true})
  open(clients[location.hash])
 }
 fromGuide()
 window.addEventListener('hashchange',fromGuide)
})()
