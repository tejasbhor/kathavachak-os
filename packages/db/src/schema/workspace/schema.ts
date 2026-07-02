import { z } from "zod";

export const insertWorkspaceSchema = z.object({
  name: z.string().min(1, "Workspace name is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric and hyphens"),
  brandConfig: z.record(z.string(), z.any()).optional(),
});

export const selectWorkspaceSchema = insertWorkspaceSchema.extend({
  id: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
  createdBy: z.string().nullable(),
  updatedBy: z.string().nullable(),
  deletedAt: z.date().nullable(),
  deletedBy: z.string().nullable(),
});

export const insertWorkspaceMemberSchema = z.object({
  workspaceId: z.string().uuid(),
  userId: z.string().min(1, "User ID is required"),
  role: z.string().min(1, "Role is required"),
});

export const selectWorkspaceMemberSchema = insertWorkspaceMemberSchema.extend({
  createdAt: z.date(),
  updatedAt: z.date(),
  createdBy: z.string().nullable(),
  updatedBy: z.string().nullable(),
});
