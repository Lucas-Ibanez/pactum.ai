import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import midias from "../../src/bastidores/midia.json" with { type: "json" };
import { bastidores as en } from "../../src/textos/bastidores.en";
import { bastidores as pt } from "../../src/textos/bastidores.pt-BR";

test("bastidores reúne todos os arquivos, separa relatos e galeria e preserva idioma e posição", async ({
  page,
}) => {
  const videosBaixados: string[] = [];
  page.on("request", (r) => {
    if (r.url().endsWith(".mp4")) videosBaixados.push(r.url());
  });
  await page.goto("/bastidores");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(en.titulo);
  await expect(page.locator("#trilha .bts-registro")).toHaveCount(10);
  await expect(page.locator("#galeria .bts-registro")).toHaveCount(14);
  await expect(page.locator("#trilha .bts-registro").first()).toHaveAccessibleName(
    new RegExp(`Watch: ${en.itens.quart_part1.titulo}`),
  );
  await expect(page.locator("#trilha .bts-registro").nth(1)).toHaveAccessibleName(
    new RegExp(`Watch: ${en.itens.quar_part2.titulo}`),
  );
  expect(videosBaixados).toEqual([]);
  for (const item of midias) {
    expect(en.itens[item.id], item.id).toBeTruthy();
    expect(pt.itens[item.id], item.id).toBeTruthy();
    const img = page.locator(`.bts-registro img[src="${item.poster}"]`);
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);
  }
  const fotos = page.getByRole("button", { name: en.foto, exact: true });
  await fotos.click();
  await expect(page.locator("#galeria .bts-registro")).toHaveCount(9);
  await page.getByRole("button", { name: en.video, exact: true }).click();
  await expect(page.locator("#galeria .bts-registro")).toHaveCount(5);
  await page.locator('[data-idioma="pt-BR"]').click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(pt.titulo);
  await expect(page.getByRole("button", { name: pt.video, exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.locator("#trilha").scrollIntoViewIfNeeded();
  const y = await page.evaluate(() => scrollY);
  await page.locator('[data-idioma="en"]').click();
  // O texto traduzido pode alterar a altura acima da leitura; a troca não retorna ao topo.
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(100);
  expect(Math.abs((await page.evaluate(() => scrollY)) - y)).toBeLessThan(96);
  await expect(page).toHaveTitle("Pactum");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("janela reproduz ao clicar, navega entre partes, fecha com Escape e restaura o foco", async ({
  page,
}) => {
  await page.goto("/bastidores");
  const primeiro = page.locator("#trilha .bts-registro").first();
  await primeiro.click();
  const modal = page.getByRole("dialog");
  const video = modal.locator("video");
  await expect(modal).toBeVisible();
  await expect(video).toHaveAttribute("src", "/bastidores/quart_part1.mp4");
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0.1);
  await expect(video).toHaveJSProperty("muted", false);
  await expect(modal.locator("time")).toHaveAttribute("datetime", "2026-12-02");
  await expect(modal).toContainText(en.itens.quart_part1.resumo);
  // Carregar a faixa de legendas valida também o recurso local.
  await video.locator("track").evaluate((t: HTMLTrackElement) => {
    t.track.mode = "hidden";
  });
  await expect
    .poll(() => video.locator("track").evaluate((t: HTMLTrackElement) => t.track.cues?.length ?? 0))
    .toBeGreaterThan(0);
  const playerAnterior = await video.elementHandle();
  await modal.getByRole("button", { name: en.seguinte }).click();
  await expect(video).toHaveAttribute("src", "/bastidores/quar_part2.mp4");
  expect(await playerAnterior!.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.keyboard.press("Escape");
  await expect(modal).not.toBeVisible();
  await expect(primeiro).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");

  await page.locator('[data-idioma="pt-BR"]').click();
  const foto = page.getByRole("button", {
    name: new RegExp(`Ver imagem: ${pt.itens.sab_cafe.titulo}`),
  });
  await foto.click();
  await expect(modal.locator(".bts-player > img")).toHaveAttribute(
    "alt",
    pt.itens.sab_cafe.descricao,
  );
  await expect(modal.locator("time")).toHaveAttribute("datetime", "2026-11-28");
  await expect(modal.locator("video")).toHaveCount(0);
  await page.mouse.click(2, 2);
  await expect(modal).not.toBeVisible();
  await expect(foto).toBeFocused();
});

test("domingo encerra a trilha com vídeo, contexto EN/PT e legendas", async ({ page }) => {
  await page.goto("/bastidores");
  await expect(page.locator(".bts-proximo")).toHaveCount(0);
  const ultimo = page.locator("#trilha .bts-registro").last();
  for (const [idioma, t] of [
    ["en", en],
    ["pt-BR", pt],
  ] as const) {
    await page.locator(`[data-idioma="${idioma}"]`).click();
    await expect(page.locator(".bts-dia").last().locator("time")).toHaveAttribute(
      "datetime",
      "2026-12-06",
    );
    await expect(ultimo).toContainText(t.itens.dom_part1.titulo);
    await ultimo.click();
    const modal = page.getByRole("dialog");
    const player = modal.locator("video");
    await expect(modal).toContainText(t.itens.dom_part1.resumo);
    await expect(modal.locator("time")).toHaveAttribute("datetime", "2026-12-06");
    await expect(player).toHaveAttribute("src", "/bastidores/dom_part1.mp4");
    await expect
      .poll(() => player.evaluate((v: HTMLVideoElement) => v.currentTime))
      .toBeGreaterThan(0.1);
    await expect
      .poll(() => player.evaluate((v: HTMLVideoElement) => v.duration))
      .toBeGreaterThan(240);
    await expect(modal.getByRole("button", { name: t.seguinte })).toBeDisabled();
    await player.locator("track").evaluate((track: HTMLTrackElement) => {
      track.track.mode = "hidden";
    });
    await expect
      .poll(() =>
        player
          .locator("track")
          .evaluate((track: HTMLTrackElement) => track.track.cues?.length ?? 0),
      )
      .toBeGreaterThan(0);
    await modal.getByRole("button", { name: t.anterior }).click();
    await expect(player).toHaveAttribute("src", "/bastidores/sab_part1.mp4");
    await modal.getByRole("button", { name: t.seguinte }).click();
    await expect(player).toHaveAttribute("src", "/bastidores/dom_part1.mp4");
    await page.keyboard.press("Escape");
    await expect(ultimo).toBeFocused();
  }
});

test("bastidores e janela têm acessibilidade EN/PT, inclusive com movimento reduzido", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/bastidores");
  for (const idioma of ["en", "pt-BR"]) {
    await page.locator(`[data-idioma="${idioma}"]`).click();
    await expect(page.locator(".bts-abertura [data-revelar]")).toHaveCSS("opacity", "1");
    const pagina = await new AxeBuilder({ page }).analyze();
    expect(
      pagina.violations.filter((v) => v.impact === "serious" || v.impact === "critical"),
    ).toEqual([]);
    await page.locator("#trilha .bts-registro").first().click();
    await page.locator("dialog video").evaluate((v: HTMLVideoElement) => v.pause());
    const janela = await new AxeBuilder({ page }).analyze();
    expect(
      janela.violations.filter((v) => v.impact === "serious" || v.impact === "critical"),
    ).toEqual([]);
    await page.keyboard.press("Escape");
  }
});

test("falha de reprodução apresenta uma mensagem e permite fechar a janela", async ({ page }) => {
  await page.route("**/bastidores/quart_part1.mp4", (r) => r.fulfill({ status: 404 }));
  await page.goto("/bastidores");
  await page.locator("#trilha .bts-registro").first().click();
  await expect(page.getByRole("alert")).toHaveText(en.erro);
  await page.getByRole("button", { name: en.fechar }).click();
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
