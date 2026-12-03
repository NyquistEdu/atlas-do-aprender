/**
 * PDFs que não podem ser baixados pelo site ("Em breve").
 *
 * Em dez/2026 a Stephanie pausou os materiais grátis fora da primeira fase das trilhas. Hoje
 * todos eles já voltaram a ser grátis ou viraram kits pagos na Kiwify, e a lista guarda só os
 * treinos que vêm dentro de kits pagos: se algum cadastro deixar de ligar o treino ao kit, o
 * botão mostra "Em breve" em vez de baixar. Esses PDFs não ficam em `public/` nem no repositório
 * (que é público); a entrega é pela área de membros da Kiwify.
 *
 * Para pausar um material grátis: ponha o caminho do PDF aqui e tire o arquivo de `public/`.
 */
export const PDFS_EM_BREVE = new Set<string>([
  // treinos que vêm dentro de kits pagos
  "/treinos/treino-juntar-e-tirar.pdf",
  "/treinos/treino-formas-e-padroes.pdf",
  "/treinos/treino-ler-bonito.pdf",
  "/treinos/treino-detetives-de-dados.pdf",
  "/treinos/treino-ontem-hoje-e-amanha.pdf",
  "/treinos/treino-contar-ate-cem.pdf",
  "/treinos/treino-medir-o-mundo.pdf",
  "/treinos/treino-nomear-e-descrever.pdf",
  "/treinos/treino-olhar-o-ceu.pdf",
  "/treinos/treino-pedaco-por-pedaco.pdf",
]);

export const emBreve = (href?: string) => !!href && PDFS_EM_BREVE.has(href);
