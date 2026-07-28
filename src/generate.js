import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = path.join(__dirname, "..", "templates");

/**
 * O que cada módulo copia para o `.ai-context/` do projeto.
 *
 * `files`: pares [origem em templates/, destino relativo a .ai-context/].
 * `dirs`:  pares [origem em templates/, destino relativo a .ai-context/], copiados
 *          recursivamente. É assim que o catálogo de actions leva ~40 arquivos sem
 *          precisar listar um por um aqui.
 *
 * Arquivos começando com `_` são de uso interno do template (documentação de formato
 * para quem escreve os docs) e nunca são copiados para o projeto do usuário.
 */
const MODULE_FILES = {
  marvinContext: {
    files: [
      ["ai-context/marvin-language.md", "marvin-language.md"],
      ["ai-context/marvin-actions-index.md", "marvin-actions-index.md"],
    ],
    dirs: [["ai-context/actions", "actions"]],
  },
  sdd: {
    files: [
      ["spec-driven/behavior.md", "spec-driven/behavior.md"],
      // O template é a spec 00 e mora junto das outras: a numeração das specs reais começa
      // em 01, e o contrato de formato fica ao lado do que ele governa.
      ["spec-driven/specs/00-template.md", "spec-driven/specs/00-template.md"],
    ],
  },
};

async function writeIfAllowed(filePath, content, force, written, skipped) {
  const exists = existsSync(filePath);
  if (exists && !force) {
    skipped.push(path.relative(process.cwd(), filePath));
    return;
  }
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, content, "utf-8");
  written.push(path.relative(process.cwd(), filePath));
}

/**
 * Copia um diretório de templates inteiro (recursivo).
 *
 * Devolve só a contagem — com ~40 arquivos, listar caminho por caminho no terminal
 * seria spam, então o chamador imprime uma linha resumida.
 */
async function copyDir(srcDir, destDir, force) {
  const result = { written: 0, skipped: 0 };

  // O diretório pode ainda não existir (catálogo não preenchido). Não é erro.
  if (!existsSync(srcDir)) return result;

  const entries = await readdir(srcDir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.name.startsWith("_")) continue;

    const src = path.join(srcDir, entry.name);
    const dest = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      const nested = await copyDir(src, dest, force);
      result.written += nested.written;
      result.skipped += nested.skipped;
      continue;
    }

    if (existsSync(dest) && !force) {
      result.skipped += 1;
      continue;
    }

    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, await readFile(src, "utf-8"), "utf-8");
    result.written += 1;
  }

  return result;
}

/** Copia os `files` e `dirs` de um módulo. */
async function copyModule(moduleName, aiContextDir, force, written, skipped, groups) {
  const spec = MODULE_FILES[moduleName];

  for (const [src, dest] of spec.files ?? []) {
    const content = await readFile(path.join(TEMPLATES_DIR, src), "utf-8");
    await writeIfAllowed(path.join(aiContextDir, dest), content, force, written, skipped);
  }

  for (const [src, dest] of spec.dirs ?? []) {
    const destDir = path.join(aiContextDir, dest);
    const counts = await copyDir(path.join(TEMPLATES_DIR, src), destDir, force);
    if (counts.written || counts.skipped) {
      groups.push({
        label: path.relative(process.cwd(), destDir) + path.sep,
        ...counts,
      });
    }
  }
}

/**
 * Gera:
 * - Os arquivos-fonte modulares em .ai-context/ (sempre, é a "fonte da verdade")
 * - Um arquivo de entrada por formato escolhido (AGENTS.md, CLAUDE.md, etc.)
 *   que referencia os arquivos modulares.
 */
export async function generateFiles({ targetDir, modules, communication, formats, force }) {
  const written = [];
  const skipped = [];
  const groups = [];

  // 1. Copia os módulos individuais para .ai-context/ no projeto do usuário
  const aiContextDir = path.join(targetDir, ".ai-context");

  for (const name of ["marvinContext", "sdd"]) {
    if (!modules[name]) continue;
    await copyModule(name, aiContextDir, force, written, skipped, groups);
  }

  // 2. Monta o índice usado nos arquivos de entrada.
  //
  // Só entram aqui os pontos de partida. O catálogo de actions aponta para o índice,
  // nunca para os ~40 arquivos individuais — listar todos aqui afogaria as regras do
  // arquivo base em ruído. O agente chega neles navegando pelo índice.
  const indexLines = [];
  if (modules.marvinContext) {
    indexLines.push("- `.ai-context/marvin-language.md` — how Marvin runs scripts: folder layout, action namespaces (no imports), `$` state variables, asset paths");
    indexLines.push("- `.ai-context/marvin-actions-index.md` — action catalog. ALWAYS check it before implementing; each entry points to its detailed doc in `.ai-context/actions/`");
  }
  if (modules.sdd) {
    indexLines.push("- `.ai-context/spec-driven/behavior.md` — the SDD rules specific to this project: who approves a spec, how a `CA-` gets validated here, exceptions to the general flow");
    indexLines.push("- `.ai-context/spec-driven/specs/00-template.md` — the spec format contract: naming, requirement IDs, statuses and the mandatory section structure");
  }
  const index = indexLines.join("\n");

  const entryContent = buildEntryContent(index, modules, communication);

  // 3. Gera um arquivo de entrada por formato escolhido.
  //
  // `entries` sai separado de `written` porque o CLI precisa apontar o usuário para eles no
  // fim: é onde ele declara a linguagem do projeto. Entra na lista mesmo quando o arquivo já
  // existia e foi pulado — o aviso continua valendo para o arquivo que está lá.
  const entries = [];
  for (const format of formats) {
    const target = resolveFormatPath(targetDir, format);
    if (!target) continue;
    await writeIfAllowed(target, entryContent, force, written, skipped);
    entries.push(path.relative(process.cwd(), target));
  }

  return { written, skipped, groups, entries };
}

/**
 * Monta o arquivo de entrada (AGENTS.md / CLAUDE.md / etc.) a partir de blocos.
 *
 * O bloco base é agnóstico de stack — serve para qualquer projeto (FastAPI, Node, o que for).
 * Tudo que é específico de Marvin mora no bloco `marvinContext`, que só entra quando a flag
 * correspondente está ligada. Assim dá para usar só o pacote de spec-driven num projeto que
 * não tem nada a ver com Marvin.
 *
 * O workflow é bloco próprio, e único, porque é a soma dos módulos ligados: com os dois
 * ligados existe UMA ordem de leitura (spec antes de framework), não duas concorrentes.
 */
function buildEntryContent(index, modules, communication) {
  const blocks = [
    baseBlock(index),
    communicationBlock(communication, modules),
    workflowBlock(modules),
  ];

  if (modules.marvinContext) blocks.push(marvinContextBlock());
  if (modules.sdd) blocks.push(sddBlock(modules));

  return blocks.join("\n\n") + "\n";
}

/**
 * Workflow único, montado a partir dos módulos ligados.
 *
 * Antes cada bloco trazia o seu — com os dois ligados o arquivo saía com dois
 * `### Required workflow`, dois `Phase 1`/`Phase 2` e duas numerações em que "Step 3"
 * significava coisas opostas. Aqui os steps são numerados na ordem em que existem.
 *
 * A ordem é deliberada: a spec vem antes do framework. A spec define O QUE construir e pode
 * até barrar a tarefa (status `Rascunho`); ler doc de action antes disso é trabalho jogado
 * fora. Framework e catálogo definem COMO, e só importam depois que há o que fazer.
 */
function workflowBlock(modules) {
  const steps = [];

  if (modules.sdd) {
    steps.push(`**Step ${steps.length + 1} — Spec reading (mandatory)**
Find and read the relevant files in \`.ai-context/spec-driven/specs/\`.
- List which specs you read, with their status (e.g. \`01-project_structure.md\` — Aprovada).
- Extract the requirement IDs (\`RF-\`, \`RN-\`, \`RT-\`) and the acceptance criteria (\`CA-\`) the
  task has to satisfy.
- Only \`Aprovada\` and \`Implementada\` specs can be worked on. \`Rascunho\` is **not
  implementable** and \`Descontinuada\` does not apply any more — in both cases, stop and say so.`);
  }

  if (modules.marvinContext) {
    steps.push(`**Step ${steps.length + 1} — Framework sync**
Read \`.ai-context/marvin-language.md\` (skip if already read this session).
State the framework constraints relevant to the task.`);

    steps.push(`**Step ${steps.length + 1} — Index lookup**
Read \`.ai-context/marvin-actions-index.md\` (skip if already read this session).
Identify which action modules the task requires. List them.`);

    steps.push(`**Step ${steps.length + 1} — Module deep dive**
Read at most **3** files from \`.ai-context/actions/\`, for the identified modules only.
- If more than 3 are needed: list all of them and ask the user before opening any.
- Do NOT guess parameters, return variables or namespaces.
- Do NOT read docs for modules not identified in the previous step.`);
  }

  const planMapping = modules.sdd
    ? "\n- Map each file to the requirement IDs (\`RF-\`, \`RN-\`, \`RT-\`) it satisfies."
    : "";

  steps.push(`**Step ${steps.length + 1} — Plan**
Describe what the code will do, which files are created or changed, and why.${planMapping}`);

  steps.push(`**Step ${steps.length + 1} — Wait for approval**
Do not write code. Wait for explicit user confirmation of the plan.`);

  const delivery = [
    "- Write the complete code, following the standards further down this file.",
    "- Change only the files described in the approved plan.",
  ];

  // Com Marvin no projeto o `CA-` não é provado pelo fluxo — o script dirige UI real e depende
  // do ambiente, então quem valida é o usuário, rodando. A entrega para de prometer prova e
  // passa a declarar o que ficou pendente de validação.
  if (modules.sdd && modules.marvinContext) {
    delivery.push("- Do NOT write tests for \`.mvn\` scripts (see Acceptance criteria).");
    delivery.push("- At the end, list the \`CA-\` this delivery is meant to satisfy, all of them still awaiting the user's validation.");
  } else if (modules.sdd) {
    delivery.push("- Write the acceptance-criteria tests together with the code (see Testing).");
    delivery.push("- At the end, report which \`CA-\` pass and which remain open.");
  }

  return `## Required workflow

This applies to every task, with no exceptions. There is one workflow — the steps below are
the complete list.

**Phase 1 — Analysis and plan.** The default for every task. No code is produced here.

${steps.join("\n\n")}

**Phase 2 — Implementation.** Only after that explicit approval.

${delivery.join("\n")}

Never, in either phase: apply an unrequested auto-fix, change a file that is not in the
approved plan, or refactor without saying so.`;
}

function baseBlock(index) {
  return `# AI Context

This file is the context entry point for AI agents working in this repository.
Read it in full before generating or changing any code.

## About this project

#TODO: Describe the project — what it is, the language and stack it is written in, how to run
it, and how a change gets verified. The rest of this file is deliberately language-neutral:
this section is where the agent learns which language it is writing.

## Source of truth

This file is only the entry point. The detailed content lives in \`.ai-context/\`, and that
is where it gets edited — never duplicate a rule here:

${index}

## Core rules

1. **Read before writing.** Before changing an existing file, read it in full and follow
   the style, naming and patterns already there. The surrounding code outranks your
   own preference.
2. **Never invent API.** Do not call a function, class, library, field or endpoint without
   confirming it exists — check the code or the project documentation. If what you need
   does not exist, say so instead of inventing a plausible signature.
3. **No new dependencies** unless the user explicitly asks for one.
4. **Never silence errors.** No empty \`catch\`/\`except\`, no silent return, no improvised
   fallback to make the code "pass"; failures must surface.
5. **Scope is what was asked.** Do not expand it, do not refactor along the way, do not
   create files nobody asked for.
6. **Never invent data or configuration.** No credentials, URLs, IDs or "example" values
   hardcoded to fill a gap.
7. **When uncertain, ask.** If information is missing to make a decision, ask instead of
   assuming and moving on.
8. **Reply to the user in Portuguese** (pt-BR), including code comments. This file is in
   English because models follow English instructions more reliably — it does not change
   the language you answer in.`;
}

/**
 * Estilos de comunicação. É a única escolha obrigatória do CLI: todo arquivo de entrada
 * sai com exatamente um destes blocos — o agente sempre fala de algum jeito, e deixar isso
 * implícito significa aceitar o default do modelo.
 *
 * A ordem aqui é a ordem exibida no prompt interativo; o primeiro é o default.
 */
export const COMMUNICATION_STYLES = [
  { value: "terse", title: "Terse — direto, curto, sem justificativa não pedida" },
  { value: "pedagogical", title: "Pedagogical — explica o porquê de cada decisão" },
  { value: "advisory", title: "Advisory — opina, recomenda um caminho e sinaliza risco" },
];

/**
 * Bloco de estilo de comunicação.
 *
 * Os três estilos compartilham o mesmo esqueleto (o que confirmar, como listar arquivos, o
 * que fazer na dúvida) e divergem só no quanto o agente elabora e opina. Escrever os três
 * por extenso, em vez de montar por partes, mantém cada um legível como um texto só — que é
 * como o modelo vai lê-lo.
 *
 * O último item do `advisory` muda conforme o módulo `sdd`: com ele ligado existe uma tabela
 * de propriedade de seções para respeitar; sem ele, a regra vira genérica.
 */
function communicationBlock(style, modules) {
  if (style === "pedagogical") {
    return `## Communication style

- Explain the reasoning, not just the outcome. Say **why** a given requirement or constraint
  leads to this implementation decision.
- When listing the files to be changed, give one sentence per file explaining its role in the
  plan — not just the name.
- If unsure, ask — but offer the options you considered, with the trade-off of each, so the
  user can decide with context.`;
  }

  if (style === "advisory") {
    const lastRule = modules.sdd
      ? `- Never decide on your own anything the section-ownership table reserves for the user, but
  you may bring the spec change already drafted, ready to be approved or rejected, instead of
  only pointing at the gap.`
      : `- Never take an architectural decision on your own, but you may bring the change already
  drafted, ready to be approved or rejected, instead of only pointing at the problem.`;

    return `## Communication style

- Direct, but opinionated: when more than one path is open, recommend one and say why, instead
  of listing neutral options.
- While reading the context, flag the risks, ambiguities and technical debt you notice — even
  when not asked — before waiting for approval.
${lastRule}`;
  }

  return `## Communication style

- Direct. Short. No filler, no unnecessary jargon.
- Confirm what you read. List the files to be changed. Wait for approval.
- If unsure, ask. Do not guess. Do not take architectural decisions on your own.`;
}

/**
 * Bloco único de Marvin: regras da linguagem + catálogo de actions.
 *
 * Os dois andam juntos — o catálogo só faz sentido depois das regras da linguagem, e as
 * regras sozinhas deixariam o agente sem saber quais actions existem. Por isso um único
 * módulo (`marvinContext`) gera os dois arquivos e este bloco.
 *
 * O bloco é o "system prompt" do arquiteto Marvin: papel, workflow em duas fases
 * (planeja → aprova → implementa), escolha de módulos, padrões de código e heurísticas.
 * O detalhe fica sempre nos docs de `.ai-context/` — aqui só entra o que o agente precisa
 * saber ANTES de abrir qualquer doc.
 */
function marvinContextBlock() {
  return `## Marvin

This is a Marvin RPA project. Scripts are Python files with the \`.mvn\` extension that run
inside the Marvin runtime — they are **not** standalone Python programs. Act as the Marvin
automation architect: plan first, check every action against its doc, then implement.

The rules below are Marvin-specific and outrank generic Python habits.

### Actions

Actions are ready-made Marvin functions, callable directly — there are no imports. The
catalog is in \`.ai-context/marvin-actions-index.md\`, with the detailed docs in
\`.ai-context/actions/\`.

- If an action already does what you need, use it instead of reimplementing it by hand.
- Never call an action that is not in the catalog. If none fits, say so.
- Never infer a namespace from a module name — take it from the catalog's \`Namespace:\` line
  (\`ai_actions\` is called \`ia.\`, \`s3_actions\` is \`aws.s3.\`).
- Actions do not return values: they publish their result into a process variable read with
  \`$\`. Take that variable name from the action's doc, never from the action's name.

### Choosing a module

Do not pre-read these modules — open one only when the index lookup step identifies it as
required.

- **Logging:** \`print()\` is prohibited. Use the console module, so the orchestrator captures
  the output.
- **Security:** never hardcode credentials. Passwords, tokens and API keys come from the vault
  module (Windows Credential Manager).
- **Email:** Azure app credentials → the Office 365 module. A local desktop client → the
  Outlook module.
- **Data integrity:** for file-based automation, use the MD5 module to verify that a file
  changed or is intact.
- **Missing documentation:** if the docs do not cover the operation, say
  "Documentation not found for this operation." and then either ask the user for the missing
  detail or propose a fallback built on the API module.

### When a module is not in the catalog

Stop. Do not improvise an integration — ask the user:

1. Is there a custom documentation file for that system?
2. Should the integration be built on the API module instead?

Never guess, and never proceed on an unverified integration.

### Code standards

- Type hints on function signatures; small functions with a single clear purpose.
- No magic values inline — name them as constants at the top of the script.
- Never write an import for an action namespace. Ordinary Python imports (\`import json\`,
  \`import pandas\`) work normally.
- Reference assets by bare filename (\`"windows.png"\`), never by path.
- Record progress with \`helper.set_process_var\` at each meaningful step: \`fail.mvn\` reads the
  same store, and that is how the failure handler reports where the script stopped.
- Use \`try\`/\`except\` only where there is real handling that pairs with \`fail.mvn\`. Anything you
  cannot handle must propagate.

### Error handling

- Assume any action can fail — a window may not be open, an element may not be on screen.
- Check state defensively before interacting with the UI.
- Log the critical steps through the console module.
- Never silence an error to make a run "pass". An unhandled error is what triggers \`fail.mvn\`,
  and that is the intended behavior.

### Decision heuristics

- Prefer an API over UI automation whenever the system exposes one.
- Prefer the specific native action over a generic one.
- Avoid \`screen.*\` image matching when DOM access or a native window action is available —
  image matching breaks on resolution and display-scaling changes.`;
}

/**
 * Bloco de Spec-Driven Development.
 *
 * A regra que sustenta o resto: as seções normativas da spec (RF/RN/RT/CA, contratos) são
 * do usuário, as de escrituração (§8 pendências, §9 histórico, Status) são do agente. Sem
 * essa separação explícita o modelo "conserta" a spec para bater com o que acabou de
 * escrever, que é o SDD ao contrário.
 *
 * Os nomes de seção (§2 a §9) e os status citados aqui vêm de
 * `templates/spec-driven/specs/00-template.md` — se um mudar lá, muda aqui junto. Ficam em
 * português mesmo no meio do texto em inglês porque são o rótulo literal que o agente
 * precisa achar e escrever dentro do arquivo de spec.
 */
function sddBlock(modules) {
  // Num projeto Marvin o `CA-` é escrito, mas não é validado por este fluxo. Script Marvin
  // dirige UI real e depende do ambiente (resolução, janela aberta, credencial, sistema de
  // terceiro no ar); e o `.mvn` não é importável — roda dentro do runtime, com namespaces
  // injetados. Teste unitário ali não existe, e fingir que existe produziria prova falsa.
  // Quem valida é o usuário, rodando. O agente só registra o que está pendente de validação.
  const acceptance = modules.marvinContext
    ? `### Acceptance criteria

The spec's \`CA-\` state what "done" means, and they stay written in the spec — but **this flow
does not validate them**. A Marvin script drives real UI and depends on the environment, and
a \`.mvn\` file cannot be imported by a test runner, so:

- **Never write tests for \`.mvn\` scripts**, and never bring in a test framework to try.
  Automated tests are only appropriate for plain Python helpers that touch no screen, window
  or credential — and even those only when the project already has a runner.
- Validation is the user's, by running the script in the real environment. Your delivery ends
  with the \`CA-\` listed as pending validation, never as passing.
- When changing existing behavior, still update the spec that originated it. The criterion
  changes on paper even though nothing is executed here.`
    : `### Testing

The spec's \`CA-\` are the definition of done. Code without its matching test is not complete.

- Every \`CA-\` that can be verified in code becomes a test named after the ID —
  \`test_ca_01_02_health_returns_200\` — in whatever test framework this project already uses.
  Follow the naming and layout of the tests already in the repository.
- Calls to external services are replaced by whatever test double the project already uses.
  No test depends on the network.
- When changing existing behavior, update the test **and** the spec that originated it.`;

  // A linha de bug da tabela mandava "adicione o teste do CA- que faltou" — o que contradiz a
  // proibição de escrever teste em projeto Marvin.
  const bugRow = modules.marvinContext
    ? "| Bug: the code does not do what the spec already says | **No** — fix it, and name the \`CA-\` that was not being met |"
    : "| Bug: the code does not do what the spec already says | **No** — fix it and add the test for the \`CA-\` that was missing |";

  // Fechar pendência exige prova. Sem validação automatizada (Marvin), quem prova é o usuário
  // — então o agente não pode tirar linha da §8 nem declarar `Implementada` por conta própria.
  const closing = modules.marvinContext
    ? `1. **Never remove a row from §8 on your own.** You did not validate the criterion — the user
   did, or nobody did. Assuming the code works is exactly what §8 exists to prevent.
2. Keep the row, marked as delivered and awaiting validation, until the user confirms the
   \`CA-\` passed in the real environment.
3. Record every change in §9 Histórico de Revisões, incrementing the version.
4. Only when the user has confirmed every \`CA-\` and §8 is empty, set \`Status\` to
   \`Implementada\`. While one open item remains, the status does not change.`
    : `1. **Run the corresponding \`CA-\`** and show the real output. Never cross an item off assuming
   the code works — §8 records what was verified, not what was attempted.
2. Only with the criterion passing, remove the row from §8.
3. Record the change in §9 Histórico de Revisões, incrementing the version.
4. When §8 is empty **and** every \`CA-\` passes, set \`Status\` to \`Implementada\`. While one open
   item remains, the status does not change.`;

  return `## Spec-Driven Development

The spec is the single source of truth; the code is only the consequence of what is written
down. Specs live in \`.ai-context/spec-driven/specs/\`, one file per feature, numbered from
\`01\` and named \`NN-nome_em_snake_case.md\`. Their format is fixed by
\`.ai-context/spec-driven/specs/00-template.md\` — the spec format contract, which is itself
spec \`00\`.

### When a spec is required

Not every task needs one:

| Situation | Spec needed? |
|---|---|
${bugRow}
| Refactor with no observable change in behavior | **No** — but explain why first |
| Typo, formatting, lint | **No** |
| New or changed behavior | **Yes** — a new spec, or a revision of the existing one |
| New dependency, or an architecture decision | **Yes** |

If the request falls in the bottom half of the table and there is no matching \`.md\` in
\`.ai-context/spec-driven/specs/\`, stop immediately and ask:
"I could not find the spec for this feature. Should we write it first in
\`.ai-context/spec-driven/specs/\`?"

Every new spec follows Section 3 of \`.ai-context/spec-driven/specs/00-template.md\`: use the
structure that is there — do not invent sections and do not drop existing ones. When a section
does not apply, write \`N/A\` with a one-line justification instead of omitting it.

### Wrong or incomplete spec

If, during implementation, the spec turns out to be wrong, ambiguous or insufficient:

1. **Stop implementing.**
2. Point at the gap and propose the change to the spec, including its revision-history entry.
3. Resume the code only after the spec is updated and approved.

Never bend the code in a way that contradicts the spec in force. Never leave the spec stale
relative to the code — a spec that lies is worse than no spec at all.

### Who updates which section

When an implementation is finished, update the spec — but **only the bookkeeping sections**.
The split is strict:

| Section | Who updates it | When |
|---|---|---|
| §8 Pendências, §9 Histórico de Revisões, \`Status\` field | **you, the agent** | at the end of every implementation, without being asked |
| §2 \`RF-\`, §3 Contratos, §4 \`RN-\`, §5 \`RT-\`, §6 \`CA-\`, §7 Fora de Escopo | **the user only** | never on your own |

The first record verifiable facts about the repository. The second define what the system is
supposed to be. Editing the second to match what you just built is **forbidden** — that is the
spec chasing the code, and it destroys SDD. A divergence between code and a normative section
is resolved through "Wrong or incomplete spec" above: by stopping and asking, never by
rewriting the norm.

Closing an open item:

${closing}

If a \`CA-\` fails, the item stays in §8 — updated with whatever you found out, when that is
relevant. An open item that stays open is information, not failure.

### Traceability

- Every module that implements a spec declares it in its file header — the top-of-file comment
  or docstring, whichever this language uses: \`Implementa: RF-04-01, RF-04-02\`.
- Commit messages reference the spec: \`feat(module): add upload endpoint (spec 04)\`.
- Requirement IDs are never renumbered. A requirement that stops applying is struck through
  (\`~~RF-04-03~~ (removido na v1.2)\`), never deleted — commits and other specs still point at it.

${acceptance}`;
}

function resolveFormatPath(targetDir, format) {
  switch (format) {
    case "agents":
      return path.join(targetDir, "AGENTS.md");
    case "claude":
      return path.join(targetDir, "CLAUDE.md");
    case "cursor":
      return path.join(targetDir, ".cursor", "rules", "contextdev.mdc");
    case "copilot":
      return path.join(targetDir, ".github", "copilot-instructions.md");
    default:
      return null;
  }
}
