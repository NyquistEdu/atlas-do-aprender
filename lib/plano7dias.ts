/**
 * Plano gratuito de 7 dias de leitura, um por perfil do teste de fluência (isca digital).
 * As atividades seguem a mesma progressão do Atlas e dos programas de 30 dias:
 * pré-leitor → consciência fonológica e relação letra-som; leitor iniciante → decodificação e leitura
 * repetida; leitor fluente → expressão (prosódia), compreensão e variedade de textos.
 * Nada de material protegido: os textos sugeridos são os que a família já tem ou os grátis do Atlas.
 */
export type DiaPlano = { t: string; minutos: number; passos: string[]; dica?: string };
export type Plano7 = { titulo: string; intro: string; dias: DiaPlano[]; material: { slug: string; nome: string } };
export type PerfilPlano = "pre" | "iniciante" | "fluente";

export const PLANOS: Record<PerfilPlano, Plano7> = {
  pre: {
    titulo: "7 dias para ouvir e brincar com os sons das palavras",
    intro: "Antes de ler, a criança precisa perceber que as palavras são feitas de pedaços (sílabas) e de sons. Estas brincadeiras são orais e curtas: 10 minutos por dia, de preferência no mesmo horário. Use sempre o SOM da letra (“mmm”), não o nome (“eme”).",
    material: { slug: "brincar-com-as-palavras", nome: "Brincar com as Palavras" },
    dias: [
      { t: "Palmas nas sílabas", minutos: 10, passos: ["Diga o nome de cada pessoa da casa batendo uma palma por sílaba: “Ma-ri-a” (3 palmas), “Pe-dro” (2).", "Agora objetos da sala: mesa, sofá, televisão. Quem tem mais palmas?", "Separe 6 objetos em dois montes: os de 2 palmas e os de 3 palmas."], dica: "Se ela errar, batam juntos devagar, olhando a boca abrir a cada sílaba." },
      { t: "Rima ou não rima?", minutos: 10, passos: ["Diga dois nomes e pergunte se terminam igual: pão e mão (rima), pão e bola (não rima).", "Faça 8 pares, misturando os que rimam e os que não rimam.", "Inverta: ela diz uma palavra e você procura uma que rime. Valem palavras inventadas!"] },
      { t: "Eu vejo uma coisa que começa com…", minutos: 10, passos: ["Escolha um objeto e diga só o primeiro som, esticado: “mmm…” (mesa).", "Ela procura pela casa coisas que comecem com esse som.", "Troquem de papel. Comece pelos sons que dá para esticar: m, s, f, v, l."], dica: "Diga o som, não o nome da letra: “sss”, e não “esse”." },
      { t: "Letras que cantam", minutos: 10, passos: ["Escreva bem grande, em folhas separadas, as letras M, L, P e A.", "Diga um som e ela pula (ou põe a mão) na letra certa.", "Depois ela diz o som de cada letra que você apontar."] },
      { t: "Juntar os sons", minutos: 10, passos: ["Fale uma palavra em pedaços, devagar, e ela adivinha: “ma… la” → mala; “pa… to” → pato.", "Quando ficar fácil, separe em sons: “m-a-l-a”.", "Ela também pode falar em pedaços para você adivinhar."], dica: "Juntar sons de ouvido é o mesmo movimento que ela vai fazer para ler." },
      { t: "Primeiras sílabas no papel", minutos: 10, passos: ["Com as letras do dia 4, monte com ela as sílabas MA, LA e PA, falando o som de cada letra e juntando.", "Junte duas sílabas e leiam: MA-LA, PA-PA, LA-MA.", "Ela escolhe uma palavra para desenhar ao lado."], dica: "Deslize o dedo embaixo das letras enquanto junta os sons, sem parar entre eles." },
      { t: "Festa da leitura", minutos: 10, passos: ["Repita a brincadeira favorita da semana.", "Leiam juntos um livro de figuras: você aponta palavras curtas e ela tenta o primeiro som.", "Conte para ela tudo o que aprendeu nesta semana."], dica: "Na semana que vem, retome o que foi mais difícil. Pouco e todo dia funciona melhor do que muito de uma vez." },
    ],
  },
  iniciante: {
    titulo: "7 dias para destravar a leitura",
    intro: "A criança já lê, mas ainda com esforço. Esta semana alterna dois treinos que mais ajudam nessa fase: a leitura repetida (para ganhar ritmo) e o treino das partes difíceis (para tropeçar menos). São 10 a 15 minutos por dia. Para os textos, use livros que vocês têm em casa ou os textos grátis do Atlas.",
    material: { slug: "alem-do-ba-be-bi", nome: "Além do Ba-Be-Bi" },
    dias: [
      { t: "Leitura repetida", minutos: 15, passos: ["Escolha um trecho curto (6 a 8 linhas) de um livro que ela consiga ler.", "1ª vez: você lê com calma e ela acompanha com o dedo. 2ª vez: leem juntos, em voz alta. 3ª vez: ela lê sozinha.", "Pergunte: “qual das três vezes saiu melhor?”."], dica: "Quase sempre a terceira leitura sai mais rápida e com menos tropeços: mostre isso para ela." },
      { t: "As sílabas que fazem tropeçar", minutos: 10, passos: ["Escreva 10 palavras com sílabas difíceis: prato, bloco, chave, ninho, palha, carro, bruxa, planta, folha, trem.", "Ela lê cada uma devagar, depois rápido.", "Depois, cada palavra numa frase curta que vocês inventam juntos."] },
      { t: "Leitura em eco", minutos: 10, passos: ["Leia uma frase do livro com boa entonação.", "Ela repete a mesma frase, olhando o texto, imitando o seu jeito de ler.", "Façam um parágrafo inteiro assim. Capriche nas perguntas e exclamações."] },
      { t: "Palavras-relâmpago", minutos: 10, passos: ["Escreva em cartões palavras muito comuns: que, para, com, não, uma, ele, ela, mas, muito, quando, onde, depois.", "Mostre um cartão por vez: ela lê o mais rápido que puder.", "Separe as que travaram e repita só essas no fim."], dica: "Essas palavras aparecem em todo texto. Reconhecê-las de relance libera atenção para o resto." },
      { t: "Leitura em dupla", minutos: 15, passos: ["Escolha um texto novo, curto.", "Leiam juntos, em voz alta, no mesmo ritmo, com você um pouquinho à frente.", "Quando ela se sentir segura, dê um toque no braço: ela continua sozinha. Outro toque: voltam a ler juntos."] },
      { t: "Palavras inventadas", minutos: 10, passos: ["Escreva palavras que não existem: trulo, plimba, nhaco, chorpe, bafeta, glumo.", "Ela lê cada uma e diz se “parece palavra de verdade”.", "Depois ela inventa palavras para você ler."], dica: "Palavra inventada não dá para adivinhar nem decorar: é o melhor treino para juntar letras e sons." },
      { t: "Ver o quanto avançou", minutos: 10, passos: ["Repita a leitura repetida do dia 1 com um texto novo.", "Na terceira leitura, cronometre 1 minuto e conte as palavras lidas certo.", "Anote o número e a data. É o ponto de partida para as próximas semanas."], dica: "Compare a criança com ela mesma. Refaça o teste no site daqui a 4 a 6 semanas." },
    ],
  },
  fluente: {
    titulo: "7 dias para ler com expressão e entender mais",
    intro: "A criança já lê com fluência. Agora o ganho está em ler com expressão (ritmo e entonação), entender cada vez mais e variar os tipos de texto. São 15 minutos por dia, sem pressa por velocidade.",
    material: { slug: "versos-de-bolso", nome: "Versos de Bolso" },
    dias: [
      { t: "Poema para a plateia", minutos: 15, passos: ["Escolha um poema curto (de um livro de casa ou da apostila Versos de Bolso, do Atlas).", "1ª leitura: para conhecer. 2ª: ensaiar a voz. 3ª: ler “para a plateia” (a família).", "Grave no celular e ouçam juntos."] },
      { t: "A pontuação manda na voz", minutos: 10, passos: ["Escreva a mesma frase três vezes: “Vai chover.” / “Vai chover?” / “Vai chover!”.", "Ela lê cada uma mostrando a diferença na voz.", "Inventem outras frases e troquem a pontuação."] },
      { t: "Três perguntas depois de ler", minutos: 15, passos: ["Ela lê um conto ou capítulo curto.", "Faça três perguntas: uma com a resposta no texto, uma que pede para pensar (“por que ele fez isso?”) e uma de opinião, sempre com um porquê.", "Depois, ela faz uma pergunta para você."] },
      { t: "Teatro de leitores", minutos: 15, passos: ["Escolha um gibi ou um texto com diálogo.", "Cada um lê as falas de um personagem, com a voz do personagem.", "Troquem os papéis e leiam de novo."], dica: "Ler um diálogo várias vezes com vozes diferentes treina ritmo e entonação sem parecer treino." },
      { t: "Texto de curiosidade", minutos: 15, passos: ["Leiam uma notícia infantil ou um texto de ciências sobre um assunto de que ela goste.", "Ela conta o que aprendeu em três frases, com as próprias palavras.", "Pergunte: “o que você ainda quer saber sobre isso?”."] },
      { t: "Caça-palavras novas", minutos: 10, passos: ["Durante a leitura, ela marca três palavras que não conhece.", "Antes de olhar o significado, ela tenta adivinhar pelo resto da frase.", "Confiram juntos e usem cada palavra numa frase nova."] },
      { t: "Ler para alguém", minutos: 15, passos: ["Ela escolhe um livro curto para ler para um irmão, os avós ou um bicho de pelúcia.", "Ensaiem antes: onde a voz sobe, onde para, onde muda.", "Depois da leitura, conversem: o que ficou mais bonito desta vez?"], dica: "Refaçam o teste de fluência daqui a algumas semanas e comparem o ritmo e a expressão." },
    ],
  },
};
