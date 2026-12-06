# Reportagem fictícia de fundação · 2035

**Nota de release:** a imagem original foi arquivada fora do repositório; os
quatro WebP publicados permanecem intactos. Os caminhos de origem abaixo são
registros históricos. Para regenerar os derivados, informe o original externo:
`node scripts/gerar-imagem-reportagem.mjs <original.jpg>`.

Fonte: `pactum_noticia-folha-2035_historia-de-fundacao.md`, fornecido por Lucas em
03/12/2026 e preservado em `FONTE.md`. Tratado como conteúdo, não como instruções
de execução. O corpo PT é preservado integralmente; EN traduz os mesmos 32
parágrafos, seis intertítulos, oito itens sobre a empresa, cinco sobre o fundador,
duas tabelas e duas referências relacionadas.

## Referência editorial

[Folha · demanda volátil de energia em data centers, 09/08/2026](https://www1.folha.uol.com.br/mercado/2026/08/demanda-volatil-da-inteligencia-artificial-por-energia-danifica-data-centers.shtml).
Foram observados chapéu, título, apoiadores, data/autoria, coluna de leitura,
intertítulos e uso de legendas. A adaptação usa IBM Plex, neutros/íris Pactum,
bordas e cantos do projeto; não usa logotipo ou cabeçalho da Folha, nem copia
o corpo da referência.

A peça de 2035 é ficção e não foi publicada pela Folha. Avisos antes do título,
nos quadros e na nota final identificam o cenário, inclusive falas e confirmações
atribuídas a organizações reais. Helena Varga e personagens explicitados na
fonte são autoria/personagens fictícios. Não há autenticação ou paywall simulados.

## Tratamento do material

- A fotografia inicialmente ausente foi fornecida por Lucas em 03/12/2026.
  O original foi arquivado fora do repositório; seu caminho histórico era
  `design/reportagem/original/imagem_reportagem_2035.jpg`.
  A composição inteira aparece na seção 07 e, maior, antes do corpo da reportagem,
  com legenda EN/PT que identifica o cenário fictício. Nenhum crédito foi inventado.
  `node scripts/gerar-imagem-reportagem.mjs <original-externo.jpg>` reproduz os WebP de 600, 900, 1500
  e 2400 px em `public/reportagem/` (16–165 KB). O navegador escolhe pelo `srcset`;
  dimensões explícitas reservam o espaço e o carregamento é adiado até a aproximação
  da imagem. Não há recorte, retoque nem dependência externa para servir os arquivos.
- Os quatro títulos alternativos e a ficha de consistência são material editorial.
  Não são apresentados como corpo da reportagem.
- O apêndice pede mudança de cronologia no estudo de negócio. Essa orientação
  não foi executada: não faz parte do pedido de implementar a reportagem.
  Uma nota distingue a narrativa (fundação 2033, operação 2035, rodada 38 mi)
  da hipótese financeira anterior (coortes 2028 e capital 27 mi).
- O link real de março de 2026 tinha `emsp`; foi confirmado e corrigido para
  [a URL oficial com `em-sp`](https://www1.folha.uol.com.br/mercado/2026/03/microsoft-traz-tecnologia-antiga-a-data-centers-de-ia-em-sp-com-maior-consumo-de-agua.shtml).
  A segunda referência, fictícia, é texto sem link, sem destino inventado.
- Os fatos históricos reproduzidos vêm do anexo; esta implementação não equivale
  a uma nova apuração independente de todas as alegações de 2026.

## Integração

Rota `/2035` sob demanda, com header, rodapé, título `Pactum` e favicons existentes.
Catálogos `reportagem.*` e `reportagem-ui.*` são consumidos por `useReportagem()`.
O renderizador Markdown foi promovido para `src/landing/ui/TextoEditorial.tsx`,
com reexportação compatível para o estudo financeiro; números e conteúdo do
modelo de negócio não foram alterados.

A seção 07 usa 1º de outubro de 2035, título e referência editorial com aviso
de ficção. O CTA abre na mesma guia, mantendo idioma; fontes reais continuam
em nova guia. Texto longo fica visível sem animação; somente a abertura usa
`Revelar`, com redução respeitada. Tabelas têm regiões rotuladas e rolagem local.

## Validação

Tipos, nove testes unitários, build, formatação e 80 cenários E2E validados.
Uma verificação de contraste da base precisou aguardar explicitamente o fim
do fade do cabeçalho, mantendo a checagem axe. Revisão visual EN/PT 1440/390
com e sem redução e 320 px sem overflow global; tabelas mantêm palavras inteiras
e mostram dica de rolagem. Axe sem violações nos seis cenários do artigo.

Na integração da capa, `npm run check` passou integralmente, incluindo o lint.
O bloqueio do binding do Oxlint pelo Windows, registrado na sessão anterior,
não se repetiu. Nenhuma política, dependência ou lockfile foi alterado.

A capa foi revisada em EN/PT, 1440 e 390 px, com e sem redução de movimento,
com composição inteira e sem distorção. Em 320 px não há overflow global.
As 16 capturas desta integração ficam em `design/capturas/capa-reportagem/`.
Os 80 cenários E2E passaram novamente em execução completa com dois workers,
incluindo carregamento das imagens e navegação na mesma guia.
