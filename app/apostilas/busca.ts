export function normalizar(texto: string) {
  return texto.replace(/(\d)[º°ª]/g, "$1").normalize("NFKD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function consulta(texto: string) {
  const normalizado = normalizar(texto);
  const ano = normalizado.match(/\b(\d{1,2})o? ano\b/)?.[1];
  const termos = normalizado.replace(/\b\d{1,2}o? ano\b/g, "").split(" ")
    .filter((termo) => termo && !["a", "de", "do", "da", "e", "em", "o", "para"].includes(termo));
  return { ano, termos };
}
