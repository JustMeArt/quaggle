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
| 1 | finder | v1 | sonnet | 49.6k | 10 | 68 s | ?/8 | Knew nothing of decision A (not in notes.md); C uses 2 accents |
| 2 | finder | v1 + notes.md Decisions | sonnet | 48.5k | 10 | 59 s | ?/8 | Followed every decision (1-bit, blueprint only for diagrams); candidates now closer together |
| 3 | filter | v1 (on finder run 1) | sonnet | 25.6k | 3 | 12 s | ?/8 | DROP A, B, C: all correct reasons (hues, IBM colours, blueprint as page, radius); cream treated as allowed deviation; no fixes since all need >2 |
| 4 | filter | v1 (on finder run 2) | sonnet | 25.8k | 4 | 29 s | ?/8 | KEEP A, B, C (C: cream flagged as allowed deviation); no fixes; noted A and B lack window title bars; all quoted ratios match the script |
