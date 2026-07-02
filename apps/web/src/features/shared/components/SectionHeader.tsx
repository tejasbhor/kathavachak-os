import { clsx } from "clsx";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  /** Section heading — maps to h2 semantics */
  title: string;
  /** Optional supporting description below the title */
  description?: string;
  /** Optional right-aligned content (buttons, badges, selects) */
  actions?: ReactNode;
  /** Visual size/density variant */
  size?: "sm" | "md";
  className?: string;
}

/**
 * SectionHeader — reusable in-page section heading component.
 *
 * Used to introduce named content sections within a page.
 * Provides consistent typographic hierarchy below the PageContainer title.
 *
 * Usage:
 *   <SectionHeader
 *     title="Client Pipeline"
 *     description="All active and lead clients"
 *     actions={<Button size="sm">Export</Button>}
 *   />
 */
export function SectionHeader({
  title,
  description,
  actions,
  size = "md",
  className,
}: SectionHeaderProps) {
  return (
    <div className={clsx("flex items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <h2
          className={clsx(
            "font-semibold text-foreground tracking-tight",
            size === "sm" ? "text-sm" : "text-base",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={clsx(
              "mt-0.5 text-muted-foreground",
              size === "sm" ? "text-[11px]" : "text-xs",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      )}
    </div>
  );
}
