import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { reportagem as en } from "../../src/textos/reportagem.en";
import { reportagem as pt } from "../../src/textos/reportagem.pt-BR";

test("reportagem apresenta texto integral, referência editorial e contexto fictício em EN/PT", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/2035#reportagem-primeira-operacao");
  await expect(page).toHaveTitle("Pactum");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(en.titulo);
  await expect(page.locator(".reportagem-aviso")).toContainText("not published by Folha");
  await expect(page.locator(".reportagem-corpo .reportagem-prosa p")).toHaveCount(32);
  await expect(page.locator(".reportagem-capitulo")).toHaveCount(6);
  await expect(page.locator(".reportagem-tabela table")).toHaveCount(2);
  const capa = page.locator(".reportagem-capa img");
  await expect(capa).toHaveCount(1);
  await capa.scrollIntoViewIfNeeded();
  await expect(capa).toHaveJSProperty("complete", true);
  expect(await capa.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(capa).toHaveAttribute("alt", /Lucas Ibanez/);
  const real = page.locator(".reportagem-relacionadas a");
  await expect(real).toHaveCount(1);
  await expect(real).toHaveAttribute("target", "_blank");
  await expect(real).toHaveAttribute("rel", "noopener noreferrer");
  await expect(real).toHaveAttribute("href", /em-sp/);
  await expect(page.locator(".reportagem-nota")).toContainText("not published by Folha");
  await page.locator('[data-idioma="pt-BR"]').click();
  await expect(page.locator("h1")).toHaveText(pt.titulo);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator(".reportagem-nota")).toContainText(/não foi publicada pela Folha/i);
  await page.setViewportSize({ width: 320, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const axe = await new AxeBuilder({ page }).include(".reportagem-pagina").analyze();
  expect(
    axe.violations
      .filter((v) => v.impact === "serious" || v.impact === "critical")
      .map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
  ).toEqual([]);
});

test("chamada 07 abre a matéria na mesma guia e o retorno mantém idioma", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator('[data-idioma="pt-BR"]').click();
  const link = page.locator("#noticia .noticia-link");
  const imagem = page.locator("#noticia .noticia-foto");
  await imagem.scrollIntoViewIfNeeded();
  await expect(imagem).toHaveJSProperty("complete", true);
  expect(await imagem.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(link).toHaveAttribute("target", "_self");
  await expect(page.locator("#noticia")).toContainText("não publicada pela Folha");
  const paginas = context.pages().length;
  await link.click();
  await expect(page).toHaveURL(/\/2035$/);
  await expect(page.locator("h1")).toHaveText(pt.titulo);
  expect(context.pages()).toHaveLength(paginas);
  await page.locator(".reportagem-voltar").click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
});
