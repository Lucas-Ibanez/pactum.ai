# Estado do projeto

Atualizado em 05/12/2026. A landing, o estudo de negócio, a reportagem fictícia
e os bastidores estão implementados. O MVP externo está conectado aos botões da landing.

## Resolvido

- Manifesto npm, versões exatas, lockfile, Node 24 e instalação reproduzível.
- React, TypeScript estrito, alias `@/`, Vite, Tailwind 4 e Motion.
- Tokens conectados ao kit original; fontes WOFF2 locais com licenças preservadas.
- SVGs oficiais de marca em `public/marca/`; originais em `design/branding/`.
- Rotas e estrutura mínima com aviso de ficção, salto para conteúdo e foco visível.
- Secao, Container, Botao, Selo, MolduraProduto, Revelar, Escalonar, Flutuar,
  Paralaxe e BrilhoFundo. A página usa MotionConfig com reducedMotion=user.
- Testes unitários e E2E, axe, script de capturas, lint e CI.
- DNA preenchido como proposta a partir dos quadros das três referências.
- Notas das referências e correção do caminho da personagem na documentação.

## Decisões adotadas

- Aplicação estática, sem servidor de negócio: o caso demonstrativo será integrado
  depois, mantendo o motor isolado. Não há motivo atual para banco, login ou CMS.
- Estado local de React basta nesta fase; nenhuma biblioteca global de estado.
- Não usar biblioteca de componentes que substitua os tokens da marca, scroll-jacking,
  fontes remotas, pixels de rastreamento ou imagens externas.
- Navegação comercial e âncoras estão integradas às nove seções. O menu móvel fecha
  ao escolher um destino ou pressionar Escape.
- Copy em catálogos EN/PT-BR. As seções 05/06 foram fundamentadas com o material
  de Lucas e fontes reabertas, distinguindo evidências e hipóteses do cenário.
  Mensagens temporárias seguem separadas nos catálogos `preparacao`.
- As configurações de agentes já existentes foram preservadas; os modelos seguem
  a seleção do kit. Sua disponibilidade depende da instalação do Codex.

## Materiais e decisões externos ao ambiente

| Item                                          | Situação real                                                         | Quando necessário                            |
| --------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------- |
| Revisão visual por Lucas                      | Implementação autorizada; revisão do resultado pendente               | Próxima revisão de design                    |
| Copy comercial                                | EN/PT; seções 05/06 fundamentadas com fontes e hipóteses explícitas   | Revisão editorial antes da publicação        |
| Motor, dados e testes da demo                 | Mantidos no repositório próprio; MVP publicado com acessos na landing | Evolução independente do MVP                 |
| Roteiro consolidado v2 e contrato API-JORNADA | Citados pelo kit, não fornecidos                                      | Validar cenário e falas da personagem        |
| Reportagem de 2035                            | Implementada EN/PT em `/2035`, com ficção explícita                   | Revisão editorial de Lucas                   |
| Fontes das afirmações e custos                | 05/06 com links diretos e auditoria em docs/FONTES-05-06.md           | Completar fontes das demais rotas editoriais |
| Vídeos do processo                            | 9 relatos + 14 registros de galeria integrados em `/bastidores`       | Falta o relato de encerramento de 06/12      |
| URLs/créditos das referências                 | Não fornecidos                                                        | Documentar atribuição da pesquisa visual     |
| Domínio e hospedagem                          | Não definidos                                                         | Metadados, SEO, fallback SPA e publicação    |

Estes itens não impedem trabalhar localmente; não foram substituídos por conteúdo
inventado. Preencher quando os respectivos materiais estiverem disponíveis.

## Alcance da validação atual

Os testes E2E exercitam as larguras 390, 768, 1280 e 1440. Cobrem navegação por
âncoras, menu móvel, Escape, parâmetros de eventos, recursos locais, overflow,
axe e visibilidade dos conteúdos após as entradas ao rolar. Há verificações com
redução de movimento em todas as larguras para os primitivos usados. As capturas
padrão cobrem 1440/390 com e sem redução de movimento. Os testes também verificam
que os loops executam, pausam, retomam e param fora de vista, sem duas cenas
simultâneas em execução.

## Primeira versão visual

Nove seções: Hero, Problema, ComoFunciona, Limites, Trailer, Preco, PorQue2035,
Noticia e Fechamento. Paleta e fontes oficiais preservadas. Visual de cenário
em HTML/CSS com os dados existentes, sem telas falsas ou imagens externas.
Entradas com Motion e quatro cenas vetoriais animadas: campus isométrico,
convergência de documentos, percurso de evidência e participantes do acordo.
Um coordenador executa apenas a cena mais próxima do centro da viewport; as
outras ficam estáticas. Cenas secundárias pausam por hover/foco; o campus mantém
seu loop nessas interações. Sem botão de pausa, conforme pedido de Lucas.
Oito passagens por superfícies e filetes ligados à rolagem conectam as
seções. Redução de movimento, inclusive alterada durante a visita, mantém as
cenas estáticas. Nenhuma mídia GIF/vídeo ou biblioteca nova foi adicionada.
A copy comercial e suas descrições acessíveis têm catálogos EN/PT-BR.
As ilustrações são SVGs nativos do projeto.

## Acesso ao MVP externo

O MVP está publicado em `https://pactum-three.vercel.app/`. Os acessos do
cabeçalho (incluindo menu móvel), hero, quatro passos, preço e fechamento abrem
nova aba. O contrato verificado em 05/12/2026 exige `v=2.0` nos links específicos:
`?v=2.0&evento=E00` (também E01, E05, E14) e `?v=2.0&tela=conta` para custos.
Destinos centralizados em `src/app/destinos.ts`, consumidos pelos catálogos EN/PT.

O MVP apresenta preferências na primeira visita e depois abre a etapa solicitada.
Os cinco destinos específicos foram verificados ao vivo, inclusive após “Get
started”, sem avisos de versão/evento inválido. `/demo?evento=...` é um acesso
legado com botão para abrir o MVP na etapa indicada, sem redirecionamento
automático que interrompa a página. O idioma e a posição da landing permanecem
na guia original. O motor continua no repositório próprio; não é importado aqui.
Os links de código-fonte no rodapé continuam apontando aos repositórios GitHub.

Os testes dos acessos verificam cada CTA em EN/PT, incluindo a versão do menu
móvel, a nova aba sem `window.opener` e a preservação da origem. A resposta do
deploy externo é simulada apenas no E2E da landing para evitar dependência de
rede; o contrato real foi verificado separadamente no MVP publicado. A revisão
visual do acesso legado cobriu 1440/390 EN/PT com e sem redução de movimento,
sem overflow ou violações sérias/críticas do axe; botões com 12 px de intervalo
e retorno secundário. Capturas em `design/capturas/mvp-acesso/`.

Validação final desta integração: tipos, lint, 9 testes unitários, build e
formatação aprovados; **112 cenários E2E aprovados** nas quatro larguras,
incluindo os oito novos cenários de acesso ao MVP. Auditoria técnica sem
bloqueios e revisão visual concluída em duas rodadas.

## Publicação

A versão de desenvolvimento mantém noindex por intenção. Antes de publicar, retirar esse
marcador somente com conteúdo final, adicionar descrição social e URL canônica
reais, decidir pré-renderização para mecanismos de busca e testar refresh de
todas as rotas no host escolhido. Não criar robots, sitemap ou links sociais
com domínio presumido. Os vídeos e as imagens originais de design não são
copiados para dist; somente os recursos usados pelo aplicativo são entregues.

## Idioma oficial e continuidade da hero

A entrega inicia em inglês, com seletor por bandeiras EUA/Brasil no header e
tradução integral para PT-BR. Textos visíveis, SVGs, nomes acessíveis, títulos do
documento e páginas reservadas consomem o contexto de idioma. As duas versões
preservam rotas, IDs, estrutura visual, dados e ressalvas. O contrato TypeScript
exige todas as mesmas chaves e preserva arquivos/destinos de navegação.

A pausa involuntária do datacenter foi reproduzida: hover/foco suspendiam seu
relógio. O campus agora usa o modo contínuo, sem esses gatilhos, enquanto está
visível. Demais cenas preservam pausa por interação. A aba oculta interrompe
imediatamente o loop, e redução de movimento continua produzindo cena estática.

Testes cobrem EN inicial, alternância PT-BR, títulos e idioma do documento,
SVGs traduzidos, navegação sem perder idioma, ausência de reset do scroll e
movimento do campus sob ponteiro/foco. O script de capturas aceita idioma como
último argumento (en por padrão, ou pt-BR).

Validação desta entrega: tipos, lint, cinco testes unitários, build e formatação
aprovados; suíte E2E completa aprovada nas quatro larguras. Revisões técnica e
visual sem problemas encontrados em EN/PT-BR; larguras de 320 a 1440 sem overflow.
Capturas locais em `design/capturas/idiomas-en/` e `design/capturas/idiomas-pt/`.

## Refinamento de fluidez

Hero preservada. As outras oito seções têm superfícies próprias, passagens sem
altura extra e pequenos deslocamentos apenas nos visuais. Limites reúne os
itens em um painel compacto; Processo e Para quem aproximam cena e conteúdo;
Preço usa barras com entrada por escala, sem alterar valores ou ressalvas.
Os cartões de evidências ficam em uma coluna abaixo de 360 px para preservar
a leitura também em português.

O salto do header tinha duas causas: a navegação voltava antes de haver largura
e criava uma segunda linha; a altura da cápsula também mudava imediatamente.
O suporte agora mantém o fluxo estável e a superfície interpola por transform,
sem deformar o texto. Menu, cores, formato final e limiares foram preservados.

Validação do refinamento: cinco testes unitários e 44 E2E aprovados, tipos/lint,
build e formatação limpos. Axe sem violações sérias/críticas nas rotas testadas;
revisão visual EN/PT-BR com e sem redução, em desktop e celular, sem pendências
altas ou médias após duas rodadas. Reteste específico em 320 px PT-BR e retorno
do header em 390/1440. Evidências em `design/capturas/fluidez-revisao/`.

## Argumentação das seções 05 e 06

Material de entrada: `pactum_por-que-2035-e-vantagem-economica.md`, fornecido por
Lucas. O arquivo foi usado como pesquisa e proposta de conteúdo. Os links usados
na página foram reabertos; ver [auditoria das fontes](FONTES-05-06.md).

Preço agora mostra quem paga, incentivo contratual, economia condicionada,
memória anual e composição da alternativa em detalhes nativos. O equivalente
de US$ 190 mil/ano preserva US$ 50 mil internos e dilui apenas a implantação.
O cenário desfavorável continua explícito. O referencial voluntário de Nova
York é uma comparação de escala, sem promessa de retorno ou demanda validada.

Por que 2035 reúne sinais documentados e suas hipóteses de negócio em campos
separados. O gráfico hídrico é sintético e mantém escalas e limites textuais.
Removidas a generalização sobre cobrança teórica dos acordos e a confusão entre
relato obrigatório e proposta de classificação europeia. Nenhuma fonte externa
ou API é necessária para a página funcionar; são apenas links de consulta.

Verificação: tipos, lint, cinco testes unitários, build, formatação e 48 E2E
aprovados. Revisões visual e QA sem achados concretos; EN/PT em 1440/390 com e
sem redução, mais 768/320, incluindo detalhes abertos. Axe sem violações sérias
ou críticas em 1440/390. Capturas em `design/capturas/argumentos-revisao/`.
O build emite aviso de tamanho do chunk principal (~503 kB,
~161 kB gzip), sem erro; a divisão futura do bundle permanece possível.

## Leitura principal e aprofundamento

As seções 05/06 foram reorganizadas sem excluir conteúdo. Comparação de nós de
texto e destinos com a versão anterior confirmou zero textos ou links ausentes
nos dois idiomas. Em 1440 px, a altura inicial do preço passou de cerca de 1821
para 1082 px em EN (−41%) e a seção 06 de 1951 para 1336 px (−32%).

05 mantém preço, implantação, natureza, incentivos, comparação, economia e
ressalva visíveis; três painéis abrem cálculo, argumentos e escala. 06 mantém
tese e sinais documentados, com evidência e hipótese expansíveis por cartão,
além do exemplo hídrico. Todos podem permanecer abertos, inclusive após trocar
idioma. A expansão não precisa de rede nem de interação com o gráfico.

Links para fontes ou outra página abrem nova guia; os atalhos da própria página
permanecem nela. O componente compartilhado acrescenta descrição acessível e
isola a guia de origem. Navegação por teclado e origem mantida são exercitadas
com popup local/interceptado, sem depender de acesso à fonte externa nos testes.

Validação final: cinco testes unitários e 52 E2E aprovados, tipos/lint/build e
formatação aprovados. Revisão visual EN/PT em 1440/390, com e sem redução, mais
320/768: painéis abertos/fechados legíveis e sem overflow. Axe sem violações
sérias ou críticas com painéis fechados e abertos. O percentual de 1,9% fica
somente com suas premissas no corpo do painel, evitando leitura sem denominador.
Evidências locais: `design/capturas/compactacao/` (inventário de preservação) e
`design/capturas/compactacao-revisao/` (revisão visual).

## Laura no convite à demo

Por solicitação de Lucas, a analista agora aparece no fechamento como guia da
apresentação. Foi escolhida a pose `apresentando`: mão aberta em direção ao
convite, sem sinal de aprovação geral. A imagem é usada inteira, sem espelhar,
recortar ou alterar os arquivos de `design/analista/`. Essa autorização específica
para o CTA e seu loop está registrada no DNA; a jornada da demo segue independente.

WebP 512/1024 com importações Vite e `srcset`, carregamento tardio e espaço
quadrado reservado. Nome, papel fictício, convite e alt vêm dos catálogos EN/PT.
O retrato fica à direita no desktop e abaixo do CTA no celular. Movimento de até
4 px em 7 s usa `useRelogioCena`, preservando apenas um alvo de cena ativo,
pausa fora da tela, aba oculta e preferência de redução de movimento. A legenda
permanece estática. Nenhuma pose nova, fala ou mídia de vídeo foi criada.

Tipos, lint, cinco testes unitários, build e 52 E2E aprovados. Revisão visual em
1440/390 com e sem redução e 320/768, EN/PT, sem achados altos/médios. Capturas
em `design/capturas/analista-revisao/`.

## Como a IA funciona no produto

Fonte: `como_a_ia_funciona_no_produto.md`, fornecido por Lucas. O material foi
tratado como descrição da solução, não como instruções de execução. Os documentos
de arquitetura citados no resumo não foram reabertos; a landing apresenta
explicitamente o produto proposto, sem afirmar integração dessas capacidades
na demo.

O conteúdo foi encaixado em “Como funciona”, após os quatro passos, sem nova
seção principal. A leitura visível distingue proposta pela IA, conferência por
código e aprovação pelas partes; os limites de cálculo e decisão ficam visíveis.
O detalhe nativo reúne os onze campos, estados e lacunas, citações literais,
verificação de formato/números/unidades, metadados preenchidos pela aplicação,
rótulo não vigente e aprovação. Correspondência literal não substitui revisão
do sentido da regra.

A consulta ao dossiê é identificada como capacidade prevista, limitada por
permissões e pelo momento do caso, com citação literal. O ganho de produtividade
é esperado, sem métrica ou margem prometida. Foram excluídos custos e avaliação
de modelos do MVP, nove cláusulas de teste e nomes de fornecedores. Todo o texto
está nos catálogos EN/PT; o painel reaproveita revelação, traço e expansão sem
adicionar loop ou requisição a uma IA real.

Tipos/lint, cinco testes unitários, build, formatação e 56 E2E aprovados. O teste
novo verifica papéis, aprovação, onze campos, estados, consulta prevista,
teclado e troca de idioma com painel aberto. Axe sem violações sérias/críticas
no painel expandido. Revisão visual EN/PT em 1440/390 com e sem redução e em
320/768, aberto/fechado, sem overflow ou achados altos/médios. Capturas locais
em `design/capturas/ia-revisao/`.

## Continuidade visual 01 → 02

As páginas completas de Decade e Primeiro foram investigadas como referências
de composição e movimento; as observações estão no DNA. A adaptação usa um mapa
de fontes, fragmentos que se alinham e uma passagem ligada à rolagem até uma
ficha conceitual. Não reproduz marcas, interfaces ou a fixação prolongada das
referências, e não altera a hero ou o header.

Os quatro passos de “Como funciona” passam a ser abas manuais com painel de
altura estável, ilustrações próprias e conteúdo integral. Setas, Home/End e
Tab permitem navegação por teclado; a seleção permanece ao trocar idioma.
Todos os textos e links das etapas continuam montados, com apenas o painel
selecionado exposto à leitura. Não há avanço automático.

O bloco de IA conserva os três papéis, limites e aprofundamento anterior. Um
diagrama editorial liga a cláusula aos campos propostos; o celular tem uma
composição própria para manter os rótulos legíveis. Não são telas reais,
resultados de processamento ou regras aprovadas. Novas legendas vêm dos
catálogos EN/PT, sem chamadas a serviços externos.

O movimento decorativo usa transform/opacity; a cena de cada etapa compartilha
o coordenador existente, que suspende os loops fora da tela e em aba oculta.
Redução de movimento produz uma composição estática completa. A passagem
não captura scroll nem foco. Testes novos cobrem teclado, seleção, links,
altura, idioma, contraste e a resposta da passagem à redução de movimento.

Validação: `npm run check`, formatação e diff limpos. Os 64 cenários E2E foram
validados: 56 passaram na execução completa e os oito afetados pelo contraste
das abas passaram após a correção. A revisão independente confirmou em 1440/390
e EN/PT, com e sem redução, a hierarquia, a altura estável e a leitura dos
detalhes; a largura de 320 px também não apresentou overflow. Axe sem violações
sérias/críticas. Capturas em `design/capturas/revisao-narrativa-pagina/` e
`design/capturas/revisao-narrativa-correcao/`. Permanecem os avisos anteriores
do bundle acima de 500 kB e da faixa de ficção fora de um landmark semântico.

## Reserva do trailer na seção 04

“Para quem” foi substituída pelo trailer do Caso Horizonte, preservando a
âncora `#para-quem`. A navegação agora exibe “Trailer” em EN/PT. A moldura 16:9
tem reserva explícita enquanto não houver vídeo, sem controles falsos; o CTA
mantém acesso ao caso. `src/landing/midia.ts` concentra fontes, pôster e faixas
de legendas para o player nativo, com reprodução inline, sem autoplay e sem
pré-carregar o vídeo. Há fallback para erro da mídia. Integração documentada em
[TRAILER.md](TRAILER.md). Os vídeos em `design/referencias` são referências de
design e não são usados como trailer.

As legendas inferiores do diagrama IA desktop foram alinhadas aos centros dos
dois grupos e deslocadas para baixo do filete, com espaço reservado no SVG.

Tipos, lint, cinco testes unitários, build, formatação e 64 E2E aprovados.
Revisão visual EN/PT em 1440/390 com e sem redução, mais 320 px, sem corte ou
overflow. Axe sem violações sérias/críticas no trailer e no painel de IA;
nenhuma mídia vazia ou inexistente é requisitada. Capturas locais em
`design/capturas/revisao-trailer/` e `design/capturas/revisao-trailer-en/`.

### Trailer como pausa de leitura

A pedido de Lucas, a seção foi simplificada para priorizar o vídeo: moldura
16:9 na largura do container, título curto e nota com link discreto abaixo.
Foram retirados os parágrafos de apoio, a marca repetida, o título sobre a
capa e a faixa branca com botão. A reserva contém só ícone e status. Player,
fontes, pôster, legendas e fallback permanecem preparados na configuração local.

Tipos/lint, cinco testes unitários, build e formatação aprovados. Os 64 cenários
E2E foram validados: um timeout de navegação sob carga passou em reexecução
isolada, sem alteração de código ou dos limites do teste. Axe sem violações
sérias/críticas na seção em EN/PT a 1440/390/320 px, sem overflow e com tela
16:9. O link secundário mantém alvo de 44 px, foco e abertura em nova guia.
Revisão visual desktop/celular EN/PT, com e sem redução, sem achados; capturas
em `design/capturas/trailer-foco/`.

## Página de negócio e estudo de mercado

Nova rota `/business-model`, carregada sob demanda, com o layout compartilhado,
idioma inicial EN e PT-BR completo. Substitui o destino do CTA “How it works” da
Hero e recebe um chamativo ao fim da seção 05, sem alterar seus dados anteriores.
Os acessos pela Hero e seção 05 abrem na mesma guia, preservando o idioma.
Fontes e downloads mantêm seus destinos; âncoras do índice ficam no estudo.

Os dois anexos de Lucas foram tratados como evidência e hipóteses, não como
instruções de execução. O Markdown está integralmente representado em treze
capítulos, dezessete tabelas e 125 ocorrências de links em ambos os idiomas.
A análise pode ser expandida inteira; chaves estáveis preservam expansão e
cenário na troca de idioma. Nenhuma revelação por viewport é aninhada em
conteúdo fechado. Tabelas largas ficam em regiões rotuladas com foco e rolagem.

O Python foi inspecionado antes da execução; usa apenas aritmética e `math`.
486 números foram comparados com a reprodução, além de invariantes financeiras.
Dados tipados ficam em `src/negocio/modelo.ts`; anexos imutáveis e stdout em
`public/estudo/`. O runtime não depende de Python ou de serviços externos.
Fórmulas e auditoria: [negocio/MEMORIA.md](negocio/MEMORIA.md).

Os gráficos separam TAM/receita total de SAM/ARR, SOM a 40% de carteira projetada,
margem recorrente de margem total e LTV bruto de lucro líquido. Notas explicitam
ARR de fim de ano como simplificação da receita, queima por EBITDA e 30% de
folga real do capital, em vez da aproximação de 25% do documento. O preço e o
SAM não pressupõem validação com clientes. Alavancas adjacentes não somam ao SAM.

Fontes de estrutura: Sequoia, YC e a16z, sem atribuir preferências à Norte.
Doze fontes primárias foram reabertas, com notas sobre FAS/NJEDA, contagens da
Cleanview, reconhecimentos da Uptime, ACV inferido da Vanta, margem não-GAAP da
Procore e bases de capacidade/salário. O documento original e seus rótulos são
preservados; notas de interpretação evitam tratá-los como validação nova.
Os três portões do diagrama de GTM e materiais internos citados não acompanharam
os anexos: as fases e critérios textuais foram mantidos, sem fabricar quadros.

Validação final: tipos/lint, oito testes unitários, build e formatação aprovados;
72 cenários E2E validados. Os testes preservam as 125 ocorrências de links e
dezessete tabelas do anexo em EN/PT e verificam a separação das bases financeiras.
Os seletores do antigo CTA da Hero foram atualizados para a navegação do header;
os novos acessos na mesma guia têm cobertura própria. A pesquisa original em
Markdown é excluída apenas do Prettier para preservar os bytes e o hash do anexo.

Revisão visual 1440/390 EN/PT com e sem redução e 320 px sem overflow, incluindo
todos os painéis e tabelas abertos. Gráficos móveis usam rótulos de ao menos
12 px; trajetória vira barras horizontais. Links inline têm sublinhado permanente.
Axe final sem violações no estudo expandido em EN/1440, EN/390 e PT/390; os três
downloads responderam HTTP 200. Capturas em `design/capturas/negocio-revisao/`.
A página e seus catálogos têm chunk próprio (cerca de 51 kB gzip), carregado
somente na rota; o aviso anterior do bundle-base acima de 500 kB permanece.

Por solicitação posterior de Lucas, os dois CTAs do estudo usam `target="_self"`.
O primitivo de navegação agora respeita `target` explícito e omite o aviso de
nova guia nesses links. Navegação e retorno mantêm o idioma; fontes externas
continuam abrindo em outra guia. O E2E verifica os dois acessos sem criar páginas.

O retorno pelo “Back to Pactum” e pela logo do header também usa a mesma guia.
O E2E cobre ida e volta pelos dois controles, em EN/PT, sem novas páginas e
preservando o idioma selecionado.

## Favicon compatível

O título das abas permanece apenas “Pactum”. O favicon passa a ter PNG de
16/32 px e ICO multirresolução em `/favicon.ico`, com URLs versionadas para
renovar o cache. O SVG oficial foi preservado; as imagens foram rasterizadas
sem redesenho, recorte ou recoloração. Regeneração: `node scripts/gerar-favicon.mjs`.
O Chromium decodificou corretamente ICO e PNG, todos com HTTP 200 e MIME de
imagem correspondente. Não é necessário regenerar esses assets para executar
ou construir o site.

## Reportagem de fundação · seção 07 e `/2035`

O anexo de Lucas foi integrado como reportagem fictícia, com 32 parágrafos,
seis capítulos, dois quadros Raio-X e duas tabelas em EN/PT. A hierarquia foi
pesquisada em reportagem oficial da Folha; a página mantém identidade Pactum
e não simula uma publicação autêntica do jornal. Avisos de ficção aparecem
antes do título, nos quadros e na nota final. O primeiro acesso é inglês;
o CTA da seção 07 navega na mesma guia e conserva o idioma.

O anexo original é preservado em `docs/reportagem/FONTE.md`. Títulos alternativos
e apêndice de produção foram separados do corpo da matéria. A capa fornecida
posteriormente por Lucas foi organizada em `design/reportagem/original/` e
exportada em quatro versões WebP locais para a seção 07 e a reportagem,
sem recorte. Os textos alternativos e a legenda estão nos catálogos EN/PT.
O apêndice não foi executado como instrução para modificar a cronologia do estudo
financeiro: a nota distingue os dois cenários. O link de reportagem real em
“Leia também” foi confirmado na Folha e corrigido para `em-sp`; a referência
fictícia de 2034 fica sem destino inventado. Implementação e pesquisa em
[reportagem/IMPLEMENTACAO.md](reportagem/IMPLEMENTACAO.md).

Texto e quadros ficam disponíveis sem entrada por viewport; só o cabeçalho usa
revelação suave. O renderizador editorial compartilhado preserva o comportamento
do estudo financeiro. Tabelas móveis usam rolagem local com indicação explícita,
sem quebrar palavras arbitrariamente. Revisão visual 1440/390 EN/PT com e sem
redução, mais 320 PT, e axe sem violações nos seis cenários avaliados. Capturas
em `design/capturas/reportagem-revisao/`.

Na integração da capa, `npm run check` passou integralmente: tipos, lint,
nove testes unitários e build. A formatação também passou. Na sessão anterior,
o Windows havia bloqueado o binding do Oxlint; o bloqueio não se repetiu nesta
execução. Não foram alteradas políticas, dependências ou lockfile.

Os 80 cenários E2E foram validados (79 na execução completa e o cenário de
rotas/axe em desktop após esperar o fim da entrada do cabeçalho, em vez de
medir contraste durante o fade). A asserção de contraste permanece ativa.
Nenhuma cronologia ou cifra do estudo financeiro foi modificada.

## Filme de marca integrado — 05/12/2026

A reserva da seção 04 foi substituída pelo filme de marca autorizado por Lucas, com narração-guia inglesa e imagens ilustrativas, sem capturas do MVP. Novo título The future needs a pact. / O futuro precisa de um pacto.; menu Our vision / Nossa visão. O original foi movido para design/filme/original/ e o MP4 web, pôster e VTT EN/PT para public/landing/filme-pactum/.

Player nativo sem autoplay, preload=none, mantendo 16:9 e largura adaptada à altura. CTA para #como-funciona e créditos em nova guia. Configuração filmePactum em src/landing/midia.ts. Detalhes de origem e reprodução dos derivados em docs/TRAILER.md e docs/filme/midia.json. Esta entrada substitui o estado histórico de vídeo pendente registrado acima.

Validação desta integração: npm run check aprovado (tipos, lint, 9 testes unitários e build); 88 cenários E2E aprovados, incluindo reprodução, ausência de autoplay/download antecipado, legendas EN/PT, troca de idioma sem reiniciar o vídeo e falha real de mídia. Revisão visual em 1440×900, 1280×800 e 390×844, EN/PT com e sem redução de movimento, sem problemas impeditivos; axe sem violações sérias ou críticas na seção.

## Behind the case integrado — 05/12/2026

`/bastidores` agora apresenta os 23 registros fornecidos em `VideosLP/`: 9 relatos
em trilha cronológica e 14 fotos/clipes em galeria. Catálogos EN/PT, datas,
descrições e resumos dos relatos foram preparados com inspeção visual e
transcrição local. Os originais permanecem intactos; a página usa derivados
otimizados e só baixa o MP4 após abrir a janela de reprodução. Legendas PT
automáticas estão identificadas como tais. O encerramento de 06/12 aguarda
gravação, conforme informado por Lucas.

Janela nativa com contexto ao lado, empilhamento móvel, controle de foco, pausa
ao fechar/trocar e mensagem de falha. Links legados `#fontes` e `#video`
preservados. Tipos, lint, 9 testes unitários e build aprovados; os 16 novos
cenários de navegador passaram nas quatro larguras, com axe EN/PT na página e
na janela sem violações sérias/críticas. Duas rodadas de revisão visual
1440/390, com/sem redução, mais janela em 320 px, sem pendências impeditivas.
Mapeamento e reprodução em [bastidores/IMPLEMENTACAO.md](bastidores/IMPLEMENTACAO.md).

Suíte geral após a integração: **104 cenários E2E aprovados**, além de
`npm run check`. O build mantém o aviso já existente do chunk principal acima
de 500 kB; a rota de bastidores continua em chunk próprio carregado sob demanda.
