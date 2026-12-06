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
  landing: {
    rotulo: "Build environment",
    descricao:
      "The technical foundation is ready. The landing sections will be built from the project’s content and visual direction.",
  },
  demo: {
    titulo: "Campus Horizonte case",
    descricao:
      "Explore the Pactum MVP, with synthetic data from the fictional 2035 scenario. The case opens in a new tab.",
    abrir: "Open the Horizonte case",
  },
  noticia: {
    titulo: "News from 2035",
    descricao:
      "The full editorial content will be added here. This story belongs to the case’s fictional scenario.",
  },
  bastidores: {
    titulo: "Behind the case",
    descricao: "A space to document the decisions and the process behind building the 2026 case.",
    fontes: "Sources and assumptions",
    fontesDescricao:
      "The references cited on the landing page need links and verification before publication.",
    video: "Process video",
    videoDescricao: "The video will be added when the process recording is available.",
  },
  naoEncontrada: {
    titulo: "Page not found",
    descricao: "The requested address does not match a page in this project.",
  },
} as const satisfies ConteudoPreparacao;
