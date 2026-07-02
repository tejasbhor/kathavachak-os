import { pgEnum } from "drizzle-orm/pg-core";

export const clientStatusEnum = pgEnum("client_status", [
  "LEAD",
  "INVITED",
  "ONBOARDING",
  "UNDER_REVIEW",
  "ACTIVE",
  "PAUSED",
  "COMPLETED",
  "CHURNED",
]);

export const deliverableStatusEnum = pgEnum("deliverable_status", [
  "PENDING",
  "IN_PROGRESS",
  "REVIEW",
  "APPROVED",
  "COMPLETED",
  "BLOCKED",
  "CANCELLED",
]);

export const engagementStatusEnum = pgEnum("engagement_status", [
  "lead",
  "proposal",
  "active",
  "completed",
  "churned",
]);
export const documentTypeEnum = pgEnum("document_type", [
  "welcome_letter",
  "proposal",
  "agreement",
  "nda",
  "invoice",
  "receipt",
]);
export const documentStatusEnum = pgEnum("document_status", [
  "draft",
  "under_review",
  "approved",
  "locked",
  "archived",
]);

export const onboardingSessionStatusEnum = pgEnum("onboarding_session_status", [
  "pending",   // token created, not yet started
  "draft",     // in progress (form partially filled)
  "submitted", // completed and submitted
  "approved",  // reviewed and approved by team
  "rejected",  // rejected by team
]);

export const userRoleEnum = pgEnum("user_role", [
  "SUPER_ADMIN",
  "ADMIN",
  "CLIENT_SUCCESS",
  "CONTENT_MANAGER",
  "CONTENT_WRITER",
  "VIDEO_EDITOR",
  "GRAPHIC_DESIGNER",
  "BUSINESS_DEVELOPMENT",
  "FINANCE",
  "CLIENT",
]);

export const userStatusEnum = pgEnum("user_status", [
  "active",
  "inactive",
  "invited",
  "suspended",
]);

