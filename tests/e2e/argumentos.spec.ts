import { expect, test } from "@playwright/test";

test("evidências, conta aberta e figura sintética permanecem claras em EN/PT", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const preco = page.locator("#preco");
  const contexto = page.locator("#por-que-2035");
  const detalhes = preco.locator(".memoria-custos");
  await detalhes.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(detalhes).toHaveAttribute("open", "");
  await expect(detalhes.locator("tbody tr").last()).toHaveText(/750\s*570/);
  await expect(detalhes.locator("tbody tr").first()).toHaveText(/230/);
  await expect(preco.locator(".economia-percentual")).toContainText("24%");
  await expect(preco.locator(".preco-ressalva")).toContainText("130,000");
  await expect(contexto.locator(".contexto-item")).toHaveCount(4);
  for (const resumo of await contexto.locator(".contexto-item > summary").all()) {
    await resumo.click();
  }
  await contexto.locator(".janela-cenario > summary").click();
  await preco.locator(".razoes-detalhes > summary").click();
  await preco.locator(".escala-detalhes > summary").click();
  await expect(contexto.locator(".contexto-item .fonte-evidencia")).toHaveCount(4);
  await expect(contexto.locator(".contexto-hipotese-rotulo").first()).toHaveText("2035 hypothesis");
  await expect(contexto.locator(".janela-resumo .selo")).toContainText("synthetic data");
  await expect(contexto.locator('[data-janela="alerta"] .janela-estado')).toContainText("500 m³");
  await expect(contexto.locator(".janela-orcamento")).toHaveAttribute("style", /87\.5%/);

  const fontes = await page
    .locator(".fonte-evidencia")
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
  expect(fontes.every((href) => href.startsWith("https://"))).toBe(true);
  expect(new Set(fontes.map((href) => new URL(href).hostname))).toEqual(
    new Set(["fas.org", "www.cityoflancasterpa.gov", "energy.ec.europa.eu", "esd.ny.gov"]),
  );
  await page.locator('[data-idioma="pt-BR"]').click();
  await expect(detalhes.locator("caption")).toContainText("sem desconto");
  await expect(contexto.locator(".contexto-hipotese-rotulo").first()).toHaveText(
    "Hipótese para 2035",
  );
  await expect(contexto.locator(".janela-resumo .selo")).toContainText("dados sintéticos");
  await expect(contexto.locator(".janela-legenda")).toContainText("própria escala");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
