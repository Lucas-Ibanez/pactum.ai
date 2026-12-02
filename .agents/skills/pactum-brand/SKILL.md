---
name: pactum-brand
description: Identidade visual e verbal da Pactum (cores, tipografia, logo, tom, regras de estado). Use em QUALQUER trabalho visual ou de texto da landing ou da demo. Não use para lógica do motor de domínio.
---

# Pactum — identidade

**Nome:** Pactum · **Slogan:** Compromissos em operação. · **Assinatura:** Clareza para acompanhar. Evidência para agir.
Preserve a redação exata das frases. Estilo: Minimalismo Técnico (Swiss Tech) + Futurismo Sóbrio.

## Tokens (declarar em CSS como variáveis do Tailwind 4 `@theme`)

| Token | Valor | Uso |
|---|---|---|
| `--color-fundo` | `#F6F5FA` | fundo das seções claras |
| `--color-superficie` | `#FFFFFF` | cartões, molduras |
| `--color-texto` | `#221F33` | títulos e corpo |
| `--color-texto-2` | `#635E73` | descrições, metadados |
| `--color-iris` | `#5B46B2` | marca, botão principal, links, seleção |
| `--color-lilas` | `#B8A6FF` | destaques pequenos sobre fundo escuro |
| `--color-grafite` | `#171522` | seções escuras (hero, fechamento), faixa de bastidores |
| `--color-divisoria` | `#D6D1E2` | linhas finas decorativas |

Seções escuras: fundo grafite, texto branco, destaques lilás, brilho radial de íris com opacidade ≤ 0,35. Nada de outras matizes.

## Tipografia

IBM Plex Sans (variável, auto-hospedada) para tudo; IBM Plex Mono só para IDs e referências (`UM-01`, `D07`, `E06`).

| Uso | Desktop | Celular | Peso |
|---|---|---|---|
| Chamada do hero | 56/64 | 36/44 | 500 |
| H2 de seção | 32/40 | 28/36 | 600 |
| H3 de cartão | 18/26 | 18/26 | 500 |
| Corpo | 16/24 (lead 18/28) | 16/24 | 400 |
| Botões e rótulos | 14/20 | 14/20 | 500 |
| Metadados | 12/18 | 12/18 | 400 |

Títulos alinhados à esquerda (o hero pode centralizar se o DNA pedir), caixa de frase, caixa alta só em siglas e etiquetas curtas. `tabular-nums` em números comparáveis.

## Forma

Grade de 8 px. Cantos discretos: 8 px em botões e selos, 12 px em cartões, até 16 px em molduras grandes de produto. Linhas de 1 px em `--color-divisoria`. Sombras suaves e baixas; nunca sombras coloridas fortes.

## Logo

Arquivos em `public/marca/`. Íris sobre claro, lilás sobre grafite, monocromático quando necessário. Não distorcer, não aplicar gradiente, não recriar em código.

## Regras invioláveis

1. Íris **nunca** indica cumprimento de obrigação. Estados usam cor semântica + rótulo + ícone.
2. Verde não é usado para "ok" na água.
3. Botão principal: fundo íris, texto branco. Sobre lilás claro, texto escuro.
4. Contraste AA em todo par texto/fundo.
5. Tom: direto, factual, sem hipérbole ("revolucionário", "garante"). A Pactum prepara evidência e encaminhamentos; não multa, não decide dano, não fecha vendas, não recebe o benefício.
6. Faixa de ficção sempre visível: "Empresa fictícia · Case Norte Compass 2026 · Lucas Ibanez".
