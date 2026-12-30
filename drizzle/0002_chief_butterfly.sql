CREATE TABLE "challenge_month" (
	"month" text PRIMARY KEY NOT NULL,
	"theme" text NOT NULL,
	"submit_opens" timestamp with time zone NOT NULL,
	"submit_closes" timestamp with time zone NOT NULL,
	"vote_closes" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pending_upload" (
	"pathname" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"month" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "photo" (
	"id" text PRIMARY KEY NOT NULL,
	"month" text NOT NULL,
	"user_id" text NOT NULL,
	"web_path" text NOT NULL,
	"thumb_path" text NOT NULL,
	"width" integer NOT NULL,
	"height" integer NOT NULL,
	"taken_on_phone" boolean DEFAULT false NOT NULL,
	"edited" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "pending_upload" ADD CONSTRAINT "pending_upload_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "photo" ADD CONSTRAINT "photo_month_challenge_month_month_fk" FOREIGN KEY ("month") REFERENCES "public"."challenge_month"("month") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "photo" ADD CONSTRAINT "photo_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "photo_month_user_idx" ON "photo" USING btree ("month","user_id");