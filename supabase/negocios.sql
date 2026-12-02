-- Executar após vendas.sql e familias-ativas.sql, primeiro em homologação.
-- As vendas são lidas do webhook existente. Metas, despesas e fechamentos ficam no banco.
begin;

create table if not exists public.negocios_meses (
  mes date primary key check (extract(day from mes) = 1),
  meta numeric(12,2) check (meta > 0),
  fechado_em timestamptz,
  fechamento jsonb,
  check ((fechado_em is null) = (fechamento is null))
);

create table if not exists public.negocios_despesas (
  id uuid primary key default gen_random_uuid(),
  dia date not null,
  tipo text not null check (tipo in ('despesa', 'investimento')),
  descricao text not null check (length(btrim(descricao)) between 1 and 160),
  valor numeric(12,2) not null check (valor > 0)
);

alter table public.negocios_meses enable row level security;
alter table public.negocios_despesas enable row level security;
revoke all on public.negocios_meses, public.negocios_despesas from public, anon, authenticated;
create index if not exists negocios_despesas_dia_idx on public.negocios_despesas (dia);
create index if not exists vendas_dia_idx on public.vendas (dia);
create index if not exists vendas_comprador_dia_idx on public.vendas (comprador, dia) where comprador is not null;

create or replace function public.negocios_autorizar(p_mes date)
returns void language plpgsql stable set search_path = ''
as $$
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'stephaniekamarryas@gmail.com' then
    raise exception 'sem acesso' using errcode = '42501';
  end if;
  if p_mes is null or extract(day from p_mes) <> 1 or p_mes < date '2000-01-01'
    or p_mes > (date_trunc('month', now() at time zone 'America/Fortaleza') + interval '24 months')::date then
    raise exception 'Mês inválido.';
  end if;
end;
$$;

create or replace function public.negocios_status(p_status text)
returns text language sql immutable set search_path = ''
as $$
  select case lower(btrim(p_status))
    when 'paid' then 'aprovado' when 'approved' then 'aprovado'
    when 'order_approved' then 'aprovado' when 'aprovado' then 'aprovado'
    when 'refunded' then 'reembolso' when 'order_refunded' then 'reembolso'
    when 'refund' then 'reembolso' when 'reembolsado' then 'reembolso'
    when 'chargeback' then 'chargeback' when 'order_charged_back' then 'chargeback'
    when 'order_chargeback' then 'chargeback' when 'chargedback' then 'chargeback'
    when 'waiting_payment' then 'pendente' when 'pending' then 'pendente'
    when 'waiting' then 'pendente' when 'pix_created' then 'pendente'
    when 'boleto_created' then 'pendente' when 'boleto' then 'pendente'
    when 'pending_payment' then 'pendente' when 'pendente' then 'pendente'
    when 'refused' then 'encerrado' when 'order_refused' then 'encerrado'
    when 'canceled' then 'encerrado' when 'cancelled' then 'encerrado'
    when 'expired' then 'encerrado' when 'failed' then 'encerrado'
    else 'outro'
  end
$$;

create or replace function public.negocios_resumo(p_mes date)
returns jsonb language sql stable set search_path = ''
as $$
  with pedidos as (
    select public.negocios_status(status) situacao, valor, liquido from public.vendas
    where dia >= p_mes and dia < p_mes + interval '1 month'
  ), custos as (
    select coalesce(sum(valor) filter (where tipo = 'despesa'), 0) despesas,
      coalesce(sum(valor) filter (where tipo = 'investimento'), 0) investimentos
    from public.negocios_despesas where dia >= p_mes and dia < p_mes + interval '1 month'
  ), totais as (
    select count(*) registros,
      count(*) filter (where situacao = 'aprovado') aprovados,
      count(*) filter (where situacao = 'pendente') pendentes,
      count(*) filter (where situacao = 'reembolso') reembolsos,
      count(*) filter (where situacao = 'chargeback') chargebacks,
      count(*) filter (where situacao = 'outro') outros,
      count(*) filter (where situacao = 'aprovado' and valor is null) sem_bruto,
      count(*) filter (where situacao = 'aprovado' and liquido is null) sem_liquido,
      sum(valor) filter (where situacao = 'aprovado') bruto_parcial,
      sum(liquido) filter (where situacao = 'aprovado') liquido_parcial,
      case when count(*) > 0 and count(*) filter (where situacao = 'outro' or (situacao = 'aprovado' and valor is null)) = 0
        then coalesce(sum(valor) filter (where situacao = 'aprovado'), 0) end bruto,
      case when count(*) > 0 and count(*) filter (where situacao = 'outro' or (situacao = 'aprovado' and liquido is null)) = 0
        then coalesce(sum(liquido) filter (where situacao = 'aprovado'), 0) end liquido
    from pedidos
  )
  select to_jsonb(t) || to_jsonb(c) || jsonb_build_object(
    'mes', p_mes, 'meta', (select meta from public.negocios_meses where mes = p_mes),
    'resultado_operacional', t.liquido - c.despesas,
    'saldo_apos_investimentos', t.liquido - c.despesas - c.investimentos
  ) from totais t cross join custos c
$$;

create or replace function public.negocios_detalhes(p_mes date)
returns jsonb language sql stable set search_path = ''
as $$
  with aprovadas as (
    select produto_id, produto, origem, valor, comprador,
      exists(select 1 from public.vendas anterior
        where anterior.comprador = v.comprador and anterior.dia < p_mes
          and public.negocios_status(anterior.status) = 'aprovado') comprou_antes
    from public.vendas v where dia >= p_mes and dia < p_mes + interval '1 month'
      and public.negocios_status(status) = 'aprovado'
  ), compras as (
    select comprador, count(*) pedidos, bool_or(comprou_antes) comprou_antes
    from aprovadas where comprador is not null group by comprador
  )
  select jsonb_build_object(
    'resumo', public.negocios_resumo(p_mes),
    'grupos', coalesce((select jsonb_agg(to_jsonb(g)) from (
      select produto_id, produto, origem, count(*) pedidos, count(*) filter (where valor is null) sem_bruto,
        sum(valor) bruto from aprovadas group by produto_id, produto, origem
    ) g), '[]'::jsonb),
    'recompra', (select jsonb_build_object(
      'compradoras', count(*), 'recorrentes', count(*) filter (where comprou_antes or pedidos > 1),
      'com_compra_anterior', count(*) filter (where comprou_antes),
      'sem_identificador', (select count(*) from aprovadas where comprador is null)
    ) from compras),
    'lancamentos', coalesce((select jsonb_agg(to_jsonb(d) order by d.dia, d.id)
      from public.negocios_despesas d where d.dia >= p_mes and d.dia < p_mes + interval '1 month'), '[]'::jsonb)
  )
$$;

create or replace function public.painel_negocios(p_mes date)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare
  dados jsonb;
  fechado timestamptz;
begin
  perform public.negocios_autorizar(p_mes);
  select fechamento, fechado_em into dados, fechado from public.negocios_meses where mes = p_mes;
  return coalesce(dados, public.negocios_detalhes(p_mes)) || jsonb_build_object(
    'fechado_em', fechado,
    'serie', (select jsonb_agg(coalesce(n.fechamento -> 'resumo', public.negocios_resumo(m.mes::date))
      order by m.mes) from generate_series(p_mes - interval '11 months', p_mes, interval '1 month') m(mes)
      left join public.negocios_meses n on n.mes = m.mes::date)
  );
end;
$$;

create or replace function public.painel_negocios_editar(
  p_mes date, p_acao text, p_valor numeric default null, p_dia date default null,
  p_tipo text default null, p_descricao text default null, p_id uuid default null
)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  perform public.negocios_autorizar(p_mes);
  insert into public.negocios_meses(mes) values (p_mes) on conflict (mes) do nothing;
  perform 1 from public.negocios_meses where mes = p_mes for update;
  if exists (select 1 from public.negocios_meses where mes = p_mes and fechado_em is not null) then
    raise exception 'Este mês já está fechado.';
  end if;

  case p_acao
    when 'meta' then
      if p_valor is not null and (p_valor <= 0 or p_valor > 9999999999.99 or scale(p_valor) > 2) then
        raise exception 'Informe uma meta positiva com até duas casas decimais.';
      end if;
      update public.negocios_meses set meta = p_valor where mes = p_mes;
    when 'lancar' then
      if p_dia is null or p_dia < p_mes or p_dia >= p_mes + interval '1 month'
        or p_tipo is null or p_tipo not in ('despesa', 'investimento')
        or p_valor is null or p_valor <= 0 or p_valor > 9999999999.99 or scale(p_valor) > 2 then
        raise exception 'Confira a data, o tipo e o valor do lançamento.';
      end if;
      if p_id is null then
        insert into public.negocios_despesas(dia, tipo, descricao, valor)
          values (p_dia, p_tipo, btrim(p_descricao), p_valor);
      else
        update public.negocios_despesas set dia = p_dia, tipo = p_tipo, descricao = btrim(p_descricao), valor = p_valor
          where id = p_id and dia >= p_mes and dia < p_mes + interval '1 month';
        if not found then raise exception 'Lançamento não encontrado.'; end if;
      end if;
    when 'remover' then
      delete from public.negocios_despesas where id = p_id and dia >= p_mes and dia < p_mes + interval '1 month';
      if not found then raise exception 'Lançamento não encontrado.'; end if;
    when 'fechar' then
      if p_mes >= date_trunc('month', now() at time zone 'America/Fortaleza')::date then
        raise exception 'Aguarde o fim do mês para fechar.';
      end if;
      update public.negocios_meses set fechamento = public.negocios_detalhes(p_mes), fechado_em = now() where mes = p_mes;
    else raise exception 'Ação inválida.';
  end case;
end;
$$;

-- Um webhook posterior sem valores ou atribuição preserva o que já estava registrado.
create or replace function public.negocios_preservar_venda()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.valor := coalesce(new.valor, old.valor);
  new.liquido := coalesce(new.liquido, old.liquido);
  new.origem := coalesce(new.origem, old.origem);
  new.comprador := coalesce(new.comprador, old.comprador);
  new.produto_id := coalesce(new.produto_id, old.produto_id);
  new.produto := coalesce(new.produto, old.produto);
  if public.negocios_status(old.status) in ('aprovado', 'reembolso', 'chargeback')
    and public.negocios_status(new.status) in ('reembolso', 'chargeback') then
    new.dia := old.dia;
  end if;
  if public.negocios_status(old.status) = 'aprovado'
    and public.negocios_status(new.status) = 'pendente' then
    return old;
  end if;
  if public.negocios_status(old.status) in ('reembolso', 'chargeback')
    and public.negocios_status(new.status) in ('pendente', 'aprovado') then
    return old;
  end if;
  return new;
end;
$$;

drop trigger if exists negocios_preservar_venda on public.vendas;
create trigger negocios_preservar_venda before update on public.vendas
for each row execute function public.negocios_preservar_venda();

revoke all on function public.negocios_autorizar(date), public.negocios_status(text),
  public.negocios_resumo(date), public.negocios_detalhes(date), public.negocios_preservar_venda()
  from public, anon, authenticated;
grant execute on function public.negocios_status(text), public.negocios_preservar_venda() to service_role;
revoke all on function public.painel_negocios(date),
  public.painel_negocios_editar(date,text,numeric,date,text,text,uuid) from public, anon, authenticated;
grant execute on function public.painel_negocios(date),
  public.painel_negocios_editar(date,text,numeric,date,text,text,uuid) to authenticated;

commit;
