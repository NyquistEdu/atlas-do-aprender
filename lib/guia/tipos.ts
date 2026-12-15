/**
 * Guia dos Pais: o formato comum dos artigos editoriais do Atlas.
 *
 * Um artigo é um objeto TypeScript. As páginas de /duvidas e de /habilidades usam este formato e
 * são renderizadas pelo componente <ArtigoGuia>, sempre na mesma ordem. Qualquer campo opcional
 * vazio simplesmente não aparece. Para publicar um artigo novo, veja lib/guia/LEIA-ME.md.
 */

import { BNCC_ANGULOS, REFERENCIA_ANGULOS } from "@/lib/angulos";
import { BNCC_FRACOES } from "@/lib/fracoes";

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
/** cards: [título, texto, slug opcional de um kit ou apostila paga do catálogo, mostrado no cartão]. */
export type Secao = { h: string; kick?: string; p?: string[]; lista?: string[]; numerada?: string[]; cards?: [string, string, string?][] };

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
  /** Ilustração editorial após a resposta curta, usada também na imagem de compartilhamento. */
  ilustracao?: { src: string; alt: string; width: number; height: number };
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
  /** Apostila em destaque no meio do artigo (slug de um kit pago), sem tirar os recursos gratuitos. */
  destaque?: string;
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
/** Currículo Lattes da autora (conferido em 12/12/2026). */
export const LATTES = "https://busca-cv-lattes.cnpq.br/curriculo/7143571029793493";
/** Página de autoria (credenciais e método editorial). */
export const AUTORA_URL = "/sobre-a-autora";
/** Dados da autora para schema.org: só o que ela mesma informou e já aparece em /sobre-a-autora. */
/** Foto da autora, usada no quadro "Quem escreveu" e na página Sobre a autora. */
export const AUTORA_FOTO = "/autora/stephanie-kamarry.webp";

export const autoraJsonLd = () => ({
  "@type": "Person", "@id": "https://www.atlasdoaprender.com.br/sobre-a-autora#autora", name: AUTORA,
  url: "https://www.atlasdoaprender.com.br/sobre-a-autora", description: AUTORA_DESC, image: "https://www.atlasdoaprender.com.br" + AUTORA_FOTO,
  jobTitle: "Professora e pesquisadora", worksFor: { "@type": "EducationalOrganization", name: "Instituto Federal de Sergipe (IFS), Campus Lagarto" },
  alumniOf: [{ "@type": "CollegeOrUniversity", name: "Universidade Federal de Campina Grande (UFCG)" }, { "@type": "CollegeOrUniversity", name: "Universidade Federal de Sergipe (UFS)" }],
  knowsAbout: ["Educação", "Alfabetização", "Matemática nos anos iniciais", "BNCC", "Robótica"],
  sameAs: [LATTES, "https://www.instagram.com/stephaniekamarry"],
});

/** Referências já conferidas, para reaproveitar entre artigos. */
export const REF = {
  bnccAngulos: BNCC_ANGULOS,
  bnccFracoes: BNCC_FRACOES,
  geometriaOpenLearn: REFERENCIA_ANGULOS,
  bncc: { autor: "Brasil. Ministério da Educação", ano: "2018", titulo: "Base Nacional Comum Curricular", fonte: "Brasília: MEC", url: "https://basenacionalcomum.mec.gov.br/" },
  dinheiroBrasileiro: { autor: "Banco Central do Brasil", ano: "s.d.", titulo: "Cédulas e moedas", url: "https://www.bcb.gov.br/cedulasemoedas" },
  pna: { autor: "Brasil. Ministério da Educação, Secretaria de Alfabetização", ano: "2019", titulo: "PNA: Política Nacional de Alfabetização", fonte: "Brasília: MEC/SEALF", url: "https://siteal.iiep.unesco.org/sites/default/files/sit_accion_files/10078.pdf" },
  nrp: { autor: "National Reading Panel", ano: "2000", titulo: "Teaching Children to Read: An Evidence-Based Assessment of the Scientific Research Literature on Reading and Its Implications for Reading Instruction", fonte: "NICHD, NIH Pub. No. 00-4769", url: "https://www.nichd.nih.gov/publications/pubs/nrp/pages/smallbook.aspx" },
  cooper: { autor: "Cooper, H.; Nye, B.; Charlton, K.; Lindsay, J.; Greathouse, S.", ano: "1996", titulo: "The effects of summer vacation on achievement test scores: A narrative and meta-analytic review", fonte: "Review of Educational Research, 66(3), 227–268", url: "https://doi.org/10.3102/00346543066003227" },
  kimQuinn: { autor: "Kim, J. S.; Quinn, D. M.", ano: "2013", titulo: "The effects of summer reading on low-income children's literacy achievement from kindergarten to grade 8: A meta-analysis of classroom and home interventions", fonte: "Review of Educational Research, 83(3), 386–431", url: "https://doi.org/10.3102/0034654313483906" },
  dunlosky: { autor: "Dunlosky, J.; Rawson, K. A.; Marsh, E. J.; Nathan, M. J.; Willingham, D. T.", ano: "2013", titulo: "Improving students' learning with effective learning techniques: Promising directions from cognitive and educational psychology", fonte: "Psychological Science in the Public Interest, 14(1), 4–58", url: "https://doi.org/10.1177/1529100612453266" },
  sbpTelas: { autor: "Sociedade Brasileira de Pediatria", ano: "2019", titulo: "Manual de Orientação #MenosTelas #MaisSaúde", fonte: "Grupo de Trabalho Saúde na Era Digital", url: "https://sbp.com.br/fileadmin/user_upload/_22246c-ManOrient_-__MenosTelas__MaisSaude.pdf" },
  ehri: { autor: "Ehri, L. C.", ano: "2014", titulo: "Orthographic mapping in the acquisition of sight word reading, spelling memory, and vocabulary learning", fonte: "Scientific Studies of Reading, 18(1), 5–21", url: "https://doi.org/10.1080/10888438.2013.819356" },
  inepAlfabetiza: { autor: "Inep / Agência Gov", ano: "2023", titulo: "Inep publica relatório da pesquisa Alfabetiza Brasil", fonte: "Agência Gov, 4 de dezembro de 2023", url: "https://agenciagov.ebc.com.br/noticias/202312/inep-publica-relatorio-da-pesquisa-alfabetiza-brasil-1" },
  perfisFluencia: { autor: "Toledo, J.", ano: "2024", titulo: "Áudios ilustrativos que representam os perfis dos resultados aferidos (avaliação de fluência em leitura)", fonte: "Apresentação, CAEd Digital", url: "https://siarem.caeddigital.net/wp-content/uploads/2024/12/Audios-ilustrativos-que-representam-os-perfis-dos-resultados-aferidos.pdf" },
  hasbrouck: { autor: "Hasbrouck, J.; Tindal, G.", ano: "2017", titulo: "An update to compiled ORF norms (Technical Report No. 1702)", fonte: "Behavioral Research and Teaching, University of Oregon", url: "https://www.readingrockets.org/article/fluency-norms-chart-2017-update" },
  dehaene: { autor: "Dehaene, S.; Nakamura, K.; Jobert, A.; Kuroki, C.; Ogawa, S.; Cohen, L.", ano: "2010", titulo: "Why do children make mirror errors in reading? Neural correlates of mirror invariance in the visual word form area", fonte: "NeuroImage, 49, 1837–1848", url: "https://doi.org/10.1016/j.neuroimage.2009.09.024" },
  iesMat: { autor: "Fuchs, L. S.; Bucka, N.; Clarke, B.; Dougherty, B.; Jordan, N. C.; Karp, K. S.; Woodward, J.", ano: "2021", titulo: "Assisting students struggling with mathematics: Intervention in the elementary grades (WWC 2021006)", fonte: "Institute of Education Sciences, What Works Clearinghouse", url: "https://ies.ed.gov/ncee/WWC/Docs/PracticeGuide/WWC2021006-Math-PG.pdf" },
  jordan: { autor: "Jordan, N. C.; Kaplan, D.; Ramineni, C.; Locuniak, M. N.", ano: "2009", titulo: "Early math matters: Kindergarten number competence and later mathematics outcomes", fonte: "Developmental Psychology, 45(3), 850–867", url: "https://doi.org/10.1037/a0014939" },
  shanahanCompreensao: { autor: "Shanahan, T.; Callison, K.; Carriere, C.; Duke, N. K.; Pearson, P. D.; Schatschneider, C.; Torgesen, J.", ano: "2010", titulo: "Improving reading comprehension in kindergarten through 3rd grade (NCEE 2010-4038)", fonte: "Institute of Education Sciences, What Works Clearinghouse", url: "https://ies.ed.gov/sites/default/files/rel-west/document/2025/01/Improving%20Reading%20Comprehension%20in%20Kindergarten%20Through%203rd%20Grade.pdf" },
  sieglerFracoes: { autor: "Siegler, R.; Carpenter, T.; Fennell, F.; Geary, D.; Lewis, J.; Okamoto, Y.; Thompson, L.; Wray, J.", ano: "2010", titulo: "Developing effective fractions instruction for kindergarten through 8th grade (Practice Guide)", fonte: "Institute of Education Sciences, What Works Clearinghouse", url: "https://ies.ed.gov/ncee/wwc/PracticeGuide/15" },
  siegler: { autor: "Siegler, R. S.; Ramani, G. B.", ano: "2008", titulo: "Playing linear numerical board games promotes low-income children's numerical development", fonte: "Developmental Science, 11(5), 655–661", url: "https://doi.org/10.1111/j.1467-7687.2008.00714.x" },
} satisfies Record<string, Ref>;

export const dataBR = (iso: string) => { const [a, m, d] = iso.split("-"); return `${d}/${m}/${a}`; };
