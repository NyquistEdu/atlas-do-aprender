-- Vendas da Kiwify no painel (/painel). Rode este arquivo uma vez no Supabase (SQL Editor > New query > Run).
-- A Kiwify avisa cada pedido em /api/kiwify (webhook). Guardamos só o pedido, o produto, o status, os valores
-- e a origem da campanha (utm). Nenhum dado da pessoa compradora (nome, e-mail, CPF, telefone) é guardado.

create table if not exists public.vendas (
  pedido      text primary key,
  dia         date not null,
  produto_id  text,
  produto     text,
  status      text,
  valor       numeric(10,2),
  liquido     numeric(10,2),
  metodo      text,
  origem      text,
  criado      timestamptz not null default now(),
  atualizado  timestamptz not null default now()
);
alter table public.vendas enable row level security; -- sem políticas: só o servidor (chave de serviço) escreve e lê direto

create or replace function public.painel_vendas(p_dias integer default 30)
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
  return coalesce((select jsonb_agg(jsonb_build_object('d', dia, 'p', produto, 's', status, 'v', valor, 'l', liquido, 'm', metodo, 'o', origem) order by dia desc)
    from vendas where dia >= hoje - (p_dias - 1)), '[]'::jsonb);
end;
$$;
revoke all on function public.painel_vendas(integer) from public, anon;
grant execute on function public.painel_vendas(integer) to authenticated;
