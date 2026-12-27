"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Copy, ExternalLink, Plus, Save, Trash2 } from "lucide-react";
import { BlockBuilderEditor } from "@/components/admin/BlockBuilderEditor";
import { ItemsField, LinesField } from "@/components/admin/ContentFields";
import type { Project, ProjectRelationshipType } from "@/types/cms";

const EMPTY_PROJECT: Omit<Project, "id"> = {
  slug: "",
  name: "",
  category: "Residential Developments",
  status_label: "Upcoming",
  relationship_type: null,
  relationship_disclosure: "",
  developer_name: "",
  location: "",
  short_description: "",
  full_description: "",
  hero_config: { headline: "", subheadline: "", image: "/images/hero-architecture.svg" },
  sections: [],
  highlights: [],
  amenities: [],
  specifications: [],
  location_advantages: [],
  floor_plans: [],
  brochures: [],
  gallery: [],
  videos: [],
  is_featured: false,
  is_published: false,
  is_microsite_enabled: false,
  microsite_branding: {
    logo_url: "",
    primary_color: "#24547A",
    accent_color: "#78966B",
    background_color: "#FFFFFF",
    text_color: "#263746",
    show_onr_attribution: true,
    attribution_text: "Presented by One Nine Rezo",
  },
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selected, setSelected] = useState<Project | null>(null);
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/cms/projects")
      .then((r) => r.json())
      .then((d) => {
        if (d.projects) {
          setProjects(d.projects);
          if (d.projects[0]) setSelected(d.projects[0]);
        }
      });
  }, []);

  function startNew() {
    setCreating(true);
    setSelected({
      id: "new",
      ...EMPTY_PROJECT,
      name: "New Project",
      slug: `project-${Date.now().toString().slice(-4)}`,
    });
    setMessage(null);
  }

  async function handleSave(publishOverride?: boolean) {
    if (!selected) return;
    const isPublished = publishOverride !== undefined ? publishOverride : selected.is_published;

    if (isPublished && !selected.relationship_type) {
      setMessage({
        type: "err",
        text: "Choose the relationship (Developed, Promoted or Signature Presentation) before publishing.",
      });
      return;
    }

    setSaving(true);
    setMessage(null);

    const payload = { ...selected, is_published: isPublished };
    const isNew = creating || selected.id === "new";
    const res = await fetch(isNew ? "/api/cms/projects" : `/api/cms/projects/${selected.id}`, {
      method: isNew ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    setSaving(false);

    if (!res.ok) {
      setMessage({ type: "err", text: data.error || "Failed to save project." });
      return;
    }

    if (isNew) {
      setProjects([data.project, ...projects]);
      setCreating(false);
    } else {
      setProjects(projects.map((p) => (p.id === data.project.id ? data.project : p)));
    }
    setSelected(data.project);
    setMessage({ type: "ok", text: isPublished ? "Project published." : "Project draft saved." });
  }

  async function handleDuplicate(proj: Project) {
    const copy = {
      ...proj,
      id: undefined,
      name: `${proj.name} (Copy)`,
      slug: `${proj.slug}-copy-${Date.now().toString().slice(-4)}`,
      is_published: false,
    };
    const res = await fetch("/api/cms/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(copy),
    });
    const data = await res.json();
    if (res.ok && data.project) {
      setProjects([data.project, ...projects]);
      setSelected(data.project);
      setMessage({ type: "ok", text: "Project duplicated as draft." });
    }
  }

  async function handleDelete(proj: Project) {
    if (!confirm(`Delete "${proj.name}" permanently? This cannot be undone.`)) return;
    const res = await fetch(`/api/cms/projects/${proj.id}`, { method: "DELETE" });
    if (res.ok) {
      const remaining = projects.filter((p) => p.id !== proj.id);
      setProjects(remaining);
      setSelected(remaining[0] || null);
      setMessage({ type: "ok", text: "Project deleted." });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
            Project CMS &amp; Page Builder
          </h1>
          <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
            Create unlimited projects, assign ONR relationship roles, build custom sections, and configure third-party microsites.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2 text-sm font-medium text-white"
        >
          <Plus className="h-4 w-4" /> New Project
        </button>
      </div>

      {message && (
        <div
          className={`rounded-lg border px-4 py-3 text-sm ${
            message.type === "ok"
              ? "border-[#78966B]/40 bg-[#EEF4EA] text-[#2f4527]"
              : "border-red-300 bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Project List */}
        <div className="space-y-2 lg:col-span-4">
          {projects.map((p) => (
            <div
              key={p.id}
              onClick={() => {
                setCreating(false);
                setSelected(p);
              }}
              className={`cursor-pointer rounded-lg border p-4 transition-colors ${
                selected?.id === p.id
                  ? "border-[var(--onr-deep-blue)] bg-[var(--onr-light-blue)]/40"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-heading text-sm font-semibold text-[var(--onr-dark-text)]">
                    {p.name}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    /{p.slug} • {p.category}
                  </div>
                </div>
                <span
                  className={`rounded-lg px-2 py-0.5 text-[10px] font-semibold uppercase ${
                    p.is_published
                      ? "bg-[#EEF4EA] text-[#3F5736]"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {p.is_published ? "Published" : "Draft"}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-2 text-xs">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDuplicate(p);
                  }}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-[var(--onr-deep-blue)]"
                >
                  <Copy className="h-3 w-3" /> Duplicate
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(p);
                  }}
                  className="inline-flex items-center gap-1 text-red-500 hover:text-red-700"
                >
                  <Trash2 className="h-3 w-3" /> Delete
                </button>
                {p.is_published && (
                  <Link
                    href={`/projects/${p.slug}`}
                    target="_blank"
                    onClick={(e) => e.stopPropagation()}
                    className="ml-auto inline-flex items-center gap-1 text-[var(--onr-deep-blue)] hover:underline"
                  >
                    View <ExternalLink className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Project Editor */}
        <div className="lg:col-span-8">
          {selected && (
            <div className="space-y-6 rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <h2 className="font-heading text-lg font-semibold text-[var(--onr-dark-text)]">
                  {creating ? "Create New Project" : selected.name}
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSave(false)}
                    disabled={saving}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSave(true)}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2 text-xs font-medium text-white"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {saving ? "Saving..." : "Publish Project"}
                  </button>
                </div>
              </div>

              {/* Core Metadata */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Project Name *</label>
                  <input
                    type="text"
                    value={selected.name}
                    onChange={(e) => setSelected({ ...selected, name: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">URL Slug *</label>
                  <input
                    type="text"
                    value={selected.slug}
                    onChange={(e) => setSelected({ ...selected, slug: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Category</label>
                  <select
                    value={selected.category}
                    onChange={(e) => setSelected({ ...selected, category: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="Residential Developments">Residential Developments</option>
                    <option value="Weekend Homes">Weekend Homes</option>
                    <option value="Farmland Communities">Farmland Communities</option>
                    <option value="Other Projects">Other Projects</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Status Label</label>
                  <input
                    type="text"
                    value={selected.status_label}
                    onChange={(e) => setSelected({ ...selected, status_label: e.target.value })}
                    placeholder="Upcoming / Concept / Open for Enquiries"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Mandatory Relationship Governance */}
              <div className="rounded-lg border border-[var(--onr-primary-blue)]/40 bg-[var(--onr-light-blue)]/40 p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
                  Relationship with One Nine Rezo (Required Before Publishing)
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      Relationship Role *
                    </label>
                    <select
                      value={selected.relationship_type || ""}
                      onChange={(e) =>
                        setSelected({
                          ...selected,
                          relationship_type: (e.target.value || null) as ProjectRelationshipType | null,
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="">-- Select Relationship --</option>
                      <option value="onr_developed">ONR Developed</option>
                      <option value="onr_promoted">ONR Promoted / Development Partner</option>
                      <option value="third_party_marketed">Signature Presentation (Presented by ONR)</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      Developer Name
                    </label>
                    <input
                      type="text"
                      value={selected.developer_name}
                      onChange={(e) => setSelected({ ...selected, developer_name: e.target.value })}
                      placeholder="One Nine Rezo or Third-Party Developer"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Public Relationship Disclosure Text
                  </label>
                  <textarea
                    rows={2}
                    value={selected.relationship_disclosure}
                    onChange={(e) =>
                      setSelected({ ...selected, relationship_disclosure: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      Approvals / Title Disclosure (public)
                    </label>
                    <textarea
                      rows={2}
                      value={String(selected.developer_details?.approvals_disclosure ?? "")}
                      onChange={(e) =>
                        setSelected({
                          ...selected,
                          developer_details: { ...(selected.developer_details || {}), approvals_disclosure: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      TG-RERA Number (add once issued)
                    </label>
                    <input
                      type="text"
                      value={String(selected.developer_details?.rera_number ?? "")}
                      onChange={(e) =>
                        setSelected({
                          ...selected,
                          developer_details: { ...(selected.developer_details || {}), rera_number: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">Location</label>
                  <input
                    type="text"
                    value={selected.location}
                    onChange={(e) => setSelected({ ...selected, location: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    Hero Image URL
                  </label>
                  <input
                    type="text"
                    value={selected.hero_config?.image || ""}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        hero_config: { ...selected.hero_config, image: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={selected.short_description}
                  onChange={(e) => setSelected({ ...selected, short_description: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              {/* Everything else the project page shows */}
              {selected.slug === "nandana" && (
                <p className="rounded-lg bg-[var(--onr-light-blue)]/60 px-4 py-3 text-xs text-[var(--onr-dark-text)]">
                  Nandana has its own designed page. From here you can change its hero headline, hero image,
                  approvals text and RERA number. Its prices, trees, clubhouse and drive times are changed in code.
                </p>
              )}
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {([["availability", "Availability line"], ["price_line", "Price line"]] as const).map(([key, label]) => (
                    <label key={key} className="block">
                      <span className="mb-1 block text-xs font-medium text-slate-600">{label}</span>
                      <input
                        type="text"
                        value={String(selected.developer_details?.[key] ?? "")}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            developer_details: { ...(selected.developer_details || {}), [key]: e.target.value },
                          })
                        }
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                    </label>
                  ))}
                </div>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-slate-600">Full Description</span>
                  <textarea
                    rows={4}
                    value={selected.full_description || ""}
                    onChange={(e) => setSelected({ ...selected, full_description: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <LinesField label="Highlights" value={selected.highlights || []} onChange={(highlights) => setSelected({ ...selected, highlights })} />
                  <LinesField label="Amenities" value={selected.amenities || []} onChange={(amenities) => setSelected({ ...selected, amenities })} />
                  <LinesField label="Nearby" value={selected.location_advantages || []} onChange={(location_advantages) => setSelected({ ...selected, location_advantages })} />
                </div>
                <ItemsField label="Specifications" value={selected.specifications || []} shape={{ label: "", value: "" }} onChange={(specifications) => setSelected({ ...selected, specifications })} />
                <ItemsField label="Photographs" value={selected.gallery || []} shape={{ url: "", alt: "" }} onChange={(gallery) => setSelected({ ...selected, gallery })} />
                <ItemsField label="Floor plans" value={selected.floor_plans || []} shape={{ url: "", title: "" }} onChange={(floor_plans) => setSelected({ ...selected, floor_plans })} />
              </div>

              {/* Independent Microsite Branding */}
              <div className="rounded-lg border border-slate-200 bg-[var(--onr-soft-bg)] p-4 space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-[var(--onr-dark-text)]">
                  <input
                    type="checkbox"
                    checked={selected.is_microsite_enabled}
                    onChange={(e) =>
                      setSelected({ ...selected, is_microsite_enabled: e.target.checked })
                    }
                  />
                  Enable Independent Branded Microsite (Subdomain / Custom Domain)
                </label>

                {selected.is_microsite_enabled && (
                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">
                        Microsite Logo URL
                      </label>
                      <input
                        type="text"
                        value={selected.microsite_branding?.logo_url || ""}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            microsite_branding: {
                              ...selected.microsite_branding,
                              logo_url: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">
                        Primary Color
                      </label>
                      <input
                        type="color"
                        value={selected.microsite_branding?.primary_color || "#24547A"}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            microsite_branding: {
                              ...selected.microsite_branding,
                              primary_color: e.target.value,
                            },
                          })
                        }
                        className="h-8 w-full rounded-lg border border-slate-300"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-slate-600">
                        Accent Color
                      </label>
                      <input
                        type="color"
                        value={selected.microsite_branding?.accent_color || "#78966B"}
                        onChange={(e) =>
                          setSelected({
                            ...selected,
                            microsite_branding: {
                              ...selected.microsite_branding,
                              accent_color: e.target.value,
                            },
                          })
                        }
                        className="h-8 w-full rounded-lg border border-slate-300"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Visual Page Builder */}
              <div>
                <h3 className="font-heading mb-2 text-sm font-semibold text-[var(--onr-dark-text)]">
                  Project Landing Page Builder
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
