-- Lista de aviso único do material da Candura 19. Executar antes de publicar o botão.
-- No lançamento, configure OLIMPIADA_CANDURA19_MATERIAL na Vercel com o slug do kit publicado.
-- O cron usa CRON_SECRET, a chave de serviço e o Brevo, já usados pelo Atlas.
begin;

create table if not exists public.avisos_candura19 (
  user_id uuid primary key references auth.users (id) on delete cascade,
  token uuid not null default gen_random_uuid() unique,
  pedido_em timestamptz not null default now(),
  reservado_em timestamptz,
  enviado_em timestamptz
);

alter table public.avisos_candura19 enable row level security;
revoke all on public.avisos_candura19 from public, anon, authenticated;
grant select (user_id, enviado_em), insert (user_id), delete on public.avisos_candura19 to authenticated;
grant all on public.avisos_candura19 to service_role;

drop policy if exists candura_ver_proprio on public.avisos_candura19;
create policy candura_ver_proprio on public.avisos_candura19 for select to authenticated
  using ((select auth.uid()) = user_id);
drop policy if exists candura_solicitar_proprio on public.avisos_candura19;
create policy candura_solicitar_proprio on public.avisos_candura19 for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists candura_cancelar_proprio on public.avisos_candura19;
create policy candura_cancelar_proprio on public.avisos_candura19 for delete to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.reservar_avisos_candura19()
returns table (user_id uuid, token uuid, reservado_em timestamptz)
language sql
set search_path = ''
as $$
  with candidatos as (
    select a.user_id
    from public.avisos_candura19 a
    where a.enviado_em is null
      and (a.reservado_em is null or a.reservado_em < now() - interval '15 minutes')
    order by a.pedido_em
    limit 25
    for update skip locked
  )
  update public.avisos_candura19 a
  set reservado_em = now()
  from candidatos c
  where a.user_id = c.user_id
  returning a.user_id, a.token, a.reservado_em;
$$;

revoke all on function public.reservar_avisos_candura19() from public, anon, authenticated;
grant execute on function public.reservar_avisos_candura19() to service_role;

commit;
