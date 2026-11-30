-- Famílias no painel (/painel): cadastrada, ativada, ativa, recorrente, engajada, compradora e compradora recorrente.
-- Rode este arquivo no Supabase: SQL Editor > New query > colar tudo > Run. Pode rodar de novo sem problema.
--
-- 1) public.uso_familia: para quem está logado, guarda só o TIPO de uso por dia (baixou material, imprimiu
--    uma ficha, fez um teste, jogou um Laboratório, usou o Olhar Atento, fez um plano, visitou o site).
--    Não guarda o arquivo, a página nem o resultado.
-- 2) public.marcar_uso(tipo): a única forma de escrever na tabela (a própria família, logada).
-- 3) vendas.comprador: código irreversível do e-mail de quem comprou (o webhook calcula), para contar compradoras.
-- 4) public.painel_familias(dias): os números do painel, só para a administradora.

create table if not exists public.uso_familia (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  dia date not null default (now() at time zone 'America/Fortaleza')::date,
  tipo text not null check (tipo in ('download', 'impressao', 'teste_fluencia', 'teste_cf', 'diagnostico', 'olhar_atento', 'laboratorio', 'diario', 'plano', 'visita')),
  vezes integer not null default 1,
  primary key (user_id, dia, tipo)
);
alter table public.uso_familia enable row level security;
-- Sem políticas: ninguém lê nem escreve direto; só pelas funções abaixo.

create or replace function public.marcar_uso(p_tipo text)
returns void
language sql
security definer
set search_path = public
as $$
  insert into uso_familia (user_id, tipo)
  select auth.uid(), p_tipo
  where auth.uid() is not null
    and p_tipo in ('download', 'impressao', 'teste_fluencia', 'teste_cf', 'diagnostico', 'olhar_atento', 'laboratorio', 'diario', 'plano', 'visita')
  on conflict (user_id, dia, tipo) do update set vezes = least(uso_familia.vezes + 1, 10000);
$$;
revoke all on function public.marcar_uso(text) from public, anon;
grant execute on function public.marcar_uso(text) to authenticated;

alter table public.vendas add column if not exists comprador text;

create or replace function public.painel_familias(p_dias integer default 30)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, auth
as $$
declare
  hoje date := (now() at time zone 'America/Fortaleza')::date;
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
    dias_periodo as (select user_id, count(distinct d) as n from rec where d >= ini group by user_id),
    pagas as (select * from vendas where status ~* '(paid|approved|aprovad)')
    select jsonb_build_object(
      'limiar_engajada', limiar,
      'cadastradas', (select count(*) from auth.users where id is distinct from adm),
      'cadastradas_periodo', (select count(*) from auth.users where id is distinct from adm and (created_at at time zone 'America/Fortaleza')::date >= ini),
      'ativadas', (select count(distinct user_id) from rec),
      'ativadas_periodo', (select count(*) from (select user_id, min(d) as m from rec group by user_id) x where m >= ini),
      'ativas', (select count(*) from dias_periodo),
      'recorrentes', (select count(*) from dias_periodo where n >= 2),
      'engajadas', (select count(*) from dias_periodo where n >= limiar),
      'ativas7', (select count(distinct user_id) from rec where d >= hoje - 6),
      'ativas30', (select count(distinct user_id) from rec where d >= hoje - 29),
      'visitaram', (select count(distinct user_id) from usos where t = 'visita' and d >= ini and user_id is distinct from adm),
      'compradoras', (select count(distinct comprador) from pagas),
      'compradoras_periodo', (select count(distinct comprador) from pagas where dia >= ini),
      'compradoras_recorrentes', (select count(*) from (select comprador from pagas where comprador is not null group by comprador having count(distinct pedido) > 1) x),
      'pedidos_sem_comprador', (select count(*) from pagas where comprador is null),
      'por_tipo', coalesce((select jsonb_object_agg(t, n) from (
          select t, count(distinct user_id)::int as n from rec where d >= ini group by t) s), '{}'::jsonb),
      'semanas', coalesce((select jsonb_agg(jsonb_build_object('s', s, 'n', n) order by s) from (
          select hoje - 7 * k - 6 as s,
                 (select count(distinct user_id) from rec where d between hoje - 7 * k - 6 and hoje - 7 * k)::int as n
          from generate_series(0, 7) k) w), '[]'::jsonb)
    )
  );
end;
$$;
revoke all on function public.painel_familias(integer) from public, anon;
grant execute on function public.painel_familias(integer) to authenticated;
