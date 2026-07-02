import { clsx } from "clsx";
import { Users, FileText, CheckCircle2, Clock } from "lucide-react";

interface StatsProps {
  stats: {
    clients: number;
    submissions: number;
    completed: number;
    pending: number;
  };
}

export function StatsWidget({ stats }: StatsProps) {
  const STATS = [
    {
      name: "Clients",
      value: String(stats.clients),
      description: "Registered profiles",
      icon: Users,
    },
    {
      name: "Submissions",
      value: String(stats.submissions),
      description: "Awaiting review",
      icon: FileText,
    },
    {
      name: "Completed",
      value: String(stats.completed),
      description: "Approved narratives",
      icon: CheckCircle2,
    },
    {
      name: "Pending",
      value: String(stats.pending),
      description: "Awaiting client",
      icon: Clock,
    },
  ] as const;

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 select-none">
      {STATS.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.name}
            className="rounded-lg border border-border bg-card p-4 shadow-sm transition-colors duration-150 hover:border-border/80 hover:bg-card/80"
          >
            {/* Header row */}
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
                {stat.name}
              </span>
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted/60">
                <Icon className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
            </div>

            {/* Value */}
            <div className="mt-2">
              <span className="font-semibold text-2xl text-foreground leading-none tracking-tight">
                {stat.value}
              </span>
            </div>

            {/* Description row */}
            <div className="mt-2 flex items-center gap-1 text-[10px] text-muted-foreground">
              <span>{stat.description}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
