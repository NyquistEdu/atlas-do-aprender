import type { Artigo } from "../tipos";
import { guiaFracoes } from "./base-fracoes";
export default {
  ...guiaFracoes(1),
  pergunta: "Atividades de frações para o 3º ano do Ensino Fundamental",
  titulo: "Frações no 3º ano | 4 atividades de repartição",
  descricao: "Atividades para o 3º ano que ligam repartição justa, divisão exata e frações. Com metade, terça, quarta, quinta, sexta e décima parte.",
  resposta: "No 3º ano, comece por repartir igualmente. Se 12 tampinhas são repartidas entre três crianças, cada uma recebe quatro tampinhas. Esse grupo de quatro é a terça parte da coleção inicial.",
  explicacao: [
    { h: "Repartição e BNCC", p: ["A EF03MA09 relaciona divisões exatas por 2, 3, 4, 5 e 10 às ideias de metade, terça, quarta, quinta e décima parte. Repartir por 6 é um desafio extra da mesma ideia.", "Quando o inteiro for uma coleção, todos os grupos devem ter a mesma quantidade. Quando for uma folha ou um disco, as partes devem ocupar a mesma área."] },
    { h: "4 atividades para fazer com objetos", numerada: [
      "Divida 12 tampinhas em 2, 3 e 4 grupos. Em cada rodada, desenhe um grupo e escreva seu nome.",
      "Reparta 20 fichas entre 5 pessoas. Repita com 10 pessoas. Quanto cada pessoa recebeu em cada rodada?",
      "Com duas folhas iguais, dobre uma em metades. Na outra, faça uma divisória que deixe um lado visivelmente maior. Pergunte em qual folha cada pedaço pode ser chamado de metade.",
      "Use o disco de sextos do jogo ou desenhe um retângulo com seis partes iguais. Uma parte representa quanto? Se houver 18 figurinhas, quantas ficam em cada um de seis grupos iguais?",
    ] },
  ],
  exemplos: { h: "Confira as respostas", p: ["Com 12 tampinhas, metade é 6; a terça parte é 4 e a quarta parte é 3. Com 20 fichas, a quinta parte é 4 e a décima é 2. Só a folha dividida igualmente tem duas metades. Cada pedaço de um disco em seis partes iguais é 1/6 e a sexta parte de 18 figurinhas é 3."] },
  faq: [["Posso partir de uma divisão que deixa resto?", "Para praticar a EF03MA09, use primeiro partilhas exatas. Assim é mais fácil ligar cada grupo inteiro à fração correspondente do total."]],
} satisfies Artigo;
