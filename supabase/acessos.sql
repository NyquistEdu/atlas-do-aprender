-- Catálogo de eventos anônimos. Execute após schema.sql, inclusive em bancos já instalados.

create or replace function public.contar(p_evento text, p_detalhe text default '', p_origem text default '')
returns void
language sql
security definer
set search_path = public
as $$
  insert into public.contagens (dia, evento, detalhe, origem, total)
  select (now() at time zone 'America/Fortaleza')::date, p_evento, left(coalesce(p_detalhe, ''), 80), left(coalesce(p_origem, ''), 80), 1
  where p_evento in ('visita','cadastro','pedido_planejamento','viu_apostila','comprar','afiliado','baixou',
                     'convite_visto','abriu_entrar','pediu_link','entrou','registrou_atividade','pedido_apostila',
                     'loja','diag_inicio','diag_fim','primeira_atividade','plano_pedido','plano_criado',
                     'pagina','fluencia_inicio','fluencia_fim','cf_inicio','cf_fim','olhar_inicio','olhar_ficha','olhar_relatorio',
                     'viva_jogou','viva_treino','viva_chefao','busca','recomendacao',
                     'lab_visualizacao','lab_categoria','lab_inicio','lab_modalidade','lab_desafio_inicio',
                     'lab_desafio_fim','lab_professor','lab_compartilhar','lab_produto',
                     'ger_visualizacao','ger_sessao','ger_configuracao','ger_gerou','ger_nova','ger_pdf','ger_impressao',
                     'ger_compartilhar','ger_gabarito','ger_conteudo','ger_ano','ger_laboratorio','ger_viva','ger_apostila','ger_produto','ger_trilha',
                     'flu_resumo','flu_form','flu_pedido','flu_marketing','flu_enviado','flu_completo','flu_produto',
                     'flu_preench','flu_tentativa','flu_erro','flu_captura')
  on conflict (dia, evento, detalhe, origem) do update set total = public.contagens.total + 1;
$$;
revoke all on function public.contar(text, text, text) from public;
grant execute on function public.contar(text, text, text) to anon, authenticated, service_role;

-- As funções do painel são instaladas exclusivamente por periodo-painel.sql.
