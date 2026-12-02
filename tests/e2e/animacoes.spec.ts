import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("cenas animam, pausam globalmente e param fora da viewport", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const campus = page.locator('[data-cena="campus"]');
  await campus.scrollIntoViewIfNeeded();
  await expect(campus).toHaveAttribute("data-cena-ativa", "true");
  const pacote = campus.locator("[data-pacote]").first();
  const ler = () => pacote.evaluate((el) => getComputedStyle(el).transform);
  const primeiro = await ler();
  await expect.poll(ler).not.toBe(primeiro);
  expect(await page.locator('[data-cena-ativa="true"]').count()).toBe(1);
  await page.getByRole("button", { name: "Pausar animações" }).hover();
  const contrasteHover = await new AxeBuilder({ page })
    .include(".campus-figura .controle-cenas")
    .withRules(["color-contrast"])
    .analyze();
  expect(contrasteHover.violations).toEqual([]);
  const controle = await page.getByRole("button", { name: "Pausar animações" }).boundingBox();
  const legenda = await page.locator(".campus-figura figcaption").boundingBox();
  expect(controle!.y + controle!.height).toBeLessThanOrEqual(legenda!.y);

  await page.getByRole("button", { name: "Pausar animações" }).click();
  await expect(campus).toHaveAttribute("data-cena-ativa", "false");
  const pausado = await ler();
  await page.waitForTimeout(250);
  expect(await ler()).toBe(pausado);
  await page.getByRole("button", { name: "Retomar animações" }).click();
  await expect.poll(ler).not.toBe(pausado);

  const evidencias = page.locator('[data-cena="evidencias"]');
  await evidencias.scrollIntoViewIfNeeded();
  await expect(evidencias).toHaveAttribute("data-cena-ativa", "true");
  await expect(campus).toHaveAttribute("data-cena-ativa", "false");
  expect(await page.locator('[data-cena-ativa="true"]').count()).toBe(1);
  await page.locator("#fechamento").scrollIntoViewIfNeeded();
  await expect(page.locator('[data-cena-ativa="true"]')).toHaveCount(0);
});

test("cenas ficam estáticas com redução de movimento, inclusive ao mudar a preferência", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("[data-cena]")).toHaveCount(4);
  await expect(page.locator('[data-cena-ativa="true"]')).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Pausar animações" })).toHaveCount(0);
  const campus = page.locator('[data-cena="campus"]');
  await campus.scrollIntoViewIfNeeded();
  const pacote = campus.locator("[data-pacote]").first();
  const antes = await pacote.evaluate((el) => getComputedStyle(el).transform);
  await page.waitForTimeout(250);
  expect(await pacote.evaluate((el) => getComputedStyle(el).transform)).toBe(antes);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(campus).toHaveAttribute("data-cena-ativa", "true");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(campus).toHaveAttribute("data-cena-ativa", "false");
  await expect(page.locator("[data-conexao]")).toHaveCount(8);
});
