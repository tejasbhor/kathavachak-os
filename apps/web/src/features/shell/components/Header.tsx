"use client";

import { clsx } from "clsx";
import { Menu, Search } from "lucide-react";
import type { ReactNode } from "react";
import { ModeToggle } from "@/components/mode-toggle";

interface HeaderProps {
  /** Callback to open mobile sidebar drawer */
  onMenuTrigger: () => void;
  /** Optional breadcrumbs rendered on the left (desktop only) */
  breadcrumbs?: ReactNode;
}

/**
 * Application header — sticky top bar for global controls.
 *
 * Left:   Mobile hamburger (hidden on desktop) / Breadcrumbs slot (desktop)
 * Center: Global search trigger (Cmd+K pill) — visual placeholder
 * Right:  Theme toggle
 *
 * Height is driven by --kv-header-height (56px).
 * Z-index uses the --kv-z-header token.
 */
export function Header({ onMenuTrigger, breadcrumbs }: HeaderProps) {
  return (
    <header
      className={clsx(
        "sticky top-0 flex shrink-0 items-center justify-between",
        "h-[var(--kv-header-height)]",
        "border-border border-b bg-background/80 backdrop-blur-md",
        "px-4 z-[var(--kv-z-header)]",
      )}
    >
      {/* Left section: Mobile menu trigger + breadcrumbs */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onMenuTrigger}
          className="-ml-2 cursor-pointer rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
          aria-label="Open sidebar menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Breadcrumbs slot — visible on desktop only */}
        {breadcrumbs && (
          <nav
            aria-label="Breadcrumb"
            className="hidden md:flex items-center text-sm text-muted-foreground"
          >
            {breadcrumbs}
          </nav>
        )}
      </div>

      {/* Center section: Global search trigger (Cmd+K) — placeholder */}
      <button
        type="button"
        className={clsx(
          "hidden md:flex items-center gap-2",
          "rounded-lg border border-border bg-muted/50 px-3 py-1.5",
          "text-muted-foreground text-sm font-sans",
          "transition-colors duration-150 ease-[var(--kv-ease-out)]",
          "hover:bg-muted hover:text-foreground",
          "cursor-pointer select-none",
        )}
        aria-label="Search (Cmd+K)"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="text-xs">Search...</span>
        <kbd className="ml-2 hidden lg:inline-flex items-center gap-0.5 rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-mono font-medium text-muted-foreground/70">
          ⌘K
        </kbd>
      </button>

      {/* Right section: Theme switcher */}
      <div className="flex items-center gap-3">
        <ModeToggle />
      </div>
    </header>
  );
}
