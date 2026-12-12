import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "preparar-para-o-proximo-ano",
  caminho: "/duvidas/preparar-para-o-proximo-ano",
  tema: "ferias",
  emoji: "🎒",
  pergunta: "Como preparar a criança para o próximo ano escolar?",
  titulo: "Como preparar a criança para o próximo ano escolar: o que revisar e como chegar tranquilo",
  descricao: "O que revisar antes do próximo ano (sem adiantar conteúdo), o que costuma pesar em cada passagem, do 1º ao 6º ano, e como cuidar da rotina e da ansiedade na volta às aulas.",
  resposta: "Revise o que a criança já aprendeu, em vez de adiantar conteúdo, e descubra o que ainda não está firme. Mantenha a leitura todos os dias e, uma ou duas semanas antes das aulas, volte aos horários de sono. Conversar sobre a nova turma e a nova professora também reduz a ansiedade.",
  explicacao: [
    { kick: "revisar", h: "Revisar vale mais do que adiantar", p: [
      "Quem chega ao próximo ano com a base firme acompanha melhor o conteúdo novo. Tentar adiantar a matéria costuma cansar e confundir, porque a escola vai apresentar o assunto de outro jeito.",
      "Duas técnicas de estudo têm muita evidência a favor: espaçar a prática em vários dias e tentar lembrar sozinho antes de olhar a resposta, por exemplo resolvendo exercícios curtos sem consulta (Dunlosky e colegas, 2013). Uma revisão leve, todos os dias, combina as duas.",
    ] },
    { kick: "passagens", h: "O que costuma pesar em cada passagem", cards: [
      ["Do 1º para o 2º ano", "Conhecer todas as letras com seus sons e ler palavras e frases curtas."],
      ["Do 2º para o 3º ano", "Alfabetização consolidada, leitura de pequenos textos e somas e subtrações com reagrupamento."],
      ["Do 3º para o 4º ano", "Fluência leitora, as tabuadas e a ideia de divisão."],
      ["Do 4º para o 5º ano", "Compreensão de textos maiores, frações e números decimais."],
      ["Do 5º para o 6º ano", "Organização e autonomia: agenda, mais professores e mais matérias."],
    ] },
  ],
  exemplos: { h: "Nas duas semanas antes das aulas", lista: [
    "Voltar aos poucos ao horário de dormir e acordar do período de aulas.",
    "Organizar juntos o material, a mochila e um cantinho de estudo.",
    "Passar em frente à escola ou visitá-la, se for nova.",
    "Retomar a rotina de 15 minutos de leitura e de exercícios curtos.",
    "Conversar sobre o que ela espera do ano e sobre o que a preocupa.",
  ] },
  teste: { href: "/diagnostico", botao: "Fazer o diagnóstico gratuito", texto: "Em 5 minutos, o diagnóstico mostra em que fase a criança está em Português, Matemática e Ciências, para você revisar só o que ainda não está firme." },
  emCasa: [
    "Escolha um ou dois pontos para revisar, e não tudo.",
    "Faça exercícios curtos e peça para a criança tentar sozinha antes de ajudar.",
    "Leia junto todos os dias e converse sobre o que leram.",
    "Volte ao horário de sono das aulas uma ou duas semanas antes.",
    "Fale sobre o que vai mudar e ouça o que ela sente, sem minimizar.",
  ],
  recomendados: ["/fluencia", "ferias-1-ano", "ferias-2-ano", "ferias-3-ano", "ferias-4-ano", "ferias-5-ano"],
  destaque: "/apostilas-de-ferias",
  faq: [
    ["Devo adiantar o conteúdo do próximo ano?", "Em geral, não. É mais útil firmar o que ela já viu. Se a criança pedir para conhecer algo novo, siga a curiosidade dela, sem cobrança."],
    ["Como lidar com a ansiedade da mudança de ano ou de escola?", "Conte o que vai mudar, ouça o que ela sente, lembre de outras mudanças que deram certo e, se possível, visitem a escola antes. Uma rotina previsível nos primeiros dias também ajuda."],
    ["Meu filho vai para o 6º ano. O que muda?", "Muitos professores, mais matérias e mais autonomia. Ajude a montar uma agenda e um horário de estudo e combine como ele vai pedir ajuda quando precisar."],
  ],
  referencias: [REF.dunlosky, REF.bncc],
  atualizado: "2026-12-11",
  publicado: "2026-11-30",
  relacionados: ["/duvidas/atividades-educativas-para-as-ferias", "/duvidas/o-que-revisar-nas-ferias-antes-do-2-ano", "/duvidas/o-que-revisar-nas-ferias-antes-do-3-ano", "/duvidas/o-que-revisar-nas-ferias-antes-do-4-ano", "/duvidas/o-que-revisar-nas-ferias-antes-do-5-ano", "/duvidas/o-que-a-crianca-aprende-no-1-ano", "/duvidas/o-que-a-crianca-aprende-no-2-ano", "/duvidas/o-que-a-crianca-aprende-no-3-ano", "/duvidas/o-que-a-crianca-aprende-no-4-ano", "/duvidas/o-que-a-crianca-aprende-no-5-ano"],
};
export default artigo;
