-- Plano de 30 dias criado pela própria família a partir do diagnóstico (/diagnostico → /meu-plano).
-- Rodar no SQL Editor do Supabase. Sem isto o site continua funcionando, mas o plano criado pela família
-- fica só no navegador dela (o banco recusa a gravação) e some ao trocar de aparelho.

-- 1) A família pode criar plano para o PRÓPRIO e-mail, e só do tipo "diagnostico". Alterar planos continua só com a administradora.
drop policy if exists "familia cria o proprio plano do diagnostico" on public.planos;
create policy "familia cria o proprio plano do diagnostico" on public.planos
  for insert to authenticated
  with check (lower(email) = lower(auth.jwt() ->> 'email') and dados ->> 'origem' = 'diagnostico');

-- Os eventos de plano são instalados por acessos.sql.
