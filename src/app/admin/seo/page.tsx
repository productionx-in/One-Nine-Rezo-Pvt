"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, Save } from "lucide-react";
import type { SeoMetadata } from "@/types/cms";

export default function AdminSeoPage() {
  const [entityType, setEntityType] = useState<SeoMetadata["entity_type"]>("page");
  const [entityId, setEntityId] = useState("home");
  const [slug, setSlug] = useState("/");
  const [seoTitle, setSeoTitle] = useState("");
  const [metaDesc, setMetaDesc] = useState("");
  const [canonical, setCanonical] = useState("");
  const [ogTitle, setOgTitle] = useState("");
  const [ogDesc, setOgDesc] = useState("");
  const [ogImage, setOgImage] = useState("");
  const [noIndex, setNoIndex] = useState(false);
  const [records, setRecords] = useState<SeoMetadata[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/cms/seo")
      .then((r) => r.json())
      .then((d) => {
        if (d.seo) setRecords(d.seo);
      });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    const res = await fetch("/api/cms/seo", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entity_type: entityType,
        entity_id: entityId,
        slug,
        seo_title: seoTitle,
        meta_description: metaDesc,
        canonical_url: canonical,
        og_title: ogTitle,
        og_description: ogDesc,
        og_image_url: ogImage,
        no_index: noIndex,
      }),
    });
    const data = await res.json();
    if (res.ok && data.seo) {
      setMessage("SEO metadata saved.");
      setRecords([data.seo, ...records.filter((r) => !(r.entity_type === entityType && r.entity_id === entityId))]);
    } else {
      setMessage(data.error || "Failed to save SEO metadata.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
            SEO Manager
          </h1>
          <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
            Manage titles, meta descriptions, Open Graph tags, canonical URLs, and indexing for pages, projects, and microsites.
          </p>
        </div>
        <div className="flex gap-3 text-xs">
          <a
            href="/sitemap.xml"
            target="_blank"
            className="inline-flex items-center gap-1 rounded-sm border border-slate-300 bg-white px-3 py-2 text-[var(--onr-deep-blue)]"
          >
            sitemap.xml <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="/robots.txt"
            target="_blank"
            className="inline-flex items-center gap-1 rounded-sm border border-slate-300 bg-white px-3 py-2 text-[var(--onr-deep-blue)]"
          >
            robots.txt <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {message && (
        <div className="rounded-sm border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-2.5 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4 rounded-sm border border-slate-200 bg-white p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Entity Type</label>
            <select
              value={entityType}
              onChange={(e) => setEntityType(e.target.value as SeoMetadata["entity_type"])}
              className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="global">Global</option>
              <option value="page">Page</option>
              <option value="project">Project</option>
              <option value="microsite">Microsite</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Entity ID or Slug
            </label>
            <input
              type="text"
              required
              value={entityId}
              onChange={(e) => setEntityId(e.target.value)}
              className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">URL Slug</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">SEO Title</label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Canonical URL</label>
            <input
              type="text"
              value={canonical}
              onChange={(e) => setCanonical(e.target.value)}
              placeholder="https://oneninerezo.com/..."
              className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">Meta Description</label>
          <textarea
            rows={2}
            value={metaDesc}
            onChange={(e) => setMetaDesc(e.target.value)}
            className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Open Graph Title</label>
            <input
              type="text"
              value={ogTitle}
              onChange={(e) => setOgTitle(e.target.value)}
              className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Open Graph Description
            </label>
            <input
              type="text"
              value={ogDesc}
              onChange={(e) => setOgDesc(e.target.value)}
              className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Open Graph Image URL
            </label>
            <input
              type="text"
              value={ogImage}
              onChange={(e) => setOgImage(e.target.value)}
              className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={noIndex}
              onChange={(e) => setNoIndex(e.target.checked)}
            />
            Exclude from search engine indexing (noindex)
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-sm bg-[var(--onr-deep-blue)] px-5 py-2 text-sm font-medium text-white"
          >
            <Save className="h-4 w-4" /> Save SEO Settings
          </button>
        </div>
      </form>

      {records.length > 0 && (
        <div className="rounded-sm border border-slate-200 bg-white p-6">
          <h2 className="font-heading mb-3 text-sm font-semibold text-[var(--onr-dark-text)]">
            Configured SEO Records
          </h2>
          <div className="divide-y divide-slate-100 text-xs">
            {records.map((r, i) => (
              <div
                key={i}
                onClick={() => {
                  setEntityType(r.entity_type);
                  setEntityId(r.entity_id);
                  setSlug(r.slug);
                  setSeoTitle(r.seo_title);
                  setMetaDesc(r.meta_description);
                  setCanonical(r.canonical_url || "");
                  setOgTitle(r.og_title || "");
                  setOgDesc(r.og_description || "");
                  setOgImage(r.og_image_url || "");
                  setNoIndex(r.no_index);
                }}
                className="flex cursor-pointer items-center justify-between py-2.5 hover:bg-slate-50"
              >
                <span className="font-medium text-slate-800">
                  [{r.entity_type}] {r.entity_id} — {r.seo_title}
                </span>
                <span className="text-slate-400">{r.slug}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
