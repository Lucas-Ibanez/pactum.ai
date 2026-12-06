# Deploy na Vercel

## Configuração pronta no repositório

Importe o repositório no projeto da **landing**, na raiz. O MVP já usa outro
projeto e seu domínio não deve ser substituído.

| Configuração       | Valor             |
| ------------------ | ----------------- |
| Framework          | Vite              |
| Node               | 24.x              |
| Instalação         | `npm ci`          |
| Build              | `npm run build`   |
| Saída              | `dist`            |
| Variáveis/segredos | Nenhum necessário |

`vercel.json` tem rewrites explícitos de `/business-model`, `/2035`, `/bastidores`
e `/demo` para `index.html`, preservando queries. Não usar rewrite global que
transforme um MP4/JS inexistente em HTML 200. Recursos ausentes e caminhos não
declarados recebem o 404 da plataforma. O fallback React continua útil na
navegação interna e no servidor de desenvolvimento.

Headers definem CSP, isolamento e bloqueio de frames. `/assets/` tem cache
imutável porque o Vite gera nomes com hash; mídias públicas mantêm cache padrão
para permitir correção no mesmo caminho. `.vercelignore` exclui ferramentas,
docs e testes do upload por CLI; o output publicado é somente `dist` também na
integração Git. Não substituir o output por `.` ou `public`.

Prefira a integração Git para o primeiro deploy. A saída atual tem cerca de
161 MB, majoritariamente vídeos carregados somente após interação. O limite
de upload de fontes **pela CLI** no Hobby é 100 MB; portanto, esse caminho
exigiria reduzir/externalizar as mídias ou usar um plano que comporte o upload.
Essa restrição específica é documentada para a CLI, não para a importação Git.
Confira os [limites do plano](https://vercel.com/docs/limits#static-file-uploads)
antes de escolher o fluxo. Não há necessidade de contratar serviços adicionais
para executar o site localmente.

## Verificação local

```sh
npm ci
npx playwright install chromium
npm run release:check
npm run test:e2e
```

O preview usa os mesmos headers para testar a CSP antes de publicar. Isso não
simula toda a infraestrutura da Vercel. O schema oficial de `vercel.json` foi
consultado e a configuração local validada durante a preparação.

## Depois de publicar

1. Abrir diretamente as cinco rotas e atualizar o navegador; testar queries e
   `#negocio-memoria`. Confirmar HTTPS e os headers na resposta real.
2. Verificar que `/assets/inexistente.js` e `/bastidores/inexistente.mp4`
   retornam 404, e que um trecho de vídeo responde com suporte a Range/206.
3. Testar um CTA do MVP: nova aba em `https://pactum-three.vercel.app/`.
   Etapas usam `?v=2.0&evento=E00`/E01/E05/E14; custos usam
   `?v=2.0&tela=conta`. A primeira visita apresenta preferências antes da etapa.
4. Testar idiomas, legendas, controles de vídeo e leitura móvel. A nova aba
   inicia em EN; a landing original mantém idioma e posição.
5. Escolher acesso público ou Deployment Protection e conceder acesso aos
   avaliadores. Com CSP estrita, scripts opcionais do Vercel Toolbar/analytics
   não são liberados; desative-os em vez de alargar a política sem revisão.

Nenhum deploy, domínio ou permissão de conta foi alterado nesta preparação.
Indexação continua desabilitada por se tratar de case fictício de avaliação;
não se confunde com proteção de acesso. Um domínio canônico só deve ser
adicionado quando a URL pública da landing estiver definida.

Referências oficiais: [configuração](https://vercel.com/docs/project-configuration/vercel-json),
[CSP](https://vercel.com/docs/cdn-security/security-headers),
[exclusões](https://vercel.com/docs/deployments/vercel-ignore).
