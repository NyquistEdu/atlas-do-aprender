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

commit;
