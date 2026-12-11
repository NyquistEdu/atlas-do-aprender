"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ANOS, anoCurto } from "@/lib/data";
import { ESTACOES, NIVEIS, ORDEM_ESTACOES, caminhoFoto, type Cartao, type Estacao } from "@/lib/maoNaMassaInfo";
import { ConviteConta } from "@/components/Acesso";
import styles from "./catalogo.module.css";

const fotosEstacoes: Record<Estacao, string> = {
  inv: "roda-dagua",
  lab: "neve-de-mentira",
  num: "pizza-de-papel-das-fracoes",
  pal: "detetive-da-ortografia",
};

const destaques = ["leite-magico", "caixote-o-robo-de-caixa", "borboletas-de-tinta"];

const normalizar = (texto: string) => texto.toLowerCase().normalize("NFD")
  .replace(/\p{Diacritic}/gu, "").replace(/[^a-z0-9]+/g, " ").trim();

function Foto({ slug, destaque = false }: { slug: string; destaque?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={caminhoFoto(slug)} alt="" width={400} height={300} loading={destaque ? "eager" : "lazy"} />
  );
}

export default function Mao({ itens }: { itens: Cartao[] }) {
  const [estacao, setEstacao] = useState<"all" | Estacao>("all");
  const [ano, setAno] = useState("all");
  const [busca, setBusca] = useState("");
  const [soTrilha, setSoTrilha] = useState(false);
  const [soGuia, setSoGuia] = useState(false);
  const tituloCatalogo = useRef<HTMLHeadingElement>(null);

  const consulta = normalizar(busca);
  const termos = consulta ? consulta.split(" ") : [];
  const filtrados = itens.filter((x) => (
    (estacao === "all" || x.est === estacao) &&
    (ano === "all" || Number(x.y) <= Number(ano)) &&
    (!soTrilha || x.tema) &&
    (!soGuia || x.guia) &&
    termos.every((termo) => normalizar(`${x.n} ${x.sub} ${ESTACOES[x.est].nome}`).includes(termo))
  ));
  const grupos = ORDEM_ESTACOES.map((k) => [k, filtrados.filter((x) => x.est === k)] as const).filter(([, lista]) => lista.length);
  const sugestoes = destaques.flatMap((slug) => itens.filter((x) => x.slug === slug && x.foto));
  const temFiltros = estacao !== "all" || ano !== "all" || Boolean(busca) || soTrilha || soGuia;

  function abrirEstacao(est: Estacao) {
    setEstacao(est);
    tituloCatalogo.current?.focus({ preventScroll: true });
    tituloCatalogo.current?.scrollIntoView({ block: "start" });
  }

  function limpar() {
    setEstacao("all");
    setAno("all");
    setBusca("");
    setSoTrilha(false);
    setSoGuia(false);
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="mao-titulo">
        <div className={styles.heroText}>
          <h1 id="mao-titulo">Mão na massa</h1>
          <p>O que vamos criar hoje?</p>
          <span>Experimentos, invenções e brincadeiras para fazer com materiais que você tem em casa.</span>
          <a className={styles.heroButton} href="#catalogo-mao-na-massa">Explorar atividades <span aria-hidden="true">↓</span></a>
        </div>
        <ul className={styles.highlights} aria-label="Ideias para começar">
          {sugestoes.map((x, i) => (
            <li key={x.slug}>
              <Link href={`/mao-na-massa/${x.slug}`} className={styles.highlight}>
                <Foto slug={x.slug} destaque={i === 0} />
                <span className={styles.highlightText}>
                  <span>{x.tm}</span>
                  <strong>{x.n}</strong>
                </span>
                <span className={styles.highlightArrow} aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.areasSection} aria-labelledby="mao-areas">
        <h2 id="mao-areas">Escolha o tipo de atividade</h2>
        <div className={styles.areas}>
          {ORDEM_ESTACOES.map((k) => (
            <button key={k} type="button" className={styles.area} data-e={k} aria-pressed={estacao === k} aria-controls="catalogo-mao-na-massa" onClick={() => abrirEstacao(k)}>
              <Foto slug={fotosEstacoes[k]} />
              <span><strong>{ESTACOES[k].nome}</strong><span aria-hidden="true">→</span></span>
            </button>
          ))}
        </div>
      </section>

      <section className={styles.catalog} aria-labelledby="catalogo-mao-na-massa">
        <h2 id="catalogo-mao-na-massa" ref={tituloCatalogo} tabIndex={-1}>Catálogo de atividades</h2>
        <div className={styles.filters}>
          <div className={styles.filterGrid}>
            <label className={styles.search}>
              <span>Buscar atividade</span>
              <input type="search" placeholder="Ex.: pizza, água ou papel" value={busca} onChange={(ev) => setBusca(ev.target.value)} />
            </label>
            <label>
              <span>Estação</span>
              <select value={estacao} onChange={(ev) => setEstacao(ev.target.value as "all" | Estacao)}>
                <option value="all">Todas as estações</option>
                {ORDEM_ESTACOES.map((k) => <option key={k} value={k}>{ESTACOES[k].nome}</option>)}
              </select>
            </label>
            <label>
              <span>Ano escolar</span>
              <select value={ano} onChange={(ev) => setAno(ev.target.value)}>
                <option value="all">Todos os anos</option>
                {ANOS.map(([v, l]) => <option key={v} value={v}>Para o {anoCurto(l)}</option>)}
              </select>
            </label>
          </div>
          <div className={styles.filterFooter}>
            <label><input type="checkbox" checked={soGuia} onChange={(ev) => setSoGuia(ev.target.checked)} /> Com guia ilustrado</label>
            <label><input type="checkbox" checked={soTrilha} onChange={(ev) => setSoTrilha(ev.target.checked)} /> Sugeridas nas trilhas</label>
            {temFiltros && <button type="button" onClick={limpar}>Limpar filtros</button>}
          </div>
        </div>
        <p className={styles.count} role="status">{filtrados.length === 1 ? "1 atividade" : `${filtrados.length} atividades`}</p>
        {grupos.length ? grupos.map(([k, lista]) => (
          <section key={k} className={styles.group} data-e={k} aria-labelledby={`mao-grupo-${k}`}>
            <h3 id={`mao-grupo-${k}`}>{ESTACOES[k].nome} <span>{lista.length}</span></h3>
            <ul className={styles.grid}>
              {lista.map((x) => (
                <li key={x.slug}>
                  <Link href={`/mao-na-massa/${x.slug}`} className={styles.card}>
                    {x.foto && <Foto slug={x.slug} />}
                    <div className={styles.cardText}>
                      <h4>{x.n}</h4>
                      <p>{x.sub}</p>
                      <div className={styles.cardMeta}>
                        <span>{x.idade}</span>
                        <span>{x.tm}</span>
                        <span>{NIVEIS[x.nivel]}</span>
                      </div>
                      {x.guia && <span className={styles.guide}>Guia ilustrado para imprimir</span>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )) : <div className={styles.empty}><h3>Nenhuma atividade encontrada</h3><p>Tente outro termo ou ajuste os filtros.</p></div>}
      </section>

      <details className={styles.method}>
        <summary>Como funciona cada atividade?</summary>
        <ol>
          <li><strong>Dê um palpite.</strong> O que a criança acha que vai acontecer?</li>
          <li><strong>Construa e teste.</strong> Siga os passos e confira onde o adulto ajuda.</li>
          <li><strong>Descubra.</strong> Conversem sobre o que aconteceu.</li>
          <li><strong>Turbine.</strong> Mudem alguma coisa e criem outra versão.</li>
        </ol>
      </details>
      <ConviteConta origem="mao-na-massa" titulo="Guarde o que a criança descobriu"
        texto="Anote as frases e perguntas dela em um minuto e releia quando quiser."
        acao="Ver como funciona o diário" href="/diario" />
    </div>
  );
}