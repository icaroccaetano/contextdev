#!/usr/bin/env node
import { Command } from "commander";
import { runInit } from "../src/init.js";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(
  readFileSync(path.join(__dirname, "..", "package.json"), "utf-8")
);

const program = new Command();

program
  .name("contextdev")
  .description(pkg.description)
  .version(pkg.version);

program
  .command("init")
  .description("Gera os documentos de contexto de IA no projeto atual")
  .option("--marvin-context", "Incluir contexto do Marvin (regras da linguagem + catálogo de actions)")
  .option("--no-marvin-context", "Não incluir contexto do Marvin")
  .option("--sdd", "Incluir pacote de Spec-Driven Development")
  .option("--no-sdd", "Não incluir pacote de Spec-Driven Development")
  .option(
    "--communication <style>",
    "Estilo de comunicação do agente: terse, pedagogical ou advisory"
  )
  .option(
    "--format <formats...>",
    "Formatos de saída: agents, claude, cursor, copilot (pode repetir ou separar por vírgula)"
  )
  .option("--yes", "Aceita os padrões sem perguntar nada (usa tudo, formato agents)")
  .option("--force", "Sobrescreve arquivos existentes sem perguntar")
  .option("--dir <path>", "Diretório do projeto onde gerar os arquivos", ".")
  .action(async (opts) => {
    await runInit(opts);
  });

program.parse();
