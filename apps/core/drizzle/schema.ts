import { pgTable, index, uuid, boolean, timestamp, jsonb, integer, varchar, unique, bigint } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const dg_quiz_results = pgTable("dg_quiz_results", {
	id_: uuid().default(sql`uuid_generate_v7()`).primaryKey().notNull(),
	removed_: boolean().default(false).notNull(),
	create_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_user_id_: uuid(),
	quiz_id_: uuid().notNull(),
	game_room_id_: uuid().notNull(),
	participant_id_: uuid().notNull(),
	answers_: jsonb().notNull(),
	score_: integer().default(0),
	completed_at_: timestamp({ withTimezone: true, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
}, (table) => [
	index("idx_dg_quiz_results_game_room").using("btree", table.game_room_id_.asc().nullsLast().op("uuid_ops")).where(sql`(removed_ = false)`),
	index("idx_dg_quiz_results_participant").using("btree", table.participant_id_.asc().nullsLast().op("uuid_ops")).where(sql`(removed_ = false)`),
	index("idx_dg_quiz_results_quiz").using("btree", table.quiz_id_.asc().nullsLast().op("uuid_ops")).where(sql`(removed_ = false)`),
]);

export const dg_quizzes = pgTable("dg_quizzes", {
	id_: uuid().default(sql`uuid_generate_v7()`).primaryKey().notNull(),
	removed_: boolean().default(false).notNull(),
	create_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_user_id_: uuid(),
	title_: varchar({ length: 255 }).notNull(),
	description_: varchar({ length: 255 }),
	questions_: jsonb().notNull(),
	total_points_: integer().default(0).notNull(),
	time_limit_: integer().default(60).notNull(),
	user_id_: uuid(),
	create_user_id_: uuid(),
}, (table) => [
	index("idx_dg_quizzes_create_user").using("btree", table.create_user_id_.asc().nullsLast().op("uuid_ops")).where(sql`(removed_ = false)`),
	index("idx_dg_quizzes_title").using("btree", table.title_.asc().nullsLast().op("text_ops")).where(sql`(removed_ = false)`),
	index("idx_dg_quizzes_user").using("btree", table.user_id_.asc().nullsLast().op("uuid_ops")).where(sql`(removed_ = false)`),
]);

export const dg_sessions = pgTable("dg_sessions", {
	session_id_: varchar({ length: 100 }).notNull(),
	removed_: boolean().default(false).notNull(),
	create_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_date_: timestamp({ withTimezone: true, mode: 'string' }),
	user_id_: uuid(),
	phone_: varchar({ length: 50 }),
	data_: jsonb(),
	expire_date_: timestamp({ withTimezone: true, mode: 'string' }),
	device_id_: uuid(),
});

export const dg_users = pgTable("dg_users", {
	id_: uuid().default(sql`uuid_generate_v7()`).primaryKey().notNull(),
	removed_: boolean().default(false).notNull(),
	create_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_user_id_: uuid(),
	enabled_: boolean().default(true).notNull(),
	phone_: varchar({ length: 15 }).notNull(),
	firstname_: varchar({ length: 255 }),
	lastname_: varchar({ length: 255 }),
	patronymic_: varchar({ length: 255 }),
	email_: varchar({ length: 255 }),
	school_: varchar({ length: 255 }),
	dara_id_: varchar({ length: 255 }),
	passcode_: varchar({ length: 255 }),
	thinking_style_: varchar({ length: 20 }),
}, (table) => [
	unique("dg_users_phone__key").on(table.phone_),
	unique("dg_users_email__key").on(table.email_),
]);

export const tg_users = pgTable("tg_users", {
	id_: uuid().default(sql`uuid_generate_v7()`).primaryKey().notNull(),
	removed_: boolean().default(false).notNull(),
	create_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_date_: timestamp({ withTimezone: true, mode: 'string' }),
	phone_: varchar({ length: 30 }).notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	telegram_user_id_: bigint({ mode: "number" }).notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	telegram_chat_id_: bigint({ mode: "number" }).notNull(),
	telegram_username_: varchar({ length: 100 }),
	telegram_language_code_: varchar({ length: 20 }),
	lastname_: varchar({ length: 100 }),
	firstname_: varchar({ length: 100 }),
	is_bot_: boolean().notNull(),
});

export const dg_participants = pgTable("dg_participants", {
	id_: uuid().default(sql`uuid_generate_v7()`).primaryKey().notNull(),
	removed_: boolean().default(false).notNull(),
	create_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_user_id_: uuid(),
	game_room_id_: uuid().notNull(),
	dara_id_: varchar({ length: 255 }),
	name_: varchar({ length: 255 }).notNull(),
	avatar_: varchar({ length: 255 }),
	role_: varchar({ length: 50 }).default('student'),
	score_: integer().default(0),
	answers_: jsonb().default([]),
	connected_: boolean().default(true),
	joined_at_: timestamp({ withTimezone: true, mode: 'string' }).default(sql`CURRENT_TIMESTAMP`),
}, (table) => [
	index("idx_dg_participants_dara_id").using("btree", table.dara_id_.asc().nullsLast().op("text_ops")).where(sql`(removed_ = false)`),
	index("idx_dg_participants_game_room").using("btree", table.game_room_id_.asc().nullsLast().op("uuid_ops")).where(sql`(removed_ = false)`),
]);

export const dg_game_rooms = pgTable("dg_game_rooms", {
	id_: uuid().default(sql`uuid_generate_v7()`).primaryKey().notNull(),
	removed_: boolean().default(false).notNull(),
	create_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_user_id_: uuid(),
	create_user_id_: uuid(),
	user_id_: uuid(),
	pin_: varchar({ length: 6 }).notNull(),
	quiz_id_: uuid(),
	status_: varchar({ length: 50 }).default('waiting'),
	current_question_index_: integer().default(sql`'-1'`),
	start_time_: timestamp({ withTimezone: true, mode: 'string' }),
	question_start_time_: timestamp({ withTimezone: true, mode: 'string' }),
}, (table) => [
	index("idx_dg_game_rooms_quiz").using("btree", table.quiz_id_.asc().nullsLast().op("uuid_ops")).where(sql`(removed_ = false)`),
	index("idx_dg_game_rooms_user").using("btree", table.user_id_.asc().nullsLast().op("uuid_ops")).where(sql`(removed_ = false)`),
	unique("dg_game_rooms_pin__key").on(table.pin_),
]);

export const dg_otps = pgTable("dg_otps", {
	id_: uuid().default(sql`uuid_generate_v7()`).notNull(),
	removed_: boolean().default(false).notNull(),
	create_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_date_: timestamp({ withTimezone: true, mode: 'string' }),
	modify_user_id_: uuid(),
	user_id_: uuid(),
	code_: varchar({ length: 50 }),
	success_date_: timestamp({ withTimezone: true, mode: 'string' }),
	expire_date_: timestamp({ withTimezone: true, mode: 'string' }),
	phone_: varchar({ length: 50 }),
	session_id_: varchar({ length: 100 }),
	authenticator_: varchar({ length: 30 }),
}, (table) => [
	index("dg_otps__phone__idx").using("btree", table.phone_.asc().nullsLast().op("text_ops")).where(sql`(removed_ = false)`),
	unique("dg_otps__key").on(table.id_),
]);
