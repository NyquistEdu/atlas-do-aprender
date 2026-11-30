import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "dificuldade-em-matematica",
  caminho: "/duvidas/dificuldade-em-matematica",
  tema: "matematica",
  emoji: "🧮",
  pergunta: "Meu filho tem dificuldade em matemática. O que fazer?",
  titulo: "Meu filho tem dificuldade em matemática: onde está a lacuna e como ajudar em casa",
  descricao: "Como descobrir onde está a dificuldade em matemática (senso numérico, dezenas e unidades, continhas básicas, interpretação de problemas), o que a pesquisa recomenda e como ajudar em casa, 15 minutos por dia.",
  resposta: "Descubra onde está a lacuna: muitas vezes é algo de anos anteriores, como entender dezenas e unidades ou saber as continhas básicas. Volte ao concreto, com objetos e desenhos, treine pouco e todo dia e converse com a escola. Se a dificuldade é grande e continua mesmo com apoio, vale uma avaliação.",
  explicacao: [
    { kick: "entender", h: "Onde a dificuldade costuma estar", cards: [
      ["Senso numérico", "Não ter noção de quanto é cada número, comparar e estimar. Habilidades com números no início da escola preveem o desempenho nos anos seguintes (Jordan e colegas, 2009)."],
      ["Dezenas e unidades", "Sem entender que o 3 de 35 vale 30, a conta armada vira uma regra sem sentido."],
      ["Continhas básicas", "Contar nos dedos até 7 + 8 consome a atenção que a criança precisaria para o resto do problema."],
      ["Ler o problema", "Muitas vezes a criança sabe a conta, mas não entende o que o enunciado pede."],
      ["Frações", "No 3º ao 5º ano, é comum travar em frações sem ter visto e manipulado partes de verdade."],
    ] },
    { kick: "a pesquisa", h: "O que a pesquisa recomenda", lista: [
      "Ensinar de forma sistemática, um passo de cada vez, com exemplos e prática.",
      "Usar uma linguagem matemática clara e pedir que a criança explique como pensou.",
      "Usar objetos e desenhos antes dos símbolos.",
      "Usar a reta numérica para números, operações e frações.",
      "Ensinar a ler e interpretar problemas, reconhecendo o tipo de situação.",
      "Incluir atividades curtas e cronometradas para ganhar rapidez nos fatos básicos.",
    ], p: ["O guia do Institute of Education Sciences para alunos com dificuldade em matemática nos anos iniciais traz seis recomendações, e todas cabem numa rotina de 15 minutos em casa:"] },
  ],
  exemplos: { h: "Como descobrir onde está a lacuna", numerada: [
    "Peça para contar 20 objetos e dizer quantos são. Depois, para comparar dois grupos.",
    "Pergunte quanto vale cada algarismo de um número, como 47 (4 dezenas e 7 unidades).",
    "Faça 10 continhas de somar até 10 e observe se ela conta nos dedos ou já sabe de cabeça.",
    "Leia um problema curto e peça para ela contar com as próprias palavras o que ele pergunta, antes de fazer a conta.",
    "Volte um ano no conteúdo até encontrar o ponto em que ela acerta com segurança. É dali que o treino começa.",
  ] },
  teste: { href: "/diagnostico", botao: "Fazer o diagnóstico gratuito", texto: "Em 5 minutos, o diagnóstico mostra em que fase a criança está em Matemática e indica o tema e o material para recomeçar." },
  emCasa: [
    "15 minutos por dia, começando pelo ponto em que ela acerta, para terminar sempre com sucesso.",
    "Objetos à mão: tampinhas, palitos, dinheiro de brinquedo, régua.",
    "Matemática da vida real: receitas, troco, calendário, placar de jogo.",
    "Fale de matemática sem drama: evite dizer que “matemática é difícil” ou que “ninguém aqui é bom de conta”.",
    "Peça para ela explicar como pensou. O erro mostra onde está a dúvida.",
  ],
  recomendados: ["viva:contar-ate-cem", "viva:juntar-e-tirar", "viva:divide-ai", "separar-e-comparar", "juntar-e-tirar", "divide-ai", "mao:mercadinho-em-casa", "contar-ate-cem", "medir-o-mundo", "pedaco-por-pedaco"],
  ajuda: "Se, mesmo com apoio regular por alguns meses, a criança continua com muita dificuldade para entender quantidades simples, comparar números ou guardar as continhas básicas, converse com a escola e procure uma avaliação com psicopedagogo ou neuropsicólogo. Dificuldades específicas, como a discalculia, só podem ser identificadas por profissionais.",
  faq: [
    ["Pode ser discalculia?", "Pode, mas é bem menos comum do que lacunas de aprendizagem. Antes de pensar em um transtorno, vale verificar a base e oferecer alguns meses de treino direcionado. Se a dificuldade continuar, só uma avaliação profissional pode dizer."],
    ["Devo ensinar do jeito que eu aprendi?", "Pergunte à professora como a escola está ensinando, para não confundir a criança. Em casa, objetos, desenhos e jogos funcionam com qualquer método."],
    ["Meu filho diz que odeia matemática. E agora?", "Volte a algo em que ele acerta, use jogos e situações reais e elogie o esforço e a estratégia. A vontade costuma voltar junto com as pequenas vitórias."],
  ],
  referencias: [REF.iesMat, REF.jordan, REF.bncc],
  atualizado: "2026-11-30",
  publicado: "2026-11-30",
  relacionados: ["/duvidas/senso-numerico", "/duvidas/como-ensinar-adicao-e-subtracao", "/duvidas/como-ensinar-a-tabuada", "/duvidas/quanto-tempo-estudar-em-casa"],
};
export default artigo;
