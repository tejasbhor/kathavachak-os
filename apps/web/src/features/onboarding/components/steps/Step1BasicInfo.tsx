import type { OnboardingBasicInfo } from "../../types";

interface Props {
  value: OnboardingBasicInfo;
  onChange: (v: OnboardingBasicInfo) => void;
}

export function Step1BasicInfo({ value, onChange }: Props) {
  const set = (field: keyof OnboardingBasicInfo) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      onChange({ ...value, [field]: e.target.value });

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display text-2xl text-foreground">Tell us who you are</h2>
        <p className="text-sm text-muted-foreground">
          This helps us personalise everything we build for you.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name *" htmlFor="s1-name">
          <input
            id="s1-name"
            type="text"
            value={value.fullName}
            onChange={set("fullName")}
            placeholder="Amit Sharma"
            className={inputCls}
            required
          />
        </Field>
        <Field label="Email Address *" htmlFor="s1-email">
          <input
            id="s1-email"
            type="email"
            value={value.email}
            onChange={set("email")}
            placeholder="amit@example.com"
            className={inputCls}
            required
          />
        </Field>
        <Field label="Phone / WhatsApp *" htmlFor="s1-phone">
          <input
            id="s1-phone"
            type="tel"
            value={value.phone}
            onChange={set("phone")}
            placeholder="+91 98765 43210"
            className={inputCls}
            required
          />
        </Field>
        <Field label="Company / Brand Name" htmlFor="s1-company">
          <input
            id="s1-company"
            type="text"
            value={value.companyName}
            onChange={set("companyName")}
            placeholder="Acme Ventures"
            className={inputCls}
          />
        </Field>
        <Field label="Designation" htmlFor="s1-designation">
          <input
            id="s1-designation"
            type="text"
            value={value.designation}
            onChange={set("designation")}
            placeholder="Founder & CEO"
            className={inputCls}
          />
        </Field>
        <Field label="Website" htmlFor="s1-website">
          <input
            id="s1-website"
            type="url"
            value={value.website}
            onChange={set("website")}
            placeholder="https://example.com"
            className={inputCls}
          />
        </Field>
        <Field label="Instagram" htmlFor="s1-instagram">
          <input
            id="s1-instagram"
            type="text"
            value={value.instagram}
            onChange={set("instagram")}
            placeholder="@yourhandle"
            className={inputCls}
          />
        </Field>
        <Field label="LinkedIn" htmlFor="s1-linkedin">
          <input
            id="s1-linkedin"
            type="text"
            value={value.linkedin}
            onChange={set("linkedin")}
            placeholder="linkedin.com/in/your-name"
            className={inputCls}
          />
        </Field>
        <Field label="YouTube" htmlFor="s1-youtube">
          <input
            id="s1-youtube"
            type="text"
            value={value.youtube}
            onChange={set("youtube")}
            placeholder="youtube.com/@yourchannel"
            className={inputCls}
          />
        </Field>
      </div>
    </div>
  );
}

// ── Shared field wrapper ──────────────────────────────────────
export function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

export const inputCls =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow duration-200";

export const textareaCls =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring resize-none transition-shadow duration-200";
