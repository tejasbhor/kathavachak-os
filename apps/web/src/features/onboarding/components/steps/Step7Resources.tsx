import type { OnboardingResources } from "../../types";
import { Field, inputCls, textareaCls } from "./Step1BasicInfo";

const mediaOptions = [
  "Professional photos", "Candid / lifestyle photos", "Short video clips",
  "Testimonials / reviews", "Podcast recordings", "Presentation decks",
  "Case studies", "Articles / blogs already written",
];

interface Props {
  value: OnboardingResources;
  onChange: (v: OnboardingResources) => void;
}

export function Step7Resources({ value, onChange }: Props) {
  const toggle = (item: string) => {
    const next = value.mediaAvailable.includes(item)
      ? value.mediaAvailable.filter((x) => x !== item)
      : [...value.mediaAvailable, item];
    onChange({ ...value, mediaAvailable: next });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl text-foreground">Your resources</h2>
        <p className="text-sm text-muted-foreground">
          Let us know what you already have — we will make the most of it.
        </p>
      </div>

      <div className="space-y-4">
        <Field label="Existing content we can repurpose" htmlFor="s7-content">
          <textarea
            id="s7-content"
            rows={3}
            value={value.existingContent}
            onChange={(e) => onChange({ ...value, existingContent: e.target.value })}
            placeholder="Old blog posts, YouTube videos, podcast episodes, presentation recordings..."
            className={textareaCls}
          />
        </Field>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Media assets you have available
          </label>
          <div className="flex flex-wrap gap-2">
            {mediaOptions.map((item) => {
              const active = value.mediaAvailable.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggle(item)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                    active
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <Field label="Is anyone else involved in your content creation?" htmlFor="s7-team">
          <input
            id="s7-team"
            type="text"
            value={value.teamInvolved}
            onChange={(e) => onChange({ ...value, teamInvolved: e.target.value })}
            placeholder="Co-founder handles LinkedIn, personal assistant manages DMs..."
            className={inputCls}
          />
        </Field>
      </div>
    </div>
  );
}
