# Publicação e reversão

**[Comece pelo manual de administração da home](administracao-home.md)** · Edição, destinos, testes, publicação, recuperação e pendências. Para reverter, escolha a última implantação validada da unidade afetada.

## Preparar

O projeto Pages `storiaforge-web` está conectado ao GitHub. A branch de produção é `main`. Envie uma branch separada para gerar a prévia. Consulte a implantação pelo commit no painel do Pages. O diretório publicado é `public`. Evite publicar manualmente a partir de cópias antigas.

O site é estático. Os HTMLs atuais são os arquivos de edição. Os antigos geradores locais dependiam de versões anteriores e documentos privados. Rodá-los sobre o site pode sobrescrever revisões posteriores. Para a novela, edite as classes e marcações de leitura em index.html, os estilos em caderno.css, a interação em caderno.js e os dados públicos em registros.js. Preserve os IDs e a distinção entre texto literário, notas, registros e interpretação editorial.

## Validar

Ferramentas de teste: Python 3.11 ou superior, curl, Node.js 22 ou superior e Playwright. Instale Playwright em ambiente de desenvolvimento com `npm install --no-save --package-lock=false playwright` e `npx playwright install chromium`. A variável de ambiente CHROME=1 seleciona o Google Chrome instalado.

- `python scripts/auditar.py` verifica o manifesto, destinos estáticos locais, arquivos ZIP e tamanho. Não detecta todas as referências construídas por JavaScript. Revise os caminhos dinâmicos antes de excluir mídias.
- Com o servidor local ativo, execute `node tests/site.cjs` e `node tests/caderno.cjs`. Os testes cobrem as 11 páginas, imagens, abertura de vídeo, download e quatro larguras para o Caderno.
- Para conferir o documento original de dezembro sem copiá-lo para o projeto, use `python scripts/conferir_canvas.py CAMINHO_DO_HTML`. O verificador confere a assinatura do arquivo, a prosa das cenas, a comparação e os registros. Uma nova edição exige revisar o mapeamento.
- Na prévia, execute `python scripts/comparar.py public URL_DA_PREVIA`, `node tests/site.cjs URL_DA_PREVIA/` e `node tests/caderno.cjs https://ateliers.storiaforge.com/escritor/figurinhas2026/`. Este último teste usa o site publicado dos Ateliers. Para testar uma revisão, use a URL da prévia da unidade Ateliers com o caminho /escritor/figurinhas2026/. O comparador baixa os arquivos para checar os bytes, inclusive PDFs, vídeos e áudio. Confirme os resultados antes de integrar.
- Confira se a main remota e a implantação ainda são as esperadas. Integre a branch sem apagar o histórico. Acompanhe o Pages e repita a validação no domínio https://www.storiaforge.com após a propagação.

## Se houver regressão

No painel do Cloudflare Pages, localize a última implantação de produção validada e use a opção de rollback. Para a migração inicial, o ponto de retorno é e93af6fa-3056-42fc-baaf-a2b805754c86. Confirme a recuperação no domínio. Corrija a causa em branch e teste antes de integrar novamente. A main anterior à migração tinha apenas a home e não reproduz a produção anterior. Nunca faça uma restauração do site inteiro a partir daquele commit.

O ZIP integral da migração e o bundle Git anterior permanecem fora do repositório público.
