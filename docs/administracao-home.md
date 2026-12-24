# Administração da home da StoriaForge

Guia de passagem de responsabilidade · 23 de dezembro de 2026 · Base verificada [03890a0](https://github.com/Guibarros2011/storiaforge-web/commit/03890a0)

**Para alterar apenas a home**, edite [public/index.html](../public/index.html), valide o manifesto, confira a prévia da branch e integre a mudança na `main`. O Cloudflare Pages publica a pasta `public/` do projeto `storiaforge-web`. Uma mudança de texto na home dispensa acesso ao painel D’Aurora, ao DNS e aos serviços de cadastro.

**Se houver uma indisponibilidade**, vá direto à [recuperação](#recuperacao). Para abrir um projeto, consulte o [mapa de destinos](#destinos). Para uma atualização comum, siga o [roteiro de publicação](#publicar).

## Antes de assumir

- Verifique o acesso individual ao [GitHub central](https://github.com/Guibarros2011/storiaforge-web), ao Cloudflare Pages da StoriaForge e aos registros da zona `storiaforge.com` se houver trabalho de domínio. Solicite ao responsável somente as permissões necessárias. Mantenha autenticação multifator e recuperação da conta sob controle da organização.
- Registre em local privado quem aprova conteúdo e produção, quem responde por DNS e integrações, onde ficam os backups e como acionar essas pessoas. Confira se consegue recuperar a última versão. Credenciais, dados de leitores e material editorial inédito ficam fora deste repositório público.
- Compare a `main` remota com o commit implantado em cada projeto relevante no Pages. Registre ID, endereço, data e configuração da implantação anterior. Confira os vínculos de domínio, funções e variáveis por nome, sem copiar valores secretos.
- O [mapa inicial](mapa.md) e a [transição](transicao.md) são registros históricos. [sites.json](../sites.json) orienta o publicador. O campo `source` pode conter uma referência de importação. Consulte o Pages para saber qual versão atende o público hoje.

## Onde editar a home

HTML, estilos e scripts estão no mesmo arquivo. O site funciona sem compilação. Busque os seletores abaixo no editor.

| Área | Referência | O que preservar |
|---|---|---|
| Navegação | `nav`, `.nav-links` | Links internos, acesso por toque e teclado e retorno a Projetos |
| Abertura | `#hero`, `#heroFilm`, `#heroSound` | Vídeo [na pasta de recursos](../public/assets/), início silencioso e comando de som |
| Frases | `.carousel-phrase`, `.carousel-dot` | Um indicador por frase, valores de `data-dot` em sequência a partir de zero e troca automática |
| Apresentação | `#cerebro`, `.hemi-link` | Caminhos para universos, obras e serviços |
| Vitrine | `#projetos`, `.project-card` | Oito cartões na base de referência. Mantenha títulos, imagens, contraste, destino e IDs já compartilhados |
| Identidade e contato | `#missao`, `footer` | Texto aprovado, contato, créditos e links externos |

Ao trocar o endereço de uma obra, procure o endereço antigo em toda a home, inclusive abertura, cartões e rodapé. Confira também os links que voltam para [Projetos](https://www.storiaforge.com/#projetos). A classe `reveal` depende de JavaScript para exibir o conteúdo ao rolar a página. Se um cartão ficar invisível, confira o console e o `IntersectionObserver`. Revise as regras de largura e altura em `@media` antes de mudar o CSS global.

<a id="destinos"></a>
## Mapa de destinos

O portal usa [www.storiaforge.com](https://www.storiaforge.com/). Cada projeto tem um subdomínio direto, sem outro `www`. Uma seção permanece sob o projeto, como [Caleb / Natal](https://caleb.storiaforge.com/natal/). Os caminhos na coluna de edição são relativos à raiz do repositório.

| Destino | Fonte para edição | Projeto Cloudflare Pages |
|---|---|---|
| [Portal](https://www.storiaforge.com/) | `public/index.html`, `public/assets/`, `public/_redirects` | `storiaforge-web` |
| [aco](https://aco.storiaforge.com/) | `projetos/aco/public` | `storiaforge-cap1` |
| [admin](https://admin.storiaforge.com/) | `servicos/admin/public` | `daurora` |
| [akvon](https://akvon.storiaforge.com/) | `projetos/akvon/public` | `cruzadadosoceanoscap1` |
| [ateliers](https://ateliers.storiaforge.com/) | `public/ateliers + public/atelierliterario` | `storiaforge-ateliers` |
| [boanova](https://boanova.storiaforge.com/) | `public/boa-nova` | `storiaforge-boanova` |
| [bvl](https://bvl.storiaforge.com/) | `projetos/bvl/public` | `storiaforge-bvl` |
| [caleb](https://caleb.storiaforge.com/) | `public/caleb` | `storiaforge-caleb` |
| [cordel](https://cordel.storiaforge.com/) | `projetos/cordel/public` | `cordeldanatureza` |
| [edmundpuzzle](https://edmundpuzzle.storiaforge.com/) | `projetos/edmundpuzzle/public` | `storiaforge-edmundpuzzle` |
| [entrevista](https://entrevista.storiaforge.com/) | `servicos/entrevista/public` | `daurora-luminavio` |
| [forge](https://forge.storiaforge.com/) | `servicos/forge/public` | `storiaforge-forge` |
| [pedrorocha](https://pedrorocha.storiaforge.com/) | `projetos/pedrorocha/public` | `storiaforge-pedrorocha` |
| [viacrucis](https://viacrucis.storiaforge.com/) | `public/via-crucis` | `storiaforge-viacrucis` |
### Uma história, dois caminhos

[Akvon](https://akvon.storiaforge.com/) apresenta o universo. [Akvon / ACO](https://akvon.storiaforge.com/aco) redireciona com HTTP 301 para [A Cruzada dos Oceanos](https://aco.storiaforge.com/). A obra oferece o caminho de volta ao mundo. A página de ACO concentra a inscrição em `/subscribe`, com nome, e-mail e WhatsApp opcional. Preserve a [função](../projetos/aco/functions/subscribe.js), a integração Brevo, o acesso antigo por `#receber` e os PDFs nos dois domínios. A antiga versão de formulário embutido foi substituída.

Para adicionar outra história, publique e valide a obra primeiro. Depois inclua o artigo no mundo, o retorno na obra e as regras de endereço curto seguindo [o exemplo de Akvon](../projetos/akvon/public/_redirects). Teste com e sem barra, arquivos e âncoras. Evite criar duas cópias independentes da história.

### Ateliers e leitura

O [Arquiteto de Ideias](../ateliers/README.md) coordena os ofícios. O Olhar representa a orientação e a revisão humanas. Cada pack pode produzir uma entrega independente ou alimentar outro Atelier. Confira o estado de cada pack antes de anunciá-lo na home.

- [Escritor](https://ateliers.storiaforge.com/escritor/) vem de `public/atelierliterario/`. [Cineasta](https://ateliers.storiaforge.com/cineasta/) vem de `public/ateliers/ateliercinema/`. Preserve o nome do ZIP divulgado.
- [Figurinhas 2026](https://ateliers.storiaforge.com/escritor/figurinhas2026/) abre em leitura contínua. O Caderno é opcional. Preserve os IDs, a proteção contra spoilers e a separação entre notas do autor, registros técnicos e interpretação editorial. A referência de dezembro tem 26 cenas, 52 versões e 14 notas, na etapa 5, Detalhamento. Verifique o estado editorial antes de marcar uma decisão como concluída.
- Teste a [entrada antiga](https://www.storiaforge.com/atelierliterario/figurinhas2026/) com progresso salvo e com `#caderno-8`. O navegador guarda o progresso por origem. A página antiga lê a posição local e encaminha o leitor. Um redirecionamento genérico no servidor eliminaria essa etapa.
- As [regras do portal](../public/_redirects) cobrem 27 variantes de endereços anteriores. Preserve as URLs diretas de mídia. Ao mudar um caminho, teste a variante simples, a barra final e `index.html`, inclusive o destino final.

<a id="publicar"></a>
## Roteiro de publicação

### 1. Preparar uma alteração

Use Git, Python 3.11+, Node.js 22+, curl e Playwright. Os exemplos usam PowerShell. Em uma máquina nova, comece com os dois primeiros comandos. Em uma cópia existente, abra a raiz e comece por `git status`. Se houver alterações locais, identifique seu responsável e preserve-as antes de trocar de branch.

```powershell
git clone https://github.com/Guibarros2011/storiaforge-web.git
Set-Location storiaforge-web
git status -sb
git switch main
git pull --ff-only origin main
git switch -c manutencao/home-vitrine
npm.cmd install --no-save --package-lock=false playwright
npx.cmd playwright install chromium
```

Escolha um nome de branch novo para cada trabalho. Os testes de ACO e dos mundos usam Google Chrome instalado. Para os outros testes, defina `$env:CHROME='1'` se preferir esse navegador ao Chromium instalado pelo Playwright.

### 2. Testar a edição

```powershell
git diff -- public/index.html
python scripts/auditar.py
python -B tests/servicos.py
node tests/responsivo.cjs
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

O manifesto acusa qualquer alteração em arquivos publicados. Se a única diferença for a edição pretendida, atualize-o com `python scripts/auditar.py --atualizar`, revise `git diff -- docs/arquivos.sha256` e rode a auditoria novamente. Corrija links quebrados antes de avançar. Com o servidor aberto, visite [a home local](http://127.0.0.1:8000/) e execute em outro terminal na raiz do projeto.

```powershell
node tests/site.cjs
node tests/caderno.cjs
node tests/aco.cjs
```

O servidor simples não executa regras do Pages nem funções. O teste de ACO simula erro, nova tentativa e sucesso sem cadastrar leitores. A entrega de e-mail exige homologação separada com destinatário autorizado.

### 3. Conferir a prévia e integrar

Exemplo para uma edição apenas no HTML da home e seu manifesto. Acrescente explicitamente os recursos alterados, se houver.

```powershell
git add public/index.html docs/arquivos.sha256
git diff --cached --check
git diff --cached --stat
git commit -m "Atualiza a vitrine da home"
git push -u origin HEAD
```

Abra a prévia do commit no Pages. Confira se a URL pertence à branch certa. Substitua o valor abaixo pela URL real, sem barra final.

```powershell
$previa = 'https://ID-DA-PREVIA.storiaforge-web.pages.dev'
python scripts/comparar.py public $previa
node tests/site.cjs "$previa/"
```

Os links da prévia podem levar a subdomínios de produção. Evite inscrições e gravações reais. Revise o diff completo e integre pela solicitação de alteração no GitHub após aprovação. Acompanhe o commit resultante na produção do Pages. Até a ativação, o domínio pode continuar exibindo a versão anterior.

### 4. Publicar uma unidade separada

Se a alteração afetar apenas a home, pule esta etapa. Para Caleb, Boa Nova, Via Crucis e Ateliers, editar a fonte compartilhada também exige publicar a respectiva unidade. O [preparador](../scripts/preparar.py) ajusta os caminhos na saída. Edite a fonte, nunca a cópia gerada. O [publicador](../scripts/publicar.py) requer Wrangler autenticado e árvore limpa.

```powershell
wrangler.cmd whoami
python -B scripts/preparar.py caleb .work/ensaio-caleb-01
python -B scripts/publicar.py caleb
```

Escolha uma pasta nova a cada ensaio. Verifique a prévia isolada antes de integrar. Depois da integração, confira a implantação anterior e publique somente a unidade revisada a partir da `main` sincronizada.

```powershell
git switch main
git pull --ff-only origin main
git status -sb
python -B scripts/publicar.py caleb --producao
```

Para cadastrar um subdomínio novo, confira se o nome está livre, registre o estado do DNS e mapeie a unidade em [sites.json](../sites.json). Revise o preparador e os testes. Configure o projeto no Pages, a origem de publicação e o domínio personalizado. Confira o registro DNS indicado pelo painel, a ativação do certificado e a resposta HTTPS antes de divulgar o link. Preserve registros existentes de e-mail e de outros serviços.

### 5. Aceite em produção

```powershell
python scripts/comparar.py public https://www.storiaforge.com
node tests/mundos.cjs https://akvon.storiaforge.com https://aco.storiaforge.com
node tests/caderno.cjs https://ateliers.storiaforge.com/escritor/figurinhas2026/
curl.exe -IL https://www.storiaforge.com/caleb/natal/
curl.exe -IL https://akvon.storiaforge.com/aco
```

- Confira a home em janela privada e em sessão já utilizada. Percorra menu, frases, som, vídeo, cartões, rodapé e retorno à vitrine. Teste por teclado e toque, com zoom e após girar a tela.
- Verifique 320×568, 390×844, 568×320, 844×390, 768×1024, 1024×768 e 1440×900. A página deve caber na largura. Tabelas extensas podem rolar dentro de sua região. Confira botões acessíveis com o teclado virtual aberto.
- Verifique HTTPS, ausência de ciclos, destino e conteúdo corretos, download e abertura das mídias. Um HTTP 200 por si só pode corresponder à página errada.
- Referência de 23/12/2026 na base 03890a0 — 231 verificações locais de largura em 33 páginas, nove páginas ao vivo em sete dimensões, 27 rotas antigas e 147 comparações no portal. O manifesto local também inclui o arquivo de regras. Esses números são históricos. O teste de largura não comprova funcionamento de login, entrega de e-mail, legibilidade ou ausência de sobreposição.

<a id="recuperacao"></a>
## Recuperação e diagnóstico

| Sintoma | Primeira conferência |
|---|---|
| Home antiga depois do envio | Compare branch, commit ativo no Pages, pasta publicada e domínio. Confira em janela privada antes de alterar cache ou DNS |
| Portal atualizado e obra antiga | Confira a publicação independente da unidade e se o Git de origem voltou a publicar |
| Caminho errado ou ciclo | Inspecione a cadeia com `curl.exe -IL`, as regras do portal e as do destino. Verifique também scripts no navegador |
| Inscrição falha | Confira a função, o vínculo Brevo e os logs sem expor dados. Teste com dados fictícios em ambiente isolado |
| Falha após rotação da tela | Reproduza na menor altura, verifique navegação fixa, grades, tabelas e largura mínima dos campos |

1. Interrompa novas publicações da unidade afetada. Registre horário, URL, sintoma, commit e implantação atual.
2. No projeto correto do Pages, restaure a última implantação de **produção validada** registrada antes da mudança. O identificador da migração inicial é histórico. Uma reversão de arquivos não recupera configuração DNS, segredos ou dados externos. Revise esses itens separadamente se foram alterados.
3. Confira no domínio público a rota afetada e os fluxos vizinhos. Corrija a origem no Git em branch, com revisão, para que a próxima publicação preserve a recuperação. Evite restaurar o repositório inteiro ou apagar histórico.
4. Registre o resultado, a causa e as ações pendentes. Atualize este guia quando mudar o processo.

## Pendências que o próximo responsável deve conhecer

Consulte o [registro de arquivamento e as exceções do GitHub Pages](transicao.md#arquivo). Para novos projetos, prefira a main central e o publicador por unidade. O formulário de onboarding SFBS ainda segue o modelo antigo de repositório separado.

- **Admin D’Aurora** — publicação central bloqueada. A versão antiga requer rotação da credencial exposta, segredo no servidor, revisão das permissões e homologação de login, rotas, Notion, imagens e R2. As correções locais de largura do Admin ainda dependem dessa migração.
- **Entrevista e ACO** — verificar vínculos Git antigos antes de novos envios. Validar IA e e-mail na Entrevista e a inscrição de ponta a ponta em ACO antes de desativar integrações antigas.
- **Edmund Puzzle, Forge e Pedro Rocha** — a publicação automática anterior foi desativada. Akvon e Cordel já tinham publicação manual. Preserve os históricos e os projetos Pages que atendem domínios ativos.
- **BVL** — o subdomínio encaminha ao cadastro Firebase. O backend e seus dados continuam externos. O ajuste local da página de contingência não modifica o aplicativo externo.

## Registro para cada passagem de turno

Copie o modelo para o registro operacional da equipe. Oculte dados sensíveis em registros públicos.

```text
Data, horário e fuso —
Responsável e aprovação —
Objetivo, URLs e unidades afetadas —
Commit anterior e implantação recuperável por unidade —
Branch, revisão e commit integrado —
Prévias e testes executados —
Implantações ativas e resultado no domínio —
Configurações externas alteradas e plano de retorno —
Pendências, próximo responsável e prazo —
```
