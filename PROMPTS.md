# Próximas etapas de construção

A primeira versão da landing já existe, com nove seções. Não repetir instalação,
scaffolding ou reimplementação integral sem necessidade.
Consultar README.md e docs/PREPARACAO.md para o estado real.

## 1. Revisar a proposta visual

```text
Leia design/DNA.md e os quadros em design/referencias/quadros/.
Mostre as decisões propostas para o hero e a alternância claro/escuro.
Ajuste o DNA conforme minhas orientações; só registre aprovação quando eu aprovar.
```

## 2. Refinar as seções após revisão

```text
Leia AGENTS.md, o DNA aprovado e as skills pactum-brand, landing-section e motion-system.
Refine as seções indicadas na revisão, preservando a ordem atual.
Use a copy existente sem reescrevê-la.
Use os primitivos de src/landing/ui; reporte qualquer lacuna antes de inventar conteúdo.
Integre em PaginaLanding e complete o menu somente com âncoras existentes.
Se delegar, uma seção por section_builder, no máximo quatro simultâneos.
Valide com npm run check e npm run test:e2e.
```

## 3. Integrar materiais quando recebidos

```text
Integre a demo real em /demo preservando ?evento e os testes do motor.
Substitua as reservas de /2035 e /bastidores pelos materiais editoriais fornecidos.
Use fontes verificadas e diferencie fato de hipótese. Não invente o conteúdo ausente.
```

## 4. Revisar o resultado

```text
Execute npm run check e npm run test:e2e. Use a skill visual-review e as
capturas 1440/390 com e sem redução de movimento. Verifique também 768 e 1280.
Revise foco, alvos, fontes locais, imagens, ausência de overflow e links de eventos.
Corrija problemas altos e médios, com no máximo duas rodadas. Relate pendências reais.
```

## 5. Preparar publicação

```text
Com o conteúdo aprovado e a hospedagem definida, revise metadados e SEO,
pré-renderização, política de indexação e fallback das rotas no host.
Confirme que /demo abre no evento esperado e que toda fonte e vídeo existem.
Prepare um resultado revisável antes de qualquer deploy.
```
