# Filter run 2 (sonnet, filter v1, on finder-run2.md)

25.8k tokens, 4 tool calls, 29 s. No fixes needed, so the token blocks are the finder's,
unchanged: see [finder-run2.md](finder-run2.md).

| Candidate | Verdict | Reasons |
|---|---|---|
| A Raw Document | KEEP | 0 contrast failures, no HUE lines in light or dark. Two-colour swap, radius 0, 1px borders, 1-bit success/destructive and 1-bit dark blueprint all hold. Nothing from Leave used. For the judge: never mentions window title bars, so that decision is unspecified. |
| B Drafting Table | KEEP | 0 contrast failures, no HUE lines. Lowest ratios are the grid borders: 3.10:1 light, 3.40:1 dark (lines, min 3). Extra checks: `#4a4a4a` on `#e4e4e4` 6.97:1, `#c5c5c5` on `#2b2b2b` 8.20:1. For the judge: card is a "sheet", not a window with a title bar. |
| C Retro Windows | KEEP (flagged deviation) | 0 contrast failures. 7 HUE lines, all the cream `#f9f6ef` (light only), allowed as optional in notes.md, so a deviation, not a break. Only candidate that follows "cards are retro windows with a title bar" (`secondary` = title bar). Extra checks: `#4a4a4a` on cream 8.21:1, `#f9f6ef` on blueprint 9.88:1. |

All four extra ratios the filter quoted were re-checked with `node design/contrast.mjs` and match.
