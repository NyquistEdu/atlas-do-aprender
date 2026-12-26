# Central de Geradores

A Central está em `/geradores` e cada ferramenta tem rota pública própria. A interface está em `app/geradores` e `components/geradores`. O catálogo, os motores, as regras de entrada e os renderizadores ficam em `lib/geradores`.

## Reprodução e privacidade

A seed reproduz os sorteios com as mesmas opções e a mesma versão de algoritmo. O fragmento compartilhável tem versão, seed e opções públicas. O fragmento fica no navegador. Nomes, títulos digitados, texto livre da caligrafia e palavras manuais ficam fora do link. Os dois modos de entrada livre compartilham a página da ferramenta. A seed pode ser informada à parte com as mesmas opções, inclusive no bingo.

A geração roda em Web Worker e retorna o documento com objetos serializáveis. A prévia desenha uma página SVG por vez. A exportação usa os mesmos comandos em unidades físicas com jsPDF. Qualquer pessoa pode gerar e visualizar uma atividade. Para baixar ou imprimir, use a conta gratuita e o mesmo formulário de acesso por e-mail das apostilas. O pedido guarda a seed e as opções na aba por até 30 minutos para retomar a atividade após o login. Em outra aba, o pedido continua na aba original. Os dados personalizados também ficam no PDF baixado e no spool de impressão quando uma pessoa imprime. As rotas dos guias e ferramentas entram no sitemap. As versões dos materiais ficam fora do servidor.

## Papel e fontes

A4 é o padrão. Carta funciona em todos os geradores. A caligrafia também tem orientação paisagem. As folhas usam margens de 15 mm, cabeçalho, rodapé com numeração, link e QR Code do gerador. Atividades e respostas ocupam páginas distintas. O bingo acrescenta guia, cartões de chamada e respostas para quem conduz a atividade.

AtlasFolha é um subconjunto de Lato Regular e Bold, com nome de família alterado nos arquivos derivados e licença SIL OFL 1.1 em `public/geradores/fontes/OFL.txt`. Os binários de origem estão no [repositório do Google Fonts](https://github.com/google/fonts/tree/main/ofl/lato). O subconjunto inclui latim ocidental, latim estendido A e sinais matemáticos e tipográficos usados pelo Atlas. O site usa a mesma família no SVG e incorpora o subconjunto ao PDF. As operações armadas usam a fonte padrão Courier para manter os algarismos alinhados.

Para caligrafia escolar, [Playwrite Brasil](https://github.com/google/fonts/tree/main/ofl/playwritebr) foi pesquisada como referência licenciada para formas escolares. A implementação de todas as modalidades usa os percursos vetoriais originais em `tracados.ts`, incluindo os acentos e sinais do português. O modo de cobertura pontilha a linha central do gesto. As coordenadas da pauta são compartilhadas entre a prévia e o PDF. A visualização e o PDF contêm a mesma geometria, inclusive as descendentes. Cada letra pode ter vários gestos, como o pingo do i ou a travessa do t. Setas, ordem e ponto inicial dependem de revisão pedagógica adicional e estão desativados. A folha tem texto selecionável no cabeçalho e nos demais elementos textuais. A escrita pedagógica é vetorial.

## Estatísticas

Os geradores reutilizam `contar`. O painel exibe ações, aberturas, sessões de aba, origem, assuntos, anos, taxa de downloads por ação de geração e cliques em outros recursos. Uma sessão de aba é um indicador de uso distinto durante aquela sessão, sem identificador persistente individual. A taxa pode passar de 100% quando há vários downloads de uma mesma geração ou download de exemplos.

A atribuição comercial existe quando a página de uma apostila recebeu o identificador público do gerador e o webhook da Kiwify devolveu o parâmetro de origem de um pedido aprovado. Links já configurados com `src` conservam seu valor. A origem comercial anterior mantém seus parâmetros de campanha. Cliques em produtos físicos são medidos como cliques, pois o Atlas não recebe confirmação de venda das lojas externas. Veja [rastreamento do checkout Kiwify](https://ajuda.kiwify.com.br/pt-br/article/como-passar-parametros-de-rastreamento-na-url-do-checkout-src-utm-tags-entre-outros-1spiptc/).

Ao aprovar o lançamento, aplique `supabase/acessos.sql` no Supabase depois de `schema.sql`. O arquivo atualiza a lista de eventos da função existente; é seguro reaplicá-lo. A área administrativa usa a mesma função `painel_dados` já instalada. As ferramentas, os PDFs e o sorteador funcionam mesmo se as estatísticas estiverem desabilitadas. A aplicação do SQL remoto fica para a etapa de lançamento.

## Validação local

- Execute `npm run testar-geradores` para os testes matemáticos, combinatórios, tipográficos, de compartilhamento e PDF.
- Execute `npm run build` para verificar a produção. `npm run start` serve o build.
- Execute `npm run testar-geradores-navegador` com o servidor ativo. Configure `GERADORES_URL` para uma porta diferente de 3000 e `GERADORES_EVIDENCIAS` para a pasta de saída de PDFs e capturas. O script pode usar o Chrome instalado ou o Chromium do Playwright. Para testar a confirmação e a retomada do download com respostas simuladas, inicie o site com `NEXT_PUBLIC_SUPABASE_URL=https://atlas-geradores-test.invalid` e `NEXT_PUBLIC_SUPABASE_ANON_KEY=chave-de-teste`, e rode o script com `GERADORES_TESTE_ACESSO=1`.
- Renderize os PDFs de evidência com `pdftoppm -png -r 96 arquivo.pdf prefixo` para conferir a paginação e a legibilidade.

## Ilustrações

As cinco ilustrações em `public/geradores` foram criadas no gerador de imagens integrado e salvas como WebP para uso no site. O prompt comum pediu arte editorial em 3:2, estética cinematográfica 3D, argila fosca, sombras suaves, fundo de estúdio e personagens originais. As cenas foram raposa com blocos aritméticos, lebre escrevendo em papel, lagartixa com lupa diante de letras, pinguim com bolinhas de bingo e panda-vermelho dividindo uma melancia em quartos.

As capas de nome pontilhado, tabuada, cruzadinha, sílabas, relógio, dinheiro, dezenas, sudoku, memória e rotina são montagens com as próprias folhas geradas. Elas ficam em `public/geradores/{nome,tabuada,cruzadinha,silabas,relogio,dinheiro,dezenas,sudoku,memoria,rotina}.webp`, em 1050 × 700; para trocar, basta substituir o arquivo.
