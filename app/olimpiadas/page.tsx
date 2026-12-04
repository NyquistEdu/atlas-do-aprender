import type { Metadata } from "next";
import Link from "next/link";
import { CONTATO } from "@/lib/contato";
import { INDIVIDUAIS, PELA_ESCOLA } from "@/lib/olimpiadas";
import ListaOlimpiadas from "./ListaOlimpiadas";
import PreparoLiteratura from "./PreparoLiteratura";
import styles from "./olimpiadas.module.css";

export const metadata: Metadata = {
  title: "Olimpíadas para crianças: inscrição individual ou pela escola",
  alternates: { canonical: "/olimpiadas" },
  description: "Encontre olimpíadas para crianças dos anos iniciais, escolha como se inscrever e veja materiais para se preparar.",
};

const MODALIDADES = [
  { id: "individual", titulo: "Inscrição individual", descricao: "A família faz a inscrição diretamente com a organização.", simbolo: "👤" },
  { id: "escola", titulo: "Inscrição pela escola", descricao: "A escola ou um professor inscreve os alunos.", simbolo: "🏫" },
] as const;

export default function Olimpiadas({ searchParams }: { searchParams: { inscricao?: string | string[] } }) {
  const modo = MODALIDADES.find(({ id }) => id === searchParams.inscricao);

  return (
    <div className={`wrap ${styles.pagina}`}>
      <header className={styles.abertura}>
        <h1>Olimpíadas para crianças</h1>
        <p>Uma olimpíada pode despertar a curiosidade da criança, dar um motivo para estudar aos poucos e mostrar que errar também faz parte de aprender. Escolham juntos um desafio que combine com a idade e com o que ela gosta.</p>
      </header>
      <section aria-labelledby="escolher-inscricao" className={styles.escolha}>
        <h2 id="escolher-inscricao">Veja as olimpíadas por tipo de inscrição</h2>
        <div className={styles.opcoes}>
          {MODALIDADES.map(({ id, titulo, descricao, simbolo }) => (
            <Link key={id} href={`/olimpiadas?inscricao=${id}#olimpiadas-lista`} aria-current={modo?.id === id ? "page" : undefined} className={styles.opcao} data-modo={id}>
              <span className={styles.simbolo} aria-hidden="true">{simbolo}</span>
              <span><strong>{titulo}</strong><small>{descricao}</small></span>
              <span className={styles.seta} aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      {modo && (
        <section className={styles.resultados} id="olimpiadas-lista" aria-labelledby="olimpiadas-titulo">
          <header>
            <h2 id="olimpiadas-titulo">{modo.titulo}</h2>
            <p className="lead">{modo.id === "individual"
              ? "Escolha pela área ou pelas inscrições abertas. Algumas também recebem inscrições de escolas."
              : "Pergunte à escola se ela já participa ou se pode inscrever a turma. Algumas também aceitam inscrições da família."}</p>
          </header>
          <ListaOlimpiadas key={modo.id} olimpiadas={modo.id === "individual" ? INDIVIDUAIS : PELA_ESCOLA} />
        </section>
      )}

      <PreparoLiteratura />

      <aside className="feedback">
        <p className="feedback-t">Como começar a preparação</p>
        <p>Comecem com sessões curtas. Façam uma prova anterior juntos para conhecer o formato. Se a prova for com consulta, pratiquem encontrar a informação no texto. Confiram prazos, valores e regras no site de cada organização.</p>
        <p className="note">Conhece outra olimpíada aberta a crianças? <a href={`mailto:${CONTATO.email}`}>Escreva para a gente</a>.</p>
      </aside>
    </div>
  );
}
