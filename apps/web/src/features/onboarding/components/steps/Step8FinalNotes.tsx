import type { OnboardingFinalNotes } from "../../types";
import { Field, inputCls, textareaCls } from "./Step1BasicInfo";

interface Props {
  value: OnboardingFinalNotes;
  onChange: (v: OnboardingFinalNotes) => void;
}

export function Step8FinalNotes({ value, onChange }: Props) {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl text-foreground">Almost there</h2>
        <p className="text-sm text-muted-foreground">
          Final thoughts, referral info, and agreement before we begin.
        </p>
      </div>

      <div className="space-y-4">
        <Field label="Anything else you want us to know?" htmlFor="s8-extra">
          <textarea
            id="s8-extra"
            rows={4}
            value={value.anythingElse}
            onChange={(e) => onChange({ ...value, anythingElse: e.target.value })}
            placeholder="Any concerns, context, past experiences with personal branding, or specific requests..."
            className={textareaCls}
          />
        </Field>

        <Field label="How did you hear about Kathavachak?" htmlFor="s8-referral">
          <input
            id="s8-referral"
            type="text"
            value={value.referredBy}
            onChange={(e) => onChange({ ...value, referredBy: e.target.value })}
            placeholder="LinkedIn, Instagram, referred by a friend, podcast..."
            className={inputCls}
          />
        </Field>

        {/* Terms Agreement */}
        <div className="rounded-2xl border border-border/60 bg-secondary/20 p-5 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Before you submit</h3>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              All information you share is kept strictly confidential.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              We will use your responses to build your personalised content strategy.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-0.5">•</span>
              A Kathavachak team member will reach out within 48 hours.
            </li>
          </ul>
          <label className="flex items-start gap-3 cursor-pointer mt-4">
            <input
              id="s8-terms"
              type="checkbox"
              checked={value.agreedToTerms}
              onChange={(e) => onChange({ ...value, agreedToTerms: e.target.checked })}
              className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
            />
            <span className="text-sm text-foreground">
              I have read and agree to the above terms, and I confirm all information provided is accurate.
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
