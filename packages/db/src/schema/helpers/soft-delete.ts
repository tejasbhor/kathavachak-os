import { text, timestamp } from "drizzle-orm/pg-core";
import { user } from "../auth";

export const softDeleteColumns = {
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  deletedBy: text("deleted_by").references(() => user.id, { onDelete: "set null" }),
};
