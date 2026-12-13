import { fatias, setorVolta, escrita, type Fracao } from "@/lib/matematica-fracoes";
import styles from "./fracoes.module.css";

const CORES = ["#f6c254", "#70c5bb", "#a9b7ec", "#fab284", "#ed9baf", "#a2ca85"];
export const corDe = (d: number) => CORES[(d - 1) % CORES.length];

export function DiagramaFracao({ valor, selecionar }: { valor: Fracao; selecionar?: (n: number) => void }) {
  return (
    <div className={styles.circulos}>
      {fatias(valor).map((partes, i) => (
        <svg key={i} viewBox="0 0 200 200" role={selecionar ? "group" : "img"}
          aria-label={selecionar ? "Partes selecionáveis do círculo" : `Círculo ${i + 1} de ${escrita(valor)}: ${partes.filter(Boolean).length} de ${valor[1]} partes destacadas`}>
          {partes.map((pintada, j) => {
            const props = {
              fill: pintada ? corDe(valor[1]) : "#fffaf0",
              stroke: "#25344a", strokeWidth: 1.7,
              ...(selecionar ? {
                role: "button", tabIndex: 0, className: styles.fatia,
                "aria-label": `Parte ${j + 1} de ${valor[1]}`, "aria-pressed": pintada,
                onClick: () => selecionar(j + 1),
                onKeyDown: (e: React.KeyboardEvent<SVGElement>) => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selecionar(j + 1); }
                },
              } : {}),
            };
            return partes.length === 1 ? <circle key={j} cx="100" cy="100" r="83" {...props} />
              : <path key={j} d={setorVolta(j, j + 1, partes.length)} {...props} />;
          })}
        </svg>
      ))}
    </div>
  );
}

export function FracaoTipografica({ valor }: { valor: Fracao }) {
  return <span className={styles.fracao} aria-label={escrita(valor)}><span aria-hidden="true">{valor[0]}</span><span aria-hidden="true">{valor[1]}</span></span>;
}
