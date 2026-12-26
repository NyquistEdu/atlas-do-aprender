import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "como-ensinar-a-tabuada",
  caminho: "/duvidas/como-ensinar-a-tabuada",
  tema: "matematica",
  emoji: "✖️",
  pergunta: "Como ensinar a tabuada de forma divertida?",
  titulo: "Como ensinar a tabuada de forma divertida, com jogos em casa",
  descricao: "Como ensinar a tabuada sem decoreba: entender a multiplicação como grupos iguais, uma ordem que facilita (2, 10, 5, 4…), treino curto e espaçado e jogos para fazer em casa.",
  resposta: "Primeiro a criança precisa entender o que é multiplicar: juntar grupos iguais. Depois, memorizar aos poucos, começando pelas tabuadas mais fáceis (2, 10 e 5), com jogos rápidos e alguns minutos de treino todos os dias, revendo as que já sabe. Decorar tudo de uma vez, sem entender, costuma não durar.",
  explicacao: [
    { kick: "entender", h: "Entender antes de decorar", p: [
      "3 × 4 quer dizer 3 grupos de 4. A criança entende isso montando grupos com objetos, desenhando linhas e colunas (3 fileiras de 4 bolinhas) e dando saltos iguais na reta numérica (0, 4, 8, 12). Representações concretas e a reta numérica estão entre as recomendações do guia de práticas do Institute of Education Sciences para quem tem dificuldade em matemática.",
      "Entendendo, ela descobre atalhos: 3 × 4 é igual a 4 × 3 (a ordem não muda o resultado), o que corta pela metade o que precisa memorizar.",
    ] },
    { kick: "a ordem", h: "Uma ordem que facilita", lista: [
      "Tabuada do 2: é o dobro.",
      "Tabuada do 10: é só acrescentar um zero.",
      "Tabuada do 5: é a metade da do 10.",
      "Tabuada do 4: é o dobro do dobro.",
      "Tabuada do 9: é a do 10 menos uma vez o número (9 × 6 = 60 − 6).",
      "Depois, 3, 6, 8 e 7, usando as que ela já sabe (6 × 7 = 5 × 7 + 7).",
    ] },
    { kick: "memorizar", h: "Treino curto, espaçado e com desafio", p: [
      "Dois princípios ajudam a memorizar: espaçar o treino em vários dias e tentar lembrar sozinho antes de olhar a resposta (Dunlosky e colegas, 2013). O guia do IES também recomenda atividades curtas cronometradas para ganhar rapidez. Em casa, o desafio funciona melhor contra o próprio recorde do que contra outra pessoa.",
    ] },
  ],
  exemplos: { h: "Jogos para treinar a tabuada", lista: [
    "Batalha da multiplicação: cada um vira duas cartas de baralho e multiplica; quem tiver o maior resultado leva as cartas.",
    "Bingo da tabuada: as cartelas têm resultados; quem canta fala a conta (“6 vezes 7”).",
    "Caixa de ovos: coloque grãos nas cavidades para montar 3 grupos de 4, 2 grupos de 6…",
    "Amarelinha dos saltos: pular de 3 em 3, falando os números.",
    "Desafio de 1 minuto: quantas contas de uma tabuada ela acerta em 1 minuto? Anote e tente bater o recorde no dia seguinte.",
  ] },
  teste: { href: "/diagnostico", botao: "Fazer o diagnóstico gratuito", texto: "Antes de começar pela tabuada, vale ver se a base (somas, dezenas e unidades) está firme. O diagnóstico mostra isso em 5 minutos." },
  emCasa: [
    "Escolha uma tabuada por semana e revise as anteriores todos os dias, em 5 minutos.",
    "Deixe à vista um quadro com as tabuadas que ela já domina, pintando cada nova conquista.",
    "Use situações reais: 4 pacotes com 6 biscoitos, 3 carros com 5 pessoas.",
    "Evite a pressão: errar faz parte, e o objetivo é melhorar em relação a ontem.",
  ],
  recomendados: ["mao:caixa-de-ovos-da-tabuada", "mao:mudas-em-fileiras", "mao:figurinhas-em-pacotes", "viva:divide-ai", "divide-ai"],
  faq: [
    ["Com que idade a criança aprende a tabuada?", "A BNCC prevê a multiplicação a partir do 2º ano e a construção dos fatos básicos da multiplicação, as tabuadas, no 3º ano. É comum a memorização ainda estar se firmando no 4º ano."],
    ["Música da tabuada funciona?", "Pode ajudar a lembrar, mas não substitui entender o que é multiplicar. Use como apoio, junto com os objetos e os jogos."],
    ["Cronometrar deixa a criança ansiosa?", "Se for curto, leve e contra o próprio recorde, costuma motivar. Se a criança fica muito tensa, deixe o relógio de lado por um tempo e volte aos jogos."],
  ],
  referencias: [REF.iesMat, REF.dunlosky, REF.bncc],
  atualizado: "2026-11-30",
  publicado: "2026-11-30",
  relacionados: ["/geradores/tabuada", "/laboratorios/multiplicacao", "/duvidas/dificuldade-em-matematica", "/duvidas/como-ensinar-adicao-e-subtracao", "/duvidas/o-que-a-crianca-aprende-no-3-ano", "/duvidas/jogos-de-tabuleiro-para-aprender"],
};
export default artigo;
