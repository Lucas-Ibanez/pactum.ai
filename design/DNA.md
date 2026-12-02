# DNA visual da landing Pactum

**Status:** direção de trabalho implementada em 01/12/2026, após autorização de Lucas para iniciar a construção seguindo as referências e a identidade Pactum. Revisão do resultado visual pendente.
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
como funciona claro, limites escuro, para quem claro, preço claro, por que 2035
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
Quatro cartões para os passos; três para os papéis. Comparação de custo em duas
colunas, empilhadas no celular, com ressalvas sempre visíveis.
Faixa de ficção em todas as rotas, sem botão de fechar. Menu só ganha âncoras
quando as seções existirem. Laura pertence à jornada da demo, não à decoração.
O hero pode usar apenas cartões com dados de textos.hero.cartoes ou captura real
da demo; não inventar funcionalidades nem provas sociais.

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
No máximo um efeito contínuo por viewport. Redução de movimento desliga entradas,
oscilação e paralaxe e exibe o estado final. Sem scroll-jacking. Foco imediato.

## 9. Plano por seção da Pactum

| Seção             | Referência / tom    | Composição                                                    | Movimento / celular                                        |
| ----------------- | ------------------- | ------------------------------------------------------------- | ---------------------------------------------------------- |
| Faixa + cabeçalho | 01 / escuro + claro | Ficção, logo oficial, navegação e CTA da copy                 | Sem entrada; reorganizar navegação sem esconder destinos   |
| Hero              | 02 + 03 / escuro    | Texto à esquerda, cartões W1/F1/T1 à direita                  | Revelar; um cartão pode flutuar; texto primeiro no celular |
| Problema          | 03 / claro          | Quatro peças 2×2 e fecho abaixo                               | Escalonar; coluna única no celular                         |
| Como funciona     | 03 / claro          | Quatro passos 01–04 e links de eventos                        | Escalonar; lista vertical no celular                       |
| Limites           | 02 / escuro         | Lead e quatro limites com separadores                         | Revelar; lista vertical                                    |
| Para quem         | 03 / claro          | Três cartões com papel, título e explicação                   | Escalonar; empilhar                                        |
| Preço             | 03 / claro          | Valor, implantação, comparação, ressalvas; mercado secundário | Sem contador na primeira versão; empilhar comparação       |
| Por que 2035      | 02 / escuro         | Três mudanças com distinção de fato/projeção/hipótese         | Revelar; ordem linear                                      |
| Notícia           | 01 / claro          | Data, título editorial, linha e link                          | Revelar; largura de leitura restrita                       |
| Fechamento        | 02 / escuro         | Chamada curta e um CTA para demo                              | Sem loop; alvo de 44 px                                    |
| Rodapé            | 03 / claro          | Assinatura, links, nota sintética                             | Sem animação; links em linhas no celular                   |

## 10. Decisões para Lucas

1. Revisar alternância claro/escuro e hero dividido antes da construção das seções.
2. Manter cartões do cenário até receber a demo; depois selecionar captura real.
3. Revisar a copy comercial existente, ainda rascunho; não foi reescrita nesta preparação.
4. Disponibilizar demo e materiais editoriais para integração posterior.
5. Confirmar fontes das afirmações de 2026 e vídeo de processo antes da publicação.
