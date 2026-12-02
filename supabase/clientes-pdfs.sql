-- Aplicar antes do deploy que publica /painel/clientes.
-- Registra apenas downloads futuros, sem alterar as tabelas de estatísticas anônimas.
begin;

create table if not exists public.cliente_pdfs (
  conta uuid not null references auth.users(id) on delete cascade,
  arquivo text not null check (length(arquivo) between 5 and 240),
  total bigint not null default 1 check (total > 0),
  primary key (conta, arquivo)
);

alter table public.cliente_pdfs enable row level security;
revoke all on public.cliente_pdfs from public, anon, authenticated;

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
  insert into public.cliente_pdfs(conta, arquivo) values (conta_atual, p_arquivo)
    on conflict (conta, arquivo) do update set total = public.cliente_pdfs.total + 1;
end;
$$;

create or replace function public.painel_clientes_pdfs(
  p_email text default '', p_deslocamento integer default 0
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'stephaniekamarryas@gmail.com' then
    raise exception 'sem acesso' using errcode = '42501';
  end if;
  return coalesce((
    select jsonb_agg(to_jsonb(relatorio) order by relatorio.email, relatorio.id)
    from (
      select u.id, u.email, coalesce(pdfs.total, 0) total, pdfs.distintos
      from (
        select id, email from auth.users
        where email is not null and email <> ''
          and strpos(lower(email), lower(left(btrim(coalesce(p_email, '')), 254))) > 0
        order by email, id
        offset greatest(coalesce(p_deslocamento, 0), 0) limit 31
      ) u
      cross join lateral (
        select sum(total) total, count(*) distintos from public.cliente_pdfs where conta = u.id
      ) pdfs
    ) relatorio
  ), '[]'::jsonb);
end;
$$;

create or replace function public.painel_pdfs_da_conta(p_conta uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'stephaniekamarryas@gmail.com' then
    raise exception 'sem acesso' using errcode = '42501';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('arquivo', arquivo, 'total', total) order by total desc, arquivo)
    from public.cliente_pdfs where conta = p_conta
  ), '[]'::jsonb);
end;
$$;

revoke all on function public.registrar_pdf_da_conta(text), public.painel_clientes_pdfs(text, integer),
  public.painel_pdfs_da_conta(uuid) from public, anon, authenticated;
grant execute on function public.registrar_pdf_da_conta(text), public.painel_clientes_pdfs(text, integer),
  public.painel_pdfs_da_conta(uuid) to authenticated;

commit;
