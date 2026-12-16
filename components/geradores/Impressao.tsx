import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import QRCode from "qrcode";
import { url } from "@/lib/seo";
import type { Documento } from "@/lib/geradores/nucleo";
import { Folha } from "./Folha";

export async function imprimirEm(frame: HTMLIFrameElement, doc: Documento) {
  const pagina = frame.contentDocument;
  const janela = frame.contentWindow;
  if (!pagina || !janela) throw new Error("Não foi possível abrir o documento para impressão.");

  const tela = pagina.createElement("div");
  const style = pagina.createElement("style");
  style.textContent = `
    @font-face { font-family: AtlasFolha; src: url('/geradores/fontes/AtlasFolha-Regular.ttf'); font-weight: 400; }
    @font-face { font-family: AtlasFolha; src: url('/geradores/fontes/AtlasFolha-Bold.ttf'); font-weight: 700; }
    @page { size: ${doc.w}mm ${doc.h}mm; margin: 0; }
    html, body { margin: 0; padding: 0; }
    svg { display: block; width: ${doc.w}mm; height: ${doc.h}mm; print-color-adjust: exact; }
    svg:not(:last-child) { break-after: page; }
  `;
  pagina.title = doc.titulo;
  pagina.head.replaceChildren(style);
  pagina.body.replaceChildren(tela);
  const raiz = createRoot(tela);
  const qr = QRCode.create(url(doc.href), { errorCorrectionLevel: "M" }).modules;
  const passo = 10.7 / qr.size;
  const codigo: string[] = [];
  for (let y = 0; y < qr.size; y++) for (let x = 0; x < qr.size; x++) {
    if (qr.get(y, x)) codigo.push("M" + x * passo + " " + y * passo + "h" + passo + "v" + passo + "h-" + passo + "Z");
  }
  try {
    flushSync(() => raiz.render(doc.paginas.map((_, i) => <Folha doc={doc} pagina={i} key={i} qr={codigo.join(" ")} />)));
    await Promise.all([pagina.fonts.load("400 12px AtlasFolha"), pagina.fonts.load("700 12px AtlasFolha")]);
    const limpar = () => { raiz.unmount(); tela.remove(); };
    janela.addEventListener("afterprint", limpar, { once: true });
    janela.print();
  } catch (erro) {
    raiz.unmount();
    tela.remove();
    throw erro;
  }
}
