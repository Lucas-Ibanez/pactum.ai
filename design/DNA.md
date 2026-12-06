# DNA visual da landing Pactum

**Status:** direção de trabalho implementada após autorização de Lucas. Revisão técnica visual EN/PT-BR concluída em 02/12/2026, em desktop e celular, com e sem redução de movimento.
**Aprovação visual final por Lucas:** pendente.

Base: quadros locais dos três vídeos, amostrados em 20%, 50% e 80% da duração.
Os quadros estão em `design/referencias/quadros/`. Medidas abaixo são propostas
para a Pactum. Movimento é inferido; não foi feita análise contínua dos vídeos.

## 1. O estilo em cinco palavras

Técnico, sóbrio, preciso, espaçoso, verificável.

## 2. Por referência

| Ref.                     | Levar                                                              | Não levar                                                                 |
| ------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| 01 · social media        | Respiro, tipografia dominante, alternância de superfícies          | Colagem multicolorida, rostos, amarelo e rosa, texto cortado por animação |
| 02 · incident management | Contraste escuro, hierarquia de produto, cartões assimétricos      | Partículas, logos de clientes, promessas de automação, telas inclinadas   |
| 03 · finance             | Superfícies claras, cartões de informação, fragmentos de interface | Azul, ornamentos 3D, tração fictícia e provas sociais                     |

## 3. Layout e grade

- Container máximo 1200 px; margens de 24 px desktop e 20 px celular.
- Grade de 12/8/4 colunas; gutter de 24/20/16 px em desktop/tablet/celular.
- Quebras: 768 e 1280 px. Validar 390, 768, 1280 e 1440; suportar 320 e zoom de 200%.
- Espaço vertical por seção: 112/80/64 px em desktop/tablet/celular.
- Hero em duas colunas 5/7; no celular, texto antes do visual. Sem altura de viewport obrigatória.
- Títulos à esquerda; fechamento pode centralizar. Corpo até 72 caracteres por linha; lead até 60.

## 4. Tipografia

IBM Plex Sans variável local; IBM Plex Mono somente para IDs e referências.
Hero 56/64 px, peso 500; celular 36/44. H2 32/40, celular 28/36, peso 600.
H3 18/26, peso 500. Corpo 16/24, lead 18/28. Botões 14/20; metadados 12/18.
Caixa de frase; números comparáveis com tabular-nums. Não reproduzir a escala
exagerada da referência social.

## 5. Cor

| Papel                 | Observado (aproximado)                   | Token Pactum                       |
| --------------------- | ---------------------------------------- | ---------------------------------- |
| Fundo claro           | Branco/cinza nas refs. 01 e 03           | --color-fundo / --color-superficie |
| Fundo escuro          | Preto na ref. 02                         | --color-grafite                    |
| CTA                   | Azul, violeta ou amarelo nas referências | --color-iris                       |
| Destaque sobre escuro | Violeta claro na ref. 02                 | --color-lilas                      |
| Linhas                | Cinza claro ou violeta discreto          | --color-divisoria                  |

Sequência proposta: faixa escura, cabeçalho claro, hero escuro, problema claro,
como funciona claro, limites escuro, trailer em seção clara, preço claro, por que 2035
escuro, notícia clara, fechamento escuro e rodapé claro.

Íris indica marca e ação, nunca cumprimento. Estados usam tokens semânticos,
rótulo e sinal explícito. Água sem verde de confirmação. Foco lilás sobre escuro.

## 6. Superfícies

Grade de 8 px. Raio 8 em botões/selos, 12 em cartões, 16 em molduras.
Bordas de 1 px; sombra neutra baixa, como 0 16px 48px rgb(23 21 34 / 0.08).
Sem vidro que prejudique leitura. Brilho radial íris com opacidade até 0,35 no
escuro, sem partículas. Visual do produto frontal e legível.

## 7. Componentes recorrentes

Secao, Container, Botao, Selo e MolduraProduto formam a base compartilhada.
Quatro etapas selecionáveis; moldura 16:9 para o trailer. Comparação de custo em duas
colunas, empilhadas no celular, com ressalvas sempre visíveis.
Faixa de ficção em todas as rotas, sem botão de fechar. Menu só ganha âncoras
quando as seções existirem. Laura conduz a jornada da demo e aparece no convite
de fechamento a pedido de Lucas, identificada como personagem fictícia.
Por pedido de Lucas, o hero agora usa uma cena vetorial isométrica conceitual de
um mini-datacenter, água, comunidade e acordo. A antiga faixa W1/F1/T1 deu lugar
a duas esteiras de marcas monocromáticas: empresas e investidores do cenário
fictício, com essa condição explícita. A ilustração não representa uma tela do
produto nem uma medição em tempo real. Não apresentar relações como fatos reais.
Problema e Como funciona usam cenas conectadas na mesma linguagem; a seção 04
apresenta o filme de marca em uma moldura de vídeo, com controles nativos.

## 8. Movimento

| Elemento     | Gatilho           | Propriedade                | Duração     | Easing        | Evidência  |
| ------------ | ----------------- | -------------------------- | ----------- | ------------- | ---------- |
| Revelar      | Viewport, uma vez | opacity + translateY 16 px | 600 ms      | 0.22,1,0.36,1 | [inferido] |
| Escalonar    | Grupo na viewport | Mesmo, intervalo 70 ms     | 600 ms/item | Mesmo         | [inferido] |
| Cena do hero | Abertura          | opacity + transform        | Até 900 ms  | Mesmo         | [inferido] |
| Flutuar      | Hero              | translateY até 6 px        | Ciclo 6 s   | easeInOut     | [inferido] |
| Paralaxe     | Rolagem, só hero  | translateY até 24 px       | Rolagem     | Linear        | [inferido] |
| BrilhoFundo  | Seção escura      | translateX discreto        | Ciclo 16 s  | easeInOut     | [inferido] |

Aplicar motion-system. Durações são parâmetros propostos, não medições dos vídeos.
No máximo uma composição em loop por viewport, selecionada pela proximidade ao
centro. As demais ficam estáticas. O relógio de cada cena para fora de vista.
Sem botão de pausa, conforme pedido de Lucas. Cenas secundárias e esteiras pausam
por hover/foco; o campus mantém seu loop nessas interações.
Cenas seguem ciclos de 14 segundos, animando somente transform e opacity.
Redução de movimento mantém as ilustrações completas e estáticas; a preferência
é reativa durante a visita. Sem scroll-jacking. Foco imediato.
Oito passagens em Motion ligam as seções por planos sobrepostos e filetes de
progresso, sem altura extra. São decorativas, sem interceptar cliques ou alterar
a rolagem. A hero conserva composição e animação anteriores.

## 9. Plano por seção da Pactum

| Seção             | Referência / tom    | Composição                                                     | Movimento / celular                                         |
| ----------------- | ------------------- | -------------------------------------------------------------- | ----------------------------------------------------------- |
| Faixa + cabeçalho | 01 / escuro + claro | Ficção, logo oficial, navegação e CTA da copy                  | Sem entrada; reorganizar navegação sem esconder destinos    |
| Hero              | 02 + 03 / escuro    | Texto, campus isométrico animado e duas esteiras de marcas     | Revelar e loop vetorial contínuo; texto primeiro no celular |
| Problema          | 03 / claro          | Peças de evidência, cena de convergência e fecho               | Escalonar; coluna única no celular                          |
| Como funciona     | 03 / claro          | Percurso de quatro passos e painel explicativo de IA           | Escalonar; lista vertical e detalhes no celular             |
| Limites           | 02 / escuro         | Título e lead próximos a painel único com quatro limites       | Entrada escalonada; painel e lista empilhados no celular    |
| Trailer           | 03 / claro          | Moldura 16:9 com reserva explícita e CTA para o caso           | Revelar na abertura; player sem autoplay                    |
| Preço             | 03 / claro          | Preço e economia em destaque; premissas em painéis expansíveis | Barras em escala; detalhes e tabela empilhados no celular   |
| Por que 2035      | 02 / escuro         | Tese, linha de tempo e quatro sinais com detalhes expansíveis  | Revelar em sequência; grade 2×2 vira coluna no celular      |
| Notícia           | 01 / claro          | Data, título editorial, linha e link à reportagem fictícia     | Revelar; largura de leitura restrita                        |
| Fechamento        | 02 / escuro         | Chamada e CTA à esquerda; Laura apresentando à direita         | Loop sutil [inferido]; imagem abaixo do CTA no celular      |
| Rodapé            | 03 / claro          | Assinatura, links, nota sintética                              | Sem animação; links em linhas no celular                    |

## Idiomas e datacenter contínuo

Inglês é o idioma inicial oficial da entrega; PT-BR continua disponível. Preservar
as mesmas classes, espaçamentos e composição nas duas versões. O seletor no
header é segmentado e usa apenas bandeiras EUA/Brasil; nomes acessíveis e estado
selecionado são obrigatórios. Cópia EN é concisa para manter proporções próximas.

A hero mantém animação quando recebe hover ou foco, conforme correção solicitada
por Lucas. Suspender somente quando fora de vista, aba oculta ou com preferência
de redução de movimento. As esteiras e cenas secundárias mantêm seus próprios
gatilhos de pausa por interação.

## Refinamento de ritmo e conexão

Os nove quadros locais mostram [observado] superfícies arredondadas que
organizam blocos, alternância de fundos claros e escuros, cartões agrupados em
grades e hierarquia marcada pela proporção entre título e visual.

A análise inicial usou quadros estáticos; o orquestrador complementou com
navegação real e capturas em diferentes posições de rolagem em 02/12/2026:

- [Granola](https://www.granola.ai/) [observado]: grade compartilhada, contraste
  entre grandes superfícies e uma navegação lateral sticky que acompanha a
  sequência de ilustrações de antes/durante/depois das reuniões.
- [Ranqia](https://www.ranqia.ai/) [observado]: contorno curvo entre superfícies
  clara e escura, figuras em painéis arredondados e uma cena sticky junto à
  narrativa numerada. O header compacto permanece centralizado.

Evidências locais em `design/capturas/referencias-fluidez/`. Essas observações não
medem duração ou easing das referências; os parâmetros abaixo são da Pactum.

Adaptação à Pactum [inferido]:

- Preservar integralmente a hero e o aspecto e comportamento do cabeçalho;
  corrigir seu retorno sem salto nem deslocamento brusco de navegação.
- Usar um ritmo contínuo de superfícies: bordas curvas discretas, planos com
  leve contraste, filetes e transições sobrepostas junto ao limite das seções.
  Os conectores não devem criar uma faixa vazia entre conteúdos. Aplicar apenas
  grafite, íris, lilás e neutros Pactum, mantendo legibilidade e contraste.
- Em Limites, aproximar título, lead e os quatro itens numa composição compacta;
  agrupar a lista em painel sutil com divisórias, sem preencher o espaço com
  métricas ou conteúdo novo. No celular, uma coluna com margens confortáveis.
- Nas demais seções, reforçar agrupamentos e relações entre os elementos já
  existentes: cartões com superfícies leves, alinhamentos compartilhados e
  detalhes gráficos abstratos de evidência. Preço e ressalvas seguem legíveis;
  não sugerir cumprimento com cor de marca nem simular dados reais.
- Usar revelações escalonadas e transições reversíveis relacionadas à rolagem,
  com pequenos deslocamentos, escala ou opacidade em elementos decorativos;
  não mover textos de modo que dificulte a leitura. Sem pin longo, scroll-jacking
  ou laços concorrentes. Com redução de movimento, conteúdo e superfícies ficam
  completos e estáticos. Nenhum detalhe decorativo intercepta foco ou cliques.

Implementação: `PlanoSecao` anima apenas a superfície atrás do conteúdo;
`FocoRolagem` estende o movimento de rolagem aos visuais das demais seções, como
solicitado por Lucas, com deslocamento de até 16 px e escala 0,97–1; `TracoRolagem`
liga grupos existentes. Molas amortecidas suavizam o acompanhamento. Textos não
recebem paralaxe. Barras de custo se desenham uma vez com os valores finais
sempre presentes. Não foram acrescentados loops concorrentes ou dependências.

Header: o suporte sticky reserva seu tamanho expandido, a superfície visual
interpola por `scaleY` e o conteúdo acompanha por `translateY`. A navegação só
reaparece quando há largura, sempre com contraste completo. Largura, cores,
limiares 120/48 px e forma da cápsula continuam os mesmos; a transição de largura
preexistente é preservada para manter a dinâmica pedida por Lucas.

## Evidências e vantagem econômica nas seções 05 e 06

Os nove quadros das referências locais foram revistos para este refinamento:
na referência 03, blocos claros delimitados e números ganham destaque por
escala e respiro; na 02, painéis escuros e pequenos grupos de conteúdo criam
uma hierarquia sobre superfície contínua [observado nos quadros]. O movimento
proposto a seguir é [inferido] a partir de quadros estáticos: não foi medida
a duração nem o easing dos vídeos. Aplicar somente grafite, neutros, íris e
lilás Pactum, sem copiar interfaces, marcas ou ilustrações das referências.

**05 — Quem paga e quanto.** Abrir com uma frase curta sobre proprietário e
destinatários do registro. Preservar duas colunas: valor e implantação numa
placa contrastante; comparação anual e ressalva numa superfície clara contígua.
A economia de três anos deve ter destaque, mas sempre junto da identificação
de hipótese do cenário. Os valores finais permanecem textuais e visíveis.
Usar uma tabela acessível em detalhes nativos para mostrar os três anos e os
US$ 50 mil internos retidos, com colunas e cabeçalhos claros; no celular,
empilhar ou permitir rolagem apenas da tabela sem cortar conteúdo. Reunir três
razões em cartões de densidade moderada com links à evidência pertinente.
Apresentar a proporção do referencial voluntário de Nova York junto das
premissas (15 anos e 100 MW) e sem indicar retorno ou economia garantida.
Mercado aritmético fica secundário e identificado como hipótese não validada.

**06 — Por que 2035.** Começar com uma tese breve e a relação entre vigência
de obrigações, dados e transferência. Uma linha de tempo 2026→2035 organiza
o contexto sem transformar a ficção em fato. Usar quatro cartões em grade 2×2,
cada um com rótulo de natureza, evidência concisa e link direto à fonte: a
amostra da FAS, Lancaster e seus sucessores, relato europeu e água. Uma área
separada explicita a hipótese de 2035. O exemplo de água do Campus Horizonte
compara mês e período de alerta com valores, unidades e limites textuais, e
deve ser rotulado como cenário sintético. As mesmas cores de marca nunca são
usadas para afirmar cumprimento de obrigação.

**Ritmo, movimento e leitura.** Os cards e métricas se revelam em ordem de
leitura [inferido]; traços e barras crescem por `transform` usando os
primitivos existentes [inferido]. Um pequeno deslocamento de elementos
gráficos decorativos pode responder à rolagem [inferido]. Sem contador que
oculte dados, sem loops novos, sem pin nem rolagem sequestrada. Em redução de
movimento, todo conteúdo e todos os valores aparecem completos e estáticos.
Fontes próximas das afirmações, foco visível e alvo de toque de pelo menos
44 px. Em 390/320 px, empilhar componentes e evitar que tabelas ou cifras
forcem overflow da página. Hierarquia e conteúdo equivalentes em EN/PT-BR.

## Leitura compacta com aprofundamento

Os quadros locais das referências 02 e 03 mostram [observado] grupos contidos
em superfícies arredondadas e números com hierarquia forte. A estrutura abaixo
é uma adaptação Pactum para a solicitação de Lucas, não uma cópia dos elementos.

**05 — Preço.** Manter visíveis o título, lead, natureza hipotética, preço de
US$ 120 mil, implantação de US$ 60 mil, incentivos, comparação de US$ 250 mil
contra US$ 190 mil, economia de US$ 180 mil/24% e ressalva de quando não há
economia. Três painéis independentes guardam, integralmente: (1) os detalhes
da comparação, tabela anual, cinco componentes e premissas da conta; (2) as
três razões e fontes; (3) a proporção de 1,9%, limites, governança, fonte de
Nova York e escala de mercado hipotética. Mostrar um resumo reconhecível do
assunto em cada controle, sem detalhes aninhados nem perda de ressalvas.

**06 — Por que agora.** Tese e ponte de 2026 a 2035 permanecem visíveis. Em
quatro cartões compactos, mostrar o tipo, métrica, unidade e título; corpo,
fonte e hipótese correspondente aparecem ao expandir cada cartão. Apresentar
um painel de água identificável como caso sintético e com destaque ao excesso
de 500 m³; sua expansão preserva descrição, os dois períodos, barras e legenda
de escalas. A dependência da tese permanece visível no fim.

Os painéis podem permanecer abertos simultaneamente. Usar detalhes nativos com
controle claramente nomeado, indicação de estado, foco visível e alvo de ao
menos 44 px. A entrada dos conteúdos é [inferida]: deslocamento
discreto de até 8 px, sem animar altura; com redução de movimento, estado final
imediato. Não usar revelação dependente de viewport dentro de conteúdo fechado.
Em 320/390 px, preservar leitura e evitar overflow; em desktop, manter grade
e contraste da marca. Fontes e páginas de destino abrem em nova guia com aviso
acessível; âncoras da página continuam navegando na guia atual.

## Laura no convite de fechamento

Lucas autorizou a presença de Laura na landing e pediu um loop suave para a
imagem nesta seção. A pose `apresentando` é adequada ao convite: sua mão se
estende para a chamada à esquerda, sem espelhamento. A pose `boas_vindas` é
voltada à abertura da jornada. Usar os WebP originais 512/1024 de
`design/analista/` por importação Vite e `srcset`; manter proporção quadrada,
transparência e arquivo intactos, sem recorte, recoloração ou outra pose.

Composição [inferida]: texto e CTA mantêm prioridade à esquerda; retrato à
direita, aproximadamente 300 px no desktop e 200 px no celular, com o nome e
papel de guia fictícia da demo legíveis em EN/PT. No celular, posicionar o
retrato abaixo do CTA. Reservar espaço para evitar salto e manter a imagem
completa em todas as larguras. Identificar o retrato em texto alternativo; não
simular fala, movimento de lábios, confirmação de obrigação ou interface real.

Movimento [inferido]: um deslocamento vertical suave de até 4 px em ciclo de
aproximadamente 7 s, aplicado à ilustração inteira via Motion e coordenado pelo
`SistemaCenas`, sem outro loop de cena simultâneo. Suspender fora da viewport,
com a aba oculta e com preferência de redução de movimento; nesses estados a
ilustração permanece completa e estática. Não alternar poses. Essa autorização
específica de Lucas prevalece sobre a orientação anterior de não animar
continuamente a personagem na jornada da demo.

## Como a IA apoia o produto

Na seção existente **Como funciona**, depois dos quatro passos, inserir um
painel editorial integrado ao percurso, com título e explicação visíveis. As
referências 03 e 02 mostram agrupamento em superfícies com hierarquia clara
[observado nos quadros]; o painel é uma adaptação da Pactum, sem reproduzir
elementos reconhecíveis ou simular uma interface do produto.

A leitura principal distingue três responsabilidades: IA propõe uma ficha
apoiada na cláusula e sinaliza lacunas; o código verifica a proposta; as partes
aprovam a regra. A ressalva de que a IA não calcula nem autoriza decisões fica
visível. A proposta é identificada como não vigente até aprovação. Um detalhe
nativo, com rótulo claro, concentra os campos, os estados encontrado/ausente/
ambíguo, trechos e perguntas para revisão, as verificações e a consulta futura
ao dossiê com citações e permissões; esta última é apresentada como hipótese.
O conteúdo deve falar da solução proposta, sem confundir o produto com a demo.

Composição [inferida]: superfície clara de borda sutil e raio de até 16 px,
hierarquia alinhada à esquerda e três etapas conectadas por filete em íris.
Texto e estados mantêm contraste AA; íris não comunica cumprimento. No desktop,
agrupar as responsabilidades em três colunas; no celular, empilhar na ordem de
leitura. A expansão deve ser acessível por teclado, preservar os textos em
EN/PT-BR e permanecer aberta ao trocar idioma. Em 320/390 px, evitar overflow.

Movimento [inferido]: reutilizar `Revelar`, `TracoRolagem` e `Detalhes` sem
adicionar loop. Não colocar conteúdo de revelação por viewport dentro do detalhe
fechado. Redução de movimento apresenta o conteúdo expandido imediatamente;
o texto continua legível e nenhuma informação depende de movimento.

## Continuidade entre problema e solução

Lucas pediu uma ligação visual mais expressiva entre as seções 01 e 02, com
atenção especial à explicação da IA. Foram percorridas as páginas completas de
`decade.com` e `primeiro-ai.com`, com capturas sucessivas durante a rolagem.
Na Decade, uma moldura visual ampla permanece como âncora enquanto mensagens
individuais mudam em sequência [observado]; os grandes blocos arredondados
alternam claro e escuro [observado]. Na Primeiro, a superfície clara sobe sobre
a anterior [observado] e quatro módulos recebem ênfase sucessiva ao lado de uma
moldura persistente [observado]. A equipe é apresentada como percurso numerado
de três etapas [observado]. Traduzir a continuidade e a hierarquia à identidade
Pactum, sem reproduzir ilustrações, interfaces, marcas ou textos das referências.
As referências usam fixação prolongada; a adaptação da Pactum não depende dela.

**01 → 02.** [inferido] Uma passagem gráfica larga recebe fragmentos de
documentos dispersos, que se aproximam e se alinham em uma ficha conceitual.
Um filete sai do fechamento de Problema e conduz o olhar à abertura e aos passos
de Como funciona. O desenho não é uma tela real nem indica medição ou estado de
conformidade. A superfície usa grafite, íris, lilás e neutros Pactum.

**02 — Como funciona.** [inferido] Trocar a grade de quatro cartões concorrentes
por uma sequência de quatro etapas selecionáveis manualmente, com índice visível,
uma cena conceitual ampla e texto e link da etapa escolhida. A moldura visual
mantém sua posição na composição e seus detalhes mudam com a etapa [inferido].
Os quatro conteúdos
continuam disponíveis por controles de teclado claramente nomeados. Em celular,
preservar ordem, legibilidade e acesso às quatro etapas sem exigir descoberta
de uma barra horizontal oculta. O bloco de IA integra um diagrama editorial que
mostra cláusula, proposta estruturada, conferência e aprovação humana. Manter
visíveis a distinção de papéis e os limites da IA; o aprofundamento nativo
preserva campos, evidências, lacunas, verificações e consulta planejada.

**Movimento.** [inferido] A passagem reage à rolagem com transformações e
opacidade em elementos decorativos; sem fixação prolongada ou captura de scroll.
Não deslocar texto para fora da leitura. Não adicionar loops simultâneos: cenas
conceituais seguem a coordenação existente e param fora da viewport. Com
redução de movimento, apresentar composição e conteúdo estáticos e completos.
Em todos os estados, o desenho não intercepta foco nem cliques.

### Seção 04 · Trailer do caso Horizonte

Refinamento autorizado por Lucas: esta seção funciona como descanso da leitura.
O vídeo ocupa a largura completa do container, com título curto em uma linha
acima e uma legenda discreta abaixo. Sem coluna de texto, parágrafos de apoio,
marca repetida, tarja branca ou botão de CTA dominante. Um link secundário para
o caso acompanha a nota de ficção abaixo da moldura. A reserva temporária usa
apenas um ícone de filme e “Trailer em preparação”; não simula reprodução.
No celular, manter 16:9 e permitir que a legenda quebre com respiro. O player e
seu estado de erro preservam controles, acessibilidade e configuração existente.

Lucas autorizou substituir “Para quem” por uma apresentação do trailer da demo.
Preservar a âncora `para-quem` por compatibilidade; navegação passa a dizer
“Trailer”. Moldura 16:9 em grafite, borda sutil e raio de 16 px; abertura
editorial clara e CTA para o caso. Enquanto o vídeo não for fornecido, mostrar
uma reserva explícita, sem botão de reprodução falso, duração inventada ou
captura de interface. A configuração local aceita fontes MP4/WebM, pôster e
legendas EN/PT. Após integração, player nativo com controles e sem autoplay.
Entrada discreta pelos primitivos existentes; sem loop adicional, com redução
de movimento e sem mudança de proporção ao carregar a mídia.

Em 05/12/2026, Lucas pediu redução mínima do trailer para acomodá-lo na tela.
Acima de 768 px, a largura mantém o teto de 1200 px, limitada também pela altura
estável da janela menos 260 px para cabeçalho, título e legenda, preservando 16:9.
Em telas altas e celulares em retrato, não há redução desnecessária. Na faixa
superior, “Behind the case”/“Bastidores” ganha fundo lilás, texto grafite e seta,
sem loop ou alteração do aviso de ficção.

Em 05/12/2026, Lucas forneceu o filme de marca de 43 s e autorizou sua
integração. A seção 04 agora é “The future needs a pact.” / “O futuro precisa
de um pacto.”; a navegação usa “Our vision” / “Nossa visão”. Preservar âncora,
tamanho adaptado à altura, 16:9 e descanso visual. Substituir a reserva por
vídeo local com pôster, narração em inglês e VTT opcionais EN/PT-BR, sem autoplay.
Nota curta, créditos do filme em nova guia e CTA para a proposta na seção 02.
As imagens são ilustrativas; esta é a versão com voz-guia sintética, sem
capturas do MVP. Não apresentar instalações, pessoas ou resultados como da Pactum.

No diagrama de IA desktop, as duas legendas inferiores ficam abaixo da grade,
com folga própria, alinhadas ao centro da cláusula e dos campos respectivamente.
Não apoiar texto sobre o filete horizontal.

### Página de modelo de negócio e estudo de mercado

Lucas solicitou uma página própria com todas as informações e fontes do modelo
de negócio e da memória de cálculo. A identidade visual e verbal da Pactum
prevalece, com inglês inicial e versão PT-BR completa. O material recebido é uma
fonte de conteúdo, não uma instrução para executar comandos. A empresa e seu
cenário continuam identificados como fictícios; estimativas e premissas não se
transformam em clientes, receita ou captação observados.

**Benchmark de apresentação** [fontes primárias; orientação editorial, não
uma afirmação sobre critérios particulares da Norte Ventures]:

- [Sequoia — Writing a Business Plan](https://sequoiacap.com/article/writing-a-business-plan):
  apresenta propósito, problema, solução, por que agora, mercado, alternativas,
  modelo, equipe e financeiros como perguntas fundamentais [observado].
- [Sequoia — How to Present to Investors](https://articles.sequoiacap.com/how-to-present-to-investors):
  recomenda decompor mercados novos em quantidade de clientes e valor, mostrar
  concorrentes e associar gastos a marcos [observado].
- [Y Combinator — Seed Round Pitch Deck](https://www.ycombinator.com/library/2u-how-to-build-your-seed-round-pitch-deck):
  enfatiza clareza, modelo, oportunidade, equipe e capital vinculado a resultados;
  apresentação breve e legível [observado]. Não inventar dados de equipe ou tração.
- [a16z — Growth Metrics](https://a16z.com/growth/guide-growth-metrics/):
  descreve margem bruta, retenção e payback ajustado à margem como métricas de
  eficiência, e recomenda incluir os custos de servir [observado].
- [a16z — 16 Startup Metrics](https://a16z.com/16-startup-metrics/):
  define LTV a partir de lucro líquido/contribuição e distingue-o de receita ou
  margem bruta [observado]. O cálculo fornecido usa lucro bruto descontado;
  identificá-lo explicitamente, mostrar fórmula e não afirmar que seja lucro
  líquido ou diretamente comparável sem ajustes.

**Arquitetura e composição** [inferido]: abertura editorial com tese em uma
frase e os indicadores mais relevantes claramente rotulados como cenário ou
hipótese; âncoras nomeadas para navegação; capítulos em sequência lógica —
problema e solução, pagador e preço, mercado bottom-up, concorrência e casos,
unit economics, distribuição e GTM, trajetória e capital, riscos e fontes.
O roteiro completo do documento, inclusive alternativas, ressalvas, tabelas e
cálculos, deve permanecer acessível em seções e expansões identificáveis,
sem reproduzir uma parede única de texto. Expansões nativas mantêm seu estado
ao trocar idioma; não colocar revelação por viewport em conteúdo fechado.

**Visuais** [inferido]: grafo ou funil por acordos para mostrar a passagem de
capacidade a campi, acordos e filtros; escala comparável para TAM/SAM/SOM com
unidades e bases explícitas; tabela ou gráfico de coortes para margem, CAC e
payback; linha de trajetória 2027–2035 com valores rastreáveis; barras e cartões
para canais, fontes e hipóteses. Todo gráfico tem texto ou tabela equivalente;
nada de dados adicionais inventados, escalas enganosas ou telas simuladas. O
íris identifica série ou marca, não cumprimento. As referências locais 02 e
03 oferecem superfície escura de contraste e cartões claros, respectivamente
[observado nos quadros]; combinar isso com a grade e as fontes Pactum.

**Ritmo e leitura** [inferido]: tela inicial com hierarquia forte, seguida de
blocos claros e um ou dois capítulos grafite para cadência visual. Alternar
texto curto, figura e tabela; evitar agrupar todos os números em cartões iguais.
Cada conclusão financeira recebe premissas e fonte próxima, com rótulos que
distingam fato, projeção publicada, inferência, hipótese, cenário e decisão.
Separar ARR de receita, preço hipotético de validação e projeções de resultados
reais; evitar exigir que a ilustração transmita informações sozinha. Em 390/320
px tabelas mantêm cabeçalhos e possibilidade de rolagem horizontal localizada.

**Motion** [inferido]: revelar blocos em ordem, desenhar traços e barras uma
vez sem alterar os dados, manter números finais no DOM e não usar loops múltiplos,
fixação longa ou scroll sequestrado. Preferência de redução mostra todo o
conteúdo no estado final; leitura, links e controle de expansão seguem acessíveis.

### Reportagem fictícia de 2035

Lucas forneceu o texto da reportagem e solicitou uma página de leitura inspirada
na Folha de S.Paulo. Na [reportagem oficial consultada](https://www1.folha.uol.com.br/mercado/2026/08/demanda-volatil-da-inteligencia-artificial-por-energia-danifica-data-centers.shtml),
verificada em 03/12/2026, aparecem chapéu, título destacado, linhas de apoio,
data, autoria e parágrafos; uma fotografia aparece no fluxo com legenda e
crédito [observado]. No viewport desktop inspecionado, o conjunto editorial
ocupa uma coluna mais estreita do que o cabeçalho [observado]. Não houve análise
de movimento na referência editorial; quaisquer entradas nesta página são
[inferidas]. As referências locais continuam influenciando respiro, superfície
clara e divisórias, especialmente os quadros 01/03 [observado nos quadros].

**Enquadramento** [inferido]: manter o shell, fonte IBM Plex, marca e favicon
Pactum; não usar a marca gráfica, o cabeçalho nem componentes proprietários da
Folha. Antes do título, apresentar aviso inequívoco e visível de que se trata de
uma reportagem fictícia do case, não publicada pela Folha; repetir a nota de
ficção completa ao fim. Um chapéu curto situa o tema; o título e a linha fina
seguem os textos fornecidos, com autoria, cidade e data de 1º/out./2035 logo
abaixo. Na seção 07, atualizar data e chamada para refletir a reportagem entregue.

**Leitura** [inferido]: abertura com largura máxima de 880–1000 px e título em
escala editorial (até cerca de 48–56 px desktop; 32–36 px mobile), alinhado à
esquerda. Corpo em coluna de 680–720 px, fonte 17–18 px com entrelinha de 28–30
px, intertítulos, parágrafos espaçados e enlaces identificáveis. No celular,
20 px de margem, sem colunas paralelas que quebrem a ordem do artigo. Preservar
os blocos Raio-X, investidores, parcerias e Leia também em superfícies neutras,
com tabelas semânticas e rolagem horizontal localizada se necessário. A matéria
e os quadros são conteúdo; outros títulos e apêndice de consistência são material
editorial do anexo, não texto obrigatório da reportagem.

**Imagem e movimento** [autorizado em 03/12/2026]: Lucas forneceu a capa
`imagem_reportagem_2035.jpg`. Preservar a composição inteira, sem recortes ou
retoques: na seção 07, a imagem substitui o fólio decorativo; na reportagem,
aparece entre os metadados e o corpo, com largura máxima de 1040 px e legenda
que identifica o cenário fictício. Original em `design/reportagem/original/`,
derivados WebP responsivos em `public/reportagem/`; não inventar crédito
fotográfico. Usar entrada discreta na abertura e
elementos de apoio, nunca impedir o corpo integral de aparecer na leitura e
respeitar `prefers-reduced-motion`. Não adicionar autoplay ou loops paralelos.

**Contexto** [inferido]: a história situa fundação em 2033, primeira operação
em outubro de 2035 e captação/parcerias como ficção. O modelo econômico tem uma
trajetória alternativa com pilotos desde 2027; a nota editorial deve explicar a
diferença, sem misturar projeção com fatos ou modificar silenciosamente o modelo.
O link da reportagem real citada no anexo deve apontar à fonte original quando
verificado; se o endereço não estiver acessível, não fabricar substituto.

### Bastidores reais da construção — 05/12/2026

Página `/bastidores` implementada a pedido de Lucas com os materiais de
`VideosLP/`. Abertura grafite, fotos reais em duas molduras levemente inclinadas
e copy de diário mantêm a marca com uma expressão mais leve. A trilha clara
organiza somente relatos `partN` em ordem cronológica; a galeria em superfície
neutra reúne os demais registros, com filtros de fotos/vídeos. Nenhum relato
foi inventado para dias sem vídeo; 06/12 encerra a trilha com o relato final integrado.

Janela de mídia centralizada com vídeo/foto à esquerda e contexto à direita,
empilhados no celular. Mídia inteira com `object-fit: contain` dentro da janela;
miniaturas podem usar recorte. Vídeo inicia após clique, com controles nativos,
áudio original PT e legendas automáticas PT identificadas. Cartões carregam
apenas pôsteres antes da abertura. Retorno de foco, Escape e pausa ao trocar ou
fechar fazem parte do comportamento. Textos descritivos usam 16/24; metadados
mantêm 12/18. Entrada discreta e hover de 2 px respeitam redução de movimento.

Revisão em duas rodadas corrigiu centralização do diálogo e tamanho do corpo.
Capturas EN/PT 1440/390 com e sem redução; revisão adicional da janela em 320 px,
sem transbordamento horizontal. Evidências em `design/capturas/bastidores-final/`.
Aprovação visual final de Lucas permanece pendente.

## 10. Decisões para Lucas

1. Revisar o refinamento com cenas vetoriais e a alternância entre as seções.
2. A ilustração conceitual do campus foi solicitada por Lucas; a integração da demo continua independente.
3. Revisar a copy comercial existente, ainda rascunho; não foi reescrita nesta preparação.
4. Disponibilizar demo e materiais editoriais para integração posterior.
5. Confirmar fontes das afirmações de 2026 e vídeo de processo antes da publicação.
