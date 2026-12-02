---
name: visual-review
description: Captura a landing em desktop e celular, com e sem redução de movimento, e compara com design/DNA.md e as referências. Use antes de declarar uma seção ou a página pronta, ou quando pedirem revisão visual.
---

# Revisão visual

## 1. Capturar

Com `npx vite build && npx vite preview` rodando:

```bash
node .agents/skills/visual-review/scripts/capturar.mjs http://localhost:4173/
```

Gera em `design/capturas/<data-hora>/`: página inteira e cada `[data-secao]`, em `desktop` (1440×900) e `mobile` (390×844), nos modos `movimento` e `reduzido`.

## 2. Comparar

Para cada seção, abra a captura e, ao lado, a referência indicada no DNA (seção 9). Avalie nesta ordem:

1. **Hierarquia:** o que o olho vê primeiro é o que o DNA define como principal?
2. **Ritmo e respiro:** espaçamento vertical entre seções, largura do container, alinhamento à grade.
3. **Composição:** proporção texto/visual, posição do visual de produto, densidade.
4. **Superfícies:** cantos, bordas, sombras, brilho, contraste entre seções claras e escuras.
5. **Tipografia:** escala e pesos de `$pactum-brand`; linhas longas demais (> 72 caracteres no corpo).
6. **Marca:** cor fora da paleta, íris indicando cumprimento, verde, caixa alta indevida.
7. **Celular:** ordem de leitura, alvos de toque ≥ 44 px, nada cortado.
8. **Reduzido:** tudo visível e legível sem animação.

## 3. Relatar

No máximo 10 itens, do mais grave ao menos grave:

| # | Seção | Problema | Gravidade (alta/média/baixa) | Evidência (arquivo) | Correção sugerida |
|---|---|---|---|---|---|

Não proponha mudanças de texto; aponte apenas se o texto não cabe ou quebra mal.
