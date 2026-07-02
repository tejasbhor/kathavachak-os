import { z } from "zod";

export const insertAssetSchema = z.object({
  workspaceId: z.string().uuid(),
  name: z.string().min(1, "Asset name is required"),
  url: z.string().url("Invalid asset file URL link"),
  fileType: z.string().min(1, "File mime-type is required"),
  sizeBytes: z.number().int().nonnegative("File size in bytes must be non-negative"),
  clientId: z.string().uuid().nullable().optional(),
  engagementId: z.string().uuid().nullable().optional(),
  documentId: z.string().uuid().nullable().optional(),
  deliverableId: z.string().uuid().nullable().optional(),
});

export const selectAssetSchema = insertAssetSchema.extend({
  id: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
  createdBy: z.string().nullable(),
  updatedBy: z.string().nullable(),
  deletedAt: z.date().nullable(),
  deletedBy: z.string().nullable(),
});
