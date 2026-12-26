import { REF, type Artigo } from "../tipos";

const artigo: Artigo = {
  slug: "como-ensinar-as-horas",
  caminho: "/duvidas/como-ensinar-as-horas",
  tema: "matematica",
  emoji: "🕰️",
  pergunta: "Como ensinar as horas com a rotina da criança?",
  titulo: "Como ensinar as horas às crianças com o relógio e a rotina",
  descricao: "Aprenda a apresentar os ponteiros, comparar horários analógico e digital e brincar de calcular a duração das atividades em casa.",
  resposta: "Escolha três momentos do dia e registre a hora em que começam. Mostre primeiro as horas cheias. Depois compare meia hora, quinze minutos e os intervalos reais entre duas atividades. O relógio interativo ajuda a ver o movimento dos dois ponteiros.",
  explicacao: [
    { h: "Comece pelo ponteiro curto", p: ["Às 8h, o ponteiro curto está sobre o 8. Às 8h30, está no meio do caminho entre 8 e 9. Pergunte que número ele já passou e qual ainda vai alcançar. Essa observação ajuda a ler 8h45 mesmo quando o ponteiro está perto do 9."] },
    { h: "Conte os passos do ponteiro longo", p: ["Do 12 ao 1 passam cinco minutos. Do 1 ao 2, mais cinco. Para ler 8h17, conte três intervalos de cinco e mais duas marcas. No visor digital, o 17 registra os minutos da hora."] },
    { h: "Compare início, fim e duração", p: ["Uma brincadeira começou às 15h50 e acabou às 16h15. A criança pode contar dez minutos até as 16h e mais quinze depois. Anote três coisas em uma linha do tempo: início, fim e total de 25 minutos."] },
  ],
  exemplos: { h: "Uma brincadeira para fazer em cinco minutos", lista: ["Desenhe dois mostradores e marque 7h30 e 19h30. Compare os ponteiros, o visor de 24 horas e o que costuma acontecer nesses horários.", "Escolha uma tarefa breve. Preveja o horário em que ela termina e confira com o relógio de verdade."] },
  teste: { href: "/laboratorios/relogio-interativo", botao: "Abrir o relógio interativo", texto: "Arraste os ponteiros ou use os controles. Experimente primeiro marcar 8h, 8h30 e 8h45." },
  emCasa: ["Use horários familiares para a criança.", "Comece com intervalos dentro da mesma hora. Depois atravesse uma hora cheia em dois passos."],
  faq: [
    ["Por que 7h e 19h parecem iguais no relógio de ponteiros?", "O mostrador analógico se repete a cada 12 horas. O visor de 24 horas e o contexto do dia ajudam a distinguir os dois horários."],
    ["Em que anos se estudam as horas?", "A BNCC prevê registrar duração no relógio digital no 2º ano e trabalhar a leitura dos relógios digital e analógico no 3º ano."],
  ],
  referencias: [REF.bncc],
  publicado: "2026-12-15",
  atualizado: "2026-12-15",
  relacionados: ["/geradores/relogio-e-horas", "/laboratorios/relogio-interativo", "/duvidas/o-que-a-crianca-aprende-no-2-ano", "/duvidas/o-que-a-crianca-aprende-no-3-ano"],
};

export default artigo;
