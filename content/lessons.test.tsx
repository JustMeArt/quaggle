// Every lesson's questions and its `export const answers` have to agree, or a question can
// never be solved (and the course never finished). Runs each .mdx with stand-ins that only
// record what <Question> got.
import { readFileSync } from "node:fs";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";
import { isCorrect } from "../lib/check";
import { courses } from "./courses";

type Asked = { id: string; options?: string[] };

describe.each(Object.keys(courses))("course %s", (course) => {
  const seen = new Set<string>();

  test.each(courses[course])("lesson %s", async (page) => {
    const source = readFileSync(`content/${course}/${page}.mdx`, "utf8");
    const { default: Lesson, answers = {} } = (await evaluate(source, runtime)) as unknown as {
      default: (props: { components: object }) => React.ReactNode;
      answers?: Record<string, string>;
    };

    const asked: Asked[] = [];
    const none = () => null;
    renderToStaticMarkup(
      <Lesson components={{ Question: (q: Asked) => (asked.push(q), null), Qubit: none, Circuit: none }} />,
    );

    // every question has an answer and every answer a question
    expect(asked.map((q) => q.id).sort()).toEqual(Object.keys(answers).sort());

    for (const { id, options } of asked) {
      // progress is saved per course + id, so ids must be unique across the whole course
      expect(seen.has(id), `id "${id}" used twice`).toBe(false);
      seen.add(id);
      expect(answers[id].trim(), `answer for "${id}" is empty`).not.toBe("");
      // multiple choice: exactly one option is right
      if (options) expect(options.filter((o) => isCorrect(o, answers[id])), `options of "${id}"`).toHaveLength(1);
    }
  });
});
