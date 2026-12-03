import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { App } from "@/app/App";
import { textos } from "@/textos/landing.en";
import { preparacao } from "@/textos/preparacao.en";
import { negocioUI } from "@/textos/negocio-ui.en";
import { reportagem } from "@/textos/reportagem.en";

describe("contrato de navegação", () => {
  it("abre o estudo carregado sob demanda com idioma e ficção", async () => {
    render(
      <MemoryRouter initialEntries={["/business-model"]}>
        <App />
      </MemoryRouter>,
    );
    expect(await screen.findByRole("heading", { level: 1, name: negocioUI.titulo })).toBeVisible();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(textos.faixa.aviso)).toBeVisible();
  });
  it.each([
    ["/", textos.hero.titulo],
    ["/demo?evento=E06", preparacao.demo.titulo],
    ["/2035", reportagem.titulo],
    ["/bastidores", preparacao.bastidores.titulo],
    ["/inexistente", preparacao.naoEncontrada.titulo],
  ])("abre %s e mantém o aviso de ficção", async (rota, titulo) => {
    render(
      <MemoryRouter initialEntries={[rota]}>
        <App />
      </MemoryRouter>,
    );
    expect(await screen.findByRole("heading", { level: 1, name: titulo })).toBeVisible();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(textos.faixa.aviso)).toBeVisible();
  });
});
