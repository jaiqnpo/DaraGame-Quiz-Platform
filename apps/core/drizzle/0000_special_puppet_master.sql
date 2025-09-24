-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE "dg_users" (
	"id_" uuid PRIMARY KEY DEFAULT uuid_generate_v7() NOT NULL,
	"removed_" boolean DEFAULT false NOT NULL,
	"create_date_" timestamp with time zone,
	"modify_date_" timestamp with time zone,
	"modify_user_id_" uuid,
	"enabled_" boolean DEFAULT true NOT NULL,
	"phone_" varchar(15) NOT NULL,
	"firstname_" varchar(255),
	"lastname_" varchar(255),
	"patronymic_" varchar(255),
	"email_" varchar(255) NOT NULL,
	"school_" varchar(255),
	"password_hash_" varchar(255) NOT NULL,
	"dara_id_" varchar(255),
	"passcode_" varchar(255),
	"thinking_style_" varchar(20),
	CONSTRAINT "dg_users_phone__key" UNIQUE("phone_"),
	CONSTRAINT "dg_users_email__key" UNIQUE("email_")
);
--> statement-breakpoint
CREATE TABLE "dg_quizzes" (
	"id_" uuid PRIMARY KEY DEFAULT uuid_generate_v7() NOT NULL,
	"removed_" boolean DEFAULT false NOT NULL,
	"create_date_" timestamp with time zone,
	"modify_date_" timestamp with time zone,
	"modify_user_id_" uuid,
	"title_" varchar(255) NOT NULL,
	"description_" varchar(255),
	"questions_" jsonb NOT NULL,
	"total_points_" integer DEFAULT 0 NOT NULL,
	"time_limit_" integer DEFAULT 60 NOT NULL,
	"user_id_" uuid,
	"create_user_id_" uuid
);
--> statement-breakpoint
CREATE TABLE "dg_game_rooms" (
	"id_" uuid PRIMARY KEY DEFAULT uuid_generate_v7() NOT NULL,
	"removed_" boolean DEFAULT false NOT NULL,
	"create_date_" timestamp with time zone,
	"modify_date_" timestamp with time zone,
	"modify_user_id_" uuid,
	"create_user_id_" uuid,
	"user_id_" uuid,
	"pin_" varchar(6) NOT NULL,
	"quiz_id_" uuid,
	"status_" varchar(50) DEFAULT 'waiting',
	"current_question_index_" integer DEFAULT '-1',
	"start_time_" timestamp with time zone,
	"question_start_time_" timestamp with time zone,
	CONSTRAINT "dg_game_rooms_pin__key" UNIQUE("pin_")
);
--> statement-breakpoint
CREATE TABLE "dg_participants" (
	"id_" uuid PRIMARY KEY DEFAULT uuid_generate_v7() NOT NULL,
	"removed_" boolean DEFAULT false NOT NULL,
	"create_date_" timestamp with time zone,
	"modify_date_" timestamp with time zone,
	"modify_user_id_" uuid,
	"game_room_id_" uuid NOT NULL,
	"dara_id_" varchar(255),
	"name_" varchar(255) NOT NULL,
	"avatar_" varchar(255),
	"role_" varchar(50) DEFAULT 'student',
	"score_" integer DEFAULT 0,
	"answers_" jsonb DEFAULT '[]'::jsonb,
	"connected_" boolean DEFAULT true,
	"joined_at_" timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE TABLE "dg_quiz_results" (
	"id_" uuid PRIMARY KEY DEFAULT uuid_generate_v7() NOT NULL,
	"removed_" boolean DEFAULT false NOT NULL,
	"create_date_" timestamp with time zone,
	"modify_date_" timestamp with time zone,
	"modify_user_id_" uuid,
	"quiz_id_" uuid NOT NULL,
	"game_room_id_" uuid NOT NULL,
	"participant_id_" uuid NOT NULL,
	"answers_" jsonb NOT NULL,
	"score_" integer DEFAULT 0,
	"completed_at_" timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE INDEX "idx_dg_users_dara_id" ON "dg_users" USING btree ("dara_id_" text_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_users_enabled_removed" ON "dg_users" USING btree ("enabled_" bool_ops,"removed_" bool_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_quizzes_create_user" ON "dg_quizzes" USING btree ("create_user_id_" uuid_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_quizzes_title" ON "dg_quizzes" USING btree ("title_" text_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_quizzes_user" ON "dg_quizzes" USING btree ("user_id_" uuid_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_game_rooms_quiz" ON "dg_game_rooms" USING btree ("quiz_id_" uuid_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_game_rooms_user" ON "dg_game_rooms" USING btree ("user_id_" uuid_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_participants_dara_id" ON "dg_participants" USING btree ("dara_id_" text_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_participants_game_room" ON "dg_participants" USING btree ("game_room_id_" uuid_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_quiz_results_game_room" ON "dg_quiz_results" USING btree ("game_room_id_" uuid_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_quiz_results_participant" ON "dg_quiz_results" USING btree ("participant_id_" uuid_ops) WHERE (removed_ = false);--> statement-breakpoint
CREATE INDEX "idx_dg_quiz_results_quiz" ON "dg_quiz_results" USING btree ("quiz_id_" uuid_ops) WHERE (removed_ = false);
*/