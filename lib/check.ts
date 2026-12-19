// The answer comparison from checkAnswer, alone in a plain module so tests can import it
// without the database or login. Case and outer spaces don't count: "H" and " h " match "h".
const normalize = (s: string) => s.trim().toLowerCase();

export const isCorrect = (given: string, expected: string) => normalize(given) === normalize(expected);
