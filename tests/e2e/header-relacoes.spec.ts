import { expect, test } from "@playwright/test";

test("header acompanha a rolagem, compacta e mantém o menu utilizável", async ({ page }) => {
  await page.goto("/");
  const header = page.locator(".cabecalho-flutuante");
  await expect(header).toHaveAttribute("data-compacto", "false");
  const inicial = await header.boundingBox();
  await page.evaluate(() => window.scrollTo(0, 1600));
  await expect(header).toHaveAttribute("data-compacto", "true");
  await expect
    .poll(async () => (await header.boundingBox())!.width)
    .toBeLessThan(inicial!.width - 10);
  await expect
    .poll(async () =>
      Math.abs((await header.boundingBox())!.y - (page.viewportSize()!.width < 768 ? 10 : 12)),
    )
    .toBeLessThan(2);
  const rect = await header.boundingBox();
  const largura = page.viewportSize()!.width;
  expect(Math.abs(rect!.x + rect!.width / 2 - largura / 2)).toBeLessThan(2);
  const menu = page.getByRole("button", { name: "Main navigation" });
  await expect(menu).toBeVisible();
  await menu.click();
  await page
    .locator("#menu-mobile")
    .getByRole("link", { name: "How it works", exact: true })
    .click();
  await expect(page).toHaveURL(/\/#como-funciona$/);
  await expect(page.locator("#como-funciona-titulo")).toBeInViewport();
  const titulo = await page.locator("#como-funciona-titulo").boundingBox();
  const topo = await header.boundingBox();
  expect(titulo!.y).toBeGreaterThan(topo!.y + topo!.height);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).toHaveAttribute("data-compacto", "false");
});

test("expandir o header não cria uma segunda linha nem desloca a hero", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const header = page.locator(".cabecalho-flutuante");
  const casca = page.locator(".cabecalho-casca");
  const expandido = (await header.boundingBox())!.height;
  const inicioHero = await page
    .locator("#inicio")
    .evaluate((el) => el.getBoundingClientRect().top + scrollY);
  await page.evaluate(() => scrollTo(0, 800));
  await expect(header).toHaveAttribute("data-compacto", "true");
  await expect
    .poll(async () => Math.abs((await casca.boundingBox())!.height - 70))
    .toBeLessThan(0.2);
  const compacto = (await header.boundingBox())!.height;
  const quadros = await page.evaluate(async () => {
    const cabecalho = document.querySelector(".cabecalho-flutuante")!;
    const casca = document.querySelector(".cabecalho-casca")!;
    const hero = document.querySelector("#inicio")!;
    const amostras: { altura: number; alturaCasca: number; inicioHero: number; excesso: number }[] =
      [];
    scrollTo(0, 0);
    for (let i = 0; i < 44; i++) {
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      amostras.push({
        altura: cabecalho.getBoundingClientRect().height,
        alturaCasca: casca.getBoundingClientRect().height,
        inicioHero: hero.getBoundingClientRect().top + scrollY,
        excesso: document.documentElement.scrollWidth - innerWidth,
      });
    }
    return amostras;
  });
  expect(Math.max(...quadros.map((q) => q.altura))).toBeLessThanOrEqual(
    Math.max(expandido, compacto) + 1,
  );
  expect(quadros.every((q) => Math.abs(q.inicioHero - inicioHero) < 1 && q.excesso <= 0)).toBe(
    true,
  );
  expect(quadros.some((q) => q.alturaCasca > 71 && q.alturaCasca < expandido - 1)).toBe(true);
});

test("duas esteiras usam logos locais, animam sem botão e pausam com interação", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const esteiras = page.locator("[data-esteira]");
  await expect(esteiras).toHaveCount(2);
  await esteiras.first().scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await expect(esteiras.first()).toHaveAttribute("data-executando", "true");
  const trilho = esteiras.first().locator(".esteira-trilho");
  const ler = () => trilho.evaluate((el) => getComputedStyle(el).transform);
  const antes = await ler();
  await expect.poll(ler).not.toBe(antes);
  await esteiras.first().focus();
  await expect(esteiras.first()).toHaveAttribute("data-executando", "false");
  // O último quadro já agendado pode pintar após o evento de foco.
  await expect(async () => {
    const pausado = await ler();
    await page.waitForTimeout(200);
    expect(await ler()).toBe(pausado);
  }).toPass({ timeout: 2000 });
  await expect(page.getByRole("button", { name: /Pause animations/ })).toHaveCount(0);
  const invalidas = () =>
    page
      .locator(".marca-parceira img")
      .evaluateAll((imgs) =>
        imgs
          .filter(
            (img) =>
              !(img as HTMLImageElement).complete || (img as HTMLImageElement).naturalWidth === 0,
          )
          .map((img) => (img as HTMLImageElement).src),
      );
  await expect.poll(invalidas).toEqual([]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator('[data-esteira][data-executando="true"]')).toHaveCount(0);
});
