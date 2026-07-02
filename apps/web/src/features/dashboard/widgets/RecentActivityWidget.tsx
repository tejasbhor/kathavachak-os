import { CheckCircle2, Clock, FilePlus, UserPlus } from "lucide-react";
import Link from "next/link";
import { SectionCard } from "@/features/shared";

const ACTIVITIES = [
  {
    id: "1",
    user: "Tejas",
    action: "completed onboarding steps for",
    target: "Acme Corp Brand Discovery",
    href: "/clients",
    time: "2h ago",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
    dotColor: "bg-emerald-500",
  },
  {
    id: "2",
    user: "Sarah",
    action: "generated Welcome Letter for",
    target: "Globex Inc",
    href: "/documents",
    time: "4h ago",
    icon: FilePlus,
    iconColor: "text-blue-500",
    dotColor: "bg-blue-500",
  },
  {
    id: "3",
    user: "Tejas",
    action: "onboarded new client",
    target: "Initech Systems",
    href: "/clients",
    time: "1d ago",
    icon: UserPlus,
    iconColor: "text-primary",
    dotColor: "bg-primary",
  },
];

export function RecentActivityWidget() {
  return (
    <SectionCard
      title="Recent Activity"
      headerActions={
        <span className="text-[10px] font-medium text-muted-foreground">
          Live
        </span>
      }
    >
      <ul className="space-y-0 divide-y divide-border">
        {ACTIVITIES.map((activity) => {
          const Icon = activity.icon;
          return (
            <li key={activity.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              {/* Icon dot */}
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted border border-border">
                <Icon className={`h-3 w-3 ${activity.iconColor}`} aria-hidden="true" />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <p className="text-xs text-foreground leading-snug">
                  <span className="font-medium">{activity.user}</span>{" "}
                  <span className="text-muted-foreground">{activity.action}</span>{" "}
                  <Link
                    href={activity.href as "/clients" | "/documents"}
                    className="font-medium hover:underline"
                  >
                    {activity.target}
                  </Link>
                </p>
                <div className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Clock className="h-2.5 w-2.5" />
                  <span>{activity.time}</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
}
