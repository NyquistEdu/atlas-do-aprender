/**
 * Sequência de cadastro (dias 0, 2, 4, 6, 8, 11, 14, 21 e 30). O dia 0 é boasVindas, em modelos.ts.
 * Quem decide se cada e-mail sai, se é adaptado ou dispensado é o motor (motor.ts).
 */
import { APOSTILAS } from "@/lib/apostilas";
import { SLUG, anoSlug } from "@/lib/data";
import { base, bloco, botao, p, type Email } from "./modelos";
import { amostras, botaoProduto, cartaoProduto, comoCompra, dentro } from "./vitrine";
import { nomeProduto, type Produto } from "./recomendacoes";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const tabela = (linhas: string) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${linhas}</table>`;

export type Interesse = { produto: Produto; motivo: string };
export type Fase = { nome: string; href: string; emoji: string };

/** Dia 2: descobrir do que a criança precisa. */
export function cadTestes(desc: string): Email {
  const tipo = "cad_d2";
  const previa = "Três testes curtos mostram por onde começar.";
  const corpo = `${p("Antes de escolher qualquer material, vale descobrir <b>onde a criança está</b>. Assim vocês não perdem tempo com o que ela já sabe nem pulam etapas que ainda faltam.")}
${p("No Atlas há três caminhos gratuitos para isso:")}
${tabela(`${bloco("🧭", "Diagnóstico", "Uns 5 minutos de perguntas simples sobre o que a criança já faz. Mostra o que ela domina em Português, Matemática e Ciências e onde estão as lacunas, inclusive de anos anteriores.", "/diagnostico", tipo)}
${bloco("📖", "Teste de fluência", "Para quem já lê: a criança lê em voz alta e o teste mostra palavras por minuto, precisão e o perfil de leitor.", "/fluencia", tipo)}
${bloco("🗣️", "Teste de consciência fonológica", "Para quem ainda não lê: rimas, sílabas e sons, só com a voz.", "/consciencia-fonologica", tipo)}`)}
${p("Os testes são educativos, não são diagnóstico clínico. Se algo preocupar muito, converse com a escola ou com um profissional.")}
${botao("Fazer o diagnóstico", "/diagnostico", tipo)}`;
  return { assunto: "Por onde começar? Cinco minutos respondem", previa, html: base({ tipo, previa, kicker: "dia 2", titulo: "Descubra do que a criança precisa agora", corpo, descadastro: desc }) };
}

/** Dia 4: materiais gratuitos (as apostilas grátis do catálogo, sempre atualizadas). */
export function cadGratis(desc: string): Email {
  const tipo = "cad_d4";
  const previa = "Apostilas completas para imprimir, sem pagar nada.";
  const gratis = APOSTILAS.filter((a) => a.arquivo).slice(0, 6);
  const corpo = `${p("A primeira apostila de cada matéria e série do Atlas é <b>gratuita</b>, completa, com treino diário para imprimir. Algumas para começar:")}
${tabela(gratis.map((a) => bloco("📘", a.titulo, `${esc(a.subtitulo)} · ${a.ano === "1" ? "alfabetização" : `${a.ano}º ano`}`, `/apostilas/${a.slug}`, tipo)).join(""))}
${p("Um jeito bom de usar: <b>uma folha por dia</b>, de 10 a 15 minutos, sempre no mesmo horário. Pouco e todo dia rende mais do que muito de uma vez.")}
${botao("Ver todos os materiais grátis", "/apostilas", tipo)}`;
  return { assunto: "Materiais grátis para imprimir 🎁", previa, html: base({ tipo, previa, kicker: "presente do dia 4", titulo: "Apostilas grátis para começar", corpo, descadastro: desc }) };
}

/** Dia 6: orientação pedagógica prática (rotina curta e o mapa). */
export function cadRotina(desc: string): Email {
  const tipo = "cad_d6";
  const previa = "Quinze minutos, todo dia, do jeito certo.";
  const corpo = `${p("O que mais faz diferença no estudo em casa não é o tempo, é a <b>constância</b>. Quatro combinados que funcionam:")}
${p("1. <b>Mesmo horário, mesmo lugar.</b> Depois do lanche ou antes do banho, por exemplo. A rotina tira a discussão do “agora não”.<br>2. <b>Curto.</b> Entre 10 e 15 minutos. Pare antes de a criança cansar.<br>3. <b>Termine com um acerto.</b> Se a última atividade foi difícil, faça uma fácil para fechar. Ela volta amanhã com vontade.<br>4. <b>Uma fase por vez.</b> Só avance quando a anterior estiver firme.")}
${p("No mapa das trilhas, toque em “Estamos trabalhando neste tema” quando começarem uma fase. O mapa marca “Você está aqui”, e vocês sempre sabem de onde continuar, em qualquer aparelho.")}
${botao("Abrir o mapa", "/trilhas/portugues/1-ano", tipo)}`;
  return { assunto: "Um tema de cada vez, 15 minutos por dia", previa, html: base({ tipo, previa, kicker: "dica do dia 6", titulo: "Como estudar em casa sem brigar", corpo, descadastro: desc }) };
}

/** Dia 8: o produto pago ligado ao que a família já usou. Sem interesse conhecido, apresenta os materiais completos. */
export function cadProduto(desc: string, i?: Interesse): Email {
  const tipo = "cad_d8";
  if (!i) {
    const previa = "Apostilas por fase e programas de 30 dias para imprimir.";
    const corpo = `${p("Até aqui, falei do que o Atlas tem de gratuito. Hoje quero contar dos <b>materiais completos</b>, que são pagos e ajudam a manter o Atlas no ar:")}
${tabela(`${bloco("📚", "Apostilas das fases seguintes", "Cada fase da trilha tem a sua apostila, com explicação para o adulto, atividades e o treino diário junto.", "/apostilas", tipo)}
${bloco("🗓️", "Programas de 30 dias", "Leitura em 15 minutos por dia, para cada perfil do teste de fluência, com medição semanal.", "/apostilas", tipo)}`)}
${p("A melhor forma de escolher é pelo resultado do diagnóstico ou do teste de fluência: cada um indica o material da fase em que a criança está.")}
${botao("Ver os materiais", "/apostilas", tipo)}`;
    return { assunto: "Para quem quer ir mais longe", previa, html: base({ tipo, previa, kicker: "dia 8", titulo: "Os materiais completos do Atlas", corpo, descadastro: desc }) };
  }
  const nome = nomeProduto(i.produto);
  const previa = `${nome}: ${i.produto.item.subtitulo}.`;
  const corpo = `${p(`${i.motivo}, separei o material que continua exatamente desse ponto:`)}
${cartaoProduto(i.produto, tipo)}
${p(esc(i.produto.item.resumo))}
${botaoProduto(i.produto, tipo)}
${comoCompra()}`;
  return { assunto: `O próximo passo: ${nome}`, previa, html: base({ tipo, previa, kicker: "pensei em vocês", titulo: `Um material para o próximo passo`, corpo, descadastro: desc }) };
}

/** Dia 11: por dentro do mesmo produto (páginas reais e como se usa). */
export function cadDemonstracao(desc: string, i: Interesse): Email {
  const tipo = "cad_d11";
  const nome = nomeProduto(i.produto);
  const previa = `Algumas páginas de ${nome} e como usar em casa.`;
  const comoUsar = "comoUsar" in i.produto.item ? i.produto.item.comoUsar.slice(0, 2).map((x) => p(esc(x))).join("") : "";
  const corpo = `${p(`Muita gente me pergunta como é o material por dentro. Estas são páginas de verdade de <b>${esc(nome)}</b>:`)}
${amostras(i.produto)}
${p("<b>O que vem dentro</b>")}
${dentro(i.produto)}
${comoUsar}
${botaoProduto(i.produto, tipo, `Ver todas as páginas de amostra`)}
${comoCompra()}`;
  return { assunto: `Por dentro de ${nome}`, previa, html: base({ tipo, previa, kicker: "por dentro do material", titulo: nome, corpo, descadastro: desc }) };
}

/** Dia 14: continuidade personalizada (a próxima fase da criança, se o mapa souber). */
export function cadContinuidade(desc: string, d: { crianca?: string; fase?: Fase; interesse?: Interesse }): Email {
  const tipo = "cad_d14";
  const quem = d.crianca ? esc(d.crianca) : "a criança";
  let meio: string, link: string, texto: string;
  if (d.fase) {
    meio = `${p(`Pelo que vocês marcaram no mapa, a próxima fase de ${quem} é:`)}${tabela(bloco(d.fase.emoji, d.fase.nome, "Livros, jogos, filmes e atividades deste tema, prontos para continuar.", d.fase.href, tipo))}`;
    link = d.fase.href; texto = "Continuar de onde paramos";
  } else if (d.interesse?.produto.item && "materia" in d.interesse.produto.item) {
    const a = d.interesse.produto.item;
    const href = `/trilhas/${SLUG[a.materia]}/${anoSlug(a.ano)}#tema-${a.tema}`;
    meio = `${p("Pelos materiais que vocês usaram, a fase que vem pela frente é:")}${tabela(bloco("📍", a.nomeTema, "Livros, jogos, filmes e atividades deste tema.", href, tipo))}`;
    link = href; texto = "Abrir a fase no mapa";
  } else {
    meio = p("Se ainda não fizeram, o diagnóstico indica a fase exata em cada matéria. Depois, é só seguir o mapa: uma fase de cada vez.");
    link = "/diagnostico"; texto = "Descobrir a próxima fase";
  }
  const previa = "O próximo passo, a partir do que vocês já fizeram.";
  const corpo = `${p("Já faz duas semanas que vocês chegaram ao Atlas. Que bom! O mais difícil é criar o hábito, e cada dia conta.")}
${meio}
${botao(texto, link, tipo)}`;
  return { assunto: "O próximo passo de vocês no Atlas", previa, html: base({ tipo, previa, kicker: "duas semanas de Atlas", titulo: "Para onde seguir agora", corpo, descadastro: desc }) };
}

/** Dia 21: incentivo à continuidade. */
export function cadIncentivo(desc: string): Email {
  const tipo = "cad_d21";
  const previa = "Três semanas: o que observar e como manter o ritmo.";
  const corpo = `${p("Três semanas é o momento em que muita família desanima, justamente quando o esforço começa a aparecer. Algumas ideias para manter o ritmo:")}
${p("• <b>Olhe para trás.</b> Compare uma folha da primeira semana com uma de hoje. A criança gosta de ver o próprio avanço.<br>• <b>Registre no diário.</b> Uma linha por dia já mostra a caminhada inteira depois.<br>• <b>Varie o formato.</b> Num dia, folha; no outro, um Laboratório ou um livro. O tema é o mesmo, a forma muda.<br>• <b>Dias ruins acontecem.</b> Pulou um dia? Volte no seguinte, sem compensar dobrado.")}
${p("E o desafio do mês é um bom pretexto para a família inteira participar.")}
${botao("Abrir o diário", "/diario", tipo)}`;
  return { assunto: "Três semanas de Atlas: como manter o ritmo", previa, html: base({ tipo, previa, kicker: "dia 21", titulo: "O hábito está nascendo", corpo, descadastro: desc }) };
}

/** Dia 30: convite para acompanhar a evolução (refazer testes e comparar). */
export function cadEvolucao(desc: string, leitor: boolean): Email {
  const tipo = "cad_d30";
  const previa = "Um mês depois: hora de refazer o teste e comparar.";
  const corpo = `${p("Um mês de Atlas! É um bom momento para ver o quanto a criança avançou, comparando ela com ela mesma.")}
${tabela(`${bloco("🧭", "Refazer o diagnóstico", "Marque de novo o que ela já faz e veja quais lacunas foram preenchidas.", "/diagnostico", tipo)}
${leitor ? bloco("📖", "Refazer o teste de fluência", "Com um texto novo, compare as palavras por minuto com a primeira vez.", "/fluencia", tipo) : bloco("🗣️", "Refazer o teste de consciência fonológica", "Rimas, sílabas e sons: veja o que ficou mais fácil.", "/consciencia-fonologica", tipo)}`)}
${p("Anote a data e o resultado no diário. Daqui a mais um mês, vocês terão três pontos para comparar.")}
${botao("Refazer o diagnóstico", "/diagnostico", tipo)}`;
  return { assunto: "Um mês de Atlas: veja o quanto a criança avançou", previa, html: base({ tipo, previa, kicker: "um mês juntos", titulo: "Hora de comparar", corpo, descadastro: desc }) };
}
