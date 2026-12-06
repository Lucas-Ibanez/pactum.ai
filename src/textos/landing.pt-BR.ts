import { casoHorizonte, eventoCasoHorizonte } from "@/app/destinos";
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
      { rotulo: "Nossa visão", href: "#para-quem" },
      { rotulo: "Preço", href: "#preco" },
      { rotulo: "Por que 2035", href: "#por-que-2035" },
      { rotulo: "Notícia", href: "/2035" },
    ],
    cta: { rotulo: "Ver o caso Horizonte", href: casoHorizonte.inicio },
  },

  hero: {
    titulo: "Compromissos em operação.",
    subtitulo:
      "A Pactum acompanha os acordos entre campi de data center e suas comunidades: transforma cada cláusula em regra verificável, reúne a evidência e mostra quem pode agir.",
    ctaPrincipal: { rotulo: "Explorar o caso Campus Horizonte", href: casoHorizonte.inicio },
    ctaSecundario: { rotulo: "Modelo de negócio", href: "/business-model" },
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
    navegacao: "Explore os quatro passos",
    ilustracao: "Ilustração conceitual · produto proposto",
    ponte: {
      origem: "Fontes dispersas",
      destino: "Um registro rastreável",
      ficha: "Proposta de regra",
    },
    ia: {
      rotulo: "IA no produto proposto",
      titulo: "A IA prepara uma proposta para revisão.",
      diagrama: {
        titulo: "Da cláusula a uma proposta revisável",
        descricao:
          "Diagrama conceitual: o texto de origem se conecta aos campos propostos. Trechos de apoio, lacunas e perguntas continuam visíveis. Não é uma tela do produto nem uma regra aprovada.",
        origem: "Cláusula de origem",
        destino: "Campos propostos",
        vinculo: "Trechos + perguntas",
        nota: "Proposta · não vigente",
      },
      lead: "A partir de uma cláusula, a IA propõe uma ficha de regra com trechos do acordo, lacunas e perguntas para o revisor. A proposta não entra em vigor sem a aprovação das partes.",
      fluxo: [
        {
          id: "propor",
          titulo: "IA propõe",
          texto: "Organiza os campos e aponta o que foi encontrado, está ausente ou é ambíguo.",
        },
        {
          id: "verificar",
          titulo: "Código confere",
          texto: "Valida o formato e confere citações literais, números e unidades.",
        },
        {
          id: "aprovar",
          titulo: "As partes aprovam",
          texto: "O rascunho fica separado da regra vigente até a aprovação.",
        },
      ],
      limite:
        "Volumes, saldos e prazos são calculados por código. Aprovações, autorizações e controvérsias continuam com os responsáveis. A IA não cria penalidades nem conclui dano.",
      detalhes: {
        titulo: "Entenda os campos, as verificações e a consulta ao dossiê",
        camposTitulo: "O que a IA propõe na ficha",
        campos: [
          "Ponto de medição",
          "Período",
          "Unidade",
          "Fronteira",
          "Regra normal",
          "Regra de alerta",
          "Gatilho",
          "Fonte",
          "Tratamento de dado ausente",
          "Consequência",
          "Responsáveis",
        ],
        estadosTitulo: "Cada campo mostra seu lastro e suas lacunas",
        estados: [
          {
            id: "encontrado",
            titulo: "Encontrado",
            texto: "Aponta o trecho literal que sustenta o campo e uma pergunta para o revisor.",
          },
          {
            id: "ausente",
            titulo: "Ausente",
            texto:
              "Sinaliza a informação que falta e uma pergunta ao revisor, sem completá-la por suposição.",
          },
          {
            id: "ambiguo",
            titulo: "Ambíguo",
            texto: "Mostra o trecho e a dúvida de interpretação que precisa ser resolvida.",
          },
        ],
        verificacaoTitulo: "Conferência antes da aprovação",
        verificacao:
          "O código valida o formato e busca cada citação exatamente na cláusula. Se o trecho não existir, sinaliza “trecho não localizado, não verificável”. Números e unidades precisam corresponder ao texto citado. Essa conferência não substitui a revisão do sentido da regra.",
        proposta: "Proposta — não vigente; exige aprovação das partes.",
        aprovacao:
          "A proposta aparece ao lado da ficha aprovada, sem substituí-la automaticamente. A regra só passa a valer após a aprovação das partes. Modelo, data e versão são registrados pela aplicação, nunca inventados pela IA.",
        consultaTitulo: "Consulta ao dossiê · capacidade prevista no produto",
        consulta:
          "O produto proposto também prevê perguntas sobre o dossiê do acordo, respondidas com citação literal. A aplicação limita o acesso ao que cada parte pode ver e ao momento do caso; a resposta não deve revelar informação fora desse recorte.",
        salvaguarda:
          "O texto do acordo é tratado como fonte de dados. Comandos embutidos nele não devem alterar as salvaguardas de validação e aprovação.",
        beneficioTitulo: "Onde isso ajuda",
        beneficio:
          "O ganho esperado está em reduzir o rascunho manual, expor ambiguidades mais cedo e reutilizar regras revisadas. A redução do custo de servir também depende de dados autorizados e padronizados.",
      },
    },
    passos: [
      {
        n: "01",
        titulo: "Especificar",
        texto:
          "Cada cláusula vira uma regra executável, com fonte, período e unidade, aprovada pelas partes.",
        link: { rotulo: "Ver no caso", href: eventoCasoHorizonte("E00") },
      },
      {
        n: "02",
        titulo: "Acompanhar",
        texto: 'A evidência chega de cada fonte. Um dado que falta não vira "dentro da regra".',
        link: { rotulo: "Ver no caso", href: eventoCasoHorizonte("E01") },
      },
      {
        n: "03",
        titulo: "Encaminhar",
        texto: "Quem pode agir, em que prazo, e como contestar. O achado é revisado, não apagado.",
        link: { rotulo: "Ver no caso", href: eventoCasoHorizonte("E05") },
      },
      {
        n: "04",
        titulo: "Preservar",
        texto: "Quando o ativo muda de dono, obrigações e pendências continuam visíveis.",
        link: { rotulo: "Ver no caso", href: eventoCasoHorizonte("E14") },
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

  trailer: {
    titulo: "O futuro precisa de um pacto.",
    pendente: "O filme de marca da Pactum está em preparação",
    nota: "Filme de marca · 43 s · Narração em inglês",
    player: "Filme de marca da Pactum: crescimento responsável, compromissos e responsabilidade",
    indisponivel:
      "O filme está temporariamente indisponível. Você ainda pode conhecer como a Pactum funciona.",
    legendas: { en: "English", ptBR: "Português (Brasil)" },
    cta: { rotulo: "Conheça nossa proposta", href: "#como-funciona" },
    creditos: { rotulo: "Créditos do filme", href: "/landing/filme-pactum/creditos.txt" },
  },
  preco: {
    estudo: {
      rotulo: "Modelo de negócio e estudo de mercado",
      titulo: "O que sustenta o preço — e a empresa?",
      texto:
        "Examine o modelo completo de preços, mercado bottom-up, unit economics, go-to-market e plano de capital, com fontes e cálculos reproduzíveis.",
      cta: "Explorar o modelo de negócio",
      href: "/business-model",
    },
    leitura: { escala: "Preço em perspectiva" },
    titulo: "Quem paga e quanto.",
    lead: "O dono do campus contrata. Município, fundação e financiador usam o mesmo registro, sem cobrança adicional de acesso no cenário.",
    natureza: "Hipótese econômica · caso Horizonte",
    plano: {
      valor: "US$ 120 mil",
      unidade: "por acordo, por ano",
      implantacao: "+ US$ 60 mil de implantação, uma vez",
      incentivo: "Sem percentual sobre o fundo. Sem bônus por resultado favorável.",
    },
    comparacao: {
      titulo: "Mesmo escopo, três anos de acompanhamento",
      sem: {
        rotulo: "Sem a Pactum",
        valor: "US$ 250 mil/ano",
        detalhe:
          "US$ 50 mil internos + US$ 200 mil de coordenação, coleta, verificação e documentação",
      },
      com: {
        rotulo: "Com a Pactum",
        valor: "US$ 190 mil/ano",
        detalhe:
          "US$ 120 mil de assinatura + US$ 50 mil internos + US$ 20 mil/ano de implantação diluída",
      },
    },
    economia: {
      valor: "US$ 180 mil",
      rotulo: "a menos em três anos",
      percentual: "24%",
      detalhe:
        "de redução no custo total modelado. A economia depende das premissas abaixo; não é resultado de cliente.",
    },
    memoria: {
      titulo: "Abra a conta, ano a ano",
      legenda: "Custos do cenário · US$ mil constantes de 2026 · sem desconto financeiro",
      colunas: ["Período", "Sem a Pactum", "Com a Pactum"],
      linhas: [
        {
          periodo: "Ano 1",
          sem: "250",
          com: "230",
        },
        {
          periodo: "Ano 2",
          sem: "250",
          com: "170",
        },
        {
          periodo: "Ano 3",
          sem: "250",
          com: "170",
        },
        {
          periodo: "Total · 3 anos",
          sem: "750",
          com: "570",
        },
      ],
      baseTitulo: "De onde vêm os US$ 250 mil/ano",
      base: [
        {
          rotulo: "Equipe interna e assessores que permanecem",
          valor: "US$ 50 mil",
        },
        {
          rotulo: "Coordenação entre documentos, dados e partes",
          valor: "US$ 80 mil",
        },
        {
          rotulo: "Coleta, reconciliação e relatórios",
          valor: "US$ 60 mil",
        },
        {
          rotulo: "Verificação técnica de rotina",
          valor: "US$ 40 mil",
        },
        {
          rotulo: "Documentação financeira e garantia",
          valor: "US$ 20 mil",
        },
      ],
      formula: "Com a Pactum: 120 + 50 + 60 ÷ 3 = US$ 190 mil/ano equivalentes.",
      nota: "A implantação entra integralmente no ano 1. Os US$ 50 mil internos continuam nos três anos. Comparação sem despesas extraordinárias e sem redução dos aportes devidos à comunidade.",
    },
    quandoNaoVale:
      "Quando não há economia: se uma alternativa de escopo equivalente custa até US$ 190 mil/ano, esta conta deixa de favorecer a Pactum. A US$ 130 mil/ano, contratar custaria US$ 60 mil/ano a mais.",
    razoesTitulo: "O que esse contrato precisa entregar",
    razoes: [
      {
        titulo: "Uma operação no lugar de repasses",
        texto:
          "Coordenação, coleta, verificação de rotina e acompanhamento da garantia no mesmo contrato. A responsabilidade interna permanece.",
        base: "Proposta do cenário · aceitação pelas partes e custo real de servir ainda precisam ser validados.",
      },
      {
        titulo: "Um teste que o dado sustenta",
        texto:
          "Fonte de terceiro, janela de tempo e regra explícita. Dado ausente continua ausente; quem paga não apaga achados.",
        base: "A pesquisa da FAS registra dificuldades para conferir o uso de recursos frente ao prometido.",
        fonte: {
          rotulo: "FAS · pesquisa de 2026",
          href: "https://fas.org/publication/before-breaking-ground/",
        },
      },
      {
        titulo: "Histórico que acompanha o ativo",
        texto:
          "Obrigações, pendências e acessos organizados para o próximo dono. A utilidade desse registro depende de sua aceitação na diligência.",
        base: "O resumo de Lancaster exige que o comprador assuma as obrigações do acordo.",
        fonte: {
          rotulo: "Lancaster · resumo municipal",
          href: "https://www.cityoflancasterpa.gov/data-center/community-benefits-agreement/",
        },
      },
    ],
    proporcao: {
      rotulo: "Ilustração de escala · não é retorno financeiro",
      valor: "~1,9%",
      titulo: "do investimento de referência, em 15 anos",
      texto:
        "US$ 60 mil + 15 × US$ 120 mil = US$ 1,86 milhão de serviço. Num campus hipotético de 100 MW, o referencial voluntário de Nova York de US$ 1 milhão/MW equivale a US$ 100 milhões.",
      limite:
        "Contra US$ 20 milhões, a mesma conta pesa 9,3%. Acordos menores podem exigir pacote ou outro preço. Esses percentuais não medem economia nem risco evitado.",
      governanca:
        "O guia de Nova York admite custear assessoria escolhida pelo município, administração e execução do acordo. Isso abre espaço para orçamento de acompanhamento; não prova demanda pela Pactum.",
      fonte: {
        rotulo: "Nova York · guia voluntário, pp. 3–6",
        href: "https://esd.ny.gov/sites/default/files/media/document/CIFGuidanceDocument.pdf",
      },
    },
    mercado: {
      titulo: "Escala possível: uma hipótese, não um mercado medido",
      linhas: [
        {
          contratos: "100 acordos",
          receita: "US$ 12 mi/ano",
        },
        {
          contratos: "1.000 acordos",
          receita: "US$ 120 mi/ano",
        },
      ],
      ressalva:
        "Multiplicação da assinatura. Não é previsão de receita nem TAM: o universo elegível e a disposição a pagar ainda não foram demonstrados.",
    },
    nota: "Valores do cenário, em US$ constantes de 2026.",
    link: {
      rotulo: "Ver os custos no caso",
      href: casoHorizonte.custos,
    },
  },

  porQue2035: {
    leitura: { evidencias: "Evidência e hipótese para 2035", agua: "Compare os dois períodos" },
    titulo: "Por que agora.",
    lead: "No cenário de 2035, os acordos da expansão de 2026–2030 continuam em operação. A Pactum precisa acompanhar compromissos por anos, reutilizar verificações e preservar o histórico quando o ativo muda de mãos.",
    ponte: {
      origem: "2026",
      origemRotulo: "Sinais já documentados",
      destino: "2035",
      destinoRotulo: "Hipótese de negócio",
      texto:
        "Recorrência nos acordos vigentes. Menor custo com dados e regras reutilizáveis. Um novo momento de valor na venda ou no refinanciamento.",
    },
    hipoteseRotulo: "Hipótese para 2035",
    mudancas: [
      {
        titulo: "Acordos viram uma carteira em operação",
        sinal: "33 de 42",
        unidade: "medidas locais da amostra são de 2026",
        texto:
          "A FAS revisou 42 normas e medidas locais; 33 foram aprovadas em 2026, contra duas em 2024. É uma amostra, não um censo de acordos.",
        tipo: "Pesquisa · 2026",
        base: "Acordos duradouros gerariam demanda recorrente de acompanhamento. A duração e o mercado elegível precisam ser demonstrados.",
        fonte: {
          rotulo: "FAS · Before Breaking Ground",
          href: "https://fas.org/publication/before-breaking-ground/",
        },
      },
      {
        titulo: "A obrigação acompanha a venda",
        sinal: "US$ 20 mi",
        unidade: "em dois fundos previstos em Lancaster",
        texto:
          "O resumo municipal prevê dois fundos de US$ 10 milhões e exige que o novo proprietário assuma as obrigações do acordo.",
        tipo: "Resumo municipal · 2025",
        base: "Um histórico utilizável na diligência pode criar valor para comprador e financiador, além do acompanhamento anual.",
        fonte: {
          rotulo: "Lancaster · acordo comunitário",
          href: "https://www.cityoflancasterpa.gov/data-center/community-benefits-agreement/",
        },
      },
      {
        titulo: "Dados ganham um formato comum",
        sinal: "Desde 2024",
        unidade: "relato europeu por instalação",
        texto:
          "A UE já exige relato de indicadores de energia e água dos data centers abrangidos. A proposta de classificação de setembro de 2026 é uma etapa distinta.",
        tipo: "Obrigação de relato · UE",
        base: "Acesso autorizado a dados comparáveis e regras revisadas poderia reduzir o custo por verificação. Esse ganho ainda é hipótese.",
        fonte: {
          rotulo: "Comissão Europeia · relato e classificação",
          href: "https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficiency-targets-directive-and-rules/energy-efficiency-directive/energy-performance-data-centres_en",
        },
      },
      {
        titulo: "A janela de teste importa",
        sinal: "20.000",
        unidade: "galões/dia por campus, no teto de Lancaster",
        texto:
          "O resumo de Lancaster estabelece um limite diário de água. O período definido pela obrigação importa tanto quanto o volume.",
        tipo: "Resumo municipal · 2025",
        base: "No Horizonte, a regra fica mais restritiva durante um alerta. O teste precisa preservar esse período, sem escondê-lo na média mensal.",
        fonte: {
          rotulo: "Lancaster · limite hídrico",
          href: "https://www.cityoflancasterpa.gov/data-center/community-benefits-agreement/",
        },
      },
    ],
    janela: {
      tipo: "Caso Horizonte · dados sintéticos",
      titulo: "O total do mês pode esconder o período crítico.",
      descricao:
        "No cenário, o mês usa 13.000 de 15.000 m³. Já o bloco de alerta usa 4.000 de 3.500 m³. São dois testes diferentes.",
      mensal: {
        rotulo: "Novembro · mês inteiro",
        valor: "13.000 / 15.000 m³",
        estado: "abaixo do orçamento mensal",
      },
      alerta: {
        rotulo: "11–20/11 · período de alerta",
        valor: "4.000 / 3.500 m³",
        estado: "500 m³ acima da regra",
      },
      legenda:
        "Cada trilho tem sua própria escala. A marca no segundo indica o orçamento de 3.500 m³. Ilustração analítica do case; não é medição real nem tela da demo.",
    },
    dependencia:
      "A tese depende de acesso autorizado aos dados, testes parcialmente reutilizáveis e aceitação pelas partes. Nenhuma fonte demonstra que contratar a Pactum será obrigatório ou que essas condições estarão dadas em 2035.",
    fontes: {
      rotulo: "Fontes e hipóteses do case",
      href: "/business-model#negocio-memoria",
    },
  },

  negocio: {
    titulo: "Modelo de negócio e estudo de mercado",
    carregando: "Carregando o modelo de negócio e estudo de mercado…",
    descricao:
      "Modelo de negócio fictício da Pactum em 2035: preços, mercado bottom-up, unit economics, go-to-market, capital, evidências e cálculos reproduzíveis.",
  },
  noticia: {
    foto: {
      alt: "Lucas Ibanez diante do logotipo da Pactum em um escritório, em uma composição do cenário fictício de 2035.",
      legenda: "Lucas Ibanez na sede da Pactum. Imagem criada para o cenário fictício de 2035.",
    },
    data: "1º de outubro de 2035",
    veiculo: "Folha de S.Paulo · referência editorial",
    contexto: "Reportagem fictícia · não publicada pela Folha",
    titulo:
      "Startup brasileira que confere promessas de data centers estreia nos EUA com Sequoia e big techs",
    linha:
      "A história de fundação de Lucas Ibanez: de um case universitário de 2026 à primeira operação fictícia no Campus Horizonte.",
    carregando: "Carregando a reportagem fictícia de 2035…",
    descricaoMeta:
      "Reportagem fictícia do case Pactum, inspirada na estrutura editorial da Folha de S.Paulo. História de fundação, primeira operação e parcerias imaginadas em 2035; não publicada pela Folha.",
    link: { rotulo: "Ler a reportagem completa", href: "/2035" },
  },
  fechamento: {
    analista: {
      nome: "Laura Narume",
      papel: "Analista da Pactum · personagem fictícia",
      convite: "Sua guia na apresentação do caso.",
      alt: "Retrato ilustrado de Laura Narume, analista da Pactum (personagem fictícia)",
    },
    titulo: "Veja um fechamento de mês do começo ao fim.",
    cta: { rotulo: "Explorar o caso Campus Horizonte", href: casoHorizonte.inicio },
  },

  rodape: {
    assinatura: "Clareza para acompanhar. Evidência para agir.",
    links: [
      { id: "landing", rotulo: "Landing page", href: "https://github.com/Lucas-Ibanez/pactum.ai" },
      { id: "mvp", rotulo: "Caso Horizonte · MVP", href: "https://github.com/Lucas-Ibanez/pactum" },
      {
        id: "linkedin",
        rotulo: "LinkedIn",
        href: "https://www.linkedin.com/in/lucas-gabriel-ibanez/",
      },
    ],
    nota: "Dados, documentos e atores sintéticos.",
  },
} as const;
