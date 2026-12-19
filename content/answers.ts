// Correct answers, keyed by question id. Only server code (app/actions.ts, lib/progress.ts) may import this:
// anything a client component imports gets sent to the browser.
export const answers: Record<string, string> = {
  "intro-bit": "1",
  "intro-measure": "0 or 1",
};
