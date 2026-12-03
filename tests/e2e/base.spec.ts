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
    await expect(page).toHaveTitle("Pactum");
    await expect(
      page.getByText("Fictional company · Norte Compass Case 2026 · Lucas Ibanez", { exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    if (rota === "/") {
      await expect(page.locator("[data-revelar]").first()).toHaveCSS("opacity", "1");
      // Percorre também o miolo das seções maiores que a viewport.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.6) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 120));
        }
      });
      await expect
        .poll(() =>
          page
            .locator("[data-revelar]")
            .evaluateAll(
              (items) => items.filter((item) => getComputedStyle(item).opacity !== "1").length,
            ),
        )
        .toBe(0);
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    if (rota === "/2035") {
      // Medir contraste no estado final, após a entrada do cabeçalho editorial.
      await expect(page.locator(".reportagem-abertura [data-revelar]")).toHaveCSS("opacity", "1");
    }
    const resultado = await new AxeBuilder({ page }).analyze();
    expect(
      resultado.violations.filter((v) => v.impact === "serious" || v.impact === "critical"),
    ).toEqual([]);
  }
  await page.goto("/");
  const marca = await page
    .getByRole("link", { name: "Home page", exact: true })
    .first()
    .boundingBox();
  expect(marca?.height).toBeGreaterThanOrEqual(44);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await expect(
    page.getByRole("link", { name: "Explore the Campus Horizonte case" }).first(),
  ).toBeVisible();
  expect(falhas).toEqual([]);
  expect(externas).toEqual([]);
});
