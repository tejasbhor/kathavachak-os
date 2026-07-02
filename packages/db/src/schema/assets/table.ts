import { index, integer, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { client } from "../crm/clients/table";
import { engagement } from "../crm/engagements/table";
import { document } from "../documents/table";
import { auditColumns } from "../helpers/audit";
import { idColumn } from "../helpers/ids";
import { softDeleteColumns } from "../helpers/soft-delete";
import { timestampColumns } from "../helpers/timestamps";
import { workspace } from "../workspace/table";

// 1. Asset Table
export const asset = pgTable(
  "asset",
  {
    ...idColumn,
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    url: text("url").notNull(),
    fileType: text("file_type").notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    clientId: uuid("client_id").references(() => client.id, { onDelete: "cascade" }),
    engagementId: uuid("engagement_id").references(() => engagement.id, {
      onDelete: "cascade",
    }),
    documentId: uuid("document_id").references(() => document.id, {
      onDelete: "cascade",
    }),
    // Kept as plain UUID for now to prevent FK failures prior to Phase 3.2
    deliverableId: uuid("deliverable_id"),
    ...timestampColumns,
    ...auditColumns,
    ...softDeleteColumns,
  },
  (table) => [
    index("idx_asset_workspace_id").on(table.workspaceId),
    index("idx_asset_client_id").on(table.clientId),
    index("idx_asset_engagement_id").on(table.engagementId),
    index("idx_asset_document_id").on(table.documentId),
    index("idx_asset_deliverable_id").on(table.deliverableId),
  ]
);
