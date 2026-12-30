ALTER TABLE "challenge_month" ADD COLUMN "theme_picked_by" text;--> statement-breakpoint
ALTER TABLE "challenge_month" ADD COLUMN "theme_locked" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "challenge_month" ADD CONSTRAINT "challenge_month_theme_picked_by_user_id_fk" FOREIGN KEY ("theme_picked_by") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;