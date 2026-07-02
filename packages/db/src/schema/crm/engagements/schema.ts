import { z } from "zod";

// Zod schema for inserting a Service catalog item
export const insertServiceSchema = z.object({
  name: z.string().min(1, "Service name is required"),
  description: z.string().nullable().optional(),
  code: z
    .string()
    .min(1, "Service code is required")
    .regex(/^[A-Z0-9-]+$/, "Code must be uppercase alphanumeric or hyphens"),
  workflowTemplateId: z.string().uuid().nullable().optional(),
});

// Zod schema for selecting a Service
export const selectServiceSchema = insertServiceSchema.extend({
  id: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
  createdBy: z.string().nullable(),
  updatedBy: z.string().nullable(),
  deletedAt: z.date().nullable(),
  deletedBy: z.string().nullable(),
});

// Zod schema for inserting an Engagement contract
export const insertEngagementSchema = z.object({
  clientId: z.string().uuid(),
  serviceId: z.string().uuid(),
  ownerId: z.string().nullable().optional(),
  status: z.enum(["lead", "proposal", "active", "completed", "churned"]).optional(),
  reference: z
    .string()
    .min(1, "Reference code is required")
    .regex(/^ENG-\d{4}-\d+$/, "Reference must follow the format ENG-YYYY-ID"),
  pricingModel: z.string().min(1, "Pricing model is required"),
  billingInterval: z.string().min(1, "Billing interval is required"),
  amountCents: z.number().int().nonnegative("Amount cents value must be non-negative"),
  startDate: z.coerce.date().nullable().optional(),
  endDate: z.coerce.date().nullable().optional(),
});

// Zod schema for selecting an Engagement
export const selectEngagementSchema = insertEngagementSchema.extend({
  id: z.string().uuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
  createdBy: z.string().nullable(),
  updatedBy: z.string().nullable(),
  deletedAt: z.date().nullable(),
  deletedBy: z.string().nullable(),
});
