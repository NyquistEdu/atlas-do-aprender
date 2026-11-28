-- Quem fez o teste de fluência e pediu o resultado por e-mail (com ou sem conta).
-- Rode uma vez no Supabase: SQL Editor > New query > colar > Run.
-- Só o servidor do site (chave de serviço, na Vercel) lê e grava esta tabela.
create table if not exists public.leads_fluencia (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) <= 254),
  perfil text not null check (perfil in ('pre', 'iniciante', 'fluente')),
  ppm integer not null default 0 check (ppm between 0 and 400),
  quer boolean not null default true,
  token uuid not null default gen_random_uuid() unique,
  enviados jsonb not null default '{}'::jsonb check (pg_column_size(enviados) <= 5000),
  inicio timestamptz not null default now(),
  consentimento_em timestamptz not null default now(),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
alter table public.leads_fluencia enable row level security;
revoke all on public.leads_fluencia from anon, authenticated;
