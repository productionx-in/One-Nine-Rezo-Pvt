"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Search,
  Settings,
  Users,
  Menu,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { hasPermission } from "@/lib/auth/rbac";
import type { Permission, UserProfile } from "@/types/cms";

interface AdminSidebarProps {
  profile: UserProfile;
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  permission?: Permission;
}> = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Homepage Editor", href: "/admin/homepage", icon: LayoutTemplate, permission: "content.edit" },
  { label: "Pages", href: "/admin/pages", icon: FileText, permission: "content.edit" },
  { label: "Projects & Builder", href: "/admin/projects", icon: Building2, permission: "projects.edit" },
  { label: "Domains & Microsites", href: "/admin/domains", icon: Globe, permission: "domains.manage" },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon, permission: "media.upload" },
  { label: "Enquiries & Leads", href: "/admin/enquiries", icon: Inbox, permission: "enquiries.view" },
  { label: "SEO Manager", href: "/admin/seo", icon: Search, permission: "seo.manage" },
  { label: "Brand Settings", href: "/admin/settings", icon: Settings, permission: "settings.manage" },
  { label: "Users & Audit", href: "/admin/users", icon: Users, permission: "users.manage" },
];

export function AdminSidebar({ profile }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  const items = NAV_ITEMS.filter((i) => !i.permission || hasPermission(profile.role, i.permission));
  const current = items.find((i) => (i.href === "/admin" ? pathname === "/admin" : pathname.startsWith(i.href)));
  const initials = (profile.full_name || profile.email).slice(0, 2).toUpperCase();

  return (
    <>
      {/* Mobile / tablet top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-black/5 bg-white/75 px-4 py-3 backdrop-blur-xl lg:hidden">
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="-ml-2 rounded-xl p-2 text-[var(--cms-text)] hover:bg-black/5">
          <Menu className="h-5 w-5" />
        </button>
        <span className="text-[15px] font-semibold">{current?.label ?? "CMS"}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--onr-deep-blue)] text-[11px] font-semibold text-white">{initials}</span>
      </header>

      {open && <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} aria-hidden />}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-black/5 bg-white/80 backdrop-blur-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:translate-x-0 ${
          open ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 pb-3 pt-6">
          <Link href="/admin" className="block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/ONR_Logo.png" alt="One Nine Rezo" className="h-9 w-auto" />
          </Link>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-full p-2 text-[var(--cms-muted)] hover:bg-black/5 lg:hidden">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--cms-muted)]">Control panel</div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-3">
          {items.map((item) => {
            const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-all ${
                  active
                    ? "bg-[var(--onr-deep-blue)] text-white shadow-[0_6px_16px_-6px_rgba(36,84,122,0.6)]"
                    : "text-[var(--cms-text)]/80 hover:bg-black/[0.05]"
                }`}
              >
                <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? "" : "text-[var(--onr-deep-blue)]/80"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="m-3 rounded-2xl bg-black/[0.04] p-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--onr-deep-blue)] text-xs font-semibold text-white">{initials}</span>
            <div className="min-w-0">
              <div className="truncate text-[13px] font-semibold">{profile.full_name || profile.email}</div>
              <div className="text-[11px] capitalize text-[var(--cms-muted)]">{profile.role.replace("_", " ")}</div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link href="/" target="_blank" className="flex items-center justify-center gap-1.5 rounded-xl bg-white px-2 py-2 text-xs font-medium shadow-sm hover:shadow">
              <ExternalLink className="h-3.5 w-3.5" /> View site
            </Link>
            <button type="button" onClick={handleSignOut} className="flex items-center justify-center gap-1.5 rounded-xl bg-white px-2 py-2 text-xs font-medium text-red-600 shadow-sm hover:shadow">
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
