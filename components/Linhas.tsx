import Link from "next/link";
import { LINHAS, linhaPorId, type LinhaId } from "@/lib/linhas";

/** As três portas do Atlas (página inicial e topo das páginas das linhas). */
export function Portas({ atual }: { atual?: LinhaId }) {
  return (
    <div className="portas">
      {LINHAS.map((l) => (
        <Link key={l.id} href={l.href} className={`porta${atual === l.id ? " atual" : ""}`} style={{ ["--lc" as string]: l.cor }} aria-current={atual === l.id ? "page" : undefined}>
          <span className="porta-i" aria-hidden="true">{l.icone}</span>
          <small>{l.nome}</small>
          <b>{l.chamada}</b>
          {!atual && <span className="porta-d">{l.desc}</span>}
          {!atual && <span className="porta-b">{l.botao} →</span>}
        </Link>
      ))}
    </div>
  );
}

/** Cabeçalho de uma linha, com a cor dela. */
export function CabecalhoLinha({ id, titulo, lead }: { id: LinhaId; titulo: string; lead: string }) {
  const l = linhaPorId(id);
  return (
    <section className="linha-hero" style={{ ["--lc" as string]: l.cor }}>
      <p className="eyebrow-i" style={{ margin: 0 }}><span aria-hidden="true">{l.icone}</span> {l.nome} · {l.slogan}</p>
      <h1 className="hero-t" style={{ margin: 0 }}>{titulo}</h1>
      <p className="lead" style={{ margin: 0 }}>{lead}</p>
    </section>
  );
}

export type Cartao = { href: string; titulo: string; sub?: string; capa?: string; emoji?: string; preco?: string; etiqueta?: string };

/** Cartão compacto de material (capa, título, preço). */
export function CartaoMaterial({ c, rec }: { c: Cartao; rec?: string }) {
  const gratis = !c.preco || /gr[aá]tis/i.test(c.preco);
  return (
    <Link href={c.href} className="lmat" data-rec={rec}>
      {c.capa
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={c.capa} alt="" width={566} height={800} loading="lazy" />
        : <span className="lmat-e" aria-hidden="true">{c.emoji || "📄"}</span>}
      <span className="lmat-t">
        {c.etiqueta && <small>{c.etiqueta}</small>}
        <b>{c.titulo}</b>
        {c.sub && <span>{c.sub}</span>}
      </span>
      <span className={`lmat-p${gratis ? " gratis" : ""}`}>{gratis ? "Grátis" : c.preco}</span>
    </Link>
  );
}

export function GradeMateriais({ itens, rec }: { itens: Cartao[]; rec?: string }) {
  return <div className="lmats">{itens.map((c) => <CartaoMaterial key={c.href} c={c} rec={rec} />)}</div>;
}
