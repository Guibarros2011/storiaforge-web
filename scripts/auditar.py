"""Audita rotas e integridade sem modificar o site."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, unquote
import sys,hashlib,zipfile,re,json,collections
root=Path(__file__).resolve().parents[1]
site=root/'public'
manifest=root/'docs'/'arquivos.sha256'
paths={p.relative_to(site).as_posix():p for p in sorted(site.rglob('*')) if p.is_file()}
refs=set()

errors=[]
class Page(HTMLParser):
 def handle_starttag(self,name,attrs):
  for k,v in attrs:
   if v and k in ('src','href','poster','data-src','data-film','data-video'):check(v)
def check(value):
 if value.startswith(("/cdn-cgi/","%23")):return
 url=urlsplit(urljoin('https://www.storiaforge.com/'+key,value))
 if url.hostname not in ('www.storiaforge.com','storiaforge.com'):return
 path=unquote(url.path).lstrip('/')
 if path.endswith('/') or not path:path+='index.html'
 elif path+'/index.html' in paths:path+='/index.html'
 refs.add(path)
 if path not in paths:errors.append((key,value))
for key,p in paths.items():
 if p.suffix in ('.html','.css','.js'):
  text=p.read_text(encoding='utf-8-sig')
  if p.suffix=='.html':Page().feed(text)
  for x in re.findall(r'''url\(\s*["']?([^"')\s]+)''',text):check(x)
  if re.search(r'(?:[a-zA-Z]:\\Users\\|file:///|localhost:\d+|127\.0\.0\.1:)',text):errors.append((key,'referência local'))
 if p.suffix=='.pdf':
  b=p.read_bytes()
  if not b.startswith(b'%PDF-') or b'%%EOF' not in b[-2048:]:errors.append((key,'estrutura PDF'))
 if p.suffix=='.zip':
  with zipfile.ZipFile(p) as z:
   if z.testzip():errors.append((key,'ZIP inválido'))
 if p.stat().st_size>25*1024*1024:errors.append((key,'verificar tamanho no Pages'))
entries=[hashlib.sha256(p.read_bytes()).hexdigest()+'  '+key for key,p in paths.items()]
content='\n'.join(entries)+'\n'
if errors:
 print(*errors[:30],sep='\n')
 sys.exit(1)
if '--atualizar' in sys.argv:manifest.write_bytes(content.encode())
if manifest.read_text()!=content:sys.exit('Manifesto divergente. Revise o diff antes de usar --atualizar.')
print(len(paths),'arquivos;',len(refs),'destinos estáticos;',sum(x.endswith('.html') for x in paths),'páginas.')

