import { index, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { idColumn } from "../helpers/ids";
import { timestampColumns } from "../helpers/timestamps";
import { onboardingSessionStatusEnum } from "../enums";
import { client } from "../crm/clients/table";

/**
 * onboarding_sessions
 *
 * One row per invite token. Created by the team before sharing a link.
 * The client fills the form → responses stored as JSONB blob.
 *
 * Why JSONB for responses?
 *   The questionnaire evolves without requiring schema migrations.
 *   The team reviews the full JSON blob in Phase 2 dashboard.
 *   If specific fields need indexing later, add generated columns.
 *
 * Token strategy:
 *   - Admin generates a token (UUID or slug) and stores it here.
 *   - Token is embedded in the link: /onboarding?token=<invite_token>
 *   - One token = one client onboarding. Non-reusable by default.
 *   - Optional expiry via token_expires_at.
 */
export const onboardingSessionsTable = pgTable(
  "onboarding_sessions",
  {
    ...idColumn,

    /* ── Client Link ── */
    clientId: uuid("client_id")
      .references(() => client.id, { onDelete: "cascade" }),

    /* ── Token ── */
    inviteToken: text("invite_token").notNull().unique(),
    tokenExpiresAt: timestamp("token_expires_at", { withTimezone: true }),

    /* ── Status ── */
    status: onboardingSessionStatusEnum("status").notNull().default("pending"),

    /* ── Client identity (filled by client during form) ── */
    clientName: text("client_name"),
    clientEmail: text("client_email"),

    /* ── Onboarding Form Responses (JSONB blob) ──
     * Shape defined in: features/onboarding/types.ts
     * Contains all 8 steps as a single JSON object.
     */
    responses: jsonb("responses"),

    /* ── Meta ── */
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    reviewNotes: text("review_notes"),

    /* ── Timestamps ── */
    ...timestampColumns,
  },
  (t) => [
    index("idx_onboarding_sessions_client_id").on(t.clientId),
    index("idx_onboarding_sessions_status").on(t.status),
    index("idx_onboarding_sessions_email").on(t.clientEmail),
  ]
);

export type OnboardingSession = typeof onboardingSessionsTable.$inferSelect;
export type NewOnboardingSession = typeof onboardingSessionsTable.$inferInsert;
