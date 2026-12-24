# Mapa da StoriaForge

**[Comece pelo manual de administração da home](administracao-home.md)** · Edição, destinos, testes, publicação, recuperação e pendências. Este inventário registra a situação anterior à reorganização dos subdomínios.

Consulte o [registro da transição](transicao.md) para os novos endereços e vínculos de publicação. Os caminhos abaixo continuam disponíveis.

Inventário da migração em 23/12/2026. O projeto Cloudflare Pages `storiaforge-web` atende o domínio principal e www. Foram comparados os 147 arquivos de produção da implantação e93af6fa com o [manifesto](arquivos.sha256). Não havia duplicatas de conteúdo exato. Mídias com caminhos públicos foram mantidas, inclusive as carregadas dinamicamente.

| Página | Caminho dentro de public |
|---|---|
| [Portal](https://www.storiaforge.com/) | index.html e assets/ |
| [Ateliers](https://www.storiaforge.com/ateliers/) | ateliers/ |
| [Pack de cinema](https://www.storiaforge.com/ateliers/ateliercinema/) | ateliers/ateliercinema/ |
| [Atelier Literário](https://www.storiaforge.com/atelierliterario/) | atelierliterario/ |
| [Figurinhas 2026](https://www.storiaforge.com/atelierliterario/figurinhas2026/) | atelierliterario/figurinhas2026/ |
| [Boa Nova](https://www.storiaforge.com/boa-nova/) | boa-nova/ |
| [Via Crucis](https://www.storiaforge.com/via-crucis/) | via-crucis/ |
| [Caleb](https://www.storiaforge.com/caleb/) | caleb/ |
| [Atlas](https://www.storiaforge.com/caleb/atlas/) | caleb/atlas/ |
| [Natal](https://www.storiaforge.com/caleb/natal/) | caleb/natal/ |
| [Estúdio](https://www.storiaforge.com/caleb/natal/estudio/) | caleb/natal/estudio/ |

## Serviços relacionados

As oito entradas responderam com HTTP 200 na conferência inicial, após redirecionamentos. A tabela registra o vínculo Git indicado pelo Pages e o commit informado pela última implantação quando disponível. Um nome de repositório semelhante por si só não comprova que ele reproduz a produção.

| Endereço | Projeto Pages | Git vinculado | Commit publicado |
|---|---|---|---|
| [Cordel](https://cordel.storiaforge.com/) | cordeldanatureza | Não | Manual |
| [Pedro Rocha](https://pedrorocha.storiaforge.com/) | storiaforge-pedrorocha | Sim | Sem referência |
| [Edmund Puzzle](https://edmundpuzzle.storiaforge.com/) | storiaforge-edmundpuzzle | Sim | cbb3ef9 |
| [Forge](https://forge.storiaforge.com/) | storiaforge-forge | Sim | e33be70 |
| [ACO](https://aco.storiaforge.com/) | storiaforge-cap1 | Sim | 5c08f81 |
| [Admin](https://admin.storiaforge.com/) | daurora | Sim | 55a55bf |
| [Entrevista](https://entrevista.storiaforge.com/) | daurora-luminavio | Sim | 543695c |
| [Akvon](https://akvon.storiaforge.com/) | cruzadadosoceanoscap1 | Não | Manual |

Antes de mover um serviço, conferir sua fonte e o acesso aos dados, funções e integrações, criar uma cópia recuperável e validar a prévia. A auditoria externa da página de entrada não verifica fluxos autenticados. O índice não altera DNS nem reúne serviços administrativos no site estático.
