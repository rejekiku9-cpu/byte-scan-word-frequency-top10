# Word Frequency Counter

A high-performance word frequency counter for the make.fun speed competition.

Reads input files, counts word frequencies (a-z only), and outputs the top 10 words by count with ties broken by byte-order.

Uses a byte-scan single-pass approach: iterates the input buffer directly byte-by-byte, building words via latin1 string conversion only when a word boundary is found. Counting loop is allocation-free (no string slices for non-words).

Usage: `node main.ts` with MAKEFUN_INPUT_DIR/MAKEFUN_OUTPUT_DIR env vars or fall back to /input and /output.