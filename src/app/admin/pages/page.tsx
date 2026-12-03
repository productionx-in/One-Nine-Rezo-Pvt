"use client";

import React, { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { BlockBuilderEditor } from "@/components/admin/BlockBuilderEditor";
import type { PageData } from "@/types/cms";

export default function AdminPagesManager() {
  const [pages, setPages] = useState<PageData[]>([]);
  const [selected, setSelected] = useState<PageData | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/cms/pages")
      .then((r) => r.json())
      .then((d) => {
        if (d.pages) {
          setPages(d.pages);
          if (d.pages[0]) setSelected(d.pages[0]);
        }
      });
  }, []);

  async function createPage(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/cms/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, slug: newSlug, is_published: true }),
    });
    const data = await res.json();
    if (res.ok && data.page) {
      setPages([...pages, data.page]);
      setSelected(data.page);
      setNewTitle("");
      setNewSlug("");
      setMessage("Landing page created.");
    } else {
      setMessage(data.error || "Failed to create page.");
    }
  }

  async function saveSelected() {
    if (!selected) return;
    setSaving(true);
    setMessage("");
    const res = await fetch(`/api/cms/pages/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selected),
    });
    const data = await res.json();
    setSaving(false);
    if (res.ok && data.page) {
      setPages(pages.map((p) => (p.id === data.page.id ? data.page : p)));
      setSelected(data.page);
      setMessage("Page saved successfully.");
    } else {
      setMessage(data.error || "Failed to save page.");
    }
  }

  async function deleteSelected() {
    if (!selected || selected.is_system_page) return;
    if (!confirm(`Delete page "${selected.title}"?`)) return;
    const res = await fetch(`/api/cms/pages/${selected.id}`, { method: "DELETE" });
    if (res.ok) {
      const remaining = pages.filter((p) => p.id !== selected.id);
      setPages(remaining);
      setSelected(remaining[0] || null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
          Pages &amp; Landing Pages
        </h1>
        <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
          Edit corporate pages, legal pages, or create new custom landing pages.
        </p>
      </div>

      {message && (
        <div className="rounded-sm border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-2.5 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-sm border border-slate-200 bg-white p-4">
            <h2 className="font-heading mb-3 text-sm font-semibold text-[var(--onr-dark-text)]">
              All Pages
            </h2>
            <div className="space-y-1">
              {pages.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelected(p)}
                  className={`flex w-full items-center justify-between rounded-sm px-3 py-2 text-left text-sm ${
                    selected?.id === p.id
                      ? "bg-[var(--onr-light-blue)] font-medium text-[var(--onr-deep-blue)]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span>{p.title}</span>
                  <span className="text-[11px] text-slate-400">/{p.slug}</span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={createPage} className="rounded-sm border border-slate-200 bg-white p-4 space-y-3">
            <h3 className="font-heading text-sm font-semibold text-[var(--onr-dark-text)]">
              Create Landing Page
            </h3>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Page Title"
              className="w-full rounded-sm border border-slate-300 px-3 py-1.5 text-sm"
            />
            <input
              type="text"
              required
              value={newSlug}
              onChange={(e) => setNewSlug(e.target.value)}
              placeholder="url-slug"
              className="w-full rounded-sm border border-slate-300 px-3 py-1.5 text-sm"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm bg-[var(--onr-deep-blue)] px-3 py-2 text-xs font-medium text-white"
            >
              <Plus className="h-3.5 w-3.5" /> Add Page
            </button>
          </form>
        </div>

        <div className="lg:col-span-8">
          {selected && (
            <div className="space-y-5 rounded-sm border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-heading text-lg font-semibold text-[var(--onr-dark-text)]">
                    {selected.title}
                  </h2>
                  <p className="text-xs text-slate-400">URL: /{selected.slug}</p>
                </div>
                <div className="flex items-center gap-2">
                  {!selected.is_system_page && (
                    <button
                      type="button"
                      onClick={deleteSelected}
                      className="rounded-sm border border-red-200 p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={saveSelected}
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-sm bg-[var(--onr-deep-blue)] px-4 py-2 text-sm font-medium text-white"
                  >
                    <Save className="h-4 w-4" />
                    {saving ? "Saving..." : "Save Page"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Page Title</label>
                  <input
                    type="text"
                    value={selected.title}
                    onChange={(e) => setSelected({ ...selected, title: e.target.value })}
                    className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={selected.hero_config?.headline || ""}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        hero_config: { ...selected.hero_config, headline: e.target.value },
                      })
                    }
                    className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Hero Description
                </label>
                <textarea
                  rows={2}
                  value={selected.hero_config?.description || ""}
                  onChange={(e) =>
                    setSelected({
                      ...selected,
                      hero_config: { ...selected.hero_config, description: e.target.value },
                    })
                  }
                  className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <h3 className="font-heading mb-2 text-sm font-semibold text-[var(--onr-dark-text)]">
                  Page Sections Builder
                </h3>
                <BlockBuilderEditor
                  blocks={selected.sections || []}
                  onChange={(sections) => setSelected({ ...selected, sections })}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
