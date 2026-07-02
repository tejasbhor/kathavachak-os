import type { UserRole } from "./roles";

export type Permission =
  | "manage:all"
  | "manage:clients"
  | "manage:documents"
  | "manage:onboarding"
  | "manage:team"
  | "manage:settings"
  | "view:dashboard";

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  SUPER_ADMIN: [
    "manage:all",
    "manage:clients",
    "manage:documents",
    "manage:onboarding",
    "manage:team",
    "manage:settings",
    "view:dashboard",
  ],
  ADMIN: [
    "manage:clients",
    "manage:documents",
    "manage:onboarding",
    "manage:team",
    "view:dashboard",
  ],
  CLIENT_SUCCESS: ["manage:onboarding", "view:dashboard"],
  CONTENT_MANAGER: ["manage:documents", "view:dashboard"],
  CONTENT_WRITER: ["manage:documents", "view:dashboard"],
  VIDEO_EDITOR: ["view:dashboard"],
  GRAPHIC_DESIGNER: ["view:dashboard"],
  BUSINESS_DEVELOPMENT: ["view:dashboard"],
  FINANCE: ["view:dashboard"],
  CLIENT: [], // Client portal has its own separate permission flows later
};
