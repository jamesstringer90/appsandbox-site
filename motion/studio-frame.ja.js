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
   if(entry.target===stage)frame.src='/motion/pulse/ja.html?v=31'
   else if(entry.target===secondary){
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)replay.src='/motion/pulse/ja.html?v=31&display=second'
   }else {
    window.loadGuestArtwork()
    for(const name of ['mac-desktop.ja.js?v=14','desktops.ja.js?v=14','design-build.ja.js?v=20','local-clocks.ja.js?v=14','app-documents.ja.js?v=14','play.ja.js?v=22'])load(name)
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
    fallback.alt="AI エージェントに専用のデスクトップを。自分のデスクトップはそのまま使えます。MacBook で Codex を実行し、隣の画面に並ぶ 3 つの仮想デスクトップでヘッドホンを設計しています。"
    fallback.src='/motion/pulse/desk.webp'
    stage.prepend(fallback)
   }
  }
 })
})()
