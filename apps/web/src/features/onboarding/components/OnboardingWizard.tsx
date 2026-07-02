"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { OnboardingResponses } from "../types";
import { emptyResponses } from "../types";
import { submitOnboardingAction } from "../actions/onboarding";

import { Step1BasicInfo } from "./steps/Step1BasicInfo";
import { Step2BrandIdentity } from "./steps/Step2BrandIdentity";
import { Step3Audience } from "./steps/Step3Audience";
import { Step4Goals } from "./steps/Step4Goals";
import { Step5ContentPreferences } from "./steps/Step5ContentPreferences";
import { Step6Competitors } from "./steps/Step6Competitors";
import { Step7Resources } from "./steps/Step7Resources";
import { Step8FinalNotes } from "./steps/Step8FinalNotes";

const STEPS = [
  { label: "About You",         key: "basicInfo" },
  { label: "Brand Identity",    key: "brandIdentity" },
  { label: "Your Audience",     key: "audience" },
  { label: "Goals",             key: "goals" },
  { label: "Content",           key: "contentPreferences" },
  { label: "Landscape",         key: "competitors" },
  { label: "Resources",         key: "resources" },
  { label: "Final Notes",       key: "finalNotes" },
] as const;

const TOTAL = STEPS.length;

interface Props {
  token: string;
  clientName?: string | null;
}

export function OnboardingWizard({ token, clientName }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(0); // 0-indexed
  const [responses, setResponses] = useState<OnboardingResponses>(emptyResponses);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = useCallback(
    <K extends keyof OnboardingResponses>(key: K, value: OnboardingResponses[K]) => {
      setResponses((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const prev = () => setStep((s) => Math.max(0, s - 1));

  const next = async () => {
    if (step < TOTAL - 1) {
      setStep((s) => s + 1);
    } else {
      // Submit
      if (!responses.finalNotes.agreedToTerms) {
        setError("Please agree to the terms before submitting.");
        return;
      }
      setSubmitting(true);
      setError(null);
      const result = await submitOnboardingAction(token, responses);
      if (result.ok) {
        router.push(`/onboarding/${token}/success` as any);
      } else {
        setError(result.error);
        setSubmitting(false);
      }
    }
  };

  const isLastStep = step === TOTAL - 1;
  const progressPct = ((step + 1) / TOTAL) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Header ── */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border/60">
        <div className="mx-auto max-w-2xl px-6 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-display text-base text-foreground">
              Kathavachak Onboarding
            </span>
            <span className="text-xs text-muted-foreground">
              Step {step + 1} of {TOTAL}
            </span>
          </div>

          {/* Progress bar */}
          <div
            role="progressbar"
            aria-valuenow={step + 1}
            aria-valuemin={1}
            aria-valuemax={TOTAL}
            aria-valuetext={`Step ${step + 1} of ${TOTAL}: ${STEPS[step].label}`}
            className="h-1.5 w-full rounded-full bg-secondary overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Step labels */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
            {STEPS.map((s, i) => (
              <div
                key={s.key}
                className={`flex-shrink-0 text-xs px-2.5 py-1 rounded-full transition-colors duration-200 ${
                  i === step
                    ? "bg-primary/10 text-primary font-medium"
                    : i < step
                    ? "text-muted-foreground"
                    : "text-muted-foreground/40"
                }`}
              >
                {s.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Form area ── */}
      <div className="flex-1 mx-auto w-full max-w-2xl px-6 py-10">
        {clientName && step === 0 && (
          <div className="mb-6 rounded-2xl border border-border/60 bg-accent/40 px-5 py-4">
            <p className="text-sm text-accent-foreground">
              Welcome, <strong>{clientName}</strong>. Your personalised onboarding form is ready.
            </p>
          </div>
        )}

        {/* Step content */}
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
          {step === 0 && (
            <Step1BasicInfo
              value={responses.basicInfo}
              onChange={(v) => update("basicInfo", v)}
            />
          )}
          {step === 1 && (
            <Step2BrandIdentity
              value={responses.brandIdentity}
              onChange={(v) => update("brandIdentity", v)}
            />
          )}
          {step === 2 && (
            <Step3Audience
              value={responses.audience}
              onChange={(v) => update("audience", v)}
            />
          )}
          {step === 3 && (
            <Step4Goals
              value={responses.goals}
              onChange={(v) => update("goals", v)}
            />
          )}
          {step === 4 && (
            <Step5ContentPreferences
              value={responses.contentPreferences}
              onChange={(v) => update("contentPreferences", v)}
            />
          )}
          {step === 5 && (
            <Step6Competitors
              value={responses.competitors}
              onChange={(v) => update("competitors", v)}
            />
          )}
          {step === 6 && (
            <Step7Resources
              value={responses.resources}
              onChange={(v) => update("resources", v)}
            />
          )}
          {step === 7 && (
            <Step8FinalNotes
              value={responses.finalNotes}
              onChange={(v) => update("finalNotes", v)}
            />
          )}
        </div>

        {/* Error message */}
        {error && (
          <div className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}
      </div>

      {/* ── Navigation ── */}
      <div className="sticky bottom-0 border-t border-border/60 bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-2xl px-6 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={prev}
            disabled={step === 0}
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back
          </button>

          <button
            type="button"
            onClick={next}
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
          >
            {submitting ? (
              <>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Submitting...
              </>
            ) : isLastStep ? (
              <>
                Submit
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M2 8l5 5 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            ) : (
              <>
                Continue
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
