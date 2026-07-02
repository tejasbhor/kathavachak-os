import type { OnboardingGoals } from "../../types";
import { Field, textareaCls } from "./Step1BasicInfo";

interface Props {
  value: OnboardingGoals;
  onChange: (v: OnboardingGoals) => void;
}

export function Step4Goals({ value, onChange }: Props) {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl text-foreground">Your goals</h2>
        <p className="text-sm text-muted-foreground">
          Clarity on goals ensures everything we create moves you forward.
        </p>
      </div>

      <div className="space-y-4">
        <Field label="What is your #1 goal for working with Kathavachak? *" htmlFor="s4-goal">
          <textarea
            id="s4-goal"
            rows={3}
            value={value.primaryGoal}
            onChange={(e) => onChange({ ...value, primaryGoal: e.target.value })}
            placeholder="Build credibility as a thought leader in the Indian startup ecosystem..."
            className={textareaCls}
            required
          />
        </Field>

        <Field label="Where do you want to be in 6 months?" htmlFor="s4-target">
          <textarea
            id="s4-target"
            rows={3}
            value={value.sixMonthTarget}
            onChange={(e) => onChange({ ...value, sixMonthTarget: e.target.value })}
            placeholder="10,000 LinkedIn followers, regular speaking invitations, inbound client inquiries..."
            className={textareaCls}
          />
        </Field>

        <Field label="How will you know this engagement was a success?" htmlFor="s4-success">
          <textarea
            id="s4-success"
            rows={3}
            value={value.successLooksLike}
            onChange={(e) => onChange({ ...value, successLooksLike: e.target.value })}
            placeholder="Peers start recognising me as a go-to voice. I get invited to podcasts..."
            className={textareaCls}
          />
        </Field>
      </div>
    </div>
  );
}
