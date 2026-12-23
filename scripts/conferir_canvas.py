from pathlib import Path
import json,re,html,hashlib
import sys
src=Path(sys.argv[1]).read_bytes()
assert hashlib.sha256(src).hexdigest()=='95083fb498f33140533a20f87d18f43f98713337a78e21d0ed8e7ea551ac10f0'
data=[json.loads(html.unescape(re.sub('<[^>]+>','',x))) for x in re.findall('<pre[^>]*>(.*?)</pre>',src.decode(),re.S)]
work,log=data[-2:]
notes,rules,scenes=[work[k] for k in ('notas_do_autor','diretrizes_de_estilo','rascunho_cenas')]

from difflib import SequenceMatcher
base=Path(__file__).resolve().parents[1]/'public'
book=base/'atelierliterario/figurinhas2026'
def diff(a,b):
 split=lambda t:re.findall(r'\s+|\w+|[^\s\w]',t)
 x,y=split(a),split(b)
 out=[]
 for op,i,j,k,l in SequenceMatcher(None,x,y,autojunk=False).get_opcodes():
  if op=='equal':out.append(''.join(x[i:j]))
  else:out.append([''.join(x[i:j]),''.join(y[k:l])])
 for side,raw in enumerate([a,b]):
  assert ''.join(e if isinstance(e,str) else e[side] for e in out)==raw
 return out
def aligned(a,b):
 x,y=a.split('\n\n'),b.split('\n\n')
 out=[]
 for op,i,j,k,l in SequenceMatcher(None,x,y,autojunk=False).get_opcodes():
  if op=='equal':out.extend([[p] for p in x[i:j]])
  else:out.append(diff('\n\n'.join(x[i:j]),'\n\n'.join(y[k:l])))
 for side,raw in enumerate([a,b]):
  assert '\n\n'.join(v for row in out if (v:=''.join(e if isinstance(e,str) else e[side] for e in row)))==raw
 return out
# IDs de notas por ordem no documento. Intervalos referem-se à produção do lote.
refs=[[1],[],[1],[25],[1],list(range(1,5)),[5,6,7],list(range(8,17)),[25],[24],[21],[24],[26],[]]
editorial={1:[24,26],2:[8],3:[2],9:[8],10:[1],14:[8,21,25]}
assert len(scenes)==26 and len(notes)==len(refs)==14 and len(log)==11 and len(rules)==7
page=book/'index.html'
s=page.read_text(encoding='utf8').replace('\r\n','\n')
articles=re.findall(r'<article .*?</article>',s,re.S)
assert len(articles)==26
items=[]
for n,c in enumerate(scenes,1):
 a,b=c['etapas']
 assert (n,3,4)==(c['cena'],a['etapa'],b['etapa'])
 prose='\n\n'.join(html.unescape(p or '---') for p in re.findall(r'<p>(.*?)</p>|<hr>',articles[n-1],re.S))
 assert prose==b['texto'],n
 links=[]
 for i,note in enumerate(notes,1):
  if note['capitulo']==n:kind='Capítulo indicado no documento'
  elif n in refs[i-1]:kind='Referência no texto da nota'
  elif n in editorial.get(i,[]):kind='Relação proposta pela edição'
  else:continue
  links.append([i,kind])
 obs=[a['observacoes'],b['observacoes']]
 items.append(dict(title=c['titulo'],obs=obs,rows=aligned(a['texto'],b['texto']),links=links))
payload=dict(items=items,notes=notes,rules=rules,log=log,steps=data[2]['etapas'])
expected=('window.canvasFigurinhas='+json.dumps(payload,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')+';\n')

assert expected==(book/'registros.js').read_text(encoding='utf8')
print('52 versões e vínculos verificados')
