-- Executar num banco descartável com as migrações instaladas. A transação é descartada.
begin;
select set_config('request.jwt.claims', '{"email":"administradora-de-teste@example.com"}', true);

do $$
begin
  if has_function_privilege('anon', 'public.painel_negocios_consolidado(date)', 'execute')
    or has_table_privilege('authenticated', 'public.negocios_receitas_externas', 'select') then
    raise exception 'As funções e tabelas comerciais devem permanecer restritas.';
  end if;
  begin
    perform public.painel_negocios_consolidado(date '2001-05-01');
    raise exception 'Leitura sem autorização foi aceita.';
  exception when insufficient_privilege then null;
  end;
end;
$$;

select set_config('request.jwt.claims', '{"email":"stephaniekamarryas@gmail.com"}', true);

do $$
declare
  mes date := date '2001-05-01';
  base jsonb := '{"plataforma":"shopee","referencia":"TESTE-ATLAS","item":"1","dia":"2001-05-02",
    "categoria":"fisico","produto":"produto-teste","nome":"Produto de teste","canal":"google:pago",
    "bruto":40,"taxas":6,"mercadoria":12,"embalagem":1,"frete":3}';
  dados jsonb;
begin
  perform public.painel_negocios_consolidado_editar(mes, 'receita', base);
  begin
    perform public.painel_negocios_consolidado_editar(mes, 'receita', base || '{"referencia":"teste-atlas"}');
    raise exception 'O mesmo item foi lançado duas vezes.';
  exception when raise_exception then
    if sqlerrm not like 'Este item já foi registrado%' then raise; end if;
  end;
  perform public.painel_negocios_consolidado_editar(mes, 'receita', base || '{"item":"2","produto":"dois"}');
  begin
    perform public.painel_negocios_consolidado_editar(mes, 'receita', base || '{"item":"3","canal":"direto:indefinido"}');
    raise exception 'O pedido aceitou duas atribuições diferentes.';
  exception when raise_exception then
    if sqlerrm not like 'Os itens do mesmo pedido%' then raise; end if;
  end;

  perform public.painel_negocios_consolidado_editar(mes, 'medicao',
    '{"produto":"","canal":"","visitantes":30,"cliques":7,"novos_clientes":2,"publicidade":15,"fonte":"Relatórios de teste"}');
  perform public.painel_negocios_consolidado_editar(mes, 'meta_categoria', '{"categoria":"fisico","meta":120}');
  perform public.painel_negocios_consolidado_editar(mes, 'meta_consolidada', '{"meta":200}');
  perform public.painel_negocios_consolidado_editar(mes, 'estornos_externos', '{"meta":0}');

  insert into public.vendas (pedido, dia, produto, status, valor, liquido, dados_comerciais)
    values ('consolidado-teste', mes, 'Comissão de teste', 'paid', 80, 12,
      '{"tipo":"affiliate","termo":"termo-campanha","moeda":"BRL","taxa":5}');
  update public.vendas set dados_comerciais = '{"termo":null}' where pedido = 'consolidado-teste';

  dados := public.painel_negocios_consolidado(mes) -> 'atual';
  if jsonb_array_length(dados -> 'externos') is distinct from 2
    or (dados #>> '{medicoes,0,visitantes}')::int is distinct from 30
    or (dados #>> '{metas,fisico}')::numeric is distinct from 120
    or (dados ->> 'meta_consolidada')::numeric is distinct from 200
    or (dados ->> 'estornos_externos')::numeric is distinct from 0
    or dados #>> '{kiwify,0,categoria}' is distinct from 'afiliado'
    or dados #>> '{kiwify,0,termo}' is distinct from 'termo-campanha'
    or dados #>> '{kiwify,0,bruto}' is not null
    or (dados #>> '{kiwify,0,liquido}')::numeric is distinct from 12 then
    raise exception 'Leitura do consolidado não corresponde aos registros.';
  end if;

  perform public.painel_negocios_editar(mes, 'fechar');
  begin
    perform public.painel_negocios_consolidado_editar(mes, 'meta_consolidada', '{"meta":201}');
    raise exception 'O mês fechado aceitou edição.';
  exception when raise_exception then
    if sqlerrm is distinct from 'Este mês já está fechado.' then raise; end if;
  end;
  insert into public.vendas (pedido, dia, status, valor, liquido)
    values ('consolidado-teste-tardio', mes, 'paid', 9, 8);
  if (public.painel_negocios_consolidado(mes) -> 'atual') is distinct from dados then
    raise exception 'A venda tardia alterou o fechamento.';
  end if;
  perform public.painel_negocios_editar(mes, 'reabrir');
  if jsonb_array_length(public.painel_negocios_consolidado(mes) #> '{atual,kiwify}') is distinct from 2 then
    raise exception 'A reabertura não trouxe a venda tardia.';
  end if;
end;
$$;

rollback;
