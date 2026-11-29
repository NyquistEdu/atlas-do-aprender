-- Downloads por dia no painel (/painel): o que foi baixado em cada dia.
-- Rode este arquivo uma vez no Supabase: SQL Editor > New query > colar tudo > Run.
-- Só lê a tabela de contagens (totais anônimos por dia e arquivo). Nenhum e-mail ou dado de família.

create or replace function public.painel_downloads(p_dias integer default 30)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, auth
as $$
declare
  hoje date := (now() at time zone 'America/Fortaleza')::date;
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'stephaniekamarryas@gmail.com' then
    raise exception 'sem acesso';
  end if;
  p_dias := greatest(1, least(coalesce(p_dias, 30), 3650));
  return coalesce((select jsonb_agg(jsonb_build_object('d', dia, 'k', detalhe, 'n', n) order by dia desc, n desc)
    from (select dia, coalesce(nullif(detalhe, ''), '(sem nome)') as detalhe, sum(total)::int as n
          from contagens
          where evento = 'baixou' and dia >= hoje - (p_dias - 1)
          group by 1, 2) s), '[]'::jsonb);
end;
$$;
revoke all on function public.painel_downloads(integer) from public, anon;
grant execute on function public.painel_downloads(integer) to authenticated;
