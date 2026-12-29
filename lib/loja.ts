import type { Materia } from "@/lib/data";

/**
 * Jogos educativos vendidos pela Stephanie no Mercado Livre e na Shopee.
 * O site só mostra e explica; a compra (pagamento, frete, troca) acontece na plataforma.
 * Fotos: public/loja/<slug>.webp, <slug>-2.webp, <slug>-3.webp… (quadradas, 800×800); `fotos` diz quantas há.
 */
export type ProdutoLoja = {
  slug: string;
  nome: string;
  emoji: string;
  area: Materia;
  idade: string;
  resumo: string;
  trabalha: string[];
  comoUsar: string;
  /** Temas das trilhas em que o jogo entra: [matéria, ano, número do tema]. */
  temas: [Materia, string, number][];
  mercadoLivre?: string;
  shopee?: string;
  fotos?: number;
  /** Título (curto, diz o que é e para quem) e descrição que aparecem no Google. */
  seo: { titulo: string; descricao: string };
  /** Habilidades da BNCC que o jogo trabalha (código + resumo). Confira os códigos antes de publicar. */
  bncc?: { codigo: string; texto: string }[];
  /** Preço em reais, ex.: "71,90". Se preenchido, entra nos dados estruturados do Google; deve bater com o anúncio. */
  preco?: string;
  /** O que vem na embalagem. */
  vem?: string[];
  /** Aviso de segurança (idade, peças pequenas), mostrado junto do botão de compra. */
  aviso?: string;
  /** Caderno de atividades grátis que acompanha o produto; `precisa` completa "você precisa…". */
  pdf?: { arquivo: string; nome: string; paginas: number; precisa: string; dentro: string };
  /** As imagens são do projeto em 3D, e não fotos da peça impressa: a página avisa. */
  imagemDoProjeto?: boolean;
  /** Descrição de cada imagem, na ordem (acessibilidade e busca por imagem). Sem ela, usa o nome do produto. */
  alts?: string[];
  /** Pergunta que as famílias digitam na busca, com resposta direta e uma tabela que se entende sozinha. */
  explica?: { pergunta: string; resposta: string; tabela?: { legenda: string; colunas: string[]; linhas: string[][] }; nota?: string };
  /** Perguntas frequentes: aparecem na página e nos dados estruturados. */
  faq?: [string, string][];
  /** Outros recursos do Atlas sobre o mesmo assunto: [texto, caminho]. */
  veja?: [string, string][];
};

/** Tem anúncio no ar? Sem link, a página mostra "Em breve" e o jogo não é recomendado nas trilhas nem no diagnóstico. */
export const aVenda = (p: ProdutoLoja) => !!(p.mercadoLivre || p.shopee);

const ML = "?pdp_filters=seller_id%3A214831539";

export const LOJA: ProdutoLoja[] = [
  {
    // Falta só o link: quando o anúncio estiver no ar, preencha `mercadoLivre` e `preco`. O "Em breve" some sozinho.
    slug: "planificacoes-do-cubo",
    seo: {
      titulo: "As 11 planificações do cubo em 3D, para dobrar e fechar",
      descricao: "Kit com as 11 planificações do cubo em peças que dobram. Para o 3º ao 5º ano, com caderno de atividades em PDF grátis: faces opostas, dado e gabarito.",
    },
    bncc: [
      { codigo: "EF03MA14", texto: "Descrever características de algumas figuras geométricas espaciais (prismas retos, pirâmides, cilindros, cones), relacionando-as com suas planificações." },
      { codigo: "EF04MA17", texto: "Associar prismas e pirâmides a suas planificações e analisar, nomear e comparar seus atributos, estabelecendo relações entre as representações planas e espaciais." },
      { codigo: "EF05MA16", texto: "Associar figuras espaciais a suas planificações (prismas, pirâmides, cilindros e cones) e analisar, nomear e comparar seus atributos." },
    ],
    nome: "Planificações do Cubo: as 11 peças",
    emoji: "🧊",
    area: "mat",
    idade: "do 3º ao 5º ano",
    resumo: "Existem 11 maneiras de abrir um cubo, e este kit traz todas. Cada peça são seis quadrados já ligados por dobradiças: deitada, é a planificação; dobrada, vira um cubo de 3,5 cm. A criança dobra, fecha e vê onde cada face vai parar, em vez de tentar imaginar só pelo desenho.",
    vem: ["11 planificações diferentes, cada uma com 6 paredes quadradas", "Paredes já ligadas: não precisa montar nem colar", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["Ligar a figura plana ao cubo fechado", "Contar 6 faces, 12 arestas e 8 vértices", "Descobrir qual face fica oposta a qual", "Dizer se seis quadrados fecham ou não um cubo", "Completar um dado aberto, com faces opostas somando 7", "Calcular quanto papel cobre um cubo"],
    comoUsar: "Comece pela planificação em cruz. Escolha um quadrado para ser o chão, levante as paredes devagar e desça a tampa. Antes de dobrar a próxima, pergunte: qual destes quadrados vai virar a tampa? A criança dá o palpite, dobra e confere. O cubo não tem trava, então ela segura fechado com as mãos. Dobre só até a parede ficar em pé, sem forçar.",
    aviso: "Não indicado para menores de 3 anos. Se uma dobradiça trincar ou uma parede soltar, pare de usar a peça: os pedaços podem ser pequenos.",
    pdf: { arquivo: "/apostilas-pdf/planificacoes-do-cubo-guia-e-atividades.pdf", nome: "Planificacoes-do-Cubo-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "das Planificações do Cubo", dentro: "Mapa das 11 planificações, passo a passo, 9 atividades, 2 treinos, o jogo Corrida dos Onze, certificado e gabarito." },
    imagemDoProjeto: true,
    fotos: 4,
    alts: [
      "Planificações do cubo em peças laranja: uma aberta em cruz, duas dobrando e dois cubos",
      "As 11 planificações do cubo, todas diferentes, abertas sobre a mesa",
      "A mesma planificação em três momentos: aberta, com as paredes subindo e fechada em cubo",
      "Planificação de duas filas de três em cima do desenho em tamanho real do caderno de atividades",
    ],
    explica: {
      pergunta: "Quantas planificações tem o cubo?",
      resposta: "O cubo tem 11 planificações diferentes. Dá para juntar seis quadrados, lado com lado, de 35 jeitos, mas só 11 deles dobram e fecham um cubo. Peças que ficam iguais quando giradas ou viradas contam como uma só.",
      tabela: {
        legenda: "As 11 planificações do cubo, separadas pela fila mais comprida",
        colunas: ["Família", "Como reconhecer", "Quantas são"],
        linhas: [
          ["Fila de quatro", "Quatro quadrados seguidos e um de cada lado da fila", "6"],
          ["Fila de três", "Três quadrados seguidos no meio, dois de um lado e um do outro", "3"],
          ["Escada", "Três degraus de dois quadrados", "1"],
          ["Duas filas de três", "Duas filas de três quadrados, ligadas por um lado só", "1"],
          ["Total", "", "11"],
        ],
      },
      nota: "Duas pistas para descartar as que não fecham: fila de cinco ou seis quadrados e quatro quadrados formando um quadrado maior nunca viram cubo.",
    },
    faq: [
      ["O que é planificação do cubo?", "É o cubo aberto e deitado no plano: seis quadrados iguais, ligados pelos lados. Dobrando nas linhas, eles viram as seis faces do cubo."],
      ["Como saber se uma planificação fecha um cubo?", "Escolha um quadrado para ser o chão e imagine os outros subindo. Se cada um dos seis ocupar um lugar diferente (chão, tampa e quatro paredes), ela fecha. Se dois caírem no mesmo lugar, não fecha."],
      ["Como descobrir as faces opostas na planificação?", "Numa fila reta de quadrados, pule um: o seguinte é o oposto. Em uma fila de quatro, o primeiro é oposto ao terceiro, e o segundo é oposto ao quarto."],
      ["Quantas faces, arestas e vértices tem o cubo?", "O cubo tem 6 faces, 12 arestas e 8 vértices. Na planificação aberta há 5 dobras e 14 lados soltos, que se encontram dois a dois quando o cubo fecha: 5 + 7 = 12 arestas."],
      ["Em que ano a criança estuda planificação?", "Na BNCC, as planificações aparecem no 3º ano (EF03MA14), voltam no 4º com prismas e pirâmides (EF04MA17) e no 5º com prismas, pirâmides, cilindros e cones (EF05MA16). O cubo é um prisma."],
      ["As peças vêm montadas?", "Sim. Cada planificação é uma peça só, com as seis paredes já ligadas por dobradiças. É só dobrar."],
    ],
    veja: [["Apostila Formas que Rolam: figuras espaciais, 2º ano", "/apostilas/formas-que-rolam"]],
    temas: [["mat", "2", 5]],
  },
  {
    // Falta só o link: quando o anúncio estiver no ar, preencha `mercadoLivre` e `preco`. O "Em breve" some sozinho.
    slug: "pequenos-invisiveis",
    seo: {
      titulo: "Modelo de bactéria, fungo e vírus em 3D para o 4º ano",
      descricao: "Bactéria, fungo e vírus em 3D que abrem ao meio, com 14 plaquinhas para nomear as partes. Caderno de atividades de Ciências em PDF grátis, com gabarito.",
    },
    bncc: [
      { codigo: "EF04CI06", texto: "Relacionar a participação de fungos e bactérias no processo de decomposição, reconhecendo a importância ambiental desse processo." },
      { codigo: "EF04CI07", texto: "Verificar a participação de microrganismos na produção de alimentos, combustíveis, medicamentos, entre outros." },
      { codigo: "EF04CI08", texto: "Propor, a partir do conhecimento das formas de transmissão de alguns microrganismos (vírus, bactérias e protozoários), atitudes e medidas adequadas para prevenção de doenças a eles associadas." },
    ],
    nome: "Pequenos Invisíveis: bactéria, fungo e vírus",
    emoji: "🦠",
    area: "cie",
    idade: "a partir do 4º ano",
    resumo: "Uma bactéria, um fungo e um vírus do tamanho da mão, que abrem ao meio para a criança espiar por dentro. São 14 plaquinhas com o nome das partes: ela lê, diz o que a parte faz e encaixa no lugar. Com os três lado a lado, fica fácil ver por que o vírus é diferente dos outros dois.",
    vem: ["Modelo de bactéria com flagelo, com 5 plaquinhas", "Modelo de fungo (levedura com broto), com 5 plaquinhas", "Modelo de vírus com espículas, com 4 plaquinhas", "Uma base com o nome para cada modelo", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["Reconhecer bactéria, fungo e vírus", "Nomear as partes e dizer o que cada uma faz", "Comparar: quem tem célula, núcleo e parede", "Como os microrganismos ajudam no pão, no iogurte e na decomposição", "Como as doenças passam e como se proteger", "Fazer uma experiência com fermento, mudando uma coisa de cada vez"],
    comoUsar: "Ponha os três fechados na mesa e pergunte o que é igual e o que é diferente. Depois abra um de cada vez. A criança lê a plaquinha em voz alta, diz o que a parte faz e só então procura o lugar. Para fechar, tire antes as plaquinhas de dentro. Lembre que as cores e o tamanho são do modelo: de verdade, um vírus é muito menor que uma bactéria.",
    aviso: "Não indicado para menores de 3 anos. As plaquinhas têm hastes: use à mesa, com um adulto por perto.",
    pdf: { arquivo: "/apostilas-pdf/pequenos-invisiveis-guia-e-atividades.pdf", nome: "Pequenos-Invisiveis-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "dos modelos Pequenos Invisíveis", dentro: "Passo a passo, 9 atividades, a experiência do fermento, 2 treinos, o jogo Quem Sou Eu?, certificado e gabarito." },
    imagemDoProjeto: true,
    fotos: 5,
    alts: [
      "Modelos de bactéria, fungo e vírus abertos, com plaquinhas que dão nome às partes",
      "Modelo de bactéria aberto, com as plaquinhas parede, citoplasma, DNA, ribossomos e flagelo",
      "Modelo de levedura, um fungo, aberto, com núcleo, vacúolo, mitocôndria, broto e parede",
      "Modelo de vírus aberto, com as plaquinhas envelope, capsídeo, RNA e espículas",
      "Modelo de bactéria ao lado da página do caderno de atividades sobre as partes da bactéria",
    ],
    explica: {
      pergunta: "Qual é a diferença entre bactéria, fungo e vírus?",
      resposta: "A bactéria é um ser vivo de uma célula só, sem núcleo. O fungo tem célula com núcleo: pode ter uma só, como a levedura do pão, ou muitas, como o cogumelo. O vírus não é feito de célula: é um pacotinho de instruções que só se multiplica dentro da célula de outro ser.",
      tabela: {
        legenda: "Bactéria, fungo e vírus lado a lado",
        colunas: ["", "Bactéria", "Fungo (levedura)", "Vírus"],
        linhas: [
          ["É feito de célula?", "Sim, uma", "Sim, uma", "Não"],
          ["Tem núcleo?", "Não", "Sim", "Não"],
          ["Tem parede?", "Sim, quase sempre", "Sim", "Não"],
          ["Onde ficam as instruções?", "No DNA, solto no citoplasma", "No DNA, dentro do núcleo", "No DNA ou no RNA, dentro do capsídeo"],
          ["Como se multiplica?", "Divide-se em duas", "Faz um broto", "Usa uma célula para fazer cópias"],
          ["Tamanho aproximado", "2 milésimos de milímetro", "5 milésimos de milímetro", "1 décimo de milésimo de milímetro"],
          ["Um exemplo no dia a dia", "As que fazem o iogurte", "O fermento do pão", "O da gripe"],
        ],
      },
      nota: "Tamanhos arredondados de exemplos comuns: uma bactéria do intestino, a levedura do pão e um coronavírus. Há espécies maiores e menores.",
    },
    faq: [
      ["Quais são as partes da bactéria?", "No modelo: a parede, que protege e dá forma; o citoplasma, a gelatina de dentro; o DNA, com as instruções; os ribossomos, que fabricam proteínas; e o flagelo, que gira e empurra. Nem toda bactéria tem flagelo."],
      ["Quais são as partes do vírus?", "No modelo: o RNA, com as instruções; o capsídeo, a caixinha de proteína em volta; o envelope, a capa de fora com gordura; e as espículas, que grudam na célula. Alguns vírus têm DNA no lugar do RNA, e alguns não têm envelope."],
      ["Vírus é um ser vivo?", "Os cientistas ainda discutem. O vírus tem instruções e faz cópias, mas não é feito de célula e não faz nada sozinho: precisa entrar em uma célula para se multiplicar."],
      ["Por que lavar as mãos com sabão ajuda contra vírus?", "O sabão desmancha gordura, e alguns vírus têm uma capa de gordura, o envelope. Sem ela, eles se desmontam. O sabão também solta da pele outros vírus, bactérias e fungos, que a água leva embora."],
      ["O 4º ano precisa decorar as partes da célula?", "Não. No 4º ano, a BNCC pede decomposição, uso dos microrganismos nos alimentos e remédios e prevenção de doenças. A célula é estudada com detalhe no 6º ano. O modelo serve para ver e comparar, não para decorar."],
      ["As cores são de verdade?", "Não. As cores ajudam a reconhecer as partes. O tamanho também é do modelo: na vida real, cerca de 20 vírus em fila fazem o comprimento de uma bactéria."],
    ],
    veja: [
      ["Jogo online grátis Pequenos Invisíveis", "/vivas/pequenos-invisiveis"],
      ["Apostila Pequenos Invisíveis: microrganismos, 4º ano", "/apostilas/pequenos-invisiveis"],
    ],
    temas: [["cie", "4", 2]],
  },
  {
    // Falta só o link: quando o anúncio estiver no ar, preencha `mercadoLivre` e `preco`. O "Em breve" some sozinho.
    slug: "kit-de-fracoes",
    seo: {
      titulo: "Kit de Frações em barras 3D para o 4º e 5º ano",
      descricao: "39 barras coloridas, do inteiro ao décimo, para ver, pegar e comparar frações. Com caixa para guardar e caderno de atividades em PDF grátis, com gabarito.",
    },
    bncc: [
      { codigo: "EF04MA09", texto: "Reconhecer as frações unitárias mais usuais (1/2, 1/3, 1/4, 1/5, 1/10 e 1/100) como unidades de medida menores que a unidade." },
      { codigo: "EF05MA04", texto: "Identificar frações equivalentes." },
    ],
    nome: "Kit de Frações em Barras",
    emoji: "🟧",
    area: "mat",
    idade: "a partir do 4º ano",
    resumo: "Por que 1/8 é menor que 1/2, se 8 é maior que 2? Com as barras na mão, a criança vê a resposta. A barra vermelha é o inteiro. As outras cores são o mesmo inteiro cortado em partes iguais, com a fração escrita em cada peça: basta pôr uma embaixo da outra para comparar, trocar e somar.",
    vem: ["39 barras em 8 cores: o inteiro, meios, terços, quartos, quintos, sextos, oitavos e décimos", "Caixa com uma fileira para cada cor", "Tampa de correr, com trava", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["O que o numerador e o denominador dizem", "Comparar e pôr frações em ordem", "Frações equivalentes, como 1/2 = 2/4 = 4/8", "Somar e subtrair, com pedaços iguais e diferentes", "Fração maior que o inteiro e fração de uma quantidade"],
    comoUsar: "Ponha a barra vermelha na mesa e pergunte: quantas verdes cobrem a vermelha? Depois, cubra uma laranja com verdes, azuis, roxas e rosas: são os muitos nomes da metade. Comece sempre com as peças encostadas na mesma ponta. No caderno, vários desenhos estão em tamanho real, e a criança põe as barras em cima da folha.",
    aviso: "Contém peças pequenas. Não indicado para menores de 3 anos.",
    pdf: { arquivo: "/apostilas-pdf/kit-de-fracoes-guia-e-atividades.pdf", nome: "Kit-de-Fracoes-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "do Kit de Frações", dentro: "Passo a passo, 9 atividades, 2 treinos, o jogo Feche o Inteiro, certificado e gabarito." },
    imagemDoProjeto: true,
    fotos: 4,
    temas: [["mat", "4", 2], ["mat", "5", 1]],
  },
  {
    // Falta só o link: quando o anúncio estiver no ar, preencha `mercadoLivre` e `preco`. O "Em breve" some sozinho.
    slug: "regua-dos-verbos",
    seo: {
      titulo: "Régua dos Verbos: conjugação para o 4º ano em diante",
      descricao: "Régua de correr que mostra a terminação do verbo ontem, hoje e amanhã, para cada pessoa. Grupos -AR, -ER, -IR e o verbo ser, com caderno de atividades em PDF grátis.",
    },
    bncc: [
      { codigo: "EF04LP06", texto: "Identificar em textos e usar na escrita a concordância entre substantivo ou pronome pessoal e verbo." },
      { codigo: "EF05LP05", texto: "Identificar a expressão de presente, passado e futuro em tempos verbais do modo indicativo." },
    ],
    nome: "Régua dos Verbos",
    emoji: "🟨",
    area: "por",
    idade: "a partir do 4º ano",
    resumo: "Puxe o cartão, leia a janela e descubra como o verbo termina. A criança escolhe quem faz a ação, e a régua mostra a terminação de ontem, de hoje e de amanhã. Junta com a raiz do verbo e pronto: vend + eremos, amanhã nós venderemos.",
    vem: ["Capa com quatro janelas: quem, ontem, hoje e amanhã", "Cartão 1: verbos em -AR de um lado e em -ER do outro", "Cartão 2: verbos em -IR de um lado e o verbo ser do outro", "Caderno de uso e atividades em PDF, para baixar aqui"],
    trabalha: ["Conjugar no passado, no presente e no futuro", "Fazer o verbo combinar com quem pratica a ação", "Separar a raiz e a terminação", "Escolher entre -AM e -ÃO: cantaram ou cantarão?", "Perceber os verbos que fogem da regra"],
    comoUsar: "Escolha um verbo, tire o final (-AR, -ER ou -IR) e encaixe o cartão desse grupo. Puxe até a janela mostrar a pessoa e leia em voz alta a palavra montada. Com o tempo, a criança responde primeiro e puxa o cartão só para conferir. A régua serve para os verbos regulares e para o verbo ser; o caderno mostra o que fazer com os irregulares, como fazer e trazer.",
    aviso: "Não indicada para menores de 3 anos.",
    pdf: { arquivo: "/apostilas-pdf/regua-dos-verbos-guia-e-atividades.pdf", nome: "Regua-dos-Verbos-Guia-e-Atividades-Atlas-do-Aprender.pdf", paginas: 20, precisa: "da Régua dos Verbos", dentro: "Passo a passo, 9 atividades, 2 treinos, o jogo da trilha, certificado e gabarito." },
    imagemDoProjeto: true,
    fotos: 3,
    temas: [["por", "4", 2]],
  },
  {
    slug: "jogo-de-fracoes",
    seo: {
      titulo: "Jogo Educativo de Frações em 3D | 3º ao 5º Ano",
      descricao: "Tabuleiro de encaixe com o inteiro, metades, terços, quartos, quintos e sextos para a criança ver, pegar e comparar frações. Para o 3º ao 5º ano, com guia de uso ligado às trilhas de Matemática.",
    },
    bncc: [
      { codigo: "EF03MA09", texto: "Relacionar divisões exatas por 2, 3, 4, 5 e 10 a metade, terça, quarta, quinta e décima parte." },
      { codigo: "EF04MA09", texto: "Reconhecer as frações unitárias mais usuais (1/2, 1/3, 1/4, 1/5, 1/10 e 1/100) como unidades de medida menores que a unidade." },
      { codigo: "EF05MA04", texto: "Identificar frações equivalentes." },
    ],
    nome: "Jogo de Frações",
    emoji: "🍕",
    area: "mat",
    idade: "a partir de 7 anos",
    resumo: "Um tabuleiro com seis círculos de encaixe: o inteiro e o mesmo círculo cortado em metades, terços, quartos, quintos e sextos. Cada cor é uma fração e cada peça traz o número escrito, então a criança vê, pega e compara o tamanho de cada pedaço.",
    trabalha: ["Ideia de inteiro e partes iguais", "Comparar frações (1/3 ou 1/4?)", "Frações equivalentes", "Coordenação motora fina"],
    comoUsar: "Tire as peças e peça para a criança remontar cada círculo, contando quantas peças formam um inteiro. Depois ponha peças lado a lado: quantos quartos cobrem uma metade? Quantos sextos cobrem um terço? Qual pedaço é maior, um terço ou um quinto? Combina com a apostila Pedaço por Pedaço.",
    fotos: 1,
    temas: [["mat", "3", 5], ["mat", "4", 2], ["mat", "5", 1]],
    mercadoLivre: `https://www.mercadolivre.com.br/jogo-educativo-de-fracoes--estimula-raciocinio-logico/up/MLBU5372493260${ML}`,
    preco: "71,90",
  },
  {
    slug: "domino-matematico",
    seo: {
      titulo: "Dominó matemático de somar e subtrair (1º ao 3º ano)",
      descricao: "Dominó em que cada lado da peça é uma conta de somar ou subtrair até 10. A criança calcula para encaixar e treina o cálculo mental jogando. Para o 1º ao 3º ano.",
    },
    bncc: [
      { codigo: "EF01MA06", texto: "Construir fatos básicos da adição e usá-los no cálculo para resolver problemas." },
      { codigo: "EF02MA05", texto: "Construir fatos básicos da adição e da subtração e usá-los no cálculo mental ou escrito." },
    ],
    nome: "Dominó Matemático Math Match",
    emoji: "🎲",
    area: "mat",
    idade: "a partir de 6 anos",
    resumo: "Um dominó em que cada lado da peça é uma conta de somar ou subtrair (3+1, 9-4, 6+3…). Encaixa quem tem o mesmo resultado: para jogar, a criança precisa calcular, e calcula sem perceber que está treinando. Vem numa caixa com tampa de correr para guardar as peças; a cor varia conforme a opção escolhida.",
    trabalha: ["Adição e subtração até 10", "Cálculo mental", "Atenção", "Esperar a vez e seguir regras"],
    comoUsar: "Jogue em dupla ou em família, com as peças viradas. No começo vale contar nos dedos ou usar tampinhas; com o tempo, desafie a responder de cabeça. Uma partida por dia rende mais que uma lista de contas.",
    fotos: 3,
    temas: [["mat", "1", 3], ["mat", "2", 2], ["mat", "3", 1]],
    mercadoLivre: `https://www.mercadolivre.com.br/domino-matematico-math-match-educativo/up/MLBU5331165987${ML}`,
    preco: "65,00",
  },
  {
    slug: "giragenio",
    seo: {
      titulo: "GiraGênio: spinner da tabuada (multiplicar e dividir)",
      descricao: "Discos de engrenagens que giram e mostram uma conta: a criança diz o resultado e treina a tabuada em rodadas rápidas. Para o 1º ao 3º ano, junto com as trilhas de Matemática.",
    },
    bncc: [
      { codigo: "EF03MA03", texto: "Construir e usar fatos básicos da adição e da multiplicação no cálculo mental ou escrito." },
    ],
    nome: "GiraGênio: spinner matemático",
    emoji: "🌀",
    area: "mat",
    idade: "a partir de 6 anos",
    resumo: "Discos de engrenagens para girar e calcular: cada disco tem uma operação no centro (2×, ×5, ÷3, ÷8…) e, ao girar as engrenagens, a seta aponta um número e a criança diz o resultado. Junta o gosto pelo brinquedo de mexer nas mãos com o treino da tabuada, em rodadas rápidas.",
    trabalha: ["Tabuada de multiplicar e dividir", "Rapidez no cálculo", "Concentração", "Coordenação fina"],
    comoUsar: "Use em rodadas curtas, de 3 a 5 minutos, com um disco por vez: gire, diga o resultado da conta que a seta mostrar e marque um ponto a cada acerto. Comece pelo 2× e pelo ×5 e deixe as divisões para depois. Bom para o treino diário e para os dias em que a criança está agitada.",
    fotos: 1,
    temas: [["mat", "1", 3], ["mat", "2", 2], ["mat", "3", 1]],
    mercadoLivre: `https://www.mercadolivre.com.br/giragenio-spinner-matematico-para-criancas--fidget-spinner/up/MLBU5331645429${ML}`,
    preco: "79,90",
  },
  {
    slug: "esqueleto-3d",
    seo: {
      titulo: "Quebra-cabeça 3D do esqueleto humano para crianças",
      descricao: "Esqueleto para montar peça por peça: a criança descobre onde fica cada osso e como as partes do corpo se encaixam. A partir de 6 anos, ligado às trilhas de Ciências.",
    },
    bncc: [
      { codigo: "EF01CI02", texto: "Localizar, nomear e representar partes do corpo humano e explicar suas funções." },
    ],
    nome: "Quebra-cabeça 3D do Esqueleto Humano",
    emoji: "🦴",
    area: "cie",
    idade: "a partir de 6 anos",
    resumo: "Um esqueleto para montar peça por peça: a criança descobre onde fica cada osso, como as partes se encaixam e por que o corpo se mexe do jeito que se mexe.",
    trabalha: ["Partes do corpo e principais ossos", "Noção de espaço e encaixe", "Vocabulário científico", "Paciência e coordenação"],
    comoUsar: "Monte junto na primeira vez, nomeando cada parte: crânio, costelas, coluna, braço, perna. Depois peça que a criança encontre os mesmos ossos no próprio corpo, apalpando. Na segunda montagem, ela já faz sozinha.",
    temas: [["cie", "1", 1], ["cie", "5", 1]],
    mercadoLivre: `https://www.mercadolivre.com.br/quebracabeca-corpo-humano-esqueleto-3d/up/MLBU5569140592${ML}`,
    preco: "49,90",
  },
  {
    slug: "quebra-cabeca-deslizante-natal",
    seo: {
      titulo: "Kit de 2 quebra-cabeças deslizantes de Natal 3×3",
      descricao: "Dois quebra-cabeças deslizantes 3×3, Papai Noel e elfo, para treinar raciocínio lógico e atenção. Presente de Natal educativo, a partir de 6 anos.",
    },
    nome: "Kit 2 Quebra-Cabeças Deslizantes de Natal 3×3",
    emoji: "🎅",
    area: "mat",
    idade: "a partir de 6 anos",
    resumo: "Dois quebra-cabeças deslizantes 3×3, um de Papai Noel e outro de elfo natalino, cada um com seu próprio tabuleiro. O desafio é mover as peças pelo espaço vazio até reconstruir o personagem. Um presente de Natal que treina a cabeça e rende momentos de desafio em família.",
    trabalha: ["Planejamento de movimentos", "Raciocínio lógico e resolução de problemas", "Percepção visual e orientação espacial", "Atenção, persistência e coordenação olho-mão"],
    comoUsar: "Embaralhe deslizando as peças e entregue para a criança remontar, uma peça por vez para o espaço vazio. Monte junto nas primeiras vezes e pergunte em voz alta: qual peça precisa sair do lugar primeiro? Valorize a persistência, não a velocidade. Com dois kits, dá para fazer desafio em dupla: cada um embaralha o do outro.",
    fotos: 2,
    temas: [["mat", "1", 4]],
    shopee: "https://shopee.com.br/product/1933090137/58222545876/",
    preco: "39,90",
  },
  {
    slug: "quebra-cabeca-deslizante-numeros-e-letras",
    seo: {
      titulo: "Quebra-cabeça deslizante de números e letras (dupla face)",
      descricao: "Tabuleiro 4×5 com números de um lado e letras do outro: a criança desliza as peças até pôr tudo em ordem crescente ou alfabética. Para o início da alfabetização, a partir de 6 anos.",
    },
    bncc: [
      { codigo: "EF01MA05", texto: "Comparar números naturais de até duas ordens." },
      { codigo: "EF01LP04", texto: "Distinguir as letras do alfabeto de outros sinais gráficos." },
    ],
    nome: "Quebra-Cabeça Deslizante Dupla Face 4×5: Números e Letras",
    emoji: "🔢",
    area: "mat",
    idade: "a partir de 6 anos",
    resumo: "Dois desafios em um único quebra-cabeça: um tabuleiro com grade 4×5 que tem números na frente e letras do alfabeto no verso. A criança vira o jogo para escolher o desafio e desliza as peças pelo espaço vazio até deixar os números em ordem crescente ou as letras em ordem alfabética. Feito em impressão 3D; as cores seguem a opção escolhida no anúncio.",
    trabalha: ["Reconhecimento de números e letras", "Ordem numérica e alfabética", "Planejamento de movimentos e raciocínio lógico", "Atenção, percepção espacial e persistência"],
    comoUsar: "Escolha um lado, embaralhe deslizando as peças e desafie a criança a pôr tudo em ordem, uma peça por vez para o espaço vazio. Comece pelo lado dos números, que é mais fácil de conferir, e vire para as letras quando ela já souber o alfabeto. Peça que diga em voz alta o número ou a letra que está procurando. Valorize a persistência e a troca de estratégia quando travar, não a velocidade.",
    fotos: 3,
    temas: [["mat", "1", 1], ["mat", "1", 2], ["por", "1", 2]],
    shopee: "https://shopee.com.br/product/1933090137/58272570483/",
    preco: "34,90",
  },
  {
    slug: "kit-de-angulos",
    seo: {
      titulo: "Kit de ângulos de 0° a 360° em 3D para o 4º e 5º ano",
      descricao: "Molduras de triângulo, quadrado, paralelogramo, hexágono e círculo com peças de 60°, 90°, 120°, 240°, 270° e 300° para encaixar, comparar e completar a volta inteira. Com cubo e pirâmide. Para o 4º e 5º ano.",
    },
    bncc: [
      { codigo: "EF04MA18", texto: "Reconhecer ângulos retos e não retos em figuras poligonais com o uso de dobraduras, esquadros ou softwares de geometria." },
    ],
    nome: "Kit Educativo de Ângulos 0° a 360°",
    emoji: "📐",
    area: "mat",
    idade: "a partir do 4º ano",
    resumo: "Ângulo é difícil de entender só no papel. Neste kit, cada ângulo vira uma peça colorida com o valor escrito, para encaixar nos cantos das figuras: triângulo, quadrado, paralelogramo, hexágono e círculo. Vêm 4 peças de 90°, 3 de 60°, 6 de 120° e uma de 240°, uma de 270° e uma de 300°, além de um cubo e uma pirâmide vazados. A criança vê e sente que o canto do quadrado é reto, que o do triângulo é mais fechado e o do hexágono mais aberto, e que duas peças podem completar a volta inteira de 360°. Feito em impressão 3D.",
    trabalha: ["Ângulo como abertura e giro", "Ângulo reto (90°) e ângulos menores e maiores que ele", "Os ângulos do triângulo, do quadrado, do paralelogramo e do hexágono", "A volta completa: 300° + 60°, 270° + 90°, 240° + 120°", "Visão espacial com o cubo e a pirâmide"],
    comoUsar: "Comece pelo quadrado: encaixe as quatro peças de 90° e mostre que é o mesmo canto de uma folha de papel, o ângulo reto. Depois compare com o triângulo (60°, mais fechado) e o hexágono (120°, mais aberto). No paralelogramo, a criança descobre que os cantos têm dois tamanhos. No círculo, desafie: qual peça pequena completa a de 300°? E a de 270°? Para terminar, saiam caçando ângulos retos pela casa: portas, livros, a quina da mesa.",
    fotos: 5,
    temas: [["mat", "4", 5]],
    shopee: "https://shopee.com.br/product/1933090137/58274897604/",
    preco: "59,90",
  },
];

export const jogosDoTema = (m: Materia, ano: string, tema: number) =>
  LOJA.filter((p) => aVenda(p) && p.temas.some(([a, b, c]) => a === m && b === ano && c === tema));

export const produtoPorSlug = (slug: string) => LOJA.find((p) => p.slug === slug);
