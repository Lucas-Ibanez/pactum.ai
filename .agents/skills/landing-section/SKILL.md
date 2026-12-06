---
name: landing-section
description: Procedimento para construir ou alterar UMA seção da landing da Pactum em src/landing/secoes/. Use quando a tarefa citar uma seção (hero, problema, como-funciona, limites, para-quem, preco, por-que-2035, noticia, fechamento). Não use para a demo.
---

# Construir uma seção da landing

## Antes de escrever código

1. Leia a entrada da seção em `design/DNA.md` (seção 9) e as regras gerais (seções 3 a 8).
2. Leia o bloco correspondente em `src/textos/landing.pt-BR.ts`. Todo texto vem dali.
3. Veja os primitivos disponíveis em `src/landing/ui/` e use-os. Não recrie botão, container ou animação.

## Estrutura obrigatória

```tsx
import { useTextos } from "@/idioma/Idioma";
export default function Problema() {
  const t = useTextos().problema;
  return (
    <Secao id="problema" data-secao="problema" aria-labelledby="problema-titulo" tom="claro">
      <Container>
        <h2 id="problema-titulo">{t.titulo}</h2>
        {/* ... */}
      </Container>
    </Secao>
  );
}
```

- Um `h1` só, no Hero. Demais seções começam em `h2`.
- `data-secao` igual ao id: o script de captura depende disso.
- Larguras a conferir: 390, 768, 1280, 1440. Sem rolagem horizontal.
- Botões que navegam são `<a>` (via `Botao` com `href`), não `<button>`.
- Links do MVP vêm dos catálogos EN/PT, com destinos centralizados em `src/app/destinos.ts`; abrem nova aba. Etapas exigem `?v=2.0&evento=...`. Não usar `/demo` em novos CTAs.

## Proibido

- Texto escrito direto no JSX (exceto atributos técnicos).
- Logos de clientes, depoimentos, avaliações, contadores de "empresas atendidas", números de tração.
- Imagens de banco, ilustrações geradas com pessoas, ícones decorativos sem função.
- Copiar elementos identificáveis das referências (ilustrações, marcas, textos).
- Editar arquivos fora de `src/landing/secoes/<Nome>.tsx`.

## Visual de produto

As composições de "produto" usam: (a) capturas reais da demo em `public/landing/capturas/`, dentro de `MolduraProduto`; ou (b) cartões de estado montados em HTML com dados do cenário (vêm de `textos.hero.cartoes`). Nunca invente telas de funcionalidades que a demo não tem.

## Checklist de pronto

- [ ] `npx tsc --noEmit` e `npx oxlint` limpos.
- [ ] Movimento só via primitivos de `$motion-system`.
- [ ] Com `prefers-reduced-motion: reduce`, tudo visível de imediato.
- [ ] Foco visível em todo elemento interativo.
- [ ] Relatório ao orquestrador: o que foi feito, o que ficou de fora, o que falta nos primitivos.
