(()=>{
const el=id=>document.getElementById(id)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const date=s=>s.split('-').reverse().join('/')
const num=n=>String(n).padStart(2,'0')
const fold=(title,body,cls='')=>`<details class="${cls}"><summary>${title}</summary><div class="inside">${body}</div></details>`
const commentary=[
'A enumeração acompanha os olhos de Antônio. Em que momento você percebe que ele mede a distância?',
'A luz e a pausa passam a sugerir a disposição da personagem. Experimente ler a frase sem explicar o gesto.',
'Uma palavra ocupa o lugar de uma comparação inteira. O diálogo ganha tempo para a próxima interrupção.',
'Observe quanto podemos inferir sobre Werleiros apenas pelo modo como ele recebe uma pergunta.',
'A porta que abre e fecha marca a chegada. Quanto da espera se ouve na frase que vem depois?',
'Uma explicação social dá lugar a uma resposta curta. Repare em quem decide encerrar o assunto.',
'O ponto final separa o gesto da percepção de Antônio. Em que instante o menino entende o que viu?',
'O suspiro de Luís vem antes da fala de Enzo. O intervalo entre os dois já prepara a graça.',
'A abertura do notebook e a aparição do mapa agora ocupam tempos distintos. Onde seu olhar para?',
'A frase sobre a escrita ficou mais curta. Que diferença há entre entender e guardar?',
'Acompanhe a troca entre observar alguém pensando e nomear a concentração que o gesto revela.',
'Uma palavra muda o quanto sabemos sobre o contato. Compare essa informação com o que Antônio conhece.',
'Leia as ações do trio em voz alta. Quanto tempo sobra para um personagem reagir ao outro?',
'A atenção à tarefa de Conceição pode carregar uma pergunta inteira. Em qual gesto você a reconhece?',
'Compare o percurso antes e depois dos cortes. Quais sentidos da rotina o leitor consegue reconstruir sozinho?',
'Uma justificativa deixa de acompanhar o movimento. O que o passo revela por conta própria?',
'Quanto sabemos sobre a tensão do personagem ao vê-lo guardar a raquete? Teste as duas durações.',
'Uma intervenção pequena muda a velocidade de leitura. O que acontece com a atenção dada ao documento?',
'Acompanhe a mudança de tom do trio. Em que palavra a brincadeira começa a perder espaço?',
'As frases se comprimem à medida que aumenta a pressão. Leia um parágrafo em cada versão sem tomar fôlego extra.',
'A revisão do corpo e a decisão sobre a voz são momentos diferentes. Compare a expressão de Antônio com o que ainda se ouve no fim.',
'O que os olhos conseguem dizer antes de qualquer fala? Repare onde a frase deixa de interpretar a expressão.',
'A retirada de uma explicação dá ao leitor espaço para reconhecer a decisão. Em que momento ela fica clara?',
'Compare a temperatura, a luz e o chão com a abertura. Repetir a imagem muda o que sabemos sobre a espera.',
'Uma pequena redução na fala do grupo altera o tempo da resposta. O humor sobrevive à mudança?',
'As duas versões coincidem. Manter a cadência também é uma escolha. Volte à primeira cena e escute os passos.'
]
let loading
window.openNotebook=n=>{
 const book=el('book')
 book.innerHTML='<p role="status">Abrindo o caderno…</p>'
 if(!loading)loading=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='registros.js';script.onload=resolve;script.onerror=reject;document.head.append(script)
 })
 loading.then(()=>{if(!book.hidden&&+el('list').value===n)render(n,window.canvasFigurinhas)})
 .catch(()=>{loading=null;book.innerHTML='<p>Não foi possível abrir os registros. Recarregue a página ou volte a Ler a obra.</p>'})
}
function render(n,{items,notes,rules,log,steps}){
 const c=items[n-1],book=el('book'),changed=row=>row.some(Array.isArray)
 const count=c.rows.filter(changed).length
 const note=(i,label='')=>{
  const a=notes[i-1]
  return `<div class="annotation" data-note="${i}"><small>Nota do autor · ${num(i)} · ${date(a.data)}</small><p>${esc(a.nota)}</p><i>${label|| (a.capitulo?'Capítulo '+a.capitulo:'Sem capítulo indicado')}</i></div>`
 }
 const linked=c.links.map(([i,kind])=>note(i,kind)).join('')||'<p>Nenhuma nota específica foi associada a esta cena. Os registros de revisão estão disponíveis abaixo.</p>'
 const actual=c.obs.join(' ')
 const guide=rules.map(r=>fold(esc(r.titulo),`<small>${r.id} · ${r.aplicacao}</small><p>${esc(r.descricao)}</p>`,actual.includes(r.id)?'cited':'')).join('')
 const timeline=steps.map(s=>`<li ${s.numero===5?'aria-current="step"':''}><small>${num(s.numero)} · ${s.numero<5?'Concluída':s.numero===5?'Em andamento':'Por iniciar'}</small><h4>${esc(s.nome)}</h4>${esc(s.descricao)}</li>`).join('')
 const journal=log.map(s=>fold(date(s.data)+' · '+esc(s.sessao),'<p>'+esc(s.descricao)+'</p><ul>'+s.decisoes.map(d=>'<li>'+esc(d)+'</li>').join('')+'</ul>','session')).join('')
 const stamp='<small>Leitura editorial</small>'
 const decisions=`<div class="states">${stamp}<p><b>Aplicado · Cena 24.</b> O ambiente da abertura reaparece na revisão. A intervenção consta na nota 10 e no registro da etapa 4.</p><p><b>Confirmado, ainda fora do texto · Cena 21.</b> A nota 11 confirma a opção pelo silêncio. As duas versões disponíveis ainda trazem as vozes internas.</p><p><b>Integração pendente · Antes das cenas 24 e 26.</b> As notas 12 e 13 propõem duas cenas. A numeração e a incorporação ao esboço seguem em aberto.</p><p><b>Princípios a preservar.</b> A nota 14 registra três critérios para a próxima revisão. O diário ainda prevê revisões de estrutura e personagem.</p></div>`
 const process=fold('Decisões aplicadas e pendentes',decisions)+fold('14 notas do autor',notes.map((_,i)=>note(i+1)).join(''))+fold('Diário das sessões · 11 registros','<small>Processo colaborativo · Em ordem de registro</small>'+journal)
 const update={
  1:'A primeira nota descreve uma intenção inicial. A sessão de 16 de maio registra a redefinição da troca. Leia os nomes das personagens à luz dessas datas.',
  8:'A nota 14 pede que a pista da cor continue reconhecível. Trata-se de um critério para a revisão em andamento.',
  21:'A opção pelo silêncio foi confirmada em 22 de novembro. O fim das duas versões ainda inclui as vozes. A prosa dessa decisão não consta na revisão disponível.',
  24:'O espelhamento da abertura já aparece na revisão. A nova cena prevista antes desta ainda aguarda numeração e integração.',
  25:'A nota 04 registra uma dúvida de maio. Em junho, a nota 09 já descreve o desfecho escrito. A sequência das datas muda a leitura das duas notas.',
  26:'A cena ficou intacta na etapa 4. A nota 13 prevê um encontro antes dela. Essa inserção ainda não foi integrada.'
 }[n]
 const margin=`<aside>${stamp}<h3>O Olhar</h3><p>${commentary[n-1]}</p>${update?`<div class="annotation"><small>Situação · Leitura editorial</small><p>${update}</p></div>`:''}
 ${fold('O quarto pilar','<p>No Canvas, a análise do texto e o julgamento do autor trabalham juntos. A IA pode apontar uma repetição ou sugerir outra frase. Cabe ao autor decidir o que a obra ganha ao mudar ou conservar o trecho.</p><p>As perguntas desta margem são da edição. As notas reproduzem o campo de notas do autor, sem atribuir a ele as observações técnicas ou as palavras da edição.</p>')}
 ${fold('Notas ligadas à cena · '+c.links.length,linked,'localnotes')}
 ${fold('Registros da colaboração',c.obs.map((x,i)=>'<small>Registro técnico · Etapa '+(i+3)+'</small><p>'+esc(x)+'</p>').join(''),'technical')}
 ${fold('Sete diretrizes de estilo','<p>As sete orientaram a revisão. O traço na margem indica as citadas por código nos registros desta cena.</p>'+guide)}
 </aside>`
 book.innerHTML=`<div class="headline"><small>Figurinhas 2026　 /　 Cena ${num(n)} de 26</small><h2>Caderno de Criação</h2><p>Etapa 5 de 6 · <b>Detalhamento em andamento</b> · 22 de novembro de 2026</p></div>
 <div class="canvas">${fold('As seis etapas do Canvas','<ol class="steps">'+timeline+'</ol>')}</div>
 <div class="leaf"><small>Folha ${num(n)}</small><h3>${esc(c.title)}</h3>
 <p>Os bastidores podem revelar acontecimentos de outras cenas. Abra esta folha quando quiser conhecer as escolhas por trás do texto.</p>
 <button id="reveal" aria-expanded="false" aria-controls="workshop">Abrir bastidores com spoilers</button>
 <div id="workshop" hidden><div class="spread"><section class="versions">
 <h3>Entre duas versões</h3><p>Compare a primeira prosa registrada, da etapa 3, com a revisão da etapa 4. A segunda é a versão disponível em Ler a obra.</p>
 <div class="choices" role="group" aria-label="Exibição dos textos"><button>Comparar</button><button>Primeira</button><button>Revisada</button></div>
 <label id="filter"><input type="checkbox" ${count?'checked':'disabled'}> Só trechos alterados</label>
 <p class="legend">${count?'<del>Saiu</del> da primeira versão · <ins>Entrou</ins> na revisão':'A cena foi mantida integralmente. Os dois textos são idênticos.'}</p>
 <div id="pairs"></div></section>${margin}</div></div></div>
 <section class="archive"><small>Arquivo da obra</small><h3>O percurso de Ângelo e da IA</h3><p>As notas e o diário acompanham toda a novela, inclusive o desfecho. Os planos de cada sessão refletem o que se sabia naquela data.</p>${fold('Consultar o arquivo com spoilers',process,'fullLog')}</section>
 <nav class="row footnav">${n>1?'<a href="#caderno-'+(n-1)+'">← Folha anterior</a>':''}<a href="#cena-${n}">Ler a cena ${n}</a>${n<26?'<a href="#caderno-'+(n+1)+'">Próxima folha →</a>':''}</nav>`
 el('reveal').onclick=()=>{
  const w=el('workshop');w.hidden=!w.hidden
  el('reveal').setAttribute('aria-expanded',String(!w.hidden))
  el('reveal').textContent=w.hidden?'Abrir bastidores com spoilers':'Fechar bastidores'
 }
 const buttons=[...book.querySelectorAll('.choices button')],filter=el('filter').querySelector('input')
 let mode=0
 function draw(){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
  el('filter').hidden=!!mode
  const side=(row,i)=>{
   const tag=i?'ins':'del'
   return row.map(part=>typeof part==='string'?esc(part):part[i]?(mode?esc(part[i]):'<'+tag+'>'+esc(part[i])+'</'+tag+'>'):'').join('')
  }
  const rows=c.rows.filter(r=>mode||!filter.checked||changed(r))
  el('pairs').innerHTML=mode?'<div class="whole">'+rows.map(r=>side(r,mode-1)).filter(Boolean).join('\n\n')+'</div>':
  rows.map(r=>'<div class="pair">'+[0,1].map(i=>'<div><small>'+(i?'04 · Revisada':'03 · Primeira')+'</small><div class="piece">'+(side(r,i)||'∅')+'</div></div>').join('')+'</div>').join('')
 }
 buttons.forEach((b,i)=>b.onclick=()=>{mode=i;draw()});filter.onchange=draw;draw()
}
})()

