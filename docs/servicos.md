# Operação dos projetos e serviços

**[Comece pelo manual de administração da home](administracao-home.md)** · Edição, destinos, testes, publicação, recuperação e pendências.

O repositório reúne o portal e as unidades de publicação definidas em [sites.json](../sites.json). Cada unidade tem um diretório próprio. O portal continua atendendo os links antigos. O nome no catálogo identifica o subdomínio pretendido e o nome do projeto no Pages identifica o destino da publicação. A existência de um diretório não comprova que o DNS está ativo.

## Fontes

- Caleb, Via Crucis e Boa Nova usam as fontes que já alimentam as rotas do portal. O preparador isola os arquivos de cada obra e ajusta as referências ao portal. Edite o caminho indicado pelo campo source no catálogo. Não duplique mídias.
- Ateliers reúne as rotas escritor, ilustrador, compositor, cineasta e criador-de-jogos a partir de public/ateliers e public/atelierliterario. O arquivo original do pack continua com seu nome de download. Consulte [o contrato dos estúdios](../ateliers/README.md).
- BVL é uma entrada para o cadastro no Firebase. O backend, a autenticação e o armazenamento de dados continuam no projeto de origem.
- Pedro Rocha reúne a home versionada, as duas páginas complementares publicadas e as 37 imagens. Os vídeos continuam no armazenamento externo.
- ACO foi importado da main 5c08f81 de storiaforge-cap1. A edição atual fica em projetos/aco/. A branch master é mais antiga e tem outro formulário. Não trocar a função de inscrição por essa versão.
- Akvon e Cordel foram recuperados das publicações manuais, conferidos com os recursos disponíveis. Os endereços de ACO e Akvon mantêm o PDF por compatibilidade. O resumo de trabalho de Cordel foi excluído da importação porque não era servido no site.
- Edmund Puzzle, Forge e Entrevista seguem os commits indicados no catálogo. O subsistema SFBS continua dentro de Forge.
- Admin é uma versão em preparação. Somente os componentes operacionais selecionados entram neste repositório. Backups, fichas pessoais, dados de cadastro, testes que gravam dados e rotinas de provisionamento ficam de fora. A publicação antiga permanece responsável pelas rotas existentes. A exceção de entrevista no Admin deve ser conferida separadamente antes do corte.

## Prévia isolada

Use Python 3.11+ e Node.js 22+. Execute na raiz do checkout.

1. Execute `python -B tests/servicos.py` e `python scripts/auditar.py`.
2. Gere uma cópia nova com `python -B scripts/preparar.py todos .work/ensaio-01`. Para uma única unidade, troque todos pelo identificador. O comando recusa sobrescrever uma pasta existente.
3. Confira os arquivos em .work/ensaio-01/NOME/public. Use um servidor local na pasta public gerada. Para as Pages Functions, utilize um ambiente de testes com dados fictícios e credenciais isoladas.
4. Com Wrangler autenticado e árvore Git limpa, use `python -B scripts/publicar.py caleb` para uma prévia. O comando executa no diretório da unidade, sem incluir funções de outro projeto. Teste o site, as mídias e o retorno ao portal. Compare com o conteúdo anterior.
5. Use a opção --producao somente na main sincronizada e após registrar a implantação anterior e conferir os vínculos. A publicação dos subdomínios é explícita. Um push no portal não publica as demais unidades. Os vínculos Git anteriores do Pages precisam ser tratados projeto a projeto para evitar publicações concorrentes.

## Dependências e reversão

Nunca coloque credenciais no Git. No Pages, ACO precisa da integração Brevo, Entrevista usa IA e e-mail e Admin usa também Notion, imagens e buckets R2. Preserve os vínculos existentes e teste em ambientes separados. O Admin centralizado exige ADMIN_PASSWORD provisionado como segredo no servidor. Não use a senha da versão anterior. Confirme autenticação, as permissões de cada API e o retorno ao painel antes de migrar. O publicador bloqueia produção para o Admin nesta fase.

Mantenha os repositórios de origem e as rotas de compatibilidade até concluir testes e confirmar o tráfego. Em caso de regressão, recupere a implantação anterior apenas da unidade afetada no Pages. A cópia do histórico anterior à migração do portal não contém os serviços. Não remova projetos Pages que ainda respondem por domínios ou funções.
