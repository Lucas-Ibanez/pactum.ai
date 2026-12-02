// Captura a landing em desktop e celular, com e sem redução de movimento.
// Uso: node .agents/skills/visual-review/scripts/capturar.mjs [url] [pasta-saida] [en|pt-BR]
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:4173/";
const carimbo = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
const saida = process.argv[3] ?? `design/capturas/${carimbo}`;
const idioma = process.argv[4] ?? "en";
if (!["en", "pt-BR"].includes(idioma)) throw new Error("Idioma inválido: use en ou pt-BR.");

const telas = [
  { nome: "desktop", width: 1440, height: 900 },
  { nome: "mobile", width: 390, height: 844 },
];
const modos = [
  { nome: "movimento", reducedMotion: "no-preference" },
  { nome: "reduzido", reducedMotion: "reduce" },
];

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

await mkdir(saida, { recursive: true });
const navegador = await chromium.launch();

try {
  for (const tela of telas) {
    for (const modo of modos) {
      const contexto = await navegador.newContext({
        viewport: { width: tela.width, height: tela.height },
        reducedMotion: modo.reducedMotion,
        deviceScaleFactor: 1,
      });
      const pagina = await contexto.newPage();
      await pagina.goto(base, { waitUntil: "networkidle" });
      if (idioma === "pt-BR") await pagina.locator('[data-idioma="pt-BR"]').click();

      // Rola devagar para disparar as entradas ao rolar.
      await pagina.evaluate(async () => {
        const passo = 400;
        for (let y = 0; y < document.body.scrollHeight; y += passo) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
      });
      await esperar(900);

      const prefixo = `${saida}/${tela.nome}-${modo.nome}`;
      await pagina.screenshot({ path: `${prefixo}-pagina.png`, fullPage: true });

      const secoes = await pagina.$$("[data-secao]");
      for (const secao of secoes) {
        const id = await secao.getAttribute("data-secao");
        await secao.scrollIntoViewIfNeeded();
        await esperar(modo.nome === "movimento" ? 700 : 100);
        await secao.screenshot({ path: `${prefixo}-${id}.png` });
      }
      console.log(`${tela.nome}/${modo.nome}: página + ${secoes.length} seções`);
      await contexto.close();
    }
  }
} finally {
  await navegador.close();
}
console.log(`Capturas em ${saida}`);
