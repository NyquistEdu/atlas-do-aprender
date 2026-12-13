import type { Artigo } from "../tipos";
import { guiaDeAngulo } from "@/lib/angulos";

export default {
  ...guiaDeAngulo(2),
  pergunta: "Plano de aula sobre ângulos para o 4º ano – BNCC EF04MA18",
  titulo: "Plano de aula de ângulos | 4º ano · EF04MA18",
  descricao: "Plano de 50 minutos para trabalhar a EF04MA18 no 4º ano. Inclui objetivos, dobradura, trabalho em duplas e avaliação de ângulos retos e não retos.",
  resposta: "Neste plano de 50 minutos, a turma compara cantos de polígonos com um esquadro de papel e justifica quais são retos. A proposta trabalha a EF04MA18 com dobradura, classificação em dupla e uma tarefa individual de saída.",
  explicacao: [
    { h: "Objetivo e materiais", p: ["Ao final, cada estudante deve identificar ângulos retos e não retos em polígonos, inclusive em figuras giradas, e demonstrar como verificou. Separe folhas para dobrar, lápis, régua e uma folha quadriculada por dupla.", "Prepare um quadrado girado, um triângulo retângulo e um paralelogramo inclinado. Se tiver o kit, use as molduras do quadrado e do paralelogramo em uma estação de conferência."] },
    { h: "Roteiro de 50 minutos", numerada: [
      "5 min · Aquecimento. Mostre o canto de um livro e um ângulo desenhado mais aberto. Pergunte como comparar as duas aberturas.",
      "10 min · Construa o molde. Dobre uma folha. Faça a segunda dobra alinhando a primeira dobra sobre si mesma. Marque a interseção das duas dobras para lembrar onde fica o vértice do esquadro.",
      "15 min · Investigue em duplas. Marquem R nos cantos retos e N nos demais. Uma pessoa segura o molde com o vértice bem alinhado; a outra verifica os lados. Troquem de papel na figura seguinte.",
      "10 min · Discuta os resultados. Gire o desenho do quadrado. Peça duas justificativas e compare com o paralelogramo inclinado. Com o kit, testem se a peça de 90° encaixa em cada moldura.",
      "10 min · Bilhete de saída. Peça que cada aluno marque um ângulo reto e um não reto em um triângulo retângulo girado e escreva ou explique oralmente como conferiu.",
    ] },
  ],
  exemplos: { h: "Avaliação e próximos passos", p: ["Verifique se a criança alinhou vértice com vértice, usou os dois lados do molde e manteve a classificação quando a figura girou. Se estiver olhando apenas a inclinação, reapresente o mesmo desenho na posição original e girada.", "Para ampliar no 5º ano, compare dois polígonos pelo número de lados, vértices e ângulos. Essa comparação é parte da EF05MA17. O giro livre no laboratório ajuda a explorar a abertura. A identificação de cantos do polígono continua na folha ou na moldura."] },
  faq: [["Como adaptar para uma turma sem laboratório?", "Faça a dobradura e a conferência em papel. Use figuras de contorno grosso e esquadros maiores para facilitar o alinhamento."]],
} satisfies Artigo;
