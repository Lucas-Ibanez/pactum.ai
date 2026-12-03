import type { Reportagem } from "./reportagem.pt-BR";

export const reportagem = {
  editoria: "Business",
  chapeu: "AI infrastructure",
  titulo:
    "Brazilian startup that checks data center promises launches in the US with Sequoia and big tech partners",
  subtitulo:
    "A round led by Norte Ventures brought together nine of the best-known funds in Silicon Valley and New York; Pactum begins its first operation in Pennsylvania this Monday",
  autora: "Helena Varga",
  local: "São Paulo",
  data: "October 1, 2035 at 6:00 a.m.",
  abertura:
    "Pactum, a startup founded in São Paulo to verify whether data center campuses deliver on their promises to the cities that host them, begins its first operation this Monday (1), at a 100 MW campus in Vale Horizonte, Pennsylvania, in the United States. The launch follows a seed round led by Brazilian investment firm Norte Ventures, with participation from Sequoia Capital, Andreessen Horowitz and seven other American funds.\n\nDuring the same period, the company signed cooperation agreements with Microsoft, Google, Amazon Web Services, Meta, Oracle, OpenAI and Nvidia, as well as letters of intent with four chipmakers. Pactum is not disclosing its valuation. According to the company, the round totaled US$38 million (approximately R$205 million).\n\nInvestors interviewed by Folha on condition of anonymity place the company, founded in 2033 by São Paulo native Lucas Ibanez, 28, among the most promising ventures ever to emerge from Latin America. The enthusiasm contrasts with its current size: 46 employees, 30 of them in São Paulo, and a single operating client.\n\nThe company works with the agreements that local governments have begun requiring of data center owners. These 15- to 20-year contracts provide for contributions to community funds, water and energy consumption limits, bank guarantees and periodic reporting. Pactum turns each clause into a verifiable rule, with a data source, period, responsible party and consequence. It then checks those rules against water meter readings, bank statements and utility data, and routes the action authorized by the contract when the numbers do not add up.\n\n“We do not issue seals of good behavior,” says Ibanez, who rejects the label of auditor. “We show, clause by clause, what can be proven, what cannot yet be proven and who has the power to act.”",
  capitulos: [
    {
      id: "por-que-agora",
      titulo: "Why only now",
      conteudo:
        "The opportunity grew out of the expansion of data centers over the previous decade. In 2026, 33 of the 42 municipal regulations on the sector analyzed by the FAS (Federation of American Scientists) had been adopted that same year. Cities began making the arrival of campuses conditional on formal commitments, but the organization concluded that enforcement of these agreements was, in practice, merely theoretical.\n\nIn Lancaster, also in Pennsylvania, the agreement summarized by the city in 2025 provided for two US$10 million funds, a water consumption cap per campus and a letter of credit the municipality could draw on in the event of a late payment. According to the FAS, there was no mechanism to verify the annual energy reports submitted by the company.\n\nIn Brazil, the issue gained attention in March 2026, when Folha reported that two Microsoft data centers in Hortolândia and Sumaré, in the interior of São Paulo state, used evaporative cooling towers. Based on estimates cited in the report, the facilities could consume up to 3.24 million liters of water a day. The article was cited by the São Paulo Public Accounts Prosecutor’s Office in a filing concerning the complexes’ licensing.\n\nIbanez says there would have been no room for the company at that time. “In 2026, this would have been a bespoke consultancy, with little to monitor,” he says. Three changes opened the market, in his view. Agreements signed between 2027 and 2031 entered their operating phase, when obligations must be evidenced month by month. Campuses also began changing hands: in 2026 alone, Aligned Data Centers was acquired for approximately US$40 billion by a consortium that included BlackRock. Finally, energy and water reporting rules adopted in Europe and American states made data comparable and less expensive to verify.\n\n“The promise still holds, but the party that signed it no longer controls the asset,” he says. “Someone needs to keep the clause connected to the evidence and to the party entitled to enforce it, from owner to owner.”",
    },
    {
      id: "licao-de-casa",
      titulo: "Homework",
      conteudo:
        "Pactum began as an answer to an exercise. In November 2026, Ibanez, then 19 and in his first year of computer science at Insper, was competing for one of two places in the first class of Norte Compass, Norte Ventures’ 18-month training program. The second stage of the selection process asked each candidate to invent a company for 2035.\n\nHe started with a question: what did a data center campus promise the city, and who can prove it is delivering? He submitted a prototype with fictional data from a Pennsylvania campus, tracking an incomplete contribution to a community fund and a water limit that changed during a drought alert. Nine years later, the operation beginning this Monday follows almost the same script.\n\nHe was accepted. During Compass, he spent 12 months inside Norte analyzing investments and building internal tools to automate part of that work, four months at Tractian, a portfolio company that monitors industrial machines with sensors, and two months helping select the next class. Two of the candidates he interviewed in that selection process now work at Pactum.\n\n“I was 19 and had no contacts in the sector. Compass put me alongside the people making decisions, with the freedom to make mistakes close to them,” he says. “Who pays, who uses it, why now: I learned to ask those questions by analyzing companies at Norte. At Tractian, I understood that measurement is rarely the problem. It is connecting the measurement to someone who can act.”\n\nAt the end of the program, he stayed at the investment firm. He graduated in 2029 and spent five years analyzing infrastructure and artificial intelligence investments before leaving in 2033 to found Pactum.\n\nThe first in his family to attend college, Ibanez arrived at Insper on a full merit scholarship after attending high school on a scholarship at Colégio Embraer, in São José dos Campos, and joining Ismart, an institute that awards scholarships to talented young people, in 2020. While still at college, he built an experimental system that only released payments to AI agents upon verifiable proof. The project was presented at a hackathon in 2026 and never moved beyond testing.\n\nWhen founding the company, he brought in two partners: American Hannah Kowalski, 41, who had administered community agreements in a Pennsylvania county and leads US operations, and Rafael Tanaka, 31, an engineer he met at Tractian who serves as chief technology officer.",
    },
    {
      id: "dois-anos-sem-cliente",
      titulo: "Two years without a client",
      conteudo:
        "Norte wrote the first check, for US$500,000, in 2033, when the company consisted only of its three founders. The following year, Pactum went through Y Combinator, the Silicon Valley accelerator.\n\nThe first two years passed without revenue. In 2034, the company published an open format for obligation records, designed with American municipalities, and negotiated authorized access to metering and payment data with utilities and banks. “Charging a client before there was an operating obligation would have meant selling consultancy under another name,” says Kowalski.\n\nNorte, founded by entrepreneurs in 2019, describes itself as a co-investor and rarely leads rounds. It made an exception for Pactum’s seed round, closed in August, and took the lead. The firm introduced Ibanez to most of the funds that joined the transaction. Its network of more than 500 founders, executives and investors also helped recruit the first engineers and open conversations with major technology companies.\n\n“We know less than the founders. Our job was to connect the right people at the right time and get out of the way,” Norte said in a statement. “We have known Lucas since he was 19. It was the first time we saw a Compass thesis become a company.”\n\nAlongside Sequoia and Andreessen Horowitz (a16z), Founders Fund, General Catalyst, Accel, Lightspeed, Bessemer, Kleiner Perkins and Y Combinator participated in the round. Pactum says it does not accept investment from companies that own or operate the campuses it verifies. That is why the technology giants joined as partners rather than shareholders.",
    },
    {
      id: "parceiras",
      titulo: "The partners",
      conteudo:
        "Under the agreements with Microsoft, Google, AWS, Meta, Oracle and OpenAI, the companies commit to accepting Pactum’s obligation-record format in new community agreements in the United States. They also promise to allow access to campus metering data when a municipality appoints the startup as verifier. According to Pactum, the agreements involve neither payment nor exclusivity.\n\nThe Nvidia partnership is technical. Pactum will receive consumption data from platforms managing so-called AI factories to verify demand-response commitments, meaning reductions in consumption during peak electricity-grid hours. TSMC, Samsung, SK Hynix and Micron signed letters of intent to test monitoring of water commitments at US chip factories in 2036.\n\nAsked for comment, Microsoft, Google and Nvidia confirmed the agreements without detailing their terms. The other companies had not commented by the time this article was published.",
    },
    {
      id: "primeira-operacao",
      titulo: "The first operation",
      conteudo:
        "The first client is Campus Horizonte, which signed an agreement with the municipality of Vale Horizonte in 2031. The contract requires annual contributions to a community fund, backed by a US$500,000 bank guarantee. It also sets a limit on mains water consumption that falls from 500 to 350 m³ per day when the local authority declares a drought alert.\n\nThe municipality appointed Pactum in July, and the campus owner pays for the service. The company is not disclosing the contract value. Its basic package starts at US$120,000 per year per agreement, plus US$60,000 for setup. Pactum does not charge a percentage of the funds or earn more when a result favors the client. The first monthly close is due in early November.\n\nThe arrangement does not eliminate mistrust. “The owner of the data center is still the one paying, and now the startup has agreements with big tech companies,” says Ruth Delaney, who chairs a residents’ association in Vale Horizonte. “We will see whether it points out problems when there are problems.”\n\nPactum responds that the municipality selects and can replace the company, and that findings appear simultaneously to the municipality, the fund and the campus owner. It also says no partner has access to results before the parties to the agreement.\n\nThe company says it is negotiating another 12 agreements in Pennsylvania, New Jersey and Ohio. It will compete with engineering consultancies, certifiers such as IDCA, which launched a community assurance program in 2026, and commitment-management software such as that offered by Canada’s Boréalis. “A competent internal team can perform the same test,” Kowalski acknowledges. “The difference is doing it repeatably, in a way the parties accept and within budget.”",
    },
    {
      id: "brasil",
      titulo: "From Pennsylvania to Brazil",
      conteudo:
        "Ibanez says the decision to launch in the United States reflects the number of agreements and pressure from American cities. Brazil is the next step. Law 15,504 of 2026, which created Redata, made data center tax incentives conditional on water-efficiency targets and published reports, without defining who would scrutinize the numbers. Pactum says it is negotiating its first contract in the country, with a campus in the Pecém complex in Ceará, for 2036.\n\n“For a long time, Brazil imported governance standards. Now we want to export one,” says Ibanez. “The question is still the one I asked in 2026: what did this place receive in return, and who can prove it?”",
    },
  ],
  pactum: {
    titulo: "At a glance | Pactum",
    itens: [
      {
        rotulo: "Founded",
        valor: "2033, in São Paulo",
      },
      {
        rotulo: "Offices",
        valor: "São Paulo and Pittsburgh, United States",
      },
      {
        rotulo: "Founders",
        valor:
          "Lucas Ibanez (chief executive), Hannah Kowalski (operations) and Rafael Tanaka (technology)",
      },
      {
        rotulo: "What it does",
        valor:
          "Verifies and monitors commitments made by data center campuses to the cities that host them, from clause to consequence",
      },
      {
        rotulo: "First operation",
        valor: "Campus Horizonte (100 MW), Vale Horizonte, Pennsylvania, from October 1, 2035",
      },
      {
        rotulo: "Employees",
        valor: "46, including 30 in Brazil",
      },
      {
        rotulo: "Funding",
        valor:
          "First check from Norte (2033), Y Combinator (2034) and a US$38 million seed round (2035)",
      },
      {
        rotulo: "Valuation",
        valor: "Not disclosed",
      },
    ],
  },
  fundador: {
    titulo: "At a glance | Lucas Ibanez, 28",
    itens: [
      {
        rotulo: "Birthplace",
        valor: "São Paulo, Brazil",
      },
      {
        rotulo: "Education",
        valor:
          "Computer science at Insper (2026–2029), on a full merit scholarship; high school at Colégio Embraer, in São José dos Campos, on a scholarship",
      },
      {
        rotulo: "Career",
        valor:
          "Ismart (since 2020); first Norte Compass class (2027–2028); investor at Norte Ventures (2028–2033); Y Combinator (2034)",
      },
      {
        rotulo: "Previous projects",
        valor:
          "FlyFinance (2024), Combinado (2026) and an experimental payment system for AI agents (2026)",
      },
      {
        rotulo: "Outside work",
        valor: "Runner and triathlete; completed an Ironman in Ireland",
      },
    ],
  },
  investimento: {
    titulo: "Who backed Pactum",
    conteudo:
      "| Date | Stage | Investors |\n|---|---|---|\n| 2033 | First check (US$500,000) | Norte Ventures |\n| 2034 | Acceleration | Y Combinator |\n| Aug. 2035 | Seed round (US$38 million) | **Norte Ventures (lead)**, Sequoia Capital, Andreessen Horowitz, Founders Fund, General Catalyst, Accel, Lightspeed, Bessemer, Kleiner Perkins and Y Combinator |",
  },
  parcerias: {
    titulo: "Partnerships",
    conteudo:
      "| Company | Type of agreement |\n|---|---|\n| Microsoft, Google, AWS, Meta, Oracle and OpenAI | Cooperation: Pactum’s obligation-record format in new US community agreements and access to metering data when the municipality appoints Pactum. No payment or exclusivity |\n| Nvidia | Technical: AI factory consumption data to verify demand-response commitments |\n| TSMC, Samsung, SK Hynix and Micron | Letters of intent for pilots at US chip factories in 2036 |",
  },
  relacionadas: {
    titulo: "Read also",
    itens: [
      {
        id: "folha-microsoft",
        titulo:
          "Microsoft brings older technology to AI data centers in São Paulo, with higher water consumption",
        href: "https://www1.folha.uol.com.br/mercado/2026/03/microsoft-traz-tecnologia-antiga-a-data-centers-de-ia-em-sp-com-maior-consumo-de-agua.shtml",
        nota: "Real report · March 2026",
      },
      {
        id: "cidades-2034",
        titulo: "American cities begin requiring independent verifiers in data center agreements",
        nota: "Fictional reference · 2034 · no publication available",
      },
    ],
  },
  nota: {
    titulo: "Case note",
    texto:
      "Fictional report, dated 2035, written in the editorial style of Folha de S.Paulo for the Pactum case (Norte Compass, 2026). **It was not published by Folha.** The journalist, co-founders Hannah Kowalski and Rafael Tanaka, Ruth Delaney, Vale Horizonte and Campus Horizonte are invented people and places. Facts from 2026 and earlier have sources identified in the project documents and in the real report listed under “Read also.” Everything from 2027 onward is a scenario, including investments, partnerships, amounts, statements and confirmations attributed to companies, and does not indicate a real relationship between any of those organizations and Pactum.",
  },
  contexto: {
    rotulo: "Fictional feature · 2035",
    texto:
      "A piece for the Pactum case (Norte Compass, 2026), inspired by the editorial format of Folha de S.Paulo. It was not published by Folha. Investments, partnerships, statements and confirmations attributed to companies form part of the fictional 2035 scenario.",
  },
} as const satisfies Reportagem;
