--
-- PostgreSQL database dump
--

\restrict HPcbPxznaa3wHuMp3bfnMfIG5QsbDryiyO3apqod15E1NN7AwJXkQFLfvpoF4Gj

-- Dumped from database version 17.6 (Postgres.app)
-- Dumped by pg_dump version 17.6 (Postgres.app)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: pg_database_owner
--

CREATE SCHEMA if not exists public;
CREATE EXTENSION if not exists pgcrypto SCHEMA public;


ALTER SCHEMA public OWNER TO pg_database_owner;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: pg_database_owner
--

COMMENT ON SCHEMA public IS 'standard public schema';


--
-- Name: create_modify_date(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.create_modify_date() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    AS $$
BEGIN
	IF
TG_OP != 'UPDATE'
	THEN
		NEW.create_date_ := NOW();
END IF;
	NEW.modify_date_
:= NOW();
RETURN NEW;
END;
$$;


ALTER FUNCTION public.create_modify_date() OWNER TO postgres;

--
-- Name: create_user(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.create_user() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    AS $$
BEGIN
	IF
nullif(current_setting('hx.user', true), '') IS NOT NULL
	THEN
		NEW.create_user_id_ := current_setting('hx.user')::uuid;
END IF;
RETURN NEW;
END;
$$;


ALTER FUNCTION public.create_user() OWNER TO postgres;

--
-- Name: modify_user(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.modify_user() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    AS $$
BEGIN
	IF
TG_OP != 'DELETE' AND nullif(current_setting('hx.user', true), '') IS NOT NULL
	THEN
		NEW.modify_user_id_ := current_setting('hx.user')::uuid;
END IF;
RETURN NEW;
END;
$$;


ALTER FUNCTION public.modify_user() OWNER TO postgres;

--
-- Name: uuid_generate_v7(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.uuid_generate_v7() RETURNS uuid
    LANGUAGE plpgsql PARALLEL SAFE
    AS $$
DECLARE
-- The current UNIX timestamp in milliseconds
unix_time_ms CONSTANT bytea NOT NULL DEFAULT substring(int8send((extract(epoch FROM clock_timestamp()) * 1000)::bigint) from 3);

	-- The buffer used to create the UUID, starting with the UNIX timestamp and followed by random bytes
	buffer                bytea NOT NULL DEFAULT unix_time_ms || gen_random_bytes(10);
BEGIN
	-- Set most significant 4 bits of 7th byte to 7 (for UUID v7), keeping the last 4 bits unchanged
	buffer = set_byte(buffer, 6, (b'0111' || get_byte(buffer, 6)::bit(4))::bit(8)::int);

	-- Set most significant 2 bits of 9th byte to 2 (the UUID variant specified in RFC 4122), keeping the last 6 bits unchanged
	buffer = set_byte(buffer, 8, (b'10' || get_byte(buffer, 8)::bit(6))::bit(8)::int);

RETURN encode(buffer, 'hex');
END
$$;


ALTER FUNCTION public.uuid_generate_v7() OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: dg_game_rooms; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.dg_game_rooms (
    id_ uuid DEFAULT public.uuid_generate_v7() NOT NULL,
    removed_ boolean DEFAULT false NOT NULL,
    create_date_ timestamp with time zone,
    modify_date_ timestamp with time zone,
    modify_user_id_ uuid,
    create_user_id_ uuid,
    user_id_ uuid,
    pin_ character varying(6) NOT NULL,
    quiz_id_ uuid,
    status_ character varying(50) DEFAULT 'waiting'::character varying,
    current_question_index_ integer DEFAULT '-1'::integer,
    start_time_ timestamp with time zone,
    question_start_time_ timestamp with time zone
);


ALTER TABLE public.dg_game_rooms OWNER TO postgres;

--
-- Name: dg_otps; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.dg_otps (
    id_ uuid DEFAULT public.uuid_generate_v7() NOT NULL,
    removed_ boolean DEFAULT false NOT NULL,
    create_date_ timestamp with time zone,
    modify_date_ timestamp with time zone,
    modify_user_id_ uuid,
    user_id_ uuid,
    code_ character varying(50),
    success_date_ timestamp with time zone,
    expire_date_ timestamp with time zone,
    phone_ character varying(50),
    session_id_ character varying(100),
    authenticator_ character varying(30)
);


ALTER TABLE public.dg_otps OWNER TO postgres;

--
-- Name: dg_participants; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.dg_participants (
    id_ uuid DEFAULT public.uuid_generate_v7() NOT NULL,
    removed_ boolean DEFAULT false NOT NULL,
    create_date_ timestamp with time zone,
    modify_date_ timestamp with time zone,
    modify_user_id_ uuid,
    game_room_id_ uuid NOT NULL,
    dara_id_ character varying(255),
    name_ character varying(255) NOT NULL,
    avatar_ character varying(255),
    role_ character varying(50) DEFAULT 'student'::character varying,
    score_ integer DEFAULT 0,
    answers_ jsonb DEFAULT '[]'::jsonb,
    connected_ boolean DEFAULT true,
    joined_at_ timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.dg_participants OWNER TO postgres;

--
-- Name: dg_quiz_results; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.dg_quiz_results (
    id_ uuid DEFAULT public.uuid_generate_v7() NOT NULL,
    removed_ boolean DEFAULT false NOT NULL,
    create_date_ timestamp with time zone,
    modify_date_ timestamp with time zone,
    modify_user_id_ uuid,
    quiz_id_ uuid NOT NULL,
    game_room_id_ uuid NOT NULL,
    participant_id_ uuid NOT NULL,
    answers_ jsonb NOT NULL,
    score_ integer DEFAULT 0,
    completed_at_ timestamp with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.dg_quiz_results OWNER TO postgres;

--
-- Name: dg_quizzes; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.dg_quizzes (
    id_ uuid DEFAULT public.uuid_generate_v7() NOT NULL,
    removed_ boolean DEFAULT false NOT NULL,
    create_date_ timestamp with time zone,
    modify_date_ timestamp with time zone,
    modify_user_id_ uuid,
    title_ character varying(255) NOT NULL,
    description_ character varying(255),
    questions_ jsonb NOT NULL,
    total_points_ integer DEFAULT 0 NOT NULL,
    time_limit_ integer DEFAULT 60 NOT NULL,
    user_id_ uuid,
    create_user_id_ uuid
);


ALTER TABLE public.dg_quizzes OWNER TO postgres;

--
-- Name: dg_sessions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.dg_sessions (
    session_id_ character varying(100) NOT NULL,
    removed_ boolean DEFAULT false NOT NULL,
    create_date_ timestamp with time zone,
    modify_date_ timestamp with time zone,
    user_id_ uuid,
    phone_ character varying(50),
    data_ jsonb,
    expire_date_ timestamp with time zone,
    device_id_ uuid
);


ALTER TABLE public.dg_sessions OWNER TO postgres;

--
-- Name: dg_users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.dg_users (
    id_ uuid DEFAULT public.uuid_generate_v7() NOT NULL,
    removed_ boolean DEFAULT false NOT NULL,
    create_date_ timestamp with time zone,
    modify_date_ timestamp with time zone,
    modify_user_id_ uuid,
    enabled_ boolean DEFAULT true NOT NULL,
    phone_ character varying(15) NOT NULL,
    firstname_ character varying(255),
    lastname_ character varying(255),
    patronymic_ character varying(255),
    email_ character varying(255),
    school_ character varying(255),
    dara_id_ character varying(255),
    passcode_ character varying(255),
    thinking_style_ character varying(20)
);


ALTER TABLE public.dg_users OWNER TO postgres;

--
-- Name: tg_users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tg_users (
    id_ uuid DEFAULT public.uuid_generate_v7() NOT NULL,
    removed_ boolean DEFAULT false NOT NULL,
    create_date_ timestamp with time zone,
    modify_date_ timestamp with time zone,
    phone_ character varying(30) NOT NULL,
    telegram_user_id_ bigint NOT NULL,
    telegram_chat_id_ bigint NOT NULL,
    telegram_username_ character varying(100),
    telegram_language_code_ character varying(20),
    lastname_ character varying(100),
    firstname_ character varying(100),
    is_bot_ boolean NOT NULL
);


ALTER TABLE public.tg_users OWNER TO postgres;

--
-- Name: dg_game_rooms dg_game_rooms_pin__key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dg_game_rooms
    ADD CONSTRAINT dg_game_rooms_pin__key UNIQUE (pin_);


--
-- Name: dg_game_rooms dg_game_rooms_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dg_game_rooms
    ADD CONSTRAINT dg_game_rooms_pk PRIMARY KEY (id_);


--
-- Name: dg_otps dg_otps__key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dg_otps
    ADD CONSTRAINT dg_otps__key UNIQUE (id_);


--
-- Name: dg_participants dg_participants_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dg_participants
    ADD CONSTRAINT dg_participants_pk PRIMARY KEY (id_);


--
-- Name: dg_quiz_results dg_quiz_results_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dg_quiz_results
    ADD CONSTRAINT dg_quiz_results_pk PRIMARY KEY (id_);


--
-- Name: dg_quizzes dg_quizzes_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dg_quizzes
    ADD CONSTRAINT dg_quizzes_pk PRIMARY KEY (id_);


--
-- Name: dg_users dg_users_email__key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dg_users
    ADD CONSTRAINT dg_users_email__key UNIQUE (email_);


--
-- Name: dg_users dg_users_phone__key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dg_users
    ADD CONSTRAINT dg_users_phone__key UNIQUE (phone_);


--
-- Name: dg_users dg_users_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.dg_users
    ADD CONSTRAINT dg_users_pk PRIMARY KEY (id_);


--
-- Name: tg_users tg_users_pk; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tg_users
    ADD CONSTRAINT tg_users_pk PRIMARY KEY (id_);


--
-- Name: dg_otps__phone__idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX dg_otps__phone__idx ON public.dg_otps USING btree (phone_) WHERE (removed_ = false);


--
-- Name: idx_dg_game_rooms_quiz; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dg_game_rooms_quiz ON public.dg_game_rooms USING btree (quiz_id_) WHERE (removed_ = false);


--
-- Name: idx_dg_game_rooms_user; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dg_game_rooms_user ON public.dg_game_rooms USING btree (user_id_) WHERE (removed_ = false);


--
-- Name: idx_dg_participants_dara_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dg_participants_dara_id ON public.dg_participants USING btree (dara_id_) WHERE (removed_ = false);


--
-- Name: idx_dg_participants_game_room; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dg_participants_game_room ON public.dg_participants USING btree (game_room_id_) WHERE (removed_ = false);


--
-- Name: idx_dg_quiz_results_game_room; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dg_quiz_results_game_room ON public.dg_quiz_results USING btree (game_room_id_) WHERE (removed_ = false);


--
-- Name: idx_dg_quiz_results_participant; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dg_quiz_results_participant ON public.dg_quiz_results USING btree (participant_id_) WHERE (removed_ = false);


--
-- Name: idx_dg_quiz_results_quiz; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dg_quiz_results_quiz ON public.dg_quiz_results USING btree (quiz_id_) WHERE (removed_ = false);


--
-- Name: idx_dg_quizzes_create_user; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dg_quizzes_create_user ON public.dg_quizzes USING btree (create_user_id_) WHERE (removed_ = false);


--
-- Name: idx_dg_quizzes_title; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dg_quizzes_title ON public.dg_quizzes USING btree (title_) WHERE (removed_ = false);


--
-- Name: idx_dg_quizzes_user; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_dg_quizzes_user ON public.dg_quizzes USING btree (user_id_) WHERE (removed_ = false);


--
-- Name: dg_game_rooms dg_game_rooms__date; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_game_rooms__date BEFORE INSERT OR UPDATE ON public.dg_game_rooms FOR EACH ROW EXECUTE FUNCTION public.create_modify_date();


--
-- Name: dg_game_rooms dg_game_rooms__modify_user; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_game_rooms__modify_user BEFORE INSERT OR UPDATE ON public.dg_game_rooms FOR EACH ROW EXECUTE FUNCTION public.modify_user();


--
-- Name: dg_otps dg_otps__date; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_otps__date BEFORE INSERT OR UPDATE ON public.dg_otps FOR EACH ROW EXECUTE FUNCTION public.create_modify_date();


--
-- Name: dg_otps dg_otps__modify_user; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_otps__modify_user BEFORE INSERT OR UPDATE ON public.dg_otps FOR EACH ROW EXECUTE FUNCTION public.modify_user();


--
-- Name: dg_participants dg_participants__date; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_participants__date BEFORE INSERT OR UPDATE ON public.dg_participants FOR EACH ROW EXECUTE FUNCTION public.create_modify_date();


--
-- Name: dg_participants dg_participants__modify_user; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_participants__modify_user BEFORE INSERT OR UPDATE ON public.dg_participants FOR EACH ROW EXECUTE FUNCTION public.modify_user();


--
-- Name: dg_quiz_results dg_quiz_results__date; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_quiz_results__date BEFORE INSERT OR UPDATE ON public.dg_quiz_results FOR EACH ROW EXECUTE FUNCTION public.create_modify_date();


--
-- Name: dg_quiz_results dg_quiz_results__modify_user; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_quiz_results__modify_user BEFORE INSERT OR UPDATE ON public.dg_quiz_results FOR EACH ROW EXECUTE FUNCTION public.modify_user();


--
-- Name: dg_quizzes dg_quizzes__date; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_quizzes__date BEFORE INSERT OR UPDATE ON public.dg_quizzes FOR EACH ROW EXECUTE FUNCTION public.create_modify_date();


--
-- Name: dg_quizzes dg_quizzes__modify_user; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_quizzes__modify_user BEFORE INSERT OR UPDATE ON public.dg_quizzes FOR EACH ROW EXECUTE FUNCTION public.modify_user();


--
-- Name: dg_sessions dg_sessions__date; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_sessions__date BEFORE INSERT OR UPDATE ON public.dg_sessions FOR EACH ROW EXECUTE FUNCTION public.create_modify_date();


--
-- Name: dg_users dg_users__date; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_users__date BEFORE INSERT OR UPDATE ON public.dg_users FOR EACH ROW EXECUTE FUNCTION public.create_modify_date();


--
-- Name: dg_users dg_users__modify_user; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER dg_users__modify_user BEFORE INSERT OR UPDATE ON public.dg_users FOR EACH ROW EXECUTE FUNCTION public.modify_user();


--
-- Name: tg_users tg_users__date; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER tg_users__date BEFORE INSERT OR UPDATE ON public.tg_users FOR EACH ROW EXECUTE FUNCTION public.create_modify_date();


--
-- PostgreSQL database dump complete
--

\unrestrict HPcbPxznaa3wHuMp3bfnMfIG5QsbDryiyO3apqod15E1NN7AwJXkQFLfvpoF4Gj

