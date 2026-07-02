import { ChevronRight, FilePlus, Plus, Send } from "lucide-react";
import Link from "next/link";
import { SectionCard } from "@/features/shared";

const ACTIONS = [
  {
    title: "Create Client",
    href: "/clients/new",
    icon: Plus,
  },
  {
    title: "Start Onboarding",
    href: "/submissions",
    icon: Send,
  },
  {
    title: "Generate Document",
    href: "/documents",
    icon: FilePlus,
  },
] as const;

export function QuickActionsWidget() {
  return (
    <SectionCard title="Quick Actions">
      <ul className="space-y-1">
        {ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <li key={action.title}>
              <Link
                href={action.href}
                className="group flex items-center justify-between rounded-md px-2 py-2.5 text-sm font-medium text-foreground transition-colors duration-100 hover:bg-muted/60"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-6 w-6 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors group-hover:border-primary/20 group-hover:bg-primary/5 group-hover:text-primary">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <span>{action.title}</span>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50 transition-transform duration-100 group-hover:translate-x-0.5 group-hover:text-muted-foreground" />
              </Link>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
}
