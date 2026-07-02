import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageContainer, Placeholder } from "@/features/shell";

export default function SettingsPage() {
  return (
    <PageContainer
      title="Settings"
      variant="compact"
    >
      <Placeholder
        title="Settings Configuration"
        description="Customize workspace details, email sending domains, and storytelling preferences."
        icon={Settings}
        action={
          <Button variant="outline" size="sm" className="cursor-pointer">
            Manage Profile
          </Button>
        }
      />
    </PageContainer>
  );
}
