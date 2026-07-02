import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Missing Onboarding Link",
  description: "It looks like you arrived here without a valid onboarding link.",
};

export default function MissingOnboardingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 bg-background font-sans">
      <div className="max-w-md text-center space-y-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold text-foreground">Missing Onboarding Link</h1>
          <p className="text-xs text-muted-foreground leading-relaxed">
            It looks like you arrived here without a valid onboarding link. Please use the secure invitation link shared by the Kathavachak team.
          </p>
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
