"use client";

import { clsx } from "clsx";
import { X, LogOut } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { BRAND } from "@/config/branding";
import { NAVIGATION_SECTIONS } from "@/constants/navigation";
import { authClient } from "@/lib/auth-client";
import { useSidebarStore } from "../store/use-sidebar-store";
import { Header } from "./Header";
import { Navigation } from "./Navigation";
import { Sidebar } from "./Sidebar";

interface AppShellProps {
  children: React.ReactNode;
}

/**
 * Application Shell — the root layout wrapper for the authenticated dashboard.
 *
 * Architecture:
 *   ┌──────────┬──────────────────────────────────┐
 *   │          │  Header (sticky, z-header)        │
 *   │ Sidebar  ├──────────────────────────────────┤
 *   │ (fixed)  │  <main> scrollable content area  │
 *   │          │                                   │
 *   └──────────┴──────────────────────────────────┘
 *
 * Mobile: Sidebar is a slide-out drawer (always in DOM, CSS-animated).
 * State: Managed by Zustand (useSidebarStore) for persistence.
 */
export function AppShell({ children }: AppShellProps) {
  const mobileOpen = useSidebarStore((s) => s.mobileOpen);
  const closeMobile = useSidebarStore((s) => s.closeMobile);
  const openMobile = useSidebarStore((s) => s.openMobile);
  const router = useRouter();

  const drawerRef = useRef<HTMLDivElement>(null);

  const handleSignOut = () => {
    authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  };

  // ── Escape key closes mobile drawer ──
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        closeMobile();
      }
    },
    [mobileOpen, closeMobile],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [handleEscape]);

  // ── Lock body scroll when mobile drawer is open ──
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="flex h-svh w-screen overflow-hidden bg-background text-foreground font-sans">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* ── Mobile Drawer (always in DOM, CSS-animated) ── */}
      <div
        className={clsx(
          "fixed inset-0 z-[var(--kv-z-modal)] md:hidden",
          "transition-visibility duration-300",
          mobileOpen
            ? "visible"
            : "invisible pointer-events-none",
        )}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop overlay */}
        <div
          className={clsx(
            "absolute inset-0 bg-black/40 backdrop-blur-sm",
            "transition-opacity duration-300 ease-[var(--kv-ease-out)]",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={closeMobile}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") closeMobile();
          }}
          role="button"
          tabIndex={-1}
          aria-label="Close sidebar"
        />

        {/* Slide-out panel */}
        <div
          ref={drawerRef}
          className={clsx(
            "relative flex w-full max-w-[var(--kv-sidebar-width)] h-full flex-col",
            "border-sidebar-border border-r bg-sidebar",
            "transition-transform duration-300 ease-[var(--kv-ease-out)]",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          {/* Drawer Header */}
          <div className="flex h-[var(--kv-header-height)] shrink-0 items-center justify-between border-sidebar-border border-b px-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground font-display text-sm font-semibold">
                {BRAND.logo.symbol}
              </div>
              <span className="font-display font-semibold text-foreground text-sm tracking-tight">
                {BRAND.name}
              </span>
            </div>
            <button
              type="button"
              onClick={closeMobile}
              className="cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Navigation */}
          <div className="flex-1 overflow-y-auto">
            <Navigation sections={NAVIGATION_SECTIONS} />
          </div>

          {/* Drawer Footer */}
          <div className="shrink-0 border-sidebar-border border-t bg-background/20 px-3 py-3 space-y-2">
            <button
              type="button"
              onClick={handleSignOut}
              className="group flex w-full items-center gap-3 rounded-lg px-3 py-2 font-medium text-xs text-muted-foreground transition-all duration-150 ease-[var(--kv-ease-out)] hover:bg-destructive/10 hover:text-destructive cursor-pointer"
            >
              <LogOut className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-105" />
              <span className="truncate">Sign Out</span>
            </button>
            <div className="flex flex-col px-3 font-sans text-[9px] text-muted-foreground/60">
              <span className="font-medium">{BRAND.legalName}</span>
              <span className="mt-0.5 opacity-60">Version 1.0.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Content Area ── */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header onMenuTrigger={openMobile} />

        <main className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-background/50">
          {children}
        </main>
      </div>
    </div>
  );
}
