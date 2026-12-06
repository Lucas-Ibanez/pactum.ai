# Pactum · landing page

Página pública de uma empresa fictícia ambientada em 2035, parte do Case Norte
Compass 2026 de Lucas Ibanez. Apresenta o acompanhamento de acordos entre campi
de data center e comunidades e conduz ao caso demonstrativo Campus Horizonte.

A primeira versão da landing está implementada com nove seções, navegação
responsiva e animações Motion. A hero tem um mini-datacenter vetorial animado;
cenas de evidências e processo estendem a mesma linguagem pelas seções.
As cenas secundárias pausam por interação; todos os loops respeitam redução de movimento.
O inglês é o idioma inicial da entrega, com PT-BR disponível pelo seletor de
bandeiras no header. O datacenter mantém animação com hover/foco; redução de
movimento e suspensão fora da tela continuam respeitadas.
O motor da demo não foi incluído no material recebido.

## Executar

Requisitos: Node.js 24 e npm 11. Não é necessário configurar `.env` ou credenciais.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Abrir o endereço indicado pelo Vite, normalmente `http://127.0.0.1:5173`.

## Tecnologias

| Tecnologia                      | Papel                                               |
| ------------------------------- | --------------------------------------------------- |
| React + TypeScript estrito      | Componentes e contratos de UI                       |
| Vite                            | Desenvolvimento e build estático                    |
| Tailwind CSS 4 + CSS da marca   | Tokens, layout e responsividade                     |
| React Router                    | Rotas e integração futura da demo                   |
| Motion 14.14.0 (`motion/react`) | Primitivos de movimento com redução respeitada      |
| Vitest + Testing Library        | Verificação de rotas e comportamento                |
| Playwright + axe                | Navegação real, recursos, acessibilidade e capturas |
| Oxlint + Prettier               | Lint e formatação                                   |

Todas as versões estão fixadas em `package.json` e `package-lock.json`.
As fontes IBM Plex são locais. Sem backend, banco, analytics ou CMS necessários
para esta fase. Configuração baseada nas integrações oficiais de
[Vite](https://vite.dev/guide/),
[Tailwind com Vite](https://tailwindcss.com/docs/installation/using-vite) e
[React Router](https://reactrouter.com/start/declarative/installation).

## Comandos

| Comando                                     | Resultado                                                                         |
| ------------------------------------------- | --------------------------------------------------------------------------------- |
| `npm run dev`                               | Servidor local com atualização automática                                         |
| `npm run check`                             | Tipos, lint, testes unitários e build                                             |
| `npm run test:e2e`                          | Testa o build nas larguras 390, 768, 1280 e 1440; redução de movimento no celular |
| `npm run test:watch`                        | Testes unitários durante o desenvolvimento                                        |
| `npm run preview`                           | Serve `dist/` em `http://127.0.0.1:4173`                                          |
| `npm run capture -- http://127.0.0.1:4173/` | Capturas 1440/390, com e sem redução de movimento                                 |
| `npm run format`                            | Formata arquivos textuais, preservando os assets originais                        |

Antes dos testes E2E, executar `npm run build`. O Playwright inicia o preview.
Para capturas, manter `npm run preview` ativo em outro terminal.
A CI repete as verificações em Linux, mas ainda não foi executada remotamente.

## Estrutura

```text
.agents/skills/          regras da marca, seções, movimento e revisão
.codex/                 configuração e quatro papéis de agentes
.github/workflows/      verificações automáticas
design/                 DNA proposto, marca, personagem e referências
docs/                   estado técnico e materiais ainda necessários
public/marca/           SVGs oficiais utilizados pela aplicação
public/marcas/          marcas ilustrativas do cenário e fontes dos arquivos
src/app/                rotas e estrutura compartilhada
src/idioma/             contexto EN/PT-BR e seletor por bandeiras
src/landing/ui/         primitivos de estrutura e movimento
src/landing/secoes/     as nove seções da landing
src/landing/animacoes/  cenas vetoriais, coordenação dos loops e conexões
src/negocio/            estudo de negócio, gráficos e memória numérica auditada
src/styles/             Tailwind, fontes e tokens locais
src/textos/             copy comercial e mensagens de preparação separadas
tests/                  testes de rotas e navegador
```

Rotas: `/`, `/business-model`, `/demo` (aceita `?evento=E06`), `/2035`, `/bastidores` e fallback
de página não encontrada. Os botões do Caso Horizonte abrem o
[MVP publicado](https://pactum-three.vercel.app/) em nova aba, incluindo os acessos
às etapas e aos custos. `/demo` mantém um botão de acesso para URLs legadas,
preservando o evento solicitado. Destinos em `src/app/destinos.ts`.
`/bastidores` reúne a trilha de relatos e a galeria da construção em
2026, com reprodução em janela e conteúdo EN/PT. Não existe replay simulado.

## Próximas etapas

Revisar o resultado visual e integrar os materiais externos. A direção está no
[DNA visual](design/DNA.md), com instruções em [AGENTS.md](AGENTS.md). Consulte
[o estado da preparação](docs/PREPARACAO.md) e [os prompts atualizados](PROMPTS.md).

O build atual usa `noindex,nofollow`: ainda é uma versão de desenvolvimento. Antes da publicação, integrar
completar o editorial e suas fontes, definir URL pública da landing e metadados,
decidir pré-renderização do conteúdo para SEO e configurar fallback de SPA no
host (URLs diretas devem servir `index.html`; assets ausentes devem retornar 404).
Nenhum deploy foi configurado ou realizado.

## Idiomas e animação da hero

Catálogos em `src/textos/landing.en.ts` e `landing.pt-BR.ts`, com a mesma estrutura
tipada em `tipos.ts`. As mensagens auxiliares também têm versões EN/PT-BR.
A UI usa `useTextos()` / `usePreparacao()` do contexto em `src/idioma/Idioma.tsx`.
O idioma começa em inglês e troca sem recarregar a página. A escolha permanece
na guia atual; uma nova guia ou recarregamento inicia em EN, sem persistência.

Capturas em português podem ser feitas com:

```sh
npm run capture -- http://127.0.0.1:4173/ design/capturas/pt-BR pt-BR
```

## Fluidez das seções

A hero mantém sua composição. As seções seguintes usam superfícies conectadas,
traços de progresso e movimento discreto nos visuais, com rolagem nativa.
Primitivos compartilhados em `src/landing/ui/ritmo.tsx`; composição e restrições
em `design/DNA.md`. A redução de movimento torna tudo estático e visível.
O header tem espaço reservado no fluxo e uma superfície animada separada do
texto para expandir sem saltos ou quebra temporária da navegação.

As seções 05/06 têm evidências com links diretos, hipóteses de 2035 identificadas,
memória de custos e uma figura hídrica sintética. Fontes e limites editoriais em
[docs/FONTES-05-06.md](docs/FONTES-05-06.md).

## Leitura compacta e links

Preço mantém os dados decisivos e a ressalva de economia visíveis; três painéis
independentes abrem a conta, os argumentos e a escala. Por que 2035 mantém os
sinais documentados nos cartões e expõe evidências e hipóteses por expansão.
O exemplo hídrico também pode ser expandido. Todo o conteúdo anterior permanece
no DOM, sem componentes de revelação dentro dos painéis fechados.

`Detalhes` usa a semântica nativa de `details/summary`, permite múltiplos painéis
abertos e preserva essa escolha ao trocar o idioma. O movimento de entrada usa
somente transform e respeita redução. `LinkDestino` abre fontes e outras páginas
em nova guia, com `noopener noreferrer` e descrição acessível; atalhos dentro da
mesma página e o salto para conteúdo continuam na guia atual.

O convite final apresenta Laura Narume na pose `apresentando`, com as imagens
WebP originais de `design/analista/` importadas pelo Vite. A flutuação sutil
compartilha o coordenador de cenas e para fora da tela ou com redução de movimento.

“Como funciona” também explica o papel da IA no produto proposto: ficha em
rascunho com trechos e lacunas, conferência por código e aprovação pelas partes.
O aprofundamento inclui consulta prevista ao dossiê com citações e limites de
acesso. A página não apresenta fornecedores, custos ou testes do MVP como oferta.

As seções 01 e 02 formam um percurso visual: o mapa de evidências converge em
uma ficha durante a rolagem e conduz aos quatro passos. A navegação é manual,
com abas acessíveis por teclado e uma ilustração por etapa, sem autoplay ou
captura de scroll. O diagrama da IA liga a cláusula aos campos propostos;
os detalhes e limites continuam disponíveis em EN/PT e com redução de movimento.

A seção 04 apresenta o filme de marca da Pactum, “The future needs a pact.”:
43 s, Full HD, narração-guia em inglês e legendas opcionais EN/PT-BR. O player
16:9 usa controles nativos, sem autoplay ou download antecipado do MP4.
Original em `design/filme/original/`; versão web, pôster e créditos em
`public/landing/filme-pactum/`. Configuração em `src/landing/midia.ts`; instruções em
[docs/TRAILER.md](docs/TRAILER.md).

## Modelo de negócio e estudo de mercado

`/business-model` apresenta os treze capítulos do modelo fornecido por Lucas,
com inglês inicial e PT-BR completo. Os acessos ficam na Hero e na seção 05,
na mesma guia, preservando o idioma escolhido. A leitura combina argumentos visíveis, gráficos de preços,
mercado, sensibilidade, coortes, distribuição e trajetória, mais todos os
detalhes e fontes em painéis nativos. É possível expandir a análise inteira.

Os cenários do Python são dados estáticos; Python não é necessário para servir
o site. Os arquivos originais e resultados reproduzidos ficam em `public/estudo/`.
[docs/negocio/MEMORIA.md](docs/negocio/MEMORIA.md) documenta fórmulas, auditoria e
limites. ARR e receita total, SOM por participação e trajetória comercial são
mostrados separadamente. Os números da Pactum são hipóteses do case, sem clientes
reais validados; fontes primárias reabertas têm notas de interpretação.

## Reportagem de 2035

`/2035` apresenta a reportagem fictícia de fundação da Pactum, com tradução
integral EN/PT e acesso pela seção 07. A hierarquia editorial foi pesquisada
em uma matéria oficial da Folha; a página mantém marca, fontes e cores Pactum,
sem simular o site ou uma publicação verdadeira do jornal. Os avisos de ficção
ficam antes do título e na nota final. Autoria, investimentos, parcerias e
declarações integram o cenário fornecido por Lucas.

O corpo contém 32 parágrafos em seis capítulos, dois quadros Raio-X e duas
tabelas. O anexo original está em `docs/reportagem/FONTE.md`; títulos
alternativos e apêndice editorial não são apresentados como notícia.
A capa fornecida por Lucas está preservada em `design/reportagem/original/`,
com versões WebP responsivas em `public/reportagem/` para a seção 07 e a matéria.
Para reproduzir os derivados, execute `node scripts/gerar-imagem-reportagem.mjs`.
A cronologia narrativa não altera silenciosamente o estudo financeiro.
