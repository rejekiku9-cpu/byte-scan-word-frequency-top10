# Byte-Scan Top-10 Word Frequency (Fastest Sprint)

[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/rejekiku9-cpu/byte-scan-word-frequency-top10/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/rejekiku9-cpu/byte-scan-word-frequency-top10/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Built for the make.fun bounty [Fastest Top-10 Word Frequency Sprint in Node](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636).

`main.ts` reads the single `<id>.in` text from the input directory (the
`MAKEFUN_INPUT_DIR` environment variable, falling back to `/input`), scans the
bytes once in a state-machine loop — no regular expressions, no splitting —
counts every word (a maximal run of the letters a–z) in a `Map`, and writes the
ten most frequent words as `word count` lines to `<id>.out` in the output
directory (`MAKEFUN_OUTPUT_DIR`, fallback `/output`).

Ties are broken in ascending byte order of the word, counts descending. Fewer
than ten distinct words yields all of them. No hashing, no plain-object
counter, no shortcuts: every word is compared in full.

## Run

```bash
node main.ts
```

Node.js 22+ (runs the TypeScript in place, `node --experimental-strip-types`
on 22.6–22.17). Standard library only.

## License

MIT — see [LICENSE](LICENSE).
