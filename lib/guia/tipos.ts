/**
 * Guia dos Pais: o formato comum dos artigos editoriais do Atlas.
 *
 * Um artigo é um objeto TypeScript. As páginas de /duvidas e de /habilidades usam este formato e
 * são renderizadas pelo componente <ArtigoGuia>, sempre na mesma ordem. Qualquer campo opcional
 * vazio simplesmente não aparece. Para publicar um artigo novo, veja lib/guia/LEIA-ME.md.
 */

export type TemaGuia = "alfabetizacao" | "fluencia" | "trocas" | "matematica" | "anos" | "rotina" | "ferias";

export const TEMAS_GUIA: { id: TemaGuia; nome: string; emoji: string; desc: string }[] = [
  { id: "alfabetizacao", nome: "Alfabetização", emoji: "🔤", desc: "Letras, sons, sílabas, o próprio nome e as primeiras leituras." },
  { id: "fluencia", nome: "Fluência e compreensão leitora", emoji: "📖", desc: "Ler com ritmo, precisão e entendendo o que leu." },
  { id: "trocas", nome: "Trocas de letras", emoji: "🔁", desc: "T e D, P e B, F e V: por que acontece e como treinar." },
  { id: "matematica", nome: "Matemática", emoji: "🔢", desc: "Números, operações, tabuada e o jeito de ensinar em casa." },
  { id: "anos", nome: "O que a criança aprende em cada ano", emoji: "🧭", desc: "O que a BNCC espera do 1º ao 5º ano e como acompanhar." },
  { id: "rotina", nome: "Rotina e estudo em casa", emoji: "🏠", desc: "Quanto tempo estudar, dever de casa, hábito de leitura e jogos." },
  { id: "ferias", nome: "Férias e volta às aulas", emoji: "☀️", desc: "Aprender nas férias sem virar escola e chegar bem ao próximo ano." },
];

/** Bloco de texto: parágrafos, lista, lista numerada ou cartões [título, texto]. */
export type Secao = { h: string; kick?: string; p?: string[]; lista?: string[]; numerada?: string[]; cards?: [string, string][] };

/** Referência verificável: só entra o que foi aberto e conferido. */
export type Ref = { autor: string; ano: string; titulo: string; fonte?: string; url: string };

export type Artigo = {
  slug: string;
  /** Endereço da página (as URLs antigas são mantidas). */
  caminho: string;
  tema: TemaGuia;
  /** A dúvida como os pais perguntam; é o h1. */
  pergunta: string;
  /** Título para o Google, se diferente da pergunta. */
  titulo?: string;
  descricao: string;
  emoji?: string;
  /** Resposta objetiva, em 2 ou 3 frases, logo abaixo do título. */
  resposta: string;
  /** Explicação pedagógica. */
  explicacao: Secao[];
  /** Exemplos práticos. */
  exemplos?: Secao;
  /** Atividades para fazer em casa. */
  emCasa?: string[];
  /** Teste gratuito em destaque. */
  teste?: { href: string; botao: string; texto: string };
  /** Materiais recomendados: slug do catálogo, "viva:slug", "mao:slug" ou caminho de ferramenta (ex.: "/fluencia"). Separados sozinhos em ferramentas, gratuitos e pagos. */
  recomendados?: string[];
  /** Quando procurar ajuda profissional. */
  ajuda?: string;
  faq?: [string, string][];
  referencias?: Ref[];
  autoria?: string;
  /** AAAA-MM-DD */
  atualizado: string;
  publicado?: string;
  /** Caminhos de outros artigos ou páginas do Atlas. */
  relacionados?: string[];
};

export const AUTORA = "Stephanie Kamarry";
export const AUTORA_DESC = "professora, pesquisadora e mãe de três";

/** Referências já conferidas, para reaproveitar entre artigos. */
export const REF = {
  bncc: { autor: "Brasil. Ministério da Educação", ano: "2018", titulo: "Base Nacional Comum Curricular", fonte: "Brasília: MEC", url: "https://basenacionalcomum.mec.gov.br/" },
  pna: { autor: "Brasil. Ministério da Educação, Secretaria de Alfabetização", ano: "2019", titulo: "PNA: Política Nacional de Alfabetização", fonte: "Brasília: MEC/SEALF", url: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/10078.pdf" },
  nrp: { autor: "National Reading Panel", ano: "2000", titulo: "Teaching Children to Read: An Evidence-Based Assessment of the Scientific Research Literature on Reading and Its Implications for Reading Instruction", fonte: "NICHD, NIH Pub. No. 00-4769", url: "https://www.nichd.nih.gov/publications/pubs/nrp/pages/smallbook.aspx" },
  cooper: { autor: "Cooper, H.; Nye, B.; Charlton, K.; Lindsay, J.; Greathouse, S.", ano: "1996", titulo: "The effects of summer vacation on achievement test scores: A narrative and meta-analytic review", fonte: "Review of Educational Research, 66(3), 227–268", url: "https://doi.org/10.3102/00346543066003227" },
  kimQuinn: { autor: "Kim, J. S.; Quinn, D. M.", ano: "2013", titulo: "The effects of summer reading on low-income children's literacy achievement from kindergarten to grade 8: A meta-analysis of classroom and home interventions", fonte: "Review of Educational Research, 83(3), 386–431", url: "https://doi.org/10.3102/0034654313483906" },
  dunlosky: { autor: "Dunlosky, J.; Rawson, K. A.; Marsh, E. J.; Nathan, M. J.; Willingham, D. T.", ano: "2013", titulo: "Improving students' learning with effective learning techniques: Promising directions from cognitive and educational psychology", fonte: "Psychological Science in the Public Interest, 14(1), 4–58", url: "https://doi.org/10.1177/1529100612453266" },
  sbpTelas: { autor: "Sociedade Brasileira de Pediatria", ano: "2019", titulo: "Manual de Orientação #MenosTelas #MaisSaúde", fonte: "Grupo de Trabalho Saúde na Era Digital", url: "https://sbp.com.br/fileadmin/user_upload/_22246c-ManOrient_-__MenosTelas__MaisSaude.pdf" },
} satisfies Record<string, Ref>;

export const dataBR = (iso: string) => { const [a, m, d] = iso.split("-"); return `${d}/${m}/${a}`; };
