-- Execute em homologação após schema.sql, vendas.sql e negocios.sql, antes do deploy do painel.
begin;

alter table public.vendas add column if not exists dados_comerciais jsonb;
alter table public.negocios_meses add column if not exists estornos_externos numeric(12,2) check (estornos_externos >= 0);
alter table public.negocios_meses add column if not exists meta_consolidada numeric(12,2) check (meta_consolidada > 0);

-- Eventos incompletos podem chegar depois da aprovação. Preserva cada campo recebido.
create or replace function public.negocios_preservar_dados_comerciais()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.dados_comerciais := coalesce(old.dados_comerciais, '{}'::jsonb)
    || jsonb_strip_nulls(coalesce(new.dados_comerciais, '{}'::jsonb));
  return new;
end;
$$;

drop trigger if exists negocios_dados_comerciais on public.vendas;
create trigger negocios_dados_comerciais before update on public.vendas
for each row execute function public.negocios_preservar_dados_comerciais();

create table if not exists public.negocios_receitas_externas (
  id uuid primary key default gen_random_uuid(),
  plataforma text not null check (plataforma in ('mercado-livre', 'shopee', 'amazon', 'presencial', 'outra')),
  referencia text not null check (referencia ~ '^[a-z0-9][a-z0-9._/-]{0,99}$'),
  item text not null default '1' check (item ~ '^[a-z0-9][a-z0-9._-]{0,39}$'),
  dia date not null,
  categoria text not null check (categoria in ('digital', 'fisico', 'afiliado')),
  produto text not null check (produto ~ '^[a-z0-9][a-z0-9._-]{0,99}$'),
  nome text not null check (length(btrim(nome)) between 1 and 120),
  canal text not null,
  bruto numeric(12,2) check (bruto >= 0),
  liquido numeric(12,2) check (liquido >= 0),
  taxas numeric(12,2) check (taxas >= 0),
  mercadoria numeric(12,2) check (mercadoria >= 0),
  embalagem numeric(12,2) check (embalagem >= 0),
  frete numeric(12,2) check (frete >= 0),
  check (bruto is not null or liquido is not null),
  check (bruto is null or liquido is null or liquido <= bruto),
  check (bruto is null or taxas is null or taxas <= bruto),
  check (bruto is null or taxas is null or liquido is null or liquido = bruto - taxas),
  unique (plataforma, referencia, item)
);

create index if not exists negocios_receitas_externas_dia_idx on public.negocios_receitas_externas (dia);

-- Uma linha por escopo exato. Totais de visitantes deduplicados não são aditivos.
create table if not exists public.negocios_medicoes (
  mes date not null references public.negocios_meses(mes),
  produto text not null default '',
  canal text not null default '',
  visitantes integer check (visitantes >= 0),
  cliques integer check (cliques >= 0),
  novos_clientes integer check (novos_clientes >= 0),
  publicidade numeric(12,2) check (publicidade >= 0),
  fonte text not null check (length(btrim(fonte)) between 1 and 120),
  check (visitantes is not null or cliques is not null or novos_clientes is not null or publicidade is not null),
  primary key (mes, produto, canal)
);

create table if not exists public.negocios_metas_categoria (
  mes date not null references public.negocios_meses(mes),
  categoria text not null check (categoria in ('digital', 'fisico', 'afiliado')),
  meta numeric(12,2) not null check (meta > 0),
  primary key (mes, categoria)
);

alter table public.negocios_receitas_externas enable row level security;
alter table public.negocios_medicoes enable row level security;
alter table public.negocios_metas_categoria enable row level security;
revoke all on public.negocios_receitas_externas, public.negocios_medicoes, public.negocios_metas_categoria
  from public, anon, authenticated;

create or replace function public.negocios_consolidado_mes(p_mes date, p_eventos boolean default true)
returns jsonb language sql stable set search_path = ''
as $$
  with periodo as (select (p_mes + interval '1 month')::date fim),
  kiwify as (
    select aprovado_dia dia, produto_id, produto, origem,
      case when dados_comerciais ->> 'tipo' = 'affiliate' then 'afiliado' else 'digital' end categoria,
      dados_comerciais ->> 'termo' termo,
      case when dados_comerciais ->> 'tipo' is distinct from 'affiliate' then (dados_comerciais ->> 'taxa')::numeric end taxas,
      case when nullif(dados_comerciais ->> 'moeda', 'BRL') is null then valor end bruto,
      case when nullif(dados_comerciais ->> 'moeda', 'BRL') is null
        and nullif(dados_comerciais ->> 'taxa_moeda', 'BRL') is null then liquido end liquido
    from public.vendas, periodo where aprovado_dia >= p_mes and aprovado_dia < fim
  ),
  digital as (
    select dia, produto_id, produto nome, origem, termo, categoria,
      count(*) registros,
      case when categoria <> 'afiliado' then sum(bruto) end bruto_conhecido,
      sum(liquido) liquido_conhecido,
      case when categoria <> 'afiliado' and count(bruto) = count(*) then sum(bruto) end bruto,
      case when count(liquido) = count(*) then sum(liquido) end liquido,
      case when count(taxas) = count(*) then sum(taxas) end taxas
    from kiwify group by dia, produto_id, produto, origem, termo, categoria
  ),
  externos as (
    select r.* from public.negocios_receitas_externas r, periodo where dia >= p_mes and dia < fim
  ),
  eventos as (
    select evento, detalhe, origem, sum(total) total
    from public.contagens, periodo
    where p_eventos and dia >= p_mes and dia < fim and evento in ('comprar', 'loja') and detalhe <> ''
    group by evento, detalhe, origem
  )
  select jsonb_build_object(
    'mes', p_mes,
    'kiwify', coalesce((select jsonb_agg(to_jsonb(d)) from digital d), '[]'::jsonb),
    'externos', coalesce((select jsonb_agg(to_jsonb(e) order by e.dia desc, e.id) from externos e), '[]'::jsonb),
    'eventos', coalesce((select jsonb_agg(to_jsonb(e)) from eventos e), '[]'::jsonb),
    'medicoes', coalesce((select jsonb_agg(to_jsonb(m) - 'mes' order by m.produto, m.canal)
      from public.negocios_medicoes m where mes = p_mes), '[]'::jsonb),
    'metas', coalesce((select jsonb_object_agg(categoria, meta)
      from public.negocios_metas_categoria where mes = p_mes), '{}'::jsonb),
    'estornos_externos', (select estornos_externos from public.negocios_meses where mes = p_mes),
    'meta_consolidada', (select meta_consolidada from public.negocios_meses where mes = p_mes),
    'financas', public.negocios_resumo(p_mes)
  )
$$;

-- Gera apenas o snapshot adicional. Fechamentos anteriores ao recurso continuam intactos.
create or replace function public.negocios_consolidado_snapshot()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if old.fechado_em is null and new.fechado_em is not null then
    new.fechamento := new.fechamento || jsonb_build_object('consolidado', public.negocios_consolidado_mes(new.mes));
  end if;
  return new;
end;
$$;

drop trigger if exists negocios_consolidado_snapshot on public.negocios_meses;
create trigger negocios_consolidado_snapshot before update of fechado_em on public.negocios_meses
for each row execute function public.negocios_consolidado_snapshot();

create or replace function public.painel_negocios_consolidado(p_mes date)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
begin
  perform public.negocios_autorizar(p_mes);
  return (
    with meses as (
      select g::date mes, n.fechado_em, n.fechamento,
        case when n.fechamento ? 'consolidado' then n.fechamento -> 'consolidado'
          when n.fechado_em is null or g >= p_mes - interval '1 month' then public.negocios_consolidado_mes(g::date, g = p_mes)
        end dados
      from generate_series(p_mes - interval '11 months', p_mes, interval '1 month') g
      left join public.negocios_meses n on n.mes = g::date
    ), serie as (
      select m.mes, m.fechado_em is not null and not (m.fechamento ? 'consolidado') legado,
        coalesce(m.fechamento -> 'resumo', m.dados -> 'financas') financas,
        coalesce((select jsonb_agg(jsonb_build_object('categoria', k->>'categoria', 'bruto', k->'bruto', 'liquido', k->'liquido',
          'registros', k->'registros')) from jsonb_array_elements(m.dados->'kiwify') k), '[]'::jsonb) kiwify,
        coalesce((select jsonb_agg(jsonb_build_object('categoria', e->>'categoria', 'bruto', e->'bruto',
          'liquido', e->'liquido', 'taxas', e->'taxas')) from jsonb_array_elements(m.dados->'externos') e), '[]'::jsonb) externos
      from meses m
    )
    select jsonb_build_object(
      'atual', (select dados || jsonb_build_object('legado', fechado_em is not null and not (fechamento ? 'consolidado')) from meses where mes = p_mes),
      'anterior', (select dados || jsonb_build_object('legado', fechado_em is not null and not (fechamento ? 'consolidado')) from meses where mes = (p_mes - interval '1 month')::date),
      'mensal', (select jsonb_agg(to_jsonb(s) order by mes) from serie s)
    )
  );
end;
$$;

create or replace function public.painel_negocios_consolidado_editar(p_mes date, p_acao text, p_dados jsonb)
returns void language plpgsql security definer set search_path = ''
as $$
declare
  receita public.negocios_receitas_externas;
  medicao public.negocios_medicoes;
  v_categoria text := p_dados ->> 'categoria';
  v_meta numeric := (p_dados ->> 'meta')::numeric;
begin
  perform public.negocios_autorizar(p_mes);
  insert into public.negocios_meses(mes) values (p_mes) on conflict (mes) do nothing;
  perform 1 from public.negocios_meses where mes = p_mes for update;
  if exists (select 1 from public.negocios_meses where mes = p_mes and fechado_em is not null) then
    raise exception 'Este mês já está fechado.';
  end if;

  case p_acao
    when 'receita' then
      receita := jsonb_populate_record(null::public.negocios_receitas_externas, p_dados);
      receita.referencia := lower(btrim(receita.referencia));
      receita.item := coalesce(nullif(lower(btrim(receita.item)), ''), '1');
      if receita.dia is null or receita.dia < p_mes or receita.dia >= p_mes + interval '1 month' then
        raise exception 'A data do pedido deve pertencer ao mês selecionado.';
      end if;
      if receita.canal !~ '^[a-z-]+:(pago|organico|indefinido)$' then raise exception 'Canal inválido.'; end if;
      perform pg_advisory_xact_lock(hashtextextended(receita.plataforma || '/' || receita.referencia, 0));
      if exists (
        select 1 from public.negocios_receitas_externas e
        where e.plataforma = receita.plataforma and e.referencia = receita.referencia
          and e.id is distinct from receita.id
          and (e.dia <> receita.dia or e.canal <> receita.canal or (e.categoria = 'afiliado') <> (receita.categoria = 'afiliado'))
      ) then
        raise exception 'Os itens do mesmo pedido precisam ter a mesma data, o mesmo canal e o mesmo tipo de receita (venda ou comissão).';
      end if;
      if receita.id is null then
        insert into public.negocios_receitas_externas (plataforma, referencia, item, dia, categoria, produto, nome, canal,
          bruto, liquido, taxas, mercadoria, embalagem, frete)
        values (receita.plataforma, receita.referencia, receita.item, receita.dia, receita.categoria, receita.produto, btrim(receita.nome),
          receita.canal, receita.bruto, receita.liquido, receita.taxas, receita.mercadoria, receita.embalagem, receita.frete)
        on conflict (plataforma, referencia, item) do nothing;
        if not found then raise exception 'Este item já foi registrado para a plataforma e a referência. Edite o registro existente.'; end if;
      else
        update public.negocios_receitas_externas set dia = receita.dia, categoria = receita.categoria,
          produto = receita.produto, nome = btrim(receita.nome), canal = receita.canal, bruto = receita.bruto,
          liquido = receita.liquido, taxas = receita.taxas, mercadoria = receita.mercadoria,
          embalagem = receita.embalagem, frete = receita.frete
        where id = receita.id and plataforma = receita.plataforma and referencia = receita.referencia and item = receita.item
          and dia >= p_mes and dia < p_mes + interval '1 month';
        if not found then raise exception 'Lançamento não encontrado neste mês.'; end if;
      end if;
    when 'remover_receita' then
      delete from public.negocios_receitas_externas where id = (p_dados ->> 'id')::uuid
        and dia >= p_mes and dia < p_mes + interval '1 month';
      if not found then raise exception 'Lançamento não encontrado neste mês.'; end if;
    when 'medicao', 'remover_medicao' then
      medicao := jsonb_populate_record(null::public.negocios_medicoes, p_dados);
      if medicao.produto is null or medicao.produto !~ '^([a-z0-9][a-z0-9._:-]{0,159})?$'
        or medicao.canal is null or medicao.canal !~ '^([a-z-]+:(pago|organico|indefinido))?$' then
        raise exception 'Escopo inválido.';
      end if;
      if p_acao = 'remover_medicao' then
        delete from public.negocios_medicoes where mes = p_mes and produto = medicao.produto and canal = medicao.canal;
      else
        insert into public.negocios_medicoes (mes, produto, canal, visitantes, cliques, novos_clientes, publicidade, fonte)
        values (p_mes, medicao.produto, medicao.canal, medicao.visitantes, medicao.cliques, medicao.novos_clientes,
          medicao.publicidade, btrim(medicao.fonte))
        on conflict (mes, produto, canal) do update set
          visitantes = excluded.visitantes, cliques = excluded.cliques, novos_clientes = excluded.novos_clientes,
          publicidade = excluded.publicidade, fonte = excluded.fonte;
      end if;
    when 'meta_categoria' then
      if v_categoria is null or v_categoria not in ('digital', 'fisico', 'afiliado') then
        raise exception 'Categoria inválida.';
      end if;
      if v_meta is null then
        delete from public.negocios_metas_categoria where mes = p_mes and categoria = v_categoria;
      else
        if v_meta <= 0 or v_meta > 9999999999.99 or scale(v_meta) > 2 then raise exception 'Meta inválida.'; end if;
        insert into public.negocios_metas_categoria(mes, categoria, meta) values (p_mes, v_categoria, v_meta)
        on conflict (mes, categoria) do update set meta = excluded.meta;
      end if;
    when 'estornos_externos' then
      if v_meta is not null and (v_meta < 0 or v_meta > 9999999999.99 or scale(v_meta) > 2) then
        raise exception 'Informe o total debitado nos extratos externos, com até duas casas decimais.';
      end if;
      update public.negocios_meses set estornos_externos = v_meta where mes = p_mes;
    when 'meta_consolidada' then
      if v_meta is not null and (v_meta <= 0 or v_meta > 9999999999.99 or scale(v_meta) > 2) then
        raise exception 'Meta inválida.';
      end if;
      update public.negocios_meses set meta_consolidada = v_meta where mes = p_mes;
    else raise exception 'Ação inválida.';
  end case;
end;
$$;

revoke all on function public.negocios_preservar_dados_comerciais(), public.negocios_consolidado_mes(date, boolean),
  public.negocios_consolidado_snapshot(), public.painel_negocios_consolidado(date),
  public.painel_negocios_consolidado_editar(date, text, jsonb) from public, anon, authenticated;
grant execute on function public.negocios_preservar_dados_comerciais() to service_role;
grant execute on function public.painel_negocios_consolidado(date),
  public.painel_negocios_consolidado_editar(date, text, jsonb) to authenticated;

commit;
