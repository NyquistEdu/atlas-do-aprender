import type { Metadata } from "next";
import BaixarComLogin from "@/components/BaixarComLogin";
import { MATERIAIS, PELA_ESCOLA } from "@/lib/olimpiadas";
import { KITS } from "@/lib/apostilas";

const KITS_OLIMPIADA = KITS.filter((k) => k.slug === "rapunzel-olimpiada" && k.checkout);
import ListaOlimpiadas from "./ListaOlimpiadas";
import { CONTATO } from "@/lib/contato";
import { emBreve } from "@/lib/emBreve";

export const metadata: Metadata = {
  title: "Olimpíadas para crianças com inscrição individual",
  alternates: { canonical: "/olimpiadas" },
  description: "Olimpíadas em que a criança pode se inscrever sem depender da escola, como a Olimpíada de Literatura, e materiais gratuitos do Atlas para se preparar.",
};

export default function Olimpiadas() {
  return (
    <div className="wrap">
      <p className="eyebrow-i">Para ir além</p>
      <h1 className="hero-t">Olimpíadas para crianças</h1>
      <p className="lead">Olimpíadas dão um objetivo para estudar, ensinam a lidar com prova e tempo e celebram o esforço. Aqui estão as que aceitam crianças dos anos iniciais e em que a família pode fazer a inscrição sozinha, além dos materiais que preparamos para elas.</p>

      <h3 className="sec-t">Inscrição individual, sem depender da escola</h3>
      <ListaOlimpiadas />

      <h3 className="sec-t">Materiais do Atlas para a Olimpíada de Literatura</h3>
      <p className="meta">Kits e apostilas para preparar as competições. Material independente, sem ligação com a organização da olimpíada.</p>
      <div className="vitrine">
        {KITS_OLIMPIADA.map((k) => (
          <article className="produto" key={k.slug} style={{ ["--sc" as string]: "var(--por)" }}>
            <a href={`/apostilas/${k.slug}`} className="produto-capa" aria-label={`Ver ${k.titulo}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/apostilas/${k.slug}/capa.webp`} alt={`Capa do ${k.titulo}`} width={800} height={1131} loading="lazy" />
            </a>
            <div className="produto-info">
              <div className="tags"><span className="tag mat">Próxima edição</span><span className="tag por">Mirim 29</span></div>
              <h3>{k.titulo.split(" · ")[0]} · kit de preparação</h3>
              <p className="meta">conto dos Irmãos Grimm · {k.paginas} páginas · {k.preco}</p>
              <p style={{ margin: 0 }}>{k.subtitulo}.</p>
              <ul className="dentro">{k.dentro.slice(1, 5).map((d) => <li key={d}>{d}</li>)}</ul>
              <div className="row"><a className="btn small" href={`/apostilas/${k.slug}`}>Ver o kit · {k.preco}</a></div>
            </div>
          </article>
        ))}
        {MATERIAIS.map((m) => (
          <article className="produto" key={m.slug} style={{ ["--sc" as string]: "var(--por)" }}>
            <BaixarComLogin href={m.arquivo} nome={m.nomeArquivo} titulo={m.titulo} className="produto-capa" ariaLabel={`Baixar ${m.titulo}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/olimpiadas/${m.slug}.webp`} alt={`Capa da apostila ${m.titulo}`} width={566} height={800} loading="lazy" />
            </BaixarComLogin>
            <div className="produto-info">
              <div className="tags">{emBreve(m.arquivo) ? <span className="tag">Em breve</span> : <span className="tag cie">Gratuito · edição 2026</span>}<span className="tag por">{m.competicao.split(" · ")[1]}</span></div>
              <h3>{m.titulo}</h3>
              <p className="meta">{m.autor} · {m.paginas} páginas</p>
              <p style={{ margin: 0 }}>{m.resumo}</p>
              <ul className="dentro">{m.dentro.map((d) => <li key={d}>{d}</li>)}</ul>
              <div className="row"><BaixarComLogin className="btn small" href={m.arquivo} nome={m.nomeArquivo} titulo={m.titulo} /><a className="btn small ghost" href={`/apostilas/olimpiada-${m.slug}`}>Ver páginas</a></div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="sec-t">Pela escola: vale perguntar</h3>
      <p className="meta">Estas também aceitam os anos iniciais, mas a inscrição é feita pela escola. Se a criança estuda numa escola, pergunte se ela participa.</p>
      <div className="card">
        <ul className="escola">
          {PELA_ESCOLA.map(([n, q, d]) => <li key={n}><b>{n}</b> <span className="meta">· {q}</span><br />{d}</li>)}
        </ul>
      </div>

      <div className="feedback">
        <p className="feedback-t">Dicas para a preparação</p>
        <p>Comece cedo e em doses pequenas: 15 minutos por dia rendem mais que uma maratona na véspera. Leia o livro mais de uma vez, faça simulados com relógio e, no dia, escolha um horário calmo. Nas provas em que se pode consultar o texto, ensine a criança a voltar ao livro antes de responder.</p>
        <p className="note">Datas e valores são da edição 2026 e mudam a cada ano: confira sempre no site oficial. As internacionais são feitas pela Olimpíadas Internacionais (Mathletes), representante no Brasil, e algumas têm prova em inglês. Conhece outra olimpíada aberta a crianças? <a href={`mailto:${CONTATO.email}`}>Escreva para a gente</a>.</p>
      </div>
    </div>
  );
}
