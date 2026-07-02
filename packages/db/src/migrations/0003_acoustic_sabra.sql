ALTER TABLE "project" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "project" CASCADE;--> statement-breakpoint
ALTER TABLE "engagement" DROP CONSTRAINT "engagement_project_id_project_id_fk";
--> statement-breakpoint
ALTER TABLE "engagement" DROP COLUMN "project_id";