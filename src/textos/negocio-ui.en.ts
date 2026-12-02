import type { NegocioUI } from "./negocio-ui.pt-BR";

export const negocioUI = {
  titulo: "The business behind the commitments.",
  meta: "Business model & market study",
  abertura: "A high-trust niche. A measurable path to a broader market.",
  lead: "The owner pays. The municipality appoints. The other parties use the same record. The thesis depends on enforceable agreements, cost to serve and contractual distribution — not just data center growth.",
  edicao: "Model v1 · December 2026 research · 2035 scenario",
  convencao:
    "Fictional company. Constant 2026 US dollars. Pactum figures are hypotheses and scenarios, with no real customer validation.",
  voltar: "Back to Pactum",
  indice: "In this analysis",
  leitura: "Two layers of reading",
  leituraTexto:
    "The central arguments stay visible. Open the chapters to examine every table, reference and assumption in the original document.",
  expandir: "Expand the full analysis",
  recolher: "Collapse details",
  completo: "Full argument, data and sources",
  tabela: "Chapter data",
  rolarTabela: "Horizontally scrollable table",
  hipotese: "Model hypothesis",
  cenario: "Calculated scenario · not traction",
  milhao: "m",
  moeda: "US$",
  mil: "k",
  meses: "months",
  acordos: "agreements",
  metricas: [
    "Annual price per agreement",
    "Serviceable ARR · SAM 2035",
    "Operating-case ARR · 2035",
    "Gross margin · 2035 cohort",
  ],
  conclusoes: [
    {
      titulo: "The limit is the number of agreements.",
      texto:
        "Capacity is not a customer. The market is built from the bottom up, by campus, eligible agreement and adoption of independent monitoring.",
    },
    {
      titulo: "2035 is a margin thesis.",
      texto:
        "Reusing rules, connectors and data must reduce hours per obligation. Without that reduction, the service remains labor-intensive.",
    },
    {
      titulo: "Venture scale requires a broader scope.",
      texto:
        "The data center base case is not a billion-dollar market. Campus scope, adjacent infrastructure and products for requesting parties are separate expansion hypotheses.",
    },
  ],
  receita: {
    titulo: "One agreement. Scope-based pricing.",
    pacotes: ["Essential", "Extended", "Gigawatt"],
    anual: "per year",
    implantacao: "setup",
    nota: "Price hypotheses per agreement, with no fund percentage, success fee or per-user charge. The full analysis includes portfolio discounts, events and extraordinary work.",
  },
  mercado: {
    titulo: "From the campus universe to a serviceable agreement.",
    rotulos: ["Global TAM", "Serviceable SAM", "Share-based SOM"],
    tipos: ["Total annual revenue", "Recurring ARR", "ARR · 40% of SAM"],
    nota: "TAM includes setup and events. SAM and SOM in this chart show ARR only. These are not contracted revenues and must not be compared as if they shared the same basis.",
    seletor: "2035 market scenario",
    cenarios: ["Low", "Base", "High"],
    capacidade: "US capacity",
    porte: "Average campus size",
    material: "Monitorable agreements",
    monitor: "Independent monitoring",
    hipotese:
      "US assumptions change together; EMEA and Brazil stay fixed. Scenarios are neither statistical intervals nor sales forecasts.",
    fonte: "Capacity projection · BNEF",
    fonteHref:
      "https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/",
    sensibilidade: "What moves the SAM most?",
    sensibilidadeNota:
      "One factor at a time; all others remain at the base case. Institutional levers are identified in text. Values in US$ millions of ARR.",
    fatores: {
      us_gw: "US capacity",
      avg_mw: "Average campus size",
      share_large: "Capacity in large campuses",
      agr_per_campus: "Agreements per campus",
      material: "Monitorable obligations",
      monitor: "Independent monitoring",
      acv: "Average market ACV",
    },
    institucional: "Institutional lever",
  },
  coortes: {
    titulo: "Cost to serve must fall before the business scales.",
    metricas: ["Recurring gross margin", "CAC payback", "Gross-profit LTV / CAC"],
    nota: "LTV is the present value of recurring gross profit over 12 years, with 5% annual churn and a 12% discount rate; it is not net income. Base-case payback deducts positive setup margin.",
    alerta:
      "If cost to serve stays at its 2028 level, the 2035 portfolio reaches approximately 39% margin and 2.1x LTV/CAC. Scale alone does not fix the operation.",
  },
  distribuicao: {
    titulo: "The channels are contracts, portfolios and transactions.",
    canais: [
      "Clause and appointment",
      "Portfolios",
      "Transactions",
      "Direct sales",
      "Technical partners",
    ],
    funil: ["Triggers", "Qualified", "Proposals", "Contracts"],
    nota: "Weights and conversions are 2035 hypotheses. Winning roughly 43% of proposals depends on appointment or a place on the shortlist; it is not an observed sales win rate.",
  },
  trajetoria: {
    titulo: "Capital funds milestones, not an inevitable curve.",
    arr: "Year-end ARR",
    ebitda: "First positive EBITDA",
    queima: "Maximum cumulative burn",
    capital: "Planned capital",
    nota: "The trajectory treats year-end ARR as annual revenue, with no contracting ramp. EBITDA is a burn proxy; it excludes working capital, capex and taxes. This is not an accounting cash-flow statement.",
    faseTitulo: "Four phases, with progress conditional on validation.",
    fases: [
      {
        periodo: "2027",
        titulo: "Prove cost and acceptance",
        texto: "Paid pilots, measured hours and acceptance of municipal appointment.",
      },
      {
        periodo: "2028–2029",
        titulo: "Win the beachhead",
        texto:
          "Pennsylvania, New Jersey and Ohio. Repeat founder-led sales before expanding the team.",
      },
      {
        periodo: "2030–2032",
        titulo: "Distribute through portfolios",
        texto:
          "Master agreements and transactions. Further spending depends on a demonstrated reduction in cost to serve.",
      },
      {
        periodo: "2033–2035",
        titulo: "Open the standard and expand",
        texto:
          "An open specification, Europe and Brazil; hypotheses that depend on the preceding milestones.",
      },
    ],
    fasesNota:
      "A synthesis of the phases described in the document. The embedded panels with the three gates were not included in the file; available criteria appear in the metrics and risk matrix.",
  },
  memoria: {
    titulo: "What the calculation model clarifies.",
    lead: "The document’s rounded figures are preserved in the chapters. Highlights and charts use reproduced Python results, with explicit definitions.",
    notas: [
      "SAM: approximately US$40.64m ARR and US$42.42m total annual revenue. The original text uses US$42m as a shorthand.",
      "SOM at 40% of SAM: 67.88 agreements and US$15.31m ARR. The operating trajectory reaches 70.43 agreements and US$15.88m ARR in 2035; these are two different calculations.",
      "The code approximates the US share of global capacity at 55%; the document cites a source around 54%. The approximation is an assumption, not a Pactum measurement.",
      "Combining scenarios does not remove execution risk. No real customers, ARR, funding rounds or margins are claimed on this page.",
      "US$27m in capital is approximately 30% above the US$20.76m burn; the document’s 25% is an approximation. The trajectory uses a fixed 35% setup margin, unlike cohort-level margins. The payback comparison at 1.63 CAC/new ARR does not deduct setup margin.",
    ],
    arquivos: "Original files and reproduction",
    documento: "Original model · Markdown in Portuguese",
    python: "Original calculations · Python",
    saida: "Reproduced results · text",
    verificacao: "Sources and research limits",
    reabertas: "Rechecked primary sources and interpretation notes",
    avisoFontes:
      "Benchmarks are references, not direct equivalents. Review the rechecked primary sources and interpretation notes.",
    fontesNota:
      "The author’s links and FACT/PROJECTION labels are preserved in the chapters. They indicate what the original research attributes to a source, not independent validation of every claim. Dynamic pages can change; paywalled or unavailable sources and internal references are not public confirmation.",
    pendencias:
      "Internal references such as thesis v4, the New York guide/R10, Redata and the IDCA announcement were not supplied with these two attachments. Related claims remain identified as references in the document, without implying additional verification.",
  },
  benchmark: {
    titulo: "How this analysis was organized",
    texto:
      "The presentation follows public guidance on explaining the problem, market, model, competition, economics and milestone-based capital. This guides the structure; it is neither an endorsement nor a preference attributed to Norte Ventures.",
    fontes: [
      {
        rotulo: "Sequoia · business plan",
        href: "https://sequoiacap.com/article/writing-a-business-plan",
      },
      {
        rotulo: "Y Combinator · seed pitch",
        href: "https://www.ycombinator.com/library/2u-how-to-build-your-seed-round-pitch-deck",
      },
      { rotulo: "a16z · metrics and definitions", href: "https://a16z.com/16-startup-metrics/" },
    ],
  },
} as const satisfies NegocioUI;
