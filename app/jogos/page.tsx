import type { Metadata } from "next";
import Link from "next/link";
import Jogos from "./Jogos";
import { VIVAS_SEO } from "@/lib/vivasSeo";
import { geradores, caminhoGerador } from "@/lib/geradores/catalogo";
export const metadata: Metadata = {
  title: "Jogos educativos para crianças, por idade e habilidade",
  description: "Jogos de tabuleiro e de cartas que desenvolvem memória, atenção, lógica, linguagem e números, do jogo da memória ao xadrez, com o que cada um trabalha e como aproveitar em família.",
  alternates: { canonical: "/jogos" },
};
/** Os jogos online do Atlas, agrupados por ano (a ordem dos anos é a da lista de Laboratórios). */
const ANOS_JOGOS = ["Alfabetização (1º ano)", "2º ano", "3º ano", "4º ano", "5º ano"]
  .map((ano) => ({ ano, jogos: VIVAS_SEO.filter((v) => v.ano === ano) })).filter((g) => g.jogos.length);

export default function Page() {
  return (
    <>
      <Jogos />
      <section className="wrap largo" aria-labelledby="jogos-online" style={{ display: "grid", gap: 14, paddingBottom: 60 }}>
        <h2 id="jogos-online">Jogos online grátis do Atlas</h2>
        <p className="meta">Para jogar no celular, no computador ou na TV, sem instalar nada. <Link href="/vivas">Ver todos os jogos online</Link></p>
        <div className="grid2">
          {ANOS_JOGOS.map((g) => (
            <div className="card" key={g.ano} style={{ alignContent: "start" }}>
              <h3>{g.ano}</h3>
              <ul>{g.jogos.map((v) => <li key={v.slug}><Link href={`/vivas/${v.slug}`}>{v.nome}</Link>: {v.titulo.split(" online")[0].toLowerCase()}</li>)}</ul>
            </div>
          ))}
          <div className="card" style={{ alignContent: "start" }}>
            <h3>Jogos e atividades para imprimir</h3>
            <ul>{geradores.map((g) => <li key={g.id}><Link href={caminhoGerador(g.slug)}>{g.nome}</Link></li>)}</ul>
          </div>
        </div>
      </section>
    </>
  );
}
