import type { ReportagemUI } from "./reportagem-ui.pt-BR";

export const reportagemUI = {
  voltar: "Back to Pactum",
  referencia: "Editorial reference: Folha de S.Paulo",
  autoria: "Fictional byline",
  indice: "In this feature",
  contexto: "About this piece",
  fonte: "Official feature used as a structural reference",
  fonteHref:
    "https://www1.folha.uol.com.br/mercado/2026/08/demanda-volatil-da-inteligencia-artificial-por-energia-danifica-data-centers.shtml",
  tabela: "Fictional feature data table",
  rolar: "Horizontally scrollable table",
  rolarDica: "Scroll sideways to see all columns.",
  cenario: "Figures from the fictional 2035 scenario",
  cronologia:
    "This feature imagines a 2033 founding, a 2035 launch and a US$38 million seed round. The business study explores a separate financial hypothesis, with cohorts from 2028 and US$27 million in planned capital. These are different scenarios; their figures must not be combined or treated as real traction.",
  estudo: "Review the business study and its assumptions",
} as const satisfies ReportagemUI;
