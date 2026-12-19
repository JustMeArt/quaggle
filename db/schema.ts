import { boolean, pgTable, primaryKey, text, timestamp, unique } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

// One row per user, course and question. solved only ever goes false -> true.
export const progress = pgTable(
  "progress",
  {
    // deleting a user deletes their progress too
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    course: text("course").notNull(),
    // id from the lesson's <Question id="...">, unique within its course
    questionId: text("question_id").notNull(),
    solved: boolean("solved").notNull().default(false),
  },
  (t) => [primaryKey({ columns: [t.userId, t.course, t.questionId] })],
);

// One row per user and course, created when they claim it. The random id is the public link.
export const certificate = pgTable(
  "certificate",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    course: text("course").notNull(),
    // typed in when claiming, so it can differ from the GitHub name
    name: text("name").notNull(),
    issuedAt: timestamp("issued_at").notNull().defaultNow(),
  },
  (t) => [unique().on(t.userId, t.course)],
);
