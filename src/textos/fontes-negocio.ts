type FonteConferida = { id: string; nome: string; href: string; nota: string };

export const fontesNegocio: Record<"en" | "pt-BR", readonly FonteConferida[]> = {
  "pt-BR": [
    {
      id: "bnef-us",
      nome: "BNEF · capacidade dos EUA",
      href: "https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/",
      nota: "29/07/2026: projeta 118 GW em 2030 e 194 GW em 2035; identifica 52 dos 100 maiores projetos como estreantes, somando 87 GW. O cenário alto de 230 GW é hipótese do modelo.",
    },
    {
      id: "bnef-emea",
      nome: "BNEF · EMEA",
      href: "https://about.bnef.com/insights/data-centers/emea-data-center-outlook-5-things-to-know/",
      nota: "25/09/2026: 53,1 GW são capacidade de pico em 2035; a demanda média prevista é 28 GW. Capacidade e consumo médio não são intercambiáveis.",
    },
    {
      id: "synergy",
      nome: "Synergy · participação hyperscale",
      href: "https://www.srgresearch.com/articles/hyperscale-data-center-count-hits-1136-average-size-increases-us-accounts-for-54-of-total-capacity",
      nota: "19/03/2025: os 54% referem-se à capacidade hyperscale em carga crítica de TI no fim de 2024. Aplicar 55% a todos os campi grandes de 2035 é uma extrapolação própria.",
    },
    {
      id: "fas",
      nome: "FAS · acordos com benefícios comunitários",
      href: "https://fas.org/publication/data-center-community-benefit-agreements/",
      nota: "11/08/2026: a pesquisa localizou oito acordos assinados com disposições de benefícios; só o de Lancaster estava integralmente público. Isso não demonstra que só existam oito acordos no mercado.",
    },
    {
      id: "njeda",
      nome: "NJEDA · assistência a municípios",
      href: "https://www.njeda.gov/datacenterta/",
      nota: "A biblioteca oferece assistência e uma minuta do programa Emerge adaptável a data centers. Não comprova padrão obrigatório de monitor independente para todos os acordos do estado.",
    },
    {
      id: "vanta",
      nome: "Vanta · anúncio de ARR",
      href: "https://www.vanta.com/resources/vanta-crosses-300m-in-arr-as-growth-accelerates",
      nota: "29/04/2026: a própria empresa declara mais de US$ 300 mi de ARR e 16 mil clientes. Dividir esses valores resulta em cerca de US$ 19 mil; não é um ACV de contrato declarado pela Vanta.",
    },
    {
      id: "ecovadis",
      nome: "EcoVadis · relatório de propósito",
      href: "https://resources.ecovadis.com/whitepapers/purpose-report-2025",
      nota: "03/05/2026: rede declarada de 175 mil empresas avaliadas, com 25 mil novas. Empresas avaliadas não equivalem a assinantes pagantes ou receita.",
    },
    {
      id: "gresb",
      nome: "GRESB · padrão para data centers",
      href: "https://www.gresb.com/insights/gresb-june-update-introducing-the-data-center-standard-and-assessment-gresb-portal-closes-july-1/",
      nota: "30/06/2026: apresenta o padrão e a avaliação de data centers com a iMasons. É benchmark de sustentabilidade, não comprovação de cláusulas específicas da Pactum.",
    },
    {
      id: "uptime",
      nome: "Uptime Institute · reconhecimento de projetos",
      href: "https://connect.uptimeinstitute.com/about-ui/press-releases/khazna-awarded-uptime-tier-iii-certification-of-design-documents-for-ajman-uae-facility",
      nota: "24/02/2026: declara mais de 4 mil reconhecimentos em mais de 122 países. Não equiparar esse total a 4 mil campi únicos ou certificações Tier únicas; a organização também reconhece M&O e Efficient IT.",
    },
    {
      id: "procore",
      nome: "Procore · resultados de 2025",
      href: "https://www.businesswire.com/news/home/20260212491358/en/Procore-Announces-Fourth-quarter-and-Full-Year-2025-Financial-Results",
      nota: "12/02/2026: receita de US$ 1,323 bi, margem não-GAAP de 84% (GAAP: 80%), retenção bruta de 95% e líquida de 106%. Margem não-GAAP não é comparação direta com o orçamento de custos da Pactum.",
    },
    {
      id: "bls",
      nome: "BLS · arquivo salarial",
      href: "https://www.bls.gov/news.release/archives/ocwage_04022025.htm",
      nota: "O arquivo de maio/2024 confirma US$ 50,08/h para engenheiros ambientais; a página atual passou a US$ 51,50/h em maio/2025. O modelo mantém o input histórico. O custo carregado de US$ 75/h é hipótese própria.",
    },
    {
      id: "cleanview",
      nome: "Cleanview · mapa dinâmico",
      href: "https://www.cleanview.co/data-centers/us",
      nota: "A página confirma 140 campi planejados de pelo menos 1 GW, mas cabeçalho e FAQ mostravam 1.703 e 1.708 campi em atualizações de 01–02/12/2026. Os 1.705 do documento são um snapshot, não contagem atual auditada.",
    },
  ],
  en: [
    {
      id: "bnef-us",
      nome: "BNEF · US capacity",
      href: "https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/",
      nota: "July 29, 2026: projects 118 GW in 2030 and 194 GW in 2035; identifies 52 of the 100 largest projects as first-time developers, totaling 87 GW. The 230 GW high case is a model hypothesis.",
    },
    {
      id: "bnef-emea",
      nome: "BNEF · EMEA",
      href: "https://about.bnef.com/insights/data-centers/emea-data-center-outlook-5-things-to-know/",
      nota: "September 25, 2026: 53.1 GW is peak capacity in 2035; projected average demand is 28 GW. Capacity and average consumption are not interchangeable.",
    },
    {
      id: "synergy",
      nome: "Synergy · hyperscale share",
      href: "https://www.srgresearch.com/articles/hyperscale-data-center-count-hits-1136-average-size-increases-us-accounts-for-54-of-total-capacity",
      nota: "March 19, 2025: 54% refers to hyperscale critical IT load capacity at year-end 2024. Applying 55% to all large campuses in 2035 is the model’s own extrapolation.",
    },
    {
      id: "fas",
      nome: "FAS · community-benefit provisions",
      href: "https://fas.org/publication/data-center-community-benefit-agreements/",
      nota: "August 11, 2026: researchers located eight signed agreements with benefit provisions; only Lancaster’s was fully public. This does not establish that only eight agreements exist in the market.",
    },
    {
      id: "njeda",
      nome: "NJEDA · municipal assistance",
      href: "https://www.njeda.gov/datacenterta/",
      nota: "The library offers assistance and an Emerge program template adaptable to data centers. It does not establish mandatory independent monitoring for every agreement in the state.",
    },
    {
      id: "vanta",
      nome: "Vanta · ARR announcement",
      href: "https://www.vanta.com/resources/vanta-crosses-300m-in-arr-as-growth-accelerates",
      nota: "April 29, 2026: the company reports over US$300m ARR and 16,000 customers. Dividing the figures yields roughly US$19,000; this is not a contract ACV reported by Vanta.",
    },
    {
      id: "ecovadis",
      nome: "EcoVadis · purpose report",
      href: "https://resources.ecovadis.com/whitepapers/purpose-report-2025",
      nota: "May 3, 2026: a self-reported network of 175,000 rated companies, with 25,000 new companies. Rated companies are not equivalent to paying subscribers or revenue.",
    },
    {
      id: "gresb",
      nome: "GRESB · data center standard",
      href: "https://www.gresb.com/insights/gresb-june-update-introducing-the-data-center-standard-and-assessment-gresb-portal-closes-july-1/",
      nota: "June 30, 2026: introduces the data center standard and assessment with iMasons. This is a sustainability benchmark, not proof of individual Pactum obligations.",
    },
    {
      id: "uptime",
      nome: "Uptime Institute · project awards",
      href: "https://connect.uptimeinstitute.com/about-ui/press-releases/khazna-awarded-uptime-tier-iii-certification-of-design-documents-for-ajman-uae-facility",
      nota: "February 24, 2026: reports over 4,000 awards in over 122 countries. Do not equate this total with 4,000 unique campuses or unique Tier certifications; the organization also recognizes M&O and Efficient IT.",
    },
    {
      id: "procore",
      nome: "Procore · 2025 results",
      href: "https://www.businesswire.com/news/home/20260212491358/en/Procore-Announces-Fourth-quarter-and-Full-Year-2025-Financial-Results",
      nota: "February 12, 2026: US$1.323bn revenue, 84% non-GAAP gross margin (GAAP: 80%), 95% gross retention and 106% net retention. Non-GAAP margin is not directly comparable with Pactum’s cost budget.",
    },
    {
      id: "bls",
      nome: "BLS · wage archive",
      href: "https://www.bls.gov/news.release/archives/ocwage_04022025.htm",
      nota: "The May 2024 archive confirms US$50.08/hour for environmental engineers; the current page moved to US$51.50/hour for May 2025. The model retains the historical input. The US$75 loaded hourly cost is its own assumption.",
    },
    {
      id: "cleanview",
      nome: "Cleanview · dynamic map",
      href: "https://www.cleanview.co/data-centers/us",
      nota: "The page confirms 140 planned campuses of at least 1 GW, but its header and FAQ showed 1,703 and 1,708 campuses in December 1–2, 2026 updates. The document’s 1,705 is a snapshot, not an audited current count.",
    },
  ],
};
