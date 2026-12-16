import type { Comando, Documento } from "@/lib/geradores/nucleo";

function Elemento({ c }: { c: Comando }) {
  if (c.tipo === "texto") return <text x={c.x} y={c.y} fontSize={c.tamanho} fill={c.cor} fontFamily={c.peso === "mono" ? "Courier New, monospace" : "AtlasFolha, Arial, sans-serif"} fontWeight={c.peso ? 700 : 400} textAnchor={c.alinhar === "center" ? "middle" : c.alinhar === "right" ? "end" : "start"}>{c.texto}</text>;
  if (c.tipo === "linha") return <line x1={c.de[0]} y1={c.de[1]} x2={c.ate[0]} y2={c.ate[1]} stroke={c.cor} strokeWidth={c.espessura} strokeDasharray={c.traco?.join(" ")} strokeLinecap="round" />;
  if (c.tipo === "caixa") return <rect x={c.x} y={c.y} width={c.w} height={c.h} fill={c.fundo ?? "none"} stroke={c.cor} strokeWidth=".25" />;
  if (c.tipo === "circulo") return <circle cx={c.x} cy={c.y} r={c.r} fill={c.fundo ?? "none"} stroke={c.cor} strokeWidth=".25" />;
  return <path d={c.segmentos.map((s) => s.op.toUpperCase() + s.p.join(" ")).join(" ")} fill={c.fundo ?? "none"} stroke={c.cor} strokeWidth={c.espessura ?? .25} strokeDasharray={c.traco?.join(" ")} strokeLinecap="round" strokeLinejoin="round" />;
}
export function Folha({ doc, pagina, qr }: { doc: Documento; pagina: number; qr?: string }) {
  const pg = doc.paginas[pagina];
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox={"0 0 " + doc.w + " " + doc.h} role="img" aria-label={pg.titulo + ", página " + (pagina + 1) + " de " + doc.paginas.length}>
    <title>{pg.titulo}</title>
    <rect width={doc.w} height={doc.h} fill="#fff" />
    {pg.comandos.map((c, i) => <Elemento key={i} c={c} />)}
    {qr && <path d={qr} fill="#000" transform={"translate(" + (doc.w - 42) + " " + (doc.h - 15) + ")"} />}
  </svg>;
}
