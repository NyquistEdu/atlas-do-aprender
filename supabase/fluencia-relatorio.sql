-- Teste de fluência: relatório por e-mail separado da autorização de marketing.
-- Rode no Supabase: SQL Editor > New query > colar tudo > Run. Pode rodar de novo sem problema.
-- Depende de: leads-fluencia.sql. Rode também acessos.sql (novos eventos do funil em contar).
--
-- leads_fluencia ganha:
--   marketing     → a pessoa marcou "quero receber dicas, novidades e recomendações de materiais".
--                   Só quem tem marketing = true entra na sequência de dicas e oferta do motor de e-mails.
--   marketing_em  → quando autorizou.
--   formulario    → 'antigo' (aceitou "até três e-mails com dicas e a indicação de um programa pago")
--                   ou 'v2' (formulário novo). Os dias 12 e 30 só saem para 'v2'.
-- Quem já estava na lista entrou pelo formulário antigo, que exigia esse aceite: fica com marketing = true
-- e formulario = 'antigo' (recebe só o que foi prometido: resultado, duas dicas e uma oferta).
begin;

alter table public.leads_fluencia add column if not exists marketing boolean;
alter table public.leads_fluencia add column if not exists marketing_em timestamptz;
alter table public.leads_fluencia add column if not exists formulario text;
update public.leads_fluencia set marketing = true, marketing_em = coalesce(marketing_em, consentimento_em), formulario = 'antigo'
  where marketing is null;
alter table public.leads_fluencia alter column marketing set default false;
alter table public.leads_fluencia alter column marketing set not null;
alter table public.leads_fluencia alter column formulario set default 'v2';
update public.leads_fluencia set formulario = 'antigo' where formulario is null;
alter table public.leads_fluencia alter column formulario set not null;
alter table public.leads_fluencia drop constraint if exists leads_fluencia_formulario_check;
alter table public.leads_fluencia add constraint leads_fluencia_formulario_check check (formulario in ('antigo', 'v2'));

commit;
