import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "quantas-palavras-por-minuto",
  caminho: "/duvidas/quantas-palavras-por-minuto",
  tema: "fluencia",
  emoji: "⏱️",
  pergunta: "Quantas palavras por minuto uma criança deve ler?",
  titulo: "Quantas palavras por minuto uma criança deve ler? Referências e como medir em casa",
  descricao: "Quantas palavras por minuto esperar na leitura de uma criança, o que é leitor fluente nas avaliações do 2º ano, referências para os anos seguintes e como medir em casa em 1 minuto, com exemplo de cálculo.",
  resposta: "Como referência, nas avaliações de fluência aplicadas em redes públicas brasileiras até o 2º ano, é considerado leitor fluente quem lê mais de 65 palavras em 1 minuto num texto, com mais de 90% de acerto. Mais importante do que bater um número é ver a criança avançar em relação a ela mesma, lendo com precisão e entendendo o que leu.",
  ilustracao: {
    src: "/guia/quantas-palavras-por-minuto.webp",
    alt: "Uma criança lê um livro em voz alta enquanto uma adulta acompanha o texto. Há um cronômetro sobre a mesa.",
    width: 1280,
    height: 720,
  },
  explicacao: [
    { kick: "entender", h: "O que é medir palavras por minuto", p: [
      "A criança lê em voz alta, por 1 minuto, um texto que ainda não conhece. Você conta quantas palavras ela leu e desconta as que errou: o resultado são as palavras corretas por minuto. Junto com a precisão (a porcentagem de palavras lidas certo), esse número mostra se a leitura já está automática.",
      "A velocidade importa porque, quando a criança ainda decifra palavra por palavra, sobra pouca atenção para entender o texto. A fluência é a ponte entre decifrar e compreender. Por isso o National Reading Panel, a grande revisão de pesquisas sobre ensino da leitura feita nos Estados Unidos, tratou a fluência como um dos pilares da alfabetização, e a Política Nacional de Alfabetização brasileira também a inclui entre os seus componentes essenciais.",
    ] },
    { kick: "perfis", h: "Os perfis de leitor nas avaliações do 2º ano", cards: [
      ["Pré-leitor", "Ainda não lê, reconhece letras soltas ou lê sílaba por sílaba.", "primeiras-leituras"],
      ["Leitor iniciante", "Já lê palavras e pseudopalavras, mas no texto ainda não chega a 65 palavras por minuto com 90% de acerto.", "leitor-30-dias"],
      ["Leitor fluente", "Lê mais de 65 palavras em 1 minuto no texto, com mais de 90% de precisão.", "leitor-fluente"],
    ] },
    { kick: "outros anos", h: "E do 3º ao 5º ano?", p: [
      "Para os anos seguintes, a referência mais citada é a tabela de Hasbrouck e Tindal (2017), feita nos Estados Unidos com textos em inglês. Na mediana, ela vai de cerca de 100 palavras corretas por minuto no fim do 2º ano a perto de 146 no fim do 5º. Como é outra língua, com palavras de tamanhos diferentes, ela serve só como ordem de grandeza: a velocidade continua crescendo ano a ano, e não vale comparar número a número.",
      "Também é por isso que um leitor rápido não é, necessariamente, um bom leitor. Ler com precisão, com ritmo e entonação e entendendo o texto vale mais do que correr.",
    ] },
  ],
  exemplos: { h: "Como medir em casa, em 1 minuto", numerada: [
    "Escolha um texto curto que a criança nunca leu, adequado ao ano dela.",
    "Peça para ela ler em voz alta e cronometre 1 minuto. Marque com um traço a última palavra lida.",
    "Conte como erro a palavra trocada, pulada ou que você precisou dizer. Autocorreção não conta como erro.",
    "Subtraia os erros do total lido para descobrir quantas palavras corretas a criança leu em um minuto.",
    "Depois, faça duas ou três perguntas sobre o texto. Anote o resultado e repita a cada duas ou três semanas, sempre com um texto novo.",
  ] },
  teste: { href: "/fluencia", botao: "Fazer o teste gratuito de fluência", texto: "O teste do Atlas faz a medição por você: três leituras de 1 minuto (palavras, palavras inventadas e um texto), o cálculo das palavras corretas por minuto, a precisão, cinco perguntas de compreensão e o perfil de leitor, com histórico para acompanhar a evolução." },
  emCasa: [
    "Leitura repetida: o mesmo texto curto lido três vezes seguidas. Na terceira, quase sempre sai mais rápido e com mais expressão.",
    "Leitura em eco: você lê uma frase com entonação e a criança repete, olhando o texto.",
    "Leitura em dupla: vocês leem juntos, em voz alta, no mesmo ritmo.",
    "Meça uma vez por semana ou a cada duas, nunca todo dia, e mostre o gráfico para ela ver que está avançando.",
  ],
  recomendados: ["treino-ler-bonito", "ler-bonito", "primeiras-leituras", "leitor-30-dias", "leitor-fluente"],
  ajuda: "Se a leitura não evolui depois de alguns meses de treino regular, ou se a criança troca letras também ao falar, converse com a escola e procure um fonoaudiólogo.",
  faq: [
    ["Ler rápido é ler bem?", "Não necessariamente. A boa leitura junta velocidade, precisão, ritmo e compreensão. Uma criança que lê muito rápido, mas pula palavras ou não entende, ainda precisa de treino."],
    ["O que são palavras corretas por minuto?", "É o número de palavras lidas em 1 minuto menos os erros. É a medida usada nas avaliações de fluência porque junta velocidade e precisão."],
    ["Devo cronometrar a leitura todos os dias?", "Não. Medir uma vez por semana ou a cada duas basta. No dia a dia, o foco é ler bastante, sem relógio."],
    ["Meu filho lê bem as palavras, mas muito devagar. O que fazer?", "A leitura repetida é a estratégia mais indicada: textos curtos, lidos várias vezes, 15 minutos por dia. O guia “meu filho lê muito devagar” explica o passo a passo."],
  ],
  referencias: [REF.perfisFluencia, REF.hasbrouck, REF.nrp, REF.pna],
  atualizado: "2026-12-12",
  publicado: "2026-11-30",
  relacionados: ["/habilidades/le-devagar", "/habilidades/le-mas-nao-entende", "/duvidas/como-saber-se-meu-filho-esta-alfabetizado", "/fluencia"],
};
export default artigo;
