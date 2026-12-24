(()=>{
 const key='appsandbox.lang', lang=document.documentElement.lang
 const choices={'zh-cn':'zh-cn','zh-tw':'zh-tw',ja:'ja',ko:'ko',en:''}
 const current=choices[lang.toLowerCase()]
 function preferred(langs){
  for(const tag of langs){
   const l=tag.toLowerCase(), code=l.split('-')[0]
   if(code==='zh')return /-hant\b/.test(l)||(!/-hans\b/.test(l)&&/-(tw|hk|mo)\b/.test(l))?'zh-tw':'zh-cn'
   if(Object.hasOwn(choices,code))return choices[code]
  }
  return ''
 }
 const url=new URL(location.href)
 const explicit=url.searchParams.get('lang')?.toLowerCase()
 let saved
 try{saved=localStorage.getItem(key)}catch{}
 if(Object.hasOwn(choices,explicit)){
  try{localStorage.setItem(key,explicit)}catch{}
  url.searchParams.delete('lang')
  history.replaceState(history.state,'',url)
 }else if(current===''&&window.top===window.self&&document.documentElement.dataset.route){
  const target=Object.hasOwn(choices,saved)?choices[saved]:preferred(navigator.languages||[navigator.language])
  if(target){url.pathname='/'+target+document.documentElement.dataset.route;location.replace(url.href);return}
 }
 addEventListener('DOMContentLoaded',()=>{
  const menu=document.querySelector('.locales')
  if(!menu)return
  function refresh(){
   for(const a of menu.querySelectorAll('a')){
    a.search=location.search
    a.hash=location.hash
    if(a.lang==='en'){const u=new URL(a.href);u.searchParams.set('lang','en');a.href=u.href}
   }
  }
  refresh()
  menu.addEventListener('toggle',()=>{if(menu.open)refresh()})
  menu.addEventListener('click',e=>{
   const link=e.target.closest('a')
   if(!link)return
   try{localStorage.setItem(key,link.lang.toLowerCase())}catch{}
  })
  document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
 })
})()
