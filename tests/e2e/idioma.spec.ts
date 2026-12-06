import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { textos as en } from "../../src/textos/landing.en";
import { textos as pt } from "../../src/textos/landing.pt-BR";
import { simularMvp } from "./apoio/mvp";

test("inglês inicia ativo; bandeiras trocam toda a página sem alterar a navegação", async ({
  page,
}) => {
  await simularMvp(page.context());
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
  await expect(page).toHaveTitle("Pactum");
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
  const evento = page.locator("#passo-01-link");
  // O locator prepara o clique com rolagem antes de pointerdown. Capturamos a
  // posição da ativação real para detectar deslocamento causado pela navegação.
  const posicaoAtivacao = await evento.evaluateHandle((el) => {
    const posicao = { y: Number.NaN };
    el.addEventListener(
      "pointerdown",
      () => {
        posicao.y = scrollY;
      },
      { once: true },
    );
    return posicao;
  });
  const enderecoOrigem = page.url();
  const novaGuia = page.waitForEvent("popup");
  await evento.click();
  const caso = await novaGuia;
  await expect(caso).toHaveURL("https://pactum-three.vercel.app/?v=2.0&evento=E00");
  await expect(caso.locator("html")).toHaveAttribute("lang", "en");
  await expect(caso.locator("h1")).toHaveText("Campus Horizonte case");
  expect(await caso.evaluate(() => window.opener)).toBeNull();
  await expect(page).toHaveURL(enderecoOrigem);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("h1")).toHaveText(pt.hero.titulo);
  const scrollOrigem = await posicaoAtivacao.evaluate((posicao) => posicao.y);
  expect(Number.isFinite(scrollOrigem)).toBe(true);
  expect(Math.abs((await page.evaluate(() => scrollY)) - scrollOrigem)).toBeLessThan(2);
  await posicaoAtivacao.dispose();
  await caso.close();
  await ingles.click();
  await expect(page.locator("h1")).toHaveText(en.hero.titulo);
  await page.reload();
  await expect(ingles).toHaveAttribute("aria-pressed", "true");
});
