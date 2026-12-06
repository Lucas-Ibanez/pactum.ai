import { expect, test } from "@playwright/test";
import { simularMvp } from "./apoio/mvp";

const inicio = "https://pactum-three.vercel.app/";

test("todos os acessos ao MVP abrem o destino correto em nova aba em EN/PT", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await simularMvp(context);
  await page.goto("/");
  for (const idioma of ["en", "pt-BR"]) {
    await page.locator(`[data-idioma="${idioma}"]`).click();
    await expect(page.locator('a[href^="/demo"]')).toHaveCount(0);
    // Inclui os quatro painéis, inclusive os fechados, e as três chamadas gerais.
    await expect(page.locator(`a[href^="${inicio}"]`)).toHaveCount(8);
    const acessos = [
      [".cabecalho-cta", inicio],
      [".hero-acoes .botao:first-child", inicio],
      [".plano-cartao .botao", `${inicio}?v=2.0&tela=conta`],
      [".fechamento .botao", inicio],
    ];
    for (let i = 0; i < 4; i++) {
      await page.locator('.processo-abas [role="tab"]').nth(i).click();
      const link = page.getByRole("tabpanel").getByRole("link");
      const evento = ["E00", "E01", "E05", "E14"][i];
      await expect(link).toHaveAttribute("href", `${inicio}?v=2.0&evento=${evento}`);
      await abrir(link);
    }
    for (const [seletor, url] of acessos) {
      const link = page.locator(seletor);
      await expect(link).toHaveAttribute("href", url);
      // No celular o acesso do cabeçalho fica dentro do menu, exercitado abaixo.
      if (seletor === ".cabecalho-cta" && !(await link.isVisible())) continue;
      await abrir(link);
    }
    // A chamada no menu deve obedecer ao mesmo contrato do cabeçalho.
    await page.evaluate(() => window.scrollTo(0, 1600));
    const menu = page.locator(".botao-menu");
    await expect(menu).toBeVisible();
    await menu.click();
    const linkMenu = page.locator(`#menu-mobile a[href="${inicio}"]`);
    await abrir(linkMenu);
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(
      page.locator('.rodape-links a[href="https://github.com/Lucas-Ibanez/pactum"]'),
    ).toHaveCount(1);
    await expect(page.locator(".faixa-destaque")).toHaveAttribute("target", "_self");

    async function abrir(link: import("@playwright/test").Locator) {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      await expect(link).toHaveAttribute("aria-describedby", "aviso-nova-guia");
      await link.scrollIntoViewIfNeeded();
      const origem = page.url();
      const y = await page.evaluate(() => scrollY);
      const url = await link.getAttribute("href");
      const popup = page.waitForEvent("popup");
      await link.click();
      const mvp = await popup;
      await expect(mvp).toHaveURL(url!);
      await expect(mvp.locator("h1")).toHaveText("Campus Horizonte case");
      expect(await mvp.evaluate(() => window.opener)).toBeNull();
      await expect(page).toHaveURL(origem);
      await expect(page.locator("html")).toHaveAttribute("lang", idioma);
      expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThan(2);
      await mvp.close();
    }
  }
});

test("cabeçalho das demais rotas e acesso legado também abrem o MVP em nova aba", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await simularMvp(context);
  for (const rota of ["/business-model", "/2035", "/bastidores", "/demo?evento=E06"]) {
    await page.goto(rota);
    let link = page.locator(".cabecalho-cta");
    await expect(link).toHaveAttribute("href", inicio);
    await expect(link).toHaveAttribute("target", "_blank");
    if (!(await link.isVisible())) {
      await page.locator(".botao-menu").click();
      link = page.locator(`#menu-mobile a[href="${inicio}"]`);
    }
    const popup = page.waitForEvent("popup");
    await link.click();
    const mvp = await popup;
    await expect(mvp).toHaveURL(inicio);
    await expect(page).toHaveURL(new RegExp(rota.replace("?", "\\?") + "$"));
    await mvp.close();
  }
  const legado = page.locator("main a[href*='evento=E06']");
  await expect(legado).toHaveAttribute("href", `${inicio}?v=2.0&evento=E06`);
  await expect(legado).toHaveAttribute("target", "_blank");
  const popup = page.waitForEvent("popup");
  await legado.click();
  const mvp = await popup;
  await expect(mvp).toHaveURL(`${inicio}?v=2.0&evento=E06`);
  await mvp.close();
});
