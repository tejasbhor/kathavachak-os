import { index, integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "../../auth";
import { engagementStatusEnum } from "../../enums";
import { auditColumns } from "../../helpers/audit";
import { idColumn } from "../../helpers/ids";
import { softDeleteColumns } from "../../helpers/soft-delete";
import { timestampColumns } from "../../helpers/timestamps";
import { workspace } from "../../workspace/table";
import { client } from "../clients/table";

// 1. Service Definition Schema
export const service = pgTable(
  "service",
  {
    ...idColumn,
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    description: text("description"),
    code: text("code").unique().notNull(),
    // Maintained as plain UUID for now to prevent FK failures prior to Phase 3.5
    workflowTemplateId: uuid("workflow_template_id"),
    ...timestampColumns,
    ...auditColumns,
    ...softDeleteColumns,
  },
  (table) => [
    index("idx_service_workspace_id").on(table.workspaceId),
  ]
);

// 2. Engagement Contract Schema
export const engagement = pgTable(
  "engagement",
  {
    ...idColumn,
    clientId: uuid("client_id")
      .notNull()
      .references(() => client.id, { onDelete: "cascade" }),
    serviceId: uuid("service_id")
      .notNull()
      .references(() => service.id, { onDelete: "restrict" }),
    ownerId: text("owner_id").references(() => user.id, { onDelete: "set null" }),
    status: engagementStatusEnum("status").default("lead").notNull(),
    reference: text("reference").unique().notNull(),
    pricingModel: text("pricing_model").notNull(), // flat, retainer
    billingInterval: text("billing_interval").notNull(), // one_time, monthly
    amountCents: integer("amount_cents").notNull(),
    startDate: timestamp("start_date", { withTimezone: true }),
    endDate: timestamp("end_date", { withTimezone: true }),
    ...timestampColumns,
    ...auditColumns,
    ...softDeleteColumns,
  },
  (table) => [
    index("idx_engagement_client_id").on(table.clientId),
    index("idx_engagement_service_id").on(table.serviceId),
    index("idx_engagement_owner_id").on(table.ownerId),
  ]
);
