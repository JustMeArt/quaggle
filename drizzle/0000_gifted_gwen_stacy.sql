CREATE TABLE "progress" (
	"user_id" text NOT NULL,
	"question_id" text NOT NULL,
	"solved" boolean DEFAULT false NOT NULL,
	CONSTRAINT "progress_user_id_question_id_pk" PRIMARY KEY("user_id","question_id")
);
