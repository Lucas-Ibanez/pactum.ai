import { expect, test } from "@playwright/test";

test("política do deploy protege as rotas sem bloquear a aplicação", async ({ page }) => {
  const erros: string[] = [];
  const bloqueios: string[] = [];
  page.on("pageerror", (e) => erros.push(e.message));
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      console.error(`CSP-BLOCK:${event.violatedDirective}`);
    });
  });
  page.on("console", (m) => {
    if (m.text().startsWith("CSP-BLOCK:")) bloqueios.push(m.text());
  });
  for (const rota of [
    "/",
    "/business-model#negocio-memoria",
    "/2035",
    "/bastidores",
    "/demo?evento=E06",
  ]) {
    const response = await page.goto(rota);
    expect(response?.ok()).toBe(true);
    expect(response?.headers()["content-security-policy"]).toContain("script-src 'self'");
    expect(response?.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
    expect(response?.headers()["x-frame-options"]).toBe("DENY");
    expect(response?.headers()["permissions-policy"]).toContain("camera=()");
    expect(response?.headers()["cross-origin-opener-policy"]).toBe("same-origin");
    await expect(page.locator("h1")).toBeVisible();
    await page.locator('[data-idioma="pt-BR"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page).toHaveTitle("Pactum");
  }
  expect(erros).toEqual([]);
  expect(bloqueios).toEqual([]);
});

test("CSP bloqueia código inline e scripts externos inesperados", async ({ page }) => {
  await page.goto("/");
  const violacoes = await page.evaluate(async () => {
    const diretivas: string[] = [];
    document.addEventListener("securitypolicyviolation", (event) =>
      diretivas.push(event.violatedDirective),
    );
    const inline = document.createElement("script");
    inline.textContent = "document.documentElement.dataset.codigoInjetado = 'executado'";
    document.head.append(inline);
    const externo = document.createElement("script");
    externo.src = "https://example.invalid/nao-carregar.js";
    const bloqueado = new Promise<void>((resolve) => {
      externo.onerror = () => resolve();
    });
    document.head.append(externo);
    await bloqueado;
    return { diretivas, executado: document.documentElement.dataset.codigoInjetado };
  });
  expect(violacoes.executado).toBeUndefined();
  expect(violacoes.diretivas.some((d) => d.startsWith("script-src"))).toBe(true);
});
