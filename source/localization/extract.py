from bs4 import BeautifulSoup, NavigableString,Comment
from pathlib import Path as P
import re,json
src=P('../english-source')
pages=['index.html']+[x+'index.html' for x in re.findall('https://appsandbox.io/([^<]+)',(src/'sitemap.xml').read_text())]+['404/index.html']
def dom(p):return BeautifulSoup((src/p).read_text(),'html5lib')
def keys(d,p):
 for n in d.find_all(string=True):
  if isinstance(n,Comment) or n.parent.name in ['script','style','code','[document]','svg'] or (n.find_parent('pre') and p.split('/')[0] in ('api','developers','connect','license')):continue
  if n.find_parent('svg'):continue
  yield n,None,str(n).strip()
 for n in d.find_all(True):
  for k in ['alt','aria-label','placeholder','title']+(['content'] if (n.get('name') or n.get('property')) in ('description','og:title','og:description','og:image:alt','twitter:image:alt') else []):
   if n.get(k):yield n,k,n[k].strip()
 for n in d.select('script[type="application/ld+json"]'):
  obj=json.loads(n.string)
  for k in ('name','description','headline'):
   if k in obj:yield n,k,obj[k].strip()
if __name__=='__main__':
 bank={}
 for p in pages:
  first=len(bank)
  for n,k,s in keys(dom(p),p):
   if re.search('[a-zA-Z]',s) and len(s)<970:bank.setdefault(s,len(bank)+1)
  print(p,first+1,len(bank))
 P('strings.json').write_text(json.dumps(bank,ensure_ascii=False,indent=1))
 P('english').write_text(''.join(f"{i} {' '.join(s.split())}\n" for s,i in bank.items()))
