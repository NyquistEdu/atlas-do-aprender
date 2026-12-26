import Lista from "./Lista";
import type { Metadata } from "next";
import Link from "next/link";
import "./viva.css";

export const metadata: Metadata = {
  title: "Jogos educativos online grátis, do 1º ao 5º ano",
  description: "Jogos educativos online grátis de Matemática, Português e Ciências, da alfabetização ao 5º ano, com cenas em 3D e desafios. No celular, no computador ou na TV.",
  alternates: { canonical: "/vivas" },
};



const TELAS = [
  ["✨", "Capa em 3D", "A ideia aparece antes da conta, numa cena que gira com o dedo."],
  ["🧪", "Oficina", "Controles mudam a conta e tudo responde na hora. Missões com estrelas."],
  ["⚡", "Treino relâmpago", "4 minijogos com rodadas infinitas e sequência de acertos."],
  ["🚐", "Jogo de contexto", "A conta acontece num lugar de verdade, com retorno a cada tentativa."],
  ["🌎", "No mundo", "Onde aquela conta aparece em casa, na escola e na rua."],
  ["🐙", "Desafio do chefão", "5 questões com resolução revelada passo a passo."],
  ["📌", "Resumo", "O que lembrar, as pegadinhas e o placar ou o progresso."],
];

export default function Page() {
  return (
    <div className="wrap" style={{ paddingBlock: "24px 60px", display: "grid", gap: 22 }}>
      <div>
        <p className="viva-kick" style={{ color: "var(--por)" }}>● Laboratórios</p>
        <h1 className="hero-t">Jogos educativos <span className="marca-amarela">online grátis</span>, do 1º ao 5º ano</h1>
        <p className="lead">Nos Laboratórios do Atlas, cada tema de Matemática, Português e Ciências vira 7 telas para mexer, jogar e resolver. A criança prevê pela conta antes de ver a cena confirmar. No celular, no computador ou na TV, sem instalar nada. A capa e a oficina são abertas; do treino em diante, basta entrar na conta grátis do Atlas.</p>
        <p><Link className="btn small" href="/vivas/ferias">🏖️ Roteiro de férias grátis</Link> <Link className="btn ghost small" href="/laboratorios">Conhecer a Central de Laboratórios</Link> <Link className="btn ghost small" href="/geradores">Criar atividades para imprimir</Link> <Link className="btn ghost small" href="/jogos">Ver jogos de tabuleiro e cartas</Link></p>
      </div>
      <Lista />
      <section className="card">
        <h2>Dois jeitos de usar</h2>
        <div className="g2-simples">
          <div><h3>Sozinho</h3><p className="meta">A criança joga no seu ritmo: ganha XP, cumpre missões com estrelas e sobe de nível, de Semente a Mestre. O progresso fica salvo no aparelho.</p></div>
          <div><h3>Juntos</h3><p className="meta">Time Sol contra Time Lua: irmãos, adulto e criança ou a turma na TV. Cronômetro “Valendo!”, placar e resolução revelada um passo de cada vez.</p></div>
        </div>
      </section>
      <section className="card">
        <h2>Todo Laboratório tem 7 telas</h2>
        <ol className="vivas-telas">{TELAS.map(([e, t, d]) => <li key={t}><span>{e}</span><b>{t}</b><small>{d}</small></li>)}</ol>
      </section>
    </div>
  );
}
