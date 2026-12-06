import { casoHorizonte, eventoCasoHorizonte } from "@/app/destinos";
import { textos as pt } from "./landing.pt-BR";
import type { ConteudoLanding } from "./tipos";

// English edition of the fictional 2035 case. Values remain in constant 2026 US dollars.
export const textos = {
  relacoes: {
    empresasTitulo: "Partner companies",
    investidoresTitulo: "Investors",
    contexto: "Fictional scenario · 2035",
    descricao:
      "Illustrative relationships within the case. They do not represent real contracts, investments or endorsements.",
    empresas: pt.relacoes.empresas,
    investidores: pt.relacoes.investidores,
  },
  animacoes: {
    pausar: "Pause animations",
    retomar: "Resume animations",
    campus: {
      titulo: "A campus connected to its surroundings",
      descricao:
        "Conceptual illustration of a data center connected to water, the community and agreement documents. Animated paths represent these connections, not real-time measurements.",
      agua: "Water",
      comunidade: "Community",
      acordo: "Agreement",
    },
    evidencias: {
      titulo: "The pieces come together",
      descricao: "Four documents from different sources connect into a shared trail of evidence.",
    },
    processo: {
      titulo: "One continuous path, from clause to action",
      descricao: "Evidence moves through four steps: specify, monitor, route and preserve.",
    },
    comunidade: {
      titulo: "Three sides, one agreement",
      descricao:
        "The campus, its commitments lead and community representatives connect to the same record. The animation represents information flow, not approval or compliance.",
    },
  },
  faixa: {
    aviso: "Fictional company · Norte Compass Case 2026 · Lucas Ibanez",
    link: { rotulo: "Behind the case", href: "/bastidores" },
  },
  cabecalho: {
    marca: "Pactum",
    menu: [
      { rotulo: "How it works", href: "#como-funciona" },
      { rotulo: "Our vision", href: "#para-quem" },
      { rotulo: "Pricing", href: "#preco" },
      { rotulo: "Why 2035", href: "#por-que-2035" },
      { rotulo: "News", href: "/2035" },
    ],
    cta: { rotulo: "View the Horizonte case", href: casoHorizonte.inicio },
  },
  hero: {
    titulo: "Commitments in operation.",
    subtitulo:
      "Pactum monitors agreements between data center campuses and their communities: turning each clause into a verifiable rule, gathering evidence and showing who can act.",
    ctaPrincipal: { rotulo: "Explore the Campus Horizonte case", href: casoHorizonte.inicio },
    ctaSecundario: { rotulo: "Business model", href: "/business-model" },
    nota: "Demo with synthetic data · about 4 min",
    rotuloCaso: "Campus Horizonte · November 2035 close",
    cartoes: [
      {
        id: "W1",
        titulo: "Water during the alert period",
        valor: "4,000 m³",
        detalhe: "budget of 3,500 m³ · Nov 11–20",
        estado: "above the limit",
      },
      {
        id: "F1",
        titulo: "Community contribution",
        valor: "US$350,000",
        detalhe: "of US$500,000 due · 70% received",
        estado: "open balance",
      },
      {
        id: "T1",
        titulo: "Change of ownership",
        valor: "Sale announced",
        detalhe: "assumption and access pending",
        estado: "pending",
      },
    ],
  },
  problema: {
    titulo: "A 15-year agreement cannot fit in a PDF.",
    lead: "Data center campuses make commitments to the communities where they operate. Meeting them means bringing together pieces held in different places.",
    pecas: [
      { titulo: "The clause", texto: "is in a contract signed years ago." },
      { titulo: "The water reading", texto: "is in the utility’s system." },
      { titulo: "The payment receipt", texto: "is at the bank." },
      { titulo: "The right to enforce", texto: "rests with the municipality and foundation." },
    ],
    fecho: "When no one brings the pieces together, a commitment becomes a promise.",
  },
  comoFunciona: {
    titulo: "From clause to action, with evidence at every step.",
    navegacao: "Explore the four steps",
    ilustracao: "Conceptual illustration · proposed product",
    ponte: {
      origem: "Scattered sources",
      destino: "One traceable record",
      ficha: "Rule draft",
    },
    ia: {
      rotulo: "AI in the proposed product",
      titulo: "AI prepares a draft you can review.",
      diagrama: {
        titulo: "From a clause to a reviewable draft",
        descricao:
          "Conceptual diagram: source text is connected to proposed fields. Supporting excerpts, gaps and questions remain visible. This is not a product screen or an approved rule.",
        origem: "Source clause",
        destino: "Proposed fields",
        vinculo: "Excerpts + questions",
        nota: "Draft · not in force",
      },
      lead: "Starting from a clause, AI proposes a rule record with supporting excerpts, gaps and questions for review. The draft does not take effect without the parties’ approval.",
      fluxo: [
        {
          id: "propor",
          titulo: "AI proposes",
          texto: "Structures the fields and flags what is found, missing or ambiguous.",
        },
        {
          id: "verificar",
          titulo: "Code checks",
          texto: "Validates the format and checks exact quotations, numbers and units.",
        },
        {
          id: "aprovar",
          titulo: "The parties approve",
          texto: "The draft stays separate from the active rule until approval.",
        },
      ],
      limite:
        "Volumes, balances and deadlines are calculated by code. Approval, authorization and disputes stay with the responsible people. AI imposes no penalties and determines no damage.",
      detalhes: {
        titulo: "Explore the fields, checks and dossier queries",
        camposTitulo: "What AI proposes in the record",
        campos: [
          "Measurement point",
          "Period",
          "Unit",
          "Boundary",
          "Normal rule",
          "Alert rule",
          "Trigger",
          "Source",
          "Missing-data treatment",
          "Consequence",
          "Responsible parties",
        ],
        estadosTitulo: "Each field exposes its evidence and gaps",
        estados: [
          {
            id: "encontrado",
            titulo: "Found",
            texto: "Points to the exact supporting excerpt and a question for the reviewer.",
          },
          {
            id: "ausente",
            titulo: "Missing",
            texto:
              "Flags the missing information and a question for the reviewer, without filling it in by assumption.",
          },
          {
            id: "ambiguo",
            titulo: "Ambiguous",
            texto: "Shows the excerpt and the interpretation question that needs to be resolved.",
          },
        ],
        verificacaoTitulo: "Checks before approval",
        verificacao:
          "Code validates the format and looks for each exact quotation in the clause. If it cannot locate the excerpt, it flags “excerpt not found, unverifiable”. Numbers and units must match the quoted text. These checks do not replace review of the rule’s meaning.",
        proposta: "Draft — not in force; requires the parties’ approval.",
        aprovacao:
          "The proposal appears beside the approved record, without replacing it automatically. The rule only takes effect after the parties approve it. The application records the model, date and version; AI does not invent them.",
        consultaTitulo: "Dossier queries · planned product capability",
        consulta:
          "The proposed product also includes questions about the agreement dossier, answered with exact quotations. The application restricts access to what each party may see and to the relevant point in the case; answers must not disclose information outside that scope.",
        salvaguarda:
          "Agreement text is treated as source material. Commands embedded in it must not change validation and approval safeguards.",
        beneficioTitulo: "Where this helps",
        beneficio:
          "The intended gains are less manual drafting, earlier visibility of ambiguity and reuse of reviewed rules. Lower delivery costs also depend on authorized, standardized data.",
      },
    },
    passos: [
      {
        n: "01",
        titulo: "Specify",
        texto:
          "Each clause becomes an executable rule, with a source, period and unit, approved by the parties.",
        link: { rotulo: "See it in the case", href: eventoCasoHorizonte("E00") },
      },
      {
        n: "02",
        titulo: "Monitor",
        texto: 'Evidence arrives from each source. Missing data never becomes "within the limit".',
        link: { rotulo: "See it in the case", href: eventoCasoHorizonte("E01") },
      },
      {
        n: "03",
        titulo: "Route",
        texto:
          "Who can act, by when, and how to challenge a finding. Findings are reviewed, not erased.",
        link: { rotulo: "See it in the case", href: eventoCasoHorizonte("E05") },
      },
      {
        n: "04",
        titulo: "Preserve",
        texto:
          "When an asset changes hands, its obligations and outstanding issues remain visible.",
        link: { rotulo: "See it in the case", href: eventoCasoHorizonte("E14") },
      },
    ],
  },
  limites: {
    titulo: "What Pactum does not do.",
    lead: "We prepare evidence and next steps. Decisions stay with those entitled to make them.",
    itens: [
      "Does not impose fines.",
      "Does not determine environmental damage.",
      "Does not close or block sales.",
      "Does not receive benefit payments.",
    ],
  },
  trailer: {
    titulo: "The future needs a pact.",
    pendente: "Pactum’s brand film is being prepared",
    nota: "Brand film · 43 s · English narration",
    player: "Pactum brand film: responsible growth, commitments and accountability",
    indisponivel: "The film is temporarily unavailable. You can still discover how Pactum works.",
    legendas: { en: "English", ptBR: "Português (Brasil)" },
    cta: { rotulo: "Discover our approach", href: "#como-funciona" },
    creditos: { rotulo: "Film credits", href: "/landing/filme-pactum/creditos.txt" },
  },
  preco: {
    estudo: {
      rotulo: "Business model & market study",
      titulo: "What supports the price — and the business?",
      texto:
        "Examine the full pricing model, bottom-up market size, unit economics, go-to-market and capital plan, with sources and reproducible calculations.",
      cta: "Explore the business model",
      href: "/business-model",
    },
    leitura: { escala: "Price in perspective" },
    titulo: "Who pays, and how much.",
    lead: "The campus owner pays. The municipality, foundation and lender use the same record, with no additional access fee in this scenario.",
    natureza: "Economic hypothesis · Horizonte case",
    plano: {
      valor: "US$120,000",
      unidade: "per agreement, per year",
      implantacao: "+ US$60,000 for one-time setup",
      incentivo: "No percentage of the fund. No bonus for a favorable finding.",
    },
    comparacao: {
      titulo: "Equivalent scope, three years of monitoring",
      sem: {
        rotulo: "Without Pactum",
        valor: "US$250,000/year",
        detalhe:
          "US$50,000 retained in-house + US$200,000 for coordination, collection, verification and documentation",
      },
      com: {
        rotulo: "With Pactum",
        valor: "US$190,000/year",
        detalhe:
          "US$120,000 subscription + US$50,000 in-house + US$20,000/year of setup spread over three years",
      },
    },
    economia: {
      valor: "US$180,000",
      rotulo: "less over three years",
      percentual: "24%",
      detalhe:
        "lower modeled total cost. Savings depend on the assumptions below; these are not client results.",
    },
    memoria: {
      titulo: "See the calculation, year by year",
      legenda: "Scenario costs · constant 2026 US$ thousands · no discounting",
      colunas: ["Period", "Without Pactum", "With Pactum"],
      linhas: [
        {
          periodo: "Year 1",
          sem: "250",
          com: "230",
        },
        {
          periodo: "Year 2",
          sem: "250",
          com: "170",
        },
        {
          periodo: "Year 3",
          sem: "250",
          com: "170",
        },
        {
          periodo: "Total · 3 years",
          sem: "750",
          com: "570",
        },
      ],
      baseTitulo: "Where the US$250,000/year comes from",
      base: [
        {
          rotulo: "Retained internal team and advisers",
          valor: "US$50,000",
        },
        {
          rotulo: "Coordination across documents, data and parties",
          valor: "US$80,000",
        },
        {
          rotulo: "Collection, reconciliation and reporting",
          valor: "US$60,000",
        },
        {
          rotulo: "Routine technical verification",
          valor: "US$40,000",
        },
        {
          rotulo: "Financial documentation and security monitoring",
          valor: "US$20,000",
        },
      ],
      formula: "With Pactum: 120 + 50 + 60 ÷ 3 = US$190,000/year equivalent.",
      nota: "Setup is paid in full in year 1. US$50,000 of internal costs remain in all three years. Excludes extraordinary expenses and any reduction in payments owed to the community.",
    },
    quandoNaoVale:
      "When there are no savings: if an equivalent alternative costs US$190,000/year or less, this calculation no longer favors Pactum. At US$130,000/year, choosing Pactum would cost US$60,000/year more.",
    razoesTitulo: "What this contract needs to deliver",
    razoes: [
      {
        titulo: "One operation across the hand-offs",
        texto:
          "Coordination, collection, routine verification and security monitoring in one contract. Internal responsibility remains.",
        base: "Scenario proposition · acceptance by the parties and actual delivery costs still need validation.",
      },
      {
        titulo: "A test the evidence can support",
        texto:
          "A third-party source, a defined period and an explicit rule. Missing data stays missing; the payer cannot erase findings.",
        base: "FAS field research documents difficulties in checking resource use against what was promised.",
        fonte: {
          rotulo: "FAS · 2026 research",
          href: "https://fas.org/publication/before-breaking-ground/",
        },
      },
      {
        titulo: "History that follows the asset",
        texto:
          "Obligations, outstanding issues and access prepared for the next owner. Its usefulness depends on acceptance in due diligence.",
        base: "Lancaster’s municipal summary requires the buyer to assume the agreement’s obligations.",
        fonte: {
          rotulo: "Lancaster · municipal summary",
          href: "https://www.cityoflancasterpa.gov/data-center/community-benefits-agreement/",
        },
      },
    ],
    proporcao: {
      rotulo: "Illustration of scale · not a financial return",
      valor: "~1.9%",
      titulo: "of the benchmark investment, over 15 years",
      texto:
        "US$60,000 + 15 × US$120,000 = US$1.86 million in service fees. For a hypothetical 100 MW campus, New York’s voluntary US$1 million/MW benchmark implies US$100 million.",
      limite:
        "Against US$20 million, the same fees represent 9.3%. Smaller agreements may need a bundle or another price. These ratios do not measure savings or avoided risk.",
      governanca:
        "New York’s guidance allows for municipality-selected advisers, administration and enforcement costs. This creates room for a monitoring budget; it does not establish demand for Pactum.",
      fonte: {
        rotulo: "New York · voluntary guidance, pp. 3–6",
        href: "https://esd.ny.gov/sites/default/files/media/document/CIFGuidanceDocument.pdf",
      },
    },
    mercado: {
      titulo: "Potential scale: a hypothesis, not a measured market",
      linhas: [
        {
          contratos: "100 agreements",
          receita: "US$12m/year",
        },
        {
          contratos: "1,000 agreements",
          receita: "US$120m/year",
        },
      ],
      ressalva:
        "Subscription arithmetic. Not a revenue forecast or TAM: the eligible market and willingness to pay have not been established.",
    },
    nota: "Scenario values, in constant 2026 US dollars.",
    link: {
      rotulo: "See costs in the case",
      href: casoHorizonte.custos,
    },
  },

  porQue2035: {
    leitura: { evidencias: "Evidence & 2035 hypothesis", agua: "Compare the two periods" },
    titulo: "Why now.",
    lead: "In this 2035 scenario, agreements from the 2026–2030 build-out are still in operation. Pactum needs to monitor commitments for years, reuse verification work and preserve history when assets change hands.",
    ponte: {
      origem: "2026",
      origemRotulo: "Documented signals",
      destino: "2035",
      destinoRotulo: "Business hypothesis",
      texto:
        "Recurring work across active agreements. Lower costs through reusable data and rules. Another moment of value at a sale or refinancing.",
    },
    hipoteseRotulo: "2035 hypothesis",
    mudancas: [
      {
        titulo: "Agreements become an operating portfolio",
        sinal: "33 of 42",
        unidade: "local measures in the sample date from 2026",
        texto:
          "FAS reviewed 42 local ordinances and measures; 33 passed in 2026, versus two in 2024. This is a sample, not a census of agreements.",
        tipo: "Research · 2026",
        base: "Long-lived agreements could generate recurring monitoring work. Their duration and the eligible market still need to be established.",
        fonte: {
          rotulo: "FAS · Before Breaking Ground",
          href: "https://fas.org/publication/before-breaking-ground/",
        },
      },
      {
        titulo: "Obligations follow a sale",
        sinal: "US$20m",
        unidade: "across two funds specified in Lancaster",
        texto:
          "The municipal summary provides for two US$10 million funds and requires a new owner to assume the agreement’s obligations.",
        tipo: "Municipal summary · 2025",
        base: "A history usable in due diligence could create value for a buyer or lender, alongside annual monitoring.",
        fonte: {
          rotulo: "Lancaster · community agreement",
          href: "https://www.cityoflancasterpa.gov/data-center/community-benefits-agreement/",
        },
      },
      {
        titulo: "Data gains a common format",
        sinal: "Since 2024",
        unidade: "facility-level reporting in the EU",
        texto:
          "EU rules already require covered data centers to report energy and water indicators. The September 2026 rating proposal is a separate step.",
        tipo: "Reporting requirement · EU",
        base: "Authorized access to comparable data and reviewed rules could reduce the cost of each check. That gain remains a hypothesis.",
        fonte: {
          rotulo: "European Commission · reporting and ratings",
          href: "https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficiency-targets-directive-and-rules/energy-efficiency-directive/energy-performance-data-centres_en",
        },
      },
      {
        titulo: "The test period matters",
        sinal: "20,000",
        unidade: "gallons/day per campus, Lancaster’s cap",
        texto:
          "Lancaster’s summary sets a daily water limit. The period specified in the obligation matters as much as the volume.",
        tipo: "Municipal summary · 2025",
        base: "In Horizonte, the rule tightens during an alert. The test must preserve that period rather than hide it in the monthly average.",
        fonte: {
          rotulo: "Lancaster · water limit",
          href: "https://www.cityoflancasterpa.gov/data-center/community-benefits-agreement/",
        },
      },
    ],
    janela: {
      tipo: "Horizonte case · synthetic data",
      titulo: "A monthly total can hide the critical period.",
      descricao:
        "In the scenario, the month uses 13,000 of 15,000 m³. The alert period uses 4,000 of 3,500 m³. These are two different tests.",
      mensal: {
        rotulo: "November · full month",
        valor: "13,000 / 15,000 m³",
        estado: "below the monthly budget",
      },
      alerta: {
        rotulo: "Nov 11–20 · alert period",
        valor: "4,000 / 3,500 m³",
        estado: "500 m³ above the limit",
      },
      legenda:
        "Each track has its own scale. The marker on the second shows the 3,500 m³ budget. An analytical illustration of the case, not a real measurement or a demo screen.",
    },
    dependencia:
      "The thesis depends on authorized data access, partially reusable tests and acceptance by the parties. No source establishes that hiring Pactum will be mandatory or that these conditions will be in place by 2035.",
    fontes: {
      rotulo: "Case sources and assumptions",
      href: "/business-model#negocio-memoria",
    },
  },

  negocio: {
    titulo: "Business model & market study",
    carregando: "Loading the business model and market study…",
    descricao:
      "Pactum’s fictional 2035 business model: pricing, bottom-up market sizing, unit economics, go-to-market, capital, evidence and reproducible calculations.",
  },
  noticia: {
    foto: {
      alt: "Lucas Ibanez standing in front of the Pactum logo in an office, in a composition for the fictional 2035 scenario.",
      legenda:
        "Lucas Ibanez at Pactum’s headquarters. Image created for the fictional 2035 scenario.",
    },
    data: "October 1, 2035",
    veiculo: "Folha de S.Paulo · editorial reference",
    contexto: "Fictional feature · not published by Folha",
    titulo:
      "Brazilian startup checking data center promises makes US debut with Sequoia and big tech",
    linha:
      "Lucas Ibanez’s founding story: from a 2026 student case to the fictional first operation at Campus Horizonte.",
    carregando: "Loading the fictional 2035 feature…",
    descricaoMeta:
      "A fictional Pactum case feature, inspired by Folha de S.Paulo’s editorial structure. Founding story, first operation and imagined 2035 partnerships; not a Folha publication.",
    link: { rotulo: "Read the full feature", href: "/2035" },
  },
  fechamento: {
    analista: {
      nome: "Laura Narume",
      papel: "Pactum analyst · fictional character",
      convite: "Your guide through the case presentation.",
      alt: "Illustrated portrait of Laura Narume, Pactum analyst (fictional character)",
    },
    titulo: "See a month-end close from start to finish.",
    cta: { rotulo: "Explore the Campus Horizonte case", href: casoHorizonte.inicio },
  },
  rodape: {
    assinatura: "Clarity to monitor. Evidence to act.",
    links: [
      { id: "landing", rotulo: "Landing page", href: "https://github.com/Lucas-Ibanez/pactum.ai" },
      { id: "mvp", rotulo: "Horizonte case · MVP", href: "https://github.com/Lucas-Ibanez/pactum" },
      {
        id: "linkedin",
        rotulo: "LinkedIn",
        href: "https://www.linkedin.com/in/lucas-gabriel-ibanez/",
      },
    ],
    nota: "Synthetic data, documents and actors.",
  },
} as const satisfies ConteudoLanding;
