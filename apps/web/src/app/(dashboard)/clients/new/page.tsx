"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { ClientForm, createClientAction } from "@/features/clients";
import { PageContainer } from "@/features/shell";

export default function NewClientPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleCreateClient = (values: {
    companyName: string;
    founderName: string;
    email: string;
    packageName: string;
    slug: string;
    status: "LEAD" | "INVITED" | "ONBOARDING" | "UNDER_REVIEW" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CHURNED";
  }) => {
    startTransition(async () => {
      const res = await createClientAction(values);
      if (res.success && res.client) {
        toast.success(`Client "${values.companyName}" registered successfully`);
        router.push(`/clients/${res.client.id}`);
      } else {
        toast.error(res.error || "Failed to create client");
      }
    });
  };

  return (
    <PageContainer
      title="Register New Client"
      variant="compact"
    >
      <ClientForm onSubmit={handleCreateClient} isSubmitting={isPending} />
    </PageContainer>
  );
}
