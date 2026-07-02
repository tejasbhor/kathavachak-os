import type { UserRole } from "./roles";
import { ROLE_PERMISSIONS, type Permission } from "./permissions";

/**
 * Checks if a user role has the required permission capability.
 */
export function hasPermission(role: string | null | undefined, permission: Permission): boolean {
  if (!role) return false;
  const userRole = role as UserRole;
  const permissions = ROLE_PERMISSIONS[userRole] || [];
  return permissions.includes(permission) || permissions.includes("manage:all");
}

// Reusable capability guards
export const canManageClients = (role: string | null | undefined) => hasPermission(role, "manage:clients");
export const canManageDocuments = (role: string | null | undefined) => hasPermission(role, "manage:documents");
export const canManageOnboarding = (role: string | null | undefined) => hasPermission(role, "manage:onboarding");
export const canManageTeam = (role: string | null | undefined) => hasPermission(role, "manage:team");
export const canManageSettings = (role: string | null | undefined) => hasPermission(role, "manage:settings");
export const canViewDashboard = (role: string | null | undefined) => hasPermission(role, "view:dashboard");
