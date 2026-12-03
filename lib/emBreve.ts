/**
 * Materiais grátis pausados ("Em breve").
 *
 * Decisão da Stephanie (dez/2026): fica grátis só o que é da primeira fase de cada trilha.
 * Todo o resto que era grátis aparece como "Em breve" até virar produto pago ou voltar.
 * Os PDFs destes caminhos saíram de `public/` (estão guardados em `ferramentas/pdfs-em-breve/`),
 * e o botão de baixar (`BaixarComLogin`) mostra "Em breve" para eles em qualquer página.
 *
 * Para liberar um material de novo: tire o caminho daqui e devolva o PDF para `public/`.
 */
export const PDFS_EM_BREVE = new Set<string>([
  // apostilas grátis fora da fase 1
  "/apostilas-pdf/separar-e-comparar.pdf",
  "/apostilas-pdf/juntar-e-tirar.pdf",
  "/apostilas-pdf/formas-e-padroes.pdf",
  "/apostilas-pdf/de-que-e-feito.pdf",
  "/apostilas-pdf/ouvir-o-mundo.pdf",
  "/apostilas-pdf/ler-bonito.pdf",
  "/apostilas-pdf/versos-de-bolso.pdf",
  "/apostilas-pdf/divide-ai.pdf",
  "/apostilas-pdf/detetives-de-dados.pdf",
  "/apostilas-pdf/ontem-hoje-e-amanha.pdf",
  // treinos diários fora da fase 1 (e os que vêm em kits pagos)
  "/treinos/treino-separar-e-comparar.pdf",
  "/treinos/treino-juntar-e-tirar.pdf",
  "/treinos/treino-formas-e-padroes.pdf",
  "/treinos/treino-ler-bonito.pdf",
  "/treinos/treino-versos-de-bolso.pdf",
  "/treinos/treino-detetives-de-dados.pdf",
  "/treinos/treino-ontem-hoje-e-amanha.pdf",
  "/treinos/treino-t-ou-d.pdf",
  "/treinos/treino-contar-ate-cem.pdf",
  "/treinos/treino-medir-o-mundo.pdf",
  "/treinos/treino-nomear-e-descrever.pdf",
  "/treinos/treino-olhar-o-ceu.pdf",
  "/treinos/treino-pedaco-por-pedaco.pdf",
  // chefões de fases que não são a primeira
  "/chefoes/chefao-matematica-3-ano-fase-3.pdf",
  "/chefoes/chefao-ciencias-3-ano-fase-4.pdf",
  "/chefoes/chefao-portugues-3-ano-fase-5.pdf",
  // materiais fora das trilhas
  "/olimpiadas/gato-de-botas.pdf",
  "/olimpiadas/gato-de-botas-simulado-30.pdf",
  "/olimpiadas/enquanto-ana-espera.pdf",
  "/olimpiadas/enquanto-ana-espera-simulado-30.pdf",
  "/olimpiadas/enquanto-ana-espera-simulado-40.pdf",
  "/a-caminho-do-presepio.pdf",
  "/desafios/diario-do-feijao.pdf",
]);

export const emBreve = (href?: string) => !!href && PDFS_EM_BREVE.has(href);
