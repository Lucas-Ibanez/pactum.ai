import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("percurso manual preserva as quatro mensagens, teclado, idioma e altura", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#como-funciona");
  const abas = page.getByRole("tablist", { name: "Explore the four steps" });
  const palco = page.locator(".processo-palco");
  const altura = await palco.evaluate((el) => el.getBoundingClientRect().height);
  const titulos = ["Specify", "Monitor", "Route", "Preserve"];
  const eventos = ["E00", "E01", "E05", "E14"];
  await abas.getByRole("tab").first().focus();
  for (let i = 0; i < 4; i++) {
    const aba = abas.getByRole("tab").nth(i);
    await expect(aba).toBeFocused();
    await expect(aba).toHaveAttribute("aria-selected", "true");
    const painel = page.getByRole("tabpanel", { name: titulos[i] });
    await expect(painel).toBeVisible();
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    await expect(painel.getByRole("link")).toHaveAttribute(
      "href",
      `https://pactum-three.vercel.app/?v=2.0&evento=${eventos[i]}`,
    );
    await expect(painel.getByRole("link")).toHaveAttribute("target", "_blank");
    expect(await palco.evaluate((el) => el.getBoundingClientRect().height)).toBe(altura);
    if (i < 3) await page.keyboard.press("ArrowRight");
  }
  await page.keyboard.press("Home");
  await expect(abas.getByRole("tab").first()).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(abas.getByRole("tab").last()).toBeFocused();
  await page.keyboard.press("Home");
  await page.keyboard.press("End");
  await expect(abas.getByRole("tab").last()).toHaveAttribute("aria-selected", "true");
  const axe = await new AxeBuilder({ page }).include(".processo-experiencia").analyze();
  expect(axe.violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual(
    [],
  );
  await page.locator('[data-idioma="pt-BR"]').click();
  await expect(page.getByRole("tab", { name: "Preservar" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.getByRole("tabpanel", { name: "Preservar" })).toBeVisible();
  await page.setViewportSize({ width: 320, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("ponte responde ao scroll e vira composição estática com redução de movimento", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const ponte = page.locator("[data-ponte-evidencias]");
  const folha = ponte.locator("[data-ponte-folha]").first();
  const ler = () => folha.evaluate((el) => getComputedStyle(el).transform);
  await ponte.evaluate((el) =>
    window.scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight),
  );
  const inicio = await ler();
  await ponte.evaluate((el) =>
    window.scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight * 0.2),
  );
  await expect.poll(ler).not.toBe(inicio);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const estatico = await ler();
  await page.evaluate(() => window.scrollTo(0, 0));
  expect(await ler()).toBe(estatico);
  await ponte.scrollIntoViewIfNeeded();
  expect(await ler()).toBe(estatico);
  await expect(ponte).toContainText("Rule draft");
  await expect(page.locator("#problema .peca-cartao")).toHaveCount(4);
});
