export const KIT_ANGULOS = "/loja/kit-de-angulos";
export const LAB_ANGULOS = "/vivas/angulos";
export const PDF_ANGULOS = "/apostilas-pdf/atividades-angulos-4-e-5-ano.pdf";

export const PECAS_ANGULOS = [
  { graus: 60, quantidade: 3 }, { graus: 90, quantidade: 4 }, { graus: 120, quantidade: 6 },
  { graus: 240, quantidade: 1 }, { graus: 270, quantidade: 1 }, { graus: 300, quantidade: 1 },
];

export const TIPOS_ANGULOS = [
  { nome: "nulo", exemplo: 0, explicacao: "Não houve giro. Os dois lados coincidem." },
  { nome: "agudo", exemplo: 60, explicacao: "Maior que 0° e menor que 90°." },
  { nome: "reto", exemplo: 90, explicacao: "Exatamente 90°: um quarto de volta." },
  { nome: "obtuso", exemplo: 120, explicacao: "Maior que 90° e menor que 180°." },
  { nome: "raso", exemplo: 180, explicacao: "Exatamente 180°: meia volta." },
  { nome: "reflexo", exemplo: 240, explicacao: "Maior que 180° e menor que 360°." },
  { nome: "completo", exemplo: 360, explicacao: "Exatamente 360°: uma volta inteira." },
] as const;

export function tipoDeAngulo(graus: number) {
  if (graus === 0) return TIPOS_ANGULOS[0];
  if (graus < 90) return TIPOS_ANGULOS[1];
  if (graus === 90) return TIPOS_ANGULOS[2];
  if (graus < 180) return TIPOS_ANGULOS[3];
  if (graus === 180) return TIPOS_ANGULOS[4];
  if (graus < 360) return TIPOS_ANGULOS[5];
  return TIPOS_ANGULOS[6];
}

export const ARTIGOS_ANGULOS = [
  { slug: "como-ensinar-angulos-para-criancas", label: "7 atividades para ensinar ângulos em casa" },
  { slug: "atividades-sobre-angulos-4-ano", label: "Atividades de ângulos para o 4º ano" },
  { slug: "plano-de-aula-angulos-4-ano", label: "Plano de aula · EF04MA18" },
  { slug: "ensinar-angulos-com-materiais-manipulaveis", label: "Como ensinar com materiais manipuláveis" },
  { slug: "tipos-de-angulos", label: "Tipos de ângulos ilustrados" },
];

export const BNCC_ANGULOS = {
  autor: "Brasil. Ministério da Educação", ano: "2018", titulo: "Base Nacional Comum Curricular · Matemática, 4º e 5º ano",
  url: "https://basenacionalcomum.mec.gov.br/images/BNCC_EI_EF_110518_versaofinal_site.pdf#page=295",
};

export const REFERENCIA_ANGULOS = {
  autor: "The Open University", ano: "s.d.", titulo: "Geometry · Angles, notation and measurement", fonte: "OpenLearn",
  url: "https://www.open.edu/openlearn/science-maths-technology/mathematics-statistics/geometry/content-section-2.8/?printable=1",
};

export function guiaDeAngulo(indice: number) {
  const slug = ARTIGOS_ANGULOS[indice].slug;
  return {
    slug, caminho: "/duvidas/" + slug, tema: "matematica" as const, emoji: "📐",
    publicado: "2026-12-13", atualizado: "2026-12-13",
    ilustracao: { src: "/angulos/transferidor.png", alt: "Transferidor circular com duas hastes marcando uma abertura de 120 graus", width: 1200, height: 630 },
    referencias: [BNCC_ANGULOS, REFERENCIA_ANGULOS],
    relacionados: ARTIGOS_ANGULOS.filter((_, i) => i !== indice).map(({ slug }) => "/duvidas/" + slug),
  };
}
