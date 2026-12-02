import { expect, test } from "@playwright/test";

test("superfícies e visuais acompanham a rolagem sem modificar a hero", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("#inicio [data-plano-secao]")).toHaveCount(0);
  await expect(page.locator("[data-plano-secao]")).toHaveCount(8);
  await expect(page.locator("[data-conexao]")).toHaveCount(8);
  const visual = page.locator(".limites-diagrama");
  const ler = () => visual.evaluate((el) => getComputedStyle(el).transform);
  const antes = await ler();
  await visual.scrollIntoViewIfNeeded();
  await expect.poll(ler).not.toBe(antes);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(async () => visual.evaluate((el) => getComputedStyle(el).transform))
    .toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
  await expect
    .poll(async () =>
      page.locator("[data-plano-secao], [data-traco-preenchimento]").evaluateAll((els) =>
        els.every((el) => {
          const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
          return Math.abs(m.a - 1) < 0.001 && Math.abs(m.d - 1) < 0.001 && Math.abs(m.f) < 0.001;
        }),
      ),
    )
    .toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
