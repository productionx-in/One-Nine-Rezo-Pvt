"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, X, CheckCircle2, Loader2 } from "lucide-react";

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

  const input =
    "mt-1 w-full rounded-xl border border-[var(--onr-hairline)] bg-white px-4 py-3 text-sm outline-none transition focus:border-[var(--onr-deep-blue)] focus:ring-4 focus:ring-[var(--onr-primary-blue)]/25";

  return (
    <>
      <button type="button" className={className} onClick={() => ref.current?.showModal()}>
        <Download className="mr-2 inline h-4 w-4" strokeWidth={1.6} />
        {label}
      </button>

      <dialog ref={ref} className="m-auto w-[min(92vw,28rem)] rounded-3xl border-0 bg-white p-0 shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-sm">
        <div className="p-7 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">{projectName}</p>
              <h3 className="font-heading mt-1 text-2xl">Get the brochure</h3>
              <p className="mt-1 text-sm text-[var(--onr-secondary-text)]">
                Share your details and the PDF downloads instantly. Our team may call to answer questions.
              </p>
            </div>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="rounded-full p-2 hover:bg-black/5">
              <X className="h-4 w-4" />
            </button>
          </div>

          {url ? (
            <div className="mt-6 rounded-2xl bg-[var(--onr-light-green)] p-5 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-[var(--onr-nature-green)]" />
              <p className="mt-2 font-semibold">Thank you. Your download has started.</p>
              <a href={url} className="mt-2 inline-block text-sm font-medium text-[var(--onr-deep-blue)] underline">
                Didn&apos;t start? Download again
              </a>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <label className="block text-xs font-medium text-[var(--onr-secondary-text)]">
                Full name
                <input name="name" required minLength={2} autoComplete="name" className={input} />
              </label>
              <label className="block text-xs font-medium text-[var(--onr-secondary-text)]">
                Phone number
                <input name="phone" type="tel" required minLength={7} autoComplete="tel" placeholder="+91" className={input} />
              </label>
              <label className="block text-xs font-medium text-[var(--onr-secondary-text)]">
                Email
                <input name="email" type="email" required autoComplete="email" className={input} />
              </label>
              {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={busy} className="btn btn-solid w-full justify-center disabled:opacity-60">
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Download brochure"}
              </button>
              <p className="text-center text-[11px] text-[var(--onr-secondary-text)]">
                We use your details only to share information about our developments.
              </p>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
