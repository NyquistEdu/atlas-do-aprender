-- Painel: filtro de período "hoje", "ontem", "7 dias", "30 dias"...
-- Rode este arquivo no Supabase: SQL Editor > New query > colar tudo > Run.
-- As quatro funções do painel ganham p_ate (quantos dias antes de hoje o período termina: 0 = hoje, 1 = ontem).
-- As versões antigas, só com p_dias, são apagadas para não haver duas com o mesmo nome.

begin;

drop function if exists public.painel_dados(integer);
drop function if exists public.painel_downloads(integer);
drop function if exists public.painel_vendas(integer);
drop function if exists public.painel_familias(integer);

create or replace function public.painel_dados(p_dias integer default 30, p_ate integer default 0)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, auth
as $$
declare
  -- p_ate: quantos dias antes de hoje o período termina (0 = hoje, 1 = ontem)
  hoje date := (now() at time zone 'America/Fortaleza')::date - greatest(0, least(coalesce(p_ate, 0), 3650));
  ini date;
  ini_ant date;
  r jsonb;
  fl_testes int := 0;
  fl_criancas int := 0;
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'stephaniekamarryas@gmail.com' then
    raise exception 'sem acesso';
  end if;
  p_dias := greatest(1, least(coalesce(p_dias, 30), 3650));
  ini := hoje - (p_dias - 1);
  ini_ant := ini - p_dias;
  if to_regclass('public.fluencia') is not null then
    execute 'select count(*)::int, count(distinct (user_id, lower(crianca)))::int from public.fluencia' into fl_testes, fl_criancas;
  end if;

  select jsonb_build_object(
    'hoje', hoje,
    'inicio', ini,
    'dias', p_dias,
    'desde', (select min(dia) from contagens),
    'cadastro_origem_desde', (select min(dia) from contagens where evento = 'cadastro' and origem like 'c1|%'),
    'origens_desde', (select min(dia) from contagens where origem like 'v2|%'),
    -- totais por dia e evento (período atual + o anterior, para comparar)
    'serie', coalesce((select jsonb_agg(jsonb_build_object('d', dia, 'e', evento, 'n', n) order by dia)
      from (select dia, evento, sum(total)::int as n from contagens where dia >= ini_ant and dia <= hoje group by 1, 2) s), '[]'::jsonb),
    -- totais por origem e evento no período
    'origens', coalesce((select jsonb_agg(jsonb_build_object('o', o, 'e', evento, 'n', n))
      from (select coalesce(nullif(origem, ''), 'direto') as o, evento, sum(total)::int as n
            from contagens where dia >= ini and dia <= hoje group by 1, 2) s), '[]'::jsonb),
    -- totais por detalhe (apostila, arquivo, página de entrada...) no período
    'detalhes', coalesce((select jsonb_agg(jsonb_build_object('e', evento, 'k', detalhe, 'n', n))
      from (select evento, detalhe, sum(total)::int as n from contagens
            where dia >= ini and dia <= hoje and detalhe <> '' group by 1, 2 order by 3 desc limit 3000) s), '[]'::jsonb),
    'contas', jsonb_build_object(
      'total', (select count(*) from auth.users),
      'entraram', (select count(*) from auth.users where last_sign_in_at is not null),
      'com_crianca', (select count(distinct user_id) from criancas),
      'ativas7', (select count(distinct user_id) from (
          select user_id from diario where criado_em >= now() - interval '7 days'
          union all select user_id from progresso where feito_em >= hoje - 6) x),
      'ativas30', (select count(distinct user_id) from (
          select user_id from diario where criado_em >= now() - interval '30 days'
          union all select user_id from progresso where feito_em >= hoje - 29) x),
      'por_dia', coalesce((select jsonb_agg(jsonb_build_object('d', d, 'n', n) order by d)
        from (select (created_at at time zone 'America/Fortaleza')::date as d, count(*)::int as n
              from auth.users where (created_at at time zone 'America/Fortaleza')::date between ini_ant and hoje group by 1) s), '[]'::jsonb)
    ),
    'uso', jsonb_build_object(
      'criancas', (select count(*) from criancas),
      'temas', (select count(*) from progresso where chave ~ '^(por|mat|cie)[1-5]-[0-9]+$'),
      'temas_periodo', (select count(*) from progresso where chave ~ '^(por|mat|cie)[1-5]-[0-9]+$' and feito_em between ini and hoje),
      'andamento', (select count(*) from progresso where chave like 'andamento|%'),
      'livros', (select count(*) from progresso where chave like 'livro|%'),
      'registros', (select count(*) from diario),
      'registros_periodo', (select count(*) from diario where data between ini and hoje),
      'minutos_periodo', (select coalesce(sum(minutos), 0) from diario where data between ini and hoje),
      'planos_ativos', (select count(*) from planos where ativo)
    ),
    'historico', jsonb_build_object(
      -- testes de fluência salvos por famílias com conta (desde o início)
      'fluencia_testes', fl_testes,
      'fluencia_criancas', fl_criancas,
      -- vitórias no chefão das Fases Vivas registradas no diário (desde o início), por fase
      'chefao', coalesce((select jsonb_object_agg(f, n) from (
          select regexp_replace(titulo, '^Fase Viva (.*): venceu o chefão$', '\1') as f, count(*)::int as n
          from diario where titulo like 'Fase Viva %: venceu o chefão' group by 1) s), '{}'::jsonb)
    ),
    'pedidos', jsonb_build_object(
      'planejamento', coalesce((select jsonb_object_agg(status, n) from (select status, count(*)::int as n from pedidos_planejamento group by 1) s), '{}'::jsonb),
      'apostila', coalesce((select jsonb_object_agg(status, n) from (select status, count(*)::int as n from pedidos_apostila group by 1) s), '{}'::jsonb)
    )
  ) into r;
  return r;
end;
$$;
revoke all on function public.painel_dados(integer, integer) from public, anon;
grant execute on function public.painel_dados(integer, integer) to authenticated;

create or replace function public.painel_downloads(p_dias integer default 30, p_ate integer default 0)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, auth
as $$
declare
  hoje date := (now() at time zone 'America/Fortaleza')::date - greatest(0, least(coalesce(p_ate, 0), 3650));
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'stephaniekamarryas@gmail.com' then
    raise exception 'sem acesso';
  end if;
  p_dias := greatest(1, least(coalesce(p_dias, 30), 3650));
  return coalesce((select jsonb_agg(jsonb_build_object('d', dia, 'k', detalhe, 'n', n) order by dia desc, n desc)
    from (select dia, coalesce(nullif(detalhe, ''), '(sem nome)') as detalhe, sum(total)::int as n
          from contagens
          where evento = 'baixou' and dia between hoje - (p_dias - 1) and hoje
          group by 1, 2) s), '[]'::jsonb);
end;
$$;
revoke all on function public.painel_downloads(integer, integer) from public, anon;
grant execute on function public.painel_downloads(integer, integer) to authenticated;

create or replace function public.painel_vendas(p_dias integer default 30, p_ate integer default 0)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, auth
as $$
declare
  hoje date := (now() at time zone 'America/Fortaleza')::date - greatest(0, least(coalesce(p_ate, 0), 3650));
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'stephaniekamarryas@gmail.com' then
    raise exception 'sem acesso';
  end if;
  p_dias := greatest(1, least(coalesce(p_dias, 30), 3650));
  return coalesce((select jsonb_agg(jsonb_build_object('d', dia, 'p', produto, 's', status, 'v', valor, 'l', liquido, 'm', metodo, 'o', origem) order by dia desc)
    from vendas where dia between hoje - (p_dias - 1) and hoje), '[]'::jsonb);
end;
$$;
revoke all on function public.painel_vendas(integer, integer) from public, anon;
grant execute on function public.painel_vendas(integer, integer) to authenticated;

create or replace function public.painel_familias(p_dias integer default 30, p_ate integer default 0)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, auth
as $$
declare
  hoje date := (now() at time zone 'America/Fortaleza')::date - greatest(0, least(coalesce(p_ate, 0), 3650));
  ini date;
  adm uuid;
  limiar integer;
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'stephaniekamarryas@gmail.com' then
    raise exception 'sem acesso';
  end if;
  p_dias := greatest(1, least(coalesce(p_dias, 30), 3650));
  ini := hoje - (p_dias - 1);
  -- Engajada: usou em pelo menos 1 dia por semana, em média, no período (mínimo de 4 dias diferentes)
  limiar := greatest(4, ceil(p_dias / 7.0)::int);
  select id into adm from auth.users where lower(email) = 'stephaniekamarryas@gmail.com';

  return (
    with usos as (
      select user_id, (criado_em at time zone 'America/Fortaleza')::date as d, 'diario' as t from diario
      union all select user_id, feito_em, 'diario' from progresso
      union all select user_id, dia, tipo from uso_familia
      union all select user_id, (criado_em at time zone 'America/Fortaleza')::date, 'teste_fluencia' from fluencia
      union all select user_id, (criado_em at time zone 'America/Fortaleza')::date, 'comunidade' from conquistas
      union all select user_id, (criado_em at time zone 'America/Fortaleza')::date, 'comunidade' from dicas
      union all select user_id, (criado_em at time zone 'America/Fortaleza')::date, 'comunidade' from perguntas
      union all select u.id, (p.criado_em at time zone 'America/Fortaleza')::date, 'plano'
        from planos p join auth.users u on lower(u.email) = lower(p.email)
      union all select u.id, (p.criado_em at time zone 'America/Fortaleza')::date, 'plano'
        from pedidos_planejamento p join auth.users u on lower(u.email) = lower(p.email)
    ),
    -- recurso pedagógico = tudo menos a simples visita; a conta da administradora fica de fora
    rec as (select * from usos where t <> 'visita' and user_id is distinct from adm),
    dias_periodo as (select user_id, count(distinct d) as n from rec where d between ini and hoje group by user_id),
    pagas as (select * from vendas where status ~* '(paid|approved|aprovad)')
    select jsonb_build_object(
      'limiar_engajada', limiar,
      'cadastradas', (select count(*) from auth.users where id is distinct from adm and (created_at at time zone 'America/Fortaleza')::date <= hoje),
      'cadastradas_periodo', (select count(*) from auth.users where id is distinct from adm and (created_at at time zone 'America/Fortaleza')::date between ini and hoje),
      'ativadas', (select count(distinct user_id) from rec where d <= hoje),
      'ativadas_periodo', (select count(*) from (select user_id, min(d) as m from rec where d <= hoje group by user_id) x where m between ini and hoje),
      'ativas', (select count(*) from dias_periodo),
      'recorrentes', (select count(*) from dias_periodo where n >= 2),
      'engajadas', (select count(*) from dias_periodo where n >= limiar),
      'ativas7', (select count(distinct user_id) from rec where d between hoje - 6 and hoje),
      'ativas30', (select count(distinct user_id) from rec where d between hoje - 29 and hoje),
      'visitaram', (select count(distinct user_id) from usos where t = 'visita' and d between ini and hoje and user_id is distinct from adm),
      'compradoras', (select count(distinct comprador) from pagas where dia <= hoje),
      'compradoras_periodo', (select count(distinct comprador) from pagas where dia between ini and hoje),
      'compradoras_recorrentes', (select count(*) from (select comprador from pagas where comprador is not null group by comprador having count(distinct pedido) > 1) x),
      'pedidos_sem_comprador', (select count(*) from pagas where comprador is null),
      'por_tipo', coalesce((select jsonb_object_agg(t, n) from (
          select t, count(distinct user_id)::int as n from rec where d between ini and hoje group by t) s), '{}'::jsonb),
      'semanas', coalesce((select jsonb_agg(jsonb_build_object('s', s, 'n', n) order by s) from (
          select hoje - 7 * k - 6 as s,
                 (select count(distinct user_id) from rec where d between hoje - 7 * k - 6 and hoje - 7 * k)::int as n
          from generate_series(0, 7) k) w), '[]'::jsonb)
    )
  );
end;
$$;
revoke all on function public.painel_familias(integer, integer) from public, anon;
grant execute on function public.painel_familias(integer, integer) to authenticated;

commit;
