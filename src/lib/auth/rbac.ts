import type { Permission, UserRole } from "@/types/cms";

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  super_admin: [
    "content.edit",
    "content.publish",
    "projects.create",
    "projects.edit",
    "projects.publish",
    "projects.delete",
    "media.upload",
    "media.delete",
    "enquiries.view",
    "enquiries.manage",
    "enquiries.export",
    "domains.manage",
    "seo.manage",
    "settings.manage",
    "users.manage",
    "audit.view",
  ],
  administrator: [
    "content.edit",
    "content.publish",
    "projects.create",
    "projects.edit",
    "projects.publish",
    "projects.delete",
    "media.upload",
    "media.delete",
    "enquiries.view",
    "enquiries.manage",
    "enquiries.export",
    "domains.manage",
    "seo.manage",
    "settings.manage",
    "audit.view",
  ],
  content_editor: [
    "content.edit",
    "content.publish",
    "projects.edit",
    "media.upload",
    "seo.manage",
  ],
  project_manager: [
    "projects.create",
    "projects.edit",
    "projects.publish",
    "media.upload",
    "domains.manage",
    "enquiries.view",
    "seo.manage",
  ],
  lead_manager: [
    "enquiries.view",
    "enquiries.manage",
    "enquiries.export",
  ],
};

export function hasPermission(role: UserRole | undefined, permission: Permission): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}
