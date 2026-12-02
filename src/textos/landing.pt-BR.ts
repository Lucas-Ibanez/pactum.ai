// Fonte única dos textos da landing. RASCUNHO para revisão de Lucas.
// Agentes de código não reescrevem este arquivo; mudanças de texto são decisão de Lucas.
// Números: cenário fictício, US$ constantes de 2026 (roteiro consolidado v2, §11 e §18).

export const textos = {
  relacoes: {
    empresasTitulo: "Empresas parceiras",
    investidoresTitulo: "Investidores",
    contexto: "Cenário fictício · 2035",
    descricao:
      "Relações ilustrativas do case. Não representam contratos, investimentos ou endossos reais.",
    empresas: [
      { nome: "NVIDIA", arquivo: "nvidia.svg" },
      { nome: "Google", arquivo: "google.svg" },
      { nome: "OpenAI", arquivo: "openai.svg" },
      { nome: "Apple", arquivo: "apple.svg" },
      { nome: "Microsoft", arquivo: "microsoft.svg" },
      { nome: "Amazon", arquivo: "amazon.svg" },
      { nome: "Meta", arquivo: "meta.svg" },
      { nome: "TSMC", arquivo: "tsmc.svg" },
      { nome: "Broadcom", arquivo: "broadcom.svg" },
      { nome: "Samsung", arquivo: "samsung.svg" },
      { nome: "SK Hynix", arquivo: "sk-hynix.svg" },
      { nome: "Micron", arquivo: "micron.svg" },
      { nome: "AMD", arquivo: "amd.svg" },
      { nome: "ASML", arquivo: "asml.svg" },
      { nome: "Tencent", arquivo: "tencent.svg" },
      { nome: "Oracle", arquivo: "oracle.svg" },
    ],
    investidores: [
      { nome: "Norte Ventures", arquivo: "norte-ventures.png" },
      { nome: "Y Combinator", arquivo: "y-combinator.svg" },
      { nome: "Sequoia Capital", arquivo: "sequoia.svg" },
      { nome: "Andreessen Horowitz", arquivo: "a16z.svg" },
      { nome: "Accel", arquivo: "accel.svg" },
      { nome: "General Catalyst", arquivo: "general-catalyst.svg" },
      { nome: "Lightspeed Venture Partners", arquivo: "lightspeed.svg" },
      { nome: "Bessemer Venture Partners", arquivo: "bessemer.svg" },
      { nome: "Founders Fund", arquivo: "founders-fund.svg" },
      { nome: "Kleiner Perkins", arquivo: "kleiner-perkins.svg" },
    ],
  },
  animacoes: {
    pausar: "Pausar animações",
    retomar: "Retomar animações",
    campus: {
      titulo: "Um campus conectado ao seu entorno",
      descricao:
        "Ilustração conceitual de um datacenter ligado à água, à comunidade e aos documentos do acordo. Os percursos animados representam essas conexões, não medições em tempo real.",
      agua: "Água",
      comunidade: "Comunidade",
      acordo: "Acordo",
    },
    evidencias: {
      titulo: "As peças se encontram",
      descricao:
        "Quatro documentos de origens distintas se conectam em uma trilha de evidência compartilhada.",
    },
    processo: {
      titulo: "Um percurso contínuo, da cláusula à ação",
      descricao:
        "Uma evidência percorre os quatro passos: especificar, acompanhar, encaminhar e preservar.",
    },
    comunidade: {
      titulo: "Três lados, um mesmo acordo",
      descricao:
        "O campus, o responsável pelos compromissos e os representantes da comunidade se conectam ao mesmo registro. A animação representa a circulação de informação, sem indicar aprovação ou cumprimento.",
    },
  },
  faixa: {
    aviso: "Empresa fictícia · Case Norte Compass 2026 · Lucas Ibanez",
    link: { rotulo: "Bastidores do case", href: "/bastidores" },
  },

  cabecalho: {
    marca: "Pactum",
    menu: [
      { rotulo: "Como funciona", href: "#como-funciona" },
      { rotulo: "Para quem", href: "#para-quem" },
      { rotulo: "Preço", href: "#preco" },
      { rotulo: "Por que 2035", href: "#por-que-2035" },
      { rotulo: "Notícia", href: "/2035" },
    ],
    cta: { rotulo: "Ver o caso Horizonte", href: "/demo" },
  },

  hero: {
    titulo: "Compromissos em operação.",
    subtitulo:
      "A Pactum acompanha os acordos entre campi de data center e suas comunidades: transforma cada cláusula em regra verificável, reúne a evidência e mostra quem pode agir.",
    ctaPrincipal: { rotulo: "Explorar o caso Campus Horizonte", href: "/demo" },
    ctaSecundario: { rotulo: "Como funciona", href: "#como-funciona" },
    nota: "Demonstração com dados sintéticos · cerca de 4 min",
    rotuloCaso: "Campus Horizonte · fechamento de novembro de 2035",
    cartoes: [
      {
        id: "W1",
        titulo: "Água no período de alerta",
        valor: "4.000 m³",
        detalhe: "orçamento de 3.500 m³ · 11 a 20/11",
        estado: "acima da regra",
      },
      {
        id: "F1",
        titulo: "Aporte à comunidade",
        valor: "US$ 350 mil",
        detalhe: "de US$ 500 mil devidos · 70% recebido",
        estado: "saldo aberto",
      },
      {
        id: "T1",
        titulo: "Mudança de proprietário",
        valor: "Venda anunciada",
        detalhe: "assunção e acessos pendentes",
        estado: "pendente",
      },
    ],
  },

  problema: {
    titulo: "Um acordo de 15 anos não cabe num PDF.",
    lead: "Campi de data center assumem compromissos com as comunidades onde operam. Cumpri-los exige juntar peças que vivem em lugares diferentes.",
    pecas: [
      { titulo: "A cláusula", texto: "está num contrato assinado anos atrás." },
      { titulo: "A leitura de água", texto: "está no sistema da concessionária." },
      { titulo: "O comprovante do aporte", texto: "está no banco." },
      { titulo: "O direito de cobrar", texto: "está com o município e a fundação." },
    ],
    fecho: "Quando ninguém junta as peças, o compromisso vira promessa.",
  },

  comoFunciona: {
    titulo: "Da cláusula à ação, com evidência em cada passo.",
    passos: [
      {
        n: "01",
        titulo: "Especificar",
        texto:
          "Cada cláusula vira uma regra executável, com fonte, período e unidade, aprovada pelas partes.",
        link: { rotulo: "Ver no caso", href: "/demo?evento=E00" },
      },
      {
        n: "02",
        titulo: "Acompanhar",
        texto: 'A evidência chega de cada fonte. Um dado que falta não vira "dentro da regra".',
        link: { rotulo: "Ver no caso", href: "/demo?evento=E01" },
      },
      {
        n: "03",
        titulo: "Encaminhar",
        texto: "Quem pode agir, em que prazo, e como contestar. O achado é revisado, não apagado.",
        link: { rotulo: "Ver no caso", href: "/demo?evento=E05" },
      },
      {
        n: "04",
        titulo: "Preservar",
        texto: "Quando o ativo muda de dono, obrigações e pendências continuam visíveis.",
        link: { rotulo: "Ver no caso", href: "/demo?evento=E14" },
      },
    ],
  },

  limites: {
    titulo: "O que a Pactum não faz.",
    lead: "Preparamos evidência e encaminhamentos. Quem decide continua sendo quem tem o direito.",
    itens: [
      "Não aplica multas.",
      "Não decide dano ambiental.",
      "Não fecha nem bloqueia vendas.",
      "Não recebe o dinheiro do benefício.",
    ],
  },

  paraQuem: {
    titulo: "Um serviço, três lados do mesmo acordo.",
    papeis: [
      {
        rotulo: "Quem paga",
        titulo: "Proprietário do campus",
        texto: "Contrata o acompanhamento. Não pode apagar achados.",
      },
      {
        rotulo: "Quem usa",
        titulo: "Responsável pelos compromissos",
        texto: "Vê o que foi prometido, o que está comprovado e o que falta.",
      },
      {
        rotulo: "Quem examina",
        titulo: "Município, fundação e especialista",
        texto: "Acessam regra, evidência e histórico de cada decisão.",
      },
    ],
  },

  preco: {
    titulo: "Quem paga e quanto.",
    plano: {
      valor: "US$ 120 mil",
      unidade: "por acordo, por ano",
      implantacao: "+ US$ 60 mil de implantação, uma vez",
    },
    comparacao: {
      titulo: "No caso Horizonte, em três anos",
      sem: {
        rotulo: "Sem a Pactum",
        valor: "US$ 250 mil/ano",
        detalhe: "coordenação, coleta, verificação e documentação",
      },
      com: {
        rotulo: "Com a Pactum",
        valor: "US$ 190 mil/ano",
        detalhe: "assinatura + US$ 50 mil que seguem internos + implantação diluída",
      },
    },
    quandoNaoVale:
      "Quando não vale a pena: se o acompanhamento atual custa até US$ 190 mil por ano, não há economia.",
    mercado: {
      titulo: "Tamanho possível",
      linhas: [
        { contratos: "100 acordos", receita: "US$ 12 mi/ano" },
        { contratos: "1.000 acordos", receita: "US$ 120 mi/ano" },
      ],
      ressalva: "Hipótese aritmética. O universo de acordos elegíveis ainda não foi demonstrado.",
    },
    nota: "Valores do cenário, em US$ constantes de 2026.",
    link: { rotulo: "Ver os custos no caso", href: "/demo" },
  },

  porQue2035: {
    titulo: "Por que agora.",
    mudancas: [
      {
        titulo: "Compromissos longos",
        texto:
          "Os campi construídos na década passada operam com obrigações que duram 15, 20 anos.",
        base: "Em 2026, acordos como o de Lancaster (EUA) já previam teto de água, aportes em parcelas e carta de crédito.",
        tipo: "fato observado em 2026",
      },
      {
        titulo: "Regras que dependem do lugar",
        texto: "Parte das obrigações muda com as condições locais, como escassez de água.",
        base: "Projeção da IEA (2025): cerca de 1.200 TWh de consumo de data centers em 2035.",
        tipo: "projeção",
      },
      {
        titulo: "Ativos que trocam de dono",
        texto: "Campi são vendidos e refinanciados; os compromissos precisam acompanhar.",
        base: "Em 2026, uma análise de 10 acordos executados concluiu que a cobrança do cumprimento ainda era só teórica.",
        tipo: "fato observado em 2026",
      },
    ],
    fontes: { rotulo: "Fontes e o que é hipótese", href: "/bastidores#fontes" },
  },

  noticia: {
    data: "Dezembro de 2035",
    titulo: "A startup que transforma acordos de data centers em rotina verificável",
    linha:
      "Como a Pactum nasceu de uma pergunta simples: o que este campus prometeu, e quem consegue provar?",
    link: { rotulo: "Ler a notícia", href: "/2035" },
  },

  fechamento: {
    titulo: "Veja um fechamento de mês do começo ao fim.",
    cta: { rotulo: "Explorar o caso Campus Horizonte", href: "/demo" },
  },

  rodape: {
    assinatura: "Clareza para acompanhar. Evidência para agir.",
    links: [
      { rotulo: "Demo", href: "/demo" },
      { rotulo: "Notícia 2035", href: "/2035" },
      { rotulo: "Bastidores", href: "/bastidores" },
      { rotulo: "Vídeo de processo", href: "/bastidores#video" },
    ],
    nota: "Dados, documentos e atores sintéticos.",
  },
} as const;
