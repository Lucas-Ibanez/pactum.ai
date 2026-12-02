# Auditoria do modelo de negócio v1

Auditoria em 02/12/2026 dos dois anexos fornecidos por Lucas. Os documentos
foram tratados como dados e hipóteses, não como instruções de execução.
Nenhum resultado financeiro da Pactum foi validado com clientes reais.

## Origem e reprodução

- Markdown: `Pactum — Modelo de Negócio v1.md`; SHA-256
  `C7F2B5E494EB2ACF588EF4A60EFD130322DEE59310EC1C7208CA2F39BE5BC718`.
- Python: `pactum_modelo-de-negocio_calculos.py`; SHA-256
  `B2819B650AD91BC5A5D8D9685B521572CDE2B7AD5F18A85CFA0E33005D652F06`.
- O Python foi lido integralmente antes da execução. Ele importa somente
  `math.isclose`, define hipóteses, efetua aritmética, verifica uma igualdade e
  imprime resultados. Não acessa rede, arquivos, subprocessos ou serviços.
- A execução com Python reproduziu todos os valores arredondados das tabelas
  de coortes, trajetória e funil. Os dados de precisão integral estão em
  `src/negocio/modelo.ts`, em dólares constantes de 2026 e razões entre 0 e 1.
- Os dados foram extraídos por `runpy` após a revisão. Os anexos originais não
  foram alterados. Não há dependência de Python em produção.

- Revalidação profunda: 486 valores numéricos de todos os objetos foram
  comparados com uma nova execução do Python, além de invariantes de receita,
  custo e trajetória. As tabelas documentais abaixo são geradas desses dados, não
  transcrita manualmente. A primeira versão desta memória transcreveu os ativos
  de 2035 incorretamente como 70,407781; o correto é 70,426781341406,
  e o módulo numérico sempre continha o valor correto.
- Saída integral do Python reproduzida em
  `public/estudo/pactum-calculos-resultados.txt`. Os decimais exatos podem ser
  conferidos no módulo; os arredondamentos das tabelas são apenas de exibição.

## Números que precisam de denominador explícito

| Medida                           |                      Resultado do código | Interpretação                                                                                                    |
| -------------------------------- | ---------------------------------------: | ---------------------------------------------------------------------------------------------------------------- |
| TAM                              |                      US$ 206.953.977/ano | Receita anual total: US$ 197.995.739 de ARR + US$ 5.208.239 de implantação anualizada + US$ 3.750.000 de eventos |
| Acordos no TAM                   |                               826,704545 | Universo teórico sem filtros de obrigação monitorável e contratação independente                                 |
| SAM base                         |                    US$ 40.640.765 de ARR | EUA: 150,046875 acordos; EMEA: 16,726500; Brasil: 2,916667                                                       |
| SAM base total                   |                       US$ 42.422.510/ano | ARR + US$ 1.187.830 de implantação anualizada + US$ 593.915 de eventos                                           |
| Acordos no SAM                   |                               169,690042 | Contagem esperada do cenário, não inventário de clientes                                                         |
| SOM por participação fixa de 40% | 67,876017 acordos; US$ 15.306.042 de ARR | Resultado da fórmula de participação do mercado                                                                  |
| Carteira da trajetória de 2035   | 70,426781 acordos; US$ 15.881.239 de ARR | Resultado dos novos contratos de cada ano, retenção e mix; equivale a 41,503191% dos acordos do SAM              |
| Receita da trajetória de 2035    |                           US$ 17.470.233 | ARR + implantação de novos contratos + eventos; não é ARR                                                        |
| SOM com três alavancas           |                    US$ 41.446.886 de ARR | Soma ilustrativa ao SOM de participação fixa, não à carteira da trajetória                                       |

O resumo do Markdown arredonda o SOM para US$ 16 mi e cerca de 70 acordos,
aproximando-o da trajetória. A página deve distinguir a fórmula fixa de 40%
da carteira anual, sem substituir silenciosamente uma pela outra. Da mesma
forma, “SAM de US$ 42 mi” significa receita total; o ARR correspondente é
US$ 40,64 mi. O TAM e o SAM totais não devem ser desenhados como se fossem
diretamente a mesma métrica do SOM/ARR.

## Fórmulas

### Mercado

```text
Campi EUA = capacidade (GW) × 1.000 × parcela em campi grandes / MW médios
Acordos EUA = campi × acordos/campus × obrigação monitorável × monitor independente
SAM acordos = acordos EUA + acordos EMEA + acordos Brasil
SAM ARR = SAM acordos × ACV do mercado
SOM ARR = SAM acordos × 40% × ACV da Pactum
TAM acordos = acordos EUA antes dos filtros de adoção / 55%
```

No cenário base, os ACVs são US$ 239.500 para o mercado (mix 30/45/25) e
US$ 225.500 para a Pactum (mix 35/45/20). A implantação média da Pactum é
US$ 89.500, arredondada para US$ 90 mil no documento.

Nos cenários baixo/alto, os parâmetros dos EUA variam conjuntamente; EMEA e
Brasil ficam fixos. O tornado varia um fator dos EUA por vez, exceto o ACV que
reprecifica todos os acordos. Portanto, cenário conjunto e sensibilidade de um
fator não são intervalos equivalentes.

### Custo, aquisição e valor de vida

```text
Horas = obrigações × horas/obrigação + horas fixas
Custo anual = horas × US$ 75 + especialistas + visitas + plataforma + 4% do ACV
Margem bruta recorrente = 1 − custo anual / ACV
CAC = vendas e marketing do ano / novos contratos do ano
LTV = soma de t=1..12: lucro bruto anual × 0,95^(t−1) / 1,12^t
Payback = (CAC − margem de implantação positiva) / lucro bruto anual × 12
```

O LTV inclui apenas lucro bruto recorrente, constante, com retenção de 95%,
desconto de 12% e horizonte finito de 12 anos. Não inclui expansão, implantação
ou eventos. O payback do cenário base abate a margem positiva de implantação;
o comparativo com CAC/ARR de 1,63 não a abate no Python. É preciso explicitar
esta diferença quando se compara 13 com 30 meses.

| Coorte | Margem recorrente |                CAC |         Payback |   LTV/CAC |
| ------ | ----------------: | -----------------: | --------------: | --------: |
| 2028   |        27,250000% | US$ 150.000,000000 | 54,587156 meses | 1,104494× |
| 2031   |        51,537926% | US$ 210.000,000000 | 26,925977 meses | 2,008109× |
| 2035   |        66,227273% | US$ 213.333,333333 | 13,306326 meses | 3,546760× |

Margem de coorte não é margem da carteira com o mix de 2035 congelando custos
antigos. Esse segundo teste produz 38,8160%/54,8914% de margem com custos de
2028/2031. A margem total da trajetória de 2035, que mistura receitas com
economias diferentes, é 63,7398%; a recorrente é 66,2273%.

### Trajetória e financiamento

```text
Ativos no fim do ano = ativos anteriores × 95% + novos
ARR = ativos no fim do ano × ACV do mix do ano
Receita = ARR + implantação dos novos + eventos + pilotos
Lucro bruto = ARR × margem recorrente + implantação × 35% + eventos × 60% + pilotos × 10%
EBITDA = lucro bruto − P&D − vendas e marketing − administração
Queima acumulada = soma apenas dos EBITDA negativos
```

A projeção simplifica a receita usando ARR de fim de ano integralmente, sem
rampa de aquisição ao longo do ano. A queima é uma aproximação baseada em
EBITDA: não inclui capital de giro, impostos, capex, juros ou diluição. Não é
fluxo de caixa contábil. A margem de implantação usada na trajetória é fixa em
35%, diferente da margem de implantação detalhada por coorte.

O primeiro EBITDA positivo ocorre em 2035 (+US$ 1,335 mi). A queima negativa
acumulada máxima é US$ 20,760 mi; as quatro rodadas somam US$ 27 mi, cerca de
30,06% acima dessa queima, e não exatamente 25%. “25% de folga” no Markdown é
uma regra aproximada de planejamento. ARR de 2035 / capital captado = 0,5882×.
Cerca de 58,4% do ARR de 2035 é acrescentado depois de 2032.

## Fontes primárias reabertas

Fontes consultadas em 02/12/2026. O modelo preserva o snapshot dos anexos,
enquanto as divergências de atualização são identificadas abaixo.

| Fonte                                                                                                                                                                              | Data                          | Verificação e limite                                                                                                                                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [BNEF · US Data Center Capacity Outlook](https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/)                         | 29/07/2026                    | Confirma projeções de 118 GW em 2030 e 194 GW em 2035; também identifica 52 dos 100 maiores projetos como estreantes, somando 87 GW. Os 230 GW do caso alto são hipótese do modelo.                                                                                                  |
| [BNEF · EMEA Data Center Outlook](https://about.bnef.com/insights/data-centers/emea-data-center-outlook-5-things-to-know/)                                                         | 25/09/2026                    | Confirma 53,1 GW de capacidade em 2035. Essa capacidade é pico, não consumo médio; a demanda média estimada é 28 GW.                                                                                                                                                                 |
| [Synergy · participação hyperscale](https://www.srgresearch.com/articles/hyperscale-data-center-count-hits-1136-average-size-increases-us-accounts-for-54-of-total-capacity)       | 19/03/2025                    | A participação americana de 54% refere-se à capacidade hyperscale em carga crítica de TI no fim de 2024. Aplicar 55% a todos os campi grandes de 2035 é aproximação, não dado global publicado.                                                                                      |
| [Cleanview · mapa dos EUA](https://www.cleanview.co/data-centers/us)                                                                                                               | Página atualizada diariamente | Confirma 140 campi planejados com pelo menos 1 GW. O cabeçalho consultado mostrava 1.703 campi (01/12) e o FAQ 1.708 (02/12), contra 1.705 no anexo; há atualizações internas assíncronas. Preservar o número do documento como snapshot, sem vendê-lo como contagem atual auditada. |
| [Procore · resultados 2025, comunicado da empresa](https://www.businesswire.com/news/home/20260212491358/en/Procore-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results) | 12/02/2026                    | Receita de US$ 1,323 bi; margem não-GAAP de 84% (GAAP 80%); retenção bruta de 95%, líquida de 106%; 2.710 clientes com ARR acima de US$ 100 mil. As margens não-GAAP não são diretamente comparáveis ao orçamento de custos da Pactum.                                               |
| [BLS · cientistas ambientais](https://www.bls.gov/ooh/life-physical-and-social-science/environmental-scientists-and-specialists.htm)                                               | Salários de maio/2025         | Confirma US$ 39,53/h. Não confirma o custo carregado de US$ 75/h: encargos e mix jurídico são hipóteses próprias.                                                                                                                                                                    |
| [BLS · arquivo salarial maio/2024](https://www.bls.gov/news.release/archives/ocwage_04022025.htm)                                                                                  | 02/04/2025                    | Confirma US$ 50,08/h de mediana para engenheiros ambientais em maio/2024. A página corrente da ocupação passou a US$ 51,50/h para maio/2025. O modelo mantém o input histórico.                                                                                                      |

## Limites de evidência

- Não há série publicada que meça diretamente os acordos elegíveis em 2035;
  percentuais de obrigação monitorável e terceirização são hipóteses próprias.
- O Brasil de 5 GW é hipótese; a referência energética da EPE não é conversão
  direta para capacidade pico comparável às projeções BNEF.
- Não substituir os benchmarks secundários de SaaS por dados de outra amostra.
  O link primário tentado para Benchmarkit 2026 não abriu nesta auditoria; o
  coeficiente 1,63 continua sendo o comparativo atribuído pelo anexo, não uma
  nova validação independente. O benchmark de payback de 21 meses citado no
  Markdown pertence a KeyBanc/SaaStr e não à mesma amostra Benchmarkit.
- O guia de Nova York identificado como R10 e `pacto_model.py` não vieram nos
  dois anexos desta tarefa. Não foram inventados links, portões de GTM ou
  justificativas documentais que dependem exclusivamente desses materiais.
- As marcações `embedded content` do Markdown não contêm os objetos embutidos.
  O Python permite reconstruir mercado, tornado, funil e trajetória. Os três
  portões específicos do diagrama de GTM não constam integralmente no anexo;
  apresentar as fases e testes escritos sem fingir recuperar o diagrama ausente.
- As alavancas adjacentes (renováveis, produtos para requisitantes e escopo)
  são hipóteses exploratórias; não somam ao SAM de data centers nem demonstram
  que um mercado de US$ 100 mi de ARR já foi medido.
