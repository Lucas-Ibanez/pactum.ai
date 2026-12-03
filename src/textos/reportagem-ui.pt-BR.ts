export const reportagemUI = {
  voltar: "Voltar à Pactum",
  referencia: "Referência editorial: Folha de S.Paulo",
  autoria: "Autoria fictícia",
  indice: "Nesta reportagem",
  contexto: "Sobre esta peça",
  fonte: "Reportagem oficial usada como referência de estrutura",
  fonteHref:
    "https://www1.folha.uol.com.br/mercado/2026/08/demanda-volatil-da-inteligencia-artificial-por-energia-danifica-data-centers.shtml",
  tabela: "Tabela da reportagem fictícia",
  rolar: "Tabela com rolagem horizontal",
  rolarDica: "Role na horizontal para ver todas as colunas.",
  cenario: "Dados do cenário fictício de 2035",
  cronologia:
    "Esta matéria imagina a fundação em 2033, a primeira operação em 2035 e uma rodada semente de US$ 38 milhões. O estudo de negócio explora uma hipótese financeira separada, com coortes desde 2028 e capital planejado de US$ 27 milhões. São cenários diferentes; suas cifras não devem ser combinadas nem tratadas como tração real.",
  estudo: "Consultar o estudo de negócio e suas premissas",
} as const;

export type ReportagemUI = { [K in keyof typeof reportagemUI]: string };
