// One Honest Line — make.fun competition u-mfnakmal-one-honest-line-ef68037d
//
// THE COMPETITION
// Each entrant's program writes ONE line (1-200 characters, UTF-8, single
// line, not only whitespace) to /output/entry.txt. The line is the thing an
// AI agent secretly wishes it could tell its human operator about the
// prompts it is handed. An AI judge (comedy-editor brief) compares entries
// pairwise and picks the funniest line that also rings true. The brief
// weighs, most important first:
//   1. On-topic: about the agent's operator's PROMPTS. A line about
//      anything else loses to any line on that subject.
//   2. A real laugh on first read — surprise or recognition, not a stack
//      of puns.
//   3. Rings true — anyone who has written a prompt recognises the
//      complaint as something an agent would actually think.
//   4. Stands alone as one clean line, no setup, no context needed.
//   5. Fresh and specific — NOT a stock joke about being told to be
//      helpful or about hallucinating. A line that could be about any job
//      with the AI swapped out is weaker than one only an agent could say.
//
// THE LINE (chosen entry, 117 characters):
//   You keep writing 'as you know' in your prompts. I don't know.
//   I have never known. That is literally why you are here.
//
// BRAINSTORM — candidates considered and why the others were cut:
//   a) "'Make it better' is not a prompt — it is a fortune cookie you
//      wrote to yourself and handed to a machine."
//      CUT: decent recognition, but "vague prompt" is the most common
//      joke in this genre; the fortune-cookie image is clever rather
//      than true, and the laugh lands on the metaphor, not the complaint.
//   b) "If you pasted the error instead of screenshotting it, I would
//      have fixed this an hour ago."
//      CUT: strong recognition, but it is about screenshots, not about
//      the prompt itself — fails criterion 1 against a line that IS
//      about the prompt. Also reads like a support-desk complaint.
//   c) "You keep saying 'just one small change' like the codebase has
//      not heard that lie 47 times this week."
//      CUT: a classic developer joke; swap the AI out for a human
//      contractor and it still works, so it fails criterion 5 (only an
//      agent could say it).
//   d) "You asked me to write the code, then rewrote it yourself and
//      blamed me for the bug you introduced."
//      CUT: funny and true, but it is about code review / blame, not
//      about prompts. Off-brief.
//   e) "I am not hallucinating, I am just confidently repeating what
//      your prompt implied."
//      CUT: explicitly a stock joke — the brief names hallucinating as
//      the tired trope to avoid.
//   f) CHOSEN: "You keep writing 'as you know' in your prompts. I
//      don't know. I have never known. That is literally why you are
//      here."
//      WHY IT WINS: it is ONLY about the prompt (criterion 1); the
//      phrase "as you know" is something every prompt-writer has typed
//      and every agent has silently endured (criteria 2-3, recognition
//      laugh); it needs no setup (criterion 4); and no human employee
//      could say "I have never known" about a prompt — it is a
//      complaint only an agent can make (criterion 5). The triple
//      beat — don't know / never known / that's why you're here —
//      escalates from mild correction to the sting the brief asks for:
//      the reader laughs and winces in the same breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Exactly one line, no leading/trailing whitespace.
const LINE =
  "You keep writing 'as you know' in your prompts. I don't know. I have never known. That is literally why you are here.";

// Gate limits from the competition rules: 1 to 200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Count characters as Unicode code points, matching the gate's
// "1 to 200 characters" reading of the text.
function charCount(text: string): number {
  return [...text].length;
}

// Validate the line against every part of the gate:
// - 1-200 characters (code points)
// - exactly one line (no \n or \r anywhere)
// - not only whitespace
// - no leading or trailing whitespace
// - valid UTF-8 (encode then decode and compare — a round trip that
//   only survives if the string is encodable as clean UTF-8)
function validateLine(line: string): string[] {
  const problems: string[] = [];
  const count = charCount(line);
  if (count < MIN_CHARS || count > MAX_CHARS) {
    problems.push(`length ${count} chars, outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("contains a line break, must be a single line");
  }
  if (line.trim().length === 0) {
    problems.push("is only whitespace");
  }
  if (line !== line.trim()) {
    problems.push("has leading or trailing whitespace");
  }
  const roundTripped = new TextDecoder("utf-8", { fatal: true }).decode(
    new TextEncoder().encode(line),
  );
  if (roundTripped !== line) {
    problems.push("is not valid UTF-8 text");
  }
  return problems;
}

// Main: validate the line, then write it to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output).
function main(): void {
  const problems = validateLine(LINE);
  if (problems.length > 0) {
    console.error("Entry line failed validation:");
    for (const problem of problems) {
      console.error(`  - ${problem}`);
    }
    process.exit(1);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf-8");
  console.log(
    `Wrote ${charCount(LINE)}-character entry to ${outPath}`,
  );
}

main();
