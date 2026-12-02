---
name: motion-system
description: Sistema de movimento da landing Pactum (primitivos Revelar, Escalonar, Flutuar; durações; easing; redução de movimento). Use sempre que uma tarefa envolver animação, transição, hover ou efeito de rolagem.
---

# Movimento

Biblioteca: `motion` (import de `motion/react`), versão fixada no `package.json`. A página inteira fica dentro de `<MotionConfig reducedMotion="user">`.

## Tokens

| Token | Valor | Uso |
|---|---|---|
| `rapida` | 150 ms | hover, foco, pressionar |
| `base` | 250 ms | menus, abas, troca de estado |
| `entrada` | 600 ms | revelar ao rolar |
| `cena` | 900 ms | composição do hero na abertura |
| `ease-saida` | `cubic-bezier(0.22, 1, 0.36, 1)` | padrão |
| `escalonamento` | 70 ms | intervalo entre filhos |
| `deslocamento` | 16 px | distância de entrada |

## Primitivos (em `src/landing/ui/`, mantidos pelo orquestrador)

- `Revelar` — opacity 0→1 + translateY 16→0 ao entrar na viewport (`whileInView`, `viewport={{ once: true, amount: 0.3 }}`).
- `Escalonar` — aplica `Revelar` aos filhos com intervalo de 70 ms.
- `Flutuar` — oscilação vertical de até 6 px em ciclo de 6 s, para cartões de estado do hero.
- `Paralaxe` — deslocamento de até 24 px ligado à rolagem (`useScroll` + `useTransform`), só no hero.
- `BrilhoFundo` — gradiente radial de íris que se move devagar (≥ 12 s por ciclo); estático com redução de movimento.

## Regras

1. Animar apenas `transform` e `opacity`. Nunca `width`, `height`, `top`, `filter` pesado em elementos grandes.
2. Sem scroll-jacking, sem seções presas (`pin`) longas, sem rolagem suave sequestrada. Biblioteca de rolagem suave só se o DNA aprovado exigir e desligada com redução de movimento.
3. Movimento serve à leitura: revelar em ordem de importância, nunca esconder conteúdo atrás de interação.
4. Com redução de movimento: nenhuma entrada, nenhuma flutuação, nenhum paralaxe; conteúdo aparece no estado final.
5. Hover: elevação de 2 px e sombra levemente maior em cartões clicáveis; botões mudam de tom em 150 ms.
6. Números (preço, mercado) podem contar até o valor em 900 ms uma única vez; o valor final está no DOM desde o início para leitores de tela.
7. Nada pisca, nada repete em loop chamativo. No máximo um elemento em movimento contínuo por tela.
