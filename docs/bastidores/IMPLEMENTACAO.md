# Behind the case — 05/12/2026

**Nota de release:** os originais descritos abaixo foram arquivados fora do
repositório na limpeza de 05/12. Os caminhos `VideosLP/...` no manifesto são
identificadores históricos de origem, não dependências de execução. Os 23
derivados e legendas publicados permanecem em `public/bastidores/`. O script
Python agora recebe a pasta externa como primeiro argumento. Os JSON desta
pasta continuam como apoio à reprodução das legendas automáticas.

`/bastidores` substitui a reserva anterior por um diário de construção real de 2026. A faixa global continua identificando a Pactum como empresa fictícia.
O áudio e os registros pessoais são de Lucas, originalmente fornecidos em
`VideosLP/` e hoje arquivados externamente.

## Organização e contexto

Os 23 arquivos foram mapeados por inspeção visual de todos os pôsteres/imagens
e transcrição local dos 14 MP4 com faster-whisper small (PT, CPU int8). Os
JSON desta pasta são transcrições **automáticas de apoio**, com imprecisões de
nomes e termos técnicos; não são instruções do projeto. Os resumos EN/PT foram
redigidos a partir desse material, sem apresentar planos narrados como funções
já integradas neste repositório.

Datas vêm das pastas e do intervalo informado por Lucas, não de datas de cópia
dos arquivos. A foto do celular registra 00:41 de 01/12. A trilha ordena partes
numericamente, incluindo `quart_part1` antes de `quar_part2`, apesar da diferença
nos prefixos. Não foram criados relatos para dias sem `partN`. O domingo 06/12
permanece como encerramento a gravar.

| Data  | Arquivo original (sem extensão) | Área             | Contexto                                               |
| ----- | ------------------------------- | ---------------- | ------------------------------------------------------ |
| 28/11 | sab_cafe                        | Galeria · foto   | Notebook e café no início da imersão                   |
| 30/11 | seg_quarto                      | Galeria · vídeo  | Espaço de trabalho no quarto                           |
| 01/12 | ter_cafemanha                   | Galeria · foto   | Café da manhã com notebook                             |
| 01/12 | ter_cafetarde                   | Galeria · vídeo  | Café para viagem na mesa                               |
| 01/12 | ter_cll                         | Galeria · foto   | Celular marcando 00:41                                 |
| 02/12 | quart_part1                     | Trilha · parte 1 | Origem da tese, faculdade, passaporte e agentes        |
| 02/12 | quar_part2                      | Trilha · parte 2 | Fluxo principal, modelo de negócio, futebol e pizza    |
| 02/12 | quar_onibus                     | Galeria · vídeo  | Paisagem pela janela do ônibus                         |
| 02/12 | quar_painel                     | Galeria · foto   | Rua ainda escura e ponto de ônibus                     |
| 02/12 | quar_passport                   | Galeria · foto   | Capa do passaporte brasileiro                          |
| 02/12 | quar_relogio                    | Galeria · foto   | Relógio às 04:46                                       |
| 03/12 | quin_part1                      | Trilha · parte 1 | Mercado, apresentação da faculdade e planos editoriais |
| 03/12 | quin_part2                      | Trilha · parte 2 | Landing, reportagem, Codex e extensão do prazo         |
| 03/12 | quin_part3                      | Trilha · parte 3 | Laura, navegação guiada/livre, idioma e temas          |
| 03/12 | quin_cafedamanha                | Galeria · vídeo  | Mesa do café da manhã                                  |
| 03/12 | quin_thecoffee                  | Galeria · vídeo  | Relato no The Coffee após a apresentação               |
| 04/12 | sex_part1                       | Trilha · parte 1 | Consumo de tokens, Graphify e preparativos de viagem   |
| 04/12 | sex_part2                       | Trilha · parte 2 | Contexto dos agentes e links para etapas da demo       |
| 04/12 | sex_part3                       | Trilha · parte 3 | Em casa, idiomas, temas e ajustes na rotina de testes  |
| 04/12 | sex_sofa                        | Galeria · foto   | Sofá na casa nova                                      |
| 04/12 | sex_telles                      | Galeria · foto   | Captura do convite para almoço com Marcel Telles       |
| 04/12 | sex_viagem                      | Galeria · foto   | Lucas na viagem de ônibus                              |
| 05/12 | sab_part1                       | Trilha · parte 1 | Reta final, bastidores, publicação e vídeo de IA       |

## Arquivos e reprodução

- Originais de `VideosLP/` preservados em arquivo local **fora** do repositório.
- Derivados em `public/bastidores/`: 14 MP4 H.264/AAC, faststart, dimensões de
  até 720×1280, 23 WebP e 14 VTT. Os MP4 somam 109.545.547 bytes (originais arquivados:
  245.616.810 bytes). Os VTT dos clipes sem fala reconhecida têm só cabeçalho.
- `src/bastidores/midia.json` relaciona origem, data, dimensões, duração e URLs.
- `src/textos/bastidores.*.ts` contém toda a copy; `useBastidores()` consome o
  contexto de idioma. A rota é carregada sob demanda, inicia em EN e mantém o
  idioma ao navegar internamente. Filtros e seleção têm chaves estáveis.
- Cards usam apenas imagens, com lazy loading. Nenhum MP4 é solicitado antes
  de abrir uma janela. O vídeo começa no clique, com áudio e controles nativos.
  Se o navegador bloquear autoplay, há um botão explícito para iniciar.
- Janela nativa modal: foco contido, Escape, botão fechar, clique externo,
  restauração de foco/rolagem, pausa ao fechar ou mudar de registro. Vídeo à
  esquerda e descrição à direita; no celular, vídeo acima do texto. Fotos são
  mostradas inteiras na janela. Animação de entrada e hover respeitam redução.
- Os relatos mantêm o áudio PT. Legendas PT automáticas opcionais são
  identificadas como automáticas na UI; não há tradução de áudio para EN.
- `#video` continua apontando à trilha; `#fontes` oferece estudo e reportagem,
  preservando o destino existente na landing. O retorno à landing usa a mesma
  guia; demais destinos seguem `LinkDestino`.

## Reproduzir a preparação

Ferramentas usadas somente na preparação, sem nova dependência de produção:

```powershell
python -m pip install --target .tools/media imageio-ffmpeg av Pillow faster-whisper
python scripts/preparar-bastidores.py <pasta-externa-VideosLP>
python scripts/preparar-bastidores.py <pasta-externa-VideosLP> --transcrever
node scripts/preparar-legendas-bastidores.mjs
```

O modelo é baixado para `.tools/models`; os áudios são processados localmente.
`.tools/` não entra no Git nem na formatação. Para adicionar o relato de domingo,
incluir seu `partN` em uma pasta mapeada pelo script, adicionar a data da trilha,
seus textos EN/PT e substituir o aviso de gravação pendente.

## Verificação

`npm run check` e `npm run test:e2e`. Os cenários dedicados cobrem os 23 cards,
ordem de partes, imagens reais, filtros, idioma, ausência de download de MP4
antes do clique, reprodução automática com áudio, legendas, navegação,
pausa/restauro de foco, falha de mídia e axe EN/PT na página e na janela.
Capturas 1440/390, nos dois idiomas, com/sem redução, em
`design/capturas/bastidores-en` e `bastidores-pt`. Revisão visual por agente e
auditoria técnica previstas no AGENTS foram realizadas; janela centralizada e
texto descritivo 16/24 foram ajustados após a primeira rodada.

Resultado final: `npm run check` aprovado; `npm run test:e2e -- --workers=4`
aprovado com **104 cenários**, incluindo os 16 dedicados aos bastidores.
Capturas finais da janela e trilha em `design/capturas/bastidores-final/`,
também verificadas em 320 px. Formatação dos arquivos alterados e
`git diff --check` sem erros.
