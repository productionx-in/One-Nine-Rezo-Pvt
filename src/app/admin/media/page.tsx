"use client";

import React, { useEffect, useState } from "react";
import { Copy, Lock, Search, Trash2, Upload } from "lucide-react";
import type { MediaItem } from "@/types/cms";

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [filterType, setFilterType] = useState("all");
  const [query, setQuery] = useState("");
  const [uploading, setUploading] = useState(false);

  const [fileType, setFileType] = useState("image");
  const [altText, setAltText] = useState("");
  const [description, setDescription] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  async function loadMedia() {
    const params = new URLSearchParams();
    if (filterType !== "all") params.set("type", filterType);
    if (query) params.set("q", query);
    const res = await fetch(`/api/cms/media?${params.toString()}`);
    const data = await res.json();
    if (data.media) setItems(data.media);
  }

  useEffect(() => {
    loadMedia();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterType]);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedFile) return;
    setUploading(true);
    setMessage("");

    const fd = new FormData();
    fd.append("file", selectedFile);
    fd.append("file_type", fileType);
    fd.append("alt_text", altText);
    fd.append("description", description);
    fd.append("is_private", String(isPrivate));

    const res = await fetch("/api/cms/media", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);

    if (res.ok && data.media) {
      setItems([data.media, ...items]);
      setSelectedFile(null);
      setAltText("");
      setDescription("");
      setMessage("Media uploaded successfully.");
    } else {
      setMessage(data.error || "Upload failed.");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this media file permanently?")) return;
    const res = await fetch(`/api/cms/media/${id}`, { method: "DELETE" });
    if (res.ok) setItems(items.filter((i) => i.id !== id));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-[var(--onr-dark-text)]">
          Media &amp; Document Library
        </h1>
        <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
          Manage architectural photography, videos, brochures, floor plans, and private documents.
        </p>
      </div>

      {message && (
        <div className="rounded-lg border border-[#78966B]/40 bg-[#EEF4EA] px-4 py-2.5 text-sm text-[#2f4527]">
          {message}
        </div>
      )}

      {/* Upload Form */}
      <form
        onSubmit={handleUpload}
        className="grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-white p-6 sm:grid-cols-12"
      >
        <div className="sm:col-span-4">
          <label className="mb-1 block text-xs font-medium text-slate-600">Select File *</label>
          <input
            type="file"
            required
            onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
            className="w-full text-xs text-slate-600"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-600">Category</label>
          <select
            value={fileType}
            onChange={(e) => setFileType(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
          >
            <option value="image">Image</option>
            <option value="video">Video</option>
            <option value="pdf">PDF</option>
            <option value="brochure">Brochure</option>
            <option value="floor_plan">Floor Plan</option>
            <option value="document">Document</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <label className="mb-1 block text-xs font-medium text-slate-600">Alt Text / Title</label>
          <input
            type="text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Descriptive alt text"
            className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
          />
        </div>
        <div className="flex items-center gap-3 sm:col-span-3">
          <label className="flex items-center gap-1.5 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
            />
            Private Doc
          </label>
          <button
            type="submit"
            disabled={uploading}
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2 text-xs font-medium text-white"
          >
            <Upload className="h-3.5 w-3.5" />
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </form>

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && loadMedia()}
            placeholder="Search by file name or alt text..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="all">All Types</option>
          <option value="image">Images</option>
          <option value="video">Videos</option>
          <option value="brochure">Brochures</option>
          <option value="floor_plan">Floor Plans</option>
          <option value="pdf">PDFs</option>
        </select>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="flex aspect-video items-center justify-center bg-slate-100">
              {item.file_type === "image" && item.public_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.public_url}
                  alt={item.alt_text || item.file_name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="text-center text-xs uppercase text-slate-500">
                  {item.is_private && <Lock className="mx-auto mb-1 h-4 w-4" />}
                  {item.file_type}
                </div>
              )}
            </div>
            <div className="p-3 text-xs">
              <div className="truncate font-semibold text-[var(--onr-dark-text)]">
                {item.file_name}
              </div>
              <div className="mt-0.5 truncate text-slate-400">
                {item.alt_text || "No alt text"}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2">
                {item.public_url ? (
                  <button
                    type="button"
                    onClick={() => navigator.clipboard.writeText(item.public_url)}
                    className="inline-flex items-center gap-1 text-[var(--onr-deep-blue)] hover:underline"
                  >
                    <Copy className="h-3 w-3" /> Copy URL
                  </button>
                ) : (
                  <span className="text-slate-400">Private Bucket</span>
                )}
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
