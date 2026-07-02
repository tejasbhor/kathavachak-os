"use client";

import { useForm } from "@tanstack/react-form";
import z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ClientFormProps {
  initialValues?: {
    companyName: string;
    founderName: string;
    email?: string;
    packageName?: string;
    slug: string;
    status: "LEAD" | "INVITED" | "ONBOARDING" | "UNDER_REVIEW" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CHURNED";
  };
  onSubmit: (values: {
    companyName: string;
    founderName: string;
    email: string;
    packageName: string;
    slug: string;
    status: "LEAD" | "INVITED" | "ONBOARDING" | "UNDER_REVIEW" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CHURNED";
  }) => void;
  isSubmitting?: boolean;
}

export default function ClientForm({ initialValues, onSubmit, isSubmitting }: ClientFormProps) {
  const form = useForm({
    defaultValues: {
      companyName: initialValues?.companyName || "",
      founderName: initialValues?.founderName || "",
      email: initialValues?.email || "",
      packageName: initialValues?.packageName || "",
      slug: initialValues?.slug || "",
      status: initialValues?.status || "LEAD",
    },
    onSubmit: async ({ value }) => {
      onSubmit(value);
    },
    validators: {
      onSubmit: z.object({
        companyName: z.string().min(1, "Company name is required"),
        founderName: z.string().min(1, "Founder name is required"),
        email: z.string().email("Invalid email address"),
        packageName: z.string().min(1, "Package is required"),
        slug: z
          .string()
          .min(1, "Slug route is required")
          .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
        status: z.enum(["LEAD", "INVITED", "ONBOARDING", "UNDER_REVIEW", "ACTIVE", "PAUSED", "COMPLETED", "CHURNED"]),
      }),
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="w-full space-y-6 rounded-lg border border-border bg-card p-6 shadow-sm"
    >
      <div className="border-border border-b pb-4">
        <h2 className="font-semibold text-foreground text-base">Client Details</h2>
        <p className="text-muted-foreground text-xs">Configure the company branding parameters and onboarding credentials.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <form.Field name="companyName">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name} className="text-foreground">
                Company Name
              </Label>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => {
                  field.handleChange(e.target.value);
                  // Auto-fill slug if it hasn't been edited
                  const currentSlug = form.getFieldValue("slug");
                  if (!currentSlug || currentSlug === "") {
                    const clean = e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/(^-|-$)/g, "");
                    form.setFieldValue("slug", clean);
                  }
                }}
                className="bg-background"
                placeholder="e.g. Acme Corp"
              />
              {field.state.meta.errors.map((error) => (
                <p key={error?.message} className="text-destructive text-xs">
                  {error?.message}
                </p>
              ))}
            </div>
          )}
        </form.Field>

        <form.Field name="founderName">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name} className="text-foreground">
                Founder Name
              </Label>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="bg-background"
                placeholder="e.g. John Doe"
              />
              {field.state.meta.errors.map((error) => (
                <p key={error?.message} className="text-destructive text-xs">
                  {error?.message}
                </p>
              ))}
            </div>
          )}
        </form.Field>

        <form.Field name="email">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name} className="text-foreground">
                Contact Email
              </Label>
              <Input
                id={field.name}
                name={field.name}
                type="email"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="bg-background"
                placeholder="e.g. founder@acme.com"
              />
              {field.state.meta.errors.map((error) => (
                <p key={error?.message} className="text-destructive text-xs">
                  {error?.message}
                </p>
              ))}
            </div>
          )}
        </form.Field>

        <form.Field name="packageName">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name} className="text-foreground">
                Service Package
              </Label>
              <select
                id={field.name}
                name={field.name}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 font-sans text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:font-medium file:text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Select a package...</option>
                <option value="Starter Retainer">Starter Retainer</option>
                <option value="Growth Pack">Growth Pack</option>
                <option value="Enterprise Narrative">Enterprise Narrative</option>
              </select>
              {field.state.meta.errors.map((error) => (
                <p key={error?.message} className="text-destructive text-xs">
                  {error?.message}
                </p>
              ))}
            </div>
          )}
        </form.Field>

        <form.Field name="slug">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name} className="text-foreground">
                Client Slug Route
              </Label>
              <div className="flex rounded-md shadow-sm">
                <span className="inline-flex items-center rounded-l-md border border-border border-r-0 bg-muted px-3 text-muted-foreground text-sm">
                  /clients/
                </span>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className="rounded-l-none bg-background"
                  placeholder="e.g. acme-corp"
                />
              </div>
              {field.state.meta.errors.map((error) => (
                <p key={error?.message} className="text-destructive text-xs">
                  {error?.message}
                </p>
              ))}
            </div>
          )}
        </form.Field>

        <form.Field name="status">
          {(field) => (
            <div className="space-y-2">
              <Label htmlFor={field.name} className="text-foreground">
                Client Status
              </Label>
              <select
                id={field.name}
                name={field.name}
                value={field.state.value}
                onChange={(e) =>
                  field.handleChange(e.target.value as any)
                }
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 font-sans text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:font-medium file:text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="LEAD">Lead</option>
                <option value="INVITED">Invited</option>
                <option value="ONBOARDING">Onboarding</option>
                <option value="UNDER_REVIEW">Under Review</option>
                <option value="ACTIVE">Active</option>
                <option value="PAUSED">Paused</option>
                <option value="COMPLETED">Completed</option>
                <option value="CHURNED">Churned</option>
              </select>
            </div>
          )}
        </form.Field>
      </div>

      <div className="flex items-center justify-end border-border border-t pt-4">
        <form.Subscribe>
          {(state) => (
            <Button
              type="submit"
              disabled={!state.canSubmit || isSubmitting}
              className="px-6 font-medium cursor-pointer"
            >
              {isSubmitting ? "Saving Client..." : "Save Client Details"}
            </Button>
          )}
        </form.Subscribe>
      </div>
    </form>
  );
}
