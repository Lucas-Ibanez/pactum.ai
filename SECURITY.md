# Segurança e escopo de avaliação

Este projeto é um frontend estático de um case fictício. Não recebe uploads,
não tem autenticação, banco, API própria, cookies de sessão ou processamento
de pagamentos. Não requer variáveis de ambiente. O MVP é outro projeto.

## Controles mantidos

- Dependências exatas e `npm ci`; `npm audit` verifica avisos conhecidos.
- CSP permite scripts, mídia, fontes e conexões somente da própria origem.
  HTML editorial é renderizado como elementos React; não é executado como HTML.
- Estilos inline são permitidos para Motion e gráficos. A política de scripts
  continua sem `unsafe-inline` ou `unsafe-eval`. Testes exercitam o bloqueio de
  código inline e de origem externa inesperada.
- `nosniff`, bloqueio de frames, política de referenciador, isolamento de opener
  e restrição de câmera, microfone, localização, pagamento e USB.
- Links em nova aba usam `noopener noreferrer`; o domínio do MVP é fixo.
- Apenas `dist/` é publicado. Source maps não são gerados; arquivos privados,
  ferramentas, caches e fontes de preparação não entram no build.
- CI com permissões de leitura, ações fixadas por SHA, credenciais de checkout
  não persistidas e limite de duração. Nenhum workflow executa código de PR com
  segredos de produção.
- `npm run audit:release` busca padrões de segredos na árvore de entrega e
  verifica arquivos distribuídos. Só imprime arquivo/categoria, nunca o valor.

## Dados e conteúdo público

Vídeos, fotos e relatos de Lucas em `public/bastidores` são conteúdo intencional
da página pública solicitada por ele. O passaporte aparece somente pela capa;
os arquivos originais e ferramentas foram arquivados fora da árvore ativa.
Legendas automáticas são identificadas. Depoimentos pessoais não são dados
de clientes; os dados do caso e da reportagem são fictícios/sintéticos.

Os anexos financeiros Markdown/Python são downloads públicos deliberados para
reproduzir as contas. O arquivo Python é texto estático, não um endpoint
executável. Licenças e créditos continuam no repositório e no build.

## Limites

Auditoria automática não prova ausência de segredos ou vulnerabilidades. Não
substitui revisão humana, monitoramento, pentest nem certificação. Não foram
auditados a infraestrutura interna da Vercel, o código do MVP externo, serviços
de terceiros ou configurações da conta. Avaliação de links editoriais não
revalida fatos ou projeções do estudo.

`noindex` e `robots.txt` evitam indexação por bots cooperantes; não são controle
de acesso. Para avaliação privada, configure Deployment Protection e o acesso
dos avaliadores na Vercel. HTTPS é fornecido pela plataforma e deve ser
confirmado depois do primeiro deploy.

A limpeza não reescreve o histórico Git. Arquivos removidos da árvore atual
podem permanecer em commits antigos e em clones remotos. Se alguma credencial
for identificada no futuro, revogue-a na origem antes de tratar o histórico.

Para relatar um problema, use o canal privado combinado com o responsável pelo
case. Não publique credenciais, conteúdo pessoal ou detalhes de falhas em issues
públicas. Nenhum endereço de contato foi inventado para este projeto.
