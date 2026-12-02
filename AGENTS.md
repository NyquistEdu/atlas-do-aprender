# AGENTS.md · regras para quem programa no Atlas do Aprender

Este arquivo vale para qualquer assistente de IA (ChatGPT/Codex, Claude e outros) e para pessoas que mexem neste repositório. Leia inteiro antes da primeira tarefa.

O Atlas do Aprender (https://www.atlasdoaprender.com.br) é um sistema de formação infantil, da alfabetização ao 5º ano, criado por **Stephanie Kamarry**. Fale com ela em **português**.

## 1. Como trabalhar junto (mais de um assistente no mesmo repositório)

Dois assistentes trabalham neste repositório ao mesmo tempo. Para um não desfazer o trabalho do outro:

- **Antes de cada tarefa:** `git pull` (ou `git fetch` + `git rebase origin/main`). Nunca comece de uma cópia antiga.
- **Nunca use `git push --force`** nem reescreva o histórico do `main`. Se o push for recusado, puxe, junte as mudanças e envie de novo.
- **A Vercel publica automaticamente cada commit no `main`.** Tudo o que vai para o `main` entra no ar em poucos minutos. Por isso:
  - rode `npm run build` antes de enviar; não envie com erro de build;
  - mudanças grandes (reestruturar páginas, trocar dependências, mexer no login ou no banco) vão num ramo próprio com pull request, para a Stephanie aprovar.
- **Commits pequenos e com mensagem em português**, dizendo o que mudou e por quê. Um assunto por commit.
- **Não reformate arquivos inteiros** nem renomeie coisas sem necessidade: isso gera conflito com o outro assistente.
- **Antes de sobrescrever um arquivo, leia-o.** Edite o trecho necessário; não reescreva de memória.
- **Banco de dados (Supabase):** toda mudança de tabela, função ou permissão fica salva como arquivo em `supabase/` (um `.sql` por assunto, com comentário explicando como rodar). Não altere o banco só pelo painel do Supabase sem deixar o arquivo.
- **Segredos nunca no código.** Chaves e tokens ficam nas variáveis de ambiente da Vercel (ver seção 6). A Stephanie não tem acesso à Vercel; quem configura é um aluno dela.

### Quem cuida de quê

A divisão é por assunto **e por arquivo**: cada um mexe nos arquivos da sua área sem precisar avisar. Nos arquivos compartilhados, avise a Stephanie antes, faça uma mudança pequena e envie logo.

| Área | Quem | Arquivos principais |
| --- | --- | --- |
| Estratégia comercial, marketing e campanhas | ChatGPT | `ferramentas/pinterest/`, `lib/emails/modelos.ts`, `lib/novidades.ts`, `public/pins/`, `public/emails/` |
| SEO e crescimento orgânico | ChatGPT | títulos e descrições (`metadata`) das páginas de conteúdo, sinônimos em `lib/busca.ts` |
| Guia dos Pais (conteúdo dos artigos) | ChatGPT | `lib/guia/artigos/` (um arquivo por artigo), textos de `lib/duvidas.ts` e `lib/preocupacoes.ts` |
| Melhorias na conversão | ChatGPT | páginas de venda, como `app/duende-tico/`, e textos de oferta |
| Produção de apostilas e treinos | Claude | PDFs e imagens em `public/apostilas/`, `public/apostilas-pdf/` |
| Laboratórios interativos | Claude | `app/vivas/`, `lib/viva.ts`, `lib/vivasLista.ts`, `lib/vivasSeo.ts`, `components/viva/` |
| Funcionalidades pedagógicas | Claude | trilhas (`lib/data.ts`), diagnóstico, testes (`/fluencia`, `/consciencia-fonologica`), Olhar Atento, plano (`lib/plano*.ts`), diário, chefões, `data/mao-na-massa.json` |
| Manutenção estrutural | Claude | `app/layout.tsx`, login, `app/api/`, `lib/contagem.ts`, `lib/supabase.ts`, dependências (`package.json`) |
| Revisão cruzada de código | os dois | quem não escreveu revisa o pull request antes de entrar no `main` |

**Arquivos compartilhados (avisar antes de mexer):**
- `lib/apostilas.ts` (catálogo, preços e checkouts) e `lib/linhas.ts`;
- `lib/guia/tipos.ts`, `lib/guia/index.ts` e `components/ArtigoGuia.tsx` (o formato do artigo: `/duvidas` e `/habilidades` dependem dele);
- `app/apostilas/[slug]/page.tsx` (página de produto: conversão e conteúdo pedagógico na mesma página);
- `components/Header.tsx`, `app/globals.css`, `next.config.mjs` (redirecionamentos), `app/sitemap.ts`;
- `app/painel/` e tudo em `supabase/` (banco de dados);
- `app/privacidade/page.tsx` e este `AGENTS.md`.

**Contas de fora do repositório** (Meta Ads, Pinterest, Kiwify, Search Console, Supabase, Vercel, Instagram): quem planeja pode ser qualquer um, mas quem executa é quem tem acesso no momento, e só depois de combinar com a Stephanie, para ninguém mexer na mesma campanha ou configuração. Gestão financeira fica fora do repositório.

## 2. Regras de conteúdo (obrigatórias)

- **Não usar a marca "Kumon"** em nenhum lugar.
- **Nada de nomes nem rostos dos filhos da Stephanie no site.** Nomes fictícios são permitidos. (No Instagram ela decide; no site, não.)
- **Todo download de PDF exige login** (componente `BaixarComLogin`). O download gratuito não deve ser dificultado além disso.
- **Não reproduzir textos protegidos por direitos autorais** (livros, letras de música, poemas modernos).
- **Não inventar** recursos, estatísticas, depoimentos, avaliações, números de usuários ou materiais que não existem. Não criar categorias vazias. Não recomendar produto que ainda não existe.
- **Avaliações e testes do Atlas são educativos**, não diagnósticos clínicos. Sempre que falar de dificuldade, indicar quando procurar um profissional.
- **Referências científicas só verificáveis**: cite apenas o que foi aberto e conferido (as já conferidas estão em `REF`, em `lib/guia/tipos.ts`).
- **Preços e economia:** só mostrar desconto ou economia quando puder ser calculado com os preços reais do catálogo.
- **Preservar todas as URLs existentes.** Se uma página mudar de endereço, criar redirecionamento 301 em `next.config.mjs`.
- **Não criar páginas só para aumentar a quantidade de conteúdo indexado** e não duplicar páginas: antes de criar, verifique se o assunto já existe (Guia dos Pais, `/duvidas`, `/habilidades`, trilhas).
- **Linguagem:** português do Brasil, frases curtas e claras, tom acolhedor de professora e mãe. Escrever para famílias, não para especialistas.

## 3. Mapa do projeto

Next.js 14 (App Router), TypeScript, Supabase (login por link no e-mail, banco e funções), Vercel (hospedagem), Kiwify (vendas).

| Onde | O que é |
| --- | --- |
| `lib/data.ts` | Trilhas: matérias, anos e temas (BNCC). |
| `lib/apostilas.ts` | Catálogo: `APOSTILAS` (apostilas e kits pagos ou grátis), `KITS`, `GRATUITOS` (treinos diários e materiais grátis), `TREINOS_DO_KIT` (treinos que vêm no kit pago). Preço, checkout da Kiwify e arquivo PDF ficam aqui. |
| `lib/linhas.ts` | As três linhas: Atlas Essencial, Atlas Habilidades, Atlas Especial; `cartaoDe(ref)` monta o cartão de qualquer material. |
| `lib/guia/` | **Guia dos Pais**: formato `Artigo` (`tipos.ts`), registro (`index.ts`) e um arquivo por artigo novo em `artigos/`. Como publicar: `lib/guia/LEIA-ME.md`. |
| `lib/duvidas.ts` | Artigos de `/duvidas/<slug>` (inclui "o que a criança aprende em cada ano"). |
| `lib/preocupacoes.ts` | Guias de `/habilidades/<slug>` (troca de letras, lê devagar…). |
| `components/ArtigoGuia.tsx` | Página de artigo do Guia dos Pais (mesma ordem em todos). |
| `data/mao-na-massa.json` | Atividades mão na massa (`/mao-na-massa/<slug>`). |
| `lib/vivasLista.ts`, `app/vivas/` | Laboratórios (jogos interativos por tema). |
| `lib/plano.ts`, `lib/planoAutomatico.ts` | Planejamento de estudos (`/meu-plano`, `/planejamento`). |
| `lib/contagem.ts` | Estatísticas anônimas (função `contar` no Supabase) e uso por família logada (`marcar_uso`). |
| `app/painel/` | Painel da administradora (só o e-mail dela acessa; as funções `painel_*` no banco conferem isso). |
| `app/api/kiwify/route.ts` | Webhook de vendas da Kiwify (assinatura HMAC com `KIWIFY_TOKEN`). |
| `app/api/emails/` | E-mails automáticos (Brevo). |
| `lib/busca.ts` | Busca do site, com sinônimos. |
| `supabase/` | Todo o SQL do banco, um arquivo por assunto. |
| `ferramentas/` | Scripts de apoio (pins do Pinterest, prompts de fotos etc.), fora do site. |

## 4. Regras do catálogo e das vendas

- A primeira apostila (com treino) de cada série e matéria é **grátis**; as demais custam **R$ 9,90** e o treino diário vem junto no kit.
- Material pago não tem PDF público em `public/`: a entrega é pela área de membros da Kiwify.
- Os botões de compra usam o componente `Comprar` (acrescenta a origem da visita ao link da Kiwify).
- Ao mudar preço ou tornar algo pago/grátis, mude só em `lib/apostilas.ts`: páginas, cartões, plano e Guia dos Pais leem dali.

## 5. Privacidade e estatísticas

- As estatísticas do site são anônimas (`contagens`), sem identificar a pessoa; não acrescente identificadores a elas.
- O uso por família (`uso_familia`) guarda só o **tipo** de uso por dia, para quem está logado. Não guardar arquivo, página nem resultado.
- Exceção aprovada pela Stephanie: `cliente_pdfs` guarda, por conta logada, quais PDFs gratuitos foram baixados e quantas vezes (só a administradora vê; apaga junto com a conta). Está explicado em `/privacidade`; não ampliar sem atualizar a página.
- Das vendas, guarda-se só um código irreversível do e-mail (HMAC). Nunca gravar e-mail, nome ou dados de pagamento da compradora.
- Qualquer coleta nova precisa ser explicada em `/privacidade` (`app/privacidade/page.tsx`).

## 6. Variáveis de ambiente (na Vercel, nunca no código)

`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CRON_SECRET`, `BREVO_API_KEY`, `KIWIFY_TOKEN`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`.

## 7. Antes de dizer que terminou

1. `npm run build` sem erros.
2. Abrir as páginas alteradas (no celular e no computador) e conferir que nada quebrou nem ficou com rolagem lateral.
3. Conferir que nenhuma URL antiga deixou de funcionar.
4. Depois do push, confirmar que o deploy da Vercel terminou com sucesso (`gh api repos/NyquistEdu/atlas-do-aprender/commits/<sha>/status`).
5. Contar à Stephanie, em português e em poucas linhas, o que mudou e o que ela precisa fazer (por exemplo, rodar um SQL no Supabase).
