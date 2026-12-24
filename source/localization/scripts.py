from common import *
import orbit,importlib
def js(s):return json.dumps(s,ensure_ascii=False)
def edit(lang,t):
 folder=lang.lower()
 orbit.source(lang,t)
 appcode=(src/'motion/app-documents.js').read_text()
 if P('appui.py').exists() and hasattr(importlib.import_module('appui'),'localize'):appcode=importlib.import_module('appui').localize(appcode,lang)
 save('motion/app-documents.'+folder+'.js',appcode)
 extra='<style>.prompt span:empty:before{content:'+js(t['Ask Codex to do anything'])+'!important}.prompt span{overflow-wrap:anywhere;font-family:Consolas,monospace;line-height:1.35}</style>' 
 # Preserve script selectors and state transitions. Translate only the UI strings.
 raw=lambda p:(src/p).read_text()
 def sub(s,keys):
  for k in keys:
   if k.startswith('@') or not t.get(k):continue
   s=s.replace("'"+k+"'","'"+t[k].replace("'","\\'")+"'")
  return s
 def phrase(s,start,end):
  for k in sorted([x.split('|')[0] for x in P('runtime').read_text().splitlines()[start-1:end]],key=len,reverse=True):
   if not k.startswith('@') and k not in ('Complete','Ready'):s=s.replace(k,t[k].replace("'","\\'"))
  return s
 a=raw('design.js')
 a=a.replace("'Create '+(guest==='ubuntu'?'an ':'a ')+os+' VM'",js(t['@create']).replace('{os}','"+os+"'))
 a=a.replace("'Connect '+a",js(t['@connect']).replace('{a}','"+a+"'))
 a=a.replace("'Download App Sandbox for '+(mac?'Mac':'Windows')",js(t['@download']).replace('{os}','"+(mac?\'Mac\':\'Windows\')+"'))
 a=a.replace("count+' matching '+(count==1?'guide':'guides')",js(t['@matches']).replace('{n}','"+count+"'))
 a=re.sub(r"(?m)^ (.*?'#clientdetails'\).textContent=).*$",lambda m:' '+m[1]+'({'+','.join(k+':'+js(t['@'+k]) for k in ['chat','codex','claude'])+"})[k].replace('{t}',terminal)",a)
 a=a.replace("GPU when available. '","GPU when available.'").replace("want to share. '","want to share.'")
 a=sub(a,[s.split('|')[0] for s in P('runtime').read_text().splitlines()[:26]])
 for route in ['/download/','/mac/','/windows-11-home/','/connect/']:a=a.replace("'"+route,"'/"+folder+route)
 save(folder+'/design.js',a)
 def path(f):return f'motion/{f}.{folder}.js'
 for n in ['play','swarm','studio-frame','game-frame']:
  b=raw('motion/'+n+'.js')
  if n in ('play','swarm'):
   b=re.sub("await ask\\('Build my Rust.*?,5450\\);",lambda m:"await ask("+js(t['@orbit'])+".replace('{p}',platforms),5450);",b)
   b=sub(b,['Ready','Complete']);b=phrase(b,27,63)
   b=b.replace("'Agent '","'"+{'zh-CN':'智能体','zh-TW':'代理程式','ja':'エージェント','ko':'에이전트'}[lang]+" '")
   b=b.replace('• Working','• '+t['Working']).replace('Building native Rust binaries',t['Building native Rust binaries'])
   b=b.replace("'  └ Online · SSH ready'","'  └ "+t['Online · SSH ready']+"'")
   b=b.replace("const columns = term.cols;","const columns = Math.floor(term.cols/2);")
  if n=='studio-frame':
   b=b.replace('/pulse/?','/pulse/'+folder+'.html?').replace("'play.js?v=22'","'play."+folder+".js?v=22'")
   b=re.sub("fallback.alt='.*?'",lambda m:'fallback.alt='+js(t[byid[160]]),b)
  if n=='game-frame':
   b=b.replace('/game/?','/game/'+folder+'.html?')
   b=re.sub("image.alt='.*?'",lambda m:'image.alt='+js(t[byid[165]]),b)
  save(path(n),orbit.routeassets(orbit.fixtext(b,lang),lang))
 for n in ['game','pulse']:
  fn='motion/'+n+'/scene.js'
  b=raw(fn)
  if n=='pulse':
   b=re.sub(r"const prompt='Use App Sandbox MCP.*?';",lambda m:'const prompt='+js(t['@pulse'])+';',b)
   # Wrap by display width, keeping ASCII words intact and typing in sync.
   u=b.index(" const rows=[''];",b.index('function terminal('))
   v=b.index(' const log=[',u)
   b=b[:u]+""" const rows=[''];
 for(const word of prompt.match(/[A-Za-z0-9.]+|./gu)){
  const last=rows.length-1;
  if(ctx.measureText(rows[last]+word).width>1187)rows.push(word);
  else rows[last]+=word;
 }
"""+b[v:]
   u=b.index('  const trailingSpace=')
   v=b.index(' const entries=log',u)
   b=b[:u]+"""  lines.push(row.slice(0,remaining));
  if(remaining<=row.length)break;
  remaining-=row.length;
 }
"""+b[v:]
   u=b.index(' const log=[',b.index('function terminal('))
   v=b.index('if(done&&t%',u)
   b=b[:u]+phrase(b[u:v],67,99)+b[v:]
   b=b.replace('ctx.fillText(str,x,y)','ctx.fillText(str,x,y,Math.max(1,1428-x))')
  else:
   b=re.sub("prompt='Use the App Sandbox MCP.*?'",lambda m:'prompt='+js(t['@game']),b)
   b=re.sub(r"let r=\[\];while\(text.length>71\).*", """let r=[],width=0,line='';
   for(const ch of text){const w=ch.charCodeAt(0)>255?2:1;if(width+w>70){r.push(line);line='  ';width=2}line+=ch;width+=w}text=line""",b)
   u=b.index('function terminal(t){')
   v=b.index('function physicalMouse')
   part=b[u:v]
   part=phrase(part,101,162)
   for k in ['Opening Swarm Manager','Working','esc to interrupt','✓ Done']:
    part=part.replace(k,t[k])
   part=part.replace("Xbox input",{'zh-CN':'Xbox 输入','zh-TW':'Xbox 輸入','ja':'Xbox 入力','ko':'Xbox 입력'}[lang]).replace("MCP · input",{'zh-CN':'MCP · 输入','zh-TW':'MCP · 輸入','ja':'MCP · 入力','ko':'MCP · 입력'}[lang])
   part=part.replace("Found '+failed.filter(Boolean).length+' issues in all.","⚠ '+failed.filter(Boolean).length+'").replace("Fixed '+fixed+' of 3 issues.","✓ '+fixed+'/3")
   b=b[:u]+part+b[v:]
  if n=='game':
   b=b.replace('>Search<','>'+orbit.table(lang)['Search']+'<').replace('Recycle Bin',orbit.table(lang)['Recycle Bin']).replace('Task View',orbit.table(lang)['Task View'])
  module=n+'ui'
  if P(module+'.py').exists() and hasattr(importlib.import_module(module),'localize'):b=importlib.import_module(module).localize(b,lang)
  save(path(n+'/scene'),b)
  html=raw('motion/'+n+'/index.html').replace('lang="en"','lang="'+lang+'"').replace('src="scene.js','src="scene.'+folder+'.js')
  html=html.replace('Background playtesting in a Windows VM',t['@gametitle'])
  for k in ['WebGL gaming desk with a Windows VM on the left and Godot, Discord and YouTube on the right','App Sandbox VM list and Swarm Manager','Codex terminal','App Sandbox · Computer use with Swarm Manager','Three AI agents working on a headphone launch in App Sandbox']:html=html.replace(k,t[k])
  save('motion/'+n+'/'+folder+'.html',orbit.routeassets(html,lang).replace('</head>',extra+'</head>'))
 d=dom('desktop/index.html')
 d.html['lang']=lang
 for node,k,s in list(keys(d,'desktop/index.html')):
  if t.get(s):
   if k:node[k]=t[s]
   else:node.replace_with(str(node).replace(s,t[s]))
 d.select_one('script[src*="/motion/swarm.js"]')['src']='/'+path('swarm')
 save('desktop/'+folder+'.html',orbit.routeassets(str(d),lang).replace('</head>',extra+'</head>'))
if __name__=='__main__':
 for l in files:edit(l,load(l))
