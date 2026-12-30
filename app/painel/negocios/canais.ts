export const CANAIS = {
  google: "Google",
  chatgpt: "ChatGPT",
  ia: "Outras IAs",
  instagram: "Instagram",
  facebook: "Facebook",
  meta: "Meta sem plataforma",
  pinterest: "Pinterest",
  youtube: "YouTube",
  email: "E-mail marketing",
  anuncios: "Anúncios pagos sem plataforma",
  direto: "Direto",
  outros: "Outras origens",
  desconhecido: "Sem atribuição",
} as const;

export const TIPOS_TRAFEGO = {
  pago: "Pago",
  organico: "Orgânico",
  indefinido: "Sem classificação",
} as const;

type Canal = keyof typeof CANAIS;
type Trafego = keyof typeof TIPOS_TRAFEGO;
export type CanalId = `${Canal}:${Trafego}`;

const CANAL_SEM_DADOS: CanalId = "desconhecido:indefinido";

const fontes: [Canal, RegExp][] = [
  ["google", /^(?:google(?:[.-].+)?|googleads|gads)$/],
  ["chatgpt", /^(?:chatgpt|chat\.openai)(?:\.com)?$/],
  ["ia", /^(?:perplexity|claude|gemini|copilot|deepseek|grok|poe|phind|you\.com|chat\.mistral)(?:[.-].+)?$/],
  ["instagram", /^(?:(?:l\.)?instagram(?:\.com|-ads)?|ig)$/],
  ["facebook", /^(?:(?:[lm]\.|lm\.)?facebook(?:\.com|-ads)?|fb|fb\.com)$/],
  ["meta", /^meta(?:-ads|-referencia|-nao-classificado)?$/],
  ["pinterest", /^(?:(?:[a-z]{2}\.)?pinterest(?:\.[a-z.]+|-ads)?|pin\.it)$/],
  ["youtube", /^(?:youtube(?:\.com|-ads)?|youtu\.be|yt)$/],
  ["email", /^(?:e-?mail(?:-marketing)?|newsletter|brevo)$/],
  ["direto", /^(?:direto|direct|\(direct\))$/],
  ["anuncios", /^(?:ads|anuncios-pagos|paid)$/],
];

export function classificarCanal(origem: string | null): CanalId {
  if (!origem?.trim()) return CANAL_SEM_DADOS;
  const rotulo = origem.trim().toLowerCase();
  const moderno = /^(v2|c1)\|/.test(rotulo);
  const ler = (campo: string) => rotulo.split("|").slice(1).find((p) => p.startsWith(campo + ":"))?.slice(2);
  const fonte = moderno ? ler("s") ?? "" : rotulo.replace(/^src\s+/, "").split(/\s+\/\s+/)[0];
  const meio = moderno ? ler("m") ?? "" : "";
  const pago = /^(?:cpc|ppc|cpm|cpa|ads|paid(?:[-_].+)?|display|remarketing|pago|patrocinado|sponsored)$/.test(meio)
    || /^(?:googleads|gads|ads|anuncios-pagos|paid|(?:google|facebook|instagram|meta|youtube|pinterest)-ads)$/.test(fonte);
  const organico = /^(?:organic(?:[-_].+)?|org[aâ]nico)$/.test(meio);
  const email = /^(?:e-?mail(?:[-_]marketing)?|newsletter)$/.test(meio);
  let canal = fonte.startsWith("gemini.google.") || fonte === "copilot.microsoft.com"
    ? "ia" : fontes.find(([, padrao]) => padrao.test(fonte))?.[0];
  if (email && !pago) canal = "email";
  if (!canal || (canal === "direto" && pago)) canal = pago ? "anuncios" : fonte ? "outros" : "desconhecido";
  return `${canal}:${pago ? "pago" : organico ? "organico" : "indefinido"}`;
}

export function nomeCanal(id: CanalId) {
  const [canal, trafego] = id.split(":") as [Canal, Trafego];
  const nome = CANAIS[canal] ?? CANAIS.desconhecido;
  return trafego === "indefinido" || canal === "anuncios" ? nome : `${nome} · ${TIPOS_TRAFEGO[trafego]}`;
}

export const OPCOES_CANAIS = (Object.keys(CANAIS) as Canal[]).flatMap((canal) => {
  const tipos: Trafego[] = canal === "anuncios" ? ["pago"]
    : canal === "direto" || canal === "desconhecido" ? ["indefinido"] : ["indefinido", "organico", "pago"];
  return tipos.map((tipo): CanalId => `${canal}:${tipo}`);
});
