from common import *
from urllib.parse import urljoin,urlsplit
import lxml.html as h
from collections import Counter
import concurrent.futures,subprocess,hashlib
def doc(p):
 return h.fromstring(p.read_text())
def rel(p):return str(p.relative_to(out))
pages0={p:doc(src/p) for p in pages}
ds={rel(p):doc(p) for p in out.rglob('*.html') if 'source/' not in rel(p) and not p.name.startswith('qa-')}
issues=[]
paths=0
for l in langs:
 pre=l.lower()+'/' if l!='en' else ''
 for p,en in pages0.items():
  d=ds[pre+p]
  assert d.get('lang')==l
  assert d.xpath('count(//h1)')==en.xpath('count(//h1)')
  assert len(d.xpath('//details[contains(@class,"locales")]//a'))==5
  assert [x.text_content() for x in d.xpath('//code')]==[x.text_content() for x in en.xpath('//code')],p
  assert [x.text_content() for x in d.xpath('//pre') if 'vm_list' not in x.text_content() and 'App Sandbox MCP' not in x.text_content() and p not in ('index.html','computer-use/index.html','gaming/index.html')]==[x.text_content() for x in en.xpath('//pre') if 'vm_list' not in x.text_content() and 'App Sandbox MCP' not in x.text_content() and p not in ('index.html','computer-use/index.html','gaming/index.html')],p
  if p.startswith('license/'):
   assert [x.text_content() for x in en.xpath('//h3[@id]/following-sibling::*[1][self::ul]')]==[x.text_content() for x in d.xpath('//h3[@id]/following-sibling::*[1][self::ul]')],(p,l)
  if p.startswith('404'):continue
  base='https://appsandbox.io/'+pre+p[:-10]
  assert d.xpath('//link[@rel="canonical"]/@href')==[base],(l,p)
  assert len(d.xpath('//link[@hreflang]'))==6
  for node in d.xpath('//script[@type="application/ld+json"]'):
   j=json.loads(node.text)
   assert j['inLanguage']==l and j['url']==base,(l,p,j['url'])
  assert d.xpath('//meta[@property="og:url"]/@content')==[base]
  if l!='en':
   assert d.xpath('//meta[@name="description"]/@content')!=en.xpath('//meta[@name="description"]/@content'),(p,l)
for p,d in ds.items():
 for s in d.xpath('//a/@href|//link/@href|//script/@src|//img/@src|//iframe/@src|//meta[@property="og:image"]/@content|//meta[@name="twitter:image"]/@content'):
  u=urlsplit(urljoin('https://appsandbox.io/'+p,s))
  if u.netloc!='appsandbox.io' or u.scheme!='https':continue
  t=u.path[1:]+('index.html' if u.path.endswith('/') else '')
  paths+=1
  if not (out/t).is_file():issues.append((p,t))
  if t in ds and u.fragment and not ds[t].xpath('//*[@id=$id]',id=u.fragment):issues.append((p,t+'#'+u.fragment))
for f in [x for x in src.rglob('*') if x.is_file() and x.relative_to(src).parts[0] in ['media','styles','motion','assets','licenses','sdk','source']]:
 assert f.read_bytes()==(out/f.relative_to(src)).read_bytes(),f
print('pages',len(pages0)*5,'docs',len(ds),'refs',paths,'issues',len(issues),issues[:12])
def check(f):
 a=subprocess.run(['node','--check',str(f)],capture_output=True)
 return (f,a.stderr[:260]) if a.returncode else ''
scripts=list(out.rglob('*.js'))
with concurrent.futures.ThreadPoolExecutor(5) as ex:
 errs=list(filter(None,ex.map(check,scripts)))
print('JS',len(scripts),errs[:5])
assert not errs and not issues
