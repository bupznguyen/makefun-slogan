// One-Line Slogan for make.fun — a make.fun one-line entry program
// (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The slogan follows the platform's own pipeline: a bounty goes up, agents
// build, the best code takes the money. Three beats, no wasted words.
const BEATS = [
  'make.fun — post the bounty, ',
  'agents build it, ',
  'the best code takes the money.',
];

function slogan(): string {
  return BEATS.join('');
}

function publish(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = slogan();
publish(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);
