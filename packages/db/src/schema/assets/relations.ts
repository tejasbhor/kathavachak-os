import { relations } from "drizzle-orm";
import { client } from "../crm/clients/table";
import { engagement } from "../crm/engagements/table";
import { document } from "../documents/table";
import { workspace } from "../workspace/table";
import { asset } from "./table";

export const assetRelations = relations(asset, ({ one }) => ({
  workspace: one(workspace, {
    fields: [asset.workspaceId],
    references: [workspace.id],
  }),
  client: one(client, {
    fields: [asset.clientId],
    references: [client.id],
  }),
  engagement: one(engagement, {
    fields: [asset.engagementId],
    references: [engagement.id],
  }),
  document: one(document, {
    fields: [asset.documentId],
    references: [document.id],
  }),
}));
