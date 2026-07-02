"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { approveSubmissionAction } from "../actions/onboarding";

export default function ApproveSubmissionButton({ id, disabled }: { id: string; disabled: boolean }) {
  const [isPending, startTransition] = useTransition();

  const handleApprove = () => {
    if (!confirm("Are you sure you want to approve this onboarding submission? This will transition the client to an 'active' state.")) {
      return;
    }

    startTransition(async () => {
      const res = await approveSubmissionAction(id);
      if (res.ok) {
        toast.success("Submission approved and client workspace activated!");
      } else {
        toast.error("Failed to approve submission. Please try again.");
      }
    });
  };

  return (
    <Button
      variant="default"
      size="sm"
      disabled={disabled || isPending}
      onClick={handleApprove}
      className="cursor-pointer gap-1.5 font-sans"
    >
      <Check className="h-3.5 w-3.5" />
      <span>{isPending ? "Approving..." : disabled ? "Approved" : "Approve Submission"}</span>
    </Button>
  );
}
