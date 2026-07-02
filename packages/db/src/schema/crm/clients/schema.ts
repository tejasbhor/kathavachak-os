import { z } from "zod";

// Zod schema for inserting a Client
export const insertClientSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  founderName: z.string().min(1, "Founder name is required"),
  email: z.string().email("Invalid email address").optional().nullable(),
  packageName: z.string().optional().nullable(),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric and hyphens"),
  status: z.enum(["lead", "active", "paused", "churned"]).optional(),
  brandConfig: z.record(z.string(), z.any()).optional(),
  becameClientAt: z.coerce.date().nullable().optional(),
  churnedAt: z.coerce.date().nullable().optional(),
  metadata: z.record(z.string(), z.any()).optional(),
});

// Zod schema for selecting a Client
export const selectClientSchema = insertClientSchema.extend({
  id: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
  createdBy: z.string().nullable(),
  updatedBy: z.string().nullable(),
  deletedAt: z.date().nullable(),
  deletedBy: z.string().nullable(),
});

// Zod schema for inserting a Client Stakeholder Contact
export const insertClientContactSchema = z.object({
  clientId: z.string().uuid(),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  role: z.string().min(1, "Role stakeholder status is required"),
  phone: z.string().nullable().optional(),
});

// Zod schema for selecting a Client Contact
export const selectClientContactSchema = insertClientContactSchema.extend({
  id: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
  createdBy: z.string().nullable(),
  updatedBy: z.string().nullable(),
  deletedAt: z.date().nullable(),
  deletedBy: z.string().nullable(),
});
