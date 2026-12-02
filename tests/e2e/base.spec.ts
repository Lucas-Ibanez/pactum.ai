import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("rotas diretas, recursos locais e acessibilidade da base", async ({ page, baseURL }) => {
  const falhas: string[] = [];
  const externas: string[] = [];
  page.on("pageerror", (error) => falhas.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) falhas.push(`${response.status()} ${response.url()}`);
  });
  page.on("request", (request) => {
    if (
      request.url().startsWith("http") &&
      new URL(request.url()).origin !== new URL(baseURL!).origin
    )
      externas.push(request.url());
  });
  for (const rota of ["/", "/demo?evento=E06", "/2035", "/bastidores#fontes", "/inexistente"]) {
    await page.goto(rota);
    await expect(page.locator("h1")).toBeVisible();
    await expect(
      page.getByText("Empresa fictícia · Case Norte Compass 2026 · Lucas Ibanez", { exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    if (rota === "/") {
      for (const secao of await page.locator("[data-secao]").all()) {
        await secao.scrollIntoViewIfNeeded();
        await page.waitForTimeout(800);
      }
      const invisiveis = await page
        .locator("[data-revelar]")
        .evaluateAll(
          (items) => items.filter((item) => getComputedStyle(item).opacity !== "1").length,
        );
      expect(invisiveis).toBe(0);
      const medidoresVazios = await page
        .locator("[data-medidor-preenchimento]")
        .evaluateAll(
          (items) =>
            items.filter(
              (item) =>
                item.getBoundingClientRect().width < (item as HTMLElement).offsetWidth * 0.99,
            ).length,
        );
      expect(medidoresVazios).toBe(0);
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    const resultado = await new AxeBuilder({ page }).analyze();
    expect(
      resultado.violations.filter((v) => v.impact === "serious" || v.impact === "critical"),
    ).toEqual([]);
  }
  await page.goto("/");
  const marca = await page
    .getByRole("link", { name: "Página inicial", exact: true })
    .first()
    .boundingBox();
  expect(marca?.height).toBeGreaterThanOrEqual(44);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await expect(
    page.getByRole("link", { name: "Explorar o caso Campus Horizonte" }).first(),
  ).toBeVisible();
  expect(falhas).toEqual([]);
  expect(externas).toEqual([]);
});
