// Gera os pins da leva 2 (1000×1500) em public/pins/.
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const REPO = "/home/claude/atlas-do-aprender";
const PUB = `file://${REPO}/public`;
const F = "file:///tmp/pins/fonts";
const SAIDA = `${REPO}/public/pins`;
const so = process.argv[2];

const COR = { por: "#c4483b", mat: "#2a5db0", cie: "#2f7d4f", hab: "#8446bc", natal: "#1f5c3a", esp: "#b8730f", flu: "#1d6f7a" };

const CSS = `
@font-face{font-family:IT;font-weight:800;src:url(${F}/fontsource-inter-tight/files/inter-tight-latin-800-normal.woff2)}
@font-face{font-family:IT;font-weight:800;src:url(${F}/fontsource-inter-tight/files/inter-tight-latin-ext-800-normal.woff2);unicode-range:U+0100-024F}
@font-face{font-family:IN;font-weight:400;src:url(${F}/fontsource-inter/files/inter-latin-400-normal.woff2)}
@font-face{font-family:IN;font-weight:700;src:url(${F}/fontsource-inter/files/inter-latin-700-normal.woff2)}
@font-face{font-family:CV;font-weight:700;src:url(${F}/fontsource-caveat/files/caveat-latin-700-normal.woff2)}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1000px;height:1500px;overflow:hidden;font-family:IN;color:#1c2333;position:relative}
.creme{background:#fff9ed;background-image:linear-gradient(#ece6dc 1.5px,transparent 1.5px),linear-gradient(90deg,#ece6dc 1.5px,transparent 1.5px);background-size:50px 50px}
.topo{position:absolute;left:70px;right:70px;top:80px}
.pill{display:inline-block;background:var(--c);color:#fff;font:700 29px IN;letter-spacing:.06em;text-transform:uppercase;padding:14px 26px;border-radius:40px}
h1{font:800 92px/1.02 IT;letter-spacing:-.02em;margin-top:34px}
h1 em{font-style:normal;color:var(--c)}
.sub{font:400 38px/1.3 IN;margin-top:26px}
.rodape{position:absolute;left:0;right:0;bottom:0;height:150px;background:var(--c);display:flex;align-items:center;justify-content:space-between;padding:0 60px;color:#fff;font:700 36px IN}
.dots{display:flex;gap:12px}.dots i{width:22px;height:22px;border-radius:50%;display:block}
.leque{position:absolute;left:0;right:0;bottom:190px;height:720px}
.leque img{position:absolute;width:420px;box-shadow:0 18px 40px rgba(0,0,0,.18);border-radius:4px;background:#fff}
.leque .e{left:40px;top:90px;transform:rotate(-7deg)}
.leque .d{right:40px;top:90px;transform:rotate(7deg)}
.leque .c{left:290px;top:20px;width:440px;z-index:2;box-shadow:0 24px 50px rgba(0,0,0,.25)}
/* B */
.cor{background:var(--c);color:#fff;text-align:center;display:flex;flex-direction:column;align-items:center;padding-bottom:44px}
.meio{flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;padding:50px 0 40px;position:relative}
.cor .olho{font:700 58px CV;color:#fff;opacity:.92;margin-top:70px}
.cor h1{color:#fff;margin-top:6px;font-size:88px;padding:0 60px}
.cor .sub{color:#fff;opacity:.95;font:700 44px/1.25 IN;margin-top:18px;padding:0 70px}
.folha{position:relative;height:100%;transform:rotate(-4deg);box-shadow:0 26px 60px rgba(0,0,0,.35);background:#fff}
.folha img{height:100%;display:block}
.folha::before{content:"";position:absolute;left:50%;top:-26px;width:170px;height:54px;background:rgba(255,240,220,.75);transform:translateX(-50%) rotate(3deg)}
.btn{background:#fff9ed;color:var(--c);font:800 46px IT;padding:26px 50px;border-radius:60px;white-space:nowrap}
.url{font:700 36px IN;color:#fff;margin-top:26px}
/* guia */
.card{position:absolute;left:70px;right:70px;background:#fff;border:4px solid #1c2333;border-radius:34px;box-shadow:16px 16px 0 #1c2333;padding:46px 52px}
.dica{display:flex;gap:26px;align-items:flex-start;margin-bottom:34px}
.dica:last-of-type{margin-bottom:24px}
.dica b{flex:none;width:62px;height:62px;border-radius:50%;background:var(--c);color:#fff;font:800 36px/62px IT;text-align:center}
.dica span{font:700 38px/1.22 IN;padding-top:8px}
.mao{font:700 54px CV;color:var(--c)}
.emo{font-size:120px;line-height:1;margin-top:60px}
.barra{margin-bottom:30px}.barra p{font:800 44px IT;display:flex;justify-content:space-between}.barra p i{font-style:normal;color:var(--c)}
.barra div{height:28px;border-radius:14px;background:#eee;margin-top:14px;overflow:hidden}.barra div s{display:block;height:100%;background:var(--c);border-radius:14px}
`;

const dots = `<span class="dots"><i style="background:#e8776b"></i><i style="background:#6f93df"></i><i style="background:#5fb382"></i></span>`;
const rodape = `<div class="rodape"><span>atlasdoaprender.com.br</span>${dots}</div>`;
const pag = (s, n) => `${PUB}/apostilas/${s}/${n}.webp`;

// Modelo A: fundo creme quadriculado, leque com capa + duas páginas
const A = (p) => `<body class="creme" style="--c:${p.cor}"><div class="topo"><span class="pill">${p.pill}</span><h1>${p.h1}<br><em>${p.h2}</em></h1><p class="sub">${p.sub}</p></div>
<div class="leque"><img class="e" src="${pag(p.slug, p.pe || "pagina-1")}"><img class="d" src="${pag(p.slug, p.pd || "pagina-2")}"><img class="c" src="${pag(p.slug, "capa")}"></div>${rodape}</body>`;

// Modelo B: fundo colorido, uma página inclinada e botão
const B = (p) => `<body class="cor" style="--c:${p.cor}"><p class="olho">${p.olho}</p><h1>${p.h1}</h1><p class="sub">${p.sub}</p>
<div class="meio"><span class="folha"><img src="${p.img}"></span></div><span class="btn">${p.btn}</span><p class="url">atlasdoaprender.com.br</p></body>`;

// Guia A: lista de 4 atividades para casa
const GA = (p) => `<body class="creme" style="--c:${COR.hab}"><div class="topo"><span class="pill">Guia grátis para a família</span><h1 style="font-size:84px">${p.h1}<br><em>${p.h2}</em></h1></div>
<div class="card" style="top:${p.top || 560}px">${p.dicas.map((d, i) => `<div class="dica"><b>${i + 1}</b><span>${d}</span></div>`).join("")}<p class="mao">${p.mao} →</p></div>${rodape}</body>`;

// Teste A: cartão com barras
const TA = (p) => `<body class="creme" style="--c:${p.cor}"><div class="topo"><span class="pill">${p.pill}</span><h1>${p.h1}<br><em>${p.h2}</em></h1><p class="sub">${p.sub}</p></div>
<div class="card" style="top:${p.top || 640}px">${p.barras.map(([n, v]) => `<div class="barra"><p>${n}<i>✓</i></p><div><s style="width:${v}%"></s></div></div>`).join("")}<p class="mao">${p.mao} →</p></div>${rodape}</body>`;

// Teste B: fundo colorido com emoji e itens
const TB = (p) => `<body class="cor" style="--c:${p.cor}"><p class="olho">${p.olho}</p><h1>${p.h1}</h1><p class="sub">${p.sub}</p>
<div style="margin:auto 90px;align-self:stretch;display:grid;grid-template-columns:1fr 1fr;gap:26px">${p.itens.map(([e, t]) => `<div style="background:#fff9ed;color:#1c2333;border-radius:30px;padding:30px 20px;text-align:center"><div style="font-size:78px;line-height:1">${e}</div><div style="font:800 36px/1.15 IT;margin-top:14px">${t}</div></div>`).join("")}</div>
<span class="btn" style="margin-top:0">${p.btn}</span><p class="url">atlasdoaprender.com.br</p></body>`;

const PINS = [];
const add = (arquivo, html) => PINS.push({ arquivo, html });

// ---------- Guias Atlas Habilidades
const GUIAS = [
  { s: "troca-de-letras", h1: "Troca o T pelo D?", h2: "4 treinos para casa", dicas: ["Mão na garganta: no D ela vibra, no T não", "Ditado de pares: tatu, dado, tela, dela", "Treine um par de letras por vez", "Leiam juntos, apontando com o dedo"],
    b: { olho: "Para pais e mães", h1: "Seu filho troca letras?", sub: "T e D, P e B, F e V: por que acontece e como ajudar", img: pag("treino-t-ou-d", "pagina-1") } },
  { s: "le-devagar", h1: "Lê muito devagar?", h2: "4 jeitos de treinar", dicas: ["Leitura repetida: o mesmo texto 3 vezes", "Leitura em eco: você lê, ela repete", "Leitura em dupla, no mesmo ritmo", "1 minuto por semana para medir o avanço"],
    b: { olho: "Fluência leitora", h1: "Seu filho lê muito devagar?", sub: "Quantas palavras por minuto esperar e como treinar", img: pag("leitor-30-dias", "pagina-1") } },
  { s: "nao-junta-silabas", h1: "Não junta as sílabas?", h2: "4 brincadeiras", dicas: ["Palmas nas sílabas: SA-PA-TO", "O robô que fala devagar: CA... SA", "Ensine o som da letra, não o nome", "Palavras curtas, apontando com o dedo"],
    b: { olho: "Para pais e mães", h1: "Conhece as letras, mas não lê?", sub: "Como ajudar a juntar as sílabas e começar a ler", img: pag("brincar-com-as-palavras", "pagina-2") } },
  { s: "le-mas-nao-entende", h1: "Lê, mas não entende?", h2: "Antes, durante e depois", dicas: ["Antes: “do que você acha que vai falar?”", "Durante: “o que aconteceu até aqui?”", "Depois: contar com as próprias palavras", "2 ou 3 palavras novas por texto"],
    b: { olho: "Compreensão leitora", h1: "Lê, mas não entende o que leu?", sub: "Estratégias simples para usar em casa", img: pag("textos-do-dia-a-dia", "pagina-1") } },
  { s: "nao-sabe-as-letras", h1: "Ainda não sabe as letras?", h2: "Por onde começar", dicas: ["Comece pelas letras do nome dela", "Letra e som juntos: M faz /mmm/", "Caça às letras em embalagens e placas", "Letra na massinha, na areia e no ar"],
    b: { olho: "Alfabeto em casa", h1: "Como ensinar as letras brincando", sub: "15 minutos por dia, com o som de cada letra", img: pag("ouvir-as-letras", "pagina-1") } },
  { s: "3-ano-nao-sabe-ler", h1: "3º ano e não lê?", h2: "Por onde recomeçar", dicas: ["Descubra o ponto de partida com um teste", "Recomece pela fase certa: base primeiro", "15 minutos por dia, terminando com acerto", "Ela mesma pinta o progresso no calendário"],
    b: { olho: "Sem constrangimento", h1: "3º ano e ainda não sabe ler?", sub: "Como descobrir onde parou e recomeçar do ponto certo", img: pag("primeiras-leituras", "pagina-1") } },
  { s: "escrever-o-nome", h1: "Escrever o nome", h2: "sem copiar", dicas: ["Crachá com o nome, como modelo", "Letras móveis do nome para montar", "Caça às letras do nome em revistas", "Traçar na areia antes do lápis"],
    b: { olho: "Atividades para casa", h1: "Como ensinar a escrever o próprio nome", sub: "Letras do nome, ordem e traçado", img: pag("escrever-o-nome", "pagina-1") } },
];
for (const g of GUIAS) {
  add(`guia-${g.s}-a`, GA({ ...g, mao: "Leia o guia completo" }));
  add(`guia-${g.s}-b`, B({ cor: COR.hab, ...g.b, btn: "Leia o guia grátis →" }));
}

// ---------- Testes
add("teste-consciencia-fonologica-a", TA({ cor: COR.hab, pill: "Grátis · 10 minutos", h1: "Seu filho está", h2: "pronto para ler?", sub: "Teste de consciência fonológica, só com a voz", barras: [["Rimas", 85], ["Sílabas", 70], ["Som do começo", 50], ["Juntar sons", 35]], mao: "Faça o teste" }));
add("teste-consciencia-fonologica-b", TB({ cor: COR.hab, olho: "Teste grátis · só com a voz", h1: "Rimas, sílabas e sons", sub: "Mostra o próximo passo da alfabetização", itens: [["🎵", "Rimas"], ["👏", "Sílabas"], ["👂", "Som do começo"], ["🧩", "Juntar sons"]], btn: "Fazer o teste →" }));
add("teste-fluencia-a", TA({ cor: COR.por, pill: "Grátis · 10 minutos", h1: "Como seu filho", h2: "está lendo?", sub: "Teste de fluência leitora · 1º ao 5º ano", barras: [["Palavras por minuto", 80], ["Precisão", 65], ["Compreensão", 50]], mao: "Faça o teste", top: 700 }));
add("teste-fluencia-b", TB({ cor: COR.por, olho: "Teste grátis · 10 minutos", h1: "Teste de fluência leitora", sub: "Do 1º ao 5º ano, com o resultado na hora", itens: [["⏱️", "Palavras por minuto"], ["🎯", "Precisão"], ["💭", "Compreensão"], ["🧭", "Próximo passo"]], btn: "Fazer o teste →" }));

// ---------- Materiais
const MAT = [
  { slug: "treino-t-ou-d", cor: COR.por, pill: "Grátis para imprimir", h1: "T ou D?", h2: "30 folhas para treinar", sub: "Para parar de trocar o T pelo D", olho: "Troca de letras", bh1: "Troca o T pelo D?", bsub: "30 folhas, uma por dia", btn: "Baixe grátis →", bp: "pagina-2" },
  { slug: "a-caminho-do-presepio", cor: COR.natal, pill: "Grátis · Natal em família", h1: "A Caminho", h2: "do Presépio", sub: "Textos, poemas, arte e oficinas de Natal", olho: "Para o Advento", bh1: "Natal em família", bsub: "41 páginas de histórias, tradições e oficinas", btn: "Baixe grátis →", bp: "pagina-3" },
  { slug: "escrever-o-nome", cor: COR.por, pill: "Apostila + treino · R$ 9,90", h1: "Escrever o Nome", h2: "e as primeiras palavras", sub: "Alfabetização · fase 3", olho: "Alfabetização · fase 3", bh1: "Escrever o próprio nome", bsub: "Apostila e 30 folhas de treino diário", btn: "Conheça o kit →", bp: "pagina-2" },
  { slug: "ler-o-que-eu-sei", cor: COR.por, pill: "Apostila + treino · R$ 9,90", h1: "Primeiras leituras", h2: "com o que já sabe", sub: "Parlendas, cantigas e listas · fase 4", olho: "Alfabetização · fase 4", bh1: "Ler o que Eu Sei", bsub: "Parlendas, cantigas e listas para as primeiras leituras", btn: "Conheça o kit →", bp: "pagina-2" },
  { slug: "leitor-30-dias", cor: COR.flu, pill: "Fluência leitora · 30 dias", h1: "Leitor em 30 Dias", h2: "um texto por dia", sub: "Leitura repetida, com medição semanal", olho: "Fluência leitora", bh1: "Ler com mais ritmo em 30 dias", bsub: "Um texto novo por dia, lido três vezes", btn: "Conheça o programa →", bp: "pagina-2" },
  { slug: "primeiras-leituras", cor: COR.flu, pill: "Fluência leitora · 30 dias", h1: "Primeiras Leituras", h2: "para o pré-leitor", sub: "Sons, sílabas e primeiras palavras", olho: "Fluência leitora", bh1: "Das sílabas às primeiras palavras", bsub: "30 dias, só com palavras que ela consegue ler", btn: "Conheça o programa →", bp: "pagina-2" },
  { slug: "treino-alem-do-ba-be-bi", cor: COR.por, pill: "Grátis para imprimir", h1: "Além do Ba-Be-Bi", h2: "30 folhas", sub: "BR, PL, NH, LH, CH · 2º ano", olho: "2º ano · ortografia", bh1: "Sílabas complexas", bsub: "BR, PL, NH, LH, CH: uma folha por dia", btn: "Baixe grátis →", bp: "pagina-2" },
  { slug: "treino-ler-bonito", cor: COR.por, pill: "Grátis para imprimir", h1: "30 textos curtos", h2: "para ler bonito", sub: "Ritmo, entonação e compreensão · 2º ano", olho: "Fluência leitora · 2º ano", bh1: "Um texto curto por dia", bsub: "Para ler com ritmo e entender", btn: "Baixe grátis →", bp: "pagina-2" },
  { slug: "treino-juntar-e-tirar", cor: COR.mat, pill: "Grátis para imprimir", h1: "Soma e subtração", h2: "até 10", sub: "30 folhas · Matemática · 1º ano", olho: "Matemática · 1º ano", bh1: "Juntar e Tirar", bsub: "Soma e subtração até 10, uma folha por dia", btn: "Baixe grátis →", bp: "pagina-2" },
];
for (const m of MAT) {
  add(`${m.slug}-a`, A(m));
  add(`${m.slug}-b`, B({ cor: m.cor, olho: m.olho, h1: m.bh1, sub: m.bsub, img: pag(m.slug, m.bp), btn: m.btn }));
}

// ---------- Férias (um pin por ano)
for (const n of [1, 2, 3, 4, 5])
  add(`ferias-${n}-ano-a`, A({ slug: `ferias-${n}-ano`, cor: COR.esp, pill: "Caderno de férias · R$ 19,90", h1: `Férias do ${n}º ano`, h2: "15 minutos por dia", sub: "30 dias de Português e Matemática", pe: "pagina-1", pd: "pagina-3" }));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 1500 } });
const lista = so ? PINS.filter((p) => p.arquivo.includes(so)) : PINS;
for (const p of lista) {
  const f = `/tmp/pins/html/${p.arquivo}.html`;
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>${CSS}</style>${p.html}`);
  await page.goto(`file://${f}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  await page.screenshot({ path: `${SAIDA}/${p.arquivo}.jpg`, type: "jpeg", quality: 86 });
}
await browser.close();
console.log(lista.length, "pins");
fs.writeFileSync("/tmp/pins/lista.json", JSON.stringify(PINS.map((p) => p.arquivo)));
