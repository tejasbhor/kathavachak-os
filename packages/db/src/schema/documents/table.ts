import { index, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "../auth";
import { client } from "../crm/clients/table";
import { engagement } from "../crm/engagements/table";
import { documentStatusEnum, documentTypeEnum } from "../enums";
import { auditColumns } from "../helpers/audit";
import { idColumn } from "../helpers/ids";
import { softDeleteColumns } from "../helpers/soft-delete";
import { timestampColumns } from "../helpers/timestamps";
import { workspace } from "../workspace/table";

// 1. Document Table
export const document = pgTable(
  "document",
  {
    ...idColumn,
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    clientId: uuid("client_id")
      .notNull()
      .references(() => client.id, { onDelete: "cascade" }),
    engagementId: uuid("engagement_id").references(() => engagement.id, {
      onDelete: "set null",
    }),
    type: documentTypeEnum("type").notNull(),
    status: documentStatusEnum("status").default("draft").notNull(),
    templateId: text("template_id").notNull(),
    templateVersion: text("template_version").notNull(),
    payload: jsonb("payload").default({}).notNull(),
    shareToken: text("share_token").unique(),
    slug: text("slug").unique().notNull(),
    ...timestampColumns,
    ...auditColumns,
    ...softDeleteColumns,
  },
  (table) => [
    index("idx_document_workspace_id").on(table.workspaceId),
    index("idx_document_client_id").on(table.clientId),
    index("idx_document_engagement_id").on(table.engagementId),
  ]
);

// 2. Document Revision Snapshot Table
export const documentRevision = pgTable(
  "document_revision",
  {
    ...idColumn,
    documentId: uuid("document_id")
      .notNull()
      .references(() => document.id, { onDelete: "cascade" }),
    payloadSnapshot: jsonb("payload_snapshot").default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    createdBy: text("created_by").references(() => user.id, { onDelete: "set null" }),
  },
  (table) => [
    index("idx_document_revision_document_id").on(table.documentId),
  ]
);
