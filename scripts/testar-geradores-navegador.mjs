import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium, devices } from "playwright";

const destino = resolve(process.env.GERADORES_EVIDENCIAS ?? "evidencias-geradores");
mkdirSync(destino, { recursive: true });
const baseURL = process.env.GERADORES_URL ?? "http://127.0.0.1:3000";
const testarAcesso = process.env.GERADORES_TESTE_ACESSO === "1";
const servidorDeTeste = "https://atlas-geradores-test.invalid";
const chaveSessao = "sb-atlas-geradores-test-auth-token";
const emailDeTeste = "professora@example.test";
const usuarioDeTeste = { id: "7f16a808-f0a8-45f8-bd08-32f787f65134", aud: "authenticated", role: "authenticated",
  email: emailDeTeste, app_metadata: { provider: "email" }, user_metadata: {}, created_at: "2026-12-16T12:00:00Z" };
const chrome = process.env.CHROME_EXECUTABLE ?? ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(existsSync);
const browser = await chromium.launch({ executablePath: chrome, args: ["--no-proxy-server", "--disable-dev-shm-usage"] });
const erros = [];
const nomes = ["atividades-de-matematica", "caligrafia", "caca-palavras", "bingo-matematico", "atividades-de-fracoes", "nome-pontilhado", "tabuada", "cruzadinha", "atividades-de-silabas", "relogio-e-horas", "dinheiro-e-troco", "dezenas-e-unidades", "sudoku-infantil", "jogo-da-memoria", "rotina-e-calendario"];
try {
  for (const mobile of [false, true]) {
    const contexto = await browser.newContext({ ...(mobile ? devices["iPhone 13"] : { viewport: { width: 1440, height: 1050 } }), baseURL, locale: "pt-BR", permissions: ["clipboard-read", "clipboard-write"], acceptDownloads: true });
    if (testarAcesso) await contexto.route(servidorDeTeste + "/**", async (route) => {
      const caminho = new URL(route.request().url()).pathname;
      const headers = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "*" };
      const dados = caminho === "/auth/v1/user" ? usuarioDeTeste : caminho === "/rest/v1/criancas" ? [{ nome: "Criança 1" }] : caminho.startsWith("/rest/v1/") ? [] : {};
      await route.fulfill({ status: 200, headers, json: dados });
    });
    await contexto.addInitScript(() => {
      Object.defineProperty(Navigator.prototype, "share", { configurable: true, value: undefined });
      window.print = () => { document.documentElement.dataset.impresso = String(document.querySelectorAll("svg").length); window.dispatchEvent(new Event("afterprint")); };
    });
    const page = await contexto.newPage();
    page.on("pageerror", (e) => erros.push(e.message));
    for (const slug of ["", ...nomes]) {
      const rota = "/geradores" + (slug ? "/" + slug : "");
      if (testarAcesso && page.url() !== "about:blank") await page.evaluate((chave) => localStorage.removeItem(chave), chaveSessao);
      const response = await page.goto(rota, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200, rota);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://www.atlasdoaprender.com.br" + rota);
      if (slug) {
        await page.getByRole("button", { name: "Baixar PDF" }).waitFor();
        if (slug === "caligrafia" && !mobile) {
          await page.getByLabel("O que praticar").selectOption("texto");
          await page.getByLabel("Texto para a atividade").fill("Ana, Mariana, João, Educação, Açúcar, Coração, Pão.\nO cachorro brinca no jardim.");
        }
        await page.getByRole("button", { name: "Gerar atividade", exact: true }).click();
        await page.getByRole("status").getByText(/Atividade pronta/).waitFor({ timeout: 16000 });
        const imprimir = page.getByRole("button", { name: "Imprimir", exact: true });
        const baixar = page.getByRole("button", { name: "Baixar PDF", exact: true });
        const impresso = page.frameLocator('iframe[title="Documento de impressão"]').locator("html[data-impresso]");
        const fechar = page.getByRole("button", { name: "Fechar", exact: true });
        let iniciouDownload = false;
        const marcarDownload = () => { iniciouDownload = true; };
        page.on("download", marcarDownload);
        await imprimir.click();
        await page.getByRole("dialog", { name: "Imprima sua atividade grátis" }).waitFor();
        assert.equal(await impresso.count(), 0);
        await fechar.click();
        await baixar.click();
        const acesso = page.getByRole("dialog", { name: "Baixe seu PDF grátis" });
        await acesso.waitFor();
        assert.equal(iniciouDownload, false);
        if (slug === "caligrafia") await acesso.screenshot({ path: resolve(destino, mobile ? "cadastro-mobile.png" : "cadastro-desktop.png"), animations: "disabled" });
        if (testarAcesso && !mobile) {
          const seedPedida = await page.locator("code").first().innerText();
          await acesso.getByLabel("Seu e-mail").fill(emailDeTeste);
          const pedidoDeEmail = page.waitForRequest((req) => req.url().startsWith(servidorDeTeste + "/auth/v1/otp") && req.method() === "POST");
          await acesso.getByRole("button", { name: "Enviar link de acesso" }).click();
          const pedido = await pedidoDeEmail;
          assert.equal(pedido.postDataJSON().email, emailDeTeste);
          assert.equal(new URL(pedido.url()).searchParams.get("redirect_to"), new URL(rota, baseURL).href);
          await acesso.getByText("Confira seu e-mail").waitFor();
          assert.equal(iniciouDownload, false);
          await page.evaluate(({ chave, user }) => {
            localStorage.setItem(chave, JSON.stringify({
              user, access_token: "token-de-teste", refresh_token: "renovacao-de-teste",
              expires_at: Math.floor(Date.now() / 1000) + 3600,
            }));
          }, { chave: chaveSessao, user: usuarioDeTeste });
          const download = page.waitForEvent("download");
          await page.reload();
          const arquivo = resolve(destino, slug + ".pdf");
          await (await download).saveAs(arquivo);
          assert.ok(readFileSync(arquivo).includes(Buffer.from("/FontFile2")));
          assert.equal(await page.locator("code").first().innerText(), seedPedida);
          assert.equal(await page.evaluate(() => Object.keys(sessionStorage).some((k) => k.startsWith("atlas-gerador-pdf/"))), false);
          if (slug === "caligrafia") assert.match(await page.getByLabel("Texto para a atividade").inputValue(), /Educação, Açúcar/);
          await imprimir.click();
          await impresso.waitFor({ state: "attached" });
          assert.ok(Number(await impresso.getAttribute("data-impresso")) >= 1);
        } else await fechar.click();
        page.off("download", marcarDownload);
        if (!mobile) {
          await page.getByRole("region", { name: "Prévia da atividade" }).screenshot({ path: resolve(destino, slug + "-previa.png"), animations: "disabled" });
          if (slug === "bingo-matematico") {
            await page.getByRole("button", { name: "Sortear", exact: true }).click();
            await page.getByRole("button", { name: "Revelar resposta" }).click();
            await page.getByText(/Resultado \d+/).waitFor();
            await page.getByRole("button", { name: "Reiniciar" }).click();
            await page.getByText("Pronto para começar").waitFor();
          }
          await page.getByRole("button", { name: "Compartilhar" }).click();
          await page.getByRole("status").getByText(/Link da versão|Link do gerador|Copie este link/).waitFor();
          const manual = page.getByRole("textbox", { name: "Link para compartilhar" });
          const compartilhado = await manual.count() ? await manual.inputValue() : await page.evaluate(() => navigator.clipboard.readText());
          assert.ok(compartilhado.includes(rota));
          if (slug === "caligrafia" || slug === "nome-pontilhado") assert.ok(!compartilhado.includes("#"));
          else {
            assert.ok(compartilhado.includes("#atividade="));
            const paginaCompartilhada = await contexto.newPage();
            await paginaCompartilhada.goto(compartilhado);
            await paginaCompartilhada.getByRole("button", { name: "Baixar PDF" }).waitFor();
            assert.equal(await paginaCompartilhada.locator("code").first().innerText(), await page.locator("code").first().innerText());
            await paginaCompartilhada.close();
          }
          const seedAnterior = await page.locator("code").first().innerText();
          await page.getByRole("button", { name: "Gerar outra versão" }).click();
          await page.waitForFunction((seed) => document.querySelector("code")?.textContent !== seed, seedAnterior);
        }
      } else assert.equal(await page.locator("#ferramentas + div > a").count(), nomes.length);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), rota + " excede a largura da tela");
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: resolve(destino, (slug || "central") + (mobile ? "-mobile.png" : "-desktop.png")), fullPage: true, animations: "disabled" });
      console.log(rota, mobile ? "mobile" : "desktop", "OK");
    }
    if (!mobile) for (const rota of ["/laboratorios", "/laboratorios/multiplicacao", "/vivas/fracoes", "/trilhas/portugues/1-ano", "/apostilas/juntar-e-tirar", "/loja/giragenio", "/loja/domino-matematico", "/duvidas/como-ensinar-letra-cursiva"]) {
      assert.equal((await page.goto(rota)).status(), 200, rota);
    }
    if (!mobile) assert.equal((await contexto.request.get("/trilhas", { maxRedirects: 0 })).status(), 308);
    await contexto.close();
  }
  assert.deepEqual(erros, []);
} finally {
  await browser.close();
}
