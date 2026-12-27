import { createServerSupabase, isSupabaseConfigured } from "@/lib/supabase/server";
import {
  DEFAULT_DOMAINS,
  DEFAULT_GLOBAL_SETTINGS,
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_PAGES,
  DEFAULT_PROJECTS,
} from "@/lib/default-data";
import { upgradePage, upgradeProject, upgradeSection, upgradeSettings } from "@/lib/content/upgrade";
import type {
  GlobalSettings,
  HomepageSection,
  PageData,
  Project,
  SeoMetadata,
} from "@/types/cms";

export async function getGlobalSettings(): Promise<GlobalSettings> {
  if (!isSupabaseConfigured()) {
    return DEFAULT_GLOBAL_SETTINGS;
  }
  try {
    const supabase = await createServerSupabase();
    const { data, error } = await supabase
      .from("global_settings")
      .select("*")
      .eq("site_key", "default")
      .single();
    if (error || !data) return DEFAULT_GLOBAL_SETTINGS;
    // Merge over defaults so newly added settings keys never render as undefined.
    const d = DEFAULT_GLOBAL_SETTINGS;
    const row = upgradeSettings(data as GlobalSettings, d);
    return {
      ...d,
      ...row,
      brand_colors: { ...d.brand_colors, ...row.brand_colors },
      footer_config: { ...d.footer_config, ...row.footer_config },
      contact_details: { ...d.contact_details, ...row.contact_details },
      header_ctas: { ...d.header_ctas, ...row.header_ctas },
      seo_defaults: { ...d.seo_defaults, ...row.seo_defaults },
      navigation: row.navigation?.length ? row.navigation : d.navigation,
    };
  } catch {
    return DEFAULT_GLOBAL_SETTINGS;
  }
}

export async function getHomepageSections(includeAll = false): Promise<HomepageSection[]> {
  if (!isSupabaseConfigured()) {
    return includeAll
      ? DEFAULT_HOMEPAGE_SECTIONS
      : DEFAULT_HOMEPAGE_SECTIONS.filter((s) => s.is_visible && s.is_published);
  }
  try {
    const supabase = await createServerSupabase();
    let query = supabase
      .from("homepage_sections")
      .select("*")
      .order("sort_order", { ascending: true });
    if (!includeAll) {
      query = query.eq("is_visible", true).eq("is_published", true);
    }
    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return includeAll
        ? DEFAULT_HOMEPAGE_SECTIONS
        : DEFAULT_HOMEPAGE_SECTIONS.filter((s) => s.is_visible && s.is_published);
    }
    return (data as HomepageSection[]).map((s) => upgradeSection(s, DEFAULT_HOMEPAGE_SECTIONS));
  } catch {
    return DEFAULT_HOMEPAGE_SECTIONS;
  }
}

export async function getPageBySlug(slug: string): Promise<PageData | null> {
  if (!isSupabaseConfigured()) {
    return DEFAULT_PAGES.find((p) => p.slug === slug && p.is_published) ?? null;
  }
  try {
    const supabase = await createServerSupabase();
    const { data, error } = await supabase
      .from("pages")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .single();
    if (error || !data) {
      return DEFAULT_PAGES.find((p) => p.slug === slug && p.is_published) ?? null;
    }
    return upgradePage(data as PageData, DEFAULT_PAGES);
  } catch {
    return DEFAULT_PAGES.find((p) => p.slug === slug && p.is_published) ?? null;
  }
}

export async function getProjects(publishedOnly = true): Promise<Project[]> {
  if (!isSupabaseConfigured()) {
    return publishedOnly ? DEFAULT_PROJECTS.filter((p) => p.is_published) : DEFAULT_PROJECTS;
  }
  try {
    const supabase = await createServerSupabase();
    let query = supabase.from("projects").select("*").order("created_at", { ascending: false });
    if (publishedOnly) {
      query = query.eq("is_published", true);
    }
    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return publishedOnly ? DEFAULT_PROJECTS.filter((p) => p.is_published) : DEFAULT_PROJECTS;
    }
    return (data as Project[]).map((p) => upgradeProject(p, DEFAULT_PROJECTS));
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function getProjectBySlug(
  slug: string,
  publishedOnly = true
): Promise<Project | null> {
  if (!isSupabaseConfigured()) {
    return (
      DEFAULT_PROJECTS.find(
        (p) => p.slug === slug && (!publishedOnly || p.is_published)
      ) ?? null
    );
  }
  try {
    const supabase = await createServerSupabase();
    let query = supabase.from("projects").select("*").eq("slug", slug);
    if (publishedOnly) {
      query = query.eq("is_published", true);
    }
    const { data, error } = await query.maybeSingle();
    if (data) return upgradeProject(data as Project, DEFAULT_PROJECTS);
    // Fall back to the shipped project only while the table is empty (not seeded yet).
    // Otherwise a project set to draft in /admin would still be served from code.
    if (!error) {
      const { count } = await supabase.from("projects").select("id", { count: "exact", head: true });
      if (count) return null;
    }
    return DEFAULT_PROJECTS.find((p) => p.slug === slug && (!publishedOnly || p.is_published)) ?? null;
  } catch {
    return null;
  }
}

export async function getProjectByDomain(hostOrDomain: string): Promise<Project | null> {
  const cleanHost = hostOrDomain.toLowerCase().split(":")[0];
  const rootDomain = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || "oneninerezo.com").toLowerCase();

  if (!isSupabaseConfigured()) {
    const mapped = DEFAULT_DOMAINS.find((d) => d.domain.toLowerCase() === cleanHost);
    if (mapped) {
      return DEFAULT_PROJECTS.find((p) => p.id === mapped.project_id && p.is_published) ?? null;
    }
    // Also support <slug>.oneninerezo.com or <slug>.localhost
    const sub = cleanHost.endsWith(`.${rootDomain}`)
      ? cleanHost.replace(`.${rootDomain}`, "")
      : cleanHost.endsWith(".localhost")
      ? cleanHost.replace(".localhost", "")
      : null;
    if (sub && sub !== "www") {
      return (
        DEFAULT_PROJECTS.find(
          (p) => p.slug === sub && p.is_published && p.is_microsite_enabled
        ) ?? null
      );
    }
    return null;
  }

  try {
    const supabase = await createServerSupabase();
    const { data: domainRow } = await supabase
      .from("domains")
      .select("project_id")
      .eq("domain", cleanHost)
      .single();

    if (domainRow?.project_id) {
      const { data: project } = await supabase
        .from("projects")
        .select("*")
        .eq("id", domainRow.project_id)
        .eq("is_published", true)
        .single();
      if (project) return project as Project;
    }

    const sub = cleanHost.endsWith(`.${rootDomain}`)
      ? cleanHost.replace(`.${rootDomain}`, "")
      : cleanHost.endsWith(".localhost")
      ? cleanHost.replace(".localhost", "")
      : null;

    if (sub && sub !== "www") {
      const { data: project } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", sub)
        .eq("is_published", true)
        .eq("is_microsite_enabled", true)
        .single();
      if (project) return project as Project;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getSeoMetadata(
  entityType: SeoMetadata["entity_type"],
  entityId: string
): Promise<SeoMetadata | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from("seo_metadata")
      .select("*")
      .eq("entity_type", entityType)
      .eq("entity_id", entityId)
      .single();
    return (data as SeoMetadata | null) ?? null;
  } catch {
    return null;
  }
}
