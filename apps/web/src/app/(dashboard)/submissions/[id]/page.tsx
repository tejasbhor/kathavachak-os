import { db } from "@KathavachakOS/db";
import { client, onboardingSessionsTable } from "@KathavachakOS/db/schema/index";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { PageContainer } from "@/features/shell";
import { SectionCard } from "@/features/shared";
import { DownloadJsonButton, ApproveSubmissionButton } from "@/features/onboarding";
import type { OnboardingResponses } from "@/features/onboarding/types";
import { FileText, ArrowLeft, User, Building, Mail, Package } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function SubmissionDetailPage({ params }: PageProps) {
  const { id } = await params;

  // Fetch the onboarding session and client metadata
  const [session] = await db
    .select({
      id: onboardingSessionsTable.id,
      status: onboardingSessionsTable.status,
      responses: onboardingSessionsTable.responses,
      clientName: onboardingSessionsTable.clientName,
      clientEmail: onboardingSessionsTable.clientEmail,
      submittedAt: onboardingSessionsTable.submittedAt,
      companyName: client.companyName,
      clientId: client.id,
      packageName: client.packageName,
    })
    .from(onboardingSessionsTable)
    .innerJoin(client, eq(onboardingSessionsTable.clientId, client.id))
    .where(eq(onboardingSessionsTable.id, id))
    .limit(1);

  if (!session) {
    notFound();
  }

  const responses = (session.responses || {}) as OnboardingResponses;

  return (
    <PageContainer
      title={`Review Questionnaire: ${session.companyName}`}
      description={`Submitted by founder ${session.clientName || "Partner"} on ${session.submittedAt ? new Date(session.submittedAt).toLocaleDateString() : "—"}`}
      actions={
        <div className="flex items-center gap-3">
          <Link href="/submissions">
            <Button variant="outline" size="sm" type="button" className="cursor-pointer gap-1">
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
          </Link>
          <DownloadJsonButton data={responses} filename={`${session.companyName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-onboarding`} />
          <ApproveSubmissionButton id={session.id} disabled={session.status === "approved"} />
        </div>
      }
      variant="wide"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column: Structured Step Responses */}
        <div className="space-y-6 lg:col-span-2">
          {/* Step 1: Basic Info */}
          <SectionCard title="1. Founder & Basic Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              <div className="space-y-1">
                <span className="text-muted-foreground block">Full Name</span>
                <span className="text-foreground font-medium">{responses.basicInfo?.fullName || "—"}</span>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Email Address</span>
                <span className="text-foreground font-medium">{responses.basicInfo?.email || "—"}</span>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Phone Number</span>
                <span className="text-foreground font-medium">{responses.basicInfo?.phone || "—"}</span>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Company Name</span>
                <span className="text-foreground font-medium">{responses.basicInfo?.companyName || "—"}</span>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Website</span>
                <span className="text-foreground font-medium">{responses.basicInfo?.website || "—"}</span>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Designation</span>
                <span className="text-foreground font-medium">{responses.basicInfo?.designation || "—"}</span>
              </div>
            </div>
          </SectionCard>

          {/* Step 2: Brand Identity */}
          <SectionCard title="2. Brand Identity & Personality">
            <div className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <span className="text-muted-foreground block">One-Sentence Brand Description</span>
                <p className="text-foreground leading-relaxed font-medium bg-muted/40 p-3 rounded-lg border border-border">
                  {responses.brandIdentity?.brandDescription || "—"}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Unique Value Proposition</span>
                <p className="text-foreground leading-relaxed font-medium bg-muted/40 p-3 rounded-lg border border-border">
                  {responses.brandIdentity?.uniqueValue || "—"}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Brand Personality Tags</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {responses.brandIdentity?.brandPersonality?.length > 0 ? (
                    responses.brandIdentity.brandPersonality.map((tag) => (
                      <span key={tag} className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase">
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Existing Brand Assets</span>
                <p className="text-foreground leading-relaxed font-medium">
                  {responses.brandIdentity?.existingBrandAssets || "—"}
                </p>
              </div>
            </div>
          </SectionCard>

          {/* Step 3: Audience */}
          <SectionCard title="3. Target Audience & Social Platforms">
            <div className="space-y-4 text-xs font-sans">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-muted-foreground block">Target Audience Profile</span>
                  <span className="text-foreground font-medium">{responses.audience?.targetAudience || "—"}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-muted-foreground block">Ideal Audience Age Range</span>
                  <span className="text-foreground font-medium">{responses.audience?.ageRange || "—"}</span>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Active Channels</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {responses.audience?.primaryPlatforms?.length > 0 ? (
                    responses.audience.primaryPlatforms.map((platform) => (
                      <span key={platform} className="bg-secondary text-secondary-foreground px-2 py-0.5 rounded text-[10px] font-medium">
                        {platform}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Audience Pain Points</span>
                <p className="text-foreground leading-relaxed font-medium bg-muted/40 p-3 rounded-lg border border-border">
                  {responses.audience?.audiencePainPoints || "—"}
                </p>
              </div>
            </div>
          </SectionCard>

          {/* Step 4: Goals */}
          <SectionCard title="4. Core Goals & Narrative Targets">
            <div className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <span className="text-muted-foreground block">Primary Storytelling Goal</span>
                <p className="text-foreground leading-relaxed font-medium bg-muted/40 p-3 rounded-lg border border-border">
                  {responses.goals?.primaryGoal || "—"}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">6-Month Branding Target</span>
                <p className="text-foreground leading-relaxed font-medium">
                  {responses.goals?.sixMonthTarget || "—"}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Definition of Success</span>
                <p className="text-foreground leading-relaxed font-medium">
                  {responses.goals?.successLooksLike || "—"}
                </p>
              </div>
            </div>
          </SectionCard>

          {/* Step 5: Content Preferences */}
          <SectionCard title="5. Content Styles & Tone of Voice">
            <div className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <span className="text-muted-foreground block">Preferred Formats</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {responses.contentPreferences?.preferredContentTypes?.length > 0 ? (
                    responses.contentPreferences.preferredContentTypes.map((fmt) => (
                      <span key={fmt} className="bg-primary/5 border border-primary/20 text-foreground px-2 py-0.5 rounded text-[10px]">
                        {fmt}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Desired Posting Frequency</span>
                <span className="text-foreground font-medium">{responses.contentPreferences?.postingFrequency || "—"}</span>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Tone of Voice Guidelines</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {responses.contentPreferences?.toneOfVoice?.length > 0 ? (
                    responses.contentPreferences.toneOfVoice.map((tone) => (
                      <span key={tone} className="bg-muted text-muted-foreground px-2 py-0.5 rounded text-[10px] font-mono">
                        {tone}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Sensitive Topics to Avoid</span>
                <p className="text-foreground leading-relaxed font-medium">
                  {responses.contentPreferences?.topicsToAvoid || "—"}
                </p>
              </div>
            </div>
          </SectionCard>

          {/* Step 6: Competitor Landscape */}
          <SectionCard title="6. Creator Landscape & Differentiators">
            <div className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <span className="text-muted-foreground block">Creators/Brands You Admire</span>
                <p className="text-foreground leading-relaxed font-medium">
                  {responses.competitors?.admiredCreators || "—"}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Key Direct Competitors</span>
                <p className="text-foreground leading-relaxed font-medium">
                  {responses.competitors?.competitors || "—"}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Your Core Differentiator</span>
                <p className="text-foreground leading-relaxed font-medium bg-muted/40 p-3 rounded-lg border border-border">
                  {responses.competitors?.differentiators || "—"}
                </p>
              </div>
            </div>
          </SectionCard>

          {/* Raw JSON */}
          <SectionCard title="Raw JSON Response">
            <pre className="max-h-[420px] overflow-auto rounded-xl border border-border bg-background/80 p-4 text-[11px] leading-6 whitespace-pre-wrap break-words text-muted-foreground">
              {JSON.stringify(responses, null, 2)}
            </pre>
          </SectionCard>

          {/* Step 7: Resources & Upload Guides */}
          <SectionCard title="7. Assets & Team Resources">
            <div className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <span className="text-muted-foreground block">Existing Repurposable Content</span>
                <p className="text-foreground leading-relaxed font-medium">
                  {responses.resources?.existingContent || "—"}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Available Assets Uploaded</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {responses.resources?.mediaAvailable?.length > 0 ? (
                    responses.resources.mediaAvailable.map((asset) => (
                      <span key={asset} className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] font-semibold">
                        {asset}
                      </span>
                    ))
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Team Members Involved</span>
                <p className="text-foreground leading-relaxed font-medium">
                  {responses.resources?.teamInvolved || "—"}
                </p>
              </div>
            </div>
          </SectionCard>

          {/* Step 8: Final Notes */}
          <SectionCard title="8. Additional Notes & Terms">
            <div className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <span className="text-muted-foreground block">Anything Else to Add?</span>
                <p className="text-foreground leading-relaxed font-medium">
                  {responses.finalNotes?.anythingElse || "—"}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-muted-foreground block">Referral Channel</span>
                <span className="text-foreground font-medium">{responses.finalNotes?.referredBy || "—"}</span>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Right Column: Client details and raw JSON */}
        <div className="space-y-4">
          <SectionCard title="Client Metadata Overview">
            <div className="space-y-3.5 text-xs font-sans">
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-muted-foreground">Company Name</span>
                  <span className="font-semibold text-foreground">{session.companyName}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-muted-foreground">Founder Name</span>
                  <span className="font-semibold text-foreground">{session.clientName || "—"}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-muted-foreground">Email Address</span>
                  <span className="font-semibold text-foreground">{session.clientEmail || "—"}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-muted-foreground">Service Package</span>
                  <span className="font-semibold text-foreground">{session.packageName || "—"}</span>
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Raw JSON Responses">
            <div className="bg-muted/60 p-4 rounded-lg border border-border">
              <pre className="text-[10px] font-mono text-foreground leading-normal max-h-[300px] overflow-auto select-all">
                {JSON.stringify(responses, null, 2)}
              </pre>
            </div>
          </SectionCard>
        </div>
      </div>
    </PageContainer>
  );
}
