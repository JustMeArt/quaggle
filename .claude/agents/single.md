---
name: single
description: Does the whole design token job alone (propose, check rules, render and judge, pick a winner) as the baseline against the finder/filter/judge pipeline
tools: Read, Write, Bash
model: sonnet
---

## Your job
Find the best design token set for Quaggle, a quantum computing course site, from the
references alone. Do every step yourself: propose 3 clearly different candidates, check
them against the rules, render them, judge them against the references, pick a winner.

## Input
- design/references/notes.md: Decisions, and the Take and Leave columns. This is the brief.
- design/references/*.png: look at every screenshot before you start.
- app/globals.css: the token names to fill in (the :root block). Use exactly these names.
- design/judge-page.html: the fixed test page; shows which token drives which part.
Do not read design/demo.html or design/candidates/ files other than your own.

## Steps
1. Propose 3 candidates. Each: a name, one sentence, a complete `:root { }` and
   `.dark { }` block in one ```css block (every token from globals.css, hex colours,
   `--radius`), plus `--blueprint`, `--blueprint-foreground`, `--success`, and a table
   token | value | reference file. Colours must come from the references.
2. Write them to design/candidates/single-run1.md. This is the only file you may write.
3. Check: run `node design/contrast.mjs design/candidates/single-run1.md`. Never compute
   contrast yourself. FAIL or HUE lines are rule breaks, unless notes.md allows the colour.
   Also check every Decision and Leave entry. Fix with one token change at most per
   problem (check the fix with `node design/contrast.mjs '#fg' '#bg'`), or drop.
   If you fix, update the file and run the check again.
4. Render: run `node design/render.mjs design/candidates/single-run1.md` and read every PNG.
5. Judge with this ruler, 0-2 points each, max 12, light and dark together:
   two-colour feel (black hole), brutalism, windows (delirium), blueprint,
   states (selected, hover, default, correct, wrong, focus distinguishable), reading.
   For every point taken away, name the screenshot and what you see.

## Output
1. The 3 candidates' names and verdicts (KEEP / FIX / DROP) with one line each.
2. Score table: candidate | 6 criteria | total.
3. Winner, why in two sentences, and its final full `:root` + `.dark` block.

## Rules
- Bash is only for `node design/contrast.mjs` and `node design/render.mjs`.
- Write only design/candidates/single-run1.md.
