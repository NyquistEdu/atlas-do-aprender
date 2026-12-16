import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium, devices } from "playwright";

const destino = resolve(process.env.GERADORES_EVIDENCIAS ?? "evidencias-geradores");
mkdirSync(destino, { recursive: true });
const baseURL = process.env.GERADORES_URL ?? "http://127.0.0.1:3000";
const chrome = process.env.CHROME_EXECUTABLE ?? ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(existsSync);
const browser = await chromium.launch({ executablePath: chrome, args: ["--no-proxy-server", "--disable-dev-shm-usage"] });
const erros = [];
const nomes = ["atividades-de-matematica", "caligrafia", "caca-palavras", "bingo-matematico", "atividades-de-fracoes"];
try {
  for (const mobile of [false, true]) {
    const contexto = await browser.newContext({ ...(mobile ? devices["iPhone 13"] : { viewport: { width: 1440, height: 1050 } }), baseURL, locale: "pt-BR", permissions: ["clipboard-read", "clipboard-write"], acceptDownloads: true });
    await contexto.addInitScript(() => {
      Object.defineProperty(Navigator.prototype, "share", { configurable: true, value: undefined });
      window.print = () => { document.documentElement.dataset.impresso = String(document.querySelectorAll("svg").length); window.dispatchEvent(new Event("afterprint")); };
    });
    const page = await contexto.newPage();
    page.on("pageerror", (e) => erros.push(e.message));
    for (const slug of ["", ...nomes]) {
      const rota = "/geradores" + (slug ? "/" + slug : "");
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
        if (!mobile) {
          const download = page.waitForEvent("download");
          await page.getByRole("button", { name: "Baixar PDF" }).click();
          const arquivo = resolve(destino, slug + ".pdf");
          await (await download).saveAs(arquivo);
          assert.ok(readFileSync(arquivo).includes(Buffer.from("/FontFile2")));
          await page.getByRole("button", { name: "Imprimir", exact: true }).click();
          const impresso = page.frameLocator('iframe[title="Documento de impressão"]').locator("html[data-impresso]");
          await impresso.waitFor({ state: "attached" });
          assert.ok(Number(await impresso.getAttribute("data-impresso")) >= 1);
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
          if (slug === "caligrafia") assert.ok(!compartilhado.includes("#"));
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
      } else assert.equal(await page.locator("#ferramentas + div > a").count(), 5);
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
