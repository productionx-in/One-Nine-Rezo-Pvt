import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import { ROLE_PERMISSIONS, hasPermission } from "@/lib/auth/rbac";
import type { Permission, UserProfile } from "@/types/cms";

export { ROLE_PERMISSIONS, hasPermission };

export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("*")
    .eq("id", user.id)
    .eq("is_active", true)
    .single();

  return (profile as UserProfile | null) ?? null;
}

export async function requirePermission(permission: Permission): Promise<{
  authorized: boolean;
  profile: UserProfile | null;
  error?: string;
  status?: number;
}> {
  if (!isSupabaseConfigured()) {
    return {
      authorized: false,
      profile: null,
      error: "Supabase is not configured. Connect Supabase in .env.local to authenticate.",
      status: 503,
    };
  }

  const profile = await getCurrentUserProfile();
  if (!profile) {
    return {
      authorized: false,
      profile: null,
      error: "Authentication required.",
      status: 401,
    };
  }

  if (!hasPermission(profile.role, permission)) {
    return {
      authorized: false,
      profile,
      error: `Insufficient permissions: requires ${permission}`,
      status: 403,
    };
  }

  return { authorized: true, profile };
}

export async function recordAuditLog(params: {
  userId?: string | null;
  userEmail: string;
  action: string;
  entityType: string;
  entityId?: string;
  details?: Record<string, unknown>;
}) {
  if (!isSupabaseConfigured()) return;
  try {
    const supabase = await createServerSupabase();
    await supabase.from("audit_logs").insert({
      user_id: params.userId ?? null,
      user_email: params.userEmail,
      action: params.action,
      entity_type: params.entityType,
      entity_id: params.entityId ?? "",
      details: params.details ?? {},
    });
  } catch {
    // Non-blocking audit log write
  }
}
