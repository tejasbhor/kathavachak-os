"use client";

import { clsx } from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";
import { BRAND } from "@/config/branding";
import { NAVIGATION_SECTIONS } from "@/constants/navigation";
import UserMenu from "@/components/user-menu";
import { useSidebarStore } from "../store/use-sidebar-store";
import { Navigation } from "./Navigation";

/**
 * Desktop sidebar — persistent, collapsible navigation rail.
 * Styled in a premium ChatGPT/Anthropic/Zoho layout.
 *
 * Width is driven by CSS custom properties:
 *   expanded  → var(--kv-sidebar-width)   (240px)
 *   collapsed → var(--kv-sidebar-collapsed) (68px)
 *
 * State is managed by Zustand (useSidebarStore) with localStorage
 * persistence, so the user's preference survives across sessions.
 *
 * Keyboard shortcut: Cmd+B / Ctrl+B toggles collapsed state.
 */
export function Sidebar() {
  const collapsed = useSidebarStore((s) => s.collapsed);
  const toggle = useSidebarStore((s) => s.toggle);

  // ── Keyboard shortcut: Cmd+B / Ctrl+B ──
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "b") {
        e.preventDefault();
        toggle();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggle]);

  return (
    <aside
      style={{
        width: collapsed
          ? "var(--kv-sidebar-collapsed)"
          : "var(--kv-sidebar-width)",
      }}
      className={clsx(
        "relative hidden h-full shrink-0 select-none flex-col",
        "border-sidebar-border border-r bg-sidebar",
        "transition-[width] duration-300 ease-[var(--kv-ease-in-out)]",
        "md:flex",
      )}
    >
      {/* Brand Header — Borderless to flow into list */}
      <div className="flex h-[var(--kv-header-height)] shrink-0 items-center justify-between px-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={toggle}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground font-display text-sm font-semibold cursor-pointer hover:opacity-90 transition-opacity"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {BRAND.logo.symbol}
          </button>
          <div
            className={clsx(
              "flex min-w-0 flex-col overflow-hidden transition-[opacity,max-width] duration-200 ease-[var(--kv-ease-out)]",
              collapsed ? "max-w-0 opacity-0" : "max-w-[120px] opacity-100",
            )}
          >
            <span className="whitespace-nowrap font-display font-semibold text-foreground text-sm leading-none tracking-tight">
              {BRAND.name}
            </span>
            <span className="mt-0.5 whitespace-nowrap truncate font-sans text-[10px] text-muted-foreground/80">
              OS
            </span>
          </div>
        </div>

        {!collapsed && (
          <button
            type="button"
            onClick={toggle}
            className="cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            title="Collapse sidebar"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto">
        <Navigation sections={NAVIGATION_SECTIONS} collapsed={collapsed} />
      </div>

      {/* Sidebar Footer Controls & Legal */}
      <div className="shrink-0 border-sidebar-border border-t bg-background/20 px-3 py-3 space-y-2">
        {/* Consolidated Profile Menu (ChatGPT Style) */}
        <UserMenu collapsed={collapsed} />


        {/* Brand Copyright */}
        <div
          className={clsx(
            "overflow-hidden px-3 transition-[opacity,max-height] duration-200 ease-[var(--kv-ease-out)]",
            collapsed ? "max-h-4 opacity-60" : "max-h-12 opacity-100",
          )}
        >
          {!collapsed ? (
            <div className="flex flex-col text-[9px] text-muted-foreground/60 font-sans">
              <span className="font-medium">{BRAND.legalName}</span>
              <span className="mt-0.5 opacity-60">Version 1.0.0</span>
            </div>
          ) : (
            <div className="text-center font-sans text-[9px] text-muted-foreground/60 opacity-60">
              v1
            </div>
          )}
        </div>
      </div>


    </aside>
  );
}
