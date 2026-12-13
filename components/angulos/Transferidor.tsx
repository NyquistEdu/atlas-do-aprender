import type { PointerEventHandler } from "react";

const CENTRO = 160;

export function ponta(graus: number, raio: number) {
  const rad = graus * Math.PI / 180;
  return { x: CENTRO + raio * Math.cos(rad), y: CENTRO - raio * Math.sin(rad) };
}

type Props = {
  graus: number;
  circular?: boolean;
  rotulo: string;
  onPointerDown?: PointerEventHandler<SVGSVGElement>;
  onPointerMove?: PointerEventHandler<SVGSVGElement>;
  onPointerEnd?: PointerEventHandler<SVGSVGElement>;
};

export default function Transferidor({ graus, circular, rotulo, onPointerDown, onPointerMove, onPointerEnd }: Props) {
  const fixo = ponta(0, 113);
  const movel = ponta(graus, 104);
  const arco = ponta(graus, 70);
  const setor = graus > 0 && graus < 360
    ? `M 160 160 L 230 160 A 70 70 0 ${graus > 180 ? 1 : 0} 0 ${arco.x} ${arco.y} Z`
    : undefined;
  const inicio = circular ? 0 : 47;
  const lado = 320 - inicio * 2;

  return (
    <svg viewBox={`${inicio} ${inicio} ${lado} ${lado}`} role="img" aria-label={rotulo}
      style={onPointerDown ? { touchAction: "none", userSelect: "none", cursor: "grab" } : undefined}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd} onLostPointerCapture={onPointerEnd}>
      <circle cx="160" cy="160" r={circular ? 154 : 109} fill="#fffdf8" stroke="#b9cbd9" strokeWidth="1.5" />
      {circular && Array.from({ length: 72 }, (_, i) => {
        const deg = i * 5;
        const longa = i % 6 === 0;
        const a = ponta(deg, longa ? 132 : 139);
        const b = ponta(deg, 145);
        const t = ponta(deg, 120);
        return <g key={deg}>
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#536780" strokeWidth={longa ? 2 : 1} />
          {longa && <text x={t.x} y={deg === 0 ? t.y - 12 : t.y} fontSize="10" fontWeight="700" fill="#253a56" dominantBaseline="middle" textAnchor="middle">{deg === 0 ? "0°/360°" : deg + "°"}</text>}
        </g>;
      })}
      {setor && <path d={setor} fill="#ffe3a0" stroke="#966018" strokeWidth="1.7" />}
      {graus === 360 && <circle cx="160" cy="160" r="70" fill="#ffe3a0" stroke="#966018" strokeWidth="1.7" />}
      <line x1="160" y1="160" x2={fixo.x} y2={fixo.y} stroke="#1b324f" strokeWidth="6" strokeLinecap="round" />
      <line x1="160" y1="160" x2={movel.x} y2={movel.y} stroke="#246a83" strokeWidth="4" strokeLinecap="round" strokeDasharray={graus % 360 === 0 ? "7 4" : undefined} />
      <circle cx="160" cy="160" r="5" fill="#1b324f" />
      <circle data-haste="movel" cx={movel.x} cy={movel.y} r={onPointerDown ? 20 : 8}
        fill="transparent" />
      <circle cx={movel.x} cy={movel.y} r="7" fill="#246a83" stroke="white" strokeWidth="2" pointerEvents="none" />
    </svg>
  );
}
