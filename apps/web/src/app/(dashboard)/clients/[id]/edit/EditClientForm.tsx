"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { ClientForm, updateClientAction } from "@/features/clients";

interface EditClientFormProps {
  clientData: {
    id: string;
    companyName: string;
    founderName: string;
    slug: string;
    status: "LEAD" | "INVITED" | "ONBOARDING" | "UNDER_REVIEW" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CHURNED";
  };
}

export default function EditClientForm({ clientData }: EditClientFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleUpdateClient = (values: {
    companyName: string;
    founderName: string;
    slug: string;
    status: "LEAD" | "INVITED" | "ONBOARDING" | "UNDER_REVIEW" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CHURNED";
  }) => {
    startTransition(async () => {
      const res = await updateClientAction(clientData.id, values);
      if (res.success) {
        toast.success(`Client "${values.companyName}" updated successfully`);
        router.push(`/clients/${clientData.id}`);
        router.refresh();
      } else {
        toast.error(res.error || "Failed to update client");
      }
    });
  };

  return (
    <ClientForm initialValues={clientData} onSubmit={handleUpdateClient} isSubmitting={isPending} />
  );
}
