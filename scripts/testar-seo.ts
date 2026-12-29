/**
 * Testes de SEO e aquisição, sem rede e sem banco: `npm run testar-seo`.
 *
 * 1. Classificação de canais (lib/canais.ts): Google orgânico, assistentes de IA, redes, direto.
 * 2. Integridade do Guia dos Pais: slugs e títulos únicos, descrições de tamanho útil, links internos
 *    e recomendações que existem de verdade, referências só da lista conferida (REF).
 * 3. Catálogo das apostilas de férias: títulos comerciais e SEO preenchidos, URLs preservadas.
 */
import { strict as assert } from "node:assert";
import { canalDe, vendaAprovada } from "../lib/canais";
import { ARTIGOS, tituloDe } from "../lib/guia";
import { REF } from "../lib/guia/tipos";
import { ARTIGOS_ANGULOS, KIT_ANGULOS, LAB_ANGULOS, PECAS_ANGULOS, tipoDeAngulo } from "../lib/angulos";
import { LOJA, produtoPorSlug } from "../lib/loja";
import { existsSync } from "node:fs";
import sitemap from "../app/sitemap";
import { ARTIGOS_FRACOES, ARQUIVO_FRACOES, JOGO_FRACOES, LAB_FRACOES, PDF_FRACOES } from "../lib/fracoes";
import { comparar, encaixar, fatias, ocupacao, setorVolta, somar, VOLTA, type Peca } from "../lib/matematica-fracoes";
import { cartaoDe } from "../lib/linhas";
import { APOSTILAS, KITS, TODOS_MATERIAIS } from "../lib/apostilas";

let falhas = 0;
const teste = (nome: string, fn: () => void) => {
  try { fn(); console.log("ok  ", nome); }
  catch (e) { falhas++; console.log("FALHA", nome, "\n     ", (e as Error).message); }
};

teste("catálogo: todo material no ar tem título e descrição de busca no tamanho certo", () => {
  const titulos = new Set<string>();
  const itens = [...APOSTILAS, ...KITS, ...TODOS_MATERIAIS.filter((g) => !g.foraDoAr)];
  for (const m of itens) {
    assert.ok(m.seo, `${m.slug}: falta seo (título e descrição para o Google)`);
    assert.ok(m.seo!.titulo.length >= 30 && m.seo!.titulo.length <= 65, `${m.slug}: título com ${m.seo!.titulo.length} caracteres`);
    assert.ok(m.seo!.descricao.length >= 110 && m.seo!.descricao.length <= 160, `${m.slug}: descrição com ${m.seo!.descricao.length} caracteres`);
    assert.ok(!titulos.has(m.seo!.titulo), `${m.slug}: título repetido`);
    titulos.add(m.seo!.titulo);
  }
});
teste("loja: produtos com perguntas têm SEO no tamanho certo, imagens, textos alternativos e PDF que existem", () => {
  const urls = sitemap().map(({ url }) => new URL(url).pathname);
  for (const p of LOJA.filter((x) => x.faq)) {
    assert.ok(p.seo.titulo.length >= 30 && p.seo.titulo.length <= 65, `${p.slug}: título com ${p.seo.titulo.length} caracteres`);
    assert.ok(p.seo.descricao.length >= 110 && p.seo.descricao.length <= 160, `${p.slug}: descrição com ${p.seo.descricao.length} caracteres`);
    assert.ok(p.faq!.length >= 3 && p.explica && p.explica.resposta.length >= 80, `${p.slug}: poucas respostas`);
    for (const l of p.explica.tabela?.linhas || []) assert.equal(l.length, p.explica.tabela!.colunas.length);
    assert.equal(p.alts?.length, p.fotos, `${p.slug}: falta texto alternativo`);
    for (let i = 0; i < p.fotos!; i++) assert.ok(existsSync(`public/loja/${p.slug}${i ? `-${i + 1}` : ""}.webp`), `${p.slug}: falta a imagem ${i + 1}`);
    if (p.pdf) assert.ok(existsSync(`public${p.pdf.arquivo}`), `${p.slug}: falta o PDF`);
    for (const [, h] of p.veja || []) assert.ok(urls.includes(h), `${p.slug} → ${h}`);
  }
});
teste("canais: assistentes de IA", () => {
  assert.equal(canalDe("v2|s:chatgpt.com").id, "chatgpt");
  assert.equal(canalDe("v2|s:chatgpt.com|m:referral").grupo, "ia");
  assert.equal(canalDe("src chatgpt.com").id, "chatgpt");
  assert.equal(canalDe("v2|s:gemini.google.com").id, "gemini");
  assert.equal(canalDe("v2|s:perplexity.ai").id, "perplexity");
  assert.equal(canalDe("v2|s:copilot.microsoft.com").id, "copilot");
  assert.equal(canalDe("v2|s:claude.ai").id, "claude");
});
teste("canais: Google orgânico separado de anúncios e do Gemini", () => {
  assert.equal(canalDe("v2|s:google").id, "google");
  assert.equal(canalDe("google").id, "google");
  assert.equal(canalDe("v2|s:google|m:cpc").id, "google-ads");
  assert.equal(canalDe("v2|s:google-ads").id, "google-ads");
  assert.notEqual(canalDe("v2|s:gemini.google.com").grupo, "busca");
});
teste("canais: redes, e-mail, direto e sem dado", () => {
  assert.equal(canalDe("v2|s:instagram|m:social").id, "meta");
  assert.equal(canalDe("v2|s:meta|m:paid").id, "meta-ads");
  assert.equal(canalDe("v2|s:pinterest|m:social").id, "pinterest");
  assert.equal(canalDe("v2|s:whatsapp").id, "whatsapp");
  assert.equal(canalDe("v2|s:brevo|m:email").id, "email");
  assert.equal(canalDe("direto").grupo, "direto");
  assert.equal(canalDe(null).grupo, "sem-dado");
  assert.equal(canalDe("").grupo, "sem-dado");
  assert.equal(canalDe("v2|s:exemplo.com.br").grupo, "outros");
  assert.equal(canalDe("meta / 01-gancho").id, "meta-ads");
  assert.equal(canalDe("v2|s:outlook.live.com").id, "email");
  assert.equal(canalDe("v2|s:bing.com").id, "bing");
  assert.equal(canalDe("v2|s:facebook").id, "meta");
});

teste("canais: a primeira venda real (ChatGPT, paid) entra como ChatGPT e aprovada", () => {
  assert.equal(canalDe("v2|s:chatgpt.com").id, "chatgpt");
  assert.ok(vendaAprovada("paid"));
  assert.ok(!vendaAprovada("refunded") && !vendaAprovada("waiting_payment"));
});
teste("guia: slugs, caminhos e títulos únicos", () => {
  const dup = (xs: string[]) => xs.filter((x, i) => xs.indexOf(x) !== i);
  assert.deepEqual(dup(ARTIGOS.map((a) => a.slug)), []);
  assert.deepEqual(dup(ARTIGOS.map((a) => a.caminho)), []);
  assert.deepEqual(dup(ARTIGOS.map((a) => a.titulo || a.pergunta)), []);
});
teste("guia: descrições entre 80 e 230 caracteres e resposta direta", () => {
  for (const a of ARTIGOS) {
    assert.ok(a.descricao.length >= 80 && a.descricao.length <= 230, `${a.slug}: descrição com ${a.descricao.length} caracteres`);
    assert.ok(a.resposta.length >= 80, `${a.slug}: resposta curta demais`);
  }
});
teste("guia: links de 'Leia também' apontam para páginas que existem", () => {
  for (const a of ARTIGOS) for (const h of a.relacionados || []) assert.ok(tituloDe(h), `${a.slug} → ${h}`);
});
teste("guia: recomendações existem no catálogo, jogos, atividades ou testes", () => {
  for (const a of ARTIGOS) for (const r of a.recomendados || []) assert.ok(cartaoDe(r), `${a.slug} → ${r}`);
});
teste("guia: referências só da lista conferida (REF)", () => {
  const conferidas = new Set(Object.values(REF).map((r) => r.url));
  for (const a of ARTIGOS) for (const r of a.referencias || []) assert.ok(conferidas.has(r.url), `${a.slug} → ${r.url}`);
});
teste("guia: cluster de férias completo", () => {
  for (const n of [2, 3, 4, 5]) {
    const a = ARTIGOS.find((x) => x.slug === `o-que-revisar-nas-ferias-antes-do-${n}-ano`);
    assert.ok(a, `falta o artigo do ${n}º ano`);
    assert.equal(a.tema, "ferias");
    assert.ok(a.faq && a.faq.length >= 3, `${a.slug}: poucas perguntas frequentes`);
    assert.ok(a.referencias && a.referencias.length >= 3, `${a.slug}: poucas referências`);
    assert.ok(a.recomendados?.includes(`ferias-${n - 1}-ano`), `${a.slug}: não indica a apostila de férias do ano`);
    assert.ok(a.relacionados?.includes("/duvidas/atividades-educativas-para-as-ferias"), `${a.slug}: não volta para a página principal do cluster`);
  }
  const hub = ARTIGOS.find((x) => x.slug === "atividades-educativas-para-as-ferias")!;
  for (const n of [2, 3, 4, 5]) assert.ok(hub.relacionados?.includes(`/duvidas/o-que-revisar-nas-ferias-antes-do-${n}-ano`), `página principal sem link para o ${n}º ano`);
});

teste("férias: títulos comerciais, SEO e URLs preservadas", () => {
  for (let n = 1; n <= 5; n++) {
    const k = KITS.find((x) => x.slug === `ferias-${n}-ano`);
    assert.ok(k, `URL /apostilas/ferias-${n}-ano sumiu`);
    assert.equal(k.titulo, `Apostila de Férias – Preparação para o ${n + 1}º Ano`);
    assert.ok(k.seo && k.seo.titulo.includes(`${n + 1}º Ano`) && k.seo.descricao.length <= 170 && k.seo.altCapa, `ferias-${n}-ano: SEO incompleto`);
    assert.ok(k.ferias && k.ferias.revisa === String(n) && k.ferias.prepara === String(n + 1));
    assert.ok(/^R\$ \d+,\d{2}$/.test(k.preco), `ferias-${n}-ano: preço fora do padrão`);
  }
});

teste("férias: artigos de preparação destacam a apostila certa e a coleção existe", () => {
  for (const n of [2, 3, 4, 5]) {
    const a = ARTIGOS.find((x) => x.slug === `o-que-revisar-nas-ferias-antes-do-${n}-ano`)!;
    assert.equal(a.destaque, `ferias-${n - 1}-ano`);
    assert.ok(a.teste && a.recomendados?.some((r) => !r.startsWith("ferias-")), `${a.slug}: sem recursos gratuitos`);
  }
  assert.equal(ARTIGOS.find((x) => x.slug === "preparar-para-o-proximo-ano")!.destaque, "/apostilas-de-ferias");
  for (const k of KITS.filter((x) => x.ferias)) assert.ok(!k.video || (k.video.src && k.video.poster && /^\d{4}-\d{2}-\d{2}$/.test(k.video.publicado)), `${k.slug}: vídeo incompleto`);
});

teste("ângulos: limites de classificação e pares da volta completa", () => {
  const medidas = [0, 1, 89, 90, 91, 179, 180, 181, 359, 360];
  assert.deepEqual(medidas.map((n) => tipoDeAngulo(n).nome), ["nulo", "agudo", "agudo", "reto", "obtuso", "obtuso", "raso", "reflexo", "reflexo", "completo"]);
  for (const { graus } of PECAS_ANGULOS) {
    assert.ok(PECAS_ANGULOS.some((p) => p.graus === 360 - graus));
  }
});

teste("ângulos: cluster no guia e no sitemap, preço e destino do catálogo", () => {
  const urls = sitemap().map(({ url }) => new URL(url).pathname);
  for (const { slug } of ARTIGOS_ANGULOS) {
    const artigo = ARTIGOS.find((a) => a.slug === slug);
    assert.ok(artigo);
    assert.equal(artigo.relacionados?.length, ARTIGOS_ANGULOS.length - 1);
    assert.equal(urls.filter((url) => url === artigo.caminho).length, 1);
  }
  assert.ok(urls.includes(KIT_ANGULOS) && urls.includes(LAB_ANGULOS));
  const produto = produtoPorSlug("kit-de-angulos");
  assert.equal(produto?.preco, "59,90");
  assert.equal(produto?.shopee, "https://shopee.com.br/product/1933090137/58274897604/");
});

teste("frações: comparam e somam com aritmética inteira", () => {
  assert.equal(comparar([1,2],[2,4]),0);
  assert.equal(comparar([1,2],[3,6]),0);
  assert.equal(comparar([1,3],[2,6]),0);
  assert.equal(comparar([2,3],[4,6]),0);
  assert.equal(comparar([1,2],[1,3]),1);
  assert.equal(comparar([1,3],[1,5]),1);
  assert.equal(comparar([3,4],[5,6]),-1);
  assert.equal(comparar([5,4],[1,1]),1);
  assert.equal(comparar(somar([1,3],[4,6]),[1,1]),0);
  assert.equal(comparar(somar([1,2],[1,4]),[3,4]),0);
  assert.equal(comparar(somar([5,4],[3,4]),[2,1]),0);
});

teste("frações: composição exata, permutações e recusa de sobreposição", () => {
  const solucoes:Peca[][]=[[2,2],[4,4,4,4],[6,6,6,6,6,6],[2,4,4],[3,6,6,6,6],[2,6,6,6],[6,3,3,6]];
  for (const pecas of solucoes) {
    let atual:Peca[]=[];
    for(const peca of pecas) {
      const proximo=encaixar(atual,peca);
      assert.ok(proximo);
      atual=proximo;
    }
    assert.equal(ocupacao(atual),VOLTA);
    assert.equal(encaixar(atual,6),null);
  }
  assert.equal(encaixar([2,3],4),null);
  assert.deepEqual(encaixar([2,4],4),[2,4,4]);
});

teste("frações: representação gráfica de zero, inteiro e além da unidade", () => {
  assert.deepEqual(fatias([0,3]),[[false,false,false]]);
  assert.deepEqual(fatias([4,4]),[[true,true,true,true]]);
  assert.deepEqual(fatias([5,4]),[[true,true,true,true],[true,false,false,false]]);
  assert.equal(fatias([7,6]).flat().filter(Boolean).length,7);
  assert.match(setorVolta(0,1,4),/^M 100 100 L 100 17 A 83 83 0 0 1 183 100 Z$/);
});

teste("frações: seis artigos e recursos disponíveis no sitemap", () => {
  const urls=sitemap().map(({url})=>new URL(url).pathname);
  for(const [slug] of ARTIGOS_FRACOES) {
    const artigo=ARTIGOS.find((a)=>a.slug===slug);
    assert.ok(artigo);
    assert.equal(artigo.relacionados?.length,5);
    assert.equal(urls.filter((u)=>u===artigo.caminho).length,1);
  }
  for(const p of [JOGO_FRACOES,LAB_FRACOES,PDF_FRACOES]) assert.ok(urls.includes(p),p);
  assert.equal(TODOS_MATERIAIS.find(g=>"/apostilas/"+g.slug===PDF_FRACOES)?.arquivo,ARQUIVO_FRACOES);
  assert.equal(produtoPorSlug("jogo-de-fracoes")?.preco,"71,90");
  assert.equal(APOSTILAS.find(a=>a.slug==="pedaco-por-pedaco")?.preco,"R$ 9,90");
});

console.log(falhas ? `\n${falhas} teste(s) falharam.` : "\nTodos os testes passaram.");
process.exit(falhas ? 1 : 0);
