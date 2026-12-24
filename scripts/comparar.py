from pathlib import Path
from urllib.parse import quote
from concurrent.futures import ThreadPoolExecutor
import subprocess,sys,hashlib,time
root=Path(sys.argv[1])
domain=sys.argv[2].rstrip('/')
rules={a:(b,c) for a,b,c in (l.split() for l in (root/'_redirects').read_text().splitlines() if l.strip() and not l.startswith('#'))}
def check(p):
 path=p.relative_to(root).as_posix()
 url=domain+'/'+quote(path.removesuffix('index.html'))
 for i in range(3):
  rule=rules.get('/'+path.removesuffix('index.html'))
  if rule:
   result=subprocess.run(['curl','-sS','-o',__import__('os').devnull,'-w','%{http_code} %{redirect_url}','--max-time','25',url],capture_output=True,text=True)
   if result.stdout==rule[1]+' '+rule[0]:return True
   time.sleep(1)
   continue
  r=subprocess.run(['curl','-fsSL','--max-time','50','--compressed',url],capture_output=True)
  if r.returncode==0 and r.stdout==p.read_bytes():return True
  time.sleep(1)
 print('Divergência',path,len(r.stdout),p.stat().st_size,r.stderr[:100],flush=True)
 return False
with ThreadPoolExecutor(6) as pool:
 results=list(pool.map(check,[p for p in root.rglob('*') if p.is_file() and p.name!="_redirects"]))
print(domain,sum(results),'/',len(results))
sys.exit(not all(results))
