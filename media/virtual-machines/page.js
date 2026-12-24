(()=>{
 const all=sel=>Array.from(document.querySelectorAll(sel))
 const order=['win','linux','mac']
 function front(os) {
   const i=order.indexOf(os)
   all('[data-for]').forEach(el=>el.hidden=el.dataset.for!==os)
   all('.glass').forEach(el=>el.dataset.slot=(order.indexOf(el.dataset.os)-i+3)%3)
   all('.os-pick button').forEach(el=>el.setAttribute('aria-pressed',String(os===el.dataset.os)))
 }
 all('[data-os]').forEach(el=>el.onclick=()=>front(el.dataset.os))
 const hosts=all('[data-host]')
 hosts.forEach(el=>el.onclick=()=>{
   hosts.forEach(h=>{
     h.setAttribute('aria-pressed',String(h===el))
     document.getElementById(h.dataset.host).hidden=h!==el
   })
 })
 const frame=document.querySelector('.transfer-box iframe'),box=frame.parentElement
 function fit(){frame.style.transform='scale('+box.clientWidth/860+')'}
 fit()
 new ResizeObserver(fit).observe(box)
 const replay=document.getElementById('again')
 function animate(){
   const body=frame.contentDocument?.body
   if(!body)return
   body.classList.remove('run')
   void body.offsetWidth
   body.classList.add('run')
 }
 replay.onclick=animate
 const view=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){
     view.disconnect()
     if(frame.contentDocument?.querySelector('.pointer'))animate()
     else frame.addEventListener('load',animate,{once:true})
   }
 },{threshold:.35})
 view.observe(box)
})()
