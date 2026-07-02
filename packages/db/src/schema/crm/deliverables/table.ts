import { index, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "../../auth";
import { deliverableStatusEnum } from "../../enums";
import { auditColumns } from "../../helpers/audit";
import { idColumn } from "../../helpers/ids";
import { softDeleteColumns } from "../../helpers/soft-delete";
import { timestampColumns } from "../../helpers/timestamps";
import { engagement } from "../engagements/table";
import { workspace } from "../../workspace/table";

// Deliverable Table Schema
export const deliverable = pgTable(
  "deliverable",
  {
    ...idColumn,
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    engagementId: uuid("engagement_id")
      .notNull()
      .references(() => engagement.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    status: deliverableStatusEnum("status").default("PENDING").notNull(),
    deadline: timestamp("deadline", { withTimezone: true }),
    assignedTo: text("assigned_to").references(() => user.id, { onDelete: "set null" }),
    type: text("type").notNull(), // strategy, pack, copy, graphic, video, etc.
    metadata: jsonb("metadata").default({}).notNull(),
    ...timestampColumns,
    ...auditColumns,
    ...softDeleteColumns,
  },
  (table) => [
    index("idx_deliverable_workspace_id").on(table.workspaceId),
    index("idx_deliverable_engagement_id").on(table.engagementId),
    index("idx_deliverable_assigned_to").on(table.assignedTo),
  ]
);
