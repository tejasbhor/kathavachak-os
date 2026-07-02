import { relations } from "drizzle-orm";
import { workspace } from "../../workspace/table";
import { client, clientContact } from "./table";

export const clientRelations = relations(client, ({ one, many }) => ({
  workspace: one(workspace, {
    fields: [client.workspaceId],
    references: [workspace.id],
  }),
  contacts: many(clientContact),
}));

export const clientContactRelations = relations(clientContact, ({ one }) => ({
  client: one(client, {
    fields: [clientContact.clientId],
    references: [client.id],
  }),
}));
