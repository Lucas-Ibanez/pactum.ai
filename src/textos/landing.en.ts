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
      { rotulo: "Who it serves", href: "#para-quem" },
      { rotulo: "Pricing", href: "#preco" },
      { rotulo: "Why 2035", href: "#por-que-2035" },
      { rotulo: "News", href: "/2035" },
    ],
    cta: { rotulo: "View the Horizonte case", href: "/demo" },
  },
  hero: {
    titulo: "Commitments in operation.",
    subtitulo:
      "Pactum monitors agreements between data center campuses and their communities: turning each clause into a verifiable rule, gathering evidence and showing who can act.",
    ctaPrincipal: { rotulo: "Explore the Campus Horizonte case", href: "/demo" },
    ctaSecundario: { rotulo: "How it works", href: "#como-funciona" },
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
    passos: [
      {
        n: "01",
        titulo: "Specify",
        texto:
          "Each clause becomes an executable rule, with a source, period and unit, approved by the parties.",
        link: { rotulo: "See it in the case", href: "/demo?evento=E00" },
      },
      {
        n: "02",
        titulo: "Monitor",
        texto: 'Evidence arrives from each source. Missing data never becomes "within the limit".',
        link: { rotulo: "See it in the case", href: "/demo?evento=E01" },
      },
      {
        n: "03",
        titulo: "Route",
        texto:
          "Who can act, by when, and how to challenge a finding. Findings are reviewed, not erased.",
        link: { rotulo: "See it in the case", href: "/demo?evento=E05" },
      },
      {
        n: "04",
        titulo: "Preserve",
        texto:
          "When an asset changes hands, its obligations and outstanding issues remain visible.",
        link: { rotulo: "See it in the case", href: "/demo?evento=E14" },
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
  paraQuem: {
    titulo: "One service, three sides of the same agreement.",
    papeis: [
      {
        rotulo: "Who pays",
        titulo: "Campus owner",
        texto: "Pays for monitoring. Cannot erase findings.",
      },
      {
        rotulo: "Who uses it",
        titulo: "Commitments lead",
        texto: "Sees what was promised, what is evidenced and what is missing.",
      },
      {
        rotulo: "Who examines it",
        titulo: "Municipality, foundation and expert",
        texto: "Access the rule, evidence and history behind each decision.",
      },
    ],
  },
  preco: {
    titulo: "Who pays, and how much.",
    plano: {
      valor: "US$120,000",
      unidade: "per agreement, per year",
      implantacao: "+ US$60,000 for one-time setup",
    },
    comparacao: {
      titulo: "The Horizonte case, over three years",
      sem: {
        rotulo: "Without Pactum",
        valor: "US$250,000/year",
        detalhe: "coordination, collection, verification and documentation",
      },
      com: {
        rotulo: "With Pactum",
        valor: "US$190,000/year",
        detalhe: "subscription + US$50,000 kept in-house + setup spread over three years",
      },
    },
    quandoNaoVale:
      "When it is not worth it: if current monitoring costs up to US$190,000 a year, there are no savings.",
    mercado: {
      titulo: "Potential scale",
      linhas: [
        { contratos: "100 agreements", receita: "US$12m/year" },
        { contratos: "1,000 agreements", receita: "US$120m/year" },
      ],
      ressalva:
        "Arithmetic hypothesis. The number of eligible agreements has not yet been established.",
    },
    nota: "Scenario values, in constant 2026 US dollars.",
    link: { rotulo: "See costs in the case", href: "/demo" },
  },
  porQue2035: {
    titulo: "Why now.",
    mudancas: [
      {
        titulo: "Long-term commitments",
        texto: "Campuses built in the past decade carry obligations lasting 15 or 20 years.",
        base: "In 2026, agreements such as Lancaster’s in the US already included water caps, installment contributions and a letter of credit.",
        tipo: "fact observed in 2026",
      },
      {
        titulo: "Rules tied to place",
        texto: "Some obligations change with local conditions, such as water scarcity.",
        base: "IEA projection (2025): around 1,200 TWh of data center electricity consumption in 2035.",
        tipo: "projection",
      },
      {
        titulo: "Assets that change hands",
        texto: "Campuses are sold and refinanced; their commitments need to follow.",
        base: "In 2026, an analysis of 10 executed agreements concluded that enforcement remained only theoretical.",
        tipo: "fact observed in 2026",
      },
    ],
    fontes: { rotulo: "Sources and assumptions", href: "/bastidores#fontes" },
  },
  noticia: {
    data: "December 2035",
    titulo: "The startup turning data center agreements into a verifiable routine",
    linha:
      "How Pactum began with a simple question: what did this campus promise, and who can prove it?",
    link: { rotulo: "Read the story", href: "/2035" },
  },
  fechamento: {
    titulo: "See a month-end close from start to finish.",
    cta: { rotulo: "Explore the Campus Horizonte case", href: "/demo" },
  },
  rodape: {
    assinatura: "Clarity to monitor. Evidence to act.",
    links: [
      { rotulo: "Demo", href: "/demo" },
      { rotulo: "News from 2035", href: "/2035" },
      { rotulo: "Behind the case", href: "/bastidores" },
      { rotulo: "Process video", href: "/bastidores#video" },
    ],
    nota: "Synthetic data, documents and actors.",
  },
} as const satisfies ConteudoLanding;
