import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { chromium, devices } from "playwright";

const baseURL = process.env.LABORATORIOS_URL ?? "http://127.0.0.1:3000";
const destino = process.env.LABORATORIOS_EVIDENCIAS;
const testarAnalytics = process.env.LABORATORIOS_ANALYTICS === "1";
const chrome = process.env.CHROME_EXECUTABLE ?? ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find(existsSync);
const browser = await chromium.launch({ executablePath: chrome, args: ["--disable-dev-shm-usage", "--no-proxy-server"] });
const eventos = [];
const erros = [];
const ROTAS = [
  ["/laboratorios", "central"], ["/laboratorios/multiplicacao", "multiplicacao"],
  ["/laboratorios/relogio-interativo", "relogio"], ["/laboratorios/mercadinho-virtual", "mercadinho"],
  ["/vivas/fracoes", "fracoes"], ["/vivas/angulos", "angulos"],
];

async function contexto(opcoes) {
  const context = await browser.newContext({ baseURL, locale: "pt-BR", permissions: ["clipboard-read", "clipboard-write"], ...opcoes });
  if (testarAnalytics) {
    await context.addInitScript(() => Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false }));
    await context.route("https://atlas-labs-test.invalid/**", async (route) => {
      if (route.request().method() === "POST" && route.request().url().endsWith("/rpc/contar")) {
        eventos.push(route.request().postDataJSON());
      }
      await route.fulfill({ status: 200, contentType: "application/json", body: "null" });
    });
  }
  return context;
}

async function abrir(page, caminho) {
  const resposta = await page.goto(caminho, { waitUntil: "load" });
  assert.ok(resposta?.ok(), caminho);
}

async function encontrar(locator) {
  await locator.first().waitFor({ state: "visible" });
}

async function capturar(context, nome) {
  const page = await context.newPage();
  page.on("pageerror", (e) => erros.push(e.message));
  for (const [caminho, arquivo] of ROTAS) {
    await abrir(page, caminho);
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    assert.equal(overflow, false, `${nome}: ${caminho} tem rolagem lateral`);
    assert.equal(await page.locator("link[rel=canonical]").getAttribute("href"), `https://www.atlasdoaprender.com.br${caminho}`, caminho);
    if (destino) {
      await page.evaluate(async () => {
        const im = Array.from(document.querySelectorAll("main img"));
        im.forEach((img) => img.loading = "eager");
        await Promise.all(im.map((img) => img.decode().catch(() => {})));
      });
      await page.screenshot({ path: resolve(destino, `${arquivo}-${nome}.png`), fullPage: true, animations: "disabled" });
    }
  }
  await page.close();
}

try {
  if (destino) mkdirSync(destino, { recursive: true });
  const desktop = await contexto({ viewport: { width: 1440, height: 1000 }, userAgent: "Mozilla/5.0 Chrome/136.0 Safari/537.36" });
  const mobile = await contexto({ ...devices["Pixel 7"], viewport: { width: 390, height: 844 } });
  await capturar(desktop, "desktop");
  await capturar(mobile, "mobile");
  const page = await desktop.newPage();
  page.on("pageerror", (e) => erros.push(e.message));

  await abrir(page, "/laboratorios");
  assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
  await page.getByRole("link", { name: /Português e Alfabetização/ }).click();
  await encontrar(page.getByRole("status").filter({ hasText: "4 laboratórios encontrados" }));
  const filtros = page.locator("#catalogo");
  await encontrar(filtros.getByRole("link", { name: "Abrir Brincar com as Palavras" }));
  await filtros.getByRole("button", { name: "Limpar filtros" }).click();
  await filtros.getByLabel("Ano escolar").selectOption("3");
  await filtros.getByLabel("Habilidade BNCC").selectOption("EF03MA23");
  await filtros.getByRole("searchbox").fill("relogio");
  await encontrar(filtros.getByRole("link", { name: "Abrir Relógio Interativo" }));
  assert.equal(await filtros.getByRole("link", { name: "Abrir Mercadinho Virtual" }).count(), 0);

  await abrir(page, "/laboratorios/multiplicacao");
  const aumentar = page.getByRole("button", { name: "Aumentar grupos", exact: true });
  await aumentar.focus();
  await page.keyboard.press("Enter");
  await encontrar(page.getByText("4 × 7 = 28", { exact: true }));
  await page.getByRole("button", { name: "Inverter grupos e frutas" }).click();
  await encontrar(page.getByText("7 × 4 = 28", { exact: true }));
  await page.getByRole("button", { name: "Reiniciar", exact: true }).click();
  await encontrar(page.getByText("3 × 7 = 21", { exact: true }));
  await page.getByRole("button", { name: "Explore os padrões" }).click();
  await page.getByLabel("Tabuada do").selectOption("2");
  await encontrar(page.getByText(/Todos os resultados são pares/));

  await page.getByRole("button", { name: "Desafio da tabuada" }).click();
  await page.getByRole("button", { name: "Modo Professor" }).click();
  await page.getByText("Revelar solução", { exact: true }).click();
  const enunciado = page.getByText(/^\d+ × \d+ = \?$/);
  const fatores = (await enunciado.innerText()).match(/\d+/g).map(Number);
  const certo = fatores[0] * fatores[1];
  await encontrar(page.getByText(`${fatores[0]} × ${fatores[1]} = ${certo}.`, { exact: true }));
  await page.getByLabel("Qual é o total?").fill("0");
  await page.getByRole("button", { name: "Conferir", exact: true }).click();
  await encontrar(page.getByText("Resposta registrada. Revele o retorno quando a turma estiver pronta."));
  await page.getByRole("button", { name: "Revelar retorno" }).click();
  await encontrar(page.getByText(/Some \d+ a si mesmo/));
  await page.getByLabel("Qual é o total?").fill(String(certo));
  await page.getByRole("button", { name: "Conferir", exact: true }).click();
  await page.getByRole("button", { name: "Revelar retorno" }).click();
  await page.getByRole("button", { name: "Próximo desafio" }).click();
  await encontrar(page.getByText("Desafio 2 de 5"));
  await page.getByRole("button", { name: "QR Code" }).click();
  await encontrar(page.getByRole("img", { name: /QR Code com o link/ }));
  assert.match(await page.getByRole("link", { name: "WhatsApp" }).getAttribute("href"), /wa\.me\/\?text=/);
  await page.getByRole("button", { name: "Copiar link do desafio" }).click();
  await encontrar(page.getByText("Link copiado."));
  const compartilhado = new URL(await page.evaluate(() => navigator.clipboard.readText()));
  assert.equal(compartilhado.searchParams.get("desafio"), "tabuada.0.0.1");
  await abrir(page, compartilhado.pathname + compartilhado.search + compartilhado.hash);
  await encontrar(page.getByText("Desafio 2 de 5"));
  for (let indice = 1; indice < 5; indice++) {
    const [a, b] = (await enunciado.innerText()).match(/\d+/g).map(Number);
    await page.getByLabel("Qual é o total?").fill(String(a * b));
    await page.getByRole("button", { name: "Conferir", exact: true }).click();
    await page.getByRole("button", { name: indice === 4 ? "Concluir rodada" : "Próximo desafio" }).click();
  }
  await encontrar(page.getByRole("heading", { name: "Rodada concluída!" }));
  await page.getByRole("button", { name: "Nova rodada" }).click();
  await encontrar(page.getByText("Desafio 1 de 5"));
  await page.getByRole("combobox", { name: "Dificuldade" }).selectOption("2");

  await page.getByRole("button", { name: "Tela cheia", exact: true }).click();
  await encontrar(page.getByRole("button", { name: "Sair da tela cheia" }));
  assert.ok(await page.evaluate(() => !!document.fullscreenElement || !!document.querySelector('[aria-modal="true"]')));
  await page.getByRole("button", { name: "Sair da tela cheia" }).click();
  await encontrar(page.getByRole("button", { name: "Tela cheia", exact: true }));
  const produto = page.getByRole("link", { name: /Ver material/ }).first();
  assert.equal(await produto.getAttribute("href"), "/loja/giragenio");
  await produto.click();
  await page.waitForURL("**/loja/giragenio");

  const touch = await mobile.newPage();
  await abrir(touch, "/laboratorios/relogio-interativo");
  const svg = touch.getByRole("img", { name: "Relógio analógico com ponteiros móveis" });
  await svg.scrollIntoViewIfNeeded();
  const caixa = await svg.boundingBox();
  assert.ok(caixa);
  const sessao = await mobile.newCDPSession(touch);
  const cx = Math.round(caixa.x + caixa.width / 2), cy = Math.round(caixa.y + caixa.height / 2);
  const r = Math.round(caixa.width * .30);
  await sessao.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: cx, y: cy - r }] });
  await sessao.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: cx + r, y: cy }] });
  await sessao.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await encontrar(touch.getByText("08:15", { exact: true }));
  await touch.getByRole("button", { name: "Trocar período de 12 h" }).tap();
  await encontrar(touch.getByText("20:15", { exact: true }));
  await touch.getByRole("button", { name: "Quanto tempo passou?" }).tap();
  await touch.getByLabel("Quantos minutos se passaram?").fill("45");
  await touch.getByRole("button", { name: "Conferir", exact: true }).tap();
  await encontrar(touch.getByText("Passaram 45 minutos de 08:00 a 08:45."));

  await abrir(touch, "/laboratorios/mercadinho-virtual");
  await touch.getByRole("button", { name: "Adicionar Banana ao carrinho" }).tap();
  await touch.getByRole("button", { name: "Adicionar Maçã ao carrinho" }).tap();
  await touch.getByRole("button", { name: /Adicionar R\$\s?5,00 ao pagamento/ }).tap();
  await touch.getByRole("button", { name: "Pagar a compra" }).tap();
  await encontrar(touch.getByText(/Seu troco é R\$\s?1,25/));
  await touch.getByRole("button", { name: "Compre com um orçamento" }).tap();
  await touch.getByRole("button", { name: "Adicionar Banana ao carrinho" }).tap();
  await touch.getByRole("button", { name: "Adicionar Maçã ao carrinho" }).tap();
  await touch.getByRole("button", { name: "Conferir a compra" }).tap();
  await encontrar(touch.getByText(/Você escolheu 2 itens/));

  const sitemap = await (await desktop.request.get("/sitemap.xml")).text();
  for (const [rota] of ROTAS) {
    assert.equal(sitemap.split(`https://www.atlasdoaprender.com.br${rota}</loc>`).length, 2, rota);
  }
  for (const [rota] of ROTAS.slice(1, 4)) {
    for (const nome of ["atividades", "plano"]) {
      const resposta = await desktop.request.get(`${rota}/${nome}.pdf`);
      assert.equal(resposta.status(), 200);
      assert.match(resposta.headers()["content-type"], /application\/pdf/);
    }
  }
  assert.equal((await desktop.request.get("/vivas")).status(), 200);
  assert.equal((await desktop.request.get("/laboratorios/inexistente")).status(), 404);
  assert.deepEqual(erros, []);
  if (testarAnalytics) {
    for (const evento of ["visualizacao", "categoria", "inicio", "modalidade", "desafio_inicio", "desafio_fim", "professor", "compartilhar", "produto"]) {
      assert.ok(eventos.some(({ p_evento }) => p_evento === `lab_${evento}`), evento);
    }
    const eventosLab = eventos.filter(({ p_evento }) => p_evento.startsWith("lab_"));
    assert.ok(eventosLab.every((e) => Object.keys(e).sort().join() === "p_detalhe,p_evento,p_origem"));
    console.log(`Analytics: ${eventosLab.length} eventos anônimos verificados na interface HTTP simulada.`);
  }
  console.log("Navegação, teclado, toque, progresso, reinício, projeção, links, PDFs e sitemap verificados.");
  if (destino) console.log(`Capturas desktop e mobile exportadas para ${destino}.`);
} finally {
  await browser.close();
}
