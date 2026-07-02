import { index, jsonb, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { clientStatusEnum } from "../../enums";
import { auditColumns } from "../../helpers/audit";
import { idColumn } from "../../helpers/ids";
import { softDeleteColumns } from "../../helpers/soft-delete";
import { timestampColumns } from "../../helpers/timestamps";
import { workspace } from "../../workspace/table";

// 1. Client Table Schema
export const client = pgTable(
  "client",
  {
    ...idColumn,
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    companyName: text("company_name").notNull(),
    founderName: text("founder_name").notNull(),
    email: text("email"),
    packageName: text("package"),
    slug: text("slug").unique().notNull(),
    status: clientStatusEnum("status").default("LEAD").notNull(),
    brandConfig: jsonb("brand_config").default({}).notNull(),
    becameClientAt: timestamp("became_client_at", { withTimezone: true }),
    churnedAt: timestamp("churned_at", { withTimezone: true }),
    metadata: jsonb("metadata").default({}).notNull(),
    ...timestampColumns,
    ...auditColumns,
    ...softDeleteColumns,
  },
  (table) => [
    index("idx_client_workspace_id").on(table.workspaceId),
  ]
);

// 2. Client Stakeholder Contacts Schema
export const clientContact = pgTable(
  "client_contact",
  {
    ...idColumn,
    clientId: uuid("client_id")
      .notNull()
      .references(() => client.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    email: text("email").notNull(),
    role: text("role").notNull(),
    phone: text("phone"),
    ...timestampColumns,
    ...auditColumns,
    ...softDeleteColumns,
  },
  (table) => [
    uniqueIndex("client_contact_client_id_email_idx").on(table.clientId, table.email),
    index("idx_client_contact_client_id").on(table.clientId),
  ],
);
