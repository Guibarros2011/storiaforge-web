from pathlib import Path
from urllib.parse import quote
from concurrent.futures import ThreadPoolExecutor
import subprocess,sys,hashlib,time
root=Path(sys.argv[1])
domain=sys.argv[2].rstrip('/')
def check(p):
 path=p.relative_to(root).as_posix()
 url=domain+'/'+quote(path.removesuffix('index.html'))
 for i in range(3):
  r=subprocess.run(['curl','-fsSL','--max-time','50','--compressed',url],capture_output=True)
  if r.returncode==0 and r.stdout==p.read_bytes():return True
  time.sleep(1)
 print('Divergência',path,len(r.stdout),p.stat().st_size,r.stderr[:100],flush=True)
 return False
with ThreadPoolExecutor(6) as pool:
 results=list(pool.map(check,[p for p in root.rglob('*') if p.is_file()]))
print(domain,sum(results),'/',len(results))
sys.exit(not all(results))
