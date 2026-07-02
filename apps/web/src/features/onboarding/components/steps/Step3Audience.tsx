import type { OnboardingAudience } from "../../types";
import { Field, inputCls, textareaCls } from "./Step1BasicInfo";

const platformOptions = ["LinkedIn", "Instagram", "YouTube", "Twitter/X", "Podcast", "Newsletter", "Speaking stages"];
const ageOptions = ["18–24", "25–34", "35–44", "45–54", "55+", "All ages"];

interface Props {
  value: OnboardingAudience;
  onChange: (v: OnboardingAudience) => void;
}

export function Step3Audience({ value, onChange }: Props) {
  const togglePlatform = (p: string) => {
    const next = value.primaryPlatforms.includes(p)
      ? value.primaryPlatforms.filter((x) => x !== p)
      : [...value.primaryPlatforms, p];
    onChange({ ...value, primaryPlatforms: next });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl text-foreground">Your audience</h2>
        <p className="text-sm text-muted-foreground">
          Great content starts with deep audience understanding.
        </p>
      </div>

      <div className="space-y-4">
        <Field label="Describe your ideal audience *" htmlFor="s3-audience">
          <textarea
            id="s3-audience"
            rows={3}
            value={value.targetAudience}
            onChange={(e) => onChange({ ...value, targetAudience: e.target.value })}
            placeholder="Early-stage startup founders in India, aged 28–40, who struggle with personal branding..."
            className={textareaCls}
            required
          />
        </Field>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Age range of your audience
          </label>
          <div className="flex flex-wrap gap-2">
            {ageOptions.map((age) => {
              const active = value.ageRange === age;
              return (
                <button
                  key={age}
                  type="button"
                  onClick={() => onChange({ ...value, ageRange: age })}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                    active
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {age}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Platforms where your audience lives
          </label>
          <div className="flex flex-wrap gap-2">
            {platformOptions.map((p) => {
              const active = value.primaryPlatforms.includes(p);
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => togglePlatform(p)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                    active
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40"
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>
        </div>

        <Field label="What are your audience's biggest pain points?" htmlFor="s3-pain">
          <textarea
            id="s3-pain"
            rows={3}
            value={value.audiencePainPoints}
            onChange={(e) => onChange({ ...value, audiencePainPoints: e.target.value })}
            placeholder="They know they need to build a brand but don't know where to start..."
            className={textareaCls}
          />
        </Field>
      </div>
    </div>
  );
}
