"use client";

import BaixarComLogin from "@/components/BaixarComLogin";
import Link from "next/link";
import { chefaoDoTema } from "@/lib/chefoes";
import ChefaoTema from "@/components/ChefaoTema";
import { useEffect, useState } from "react";
import { APOSTILAS, GRATUITOS, KITS, TREINOS_DO_KIT, anoNome, kitDoTreino, treinoIncluso, type Apostila, type Gratuito } from "@/lib/apostilas";
import { ANOS, DE_SLUG, MATERIAS, SLUG, anoDeSlug, anoSlug, type Materia } from "@/lib/data";
import Comprar from "@/components/Comprar";
import { emBreve } from "@/lib/emBreve";

type Cat = Materia | "gerais";
const GERAIS = GRATUITOS.filter((g) => !g.materia);
const TREINOS = [...GRATUITOS.filter((g) => g.materia), ...TREINOS_DO_KIT];
// As apostilas de férias ficam na seção própria, acima da vitrine (#ferias).
const KITS_GERAIS = KITS.filter((k) => !k.ferias);
type Filtro = { m: Cat | null; y: string | null };

/** Vitrine com filtro de matéria e ano, guardado no endereço (?materia=…&ano=…) para poder compartilhar. */
export default function Vitrine() {
  const [f, setF] = useState<Filtro>({ m: null, y: null });

  // Treinos diários (gratuitos, ligados a uma matéria e série) entram junto com as apostilas nos filtros.
  const temItem = (y: string, m: Cat | null) => APOSTILAS.some((a) => a.ano === y && (!m || a.materia === m)) || TREINOS.some((t) => t.ano === y && (!m || t.materia === m));

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const qm = q.get("materia") || "";
    const m: Cat | null = qm === "gerais" ? "gerais" : DE_SLUG[qm] || null;
    const a = q.get("ano");
    let y = a && ANOS.some(([k]) => k === anoDeSlug(a)) ? anoDeSlug(a) : null;
    if (y && m !== "gerais" && !temItem(y, m)) y = null;
    setF({ m, y });
  }, []);

  const mudar = (n: Filtro) => {
    // se a série escolhida não tem apostila na matéria nova, volta para "todas as séries"
    if (n.y && n.m !== "gerais" && !temItem(n.y, n.m)) n = { ...n, y: null };
    setF(n);
    const q = new URLSearchParams();
    if (n.m) q.set("materia", n.m === "gerais" ? "gerais" : SLUG[n.m]);
    if (n.y) q.set("ano", anoSlug(n.y));
    const s = q.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  };

  // Os materiais gerais (gratuitos) valem para todas as séries: aparecem em "Todas" e em "Gerais", com qualquer série.
  const conta = (m: Cat | null, y: string | null) =>
    (m === "gerais" ? 0 : [...APOSTILAS, ...TREINOS].filter((a) => (!m || a.materia === m) && (!y || a.ano === y)).length) + (!m || m === "gerais" ? GERAIS.length + KITS_GERAIS.length : 0);
  const gratis = !f.m || f.m === "gerais" ? GERAIS : [];
  const treinos = f.m === "gerais" ? [] : TREINOS.filter((t) => (!f.m || t.materia === f.m) && (!f.y || t.ano === f.y));
  const kits = !f.m || f.m === "gerais" ? KITS_GERAIS : [];
  const lista = f.m === "gerais" ? [] : APOSTILAS.filter((a) => (!f.m || a.materia === f.m) && (!f.y || a.ano === f.y));
  const total = kits.length + gratis.length + treinos.length + lista.length;

  return (
    <>
      <div className="filters">
        <div className="seg subj pilulas" role="group" aria-label="Matéria">
          <button type="button" aria-pressed={!f.m} onClick={() => mudar({ ...f, m: null })}>Todas</button>
          {(Object.keys(MATERIAS) as Materia[]).map((m) => (
            <button key={m} type="button" data-s={m} aria-pressed={f.m === m} onClick={() => mudar({ ...f, m })}>
              {MATERIAS[m]} <span className="conta">{conta(m, null)}</span>
            </button>
          ))}
          <button type="button" data-s="gerais" aria-pressed={f.m === "gerais"} onClick={() => mudar({ ...f, m: "gerais" })}>
            Gerais <span className="conta">{conta("gerais", null)}</span>
          </button>
        </div>
        <div className="seg yr pilulas" role="group" aria-label="Série">
          <button type="button" aria-pressed={!f.y} onClick={() => mudar({ ...f, y: null })}>Todas as séries</button>
          {ANOS.map(([y]) => {
            const n = conta(f.m, y);
            return (
              <button key={y} type="button" aria-pressed={f.y === y} disabled={n === 0} onClick={() => mudar({ ...f, y })} title={n === 0 ? "Ainda não há apostila para esta série" : undefined}>
                {anoNome(y)}<span className="conta">{n > 0 ? n : "em breve"}</span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="meta" aria-live="polite">{total === 1 ? "1 material" : `${total} materiais`}</p>
      <div className="vitrine">
        {kits.map((k) => (
          <article className="produto" key={k.slug} style={{ ["--sc" as string]: "var(--por)" }}>
            <Link href={`/apostilas/${k.slug}`} className="produto-capa" aria-label={`Ver detalhes de ${k.titulo}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/apostilas/${k.slug}/capa.webp`} alt={k.seo?.altCapa || `Capa do kit ${k.titulo}`} width={566} height={800} loading="lazy" />
            </Link>
            <div className="produto-info">
              <div className="tags"><span className="tag por">{k.selo}</span><span className="tag">Kit temático</span><span className="tag">{k.publico}</span></div>
              <h3><Link href={`/apostilas/${k.slug}`}>{k.titulo}</Link></h3>
              <p className="meta">{k.subtitulo} · {k.paginas} páginas</p>
              <div className="row">
                <Comprar slug={k.slug} titulo={k.titulo} checkout={k.checkout} preco={k.preco} />
                <Link className="btn small ghost" href={`/apostilas/${k.slug}`}>Ver páginas</Link>
              </div>
            </div>
          </article>
        ))}
        {gratis.map((g) => (
          <article className="produto" key={g.slug} style={{ ["--sc" as string]: "var(--cie)" }}>
            <Link href={`/apostilas/${g.slug}`} className="produto-capa" aria-label={`Ver detalhes de ${g.titulo}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/apostilas/${g.slug}/capa.webp`} alt={`Capa do ${g.titulo}`} width={566} height={800} loading="lazy" />
            </Link>
            <div className="produto-info">
              <div className="tags">{emBreve(g.arquivo) ? <span className="tag">Em breve</span> : <span className="tag cie">Gratuito</span>}<span className="tag">Geral</span><span className="tag">{g.publico ?? "Todas as séries"}</span></div>
              <h3><Link href={`/apostilas/${g.slug}`}>{g.titulo}</Link></h3>
              <p className="meta">{g.subtitulo} · {g.paginas} páginas</p>
              <div className="row">
                <BaixarComLogin className="btn small" href={g.arquivo} nome={g.nomeArquivo} titulo={g.titulo} />
                <Link className="btn small ghost" href={`/apostilas/${g.slug}`}>Ver páginas</Link>
              </div>
            </div>
          </article>
        ))}
        {lista.map((a) => {
          const t = treinos.find((x) => x.apostila === a.slug);
          const ch = chefaoDoTema(a.materia, a.ano, a.tema);
          if (!t && !ch) return <CartaoApostila key={a.slug} a={a} />;
          return (
            <div className="par" key={a.slug} style={{ ["--sc" as string]: `var(--${a.materia})` }}>
              <p className="par-t"><b>{treinoIncluso(a.slug) ? "Kit:" : "Use junto:"}</b> a apostila explica e aprofunda{t ? (treinoIncluso(a.slug) ? "; o treino diário vem junto na compra e fixa, um pouquinho por dia" : "; o treino diário fixa, um pouquinho por dia") : ""}{ch ? "; o chefão mostra se a criança já pode passar de fase" : ""}.</p>
              <CartaoApostila a={a} />
              {t && <CartaoTreino t={t} />}
              {ch && <ChefaoTema c={ch} largo />}
            </div>
          );
        })}
        {treinos.filter((t) => !lista.some((a) => a.slug === t.apostila)).map((t) => <CartaoTreino key={t.slug} t={t} />)}
      </div>
    </>
  );
}

function CartaoTreino({ t }: { t: Gratuito }) {
  const kit = kitDoTreino(t);
  return (
    <article className="produto" style={{ ["--sc" as string]: `var(--${t.materia})` }}>
      <Link href={`/apostilas/${t.slug}`} className="produto-capa" aria-label={`Ver detalhes de ${t.titulo}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/apostilas/${t.slug}/capa.webp`} alt={`Capa do ${t.titulo}`} width={566} height={800} loading="lazy" />
      </Link>
      <div className="produto-info">
        <div className="tags">{kit ? <span className="tag">Incluído no kit</span> : emBreve(t.arquivo) ? <span className="tag">Em breve</span> : <span className="tag cie">Gratuito</span>}<span className={`tag ${t.materia}`}>{MATERIAS[t.materia!]}</span><span className="tag">{anoNome(t.ano!)}</span><span className="tag">Treino diário</span></div>
        <h3><Link href={`/apostilas/${t.slug}`}>{t.titulo}</Link></h3>
        <p className="meta">{t.subtitulo} · {t.paginas} páginas</p>
        <div className="row">
          {kit ? <Link className="btn small" href={`/apostilas/${kit.slug}`}>Vem no kit · {kit.preco}</Link> : <BaixarComLogin className="btn small" href={t.arquivo} nome={t.nomeArquivo} titulo={t.titulo} />}
          <Link className="btn small ghost" href={`/apostilas/${t.slug}`}>Ver páginas</Link>
        </div>
      </div>
    </article>
  );
}

function CartaoApostila({ a }: { a: Apostila }) {
  return (
    <article className="produto" style={{ ["--sc" as string]: `var(--${a.materia})` }}>
      <Link href={`/apostilas/${a.slug}`} className="produto-capa" aria-label={`Ver detalhes de ${a.titulo}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/apostilas/${a.slug}/capa.webp`} alt={`Capa da apostila ${a.titulo}`} width={566} height={800} loading="lazy" />
      </Link>
      <div className="produto-info">
        <div className="tags">{a.arquivo && <span className="tag cie">Gratuito</span>}<span className={`tag ${a.materia}`}>{MATERIAS[a.materia]}</span><span className="tag">{anoNome(a.ano)}</span><span className="tag">Apostila</span></div>
        <h3><Link href={`/apostilas/${a.slug}`}>{a.titulo}</Link></h3>
        <p className="meta">{a.subtitulo} · {a.paginas} páginas{treinoIncluso(a.slug) ? " + treino diário" : ""}</p>
        <div className="row">
          {a.arquivo ? <BaixarComLogin className="btn small" href={a.arquivo} nome={a.nomeArquivo} titulo={a.titulo} /> : <Comprar slug={a.slug} titulo={a.titulo} checkout={a.checkout} preco={a.preco} />}
          <Link className="btn small ghost" href={`/apostilas/${a.slug}`}>Ver páginas</Link>
        </div>
      </div>
    </article>
  );
}
