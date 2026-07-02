import { jsonb, pgTable, primaryKey, text, uuid } from "drizzle-orm/pg-core";
import { user } from "../auth";
import { auditColumns } from "../helpers/audit";
import { idColumn } from "../helpers/ids";
import { softDeleteColumns } from "../helpers/soft-delete";
import { timestampColumns } from "../helpers/timestamps";

// 1. Workspace Table
export const workspace = pgTable("workspace", {
  ...idColumn,
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(),
  brandConfig: jsonb("brand_config").default({}).notNull(),
  ...timestampColumns,
  ...auditColumns,
  ...softDeleteColumns,
});

// 2. Workspace Member Join Table (Many-to-Many mapping users to workspaces)
export const workspaceMember = pgTable(
  "workspace_member",
  {
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspace.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    role: text("role").notNull(), // owner, admin, member
    ...timestampColumns,
    ...auditColumns,
  },
  (table) => [
    primaryKey({
      name: "workspace_member_workspace_id_user_id_pk",
      columns: [table.workspaceId, table.userId],
    }),
  ],
);
