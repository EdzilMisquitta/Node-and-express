CREATE TABLE "books" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text,
	"authorID" uuid NOT NULL
);
--> statement-breakpoint
CREATE TABLE "authors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"firstname" varchar(255) NOT NULL,
	"lastname" varchar(255) NOT NULL,
	"email" varchar(80) NOT NULL,
	CONSTRAINT "authors_id_unique" UNIQUE("id"),
	CONSTRAINT "authors_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "books" ADD CONSTRAINT "books_authorID_authors_id_fk" FOREIGN KEY ("authorID") REFERENCES "public"."authors"("id") ON DELETE no action ON UPDATE no action;