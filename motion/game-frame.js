(()=>{
 const stage=document.querySelector('.game-stage')
 const frame=stage.querySelector('iframe')
 function fallback(){
  stage.classList.remove('ready')
  if(stage.querySelector('img'))return
  const image=new Image()
  image.alt='App Sandbox virtual machines and their graphics adapters'
  image.src='/media/app-sandbox-list.png'
  stage.prepend(image)
 }
 window.addEventListener('message',event=>{
  if(event.source!==frame.contentWindow||event.origin!==location.origin)return
  if(event.data==='game-ready'){
   stage.classList.add('ready')
   stage.querySelector('img')?.remove()
  }
  if(event.data==='game-failed')fallback()
 })
 frame.addEventListener('error',fallback)
 frame.src='/motion/game/?v=5'
})()
