import type { Artigo } from "../tipos";
import { guiaFracoes } from "./base-fracoes";
export default {
  ...guiaFracoes(0),
  pergunta: "Como ensinar frações para crianças: 7 atividades práticas e divertidas",
  titulo: "Como ensinar frações para crianças | 7 atividades",
  descricao: "Sete atividades com pizza, dobradura, receitas e reta numérica para ensinar frações em casa. Veja como passar do objeto ao desenho e à escrita.",
  resposta: "Escolha um inteiro, divida-o em partes iguais e conte quantas partes a criança separou. Em 3/4, o 4 indica em quantas partes iguais se divide cada inteiro, e o 3 conta quantas dessas partes foram tomadas. Depois de manipular, desenhe e marque a mesma medida na reta.",
  explicacao: [
    { h: "Do objeto à reta numérica", p: ["Mostre uma folha inteira. Dobre em quatro partes iguais e separe três. Desenhe outro retângulo com as três partes destacadas e anote 3/4. Na reta, 3/4 está três passos de 1/4 a partir de zero.", "Se a criança comparar só os números de baixo, volte ao mesmo inteiro: uma folha cortada em três deixa pedaços maiores que a mesma folha cortada em cinco. Se contar quatro pedaços de tamanhos diferentes, dobre ou sobreponha os pedaços para conferir a igualdade."] },
    { h: "7 atividades para começar", numerada: [
      "Pizza ou alimentos. Divida um pão achatado em quatro partes iguais. Separe uma. Peça à criança que mostre 1/4 e diga quanto ficou.",
      "Dobradura. Dobre uma tira ao meio e novamente ao meio. Abra, marque as dobras e pinte três quartos.",
      "Compare pedaços. Use tiras do mesmo tamanho. Separe 1/3 de uma e 1/5 da outra. Alinhe as pontas para ver qual é maior.",
      "Descubra equivalências. Coloque dois quartos sobre o desenho de uma metade. Repita com três sextos. No tabuleiro do Atlas, retire essas peças dos círculos antes de comparar.",
      "Receita. Se uma receita pede meia xícara de aveia, encha duas vezes a medida de um quarto para mostrar a mesma quantidade.",
      "Complete o inteiro. Comece com metade de um círculo de papel. Convide a criança a completar com dois quartos ou três sextos.",
      "Reta numérica. Faça um caminho de 0 a 1, marque quatro passos iguais e ande três. Escreva 3/4 no ponto de chegada.",
    ] },
  ],
  exemplos: { h: "Uma pergunta para checar se a ideia ficou clara", p: ["Mostre meio pão pequeno e meio pão grande. Os dois são metades, mas a quantidade de pão muda porque os inteiros têm tamanhos diferentes. Depois compare 1/2 e 2/4 com dois inteiros do mesmo tamanho."] },
  faq: [["O que ensinar primeiro?", "Comece com metade e quartos em objetos familiares. Nomeie o inteiro, confira a igualdade das partes e só então escreva a fração."]],
} satisfies Artigo;
