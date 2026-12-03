import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("estudo completo: cenários, fontes, teclado, idioma e redução de movimento", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const erros: string[] = [];
  page.on("pageerror", (e) => erros.push(e.message));
  await page.goto("/business-model#negocio-mercado");
  await expect(page.locator("h1")).toHaveText("The business behind the commitments.");
  await expect(page).toHaveTitle(/Business model & market study/);
  await expect(page.locator("[data-negocio-capitulo]")).toHaveCount(13);
  await expect(page.locator(".negocio-texto table")).toHaveCount(17);
  await expect(page.locator(".negocio-texto a")).toHaveCount(125);
  await expect(page.locator(".negocio-cenario-resultado")).toContainText("40.64");
  const alto = page
    .locator(".negocio-segmentos")
    .getByRole("button", { name: "High", exact: true });
  await alto.focus();
  await page.keyboard.press("Enter");
  await expect(alto).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".negocio-cenario-resultado")).toContainText("170.11");
  await page
    .locator(".negocio-segmentos")
    .getByRole("button", { name: "Low", exact: true })
    .click();
  await expect(page.locator(".negocio-cenario-resultado")).toContainText("7.92");
  await page.getByRole("button", { name: "Expand the full analysis", exact: true }).click();
  await expect(page.locator(".negocio-capitulo details[open]")).toHaveCount(13);
  await expect(page.locator("#negocio-riscos table")).toBeVisible();
  const fonte = page.locator("#negocio-benchmarks .negocio-texto a").first();
  await expect(fonte).toHaveAttribute("target", "_blank");
  await expect(fonte).toHaveAttribute("rel", "noopener noreferrer");
  await expect(fonte).toHaveAttribute("aria-describedby", /aviso-nova-guia/);
  await page.locator('[data-idioma="pt-BR"]').click();
  await expect(page.locator("h1")).toHaveText("O negócio por trás dos compromissos.");
  await expect(page.locator(".negocio-capitulo details[open]")).toHaveCount(13);
  await expect(page.locator(".negocio-cenario-resultado")).toContainText("7,92");
  await page.setViewportSize({ width: 320, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const axe = await new AxeBuilder({ page }).include(".negocio-pagina").analyze();
  expect(
    axe.violations
      .filter((v) => v.impact === "serious" || v.impact === "critical")
      .map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
  ).toEqual([]);
  await page.getByRole("button", { name: "Recolher detalhes", exact: true }).click();
  await expect(page.locator(".negocio-capitulo details[open]")).toHaveCount(0);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(erros).toEqual([]);
});

test("acessos e retornos do estudo usam a mesma guia preservando o idioma", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const seletor of [".hero-acoes", ".preco-estudo"]) {
    if (seletor === ".preco-estudo") await page.locator('[data-idioma="pt-BR"]').click();
    const idioma = seletor === ".preco-estudo" ? "pt-BR" : "en";
    const link = page.locator(seletor).locator('a[href="/business-model"]');
    await expect(link).toHaveAttribute("target", "_self");
    await expect(link).not.toHaveAttribute("aria-describedby", /aviso-nova-guia/);
    const guias = context.pages().length;
    await link.click();
    await expect(page).toHaveURL(/\/business-model$/);
    await expect(page.locator("html")).toHaveAttribute("lang", idioma);
    await expect(page.locator("h1")).toHaveText(
      idioma === "en"
        ? "The business behind the commitments."
        : "O negócio por trás dos compromissos.",
    );
    expect(context.pages()).toHaveLength(guias);
    const retorno = page.locator(
      seletor === ".hero-acoes" ? ".negocio-voltar" : ".marca-cabecalho a",
    );
    await expect(retorno).toHaveAttribute("target", "_self");
    await expect(retorno).not.toHaveAttribute("aria-describedby", /aviso-nova-guia/);
    await retorno.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("html")).toHaveAttribute("lang", idioma);
    expect(context.pages()).toHaveLength(guias);
  }
  await expect(page).toHaveURL(/\/$/);
});
