const DESENHOS = {
  seta: "M4 12h15m-6-6 6 6-6 6",
  voltar: "M20 12H5m6 6-6-6 6-6",
  busca: "M15.5 15.5 21 21M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z",
  matematica: "M4 7h6m-3-3v6m8-3h6m-16 9 5 5m0-5-5 5m10-4h6m-6 4h6",
  portugues: "M3 5h5a4 4 0 0 1 4 4v12a4 4 0 0 0-4-4H3zm18 0h-5a4 4 0 0 0-4 4v12a4 4 0 0 1 4-4h5z",
  ciencias: "M9 3h6m-5 0v6l-5.5 8.5A2 2 0 0 0 6 21h12a2 2 0 0 0 1.5-3.5L14 9V3M8 15h8",
  tecnologia: "M6 9h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm6-5v5M1 13v3m22-3v3M9 14v1m6-1v1m-5 3h4",
} as const;

export default function Icone({ nome }: { nome: keyof typeof DESENHOS }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={DESENHOS[nome]} />
  </svg>;
}
