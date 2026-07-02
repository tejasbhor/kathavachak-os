"use client";

import { clsx } from "clsx";
import type { ReactNode } from "react";
import { ContentContainer, type ContentVariant } from "./ContentContainer";

interface PageContainerProps {
  /** Page title displayed in the sticky header bar */
  title?: string;
  /** Page description displayed below the title */
  description?: string;
  /** Action buttons rendered on the right side of the header */
  actions?: ReactNode;
  /** Optional breadcrumb content rendered above the title */
  breadcrumbs?: ReactNode;
  /** Layout width variant for page content wrapping. Set to 'none' to bypass. */
  variant?: ContentVariant | "none";
  children: ReactNode;
}

/**
 * Page-level container — provides a sticky page header with title,
 * description, actions, and optional breadcrumbs.
 *
 * Automatically wraps children in ContentContainer with the specified variant
 * (default is "wide") to maintain standard page widths globally.
 */
export function PageContainer({
  title,
  description,
  actions,
  breadcrumbs,
  variant = "wide",
  children,
}: PageContainerProps) {
  const hasHeader = title || description || actions || breadcrumbs;

  return (
    <div className="flex min-w-0 flex-1 flex-col animate-fade-in duration-200">
      {hasHeader && (
        <div
          className={clsx(
            "sticky top-0 z-[var(--kv-z-sticky)]",
            "flex flex-col gap-3 border-border border-b",
            "bg-background/80 backdrop-blur-md",
            "px-[var(--kv-shell-padding-sm)] md:px-[var(--kv-shell-padding)]",
            "py-3 md:py-4",
            "md:flex-row md:items-center md:justify-between",
          )}
        >
          <div className="space-y-1">
            {breadcrumbs && (
              <nav
                aria-label="Breadcrumb"
                className="text-xs text-muted-foreground mb-1"
              >
                {breadcrumbs}
              </nav>
            )}
            {title && (
              <h1 className="font-sans font-semibold text-xl text-foreground tracking-tight">
                {title}
              </h1>
            )}
            {description && (
              <p className="max-w-xl font-sans text-muted-foreground text-sm leading-relaxed">
                {description}
              </p>
            )}
          </div>
          {actions && (
            <div className="flex shrink-0 items-center gap-3">{actions}</div>
          )}
        </div>
      )}
      <div className="min-h-0 flex-1">
        {variant === "none" ? (
          children
        ) : (
          <ContentContainer variant={variant}>{children}</ContentContainer>
        )}
      </div>
    </div>
  );
}
