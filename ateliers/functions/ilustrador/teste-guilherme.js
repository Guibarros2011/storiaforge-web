const headers = {
  'Content-Type':'text/html; charset=utf-8',
  'Cache-Control':'private, no-store',
  'X-Robots-Tag':'noindex, nofollow, noarchive',
  'Referrer-Policy':'no-referrer',
  'Content-Security-Policy':"default-src 'none'; style-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"
}
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function page(content,status=200){
  return new Response(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Teste Guilherme · StoriaForge</title><link rel="stylesheet" href="/escritor/atelier.css"><header><div class="wrap row"><a class="brand" href="/">Storia<i>Forge</i></a><a href="/ilustrador/">Atelier do Ilustrador</a></div></header><main class="wrap paper"><small>Figurinhas 2026　 /　 Acesso reservado</small><h2>Teste Guilherme</h2>${content}</main></html>`,{status,headers})
}
function login(error=false){
  return page(`${error?'<p role="alert">Senha incorreta. Tente novamente.</p>':''}<form method="post"><label>Senha <input name="senha" type="password" autocomplete="current-password" required maxlength="128"></label> <button class="btn">Entrar</button></form><p><a href="/ilustrador/caderno/?obra=figurinhas#obra">Começar um teste independente →</a></p>`,error?403:200)
}
export async function onRequest({request,env}){
  if(request.method==='GET'||request.method==='HEAD')return login()
  if(request.method!=='POST'||!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return page('',405)
  if(!env.TESTE_GUILHERME_SENHA)return page('<p>Acesso indisponível.</p>',503)
  const password=(await request.formData()).get('senha')
  if(!password||password!==env.TESTE_GUILHERME_SENHA)return login(true)
  const result=env.TESTE_GUILHERME_RESULTADO
  const body=result?result.split(/\r?\n/).map(line=>'<p>'+escape(line)+'</p>').join(''):'<p>O teste ainda não tem um resultado publicado.</p>'
  return page(body+'<a class="btn" href="/ilustrador/caderno/?obra=figurinhas#obra" target="_blank" rel="noopener">Abrir a obra em branco →</a><p>Salve o caderno em JSON. O arquivo permanece com você até a publicação do resultado.</p><a href="/ilustrador/teste-guilherme">Sair</a>')
}
