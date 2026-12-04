"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, Copy, Eye, EyeOff, Monitor, Plus, Smartphone, Trash2 } from "lucide-react";
import type { BlockType, PageBlock } from "@/types/cms";

const BLOCK_TYPES: Array<{ type: BlockType; label: string }> = [
  { type: "hero", label: "Hero" },
  { type: "text_image", label: "Text & Image" },
  { type: "full_width_image", label: "Full-Width Image" },
  { type: "image_gallery", label: "Image Gallery" },
  { type: "video", label: "Video" },
  { type: "project_grid", label: "Project Grid" },
  { type: "features", label: "Features" },
  { type: "amenities", label: "Amenities" },
  { type: "specifications", label: "Specifications" },
  { type: "location_map", label: "Location Map" },
  { type: "testimonials", label: "Testimonials" },
  { type: "statistics", label: "Statistics" },
  { type: "cta", label: "Call to Action" },
  { type: "enquiry_form", label: "Enquiry Form" },
  { type: "downloads", label: "Downloads / Brochures" },
  { type: "founder_message", label: "Founder Message" },
  { type: "custom_content", label: "Custom Content" },
];

interface BlockBuilderEditorProps {
  blocks: PageBlock[];
  onChange: (blocks: PageBlock[]) => void;
}

export function BlockBuilderEditor({ blocks, onChange }: BlockBuilderEditorProps) {
  const [newType, setNewType] = useState<BlockType>("text_image");
  const [previewMode, setPreviewMode] = useState<"edit" | "desktop" | "mobile">("edit");

  function addBlock() {
    const id = `blk-${Date.now()}`;
    const created: PageBlock = {
      id,
      type: newType,
      title: `New ${newType.replace("_", " ")} section`,
      subtitle: "",
      body: "",
      items: newType === "features" || newType === "amenities" ? ["Item 1", "Item 2"] : undefined,
      specs: newType === "specifications" ? [{ label: "Spec", value: "Detail" }] : undefined,
    };
    onChange([...blocks, created]);
  }

  function updateBlock(index: number, patch: Partial<PageBlock>) {
    const next = [...blocks];
    next[index] = { ...next[index], ...patch };
    onChange(next);
  }

  function moveBlock(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= blocks.length) return;
    const next = [...blocks];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  function duplicateBlock(index: number) {
    const copy = { ...blocks[index], id: `blk-${Date.now()}` };
    const next = [...blocks];
    next.splice(index + 1, 0, copy);
    onChange(next);
  }

  function removeBlock(index: number) {
    onChange(blocks.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-[var(--onr-soft-bg)] p-3">
        <div className="flex items-center gap-2">
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as BlockType)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
          >
            {BLOCK_TYPES.map((bt) => (
              <option key={bt.type} value={bt.type}>
                {bt.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={addBlock}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-3 py-1.5 text-xs font-medium text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Section
          </button>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setPreviewMode("edit")}
            className={`rounded-lg px-2.5 py-1 text-xs ${
              previewMode === "edit" ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)] font-medium" : "text-slate-600"
            }`}
          >
            Editor
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode("desktop")}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs ${
              previewMode === "desktop" ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)] font-medium" : "text-slate-600"
            }`}
          >
            <Monitor className="h-3.5 w-3.5" /> Desktop
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode("mobile")}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs ${
              previewMode === "mobile" ? "bg-[var(--onr-light-blue)] text-[var(--onr-deep-blue)] font-medium" : "text-slate-600"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" /> Mobile
          </button>
        </div>
      </div>

      {previewMode !== "edit" ? (
        <div
          className={`mx-auto rounded-lg border border-slate-300 bg-white p-6 ${
            previewMode === "mobile" ? "max-w-sm" : "w-full"
          }`}
        >
          <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {previewMode} Section Layout Preview
          </div>
          <div className="space-y-4">
            {blocks
              .filter((b) => !b.isHidden)
              .map((b) => (
                <div key={b.id} className="rounded-lg border border-slate-200 p-4">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--onr-deep-blue)]">
                    {b.type}
                  </div>
                  <div className="font-heading mt-1 text-base font-semibold">{b.title}</div>
                  {b.subtitle && <p className="mt-1 text-xs text-slate-500">{b.subtitle}</p>}
                  {b.body && <p className="mt-2 text-xs text-slate-600">{b.body}</p>}
                </div>
              ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {blocks.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
              No sections yet. Select a block type above and click &ldquo;Add Section&rdquo;.
            </p>
          )}

          {blocks.map((block, index) => (
            <div
              key={block.id}
              className={`rounded-lg border bg-white p-4 ${
                block.isHidden ? "border-slate-200 opacity-60" : "border-slate-200"
              }`}
            >
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="rounded-lg bg-[var(--onr-light-blue)] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--onr-deep-blue)]">
                  {block.type.replace("_", " ")}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveBlock(index, -1)}
                    title="Move Up"
                    className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveBlock(index, 1)}
                    title="Move Down"
                    className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicateBlock(index)}
                    title="Duplicate"
                    className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateBlock(index, { isHidden: !block.isHidden })}
                    title={block.isHidden ? "Show" : "Hide"}
                    className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                  >
                    {block.isHidden ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeBlock(index)}
                    title="Delete"
                    className="rounded-lg p-1 text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">Title</label>
                  <input
                    type="text"
                    value={block.title || ""}
                    onChange={(e) => updateBlock(index, { title: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">Subtitle</label>
                  <input
                    type="text"
                    value={block.subtitle || ""}
                    onChange={(e) => updateBlock(index, { subtitle: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              {(block.type === "text_image" ||
                block.type === "custom_content" ||
                block.type === "founder_message" ||
                block.type === "location_map") && (
                <div className="mt-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">Body Text</label>
                  <textarea
                    rows={3}
                    value={block.body || ""}
                    onChange={(e) => updateBlock(index, { body: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {(block.type === "hero" ||
                block.type === "text_image" ||
                block.type === "full_width_image" ||
                block.type === "founder_message") && (
                <div className="mt-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">Image URL</label>
                  <input
                    type="text"
                    value={block.image || ""}
                    onChange={(e) => updateBlock(index, { image: e.target.value })}
                    placeholder="/images/..."
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {block.type === "video" && (
                <div className="mt-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">Video URL</label>
                  <input
                    type="text"
                    value={block.videoUrl || ""}
                    onChange={(e) => updateBlock(index, { videoUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {(block.type === "features" || block.type === "amenities") && (
                <div className="mt-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-500">
                    Items (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={(block.items || []).join("\n")}
                    onChange={(e) =>
                      updateBlock(index, {
                        items: e.target.value.split("\n").filter((x) => x.trim().length > 0),
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                  />
                </div>
              )}

              {(block.type === "hero" || block.type === "cta") && (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      CTA Label
                    </label>
                    <input
                      type="text"
                      value={block.ctaLabel || ""}
                      onChange={(e) => updateBlock(index, { ctaLabel: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      CTA Link
                    </label>
                    <input
                      type="text"
                      value={block.ctaHref || ""}
                      onChange={(e) => updateBlock(index, { ctaHref: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
