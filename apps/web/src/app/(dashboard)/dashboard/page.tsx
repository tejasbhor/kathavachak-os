import { auth } from "@KathavachakOS/auth";
import { headers } from "next/headers";
import Link from "next/link";
import { getClientsAction } from "@/features/clients";
import { QuickActionsWidget, RecentActivityWidget, StatsWidget, getDashboardStatsAction } from "@/features/dashboard";
import { PageContainer } from "@/features/shell";
import { SectionCard } from "@/features/shared";

const getStatusStyles = (status: string) => {
  switch (status) {
    case "ACTIVE":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
    case "PAUSED":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
    case "CHURNED":
      return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20";
    case "ONBOARDING":
    case "UNDER_REVIEW":
      return "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20";
    case "INVITED":
      return "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20";
    default:
      return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
  }
};

export default async function DashboardPage() {
  // Retrieve session server-side for welcome details
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const username = session?.user?.name || "Founder";
  const clientsData = await getClientsAction().catch(() => []);
  const recentClients = clientsData.slice(0, 5);

  const stats = await getDashboardStatsAction();

  return (
    <PageContainer
      title={`Welcome back, ${username}`}
      description="Here is the current overview of your client onboarding pipeline and active documents."
      variant="wide"
    >
      <div className="space-y-4">
        {/* Statistics Cards */}
        <StatsWidget stats={stats} />

        {/* Dynamic Activity Feed & Shortcuts & Recent Workspaces */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <RecentActivityWidget />
            
            <SectionCard title="Recent Client Workspaces">
              {recentClients.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-xs text-muted-foreground">No active client workspaces yet.</p>
                  <Link href="/clients/new" className="mt-2 inline-block text-xs font-semibold text-primary hover:underline">
                    Register Client →
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-sans">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground font-semibold">
                        <th className="pb-2">Company</th>
                        <th className="pb-2">Founder</th>
                        <th className="pb-2">Status</th>
                        <th className="pb-2 text-right">Workspace</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {recentClients.map((c) => (
                        <tr key={c.id} className="hover:bg-muted/30">
                          <td className="py-2.5 font-medium text-foreground">{c.companyName}</td>
                          <td className="py-2.5 text-muted-foreground">{c.founderName}</td>
                          <td className="py-2.5">
                            <span className={`inline-flex items-center rounded-full border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${getStatusStyles(c.status)}`}>
                              {c.status}
                            </span>
                          </td>
                          <td className="py-2.5 text-right">
                            <Link href={`/clients/${c.id}`} className="text-primary hover:underline font-medium">
                              Open →
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </SectionCard>
          </div>
          <div className="space-y-4">
            <QuickActionsWidget />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
