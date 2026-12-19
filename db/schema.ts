import { boolean, pgTable, primaryKey, text } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

// One row per user and question. solved only ever goes false -> true.
export const progress = pgTable(
  "progress",
  {
    // deleting a user deletes their progress too
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    questionId: text("question_id").notNull(),
    solved: boolean("solved").notNull().default(false),
  },
  (t) => [primaryKey({ columns: [t.userId, t.questionId] })],
);
