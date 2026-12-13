import type { Artigo } from "../tipos";
import { guiaFracoes } from "./base-fracoes";
export default {
  ...guiaFracoes(2),
  pergunta: "Atividades de frações para o 4º ano do Ensino Fundamental",
  titulo: "Frações no 4º ano | Frações unitárias e reta",
  descricao: "Atividades sobre numerador, denominador e frações unitárias para o 4º ano. Inclui desenhos, frações de quantidades, reta numérica e gabarito.",
  resposta: "Use a fração unitária como passo na reta: 1/5 é um de cinco intervalos iguais entre 0 e 1. Depois de localizar o primeiro passo, peça à criança que marque três passos iguais para chegar a 3/5.",
  explicacao: [
    { h: "O que a EF04MA09 trabalha", p: ["A habilidade foca frações unitárias usuais, como 1/2, 1/3, 1/4, 1/5, 1/10 e 1/100, usando a reta numérica. O numerador é 1 em todas elas. A coleta de vários pedaços ou de grupos de objetos amplia a ideia de repetir a mesma parte."] },
    { h: "Da figura à reta em quatro atividades", numerada: [
      "Desenhe uma barra com cinco partes iguais e pinte três. Circule o numerador e sublinhe o denominador na fração escrita.",
      "Marque 0 e 1 numa tira. Faça dez intervalos iguais e aponte 1/10. Numa malha de 100 quadrinhos, pinte 1/100. Compare quantas partes iguais há em cada inteiro.",
      "Desenhe 24 bolinhas, separe-as em quatro grupos iguais e pinte três grupos. Quantas bolinhas correspondem a 3/4 do total?",
      "Desenhe uma reta de 0 a 1 com cinco passos iguais. Marque 1/5 e 3/5. Se usar o jogo, alinhe uma tira do comprimento de um inteiro e marque nela os mesmos passos usando um desenho de quintos.",
    ] },
  ],
  exemplos: { h: "Gabarito", p: ["A barra mostra 3/5; 3 é o numerador e 5 o denominador. 1/10 é o primeiro de dez intervalos e 1/100 é um de cem quadrinhos. 3/4 de 24 é 18. Na reta, 1/5 e 3/5 são o primeiro e o terceiro pontos depois do zero."] },
  faq: [["Conto os riscos ou os intervalos da reta?", "Conte os intervalos. Entre 0 e 1, cinco intervalos iguais exigem seis marcas quando contamos as duas pontas."]],
} satisfies Artigo;
