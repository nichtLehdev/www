CREATE TABLE "vote" (
	"month" text NOT NULL,
	"voter_id" text NOT NULL,
	"photo_id" text NOT NULL,
	"points" integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE "vote" ADD CONSTRAINT "vote_month_challenge_month_month_fk" FOREIGN KEY ("month") REFERENCES "public"."challenge_month"("month") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vote" ADD CONSTRAINT "vote_voter_id_user_id_fk" FOREIGN KEY ("voter_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vote" ADD CONSTRAINT "vote_photo_id_photo_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."photo"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "vote_voter_photo_idx" ON "vote" USING btree ("voter_id","photo_id");--> statement-breakpoint
CREATE UNIQUE INDEX "vote_voter_points_idx" ON "vote" USING btree ("month","voter_id","points");