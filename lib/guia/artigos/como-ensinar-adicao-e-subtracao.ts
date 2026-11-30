import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "como-ensinar-adicao-e-subtracao",
  caminho: "/duvidas/como-ensinar-adicao-e-subtracao",
  tema: "matematica",
  emoji: "➕",
  pergunta: "Como ensinar adição e subtração em casa?",
  titulo: "Como ensinar adição e subtração em casa: do concreto à conta armada",
  descricao: "Como ensinar a somar e subtrair em casa: objetos, desenhos e reta numérica antes da conta armada, as ideias de juntar, tirar, comparar e completar, o “vai um” com palitos e jogos para treinar.",
  resposta: "Comece com objetos (juntar e tirar tampinhas), passe para desenhos e para a reta numérica e só depois para a conta armada. Use problemas do dia a dia, nomeie as ideias com palavras simples (juntar, tirar, quanto falta) e treine as continhas básicas um pouco todo dia, até a criança não precisar mais contar nos dedos.",
  explicacao: [
    { kick: "como", h: "Do concreto ao abstrato", p: [
      "O guia de práticas para alunos com dificuldade em matemática do Institute of Education Sciences, dos Estados Unidos, recomenda usar representações concretas (objetos) e semiconcretas (desenhos), usar a reta numérica, ensinar a linguagem matemática com clareza e incluir atividades curtas para ganhar rapidez nos fatos básicos. É um bom roteiro também para ensinar em casa.",
      "Na prática: a criança primeiro junta e tira objetos de verdade, depois desenha bolinhas e risquinhos, depois pula na reta numérica e, por fim, escreve a conta. Pular etapas é a causa mais comum de “decorar sem entender”.",
    ] },
    { kick: "as ideias", h: "Somar e subtrair não é uma ideia só", cards: [
      ["Juntar", "Tenho 3 carrinhos e meu irmão tem 2. Quantos temos juntos?"],
      ["Acrescentar", "Tinha 5 figurinhas e ganhei 3. Com quantas fiquei?"],
      ["Tirar", "Havia 8 biscoitos e comemos 3. Quantos sobraram?"],
      ["Comparar", "Eu tenho 7 balas e você tem 4. Quantas eu tenho a mais?"],
      ["Completar", "Tenho 6 reais e o livro custa 10. Quanto falta?"],
    ] },
    { kick: "2º ano", h: "O “vai um” e o “empresta um”", p: ["A conta armada com reagrupamento só faz sentido quando a criança entende dezenas e unidades. Amarre palitos de 10 em 10 com elástico: 10 palitos soltos viram 1 amarradinho (o “vai um”), e 1 amarradinho pode ser desamarrado em 10 soltos (o “empresta um”). Com o material na mão, a regra deixa de ser mágica."] },
  ],
  exemplos: { h: "Matemática do dia a dia", lista: [
    "No mercado: “se levarmos 2 iogurtes e 3 bananas, são quantas coisas?”",
    "Na mesa: “somos 5 e só tem 3 pratos; quantos faltam?”",
    "No jogo: somar os pontos de dois dados ou do boliche de garrafas.",
    "No calendário: “faltam quantos dias para o seu aniversário?”",
    "No troco: “paguei com 10 e custou 7; quanto volta?”",
  ] },
  teste: { href: "/diagnostico", botao: "Fazer o diagnóstico gratuito", texto: "Em 5 minutos, o diagnóstico mostra em que fase a criança está em Matemática, para você saber se começa pelos objetos, pela reta numérica ou pela conta armada." },
  emCasa: [
    "Tenha à mão tampinhas, palitos ou grãos para contar e montar as continhas.",
    "Desenhe uma reta numérica de 0 a 20 no chão com fita e brinquem de pular para somar e voltar para subtrair.",
    "Treine 5 minutos por dia as continhas até 10 com cartões ou jogos, sem pressão.",
    "Peça para a criança inventar problemas para você resolver.",
  ],
  recomendados: ["viva:juntar-e-tirar", "juntar-e-tirar", "treino-juntar-e-tirar", "separar-e-comparar", "mao:boliche-de-garrafas", "mao:mercadinho-em-casa", "mao:banco-da-familia", "contar-ate-cem"],
  faq: [
    ["Pode contar nos dedos?", "Pode, principalmente no começo: os dedos são um material concreto. Com o tempo e o treino, as continhas mais simples passam a sair de memória e os dedos ficam para as contas maiores."],
    ["Quando ensinar a conta armada?", "Depois que a criança entende dezenas e unidades, em geral no 2º ano. Antes disso, objetos, desenhos e reta numérica funcionam melhor."],
    ["Meu filho erra o “vai um”. Como ajudar?", "Volte aos palitos amarrados de 10 em 10 e faça a mesma conta com o material e no papel, lado a lado, até ele perceber o que o “1” que sobe representa."],
  ],
  referencias: [REF.iesMat, REF.bncc],
  atualizado: "2026-11-30",
  publicado: "2026-11-30",
  relacionados: ["/duvidas/senso-numerico", "/duvidas/dificuldade-em-matematica", "/duvidas/o-que-a-crianca-aprende-no-1-ano", "/duvidas/o-que-a-crianca-aprende-no-2-ano"],
};
export default artigo;
