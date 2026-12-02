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

-- As funções do painel são instaladas exclusivamente por periodo-painel.sql.
