# Central de Laboratórios do Atlas

A central fica em `/laboratorios`. Os simuladores de Frações e Ângulos mantêm os endereços canônicos `/vivas/fracoes` e `/vivas/angulos`. A central também indica Fases Vivas de Matemática, Português e Ciências. Nelas, o catálogo sinaliza o acesso com conta gratuita a partir do treino.

## Adicionar um laboratório

1. Crie a ficha em `lib/laboratorios/catalogo.ts` com slug, área, anos, idade, assunto, habilidades verificadas e palavras-chave. Use `status: "rascunho"` durante a preparação.
2. Crie o simulador em `components/laboratorios/` e associe o slug em `Simulador.tsx` com um import dinâmico. Teste a lógica pedagógica como funções puras. A bancada já oferece modalidades, dificuldade, progresso, retorno, reinício, tela cheia, compartilhamento e projeção.
3. Para um recurso já publicado em outra página, use a URL canônica no cadastro. Aponte para os produtos cadastrados por slug. O título SEO, a meta descrição, os dados estruturados e o sitemap das novas páginas vêm do cadastro.
4. Inclua o plano, as atividades e o artigo principal. As atividades e os planos dos novos simuladores são gerados por `npm run gerar-pdfs-laboratorios`. Inclua os exercícios e o gabarito em `scripts/gerar-pdfs-laboratorios.ts`. O botão de baixar usa o acesso gratuito do Atlas.
5. Revise o conteúdo e mude o status para `publicado` quando a página e os arquivos estiverem prontos. Preencha `publicado` e `atualizado` com datas reais. Os destaques são escolhas editoriais. A central fica sem ranking público enquanto a amostra de uso for insuficiente.

## Validação local

- Execute `npm run testar-laboratorios`, `npm run testar-seo` e `npm run build`.
- Inicie `npm run start` e execute `npm run testar-laboratorios-navegador`. O script usa o Chrome instalado no Windows, `CHROME_EXECUTABLE` ou o Chromium instalado pelo Playwright. `LABORATORIOS_URL` aponta para outro endereço local e `LABORATORIOS_EVIDENCIAS` indica onde salvar as capturas.
- Para verificar analytics sem enviar nada ao Supabase do Atlas, inicie o servidor de teste com `NEXT_PUBLIC_SUPABASE_URL=https://atlas-labs-test.invalid` e uma chave fictícia. Execute o teste de navegador com `LABORATORIOS_ANALYTICS=1`. O Playwright intercepta as requisições, confere a lista de eventos e verifica os campos enviados.
- Confira os links canônicos, a legibilidade, a navegação por teclado e a manipulação por toque. Revise as folhas de atividades e as orientações do plano com a versão renderizada.

## Métricas da primeira fase

Os eventos `lab_*` usam `public.contar`, com totais por dia, origem e detalhe do laboratório. O painel mostra aberturas, primeiras interações, início e acerto dos desafios, compartilhamentos e cliques em materiais dos três novos simuladores. Após a aprovação, execute a versão desta branch de `supabase/acessos.sql` no ambiente correspondente antes de divulgar a central.

Os downloads passam pelo fluxo existente e diferenciam plano e atividade pelo caminho do PDF. O checkout, as saídas para marketplace e as compras continuam usando a instrumentação existente. O painel trata as proporções como razões entre eventos do mesmo período. As contagens da central são agregadas. Elas podem incluir várias ações da mesma pessoa. O relatório de aquisição do Atlas continua responsável pelas origens e páginas de entrada. Visitantes únicos e retorno podem ser consultados no Google Analytics quando a instalação existente tiver cobertura para essas métricas. A central gera cliques em material, sem atribuir automaticamente uma compra a um laboratório.

## Roadmap

| Fase | Entrega | Revisão principal |
| --- | --- | --- |
| 1. Central | Cadastro, catálogo, compartilhamento, Modo Professor, Frações, Ângulos, Multiplicação, Relógio e Mercadinho | Interação sem cadastro, SEO, PDFs, cálculo e vínculo com as trilhas |
| 2. Matemática | Material Dourado, Construa seu Jardim, Sólidos Geométricos, Tangram e Balança | Valor posicional, unidades de área e perímetro, geometria, encaixes e igualdade |
| 3. Português e Alfabetização | Fábrica de Palavras, Rimas, Detetive de Letras, Trem das Sílabas, Construtor de Frases, Oficina de Ortografia e Prática de Fluência | Banco em português brasileiro, validação de silabação e rimas, acessibilidade de áudio e reutilização da fluência |
| 4. Ciências | Eletricidade, Planetário, Fases da Lua, Ciclo da Água, Afunda ou Flutua, Máquinas Simples e Luz e Sombras | Modelos e unidades verificáveis, indicação de escala e testes científicos |
| 5. Tecnologia e Robótica | Programe o Robô, Engrenagens, Números Binários e Pixel Art | Execução passo a passo, equivalência dos controles por toque e teclado e relações matemáticas |

## Ilustrações

As ilustrações novas foram geradas pelo ImageGen embutido e exportadas em WebP em `public/laboratorios/`. A arte de abertura apresenta duas crianças brasileiras fictícias e um robô de brinquedo numa oficina em 3D, com luz dourada, relógio, frutas, discos de frações e móveis verde-petróleo. Uma prancha de seis cenas independentes forneceu os cestos de maçãs, o despertador, o mercado, a bancada de matemática, o canto de leitura e a criança inventora com robô. A imagem de Ciências usa uma criança, um microscópio, uma muda e planetas em miniatura. Frações e Ângulos usam as artes existentes, otimizadas para os cards.

## Divulgação

Os rascunhos editoriais da fase 1 e os vínculos com artigos, fichas, planos e materiais estão em [Divulgação dos Laboratórios](laboratorios-divulgacao.md).
