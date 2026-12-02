import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { App } from "@/app/App";
import { textos } from "@/textos/landing.pt-BR";
import { preparacao } from "@/textos/preparacao.pt-BR";

describe("contrato de navegação", () => {
  it.each([
    ["/", textos.hero.titulo],
    ["/demo?evento=E06", preparacao.demo.titulo],
    ["/2035", preparacao.noticia.titulo],
    ["/bastidores", preparacao.bastidores.titulo],
    ["/inexistente", preparacao.naoEncontrada.titulo],
  ])("abre %s e mantém o aviso de ficção", (rota, titulo) => {
    render(
      <MemoryRouter initialEntries={[rota]}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1, name: titulo })).toBeVisible();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(textos.faixa.aviso)).toBeVisible();
  });
});
