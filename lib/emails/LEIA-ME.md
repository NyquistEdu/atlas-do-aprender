# E-mails do Atlas

## Arquitetura

- **Motor central** (`lib/emails/motor.ts`, puro, testado em `scripts/testar-emails.ts`): recebe a situação de cada pessoa e decide **no máximo um e-mail por pessoa por execução**.
- **Rota** `/api/emails/motor` (Vercel Cron, 10h15 e 13h15 de Fortaleza): carrega os dados, chama o motor, reserva cada envio em `emails_envios` (índice único impede duplicidade), envia pelo Brevo e grava o resultado. Só uma execução por vez (`emails_reservar_rotina`).
- **Histórico** `emails_envios` (SQL em `supabase/emails-motor.sql`). A pessoa é identificada pelo código irreversível do e-mail (o mesmo de `vendas.comprador`), sem guardar o endereço.
- **Registros antigos** (`preferencias_email.enviados` e `leads_fluencia.enviados`) continuam valendo: nada já enviado se repete e nenhuma sequência recomeça.
- **Recomendações** (`lib/emails/recomendacoes.ts`): ligam cada PDF grátis ao produto pago do mesmo tema ou da fase seguinte, a partir do catálogo.
- **Prévia** em `/painel/emails`: simulação do dia e prévia de cada modelo, com envio de teste só para a administradora.

## Regras

- No máximo 1 e-mail de marketing em 24 horas e 3 em 7 dias por pessoa (conta e teste de fluência com o mesmo e-mail são a mesma pessoa).
- Descadastro em qualquer lugar bloqueia todo marketing para aquele e-mail; o motor nunca reativa.
- Contas que nunca responderam ao convite de e-mails entram (decisão da Stephanie, 06/12/2026); a preferência com o link de descadastro é criada antes do primeiro envio.
- Não oferece produto já comprado nem reembolsado (cruzando `vendas.comprador` e o nome do produto da Kiwify com o catálogo).
- Campanhas (`lib/emails/campanhas.ts`) têm início e validade; vencidas nunca saem.
- Prioridade: campanha (90) > boas-vindas (85) > fluência dias 2–6 (75) > downloads (65–70) > novidades do mês (60) > fluência dias 12 e 30 (55) > cadastro (40–45) > sentimos sua falta (10).
- Limite diário global: `LIMITE_DIARIO` (150; o plano grátis do Brevo permite 300).
- Falha de envio: tenta de novo na próxima execução, até 3 vezes.
- Transacionais pedidos pela pessoa (relatório do teste de fluência, boas-vindas imediatas, aviso da Candura) continuam nas rotas próprias e não entram no limite.
- Teste de fluência: o resultado completo aparece na tela, sem e-mail. O plano grátis de 7 dias (dia 0, `lib/plano7dias.ts`) sai para quem pede; desde 09/12/2026, por decisão da Stephanie, pedir o plano já inclui os e-mails de marketing (aviso junto do botão), então todo pedido grava `leads_fluencia.marketing = true` e entra nas dicas e na oferta; os dias 12 e 30 só para o formulário novo (`formulario = v2`). Quem entrou pelo formulário antigo aceitou só "resultado + até três e-mails".

## Fluxos e gatilhos

| Fluxo | Gatilho | E-mails |
| --- | --- | --- |
| Cadastro | início da conta (contas com mais de 36 dias não recomeçam) | dias 0, 2*, 4*, 6, 8, 11**, 14, 21, 30 |
| Depois do download | PDF grátis baixado com a conta (materiais da mesma matéria e série viram um funil só) | dias 1, 3, 5*** |
| Teste de fluência | resultado pedido por e-mail | dias 2, 4, 6 (oferta), 12, 30 |
| Novidades do mês | dias 1 a 5 | 1 por mês |
| Sentimos sua falta | 21 dias sem uso | no máximo 1 a cada 30 dias |
| Campanhas | data marcada em `campanhas.ts` | 1 por campanha |

\* dispensado se a família já fez um teste (dia 2) ou já baixou material (dia 4).
\*\* só sai se o dia 8 apresentou um produto, e mostra o mesmo produto.
\*\*\* só quando o catálogo indica um produto ligado.

## Ativação gradual

1. Aplicar `supabase/emails-motor.sql` no Supabase.
2. Publicar com `MOTOR_MODO = "simulacao"` (`lib/emails/servidor.ts`). Nada muda para as famílias. Em `/painel/emails`, clicar em "Simular agora" e conferir números e assuntos. Usar "Enviar este exemplo para mim" em cada modelo.
3. `MOTOR_MODO = "teste"`: o motor envia de verdade, mas só para `MOTOR_TESTE`. As rotinas antigas continuam para as famílias.
4. `MOTOR_MODO = "ligado"`: o motor assume; as rotinas antigas `/api/emails/diario` e `/api/emails/fluencia` param sozinhas.

## Limitações

- "Enviado" quer dizer aceito pelo Brevo, não entregue. Entregas, aberturas e cliques ficam no painel do Brevo (ainda não integrados ao painel do Atlas).
- Os downloads feitos antes da migração não têm data e não disparam o funil.
- O cruzamento de compras depende do nome do produto na Kiwify conter o nome do catálogo.
