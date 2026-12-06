import { expect, test } from "@playwright/test";
import { simularMvp } from "./apoio/mvp";

test("as nove seções são legíveis de imediato com redução de movimento", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("[data-secao]")).toHaveCount(9);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect
    .poll(async () =>
      page
        .locator("[data-revelar]")
        .evaluateAll((items) => items.every((item) => getComputedStyle(item).opacity === "1")),
    )
    .toBe(true);
  const quebradas = await page
    .locator('a[href^="#"], a[href^="/#"]')
    .evaluateAll((links) =>
      links
        .map((link) => (link as HTMLAnchorElement).hash)
        .filter((hash) => !document.getElementById(hash.slice(1))),
    );
  expect(quebradas).toEqual([]);
  const ctaPreco = page.locator(".plano-cartao .botao");
  await ctaPreco.focus();
  expect(await ctaPreco.evaluate((el) => getComputedStyle(el).outlineColor)).toBe(
    "rgb(255, 255, 255)",
  );
});

test("ativar redução de movimento revela também o conteúdo ainda fora da tela", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(async () =>
      page
        .locator("[data-revelar]")
        .evaluateAll((items) => items.every((item) => getComputedStyle(item).opacity === "1")),
    )
    .toBe(true);
});

test("menu, âncora e evento do caso preservam a navegação", async ({ page }) => {
  await simularMvp(page.context());
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Main navigation" });
  if (await menu.isVisible()) {
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await menu.click();
    await page.locator("#menu-mobile").getByRole("link", { name: "Pricing", exact: true }).click();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
  } else {
    await page
      .locator(".navegacao-desktop")
      .getByRole("link", { name: "Pricing", exact: true })
      .click();
  }
  await expect(page).toHaveURL(/\/#preco$/);
  await expect(page.locator("#preco-titulo")).toBeInViewport();
  const novaGuia = page.waitForEvent("popup");
  await page.locator("#passo-01-link").click();
  const caso = await novaGuia;
  await expect(caso).toHaveURL("https://pactum-three.vercel.app/?v=2.0&evento=E00");
  await expect(caso.getByRole("heading", { level: 1 })).toHaveText("Campus Horizonte case");
  await expect(page).toHaveURL(/\/#preco$/);
  await caso.close();
});
