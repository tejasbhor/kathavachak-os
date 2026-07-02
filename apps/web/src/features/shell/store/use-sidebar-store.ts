import { create } from "zustand";

/**
 * Sidebar state store — single source of truth for sidebar collapse
 * and mobile drawer state across the entire application shell.
 *
 * Desktop collapsed state is persisted to localStorage so the user's
 * preference survives page refreshes and navigation.
 */

const STORAGE_KEY = "kv-sidebar-collapsed";

function readPersistedState(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function persistState(collapsed: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, String(collapsed));
  } catch {
    // localStorage unavailable — fail silently
  }
}

interface SidebarState {
  /** Whether the desktop sidebar is collapsed to icon-only rail */
  collapsed: boolean;
  /** Whether the mobile sidebar drawer is open */
  mobileOpen: boolean;

  /** Toggle desktop sidebar collapsed state */
  toggle: () => void;
  /** Explicitly collapse the sidebar */
  collapse: () => void;
  /** Explicitly expand the sidebar */
  expand: () => void;
  /** Set collapsed state directly */
  setCollapsed: (collapsed: boolean) => void;

  /** Open the mobile drawer */
  openMobile: () => void;
  /** Close the mobile drawer */
  closeMobile: () => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  collapsed: readPersistedState(),
  mobileOpen: false,

  toggle: () =>
    set((state) => {
      const next = !state.collapsed;
      persistState(next);
      return { collapsed: next };
    }),

  collapse: () => {
    persistState(true);
    set({ collapsed: true });
  },

  expand: () => {
    persistState(false);
    set({ collapsed: false });
  },

  setCollapsed: (collapsed: boolean) => {
    persistState(collapsed);
    set({ collapsed });
  },

  openMobile: () => set({ mobileOpen: true }),

  closeMobile: () => set({ mobileOpen: false }),
}));
