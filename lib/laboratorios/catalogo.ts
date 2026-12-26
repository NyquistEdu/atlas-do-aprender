import { LAB_ANGULOS } from "../angulos";
import { LAB_FRACOES } from "../fracoes";
import { VIVAS_SEO } from "../vivasSeo";
import { VIVAS } from "../vivasLista";

export const CENTRAL = "/laboratorios";
export const TITULO_CENTRAL = "Laboratórios Virtuais e Simuladores Educativos Gratuitos";
export const DESCRICAO_CENTRAL = "Explore, experimente e descubra como a Matemática, a Ciência, a Linguagem e a Tecnologia funcionam na prática.";
export const NOTA_MEDICAO = "Na Central de Laboratórios, somamos aberturas de páginas, escolhas de áreas e modalidades, interações, desafios iniciados e acertados, uso do Modo Professor, compartilhamentos e cliques em materiais. São totais sem identificação da pessoa. As respostas e os valores manipulados ficam no navegador durante a atividade.";
export const BNCC = "https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf";

export const AREAS = {
  matematica: { nome: "Matemática", descricao: "Números, medidas e formas", arte: "matematica", cor: "verde" },
  portugues: { nome: "Português e Alfabetização", descricao: "Letras, sons e palavras", arte: "portugues", cor: "laranja" },
  ciencias: { nome: "Ciências", descricao: "Natureza e descobertas", arte: "ciencias", cor: "azul" },
  tecnologia: { nome: "Tecnologia e Robótica", descricao: "Programação e invenções", arte: "tecnologia", cor: "lilas" },
} as const;

export type Area = keyof typeof AREAS;
export type Habilidade = { codigo: string; texto: string };
export type FichaLaboratorio = {
  slug: string;
  href: string;
  nome: string;
  resumo: string;
  area: Area;
  anos: number[];
  idade: string;
  assunto: string;
  imagem: string;
  palavras: string[];
  habilidades: Habilidade[];
  status: "publicado" | "rascunho";
  destaque?: boolean;
  novidade?: boolean;
  publicado?: string;
  atualizado?: string;
  faseViva?: boolean;
};

type Plano = {
  duracao: string;
  materiais: string;
  sondagem: string;
  exploracao: string;
  discussao: string;
  desafio: string;
  avaliacao: string;
  adaptacao: string;
  continuidade: string;
};

export type LaboratorioNovo = FichaLaboratorio & {
  tituloSeo: string;
  descricaoSeo: string;
  objetivos: string[];
  instrucoes: string[];
  modos: { id: string; nome: string }[];
  plano: Plano;
  atividade: string;
  artigo: [string, string];
  complementar: [string, string];
  produtos: { tipo: "loja" | "apostila"; slug: string; beneficio: string }[];
  perguntas: [string, string][];
  referencias: [string, string][];
};

export const NOVOS: LaboratorioNovo[] = [
  {
    slug: "multiplicacao", href: CENTRAL + "/multiplicacao", status: "publicado", destaque: true, novidade: true,
    nome: "Laboratório da Multiplicação e Tabuada", area: "matematica", anos: [2, 3, 4], idade: "7 a 10 anos",
    tituloSeo: "Jogo de tabuada online grátis | Laboratório da Multiplicação",
    descricaoSeo: "Monte grupos e matrizes, descubra os padrões da tabuada e pratique cálculo mental em desafios de multiplicação para o 2º ao 4º ano.",
    resumo: "Monte grupos de frutas, veja a conta aparecer e descubra os segredos da tabuada.",
    imagem: "/laboratorios/multiplicacao.webp", assunto: "Multiplicação e divisão",
    palavras: ["tabuada", "matriz", "parcelas iguais", "grupos", "cálculo mental", "comutativa"],
    habilidades: [
      { codigo: "EF02MA07", texto: "Resolver problemas de multiplicação com adição de parcelas iguais." },
      { codigo: "EF03MA07", texto: "Relacionar parcelas iguais e disposições retangulares na multiplicação." },
      { codigo: "EF03MA03", texto: "Usar fatos básicos da adição e da multiplicação no cálculo mental ou escrito." },
      { codigo: "EF04MA05", texto: "Usar propriedades das operações em estratégias de cálculo." },
    ],
    objetivos: ["Interpretar os dois fatores como grupos e elementos por grupo.", "Comparar as duas ordens de uma multiplicação e explicar por que o total permanece.", "Usar adições, padrões e divisões exatas para conferir uma multiplicação."],
    instrucoes: ["Mude a quantidade de grupos e a quantidade de frutas em cada grupo.", "Compare o desenho, a soma e a multiplicação. Inverta os fatores para ver a matriz girar de orientação.", "Experimente os padrões ou escolha um desafio e confira sua estratégia."],
    modos: [
      { id: "explorar", nome: "Descubra a multiplicação" }, { id: "grupos", nome: "Monte os grupos" },
      { id: "operacao", nome: "Complete a operação" }, { id: "padroes", nome: "Explore os padrões" },
      { id: "tabuada", nome: "Desafio da tabuada" },
    ],
    plano: {
      duracao: "35 minutos", materiais: "Projetor, papel quadriculado e tampinhas ou fichas.",
      sondagem: "Mostre três pratos com quatro tampinhas em cada. Pergunte como contar todas sem apontar uma por uma.",
      exploracao: "Em duplas, monte 3 × 4 no laboratório. Registre a soma e desenhe a mesma disposição na malha.",
      discussao: "Compare 3 × 4 e 4 × 3. O que mudou no arranjo? O que permaneceu igual?",
      desafio: "Encontre dois arranjos diferentes de 24 frutas. Registre uma divisão para cada arranjo.",
      avaliacao: "Peça um desenho, uma soma e uma frase que explique o papel de cada fator em 4 × 5.",
      adaptacao: "Comece com grupos de dois ou cinco. Quem já domina essas tabuadas pode dobrar o resultado para prever um novo fato.",
      continuidade: "Crie problemas com bandejas ou fileiras da sala e troque os enunciados entre duplas.",
    },
    atividade: "/laboratorios/multiplicacao/atividades.pdf",
    artigo: ["/duvidas/como-ensinar-a-tabuada", "Como ensinar a tabuada sem decoreba"],
    complementar: ["/vivas/divide-ai", "Fase Viva Divide Aí!"],
    produtos: [
      { tipo: "loja", slug: "giragenio", beneficio: "Gire o disco para praticar fatos de multiplicação e divisão em família." },
      { tipo: "apostila", slug: "tabuada-sem-decoreba", beneficio: "Continue com malha quadriculada, problemas e cartas da tabuada." },
    ],
    perguntas: [
      ["Como o jogo ensina a tabuada?", "A criança monta grupos iguais e vê a mesma quantidade como uma adição e uma disposição retangular. O cálculo mental fica disponível quando quiser praticar."],
      ["O que muda se eu trocar 3 × 7 por 7 × 3?", "Você passa de três grupos de sete para sete grupos de três. Os grupos mudam. O total é 21 nas duas montagens."],
    ],
    referencias: [[BNCC, "Base Nacional Comum Curricular · Matemática"]],
  },
  {
    slug: "relogio-interativo", href: CENTRAL + "/relogio-interativo", status: "publicado", destaque: true, novidade: true,
    nome: "Relógio Interativo", area: "matematica", anos: [2, 3], idade: "7 a 9 anos",
    tituloSeo: "Relógio interativo online para aprender as horas",
    descricaoSeo: "Mova os ponteiros do relógio analógico e veja a hora digital mudar. Pratique leitura de horas e duração com situações da rotina infantil.",
    resumo: "Mova os ponteiros, leia as horas e descubra quanto tempo duram as coisas do dia a dia.",
    imagem: "/laboratorios/relogio.webp", assunto: "Horas e duração",
    palavras: ["relógio analógico", "ponteiros", "minutos", "rotina", "horário", "tempo"],
    habilidades: [
      { codigo: "EF02MA19", texto: "Medir a duração de um intervalo usando relógio digital." },
      { codigo: "EF03MA22", texto: "Registrar início, fim e duração de atividades com relógios analógico e digital." },
      { codigo: "EF03MA23", texto: "Ler os dois tipos de relógio e relacionar horas e minutos." },
    ],
    objetivos: ["Distinguir o ponteiro das horas do ponteiro dos minutos.", "Ler horários analógicos e digitais e relacioná-los às partes do dia.", "Calcular o fim e a duração de uma atividade."],
    instrucoes: ["Arraste qualquer ponteiro. Você também pode usar os botões ou os controles de hora e minuto.", "Observe o ponteiro curto avançando dentro da hora enquanto os minutos passam.", "Escolha um desafio de leitura, rotina, duração ou chegada."],
    modos: [
      { id: "explorar", nome: "Exploração livre" }, { id: "acerte", nome: "Acerte o horário" },
      { id: "leitura", nome: "Que horas são?" }, { id: "rotina", nome: "Organize sua rotina" },
      { id: "duracao", nome: "Quanto tempo passou?" }, { id: "chegada", nome: "Horário de chegada" },
    ],
    plano: {
      duracao: "35 minutos", materiais: "Projetor e fichas com horários da rotina da turma.",
      sondagem: "Mostre 8h30 e pergunte por que o ponteiro curto está entre o 8 e o 9.",
      exploracao: "Ajustem 8h no relógio e avancem 15, 30 e 45 minutos. Registrem as duas leituras a cada parada.",
      discussao: "Compare 8h e 20h. Por que os ponteiros ficam na mesma posição?",
      desafio: "Uma aula começa às 8h e dura 45 minutos. Encontre o horário final e explique como conferiu.",
      avaliacao: "Dê um início e um fim que atravessem a hora cheia. Peça uma explicação em dois passos.",
      adaptacao: "Comece por horas cheias e meias horas. Depois proponha uma duração que atravesse o meio-dia.",
      continuidade: "Planeje três atividades da tarde com início, fim e duração escritos.",
    },
    atividade: "/laboratorios/relogio-interativo/atividades.pdf",
    artigo: ["/duvidas/como-ensinar-as-horas", "Como ensinar as horas com a rotina da criança"],
    complementar: ["/mao-na-massa", "Atividades práticas do Atlas"],
    produtos: [{ tipo: "apostila", slug: "ferias-2-ano", beneficio: "Revise medidas de tempo e outros conteúdos do 2º ano." }],
    perguntas: [
      ["O ponteiro curto fica parado durante a hora?", "Ele avança aos poucos. Às 8h30 está entre o 8 e o 9, enquanto o ponteiro longo aponta para o 6."],
      ["Como descobrir a duração de uma atividade?", "Conte os minutos desde o início até o fim. De 8h45 a 9h10 são 15 minutos até as 9h e mais 10, um total de 25 minutos."],
    ],
    referencias: [[BNCC, "Base Nacional Comum Curricular · Matemática"]],
  },
  {
    slug: "mercadinho-virtual", href: CENTRAL + "/mercadinho-virtual", status: "publicado", destaque: true, novidade: true,
    nome: "Mercadinho Virtual", area: "matematica", anos: [2, 3, 4], idade: "7 a 10 anos",
    tituloSeo: "Mercadinho virtual gratuito | Sistema monetário e troco",
    descricaoSeo: "Encha o carrinho, escolha moedas e cédulas e pratique compras, orçamento e troco com o sistema monetário brasileiro.",
    resumo: "Escolha produtos, pague com dinheiro de brincadeira e confira o troco no caixa.",
    imagem: "/laboratorios/mercadinho.webp", assunto: "Dinheiro e operações",
    palavras: ["sistema monetário", "real", "centavos", "compras", "troco", "orçamento", "adição", "subtração"],
    habilidades: [
      { codigo: "EF02MA20", texto: "Estabelecer equivalências de valor entre moedas e cédulas." },
      { codigo: "EF03MA24", texto: "Resolver problemas de comparação e equivalência em compras, vendas e trocas." },
      { codigo: "EF04MA10", texto: "Relacionar décimos e centésimos ao sistema monetário brasileiro." },
    ],
    objetivos: ["Compor o mesmo valor com diferentes moedas e cédulas.", "Comparar preços e somar os itens de um carrinho.", "Calcular a diferença entre o total e o valor pago e fazer escolhas dentro de um orçamento."],
    instrucoes: ["Selecione produtos na prateleira e confira o total do carrinho.", "No caixa, escolha as moedas e cédulas de brincadeira.", "Experimente pagar, comparar preços, planejar o orçamento ou dar o troco."],
    modos: [
      { id: "explorar", nome: "Exploração livre" }, { id: "exato", nome: "Pague o valor exato" },
      { id: "troco", nome: "Descubra o troco" }, { id: "orcamento", nome: "Compre com um orçamento" },
      { id: "precos", nome: "Compare preços" }, { id: "caixa", nome: "Seja o caixa" },
    ],
    plano: {
      duracao: "40 minutos", materiais: "Projetor, papel e dinheiro de brincadeira.",
      sondagem: "Mostre duas moedas de 50 centavos e uma de 1 real. Pergunte se têm o mesmo valor.",
      exploracao: "Cada dupla monta um carrinho dentro de R$ 8 e registra o preço dos itens e a soma.",
      discussao: "Duas duplas podem pagar o mesmo total com peças diferentes? Comparem as combinações.",
      desafio: "Em uma compra de R$ 3,75, receba R$ 5,00. Dê o troco de dois jeitos.",
      avaliacao: "Peça que confiram o troco somando-o ao total da compra. A soma deve dar o valor recebido.",
      adaptacao: "Use reais inteiros primeiro. Proponha preços com centavos quando a turma dominar a regra de 100 centavos por real.",
      continuidade: "Organize um pequeno mercado com embalagens vazias, etiquetas e troca de papéis.",
    },
    atividade: "/laboratorios/mercadinho-virtual/atividades.pdf",
    artigo: ["/duvidas/como-ensinar-dinheiro-e-troco", "Como ensinar dinheiro e troco"],
    complementar: ["/mao-na-massa/mercadinho-em-casa", "Mercadinho em casa"],
    produtos: [
      { tipo: "apostila", slug: "ferias-4-ano", beneficio: "Pratique operações com dinheiro e preços com centavos no papel." },
      { tipo: "apostila", slug: "contar-ate-cem", beneficio: "Monte um mercadinho com fichas e dinheiro de brincadeira para começar pelos inteiros." },
    ],
    perguntas: [
      ["Os preços são reais?", "Os preços foram criados para a brincadeira. As moedas e cédulas são fichas educativas de valores do real."],
      ["Como confiro o troco?", "Some o troco ao total do carrinho. O resultado deve ser o valor que a pessoa entregou ao caixa."],
    ],
    referencias: [[BNCC, "Base Nacional Comum Curricular · Matemática"], ["https://www.bcb.gov.br/cedulasemoedas", "Banco Central do Brasil · Cédulas e moedas"]],
  },
];

const INTEGRADOS: FichaLaboratorio[] = [
  { slug: "fracoes", href: LAB_FRACOES, nome: "Laboratório de Frações", resumo: "Monte o inteiro, compare pedaços e encontre frações equivalentes na reta numérica.",
    area: "matematica", anos: [3, 4, 5], idade: "8 a 11 anos", assunto: "Frações", imagem: "/laboratorios/fracoes.webp",
    palavras: ["frações equivalentes", "reta numérica", "inteiro", "pedaços"], habilidades: [{ codigo: "EF04MA09", texto: "Localizar frações unitárias numa reta." }, { codigo: "EF05MA04", texto: "Identificar frações equivalentes." }], status: "publicado" },
  { slug: "angulos", href: LAB_ANGULOS, nome: "Laboratório de Ângulos", resumo: "Gire o transferidor, compare aberturas e descubra como completar uma volta.",
    area: "matematica", anos: [4, 5], idade: "9 a 11 anos", assunto: "Geometria", imagem: "/laboratorios/angulos.webp",
    palavras: ["transferidor", "ângulo reto", "graus", "volta"], habilidades: [{ codigo: "EF04MA18", texto: "Reconhecer ângulos retos e não retos." }, { codigo: "EF05MA17", texto: "Comparar ângulos em polígonos." }], status: "publicado" },
];

const ASSUNTOS_VIVAS: Record<string, string> = {
  "brincar-com-as-palavras": "Rimas e sílabas", "ouvir-as-letras": "Letras e sons", "contar-ate-cem": "Contagem e valor posicional",
  "separar-e-comparar": "Comparação e classificação", "juntar-e-tirar": "Adição e subtração", "formas-e-padroes": "Formas e padrões", "contas-grandes": "Multiplicação e divisão", "metade-e-dois-quartos": "Frações equivalentes", "centavos-e-virgulas": "Decimais e dinheiro", "cercas-e-quadradinhos": "Área e perímetro", "cantos-espelhos-e-caminhos": "Ângulos, simetria e localização", "divide-ai": "Multiplicação e divisão",
  "pedaco-por-pedaco": "Frações", "detetives-de-dados": "Tabelas e gráficos", "medir-o-mundo": "Comprimento, massa e capacidade",
  "olhar-o-ceu": "Astronomia", "eu-acho-que-porque": "Texto de opinião", "texto-passado-a-limpo": "Concordância e revisão", "cronica-de-todo-dia": "Crônica", "do-tema-a-plateia": "Pesquisa e apresentação", "detetive-da-ortografia": "Ortografia: R/RR e S/SS", "pausa-e-ponto": "Pontuação", "moral-da-historia": "Fábulas", "versos-de-bolso": "Rimas e poesia", "alem-do-ba-be-bi": "Sílabas complexas", "ler-bonito": "Fluência leitora", "era-uma-vez": "Contos de fadas", "recado-dado": "Bilhete, lista e convite", "tres-jeitos-de-dizer-metade": "Porcentagem e decimais", "mais-ou-menos-mil": "Números grandes", "quanto-cabe": "Volume e capacidade", "qual-a-chance": "Probabilidade", "pistas-no-mapa": "Plano cartesiano", "cem-dez-e-um": "Dezenas e centenas", "dez-vira-um": "Adição e subtração", "no-cofrinho": "Dinheiro", "que-horas-sao": "Horas", "formas-que-rolam": "Figuras espaciais", "tabuada-sem-decoreba": "Tabuada", "quem-mora-aqui": "Seres vivos", "da-semente-a-flor": "Plantas", "brincando-com-a-sombra": "Luz e sombra", "pelo-pena-ou-escama": "Animais", "maquina-viva": "Corpo humano", "viagem-da-gota": "Ciclo da água", "vizinhos-do-sol": "Sistema solar", "liga-acende": "Eletricidade", "lixo-tem-jeito": "Sustentabilidade", "nascer-e-crescer": "Ciclos de vida", "ouvir-o-mundo": "Som", "terra-agua-e-ar": "Solo", "quem-come-quem": "Cadeias alimentares", "pequenos-invisiveis": "Microrganismos", "mistura-e-transforma": "Misturas e transformações", "rumo-ao-norte": "Pontos cardeais", "ontem-hoje-e-amanha": "Verbos e tempos verbais", "sabia-sabia-sabia": "Acentuação", "ler-nas-entrelinhas": "Leitura inferencial", "escrever-o-nome": "Escrita do nome", "ler-o-que-eu-sei": "Primeiras leituras", "meu-corpo-meus-sentidos": "Corpo e sentidos", "maos-limpas-dentes-fortes": "Higiene e saúde", "de-que-e-feito": "Materiais", "de-dia-e-de-noite": "Dia, noite e o céu", "nomear-e-descrever": "Substantivos e adjetivos", "textos-do-dia-a-dia": "Gêneros textuais",
};
const AREA_VIVA: Record<string, Area> = { "Matemática": "matematica", "Português": "portugues", "Ciências": "ciencias" };
const FASES: FichaLaboratorio[] = VIVAS_SEO.flatMap((seo) => {
  const publicada = VIVAS.find(({ slug }) => slug === seo.slug);
  const area = AREA_VIVA[seo.materia];
  const ano = seo.ano.match(/([1-5])º/)?.[1];
  if (!publicada || !area || !ano) return [];
  return [{
    slug: seo.slug, href: `/vivas/${seo.slug}`, nome: seo.nome, area, anos: [Number(ano)],
    idade: `${seo.idade[0]} a ${seo.idade[1]} anos`, assunto: ASSUNTOS_VIVAS[seo.slug] ?? seo.nome,
    resumo: publicada.desc, imagem: `/apostilas/${seo.slug}/capa.webp`,
    palavras: [seo.descricao], habilidades: seo.bncc.map(([codigo, texto]) => ({ codigo, texto })),
    faseViva: true, status: "publicado",
  }];
});

export const LABORATORIOS = [...NOVOS, ...INTEGRADOS, ...FASES].filter((lab) => lab.status === "publicado");
export const novosPublicados = NOVOS.filter((lab) => lab.status === "publicado");
export const laboratorioDe = (slug: string) => novosPublicados.find((lab) => lab.slug === slug);
export const publico = (anos: number[]) => anos.map((ano) => `${ano}º`).join(", ").replace(/, ([^,]+)$/, " e $1") + (anos.length === 1 ? " ano" : " anos");

const normalizar = (texto: string) => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function filtrar(labs: FichaLaboratorio[], area: string, ano: string, assunto: string, habilidade: string, busca: string) {
  const termos = normalizar(busca.trim()).split(/\s+/);
  return labs.filter((lab) => {
    if (area && lab.area !== area) return false;
    if (ano && !lab.anos.includes(Number(ano))) return false;
    if (assunto && lab.assunto !== assunto) return false;
    if (habilidade && !lab.habilidades.some(({ codigo }) => codigo === habilidade)) return false;
    const texto = normalizar([lab.nome, lab.resumo, lab.assunto, AREAS[lab.area].nome, ...lab.palavras, ...lab.habilidades.flatMap(({ codigo, texto }) => [codigo, texto])].join(" "));
    return termos.every((termo) => texto.includes(termo));
  });
}
