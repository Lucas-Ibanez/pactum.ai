<p align="center">
  <strong>🇺🇸 English</strong> · <a href="README.pt-BR.md">🇧🇷 Português (Brasil)</a>
</p>

<img src="docs/readme/cover.en.svg" width="1280" alt="Pactum: human intent, built with AI. Human direction connects orchestration, building and review." />

<p align="center">
  <strong>A fictional venture. A working case. A documented approach to building with AI.</strong>
</p>

<p align="center">
  <a href="https://pactum-ai-nu.vercel.app/">Visit the landing page ↗</a> ·
  <a href="https://pactum-three.vercel.app/">Explore the MVP ↗</a> ·
  <a href="#agent-architecture">Agent architecture</a> ·
  <a href="#context-engineering">Context engineering</a> ·
  <a href="#run-locally">Run locally</a>
</p>

---

## 🧭 The case, in a minute

**Pactum explores a question:** what happens to a community agreement after a
data center is built, payments become due, water rules change or the asset is sold?

Set in **2035**, the proposed company turns contractual commitments into
reviewable rules, organizes evidence and shows which party can act. **Lucas
Ibanez** built this fictional venture for **Norte Compass 2026**.

This repository is the public-facing part of that case: the proposal, an
auditable business model, a fictional news story and the real build diary.
The [Campus Horizonte MVP](https://pactum-three.vercel.app/) and its
[source repository](https://github.com/Lucas-Ibanez/pactum) are separate.

**The engineering story matters here:** AI helped implement the interface,
structure the work, review the result and document the process. The approach
combined multiple tools with explicit responsibilities, reusable instructions,
context boundaries and executable checks.

| Explore                                                | What it demonstrates                                          |
| ------------------------------------------------------ | ------------------------------------------------------------- |
| `/`                                                    | The venture thesis, operating model and economic assumptions  |
| `/business-model`                                      | Full analysis, scenarios, calculations and source limitations |
| `/2035`                                                | A fictional founding story, explicitly not published by Folha |
| `/bastidores`                                          | Ten diary videos and fourteen gallery entries from the build  |
| [Campus Horizonte ↗](https://pactum-three.vercel.app/) | The proposed service explained through a synthetic case       |

<a id="ai-toolkit"></a>

## 🧠 The AI toolkit and how it was used

<p align="center">
  <a href="https://openai.com/codex/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/openai-dark.svg" /><img src="docs/readme/openai.svg" width="34" height="34" alt="OpenAI · Codex" /></picture></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://claude.ai/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/claude-dark.svg" /><img src="docs/readme/claude.svg" width="34" height="34" alt="Claude" /></picture></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://gemini.google.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/googlegemini-dark.svg" /><img src="docs/readme/googlegemini.svg" width="34" height="34" alt="Google Gemini" /></picture></a>
  &nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://www.perplexity.ai/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/perplexity-dark.svg" /><img src="docs/readme/perplexity.svg" width="34" height="34" alt="Perplexity" /></picture></a>
</p>

| Tool                       | Contribution to the build                                                                                                                                                                                                            | Where to inspect it                                                                                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **OpenAI Codex**           | Main coding workflow for this site: implementation, scoped delegation, shared components, bilingual content, debugging and verification. Later also brought into the MVP to refine design and usability.                             | [Agent configuration](.codex/config.toml), [specialist roles](.codex/agents), [build diary](docs/bastidores/quin_part2.json)                                  |
| **Claude**                 | Reported by Lucas as the orchestrator of the initial MVP workflow, working with subagents and Gemini. Also used to introduce Graphify there. Laura's illustrations were generated with Claude, according to the supplied provenance. | [First diary entry](docs/bastidores/quart_part1.json), [Graphify entry](docs/bastidores/sex_part2.json), [illustration provenance](design/analista/README.md) |
| **Google Gemini**          | Used through an API in the multi-agent MVP workflow described in the diary. Its role belongs to the companion project rather than the deployed frontend in this repository.                                                          | [MVP workflow account](docs/bastidores/quart_part1.json), [companion repository](https://github.com/Lucas-Ibanez/pactum)                                      |
| **Perplexity**             | An additional tool in the case’s AI toolkit, confirmed by Lucas. Per-task attribution was not recorded in this repository.                                                                                                           | Author confirmation; [case source notes](docs/FONTES-05-06.md)                                                                                                |
| **Graphify**               | Introduced in the MVP repository to organize code/context relationships and give agents a more focused route to relevant information.                                                                                                | [Context-cost problem](docs/bastidores/sex_part1.json), [implementation account](docs/bastidores/sex_part2.json)                                              |
| **faster-whisper · small** | Local Portuguese transcription of the supplied diary videos, supporting contextual summaries and optional automatic captions.                                                                                                        | [Preparation script](scripts/preparar-bastidores.py), [transcripts](docs/bastidores), [media notes](docs/bastidores/IMPLEMENTACAO.md)                         |

The site itself runs without an AI API, key or model service. These tools were
part of **building the case**; they are not hidden runtime dependencies.

<a id="agent-architecture"></a>

## 🏗️ A multi-agent architecture with clear ownership

Lucas supplied direction, constraints, material and feedback. The main coding
session translated that intent into scoped tasks, coordinated specialists and
integrated the result. Responsibilities were written into the repository so
that each task did not have to rediscover the entire project.

```mermaid
flowchart TD
    H["Lucas · intent, constraints and feedback"] --> O["Main session · planning and orchestration"]
    C["AGENTS.md + skills + typed content"] -.-> O
    O --> S["style_analyst · reference analysis"]
    S --> D["design/DNA.md · visual direction"]
    D --> B["section_builder · up to 4 parallel tasks"]
    C -.-> B
    B --> I["Main session · shared UI and integration"]
    I --> V["visual_reviewer · desktop, mobile and motion"]
    I --> Q["qa_guardian · types, behavior and accessibility"]
    V --> R["Findings → corrections → verification"]
    Q --> R
    R --> E["Reviewable code, captures and test results"]
    E --> U["Lucas · review and next decisions"]
    classDef human fill:#171522,color:#ffffff,stroke:#B8A6FF
    classDef work fill:#F6F5FA,color:#221F33,stroke:#5B46B2
    class H,O,I,U human
    class C,S,D,B,V,Q,R,E work
```

_The diagram describes the repository's workflow. It is not a claim that every
task runs every agent, or that agents make product decisions independently._

| Role                  | Owns                                                                          | Boundary                                                                              |
| --------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **Main session**      | Planning, task decomposition, integration, shared UI and content coordination | Keeps cross-section changes coherent and incorporates Lucas's decisions               |
| **`style_analyst`**   | Reference interpretation and visual DNA                                       | Writes the design direction rather than implementation code                           |
| **`section_builder`** | One landing section per task                                                  | Edits its assigned section; shared primitives and catalogs stay with the main session |
| **`visual_reviewer`** | Visual comparison against the DNA                                             | Read-only code review; may create captures                                            |
| **`qa_guardian`**     | Technical and behavioral verification                                         | Reports issues without editing implementation                                         |

The working rules allow **up to four parallel section tasks** and **two
correction rounds** before remaining findings are reported. File ownership
reduces collisions; central integration prevents each agent from inventing a
different button, spacing system or translation convention.

<details>
<summary><strong>Model routing preserved in the project configuration</strong></summary>

| Configured role | Model identifier | Reasoning effort |
| --------------- | ---------------- | ---------------- |
| Main session    | `gpt-6.1-sol`    | high             |
| Section builder | `gpt-6.1-sol`    | medium           |
| Style analyst   | `gpt-6.1-terra`  | high             |
| Visual reviewer | `gpt-6.1-terra`  | high             |
| QA guardian     | `gpt-6-luna`     | high             |

These are the values stored in [`.codex`](.codex), not a complete execution
ledger of historical sessions. Runtime availability and the selected session
can differ. Claude and Gemini model-version identifiers were not preserved in
this repository.

</details>

<a id="context-engineering"></a>

## 🕸️ Context engineering: getting the right information to the right task

### Graphify in the MVP workflow

As the MVP grew, Lucas reported an increasingly large repository, accumulated
context and expensive correction loops. Graphify was introduced there with
Claude to organize that context and make it easier for agents to consult the
relevant parts of the project. The [4 December diary](docs/bastidores/sex_part2.json)
records that experiment and its initial assessment.

```mermaid
flowchart TD
    R["Code + relationships + project knowledge"] --> G["Graphify · organized repository context"]
    T["A specific task"] --> L["Locate relevant context"]
    G --> L
    L --> P["Task-scoped files and instructions"]
    P --> A["Agent implementation"]
    A --> F["Focused feedback"]
    F --> I["Integration + full release checks"]
    classDef node fill:#F6F5FA,color:#221F33,stroke:#5B46B2
    class R,G,T,L,P,A,F,I node
```

_Conceptual view of the context strategy described in the build diary. The
Graphify installation, generated graph and exact version are not part of this
frontend repository._

The useful result was a change in **how work was framed**: locate relevant
relationships, narrow the task and avoid replaying unrelated context. Lucas
also identified repeated, oversized test runs as a separate source of costly
loops during visual iteration. Context retrieval and the scope of feedback both
affected the cost of the workflow.

Lucas reports an initial qualitative improvement in the diary. A controlled
before/after token benchmark was not collected. The current landing retains its
full release gate and browser suite.

### Context is also a repository design decision

| Technique                       | How it appears here                                                               | Why it helps                                                           |
| ------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **Persistent project contract** | [`AGENTS.md`](AGENTS.md): routes, ownership, language, fiction and evidence rules | Stable decisions survive individual tasks                              |
| **Task-specific instructions**  | Four scoped skills in [`.agents/skills`](.agents/skills)                          | Agents can apply the relevant procedure instead of improvising it      |
| **Externalized visual memory**  | [`design/DNA.md`](design/DNA.md) and reference frames                             | Design decisions become an inspectable artifact                        |
| **Bounded edit scope**          | One section per builder; shared UI controlled centrally                           | Smaller changes and clearer integration responsibilities               |
| **Typed bilingual content**     | [`src/textos`](src/textos), consumed through language hooks                       | Translation parity and UI/content boundaries are checked by TypeScript |
| **Executable feedback**         | Types, lint, browser tests, axe and captures                                      | Progress can be assessed from behavior and artifacts                   |
| **Separated projects**          | This site and the MVP keep their own repositories                                 | Domain-engine work does not inflate the frontend's working context     |

<a id="skills"></a>

## 🧩 Skills: reusable engineering procedures

The skills are versioned instructions that turn recurring work into a defined
method. Their value comes from concrete constraints and completion criteria.

| Skill                                                        | What it encodes                                               | Example                                                                        |
| ------------------------------------------------------------ | ------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| [`pactum-brand`](.agents/skills/pactum-brand/SKILL.md)       | Brand tokens, typography, tone, logo use and semantic states  | Iris is an action/brand color, never proof that an obligation was met          |
| [`landing-section`](.agents/skills/landing-section/SKILL.md) | Section ownership, content hooks, structure and navigation    | A builder changes one section and consumes EN/PT content through `useTextos()` |
| [`motion-system`](.agents/skills/motion-system/SKILL.md)     | Motion primitives, timing, easing and reduced-motion behavior | Animations use shared primitives and expose all content when motion is reduced |
| [`visual-review`](.agents/skills/visual-review/SKILL.md)     | Capture workflow and a prioritized comparison against the DNA | Desktop/mobile captures, hierarchy, contrast, clipping and touch targets       |

The [maintenance prompts](PROMPTS.md) connect these procedures to day-to-day
tasks. The [agent definitions](.codex/agents) assign responsibilities; skills
specify how recurring work should be performed. Keeping those concerns separate
makes the workflow easier to inspect and reuse.

<a id="from-intent-to-evidence"></a>

## 🔎 From AI output to reviewable evidence

AI contributed throughout the build, with different checks for different outputs:

| Workstream                        | AI-assisted contribution                                                           | Check or artifact                                                                                                 |
| --------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Product and research presentation | Structured the proposed service, business analysis and editorial experience        | [Source notes](docs/FONTES-05-06.md), [financial audit](docs/negocio/MEMORIA.md), preserved calculations          |
| Interface engineering             | Built responsive sections, reusable UI, bilingual pages and navigation             | Strict TypeScript, scoped ownership and browser checks                                                            |
| Visual design and motion          | Translated references into a brand-consistent visual system and conceptual scenes  | Visual DNA, captures, reduced-motion and off-screen suspension checks                                             |
| Illustration and storytelling     | Used Laura's AI-generated illustration and explicitly fictional editorial material | [Illustration provenance](design/analista/README.md), visible fiction notices and media credits                   |
| Build diary                       | Transcribed Portuguese recordings locally and used them to contextualize entries   | [Transcripts](docs/bastidores), automatic-caption labels and original video playback                              |
| Release preparation               | Reviewed dependencies, public artifacts, headers, routes and documentation         | [Release report](docs/REVISAO-RELEASE.md), [security scope](SECURITY.md), [CI workflow](.github/workflows/ci.yml) |

**Latest documented local release:** 9 unit tests and **124 browser scenarios**
passed across 390, 768, 1280 and 1440 px. Coverage includes EN/PT navigation,
media, captions, keyboard/focus, accessibility, reduced motion and CSP behavior.
These are repository checks, not a security certification or a measurement of
the proposed company's real-world performance.

### The evidence trail

- **Inspect the method:** [`AGENTS.md`](AGENTS.md), [roles](.codex/agents), [skills](.agents/skills), [DNA](design/DNA.md).
- **Inspect the work:** [`src`](src), [tests](tests), [release scanner](scripts/verificar-release.mjs).
- **Watch the process:** `/bastidores`, with the [entry map](docs/bastidores/IMPLEMENTACAO.md). Transcripts are automatic and can contain recognition errors.
- **Inspect the companion product:** [MVP repository](https://github.com/Lucas-Ibanez/pactum). Claude/Gemini/Graphify references describe that broader case workflow.

<a id="run-locally"></a>

## 🚀 Run and review

**Node 24 · npm 11 · React · TypeScript · Vite · Tailwind CSS 4 · Motion**

```sh
npm ci
npx playwright install chromium
npm run dev
```

No AI subscription, API key, `.env`, backend or model download is required to
run the site. English is the initial language; Portuguese is available in the
header. The AI tools above were used during development.

```sh
npm run release:check   # types, lint, unit tests, build, artifact scan and npm audit
npm run test:e2e        # browser suite; builds must already exist
npm run preview         # built site with deployment security headers
```

For publishing, follow the [Vercel deployment guide](docs/DEPLOY.md). The
configuration is versioned in [`vercel.json`](vercel.json); the Git integration
is the recommended path for this media-rich case. Development tooling,
reference material and documentation are not part of the published frontend.

<details>
<summary><strong>Repository map</strong></summary>

```text
.agents/skills/       repeatable brand, section, motion and review procedures
.codex/agents/       specialist roles and model configuration
src/app/             routes and the external MVP URL contract
src/landing/         sections, shared UI and conceptual scenes
src/textos/          typed EN/PT content and source notes
src/idioma/          language context
src/negocio/         auditable business analysis
src/reportagem/      explicitly fictional editorial content
src/bastidores/      diary, gallery and media manifest
design/              visual DNA, brand assets and reference frames
public/              deployed media, credits, licenses and study attachments
tests/               unit, browser, accessibility and security-policy checks
scripts/             optional media preparation and release verification
docs/                provenance, release evidence and deployment notes
```

Original media and preparation tools were archived outside the active tree;
published derivatives and licenses remain. Git history was preserved.

</details>

---

**Built and directed by Lucas Ibanez · Norte Compass 2026.**
Pactum is fictional. Tool names and logos identify development tools and do not
imply partnership or endorsement. [Visual credits](docs/readme/CREDITS.md) ·
[Português (Brasil)](README.pt-BR.md) · [Current state](docs/PREPARACAO.md)
