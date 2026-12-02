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

-- As funções do painel são instaladas exclusivamente por periodo-painel.sql.
