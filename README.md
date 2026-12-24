# StoriaForge

> **Onde publicar** — Inicie novos projetos neste repositório, a partir da branch `main`. O portal publica automaticamente. Cada subdomínio tem seu próprio destino no Cloudflare Pages. Consulte o [mapa de publicação](docs/administracao-home.md#destinos) e as [origens arquivadas](docs/transicao.md#arquivo). O fluxo GitHub Pages do SFBS é legado.

**[Comece pelo manual de administração da home](docs/administracao-home.md)** · Edição, destinos, testes, publicação, recuperação e pendências.

[Site principal](https://www.storiaforge.com/) · [Ateliers](https://ateliers.storiaforge.com/) · [Inventário e subdomínios](docs/mapa.md) · [Operação e reversão](docs/publicacao.md)

Este repositório centraliza o portal, os projetos e os serviços. Consulte o [guia de publicação por subdomínio](docs/servicos.md) e o [catálogo de destinos](sites.json).

Para o portal, a pasta `public/` contém os arquivos servidos diretamente pelo Cloudflare Pages. O HTML, o CSS e o JavaScript funcionam sem compilação, sem acesso ao OneDrive e sem instalar dependências no servidor.

## Começar em uma nova sessão

1. Confira a branch, sincronize com a main e crie uma branch de trabalho. Preserve alterações locais.
2. Consulte o mapa e edite a página em `public/`. A publicação sai apenas dessa pasta. Os testes e as ferramentas ficam fora dela.
3. Execute `python scripts/auditar.py`. Se houver mudanças intencionais, revise o diff e atualize o manifesto com `python scripts/auditar.py --atualizar`.
4. Rode `python -m http.server 8000 --bind 127.0.0.1 --directory public` e acesse http://127.0.0.1:8000/.
5. Siga o procedimento de prévia e validação antes de integrar à main.

Este repositório é público. Mantenha fora dele manuscritos privados, históricos de trabalho, backups, dados pessoais, credenciais e exportações de sessões. Os conteúdos divulgados no Caderno e no pack são as edições públicas.

A integração preserva os dois commits locais de Via Crucis e a base de produção de 23/12/2026. Os projetos em projetos/, ateliers/ e servicos/ têm implantação independente. Para manter as rotas antigas, alguns projetos compartilham suas fontes com public/.

[Transição dos subdomínios e configurações preservadas](docs/transicao.md)
