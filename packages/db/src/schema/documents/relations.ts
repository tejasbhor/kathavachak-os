import { relations } from "drizzle-orm";
import { user } from "../auth";
import { client } from "../crm/clients/table";
import { engagement } from "../crm/engagements/table";
import { workspace } from "../workspace/table";
import { document, documentRevision } from "./table";

export const documentRelations = relations(document, ({ one, many }) => ({
  workspace: one(workspace, {
    fields: [document.workspaceId],
    references: [workspace.id],
  }),
  client: one(client, {
    fields: [document.clientId],
    references: [client.id],
  }),
  engagement: one(engagement, {
    fields: [document.engagementId],
    references: [engagement.id],
  }),
  revisions: many(documentRevision),
}));

export const documentRevisionRelations = relations(documentRevision, ({ one }) => ({
  document: one(document, {
    fields: [documentRevision.documentId],
    references: [document.id],
  }),
  creator: one(user, {
    fields: [documentRevision.createdBy],
    references: [user.id],
  }),
}));
