# Painel consolidado de negócios

O painel fica em **Painel do Atlas → Gestão e Negócios**. A seção **Desempenho** reúne receitas, comparação mensal, evolução, metas e ranking de produtos. **Conversão e canais** reúne o funil, a tabela cruzada e os sinais estratégicos. **Lançamentos** recebe as vendas externas, os dados agregados e a conciliação externa. **Kiwify e fechamento** preserva a análise anterior, os lançamentos de despesas e investimentos, a recompra, o CSV, os fechamentos e a reabertura.

## Disponibilidade verificada no código

| Fonte existente | Informação utilizável | Limite |
| --- | --- | --- |
| Webhook Kiwify e `public.vendas` | Pedido, aprovação, estorno, produto, bruto cobrado, valor líquido recebido e origem comercial, quando enviados | O histórico não guarda todos os campos do evento. O webhook passa a guardar também taxa em BRL, tipo da venda, moeda e `utm_term` sanitizada, quando presentes. |
| Contagens do Atlas | Cliques de compra por produto e origem de sessão. Saídas para lojas externas são contadas à parte. | As contagens internas são de eventos. Elas não reconstituem visitantes únicos, novos clientes, funis individuais ou compras em marketplaces. |
| Catálogos de apostilas, kits e loja | Slugs, nomes e frente de negócio | O produto da Kiwify só é associado ao slug quando o título coincide de forma única. Produtos sem correspondência continuam visíveis pelo identificador disponível. |
| Amazon, Mercado Livre, Shopee e outras vendas externas | Links e cliques que já existem no Atlas | Não foi encontrada integração de vendas ou repasses dessas fontes no repositório. Use os extratos para cadastrar os registros. |
| GA4 e Pixel da Meta | Instrumentação de medição já existente | Os relatórios privados e a configuração ativa em produção não foram consultados. O painel recebe apenas totais conferidos. |
| Custos físicos, taxas externas, publicidade e metas por categoria | Campos operacionais do novo painel | O repositório não fornece valores observados para preencher esses campos. |

Na Kiwify, `sale_type = affiliate` classifica comissões de afiliado e o valor cobrado de terceiros fica fora do bruto do Atlas. `my_commission` é o valor líquido recebido pela conta. Eventos históricos sem papel declarado mantêm a classificação digital usada anteriormente, pois o papel comercial não pode ser recuperado com segurança. Valores marcados em moeda estrangeira não são convertidos pelo painel. Consulte a [documentação do webhook da Kiwify](https://kiwify.notion.site/Webhooks-pt-br-c77eb84be10c42e6bb97cd391bca9dce).

As UTMs e a atribuição comercial do checkout seguem o fluxo existente. Conversão comercial da Kiwify usa a última aquisição identificada em até 30 dias para compras originadas no Atlas. Os cliques usam atribuição da sessão. Meta sem plataforma continua separada de Instagram e Facebook. Tráfego explícito de anúncios usa o canal identificado ou a categoria de anúncios sem plataforma. Ausência de origem permanece sem atribuição. Sinais explícitos de mídia determinam pago ou orgânico.

## Como lançar e interpretar

- Registre uma linha por item do pedido externo ou referência de comissão. Use o mesmo número de pedido, data e canal em todas as linhas da venda. Use o identificador real do item, com `1` para pedidos com uma única linha. A chave plataforma, referência e item é única mesmo após uma tentativa repetida. Para a opção **Outra plataforma**, inclua um prefixo da plataforma na referência. A Kiwify continua pelo webhook.
- Custos de mercadoria, embalagem e frete devem corresponder a todos os itens da linha. Informe `0` quando confirmar que o custo não existiu. Se houver bruto e taxas confirmadas, o líquido em branco é calculado pela diferença. Caso haja um repasse líquido confirmado, pode registrá-lo diretamente.
- Em **Medições e publicidade**, use relatórios do mesmo mês, produto e canal. Preencha visitantes únicos somente com a definição e a atribuição compatíveis com os pedidos observados. Registre totais deduplicados à parte nos escopos de produto, canal e consolidado que deseja analisar. O painel não soma visitantes únicos ou novos clientes de escopos diferentes.
- Registre o total geral de publicidade em **Todos os produtos → Todos os canais**. Para calcular margem por produto ou produto e canal, registre também o valor diretamente atribuído ao escopo correspondente. Esses recortes não são somados ao total geral. Use os lançamentos antigos de despesas operacionais para gastos gerais e evite registrar a mesma verba de anúncios como despesa geral e publicidade.
- Em cada período, confira separadamente os estornos de Kiwify e de fontes externas. Registre zero nos estornos externos após conciliá-los, inclusive quando o mês não tiver movimentação externa. O resultado consolidado fica indisponível enquanto faltar essa conciliação ou um componente do cálculo.
- As metas comerciais novas usam faturamento bruto. A meta antiga na seção da Kiwify continua disponível com seu significado anterior.

O ticket médio divide o bruto do segmento pelos pedidos aprovados desse segmento. O CAC divide publicidade por novos clientes informados no mesmo escopo. Conversão divide pedidos aprovados por visitantes únicos confirmados. Uma base igual a zero deixa a razão indisponível. Receitas de afiliado entram em faturamento e resultado, sem contagem como pedidos próprios do Atlas.

A margem de contribuição é a receita líquida menos custos de mercadoria, embalagem, frete e publicidade atribuída. As taxas já deduzidas para chegar ao líquido não são abatidas novamente. O resultado operacional é a margem consolidada menos estornos líquidos do período e despesas operacionais. O saldo após investimentos deduz também os investimentos gerais. As métricas do produto usam os valores de aprovação; estornos mensais conciliados não são alocados artificialmente aos produtos.

Faturamento completo exige valores conhecidos em todas as linhas do escopo. O painel pode exibir separadamente o subtotal de valores registrados. Os rankings omitem valores indisponíveis. Os sinais de estratégia comparam produtos que tenham ao menos 20 visitantes deduplicados. A comparação com a mediana exige dois produtos com dados comparáveis. Margem alta significa ao menos 50% sobre o bruto. O potencial de crescimento usa baixa visitação, conversão acima da mediana e margem positiva. O CAC alto fica acima da mediana dos valores disponíveis.

Fechamentos novos preservam também o consolidado. Meses fechados antes deste recurso mantêm o fechamento original. Os detalhes novos, quando consultados para esses meses, são rotulados como visão dos registros disponíveis. As edições continuam bloqueadas até a reabertura.

## Instalação e verificação

1. Em homologação com `schema.sql`, `vendas.sql`, `familias-ativas.sql` e `negocios.sql` aplicados, execute [negocios-consolidado.sql](negocios-consolidado.sql). A migração é transacional e usa as permissões administrativas existentes.
2. Rode `node --test ferramentas/teste-negocios.cjs` e `npm run build` na raiz do repositório. [A verificação SQL](testes/negocios-consolidado.sql) usa dados sintéticos e deve rodar em banco descartável com as migrações instaladas.
3. Valide o fluxo com uma conta administrativa em homologação antes de publicar. As páginas públicas, a coleta existente e os links de checkout são os mesmos.
