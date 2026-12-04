import { NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createAdminSupabase } from "@/lib/supabase/server";
import { DEFAULT_PROJECTS } from "@/lib/default-data";
import { DELIVERED_PROJECTS } from "@/lib/content/archive";

export const dynamic = "force-dynamic";

/**
 * One-click "Load starter content": copies the developments that are live on the
 * website (Nandana, MyCasa, Vasavi Enclave) and the delivered portfolio (with the
 * original project photos) into the CMS so they can be edited there.
 * Safe to run more than once: existing slugs are never overwritten.
 */
export async function POST() {
  const auth = await requirePermission("settings.manage");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }

  const live = DEFAULT_PROJECTS.map((p) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { created_at, updated_at, ...row } = p;
    return row;
  });

  const delivered = DELIVERED_PROJECTS.map((d) => ({
    slug: d.slug,
    name: d.name,
    category: "Delivered Projects",
    status_label: "Delivered · Sold out",
    relationship_type: null,
    relationship_disclosure: "",
    developer_name: "",
    developer_details: { archived: true, type: d.type, size: d.size },
    location: `${d.area}, Hyderabad`,
    short_description: `${d.type} · ${d.size}`,
    full_description: "",
    hero_config: { image: d.image },
    gallery: [{ url: d.image, alt: d.name }],
    is_featured: false,
    is_published: false,
  }));

  const admin = createAdminSupabase();
  const { error } = await admin
    .from("projects")
    .upsert([...live, ...delivered], { onConflict: "slug", ignoreDuplicates: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "seed_starter_content",
    entityType: "projects",
    details: { projects: live.length + delivered.length },
  });

  return NextResponse.json({ ok: true, projects: live.length + delivered.length });
}
