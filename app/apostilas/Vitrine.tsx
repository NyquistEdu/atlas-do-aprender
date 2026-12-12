"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { contar } from "@/lib/contagem";
import { consulta } from "./busca";
import Livro from "./Livro";
import type { Produto } from "./catalogo";
import styles from "./livraria.module.css";

type Opcao = { id: string; titulo: string };
const INICIAL = { categoria: "", ano: "", materia: "", acesso: "", tema: "" };

function Lupa() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4.5 4.5" />
    </svg>
  );
}

function Busca({ topo, valor, mudar, enviar }: {
  topo?: boolean; valor: string; mudar: (v: string) => void; enviar: (evento: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form role="search" aria-label={topo ? "Busca inicial de apostilas" : "Busca no catálogo"} className={styles.busca} onSubmit={enviar}>
      <label className={styles.srOnly} htmlFor={topo ? "busca-inicial" : "busca-catalogo"}>Buscar apostilas</label>
      <span className={styles.lupaCampo}><Lupa /></span>
      <input id={topo ? "busca-inicial" : "busca-catalogo"} type="search" maxLength={120} value={valor}
        placeholder={topo ? "Qual assunto seu filho precisa aprender?" : "Título, matéria ou conteúdo"} onChange={(e) => mudar(e.target.value)} />
      <button type="submit" aria-label="Buscar">
        <span className={styles.buscaTexto}>Buscar</span><span className={styles.lupaBotao}><Lupa /></span>
      </button>
    </form>
  );
}

function Seletor({ rotulo, valor, opcoes, mudar }: {
  rotulo: string; valor: string; opcoes: Opcao[]; mudar: (v: string) => void;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{rotulo}</label>
      <select id={id} value={valor} onChange={(e) => mudar(e.target.value)}>
        <option value="">Todas as opções</option>
        {opcoes.map((o) => <option key={o.id} value={o.id}>{o.titulo}</option>)}
      </select>
    </div>
  );
}

const MATERIA_SLUG: Record<string, string> = { por: "portugues", mat: "matematica", cie: "ciencias", gerais: "gerais" };

export default function Vitrine({ itens, anos, materias, categorias, temas, vitrines, reforco }: {
  itens: Produto[]; anos: Opcao[]; materias: Opcao[]; categorias: Opcao[];
  temas: (Opcao & { total: number })[]; vitrines: ReactNode; reforco: ReactNode;
}) {
  const [filtros, setFiltros] = useState(INICIAL);
  const [busca, setBusca] = useState("");
  const [buscaTopo, setBuscaTopo] = useState("");
  const tituloCatalogo = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const lerEndereco = () => {
      const q = new URLSearchParams(window.location.search);
      const ano = q.get("ano")?.replace(/-ano$/, "") || "";
      const materia = Object.keys(MATERIA_SLUG).find((chave) => MATERIA_SLUG[chave] === q.get("materia")) || "";
      setFiltros({ ...INICIAL, materia, ano: anos.some((opcao) => opcao.id === ano) ? ano : "" });
    };
    lerEndereco();
    window.addEventListener("popstate", lerEndereco);
    return () => window.removeEventListener("popstate", lerEndereco);
  }, [anos]);

  const corresponde = (item: Produto, { ano, termos }: ReturnType<typeof consulta>, f: typeof INICIAL) => (
    (!f.ano || item.anos.includes(f.ano) || (f.materia === "gerais" && item.geral && !item.anos.length))
    && (!ano || item.anos.includes(ano))
    && (!f.materia || (f.materia === "gerais" ? item.geral : item.materias.some((m) => m === f.materia)))
    && (!f.categoria || item.categorias.some((categoria) => categoria === f.categoria))
    && (!f.acesso || item.acesso === f.acesso)
    && (!f.tema || item.temas.includes(f.tema))
    && termos.every((termo) => item.busca.includes(termo))
  );
  const pesquisa = consulta(busca);
  const resultados = itens.filter((item) => corresponde(item, pesquisa, filtros));

  function aplicar(novo: typeof INICIAL) {
    setFiltros(novo);
    const endereco = new URL(window.location.href);
    if (novo.ano) endereco.searchParams.set("ano", novo.ano + "-ano");
    else endereco.searchParams.delete("ano");
    if (novo.materia) endereco.searchParams.set("materia", MATERIA_SLUG[novo.materia]);
    else endereco.searchParams.delete("materia");
    if (endereco.href !== window.location.href) window.history.replaceState(window.history.state, "", endereco);
  }

  function irAoCatalogo() {
    tituloCatalogo.current?.focus({ preventScroll: true });
    tituloCatalogo.current?.scrollIntoView({ block: "start" });
  }

  function pesquisar(evento: FormEvent<HTMLFormElement>, topo = false) {
    evento.preventDefault();
    const pesquisaEnviada = consulta(topo ? buscaTopo : busca);
    const selecao = topo ? INICIAL : filtros;
    if (topo) {
      aplicar(INICIAL);
      setBusca(buscaTopo);
      irAoCatalogo();
    }
    if (pesquisaEnviada.termos.length || pesquisaEnviada.ano) {
      const encontrado = itens.some((item) => corresponde(item, pesquisaEnviada, selecao));
      contar("busca", encontrado ? "apostilas com resultado" : "apostilas sem resultado");
    }
  }

  function explorar(novo: typeof INICIAL, detalhe: string) {
    aplicar(novo);
    setBusca("");
    setBuscaTopo("");
    contar("recomendacao", "apostilas " + detalhe);
    irAoCatalogo();
  }

  return (
    <>
      <section className={styles.hero} aria-labelledby="livraria-titulo">
        <h1 id="livraria-titulo">Encontre a apostila <em>ideal para seu filho</em></h1>
        <p>Materiais educativos para aprender, revisar e superar dificuldades, da alfabetização aos primeiros anos do Ensino Fundamental.</p>
        <Busca topo valor={buscaTopo} mudar={setBuscaTopo} enviar={(e) => pesquisar(e, true)} />
      </section>
      {vitrines}
      <section id="por-ano" className={styles.secao} aria-labelledby="por-ano-titulo">
        <h2 id="por-ano-titulo">Escolha o ano escolar</h2>
        <p>Veja os materiais do ano e filtre por matéria, conteúdo ou preço.</p>
        <div className={styles.atalhos}>
          {anos.map((ano) => (
            <button key={ano.id} type="button" onClick={() => explorar({ ...INICIAL, ano: ano.id }, "ano " + ano.id)}>{ano.titulo} <span aria-hidden="true">→</span></button>
          ))}
        </div>
      </section>
      {reforco}
      <section id="temas" className={styles.secao} aria-labelledby="temas-titulo">
        <h2 id="temas-titulo">Encontre um tema que seu filho adora</h2>
        <div className={styles.atalhos}>
          {temas.map((tema) => (
            <button key={tema.id} type="button" onClick={() => explorar({ ...INICIAL, categoria: "temas", tema: tema.id }, "tema " + tema.id)}>
              {tema.titulo} <small>{tema.total}</small><span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </section>
      <section id="catalogo" className={styles.secao} aria-labelledby="catalogo-titulo">
        <h2 ref={tituloCatalogo} tabIndex={-1} id="catalogo-titulo">Explore todas as apostilas</h2>
        <div className={styles.filtros}>
          <Busca valor={busca} mudar={(valor) => { setBusca(valor); setBuscaTopo(valor); }} enviar={pesquisar} />
          <div className={styles.seletores}>
            <Seletor rotulo="Categoria" opcoes={categorias} valor={filtros.categoria} mudar={(categoria) => aplicar({ ...filtros, categoria, tema: "" })} />
            <Seletor rotulo="Ano escolar" opcoes={anos} valor={filtros.ano} mudar={(ano) => aplicar({ ...filtros, ano })} />
            <Seletor rotulo="Matéria" opcoes={materias} valor={filtros.materia} mudar={(materia) => aplicar({ ...filtros, materia })} />
            <Seletor rotulo="Preço" opcoes={[{ id: "gratis", titulo: "Gratuitas" }, { id: "pago", titulo: "Pagas" }]} valor={filtros.acesso} mudar={(acesso) => aplicar({ ...filtros, acesso })} />
            {filtros.categoria === "temas" && <Seletor rotulo="Tema" opcoes={temas} valor={filtros.tema} mudar={(tema) => aplicar({ ...filtros, tema })} />}
          </div>
          <div className={styles.resultado}>
            <p role="status">{resultados.length === 1 ? "1 material" : resultados.length + " materiais"}</p>
            {(busca || Object.values(filtros).some(Boolean)) &&
              <button type="button" className={styles.linkBotao} onClick={() => { aplicar(INICIAL); setBusca(""); setBuscaTopo(""); }}>Limpar busca e filtros</button>}
          </div>
        </div>
        {resultados.length > 0
          ? <div className={styles.estante}>{resultados.map((item) => <Livro key={item.slug} item={item} origem="catalogo" />)}</div>
          : <p className={styles.vazio}>Nenhum material encontrado. Tente outro assunto ou limpe os filtros.</p>}
      </section>
    </>
  );
}
