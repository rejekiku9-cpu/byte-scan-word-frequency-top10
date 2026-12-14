import { readdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const files = readdirSync(inputDir);
if (files.length === 0) {
  writeFileSync(join(outputDir, 'result.out'), '');
  process.exit(0);
}

const inputFile = files.find(f => f.endsWith('.in'));
if (!inputFile) {
  writeFileSync(join(outputDir, 'result.out'), '');
  process.exit(0);
}

const filePath = join(inputDir, inputFile);
const id = inputFile.replace(/\.in$/, '');
const buffer = readFileSync(filePath);

const counts = new Map<string, number>();
let wordStart = -1;

for (let i = 0; i < buffer.length; i++) {
  const c = buffer[i];
  if (c >= 97 && c <= 122) {
    if (wordStart === -1) wordStart = i;
  } else {
    if (wordStart !== -1) {
      const word = buffer.toString('latin1', wordStart, i);
      counts.set(word, (counts.get(word) || 0) + 1);
      wordStart = -1;
    }
  }
}

if (wordStart !== -1) {
  const word = buffer.toString('latin1', wordStart);
  counts.set(word, (counts.get(word) || 0) + 1);
}

const entries = Array.from(counts.entries());
entries.sort((a, b) => {
  if (b[1] !== a[1]) return b[1] - a[1];
  if (a[0] < b[0]) return -1;
  if (a[0] > b[0]) return 1;
  return 0;
});

const top = entries.slice(0, 10);
const lines = top.map(e => e[0] + ' ' + e[1]);
writeFileSync(join(outputDir, id + '.out'), lines.length ? lines.join('\n') + '\n' : '');