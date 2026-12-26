import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "como-alfabetizar-meu-filho-em-casa",
  caminho: "/duvidas/como-alfabetizar-meu-filho-em-casa",
  tema: "alfabetizacao",
  emoji: "🔤",
  pergunta: "Como alfabetizar meu filho em casa?",
  titulo: "Como alfabetizar meu filho em casa: passo a passo",
  descricao: "Por onde começar a ensinar uma criança a ler em casa: os sons antes das letras, letra e som juntos, juntar sílabas e ler textos curtos. O que a pesquisa diz, uma sessão de 15 minutos de exemplo e materiais gratuitos.",
  resposta: "Comece pelos sons, não pelas letras: brinque com rimas e sílabas. Depois ensine cada letra junto com o seu som, passe a juntar os sons em sílabas e palavras curtas e, por fim, leia frases e textos pequenos mais de uma vez. De 15 a 20 minutos por dia, todo dia, e muita leitura em voz alta para a criança.",
  explicacao: [
    { kick: "a pesquisa", h: "O que funciona para aprender a ler", p: [
      "A Política Nacional de Alfabetização reúne, a partir de décadas de pesquisa, seis componentes essenciais: consciência fonêmica, instrução fônica sistemática, vocabulário, fluência em leitura oral, compreensão de textos e produção de escrita. O National Reading Panel, nos Estados Unidos, chegou a conclusões parecidas.",
      "Na prática, isso quer dizer ensinar de forma explícita e em sequência como as letras representam os sons da fala, sem deixar de lado o gosto pelas histórias, a conversa e a escrita.",
    ] },
    { kick: "o caminho", h: "Por onde começar: quatro passos", cards: [
      ["1. Ouvir os sons", "Rimas, palmas nas sílabas, o som do começo das palavras. Tudo só com a voz, antes de cobrar letras."],
      ["2. Letra e som", "Uma ou duas letras por semana, sempre ligadas ao som (M faz /mmm/) e a palavras conhecidas, começando pelas do nome da criança."],
      ["3. Juntar", "Juntar sons em sílabas (M + A = MA) e sílabas em palavras curtas, lendo com o dedo embaixo."],
      ["4. Ler com fluência", "Frases e textos curtos, lidos mais de uma vez, com conversa sobre o que leram."],
    ] },
  ],
  exemplos: { h: "Uma sessão de 15 minutos", lista: [
    "3 minutos de brincadeira com sons: “o que rima com pão?”, palmas em “bor-bo-le-ta”.",
    "5 minutos com a letra da semana: traçar no ar ou na massinha, falando o som, e caçar palavras que começam com ela.",
    "5 minutos para montar e ler palavras com letras móveis: MALA, MOLA, LAMA.",
    "2 minutos lendo algo que ela já consegue, para terminar com um acerto.",
  ] },
  teste: { href: "/consciencia-fonologica", botao: "Fazer o teste de consciência fonológica", texto: "Antes de começar, descubra o ponto de partida: em 10 minutos, só com a voz, o teste mostra se a criança já percebe rimas, sílabas e sons, e por qual passo começar." },
  emCasa: [
    "Leia para a criança todos os dias, inclusive livros que ela ainda não consegue ler sozinha.",
    "Comece pelas letras do nome dela e da família.",
    "Ensine o som da letra, e não só o nome (o B faz /b/, não “bê”).",
    "Use letras móveis (de papel, imã ou EVA) para montar e desmontar palavras.",
    "Pare antes do cansaço e termine sempre com algo que ela acerta.",
  ],
  recomendados: ["viva:brincar-com-as-palavras", "viva:ouvir-as-letras", "brincar-com-as-palavras", "treino-brincar-com-as-palavras", "mao:caixa-de-rimas", "mao:letras-com-massinha", "ouvir-as-letras", "escrever-o-nome", "ler-o-que-eu-sei", "primeiras-leituras"],
  ajuda: "Se, depois de alguns meses de prática diária, a criança não avança em perceber os sons ou em guardar as letras, converse com a escola e procure um fonoaudiólogo.",
  faq: [
    ["Com que idade começar a alfabetizar?", "As brincadeiras com sons (rimas, sílabas) podem começar na educação infantil, aos 4 ou 5 anos. O ensino sistemático das letras e da leitura acontece no 1º e no 2º ano, quando a BNCC concentra a alfabetização."],
    ["Posso ensinar em casa de um jeito diferente da escola?", "Pode complementar, mas converse com a professora para não confundir a criança, principalmente sobre o tipo de letra e os nomes que vocês usam. Em casa, o foco pode ser brincar com os sons e ler juntos."],
    ["Letra de forma ou cursiva?", "Comece pela letra de forma maiúscula, mais simples de reconhecer e traçar. A cursiva vem depois, quando a escola introduzir."],
    ["Quanto tempo leva para a criança aprender a ler?", "A BNCC dá dois anos, o 1º e o 2º, para a alfabetização se consolidar. Em casa, o ritmo varia muito de criança para criança; o que importa é avançar um pouco a cada semana."],
  ],
  referencias: [REF.pna, REF.nrp, REF.ehri, REF.bncc],
  atualizado: "2026-11-30",
  publicado: "2026-11-30",
  relacionados: ["/habilidades/nao-sabe-as-letras", "/habilidades/nao-junta-silabas", "/duvidas/como-saber-se-meu-filho-esta-alfabetizado", "/habilidades/escrever-o-nome", "/geradores/nome-pontilhado", "/geradores/atividades-de-silabas", "/duvidas/o-que-a-crianca-aprende-no-1-ano"],
};
export default artigo;
