import type { Artigo } from "../tipos";
import { guiaDeAngulo } from "@/lib/angulos";

export default {
  ...guiaDeAngulo(0),
  pergunta: "Como ensinar ângulos para crianças: 7 atividades práticas e divertidas",
  titulo: "Como ensinar ângulos para crianças | 7 brincadeiras",
  descricao: "Ensine ângulos em casa com sete brincadeiras de poucos minutos usando a porta, dobraduras, tiras de papel e giros. Com desenhos e laboratório grátis.",
  resposta: "Para ensinar ângulos, comece com algo que gira. Abra uma porta aos poucos e peça à criança que compare a abertura com o canto de uma folha. Depois, façam a mesma abertura com tiras de papel e desenhem o que observaram.",
  explicacao: [
    { h: "O que dizer antes da brincadeira", p: ["O vértice é onde os dois lados se encontram. Imagine um lado parado e o outro girando a partir dele: o quanto ele gira pode ser medido em graus. O canto de uma folha dá uma referência de 90°.", "Escolha duas ou três ideias por vez. Pergunte o que mudou e peça que a criança mostre onde está o vértice com o dedo."] },
    { h: "7 atividades para brincar em casa", numerada: [
      "Porta que gira. Abra ligeiramente e depois um pouco mais. Sem pôr os dedos na dobradiça, compare as duas posições: em qual delas a abertura foi maior?",
      "Caça ao canto reto. Use o canto de uma folha para conferir a quina de um livro, um azulejo e um objeto escolhido pela criança. Anote dois exemplos que encaixam.",
      "Robô em quatro passos. A cada comando, a criança gira um quarto de volta para o mesmo lado. Façam uma marca no chão para mostrar a direção de onde ela partiu. Em quantos comandos volta a olhar para lá?",
      "Relógio de papel. Desenhe 12 marcas igualmente espaçadas. Mova um ponteiro de 12 até 3, depois de 12 até 6, sempre no sentido horário. Compare um quarto de volta com meia volta.",
      "Abraços de papel. Prenda duas tiras de papel pelo mesmo ponto ou segure as pontas juntas. Deixe uma tira fixa. Faça uma abertura menor e outra maior que a quina da folha.",
      "O mesmo giro em dois tamanhos. Trace a abertura das tiras. Prolongue cada lado no papel com régua e sobreponha o desenho original: a abertura continuou igual?",
      "Complete a roda. Desenhe um círculo dividido em seis fatias iguais. Pinte cinco fatias (300°) de uma cor e pergunte quanto falta. No kit físico, encaixem as peças de 300° e 60° para conferir.",
    ] },
  ],
  exemplos: { h: "O que esperar das respostas", p: ["O robô precisa de quatro giros de 90° para completar 360°. No relógio, de 12 a 3 são 90° e de 12 a 6 são 180°. Alongar os lados mantém a abertura. Cinco fatias de 60° deixam uma fatia de 60° para completar o círculo."] },
  faq: [["Qual brincadeira faço primeiro?", "Experimente a porta e a caça aos cantos. Elas ajudam a falar de abertura e a reconhecer 90° antes de trabalhar com números."]],
} satisfies Artigo;
