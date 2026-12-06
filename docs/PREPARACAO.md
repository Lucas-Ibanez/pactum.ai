# Estado atual — 05/12/2026

Aplicação estática preparada para avaliação e deploy na Vercel. O MVP permanece
externo em `https://pactum-three.vercel.app/`; o site não exige segredos ou APIs.

## Implementado

- Landing de nove seções, estudo completo, reportagem fictícia e bastidores EN/PT.
- Todos os acessos ao MVP abrem nova aba. Etapas E00/E01/E05/E14 usam `v=2.0`;
  custos usam `?v=2.0&tela=conta`. Contrato em `src/app/destinos.ts`.
- Fontes da seção 06 abrem `/business-model#negocio-memoria`.
- Behind the case, logo e retornos autorizados mantêm a mesma guia e idioma.
- Cenas conceituais respeitam redução de movimento e suspensão fora da tela.
- Rewrites, headers e exclusões de upload em `vercel.json` e `.vercelignore`.
- Arquitetura agêntica preservada e instruções antigas de integração atualizadas.
- Originais e ferramentas temporárias arquivados fora do workspace; dados
  publicados, licenças, créditos, estudos e testes preservados.

## Validação

`npm run release:check`, `npm run test:e2e` e revisão visual constituem a base
de liberação. O preview local aplica a mesma política de headers da Vercel.
O relatório da limpeza e seus limites estão em [REVISAO-RELEASE.md](REVISAO-RELEASE.md).

## Fora do alcance local

- O registro final de 06/12 depende de gravação de Lucas.
- Publicar o projeto, definir domínio e permitir acesso aos avaliadores nas
  configurações da conta Vercel. Ver [DEPLOY.md](DEPLOY.md).
- Aprovação editorial e visual final de Lucas. Não foi presumida nesta limpeza.
- O histórico Git mantém as mídias já versionadas; limpeza da árvore ativa não
  apaga objetos antigos nem altera versões remotas.
- A auditoria local não equivale a certificação, pentest ou garantia de ausência
  de vulnerabilidades futuras. Critérios e limites em [SECURITY.md](../SECURITY.md).
