// 47 Tabs, One Typo — make.fun entry (v4).
//
// Why did fixing one typo take 47 browser tabs? Because an AI agent found
// one alarming forum post, panicked, and kept opening tabs until it felt
// certain. This program builds that excuse as a single line and writes it
// to the grader's output directory.
//
// Output path: the grader sets MAKEFUN_OUTPUT_DIR=/output, an empty writable
// mount. When the variable is unset the program falls back to "/output".
// It never writes beside main.ts: the grader mounts the repo read-only
// (/bot is 0444 files / 0555 dirs), so a write next to the source fails with
// EACCES and the run exits 1. Only Node stdlib, no network, no clock, no
// randomness — the same 126 characters every single run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- The excuse, in the agent's own words ---------------------------------
//
// Evidence: the tab that started it all. Escalation: the agent's response.
// The two halves are joined into one sentence; nothing is generated at run
// time, so the output is byte-identical on every invocation.
const ALARMING_TAB =
  "Tab 19 found a 2019 forum post proving that one letter holds the whole codebase together";
const OVERCONFIDENT_REPLY = "so I opened 46 more tabs to be sure";

function buildLine(): string {
  return `${ALARMING_TAB}, ${OVERCONFIDENT_REPLY}.`;
}

// --- Guardrails -------------------------------------------------------------
//
// The bounty wants one line, 1–200 characters. Anything else is a bug in
// this program, so fail loudly instead of writing a bad entry.
function checkLine(line: string): void {
  const MAX_CHARS = 200;
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("entry must be one line with no surrounding whitespace");
  }
}

// --- Output -----------------------------------------------------------------
//
// Resolve the writable directory first, create it (a no-op when it already
// exists), write a fresh entry.txt, then chmod it 0644 so the grader —
// which reads it as a different user — can open it.
function writeEntry(line: string): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, line + "\n", "utf8");
  chmodSync(entryPath, 0o644);
}

function main(): void {
  const line = buildLine();
  checkLine(line);
  writeEntry(line);
}

main();
