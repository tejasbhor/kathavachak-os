import { ArrowLeft, Briefcase, Edit, FileText, Globe } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/features/shared";
import { ContactManager, getClientByIdAction, CopyLinkButton } from "@/features/clients";
import { PageContainer, Placeholder } from "@/features/shell";
import { clsx } from "clsx";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ClientDetailPage({ params }: PageProps) {
  const { id } = await params;
  const clientData = await getClientByIdAction(id);

  if (!clientData) {
    notFound();
  }

  // Cast dates safely
  const serializedClient = {
    id: clientData.id,
    companyName: clientData.companyName,
    founderName: clientData.founderName,
    email: clientData.email,
    packageName: clientData.packageName,
    slug: clientData.slug,
    status: clientData.status,
    createdAt: new Date(clientData.createdAt),
    becameClientAt: clientData.becameClientAt ? new Date(clientData.becameClientAt) : null,
    contacts: clientData.contacts.map((c) => ({
      id: c.id,
      name: c.name,
      email: c.email,
      role: c.role,
      phone: c.phone,
    })),
    onboardingSession: clientData.onboardingSession ? {
      id: clientData.onboardingSession.id,
      inviteToken: clientData.onboardingSession.inviteToken,
      status: clientData.onboardingSession.status as "pending" | "draft" | "submitted" | "approved" | "rejected",
      submittedAt: clientData.onboardingSession.submittedAt ? new Date(clientData.onboardingSession.submittedAt) : null,
    } : null,
  };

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

  return (
    <PageContainer
      title={serializedClient.companyName}
      description={`Workspace hub for founder ${serializedClient.founderName}`}
      actions={
        <div className="flex items-center gap-3">
          <Link href="/clients">
            <Button variant="outline" size="sm" type="button" className="cursor-pointer gap-1">
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
          </Link>
          <Link href={`/clients/${serializedClient.id}/edit`}>
            <Button variant="default" size="sm" type="button" className="cursor-pointer gap-2">
              <Edit className="h-4 w-4" />
              <span>Edit Profile</span>
            </Button>
          </Link>
        </div>
      }
      variant="wide"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Main workspace widgets */}
        <div className="space-y-4 lg:col-span-2">
          {/* 1. Stakeholders Card */}
          <SectionCard>
            <ContactManager
              clientId={serializedClient.id}
              initialContacts={serializedClient.contacts}
            />
          </SectionCard>

          {/* 2. Engagements & Deliverables placeholder */}
          <SectionCard
            title="Engagements & Retainers"
            description="Stories, packages, and billing records for this client."
          >
            <Placeholder
              title="No active engagements found"
              description="Link a retainer package or create a new contract to define content deliverables."
              icon={Briefcase}
              action={
                <Button variant="outline" size="sm" className="cursor-not-allowed" disabled>
                  + Create Engagement (Coming Soon)
                </Button>
              }
            />
          </SectionCard>
        </div>

        {/* Sidebar parameters metadata */}
        <div className="space-y-4">
          <SectionCard title="Brand Workspace Details">
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 font-semibold text-[9px] uppercase tracking-wider ${getStatusStyles(
                    serializedClient.status,
                  )}`}
                >
                  {serializedClient.status}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Email</span>
                <span className="font-sans text-foreground">{serializedClient.email || "—"}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Package</span>
                <span className="font-sans text-foreground">{serializedClient.packageName || "—"}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Workspace Route</span>
                <span className="flex items-center gap-1 font-mono text-[11px]">
                  <Globe className="h-3 w-3 text-muted-foreground" />
                  <span>/{serializedClient.slug}</span>
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Created At</span>
                <span>{serializedClient.createdAt.toLocaleDateString()}</span>
              </div>

              {serializedClient.becameClientAt && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active Since</span>
                  <span>{serializedClient.becameClientAt.toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </SectionCard>

          <SectionCard title="Client Onboarding Progress">
            {serializedClient.onboardingSession ? (
              <div className="space-y-4 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Status</span>
                  <span className={clsx(
                    "inline-flex items-center rounded-full border px-2 py-0.5 font-semibold text-[9px] uppercase tracking-wider",
                    serializedClient.onboardingSession.status === "submitted" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
                    serializedClient.onboardingSession.status === "approved" && "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
                    serializedClient.onboardingSession.status === "pending" && "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
                    serializedClient.onboardingSession.status === "draft" && "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
                  )}>
                    {serializedClient.onboardingSession.status}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-muted-foreground block">Invite Link</span>
                  <div className="flex items-center gap-1.5 bg-muted/40 p-2 rounded-lg border border-border">
                    <span className="font-mono text-[10px] truncate flex-1">
                      {`${typeof window !== "undefined" ? window.location.origin : ""}/onboarding/${serializedClient.onboardingSession.inviteToken}`}
                    </span>
                    <CopyLinkButton token={serializedClient.onboardingSession.inviteToken} />
                  </div>
                </div>

                {serializedClient.onboardingSession.submittedAt && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Submitted At</span>
                    <span>{serializedClient.onboardingSession.submittedAt.toLocaleDateString()}</span>
                  </div>
                )}

                {(serializedClient.onboardingSession.status === "submitted" || 
                  serializedClient.onboardingSession.status === "approved") && (
                  <div className="pt-2">
                    <Link href={`/submissions/${serializedClient.onboardingSession.id}` as any} className="w-full">
                      <Button variant="default" size="sm" className="w-full text-xs font-sans cursor-pointer gap-1.5">
                        <FileText className="h-3.5 w-3.5" />
                        <span>View Responses</span>
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">No active onboarding session found.</p>
            )}
          </SectionCard>

          <SectionCard title="Brand Kit Guidelines">
            <Placeholder
              title="No assets uploaded"
              description="Upload logos, typography, style guides, and raw files to standard brand guidelines."
              icon={FileText}
            />
          </SectionCard>
        </div>
      </div>
    </PageContainer>
  );
}
