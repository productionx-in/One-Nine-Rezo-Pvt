"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { InquiryButton, type InquiryType } from "./InquiryProvider";

interface ContactDockProps {
  phone: string;
  whatsapp?: string;
  /** Where the primary action goes. */
  enquireHref?: string;
  enquireLabel?: string;
  inquiryType?: InquiryType;
}

/**
 * Persistent, low-friction contact: a bottom bar on phones and a small
 * WhatsApp pill on desktop. Appears after the visitor starts scrolling.
 */
export function ContactDock({ phone, whatsapp, enquireHref = "/#partnerships", enquireLabel = "Private Viewing", inquiryType = "nandana" }: ContactDockProps) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 520);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const tel = phone.replace(/[^+\d]/g, "");
  const wa = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello One Nine Rezo, I'd like to know more about your developments.")}` : "";

  return (
    <>
      {/* phones */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[var(--onr-hairline)] bg-[var(--onr-white)]/95 backdrop-blur transition-transform duration-500 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <a href={`tel:${tel}`} className="flex items-center justify-center gap-2 py-3.5 text-[11px] font-medium uppercase tracking-[0.14em]">
          <Phone className="h-4 w-4" strokeWidth={1.5} /> Call
        </a>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 border-x border-[var(--onr-hairline)] py-3.5 text-[11px] font-medium uppercase tracking-[0.14em]">
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} /> WhatsApp
          </a>
        ) : (
          <span />
        )}
        <InquiryButton type={inquiryType} className="flex min-h-[44px] items-center justify-center bg-[var(--onr-deep-blue)] py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--onr-white)]">
          {enquireLabel}
        </InquiryButton>
      </div>

      {/* desktop */}
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={`fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full border border-[var(--onr-deep-blue)] bg-[var(--onr-white)] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--onr-deep-blue)] shadow-sm transition duration-500 hover:bg-[var(--onr-deep-blue)] hover:text-[var(--onr-white)] lg:inline-flex ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} /> WhatsApp
        </a>
      )}
    </>
  );
}
