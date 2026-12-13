import type { Artigo } from "../tipos";
import { guiaFracoes } from "./base-fracoes";
export default {
  ...guiaFracoes(4),
  pergunta: "Como ensinar frações equivalentes de forma lúdica",
  titulo: "Frações equivalentes | Como ensinar com peças",
  descricao: "Mostre por que 1/2 = 2/4 = 3/6 com peças, tiras de papel e a reta. Atividades lúdicas de equivalência com exemplos e respostas.",
  resposta: "Faça dois desenhos de inteiros iguais. Pinte metade de um e divida cada metade do outro em dois quartos. Dois quartos cobrem a mesma área da metade: a partição mudou, enquanto a quantidade destacada permaneceu igual.",
  explicacao: [
    { h: "Três montagens para descobrir o padrão", numerada: [
      "Compare uma metade, dois quartos e três sextos em círculos iguais. Alinhe as peças no mesmo centro e observe até onde chegam.",
      "Ponha dois sextos no lugar de um terço. Depois troque dois terços por quatro sextos. Explique por que 1/3 = 2/6 e 2/3 = 4/6.",
      "Com duas tiras iguais, separe 2/5 da primeira e 4/10 da segunda. Os décimos servem para ampliar a atividade no papel ou no laboratório.",
    ] },
    { h: "Da brincadeira à regra", p: ["Ao dividir cada terço em dois pedaços iguais, o inteiro passa a ter seis partes. Dois terços passam a ocupar quatro dessas partes. Multiplicar numerador e denominador pelo mesmo inteiro positivo descreve essa nova partição.", "Na reta, 1/2, 2/4 e 3/6 compartilham o mesmo ponto. A EF05MA04 é a habilidade de identificar essas equivalências."] },
  ],
  exemplos: { h: "Desafio de encaixe", p: ["Mostre a peça de 1/2 do jogo físico. Peça para montar o mesmo espaço usando só quartos, depois usando só sextos. As respostas são duas peças de 1/4 ou três de 1/6. Num desafio sem restringir as peças, podem existir outras composições válidas."] },
  faq: [["Somar 1 em cima e embaixo conserva a fração?", "Em geral, não. 1/2 não é igual a 2/3. Sobreponha os desenhos de inteiros iguais ou marque os pontos na reta para conferir." ]],
} satisfies Artigo;
