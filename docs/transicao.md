# Transição dos subdomínios · 23/12/2026

Este registro descreve a operação de integração do commit 771ef29. Confira o estado no Cloudflare antes de novas alterações.

## Serviços já publicados

| Projeto | Produção preservada | Estado de publicação |
|---|---|---|
| Edmund Puzzle | 5b2cfe25 | 6 arquivos conferidos. Prévia 849b85a5. Publicação automática do antigo Git desativada |
| Forge | 99d21d00 | 2 arquivos conferidos. Prévia 781cae89. Publicação automática do antigo Git desativada |
| Pedro Rocha | 3805abb3 | 40 arquivos conferidos. Prévia 17f71c5d. Publicação automática do antigo Git desativada |
| Cordel | 4334305f | Já era manual. Preservar os 10 arquivos validados |
| Akvon | 45e43199 | Já era manual. Preservar a página e o PDF |
| ACO | 8edcbe3b | Vínculo de origem preservado até testar a função de inscrição |
| Entrevista | 1971270e | Vínculo de origem preservado até testar funções e integrações |
| Admin | 8dad97b1 | Vínculo de origem preservado. Pendente rotação e homologação da autenticação, rotas e integrações |

O desligamento nos três primeiros projetos afetou apenas o parâmetro production_deployments_enabled do repositório de origem. O valor anterior era true, com produção na main e prévias habilitadas. O site ativo continuou o mesmo depois da operação. Para novas versões, use o [publicador por unidade](servicos.md). Para voltar ao automatismo anterior, primeiro confira se o Git antigo contém todos os arquivos necessários, sobretudo em Pedro Rocha.

## Novos endereços

Em 23/12 os cinco CNAME foram adicionados sem substituir os registros existentes. A verificação HTTPS dos endereços públicos confirmou os 148 arquivos e o redirecionamento do BVL. O portal aponta para os subdomínios e mantém as rotas anteriores por compatibilidade.

Use www.storiaforge.com para o portal. Use projeto.storiaforge.com para cada obra independente e caminhos para suas seções, por exemplo [Natal de Caleb](https://caleb.storiaforge.com/natal/) e [Caderno](https://ateliers.storiaforge.com/escritor/figurinhas2026/#caderno-1). Não acrescente www antes do nome do projeto.

| Nome em storiaforge.com | Destino CNAME | Conteúdo conferido |
|---|---|---|
| viacrucis | storiaforge-viacrucis.pages.dev | 31 arquivos |
| boanova | storiaforge-boanova.pages.dev | 33 arquivos |
| caleb | storiaforge-caleb.pages.dev | 71 arquivos |
| ateliers | storiaforge-ateliers.pages.dev | 13 arquivos e regras de rotas |
| bvl | storiaforge-bvl.pages.dev | Redirecionamento para o cadastro no Firebase |

A retomada da novela usa armazenamento local por origem. Conserve a rota antiga para leitores com marcadores salvos. Os bancos, serviços externos e configurações privadas continuam em seus respectivos ambientes.

## Padrão de endereços

Os cinco domínios foram confirmados como ativos no Cloudflare Pages. Os caminhos literários antigos são mantidos para receber os links de leitores. As páginas de Caleb, Via Crucis, Boa Nova e os índices dos Ateliers são encaminhados por public/_redirects. Os arquivos de mídia e download continuam disponíveis nos caminhos originais. A página antiga da novela encaminha pelo navegador para preservar o fragmento ou retomar a cena salva naquela origem. Sem JavaScript a prosa continua disponível. O BVL continua redirecionando ao cadastro Firebase.

Use https://ateliers.storiaforge.com/escritor/figurinhas2026/ ao testar diretamente o Caderno. Ao mudar os conteúdos do portal usados por subdomínios, prepare e publique também as unidades afetadas conforme o guia.

## Akvon e A Cruzada dos Oceanos

Akvon reúne as histórias do mundo. A rota /aco e suas variantes redirecionam para https://aco.storiaforge.com/ com o formulário integrado a /subscribe. A entrada antiga com #receber leva à inscrição da obra. O PDF continua nos dois endereços anteriores. A versão anterior do mundo está preservada em 0a3bddd.

Para acrescentar uma história, inclua um artigo com link na página do mundo e uma regra em projetos/akvon/public/_redirects para o subdomínio da obra. Na obra, mantenha um link de retorno ao mundo.

## Testes de tela

Na raiz do repositório, com Playwright instalado, execute node tests/responsivo.cjs para medir a largura das páginas em sete tamanhos. A verificação local usa os arquivos do repositório e bloqueia recursos remotos. Não cobre o destino externo do BVL nem telas após autenticação. Execute node tests/aco.cjs para testar o formulário com respostas simuladas e node tests/mundos.cjs https://akvon.storiaforge.com https://aco.storiaforge.com para verificar a navegação pública no Chrome.

<a id="arquivo"></a>
## Arquivo das origens migradas

Em 23/12/2026, após a integração em `Guibarros2011/storiaforge-web`, as três origens abaixo passaram a somente leitura no GitHub. A consulta confirmou uma única branch main em cada uma, sem GitHub Pages próprio nem pendências abertas. A publicação automática de produção a partir dessas origens já estava desativada.

| Origem arquivada | Última revisão | Edição atual na main central | Unidade de publicação |
|---|---|---|---|
| [storiaforge-edmundpuzzle](https://github.com/Guibarros2011/storiaforge-edmundpuzzle) | cbb3ef92 | [projetos/edmundpuzzle](../projetos/edmundpuzzle/) | edmundpuzzle |
| [storiaforge-forge](https://github.com/Guibarros2011/storiaforge-forge) | e33be701 | [servicos/forge](../servicos/forge/) | forge |
| [storiaforge-pedrorocha](https://github.com/Guibarros2011/storiaforge-pedrorocha) | 304308b4 | [projetos/pedrorocha](../projetos/pedrorocha/) | pedrorocha |

Os projetos Cloudflare Pages de nomes semelhantes continuam em produção. Mantenha seus domínios e configurações. Para editar, siga o [manual](administracao-home.md#publicar) usando o nome da unidade no publicador. As branches de integração já incorporadas são referências históricas. Inicie cada novo trabalho a partir da main atualizada.

Para recuperar um arquivo, consulte a revisão arquivada e compare com a versão central antes de incorporar a mudança. Se voltar a ser necessário escrever na origem, um administrador pode desarquivá-la no GitHub. Reativar a publicação automática é uma decisão separada e pode sobrescrever a versão atual.

### Exceções preservadas

As três páginas abaixo ainda responderam com HTTP 200 e têm arquivos próprios. Antes de desativar qualquer uma, inventarie os documentos, os links externos e os formulários, migre o material necessário e valide os acessos anteriores.

- [storyforge.edmundpuzzle](https://guibarros2011.github.io/storyforge.edmundpuzzle/)
- [storiaforge.edmundpuzzle1](https://guibarros2011.github.io/storiaforge.edmundpuzzle1/)
- [storiaforge.pedrorocha](https://guibarros2011.github.io/storiaforge.pedrorocha/)

O [onboarding SFBS](../servicos/forge/public/sfbs/index.html) ainda oferece criação de repositório separado e usa endereços github.io. Para projetos novos da StoriaForge, siga o cadastro de subdomínio no manual. A adaptação desse fluxo requer validar o uso das páginas legadas. ACO, Entrevista e Admin também seguem com as ressalvas de integração descritas no manual.
