"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Save, Trash2 } from "lucide-react";
import type { HomepageSection } from "@/types/cms";
import { ContentFields } from "@/components/admin/ContentFields";

export default function AdminHomepageEditor() {
  const [sections, setSections] = useState<HomepageSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/cms/homepage")
      .then((r) => r.json())
      .then((d) => {
        if (d.sections) setSections(d.sections);
      })
      .finally(() => setLoading(false));
  }, []);

  function updateSection(idx: number, patch: Partial<HomepageSection>) {
    const next = [...sections];
    next[idx] = { ...next[idx], ...patch };
    setSections(next);
  }

  function moveSection(idx: number, dir: -1 | 1) {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    [next[idx], next[target]] = [next[target], next[idx]];
    setSections(next);
  }

  function addCustomSection() {
    const newSec: HomepageSection = {
      id: `new-${Date.now()}`,
      section_key: `custom_${Date.now()}`,
      section_type: "custom_content",
      title: "New Custom Section",
      subtitle: "Add your supporting text here.",
      content: {},
      media_url: "",
      mobile_media_url: "",
      video_url: "",
      overlay_opacity: 0.35,
      cta_primary_label: "",
      cta_primary_href: "",
      cta_secondary_label: "",
      cta_secondary_href: "",
      sort_order: sections.length + 1,
      is_visible: true,
      is_published: true,
    };
    setSections([...sections, newSec]);
  }

  async function deleteSection(idx: number) {
    const sec = sections[idx];
    if (!confirm(`Delete section "${sec.title}"?`)) return;
    if (!sec.id.startsWith("new-") && !sec.id.startsWith("sec-")) {
      await fetch(`/api/cms/homepage?id=${encodeURIComponent(sec.id)}`, { method: "DELETE" });
    }
    setSections(sections.filter((_, i) => i !== idx));
  }

  async function handleSave() {
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/cms/homepage", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sections }),
    });
    const data = await res.json();
    setSaving(false);
    if (res.ok) {
      setSections(data.sections || sections);
      setMessage("Homepage sections saved and published.");
    } else {
      setMessage(data.error || "Failed to save homepage sections.");
    }
  }

  if (loading) return <div className="text-sm text-slate-500">Loading homepage sections...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
            Homepage Editor
          </h1>
          <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
            Edit headlines, descriptions, images, video backgrounds, CTAs, visibility, and section order.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={addCustomSection}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[var(--onr-dark-text)] hover:bg-slate-50"
          >
            <Plus className="h-4 w-4" />
            Add Section
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--onr-deep-blue)] px-5 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? "Publishing..." : "Save & Publish"}
          </button>
        </div>
      </div>

      {message && (
        <div className="rounded-lg border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-3 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      <div className="space-y-4">
        {sections.map((sec, idx) => (
          <div
            key={sec.id}
            className={`rounded-lg border bg-white p-6 ${
              sec.is_visible ? "border-slate-200" : "border-slate-200 opacity-65"
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-[var(--onr-light-blue)] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
                  {sec.section_key}
                </span>
                <span className="text-xs text-slate-400">Order #{idx + 1}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => moveSection(idx, -1)}
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                  title="Move Up"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(idx, 1)}
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                  title="Move Down"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => updateSection(idx, { is_visible: !sec.is_visible })}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-50"
                >
                  {sec.is_visible ? (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Visible
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> Hidden
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => deleteSection(idx)}
                  className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                  title="Delete Section"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Heading</label>
                <input
                  type="text"
                  value={sec.title}
                  onChange={(e) => updateSection(idx, { title: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Desktop Image URL
                </label>
                <input
                  type="text"
                  value={sec.media_url}
                  onChange={(e) => updateSection(idx, { media_url: e.target.value })}
                  placeholder="/images/..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Supporting Copy / Description
              </label>
              <textarea
                rows={2}
                value={sec.subtitle}
                onChange={(e) => updateSection(idx, { subtitle: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Mobile Image URL (Optional)
                </label>
                <input
                  type="text"
                  value={sec.mobile_media_url}
                  onChange={(e) => updateSection(idx, { mobile_media_url: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Video Background URL (Optional)
                </label>
                <input
                  type="text"
                  value={sec.video_url}
                  onChange={(e) => updateSection(idx, { video_url: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Primary CTA Label
                </label>
                <input
                  type="text"
                  value={sec.cta_primary_label}
                  onChange={(e) => updateSection(idx, { cta_primary_label: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Primary CTA Link
                </label>
                <input
                  type="text"
                  value={sec.cta_primary_href}
                  onChange={(e) => updateSection(idx, { cta_primary_href: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Secondary CTA Label
                </label>
                <input
                  type="text"
                  value={sec.cta_secondary_label}
                  onChange={(e) => updateSection(idx, { cta_secondary_label: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Secondary CTA Link
                </label>
                <input
                  type="text"
                  value={sec.cta_secondary_href}
                  onChange={(e) => updateSection(idx, { cta_secondary_href: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            {Object.keys(sec.content || {}).length > 0 && (
              <details className="mt-4 rounded-lg border border-slate-200 p-4">
                <summary className="cursor-pointer text-sm font-medium text-[var(--onr-deep-blue)]">
                  Facts, lists and other text in this section
                </summary>
                <div className="mt-4">
                  <ContentFields
                    value={sec.content as Record<string, unknown>}
                    onChange={(content) => updateSection(idx, { content })}
                  />
                </div>
              </details>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
