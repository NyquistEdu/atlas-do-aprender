-- Painel: aquisição por canal (Google, assistentes de IA, redes, direto...).
-- Rode este arquivo no Supabase: SQL Editor > New query > colar tudo > Run. Pode rodar mais de uma vez.
--
-- Não cria tabela nem coleta nada novo: só lê as contagens anônimas que já existem
-- (evento "visita" = página de entrada da sessão; evento "comprar" = clique no botão Comprar),
-- agrupadas por origem e por página. As vendas continuam vindo de painel_vendas.

create or replace function public.painel_aquisicao(p_dias integer default 30, p_ate integer default 0)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, auth
as $$
declare
  hoje date := (now() at time zone 'America/Fortaleza')::date - greatest(0, least(coalesce(p_ate, 0), 3650));
  ini date;
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'stephaniekamarryas@gmail.com' then
    raise exception 'sem acesso';
  end if;
  p_dias := greatest(1, least(coalesce(p_dias, 30), 3650));
  ini := hoje - (p_dias - 1);
  return jsonb_build_object(
    'inicio', ini,
    'hoje', hoje,
    'origens_desde', (select min(dia) from contagens where origem like 'v2|%'),
    'linhas', coalesce((select jsonb_agg(jsonb_build_object('e', evento, 'o', o, 'k', detalhe, 'n', n))
      from (select evento, coalesce(nullif(origem, ''), 'direto') as o, detalhe, sum(total)::int as n
            from contagens
            where dia between ini and hoje and evento in ('visita', 'comprar')
            group by 1, 2, 3
            order by 4 desc
            limit 5000) s), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.painel_aquisicao(integer, integer) from public, anon;
grant execute on function public.painel_aquisicao(integer, integer) to authenticated;
