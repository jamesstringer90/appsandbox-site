// The iframe stays transparent to input. Observe only mouse movement on
// its containing figure so touch, wheel and trackpad scrolling stay native.
function heroMotion(){
 const stage=window.frameElement?.closest('.stage-3d')
 if(!stage)return ()=>[0,0]
 const page=stage.ownerDocument.defaultView
 const reduced=page.matchMedia('(prefers-reduced-motion: reduce)')
 let x=0,y=0,tx=0,ty=0,previous=0,scrollUntil=0
 const center=()=>{tx=ty=0}
 const reset=()=>{center();x=y=previous=0}
 const scroll=()=>{center();scrollUntil=performance.now()+140}
 const move=e=>{
  if(e.pointerType!=='mouse'||e.buttons||reduced.matches||performance.now()<scrollUntil)return
  const rect=stage.getBoundingClientRect()
  if(!rect.width||!rect.height)return
  const unit=t=>Math.max(-1,Math.min(1,t*2-1))
  tx=unit((e.clientX-rect.left)/rect.width)
  ty=-unit((e.clientY-rect.top)/rect.height)
 }
 const handlers=[[stage,'pointermove',move],[stage,'pointerleave',center],
  [stage,'pointercancel',center],[page,'scroll',scroll],[page,'blur',center],
  [document,'visibilitychange',reset],[reduced,'change',reset]]
 for(const [el,event,fn] of handlers)el.addEventListener(event,fn,{passive:true})
 window.addEventListener('pagehide',e=>{
  reset()
  if(!e.persisted)for(const [el,event,fn] of handlers)el.removeEventListener(event,fn)
 })
 return now=>{
  const dt=previous?Math.min(80,now-previous):0
  previous=now
  const amount=1-Math.exp(-dt/135)
  const ease=(v,target)=>Math.abs(v-target)<.001?target:v+(target-v)*amount
  x=ease(x,tx);y=ease(y,ty)
  return [x,y]
 }
}
