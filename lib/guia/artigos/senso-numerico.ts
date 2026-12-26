import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "senso-numerico",
  caminho: "/duvidas/senso-numerico",
  tema: "matematica",
  emoji: "🔢",
  pergunta: "Como desenvolver o senso numérico da criança?",
  titulo: "Senso numérico: atividades e brincadeiras para fazer em casa",
  descricao: "O que é senso numérico, por que ele prevê o desempenho em matemática nos anos seguintes e atividades simples para casa: contar, comparar, estimar, jogos de trilha numerada e dados.",
  resposta: "Senso numérico é a intimidade com os números: saber quanto é cada um, comparar, estimar e perceber como eles se relacionam (5 é 2 mais 3, 10 é o dobro de 5). Ele se desenvolve com contagem no dia a dia, jogos de tabuleiro com casas numeradas, comparação de quantidades e estimativas antes de contar.",
  explicacao: [
    { kick: "por quê", h: "Por que vale investir cedo", p: [
      "Um estudo que acompanhou crianças do jardim de infância até o 3º ano, nos Estados Unidos, mostrou que as habilidades com números no início da escola previam tanto o nível em matemática quanto o ritmo de crescimento nos anos seguintes (Jordan e colegas, 2009).",
      "E a boa notícia é que isso se treina brincando. Em outro estudo, quatro sessões de 15 minutos de um jogo de tabuleiro simples, com casas numeradas de 1 a 10 em linha, melhoraram a noção de grandeza dos números de crianças pequenas; o mesmo jogo com cores, em vez de números, não teve esse efeito (Siegler e Ramani, 2008).",
    ] },
    { kick: "o que é", h: "As peças do senso numérico", cards: [
      ["Contar com sentido", "Um número para cada objeto, e o último número dito é a quantidade total."],
      ["Reconhecer sem contar", "Ver 3 ou 4 pontos de um dado e saber quantos são, sem contar um por um."],
      ["Comparar", "Saber quem tem mais, quem tem menos e quanto a mais."],
      ["Compor e decompor", "Perceber que 7 pode ser 5 + 2, 4 + 3 ou 10 − 3."],
      ["Reta numérica", "Ver os números em ordem e a distância entre eles: 8 está mais perto de 10 do que de 0."],
      ["Estimar", "Arriscar um número razoável antes de contar e depois conferir."],
    ] },
  ],
  exemplos: { h: "Atividades para o dia a dia", lista: [
    "Trilha numerada: desenhe uma trilha de 1 a 20 e jogue com um dado, falando o número de cada casa ao andar.",
    "Quantos tem? Antes de contar as uvas do prato, cada um arrisca um palpite.",
    "Caça aos números: procurar números em placas, casas e ônibus durante um passeio.",
    "Mostra rápido: mostre uma carta de dominó por 2 segundos e pergunte quantos pontos tinha.",
    "Formas de fazer 10: com 10 tampinhas e dois potes, descubram todas as maneiras de dividir.",
  ] },
  teste: { href: "/diagnostico", botao: "Fazer o diagnóstico gratuito", texto: "O diagnóstico mostra em 5 minutos em que fase a criança está em Matemática e indica por onde começar." },
  emCasa: [
    "Conte em voz alta com a criança o que aparecer: degraus, pratos, carros de uma cor.",
    "Jogue jogos com dados e casas numeradas várias vezes por semana.",
    "Peça estimativas antes de contar e comemore os palpites que chegaram perto.",
    "Use as palavras da matemática: mais, menos, o dobro, a metade, quantos faltam.",
  ],
  recomendados: ["viva:contar-ate-cem", "viva:separar-e-comparar", "separar-e-comparar", "treino-separar-e-comparar", "mao:caca-ao-numero-na-rua", "mao:estimar-graos-no-pote", "mao:boliche-de-garrafas", "contar-ate-cem"],
  faq: [
    ["Saber contar até 100 é ter senso numérico?", "Não necessariamente. Recitar os números é diferente de entender quantidades. Uma criança pode contar até 100 e não saber se 8 é maior que 6 sem contar tudo de novo."],
    ["Que jogos ajudam?", "Trilhas com casas numeradas, dominó, jogos de dados e de cartas com números. O importante é falar os números em voz alta durante o jogo."],
    ["A partir de que idade dá para trabalhar?", "Desde a educação infantil, com contagem e comparação no dia a dia. No 1º ano, a BNCC aprofunda os números até 100."],
  ],
  referencias: [REF.jordan, REF.siegler, REF.iesMat],
  atualizado: "2026-11-30",
  publicado: "2026-11-30",
  relacionados: ["/geradores/dezenas-e-unidades", "/duvidas/como-ensinar-adicao-e-subtracao", "/duvidas/dificuldade-em-matematica", "/duvidas/jogos-de-tabuleiro-para-aprender", "/duvidas/o-que-a-crianca-aprende-no-1-ano"],
};
export default artigo;
