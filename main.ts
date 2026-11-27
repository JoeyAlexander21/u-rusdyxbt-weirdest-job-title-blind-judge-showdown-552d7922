// Weirdest Job Title: Blind Judge Showdown — entry for make.fun bounty
// u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922.
// One job title, 60 characters at most: a real-sounding senior
// role with one hilariously specific twist — apologizing on
// behalf of cars that drive themselves.
// The program writes the title to /output/entry.txt: no network,
// no randomness, same bytes on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Senior Apologizer for Self-Driving Cars";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 60 characters,
// not only white space. Verified by running it: this title is 39 characters.
if (LINE.length < 1 || LINE.length > 60 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-60 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
