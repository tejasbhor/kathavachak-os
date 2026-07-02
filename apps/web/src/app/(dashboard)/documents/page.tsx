import { FilePlus, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageContainer, Placeholder } from "@/features/shell";

export default function DocumentsPage() {
  return (
    <PageContainer
      title="Documents"
      variant="full"
      actions={
        <Button variant="default" size="sm" className="cursor-pointer gap-2">
          <FilePlus className="h-4 w-4" />
          <span>New Document</span>
        </Button>
      }
    >
      <Placeholder
        title="No documents yet"
        description="Generate welcome letters, proposals, or invoices for onboarded clients."
        icon={FileText}
        action={
          <Button variant="outline" size="sm" className="cursor-pointer">
            Generate Welcome Letter
          </Button>
        }
      />
    </PageContainer>
  );
}
