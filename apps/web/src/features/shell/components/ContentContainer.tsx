import { clsx } from "clsx";
import type { ReactNode } from "react";

/**
 * Layout width variants for content areas. Each page selects the
 * appropriate variant based on its content type:
 *
 *   reading  → 768px  — document editors, long-form content
 *   compact  → 896px  — forms, settings
 *   standard → 1152px — default workspace (dashboard widgets)
 *   wide     → 1440px — dashboards, analytics, complex layouts
 *   full     → 100%   — CRM tables, kanban boards, data-heavy views
 */
export type ContentVariant = "reading" | "compact" | "standard" | "wide" | "full";

interface ContentContainerProps {
  children: ReactNode;
  variant?: ContentVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<ContentVariant, string> = {
  reading: "max-w-[var(--kv-content-reading)]",
  compact: "max-w-[var(--kv-content-compact)]",
  standard: "max-w-[var(--kv-content-standard)]",
  wide: "max-w-[var(--kv-content-wide)]",
  full: "max-w-full",
};

export function ContentContainer({
  children,
  variant = "standard",
  className,
}: ContentContainerProps) {
  return (
    <div
      className={clsx(
        "mx-auto w-full",
        "px-[var(--kv-shell-padding-sm)] md:px-[var(--kv-shell-padding)]",
        "py-[var(--kv-shell-padding-sm)] md:py-[var(--kv-shell-padding)]",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </div>
  );
}
