import type { BrowserContext } from "@playwright/test";

// O E2E da landing valida o destino e a nova aba sem depender do deploy externo.
// O contrato real de eventos foi conferido separadamente no MVP publicado.
export async function simularMvp(context: BrowserContext) {
  await context.route("https://pactum-three.vercel.app/**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<!doctype html><html lang="en"><head><title>Pactum</title></head><body><h1>Campus Horizonte case</h1></body></html>',
    }),
  );
}
