import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface PlaceholderProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
}

export function Placeholder({ title, description, icon: Icon, action }: PlaceholderProps) {
  return (
    <div className="mx-auto my-4 flex max-w-lg animate-fade-in flex-col items-center justify-center rounded-lg border border-border border-dashed bg-card/25 p-6 text-center backdrop-blur-sm md:p-8">
      {Icon && (
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
      <h3 className="font-sans font-semibold text-sm text-foreground">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-xs font-sans text-muted-foreground text-xs">{description}</p>
      )}
      {action && <div className="mt-4 shrink-0">{action}</div>}
    </div>
  );
}
