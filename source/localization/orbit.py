from common import *
def table(l):
 i={'zh-CN':1,'zh-TW':1,'ja':2,'ko':3}[l]
 table={}
 for row in P('orbit').read_text().splitlines():
  v=row.split('|');table[v[0]]=tw(v[i]) if l=='zh-TW' else v[i]
 if l=='zh-TW':table.update({'Recycle Bin':'資源回收筒','Task View':'工作檢視','Export':'匯出','Search':'搜尋','File':'檔案','Material, mesh and camera verified.':'材質、網格和攝影機均已驗證。','Gamepad':'遊戲控制器'})
 return table
def source(l,t):
 folder=l.lower()
 r=table(l)
 def patch(s,subset):
  for key in sorted(subset,key=len,reverse=True):s=s.replace(key,r[key])
  return s
 name='source/orbit-studio/'
 mod=(src/(name+'module.js.in')).read_text()
 for fn in ['body.html','style.css','main.js']:
  s=(src/(name+fn)).read_text()
  if fn=='body.html':
   s=patch(s,list(r)[:29]).replace(r["Orbit"]+" Studio","Orbit Studio")
  if fn=='main.js':
   s=s.replace('" faces"','" '+r['faces']+'"').replace('Perspective · ',r['Perspective']+' · ').replace('✓ Subdivision','✓ '+r['Subdivision'])
   s=s.replace('$("#material-name").textContent = id.replace("material-", "");','$("#material-name").dataset.key = id.slice(9); $("#material-name").textContent = '+json.dumps({a.lower():r[a] for a in ['Coral','Blue','Mint']},ensure_ascii=False)+'[id.slice(9)];')
  if fn=='style.css':s+='\n.heading,.tabs,.object,.field{letter-spacing:normal} .tabs,.object{white-space:nowrap} .tabs{gap:5px;justify-content:space-between} .tabs>*{font-size:10px}'
  mod=mod.replace('/* '+fn+' */',json.dumps(s,ensure_ascii=False))
 mod=mod.replace('<html><head>', '<html lang="'+l+'"><head>')
 save('motion/design-build.'+folder+'.js',mod)
 for n in ['desktops','mac-desktop','local-clocks']:
  s=(src/('motion/'+n+'.js')).read_text()
  if n=='mac-desktop':
   u=s.index('const menus =');v=s.index('function menu(')
   s=s[:u]+patch(s[u:v],['File','Edit','View','Go','Window','Help'])+s[v:]
  elif n=='desktops':s=patch(s,['Task View','Recycle Bin']).replace('>Search<','>'+r['Search']+'<')
  elif n=='local-clocks':s=s.replace('DateString()',f'DateString("{l}")').replace('undefined, {',f'"{l}", {{')
  save('motion/'+n+'.'+folder+'.js',s)
 n='gaming/playtest/'
 html=(src/(n+'index.html')).read_text()
 html=patch(html,list(r)[list(r).index('Game testing with App Sandbox'):]).replace('lang="en"','lang="'+l+'"').replace('src="run.js"','src="run.'+folder+'.js"')
 save(n+folder+'.html',html)
 s=(src/(n+'run.js')).read_text()
 for k in ['Below the map','Clear the courtyard','Clear the bridge','Collect the key','Approach the gate','Unlock the gate','Cross the threshold','Gate cleared']:s=s.replace(k,t[k])
 s=patch(s,['Courtyard','Lava bridge','Gatehouse','Left click','W + Mouse'])
 save(n+'run.'+folder+'.js',s)
def routeassets(s,l):
 for name in ['mac-desktop','app-documents','desktops','design-build','local-clocks']:
  s=s.replace(name+'.js',name+'.'+l.lower()+'.js')
 return s
def fixtext(s,l):
 r=table(l)
 for k in list(r)[list(r).index('What the agent is doing:'):list(r).index('Game testing with App Sandbox')]:s=s.replace(k,r[k])
 s=s.replace("get('#material-name').textContent==='coral'","get('#material-name').dataset.key==='coral'")
 return s
