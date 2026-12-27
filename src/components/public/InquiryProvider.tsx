"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Loader2, X } from "lucide-react";
import { NANDANA } from "@/lib/content/nandana";

export type InquiryType = "general" | "nandana" | "mycasa" | "available" | "investor" | "landowner";

const OFFICIAL_WHATSAPP = "919581919198";

const TYPES: Record<
  InquiryType,
  { label: string; category: "general" | "project" | "investor" | "landowner"; project: string; title: string; noteLabel: string; notePlaceholder: string; wa: string }
> = {
  general: {
    label: "General enquiry",
    category: "general",
    project: "",
    title: "Discuss a Development",
    noteLabel: "What would you like to know? (optional)",
    notePlaceholder: "",
    wa: "Hello One Nine Rezo, I would like to know more about your developments.",
  },
  nandana: {
    label: "Nandana: site preview",
    category: "project",
    project: "Nandana",
    title: "Book a site preview",
    noteLabel: "Note (optional)",
    notePlaceholder: "Plot size, questions…",
    wa: "Hello One Nine Rezo, I would like to arrange a private viewing of Nandana.",
  },
  mycasa: {
    label: "Bollineni's MyCasa: private viewing",
    category: "project",
    project: "Bollineni's MyCasa",
    title: "Request a Private Viewing",
    noteLabel: "Note (optional)",
    notePlaceholder: "Villa size, preferred visit day, questions…",
    wa: "Hello One Nine Rezo, I would like to arrange a private viewing of Bollineni's MyCasa.",
  },
  available: {
    label: "Vajra Residences / Vasavi Enclave",
    category: "project",
    project: "Vajra Residences / Vasavi Enclave",
    title: "Discuss a Development",
    noteLabel: "Note (optional)",
    notePlaceholder: "Which development, home size, budget…",
    wa: "Hello One Nine Rezo, I would like to discuss Vajra Residences / Vasavi Enclave.",
  },
  investor: {
    label: "Co-investor (HNI / NRI)",
    category: "investor",
    project: "",
    title: "Request an Investor Brief",
    noteLabel: "Investment range & timeline (optional)",
    notePlaceholder: "e.g. ₹1–3 Cr, within 6 months, based in…",
    wa: "Hello One Nine Rezo, I would like the private co-investor brief.",
  },
  landowner: {
    label: "Landowner joint development",
    category: "landowner",
    project: "",
    title: "Request a Joint-Development Brief",
    noteLabel: "Land location & acreage (optional)",
    notePlaceholder: "e.g. 5 acres near Shadnagar, clear title…",
    wa: "Hello One Nine Rezo, I own land and would like to discuss a joint development.",
  },
};

interface Ctx {
  openInquiry: (type?: InquiryType) => void;
}
const InquiryContext = createContext<Ctx>({ openInquiry: () => undefined });
export const useInquiry = () => useContext(InquiryContext);

/** Global enquiry drawer: one form, clearly labelled enquiry types. */
export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [type, setType] = useState<InquiryType>("general");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const openInquiry = useCallback((t: InquiryType = "general") => {
    setType(t);
    setDone(false);
    setError("");
    setOpen(true);
    requestAnimationFrame(() => ref.current?.showModal());
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => setOpen(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const cfg = TYPES[type];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: f.get("name"),
        phone: f.get("phone"),
        email: "",
        enquiry_category: cfg.category,
        project_name: cfg.project,
        source_page: window.location.pathname,
        message: [f.get("slot") && `Preferred preview: ${f.get("slot")}`, f.get("note")].filter(Boolean).join("\n"),
        metadata: { inquiry_type: cfg.label },
        website_hp: f.get("website_hp"),
      }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(data.error || "Something went wrong. Please try again.");
      return;
    }
    setDone(true);
  }

  return (
    <InquiryContext.Provider value={{ openInquiry }}>
      {children}
      <dialog
        ref={ref}
        aria-labelledby="inquiry-title"
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="m-0 ml-auto h-full max-h-none w-[min(100vw,26rem)] max-w-none border-0 bg-white p-0"
      >
        {open && (
          <div className="flex h-full flex-col overflow-y-auto p-6 sm:p-8" style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}>
            <div className="flex items-start justify-between gap-4">
              <h2 id="inquiry-title" className="h3 pt-2">{cfg.title}</h2>
              <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="-mr-2 p-2.5">
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            {done ? (
              <div className="mt-6 border-t border-[var(--onr-hairline)] pt-6">
                <p className="text-lg font-semibold">Thank you. We have your request.</p>
                <p className="mt-1 text-[var(--onr-secondary-text)]">If it is urgent, message us on WhatsApp.</p>
                <a
                  href={`https://wa.me/${OFFICIAL_WHATSAPP}?text=${encodeURIComponent(cfg.wa)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid mt-5"
                >
                  Continue on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 space-y-4">
                <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                <label className="field-label">
                  Enquiry type
                  <select value={type} onChange={(e) => setType(e.target.value as InquiryType)} className="field">
                    {(Object.keys(TYPES) as InquiryType[]).map((k) => (
                      <option key={k} value={k}>{TYPES[k].label}</option>
                    ))}
                  </select>
                </label>
                <label className="field-label">
                  Full name
                  <input name="name" required minLength={2} autoComplete="name" className="field" />
                </label>
                <label className="field-label">
                  Phone
                  <input name="phone" type="tel" inputMode="tel" required minLength={7} autoComplete="tel" placeholder="+91" className="field" />
                </label>
                {type === "nandana" && (
                  <label className="field-label">
                    Preferred preview time (optional)
                    <select name="slot" defaultValue="" className="field">
                      <option value="">Any time</option>
                      {NANDANA.visit.slots.map((slot) => (
                        <option key={slot}>{slot}</option>
                      ))}
                    </select>
                  </label>
                )}
                <label className="field-label">
                  {cfg.noteLabel}
                  <textarea name="note" rows={3} maxLength={1000} placeholder={cfg.notePlaceholder} className="field" />
                </label>
                {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
                <button type="submit" disabled={busy} className="btn btn-solid w-full disabled:opacity-60">
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send request"}
                </button>
                <p className="text-[0.8125rem] text-[var(--onr-secondary-text)]">We use your details only to respond to this request.</p>
              </form>
            )}
          </div>
        )}
      </dialog>
    </InquiryContext.Provider>
  );
}

/** Drop-in replacement for links that used to jump to a project's enquiry form. */
export function InquiryButton({
  type = "general",
  className = "btn btn-solid",
  children,
  onClick,
}: {
  type?: InquiryType;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const { openInquiry } = useInquiry();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        openInquiry(type);
      }}
    >
      {children}
    </button>
  );
}
