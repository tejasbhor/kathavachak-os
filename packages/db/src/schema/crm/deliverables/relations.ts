import { relations } from "drizzle-orm";
import { user } from "../../auth";
import { workspace } from "../../workspace/table";
import { engagement } from "../engagements/table";
import { deliverable } from "./table";

export const deliverableRelations = relations(deliverable, ({ one }) => ({
  workspace: one(workspace, {
    fields: [deliverable.workspaceId],
    references: [workspace.id],
  }),
  engagement: one(engagement, {
    fields: [deliverable.engagementId],
    references: [engagement.id],
  }),
  assignee: one(user, {
    fields: [deliverable.assignedTo],
    references: [user.id],
  }),
}));
