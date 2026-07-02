import { db } from "@KathavachakOS/db";
import { client, onboardingSessionsTable } from "@KathavachakOS/db/schema/index";
import { eq, desc, isNull } from "drizzle-orm";
import { PageContainer } from "@/features/shell";
import { SectionCard } from "@/features/shared";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, Eye, CheckCircle2 } from "lucide-react";
import { auth } from "@KathavachakOS/auth";
import { headers } from "next/headers";
import { ensureActiveWorkspace } from "@/features/workspace/services/workspace";

export const dynamic = "force-dynamic";

async function getActiveWorkspaceId() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  const workspaceRecord = await ensureActiveWorkspace(session.user.id, session.user.name);
  return workspaceRecord.id;
}

export default async function SubmissionsPage() {
  const workspaceId = await getActiveWorkspaceId();

  // Query all onboarding sessions associated with clients in this workspace
  const sessions = await db
    .select({
      id: onboardingSessionsTable.id,
      inviteToken: onboardingSessionsTable.inviteToken,
      status: onboardingSessionsTable.status,
      clientName: onboardingSessionsTable.clientName,
      clientEmail: onboardingSessionsTable.clientEmail,
      submittedAt: onboardingSessionsTable.submittedAt,
      companyName: client.companyName,
      clientId: client.id,
    })
    .from(onboardingSessionsTable)
    .innerJoin(client, eq(onboardingSessionsTable.clientId, client.id))
    .where(and(eq(client.workspaceId, workspaceId), isNull(client.deletedAt)))
    .orderBy(desc(onboardingSessionsTable.updatedAt));

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "submitted":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      case "approved":
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
      case "pending":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      case "draft":
        return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <PageContainer
      title="Onboarding Submissions"
      description="Review completed founder questionnaires and brand discovery responses."
      variant="full"
    >
      <SectionCard>
        {sessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <FileText className="mb-4 h-10 w-10 text-muted-foreground opacity-50" />
            <h3 className="font-sans font-semibold text-foreground text-sm">
              No Onboarding Flows Yet
            </h3>
            <p className="mt-1 mb-6 max-w-sm font-sans text-muted-foreground text-xs leading-relaxed">
              Create a new client profile first to automatically generate onboarding invite tokens.
            </p>
            <Link href="/clients/new">
              <Button size="sm" type="button" className="cursor-pointer">
                Register First Client
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-muted-foreground font-semibold select-none">
                  <th className="px-4 py-3 font-medium">Client / Founder</th>
                  <th className="px-4 py-3 font-medium">Company</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Submitted At</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {sessions.map((s) => (
                  <tr
                    key={s.id}
                    className="hover:bg-muted/30 group transition-colors duration-150"
                  >
                    <td className="px-4 py-3 font-medium text-foreground">
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">{s.clientName || "—"}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <Link href={`/clients/${s.clientId}`} className="hover:underline hover:text-primary">
                        {s.companyName}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground truncate max-w-[150px]">
                      {s.clientEmail || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-full border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${getStatusStyles(
                          s.status,
                        )}`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {s.submittedAt ? new Date(s.submittedAt).toLocaleDateString() : "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {s.status === "submitted" || s.status === "approved" ? (
                          <Link href={`/submissions/${s.id}` as any}>
                            <Button
                              variant="default"
                              size="sm"
                              className="h-7 px-2.5 text-[11px] font-medium cursor-pointer gap-1"
                            >
                              <Eye className="h-3 w-3" />
                              <span>Review Answers</span>
                            </Button>
                          </Link>
                        ) : (
                          <span className="text-[11px] text-muted-foreground/60 pr-2">Awaiting Completion</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>
    </PageContainer>
  );
}

// Inline AND operator resolver for drizzle select queries
import { and } from "drizzle-orm";
