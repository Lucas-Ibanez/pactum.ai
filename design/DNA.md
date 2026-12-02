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
Por pedido de Lucas, o hero agora usa uma cena vetorial isométrica conceitual de
um mini-datacenter, água, comunidade e acordo. A antiga faixa W1/F1/T1 deu lugar
a duas esteiras de marcas monocromáticas: empresas e investidores do cenário
fictício, com essa condição explícita. A ilustração não representa uma tela do
produto nem uma medição em tempo real. Não apresentar relações como fatos reais.
Problema, Como funciona e Para quem usam cenas conectadas na mesma linguagem.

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
Oito conectores em Motion ligam as seções: um pequeno elemento percorre o traçado
conforme a rolagem. São decorativos, sem interceptar cliques ou alterar a rolagem.

## 9. Plano por seção da Pactum

| Seção             | Referência / tom    | Composição                                                    | Movimento / celular                                         |
| ----------------- | ------------------- | ------------------------------------------------------------- | ----------------------------------------------------------- |
| Faixa + cabeçalho | 01 / escuro + claro | Ficção, logo oficial, navegação e CTA da copy                 | Sem entrada; reorganizar navegação sem esconder destinos    |
| Hero              | 02 + 03 / escuro    | Texto, campus isométrico animado e duas esteiras de marcas    | Revelar e loop vetorial contínuo; texto primeiro no celular |
| Problema          | 03 / claro          | Peças de evidência, cena de convergência e fecho              | Escalonar; coluna única no celular                          |
| Como funciona     | 03 / claro          | Percurso animado único e quatro passos 01–04 com links        | Escalonar; lista vertical no celular                        |
| Limites           | 02 / escuro         | Lead e quatro limites com separadores                         | Revelar; lista vertical                                     |
| Para quem         | 03 / claro          | Ecossistema animado e três cartões com papéis                 | Escalonar; empilhar                                         |
| Preço             | 03 / claro          | Valor, implantação, comparação, ressalvas; mercado secundário | Sem contador na primeira versão; empilhar comparação        |
| Por que 2035      | 02 / escuro         | Três mudanças com distinção de fato/projeção/hipótese         | Revelar; ordem linear                                       |
| Notícia           | 01 / claro          | Data, título editorial, linha e link                          | Revelar; largura de leitura restrita                        |
| Fechamento        | 02 / escuro         | Chamada curta e um CTA para demo                              | Sem loop; alvo de 44 px                                     |
| Rodapé            | 03 / claro          | Assinatura, links, nota sintética                             | Sem animação; links em linhas no celular                    |

## 10. Decisões para Lucas

1. Revisar o refinamento com cenas vetoriais e a alternância entre as seções.
2. A ilustração conceitual do campus foi solicitada por Lucas; a integração da demo continua independente.
3. Revisar a copy comercial existente, ainda rascunho; não foi reescrita nesta preparação.
4. Disponibilizar demo e materiais editoriais para integração posterior.
5. Confirmar fontes das afirmações de 2026 e vídeo de processo antes da publicação.

## Idiomas e datacenter contínuo

Inglês é o idioma inicial oficial da entrega; PT-BR continua disponível. Preservar
as mesmas classes, espaçamentos e composição nas duas versões. O seletor no
header é segmentado e usa apenas bandeiras EUA/Brasil; nomes acessíveis e estado
selecionado são obrigatórios. Cópia EN é concisa para manter proporções próximas.

A hero mantém animação quando recebe hover ou foco, conforme correção solicitada
por Lucas. Suspender somente quando fora de vista, aba oculta ou com preferência
de redução de movimento. As esteiras e cenas secundárias mantêm seus próprios
gatilhos de pausa por interação.
