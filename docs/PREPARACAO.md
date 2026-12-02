# Estado do projeto

Atualizado em 01/12/2026. A base e a primeira versão das nove seções da landing
estão implementadas. A demo e os materiais editoriais completos seguem externos.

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
- Copy comercial original preservada. Mensagens temporárias estão em
  `src/textos/preparacao.pt-BR.ts`, sem alegações novas sobre o produto.
- As configurações de agentes já existentes foram preservadas; os modelos seguem
  a seleção do kit. Sua disponibilidade depende da instalação do Codex.

## Materiais e decisões externos ao ambiente

| Item                                          | Situação real                                                       | Quando necessário                            |
| --------------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------- |
| Revisão visual por Lucas                      | Implementação autorizada; revisão do resultado pendente             | Próxima revisão de design                    |
| Copy comercial                                | Rascunho existente preservado                                       | Revisão editorial antes da publicação        |
| Motor, dados e testes da demo                 | Ausentes neste repositório                                          | Integração em /demo e capturas reais         |
| Roteiro consolidado v2 e contrato API-JORNADA | Citados pelo kit, não fornecidos                                    | Validar cenário e falas da personagem        |
| Notícia completa de 2035                      | Há só título e linha na copy                                        | Preencher rota editorial                     |
| Fontes das afirmações e custos                | Copy menciona Lancaster, IEA e estudo; faltam referências completas | Checagem factual e página /bastidores#fontes |
| Vídeo do processo                             | Não fornecido                                                       | /bastidores#video                            |
| URLs/créditos das referências                 | Não fornecidos                                                      | Documentar atribuição da pesquisa visual     |
| Domínio e hospedagem                          | Não definidos                                                       | Metadados, SEO, fallback SPA e publicação    |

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

Nove seções: Hero, Problema, ComoFunciona, Limites, ParaQuem, Preco, PorQue2035,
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

## Integração futura da demo

A rota `/demo` deve entregar o replay real sem perder a query `evento`. Substituir
a tela de reserva em `src/app/App.tsx`, preferencialmente com importação lazy do
aplicativo de replay. Receber `src/dominio/`, `src/replay/`, `dados/` e seus testes
como unidade; não recriar o motor a partir dos cartões da landing.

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
