-- Hand-edited: existing rows have ids like "intro-bit"; split them into course "intro" + question "bit".
ALTER TABLE "progress" ADD COLUMN "course" text;--> statement-breakpoint
UPDATE "progress" SET "course" = split_part("question_id", '-', 1), "question_id" = substr("question_id", strpos("question_id", '-') + 1);--> statement-breakpoint
ALTER TABLE "progress" ALTER COLUMN "course" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "progress" DROP CONSTRAINT "progress_user_id_question_id_pk";--> statement-breakpoint
ALTER TABLE "progress" ADD CONSTRAINT "progress_user_id_course_question_id_pk" PRIMARY KEY("user_id","course","question_id");
