-- initial schema — AmpliFit
-- Portado desde src/lib/db/schema.ts (Drizzle). Tablas en public.
-- La app accede como amplify_admin (server-side, better-auth + chequeos de rol),
-- que bypassea RLS. Habilitamos RLS sin políticas: el Data API (PostgREST) no
-- expone estas tablas a roles anon/authenticated, mientras la app sigue con acceso total.

CREATE TYPE "public"."muscle_group" AS ENUM('chest', 'back', 'shoulders', 'arms', 'legs', 'core', 'cardio', 'full_body');
CREATE TYPE "public"."plan_category" AS ENUM('calentamiento', 'funcional', 'musculación');

CREATE TABLE "account" (
	"id" text PRIMARY KEY NOT NULL,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" text NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp,
	"refresh_token_expires_at" timestamp,
	"scope" text,
	"password" text,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp NOT NULL
);

CREATE TABLE "attendance" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"client_id" text NOT NULL,
	"date" timestamp NOT NULL,
	"present" boolean DEFAULT true NOT NULL,
	"notes" text
);

CREATE TABLE "body_weight" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"client_id" text NOT NULL,
	"weight_kg" numeric(5, 2) NOT NULL,
	"recorded_at" timestamp DEFAULT now() NOT NULL,
	"notes" text
);

CREATE TABLE "class_slot" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"day_of_week" integer NOT NULL,
	"start_time" text NOT NULL,
	"type" text NOT NULL,
	"max_capacity" integer
);

CREATE TABLE "client_day_block" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"client_id" text NOT NULL,
	"day_of_week" integer NOT NULL,
	"plan_day_id" uuid NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "client_day_exercise" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"client_id" text NOT NULL,
	"day_of_week" integer NOT NULL,
	"exercise_id" uuid NOT NULL,
	"sets" integer DEFAULT 3 NOT NULL,
	"reps" text DEFAULT '10' NOT NULL,
	"rest_seconds" integer,
	"notes" text,
	"order_index" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "exercise" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"muscle_group" "muscle_group" DEFAULT 'full_body' NOT NULL,
	"image_url" text,
	"video_url" text,
	"difficulty" text DEFAULT 'intermediate',
	"is_stretch" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "exercise_log" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workout_log_id" uuid NOT NULL,
	"plan_exercise_id" uuid,
	"exercise_id" uuid,
	"sets_done" integer,
	"reps_done" text,
	"weight_kg" numeric(6, 2),
	"notes" text
);

CREATE TABLE "notification" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"from_id" text NOT NULL,
	"to_id" text,
	"body" text NOT NULL,
	"type" text,
	"sent_at" timestamp DEFAULT now() NOT NULL,
	"read_at" timestamp
);

CREATE TABLE "plan" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"category" text DEFAULT 'musculación' NOT NULL,
	"days_per_week" integer DEFAULT 3 NOT NULL,
	"audience" text,
	"frequency" text,
	"duration_weeks" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "plan_assignment" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"plan_id" uuid NOT NULL,
	"client_id" text NOT NULL,
	"start_date" timestamp DEFAULT now() NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"trainer_notes" text,
	"day_schedule" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "plan_day" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"plan_id" uuid NOT NULL,
	"day_number" integer NOT NULL,
	"name" text,
	"day_of_week" integer
);

CREATE TABLE "plan_exercise" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"plan_day_id" uuid NOT NULL,
	"exercise_id" uuid NOT NULL,
	"section" text DEFAULT 'main' NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"sets" integer DEFAULT 3 NOT NULL,
	"reps" text DEFAULT '10' NOT NULL,
	"weight_kg" numeric(6, 2),
	"rest_seconds" integer DEFAULT 90,
	"notes" text
);

CREATE TABLE "session" (
	"id" text PRIMARY KEY NOT NULL,
	"expires_at" timestamp NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" text NOT NULL,
	CONSTRAINT "session_token_unique" UNIQUE("token")
);

CREATE TABLE "slot_enrollment" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slot_id" uuid NOT NULL,
	"client_id" text NOT NULL,
	"enrolled_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "user" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"role" text DEFAULT 'client' NOT NULL,
	"approved" boolean DEFAULT false NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"gender" text,
	"membership_type" text,
	"membership_renews_at" timestamp,
	"membership_paid_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);

CREATE TABLE "verification" (
	"id" text PRIMARY KEY NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp,
	"updated_at" timestamp
);

CREATE TABLE "workout_log" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"client_id" text NOT NULL,
	"assignment_id" uuid,
	"plan_day_id" uuid,
	"logged_at" timestamp DEFAULT now() NOT NULL,
	"notes" text
);

ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "attendance" ADD CONSTRAINT "attendance_client_id_user_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "body_weight" ADD CONSTRAINT "body_weight_client_id_user_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "client_day_block" ADD CONSTRAINT "client_day_block_client_id_user_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "client_day_block" ADD CONSTRAINT "client_day_block_plan_day_id_plan_day_id_fk" FOREIGN KEY ("plan_day_id") REFERENCES "public"."plan_day"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "client_day_exercise" ADD CONSTRAINT "client_day_exercise_client_id_user_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "client_day_exercise" ADD CONSTRAINT "client_day_exercise_exercise_id_exercise_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "public"."exercise"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "exercise_log" ADD CONSTRAINT "exercise_log_workout_log_id_workout_log_id_fk" FOREIGN KEY ("workout_log_id") REFERENCES "public"."workout_log"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "exercise_log" ADD CONSTRAINT "exercise_log_plan_exercise_id_plan_exercise_id_fk" FOREIGN KEY ("plan_exercise_id") REFERENCES "public"."plan_exercise"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "exercise_log" ADD CONSTRAINT "exercise_log_exercise_id_exercise_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "public"."exercise"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "notification" ADD CONSTRAINT "notification_from_id_user_id_fk" FOREIGN KEY ("from_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "notification" ADD CONSTRAINT "notification_to_id_user_id_fk" FOREIGN KEY ("to_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "plan_assignment" ADD CONSTRAINT "plan_assignment_plan_id_plan_id_fk" FOREIGN KEY ("plan_id") REFERENCES "public"."plan"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "plan_assignment" ADD CONSTRAINT "plan_assignment_client_id_user_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "plan_day" ADD CONSTRAINT "plan_day_plan_id_plan_id_fk" FOREIGN KEY ("plan_id") REFERENCES "public"."plan"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "plan_exercise" ADD CONSTRAINT "plan_exercise_plan_day_id_plan_day_id_fk" FOREIGN KEY ("plan_day_id") REFERENCES "public"."plan_day"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "plan_exercise" ADD CONSTRAINT "plan_exercise_exercise_id_exercise_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "public"."exercise"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "slot_enrollment" ADD CONSTRAINT "slot_enrollment_slot_id_class_slot_id_fk" FOREIGN KEY ("slot_id") REFERENCES "public"."class_slot"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "slot_enrollment" ADD CONSTRAINT "slot_enrollment_client_id_user_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "workout_log" ADD CONSTRAINT "workout_log_client_id_user_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "workout_log" ADD CONSTRAINT "workout_log_assignment_id_plan_assignment_id_fk" FOREIGN KEY ("assignment_id") REFERENCES "public"."plan_assignment"("id") ON DELETE no action ON UPDATE no action;
ALTER TABLE "workout_log" ADD CONSTRAINT "workout_log_plan_day_id_plan_day_id_fk" FOREIGN KEY ("plan_day_id") REFERENCES "public"."plan_day"("id") ON DELETE no action ON UPDATE no action;

-- Row Level Security: habilitada en todas las tablas (sin políticas → el Data API
-- no las expone; amplify_admin, que usa la app, bypassea RLS).
ALTER TABLE "account" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "attendance" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "body_weight" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "class_slot" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "client_day_block" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "client_day_exercise" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "exercise" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "exercise_log" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "notification" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "plan" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "plan_assignment" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "plan_day" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "plan_exercise" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "session" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "slot_enrollment" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "user" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "verification" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "workout_log" ENABLE ROW LEVEL SECURITY;
