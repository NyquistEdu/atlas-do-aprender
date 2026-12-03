/**
 * Materiais grátis pausados ("Em breve").
 *
 * Decisão da Stephanie (dez/2026): nas trilhas, fica grátis só a primeira fase; as apostilas e os
 * treinos das outras fases aparecem como "Em breve" até virarem produto pago ou voltarem.
 * Materiais fora das trilhas (olimpíadas, presépio, desafio, T ou D, chefões) continuam grátis.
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
  "/treinos/treino-contar-ate-cem.pdf",
  "/treinos/treino-medir-o-mundo.pdf",
  "/treinos/treino-nomear-e-descrever.pdf",
  "/treinos/treino-olhar-o-ceu.pdf",
  "/treinos/treino-pedaco-por-pedaco.pdf",
]);

export const emBreve = (href?: string) => !!href && PDFS_EM_BREVE.has(href);
