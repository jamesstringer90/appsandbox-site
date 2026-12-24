from common import *
from scripts import edit
from orbit import routeassets
from jacontext import refine
from regional import korean
from urllib.parse import urlsplit
from bs4 import Tag
origin='https://appsandbox.io'
def route(p):return '/'+p.removesuffix('index.html')
def prefix(lang):return '' if lang=='en' else '/'+lang.lower()
def url(l,p):return origin+prefix(l)+route(p)
def loclink(s,l):
 path=urlsplit(s)
 if s.startswith('/') and path.path in [route(p) for p in pages]:return prefix(l)+s
 return s
def selector(l,p,t):
 short={'en':'EN','ja':'日本語','ko':'한국어','zh-CN':'简中','zh-TW':'繁中'}[l]
 links=''.join('<a href="'+prefix(k)+route(p)+'" lang="'+k+'" hreflang="'+k+'"'+(' aria-current="true"' if k==l else '')+'>'+label+'</a>' for k,label in langs.items())
 return BeautifulSoup('<details class="locales"><summary aria-label="'+t.get('@lang','Language')+'"><svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M3 9h18M3 15h18"/></svg><span>'+short+'</span></summary><div class="languages">'+links+'</div></details>','html.parser').details
def page(l,p,t):
 f=l.lower()
 d=dom(p)
 d.html['lang']=l
 if not p.startswith('404'):d.html['data-route']=route(p)
 def local(s):
  if s.startswith(origin+'/media/') and l!='en':
   for fn in ('app-sandbox-computer-use.jpg','gpu-sharing.png'):
    if s.endswith(fn):return origin+prefix(l)+'/media/'+fn
  if s.startswith(origin+'/'):return origin+loclink(s[len(origin):],l)
  return s
 def schema(o):
  if isinstance(o,list):return [schema(e) for e in o]
  if isinstance(o,dict):
   return {k:(l if k=='inLanguage' else t.get(v,v) if k in ['name','description','headline','caption'] and isinstance(v,str) else schema(v)) for k,v in o.items()}
  if isinstance(o,str):return local(o)
  return o
 if l!='en':
  for n,k,s in list(keys(d,p)):
   if not s or n.name=='script':continue
   i=bank.get(s,0)
   if 1336<=i<=1412 or (p.startswith('license') and i in [74,373,821]):continue
   v=t.get(s,s)
   if l!='ko' and s in ('.',',',':','?','!') and not n.find_parent('pre') and not p.startswith('license'):v={'.':'。',',':'、' if l=='ja' else '，',':':'：','?':'？','!':'！'}[s]
   if i==1445:v={'zh-CN':'Windows、手柄、MCP','zh-TW':'Windows、GPU、MCP','ko':'Windows, 게임패드, MCP','ja':'Windows、GPU、MCP'}[l]
   if i==161 and k:v={'zh':'主菜单' if l=='zh-CN' else '主選單','ja':'メインメニュー','ko':'기본 메뉴'}[files[l]]
   if i==79 and not k and n.parent.name not in ('b','strong','code'):v={'zh':'打开' if l=='zh-CN' else '開啟','ja':'','ko':'먼저'}[files[l]]
   if i==35 and not k and n.parent.name=='p' and l in ['ja','ko']:v='' if l=='ja' else '먼저'
   if l=='ko':
    v={('upgrade',47):'를 열고 다음을 선택합니다.',('connect',573):'로 지정합니다. 다음으로',('api',562):'다음으로',('connect',373):'이며 위치는'}.get((p.split('/')[0],i),v)
   if l.startswith('zh') and p.startswith('connect') and i==373:v='，该项位于' if l=='zh-CN' else '，該項位於'
   if l=='ja' and p.startswith('connect') and i==561:v='Settings'
   if l=='ja' and not k:v=refine(n,p,i,v)
   if not k and p.startswith('api'):
    prev=n.previous_sibling.get_text(strip=True) if n.previous_sibling else ''
    if l=='ko' and i==629 and n.parent.name=='p':v='먼저'
    if l.startswith('zh'):
     if i==751 and prev in ('1','vm_id','template_id','pty: true'):v='至' if prev=='1' else ('传给' if l=='zh-CN' else '傳給')
     if i==562:v='，后续字符须匹配' if l=='zh-CN' else '，後續字元須符合'
     if i==52:v='，查看' if l=='zh-CN' else '，檢視'
     if i==981 and prev.startswith('{'):v='，请将其放在' if l=='zh-CN' else '，請將其放在'
   if l=='ko' and not k:v=korean(n,p,i,v)
   if k:n[k]=v
   elif v!=s:
    z=str(n).replace(s,v)
    if l!='ko' and re.match(r'^\s+[、，。？！：）]',z):z=z.lstrip()
    if l=='ko' and re.match(r'^\s+(을|를|이|가|은|는|와|과|의|에|에서|로|으로)(?:\s|[.])',z):z=z.lstrip()
    if l=='ko' and v.startswith('.'):z=z.lstrip()
    if l.startswith('zh') and p in ('gaming/index.html','computer-use/index.html') and not n.find_parent('pre'):
     if n.previous_sibling and n.previous_sibling.name and re.search('[一-鿿]$',n.previous_sibling.get_text(strip=True)) and re.match(r'^\s+[一-鿿]',z):z=z.lstrip()
     if n.parent.get('class')==['guest-names'] and s==',':z='、'
     if i==244:z=' 和 '
    n.replace_with(z)
  for a in d.select('a[href]'):a['href']=loclink(a['href'],l)
  for tag in d.find_all('script',src=False):
   if tag.string and 'followClientLink' in tag.string:tag.string=tag.string.replace("'/connect/'","'/"+f+"/connect/'")
  for tag in d.select('script[src]'):
   u=tag['src'];tag['src']=routeassets(u,l)
   if u.startswith('/design.js'):tag['src']=prefix(l)+'/design.js'
   for table in ['play','game-frame','studio-frame']:
    if u.startswith('/motion/'+table+'.js'):tag['src']='/motion/'+table+'.'+f+'.js'
  for frame in d.select('iframe[src="/desktop/"]'):frame['src']='/desktop/'+f+'.html'
  for b in d.select('pre'):
   if b.text.startswith('Use App Sandbox MCP to list my VMs'):b.string=t['@dev']
   elif b.text.startswith('Use the App Sandbox vm_list'):b.string=t['@list']
  if p.startswith('license'):
   note=d.new_tag('p');note.string=t['@legal'];d.select_one('#mit').insert_after(note)
  if p=='index.html':
   if l=='ko':d.select_one('.guide-nav span').string=' (App Sandbox)'
   for e in d.select('.guide-nav button'):
    if l=='ja':
     labels=['インストール','VM を作成','接続','動作確認']
     i=int(e.b.text)-1
     e.span.string=['','', '（AI）',''][i]
     e.b.next_sibling.replace_with(' '+labels[i])
  for a in d.select('img[src="/media/gpu-sharing.png"]'):a['src']=prefix(l)+a['src']
  for a in d.select('.catalog a'):
   a['data-keywords']=a.get('data-keywords','')+' '+a.text
 for n in d.select('script[type="application/ld+json"]'):
  n.string=json.dumps(schema(json.loads(n.string)),ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
 for n in d.select('meta[content^="https://appsandbox.io/"]'):n['content']=local(n['content'])
 for n in d.select('link[rel="canonical"]'):n['href']=url(l,p)
 if not p.startswith('404'):
  for code in [*langs,'x-default']:d.head.append(d.new_tag('link',rel='alternate',hreflang=code,href=url(code if code in langs else 'en',p)))
  for code in langs:
   d.head.append(d.new_tag('meta',attrs={'property':'og:locale' if code==l else 'og:locale:alternate','content':{'en':'en_US','zh-CN':'zh_CN','zh-TW':'zh_TW','ja':'ja_JP','ko':'ko_KR'}[code]}))
 d.head.append(d.new_tag('link',rel='stylesheet',href='/language.css'))
 d.head.title.insert_before(d.new_tag('script',src='/language.js'))
 d.select_one('.actions').insert(0,selector(l,p,t))
 save((prefix(l)+'/'+p).lstrip('/'),str(d))
if __name__=='__main__':
 base()
 for a in ['language.js','language.css']:save(a,P(a).read_text())
 for l in langs:
  print('Building',l,flush=True)
  t=load(l)
  if l!='en':edit(l,t)
  for p in pages:page(l,p,t)
  save((prefix(l)+'/404.html').lstrip('/'),(out/(prefix(l)+'/404/index.html').lstrip('/')).read_text())
 save('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+url(l,p)+'</loc></url>\n' for p in pages[:-1] for l in langs)+'</urlset>\n')
 save('robots.txt',(src/'robots.txt').read_text())

 from lxml.html import fromstring
 more=[]
 for l in files:
  title=langs[l];f=l.lower()
  guides=[]
  for p in pages[:-1]:
   d=fromstring((out/f/p).read_text())
   desc=d.xpath('//meta[@name="description"]/@content')[0]
   label=d.findtext('.//title').split(' | ')[0]
   guides.append(f'- [{label}]({url(l,p)}) — {desc}')
  save(f+'/llms.txt','# App Sandbox · '+title+'\n\n> '+load(l)[byid[159]]+'\n\n'+'\n'.join(guides)+'\n')
  more.append(f'- [{title}]({origin}/{f}/llms.txt)')
 save('llms.txt',(src/'llms.txt').read_text().replace('[Use ChatGPT Skydive in a Windows VM](https://appsandbox.io/computer-use/#paths)','[Use ChatGPT Skydive in a VM](https://appsandbox.io/computer-use/#skydive)')+'\n## Languages\n\n'+'\n'.join(more)+'\n')
 from favicons import add_icons
 add_icons(out, src)
