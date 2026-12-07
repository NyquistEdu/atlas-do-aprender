/**
 * Sequência de e-mails para quem fez o teste de fluência e pediu o resultado por e-mail.
 * Dia 0: resultado · dia 2: dica 1 · dia 4: dica 2 · dia 6: o programa de 30 dias do perfil
 * · dia 12: atividade prática com um material grátis · dia 30: convite para refazer o teste.
 */
import { SITE, base, botao, p, type Email } from "./modelos";
import { APOSTILAS, KITS } from "@/lib/apostilas";
import { amostras, cartaoProduto, comoCompra, dentro } from "./vitrine";
import type { Relatorio } from "@/lib/relatorioFluencia";

export type PerfilId = "pre" | "iniciante" | "fluente";
export const PERFIS: PerfilId[] = ["pre", "iniciante", "fluente"];

const NOME: Record<PerfilId, string> = { pre: "Pré-leitor", iniciante: "Leitor iniciante", fluente: "Leitor fluente" };
const SIGNIFICA: Record<PerfilId, string> = {
  pre: "A criança ainda está aprendendo a juntar as letras e os sons para ler palavras. É uma fase normal da alfabetização. Agora, o que mais ajuda é firmar <b>o som de cada letra</b> e as <b>sílabas</b>, um pouquinho todo dia.",
  iniciante: "A criança já lê palavras sozinha, mas ainda lê o texto devagar ou tropeçando. Isso é normal: ela já sabe decodificar. Agora o que mais ajuda é <b>ganhar ritmo e segurança</b>, lendo textos curtos várias vezes.",
  fluente: "A criança já lê com velocidade e precisão. O próximo passo não é ler mais rápido: é <b>ler com expressão</b> e <b>entender cada vez melhor</b> textos de vários tipos.",
};
const MEDIDA: Record<PerfilId, string> = { pre: "palavras lidas por minuto na lista de palavras", iniciante: "palavras corretas por minuto no texto", fluente: "palavras corretas por minuto no texto" };
const PRODUTO: Record<PerfilId, string> = { pre: "primeiras-leituras", iniciante: "leitor-30-dias", fluente: "leitor-fluente" };

const DICAS: Record<PerfilId, [{ assunto: string; titulo: string; corpo: string }, { assunto: string; titulo: string; corpo: string }]> = {
  pre: [
    { assunto: "A dica que mais ajuda quem está começando a ler", titulo: "Diga o som, não o nome da letra",
      corpo: `${p("O nome da letra M é “eme”. Mas o <b>som</b> é “mmm”, de boca fechada. Quando a criança junta “eme” com “a”, sai “emea”. Quando junta “mmm” com “a”, sai “ma”.")}
${p("Por isso, ao ajudar, fale sempre o <b>som</b>. Uma brincadeira de 5 minutos para hoje:")}
${p("🔎 <b>Eu vejo uma coisa que começa com…</b> Você diz só o som (“mmm…”) e a criança procura pela casa algo que comece assim: mesa, mão, mamão. Depois vocês trocam de papel.")}
${p("Sons que dá para esticar (M, L, S, F, V, N) são os mais fáceis para começar.")}` },
    { assunto: "Como ajudar a juntar as sílabas (sem adivinhar)", titulo: "Esticar e juntar",
      corpo: `${p("Para ler “mala”, a criança estica os sons sem parar entre eles: <b>“mmmaaa… lllaaa… mala!”</b>. Passe o dedo embaixo das letras enquanto ela estica.")}
${p("Duas armadilhas comuns:")}
${p("• <b>Adivinhar pela figura.</b> Se ela olha o desenho e “chuta”, cubra o desenho e peça que leia as letras.<br>• <b>Palavras difíceis cedo demais.</b> Comece só com palavras feitas de letras que ela já conhece. Ler de verdade, mesmo que seja “pipa” e “mala”, dá muito mais confiança.")}
${p("Quando ela errar, espere 3 segundos, aponte a sílaba e pergunte: “qual é o som desta?”.")}` },
  ],
  iniciante: [
    { assunto: "O jeito mais simples de ganhar velocidade na leitura", titulo: "Leitura repetida: o mesmo texto, três vezes",
      corpo: `${p("Para quem já lê palavras, o que mais faz a leitura ganhar ritmo é <b>ler o mesmo texto curto várias vezes</b>. Em 10 minutos:")}
${p("1. <b>Você lê</b> em voz alta, com calma e expressão, e a criança acompanha com o dedo.<br>2. <b>Vocês leem juntos</b>, no mesmo ritmo.<br>3. <b>Ela lê sozinha.</b>")}
${p("Na terceira leitura, quase sempre ela lê mais rápido e com menos erros, e percebe isso. Essa sensação de “eu consigo” é metade do caminho.")}
${p("Bons textos para começar: parlendas, trava-línguas, bilhetes e contos bem curtos, de 30 a 60 palavras.")}` },
    { assunto: "Como corrigir sem desanimar a criança", titulo: "Corrigir sem desanimar",
      corpo: `${p("Interromper a cada erro quebra o ritmo e a vontade. Experimente assim:")}
${p("• <b>Espere 3 segundos.</b> Muitas vezes ela mesma corrige.<br>• <b>Aponte, não fale a resposta:</b> “olhe de novo esta palavra”.<br>• <b>No fim da frase</b>, leia de novo a parte que errou, junto com ela.")}
${p("E meça o progresso de um jeito leve: <b>uma vez por semana</b>, cronometre 1 minuto de leitura de um texto novo e anote as palavras corretas. Ver o número subir motiva mais do que qualquer elogio.")}` },
  ],
  fluente: [
    { assunto: "Ler bem não é ler rápido", titulo: "Leitura em eco e a pontuação na voz",
      corpo: `${p("Quem já lê com velocidade às vezes acelera e atropela os pontos. A leitura fica rápida, mas sem sentido. O próximo passo é a <b>expressão</b>.")}
${p("🎙️ <b>Leitura em eco:</b> você lê uma frase com expressão e a criança repete do mesmo jeito. Diálogos, gibis e poemas são ótimos para isso.")}
${p("Combinem os sinais: <b>ponto final</b>, a voz desce e para; <b>vírgula</b>, pausa curtinha; <b>interrogação</b>, a voz sobe no fim; <b>exclamação</b>, mais emoção; <b>travessão</b>, mude a voz, alguém está falando.")}` },
    { assunto: "Três perguntas para depois de qualquer leitura", titulo: "Três perguntas que ensinam a entender",
      corpo: `${p("Depois de ler, em vez de “gostou?”, faça três perguntas diferentes:")}
${p("1. <b>Está no texto:</b> a resposta está escrita (“onde o cachorro estava?”). Se ela não lembrar, peça que volte e encontre.<br>2. <b>Pense e explique:</b> a resposta não está escrita, mas dá para concluir (“por que ele fez isso?”). Pergunte: “como você sabe?”.<br>3. <b>E você?:</b> a opinião dela, sempre com um porquê.")}
${p("Em poucas semanas, ela começa a fazer essas perguntas sozinha enquanto lê. É isso que forma um leitor de verdade.")}` },
  ],
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const F = "font-family:Arial,Helvetica,sans-serif;";
const h3 = (t: string) => `<p style="${F}font-size:17px;font-weight:800;color:#1d2433;margin:22px 0 8px">${t}</p>`;

/**
 * Relatório detalhado (dia 0). É o que a família pediu: sai mesmo sem autorização de marketing.
 * O programa pago só aparece para quem autorizou receber recomendações de materiais.
 */
export function emailRelatorio(rel: Relatorio, opcoes: { marketing: boolean; descadastro: string }): Email {
  const perfil = rel.perfil.id;
  const tipo = `flu_relatorio_${perfil}`;
  const kit = KITS.find((k) => k.slug === PRODUTO[perfil] && k.checkout);
  const previa = `${NOME[perfil]}: o que o resultado quer dizer e como ajudar em casa.`;
  const linhas = rel.indicadores.map((i) => `<tr><td valign="top" style="${F}padding:10px 12px;border-top:1px solid #e8e1d2;width:30%"><b style="font-size:20px;color:#1d2433">${esc(i.valor)}</b></td>
<td style="${F}padding:10px 12px 10px 0;border-top:1px solid #e8e1d2;font-size:14px;line-height:1.5;color:#1d2433"><b>${esc(i.nome)}</b><br><span style="color:#56607a">${esc(i.leitura)}</span></td></tr>`).join("");
  const mats = rel.materiais.map((m) => `• <a href="${SITE}${m.href}?utm_source=email&utm_medium=email&utm_campaign=${tipo}" style="color:#1d2433">${esc(m.titulo)}</a> ${m.gratis ? "<b>(grátis)</b>" : m.preco ? `(${esc(m.preco)})` : ""}`).join("<br>");
  const corpo = `${p("Aqui está o relatório do teste de fluência que vocês fizeram no Atlas do Aprender.")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px"><tr><td style="background:#FFF8EC;border:2px solid #1d2433;border-radius:14px;padding:16px 18px">
<p style="${F}font-size:13px;color:#56607a;margin:0 0 4px;text-transform:uppercase;letter-spacing:.08em;font-weight:700">Perfil de leitura</p>
<p style="${F}font-size:24px;font-weight:800;color:#1d2433;margin:0 0 6px">${NOME[perfil]}</p>
<p style="${F}font-size:15px;color:#1d2433;margin:0"><b>${rel.principal.valor}</b> ${esc(rel.principal.rotulo)}</p></td></tr></table>
${p(SIGNIFICA[perfil])}
${h3("Os números, um por um")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 8px;border-bottom:1px solid #e8e1d2">${linhas}</table>
${rel.erros ? p(`<span style="color:#56607a;font-size:14px">Erros marcados: ${esc(rel.erros)}.</span>`) : ""}
${p(`<span style="color:#56607a;font-size:14px">${esc(rel.referencia)}</span>`)}
${h3("O que vale estimular agora")}
${p(rel.habilidades.map((h) => `• ${esc(h)}`).join("<br>"))}
${h3("Três atividades para fazer em casa")}
${rel.atividades.map((a, i) => p(`<b>${i + 1}. ${esc(a.t)}</b><br>${esc(a.d)}`)).join("")}
${h3("Materiais para continuar")}
${p(mats)}
${h3("Para acompanhar a evolução")}
${p(esc(rel.repetir))}
${botao("Refazer o teste depois", "/fluencia", tipo)}
${p(`<span style="color:#56607a;font-size:14px">${esc(rel.aviso)}</span>`)}
${opcoes.marketing && kit ? `${h3("Se quiser um plano pronto")}
${p(`Para este perfil, eu criei o <b>${esc(kit.titulo.split(" · ")[0])}</b>: ${esc(kit.subtitulo.charAt(0).toLowerCase() + kit.subtitulo.slice(1))}.`)}
${cartaoProduto({ tipo: "kit", item: kit }, tipo)}
${botao("Conhecer o programa", `/apostilas/${kit.slug}`, tipo)}
${comoCompra()}` : ""}`;
  return { assunto: `Relatório do teste de fluência: ${NOME[perfil]}`, previa, html: base({ tipo, previa, kicker: "o seu relatório", titulo: `Perfil: ${NOME[perfil]}`, corpo, descadastro: opcoes.descadastro }) };
}

export function emailResultado(perfil: PerfilId, ppm: number, descadastro: string): Email {
  const tipo = `flu_resultado_${perfil}`;
  const kit = KITS.find((k) => k.slug === PRODUTO[perfil]);
  const previa = `${NOME[perfil]}: o que isso quer dizer e o que fazer agora.`;
  const corpo = `${p("Aqui está o resultado do teste de fluência que vocês fizeram no Atlas do Aprender:")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 16px"><tr><td style="background:#FFF8EC;border:2px solid #1d2433;border-radius:14px;padding:16px 18px">
<p style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#56607a;margin:0 0 4px;text-transform:uppercase;letter-spacing:.08em;font-weight:700">Perfil</p>
<p style="font-family:Arial,Helvetica,sans-serif;font-size:24px;font-weight:800;color:#1d2433;margin:0 0 6px">${NOME[perfil]}</p>
<p style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#1d2433;margin:0"><b>${ppm}</b> ${MEDIDA[perfil]}</p></td></tr></table>
${p(SIGNIFICA[perfil])}
${p("Guarde este número: ele é o ponto de partida. O mais importante é comparar a criança com ela mesma, daqui a algumas semanas.")}
${p("Nos próximos dias, vou mandar <b>duas dicas práticas</b> para este perfil, coisas de 10 minutos que vocês podem fazer em casa.")}
${kit ? p(`Se preferir começar já com um plano pronto, o <b>${kit.titulo.split(" · ")[0]}</b> tem 30 dias de atividades para este momento, com medições semanais.`) + botao("Conhecer o programa", `/apostilas/${kit.slug}`, tipo) : ""}`;
  return { assunto: `Resultado do teste de fluência: ${NOME[perfil]}`, previa, html: base({ tipo, previa, kicker: "o resultado chegou", titulo: `Perfil: ${NOME[perfil]}`, corpo, descadastro }) };
}

export function emailDica(perfil: PerfilId, n: 1 | 2, descadastro: string): Email {
  const d = DICAS[perfil][n - 1];
  const tipo = `flu_dica${n}_${perfil}`;
  const previa = d.titulo;
  return { assunto: d.assunto, previa, html: base({ tipo, previa, kicker: `dica ${n} de 2`, titulo: d.titulo, corpo: d.corpo, descadastro }) };
}

export function emailOferta(perfil: PerfilId, descadastro: string): Email | null {
  const kit = KITS.find((k) => k.slug === PRODUTO[perfil]);
  if (!kit?.checkout) return null;
  const tipo = `flu_oferta_${perfil}`;
  const nome = kit.titulo.split(" · ")[0];
  const prod = { tipo: "kit" as const, item: kit };
  const previa = `Um plano de 30 dias, 15 minutos por dia, para o perfil ${NOME[perfil]}.`;
  const corpo = `${p("Nos últimos dias, mandei duas dicas para o perfil <b>" + NOME[perfil] + "</b>. Se vocês já estão colocando em prática, ótimo: continuem!")}
${p(`Para quem quer um caminho pronto, sem precisar pensar no que fazer cada dia, eu criei o <b>${nome}</b>: ${kit.subtitulo.charAt(0).toLowerCase() + kit.subtitulo.slice(1)}.`)}
${cartaoProduto(prod, tipo)}
${amostras(prod)}
${dentro(prod, 4)}
${p("No dia 30, vocês refazem o teste no site e comparam com o resultado de hoje.")}
${botao(`Ver o ${nome}`, `/apostilas/${kit.slug}`, tipo)}
${comoCompra()}
${p('<span style="color:#56607a;font-size:14px">E se não for a hora, tudo bem. Refaça o teste daqui a um mês para ver o quanto a criança avançou: o teste continua gratuito.</span>')}`;
  return { assunto: `Um plano de 30 dias para o ${NOME[perfil].toLowerCase()}`, previa, html: base({ tipo, previa, kicker: "para os próximos 30 dias", titulo: `${nome}: 15 minutos por dia`, corpo, descadastro }) };
}

/** Atividade prática do dia 12, com um material grátis do catálogo adequado ao perfil. */
const PRATICA: Record<PerfilId, { apostila: string; assunto: string; titulo: string; corpo: string }> = {
  pre: { apostila: "brincar-com-as-palavras", assunto: "Uma brincadeira de rimas e sílabas para esta semana", titulo: "Palmas, rimas e sons",
    corpo: "Antes de ler, a criança precisa <b>ouvir</b> as partes das palavras. Esta semana, experimentem: batam uma palma para cada sílaba do nome de cada pessoa da casa (“Ma-ri-a”: três palmas). Depois, procurem palavras que terminam igual (“pão”, “mão”, “avião”). Cinco minutos, no carro ou na mesa do jantar." },
  iniciante: { apostila: "alem-do-ba-be-bi", assunto: "Uma atividade para destravar as sílabas difíceis", titulo: "As sílabas que fazem tropeçar",
    corpo: "Quem já lê, mas tropeça, costuma travar nas sílabas com duas consoantes juntas (BR, PL) ou com NH, LH e CH. Esta semana, separem palavras com essas sílabas, leiam cada uma devagar, depois rápido, e por fim numa frase. Treinar a parte difícil isolada deixa a leitura do texto inteiro mais fluida." },
  fluente: { apostila: "versos-de-bolso", assunto: "Poemas para ler com expressão", titulo: "Ler poemas em voz alta",
    corpo: "Poemas são perfeitos para treinar a expressão: são curtos, têm ritmo e pedem que a voz mude. Esta semana, escolham um poema por dia. A criança lê uma vez para conhecer, ensaia e depois lê “para a plateia”, mudando a voz nas partes mais fortes. Gravar no celular e ouvir juntos ajuda muito." },
};

export function emailPratica(perfil: PerfilId, descadastro: string): Email {
  const x = PRATICA[perfil];
  const ap = APOSTILAS.find((a) => a.slug === x.apostila && a.arquivo);
  const tipo = `flu_pratica_${perfil}`;
  const previa = x.titulo;
  const corpo = `${p(x.corpo)}
${ap ? p(`Para continuar, a apostila <b>${ap.titulo}</b> é gratuita e traz atividades prontas sobre isso: ${ap.subtitulo.charAt(0).toLowerCase() + ap.subtitulo.slice(1)}.`) + botao(`Baixar ${ap.titulo}`, `/apostilas/${ap.slug}`, tipo) : ""}`;
  return { assunto: x.assunto, previa, html: base({ tipo, previa, kicker: "atividade da semana", titulo: x.titulo, corpo, descadastro }) };
}

/** Dia 30: refazer o teste e comparar. */
export function emailRefazer(perfil: PerfilId, ppm: number, descadastro: string): Email {
  const tipo = `flu_refazer_${perfil}`;
  const previa = "Um mês depois: refaça o teste e compare.";
  const corpo = `${p(`Faz um mês que vocês fizeram o teste de fluência. Na época, o resultado foi <b>${NOME[perfil]}</b>, com <b>${ppm}</b> ${MEDIDA[perfil]}.`)}
${p("Agora é um ótimo momento para refazer o teste e comparar a criança com ela mesma. Mesmo pequenos avanços contam: mais palavras por minuto, menos tropeços ou mais expressão.")}
${p("Dica: façam o teste no mesmo horário do dia e num lugar tranquilo, como da primeira vez.")}
${botao("Refazer o teste de fluência", "/fluencia", tipo)}`;
  return { assunto: "Um mês depois: quanto a leitura avançou?", previa, html: base({ tipo, previa, kicker: "um mês depois", titulo: "Hora de refazer o teste", corpo, descadastro }) };
}
