// The One-Sentence Office Joke-Off — entrypoint (Node 22, standard library only).
//
// Writes one original office joke, exactly one sentence and under 200
// characters, to /output/entry.txt, which the sealed gate checks and the
// judge then compares head to head against the other entries.
//
// Outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (--output <dir> overrides MAKEFUN_OUTPUT_DIR.)
//
// The program is deterministic: every run writes the same bytes, which
// the grader's two runs rely on.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** Reads --name value or --name=value from the arguments, else the fallback. */
function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  return eq === undefined ? fallback : eq.slice(name.length + 3);
}

const outDir = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// Draft candidates considered in this session:
// - a burnout meeting scheduled for 6pm on a Friday (too predictable)
// - a trust fall vetoed by Legal as an unapproved workplace benefit (fun, but wordy)
// - a "quick sync" renamed from "scheduled disappointment with slides" (close)
// - pressing a manager's forehead to mute him in a real meeting (sharpest, most visual)
// First draft of the winner was: "I tried to mute my boss in an in-person
// meeting and ended up just poking him in the forehead while everyone
// watched." Revised once: a stronger setup ("working from home had broken
// me") explains why anyone would try it, "manager" reads more office than
// "boss", and the closing image — pressing his forehead like a broken Zoom
// button — is the specific, surprising payoff the judge rewards.
const JOKE =
  'I knew working from home had broken me when I tried to mute my manager in a real meeting and just stood there pressing his forehead like a broken Zoom button.';

if (JOKE.length < 1 || JOKE.length > 199) {
  process.stderr.write(`office-joke: joke is ${JOKE.length} characters, outside 1-199\n`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), JOKE);
process.stdout.write(`office-joke: wrote entry.txt (${JOKE.length} characters) in ${outDir}\n`);
