import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "atividades-educativas-para-as-ferias",
  caminho: "/duvidas/atividades-educativas-para-as-ferias",
  tema: "ferias",
  emoji: "☀️",
  pergunta: "Quais atividades educativas fazer com a criança nas férias?",
  titulo: "Atividades educativas para as férias escolares: ideias, rotina leve e tempo de tela",
  descricao: "Como manter a criança aprendendo nas férias sem transformar o descanso em escola: rotina de 15 a 20 minutos, leitura, brincadeiras que usam o que ela aprendeu, uma semana de exemplo e quanto tempo de tela é recomendado.",
  resposta: "Nas férias, a criança não precisa de horas de estudo. Funciona melhor uma rotina leve: de 15 a 20 minutos por dia de leitura e um pouco de matemática, brincadeiras que usam o que ela aprendeu (cozinhar medindo, jogos, experimentos) e um limite de telas combinado antes. Para crianças de 6 a 10 anos, a Sociedade Brasileira de Pediatria recomenda no máximo 1 a 2 horas de tela por dia, com supervisão.",
  explicacao: [
    { kick: "por quê", h: "Vale a pena manter um pouco de estudo", p: [
      "Pesquisas feitas nos Estados Unidos mostram que, nas férias longas, o desempenho escolar tende a cair um pouco, com perdas maiores em cálculo e ortografia. Em leitura, a diferença aparece mais entre as crianças com menos acesso a livros e atividades em casa (Cooper e colegas, 1996).",
      "A boa notícia é que pouco já protege. Uma revisão de 41 programas de leitura nas férias encontrou efeito positivo, ainda que pequeno, principalmente na compreensão leitora (Kim e Quinn, 2013). Não é preciso transformar as férias em escola.",
    ] },
    { kick: "como", h: "Pouco e todo dia rende mais", p: [
      "Rever um pouco em vários dias seguidos fixa melhor o que foi aprendido do que estudar muito de uma vez. A prática espaçada é uma das técnicas com mais evidência na pesquisa sobre aprendizagem (Dunlosky e colegas, 2013). Nas férias, isso quer dizer 15 a 20 minutos por dia, de preferência no mesmo horário, e o resto do tempo livre para brincar.",
    ] },
    { kick: "por ano", h: "O que revisar antes de cada ano", p: [
      "Revisar vale mais do que adiantar. Cada passagem tem pontos que pesam mais, e há um artigo para cada uma, com as habilidades do ano que terminou, um teste rápido para fazer em casa e uma semana de exemplo.",
    ], cards: [
      ["Antes do 2º ano", "Sons das letras, sílabas, escrita do nome e de palavras simples, contagem até 100 e contas pequenas com objetos.", "ferias-1-ano"],
      ["Antes do 3º ano", "Leitura de pequenos textos com ritmo, sílabas difíceis e pontuação; dezenas, centenas e contas com reagrupamento.", "ferias-2-ano"],
      ["Antes do 4º ano", "Compreensão de textos maiores, ortografia, tabuadas, divisão em partes iguais e frações simples.", "ferias-3-ano"],
      ["Antes do 5º ano", "Inferência, tempos verbais e acentuação; multiplicação e divisão, frações equivalentes e decimais.", "ferias-4-ano"],
    ] },
    { kick: "telas", h: "Tempo de tela nas férias", p: [
      "Com mais tempo livre, as telas tendem a ocupar o dia. O Manual #MenosTelas #MaisSaúde, da Sociedade Brasileira de Pediatria, recomenda para crianças de 6 a 10 anos no máximo 1 a 2 horas por dia, sempre com supervisão, e nenhuma tela durante as refeições nem nas 1 a 2 horas antes de dormir.",
      "Combinar as regras antes das férias começarem evita a negociação diária. Deixar à mão alternativas (livros, jogos, material de desenho, sucata para inventar) ajuda mais do que só proibir.",
    ] },
  ],
  exemplos: { h: "Uma semana de férias possível", lista: [
    "Segunda: cozinhar juntos uma receita, medindo os ingredientes com copo medidor e colher.",
    "Terça: ir à biblioteca ou à estante de casa e escolher um livro para ler em voz alta.",
    "Quarta: um experimento ou invenção com material de casa, como um telefone de lata.",
    "Quinta: tarde de jogos de tabuleiro ou de cartas que envolvam contar e somar pontos.",
    "Sexta: escrever uma carta ou uma página do diário de férias, com desenho.",
    "Fim de semana: passeio com caça às letras e aos números nas placas e nos preços.",
  ] },
  emCasa: [
    "Combine um horário fixo para os 15 a 20 minutos de estudo, por exemplo depois do café da manhã.",
    "Leia em voz alta todos os dias, mesmo para quem já lê sozinho.",
    "Proponha um diário de férias: uma frase e um desenho por dia.",
    "Use a vida real para a matemática: troco, receitas, distância de uma viagem, dias que faltam para uma data.",
    "Combine o tempo de tela antes e deixe alternativas à vista.",
  ],
  recomendados: ["ferias-1-ano", "ferias-2-ano", "ferias-3-ano", "ferias-4-ano", "ferias-5-ano", "/diagnostico", "mao:receita-medida", "mao:telefone-de-lata", "mao:caixa-de-ovos-da-tabuada"],
  faq: [
    ["Quanto tempo a criança deve estudar por dia nas férias?", "De 15 a 20 minutos para os menores e até 30 minutos para os maiores costumam bastar, sem contar a leitura por prazer. O mais importante é a regularidade."],
    ["Devo adiantar o conteúdo do próximo ano?", "Em geral, não. Rever e firmar o que foi aprendido rende mais do que adiantar. A escola vai apresentar o conteúdo novo com a turma."],
    ["E se a criança não quiser estudar nas férias?", "Ofereça escolhas (qual livro, qual jogo, qual receita), faça junto e mantenha curto. Atividades práticas não parecem tarefa."],
    ["Quanto tempo de tela é recomendado?", "Para crianças de 6 a 10 anos, a Sociedade Brasileira de Pediatria recomenda no máximo 1 a 2 horas por dia, com supervisão, sem telas nas refeições e nas 1 a 2 horas antes de dormir."],
  ],
  referencias: [REF.cooper, REF.kimQuinn, REF.dunlosky, REF.sbpTelas],
  atualizado: "2026-12-11",
  publicado: "2026-11-30",
  relacionados: ["/duvidas/o-que-revisar-nas-ferias-antes-do-2-ano", "/duvidas/o-que-revisar-nas-ferias-antes-do-3-ano", "/duvidas/o-que-revisar-nas-ferias-antes-do-4-ano", "/duvidas/o-que-revisar-nas-ferias-antes-do-5-ano", "/duvidas/preparar-para-o-proximo-ano", "/mao-na-massa", "/duvidas/jogos-de-tabuleiro-para-aprender", "/duvidas/como-criar-o-habito-de-leitura", "/duvidas/quanto-tempo-estudar-em-casa"],
};
export default artigo;
