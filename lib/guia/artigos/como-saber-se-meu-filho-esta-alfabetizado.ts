import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "como-saber-se-meu-filho-esta-alfabetizado",
  caminho: "/duvidas/como-saber-se-meu-filho-esta-alfabetizado",
  tema: "alfabetizacao",
  emoji: "✅",
  pergunta: "Como saber se meu filho está alfabetizado?",
  titulo: "Como saber se meu filho está alfabetizado: o que o MEC considera e um teste para fazer em casa",
  descricao: "O que é uma criança alfabetizada segundo o critério do MEC/Inep para o fim do 2º ano, as fases do caminho até lá e um teste caseiro em 5 passos para ver em que ponto a criança está.",
  resposta: "Uma criança alfabetizada lê sozinha palavras, frases e textos curtos que nunca viu, entende o que leu e escreve palavras e pequenos textos que outra pessoa consegue ler, mesmo com erros de ortografia. Essa é a referência usada pelo MEC para o fim do 2º ano.",
  explicacao: [
    { kick: "o critério", h: "O que o MEC considera estar alfabetizado", p: [
      "Para medir a alfabetização no país, o Inep definiu um ponto de corte na escala do Saeb do 2º ano (743 pontos), a partir da pesquisa Alfabetiza Brasil, de 2023. Uma criança nesse ponto consegue ler palavras, frases e textos curtos, localizar informações explícitas em textos de até seis linhas (como bilhetes e trechos de contos) e tirar conclusões de textos que misturam imagem e palavra, como tirinhas e cartazes.",
      "Na escrita, ela escreve corretamente palavras em que cada som corresponde a uma letra e produz textos do dia a dia, como um bilhete, ainda que com erros de ortografia ou de separação das palavras. A BNCC prevê que a alfabetização se complete até o fim do 2º ano.",
    ] },
    { kick: "o caminho", h: "As fases até a criança ler com autonomia", p: ["A pesquisadora Linnea Ehri descreve o caminho da leitura de palavras em fases que se sobrepõem, como ondas. Elas ajudam a entender o que a criança já faz:"], cards: [
      ["Antes das letras", "Reconhece palavras pela aparência ou pelo contexto, como o logotipo de uma marca, sem usar as letras."],
      ["Letras parciais", "Usa algumas letras, em geral a primeira e a última, para adivinhar a palavra. Confunde palavras parecidas."],
      ["Alfabética completa", "Liga todas as letras aos seus sons, lê palavras novas juntando os sons e escreve como fala."],
      ["Consolidada", "Reconhece pedaços maiores (sílabas, terminações) e lê com rapidez, inclusive palavras longas."],
    ] },
  ],
  exemplos: { h: "Um teste caseiro em 5 passos", numerada: [
    "Palavras: peça para ler PATO, BOLA, CASA e depois PRATO, CHAVE, FLOR. Observe se ela junta os sons ou adivinha.",
    "Palavras inventadas: peça para ler TIBO, LAFE e MUPE. Como não existem, mostram se ela realmente junta os sons ou só reconhece palavras que já conhece.",
    "Texto curto: um bilhete de 4 a 6 linhas que ela nunca viu. Depois, uma pergunta cuja resposta está no texto e outra que pede para pensar além dele.",
    "Ditado: cinco palavras e uma frase curta. Vale olhar se outra pessoa consegue ler, e não se a ortografia está perfeita.",
    "Escrita livre: um bilhete para alguém da família, do jeito dela.",
  ] },
  teste: { href: "/fluencia", botao: "Fazer o teste de fluência leitora", texto: "O teste de fluência faz esse retrato em 10 minutos: lista de palavras, palavras inventadas, um texto curto com perguntas e o perfil de leitor (pré-leitor, iniciante ou fluente). Se a criança ainda não lê, comece pelo teste de consciência fonológica." },
  emCasa: [
    "Leia em voz alta para a criança todos os dias, apontando as palavras de vez em quando.",
    "Deixe que ela leia o que está pela casa: rótulos, placas, listas e recados.",
    "Escrevam juntos bilhetes de verdade e deixe que ela escreva do jeito dela antes de corrigir.",
    "Refaça o teste caseiro a cada mês e anote o que mudou.",
  ],
  recomendados: ["/consciencia-fonologica", "brincar-com-as-palavras", "alem-do-ba-be-bi", "ler-bonito", "escrever-o-nome", "ler-o-que-eu-sei", "primeiras-leituras"],
  ajuda: "Se no fim do 2º ano a criança ainda não lê palavras simples, ou se a leitura não avança mesmo com prática diária, converse com a escola e procure uma avaliação com fonoaudiólogo ou psicopedagogo.",
  faq: [
    ["Até quando a criança deve estar alfabetizada?", "A BNCC prevê a alfabetização consolidada até o fim do 2º ano do ensino fundamental, por volta dos 7 ou 8 anos. No 1º ano, é normal a leitura ainda estar começando."],
    ["Ler silabando já é estar alfabetizado?", "É um passo importante, mas ainda não. A criança alfabetizada lê palavras e frases com autonomia e entende o que leu. A leitura silabada vai ficando mais rápida com treino."],
    ["Se ela escreve com muitos erros de ortografia, não está alfabetizada?", "Não é isso que define. Escrever “caza” no lugar de “casa” mostra que ela já entendeu que as letras representam sons. A ortografia se aprende nos anos seguintes."],
  ],
  referencias: [REF.inepAlfabetiza, REF.bncc, REF.ehri, REF.pna],
  atualizado: "2026-11-30",
  publicado: "2026-11-30",
  relacionados: ["/duvidas/como-alfabetizar-meu-filho-em-casa", "/duvidas/quantas-palavras-por-minuto", "/duvidas/o-que-a-crianca-aprende-no-2-ano", "/duvidas/crianca-no-3-ano-nao-sabe-ler"],
};
export default artigo;
