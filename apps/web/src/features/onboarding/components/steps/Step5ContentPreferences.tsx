import type { OnboardingContentPreferences } from "../../types";
import { Field, textareaCls } from "./Step1BasicInfo";

const contentTypeOptions = [
  "LinkedIn Posts", "Carousels", "Reels / Short Videos",
  "Long-form Articles", "Podcast Episodes", "Newsletters",
  "Twitter Threads", "Case Studies", "Testimonial Stories",
];

const toneOptions = [
  "Warm", "Direct", "Storytelling", "Data-driven",
  "Conversational", "Inspirational", "Educational", "Humorous",
];

const frequencyOptions = [
  "Daily", "3–5x per week", "2–3x per week", "Weekly", "Bi-weekly",
];

interface Props {
  value: OnboardingContentPreferences;
  onChange: (v: OnboardingContentPreferences) => void;
}

export function Step5ContentPreferences({ value, onChange }: Props) {
  const toggle = (field: "preferredContentTypes" | "toneOfVoice", tag: string) => {
    const arr = value[field];
    const next = arr.includes(tag) ? arr.filter((t) => t !== tag) : [...arr, tag];
    onChange({ ...value, [field]: next });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl text-foreground">Content preferences</h2>
        <p className="text-sm text-muted-foreground">
          We will build a content mix that feels authentic to you.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Preferred content types
          </label>
          <div className="flex flex-wrap gap-2">
            {contentTypeOptions.map((t) => {
              const active = value.preferredContentTypes.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggle("preferredContentTypes", t)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                    active
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Posting frequency target
          </label>
          <div className="flex flex-wrap gap-2">
            {frequencyOptions.map((f) => {
              const active = value.postingFrequency === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => onChange({ ...value, postingFrequency: f })}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                    active
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Tone of voice
          </label>
          <div className="flex flex-wrap gap-2">
            {toneOptions.map((t) => {
              const active = value.toneOfVoice.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggle("toneOfVoice", t)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                    active
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <Field label="Topics or themes to avoid" htmlFor="s5-avoid">
          <textarea
            id="s5-avoid"
            rows={2}
            value={value.topicsToAvoid}
            onChange={(e) => onChange({ ...value, topicsToAvoid: e.target.value })}
            placeholder="Politics, religion, competitor brand mentions..."
            className={textareaCls}
          />
        </Field>
      </div>
    </div>
  );
}
