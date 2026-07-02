"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";

export default function CopyLinkButton({ token }: { token: string }) {
  const handleCopy = () => {
    const link = `${window.location.origin}/onboarding/${token}`;
    navigator.clipboard.writeText(link);
    toast.success("Onboarding link copied!");
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="p-1 rounded text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer transition-colors"
      title="Copy onboarding link"
    >
      <Copy className="h-3.5 w-3.5" />
    </button>
  );
}
