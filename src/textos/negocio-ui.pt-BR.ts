export const negocioUI = {
  titulo: "O negócio por trás dos compromissos.",
  meta: "Modelo de negócio e estudo de mercado",
  abertura: "Um nicho de alta confiança. Um caminho mensurável para ampliar o mercado.",
  lead: "O proprietário paga. O município escolhe. As demais partes acessam o mesmo registro. A tese depende de acordos exigíveis, custo de servir e distribuição contratual — não só do crescimento dos data centers.",
  edicao: "Modelo v1 · pesquisa de dezembro de 2026 · cenário de 2035",
  convencao:
    "Empresa fictícia. Valores em US$ constantes de 2026. Números da Pactum são hipóteses e cenários, sem validação com clientes reais.",
  voltar: "Voltar à Pactum",
  indice: "Nesta análise",
  leitura: "Duas camadas de leitura",
  leituraTexto:
    "Os argumentos centrais ficam à vista. Abra os capítulos para examinar todas as tabelas, referências e premissas do documento original.",
  expandir: "Expandir toda a análise",
  recolher: "Recolher detalhes",
  completo: "Argumentação, dados e fontes completos",
  tabela: "Dados do capítulo",
  rolarTabela: "Tabela com rolagem horizontal",
  hipotese: "Hipótese do modelo",
  cenario: "Cenário calculado · não é tração",
  milhao: "mi",
  moeda: "US$",
  mil: "mil",
  meses: "meses",
  acordos: "acordos",
  metricas: [
    "Preço anual por acordo",
    "ARR endereçável · SAM 2035",
    "ARR da trajetória · 2035",
    "Margem bruta · coorte 2035",
  ],
  conclusoes: [
    {
      titulo: "O limite é o número de acordos.",
      texto:
        "Capacidade não é cliente. O mercado é construído de baixo para cima, por campus, acordo elegível e adoção de acompanhamento independente.",
    },
    {
      titulo: "2035 é uma tese de margem.",
      texto:
        "Reuso de regras, conectores e dados precisa reduzir as horas por obrigação. Sem essa queda, o serviço permanece intensivo em trabalho.",
    },
    {
      titulo: "Venture exige ampliar o recorte.",
      texto:
        "O caso-base de data centers não é um mercado de bilhões. Escopo por campus, infraestrutura adjacente e produtos para requisitantes são hipóteses de expansão separadas.",
    },
  ],
  receita: {
    titulo: "Um acordo. Preço definido pelo escopo.",
    pacotes: ["Essencial", "Ampliado", "Gigawatt"],
    anual: "por ano",
    implantacao: "implantação",
    nota: "Hipóteses de preço por acordo, sem percentual do fundo, taxa de êxito ou cobrança por usuário. O detalhamento inclui descontos de carteira, eventos e extraordinários.",
  },
  mercado: {
    titulo: "Do universo de campi ao acordo que pode ser atendido.",
    rotulos: ["TAM global", "SAM endereçável", "SOM por participação"],
    tipos: ["Receita anual total", "ARR recorrente", "ARR · 40% do SAM"],
    nota: "TAM inclui implantação e eventos. SAM e SOM neste gráfico mostram apenas ARR. Os indicadores não são receita contratada e não devem ser comparados como se tivessem a mesma base.",
    seletor: "Cenário de mercado em 2035",
    cenarios: ["Baixo", "Base", "Alto"],
    capacidade: "Capacidade dos EUA",
    porte: "Porte médio do campus",
    material: "Acordos monitoráveis",
    monitor: "Acompanhamento independente",
    hipotese:
      "As premissas dos EUA variam em conjunto; EMEA e Brasil ficam fixos. Cenários não são intervalos estatísticos nem previsão de vendas.",
    fonte: "Projeção de capacidade · BNEF",
    fonteHref:
      "https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/",
    sensibilidade: "O que mais desloca o SAM?",
    sensibilidadeNota:
      "Um fator por vez; os demais ficam no caso-base. As alavancas institucionais estão identificadas por texto. Valores em US$ milhões de ARR.",
    fatores: {
      us_gw: "Capacidade dos EUA",
      avg_mw: "Porte médio do campus",
      share_large: "Capacidade em campi grandes",
      agr_per_campus: "Acordos por campus",
      material: "Obrigações monitoráveis",
      monitor: "Acompanhamento independente",
      acv: "ACV médio do mercado",
    },
    institucional: "Alavanca institucional",
  },
  coortes: {
    titulo: "O custo de servir precisa cair antes de escalar.",
    metricas: ["Margem bruta recorrente", "Payback do CAC", "LTV bruto / CAC"],
    nota: "LTV é o valor presente do lucro bruto recorrente em 12 anos, com perda anual de 5% e desconto de 12%; não é lucro líquido. O payback base desconta a margem positiva da implantação.",
    alerta:
      "Se o custo de servir ficar em 2028, a carteira de 2035 chega a aproximadamente 39% de margem e 2,1x de LTV/CAC. Escala sozinha não resolve a operação.",
  },
  distribuicao: {
    titulo: "O canal é o contrato, a carteira e a transação.",
    canais: [
      "Cláusula e nomeação",
      "Carteiras",
      "Transações",
      "Venda direta",
      "Parceiros técnicos",
    ],
    funil: ["Gatilhos", "Qualificados", "Propostas", "Contratos"],
    nota: "Pesos e conversões são hipóteses de 2035. Uma vitória de cerca de 43% nas propostas depende de nomeação ou presença na lista curta; não é taxa comercial observada.",
  },
  trajetoria: {
    titulo: "Capital financia marcos, não uma curva inevitável.",
    arr: "ARR ao fim do ano",
    ebitda: "Primeiro EBITDA positivo",
    queima: "Queima acumulada máxima",
    capital: "Capital planejado",
    nota: "A trajetória aplica ARR de fim de ano como receita anual, sem rampa de contratação. EBITDA é proxy de queima; não inclui capital de giro, capex ou impostos. Não é um fluxo de caixa contábil.",
    faseTitulo: "Quatro fases, com avanço condicionado à validação.",
    fases: [
      {
        periodo: "2027",
        titulo: "Provar custo e aceitação",
        texto: "Pilotos pagos, medição de horas e aceitação da nomeação municipal.",
      },
      {
        periodo: "2028–2029",
        titulo: "Conquistar a cabeça de praia",
        texto:
          "Pensilvânia, Nova Jersey e Ohio. Repetir a venda dos fundadores antes de ampliar a equipe.",
      },
      {
        periodo: "2030–2032",
        titulo: "Distribuir por carteiras",
        texto:
          "Contratos-quadro e transações. O gasto seguinte depende de queda comprovada do custo de servir.",
      },
      {
        periodo: "2033–2035",
        titulo: "Abrir o padrão e expandir",
        texto:
          "Especificação aberta, Europa e Brasil; hipóteses que dependem dos marcos anteriores.",
      },
    ],
    fasesNota:
      "Síntese das fases descritas no documento. Os quadros incorporados com os três portões não vieram no arquivo; os critérios disponíveis estão nas métricas e na matriz de riscos.",
  },
  memoria: {
    titulo: "O que a memória de cálculo esclarece.",
    lead: "Os arredondamentos do documento são preservados nos capítulos. Os destaques e gráficos usam os resultados reproduzidos do Python, com definições explícitas.",
    notas: [
      "SAM: cerca de US$ 40,64 mi de ARR e US$ 42,42 mi de receita anual total. O texto original usa US$ 42 mi de forma resumida.",
      "SOM a 40% do SAM: 67,88 acordos e US$ 15,31 mi de ARR. A trajetória comercial chega a 70,43 acordos e US$ 15,88 mi de ARR em 2035; são dois cálculos diferentes.",
      "O código aproxima a participação americana da capacidade global em 55%; o documento cita uma fonte em torno de 54%. A aproximação é uma premissa, não uma medição da Pactum.",
      "A soma dos cenários não elimina risco de execução. Não há clientes, ARR, rodadas ou margens reais declarados nesta página.",
      "US$ 27 mi de capital representam cerca de 30% acima da queima de US$ 20,76 mi; os 25% do documento são uma aproximação. A trajetória usa margem de implantação fixa em 35%, diferente das margens por coorte. O comparativo de payback a CAC/ARR de 1,63 não desconta margem de implantação.",
    ],
    arquivos: "Arquivos originais e reprodução",
    documento: "Modelo original · Markdown em português",
    python: "Memória original · Python",
    saida: "Resultados reproduzidos · texto",
    verificacao: "Fontes e limites da pesquisa",
    reabertas: "Fontes primárias reabertas e notas de interpretação",
    avisoFontes:
      "Benchmarks são referências, não equivalências diretas. Veja as fontes primárias reabertas e as ressalvas de interpretação.",
    fontesNota:
      "Os links e os rótulos FATO/PROJEÇÃO do autor foram preservados nos capítulos. Eles indicam o que a pesquisa original atribui à fonte, não validação independente de todas as afirmações. Páginas dinâmicas podem mudar; fontes pagas ou indisponíveis e referências internas não são confirmação pública.",
    pendencias:
      "Referências internas como a tese v4, o guia de Nova York/R10, Redata e o anúncio da IDCA não acompanham estes dois anexos. As afirmações correspondentes continuam identificadas como referências do documento, sem simular comprovação adicional.",
  },
  benchmark: {
    titulo: "Como esta análise foi organizada",
    texto:
      "A apresentação segue recomendações públicas para explicar problema, mercado, modelo, concorrência, economia e capital por marcos. Isso orienta a estrutura; não representa endosso nem uma preferência atribuída à Norte Ventures.",
    fontes: [
      {
        rotulo: "Sequoia · plano de negócio",
        href: "https://sequoiacap.com/article/writing-a-business-plan",
      },
      {
        rotulo: "Y Combinator · apresentação seed",
        href: "https://www.ycombinator.com/library/2u-how-to-build-your-seed-round-pitch-deck",
      },
      { rotulo: "a16z · métricas e definições", href: "https://a16z.com/16-startup-metrics/" },
    ],
  },
} as const;

type Traducao<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { readonly [K in keyof T]: Traducao<T[K]> }
    : T extends object
      ? { readonly [K in keyof T]: Traducao<T[K]> }
      : T;
export type NegocioUI = Traducao<typeof negocioUI>;
