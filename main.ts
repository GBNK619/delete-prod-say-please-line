/**
 * Writes the one-line entry to entry.txt in the output directory.
 * The output directory comes from MAKEFUN_OUTPUT_DIR, defaulting to /output.
 * The file is written as UTF-8 with no trailing newline.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ENTRY_TEXT =
  "Dear team, I deleted production and I am so sorry; please accept this note, my resignation, and the backup labeled do not touch.";
const OUTPUT_FILE_NAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : DEFAULT_OUTPUT_DIR;
}

function writeEntry(): void {
  if (ENTRY_TEXT.length !== 128) {
    throw new Error(`Entry must be 128 characters, got ${ENTRY_TEXT.length}.`);
  }
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(resolve(outputDir, OUTPUT_FILE_NAME), ENTRY_TEXT, {
    encoding: "utf8",
  });
}

writeEntry();
