# Pactum

A fictional venture set in 2035, built by **Lucas Ibanez** for **Norte Compass
2026**. Pactum explores how agreements between data center campuses and their
communities could be monitored through traceable rules and evidence.

The public site presents the proposal, an auditable business model, a clearly
labelled fictional news story and the real build diary. The product demonstration
is a separate application: [explore Campus Horizonte](https://pactum-three.vercel.app/).

## Explore the case

| Route              | Content                                                            |
| ------------------ | ------------------------------------------------------------------ |
| `/`                | Proposal, operating model, pricing assumptions and the 2035 thesis |
| `/business-model`  | Full research, calculations, scenarios and source notes            |
| `/2035`            | Fictional founding story; not published by Folha                   |
| `/bastidores`      | Nine diary videos and fourteen gallery entries from the build      |
| `/demo?evento=E06` | Compatibility page linking to the external MVP                     |

English is the initial language on every new load. Portuguese is available from
the header. MVP links open in a new tab; internal navigation preserves the chosen
language. The business model distinguishes assumptions, ARR, total revenue and
rechecked sources. The final diary entry for 6 December has not been recorded.

## Run locally

Node **24** and npm **11** are required. Dependencies are pinned in the lockfile.
No API keys, environment variables, account, backend or database are needed.

```sh
npm ci
npx playwright install chromium
npm run dev
```

| Command                                     | Purpose                                                     |
| ------------------------------------------- | ----------------------------------------------------------- |
| `npm run dev`                               | Local Vite server                                           |
| `npm run release:check`                     | Types, lint, unit tests, build, artifact scan and npm audit |
| `npm run test:e2e`                          | Browser checks at 390, 768, 1280 and 1440 px                |
| `npm run preview`                           | Serve the build with the deployment security headers        |
| `npm run format:check`                      | Check formatting                                            |
| `npm run capture -- http://127.0.0.1:4173/` | Desktop/mobile captures with and without motion             |

Build before running E2E. Playwright starts the preview automatically. Local
captures and test reports are ignored by Git. Browser tests mock external MVP
responses; the deployed event URL contract is documented in [deployment notes](docs/DEPLOY.md).

## Deploy on Vercel

Import this repository at its root, select Node 24 and use the settings already
defined in `vercel.json`: `npm ci`, `npm run build`, output `dist`.
No secrets are required. Known application routes have explicit rewrites;
missing static assets do not fall back to the application HTML.

See [DEPLOY.md](docs/DEPLOY.md) for the first-deployment checks and evaluation
access settings. Deployment is prepared in this repository; publishing and
account-level settings are separate actions. Indexing remains disabled for this
fictional evaluation case. No production domain or canonical URL is invented.

## Repository map

```text
src/app/               routes and external destination contract
src/landing/           sections, shared UI and conceptual animated scenes
src/idioma/            EN/PT context
src/textos/            typed content catalogs and research sources
src/negocio/           auditable business analysis
src/reportagem/        fictional editorial content
src/bastidores/        build diary and media manifest
public/                deployable media, credits, logos and research attachments
design/                visual DNA, brand system, used character assets and reference frames
tests/                 unit, browser, accessibility and security-policy checks
scripts/               optional asset preparation and release verification
.agents/skills/        brand, section, motion and visual-review procedures
.codex/agents/         specialized agent roles
```

The agent workflow and ownership boundaries are in [AGENTS.md](AGENTS.md), with
maintenance prompts in [PROMPTS.md](PROMPTS.md). React, strict TypeScript, Vite,
Tailwind CSS 4 and Motion power the frontend. Fonts and media are served locally;
there is no analytics or third-party script required by the application.

## Provenance and review

- [Current state](docs/PREPARACAO.md), [security scope](SECURITY.md), [visual DNA](design/DNA.md).
- [Section 05/06 research](docs/FONTES-05-06.md), [financial audit](docs/negocio/MEMORIA.md).
- [Fictional article](docs/reportagem/IMPLEMENTACAO.md), [film credits](docs/TRAILER.md), [build diary](docs/bastidores/IMPLEMENTACAO.md).

Only web derivatives needed by the current application remain in the active
repository. Source videos, the duplicated starter kit and preparation tools were
archived outside the workspace. Optional preparation scripts accept external
inputs. Existing Git history was preserved, so earlier commits can still contain
source media. The history was not rewritten or force-pushed.

Fonts retain their OFL licenses; icons and film credits retain their attribution.
Third-party names in the fictional 2035 scenario do not imply real partnerships
or endorsement. This repository contains the site, rather than the MVP engine.
