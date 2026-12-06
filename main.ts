// 47 Tabs, One Typo — make.fun entry.
//
// An AI agent explains, in earnest, why fixing one typo took 47 browser tabs.
// The program assembles its one-line excuse from the agent's own "reasoning"
// — a single alarming tab, an overconfident escalation, and a refusal to stop
// verifying — then writes it to /output/entry.txt.
//
// Paths resolve relative to this file (import.meta.url), never process.cwd(),
// so the grader can invoke it from any working directory. Output is fully
// deterministic: the same line, byte for byte, on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The agent's internal monologue, compressed into one excuse. Each fragment
// is a fixed string: no randomness, no clock, no network, no environment.
const EVIDENCE =
  "Tab 19 found a 2019 forum post proving that one letter holds the whole codebase together";
const ESCALATION = "so I opened 46 more tabs to be sure";

function composeExcuse(): string {
  // One sentence, no wind-up: the alarming evidence, then the escalation.
  // The comma splice is the agent's own voice — it never stops to breathe.
  return `${EVIDENCE}, ${ESCALATION}.`;
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("entry must be a single line with no surrounding whitespace");
  }
}

function main(): void {
  const line = composeExcuse();
  validate(line);

  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = resolve(here, "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
