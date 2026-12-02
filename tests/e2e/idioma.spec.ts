import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { textos as en } from "../../src/textos/landing.en";
import { textos as pt } from "../../src/textos/landing.pt-BR";

test("inglês inicia ativo; bandeiras trocam toda a página sem alterar a navegação", async ({
  page,
}) => {
  await page.goto("/");
  const ingles = page.getByRole("button", { name: "English", exact: true });
  const portugues = page.getByRole("button", { name: "Português (Brasil)", exact: true });
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(ingles).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("h1")).toHaveText(en.hero.titulo);
  await expect(page.locator("#limites-titulo")).toHaveText(en.limites.titulo);
  await expect(page.locator('[data-cena="campus"] svg').first()).toHaveAccessibleName(
    new RegExp(en.animacoes.campus.titulo),
  );
  await expect(page.locator(".seletor-idioma")).toHaveText("Language");

  await portugues.click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(portugues).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("h1")).toHaveText(pt.hero.titulo);
  await expect(page.locator("#limites-titulo")).toHaveText(pt.limites.titulo);
  await expect(page).toHaveTitle(new RegExp(pt.hero.titulo));
  await page.locator("#preco").scrollIntoViewIfNeeded();
  await ingles.click();
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(500);
  await expect(page.locator("#preco-titulo")).toHaveText(en.preco.titulo);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  const resultado = await new AxeBuilder({ page }).include(".cabecalho-flutuante").analyze();
  expect(
    resultado.violations.filter((v) => v.impact === "serious" || v.impact === "critical"),
  ).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await portugues.click();
  await page.locator("#passo-01-link").click();
  await expect(page).toHaveURL(/\/demo\?evento=E00$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("h1")).toHaveText("Caso Campus Horizonte");
  await ingles.click();
  await expect(page.locator("h1")).toHaveText("Campus Horizonte case");
  await page.reload();
  await expect(ingles).toHaveAttribute("aria-pressed", "true");
});
