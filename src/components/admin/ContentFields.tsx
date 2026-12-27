"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";

const INPUT = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm";
const LABEL = "mb-1 block text-xs font-medium text-slate-600";

const labelFor = (key: string) =>
  key.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());

/** One entry per line. Blank lines are kept while typing and ignored by the website. */
export function LinesField({ label, value, onChange }: { label: string; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <label className="block">
      <span className={LABEL}>{label} (one per line)</span>
      <textarea
        rows={Math.min(8, Math.max(3, value.length + 1))}
        value={value.join("\n")}
        onChange={(e) => onChange(e.target.value ? e.target.value.split("\n") : [])}
        className={INPUT}
      />
    </label>
  );
}

/** A repeatable group of text fields, such as label/value pairs or photo URL/description. */
export function ItemsField<T extends object>({
  label,
  value,
  shape,
  onChange,
}: {
  label: string;
  value: T[];
  shape: T;
  onChange: (v: T[]) => void;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className={LABEL}>{label}</legend>
      {value.map((item, i) => (
        <div key={i} className="flex items-start gap-2 rounded-lg border border-slate-200 p-2">
          <div className="grid flex-1 gap-2 sm:grid-cols-2">
            {Object.keys(shape).map((k) => (
              <input
                key={k}
                aria-label={`${label} ${i + 1}: ${labelFor(k)}`}
                placeholder={labelFor(k)}
                value={String((item as Record<string, unknown>)[k] ?? "")}
                onChange={(e) => onChange(value.map((v, j) => (j === i ? { ...v, [k]: e.target.value } : v)))}
                className={INPUT}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => onChange(value.filter((_, j) => j !== i))}
            aria-label={`Remove ${label} ${i + 1}`}
            className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...value, { ...shape }])}
        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--onr-deep-blue)]"
      >
        <Plus className="h-3.5 w-3.5" /> Add
      </button>
    </fieldset>
  );
}

// Lists that start empty still need to know which fields an entry has.
const SHAPES: Record<string, Record<string, string>> = {
  videos: { title: "", video_url: "", poster: "" },
};

/** Edits whatever structured text a homepage section holds, field by field. */
export function ContentFields({
  value,
  onChange,
}: {
  value: Record<string, unknown>;
  onChange: (v: Record<string, unknown>) => void;
}) {
  return (
    <div className="space-y-3">
      {Object.entries(value).map(([key, v]) => {
        const set = (next: unknown) => onChange({ ...value, [key]: next });
        const label = labelFor(key);

        if (SHAPES[key] && Array.isArray(v)) {
          return <ItemsField key={key} label={label} value={v as Record<string, string>[]} shape={SHAPES[key]} onChange={set} />;
        }

        if (Array.isArray(v)) {
          if (v.every((x) => typeof x === "string")) return <LinesField key={key} label={label} value={v} onChange={set} />;
          const first = (v[0] || {}) as Record<string, unknown>;
          if (Object.values(first).every((x) => typeof x === "string")) {
            const shape = Object.fromEntries(Object.keys(first).map((k) => [k, ""]));
            return <ItemsField key={key} label={label} value={v as Record<string, unknown>[]} shape={shape} onChange={set} />;
          }
          return (
            <fieldset key={key} className="space-y-3">
              <legend className={LABEL}>{label}</legend>
              {v.map((item, i) => (
                <div key={i} className="rounded-lg border border-slate-200 p-3">
                  <ContentFields
                    value={item as Record<string, unknown>}
                    onChange={(next) => set(v.map((x, j) => (j === i ? next : x)))}
                  />
                </div>
              ))}
            </fieldset>
          );
        }

        if (v && typeof v === "object") {
          return (
            <fieldset key={key} className="rounded-lg border border-slate-200 p-3">
              <legend className={LABEL}>{label}</legend>
              <ContentFields value={v as Record<string, unknown>} onChange={set} />
            </fieldset>
          );
        }

        if (typeof v === "boolean") {
          return (
            <label key={key} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={v} onChange={(e) => set(e.target.checked)} /> {label}
            </label>
          );
        }

        const text = String(v ?? "");
        return (
          <label key={key} className="block">
            <span className={LABEL}>{label}</span>
            {text.length > 70 ? (
              <textarea rows={3} value={text} onChange={(e) => set(e.target.value)} className={INPUT} />
            ) : (
              <input value={text} onChange={(e) => set(e.target.value)} className={INPUT} />
            )}
          </label>
        );
      })}
    </div>
  );
}
