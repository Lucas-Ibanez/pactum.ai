// Conteúdo editorial do anexo de Lucas. A peça de 2035 é ficção, não publicação da Folha.
export interface Reportagem {
  editoria: string;
  chapeu: string;
  titulo: string;
  subtitulo: string;
  autora: string;
  local: string;
  data: string;
  abertura: string;
  capitulos: readonly { id: string; titulo: string; conteudo: string }[];
  pactum: { titulo: string; itens: readonly { rotulo: string; valor: string }[] };
  fundador: { titulo: string; itens: readonly { rotulo: string; valor: string }[] };
  investimento: { titulo: string; conteudo: string };
  parcerias: { titulo: string; conteudo: string };
  relacionadas: {
    titulo: string;
    itens: readonly { id: string; titulo: string; href?: string; nota: string }[];
  };
  nota: { titulo: string; texto: string };
  contexto: { rotulo: string; texto: string };
}

export const reportagem = {
  editoria: "Mercado",
  chapeu: "Infraestrutura de IA",
  titulo:
    "Startup brasileira que confere promessas de data centers estreia nos EUA com Sequoia e big techs",
  subtitulo:
    "Rodada liderada pela Norte Ventures reuniu nove dos fundos mais conhecidos do Vale do Silício e de Nova York; Pactum inicia nesta segunda sua primeira operação, na Pensilvânia",
  autora: "Helena Varga",
  local: "São Paulo",
  data: "1º.out.2035 às 6h00",
  abertura:
    'A Pactum, startup criada em São Paulo para verificar se campi de data centers cumprem o que prometeram às cidades que os recebem, começa nesta segunda-feira (1º) sua primeira operação, em um campus de 100 MW em Vale Horizonte, na Pensilvânia (EUA). A estreia vem depois de uma rodada semente liderada pela gestora brasileira Norte Ventures, com participação de Sequoia Capital, Andreessen Horowitz e outros sete fundos americanos.\n\nNo mesmo período, a empresa firmou acordos de cooperação com Microsoft, Google, Amazon Web Services, Meta, Oracle, OpenAI e Nvidia, além de cartas de intenção com quatro fabricantes de chips. A Pactum não divulga sua avaliação. Segundo a empresa, a rodada somou US$ 38 milhões (cerca de R$ 205 milhões).\n\nInvestidores ouvidos pela Folha sob condição de anonimato colocam a companhia, fundada em 2033 pelo paulista Lucas Ibanez, 28, entre as apostas mais promissoras já nascidas na América Latina. O entusiasmo contrasta com o tamanho atual: são 46 funcionários, 30 deles em São Paulo, e um único cliente em operação.\n\nA empresa atua sobre os acordos que governos locais passaram a exigir de donos de data centers. São contratos de 15 a 20 anos que preveem aportes a fundos comunitários, limites de consumo de água e energia, garantias bancárias e prestação de contas periódica. A Pactum transforma cada cláusula em uma regra verificável, com fonte de dados, período, responsável e consequência. Depois, cruza essas regras com leituras de hidrômetros, extratos bancários e dados de concessionárias e encaminha o que o contrato manda fazer quando os números não fecham.\n\n"Não damos selo de bom comportamento", diz Ibanez, que rejeita o rótulo de auditor. "Mostramos, cláusula por cláusula, o que dá para provar, o que ainda não dá e quem tem poder de agir."',
  capitulos: [
    {
      id: "por-que-agora",
      titulo: "Por que só agora",
      conteudo:
        'A oportunidade nasceu da expansão dos data centers na década passada. Em 2026, das 42 normas municipais sobre o setor analisadas pela FAS (Federação de Cientistas Americanos), 33 haviam sido aprovadas naquele mesmo ano. As cidades passaram a condicionar a chegada dos campi a contrapartidas formais, mas a organização concluiu que a cobrança desses acordos era, na prática, apenas teórica.\n\nEm Lancaster, também na Pensilvânia, o acordo resumido pela prefeitura em 2025 previa dois fundos de US$ 10 milhões, um teto de consumo de água por campus e uma carta de crédito que o município poderia sacar em caso de atraso. Segundo a FAS, não havia mecanismo para conferir os relatórios anuais de energia entregues pela empresa.\n\nNo Brasil, o tema ganhou corpo em março de 2026, quando a Folha mostrou que dois data centers da Microsoft em Hortolândia e Sumaré, no interior paulista, usavam torres de evaporação no resfriamento. Com base em estimativas citadas na reportagem, as instalações poderiam consumir até 3,24 milhões de litros de água por dia. O texto foi citado pelo Ministério Público de Contas de São Paulo em representação sobre o licenciamento dos complexos.\n\nPara Ibanez, a empresa não teria espaço naquela época. "Em 2026, isso seria uma consultoria feita sob medida, com pouco a acompanhar", diz. Segundo ele, três mudanças abriram o mercado. Os acordos assinados entre 2027 e 2031 chegaram à fase de operação, e é aí que as obrigações precisam ser comprovadas mês a mês. Os campi também passaram a trocar de mãos: só em 2026, a Aligned Data Centers foi comprada por cerca de US$ 40 bilhões por um consórcio que incluía a BlackRock. Por fim, regras de relato de energia e água adotadas na Europa e em estados americanos tornaram os dados comparáveis e mais baratos de verificar.\n\n"A promessa continua valendo, mas quem a assinou já não é quem a controla", afirma. "Alguém precisa manter a cláusula ligada à evidência e a quem pode cobrar, de dono em dono."',
    },
    {
      id: "licao-de-casa",
      titulo: "Lição de casa",
      conteudo:
        'A Pactum nasceu como resposta a um exercício. Em novembro de 2026, Ibanez, então com 19 anos e no primeiro ano de ciência da computação no Insper, disputava uma das duas vagas da primeira turma do Norte Compass, programa de formação de 18 meses da Norte Ventures. A segunda etapa da seleção pedia que cada candidato inventasse uma empresa para 2035.\n\nEle partiu de uma pergunta: o que um campus de data center prometeu à cidade, e quem consegue provar que está cumprindo? Entregou um protótipo com dados fictícios de um campus na Pensilvânia, que acompanhava um aporte incompleto a um fundo comunitário e um limite de água que mudava durante um alerta de seca. Nove anos depois, a operação que começa nesta segunda segue quase o mesmo roteiro.\n\nFoi aprovado. No Compass, passou 12 meses dentro da Norte analisando investimentos e construindo ferramentas internas para automatizar parte desse trabalho, quatro meses na Tractian, investida da gestora que monitora máquinas industriais com sensores, e dois meses ajudando a escolher a turma seguinte. Dois dos candidatos que entrevistou naquela seleção trabalham hoje na Pactum.\n\n"Eu tinha 19 anos e nenhum contato no setor. O Compass me colocou ao lado de quem decide, com liberdade para errar perto deles", diz. "Quem paga, quem usa, por que agora: aprendi a fazer essas perguntas analisando empresas na Norte. Na Tractian, entendi que o problema raramente é medir. É ligar a medição a quem pode agir."\n\nAo fim do programa, ficou na gestora. Concluiu a graduação em 2029 e passou cinco anos analisando investimentos em infraestrutura e inteligência artificial, até sair, em 2033, para fundar a Pactum.\n\nPrimeiro da família a entrar na faculdade, Ibanez chegou ao Insper com bolsa integral por mérito, depois de cursar o ensino médio como bolsista no Colégio Embraer, em São José dos Campos, e de integrar desde 2020 o Ismart, instituto que concede bolsas a jovens talentos. Ainda na faculdade, construiu um sistema experimental que só liberava pagamentos a agentes de IA mediante prova verificável. O projeto foi apresentado em um hackathon em 2026 e nunca saiu da fase de testes.\n\nNa fundação, trouxe dois sócios: a americana Hannah Kowalski, 41, que administrava acordos comunitários em um condado da Pensilvânia e comanda as operações nos EUA, e Rafael Tanaka, 31, engenheiro que conheceu na Tractian e é o diretor de tecnologia.',
    },
    {
      id: "dois-anos-sem-cliente",
      titulo: "Dois anos sem cliente",
      conteudo:
        'A Norte deu o primeiro cheque, de US$ 500 mil, em 2033, quando a empresa tinha só os três sócios. No ano seguinte, a Pactum passou pela Y Combinator, aceleradora do Vale do Silício.\n\nOs dois primeiros anos foram gastos sem receita. A empresa publicou em 2034 um formato aberto de fichas de obrigação, desenhado com prefeituras americanas, e negociou com concessionárias e bancos o acesso autorizado aos dados de medição e de pagamento. "Cobrar de um cliente antes de existir obrigação em operação seria vender consultoria com outro nome", diz Kowalski.\n\nA Norte, fundada por empreendedores em 2019, se define como coinvestidora e raramente lidera rodadas. Na semente da Pactum, fechada em agosto, abriu exceção e assumiu a liderança. Foi a gestora que apresentou Ibanez à maior parte dos fundos que entraram na operação. Sua rede, com mais de 500 fundadores, executivos e investidores, também ajudou a contratar os primeiros engenheiros e a abrir conversas com as grandes empresas de tecnologia.\n\n"Sabemos menos que os fundadores. Nosso trabalho foi conectar as pessoas certas na hora certa e sair da frente", afirmou a Norte, em nota. "Conhecemos o Lucas aos 19 anos. Foi a primeira vez que vimos uma tese do Compass virar empresa."\n\nAlém de Sequoia e Andreessen Horowitz (a16z), participaram da rodada Founders Fund, General Catalyst, Accel, Lightspeed, Bessemer, Kleiner Perkins e Y Combinator. A Pactum diz não aceitar investimento de empresas que sejam donas ou operadoras dos campi que verifica. Por isso, as gigantes de tecnologia entraram como parceiras, e não como acionistas.',
    },
    {
      id: "parceiras",
      titulo: "As parceiras",
      conteudo:
        "Pelos acordos com Microsoft, Google, AWS, Meta, Oracle e OpenAI, as empresas se comprometem a aceitar o formato de fichas da Pactum em novos acordos comunitários nos EUA. Também prometem liberar o acesso aos dados de medição de seus campi quando um município nomear a startup como verificadora. Segundo a Pactum, os acordos não envolvem pagamento nem exclusividade.\n\nCom a Nvidia, a parceria é técnica. A Pactum vai receber dados de consumo das plataformas que gerenciam as chamadas fábricas de IA para verificar compromissos de resposta da demanda, que é a redução de consumo nos horários de pico da rede elétrica. TSMC, Samsung, SK Hynix e Micron assinaram cartas de intenção para testar, em 2036, o acompanhamento de compromissos de água de fábricas de chips nos EUA.\n\nProcuradas, Microsoft, Google e Nvidia confirmaram os acordos, sem detalhar termos. As demais empresas não comentaram até a publicação deste texto.",
    },
    {
      id: "primeira-operacao",
      titulo: "A primeira operação",
      conteudo:
        'O cliente de estreia é o Campus Horizonte, que assinou em 2031 um acordo com a prefeitura de Vale Horizonte. O contrato obriga o campus a fazer aportes anuais a um fundo comunitário, cobertos por uma garantia bancária de US$ 500 mil. Também fixa um limite de consumo de água da rede que cai de 500 para 350 m³ por dia quando a autoridade local declara alerta de seca.\n\nA prefeitura nomeou a Pactum em julho, e o dono do campus paga pelo serviço. A empresa não informa o valor do contrato. Seu pacote básico custa a partir de US$ 120 mil por ano por acordo, mais US$ 60 mil de implantação. A Pactum não cobra percentual sobre os fundos nem ganha mais quando o resultado é favorável ao cliente. O primeiro fechamento mensal sai no início de novembro.\n\nO arranjo não elimina desconfianças. "Quem paga continua sendo o dono do data center, e agora a startup tem acordo com as big techs", diz Ruth Delaney, que preside uma associação de moradores de Vale Horizonte. "Vamos ver se ela aponta problema quando houver problema."\n\nA Pactum responde que o município escolhe e pode substituir a empresa e que os achados aparecem ao mesmo tempo para a prefeitura, para o fundo e para o dono do campus. Também afirma que nenhum parceiro tem acesso aos resultados antes das partes do acordo.\n\nA empresa diz negociar outros 12 acordos na Pensilvânia, em Nova Jersey e em Ohio. Vai disputar espaço com consultorias de engenharia, certificadoras como a IDCA, que lançou um programa de garantia comunitária em 2026, e softwares de gestão de compromissos como o da canadense Boréalis. "Uma equipe interna competente faz o mesmo teste", reconhece Kowalski. "A diferença é fazer de forma repetível, aceita pelas partes e dentro do orçamento."',
    },
    {
      id: "brasil",
      titulo: "Da Pensilvânia para o Brasil",
      conteudo:
        'A escolha de estrear nos EUA, segundo Ibanez, se explica pelo volume de acordos e pela pressão das cidades americanas. O Brasil é o próximo passo. A Lei 15.504, de 2026, que criou o Redata, condicionou incentivos fiscais a data centers a metas de eficiência hídrica e à publicação de relatórios, sem definir quem fiscalizaria os números. A Pactum diz negociar seu primeiro contrato no país, com um campus no complexo do Pecém, no Ceará, para 2036.\n\n"Durante muito tempo, o Brasil importou padrões de governança. Agora queremos exportar um", diz Ibanez. "A pergunta continua a mesma que fiz em 2026: o que esse lugar recebeu em troca, e quem consegue provar?"',
    },
  ],
  pactum: {
    titulo: "Raio-X | Pactum",
    itens: [
      {
        rotulo: "Fundação",
        valor: "2033, em São Paulo",
      },
      {
        rotulo: "Sedes",
        valor: "São Paulo e Pittsburgh (EUA)",
      },
      {
        rotulo: "Fundadores",
        valor:
          "Lucas Ibanez (presidente-executivo), Hannah Kowalski (operações) e Rafael Tanaka (tecnologia)",
      },
      {
        rotulo: "O que faz",
        valor:
          "verifica e acompanha compromissos assumidos por campi de data centers com as cidades que os recebem, da cláusula à consequência",
      },
      {
        rotulo: "Primeira operação",
        valor: "Campus Horizonte (100 MW), Vale Horizonte, Pensilvânia, a partir de 1º.out.2035",
      },
      {
        rotulo: "Funcionários",
        valor: "46, sendo 30 no Brasil",
      },
      {
        rotulo: "Captação",
        valor:
          "primeiro cheque da Norte (2033), Y Combinator (2034) e rodada semente de US$ 38 milhões (2035)",
      },
      {
        rotulo: "Avaliação",
        valor: "não divulgada",
      },
    ],
  },
  fundador: {
    titulo: "Raio-X | Lucas Ibanez, 28",
    itens: [
      {
        rotulo: "Nascimento",
        valor: "São Paulo (SP)",
      },
      {
        rotulo: "Formação",
        valor:
          "ciência da computação no Insper (2026–2029), com bolsa integral por mérito; ensino médio no Colégio Embraer, em São José dos Campos, com bolsa",
      },
      {
        rotulo: "Trajetória",
        valor:
          "Ismart (desde 2020); primeira turma do Norte Compass (2027–2028); investidor na Norte Ventures (2028–2033); Y Combinator (2034)",
      },
      {
        rotulo: "Projetos anteriores",
        valor:
          "FlyFinance (2024), Combinado (2026) e um sistema experimental de pagamento a agentes de IA (2026)",
      },
      {
        rotulo: "Fora do trabalho",
        valor: "corredor e triatleta; completou um Ironman na Irlanda",
      },
    ],
  },
  investimento: {
    titulo: "Quem apostou na Pactum",
    conteudo:
      "| Data | Etapa | Investidores |\n|---|---|---|\n| 2033 | Primeiro cheque (US$ 500 mil) | Norte Ventures |\n| 2034 | Aceleração | Y Combinator |\n| ago.2035 | Rodada semente (US$ 38 milhões) | **Norte Ventures (líder)**, Sequoia Capital, Andreessen Horowitz, Founders Fund, General Catalyst, Accel, Lightspeed, Bessemer, Kleiner Perkins e Y Combinator |",
  },
  parcerias: {
    titulo: "Parcerias",
    conteudo:
      "| Empresa | Tipo de acordo |\n|---|---|\n| Microsoft, Google, AWS, Meta, Oracle e OpenAI | Cooperação: formato de fichas da Pactum em novos acordos comunitários nos EUA e acesso a dados de medição quando o município nomear a Pactum. Sem pagamento nem exclusividade |\n| Nvidia | Técnica: dados de consumo de fábricas de IA para verificar compromissos de resposta da demanda |\n| TSMC, Samsung, SK Hynix e Micron | Cartas de intenção para pilotos em fábricas de chips nos EUA em 2036 |",
  },
  relacionadas: {
    titulo: "Leia também",
    itens: [
      {
        id: "folha-microsoft",
        titulo:
          "Microsoft traz tecnologia antiga a data centers de IA em SP, com maior consumo de água",
        href: "https://www1.folha.uol.com.br/mercado/2026/03/microsoft-traz-tecnologia-antiga-a-data-centers-de-ia-em-sp-com-maior-consumo-de-agua.shtml",
        nota: "Reportagem real · março de 2026",
      },
      {
        id: "cidades-2034",
        titulo:
          "Cidades americanas passam a exigir verificador independente em acordos de data centers",
        nota: "Referência fictícia · 2034 · sem publicação disponível",
      },
    ],
  },
  nota: {
    titulo: "Nota do case",
    texto:
      'Reportagem fictícia, datada de 2035, escrita no padrão editorial da Folha de S.Paulo para o case Pactum (Norte Compass, 2026). **Não foi publicada pela Folha.** A jornalista, os sócios Hannah Kowalski e Rafael Tanaka, Ruth Delaney, Vale Horizonte e o Campus Horizonte são personagens e lugares inventados. Os fatos de 2026 e anteriores têm fonte identificada nos documentos do projeto e na reportagem real indicada em "Leia também". Tudo a partir de 2027 é cenário, incluindo investimentos, parcerias, valores, declarações e confirmações atribuídas a empresas, e não indica relação real de nenhuma dessas organizações com a Pactum.',
  },
  contexto: {
    rotulo: "Reportagem fictícia · 2035",
    texto:
      "Peça do case Pactum (Norte Compass, 2026), inspirada no formato editorial da Folha de S.Paulo. Não foi publicada pela Folha. Investimentos, parcerias, declarações e confirmações atribuídas a empresas integram o cenário fictício de 2035.",
  },
} as const satisfies Reportagem;
