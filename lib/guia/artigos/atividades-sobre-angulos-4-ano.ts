import type { Artigo } from "../tipos";
import { guiaDeAngulo } from "@/lib/angulos";

export default {
  ...guiaDeAngulo(1),
  pergunta: "Atividades sobre ângulos para o 4º ano do Ensino Fundamental",
  titulo: "Atividades de ângulos para o 4º ano com gabarito",
  descricao: "Atividades de ângulos retos e não retos para o 4º ano, com dobradura, comparação de polígonos, gabarito comentado e PDF gratuito.",
  resposta: "No 4º ano, comece com atividades que ensinem a reconhecer ângulos retos e não retos nos cantos dos polígonos. Use o canto de uma folha dobrada como molde e peça à criança que explique como conferiu cada resposta. As fichas abaixo vão da observação ao desenho.",
  explicacao: [
    { h: "Atividades para fazer no caderno", numerada: [
      "Verifique os cantos. Desenhe um retângulo e um triângulo retângulo. Faça um esquadro de papel: dobre uma folha e dobre novamente fazendo a primeira dobra coincidir consigo mesma. Coloque o canto formado sobre cada vértice. Quantos ângulos retos há em cada figura?",
      "Compare dois vértices. Desenhe um paralelogramo inclinado com dois cantos estreitos e dois largos. Marque um canto menor que o do esquadro e um maior. O que acontece nos cantos opostos?",
      "Gire sem mudar a forma. Desenhe um quadrado apoiado num lado e outro girado, apoiado numa ponta. Antes de testar com o esquadro, anote quantos cantos retos acredita haver em cada um.",
      "Crie um desafio para a dupla. Numa malha quadriculada, desenhe um triângulo com exatamente um ângulo reto. Circule esse ângulo e passe o desenho para alguém conferir.",
    ] },
    { h: "Gabarito comentado", lista: [
      "O retângulo tem quatro cantos retos. O triângulo retângulo tem um.",
      "No paralelogramo inclinado, dois ângulos são menores que 90° e dois são maiores. Os ângulos opostos têm a mesma abertura.",
      "Cada quadrado tem quatro ângulos retos. Girar o desenho não altera o ângulo.",
      "Uma resposta possível é usar os pontos da malha (1,1), (1,4) e (5,1). O canto reto está em (1,1), onde se encontram um lado vertical e outro horizontal.",
    ] },
  ],
  exemplos: { h: "Da conferência no papel ao encaixe", p: ["Se usar o kit, dê à dupla as molduras do quadrado e do paralelogramo. Antes de ler os números das peças, uma criança estima qual encaixa em cada canto e a outra confere com o esquadro de papel. Se a peça de 90° não encaixar, peçam que indiquem se a abertura é menor ou maior."] },
  faq: [["É preciso usar transferidor no 4º ano?", "Para o foco da EF04MA18, uma dobradura ou um esquadro já permite reconhecer ângulos retos e não retos. Medir outras aberturas em graus pode entrar como exploração adicional."]],
} satisfies Artigo;
