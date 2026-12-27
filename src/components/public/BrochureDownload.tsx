"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Loader2 } from "lucide-react";

interface Props {
  slug: string;
  projectName: string;
  label?: string;
  className?: string;
}

export function BrochureDownload({ slug, projectName, label = "Download Brochure", className = "btn btn-line" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClick = (e: MouseEvent) => e.target === d && d.close();
    d.addEventListener("click", onClick);
    return () => d.removeEventListener("click", onClick);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    const res = await fetch("/api/brochure", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        name: f.get("name"),
        phone: f.get("phone"),
        email: f.get("email"),
        website_hp: f.get("website_hp"),
        source_page: window.location.pathname,
      }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok || !data.url) {
      setError(data.error || "Something went wrong. Please try again.");
      return;
    }
    setUrl(data.url);
    window.location.href = data.url;
  }

  return (
    <>
      <button type="button" className={className} onClick={() => ref.current?.showModal()}>
        {label}
      </button>

      <dialog ref={ref} className="m-auto w-[min(92vw,26rem)] border-0 bg-white p-0 text-left">
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="h3 pt-2">{projectName} brochure</h3>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="-mr-2 p-2.5">
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-1 text-[0.9375rem] text-[var(--onr-secondary-text)]">
            Leave your details and the PDF downloads. We may call to answer questions.
          </p>

          {url ? (
            <div className="mt-5 border-t border-[var(--onr-hairline)] pt-5">
              <p className="font-semibold">Your download has started.</p>
              <a href={url} className="link mt-2 inline-block">Download again</a>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-5 space-y-4">
              <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <label className="field-label">
                Full name
                <input name="name" required minLength={2} autoComplete="name" className="field" />
              </label>
              <label className="field-label">
                Phone
                <input name="phone" type="tel" required minLength={7} autoComplete="tel" placeholder="+91" className="field" />
              </label>
              <label className="field-label">
                Email
                <input name="email" type="email" required autoComplete="email" className="field" />
              </label>
              {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
              <button type="submit" disabled={busy} className="btn btn-solid w-full disabled:opacity-60">
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Download brochure"}
              </button>
              <p className="text-[0.8125rem] text-[var(--onr-secondary-text)]">
                We use your details only to share information about our developments.
              </p>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
