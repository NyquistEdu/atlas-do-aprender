# Implantação do painel do Atlas

Revise o PR antes de publicar. Valide os scripts com um banco de homologação. Em produção, a aplicação das migrações fica com quem administra o Supabase.

Em um banco já instalado, confira se existem as tabelas de `schema.sql`, `fluencia.sql`, `conquistas.sql`, `dicas.sql`, `perguntas.sql`, `vendas.sql` e `familias-ativas.sql`. Em uma instalação nova, execute esses arquivos nessa ordem. Em seguida, execute:

1. `acessos.sql` instala o catálogo de eventos.
2. `periodo-painel.sql` remove as assinaturas antigas de um argumento e instala `painel_dados`, `painel_downloads`, `painel_vendas` e `painel_familias` com `p_dias` e `p_ate`. O arquivo roda em uma transação.
3. `downloads-iniciados.sql` cria as funções da nova série de downloads.
4. `negocios.sql` cria as funções e tabelas da área administrativa.
5. `clientes-pdfs.sql` instala **Painel → Contas e PDFs**. Mostra os e-mails existentes e começa a registrar os PDFs acionados com login após o deploy. O histórico anônimo permanece separado.
6. [negocios-consolidado.sql](negocios-consolidado.sql) amplia **Gestão e Negócios**. Consulte o [inventário de dados e as instruções de uso](negocios-consolidado.md).

Aplique os scripts antes do deploy do código. `painel.sql` e `downloads-por-dia.sql` ficam como referências de instalação para quem já seguia esses arquivos. Nenhum passo exige alteração em preços, produtos ou destinos de checkout.

Após o deploy, entre com a conta administrativa e abra **Painel → Gestão e Negócios**. As metas mensais e os lançamentos são configurados no painel. Nenhum valor financeiro foi semeado na migração. Compare um mês com o extrato da Kiwify antes de fechar. Confira se o webhook existente recebe aprovações, pendências, reembolsos e chargebacks e se os campos de cobrança e comissão recebidos correspondem ao extrato. Use um ambiente de homologação para criar lançamentos e fechar um mês de teste.

O faturamento preserva o mês da aprovação. Estornos entram no mês da data do evento. Quando o webhook informa o estorno sem data, usa-se o dia do primeiro recebimento e o painel sinaliza a origem da data. Estornos históricos sem data continuam pendentes de conciliação. Confira o total líquido de estornos no extrato e registre-o no painel. A reabertura preserva a versão fechada anterior e permite conciliar os dados atualizados. Reaplique negocios.sql e periodo-painel.sql em uma homologação que já tenha recebido a versão anterior. Histórico anterior ao PR pode conter valores que o webhook antigo estimava pelo preço-base ou convertia a partir de campos vazios. O banco existente não permite identificar esses casos com segurança. Não reimporte nem corrija esses valores automaticamente.

Os cadastros usam a origem guardada ao solicitar o link, quando há retorno no mesmo navegador, e têm uma série própria. O Atlas mantém atribuição da sessão separada da última aquisição comercial identificada em até 30 dias. As origens novas têm o prefixo `v2|` nos registros. O painel mantém a série anterior separada e mostra a data do primeiro registro novo. O checkout preserva parâmetros definidos no link do catálogo. A origem recebida depende da atribuição registrada pela própria Kiwify. Confira especialmente uma compra de teste com as quatro UTMs.
