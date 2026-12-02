// Complete English edition of Lucas’s December 2, 2026 business model.
import type { ConteudoNegocio } from "./negocio.pt-BR";

export const negocio = {
  capitulos: [
    {
      id: "resumo",
      titulo: "Executive summary",
      resumo:
        "The owner pays, the municipality selects, and scale depends on margin and broader scope.",
      conteudo: `Pactum is sustainable as a high-trust niche business: the campus owner pays US$120,000–400,000 per year for each monitored agreement, the municipality selects the monitor and the other parties use the service at no charge. With data centers alone, the 2035 SOM is about US$16 million in ARR. Venture scale requires broader scope per campus and entry into adjacent infrastructure.

| Question | This model's answer |
| --- | --- |
| Who pays | The campus owner or SPV, through a budget line specified in the agreement; the municipality selects and supervises; inspectors, the foundation, lenders and buyers use it at no charge |
| How much | US$60,000–140,000 setup and annual subscriptions of US$120,000 (Essential), US$230,000 (Expanded) or US$400,000 (Gigawatt); a US$50,000 continuity dossier per sale or refinancing |
| Market in 2035 | TAM of approximately US$207 million (data centers worldwide) · SAM of approximately US$42 million (US, EMEA and Brazil) · SOM of approximately US$16 million in ARR, around 70 agreements |
| Unit economics | 2028 cohort: 27% gross margin, 1.1x LTV/CAC and 55-month payback · 2035 cohort: 66%, 3.5x and 13 months |
| Distribution | Model clause and municipal appointment (40% of wins), portfolios (30%), transactions (15%), direct sales (10%) and technical partners (5%) |
| GTM | 2027 cost proof → 2028–29 Pennsylvania, New Jersey and Ohio → 2030–32 portfolios and transactions → 2033–35 open standard, Europe and Brazil |
| Capital | Approximately US$21 million in burn before positive EBITDA in 2035; approximately US$27 million raised across four rounds |

**Three critical conclusions.**

1. **The limit is the number of agreements, not capacity.** US capacity rises from 47 GW to 194 GW in ten years ([BNEF](https://about.bnef.com/?p=27751)), but is concentrated in a few hundred very large campuses. This requires high ACV, named-account sales and category expansion.
2. **2035 is a margin thesis.** Without fewer hours per obligation, the 2035 portfolio has a 39% margin and 2.1x LTV/CAC. Reusing rules, connectors and standardized data is what separates a company from a consultancy.
3. **Pactum can influence its own market.** Two of the three factors that change SAM most are institutional: how many agreements include a monitorable obligation and how many outsource monitoring. The model clause acts directly on both.`,
    },
    {
      id: "proposta",
      titulo: "What Pactum is",
      resumo:
        "The unit of sale is a monitored agreement linking rules, evidence, responsible parties and consequences.",
      conteudo: `Pactum turns an AI campus's commitments to its host community into obligations monitored for years: rule, evidence, responsible party and consequence remain connected, including when the asset changes owners. The source business model draws on the project's official thesis v4 and the "Why 2035" document; the author designates thesis v4 as the reference in any conflict.

| Element | Definition used in this model |
| --- | --- |
| Problem | The clause is in one document, consumption in another system, the receipt at the bank and enforcement rights with another party. Each unresolved issue requires rebuilding that connection |
| Solution | Specifies the obligation, supports it with third-party data, routes the authorized consequence and retains history through a change of ownership |
| Unit of sale | One monitored agreement per campus, with explicit scope |
| Initial offer | Setup + routine + consequence + continuity for a secured contribution and one water obligation |
| Why 2035 | A stock of 15–20-year agreements signed in 2026–2030, rules that change with local conditions, assets changing owners and standardized facility-level data |
| What Pactum is not | A social-license certifier, judge, custodian of funds or substitute for permitting |

**Conventions.** Values are in constant 2026 US dollars. The source model uses these labels: **[FACT]** source opened in its research · **[PROJECTION]** published estimate · **[INFERENCE]** analytical interpretation · **[ASSUMPTION]** unvalidated premise · **[SCENARIO]** the fictional 2035 case · **[DECISION]** a choice in this model, revisable by Lucas. No Pactum figure has been validated with a real client.`,
    },
    {
      id: "benchmarks",
      titulo: "Benchmarks: who already monetizes parts of the problem",
      resumo:
        "Nine references show how trust, contractual requirements and scope-based access can support the model.",
      conteudo: `No company found operates exactly within Pactum's scope, but nine real references show how each part of the model has already been priced, distributed or abandoned. The common pattern: in trust markets, the party requiring proof drives demand, and the party being checked pays.

| Reference | What it does and who pays | Figures reported in the model [FACT] | What Pactum adopts or avoids |
| --- | --- | --- | --- |
| [Boréalis → Irth Solutions](https://www.canadianlawyermag.com/cl-plus/deals/3638) | Commitments and stakeholder software for energy and infrastructure; the operator pays | Acquired on October 16, 2025 by Irth, a TPG-backed company ([CB Insights](https://www.cbinsights.com/company/borealis-1)) | Avoids: a debtor's tool does not become a record accepted by the other party. Signal: the niche is being consolidated by asset platforms that could be competitors and acquirers |
| [Vanta](https://www.businesswire.com/news/home/20260429269142/en/) | Compliance automation (SOC 2 and others); the audited company pays; the independent auditor charges separately | US$300 million ARR in April 2026 and 16,000 clients, about US$19,000 per client ([Sacra](https://sacra.com/c/vanta/)); more than 100 partner audit firms ([Vanta](https://www.vanta.com/partners/auditors)) | Adopts: separating evidence operations from the specialist opinion, and using the verifier network as a channel |
| [EcoVadis](https://ecovadis.com/trust-center/esma/) | Supplier sustainability ratings; both the party requiring the rating and the rated party subscribe | 175,000 companies assessed ([EcoVadis](https://ecovadis.com/)); more than 25,000 new companies in 12 months ([March 2026](https://resources.ecovadis.com/news-press/ecovadis-launches-peer-to-peer-community-to-turn-sustainability-insight-into-shared-progress)) | Adopts: demand originates with the requiring party (municipality, lender) and spreads through contractual requirements |
| [GRESB](https://www.gresb.com/a-new-sustainability-benchmark-for-data-centers/) | ESG benchmarking of real assets; managers participate because investors ask | 186 infrastructure managers and 805 assessments in 2025 ([UBS](https://www.ubs.com/ch/en/assetmanagement/insights/asset-class-perspectives/private-markets/articles/gresb-real-estate-and-infrastructure-assessments-2025.html)); a dedicated data center assessment in 2026, with iMasons | Adopts: investor-led demand. Avoids: a portfolio score does not substantiate a clause. Treat as a data partner |
| [Uptime Institute](https://uptimeinstitute.com/for-designers) | Tier certification of data centers by phase (design, construction, operations); the owner pays | More than 4,000 certifications in over 122 countries, under a standard created more than 30 years ago ([Uptime](https://pt.uptimeinstitute.com/TierCertification)) | Adopts: neutrality as a brand and certification by asset phase. Lesson: a standard takes decades to become a requirement |
| [Procore](https://procore.com/press/procore-announces-fourth-quarter-and-full-year-2025-financial-results) | Construction management; pricing by construction volume rather than user | US$1.32 billion revenue and 84% non-GAAP gross margin in 2025; 95% gross retention ([Reuters via iTiger](https://www.itiger.com/news/2614672845)); a seven-figure annual contract with a data center hyperscaler ([Q4 2025 call](https://finance.yahoo.com/news/procore-technologies-q4-earnings-call-070925281.html)) | Adopts: scope-based pricing and unlimited access; municipality, foundation and bank participate at no charge |
| [Ekati IEMA](https://monitoringagency.net/about) | Nonprofit agency monitoring a Canadian diamond mine; the operator funds it and directors are independent | A budget of about 600,000 per year paid by BHP in 2009 ([presentation](https://emrlibrary.gov.yk.ca/emrlibrary/Northern%20Latitudes%20Mining%20Reclamation%20Workshop/2009/Documents/13.pdf)); active since 1997 and after three mine sales, most recently in 2023 ([2021 report](https://monitoringagency.net/wp-content/uploads/2021/11/IEMA-2021_Techical-web.pdf), [GNWT](https://www.gov.nt.ca/ecc/en/ekati-wemp-report-2023)) | Evidence of durability and pricing: monitoring paid for by the obligated party survived ownership changes for 29 years |
| [Build](https://thenextweb.com/news/build-8-5m-agentic-real-estate-ai-infrastructure), [Pulley](https://www.citybiz.co/?p=936101), [GridCare](https://siliconangle.com/?p=756344) | Startups helping data centers advance development (diligence, permits, grid connection); the developer pays | US$8.5 million seed led by Index, selling as a service; US$64 million for Pulley, whose clients include Meta and Equinix; US$64 million Series A for GridCare | Indicates interest from leading VCs in technology-enabled services sold to Pactum's buyer |
| Carbon accounting ([2025 consolidation](https://sustainabletechpartner.com/?p=15580)) | Emissions software; voluntary or regulatory demand | In 2025, Diligent transferred its carbon clients to Persefoni, SGS acquired Sami, and several startups struggled to raise capital and sell | Avoids: reliance on voluntary ESG. Pactum is anchored in an enforceable contractual obligation |

**Interpretation [INFERENCE].** Three patterns guide the model. First, the party that verifies does not decide or impose requirements: Vanta does not audit, and EcoVadis is required by the buyer. Second, scope-based pricing with free access for the other parties, as at Procore, increases switching costs without creating new payers. Third, voluntary demand disappears when regulation retreats; contractual demand lasts, as Ekati illustrates.

The closest competitor remains IDCA's community certification program, launched on November 9, 2026 and recorded in the project's gap-closing work. Its unit is the project's score; Pactum's is the clause with a consequence.`,
    },
    {
      id: "cases-gtm",
      titulo: "GTM cases: what worked and how to adapt it",
      resumo:
        "The strongest channels begin with those who can require proof and distribute a service across accounts.",
      conteudo: `The five cases below grew because someone with the power to require adoption put the product in the path of the payer. Pactum adapts that logic: its primary channel is the agreement clause itself, rather than lead generation.

| Case | What worked | Evidence [FACT] | Adaptation at Pactum |
| --- | --- | --- | --- |
| Vanta | Turned compliance into a sales enabler: without SOC 2, the client loses contracts. Separated software from the auditor and made auditors a channel | From US$10 million to US$100 million ARR in two years, US$200 million in another 15 months and US$300 million nine months later ([Vanta profile on Komo](https://komo.ai/directory/vanta)); the CEO describes the product as helping the auditor, without auditing the company ([Sacra](https://sacra.com/chat/h/5662fea3-6bc5-40c8-be03-f22bc0114039/)) | Position Pactum as enabling local approval, financing and asset sales. An accredited network of engineering and verification firms performs technical work and refers clients |
| EcoVadis | The requiring party (buyer) subscribes and brings in assessed parties (suppliers), who also pay | Two-sided model described by the company ([EcoVadis](https://ecovadis.com/trust-center/esma/)); 175,000 assessed companies | Municipalities and lenders are the "requesters": they require independent monitoring in the agreement; the owner pays |
| Carta | First convinced those distributing to many clients: investors and law firms | The initial strategy was to win investors who would bring Carta to several founders ([Unusual Ventures](https://www.unusual.vc/?p=649)); investors with 11–50 portfolio companies on the platform were 21 times more likely to buy fund administration ([Sacra](https://sacra.com/c/carta/)) | Infrastructure managers and agreement-drafting law firms are distribution nodes. Private equity accounted for 80–90% of completed data center acquisitions since 2021 ([Synergy via The Register](https://www.theregister.com/2025/01/14/2024_datacenter_deals/)) |
| Procore | Value-based pricing (construction volume), with unlimited users so owner, contractor and subcontractors all participate | 95% gross and 106% net retention in 2025 ([Reuters via iTiger](https://www.itiger.com/news/2614672845)); pricing by volume, not seat ([Q4 2025 call](https://www.aol.com/articles/procore-pcor-q4-2025-earnings-234110844.html)) | Scope-based pricing and free access: every party using the record increases switching costs without becoming a new payer |
| Uptime and GRESB | A neutral standard becomes a market requirement and follows the asset through multiple phases | Uptime: more than 4,000 certifications; GRESB: data infrastructure participation doubled at fund level in 2025 ([GRESB](https://www.gresb.com/insights/gresb-2025-benchmarks-reflect-industry-maturity-and-continued-progress-toward-responsible-investing/)) | Publish an open specification for obligation records; integrate with GRESB's data center assessment; charge by phase (signing, construction, operation, transfer) |
| Counterexample: voluntary carbon | Depended on voluntary demand and rules that retreated | Consolidation and fundraising difficulties in 2025 ([Sustainable Tech Partner](https://sustainabletechpartner.com/?p=15580)) | Do not sell "ESG": sell compliance with an already signed obligation that has a consequence |

**Five GTM principles for Pactum [DECISION]:**

1. **The clause is the channel.** Sell first to those drafting the agreement (municipalities, legal advisers, state hubs), so the owner buys to fulfill an obligation. A precedent exists: FERC's environmental contractor is selected by the agency and paid by the applicant ([FERC](https://ferc.gov/sites/default/files/2020-04/tpc-handbook.pdf)).
2. **Enter through portfolio owners.** A framework agreement with an infrastructure manager covers multiple campuses, as investors did for Carta.
3. **Do not charge those checking.** Municipalities, foundations, lenders and buyers have free access; independence depends on it.
4. **Separate operations from specialist opinions.** Pactum operates rules, evidence and routing; accredited specialists sign work that requires technical expertise.
5. **Build the standard slowly and openly.** Public specification, portable history and integration with existing standards rather than locking in data.`,
    },
    {
      id: "pagador",
      titulo: "Who pays, who selects and who uses it",
      resumo:
        "Separating payer from selector supports independence and defines the ideal customer.",
      conteudo: `The campus owner pays through a monitoring budget line in the agreement; the municipality or the body named in the instrument selects Pactum and can replace it; inspectors, the beneficiary foundation, lenders and future buyers use it free of charge. Separating who pays from who selects is what makes a finding credible.

| Role | Who | Why they participate | Pays? |
| --- | --- | --- | --- |
| Payer | Campus owner or owning SPV | Meet the clause, spend less than the current combination and have an accepted history at sale or refinancing | Yes: setup + subscription |
| Selects and supervises | Municipality or committee specified in the agreement | Monitoring paid by the owner, without relying on self-reporting | No |
| Users | Inspector, foundation, lender, buyer, technical specialist | The same record, with different permissions | No (lenders and buyers may pay for future products) |
| Beneficiaries | Residents and entities named in the agreement | Receive the benefit due and a channel for challenges | Never |
| Channel | Infrastructure managers, advisers, verification firms | Standardize portfolios and reduce their own work | No; refer clients or perform the technical work |

**A payer different from the selector already exists [FACT].**

| Precedent | Who selects | Who pays |
| --- | --- | --- |
| FERC environmental contractors for pipelines and hydropower ([handbook](https://ferc.gov/sites/default/files/2020-04/tpc-handbook.pdf); [16 U.S.C. § 797d](https://www.law.cornell.edu/uscode/text/16/797d)) | The director of FERC's project office, who also supervises | License applicant |
| Independent engineer in project finance ([entry](https://en.wikipedia.org/wiki/Independent_engineer)) | Lender | Developer or owner |
| Ekati mine monitoring agency, since 1997 ([IEMA](https://monitoringagency.net/about)) | Board including governments and Indigenous peoples | Mine operator |
| New York Community Investment Framework guide (project document, R10) | Municipality selects the adviser | Developer deposits the funds |
| EcoVadis assessments ([EcoVadis](https://ecovadis.com/trust-center/esma/)) | Requiring buyer | Buyer and assessed supplier |

**Ideal customer in 2035 [ASSUMPTION].** Owner of a campus of at least 150 MW, with an executed agreement or one under negotiation, at least two material obligations (one payment and one physical obligation), a consequence mechanism (such as a letter of credit), a term of at least ten years and possible access to third-party data. Priority order:

1. **First-time giga-campus developers.** Of the 100 largest announced US projects, 52 belong to companies that have never built a data center, totaling 87 GW ([BNEF](https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/)). They have limited compliance infrastructure and need credibility with the municipality and bank.
2. **Operators controlled by infrastructure funds.** BNEF projects 138 GW in non-hyperscaler hands versus 57 GW for hyperscalers in 2035, around 70% of the total ([BNEF](https://about.bnef.com/?p=26523)). These are portfolios, favoring framework agreements.
3. **Hyperscalers.** They have in-house teams and buy later, when the municipality requires an independent monitor or the standard is established.

**Outside the target profile:** small campuses outside portfolios, agreements without material obligations, jurisdictions without access to third-party data and requests for a favorable "seal".

**Why the owner pays.** Four triggers, strongest to weakest: (1) the clause requires it; (2) total cost falls from US$250,000 to US$190,000 in annual equivalents in the thesis scenario, although this does not apply to every agreement; (3) a lender or buyer requires history for diligence; (4) public obligations grow. Around 38 states offer data center incentives tied to investment and job targets, and Virginia's exemption cost US$1.6 billion in fiscal 2025 ([Bloomberg Law](https://news.bloomberglaw.com/crypto/data-centers-won-billions-in-tax-breaks-some-states-are-balking); [Bloomberg Law, June 2026](https://news.bloomberglaw.com/us-law-week/data-center-tax-breaks-at-risk-as-states-rethink-cost-and-impact)). An incentive under scrutiny creates more obligations to substantiate, but remains outside the initial offer.`,
    },
    {
      id: "receita",
      titulo: "Revenue model and pricing",
      resumo:
        "Three recurring scope-based packages, setup and continuity, without compensation tied to findings.",
      conteudo: `Revenue recurs per monitored agreement, through three scope-defined packages, plus separately charged setup and continuity events. No line depends on the test result, fund value or size in MW. The Essential package preserves the thesis v4 scenario: US$60,000 setup and US$120,000 per year.

| Revenue line | Price (2026 US$) | Nature | Rationale [ASSUMPTION] |
| --- | --- | --- | --- |
| Setup | 60,000 (Essential) · 90,000 (Expanded) · 140,000 (Gigawatt) | One-time | Inventory, records, access and starting position; must cover its own cost, never be a giveaway |
| Essential subscription | 120,000/year | Recurring | Up to three equivalent obligations: contribution, guarantee and one physical obligation |
| Expanded subscription | 230,000/year | Recurring | Four to seven obligations (water, flexible energy, noise, local employment, contributions) |
| Gigawatt subscription | 400,000/year | Recurring | Eight to twelve obligations across multiple instruments (community agreement, state incentive, lender commitments) |
| Portfolio discount | 10%–20% for five or more agreements with the same owner or manager | Adjustment to recurring revenue | Exchanges discount for standardized clauses and access that lower cost to serve |
| Continuity dossier | 50,000 per sale or refinancing | Event, outside ARR | Provides obligations, unresolved issues and access for diligence; the seller or refinancing party pays |
| Extraordinary work | Time and materials, capped | On demand | Expert analysis, complex challenges, additional visits; specialist cost passed through plus 15% |

**What Pactum does not charge [DECISION].** A percentage of the fund, a success fee, pricing by MW or by user. MW-based pricing would charge about 35 times the cost of serving a giga-campus (the project's \`pacto_model.py\` model) and resemble a levy on construction. A percentage or success fee would incentivize favorable findings. Per-user access would exclude the municipality and foundation that give the record credibility.

**Three pricing tests.**

1. **Against the alternative.** In the thesis scenario, the current combination costs US$250,000 per year and Pactum US$190,000 in annual equivalents (subscription, retained in-house costs and amortized setup). Pactum's cost advantage only exists when the alternative exceeds US$190,000; below that there is no saving.
2. **Against what it protects.** Over 15 years, Essential totals US$1.86 million, around 1.9% of US$100 million in community investment (100 MW at New York's US$1 million/MW reference). Gigawatt totals US$6.1 million, about 0.6% of US$1 billion at a 1 GW campus using the same reference.
3. **Against real references.** The Ekati mine agency cost about 600,000 per year in 2009 to monitor an entire mine ([IEMA](https://emrlibrary.gov.yk.ca/emrlibrary/Northern%20Latitudes%20Mining%20Reclamation%20Workshop/2009/Documents/13.pdf)). A traditional SOC 2 audit cost US$50,000–100,000 for a simpler object ([Sacra](https://sacra.com/chat/h/5662fea3-6bc5-40c8-be03-f22bc0114039/)). Pactum's packages fall in the same order of magnitude.

**How to validate pricing.** In the 2027 pilots, send differently priced proposals for equivalent scopes and measure actual hours per obligation. Pricing only holds if Essential's margin exceeds 45% by 2031.`,
    },
    {
      id: "mercado",
      titulo: "Market size: TAM, SAM and SOM in 2035",
      resumo:
        "The market is counted in agreements: around US$207 million TAM and US$42 million SAM in the model.",
      conteudo: `With data centers alone, Pactum's market is small and concentrated: about US$207 million per year in global TAM, US$42 million in SAM and US$16 million in achievable ARR by 2035. The bottleneck is not installed capacity, which quadruples in the US, but the number of agreements: capacity is concentrated in a few hundred very large campuses. Venture scale requires broader scope per campus and entry into adjacent infrastructure.

| Layer | Definition | Agreements | Annual revenue in 2035 (US$) |
| --- | --- | --: | --: |
| TAM | All campuses of at least 150 MW worldwide, full scope, with no adoption filter | Approximately 830 | Approximately 207 million (198 million recurring + setup + events) |
| SAM | US, EMEA and Brazil; agreements with a monitorable operating obligation and independent monitoring | Approximately 170 | Approximately 42 million (scenarios: 8 million–170 million in ARR) |
| SOM | Around 40% of SAM, a category reference position | Approximately 70 | Approximately 16 million in ARR; approximately 17.5 million in revenue |

**How US SAM was calculated (base case).** A bottom-up method per agreement, the unit of sale; capacity is used only to count campuses.

| Step | Value | Result | Basis |
| --- | --: | --: | --- |
| US installed capacity in 2035 | 194 GW | 194 GW | [PROJECTION] BNEF, July 2026; the December 2025 projection was 106 GW ([BNEF](https://about.bnef.com/?p=26523)) |
| Share in campuses of at least 150 MW | 75% | 146 GW | [ASSUMPTION] the pipeline is dominated by giga-campuses: 140 planned campuses of at least 1 GW ([Cleanview](https://www.cleanview.co/data-centers/us)) |
| Average size of these campuses | 400 MW | Approximately 364 campuses | [ASSUMPTION] Cleanview tracks 1,705 campuses of all sizes in the US as of December 2026 |
| Material agreements per campus | 1.25 | Approximately 455 | [ASSUMPTION] different phases and jurisdictions |
| With a monitorable operating obligation | 60% | Approximately 273 | [ASSUMPTION] FAS found only eight executed agreements in 2026 ([FAS](https://fas.org/publication/data-center-community-benefit-agreements/)), but New Jersey created a statewide standard ([NJEDA](https://www.njeda.gov/?p=48891)) and more than 100 localities approved moratoriums ([FAS/PIRG](https://fas.org/wp-content/uploads/2026/09/Before-Breaking-Ground.pdf)) |
| Hire independent monitoring | 55% | Approximately 150 | [ASSUMPTION] precedents from FERC, independent engineers and Ekati |
| Market-average ACV | US$239,500 | Approximately US$36 million | Mix of 30% Essential, 45% Expanded and 25% Gigawatt |

EMEA adds around 17 agreements (53.1 GW in 2035 according to [BNEF](https://about.bnef.com/insights/clean-energy/emea-data-center-outlook-5-things-to-know/), with less of a community-agreement tradition), and Brazil around 3 (an assumption of approximately 5 GW). TAM scales the US to the world using the US share of about 54% of hyperscale capacity ([Synergy](https://www.techinsights.com/blog/hyperscale-data-center-count-hits-1136-average-size-increases-us-accounts-54-total-capacity)) and removes adoption filters. The order of magnitude confirms the project's thesis: 100 contracts generate around US$12 million–24 million per year, and data centers alone do not reach US$1 billion.

Capacity and size depend on the market; the two highlighted bars depend on what agreements require, and Pactum's model clause can move them.

**Levers for venture scale [ASSUMPTION, not added to SAM].**

| Lever | Calculation | Additional ARR in 2035 |
| --- | --- | --: |
| Full campus scope (incentives, large-load tariffs, lender commitments) | Average ACV rises from US$225,000 to US$380,000 across approximately 70 agreements | +US$10.5 million |
| Adjacent US infrastructure (renewables and batteries) | More than 1 TW of solar, wind and storage between 2026 and 2036 ([BNEF](https://about.bnef.com/?p=27751)): approximately 6,700 projects of 150 MW × 40% with an agreement × 30% outsourcing × US$45,000 = US$36 million SAM; 30% share | +US$10.9 million |
| Products for requiring parties (lenders and buyers) | 40 institutions × US$120,000, following EcoVadis's two-sided model | +US$4.8 million |
| Latin America and mining | No source for the flow of compensation obligations; remains qualitative | — |

With the three quantified levers, 2035 ARR reaches around US$41 million. Exceeding US$100 million requires Pactum to become the obligations layer for physical infrastructure generally, an assumption without a measured market.`,
    },
    {
      id: "unit-economics",
      titulo: "Unit economics",
      resumo: "Cost to serve must fall: the 2035 cohort assumes a 66% margin and 13-month payback.",
      conteudo: `Per contract, Pactum only becomes healthy when cost to serve falls: in 2028, LTV/CAC is 1.1x and payback is 55 months; in 2035, with reuse of rules and connectors, they reach 3.5x and 13 months. This makes 2035 a margin thesis, not just a volume thesis. All figures are [ASSUMPTION], calculated in the attached model.

| Metric per contract | 2028 cohort | 2031 cohort | 2035 cohort | Market reference [FACT] |
| --- | --: | --: | --: | --- |
| Average ACV (package mix) | US$120,000 | US$162,000 | US$226,000 | Vanta: approximately US$19,000 per client; Procore: 2,710 clients above US$100,000 ([Procore](https://www.businesswire.com/news/home/20260212491358/en/)) |
| Setup (margin) | US$60,000 (1,000) | US$72,000 (23,000) | US$90,000 (48,000) | — |
| Hours per year in Essential | 500 | 345 | 225 | — |
| Gross margin | 27% | 52% | 66% | SaaS with services: 72%; pure SaaS: 82% ([SaaSRise](https://saasrise.com/blog/saas-benchmark-report-2026)); Procore: 84% |
| CAC (sales and marketing per new contract) | US$150,000 | US$210,000 | US$213,000 | — |
| Sales and marketing per US$1 of new ARR | 1.25 | 1.30 | 0.95 | Median of 1.63 in 2025 ([Benchmarkit via Digital Applied](https://www.digitalapplied.com/blog/saas-marketing-statistics-2026-data-points-trends?es_p=4880540)) |
| CAC payback | 55 months | 27 months | 13 months | Median of 21 months in 2025 ([KeyBanc via SaaStr](https://saastr.com/keybancs-2026-ai-x-software-survey-24-growth-only-6-at-the-rule-of-40-and-43-of-vendors-watching-customers-vibe-code-their-product)) |
| Annual contract loss | 5% | 5% | 5% | Enterprise approximately 5% ([SaaSRise](https://saasrise.com/blog/saas-benchmark-report-2026)); Procore retains 95% |
| LTV (12 years, 12% discount rate) | US$166,000 | US$422,000 | US$757,000 | — |
| LTV/CAC | 1.1x | 2.0x | 3.5x | Enterprise sales: approximately 3.0x ([SaaSRise](https://saasrise.com/blog/saas-benchmark-report-2026)) |

**Where cost to serve comes from.** For Essential in 2035: 225 hours at US$75/hour (US$16,900), external specialists (US$8,000), two visits (US$10,000), platform and data (US$8,000), and liability insurance with a legal reserve (4% of ACV, US$4,800), totaling US$47,700. In 2028 the same package costs US$87,000, consistent with the US$90,000 in thesis v4. The US$75 hourly rate starts from BLS medians for environmental scientists (US$39.53/hour, [BLS](https://www.bls.gov/ooh/life-physical-and-social-science/environmental-scientists-and-specialists.htm)) and environmental engineers (US$50.08/hour, [BLS](https://www.bls.gov/ooh/architecture-and-engineering/environmental-engineers.htm)), with 40% employment overhead and a fraction of legal-specialist time.

**Critical interpretation.**

- Improvement depends on hours per obligation falling from 80 to 35 (−56%), a more conservative premise than \`pacto_model.py\` (80 to 25). If cost to serve stays at its 2028 level, the 2035 portfolio has a 39% margin and 2.1x LTV/CAC; at the 2031 level, 55% and 2.9x.
- 2035 CAC assumes above-median sales efficiency because some wins come through clauses and framework agreements. At median efficiency (US$1.63 per US$1 of new ARR), CAC rises to US$368,000, payback to 30 months and LTV/CAC to 2.1x.
- Support for challenges, independence controls and insurance belong in cost of services; they cannot be cut to improve margin.
- The 66% margin is below pure software: Pactum is a technology-enabled service and should be evaluated that way, like Build, which sells a service and raised seed funding from Index.`,
    },
    {
      id: "distribuicao",
      titulo: "Distribution: channels, fits and funnel",
      resumo:
        "Clauses, portfolios and transactions must deliver 85% of wins to support the projected funnel.",
      conteudo: `In a market of a few hundred high-value agreements, Pactum sells by named account and through those drafting the contract, rather than through lead volume. In the base case, 85% of 2035 wins come through a clause, portfolio or transaction; below 70%, the funnel does not work.

| Channel | How it generates demand | Evidence [FACT] | Share of 2035 wins [ASSUMPTION] | Starts in |
| --- | --- | --- | --: | --- |
| Model clause and municipal appointment | Municipality or adviser requires an independent monitor; Pactum reaches the shortlist | FERC precedent; New Jersey offers template documents to municipalities ([NJEDA](https://www.njeda.gov/?p=48891)); FAS recommends independent monitoring ([FAS](https://fas.org/publication/data-center-community-benefit-agreements/)) | 40% | 2027 |
| Portfolio framework agreement | Infrastructure manager or developer standardizes multiple campuses | Private equity closed 80–90% of data center acquisitions since 2021 ([The Register](https://www.theregister.com/2025/01/14/2024_datacenter_deals/)) | 30% | 2030 |
| Transaction moment | A continuity dossier for a sale or refinancing becomes an entry point for a subscription | More than 100 data center transactions from January to November 2025 ([S&P via ITPro](https://www.itpro.com/infrastructure/data-centres/data-center-investment-reached-a-record-usd61-billion-this-year)) | 15% | 2030 |
| Direct named-account sales | Outreach to first-time developers and industry events | 52 of the 100 largest US projects are by first-time developers ([BNEF](https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/)) | 10% | 2028 |
| Technical partners | Engineering and verification firms refer clients and perform specialist work | Partner referrals are the most efficient channel (1.3x versus 1.05x for prospecting and 0.78x for events) ([Ebsta/Pavilion](https://benchmarks.ebsta.com/hubfs/V3%202025%20Benchmark%20Report/2025_gtm_digest_-_sales_efficiency.pdf?hsLang=en)) | 5% | 2029 |

**The four fits** ([Brian Balfour](https://brianbalfour.com/four-fits-growth-framework)):

| Fit | Question | Pactum's answer | Status |
| --- | --- | --- | --- |
| Market–product | Is the problem real and urgent for the payer? | Agreement monitoring is still theoretical, agreements are hard even to find, and annual reports lack measurement | Strong assumption, without buyer validation |
| Product–channel | Does the product fit the channel? | The product is a contractual role; the natural channel is the contract and those drafting or financing it | Coherent; self-service and PLG do not fit |
| Channel–model | Does ACV pay for the channel? | US$120,000–400,000 ACV supports field sales; CAC of approximately US$210,000 only works above 60% margin | Conditional on falling cost to serve |
| Model–market | Does customer count times ACV reach scale? | Approximately 170 agreements in SAM × approximately US$240,000 = approximately US$42 million | Main bottleneck: requires expansion of scope and category |

**2035 funnel (annual, base case).** The top is not leads but events that force someone to decide who monitors the agreement: 44 new large-campus agreements, 20 sales or refinancings and 25 mandates being retendered. Of those 89 triggers, 50 qualify (material obligation and budget), 35 become proposals and 15 become contracts.

The proposal-to-contract conversion rate (43%) is more than twice the average new-customer B2B win rate of 19% ([Ebsta/Pavilion](https://benchmarks.ebsta.com/hubfs/V3%202025%20Benchmark%20Report/gtm_benchmarks_digital_report.pdf?hsLang=en)). It is only sustainable if Pactum is named in the clause or on the shortlist. At 19%, this would be around seven contracts per year and the 2035 SOM would fall by almost half.`,
    },
    {
      id: "gtm",
      titulo: "Go-to-market from 2027 to 2035",
      resumo: "Four phases with validation gates begin in Pennsylvania, New Jersey and Ohio.",
      conteudo: `GTM progresses through four phases, each allowing spending in the next phase only after a measurable gate is met. The sequence follows the case-study logic: first prove cost and acceptance with those drafting agreements, then scale through portfolio owners and transactions, and finally turn the method into an open standard.

If a gate is not met, repeat the phase with the same budget; gate 2 is decisive because it measures the reduction in hours underpinning the entire margin.

**Beachhead: Pennsylvania, New Jersey and Ohio [DECISION].**

| State | Why it enters first | Basis |
| --- | --- | --- |
| Pennsylvania | Third state by number of operating, under-construction or planned data centers (316); Lancaster has the executed, public community agreement used as the case's template | [Cleanview](https://www.cleanview.co/data-centers/us); [FAS](https://fas.org/publication/data-center-community-benefit-agreements/) |
| New Jersey | Statewide community-agreement standard and hub with template documents for municipalities since August 2026: a ready channel for the clause | [NJEDA](https://www.njeda.gov/?p=48891) |
| Ohio | Fifth state (292), with an incentive review underway that tends to create more conditions to substantiate | [Cleanview](https://www.cleanview.co/data-centers/us); [Bloomberg Law](https://news.bloomberglaw.com/us-law-week/data-center-tax-breaks-at-risk-as-states-rethink-cost-and-impact) |

Virginia (902) and Texas (859) are larger, but enter in phase 2: Virginia concentrates hyperscaler self-builds, and this research found no statewide community-agreement standard in Texas. Georgia also enters in phase 2 because Atlanta overtook Northern Virginia in capacity under construction in 2026 ([CBRE via Data Center Frontier](https://www.datacenterfrontier.com/site-selection/news/55401462/cbre-record-data-center-construction-fails-to-ease-capacity-constraints)). Brazil and Europe remain for phase 3, using already approved reporting rules (Redata and the European energy-efficiency directive, documented in the project).

**Positioning and messages.** "The independent engineer for community obligations," with the brand signature, "Compromissos em operação" (Commitments in operation).

| Audience | Message | Supporting evidence |
| --- | --- | --- |
| Owner | Approval, financing and sale without rebuilding years of documents, at a predictable cost | Thesis total-cost calculation; continuity dossier |
| Municipality | Monitoring paid by the owner and selected by you, using third-party data | FERC and Ekati precedents |
| Lender and buyer | What the asset owes and whether it is current, verified and portable | Versioned history and unresolved issues |

**Minimum team in 2027 [ASSUMPTION].** One product-and-data founder, one former municipal or infrastructure legal adviser and one senior technical verifier. The first account executive joins only in 2029, after two contracts closed by the founders; without that, the repeatable motion is unknown.`,
    },
    {
      id: "trajetoria",
      titulo: "2027–2035 trajectory and key metrics",
      resumo:
        "The scenario reaches around 70 agreements and positive EBITDA in 2035 after about US$21 million of burn.",
      conteudo: `In the base case, Pactum reaches 2035 with around 70 active agreements, US$17.5 million in revenue and its first year of positive EBITDA, after burning around US$21 million. It is a well-positioned niche business; capital efficiency (2035 ARR divided by capital raised, around 0.6x) improves only with expansion levers. All figures are [SCENARIO], calculated in the attached model.

Around 58% of 2035 ARR is added in the final three years as the mix shifts toward Expanded and Gigawatt packages; the dashed line shows how much of SAM remains available to competitors or for growth after 2035.

| Year | New contracts | Active contracts | Total revenue (US$ million) | Gross margin | EBITDA (US$ million) | Cumulative burn (US$ million) |
| --- | --: | --: | --: | --: | --: | --: |
| 2027 | 2 pilots | 0 | 0.1 | 10% | −1.0 | −1.0 |
| 2028 | 3 | 3 | 0.6 | 30% | −2.1 | −3.1 |
| 2029 | 5 | 8 | 1.4 | 36% | −2.9 | −6.0 |
| 2030 | 8 | 16 | 2.9 | 43% | −3.9 | −9.9 |
| 2031 | 10 | 25 | 4.8 | 49% | −4.2 | −14.1 |
| 2032 | 12 | 36 | 7.7 | 53% | −3.6 | −17.7 |
| 2033 | 13 | 47 | 10.9 | 57% | −2.3 | −20.0 |
| 2034 | 14 | 58 | 14.0 | 60% | −0.8 | −20.8 |
| 2035 | 15 | 70 | 17.5 | 64% | +1.3 | −20.8 |

Assumptions: 5% annual contract loss; package mix shifts from 100% Essential in 2028 to 35/45/20 in 2035; R&D, sales and administration expenses rise from US$1.1 million in 2027 to US$9.8 million in 2035.

**Capital plan [ASSUMPTION].** Around US$27 million in four rounds, with a 25% buffer above burn: US$2 million pre-seed (2027), US$5 million seed (2028), US$12 million Series A (2030, at approximately US$2 million ARR) and an US$8 million extension (2032). Series A only makes sense if the phase 1 gate shows fewer hours per obligation; otherwise the company is a consultancy and should be financed accordingly.

**Metrics Pactum tracks from the first contract.**

- **Hours per monitored obligation:** −30% by 2029 and −56% by 2035. This is the indicator that moves the thesis most.
- **Gross margin by package:** Essential above 45% in 2031 and above 60% in 2035.
- **Share of wins through clauses, portfolios or transactions:** 85% in the 2035 base case, never below 70%.
- **Revenue retention:** gross of at least 95%; net above 110% with scope expansion.
- **CAC payback:** no more than 24 months from 2032 onward.
- **Quality:** findings reversed on review and upheld challenges below 5% of findings.
- **Market indicator:** new SAM agreements including an independent-monitoring clause, measured through a public survey like FAS's.`,
    },
    {
      id: "riscos",
      titulo: "Risks, critical assumptions and how to validate them",
      resumo:
        "Eight assumptions have inexpensive tests and explicit criteria for revising the thesis.",
      conteudo: `Eight assumptions underpin the model, and the first three determine whether Pactum is a company or a consultancy. Each has an inexpensive test for 2027 and an objective criterion for changing the thesis.

| Critical assumption | Why it matters | Inexpensive test (2027) | Changes the thesis if… |
| --- | --- | --- | --- |
| The owner accepts paying a monitor it does not select | This is revenue | Ten interviews with first-time developers and two priced proposals; target of three letters of intent | Fewer than two out of ten accept the budget line in the agreement |
| The municipality accepts appointment and supervision | This is independence and the channel | Five municipalities with executed agreements; draft clause reviewed by municipal attorneys | None accepts the role, or all require free service |
| Cost to serve falls through reuse | This is margin and LTV/CAC | Two pilots with timed hours per obligation | Hours do not fall 30% between the first and third agreement |
| Third-party data (utility, bank) can be accessed | This is evidence quality | Two utility access letters | Data arrives only through the operator |
| The eligible universe grows | This is model–market fit | Identify executed agreements through freedom-of-information requests, as FAS did | Fewer than 30 material agreements per year in the US in 2029 |
| Liability for incorrect findings is insurable | This is survival | Professional-liability insurance quote and contractual limitation | Premium exceeds 8% of revenue |
| Competitors do not bundle the service free | This is pricing and market share | Monitor IDCA, GRESB, Irth/Boréalis and major certifiers | An incumbent includes monitoring at no charge in a larger package |
| The AI investment cycle continues | This is volume | Use BNEF's low scenario (106 GW) in the plan | Capex retreats before 2030; SAM falls to approximately US$24 million |

**What is not used as a sales argument.** Reducing community opposition, lowering financing costs, avoiding construction delays or claiming nobody else does this. Those promises lack evidence and, as the retreat in voluntary carbon accounting shows, demand without an obligation disappears quickly.`,
    },
    {
      id: "fontes",
      titulo: "Sources",
      resumo:
        "Sources from the December 2026 document, linked by topic with verification limitations disclosed.",
      conteudo: `Pages opened for the source model's research (December 2026), organized by topic. Internal documents and the calculation model belong to the Norte Compass project.

**Data center market:** [BNEF, US outlook](https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/) · [BNEF, 194 GW in 2035](https://about.bnef.com/?p=26523) · [BNEF, clean energy and data centers](https://about.bnef.com/?p=27751) · [BNEF, EMEA](https://about.bnef.com/insights/clean-energy/emea-data-center-outlook-5-things-to-know/) · [Cleanview, US campuses](https://www.cleanview.co/data-centers/us) · [Synergy, hyperscale investment](https://srgresearch.com/articles/focus-of-us-hyperscale-investment-shifts-dramatically-inland) · [Synergy, US share](https://www.techinsights.com/blog/hyperscale-data-center-count-hits-1136-average-size-increases-us-accounts-54-total-capacity) · [CBRE, H1 2026](https://www.cbre.com/press-releases/north-american-data-center-demand-continues-to-outpace-supply-despite-record-construction) · [Data Center Frontier on CBRE](https://www.datacenterfrontier.com/site-selection/news/55401462/cbre-record-data-center-construction-fails-to-ease-capacity-constraints) · [JLL, mid-2026](https://www.jll.com/en-us/newsroom/data-center-demand-exceeds-expectations-in-h1-2026)

**Agreements, incentives and transactions:** [FAS, eight agreements](https://fas.org/publication/data-center-community-benefit-agreements/) · [FAS, Before Breaking Ground](https://fas.org/wp-content/uploads/2026/09/Before-Breaking-Ground.pdf) · [NJEDA, data center plan](https://www.njeda.gov/?p=48891) · [Bloomberg Law, incentives](https://news.bloomberglaw.com/crypto/data-centers-won-billions-in-tax-breaks-some-states-are-balking) · [Bloomberg Law, incentive review](https://news.bloomberglaw.com/us-law-week/data-center-tax-breaks-at-risk-as-states-rethink-cost-and-impact) · [The Register, data center M&A](https://www.theregister.com/2025/01/14/2024_datacenter_deals/) · [ITPro, 2025 transactions](https://www.itpro.com/infrastructure/data-centres/data-center-investment-reached-a-record-usd61-billion-this-year)

**Who-pays precedents:** [FERC, contractor handbook](https://ferc.gov/sites/default/files/2020-04/tpc-handbook.pdf) · [16 U.S.C. § 797d](https://www.law.cornell.edu/uscode/text/16/797d) · [Independent engineer](https://en.wikipedia.org/wiki/Independent_engineer) · [IEMA, about](https://monitoringagency.net/about) · [IEMA, 2009 presentation](https://emrlibrary.gov.yk.ca/emrlibrary/Northern%20Latitudes%20Mining%20Reclamation%20Workshop/2009/Documents/13.pdf) · [IEMA, 2020–21 report](https://monitoringagency.net/wp-content/uploads/2021/11/IEMA-2021_Techical-web.pdf) · [GNWT, Ekati 2023 report](https://www.gov.nt.ca/ecc/en/ekati-wemp-report-2023)

**Companies and cases:** [Irth acquires Boréalis](https://www.canadianlawyermag.com/cl-plus/deals/3638) · [Vanta, US$300 million ARR](https://www.businesswire.com/news/home/20260429269142/en/) · [Sacra, Vanta](https://sacra.com/c/vanta/) · [Vanta, audit partners](https://www.vanta.com/partners/auditors) · [Komo, Vanta](https://komo.ai/directory/vanta) · [EcoVadis, fee model](https://ecovadis.com/trust-center/esma/) · [EcoVadis](https://ecovadis.com/) · [GRESB, data centers](https://www.gresb.com/a-new-sustainability-benchmark-for-data-centers/) · [UBS on GRESB 2025](https://www.ubs.com/ch/en/assetmanagement/insights/asset-class-perspectives/private-markets/articles/gresb-real-estate-and-infrastructure-assessments-2025.html) · [Uptime Institute](https://uptimeinstitute.com/for-designers) · [Procore, 2025 results](https://procore.com/press/procore-announces-fourth-quarter-and-full-year-2025-financial-results) · [Reuters via iTiger, Procore](https://www.itiger.com/news/2614672845) · [Unusual Ventures, Carta](https://www.unusual.vc/?p=649) · [Sacra, Carta](https://sacra.com/c/carta/) · [Build](https://thenextweb.com/news/build-8-5m-agentic-real-estate-ai-infrastructure) · [Pulley](https://www.citybiz.co/?p=936101) · [GridCare](https://siliconangle.com/?p=756344) · [Carbon consolidation](https://sustainabletechpartner.com/?p=15580)

**Operating and sales benchmarks:** [Brian Balfour, four fits](https://brianbalfour.com/four-fits-growth-framework) · [KeyBanc 2026 via SaaStr](https://saastr.com/keybancs-2026-ai-x-software-survey-24-growth-only-6-at-the-rule-of-40-and-43-of-vendors-watching-customers-vibe-code-their-product) · [SaaSRise 2026](https://saasrise.com/blog/saas-benchmark-report-2026) · [Benchmarkit via Digital Applied](https://www.digitalapplied.com/blog/saas-marketing-statistics-2026-data-points-trends?es_p=4880540) · [Ebsta/Pavilion 2025](https://benchmarks.ebsta.com/hubfs/V3%202025%20Benchmark%20Report/gtm_benchmarks_digital_report.pdf?hsLang=en) · [BLS, environmental scientists](https://www.bls.gov/ooh/life-physical-and-social-science/environmental-scientists-and-specialists.htm) · [BLS, environmental engineers](https://www.bls.gov/ooh/architecture-and-engineering/environmental-engineers.htm)

**Project documents:** official thesis v4, "Why 2035 and economic advantage," gap-closing work, thesis dossier, \`pacto_model.py\` and this document's model, \`claude/pactum_modelo-de-negocio_calculos.py\`. External sources cited in those documents (IDCA, Lancaster, New York guide, Redata) were not reopened in this research.`,
    },
  ],
} as const satisfies ConteudoNegocio;
