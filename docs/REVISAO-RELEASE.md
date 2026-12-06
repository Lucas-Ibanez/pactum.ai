# Revisão de release — 05/12/2026

Registro histórico da limpeza de 05/12: tamanhos e resultados abaixo pertencem
àquela revisão. A atualização de domingo está documentada em
[bastidores/IMPLEMENTACAO.md](bastidores/IMPLEMENTACAO.md); o estado atual fica
em [PREPARACAO.md](PREPARACAO.md).

Preparação solicitada por Lucas para deploy da landing e avaliação pela Norte
Ventures. O conteúdo funcional, o MVP externo e a arquitetura agêntica foram
preservados. Não foi realizado deploy, push ou alteração em contas externas.

## Limpeza e organização

- Árvore ativa passou de aproximadamente **516,54 MB para 148,98 MB**: redução
  de **367,56 MB**. Medida sobre arquivos da entrega, sem `.git`, dependências,
  build, relatórios e capturas. O tamanho do clone ainda inclui o histórico.
- Originais de `VideosLP`, masters do filme e reportagem, vídeos de referência,
  kit duplicado, poses não usadas, PNG/TTF duplicados, exemplos do kit e
  ferramentas temporárias foram arquivados fora do workspace. Nada foi apagado
  do histórico. O arquivo local é irmão do repositório, com sufixo
  `-arquivo-local-2026-12-05`; não é enviado no deploy.
  Os 66 arquivos removidos da árvore versionada tiveram os hashes Git
  comparados aos backups externos: nenhuma divergência.
- Mantidos: mídias web, fontes WOFF2 e OFL, créditos, anexos do estudo, memória
  financeira, artigo original, transcrições de apoio e quadros do DNA.
- Scripts opcionais recebem originais externos. A aplicação não precisa deles
  para instalar, testar ou construir. README e prompts agora descrevem o estado
  atual; mensagens temporárias sem uso foram removidas.
- `.agents`, `.codex`, ownership das seções e scripts de revisão preservados.
  O exemplo antigo de import estático e instruções de demo reservada foram
  corrigidos para o contrato atual de idioma e links.

## Segurança e publicação

- `npm audit`: **zero vulnerabilidades conhecidas** nas dependências do lockfile
  na data da revisão. Nenhuma dependência de runtime nova foi necessária.
- Scanner de release sem achados nos padrões de credenciais da árvore ativa;
  verificação adicional de 1.258.858 caracteres de patches textuais históricos
  não encontrou padrões de chaves privadas, AWS, GitHub ou OpenAI. Isso não
  comprova ausência de qualquer segredo nem varre conteúdos binários antigos.
- Inspeção dos 15 MP4 publicados: não foram encontradas chaves de localização
  nos metadados globais. WebP dos bastidores sem EXIF/XMP/comentários nas
  informações expostas pelo decodificador. O conteúdo pessoal visível continua
  sendo o diário público solicitado por Lucas.
- `dist`: **117 arquivos, aproximadamente 146,24 MB**, sem source maps, código
  interno, `.env`, originais ou ferramentas. Os anexos financeiros Markdown e
  Python são exceções deliberadas e não são executados pelo site.
- `vercel.json` validado contra a configuração oficial: Vite, `npm ci`, build
  estático, rewrites explícitos, cache de assets com hash e headers de segurança.
- CSP testada em modo de bloqueio, incluindo tentativas controladas de script
  inline/externo. Vídeos, fontes locais, importações dinâmicas e Motion funcionam.
- CI com ações fixadas por SHA, acesso de leitura e credenciais não persistidas.
  O pipeline inclui build, auditoria e testes reais de navegador.

## Verificação final

- Tipos, lint, **9 testes unitários** e build aprovados.
- Formatação e `git diff --check` sem erros.
- **120 cenários Playwright aprovados**, nas larguras 390/768/1280/1440, com
  navegação, idiomas, eventos do MVP, mídia, legendas, foco, falhas reais,
  acessibilidade e política de segurança. A suíte mede headers no preview,
  sem afirmar que simula toda a Vercel.
- Revisão visual EN/PT 1440/390 com e sem redução, além de amostras da reportagem
  e janela dos bastidores: sem erros de console/rede, imagens quebradas,
  overflow ou pendências impeditivas. Evidências locais ignoradas pelo Git em
  `design/capturas/release-final/`.
- Revisão técnica independente sem bloqueios. Referências documentais antigas
  apontadas na primeira rodada foram qualificadas como arquivos históricos.

## Limites e próximos passos externos

Importar a landing pela integração Git da Vercel; o upload CLI no Hobby tem
limite de 100 MB, inferior ao conjunto atual de mídias. Confirmar rotas, HTTPS,
headers, 404 de assets e Range/206 no primeiro deploy, conforme
[DEPLOY.md](DEPLOY.md). Definir acesso dos avaliadores na conta da plataforma.

O bundle principal continua com aviso de tamanho acima de 500 kB (cerca de
172 kB gzip); as páginas editoriais são carregadas sob demanda e os MP4 só
após interação. É uma ressalva de desempenho, sem falha de build.

Atualização de 06/12: o relato final foi integrado à trilha com mídia web,
miniatura, legendas e contexto EN/PT. Aprovação editorial/visual final de
Lucas, certificação, pentest, revisão do código do MVP e segurança da conta
Vercel não foram presumidos. Escopo detalhado em [SECURITY.md](../SECURITY.md).
