import { boolean, pgTable, primaryKey, text } from "drizzle-orm/pg-core";

// One row per user and question. solved only ever goes false -> true.
export const progress = pgTable(
  "progress",
  {
    // ponytail: dummy id until login (step 5) gives real user ids
    userId: text("user_id").notNull(),
    questionId: text("question_id").notNull(),
    solved: boolean("solved").notNull().default(false),
  },
  (t) => [primaryKey({ columns: [t.userId, t.questionId] })],
);
