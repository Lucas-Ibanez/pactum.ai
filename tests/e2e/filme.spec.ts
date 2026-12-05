import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("filme de marca tem poster, reprodução local e legendas EN/PT sem autoplay", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const requisicoes: string[] = [];
  page.on("request", (r) => requisicoes.push(r.url()));
  await page.goto("/");
  const secao = page.locator("#para-quem");
  const video = secao.locator("video");
  await expect(secao.locator("h2")).toHaveText("The future needs a pact.");
  await expect(secao.locator("figure")).toHaveAttribute("data-trailer-status", "pronto");
  await expect(video).toHaveAttribute("preload", "none");
  await expect(video).toHaveAttribute("controls", "");
  await expect(video).toHaveAttribute("playsinline", "");
  expect(await video.getAttribute("autoplay")).toBeNull();
  await expect(video).toHaveJSProperty("paused", true);
  expect(requisicoes.some((r) => r.endsWith("pactum-43s.mp4"))).toBe(false);
  const poster = await video.getAttribute("poster");
  expect((await page.request.get(poster!)).ok()).toBe(true);

  await video.scrollIntoViewIfNeeded();
  // Reprodução muda apenas nesta checagem automatizada; o arquivo possui áudio AAC.
  await video.evaluate(async (v: HTMLVideoElement) => {
    v.muted = true;
    await v.play();
  });
  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0.2);
  await video.evaluate((v: HTMLVideoElement) => v.pause());
  const info = await video.evaluate((v: HTMLVideoElement) => ({
    duration: v.duration,
    width: v.videoWidth,
    height: v.videoHeight,
    error: v.error,
  }));
  expect(info.error).toBeNull();
  expect(info.duration).toBeCloseTo(43, 0);
  expect([info.width, info.height]).toEqual([1920, 1080]);

  await video.locator("track").evaluateAll((tracks) => {
    for (const t of tracks as HTMLTrackElement[]) t.track.mode = "hidden";
  });
  await expect
    .poll(() =>
      video
        .locator("track")
        .evaluateAll((tracks) =>
          (tracks as HTMLTrackElement[]).map((t) => t.track.cues?.length ?? 0),
        ),
    )
    .toEqual([12, 12]);
  const tempo = await video.evaluate((v: HTMLVideoElement) => v.currentTime);
  await page.locator('[data-idioma="pt-BR"]').click();
  await expect(secao.locator("h2")).toHaveText("O futuro precisa de um pacto.");
  await expect(secao.locator(".trailer-link")).toHaveText(/Conheça nossa proposta/);
  await expect(secao.locator(".trailer-link")).toHaveAttribute("href", "/#como-funciona");
  expect(await secao.locator(".trailer-link").getAttribute("target")).toBeNull();
  await expect(secao.locator(".trailer-creditos")).toHaveAttribute("target", "_blank");
  expect(await video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeCloseTo(tempo, 1);
  const axe = await new AxeBuilder({ page }).include("#para-quem").analyze();
  expect(axe.violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual(
    [],
  );
});

test("falha da mídia informa indisponibilidade e mantém o acesso à proposta", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/landing/filme-pactum/pactum-43s.mp4", (r) => r.fulfill({ status: 404 }));
  await page.goto("/");
  const secao = page.locator("#para-quem");
  const video = secao.locator("video");
  await video.evaluate((v: HTMLVideoElement) => {
    void v.play().catch(() => {});
  });
  await expect(secao.locator("figure")).toHaveAttribute("data-trailer-status", "indisponivel");
  await expect(secao.locator("output")).toContainText("The film is temporarily unavailable");
  await expect(secao.locator(".trailer-link")).toHaveAttribute("href", "/#como-funciona");
});
