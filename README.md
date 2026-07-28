# contextdev

CLI que gera documentos de contexto de IA (contexto do Marvin — regras da linguagem e
catálogo de actions — e Spec-Driven Development) dentro de um projeto. Agnóstico de
ferramenta: funciona com Claude Code, Cursor, Copilot ou qualquer agente que leia arquivos
markdown do repositório. Os dois módulos são independentes: dá para usar só o pacote de
spec-driven num projeto que não tem nada a ver com Marvin.

Requer Node 18 ou superior.

## Uso rápido (sem publicar no npm)

Enquanto o projeto vive só no GitHub (ainda não publicado no npm), rode direto do repositório:

```bash
npx github:icaroccaetano/contextdev init
```

Depois de publicado no npm, o comando vira simplesmente:

```bash
npx contextdev init
```

Sem flags, o CLI pergunta o que incluir:

```
? Como o agente deve se comunicar? › Terse — direto, curto, sem justificativa não pedida
? Incluir contexto do Marvin (regras da linguagem + catálogo de Actions)? › sim
? Incluir pacote de Spec-Driven Development (comportamento + template de spec)? › não
? Para quais formatos gerar? (espaço para marcar, enter para confirmar)
  ◉ AGENTS.md (padrão agnóstico)
  ◯ CLAUDE.md (Claude Code)
  ◯ .cursor/rules/ (Cursor)
  ◯ .github/copilot-instructions.md (Copilot)
```

Uma diferença entre as duas rotas: no modo interativo o pacote de spec-driven vem
**desmarcado** por padrão; com `--yes` ele vem **ligado**, porque `--yes` significa "tudo".

## Modo não-interativo (flags)

```bash
# tudo, formato AGENTS.md (padrão)
npx contextdev init --yes

# escolhendo módulos e formatos manualmente
npx contextdev init --marvin-context --no-sdd --communication terse --format claude,cursor

# sobrescrever arquivos já existentes
npx contextdev init --marvin-context --sdd --communication advisory --format agents --force
```

### Flags disponíveis

| Flag | Descrição |
|---|---|
| `--marvin-context` / `--no-marvin-context` | Inclui/exclui o contexto do Marvin: regras da linguagem + catálogo de Actions |
| `--sdd` / `--no-sdd` | Inclui/exclui pacote de Spec-Driven Development |
| `--communication <estilo>` | `terse`, `pedagogical` ou `advisory` (padrão `terse`). Omitir só escolhe por você — o arquivo de entrada sempre sai com um estilo |
| `--format <lista>` | `agents`, `claude`, `cursor`, `copilot` — separados por vírgula ou repetindo a flag |
| `--yes` | Usa os padrões sem perguntar nada. Flags explícitas passadas junto continuam valendo: `--yes --no-sdd` não gera o pacote de spec-driven |
| `--force` | Sobrescreve arquivos já existentes |
| `--dir <path>` | Diretório onde gerar (padrão: diretório atual) |

`npx contextdev --help` lista os comandos e `npx contextdev --version` mostra a versão.

## O que é gerado

```
seu-projeto/
├── AGENTS.md                          # (ou CLAUDE.md / .cursor/rules/contextdev.mdc / etc)
└── .ai-context/
    ├── marvin-language.md             # --marvin-context
    ├── marvin-actions-index.md        # --marvin-context
    ├── actions/                       # --marvin-context — 43 arquivos, um por módulo
    │   ├── chrome_actions.md
    │   ├── excel_actions.md
    │   └── ...
    └── spec-driven/                   # --sdd
        ├── behavior.md
        └── specs/
            └── 00-template.md         # contrato de formato; as specs reais começam em 01
```

Só sai o que os módulos escolhidos pedem: com `--no-marvin-context` não existe `actions/`, e
com `--no-sdd` não existe `spec-driven/`. Um arquivo de entrada é gerado por formato passado
em `--format`, todos com o mesmo conteúdo.

Os arquivos em `.ai-context/` são a fonte da verdade; o arquivo de entrada (`AGENTS.md` etc.)
apenas referencia esses arquivos, então editar o conteúdo é sempre no `.ai-context/`.

## Idioma dos arquivos gerados

O conteúdo sai todo em inglês, de propósito: modelos seguem instrução em inglês de forma mais
confiável. Isso não muda o idioma da conversa — os arquivos trazem uma regra explícita mandando
o agente responder em português (pt-BR), comentários de código incluídos.

## Estilos de comunicação

Todo arquivo de entrada sai com exatamente uma seção `## Communication style` — o agente
sempre vai se comunicar de algum jeito, e não escolher significa aceitar o padrão do modelo.

| Estilo | Como o agente responde |
|---|---|
| `terse` | Direto e curto. Confirma o que leu, lista os arquivos, espera aprovação. |
| `pedagogical` | Explica o porquê de cada decisão, o papel de cada arquivo no plano, e na dúvida apresenta as opções com trade-offs. |
| `advisory` | Opina: recomenda um caminho, sinaliza risco e dívida técnica sem ser perguntado, e já traz a mudança redigida para aprovar ou rejeitar. |

## Depois de gerar

O conteúdo gerado é neutro de linguagem de propósito. Preencha, no arquivo de entrada, a
seção `## About this project` com a linguagem e a stack do projeto — é de lá que o agente
descobre em que linguagem está escrevendo. Com `--sdd`, preencha também a seção
`Project rules` do `.ai-context/spec-driven/behavior.md`. O CLI lembra disso no fim da
execução.

## Editando o conteúdo dos templates

O conteúdo real (regras do Marvin, actions, etc.) fica em `templates/` dentro deste repositório
— edite lá antes de publicar/rodar para refletir a documentação real do seu Marvin.

## Publicar no npm (quando quiser)

```bash
npm login
npm publish
```

A partir daí `npx contextdev init` funciona sem precisar do prefixo `github:`.
