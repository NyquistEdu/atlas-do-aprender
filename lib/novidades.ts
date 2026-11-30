/** Novidades do mês para o e-mail mensal (edite a cada mês). A chave é "ano-mês" do envio. */
export type Novidade = { titulo: string; texto: string; href: string };

export const NOVIDADES: Record<string, Novidade[]> = {
  "2026-11": [
    { titulo: "As trilhas viraram um mapa", texto: "Cada tema agora é uma fase num caminho, com o “Você está aqui” mostrando onde a criança parou.", href: "/trilhas/portugues/1-ano" },
    { titulo: "Apostila grátis: Escrever o Nome", texto: "Alfabetização, tema 3: o próprio nome, as letras que ele tem e as primeiras palavras. Com treino diário de 30 folhas.", href: "/apostilas/escrever-o-nome" },
    { titulo: "Apostila grátis: Ontem, Hoje e Amanhã", texto: "4º ano, verbos e tempos verbais, com cartas de mímica e dados do tempo para montar.", href: "/apostilas/ontem-hoje-e-amanha" },
    { titulo: "A comunidade do Atlas", texto: "Mural de conquistas, dicas das famílias em cada fase e um espaço para perguntar direto para mim.", href: "/comunidade" },
  ],
  "2026-12": [
    { titulo: "A Grande Missão do Duende Tico", texto: "Calendário do Advento para imprimir: um cartão por dia até o Natal e uma caça ao presente na noite de 24. Começou depois do dia 1º? Faça dois cartões por dia até alcançar a data.", href: "/duende-tico" },
    { titulo: "Grátis: A Caminho do Presépio", texto: "Textos, poemas, histórias, arte e oficinas para preparar o Natal em família, do Advento ao Dia de Reis.", href: "/apostilas/a-caminho-do-presepio" },
    { titulo: "Laboratórios", texto: "As antigas Fases Vivas agora se chamam Laboratórios, com filtro por série e três novos na Alfabetização: Ouvir as Letras, Separar e Comparar e Juntar e Tirar.", href: "/vivas" },
  ],
};
