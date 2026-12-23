;(()=>{
 const root=document.querySelector('.connect')
 const panels=[...root.querySelectorAll('.client')]
 const links=[...root.querySelectorAll('.client-nav a')]
 const platforms=root.querySelector('.os')
 const fallback=/Mac|iPhone|iPad/.test(navigator.userAgentData?.platform||navigator.platform)?'mac':'win'
 function update(){
  const mode=new URLSearchParams(location.search).get('host')
  const host=mode==='win'||mode==='mac'?mode:fallback
  const client=panels.find(p=>'#'+p.id===location.hash)||panels[0]
  for(const panel of panels)panel.hidden=panel!==client
  for(const link of links){
   if(link.hash==='#'+client.id)link.setAttribute('aria-current','page')
   else link.removeAttribute('aria-current')
  }
  platforms.hidden=false
  for(const button of platforms.children)button.setAttribute('aria-pressed',String(button.dataset.host===host))
  for(const el of root.querySelectorAll('[data-os]'))el.hidden=el.dataset.os!==host
 }
 platforms.addEventListener('click',event=>{
  const button=event.target.closest('button')
  if(!button)return
  const url=new URL(location.href)
  url.searchParams.set('host',button.dataset.host)
  history.replaceState(null,'',url)
  update()
 })
 root.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]')
  if(!link||!panels.some(p=>'#'+p.id===link.hash)||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
  event.preventDefault()
  if(location.hash!==link.hash)history.pushState(null,'',link.hash)
  update()
  if(!link.closest('.client-nav')){
   const selected=root.querySelector('.client:not([hidden]) h2')
   selected.tabIndex=-1
   selected.focus({preventScroll:true})
   platforms.scrollIntoView({block:'start'})
  }
 })
 window.addEventListener('hashchange',update)
 window.addEventListener('popstate',update)
 update()
})()
