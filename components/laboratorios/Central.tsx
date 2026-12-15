"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AREAS, filtrar, publico, type FichaLaboratorio, type Area } from "@/lib/laboratorios/catalogo";
import { medirLab } from "./Experiencia";
import Icone from "./Icone";
import s from "./laboratorios.module.css";

const AREAS_ORDENADAS = Object.keys(AREAS) as Area[];
const EXPLORE: Record<Area, string> = {
  matematica: "Explore Matemática", portugues: "Explore Português", ciencias: "Explore Ciências", tecnologia: "Explore Tecnologia",
};

export function CartaoLab({ lab }: { lab: FichaLaboratorio }) {
  const area = AREAS[lab.area];
  return <article className={s.labCard} data-area={area.cor}>
    <Link href={lab.href} className={s.cardArt} data-fase={lab.faseViva || undefined} aria-hidden="true" tabIndex={-1}>
      <Image src={lab.imagem} alt="" fill unoptimized sizes="(max-width: 630px) 92vw, (max-width: 950px) 45vw, 360px" />
      <span className={s.free}>Grátis</span>
    </Link>
    <div className={s.cardBody}>
      <p className={s.cardMeta}>{area.nome} <span aria-hidden="true">·</span> {publico(lab.anos)} <span className={s.srOnly}>· Grátis</span></p>
      <h3>{lab.nome}</h3>
      <p>{lab.resumo}</p>
      {lab.faseViva && <p className={s.faseNota}>Fase Viva · conta grátis para o treino</p>}
      <Link href={lab.href} className={s.cardAction} aria-label={`Abrir ${lab.nome}`}>Abrir laboratório <Icone nome="seta" /></Link>
    </div>
  </article>;
}

export default function Central({ labs }: { labs: FichaLaboratorio[] }) {
  const [area, setArea] = useState("");
  const [ano, setAno] = useState("");
  const [assunto, setAssunto] = useState("");
  const [habilidade, setHabilidade] = useState("");
  const [busca, setBusca] = useState("");
  const [novidades, setNovidades] = useState(false);
  const areasAtivas = AREAS_ORDENADAS.filter((id) => labs.some((lab) => lab.area === id));
  const destaques = labs.filter(({ destaque }) => destaque);
  const recentes = labs.filter(({ novidade }) => novidade);
  const filtrados = filtrar(novidades ? recentes : labs, area, ano, assunto, habilidade, busca);
  const assuntos = Array.from(new Set(labs.map(({ assunto }) => assunto))).sort((a, b) => a.localeCompare(b, "pt-BR"));
  const habilidades = Array.from(new Set(labs.flatMap((lab) => lab.habilidades.map((h) => h.codigo)))).sort();
  const ativo = !!(area || ano || assunto || habilidade || busca || novidades);

  function selecionar(nova: string) {
    setArea(nova);
    setNovidades(false);
    if (nova) medirLab("categoria", nova);
  }

  return <>
    <section className={s.centralSection} aria-labelledby="areas">
      <div className={s.sectionTitle}><h2 id="areas">Escolha uma área</h2></div>
      <div className={s.areas}>
        {AREAS_ORDENADAS.map((id) => {
          const a = AREAS[id];
          const disponivel = areasAtivas.includes(id);
          const conteudo = <>
            <span className={s.areaImage}><Image src={`/laboratorios/${a.arte}.webp`} alt="" fill unoptimized sizes="(max-width: 700px) 45vw, 280px" /></span>
            <span className={s.areaBody}><span className={s.areaIcon}><Icone nome={id} /></span><span>
              <strong>{a.nome}</strong><small>{disponivel ? a.descricao : "Em breve"}</small></span></span>
          </>;
          return disponivel
            ? <a key={id} className={s.areaCard} data-area={a.cor} href="#catalogo" onClick={() => selecionar(id)}>{conteudo}</a>
            : <div key={id} className={s.areaCard} data-area={a.cor}>{conteudo}</div>;
        })}
      </div>
    </section>
    <section className={s.centralSection} aria-labelledby="destaques">
      <div className={s.sectionTitle}><div><h2 id="destaques">Laboratórios em destaque</h2>
        <p>Da tabuada ao troco, descubra a matemática nas situações do dia a dia.</p></div>
        {!!recentes.length && <a href="#catalogo" className={s.textLink} onClick={() => {
          selecionar(""); setAno(""); setAssunto(""); setHabilidade(""); setBusca(""); setNovidades(true);
        }}>Ver novidades <Icone nome="seta" /></a>}
      </div>
      <div className={s.cards}>{destaques.map((lab) => <CartaoLab key={lab.slug} lab={lab} />)}</div>
    </section>
    <section className={s.centralSection} id="catalogo" aria-labelledby="titulo-catalogo">
      <div className={s.sectionTitle}><div><h2 id="titulo-catalogo">{novidades ? "Novidades" : "Explore os laboratórios"}</h2>
        <p>Encontre uma atividade pelo que você quer aprender.</p></div></div>
      <div className={s.filters}>
        <label className={s.search}>Palavra-chave<span><Icone nome="busca" /><input type="search" placeholder="Busque por tabuada, frações, horas…" value={busca} onChange={(e) => setBusca(e.target.value)} /></span></label>
        <div className={s.filterSelects}>
          <label>Área<select value={area} onChange={(e) => selecionar(e.target.value)}>
            <option value="">Todas as áreas</option>{areasAtivas.map((id) => <option key={id} value={id}>{AREAS[id].nome}</option>)}
          </select></label>
          <label>Ano escolar<select value={ano} onChange={(e) => setAno(e.target.value)}>
            <option value="">Todos os anos</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}º ano</option>)}
          </select></label>
          <label>Assunto<select value={assunto} onChange={(e) => setAssunto(e.target.value)}>
            <option value="">Todos os assuntos</option>{assuntos.map((a) => <option key={a}>{a}</option>)}
          </select></label>
          <label>Habilidade BNCC<select value={habilidade} onChange={(e) => setHabilidade(e.target.value)}>
            <option value="">Todas as habilidades</option>{habilidades.map((h) => <option key={h}>{h}</option>)}
          </select></label>
        </div>
        {ativo && <div className={s.sectionTitle}><p role="status">{filtrados.length} {filtrados.length === 1 ? "laboratório encontrado" : "laboratórios encontrados"}</p>
          <button type="button" className={s.secondary} onClick={() => { setArea(""); setAno(""); setAssunto(""); setHabilidade(""); setBusca(""); setNovidades(false); }}>Limpar filtros</button>
        </div>}
      </div>
      {!filtrados.length && <p className={s.panel}>Experimente outro termo ou limpe um dos filtros para continuar.</p>}
      {areasAtivas.map((id) => {
        const itens = filtrados.filter((lab) => lab.area === id);
        if (!itens.length) return null;
        return <div key={id} className={s.subjectGroup}>
          <h3>{EXPLORE[id]}</h3><div className={s.cards}>{itens.map((lab) => <CartaoLab key={lab.slug} lab={lab} />)}</div>
        </div>;
      })}
    </section>
  </>;
}
