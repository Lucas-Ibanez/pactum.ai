import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("IA é explicada no produto com validação e aprovação humana, sem criar seção", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#como-funciona");
  await expect(page.locator("[data-secao]")).toHaveCount(9);
  const painel = page.locator("#como-funciona .ia-produto");
  await expect(painel.locator("h3")).toHaveText("AI prepares a draft you can review.");
  await expect(painel.locator(".ia-fluxo h4")).toHaveText([
    "AI proposes",
    "Code checks",
    "The parties approve",
  ]);
  await expect(painel.locator(".ia-produto-limite")).toBeVisible();
  await expect(painel.locator(".ia-produto-limite")).toContainText("calculated by code");
  await expect(painel).not.toContainText(/MVP|Claude|OpenAI|1[.,]35|nine clauses/i);
  const detalhes = painel.locator("details");
  await expect(detalhes).not.toHaveAttribute("open", "");
  await detalhes.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(detalhes).toHaveAttribute("open", "");
  await expect(painel.locator(".ia-campos > li")).toHaveCount(11);
  await expect(painel.locator(".ia-estados dt")).toHaveText(["Found", "Missing", "Ambiguous"]);
  await expect(painel.locator('[data-ia-estado="encontrado"]')).toContainText(
    "question for the reviewer",
  );
  await expect(painel.locator(".ia-proposta")).toBeVisible();
  await expect(painel.locator(".ia-proposta")).toContainText("requires the parties’ approval");
  await expect(painel.locator(".ia-consulta-bloco")).toContainText("planned product capability");
  await expect(painel.locator(".ia-consulta-bloco")).toContainText("what each party may see");
  const axe = await new AxeBuilder({ page }).include(".ia-produto").analyze();
  expect(axe.violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual(
    [],
  );
  await page.locator('[data-idioma="pt-BR"]').click();
  await expect(detalhes).toHaveAttribute("open", "");
  await expect(painel.locator("h3")).toHaveText("A IA prepara uma proposta para revisão.");
  await expect(painel.locator(".ia-estados dt")).toHaveText(["Encontrado", "Ausente", "Ambíguo"]);
  await expect(painel.locator(".ia-consulta-bloco")).toContainText("momento do caso");
  await page.setViewportSize({ width: 320, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
