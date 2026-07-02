import { clsx } from "clsx";
import type { ReactNode } from "react";

interface SectionCardProps {
  /** Optional: pre-built header using SectionHeader props */
  title?: string;
  description?: string;
  /** Slot for action buttons in the card header */
  headerActions?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Remove internal padding — useful for full-bleed tables */
  noPadding?: boolean;
}

/**
 * SectionCard — the standard card shell for all dashboard sections.
 *
 * Provides consistent border, background, radius, shadow, and padding
 * driven entirely by design tokens. All widgets and page sections
 * should use this instead of building their own card containers.
 *
 * Usage:
 *   <SectionCard title="Recent Activity" headerActions={<Button>View all</Button>}>
 *     <ActivityList />
 *   </SectionCard>
 */
export function SectionCard({
  title,
  description,
  headerActions,
  children,
  className,
  noPadding = false,
}: SectionCardProps) {
  const hasHeader = title || description || headerActions;

  return (
    <div
      className={clsx(
        "rounded-lg border border-border bg-card shadow-sm",
        !noPadding && "overflow-hidden",
        className,
      )}
    >
      {hasHeader && (
        <div className="flex items-start justify-between gap-4 border-border border-b px-4 py-3">
          <div className="min-w-0">
            {title && (
              <h2 className="font-semibold text-foreground text-sm leading-none">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-1 text-[11px] text-muted-foreground leading-snug">
                {description}
              </p>
            )}
          </div>
          {headerActions && (
            <div className="flex shrink-0 items-center gap-2">
              {headerActions}
            </div>
          )}
        </div>
      )}
      <div className={clsx(!noPadding && "p-4")}>{children}</div>
    </div>
  );
}
