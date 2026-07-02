import { z } from "zod";

export const insertDocumentSchema = z.object({
  workspaceId: z.string().uuid(),
  clientId: z.string().uuid(),
  engagementId: z.string().uuid().nullable().optional(),
  type: z.enum(["welcome_letter", "proposal", "agreement", "nda", "invoice", "receipt"]),
  status: z.enum(["draft", "under_review", "approved", "locked", "archived"]).optional(),
  templateId: z.string().min(1, "Template ID identifier is required"),
  templateVersion: z.string().min(1, "Template version parameter is required"),
  payload: z.record(z.string(), z.any()).optional(),
  shareToken: z.string().nullable().optional(),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric and hyphens"),
});

export const selectDocumentSchema = insertDocumentSchema.extend({
  id: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
  createdBy: z.string().nullable(),
  updatedBy: z.string().nullable(),
  deletedAt: z.date().nullable(),
  deletedBy: z.string().nullable(),
});

export const insertDocumentRevisionSchema = z.object({
  documentId: z.string().uuid(),
  payloadSnapshot: z.record(z.string(), z.any()),
});

export const selectDocumentRevisionSchema = insertDocumentRevisionSchema.extend({
  id: z.string().uuid(),
  createdAt: z.date(),
  createdBy: z.string().nullable(),
});
