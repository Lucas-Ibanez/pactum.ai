# Manutenção com agentes

Use [AGENTS.md](AGENTS.md) como contrato do projeto. A aplicação já existe;
não repetir scaffolding ou reconstruir o motor externo do MVP.

## Alterar uma seção

```text
Leia AGENTS.md, design/DNA.md e as skills pactum-brand, landing-section e
motion-system. Altere somente a seção solicitada e preserve a copy EN/PT.
Se delegar, uma seção por section_builder, no máximo quatro em paralelo.
O orquestrador integra primitivos e catálogos. Ao final, chame visual_reviewer
e qa_guardian em paralelo. No máximo duas rodadas de correção.
```

## Revisar uma entrega

```text
Execute npm run release:check e npm run test:e2e. Inspecione desktop e celular,
EN/PT, com e sem redução de movimento. Verifique acessibilidade, navegação,
fontes locais, links do MVP e ausência de recursos privados no build.
Relate evidências e limites reais, sem tratar o resultado como certificação.
```

## Atualizar conteúdo ou mídia

```text
Textos vêm dos catálogos tipados em src/textos. Fontes financeiras, anexos e
ficção editorial mantêm sua distinção. Novas mídias entram como derivados
otimizados em public/. Originais ficam fora do repositório; consulte os scripts
de preparação e a documentação de proveniência. Preserve créditos e licenças.
```

## Preparar publicação

```text
Siga docs/DEPLOY.md e SECURITY.md. Faça as verificações locais e deixe o diff
revisável antes de publicar. Não invente domínio, credencial ou aprovação.
Não inclua ferramentas temporárias, capturas e arquivos .env nos commits.
```
