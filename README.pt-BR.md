<p align="center">
  <a href="README.md">🇺🇸 English</a> · <strong>🇧🇷 Português (Brasil)</strong>
</p>

<img src="docs/readme/cover.pt-BR.svg" width="1280" alt="Pactum: intenção humana, construção com IA. A direção humana conecta orquestração, construção e revisão." />

<p align="center">
  <strong>Uma empresa fictícia. Um case funcional. Uma forma documentada de construir com IA.</strong>
</p>

<p align="center">
  <a href="https://pactum-ai-nu.vercel.app/">Acessar a landing page ↗</a> ·
  <a href="https://pactum-three.vercel.app/">Explorar o MVP ↗</a> ·
  <a href="#agent-architecture">Arquitetura agêntica</a> ·
  <a href="#context-engineering">Engenharia de contexto</a> ·
  <a href="#run-locally">Executar localmente</a>
</p>

---

## 🧭 O case, em um minuto

**A Pactum explora uma pergunta:** o que acontece com um acordo comunitário
depois que um data center é construído, os pagamentos vencem, as regras de água
mudam ou o ativo é vendido?

Ambientada em **2035**, a empresa proposta transforma compromissos contratuais
em regras revisáveis, organiza evidências e mostra qual parte pode agir.
**Lucas Ibanez** construiu essa empresa fictícia para o **Norte Compass 2026**.

Este repositório é a apresentação pública desse case: a proposta, um modelo de
negócio auditável, uma reportagem fictícia e o diário real da construção.
O [MVP Campus Horizonte](https://pactum-three.vercel.app/) e seu
[repositório de código](https://github.com/Lucas-Ibanez/pactum) são separados.

**A história de engenharia importa aqui:** a IA ajudou a implementar a interface,
estruturar o trabalho, revisar o resultado e documentar o processo. A abordagem
combinou ferramentas com responsabilidades explícitas, instruções reutilizáveis,
limites de contexto e verificações executáveis.

| Explore                                                | O que demonstra                                                            |
| ------------------------------------------------------ | -------------------------------------------------------------------------- |
| `/`                                                    | A tese, o modelo de operação e as hipóteses econômicas                     |
| `/business-model`                                      | Análise completa, cenários, cálculos e limites das fontes                  |
| `/2035`                                                | Uma história de fundação fictícia, explicitamente não publicada pela Folha |
| `/bastidores`                                          | Dez relatos em vídeo e quatorze registros de galeria da construção         |
| [Campus Horizonte ↗](https://pactum-three.vercel.app/) | O serviço proposto explicado por um caso com dados sintéticos              |

<a id="ai-toolkit"></a>

## 🧠 As ferramentas de IA e como foram usadas

<p align="center">
  <a href="https://openai.com/codex/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/openai-dark.svg" /><img src="docs/readme/openai.svg" width="34" height="34" alt="OpenAI · Codex" /></picture></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://claude.ai/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/claude-dark.svg" /><img src="docs/readme/claude.svg" width="34" height="34" alt="Claude" /></picture></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://gemini.google.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/googlegemini-dark.svg" /><img src="docs/readme/googlegemini.svg" width="34" height="34" alt="Google Gemini" /></picture></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.perplexity.ai/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/perplexity-dark.svg" /><img src="docs/readme/perplexity.svg" width="34" height="34" alt="Perplexity" /></picture></a>
</p>

| Ferramenta                 | Contribuição à construção                                                                                                                                                                                                                      | Onde conferir                                                                                                                                                      |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **OpenAI Codex**           | Principal fluxo de programação deste site: implementação, delegação com escopo, componentes compartilhados, conteúdo bilíngue, depuração e verificação. Depois também levado ao MVP para refinar design e usabilidade.                         | [Configuração dos agentes](.codex/config.toml), [papéis especializados](.codex/agents), [relato da construção](docs/bastidores/quin_part2.json)                    |
| **Claude**                 | Relatado por Lucas como orquestrador do fluxo inicial do MVP, trabalhando com subagentes e Gemini. Também usado para introduzir o Graphify nesse projeto. As ilustrações da Laura foram geradas com Claude, conforme a proveniência fornecida. | [Primeiro relato](docs/bastidores/quart_part1.json), [relato do Graphify](docs/bastidores/sex_part2.json), [proveniência da ilustração](design/analista/README.md) |
| **Google Gemini**          | Utilizado por API no fluxo com múltiplos agentes do MVP descrito no diário. Seu papel pertence ao projeto complementar, e não ao frontend publicado neste repositório.                                                                         | [Relato da arquitetura do MVP](docs/bastidores/quart_part1.json), [repositório complementar](https://github.com/Lucas-Ibanez/pactum)                               |
| **Perplexity**             | Ferramenta adicional do conjunto de IA utilizado no case, confirmada por Lucas. A atribuição por tarefa não foi registrada neste repositório.                                                                                                  | Confirmação do autor; [notas de fontes do case](docs/FONTES-05-06.md)                                                                                              |
| **Graphify**               | Introduzido no repositório do MVP para organizar relações entre código e contexto e oferecer aos agentes um caminho mais focado até as informações relevantes.                                                                                 | [Problema do custo de contexto](docs/bastidores/sex_part1.json), [relato da implementação](docs/bastidores/sex_part2.json)                                         |
| **faster-whisper · small** | Transcrição local dos vídeos em português, apoiando os resumos de contexto e as legendas automáticas opcionais.                                                                                                                                | [Script de preparação](scripts/preparar-bastidores.py), [transcrições](docs/bastidores), [documentação das mídias](docs/bastidores/IMPLEMENTACAO.md)               |

O site funciona sem API de IA, chave ou serviço de modelo. Essas ferramentas
participaram da **construção do case**; não são dependências ocultas de execução.

<a id="agent-architecture"></a>

## 🏗️ Uma arquitetura multiagente com responsabilidade definida

Lucas forneceu direção, restrições, materiais e feedback. A sessão principal
de programação traduziu essa intenção em tarefas delimitadas, coordenou
especialistas e integrou os resultados. As responsabilidades foram registradas
no repositório para que cada tarefa não precisasse redescobrir o projeto inteiro.

```mermaid
flowchart TD
    H["Lucas · intenção, restrições e feedback"] --> O["Sessão principal · planejamento e orquestração"]
    C["AGENTS.md + skills + conteúdo tipado"] -.-> O
    O --> S["style_analyst · análise das referências"]
    S --> D["design/DNA.md · direção visual"]
    D --> B["section_builder · até 4 tarefas paralelas"]
    C -.-> B
    B --> I["Sessão principal · UI compartilhada e integração"]
    I --> V["visual_reviewer · desktop, celular e movimento"]
    I --> Q["qa_guardian · tipos, comportamento e acessibilidade"]
    V --> R["Achados → correções → verificação"]
    Q --> R
    R --> E["Código revisável, capturas e resultados de testes"]
    E --> U["Lucas · revisão e próximas decisões"]
    classDef human fill:#171522,color:#ffffff,stroke:#B8A6FF
    classDef work fill:#F6F5FA,color:#221F33,stroke:#5B46B2
    class H,O,I,U human
    class C,S,D,B,V,Q,R,E work
```

_O diagrama descreve o fluxo do repositório. Não significa que toda tarefa
execute todos os agentes nem que eles decidam o produto de forma independente._

| Papel                 | Responsabilidade                                                                     | Limite                                                                       |
| --------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| **Sessão principal**  | Planejamento, decomposição, integração, UI compartilhada e coordenação dos catálogos | Mantém coerência entre seções e incorpora as decisões de Lucas               |
| **`style_analyst`**   | Interpretação de referências e DNA visual                                            | Escreve a direção de design, sem implementar a interface                     |
| **`section_builder`** | Uma seção da landing por tarefa                                                      | Edita a seção atribuída; primitivos e catálogos ficam com a sessão principal |
| **`visual_reviewer`** | Comparação visual com o DNA                                                          | Revisão de código somente leitura; pode criar capturas                       |
| **`qa_guardian`**     | Verificação técnica e de comportamento                                               | Reporta problemas sem editar a implementação                                 |

As regras permitem **até quatro tarefas de seção em paralelo** e **duas rodadas
de correção** antes de reportar pendências. O ownership reduz colisões; a
integração central evita que cada agente invente um botão, um espaçamento ou
uma convenção de tradução diferente.

<details>
<summary><strong>Distribuição de modelos preservada na configuração do projeto</strong></summary>

| Papel configurado   | Identificador do modelo | Esforço de raciocínio |
| ------------------- | ----------------------- | --------------------- |
| Sessão principal    | `gpt-6.1-sol`           | high                  |
| Construtor de seção | `gpt-6.1-sol`           | medium                |
| Analista de estilo  | `gpt-6.1-terra`         | high                  |
| Revisor visual      | `gpt-6.1-terra`         | high                  |
| Guardião de QA      | `gpt-6-luna`            | high                  |

Esses são os valores registrados em [`.codex`](.codex), não um histórico
completo da execução de todas as sessões. A disponibilidade e a seleção da
sessão podem variar. As versões dos modelos Claude e Gemini não foram
preservadas neste repositório.

</details>

<a id="context-engineering"></a>

## 🕸️ Engenharia de contexto: informação certa para a tarefa certa

### Graphify no fluxo do MVP

Conforme o MVP crescia, Lucas relatou um repositório maior, acúmulo de contexto
e ciclos de correção caros. O Graphify foi introduzido ali com Claude para
organizar esse contexto e facilitar a consulta dos agentes às partes relevantes
do projeto. O [relato de 4 de dezembro](docs/bastidores/sex_part2.json) registra
esse experimento e a avaliação inicial.

```mermaid
flowchart TD
    R["Código + relações + conhecimento do projeto"] --> G["Graphify · contexto organizado do repositório"]
    T["Uma tarefa específica"] --> L["Localizar o contexto relevante"]
    G --> L
    L --> P["Arquivos e instruções do escopo"]
    P --> A["Implementação pelo agente"]
    A --> F["Feedback focado"]
    F --> I["Integração + verificações completas de release"]
    classDef node fill:#F6F5FA,color:#221F33,stroke:#5B46B2
    class R,G,T,L,P,A,F,I node
```

_Visão conceitual da estratégia descrita nos relatos. A instalação do Graphify,
o grafo gerado e sua versão exata não fazem parte deste repositório de frontend._

O resultado útil foi uma mudança em **como o trabalho era delimitado**:
localizar relações relevantes, reduzir o escopo e evitar repetir contexto sem
relação com a tarefa. Lucas também identificou execuções amplas e repetidas de
testes como outra fonte de ciclos caros durante a iteração visual. A recuperação
de contexto e o escopo do feedback afetavam o custo do fluxo de trabalho.

Lucas relata uma melhora qualitativa inicial no diário. Não foi coletado um
benchmark controlado de tokens antes/depois. A landing atual mantém sua
validação completa de release e sua suíte de navegador.

### Contexto também é uma decisão de arquitetura do repositório

| Técnica                               | Como aparece aqui                                                       | Por que ajuda                                                               |
| ------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Contrato persistente do projeto**   | [`AGENTS.md`](AGENTS.md): rotas, ownership, idioma, ficção e evidências | Decisões estáveis sobrevivem às tarefas individuais                         |
| **Instruções específicas por tarefa** | Quatro skills com escopo em [`.agents/skills`](.agents/skills)          | Os agentes aplicam o procedimento relevante sem precisar improvisá-lo       |
| **Memória visual externalizada**      | [`design/DNA.md`](design/DNA.md) e quadros de referência                | Decisões de design tornam-se um artefato inspecionável                      |
| **Escopo de edição delimitado**       | Uma seção por builder; UI compartilhada centralizada                    | Mudanças menores e responsabilidades de integração claras                   |
| **Conteúdo bilíngue tipado**          | [`src/textos`](src/textos), consumido por hooks de idioma               | TypeScript verifica a paridade de tradução e os limites entre conteúdo e UI |
| **Feedback executável**               | Tipos, lint, testes no navegador, axe e capturas                        | O progresso pode ser avaliado por comportamento e artefatos                 |
| **Separação de projetos**             | Este site e o MVP têm repositórios próprios                             | O trabalho no motor de domínio não infla o contexto do frontend             |

<a id="skills"></a>

## 🧩 Skills: procedimentos de engenharia reutilizáveis

As skills são instruções versionadas que transformam trabalho recorrente em um
método definido. Seu valor está nas restrições concretas e nos critérios de
conclusão que carregam.

| Skill                                                        | O que codifica                                               | Exemplo                                                                                   |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| [`pactum-brand`](.agents/skills/pactum-brand/SKILL.md)       | Tokens, tipografia, tom, uso da marca e semântica de estados | Íris é cor de ação e marca, nunca prova de cumprimento de uma obrigação                   |
| [`landing-section`](.agents/skills/landing-section/SKILL.md) | Ownership, hooks de conteúdo, estrutura e navegação          | Um builder altera uma seção e consome EN/PT por `useTextos()`                             |
| [`motion-system`](.agents/skills/motion-system/SKILL.md)     | Primitivos de movimento, duração, easing e redução           | Animações usam primitivos compartilhados e todo conteúdo aparece com redução de movimento |
| [`visual-review`](.agents/skills/visual-review/SKILL.md)     | Capturas e comparação priorizada com o DNA                   | Desktop/celular, hierarquia, contraste, cortes e alvos de toque                           |

Os [prompts de manutenção](PROMPTS.md) conectam esses procedimentos às tarefas
do dia a dia. As [definições dos agentes](.codex/agents) atribuem
responsabilidades; as skills explicam como executar o trabalho recorrente.
Essa separação facilita a inspeção e o reaproveitamento do fluxo.

<a id="from-intent-to-evidence"></a>

## 🔎 Da saída da IA à evidência revisável

A IA contribuiu em várias frentes, com verificações próprias para cada saída:

| Frente                                | Contribuição apoiada por IA                                                              | Verificação ou artefato                                                                                      |
| ------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Apresentação do produto e da pesquisa | Estruturação do serviço proposto, da análise de negócio e da experiência editorial       | [Notas de fontes](docs/FONTES-05-06.md), [memória financeira](docs/negocio/MEMORIA.md), cálculos preservados |
| Engenharia de interface               | Seções responsivas, UI reutilizável, páginas bilíngues e navegação                       | TypeScript estrito, ownership e testes no navegador                                                          |
| Design visual e movimento             | Tradução das referências para a marca e para cenas conceituais                           | DNA, capturas, redução de movimento e suspensão fora da tela                                                 |
| Ilustração e narrativa                | Uso da ilustração da Laura gerada por IA e de material editorial explicitamente fictício | [Proveniência](design/analista/README.md), avisos visíveis de ficção e créditos                              |
| Diário da construção                  | Transcrição local dos relatos em português e contextualização dos registros              | [Transcrições](docs/bastidores), identificação das legendas automáticas e reprodução do original             |
| Preparação do release                 | Revisão de dependências, artefatos públicos, headers, rotas e documentação               | [Relatório](docs/REVISAO-RELEASE.md), [escopo de segurança](SECURITY.md), [CI](.github/workflows/ci.yml)     |

**Último release local documentado:** 9 testes unitários e **124 cenários de
navegador** aprovados em 390, 768, 1280 e 1440 px. A cobertura inclui EN/PT,
mídia, legendas, teclado/foco, acessibilidade, redução de movimento e CSP.
São verificações do repositório, sem equivalência a certificação de segurança
ou medição do desempenho da empresa proposta no mundo real.

### A trilha de evidências

- **Inspecione o método:** [`AGENTS.md`](AGENTS.md), [papéis](.codex/agents), [skills](.agents/skills), [DNA](design/DNA.md).
- **Inspecione o trabalho:** [`src`](src), [testes](tests), [scanner de release](scripts/verificar-release.mjs).
- **Assista ao processo:** `/bastidores`, com [mapa dos registros](docs/bastidores/IMPLEMENTACAO.md). As transcrições são automáticas e podem conter erros de reconhecimento.
- **Inspecione o produto complementar:** [repositório do MVP](https://github.com/Lucas-Ibanez/pactum). As referências a Claude/Gemini/Graphify descrevem esse fluxo mais amplo do case.

<a id="run-locally"></a>

## 🚀 Executar e revisar

**Node 24 · npm 11 · React · TypeScript · Vite · Tailwind CSS 4 · Motion**

```sh
npm ci
npx playwright install chromium
npm run dev
```

Não é necessário ter assinatura de IA, chave de API, `.env`, backend ou baixar
modelos para executar o site. Inglês é o idioma inicial; português está no
cabeçalho. As ferramentas de IA citadas participaram do desenvolvimento.

```sh
npm run release:check   # tipos, lint, testes unitários, build, artefatos e npm audit
npm run test:e2e        # suíte de navegador; o build precisa existir
npm run preview         # build com os headers de segurança do deploy
```

Para publicar, siga o [guia de deploy na Vercel](docs/DEPLOY.md). A configuração
está em [`vercel.json`](vercel.json); a integração Git é o caminho recomendado
para este case com vídeos. Ferramentas de desenvolvimento, referências e
documentação não fazem parte do frontend publicado.

<details>
<summary><strong>Mapa do repositório</strong></summary>

```text
.agents/skills/       procedimentos de marca, seção, movimento e revisão
.codex/agents/       papéis especializados e configuração de modelos
src/app/             rotas e contrato de URLs do MVP externo
src/landing/         seções, UI compartilhada e cenas conceituais
src/textos/          conteúdo EN/PT tipado e notas de fontes
src/idioma/          contexto de idioma
src/negocio/         análise de negócio auditável
src/reportagem/      conteúdo editorial explicitamente fictício
src/bastidores/      diário, galeria e manifesto de mídia
design/              DNA visual, marca e quadros de referência
public/              mídias, créditos, licenças e anexos publicados
tests/               testes unitários, navegador, acessibilidade e CSP
scripts/             preparação opcional de mídia e verificação do release
docs/                proveniência, evidências do release e deploy
```

Originais e ferramentas de preparação foram arquivados fora da árvore ativa;
derivados publicados e licenças permanecem. O histórico Git foi preservado.

</details>

---

**Construção e direção de Lucas Ibanez · Norte Compass 2026.**
A Pactum é fictícia. Nomes e logos identificam ferramentas de desenvolvimento,
sem indicar parceria ou endosso. [Créditos visuais](docs/readme/CREDITS.md) ·
[English](README.md) · [Estado atual](docs/PREPARACAO.md)
