import { DEFAULT_PROJECTS } from "@/lib/default-data";
import { DELIVERED_PROJECTS } from "@/lib/content/archive";
import { createAdminSupabase } from "@/lib/supabase/server";

/**
 * Copies the developments live on the website (Nandana, MyCasa, Vasavi Enclave) and the
 * delivered portfolio (with the original project photos) into the CMS. Existing slugs are
 * never overwritten, so it is safe to run more than once.
 */
export async function seedStarterProjects(): Promise<{ ok: boolean; count: number; error?: string }> {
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
  const { error } = await createAdminSupabase()
    .from("projects")
    .upsert([...live, ...delivered], { onConflict: "slug", ignoreDuplicates: true });
  return { ok: !error, count: live.length + delivered.length, error: error?.message };
}
