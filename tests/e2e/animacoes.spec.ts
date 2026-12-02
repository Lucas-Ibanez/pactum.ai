import { expect, test } from "@playwright/test";

test("campus mantém movimento sob ponteiro/foco e para fora da viewport", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const campus = page.locator('[data-cena="campus"]');
  await campus.scrollIntoViewIfNeeded();
  await expect(campus).toHaveAttribute("data-cena-ativa", "true");
  const pacote = campus.locator("[data-pacote]").first();
  const ler = () => pacote.evaluate((el) => getComputedStyle(el).transform);
  const primeiro = await ler();
  await expect.poll(ler).not.toBe(primeiro);
  expect(await page.locator('[data-cena-ativa="true"]').count()).toBe(1);
  await expect(page.getByRole("button", { name: "Pause animations" })).toHaveCount(0);
  await campus.hover();
  await expect(campus).toHaveAttribute("data-cena-ativa", "true");
  const sobPonteiro = await ler();
  await expect.poll(ler).not.toBe(sobPonteiro);
  await campus.focus();
  await expect(campus).toHaveAttribute("data-cena-ativa", "true");
  const sobFoco = await ler();
  await expect.poll(ler).not.toBe(sobFoco);
  await campus.evaluate((el) => (el as HTMLElement).blur());
  await page.mouse.move(0, 0);

  const evidencias = page.locator('[data-cena="evidencias"]');
  await evidencias.scrollIntoViewIfNeeded();
  await expect(evidencias).toHaveAttribute("data-cena-ativa", "true");
  await expect(campus).toHaveAttribute("data-cena-ativa", "false");
  expect(await page.locator('[data-cena-ativa="true"]').count()).toBe(1);
  await page.locator("#fechamento").scrollIntoViewIfNeeded();
  const analista = page.locator(".analista-convite");
  await analista.scrollIntoViewIfNeeded();
  await expect(analista).toHaveAttribute("data-analista-ativa", "true");
  await expect(page.locator('[data-cena-ativa="true"]')).toHaveCount(0);
  const retrato = analista.locator("img");
  await expect(retrato).toHaveAccessibleName(/Laura Narume.*fictional character/);
  await expect
    .poll(() => retrato.evaluate((img) => (img as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  const posicao = () => retrato.evaluate((img) => getComputedStyle(img).transform);
  const inicio = await posicao();
  await expect.poll(posicao).not.toBe(inicio);
  await page.locator("#preco").scrollIntoViewIfNeeded();
  await expect(analista).toHaveAttribute("data-analista-ativa", "false");
  await expect(async () => {
    const parada = await posicao();
    await page.waitForTimeout(150);
    expect(await posicao()).toBe(parada);
  }).toPass({ timeout: 2000 });
});

test("cenas ficam estáticas com redução de movimento, inclusive ao mudar a preferência", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("[data-cena]")).toHaveCount(4);
  await expect(page.locator('[data-cena-ativa="true"]')).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Pause animations" })).toHaveCount(0);
  const campus = page.locator('[data-cena="campus"]');
  await campus.scrollIntoViewIfNeeded();
  const pacote = campus.locator("[data-pacote]").first();
  const antes = await pacote.evaluate((el) => getComputedStyle(el).transform);
  await page.waitForTimeout(250);
  expect(await pacote.evaluate((el) => getComputedStyle(el).transform)).toBe(antes);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(campus).toHaveAttribute("data-cena-ativa", "true");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(campus).toHaveAttribute("data-cena-ativa", "false");
  await expect(page.locator("[data-conexao]")).toHaveCount(8);
  const analista = page.locator(".analista-convite");
  await analista.scrollIntoViewIfNeeded();
  await expect(analista).toHaveAttribute("data-analista-ativa", "false");
  const transformacao = await analista
    .locator("img")
    .evaluate((img) => getComputedStyle(img).transform);
  await page.waitForTimeout(150);
  expect(await analista.locator("img").evaluate((img) => getComputedStyle(img).transform)).toBe(
    transformacao,
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(analista).toHaveAttribute("data-analista-ativa", "true");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(analista).toHaveAttribute("data-analista-ativa", "false");
});
