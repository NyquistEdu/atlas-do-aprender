-- Motor central dos e-mails (/api/emails/motor). Aplicar ANTES do deploy que liga o motor.
-- Rode no Supabase: SQL Editor > New query > colar tudo > Run. Pode rodar de novo sem problema.
-- Depende de: emails.sql, leads-fluencia.sql, clientes-pdfs.sql.
--
-- 1) public.emails_envios: histórico único de todos os e-mails do motor (um registro por e-mail decidido).
--    A pessoa é identificada por "dest", o mesmo código irreversível do e-mail usado em vendas.comprador
--    (HMAC-SHA256 com KIWIFY_TOKEN, 32 caracteres). Não guarda o endereço de e-mail.
--    O índice único (dest, chave) para registros "reservado"/"enviado" impede que duas rotinas
--    simultâneas mandem o mesmo e-mail duas vezes.
-- 2) public.emails_rotina + emails_reservar_rotina/emails_liberar_rotina: só uma rotina por vez.
-- 3) cliente_pdfs ganha primeiro_em e ultimo_em, para o funil depois dos downloads gratuitos.
--    Os downloads anteriores ficam sem data e não disparam o funil.
-- Os registros antigos (preferencias_email.enviados e leads_fluencia.enviados) continuam valendo:
-- o motor lê os dois para não repetir nem reiniciar sequências.
begin;

create table if not exists public.emails_envios (
  id bigint generated always as identity primary key,
  dest text not null check (length(dest) between 16 and 64),
  user_id uuid references auth.users(id) on delete set null,
  lead_id uuid,
  fluxo text not null check (length(fluxo) between 1 and 40),
  chave text not null check (length(chave) between 1 and 120),
  categoria text not null check (categoria in ('marketing', 'transacional')),
  produto text,
  status text not null check (status in ('reservado', 'enviado', 'falhou')),
  erro text check (length(erro) <= 300),
  brevo_id text check (length(brevo_id) <= 200),
  criado_em timestamptz not null default now(),
  enviado_em timestamptz
);
create unique index if not exists emails_envios_unico on public.emails_envios (dest, chave) where status in ('reservado', 'enviado');
create index if not exists emails_envios_dest_idx on public.emails_envios (dest, enviado_em desc);
create index if not exists emails_envios_dia_idx on public.emails_envios (enviado_em);

alter table public.emails_envios enable row level security;
revoke all on public.emails_envios from public, anon, authenticated;
grant select, insert, update on public.emails_envios to service_role;

create table if not exists public.emails_rotina (
  id integer primary key check (id = 1),
  ocupada_ate timestamptz
);
insert into public.emails_rotina (id) values (1) on conflict (id) do nothing;
alter table public.emails_rotina enable row level security;
revoke all on public.emails_rotina from public, anon, authenticated;

-- Reserva a rotina por alguns minutos. Devolve false se outra execução está em andamento.
create or replace function public.emails_reservar_rotina(p_segundos integer default 240)
returns boolean language sql security definer set search_path = ''
as $$
  with r as (
    update public.emails_rotina set ocupada_ate = now() + make_interval(secs => greatest(30, least(coalesce(p_segundos, 240), 900)))
    where id = 1 and (ocupada_ate is null or ocupada_ate < now())
    returning 1
  ) select exists (select 1 from r)
$$;
create or replace function public.emails_liberar_rotina()
returns void language sql security definer set search_path = ''
as $$ update public.emails_rotina set ocupada_ate = null where id = 1 $$;
revoke all on function public.emails_reservar_rotina(integer), public.emails_liberar_rotina() from public, anon, authenticated;
grant execute on function public.emails_reservar_rotina(integer), public.emails_liberar_rotina() to service_role;

-- Datas dos downloads por conta (só os novos ganham data).
alter table public.cliente_pdfs add column if not exists primeiro_em timestamptz;
alter table public.cliente_pdfs add column if not exists ultimo_em timestamptz;
create index if not exists cliente_pdfs_ultimo_idx on public.cliente_pdfs (ultimo_em) where ultimo_em is not null;
grant select on public.cliente_pdfs to service_role;

create or replace function public.registrar_pdf_da_conta(p_arquivo text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  conta_atual uuid := auth.uid();
begin
  if conta_atual is null then
    raise exception 'sem acesso' using errcode = '42501';
  end if;
  if p_arquivo is null or length(p_arquivo) > 240
    or p_arquivo !~* '^(/[a-z0-9._%~-]+)+[.]pdf$'
    or p_arquivo ~ '(/|^)[.]{1,2}(/|$)' then
    return;
  end if;
  insert into public.cliente_pdfs(conta, arquivo, primeiro_em, ultimo_em) values (conta_atual, p_arquivo, now(), now())
    on conflict (conta, arquivo) do update set total = public.cliente_pdfs.total + 1,
      primeiro_em = coalesce(public.cliente_pdfs.primeiro_em, now()), ultimo_em = now();
end;
$$;
revoke all on function public.registrar_pdf_da_conta(text) from public, anon, authenticated;
grant execute on function public.registrar_pdf_da_conta(text) to authenticated;

-- O motor também cria a preferência (com o código de descadastro) de contas que nunca responderam.
alter table public.preferencias_email drop constraint if exists preferencias_email_origem_check;
alter table public.preferencias_email add constraint preferencias_email_origem_check
  check (origem in ('site', 'conta_antiga', 'sem_resposta'));

commit;
