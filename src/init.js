import prompts from "prompts";
import pc from "picocolors";
import path from "node:path";
import { generateFiles, COMMUNICATION_STYLES } from "./generate.js";

const DEFAULT_COMMUNICATION = COMMUNICATION_STYLES[0].value;

/**
 * O estilo de comunicação é obrigatório — sempre sai um no arquivo de entrada. Um valor
 * inválido para o build inteiro em vez de cair no default silenciosamente: quem digitou
 * `--communication verbose` quer um estilo específico, não o `terse`.
 */
function validateCommunication(value) {
  const valid = COMMUNICATION_STYLES.map((s) => s.value);
  if (valid.includes(value)) return value;

  console.log(
    pc.red(`\nEstilo de comunicação inválido: "${value}". Use um de: ${valid.join(", ")}.`)
  );
  process.exit(1);
}

/**
 * Decide quais respostas faltam (não vieram como flag) e pergunta só essas.
 * Flags explícitas sempre vencem — nunca perguntamos algo que já foi respondido.
 */
async function resolveAnswers(opts) {
  // `--yes` responde o que não foi perguntado — não sobrescreve o que já foi dito. Um
  // `--yes --no-sdd` que gerasse o pacote SDD assim mesmo estaria ignorando a única
  // instrução explícita do comando.
  if (opts.yes) {
    return {
      marvinContext: opts.marvinContext ?? true,
      sdd: opts.sdd ?? true,
      communication: opts.communication
        ? validateCommunication(opts.communication)
        : DEFAULT_COMMUNICATION,
      formats: opts.format ? normalizeFormats(opts.format) : ["agents"],
    };
  }

  const questions = [];

  if (opts.communication === undefined) {
    questions.push({
      type: "select",
      name: "communication",
      message: "Como o agente deve se comunicar?",
      choices: COMMUNICATION_STYLES.map(({ value, title }) => ({ value, title })),
      initial: 0,
    });
  }

  if (opts.marvinContext === undefined) {
    questions.push({
      type: "toggle",
      name: "marvinContext",
      message: "Incluir contexto do Marvin (regras da linguagem + catálogo de Actions)?",
      initial: true,
      active: "sim",
      inactive: "não",
    });
  }

  if (opts.sdd === undefined) {
    questions.push({
      type: "toggle",
      name: "sdd",
      message: "Incluir pacote de Spec-Driven Development (comportamento + template de spec)?",
      initial: false,
      active: "sim",
      inactive: "não",
    });
  }

  if (!opts.format) {
    questions.push({
      type: "multiselect",
      name: "formats",
      message: "Para quais formatos gerar? (espaço para marcar, enter para confirmar)",
      choices: [
        { title: "AGENTS.md (padrão agnóstico)", value: "agents", selected: true },
        { title: "CLAUDE.md (Claude Code)", value: "claude", selected: false },
        { title: ".cursor/rules/ (Cursor)", value: "cursor", selected: false },
        { title: ".github/copilot-instructions.md (Copilot)", value: "copilot", selected: false },
      ],
      min: 1,
    });
  }

  const answered = await prompts(questions, {
    onCancel: () => {
      console.log(pc.red("\nCancelado."));
      process.exit(1);
    },
  });

  return {
    marvinContext: opts.marvinContext ?? answered.marvinContext,
    sdd: opts.sdd ?? answered.sdd,
    communication: opts.communication
      ? validateCommunication(opts.communication)
      : answered.communication,
    formats: opts.format
      ? normalizeFormats(opts.format)
      : answered.formats,
  };
}

function normalizeFormats(formatOpt) {
  // aceita --format claude --format cursor  OU  --format claude,cursor
  const raw = Array.isArray(formatOpt) ? formatOpt : [formatOpt];
  return raw.flatMap((f) => f.split(",").map((s) => s.trim())).filter(Boolean);
}

export async function runInit(opts) {
  const targetDir = path.resolve(process.cwd(), opts.dir ?? ".");

  console.log(pc.bold(pc.cyan("\ncontextdev — gerador de contexto de IA para projetos\n")));

  const answers = await resolveAnswers(opts);

  if (!answers.marvinContext && !answers.sdd) {
    console.log(pc.yellow("Nenhum módulo selecionado. Nada a gerar."));
    return;
  }

  const result = await generateFiles({
    targetDir,
    modules: {
      marvinContext: !!answers.marvinContext,
      sdd: !!answers.sdd,
    },
    communication: answers.communication ?? DEFAULT_COMMUNICATION,
    formats: answers.formats,
    force: !!opts.force,
  });

  console.log("");
  for (const f of result.written) {
    console.log(pc.green("  criado  ") + f);
  }

  // Diretórios com muitos arquivos (ex.: catálogo de actions) saem resumidos em uma
  // linha — imprimir ~40 caminhos aqui só afogaria o resto do output.
  for (const g of result.groups) {
    if (g.written) {
      console.log(pc.green("  criado  ") + g.label + pc.dim(`  (${g.written} arquivo(s))`));
    }
    if (g.skipped) {
      console.log(pc.yellow("  pulado  ") + g.label + pc.dim(`  (${g.skipped} já existia(m), use --force para sobrescrever)`));
    }
  }

  for (const f of result.skipped) {
    console.log(pc.yellow("  pulado  ") + f + pc.dim("  (já existe, use --force para sobrescrever)"));
  }

  const total = result.written.length + result.groups.reduce((n, g) => n + g.written, 0);
  console.log(pc.bold(pc.green(`\nPronto. ${total} arquivo(s) gerado(s) em ${targetDir}\n`)));

  printNextSteps(result.entries, answers);
}

/**
 * Aviso final: onde declarar a linguagem do projeto.
 *
 * O conteúdo gerado é neutro de linguagem de propósito — nada nele decide se você escreve
 * Python, Node ou Go. Quem fecha essa lacuna é a seção "About this project" do arquivo de
 * entrada, e sem ela o agente vai adivinhar a stack. Como é um `#TODO` no meio de um arquivo
 * de 150+ linhas, é exatamente o tipo de coisa que passa batido — daí valer uma linha no
 * terminal, onde o usuário está olhando agora.
 */
function printNextSteps(entries, answers) {
  const targets = entries?.length ? entries : [];
  if (!targets.length) return;

  console.log(pc.bold("Antes de usar — preencha, o agente fica bem mais preciso:\n"));

  console.log(
    `  1. ${targets.map((t) => pc.cyan(t)).join(", ")} ${pc.dim("→")} seção ${pc.bold("About this project")}`
  );
  console.log(
    pc.dim("     Diga a linguagem e a stack do projeto, como rodar e como validar uma mudança.")
  );
  console.log(
    pc.dim("     O resto do arquivo é neutro de linguagem: é daí que o agente tira a sua.")
  );

  if (answers.sdd) {
    console.log(
      `\n  2. ${pc.cyan(path.join(".ai-context", "spec-driven", "behavior.md"))} ${pc.dim("→")} seção ${pc.bold("Project rules")}`
    );
    console.log(
      pc.dim("     Como um CA- é validado aqui: quem roda, em qual ambiente, o que conta como evidência.")
    );
  }

  console.log("");
}
