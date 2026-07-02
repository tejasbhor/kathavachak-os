import { index, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "../auth";
import { idColumn } from "../helpers/ids";
import { workspace } from "../workspace/table";

// Centralized Audit Log Schema
export const auditLog = pgTable(
  "audit_log",
  {
    ...idColumn,
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    userId: text("user_id").references(() => user.id, { onDelete: "set null" }),
    action: text("action").notNull(), // CREATE, UPDATE, DELETE, APPROVE, LOGIN, LOGOUT
    entity: text("entity").notNull(), // CLIENT, ONBOARDING, DOCUMENT, SETTINGS, USER
    entityId: text("entity_id").notNull(), // UUID or string id of the modified entity
    beforeSnapshot: jsonb("before_snapshot"),
    afterSnapshot: jsonb("after_snapshot"),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("idx_audit_log_workspace_id").on(table.workspaceId),
    index("idx_audit_log_user_id").on(table.userId),
    index("idx_audit_log_entity_id").on(table.entityId),
  ]
);
