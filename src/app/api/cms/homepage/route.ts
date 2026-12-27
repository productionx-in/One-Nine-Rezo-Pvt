import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, requirePermission } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";
import { DEFAULT_HOMEPAGE_SECTIONS } from "@/lib/default-data";
import { upgradeSection } from "@/lib/content/upgrade";

export async function GET() {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const supabase = await createServerSupabase();
  const { data, error } = await supabase
    .from("homepage_sections")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  // Show the editor what the site shows: built-in sections that were never saved, and current text.
  const rows = (data || []).map((s) => upgradeSection(s, DEFAULT_HOMEPAGE_SECTIONS));
  const missing = DEFAULT_HOMEPAGE_SECTIONS.filter((d) => !rows.some((r) => r.section_key === d.section_key));
  return NextResponse.json({ sections: [...rows, ...missing].sort((a, b) => a.sort_order - b.sort_order) });
}

export async function PUT(request: NextRequest) {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const body = await request.json();
  const sections = body.sections;
  if (!Array.isArray(sections)) {
    return NextResponse.json({ error: "sections array is required." }, { status: 400 });
  }

  const supabase = await createServerSupabase();
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    const payload = {
      section_key: s.section_key || `custom_${Date.now()}_${i}`,
      section_type: s.section_type || "custom_content",
      title: s.title || "",
      subtitle: s.subtitle || "",
      content: s.content || {},
      media_url: s.media_url || "",
      mobile_media_url: s.mobile_media_url || "",
      video_url: s.video_url || "",
      overlay_opacity: typeof s.overlay_opacity === "number" ? s.overlay_opacity : 0.35,
      cta_primary_label: s.cta_primary_label || "",
      cta_primary_href: s.cta_primary_href || "",
      cta_secondary_label: s.cta_secondary_label || "",
      cta_secondary_href: s.cta_secondary_href || "",
      sort_order: i + 1,
      is_visible: Boolean(s.is_visible),
      is_published: s.is_published !== false,
      updated_at: new Date().toISOString(),
      updated_by: auth.profile.id,
    };

    if (s.id && !String(s.id).startsWith("sec-") && !String(s.id).startsWith("new-")) {
      await supabase.from("homepage_sections").update(payload).eq("id", s.id);
    } else {
      await supabase
        .from("homepage_sections")
        .upsert(payload, { onConflict: "section_key" });
    }
  }

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "homepage.updated",
    entityType: "homepage",
    details: { sectionCount: sections.length },
  });

  const { data: updated } = await supabase
    .from("homepage_sections")
    .select("*")
    .order("sort_order", { ascending: true });

  return NextResponse.json({ sections: updated });
}

export async function DELETE(request: NextRequest) {
  const auth = await requirePermission("content.edit");
  if (!auth.authorized || !auth.profile) {
    return NextResponse.json({ error: auth.error }, { status: auth.status || 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Section id is required." }, { status: 400 });

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("homepage_sections").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await recordAuditLog({
    userId: auth.profile.id,
    userEmail: auth.profile.email,
    action: "homepage.section_deleted",
    entityType: "homepage_section",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}
