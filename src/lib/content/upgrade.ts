/**
 * Content revisions for rows already stored in Supabase.
 *
 * The database was seeded from an earlier set of defaults, and DB rows win over
 * code. A plain redeploy would therefore keep showing the old text. This does a
 * three-way merge: a stored value that still equals what we originally shipped
 * takes the new text; anything edited in /admin is left exactly as it is.
 */
import previous from "./previous-defaults.json";
import type { GlobalSettings, HomepageSection, PageData, Project } from "@/types/cms";

const SKIP = new Set(["id", "created_at", "updated_at", "updated_by"]);

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function same(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((v, i) => same(v, b[i]));
  if (isObject(a) && isObject(b)) {
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((k) => k in b && same(a[k], b[k]));
  }
  return false;
}

export function merge(current: unknown, before: unknown, next: unknown): unknown {
  if (next === undefined) return current;
  if (same(current, before)) return structuredClone(next);
  if (isObject(current) && isObject(next)) {
    const base = isObject(before) ? before : {};
    const out: Record<string, unknown> = { ...current };
    for (const key of Object.keys(next)) {
      if (SKIP.has(key)) continue;
      if (key in current) out[key] = merge(current[key], base[key], next[key]);
      else if (!(key in base)) out[key] = structuredClone(next[key]);
    }
    return out;
  }
  return current;
}

export function upgradeSettings(row: GlobalSettings, next: GlobalSettings): GlobalSettings {
  return merge(row, previous.settings, next) as GlobalSettings;
}

export function upgradeSection(row: HomepageSection, next: HomepageSection[]): HomepageSection {
  return merge(
    row,
    previous.sections.find((s) => s.section_key === row.section_key),
    next.find((s) => s.section_key === row.section_key)
  ) as HomepageSection;
}

export function upgradePage(row: PageData, next: PageData[]): PageData {
  return merge(
    row,
    previous.pages.find((p) => p.slug === row.slug),
    next.find((p) => p.slug === row.slug)
  ) as PageData;
}

export function upgradeProject(row: Project, next: Project[]): Project {
  return merge(
    row,
    previous.projects.find((p) => p.slug === row.slug),
    next.find((p) => p.slug === row.slug)
  ) as Project;
}
