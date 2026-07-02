import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { validateInviteTokenAction } from "@/features/onboarding/actions/onboarding";
import { OnboardingWizard } from "@/features/onboarding/components/OnboardingWizard";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Client Onboarding Form",
  description: "Complete your Kathavachak onboarding questionnaire.",
};

interface Props {
  params: Promise<{ token: string }>;
}

export default async function OnboardingFormPage({ params }: Props) {
  const { token } = await params;

  // Validate token server-side before rendering wizard
  const result = await validateInviteTokenAction(token);

  if (!result.valid) {
    return <InvalidState reason={result.reason} />;
  }

  // Valid token — render wizard
  return (
    <OnboardingWizard token={token} clientName={result.clientName} />
  );
}

/* ── Invalid State Sub-render ────────────────────────────────── */

const messages = {
  not_found: {
    title: "Link Invalid",
    body: "This client onboarding portal link is invalid. Please confirm you have copied the correct URL or request a new onboarding invitation from the Kathavachak team.",
  },
  expired: {
    title: "Link Expired",
    body: "This secure onboarding link is expired. Please contact the team to obtain a fresh invitation link.",
  },
  already_submitted: {
    title: "Responses Already Submitted",
    body: "Your onboarding questionnaire has already been completed and submitted! The Kathavachak team will coordinate kickoff call scheduling shortly.",
  },
} as const;

type Reason = keyof typeof messages;

function InvalidState({ reason }: { reason: Reason }) {
  const { title, body } = messages[reason] || messages.not_found;
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 bg-background font-sans">
      <div className="max-w-md text-center space-y-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold text-foreground">{title}</h1>
          <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
        </div>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2 text-xs font-semibold text-foreground hover:bg-muted transition-colors duration-200"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
