"use client";

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";

type Track = "investor" | "landowner";

interface PartnershipModalProps {
  /** Which track the modal opens on. Lets two buttons share one dialog. */
  initialTrack?: Track;
  triggerLabel: string;
  triggerClassName?: string;
  disclaimer?: string;
}

const COPY: Record<Track, { label: string; title: string; submit: string }> = {
  investor: {
    label: "Private Co-Investor",
    title: "Request an Investor Brief",
    submit: "Request Investor Brief",
  },
  landowner: {
    label: "Landowner (JD / JV)",
    title: "Request a Joint-Development Brief",
    submit: "Request JV Brief",
  },
};

export function PartnershipModal({
  initialTrack = "investor",
  triggerLabel,
  triggerClassName = "btn btn-solid",
  disclaimer,
}: PartnershipModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [track, setTrack] = useState<Track>(initialTrack);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => setOpen(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  function show() {
    setTrack(initialTrack);
    setOpen(true);
    ref.current?.showModal();
  }

  return (
    <>
      <button type="button" onClick={show} className={triggerClassName}>
        {triggerLabel}
      </button>
      <dialog
        ref={ref}
        aria-labelledby="partnership-modal-title"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
        className="m-auto w-[min(92vw,38rem)] max-h-[90vh] overflow-y-auto border border-[var(--onr-hairline)] bg-[var(--onr-white)] p-0 text-[var(--onr-dark-text)] shadow-2xl"
      >
        {open && (
          <div className="p-7 sm:p-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow">Capital &amp; Land Partnerships</p>
                <h2 id="partnership-modal-title" className="font-heading mt-2 text-3xl">
                  {COPY[track].title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                aria-label="Close"
                className="-mr-2 -mt-2 p-2 text-[var(--onr-secondary-text)] hover:text-[var(--onr-dark-text)]"
              >
                <X className="h-5 w-5" strokeWidth={1.4} />
              </button>
            </div>

            <div role="tablist" aria-label="Enquiry type" className="mt-6 grid grid-cols-2 border border-[var(--onr-hairline)]">
              {(Object.keys(COPY) as Track[]).map((t) => (
                <button
                  key={t}
                  role="tab"
                  type="button"
                  aria-selected={track === t}
                  onClick={() => setTrack(t)}
                  className={`px-3 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] transition-colors ${
                    track === t
                      ? "bg-[var(--onr-deep-blue)] text-[var(--onr-white)]"
                      : "text-[var(--onr-secondary-text)] hover:bg-[var(--onr-light-blue)]"
                  }`}
                >
                  {COPY[t].label}
                </button>
              ))}
            </div>

            <div className="mt-7">
              <EnquiryForm
                key={track}
                category={track}
                sourcePage="/#partnerships"
                showDocumentUpload={track === "landowner"}
                submitLabel={COPY[track].submit}
                disclaimerText={disclaimer}
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
