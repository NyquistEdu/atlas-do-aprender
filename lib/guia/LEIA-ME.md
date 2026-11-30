# Guia dos Pais: como publicar um artigo

Não há banco de dados nem painel: cada artigo é um arquivo TypeScript.

1. Copie `lib/guia/artigos/preparar-para-o-proximo-ano.ts` com o novo slug no nome.
2. Preencha os campos (o formato está em `lib/guia/tipos.ts`):
   - `pergunta`: a dúvida como os pais escrevem no Google (vira o título da página).
   - `titulo` (opcional): título para o Google, se for diferente da pergunta.
   - `resposta`: 2 ou 3 frases que respondem logo de cara.
   - `explicacao`: seções com `p` (parágrafos), `lista`, `numerada` ou `cards`.
   - `exemplos`, `emCasa`, `teste`, `ajuda`, `faq`: opcionais.
   - `recomendados`: slugs do catálogo (`"ler-bonito"`), jogos (`"viva:ouvir-as-letras"`), atividades (`"mao:telefone-de-lata"`) ou testes (`"/fluencia"`). A página separa sozinha em testes, materiais gratuitos e kits pagos, com o preço do catálogo.
   - `referencias`: só fontes abertas e conferidas. As já conferidas estão em `REF` (`lib/guia/tipos.ts`).
   - `atualizado` (AAAA-MM-DD) e `relacionados` (caminhos de outras páginas).
3. Registre o artigo em `lib/guia/artigos/index.ts`.

O artigo aparece em `/duvidas/<slug>`, no Guia dos Pais (`/guia-dos-pais`), no sitemap e na busca do site.
Antes de criar um artigo, procure no Guia dos Pais se o assunto já existe: é melhor aprofundar a página que já tem impressões no Google do que criar outra parecida.
