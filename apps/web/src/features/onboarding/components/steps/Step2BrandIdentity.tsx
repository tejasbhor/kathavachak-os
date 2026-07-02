import type { OnboardingBrandIdentity } from "../../types";
import { Field, inputCls, textareaCls } from "./Step1BasicInfo";

const personalityOptions = [
  "Bold", "Calm", "Witty", "Inspirational", "Educational",
  "Provocative", "Friendly", "Authoritative", "Playful", "Minimal",
];

interface Props {
  value: OnboardingBrandIdentity;
  onChange: (v: OnboardingBrandIdentity) => void;
}

export function Step2BrandIdentity({ value, onChange }: Props) {
  const toggle = (tag: string) => {
    const next = value.brandPersonality.includes(tag)
      ? value.brandPersonality.filter((t) => t !== tag)
      : [...value.brandPersonality, tag];
    onChange({ ...value, brandPersonality: next });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl text-foreground">Your brand identity</h2>
        <p className="text-sm text-muted-foreground">
          Help us understand the soul of your brand before we build its voice.
        </p>
      </div>

      <div className="space-y-4">
        <Field label="Describe your brand in one sentence *" htmlFor="s2-desc">
          <textarea
            id="s2-desc"
            rows={2}
            value={value.brandDescription}
            onChange={(e) => onChange({ ...value, brandDescription: e.target.value })}
            placeholder="I help early-stage founders build confidence through storytelling."
            className={textareaCls}
            required
          />
        </Field>

        <Field label="What makes you uniquely different?" htmlFor="s2-unique">
          <textarea
            id="s2-unique"
            rows={3}
            value={value.uniqueValue}
            onChange={(e) => onChange({ ...value, uniqueValue: e.target.value })}
            placeholder="Unlike other coaches, I combine 10 years of field experience with narrative psychology..."
            className={textareaCls}
          />
        </Field>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Brand personality (pick all that apply)
          </label>
          <div className="flex flex-wrap gap-2">
            {personalityOptions.map((tag) => {
              const active = value.brandPersonality.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggle(tag)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                    active
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <Field label="Existing brand assets (logo, website, social, etc.)" htmlFor="s2-assets">
          <input
            id="s2-assets"
            type="text"
            value={value.existingBrandAssets}
            onChange={(e) => onChange({ ...value, existingBrandAssets: e.target.value })}
            placeholder="Logo on Canva, website at mysite.com, Instagram @handle"
            className={inputCls}
          />
        </Field>
      </div>
    </div>
  );
}
