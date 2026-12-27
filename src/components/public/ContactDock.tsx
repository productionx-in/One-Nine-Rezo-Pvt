"use client";

import React from "react";
import { InquiryButton, type InquiryType } from "./InquiryProvider";

interface ContactDockProps {
  phone: string;
  whatsapp?: string;
  enquireLabel?: string;
  inquiryType?: InquiryType;
}

/** Call / WhatsApp / enquire bar fixed to the bottom of phone screens. */
export function ContactDock({ phone, whatsapp, enquireLabel = "Enquire", inquiryType = "general" }: ContactDockProps) {
  const tel = phone.replace(/[^+\d]/g, "");
  const wa = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello One Nine Rezo, I'd like to know more about your developments.")}`
    : "";
  const item = "flex min-h-[3.5rem] items-center justify-center text-[0.9375rem] font-semibold";

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 grid border-t border-[var(--onr-hairline)] bg-[var(--onr-white)] lg:hidden ${wa ? "grid-cols-3" : "grid-cols-2"}`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a href={`tel:${tel}`} className={item}>Call</a>
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" className={`${item} border-l border-[var(--onr-hairline)]`}>
          WhatsApp
        </a>
      )}
      <InquiryButton type={inquiryType} className={`${item} bg-[var(--onr-deep-blue)] text-[var(--onr-white)]`}>
        {enquireLabel}
      </InquiryButton>
    </div>
  );
}
