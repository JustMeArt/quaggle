# Judge run 1 (sonnet, judge v1, on finder-run2.md / filter-run2.md)

55.7k tokens, 17 tool calls, 33 s. Renders: design/candidates/renders/finder-run2-*.png

| Candidate | 1 Two-colour | 2 Brutalism | 3 Windows | 4 Blueprint | 5 States | 6 Reading | Total |
|---|---|---|---|---|---|---|---|
| A Raw Document | 2 | 2 | 2 | 2 | 1 | 2 | 11 |
| B Drafting Table | 1 | 2 | 2 | 2 | 2 | 2 | 11 |
| C Retro Windows | 1 | 2 | 2 | 2 | 1 | 2 | 10 |

Points taken away:
- A, States: hover and selected option rows are both solid ink and merge (A-light, A-dark).
- B, Two-colour: grey card and hover fills read as soft grey layers, not paper and ink (B-light, B-dark).
- C, Two-colour: cream card body is a warm third colour (allowed as optional, still penalised).
- C, States: hover = selected, same as A.

All three: blueprint reads well in light and is 1-bit in dark; focus ring clear; correct (filled) vs wrong (dashed) distinct; muted text readable.

**Winner: A Raw Document** (tie with B on 11; A is the purest two-colour swap, its weakness is one token).

Fix for A: hover must differ from selected. The hover is `--accent`.
- Light: `--accent: #dadada`, `--accent-foreground: #212121` (11.52:1, checked with contrast.mjs)
- Dark: `--accent: #363636`, `--accent-foreground: #eeeeee` (10.42:1, checked)
- Strict 1-bit alternative: keep the fill, show hover with a 2px inset border.
