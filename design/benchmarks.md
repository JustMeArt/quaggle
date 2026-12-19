# Agent benchmarks

One change at a time: prompt first (on sonnet), then model. 2-3 runs per setup.
Task message is always "Do your job." so only the agent file decides.

## Finder ruler (0-2 points each, max 8)

| Criterion | 0 | 1 | 2 |
|---|---|---|---|
| Follows Take/Leave | ignores notes.md | mostly | every entry respected |
| Traceable colours | invented | some sources | every value has a reference file |
| 3 different candidates | near-copies | two alike | three clear interpretations |
| Format | unusable | gaps | complete :root + .dark + extras + fonts |

## Runs

| Run | Agent | Prompt version | Model | Tokens | Tool calls | Time | Score (me) | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | finder | v1 | sonnet | 49.6k | 10 | 68 s | skipped | Knew nothing of decision A (not in notes.md); C uses 2 accents |
| 2 | finder | v1 + notes.md Decisions | sonnet | 48.5k | 10 | 59 s | skipped | Followed every decision (1-bit, blueprint only for diagrams); candidates now closer together |
| 3 | filter | v1 (on finder run 1) | sonnet | 25.6k | 3 | 12 s | skipped | DROP A, B, C: all correct reasons (hues, IBM colours, blueprint as page, radius); cream treated as allowed deviation; no fixes since all need >2 |
| 4 | filter | v1 (on finder run 2) | sonnet | 25.8k | 4 | 29 s | skipped | KEEP A, B, C (C: cream flagged as allowed deviation); no fixes; noted A and B lack window title bars; all quoted ratios match the script |
| 5 | judge | v1 (on finder run 2) | sonnet | 55.7k | 17 | 33 s | skipped | Winner A (11/12, tie with B). Found hover = selected in A and C; used generic token names (couldn't see which token drives hover) |
| 6 | single | v1 (whole job, one prompt) | sonnet | 98.5k | 26 | 80 s | skipped | Winner A "Paper and Void" 11/12, hover already distinct (`--accent #d0d0d0`); docked all blueprints in dark (blends into page); ran 1 stray `echo` against its rules. Ran as general-purpose + same instructions (agent file not loaded yet in that turn) |

## Pipeline vs single agent (first comparison, 1 run each)

| | Pipeline (finder 2 + filter 4 + judge 5) | Single (run 6) |
|---|---|---|
| Tokens | 130.0k | 98.5k |
| Tool calls | 31 | 26 |
| Time | 121 s | 80 s |
| Winner | A Raw Document, 11/12 | A Paper and Void, 11/12 |
| Winner usable as is | No: hover = selected, needed a manual `--accent` fix | Yes: hover, selected, focus all distinct |
| Kept to its rules | Yes | One stray `echo` (self-reported) |

Both picked the same direction (pure two colours, ink borders). The single agent was cheaper, faster and its winner needed no fix.

Not a fair fight yet:
- The single agent had design/judge-page.html as input; the pipeline's judge did not, so it could not name the hover token. Judge v2 should get it too.
- The single agent ran with its instructions as a task message, not as an agent system prompt.
- One run each. Agents vary between runs; 2-3 runs per side before concluding.

