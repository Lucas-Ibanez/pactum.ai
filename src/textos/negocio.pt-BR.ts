// Conteúdo integral do modelo de Lucas, de 2 de dezembro de 2026.
// Rótulos factuais pertencem ao documento-fonte e não representam validação com clientes.
export interface CapituloNegocio {
  id: string;
  titulo: string;
  resumo: string;
  conteudo: string;
}
export interface ConteudoNegocio {
  capitulos: readonly CapituloNegocio[];
}

export const negocio = {
  capitulos: [
    {
      id: "resumo",
      titulo: "Sumário executivo",
      resumo:
        "O proprietário paga, o município escolhe e a escala depende de margem e expansão de escopo.",
      conteudo: `A Pactum se sustenta como empresa de nicho de alta confiança: o proprietário do campus paga de US$ 120 mil a 400 mil por ano por acordo acompanhado, o município escolhe o monitor e as demais partes usam sem pagar. Só com data centers, o SOM de 2035 é de cerca de US$ 16 mi de ARR. Escala de venture exige ampliar o escopo por campus e entrar em infraestrutura adjacente.

| Pergunta | Resposta deste modelo |
| --- | --- |
| Quem paga | Proprietário ou SPV do campus, por rubrica prevista no acordo; município escolhe e supervisiona; fiscal, fundação, financiador e comprador usam sem pagar |
| Quanto | Implantação de US$ 60 mil a 140 mil e assinatura anual de US$ 120 mil (Essencial), 230 mil (Ampliado) ou 400 mil (Gigawatt); dossiê de continuidade de US$ 50 mil por venda ou refinanciamento |
| Mercado em 2035 | TAM de \\~US$ 207 mi (data centers no mundo) · SAM de \\~US$ 42 mi (EUA, EMEA e Brasil) · SOM de \\~US$ 16 mi de ARR, cerca de 70 acordos |
| Unit economics | Coorte 2028: margem bruta de 27%, LTV/CAC de 1,1x, payback de 55 meses · coorte 2035: 66%, 3,5x e 13 meses |
| Distribuição | Cláusula-modelo e nomeação municipal (40% dos ganhos), carteiras (30%), transações (15%), venda direta (10%) e parceiros técnicos (5%) |
| GTM | 2027 prova de custo → 2028–29 Pensilvânia, Nova Jersey e Ohio → 2030–32 carteiras e transações → 2033–35 padrão aberto, Europa e Brasil |
| Capital | \\~US$ 21 mi de queima até o EBITDA positivo em 2035; \\~US$ 27 mi captados em quatro rodadas |

**Três conclusões críticas.**

1. **O limite é o número de acordos, não a capacidade.** A capacidade dos EUA vai de 47 GW para 194 GW em dez anos ([BNEF](https://about.bnef.com/?p=27751)), mas se concentra em poucas centenas de campi muito grandes. Isso impõe ACV alto, venda por conta nomeada e expansão de categoria.
2. **2035 é uma tese de margem.** Sem queda das horas por obrigação, a carteira de 2035 tem margem de 39% e LTV/CAC de 2,1x. O reuso de regras, conectores e dados padronizados é o que separa empresa de consultoria.
3. **A Pactum pode mover o próprio mercado.** Dois dos três fatores que mais alteram o SAM são institucionais: quantos acordos têm obrigação monitorável e quantos terceirizam o acompanhamento. A cláusula-modelo age diretamente sobre os dois.`,
    },
    {
      id: "proposta",
      titulo: "O que é a Pactum",
      resumo:
        "A unidade de venda é um acordo acompanhado, com regra, evidência, responsável e consequência ligados.",
      conteudo: `A Pactum transforma os compromissos que um campus de IA assume com o lugar que o recebe em obrigações acompanhadas por anos: regra, evidência, responsável e consequência ligados, inclusive quando o ativo muda de dono. O modelo de negócio abaixo parte da tese oficial v4 e do documento "Por que 2035"; quando houver conflito, a tese v4 prevalece.

| Elemento | Definição usada neste modelo |
| --- | --- |
| Problema | Cláusula num documento, consumo noutro sistema, comprovante no banco e poder de cobrança com outra parte. Cada pendência exige reconstruir essa ligação |
| Solução | Especifica a obrigação, comprova com dado de terceiro, conduz a consequência autorizada e mantém o histórico na troca de dono |
| Unidade de venda | Um acordo acompanhado por campus, com escopo explícito |
| Primeira oferta | Implantação + rotina + consequência + continuidade para aporte com garantia e uma obrigação de água |
| Por que 2035 | Estoque de acordos de 15–20 anos assinados em 2026–2030, regras que mudam com a condição local, ativos que trocam de dono e dados por instalação padronizados |
| O que a Pactum não é | Certificadora de licença social, juíza, custodiante de dinheiro ou substituta de licenciamento |

**Convenções.** Valores em US$ constantes de 2026. Rótulos: **\\[FATO\\]** fonte aberta nesta pesquisa · **\\[PROJEÇÃO\\]** estimativa publicada · **\\[INFERÊNCIA\\]** leitura analítica · **\\[HIPÓTESE\\]** premissa não validada · **\\[CENÁRIO\\]** ficção do case em 2035 · **\\[DECISÃO\\]** escolha deste modelo, revisável por Lucas. Nenhum número da Pactum foi validado com cliente real.`,
    },
    {
      id: "benchmarks",
      titulo: "Benchmarks: quem já monetiza partes do problema",
      resumo:
        "Nove referências mostram como confiança, exigência contratual e acesso por escopo podem sustentar o modelo.",
      conteudo: `Nenhuma empresa encontrada opera exatamente o recorte da Pactum, mas nove referências reais mostram como cada peça do modelo já foi cobrada, distribuída ou abandonada. O padrão comum: em mercados de confiança, quem exige a prova puxa a demanda, e quem é verificado paga.

| Referência | O que faz e quem paga | Números verificados \\[FATO\\] | O que a Pactum copia ou evita |
| --- | --- | --- | --- |
| [Boréalis → Irth Solutions](https://www.canadianlawyermag.com/cl-plus/deals/3638) | Software de compromissos e partes interessadas para energia e infraestrutura; paga o operador | Comprada em 16/10/2025 pela Irth, empresa apoiada pela TPG ([CB Insights](https://www.cbinsights.com/company/borealis-1)) | Evita: ferramenta do devedor não vira registro aceito pela outra parte. Sinal: o nicho está sendo consolidado por plataformas de ativos, que podem ser concorrentes e compradoras |
| [Vanta](https://www.businesswire.com/news/home/20260429269142/en/) | Automação de conformidade (SOC 2 e outros); paga a empresa auditada; o auditor independente cobra à parte | US$ 300 mi de ARR em abr/2026 e 16 mil clientes, cerca de US$ 19 mil por cliente ([Sacra](https://sacra.com/c/vanta/)); mais de 100 firmas de auditoria parceiras ([Vanta](https://www.vanta.com/partners/auditors)) | Copia: separar a operação da evidência do parecer especializado e usar a rede de verificadores como canal |
| [EcoVadis](https://ecovadis.com/trust-center/esma/) | Avaliações de sustentabilidade de fornecedores; assinam os dois lados: quem exige e quem é avaliado | 175 mil empresas avaliadas ([EcoVadis](https://ecovadis.com/)); mais de 25 mil novas em 12 meses ([mar/2026](https://resources.ecovadis.com/news-press/ecovadis-launches-peer-to-peer-community-to-turn-sustainability-insight-into-shared-progress)) | Copia: a demanda nasce de quem exige (município, financiador) e se espalha por exigência contratual |
| [GRESB](https://www.gresb.com/a-new-sustainability-benchmark-for-data-centers/) | Benchmark ESG de ativos reais; gestores participam porque investidores pedem | 186 gestores de infraestrutura e 805 avaliações em 2025 ([UBS](https://www.ubs.com/ch/en/assetmanagement/insights/asset-class-perspectives/private-markets/articles/gresb-real-estate-and-infrastructure-assessments-2025.html)); avaliação própria para data centers em 2026, com a iMasons | Copia: puxada pelo investidor. Evita: nota de portfólio não comprova cláusula. Tratar como parceiro de dados |
| [Uptime Institute](https://uptimeinstitute.com/for-designers) | Certificação Tier de data centers por fase (projeto, obra, operação); paga o proprietário | Mais de 4.000 certificações em mais de 122 países, num padrão criado há mais de 30 anos ([Uptime](https://pt.uptimeinstitute.com/TierCertification)) | Copia: neutralidade como marca e certificação por fase do ativo. Lição: um padrão leva décadas para virar requisito |
| [Procore](https://procore.com/press/procore-announces-fourth-quarter-and-full-year-2025-financial-results) | Gestão de obras; preço pelo volume de construção, não por usuário | Receita de US$ 1,32 bi e margem bruta não-GAAP de 84% em 2025; retenção bruta de 95% ([Reuters via iTiger](https://www.itiger.com/news/2614672845)); contrato anual de sete dígitos com um hyperscaler de data centers ([call do 4T25](https://finance.yahoo.com/news/procore-technologies-q4-earnings-call-070925281.html)) | Copia: preço por escopo e acesso ilimitado; município, fundação e banco entram sem pagar |
| [Ekati IEMA](https://monitoringagency.net/about) | Agência sem fins lucrativos que fiscaliza uma mina de diamantes no Canadá; a operadora financia, os diretores são independentes | Orçamento de cerca de 600 mil/ano pago pela BHP em 2009 ([apresentação](https://emrlibrary.gov.yk.ca/emrlibrary/Northern%20Latitudes%20Mining%20Reclamation%20Workshop/2009/Documents/13.pdf)); ativa desde 1997 e após três vendas da mina, a última em 2023 ([relatório 2021](https://monitoringagency.net/wp-content/uploads/2021/11/IEMA-2021_Techical-web.pdf), [GNWT](https://www.gov.nt.ca/ecc/en/ekati-wemp-report-2023)) | Prova de durabilidade e de preço: acompanhamento pago pelo devedor sobreviveu a trocas de dono por 29 anos |
| [Build](https://thenextweb.com/news/build-8-5m-agentic-real-estate-ai-infrastructure), [Pulley](https://www.citybiz.co/?p=936101), [GridCare](https://siliconangle.com/?p=756344) | Startups que destravam o desenvolvimento de data centers (diligência, licenças, conexão à rede); paga o desenvolvedor | Seed de US$ 8,5 mi liderada pela Index, vendendo como serviço; US$ 64 mi para a Pulley, com clientes como Meta e Equinix; Série A de US$ 64 mi da GridCare | Mostra apetite de VCs de primeira linha por serviço com tecnologia vendido ao mesmo comprador da Pactum |
| Contabilidade de carbono ([consolidação 2025](https://sustainabletechpartner.com/?p=15580)) | Software de emissões; demanda voluntária ou regulatória | Em 2025, a Diligent passou seus clientes de carbono para a Persefoni, a SGS comprou a Sami e várias startups tiveram dificuldade de captar e vender | Evita: depender de ESG voluntário. A Pactum se ancora em obrigação contratual exigível |

**Leitura \\[INFERÊNCIA\\].** Três padrões orientam o modelo. Primeiro, quem verifica não decide nem exige: a Vanta não audita, e a EcoVadis é exigida pelo comprador. Segundo, preço por escopo com acesso livre às demais partes, como na Procore, aumenta o custo de troca sem criar novos pagadores. Terceiro, demanda voluntária some quando a regulação recua; demanda contratual dura, como mostra a Ekati.

O concorrente mais próximo segue sendo o programa de certificação comunitária da IDCA, lançado em 09/11/2026 e registrado no fechamento de lacunas do projeto. Sua unidade é a nota do projeto; a da Pactum é a cláusula com consequência.`,
    },
    {
      id: "cases-gtm",
      titulo: "Cases de GTM: o que acertaram e como adaptar",
      resumo:
        "Os canais mais fortes começam em quem pode exigir a prova e distribuir o serviço para várias contas.",
      conteudo: `Os cinco cases abaixo cresceram porque alguém com poder de exigir colocou o produto no caminho de quem paga. A Pactum adapta essa lógica: o canal principal é a própria cláusula do acordo, não a geração de leads.

| Case | O que acertaram | Evidência \\[FATO\\] | Adaptação na Pactum |
| --- | --- | --- | --- |
| Vanta | Transformou conformidade em habilitador de vendas: sem SOC 2, o cliente perde contratos. Separou o software do auditor e fez dos auditores um canal | De US$ 10 mi para 100 mi de ARR em dois anos, 200 mi em mais 15 meses e 300 mi nove meses depois ([perfil da Vanta na Komo](https://komo.ai/directory/vanta)); a CEO descreve o produto como ajuda ao auditor, sem auditar a empresa ([Sacra](https://sacra.com/chat/h/5662fea3-6bc5-40c8-be03-f22bc0114039/)) | Vender a Pactum como o que destrava a aprovação local, o financiamento e a venda do ativo. Rede credenciada de firmas de engenharia e verificação executa a parte técnica e indica clientes |
| EcoVadis | Quem exige (comprador) assina e traz os avaliados (fornecedores), que também pagam | Modelo de dois lados descrito pela própria empresa ([EcoVadis](https://ecovadis.com/trust-center/esma/)); 175 mil avaliados | Município e financiador são os "requisitantes": exigem acompanhamento independente no acordo; o proprietário paga |
| Carta | Convenceu primeiro quem distribuía para muitos clientes: investidores e escritórios de advocacia | A estratégia inicial era conquistar investidores que levavam a Carta a vários fundadores ([Unusual Ventures](https://www.unusual.vc/?p=649)); investidores com 11–50 investidas na plataforma eram 21 vezes mais propensos a comprar administração de fundos ([Sacra](https://sacra.com/c/carta/)) | Gestores de infraestrutura e escritórios que redigem acordos são os nós de distribuição. Private equity respondeu por 80–90% das aquisições de data centers fechadas desde 2021 ([Synergy via The Register](https://www.theregister.com/2025/01/14/2024_datacenter_deals/)) |
| Procore | Preço ancorado no valor (volume de obra), usuários ilimitados para que dono, construtora e subempreiteiros entrem | Retenção bruta de 95% e líquida de 106% em 2025 ([Reuters via iTiger](https://www.itiger.com/news/2614672845)); preço por volume, não por assento ([call do 4T25](https://www.aol.com/articles/procore-pcor-q4-2025-earnings-234110844.html)) | Preço por escopo e acesso livre: cada parte que passa a usar o registro aumenta o custo de troca sem virar novo pagador |
| Uptime e GRESB | Um padrão neutro que vira requisito de mercado e acompanha o ativo em várias fases | Uptime: mais de 4.000 certificações; GRESB: participação de infraestrutura de dados dobrou no nível de fundo em 2025 ([GRESB](https://www.gresb.com/insights/gresb-2025-benchmarks-reflect-industry-maturity-and-continued-progress-toward-responsible-investing/)) | Publicar uma especificação aberta de ficha de obrigação; integrar com a avaliação de data centers da GRESB; cobrar por fase (assinatura, obra, operação, transferência) |
| Contraexemplo: carbono voluntário | Dependeu de demanda voluntária e de regras que recuaram | Consolidação e dificuldade de captação em 2025 ([Sustainable Tech Partner](https://sustainabletechpartner.com/?p=15580)) | Não vender "ESG": vender cumprimento de obrigação já assinada, com consequência |

**Cinco princípios de GTM para a Pactum \\[DECISÃO\\]:**

1. **A cláusula é o canal.** Vender primeiro a quem escreve o acordo (municípios, assessores jurídicos, hubs estaduais) para que o proprietário compre por obrigação. O precedente existe: na FERC, o contratado ambiental é escolhido pela agência e pago pelo requerente ([FERC](https://ferc.gov/sites/default/files/2020-04/tpc-handbook.pdf)).
2. **Entrar pelos donos de carteira.** Um contrato-quadro com um gestor de infraestrutura cobre vários campi, como os investidores fizeram pela Carta.
3. **Não cobrar de quem confere.** Município, fundação, financiador e comprador acessam sem pagar; a independência depende disso.
4. **Separar operação e parecer técnico.** A Pactum opera regra, evidência e encaminhamento; especialistas credenciados assinam o que exige competência técnica.
5. **Construir o padrão devagar e aberto.** Especificação pública, portabilidade do histórico e integração com padrões existentes, em vez de aprisionar dados.`,
    },
    {
      id: "pagador",
      titulo: "Quem paga, quem escolhe e quem usa",
      resumo:
        "Separar quem paga de quem escolhe sustenta a independência e delimita o cliente ideal.",
      conteudo: `Paga o proprietário do campus, por uma rubrica de acompanhamento prevista no acordo; escolhe e pode substituir a Pactum o município ou a instância nomeada no instrumento; usam sem pagar o fiscal, a fundação beneficiária, o financiador e o futuro comprador. Separar quem paga de quem escolhe é o que torna o achado crível.

| Papel | Quem | Por que participa | Paga? |
| --- | --- | --- | --- |
| Pagador | Proprietário ou SPV dono do campus | Cumprir a cláusula, gastar menos que a combinação atual e ter histórico aceito na venda e no refinanciamento | Sim: implantação + assinatura |
| Escolhe e supervisiona | Município ou comitê previsto no acordo | Fiscalização paga pelo proprietário, sem depender de autorrelato | Não |
| Usuários | Fiscal, fundação, financiador, comprador, especialista técnico | Mesmo registro, permissões diferentes | Não (financiador e comprador podem pagar produtos futuros) |
| Beneficiários | Moradores e entidades previstas no acordo | Recebem o benefício devido e um canal de contestação | Nunca |
| Canal | Gestores de infraestrutura, assessores, firmas de verificação | Padronizar carteiras e reduzir trabalho próprio | Não; recebem indicação ou executam a parte técnica |

**Pagador diferente de quem escolhe já existe \\[FATO\\].**

| Precedente | Quem escolhe | Quem paga |
| --- | --- | --- |
| Contratados ambientais da FERC para gasodutos e hidrelétricas ([manual](https://ferc.gov/sites/default/files/2020-04/tpc-handbook.pdf); [16 U.S.C. § 797d](https://www.law.cornell.edu/uscode/text/16/797d)) | Diretor do escritório de projetos da FERC, que também supervisiona | Requerente da licença |
| Engenheiro independente em project finance ([verbete](https://en.wikipedia.org/wiki/Independent_engineer)) | Financiador | Desenvolvedor ou proprietário |
| Agência de monitoramento da mina Ekati, desde 1997 ([IEMA](https://monitoringagency.net/about)) | Conselho com governos e povos indígenas | Operadora da mina |
| Guia do Community Investment Framework de Nova York (documento do projeto, R10) | Município escolhe a assessoria | Desenvolvedor deposita os recursos |
| Avaliações da EcoVadis ([EcoVadis](https://ecovadis.com/trust-center/esma/)) | Comprador que exige | Comprador e fornecedor avaliado |

**Cliente ideal em 2035 \\[HIPÓTESE\\].** Proprietário de campus de 150 MW ou mais, com acordo executado ou em negociação, pelo menos duas obrigações materiais (um pagamento e uma obrigação física), mecanismo de consequência (como carta de crédito), prazo de dez anos ou mais e acesso possível a dado de terceiro. Ordem de prioridade:

1. **Desenvolvedores de primeira viagem de giga-campi.** Dos 100 maiores projetos anunciados nos EUA, 52 são de empresas que nunca construíram um data center, somando 87 GW ([BNEF](https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/)). Têm pouca estrutura de conformidade e precisam de credibilidade com município e banco.
2. **Operadores controlados por fundos de infraestrutura.** A BNEF projeta 138 GW em mãos de não-hyperscalers contra 57 GW de hyperscalers em 2035, cerca de 70% do total ([BNEF](https://about.bnef.com/?p=26523)). São carteiras, o que favorece contrato-quadro.
3. **Hyperscalers.** Têm equipes próprias e compram mais tarde, quando o município exigir monitor independente ou o padrão estiver estabelecido.

**Fora do perfil:** campus pequeno fora de carteira, acordo sem obrigação material, jurisdição sem acesso a dado de terceiro e pedidos de "selo" favorável.

**Por que o proprietário paga.** Quatro gatilhos, do mais forte ao mais fraco: (1) a cláusula obriga; (2) o custo total cai, de US$ 250 mil para US$ 190 mil anuais equivalentes no cenário da tese, embora isso não valha para todo acordo; (3) financiador ou comprador exige histórico na diligência; (4) obrigações públicas crescem. Cerca de 38 estados oferecem incentivos a data centers com metas de investimento e emprego, e a isenção da Virgínia custou US$ 1,6 bi no ano fiscal de 2025 ([Bloomberg Law](https://news.bloomberglaw.com/crypto/data-centers-won-billions-in-tax-breaks-some-states-are-balking); [Bloomberg Law, jun/2026](https://news.bloomberglaw.com/us-law-week/data-center-tax-breaks-at-risk-as-states-rethink-cost-and-impact)). Incentivo sob escrutínio vira mais obrigação a comprovar, mas fica fora da primeira oferta.`,
    },
    {
      id: "receita",
      titulo: "Modelo de receita e preço",
      resumo:
        "Três pacotes recorrentes por escopo, implantação e continuidade, sem remuneração pelo resultado do achado.",
      conteudo: `A receita é recorrente por acordo acompanhado, em três pacotes definidos pelo escopo, mais implantação e eventos de continuidade cobrados à parte. Nenhuma linha depende do resultado do teste, do valor do fundo ou do porte em MW. O pacote Essencial preserva o cenário da tese v4: US$ 60 mil de implantação e US$ 120 mil por ano.

| Linha de receita | Preço (US$ 2026) | Natureza | Racional \\[HIPÓTESE\\] |
| --- | --- | --- | --- |
| Implantação | 60 mil (Essencial) · 90 mil (Ampliado) · 140 mil (Gigawatt) | Única | Inventário, fichas, acessos e situação inicial; deve pagar seu próprio custo, nunca ser brinde |
| Assinatura Essencial | 120 mil/ano | Recorrente | Até três obrigações equivalentes: aporte, garantia e uma obrigação física |
| Assinatura Ampliada | 230 mil/ano | Recorrente | Quatro a sete obrigações (água, energia flexível, ruído, emprego local, aportes) |
| Assinatura Gigawatt | 400 mil/ano | Recorrente | Oito a doze obrigações em vários instrumentos (acordo comunitário, incentivo estadual, compromissos com financiador) |
| Desconto de carteira | 10% a 20% para cinco ou mais acordos do mesmo dono ou gestor | Ajuste do recorrente | Troca desconto por cláusulas e acessos padronizados, que baixam o custo de servir |
| Dossiê de continuidade | 50 mil por venda ou refinanciamento | Evento, fora do ARR | Entrega obrigações, pendências e acessos para a diligência; paga quem vende ou refinancia |
| Extraordinários | Tempo e material, com teto | Sob demanda | Perícia, contestação complexa, visita adicional; repasse do especialista mais 15% |

**O que a Pactum não cobra \\[DECISÃO\\].** Percentual do fundo, taxa de êxito, preço por MW ou por usuário. Preço por MW cobraria cerca de 35 vezes o custo de servir um giga-campus (modelo \`pacto_model.py\` do projeto) e soaria como taxa sobre a obra. Percentual ou êxito criariam incentivo a achados favoráveis. Acesso por usuário afastaria o município e a fundação, que dão credibilidade ao registro.

**Três testes do preço.**

1. **Contra a alternativa.** No cenário da tese, a combinação atual custa US$ 250 mil por ano e a Pactum, US$ 190 mil anuais equivalentes (assinatura, custos internos retidos e implantação diluída). A conta só favorece a Pactum quando a alternativa passa de US$ 190 mil; abaixo disso não há economia.
2. **Contra o que protege.** Em 15 anos, o Essencial soma US$ 1,86 mi, cerca de 1,9% de um investimento comunitário de US$ 100 mi (100 MW pelo referencial de US$ 1 mi/MW de Nova York). O Gigawatt soma US$ 6,1 mi, cerca de 0,6% de US$ 1 bi num campus de 1 GW pelo mesmo referencial.
3. **Contra referências reais.** A agência da mina Ekati custava cerca de 600 mil por ano em 2009 para fiscalizar uma mina inteira ([IEMA](https://emrlibrary.gov.yk.ca/emrlibrary/Northern%20Latitudes%20Mining%20Reclamation%20Workshop/2009/Documents/13.pdf)). Uma auditoria SOC 2 tradicional custava US$ 50 mil a 100 mil para um objeto mais simples ([Sacra](https://sacra.com/chat/h/5662fea3-6bc5-40c8-be03-f22bc0114039/)). Os pacotes da Pactum ficam na mesma ordem de grandeza.

**Como validar o preço.** Nos pilotos de 2027, enviar propostas com preços diferentes para escopos equivalentes e medir horas reais por obrigação. O preço só se mantém se a margem do Essencial passar de 45% até 2031.`,
    },
    {
      id: "mercado",
      titulo: "Tamanho de mercado: TAM, SAM e SOM em 2035",
      resumo:
        "O mercado é calculado por número de acordos: cerca de US$ 207 mi de TAM e US$ 42 mi de SAM no modelo.",
      conteudo: `Só com data centers, o mercado da Pactum é pequeno e concentrado: cerca de US$ 207 mi/ano de TAM global, US$ 42 mi de SAM e US$ 16 mi de ARR alcançáveis em 2035. O gargalo não é a capacidade instalada, que quadruplica nos EUA, e sim o número de acordos: a capacidade se concentra em poucas centenas de campi muito grandes. Escala de venture exige ampliar o escopo por campus e entrar em infraestrutura adjacente.

| Camada | Definição | Acordos | Receita anual em 2035 (US$) |
| --- | --- | --: | --: |
| TAM | Todos os campi de 150 MW ou mais no mundo, escopo completo, sem filtro de adoção | \\~830 | \\~207 mi (198 mi recorrentes + implantação + eventos) |
| SAM | EUA, EMEA e Brasil; acordos com obrigação de operação monitorável e acompanhamento independente | \\~170 | \\~42 mi (cenários: 8 mi a 170 mi de ARR) |
| SOM | Cerca de 40% do SAM, posição de referência da categoria | \\~70 | \\~16 mi de ARR; \\~17,5 mi de receita |

**Como o SAM dos EUA foi calculado (caso-base).** Método bottom-up por acordo, que é a unidade de venda; a capacidade só entra para contar campi.

| Passo | Valor | Resultado | Base |
| --- | --: | --: | --- |
| Capacidade instalada nos EUA em 2035 | 194 GW | 194 GW | \\[PROJEÇÃO\\] BNEF, jul/2026; a projeção de dez/2025 era 106 GW ([BNEF](https://about.bnef.com/?p=26523)) |
| Parcela em campi de 150 MW ou mais | 75% | 146 GW | \\[HIPÓTESE\\] o pipeline é dominado por giga-campi: 140 campi planejados de 1 GW ou mais ([Cleanview](https://www.cleanview.co/data-centers/us)) |
| Porte médio desses campi | 400 MW | \\~364 campi | \\[HIPÓTESE\\] Cleanview rastreia 1.705 campi de todos os portes nos EUA em dez/2026 |
| Acordos materiais por campus | 1,25 | \\~455 | \\[HIPÓTESE\\] fases e jurisdições distintas |
| Com obrigação de operação monitorável | 60% | \\~273 | \\[HIPÓTESE\\] em 2026 a FAS achou só oito acordos executados ([FAS](https://fas.org/publication/data-center-community-benefit-agreements/)), mas Nova Jersey criou padrão estadual ([NJEDA](https://www.njeda.gov/?p=48891)) e mais de 100 localidades aprovaram moratórias ([FAS/PIRG](https://fas.org/wp-content/uploads/2026/09/Before-Breaking-Ground.pdf)) |
| Contratam acompanhamento independente | 55% | \\~150 | \\[HIPÓTESE\\] precedentes da FERC, do engenheiro independente e da Ekati |
| ACV médio do mercado | US$ 239,5 mil | \\~US$ 36 mi | Mix 30% Essencial, 45% Ampliado, 25% Gigawatt |

EMEA soma cerca de 17 acordos (53,1 GW em 2035 pela [BNEF](https://about.bnef.com/insights/clean-energy/emea-data-center-outlook-5-things-to-know/), com menos cultura de acordo comunitário) e o Brasil, cerca de 3 (hipótese de \\~5 GW). O TAM escala os EUA para o mundo pela fatia americana de cerca de 54% da capacidade hyperscale ([Synergy](https://www.techinsights.com/blog/hyperscale-data-center-count-hits-1136-average-size-increases-us-accounts-54-total-capacity)) e remove os filtros de adoção. A ordem de grandeza confirma a tese do projeto: 100 contratos geram cerca de US$ 12 mi a 24 mi por ano, e só data centers não chegam a US$ 1 bi.

Capacidade e porte dependem do mercado; as duas barras destacadas dependem do que os acordos exigem, e a cláusula-modelo da Pactum pode deslocá-las.

**Alavancas para escala de venture \\[HIPÓTESE, não somadas ao SAM\\].**

| Alavanca | Conta | ARR adicional em 2035 |
| --- | --- | --: |
| Escopo completo do campus (incentivos, tarifas de grande carga, compromissos com financiador) | ACV médio de US$ 225 mil para 380 mil nos \\~70 acordos | +US$ 10,5 mi |
| Infraestrutura adjacente nos EUA (renováveis e baterias) | Mais de 1 TW de solar, eólica e armazenamento entre 2026 e 2036 ([BNEF](https://about.bnef.com/?p=27751)): \\~6.700 projetos de 150 MW × 40% com acordo × 30% terceirizam × US$ 45 mil = SAM de US$ 36 mi; 30% de participação | +US$ 10,9 mi |
| Produtos para quem exige (financiadores e compradores) | 40 instituições × US$ 120 mil, no modelo de dois lados da EcoVadis | +US$ 4,8 mi |
| América Latina e mineração | Sem fonte para o fluxo de compensações; fica qualitativa | — |

Com as três alavancas quantificadas, o ARR de 2035 vai a cerca de US$ 41 mi. Passar de US$ 100 mi exige que a Pactum vire a camada de obrigações de infraestrutura física em geral, uma hipótese sem mercado medido.`,
    },
    {
      id: "unit-economics",
      titulo: "Unit economics",
      resumo:
        "O custo de servir precisa cair: a coorte de 2035 pressupõe 66% de margem e payback de 13 meses.",
      conteudo: `Por contrato, a Pactum só fica saudável quando o custo de servir cai: em 2028 o LTV/CAC é de 1,1x e o payback, de 55 meses; em 2035, com reuso de regras e conectores, chega a 3,5x e 13 meses. Isso faz de 2035 uma tese de margem, não só de volume. Todos os valores são \\[HIPÓTESE\\], calculados no modelo anexo.

| Métrica por contrato | Coorte 2028 | Coorte 2031 | Coorte 2035 | Referência de mercado \\[FATO\\] |
| --- | --: | --: | --: | --- |
| ACV médio (mix de pacotes) | US$ 120 mil | US$ 162 mil | US$ 226 mil | Vanta: \\~US$ 19 mil por cliente; Procore: 2.710 clientes acima de US$ 100 mil ([Procore](https://www.businesswire.com/news/home/20260212491358/en/)) |
| Implantação (margem) | US$ 60 mil (1 mil) | US$ 72 mil (23 mil) | US$ 90 mil (48 mil) | — |
| Horas por ano no Essencial | 500 | 345 | 225 | — |
| Margem bruta | 27% | 52% | 66% | SaaS com serviços: 72%; SaaS puro: 82% ([SaaSRise](https://saasrise.com/blog/saas-benchmark-report-2026)); Procore: 84% |
| CAC (vendas e marketing por contrato novo) | US$ 150 mil | US$ 210 mil | US$ 213 mil | — |
| Vendas e marketing por US$ 1 de ARR novo | 1,25 | 1,30 | 0,95 | Mediana de 1,63 em 2025 ([Benchmarkit via Digital Applied](https://www.digitalapplied.com/blog/saas-marketing-statistics-2026-data-points-trends?es_p=4880540)) |
| Payback do CAC | 55 meses | 27 meses | 13 meses | Mediana de 21 meses em 2025 ([KeyBanc via SaaStr](https://saastr.com/keybancs-2026-ai-x-software-survey-24-growth-only-6-at-the-rule-of-40-and-43-of-vendors-watching-customers-vibe-code-their-product)) |
| Perda anual de contratos | 5% | 5% | 5% | Enterprise \\~5% ([SaaSRise](https://saasrise.com/blog/saas-benchmark-report-2026)); Procore retém 95% |
| LTV (12 anos, desconto de 12%) | US$ 166 mil | US$ 422 mil | US$ 757 mil | — |
| LTV/CAC | 1,1x | 2,0x | 3,5x | Vendas enterprise: \\~3,0x ([SaaSRise](https://saasrise.com/blog/saas-benchmark-report-2026)) |

**De onde vem o custo de servir.** No Essencial de 2035: 225 horas a US$ 75/h (US$ 16,9 mil), especialistas externos (US$ 8 mil), duas visitas (US$ 10 mil), plataforma e dados (US$ 8 mil) e seguro de responsabilidade com reserva jurídica (4% do ACV, US$ 4,8 mil), total de US$ 47,7 mil. Em 2028 o mesmo pacote custa US$ 87 mil, alinhado aos US$ 90 mil da tese v4. A hora de US$ 75 parte das medianas do BLS para cientistas ambientais (US$ 39,53/h, [BLS](https://www.bls.gov/ooh/life-physical-and-social-science/environmental-scientists-and-specialists.htm)) e engenheiros ambientais (US$ 50,08/h, [BLS](https://www.bls.gov/ooh/architecture-and-engineering/environmental-engineers.htm)), com 40% de encargos e uma fração de especialista jurídico.

**Leitura crítica.**

- A melhora depende de as horas por obrigação caírem de 80 para 35 (−56%), premissa mais conservadora que a do \`pacto_model.py\` (80 para 25). Se o custo de servir parar no nível de 2028, a carteira de 2035 tem margem de 39% e LTV/CAC de 2,1x; se parar no de 2031, 55% e 2,9x.
- O CAC de 2035 supõe eficiência comercial acima da mediana, porque parte dos ganhos vem de cláusula e de contrato-quadro. Com a eficiência mediana (US$ 1,63 por US$ 1 de ARR novo), o CAC sobe para US$ 368 mil, o payback para 30 meses e o LTV/CAC para 2,1x.
- Apoio à contestação, controles de independência e seguro ficam no custo dos serviços, não são cortáveis para melhorar margem.
- A margem de 66% fica abaixo de software puro: a Pactum é serviço com tecnologia e deve ser avaliada assim, como o Build, que vende serviço com seed da Index.`,
    },
    {
      id: "distribuicao",
      titulo: "Distribuição: canais, fits e funil",
      resumo:
        "Cláusula, carteira e transação precisam gerar 85% dos ganhos para sustentar o funil projetado.",
      conteudo: `Num mercado de poucas centenas de acordos de alto valor, a Pactum vende por conta nomeada e por quem escreve o contrato, não por volume de leads. No caso-base, 85% dos ganhos de 2035 vêm de cláusula, carteira ou transação; abaixo de 70%, o funil não fecha.

| Canal | Como gera demanda | Evidência \\[FATO\\] | Peso nos ganhos de 2035 \\[HIPÓTESE\\] | Entra em |
| --- | --- | --- | --: | --- |
| Cláusula-modelo e nomeação municipal | Município ou assessor exige monitor independente; a Pactum entra na lista curta | Precedente da FERC; Nova Jersey oferece documentos-modelo aos municípios ([NJEDA](https://www.njeda.gov/?p=48891)); a FAS recomenda monitoramento independente ([FAS](https://fas.org/publication/data-center-community-benefit-agreements/)) | 40% | 2027 |
| Contrato-quadro de carteira | Gestor de infraestrutura ou desenvolvedor padroniza vários campi | Private equity fechou 80–90% das aquisições de data centers desde 2021 ([The Register](https://www.theregister.com/2025/01/14/2024_datacenter_deals/)) | 30% | 2030 |
| Momento de transação | Dossiê de continuidade na venda ou no refinanciamento vira porta para assinatura | Mais de 100 transações de data centers entre janeiro e novembro de 2025 ([S&P via ITPro](https://www.itpro.com/infrastructure/data-centres/data-center-investment-reached-a-record-usd61-billion-this-year)) | 15% | 2030 |
| Venda direta por conta | Abordagem a desenvolvedores de primeira viagem e a eventos do setor | 52 dos 100 maiores projetos dos EUA são de estreantes ([BNEF](https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/)) | 10% | 2028 |
| Parceiros técnicos | Firmas de engenharia e verificação indicam e executam a parte especializada | Indicação de parceiro é o canal mais eficiente (1,3x, contra 1,05x da prospecção e 0,78x de eventos) ([Ebsta/Pavilion](https://benchmarks.ebsta.com/hubfs/V3%202025%20Benchmark%20Report/2025_gtm_digest_-_sales_efficiency.pdf?hsLang=en)) | 5% | 2029 |

**Os quatro fits** ([Brian Balfour](https://brianbalfour.com/four-fits-growth-framework)):

| Fit | Pergunta | Resposta da Pactum | Situação |
| --- | --- | --- | --- |
| Mercado–produto | O problema é real e urgente para quem paga? | Fiscalização de acordos ainda teórica, acordos difíceis até de encontrar, relatórios anuais sem aferição | Hipótese forte, sem validação com comprador |
| Produto–canal | O produto cabe no canal? | O produto é um papel contratual; o canal natural é o contrato e quem o redige ou financia | Coerente; autoatendimento e PLG não servem |
| Canal–modelo | O ACV paga o canal? | ACV de US$ 120 mil a 400 mil sustenta venda de campo; CAC de \\~US$ 210 mil só fecha com margem acima de 60% | Condicional à queda do custo de servir |
| Modelo–mercado | Número de clientes vezes ACV chega a escala? | \\~170 acordos no SAM × \\~US$ 240 mil = \\~US$ 42 mi | Gargalo principal: pede expansão de escopo e de categoria |

**Funil de 2035 (anual, caso-base).** O topo não são leads, são eventos que obrigam alguém a decidir quem acompanha o acordo: 44 novos acordos de campi grandes, 20 vendas ou refinanciamentos e 25 mandatos que voltam à concorrência. Desses 89 gatilhos, 50 se qualificam (obrigação material e orçamento), 35 viram proposta e 15 viram contrato.

A conversão de proposta em contrato (43%) é mais que o dobro da taxa média de vitória em novos clientes B2B, de 19% ([Ebsta/Pavilion](https://benchmarks.ebsta.com/hubfs/V3%202025%20Benchmark%20Report/gtm_benchmarks_digital_report.pdf?hsLang=en)). Ela só se sustenta se a Pactum estiver nomeada na cláusula ou na lista curta. Com 19%, seriam cerca de sete contratos por ano, e o SOM de 2035 cairia quase pela metade.`,
    },
    {
      id: "gtm",
      titulo: "Go-to-Market de 2027 a 2035",
      resumo: "Quatro fases com portões de validação começam em Pensilvânia, Nova Jersey e Ohio.",
      conteudo: `O GTM avança em quatro fases, e cada uma só libera gasto na seguinte quando cumpre um portão mensurável. A ordem segue a lógica dos cases: primeiro provar custo e aceitação com quem escreve o acordo, depois escalar por quem detém carteiras e transações, por último transformar o método em padrão aberto.

Se um portão não fecha, a fase se repete com o mesmo orçamento; o portão 2 é o decisivo, porque mede a queda de horas que sustenta toda a margem.

**Cabeça de praia: Pensilvânia, Nova Jersey e Ohio \\[DECISÃO\\].**

| Estado | Por que entra primeiro | Base |
| --- | --- | --- |
| Pensilvânia | 3º estado em número de data centers operando, em obra ou planejados (316); Lancaster tem o acordo comunitário executado e público usado como molde do case | [Cleanview](https://www.cleanview.co/data-centers/us); [FAS](https://fas.org/publication/data-center-community-benefit-agreements/) |
| Nova Jersey | Padrão estadual para acordos comunitários e hub com documentos-modelo para municípios desde ago/2026: canal pronto para a cláusula | [NJEDA](https://www.njeda.gov/?p=48891) |
| Ohio | 5º estado (292) e revisão de incentivos em curso, o que tende a gerar mais condições a comprovar | [Cleanview](https://www.cleanview.co/data-centers/us); [Bloomberg Law](https://news.bloomberglaw.com/us-law-week/data-center-tax-breaks-at-risk-as-states-rethink-cost-and-impact) |

Virgínia (902) e Texas (859) são maiores, mas entram na fase 2: a Virgínia concentra autoconstrução de hyperscalers, e esta pesquisa não encontrou padrão estadual de acordo comunitário no Texas. A Geórgia também entra na fase 2, já que Atlanta passou o norte da Virgínia em capacidade em obra em 2026 ([CBRE via Data Center Frontier](https://www.datacenterfrontier.com/site-selection/news/55401462/cbre-record-data-center-construction-fails-to-ease-capacity-constraints)). Brasil e Europa ficam para a fase 3, usando as regras de relato já aprovadas (Redata e diretiva europeia de eficiência, documentadas no projeto).

**Posicionamento e mensagens.** "O engenheiro independente das obrigações comunitárias", com a assinatura da marca, "Compromissos em operação".

| Público | Mensagem | Prova que sustenta |
| --- | --- | --- |
| Proprietário | Aprovação, financiamento e venda sem reconstruir anos de documentos, por um custo previsível | Conta de custo total da tese; dossiê de continuidade |
| Município | Fiscalização paga pelo proprietário e escolhida por vocês, com dado de terceiro | Precedentes da FERC e da Ekati |
| Financiador e comprador | O que o ativo deve e se está em dia, verificado e portável | Histórico com versões e pendências |

**Time mínimo em 2027 \\[HIPÓTESE\\].** Um fundador de produto e dados, um ex-assessor jurídico de município ou de infraestrutura e um verificador técnico sênior. O primeiro executivo de contas só entra em 2029, depois de dois contratos fechados pelos fundadores; sem isso, não se sabe o que repetir.`,
    },
    {
      id: "trajetoria",
      titulo: "Trajetória de 2027 a 2035 e métricas-chave",
      resumo:
        "O cenário chega a cerca de 70 acordos e EBITDA positivo em 2035, após cerca de US$ 21 mi de queima.",
      conteudo: `No caso-base, a Pactum chega a 2035 com cerca de 70 acordos ativos, US$ 17,5 mi de receita e o primeiro ano de EBITDA positivo, depois de queimar cerca de US$ 21 mi. É uma empresa de nicho bem posicionada; a eficiência de capital (ARR de 2035 sobre capital captado, cerca de 0,6x) só melhora com as alavancas de expansão. Todos os números são \\[CENÁRIO\\] calculados no modelo anexo.

Cerca de 58% do ARR de 2035 é acrescentado nos três últimos anos, quando o mix migra para os pacotes Ampliado e Gigawatt; a linha tracejada mostra quanto do SAM ainda fica para concorrentes ou para crescimento depois de 2035.

| Ano | Contratos novos | Contratos ativos | Receita total (US$ mi) | Margem bruta | EBITDA (US$ mi) | Queima acumulada (US$ mi) |
| --- | --: | --: | --: | --: | --: | --: |
| 2027 | 2 pilotos | 0 | 0,1 | 10% | −1,0 | −1,0 |
| 2028 | 3 | 3 | 0,6 | 30% | −2,1 | −3,1 |
| 2029 | 5 | 8 | 1,4 | 36% | −2,9 | −6,0 |
| 2030 | 8 | 16 | 2,9 | 43% | −3,9 | −9,9 |
| 2031 | 10 | 25 | 4,8 | 49% | −4,2 | −14,1 |
| 2032 | 12 | 36 | 7,7 | 53% | −3,6 | −17,7 |
| 2033 | 13 | 47 | 10,9 | 57% | −2,3 | −20,0 |
| 2034 | 14 | 58 | 14,0 | 60% | −0,8 | −20,8 |
| 2035 | 15 | 70 | 17,5 | 64% | +1,3 | −20,8 |

Premissas: perda de 5% dos contratos ao ano; mix de pacotes migrando de 100% Essencial em 2028 para 35/45/20 em 2035; despesas de P&D, vendas e administração crescendo de US$ 1,1 mi em 2027 para US$ 9,8 mi em 2035.

**Plano de capital \\[HIPÓTESE\\].** Cerca de US$ 27 mi em quatro rodadas, com folga de 25% sobre a queima: pré-seed de US$ 2 mi (2027), seed de US$ 5 mi (2028), Série A de US$ 12 mi (2030, com \\~US$ 2 mi de ARR) e extensão de US$ 8 mi (2032). A Série A só faz sentido se o portão da fase 1 mostrar queda de horas por obrigação; sem isso, a empresa é uma consultoria e deveria se financiar como tal.

**Métricas que a Pactum acompanha desde o primeiro contrato.**

- **Horas por obrigação acompanhada**: −30% até 2029 e −56% até 2035. É o indicador que mais move a tese.
- **Margem bruta por pacote**: Essencial acima de 45% em 2031 e de 60% em 2035.
- **Parcela dos ganhos via cláusula, carteira ou transação**: 85% no caso-base de 2035, nunca abaixo de 70%.
- **Retenção de receita**: bruta de 95% ou mais; líquida acima de 110% com expansão de escopo.
- **Payback do CAC**: até 24 meses a partir de 2032.
- **Qualidade**: achados revertidos em revisão e contestações procedentes, abaixo de 5% dos achados.
- **Indicador de mercado**: acordos novos no SAM com cláusula de acompanhamento independente, medido por levantamento público como o da FAS.`,
    },
    {
      id: "riscos",
      titulo: "Riscos, hipóteses críticas e como validá-las",
      resumo: "Oito hipóteses têm testes baratos e critérios explícitos para rever a tese.",
      conteudo: `Oito hipóteses sustentam o modelo, e as três primeiras decidem se a Pactum é uma empresa ou uma consultoria. Cada uma tem um teste barato para 2027 e um critério objetivo para mudar a tese.

| Hipótese crítica | Por que importa | Teste barato (2027) | Muda a tese se… |
| --- | --- | --- | --- |
| O proprietário aceita pagar um monitor que não escolhe | É a receita | Dez entrevistas com desenvolvedores estreantes e duas propostas com preço; meta de três cartas de intenção | Menos de dois em dez aceitam a rubrica no acordo |
| O município aceita nomear e supervisionar | É a independência e o canal | Cinco municípios com acordo executado; minuta de cláusula revisada por procuradores municipais | Nenhum aceita o papel ou todos exigem serviço gratuito |
| O custo de servir cai com reuso | É a margem e o LTV/CAC | Dois pilotos com horas cronometradas por obrigação | Horas não caem 30% entre o primeiro e o terceiro acordo |
| Há acesso a dado de terceiro (concessionária, banco) | É a qualidade da evidência | Duas cartas de acesso de concessionárias | O dado só chega pelo operador |
| O universo elegível cresce | É o modelo–mercado | Levantar acordos executados por pedidos de acesso à informação, como fez a FAS | Menos de 30 acordos materiais por ano nos EUA em 2029 |
| A responsabilidade por achado errado é segurável | É a sobrevivência | Cotação de seguro de responsabilidade profissional e limitação contratual | Prêmio acima de 8% da receita |
| A concorrência não empacota o serviço de graça | É preço e participação | Acompanhar IDCA, GRESB, Irth/Boréalis e grandes certificadoras | Um incumbente inclui o acompanhamento sem custo num pacote maior |
| O ciclo de investimento em IA se mantém | É o volume | Usar o cenário baixo da BNEF (106 GW) no plano | Capex recua antes de 2030; o SAM cai para \\~US$ 24 mi |

**O que não entra como argumento de venda.** Reduzir oposição comunitária, baratear financiamento, evitar atraso de obra ou dizer que ninguém faz isso. Essas promessas não têm evidência e, como mostra o recuo da contabilidade de carbono voluntária, demanda sem obrigação some rápido.`,
    },
    {
      id: "fontes",
      titulo: "Fontes",
      resumo:
        "Fontes do documento de dezembro de 2026, com links por tema e limitações de verificação declaradas.",
      conteudo: `Páginas abertas nesta pesquisa (dezembro de 2026), por tema. Documentos internos e o modelo de cálculo estão no projeto Norte Compass.

**Mercado de data centers:** [BNEF, perspectiva dos EUA](https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/) · [BNEF, 194 GW em 2035](https://about.bnef.com/?p=26523) · [BNEF, energia limpa e data centers](https://about.bnef.com/?p=27751) · [BNEF, EMEA](https://about.bnef.com/insights/clean-energy/emea-data-center-outlook-5-things-to-know/) · [Cleanview, campi nos EUA](https://www.cleanview.co/data-centers/us) · [Synergy, investimento hyperscale](https://srgresearch.com/articles/focus-of-us-hyperscale-investment-shifts-dramatically-inland) · [Synergy, fatia dos EUA](https://www.techinsights.com/blog/hyperscale-data-center-count-hits-1136-average-size-increases-us-accounts-54-total-capacity) · [CBRE, H1 2026](https://www.cbre.com/press-releases/north-american-data-center-demand-continues-to-outpace-supply-despite-record-construction) · [Data Center Frontier sobre a CBRE](https://www.datacenterfrontier.com/site-selection/news/55401462/cbre-record-data-center-construction-fails-to-ease-capacity-constraints) · [JLL, meio de 2026](https://www.jll.com/en-us/newsroom/data-center-demand-exceeds-expectations-in-h1-2026)

**Acordos, incentivos e transações:** [FAS, oito acordos](https://fas.org/publication/data-center-community-benefit-agreements/) · [FAS, Before Breaking Ground](https://fas.org/wp-content/uploads/2026/09/Before-Breaking-Ground.pdf) · [NJEDA, plano de data centers](https://www.njeda.gov/?p=48891) · [Bloomberg Law, incentivos](https://news.bloomberglaw.com/crypto/data-centers-won-billions-in-tax-breaks-some-states-are-balking) · [Bloomberg Law, revisão de incentivos](https://news.bloomberglaw.com/us-law-week/data-center-tax-breaks-at-risk-as-states-rethink-cost-and-impact) · [The Register, M&A de data centers](https://www.theregister.com/2025/01/14/2024_datacenter_deals/) · [ITPro, transações de 2025](https://www.itpro.com/infrastructure/data-centres/data-center-investment-reached-a-record-usd61-billion-this-year)

**Precedentes de quem paga:** [FERC, manual de contratados](https://ferc.gov/sites/default/files/2020-04/tpc-handbook.pdf) · [16 U.S.C. § 797d](https://www.law.cornell.edu/uscode/text/16/797d) · [Engenheiro independente](https://en.wikipedia.org/wiki/Independent_engineer) · [IEMA, sobre](https://monitoringagency.net/about) · [IEMA, apresentação de 2009](https://emrlibrary.gov.yk.ca/emrlibrary/Northern%20Latitudes%20Mining%20Reclamation%20Workshop/2009/Documents/13.pdf) · [IEMA, relatório 2020–21](https://monitoringagency.net/wp-content/uploads/2021/11/IEMA-2021_Techical-web.pdf) · [GNWT, relatório Ekati 2023](https://www.gov.nt.ca/ecc/en/ekati-wemp-report-2023)

**Empresas e cases:** [Irth compra a Boréalis](https://www.canadianlawyermag.com/cl-plus/deals/3638) · [Vanta, US$ 300 mi de ARR](https://www.businesswire.com/news/home/20260429269142/en/) · [Sacra, Vanta](https://sacra.com/c/vanta/) · [Vanta, auditores parceiros](https://www.vanta.com/partners/auditors) · [Komo, Vanta](https://komo.ai/directory/vanta) · [EcoVadis, modelo de taxas](https://ecovadis.com/trust-center/esma/) · [EcoVadis](https://ecovadis.com/) · [GRESB, data centers](https://www.gresb.com/a-new-sustainability-benchmark-for-data-centers/) · [UBS sobre GRESB 2025](https://www.ubs.com/ch/en/assetmanagement/insights/asset-class-perspectives/private-markets/articles/gresb-real-estate-and-infrastructure-assessments-2025.html) · [Uptime Institute](https://uptimeinstitute.com/for-designers) · [Procore, resultados de 2025](https://procore.com/press/procore-announces-fourth-quarter-and-full-year-2025-financial-results) · [Reuters via iTiger, Procore](https://www.itiger.com/news/2614672845) · [Unusual Ventures, Carta](https://www.unusual.vc/?p=649) · [Sacra, Carta](https://sacra.com/c/carta/) · [Build](https://thenextweb.com/news/build-8-5m-agentic-real-estate-ai-infrastructure) · [Pulley](https://www.citybiz.co/?p=936101) · [GridCare](https://siliconangle.com/?p=756344) · [Consolidação em carbono](https://sustainabletechpartner.com/?p=15580)

**Benchmarks de operação e vendas:** [Brian Balfour, quatro fits](https://brianbalfour.com/four-fits-growth-framework) · [KeyBanc 2026 via SaaStr](https://saastr.com/keybancs-2026-ai-x-software-survey-24-growth-only-6-at-the-rule-of-40-and-43-of-vendors-watching-customers-vibe-code-their-product) · [SaaSRise 2026](https://saasrise.com/blog/saas-benchmark-report-2026) · [Benchmarkit via Digital Applied](https://www.digitalapplied.com/blog/saas-marketing-statistics-2026-data-points-trends?es_p=4880540) · [Ebsta/Pavilion 2025](https://benchmarks.ebsta.com/hubfs/V3%202025%20Benchmark%20Report/gtm_benchmarks_digital_report.pdf?hsLang=en) · [BLS, cientistas ambientais](https://www.bls.gov/ooh/life-physical-and-social-science/environmental-scientists-and-specialists.htm) · [BLS, engenheiros ambientais](https://www.bls.gov/ooh/architecture-and-engineering/environmental-engineers.htm)

**Documentos do projeto:** tese oficial v4, "Por que 2035 e vantagem econômica", fechamento de lacunas, dossiê da tese, \`pacto_model.py\` e o modelo deste documento, \`claude/pactum_modelo-de-negocio_calculos.py\`. As fontes externas citadas nesses documentos (IDCA, Lancaster, guia de Nova York, Redata) não foram reabertas aqui.`,
    },
  ],
} as const satisfies ConteudoNegocio;
