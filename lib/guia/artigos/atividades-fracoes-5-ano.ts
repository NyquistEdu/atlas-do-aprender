import type { Artigo } from "../tipos";
import { guiaFracoes } from "./base-fracoes";
export default {
  ...guiaFracoes(3),
  pergunta: "Atividades de frações para o 5º ano do Ensino Fundamental",
  titulo: "Frações no 5º ano | Equivalência e comparação",
  descricao: "Problemas de frações para o 5º ano com equivalência, comparação, ordenação e números além de 1 na reta. Com gabarito e referências da BNCC.",
  resposta: "Compare frações num mesmo inteiro e use uma reta que passe de 1. A fração 3/4 fica antes de 1, 4/4 chega a 1 e 5/4 fica um quarto depois de 1. Frações equivalentes ocupam o mesmo ponto na reta.",
  explicacao: [
    { h: "Três habilidades da BNCC", p: ["A EF05MA03 trata da representação de frações, inclusive maiores que a unidade. A EF05MA04 foca equivalência. A EF05MA05 pede comparar e ordenar números racionais positivos, sob forma fracionária e decimal, na reta."] },
    { h: "Problemas para investigar", numerada: [
      "Marque 3/4, 4/4 e 5/4 na mesma reta. Use dois inteiros de papel com quatro partes iguais cada para conferir o último ponto.",
      "Divida dois círculos iguais em quartos e sextos. Compare 3/4 e 5/6 usando um desenho de doze partes para cada inteiro.",
      "Ordene 2/3, 1/2 e 5/6. Tente reescrever todos em sextos, depois confira na reta.",
      "Três amigos repartem igualmente quatro pães iguais. Quanto cada um recebe? Mostre a resposta como divisão e como fração.",
      "Marque 1/2 e 0,5 em uma reta. Marque também 3/4 e 0,75. Quantos pontos distintos aparecem?",
    ] },
  ],
  exemplos: { h: "Gabarito explicado", p: ["3/4 < 4/4 < 5/4, e 5/4 = 1 + 1/4. Como 3/4 = 9/12 e 5/6 = 10/12, 5/6 é maior. A ordem pedida é 1/2 = 3/6, 2/3 = 4/6 e 5/6. Cada amigo recebe 4/3 de pão. Na última reta, aparecem dois pontos: 1/2 = 0,5 e 3/4 = 0,75."] },
  faq: [["O jogo físico inclui frações maiores que 1?", "O tabuleiro tem círculos de uma unidade. Para representar 5/4, combine um inteiro com um quarto de outro disco do mesmo tamanho ou use a reta interativa."]],
} satisfies Artigo;
