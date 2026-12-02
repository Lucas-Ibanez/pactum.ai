import { expect, test } from "@playwright/test";

test("leitura compacta mantém os argumentos disponíveis por teclado e fontes em outra guia", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const preco = page.locator("#preco");
  const contexto = page.locator("#por-que-2035");
  const paineis = page.locator("#preco details, #por-que-2035 details");
  await expect(paineis).toHaveCount(8);
  expect(
    await paineis.evaluateAll((els) => els.every((el) => !(el as HTMLDetailsElement).open)),
  ).toBe(true);
  await expect(preco.locator(".plano-valor")).toBeVisible();
  await expect(preco.locator(".economia-percentual")).toBeVisible();
  await expect(preco.locator(".preco-ressalva")).toBeVisible();
  await expect(preco.locator(".memoria-tabela")).not.toBeVisible();
  await expect(contexto.locator(".contexto-metrica")).toHaveCount(4);
  for (const metrica of await contexto.locator(".contexto-metrica").all())
    await expect(metrica).toBeVisible();
  await expect(contexto.locator(".contexto-texto").first()).not.toBeVisible();
  await expect(contexto.locator(".janela-resumo-alerta")).toContainText("500 m³");

  const memoria = preco.locator(".memoria-custos");
  await memoria.locator(":scope > summary").focus();
  await page.keyboard.press("Enter");
  await expect(memoria.locator(".memoria-tabela")).toBeVisible();
  const razoes = preco.locator(".razoes-detalhes");
  await razoes.locator(":scope > summary").focus();
  await page.keyboard.press("Space");
  await expect(razoes).toHaveAttribute("open", "");
  await expect(memoria).toHaveAttribute("open", "");
  for (const painel of await paineis.all()) {
    if (!(await painel.evaluate((el) => (el as HTMLDetailsElement).open)))
      await painel.locator(":scope > summary").click();
  }
  await expect(preco.locator(".mercado-linhas")).toBeVisible();
  await expect(contexto.locator(".janela-linhas")).toBeVisible();

  await page.locator('[data-idioma="pt-BR"]').click();
  await expect(memoria.locator("caption")).toContainText("sem desconto");
  await expect(contexto.locator(".contexto-hipotese-rotulo").first()).toHaveText(
    "Hipótese para 2035",
  );
  await page.setViewportSize({ width: 320, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  const fonte = contexto.locator('a[href="https://fas.org/publication/before-breaking-ground/"]');
  await expect(fonte).toHaveAttribute("target", "_blank");
  await expect(fonte).toHaveAttribute("rel", /noopener/);
  await expect(fonte).toHaveAttribute("rel", /noreferrer/);
  await expect(fonte).toHaveAccessibleDescription("Abre em uma nova guia.");
  await context.route("https://fas.org/publication/before-breaking-ground/", async (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<!doctype html><title>Source test</title><main>Source response intercepted locally.</main>",
    }),
  );
  const enderecoOrigem = page.url();
  const novaGuia = page.waitForEvent("popup");
  await fonte.click();
  const fonteAberta = await novaGuia;
  await expect(fonteAberta).toHaveURL("https://fas.org/publication/before-breaking-ground/");
  await expect(fonteAberta).toHaveTitle("Source test");
  expect(await fonteAberta.evaluate(() => window.opener)).toBeNull();
  await expect(page).toHaveURL(enderecoOrigem);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await fonteAberta.close();

  await page.locator(".botao-menu").click();
  const atalho = page.locator('#menu-mobile a[href$="#como-funciona"]');
  await expect(atalho).not.toHaveAttribute("target", "_blank");
  const totalGuias = context.pages().length;
  await atalho.click();
  await expect(page).toHaveURL(/#como-funciona$/);
  expect(context.pages()).toHaveLength(totalGuias);
});
