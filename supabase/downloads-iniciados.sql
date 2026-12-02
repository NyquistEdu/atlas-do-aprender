-- Aplicar depois de criar public.contagens e antes de publicar o código do PR.
-- Execute primeiro em um banco de teste. Pode ser reaplicado.
-- A série 'baixou' continua intacta. Nenhuma função anterior é substituída.
begin;

create or replace function public.contar_download_iniciado(p_detalhe text, p_origem text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.contagens (dia, evento, detalhe, origem, total)
  values ((now() at time zone 'America/Fortaleza')::date, 'download_iniciado',
          left(coalesce(p_detalhe, ''), 80), left(coalesce(p_origem, ''), 80), 1)
  on conflict (dia, evento, detalhe, origem)
  do update set total = public.contagens.total + 1;
$$;
revoke all on function public.contar_download_iniciado(text, text) from public;
grant execute on function public.contar_download_iniciado(text, text) to anon, authenticated;

create or replace function public.painel_downloads_inicio()
returns date
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'stephaniekamarryas@gmail.com' then
    raise exception 'sem acesso';
  end if;
  return (select min(dia) from public.contagens where evento = 'download_iniciado');
end;
$$;
revoke all on function public.painel_downloads_inicio() from public, anon;
grant execute on function public.painel_downloads_inicio() to authenticated;

-- Consulta separada para preservar o contrato do histórico (painel_downloads).
create or replace function public.painel_downloads_iniciados(p_dias integer default 30, p_ate integer default 0)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  inicio date := public.painel_downloads_inicio();
  hoje date := (now() at time zone 'America/Fortaleza')::date - greatest(0, least(coalesce(p_ate, 0), 3650));
  dias integer := greatest(1, least(coalesce(p_dias, 30), 3650));
begin
  return jsonb_build_object(
    'inicio', inicio,
    'linhas', coalesce((
      select jsonb_agg(jsonb_build_object('d', dia, 'k', detalhe, 'n', n) order by dia desc, n desc, detalhe)
      from (select dia, detalhe, sum(total) n from public.contagens
            where evento = 'download_iniciado' and dia between hoje - (dias - 1) and hoje
            group by dia, detalhe) registros
    ), '[]'::jsonb)
  );
end;
$$;
revoke all on function public.painel_downloads_iniciados(integer, integer) from public, anon;
grant execute on function public.painel_downloads_iniciados(integer, integer) to authenticated;

commit;
