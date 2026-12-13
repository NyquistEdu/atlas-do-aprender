import type { Artigo } from "../tipos";
import { guiaFracoes } from "./base-fracoes";
export default {
  ...guiaFracoes(5),
  pergunta: "Plano de aula sobre frações com materiais manipuláveis",
  titulo: "Plano de aula de frações com manipuláveis | 50 min",
  descricao: "Plano de aula de 50 minutos com sondagem, dobraduras ou jogo de encaixe, desafios em grupos, avaliação formativa e adaptações do 3º ao 5º ano.",
  resposta: "Em 50 minutos, a turma reparte um inteiro em partes iguais, compara áreas ou comprimentos representados por frações e registra a descoberta em um desenho. A proposta usa círculos de papel, tiras e tampinhas, com opção de usar o tabuleiro do Atlas.",
  explicacao: [
    { h: "Turma, objetivos e materiais", p: ["Planejado para o 4º ano, com adaptações para o 3º e o 5º. Ao final, cada estudante deve nomear o inteiro, reconhecer uma partição igual e registrar uma fração na figura e na reta. Separe círculos iguais de papel, folhas, régua, lápis e tampinhas; o tabuleiro de frações pode substituir os círculos de papel.", "Use EF03MA09 nas partilhas exatas, EF04MA09 nas frações unitárias na reta e EF05MA03, EF05MA04 e EF05MA05 na representação, equivalência e comparação."] },
    { h: "Roteiro de 50 minutos", numerada: [
      "5 min · Sondagem. Mostre duas folhas iguais com partições diferentes: uma justa e outra desigual. Pergunte em qual as partes podem ser chamadas de quartos.",
      "10 min · Exploração. Em duplas, construam 1/2 e 1/4. Nomeiem o inteiro, alinhem as peças e descrevam a diferença de tamanho.",
      "15 min · Grupos. Separe papéis de quem monta, confere e registra. Cada equipe tenta cobrir uma metade com quartos e repete com sextos. Peça um desenho da montagem.",
      "10 min · Desafios. Sobre a mesma reta, localizem 1/4 e 1/2. Quem terminar compara 2/3 e 4/6 ou explica a posição de 5/4 usando um segundo inteiro.",
      "10 min · Avaliação. Peça um bilhete de saída: desenhe 1/4, marque-o numa reta com 0 e 1 e explique onde está o inteiro. Registre quem confunde marcas com intervalos e quem muda a unidade durante a comparação.",
    ] },
  ],
  exemplos: { h: "Adaptações e continuidade", p: ["No 3º ano, faça a primeira rodada com tampinhas em grupos de 2, 3, 4 ou 5. Ofereça tiras largas com divisões marcadas a quem precisa de apoio visual. No 5º ano, peça duas representações para o mesmo ponto e avance até 2 na reta. Em outra aula, proponha que os grupos criem um desafio e troquem com outra equipe."] },
  faq: [["Preciso de um jogo por grupo?", "Pode usar um tabuleiro em uma estação e círculos de papel nas outras. Todas as crianças podem registrar as mesmas relações, independentemente da estação."]],
} satisfies Artigo;
