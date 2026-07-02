import { relations } from "drizzle-orm";
import { user } from "../../auth";
import { workspace } from "../../workspace/table";
import { client } from "../clients/table";
import { engagement, service } from "./table";

export const serviceRelations = relations(service, ({ one, many }) => ({
  workspace: one(workspace, {
    fields: [service.workspaceId],
    references: [workspace.id],
  }),
  engagements: many(engagement),
}));

export const engagementRelations = relations(engagement, ({ one }) => ({
  client: one(client, {
    fields: [engagement.clientId],
    references: [client.id],
  }),
  service: one(service, {
    fields: [engagement.serviceId],
    references: [service.id],
  }),
  owner: one(user, {
    fields: [engagement.ownerId],
    references: [user.id],
  }),
}));
