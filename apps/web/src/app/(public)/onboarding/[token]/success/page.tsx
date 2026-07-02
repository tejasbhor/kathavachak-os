import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Onboarding Complete | Kathavachak",
  description: "Your onboarding is complete. We are excited to work with you.",
};

const nextSteps = [
  {
    number: "01",
    title: "Narrative Review",
    description:
      "Our editorial team reviews your answers to extract core stories, founder positioning hooks, and topic vectors.",
  },
  {
    number: "02",
    title: "Kickoff Call",
    description:
      "We will reach out within 48 hours to schedule a 45-minute kickoff session to align on the core narrative angle.",
  },
  {
    number: "03",
    title: "Content Pack #1",
    description:
      "We deliver your custom content calendar and distribution assets within 7 business days following the kickoff call.",
  },
  {
    number: "04",
    title: "Publish & Scale",
    description:
      "Your strategic founder content calendar goes live under active curation, feedback analysis, and growth loops.",
  },
];

export default function OnboardingSuccessPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-border bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground font-display text-sm font-semibold select-none">
              K
            </div>
            <span className="font-display font-semibold tracking-tight text-sm">Kathavachak</span>
          </div>
        </div>
      </header>

      {/* Main Success Container */}
      <main className="flex-1 mx-auto max-w-3xl px-6 py-16 space-y-12">
        {/* Hero check card */}
        <div className="text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
              Onboarding Completed!
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
              Your questionnaire responses have been securely saved. Our team is already digging in to build your personalized brand vector profile.
            </p>
          </div>
        </div>

        {/* Kickoff Timeline / Next Steps */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-primary uppercase tracking-widest text-center">
            What Happens Next
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {nextSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-border bg-card/50 p-6 space-y-3 hover:border-border/80 transition-colors"
              >
                <span className="font-display text-3xl font-bold text-primary/10 select-none leading-none">
                  {step.number}
                </span>
                <h4 className="text-xs font-semibold text-foreground">{step.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Contacts / Welcome Call parameters */}
        <div className="rounded-2xl border border-border bg-muted/40 p-6 text-center space-y-2">
          <h4 className="text-xs font-semibold text-foreground">Have questions in the meantime?</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Reach out to our onboarding manager, Tejas Bhor, at{" "}
            <a
              href="mailto:tejas@kathavachak.com"
              className="text-primary hover:underline font-semibold"
            >
              tejas@kathavachak.com
            </a>{" "}
            for direct assistance.
          </p>
        </div>

        {/* Back navigation */}
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>Back to home</span>
            <ChevronRight className="h-3.5 w-3.5" />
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
