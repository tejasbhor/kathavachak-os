import { FileText, LayoutDashboard, type LucideIcon, Settings, Users, Send } from "lucide-react";

export type NavigationItem = {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
  children?: NavigationItem[];
  disabled?: boolean;
  /** Future: restrict visibility by role (e.g. ["admin", "manager"]) */
  roles?: string[];
  /** Future: group key for workspace-aware navigation */
  group?: string;
};

export type NavigationSection = {
  id: string;
  title: string;
  items: NavigationItem[];
};

export const NAVIGATION_SECTIONS: NavigationSection[] = [
  {
    id: "track",
    title: "Track",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        id: "submissions",
        label: "Submissions",
        href: "/submissions",
        icon: Send,
      },
    ],
  },
  {
    id: "organize",
    title: "Organize",
    items: [
      {
        id: "clients",
        label: "Clients",
        href: "/clients",
        icon: Users,
      },
      {
        id: "documents",
        label: "Documents",
        href: "/documents",
        icon: FileText,
      },
    ],
  },
  {
    id: "admin",
    title: "Admin",
    items: [
      {
        id: "settings",
        label: "Settings",
        href: "/settings",
        icon: Settings,
      },
    ],
  },
];

// Fallback for any deprecated direct references
export const NAVIGATION_ITEMS: NavigationItem[] = NAVIGATION_SECTIONS.flatMap(s => s.items);

