import { z } from "zod";

export const insertDeliverableSchema = z.object({
  workspaceId: z.string().uuid(),
  engagementId: z.string().uuid(),
  title: z.string().min(1, "Deliverable title is required"),
  status: z.enum([
    "PENDING",
    "IN_PROGRESS",
    "REVIEW",
    "APPROVED",
    "COMPLETED",
    "BLOCKED",
    "CANCELLED",
  ]).optional(),
  deadline: z.date().optional().nullable(),
  assignedTo: z.string().optional().nullable(),
  type: z.string().min(1, "Deliverable type is required"),
  metadata: z.record(z.string(), z.any()).optional(),
});

export const selectDeliverableSchema = insertDeliverableSchema.extend({
  id: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
  createdBy: z.string().nullable(),
  updatedBy: z.string().nullable(),
  deletedAt: z.date().nullable(),
  deletedBy: z.string().nullable(),
});
