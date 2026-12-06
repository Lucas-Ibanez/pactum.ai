import type { ConteudoPreparacao } from "./tipos";

export const preparacao = {
  idiomas: {
    rotulo: "Language",
    ingles: "English",
    portugues: "Português (Brasil)",
  },
  pular: "Skip to content",
  novaGuia: "Opens in a new tab.",
  navegacao: "Main navigation",
  inicio: "Home page",
  voltar: "Back to home",
  demo: {
    titulo: "Campus Horizonte case",
    descricao:
      "Explore the Pactum MVP, with synthetic data from the fictional 2035 scenario. The case opens in a new tab.",
    abrir: "Open the Horizonte case",
  },
  bastidores: {
    titulo: "Behind the case",
  },
  naoEncontrada: {
    titulo: "Page not found",
    descricao: "The requested address does not match a page in this project.",
  },
} as const satisfies ConteudoPreparacao;
