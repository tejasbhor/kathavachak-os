import type { Metadata } from "next";
import Link from "next/link";
import { validateInviteTokenAction } from "@/features/onboarding/actions/onboarding";
import { CheckCircle2, ShieldAlert, ArrowRight, BookOpen, Clock, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "Welcome to Kathavachak Onboarding",
  description: "Learn about our process and begin your storytelling kickoff.",
};

interface Props {
  params: Promise<{ token: string }>;
}

export default async function OnboardingIntroPage({ params }: Props) {
  const { token } = await params;

  // Validate token server-side before rendering
  const result = await validateInviteTokenAction(token);

  if (!result.valid) {
    return <InvalidState reason={result.reason} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      {/* Top Banner Branding */}
      <header className="border-b border-border bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground font-display text-sm font-semibold select-none">
              K
            </div>
            <span className="font-display font-semibold tracking-tight text-sm">Kathavachak</span>
          </div>
          <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground bg-muted px-2 py-0.5 rounded">
            Client Portal
          </div>
        </div>
      </header>

      {/* Hero Welcome Header */}
      <main className="flex-1 mx-auto max-w-5xl px-6 py-12 md:py-16 space-y-10">
        <section className="overflow-hidden rounded-[32px] border border-border/70 bg-gradient-to-br from-card via-card to-primary/5 p-8 shadow-[0_20px_80px_-30px_rgba(15,23,42,0.35)] md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                Welcome to Kathavachak
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
                A premium onboarding experience for founders who want to show up with clarity and confidence.
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
                Welcome, <strong className="text-foreground">{result.clientName || "Partner"}</strong>. Before we start creating, we want you to feel fully informed about our process, deliverables, and the standards we bring to every engagement.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/onboarding/${token}/form` as any}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/95"
                >
                  <span>Start Onboarding</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="inline-flex items-center rounded-full border border-border bg-background/70 px-4 py-2 text-xs text-muted-foreground">
                  Takes ~20 mins • progress autosaves
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-border/70 bg-background/70 p-6 shadow-sm backdrop-blur">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-primary">
                  <BookOpen className="h-5 w-5" />
                  <h2 className="font-display text-base font-semibold">What this experience includes</h2>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>A clear explanation of our services and process.</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>A guided questionnaire that captures your brand story and goals.</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>Structured responses that help our team review your needs quickly.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card/70 p-6">
            <h3 className="font-display text-base font-semibold text-foreground">Services we provide</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>• Founder narrative strategy</li>
              <li>• Personal branding and content systems</li>
              <li>• Content planning and channel positioning</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card/70 p-6">
            <h3 className="font-display text-base font-semibold text-foreground">Our process</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>• Review your answers in depth</li>
              <li>• Align on positioning and goals</li>
              <li>• Deliver a structured plan tailored to your voice</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card/70 p-6">
            <h3 className="font-display text-base font-semibold text-foreground">What you receive</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>• Narrative strategy direction</li>
              <li>• Content calendar concepts</li>
              <li>• Repurposing and rollout support</li>
            </ul>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-border bg-card/70 p-6">
            <div className="flex items-center gap-2 text-primary">
              <Clock className="h-5 w-5" />
              <h2 className="font-display text-base font-semibold">How the engagement usually unfolds</h2>
            </div>
            <div className="mt-5 space-y-4 text-sm">
              {[
                { title: "Submit the questionnaire", copy: "This gives us the source material for your brand story and positioning." },
                { title: "Kickoff strategy call", copy: "We review your answers and align on your goals and priorities." },
                { title: "First assets and rollout plan", copy: "You receive your initial content structure and next-step recommendations." },
              ].map((step, index) => (
                <div key={step.title} className="flex gap-3 rounded-xl border border-border/70 bg-background/70 p-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{step.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{step.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/70 p-6">
            <div className="flex items-center gap-2 text-primary">
              <HeartHandshake className="h-5 w-5" />
              <h2 className="font-display text-base font-semibold">What we need from you</h2>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li>• Honest answers about your brand, audience, and goals.</li>
              <li>• Access to your current content, brand references, and key assets.</li>
              <li>• A willingness to collaborate and give thoughtful feedback.</li>
            </ul>
            <div className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-4">
              <p className="text-sm font-medium text-foreground">Packages and scope</p>
              <p className="mt-2 text-sm text-muted-foreground">
                We usually tailor engagements around a starter retainer, growth package, or enterprise narrative scope. Our team will confirm the details with you after review.
              </p>
            </div>
          </div>
        </section>

        <div className="rounded-2xl border border-border/80 bg-accent/20 p-6">
          <div className="flex items-center gap-2 text-foreground font-semibold text-xs">
            <ShieldAlert className="h-4 w-4 text-primary" />
            <span>Why this step matters</span>
          </div>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            The more detail you share, the more accurately we can translate your story into strategic content and positioning that feels true to you.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm text-muted-foreground">
            A thoughtful onboarding form helps us launch faster and with more precision.
          </span>
          <Link
            href={`/onboarding/${token}/form` as any}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/95"
          >
            <span>Start Onboarding Form</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-border/60 bg-muted/20 py-8 text-center text-xs text-muted-foreground font-sans mt-auto">
        <p>© {new Date().getFullYear()} Kathavachak Studios LLP. All rights reserved.</p>
      </footer>
    </div>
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
