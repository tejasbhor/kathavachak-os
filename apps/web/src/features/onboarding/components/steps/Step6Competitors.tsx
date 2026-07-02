import type { OnboardingCompetitors } from "../../types";
import { Field, textareaCls } from "./Step1BasicInfo";

interface Props {
  value: OnboardingCompetitors;
  onChange: (v: OnboardingCompetitors) => void;
}

export function Step6Competitors({ value, onChange }: Props) {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl text-foreground">Your landscape</h2>
        <p className="text-sm text-muted-foreground">
          Understanding your competitive space helps us position you distinctly.
        </p>
      </div>

      <div className="space-y-4">
        <Field label="Creators or brands you admire (and why)" htmlFor="s6-admire">
          <textarea
            id="s6-admire"
            rows={3}
            value={value.admiredCreators}
            onChange={(e) => onChange({ ...value, admiredCreators: e.target.value })}
            placeholder="Nikhil Kamath — raw, honest conversations. Ankur Warikoo — structured educational content..."
            className={textareaCls}
          />
        </Field>

        <Field label="Your main competitors or peers in the space" htmlFor="s6-competitors">
          <textarea
            id="s6-competitors"
            rows={3}
            value={value.competitors}
            onChange={(e) => onChange({ ...value, competitors: e.target.value })}
            placeholder="Names of founders or brands you are often compared with..."
            className={textareaCls}
          />
        </Field>

        <Field label="What makes you stand out from them?" htmlFor="s6-diff">
          <textarea
            id="s6-diff"
            rows={3}
            value={value.differentiators}
            onChange={(e) => onChange({ ...value, differentiators: e.target.value })}
            placeholder="I have actually built three companies and failed twice. My story is my edge..."
            className={textareaCls}
          />
        </Field>
      </div>
    </div>
  );
}
