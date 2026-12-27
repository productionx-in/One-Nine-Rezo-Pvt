import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowUpRight, Building2, CheckCircle2, FileText, Image as ImageIcon, Inbox,
  LayoutTemplate, Plus, Sparkles, Archive,
} from "lucide-react";
import { getCurrentUserProfile } from "@/lib/auth/permissions";
import { createServerSupabase } from "@/lib/supabase/server";
import { hasPermission } from "@/lib/auth/rbac";
import { seedStarterProjects } from "@/lib/data/seed-projects";
import { upgradeProject } from "@/lib/content/upgrade";
import { DEFAULT_PROJECTS } from "@/lib/default-data";
import type { Project } from "@/types/cms";
import { SeedStarterButton } from "@/components/admin/SeedStarterButton";

export const dynamic = "force-dynamic";

type Row = {
  id: string; slug: string; name: string; status_label: string; location: string;
  is_published: boolean; is_featured: boolean; relationship_type: string | null;
  hero_config: { image?: string } | null; developer_details: { archived?: boolean } | null;
};

const ROLE_LABEL: Record<string, string> = {
  onr_developed: "Developed by One Nine Rezo",
  onr_promoted: "Promoted by One Nine Rezo",
  third_party_marketed: "Signature Presentation",
};

export default async function AdminDashboardPage() {
  const profile = await getCurrentUserProfile();
  if (!profile) redirect("/admin/login");

  const supabase = await createServerSupabase();
  // First visit with an empty CMS: load the live developments automatically.
  if (hasPermission(profile.role, "settings.manage")) {
    const { count } = await supabase.from("projects").select("id", { count: "exact", head: true });
    if (count === 0) await seedStarterProjects().catch(() => undefined);
  }
  const [{ data: projects }, { data: enquiries }, { data: logs }] = await Promise.all([
    supabase.from("projects")
      .select("id, slug, name, status_label, location, is_published, is_featured, relationship_type, hero_config, developer_details")
      .order("is_published", { ascending: false }).order("is_featured", { ascending: false }),
    supabase.from("enquiries").select("id, status, project_name, created_at").order("created_at", { ascending: false }),
    supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(6),
  ]);

  const all = ((projects || []) as Row[]).map((p) => upgradeProject(p as unknown as Project, DEFAULT_PROJECTS) as unknown as Row);
  const live = all.filter((p) => p.is_published);
  const delivered = all.filter((p) => p.developer_details?.archived);
  const drafts = all.length - live.length - delivered.length;
  const enq = enquiries || [];
  const newEnq = enq.filter((e) => e.status === "New").length;
  const byProject = new Map<string, number>();
  for (const e of enq) byProject.set(e.project_name || "General", (byProject.get(e.project_name || "General") || 0) + 1);
  const hr = new Date().getUTCHours() + 5.5;
  const greeting = hr % 24 < 12 ? "Good morning" : hr % 24 < 17 ? "Good afternoon" : "Good evening";
  const firstName = (profile.full_name || profile.email).split(/[ @]/)[0];

  const stats = [
    { label: "Live developments", value: live.length, icon: CheckCircle2, tone: "bg-[var(--onr-light-green)] text-[var(--onr-nature-green)]" },
    { label: "Delivered projects", value: delivered.length, icon: Archive, tone: "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]" },
    { label: "Drafts", value: drafts, icon: FileText, tone: "bg-slate-100 text-slate-600" },
    { label: "Total enquiries", value: enq.length, icon: Inbox, tone: "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)]" },
    { label: "New enquiries", value: newEnq, icon: Sparkles, tone: "bg-amber-50 text-amber-600" },
  ];
  const actions = [
    { href: "/admin/projects", label: "Add project", icon: Plus },
    { href: "/admin/homepage", label: "Edit homepage", icon: LayoutTemplate },
    { href: "/admin/media", label: "Upload media", icon: ImageIcon },
    { href: "/admin/enquiries", label: "View enquiries", icon: Inbox },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1d4466] via-[var(--onr-deep-blue)] to-[#4a8cc0] p-7 text-white shadow-[0_24px_48px_-24px_rgba(36,84,122,0.7)] sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-[var(--onr-nature-green)]/30" />
        <div className="relative max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Control panel</p>
          <h1 className="font-heading mt-2 text-3xl font-bold sm:text-4xl">{greeting}, {firstName}.</h1>
          <p className="mt-2 text-white/80">Manage developments, pages, media and enquiries for One Nine Rezo.</p>
          {all.length === 0 && (
            <div className="mt-6 rounded-2xl bg-white/10 p-5 backdrop-blur">
              <p className="font-semibold">Your project list is empty.</p>
              <p className="mt-1 text-sm text-white/80">
                Load Nandana, Bollineni&apos;s MyCasa, Vasavi Enclave and the delivered portfolio (with their photos) so you can edit them here.
              </p>
              <div className="mt-4"><SeedStarterButton /></div>
            </div>
          )}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${s.tone}`}><s.icon className="h-5 w-5" /></span>
            <div className="font-heading mt-4 text-3xl font-bold text-[var(--onr-dark-text)]">{s.value}</div>
            <div className="mt-0.5 text-xs font-medium text-[var(--onr-secondary-text)]">{s.label}</div>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {actions.map((a) => (
          <Link key={a.href} href={a.href} className="group flex items-center justify-between rounded-3xl border border-black/5 bg-white px-5 py-4 text-sm font-semibold text-[var(--onr-dark-text)] shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--onr-primary-blue)] hover:shadow-md">
            <span className="flex items-center gap-2.5"><a.icon className="h-4 w-4 text-[var(--onr-deep-blue)]" />{a.label}</span>
            <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-[var(--onr-primary-blue)]" />
          </Link>
        ))}
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-heading text-xl font-bold text-[var(--onr-dark-text)]">Developments</h2>
          <Link href="/admin/projects" className="text-sm font-semibold text-[var(--onr-deep-blue)] hover:underline">Manage all →</Link>
        </div>
        {all.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[var(--onr-hairline)] bg-white p-8 text-center text-sm text-[var(--onr-secondary-text)]">No projects yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {all.slice(0, 12).map((p) => {
              const archived = p.developer_details?.archived;
              return (
                <Link key={p.id} href="/admin/projects" className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="relative aspect-[16/10] bg-[var(--onr-light-blue)]">
                    {p.hero_config?.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.hero_config.image} alt="" className={`h-full w-full object-cover ${archived ? "grayscale-[40%]" : ""}`} />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center text-sm text-[var(--onr-secondary-text)]">No photo yet</span>
                    )}
                    <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold ${p.is_published ? "bg-[var(--onr-nature-green)] text-white" : archived ? "bg-white/90 text-[var(--onr-deep-blue)]" : "bg-slate-800/80 text-white"}`}>
                      {p.is_published ? "Live" : archived ? "Delivered" : "Draft"}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading font-bold text-[var(--onr-dark-text)]">{p.name}</h3>
                    <p className="mt-0.5 text-xs text-[var(--onr-secondary-text)]">{p.location || p.status_label}</p>
                    <p className="mt-3 text-[11px] font-medium text-[var(--onr-deep-blue)]">
                      {p.relationship_type ? ROLE_LABEL[p.relationship_type] : p.status_label}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
          <h2 className="font-heading mb-4 flex items-center gap-2 text-base font-bold text-[var(--onr-dark-text)]"><Building2 className="h-4 w-4 text-[var(--onr-deep-blue)]" />Enquiries by project</h2>
          {byProject.size === 0 ? <p className="text-sm text-[var(--onr-secondary-text)]">No enquiries recorded yet.</p> : (
            <div className="divide-y divide-slate-100">
              {Array.from(byProject.entries()).slice(0, 6).map(([name, count]) => (
                <div key={name} className="flex items-center justify-between py-2.5 text-sm">
                  <span>{name}</span>
                  <span className="rounded-full bg-[var(--onr-light-blue)] px-3 py-0.5 text-xs font-semibold text-[var(--onr-deep-blue)]">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
          <h2 className="font-heading mb-4 text-base font-bold text-[var(--onr-dark-text)]">Recent activity</h2>
          {(logs || []).length === 0 ? <p className="text-sm text-[var(--onr-secondary-text)]">No recent activity.</p> : (
            <div className="divide-y divide-slate-100">
              {(logs || []).map((l) => (
                <div key={l.id} className="py-2.5 text-xs">
                  <div className="flex justify-between gap-3"><span className="font-semibold">{l.action}</span><span className="text-[var(--onr-secondary-text)]">{new Date(l.created_at).toLocaleDateString()}</span></div>
                  <div className="mt-0.5 text-[var(--onr-secondary-text)]">{l.user_email} • {l.entity_type}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
